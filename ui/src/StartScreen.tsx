import { useMemo, useState } from 'react'
import { Network, Upload } from 'lucide-react'
import FormatGuide, { exampleText } from './FormatGuide'
import { parseServiceMapText } from './graph'

const LIVE_CHECK_MAX = 400_000
const count = (n: number, word: string) => `${n} ${word}${n === 1 ? '' : 's'}`

/** A text box that says, as you type, whether the JSON will open and what is wrong when it will not. */
function PasteBox({ onOpenText }: { onOpenText: (text: string, name: string) => string | null }) {
  const [text, setText] = useState('')
  const [late, setLate] = useState<string | null>(null)
  const check = useMemo(
    () => (text.trim() && text.length <= LIVE_CHECK_MAX ? parseServiceMapText(text, 'Pasted map') : null),
    [text],
  )
  const open = () => setLate(onOpenText(text, 'Pasted map'))
  const error = check && 'error' in check ? check.error : late
  const ok = check && 'map' in check ? check.map : null

  return (
    <div className="smap-card">
      <h3>Or paste JSON</h3>
      <textarea
        value={text}
        onChange={(e) => { setText(e.target.value); setLate(null) }}
        onKeyDown={(e) => { if (e.key === 'Enter' && (e.ctrlKey || e.metaKey) && text.trim()) open() }}
        placeholder='{ "nodes": [ ... ], "edges": [ ... ] }'
        rows={6}
        spellCheck={false}
        aria-label="Paste service map JSON"
      />
      <div className="smap-row-actions">
        <button className="smap-btn primary" onClick={open} disabled={!text.trim() || (!!check && 'error' in check)}>Open</button>
        {ok && (
          <span className="smap-ok">
            Looks good: {count(ok.nodes.length, 'node')}, {count(ok.edges.length, 'edge')}{ok.flows.length ? `, ${count(ok.flows.length, 'flow')}` : ''}
          </span>
        )}
      </div>
      {error && <div className="smap-err" role="alert">{error}</div>}
      {ok && ok.warnings.length > 0 && (
        <div className="smap-warn">
          {ok.warnings.slice(0, 4).map((w) => <div key={w}>{w}</div>)}
          {ok.warnings.length > 4 && <div>+{ok.warnings.length - 4} more</div>}
        </div>
      )}
    </div>
  )
}

/** What shows before a map is open: load a file, paste one, or learn how to write one. */
export default function StartScreen(props: {
  error: string | null
  onPick: () => void
  onOpenText: (text: string, name: string) => string | null
  accent: string
}) {
  const { error, onPick, onOpenText, accent } = props
  return (
    <div className="smap-start">
      <div className="smap-drop">
        <Network size={40} color={accent} />
        <h2>Open a service map</h2>
        <p>Drop a JSON file here, paste it with Ctrl/Cmd+V, or pick a file. The file stays in your browser; nothing is uploaded.</p>
        <div className="actions">
          <button className="smap-btn primary" onClick={onPick}><Upload size={14} /> Open file</button>
          <button className="smap-btn" onClick={() => onOpenText(exampleText(), 'Example')}>Load example</button>
        </div>
        {error && <div className="smap-err" role="alert">{error}</div>}
      </div>
      <PasteBox onOpenText={onOpenText} />
      <div className="smap-card">
        <h3 className="smap-card-title">No file yet? Here is how to write one</h3>
        <FormatGuide onOpenText={onOpenText} />
      </div>
    </div>
  )
}
