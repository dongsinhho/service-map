import { useEffect, useMemo, useState } from 'react'
import { Bot, Check, Copy, Download, FolderOpen, X } from 'lucide-react'
import example from '../../examples/acme-commerce.json'
import { copyText, downloadText } from './clipboard'
import { ACCEPTED_VARIANTS, FIELDS, STARTER, STARTER_FILENAME, agentPrompt } from './format'
import { useChatOpener } from './hostSdk'

export const EXAMPLE_FILENAME = 'acme-commerce.json'
export const exampleText = () => JSON.stringify(example, null, 2) + '\n'

function CopyButton({ text, label = 'Copy' }: { text: string; label?: string }) {
  const [state, setState] = useState<'idle' | 'ok' | 'fail'>('idle')
  const copy = async () => {
    setState((await copyText(text)) ? 'ok' : 'fail')
    setTimeout(() => setState('idle'), 2200)
  }
  return (
    <button className="smap-btn" onClick={() => void copy()}>
      {state === 'ok' ? <><Check size={14} /> Copied</> : state === 'fail' ? 'Copy failed: select the text and press Ctrl+C' : <><Copy size={14} /> {label}</>}
    </button>
  )
}

/**
 * How to write a service-map file: a starter and an example to copy, download
 * or open, the field reference, and a prompt for an agent. Shown on the start
 * screen and, with a map open, in a dialog behind the Format button.
 */
export default function FormatGuide({ onOpenText }: { onOpenText: (text: string, name: string) => string | null }) {
  const [tab, setTab] = useState<'starter' | 'example'>('starter')
  const openChat = useChatOpener()
  const prompt = useMemo(agentPrompt, [])
  const example = useMemo(exampleText, [])
  const text = tab === 'starter' ? STARTER : example
  const filename = tab === 'starter' ? STARTER_FILENAME : EXAMPLE_FILENAME

  return (
    <div className="smap-guide">
      <section>
        <h3>1. Start from a file</h3>
        <p>
          A map is one JSON file with a list of <code>nodes</code> (the services) and a list of <code>edges</code> (who calls whom). Add <code>flows</code> to walk through a scenario step by step.
        </p>
        <div className="smap-tabs" role="tablist" aria-label="File to start from">
          <button role="tab" aria-selected={tab === 'starter'} onClick={() => setTab('starter')}>Starter (small)</button>
          <button role="tab" aria-selected={tab === 'example'} onClick={() => setTab('example')}>Example (online store)</button>
        </div>
        <pre className="smap-code" tabIndex={0} aria-label={`${filename} contents`}>{text}</pre>
        <div className="smap-row-actions">
          <button className="smap-btn primary" onClick={() => onOpenText(text, tab === 'starter' ? 'Starter' : 'Example')}><FolderOpen size={14} /> Open it here</button>
          <CopyButton text={text} />
          <button className="smap-btn" onClick={() => downloadText(filename, text)}><Download size={14} /> Download {filename}</button>
        </div>
      </section>

      <section>
        <h3>2. Fields</h3>
        <table className="smap-fields">
          <tbody>
            {FIELDS.map((f) => (
              <tr key={f.field}>
                <th scope="row"><code>{f.field}</code>{f.required && <span className="req" title="Required"> *</span>}</th>
                <td>{f.meaning}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="smap-note">* required. {ACCEPTED_VARIANTS}</p>
      </section>

      <section>
        <h3>3. Or let an agent write it from your code</h3>
        <p>
          An agent can read your repository and write <code>{STARTER_FILENAME}</code> for you: services, connections, domains and flows, each connection with the file and line it came from. {openChat ? 'The button opens a new chat with the request typed in. Read it, send it, and when the agent is done, open the file it wrote.' : 'Copy the request below into a chat with your agent, then open the file it writes.'}
        </p>
        <div className="smap-row-actions">
          {openChat && <button className="smap-btn primary" onClick={() => openChat(prompt)}><Bot size={14} /> Create with an agent</button>}
          <CopyButton text={prompt} label="Copy the request" />
        </div>
        <details className="smap-prompt">
          <summary>Show the request</summary>
          <pre className="smap-code" tabIndex={0}>{prompt}</pre>
        </details>
      </section>
    </div>
  )
}

/** The guide as a dialog, for when a map is already open. Esc or a click outside closes it. */
export function GuideModal({ onClose, onOpenText }: { onClose: () => void; onOpenText: (text: string, name: string) => string | null }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])
  return (
    <div className="smap-modal" role="dialog" aria-modal="true" aria-label="File format" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="smap-modal-box">
        <button className="smap-btn smap-modal-x" onClick={onClose} aria-label="Close"><X size={14} /></button>
        <h2>File format</h2>
        <FormatGuide onOpenText={(t, n) => { const err = onOpenText(t, n); if (!err) onClose(); return err }} />
      </div>
    </div>
  )
}
