import { useEffect, useRef } from 'react'
import ForceGraph from 'force-graph'
import { forceCollide } from 'd3-force'
import { clusterForce, convexHull, linkTooltip, nodeTooltip, withAlpha, type ViewLink, type ViewNode } from './graph'
import { NODE_REL_SIZE, linkMid, linkWidth, radius, type ViewProps } from './views'

type FG = ForceGraph<ViewNode, ViewLink>

const DIM = 0.12

/** Node outline by kind, so a database or a queue reads differently from a service. */
function shapePath(ctx: CanvasRenderingContext2D, kind: string, x: number, y: number, r: number) {
  ctx.beginPath()
  if (kind === 'database') {
    const w = r * 1.7
    const h = r * 1.9
    const ry = r * 0.35
    ctx.ellipse(x, y - h / 2 + ry, w / 2, ry, 0, Math.PI, 0)
    ctx.lineTo(x + w / 2, y + h / 2 - ry)
    ctx.ellipse(x, y + h / 2 - ry, w / 2, ry, 0, 0, Math.PI)
    ctx.closePath()
  } else if (kind === 'queue' || kind === 'topic' || kind === 'bus') {
    const d = r * 1.3
    ctx.moveTo(x, y - d)
    ctx.lineTo(x + d, y)
    ctx.lineTo(x, y + d)
    ctx.lineTo(x - d, y)
    ctx.closePath()
  } else if (kind === 'ui' || kind === 'client' || kind === 'frontend') {
    const s = r * 1.6
    ctx.roundRect(x - s / 2, y - s / 2, s, s, r * 0.35)
  } else {
    ctx.arc(x, y, r, 0, 2 * Math.PI)
  }
}

function pill(ctx: CanvasRenderingContext2D, text: string, x: number, y: number, size: number, fg: string, bg: string) {
  ctx.font = `600 ${size}px system-ui, -apple-system, Segoe UI, sans-serif`
  const w = ctx.measureText(text).width
  const padX = size * 0.4
  const h = size * 1.35
  ctx.fillStyle = bg
  ctx.beginPath()
  ctx.roundRect(x - w / 2 - padX, y, w + padX * 2, h, h / 2)
  ctx.fill()
  ctx.fillStyle = fg
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillText(text, x, y + h / 2)
}

export default function Graph2D(props: ViewProps) {
  const el = useRef<HTMLDivElement>(null)
  const fg = useRef<FG | null>(null)
  const p = useRef(props)
  p.current = props
  const fitted = useRef(false)

  // Create once. Every accessor reads `p.current`, and redraw is not paused,
  // so a highlight or theme change shows on the next frame without rebuilding.
  useEffect(() => {
    const host = el.current!
    const g: FG = new ForceGraph<ViewNode, ViewLink>(host)
    g.autoPauseRedraw(false)
      .nodeId('id')
      .nodeVal('val')
      .nodeRelSize(NODE_REL_SIZE)
      .nodeLabel((n) => nodeTooltip(n))
      .linkLabel((l) => linkTooltip(l, p.current.label))
      .linkCurvature('curvature')
      .linkDirectionalArrowRelPos(1)
      .linkDirectionalParticleSpeed(0.006)
      .warmupTicks(60)
      .cooldownTime(5000)
      .onNodeClick((n) => p.current.onSelectNode(n.id))
      .onLinkClick((l) => p.current.onSelectLink(l.id))
      .onBackgroundClick(() => p.current.onSelectNode(null))
      .onNodeHover((n) => {
        host.style.cursor = n ? 'pointer' : ''
        p.current.onHoverNode(n?.id ?? null)
      })
      .onNodeDragEnd((n) => {
        n.fx = n.x
        n.fy = n.y
      })
      .onEngineStop(() => {
        if (!fitted.current) {
          fitted.current = true
          g.zoomToFit(500, p.current.view.kind === 'flow' ? 110 : 60)
        }
      })

    g.nodeCanvasObjectMode(() => 'replace').nodeCanvasObject((n, ctx, scale) => {
      const { hiNodes, selectedId, nodeColor, showLabels, theme } = p.current
      const x = n.x ?? 0
      const y = n.y ?? 0
      const r = radius(n)
      const hi = !hiNodes || hiNodes.has(n.id)
      const color = nodeColor(n)
      ctx.save()
      ctx.globalAlpha = hi ? 1 : DIM
      if (n.id === selectedId) {
        ctx.beginPath()
        ctx.arc(x, y, r * 1.9, 0, 2 * Math.PI)
        ctx.fillStyle = withAlpha(color, 0.25)
        ctx.fill()
      }
      shapePath(ctx, n.kind, x, y, r)
      const external = n.kind === 'external'
      ctx.fillStyle = external ? withAlpha(color, theme.dark ? 0.25 : 0.18) : color
      ctx.fill()
      ctx.lineWidth = Math.max(1.5 / scale, 0.6)
      ctx.strokeStyle = external ? color : theme.dark ? 'rgba(255,255,255,0.85)' : 'rgba(255,255,255,0.95)'
      if (external) ctx.setLineDash([3 / scale, 2 / scale])
      ctx.stroke()
      ctx.setLineDash([])
      if (showLabels && (scale > 0.8 || n.val > 5 || p.current.view.kind === 'flow' || (hiNodes && hiNodes.has(n.id)))) {
        pill(ctx, n.label, x, y + r * 1.35 + 1, Math.max(11 / scale, 2), theme.fg, withAlpha(theme.dark ? '#0b1020' : '#ffffff', 0.8))
      }
      ctx.restore()
    })
    g.nodePointerAreaPaint((n, color, ctx) => {
      ctx.fillStyle = color
      ctx.beginPath()
      ctx.arc(n.x ?? 0, n.y ?? 0, radius(n) * 1.3, 0, 2 * Math.PI)
      ctx.fill()
    })

    // A rounded hull behind each group, with its name, so each domain reads as
    // a region. Fill and a thick round-joined stroke in one opaque colour under
    // a global alpha give a padded blob without double-darkened edges.
    g.onRenderFramePre((ctx, scale) => {
      const { view, theme } = p.current
      if (view.kind === 'flow') return // a flow is laid out in columns, not by domain
      const groups = new Map<string, ViewNode[]>()
      for (const n of view.nodes) if (n.group) groups.set(n.group, [...(groups.get(n.group) ?? []), n])
      if (groups.size < 2) return
      const PAD = 26
      for (const [name, ns] of groups) {
        const c = p.current.nodeColor(ns[0])
        const hull = convexHull(ns.map((n) => [n.x ?? 0, n.y ?? 0]))
        ctx.save()
        ctx.globalAlpha = theme.dark ? 0.14 : 0.1
        ctx.fillStyle = c
        ctx.strokeStyle = c
        ctx.lineWidth = PAD * 2
        ctx.lineJoin = 'round'
        ctx.lineCap = 'round'
        ctx.beginPath()
        ctx.moveTo(hull[0][0], hull[0][1])
        for (const [x, y] of hull.length > 1 ? hull.slice(1) : hull) ctx.lineTo(x, y)
        ctx.closePath()
        ctx.fill()
        ctx.stroke()
        ctx.restore()
        const top = Math.min(...ns.map((n) => (n.y ?? 0) - radius(n)))
        const cx = ns.reduce((s, n) => s + (n.x ?? 0), 0) / ns.length
        ctx.font = `800 ${Math.max(12 / scale, 3)}px system-ui, -apple-system, Segoe UI, sans-serif`
        ctx.fillStyle = c
        ctx.textAlign = 'center'
        ctx.textBaseline = 'bottom'
        ctx.fillText(name.toUpperCase(), cx, top - PAD + 6)
      }
    })

    g.linkColor((l) => {
      const { hiLinks, linkColor } = p.current
      return withAlpha(linkColor(l), !hiLinks ? (l.step ? 0.9 : 0.55) : hiLinks.has(l.id) ? 1 : 0.07)
    })
      .linkWidth((l) => linkWidth(l) * (l.id === p.current.activeLinkId ? 1.7 : p.current.hiLinks?.has(l.id) && !l.step ? 1.6 : 1))
      .linkLineDash((l) => (l.live ? null : [4, 3]))
      .linkDirectionalArrowLength((l) => (l.step ? 8 : 3.5 + linkWidth(l)))
      .linkDirectionalParticleWidth((l) => linkWidth(l) + 1.5)
      .linkDirectionalParticleColor((l) => p.current.linkColor(l))

    // Flow view: a numbered badge on every call, with its endpoint/topic under it.
    g.linkCanvasObjectMode((l) => (l.step ? 'after' : undefined)).linkCanvasObject((l, ctx, scale) => {
      const { hiLinks, activeLinkId, linkColor, showLabels, theme } = p.current
      const mid = linkMid(l)
      if (!mid) return
      const cur = l.id === activeLinkId
      const k = 1 / Math.max(scale, 0.45)
      const r = (cur ? 13 : 10) * k
      ctx.save()
      ctx.globalAlpha = !hiLinks || hiLinks.has(l.id) ? 1 : 0.12
      ctx.beginPath()
      ctx.arc(mid.x, mid.y, r, 0, 2 * Math.PI)
      ctx.fillStyle = linkColor(l)
      ctx.fill()
      ctx.lineWidth = 2 * k
      ctx.strokeStyle = theme.bg
      ctx.stroke()
      ctx.fillStyle = '#ffffff'
      ctx.font = `700 ${(cur ? 13 : 11) * k}px system-ui, -apple-system, Segoe UI, sans-serif`
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      ctx.fillText(String(l.step), mid.x, mid.y + 0.5 * k)
      const label = l.edges[0]?.label
      // Labels on every line get crowded: show them for the current step, or for all of a short flow.
      if (showLabels && label && (cur || (!activeLinkId && p.current.view.links.length <= 7))) {
        pill(ctx, label, mid.x, mid.y + r + 2 * k, 11 * k, theme.fg, withAlpha(theme.dark ? '#0b1020' : '#ffffff', 0.92))
      }
      ctx.restore()
    })

    g.d3Force('charge')?.strength(-180)
    // Short links inside a group, long ones between groups.
    const sameGroup = (l: ViewLink) => {
      const a = l.source as ViewNode
      const b = l.target as ViewNode
      return !!a.group && a.group === b.group
    }
    const lf = g.d3Force('link') as unknown as { distance: (d: (l: ViewLink) => number) => { strength: (s: (l: ViewLink) => number) => void } } | undefined
    lf?.distance((l) => (sameGroup(l) ? 55 : 130)).strength((l) => (sameGroup(l) ? 0.7 : 0.08))
    g.d3Force('collide', forceCollide<ViewNode>((n) => radius(n) + 18) as never)
    g.d3Force('cluster', clusterForce(0.22, () => p.current.view, 2) as never)

    const ro = new ResizeObserver(() => g.width(host.clientWidth).height(host.clientHeight))
    ro.observe(host)
    fg.current = g
    return () => {
      ro.disconnect()
      g._destructor()
      host.replaceChildren()
      fg.current = null
    }
  }, [])

  useEffect(() => {
    fitted.current = false
    fg.current?.graphData({ nodes: props.view.nodes, links: props.view.links })
    // Frame early, once the layout has roughly settled; onEngineStop refines it.
    const pad = props.view.kind === 'flow' ? 110 : 60
    const t1 = setTimeout(() => fg.current?.zoomToFit(300, pad), 150)
    const t2 = setTimeout(() => fg.current?.zoomToFit(500, pad), 1200)
    return () => {
      clearTimeout(t1)
      clearTimeout(t2)
    }
  }, [props.view])

  useEffect(() => {
    fg.current?.linkDirectionalParticles((l) => (p.current.animate && l.live && (!p.current.activeLinkId || l.id === p.current.activeLinkId) ? 2 : 0))
  }, [props.animate, props.view, props.activeLinkId])

  useEffect(() => {
    fg.current?.backgroundColor(props.theme.bg)
  }, [props.theme])

  useEffect(() => {
    // Frame the node together with everything it talks to.
    const id = props.focus?.id
    if (!id) return
    const near = new Set([id, ...(props.view.neighbors.get(id) ?? [])])
    fg.current?.zoomToFit(600, 80, (n) => near.has(n.id))
  }, [props.focus])

  useEffect(() => {
    if (props.fitSeq) fg.current?.zoomToFit(500, props.view.kind === 'flow' ? 110 : 60)
  }, [props.fitSeq])

  return <div ref={el} className="smap-canvas" />
}
