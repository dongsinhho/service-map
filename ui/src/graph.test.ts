import { describe, expect, it } from 'vitest'
import example from '../../examples/acme-commerce.json'
import { buildFlowView, buildView, escapeHtml, parseServiceMap } from './graph'

const noFilters = { hiddenTypes: new Set<string>(), hiddenStatuses: new Set<string>(), hiddenGroups: new Set<string>() }

describe('parseServiceMap', () => {
  it('reads the documented format (the bundled example)', () => {
    const m = parseServiceMap(example)
    expect(m.name).toBe('Acme Commerce')
    expect(m.nodes.length).toBe(24)
    expect(m.warnings).toEqual([])
    expect(m.edges.find((e) => e.from === 'event-bus' && e.to === 'wallet')?.status).toBe('planned')
  })

  it('reads variants: links/source/target, mechanism/ref/note, null targets, undeclared nodes', () => {
    const m = parseServiceMap({
      nodes: [{ id: 'a', kind: 'service' }, 'b'],
      links: [
        { source: 'a', target: 'b', mechanism: 'Kafka', ref: 'T1', status: 'tbd', note: 'n' },
        { from: 'a', to: null, mechanism: 'kafka' },
        { from: 'b', to: 'ghost', type: 'http' },
      ],
    })
    expect(m.edges[0]).toMatchObject({ from: 'a', to: 'b', type: 'kafka', label: 'T1', status: 'tbd', description: 'n' })
    expect(m.edges.length).toBe(2)
    expect(m.nodes.find((n) => n.id === 'ghost')?.kind).toBe('external')
    expect(m.warnings.length).toBe(2)
  })

  it('reads flows and lets a step borrow type, label and status from its edge', () => {
    const m = parseServiceMap(example)
    expect(m.flows.map((f) => f.id)).toEqual(['signin', 'browse', 'order', 'fulfil', 'cancel'])
    const order = m.flows.find((f) => f.id === 'order')!
    expect(order.steps).toHaveLength(13)
    expect(order.steps[3]).toMatchObject({ from: 'order', to: 'pricing', type: 'grpc', label: 'FinalPrice' }) // inherited
    expect(order.steps[0]).toMatchObject({ type: 'http', label: 'POST /orders' }) // stated
    expect(m.flows.find((f) => f.id === 'cancel')!.steps[4].status).toBe('planned') // inherited
  })

  it('adds nodes a flow uses but the file does not declare, and skips broken steps', () => {
    const m = parseServiceMap({ nodes: ['a'], edges: [], flows: [{ name: 'F', steps: [{ from: 'a', to: 'x' }, { from: 'a' }] }, { name: 'empty', steps: [] }] })
    expect(m.flows).toHaveLength(1)
    expect(m.flows[0].steps).toHaveLength(1)
    expect(m.nodes.find((n) => n.id === 'x')?.kind).toBe('external')
    expect(m.warnings.length).toBe(3) // the skipped step, the id added as external, and the flow with no steps
  })

  it('rejects input with no graph in it', () => {
    expect(() => parseServiceMap([])).toThrow()
    expect(() => parseServiceMap({ foo: 1 })).toThrow()
  })
})

describe('buildView', () => {
  it('merges edges with the same from/to/type into one line and spreads reverse lines', () => {
    const m = parseServiceMap({
      nodes: ['a', 'b'],
      edges: [
        { from: 'a', to: 'b', type: 'kafka', label: 't1' },
        { from: 'a', to: 'b', type: 'kafka', label: 't2' },
        { from: 'b', to: 'a', type: 'http' },
      ],
    })
    const v = buildView(m, noFilters, new Map())
    expect(v.links.length).toBe(2)
    expect(v.links.find((l) => l.type === 'kafka')?.edges.length).toBe(2)
    const [c1, c2] = v.links.map((l) => l.curvature)
    expect(c1).not.toBe(0)
    expect(c1).toBe(c2) // opposite directions with equal curvature sit on opposite sides
  })

  it('drops hidden types and the nodes of hidden groups', () => {
    const m = parseServiceMap(example)
    const v = buildView(m, { ...noFilters, hiddenTypes: new Set(['kafka']), hiddenGroups: new Set(['platform']) }, new Map())
    expect(v.links.some((l) => l.type === 'kafka')).toBe(false)
    expect(v.nodes.some((n) => n.group === 'platform')).toBe(false)
  })
})

describe('buildFlowView', () => {
  const m = parseServiceMap(example)
  const flow = m.flows.find((f) => f.id === 'order')!
  const v = buildFlowView(m, flow, new Map())

  it('keeps one numbered line per step and only the services the flow touches', () => {
    expect(v.kind).toBe('flow')
    expect(v.links.map((l) => l.step)).toEqual(flow.steps.map((_, i) => i + 1))
    expect(new Set(v.nodes.map((n) => n.id))).toEqual(new Set(flow.steps.flatMap((s) => [s.from, s.to])))
  })

  it('lays services out left to right in the order the story reaches them, and pins them', () => {
    const x = (id: string) => v.nodes.find((n) => n.id === id)!.fx!
    expect(x('web-app')).toBe(0)
    expect(x('web-app')).toBeLessThan(x('api-gateway'))
    expect(x('api-gateway')).toBeLessThan(x('order'))
    expect(x('order')).toBeLessThan(x('payment'))
    expect(x('payment')).toBeLessThan(x('stripe'))
    // Same column, different rows: nothing sits on top of another service.
    const spots = v.nodes.map((n) => `${n.fx},${n.fy}`)
    expect(new Set(spots).size).toBe(spots.length)
  })

  it('curves a reply so it does not sit on its request', () => {
    const s = parseServiceMap(example)
    const f = buildFlowView(s, s.flows.find((x) => x.id === 'signin')!, new Map())
    const req = f.links.find((l) => l.from === 'api-gateway' && l.to === 'auth')!
    const res = f.links.find((l) => l.from === 'auth' && l.to === 'api-gateway')!
    expect(req.curvature).not.toBe(0)
    expect(req.curvature).toBe(res.curvature) // equal and opposite sides once direction is accounted for
  })
})

it('escapes HTML from untrusted labels before it reaches a tooltip', () => {
  expect(escapeHtml('<img src=x onerror="alert(1)">')).toBe('&lt;img src=x onerror=&quot;alert(1)&quot;&gt;')
})
