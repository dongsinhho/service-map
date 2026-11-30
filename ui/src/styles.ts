import type { Theme } from './theme'

/**
 * The app's own CSS, scoped under `.smap`. A library-mode build does not load
 * a separate .css file, and the host's utility classes are not guaranteed, so
 * the styles ship inside the bundle as a <style> element.
 */
export const css = (t: Theme) => `
.smap { --bg:${t.bg}; --fg:${t.fg}; --muted:${t.muted}; --panel:${t.panel}; --border:${t.border}; --accent:${t.accent};
  display:flex; flex-direction:column; flex:1 1 auto; height:100%; min-height:560px; width:100%;
  background:var(--bg); color:var(--fg); font:13px/1.45 system-ui,-apple-system,"Segoe UI",sans-serif; position:relative; }
.smap * { box-sizing:border-box; }
.smap-top { display:flex; align-items:center; gap:12px; padding:10px 14px; border-bottom:1px solid var(--border); background:var(--panel); }
.smap-title { flex:1; min-width:0; }
.smap-title h1 { font-size:15px; font-weight:700; margin:0; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
.smap-title p { margin:0; color:var(--muted); font-size:12px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
.smap-btn { display:inline-flex; align-items:center; gap:6px; height:30px; padding:0 10px; border-radius:8px; border:1px solid var(--border);
  background:var(--panel); color:var(--fg); cursor:pointer; font:inherit; font-weight:500; }
.smap-btn:hover { border-color:var(--accent); }
.smap-btn.primary { background:var(--accent); border-color:var(--accent); color:#fff; }
.smap-seg { display:inline-flex; border:1px solid var(--border); border-radius:8px; overflow:hidden; }
.smap-seg button { height:28px; padding:0 12px; border:0; background:transparent; color:var(--muted); cursor:pointer; font:inherit; font-weight:600; }
.smap-seg button[aria-pressed="true"] { background:var(--accent); color:#fff; }
.smap-body { flex:1; display:flex; min-height:0; }
.smap-side { width:260px; flex:none; overflow-y:auto; border-right:1px solid var(--border); background:var(--panel); padding:12px; display:flex; flex-direction:column; gap:16px; }
.smap-side h3 { margin:0 0 6px; font-size:11px; font-weight:700; letter-spacing:.06em; text-transform:uppercase; color:var(--muted); }
.smap-search { position:relative; }
.smap-search input { width:100%; height:32px; border-radius:8px; border:1px solid var(--border); background:var(--bg); color:var(--fg); padding:0 10px 0 30px; font:inherit; }
.smap-search svg { position:absolute; left:9px; top:9px; color:var(--muted); }
.smap-results { margin-top:6px; display:flex; flex-direction:column; gap:2px; }
.smap-row { display:flex; align-items:center; gap:8px; padding:4px 6px; border-radius:6px; cursor:pointer; user-select:none; }
.smap-row:hover { background:color-mix(in srgb, var(--accent) 10%, transparent); }
.smap-row.off { opacity:.4; }
.smap-row .count { margin-left:auto; color:var(--muted); font-variant-numeric:tabular-nums; font-size:12px; }
.smap-dot { width:10px; height:10px; border-radius:50%; flex:none; }
.smap-line { width:18px; height:0; border-top:3px solid; flex:none; border-radius:2px; }
.smap-stats { display:grid; grid-template-columns:repeat(3,1fr); gap:6px; }
.smap-stat { border:1px solid var(--border); border-radius:8px; padding:6px; text-align:center; }
.smap-stat b { display:block; font-size:16px; }
.smap-stat span { font-size:11px; color:var(--muted); }
.smap-toggle { display:flex; align-items:center; gap:8px; cursor:pointer; padding:3px 0; }
.smap-warn { font-size:12px; color:#b45309; background:color-mix(in srgb, #f59e0b 12%, transparent); border-radius:8px; padding:8px; }
.smap-warn div + div { margin-top:4px; }
.smap-stage { flex:1; position:relative; min-width:0; min-height:0; }
.smap-canvas { position:absolute; inset:0; overflow:hidden; }
.smap-hint { position:absolute; left:12px; bottom:10px; color:var(--muted); font-size:12px; pointer-events:none;
  background:color-mix(in srgb, var(--panel) 80%, transparent); padding:4px 8px; border-radius:6px; }
.smap-panel { width:340px; flex:none; overflow-y:auto; border-left:1px solid var(--border); background:var(--panel); padding:14px; }
.smap-panel h2 { margin:0; font-size:16px; }
.smap-panel .meta { display:flex; flex-wrap:wrap; gap:6px; margin:8px 0; }
.smap-badge { display:inline-flex; align-items:center; gap:5px; font-size:11px; font-weight:600; padding:2px 8px; border-radius:999px;
  border:1px solid var(--border); color:var(--fg); }
.smap-panel p { margin:6px 0 12px; color:var(--muted); }
.smap-peer { border:1px solid var(--border); border-radius:10px; padding:8px 10px; margin-bottom:8px; }
.smap-peer > button { all:unset; cursor:pointer; font-weight:700; display:flex; align-items:center; gap:6px; }
.smap-peer > button:hover { color:var(--accent); }
.smap-edge { display:flex; gap:6px; align-items:baseline; margin-top:5px; font-size:12px; }
.smap-edge code { font-family:ui-monospace,Consolas,monospace; font-size:11.5px; word-break:break-all; }
.smap-edge .note { color:var(--muted); display:block; margin-top:2px; }
.smap-empty { flex:1; display:flex; align-items:center; justify-content:center; padding:24px; }
.smap-drop { max-width:560px; width:100%; text-align:center; border:2px dashed var(--border); border-radius:16px; padding:36px 28px; background:var(--panel); }
.smap-drop h2 { margin:10px 0 6px; font-size:18px; }
.smap-drop p { color:var(--muted); margin:0 0 18px; }
.smap-drop .actions { display:flex; gap:8px; justify-content:center; flex-wrap:wrap; }
.smap-err { color:#dc2626; margin-top:14px; }
.smap-dragging { position:absolute; inset:0; z-index:5; display:flex; align-items:center; justify-content:center; font-size:16px; font-weight:700;
  background:color-mix(in srgb, var(--accent) 14%, transparent); border:3px dashed var(--accent); border-radius:12px; pointer-events:none; }
.smap-btn:disabled { opacity:.4; cursor:default; border-color:var(--border); }
.smap-flows { display:flex; align-items:center; gap:8px; padding:8px 14px; border-bottom:1px solid var(--border); background:var(--panel); overflow-x:auto; }
.smap-flows .lbl { font-size:11px; font-weight:700; letter-spacing:.06em; text-transform:uppercase; color:var(--muted); flex:none; }
.smap-chip { flex:none; display:inline-flex; align-items:center; gap:6px; height:30px; padding:0 14px; border-radius:999px; border:1px solid var(--border);
  background:var(--bg); color:var(--fg); cursor:pointer; font:inherit; font-weight:600; white-space:nowrap; }
.smap-chip:hover { border-color:var(--accent); }
.smap-chip.on { background:var(--accent); border-color:var(--accent); color:#fff; }
.smap-chip .n { font-size:11px; font-weight:700; padding:1px 6px; border-radius:999px; background:color-mix(in srgb, currentColor 16%, transparent); }
.smap-flow-title { margin:0 0 4px; font-size:16px; }
.smap-flow-desc { margin:0; color:var(--muted); }
.smap-ctl { display:flex; gap:6px; }
.smap-ctl .primary { flex:1; justify-content:center; }
.smap-steps { list-style:none; margin:0; padding:0; display:flex; flex-direction:column; gap:6px; }
.smap-step { display:flex; gap:10px; padding:8px; border:1px solid var(--border); border-radius:10px; cursor:pointer; transition:opacity .15s; }
.smap-step:hover { border-color:var(--accent); }
.smap-step.on { border-color:var(--accent); background:color-mix(in srgb, var(--accent) 10%, transparent); }
.smap-step.later { opacity:.45; }
.smap-step .who { margin-bottom:3px; }
.smap-step .note, .smap-caption .note { color:var(--muted); font-size:12px; margin-top:3px; }
.smap-step code, .smap-caption code { font-family:ui-monospace,Consolas,monospace; font-size:11.5px; word-break:break-all; }
.num { flex:none; width:22px; height:22px; border-radius:50%; color:#fff; font-size:12px; font-weight:700; display:inline-flex; align-items:center; justify-content:center; }
.smap-caption { position:absolute; top:12px; left:50%; transform:translateX(-50%); max-width:min(760px, calc(100% - 32px)); z-index:2;
  display:flex; align-items:center; gap:10px; padding:8px 14px; border-radius:12px; border:1px solid var(--border);
  background:color-mix(in srgb, var(--panel) 94%, transparent); box-shadow:0 4px 18px rgba(0,0,0,.12); }
.smap-caption .of { margin-left:8px; color:var(--muted); font-variant-numeric:tabular-nums; font-size:12px; flex:none; }
.smap-err { white-space:pre-wrap; word-break:break-word; text-align:left; font-family:ui-monospace,Consolas,monospace; font-size:12px; }
.smap-start { flex:1; min-height:0; overflow-y:auto; padding:24px 16px 40px; display:flex; flex-direction:column; align-items:center; gap:16px; }
.smap-start > * { width:min(820px, 100%); flex:none; }
.smap-card { border:1px solid var(--border); border-radius:16px; background:var(--panel); padding:16px 18px; }
.smap-card h3, .smap-card-title { margin:0 0 10px; font-size:14px; }
.smap-card textarea { width:100%; border:1px solid var(--border); border-radius:10px; background:var(--bg); color:var(--fg); padding:10px; font:12px/1.5 ui-monospace,Consolas,monospace; resize:vertical; }
.smap-ok { color:var(--accent); font-weight:600; }
.smap-row-actions { display:flex; flex-wrap:wrap; align-items:center; gap:8px; margin-top:10px; }
.smap-guide section + section { margin-top:22px; padding-top:18px; border-top:1px solid var(--border); }
.smap-guide h3 { margin:0 0 6px; font-size:14px; }
.smap-guide p { margin:0 0 10px; color:var(--muted); }
.smap-guide code { font-family:ui-monospace,Consolas,monospace; font-size:12px; }
.smap-tabs { display:inline-flex; border:1px solid var(--border); border-radius:8px; overflow:hidden; margin-bottom:8px; }
.smap-tabs button { height:28px; padding:0 12px; border:0; background:transparent; color:var(--muted); cursor:pointer; font:inherit; font-weight:600; }
.smap-tabs button[aria-selected="true"] { background:var(--accent); color:#fff; }
.smap-code { margin:0; max-height:300px; overflow:auto; padding:12px; border:1px solid var(--border); border-radius:10px; background:var(--bg); color:var(--fg);
  font:12px/1.5 ui-monospace,Consolas,monospace; white-space:pre; text-align:left; }
.smap-fields { width:100%; border-collapse:collapse; }
.smap-fields th, .smap-fields td { text-align:left; vertical-align:top; padding:6px 8px; border-bottom:1px solid var(--border); font-weight:400; }
.smap-fields th { white-space:nowrap; width:1%; }
.smap-fields .req { color:#dc2626; font-weight:700; }
.smap-note { font-size:12px; margin-top:8px !important; }
.smap-prompt { margin-top:10px; }
.smap-prompt summary { cursor:pointer; color:var(--muted); font-weight:600; margin-bottom:8px; }
.smap-link { all:unset; cursor:pointer; text-decoration:underline; font-weight:600; }
.smap-modal { position:absolute; inset:0; z-index:20; background:rgba(2,6,23,.5); display:flex; align-items:flex-start; justify-content:center; padding:24px 16px; overflow-y:auto; }
.smap-modal-box { position:relative; width:min(820px, 100%); background:var(--panel); border:1px solid var(--border); border-radius:16px; padding:18px 20px 22px; box-shadow:0 20px 60px rgba(0,0,0,.35); }
.smap-modal-box h2 { margin:0 0 12px; font-size:17px; }
.smap-modal-x { position:absolute; top:14px; right:14px; }
.smap-seq { position:absolute; inset:0; overflow:auto; background:var(--bg); }
.smap-seq svg { display:block; }
.smap-seq-head { position:sticky; top:0; z-index:1; background:var(--bg); border-bottom:1px solid var(--border); }
/* Sequence view: the caption is a bar above the diagram, so it never covers a step. */
.smap-stage.seq { display:flex; flex-direction:column; }
.smap-stage.seq .smap-caption { position:static; transform:none; order:-1; flex:none; max-width:none; border-radius:0; border-width:0 0 1px; box-shadow:none; padding:10px 16px; }
.smap-stage.seq .smap-seq { position:relative; inset:auto; flex:1; min-height:0; }
.smap-tip { font:12px/1.4 system-ui,sans-serif; max-width:320px; }
.smap-tip i { opacity:.75; }
`
