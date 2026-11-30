import { describe, expect, it } from 'vitest'
import { FIELDS, STARTER, STARTER_FILENAME, agentPrompt } from './format'
import { describeJsonError, parseServiceMap, parseServiceMapText } from './graph'

describe('the starter file (what people copy and download)', () => {
  it('opens as it is, with nothing to warn about', () => {
    const r = parseServiceMapText(STARTER, 'Starter')
    if ('error' in r) throw new Error(r.error)
    expect(r.map.warnings).toEqual([])
    expect(r.map.nodes).toHaveLength(4)
    expect(r.map.edges).toHaveLength(3)
    expect(r.map.flows).toHaveLength(1)
  })

  it('shows the shortcuts it teaches: a bare step borrows from its edge, and a reply goes back', () => {
    const r = parseServiceMapText(STARTER, 'Starter')
    if ('error' in r) throw new Error(r.error)
    const steps = r.map.flows[0].steps
    expect(steps[1]).toMatchObject({ from: 'api', to: 'db', type: 'db', label: 'items' }) // inherited from the edge
    expect(steps[2]).toMatchObject({ from: 'db', to: 'api' }) // a reply: back to an earlier service
    expect(r.map.edges.find((e) => e.to === 'mailer')?.status).toBe('planned')
  })
})

describe('the agent prompt', () => {
  const p = agentPrompt()
  it('names the file to write and embeds the real starter, so it cannot drift from the parser', () => {
    expect(p).toContain(STARTER_FILENAME)
    expect(p).toContain(STARTER)
  })
  it('tells the agent to stay honest and keep secrets out', () => {
    expect(p).toMatch(/do not guess/i)
    expect(p).toMatch(/never put secrets/i)
    expect(p).toMatch(/evidence/)
  })
})

describe('the field reference', () => {
  it('documents every field the starter uses', () => {
    const doc = FIELDS.map((f) => f.field).join(' ')
    for (const key of ['nodes[].id', 'nodes[].kind', 'nodes[].group', 'edges[].type', 'edges[].status', 'flows[].steps[]']) {
      expect(doc).toContain(key)
    }
  })
})

describe('error messages say where the problem is', () => {
  it('points at the line and column of a JSON syntax error, with a hint for a trailing comma', () => {
    const text = '{\n  "nodes": ["a", "b"],\n  "edges": [],\n}'
    const r = parseServiceMapText(text, 'x')
    if (!('error' in r)) throw new Error('should have failed')
    expect(r.error).toMatch(/line 4/)
    expect(r.error).toMatch(/comma/i)
  })

  it('explains a file that is a bare list, and a file with other keys', () => {
    expect(() => parseServiceMap([])).toThrow(/list/)
    expect(() => parseServiceMap({ foo: 1, bar: 2 })).toThrow(/foo, bar/)
    expect(() => parseServiceMap({ nodes: [] })).toThrow(/No nodes found/)
  })

  it('names the node, edge and step that were dropped', () => {
    const m = parseServiceMap({
      nodes: [{ id: 'a' }, { label: 'no id' }, { id: 'a' }],
      edges: [{ from: 'a' }, { from: 'a', to: 'b' }],
      flows: [{ name: 'F', steps: [{ from: 'a', to: 'b' }, { to: 'b' }] }, { name: 'empty', steps: [] }],
    })
    const all = m.warnings.join('\n')
    expect(all).toMatch(/nodes\[1\] has no "id"/)
    expect(all).toMatch(/nodes\[2\] repeats the id "a"/)
    expect(all).toMatch(/edges\[0\].*flows\[0\]\.steps\[1\]|flows\[0\]\.steps\[1\].*edges\[0\]/s)
    expect(all).toMatch(/flows\[1\] \("empty"\) has no usable steps/)
    expect(all).toMatch(/not listed in "nodes".*b/)
  })

  it('describeJsonError copes with a message that has no position', () => {
    expect(describeJsonError('', new SyntaxError('Unexpected end of JSON input'))).toMatch(/^Not valid JSON:/)
  })
})
