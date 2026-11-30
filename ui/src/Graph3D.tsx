import { useEffect, useRef } from 'react'
import './tweenFix'
import ForceGraph3D, { type ForceGraph3DInstance } from '3d-force-graph'
import * as THREE from 'three'
import SpriteText from 'three-spritetext'
import { clusterForce, linkTooltip, nodeTooltip, withAlpha, type ViewLink, type ViewNode } from './graph'
import { NODE_REL_SIZE, linkWidth, radius, type ViewProps } from './views'

type FG = ForceGraph3DInstance<ViewNode, ViewLink>

const DIM = 0.18
// Nodes are drawn bigger than in 2D: the camera sits further back in 3D.
const SCALE_3D = 1.5

/** Same shape language as the 2D view: cylinder = database, octahedron = queue, cube = UI. */
function geometry(kind: string, r: number): THREE.BufferGeometry {
  if (kind === 'database') return new THREE.CylinderGeometry(r * 0.85, r * 0.85, r * 1.8, 24)
  if (kind === 'queue' || kind === 'topic' || kind === 'bus') return new THREE.OctahedronGeometry(r * 1.3)
  if (kind === 'ui' || kind === 'client' || kind === 'frontend') return new THREE.BoxGeometry(r * 1.6, r * 1.6, r * 1.6)
  return new THREE.SphereGeometry(r, 24, 16)
}

/** Bring a node and everything it talks to into view. */
function frame(g: FG, view: ViewProps['view'], id: string) {
  const near = new Set([id, ...(view.neighbors.get(id) ?? [])])
  g.zoomToFit(900, 60, (n) => near.has(n.id))
}

export default function Graph3D(props: ViewProps) {
  const el = useRef<HTMLDivElement>(null)
  const fg = useRef<FG | null>(null)
  const p = useRef(props)
  p.current = props
  const fitted = useRef(false)

  useEffect(() => {
    const host = el.current!
    const g = new ForceGraph3D(host, { controlType: 'orbit' }) as unknown as FG
    g.showNavInfo(false)
      .nodeId('id')
      .nodeVal('val')
      .nodeRelSize(NODE_REL_SIZE * SCALE_3D)
      .nodeLabel((n) => nodeTooltip(n))
      .linkLabel((l) => linkTooltip(l, p.current.label))
      .linkCurvature('curvature')
      .linkOpacity(0.9)
      .linkDirectionalArrowRelPos(1)
      .linkDirectionalArrowLength((l) => (l.step ? 9 : 3 + linkWidth(l)))
      .linkDirectionalParticleSpeed(0.006)
      .linkDirectionalParticleWidth((l) => linkWidth(l) + 0.8)
      .linkDirectionalParticleColor((l) => p.current.linkColor(l))
      .warmupTicks(60)
      .cooldownTime(6000)
      .onNodeClick((n) => {
        p.current.onSelectNode(n.id)
        frame(g, p.current.view, n.id)
      })
      .onLinkClick((l) => p.current.onSelectLink(l.id))
      .onBackgroundClick(() => p.current.onSelectNode(null))
      .onNodeHover((n) => {
        host.style.cursor = n ? 'pointer' : ''
        p.current.onHoverNode(n?.id ?? null)
      })
      .onNodeDragEnd((n) => {
        n.fx = n.x
        n.fy = n.y
        n.fz = n.z
      })
      .onEngineStop(() => {
        if (!fitted.current) {
          fitted.current = true
          g.zoomToFit(600, 10)
        }
      })
    g.d3Force('charge')?.strength(-160)
    g.d3Force('cluster', clusterForce(0.2, () => p.current.view, 3) as never)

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
    const pad = props.view.kind === 'flow' ? 60 : 10
    const t1 = setTimeout(() => fg.current?.zoomToFit(300, pad), 200)
    const t2 = setTimeout(() => fg.current?.zoomToFit(600, pad), 1200)
    return () => {
      clearTimeout(t1)
      clearTimeout(t2)
    }
  }, [props.view])

  // WebGL objects hold their colour, so a highlight or theme change rebuilds
  // them. Fresh closures are what tell the library to re-run the accessors.
  useEffect(() => {
    const g = fg.current
    if (!g) return
    const { hiNodes, hiLinks, activeLinkId, selectedId, nodeColor, linkColor, showLabels, theme, animate } = props
    g.backgroundColor(theme.bg)
    g.nodeThreeObject((n) => {
      const hi = !hiNodes || hiNodes.has(n.id)
      const r = radius(n) * SCALE_3D
      const external = n.kind === 'external'
      const color = new THREE.Color(nodeColor(n))
      const mat = new THREE.MeshLambertMaterial({
        color,
        transparent: true,
        opacity: hi ? (external ? 0.45 : 0.95) : DIM,
        emissive: color,
        emissiveIntensity: n.id === selectedId ? 0.6 : 0.15,
      })
      const mesh = new THREE.Mesh(geometry(n.kind, r), mat)
      if (n.id === selectedId) mesh.scale.setScalar(1.35)
      if (showLabels) {
        const s = new SpriteText(n.label, props.view.kind === 'flow' ? 8 : 5.5, theme.fg)
        s.backgroundColor = withAlpha(theme.dark ? '#0b1020' : '#ffffff', 0.75)
        s.padding = 1.2
        s.borderRadius = 2
        s.fontWeight = '600'
        s.material.depthWrite = false
        s.material.opacity = hi ? 1 : DIM
        s.position.y = -(r * 1.5 + 4)
        mesh.add(s)
      }
      return mesh
    })
    g.linkColor((l) => withAlpha(linkColor(l), !hiLinks ? (l.live ? 0.8 : 0.35) : hiLinks.has(l.id) ? 1 : 0.05))
      .linkWidth((l) => (l.step ? (l.id === activeLinkId ? 2.4 : !hiLinks || hiLinks.has(l.id) ? 1.6 : 0.6) : (hiLinks?.has(l.id) ? 1.4 : 0.55) * linkWidth(l)))
      .linkDirectionalParticles((l) => (animate && l.live && (activeLinkId ? l.id === activeLinkId : !hiLinks || hiLinks.has(l.id)) ? 2 : 0))
    // Flow view: a numbered label sits on every call, in the colour of its connection type.
    g.linkThreeObjectExtend((l) => !!l.step)
      .linkThreeObject((l) => {
        if (!l.step) return null as unknown as THREE.Object3D
        const label = l.edges[0]?.label
        const s = new SpriteText(showLabels && label && (l.id === activeLinkId || (!activeLinkId && props.view.links.length <= 7)) ? `${l.step}  ${label}` : String(l.step), l.id === activeLinkId ? 9 : 7, '#ffffff')
        s.backgroundColor = linkColor(l)
        s.padding = [3, 1.6]
        s.borderRadius = 4
        s.fontWeight = '700'
        s.material.depthTest = false
        s.material.depthWrite = false
        s.material.opacity = !hiLinks || hiLinks.has(l.id) ? 1 : 0.15
        s.renderOrder = 999
        return s
      })
      .linkPositionUpdate((obj, { start, end }, l) => {
        if (!l.step || !obj) return false // overview links keep the library's own placement
        const curve = (l as unknown as { __curve?: THREE.Curve<THREE.Vector3> | null }).__curve
        if (curve) obj.position.copy(curve.getPoint(0.5))
        else obj.position.set((start.x + end.x) / 2, (start.y + end.y) / 2, (start.z + end.z) / 2)
        return true
      })
  }, [props.view, props.hiNodes, props.hiLinks, props.activeLinkId, props.selectedId, props.showLabels, props.theme, props.animate, props.nodeColor, props.linkColor])

  useEffect(() => {
    if (fg.current && props.focus) frame(fg.current, props.view, props.focus.id)
  }, [props.focus])

  useEffect(() => {
    if (props.fitSeq) fg.current?.zoomToFit(600, 10)
  }, [props.fitSeq])

  return <div ref={el} className="smap-canvas" />
}
