import { $ as e, A as n, B as r, C as i, D as a, E as o, F as s, G as c, H as l, I as u, J as d, K as f, L as p, M as m, N as h, O as g, P as _, Q as v, R as y, S as b, T as x, U as S, V as C, W as w, X as T, Y as ee, Z as E, _ as te, a as ne, b as re, c as ie, d as ae, et as D, f as oe, g as se, h as ce, i as le, j as O, k as ue, l as de, m as k, n as fe, o as pe, p as me, q as he, r as ge, s as _e, t as ve, tt as A, u as ye, v as j, w as M, x as be, y as xe, z as Se } from "./chunks/views-DAzFMoQW.mjs";
import { Component as Ce, Suspense as we, lazy as Te, useCallback as N, useEffect as P, useMemo as F, useRef as I, useState as L } from "react";
import { Bot as Ee, Check as De, ChevronLeft as Oe, ChevronRight as ke, Copy as Ae, Download as je, FileJson as Me, FolderOpen as Ne, Maximize2 as Pe, Network as Fe, Pause as Ie, Play as R, RotateCcw as Le, Search as Re, Upload as ze, X as Be } from "lucide-react";
import * as Ve from "@kirocrew/app-sdk";
import { Fragment as z, jsx as B, jsxs as V } from "react/jsx-runtime";
var He = {
	name: "Acme Commerce",
	description: "A fictional online store, used as the example map. Every name here is made up.",
	nodes: [
		{
			id: "web-app",
			label: "Web App",
			kind: "ui",
			group: "storefront",
			description: "Customer website (Next.js)."
		},
		{
			id: "mobile-app",
			label: "Mobile App",
			kind: "ui",
			group: "storefront",
			description: "iOS and Android app."
		},
		{
			id: "api-gateway",
			label: "API Gateway",
			kind: "service",
			group: "storefront",
			description: "Single entry point for web and mobile; routes, rate-limits and checks tokens."
		},
		{
			id: "auth",
			label: "Auth",
			kind: "service",
			group: "identity",
			description: "Sign-in, sessions and tokens."
		},
		{
			id: "customer",
			label: "Customer",
			kind: "service",
			group: "identity",
			description: "Customer profiles and addresses."
		},
		{
			id: "catalog",
			label: "Catalog",
			kind: "service",
			group: "catalog",
			description: "Products, categories and prices."
		},
		{
			id: "search",
			label: "Search",
			kind: "service",
			group: "catalog",
			description: "Full-text product search, fed by catalog events."
		},
		{
			id: "inventory",
			label: "Inventory",
			kind: "service",
			group: "catalog",
			description: "Stock per warehouse; reserves stock for orders."
		},
		{
			id: "cart",
			label: "Cart",
			kind: "service",
			group: "ordering",
			description: "Shopping carts."
		},
		{
			id: "order",
			label: "Order",
			kind: "service",
			group: "ordering",
			description: "Creates orders and owns the order life cycle."
		},
		{
			id: "pricing",
			label: "Pricing",
			kind: "service",
			group: "ordering",
			description: "Discounts, coupons and tax."
		},
		{
			id: "payment",
			label: "Payment",
			kind: "service",
			group: "payments",
			description: "Charges, refunds and payment state."
		},
		{
			id: "wallet",
			label: "Wallet",
			kind: "service",
			group: "payments",
			description: "Store credit balance per customer."
		},
		{
			id: "shipping",
			label: "Shipping",
			kind: "service",
			group: "fulfillment",
			description: "Shipment creation and tracking."
		},
		{
			id: "warehouse",
			label: "Warehouse",
			kind: "service",
			group: "fulfillment",
			description: "Pick, pack and dispatch."
		},
		{
			id: "notification",
			label: "Notification",
			kind: "service",
			group: "platform",
			description: "Email, SMS and push."
		},
		{
			id: "analytics",
			label: "Analytics",
			kind: "service",
			group: "platform",
			description: "Collects business events for reporting."
		},
		{
			id: "event-bus",
			label: "Event Bus",
			kind: "queue",
			group: "platform",
			description: "Kafka cluster shared by all services."
		},
		{
			id: "orders-db",
			label: "Orders DB",
			kind: "database",
			group: "ordering",
			description: "PostgreSQL."
		},
		{
			id: "catalog-db",
			label: "Catalog DB",
			kind: "database",
			group: "catalog",
			description: "PostgreSQL."
		},
		{
			id: "stripe",
			label: "Stripe",
			kind: "external",
			description: "Card payments provider."
		},
		{
			id: "carrier-api",
			label: "Carrier API",
			kind: "external",
			description: "Third-party courier."
		},
		{
			id: "sendgrid",
			label: "SendGrid",
			kind: "external",
			description: "Email delivery."
		},
		{
			id: "twilio",
			label: "Twilio",
			kind: "external",
			description: "SMS delivery."
		}
	],
	edges: [
		{
			from: "web-app",
			to: "api-gateway",
			type: "http",
			label: "HTTPS /api/*"
		},
		{
			from: "mobile-app",
			to: "api-gateway",
			type: "http",
			label: "HTTPS /api/*"
		},
		{
			from: "api-gateway",
			to: "auth",
			type: "grpc",
			label: "VerifyToken"
		},
		{
			from: "api-gateway",
			to: "catalog",
			type: "http",
			label: "GET /products"
		},
		{
			from: "api-gateway",
			to: "search",
			type: "http",
			label: "GET /search"
		},
		{
			from: "api-gateway",
			to: "cart",
			type: "http",
			label: "/carts"
		},
		{
			from: "api-gateway",
			to: "order",
			type: "http",
			label: "POST /orders"
		},
		{
			from: "api-gateway",
			to: "order",
			type: "http",
			label: "GET /orders/{id}"
		},
		{
			from: "api-gateway",
			to: "customer",
			type: "http",
			label: "/me"
		},
		{
			from: "auth",
			to: "customer",
			type: "grpc",
			label: "GetCustomer"
		},
		{
			from: "cart",
			to: "catalog",
			type: "grpc",
			label: "GetProduct"
		},
		{
			from: "cart",
			to: "pricing",
			type: "grpc",
			label: "Quote"
		},
		{
			from: "order",
			to: "pricing",
			type: "grpc",
			label: "FinalPrice"
		},
		{
			from: "order",
			to: "inventory",
			type: "grpc",
			label: "Reserve"
		},
		{
			from: "order",
			to: "payment",
			type: "http",
			label: "POST /charges"
		},
		{
			from: "order",
			to: "orders-db",
			type: "db",
			label: "orders, order_items"
		},
		{
			from: "catalog",
			to: "catalog-db",
			type: "db",
			label: "products, prices"
		},
		{
			from: "payment",
			to: "stripe",
			type: "http",
			label: "Charges API"
		},
		{
			from: "payment",
			to: "wallet",
			type: "grpc",
			label: "Debit"
		},
		{
			from: "shipping",
			to: "carrier-api",
			type: "http",
			label: "Create shipment"
		},
		{
			from: "notification",
			to: "sendgrid",
			type: "http",
			label: "Send email"
		},
		{
			from: "notification",
			to: "twilio",
			type: "http",
			label: "Send SMS"
		},
		{
			from: "order",
			to: "event-bus",
			type: "kafka",
			label: "order.created"
		},
		{
			from: "order",
			to: "event-bus",
			type: "kafka",
			label: "order.cancelled"
		},
		{
			from: "payment",
			to: "event-bus",
			type: "kafka",
			label: "payment.succeeded"
		},
		{
			from: "payment",
			to: "event-bus",
			type: "kafka",
			label: "payment.failed"
		},
		{
			from: "catalog",
			to: "event-bus",
			type: "kafka",
			label: "product.updated"
		},
		{
			from: "warehouse",
			to: "event-bus",
			type: "kafka",
			label: "parcel.dispatched"
		},
		{
			from: "shipping",
			to: "event-bus",
			type: "kafka",
			label: "shipment.delivered"
		},
		{
			from: "event-bus",
			to: "search",
			type: "kafka",
			label: "product.updated"
		},
		{
			from: "event-bus",
			to: "order",
			type: "kafka",
			label: "payment.succeeded"
		},
		{
			from: "event-bus",
			to: "order",
			type: "kafka",
			label: "payment.failed"
		},
		{
			from: "event-bus",
			to: "order",
			type: "kafka",
			label: "shipment.delivered"
		},
		{
			from: "event-bus",
			to: "warehouse",
			type: "kafka",
			label: "order.created"
		},
		{
			from: "event-bus",
			to: "inventory",
			type: "kafka",
			label: "order.cancelled"
		},
		{
			from: "event-bus",
			to: "shipping",
			type: "kafka",
			label: "parcel.dispatched"
		},
		{
			from: "event-bus",
			to: "notification",
			type: "kafka",
			label: "order.created"
		},
		{
			from: "event-bus",
			to: "notification",
			type: "kafka",
			label: "shipment.delivered"
		},
		{
			from: "event-bus",
			to: "analytics",
			type: "kafka",
			label: "order.*, payment.*"
		},
		{
			from: "event-bus",
			to: "wallet",
			type: "kafka",
			label: "order.cancelled",
			status: "planned",
			description: "Refund to store credit. Not built yet."
		},
		{
			from: "analytics",
			to: "customer",
			type: "http",
			label: "GET /segments",
			status: "planned"
		}
	],
	flows: [
		{
			id: "signin",
			name: "Sign in",
			description: "A customer signs in and gets a session token that every later call carries.",
			steps: [
				{
					from: "web-app",
					to: "api-gateway",
					type: "http",
					label: "POST /login",
					description: "The customer submits an email and password."
				},
				{
					from: "api-gateway",
					to: "auth",
					type: "grpc",
					label: "Login",
					description: "The gateway forwards the credentials."
				},
				{
					from: "auth",
					to: "customer",
					description: "Auth loads the customer profile to check the account is active."
				},
				{
					from: "auth",
					to: "api-gateway",
					type: "grpc",
					label: "Token",
					description: "Auth answers with a signed session token."
				},
				{
					from: "api-gateway",
					to: "web-app",
					type: "http",
					label: "200 + token",
					description: "The app keeps the token and sends it with every later call."
				}
			]
		},
		{
			id: "browse",
			name: "Browse & search",
			description: "What happens when a customer looks for a product, and how search stays up to date.",
			steps: [
				{
					from: "web-app",
					to: "api-gateway",
					type: "http",
					label: "GET /products?q=shoes"
				},
				{
					from: "api-gateway",
					to: "auth",
					description: "Check the token before doing any work."
				},
				{
					from: "api-gateway",
					to: "search",
					description: "Search returns the ids of matching products."
				},
				{
					from: "api-gateway",
					to: "catalog",
					description: "Catalog adds names, photos and prices."
				},
				{
					from: "catalog",
					to: "catalog-db"
				},
				{
					from: "catalog",
					to: "event-bus",
					description: "Behind the scenes: when a product changes, catalog announces it."
				},
				{
					from: "event-bus",
					to: "search",
					description: "Search re-indexes the product, so results stay fresh."
				}
			]
		},
		{
			id: "order",
			name: "Place an order",
			description: "From the Buy button to a confirmation email: pricing, stock, payment, then the warehouse.",
			steps: [
				{
					from: "web-app",
					to: "api-gateway",
					type: "http",
					label: "POST /orders",
					description: "The customer presses Buy."
				},
				{
					from: "api-gateway",
					to: "auth",
					description: "Reject the call if the token is not valid."
				},
				{
					from: "api-gateway",
					to: "order",
					label: "POST /orders"
				},
				{
					from: "order",
					to: "pricing",
					description: "Apply discounts, coupons and tax."
				},
				{
					from: "order",
					to: "inventory",
					description: "Hold the stock for this order."
				},
				{
					from: "order",
					to: "orders-db",
					description: "Save the order as pending."
				},
				{
					from: "order",
					to: "payment",
					description: "Ask payment to charge the customer."
				},
				{
					from: "payment",
					to: "stripe",
					description: "The card is charged."
				},
				{
					from: "payment",
					to: "event-bus",
					label: "payment.succeeded",
					description: "Payment tells everyone the money arrived."
				},
				{
					from: "event-bus",
					to: "order",
					label: "payment.succeeded",
					description: "Order marks itself as paid."
				},
				{
					from: "order",
					to: "event-bus",
					label: "order.created",
					description: "Order announces that there is work to do."
				},
				{
					from: "event-bus",
					to: "warehouse",
					label: "order.created",
					description: "The warehouse starts picking the items."
				},
				{
					from: "event-bus",
					to: "notification",
					label: "order.created",
					description: "The customer gets a confirmation email."
				}
			]
		},
		{
			id: "fulfil",
			name: "Ship & notify",
			description: "From a packed parcel to a delivered order, and the messages the customer gets on the way.",
			steps: [
				{
					from: "warehouse",
					to: "event-bus",
					label: "parcel.dispatched",
					description: "The parcel leaves the warehouse."
				},
				{
					from: "event-bus",
					to: "shipping",
					label: "parcel.dispatched"
				},
				{
					from: "shipping",
					to: "carrier-api",
					description: "Book the courier and get a tracking number."
				},
				{
					from: "shipping",
					to: "event-bus",
					label: "shipment.delivered",
					description: "The courier reports the delivery."
				},
				{
					from: "event-bus",
					to: "order",
					label: "shipment.delivered",
					description: "Order is marked as delivered."
				},
				{
					from: "event-bus",
					to: "notification",
					label: "shipment.delivered"
				},
				{
					from: "notification",
					to: "sendgrid",
					description: "Delivery email."
				},
				{
					from: "notification",
					to: "twilio",
					description: "Delivery SMS."
				}
			]
		},
		{
			id: "cancel",
			name: "Cancel & refund",
			description: "A customer cancels an order. The refund to store credit is planned, not built yet.",
			steps: [
				{
					from: "web-app",
					to: "api-gateway",
					type: "http",
					label: "POST /orders/{id}/cancel"
				},
				{
					from: "api-gateway",
					to: "order",
					type: "http",
					label: "POST /orders/{id}/cancel"
				},
				{
					from: "order",
					to: "event-bus",
					label: "order.cancelled",
					description: "Order announces the cancellation."
				},
				{
					from: "event-bus",
					to: "inventory",
					label: "order.cancelled",
					description: "The reserved stock is released."
				},
				{
					from: "event-bus",
					to: "wallet",
					label: "order.cancelled",
					description: "Refund to store credit. Not built yet."
				}
			]
		}
	]
};
// src/clipboard.ts
async function Ue(e) {
	try {
		return await navigator.clipboard.writeText(e), !0;
	} catch {}
	let n = document.createElement("textarea");
	n.value = e, n.setAttribute("readonly", ""), n.style.cssText = "position:fixed;top:0;left:0;opacity:0", document.body.appendChild(n), n.select();
	try {
		return document.execCommand("copy");
	} catch {
		return !1;
	} finally {
		n.remove();
	}
}
function H(e, n) {
	let r = URL.createObjectURL(new Blob([n], { type: "application/json" })), i = document.createElement("a");
	i.href = r, i.download = e, document.body.appendChild(i), i.click(), i.remove(), setTimeout(() => URL.revokeObjectURL(r), 1e3);
}
// src/format.ts
var We = "service-map.json", Ge = "{\n  \"name\": \"My system\",\n  \"description\": \"One sentence about what this map shows.\",\n  \"nodes\": [\n    { \"id\": \"web\", \"label\": \"Web App\", \"kind\": \"ui\", \"group\": \"frontend\", \"description\": \"What the customer uses.\" },\n    { \"id\": \"api\", \"label\": \"API\", \"kind\": \"service\", \"group\": \"backend\", \"description\": \"What this service does, in one sentence.\" },\n    { \"id\": \"db\", \"label\": \"Database\", \"kind\": \"database\", \"group\": \"backend\" },\n    { \"id\": \"mailer\", \"label\": \"Email provider\", \"kind\": \"external\" }\n  ],\n  \"edges\": [\n    { \"from\": \"web\", \"to\": \"api\", \"type\": \"http\", \"label\": \"GET /items\" },\n    { \"from\": \"api\", \"to\": \"db\", \"type\": \"db\", \"label\": \"items\" },\n    { \"from\": \"api\", \"to\": \"mailer\", \"type\": \"http\", \"label\": \"POST /send\", \"status\": \"planned\" }\n  ],\n  \"flows\": [\n    {\n      \"name\": \"Load items\",\n      \"description\": \"What happens when the page opens.\",\n      \"steps\": [\n        { \"from\": \"web\", \"to\": \"api\", \"description\": \"The page asks for the list.\" },\n        { \"from\": \"api\", \"to\": \"db\" },\n        { \"from\": \"db\", \"to\": \"api\", \"type\": \"db\", \"label\": \"rows\", \"description\": \"A reply is a step that goes back.\" },\n        { \"from\": \"api\", \"to\": \"web\", \"type\": \"http\", \"label\": \"200 OK\" }\n      ]\n    }\n  ]\n}\n", Ke = [
	{
		field: "nodes[].id",
		required: !0,
		meaning: "Unique id. Edges and flows refer to it. A plain string works too."
	},
	{
		field: "nodes[].label",
		meaning: "Name shown on the map. Defaults to the id."
	},
	{
		field: "nodes[].kind",
		meaning: "Sets the shape: service (default), ui, database, queue, external."
	},
	{
		field: "nodes[].group",
		meaning: "Domain or team. One group is drawn as one coloured region."
	},
	{
		field: "nodes[].description",
		meaning: "One sentence, shown in the details panel."
	},
	{
		field: "edges[].from, to",
		required: !0,
		meaning: "Ids of the caller and the callee. An id not listed in nodes is added as external."
	},
	{
		field: "edges[].type",
		meaning: "http, grpc, kafka, db, queue … Sets the colour of the line."
	},
	{
		field: "edges[].label",
		meaning: "Endpoint, topic or table."
	},
	{
		field: "edges[].status",
		meaning: "live (default) is a solid line. Anything else, such as planned or tbd, is dashed."
	},
	{
		field: "edges[].description, evidence",
		meaning: "Shown in the details panel. evidence can point at a file and line."
	},
	{
		field: "flows[].name",
		required: !0,
		meaning: "Shown on its button in the Show bar."
	},
	{
		field: "flows[].steps[]",
		required: !0,
		meaning: "The calls in order. { \"from\", \"to\" } is enough: type and label come from the matching edge. A step back to an earlier service is a reply."
	}
], qe = "Also accepted, so many existing graph files open as they are: \"links\" instead of \"edges\", \"source\" and \"target\" instead of \"from\" and \"to\", and \"mechanism\", \"ref\" and \"note\" instead of \"type\", \"label\" and \"description\".";
function Je() {
	return `Scan the project in this chat's working directory and write a service map to \`${We}\` at the project root. Read the code; do not guess.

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

${Ge}`;
}
// src/hostSdk.ts
var Ye = "useChatLauncher" in Ve ? Ve.useChatLauncher : void 0;
function Xe() {
	let e = Ye ? Ye() : null;
	return e ? (n) => e.openChat({
		message: n,
		autoSend: !1
	}) : null;
}
// src/FormatGuide.tsx
var Ze = "acme-commerce.json", Qe = () => JSON.stringify(He, null, 2) + "\n";
function $e({ text: e, label: n = "Copy" }) {
	let [r, i] = L("idle"), a = async () => {
		i(await Ue(e) ? "ok" : "fail"), setTimeout(() => i("idle"), 2200);
	};
	return /* @__PURE__ */ B("button", {
		className: "smap-btn",
		onClick: () => void a(),
		children: r === "ok" ? /* @__PURE__ */ V(z, { children: [/* @__PURE__ */ B(De, { size: 14 }), " Copied"] }) : r === "fail" ? "Copy failed: select the text and press Ctrl+C" : /* @__PURE__ */ V(z, { children: [
			/* @__PURE__ */ B(Ae, { size: 14 }),
			" ",
			n
		] })
	});
}
function et({ onOpenText: e }) {
	let [n, r] = L("starter"), i = Xe(), a = F(Je, []), o = F(Qe, []), s = n === "starter" ? Ge : o, c = n === "starter" ? We : Ze;
	return /* @__PURE__ */ V("div", {
		className: "smap-guide",
		children: [
			/* @__PURE__ */ V("section", { children: [
				/* @__PURE__ */ B("h3", { children: "1. Start from a file" }),
				/* @__PURE__ */ V("p", { children: [
					"A map is one JSON file with a list of ",
					/* @__PURE__ */ B("code", { children: "nodes" }),
					" (the services) and a list of ",
					/* @__PURE__ */ B("code", { children: "edges" }),
					" (who calls whom). Add ",
					/* @__PURE__ */ B("code", { children: "flows" }),
					" to walk through a scenario step by step."
				] }),
				/* @__PURE__ */ V("div", {
					className: "smap-tabs",
					role: "tablist",
					"aria-label": "File to start from",
					children: [/* @__PURE__ */ B("button", {
						role: "tab",
						"aria-selected": n === "starter",
						onClick: () => r("starter"),
						children: "Starter (small)"
					}), /* @__PURE__ */ B("button", {
						role: "tab",
						"aria-selected": n === "example",
						onClick: () => r("example"),
						children: "Example (online store)"
					})]
				}),
				/* @__PURE__ */ B("pre", {
					className: "smap-code",
					tabIndex: 0,
					"aria-label": `${c} contents`,
					children: s
				}),
				/* @__PURE__ */ V("div", {
					className: "smap-row-actions",
					children: [
						/* @__PURE__ */ V("button", {
							className: "smap-btn primary",
							onClick: () => e(s, n === "starter" ? "Starter" : "Example"),
							children: [/* @__PURE__ */ B(Ne, { size: 14 }), " Open it here"]
						}),
						/* @__PURE__ */ B($e, { text: s }),
						/* @__PURE__ */ V("button", {
							className: "smap-btn",
							onClick: () => H(c, s),
							children: [
								/* @__PURE__ */ B(je, { size: 14 }),
								" Download ",
								c
							]
						})
					]
				})
			] }),
			/* @__PURE__ */ V("section", { children: [
				/* @__PURE__ */ B("h3", { children: "2. Fields" }),
				/* @__PURE__ */ B("table", {
					className: "smap-fields",
					children: /* @__PURE__ */ B("tbody", { children: Ke.map((e) => /* @__PURE__ */ V("tr", { children: [/* @__PURE__ */ V("th", {
						scope: "row",
						children: [/* @__PURE__ */ B("code", { children: e.field }), e.required && /* @__PURE__ */ B("span", {
							className: "req",
							title: "Required",
							children: " *"
						})]
					}), /* @__PURE__ */ B("td", { children: e.meaning })] }, e.field)) })
				}),
				/* @__PURE__ */ V("p", {
					className: "smap-note",
					children: ["* required. ", qe]
				})
			] }),
			/* @__PURE__ */ V("section", { children: [
				/* @__PURE__ */ B("h3", { children: "3. Or let an agent write it from your code" }),
				/* @__PURE__ */ V("p", { children: [
					"An agent can read your repository and write ",
					/* @__PURE__ */ B("code", { children: We }),
					" for you: services, connections, domains and flows, each connection with the file and line it came from. ",
					i ? "The button opens a new chat with the request typed in. Read it, send it, and when the agent is done, open the file it wrote." : "Copy the request below into a chat with your agent, then open the file it writes."
				] }),
				/* @__PURE__ */ V("div", {
					className: "smap-row-actions",
					children: [i && /* @__PURE__ */ V("button", {
						className: "smap-btn primary",
						onClick: () => i(a),
						children: [/* @__PURE__ */ B(Ee, { size: 14 }), " Create with an agent"]
					}), /* @__PURE__ */ B($e, {
						text: a,
						label: "Copy the request"
					})]
				}),
				/* @__PURE__ */ V("details", {
					className: "smap-prompt",
					children: [/* @__PURE__ */ B("summary", { children: "Show the request" }), /* @__PURE__ */ B("pre", {
						className: "smap-code",
						tabIndex: 0,
						children: a
					})]
				})
			] })
		]
	});
}
function tt({ onClose: e, onOpenText: n }) {
	return P(() => {
		let n = (n) => n.key === "Escape" && e();
		return window.addEventListener("keydown", n), () => window.removeEventListener("keydown", n);
	}, [e]), /* @__PURE__ */ B("div", {
		className: "smap-modal",
		role: "dialog",
		"aria-modal": "true",
		"aria-label": "File format",
		onClick: (n) => n.target === n.currentTarget && e(),
		children: /* @__PURE__ */ V("div", {
			className: "smap-modal-box",
			children: [
				/* @__PURE__ */ B("button", {
					className: "smap-btn smap-modal-x",
					onClick: e,
					"aria-label": "Close",
					children: /* @__PURE__ */ B(Be, { size: 14 })
				}),
				/* @__PURE__ */ B("h2", { children: "File format" }),
				/* @__PURE__ */ B(et, { onOpenText: (r, i) => {
					let a = n(r, i);
					return a || e(), a;
				} })
			]
		})
	});
}
// node_modules/d3-drag/dist/d3-drag.mjs
var nt = { passive: !1 }, rt = {
	capture: !0,
	passive: !1
};
function it(e) {
	e.stopImmediatePropagation();
}
function at(e) {
	e.preventDefault(), e.stopImmediatePropagation();
}
function ot(e) {
	var n = e.document.documentElement, r = y(e).on("dragstart.drag", at, rt);
	"onselectstart" in n ? r.on("selectstart.drag", at, rt) : (n.__noselect = n.style.MozUserSelect, n.style.MozUserSelect = "none");
}
function st(e, n) {
	var r = e.document.documentElement, i = y(e).on("dragstart.drag", null);
	n && (i.on("click.drag", at, rt), setTimeout(function() {
		i.on("click.drag", null);
	}, 0)), "onselectstart" in r ? i.on("selectstart.drag", null) : (r.style.MozUserSelect = r.__noselect, delete r.__noselect);
}
var ct = (e) => () => e;
function lt(e, { sourceEvent: n, subject: r, target: i, identifier: a, active: o, x: s, y: c, dx: l, dy: u, dispatch: d }) {
	Object.defineProperties(this, {
		type: {
			value: e,
			enumerable: !0,
			configurable: !0
		},
		sourceEvent: {
			value: n,
			enumerable: !0,
			configurable: !0
		},
		subject: {
			value: r,
			enumerable: !0,
			configurable: !0
		},
		target: {
			value: i,
			enumerable: !0,
			configurable: !0
		},
		identifier: {
			value: a,
			enumerable: !0,
			configurable: !0
		},
		active: {
			value: o,
			enumerable: !0,
			configurable: !0
		},
		x: {
			value: s,
			enumerable: !0,
			configurable: !0
		},
		y: {
			value: c,
			enumerable: !0,
			configurable: !0
		},
		dx: {
			value: l,
			enumerable: !0,
			configurable: !0
		},
		dy: {
			value: u,
			enumerable: !0,
			configurable: !0
		},
		_: { value: d }
	});
}
lt.prototype.on = function() {
	var e = this._.on.apply(this._, arguments);
	return e === this._ ? this : e;
};
function ut(e) {
	return !e.ctrlKey && !e.button;
}
function dt() {
	return this.parentNode;
}
function ft(e, n) {
	return n ?? {
		x: e.x,
		y: e.y
	};
}
function pt() {
	return navigator.maxTouchPoints || "ontouchstart" in this;
}
function mt() {
	var e = ut, n = dt, r = ft, i = pt, a = {}, o = _("start", "drag", "end"), s = 0, c, l, u, d, f = 0;
	function m(e) {
		e.on("mousedown.drag", h).filter(i).on("touchstart.drag", b).on("touchmove.drag", x, nt).on("touchend.drag touchcancel.drag", S).style("touch-action", "none").style("-webkit-tap-highlight-color", "rgba(0,0,0,0)");
	}
	function h(r, i) {
		if (!d && e.call(this, r, i)) {
			var a = C(this, n.call(this, r, i), r, i, "mouse");
			a && (y(r.view).on("mousemove.drag", g, rt).on("mouseup.drag", v, rt), ot(r.view), it(r), u = !1, c = r.clientX, l = r.clientY, a("start", r));
		}
	}
	function g(e) {
		if (at(e), !u) {
			var n = e.clientX - c, r = e.clientY - l;
			u = n * n + r * r > f;
		}
		a.mouse("drag", e);
	}
	function v(e) {
		y(e.view).on("mousemove.drag mouseup.drag", null), st(e.view, u), at(e), a.mouse("end", e);
	}
	function b(r, i) {
		if (e.call(this, r, i)) for (var a = r.changedTouches, o = n.call(this, r, i), s = a.length, c = 0, l; c < s; ++c) (l = C(this, o, r, i, a[c].identifier, a[c])) && (it(r), l("start", r, a[c]));
	}
	function x(e) {
		for (var n = e.changedTouches, r = n.length, i = 0, o; i < r; ++i) (o = a[n[i].identifier]) && (at(e), o("drag", e, n[i]));
	}
	function S(e) {
		var n = e.changedTouches, r = n.length, i, o;
		for (d && clearTimeout(d), d = setTimeout(function() {
			d = null;
		}, 500), i = 0; i < r; ++i) (o = a[n[i].identifier]) && (it(e), o("end", e, n[i]));
	}
	function C(e, n, i, c, l, u) {
		var d = o.copy(), f = p(u || i, n), h, g, _;
		if ((_ = r.call(e, new lt("beforestart", {
			sourceEvent: i,
			target: m,
			identifier: l,
			active: s,
			x: f[0],
			y: f[1],
			dx: 0,
			dy: 0,
			dispatch: d
		}), c)) != null) return h = _.x - f[0] || 0, g = _.y - f[1] || 0, function r(i, o, u) {
			var v = f, y;
			switch (i) {
				case "start":
					a[l] = r, y = s++;
					break;
				case "end": delete a[l], --s;
				case "drag": f = p(u || o, n), y = s;
			}
			d.call(i, e, new lt(i, {
				sourceEvent: o,
				subject: _,
				target: m,
				identifier: l,
				active: y,
				x: f[0] + h,
				y: f[1] + g,
				dx: f[0] - v[0],
				dy: f[1] - v[1],
				dispatch: d
			}), c);
		};
	}
	return m.filter = function(n) {
		return arguments.length ? (e = typeof n == "function" ? n : ct(!!n), m) : e;
	}, m.container = function(e) {
		return arguments.length ? (n = typeof e == "function" ? e : ct(e), m) : n;
	}, m.subject = function(e) {
		return arguments.length ? (r = typeof e == "function" ? e : ct(e), m) : r;
	}, m.touchable = function(e) {
		return arguments.length ? (i = typeof e == "function" ? e : ct(!!e), m) : i;
	}, m.on = function() {
		var e = o.on.apply(o, arguments);
		return e === o ? m : e;
	}, m.clickDistance = function(e) {
		return arguments.length ? (f = (e = +e) * e, m) : Math.sqrt(f);
	}, m;
}
// node_modules/d3-ease/dist/d3-ease.mjs
function ht(e) {
	return ((e *= 2) <= 1 ? e * e * e : (e -= 2) * e * e + 2) / 2;
}
var gt = 3;
(function e(n) {
	n = +n;
	function r(e) {
		return e ** +n;
	}
	return r.exponent = e, r;
})(gt), (function e(n) {
	n = +n;
	function r(e) {
		return 1 - (1 - e) ** n;
	}
	return r.exponent = e, r;
})(gt), (function e(n) {
	n = +n;
	function r(e) {
		return ((e *= 2) <= 1 ? e ** +n : 2 - (2 - e) ** n) / 2;
	}
	return r.exponent = e, r;
})(gt);
function _t(e) {
	return (2 ** (-10 * e) - .0009765625) * 1.0009775171065494;
}
var vt = 4 / 11;
1 / vt / vt;
var yt = 1.70158;
(function e(n) {
	n = +n;
	function r(e) {
		return (e = +e) * e * (n * (e - 1) + e);
	}
	return r.overshoot = e, r;
})(yt), (function e(n) {
	n = +n;
	function r(e) {
		return --e * e * ((e + 1) * n + e) + 1;
	}
	return r.overshoot = e, r;
})(yt), (function e(n) {
	n = +n;
	function r(e) {
		return ((e *= 2) < 1 ? e * e * ((n + 1) * e - n) : (e -= 2) * e * ((n + 1) * e + n) + 2) / 2;
	}
	return r.overshoot = e, r;
})(yt);
var bt = 2 * Math.PI, xt = 1, St = .3;
(function e(n, r) {
	var i = Math.asin(1 / (n = Math.max(1, n))) * (r /= bt);
	function a(e) {
		return n * _t(- --e) * Math.sin((i - e) / r);
	}
	return a.amplitude = function(n) {
		return e(n, r * bt);
	}, a.period = function(r) {
		return e(n, r);
	}, a;
})(xt, St), (function e(n, r) {
	var i = Math.asin(1 / (n = Math.max(1, n))) * (r /= bt);
	function a(e) {
		return 1 - n * _t(e = +e) * Math.sin((e + i) / r);
	}
	return a.amplitude = function(n) {
		return e(n, r * bt);
	}, a.period = function(r) {
		return e(n, r);
	}, a;
})(xt, St), (function e(n, r) {
	var i = Math.asin(1 / (n = Math.max(1, n))) * (r /= bt);
	function a(e) {
		return ((e = e * 2 - 1) < 0 ? n * _t(-e) * Math.sin((i - e) / r) : 2 - n * _t(e) * Math.sin((i + e) / r)) / 2;
	}
	return a.amplitude = function(n) {
		return e(n, r * bt);
	}, a.period = function(r) {
		return e(n, r);
	}, a;
})(xt, St);
// node_modules/d3-transition/dist/d3-transition.mjs
var Ct = _("start", "end", "cancel", "interrupt"), wt = [], Tt = 0, Et = 1, Dt = 2, Ot = 3, kt = 4, At = 5, jt = 6;
function Mt(e, n, r, i, a, o) {
	var s = e.__transition;
	if (!s) e.__transition = {};
	else if (r in s) return;
	Pt(e, r, {
		name: n,
		index: i,
		group: a,
		on: Ct,
		tween: wt,
		time: o.time,
		delay: o.delay,
		duration: o.duration,
		ease: o.ease,
		timer: null,
		state: Tt
	});
}
function Nt(e, n) {
	var r = W(e, n);
	if (r.state > Tt) throw Error("too late; already scheduled");
	return r;
}
function U(e, n) {
	var r = W(e, n);
	if (r.state > Ot) throw Error("too late; already running");
	return r;
}
function W(e, n) {
	var r = e.__transition;
	if (!r || !(r = r[n])) throw Error("transition not found");
	return r;
}
function Pt(e, n, r) {
	var i = e.__transition, a;
	i[n] = r, r.timer = o(s, 0, r.time);
	function s(e) {
		r.state = Et, r.timer.restart(c, r.delay, r.time), r.delay <= e && c(e - r.delay);
	}
	function c(o) {
		var s, d, f, p;
		if (r.state !== Et) return u();
		for (s in i) if (p = i[s], p.name === r.name) {
			if (p.state === Ot) return x(c);
			p.state === kt ? (p.state = jt, p.timer.stop(), p.on.call("interrupt", e, e.__data__, p.index, p.group), delete i[s]) : +s < n && (p.state = jt, p.timer.stop(), p.on.call("cancel", e, e.__data__, p.index, p.group), delete i[s]);
		}
		if (x(function() {
			r.state === Ot && (r.state = kt, r.timer.restart(l, r.delay, r.time), l(o));
		}), r.state = Dt, r.on.call("start", e, e.__data__, r.index, r.group), r.state === Dt) {
			for (r.state = Ot, a = Array(f = r.tween.length), s = 0, d = -1; s < f; ++s) (p = r.tween[s].value.call(e, e.__data__, r.index, r.group)) && (a[++d] = p);
			a.length = d + 1;
		}
	}
	function l(n) {
		for (var i = n < r.duration ? r.ease.call(null, n / r.duration) : (r.timer.restart(u), r.state = At, 1), o = -1, s = a.length; ++o < s;) a[o].call(e, i);
		r.state === At && (r.on.call("end", e, e.__data__, r.index, r.group), u());
	}
	function u() {
		for (var a in r.state = jt, r.timer.stop(), delete i[n], i) return;
		delete e.__transition;
	}
}
function Ft(e, n) {
	var r = e.__transition, i, a, o = !0, s;
	if (r) {
		for (s in n = n == null ? null : n + "", r) (i = r[s]).name === n ? (a = i.state > Dt && i.state < At, i.state = jt, i.timer.stop(), i.on.call(a ? "interrupt" : "cancel", e, e.__data__, i.index, i.group), delete r[s]) : o = !1;
		o && delete e.__transition;
	}
}
function It(e) {
	return this.each(function() {
		Ft(this, e);
	});
}
function Lt(e, n) {
	var r, i;
	return function() {
		var a = U(this, e), o = a.tween;
		if (o !== r) {
			i = r = o;
			for (var s = 0, c = i.length; s < c; ++s) if (i[s].name === n) {
				i = i.slice(), i.splice(s, 1);
				break;
			}
		}
		a.tween = i;
	};
}
function Rt(e, n, r) {
	var i, a;
	if (typeof r != "function") throw Error();
	return function() {
		var o = U(this, e), s = o.tween;
		if (s !== i) {
			a = (i = s).slice();
			for (var c = {
				name: n,
				value: r
			}, l = 0, u = a.length; l < u; ++l) if (a[l].name === n) {
				a[l] = c;
				break;
			}
			l === u && a.push(c);
		}
		o.tween = a;
	};
}
function zt(e, n) {
	var r = this._id;
	if (e += "", arguments.length < 2) {
		for (var i = W(this.node(), r).tween, a = 0, o = i.length, s; a < o; ++a) if ((s = i[a]).name === e) return s.value;
		return null;
	}
	return this.each((n == null ? Lt : Rt)(r, e, n));
}
function Bt(e, n, r) {
	var i = e._id;
	return e.each(function() {
		var e = U(this, i);
		(e.value ||= {})[n] = r.apply(this, arguments);
	}), function(e) {
		return W(e, i).value[n];
	};
}
function Vt(e, r) {
	var i;
	return (typeof r == "number" ? ue : r instanceof h ? n : (i = h(r)) ? (r = i, n) : O)(e, r);
}
function Ht(e) {
	return function() {
		this.removeAttribute(e);
	};
}
function Ut(e) {
	return function() {
		this.removeAttributeNS(e.space, e.local);
	};
}
function Wt(e, n, r) {
	var i, a = r + "", o;
	return function() {
		var s = this.getAttribute(e);
		return s === a ? null : s === i ? o : o = n(i = s, r);
	};
}
function Gt(e, n, r) {
	var i, a = r + "", o;
	return function() {
		var s = this.getAttributeNS(e.space, e.local);
		return s === a ? null : s === i ? o : o = n(i = s, r);
	};
}
function Kt(e, n, r) {
	var i, a, o;
	return function() {
		var s, c = r(this), l;
		return c == null ? void this.removeAttribute(e) : (s = this.getAttribute(e), l = c + "", s === l ? null : s === i && l === a ? o : (a = l, o = n(i = s, c)));
	};
}
function qt(e, n, r) {
	var i, a, o;
	return function() {
		var s, c = r(this), l;
		return c == null ? void this.removeAttributeNS(e.space, e.local) : (s = this.getAttributeNS(e.space, e.local), l = c + "", s === l ? null : s === i && l === a ? o : (a = l, o = n(i = s, c)));
	};
}
function Jt(e, n) {
	var r = u(e), i = r === "transform" ? g : Vt;
	return this.attrTween(e, typeof n == "function" ? (r.local ? qt : Kt)(r, i, Bt(this, "attr." + e, n)) : n == null ? (r.local ? Ut : Ht)(r) : (r.local ? Gt : Wt)(r, i, n));
}
function Yt(e, n) {
	return function(r) {
		this.setAttribute(e, n.call(this, r));
	};
}
function Xt(e, n) {
	return function(r) {
		this.setAttributeNS(e.space, e.local, n.call(this, r));
	};
}
function Zt(e, n) {
	var r, i;
	function a() {
		var a = n.apply(this, arguments);
		return a !== i && (r = (i = a) && Xt(e, a)), r;
	}
	return a._value = n, a;
}
function Qt(e, n) {
	var r, i;
	function a() {
		var a = n.apply(this, arguments);
		return a !== i && (r = (i = a) && Yt(e, a)), r;
	}
	return a._value = n, a;
}
function $t(e, n) {
	var r = "attr." + e;
	if (arguments.length < 2) return (r = this.tween(r)) && r._value;
	if (n == null) return this.tween(r, null);
	if (typeof n != "function") throw Error();
	var i = u(e);
	return this.tween(r, (i.local ? Zt : Qt)(i, n));
}
function en(e, n) {
	return function() {
		Nt(this, e).delay = +n.apply(this, arguments);
	};
}
function tn(e, n) {
	return n = +n, function() {
		Nt(this, e).delay = n;
	};
}
function nn(e) {
	var n = this._id;
	return arguments.length ? this.each((typeof e == "function" ? en : tn)(n, e)) : W(this.node(), n).delay;
}
function rn(e, n) {
	return function() {
		U(this, e).duration = +n.apply(this, arguments);
	};
}
function an(e, n) {
	return n = +n, function() {
		U(this, e).duration = n;
	};
}
function on(e) {
	var n = this._id;
	return arguments.length ? this.each((typeof e == "function" ? rn : an)(n, e)) : W(this.node(), n).duration;
}
function sn(e, n) {
	if (typeof n != "function") throw Error();
	return function() {
		U(this, e).ease = n;
	};
}
function cn(e) {
	var n = this._id;
	return arguments.length ? this.each(sn(n, e)) : W(this.node(), n).ease;
}
function ln(e, n) {
	return function() {
		var r = n.apply(this, arguments);
		if (typeof r != "function") throw Error();
		U(this, e).ease = r;
	};
}
function un(e) {
	if (typeof e != "function") throw Error();
	return this.each(ln(this._id, e));
}
function dn(e) {
	typeof e != "function" && (e = s(e));
	for (var n = this._groups, r = n.length, i = Array(r), a = 0; a < r; ++a) for (var o = n[a], c = o.length, l = i[a] = [], u, d = 0; d < c; ++d) (u = o[d]) && e.call(u, u.__data__, d, o) && l.push(u);
	return new G(i, this._parents, this._name, this._id);
}
function fn(e) {
	if (e._id !== this._id) throw Error();
	for (var n = this._groups, r = e._groups, i = n.length, a = r.length, o = Math.min(i, a), s = Array(i), c = 0; c < o; ++c) for (var l = n[c], u = r[c], d = l.length, f = s[c] = Array(d), p, m = 0; m < d; ++m) (p = l[m] || u[m]) && (f[m] = p);
	for (; c < i; ++c) s[c] = n[c];
	return new G(s, this._parents, this._name, this._id);
}
function pn(e) {
	return (e + "").trim().split(/^|\s+/).every(function(e) {
		var n = e.indexOf(".");
		return n >= 0 && (e = e.slice(0, n)), !e || e === "start";
	});
}
function mn(e, n, r) {
	var i, a, o = pn(n) ? Nt : U;
	return function() {
		var s = o(this, e), c = s.on;
		c !== i && (a = (i = c).copy()).on(n, r), s.on = a;
	};
}
function hn(e, n) {
	var r = this._id;
	return arguments.length < 2 ? W(this.node(), r).on.on(e) : this.each(mn(r, e, n));
}
function gn(e) {
	return function() {
		var n = this.parentNode;
		for (var r in this.__transition) if (+r !== e) return;
		n && n.removeChild(this);
	};
}
function _n() {
	return this.on("end.remove", gn(this._id));
}
function vn(e) {
	var n = this._name, i = this._id;
	typeof e != "function" && (e = r(e));
	for (var a = this._groups, o = a.length, s = Array(o), c = 0; c < o; ++c) for (var l = a[c], u = l.length, d = s[c] = Array(u), f, p, m = 0; m < u; ++m) (f = l[m]) && (p = e.call(f, f.__data__, m, l)) && ("__data__" in f && (p.__data__ = f.__data__), d[m] = p, Mt(d[m], n, i, m, d, W(f, i)));
	return new G(s, this._parents, n, i);
}
function yn(e) {
	var n = this._name, r = this._id;
	typeof e != "function" && (e = C(e));
	for (var i = this._groups, a = i.length, o = [], s = [], c = 0; c < a; ++c) for (var l = i[c], u = l.length, d, f = 0; f < u; ++f) if (d = l[f]) {
		for (var p = e.call(d, d.__data__, f, l), m, h = W(d, r), g = 0, _ = p.length; g < _; ++g) (m = p[g]) && Mt(m, n, r, g, p, h);
		o.push(p), s.push(d);
	}
	return new G(o, s, n, r);
}
var bn = Se.prototype.constructor;
function xn() {
	return new bn(this._groups, this._parents);
}
function Sn(e, n) {
	var r, i, a;
	return function() {
		var o = l(this, e), s = (this.style.removeProperty(e), l(this, e));
		return o === s ? null : o === r && s === i ? a : a = n(r = o, i = s);
	};
}
function Cn(e) {
	return function() {
		this.style.removeProperty(e);
	};
}
function wn(e, n, r) {
	var i, a = r + "", o;
	return function() {
		var s = l(this, e);
		return s === a ? null : s === i ? o : o = n(i = s, r);
	};
}
function Tn(e, n, r) {
	var i, a, o;
	return function() {
		var s = l(this, e), c = r(this), u = c + "";
		return c ?? (u = c = (this.style.removeProperty(e), l(this, e))), s === u ? null : s === i && u === a ? o : (a = u, o = n(i = s, c));
	};
}
function En(e, n) {
	var r, i, a, o = "style." + n, s = "end." + o, c;
	return function() {
		var l = U(this, e), u = l.on, d = l.value[o] == null ? c ||= Cn(n) : void 0;
		(u !== r || a !== d) && (i = (r = u).copy()).on(s, a = d), l.on = i;
	};
}
function Dn(e, n, r) {
	var i = (e += "") == "transform" ? a : Vt;
	return n == null ? this.styleTween(e, Sn(e, i)).on("end.style." + e, Cn(e)) : typeof n == "function" ? this.styleTween(e, Tn(e, i, Bt(this, "style." + e, n))).each(En(this._id, e)) : this.styleTween(e, wn(e, i, n), r).on("end.style." + e, null);
}
function On(e, n, r) {
	return function(i) {
		this.style.setProperty(e, n.call(this, i), r);
	};
}
function kn(e, n, r) {
	var i, a;
	function o() {
		var o = n.apply(this, arguments);
		return o !== a && (i = (a = o) && On(e, o, r)), i;
	}
	return o._value = n, o;
}
function An(e, n, r) {
	var i = "style." + (e += "");
	if (arguments.length < 2) return (i = this.tween(i)) && i._value;
	if (n == null) return this.tween(i, null);
	if (typeof n != "function") throw Error();
	return this.tween(i, kn(e, n, r ?? ""));
}
function jn(e) {
	return function() {
		this.textContent = e;
	};
}
function Mn(e) {
	return function() {
		var n = e(this);
		this.textContent = n ?? "";
	};
}
function Nn(e) {
	return this.tween("text", typeof e == "function" ? Mn(Bt(this, "text", e)) : jn(e == null ? "" : e + ""));
}
function Pn(e) {
	return function(n) {
		this.textContent = e.call(this, n);
	};
}
function Fn(e) {
	var n, r;
	function i() {
		var i = e.apply(this, arguments);
		return i !== r && (n = (r = i) && Pn(i)), n;
	}
	return i._value = e, i;
}
function In(e) {
	var n = "text";
	if (arguments.length < 1) return (n = this.tween(n)) && n._value;
	if (e == null) return this.tween(n, null);
	if (typeof e != "function") throw Error();
	return this.tween(n, Fn(e));
}
function Ln() {
	for (var e = this._name, n = this._id, r = Bn(), i = this._groups, a = i.length, o = 0; o < a; ++o) for (var s = i[o], c = s.length, l, u = 0; u < c; ++u) if (l = s[u]) {
		var d = W(l, n);
		Mt(l, e, r, u, s, {
			time: d.time + d.delay + d.duration,
			delay: 0,
			duration: d.duration,
			ease: d.ease
		});
	}
	return new G(i, this._parents, e, r);
}
function Rn() {
	var e, n, r = this, i = r._id, a = r.size();
	return new Promise(function(o, s) {
		var c = { value: s }, l = { value: function() {
			--a === 0 && o();
		} };
		r.each(function() {
			var r = U(this, i), a = r.on;
			a !== e && (n = (e = a).copy(), n._.cancel.push(c), n._.interrupt.push(c), n._.end.push(l)), r.on = n;
		}), a === 0 && o();
	});
}
var zn = 0;
function G(e, n, r, i) {
	this._groups = e, this._parents = n, this._name = r, this._id = i;
}
function Bn() {
	return ++zn;
}
var K = Se.prototype;
G.prototype = {
	constructor: G,
	select: vn,
	selectAll: yn,
	selectChild: K.selectChild,
	selectChildren: K.selectChildren,
	filter: dn,
	merge: fn,
	selection: xn,
	transition: Ln,
	call: K.call,
	nodes: K.nodes,
	node: K.node,
	size: K.size,
	empty: K.empty,
	each: K.each,
	on: hn,
	attr: Jt,
	attrTween: $t,
	style: Dn,
	styleTween: An,
	text: Nn,
	textTween: In,
	remove: _n,
	tween: zt,
	delay: nn,
	duration: on,
	ease: cn,
	easeVarying: un,
	end: Rn,
	[Symbol.iterator]: K[Symbol.iterator]
};
var Vn = {
	time: null,
	delay: 0,
	duration: 250,
	ease: ht
};
function Hn(e, n) {
	for (var r; !(r = e.__transition) || !(r = r[n]);) if (!(e = e.parentNode)) throw Error(`transition ${n} not found`);
	return r;
}
function Un(e) {
	var n, r;
	e instanceof G ? (n = e._id, e = e._name) : (n = Bn(), (r = Vn).time = M(), e = e == null ? null : e + "");
	for (var i = this._groups, a = i.length, o = 0; o < a; ++o) for (var s = i[o], c = s.length, l, u = 0; u < c; ++u) (l = s[u]) && Mt(l, e, n, u, s, r || Hn(l, n));
	return new G(i, this._parents, e, n);
}
Se.prototype.interrupt = It, Se.prototype.transition = Un;
// node_modules/d3-zoom/dist/d3-zoom.mjs
var Wn = (e) => () => e;
function Gn(e, { sourceEvent: n, target: r, transform: i, dispatch: a }) {
	Object.defineProperties(this, {
		type: {
			value: e,
			enumerable: !0,
			configurable: !0
		},
		sourceEvent: {
			value: n,
			enumerable: !0,
			configurable: !0
		},
		target: {
			value: r,
			enumerable: !0,
			configurable: !0
		},
		transform: {
			value: i,
			enumerable: !0,
			configurable: !0
		},
		_: { value: a }
	});
}
function q(e, n, r) {
	this.k = e, this.x = n, this.y = r;
}
q.prototype = {
	constructor: q,
	scale: function(e) {
		return e === 1 ? this : new q(this.k * e, this.x, this.y);
	},
	translate: function(e, n) {
		return e === 0 & n === 0 ? this : new q(this.k, this.x + this.k * e, this.y + this.k * n);
	},
	apply: function(e) {
		return [e[0] * this.k + this.x, e[1] * this.k + this.y];
	},
	applyX: function(e) {
		return e * this.k + this.x;
	},
	applyY: function(e) {
		return e * this.k + this.y;
	},
	invert: function(e) {
		return [(e[0] - this.x) / this.k, (e[1] - this.y) / this.k];
	},
	invertX: function(e) {
		return (e - this.x) / this.k;
	},
	invertY: function(e) {
		return (e - this.y) / this.k;
	},
	rescaleX: function(e) {
		return e.copy().domain(e.range().map(this.invertX, this).map(e.invert, e));
	},
	rescaleY: function(e) {
		return e.copy().domain(e.range().map(this.invertY, this).map(e.invert, e));
	},
	toString: function() {
		return "translate(" + this.x + "," + this.y + ") scale(" + this.k + ")";
	}
};
var Kn = new q(1, 0, 0);
J.prototype = q.prototype;
function J(e) {
	for (; !e.__zoom;) if (!(e = e.parentNode)) return Kn;
	return e.__zoom;
}
function qn(e) {
	e.stopImmediatePropagation();
}
function Jn(e) {
	e.preventDefault(), e.stopImmediatePropagation();
}
function Yn(e) {
	return (!e.ctrlKey || e.type === "wheel") && !e.button;
}
function Xn() {
	var e = this;
	return e instanceof SVGElement ? (e = e.ownerSVGElement || e, e.hasAttribute("viewBox") ? (e = e.viewBox.baseVal, [[e.x, e.y], [e.x + e.width, e.y + e.height]]) : [[0, 0], [e.width.baseVal.value, e.height.baseVal.value]]) : [[0, 0], [e.clientWidth, e.clientHeight]];
}
function Zn() {
	return this.__zoom || Kn;
}
function Qn(e) {
	return -e.deltaY * (e.deltaMode === 1 ? .05 : e.deltaMode ? 1 : .002) * (e.ctrlKey ? 10 : 1);
}
function $n() {
	return navigator.maxTouchPoints || "ontouchstart" in this;
}
function er(e, n, r) {
	var i = e.invertX(n[0][0]) - r[0][0], a = e.invertX(n[1][0]) - r[1][0], o = e.invertY(n[0][1]) - r[0][1], s = e.invertY(n[1][1]) - r[1][1];
	return e.translate(a > i ? (i + a) / 2 : Math.min(0, i) || Math.max(0, a), s > o ? (o + s) / 2 : Math.min(0, o) || Math.max(0, s));
}
function tr() {
	var e = Yn, n = Xn, r = er, i = Qn, a = $n, o = [0, Infinity], s = [[-Infinity, -Infinity], [Infinity, Infinity]], c = 250, l = m, u = _("start", "zoom", "end"), d, f, h, g = 500, v = 150, b = 0, x = 10;
	function S(e) {
		e.property("__zoom", Zn).on("wheel.zoom", ne, { passive: !1 }).on("mousedown.zoom", re).on("dblclick.zoom", ie).filter(a).on("touchstart.zoom", ae).on("touchmove.zoom", D).on("touchend.zoom touchcancel.zoom", oe).style("-webkit-tap-highlight-color", "rgba(0,0,0,0)");
	}
	S.transform = function(e, n, r, i) {
		var a = e.selection ? e.selection() : e;
		a.property("__zoom", Zn), e === a ? a.interrupt().each(function() {
			E(this, arguments).event(i).start().zoom(null, typeof n == "function" ? n.apply(this, arguments) : n).end();
		}) : ee(e, n, r, i);
	}, S.scaleBy = function(e, n, r, i) {
		S.scaleTo(e, function() {
			return this.__zoom.k * (typeof n == "function" ? n.apply(this, arguments) : n);
		}, r, i);
	}, S.scaleTo = function(e, i, a, o) {
		S.transform(e, function() {
			var e = n.apply(this, arguments), o = this.__zoom, c = a == null ? T(e) : typeof a == "function" ? a.apply(this, arguments) : a, l = o.invert(c), u = typeof i == "function" ? i.apply(this, arguments) : i;
			return r(w(C(o, u), c, l), e, s);
		}, a, o);
	}, S.translateBy = function(e, i, a, o) {
		S.transform(e, function() {
			return r(this.__zoom.translate(typeof i == "function" ? i.apply(this, arguments) : i, typeof a == "function" ? a.apply(this, arguments) : a), n.apply(this, arguments), s);
		}, null, o);
	}, S.translateTo = function(e, i, a, o, c) {
		S.transform(e, function() {
			var e = n.apply(this, arguments), c = this.__zoom, l = o == null ? T(e) : typeof o == "function" ? o.apply(this, arguments) : o;
			return r(Kn.translate(l[0], l[1]).scale(c.k).translate(typeof i == "function" ? -i.apply(this, arguments) : -i, typeof a == "function" ? -a.apply(this, arguments) : -a), e, s);
		}, o, c);
	};
	function C(e, n) {
		return n = Math.max(o[0], Math.min(o[1], n)), n === e.k ? e : new q(n, e.x, e.y);
	}
	function w(e, n, r) {
		var i = n[0] - r[0] * e.k, a = n[1] - r[1] * e.k;
		return i === e.x && a === e.y ? e : new q(e.k, i, a);
	}
	function T(e) {
		return [(+e[0][0] + +e[1][0]) / 2, (+e[0][1] + +e[1][1]) / 2];
	}
	function ee(e, r, i, a) {
		e.on("start.zoom", function() {
			E(this, arguments).event(a).start();
		}).on("interrupt.zoom end.zoom", function() {
			E(this, arguments).event(a).end();
		}).tween("zoom", function() {
			var e = this, o = arguments, s = E(e, o).event(a), c = n.apply(e, o), u = i == null ? T(c) : typeof i == "function" ? i.apply(e, o) : i, d = Math.max(c[1][0] - c[0][0], c[1][1] - c[0][1]), f = e.__zoom, p = typeof r == "function" ? r.apply(e, o) : r, m = l(f.invert(u).concat(d / f.k), p.invert(u).concat(d / p.k));
			return function(e) {
				if (e === 1) e = p;
				else {
					var n = m(e), r = d / n[2];
					e = new q(r, u[0] - n[0] * r, u[1] - n[1] * r);
				}
				s.zoom(null, e);
			};
		});
	}
	function E(e, n, r) {
		return !r && e.__zooming || new te(e, n);
	}
	function te(e, r) {
		this.that = e, this.args = r, this.active = 0, this.sourceEvent = null, this.extent = n.apply(e, r), this.taps = 0;
	}
	te.prototype = {
		event: function(e) {
			return e && (this.sourceEvent = e), this;
		},
		start: function() {
			return ++this.active === 1 && (this.that.__zooming = this, this.emit("start")), this;
		},
		zoom: function(e, n) {
			return this.mouse && e !== "mouse" && (this.mouse[1] = n.invert(this.mouse[0])), this.touch0 && e !== "touch" && (this.touch0[1] = n.invert(this.touch0[0])), this.touch1 && e !== "touch" && (this.touch1[1] = n.invert(this.touch1[0])), this.that.__zoom = n, this.emit("zoom"), this;
		},
		end: function() {
			return --this.active === 0 && (delete this.that.__zooming, this.emit("end")), this;
		},
		emit: function(e) {
			var n = y(this.that).datum();
			u.call(e, this.that, new Gn(e, {
				sourceEvent: this.sourceEvent,
				target: S,
				transform: this.that.__zoom,
				dispatch: u
			}), n);
		}
	};
	function ne(n, ...a) {
		if (!e.apply(this, arguments)) return;
		var c = E(this, a).event(n), l = this.__zoom, u = Math.max(o[0], Math.min(o[1], l.k * 2 ** i.apply(this, arguments))), d = p(n);
		if (c.wheel) (c.mouse[0][0] !== d[0] || c.mouse[0][1] !== d[1]) && (c.mouse[1] = l.invert(c.mouse[0] = d)), clearTimeout(c.wheel);
		else if (l.k === u) return;
		else c.mouse = [d, l.invert(d)], Ft(this), c.start();
		Jn(n), c.wheel = setTimeout(f, v), c.zoom("mouse", r(w(C(l, u), c.mouse[0], c.mouse[1]), c.extent, s));
		function f() {
			c.wheel = null, c.end();
		}
	}
	function re(n, ...i) {
		if (h || !e.apply(this, arguments)) return;
		var a = n.currentTarget, o = E(this, i, !0).event(n), c = y(n.view).on("mousemove.zoom", f, !0).on("mouseup.zoom", m, !0), l = p(n, a), u = n.clientX, d = n.clientY;
		ot(n.view), qn(n), o.mouse = [l, this.__zoom.invert(l)], Ft(this), o.start();
		function f(e) {
			if (Jn(e), !o.moved) {
				var n = e.clientX - u, i = e.clientY - d;
				o.moved = n * n + i * i > b;
			}
			o.event(e).zoom("mouse", r(w(o.that.__zoom, o.mouse[0] = p(e, a), o.mouse[1]), o.extent, s));
		}
		function m(e) {
			c.on("mousemove.zoom mouseup.zoom", null), st(e.view, o.moved), Jn(e), o.event(e).end();
		}
	}
	function ie(i, ...a) {
		if (e.apply(this, arguments)) {
			var o = this.__zoom, l = p(i.changedTouches ? i.changedTouches[0] : i, this), u = o.invert(l), d = o.k * (i.shiftKey ? .5 : 2), f = r(w(C(o, d), l, u), n.apply(this, a), s);
			Jn(i), c > 0 ? y(this).transition().duration(c).call(ee, f, l, i) : y(this).call(S.transform, f, l, i);
		}
	}
	function ae(n, ...r) {
		if (e.apply(this, arguments)) {
			var i = n.touches, a = i.length, o = E(this, r, n.changedTouches.length === a).event(n), s, c, l, u;
			for (qn(n), c = 0; c < a; ++c) l = i[c], u = p(l, this), u = [
				u,
				this.__zoom.invert(u),
				l.identifier
			], o.touch0 ? !o.touch1 && o.touch0[2] !== u[2] && (o.touch1 = u, o.taps = 0) : (o.touch0 = u, s = !0, o.taps = 1 + !!d);
			d &&= clearTimeout(d), s && (o.taps < 2 && (f = u[0], d = setTimeout(function() {
				d = null;
			}, g)), Ft(this), o.start());
		}
	}
	function D(e, ...n) {
		if (this.__zooming) {
			var i = E(this, n).event(e), a = e.changedTouches, o = a.length, c, l, u, d;
			for (Jn(e), c = 0; c < o; ++c) l = a[c], u = p(l, this), i.touch0 && i.touch0[2] === l.identifier ? i.touch0[0] = u : i.touch1 && i.touch1[2] === l.identifier && (i.touch1[0] = u);
			if (l = i.that.__zoom, i.touch1) {
				var f = i.touch0[0], m = i.touch0[1], h = i.touch1[0], g = i.touch1[1], _ = (_ = h[0] - f[0]) * _ + (_ = h[1] - f[1]) * _, v = (v = g[0] - m[0]) * v + (v = g[1] - m[1]) * v;
				l = C(l, Math.sqrt(_ / v)), u = [(f[0] + h[0]) / 2, (f[1] + h[1]) / 2], d = [(m[0] + g[0]) / 2, (m[1] + g[1]) / 2];
			} else if (i.touch0) u = i.touch0[0], d = i.touch0[1];
			else return;
			i.zoom("touch", r(w(l, u, d), i.extent, s));
		}
	}
	function oe(e, ...n) {
		if (this.__zooming) {
			var r = E(this, n).event(e), i = e.changedTouches, a = i.length, o, s;
			for (qn(e), h && clearTimeout(h), h = setTimeout(function() {
				h = null;
			}, g), o = 0; o < a; ++o) s = i[o], r.touch0 && r.touch0[2] === s.identifier ? delete r.touch0 : r.touch1 && r.touch1[2] === s.identifier && delete r.touch1;
			if (r.touch1 && !r.touch0 && (r.touch0 = r.touch1, delete r.touch1), r.touch0) r.touch0[1] = this.__zoom.invert(r.touch0[0]);
			else if (r.end(), r.taps === 2 && (s = p(s, this), Math.hypot(f[0] - s[0], f[1] - s[1]) < x)) {
				var c = y(this).on("dblclick.zoom");
				c && c.apply(this, arguments);
			}
		}
	}
	return S.wheelDelta = function(e) {
		return arguments.length ? (i = typeof e == "function" ? e : Wn(+e), S) : i;
	}, S.filter = function(n) {
		return arguments.length ? (e = typeof n == "function" ? n : Wn(!!n), S) : e;
	}, S.touchable = function(e) {
		return arguments.length ? (a = typeof e == "function" ? e : Wn(!!e), S) : a;
	}, S.extent = function(e) {
		return arguments.length ? (n = typeof e == "function" ? e : Wn([[+e[0][0], +e[0][1]], [+e[1][0], +e[1][1]]]), S) : n;
	}, S.scaleExtent = function(e) {
		return arguments.length ? (o[0] = +e[0], o[1] = +e[1], S) : [o[0], o[1]];
	}, S.translateExtent = function(e) {
		return arguments.length ? (s[0][0] = +e[0][0], s[1][0] = +e[1][0], s[0][1] = +e[0][1], s[1][1] = +e[1][1], S) : [[s[0][0], s[0][1]], [s[1][0], s[1][1]]];
	}, S.constrain = function(e) {
		return arguments.length ? (r = e, S) : r;
	}, S.duration = function(e) {
		return arguments.length ? (c = +e, S) : c;
	}, S.interpolate = function(e) {
		return arguments.length ? (l = e, S) : l;
	}, S.on = function() {
		var e = u.on.apply(u, arguments);
		return e === u ? S : e;
	}, S.clickDistance = function(e) {
		return arguments.length ? (b = (e = +e) * e, S) : Math.sqrt(b);
	}, S.tapDistance = function(e) {
		return arguments.length ? (x = +e, S) : x;
	}, S;
}
// node_modules/lodash-es/throttle.js
var nr = "Expected a function";
function rr(e, n, r) {
	var i = !0, a = !0;
	if (typeof e != "function") throw TypeError(nr);
	return re(r) && (i = "leading" in r ? !!r.leading : i, a = "trailing" in r ? !!r.trailing : a), xe(e, n, {
		leading: i,
		maxWait: n,
		trailing: a
	});
}
// node_modules/canvas-color-tracker/dist/canvas-color-tracker.mjs
function ir(e, n) {
	(n == null || n > e.length) && (n = e.length);
	for (var r = 0, i = Array(n); r < n; r++) i[r] = e[r];
	return i;
}
function ar(e) {
	if (Array.isArray(e)) return ir(e);
}
function or(e, n, r) {
	if (typeof e == "function" ? e === n : e.has(n)) return arguments.length < 3 ? n : r;
	throw TypeError("Private element is not present on this object");
}
function sr(e, n) {
	if (n.has(e)) throw TypeError("Cannot initialize the same private elements twice on an object");
}
function cr(e, n) {
	if (!(e instanceof n)) throw TypeError("Cannot call a class as a function");
}
function Y(e, n) {
	return e.get(or(e, n));
}
function lr(e, n, r) {
	sr(e, n), n.set(e, r);
}
function ur(e, n, r) {
	return e.set(or(e, n), r), r;
}
function dr(e, n) {
	for (var r = 0; r < n.length; r++) {
		var i = n[r];
		i.enumerable = i.enumerable || !1, i.configurable = !0, "value" in i && (i.writable = !0), Object.defineProperty(e, _r(i.key), i);
	}
}
function fr(e, n, r) {
	return n && dr(e.prototype, n), Object.defineProperty(e, "prototype", { writable: !1 }), e;
}
function pr(e) {
	if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function mr() {
	throw TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function hr(e) {
	return ar(e) || pr(e) || vr(e) || mr();
}
function gr(e, n) {
	if (typeof e != "object" || !e) return e;
	var r = e[Symbol.toPrimitive];
	if (r !== void 0) {
		var i = r.call(e, n);
		if (typeof i != "object") return i;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return String(e);
}
function _r(e) {
	var n = gr(e, "string");
	return typeof n == "symbol" ? n : n + "";
}
function vr(e, n) {
	if (e) {
		if (typeof e == "string") return ir(e, n);
		var r = {}.toString.call(e).slice(8, -1);
		return r === "Object" && e.constructor && (r = e.constructor.name), r === "Map" || r === "Set" ? Array.from(e) : r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? ir(e, n) : void 0;
	}
}
var yr = 123, br = function(e) {
	return `#${Math.min(e, 2 ** 24).toString(16).padStart(6, "0")}`;
}, xr = function(e, n, r) {
	return (e << 16) + (n << 8) + r;
}, Sr = function(e) {
	var n = me(e).toRgb(), r = n.r, i = n.g, a = n.b;
	return xr(r, i, a);
}, Cr = function(e, n) {
	return e * yr % 2 ** n;
}, wr = /*#__PURE__*/ new WeakMap(), Tr = /*#__PURE__*/ new WeakMap(), Er = /*#__PURE__*/ function() {
	function e() {
		var n = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 6;
		cr(this, e), lr(this, wr, void 0), lr(this, Tr, void 0), ur(Tr, this, n), this.reset();
	}
	return fr(e, [
		{
			key: "reset",
			value: function() {
				ur(wr, this, ["__reserved for background__"]);
			}
		},
		{
			key: "register",
			value: function(e) {
				if (Y(wr, this).length >= 2 ** (24 - Y(Tr, this))) return null;
				var n = Y(wr, this).length, r = br(n + (Cr(n, Y(Tr, this)) << 24 - Y(Tr, this)));
				return Y(wr, this).push(e), r;
			}
		},
		{
			key: "lookup",
			value: function(e) {
				if (!e) return null;
				var n = typeof e == "string" ? Sr(e) : xr.apply(void 0, hr(e));
				if (!n) return null;
				var r = n & 2 ** (24 - Y(Tr, this)) - 1, i = n >> 24 - Y(Tr, this) & 2 ** Y(Tr, this) - 1;
				return Cr(r, Y(Tr, this)) !== i || r >= Y(wr, this).length ? null : Y(wr, this)[r];
			}
		}
	]);
}(), { abs: Dr, cos: X, sin: Or, acos: kr, atan2: Ar, sqrt: jr, pow: Z } = Math;
function Mr(e) {
	return e < 0 ? -Z(-e, 1 / 3) : Z(e, 1 / 3);
}
var Nr = Math.PI, Pr = 2 * Nr, Fr = Nr / 2, Ir = 1e-6, Lr = 2 ** 53 - 1 || 9007199254740991, Rr = -(2 ** 53 - 1) || -9007199254740991, zr = {
	x: 0,
	y: 0,
	z: 0
}, Q = {
	Tvalues: [
		-.06405689286260563,
		.06405689286260563,
		-.1911188674736163,
		.1911188674736163,
		-.3150426796961634,
		.3150426796961634,
		-.4337935076260451,
		.4337935076260451,
		-.5454214713888396,
		.5454214713888396,
		-.6480936519369755,
		.6480936519369755,
		-.7401241915785544,
		.7401241915785544,
		-.820001985973903,
		.820001985973903,
		-.8864155270044011,
		.8864155270044011,
		-.9382745520027328,
		.9382745520027328,
		-.9747285559713095,
		.9747285559713095,
		-.9951872199970213,
		.9951872199970213
	],
	Cvalues: [
		.12793819534675216,
		.12793819534675216,
		.1258374563468283,
		.1258374563468283,
		.12167047292780339,
		.12167047292780339,
		.1155056680537256,
		.1155056680537256,
		.10744427011596563,
		.10744427011596563,
		.09761865210411388,
		.09761865210411388,
		.08619016153195327,
		.08619016153195327,
		.0733464814110803,
		.0733464814110803,
		.05929858491543678,
		.05929858491543678,
		.04427743881741981,
		.04427743881741981,
		.028531388628933663,
		.028531388628933663,
		.0123412297999872,
		.0123412297999872
	],
	arcfn: function(e, n) {
		let r = n(e), i = r.x * r.x + r.y * r.y;
		return r.z !== void 0 && (i += r.z * r.z), jr(i);
	},
	compute: function(e, n, r) {
		if (e === 0) return n[0].t = 0, n[0];
		let i = n.length - 1;
		if (e === 1) return n[i].t = 1, n[i];
		let a = 1 - e, o = n;
		if (i === 0) return n[0].t = e, n[0];
		if (i === 1) {
			let n = {
				x: a * o[0].x + e * o[1].x,
				y: a * o[0].y + e * o[1].y,
				t: e
			};
			return r && (n.z = a * o[0].z + e * o[1].z), n;
		}
		if (i < 4) {
			let n = a * a, s = e * e, c, l, u, d = 0;
			i === 2 ? (o = [
				o[0],
				o[1],
				o[2],
				zr
			], c = n, l = a * e * 2, u = s) : i === 3 && (c = n * a, l = n * e * 3, u = a * s * 3, d = e * s);
			let f = {
				x: c * o[0].x + l * o[1].x + u * o[2].x + d * o[3].x,
				y: c * o[0].y + l * o[1].y + u * o[2].y + d * o[3].y,
				t: e
			};
			return r && (f.z = c * o[0].z + l * o[1].z + u * o[2].z + d * o[3].z), f;
		}
		let s = JSON.parse(JSON.stringify(n));
		for (; s.length > 1;) {
			for (let n = 0; n < s.length - 1; n++) s[n] = {
				x: s[n].x + (s[n + 1].x - s[n].x) * e,
				y: s[n].y + (s[n + 1].y - s[n].y) * e
			}, s[n].z !== void 0 && (s[n].z = s[n].z + (s[n + 1].z - s[n].z) * e);
			s.splice(s.length - 1, 1);
		}
		return s[0].t = e, s[0];
	},
	computeWithRatios: function(e, n, r, i) {
		let a = 1 - e, o = r, s = n, c = o[0], l = o[1], u = o[2], d = o[3], f;
		if (c *= a, l *= e, s.length === 2) return f = c + l, {
			x: (c * s[0].x + l * s[1].x) / f,
			y: (c * s[0].y + l * s[1].y) / f,
			z: i ? (c * s[0].z + l * s[1].z) / f : !1,
			t: e
		};
		if (c *= a, l *= 2 * a, u *= e * e, s.length === 3) return f = c + l + u, {
			x: (c * s[0].x + l * s[1].x + u * s[2].x) / f,
			y: (c * s[0].y + l * s[1].y + u * s[2].y) / f,
			z: i ? (c * s[0].z + l * s[1].z + u * s[2].z) / f : !1,
			t: e
		};
		if (c *= a, l *= 1.5 * a, u *= 3 * a, d *= e * e * e, s.length === 4) return f = c + l + u + d, {
			x: (c * s[0].x + l * s[1].x + u * s[2].x + d * s[3].x) / f,
			y: (c * s[0].y + l * s[1].y + u * s[2].y + d * s[3].y) / f,
			z: i ? (c * s[0].z + l * s[1].z + u * s[2].z + d * s[3].z) / f : !1,
			t: e
		};
	},
	derive: function(e, n) {
		let r = [];
		for (let i = e, a = i.length, o = a - 1; a > 1; a--, o--) {
			let e = [];
			for (let r = 0, a; r < o; r++) a = {
				x: o * (i[r + 1].x - i[r].x),
				y: o * (i[r + 1].y - i[r].y)
			}, n && (a.z = o * (i[r + 1].z - i[r].z)), e.push(a);
			r.push(e), i = e;
		}
		return r;
	},
	between: function(e, n, r) {
		return n <= e && e <= r || Q.approximately(e, n) || Q.approximately(e, r);
	},
	approximately: function(e, n, r) {
		return Dr(e - n) <= (r || Ir);
	},
	length: function(e) {
		let n = .5, r = Q.Tvalues.length, i = 0;
		for (let a = 0, o; a < r; a++) o = n * Q.Tvalues[a] + n, i += Q.Cvalues[a] * Q.arcfn(o, e);
		return n * i;
	},
	map: function(e, n, r, i, a) {
		let o = r - n;
		return i + (a - i) * ((e - n) / o);
	},
	lerp: function(e, n, r) {
		let i = {
			x: n.x + e * (r.x - n.x),
			y: n.y + e * (r.y - n.y)
		};
		return n.z !== void 0 && r.z !== void 0 && (i.z = n.z + e * (r.z - n.z)), i;
	},
	pointToString: function(e) {
		let n = e.x + "/" + e.y;
		return e.z !== void 0 && (n += "/" + e.z), n;
	},
	pointsToString: function(e) {
		return "[" + e.map(Q.pointToString).join(", ") + "]";
	},
	copy: function(e) {
		return JSON.parse(JSON.stringify(e));
	},
	angle: function(e, n, r) {
		let i = n.x - e.x, a = n.y - e.y, o = r.x - e.x, s = r.y - e.y;
		return Ar(i * s - a * o, i * o + a * s);
	},
	round: function(e, n) {
		let r = "" + e, i = r.indexOf(".");
		return parseFloat(r.substring(0, i + 1 + n));
	},
	dist: function(e, n) {
		let r = e.x - n.x, i = e.y - n.y;
		return jr(r * r + i * i);
	},
	closest: function(e, n) {
		let r = Z(2, 63), i, a;
		return e.forEach(function(e, o) {
			a = Q.dist(n, e), a < r && (r = a, i = o);
		}), {
			mdist: r,
			mpos: i
		};
	},
	abcratio: function(e, n) {
		if (n !== 2 && n !== 3) return !1;
		if (e === void 0) e = .5;
		else if (e === 0 || e === 1) return e;
		let r = Z(e, n) + Z(1 - e, n);
		return Dr((r - 1) / r);
	},
	projectionratio: function(e, n) {
		if (n !== 2 && n !== 3) return !1;
		if (e === void 0) e = .5;
		else if (e === 0 || e === 1) return e;
		let r = Z(1 - e, n);
		return r / (Z(e, n) + r);
	},
	lli8: function(e, n, r, i, a, o, s, c) {
		let l = (e * i - n * r) * (a - s) - (e - r) * (a * c - o * s), u = (e * i - n * r) * (o - c) - (n - i) * (a * c - o * s), d = (e - r) * (o - c) - (n - i) * (a - s);
		return d != 0 && {
			x: l / d,
			y: u / d
		};
	},
	lli4: function(e, n, r, i) {
		let a = e.x, o = e.y, s = n.x, c = n.y, l = r.x, u = r.y, d = i.x, f = i.y;
		return Q.lli8(a, o, s, c, l, u, d, f);
	},
	lli: function(e, n) {
		return Q.lli4(e, e.c, n, n.c);
	},
	makeline: function(e, n) {
		return new Yr(e.x, e.y, (e.x + n.x) / 2, (e.y + n.y) / 2, n.x, n.y);
	},
	findbbox: function(e) {
		let n = Lr, r = Lr, i = Rr, a = Rr;
		return e.forEach(function(e) {
			let o = e.bbox();
			n > o.x.min && (n = o.x.min), r > o.y.min && (r = o.y.min), i < o.x.max && (i = o.x.max), a < o.y.max && (a = o.y.max);
		}), {
			x: {
				min: n,
				mid: (n + i) / 2,
				max: i,
				size: i - n
			},
			y: {
				min: r,
				mid: (r + a) / 2,
				max: a,
				size: a - r
			}
		};
	},
	shapeintersections: function(e, n, r, i, a) {
		if (!Q.bboxoverlap(n, i)) return [];
		let o = [], s = [
			e.startcap,
			e.forward,
			e.back,
			e.endcap
		], c = [
			r.startcap,
			r.forward,
			r.back,
			r.endcap
		];
		return s.forEach(function(n) {
			n.virtual || c.forEach(function(i) {
				if (i.virtual) return;
				let s = n.intersects(i, a);
				s.length > 0 && (s.c1 = n, s.c2 = i, s.s1 = e, s.s2 = r, o.push(s));
			});
		}), o;
	},
	makeshape: function(e, n, r) {
		let i = n.points.length, a = e.points.length, o = Q.makeline(n.points[i - 1], e.points[0]), s = Q.makeline(e.points[a - 1], n.points[0]), c = {
			startcap: o,
			forward: e,
			back: n,
			endcap: s,
			bbox: Q.findbbox([
				o,
				e,
				n,
				s
			])
		};
		return c.intersections = function(e) {
			return Q.shapeintersections(c, c.bbox, e, e.bbox, r);
		}, c;
	},
	getminmax: function(e, n, r) {
		if (!r) return {
			min: 0,
			max: 0
		};
		let i = Lr, a = Rr, o, s;
		r.indexOf(0) === -1 && (r = [0].concat(r)), r.indexOf(1) === -1 && r.push(1);
		for (let c = 0, l = r.length; c < l; c++) o = r[c], s = e.get(o), s[n] < i && (i = s[n]), s[n] > a && (a = s[n]);
		return {
			min: i,
			mid: (i + a) / 2,
			max: a,
			size: a - i
		};
	},
	align: function(e, n) {
		let r = n.p1.x, i = n.p1.y, a = -Ar(n.p2.y - i, n.p2.x - r);
		return e.map(function(e) {
			return {
				x: (e.x - r) * X(a) - (e.y - i) * Or(a),
				y: (e.x - r) * Or(a) + (e.y - i) * X(a)
			};
		});
	},
	roots: function(e, n) {
		n ||= {
			p1: {
				x: 0,
				y: 0
			},
			p2: {
				x: 1,
				y: 0
			}
		};
		let r = e.length - 1, i = Q.align(e, n), a = function(e) {
			return 0 <= e && e <= 1;
		};
		if (r === 2) {
			let e = i[0].y, n = i[1].y, r = i[2].y, o = e - 2 * n + r;
			if (o !== 0) {
				let i = -jr(n * n - e * r), s = -e + n;
				return [-(i + s) / o, -(-i + s) / o].filter(a);
			}
			return n !== r && o === 0 ? [(2 * n - r) / (2 * n - 2 * r)].filter(a) : [];
		}
		let o = i[0].y, s = i[1].y, c = i[2].y, l = i[3].y, u = -o + 3 * s - 3 * c + l, d = 3 * o - 6 * s + 3 * c, f = -3 * o + 3 * s, p = o;
		if (Q.approximately(u, 0)) {
			if (Q.approximately(d, 0)) return Q.approximately(f, 0) ? [] : [-p / f].filter(a);
			let e = jr(f * f - 4 * d * p), n = 2 * d;
			return [(e - f) / n, (-f - e) / n].filter(a);
		}
		d /= u, f /= u, p /= u;
		let m = (3 * f - d * d) / 3, h = m / 3, g = (2 * d * d * d - 9 * d * f + 27 * p) / 27, _ = g / 2, v = _ * _ + h * h * h, y, b, x, S, C;
		if (v < 0) {
			let e = -m / 3, n = jr(e * e * e), r = -g / (2 * n), i = kr(r < -1 ? -1 : r > 1 ? 1 : r), o = 2 * Mr(n);
			return x = o * X(i / 3) - d / 3, S = o * X((i + Pr) / 3) - d / 3, C = o * X((i + 2 * Pr) / 3) - d / 3, [
				x,
				S,
				C
			].filter(a);
		}
		if (v === 0) return y = _ < 0 ? Mr(-_) : -Mr(_), x = 2 * y - d / 3, S = -y - d / 3, [x, S].filter(a);
		{
			let e = jr(v);
			return y = Mr(-_ + e), b = Mr(_ + e), [y - b - d / 3].filter(a);
		}
	},
	droots: function(e) {
		if (e.length === 3) {
			let n = e[0], r = e[1], i = e[2], a = n - 2 * r + i;
			if (a !== 0) {
				let e = -jr(r * r - n * i), o = -n + r;
				return [-(e + o) / a, -(-e + o) / a];
			}
			return r !== i && a === 0 ? [(2 * r - i) / (2 * (r - i))] : [];
		}
		if (e.length === 2) {
			let n = e[0], r = e[1];
			return n === r ? [] : [n / (n - r)];
		}
		return [];
	},
	curvature: function(e, n, r, i, a) {
		let o, s, c, l, u = 0, d = 0, f = Q.compute(e, n), p = Q.compute(e, r), m = f.x * f.x + f.y * f.y;
		if (i ? (o = jr(Z(f.y * p.z - p.y * f.z, 2) + Z(f.z * p.x - p.z * f.x, 2) + Z(f.x * p.y - p.x * f.y, 2)), s = Z(m + f.z * f.z, 3 / 2)) : (o = f.x * p.y - f.y * p.x, s = Z(m, 3 / 2)), o === 0 || s === 0) return {
			k: 0,
			r: 0
		};
		if (u = o / s, d = s / o, !a) {
			let a = Q.curvature(e - .001, n, r, i, !0).k, o = Q.curvature(e + .001, n, r, i, !0).k;
			l = (o - u + (u - a)) / 2, c = (Dr(o - u) + Dr(u - a)) / 2;
		}
		return {
			k: u,
			r: d,
			dk: l,
			adk: c
		};
	},
	inflections: function(e) {
		if (e.length < 4) return [];
		let n = Q.align(e, {
			p1: e[0],
			p2: e.slice(-1)[0]
		}), r = n[2].x * n[1].y, i = n[3].x * n[1].y, a = n[1].x * n[2].y, o = n[3].x * n[2].y, s = 18 * (-3 * r + 2 * i + 3 * a - o), c = 18 * (3 * r - i - 3 * a), l = 18 * (a - r);
		if (Q.approximately(s, 0)) {
			if (!Q.approximately(c, 0)) {
				let e = -l / c;
				if (0 <= e && e <= 1) return [e];
			}
			return [];
		}
		let u = 2 * s;
		if (Q.approximately(u, 0)) return [];
		let d = c * c - 4 * s * l;
		if (d < 0) return [];
		let f = Math.sqrt(d);
		return [(f - c) / u, -(c + f) / u].filter(function(e) {
			return 0 <= e && e <= 1;
		});
	},
	bboxoverlap: function(e, n) {
		let r = ["x", "y"], i = r.length;
		for (let a = 0, o, s, c, l; a < i; a++) if (o = r[a], s = e[o].mid, c = n[o].mid, l = (e[o].size + n[o].size) / 2, Dr(s - c) >= l) return !1;
		return !0;
	},
	expandbox: function(e, n) {
		n.x.min < e.x.min && (e.x.min = n.x.min), n.y.min < e.y.min && (e.y.min = n.y.min), n.z && n.z.min < e.z.min && (e.z.min = n.z.min), n.x.max > e.x.max && (e.x.max = n.x.max), n.y.max > e.y.max && (e.y.max = n.y.max), n.z && n.z.max > e.z.max && (e.z.max = n.z.max), e.x.mid = (e.x.min + e.x.max) / 2, e.y.mid = (e.y.min + e.y.max) / 2, e.z && (e.z.mid = (e.z.min + e.z.max) / 2), e.x.size = e.x.max - e.x.min, e.y.size = e.y.max - e.y.min, e.z && (e.z.size = e.z.max - e.z.min);
	},
	pairiteration: function(e, n, r) {
		let i = e.bbox(), a = n.bbox(), o = 1e5, s = r || .5;
		if (i.x.size + i.y.size < s && a.x.size + a.y.size < s) return [(o * (e._t1 + e._t2) / 2 | 0) / o + "/" + (o * (n._t1 + n._t2) / 2 | 0) / o];
		let c = e.split(.5), l = n.split(.5), u = [
			{
				left: c.left,
				right: l.left
			},
			{
				left: c.left,
				right: l.right
			},
			{
				left: c.right,
				right: l.right
			},
			{
				left: c.right,
				right: l.left
			}
		];
		u = u.filter(function(e) {
			return Q.bboxoverlap(e.left.bbox(), e.right.bbox());
		});
		let d = [];
		return u.length === 0 || (u.forEach(function(e) {
			d = d.concat(Q.pairiteration(e.left, e.right, s));
		}), d = d.filter(function(e, n) {
			return d.indexOf(e) === n;
		})), d;
	},
	getccenter: function(e, n, r) {
		let i = n.x - e.x, a = n.y - e.y, o = r.x - n.x, s = r.y - n.y, c = i * X(Fr) - a * Or(Fr), l = i * Or(Fr) + a * X(Fr), u = o * X(Fr) - s * Or(Fr), d = o * Or(Fr) + s * X(Fr), f = (e.x + n.x) / 2, p = (e.y + n.y) / 2, m = (n.x + r.x) / 2, h = (n.y + r.y) / 2, g = f + c, _ = p + l, v = m + u, y = h + d, b = Q.lli8(f, p, g, _, m, h, v, y), x = Q.dist(b, e), S = Ar(e.y - b.y, e.x - b.x), C = Ar(n.y - b.y, n.x - b.x), w = Ar(r.y - b.y, r.x - b.x), T;
		return S < w ? ((S > C || C > w) && (S += Pr), S > w && (T = w, w = S, S = T)) : w < C && C < S ? (T = w, w = S, S = T) : w += Pr, b.s = S, b.e = w, b.r = x, b;
	},
	numberSort: function(e, n) {
		return e - n;
	}
}, Br = class e {
	constructor(e) {
		this.curves = [], this._3d = !1, e && (this.curves = e, this._3d = this.curves[0]._3d);
	}
	valueOf() {
		return this.toString();
	}
	toString() {
		return "[" + this.curves.map(function(e) {
			return Q.pointsToString(e.points);
		}).join(", ") + "]";
	}
	addCurve(e) {
		this.curves.push(e), this._3d = this._3d || e._3d;
	}
	length() {
		return this.curves.map(function(e) {
			return e.length();
		}).reduce(function(e, n) {
			return e + n;
		});
	}
	curve(e) {
		return this.curves[e];
	}
	bbox() {
		let e = this.curves;
		for (var n = e[0].bbox(), r = 1; r < e.length; r++) Q.expandbox(n, e[r].bbox());
		return n;
	}
	offset(n) {
		let r = [];
		return this.curves.forEach(function(e) {
			r.push(...e.offset(n));
		}), new e(r);
	}
}, { abs: Vr, min: Hr, max: Ur, cos: Wr, sin: Gr, acos: Kr, sqrt: qr } = Math, Jr = Math.PI, Yr = class e {
	constructor(e) {
		let n = e && e.forEach ? e : Array.from(arguments).slice(), r = !1;
		if (typeof n[0] == "object") {
			r = n.length;
			let e = [];
			n.forEach(function(n) {
				[
					"x",
					"y",
					"z"
				].forEach(function(r) {
					n[r] !== void 0 && e.push(n[r]);
				});
			}), n = e;
		}
		let i = !1, a = n.length;
		if (r) {
			if (r > 4) {
				if (arguments.length !== 1) throw Error("Only new Bezier(point[]) is accepted for 4th and higher order curves");
				i = !0;
			}
		} else if (a !== 6 && a !== 8 && a !== 9 && a !== 12 && arguments.length !== 1) throw Error("Only new Bezier(point[]) is accepted for 4th and higher order curves");
		let o = this._3d = !i && (a === 9 || a === 12) || e && e[0] && e[0].z !== void 0, s = this.points = [];
		for (let e = 0, r = o ? 3 : 2; e < a; e += r) {
			var c = {
				x: n[e],
				y: n[e + 1]
			};
			o && (c.z = n[e + 2]), s.push(c);
		}
		let l = this.order = s.length - 1, u = this.dims = ["x", "y"];
		o && u.push("z"), this.dimlen = u.length;
		let d = Q.align(s, {
			p1: s[0],
			p2: s[l]
		}), f = Q.dist(s[0], s[l]);
		this._linear = d.reduce((e, n) => e + Vr(n.y), 0) < f / 50, this._lut = [], this._t1 = 0, this._t2 = 1, this.update();
	}
	static quadraticFromPoints(n, r, i, a) {
		if (a === void 0 && (a = .5), a === 0) return new e(r, r, i);
		if (a === 1) return new e(n, r, r);
		let o = e.getABC(2, n, r, i, a);
		return new e(n, o.A, i);
	}
	static cubicFromPoints(n, r, i, a, o) {
		a === void 0 && (a = .5);
		let s = e.getABC(3, n, r, i, a);
		o === void 0 && (o = Q.dist(r, s.C));
		let c = o * (1 - a) / a, l = Q.dist(n, i), u = (i.x - n.x) / l, d = (i.y - n.y) / l, f = o * u, p = o * d, m = c * u, h = c * d, g = {
			x: r.x - f,
			y: r.y - p
		}, _ = {
			x: r.x + m,
			y: r.y + h
		}, v = s.A, y = {
			x: v.x + (g.x - v.x) / (1 - a),
			y: v.y + (g.y - v.y) / (1 - a)
		}, b = {
			x: v.x + (_.x - v.x) / a,
			y: v.y + (_.y - v.y) / a
		}, x = {
			x: n.x + (y.x - n.x) / a,
			y: n.y + (y.y - n.y) / a
		}, S = {
			x: i.x + (b.x - i.x) / (1 - a),
			y: i.y + (b.y - i.y) / (1 - a)
		};
		return new e(n, x, S, i);
	}
	static getUtils() {
		return Q;
	}
	getUtils() {
		return e.getUtils();
	}
	static get PolyBezier() {
		return Br;
	}
	valueOf() {
		return this.toString();
	}
	toString() {
		return Q.pointsToString(this.points);
	}
	toSVG() {
		if (this._3d) return !1;
		let e = this.points, n = [
			"M",
			e[0].x,
			e[0].y,
			this.order === 2 ? "Q" : "C"
		];
		for (let r = 1, i = e.length; r < i; r++) n.push(e[r].x), n.push(e[r].y);
		return n.join(" ");
	}
	setRatios(e) {
		if (e.length !== this.points.length) throw Error("incorrect number of ratio values");
		this.ratios = e, this._lut = [];
	}
	verify() {
		let e = this.coordDigest();
		e !== this._print && (this._print = e, this.update());
	}
	coordDigest() {
		return this.points.map(function(e, n) {
			return "" + n + e.x + e.y + (e.z ? e.z : 0);
		}).join("");
	}
	update() {
		this._lut = [], this.dpoints = Q.derive(this.points, this._3d), this.computedirection();
	}
	computedirection() {
		let e = this.points, n = Q.angle(e[0], e[this.order], e[1]);
		this.clockwise = n > 0;
	}
	length() {
		return Q.length(this.derivative.bind(this));
	}
	static getABC(e = 2, n, r, i, a = .5) {
		let o = Q.projectionratio(a, e), s = 1 - o, c = {
			x: o * n.x + s * i.x,
			y: o * n.y + s * i.y
		}, l = Q.abcratio(a, e);
		return {
			A: {
				x: r.x + (r.x - c.x) / l,
				y: r.y + (r.y - c.y) / l
			},
			B: r,
			C: c,
			S: n,
			E: i
		};
	}
	getABC(n, r) {
		r ||= this.get(n);
		let i = this.points[0], a = this.points[this.order];
		return e.getABC(this.order, i, r, a, n);
	}
	getLUT(e) {
		if (this.verify(), e ||= 100, this._lut.length === e + 1) return this._lut;
		this._lut = [], e++, this._lut = [];
		for (let n = 0, r, i; n < e; n++) i = n / (e - 1), r = this.compute(i), r.t = i, this._lut.push(r);
		return this._lut;
	}
	on(e, n) {
		n ||= 5;
		let r = this.getLUT(), i = [];
		for (let a = 0, o, s = 0; a < r.length; a++) o = r[a], Q.dist(o, e) < n && (i.push(o), s += a / r.length);
		return i.length ? t /= i.length : !1;
	}
	project(e) {
		let n = this.getLUT(), r = n.length - 1, i = Q.closest(n, e), a = i.mpos, o = (a - 1) / r, s = (a + 1) / r, c = .1 / r, l = i.mdist, u = o, d = u, f;
		l += 1;
		for (let n; u < s + c; u += c) f = this.compute(u), n = Q.dist(e, f), n < l && (l = n, d = u);
		return d = d < 0 ? 0 : d > 1 ? 1 : d, f = this.compute(d), f.t = d, f.d = l, f;
	}
	get(e) {
		return this.compute(e);
	}
	point(e) {
		return this.points[e];
	}
	compute(e) {
		return this.ratios ? Q.computeWithRatios(e, this.points, this.ratios, this._3d) : Q.compute(e, this.points, this._3d, this.ratios);
	}
	raise() {
		let n = this.points, r = [n[0]], i = n.length;
		for (let e = 1, a, o; e < i; e++) a = n[e], o = n[e - 1], r[e] = {
			x: (i - e) / i * a.x + e / i * o.x,
			y: (i - e) / i * a.y + e / i * o.y
		};
		return r[i] = n[i - 1], new e(r);
	}
	derivative(e) {
		return Q.compute(e, this.dpoints[0], this._3d);
	}
	dderivative(e) {
		return Q.compute(e, this.dpoints[1], this._3d);
	}
	align() {
		let n = this.points;
		return new e(Q.align(n, {
			p1: n[0],
			p2: n[n.length - 1]
		}));
	}
	curvature(e) {
		return Q.curvature(e, this.dpoints[0], this.dpoints[1], this._3d);
	}
	inflections() {
		return Q.inflections(this.points);
	}
	normal(e) {
		return this._3d ? this.__normal3(e) : this.__normal2(e);
	}
	__normal2(e) {
		let n = this.derivative(e), r = qr(n.x * n.x + n.y * n.y);
		return {
			t: e,
			x: -n.y / r,
			y: n.x / r
		};
	}
	__normal3(e) {
		let n = this.derivative(e), r = this.derivative(e + .01), i = qr(n.x * n.x + n.y * n.y + n.z * n.z), a = qr(r.x * r.x + r.y * r.y + r.z * r.z);
		n.x /= i, n.y /= i, n.z /= i, r.x /= a, r.y /= a, r.z /= a;
		let o = {
			x: r.y * n.z - r.z * n.y,
			y: r.z * n.x - r.x * n.z,
			z: r.x * n.y - r.y * n.x
		}, s = qr(o.x * o.x + o.y * o.y + o.z * o.z);
		o.x /= s, o.y /= s, o.z /= s;
		let c = [
			o.x * o.x,
			o.x * o.y - o.z,
			o.x * o.z + o.y,
			o.x * o.y + o.z,
			o.y * o.y,
			o.y * o.z - o.x,
			o.x * o.z - o.y,
			o.y * o.z + o.x,
			o.z * o.z
		];
		return {
			t: e,
			x: c[0] * n.x + c[1] * n.y + c[2] * n.z,
			y: c[3] * n.x + c[4] * n.y + c[5] * n.z,
			z: c[6] * n.x + c[7] * n.y + c[8] * n.z
		};
	}
	hull(e) {
		let n = this.points, r = [], i = [], a = 0;
		for (i[a++] = n[0], i[a++] = n[1], i[a++] = n[2], this.order === 3 && (i[a++] = n[3]); n.length > 1;) {
			r = [];
			for (let o = 0, s, c = n.length - 1; o < c; o++) s = Q.lerp(e, n[o], n[o + 1]), i[a++] = s, r.push(s);
			n = r;
		}
		return i;
	}
	split(n, r) {
		if (n === 0 && r) return this.split(r).left;
		if (r === 1) return this.split(n).right;
		let i = this.hull(n), a = {
			left: this.order === 2 ? new e([
				i[0],
				i[3],
				i[5]
			]) : new e([
				i[0],
				i[4],
				i[7],
				i[9]
			]),
			right: this.order === 2 ? new e([
				i[5],
				i[4],
				i[2]
			]) : new e([
				i[9],
				i[8],
				i[6],
				i[3]
			]),
			span: i
		};
		return a.left._t1 = Q.map(0, 0, 1, this._t1, this._t2), a.left._t2 = Q.map(n, 0, 1, this._t1, this._t2), a.right._t1 = Q.map(n, 0, 1, this._t1, this._t2), a.right._t2 = Q.map(1, 0, 1, this._t1, this._t2), r ? (r = Q.map(r, n, 1, 0, 1), a.right.split(r).left) : a;
	}
	extrema() {
		let e = {}, n = [];
		return this.dims.forEach(function(r) {
			let i = function(e) {
				return e[r];
			}, a = this.dpoints[0].map(i);
			e[r] = Q.droots(a), this.order === 3 && (a = this.dpoints[1].map(i), e[r] = e[r].concat(Q.droots(a))), e[r] = e[r].filter(function(e) {
				return e >= 0 && e <= 1;
			}), n = n.concat(e[r].sort(Q.numberSort));
		}.bind(this)), e.values = n.sort(Q.numberSort).filter(function(e, r) {
			return n.indexOf(e) === r;
		}), e;
	}
	bbox() {
		let e = this.extrema(), n = {};
		return this.dims.forEach(function(r) {
			n[r] = Q.getminmax(this, r, e[r]);
		}.bind(this)), n;
	}
	overlaps(e) {
		let n = this.bbox(), r = e.bbox();
		return Q.bboxoverlap(n, r);
	}
	offset(n, r) {
		if (r !== void 0) {
			let e = this.get(n), i = this.normal(n), a = {
				c: e,
				n: i,
				x: e.x + i.x * r,
				y: e.y + i.y * r
			};
			return this._3d && (a.z = e.z + i.z * r), a;
		}
		if (this._linear) {
			let r = this.normal(0), i = this.points.map(function(e) {
				let i = {
					x: e.x + n * r.x,
					y: e.y + n * r.y
				};
				return e.z && r.z && (i.z = e.z + n * r.z), i;
			});
			return [new e(i)];
		}
		return this.reduce().map(function(e) {
			return e._linear ? e.offset(n)[0] : e.scale(n);
		});
	}
	simple() {
		if (this.order === 3) {
			let e = Q.angle(this.points[0], this.points[3], this.points[1]), n = Q.angle(this.points[0], this.points[3], this.points[2]);
			if (e > 0 && n < 0 || e < 0 && n > 0) return !1;
		}
		let e = this.normal(0), n = this.normal(1), r = e.x * n.x + e.y * n.y;
		return this._3d && (r += e.z * n.z), Vr(Kr(r)) < Jr / 3;
	}
	reduce() {
		let e, n = 0, r = 0, i = .01, a, o = [], s = [], c = this.extrema().values;
		for (c.indexOf(0) === -1 && (c = [0].concat(c)), c.indexOf(1) === -1 && c.push(1), n = c[0], e = 1; e < c.length; e++) r = c[e], a = this.split(n, r), a._t1 = n, a._t2 = r, o.push(a), n = r;
		return o.forEach(function(e) {
			for (n = 0, r = 0; r <= 1;) for (r = n + i; r <= 1.01; r += i) if (a = e.split(n, r), !a.simple()) {
				if (r -= i, Vr(n - r) < i) return [];
				a = e.split(n, r), a._t1 = Q.map(n, 0, 1, e._t1, e._t2), a._t2 = Q.map(r, 0, 1, e._t1, e._t2), s.push(a), n = r;
				break;
			}
			n < 1 && (a = e.split(n, 1), a._t1 = Q.map(n, 0, 1, e._t1, e._t2), a._t2 = e._t2, s.push(a));
		}), s;
	}
	translate(n, r, i) {
		i = typeof i == "number" ? i : r;
		let a = this.order, o = this.points.map((e, n) => (1 - n / a) * r + n / a * i);
		return new e(this.points.map((e, r) => ({
			x: e.x + n.x * o[r],
			y: e.y + n.y * o[r]
		})));
	}
	scale(n) {
		let r = this.order, i = !1;
		if (typeof n == "function" && (i = n), i && r === 2) return this.raise().scale(i);
		let a = this.clockwise, o = this.points;
		if (this._linear) return this.translate(this.normal(0), i ? i(0) : n, i ? i(1) : n);
		let s = i ? i(0) : n, c = i ? i(1) : n, l = [this.offset(0, 10), this.offset(1, 10)], u = [], d = Q.lli4(l[0], l[0].c, l[1], l[1].c);
		if (!d) throw Error("cannot scale this curve. Try reducing it first.");
		return [0, 1].forEach(function(e) {
			let n = u[e * r] = Q.copy(o[e * r]);
			n.x += (e ? c : s) * l[e].n.x, n.y += (e ? c : s) * l[e].n.y;
		}), i ? ([0, 1].forEach(function(e) {
			if (!(r === 2 && e)) {
				var s = o[e + 1], c = {
					x: s.x - d.x,
					y: s.y - d.y
				}, l = i ? i((e + 1) / r) : n;
				i && !a && (l = -l);
				var f = qr(c.x * c.x + c.y * c.y);
				c.x /= f, c.y /= f, u[e + 1] = {
					x: s.x + l * c.x,
					y: s.y + l * c.y
				};
			}
		}), new e(u)) : ([0, 1].forEach((e) => {
			if (r === 2 && e) return;
			let n = u[e * r], i = this.derivative(e), a = {
				x: n.x + i.x,
				y: n.y + i.y
			};
			u[e + 1] = Q.lli4(n, a, d, o[e + 1]);
		}), new e(u));
	}
	outline(n, r, i, a) {
		if (r = r === void 0 ? n : r, this._linear) {
			let o = this.normal(0), s = this.points[0], c = this.points[this.points.length - 1], l, u, d;
			i === void 0 && (i = n, a = r), l = {
				x: s.x + o.x * n,
				y: s.y + o.y * n
			}, d = {
				x: c.x + o.x * i,
				y: c.y + o.y * i
			}, u = {
				x: (l.x + d.x) / 2,
				y: (l.y + d.y) / 2
			};
			let f = [
				l,
				u,
				d
			];
			l = {
				x: s.x - o.x * r,
				y: s.y - o.y * r
			}, d = {
				x: c.x - o.x * a,
				y: c.y - o.y * a
			}, u = {
				x: (l.x + d.x) / 2,
				y: (l.y + d.y) / 2
			};
			let p = [
				d,
				u,
				l
			], m = Q.makeline(p[2], f[0]), h = Q.makeline(f[2], p[0]);
			return new Br([
				m,
				new e(f),
				h,
				new e(p)
			]);
		}
		let o = this.reduce(), s = o.length, c = [], l = [], u, d = 0, f = this.length(), p = i !== void 0 && a !== void 0;
		function m(e, n, r, i, a) {
			return function(o) {
				let s = i / r, c = (i + a) / r, l = n - e;
				return Q.map(o, 0, 1, e + s * l, e + c * l);
			};
		}
		o.forEach(function(e) {
			let o = e.length();
			p ? (c.push(e.scale(m(n, i, f, d, o))), l.push(e.scale(m(-r, -a, f, d, o)))) : (c.push(e.scale(n)), l.push(e.scale(-r))), d += o;
		}), l = l.map(function(e) {
			return u = e.points, e.points = u[3] ? [
				u[3],
				u[2],
				u[1],
				u[0]
			] : [
				u[2],
				u[1],
				u[0]
			], e;
		}).reverse();
		let h = c[0].points[0], g = c[s - 1].points[c[s - 1].points.length - 1], _ = l[s - 1].points[l[s - 1].points.length - 1], v = l[0].points[0], y = Q.makeline(_, h), b = Q.makeline(g, v);
		return new Br([y].concat(c, [b], l));
	}
	outlineshapes(e, n, r) {
		n ||= e;
		let i = this.outline(e, n).curves, a = [];
		for (let e = 1, n = i.length; e < n / 2; e++) {
			let o = Q.makeshape(i[e], i[n - e], r);
			o.startcap.virtual = e > 1, o.endcap.virtual = e < n / 2 - 1, a.push(o);
		}
		return a;
	}
	intersects(n, r) {
		return n ? n.p1 && n.p2 ? this.lineIntersects(n) : (n instanceof e && (n = n.reduce()), this.curveintersects(this.reduce(), n, r)) : this.selfintersects(r);
	}
	lineIntersects(e) {
		let n = Hr(e.p1.x, e.p2.x), r = Hr(e.p1.y, e.p2.y), i = Ur(e.p1.x, e.p2.x), a = Ur(e.p1.y, e.p2.y);
		return Q.roots(this.points, e).filter((e) => {
			var o = this.get(e);
			return Q.between(o.x, n, i) && Q.between(o.y, r, a);
		});
	}
	selfintersects(e) {
		let n = this.reduce(), r = n.length - 2, i = [];
		for (let a = 0, o, s, c; a < r; a++) s = n.slice(a, a + 1), c = n.slice(a + 2), o = this.curveintersects(s, c, e), i.push(...o);
		return i;
	}
	curveintersects(e, n, r) {
		let i = [];
		e.forEach(function(e) {
			n.forEach(function(n) {
				e.overlaps(n) && i.push({
					left: e,
					right: n
				});
			});
		});
		let a = [];
		return i.forEach(function(e) {
			let n = Q.pairiteration(e.left, e.right, r);
			n.length > 0 && (a = a.concat(n));
		}), a;
	}
	arcs(e) {
		return e ||= .5, this._iterate(e, []);
	}
	_error(e, n, r, i) {
		let a = (i - r) / 4, o = this.get(r + a), s = this.get(i - a), c = Q.dist(e, n), l = Q.dist(e, o), u = Q.dist(e, s);
		return Vr(l - c) + Vr(u - c);
	}
	_iterate(e, n) {
		let r = 0, i = 1, a;
		do {
			a = 0, i = 1;
			let o = this.get(r), s, c, l, u, d = !1, f = !1, p, m = i, h = 1, g = 0;
			do
				if (f = d, u = l, m = (r + i) / 2, g++, s = this.get(m), c = this.get(i), l = Q.getccenter(o, s, c), l.interval = {
					start: r,
					end: i
				}, d = this._error(l, o, r, i) <= e, p = f && !d, p || (h = i), d) {
					if (i >= 1) {
						if (l.interval.end = h = 1, u = l, i > 1) {
							let e = {
								x: l.x + l.r * Wr(l.e),
								y: l.y + l.r * Gr(l.e)
							};
							l.e += Q.angle({
								x: l.x,
								y: l.y
							}, e, this.get(1));
						}
						break;
					}
					i += (i - r) / 2;
				} else i = m;
			while (!p && a++ < 100);
			if (a >= 100) break;
			u ||= l, n.push(u), r = h;
		} while (i < 1);
		return n;
	}
};
// node_modules/index-array-by/dist/index-array-by.mjs
function Xr(e, n) {
	(n == null || n > e.length) && (n = e.length);
	for (var r = 0, i = Array(n); r < n; r++) i[r] = e[r];
	return i;
}
function Zr(e) {
	if (Array.isArray(e)) return e;
}
function Qr(e) {
	if (Array.isArray(e)) return Xr(e);
}
function $r(e) {
	if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function ei(e, n) {
	var r = e == null ? null : typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
	if (r != null) {
		var i, a, o, s, c = [], l = !0, u = !1;
		try {
			if (o = (r = r.call(e)).next, n !== 0) for (; !(l = (i = o.call(r)).done) && (c.push(i.value), c.length !== n); l = !0);
		} catch (e) {
			u = !0, a = e;
		} finally {
			try {
				if (!l && r.return != null && (s = r.return(), Object(s) !== s)) return;
			} finally {
				if (u) throw a;
			}
		}
		return c;
	}
}
function ti() {
	throw TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function ni() {
	throw TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function ri(e, n) {
	if (e == null) return {};
	var r, i, a = ii(e, n);
	if (Object.getOwnPropertySymbols) {
		var o = Object.getOwnPropertySymbols(e);
		for (i = 0; i < o.length; i++) r = o[i], n.includes(r) || {}.propertyIsEnumerable.call(e, r) && (a[r] = e[r]);
	}
	return a;
}
function ii(e, n) {
	if (e == null) return {};
	var r = {};
	for (var i in e) if ({}.hasOwnProperty.call(e, i)) {
		if (n.includes(i)) continue;
		r[i] = e[i];
	}
	return r;
}
function ai(e, n) {
	return Zr(e) || ei(e, n) || li(e, n) || ti();
}
function oi(e) {
	return Qr(e) || $r(e) || li(e) || ni();
}
function si(e, n) {
	if (typeof e != "object" || !e) return e;
	var r = e[Symbol.toPrimitive];
	if (r !== void 0) {
		var i = r.call(e, n);
		if (typeof i != "object") return i;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return String(e);
}
function ci(e) {
	var n = si(e, "string");
	return typeof n == "symbol" ? n : n + "";
}
function li(e, n) {
	if (e) {
		if (typeof e == "string") return Xr(e, n);
		var r = {}.toString.call(e).slice(8, -1);
		return r === "Object" && e.constructor && (r = e.constructor.name), r === "Map" || r === "Set" ? Array.from(e) : r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? Xr(e, n) : void 0;
	}
}
var ui = (function() {
	var e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : [], n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : [], r = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : !0, i = arguments.length > 3 && arguments[3] !== void 0 && arguments[3], a = (n instanceof Array ? n.length ? n : [void 0] : [n]).map(function(e) {
		return {
			keyAccessor: e,
			isProp: !(e instanceof Function)
		};
	}), o = e.reduce(function(e, n) {
		var i = e, o = n;
		return a.forEach(function(e, n) {
			var s = e.keyAccessor, c = e.isProp, l;
			if (c) {
				var u = o, d = u[s], f = ri(u, [s].map(ci));
				l = d, o = f;
			} else l = s(o, n);
			n + 1 < a.length ? (i.hasOwnProperty(l) || (i[l] = {}), i = i[l]) : r ? (i.hasOwnProperty(l) || (i[l] = []), i[l].push(o)) : i[l] = o;
		}), e;
	}, {});
	r instanceof Function && (function e(n) {
		var i = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 1;
		i === a.length ? Object.keys(n).forEach(function(e) {
			return n[e] = r(n[e]);
		}) : Object.values(n).forEach(function(n) {
			return e(n, i + 1);
		});
	})(o);
	var s = o;
	return i && (s = [], (function e(n) {
		var r = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : [];
		r.length === a.length ? s.push({
			keys: r,
			vals: n
		}) : Object.entries(n).forEach(function(n) {
			var i = ai(n, 2), a = i[0], o = i[1];
			return e(o, [].concat(oi(r), [a]));
		});
	})(o), n instanceof Array && n.length === 0 && s.length === 1 && (s[0].keys = [])), s;
});
// node_modules/force-graph/dist/force-graph.mjs
function di(e, n) {
	n === void 0 && (n = {});
	var r = n.insertAt;
	if (typeof document < "u") {
		var i = document.head || document.getElementsByTagName("head")[0], a = document.createElement("style");
		a.type = "text/css", r === "top" && i.firstChild ? i.insertBefore(a, i.firstChild) : i.appendChild(a), a.styleSheet ? a.styleSheet.cssText = e : a.appendChild(document.createTextNode(e));
	}
}
di(".force-graph-container canvas {\n  display: block;\n  user-select: none;\n  outline: none;\n  -webkit-tap-highlight-color: transparent;\n}\n\n.force-graph-container .clickable {\n  cursor: pointer;\n}\n\n.force-graph-container .grabbable {\n  cursor: move;\n  cursor: grab;\n  cursor: -moz-grab;\n  cursor: -webkit-grab;\n}\n\n.force-graph-container .grabbable:active {\n  cursor: grabbing;\n  cursor: -moz-grabbing;\n  cursor: -webkit-grabbing;\n}\n");
var fi = ne(le);
function pi(e, n, r) {
	n && typeof r == "string" && e.filter((e) => !e[r]).forEach((e) => {
		e[r] = fi(n(e));
	});
}
function mi({ nodes: e, links: n }, r, { nodeFilter: i = () => !0, onLoopError: a = (e) => {
	throw `Invalid DAG structure! Found cycle in node path: ${e.join(" -> ")}.`;
} } = {}) {
	let o = {};
	e.forEach((e) => o[r(e)] = {
		data: e,
		out: [],
		depth: -1,
		skip: !i(e)
	}), n.forEach(({ source: e, target: n }) => {
		let i = l(e), a = l(n);
		if (!o.hasOwnProperty(i)) throw `Missing source node with id: ${i}`;
		if (!o.hasOwnProperty(a)) throw `Missing target node with id: ${a}`;
		let s = o[i], c = o[a];
		s.out.push(c);
		function l(e) {
			return typeof e == "object" ? r(e) : e;
		}
	});
	let s = [];
	return c(Object.values(o)), Object.assign({}, ...Object.entries(o).filter(([, e]) => !e.skip).map(([e, n]) => ({ [e]: n.depth })));
	function c(e, n = [], i = 0) {
		for (let o = 0, l = e.length; o < l; o++) {
			let l = e[o];
			if (n.indexOf(l) !== -1) {
				let e = [...n.slice(n.indexOf(l)), l].map((e) => r(e.data));
				s.some((n) => n.length === e.length && n.every((n, r) => n === e[r])) || (s.push(e), a(e));
			} else i > l.depth && (l.depth = i, c(l.out, [...n, l], i + +!l.skip));
		}
	}
}
var hi = 2, $ = (e, n) => n.onNeedsRedraw && n.onNeedsRedraw(), gi = (e, n) => {
	if (!n.isShadow) {
		let e = k(n.linkDirectionalParticles);
		n.graphData.links.forEach((n) => {
			let r = Math.round(Math.abs(e(n)));
			r ? n.__photons = [...Array(r)].map(() => ({})) : delete n.__photons;
		});
	}
}, _i = ce({
	props: {
		graphData: {
			default: {
				nodes: [],
				links: []
			},
			onChange(e, n) {
				n.engineRunning = !1, gi(e, n);
			}
		},
		dagMode: { onChange(e, n) {
			!e && (n.graphData.nodes || []).forEach((e) => e.fx = e.fy = void 0);
		} },
		dagLevelDistance: {},
		dagNodeFilter: { default: (e) => !0 },
		onDagError: { triggerUpdate: !1 },
		nodeRelSize: {
			default: 4,
			triggerUpdate: !1,
			onChange: $
		},
		nodeId: { default: "id" },
		nodeVal: {
			default: "val",
			triggerUpdate: !1,
			onChange: $
		},
		nodeColor: {
			default: "color",
			triggerUpdate: !1,
			onChange: $
		},
		nodeAutoColorBy: {},
		nodeCanvasObject: {
			triggerUpdate: !1,
			onChange: $
		},
		nodeCanvasObjectMode: {
			default: () => "replace",
			triggerUpdate: !1,
			onChange: $
		},
		nodeVisibility: {
			default: !0,
			triggerUpdate: !1,
			onChange: $
		},
		linkSource: { default: "source" },
		linkTarget: { default: "target" },
		linkVisibility: {
			default: !0,
			triggerUpdate: !1,
			onChange: $
		},
		linkColor: {
			default: "color",
			triggerUpdate: !1,
			onChange: $
		},
		linkAutoColorBy: {},
		linkLineDash: {
			triggerUpdate: !1,
			onChange: $
		},
		linkWidth: {
			default: 1,
			triggerUpdate: !1,
			onChange: $
		},
		linkCurvature: {
			default: 0,
			triggerUpdate: !1,
			onChange: $
		},
		linkSelfCurveRotation: {
			default: 0,
			triggerUpdate: !1,
			onChange: $
		},
		linkCanvasObject: {
			triggerUpdate: !1,
			onChange: $
		},
		linkCanvasObjectMode: {
			default: () => "replace",
			triggerUpdate: !1,
			onChange: $
		},
		linkDirectionalArrowLength: {
			default: 0,
			triggerUpdate: !1,
			onChange: $
		},
		linkDirectionalArrowColor: {
			triggerUpdate: !1,
			onChange: $
		},
		linkDirectionalArrowRelPos: {
			default: .5,
			triggerUpdate: !1,
			onChange: $
		},
		linkDirectionalParticles: {
			default: 0,
			triggerUpdate: !1,
			onChange: gi
		},
		linkDirectionalParticleSpeed: {
			default: .01,
			triggerUpdate: !1
		},
		linkDirectionalParticleOffset: {
			default: 0,
			triggerUpdate: !1
		},
		linkDirectionalParticleWidth: {
			default: 4,
			triggerUpdate: !1
		},
		linkDirectionalParticleColor: { triggerUpdate: !1 },
		linkDirectionalParticleCanvasObject: { triggerUpdate: !1 },
		globalScale: {
			default: 1,
			triggerUpdate: !1
		},
		d3AlphaMin: {
			default: 0,
			triggerUpdate: !1
		},
		d3AlphaDecay: {
			default: .0228,
			triggerUpdate: !1,
			onChange(e, n) {
				n.forceLayout.alphaDecay(e);
			}
		},
		d3AlphaTarget: {
			default: 0,
			triggerUpdate: !1,
			onChange(e, n) {
				n.forceLayout.alphaTarget(e);
			}
		},
		d3VelocityDecay: {
			default: .4,
			triggerUpdate: !1,
			onChange(e, n) {
				n.forceLayout.velocityDecay(e);
			}
		},
		warmupTicks: {
			default: 0,
			triggerUpdate: !1
		},
		cooldownTicks: {
			default: Infinity,
			triggerUpdate: !1
		},
		cooldownTime: {
			default: 15e3,
			triggerUpdate: !1
		},
		onUpdate: {
			default: () => {},
			triggerUpdate: !1
		},
		onFinishUpdate: {
			default: () => {},
			triggerUpdate: !1
		},
		onEngineTick: {
			default: () => {},
			triggerUpdate: !1
		},
		onEngineStop: {
			default: () => {},
			triggerUpdate: !1
		},
		onNeedsRedraw: { triggerUpdate: !1 },
		isShadow: {
			default: !1,
			triggerUpdate: !1
		}
	},
	methods: {
		d3Force: function(e, n, r) {
			return r === void 0 ? e.forceLayout.force(n) : (e.forceLayout.force(n, r), this);
		},
		d3ReheatSimulation: function(e) {
			return e.forceLayout.alpha(1), this.resetCountdown(), this;
		},
		resetCountdown: function(e) {
			return e.cntTicks = 0, e.startTickTime = /* @__PURE__ */ new Date(), e.engineRunning = !0, this;
		},
		isEngineRunning: (e) => !!e.engineRunning,
		tickFrame: function(e) {
			return !e.isShadow && n(), i(), !e.isShadow && a(), !e.isShadow && o(), r(), this;
			function n() {
				e.engineRunning && (++e.cntTicks > e.cooldownTicks || /* @__PURE__ */ new Date() - e.startTickTime > e.cooldownTime || e.d3AlphaMin > 0 && e.forceLayout.alpha() < e.d3AlphaMin ? (e.engineRunning = !1, e.onEngineStop()) : (e.forceLayout.tick(), e.onEngineTick()));
			}
			function r() {
				let n = k(e.nodeVisibility), r = k(e.nodeVal), i = k(e.nodeColor), a = k(e.nodeCanvasObjectMode), o = e.ctx, s = e.isShadow / e.globalScale, c = e.graphData.nodes.filter(n);
				o.save(), c.forEach((n) => {
					let c = a(n);
					if (e.nodeCanvasObject && (c === "before" || c === "replace") && (e.nodeCanvasObject(n, o, e.globalScale), c === "replace")) {
						o.restore();
						return;
					}
					let l = Math.sqrt(Math.max(0, r(n) || 1)) * e.nodeRelSize + s;
					o.beginPath(), o.arc(n.x, n.y, l, 0, 2 * Math.PI, !1), o.fillStyle = i(n) || "rgba(31, 120, 180, 0.92)", o.fill(), e.nodeCanvasObject && c === "after" && e.nodeCanvasObject(n, e.ctx, e.globalScale);
				}), o.restore();
			}
			function i() {
				let n = k(e.linkVisibility), r = k(e.linkColor), i = k(e.linkWidth), a = k(e.linkLineDash), o = k(e.linkCurvature), s = k(e.linkSelfCurveRotation), c = k(e.linkCanvasObjectMode), l = e.ctx, u = e.isShadow * 2, d = e.graphData.links.filter(n);
				d.forEach(g);
				let f = [], p = [], m = d;
				if (e.linkCanvasObject) {
					let e = [], n = [];
					d.forEach((r) => ({
						before: f,
						after: p,
						replace: e
					}[c(r)] || n).push(r)), m = [
						...f,
						...p,
						...n
					], f = f.concat(e);
				}
				l.save(), f.forEach((n) => e.linkCanvasObject(n, l, e.globalScale)), l.restore();
				let h = ui(m, [
					r,
					i,
					a
				]);
				l.save(), Object.entries(h).forEach(([n, r]) => {
					let i = !n || n === "undefined" ? "rgba(0,0,0,0.15)" : n;
					Object.entries(r).forEach(([n, r]) => {
						let o = (n || 1) / e.globalScale + u;
						Object.entries(r).forEach(([e, n]) => {
							let r = a(n[0]);
							l.beginPath(), n.forEach((e) => {
								let n = e.source, r = e.target;
								if (!n || !r || !n.hasOwnProperty("x") || !r.hasOwnProperty("x")) return;
								l.moveTo(n.x, n.y);
								let i = e.__controlPoints;
								i ? l[i.length === 2 ? "quadraticCurveTo" : "bezierCurveTo"](...i, r.x, r.y) : l.lineTo(r.x, r.y);
							}), l.strokeStyle = i, l.lineWidth = o, l.setLineDash(r || []), l.stroke();
						});
					});
				}), l.restore(), l.save(), p.forEach((n) => e.linkCanvasObject(n, l, e.globalScale)), l.restore();
				function g(e) {
					let n = o(e);
					if (!n) {
						e.__controlPoints = null;
						return;
					}
					let r = e.source, i = e.target;
					if (!r || !i || !r.hasOwnProperty("x") || !i.hasOwnProperty("x")) return;
					let a = Math.sqrt((i.x - r.x) ** 2 + (i.y - r.y) ** 2);
					if (a > 0) {
						let o = Math.atan2(i.y - r.y, i.x - r.x), s = a * n, c = {
							x: (r.x + i.x) / 2 + s * Math.cos(o - Math.PI / 2),
							y: (r.y + i.y) / 2 + s * Math.sin(o - Math.PI / 2)
						};
						e.__controlPoints = [c.x, c.y];
					} else {
						let r = n * 70, a = (s(e) || 0) * Math.PI / 180, o = a - Math.PI / 2, c = a;
						e.__controlPoints = [
							i.x + r * Math.cos(o),
							i.y + r * Math.sin(o),
							i.x + r * Math.cos(c),
							i.y + r * Math.sin(c)
						];
					}
				}
			}
			function a() {
				let n = k(e.linkDirectionalArrowLength), r = k(e.linkDirectionalArrowRelPos), i = k(e.linkVisibility), a = k(e.linkDirectionalArrowColor || e.linkColor), o = k(e.nodeVal), s = e.ctx;
				s.save(), e.graphData.links.filter(i).forEach((i) => {
					let c = n(i);
					if (!c || c < 0) return;
					let l = i.source, u = i.target;
					if (!l || !u || !l.hasOwnProperty("x") || !u.hasOwnProperty("x")) return;
					let d = Math.sqrt(Math.max(0, o(l) || 1)) * e.nodeRelSize, f = Math.sqrt(Math.max(0, o(u) || 1)) * e.nodeRelSize, p = Math.min(1, Math.max(0, r(i))), m = a(i) || "rgba(0,0,0,0.28)", h = c / 1.6 / 2, g = i.__controlPoints && new Yr(l.x, l.y, ...i.__controlPoints, u.x, u.y), _ = g ? (e) => g.get(e) : (e) => ({
						x: l.x + (u.x - l.x) * e || 0,
						y: l.y + (u.y - l.y) * e || 0
					}), v = g ? g.length() : Math.sqrt((u.x - l.x) ** 2 + (u.y - l.y) ** 2), y = d + c + (v - d - f - c) * p, b = _(y / v), x = _((y - c) / v), S = _((y - c * .8) / v), C = Math.atan2(b.y - x.y, b.x - x.x) - Math.PI / 2;
					s.beginPath(), s.moveTo(b.x, b.y), s.lineTo(x.x + h * Math.cos(C), x.y + h * Math.sin(C)), s.lineTo(S.x, S.y), s.lineTo(x.x - h * Math.cos(C), x.y - h * Math.sin(C)), s.fillStyle = m, s.fill();
				}), s.restore();
			}
			function o() {
				let n = k(e.linkDirectionalParticles), r = k(e.linkDirectionalParticleSpeed), i = k(e.linkDirectionalParticleOffset), a = k(e.linkDirectionalParticleWidth), o = k(e.linkVisibility), s = k(e.linkDirectionalParticleColor || e.linkColor), c = e.ctx;
				c.save(), e.graphData.links.filter(o).forEach((o) => {
					let l = n(o);
					if (!o.hasOwnProperty("__photons") || !o.__photons.length) return;
					let u = o.source, d = o.target;
					if (!u || !d || !u.hasOwnProperty("x") || !d.hasOwnProperty("x")) return;
					let f = r(o), p = Math.abs(i(o)), m = o.__photons || [], h = Math.max(0, a(o) / 2) / Math.sqrt(e.globalScale), g = s(o) || "rgba(0,0,0,0.28)";
					c.fillStyle = g;
					let _ = o.__controlPoints ? new Yr(u.x, u.y, ...o.__controlPoints, d.x, d.y) : null, v = 0, y = !1;
					m.forEach((n) => {
						let r = !!n.__singleHop;
						if (n.hasOwnProperty("__progressRatio") || (n.__progressRatio = r ? +(f < 0) : (v + p) / l), !r && v++, n.__progressRatio += f, n.__progressRatio >= 1 || n.__progressRatio < 0) {
							if (!r) n.__progressRatio %= 1, n.__progressRatio < 0 && n.__progressRatio++;
							else {
								y = !0;
								return;
							}
						}
						let i = n.__progressRatio, a = _ ? _.get(i) : {
							x: u.x + (d.x - u.x) * i || 0,
							y: u.y + (d.y - u.y) * i || 0
						};
						e.linkDirectionalParticleCanvasObject ? e.linkDirectionalParticleCanvasObject(a.x, a.y, o, c, e.globalScale) : (c.beginPath(), c.arc(a.x, a.y, h, 0, 2 * Math.PI, !1), c.fill());
					}), y && (o.__photons = o.__photons.filter((e) => !e.__singleHop || e.__progressRatio <= 1 && e.__progressRatio >= 0));
				}), c.restore();
			}
		},
		emitParticle: function(e, n) {
			return n && (!n.__photons && (n.__photons = []), n.__photons.push({ __singleHop: !0 })), this;
		}
	},
	stateInit: () => ({
		forceLayout: ie().force("link", de()).force("charge", _e()).force("center", ae()).force("dagRadial", null).stop(),
		engineRunning: !1
	}),
	init(e, n) {
		n.ctx = e;
	},
	update(e, n) {
		e.engineRunning = !1, e.onUpdate(), e.nodeAutoColorBy !== null && pi(e.graphData.nodes, k(e.nodeAutoColorBy), e.nodeColor), e.linkAutoColorBy !== null && pi(e.graphData.links, k(e.linkAutoColorBy), e.linkColor), e.graphData.links.forEach((n) => {
			n.source = n[e.linkSource], n.target = n[e.linkTarget];
		}), e.forceLayout.stop().alpha(1).nodes(e.graphData.nodes);
		let r = e.forceLayout.force("link");
		r && r.id((n) => n[e.nodeId]).links(e.graphData.links);
		let i = e.dagMode && mi(e.graphData, (n) => n[e.nodeId], {
			nodeFilter: e.dagNodeFilter,
			onLoopError: e.onDagError || void 0
		}), a = Math.max(...Object.values(i || [])), o = e.dagLevelDistance || e.graphData.nodes.length / (a || 1) * hi * (["radialin", "radialout"].indexOf(e.dagMode) === -1 ? 1 : .7);
		if ([
			"lr",
			"rl",
			"td",
			"bu"
		].includes(n.dagMode)) {
			let r = ["lr", "rl"].includes(n.dagMode) ? "fx" : "fy";
			e.graphData.nodes.filter(e.dagNodeFilter).forEach((e) => delete e[r]);
		}
		if ([
			"lr",
			"rl",
			"td",
			"bu"
		].includes(e.dagMode)) {
			let n = ["rl", "bu"].includes(e.dagMode), r = (r) => (i[r[e.nodeId]] - a / 2) * o * (n ? -1 : 1), s = ["lr", "rl"].includes(e.dagMode) ? "fx" : "fy";
			e.graphData.nodes.filter(e.dagNodeFilter).forEach((e) => e[s] = r(e));
		}
		e.forceLayout.force("dagRadial", ["radialin", "radialout"].indexOf(e.dagMode) === -1 ? null : pe((n) => {
			let r = i[n[e.nodeId]] || -1;
			return (e.dagMode === "radialin" ? a - r : r) * o;
		}).strength((n) => +!!e.dagNodeFilter(n)));
		for (let n = 0; n < e.warmupTicks && !(e.d3AlphaMin > 0 && e.forceLayout.alpha() < e.d3AlphaMin); n++) e.forceLayout.tick();
		this.resetCountdown(), e.onFinishUpdate();
	}
});
function vi(e, n) {
	let r = e instanceof Array ? e : [e], i = new n();
	return i._destructor && i._destructor(), {
		linkProp: function(e) {
			return {
				default: i[e](),
				onChange(n, i) {
					r.forEach((r) => i[r][e](n));
				},
				triggerUpdate: !1
			};
		},
		linkMethod: function(e) {
			return function(n, ...i) {
				let a = [];
				return r.forEach((r) => {
					let o = n[r], s = o[e](...i);
					s !== o && a.push(s);
				}), a.length ? a[0] : this;
			};
		}
	};
}
var yi = 800, bi = 4, xi = 5, Si = vi("forceGraph", _i), Ci = vi(["forceGraph", "shadowGraph"], _i), wi = Object.assign(...(/* @__PURE__ */ "nodeColor.nodeAutoColorBy.nodeCanvasObject.nodeCanvasObjectMode.linkColor.linkAutoColorBy.linkLineDash.linkWidth.linkCanvasObject.linkCanvasObjectMode.linkDirectionalArrowLength.linkDirectionalArrowColor.linkDirectionalArrowRelPos.linkDirectionalParticles.linkDirectionalParticleSpeed.linkDirectionalParticleOffset.linkDirectionalParticleWidth.linkDirectionalParticleColor.linkDirectionalParticleCanvasObject.dagMode.dagLevelDistance.dagNodeFilter.onDagError.d3AlphaMin.d3AlphaDecay.d3VelocityDecay.warmupTicks.cooldownTicks.cooldownTime.onEngineTick.onEngineStop".split(".")).map((e) => ({ [e]: Si.linkProp(e) })), ...[
	"nodeRelSize",
	"nodeId",
	"nodeVal",
	"nodeVisibility",
	"linkSource",
	"linkTarget",
	"linkVisibility",
	"linkCurvature",
	"linkSelfCurveRotation"
].map((e) => ({ [e]: Ci.linkProp(e) }))), Ti = Object.assign(...[
	"d3Force",
	"d3ReheatSimulation",
	"emitParticle"
].map((e) => ({ [e]: Si.linkMethod(e) })));
function Ei(e) {
	if (e.canvas) {
		let n = e.canvas.width, r = e.canvas.height;
		n === 300 && r === 150 && (n = r = 0);
		let i = window.devicePixelRatio;
		n /= i, r /= i, [e.canvas, e.shadowCanvas].forEach((a) => {
			a.style.width = `${e.width}px`, a.style.height = `${e.height}px`, a.width = e.width * i, a.height = e.height * i, !n && !r && a.getContext("2d").scale(i, i);
		});
		let a = J(e.canvas).k;
		e.zoom.translateBy(e.zoom.__baseElem, (e.width - n) / 2 / a, (e.height - r) / 2 / a), e.needsRedraw = !0;
	}
}
function Di(e) {
	let n = window.devicePixelRatio;
	e.setTransform(n, 0, 0, n, 0, 0);
}
function Oi(e, n, r) {
	e.save(), Di(e), e.clearRect(0, 0, n, r), e.restore();
}
var ki = ce({
	props: {
		width: {
			default: window.innerWidth,
			onChange: (e, n) => Ei(n),
			triggerUpdate: !1
		},
		height: {
			default: window.innerHeight,
			onChange: (e, n) => Ei(n),
			triggerUpdate: !1
		},
		graphData: {
			default: {
				nodes: [],
				links: []
			},
			onChange: (e, n) => {
				[e.nodes, e.links].every((e) => (e || []).every((e) => !e.hasOwnProperty("__indexColor"))) && n.colorTracker.reset(), [{
					type: "Node",
					objs: e.nodes
				}, {
					type: "Link",
					objs: e.links
				}].forEach(r), n.forceGraph.graphData(e), n.shadowGraph.graphData(e);
				function r({ type: e, objs: r }) {
					r.filter((e) => {
						if (!e.hasOwnProperty("__indexColor")) return !0;
						let r = n.colorTracker.lookup(e.__indexColor);
						return !r || !r.hasOwnProperty("d") || r.d !== e;
					}).forEach((r) => {
						r.__indexColor = n.colorTracker.register({
							type: e,
							d: r
						});
					});
				}
			},
			triggerUpdate: !1
		},
		backgroundColor: {
			onChange(e, n) {
				n.canvas && e && (n.canvas.style.background = e);
			},
			triggerUpdate: !1
		},
		nodeLabel: {
			default: "name",
			triggerUpdate: !1
		},
		nodePointerAreaPaint: {
			onChange(e, n) {
				n.shadowGraph.nodeCanvasObject(e ? (n, r, i) => e(n, n.__indexColor, r, i) : null), n.flushShadowCanvas && n.flushShadowCanvas();
			},
			triggerUpdate: !1
		},
		linkPointerAreaPaint: {
			onChange(e, n) {
				n.shadowGraph.linkCanvasObject(e ? (n, r, i) => e(n, n.__indexColor, r, i) : null), n.flushShadowCanvas && n.flushShadowCanvas();
			},
			triggerUpdate: !1
		},
		linkLabel: {
			default: "name",
			triggerUpdate: !1
		},
		linkHoverPrecision: {
			default: 4,
			triggerUpdate: !1
		},
		minZoom: {
			default: .01,
			onChange(e, n) {
				n.zoom.scaleExtent([e, n.zoom.scaleExtent()[1]]);
			},
			triggerUpdate: !1
		},
		maxZoom: {
			default: 1e3,
			onChange(e, n) {
				n.zoom.scaleExtent([n.zoom.scaleExtent()[0], e]);
			},
			triggerUpdate: !1
		},
		enableNodeDrag: {
			default: !0,
			triggerUpdate: !1
		},
		enableZoomInteraction: {
			default: !0,
			triggerUpdate: !1
		},
		enablePanInteraction: {
			default: !0,
			triggerUpdate: !1
		},
		enableZoomPanInteraction: {
			default: !0,
			triggerUpdate: !1
		},
		enablePointerInteraction: {
			default: !0,
			onChange(e, n) {
				n.hoverObj = null;
			},
			triggerUpdate: !1
		},
		autoPauseRedraw: {
			default: !0,
			triggerUpdate: !1
		},
		onNodeDrag: {
			default: () => {},
			triggerUpdate: !1
		},
		onNodeDragEnd: {
			default: () => {},
			triggerUpdate: !1
		},
		onNodeClick: { triggerUpdate: !1 },
		onNodeRightClick: { triggerUpdate: !1 },
		onNodeHover: { triggerUpdate: !1 },
		onLinkClick: { triggerUpdate: !1 },
		onLinkRightClick: { triggerUpdate: !1 },
		onLinkHover: { triggerUpdate: !1 },
		onBackgroundClick: { triggerUpdate: !1 },
		onBackgroundRightClick: { triggerUpdate: !1 },
		showPointerCursor: {
			default: !0,
			triggerUpdate: !1
		},
		onZoom: { triggerUpdate: !1 },
		onZoomEnd: { triggerUpdate: !1 },
		onRenderFramePre: { triggerUpdate: !1 },
		onRenderFramePost: { triggerUpdate: !1 },
		...wi
	},
	aliases: { stopAnimation: "pauseAnimation" },
	methods: {
		graph2ScreenCoords: function(e, n, r) {
			let i = J(e.canvas);
			return {
				x: n * i.k + i.x,
				y: r * i.k + i.y
			};
		},
		screen2GraphCoords: function(e, n, r) {
			let i = J(e.canvas);
			return {
				x: (n - i.x) / i.k,
				y: (r - i.y) / i.k
			};
		},
		centerAt: function(e, n, r, i) {
			if (!e.canvas) return null;
			if (n !== void 0 || r !== void 0) {
				let s = Object.assign({}, n === void 0 ? {} : { x: n }, r === void 0 ? {} : { y: r });
				return i ? e.tweenGroup.add(new j(a()).to(s, i).easing(se.Quadratic.Out).onUpdate(o).onComplete(function() {
					e.tweenGroup.remove(this);
				}).start()) : o(s), this;
			}
			return a();
			function a() {
				let n = J(e.canvas);
				return {
					x: (e.width / 2 - n.x) / n.k,
					y: (e.height / 2 - n.y) / n.k
				};
			}
			function o({ x: n, y: r }) {
				e.zoom.translateTo(e.zoom.__baseElem, n === void 0 ? a().x : n, r === void 0 ? a().y : r), e.needsRedraw = !0;
			}
		},
		zoom: function(e, n, r) {
			return e.canvas ? n === void 0 ? i() : (r ? e.tweenGroup.add(new j({ k: i() }).to({ k: n }, r).easing(se.Quadratic.Out).onUpdate(({ k: e }) => a(e)).onComplete(function() {
				e.tweenGroup.remove(this);
			}).start()) : a(n), this) : null;
			function i() {
				return J(e.canvas).k;
			}
			function a(n) {
				e.zoom.scaleTo(e.zoom.__baseElem, n), e.needsRedraw = !0;
			}
		},
		zoomToFit: function(e, n = 0, r = 10, ...i) {
			let a = this.getGraphBbox(...i);
			if (a) {
				let i = {
					x: (a.x[0] + a.x[1]) / 2,
					y: (a.y[0] + a.y[1]) / 2
				}, o = Math.max(1e-12, Math.min(0xe8d4a51000, (e.width - r * 2) / (a.x[1] - a.x[0]), (e.height - r * 2) / (a.y[1] - a.y[0])));
				this.centerAt(i.x, i.y, n), this.zoom(o, n);
			}
			return this;
		},
		getGraphBbox: function(e, n = () => !0) {
			let r = k(e.nodeVal), i = (n) => Math.sqrt(Math.max(0, r(n) || 1)) * e.nodeRelSize, a = e.graphData.nodes.filter(n).map((e) => ({
				x: e.x,
				y: e.y,
				r: i(e)
			}));
			return a.length ? {
				x: [b(a, (e) => e.x - e.r), be(a, (e) => e.x + e.r)],
				y: [b(a, (e) => e.y - e.r), be(a, (e) => e.y + e.r)]
			} : null;
		},
		pauseAnimation: function(e) {
			return e.animationFrameRequestId &&= (cancelAnimationFrame(e.animationFrameRequestId), null), this;
		},
		resumeAnimation: function(e) {
			return e.animationFrameRequestId || this._animationCycle(), this;
		},
		_destructor: function() {
			this.pauseAnimation(), this.graphData({
				nodes: [],
				links: []
			});
		},
		...Ti
	},
	stateInit: () => ({
		lastSetZoom: 1,
		zoom: tr(),
		forceGraph: new _i(),
		shadowGraph: new _i().cooldownTicks(0).nodeColor("__indexColor").linkColor("__indexColor").isShadow(!0),
		colorTracker: new Er(),
		tweenGroup: new te()
	}),
	init: function(e, n) {
		e.innerHTML = "";
		let r = document.createElement("div");
		r.classList.add("force-graph-container"), r.style.position = "relative", e.appendChild(r), n.canvas = document.createElement("canvas"), n.backgroundColor && (n.canvas.style.background = n.backgroundColor), r.appendChild(n.canvas), n.shadowCanvas = document.createElement("canvas");
		let a = n.canvas.getContext("2d"), o = n.shadowCanvas.getContext("2d", { willReadFrequently: !0 }), s = {
			x: -0xe8d4a51000,
			y: -0xe8d4a51000
		}, c = () => {
			let e = null, r = window.devicePixelRatio, i = s.x >= 0 && s.y >= 0 ? o.getImageData(s.x * r, s.y * r, 1, 1) : null;
			return i && (e = n.colorTracker.lookup(i.data)), e;
		};
		y(n.canvas).call(mt().subject(() => {
			if (!n.enableNodeDrag) return null;
			let e = c();
			return e && e.type === "Node" ? e.d : null;
		}).on("start", (e) => {
			let r = e.subject;
			r.__initialDragPos = {
				x: r.x,
				y: r.y,
				fx: r.fx,
				fy: r.fy
			}, e.active || (r.fx = r.x, r.fy = r.y), n.canvas.classList.add("grabbable");
		}).on("drag", (e) => {
			let r = e.subject, a = r.__initialDragPos, o = e, s = J(n.canvas).k, c = {
				x: a.x + (o.x - a.x) / s - r.x,
				y: a.y + (o.y - a.y) / s - r.y
			};
			["x", "y"].forEach((e) => r[`f${e}`] = r[e] = a[e] + (o[e] - a[e]) / s), !r.__dragged && xi >= Math.sqrt(i(["x", "y"].map((n) => (e[n] - a[n]) ** 2))) || (n.forceGraph.d3AlphaTarget(.3).resetCountdown(), n.isPointerDragging = !0, r.__dragged = !0, n.onNodeDrag(r, c));
		}).on("end", (e) => {
			let r = e.subject, i = r.__initialDragPos, a = {
				x: r.x - i.x,
				y: r.y - i.y
			};
			i.fx === void 0 && (r.fx = void 0), i.fy === void 0 && (r.fy = void 0), delete r.__initialDragPos, n.forceGraph.d3AlphaTarget() && n.forceGraph.d3AlphaTarget(0).resetCountdown(), n.canvas.classList.remove("grabbable"), n.isPointerDragging = !1, r.__dragged && (delete r.__dragged, n.onNodeDragEnd(r, a));
		})), n.zoom(n.zoom.__baseElem = y(n.canvas)), n.zoom.__baseElem.on("dblclick.zoom", null), n.zoom.filter((e) => !e.button && n.enableZoomPanInteraction && (e.type !== "wheel" || k(n.enableZoomInteraction)(e)) && (e.type === "wheel" || k(n.enablePanInteraction)(e))).on("zoom", (e) => {
			let r = e.transform;
			[a, o].forEach((e) => {
				Di(e), e.translate(r.x, r.y), e.scale(r.k, r.k);
			}), n.isPointerDragging = !0, n.onZoom && n.onZoom({
				...r,
				...this.centerAt()
			}), n.needsRedraw = !0;
		}).on("end", (e) => {
			n.isPointerDragging = !1, n.onZoomEnd && n.onZoomEnd({
				...e.transform,
				...this.centerAt()
			});
		}), Ei(n), n.forceGraph.onNeedsRedraw(() => n.needsRedraw = !0).onFinishUpdate(() => {
			J(n.canvas).k === n.lastSetZoom && n.graphData.nodes.length && (n.zoom.scaleTo(n.zoom.__baseElem, n.lastSetZoom = bi / Math.cbrt(n.graphData.nodes.length)), n.needsRedraw = !0);
		}), n.tooltip = new oe(r), ["pointermove", "pointerdown"].forEach((e) => r.addEventListener(e, (i) => {
			e === "pointerdown" && (n.isPointerPressed = !0, n.pointerDownEvent = i), !n.isPointerDragging && i.type === "pointermove" && n.onBackgroundClick && (i.pressure > 0 || n.isPointerPressed) && (i.pointerType === "mouse" || i.movementX === void 0 || [i.movementX, i.movementY].some((e) => Math.abs(e) > 1)) && (n.isPointerDragging = !0);
			let a = o(r);
			s.x = i.pageX - a.left, s.y = i.pageY - a.top;
			function o(e) {
				let n = e.getBoundingClientRect(), r = window.pageXOffset || document.documentElement.scrollLeft, i = window.pageYOffset || document.documentElement.scrollTop;
				return {
					top: n.top + i,
					left: n.left + r
				};
			}
		}, { passive: !0 })), r.addEventListener("pointerup", (e) => {
			if (!n.isPointerPressed) return;
			if (n.isPointerPressed = !1, n.isPointerDragging) {
				n.isPointerDragging = !1;
				return;
			}
			let r = [e, n.pointerDownEvent];
			requestAnimationFrame(() => {
				if (e.button === 0) {
					if (n.hoverObj) {
						let e = n[`on${n.hoverObj.type}Click`];
						e && e(n.hoverObj.d, ...r);
					} else n.onBackgroundClick && n.onBackgroundClick(...r);
				}
				if (e.button === 2) {
					if (n.hoverObj) {
						let e = n[`on${n.hoverObj.type}RightClick`];
						e && e(n.hoverObj.d, ...r);
					} else n.onBackgroundRightClick && n.onBackgroundRightClick(...r);
				}
			});
		}, { passive: !0 }), r.addEventListener("contextmenu", (e) => !n.onBackgroundRightClick && !n.onNodeRightClick && !n.onLinkRightClick || (e.preventDefault(), !1)), n.forceGraph(a), n.shadowGraph(o);
		let l = rr(() => {
			Oi(o, n.width, n.height), n.shadowGraph.linkWidth((e) => k(n.linkWidth)(e) + n.linkHoverPrecision);
			let e = J(n.canvas);
			n.shadowGraph.globalScale(e.k).tickFrame();
		}, yi);
		n.flushShadowCanvas = l.flush, (this._animationCycle = function e() {
			let r = !n.autoPauseRedraw || !!n.needsRedraw || n.forceGraph.isEngineRunning() || n.graphData.links.some((e) => e.__photons && e.__photons.length);
			if (n.needsRedraw = !1, n.enablePointerInteraction) {
				let e = n.isPointerDragging ? null : c();
				if (e !== n.hoverObj) {
					let r = n.hoverObj, i = r ? r.type : null, a = e ? e.type : null;
					if (i && i !== a) {
						let e = n[`on${i}Hover`];
						e && e(null, r.d);
					}
					if (a) {
						let o = n[`on${a}Hover`];
						o && o(e.d, i === a ? r.d : null);
					}
					n.tooltip.content(e && k(n[`${e.type.toLowerCase()}Label`])(e.d) || null), n.canvas.classList[(e && n[`on${a}Click`] || !e && n.onBackgroundClick) && k(n.showPointerCursor)(e?.d) ? "add" : "remove"]("clickable"), n.hoverObj = e;
				}
				r && l();
			}
			if (r) {
				Oi(a, n.width, n.height);
				let e = J(n.canvas).k;
				n.onRenderFramePre && n.onRenderFramePre(a, e), n.forceGraph.globalScale(e).tickFrame(), n.onRenderFramePost && n.onRenderFramePost(a, e);
			}
			n.tweenGroup.update(), n.animationFrameRequestId = requestAnimationFrame(e);
		})();
	},
	update: function(e) {}
});
// node_modules/d3-force/dist/d3-force.mjs
function Ai(e) {
	return function() {
		return e;
	};
}
function ji(e) {
	return (e() - .5) * 1e-6;
}
function Mi(e) {
	return e.x + e.vx;
}
function Ni(e) {
	return e.y + e.vy;
}
function Pi(e) {
	var n, r, i, a = 1, o = 1;
	typeof e != "function" && (e = Ai(e == null ? 1 : +e));
	function s() {
		for (var e, s = n.length, l, u, d, f, p, m, h = 0; h < o; ++h) for (l = ye(n, Mi, Ni).visitAfter(c), e = 0; e < s; ++e) u = n[e], p = r[u.index], m = p * p, d = u.x + u.vx, f = u.y + u.vy, l.visit(g);
		function g(e, n, r, o, s) {
			var c = e.data, l = e.r, h = p + l;
			if (c) {
				if (c.index > u.index) {
					var g = d - c.x - c.vx, _ = f - c.y - c.vy, v = g * g + _ * _;
					v < h * h && (g === 0 && (g = ji(i), v += g * g), _ === 0 && (_ = ji(i), v += _ * _), v = (h - (v = Math.sqrt(v))) / v * a, u.vx += (g *= v) * (h = (l *= l) / (m + l)), u.vy += (_ *= v) * h, c.vx -= g * (h = 1 - h), c.vy -= _ * h);
				}
			} else return n > d + h || o < d - h || r > f + h || s < f - h;
		}
	}
	function c(e) {
		if (e.data) return e.r = r[e.data.index];
		for (var n = e.r = 0; n < 4; ++n) e[n] && e[n].r > e.r && (e.r = e[n].r);
	}
	function l() {
		if (n) {
			var i, a = n.length, o;
			for (r = Array(a), i = 0; i < a; ++i) o = n[i], r[o.index] = +e(o, i, n);
		}
	}
	return s.initialize = function(e, r) {
		n = e, i = r, l();
	}, s.iterations = function(e) {
		return arguments.length ? (o = +e, s) : o;
	}, s.strength = function(e) {
		return arguments.length ? (a = +e, s) : a;
	}, s.radius = function(n) {
		return arguments.length ? (e = typeof n == "function" ? n : Ai(+n), l(), s) : e;
	}, s;
}
Math.PI * (3 - Math.sqrt(5));
// src/Graph2D.tsx
var Fi = .12;
function Ii(e, n, r, i, a) {
	if (e.beginPath(), n === "database") {
		let n = a * 1.7, o = a * 1.9, s = a * .35;
		e.ellipse(r, i - o / 2 + s, n / 2, s, 0, Math.PI, 0), e.lineTo(r + n / 2, i + o / 2 - s), e.ellipse(r, i + o / 2 - s, n / 2, s, 0, 0, Math.PI), e.closePath();
	} else if (n === "queue" || n === "topic" || n === "bus") {
		let n = a * 1.3;
		e.moveTo(r, i - n), e.lineTo(r + n, i), e.lineTo(r, i + n), e.lineTo(r - n, i), e.closePath();
	} else if (n === "ui" || n === "client" || n === "frontend") {
		let n = a * 1.6;
		e.roundRect(r - n / 2, i - n / 2, n, n, a * .35);
	} else e.arc(r, i, a, 0, 2 * Math.PI);
}
function Li(e, n, r, i, a, o, s) {
	e.font = `600 ${a}px system-ui, -apple-system, Segoe UI, sans-serif`;
	let c = e.measureText(n).width, l = a * .4, u = a * 1.35;
	e.fillStyle = s, e.beginPath(), e.roundRect(r - c / 2 - l, i, c + l * 2, u, u / 2), e.fill(), e.fillStyle = o, e.textAlign = "center", e.textBaseline = "middle", e.fillText(n, r, i + u / 2);
}
function Ri(e) {
	let n = I(null), r = I(null), i = I(e);
	i.current = e;
	let a = I(!1);
	return P(() => {
		let e = n.current, o = new ki(e);
		o.autoPauseRedraw(!1).nodeId("id").nodeVal("val").nodeRelSize(4).nodeLabel((e) => E(e)).linkLabel((e) => ee(e, i.current.label)).linkCurvature("curvature").linkDirectionalArrowRelPos(1).linkDirectionalParticleSpeed(.006).warmupTicks(60).cooldownTime(5e3).onNodeClick((e) => i.current.onSelectNode(e.id)).onLinkClick((e) => i.current.onSelectLink(e.id)).onBackgroundClick(() => i.current.onSelectNode(null)).onNodeHover((n) => {
			e.style.cursor = n ? "pointer" : "", i.current.onHoverNode(n?.id ?? null);
		}).onNodeDragEnd((e) => {
			e.fx = e.x, e.fy = e.y;
		}).onEngineStop(() => {
			a.current || (a.current = !0, o.zoomToFit(500, i.current.view.kind === "flow" ? 110 : 60));
		}), o.nodeCanvasObjectMode(() => "replace").nodeCanvasObject((e, n, r) => {
			let { hiNodes: a, selectedId: o, nodeColor: s, showLabels: c, theme: l } = i.current, u = e.x ?? 0, d = e.y ?? 0, f = ge(e), p = !a || a.has(e.id), m = s(e);
			n.save(), n.globalAlpha = p ? 1 : Fi, e.id === o && (n.beginPath(), n.arc(u, d, f * 1.9, 0, 2 * Math.PI), n.fillStyle = A(m, .25), n.fill()), Ii(n, e.kind, u, d, f);
			let h = e.kind === "external";
			n.fillStyle = h ? A(m, l.dark ? .25 : .18) : m, n.fill(), n.lineWidth = Math.max(1.5 / r, .6), n.strokeStyle = h ? m : l.dark ? "rgba(255,255,255,0.85)" : "rgba(255,255,255,0.95)", h && n.setLineDash([3 / r, 2 / r]), n.stroke(), n.setLineDash([]), c && (r > .8 || e.val > 5 || i.current.view.kind === "flow" || a && a.has(e.id)) && Li(n, e.label, u, d + f * 1.35 + 1, Math.max(11 / r, 2), l.fg, A(l.dark ? "#0b1020" : "#ffffff", .8)), n.restore();
		}), o.nodePointerAreaPaint((e, n, r) => {
			r.fillStyle = n, r.beginPath(), r.arc(e.x ?? 0, e.y ?? 0, ge(e) * 1.3, 0, 2 * Math.PI), r.fill();
		}), o.onRenderFramePre((e, n) => {
			let { view: r, theme: a } = i.current;
			if (r.kind === "flow") return;
			let o = /* @__PURE__ */ new Map();
			for (let e of r.nodes) e.group && o.set(e.group, [...o.get(e.group) ?? [], e]);
			if (!(o.size < 2)) for (let [r, s] of o) {
				let o = i.current.nodeColor(s[0]), c = he(s.map((e) => [e.x ?? 0, e.y ?? 0]));
				e.save(), e.globalAlpha = a.dark ? .14 : .1, e.fillStyle = o, e.strokeStyle = o, e.lineWidth = 52, e.lineJoin = "round", e.lineCap = "round", e.beginPath(), e.moveTo(c[0][0], c[0][1]);
				for (let [n, r] of c.length > 1 ? c.slice(1) : c) e.lineTo(n, r);
				e.closePath(), e.fill(), e.stroke(), e.restore();
				let l = Math.min(...s.map((e) => (e.y ?? 0) - ge(e))), u = s.reduce((e, n) => e + (n.x ?? 0), 0) / s.length;
				e.font = `800 ${Math.max(12 / n, 3)}px system-ui, -apple-system, Segoe UI, sans-serif`, e.fillStyle = o, e.textAlign = "center", e.textBaseline = "bottom", e.fillText(r.toUpperCase(), u, l - 26 + 6);
			}
		}), o.linkColor((e) => {
			let { hiLinks: n, linkColor: r } = i.current;
			return A(r(e), n ? n.has(e.id) ? 1 : .07 : e.step ? .9 : .55);
		}).linkWidth((e) => fe(e) * (e.id === i.current.activeLinkId ? 1.7 : i.current.hiLinks?.has(e.id) && !e.step ? 1.6 : 1)).linkLineDash((e) => e.live ? null : [4, 3]).linkDirectionalArrowLength((e) => e.step ? 8 : 3.5 + fe(e)).linkDirectionalParticleWidth((e) => fe(e) + 1.5).linkDirectionalParticleColor((e) => i.current.linkColor(e)), o.linkCanvasObjectMode((e) => e.step ? "after" : void 0).linkCanvasObject((e, n, r) => {
			let { hiLinks: a, activeLinkId: o, linkColor: s, showLabels: c, theme: l } = i.current, u = ve(e);
			if (!u) return;
			let d = e.id === o, f = 1 / Math.max(r, .45), p = (d ? 13 : 10) * f;
			n.save(), n.globalAlpha = !a || a.has(e.id) ? 1 : .12, n.beginPath(), n.arc(u.x, u.y, p, 0, 2 * Math.PI), n.fillStyle = s(e), n.fill(), n.lineWidth = 2 * f, n.strokeStyle = l.bg, n.stroke(), n.fillStyle = "#ffffff", n.font = `700 ${(d ? 13 : 11) * f}px system-ui, -apple-system, Segoe UI, sans-serif`, n.textAlign = "center", n.textBaseline = "middle", n.fillText(String(e.step), u.x, u.y + .5 * f);
			let m = e.edges[0]?.label;
			c && m && (d || !o && i.current.view.links.length <= 7) && Li(n, m, u.x, u.y + p + 2 * f, 11 * f, l.fg, A(l.dark ? "#0b1020" : "#ffffff", .92)), n.restore();
		}), o.d3Force("charge")?.strength(-180);
		let s = (e) => {
			let n = e.source, r = e.target;
			return !!n.group && n.group === r.group;
		};
		o.d3Force("link")?.distance((e) => s(e) ? 55 : 130).strength((e) => s(e) ? .7 : .08), o.d3Force("collide", Pi((e) => ge(e) + 18)), o.d3Force("cluster", f(.22, () => i.current.view, 2));
		let c = new ResizeObserver(() => o.width(e.clientWidth).height(e.clientHeight));
		return c.observe(e), r.current = o, () => {
			c.disconnect(), o._destructor(), e.replaceChildren(), r.current = null;
		};
	}, []), P(() => {
		a.current = !1, r.current?.graphData({
			nodes: e.view.nodes,
			links: e.view.links
		});
		let n = e.view.kind === "flow" ? 110 : 60, i = setTimeout(() => r.current?.zoomToFit(300, n), 150), o = setTimeout(() => r.current?.zoomToFit(500, n), 1200);
		return () => {
			clearTimeout(i), clearTimeout(o);
		};
	}, [e.view]), P(() => {
		r.current?.linkDirectionalParticles((e) => i.current.animate && e.live && (!i.current.activeLinkId || e.id === i.current.activeLinkId) ? 2 : 0);
	}, [
		e.animate,
		e.view,
		e.activeLinkId
	]), P(() => {
		r.current?.backgroundColor(e.theme.bg);
	}, [e.theme]), P(() => {
		let n = e.focus?.id;
		if (!n) return;
		let i = /* @__PURE__ */ new Set([n, ...e.view.neighbors.get(n) ?? []]);
		r.current?.zoomToFit(600, 80, (e) => i.has(e.id));
	}, [e.focus]), P(() => {
		e.fitSeq && r.current?.zoomToFit(500, e.view.kind === "flow" ? 110 : 60);
	}, [e.fitSeq]), /* @__PURE__ */ B("div", {
		ref: n,
		className: "smap-canvas"
	});
}
// src/SequenceView.tsx
var zi = 70, Bi = 78, Vi = 34, Hi = 104, Ui = .8, Wi = (e, n) => e.length > n ? `${e.slice(0, Math.max(1, n - 1))}…` : e;
function Gi(e) {
	let { map: n, flow: r, activeStep: i, colors: a, theme: o, animate: s, onPick: c } = e, l = I(null), [u, d] = L(900);
	P(() => {
		let e = l.current, n = new ResizeObserver(() => d(e.clientWidth));
		return n.observe(e), d(e.clientWidth), () => n.disconnect();
	}, []);
	let f = F(() => new Map(n.nodes.map((e) => [e.id, e])), [n]), p = F(() => {
		let e = [];
		for (let n of r.steps) for (let r of [n.from, n.to]) e.includes(r) || e.push(r);
		return e;
	}, [r]), m = Math.max(Hi, Math.min(300, Math.floor((u - 48) / p.length))), h = m * p.length + 48, g = h > u ? Math.max(u / h, Ui) : 1, _ = Math.max(u / g, h), v = (_ - m * p.length) / 2, y = new Map(p.map((e, n) => [e, v + m * (n + .5)])), b = Vi + r.steps.length * Bi + 24, x = new Set(i === null ? p : r.steps.slice(0, i + 1).flatMap((e) => [e.from, e.to]));
	P(() => {
		if (i === null || !l.current) return;
		let e = (104 + i * Bi) * g, n = l.current;
		(e < n.scrollTop + zi + 40 || e > n.scrollTop + n.clientHeight - 60) && n.scrollTo?.({
			top: Math.max(0, e - n.clientHeight / 2),
			behavior: "smooth"
		});
	}, [i, g]);
	let S = Math.min(m - 14, 170), C = S < 120 ? 11.5 : 13, w = S >= 140;
	return /* @__PURE__ */ V("div", {
		ref: l,
		className: "smap-seq",
		children: [/* @__PURE__ */ B("svg", {
			width: _ * g,
			height: zi * g,
			viewBox: `0 0 ${_} ${zi}`,
			className: "smap-seq-head",
			role: "img",
			"aria-label": "Services in this flow",
			children: p.map((e) => {
				let n = f.get(e), r = y.get(e), i = a.get(n?.group ?? "") ?? "#94a3b8", s = x.has(e);
				return /* @__PURE__ */ V("g", {
					opacity: s ? 1 : .35,
					children: [
						/* @__PURE__ */ B("rect", {
							x: r - S / 2,
							y: 10,
							width: S,
							height: 48,
							rx: 10,
							fill: o.panel,
							stroke: i,
							strokeWidth: 2,
							strokeDasharray: n?.kind === "external" ? "5 3" : void 0
						}),
						/* @__PURE__ */ B("rect", {
							x: r - S / 2,
							y: 10,
							width: 6,
							height: 48,
							rx: 3,
							fill: i
						}),
						/* @__PURE__ */ B("text", {
							x: r + 3,
							y: 31,
							textAnchor: "middle",
							fontSize: C,
							fontWeight: 700,
							fill: o.fg,
							children: Wi(n?.label ?? e, Math.floor((S - 10) / (C * .53)))
						}),
						/* @__PURE__ */ B("text", {
							x: r + 3,
							y: 47,
							textAnchor: "middle",
							fontSize: 10.5,
							fill: o.muted,
							children: Wi((w ? [n?.kind, n?.group] : [n?.group || n?.kind]).filter(Boolean).join(" · "), Math.floor((S - 12) / 6.2))
						}),
						/* @__PURE__ */ B("title", { children: n?.description ?? e })
					]
				}, e);
			})
		}), /* @__PURE__ */ V("svg", {
			width: _ * g,
			height: b * g,
			viewBox: `0 0 ${_} ${b}`,
			role: "img",
			"aria-label": "Steps of the flow, in order, top to bottom",
			children: [p.map((e) => /* @__PURE__ */ B("line", {
				x1: y.get(e),
				x2: y.get(e),
				y1: 0,
				y2: b,
				stroke: o.border,
				strokeWidth: 2,
				strokeDasharray: "5 5",
				opacity: x.has(e) ? 1 : .4
			}, e)), r.steps.map((e, n) => {
				let r = Vi + n * Bi + Bi / 2 - 8, a = y.get(e.from), l = y.get(e.to), u = e.from === e.to, d = D(e.type), p = i === n, m = i !== null && n > i, h = l >= a ? 1 : -1, g = p ? 3.2 : 2.2, v = e.status === "live" ? void 0 : "6 4", b = (a + l) / 2;
				return /* @__PURE__ */ V("g", {
					opacity: m ? .25 : 1,
					style: { cursor: "pointer" },
					onClick: () => c(n),
					children: [
						p && /* @__PURE__ */ B("rect", {
							x: 0,
							y: r - Bi / 2 + 8,
							width: _,
							height: Bi,
							fill: A(o.accent, .1)
						}),
						u ? /* @__PURE__ */ V(z, { children: [/* @__PURE__ */ B("path", {
							d: `M${a},${r - 10} h44 v30 h-44`,
							fill: "none",
							stroke: d,
							strokeWidth: g,
							strokeDasharray: v
						}), /* @__PURE__ */ B("path", {
							d: `M${a},${r + 20} l10,-5 v10 z`,
							fill: d
						})] }) : /* @__PURE__ */ V(z, { children: [/* @__PURE__ */ B("line", {
							x1: a,
							y1: r,
							x2: l - h * 8,
							y2: r,
							stroke: d,
							strokeWidth: g,
							strokeDasharray: v
						}), /* @__PURE__ */ B("path", {
							d: `M${l},${r} l${-h * 11},-6 v12 z`,
							fill: d
						})] }),
						/* @__PURE__ */ V("g", {
							transform: `translate(${a + h * (u ? 0 : 18) + (u ? -18 : 0)},${u ? r - 10 : r})`,
							children: [/* @__PURE__ */ B("circle", {
								r: p ? 13 : 11,
								fill: d,
								stroke: o.bg,
								strokeWidth: 2
							}), /* @__PURE__ */ B("text", {
								textAnchor: "middle",
								dy: "0.36em",
								fontSize: p ? 13 : 11.5,
								fontWeight: 700,
								fill: "#fff",
								children: n + 1
							})]
						}),
						/* @__PURE__ */ B("text", {
							x: u ? a + 56 : b,
							y: u ? r + 8 : r - 9,
							textAnchor: u ? "start" : "middle",
							fontSize: 12.5,
							fontWeight: p ? 800 : 600,
							fill: o.fg,
							stroke: p ? A(o.accent, 0) : o.bg,
							strokeWidth: 4,
							paintOrder: "stroke",
							children: Wi(e.label ?? e.type, 32)
						}),
						!u && /* @__PURE__ */ V("text", {
							x: b,
							y: r + 17,
							textAnchor: "middle",
							fontSize: 10.5,
							fill: o.muted,
							stroke: o.bg,
							strokeWidth: 3,
							paintOrder: "stroke",
							children: [e.type, e.status === "live" ? "" : ` · ${e.status}`]
						}),
						p && s && e.status === "live" && !u && /* @__PURE__ */ B("circle", {
							r: 4.5,
							fill: d,
							children: /* @__PURE__ */ B("animateMotion", {
								dur: "1.3s",
								repeatCount: "indefinite",
								path: `M${a},${r} L${l},${r}`
							})
						}),
						/* @__PURE__ */ B("rect", {
							x: Math.min(a, l) - 20,
							y: r - 30,
							width: Math.abs(l - a) + 40 + (u ? 90 : 0),
							height: 54,
							fill: "transparent"
						}),
						/* @__PURE__ */ B("title", { children: [
							`${n + 1}. ${f.get(e.from)?.label ?? e.from} → ${f.get(e.to)?.label ?? e.to}`,
							e.label,
							e.description
						].filter(Boolean).join("\n") })
					]
				}, n);
			})]
		})]
	});
}
// src/StartScreen.tsx
var Ki = 4e5, qi = (e, n) => `${e} ${n}${e === 1 ? "" : "s"}`;
function Ji({ onOpenText: n }) {
	let [r, i] = L(""), [a, o] = L(null), s = F(() => r.trim() && r.length <= Ki ? e(r, "Pasted map") : null, [r]), c = () => o(n(r, "Pasted map")), l = s && "error" in s ? s.error : a, u = s && "map" in s ? s.map : null;
	return /* @__PURE__ */ V("div", {
		className: "smap-card",
		children: [
			/* @__PURE__ */ B("h3", { children: "Or paste JSON" }),
			/* @__PURE__ */ B("textarea", {
				value: r,
				onChange: (e) => {
					i(e.target.value), o(null);
				},
				onKeyDown: (e) => {
					e.key === "Enter" && (e.ctrlKey || e.metaKey) && r.trim() && c();
				},
				placeholder: "{ \"nodes\": [ ... ], \"edges\": [ ... ] }",
				rows: 6,
				spellCheck: !1,
				"aria-label": "Paste service map JSON"
			}),
			/* @__PURE__ */ V("div", {
				className: "smap-row-actions",
				children: [/* @__PURE__ */ B("button", {
					className: "smap-btn primary",
					onClick: c,
					disabled: !r.trim() || !!s && "error" in s,
					children: "Open"
				}), u && /* @__PURE__ */ V("span", {
					className: "smap-ok",
					children: [
						"Looks good: ",
						qi(u.nodes.length, "node"),
						", ",
						qi(u.edges.length, "edge"),
						u.flows.length ? `, ${qi(u.flows.length, "flow")}` : ""
					]
				})]
			}),
			l && /* @__PURE__ */ B("div", {
				className: "smap-err",
				role: "alert",
				children: l
			}),
			u && u.warnings.length > 0 && /* @__PURE__ */ V("div", {
				className: "smap-warn",
				children: [u.warnings.slice(0, 4).map((e) => /* @__PURE__ */ B("div", { children: e }, e)), u.warnings.length > 4 && /* @__PURE__ */ V("div", { children: [
					"+",
					u.warnings.length - 4,
					" more"
				] })]
			})
		]
	});
}
function Yi(e) {
	let { error: n, onPick: r, onOpenText: i, accent: a } = e;
	return /* @__PURE__ */ V("div", {
		className: "smap-start",
		children: [
			/* @__PURE__ */ V("div", {
				className: "smap-drop",
				children: [
					/* @__PURE__ */ B(Fe, {
						size: 40,
						color: a
					}),
					/* @__PURE__ */ B("h2", { children: "Open a service map" }),
					/* @__PURE__ */ B("p", { children: "Drop a JSON file here, paste it with Ctrl/Cmd+V, or pick a file. The file stays in your browser; nothing is uploaded." }),
					/* @__PURE__ */ V("div", {
						className: "actions",
						children: [/* @__PURE__ */ V("button", {
							className: "smap-btn primary",
							onClick: r,
							children: [/* @__PURE__ */ B(ze, { size: 14 }), " Open file"]
						}), /* @__PURE__ */ B("button", {
							className: "smap-btn",
							onClick: () => i(Qe(), "Example"),
							children: "Load example"
						})]
					}),
					n && /* @__PURE__ */ B("div", {
						className: "smap-err",
						role: "alert",
						children: n
					})
				]
			}),
			/* @__PURE__ */ B(Ji, { onOpenText: i }),
			/* @__PURE__ */ V("div", {
				className: "smap-card",
				children: [/* @__PURE__ */ B("h3", {
					className: "smap-card-title",
					children: "No file yet? Here is how to write one"
				}), /* @__PURE__ */ B(et, { onOpenText: i })]
			})
		]
	});
}
// src/styles.ts
var Xi = (e) => `
.smap { --bg:${e.bg}; --fg:${e.fg}; --muted:${e.muted}; --panel:${e.panel}; --border:${e.border}; --accent:${e.accent};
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
`, Zi = {
	dark: !1,
	bg: "#f8fafc",
	fg: "#0f172a",
	muted: "#64748b",
	panel: "#ffffff",
	border: "#e2e8f0",
	accent: "#16a34a"
}, Qi = {
	dark: !0,
	bg: "#0b1020",
	fg: "#e2e8f0",
	muted: "#94a3b8",
	panel: "#111827",
	border: "#1f2937",
	accent: "#22c55e"
};
function $i() {
	let e = document.documentElement, n = (e.getAttribute("data-theme") ?? e.getAttribute("data-mode") ?? "").toLowerCase();
	return e.classList.contains("dark") || n.includes("dark") ? !0 : e.classList.contains("light") || n.includes("light") ? !1 : window.matchMedia?.("(prefers-color-scheme: dark)").matches ?? !1;
}
function ea() {
	let [e, n] = L($i);
	return P(() => {
		let e = () => n($i()), r = new MutationObserver(e);
		r.observe(document.documentElement, {
			attributes: !0,
			attributeFilter: [
				"class",
				"data-theme",
				"data-mode",
				"style"
			]
		});
		let i = window.matchMedia?.("(prefers-color-scheme: dark)");
		return i?.addEventListener("change", e), () => {
			r.disconnect(), i?.removeEventListener("change", e);
		};
	}, []), e ? Qi : Zi;
}
// src/App.tsx
var ta = Te(() => import("./chunks/Graph3D-BZ9iuKPF.mjs")), na = "kirocrew.service-map.last", ra = 4194304, ia = class extends Ce {
	state = { error: null };
	static getDerivedStateFromError(e) {
		return { error: e instanceof Error ? e.message : String(e) };
	}
	render() {
		return this.state.error ? /* @__PURE__ */ B("div", {
			className: "smap-empty",
			children: /* @__PURE__ */ V("div", {
				className: "smap-drop",
				children: [/* @__PURE__ */ B("h2", { children: "This view could not start" }), /* @__PURE__ */ V("p", { children: [this.state.error, ". 3D needs WebGL; the 2D view works without it."] })]
			})
		}) : this.props.children;
	}
};
function aa() {
	try {
		let e = localStorage.getItem(na);
		if (!e) return null;
		let { name: n, text: r } = JSON.parse(e);
		return v(JSON.parse(r), n);
	} catch {
		return localStorage.removeItem(na), null;
	}
}
function oa(e, n) {
	let r = new Set(e);
	return r.has(n) ? r.delete(n) : r.add(n), r;
}
function sa(e, n) {
	let r = /* @__PURE__ */ new Map();
	for (let i of e) r.set(n(i), (r.get(n(i)) ?? 0) + 1);
	return [...r.entries()].sort((e, n) => n[1] - e[1] || e[0].localeCompare(n[0]));
}
function ca() {
	let n = ea(), [r, i] = L(aa), [a, o] = L(null), [s, l] = L("2d"), [u, f] = L(/* @__PURE__ */ new Set()), [p, m] = L(/* @__PURE__ */ new Set()), [h, g] = L(/* @__PURE__ */ new Set()), [_, v] = L(""), [y, b] = L(null), [x, C] = L(null), [T, ee] = L(!0), [E, te] = L(!0), [ne, re] = L(null), [ie, ae] = L(0), [oe, se] = L(!1), [ce, le] = L(null), [O, ue] = L(null), [de, k] = L(!1), [fe, pe] = L(!1), me = I(null), he = I(null), ge = I(/* @__PURE__ */ new Map()), _e = I(/* @__PURE__ */ new Map()), ve = N((n, r) => {
		let a = e(n, r);
		if ("error" in a) return o(a.error), a.error;
		ge.current = /* @__PURE__ */ new Map(), _e.current = /* @__PURE__ */ new Map(), i(a.map), le(null), ue(null), k(!1), o(null), b(null), f(/* @__PURE__ */ new Set()), m(/* @__PURE__ */ new Set()), g(/* @__PURE__ */ new Set()), v(""), pe(!1);
		try {
			n.length <= ra && localStorage.setItem(na, JSON.stringify({
				name: r,
				text: n
			}));
		} catch {}
		return null;
	}, []), A = N(async (e) => {
		e.size > 20971520 ? o(`The file is ${(e.size / 1e6).toFixed(1)} MB; the limit is ${S / 1e6} MB.`) : ve(await e.text(), e.name.replace(/\.json$/i, ""));
	}, [ve]);
	P(() => {
		let e = (e) => {
			let n = e.target;
			if (n && (n.tagName === "INPUT" || n.tagName === "TEXTAREA" || n.isContentEditable)) return;
			let r = e.clipboardData?.getData("text") ?? "";
			r.trim().startsWith("{") && ve(r, "Pasted map");
		};
		return window.addEventListener("paste", e), () => window.removeEventListener("paste", e);
	}, [ve]);
	let ye = F(() => r ? d(r) : /* @__PURE__ */ new Map(), [r]), j = F(() => r?.flows.find((e) => e.id === ce) ?? null, [r, ce]), M = F(() => r ? j ? w(r, j, _e.current) : c(r, {
		hiddenTypes: u,
		hiddenStatuses: p,
		hiddenGroups: h
	}, ge.current) : null, [
		r,
		j,
		u,
		p,
		h
	]), be = F(() => {
		let e = new Map(r?.nodes.map((e) => [e.id, e.label]));
		return (n) => e.get(n) ?? n;
	}, [r]), xe = N((e) => ye.get(e.group) ?? "#94a3b8", [ye]), Se = N((e) => D(e.type), []), Ce = F(() => {
		let e = _.trim().toLowerCase();
		if (!e || !r) return [];
		let n = (n) => {
			let r = n.label.toLowerCase(), i = n.id.toLowerCase();
			return r.startsWith(e) || i.startsWith(e) ? 0 : r.includes(e) || i.includes(e) ? 1 : [
				n.group,
				n.description ?? "",
				...n.tags ?? []
			].some((n) => n.toLowerCase().includes(e)) ? 2 : 3;
		};
		return r.nodes.map((e) => [n(e), e]).filter(([e]) => e < 3).sort((e, n) => e[0] - n[0] || e[1].label.localeCompare(n[1].label)).map(([, e]) => e);
	}, [r, _]), { hiNodes: Te, hiLinks: Ee } = F(() => {
		if (!M) return {
			hiNodes: null,
			hiLinks: null
		};
		if (M.kind === "flow" && O !== null) {
			let e = M.links.filter((e) => (e.step ?? 0) <= O + 1);
			return {
				hiNodes: new Set(e.flatMap((e) => [e.from, e.to])),
				hiLinks: new Set(e.map((e) => e.id))
			};
		}
		let e = x ?? (y?.kind === "node" ? y.id : null);
		if (e) return {
			hiNodes: /* @__PURE__ */ new Set([e, ...M.neighbors.get(e) ?? []]),
			hiLinks: new Set(M.links.filter((n) => n.from === e || n.to === e).map((e) => e.id))
		};
		if (y?.kind === "link") {
			let e = M.links.find((e) => e.id === y.id);
			if (e) return {
				hiNodes: /* @__PURE__ */ new Set([e.from, e.to]),
				hiLinks: /* @__PURE__ */ new Set([e.id])
			};
		}
		if (Ce.length) {
			let e = new Set(Ce.map((e) => e.id));
			return {
				hiNodes: e,
				hiLinks: new Set(M.links.filter((n) => e.has(n.from) && e.has(n.to)).map((e) => e.id))
			};
		}
		return {
			hiNodes: null,
			hiLinks: null
		};
	}, [
		M,
		x,
		y,
		Ce,
		O
	]), De = N((e, n = !1) => {
		b(e ? {
			kind: "node",
			id: e
		} : null), e && n && re((n) => ({
			id: e,
			seq: (n?.seq ?? 0) + 1
		}));
	}, []), Oe = j ? j.steps.length - 1 : 0, ke = N((e) => {
		_e.current = /* @__PURE__ */ new Map(), le(e), ue(null), k(!1), b(null), C(null), v(""), l((n) => e && !ce && n === "2d" ? "seq" : !e && n === "seq" ? "2d" : n);
	}, [ce]), Ae = N((e) => {
		k(!1), b(null), ue(e);
	}, []), je = N(() => {
		k(!1), b(null), ue((e) => e === null ? 0 : Math.min(Oe, e + 1));
	}, [Oe]), Ne = N(() => {
		k(!1), ue((e) => e === null ? e : Math.max(0, e - 1));
	}, []), Ie = N(() => {
		de ? k(!1) : ((O === null || O >= Oe) && ue(0), b(null), k(!0));
	}, [
		de,
		O,
		Oe
	]);
	P(() => {
		if (!de || !j) return;
		let e = setTimeout(() => {
			let e = (O ?? -1) + 1;
			e > Oe ? k(!1) : ue(e);
		}, 1800);
		return () => clearTimeout(e);
	}, [
		de,
		O,
		j,
		Oe
	]), P(() => {
		if (!j) return;
		let e = (e) => {
			let n = e.target;
			if (!n || n.tagName !== "INPUT" && n.tagName !== "TEXTAREA" && !n.isContentEditable) {
				if (e.key === "ArrowRight") je();
				else if (e.key === "ArrowLeft") Ne();
				else if (e.key === "Escape") Ae(null);
				else return;
				e.preventDefault();
			}
		};
		return window.addEventListener("keydown", e), () => window.removeEventListener("keydown", e);
	}, [
		j,
		je,
		Ne,
		Ae
	]), P(() => {
		he.current?.querySelector(".on")?.scrollIntoView?.({ block: "nearest" });
	}, [O]);
	let R = s === "seq" && !j ? "2d" : s, Le = /* @__PURE__ */ B("style", { children: Xi(n) });
	if (!r || !M) return /* @__PURE__ */ V("div", {
		className: "smap",
		onDragOver: (e) => {
			e.preventDefault(), se(!0);
		},
		onDragLeave: () => se(!1),
		onDrop: (e) => {
			e.preventDefault(), se(!1);
			let n = e.dataTransfer.files[0];
			n && A(n);
		},
		children: [
			Le,
			/* @__PURE__ */ B(Yi, {
				error: a,
				accent: n.accent,
				onPick: () => me.current?.click(),
				onOpenText: ve
			}),
			/* @__PURE__ */ B("input", {
				ref: me,
				type: "file",
				accept: ".json,application/json",
				hidden: !0,
				onChange: (e) => {
					let n = e.target.files?.[0];
					n && A(n), e.target.value = "";
				}
			}),
			oe && /* @__PURE__ */ B("div", {
				className: "smap-dragging",
				children: "Drop to open"
			})
		]
	});
	let Ve = sa(r.edges, (e) => e.type), He = sa(r.edges, (e) => e.status), Ue = sa(r.nodes, (e) => e.group), H = j && O !== null ? j.steps[O] : null, We = {
		view: M,
		nodeColor: xe,
		linkColor: Se,
		label: be,
		selectedId: y?.kind === "node" ? y.id : null,
		hiNodes: Te,
		hiLinks: Ee,
		showLabels: T,
		animate: E,
		theme: n,
		focus: ne,
		fitSeq: ie,
		activeLinkId: H ? `step:${O}` : null,
		onSelectNode: De,
		onSelectLink: (e) => {
			let n = M.kind === "flow" ? M.links.find((n) => n.id === e)?.step : void 0;
			n ? Ae(n - 1) : b({
				kind: "link",
				id: e
			});
		},
		onHoverNode: C
	};
	return /* @__PURE__ */ V("div", {
		className: "smap",
		onDragOver: (e) => {
			e.preventDefault(), se(!0);
		},
		onDragLeave: (e) => {
			e.currentTarget === e.target && se(!1);
		},
		onDrop: (e) => {
			e.preventDefault(), se(!1);
			let n = e.dataTransfer.files[0];
			n && A(n);
		},
		children: [
			Le,
			/* @__PURE__ */ V("div", {
				className: "smap-top",
				children: [
					/* @__PURE__ */ B(Fe, {
						size: 20,
						color: n.accent
					}),
					/* @__PURE__ */ V("div", {
						className: "smap-title",
						children: [/* @__PURE__ */ B("h1", { children: r.name }), /* @__PURE__ */ B("p", { children: r.description ?? `${r.nodes.length} nodes · ${r.edges.length} edges` })]
					}),
					/* @__PURE__ */ V("div", {
						className: "smap-seg",
						role: "group",
						"aria-label": "View",
						children: [
							j && /* @__PURE__ */ B("button", {
								"aria-pressed": R === "seq",
								onClick: () => l("seq"),
								title: "Services as columns, steps from top to bottom",
								children: "Sequence"
							}),
							/* @__PURE__ */ B("button", {
								"aria-pressed": R === "2d",
								onClick: () => l("2d"),
								children: j ? "2D map" : "2D"
							}),
							/* @__PURE__ */ B("button", {
								"aria-pressed": R === "3d",
								onClick: () => l("3d"),
								children: j ? "3D map" : "3D"
							})
						]
					}),
					R !== "seq" && /* @__PURE__ */ V("button", {
						className: "smap-btn",
						onClick: () => ae((e) => e + 1),
						title: "Fit everything on screen",
						children: [/* @__PURE__ */ B(Pe, { size: 14 }), " Fit"]
					}),
					/* @__PURE__ */ V("button", {
						className: "smap-btn",
						onClick: () => pe(!0),
						title: "How to write a service-map file: starter, example, fields, agent",
						children: [/* @__PURE__ */ B(Me, { size: 14 }), " Format"]
					}),
					/* @__PURE__ */ V("button", {
						className: "smap-btn",
						onClick: () => me.current?.click(),
						children: [/* @__PURE__ */ B(ze, { size: 14 }), " Open"]
					}),
					/* @__PURE__ */ B("button", {
						className: "smap-btn",
						onClick: () => {
							i(null), localStorage.removeItem(na);
						},
						title: "Close this map",
						children: /* @__PURE__ */ B(Be, { size: 14 })
					}),
					/* @__PURE__ */ B("input", {
						ref: me,
						type: "file",
						accept: ".json,application/json",
						hidden: !0,
						onChange: (e) => {
							let n = e.target.files?.[0];
							n && A(n), e.target.value = "";
						}
					})
				]
			}),
			r.flows.length > 0 && /* @__PURE__ */ V("div", {
				className: "smap-flows",
				role: "group",
				"aria-label": "What to show",
				children: [
					/* @__PURE__ */ B("span", {
						className: "lbl",
						children: "Show"
					}),
					/* @__PURE__ */ B("button", {
						className: `smap-chip${j ? "" : " on"}`,
						"aria-pressed": !j,
						onClick: () => ke(null),
						children: "Whole system"
					}),
					r.flows.map((e) => /* @__PURE__ */ V("button", {
						className: `smap-chip${j?.id === e.id ? " on" : ""}`,
						"aria-pressed": j?.id === e.id,
						title: e.description,
						onClick: () => ke(e.id),
						children: [e.name, /* @__PURE__ */ B("span", {
							className: "n",
							children: e.steps.length
						})]
					}, e.id))
				]
			}),
			a && /* @__PURE__ */ B("div", {
				className: "smap-warn",
				style: { margin: 8 },
				children: a
			}),
			/* @__PURE__ */ V("div", {
				className: "smap-body",
				children: [
					/* @__PURE__ */ V("aside", {
						className: "smap-side",
						style: j ? { width: 320 } : void 0,
						children: [
							j ? /* @__PURE__ */ B(la, {
								flow: j,
								activeStep: O,
								playing: de,
								labelOf: be,
								listRef: he,
								onPick: Ae,
								onPrev: Ne,
								onNext: je,
								onPlay: Ie
							}) : /* @__PURE__ */ V(z, { children: [
								/* @__PURE__ */ V("div", {
									className: "smap-search",
									children: [
										/* @__PURE__ */ B(Re, { size: 14 }),
										/* @__PURE__ */ B("input", {
											value: _,
											onChange: (e) => v(e.target.value),
											placeholder: "Find a service…",
											"aria-label": "Find a service"
										}),
										Ce.length > 0 && /* @__PURE__ */ V("div", {
											className: "smap-results",
											children: [Ce.slice(0, 8).map((e) => /* @__PURE__ */ V("div", {
												className: "smap-row",
												onClick: () => De(e.id, !0),
												children: [
													/* @__PURE__ */ B("span", {
														className: "smap-dot",
														style: { background: ye.get(e.group) }
													}),
													e.label,
													/* @__PURE__ */ B("span", {
														className: "count",
														children: e.group
													})
												]
											}, e.id)), Ce.length > 8 && /* @__PURE__ */ V("div", {
												className: "smap-row count",
												children: [
													"+",
													Ce.length - 8,
													" more"
												]
											})]
										})
									]
								}),
								/* @__PURE__ */ V("div", {
									className: "smap-stats",
									children: [
										/* @__PURE__ */ V("div", {
											className: "smap-stat",
											children: [/* @__PURE__ */ B("b", { children: M.nodes.length }), /* @__PURE__ */ B("span", { children: "nodes" })]
										}),
										/* @__PURE__ */ V("div", {
											className: "smap-stat",
											children: [/* @__PURE__ */ B("b", { children: M.links.reduce((e, n) => e + n.edges.length, 0) }), /* @__PURE__ */ B("span", { children: "edges" })]
										}),
										/* @__PURE__ */ V("div", {
											className: "smap-stat",
											children: [/* @__PURE__ */ B("b", { children: Ue.filter(([e]) => e).length }), /* @__PURE__ */ B("span", { children: "groups" })]
										})
									]
								}),
								/* @__PURE__ */ V("div", { children: [/* @__PURE__ */ B("h3", { children: "Connection type" }), Ve.map(([e, n]) => /* @__PURE__ */ V("div", {
									className: `smap-row${u.has(e) ? " off" : ""}`,
									onClick: () => f((n) => oa(n, e)),
									children: [
										/* @__PURE__ */ B("span", {
											className: "smap-line",
											style: { borderColor: D(e) }
										}),
										e,
										/* @__PURE__ */ B("span", {
											className: "count",
											children: n
										})
									]
								}, e))] }),
								He.length > 1 && /* @__PURE__ */ V("div", { children: [/* @__PURE__ */ B("h3", { children: "Status" }), He.map(([e, r]) => /* @__PURE__ */ V("div", {
									className: `smap-row${p.has(e) ? " off" : ""}`,
									onClick: () => m((n) => oa(n, e)),
									children: [
										/* @__PURE__ */ B("span", {
											className: "smap-line",
											style: {
												borderColor: n.muted,
												borderTopStyle: e === "live" ? "solid" : "dashed"
											}
										}),
										e,
										/* @__PURE__ */ B("span", {
											className: "count",
											children: r
										})
									]
								}, e))] }),
								/* @__PURE__ */ V("div", { children: [/* @__PURE__ */ B("h3", { children: "Groups" }), Ue.map(([e, n]) => /* @__PURE__ */ V("div", {
									className: `smap-row${h.has(e) ? " off" : ""}`,
									onClick: () => g((n) => oa(n, e)),
									children: [
										/* @__PURE__ */ B("span", {
											className: "smap-dot",
											style: { background: ye.get(e) }
										}),
										e || "ungrouped",
										/* @__PURE__ */ B("span", {
											className: "count",
											children: n
										})
									]
								}, e || "(none)"))] })
							] }),
							/* @__PURE__ */ V("div", { children: [/* @__PURE__ */ B("h3", { children: "Shapes" }), /* @__PURE__ */ B(ua, { color: n.muted })] }),
							/* @__PURE__ */ V("div", { children: [
								/* @__PURE__ */ B("h3", { children: "Display" }),
								/* @__PURE__ */ V("label", {
									className: "smap-toggle",
									children: [/* @__PURE__ */ B("input", {
										type: "checkbox",
										checked: T,
										onChange: (e) => ee(e.target.checked)
									}), " Labels"]
								}),
								/* @__PURE__ */ V("label", {
									className: "smap-toggle",
									children: [/* @__PURE__ */ B("input", {
										type: "checkbox",
										checked: E,
										onChange: (e) => te(e.target.checked)
									}), " Animate flow"]
								})
							] }),
							r.warnings.length > 0 && /* @__PURE__ */ V("div", {
								className: "smap-warn",
								"aria-label": "Problems found in the file",
								children: [
									/* @__PURE__ */ B("b", { children: "The file opened, but:" }),
									r.warnings.slice(0, 6).map((e) => /* @__PURE__ */ B("div", { children: e }, e)),
									r.warnings.length > 6 && /* @__PURE__ */ V("div", { children: [
										"+",
										r.warnings.length - 6,
										" more"
									] }),
									/* @__PURE__ */ B("div", { children: /* @__PURE__ */ B("button", {
										className: "smap-link",
										onClick: () => pe(!0),
										children: "See the file format"
									}) })
								]
							})
						]
					}),
					/* @__PURE__ */ V("div", {
						className: `smap-stage${R === "seq" ? " seq" : ""}`,
						children: [
							/* @__PURE__ */ B(ia, { children: R === "seq" && j ? /* @__PURE__ */ B(Gi, {
								map: r,
								flow: j,
								activeStep: O,
								colors: ye,
								theme: n,
								animate: E,
								onPick: Ae
							}) : R === "2d" ? /* @__PURE__ */ B(Ri, { ...We }) : /* @__PURE__ */ B(we, {
								fallback: /* @__PURE__ */ B("div", {
									className: "smap-hint",
									children: "Loading 3D…"
								}),
								children: /* @__PURE__ */ B(ta, { ...We })
							}) }, R),
							j && /* @__PURE__ */ B("div", {
								className: "smap-caption",
								"aria-live": "polite",
								children: H ? /* @__PURE__ */ V(z, { children: [
									/* @__PURE__ */ B("span", {
										className: "num",
										style: { background: D(H.type) },
										children: (O ?? 0) + 1
									}),
									/* @__PURE__ */ V("div", { children: [/* @__PURE__ */ V("div", { children: [
										/* @__PURE__ */ B("b", { children: be(H.from) }),
										" → ",
										/* @__PURE__ */ B("b", { children: be(H.to) }),
										H.label && /* @__PURE__ */ V(z, { children: [" · ", /* @__PURE__ */ B("code", { children: H.label })] })
									] }), H.description && /* @__PURE__ */ B("div", {
										className: "note",
										children: H.description
									})] }),
									/* @__PURE__ */ V("span", {
										className: "of",
										children: [
											(O ?? 0) + 1,
											" / ",
											j.steps.length
										]
									})
								] }) : /* @__PURE__ */ V("span", { children: [
									"All ",
									j.steps.length,
									" steps are shown. Press Play, or use the ← → keys, to walk through them one at a time."
								] })
							}),
							/* @__PURE__ */ V("div", {
								className: "smap-hint",
								children: [R === "seq" ? "Scroll to see every step · click a step to jump to it" : R === "2d" ? "Scroll to zoom · drag to pan" : "Drag to rotate · right-drag to pan · scroll to zoom", R !== "seq" && (j ? " · click a number to jump to that step" : " · drag a node to pin it · click for details")]
							})
						]
					}),
					y && /* @__PURE__ */ B(fa, {
						map: r,
						view: M,
						selection: y,
						colors: ye,
						labelOf: be,
						onPick: (e) => De(e, !0),
						onClose: () => b(null)
					})
				]
			}),
			fe && /* @__PURE__ */ B(tt, {
				onClose: () => pe(!1),
				onOpenText: ve
			}),
			oe && /* @__PURE__ */ B("div", {
				className: "smap-dragging",
				children: "Drop to open"
			})
		]
	});
}
function la(e) {
	let { flow: n, activeStep: r, playing: i, labelOf: a, listRef: o, onPick: s, onPrev: c, onNext: l, onPlay: u } = e, d = n.steps.length - 1, f = [...new Set(n.steps.map((e) => e.type))];
	return /* @__PURE__ */ V(z, { children: [
		/* @__PURE__ */ V("div", { children: [/* @__PURE__ */ B("h2", {
			className: "smap-flow-title",
			children: n.name
		}), n.description && /* @__PURE__ */ B("p", {
			className: "smap-flow-desc",
			children: n.description
		})] }),
		/* @__PURE__ */ V("div", {
			className: "smap-ctl",
			role: "group",
			"aria-label": "Walk through the flow",
			children: [
				/* @__PURE__ */ B("button", {
					className: "smap-btn",
					onClick: c,
					disabled: r === null || r === 0,
					"aria-label": "Previous step",
					children: /* @__PURE__ */ B(Oe, { size: 14 })
				}),
				/* @__PURE__ */ B("button", {
					className: "smap-btn primary",
					onClick: u,
					children: i ? /* @__PURE__ */ V(z, { children: [/* @__PURE__ */ B(Ie, { size: 14 }), " Pause"] }) : /* @__PURE__ */ V(z, { children: [
						/* @__PURE__ */ B(R, { size: 14 }),
						" ",
						r !== null && r < d ? "Resume" : "Play"
					] })
				}),
				/* @__PURE__ */ B("button", {
					className: "smap-btn",
					onClick: l,
					disabled: r !== null && r >= d,
					"aria-label": "Next step",
					children: /* @__PURE__ */ B(ke, { size: 14 })
				}),
				/* @__PURE__ */ V("button", {
					className: "smap-btn",
					onClick: () => s(null),
					disabled: r === null,
					title: "Show every step again (Esc)",
					children: [/* @__PURE__ */ B(Le, { size: 14 }), " All"]
				})
			]
		}),
		/* @__PURE__ */ V("div", { children: [/* @__PURE__ */ V("h3", { children: [
			"Steps (",
			n.steps.length,
			")"
		] }), /* @__PURE__ */ B("ol", {
			className: "smap-steps",
			ref: o,
			children: n.steps.map((e, n) => /* @__PURE__ */ V("li", {
				className: `smap-step${r === n ? " on" : ""}${r !== null && n > r ? " later" : ""}`,
				onClick: () => s(n),
				children: [/* @__PURE__ */ B("span", {
					className: "num",
					style: { background: D(e.type) },
					children: n + 1
				}), /* @__PURE__ */ V("div", { children: [
					/* @__PURE__ */ V("div", {
						className: "who",
						children: [
							/* @__PURE__ */ B("b", { children: a(e.from) }),
							" → ",
							/* @__PURE__ */ B("b", { children: a(e.to) })
						]
					}),
					/* @__PURE__ */ V("div", { children: [
						/* @__PURE__ */ B("span", {
							className: "smap-badge",
							style: {
								borderColor: D(e.type),
								color: D(e.type)
							},
							children: e.type
						}),
						e.label && /* @__PURE__ */ V("code", { children: [" ", e.label] }),
						e.status !== "live" && /* @__PURE__ */ B("span", {
							className: "smap-badge",
							style: {
								marginLeft: 6,
								borderStyle: "dashed"
							},
							children: e.status
						})
					] }),
					e.description && /* @__PURE__ */ B("div", {
						className: "note",
						children: e.description
					})
				] })]
			}, n))
		})] }),
		/* @__PURE__ */ V("div", { children: [/* @__PURE__ */ B("h3", { children: "Connection types" }), f.map((e) => /* @__PURE__ */ V("div", {
			className: "smap-row",
			style: { cursor: "default" },
			children: [/* @__PURE__ */ B("span", {
				className: "smap-line",
				style: { borderColor: D(e) }
			}), e]
		}, e))] })
	] });
}
function ua({ color: e }) {
	return /* @__PURE__ */ B(z, { children: [
		["Service", /* @__PURE__ */ B("circle", {
			cx: "9",
			cy: "9",
			r: "6",
			fill: e
		})],
		["UI / client", /* @__PURE__ */ B("rect", {
			x: "3",
			y: "3",
			width: "12",
			height: "12",
			rx: "3",
			fill: e
		})],
		["Database", /* @__PURE__ */ B("path", {
			d: "M3 5c0-2 12-2 12 0v8c0 2-12 2-12 0z",
			fill: e
		})],
		["Queue / bus", /* @__PURE__ */ B("path", {
			d: "M9 2l7 7-7 7-7-7z",
			fill: e
		})],
		["External", /* @__PURE__ */ B("circle", {
			cx: "9",
			cy: "9",
			r: "6",
			fill: "none",
			stroke: e,
			strokeWidth: "1.5",
			strokeDasharray: "3 2"
		})]
	].map(([e, n]) => /* @__PURE__ */ V("div", {
		className: "smap-row",
		style: { cursor: "default" },
		children: [/* @__PURE__ */ B("svg", {
			width: "18",
			height: "18",
			viewBox: "0 0 18 18",
			children: n
		}), e]
	}, e)) });
}
function da({ e }) {
	return /* @__PURE__ */ V("div", {
		className: "smap-edge",
		children: [/* @__PURE__ */ B("span", {
			className: "smap-badge",
			style: {
				borderColor: D(e.type),
				color: D(e.type)
			},
			children: e.type
		}), /* @__PURE__ */ V("div", { children: [
			/* @__PURE__ */ B("code", { children: e.label ?? "(no label)" }),
			e.status !== "live" && /* @__PURE__ */ B("span", {
				className: "smap-badge",
				style: {
					marginLeft: 6,
					borderStyle: "dashed"
				},
				children: e.status
			}),
			e.description && /* @__PURE__ */ B("span", {
				className: "note",
				children: e.description
			}),
			e.evidence && /* @__PURE__ */ V("span", {
				className: "note",
				children: ["Source: ", e.evidence]
			})
		] })]
	});
}
function fa(e) {
	let { map: n, selection: r, colors: i, labelOf: a, onPick: o, onClose: s } = e, c = /* @__PURE__ */ B("button", {
		className: "smap-btn",
		style: { float: "right" },
		onClick: s,
		"aria-label": "Close details",
		children: /* @__PURE__ */ B(Be, { size: 14 })
	});
	if (r.kind === "link") {
		let n = e.view.links.find((e) => e.id === r.id);
		return n ? /* @__PURE__ */ V("aside", {
			className: "smap-panel",
			children: [
				c,
				/* @__PURE__ */ V("h2", { children: [
					a(n.from),
					" → ",
					a(n.to)
				] }),
				/* @__PURE__ */ V("div", {
					className: "meta",
					children: [/* @__PURE__ */ B("span", {
						className: "smap-badge",
						style: {
							color: D(n.type),
							borderColor: D(n.type)
						},
						children: n.type
					}), /* @__PURE__ */ V("span", {
						className: "smap-badge",
						children: [n.edges.length, " edge(s)"]
					})]
				}),
				n.edges.map((e, n) => /* @__PURE__ */ B(da, { e }, n))
			]
		}) : null;
	}
	let l = n.nodes.find((e) => e.id === r.id);
	if (!l) return null;
	let { out: u, inc: d } = T(n, l.id), f = (e, r, s) => /* @__PURE__ */ V(z, { children: [
		/* @__PURE__ */ V("h3", {
			style: {
				fontSize: 11,
				textTransform: "uppercase",
				letterSpacing: ".06em",
				margin: "16px 0 8px"
			},
			children: [
				e,
				" (",
				[...r.values()].reduce((e, n) => e + n.length, 0),
				")"
			]
		}),
		r.size === 0 && /* @__PURE__ */ B("p", { children: "None." }),
		[...r.entries()].map(([e, r]) => {
			let c = n.nodes.find((n) => n.id === e);
			return /* @__PURE__ */ V("div", {
				className: "smap-peer",
				children: [/* @__PURE__ */ V("button", {
					onClick: () => o(e),
					children: [
						/* @__PURE__ */ B("span", {
							className: "smap-dot",
							style: { background: i.get(c?.group ?? "") }
						}),
						s,
						" ",
						a(e)
					]
				}), r.map((e, n) => /* @__PURE__ */ B(da, { e }, n))]
			}, e);
		})
	] });
	return /* @__PURE__ */ V("aside", {
		className: "smap-panel",
		children: [
			c,
			/* @__PURE__ */ B("h2", { children: l.label }),
			/* @__PURE__ */ V("div", {
				className: "meta",
				children: [
					/* @__PURE__ */ B("span", {
						className: "smap-badge",
						children: l.kind
					}),
					l.group && /* @__PURE__ */ V("span", {
						className: "smap-badge",
						children: [/* @__PURE__ */ B("span", {
							className: "smap-dot",
							style: { background: i.get(l.group) }
						}), l.group]
					}),
					l.tags?.map((e) => /* @__PURE__ */ B("span", {
						className: "smap-badge",
						children: e
					}, e))
				]
			}),
			l.description && /* @__PURE__ */ B("p", { children: l.description }),
			l.id !== l.label && /* @__PURE__ */ B("p", { children: /* @__PURE__ */ B("code", { children: l.id }) }),
			f("Calls / sends to", u, "→"),
			f("Called by / receives from", d, "←")
		]
	});
}
export { ca as default };
