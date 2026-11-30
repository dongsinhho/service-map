/**
 * Everything a person needs to write a service-map file: a starter that opens
 * as-is, the field reference, and a prompt that asks an agent to write the file
 * from the code. One source, so the guide, the downloads and the prompt never
 * disagree with each other (format.test.ts holds them to the parser).
 */

export const STARTER_FILENAME = 'service-map.json'

/** Small, valid and complete: nodes, edges and one flow. Replace the names and keep the shape. */
export const STARTER = `{
  "name": "My system",
  "description": "One sentence about what this map shows.",
  "nodes": [
    { "id": "web", "label": "Web App", "kind": "ui", "group": "frontend", "description": "What the customer uses." },
    { "id": "api", "label": "API", "kind": "service", "group": "backend", "description": "What this service does, in one sentence." },
    { "id": "db", "label": "Database", "kind": "database", "group": "backend" },
    { "id": "mailer", "label": "Email provider", "kind": "external" }
  ],
  "edges": [
    { "from": "web", "to": "api", "type": "http", "label": "GET /items" },
    { "from": "api", "to": "db", "type": "db", "label": "items" },
    { "from": "api", "to": "mailer", "type": "http", "label": "POST /send", "status": "planned" }
  ],
  "flows": [
    {
      "name": "Load items",
      "description": "What happens when the page opens.",
      "steps": [
        { "from": "web", "to": "api", "description": "The page asks for the list." },
        { "from": "api", "to": "db" },
        { "from": "db", "to": "api", "type": "db", "label": "rows", "description": "A reply is a step that goes back." },
        { "from": "api", "to": "web", "type": "http", "label": "200 OK" }
      ]
    }
  ]
}
`

export interface FieldDoc {
  field: string
  required?: boolean
  meaning: string
}

export const FIELDS: FieldDoc[] = [
  { field: 'nodes[].id', required: true, meaning: 'Unique id. Edges and flows refer to it. A plain string works too.' },
  { field: 'nodes[].label', meaning: 'Name shown on the map. Defaults to the id.' },
  { field: 'nodes[].kind', meaning: 'Sets the shape: service (default), ui, database, queue, external.' },
  { field: 'nodes[].group', meaning: 'Domain or team. One group is drawn as one coloured region.' },
  { field: 'nodes[].description', meaning: 'One sentence, shown in the details panel.' },
  { field: 'edges[].from, to', required: true, meaning: 'Ids of the caller and the callee. An id not listed in nodes is added as external.' },
  { field: 'edges[].type', meaning: 'http, grpc, kafka, db, queue … Sets the colour of the line.' },
  { field: 'edges[].label', meaning: 'Endpoint, topic or table.' },
  { field: 'edges[].status', meaning: 'live (default) is a solid line. Anything else, such as planned or tbd, is dashed.' },
  { field: 'edges[].description, evidence', meaning: 'Shown in the details panel. evidence can point at a file and line.' },
  { field: 'flows[].name', required: true, meaning: 'Shown on its button in the Show bar.' },
  { field: 'flows[].steps[]', required: true, meaning: 'The calls in order. { "from", "to" } is enough: type and label come from the matching edge. A step back to an earlier service is a reply.' },
]

export const ACCEPTED_VARIANTS =
  'Also accepted, so many existing graph files open as they are: "links" instead of "edges", "source" and "target" instead of "from" and "to", and "mechanism", "ref" and "note" instead of "type", "label" and "description".'

/**
 * The prompt behind "Create with an agent". It is shown to the person before it
 * is sent, so it is plain English and says what the agent must not do.
 */
export function agentPrompt(): string {
  return `Scan the project in this chat's working directory and write a service map to \`${STARTER_FILENAME}\` at the project root. Read the code; do not guess.

What to look for
- Nodes: every deployable service (a folder with its own Dockerfile, package manifest or entry point), plus the databases, queues and brokers, front-ends, and the external systems it calls (payments, email, ...).
- Edges: HTTP and gRPC clients and the services or URLs they call, message producers and consumers (use the topic name as the label), database access, and config that names another service.
- Groups: put related nodes in one "group" (by folder, team or domain).
- Flows: write 3 to 6 scenarios people care about (for example sign in, place an order). List the calls in the order they happen. A reply is a step that goes back to the caller.

Rules
- Every node needs a unique "id" (lowercase, dashes). Every edge and flow step must use ids that exist in "nodes".
- Only write a connection you saw in the code. Put the file and line in "evidence". If a connection is planned or you are not sure, set "status": "planned" (it is drawn dashed).
- "type" is the transport (http, grpc, kafka, queue, db, event, cache ...). "kind" is the shape (service, ui, database, queue, external).
- Never put secrets, tokens or passwords in the file.
- Keep each description to one short sentence.
- When you are done, tell me how many nodes, edges and flows you wrote, and anything you were unsure about.

Format (valid JSON; this is a small example, not your data):

${STARTER}`
}
