import { Component, Suspense, lazy, useCallback, useEffect, useMemo, useRef, useState, type ReactNode, type RefObject } from 'react'
import { ChevronLeft, ChevronRight, FileJson, Maximize2, Network, Pause, Play, RotateCcw, Search, Upload, X } from 'lucide-react'
import {
  MAX_FILE_BYTES,
  buildFlowView,
  buildView,
  groupColors,
  nodeConnections,
  parseServiceMap,
  parseServiceMapText,
  typeColor,
  type Flow,
  type MapEdge,
  type ServiceMap,
  type ViewLink,
  type ViewNode,
} from './graph'
import { GuideModal } from './FormatGuide'
import Graph2D from './Graph2D'
import SequenceView from './SequenceView'
import StartScreen from './StartScreen'
import { css } from './styles'
import { useHostTheme } from './theme'

// three.js is the heavy part of the bundle; it loads only when 3D is opened.
const Graph3D = lazy(() => import('./Graph3D'))

const STORAGE_KEY = 'kirocrew.service-map.last'
const MAX_STORED = 4 * 1024 * 1024

type Selection = { kind: 'node'; id: string } | { kind: 'link'; id: string } | null

class ViewBoundary extends Component<{ children: ReactNode }, { error: string | null }> {
  state = { error: null as string | null }
  static getDerivedStateFromError(e: unknown) {
    return { error: e instanceof Error ? e.message : String(e) }
  }
  render() {
    if (this.state.error) {
      return (
        <div className="smap-empty">
          <div className="smap-drop">
            <h2>This view could not start</h2>
            <p>{this.state.error}. 3D needs WebGL; the 2D view works without it.</p>
          </div>
        </div>
      )
    }
    return this.props.children
  }
}

function loadStored(): ServiceMap | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    const { name, text } = JSON.parse(raw) as { name: string; text: string }
    return parseServiceMap(JSON.parse(text), name)
  } catch {
    localStorage.removeItem(STORAGE_KEY)
    return null
  }
}

function toggle(set: ReadonlySet<string>, key: string): Set<string> {
  const next = new Set(set)
  if (next.has(key)) next.delete(key)
  else next.add(key)
  return next
}

function countBy<T>(items: T[], key: (t: T) => string): [string, number][] {
  const m = new Map<string, number>()
  for (const i of items) m.set(key(i), (m.get(key(i)) ?? 0) + 1)
  return [...m.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
}

export default function App() {
  const theme = useHostTheme()
  const [map, setMap] = useState<ServiceMap | null>(loadStored)
  const [error, setError] = useState<string | null>(null)
  const [mode, setMode] = useState<'2d' | '3d' | 'seq'>('2d')
  const [hiddenTypes, setHiddenTypes] = useState<ReadonlySet<string>>(new Set())
  const [hiddenStatuses, setHiddenStatuses] = useState<ReadonlySet<string>>(new Set())
  const [hiddenGroups, setHiddenGroups] = useState<ReadonlySet<string>>(new Set())
  const [query, setQuery] = useState('')
  const [selection, setSelection] = useState<Selection>(null)
  const [hoverId, setHoverId] = useState<string | null>(null)
  const [showLabels, setShowLabels] = useState(true)
  const [animate, setAnimate] = useState(true)
  const [focus, setFocus] = useState<{ id: string; seq: number } | null>(null)
  const [fitSeq, setFitSeq] = useState(0)
  const [dragging, setDragging] = useState(false)
  // Which flow is open (null = the whole map), and which of its steps is shown (null = all of them).
  const [flowId, setFlowId] = useState<string | null>(null)
  const [activeStep, setActiveStep] = useState<number | null>(null)
  const [playing, setPlaying] = useState(false)
  const [showGuide, setShowGuide] = useState(false)
  const fileInput = useRef<HTMLInputElement>(null)
  const stepList = useRef<HTMLOListElement>(null) as RefObject<HTMLOListElement>
  const nodeCache = useRef(new Map<string, ViewNode>())
  const flowCache = useRef(new Map<string, ViewNode>())

  /** Open a map from text. Returns the error message when it cannot be opened, so a caller can show it next to its own input. */
  const open = useCallback((text: string, name: string): string | null => {
    const result = parseServiceMapText(text, name)
    if ('error' in result) {
      setError(result.error)
      return result.error
    }
    nodeCache.current = new Map()
    flowCache.current = new Map()
    setMap(result.map)
    setFlowId(null)
    setActiveStep(null)
    setPlaying(false)
    setError(null)
    setSelection(null)
    setHiddenTypes(new Set())
    setHiddenStatuses(new Set())
    setHiddenGroups(new Set())
    setQuery('')
    setShowGuide(false)
    try {
      if (text.length <= MAX_STORED) localStorage.setItem(STORAGE_KEY, JSON.stringify({ name, text }))
    } catch {
      // Storage full or disabled: the map still opens, it just is not remembered.
    }
    return null
  }, [])

  const openFile = useCallback(
    async (file: File) => {
      if (file.size > MAX_FILE_BYTES) {
        setError(`The file is ${(file.size / 1e6).toFixed(1)} MB; the limit is ${MAX_FILE_BYTES / 1e6} MB.`)
        return
      }
      open(await file.text(), file.name.replace(/\.json$/i, ''))
    },
    [open],
  )

  // Paste a graph straight from the clipboard, unless the user is typing.
  useEffect(() => {
    const onPaste = (e: ClipboardEvent) => {
      const t = e.target as HTMLElement | null
      if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable)) return
      const text = e.clipboardData?.getData('text') ?? ''
      if (text.trim().startsWith('{')) open(text, 'Pasted map')
    }
    window.addEventListener('paste', onPaste)
    return () => window.removeEventListener('paste', onPaste)
  }, [open])

  const colors = useMemo(() => (map ? groupColors(map) : new Map<string, string>()), [map])
  const flow = useMemo(() => map?.flows.find((f) => f.id === flowId) ?? null, [map, flowId])
  const view = useMemo(() => {
    if (!map) return null
    if (flow) return buildFlowView(map, flow, flowCache.current)
    return buildView(map, { hiddenTypes, hiddenStatuses, hiddenGroups }, nodeCache.current)
  }, [map, flow, hiddenTypes, hiddenStatuses, hiddenGroups])
  const labelOf = useMemo(() => {
    const m = new Map(map?.nodes.map((n) => [n.id, n.label]))
    return (id: string) => m.get(id) ?? id
  }, [map])
  const nodeColor = useCallback((n: ViewNode) => colors.get(n.group) ?? '#94a3b8', [colors])
  const linkColor = useCallback((l: ViewLink) => typeColor(l.type), [])

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q || !map) return []
    // Name matches first (prefix before substring), then group/description/tag matches.
    const rank = (n: ServiceMap['nodes'][number]) => {
      const l = n.label.toLowerCase()
      const id = n.id.toLowerCase()
      if (l.startsWith(q) || id.startsWith(q)) return 0
      if (l.includes(q) || id.includes(q)) return 1
      return [n.group, n.description ?? '', ...(n.tags ?? [])].some((s) => s.toLowerCase().includes(q)) ? 2 : 3
    }
    return map.nodes
      .map((n) => [rank(n), n] as const)
      .filter(([r]) => r < 3)
      .sort((a, b) => a[0] - b[0] || a[1].label.localeCompare(b[1].label))
      .map(([, n]) => n)
  }, [map, query])

  // What to emphasise. Stepping through a flow wins: steps up to the current one stay lit,
  // later ones fade. Otherwise hover, then the selection, then search matches.
  const { hiNodes, hiLinks } = useMemo(() => {
    if (!view) return { hiNodes: null, hiLinks: null }
    if (view.kind === 'flow' && activeStep !== null) {
      const shown = view.links.filter((l) => (l.step ?? 0) <= activeStep + 1)
      return { hiNodes: new Set(shown.flatMap((l) => [l.from, l.to])), hiLinks: new Set(shown.map((l) => l.id)) }
    }
    const nodeFocus = hoverId ?? (selection?.kind === 'node' ? selection.id : null)
    if (nodeFocus) {
      const ns = new Set([nodeFocus, ...(view.neighbors.get(nodeFocus) ?? [])])
      const ls = new Set(view.links.filter((l) => l.from === nodeFocus || l.to === nodeFocus).map((l) => l.id))
      return { hiNodes: ns, hiLinks: ls }
    }
    if (selection?.kind === 'link') {
      const l = view.links.find((v) => v.id === selection.id)
      if (l) return { hiNodes: new Set([l.from, l.to]), hiLinks: new Set([l.id]) }
    }
    if (matches.length) {
      const ns = new Set(matches.map((n) => n.id))
      return { hiNodes: ns, hiLinks: new Set(view.links.filter((l) => ns.has(l.from) && ns.has(l.to)).map((l) => l.id)) }
    }
    return { hiNodes: null, hiLinks: null }
  }, [view, hoverId, selection, matches, activeStep])

  const selectNode = useCallback((id: string | null, fly = false) => {
    setSelection(id ? { kind: 'node', id } : null)
    if (id && fly) setFocus((f) => ({ id, seq: (f?.seq ?? 0) + 1 }))
  }, [])

  // ---- flows: choose one, then walk through it a step at a time
  const lastStep = flow ? flow.steps.length - 1 : 0
  const chooseFlow = useCallback((id: string | null) => {
    flowCache.current = new Map()
    setFlowId(id)
    setActiveStep(null)
    setPlaying(false)
    setSelection(null)
    setHoverId(null)
    setQuery('')
    // Opening a flow from the whole system shows it as a sequence diagram; closing it goes back to the 2D map.
    // Moving from one flow to another keeps whatever view the reader chose.
    setMode((m) => (id && !flowId && m === '2d' ? 'seq' : !id && m === 'seq' ? '2d' : m))
  }, [flowId])
  const showStep = useCallback((i: number | null) => {
    setPlaying(false)
    setSelection(null)
    setActiveStep(i)
  }, [])
  const nextStep = useCallback(() => {
    setPlaying(false)
    setSelection(null)
    setActiveStep((s) => (s === null ? 0 : Math.min(lastStep, s + 1)))
  }, [lastStep])
  const prevStep = useCallback(() => {
    setPlaying(false)
    setActiveStep((s) => (s === null ? s : Math.max(0, s - 1)))
  }, [])
  const togglePlay = useCallback(() => {
    if (playing) {
      setPlaying(false)
      return
    }
    if (activeStep === null || activeStep >= lastStep) setActiveStep(0)
    setSelection(null)
    setPlaying(true)
  }, [playing, activeStep, lastStep])

  // Autoplay: show the next step every 1.8 s, stop after the last one.
  useEffect(() => {
    if (!playing || !flow) return
    const t = setTimeout(() => {
      const n = (activeStep ?? -1) + 1
      if (n > lastStep) setPlaying(false)
      else setActiveStep(n)
    }, 1800)
    return () => clearTimeout(t)
  }, [playing, activeStep, flow, lastStep])

  // ← → step through the flow, Esc shows every step again. Ignored while typing.
  useEffect(() => {
    if (!flow) return
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null
      if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable)) return
      if (e.key === 'ArrowRight') nextStep()
      else if (e.key === 'ArrowLeft') prevStep()
      else if (e.key === 'Escape') showStep(null)
      else return
      e.preventDefault()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [flow, nextStep, prevStep, showStep])

  useEffect(() => {
    stepList.current?.querySelector('.on')?.scrollIntoView?.({ block: 'nearest' })
  }, [activeStep])

  // Sequence only exists inside a flow; without one, fall back to the 2D map.
  const shown = mode === 'seq' && !flow ? '2d' : mode
  const style = <style>{css(theme)}</style>

  if (!map || !view) {
    return (
      <div className="smap" onDragOver={(e) => { e.preventDefault(); setDragging(true) }} onDragLeave={() => setDragging(false)}
        onDrop={(e) => { e.preventDefault(); setDragging(false); const f = e.dataTransfer.files[0]; if (f) void openFile(f) }}>
        {style}
        <StartScreen error={error} accent={theme.accent} onPick={() => fileInput.current?.click()} onOpenText={open} />
        <input ref={fileInput} type="file" accept=".json,application/json" hidden onChange={(e) => { const f = e.target.files?.[0]; if (f) void openFile(f); e.target.value = '' }} />
        {dragging && <div className="smap-dragging">Drop to open</div>}
      </div>
    )
  }

  const types = countBy(map.edges, (e) => e.type)
  const statuses = countBy(map.edges, (e) => e.status)
  const groups = countBy(map.nodes, (n) => n.group)
  const current = flow && activeStep !== null ? flow.steps[activeStep] : null
  const viewProps = {
    view, nodeColor, linkColor, label: labelOf, selectedId: selection?.kind === 'node' ? selection.id : null,
    hiNodes, hiLinks, showLabels, animate, theme, focus, fitSeq,
    activeLinkId: current ? `step:${activeStep}` : null,
    onSelectNode: selectNode,
    onSelectLink: (id: string) => {
      // In a flow, clicking a numbered call jumps to that step instead of opening a panel.
      const step = view.kind === 'flow' ? view.links.find((v) => v.id === id)?.step : undefined
      if (step) showStep(step - 1)
      else setSelection({ kind: 'link', id })
    },
    onHoverNode: setHoverId,
  }

  return (
    <div className="smap" onDragOver={(e) => { e.preventDefault(); setDragging(true) }} onDragLeave={(e) => { if (e.currentTarget === e.target) setDragging(false) }}
      onDrop={(e) => { e.preventDefault(); setDragging(false); const f = e.dataTransfer.files[0]; if (f) void openFile(f) }}>
      {style}
      <div className="smap-top">
        <Network size={20} color={theme.accent} />
        <div className="smap-title">
          <h1>{map.name}</h1>
          <p>{map.description ?? `${map.nodes.length} nodes · ${map.edges.length} edges`}</p>
        </div>
        <div className="smap-seg" role="group" aria-label="View">
          {flow && <button aria-pressed={shown === 'seq'} onClick={() => setMode('seq')} title="Services as columns, steps from top to bottom">Sequence</button>}
          <button aria-pressed={shown === '2d'} onClick={() => setMode('2d')}>{flow ? '2D map' : '2D'}</button>
          <button aria-pressed={shown === '3d'} onClick={() => setMode('3d')}>{flow ? '3D map' : '3D'}</button>
        </div>
        {shown !== 'seq' && <button className="smap-btn" onClick={() => setFitSeq((s) => s + 1)} title="Fit everything on screen"><Maximize2 size={14} /> Fit</button>}
        <button className="smap-btn" onClick={() => setShowGuide(true)} title="How to write a service-map file: starter, example, fields, agent"><FileJson size={14} /> Format</button>
        <button className="smap-btn" onClick={() => fileInput.current?.click()}><Upload size={14} /> Open</button>
        <button className="smap-btn" onClick={() => { setMap(null); localStorage.removeItem(STORAGE_KEY) }} title="Close this map"><X size={14} /></button>
        <input ref={fileInput} type="file" accept=".json,application/json" hidden onChange={(e) => { const f = e.target.files?.[0]; if (f) void openFile(f); e.target.value = '' }} />
      </div>
      {map.flows.length > 0 && (
        <div className="smap-flows" role="group" aria-label="What to show">
          <span className="lbl">Show</span>
          <button className={`smap-chip${!flow ? ' on' : ''}`} aria-pressed={!flow} onClick={() => chooseFlow(null)}>Whole system</button>
          {map.flows.map((f) => (
            <button key={f.id} className={`smap-chip${flow?.id === f.id ? ' on' : ''}`} aria-pressed={flow?.id === f.id} title={f.description} onClick={() => chooseFlow(f.id)}>
              {f.name}<span className="n">{f.steps.length}</span>
            </button>
          ))}
        </div>
      )}
      {error && <div className="smap-warn" style={{ margin: 8 }}>{error}</div>}
      <div className="smap-body">
        <aside className="smap-side" style={flow ? { width: 320 } : undefined}>
          {flow ? (
            <FlowSide flow={flow} activeStep={activeStep} playing={playing} labelOf={labelOf} listRef={stepList}
              onPick={showStep} onPrev={prevStep} onNext={nextStep} onPlay={togglePlay} />
          ) : (
          <>
          <div className="smap-search">
            <Search size={14} />
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Find a service…" aria-label="Find a service" />
            {matches.length > 0 && (
              <div className="smap-results">
                {matches.slice(0, 8).map((n) => (
                  <div key={n.id} className="smap-row" onClick={() => selectNode(n.id, true)}>
                    <span className="smap-dot" style={{ background: colors.get(n.group) }} />
                    {n.label}
                    <span className="count">{n.group}</span>
                  </div>
                ))}
                {matches.length > 8 && <div className="smap-row count">+{matches.length - 8} more</div>}
              </div>
            )}
          </div>

          <div className="smap-stats">
            <div className="smap-stat"><b>{view.nodes.length}</b><span>nodes</span></div>
            <div className="smap-stat"><b>{view.links.reduce((s, l) => s + l.edges.length, 0)}</b><span>edges</span></div>
            <div className="smap-stat"><b>{groups.filter(([g]) => g).length}</b><span>groups</span></div>
          </div>

          <div>
            <h3>Connection type</h3>
            {types.map(([t, c]) => (
              <div key={t} className={`smap-row${hiddenTypes.has(t) ? ' off' : ''}`} onClick={() => setHiddenTypes((s) => toggle(s, t))}>
                <span className="smap-line" style={{ borderColor: typeColor(t) }} />{t}<span className="count">{c}</span>
              </div>
            ))}
          </div>

          {statuses.length > 1 && (
            <div>
              <h3>Status</h3>
              {statuses.map(([s, c]) => (
                <div key={s} className={`smap-row${hiddenStatuses.has(s) ? ' off' : ''}`} onClick={() => setHiddenStatuses((h) => toggle(h, s))}>
                  <span className="smap-line" style={{ borderColor: theme.muted, borderTopStyle: s === 'live' ? 'solid' : 'dashed' }} />{s}<span className="count">{c}</span>
                </div>
              ))}
            </div>
          )}

          <div>
            <h3>Groups</h3>
            {groups.map(([g, c]) => (
              <div key={g || '(none)'} className={`smap-row${hiddenGroups.has(g) ? ' off' : ''}`} onClick={() => setHiddenGroups((h) => toggle(h, g))}>
                <span className="smap-dot" style={{ background: colors.get(g) }} />{g || 'ungrouped'}<span className="count">{c}</span>
              </div>
            ))}
          </div>

          </>
          )}

          <div>
            <h3>Shapes</h3>
            <ShapeLegend color={theme.muted} />
          </div>

          <div>
            <h3>Display</h3>
            <label className="smap-toggle"><input type="checkbox" checked={showLabels} onChange={(e) => setShowLabels(e.target.checked)} /> Labels</label>
            <label className="smap-toggle"><input type="checkbox" checked={animate} onChange={(e) => setAnimate(e.target.checked)} /> Animate flow</label>
          </div>

          {map.warnings.length > 0 && (
            <div className="smap-warn" aria-label="Problems found in the file">
              <b>The file opened, but:</b>
              {map.warnings.slice(0, 6).map((w) => <div key={w}>{w}</div>)}
              {map.warnings.length > 6 && <div>+{map.warnings.length - 6} more</div>}
              <div><button className="smap-link" onClick={() => setShowGuide(true)}>See the file format</button></div>
            </div>
          )}
        </aside>

        <div className={`smap-stage${shown === 'seq' ? ' seq' : ''}`}>
          <ViewBoundary key={shown}>
            {shown === 'seq' && flow ? (
              <SequenceView map={map} flow={flow} activeStep={activeStep} colors={colors} theme={theme} animate={animate} onPick={showStep} />
            ) : shown === '2d' ? (
              <Graph2D {...viewProps} />
            ) : (
              <Suspense fallback={<div className="smap-hint">Loading 3D…</div>}>
                <Graph3D {...viewProps} />
              </Suspense>
            )}
          </ViewBoundary>
          {flow && (
            <div className="smap-caption" aria-live="polite">
              {current ? (
                <>
                  <span className="num" style={{ background: typeColor(current.type) }}>{(activeStep ?? 0) + 1}</span>
                  <div>
                    <div><b>{labelOf(current.from)}</b> → <b>{labelOf(current.to)}</b>{current.label && <> · <code>{current.label}</code></>}</div>
                    {current.description && <div className="note">{current.description}</div>}
                  </div>
                  <span className="of">{(activeStep ?? 0) + 1} / {flow.steps.length}</span>
                </>
              ) : (
                <span>All {flow.steps.length} steps are shown. Press Play, or use the ← → keys, to walk through them one at a time.</span>
              )}
            </div>
          )}
          <div className="smap-hint">
            {shown === 'seq' ? 'Scroll to see every step · click a step to jump to it' : shown === '2d' ? 'Scroll to zoom · drag to pan' : 'Drag to rotate · right-drag to pan · scroll to zoom'}{shown !== 'seq' && (flow ? ' · click a number to jump to that step' : ' · drag a node to pin it · click for details')}
          </div>
        </div>

        {selection && (
          <Details map={map} view={view} selection={selection} colors={colors} labelOf={labelOf}
            onPick={(id) => selectNode(id, true)} onClose={() => setSelection(null)} />
        )}
      </div>
      {showGuide && <GuideModal onClose={() => setShowGuide(false)} onOpenText={open} />}
      {dragging && <div className="smap-dragging">Drop to open</div>}
    </div>
  )
}

/** The left panel while a flow is open: what it is, play controls, and the numbered steps. */
function FlowSide(props: {
  flow: Flow
  activeStep: number | null
  playing: boolean
  labelOf: (id: string) => string
  listRef: RefObject<HTMLOListElement>
  onPick: (i: number | null) => void
  onPrev: () => void
  onNext: () => void
  onPlay: () => void
}) {
  const { flow, activeStep, playing, labelOf, listRef, onPick, onPrev, onNext, onPlay } = props
  const last = flow.steps.length - 1
  const types = [...new Set(flow.steps.map((s) => s.type))]
  return (
    <>
      <div>
        <h2 className="smap-flow-title">{flow.name}</h2>
        {flow.description && <p className="smap-flow-desc">{flow.description}</p>}
      </div>

      <div className="smap-ctl" role="group" aria-label="Walk through the flow">
        <button className="smap-btn" onClick={onPrev} disabled={activeStep === null || activeStep === 0} aria-label="Previous step"><ChevronLeft size={14} /></button>
        <button className="smap-btn primary" onClick={onPlay}>
          {playing ? <><Pause size={14} /> Pause</> : <><Play size={14} /> {activeStep !== null && activeStep < last ? 'Resume' : 'Play'}</>}
        </button>
        <button className="smap-btn" onClick={onNext} disabled={activeStep !== null && activeStep >= last} aria-label="Next step"><ChevronRight size={14} /></button>
        <button className="smap-btn" onClick={() => onPick(null)} disabled={activeStep === null} title="Show every step again (Esc)"><RotateCcw size={14} /> All</button>
      </div>

      <div>
        <h3>Steps ({flow.steps.length})</h3>
        <ol className="smap-steps" ref={listRef}>
          {flow.steps.map((s, i) => (
            <li key={i} className={`smap-step${activeStep === i ? ' on' : ''}${activeStep !== null && i > activeStep ? ' later' : ''}`} onClick={() => onPick(i)}>
              <span className="num" style={{ background: typeColor(s.type) }}>{i + 1}</span>
              <div>
                <div className="who"><b>{labelOf(s.from)}</b> → <b>{labelOf(s.to)}</b></div>
                <div>
                  <span className="smap-badge" style={{ borderColor: typeColor(s.type), color: typeColor(s.type) }}>{s.type}</span>
                  {s.label && <code> {s.label}</code>}
                  {s.status !== 'live' && <span className="smap-badge" style={{ marginLeft: 6, borderStyle: 'dashed' }}>{s.status}</span>}
                </div>
                {s.description && <div className="note">{s.description}</div>}
              </div>
            </li>
          ))}
        </ol>
      </div>

      <div>
        <h3>Connection types</h3>
        {types.map((t) => (
          <div key={t} className="smap-row" style={{ cursor: 'default' }}>
            <span className="smap-line" style={{ borderColor: typeColor(t) }} />{t}
          </div>
        ))}
      </div>
    </>
  )
}

function ShapeLegend({ color }: { color: string }) {
  const items: [string, ReactNode][] = [
    ['Service', <circle cx="9" cy="9" r="6" fill={color} />],
    ['UI / client', <rect x="3" y="3" width="12" height="12" rx="3" fill={color} />],
    ['Database', <path d="M3 5c0-2 12-2 12 0v8c0 2-12 2-12 0z" fill={color} />],
    ['Queue / bus', <path d="M9 2l7 7-7 7-7-7z" fill={color} />],
    ['External', <circle cx="9" cy="9" r="6" fill="none" stroke={color} strokeWidth="1.5" strokeDasharray="3 2" />],
  ]
  return (
    <>
      {items.map(([name, shape]) => (
        <div key={name} className="smap-row" style={{ cursor: 'default' }}>
          <svg width="18" height="18" viewBox="0 0 18 18">{shape}</svg>
          {name}
        </div>
      ))}
    </>
  )
}

function EdgeLine({ e }: { e: MapEdge }) {
  return (
    <div className="smap-edge">
      <span className="smap-badge" style={{ borderColor: typeColor(e.type), color: typeColor(e.type) }}>{e.type}</span>
      <div>
        <code>{e.label ?? '(no label)'}</code>
        {e.status !== 'live' && <span className="smap-badge" style={{ marginLeft: 6, borderStyle: 'dashed' }}>{e.status}</span>}
        {e.description && <span className="note">{e.description}</span>}
        {e.evidence && <span className="note">Source: {e.evidence}</span>}
      </div>
    </div>
  )
}

function Details(props: {
  map: ServiceMap
  view: { links: ViewLink[] }
  selection: NonNullable<Selection>
  colors: Map<string, string>
  labelOf: (id: string) => string
  onPick: (id: string) => void
  onClose: () => void
}) {
  const { map, selection, colors, labelOf, onPick, onClose } = props
  const close = <button className="smap-btn" style={{ float: 'right' }} onClick={onClose} aria-label="Close details"><X size={14} /></button>

  if (selection.kind === 'link') {
    const l = props.view.links.find((v) => v.id === selection.id)
    if (!l) return null
    return (
      <aside className="smap-panel">
        {close}
        <h2>{labelOf(l.from)} → {labelOf(l.to)}</h2>
        <div className="meta"><span className="smap-badge" style={{ color: typeColor(l.type), borderColor: typeColor(l.type) }}>{l.type}</span><span className="smap-badge">{l.edges.length} edge(s)</span></div>
        {l.edges.map((e, i) => <EdgeLine key={i} e={e} />)}
      </aside>
    )
  }

  const node = map.nodes.find((n) => n.id === selection.id)
  if (!node) return null
  const { out, inc } = nodeConnections(map, node.id)
  const section = (title: string, peers: Map<string, MapEdge[]>, arrow: string) => (
    <>
      <h3 style={{ fontSize: 11, textTransform: 'uppercase', letterSpacing: '.06em', margin: '16px 0 8px' }}>{title} ({[...peers.values()].reduce((s, e) => s + e.length, 0)})</h3>
      {peers.size === 0 && <p>None.</p>}
      {[...peers.entries()].map(([peer, edges]) => {
        const pn = map.nodes.find((n) => n.id === peer)
        return (
          <div key={peer} className="smap-peer">
            <button onClick={() => onPick(peer)}>
              <span className="smap-dot" style={{ background: colors.get(pn?.group ?? '') }} />{arrow} {labelOf(peer)}
            </button>
            {edges.map((e, i) => <EdgeLine key={i} e={e} />)}
          </div>
        )
      })}
    </>
  )

  return (
    <aside className="smap-panel">
      {close}
      <h2>{node.label}</h2>
      <div className="meta">
        <span className="smap-badge">{node.kind}</span>
        {node.group && <span className="smap-badge"><span className="smap-dot" style={{ background: colors.get(node.group) }} />{node.group}</span>}
        {node.tags?.map((t) => <span key={t} className="smap-badge">{t}</span>)}
      </div>
      {node.description && <p>{node.description}</p>}
      {node.id !== node.label && <p><code>{node.id}</code></p>}
      {section('Calls / sends to', out, '→')}
      {section('Called by / receives from', inc, '←')}
    </aside>
  )
}
