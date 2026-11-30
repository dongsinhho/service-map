import type { GraphView, ViewLink, ViewNode } from './graph'
import type { Theme } from './theme'

/** What both renderers (2D canvas, 3D WebGL) receive. */
export interface ViewProps {
  view: GraphView
  nodeColor: (n: ViewNode) => string
  linkColor: (l: ViewLink) => string
  label: (id: string) => string
  selectedId: string | null
  /** Nodes / links to emphasise; null = nothing is focused, draw everything normally. */
  hiNodes: ReadonlySet<string> | null
  hiLinks: ReadonlySet<string> | null
  showLabels: boolean
  animate: boolean
  theme: Theme
  /** Bumped to ask the view to fly to a node. */
  focus: { id: string; seq: number } | null
  /** Bumped to ask the view to fit everything on screen. */
  fitSeq: number
  /** Flow view: the step being shown right now (drawn bold, with the flowing dots). */
  activeLinkId: string | null
  onSelectNode: (id: string | null) => void
  onSelectLink: (id: string) => void
  onHoverNode: (id: string | null) => void
}

export const NODE_REL_SIZE = 4

export const radius = (n: ViewNode) => Math.sqrt(n.val) * NODE_REL_SIZE

/** Line width grows with the number of edges a line stands for. A flow step is one call, drawn clearly thicker. */
export const linkWidth = (l: ViewLink) => (l.step ? 2.2 : 1 + Math.log2(l.edges.length) * 0.9)

/**
 * The point halfway along a link's drawn curve (2D canvas coordinates).
 * force-graph bends a link with a quadratic curve whose control point sits
 * `length * curvature` to the side of the midpoint; the curve's own midpoint
 * is half way between the line's midpoint and that control point.
 */
export function linkMid(l: ViewLink): { x: number; y: number } | null {
  const a = l.source
  const b = l.target
  if (typeof a !== 'object' || typeof b !== 'object') return null
  const ax = a.x ?? 0
  const ay = a.y ?? 0
  const bx = b.x ?? 0
  const by = b.y ?? 0
  if (a === b) return { x: ax + radius(a) * 1.8, y: ay - radius(a) * 1.8 }
  const ang = Math.atan2(by - ay, bx - ax)
  const d = Math.hypot(bx - ax, by - ay) * l.curvature
  return { x: (ax + bx) / 2 + (d / 2) * Math.cos(ang - Math.PI / 2), y: (ay + by) / 2 + (d / 2) * Math.sin(ang - Math.PI / 2) }
}
