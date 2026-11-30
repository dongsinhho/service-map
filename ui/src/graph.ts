/**
 * The service-map model: parse a user's JSON file into nodes and edges, then
 * build the view the 2D and 3D renderers draw.
 *
 * The input is untrusted (any file a person drops in), so parsing never trusts
 * a field's type, and every string that reaches an HTML tooltip goes through
 * `escapeHtml`.
 */

export interface MapNode {
  id: string
  label: string
  /** service | external | database | queue | ui | anything else (drawn as a service). */
  kind: string
  /** Domain, team or bounded context. Nodes of one group are pulled together. */
  group: string
  description?: string
  tags?: string[]
}

export interface MapEdge {
  from: string
  to: string
  /** http | kafka | grpc | db | event | … — the transport or relationship. */
  type: string
  /** Endpoint, topic, table, queue name … */
  label?: string
  /** "live" draws a solid line; anything else (planned, tbd, deprecated) is dashed. */
  status: string
  description?: string
  evidence?: string
}

/**
 * One scenario told as an ordered list of calls: "place an order", "sign in".
 * Steps use the edge shape, so a step can carry its own type, label and note.
 */
export interface Flow {
  id: string
  name: string
  description?: string
  steps: MapEdge[]
}

export interface ServiceMap {
  name: string
  description?: string
  nodes: MapNode[]
  edges: MapEdge[]
  flows: Flow[]
  /** What parsing dropped or guessed, shown to the reader. */
  warnings: string[]
}

export const MAX_FILE_BYTES = 20 * 1024 * 1024

type Json = Record<string, unknown>

const isObj = (v: unknown): v is Json => typeof v === 'object' && v !== null && !Array.isArray(v)

/** First field that holds a non-empty string (numbers are accepted as ids). */
function pick(o: Json, ...keys: string[]): string | undefined {
  for (const k of keys) {
    const v = o[k]
    if (typeof v === 'string' && v.trim()) return v.trim()
    if (typeof v === 'number' && Number.isFinite(v)) return String(v)
  }
  return undefined
}

/** d3/force-graph data uses `source`/`target` that may already be objects. */
function endpoint(v: unknown): string | undefined {
  if (typeof v === 'string' && v.trim()) return v.trim()
  if (typeof v === 'number') return String(v)
  if (isObj(v)) return pick(v, 'id', 'name')
  return undefined
}

function normStatus(s: string | undefined): string {
  const v = (s ?? 'live').toLowerCase()
  return ['live', 'active', 'prod', 'production', 'current'].includes(v) ? 'live' : v
}

/**
 * Accepts the documented `service-map` format and the common variants
 * (`links`/`source`/`target`, `mechanism`/`ref`/`note`), so a d3 graph or an
 * existing knowledge-base graph opens without conversion.
 *
 * Anything it has to drop or guess is reported in `warnings` with its position
 * (`nodes[3]`, `flows[0].steps[2]`), so the author can find and fix it.
 */
export function parseServiceMap(raw: unknown, fallbackName = 'Service map'): ServiceMap {
  if (Array.isArray(raw)) {
    throw new Error('The file is a list. Wrap it as an object: { "nodes": [ ... ], "edges": [ ... ] }.')
  }
  if (!isObj(raw)) throw new Error('The file must contain a JSON object with "nodes" and "edges".')
  const rawNodes = raw.nodes ?? raw.services
  const rawEdges = raw.edges ?? raw.links ?? raw.connections
  if (!Array.isArray(rawNodes) && !Array.isArray(rawEdges)) {
    const keys = Object.keys(raw).slice(0, 8).join(', ') || '(none)'
    throw new Error(`No "nodes" or "edges" list found. The top-level keys in your file are: ${keys}. Expected "nodes" and "edges" (or "services" and "links").`)
  }

  const warnings: string[] = []
  const nodes = new Map<string, MapNode>()

  for (const [i, item] of (Array.isArray(rawNodes) ? rawNodes : []).entries()) {
    const o: Json = typeof item === 'string' ? { id: item } : isObj(item) ? item : {}
    const id = pick(o, 'id', 'key', 'name')
    if (!id) {
      warnings.push(`nodes[${i}] has no "id" (or "name"), so it was skipped.`)
      continue
    }
    if (nodes.has(id)) {
      warnings.push(`nodes[${i}] repeats the id "${id}"; the first one is kept.`)
      continue
    }
    const tags = Array.isArray(o.tags) ? o.tags.filter((t): t is string => typeof t === 'string') : undefined
    nodes.set(id, {
      id,
      label: pick(o, 'label', 'name', 'title', 'short') ?? id,
      kind: (pick(o, 'kind', 'type', 'category') ?? 'service').toLowerCase(),
      group: pick(o, 'group', 'domain', 'team', 'boundedContext') ?? '',
      description: pick(o, 'description', 'sublabel', 'note', 'summary'),
      tags: tags?.length ? tags : undefined,
    })
  }

  const edges: MapEdge[] = []
  const skipped: string[] = []
  const implicit = new Set<string>()
  const addImplicit = (id: string) => {
    if (!nodes.has(id)) {
      nodes.set(id, { id, label: id, kind: 'external', group: '' })
      implicit.add(id)
    }
  }
  for (const [i, item] of (Array.isArray(rawEdges) ? rawEdges : []).entries()) {
    const from = isObj(item) ? endpoint(item.from ?? item.source) : undefined
    const to = isObj(item) ? endpoint(item.to ?? item.target) : undefined
    if (!isObj(item) || !from || !to) {
      skipped.push(`edges[${i}]`)
      continue
    }
    addImplicit(from)
    addImplicit(to)
    edges.push({
      from,
      to,
      type: (pick(item, 'type', 'mechanism', 'protocol', 'kind') ?? 'link').toLowerCase(),
      label: pick(item, 'label', 'ref', 'topic', 'endpoint', 'name'),
      status: normStatus(pick(item, 'status', 'state')),
      description: pick(item, 'description', 'note', 'purpose'),
      evidence: pick(item, 'evidence', 'source_ref', 'url'),
    })
  }

  // Flows: a step that names only from/to borrows its type, label and status
  // from the matching edge, so the file does not have to say everything twice.
  const flows: Flow[] = []
  const flowIds = new Set<string>()
  if (raw.flows !== undefined && !Array.isArray(raw.flows)) warnings.push('"flows" must be a list, so it was ignored.')
  for (const [fi, f] of (Array.isArray(raw.flows) ? raw.flows : []).entries()) {
    if (!isObj(f)) {
      warnings.push(`flows[${fi}] is not an object, so it was skipped.`)
      continue
    }
    const name = pick(f, 'name', 'title', 'label', 'id') ?? `Flow ${fi + 1}`
    let id = pick(f, 'id', 'key') ?? name
    while (flowIds.has(id)) id += '-2'
    flowIds.add(id)
    const steps: MapEdge[] = []
    for (const [si, s] of (Array.isArray(f.steps) ? f.steps : []).entries()) {
      const from = isObj(s) ? endpoint(s.from ?? s.source) : undefined
      const to = isObj(s) ? endpoint(s.to ?? s.target) : undefined
      if (!isObj(s) || !from || !to) {
        skipped.push(`flows[${fi}].steps[${si}]`)
        continue
      }
      addImplicit(from)
      addImplicit(to)
      const label = pick(s, 'label', 'ref', 'topic', 'endpoint', 'name')
      const known =
        edges.find((e) => e.from === from && e.to === to && (!label || e.label === label)) ??
        edges.find((e) => e.from === from && e.to === to)
      steps.push({
        from,
        to,
        type: (pick(s, 'type', 'mechanism', 'protocol', 'kind') ?? known?.type ?? 'link').toLowerCase(),
        label: label ?? known?.label,
        status: normStatus(pick(s, 'status', 'state') ?? known?.status),
        description: pick(s, 'description', 'note', 'purpose'),
        evidence: pick(s, 'evidence') ?? known?.evidence,
      })
    }
    if (steps.length) flows.push({ id, name, description: pick(f, 'description', 'summary'), steps })
    else warnings.push(`flows[${fi}] ("${name}") has no usable steps, so it was left out.`)
  }

  if (skipped.length) {
    const sample = skipped.slice(0, 4).join(', ')
    warnings.push(`${skipped.length === 1 ? 'An edge or step needs' : `${skipped.length} edges or steps need`} both "from" and "to" and ${skipped.length === 1 ? 'was' : 'were'} skipped: ${sample}${skipped.length > 4 ? ', …' : ''}.`)
  }
  if (implicit.size) {
    const sample = [...implicit].slice(0, 5).join(', ')
    warnings.push(`${implicit.size === 1 ? 'An id is' : `${implicit.size} ids are`} used by an edge or step but not listed in "nodes", so ${implicit.size === 1 ? 'it was' : 'they were'} added as external: ${sample}${implicit.size > 5 ? ', …' : ''}.`)
  }
  if (!nodes.size) throw new Error('No nodes found. "nodes" must be a list of { "id": "..." } objects (or plain id strings).')

  return {
    name: pick(raw, 'name', 'title') ?? fallbackName,
    description: pick(raw, 'description'),
    nodes: [...nodes.values()],
    edges,
    flows,
    warnings,
  }
}

/** A readable message for a JSON syntax error: where it is, the line itself, and a hint for the usual mistake. */
export function describeJsonError(text: string, e: unknown): string {
  const msg = e instanceof Error ? e.message : String(e)
  let line: number | undefined
  let col: number | undefined
  const lc = /line (\d+) column (\d+)/.exec(msg)
  if (lc) {
    line = Number(lc[1])
    col = Number(lc[2])
  } else {
    const p = /position (\d+)/.exec(msg)
    if (p) {
      const before = text.slice(0, Number(p[1]))
      line = before.split('\n').length
      col = before.length - before.lastIndexOf('\n')
    }
  }
  const short = msg.replace(/\s*\(line \d+ column \d+\)/, '').replace(/ in JSON at position \d+/, '')
  if (!line) return `Not valid JSON: ${short}`
  const src = (text.split('\n')[line - 1] ?? '').replace(/\r$/, '')
  const shown = src.length > 110 ? src.slice(Math.max(0, (col ?? 1) - 55), (col ?? 1) + 55) : src
  const hint = /double-quoted property name|Unexpected token [}\]]|Expected ',' or/.test(msg)
    ? '\nHint: JSON does not allow a comma after the last item, and every name needs double quotes.'
    : ''
  return `Not valid JSON at line ${line}, column ${col}: ${short}\n${shown.trim()}${hint}`
}

/** Parse the text of a file: one place that turns text into a map or a message a person can act on. */
export function parseServiceMapText(text: string, fallbackName: string): { map: ServiceMap } | { error: string } {
  let json: unknown
  try {
    json = JSON.parse(text)
  } catch (e) {
    return { error: describeJsonError(text, e) }
  }
  try {
    return { map: parseServiceMap(json, fallbackName) }
  } catch (e) {
    return { error: e instanceof Error ? e.message : String(e) }
  }
}
// ---------------------------------------------------------------- view model

export interface ViewNode extends MapNode {
  degree: number
  /** Size weight for the renderers (radius grows with sqrt). */
  val: number
  // Set by the force engine.
  x?: number
  y?: number
  z?: number
  fx?: number
  fy?: number
  fz?: number
}

export interface ViewLink {
  id: string
  source: string | ViewNode
  target: string | ViewNode
  from: string
  to: string
  type: string
  /** Every edge this line stands for (same from, to and type). */
  edges: MapEdge[]
  live: boolean
  curvature: number
  /** Flow view only: 1-based position of this call in the flow. */
  step?: number
}

export interface Filters {
  hiddenTypes: ReadonlySet<string>
  hiddenStatuses: ReadonlySet<string>
  hiddenGroups: ReadonlySet<string>
}

export interface GraphView {
  /** overview = the whole map, force-laid-out. flow = one scenario, laid out left to right. */
  kind: 'overview' | 'flow'
  nodes: ViewNode[]
  links: ViewLink[]
  /** node id -> ids it connects to (either direction), for hover highlight. */
  neighbors: Map<string, Set<string>>
  /** Groups in layout order: neighbours in this list talk to each other most. */
  groupOrder: string[]
}

/**
 * Greedy ordering so groups that share many edges get adjacent anchors:
 * start from the busiest group, then keep appending the unplaced group with
 * the most edges to the last one placed.
 * ponytail: greedy chain, not an optimal circular arrangement; fine for tens of groups.
 */
function orderGroups(nodes: ViewNode[], links: ViewLink[]): string[] {
  const groupOf = new Map(nodes.map((n) => [n.id, n.group]))
  const w = new Map<string, Map<string, number>>()
  const total = new Map<string, number>()
  for (const g of new Set(nodes.map((n) => n.group))) if (g) total.set(g, 0)
  for (const l of links) {
    const a = groupOf.get(l.from)
    const b = groupOf.get(l.to)
    if (!a || !b || a === b) continue
    for (const [x, y] of [[a, b], [b, a]]) {
      if (!w.has(x)) w.set(x, new Map())
      w.get(x)!.set(y, (w.get(x)!.get(y) ?? 0) + l.edges.length)
      total.set(x, (total.get(x) ?? 0) + l.edges.length)
    }
  }
  const left = new Set(total.keys())
  if (!left.size) return []
  const order = [[...left].sort((a, b) => total.get(b)! - total.get(a)! || a.localeCompare(b))[0]]
  left.delete(order[0])
  while (left.size) {
    const last = w.get(order[order.length - 1])
    const next = [...left].sort((a, b) => (last?.get(b) ?? 0) - (last?.get(a) ?? 0) || total.get(b)! - total.get(a)! || a.localeCompare(b))[0]
    order.push(next)
    left.delete(next)
  }
  return order
}

/**
 * One line per (from, to, type): 12 topics between two services become one
 * thicker line, and the details panel lists the 12. Parallel and reverse lines
 * between the same pair get spread curvatures so none sit on top of another.
 *
 * `cache` keeps node objects alive across filter changes, so the force layout
 * keeps its positions instead of restarting from scratch.
 */
export function buildView(map: ServiceMap, filters: Filters, cache: Map<string, ViewNode>): GraphView {
  const visible = map.nodes.filter((n) => !filters.hiddenGroups.has(n.group))
  const visibleIds = new Set(visible.map((n) => n.id))

  const byKey = new Map<string, ViewLink>()
  for (const e of map.edges) {
    if (!visibleIds.has(e.from) || !visibleIds.has(e.to)) continue
    if (filters.hiddenTypes.has(e.type) || filters.hiddenStatuses.has(e.status)) continue
    const key = `${e.from}\u0000${e.to}\u0000${e.type}`
    let link = byKey.get(key)
    if (!link) {
      link = { id: key, source: e.from, target: e.to, from: e.from, to: e.to, type: e.type, edges: [], live: false, curvature: 0 }
      byKey.set(key, link)
    }
    link.edges.push(e)
    if (e.status === 'live') link.live = true
  }
  const links = [...byKey.values()]
  spreadCurvature(links)

  const degree = new Map<string, number>()
  const neighbors = new Map<string, Set<string>>()
  for (const l of links) {
    degree.set(l.from, (degree.get(l.from) ?? 0) + l.edges.length)
    degree.set(l.to, (degree.get(l.to) ?? 0) + l.edges.length)
    if (!neighbors.has(l.from)) neighbors.set(l.from, new Set())
    if (!neighbors.has(l.to)) neighbors.set(l.to, new Set())
    neighbors.get(l.from)!.add(l.to)
    neighbors.get(l.to)!.add(l.from)
  }

  const nodes = visible.map((n) => {
    const d = degree.get(n.id) ?? 0
    const vn = cache.get(n.id) ?? ({ ...n } as ViewNode)
    Object.assign(vn, n, { degree: d, val: 1 + Math.min(Math.sqrt(d) * 1.6, 9) })
    cache.set(n.id, vn)
    return vn
  })
  return { kind: 'overview', nodes, links, neighbors, groupOrder: orderGroups(nodes, links) }
}

/**
 * Spread lines that share an unordered pair so none sits on another. Curvature
 * is relative to the line's own direction, so a reverse line negates it to
 * stay on its side.
 */
function spreadCurvature(links: ViewLink[]) {
  const pairs = new Map<string, ViewLink[]>()
  for (const l of links) {
    const k = l.from < l.to ? `${l.from}\u0000${l.to}` : `${l.to}\u0000${l.from}`
    pairs.set(k, [...(pairs.get(k) ?? []), l])
  }
  for (const group of pairs.values()) {
    group.forEach((l, i) => {
      if (l.from === l.to) {
        l.curvature = 0.6 + i * 0.25
        return
      }
      if (group.length === 1) return
      const c = (i - (group.length - 1) / 2) * 0.35
      l.curvature = l.from < l.to ? c : -c
    })
  }
}

export const FLOW_COL_W = 250
export const FLOW_ROW_H = 135
const FLOW_NODE_VAL = 7

/**
 * One flow as a left-to-right sequence diagram-like map.
 *
 * Column = how many hops from where the story starts (first time a node
 * shows up). Row = ordered by the average row of whoever calls it, so a
 * callee sits next to its caller and lines cross as little as possible.
 * Every step is its own line with its own number; nothing is merged.
 * Positions are fixed (fx/fy/fz), so the force engine never moves them.
 * ponytail: first-appearance columns; a call that goes back to an earlier
 * column is drawn as a curve. Fine for flows of ~5-20 steps.
 */
export function buildFlowView(map: ServiceMap, flow: Flow, cache: Map<string, ViewNode>): GraphView {
  const byId = new Map(map.nodes.map((n) => [n.id, n]))
  const col = new Map<string, number>()
  const order: string[] = []
  const place = (id: string, c: number) => {
    if (!col.has(id)) {
      col.set(id, c)
      order.push(id)
    }
  }
  for (const s of flow.steps) {
    place(s.from, 0)
    place(s.to, (col.get(s.from) ?? 0) + 1)
  }

  const rowY = new Map<string, number>()
  const columns = new Map<number, string[]>()
  for (const id of order) columns.set(col.get(id)!, [...(columns.get(col.get(id)!) ?? []), id])
  for (const c of [...columns.keys()].sort((a, b) => a - b)) {
    const ids = columns.get(c)!
    const key = (id: string) => {
      const callers = flow.steps.filter((s) => s.to === id && (col.get(s.from) ?? 0) < c && rowY.has(s.from)).map((s) => rowY.get(s.from)!)
      return callers.length ? callers.reduce((a, b) => a + b, 0) / callers.length : order.indexOf(id)
    }
    const sorted = ids.map((id) => [key(id), order.indexOf(id), id] as const).sort((a, b) => a[0] - b[0] || a[1] - b[1]).map((t) => t[2])
    sorted.forEach((id, i) => rowY.set(id, (i - (sorted.length - 1) / 2) * FLOW_ROW_H))
  }

  // Depth in 3D: one layer per group, so domains still read as separate.
  const groups = [...new Set(order.map((id) => byId.get(id)?.group ?? ''))].filter(Boolean).sort()
  const zOf = (g: string) => (groups.length > 1 && g ? (groups.indexOf(g) - (groups.length - 1) / 2) * 70 : 0)

  const deg = new Map<string, number>()
  for (const s of flow.steps) for (const id of [s.from, s.to]) deg.set(id, (deg.get(id) ?? 0) + 1)

  const nodes = order.map((id) => {
    const n = byId.get(id)!
    const vn = cache.get(id) ?? ({ ...n } as ViewNode)
    const x = col.get(id)! * FLOW_COL_W
    const y = rowY.get(id)!
    Object.assign(vn, n, { degree: deg.get(id) ?? 0, val: FLOW_NODE_VAL, x, y, z: zOf(n.group), fx: x, fy: y, fz: zOf(n.group) })
    cache.set(id, vn)
    return vn
  })

  const links: ViewLink[] = flow.steps.map((s, i) => ({
    id: `step:${i}`,
    source: s.from,
    target: s.to,
    from: s.from,
    to: s.to,
    type: s.type,
    edges: [s],
    live: s.status === 'live',
    curvature: 0,
    step: i + 1,
  }))
  spreadCurvature(links)

  const neighbors = new Map<string, Set<string>>()
  for (const l of links) {
    for (const [a, b] of [[l.from, l.to], [l.to, l.from]]) {
      if (!neighbors.has(a)) neighbors.set(a, new Set())
      neighbors.get(a)!.add(b)
    }
  }
  return { kind: 'flow', nodes, links, neighbors, groupOrder: [] }
}

/** Edges into and out of one node, grouped by the node on the other side. */
export function nodeConnections(map: ServiceMap, id: string) {
  const out = new Map<string, MapEdge[]>()
  const inc = new Map<string, MapEdge[]>()
  for (const e of map.edges) {
    if (e.from === id) out.set(e.to, [...(out.get(e.to) ?? []), e])
    if (e.to === id && e.from !== id) inc.set(e.from, [...(inc.get(e.from) ?? []), e])
  }
  return { out, inc }
}

// ---------------------------------------------------------------- colours

const TYPE_COLORS: Record<string, string> = {
  http: '#3b82f6',
  https: '#3b82f6',
  rest: '#3b82f6',
  graphql: '#ec4899',
  grpc: '#8b5cf6',
  kafka: '#f59e0b',
  event: '#f59e0b',
  queue: '#f97316',
  sqs: '#f97316',
  amqp: '#f97316',
  db: '#64748b',
  sql: '#64748b',
  cache: '#ef4444',
  websocket: '#14b8a6',
}

const PALETTE = [
  '#22c55e', '#3b82f6', '#f59e0b', '#a855f7', '#ef4444', '#06b6d4',
  '#ec4899', '#84cc16', '#f97316', '#6366f1', '#14b8a6', '#eab308',
]

function hash(s: string): number {
  let h = 0
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0
  return Math.abs(h)
}

export function typeColor(type: string): string {
  return TYPE_COLORS[type] ?? PALETTE[(hash(type) + 5) % PALETTE.length]
}

/** Stable colour per group: index in the sorted group list, so a map always looks the same. */
export function groupColors(map: ServiceMap): Map<string, string> {
  const groups = [...new Set(map.nodes.map((n) => n.group))].sort()
  const res = new Map<string, string>()
  let i = 0
  for (const g of groups) res.set(g, g ? PALETTE[i++ % PALETTE.length] : '#94a3b8')
  return res
}

export function withAlpha(hex: string, alpha: number): string {
  const m = /^#([0-9a-f]{6})$/i.exec(hex)
  if (!m) return hex
  const n = parseInt(m[1], 16)
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${alpha})`
}

export function escapeHtml(s: string): string {
  return s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!)
}

export function linkTooltip(l: ViewLink, label: (id: string) => string): string {
  const head = `<b>${escapeHtml(label(l.from))}</b> → <b>${escapeHtml(label(l.to))}</b> · ${escapeHtml(l.type)}`
  const items = l.edges.slice(0, 8).map((e) => `<div>${escapeHtml(e.label ?? '(no label)')}${e.status !== 'live' ? ` <i>(${escapeHtml(e.status)})</i>` : ''}</div>`)
  const more = l.edges.length > 8 ? `<div><i>+${l.edges.length - 8} more</i></div>` : ''
  return `<div class="smap-tip">${head}${items.join('')}${more}</div>`
}

export function nodeTooltip(n: ViewNode): string {
  const meta = [n.kind, n.group].filter(Boolean).map(escapeHtml).join(' · ')
  const desc = n.description ? `<div>${escapeHtml(n.description)}</div>` : ''
  return `<div class="smap-tip"><b>${escapeHtml(n.label)}</b><div><i>${meta}</i></div>${desc}</div>`
}

/**
 * Gives each group its own anchor (a ring in 2D, a sphere in 3D, in
 * `groupOrder` so connected groups are neighbours) and pulls the group's nodes
 * toward it, so every domain reads as one separate cluster. Ungrouped nodes
 * (usually externals) float freely next to whoever calls them.
 */
export function clusterForce(strength: number, view: () => GraphView, dims: 2 | 3) {
  let nodes: ViewNode[] = []
  let byId = new Map<string, ViewNode>()
  let anchors = new Map<string, [number, number, number]>()
  const force = (alpha: number) => {
    const k = strength * alpha
    const neighbors = view().neighbors
    for (const n of nodes as (ViewNode & { vx?: number; vy?: number; vz?: number })[]) {
      let a = anchors.get(n.group)
      if (!a) {
        // Ungrouped (usually an external): sit next to whoever it talks to.
        const ns = [...(neighbors.get(n.id) ?? [])].map((id) => byId.get(id)).filter((v): v is ViewNode => !!v && v !== n)
        if (!ns.length) continue
        a = [0, 1, 2].map((i) => ns.reduce((s, v) => s + ((i === 0 ? v.x : i === 1 ? v.y : v.z) ?? 0), 0) / ns.length) as [number, number, number]
      }
      n.vx = (n.vx ?? 0) + (a[0] - (n.x ?? 0)) * k
      n.vy = (n.vy ?? 0) + (a[1] - (n.y ?? 0)) * k
      if (dims === 3) n.vz = (n.vz ?? 0) + (a[2] - (n.z ?? 0)) * k
    }
  }
  force.initialize = (ns: ViewNode[]) => {
    nodes = ns
    byId = new Map(ns.map((n) => [n.id, n]))
    const order = view().groupOrder
    const G = order.length
    const R = G < 2 ? 0 : 28 * Math.sqrt(ns.length) + 34 * G
    anchors = new Map(
      order.map((g, i) => {
        if (dims === 2) {
          const t = (2 * Math.PI * i) / G
          return [g, [R * Math.cos(t), R * Math.sin(t), 0]]
        }
        // Fibonacci sphere: evenly spread points.
        const y = G === 1 ? 0 : 1 - (2 * i) / (G - 1)
        const r = Math.sqrt(1 - y * y)
        const t = i * Math.PI * (3 - Math.sqrt(5))
        return [g, [R * r * Math.cos(t), R * y, R * r * Math.sin(t)]]
      }),
    )
  }
  return force
}

/** Convex hull (monotone chain) of 2D points. */
export function convexHull(pts: [number, number][]): [number, number][] {
  const p = [...pts].sort((a, b) => a[0] - b[0] || a[1] - b[1])
  if (p.length < 3) return p
  const cross = (o: number[], a: number[], b: number[]) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0])
  const lower: [number, number][] = []
  for (const q of p) {
    while (lower.length >= 2 && cross(lower[lower.length - 2], lower[lower.length - 1], q) <= 0) lower.pop()
    lower.push(q)
  }
  const upper: [number, number][] = []
  for (const q of p.reverse()) {
    while (upper.length >= 2 && cross(upper[upper.length - 2], upper[upper.length - 1], q) <= 0) upper.pop()
    upper.push(q)
  }
  return [...lower.slice(0, -1), ...upper.slice(0, -1)]
}
