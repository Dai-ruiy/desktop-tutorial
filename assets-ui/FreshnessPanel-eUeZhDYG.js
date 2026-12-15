import { $ as e, D as t, J as n, K as r, U as i, V as a, X as o, Z as s, j as c, n as l, o as u, s as d, t as f, u as p, w as m } from "./preferences-BvHMIwR_.js";
// node_modules/lucide-react/dist/esm/icons/calendar-clock.mjs
var h = {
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
h.node;
var g = o(h), _ = {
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
_.node;
var v = o(_), y = /* @__PURE__ */ e(s());
function b(e) {
	return typeof e == "string" && /^\d{4}-\d{2}-\d{2}$/.test(e) && Number.isFinite(Date.parse(e)) && new Date(e).toISOString().slice(0, 10) === e;
}
var x = (e) => new Intl.DateTimeFormat("en-US", {
	timeZone: e,
	hourCycle: "h23",
	year: "numeric",
	month: "2-digit",
	day: "2-digit",
	hour: "2-digit",
	minute: "2-digit"
}), S = x("America/New_York"), C = x("Asia/Shanghai");
function w(e, t, n = /* @__PURE__ */ new Date()) {
	let r = e?.[t];
	if (!r || !Number.isFinite(n.getTime())) return "";
	let i = (t === "US" ? S : C).formatToParts(n), a = (e) => i.find((t) => t.type === e)?.value, o = Date.parse([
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
function T(e) {
	if (!e.length || !e.every(b)) return "";
	let t = [...e].sort();
	return t[0] === t.at(-1) ? t[0] : t[0] + " 至 " + t.at(-1);
}
function E(e, t, n = !1) {
	let r = T(e), i = (e) => ({
		value: r || "待核",
		note: e,
		alert: !0
	});
	return r ? b(t) ? r.includes(" 至 ") ? i("日期不一，应为 " + t) : r < t ? i("滞后，应为 " + t) : r > t ? i("早于收盘或日期有误") : n ? i("部分报价待核") : {
		value: r,
		note: "与最近收盘日一致"
	} : i("交易日历待核") : i("日期缺失或有误");
}
function D(e) {
	if (b(e)) return e;
	if (typeof e != "string" || !b(e.slice(0, 10)) || !/^\d{4}-\d\d-\d\d[T ]\d\d:\d\d(:\d\d(\.\d+)?)?(Z|[+-]\d\d:\d\d)?$/.test(e)) return "";
	let t = e.replace(" ", "T"), n = Date.parse(/(Z|[+-]\d\d:\d\d)$/.test(e) ? t : t + "+08:00");
	return Number.isFinite(n) ? new Date(n + 288e5).toISOString().slice(0, 10) : "";
}
var O = [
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
function k(e, t) {
	if (!e || typeof e != "object") return "";
	let { asOf: n, date: r, series: i } = e, a = t === "A" ? n : r;
	if (!b(a) || !i || typeof i != "object") return "";
	let o;
	if (t === "A") {
		if (!Array.isArray(i) || i.length !== 21) return "";
		let e = i;
		if (e.some((e) => !e || !e.name || typeof e.name != "string" || e.end !== a || !Array.isArray(e.daily) || e.current !== e.daily.at(-1)?.[1])) return "";
		let t = new Set(e.map((e) => e.name));
		if (t.size !== e.length || !t.has("沪深300")) return "";
		o = e.map((e) => e.daily);
	} else {
		if (Object.keys(i).length !== O.length) return "";
		o = O.map((e) => i[e]);
	}
	let s = o[0];
	return !Array.isArray(s) || s.length < 61 || s.at(-1)?.[0] !== a || s.some((e, t) => !Array.isArray(e) || !b(e[0]) || t && e[0] <= s[t - 1][0]) || o.some((e) => !Array.isArray(e) || e.length !== s.length || e.some((e, t) => !Array.isArray(e) || e[0] !== s[t][0] || !Number.isFinite(e[1]) || e[1] <= 0)) ? "" : s.map((e) => e[0]);
}
function A(e, t, n) {
	let r = new Set(n);
	return Object.entries(e?.[t] || {}).some(([e, t]) => e >= n[0] && e <= n.at(-1) && t > 0 !== r.has(e));
}
// src/FreshnessPanel.tsx
var j = l(), M = {
	value: "核对中",
	note: ""
}, N = {
	value: "待核",
	note: "读取失败",
	alert: !0
};
async function P(e, t) {
	let n = await fetch(m + e, {
		cache: "no-store",
		signal: t
	});
	if (!n.ok) throw Error();
	return n;
}
function F(e, t) {
	let [n, r] = y.useState();
	return y.useEffect(() => {
		if (t === 0) return;
		let n = new AbortController();
		return e(AbortSignal.any([n.signal, AbortSignal.timeout(15e3)])).then((e) => {
			n.signal.aborted || r(e);
		}).catch(() => {
			n.signal.aborted || r(null);
		}), () => n.abort();
	}, [t]), n;
}
function I(e) {
	return F(async (e) => (await P("market-sessions.json", e)).json(), e);
}
function L(e, t, n) {
	let r = n.at(-1);
	return A(e, t, n) ? {
		value: r,
		note: "交易日序列与日历不一致",
		alert: !0
	} : E([r], w(e, t));
}
function R({ us: e, dates: t, behind: n }) {
	let r = I(), [, i] = y.useReducer((e) => e + 1, 0);
	y.useEffect(() => {
		let e = window.setInterval(i, 3e4);
		return window.addEventListener("focus", i), () => {
			clearInterval(e), window.removeEventListener("focus", i);
		};
	}, []);
	let a = L(r, e ? "US" : "A", t);
	return !n && (r === void 0 || !a.alert) ? null : /* @__PURE__ */ (0, j.jsxs)("p", {
		className: "ds-alert",
		role: "status",
		children: [
			n ? "行业数据落后于 A 股跟踪页。" : "",
			a.alert && r !== void 0 && (e ? "美股行业（美东）" : "A 股行业") + a.note + "。",
			"仅供历史回看，请勿当作最新行情。"
		]
	});
}
function z(e, t) {
	return !e || e.split(" 至 ").at(-1) > u() ? {
		value: "待核",
		note: t,
		alert: !0
	} : {
		value: e,
		note: t
	};
}
function B({ items: e }) {
	return /* @__PURE__ */ (0, j.jsx)("dl", {
		className: "fresh-rows",
		children: e.map((e) => /* @__PURE__ */ (0, j.jsxs)("div", {
			className: e.alert ? "fresh-warning" : "",
			children: [
				/* @__PURE__ */ (0, j.jsx)("dt", { children: e.name }),
				/* @__PURE__ */ (0, j.jsx)("dd", { children: e.value }),
				/* @__PURE__ */ (0, j.jsx)("dd", { children: e.note })
			]
		}, e.name))
	});
}
function V({ d: e, sessions: t }) {
	let n = F(async (e) => {
		let t = a(), n = (await (await P("h/", e)).text()).match(/id="mobile-ciphertext"[^>]*>([^<]+)/)?.[1];
		if (!t || a() !== t || !n) throw Error();
		let r = await d(n, t);
		if (a() !== t) throw Error();
		return {
			date: r.snapshotDate,
			confirmed: D(r.holdingsConfirmedAt)
		};
	}, e.checked), r = F(async (e) => {
		let t = a(), n = await (await P("us/portfolio.enc", e)).text();
		if (!t || a() !== t) throw Error();
		let r = await d(n, t);
		if (a() !== t) throw Error();
		return {
			date: r.asOf,
			coverage: r.refreshStatus?.sections?.holdings?.state,
			ib: D(r.positionAsOf?.IBKR),
			lb: D(r.positionAsOf?.Longbridge)
		};
	}, e.checked), i = F(async () => {
		let t = a();
		if (!t) throw Error();
		let n = e.hub || await p(t);
		if (a() !== t || n.version !== e.version || e.rows.some((e) => e.study && !n.stocks.some((t) => t.symbol === e.symbol && t.rank === e.study.rank && t.industry === e.industry))) throw Error();
		return T(n.stocks.filter((e) => e.pct).map((e) => e.date));
	}, e.checked), o = (e, t) => e === void 0 ? M : e === null ? N : t, s = r?.coverage === "partial" ? "部分覆盖" : r?.coverage === "success" ? "仅含已连接账户" : "覆盖范围待核";
	return /* @__PURE__ */ (0, j.jsxs)("div", { children: [/* @__PURE__ */ (0, j.jsx)(B, { items: [
		{
			name: "A 股持仓行情",
			...o(n, E([n?.date], w(t, "A")))
		},
		{
			name: "美股持仓行情",
			...o(r, E([r?.date], w(t, "US")))
		},
		{
			name: "A 股持仓确认",
			...o(n, z(n?.confirmed || "", "仅普通账户"))
		},
		{
			name: "盈透持仓读取",
			...o(r, z(r?.ib || "", "北京时间"))
		},
		{
			name: "长桥持仓读取",
			...o(r, z(r?.lb || "", "北京时间"))
		},
		{
			name: "样本估值",
			...o(i, z(i || "", "有 PE 分位的研究样本"))
		}
	] }), /* @__PURE__ */ (0, j.jsxs)("p", { children: [
		"美股",
		s,
		"。盈透和长桥的读取日期仅对应各自记录，不代表全部账户已核实。"
	] })] });
}
function H({ d: e, outlook: o }) {
	let s = e.checked ?? (e.error ? -1 : 0), l = I(s), [d] = f("privacy"), [p, m] = y.useState(!1), h = F(async (e) => k(await (await P("industry-data.json", e)).json(), "A"), s), _ = F(async (e) => k(await (await P("us/industry-data.json", e)).json(), "US"), s), v = (e, t, n) => t === void 0 || l === void 0 ? {
		name: e,
		...M
	} : t === null ? {
		name: e,
		...N
	} : t ? {
		name: e,
		...L(l, n, t)
	} : {
		name: e,
		value: "待核",
		note: "行业序列缺失或不一致",
		alert: !0
	}, b = !!a() && !d && !e.partial && !!e.version, x = (n, i) => {
		let a = e.rows.filter((e) => (b || e.study) && r(e.symbol) === i);
		if (l === void 0 || !a.length && e.busy) return {
			name: n,
			...M
		};
		let o = c(i), s = w(l, i);
		return o.pending && s === o.expected && a.length && a.every(t) ? {
			name: n,
			value: o.displayDay,
			pending: !0,
			note: "按上一交易日筛选，等待今日收盘更新"
		} : {
			name: n,
			...E(a.map((e) => e.tradeDate), s, a.some((e) => !!e.note && e.note !== "休市"))
		};
	}, S = [
		x("A 股跟踪", "A"),
		x("港股跟踪", "HK"),
		v("A 股行业", h, "A"),
		v("美股行业", _, "US")
	], C = S.filter((e) => e.alert), T = [{
		name: "研究观点",
		...o ? {
			value: o.date,
			note: i(o.validThrough, u()),
			alert: !!o.validThrough && o.validThrough < u()
		} : o === null ? N : M
	}, {
		name: "研究排名",
		...o === void 0 ? M : z(o?.rankingDate || "", "榜单日期")
	}], D = S.filter((e) => e.pending), O = C.length ? C.map((e) => e.name).join("、") + "待核" : D.length ? D.map((e) => e.name).join("、") + "等待收盘更新" : S.some((e) => e.value === M.value) ? "正在核对收盘日期" : "跟踪与行业均为最近收盘日";
	return /* @__PURE__ */ (0, j.jsxs)("details", {
		className: "fresh-panel",
		onToggle: (e) => m(e.currentTarget.open),
		children: [/* @__PURE__ */ (0, j.jsxs)("summary", { children: [
			/* @__PURE__ */ (0, j.jsx)(g, {
				size: 16,
				"aria-hidden": "true"
			}),
			/* @__PURE__ */ (0, j.jsx)("strong", { children: "数据日期" }),
			/* @__PURE__ */ (0, j.jsx)("span", {
				className: C.length ? "fresh-warning" : "",
				children: O
			}),
			/* @__PURE__ */ (0, j.jsx)(n, {
				size: 15,
				"aria-hidden": "true"
			})
		] }), p && /* @__PURE__ */ (0, j.jsxs)("div", {
			className: "fresh-contents",
			children: [/* @__PURE__ */ (0, j.jsx)("p", { children: "按各市场最近一次收盘核对。美股按美东交易日。" }), /* @__PURE__ */ (0, j.jsxs)("div", {
				className: "fresh-grid",
				children: [/* @__PURE__ */ (0, j.jsx)(B, { items: [...S, ...T] }), a() ? b ? /* @__PURE__ */ (0, j.jsx)(V, {
					d: e,
					sessions: l
				}) : /* @__PURE__ */ (0, j.jsx)("p", { children: d ? "隐私模式已隐藏持仓和样本估值。" : e.busy ? "正在核对持仓资料。" : "持仓与估值版本待核，请重新检查更新。" }) : null]
			})]
		})]
	});
}
export { v as a, k as i, R as n, T as r, H as t };
