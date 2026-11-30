import { useEffect, useMemo, useRef, useState } from 'react'
import { typeColor, withAlpha, type Flow, type ServiceMap } from './graph'
import type { Theme } from './theme'

/**
 * A flow as a sequence diagram: one column per service, one row per step,
 * read from top to bottom. Unlike a map, nothing can overlap, the order is
 * explicit, and a reply is visibly a reply (an arrow going back).
 */

const HEAD_H = 70
const ROW_H = 78
const TOP_PAD = 34
const MIN_COL = 104
const MIN_SCALE = 0.8

const clip = (s: string, max: number) => (s.length > max ? `${s.slice(0, Math.max(1, max - 1))}…` : s)

export default function SequenceView(props: {
  map: ServiceMap
  flow: Flow
  activeStep: number | null
  colors: Map<string, string>
  theme: Theme
  animate: boolean
  onPick: (i: number) => void
}) {
  const { map, flow, activeStep, colors, theme, animate, onPick } = props
  const box = useRef<HTMLDivElement>(null)
  const [w, setW] = useState(900)

  useEffect(() => {
    const el = box.current!
    const ro = new ResizeObserver(() => setW(el.clientWidth))
    ro.observe(el)
    setW(el.clientWidth)
    return () => ro.disconnect()
  }, [])

  const byId = useMemo(() => new Map(map.nodes.map((n) => [n.id, n])), [map])
  // Columns in the order the story reaches each service.
  const players = useMemo(() => {
    const seen: string[] = []
    for (const s of flow.steps) for (const id of [s.from, s.to]) if (!seen.includes(id)) seen.push(id)
    return seen
  }, [flow])

  // Fit the columns to the panel. A flow with many services is shrunk down to
  // 80%; beyond that the panel scrolls sideways (the service names stay pinned on top).
  const colW = Math.max(MIN_COL, Math.min(300, Math.floor((w - 48) / players.length)))
  const natural = colW * players.length + 48
  const scale = natural > w ? Math.max(w / natural, MIN_SCALE) : 1
  const width = Math.max(w / scale, natural) // drawing width, in drawing units
  const left = (width - colW * players.length) / 2
  const xOf = new Map(players.map((id, i) => [id, left + colW * (i + 0.5)]))
  const bodyH = TOP_PAD + flow.steps.length * ROW_H + 24
  const touched = new Set(activeStep === null ? players : flow.steps.slice(0, activeStep + 1).flatMap((s) => [s.from, s.to]))

  // Keep the current step in view while stepping or playing.
  useEffect(() => {
    if (activeStep === null || !box.current) return
    const y = (HEAD_H + TOP_PAD + activeStep * ROW_H) * scale
    const el = box.current
    if (y < el.scrollTop + HEAD_H + 40 || y > el.scrollTop + el.clientHeight - 60) {
      el.scrollTo?.({ top: Math.max(0, y - el.clientHeight / 2), behavior: 'smooth' })
    }
  }, [activeStep, scale])

  const boxW = Math.min(colW - 14, 170)
  const nameSize = boxW < 120 ? 11.5 : 13
  const wide = boxW >= 140 // room for "kind · group" under the name

  return (
    <div ref={box} className="smap-seq">
      <svg width={width * scale} height={HEAD_H * scale} viewBox={`0 0 ${width} ${HEAD_H}`} className="smap-seq-head" role="img" aria-label="Services in this flow">
        {players.map((id) => {
          const n = byId.get(id)
          const x = xOf.get(id)!
          const c = colors.get(n?.group ?? '') ?? '#94a3b8'
          const on = touched.has(id)
          return (
            <g key={id} opacity={on ? 1 : 0.35}>
              <rect x={x - boxW / 2} y={10} width={boxW} height={48} rx={10} fill={theme.panel} stroke={c} strokeWidth={2} strokeDasharray={n?.kind === 'external' ? '5 3' : undefined} />
              <rect x={x - boxW / 2} y={10} width={6} height={48} rx={3} fill={c} />
              <text x={x + 3} y={31} textAnchor="middle" fontSize={nameSize} fontWeight={700} fill={theme.fg}>{clip(n?.label ?? id, Math.floor((boxW - 10) / (nameSize * 0.53)))}</text>
              <text x={x + 3} y={47} textAnchor="middle" fontSize={10.5} fill={theme.muted}>{clip((wide ? [n?.kind, n?.group] : [n?.group || n?.kind]).filter(Boolean).join(' · '), Math.floor((boxW - 12) / 6.2))}</text>
              <title>{n?.description ?? id}</title>
            </g>
          )
        })}
      </svg>

      <svg width={width * scale} height={bodyH * scale} viewBox={`0 0 ${width} ${bodyH}`} role="img" aria-label="Steps of the flow, in order, top to bottom">
        {players.map((id) => (
          <line key={id} x1={xOf.get(id)} x2={xOf.get(id)} y1={0} y2={bodyH} stroke={theme.border} strokeWidth={2} strokeDasharray="5 5" opacity={touched.has(id) ? 1 : 0.4} />
        ))}

        {flow.steps.map((s, i) => {
          const y = TOP_PAD + i * ROW_H + ROW_H / 2 - 8
          const x1 = xOf.get(s.from)!
          const x2 = xOf.get(s.to)!
          const self = s.from === s.to
          const c = typeColor(s.type)
          const cur = activeStep === i
          const later = activeStep !== null && i > activeStep
          const d = x2 >= x1 ? 1 : -1
          const sw = cur ? 3.2 : 2.2
          const dash = s.status === 'live' ? undefined : '6 4'
          const mid = (x1 + x2) / 2
          return (
            <g key={i} opacity={later ? 0.25 : 1} style={{ cursor: 'pointer' }} onClick={() => onPick(i)}>
              {cur && <rect x={0} y={y - ROW_H / 2 + 8} width={width} height={ROW_H} fill={withAlpha(theme.accent, 0.1)} />}
              {self ? (
                <>
                  <path d={`M${x1},${y - 10} h44 v30 h-44`} fill="none" stroke={c} strokeWidth={sw} strokeDasharray={dash} />
                  <path d={`M${x1},${y + 20} l10,-5 v10 z`} fill={c} />
                </>
              ) : (
                <>
                  <line x1={x1} y1={y} x2={x2 - d * 8} y2={y} stroke={c} strokeWidth={sw} strokeDasharray={dash} />
                  <path d={`M${x2},${y} l${-d * 11},-6 v12 z`} fill={c} />
                </>
              )}
              <g transform={`translate(${x1 + d * (self ? 0 : 18) + (self ? -18 : 0)},${self ? y - 10 : y})`}>
                <circle r={cur ? 13 : 11} fill={c} stroke={theme.bg} strokeWidth={2} />
                <text textAnchor="middle" dy="0.36em" fontSize={cur ? 13 : 11.5} fontWeight={700} fill="#fff">{i + 1}</text>
              </g>
              <text
                x={self ? x1 + 56 : mid}
                y={self ? y + 8 : y - 9}
                textAnchor={self ? 'start' : 'middle'}
                fontSize={12.5}
                fontWeight={cur ? 800 : 600}
                fill={theme.fg}
                stroke={cur ? withAlpha(theme.accent, 0) : theme.bg}
                strokeWidth={4}
                paintOrder="stroke"
              >
                {clip(s.label ?? s.type, 32)}
              </text>
              {!self && (
                <text x={mid} y={y + 17} textAnchor="middle" fontSize={10.5} fill={theme.muted} stroke={theme.bg} strokeWidth={3} paintOrder="stroke">
                  {s.type}{s.status !== 'live' ? ` · ${s.status}` : ''}
                </text>
              )}
              {cur && animate && s.status === 'live' && !self && (
                <circle r={4.5} fill={c}>
                  <animateMotion dur="1.3s" repeatCount="indefinite" path={`M${x1},${y} L${x2},${y}`} />
                </circle>
              )}
              <rect x={Math.min(x1, x2) - 20} y={y - 30} width={Math.abs(x2 - x1) + 40 + (self ? 90 : 0)} height={54} fill="transparent" />
              <title>{[`${i + 1}. ${byId.get(s.from)?.label ?? s.from} → ${byId.get(s.to)?.label ?? s.to}`, s.label, s.description].filter(Boolean).join('\n')}</title>
            </g>
          )
        })}
      </svg>
    </div>
  )
}
