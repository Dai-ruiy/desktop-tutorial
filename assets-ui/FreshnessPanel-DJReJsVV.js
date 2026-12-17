import { D as e, J as t, K as n, Q as r, U as i, V as a, et as o, j as s, n as c, o as l, rt as u, s as d, t as f, tt as p, u as m, w as h } from "./preferences-Zir4t2s2.js";
// node_modules/lucide-react/dist/esm/icons/calendar-clock.mjs
var g = {
	name: "calendar-clock",
	size: 24,
	node: [
		["path", {
			d: "M16 14v2.2l1.6 1",
			key: "fo4ql5"
		}],
		["path", {
			d: "M16 2v3",
			key: "otl347"
		}],
		["path", {
			d: "M21 7.338V5a2 2 0 00-2-2H5a2 2 0 00-2 2v14a2 2 0 002 2h2.338",
			key: "7hb8p4"
		}],
		["path", {
			d: "M3 9h5.859",
			key: "numkqi"
		}],
		["path", {
			d: "M8 2v3",
			key: "1ioesn"
		}],
		["circle", {
			cx: "16",
			cy: "16",
			r: "6",
			key: "qoo3c4"
		}]
	]
};
g.node;
var _ = o(g), v = {
	name: "clock-3",
	size: 24,
	node: [["circle", {
		cx: "12",
		cy: "12",
		r: "10",
		key: "1mglay"
	}], ["path", {
		d: "M12 6v6h4",
		key: "135r8i"
	}]]
};
v.node;
var y = o(v), b = /* @__PURE__ */ u(p());
function x(e) {
	return typeof e == "string" && /^\d{4}-\d{2}-\d{2}$/.test(e) && Number.isFinite(Date.parse(e)) && new Date(e).toISOString().slice(0, 10) === e;
}
var S = (e) => new Intl.DateTimeFormat("en-US", {
	timeZone: e,
	hourCycle: "h23",
	year: "numeric",
	month: "2-digit",
	day: "2-digit",
	hour: "2-digit",
	minute: "2-digit"
}), C = S("America/New_York"), w = S("Asia/Shanghai");
function T(e, t, n = /* @__PURE__ */ new Date()) {
	let r = e?.[t];
	if (!r || !Number.isFinite(n.getTime())) return "";
	let i = (t === "US" ? C : w).formatToParts(n), a = (e) => i.find((t) => t.type === e)?.value, o = Date.parse([
		a("year"),
		a("month"),
		a("day")
	].join("-")), s = Number(a("hour")) * 60 + Number(a("minute"));
	for (let e = 0; e <= 15; e++) {
		let t = (/* @__PURE__ */ new Date(o - e * 864e5)).toISOString().slice(0, 10), n = r[t];
		if (!Number.isInteger(n) || n < 0 || n >= 1440) return "";
		if (n && (e || s >= n)) return t;
	}
	return "";
}
function E(e) {
	if (!e.length || !e.every(x)) return "";
	let t = [...e].sort();
	return t[0] === t.at(-1) ? t[0] : t[0] + " 至 " + t.at(-1);
}
function D(e, t, n = !1) {
	let r = E(e), i = (e) => ({
		value: r || "待核",
		note: e,
		alert: !0
	});
	return r ? x(t) ? r.includes(" 至 ") ? i("日期不一，应为 " + t) : r < t ? i("滞后，应为 " + t) : r > t ? i("早于收盘或日期有误") : n ? i("部分报价待核") : {
		value: r,
		note: "与最近收盘日一致"
	} : i("交易日历待核") : i("日期缺失或有误");
}
function O(e) {
	if (x(e)) return e;
	if (typeof e != "string" || !x(e.slice(0, 10)) || !/^\d{4}-\d\d-\d\d[T ]\d\d:\d\d(:\d\d(\.\d+)?)?(Z|[+-]\d\d:\d\d)?$/.test(e)) return "";
	let t = e.replace(" ", "T"), n = Date.parse(/(Z|[+-]\d\d:\d\d)$/.test(e) ? t : t + "+08:00");
	return Number.isFinite(n) ? new Date(n + 288e5).toISOString().slice(0, 10) : "";
}
var k = [
	"SPY",
	"QQQ",
	"XLK",
	"XLC",
	"XLY",
	"XLP",
	"XLF",
	"XLV",
	"XLI",
	"XLE",
	"XLB",
	"XLU",
	"XLRE",
	"SMH",
	"IGV"
];
function A(e, t) {
	if (!e || typeof e != "object") return "";
	let { asOf: n, date: r, series: i } = e, a = t === "A" ? n : r;
	if (!x(a) || !i || typeof i != "object") return "";
	let o;
	if (t === "A") {
		if (!Array.isArray(i) || i.length !== 21) return "";
		let e = i;
		if (e.some((e) => !e || !e.name || typeof e.name != "string" || e.end !== a || !Array.isArray(e.daily) || e.current !== e.daily.at(-1)?.[1])) return "";
		let t = new Set(e.map((e) => e.name));
		if (t.size !== e.length || !t.has("沪深300")) return "";
		o = e.map((e) => e.daily);
	} else {
		if (Object.keys(i).length !== k.length) return "";
		o = k.map((e) => i[e]);
	}
	let s = o[0];
	return !Array.isArray(s) || s.length < 61 || s.at(-1)?.[0] !== a || s.some((e, t) => !Array.isArray(e) || !x(e[0]) || t && e[0] <= s[t - 1][0]) || o.some((e) => !Array.isArray(e) || e.length !== s.length || e.some((e, t) => !Array.isArray(e) || e[0] !== s[t][0] || !Number.isFinite(e[1]) || e[1] <= 0)) ? "" : s.map((e) => e[0]);
}
function j(e, t, n) {
	let r = new Set(n);
	return Object.entries(e?.[t] || {}).some(([e, t]) => e >= n[0] && e <= n.at(-1) && t > 0 !== r.has(e));
}
// src/FreshnessPanel.tsx
var M = c(), N = {
	value: "核对中",
	note: ""
}, P = {
	value: "待核",
	note: "读取失败",
	alert: !0
};
async function F(e, t) {
	let n = await fetch(h + e, {
		cache: "no-store",
		signal: t
	});
	if (!n.ok) throw Error();
	return n;
}
function I(e, t) {
	let [n, r] = b.useState();
	return b.useEffect(() => {
		if (t === 0) return;
		let n = new AbortController();
		return e(AbortSignal.any([n.signal, AbortSignal.timeout(15e3)])).then((e) => {
			n.signal.aborted || r(e);
		}).catch(() => {
			n.signal.aborted || r(null);
		}), () => n.abort();
	}, [t]), n;
}
function L(e) {
	return I(async (e) => (await F("market-sessions.json", e)).json(), e);
}
function R(e, t, n) {
	let r = n.at(-1);
	return j(e, t, n) ? {
		value: r,
		note: "交易日序列与日历不一致",
		alert: !0
	} : D([r], T(e, t));
}
function z({ us: e, dates: t, behind: n }) {
	let r = L(), [, i] = b.useReducer((e) => e + 1, 0);
	b.useEffect(() => {
		let e = window.setInterval(i, 3e4);
		return window.addEventListener("focus", i), () => {
			clearInterval(e), window.removeEventListener("focus", i);
		};
	}, []);
	let a = R(r, e ? "US" : "A", t);
	return !n && (r === void 0 || !a.alert) ? null : /* @__PURE__ */ (0, M.jsxs)("p", {
		className: "ds-alert",
		role: "status",
		children: [
			n ? "行业数据落后于 A 股跟踪页。" : "",
			a.alert && r !== void 0 && (e ? "美股行业（美东）" : "A 股行业") + a.note + "。",
			"仅供历史回看，请勿当作最新行情。"
		]
	});
}
function B(e, t) {
	return !e || e.split(" 至 ").at(-1) > l() ? {
		value: "待核",
		note: t,
		alert: !0
	} : {
		value: e,
		note: t
	};
}
function V({ items: e }) {
	return /* @__PURE__ */ (0, M.jsx)("dl", {
		className: "fresh-rows",
		children: e.map((e) => /* @__PURE__ */ (0, M.jsxs)("div", {
			className: e.alert ? "fresh-warning" : "",
			children: [
				/* @__PURE__ */ (0, M.jsx)("dt", { children: e.name }),
				/* @__PURE__ */ (0, M.jsx)("dd", { children: e.value }),
				/* @__PURE__ */ (0, M.jsx)("dd", { children: e.note })
			]
		}, e.name))
	});
}
function H({ d: e, sessions: n }) {
	let r = I(async (e) => {
		let t = a(), n = (await (await F("h/", e)).text()).match(/id="mobile-ciphertext"[^>]*>([^<]+)/)?.[1];
		if (!t || a() !== t || !n) throw Error();
		let r = await d(n, t);
		if (a() !== t) throw Error();
		return {
			date: r.snapshotDate,
			confirmed: O(r.holdingsConfirmedAt)
		};
	}, e.checked), i = I(async (e) => {
		let t = a(), n = await (await F("us/portfolio.enc", e)).text();
		if (!t || a() !== t) throw Error();
		let r = await d(n, t);
		if (a() !== t) throw Error();
		return {
			date: r.asOf,
			coverage: r.refreshStatus?.sections?.holdings?.state,
			ib: O(r.positionAsOf?.IBKR),
			lb: O(r.positionAsOf?.Longbridge)
		};
	}, e.checked), o = I(async () => {
		let n = a();
		if (!n) throw Error();
		let r = e.hub || await m(n);
		if (a() !== n || !t(r, e.rows, e.version)) throw Error();
		return {
			rank: r.rankUpdate?.rankDate || r.stamp,
			dates: E(r.stocks.map((e) => e.date)),
			sample: r.stocks.filter((e) => e.pct).length,
			total: r.stocks.length
		};
	}, e.checked), s = (e, t) => e === void 0 ? N : e === null ? P : t, c = i?.coverage === "partial" ? "部分覆盖" : i?.coverage === "success" ? "仅含已连接账户" : "覆盖范围待核";
	return /* @__PURE__ */ (0, M.jsxs)("div", { children: [/* @__PURE__ */ (0, M.jsx)(V, { items: [
		{
			name: "A 股持仓行情",
			...s(r, D([r?.date], T(n, "A")))
		},
		{
			name: "美股持仓行情",
			...s(i, D([i?.date], T(n, "US")))
		},
		{
			name: "A 股持仓确认",
			...s(r, B(r?.confirmed || "", "仅普通账户"))
		},
		{
			name: "盈透持仓读取",
			...s(i, B(i?.ib || "", "北京时间"))
		},
		{
			name: "长桥持仓读取",
			...s(i, B(i?.lb || "", "北京时间"))
		},
		{
			name: "八行业排名",
			...s(o, B(o?.rank || "", "综合排名复核日"))
		},
		{
			name: "样本估值",
			...s(o, B(o?.dates || "", o?.sample + "/" + o?.total + " 家有正 PE 分位"))
		}
	] }), /* @__PURE__ */ (0, M.jsxs)("p", { children: [
		"美股",
		c,
		"。盈透和长桥的读取日期仅对应各自记录，不代表全部账户已核实。"
	] })] });
}
function U({ d: t, outlook: o }) {
	let c = t.checked ?? (t.error ? -1 : 0), u = L(c), [d] = f("privacy"), [p, m] = b.useState(!1), h = I(async (e) => A(await (await F("industry-data.json", e)).json(), "A"), c), g = I(async (e) => A(await (await F("us/industry-data.json", e)).json(), "US"), c), v = (e, t, n) => t === void 0 || u === void 0 ? {
		name: e,
		...N
	} : t === null ? {
		name: e,
		...P
	} : t ? {
		name: e,
		...R(u, n, t)
	} : {
		name: e,
		value: "待核",
		note: "行业序列缺失或不一致",
		alert: !0
	}, y = !!a() && !d && !t.partial && !!t.version, x = (r, i) => {
		let a = t.rows.filter((e) => (y || e.study) && n(e.symbol) === i);
		if (u === void 0 || !a.length && t.busy) return {
			name: r,
			...N
		};
		let o = s(i), c = T(u, i);
		return o.pending && c === o.expected && a.length && a.every(e) ? {
			name: r,
			value: o.displayDay,
			pending: !0,
			note: "按上一交易日筛选，等待今日收盘更新"
		} : {
			name: r,
			...D(a.map((e) => e.tradeDate), c, a.some((e) => !!e.note && e.note !== "休市"))
		};
	}, S = [
		x("A 股跟踪", "A"),
		x("港股跟踪", "HK"),
		v("A 股行业", h, "A"),
		v("美股行业", g, "US")
	], C = S.filter((e) => e.alert), w = [{
		name: "研究观点",
		...o ? {
			value: o.date,
			note: i(o.validThrough, l()),
			alert: !!o.validThrough && o.validThrough < l()
		} : o === null ? P : N
	}, {
		name: "历史四行业榜",
		...o === void 0 ? N : B(o?.rankingDate || "", "存档日期")
	}], E = S.filter((e) => e.pending), O = C.length ? C.map((e) => e.name).join("、") + "待核" : E.length ? E.map((e) => e.name).join("、") + "等待收盘更新" : S.some((e) => e.value === N.value) ? "正在核对收盘日期" : "跟踪与行业均为最近收盘日";
	return /* @__PURE__ */ (0, M.jsxs)("details", {
		className: "fresh-panel",
		onToggle: (e) => m(e.currentTarget.open),
		children: [/* @__PURE__ */ (0, M.jsxs)("summary", { children: [
			/* @__PURE__ */ (0, M.jsx)(_, {
				size: 16,
				"aria-hidden": "true"
			}),
			/* @__PURE__ */ (0, M.jsx)("strong", { children: "数据日期" }),
			/* @__PURE__ */ (0, M.jsx)("span", {
				className: C.length ? "fresh-warning" : "",
				children: O
			}),
			/* @__PURE__ */ (0, M.jsx)(r, {
				size: 15,
				"aria-hidden": "true"
			})
		] }), p && /* @__PURE__ */ (0, M.jsxs)("div", {
			className: "fresh-contents",
			children: [/* @__PURE__ */ (0, M.jsx)("p", { children: "按各市场最近一次收盘核对。美股按美东交易日。" }), /* @__PURE__ */ (0, M.jsxs)("div", {
				className: "fresh-grid",
				children: [/* @__PURE__ */ (0, M.jsx)(V, { items: [...S, ...w] }), a() ? y ? /* @__PURE__ */ (0, M.jsx)(H, {
					d: t,
					sessions: u
				}) : /* @__PURE__ */ (0, M.jsx)("p", { children: d ? "隐私模式已隐藏持仓和样本估值。" : t.busy ? "正在核对持仓资料。" : "持仓与估值版本待核，请重新检查更新。" }) : null]
			})]
		})]
	});
}
export { y as a, A as i, z as n, _ as o, E as r, U as t };
