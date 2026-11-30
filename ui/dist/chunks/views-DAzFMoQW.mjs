// src/graph.ts
var e = 20971520, t = (e) => typeof e == "object" && !!e && !Array.isArray(e);
function n(e, ...t) {
	for (let n of t) {
		let t = e[n];
		if (typeof t == "string" && t.trim()) return t.trim();
		if (typeof t == "number" && Number.isFinite(t)) return String(t);
	}
}
function r(e) {
	if (typeof e == "string" && e.trim()) return e.trim();
	if (typeof e == "number") return String(e);
	if (t(e)) return n(e, "id", "name");
}
function i(e) {
	let t = (e ?? "live").toLowerCase();
	return [
		"live",
		"active",
		"prod",
		"production",
		"current"
	].includes(t) ? "live" : t;
}
function a(e, a = "Service map") {
	if (Array.isArray(e)) throw Error("The file is a list. Wrap it as an object: { \"nodes\": [ ... ], \"edges\": [ ... ] }.");
	if (!t(e)) throw Error("The file must contain a JSON object with \"nodes\" and \"edges\".");
	let o = e.nodes ?? e.services, s = e.edges ?? e.links ?? e.connections;
	if (!Array.isArray(o) && !Array.isArray(s)) {
		let t = Object.keys(e).slice(0, 8).join(", ") || "(none)";
		throw Error(`No "nodes" or "edges" list found. The top-level keys in your file are: ${t}. Expected "nodes" and "edges" (or "services" and "links").`);
	}
	let c = [], l = /* @__PURE__ */ new Map();
	for (let [e, r] of (Array.isArray(o) ? o : []).entries()) {
		let i = typeof r == "string" ? { id: r } : t(r) ? r : {}, a = n(i, "id", "key", "name");
		if (!a) {
			c.push(`nodes[${e}] has no "id" (or "name"), so it was skipped.`);
			continue;
		}
		if (l.has(a)) {
			c.push(`nodes[${e}] repeats the id "${a}"; the first one is kept.`);
			continue;
		}
		let o = Array.isArray(i.tags) ? i.tags.filter((e) => typeof e == "string") : void 0;
		l.set(a, {
			id: a,
			label: n(i, "label", "name", "title", "short") ?? a,
			kind: (n(i, "kind", "type", "category") ?? "service").toLowerCase(),
			group: n(i, "group", "domain", "team", "boundedContext") ?? "",
			description: n(i, "description", "sublabel", "note", "summary"),
			tags: o?.length ? o : void 0
		});
	}
	let u = [], d = [], f = /* @__PURE__ */ new Set(), p = (e) => {
		l.has(e) || (l.set(e, {
			id: e,
			label: e,
			kind: "external",
			group: ""
		}), f.add(e));
	};
	for (let [e, a] of (Array.isArray(s) ? s : []).entries()) {
		let o = t(a) ? r(a.from ?? a.source) : void 0, s = t(a) ? r(a.to ?? a.target) : void 0;
		!t(a) || !o || !s ? d.push(`edges[${e}]`) : (p(o), p(s), u.push({
			from: o,
			to: s,
			type: (n(a, "type", "mechanism", "protocol", "kind") ?? "link").toLowerCase(),
			label: n(a, "label", "ref", "topic", "endpoint", "name"),
			status: i(n(a, "status", "state")),
			description: n(a, "description", "note", "purpose"),
			evidence: n(a, "evidence", "source_ref", "url")
		}));
	}
	let m = [], h = /* @__PURE__ */ new Set();
	e.flows !== void 0 && !Array.isArray(e.flows) && c.push("\"flows\" must be a list, so it was ignored.");
	for (let [a, o] of (Array.isArray(e.flows) ? e.flows : []).entries()) {
		if (!t(o)) {
			c.push(`flows[${a}] is not an object, so it was skipped.`);
			continue;
		}
		let e = n(o, "name", "title", "label", "id") ?? `Flow ${a + 1}`, s = n(o, "id", "key") ?? e;
		for (; h.has(s);) s += "-2";
		h.add(s);
		let l = [];
		for (let [e, s] of (Array.isArray(o.steps) ? o.steps : []).entries()) {
			let o = t(s) ? r(s.from ?? s.source) : void 0, c = t(s) ? r(s.to ?? s.target) : void 0;
			if (!t(s) || !o || !c) {
				d.push(`flows[${a}].steps[${e}]`);
				continue;
			}
			p(o), p(c);
			let f = n(s, "label", "ref", "topic", "endpoint", "name"), m = u.find((e) => e.from === o && e.to === c && (!f || e.label === f)) ?? u.find((e) => e.from === o && e.to === c);
			l.push({
				from: o,
				to: c,
				type: (n(s, "type", "mechanism", "protocol", "kind") ?? m?.type ?? "link").toLowerCase(),
				label: f ?? m?.label,
				status: i(n(s, "status", "state") ?? m?.status),
				description: n(s, "description", "note", "purpose"),
				evidence: n(s, "evidence") ?? m?.evidence
			});
		}
		l.length ? m.push({
			id: s,
			name: e,
			description: n(o, "description", "summary"),
			steps: l
		}) : c.push(`flows[${a}] ("${e}") has no usable steps, so it was left out.`);
	}
	if (d.length) {
		let e = d.slice(0, 4).join(", ");
		c.push(`${d.length === 1 ? "An edge or step needs" : `${d.length} edges or steps need`} both "from" and "to" and ${d.length === 1 ? "was" : "were"} skipped: ${e}${d.length > 4 ? ", …" : ""}.`);
	}
	if (f.size) {
		let e = [...f].slice(0, 5).join(", ");
		c.push(`${f.size === 1 ? "An id is" : `${f.size} ids are`} used by an edge or step but not listed in "nodes", so ${f.size === 1 ? "it was" : "they were"} added as external: ${e}${f.size > 5 ? ", …" : ""}.`);
	}
	if (!l.size) throw Error("No nodes found. \"nodes\" must be a list of { \"id\": \"...\" } objects (or plain id strings).");
	return {
		name: n(e, "name", "title") ?? a,
		description: n(e, "description"),
		nodes: [...l.values()],
		edges: u,
		flows: m,
		warnings: c
	};
}
function o(e, t) {
	let n = t instanceof Error ? t.message : String(t), r, i, a = /line (\d+) column (\d+)/.exec(n);
	if (a) r = Number(a[1]), i = Number(a[2]);
	else {
		let t = /position (\d+)/.exec(n);
		if (t) {
			let n = e.slice(0, Number(t[1]));
			r = n.split("\n").length, i = n.length - n.lastIndexOf("\n");
		}
	}
	let o = n.replace(/\s*\(line \d+ column \d+\)/, "").replace(/ in JSON at position \d+/, "");
	if (!r) return `Not valid JSON: ${o}`;
	let s = (e.split("\n")[r - 1] ?? "").replace(/\r$/, ""), c = s.length > 110 ? s.slice(Math.max(0, (i ?? 1) - 55), (i ?? 1) + 55) : s, l = /double-quoted property name|Unexpected token [}\]]|Expected ',' or/.test(n) ? "\nHint: JSON does not allow a comma after the last item, and every name needs double quotes." : "";
	return `Not valid JSON at line ${r}, column ${i}: ${o}\n${c.trim()}${l}`;
}
function s(e, t) {
	let n;
	try {
		n = JSON.parse(e);
	} catch (t) {
		return { error: o(e, t) };
	}
	try {
		return { map: a(n, t) };
	} catch (e) {
		return { error: e instanceof Error ? e.message : String(e) };
	}
}
function c(e, t) {
	let n = new Map(e.map((e) => [e.id, e.group])), r = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Map();
	for (let t of new Set(e.map((e) => e.group))) t && i.set(t, 0);
	for (let e of t) {
		let t = n.get(e.from), a = n.get(e.to);
		if (t && a && t !== a) for (let [n, o] of [[t, a], [a, t]]) r.has(n) || r.set(n, /* @__PURE__ */ new Map()), r.get(n).set(o, (r.get(n).get(o) ?? 0) + e.edges.length), i.set(n, (i.get(n) ?? 0) + e.edges.length);
	}
	let a = new Set(i.keys());
	if (!a.size) return [];
	let o = [[...a].sort((e, t) => i.get(t) - i.get(e) || e.localeCompare(t))[0]];
	for (a.delete(o[0]); a.size;) {
		let e = r.get(o[o.length - 1]), t = [...a].sort((t, n) => (e?.get(n) ?? 0) - (e?.get(t) ?? 0) || i.get(n) - i.get(t) || t.localeCompare(n))[0];
		o.push(t), a.delete(t);
	}
	return o;
}
function l(e, t, n) {
	let r = e.nodes.filter((e) => !t.hiddenGroups.has(e.group)), i = new Set(r.map((e) => e.id)), a = /* @__PURE__ */ new Map();
	for (let n of e.edges) {
		if (!i.has(n.from) || !i.has(n.to) || t.hiddenTypes.has(n.type) || t.hiddenStatuses.has(n.status)) continue;
		let e = `${n.from}\u0000${n.to}\u0000${n.type}`, r = a.get(e);
		r || (r = {
			id: e,
			source: n.from,
			target: n.to,
			from: n.from,
			to: n.to,
			type: n.type,
			edges: [],
			live: !1,
			curvature: 0
		}, a.set(e, r)), r.edges.push(n), n.status === "live" && (r.live = !0);
	}
	let o = [...a.values()];
	u(o);
	let s = /* @__PURE__ */ new Map(), l = /* @__PURE__ */ new Map();
	for (let e of o) s.set(e.from, (s.get(e.from) ?? 0) + e.edges.length), s.set(e.to, (s.get(e.to) ?? 0) + e.edges.length), l.has(e.from) || l.set(e.from, /* @__PURE__ */ new Set()), l.has(e.to) || l.set(e.to, /* @__PURE__ */ new Set()), l.get(e.from).add(e.to), l.get(e.to).add(e.from);
	let d = r.map((e) => {
		let t = s.get(e.id) ?? 0, r = n.get(e.id) ?? { ...e };
		return Object.assign(r, e, {
			degree: t,
			val: 1 + Math.min(Math.sqrt(t) * 1.6, 9)
		}), n.set(e.id, r), r;
	});
	return {
		kind: "overview",
		nodes: d,
		links: o,
		neighbors: l,
		groupOrder: c(d, o)
	};
}
function u(e) {
	let t = /* @__PURE__ */ new Map();
	for (let n of e) {
		let e = n.from < n.to ? `${n.from}\u0000${n.to}` : `${n.to}\u0000${n.from}`;
		t.set(e, [...t.get(e) ?? [], n]);
	}
	for (let e of t.values()) e.forEach((t, n) => {
		if (t.from === t.to) {
			t.curvature = .6 + n * .25;
			return;
		}
		if (e.length === 1) return;
		let r = (n - (e.length - 1) / 2) * .35;
		t.curvature = t.from < t.to ? r : -r;
	});
}
var d = 7;
function f(e, t, n) {
	let r = new Map(e.nodes.map((e) => [e.id, e])), i = /* @__PURE__ */ new Map(), a = [], o = (e, t) => {
		i.has(e) || (i.set(e, t), a.push(e));
	};
	for (let e of t.steps) o(e.from, 0), o(e.to, (i.get(e.from) ?? 0) + 1);
	let s = /* @__PURE__ */ new Map(), c = /* @__PURE__ */ new Map();
	for (let e of a) c.set(i.get(e), [...c.get(i.get(e)) ?? [], e]);
	for (let e of [...c.keys()].sort((e, t) => e - t)) {
		let n = c.get(e), r = (n) => {
			let r = t.steps.filter((t) => t.to === n && (i.get(t.from) ?? 0) < e && s.has(t.from)).map((e) => s.get(e.from));
			return r.length ? r.reduce((e, t) => e + t, 0) / r.length : a.indexOf(n);
		}, o = n.map((e) => [
			r(e),
			a.indexOf(e),
			e
		]).sort((e, t) => e[0] - t[0] || e[1] - t[1]).map((e) => e[2]);
		o.forEach((e, t) => s.set(e, (t - (o.length - 1) / 2) * 135));
	}
	let l = [...new Set(a.map((e) => r.get(e)?.group ?? ""))].filter(Boolean).sort(), f = (e) => l.length > 1 && e ? (l.indexOf(e) - (l.length - 1) / 2) * 70 : 0, p = /* @__PURE__ */ new Map();
	for (let e of t.steps) for (let t of [e.from, e.to]) p.set(t, (p.get(t) ?? 0) + 1);
	let m = a.map((e) => {
		let t = r.get(e), a = n.get(e) ?? { ...t }, o = i.get(e) * 250, c = s.get(e);
		return Object.assign(a, t, {
			degree: p.get(e) ?? 0,
			val: d,
			x: o,
			y: c,
			z: f(t.group),
			fx: o,
			fy: c,
			fz: f(t.group)
		}), n.set(e, a), a;
	}), h = t.steps.map((e, t) => ({
		id: `step:${t}`,
		source: e.from,
		target: e.to,
		from: e.from,
		to: e.to,
		type: e.type,
		edges: [e],
		live: e.status === "live",
		curvature: 0,
		step: t + 1
	}));
	u(h);
	let g = /* @__PURE__ */ new Map();
	for (let e of h) for (let [t, n] of [[e.from, e.to], [e.to, e.from]]) g.has(t) || g.set(t, /* @__PURE__ */ new Set()), g.get(t).add(n);
	return {
		kind: "flow",
		nodes: m,
		links: h,
		neighbors: g,
		groupOrder: []
	};
}
function p(e, t) {
	let n = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Map();
	for (let i of e.edges) i.from === t && n.set(i.to, [...n.get(i.to) ?? [], i]), i.to === t && i.from !== t && r.set(i.from, [...r.get(i.from) ?? [], i]);
	return {
		out: n,
		inc: r
	};
}
var m = {
	http: "#3b82f6",
	https: "#3b82f6",
	rest: "#3b82f6",
	graphql: "#ec4899",
	grpc: "#8b5cf6",
	kafka: "#f59e0b",
	event: "#f59e0b",
	queue: "#f97316",
	sqs: "#f97316",
	amqp: "#f97316",
	db: "#64748b",
	sql: "#64748b",
	cache: "#ef4444",
	websocket: "#14b8a6"
}, h = [
	"#22c55e",
	"#3b82f6",
	"#f59e0b",
	"#a855f7",
	"#ef4444",
	"#06b6d4",
	"#ec4899",
	"#84cc16",
	"#f97316",
	"#6366f1",
	"#14b8a6",
	"#eab308"
];
function g(e) {
	let t = 0;
	for (let n = 0; n < e.length; n++) t = t * 31 + e.charCodeAt(n) | 0;
	return Math.abs(t);
}
function _(e) {
	return m[e] ?? h[(g(e) + 5) % h.length];
}
function v(e) {
	let t = [...new Set(e.nodes.map((e) => e.group))].sort(), n = /* @__PURE__ */ new Map(), r = 0;
	for (let e of t) n.set(e, e ? h[r++ % h.length] : "#94a3b8");
	return n;
}
function y(e, t) {
	let n = /^#([0-9a-f]{6})$/i.exec(e);
	if (!n) return e;
	let r = parseInt(n[1], 16);
	return `rgba(${r >> 16 & 255},${r >> 8 & 255},${r & 255},${t})`;
}
function b(e) {
	return e.replace(/[&<>"']/g, (e) => ({
		"&": "&amp;",
		"<": "&lt;",
		">": "&gt;",
		"\"": "&quot;",
		"'": "&#39;"
	})[e]);
}
function x(e, t) {
	let n = `<b>${b(t(e.from))}</b> → <b>${b(t(e.to))}</b> · ${b(e.type)}`, r = e.edges.slice(0, 8).map((e) => `<div>${b(e.label ?? "(no label)")}${e.status === "live" ? "" : ` <i>(${b(e.status)})</i>`}</div>`), i = e.edges.length > 8 ? `<div><i>+${e.edges.length - 8} more</i></div>` : "";
	return `<div class="smap-tip">${n}${r.join("")}${i}</div>`;
}
function S(e) {
	let t = [e.kind, e.group].filter(Boolean).map(b).join(" · "), n = e.description ? `<div>${b(e.description)}</div>` : "";
	return `<div class="smap-tip"><b>${b(e.label)}</b><div><i>${t}</i></div>${n}</div>`;
}
function C(e, t, n) {
	let r = [], i = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Map(), o = (o) => {
		let s = e * o, c = t().neighbors;
		for (let e of r) {
			let t = a.get(e.group);
			if (!t) {
				let n = [...c.get(e.id) ?? []].map((e) => i.get(e)).filter((t) => !!t && t !== e);
				if (!n.length) continue;
				t = [
					0,
					1,
					2
				].map((e) => n.reduce((t, n) => t + ((e === 0 ? n.x : e === 1 ? n.y : n.z) ?? 0), 0) / n.length);
			}
			e.vx = (e.vx ?? 0) + (t[0] - (e.x ?? 0)) * s, e.vy = (e.vy ?? 0) + (t[1] - (e.y ?? 0)) * s, n === 3 && (e.vz = (e.vz ?? 0) + (t[2] - (e.z ?? 0)) * s);
		}
	};
	return o.initialize = (e) => {
		r = e, i = new Map(e.map((e) => [e.id, e]));
		let o = t().groupOrder, s = o.length, c = s < 2 ? 0 : 28 * Math.sqrt(e.length) + 34 * s;
		a = new Map(o.map((e, t) => {
			if (n === 2) {
				let n = 2 * Math.PI * t / s;
				return [e, [
					c * Math.cos(n),
					c * Math.sin(n),
					0
				]];
			}
			let r = s === 1 ? 0 : 1 - 2 * t / (s - 1), i = Math.sqrt(1 - r * r), a = t * Math.PI * (3 - Math.sqrt(5));
			return [e, [
				c * i * Math.cos(a),
				c * r,
				c * i * Math.sin(a)
			]];
		}));
	}, o;
}
function w(e) {
	let t = [...e].sort((e, t) => e[0] - t[0] || e[1] - t[1]);
	if (t.length < 3) return t;
	let n = (e, t, n) => (t[0] - e[0]) * (n[1] - e[1]) - (t[1] - e[1]) * (n[0] - e[0]), r = [];
	for (let e of t) {
		for (; r.length >= 2 && n(r[r.length - 2], r[r.length - 1], e) <= 0;) r.pop();
		r.push(e);
	}
	let i = [];
	for (let e of t.reverse()) {
		for (; i.length >= 2 && n(i[i.length - 2], i[i.length - 1], e) <= 0;) i.pop();
		i.push(e);
	}
	return [...r.slice(0, -1), ...i.slice(0, -1)];
}
// node_modules/d3-selection/dist/d3-selection.mjs
var T = "http://www.w3.org/1999/xhtml", E = {
	svg: "http://www.w3.org/2000/svg",
	xhtml: T,
	xlink: "http://www.w3.org/1999/xlink",
	xml: "http://www.w3.org/XML/1998/namespace",
	xmlns: "http://www.w3.org/2000/xmlns/"
};
function D(e) {
	var t = e += "", n = t.indexOf(":");
	return n >= 0 && (t = e.slice(0, n)) !== "xmlns" && (e = e.slice(n + 1)), E.hasOwnProperty(t) ? {
		space: E[t],
		local: e
	} : e;
}
function O(e) {
	return function() {
		var t = this.ownerDocument, n = this.namespaceURI;
		return n === T && t.documentElement.namespaceURI === T ? t.createElement(e) : t.createElementNS(n, e);
	};
}
function k(e) {
	return function() {
		return this.ownerDocument.createElementNS(e.space, e.local);
	};
}
function ee(e) {
	var t = D(e);
	return (t.local ? k : O)(t);
}
function te() {}
function ne(e) {
	return e == null ? te : function() {
		return this.querySelector(e);
	};
}
function re(e) {
	typeof e != "function" && (e = ne(e));
	for (var t = this._groups, n = t.length, r = Array(n), i = 0; i < n; ++i) for (var a = t[i], o = a.length, s = r[i] = Array(o), c, l, u = 0; u < o; ++u) (c = a[u]) && (l = e.call(c, c.__data__, u, a)) && ("__data__" in c && (l.__data__ = c.__data__), s[u] = l);
	return new P(r, this._parents);
}
function ie(e) {
	return e == null ? [] : Array.isArray(e) ? e : Array.from(e);
}
function ae() {
	return [];
}
function oe(e) {
	return e == null ? ae : function() {
		return this.querySelectorAll(e);
	};
}
function se(e) {
	return function() {
		return ie(e.apply(this, arguments));
	};
}
function ce(e) {
	e = typeof e == "function" ? se(e) : oe(e);
	for (var t = this._groups, n = t.length, r = [], i = [], a = 0; a < n; ++a) for (var o = t[a], s = o.length, c, l = 0; l < s; ++l) (c = o[l]) && (r.push(e.call(c, c.__data__, l, o)), i.push(c));
	return new P(r, i);
}
function le(e) {
	return function() {
		return this.matches(e);
	};
}
function ue(e) {
	return function(t) {
		return t.matches(e);
	};
}
var de = Array.prototype.find;
function fe(e) {
	return function() {
		return de.call(this.children, e);
	};
}
function pe() {
	return this.firstElementChild;
}
function me(e) {
	return this.select(e == null ? pe : fe(typeof e == "function" ? e : ue(e)));
}
var A = Array.prototype.filter;
function he() {
	return Array.from(this.children);
}
function ge(e) {
	return function() {
		return A.call(this.children, e);
	};
}
function _e(e) {
	return this.selectAll(e == null ? he : ge(typeof e == "function" ? e : ue(e)));
}
function ve(e) {
	typeof e != "function" && (e = le(e));
	for (var t = this._groups, n = t.length, r = Array(n), i = 0; i < n; ++i) for (var a = t[i], o = a.length, s = r[i] = [], c, l = 0; l < o; ++l) (c = a[l]) && e.call(c, c.__data__, l, a) && s.push(c);
	return new P(r, this._parents);
}
function ye(e) {
	return Array(e.length);
}
function be() {
	return new P(this._enter || this._groups.map(ye), this._parents);
}
function xe(e, t) {
	this.ownerDocument = e.ownerDocument, this.namespaceURI = e.namespaceURI, this._next = null, this._parent = e, this.__data__ = t;
}
xe.prototype = {
	constructor: xe,
	appendChild: function(e) {
		return this._parent.insertBefore(e, this._next);
	},
	insertBefore: function(e, t) {
		return this._parent.insertBefore(e, t);
	},
	querySelector: function(e) {
		return this._parent.querySelector(e);
	},
	querySelectorAll: function(e) {
		return this._parent.querySelectorAll(e);
	}
};
function Se(e) {
	return function() {
		return e;
	};
}
function Ce(e, t, n, r, i, a) {
	for (var o = 0, s, c = t.length, l = a.length; o < l; ++o) (s = t[o]) ? (s.__data__ = a[o], r[o] = s) : n[o] = new xe(e, a[o]);
	for (; o < c; ++o) (s = t[o]) && (i[o] = s);
}
function j(e, t, n, r, i, a, o) {
	var s, c, l = /* @__PURE__ */ new Map(), u = t.length, d = a.length, f = Array(u), p;
	for (s = 0; s < u; ++s) (c = t[s]) && (f[s] = p = o.call(c, c.__data__, s, t) + "", l.has(p) ? i[s] = c : l.set(p, c));
	for (s = 0; s < d; ++s) p = o.call(e, a[s], s, a) + "", (c = l.get(p)) ? (r[s] = c, c.__data__ = a[s], l.delete(p)) : n[s] = new xe(e, a[s]);
	for (s = 0; s < u; ++s) (c = t[s]) && l.get(f[s]) === c && (i[s] = c);
}
function we(e) {
	return e.__data__;
}
function M(e, t) {
	if (!arguments.length) return Array.from(this, we);
	var n = t ? j : Ce, r = this._parents, i = this._groups;
	typeof e != "function" && (e = Se(e));
	for (var a = i.length, o = Array(a), s = Array(a), c = Array(a), l = 0; l < a; ++l) {
		var u = r[l], d = i[l], f = d.length, p = Te(e.call(u, u && u.__data__, l, r)), m = p.length, h = s[l] = Array(m), g = o[l] = Array(m);
		n(u, d, h, g, c[l] = Array(f), p, t);
		for (var _ = 0, v = 0, y, b; _ < m; ++_) if (y = h[_]) {
			for (_ >= v && (v = _ + 1); !(b = g[v]) && ++v < m;);
			y._next = b || null;
		}
	}
	return o = new P(o, r), o._enter = s, o._exit = c, o;
}
function Te(e) {
	return typeof e == "object" && "length" in e ? e : Array.from(e);
}
function Ee() {
	return new P(this._exit || this._groups.map(ye), this._parents);
}
function De(e, t, n) {
	var r = this.enter(), i = this, a = this.exit();
	return typeof e == "function" ? (r = e(r), r &&= r.selection()) : r = r.append(e + ""), t != null && (i = t(i), i &&= i.selection()), n == null ? a.remove() : n(a), r && i ? r.merge(i).order() : i;
}
function Oe(e) {
	for (var t = e.selection ? e.selection() : e, n = this._groups, r = t._groups, i = n.length, a = r.length, o = Math.min(i, a), s = Array(i), c = 0; c < o; ++c) for (var l = n[c], u = r[c], d = l.length, f = s[c] = Array(d), p, m = 0; m < d; ++m) (p = l[m] || u[m]) && (f[m] = p);
	for (; c < i; ++c) s[c] = n[c];
	return new P(s, this._parents);
}
function ke() {
	for (var e = this._groups, t = -1, n = e.length; ++t < n;) for (var r = e[t], i = r.length - 1, a = r[i], o; --i >= 0;) (o = r[i]) && (a && o.compareDocumentPosition(a) ^ 4 && a.parentNode.insertBefore(o, a), a = o);
	return this;
}
function Ae(e) {
	e ||= je;
	function t(t, n) {
		return t && n ? e(t.__data__, n.__data__) : !t - !n;
	}
	for (var n = this._groups, r = n.length, i = Array(r), a = 0; a < r; ++a) {
		for (var o = n[a], s = o.length, c = i[a] = Array(s), l, u = 0; u < s; ++u) (l = o[u]) && (c[u] = l);
		c.sort(t);
	}
	return new P(i, this._parents).order();
}
function je(e, t) {
	return e < t ? -1 : e > t ? 1 : e >= t ? 0 : NaN;
}
function Me() {
	var e = arguments[0];
	return arguments[0] = this, e.apply(null, arguments), this;
}
function Ne() {
	return Array.from(this);
}
function Pe() {
	for (var e = this._groups, t = 0, n = e.length; t < n; ++t) for (var r = e[t], i = 0, a = r.length; i < a; ++i) {
		var o = r[i];
		if (o) return o;
	}
	return null;
}
function Fe() {
	let e = 0;
	for (let t of this) ++e;
	return e;
}
function Ie() {
	return !this.node();
}
function Le(e) {
	for (var t = this._groups, n = 0, r = t.length; n < r; ++n) for (var i = t[n], a = 0, o = i.length, s; a < o; ++a) (s = i[a]) && e.call(s, s.__data__, a, i);
	return this;
}
function Re(e) {
	return function() {
		this.removeAttribute(e);
	};
}
function ze(e) {
	return function() {
		this.removeAttributeNS(e.space, e.local);
	};
}
function Be(e, t) {
	return function() {
		this.setAttribute(e, t);
	};
}
function Ve(e, t) {
	return function() {
		this.setAttributeNS(e.space, e.local, t);
	};
}
function He(e, t) {
	return function() {
		var n = t.apply(this, arguments);
		n == null ? this.removeAttribute(e) : this.setAttribute(e, n);
	};
}
function Ue(e, t) {
	return function() {
		var n = t.apply(this, arguments);
		n == null ? this.removeAttributeNS(e.space, e.local) : this.setAttributeNS(e.space, e.local, n);
	};
}
function We(e, t) {
	var n = D(e);
	if (arguments.length < 2) {
		var r = this.node();
		return n.local ? r.getAttributeNS(n.space, n.local) : r.getAttribute(n);
	}
	return this.each((t == null ? n.local ? ze : Re : typeof t == "function" ? n.local ? Ue : He : n.local ? Ve : Be)(n, t));
}
function Ge(e) {
	return e.ownerDocument && e.ownerDocument.defaultView || e.document && e || e.defaultView;
}
function Ke(e) {
	return function() {
		this.style.removeProperty(e);
	};
}
function qe(e, t, n) {
	return function() {
		this.style.setProperty(e, t, n);
	};
}
function Je(e, t, n) {
	return function() {
		var r = t.apply(this, arguments);
		r == null ? this.style.removeProperty(e) : this.style.setProperty(e, r, n);
	};
}
function Ye(e, t, n) {
	return arguments.length > 1 ? this.each((t == null ? Ke : typeof t == "function" ? Je : qe)(e, t, n ?? "")) : Xe(this.node(), e);
}
function Xe(e, t) {
	return e.style.getPropertyValue(t) || Ge(e).getComputedStyle(e, null).getPropertyValue(t);
}
function Ze(e) {
	return function() {
		delete this[e];
	};
}
function Qe(e, t) {
	return function() {
		this[e] = t;
	};
}
function $e(e, t) {
	return function() {
		var n = t.apply(this, arguments);
		n == null ? delete this[e] : this[e] = n;
	};
}
function et(e, t) {
	return arguments.length > 1 ? this.each((t == null ? Ze : typeof t == "function" ? $e : Qe)(e, t)) : this.node()[e];
}
function tt(e) {
	return e.trim().split(/^|\s+/);
}
function nt(e) {
	return e.classList || new rt(e);
}
function rt(e) {
	this._node = e, this._names = tt(e.getAttribute("class") || "");
}
rt.prototype = {
	add: function(e) {
		this._names.indexOf(e) < 0 && (this._names.push(e), this._node.setAttribute("class", this._names.join(" ")));
	},
	remove: function(e) {
		var t = this._names.indexOf(e);
		t >= 0 && (this._names.splice(t, 1), this._node.setAttribute("class", this._names.join(" ")));
	},
	contains: function(e) {
		return this._names.indexOf(e) >= 0;
	}
};
function it(e, t) {
	for (var n = nt(e), r = -1, i = t.length; ++r < i;) n.add(t[r]);
}
function at(e, t) {
	for (var n = nt(e), r = -1, i = t.length; ++r < i;) n.remove(t[r]);
}
function ot(e) {
	return function() {
		it(this, e);
	};
}
function st(e) {
	return function() {
		at(this, e);
	};
}
function ct(e, t) {
	return function() {
		(t.apply(this, arguments) ? it : at)(this, e);
	};
}
function lt(e, t) {
	var n = tt(e + "");
	if (arguments.length < 2) {
		for (var r = nt(this.node()), i = -1, a = n.length; ++i < a;) if (!r.contains(n[i])) return !1;
		return !0;
	}
	return this.each((typeof t == "function" ? ct : t ? ot : st)(n, t));
}
function ut() {
	this.textContent = "";
}
function dt(e) {
	return function() {
		this.textContent = e;
	};
}
function ft(e) {
	return function() {
		var t = e.apply(this, arguments);
		this.textContent = t ?? "";
	};
}
function pt(e) {
	return arguments.length ? this.each(e == null ? ut : (typeof e == "function" ? ft : dt)(e)) : this.node().textContent;
}
function mt() {
	this.innerHTML = "";
}
function ht(e) {
	return function() {
		this.innerHTML = e;
	};
}
function gt(e) {
	return function() {
		var t = e.apply(this, arguments);
		this.innerHTML = t ?? "";
	};
}
function _t(e) {
	return arguments.length ? this.each(e == null ? mt : (typeof e == "function" ? gt : ht)(e)) : this.node().innerHTML;
}
function vt() {
	this.nextSibling && this.parentNode.appendChild(this);
}
function N() {
	return this.each(vt);
}
function yt() {
	this.previousSibling && this.parentNode.insertBefore(this, this.parentNode.firstChild);
}
function bt() {
	return this.each(yt);
}
function xt(e) {
	var t = typeof e == "function" ? e : ee(e);
	return this.select(function() {
		return this.appendChild(t.apply(this, arguments));
	});
}
function St() {
	return null;
}
function Ct(e, t) {
	var n = typeof e == "function" ? e : ee(e), r = t == null ? St : typeof t == "function" ? t : ne(t);
	return this.select(function() {
		return this.insertBefore(n.apply(this, arguments), r.apply(this, arguments) || null);
	});
}
function wt() {
	var e = this.parentNode;
	e && e.removeChild(this);
}
function Tt() {
	return this.each(wt);
}
function Et() {
	var e = this.cloneNode(!1), t = this.parentNode;
	return t ? t.insertBefore(e, this.nextSibling) : e;
}
function Dt() {
	var e = this.cloneNode(!0), t = this.parentNode;
	return t ? t.insertBefore(e, this.nextSibling) : e;
}
function Ot(e) {
	return this.select(e ? Dt : Et);
}
function kt(e) {
	return arguments.length ? this.property("__data__", e) : this.node().__data__;
}
function At(e) {
	return function(t) {
		e.call(this, t, this.__data__);
	};
}
function jt(e) {
	return e.trim().split(/^|\s+/).map(function(e) {
		var t = "", n = e.indexOf(".");
		return n >= 0 && (t = e.slice(n + 1), e = e.slice(0, n)), {
			type: e,
			name: t
		};
	});
}
function Mt(e) {
	return function() {
		var t = this.__on;
		if (t) {
			for (var n = 0, r = -1, i = t.length, a; n < i; ++n) a = t[n], (!e.type || a.type === e.type) && a.name === e.name ? this.removeEventListener(a.type, a.listener, a.options) : t[++r] = a;
			++r ? t.length = r : delete this.__on;
		}
	};
}
function Nt(e, t, n) {
	return function() {
		var r = this.__on, i, a = At(t);
		if (r) {
			for (var o = 0, s = r.length; o < s; ++o) if ((i = r[o]).type === e.type && i.name === e.name) {
				this.removeEventListener(i.type, i.listener, i.options), this.addEventListener(i.type, i.listener = a, i.options = n), i.value = t;
				return;
			}
		}
		this.addEventListener(e.type, a, n), i = {
			type: e.type,
			name: e.name,
			value: t,
			listener: a,
			options: n
		}, r ? r.push(i) : this.__on = [i];
	};
}
function Pt(e, t, n) {
	var r = jt(e + ""), i, a = r.length, o;
	if (arguments.length < 2) {
		var s = this.node().__on;
		if (s) {
			for (var c = 0, l = s.length, u; c < l; ++c) for (i = 0, u = s[c]; i < a; ++i) if ((o = r[i]).type === u.type && o.name === u.name) return u.value;
		}
	} else {
		for (s = t ? Nt : Mt, i = 0; i < a; ++i) this.each(s(r[i], t, n));
		return this;
	}
}
function Ft(e, t, n) {
	var r = Ge(e), i = r.CustomEvent;
	typeof i == "function" ? i = new i(t, n) : (i = r.document.createEvent("Event"), n ? (i.initEvent(t, n.bubbles, n.cancelable), i.detail = n.detail) : i.initEvent(t, !1, !1)), e.dispatchEvent(i);
}
function It(e, t) {
	return function() {
		return Ft(this, e, t);
	};
}
function Lt(e, t) {
	return function() {
		return Ft(this, e, t.apply(this, arguments));
	};
}
function Rt(e, t) {
	return this.each((typeof t == "function" ? Lt : It)(e, t));
}
function* zt() {
	for (var e = this._groups, t = 0, n = e.length; t < n; ++t) for (var r = e[t], i = 0, a = r.length, o; i < a; ++i) (o = r[i]) && (yield o);
}
var Bt = [null];
function P(e, t) {
	this._groups = e, this._parents = t;
}
function Vt() {
	return new P([[document.documentElement]], Bt);
}
function Ht() {
	return this;
}
P.prototype = Vt.prototype = {
	constructor: P,
	select: re,
	selectAll: ce,
	selectChild: me,
	selectChildren: _e,
	filter: ve,
	data: M,
	enter: be,
	exit: Ee,
	join: De,
	merge: Oe,
	selection: Ht,
	order: ke,
	sort: Ae,
	call: Me,
	nodes: Ne,
	node: Pe,
	size: Fe,
	empty: Ie,
	each: Le,
	attr: We,
	style: Ye,
	property: et,
	classed: lt,
	text: pt,
	html: _t,
	raise: N,
	lower: bt,
	append: xt,
	insert: Ct,
	remove: Tt,
	clone: Ot,
	datum: kt,
	on: Pt,
	dispatch: Rt,
	[Symbol.iterator]: zt
};
function Ut(e) {
	return typeof e == "string" ? new P([[document.querySelector(e)]], [document.documentElement]) : new P([[e]], Bt);
}
var Wt = 0;
function Gt() {
	return new Kt();
}
function Kt() {
	this._ = "@" + (++Wt).toString(36);
}
Kt.prototype = Gt.prototype = {
	constructor: Kt,
	get: function(e) {
		for (var t = this._; !(t in e);) if (!(e = e.parentNode)) return;
		return e[t];
	},
	set: function(e, t) {
		return e[this._] = t;
	},
	remove: function(e) {
		return this._ in e && delete e[this._];
	},
	toString: function() {
		return this._;
	}
};
function qt(e) {
	let t;
	for (; t = e.sourceEvent;) e = t;
	return e;
}
function Jt(e, t) {
	if (e = qt(e), t === void 0 && (t = e.currentTarget), t) {
		var n = t.ownerSVGElement || t;
		if (n.createSVGPoint) {
			var r = n.createSVGPoint();
			return r.x = e.clientX, r.y = e.clientY, r = r.matrixTransform(t.getScreenCTM().inverse()), [r.x, r.y];
		}
		if (t.getBoundingClientRect) {
			var i = t.getBoundingClientRect();
			return [e.clientX - i.left - t.clientLeft, e.clientY - i.top - t.clientTop];
		}
	}
	return [e.pageX, e.pageY];
}
// node_modules/d3-dispatch/dist/d3-dispatch.mjs
var Yt = { value: () => {} };
function Xt() {
	for (var e = 0, t = arguments.length, n = {}, r; e < t; ++e) {
		if (!(r = arguments[e] + "") || r in n || /[\s.]/.test(r)) throw Error("illegal type: " + r);
		n[r] = [];
	}
	return new Zt(n);
}
function Zt(e) {
	this._ = e;
}
function Qt(e, t) {
	return e.trim().split(/^|\s+/).map(function(e) {
		var n = "", r = e.indexOf(".");
		if (r >= 0 && (n = e.slice(r + 1), e = e.slice(0, r)), e && !t.hasOwnProperty(e)) throw Error("unknown type: " + e);
		return {
			type: e,
			name: n
		};
	});
}
Zt.prototype = Xt.prototype = {
	constructor: Zt,
	on: function(e, t) {
		var n = this._, r = Qt(e + "", n), i, a = -1, o = r.length;
		if (arguments.length < 2) {
			for (; ++a < o;) if ((i = (e = r[a]).type) && (i = $t(n[i], e.name))) return i;
		} else {
			if (t != null && typeof t != "function") throw Error("invalid callback: " + t);
			for (; ++a < o;) if (i = (e = r[a]).type) n[i] = en(n[i], e.name, t);
			else if (t == null) for (i in n) n[i] = en(n[i], e.name, null);
			return this;
		}
	},
	copy: function() {
		var e = {}, t = this._;
		for (var n in t) e[n] = t[n].slice();
		return new Zt(e);
	},
	call: function(e, t) {
		if ((i = arguments.length - 2) > 0) for (var n = Array(i), r = 0, i, a; r < i; ++r) n[r] = arguments[r + 2];
		if (!this._.hasOwnProperty(e)) throw Error("unknown type: " + e);
		for (a = this._[e], r = 0, i = a.length; r < i; ++r) a[r].value.apply(t, n);
	},
	apply: function(e, t, n) {
		if (!this._.hasOwnProperty(e)) throw Error("unknown type: " + e);
		for (var r = this._[e], i = 0, a = r.length; i < a; ++i) r[i].value.apply(t, n);
	}
};
function $t(e, t) {
	for (var n = 0, r = e.length, i; n < r; ++n) if ((i = e[n]).name === t) return i.value;
}
function en(e, t, n) {
	for (var r = 0, i = e.length; r < i; ++r) if (e[r].name === t) {
		e[r] = Yt, e = e.slice(0, r).concat(e.slice(r + 1));
		break;
	}
	return n != null && e.push({
		name: t,
		value: n
	}), e;
}
// node_modules/d3-color/dist/d3-color.mjs
function tn(e, t, n) {
	e.prototype = t.prototype = n, n.constructor = e;
}
function nn(e, t) {
	var n = Object.create(e.prototype);
	for (var r in t) n[r] = t[r];
	return n;
}
function F() {}
var rn = .7, an = 1 / rn, on = "\\s*([+-]?\\d+)\\s*", sn = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*", cn = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*", ln = /^#([0-9a-f]{3,8})$/, un = RegExp(`^rgb\\(${on},${on},${on}\\)$`), dn = RegExp(`^rgb\\(${cn},${cn},${cn}\\)$`), fn = RegExp(`^rgba\\(${on},${on},${on},${sn}\\)$`), pn = RegExp(`^rgba\\(${cn},${cn},${cn},${sn}\\)$`), mn = RegExp(`^hsl\\(${sn},${cn},${cn}\\)$`), hn = RegExp(`^hsla\\(${sn},${cn},${cn},${sn}\\)$`), gn = {
	aliceblue: 15792383,
	antiquewhite: 16444375,
	aqua: 65535,
	aquamarine: 8388564,
	azure: 15794175,
	beige: 16119260,
	bisque: 16770244,
	black: 0,
	blanchedalmond: 16772045,
	blue: 255,
	blueviolet: 9055202,
	brown: 10824234,
	burlywood: 14596231,
	cadetblue: 6266528,
	chartreuse: 8388352,
	chocolate: 13789470,
	coral: 16744272,
	cornflowerblue: 6591981,
	cornsilk: 16775388,
	crimson: 14423100,
	cyan: 65535,
	darkblue: 139,
	darkcyan: 35723,
	darkgoldenrod: 12092939,
	darkgray: 11119017,
	darkgreen: 25600,
	darkgrey: 11119017,
	darkkhaki: 12433259,
	darkmagenta: 9109643,
	darkolivegreen: 5597999,
	darkorange: 16747520,
	darkorchid: 10040012,
	darkred: 9109504,
	darksalmon: 15308410,
	darkseagreen: 9419919,
	darkslateblue: 4734347,
	darkslategray: 3100495,
	darkslategrey: 3100495,
	darkturquoise: 52945,
	darkviolet: 9699539,
	deeppink: 16716947,
	deepskyblue: 49151,
	dimgray: 6908265,
	dimgrey: 6908265,
	dodgerblue: 2003199,
	firebrick: 11674146,
	floralwhite: 16775920,
	forestgreen: 2263842,
	fuchsia: 16711935,
	gainsboro: 14474460,
	ghostwhite: 16316671,
	gold: 16766720,
	goldenrod: 14329120,
	gray: 8421504,
	green: 32768,
	greenyellow: 11403055,
	grey: 8421504,
	honeydew: 15794160,
	hotpink: 16738740,
	indianred: 13458524,
	indigo: 4915330,
	ivory: 16777200,
	khaki: 15787660,
	lavender: 15132410,
	lavenderblush: 16773365,
	lawngreen: 8190976,
	lemonchiffon: 16775885,
	lightblue: 11393254,
	lightcoral: 15761536,
	lightcyan: 14745599,
	lightgoldenrodyellow: 16448210,
	lightgray: 13882323,
	lightgreen: 9498256,
	lightgrey: 13882323,
	lightpink: 16758465,
	lightsalmon: 16752762,
	lightseagreen: 2142890,
	lightskyblue: 8900346,
	lightslategray: 7833753,
	lightslategrey: 7833753,
	lightsteelblue: 11584734,
	lightyellow: 16777184,
	lime: 65280,
	limegreen: 3329330,
	linen: 16445670,
	magenta: 16711935,
	maroon: 8388608,
	mediumaquamarine: 6737322,
	mediumblue: 205,
	mediumorchid: 12211667,
	mediumpurple: 9662683,
	mediumseagreen: 3978097,
	mediumslateblue: 8087790,
	mediumspringgreen: 64154,
	mediumturquoise: 4772300,
	mediumvioletred: 13047173,
	midnightblue: 1644912,
	mintcream: 16121850,
	mistyrose: 16770273,
	moccasin: 16770229,
	navajowhite: 16768685,
	navy: 128,
	oldlace: 16643558,
	olive: 8421376,
	olivedrab: 7048739,
	orange: 16753920,
	orangered: 16729344,
	orchid: 14315734,
	palegoldenrod: 15657130,
	palegreen: 10025880,
	paleturquoise: 11529966,
	palevioletred: 14381203,
	papayawhip: 16773077,
	peachpuff: 16767673,
	peru: 13468991,
	pink: 16761035,
	plum: 14524637,
	powderblue: 11591910,
	purple: 8388736,
	rebeccapurple: 6697881,
	red: 16711680,
	rosybrown: 12357519,
	royalblue: 4286945,
	saddlebrown: 9127187,
	salmon: 16416882,
	sandybrown: 16032864,
	seagreen: 3050327,
	seashell: 16774638,
	sienna: 10506797,
	silver: 12632256,
	skyblue: 8900331,
	slateblue: 6970061,
	slategray: 7372944,
	slategrey: 7372944,
	snow: 16775930,
	springgreen: 65407,
	steelblue: 4620980,
	tan: 13808780,
	teal: 32896,
	thistle: 14204888,
	tomato: 16737095,
	turquoise: 4251856,
	violet: 15631086,
	wheat: 16113331,
	white: 16777215,
	whitesmoke: 16119285,
	yellow: 16776960,
	yellowgreen: 10145074
};
tn(F, xn, {
	copy(e) {
		return Object.assign(new this.constructor(), this, e);
	},
	displayable() {
		return this.rgb().displayable();
	},
	hex: _n,
	formatHex: _n,
	formatHex8: vn,
	formatHsl: yn,
	formatRgb: bn,
	toString: bn
});
function _n() {
	return this.rgb().formatHex();
}
function vn() {
	return this.rgb().formatHex8();
}
function yn() {
	return Nn(this).formatHsl();
}
function bn() {
	return this.rgb().formatRgb();
}
function xn(e) {
	var t, n;
	return e = (e + "").trim().toLowerCase(), (t = ln.exec(e)) ? (n = t[1].length, t = parseInt(t[1], 16), n === 6 ? Sn(t) : n === 3 ? new I(t >> 8 & 15 | t >> 4 & 240, t >> 4 & 15 | t & 240, (t & 15) << 4 | t & 15, 1) : n === 8 ? Cn(t >> 24 & 255, t >> 16 & 255, t >> 8 & 255, (t & 255) / 255) : n === 4 ? Cn(t >> 12 & 15 | t >> 8 & 240, t >> 8 & 15 | t >> 4 & 240, t >> 4 & 15 | t & 240, ((t & 15) << 4 | t & 15) / 255) : null) : (t = un.exec(e)) ? new I(t[1], t[2], t[3], 1) : (t = dn.exec(e)) ? new I(t[1] * 255 / 100, t[2] * 255 / 100, t[3] * 255 / 100, 1) : (t = fn.exec(e)) ? Cn(t[1], t[2], t[3], t[4]) : (t = pn.exec(e)) ? Cn(t[1] * 255 / 100, t[2] * 255 / 100, t[3] * 255 / 100, t[4]) : (t = mn.exec(e)) ? Mn(t[1], t[2] / 100, t[3] / 100, 1) : (t = hn.exec(e)) ? Mn(t[1], t[2] / 100, t[3] / 100, t[4]) : gn.hasOwnProperty(e) ? Sn(gn[e]) : e === "transparent" ? new I(NaN, NaN, NaN, 0) : null;
}
function Sn(e) {
	return new I(e >> 16 & 255, e >> 8 & 255, e & 255, 1);
}
function Cn(e, t, n, r) {
	return r <= 0 && (e = t = n = NaN), new I(e, t, n, r);
}
function wn(e) {
	return e instanceof F || (e = xn(e)), e ? (e = e.rgb(), new I(e.r, e.g, e.b, e.opacity)) : new I();
}
function Tn(e, t, n, r) {
	return arguments.length === 1 ? wn(e) : new I(e, t, n, r ?? 1);
}
function I(e, t, n, r) {
	this.r = +e, this.g = +t, this.b = +n, this.opacity = +r;
}
tn(I, Tn, nn(F, {
	brighter(e) {
		return e = e == null ? an : an ** +e, new I(this.r * e, this.g * e, this.b * e, this.opacity);
	},
	darker(e) {
		return e = e == null ? rn : rn ** +e, new I(this.r * e, this.g * e, this.b * e, this.opacity);
	},
	rgb() {
		return this;
	},
	clamp() {
		return new I(An(this.r), An(this.g), An(this.b), kn(this.opacity));
	},
	displayable() {
		return -.5 <= this.r && this.r < 255.5 && -.5 <= this.g && this.g < 255.5 && -.5 <= this.b && this.b < 255.5 && 0 <= this.opacity && this.opacity <= 1;
	},
	hex: En,
	formatHex: En,
	formatHex8: Dn,
	formatRgb: On,
	toString: On
}));
function En() {
	return `#${jn(this.r)}${jn(this.g)}${jn(this.b)}`;
}
function Dn() {
	return `#${jn(this.r)}${jn(this.g)}${jn(this.b)}${jn((isNaN(this.opacity) ? 1 : this.opacity) * 255)}`;
}
function On() {
	let e = kn(this.opacity);
	return `${e === 1 ? "rgb(" : "rgba("}${An(this.r)}, ${An(this.g)}, ${An(this.b)}${e === 1 ? ")" : `, ${e})`}`;
}
function kn(e) {
	return isNaN(e) ? 1 : Math.max(0, Math.min(1, e));
}
function An(e) {
	return Math.max(0, Math.min(255, Math.round(e) || 0));
}
function jn(e) {
	return e = An(e), (e < 16 ? "0" : "") + e.toString(16);
}
function Mn(e, t, n, r) {
	return r <= 0 ? e = t = n = NaN : n <= 0 || n >= 1 ? e = t = NaN : t <= 0 && (e = NaN), new Fn(e, t, n, r);
}
function Nn(e) {
	if (e instanceof Fn) return new Fn(e.h, e.s, e.l, e.opacity);
	if (e instanceof F || (e = xn(e)), !e) return new Fn();
	if (e instanceof Fn) return e;
	e = e.rgb();
	var t = e.r / 255, n = e.g / 255, r = e.b / 255, i = Math.min(t, n, r), a = Math.max(t, n, r), o = NaN, s = a - i, c = (a + i) / 2;
	return s ? (o = t === a ? (n - r) / s + (n < r) * 6 : n === a ? (r - t) / s + 2 : (t - n) / s + 4, s /= c < .5 ? a + i : 2 - a - i, o *= 60) : s = c > 0 && c < 1 ? 0 : o, new Fn(o, s, c, e.opacity);
}
function Pn(e, t, n, r) {
	return arguments.length === 1 ? Nn(e) : new Fn(e, t, n, r ?? 1);
}
function Fn(e, t, n, r) {
	this.h = +e, this.s = +t, this.l = +n, this.opacity = +r;
}
tn(Fn, Pn, nn(F, {
	brighter(e) {
		return e = e == null ? an : an ** +e, new Fn(this.h, this.s, this.l * e, this.opacity);
	},
	darker(e) {
		return e = e == null ? rn : rn ** +e, new Fn(this.h, this.s, this.l * e, this.opacity);
	},
	rgb() {
		var e = this.h % 360 + (this.h < 0) * 360, t = isNaN(e) || isNaN(this.s) ? 0 : this.s, n = this.l, r = n + (n < .5 ? n : 1 - n) * t, i = 2 * n - r;
		return new I(Rn(e >= 240 ? e - 240 : e + 120, i, r), Rn(e, i, r), Rn(e < 120 ? e + 240 : e - 120, i, r), this.opacity);
	},
	clamp() {
		return new Fn(In(this.h), Ln(this.s), Ln(this.l), kn(this.opacity));
	},
	displayable() {
		return (0 <= this.s && this.s <= 1 || isNaN(this.s)) && 0 <= this.l && this.l <= 1 && 0 <= this.opacity && this.opacity <= 1;
	},
	formatHsl() {
		let e = kn(this.opacity);
		return `${e === 1 ? "hsl(" : "hsla("}${In(this.h)}, ${Ln(this.s) * 100}%, ${Ln(this.l) * 100}%${e === 1 ? ")" : `, ${e})`}`;
	}
}));
function In(e) {
	return e = (e || 0) % 360, e < 0 ? e + 360 : e;
}
function Ln(e) {
	return Math.max(0, Math.min(1, e || 0));
}
function Rn(e, t, n) {
	return (e < 60 ? t + (n - t) * e / 60 : e < 180 ? n : e < 240 ? t + (n - t) * (240 - e) / 60 : t) * 255;
}
var zn = Math.PI / 180, Bn = 180 / Math.PI, Vn = 18, Hn = .96422, Un = 1, Wn = .82521, Gn = 4 / 29, Kn = 6 / 29, qn = 3 * Kn * Kn, Jn = Kn * Kn * Kn;
function Yn(e) {
	if (e instanceof Zn) return new Zn(e.l, e.a, e.b, e.opacity);
	if (e instanceof ir) return ar(e);
	e instanceof I || (e = wn(e));
	var t = tr(e.r), n = tr(e.g), r = tr(e.b), i = Qn((.2225045 * t + .7168786 * n + .0606169 * r) / Un), a, o;
	return t === n && n === r ? a = o = i : (a = Qn((.4360747 * t + .3850649 * n + .1430804 * r) / Hn), o = Qn((.0139322 * t + .0971045 * n + .7141733 * r) / Wn)), new Zn(116 * i - 16, 500 * (a - i), 200 * (i - o), e.opacity);
}
function Xn(e, t, n, r) {
	return arguments.length === 1 ? Yn(e) : new Zn(e, t, n, r ?? 1);
}
function Zn(e, t, n, r) {
	this.l = +e, this.a = +t, this.b = +n, this.opacity = +r;
}
tn(Zn, Xn, nn(F, {
	brighter(e) {
		return new Zn(this.l + Vn * (e ?? 1), this.a, this.b, this.opacity);
	},
	darker(e) {
		return new Zn(this.l - Vn * (e ?? 1), this.a, this.b, this.opacity);
	},
	rgb() {
		var e = (this.l + 16) / 116, t = isNaN(this.a) ? e : e + this.a / 500, n = isNaN(this.b) ? e : e - this.b / 200;
		return t = Hn * $n(t), e = Un * $n(e), n = Wn * $n(n), new I(er(3.1338561 * t - 1.6168667 * e - .4906146 * n), er(-.9787684 * t + 1.9161415 * e + .033454 * n), er(.0719453 * t - .2289914 * e + 1.4052427 * n), this.opacity);
	}
}));
function Qn(e) {
	return e > Jn ? e ** (1 / 3) : e / qn + Gn;
}
function $n(e) {
	return e > Kn ? e * e * e : qn * (e - Gn);
}
function er(e) {
	return 255 * (e <= .0031308 ? 12.92 * e : 1.055 * e ** (1 / 2.4) - .055);
}
function tr(e) {
	return (e /= 255) <= .04045 ? e / 12.92 : ((e + .055) / 1.055) ** 2.4;
}
function nr(e) {
	if (e instanceof ir) return new ir(e.h, e.c, e.l, e.opacity);
	if (e instanceof Zn || (e = Yn(e)), e.a === 0 && e.b === 0) return new ir(NaN, 0 < e.l && e.l < 100 ? 0 : NaN, e.l, e.opacity);
	var t = Math.atan2(e.b, e.a) * Bn;
	return new ir(t < 0 ? t + 360 : t, Math.sqrt(e.a * e.a + e.b * e.b), e.l, e.opacity);
}
function rr(e, t, n, r) {
	return arguments.length === 1 ? nr(e) : new ir(e, t, n, r ?? 1);
}
function ir(e, t, n, r) {
	this.h = +e, this.c = +t, this.l = +n, this.opacity = +r;
}
function ar(e) {
	if (isNaN(e.h)) return new Zn(e.l, 0, 0, e.opacity);
	var t = e.h * zn;
	return new Zn(e.l, Math.cos(t) * e.c, Math.sin(t) * e.c, e.opacity);
}
tn(ir, rr, nn(F, {
	brighter(e) {
		return new ir(this.h, this.c, this.l + Vn * (e ?? 1), this.opacity);
	},
	darker(e) {
		return new ir(this.h, this.c, this.l - Vn * (e ?? 1), this.opacity);
	},
	rgb() {
		return ar(this).rgb();
	}
}));
var or = -.14861, sr = 1.78277, cr = -.29227, lr = -.90649, ur = 1.97294, dr = ur * lr, fr = ur * sr, pr = sr * cr - lr * or;
function mr(e) {
	if (e instanceof gr) return new gr(e.h, e.s, e.l, e.opacity);
	e instanceof I || (e = wn(e));
	var t = e.r / 255, n = e.g / 255, r = e.b / 255, i = (pr * r + dr * t - fr * n) / (pr + dr - fr), a = r - i, o = (ur * (n - i) - cr * a) / lr, s = Math.sqrt(o * o + a * a) / (ur * i * (1 - i)), c = s ? Math.atan2(o, a) * Bn - 120 : NaN;
	return new gr(c < 0 ? c + 360 : c, s, i, e.opacity);
}
function hr(e, t, n, r) {
	return arguments.length === 1 ? mr(e) : new gr(e, t, n, r ?? 1);
}
function gr(e, t, n, r) {
	this.h = +e, this.s = +t, this.l = +n, this.opacity = +r;
}
tn(gr, hr, nn(F, {
	brighter(e) {
		return e = e == null ? an : an ** +e, new gr(this.h, this.s, this.l * e, this.opacity);
	},
	darker(e) {
		return e = e == null ? rn : rn ** +e, new gr(this.h, this.s, this.l * e, this.opacity);
	},
	rgb() {
		var e = isNaN(this.h) ? 0 : (this.h + 120) * zn, t = +this.l, n = isNaN(this.s) ? 0 : this.s * t * (1 - t), r = Math.cos(e), i = Math.sin(e);
		return new I(255 * (t + n * (or * r + sr * i)), 255 * (t + n * (cr * r + lr * i)), 255 * (t + ur * r * n), this.opacity);
	}
}));
// node_modules/d3-interpolate/dist/d3-interpolate.mjs
function _r(e, t, n, r, i) {
	var a = e * e, o = a * e;
	return ((1 - 3 * e + 3 * a - o) * t + (4 - 6 * a + 3 * o) * n + (1 + 3 * e + 3 * a - 3 * o) * r + o * i) / 6;
}
function vr(e) {
	var t = e.length - 1;
	return function(n) {
		var r = n <= 0 ? n = 0 : n >= 1 ? (n = 1, t - 1) : Math.floor(n * t), i = e[r], a = e[r + 1], o = r > 0 ? e[r - 1] : 2 * i - a, s = r < t - 1 ? e[r + 2] : 2 * a - i;
		return _r((n - r / t) * t, o, i, a, s);
	};
}
var yr = (e) => () => e;
function br(e, t) {
	return function(n) {
		return e + n * t;
	};
}
function xr(e, t, n) {
	return e **= +n, t = t ** +n - e, n = 1 / n, function(r) {
		return (e + r * t) ** +n;
	};
}
function Sr(e, t) {
	var n = t - e;
	return n ? br(e, n > 180 || n < -180 ? n - 360 * Math.round(n / 360) : n) : yr(isNaN(e) ? t : e);
}
function Cr(e) {
	return (e = +e) == 1 ? wr : function(t, n) {
		return n - t ? xr(t, n, e) : yr(isNaN(t) ? n : t);
	};
}
function wr(e, t) {
	var n = t - e;
	return n ? br(e, n) : yr(isNaN(e) ? t : e);
}
var Tr = (function e(t) {
	var n = Cr(t);
	function r(e, t) {
		var r = n((e = Tn(e)).r, (t = Tn(t)).r), i = n(e.g, t.g), a = n(e.b, t.b), o = wr(e.opacity, t.opacity);
		return function(t) {
			return e.r = r(t), e.g = i(t), e.b = a(t), e.opacity = o(t), e + "";
		};
	}
	return r.gamma = e, r;
})(1);
function Er(e) {
	return function(t) {
		for (var n = t.length, r = Array(n), i = Array(n), a = Array(n), o = 0, s; o < n; ++o) s = Tn(t[o]), r[o] = s.r || 0, i[o] = s.g || 0, a[o] = s.b || 0;
		return r = e(r), i = e(i), a = e(a), s.opacity = 1, function(e) {
			return s.r = r(e), s.g = i(e), s.b = a(e), s + "";
		};
	};
}
var Dr = Er(vr);
function Or(e, t) {
	return e = +e, t = +t, function(n) {
		return e * (1 - n) + t * n;
	};
}
var kr = /[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g, Ar = new RegExp(kr.source, "g");
function jr(e) {
	return function() {
		return e;
	};
}
function Mr(e) {
	return function(t) {
		return e(t) + "";
	};
}
function Nr(e, t) {
	var n = kr.lastIndex = Ar.lastIndex = 0, r, i, a, o = -1, s = [], c = [];
	for (e += "", t += ""; (r = kr.exec(e)) && (i = Ar.exec(t));) (a = i.index) > n && (a = t.slice(n, a), s[o] ? s[o] += a : s[++o] = a), (r = r[0]) === (i = i[0]) ? s[o] ? s[o] += i : s[++o] = i : (s[++o] = null, c.push({
		i: o,
		x: Or(r, i)
	})), n = Ar.lastIndex;
	return n < t.length && (a = t.slice(n), s[o] ? s[o] += a : s[++o] = a), s.length < 2 ? c[0] ? Mr(c[0].x) : jr(t) : (t = c.length, function(e) {
		for (var n = 0, r; n < t; ++n) s[(r = c[n]).i] = r.x(e);
		return s.join("");
	});
}
var Pr = 180 / Math.PI, Fr = {
	translateX: 0,
	translateY: 0,
	rotate: 0,
	skewX: 0,
	scaleX: 1,
	scaleY: 1
};
function Ir(e, t, n, r, i, a) {
	var o, s, c;
	return (o = Math.sqrt(e * e + t * t)) && (e /= o, t /= o), (c = e * n + t * r) && (n -= e * c, r -= t * c), (s = Math.sqrt(n * n + r * r)) && (n /= s, r /= s, c /= s), e * r < t * n && (e = -e, t = -t, c = -c, o = -o), {
		translateX: i,
		translateY: a,
		rotate: Math.atan2(t, e) * Pr,
		skewX: Math.atan(c) * Pr,
		scaleX: o,
		scaleY: s
	};
}
var Lr;
function Rr(e) {
	let t = new (typeof DOMMatrix == "function" ? DOMMatrix : WebKitCSSMatrix)(e + "");
	return t.isIdentity ? Fr : Ir(t.a, t.b, t.c, t.d, t.e, t.f);
}
function zr(e) {
	return e == null || (Lr ||= document.createElementNS("http://www.w3.org/2000/svg", "g"), Lr.setAttribute("transform", e), !(e = Lr.transform.baseVal.consolidate())) ? Fr : (e = e.matrix, Ir(e.a, e.b, e.c, e.d, e.e, e.f));
}
function Br(e, t, n, r) {
	function i(e) {
		return e.length ? e.pop() + " " : "";
	}
	function a(e, r, i, a, o, s) {
		if (e !== i || r !== a) {
			var c = o.push("translate(", null, t, null, n);
			s.push({
				i: c - 4,
				x: Or(e, i)
			}, {
				i: c - 2,
				x: Or(r, a)
			});
		} else (i || a) && o.push("translate(" + i + t + a + n);
	}
	function o(e, t, n, a) {
		e === t ? t && n.push(i(n) + "rotate(" + t + r) : (e - t > 180 ? t += 360 : t - e > 180 && (e += 360), a.push({
			i: n.push(i(n) + "rotate(", null, r) - 2,
			x: Or(e, t)
		}));
	}
	function s(e, t, n, a) {
		e === t ? t && n.push(i(n) + "skewX(" + t + r) : a.push({
			i: n.push(i(n) + "skewX(", null, r) - 2,
			x: Or(e, t)
		});
	}
	function c(e, t, n, r, a, o) {
		if (e !== n || t !== r) {
			var s = a.push(i(a) + "scale(", null, ",", null, ")");
			o.push({
				i: s - 4,
				x: Or(e, n)
			}, {
				i: s - 2,
				x: Or(t, r)
			});
		} else (n !== 1 || r !== 1) && a.push(i(a) + "scale(" + n + "," + r + ")");
	}
	return function(t, n) {
		var r = [], i = [];
		return t = e(t), n = e(n), a(t.translateX, t.translateY, n.translateX, n.translateY, r, i), o(t.rotate, n.rotate, r, i), s(t.skewX, n.skewX, r, i), c(t.scaleX, t.scaleY, n.scaleX, n.scaleY, r, i), t = n = null, function(e) {
			for (var t = -1, n = i.length, a; ++t < n;) r[(a = i[t]).i] = a.x(e);
			return r.join("");
		};
	};
}
var Vr = Br(Rr, "px, ", "px)", "deg)"), Hr = Br(zr, ", ", ")", ")"), Ur = 1e-12;
function Wr(e) {
	return ((e = Math.exp(e)) + 1 / e) / 2;
}
function Gr(e) {
	return ((e = Math.exp(e)) - 1 / e) / 2;
}
function Kr(e) {
	return ((e = Math.exp(2 * e)) - 1) / (e + 1);
}
var qr = (function e(t, n, r) {
	function i(e, i) {
		var a = e[0], o = e[1], s = e[2], c = i[0], l = i[1], u = i[2], d = c - a, f = l - o, p = d * d + f * f, m, h;
		if (p < Ur) h = Math.log(u / s) / t, m = function(e) {
			return [
				a + e * d,
				o + e * f,
				s * Math.exp(t * e * h)
			];
		};
		else {
			var g = Math.sqrt(p), _ = (u * u - s * s + r * p) / (2 * s * n * g), v = (u * u - s * s - r * p) / (2 * u * n * g), y = Math.log(Math.sqrt(_ * _ + 1) - _);
			h = (Math.log(Math.sqrt(v * v + 1) - v) - y) / t, m = function(e) {
				var r = e * h, i = Wr(y), c = s / (n * g) * (i * Kr(t * r + y) - Gr(y));
				return [
					a + c * d,
					o + c * f,
					s * i / Wr(t * r + y)
				];
			};
		}
		return m.duration = Math.abs(h) * 1e3 * t / Math.SQRT2, m;
	}
	return i.rho = function(t) {
		var n = Math.max(.001, +t), r = n * n;
		return e(n, r, r * r);
	}, i;
})(Math.SQRT2, 2, 4);
function Jr(e) {
	return (function t(n) {
		n = +n;
		function r(t, r) {
			var i = e((t = hr(t)).h, (r = hr(r)).h), a = wr(t.s, r.s), o = wr(t.l, r.l), s = wr(t.opacity, r.opacity);
			return function(e) {
				return t.h = i(e), t.s = a(e), t.l = o(e ** +n), t.opacity = s(e), t + "";
			};
		}
		return r.gamma = t, r;
	})(1);
}
Jr(Sr);
var Yr = Jr(wr), Xr = 0, Zr = 0, Qr = 0, $r = 1e3, ei, ti, ni = 0, ri = 0, ii = 0, ai = typeof performance == "object" && performance.now ? performance : Date, oi = typeof window == "object" && window.requestAnimationFrame ? window.requestAnimationFrame.bind(window) : function(e) {
	setTimeout(e, 17);
};
function si() {
	return ri ||= (oi(ci), ai.now() + ii);
}
function ci() {
	ri = 0;
}
function li() {
	this._call = this._time = this._next = null;
}
li.prototype = ui.prototype = {
	constructor: li,
	restart: function(e, t, n) {
		if (typeof e != "function") throw TypeError("callback is not a function");
		n = (n == null ? si() : +n) + (t == null ? 0 : +t), !this._next && ti !== this && (ti ? ti._next = this : ei = this, ti = this), this._call = e, this._time = n, hi();
	},
	stop: function() {
		this._call && (this._call = null, this._time = Infinity, hi());
	}
};
function ui(e, t, n) {
	var r = new li();
	return r.restart(e, t, n), r;
}
function di() {
	si(), ++Xr;
	for (var e = ei, t; e;) (t = ri - e._time) >= 0 && e._call.call(void 0, t), e = e._next;
	--Xr;
}
function fi() {
	ri = (ni = ai.now()) + ii, Xr = Zr = 0;
	try {
		di();
	} finally {
		Xr = 0, mi(), ri = 0;
	}
}
function pi() {
	var e = ai.now(), t = e - ni;
	t > $r && (ii -= t, ni = e);
}
function mi() {
	for (var e, t = ei, n, r = Infinity; t;) t._call ? (r > t._time && (r = t._time), e = t, t = t._next) : (n = t._next, t._next = null, t = e ? e._next = n : ei = n);
	ti = e, hi(r);
}
function hi(e) {
	Xr || (Zr &&= clearTimeout(Zr), e - ri > 24 ? (e < Infinity && (Zr = setTimeout(fi, Math.ceil(e - ai.now() - ii) + 1)), Qr &&= clearInterval(Qr)) : (Qr ||= (ni = ai.now(), setInterval(pi, $r)), Xr = 1, oi(fi)));
}
function gi(e, t, n) {
	var r = new li();
	return t = t == null ? 0 : +t, r.restart((n) => {
		r.stop(), e(n + t);
	}, t, n), r;
}
// node_modules/d3-array/dist/d3-array.mjs
function _i(e, t) {
	return e == null || t == null ? NaN : e < t ? -1 : e > t ? 1 : e >= t ? 0 : NaN;
}
function vi(e, t) {
	return e == null || t == null ? NaN : t < e ? -1 : t > e ? 1 : t >= e ? 0 : NaN;
}
function yi(e) {
	let t, n, r;
	e.length === 2 ? (t = e === _i || e === vi ? e : bi, n = e, r = e) : (t = _i, n = (t, n) => _i(e(t), n), r = (t, n) => e(t) - n);
	function i(e, r, i = 0, a = e.length) {
		if (i < a) {
			if (t(r, r) !== 0) return a;
			do {
				let t = i + a >>> 1;
				n(e[t], r) < 0 ? i = t + 1 : a = t;
			} while (i < a);
		}
		return i;
	}
	function a(e, r, i = 0, a = e.length) {
		if (i < a) {
			if (t(r, r) !== 0) return a;
			do {
				let t = i + a >>> 1;
				n(e[t], r) <= 0 ? i = t + 1 : a = t;
			} while (i < a);
		}
		return i;
	}
	function o(e, t, n = 0, a = e.length) {
		let o = i(e, t, n, a - 1);
		return o > n && r(e[o - 1], t) > -r(e[o], t) ? o - 1 : o;
	}
	return {
		left: i,
		center: o,
		right: a
	};
}
function bi() {
	return 0;
}
function xi(e) {
	return e === null ? NaN : +e;
}
var Si = yi(_i);
Si.right, Si.left, yi(xi).center;
var Ci = class extends Map {
	constructor(e, t = Di) {
		if (super(), Object.defineProperties(this, {
			_intern: { value: /* @__PURE__ */ new Map() },
			_key: { value: t }
		}), e != null) for (let [t, n] of e) this.set(t, n);
	}
	get(e) {
		return super.get(wi(this, e));
	}
	has(e) {
		return super.has(wi(this, e));
	}
	set(e, t) {
		return super.set(Ti(this, e), t);
	}
	delete(e) {
		return super.delete(Ei(this, e));
	}
};
function wi({ _intern: e, _key: t }, n) {
	let r = t(n);
	return e.has(r) ? e.get(r) : n;
}
function Ti({ _intern: e, _key: t }, n) {
	let r = t(n);
	return e.has(r) ? e.get(r) : (e.set(r, n), n);
}
function Ei({ _intern: e, _key: t }, n) {
	let r = t(n);
	return e.has(r) && (n = e.get(r), e.delete(r)), n;
}
function Di(e) {
	return typeof e == "object" && e ? e.valueOf() : e;
}
Array.prototype.slice;
function Oi(e, t) {
	let n;
	if (t === void 0) for (let t of e) t != null && (n < t || n === void 0 && t >= t) && (n = t);
	else {
		let r = -1;
		for (let i of e) (i = t(i, ++r, e)) != null && (n < i || n === void 0 && i >= i) && (n = i);
	}
	return n;
}
function ki(e, t) {
	let n;
	if (t === void 0) for (let t of e) t != null && (n > t || n === void 0 && t >= t) && (n = t);
	else {
		let r = -1;
		for (let i of e) (i = t(i, ++r, e)) != null && (n > i || n === void 0 && i >= i) && (n = i);
	}
	return n;
}
function Ai(e, t) {
	let n = 0;
	if (t === void 0) for (let t of e) (t = +t) && (n += t);
	else {
		let r = -1;
		for (let i of e) (i = +t(i, ++r, e)) && (n += i);
	}
	return n;
}
// node_modules/lodash-es/_freeGlobal.js
var ji = typeof global == "object" && global && global.Object === Object && global, Mi = typeof self == "object" && self && self.Object === Object && self, Ni = ji || Mi || Function("return this")(), Pi = Ni.Symbol, Fi = Object.prototype, Ii = Fi.hasOwnProperty, Li = Fi.toString, Ri = Pi ? Pi.toStringTag : void 0;
function zi(e) {
	var t = Ii.call(e, Ri), n = e[Ri];
	try {
		e[Ri] = void 0;
		var r = !0;
	} catch {}
	var i = Li.call(e);
	return r && (t ? e[Ri] = n : delete e[Ri]), i;
}
// node_modules/lodash-es/_objectToString.js
var Bi = Object.prototype.toString;
function Vi(e) {
	return Bi.call(e);
}
// node_modules/lodash-es/_baseGetTag.js
var Hi = "[object Null]", Ui = "[object Undefined]", Wi = Pi ? Pi.toStringTag : void 0;
function Gi(e) {
	return e == null ? e === void 0 ? Ui : Hi : Wi && Wi in Object(e) ? zi(e) : Vi(e);
}
// node_modules/lodash-es/isObjectLike.js
function Ki(e) {
	return typeof e == "object" && !!e;
}
// node_modules/lodash-es/isSymbol.js
var qi = "[object Symbol]";
function Ji(e) {
	return typeof e == "symbol" || Ki(e) && Gi(e) == qi;
}
// node_modules/lodash-es/_trimmedEndIndex.js
var Yi = /\s/;
function Xi(e) {
	for (var t = e.length; t-- && Yi.test(e.charAt(t)););
	return t;
}
// node_modules/lodash-es/_baseTrim.js
var Zi = /^\s+/;
function Qi(e) {
	return e && e.slice(0, Xi(e) + 1).replace(Zi, "");
}
// node_modules/lodash-es/isObject.js
function $i(e) {
	var t = typeof e;
	return e != null && (t == "object" || t == "function");
}
// node_modules/lodash-es/toNumber.js
var ea = NaN, ta = /^[-+]0x[0-9a-f]+$/i, na = /^0b[01]+$/i, ra = /^0o[0-7]+$/i, ia = parseInt;
function aa(e) {
	if (typeof e == "number") return e;
	if (Ji(e)) return ea;
	if ($i(e)) {
		var t = typeof e.valueOf == "function" ? e.valueOf() : e;
		e = $i(t) ? t + "" : t;
	}
	if (typeof e != "string") return e === 0 ? e : +e;
	e = Qi(e);
	var n = na.test(e);
	return n || ra.test(e) ? ia(e.slice(2), n ? 2 : 8) : ta.test(e) ? ea : +e;
}
// node_modules/lodash-es/now.js
var oa = function() {
	return Ni.Date.now();
}, sa = "Expected a function", ca = Math.max, la = Math.min;
function ua(e, t, n) {
	var r, i, a, o, s, c, l = 0, u = !1, d = !1, f = !0;
	if (typeof e != "function") throw TypeError(sa);
	t = aa(t) || 0, $i(n) && (u = !!n.leading, d = "maxWait" in n, a = d ? ca(aa(n.maxWait) || 0, t) : a, f = "trailing" in n ? !!n.trailing : f);
	function p(t) {
		var n = r, a = i;
		return r = i = void 0, l = t, o = e.apply(a, n), o;
	}
	function m(e) {
		return l = e, s = setTimeout(_, t), u ? p(e) : o;
	}
	function h(e) {
		var n = e - c, r = e - l, i = t - n;
		return d ? la(i, a - r) : i;
	}
	function g(e) {
		var n = e - c, r = e - l;
		return c === void 0 || n >= t || n < 0 || d && r >= a;
	}
	function _() {
		var e = oa();
		if (g(e)) return v(e);
		s = setTimeout(_, h(e));
	}
	function v(e) {
		return s = void 0, f && r ? p(e) : (r = i = void 0, o);
	}
	function y() {
		s !== void 0 && clearTimeout(s), l = 0, r = c = i = s = void 0;
	}
	function b() {
		return s === void 0 ? o : v(oa());
	}
	function x() {
		var e = oa(), n = g(e);
		if (r = arguments, i = this, c = e, n) {
			if (s === void 0) return m(c);
			if (d) return clearTimeout(s), s = setTimeout(_, t), p(c);
		}
		return s === void 0 && (s = setTimeout(_, t)), o;
	}
	return x.cancel = y, x.flush = b, x;
}
// node_modules/@tweenjs/tween.js/dist/tween.esm.js
var da = Object.freeze({
	Linear: Object.freeze({
		None: function(e) {
			return e;
		},
		In: function(e) {
			return e;
		},
		Out: function(e) {
			return e;
		},
		InOut: function(e) {
			return e;
		}
	}),
	Quadratic: Object.freeze({
		In: function(e) {
			return e * e;
		},
		Out: function(e) {
			return e * (2 - e);
		},
		InOut: function(e) {
			return (e *= 2) < 1 ? .5 * e * e : -.5 * (--e * (e - 2) - 1);
		}
	}),
	Cubic: Object.freeze({
		In: function(e) {
			return e * e * e;
		},
		Out: function(e) {
			return --e * e * e + 1;
		},
		InOut: function(e) {
			return (e *= 2) < 1 ? .5 * e * e * e : .5 * ((e -= 2) * e * e + 2);
		}
	}),
	Quartic: Object.freeze({
		In: function(e) {
			return e * e * e * e;
		},
		Out: function(e) {
			return 1 - --e * e * e * e;
		},
		InOut: function(e) {
			return (e *= 2) < 1 ? .5 * e * e * e * e : -.5 * ((e -= 2) * e * e * e - 2);
		}
	}),
	Quintic: Object.freeze({
		In: function(e) {
			return e * e * e * e * e;
		},
		Out: function(e) {
			return --e * e * e * e * e + 1;
		},
		InOut: function(e) {
			return (e *= 2) < 1 ? .5 * e * e * e * e * e : .5 * ((e -= 2) * e * e * e * e + 2);
		}
	}),
	Sinusoidal: Object.freeze({
		In: function(e) {
			return 1 - Math.sin((1 - e) * Math.PI / 2);
		},
		Out: function(e) {
			return Math.sin(e * Math.PI / 2);
		},
		InOut: function(e) {
			return .5 * (1 - Math.sin(Math.PI * (.5 - e)));
		}
	}),
	Exponential: Object.freeze({
		In: function(e) {
			return e === 0 ? 0 : 1024 ** (e - 1);
		},
		Out: function(e) {
			return e === 1 ? 1 : 1 - 2 ** (-10 * e);
		},
		InOut: function(e) {
			return e === 0 ? 0 : e === 1 ? 1 : (e *= 2) < 1 ? .5 * 1024 ** (e - 1) : .5 * (-(2 ** (-10 * (e - 1))) + 2);
		}
	}),
	Circular: Object.freeze({
		In: function(e) {
			return 1 - Math.sqrt(1 - e * e);
		},
		Out: function(e) {
			return Math.sqrt(1 - --e * e);
		},
		InOut: function(e) {
			return (e *= 2) < 1 ? -.5 * (Math.sqrt(1 - e * e) - 1) : .5 * (Math.sqrt(1 - (e -= 2) * e) + 1);
		}
	}),
	Elastic: Object.freeze({
		In: function(e) {
			return e === 0 ? 0 : e === 1 ? 1 : -(2 ** (10 * (e - 1))) * Math.sin((e - 1.1) * 5 * Math.PI);
		},
		Out: function(e) {
			return e === 0 ? 0 : e === 1 ? 1 : 2 ** (-10 * e) * Math.sin((e - .1) * 5 * Math.PI) + 1;
		},
		InOut: function(e) {
			return e === 0 ? 0 : e === 1 ? 1 : (e *= 2, e < 1 ? -.5 * 2 ** (10 * (e - 1)) * Math.sin((e - 1.1) * 5 * Math.PI) : .5 * 2 ** (-10 * (e - 1)) * Math.sin((e - 1.1) * 5 * Math.PI) + 1);
		}
	}),
	Back: Object.freeze({
		In: function(e) {
			var t = 1.70158;
			return e === 1 ? 1 : e * e * ((t + 1) * e - t);
		},
		Out: function(e) {
			var t = 1.70158;
			return e === 0 ? 0 : --e * e * ((t + 1) * e + t) + 1;
		},
		InOut: function(e) {
			var t = 2.5949095;
			return (e *= 2) < 1 ? .5 * (e * e * ((t + 1) * e - t)) : .5 * ((e -= 2) * e * ((t + 1) * e + t) + 2);
		}
	}),
	Bounce: Object.freeze({
		In: function(e) {
			return 1 - da.Bounce.Out(1 - e);
		},
		Out: function(e) {
			return e < 1 / 2.75 ? 7.5625 * e * e : e < 2 / 2.75 ? 7.5625 * (e -= 1.5 / 2.75) * e + .75 : e < 2.5 / 2.75 ? 7.5625 * (e -= 2.25 / 2.75) * e + .9375 : 7.5625 * (e -= 2.625 / 2.75) * e + .984375;
		},
		InOut: function(e) {
			return e < .5 ? da.Bounce.In(e * 2) * .5 : da.Bounce.Out(e * 2 - 1) * .5 + .5;
		}
	}),
	generatePow: function(e) {
		return e === void 0 && (e = 4), e = e < 2 ** -52 ? 2 ** -52 : e, e = e > 1e4 ? 1e4 : e, {
			In: function(t) {
				return t ** +e;
			},
			Out: function(t) {
				return 1 - (1 - t) ** e;
			},
			InOut: function(t) {
				return t < .5 ? (t * 2) ** e / 2 : (1 - (2 - t * 2) ** e) / 2 + .5;
			}
		};
	}
}), fa = function() {
	return performance.now();
}, pa = function() {
	function e() {
		this._tweens = {}, this._tweensAddedDuringUpdate = {};
	}
	return e.prototype.getAll = function() {
		var e = this;
		return Object.keys(this._tweens).map(function(t) {
			return e._tweens[t];
		});
	}, e.prototype.removeAll = function() {
		this._tweens = {};
	}, e.prototype.add = function(e) {
		this._tweens[e.getId()] = e, this._tweensAddedDuringUpdate[e.getId()] = e;
	}, e.prototype.remove = function(e) {
		delete this._tweens[e.getId()], delete this._tweensAddedDuringUpdate[e.getId()];
	}, e.prototype.update = function(e, t) {
		e === void 0 && (e = fa()), t === void 0 && (t = !1);
		var n = Object.keys(this._tweens);
		if (n.length === 0) return !1;
		for (; n.length > 0;) {
			this._tweensAddedDuringUpdate = {};
			for (var r = 0; r < n.length; r++) {
				var i = this._tweens[n[r]], a = !t;
				i && i.update(e, a) === !1 && !t && delete this._tweens[n[r]];
			}
			n = Object.keys(this._tweensAddedDuringUpdate);
		}
		return !0;
	}, e;
}(), ma = {
	Linear: function(e, t) {
		var n = e.length - 1, r = n * t, i = Math.floor(r), a = ma.Utils.Linear;
		return t < 0 ? a(e[0], e[1], r) : t > 1 ? a(e[n], e[n - 1], n - r) : a(e[i], e[i + 1 > n ? n : i + 1], r - i);
	},
	Bezier: function(e, t) {
		for (var n = 0, r = e.length - 1, i = Math.pow, a = ma.Utils.Bernstein, o = 0; o <= r; o++) n += i(1 - t, r - o) * i(t, o) * e[o] * a(r, o);
		return n;
	},
	CatmullRom: function(e, t) {
		var n = e.length - 1, r = n * t, i = Math.floor(r), a = ma.Utils.CatmullRom;
		return e[0] === e[n] ? (t < 0 && (i = Math.floor(r = n * (1 + t))), a(e[(i - 1 + n) % n], e[i], e[(i + 1) % n], e[(i + 2) % n], r - i)) : t < 0 ? e[0] - (a(e[0], e[0], e[1], e[1], -r) - e[0]) : t > 1 ? e[n] - (a(e[n], e[n], e[n - 1], e[n - 1], r - n) - e[n]) : a(e[i ? i - 1 : 0], e[i], e[n < i + 1 ? n : i + 1], e[n < i + 2 ? n : i + 2], r - i);
	},
	Utils: {
		Linear: function(e, t, n) {
			return (t - e) * n + e;
		},
		Bernstein: function(e, t) {
			var n = ma.Utils.Factorial;
			return n(e) / n(t) / n(e - t);
		},
		Factorial: (function() {
			var e = [1];
			return function(t) {
				var n = 1;
				if (e[t]) return e[t];
				for (var r = t; r > 1; r--) n *= r;
				return e[t] = n, n;
			};
		})(),
		CatmullRom: function(e, t, n, r, i) {
			var a = (n - e) * .5, o = (r - t) * .5, s = i * i, c = i * s;
			return (2 * t - 2 * n + a + o) * c + (-3 * t + 3 * n - 2 * a - o) * s + a * i + t;
		}
	}
}, ha = function() {
	function e() {}
	return e.nextId = function() {
		return e._nextId++;
	}, e._nextId = 0, e;
}(), ga = new pa(), _a = function() {
	function e(e, t) {
		t === void 0 && (t = ga), this._object = e, this._group = t, this._isPaused = !1, this._pauseStart = 0, this._valuesStart = {}, this._valuesEnd = {}, this._valuesStartRepeat = {}, this._duration = 1e3, this._isDynamic = !1, this._initialRepeat = 0, this._repeat = 0, this._yoyo = !1, this._isPlaying = !1, this._reversed = !1, this._delayTime = 0, this._startTime = 0, this._easingFunction = da.Linear.None, this._interpolationFunction = ma.Linear, this._chainedTweens = [], this._onStartCallbackFired = !1, this._onEveryStartCallbackFired = !1, this._id = ha.nextId(), this._isChainStopped = !1, this._propertiesAreSetUp = !1, this._goToEnd = !1;
	}
	return e.prototype.getId = function() {
		return this._id;
	}, e.prototype.isPlaying = function() {
		return this._isPlaying;
	}, e.prototype.isPaused = function() {
		return this._isPaused;
	}, e.prototype.getDuration = function() {
		return this._duration;
	}, e.prototype.to = function(e, t) {
		if (t === void 0 && (t = 1e3), this._isPlaying) throw Error("Can not call Tween.to() while Tween is already started or paused. Stop the Tween first.");
		return this._valuesEnd = e, this._propertiesAreSetUp = !1, this._duration = t < 0 ? 0 : t, this;
	}, e.prototype.duration = function(e) {
		return e === void 0 && (e = 1e3), this._duration = e < 0 ? 0 : e, this;
	}, e.prototype.dynamic = function(e) {
		return e === void 0 && (e = !1), this._isDynamic = e, this;
	}, e.prototype.start = function(e, t) {
		if (e === void 0 && (e = fa()), t === void 0 && (t = !1), this._isPlaying) return this;
		if (this._group && this._group.add(this), this._repeat = this._initialRepeat, this._reversed) for (var n in this._reversed = !1, this._valuesStartRepeat) this._swapEndStartRepeatValues(n), this._valuesStart[n] = this._valuesStartRepeat[n];
		if (this._isPlaying = !0, this._isPaused = !1, this._onStartCallbackFired = !1, this._onEveryStartCallbackFired = !1, this._isChainStopped = !1, this._startTime = e, this._startTime += this._delayTime, !this._propertiesAreSetUp || t) {
			if (this._propertiesAreSetUp = !0, !this._isDynamic) {
				var r = {};
				for (var i in this._valuesEnd) r[i] = this._valuesEnd[i];
				this._valuesEnd = r;
			}
			this._setupProperties(this._object, this._valuesStart, this._valuesEnd, this._valuesStartRepeat, t);
		}
		return this;
	}, e.prototype.startFromCurrentValues = function(e) {
		return this.start(e, !0);
	}, e.prototype._setupProperties = function(e, t, n, r, i) {
		for (var a in n) {
			var o = e[a], s = Array.isArray(o), c = s ? "array" : typeof o, l = !s && Array.isArray(n[a]);
			if (c !== "undefined" && c !== "function") {
				if (l) {
					var u = n[a];
					if (u.length === 0) continue;
					for (var d = [o], f = 0, p = u.length; f < p; f += 1) {
						var m = this._handleRelativeValue(o, u[f]);
						if (isNaN(m)) {
							l = !1, console.warn("Found invalid interpolation list. Skipping.");
							break;
						}
						d.push(m);
					}
					l && (n[a] = d);
				}
				if ((c === "object" || s) && o && !l) {
					t[a] = s ? [] : {};
					var h = o;
					for (var g in h) t[a][g] = h[g];
					r[a] = s ? [] : {};
					var u = n[a];
					if (!this._isDynamic) {
						var _ = {};
						for (var g in u) _[g] = u[g];
						n[a] = u = _;
					}
					this._setupProperties(h, t[a], u, r[a], i);
				} else (t[a] === void 0 || i) && (t[a] = o), s || (t[a] *= 1), r[a] = l ? n[a].slice().reverse() : t[a] || 0;
			}
		}
	}, e.prototype.stop = function() {
		return this._isChainStopped || (this._isChainStopped = !0, this.stopChainedTweens()), this._isPlaying && (this._group && this._group.remove(this), this._isPlaying = !1, this._isPaused = !1, this._onStopCallback && this._onStopCallback(this._object)), this;
	}, e.prototype.end = function() {
		return this._goToEnd = !0, this.update(Infinity), this;
	}, e.prototype.pause = function(e) {
		return e === void 0 && (e = fa()), this._isPaused || !this._isPlaying || (this._isPaused = !0, this._pauseStart = e, this._group && this._group.remove(this)), this;
	}, e.prototype.resume = function(e) {
		return e === void 0 && (e = fa()), !this._isPaused || !this._isPlaying || (this._isPaused = !1, this._startTime += e - this._pauseStart, this._pauseStart = 0, this._group && this._group.add(this)), this;
	}, e.prototype.stopChainedTweens = function() {
		for (var e = 0, t = this._chainedTweens.length; e < t; e++) this._chainedTweens[e].stop();
		return this;
	}, e.prototype.group = function(e) {
		return e === void 0 && (e = ga), this._group = e, this;
	}, e.prototype.delay = function(e) {
		return e === void 0 && (e = 0), this._delayTime = e, this;
	}, e.prototype.repeat = function(e) {
		return e === void 0 && (e = 0), this._initialRepeat = e, this._repeat = e, this;
	}, e.prototype.repeatDelay = function(e) {
		return this._repeatDelayTime = e, this;
	}, e.prototype.yoyo = function(e) {
		return e === void 0 && (e = !1), this._yoyo = e, this;
	}, e.prototype.easing = function(e) {
		return e === void 0 && (e = da.Linear.None), this._easingFunction = e, this;
	}, e.prototype.interpolation = function(e) {
		return e === void 0 && (e = ma.Linear), this._interpolationFunction = e, this;
	}, e.prototype.chain = function() {
		var e = [...arguments];
		return this._chainedTweens = e, this;
	}, e.prototype.onStart = function(e) {
		return this._onStartCallback = e, this;
	}, e.prototype.onEveryStart = function(e) {
		return this._onEveryStartCallback = e, this;
	}, e.prototype.onUpdate = function(e) {
		return this._onUpdateCallback = e, this;
	}, e.prototype.onRepeat = function(e) {
		return this._onRepeatCallback = e, this;
	}, e.prototype.onComplete = function(e) {
		return this._onCompleteCallback = e, this;
	}, e.prototype.onStop = function(e) {
		return this._onStopCallback = e, this;
	}, e.prototype.update = function(e, t) {
		var n = this;
		if (e === void 0 && (e = fa()), t === void 0 && (t = !0), this._isPaused) return !0;
		var r, i = this._startTime + this._duration;
		if (!this._goToEnd && !this._isPlaying) {
			if (e > i) return !1;
			t && this.start(e, !0);
		}
		if (this._goToEnd = !1, e < this._startTime) return !0;
		this._onStartCallbackFired === !1 && (this._onStartCallback && this._onStartCallback(this._object), this._onStartCallbackFired = !0), this._onEveryStartCallbackFired === !1 && (this._onEveryStartCallback && this._onEveryStartCallback(this._object), this._onEveryStartCallbackFired = !0);
		var a = e - this._startTime, o = this._duration + (this._repeatDelayTime ?? this._delayTime), s = this._duration + this._repeat * o, c = function() {
			if (n._duration === 0 || a > s) return 1;
			var e = a - Math.trunc(a / o) * o, t = Math.min(e / n._duration, 1);
			return t === 0 && a === n._duration ? 1 : t;
		}(), l = this._easingFunction(c);
		if (this._updateProperties(this._object, this._valuesStart, this._valuesEnd, l), this._onUpdateCallback && this._onUpdateCallback(this._object, c), this._duration === 0 || a >= this._duration) {
			if (this._repeat > 0) {
				var u = Math.min(Math.trunc((a - this._duration) / o) + 1, this._repeat);
				for (r in isFinite(this._repeat) && (this._repeat -= u), this._valuesStartRepeat) !this._yoyo && typeof this._valuesEnd[r] == "string" && (this._valuesStartRepeat[r] = this._valuesStartRepeat[r] + parseFloat(this._valuesEnd[r])), this._yoyo && this._swapEndStartRepeatValues(r), this._valuesStart[r] = this._valuesStartRepeat[r];
				return this._yoyo && (this._reversed = !this._reversed), this._startTime += o * u, this._onRepeatCallback && this._onRepeatCallback(this._object), this._onEveryStartCallbackFired = !1, !0;
			}
			this._onCompleteCallback && this._onCompleteCallback(this._object);
			for (var d = 0, f = this._chainedTweens.length; d < f; d++) this._chainedTweens[d].start(this._startTime + this._duration, !1);
			return this._isPlaying = !1, !1;
		}
		return !0;
	}, e.prototype._updateProperties = function(e, t, n, r) {
		for (var i in n) if (t[i] !== void 0) {
			var a = t[i] || 0, o = n[i];
			!Array.isArray(e[i]) && Array.isArray(o) ? e[i] = this._interpolationFunction(o, r) : typeof o == "object" && o ? this._updateProperties(e[i], a, o, r) : (o = this._handleRelativeValue(a, o), typeof o == "number" && (e[i] = a + (o - a) * r));
		}
	}, e.prototype._handleRelativeValue = function(e, t) {
		return typeof t == "string" ? t.charAt(0) === "+" || t.charAt(0) === "-" ? e + parseFloat(t) : parseFloat(t) : t;
	}, e.prototype._swapEndStartRepeatValues = function(e) {
		var t = this._valuesStartRepeat[e], n = this._valuesEnd[e];
		typeof n == "string" ? this._valuesStartRepeat[e] = this._valuesStartRepeat[e] + parseFloat(n) : this._valuesStartRepeat[e] = this._valuesEnd[e], this._valuesEnd[e] = t;
	}, e;
}();
ha.nextId;
var va = ga;
va.getAll.bind(va), va.removeAll.bind(va), va.add.bind(va), va.remove.bind(va), va.update.bind(va);
// node_modules/kapsule/dist/kapsule.mjs
function ya(e, t) {
	(t == null || t > e.length) && (t = e.length);
	for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
	return r;
}
function ba(e) {
	if (Array.isArray(e)) return e;
}
function xa(e, t) {
	if (!(e instanceof t)) throw TypeError("Cannot call a class as a function");
}
function Sa(e, t, n) {
	return Object.defineProperty(e, "prototype", { writable: !1 }), e;
}
function Ca(e, t) {
	var n = e == null ? null : typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
	if (n != null) {
		var r, i, a, o, s = [], c = !0, l = !1;
		try {
			if (a = (n = n.call(e)).next, t !== 0) for (; !(c = (r = a.call(n)).done) && (s.push(r.value), s.length !== t); c = !0);
		} catch (e) {
			l = !0, i = e;
		} finally {
			try {
				if (!c && n.return != null && (o = n.return(), Object(o) !== o)) return;
			} finally {
				if (l) throw i;
			}
		}
		return s;
	}
}
function wa() {
	throw TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function Ta(e, t) {
	return ba(e) || Ca(e, t) || Ea(e, t) || wa();
}
function Ea(e, t) {
	if (e) {
		if (typeof e == "string") return ya(e, t);
		var n = {}.toString.call(e).slice(8, -1);
		return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? ya(e, t) : void 0;
	}
}
var Da = /*#__PURE__*/ Sa(function e(t, n) {
	var r = n.default, i = r === void 0 ? null : r, a = n.triggerUpdate, o = a === void 0 || a, s = n.onChange, c = s === void 0 ? function(e, t) {} : s;
	xa(this, e), this.name = t, this.defaultVal = i, this.triggerUpdate = o, this.onChange = c;
});
function Oa(e) {
	var t = e.stateInit, n = t === void 0 ? function() {
		return {};
	} : t, r = e.props, i = r === void 0 ? {} : r, a = e.methods, o = a === void 0 ? {} : a, s = e.aliases, c = s === void 0 ? {} : s, l = e.init, u = l === void 0 ? function() {} : l, d = e.update, f = d === void 0 ? function() {} : d, p = Object.keys(i).map(function(e) {
		return new Da(e, i[e]);
	});
	return function e() {
		var t = [...arguments], r = !!(this instanceof e && this.constructor), i = r ? t.shift() : void 0, a = t[0], s = a === void 0 ? {} : a, l = Object.assign({}, n instanceof Function ? n(s) : n, { initialised: !1 }), d = {};
		function m(e) {
			return h(e, s), g(), m;
		}
		var h = function(e, t) {
			u.call(m, e, l, t), l.initialised = !0;
		}, g = ua(function() {
			l.initialised && (f.call(m, l, d), d = {});
		}, 1);
		return p.forEach(function(e) {
			m[e.name] = t(e);
			function t(e) {
				var t = e.name, n = e.triggerUpdate, r = n !== void 0 && n, i = e.onChange, a = i === void 0 ? function(e, t) {} : i, o = e.defaultVal, s = o === void 0 ? null : o;
				return function(e) {
					var n = l[t];
					if (!arguments.length) return n;
					var i = e === void 0 ? s : e;
					return l[t] = i, a.call(m, i, l, n), !d.hasOwnProperty(t) && (d[t] = n), r && g(), m;
				};
			}
		}), Object.keys(o).forEach(function(e) {
			m[e] = function() {
				var t, n = [...arguments];
				return (t = o[e]).call.apply(t, [m, l].concat(n));
			};
		}), Object.entries(c).forEach(function(e) {
			var t = Ta(e, 2), n = t[0];
			return m[n] = m[t[1]];
		}), m.resetProps = function() {
			return p.forEach(function(e) {
				m[e.name](e.defaultVal);
			}), m;
		}, m.resetProps(), l._rerender = g, r && i && m(i), m;
	};
}
// node_modules/accessor-fn/dist/accessor-fn.mjs
var ka = (function(e) {
	return typeof e == "function" ? e : typeof e == "string" ? function(t) {
		return t[e];
	} : function(t) {
		return e;
	};
});
// node_modules/tinycolor2/esm/tinycolor.js
function Aa(e) {
	"@babel/helpers - typeof";
	return Aa = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
		return typeof e;
	} : function(e) {
		return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
	}, Aa(e);
}
var ja = /^\s+/, Ma = /\s+$/;
function L(e, t) {
	if (e ||= "", t ||= {}, e instanceof L) return e;
	if (!(this instanceof L)) return new L(e, t);
	var n = Na(e);
	this._originalInput = e, this._r = n.r, this._g = n.g, this._b = n.b, this._a = n.a, this._roundA = Math.round(100 * this._a) / 100, this._format = t.format || n.format, this._gradientType = t.gradientType, this._r < 1 && (this._r = Math.round(this._r)), this._g < 1 && (this._g = Math.round(this._g)), this._b < 1 && (this._b = Math.round(this._b)), this._ok = n.ok;
}
L.prototype = {
	isDark: function() {
		return this.getBrightness() < 128;
	},
	isLight: function() {
		return !this.isDark();
	},
	isValid: function() {
		return this._ok;
	},
	getOriginalInput: function() {
		return this._originalInput;
	},
	getFormat: function() {
		return this._format;
	},
	getAlpha: function() {
		return this._a;
	},
	getBrightness: function() {
		var e = this.toRgb();
		return (e.r * 299 + e.g * 587 + e.b * 114) / 1e3;
	},
	getLuminance: function() {
		var e = this.toRgb(), t = e.r / 255, n = e.g / 255, r = e.b / 255, i = t <= .03928 ? t / 12.92 : ((t + .055) / 1.055) ** 2.4, a = n <= .03928 ? n / 12.92 : ((n + .055) / 1.055) ** 2.4, o = r <= .03928 ? r / 12.92 : ((r + .055) / 1.055) ** 2.4;
		return .2126 * i + .7152 * a + .0722 * o;
	},
	setAlpha: function(e) {
		return this._a = ro(e), this._roundA = Math.round(100 * this._a) / 100, this;
	},
	toHsv: function() {
		var e = La(this._r, this._g, this._b);
		return {
			h: e.h * 360,
			s: e.s,
			v: e.v,
			a: this._a
		};
	},
	toHsvString: function() {
		var e = La(this._r, this._g, this._b), t = Math.round(e.h * 360), n = Math.round(e.s * 100), r = Math.round(e.v * 100);
		return this._a == 1 ? "hsv(" + t + ", " + n + "%, " + r + "%)" : "hsva(" + t + ", " + n + "%, " + r + "%, " + this._roundA + ")";
	},
	toHsl: function() {
		var e = Fa(this._r, this._g, this._b);
		return {
			h: e.h * 360,
			s: e.s,
			l: e.l,
			a: this._a
		};
	},
	toHslString: function() {
		var e = Fa(this._r, this._g, this._b), t = Math.round(e.h * 360), n = Math.round(e.s * 100), r = Math.round(e.l * 100);
		return this._a == 1 ? "hsl(" + t + ", " + n + "%, " + r + "%)" : "hsla(" + t + ", " + n + "%, " + r + "%, " + this._roundA + ")";
	},
	toHex: function(e) {
		return za(this._r, this._g, this._b, e);
	},
	toHexString: function(e) {
		return "#" + this.toHex(e);
	},
	toHex8: function(e) {
		return Ba(this._r, this._g, this._b, this._a, e);
	},
	toHex8String: function(e) {
		return "#" + this.toHex8(e);
	},
	toRgb: function() {
		return {
			r: Math.round(this._r),
			g: Math.round(this._g),
			b: Math.round(this._b),
			a: this._a
		};
	},
	toRgbString: function() {
		return this._a == 1 ? "rgb(" + Math.round(this._r) + ", " + Math.round(this._g) + ", " + Math.round(this._b) + ")" : "rgba(" + Math.round(this._r) + ", " + Math.round(this._g) + ", " + Math.round(this._b) + ", " + this._roundA + ")";
	},
	toPercentageRgb: function() {
		return {
			r: Math.round(R(this._r, 255) * 100) + "%",
			g: Math.round(R(this._g, 255) * 100) + "%",
			b: Math.round(R(this._b, 255) * 100) + "%",
			a: this._a
		};
	},
	toPercentageRgbString: function() {
		return this._a == 1 ? "rgb(" + Math.round(R(this._r, 255) * 100) + "%, " + Math.round(R(this._g, 255) * 100) + "%, " + Math.round(R(this._b, 255) * 100) + "%)" : "rgba(" + Math.round(R(this._r, 255) * 100) + "%, " + Math.round(R(this._g, 255) * 100) + "%, " + Math.round(R(this._b, 255) * 100) + "%, " + this._roundA + ")";
	},
	toName: function() {
		return this._a === 0 ? "transparent" : this._a < 1 ? !1 : to[za(this._r, this._g, this._b, !0)] || !1;
	},
	toFilter: function(e) {
		var t = "#" + Va(this._r, this._g, this._b, this._a), n = t, r = this._gradientType ? "GradientType = 1, " : "";
		if (e) {
			var i = L(e);
			n = "#" + Va(i._r, i._g, i._b, i._a);
		}
		return "progid:DXImageTransform.Microsoft.gradient(" + r + "startColorstr=" + t + ",endColorstr=" + n + ")";
	},
	toString: function(e) {
		var t = !!e;
		e ||= this._format;
		var n = !1, r = this._a < 1 && this._a >= 0;
		return !t && r && (e === "hex" || e === "hex6" || e === "hex3" || e === "hex4" || e === "hex8" || e === "name") ? e === "name" && this._a === 0 ? this.toName() : this.toRgbString() : (e === "rgb" && (n = this.toRgbString()), e === "prgb" && (n = this.toPercentageRgbString()), (e === "hex" || e === "hex6") && (n = this.toHexString()), e === "hex3" && (n = this.toHexString(!0)), e === "hex4" && (n = this.toHex8String(!0)), e === "hex8" && (n = this.toHex8String()), e === "name" && (n = this.toName()), e === "hsl" && (n = this.toHslString()), e === "hsv" && (n = this.toHsvString()), n || this.toHexString());
	},
	clone: function() {
		return L(this.toString());
	},
	_applyModification: function(e, t) {
		var n = e.apply(null, [this].concat([].slice.call(t)));
		return this._r = n._r, this._g = n._g, this._b = n._b, this.setAlpha(n._a), this;
	},
	lighten: function() {
		return this._applyModification(Ga, arguments);
	},
	brighten: function() {
		return this._applyModification(Ka, arguments);
	},
	darken: function() {
		return this._applyModification(qa, arguments);
	},
	desaturate: function() {
		return this._applyModification(Ha, arguments);
	},
	saturate: function() {
		return this._applyModification(Ua, arguments);
	},
	greyscale: function() {
		return this._applyModification(Wa, arguments);
	},
	spin: function() {
		return this._applyModification(Ja, arguments);
	},
	_applyCombination: function(e, t) {
		return e.apply(null, [this].concat([].slice.call(t)));
	},
	analogous: function() {
		return this._applyCombination(Qa, arguments);
	},
	complement: function() {
		return this._applyCombination(Ya, arguments);
	},
	monochromatic: function() {
		return this._applyCombination($a, arguments);
	},
	splitcomplement: function() {
		return this._applyCombination(Za, arguments);
	},
	triad: function() {
		return this._applyCombination(Xa, [3]);
	},
	tetrad: function() {
		return this._applyCombination(Xa, [4]);
	}
}, L.fromRatio = function(e, t) {
	if (Aa(e) == "object") {
		var n = {};
		for (var r in e) e.hasOwnProperty(r) && (n[r] = r === "a" ? e[r] : lo(e[r]));
		e = n;
	}
	return L(e, t);
};
function Na(e) {
	var t = {
		r: 0,
		g: 0,
		b: 0
	}, n = 1, r = null, i = null, a = null, o = !1, s = !1;
	return typeof e == "string" && (e = ho(e)), Aa(e) == "object" && (mo(e.r) && mo(e.g) && mo(e.b) ? (t = Pa(e.r, e.g, e.b), o = !0, s = String(e.r).substr(-1) === "%" ? "prgb" : "rgb") : mo(e.h) && mo(e.s) && mo(e.v) ? (r = lo(e.s), i = lo(e.v), t = Ra(e.h, r, i), o = !0, s = "hsv") : mo(e.h) && mo(e.s) && mo(e.l) && (r = lo(e.s), a = lo(e.l), t = Ia(e.h, r, a), o = !0, s = "hsl"), e.hasOwnProperty("a") && (n = e.a)), n = ro(n), {
		ok: o,
		format: e.format || s,
		r: Math.min(255, Math.max(t.r, 0)),
		g: Math.min(255, Math.max(t.g, 0)),
		b: Math.min(255, Math.max(t.b, 0)),
		a: n
	};
}
function Pa(e, t, n) {
	return {
		r: R(e, 255) * 255,
		g: R(t, 255) * 255,
		b: R(n, 255) * 255
	};
}
function Fa(e, t, n) {
	e = R(e, 255), t = R(t, 255), n = R(n, 255);
	var r = Math.max(e, t, n), i = Math.min(e, t, n), a, o, s = (r + i) / 2;
	if (r == i) a = o = 0;
	else {
		var c = r - i;
		switch (o = s > .5 ? c / (2 - r - i) : c / (r + i), r) {
			case e:
				a = (t - n) / c + (t < n ? 6 : 0);
				break;
			case t:
				a = (n - e) / c + 2;
				break;
			case n: a = (e - t) / c + 4;
		}
		a /= 6;
	}
	return {
		h: a,
		s: o,
		l: s
	};
}
function Ia(e, t, n) {
	var r, i, a;
	e = R(e, 360), t = R(t, 100), n = R(n, 100);
	function o(e, t, n) {
		return n < 0 && (n += 1), n > 1 && --n, n < 1 / 6 ? e + (t - e) * 6 * n : n < 1 / 2 ? t : n < 2 / 3 ? e + (t - e) * (2 / 3 - n) * 6 : e;
	}
	if (t === 0) r = i = a = n;
	else {
		var s = n < .5 ? n * (1 + t) : n + t - n * t, c = 2 * n - s;
		r = o(c, s, e + 1 / 3), i = o(c, s, e), a = o(c, s, e - 1 / 3);
	}
	return {
		r: r * 255,
		g: i * 255,
		b: a * 255
	};
}
function La(e, t, n) {
	e = R(e, 255), t = R(t, 255), n = R(n, 255);
	var r = Math.max(e, t, n), i = Math.min(e, t, n), a, o, s = r, c = r - i;
	if (o = r === 0 ? 0 : c / r, r == i) a = 0;
	else {
		switch (r) {
			case e:
				a = (t - n) / c + (t < n ? 6 : 0);
				break;
			case t:
				a = (n - e) / c + 2;
				break;
			case n: a = (e - t) / c + 4;
		}
		a /= 6;
	}
	return {
		h: a,
		s: o,
		v: s
	};
}
function Ra(e, t, n) {
	e = R(e, 360) * 6, t = R(t, 100), n = R(n, 100);
	var r = Math.floor(e), i = e - r, a = n * (1 - t), o = n * (1 - i * t), s = n * (1 - (1 - i) * t), c = r % 6, l = [
		n,
		o,
		a,
		a,
		s,
		n
	][c], u = [
		s,
		n,
		n,
		o,
		a,
		a
	][c], d = [
		a,
		a,
		s,
		n,
		n,
		o
	][c];
	return {
		r: l * 255,
		g: u * 255,
		b: d * 255
	};
}
function za(e, t, n, r) {
	var i = [
		co(Math.round(e).toString(16)),
		co(Math.round(t).toString(16)),
		co(Math.round(n).toString(16))
	];
	return r && i[0].charAt(0) == i[0].charAt(1) && i[1].charAt(0) == i[1].charAt(1) && i[2].charAt(0) == i[2].charAt(1) ? i[0].charAt(0) + i[1].charAt(0) + i[2].charAt(0) : i.join("");
}
function Ba(e, t, n, r, i) {
	var a = [
		co(Math.round(e).toString(16)),
		co(Math.round(t).toString(16)),
		co(Math.round(n).toString(16)),
		co(uo(r))
	];
	return i && a[0].charAt(0) == a[0].charAt(1) && a[1].charAt(0) == a[1].charAt(1) && a[2].charAt(0) == a[2].charAt(1) && a[3].charAt(0) == a[3].charAt(1) ? a[0].charAt(0) + a[1].charAt(0) + a[2].charAt(0) + a[3].charAt(0) : a.join("");
}
function Va(e, t, n, r) {
	return [
		co(uo(r)),
		co(Math.round(e).toString(16)),
		co(Math.round(t).toString(16)),
		co(Math.round(n).toString(16))
	].join("");
}
L.equals = function(e, t) {
	return !e || !t ? !1 : L(e).toRgbString() == L(t).toRgbString();
}, L.random = function() {
	return L.fromRatio({
		r: Math.random(),
		g: Math.random(),
		b: Math.random()
	});
};
function Ha(e, t) {
	t = t === 0 ? 0 : t || 10;
	var n = L(e).toHsl();
	return n.s -= t / 100, n.s = io(n.s), L(n);
}
function Ua(e, t) {
	t = t === 0 ? 0 : t || 10;
	var n = L(e).toHsl();
	return n.s += t / 100, n.s = io(n.s), L(n);
}
function Wa(e) {
	return L(e).desaturate(100);
}
function Ga(e, t) {
	t = t === 0 ? 0 : t || 10;
	var n = L(e).toHsl();
	return n.l += t / 100, n.l = io(n.l), L(n);
}
function Ka(e, t) {
	t = t === 0 ? 0 : t || 10;
	var n = L(e).toRgb();
	return n.r = Math.max(0, Math.min(255, n.r - Math.round(255 * -(t / 100)))), n.g = Math.max(0, Math.min(255, n.g - Math.round(255 * -(t / 100)))), n.b = Math.max(0, Math.min(255, n.b - Math.round(255 * -(t / 100)))), L(n);
}
function qa(e, t) {
	t = t === 0 ? 0 : t || 10;
	var n = L(e).toHsl();
	return n.l -= t / 100, n.l = io(n.l), L(n);
}
function Ja(e, t) {
	var n = L(e).toHsl(), r = (n.h + t) % 360;
	return n.h = r < 0 ? 360 + r : r, L(n);
}
function Ya(e) {
	var t = L(e).toHsl();
	return t.h = (t.h + 180) % 360, L(t);
}
function Xa(e, t) {
	if (isNaN(t) || t <= 0) throw Error("Argument to polyad must be a positive number");
	for (var n = L(e).toHsl(), r = [L(e)], i = 360 / t, a = 1; a < t; a++) r.push(L({
		h: (n.h + a * i) % 360,
		s: n.s,
		l: n.l
	}));
	return r;
}
function Za(e) {
	var t = L(e).toHsl(), n = t.h;
	return [
		L(e),
		L({
			h: (n + 72) % 360,
			s: t.s,
			l: t.l
		}),
		L({
			h: (n + 216) % 360,
			s: t.s,
			l: t.l
		})
	];
}
function Qa(e, t, n) {
	t ||= 6, n ||= 30;
	var r = L(e).toHsl(), i = 360 / n, a = [L(e)];
	for (r.h = (r.h - (i * t >> 1) + 720) % 360; --t;) r.h = (r.h + i) % 360, a.push(L(r));
	return a;
}
function $a(e, t) {
	t ||= 6;
	for (var n = L(e).toHsv(), r = n.h, i = n.s, a = n.v, o = [], s = 1 / t; t--;) o.push(L({
		h: r,
		s: i,
		v: a
	})), a = (a + s) % 1;
	return o;
}
L.mix = function(e, t, n) {
	n = n === 0 ? 0 : n || 50;
	var r = L(e).toRgb(), i = L(t).toRgb(), a = n / 100;
	return L({
		r: (i.r - r.r) * a + r.r,
		g: (i.g - r.g) * a + r.g,
		b: (i.b - r.b) * a + r.b,
		a: (i.a - r.a) * a + r.a
	});
}, L.readability = function(e, t) {
	var n = L(e), r = L(t);
	return (Math.max(n.getLuminance(), r.getLuminance()) + .05) / (Math.min(n.getLuminance(), r.getLuminance()) + .05);
}, L.isReadable = function(e, t, n) {
	var r = L.readability(e, t), i, a = !1;
	switch (i = go(n), i.level + i.size) {
		case "AAsmall":
		case "AAAlarge":
			a = r >= 4.5;
			break;
		case "AAlarge":
			a = r >= 3;
			break;
		case "AAAsmall": a = r >= 7;
	}
	return a;
}, L.mostReadable = function(e, t, n) {
	var r = null, i = 0, a, o, s, c;
	n ||= {}, o = n.includeFallbackColors, s = n.level, c = n.size;
	for (var l = 0; l < t.length; l++) a = L.readability(e, t[l]), a > i && (i = a, r = L(t[l]));
	return L.isReadable(e, r, {
		level: s,
		size: c
	}) || !o ? r : (n.includeFallbackColors = !1, L.mostReadable(e, ["#fff", "#000"], n));
};
var eo = L.names = {
	aliceblue: "f0f8ff",
	antiquewhite: "faebd7",
	aqua: "0ff",
	aquamarine: "7fffd4",
	azure: "f0ffff",
	beige: "f5f5dc",
	bisque: "ffe4c4",
	black: "000",
	blanchedalmond: "ffebcd",
	blue: "00f",
	blueviolet: "8a2be2",
	brown: "a52a2a",
	burlywood: "deb887",
	burntsienna: "ea7e5d",
	cadetblue: "5f9ea0",
	chartreuse: "7fff00",
	chocolate: "d2691e",
	coral: "ff7f50",
	cornflowerblue: "6495ed",
	cornsilk: "fff8dc",
	crimson: "dc143c",
	cyan: "0ff",
	darkblue: "00008b",
	darkcyan: "008b8b",
	darkgoldenrod: "b8860b",
	darkgray: "a9a9a9",
	darkgreen: "006400",
	darkgrey: "a9a9a9",
	darkkhaki: "bdb76b",
	darkmagenta: "8b008b",
	darkolivegreen: "556b2f",
	darkorange: "ff8c00",
	darkorchid: "9932cc",
	darkred: "8b0000",
	darksalmon: "e9967a",
	darkseagreen: "8fbc8f",
	darkslateblue: "483d8b",
	darkslategray: "2f4f4f",
	darkslategrey: "2f4f4f",
	darkturquoise: "00ced1",
	darkviolet: "9400d3",
	deeppink: "ff1493",
	deepskyblue: "00bfff",
	dimgray: "696969",
	dimgrey: "696969",
	dodgerblue: "1e90ff",
	firebrick: "b22222",
	floralwhite: "fffaf0",
	forestgreen: "228b22",
	fuchsia: "f0f",
	gainsboro: "dcdcdc",
	ghostwhite: "f8f8ff",
	gold: "ffd700",
	goldenrod: "daa520",
	gray: "808080",
	green: "008000",
	greenyellow: "adff2f",
	grey: "808080",
	honeydew: "f0fff0",
	hotpink: "ff69b4",
	indianred: "cd5c5c",
	indigo: "4b0082",
	ivory: "fffff0",
	khaki: "f0e68c",
	lavender: "e6e6fa",
	lavenderblush: "fff0f5",
	lawngreen: "7cfc00",
	lemonchiffon: "fffacd",
	lightblue: "add8e6",
	lightcoral: "f08080",
	lightcyan: "e0ffff",
	lightgoldenrodyellow: "fafad2",
	lightgray: "d3d3d3",
	lightgreen: "90ee90",
	lightgrey: "d3d3d3",
	lightpink: "ffb6c1",
	lightsalmon: "ffa07a",
	lightseagreen: "20b2aa",
	lightskyblue: "87cefa",
	lightslategray: "789",
	lightslategrey: "789",
	lightsteelblue: "b0c4de",
	lightyellow: "ffffe0",
	lime: "0f0",
	limegreen: "32cd32",
	linen: "faf0e6",
	magenta: "f0f",
	maroon: "800000",
	mediumaquamarine: "66cdaa",
	mediumblue: "0000cd",
	mediumorchid: "ba55d3",
	mediumpurple: "9370db",
	mediumseagreen: "3cb371",
	mediumslateblue: "7b68ee",
	mediumspringgreen: "00fa9a",
	mediumturquoise: "48d1cc",
	mediumvioletred: "c71585",
	midnightblue: "191970",
	mintcream: "f5fffa",
	mistyrose: "ffe4e1",
	moccasin: "ffe4b5",
	navajowhite: "ffdead",
	navy: "000080",
	oldlace: "fdf5e6",
	olive: "808000",
	olivedrab: "6b8e23",
	orange: "ffa500",
	orangered: "ff4500",
	orchid: "da70d6",
	palegoldenrod: "eee8aa",
	palegreen: "98fb98",
	paleturquoise: "afeeee",
	palevioletred: "db7093",
	papayawhip: "ffefd5",
	peachpuff: "ffdab9",
	peru: "cd853f",
	pink: "ffc0cb",
	plum: "dda0dd",
	powderblue: "b0e0e6",
	purple: "800080",
	rebeccapurple: "663399",
	red: "f00",
	rosybrown: "bc8f8f",
	royalblue: "4169e1",
	saddlebrown: "8b4513",
	salmon: "fa8072",
	sandybrown: "f4a460",
	seagreen: "2e8b57",
	seashell: "fff5ee",
	sienna: "a0522d",
	silver: "c0c0c0",
	skyblue: "87ceeb",
	slateblue: "6a5acd",
	slategray: "708090",
	slategrey: "708090",
	snow: "fffafa",
	springgreen: "00ff7f",
	steelblue: "4682b4",
	tan: "d2b48c",
	teal: "008080",
	thistle: "d8bfd8",
	tomato: "ff6347",
	turquoise: "40e0d0",
	violet: "ee82ee",
	wheat: "f5deb3",
	white: "fff",
	whitesmoke: "f5f5f5",
	yellow: "ff0",
	yellowgreen: "9acd32"
}, to = L.hexNames = no(eo);
function no(e) {
	var t = {};
	for (var n in e) e.hasOwnProperty(n) && (t[e[n]] = n);
	return t;
}
function ro(e) {
	return e = parseFloat(e), (isNaN(e) || e < 0 || e > 1) && (e = 1), e;
}
function R(e, t) {
	oo(e) && (e = "100%");
	var n = so(e);
	return e = Math.min(t, Math.max(0, parseFloat(e))), n && (e = parseInt(e * t, 10) / 100), Math.abs(e - t) < 1e-6 ? 1 : e % t / parseFloat(t);
}
function io(e) {
	return Math.min(1, Math.max(0, e));
}
function ao(e) {
	return parseInt(e, 16);
}
function oo(e) {
	return typeof e == "string" && e.indexOf(".") != -1 && parseFloat(e) === 1;
}
function so(e) {
	return typeof e == "string" && e.indexOf("%") != -1;
}
function co(e) {
	return e.length == 1 ? "0" + e : "" + e;
}
function lo(e) {
	return e <= 1 && (e = e * 100 + "%"), e;
}
function uo(e) {
	return Math.round(parseFloat(e) * 255).toString(16);
}
function fo(e) {
	return ao(e) / 255;
}
var po = function() {
	var e = "(?:[-\\+]?\\d*\\.\\d+%?)|(?:[-\\+]?\\d+%?)", t = "[\\s|\\(]+(" + e + ")[,|\\s]+(" + e + ")[,|\\s]+(" + e + ")\\s*\\)?", n = "[\\s|\\(]+(" + e + ")[,|\\s]+(" + e + ")[,|\\s]+(" + e + ")[,|\\s]+(" + e + ")\\s*\\)?";
	return {
		CSS_UNIT: new RegExp(e),
		rgb: RegExp("rgb" + t),
		rgba: RegExp("rgba" + n),
		hsl: RegExp("hsl" + t),
		hsla: RegExp("hsla" + n),
		hsv: RegExp("hsv" + t),
		hsva: RegExp("hsva" + n),
		hex3: /^#?([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})$/,
		hex6: /^#?([0-9a-fA-F]{2})([0-9a-fA-F]{2})([0-9a-fA-F]{2})$/,
		hex4: /^#?([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})$/,
		hex8: /^#?([0-9a-fA-F]{2})([0-9a-fA-F]{2})([0-9a-fA-F]{2})([0-9a-fA-F]{2})$/
	};
}();
function mo(e) {
	return !!po.CSS_UNIT.exec(e);
}
function ho(e) {
	e = e.replace(ja, "").replace(Ma, "").toLowerCase();
	var t = !1;
	if (eo[e]) e = eo[e], t = !0;
	else if (e == "transparent") return {
		r: 0,
		g: 0,
		b: 0,
		a: 0,
		format: "name"
	};
	var n;
	return (n = po.rgb.exec(e)) ? {
		r: n[1],
		g: n[2],
		b: n[3]
	} : (n = po.rgba.exec(e)) ? {
		r: n[1],
		g: n[2],
		b: n[3],
		a: n[4]
	} : (n = po.hsl.exec(e)) ? {
		h: n[1],
		s: n[2],
		l: n[3]
	} : (n = po.hsla.exec(e)) ? {
		h: n[1],
		s: n[2],
		l: n[3],
		a: n[4]
	} : (n = po.hsv.exec(e)) ? {
		h: n[1],
		s: n[2],
		v: n[3]
	} : (n = po.hsva.exec(e)) ? {
		h: n[1],
		s: n[2],
		v: n[3],
		a: n[4]
	} : (n = po.hex8.exec(e)) ? {
		r: ao(n[1]),
		g: ao(n[2]),
		b: ao(n[3]),
		a: fo(n[4]),
		format: t ? "name" : "hex8"
	} : (n = po.hex6.exec(e)) ? {
		r: ao(n[1]),
		g: ao(n[2]),
		b: ao(n[3]),
		format: t ? "name" : "hex"
	} : (n = po.hex4.exec(e)) ? {
		r: ao(n[1] + "" + n[1]),
		g: ao(n[2] + "" + n[2]),
		b: ao(n[3] + "" + n[3]),
		a: fo(n[4] + "" + n[4]),
		format: t ? "name" : "hex8"
	} : (n = po.hex3.exec(e)) ? {
		r: ao(n[1] + "" + n[1]),
		g: ao(n[2] + "" + n[2]),
		b: ao(n[3] + "" + n[3]),
		format: t ? "name" : "hex"
	} : !1;
}
function go(e) {
	var t, n;
	return e ||= {
		level: "AA",
		size: "small"
	}, t = (e.level || "AA").toUpperCase(), n = (e.size || "small").toLowerCase(), t !== "AA" && t !== "AAA" && (t = "AA"), n !== "small" && n !== "large" && (n = "small"), {
		level: t,
		size: n
	};
}
// node_modules/dompurify/dist/purify.es.mjs
function _o(e, t) {
	this.v = e, this.k = t;
}
function vo(e, t) {
	(t == null || t > e.length) && (t = e.length);
	for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
	return r;
}
function yo(e) {
	if (Array.isArray(e)) return e;
}
function bo(e, t) {
	var n = e == null ? null : typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
	if (n != null) {
		var r, i, a, o, s = [], c = !0, l = !1;
		try {
			if (a = (n = n.call(e)).next, t === 0) {
				if (Object(n) !== n) return;
				c = !1;
			} else for (; !(c = (r = a.call(n)).done) && (s.push(r.value), s.length !== t); c = !0);
		} catch (e) {
			l = !0, i = e;
		} finally {
			try {
				if (!c && n.return != null && (o = n.return(), Object(o) !== o)) return;
			} finally {
				if (l) throw i;
			}
		}
		return s;
	}
}
function xo() {
	throw TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function So(e, t) {
	return yo(e) || bo(e, t) || Co(e, t) || xo();
}
function Co(e, t) {
	if (e) {
		if (typeof e == "string") return vo(e, t);
		var n = {}.toString.call(e).slice(8, -1);
		return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? vo(e, t) : void 0;
	}
}
function wo(e) {
	var t, n;
	function r(t, n) {
		try {
			var a = e[t](n), o = a.value, s = o instanceof _o;
			Promise.resolve(s ? o.v : o).then(function(n) {
				if (s) {
					var c = t === "return" && o.k ? t : "next";
					if (!o.k || n.done) return r(c, n);
					n = e[c](n).value;
				}
				i(!!a.done, n);
			}, function(e) {
				r("throw", e);
			});
		} catch (e) {
			i(2, e);
		}
	}
	function i(e, i) {
		e === 2 ? t.reject(i) : t.resolve({
			value: i,
			done: e
		}), (t = t.next) ? r(t.key, t.arg) : n = null;
	}
	this._invoke = function(e, i) {
		return new Promise(function(a, o) {
			var s = {
				key: e,
				arg: i,
				resolve: a,
				reject: o,
				next: null
			};
			n ? n = n.next = s : (t = n = s, r(e, i));
		});
	}, typeof e.return != "function" && (this.return = void 0);
}
wo.prototype[typeof Symbol == "function" && Symbol.asyncIterator || "@@asyncIterator"] = function() {
	return this;
}, wo.prototype.next = function(e) {
	return this._invoke("next", e);
}, wo.prototype.throw = function(e) {
	return this._invoke("throw", e);
}, wo.prototype.return = function(e) {
	return this._invoke("return", e);
};
var To = Object.entries, Eo = Object.keys, Do = Object.setPrototypeOf, Oo = Object.isFrozen, ko = Object.getPrototypeOf, Ao = Object.getOwnPropertyDescriptor, z = Object.freeze, B = Object.seal, jo = Object.create, Mo = typeof Reflect < "u" && Reflect, No = Mo.apply, Po = Mo.construct;
z ||= function(e) {
	return e;
}, B ||= function(e) {
	return e;
}, No ||= function(e, t) {
	var n = [...arguments].slice(2);
	return e.apply(t, n);
}, Po ||= function(e) {
	return new e(...[...arguments].slice(1));
};
var Fo = U(Array.prototype.forEach), Io = U(Array.prototype.lastIndexOf), Lo = U(Array.prototype.pop), Ro = U(Array.prototype.push), zo = U(Array.prototype.slice), Bo = U(Array.prototype.splice), Vo = Array.isArray, Ho = cs(Set), Uo = U(Set.prototype.add), Wo = U(Set.prototype.has), Go = U(Set.prototype.delete), Ko = cs(Map), qo = U(Map.prototype.get), Jo = U(Map.prototype.set), Yo = U(String.prototype.toLowerCase), Xo = U(String.prototype.toString), Zo = U(String.prototype.match), Qo = U(String.prototype.replace), $o = U(String.prototype.indexOf), es = U(String.prototype.trim), ts = U(Number.prototype.toString), ns = U(Boolean.prototype.toString), rs = typeof BigInt > "u" ? null : U(BigInt.prototype.toString), is = typeof Symbol > "u" ? null : U(Symbol.prototype.toString), V = U(Object.prototype.hasOwnProperty), as = U(Object.prototype.toString), os = RegExp.prototype.test, H = function(e, t) {
	return e instanceof RegExp && (e.lastIndex = 0), No(os, e, [t]);
}, ss = cs(TypeError);
function U(e) {
	return function(t) {
		var n = [...arguments].slice(1);
		return No(e, t, n);
	};
}
function cs(e) {
	return function() {
		return Po(e, [...arguments]);
	};
}
function W(e, t) {
	let n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : Yo;
	if (Do && Do(e, null), !Vo(t)) return e;
	let r = t.length;
	for (; r--;) {
		let i = t[r];
		if (typeof i == "string") {
			let e = n(i);
			e !== i && (Oo(t) || (t[r] = e), i = e);
		}
		e[i] = !0;
	}
	return e;
}
function ls(e) {
	for (let t = 0; t < e.length; t++) V(e, t) || (e[t] = null);
	return e;
}
function us(e) {
	let t = jo(null);
	for (let r of To(e)) {
		var n = So(r, 2);
		let i = n[0], a = n[1];
		V(e, i) && (t[i] = Vo(a) ? ls(a) : a && typeof a == "object" && a.constructor === Object ? us(a) : a);
	}
	return t;
}
function ds(e) {
	let t = jo(null), n = Eo(e), r = n.length;
	for (; r--;) t[n[r]] = e[n[r]];
	return t;
}
function fs(e) {
	switch (typeof e) {
		case "string": return e;
		case "number": return ts(e);
		case "boolean": return ns(e);
		case "bigint": return rs ? rs(e) : "0";
		case "symbol": return is ? is(e) : "Symbol()";
		case "undefined": return as(e);
		case "function":
		case "object": {
			if (e === null) return as(e);
			let t = e, n = ps(t, "toString");
			if (typeof n == "function") {
				let e = n(t);
				return typeof e == "string" ? e : as(e);
			}
			return as(e);
		}
		default: return as(e);
	}
}
function ps(e, t) {
	for (; e !== null;) {
		let n = Ao(e, t);
		if (n) {
			if (n.get) return U(n.get);
			if (typeof n.value == "function") return U(n.value);
		}
		e = ko(e);
	}
	function n() {
		return null;
	}
	return n;
}
function ms(e, t) {
	for (; e !== null;) {
		let n = Ao(e, t);
		if (n) return n.get ? U(n.get) : null;
		e = ko(e);
	}
	return null;
}
function hs(e) {
	if (!e) return !1;
	try {
		return H(e, ""), !0;
	} catch {
		return !1;
	}
}
var gs = z(/* @__PURE__ */ "a.abbr.acronym.address.area.article.aside.audio.b.bdi.bdo.big.blink.blockquote.body.br.button.canvas.caption.center.cite.code.col.colgroup.content.data.datalist.dd.decorator.del.details.dfn.dialog.dir.div.dl.dt.element.em.fieldset.figcaption.figure.font.footer.form.h1.h2.h3.h4.h5.h6.head.header.hgroup.hr.html.i.img.input.ins.kbd.label.legend.li.main.map.mark.marquee.menu.menuitem.meter.nav.nobr.ol.optgroup.option.output.p.picture.pre.progress.q.rp.rt.ruby.s.samp.search.section.select.shadow.slot.small.source.spacer.span.strike.strong.style.sub.summary.sup.table.tbody.td.template.textarea.tfoot.th.thead.time.tr.track.tt.u.ul.var.video.wbr".split(".")), _s = z(/* @__PURE__ */ "svg.a.altglyph.altglyphdef.altglyphitem.animatecolor.animatemotion.animatetransform.circle.clippath.defs.desc.ellipse.filter.font.g.glyph.glyphref.hkern.image.line.lineargradient.marker.mask.metadata.mpath.path.pattern.polygon.polyline.radialgradient.rect.stop.style.switch.symbol.text.textpath.title.tref.tspan.view.vkern".split(".")), vs = z([
	"feBlend",
	"feColorMatrix",
	"feComponentTransfer",
	"feComposite",
	"feConvolveMatrix",
	"feDiffuseLighting",
	"feDisplacementMap",
	"feDistantLight",
	"feDropShadow",
	"feFlood",
	"feFuncA",
	"feFuncB",
	"feFuncG",
	"feFuncR",
	"feGaussianBlur",
	"feImage",
	"feMerge",
	"feMergeNode",
	"feMorphology",
	"feOffset",
	"fePointLight",
	"feSpecularLighting",
	"feSpotLight",
	"feTile",
	"feTurbulence"
]), ys = z([
	"animate",
	"color-profile",
	"cursor",
	"discard",
	"font-face",
	"font-face-format",
	"font-face-name",
	"font-face-src",
	"font-face-uri",
	"foreignobject",
	"hatch",
	"hatchpath",
	"mesh",
	"meshgradient",
	"meshpatch",
	"meshrow",
	"missing-glyph",
	"script",
	"set",
	"solidcolor",
	"unknown",
	"use"
]), bs = z(/* @__PURE__ */ "math.menclose.merror.mfenced.mfrac.mglyph.mi.mlabeledtr.mmultiscripts.mn.mo.mover.mpadded.mphantom.mroot.mrow.ms.mspace.msqrt.mstyle.msub.msup.msubsup.mtable.mtd.mtext.mtr.munder.munderover.mprescripts".split(".")), xs = z([
	"maction",
	"maligngroup",
	"malignmark",
	"mlongdiv",
	"mscarries",
	"mscarry",
	"msgroup",
	"mstack",
	"msline",
	"msrow",
	"semantics",
	"annotation",
	"annotation-xml",
	"mprescripts",
	"none"
]), Ss = z(["#text"]), Cs = z(/* @__PURE__ */ "accept.action.align.alt.autocapitalize.autocomplete.autopictureinpicture.autoplay.background.bgcolor.border.capture.cellpadding.cellspacing.checked.cite.class.clear.color.cols.colspan.command.commandfor.controls.controlslist.coords.crossorigin.datetime.decoding.default.dir.disabled.disablepictureinpicture.disableremoteplayback.download.draggable.enctype.enterkeyhint.exportparts.face.for.headers.height.hidden.high.href.hreflang.id.inert.inputmode.integrity.ismap.kind.label.lang.list.loading.loop.low.max.maxlength.media.method.min.minlength.multiple.muted.name.nonce.noshade.novalidate.nowrap.open.optimum.part.pattern.placeholder.playsinline.popover.popovertarget.popovertargetaction.poster.preload.pubdate.radiogroup.readonly.rel.required.rev.reversed.role.rows.rowspan.spellcheck.scope.selected.shape.size.sizes.slot.span.srclang.start.src.srcset.step.style.summary.tabindex.title.translate.type.usemap.valign.value.width.wrap.xmlns".split(".")), ws = z(/* @__PURE__ */ "accent-height.accumulate.additive.alignment-baseline.amplitude.ascent.attributename.attributetype.azimuth.basefrequency.baseline-shift.begin.bias.by.class.clip.clippathunits.clip-path.clip-rule.color.color-interpolation.color-interpolation-filters.color-profile.color-rendering.cx.cy.d.dx.dy.diffuseconstant.direction.display.divisor.dominant-baseline.dur.edgemode.elevation.end.exponent.fill.fill-opacity.fill-rule.filter.filterunits.flood-color.flood-opacity.font-family.font-size.font-size-adjust.font-stretch.font-style.font-variant.font-weight.fx.fy.g1.g2.glyph-name.glyphref.gradientunits.gradienttransform.height.href.id.image-rendering.in.in2.intercept.k.k1.k2.k3.k4.kerning.keypoints.keysplines.keytimes.lang.lengthadjust.letter-spacing.kernelmatrix.kernelunitlength.lighting-color.local.marker-end.marker-mid.marker-start.markerheight.markerunits.markerwidth.maskcontentunits.maskunits.max.mask.mask-type.media.method.mode.min.name.numoctaves.offset.operator.opacity.order.orient.orientation.origin.overflow.paint-order.path.pathlength.patterncontentunits.patterntransform.patternunits.pointer-events.points.preservealpha.preserveaspectratio.primitiveunits.r.rx.ry.radius.refx.refy.repeatcount.repeatdur.restart.result.rotate.scale.seed.shape-rendering.slope.specularconstant.specularexponent.spreadmethod.startoffset.stddeviation.stitchtiles.stop-color.stop-opacity.stroke-dasharray.stroke-dashoffset.stroke-linecap.stroke-linejoin.stroke-miterlimit.stroke-opacity.stroke.stroke-width.style.surfacescale.systemlanguage.tabindex.tablevalues.targetx.targety.transform.transform-origin.text-anchor.text-decoration.text-orientation.text-rendering.textlength.type.u1.u2.unicode.values.vector-effect.viewbox.visibility.version.vert-adv-y.vert-origin-x.vert-origin-y.width.word-spacing.wrap.writing-mode.xchannelselector.ychannelselector.x.x1.x2.xmlns.y.y1.y2.z.zoomandpan".split(".")), Ts = z(/* @__PURE__ */ "accent.accentunder.align.bevelled.close.columnalign.columnlines.columnspacing.columnspan.denomalign.depth.dir.display.displaystyle.encoding.fence.frame.height.href.id.largeop.length.linethickness.lquote.lspace.mathbackground.mathcolor.mathsize.mathvariant.maxsize.minsize.movablelimits.notation.numalign.open.rowalign.rowlines.rowspacing.rowspan.rspace.rquote.scriptlevel.scriptminsize.scriptsizemultiplier.selection.separator.separators.stretchy.subscriptshift.supscriptshift.symmetric.voffset.width.xmlns".split(".")), Es = z([
	"xlink:href",
	"xml:id",
	"xlink:title",
	"xml:space",
	"xmlns:xlink"
]), Ds = B(/{{[\w\W]*|^[\w\W]*}}/g), Os = B(/<%[\w\W]*|^[\w\W]*%>/g), ks = B(/\${[\w\W]*/g), As = B(/{{|}}|\${|<%|%>/), js = B(/[^\t\n\f\r ]/), Ms = B(/\u0000/g), Ns = B(/^data-[\-\w.\u00B7-\uFFFF]+$/), Ps = B(/^aria-[\-\w]+$/), Fs = B(/^(?:(?:(?:f|ht)tps?|mailto|tel|callto|sms|cid|xmpp|matrix):|[^a-z]|[a-z+.\-]+(?:[^a-z+.\-:]|$))/i), Is = B(/^(?:\w+script|data):/i), Ls = B(/[\u0000-\u0020\u00A0\u1680\u180E\u2000-\u2029\u205F\u3000]/g), Rs = B(/^html$/i), zs = B(/^[a-z][.\w]*(-[.\w]+)+$/i), Bs = B(/<[/\w!]/g), Vs = B(/<[/\w]/g), Hs = B(/<[/\w]|^-?>|--!?>|<!-$/g), Us = B(/<\/no(script|embed|frames)/i), Ws = B(/\/>/i), Gs = B(/((--!?|])>)|<\/(style|script|title|xmp|textarea|noscript|iframe|noembed|noframes)/i), Ks = B(/^[\r\n\t ]+/), G = {
	element: 1,
	text: 3,
	processingInstruction: 7,
	comment: 8,
	document: 9,
	documentFragment: 11
}, qs = z(W({}, [
	"style",
	"script",
	"xmp",
	"iframe",
	"noembed",
	"noframes",
	"plaintext",
	"noscript"
])), Js = z(W({}, ["textarea", "title"])), Ys = z(W({}, [
	"area",
	"base",
	"basefont",
	"bgsound",
	"br",
	"col",
	"embed",
	"frame",
	"hr",
	"img",
	"input",
	"keygen",
	"link",
	"meta",
	"param",
	"source",
	"track",
	"wbr"
])), Xs = function() {
	return typeof window > "u" ? null : window;
}, Zs = function(e, t) {
	if (typeof e != "object" || typeof e.createPolicy != "function") return null;
	let n = null, r = "data-tt-policy-suffix";
	t && t.hasAttribute(r) && (n = t.getAttribute(r));
	let i = "dompurify" + (n ? "#" + n : "");
	try {
		return e.createPolicy(i, {
			createHTML(e) {
				return e;
			},
			createScriptURL(e) {
				return e;
			}
		});
	} catch {
		return console.warn("TrustedTypes policy " + i + " could not be created."), null;
	}
}, Qs = function() {
	return {
		afterSanitizeAttributes: [],
		afterSanitizeElements: [],
		afterSanitizeShadowDOM: [],
		beforeSanitizeAttributes: [],
		beforeSanitizeElements: [],
		beforeSanitizeShadowDOM: [],
		uponSanitizeAttribute: [],
		uponSanitizeElement: [],
		uponSanitizeShadowNode: []
	};
}, $s = function(e, t, n, r) {
	return V(e, t) && Vo(e[t]) ? W(r.base ? ds(r.base) : {}, e[t], r.transform) : n;
}, ec = function(e, t, n) {
	let r = V(e, t) ? e[t] : void 0;
	return r && typeof r == "object" ? us(r) : n;
};
function tc() {
	let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : Xs(), t = (e) => tc(e);
	if (t.version = "3.5.0", t.removed = [], !e || !e.document || e.document.nodeType !== G.document || !e.Element) return t.isSupported = !1, t;
	let n = e.document, r = n, i = r.currentScript, a = e.HTMLTemplateElement, o = e.Node, s = e.Element, c = e.NodeFilter, l = e.DOMParser, u = e.trustedTypes, d = s.prototype, f = ps(d, "cloneNode"), p = ps(d, "remove"), m = ps(d, "removeChild"), h = ps(d, "removeAttributeNode"), g = ps(d, "nextSibling"), _ = ps(d, "childNodes"), v = ps(d, "parentNode"), y = ps(d, "shadowRoot"), b = ps(d, "attributes"), x = o && o.prototype ? ps(o.prototype, "nodeType") : null, S = o && o.prototype ? ps(o.prototype, "nodeName") : null, C = o && o.prototype ? ps(o.prototype, "ownerDocument") : null, w = function(e) {
		return x ? x(e) : e.nodeType;
	}, T = function(e) {
		return S ? S(e) : e.nodeName;
	}, E = ms(d, "namespaceURI"), D = function(e) {
		return E ? E(e) : e.namespaceURI;
	}, O = function(e) {
		return w(e) === G.element ? b(e) : null;
	};
	if (typeof a == "function") {
		let e = n.createElement("template");
		e.content && e.content.ownerDocument && (n = e.content.ownerDocument);
	}
	let k, ee = "", te, ne = !1, re = 0, ie = function() {
		if (re > 0) throw ss("A configured TRUSTED_TYPES_POLICY callback (createHTML or createScriptURL) must not call DOMPurify.sanitize, as that causes infinite recursion. Do not pass a policy whose callbacks wrap DOMPurify as TRUSTED_TYPES_POLICY; see the \"DOMPurify and Trusted Types\" section of the README.");
	}, ae = function(e) {
		ie(), re++;
		try {
			return k.createHTML(e);
		} finally {
			re--;
		}
	}, oe = function(e) {
		return k && Ue ? ae(e) : e;
	}, se = function(e) {
		ie(), re++;
		try {
			return k.createScriptURL(e);
		} finally {
			re--;
		}
	}, ce = function() {
		return ne ||= (te = Zs(u, i), !0), te;
	}, le = n, ue = le.implementation, de = le.createNodeIterator, fe = le.createDocumentFragment, pe = le.getElementsByTagName, me = r.importNode, A = Qs();
	t.isSupported = typeof To == "function" && typeof v == "function" && ue && ue.createHTMLDocument !== void 0;
	let he = Ds, ge = Os, _e = ks, ve = Ns, ye = Ps, be = Is, xe = Ls, Se = zs, Ce = Fs, j = null, we = W({}, [
		...gs,
		..._s,
		...vs,
		...bs,
		...Ss
	]), M = null, Te = W({}, [
		...Cs,
		...ws,
		...Ts,
		...Es
	]), Ee = null, De = null, Oe = null, ke = Object.seal(jo(null, {
		tagCheck: {
			writable: !0,
			configurable: !1,
			enumerable: !0,
			value: null
		},
		attributeCheck: {
			writable: !0,
			configurable: !1,
			enumerable: !0,
			value: null
		}
	})), Ae = !0, je = !0, Me = !1, Ne = !0, Pe = !1, Fe = !0, Ie = !1, Le = !1, Re = null, ze = null, Be = !1, Ve = !1, He = !1, Ue = !1, We = !0, Ge = !1, Ke = "user-content-", qe = !0, Je = !1, Ye = null, Xe = null, Ze = !1, Qe = null, $e = W({}, /* @__PURE__ */ "annotation-xml.audio.colgroup.desc.foreignobject.head.iframe.math.mi.mn.mo.ms.mtext.noembed.noframes.noscript.plaintext.script.selectedcontent.style.svg.template.thead.title.video.xmp".split(".")), et = null, tt = W({}, [
		"audio",
		"video",
		"img",
		"source",
		"image",
		"track"
	]), nt = null, rt = W({}, [
		"alt",
		"class",
		"for",
		"id",
		"label",
		"name",
		"pattern",
		"placeholder",
		"role",
		"summary",
		"title",
		"value",
		"style",
		"xmlns"
	]), it = "http://www.w3.org/1998/Math/MathML", at = "http://www.w3.org/2000/svg", ot = "http://www.w3.org/1999/xhtml", st = ot, ct = !1, lt = null, ut = W({}, [
		it,
		at,
		ot
	], Xo), dt = z(W({}, [
		"mi",
		"mo",
		"mn",
		"ms",
		"mtext"
	])), ft = null, pt = z(W({}, ["annotation-xml"])), mt = null, ht = z(jo(null)), gt = W({}, [
		"title",
		"style",
		"font",
		"a",
		"script"
	]), _t = null, vt = ["application/xhtml+xml", "text/html"], N = null, yt = null, bt = null, xt = n.createElement("form"), St = function(e) {
		return e instanceof RegExp || e instanceof Function;
	}, Ct = function() {
		let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
		e && typeof e == "object" || (e = {}), e = us(e), _t = vt.indexOf(e.PARSER_MEDIA_TYPE) === -1 ? "text/html" : e.PARSER_MEDIA_TYPE, N = _t === "application/xhtml+xml" ? Xo : Yo, j = $s(e, "ALLOWED_TAGS", we, { transform: N }), M = $s(e, "ALLOWED_ATTR", Te, { transform: N }), lt = $s(e, "ALLOWED_NAMESPACES", ut, { transform: Xo }), nt = $s(e, "ADD_URI_SAFE_ATTR", rt, {
			transform: N,
			base: rt
		}), et = $s(e, "ADD_DATA_URI_TAGS", tt, {
			transform: N,
			base: tt
		}), Qe = $s(e, "FORBID_CONTENTS", $e, { transform: N }), De = $s(e, "FORBID_TAGS", jo(null), { transform: N }), Oe = $s(e, "FORBID_ATTR", jo(null), { transform: N }), Ze = V(e, "USE_PROFILES") ? e.USE_PROFILES && typeof e.USE_PROFILES == "object" ? us(e.USE_PROFILES) : e.USE_PROFILES : !1, Ae = e.ALLOW_ARIA_ATTR !== !1, je = e.ALLOW_DATA_ATTR !== !1, Me = e.ALLOW_UNKNOWN_PROTOCOLS || !1, Ne = e.ALLOW_SELF_CLOSE_IN_ATTR !== !1, Pe = e.SAFE_FOR_TEMPLATES || !1, Fe = e.SAFE_FOR_XML !== !1, Ie = e.WHOLE_DOCUMENT || !1, Ve = e.RETURN_DOM || !1, He = e.RETURN_DOM_FRAGMENT || !1, Ue = e.RETURN_TRUSTED_TYPE || !1, Be = e.FORCE_BODY || !1, We = e.SANITIZE_DOM !== !1, Ge = e.SANITIZE_NAMED_PROPS || !1, qe = e.KEEP_CONTENT !== !1, Je = e.IN_PLACE || !1, Ce = hs(e.ALLOWED_URI_REGEXP) ? e.ALLOWED_URI_REGEXP : Fs, st = typeof e.NAMESPACE == "string" ? e.NAMESPACE : ot, ft = ec(e, "MATHML_TEXT_INTEGRATION_POINTS", dt), mt = ec(e, "HTML_INTEGRATION_POINTS", pt);
		let t = ec(e, "CUSTOM_ELEMENT_HANDLING", ht);
		if (Ee = jo(null), V(t, "tagNameCheck") && St(t.tagNameCheck) && (Ee.tagNameCheck = t.tagNameCheck), V(t, "attributeNameCheck") && St(t.attributeNameCheck) && (Ee.attributeNameCheck = t.attributeNameCheck), V(t, "allowCustomizedBuiltInElements") && typeof t.allowCustomizedBuiltInElements == "boolean" && (Ee.allowCustomizedBuiltInElements = t.allowCustomizedBuiltInElements), B(Ee), Pe && (je = !1), He && (Ve = !0), Ze && ((V(e, "ALLOWED_TAGS") || V(e, "ALLOWED_ATTR")) && typeof console < "u" && typeof console.warn == "function" && console.warn("DOMPurify: USE_PROFILES overrides ALLOWED_TAGS and ALLOWED_ATTR. Do not use these options together."), j = W({}, Ss), M = jo(null), Ze.html === !0 && (W(j, gs), W(M, Cs)), Ze.svg === !0 && (W(j, _s), W(M, ws), W(M, Es)), Ze.svgFilters === !0 && (W(j, vs), W(M, ws), W(M, Es)), Ze.mathMl === !0 && (W(j, bs), W(M, Ts), W(M, Es))), ke.tagCheck = null, ke.attributeCheck = null, V(e, "ADD_TAGS") && (typeof e.ADD_TAGS == "function" ? ke.tagCheck = e.ADD_TAGS : Vo(e.ADD_TAGS) && (j === we && (j = ds(j)), W(j, e.ADD_TAGS, N))), V(e, "ADD_ATTR") && (typeof e.ADD_ATTR == "function" ? ke.attributeCheck = e.ADD_ATTR : Vo(e.ADD_ATTR) && (M === Te && (M = ds(M)), W(M, e.ADD_ATTR, N))), V(e, "ADD_FORBID_CONTENTS") && Vo(e.ADD_FORBID_CONTENTS) && (Qe === $e && (Qe = ds(Qe)), W(Qe, e.ADD_FORBID_CONTENTS, N)), qe && (j["#text"] = !0), Ie && W(j, [
			"html",
			"head",
			"body"
		]), j.table && (j.tbody = !0, delete De.tbody), e.TRUSTED_TYPES_POLICY) {
			if (typeof e.TRUSTED_TYPES_POLICY.createHTML != "function") throw ss("TRUSTED_TYPES_POLICY configuration option must provide a \"createHTML\" hook.");
			if (typeof e.TRUSTED_TYPES_POLICY.createScriptURL != "function") throw ss("TRUSTED_TYPES_POLICY configuration option must provide a \"createScriptURL\" hook.");
			let t = k;
			k = e.TRUSTED_TYPES_POLICY;
			try {
				ee = ae("");
			} catch (e) {
				throw k = t, e;
			}
		} else e.TRUSTED_TYPES_POLICY === null ? (k = void 0, ee = "") : (k === void 0 && (k = ce()), k && typeof ee == "string" && (ee = ae("")));
		yt = z(e);
	}, wt = W({}, [
		..._s,
		...vs,
		...ys
	]), Tt = W({}, [...bs, ...xs]), Et = function(e, t, n) {
		return t === ot ? e === "svg" : t === it ? e === "svg" && (n === "annotation-xml" || ft[n]) : !!wt[e];
	}, Dt = function(e, t, n) {
		return t === ot ? e === "math" : t === at ? e === "math" && mt[n] : !!Tt[e];
	}, Ot = function(e, t, n) {
		return t === at && !mt[n] || t === it && !ft[n] ? !1 : !Tt[e] && (gt[e] || !wt[e]);
	}, kt = function(e) {
		let t = D(e), n = Yo(T(e)), r = v(e), i = st, a = "template";
		return r && w(r) === G.element && (i = D(r), a = Yo(T(r))), lt[t] ? t === at ? Et(n, i, a) : t === it ? Dt(n, i, a) : t === ot ? Ot(n, i, a) : _t === "application/xhtml+xml" : !1;
	}, At = function(e) {
		Ro(t.removed, { element: e }), Ut(e);
		try {
			v(e).removeChild(e);
		} catch {
			if (p(e), !v(e)) throw ss("a node selected for removal could not be detached from its tree and cannot be safely returned; refusing to sanitize in place");
		}
	}, jt = function(e, t, n) {
		try {
			h(e, t);
		} catch {
			try {
				e.removeAttribute(n);
			} catch {}
		}
	}, Mt = function(e) {
		It(e);
		let t = _(e);
		t && Fo(zo(t), (t) => {
			try {
				m(e, t);
			} catch {}
		}), w(e) === G.element && Pt(e, !1);
	}, Nt = function(e, n, r) {
		if (!r) try {
			r = n.getAttributeNode(e);
		} catch {
			r = null;
		}
		if (Ro(t.removed, {
			attribute: r || null,
			from: n
		}), r) jt(n, r, e);
		else try {
			n.removeAttribute(e);
		} catch {}
		if (e === "is") {
			if (Ve || He) try {
				At(n);
			} catch {}
			else try {
				n.setAttribute(e, "");
			} catch {}
		}
	}, Pt = function(e, t) {
		let n = b(e);
		if (n) for (let r = n.length - 1; r >= 0; --r) {
			let i = n[r], a = i && i.name;
			typeof a == "string" && !(t && M[N(a)]) && jt(e, i, a);
		}
	}, Ft = function(e, t) {
		let n = arguments.length > 2 && arguments[2] !== void 0 && arguments[2], r = [e];
		for (; r.length > 0;) {
			let e = r.pop();
			if (t(e) === !1) continue;
			if (n && w(e) === G.element) {
				let t = y(e);
				tn(t) && r.push(t);
			}
			let i = _(e);
			if (i) for (let e = i.length - 1; e >= 0; --e) r.push(i[e]);
		}
	}, It = function(e) {
		Ft(e, (e) => {
			w(e) === G.element && Pt(e, !0);
		});
	}, Lt = function(e) {
		let t = [];
		return Ft(e, (e) => {
			t.push(e);
		}, !0), t;
	}, Rt = function(e, t) {
		let n = Ho();
		Fo(Lt(e), (e) => {
			w(e) === G.element && Uo(n, e);
		}), Fo(t, (e) => {
			w(e) === G.element && !Wo(n, e) && Pt(e, !0);
		});
	}, zt = function(e, n) {
		let r = !1;
		return Fo(t.removed, (t) => {
			t.element && (r ||= t.element === e, It(t.element));
		}), Rt(e, n), r;
	}, Bt = function(e, t) {
		Mt(e), zt(e, t);
	}, P = function(e, t) {
		let n = Ye, r = null, i = () => (r || (r = Ho(), Fo(t, (e) => {
			Uo(r, e);
		})), r);
		for (let t = 0;; t++) {
			let r = Lt(e), a = [e], o = !1;
			if (Fo(r, (e) => {
				w(e) === G.documentFragment ? Ro(a, e) : !o && !Wo(n, e) && (o = Wo(i(), e));
			}), !o) return;
			if (t >= 8) throw ss("the tree kept changing during in-place sanitization; refusing to return it");
			Fo(a, (t, n) => {
				Vt(t, n > 0, e, i());
			});
		}
	}, Vt = function(e, t, n, r) {
		let i = qt(e), a;
		for (; a = i.nextNode();) Wo(r, a) && !Wo(Ye, a) && (t && F(A.uponSanitizeShadowNode, a, null), vn(a, n));
	}, Ht = function(e) {
		if (!Ye) return;
		Uo(Ye, e);
		let t = qo(Xe, e);
		if (t !== void 0) {
			if (t >= 8) throw ss("the tree kept changing during in-place sanitization; refusing to return it");
			Jo(Xe, e, t + 1);
		}
	}, Ut = function(e) {
		Ye && (Go(Ye, e), qo(Xe, e) === void 0 && Jo(Xe, e, 0));
	}, Wt = function(e, t) {
		return Fe ? e === "patchsrc" || e === "for" && t !== "label" && t !== "output" : !1;
	}, Gt = function(e) {
		Fe && Ft(e, (e) => {
			let t = w(e);
			if (t === G.processingInstruction || t === G.comment && H(Vs, e.data)) {
				try {
					p(e);
				} catch {}
				return !1;
			}
			if (t === G.element) {
				let t = e, n = N(T(e));
				try {
					t.hasAttribute && t.hasAttribute("patchsrc") && t.removeAttribute("patchsrc"), t.hasAttribute && t.hasAttribute("for") && Wt("for", n) && t.removeAttribute("for");
				} catch {}
			}
			return !0;
		});
	}, Kt = function(e) {
		let t = null, r = null;
		if (Be) e = "<remove></remove>" + e;
		else {
			let t = Zo(e, Ks);
			r = t && t[0];
		}
		_t === "application/xhtml+xml" && st === ot && (e = "<html xmlns=\"http://www.w3.org/1999/xhtml\"><head></head><body>" + e + "</body></html>");
		let i = k ? ae(e) : e;
		if (st === ot) try {
			t = new l().parseFromString(i, _t);
		} catch {}
		if (!t || !t.documentElement) {
			t = ue.createDocument(st, "template", null);
			try {
				t.documentElement.innerHTML = ct ? ee : i;
			} catch {}
		}
		let a = t.body || t.documentElement;
		return e && r && a.insertBefore(n.createTextNode(r), a.childNodes[0] || null), st === ot ? pe.call(t, Ie ? "html" : "body")[0] : Ie ? t.documentElement : a;
	}, qt = function(e) {
		let t = arguments.length > 1 && arguments[1] !== void 0 && arguments[1], n = C ? C(e) : e.ownerDocument;
		return de.call(n || e, e, (t ? 0 : c.SHOW_ELEMENT) | c.SHOW_COMMENT | c.SHOW_TEXT | c.SHOW_PROCESSING_INSTRUCTION | c.SHOW_CDATA_SECTION, null);
	}, Jt = function(e) {
		return e = Qo(e, he, " "), e = Qo(e, ge, " "), e = Qo(e, _e, " "), e;
	}, Yt = function(e) {
		Qt(e);
		let t = e.querySelectorAll?.call(e, "template");
		t && Fo(t, (e) => {
			tn(e.content) && Yt(e.content);
		});
	}, Xt = W({}, [
		"caption",
		"colgroup",
		"col",
		"thead",
		"tbody",
		"tfoot",
		"tr",
		"td",
		"th",
		"style",
		"script",
		"template"
	]), Zt = function(e) {
		if (_t === "application/xhtml+xml") return;
		let t = e.querySelectorAll?.call(e, "table,tbody,thead,tfoot,tr,colgroup");
		t && t.length !== 0 && Fo(t, (t) => {
			Fo(zo(_(t)), (n) => {
				let r = w(n);
				if (!(r === G.text ? H(js, n.data) : r === G.element && !Xt[Yo(T(n))])) return;
				let i = t;
				for (; i && Yo(T(i)) !== "table";) i = i === e ? null : v(i);
				let a = i && i !== e ? v(i) : null;
				if (a) try {
					a.insertBefore(n, i);
				} catch {}
			});
		});
	}, Qt = function(e) {
		Zt(e), e.normalize();
		let t = qt(e, !0), n = null, r = t.nextNode();
		for (; r;) {
			let e = r.data;
			if (H(Ms, e) && (e = Qo(e, Ms, ""), r.data = e), H(As, e) && (e = Jt(e), r.data = e), e && w(r) === G.text) {
				if (n) {
					let t = n.data;
					H(As, t[t.length - 1] + e[0]) && (n.data = Jt(t + e[0]));
				}
				n = r;
			}
			r = t.nextNode();
		}
	}, $t = function(e) {
		let t = S ? S(e) : null;
		return typeof t != "string" || N(t) !== "form" ? !1 : typeof e.nodeName != "string" || typeof e.textContent != "string" || typeof e.removeChild != "function" || e.attributes !== b(e) || typeof e.removeAttribute != "function" || typeof e.removeAttributeNode != "function" || typeof e.getAttributeNode != "function" || typeof e.setAttribute != "function" || typeof e.namespaceURI != "string" || typeof e.insertBefore != "function" || typeof e.hasChildNodes != "function" || e.nodeType !== x(e) || e.childNodes !== _(e);
	}, en = function(e) {
		if (!x || typeof e != "object" || !e) return null;
		try {
			let t = x(e);
			return typeof t == "number" ? t : null;
		} catch {
			return null;
		}
	}, tn = function(e) {
		return en(e) === G.documentFragment;
	}, nn = function(e) {
		return en(e) !== null;
	};
	function F(e, n, r) {
		e.length !== 0 && Fo(e, (e) => {
			e.call(t, n, r, yt);
		});
	}
	let rn = function(e, t) {
		let n = !!Ys[t], r = !!qs[t];
		return !n && !r && !Js[t] || D(e) !== ot ? !1 : n ? e.hasChildNodes() : nn(e.firstElementChild) ? !0 : r && typeof e.textContent == "string" && H(Bs, e.textContent);
	}, an = function(e, t, n) {
		return !!(Fe && n === G.element && e.hasChildNodes() && !nn(e.firstElementChild) && H(Bs, e.textContent) && H(Bs, e.innerHTML) || Fe && n === G.element && rn(e, t) || n === G.processingInstruction || Fe && n === G.comment && H(Hs, e.data));
	}, on = function(e, t) {
		return e instanceof RegExp ? H(e, t) : e instanceof Function && !!e(t, ...[...arguments].slice(2));
	}, sn = function(e, t, n) {
		if (!De[t] && pn(t) && on(Ee.tagNameCheck, t)) return !1;
		if (qe && !Qe[t] && !Qe[Yo(t)]) {
			let t = v(e), r = _(e);
			if (r && t) {
				let i = r.length;
				for (let a = i - 1; a >= 0; --a) {
					let i = e === n ? f(r[a], !0) : r[a];
					t.insertBefore(i, g(e));
				}
			}
		}
		return At(e), !0;
	}, cn = function(e, t, n, r) {
		return e.length === 0 ? t : t === n || t === r ? ds(t) : t;
	}, ln = function(e, t) {
		return e === t || v(e) !== null ? !1 : (Je && It(e), Ut(e), !0);
	}, un = function(e, n) {
		if (Ht(e), F(A.beforeSanitizeElements, e, null), ln(e, n)) return !0;
		if ($t(e)) return At(e), !0;
		let r = N(T(e)), i = w(e);
		if (j = cn(A.uponSanitizeElement, j, we, Re), F(A.uponSanitizeElement, e, {
			tagName: r,
			allowedTags: j
		}), ln(e, n)) return !0;
		if (an(e, r, i)) return At(e), !0;
		if ((De[r] || !(ke.tagCheck instanceof Function && ke.tagCheck(r)) && !j[r]) && sn(e, r, n)) return !0;
		if (i === G.element && !kt(e) || (r === "noscript" || r === "noembed" || r === "noframes") && H(Us, e.innerHTML)) return At(e), !0;
		if (Pe && i === G.text) {
			let n = e.textContent, r = Jt(n);
			n !== r && (Ro(t.removed, { element: e.cloneNode() }), e.textContent = r);
		}
		return F(A.afterSanitizeElements, e, null), ln(e, n);
	}, dn = function(e, t, r) {
		if (Oe[t] || Wt(t, e) || We && (t === "id" || t === "name") && (r in n || r in xt)) return !1;
		let i = M[t] || ke.attributeCheck instanceof Function && ke.attributeCheck(t, e);
		if (je && H(ve, t) || Ae && H(ye, t)) return !0;
		if (!i) return pn(e) && on(Ee.tagNameCheck, e) && on(Ee.attributeNameCheck, t, e) || t === "is" && Ee.allowCustomizedBuiltInElements && on(Ee.tagNameCheck, r);
		if (nt[t]) return !0;
		let a = Qo(r, xe, "");
		return H(Ce, a) || (t === "src" || t === "xlink:href" || t === "href") && e !== "script" && $o(r, "data:") === 0 && et[e] || Me && !H(be, a) ? !0 : !r;
	}, fn = W({}, [
		"annotation-xml",
		"color-profile",
		"font-face",
		"font-face-format",
		"font-face-name",
		"font-face-src",
		"font-face-uri",
		"missing-glyph"
	]), pn = function(e) {
		return !fn[Yo(e)] && H(Se, e);
	}, mn = function(e, t, n, r) {
		if (k && typeof u == "object" && typeof u.getAttributeType == "function" && !n) switch (u.getAttributeType(e, t)) {
			case "TrustedHTML": return ae(r);
			case "TrustedScriptURL": return se(r);
		}
		return r;
	}, hn = function(e, t, n, r) {
		try {
			return n ? e.setAttributeNS(n, t, r) : e.setAttribute(t, r), !$t(e) || (At(e), !1);
		} catch {
			return Nt(t, e), !1;
		}
	}, gn = function(e, t) {
		return Fe && H(Gs, t) ? !0 : Yo(e) === "attributename" && $o(t, "href") !== -1;
	}, _n = function(e, n) {
		if (F(A.beforeSanitizeAttributes, e, null), ln(e, n)) return;
		let r = O(e);
		if (!r || $t(e)) return;
		M = cn(A.uponSanitizeAttribute, M, Te, ze);
		let i = {
			attrName: "",
			attrValue: "",
			keepAttr: !0,
			allowedAttributes: M,
			forceKeepAttr: void 0
		}, a = r.length, o = N(T(e));
		for (; a--;) {
			let n = r[a];
			if (!n) continue;
			let s = n.name, c = n.namespaceURI, l = n.value, u = N(s), d = l, f = s === "value" ? d : es(d), p = !1;
			i.attrName = u, i.attrValue = f, i.keepAttr = !0, i.forceKeepAttr = void 0, F(A.uponSanitizeAttribute, e, i), f = i.attrValue, Ge && (u === "id" || u === "name") && $o(f, Ke) !== 0 && (Nt(s, e, n), f = Ke + f, p = !0), gn(s, f) ? Nt(s, e, n) : i.forceKeepAttr || (i.keepAttr ? !Ne && H(Ws, f) ? Nt(s, e, n) : (Pe && (f = Jt(f)), dn(o, u, f) ? (f = mn(o, u, c, f), f !== d && hn(e, s, c, f) && p && Lo(t.removed)) : Nt(s, e, n)) : Nt(s, e, n));
		}
		F(A.afterSanitizeAttributes, e, null), ln(e, n);
	}, vn = function(e, t) {
		un(e, t), _n(e, t), tn(e.content) && yn(e.content);
	}, yn = function(e) {
		let t = null, n = qt(e);
		for (F(A.beforeSanitizeShadowDOM, e, null); t = n.nextNode();) if (F(A.uponSanitizeShadowNode, t, null), vn(t, e), w(t) === G.element) {
			let e = y(t);
			tn(e) && (bn(e), yn(e));
		}
		Pe && Qt(e), F(A.afterSanitizeShadowDOM, e, null);
	}, bn = function(e) {
		let t = [{
			node: e,
			shadow: null
		}];
		for (; t.length > 0;) {
			let e = t.pop();
			if (e.shadow) {
				yn(e.shadow);
				continue;
			}
			let n = e.node, r = w(n) === G.element, i = _(n);
			if (i) for (let e = i.length - 1; e >= 0; --e) t.push({
				node: i[e],
				shadow: null
			});
			if (r) {
				let e = S ? S(n) : null;
				if (typeof e == "string" && N(e) === "template") {
					let e = n.content;
					tn(e) && t.push({
						node: e,
						shadow: null
					});
				}
			}
			if (r) {
				let e = y(n);
				tn(e) && t.push({
					node: null,
					shadow: e
				}, {
					node: e,
					shadow: null
				});
			}
		}
	}, xn = function(e) {
		let n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}, i = null, a = null, o = null, s = null;
		if (ct = !e, ct && (e = "<!-->"), typeof e != "string" && !nn(e) && (e = fs(e), typeof e != "string")) throw ss("dirty is not a string, aborting");
		if (!t.isSupported) return e;
		Le ? (j = Re, M = ze) : Ct(n), bt = yt, t.removed = [];
		let c = Je && typeof e != "string" && nn(e), l = [], u = Ye, d = Xe;
		if (c) {
			Gt(e), l = Lt(e);
			let t = T(e);
			if (typeof t == "string") {
				let n = N(t);
				if (!j[n] || De[n]) throw Bt(e, l), ss("root node is forbidden and cannot be sanitized in-place");
			}
			if ($t(e)) throw Bt(e, l), ss("root node is clobbered and cannot be sanitized in-place");
			Ye = Ho(), Xe = Ko();
		} else if (nn(e)) i = Kt("<!---->"), a = i.ownerDocument.importNode(e, !0), a.nodeType === G.element && a.nodeName === "BODY" || a.nodeName === "HTML" ? i = a : i.appendChild(a), bn(i);
		else {
			if (!Ve && !Pe && !Ie && e.indexOf("<") === -1) return oe(e);
			if (i = Kt(e), !i) return Ve ? null : Ue ? ee : "";
		}
		i && Be && At(i.firstChild);
		let f = c ? e : i;
		try {
			c && bn(e);
			let t = qt(f);
			for (; o = t.nextNode();) vn(o, f);
			c && P(e, l);
		} catch (t) {
			throw c && Bt(e, l), t;
		} finally {
			Ye = u, Xe = d;
		}
		if (c) {
			if (zt(e, l)) throw ss("a node selected for removal could not be safely returned; refusing to sanitize in place");
			return Pe && Yt(e), e;
		}
		if (Ve) {
			if (Pe && Yt(i), He) for (s = fe.call(i.ownerDocument); i.firstChild;) s.appendChild(i.firstChild);
			else s = i;
			return (M.shadowroot || M.shadowrootmode) && (s = me.call(r, s, !0)), s;
		}
		Pe && Qt(i);
		let p = Ie ? i.outerHTML : i.innerHTML;
		return Ie && j["!doctype"] && i.ownerDocument && i.ownerDocument.doctype && i.ownerDocument.doctype.name && H(Rs, i.ownerDocument.doctype.name) && (p = "<!DOCTYPE " + i.ownerDocument.doctype.name + ">\n" + p), oe(p);
	};
	return t.sanitize = function(e) {
		let n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}, r = bt, i = j, a = M, o = t.removed;
		bt = null;
		try {
			return xn(e, n);
		} finally {
			bt = r, r && (Le || Ct(r), j = i, M = a, t.removed = o);
		}
	}, t.setConfig = function() {
		let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
		Ct(e), Le = !0, Re = j, ze = M;
	}, t.clearConfig = function() {
		yt = null, Le = !1, Re = null, ze = null, k = te, ee = "";
	}, t.isValidAttribute = function(e, t, n) {
		yt || Ct({});
		let r = N(e), i = N(t);
		return typeof n == "string" && (gn(t, n) || !Ne && H(Ws, n)) ? !1 : dn(r, i, n);
	}, t.addHook = function(e, t) {
		typeof t == "function" && V(A, e) && Ro(A[e], t);
	}, t.removeHook = function(e, t) {
		if (V(A, e)) {
			if (t !== void 0) {
				let n = Io(A[e], t);
				return n === -1 ? void 0 : Bo(A[e], n, 1)[0];
			}
			return Lo(A[e]);
		}
	}, t.removeHooks = function(e) {
		V(A, e) && (A[e] = []);
	}, t.removeAllHooks = function() {
		A = Qs();
	}, t;
}
var nc = tc(), K, rc, ic, ac, oc, sc, cc, lc, uc, dc, fc, pc = Symbol.for("pv"), mc = {}, hc = [], gc = /^m(i|n|o|s|text|space)$/, _c = Array.isArray, vc = hc.slice, yc = Object.assign;
function bc(e) {
	e && e.parentNode && e.remove();
}
function xc(e, t, n) {
	var r, i, a, o = yc({}, e.props), s = arguments.length;
	for (a in t) a == "key" ? r = t[a] : a == "ref" && typeof e.type != "function" ? i = t[a] : o[a] = t[a];
	return s > 2 && (o.children = s > 3 ? vc.call(arguments, 2) : n), Sc(e.type, o, r === void 0 ? e.key : r, i === void 0 ? e.ref : i, null);
}
function Sc(e, t, n, r, i) {
	var a = {
		type: e,
		props: t,
		key: n,
		ref: r,
		__k: null,
		__: null,
		__b: 0,
		__e: null,
		__c: null,
		constructor: pc,
		__v: i || ++rc,
		__i: -1,
		__u: 0
	};
	return !i && K.vnode && K.vnode(a), a;
}
function Cc(e) {
	return e.children;
}
function wc(e, t) {
	this.props = e, this.context = t, this.__g = 0;
}
function Tc(e, t) {
	if (t == null) return e.__ && Tc(e.__, e.__i + 1);
	for (var n; t < e.__k.length; t++) if ((n = e.__k[t]) && n.__e) return n.__e;
	return typeof e.type != "function" || e.props.__P ? null : Tc(e);
}
function Ec(e) {
	var t, n = e.__v, r = n.__e, i = [], a = [], o = e.__P;
	o && ((t = yc({ constructor: pc }, n)).__v = n.__v + 1, K.vnode && K.vnode(t), Lc(o, t, n, e.__n, o.namespaceURI, 32 & n.__u ? [r] : null, i, r || Tc(n), 32 & n.__u, a), t.__v = n.__v, t.__.__k[t.__i] = t, Bc(i, t, a), n.__ = n.__e = null, t.__e != r && Dc(t));
}
function Dc(e) {
	if ((e = e.__) && e.__c && !e.props.__P) return e.__e = null, e.__k.some(function(t) {
		return t && (e.__e = t.__e);
	}), Dc(e);
}
function Oc(e) {
	(8 & e.__g || (e.__g |= 8, ac.push(e), sc++)) && oc == K.debounceRendering || ((oc = K.debounceRendering) || queueMicrotask)(kc);
}
function kc() {
	try {
		for (var e, t = 1; ac.length;) ac.length > t && ac.sort(cc), e = ac.shift(), t = ac.length, 8 & e.__g && Ec(e);
	} finally {
		(sc = ac.length) && (oc || queueMicrotask)(kc);
	}
}
function Ac(e, t, n, r, i, a, o, s, c, l, u) {
	var d, f, p, m, h, g, _ = r.__k || hc, v = t.length;
	for (c = jc(n, t, _, c, v), d = 0; d < v; d++) (p = n.__k[d]) != null && (f = ~p.__i && _[p.__i] || mc, p.__i = d, g = Lc(e, p, f, i, a, o, s, c, l, u), m = p.__e, (f.ref != p.ref || 8 & f.__u) && (f.ref && Hc(f.ref, null, p, f), p.ref && u.push(p.ref, p.__c || m, p)), h ||= m, 4 & p.__u ? (c = Mc(p, c, e, !f.__v), f.__e && (f.__e = null)) : typeof p.type == "function" && g !== void 0 ? c = g : m && (c = m.nextSibling), p.__u &= -21);
	return n.__e = h, c;
}
function jc(e, t, n, r, i) {
	var a, o, s, c, l, u, d, f, p, m = n.length, h = m, g = 0, _ = 0, v = e.__k = Array(i);
	for (a = 0; a < i; a++) (o = t[a]) != null && typeof o != "boolean" && typeof o != "function" ? (typeof o != "object" || o.constructor === String ? o = v[a] = Sc(null, o) : _c(o) ? o = v[a] = Sc(Cc, { children: o }) : o.constructor === pc && o.__b ? o = v[a] = Sc(o.type, o.props, o.key, o.ref, o.__v) : v[a] = o, c = a + g, o.__ = e, o.__b = e.__b + 1, s = null, ~(l = o.__i = Nc(o, n, c, h)) && (h--, (s = n[l]) && (s.__u |= 2)), s && s.__v ? (o.__u |= 16, l == c - 1 ? g-- : l == c + 1 ? g++ : l != c && (l > c ? g-- : g++, _ = 1)) : (~l || (i > m ? g-- : i < m && g++), typeof o.type != "function" && (o.__u |= 4))) : v[a] = null;
	if (_) {
		for (u = [], d = [], a = 0; a < i; a++) if ((o = v[a]) && 16 & o.__u) {
			for (g = 0, f = u.length; g < f;) u[p = g + f >> 1] < o.__i ? g = p + 1 : f = p;
			u[g] = o.__i, d[a] = g + 1;
		}
		for (g = u.length; a--;) d[a] && (d[a] == g ? g-- : v[a].__u |= 4);
	}
	if (h) for (a = 0; a < m; a++) !(s = n[a]) || 2 & s.__u || (s.__e == r && (r = Tc(s)), Uc(s, s));
	return r;
}
function Mc(e, t, n, r) {
	var i, a, o, s;
	if (typeof e.type == "function") {
		if (e.props.__P) return t;
		if (i = e.__k) for (a = 0; a < i.length; a++) i[a] && (i[a].__ = e, t = Mc(i[a], t, n, !1));
		return t;
	}
	for (t && !t.parentNode && (t = Tc(e)) && !t.parentNode && (t = null), o = e.__e, s = t; s && s.nodeType == 8;) s = s.nextSibling;
	for (o != s && (!r && n.moveBefore && o.parentNode ? n.moveBefore(o, t) : n.insertBefore(o, t || null)), t = o; (t &&= t.nextSibling) && t.nodeType == 8 && !t.data.startsWith("$s"););
	return t;
}
function Nc(e, t, n, r) {
	var i, a = e.key, o = e.type, s = t[n], c = s && !(2 & s.__u);
	if (s === null && a == null || c && a == s.key && o == s.type) return n;
	if (r > +!!c) {
		for (i = n - 1; i >= 0; i--) if ((s = t[i]) && !(2 & s.__u) && a == s.key && o == s.type) return i;
		for (i = n + 1; i < t.length; i++) if ((s = t[i]) && !(2 & s.__u) && a == s.key && o == s.type) return i;
	}
	return -1;
}
function Pc(e, t, n) {
	n ??= "", t[0] == "-" ? e.setProperty(t, n) : e[t] = n;
}
function Fc(e, t, n, r, i) {
	var a, o;
	if (t == "style") {
		if (typeof n == "string") e.style.cssText = n;
		else {
			if (typeof r == "string" && (e.style.cssText = r = ""), r) for (t in r) n && t in n || Pc(e.style, t);
			if (n) for (t in n) r && n[t] == r[t] || Pc(e.style, t, n[t]);
		}
	} else if (t[0] == "o" && t[1] == "n") typeof n != "function" && (n = null), typeof r != "function" && (r = null), (e.__e ||= {})[t] = n, n && r || (o = fc[t] || (fc[t] = Ic(t)), (e.__a ||= {})[t] = dc, a = t != (t = t.replace(uc, "$1")), (t = t.slice(2))[0] < "a" && (t = t.toLowerCase()), n ? e.addEventListener(t, o, a) : e.removeEventListener(t, o, a));
	else {
		if (i == "http://www.w3.org/2000/svg") t = t.replace(/xlink(H|:h)/, "h").replace(/sName$/, "s");
		else if (t != "width" && t != "height" && t != "href" && t != "list" && t != "form" && t != "tabIndex" && t != "download" && t != "rowSpan" && t != "colSpan" && t != "role" && t != "popover" && t in e) try {
			e[t] = n ?? "";
			return;
		} catch {}
		if (typeof n == "function") return;
		n == null || !1 === n && t[4] != "-" ? e.removeAttribute(t) : e.setAttribute(t, t == "popover" && n == 1 ? "" : n);
	}
}
function Ic(e) {
	return function(t) {
		var n = this.__e;
		if (n) {
			if (n = n[e], t[lc] == null) t[lc] = dc++;
			else if (t[lc] < this.__a[e]) return;
			return n(K.event ? K.event(t) : t);
		}
	};
}
function Lc(e, t, n, r, i, a, o, s, c, l) {
	var u, d, f, p, m, h, g, _, v, y, b, x, S, C, w, T, E, D, O = t.type;
	if (t.constructor !== pc) return null;
	128 & n.__u && (c = 32 & n.__u, u = n.__c.__z) && (t.__u |= c, d = a = [], u.nodeType == 8 ? s = Rc(u, a) : a.push(u), s = a[0] || s), (u = K.__b) && u(t);
	n: if (typeof O == "function") {
		f = o.length;
		try {
			if (_ = t.props, v = (u = O.prototype) && u.render, y = (u = O.contextType) && r[u.__c], b = u ? y ? y.props.value : u.__ : r, (p = n.__c) ? (t.__c = p, 2 & p.__g && (p.__g |= 1)) : (v ? t.__c = p = new O(_, b) : (t.__c = p = new wc(_, b), p.constructor = O, p.render = Wc), y && y.sub(p), p.state || (p.state = {}), p.__n = r, p.__g |= 8, p.__h = [], p.__k = []), v && (p.__s || (p.__s = p.state), O.getDerivedStateFromProps && (p.__s == p.state && (p.__s = yc({}, p.__s)), yc(p.__s, O.getDerivedStateFromProps(_, p.__s)))), m = p.props, h = p.state, p.__v = t, n.__c) {
				if (_ !== m && v && !O.getDerivedStateFromProps && p.componentWillReceiveProps && p.componentWillReceiveProps(_, b), t.__v == n.__v && !(8 & p.__g) || !(4 & p.__g) && p.shouldComponentUpdate && !1 === p.shouldComponentUpdate(_, p.__s, b)) {
					t.__v != n.__v && (p.props = _, p.state = p.__s, p.__g &= -9), t.__e = n.__e, t.__k = n.__k, t.__k.some(function(e) {
						e && (e.__ = t);
					}), hc.push.apply(p.__h, p.__k), p.__k = [], p.__h.length && o.push(p), s = Tc(n);
					break n;
				}
				p.componentWillUpdate && p.componentWillUpdate(_, p.__s, b), v && p.componentDidUpdate && p.__h.push(function() {
					p.componentDidUpdate(m, h, g);
				});
			} else v && !O.getDerivedStateFromProps && p.componentWillMount && p.componentWillMount(), v && p.componentDidMount && p.__h.push(p.componentDidMount);
			p.context = b, p.props = _, p.__P = e, p.__g &= -5, x = K.__r, S = v ? 25 : 0;
			do
				p.__g &= -9, x && x(t), u = p.render(p.props, p.state = p.__s, p.context);
			while (8 & p.__g && ++S < 25);
			v && (hc.push.apply(p.__h, p.__k), p.__k = []), p.state = p.__s, p.getChildContext && (r = yc({}, r, p.getChildContext())), v && n.__c && p.getSnapshotBeforeUpdate && (g = p.getSnapshotBeforeUpdate(m, h)), C = u && u.type === Cc && u.key == null ? u.props.children : u, _.__P && (u = s, i = (e = _.__P).namespaceURI, c = a = null, n.props && n.props.__P != e && (n.__k.some(function(e) {
				e && Uc(e, e);
			}), n.__k = null), s = n.__k ? Tc(n, 0) : null), s = Ac(e, _c(C) ? C : [C], t, n, r, i, a, o, s, c, l), _.__P && (t.__e = null, s = u), t.__u &= -161, d && d.some(bc), p.__h.length && o.push(p), 1 & p.__g && (p.__g &= -4);
		} catch (e) {
			if (o.length = f, t.__v = null, c || a) {
				if (e && e.then) {
					if (t.__u |= 128 | c, a) {
						for (~(E = a.indexOf(s || void 0)) || (E = a.length); (D = a[E - 1]) && D.nodeType == 8;) E--;
						for (; E < a.length; E++) if (D = a[E]) {
							if (a[E] = null, w) {
								if (D == T) break;
							} else {
								if (D.nodeType != 8) break;
								D.data.startsWith("$s") && (T = Rc(w = D));
							}
						}
					}
					if (!w) {
						for (; s && s.nodeType == 8 && s.nextSibling;) s = s.nextSibling;
						w = s;
					}
					(u = Rc(w = t.__c.__z || (t.__c.__z = w))) ? (t.__e = w, s = u) : t.__e = s, s &&= s.nextSibling;
				} else a && a.some(bc);
			} else t.__e = n.__e;
			t.__k ||= n.__k || [], e && e.then || zc(t), K.__e(e, t, n);
		}
	} else s = t.__e = Vc(n.__e, t, n, r, i, a, o, c, l, e);
	return (u = K.diffed) && u(t), s;
}
function Rc(e, t) {
	if (e && e.nodeType == 8 && e.data.startsWith("$s")) for (var n = 1; e = e.nextSibling;) {
		if (e.nodeType == 8) {
			if (e.data.startsWith("$s")) n++;
			else if (e.data.startsWith("/$s") && !--n) return e;
		}
		t && t.push(e);
	}
}
function zc(e) {
	e && (e.__c && (e.__c.__g |= 4), e.__k && e.__k.some(zc));
}
function Bc(e, t, n) {
	for (var r = 0; r < n.length;) Hc(n[r++], n[r++], n[r++]);
	K.__c && K.__c(t, e), e.some(function(t) {
		try {
			e = t.__h, t.__h = [], e.some(function(e) {
				e.call(t);
			});
		} catch (e) {
			K.__e(e, t.__v);
		}
	});
}
function Vc(e, t, n, r, i, a, o, s, c, l) {
	var u, d, f, p, m, h, g, _, v = n.props || mc, y = t.props, b = t.type;
	if (b == "svg" ? i = "http://www.w3.org/2000/svg" : b == "math" ? i = "http://www.w3.org/1998/Math/MathML" : i ||= "http://www.w3.org/1999/xhtml", a) {
		for (u = 0; u < a.length; u++) if ((m = a[u]) && (b ? m.localName == b : m.nodeType == 3)) {
			e = m, a[u] = null;
			break;
		}
	}
	if (!e) {
		if (_ = l.ownerDocument || document, !b) return _.createTextNode(y);
		e = _.createElementNS(i, b, y.is ? y : l), s &&= (K.__m && K.__m(t, a), !1), a = null;
	}
	if (b) {
		if (l = b == "template" && e.content || e, a = b == "textarea" && y.defaultValue != null ? null : a && vc.call(l.childNodes), !s && a) for (v = {}, u = 0; u < e.attributes.length; u++) v[(m = e.attributes[u]).name] = m.value;
		for (u in v) m = v[u], u == "dangerouslySetInnerHTML" ? f = m : u == "children" || u in y || u == "value" && "defaultValue" in y || u == "checked" && "defaultChecked" in y || Fc(e, u, null, m, i);
		for (u in y) m = y[u], u == "children" ? p = m : u == "dangerouslySetInnerHTML" ? d = m : u == "value" ? h = m : u == "checked" ? g = m : s && typeof m != "function" || v[u] === m || Fc(e, u, m, v[u], i);
		d ? (s || f && (d.__html == f.__html || d.__html == e.innerHTML) || (e.innerHTML = d.__html), t.__k = []) : (f && (e.textContent = ""), (b == "foreignObject" || i == "http://www.w3.org/1998/Math/MathML" && gc.test(b)) && (i = "http://www.w3.org/1999/xhtml"), Ac(l, _c(p) ? p : [p], t, n, r, i, a, o, a ? a[0] : n.__k && Tc(n, 0), s, c), a && a.some(bc)), s && b != "textarea" || (u = "value", b == "progress" && h == null ? e.removeAttribute(u) : h == null || h === e[u] && (b != "progress" || h) || Fc(e, u, h, v[u], i), u = "checked", g != null && g != e[u] && Fc(e, u, g, v[u], i));
	} else v === y || s && e.data == y || (e.data = y);
	return e;
}
function Hc(e, t, n, r) {
	try {
		typeof e == "function" ? t ? t.__x = e(t) || 1 : (r &&= r.__c || r.__e) && (t = r.__x) && (r.__x = null, typeof t == "function" ? t() : e(null)) : e.current = t;
	} catch (e) {
		K.__e(e, n);
	}
}
function Uc(e, t, n) {
	var r, i, a, o;
	if (K.unmount && K.unmount(e), !(r = e.ref) || r.current && r.current != e.__e || Hc(r, null, t, e), r = e.__c) {
		if (r.componentWillUnmount) try {
			r.componentWillUnmount();
		} catch (e) {
			K.__e(e, t);
		}
		r.__P = r.__n = null;
	}
	if (r = e.__k) for (o = 0; o < r.length; o++) r[o] && Uc(r[o], t, typeof e.type != "function" || n && !e.props.__P);
	!n && (r = e.__c) && (r = r.__z) && (i = Rc(r, a = [])) && (r == e.__e && a.some(bc), bc(i), bc(r)), n || bc(e.__e), e.__e = e.__c = e.__ = null;
}
function Wc(e, t, n) {
	return this.constructor(e, n);
}
function Gc(e, t) {
	var n, r, i, a;
	K.__ && K.__(e, t), t.nodeType == 9 && (t = t.documentElement), r = (n = e && 32 & e.__u) ? null : t.__k, t.__k = Sc(Cc, { children: [e] }), i = [], a = [], Lc(t, t.__k, r || mc, mc, t.namespaceURI, r ? null : t.firstChild ? vc.call(t.childNodes) : null, i, r ? r.__e : t.firstChild, n, a), Bc(i, t.__k, a), t.__k.props.children = null;
}
K = { __e: function(e, t, n, r) {
	for (var i, a, o; t = t.__;) if ((i = t.__c) && !(1 & i.__g)) {
		i.__g |= 4;
		try {
			if ((o = (a = i.constructor) && a.getDerivedStateFromError) && i.setState(a.getDerivedStateFromError(e)), i.componentDidCatch && (i.componentDidCatch(e, r || {}), o = 1), o && 8 & i.__g) return void (i.__g |= 2);
		} catch (t) {
			e = t;
		}
	}
	throw sc = 0, e;
} }, rc = 0, ic = function(e) {
	return e != null && e.constructor === pc;
}, wc.prototype.setState = function(e, t) {
	var n = this.__s;
	n && n != this.state || (n = this.__s = yc({}, this.state)), typeof e == "function" && (e = e(yc({}, n), this.props)), e && (yc(n, e), this.__v && (t && this.__k.push(t), Oc(this)));
}, wc.prototype.forceUpdate = function(e) {
	this.__v && (this.__g |= 4, e && this.__h.push(e), Oc(this));
}, wc.prototype.render = Cc, ac = [], sc = 0, cc = function(e, t) {
	return e.__v.__b - t.__v.__b;
}, lc = Symbol(), uc = /(PointerCapture)$|Capture$/i, dc = 0, fc = {};
// node_modules/float-tooltip/dist/float-tooltip.mjs
var Kc = (e) => {
	if (typeof e != "object") return e;
	let t = xc(e);
	return t.props && (t.props = { ...t.props }, t?.props?.children && (t.props.children = Array.isArray(t.props.children) ? t.props.children.map(Kc) : Kc(t.props.children))), t;
}, qc = (e) => ic(xc(e)), Jc = (e, t) => {
	delete t.__k, Gc(Kc(e), t);
};
function Yc(e, t) {
	t === void 0 && (t = {});
	var n = t.insertAt;
	if (typeof document < "u") {
		var r = document.head || document.getElementsByTagName("head")[0], i = document.createElement("style");
		i.type = "text/css", n === "top" && r.firstChild ? r.insertBefore(i, r.firstChild) : r.appendChild(i), i.styleSheet ? i.styleSheet.cssText = e : i.appendChild(document.createTextNode(e));
	}
}
Yc(".float-tooltip-kap {\n  position: absolute;\n  width: max-content; /* prevent shrinking near right edge */\n  max-width: max(50%, 150px);\n  padding: 3px 5px;\n  border-radius: 3px;\n  font: 12px sans-serif;\n  color: #eee;\n  background: rgba(0,0,0,0.6);\n  pointer-events: none;\n}\n");
var Xc = Oa({
	props: {
		content: { default: !1 },
		offsetX: { triggerUpdate: !1 },
		offsetY: { triggerUpdate: !1 }
	},
	methods: { positionFromEvent(e, t) {
		let n = e.container, r = Jt(t, n), i = n.offsetWidth, a = n.offsetHeight, o = [e.offsetX === null || e.offsetX === void 0 ? `-${r[0] / i * 100}%` : typeof e.offsetX == "number" ? `calc(-50% + ${e.offsetX}px)` : e.offsetX, e.offsetY === null || e.offsetY === void 0 ? a > 130 && a - r[1] < 100 ? "calc(-100% - 6px)" : "21px" : typeof e.offsetY == "number" ? e.offsetY < 0 ? `calc(-100% - ${Math.abs(e.offsetY)}px)` : `${e.offsetY}px` : e.offsetY];
		return e.tooltipEl.style("left", r[0] + "px").style("top", r[1] + "px").style("transform", `translate(${o.join(",")})`), this;
	} },
	init: function(e, t, { style: n = {} } = {}) {
		let r = Ut(e && typeof e == "object" && e.node && typeof e.node == "function" ? e.node() : e);
		t.container = r.node(), r.style("position") === "static" && r.style("position", "relative"), t.tooltipEl = r.append("div").attr("class", "float-tooltip-kap"), Object.entries(n).forEach(([e, n]) => t.tooltipEl.style(e, n)), t.tooltipEl.style("left", "-10000px").style("display", "none");
		let i = `tooltip-${Math.round(Math.random() * 0xe8d4a51000)}`;
		t.mouseInside = !1, r.on(`mousemove.${i}`, (e) => {
			t.mouseInside = !0, this.positionFromEvent(e), t.content && t.tooltipEl.style("display", "inline");
		}), r.on(`mouseover.${i}`, () => {
			t.mouseInside = !0, t.content && t.tooltipEl.style("display", "inline");
		}), r.on(`mouseout.${i}`, () => {
			t.mouseInside = !1, t.tooltipEl.style("display", "none");
		});
	},
	update: function(e) {
		e.tooltipEl.style("display", e.content && e.mouseInside ? "inline" : "none"), e.content ? e.content instanceof HTMLElement ? (e.tooltipEl.text(""), e.tooltipEl.append(() => nc.sanitize(e.content, { RETURN_DOM: !0 }))) : typeof e.content == "string" ? e.tooltipEl.html(nc.sanitize(e.content)) : qc(e.content) ? (e.tooltipEl.text(""), Jc(e.content, e.tooltipEl.node())) : (e.tooltipEl.style("display", "none"), console.warn("Tooltip content is invalid, skipping.", e.content, e.content.toString())) : e.tooltipEl.text("");
	}
});
// node_modules/d3-force-3d/src/center.js
function Zc(e, t, n) {
	var r, i = 1;
	e ??= 0, t ??= 0, n ??= 0;
	function a() {
		var a, o = r.length, s, c = 0, l = 0, u = 0;
		for (a = 0; a < o; ++a) s = r[a], c += s.x || 0, l += s.y || 0, u += s.z || 0;
		for (c = (c / o - e) * i, l = (l / o - t) * i, u = (u / o - n) * i, a = 0; a < o; ++a) s = r[a], c && (s.x -= c), l && (s.y -= l), u && (s.z -= u);
	}
	return a.initialize = function(e) {
		r = e;
	}, a.x = function(t) {
		return arguments.length ? (e = +t, a) : e;
	}, a.y = function(e) {
		return arguments.length ? (t = +e, a) : t;
	}, a.z = function(e) {
		return arguments.length ? (n = +e, a) : n;
	}, a.strength = function(e) {
		return arguments.length ? (i = +e, a) : i;
	}, a;
}
// node_modules/d3-binarytree/src/add.js
function Qc(e) {
	let t = +this._x.call(null, e);
	return $c(this.cover(t), t, e);
}
function $c(e, t, n) {
	if (isNaN(t)) return e;
	var r, i = e._root, a = { data: n }, o = e._x0, s = e._x1, c, l, u, d, f;
	if (!i) return e._root = a, e;
	for (; i.length;) if ((u = t >= (c = (o + s) / 2)) ? o = c : s = c, r = i, !(i = i[d = +u])) return r[d] = a, e;
	if (l = +e._x.call(null, i.data), t === l) return a.next = i, r ? r[d] = a : e._root = a, e;
	do
		r = r ? r[d] = [, ,] : e._root = [, ,], (u = t >= (c = (o + s) / 2)) ? o = c : s = c;
	while ((d = +u) == (f = +(l >= c)));
	return r[f] = i, r[d] = a, e;
}
function el(e) {
	Array.isArray(e) || (e = Array.from(e));
	let t = e.length, n = new Float64Array(t), r = Infinity, i = -Infinity;
	for (let a = 0, o; a < t; ++a) isNaN(o = +this._x.call(null, e[a])) || (n[a] = o, o < r && (r = o), o > i && (i = o));
	if (r > i) return this;
	this.cover(r).cover(i);
	for (let r = 0; r < t; ++r) $c(this, n[r], e[r]);
	return this;
}
// node_modules/d3-binarytree/src/cover.js
function tl(e) {
	if (isNaN(e = +e)) return this;
	var t = this._x0, n = this._x1;
	if (isNaN(t)) n = (t = Math.floor(e)) + 1;
	else {
		for (var r = n - t || 1, i = this._root, a, o; t > e || e >= n;) switch (o = +(e < t), a = [, ,], a[o] = i, i = a, r *= 2, o) {
			case 0:
				n = t + r;
				break;
			case 1: t = n - r;
		}
		this._root && this._root.length && (this._root = i);
	}
	return this._x0 = t, this._x1 = n, this;
}
// node_modules/d3-binarytree/src/data.js
function nl() {
	var e = [];
	return this.visit(function(t) {
		if (!t.length) do
			e.push(t.data);
		while (t = t.next);
	}), e;
}
// node_modules/d3-binarytree/src/extent.js
function rl(e) {
	return arguments.length ? this.cover(+e[0][0]).cover(+e[1][0]) : isNaN(this._x0) ? void 0 : [[this._x0], [this._x1]];
}
// node_modules/d3-binarytree/src/half.js
function il(e, t, n) {
	this.node = e, this.x0 = t, this.x1 = n;
}
// node_modules/d3-binarytree/src/find.js
function al(e, t) {
	var n, r = this._x0, i, a, o = this._x1, s = [], c = this._root, l, u;
	for (c && s.push(new il(c, r, o)), t == null ? t = Infinity : (r = e - t, o = e + t); l = s.pop();) if (!(!(c = l.node) || (i = l.x0) > o || (a = l.x1) < r)) {
		if (c.length) {
			var d = (i + a) / 2;
			s.push(new il(c[1], d, a), new il(c[0], i, d)), (u = +(e >= d)) && (l = s[s.length - 1], s[s.length - 1] = s[s.length - 1 - u], s[s.length - 1 - u] = l);
		} else {
			var f = Math.abs(e - +this._x.call(null, c.data));
			f < t && (t = f, r = e - f, o = e + f, n = c.data);
		}
	}
	return n;
}
// node_modules/d3-binarytree/src/remove.js
function ol(e) {
	if (isNaN(c = +this._x.call(null, e))) return this;
	var t, n = this._root, r, i, a, o = this._x0, s = this._x1, c, l, u, d, f;
	if (!n) return this;
	if (n.length) for (;;) {
		if ((u = c >= (l = (o + s) / 2)) ? o = l : s = l, t = n, !(n = n[d = +u])) return this;
		if (!n.length) break;
		t[d + 1 & 1] && (r = t, f = d);
	}
	for (; n.data !== e;) if (i = n, !(n = n.next)) return this;
	return (a = n.next) && delete n.next, i ? (a ? i.next = a : delete i.next, this) : t ? (a ? t[d] = a : delete t[d], (n = t[0] || t[1]) && n === (t[1] || t[0]) && !n.length && (r ? r[f] = n : this._root = n), this) : (this._root = a, this);
}
function sl(e) {
	for (var t = 0, n = e.length; t < n; ++t) this.remove(e[t]);
	return this;
}
// node_modules/d3-binarytree/src/root.js
function cl() {
	return this._root;
}
// node_modules/d3-binarytree/src/size.js
function ll() {
	var e = 0;
	return this.visit(function(t) {
		if (!t.length) do
			++e;
		while (t = t.next);
	}), e;
}
// node_modules/d3-binarytree/src/visit.js
function ul(e) {
	var t = [], n, r = this._root, i, a, o;
	for (r && t.push(new il(r, this._x0, this._x1)); n = t.pop();) if (!e(r = n.node, a = n.x0, o = n.x1) && r.length) {
		var s = (a + o) / 2;
		(i = r[1]) && t.push(new il(i, s, o)), (i = r[0]) && t.push(new il(i, a, s));
	}
	return this;
}
// node_modules/d3-binarytree/src/visitAfter.js
function dl(e) {
	var t = [], n = [], r;
	for (this._root && t.push(new il(this._root, this._x0, this._x1)); r = t.pop();) {
		var i = r.node;
		if (i.length) {
			var a, o = r.x0, s = r.x1, c = (o + s) / 2;
			(a = i[0]) && t.push(new il(a, o, c)), (a = i[1]) && t.push(new il(a, c, s));
		}
		n.push(r);
	}
	for (; r = n.pop();) e(r.node, r.x0, r.x1);
	return this;
}
// node_modules/d3-binarytree/src/x.js
function fl(e) {
	return e[0];
}
function pl(e) {
	return arguments.length ? (this._x = e, this) : this._x;
}
// node_modules/d3-binarytree/src/binarytree.js
function ml(e, t) {
	var n = new hl(t ?? fl, NaN, NaN);
	return e == null ? n : n.addAll(e);
}
function hl(e, t, n) {
	this._x = e, this._x0 = t, this._x1 = n, this._root = void 0;
}
function gl(e) {
	for (var t = { data: e.data }, n = t; e = e.next;) n = n.next = { data: e.data };
	return t;
}
var q = ml.prototype = hl.prototype;
q.copy = function() {
	var e = new hl(this._x, this._x0, this._x1), t = this._root, n, r;
	if (!t) return e;
	if (!t.length) return e._root = gl(t), e;
	for (n = [{
		source: t,
		target: e._root = [, ,]
	}]; t = n.pop();) for (var i = 0; i < 2; ++i) (r = t.source[i]) && (r.length ? n.push({
		source: r,
		target: t.target[i] = [, ,]
	}) : t.target[i] = gl(r));
	return e;
}, q.add = Qc, q.addAll = el, q.cover = tl, q.data = nl, q.extent = rl, q.find = al, q.remove = ol, q.removeAll = sl, q.root = cl, q.size = ll, q.visit = ul, q.visitAfter = dl, q.x = pl;
// node_modules/d3-quadtree/dist/d3-quadtree.mjs
function _l(e) {
	let t = +this._x.call(null, e), n = +this._y.call(null, e);
	return vl(this.cover(t, n), t, n, e);
}
function vl(e, t, n, r) {
	if (isNaN(t) || isNaN(n)) return e;
	var i, a = e._root, o = { data: r }, s = e._x0, c = e._y0, l = e._x1, u = e._y1, d, f, p, m, h, g, _, v;
	if (!a) return e._root = o, e;
	for (; a.length;) if ((h = t >= (d = (s + l) / 2)) ? s = d : l = d, (g = n >= (f = (c + u) / 2)) ? c = f : u = f, i = a, !(a = a[_ = g << 1 | h])) return i[_] = o, e;
	if (p = +e._x.call(null, a.data), m = +e._y.call(null, a.data), t === p && n === m) return o.next = a, i ? i[_] = o : e._root = o, e;
	do
		i = i ? i[_] = [
			,
			,
			,
			,
		] : e._root = [
			,
			,
			,
			,
		], (h = t >= (d = (s + l) / 2)) ? s = d : l = d, (g = n >= (f = (c + u) / 2)) ? c = f : u = f;
	while ((_ = g << 1 | h) == (v = (m >= f) << 1 | p >= d));
	return i[v] = a, i[_] = o, e;
}
function yl(e) {
	Array.isArray(e) || (e = Array.from(e));
	let t = e.length, n = new Float64Array(t), r = new Float64Array(t), i = Infinity, a = i, o = -i, s = o;
	for (let c = 0, l, u, d; c < t; ++c) isNaN(u = +this._x.call(null, l = e[c])) || isNaN(d = +this._y.call(null, l)) ? n[c] = NaN : (n[c] = u, r[c] = d, u < i && (i = u), u > o && (o = u), d < a && (a = d), d > s && (s = d));
	if (i > o || a > s) return this;
	this.cover(i, a).cover(o, s);
	for (let i = 0; i < t; ++i) vl(this, n[i], r[i], e[i]);
	return this;
}
function bl(e, t) {
	if (isNaN(e = +e) || isNaN(t = +t)) return this;
	var n = this._x0, r = this._y0, i = this._x1, a = this._y1;
	if (isNaN(n)) i = (n = Math.floor(e)) + 1, a = (r = Math.floor(t)) + 1;
	else {
		for (var o = i - n || 1, s = this._root, c, l; n > e || e >= i || r > t || t >= a;) switch (l = (t < r) << 1 | e < n, c = [
			,
			,
			,
			,
		], c[l] = s, s = c, o *= 2, l) {
			case 0:
				i = n + o, a = r + o;
				break;
			case 1:
				n = i - o, a = r + o;
				break;
			case 2:
				i = n + o, r = a - o;
				break;
			case 3: n = i - o, r = a - o;
		}
		this._root && this._root.length && (this._root = s);
	}
	return this._x0 = n, this._y0 = r, this._x1 = i, this._y1 = a, this;
}
function xl() {
	var e = [];
	return this.visit(function(t) {
		if (!t.length) do
			e.push(t.data);
		while (t = t.next);
	}), e;
}
function Sl(e) {
	return arguments.length ? this.cover(+e[0][0], +e[0][1]).cover(+e[1][0], +e[1][1]) : isNaN(this._x0) ? void 0 : [[this._x0, this._y0], [this._x1, this._y1]];
}
function J(e, t, n, r, i) {
	this.node = e, this.x0 = t, this.y0 = n, this.x1 = r, this.y1 = i;
}
function Cl(e, t, n) {
	var r, i = this._x0, a = this._y0, o, s, c, l, u = this._x1, d = this._y1, f = [], p = this._root, m, h;
	for (p && f.push(new J(p, i, a, u, d)), n == null ? n = Infinity : (i = e - n, a = t - n, u = e + n, d = t + n, n *= n); m = f.pop();) if (!(!(p = m.node) || (o = m.x0) > u || (s = m.y0) > d || (c = m.x1) < i || (l = m.y1) < a)) {
		if (p.length) {
			var g = (o + c) / 2, _ = (s + l) / 2;
			f.push(new J(p[3], g, _, c, l), new J(p[2], o, _, g, l), new J(p[1], g, s, c, _), new J(p[0], o, s, g, _)), (h = (t >= _) << 1 | e >= g) && (m = f[f.length - 1], f[f.length - 1] = f[f.length - 1 - h], f[f.length - 1 - h] = m);
		} else {
			var v = e - +this._x.call(null, p.data), y = t - +this._y.call(null, p.data), b = v * v + y * y;
			if (b < n) {
				var x = Math.sqrt(n = b);
				i = e - x, a = t - x, u = e + x, d = t + x, r = p.data;
			}
		}
	}
	return r;
}
function wl(e) {
	if (isNaN(u = +this._x.call(null, e)) || isNaN(d = +this._y.call(null, e))) return this;
	var t, n = this._root, r, i, a, o = this._x0, s = this._y0, c = this._x1, l = this._y1, u, d, f, p, m, h, g, _;
	if (!n) return this;
	if (n.length) for (;;) {
		if ((m = u >= (f = (o + c) / 2)) ? o = f : c = f, (h = d >= (p = (s + l) / 2)) ? s = p : l = p, t = n, !(n = n[g = h << 1 | m])) return this;
		if (!n.length) break;
		(t[g + 1 & 3] || t[g + 2 & 3] || t[g + 3 & 3]) && (r = t, _ = g);
	}
	for (; n.data !== e;) if (i = n, !(n = n.next)) return this;
	return (a = n.next) && delete n.next, i ? (a ? i.next = a : delete i.next, this) : t ? (a ? t[g] = a : delete t[g], (n = t[0] || t[1] || t[2] || t[3]) && n === (t[3] || t[2] || t[1] || t[0]) && !n.length && (r ? r[_] = n : this._root = n), this) : (this._root = a, this);
}
function Tl(e) {
	for (var t = 0, n = e.length; t < n; ++t) this.remove(e[t]);
	return this;
}
function El() {
	return this._root;
}
function Dl() {
	var e = 0;
	return this.visit(function(t) {
		if (!t.length) do
			++e;
		while (t = t.next);
	}), e;
}
function Ol(e) {
	var t = [], n, r = this._root, i, a, o, s, c;
	for (r && t.push(new J(r, this._x0, this._y0, this._x1, this._y1)); n = t.pop();) if (!e(r = n.node, a = n.x0, o = n.y0, s = n.x1, c = n.y1) && r.length) {
		var l = (a + s) / 2, u = (o + c) / 2;
		(i = r[3]) && t.push(new J(i, l, u, s, c)), (i = r[2]) && t.push(new J(i, a, u, l, c)), (i = r[1]) && t.push(new J(i, l, o, s, u)), (i = r[0]) && t.push(new J(i, a, o, l, u));
	}
	return this;
}
function kl(e) {
	var t = [], n = [], r;
	for (this._root && t.push(new J(this._root, this._x0, this._y0, this._x1, this._y1)); r = t.pop();) {
		var i = r.node;
		if (i.length) {
			var a, o = r.x0, s = r.y0, c = r.x1, l = r.y1, u = (o + c) / 2, d = (s + l) / 2;
			(a = i[0]) && t.push(new J(a, o, s, u, d)), (a = i[1]) && t.push(new J(a, u, s, c, d)), (a = i[2]) && t.push(new J(a, o, d, u, l)), (a = i[3]) && t.push(new J(a, u, d, c, l));
		}
		n.push(r);
	}
	for (; r = n.pop();) e(r.node, r.x0, r.y0, r.x1, r.y1);
	return this;
}
function Al(e) {
	return e[0];
}
function jl(e) {
	return arguments.length ? (this._x = e, this) : this._x;
}
function Ml(e) {
	return e[1];
}
function Nl(e) {
	return arguments.length ? (this._y = e, this) : this._y;
}
function Pl(e, t, n) {
	var r = new Fl(t ?? Al, n ?? Ml, NaN, NaN, NaN, NaN);
	return e == null ? r : r.addAll(e);
}
function Fl(e, t, n, r, i, a) {
	this._x = e, this._y = t, this._x0 = n, this._y0 = r, this._x1 = i, this._y1 = a, this._root = void 0;
}
function Il(e) {
	for (var t = { data: e.data }, n = t; e = e.next;) n = n.next = { data: e.data };
	return t;
}
var Y = Pl.prototype = Fl.prototype;
Y.copy = function() {
	var e = new Fl(this._x, this._y, this._x0, this._y0, this._x1, this._y1), t = this._root, n, r;
	if (!t) return e;
	if (!t.length) return e._root = Il(t), e;
	for (n = [{
		source: t,
		target: e._root = [
			,
			,
			,
			,
		]
	}]; t = n.pop();) for (var i = 0; i < 4; ++i) (r = t.source[i]) && (r.length ? n.push({
		source: r,
		target: t.target[i] = [
			,
			,
			,
			,
		]
	}) : t.target[i] = Il(r));
	return e;
}, Y.add = _l, Y.addAll = yl, Y.cover = bl, Y.data = xl, Y.extent = Sl, Y.find = Cl, Y.remove = wl, Y.removeAll = Tl, Y.root = El, Y.size = Dl, Y.visit = Ol, Y.visitAfter = kl, Y.x = jl, Y.y = Nl;
// node_modules/d3-octree/src/add.js
function Ll(e) {
	let t = +this._x.call(null, e), n = +this._y.call(null, e), r = +this._z.call(null, e);
	return Rl(this.cover(t, n, r), t, n, r, e);
}
function Rl(e, t, n, r, i) {
	if (isNaN(t) || isNaN(n) || isNaN(r)) return e;
	var a, o = e._root, s = { data: i }, c = e._x0, l = e._y0, u = e._z0, d = e._x1, f = e._y1, p = e._z1, m, h, g, _, v, y, b, x, S, C, w;
	if (!o) return e._root = s, e;
	for (; o.length;) if ((b = t >= (m = (c + d) / 2)) ? c = m : d = m, (x = n >= (h = (l + f) / 2)) ? l = h : f = h, (S = r >= (g = (u + p) / 2)) ? u = g : p = g, a = o, !(o = o[C = S << 2 | x << 1 | b])) return a[C] = s, e;
	if (_ = +e._x.call(null, o.data), v = +e._y.call(null, o.data), y = +e._z.call(null, o.data), t === _ && n === v && r === y) return s.next = o, a ? a[C] = s : e._root = s, e;
	do
		a = a ? a[C] = Array(8) : e._root = Array(8), (b = t >= (m = (c + d) / 2)) ? c = m : d = m, (x = n >= (h = (l + f) / 2)) ? l = h : f = h, (S = r >= (g = (u + p) / 2)) ? u = g : p = g;
	while ((C = S << 2 | x << 1 | b) == (w = (y >= g) << 2 | (v >= h) << 1 | _ >= m));
	return a[w] = o, a[C] = s, e;
}
function zl(e) {
	Array.isArray(e) || (e = Array.from(e));
	let t = e.length, n = new Float64Array(t), r = new Float64Array(t), i = new Float64Array(t), a = Infinity, o = Infinity, s = Infinity, c = -Infinity, l = -Infinity, u = -Infinity;
	for (let d = 0, f, p, m, h; d < t; ++d) isNaN(p = +this._x.call(null, f = e[d])) || isNaN(m = +this._y.call(null, f)) || isNaN(h = +this._z.call(null, f)) || (n[d] = p, r[d] = m, i[d] = h, p < a && (a = p), p > c && (c = p), m < o && (o = m), m > l && (l = m), h < s && (s = h), h > u && (u = h));
	if (a > c || o > l || s > u) return this;
	this.cover(a, o, s).cover(c, l, u);
	for (let a = 0; a < t; ++a) Rl(this, n[a], r[a], i[a], e[a]);
	return this;
}
// node_modules/d3-octree/src/cover.js
function Bl(e, t, n) {
	if (isNaN(e = +e) || isNaN(t = +t) || isNaN(n = +n)) return this;
	var r = this._x0, i = this._y0, a = this._z0, o = this._x1, s = this._y1, c = this._z1;
	if (isNaN(r)) o = (r = Math.floor(e)) + 1, s = (i = Math.floor(t)) + 1, c = (a = Math.floor(n)) + 1;
	else {
		for (var l = o - r || 1, u = this._root, d, f; r > e || e >= o || i > t || t >= s || a > n || n >= c;) switch (f = (n < a) << 2 | (t < i) << 1 | e < r, d = Array(8), d[f] = u, u = d, l *= 2, f) {
			case 0:
				o = r + l, s = i + l, c = a + l;
				break;
			case 1:
				r = o - l, s = i + l, c = a + l;
				break;
			case 2:
				o = r + l, i = s - l, c = a + l;
				break;
			case 3:
				r = o - l, i = s - l, c = a + l;
				break;
			case 4:
				o = r + l, s = i + l, a = c - l;
				break;
			case 5:
				r = o - l, s = i + l, a = c - l;
				break;
			case 6:
				o = r + l, i = s - l, a = c - l;
				break;
			case 7: r = o - l, i = s - l, a = c - l;
		}
		this._root && this._root.length && (this._root = u);
	}
	return this._x0 = r, this._y0 = i, this._z0 = a, this._x1 = o, this._y1 = s, this._z1 = c, this;
}
// node_modules/d3-octree/src/data.js
function Vl() {
	var e = [];
	return this.visit(function(t) {
		if (!t.length) do
			e.push(t.data);
		while (t = t.next);
	}), e;
}
// node_modules/d3-octree/src/extent.js
function Hl(e) {
	return arguments.length ? this.cover(+e[0][0], +e[0][1], +e[0][2]).cover(+e[1][0], +e[1][1], +e[1][2]) : isNaN(this._x0) ? void 0 : [[
		this._x0,
		this._y0,
		this._z0
	], [
		this._x1,
		this._y1,
		this._z1
	]];
}
// node_modules/d3-octree/src/octant.js
function X(e, t, n, r, i, a, o) {
	this.node = e, this.x0 = t, this.y0 = n, this.z0 = r, this.x1 = i, this.y1 = a, this.z1 = o;
}
// node_modules/d3-octree/src/find.js
function Ul(e, t, n, r) {
	var i, a = this._x0, o = this._y0, s = this._z0, c, l, u, d, f, p, m = this._x1, h = this._y1, g = this._z1, _ = [], v = this._root, y, b;
	for (v && _.push(new X(v, a, o, s, m, h, g)), r == null ? r = Infinity : (a = e - r, o = t - r, s = n - r, m = e + r, h = t + r, g = n + r, r *= r); y = _.pop();) if (!(!(v = y.node) || (c = y.x0) > m || (l = y.y0) > h || (u = y.z0) > g || (d = y.x1) < a || (f = y.y1) < o || (p = y.z1) < s)) {
		if (v.length) {
			var x = (c + d) / 2, S = (l + f) / 2, C = (u + p) / 2;
			_.push(new X(v[7], x, S, C, d, f, p), new X(v[6], c, S, C, x, f, p), new X(v[5], x, l, C, d, S, p), new X(v[4], c, l, C, x, S, p), new X(v[3], x, S, u, d, f, C), new X(v[2], c, S, u, x, f, C), new X(v[1], x, l, u, d, S, C), new X(v[0], c, l, u, x, S, C)), (b = (n >= C) << 2 | (t >= S) << 1 | e >= x) && (y = _[_.length - 1], _[_.length - 1] = _[_.length - 1 - b], _[_.length - 1 - b] = y);
		} else {
			var w = e - +this._x.call(null, v.data), T = t - +this._y.call(null, v.data), E = n - +this._z.call(null, v.data), D = w * w + T * T + E * E;
			if (D < r) {
				var O = Math.sqrt(r = D);
				a = e - O, o = t - O, s = n - O, m = e + O, h = t + O, g = n + O, i = v.data;
			}
		}
	}
	return i;
}
// node_modules/d3-octree/src/findAll.js
var Wl = (e, t, n, r, i, a) => Math.sqrt((e - r) ** 2 + (t - i) ** 2 + (n - a) ** 2);
function Gl(e, t, n, r) {
	let i = [], a = e - r, o = t - r, s = n - r, c = e + r, l = t + r, u = n + r;
	return this.visit((d, f, p, m, h, g, _) => {
		if (!d.length) do {
			let a = d.data;
			Wl(e, t, n, this._x(a), this._y(a), this._z(a)) <= r && i.push(a);
		} while (d = d.next);
		return f > c || p > l || m > u || h < a || g < o || _ < s;
	}), i;
}
// node_modules/d3-octree/src/remove.js
function Kl(e) {
	if (isNaN(f = +this._x.call(null, e)) || isNaN(p = +this._y.call(null, e)) || isNaN(m = +this._z.call(null, e))) return this;
	var t, n = this._root, r, i, a, o = this._x0, s = this._y0, c = this._z0, l = this._x1, u = this._y1, d = this._z1, f, p, m, h, g, _, v, y, b, x, S;
	if (!n) return this;
	if (n.length) for (;;) {
		if ((v = f >= (h = (o + l) / 2)) ? o = h : l = h, (y = p >= (g = (s + u) / 2)) ? s = g : u = g, (b = m >= (_ = (c + d) / 2)) ? c = _ : d = _, t = n, !(n = n[x = b << 2 | y << 1 | v])) return this;
		if (!n.length) break;
		(t[x + 1 & 7] || t[x + 2 & 7] || t[x + 3 & 7] || t[x + 4 & 7] || t[x + 5 & 7] || t[x + 6 & 7] || t[x + 7 & 7]) && (r = t, S = x);
	}
	for (; n.data !== e;) if (i = n, !(n = n.next)) return this;
	return (a = n.next) && delete n.next, i ? (a ? i.next = a : delete i.next, this) : t ? (a ? t[x] = a : delete t[x], (n = t[0] || t[1] || t[2] || t[3] || t[4] || t[5] || t[6] || t[7]) && n === (t[7] || t[6] || t[5] || t[4] || t[3] || t[2] || t[1] || t[0]) && !n.length && (r ? r[S] = n : this._root = n), this) : (this._root = a, this);
}
function ql(e) {
	for (var t = 0, n = e.length; t < n; ++t) this.remove(e[t]);
	return this;
}
// node_modules/d3-octree/src/root.js
function Jl() {
	return this._root;
}
// node_modules/d3-octree/src/size.js
function Yl() {
	var e = 0;
	return this.visit(function(t) {
		if (!t.length) do
			++e;
		while (t = t.next);
	}), e;
}
// node_modules/d3-octree/src/visit.js
function Xl(e) {
	var t = [], n, r = this._root, i, a, o, s, c, l, u;
	for (r && t.push(new X(r, this._x0, this._y0, this._z0, this._x1, this._y1, this._z1)); n = t.pop();) if (!e(r = n.node, a = n.x0, o = n.y0, s = n.z0, c = n.x1, l = n.y1, u = n.z1) && r.length) {
		var d = (a + c) / 2, f = (o + l) / 2, p = (s + u) / 2;
		(i = r[7]) && t.push(new X(i, d, f, p, c, l, u)), (i = r[6]) && t.push(new X(i, a, f, p, d, l, u)), (i = r[5]) && t.push(new X(i, d, o, p, c, f, u)), (i = r[4]) && t.push(new X(i, a, o, p, d, f, u)), (i = r[3]) && t.push(new X(i, d, f, s, c, l, p)), (i = r[2]) && t.push(new X(i, a, f, s, d, l, p)), (i = r[1]) && t.push(new X(i, d, o, s, c, f, p)), (i = r[0]) && t.push(new X(i, a, o, s, d, f, p));
	}
	return this;
}
// node_modules/d3-octree/src/visitAfter.js
function Zl(e) {
	var t = [], n = [], r;
	for (this._root && t.push(new X(this._root, this._x0, this._y0, this._z0, this._x1, this._y1, this._z1)); r = t.pop();) {
		var i = r.node;
		if (i.length) {
			var a, o = r.x0, s = r.y0, c = r.z0, l = r.x1, u = r.y1, d = r.z1, f = (o + l) / 2, p = (s + u) / 2, m = (c + d) / 2;
			(a = i[0]) && t.push(new X(a, o, s, c, f, p, m)), (a = i[1]) && t.push(new X(a, f, s, c, l, p, m)), (a = i[2]) && t.push(new X(a, o, p, c, f, u, m)), (a = i[3]) && t.push(new X(a, f, p, c, l, u, m)), (a = i[4]) && t.push(new X(a, o, s, m, f, p, d)), (a = i[5]) && t.push(new X(a, f, s, m, l, p, d)), (a = i[6]) && t.push(new X(a, o, p, m, f, u, d)), (a = i[7]) && t.push(new X(a, f, p, m, l, u, d));
		}
		n.push(r);
	}
	for (; r = n.pop();) e(r.node, r.x0, r.y0, r.z0, r.x1, r.y1, r.z1);
	return this;
}
// node_modules/d3-octree/src/x.js
function Ql(e) {
	return e[0];
}
function $l(e) {
	return arguments.length ? (this._x = e, this) : this._x;
}
// node_modules/d3-octree/src/y.js
function eu(e) {
	return e[1];
}
function tu(e) {
	return arguments.length ? (this._y = e, this) : this._y;
}
// node_modules/d3-octree/src/z.js
function nu(e) {
	return e[2];
}
function ru(e) {
	return arguments.length ? (this._z = e, this) : this._z;
}
// node_modules/d3-octree/src/octree.js
function iu(e, t, n, r) {
	var i = new au(t ?? Ql, n ?? eu, r ?? nu, NaN, NaN, NaN, NaN, NaN, NaN);
	return e == null ? i : i.addAll(e);
}
function au(e, t, n, r, i, a, o, s, c) {
	this._x = e, this._y = t, this._z = n, this._x0 = r, this._y0 = i, this._z0 = a, this._x1 = o, this._y1 = s, this._z1 = c, this._root = void 0;
}
function ou(e) {
	for (var t = { data: e.data }, n = t; e = e.next;) n = n.next = { data: e.data };
	return t;
}
var Z = iu.prototype = au.prototype;
Z.copy = function() {
	var e = new au(this._x, this._y, this._z, this._x0, this._y0, this._z0, this._x1, this._y1, this._z1), t = this._root, n, r;
	if (!t) return e;
	if (!t.length) return e._root = ou(t), e;
	for (n = [{
		source: t,
		target: e._root = Array(8)
	}]; t = n.pop();) for (var i = 0; i < 8; ++i) (r = t.source[i]) && (r.length ? n.push({
		source: r,
		target: t.target[i] = Array(8)
	}) : t.target[i] = ou(r));
	return e;
}, Z.add = Ll, Z.addAll = zl, Z.cover = Bl, Z.data = Vl, Z.extent = Hl, Z.find = Ul, Z.findAllWithinRadius = Gl, Z.remove = Kl, Z.removeAll = ql, Z.root = Jl, Z.size = Yl, Z.visit = Xl, Z.visitAfter = Zl, Z.x = $l, Z.y = tu, Z.z = ru;
// node_modules/d3-force-3d/src/constant.js
function su(e) {
	return function() {
		return e;
	};
}
// node_modules/d3-force-3d/src/jiggle.js
function cu(e) {
	return (e() - .5) * 1e-6;
}
// node_modules/d3-force-3d/src/link.js
function lu(e) {
	return e.index;
}
function uu(e, t) {
	var n = e.get(t);
	if (!n) throw Error("node not found: " + t);
	return n;
}
function du(e) {
	var t = lu, n = f, r, i = su(30), a, o, s, c, l, u, d = 1;
	e ??= [];
	function f(e) {
		return 1 / Math.min(c[e.source.index], c[e.target.index]);
	}
	function p(t) {
		for (var n = 0, i = e.length; n < d; ++n) for (var o = 0, c, f, p, m = 0, h = 0, g = 0, _, v; o < i; ++o) c = e[o], f = c.source, p = c.target, m = p.x + p.vx - f.x - f.vx || cu(u), s > 1 && (h = p.y + p.vy - f.y - f.vy || cu(u)), s > 2 && (g = p.z + p.vz - f.z - f.vz || cu(u)), _ = Math.sqrt(m * m + h * h + g * g), _ = (_ - a[o]) / _ * t * r[o], m *= _, h *= _, g *= _, p.vx -= m * (v = l[o]), s > 1 && (p.vy -= h * v), s > 2 && (p.vz -= g * v), f.vx += m * (v = 1 - v), s > 1 && (f.vy += h * v), s > 2 && (f.vz += g * v);
	}
	function m() {
		if (o) {
			var n, i = o.length, s = e.length, u = new Map(o.map((e, n) => [t(e, n, o), e])), d;
			for (n = 0, c = Array(i); n < s; ++n) d = e[n], d.index = n, typeof d.source != "object" && (d.source = uu(u, d.source)), typeof d.target != "object" && (d.target = uu(u, d.target)), c[d.source.index] = (c[d.source.index] || 0) + 1, c[d.target.index] = (c[d.target.index] || 0) + 1;
			for (n = 0, l = Array(s); n < s; ++n) d = e[n], l[n] = c[d.source.index] / (c[d.source.index] + c[d.target.index]);
			r = Array(s), h(), a = Array(s), g();
		}
	}
	function h() {
		if (o) for (var t = 0, i = e.length; t < i; ++t) r[t] = +n(e[t], t, e);
	}
	function g() {
		if (o) for (var t = 0, n = e.length; t < n; ++t) a[t] = +i(e[t], t, e);
	}
	return p.initialize = function(e, ...t) {
		o = e, u = t.find((e) => typeof e == "function") || Math.random, s = t.find((e) => [
			1,
			2,
			3
		].includes(e)) || 2, m();
	}, p.links = function(t) {
		return arguments.length ? (e = t, m(), p) : e;
	}, p.id = function(e) {
		return arguments.length ? (t = e, p) : t;
	}, p.iterations = function(e) {
		return arguments.length ? (d = +e, p) : d;
	}, p.strength = function(e) {
		return arguments.length ? (n = typeof e == "function" ? e : su(+e), h(), p) : n;
	}, p.distance = function(e) {
		return arguments.length ? (i = typeof e == "function" ? e : su(+e), g(), p) : i;
	}, p;
}
// node_modules/d3-force-3d/src/lcg.js
var fu = 1664525, pu = 1013904223, mu = 4294967296;
function hu() {
	let e = 1;
	return () => (e = (fu * e + pu) % mu) / mu;
}
// node_modules/d3-force-3d/src/simulation.js
var gu = 3;
function _u(e) {
	return e.x;
}
function vu(e) {
	return e.y;
}
function yu(e) {
	return e.z;
}
var bu = 10, xu = Math.PI * (3 - Math.sqrt(5)), Su = Math.PI * 20 / (9 + Math.sqrt(221));
function Cu(e, t) {
	t ||= 2;
	var n = Math.min(gu, Math.max(1, Math.round(t))), r, i = 1, a = .001, o = 1 - a ** (1 / 300), s = 0, c = .6, l = /* @__PURE__ */ new Map(), u = ui(p), d = Xt("tick", "end"), f = hu();
	e ??= [];
	function p() {
		m(), d.call("tick", r), i < a && (u.stop(), d.call("end", r));
	}
	function m(t) {
		var a, u = e.length, d;
		t === void 0 && (t = 1);
		for (var f = 0; f < t; ++f) for (i += (s - i) * o, l.forEach(function(e) {
			e(i);
		}), a = 0; a < u; ++a) d = e[a], d.fx == null ? d.x += d.vx *= c : (d.x = d.fx, d.vx = 0), n > 1 && (d.fy == null ? d.y += d.vy *= c : (d.y = d.fy, d.vy = 0)), n > 2 && (d.fz == null ? d.z += d.vz *= c : (d.z = d.fz, d.vz = 0));
		return r;
	}
	function h() {
		for (var t = 0, r = e.length, i; t < r; ++t) {
			if (i = e[t], i.index = t, i.fx != null && (i.x = i.fx), i.fy != null && (i.y = i.fy), i.fz != null && (i.z = i.fz), isNaN(i.x) || n > 1 && isNaN(i.y) || n > 2 && isNaN(i.z)) {
				var a = bu * (n > 2 ? Math.cbrt(.5 + t) : n > 1 ? Math.sqrt(.5 + t) : t), o = t * xu, s = t * Su;
				n === 1 ? i.x = a : n === 2 ? (i.x = a * Math.cos(o), i.y = a * Math.sin(o)) : (i.x = a * Math.sin(o) * Math.cos(s), i.y = a * Math.cos(o), i.z = a * Math.sin(o) * Math.sin(s));
			}
			(isNaN(i.vx) || n > 1 && isNaN(i.vy) || n > 2 && isNaN(i.vz)) && (i.vx = 0, n > 1 && (i.vy = 0), n > 2 && (i.vz = 0));
		}
	}
	function g(t) {
		return t.initialize && t.initialize(e, f, n), t;
	}
	return h(), r = {
		tick: m,
		restart: function() {
			return u.restart(p), r;
		},
		stop: function() {
			return u.stop(), r;
		},
		numDimensions: function(e) {
			return arguments.length ? (n = Math.min(gu, Math.max(1, Math.round(e))), l.forEach(g), r) : n;
		},
		nodes: function(t) {
			return arguments.length ? (e = t, h(), l.forEach(g), r) : e;
		},
		alpha: function(e) {
			return arguments.length ? (i = +e, r) : i;
		},
		alphaMin: function(e) {
			return arguments.length ? (a = +e, r) : a;
		},
		alphaDecay: function(e) {
			return arguments.length ? (o = +e, r) : +o;
		},
		alphaTarget: function(e) {
			return arguments.length ? (s = +e, r) : s;
		},
		velocityDecay: function(e) {
			return arguments.length ? (c = 1 - e, r) : 1 - c;
		},
		randomSource: function(e) {
			return arguments.length ? (f = e, l.forEach(g), r) : f;
		},
		force: function(e, t) {
			return arguments.length > 1 ? (t == null ? l.delete(e) : l.set(e, g(t)), r) : l.get(e);
		},
		find: function() {
			var t = Array.prototype.slice.call(arguments), r = t.shift() || 0, i = (n > 1 ? t.shift() : null) || 0, a = (n > 2 ? t.shift() : null) || 0, o = t.shift() || Infinity, s = 0, c = e.length, l, u, d, f, p, m;
			for (o *= o, s = 0; s < c; ++s) p = e[s], l = r - p.x, u = i - (p.y || 0), d = a - (p.z || 0), f = l * l + u * u + d * d, f < o && (m = p, o = f);
			return m;
		},
		on: function(e, t) {
			return arguments.length > 1 ? (d.on(e, t), r) : d.on(e);
		}
	};
}
// node_modules/d3-force-3d/src/manyBody.js
function wu() {
	var e, t, n, r, i, a = su(-30), o, s = 1, c = Infinity, l = .81;
	function u(r) {
		var a, o = e.length, s = (t === 1 ? ml(e, _u) : t === 2 ? Pl(e, _u, vu) : t === 3 ? iu(e, _u, vu, yu) : null).visitAfter(f);
		for (i = r, a = 0; a < o; ++a) n = e[a], s.visit(p);
	}
	function d() {
		if (e) {
			var t, n = e.length, r;
			for (o = Array(n), t = 0; t < n; ++t) r = e[t], o[r.index] = +a(r, t, e);
		}
	}
	function f(e) {
		var n = 0, r, i, a = 0, s, c, l, u, d = e.length;
		if (d) {
			for (s = c = l = u = 0; u < d; ++u) (r = e[u]) && (i = Math.abs(r.value)) && (n += r.value, a += i, s += i * (r.x || 0), c += i * (r.y || 0), l += i * (r.z || 0));
			n *= Math.sqrt(4 / d), e.x = s / a, t > 1 && (e.y = c / a), t > 2 && (e.z = l / a);
		} else {
			r = e, r.x = r.data.x, t > 1 && (r.y = r.data.y), t > 2 && (r.z = r.data.z);
			do
				n += o[r.data.index];
			while (r = r.next);
		}
		e.value = n;
	}
	function p(e, a, u, d, f) {
		if (!e.value) return !0;
		var p = [
			u,
			d,
			f
		][t - 1], m = e.x - n.x, h = t > 1 ? e.y - n.y : 0, g = t > 2 ? e.z - n.z : 0, _ = p - a, v = m * m + h * h + g * g;
		if (_ * _ / l < v) return v < c && (m === 0 && (m = cu(r), v += m * m), t > 1 && h === 0 && (h = cu(r), v += h * h), t > 2 && g === 0 && (g = cu(r), v += g * g), v < s && (v = Math.sqrt(s * v)), n.vx += m * e.value * i / v, t > 1 && (n.vy += h * e.value * i / v), t > 2 && (n.vz += g * e.value * i / v)), !0;
		if (!(e.length || v >= c)) {
			(e.data !== n || e.next) && (m === 0 && (m = cu(r), v += m * m), t > 1 && h === 0 && (h = cu(r), v += h * h), t > 2 && g === 0 && (g = cu(r), v += g * g), v < s && (v = Math.sqrt(s * v)));
			do
				e.data !== n && (_ = o[e.data.index] * i / v, n.vx += m * _, t > 1 && (n.vy += h * _), t > 2 && (n.vz += g * _));
			while (e = e.next);
		}
	}
	return u.initialize = function(n, ...i) {
		e = n, r = i.find((e) => typeof e == "function") || Math.random, t = i.find((e) => [
			1,
			2,
			3
		].includes(e)) || 2, d();
	}, u.strength = function(e) {
		return arguments.length ? (a = typeof e == "function" ? e : su(+e), d(), u) : a;
	}, u.distanceMin = function(e) {
		return arguments.length ? (s = e * e, u) : Math.sqrt(s);
	}, u.distanceMax = function(e) {
		return arguments.length ? (c = e * e, u) : Math.sqrt(c);
	}, u.theta = function(e) {
		return arguments.length ? (l = e * e, u) : Math.sqrt(l);
	}, u;
}
// node_modules/d3-force-3d/src/radial.js
function Tu(e, t, n, r) {
	var i, a, o = su(.1), s, c;
	typeof e != "function" && (e = su(+e)), t ??= 0, n ??= 0, r ??= 0;
	function l(e) {
		for (var o = 0, l = i.length; o < l; ++o) {
			var u = i[o], d = u.x - t || 1e-6, f = (u.y || 0) - n || 1e-6, p = (u.z || 0) - r || 1e-6, m = Math.sqrt(d * d + f * f + p * p), h = (c[o] - m) * s[o] * e / m;
			u.vx += d * h, a > 1 && (u.vy += f * h), a > 2 && (u.vz += p * h);
		}
	}
	function u() {
		if (i) {
			var t, n = i.length;
			for (s = Array(n), c = Array(n), t = 0; t < n; ++t) c[t] = +e(i[t], t, i), s[t] = isNaN(c[t]) ? 0 : +o(i[t], t, i);
		}
	}
	return l.initialize = function(e, ...t) {
		i = e, a = t.find((e) => [
			1,
			2,
			3
		].includes(e)) || 2, u();
	}, l.strength = function(e) {
		return arguments.length ? (o = typeof e == "function" ? e : su(+e), u(), l) : o;
	}, l.radius = function(t) {
		return arguments.length ? (e = typeof t == "function" ? t : su(+t), u(), l) : e;
	}, l.x = function(e) {
		return arguments.length ? (t = +e, l) : t;
	}, l.y = function(e) {
		return arguments.length ? (n = +e, l) : n;
	}, l.z = function(e) {
		return arguments.length ? (r = +e, l) : r;
	}, l;
}
// node_modules/d3-scale/dist/d3-scale.mjs
function Eu(e, t) {
	switch (arguments.length) {
		case 0: break;
		case 1:
			this.range(e);
			break;
		default: this.range(t).domain(e);
	}
	return this;
}
var Du = Symbol("implicit");
function Ou() {
	var e = new Ci(), t = [], n = [], r = Du;
	function i(i) {
		let a = e.get(i);
		if (a === void 0) {
			if (r !== Du) return r;
			e.set(i, a = t.push(i) - 1);
		}
		return n[a % n.length];
	}
	return i.domain = function(n) {
		if (!arguments.length) return t.slice();
		t = [], e = new Ci();
		for (let r of n) e.has(r) || e.set(r, t.push(r) - 1);
		return i;
	}, i.range = function(e) {
		return arguments.length ? (n = Array.from(e), i) : n.slice();
	}, i.unknown = function(e) {
		return arguments.length ? (r = e, i) : r;
	}, i.copy = function() {
		return Ou(t, n).unknown(r);
	}, Eu.apply(i, arguments), i;
}
// node_modules/d3-scale-chromatic/dist/d3-scale-chromatic.mjs
function Q(e) {
	for (var t = e.length / 6 | 0, n = Array(t), r = 0; r < t;) n[r] = "#" + e.slice(r * 6, ++r * 6);
	return n;
}
Q("1f77b4ff7f0e2ca02cd627289467bd8c564be377c27f7f7fbcbd2217becf"), Q("7fc97fbeaed4fdc086ffff99386cb0f0027fbf5b17666666"), Q("1b9e77d95f027570b3e7298a66a61ee6ab02a6761d666666"), Q("4269d0efb118ff725c6cc5b03ca951ff8ab7a463f297bbf59c6b4e9498a0");
var ku = Q("a6cee31f78b4b2df8a33a02cfb9a99e31a1cfdbf6fff7f00cab2d66a3d9affff99b15928");
Q("fbb4aeb3cde3ccebc5decbe4fed9a6ffffcce5d8bdfddaecf2f2f2"), Q("b3e2cdfdcdaccbd5e8f4cae4e6f5c9fff2aef1e2cccccccc"), Q("e41a1c377eb84daf4a984ea3ff7f00ffff33a65628f781bf999999"), Q("66c2a5fc8d628da0cbe78ac3a6d854ffd92fe5c494b3b3b3"), Q("8dd3c7ffffb3bebadafb807280b1d3fdb462b3de69fccde5d9d9d9bc80bdccebc5ffed6f"), Q("4e79a7f28e2ce1575976b7b259a14fedc949af7aa1ff9da79c755fbab0ab");
var $ = (e) => Dr(e[e.length - 1]);
$([
	,
	,
	,
	"d8b365f5f5f55ab4ac",
	"a6611adfc27d80cdc1018571",
	"a6611adfc27df5f5f580cdc1018571",
	"8c510ad8b365f6e8c3c7eae55ab4ac01665e",
	"8c510ad8b365f6e8c3f5f5f5c7eae55ab4ac01665e",
	"8c510abf812ddfc27df6e8c3c7eae580cdc135978f01665e",
	"8c510abf812ddfc27df6e8c3f5f5f5c7eae580cdc135978f01665e",
	"5430058c510abf812ddfc27df6e8c3c7eae580cdc135978f01665e003c30",
	"5430058c510abf812ddfc27df6e8c3f5f5f5c7eae580cdc135978f01665e003c30"
].map(Q)), $([
	,
	,
	,
	"af8dc3f7f7f77fbf7b",
	"7b3294c2a5cfa6dba0008837",
	"7b3294c2a5cff7f7f7a6dba0008837",
	"762a83af8dc3e7d4e8d9f0d37fbf7b1b7837",
	"762a83af8dc3e7d4e8f7f7f7d9f0d37fbf7b1b7837",
	"762a839970abc2a5cfe7d4e8d9f0d3a6dba05aae611b7837",
	"762a839970abc2a5cfe7d4e8f7f7f7d9f0d3a6dba05aae611b7837",
	"40004b762a839970abc2a5cfe7d4e8d9f0d3a6dba05aae611b783700441b",
	"40004b762a839970abc2a5cfe7d4e8f7f7f7d9f0d3a6dba05aae611b783700441b"
].map(Q)), $([
	,
	,
	,
	"e9a3c9f7f7f7a1d76a",
	"d01c8bf1b6dab8e1864dac26",
	"d01c8bf1b6daf7f7f7b8e1864dac26",
	"c51b7de9a3c9fde0efe6f5d0a1d76a4d9221",
	"c51b7de9a3c9fde0eff7f7f7e6f5d0a1d76a4d9221",
	"c51b7dde77aef1b6dafde0efe6f5d0b8e1867fbc414d9221",
	"c51b7dde77aef1b6dafde0eff7f7f7e6f5d0b8e1867fbc414d9221",
	"8e0152c51b7dde77aef1b6dafde0efe6f5d0b8e1867fbc414d9221276419",
	"8e0152c51b7dde77aef1b6dafde0eff7f7f7e6f5d0b8e1867fbc414d9221276419"
].map(Q)), $([
	,
	,
	,
	"998ec3f7f7f7f1a340",
	"5e3c99b2abd2fdb863e66101",
	"5e3c99b2abd2f7f7f7fdb863e66101",
	"542788998ec3d8daebfee0b6f1a340b35806",
	"542788998ec3d8daebf7f7f7fee0b6f1a340b35806",
	"5427888073acb2abd2d8daebfee0b6fdb863e08214b35806",
	"5427888073acb2abd2d8daebf7f7f7fee0b6fdb863e08214b35806",
	"2d004b5427888073acb2abd2d8daebfee0b6fdb863e08214b358067f3b08",
	"2d004b5427888073acb2abd2d8daebf7f7f7fee0b6fdb863e08214b358067f3b08"
].map(Q)), $([
	,
	,
	,
	"ef8a62f7f7f767a9cf",
	"ca0020f4a58292c5de0571b0",
	"ca0020f4a582f7f7f792c5de0571b0",
	"b2182bef8a62fddbc7d1e5f067a9cf2166ac",
	"b2182bef8a62fddbc7f7f7f7d1e5f067a9cf2166ac",
	"b2182bd6604df4a582fddbc7d1e5f092c5de4393c32166ac",
	"b2182bd6604df4a582fddbc7f7f7f7d1e5f092c5de4393c32166ac",
	"67001fb2182bd6604df4a582fddbc7d1e5f092c5de4393c32166ac053061",
	"67001fb2182bd6604df4a582fddbc7f7f7f7d1e5f092c5de4393c32166ac053061"
].map(Q)), $([
	,
	,
	,
	"ef8a62ffffff999999",
	"ca0020f4a582bababa404040",
	"ca0020f4a582ffffffbababa404040",
	"b2182bef8a62fddbc7e0e0e09999994d4d4d",
	"b2182bef8a62fddbc7ffffffe0e0e09999994d4d4d",
	"b2182bd6604df4a582fddbc7e0e0e0bababa8787874d4d4d",
	"b2182bd6604df4a582fddbc7ffffffe0e0e0bababa8787874d4d4d",
	"67001fb2182bd6604df4a582fddbc7e0e0e0bababa8787874d4d4d1a1a1a",
	"67001fb2182bd6604df4a582fddbc7ffffffe0e0e0bababa8787874d4d4d1a1a1a"
].map(Q)), $([
	,
	,
	,
	"fc8d59ffffbf91bfdb",
	"d7191cfdae61abd9e92c7bb6",
	"d7191cfdae61ffffbfabd9e92c7bb6",
	"d73027fc8d59fee090e0f3f891bfdb4575b4",
	"d73027fc8d59fee090ffffbfe0f3f891bfdb4575b4",
	"d73027f46d43fdae61fee090e0f3f8abd9e974add14575b4",
	"d73027f46d43fdae61fee090ffffbfe0f3f8abd9e974add14575b4",
	"a50026d73027f46d43fdae61fee090e0f3f8abd9e974add14575b4313695",
	"a50026d73027f46d43fdae61fee090ffffbfe0f3f8abd9e974add14575b4313695"
].map(Q)), $([
	,
	,
	,
	"fc8d59ffffbf91cf60",
	"d7191cfdae61a6d96a1a9641",
	"d7191cfdae61ffffbfa6d96a1a9641",
	"d73027fc8d59fee08bd9ef8b91cf601a9850",
	"d73027fc8d59fee08bffffbfd9ef8b91cf601a9850",
	"d73027f46d43fdae61fee08bd9ef8ba6d96a66bd631a9850",
	"d73027f46d43fdae61fee08bffffbfd9ef8ba6d96a66bd631a9850",
	"a50026d73027f46d43fdae61fee08bd9ef8ba6d96a66bd631a9850006837",
	"a50026d73027f46d43fdae61fee08bffffbfd9ef8ba6d96a66bd631a9850006837"
].map(Q)), $([
	,
	,
	,
	"fc8d59ffffbf99d594",
	"d7191cfdae61abdda42b83ba",
	"d7191cfdae61ffffbfabdda42b83ba",
	"d53e4ffc8d59fee08be6f59899d5943288bd",
	"d53e4ffc8d59fee08bffffbfe6f59899d5943288bd",
	"d53e4ff46d43fdae61fee08be6f598abdda466c2a53288bd",
	"d53e4ff46d43fdae61fee08bffffbfe6f598abdda466c2a53288bd",
	"9e0142d53e4ff46d43fdae61fee08be6f598abdda466c2a53288bd5e4fa2",
	"9e0142d53e4ff46d43fdae61fee08bffffbfe6f598abdda466c2a53288bd5e4fa2"
].map(Q)), $([
	,
	,
	,
	"e5f5f999d8c92ca25f",
	"edf8fbb2e2e266c2a4238b45",
	"edf8fbb2e2e266c2a42ca25f006d2c",
	"edf8fbccece699d8c966c2a42ca25f006d2c",
	"edf8fbccece699d8c966c2a441ae76238b45005824",
	"f7fcfde5f5f9ccece699d8c966c2a441ae76238b45005824",
	"f7fcfde5f5f9ccece699d8c966c2a441ae76238b45006d2c00441b"
].map(Q)), $([
	,
	,
	,
	"e0ecf49ebcda8856a7",
	"edf8fbb3cde38c96c688419d",
	"edf8fbb3cde38c96c68856a7810f7c",
	"edf8fbbfd3e69ebcda8c96c68856a7810f7c",
	"edf8fbbfd3e69ebcda8c96c68c6bb188419d6e016b",
	"f7fcfde0ecf4bfd3e69ebcda8c96c68c6bb188419d6e016b",
	"f7fcfde0ecf4bfd3e69ebcda8c96c68c6bb188419d810f7c4d004b"
].map(Q)), $([
	,
	,
	,
	"e0f3dba8ddb543a2ca",
	"f0f9e8bae4bc7bccc42b8cbe",
	"f0f9e8bae4bc7bccc443a2ca0868ac",
	"f0f9e8ccebc5a8ddb57bccc443a2ca0868ac",
	"f0f9e8ccebc5a8ddb57bccc44eb3d32b8cbe08589e",
	"f7fcf0e0f3dbccebc5a8ddb57bccc44eb3d32b8cbe08589e",
	"f7fcf0e0f3dbccebc5a8ddb57bccc44eb3d32b8cbe0868ac084081"
].map(Q)), $([
	,
	,
	,
	"fee8c8fdbb84e34a33",
	"fef0d9fdcc8afc8d59d7301f",
	"fef0d9fdcc8afc8d59e34a33b30000",
	"fef0d9fdd49efdbb84fc8d59e34a33b30000",
	"fef0d9fdd49efdbb84fc8d59ef6548d7301f990000",
	"fff7ecfee8c8fdd49efdbb84fc8d59ef6548d7301f990000",
	"fff7ecfee8c8fdd49efdbb84fc8d59ef6548d7301fb300007f0000"
].map(Q)), $([
	,
	,
	,
	"ece2f0a6bddb1c9099",
	"f6eff7bdc9e167a9cf02818a",
	"f6eff7bdc9e167a9cf1c9099016c59",
	"f6eff7d0d1e6a6bddb67a9cf1c9099016c59",
	"f6eff7d0d1e6a6bddb67a9cf3690c002818a016450",
	"fff7fbece2f0d0d1e6a6bddb67a9cf3690c002818a016450",
	"fff7fbece2f0d0d1e6a6bddb67a9cf3690c002818a016c59014636"
].map(Q)), $([
	,
	,
	,
	"ece7f2a6bddb2b8cbe",
	"f1eef6bdc9e174a9cf0570b0",
	"f1eef6bdc9e174a9cf2b8cbe045a8d",
	"f1eef6d0d1e6a6bddb74a9cf2b8cbe045a8d",
	"f1eef6d0d1e6a6bddb74a9cf3690c00570b0034e7b",
	"fff7fbece7f2d0d1e6a6bddb74a9cf3690c00570b0034e7b",
	"fff7fbece7f2d0d1e6a6bddb74a9cf3690c00570b0045a8d023858"
].map(Q)), $([
	,
	,
	,
	"e7e1efc994c7dd1c77",
	"f1eef6d7b5d8df65b0ce1256",
	"f1eef6d7b5d8df65b0dd1c77980043",
	"f1eef6d4b9dac994c7df65b0dd1c77980043",
	"f1eef6d4b9dac994c7df65b0e7298ace125691003f",
	"f7f4f9e7e1efd4b9dac994c7df65b0e7298ace125691003f",
	"f7f4f9e7e1efd4b9dac994c7df65b0e7298ace125698004367001f"
].map(Q)), $([
	,
	,
	,
	"fde0ddfa9fb5c51b8a",
	"feebe2fbb4b9f768a1ae017e",
	"feebe2fbb4b9f768a1c51b8a7a0177",
	"feebe2fcc5c0fa9fb5f768a1c51b8a7a0177",
	"feebe2fcc5c0fa9fb5f768a1dd3497ae017e7a0177",
	"fff7f3fde0ddfcc5c0fa9fb5f768a1dd3497ae017e7a0177",
	"fff7f3fde0ddfcc5c0fa9fb5f768a1dd3497ae017e7a017749006a"
].map(Q)), $([
	,
	,
	,
	"edf8b17fcdbb2c7fb8",
	"ffffcca1dab441b6c4225ea8",
	"ffffcca1dab441b6c42c7fb8253494",
	"ffffccc7e9b47fcdbb41b6c42c7fb8253494",
	"ffffccc7e9b47fcdbb41b6c41d91c0225ea80c2c84",
	"ffffd9edf8b1c7e9b47fcdbb41b6c41d91c0225ea80c2c84",
	"ffffd9edf8b1c7e9b47fcdbb41b6c41d91c0225ea8253494081d58"
].map(Q)), $([
	,
	,
	,
	"f7fcb9addd8e31a354",
	"ffffccc2e69978c679238443",
	"ffffccc2e69978c67931a354006837",
	"ffffccd9f0a3addd8e78c67931a354006837",
	"ffffccd9f0a3addd8e78c67941ab5d238443005a32",
	"ffffe5f7fcb9d9f0a3addd8e78c67941ab5d238443005a32",
	"ffffe5f7fcb9d9f0a3addd8e78c67941ab5d238443006837004529"
].map(Q)), $([
	,
	,
	,
	"fff7bcfec44fd95f0e",
	"ffffd4fed98efe9929cc4c02",
	"ffffd4fed98efe9929d95f0e993404",
	"ffffd4fee391fec44ffe9929d95f0e993404",
	"ffffd4fee391fec44ffe9929ec7014cc4c028c2d04",
	"ffffe5fff7bcfee391fec44ffe9929ec7014cc4c028c2d04",
	"ffffe5fff7bcfee391fec44ffe9929ec7014cc4c02993404662506"
].map(Q)), $([
	,
	,
	,
	"ffeda0feb24cf03b20",
	"ffffb2fecc5cfd8d3ce31a1c",
	"ffffb2fecc5cfd8d3cf03b20bd0026",
	"ffffb2fed976feb24cfd8d3cf03b20bd0026",
	"ffffb2fed976feb24cfd8d3cfc4e2ae31a1cb10026",
	"ffffccffeda0fed976feb24cfd8d3cfc4e2ae31a1cb10026",
	"ffffccffeda0fed976feb24cfd8d3cfc4e2ae31a1cbd0026800026"
].map(Q)), $([
	,
	,
	,
	"deebf79ecae13182bd",
	"eff3ffbdd7e76baed62171b5",
	"eff3ffbdd7e76baed63182bd08519c",
	"eff3ffc6dbef9ecae16baed63182bd08519c",
	"eff3ffc6dbef9ecae16baed64292c62171b5084594",
	"f7fbffdeebf7c6dbef9ecae16baed64292c62171b5084594",
	"f7fbffdeebf7c6dbef9ecae16baed64292c62171b508519c08306b"
].map(Q)), $([
	,
	,
	,
	"e5f5e0a1d99b31a354",
	"edf8e9bae4b374c476238b45",
	"edf8e9bae4b374c47631a354006d2c",
	"edf8e9c7e9c0a1d99b74c47631a354006d2c",
	"edf8e9c7e9c0a1d99b74c47641ab5d238b45005a32",
	"f7fcf5e5f5e0c7e9c0a1d99b74c47641ab5d238b45005a32",
	"f7fcf5e5f5e0c7e9c0a1d99b74c47641ab5d238b45006d2c00441b"
].map(Q)), $([
	,
	,
	,
	"f0f0f0bdbdbd636363",
	"f7f7f7cccccc969696525252",
	"f7f7f7cccccc969696636363252525",
	"f7f7f7d9d9d9bdbdbd969696636363252525",
	"f7f7f7d9d9d9bdbdbd969696737373525252252525",
	"fffffff0f0f0d9d9d9bdbdbd969696737373525252252525",
	"fffffff0f0f0d9d9d9bdbdbd969696737373525252252525000000"
].map(Q)), $([
	,
	,
	,
	"efedf5bcbddc756bb1",
	"f2f0f7cbc9e29e9ac86a51a3",
	"f2f0f7cbc9e29e9ac8756bb154278f",
	"f2f0f7dadaebbcbddc9e9ac8756bb154278f",
	"f2f0f7dadaebbcbddc9e9ac8807dba6a51a34a1486",
	"fcfbfdefedf5dadaebbcbddc9e9ac8807dba6a51a34a1486",
	"fcfbfdefedf5dadaebbcbddc9e9ac8807dba6a51a354278f3f007d"
].map(Q)), $([
	,
	,
	,
	"fee0d2fc9272de2d26",
	"fee5d9fcae91fb6a4acb181d",
	"fee5d9fcae91fb6a4ade2d26a50f15",
	"fee5d9fcbba1fc9272fb6a4ade2d26a50f15",
	"fee5d9fcbba1fc9272fb6a4aef3b2ccb181d99000d",
	"fff5f0fee0d2fcbba1fc9272fb6a4aef3b2ccb181d99000d",
	"fff5f0fee0d2fcbba1fc9272fb6a4aef3b2ccb181da50f1567000d"
].map(Q)), $([
	,
	,
	,
	"fee6cefdae6be6550d",
	"feeddefdbe85fd8d3cd94701",
	"feeddefdbe85fd8d3ce6550da63603",
	"feeddefdd0a2fdae6bfd8d3ce6550da63603",
	"feeddefdd0a2fdae6bfd8d3cf16913d948018c2d04",
	"fff5ebfee6cefdd0a2fdae6bfd8d3cf16913d948018c2d04",
	"fff5ebfee6cefdd0a2fdae6bfd8d3cf16913d94801a636037f2704"
].map(Q)), Yr(hr(300, .5, 0), hr(-240, .5, 1)), Yr(hr(-100, .75, .35), hr(80, 1.5, .8)), Yr(hr(260, .75, .35), hr(80, 1.5, .8)), hr(), Tn();
function Au(e) {
	var t = e.length;
	return function(n) {
		return e[Math.max(0, Math.min(t - 1, Math.floor(n * t)))];
	};
}
Au(Q("44015444025645045745055946075a46085c460a5d460b5e470d60470e6147106347116447136548146748166848176948186a481a6c481b6d481c6e481d6f481f70482071482173482374482475482576482677482878482979472a7a472c7a472d7b472e7c472f7d46307e46327e46337f463480453581453781453882443983443a83443b84433d84433e85423f854240864241864142874144874045884046883f47883f48893e49893e4a893e4c8a3d4d8a3d4e8a3c4f8a3c508b3b518b3b528b3a538b3a548c39558c39568c38588c38598c375a8c375b8d365c8d365d8d355e8d355f8d34608d34618d33628d33638d32648e32658e31668e31678e31688e30698e306a8e2f6b8e2f6c8e2e6d8e2e6e8e2e6f8e2d708e2d718e2c718e2c728e2c738e2b748e2b758e2a768e2a778e2a788e29798e297a8e297b8e287c8e287d8e277e8e277f8e27808e26818e26828e26828e25838e25848e25858e24868e24878e23888e23898e238a8d228b8d228c8d228d8d218e8d218f8d21908d21918c20928c20928c20938c1f948c1f958b1f968b1f978b1f988b1f998a1f9a8a1e9b8a1e9c891e9d891f9e891f9f881fa0881fa1881fa1871fa28720a38620a48621a58521a68522a78522a88423a98324aa8325ab8225ac8226ad8127ad8128ae8029af7f2ab07f2cb17e2db27d2eb37c2fb47c31b57b32b67a34b67935b77937b87838b9773aba763bbb753dbc743fbc7340bd7242be7144bf7046c06f48c16e4ac16d4cc26c4ec36b50c46a52c56954c56856c66758c7655ac8645cc8635ec96260ca6063cb5f65cb5e67cc5c69cd5b6ccd5a6ece5870cf5773d05675d05477d1537ad1517cd2507fd34e81d34d84d44b86d54989d5488bd6468ed64590d74393d74195d84098d83e9bd93c9dd93ba0da39a2da37a5db36a8db34aadc32addc30b0dd2fb2dd2db5de2bb8de29bade28bddf26c0df25c2df23c5e021c8e020cae11fcde11dd0e11cd2e21bd5e21ad8e219dae319dde318dfe318e2e418e5e419e7e419eae51aece51befe51cf1e51df4e61ef6e620f8e621fbe723fde725")), Au(Q("00000401000501010601010802010902020b02020d03030f03031204041405041606051806051a07061c08071e0907200a08220b09240c09260d0a290e0b2b100b2d110c2f120d31130d34140e36150e38160f3b180f3d19103f1a10421c10441d11471e114920114b21114e22115024125325125527125829115a2a115c2c115f2d11612f116331116533106734106936106b38106c390f6e3b0f703d0f713f0f72400f74420f75440f764510774710784910784a10794c117a4e117b4f127b51127c52137c54137d56147d57157e59157e5a167e5c167f5d177f5f187f601880621980641a80651a80671b80681c816a1c816b1d816d1d816e1e81701f81721f817320817521817621817822817922827b23827c23827e24828025828125818326818426818627818827818928818b29818c29818e2a81902a81912b81932b80942c80962c80982d80992d809b2e7f9c2e7f9e2f7fa02f7fa1307ea3307ea5317ea6317da8327daa337dab337cad347cae347bb0357bb2357bb3367ab5367ab73779b83779ba3878bc3978bd3977bf3a77c03a76c23b75c43c75c53c74c73d73c83e73ca3e72cc3f71cd4071cf4070d0416fd2426fd3436ed5446dd6456cd8456cd9466bdb476adc4869de4968df4a68e04c67e24d66e34e65e44f64e55064e75263e85362e95462ea5661eb5760ec5860ed5a5fee5b5eef5d5ef05f5ef1605df2625df2645cf3655cf4675cf4695cf56b5cf66c5cf66e5cf7705cf7725cf8745cf8765cf9785df9795df97b5dfa7d5efa7f5efa815ffb835ffb8560fb8761fc8961fc8a62fc8c63fc8e64fc9065fd9266fd9467fd9668fd9869fd9a6afd9b6bfe9d6cfe9f6dfea16efea36ffea571fea772fea973feaa74feac76feae77feb078feb27afeb47bfeb67cfeb77efeb97ffebb81febd82febf84fec185fec287fec488fec68afec88cfeca8dfecc8ffecd90fecf92fed194fed395fed597fed799fed89afdda9cfddc9efddea0fde0a1fde2a3fde3a5fde5a7fde7a9fde9aafdebacfcecaefceeb0fcf0b2fcf2b4fcf4b6fcf6b8fcf7b9fcf9bbfcfbbdfcfdbf")), Au(Q("00000401000501010601010802010a02020c02020e03021004031204031405041706041907051b08051d09061f0a07220b07240c08260d08290e092b10092d110a30120a32140b34150b37160b39180c3c190c3e1b0c411c0c431e0c451f0c48210c4a230c4c240c4f260c51280b53290b552b0b572d0b592f0a5b310a5c320a5e340a5f3609613809623909633b09643d09653e0966400a67420a68440a68450a69470b6a490b6a4a0c6b4c0c6b4d0d6c4f0d6c510e6c520e6d540f6d550f6d57106e59106e5a116e5c126e5d126e5f136e61136e62146e64156e65156e67166e69166e6a176e6c186e6d186e6f196e71196e721a6e741a6e751b6e771c6d781c6d7a1d6d7c1d6d7d1e6d7f1e6c801f6c82206c84206b85216b87216b88226a8a226a8c23698d23698f24699025689225689326679526679727669827669a28659b29649d29649f2a63a02a63a22b62a32c61a52c60a62d60a82e5fa92e5eab2f5ead305dae305cb0315bb1325ab3325ab43359b63458b73557b93556ba3655bc3754bd3853bf3952c03a51c13a50c33b4fc43c4ec63d4dc73e4cc83f4bca404acb4149cc4248ce4347cf4446d04545d24644d34743d44842d54a41d74b3fd84c3ed94d3dda4e3cdb503bdd513ade5238df5337e05536e15635e25734e35933e45a31e55c30e65d2fe75e2ee8602de9612bea632aeb6429eb6628ec6726ed6925ee6a24ef6c23ef6e21f06f20f1711ff1731df2741cf3761bf37819f47918f57b17f57d15f67e14f68013f78212f78410f8850ff8870ef8890cf98b0bf98c0af98e09fa9008fa9207fa9407fb9606fb9706fb9906fb9b06fb9d07fc9f07fca108fca309fca50afca60cfca80dfcaa0ffcac11fcae12fcb014fcb216fcb418fbb61afbb81dfbba1ffbbc21fbbe23fac026fac228fac42afac62df9c72ff9c932f9cb35f8cd37f8cf3af7d13df7d340f6d543f6d746f5d949f5db4cf4dd4ff4df53f4e156f3e35af3e55df2e661f2e865f2ea69f1ec6df1ed71f1ef75f1f179f2f27df2f482f3f586f3f68af4f88ef5f992f6fa96f8fb9af9fc9dfafda1fcffa4")), Au(Q("0d088710078813078916078a19068c1b068d1d068e20068f2206902406912605912805922a05932c05942e05952f059631059733059735049837049938049a3a049a3c049b3e049c3f049c41049d43039e44039e46039f48039f4903a04b03a14c02a14e02a25002a25102a35302a35502a45601a45801a45901a55b01a55c01a65e01a66001a66100a76300a76400a76600a76700a86900a86a00a86c00a86e00a86f00a87100a87201a87401a87501a87701a87801a87a02a87b02a87d03a87e03a88004a88104a78305a78405a78606a68707a68808a68a09a58b0aa58d0ba58e0ca48f0da4910ea3920fa39410a29511a19613a19814a099159f9a169f9c179e9d189d9e199da01a9ca11b9ba21d9aa31e9aa51f99a62098a72197a82296aa2395ab2494ac2694ad2793ae2892b02991b12a90b22b8fb32c8eb42e8db52f8cb6308bb7318ab83289ba3388bb3488bc3587bd3786be3885bf3984c03a83c13b82c23c81c33d80c43e7fc5407ec6417dc7427cc8437bc9447aca457acb4679cc4778cc4977cd4a76ce4b75cf4c74d04d73d14e72d24f71d35171d45270d5536fd5546ed6556dd7566cd8576bd9586ada5a6ada5b69db5c68dc5d67dd5e66de5f65de6164df6263e06363e16462e26561e26660e3685fe4695ee56a5de56b5de66c5ce76e5be76f5ae87059e97158e97257ea7457eb7556eb7655ec7754ed7953ed7a52ee7b51ef7c51ef7e50f07f4ff0804ef1814df1834cf2844bf3854bf3874af48849f48948f58b47f58c46f68d45f68f44f79044f79143f79342f89441f89540f9973ff9983ef99a3efa9b3dfa9c3cfa9e3bfb9f3afba139fba238fca338fca537fca636fca835fca934fdab33fdac33fdae32fdaf31fdb130fdb22ffdb42ffdb52efeb72dfeb82cfeba2cfebb2bfebd2afebe2afec029fdc229fdc328fdc527fdc627fdc827fdca26fdcb26fccd25fcce25fcd025fcd225fbd324fbd524fbd724fad824fada24f9dc24f9dd25f8df25f8e125f7e225f7e425f6e626f6e826f5e926f5eb27f4ed27f3ee27f3f027f2f227f1f426f1f525f0f724f0f921"));
var ju = (e) => Math.sqrt(e.val) * 4, Mu = (e) => e.step ? 2.2 : 1 + Math.log2(e.edges.length) * .9;
function Nu(e) {
	let t = e.source, n = e.target;
	if (typeof t != "object" || typeof n != "object") return null;
	let r = t.x ?? 0, i = t.y ?? 0, a = n.x ?? 0, o = n.y ?? 0;
	if (t === n) return {
		x: r + ju(t) * 1.8,
		y: i - ju(t) * 1.8
	};
	let s = Math.atan2(o - i, a - r), c = Math.hypot(a - r, o - i) * e.curvature;
	return {
		x: (r + a) / 2 + c / 2 * Math.cos(s - Math.PI / 2),
		y: (i + o) / 2 + c / 2 * Math.sin(s - Math.PI / 2)
	};
}
export { s as $, Tr as A, ne as B, Ai as C, Vr as D, ui as E, le as F, l as G, Xe as H, D as I, v as J, C as K, Jt as L, qr as M, xn as N, Hr as O, Xt as P, a as Q, Ut as R, ki as S, gi as T, e as U, oe as V, f as W, p as X, x as Y, S as Z, pa as _, Ou as a, $i as b, Cu as c, Zc as d, _ as et, Xc as f, da as g, Oa as h, ku as i, Nr as j, Or as k, du as l, ka as m, Mu as n, Tu as o, L as p, w as q, ju as r, wu as s, Nu as t, y as tt, Pl as u, _a as v, si as w, Oi as x, ua as y, Vt as z };
