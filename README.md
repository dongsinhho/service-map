# Service Map

A [Kiro Crew](https://kiro.dev/docs/crew/) app that turns a JSON file of services and their connections into an interactive map, in 2D or 3D.

![2D view](assets/screenshot-2d.png)

## What it is for

Architecture knowledge usually lives in people's heads, in wiki pages that drift, or in a graph file nobody can read. This app draws that file so a reader can see the whole system at once:

- each domain (group) is its own coloured region;
- each connection type (HTTP, Kafka, gRPC, database …) has its own colour;
- planned or unconfirmed links are dashed;
- many topics between the same two services are one thicker line, not a tangle.

Click a service to see everything it calls and everything that calls it, with the endpoint or topic of each edge.

![Details of one service](assets/screenshot-details.png)

## Flows: follow one story at a time

A map of the whole system shows who *can* talk to whom. A flow shows what *happens* in one scenario, such as "Place an order" or "Sign in". When the file defines flows, a **Show** bar appears above the map with **Whole system** and one button per flow.

![Place an order as a sequence diagram](assets/screenshot-sequence.png)

Opening a flow hides every service that takes no part in it and shows the rest in three ways:

- **Sequence** (the default): one column per service, one row per step, read from top to bottom. Nothing overlaps, the order is explicit, and a reply is an arrow going back.
- **2D map**: the same services left to right, in the order the story reaches them, with a numbered badge on every call.
- **3D map**: the same layout in 3D, one depth layer per group.

Press **Play** to watch the flow one step at a time, or use the **←** and **→** keys. The step being shown is highlighted, later steps fade, and a bar above the diagram says what the step does. **Esc** (or **All**) shows every step again. Click any step in the list or in the diagram to jump to it.

The 3D view uses the same colours and shapes. Rotate it to see dense systems from another angle.

![3D view](assets/screenshot-3d.png)

## Use it

1. Install it, in one of three ways:
   - **From the App Store**: find **Service Map** and click **Install**.
   - **From this repository** (no registry needed):
     `kirocrew app install https://github.com/dongsinhho/service-map.git --ref v0.3.1`
   - **As a registry**: in Kiro Crew settings add `https://github.com/dongsinhho/service-map.git` (branch `main`) under registries. The store reads [`app-registry.json`](app-registry.json) at the root of this repo, so **Service Map** then appears in the **App Store**. The registry list is cached for an hour; refresh it with `POST /api/apps/registries/refresh`.
2. **Enable it from the dashboard and trust it.** Open **App Store**, find **Service Map** under Installed, and click **Enable**. Kiro Crew asks you to trust any third-party app before it runs; accept. Service Map has no backend, scripts, hooks or permissions. Its page is JavaScript that runs in the dashboard, and your file never leaves the browser.
   - Until the app is trusted, enabling is refused (`blocked by execution policy`, or `app_execution_denied`). That includes `kirocrew app enable service-map`: the command line cannot show the trust prompt, so use the dashboard.
   - Setting `agent.apps_allow_third_party` to `true` also lets it through, but it trusts every third-party app, so the per-app prompt is the better choice.
3. Open **Service Map** in the sidebar.
4. Load a map. You can drop a `.json` file on the page, paste the JSON with Ctrl/Cmd+V, click **Open file**, or click **Load example**. No file yet? See [No file yet?](#no-file-yet-start-from-a-template-or-let-an-agent-write-it).

Ways to explore the map:

- **Flows**: click a flow in the **Show** bar, then press Play or use ← →. See [Flows](#flows-follow-one-story-at-a-time).
- **Find a service**: type in the search box. Matches are highlighted, and clicking a result frames it with its neighbours.
- **Filter**: click a connection type, status or group in the sidebar to hide or show it.
- **Details**: click a node or a line. Click a peer in the panel to jump to it.
- **2D**: scroll to zoom and drag to pan. Drag a node to pin it where you want it.
- **3D**: drag to rotate, right-drag to pan, scroll to zoom.

The last map you opened is kept in your browser's local storage, so it is still there next time. The **✕** button closes it and forgets it. The file never leaves your browser. The app has no backend and asks for no permissions.

## No file yet? Start from a template, or let an agent write it

The first screen is also a short guide to the file format, so nobody has to leave the app to learn it. With a map open, the **Format** button in the top bar shows the same guide in a dialog.

![The file format guide](assets/screenshot-format.png)

- **Starter**: a small, valid file with nodes, edges and one flow. **Open it here**, **Copy** it, or **Download** `service-map.json` and change the names.
- **Example**: the full online-store file from this repository, with the same three buttons.
- **Fields**: every field with a one-line meaning, and the ones that are required.
- **Paste box**: checks your JSON as you type. It says "Looks good" with the counts, or points at the problem: the line and column of a syntax error (with a hint for the usual trailing comma), or which `nodes[3]`, `edges[7]` or `flows[0].steps[2]` was skipped and why.
- **Create with an agent**: opens a new chat in Kiro Crew with a request typed in (not sent), asking the agent to read the project in that chat and write `service-map.json`: services, connections with the file and line they came from, domains and flows. Read the request, send it, and when the agent is done, open the file it wrote. On a host without chat launching, **Copy the request** gives you the same text to paste into any chat. The app itself reads no files and needs no permissions; the agent does the reading, in your own session.

## File format

```json
{
  "name": "Acme Commerce",
  "description": "optional",
  "nodes": [
    { "id": "order", "label": "Order", "kind": "service", "group": "ordering", "description": "Owns the order life cycle." },
    { "id": "orders-db", "label": "Orders DB", "kind": "database", "group": "ordering" },
    { "id": "stripe", "label": "Stripe", "kind": "external" }
  ],
  "edges": [
    { "from": "order", "to": "orders-db", "type": "db", "label": "orders" },
    { "from": "order", "to": "stripe", "type": "http", "label": "Charges API" },
    { "from": "order", "to": "wallet", "type": "kafka", "label": "order.cancelled", "status": "planned" }
  ]
}
```

| Field | Required | Meaning |
|---|---|---|
| `nodes[].id` | yes | Unique id that edges refer to. A plain string works as a node too. |
| `nodes[].label` | no | Display name. Defaults to `id`. |
| `nodes[].kind` | no | Sets the shape: `service` (circle, default), `ui` / `client` (square), `database` (cylinder), `queue` / `topic` / `bus` (diamond), `external` (dashed outline). |
| `nodes[].group` | no | Domain, team or bounded context. One group is drawn as one region. |
| `nodes[].description`, `tags` | no | Shown in the details panel. |
| `edges[].from`, `to` | yes | Node ids. A node that is used but not declared is added as `external`. |
| `edges[].type` | no | Transport or relationship, e.g. `http`, `kafka`, `grpc`, `db`. Sets the colour. Defaults to `link`. |
| `edges[].label` | no | Endpoint, topic, table … |
| `edges[].status` | no | `live` (default) draws a solid line. Any other value, such as `planned`, `tbd` or `deprecated`, draws a dashed line. |
| `edges[].description`, `evidence` | no | Shown in the details panel. |

### Flows (optional)

Add a top-level `flows` list. Each flow is a name and an ordered list of calls:

```json
"flows": [
  {
    "id": "order",
    "name": "Place an order",
    "description": "From the Buy button to a confirmation email.",
    "steps": [
      { "from": "web-app", "to": "api-gateway", "type": "http", "label": "POST /orders", "description": "The customer presses Buy." },
      { "from": "api-gateway", "to": "order" },
      { "from": "order", "to": "payment", "description": "Ask payment to charge the customer." },
      { "from": "payment", "to": "order", "type": "http", "label": "200 paid" }
    ]
  }
]
```

| Field | Required | Meaning |
|---|---|---|
| `flows[].name` | yes | Shown on the button in the Show bar. |
| `flows[].id`, `description` | no | `id` defaults to the name. The description shows above the steps. |
| `steps[].from`, `to` | yes | Node ids. A step may go back to an earlier service; that is how a reply is drawn. |
| `steps[].type`, `label`, `status` | no | A step with only `from` and `to` borrows these from the matching edge in `edges`, so the file does not say everything twice. State them to override, or to describe a call that has no edge (such as a reply). |
| `steps[].description` | no | One sentence on what the step does. Shown in the step list and above the diagram. |

A step that uses a node the file does not declare adds it as `external`. A step without `from` or `to` is skipped, and the sidebar says how many were.

### Other accepted shapes

The app also reads common variants, so many existing files open without conversion:

- `links` instead of `edges`, and `source` / `target` instead of `from` / `to`, as in d3 and force-graph data;
- `mechanism`, `ref` and `note` instead of `type`, `label` and `description`.

An edge without a `from` or `to` is skipped, and the sidebar says how many were skipped.

A full example is in [`examples/acme-commerce.json`](examples/acme-commerce.json). Every name in it is made up.

## Develop

Requirements: Node.js 20+ and npm.

```bash
cd ui
npm ci
npm run dev        # local preview at http://localhost:5173 (add ?theme=dark)
npm test           # parser and view-model tests
npm run typecheck
npm run build      # writes ui/dist/, which must be committed
```

Registry installs are a plain `git clone` with no build step, so `ui/dist/` is committed. Rebuild and commit it after every UI change.

To try the app in your own Crew before you publish:

```bash
kirocrew app install /path/to/service-map      # or: kirocrew app install https://github.com/<you>/service-map.git --ref main
# Enable it in the dashboard (App Store, Installed, Service Map) and accept the trust prompt.
# `kirocrew app enable` is refused for a third-party app that is not trusted yet.
kirocrew app dev service-map                    # optional: reload on file changes
```

### Code layout

```
app.json              manifest: one UI page, no backend, no permissions
assets/               store icon, hero images, screenshots
examples/             example map (fictional)
ui/src/graph.ts       parse the file, build the view model, colours, layout forces
ui/src/Graph2D.tsx    canvas renderer (force-graph)
ui/src/Graph3D.tsx    WebGL renderer (3d-force-graph / three.js), loaded only when 3D is opened
ui/src/SequenceView.tsx  sequence diagram (SVG) for one flow
ui/src/tweenFix.ts    works around "t.remove is not a function" in three-render-objects (see the file)
ui/src/App.tsx        page: loading, sidebar, filters, details panel
ui/src/StartScreen.tsx  first screen: open, paste with live check
ui/src/FormatGuide.tsx  starter, example, field table and the agent request (also the Format dialog)
ui/src/format.ts      the starter, the field table and the agent request: one source for all three
ui/src/hostSdk.ts     the host chat launcher, behind a feature check
ui/dev/               local preview harness; app-sdk-stub.ts stands in for the dashboard's `@kirocrew/app-sdk`
```

React and lucide-react come from the Crew dashboard at runtime and are not bundled. The 3D chunk is about 400 KB gzipped and loads only when someone opens 3D.

## License

MIT
