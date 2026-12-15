import { n as e } from "./rolldown-runtime-CYdcPHCu.js";
import { B as t, H as n, L as r, T as i, c as a, d as o, j as s, n as c, s as l, t as u } from "./createLucideIcon-D8vWyTnM.js";
import { r as d, t as f } from "./chevron-down-CtryQC5w.js";
// node_modules/lucide-react/dist/esm/icons/calendar-clock.mjs
var p = {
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
p.node;
var m = u(p), h = /* @__PURE__ */ e(n());
function g(e) {
	return typeof e == "string" && /^\d{4}-\d{2}-\d{2}$/.test(e) && Number.isFinite(Date.parse(e)) && new Date(e).toISOString().slice(0, 10) === e;
}
var _ = (e) => new Intl.DateTimeFormat("en-US", {
	timeZone: e,
	hourCycle: "h23",
	year: "numeric",
	month: "2-digit",
	day: "2-digit",
	hour: "2-digit",
	minute: "2-digit"
}), v = _("America/New_York"), y = _("Asia/Shanghai");
function b(e, t, n = /* @__PURE__ */ new Date()) {
	let r = e?.[t];
	if (!r || !Number.isFinite(n.getTime())) return "";
	let i = (t === "US" ? v : y).formatToParts(n), a = (e) => i.find((t) => t.type === e)?.value, o = Date.parse([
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
function x(e) {
	if (!e.length || !e.every(g)) return "";
	let t = [...e].sort();
	return t[0] === t.at(-1) ? t[0] : t[0] + " 至 " + t.at(-1);
}
function S(e, t, n = !1) {
	let r = x(e), i = (e) => ({
		value: r || "待核",
		note: e,
		alert: !0
	});
	return r ? g(t) ? r.includes(" 至 ") ? i("日期不一，应为 " + t) : r < t ? i("滞后，应为 " + t) : r > t ? i("早于收盘或日期有误") : n ? i("部分报价待核") : {
		value: r,
		note: "与最近收盘日一致"
	} : i("交易日历待核") : i("日期缺失或有误");
}
function C(e) {
	if (g(e)) return e;
	if (typeof e != "string" || !g(e.slice(0, 10)) || !/^\d{4}-\d\d-\d\d[T ]\d\d:\d\d(:\d\d(\.\d+)?)?(Z|[+-]\d\d:\d\d)?$/.test(e)) return "";
	let t = e.replace(" ", "T"), n = Date.parse(/(Z|[+-]\d\d:\d\d)$/.test(e) ? t : t + "+08:00");
	return Number.isFinite(n) ? new Date(n + 288e5).toISOString().slice(0, 10) : "";
}
var w = [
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
function T(e, t) {
	if (!e || typeof e != "object") return "";
	let { asOf: n, date: r, series: i } = e, a = t === "A" ? n : r;
	if (!g(a) || !i || typeof i != "object") return "";
	let o;
	if (t === "A") {
		if (!Array.isArray(i) || i.length !== 21) return "";
		let e = i;
		if (e.some((e) => !e || !e.name || typeof e.name != "string" || e.end !== a || !Array.isArray(e.daily) || e.current !== e.daily.at(-1)?.[1])) return "";
		let t = new Set(e.map((e) => e.name));
		if (t.size !== e.length || !t.has("沪深300")) return "";
		o = e.map((e) => e.daily);
	} else {
		if (Object.keys(i).length !== w.length) return "";
		o = w.map((e) => i[e]);
	}
	let s = o[0];
	return !Array.isArray(s) || s.length < 61 || s.at(-1)?.[0] !== a || s.some((e, t) => !Array.isArray(e) || !g(e[0]) || t && e[0] <= s[t - 1][0]) || o.some((e) => !Array.isArray(e) || e.length !== s.length || e.some((e, t) => !Array.isArray(e) || e[0] !== s[t][0] || !Number.isFinite(e[1]) || e[1] <= 0)) ? "" : s.map((e) => e[0]);
}
function E(e, t, n) {
	let r = new Set(n);
	return Object.entries(e?.[t] || {}).some(([e, t]) => e >= n[0] && e <= n.at(-1) && t > 0 !== r.has(e));
}
// src/FreshnessPanel.tsx
var D = c(), O = {
	value: "核对中",
	note: ""
}, k = {
	value: "待核",
	note: "读取失败",
	alert: !0
};
async function A(e, t) {
	let n = await fetch(i + e, {
		cache: "no-store",
		signal: t
	});
	if (!n.ok) throw Error();
	return n;
}
function j(e, t) {
	let [n, r] = h.useState();
	return h.useEffect(() => {
		if (t === 0) return;
		let n = new AbortController();
		return e(AbortSignal.any([n.signal, AbortSignal.timeout(15e3)])).then((e) => {
			n.signal.aborted || r(e);
		}).catch(() => {
			n.signal.aborted || r(null);
		}), () => n.abort();
	}, [t]), n;
}
function M(e) {
	return j(async (e) => (await A("market-sessions.json", e)).json(), e);
}
function N(e, t, n) {
	let r = n.at(-1);
	return E(e, t, n) ? {
		value: r,
		note: "交易日序列与日历不一致",
		alert: !0
	} : S([r], b(e, t));
}
function P({ us: e, dates: t, behind: n }) {
	let r = M(), [, i] = h.useReducer((e) => e + 1, 0);
	h.useEffect(() => {
		let e = window.setInterval(i, 3e4);
		return window.addEventListener("focus", i), () => {
			clearInterval(e), window.removeEventListener("focus", i);
		};
	}, []);
	let a = N(r, e ? "US" : "A", t);
	return !n && (r === void 0 || !a.alert) ? null : /* @__PURE__ */ (0, D.jsxs)("p", {
		className: "ds-alert",
		role: "status",
		children: [
			n ? "行业数据落后于 A 股跟踪页。" : "",
			a.alert && r !== void 0 && (e ? "美股行业（美东）" : "A 股行业") + a.note + "。",
			"仅供历史回看，请勿当作最新行情。"
		]
	});
}
function F(e, t) {
	return !e || e.split(" 至 ").at(-1) > l() ? {
		value: "待核",
		note: t,
		alert: !0
	} : {
		value: e,
		note: t
	};
}
function I({ items: e }) {
	return /* @__PURE__ */ (0, D.jsx)("dl", {
		className: "fresh-rows",
		children: e.map((e) => /* @__PURE__ */ (0, D.jsxs)("div", {
			className: e.alert ? "fresh-warning" : "",
			children: [
				/* @__PURE__ */ (0, D.jsx)("dt", { children: e.name }),
				/* @__PURE__ */ (0, D.jsx)("dd", { children: e.value }),
				/* @__PURE__ */ (0, D.jsx)("dd", { children: e.note })
			]
		}, e.name))
	});
}
function L({ d: e, sessions: t }) {
	let n = j(async (e) => {
		let t = s(), n = (await (await A("h/", e)).text()).match(/id="mobile-ciphertext"[^>]*>([^<]+)/)?.[1];
		if (!t || s() !== t || !n) throw Error();
		let r = await a(n, t);
		if (s() !== t) throw Error();
		return {
			date: r.snapshotDate,
			confirmed: C(r.holdingsConfirmedAt)
		};
	}, e.checked), r = j(async (e) => {
		let t = s(), n = await (await A("us/portfolio.enc", e)).text();
		if (!t || s() !== t) throw Error();
		let r = await a(n, t);
		if (s() !== t) throw Error();
		return {
			date: r.asOf,
			coverage: r.refreshStatus?.sections?.holdings?.state,
			ib: C(r.positionAsOf?.IBKR),
			lb: C(r.positionAsOf?.Longbridge)
		};
	}, e.checked), i = j(async () => {
		let t = s();
		if (!t) throw Error();
		let n = e.hub || await o(t);
		if (s() !== t || n.version !== e.version || e.rows.some((e) => e.study && !n.stocks.some((t) => t.symbol === e.symbol && t.rank === e.study.rank && t.industry === e.industry))) throw Error();
		return x(n.stocks.filter((e) => e.pct).map((e) => e.date));
	}, e.checked), c = (e, t) => e === void 0 ? O : e === null ? k : t, l = r?.coverage === "partial" ? "部分覆盖" : r?.coverage === "success" ? "仅含已连接账户" : "覆盖范围待核";
	return /* @__PURE__ */ (0, D.jsxs)("div", { children: [/* @__PURE__ */ (0, D.jsx)(I, { items: [
		{
			name: "A 股持仓行情",
			...c(n, S([n?.date], b(t, "A")))
		},
		{
			name: "美股持仓行情",
			...c(r, S([r?.date], b(t, "US")))
		},
		{
			name: "A 股持仓确认",
			...c(n, F(n?.confirmed || "", "仅普通账户"))
		},
		{
			name: "盈透持仓读取",
			...c(r, F(r?.ib || "", "北京时间"))
		},
		{
			name: "长桥持仓读取",
			...c(r, F(r?.lb || "", "北京时间"))
		},
		{
			name: "样本估值",
			...c(i, F(i || "", "有 PE 分位的研究样本"))
		}
	] }), /* @__PURE__ */ (0, D.jsxs)("p", { children: [
		"美股",
		l,
		"。盈透和长桥的读取日期仅对应各自记录，不代表全部账户已核实。"
	] })] });
}
function R({ d: e, outlook: n }) {
	let i = e.checked ?? (e.error ? -1 : 0), a = M(i), [o] = d("privacy"), [c, u] = h.useState(!1), p = j(async (e) => T(await (await A("industry-data.json", e)).json(), "A"), i), g = j(async (e) => T(await (await A("us/industry-data.json", e)).json(), "US"), i), _ = (e, t, n) => t === void 0 || a === void 0 ? {
		name: e,
		...O
	} : t === null ? {
		name: e,
		...k
	} : t ? {
		name: e,
		...N(a, n, t)
	} : {
		name: e,
		value: "待核",
		note: "行业序列缺失或不一致",
		alert: !0
	}, v = !!s() && !o && !e.partial && !!e.version, y = (n, r) => {
		let i = e.rows.filter((e) => (v || e.study) && t(e.symbol) === r);
		return a === void 0 || !i.length && e.busy ? {
			name: n,
			...O
		} : {
			name: n,
			...S(i.map((e) => e.tradeDate), b(a, r), i.some((e) => !!e.note && e.note !== "休市"))
		};
	}, x = [
		y("A 股跟踪", "A"),
		y("港股跟踪", "HK"),
		_("A 股行业", p, "A"),
		_("美股行业", g, "US")
	], C = x.filter((e) => e.alert), w = [{
		name: "研究观点",
		...n ? {
			value: n.date,
			note: r(n.validThrough, l()),
			alert: !!n.validThrough && n.validThrough < l()
		} : n === null ? k : O
	}, {
		name: "研究排名",
		...n === void 0 ? O : F(n?.rankingDate || "", "榜单日期")
	}], E = C.length ? C.map((e) => e.name).join("、") + "待核" : x.some((e) => e.value === O.value) ? "正在核对收盘日期" : "跟踪与行业均为最近收盘日";
	return /* @__PURE__ */ (0, D.jsxs)("details", {
		className: "fresh-panel",
		onToggle: (e) => u(e.currentTarget.open),
		children: [/* @__PURE__ */ (0, D.jsxs)("summary", { children: [
			/* @__PURE__ */ (0, D.jsx)(m, {
				size: 16,
				"aria-hidden": "true"
			}),
			/* @__PURE__ */ (0, D.jsx)("strong", { children: "数据日期" }),
			/* @__PURE__ */ (0, D.jsx)("span", {
				className: C.length ? "fresh-warning" : "",
				children: E
			}),
			/* @__PURE__ */ (0, D.jsx)(f, {
				size: 15,
				"aria-hidden": "true"
			})
		] }), c && /* @__PURE__ */ (0, D.jsxs)("div", {
			className: "fresh-contents",
			children: [/* @__PURE__ */ (0, D.jsx)("p", { children: "按各市场最近一次收盘核对。美股按美东交易日，持仓确认和研究日期单独列出。" }), /* @__PURE__ */ (0, D.jsxs)("div", {
				className: "fresh-grid",
				children: [/* @__PURE__ */ (0, D.jsx)(I, { items: [...x, ...w] }), v ? /* @__PURE__ */ (0, D.jsx)(L, {
					d: e,
					sessions: a
				}) : /* @__PURE__ */ (0, D.jsx)("p", { children: o ? "隐私模式已隐藏持仓和样本估值。" : s() ? e.busy ? "正在核对持仓资料。" : "持仓与估值版本待核，请重新检查更新。" : "解锁后可查看持仓行情、确认日期和样本估值。" })]
			})]
		})]
	});
}
export { T as i, P as n, x as r, R as t };
