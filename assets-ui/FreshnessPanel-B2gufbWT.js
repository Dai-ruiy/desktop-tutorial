import { $ as e, J as t, K as n, U as r, V as i, X as a, Z as o, n as s, o as c, s as l, t as u, u as d, w as f } from "./preferences-CW3wt9_Q.js";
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
var m = a(p), h = {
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
h.node;
var g = a(h), _ = /* @__PURE__ */ e(o());
function v(e) {
	return typeof e == "string" && /^\d{4}-\d{2}-\d{2}$/.test(e) && Number.isFinite(Date.parse(e)) && new Date(e).toISOString().slice(0, 10) === e;
}
var y = (e) => new Intl.DateTimeFormat("en-US", {
	timeZone: e,
	hourCycle: "h23",
	year: "numeric",
	month: "2-digit",
	day: "2-digit",
	hour: "2-digit",
	minute: "2-digit"
}), b = y("America/New_York"), x = y("Asia/Shanghai");
function S(e, t, n = /* @__PURE__ */ new Date()) {
	let r = e?.[t];
	if (!r || !Number.isFinite(n.getTime())) return "";
	let i = (t === "US" ? b : x).formatToParts(n), a = (e) => i.find((t) => t.type === e)?.value, o = Date.parse([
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
function C(e) {
	if (!e.length || !e.every(v)) return "";
	let t = [...e].sort();
	return t[0] === t.at(-1) ? t[0] : t[0] + " 至 " + t.at(-1);
}
function w(e, t, n = !1) {
	let r = C(e), i = (e) => ({
		value: r || "待核",
		note: e,
		alert: !0
	});
	return r ? v(t) ? r.includes(" 至 ") ? i("日期不一，应为 " + t) : r < t ? i("滞后，应为 " + t) : r > t ? i("早于收盘或日期有误") : n ? i("部分报价待核") : {
		value: r,
		note: "与最近收盘日一致"
	} : i("交易日历待核") : i("日期缺失或有误");
}
function T(e) {
	if (v(e)) return e;
	if (typeof e != "string" || !v(e.slice(0, 10)) || !/^\d{4}-\d\d-\d\d[T ]\d\d:\d\d(:\d\d(\.\d+)?)?(Z|[+-]\d\d:\d\d)?$/.test(e)) return "";
	let t = e.replace(" ", "T"), n = Date.parse(/(Z|[+-]\d\d:\d\d)$/.test(e) ? t : t + "+08:00");
	return Number.isFinite(n) ? new Date(n + 288e5).toISOString().slice(0, 10) : "";
}
var E = [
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
function D(e, t) {
	if (!e || typeof e != "object") return "";
	let { asOf: n, date: r, series: i } = e, a = t === "A" ? n : r;
	if (!v(a) || !i || typeof i != "object") return "";
	let o;
	if (t === "A") {
		if (!Array.isArray(i) || i.length !== 21) return "";
		let e = i;
		if (e.some((e) => !e || !e.name || typeof e.name != "string" || e.end !== a || !Array.isArray(e.daily) || e.current !== e.daily.at(-1)?.[1])) return "";
		let t = new Set(e.map((e) => e.name));
		if (t.size !== e.length || !t.has("沪深300")) return "";
		o = e.map((e) => e.daily);
	} else {
		if (Object.keys(i).length !== E.length) return "";
		o = E.map((e) => i[e]);
	}
	let s = o[0];
	return !Array.isArray(s) || s.length < 61 || s.at(-1)?.[0] !== a || s.some((e, t) => !Array.isArray(e) || !v(e[0]) || t && e[0] <= s[t - 1][0]) || o.some((e) => !Array.isArray(e) || e.length !== s.length || e.some((e, t) => !Array.isArray(e) || e[0] !== s[t][0] || !Number.isFinite(e[1]) || e[1] <= 0)) ? "" : s.map((e) => e[0]);
}
function O(e, t, n) {
	let r = new Set(n);
	return Object.entries(e?.[t] || {}).some(([e, t]) => e >= n[0] && e <= n.at(-1) && t > 0 !== r.has(e));
}
// src/FreshnessPanel.tsx
var k = s(), A = {
	value: "核对中",
	note: ""
}, j = {
	value: "待核",
	note: "读取失败",
	alert: !0
};
async function M(e, t) {
	let n = await fetch(f + e, {
		cache: "no-store",
		signal: t
	});
	if (!n.ok) throw Error();
	return n;
}
function N(e, t) {
	let [n, r] = _.useState();
	return _.useEffect(() => {
		if (t === 0) return;
		let n = new AbortController();
		return e(AbortSignal.any([n.signal, AbortSignal.timeout(15e3)])).then((e) => {
			n.signal.aborted || r(e);
		}).catch(() => {
			n.signal.aborted || r(null);
		}), () => n.abort();
	}, [t]), n;
}
function P(e) {
	return N(async (e) => (await M("market-sessions.json", e)).json(), e);
}
function F(e, t, n) {
	let r = n.at(-1);
	return O(e, t, n) ? {
		value: r,
		note: "交易日序列与日历不一致",
		alert: !0
	} : w([r], S(e, t));
}
function I({ us: e, dates: t, behind: n }) {
	let r = P(), [, i] = _.useReducer((e) => e + 1, 0);
	_.useEffect(() => {
		let e = window.setInterval(i, 3e4);
		return window.addEventListener("focus", i), () => {
			clearInterval(e), window.removeEventListener("focus", i);
		};
	}, []);
	let a = F(r, e ? "US" : "A", t);
	return !n && (r === void 0 || !a.alert) ? null : /* @__PURE__ */ (0, k.jsxs)("p", {
		className: "ds-alert",
		role: "status",
		children: [
			n ? "行业数据落后于 A 股跟踪页。" : "",
			a.alert && r !== void 0 && (e ? "美股行业（美东）" : "A 股行业") + a.note + "。",
			"仅供历史回看，请勿当作最新行情。"
		]
	});
}
function L(e, t) {
	return !e || e.split(" 至 ").at(-1) > c() ? {
		value: "待核",
		note: t,
		alert: !0
	} : {
		value: e,
		note: t
	};
}
function R({ items: e }) {
	return /* @__PURE__ */ (0, k.jsx)("dl", {
		className: "fresh-rows",
		children: e.map((e) => /* @__PURE__ */ (0, k.jsxs)("div", {
			className: e.alert ? "fresh-warning" : "",
			children: [
				/* @__PURE__ */ (0, k.jsx)("dt", { children: e.name }),
				/* @__PURE__ */ (0, k.jsx)("dd", { children: e.value }),
				/* @__PURE__ */ (0, k.jsx)("dd", { children: e.note })
			]
		}, e.name))
	});
}
function z({ d: e, sessions: t }) {
	let n = N(async (e) => {
		let t = i(), n = (await (await M("h/", e)).text()).match(/id="mobile-ciphertext"[^>]*>([^<]+)/)?.[1];
		if (!t || i() !== t || !n) throw Error();
		let r = await l(n, t);
		if (i() !== t) throw Error();
		return {
			date: r.snapshotDate,
			confirmed: T(r.holdingsConfirmedAt)
		};
	}, e.checked), r = N(async (e) => {
		let t = i(), n = await (await M("us/portfolio.enc", e)).text();
		if (!t || i() !== t) throw Error();
		let r = await l(n, t);
		if (i() !== t) throw Error();
		return {
			date: r.asOf,
			coverage: r.refreshStatus?.sections?.holdings?.state,
			ib: T(r.positionAsOf?.IBKR),
			lb: T(r.positionAsOf?.Longbridge)
		};
	}, e.checked), a = N(async () => {
		let t = i();
		if (!t) throw Error();
		let n = e.hub || await d(t);
		if (i() !== t || n.version !== e.version || e.rows.some((e) => e.study && !n.stocks.some((t) => t.symbol === e.symbol && t.rank === e.study.rank && t.industry === e.industry))) throw Error();
		return C(n.stocks.filter((e) => e.pct).map((e) => e.date));
	}, e.checked), o = (e, t) => e === void 0 ? A : e === null ? j : t, s = r?.coverage === "partial" ? "部分覆盖" : r?.coverage === "success" ? "仅含已连接账户" : "覆盖范围待核";
	return /* @__PURE__ */ (0, k.jsxs)("div", { children: [/* @__PURE__ */ (0, k.jsx)(R, { items: [
		{
			name: "A 股持仓行情",
			...o(n, w([n?.date], S(t, "A")))
		},
		{
			name: "美股持仓行情",
			...o(r, w([r?.date], S(t, "US")))
		},
		{
			name: "A 股持仓确认",
			...o(n, L(n?.confirmed || "", "仅普通账户"))
		},
		{
			name: "盈透持仓读取",
			...o(r, L(r?.ib || "", "北京时间"))
		},
		{
			name: "长桥持仓读取",
			...o(r, L(r?.lb || "", "北京时间"))
		},
		{
			name: "样本估值",
			...o(a, L(a || "", "有 PE 分位的研究样本"))
		}
	] }), /* @__PURE__ */ (0, k.jsxs)("p", { children: [
		"美股",
		s,
		"。盈透和长桥的读取日期仅对应各自记录，不代表全部账户已核实。"
	] })] });
}
function B({ d: e, outlook: a }) {
	let o = e.checked ?? (e.error ? -1 : 0), s = P(o), [l] = u("privacy"), [d, f] = _.useState(!1), p = N(async (e) => D(await (await M("industry-data.json", e)).json(), "A"), o), h = N(async (e) => D(await (await M("us/industry-data.json", e)).json(), "US"), o), g = (e, t, n) => t === void 0 || s === void 0 ? {
		name: e,
		...A
	} : t === null ? {
		name: e,
		...j
	} : t ? {
		name: e,
		...F(s, n, t)
	} : {
		name: e,
		value: "待核",
		note: "行业序列缺失或不一致",
		alert: !0
	}, v = !!i() && !l && !e.partial && !!e.version, y = (t, r) => {
		let i = e.rows.filter((e) => (v || e.study) && n(e.symbol) === r);
		return s === void 0 || !i.length && e.busy ? {
			name: t,
			...A
		} : {
			name: t,
			...w(i.map((e) => e.tradeDate), S(s, r), i.some((e) => !!e.note && e.note !== "休市"))
		};
	}, b = [
		y("A 股跟踪", "A"),
		y("港股跟踪", "HK"),
		g("A 股行业", p, "A"),
		g("美股行业", h, "US")
	], x = b.filter((e) => e.alert), C = [{
		name: "研究观点",
		...a ? {
			value: a.date,
			note: r(a.validThrough, c()),
			alert: !!a.validThrough && a.validThrough < c()
		} : a === null ? j : A
	}, {
		name: "研究排名",
		...a === void 0 ? A : L(a?.rankingDate || "", "榜单日期")
	}], T = x.length ? x.map((e) => e.name).join("、") + "待核" : b.some((e) => e.value === A.value) ? "正在核对收盘日期" : "跟踪与行业均为最近收盘日";
	return /* @__PURE__ */ (0, k.jsxs)("details", {
		className: "fresh-panel",
		onToggle: (e) => f(e.currentTarget.open),
		children: [/* @__PURE__ */ (0, k.jsxs)("summary", { children: [
			/* @__PURE__ */ (0, k.jsx)(m, {
				size: 16,
				"aria-hidden": "true"
			}),
			/* @__PURE__ */ (0, k.jsx)("strong", { children: "数据日期" }),
			/* @__PURE__ */ (0, k.jsx)("span", {
				className: x.length ? "fresh-warning" : "",
				children: T
			}),
			/* @__PURE__ */ (0, k.jsx)(t, {
				size: 15,
				"aria-hidden": "true"
			})
		] }), d && /* @__PURE__ */ (0, k.jsxs)("div", {
			className: "fresh-contents",
			children: [/* @__PURE__ */ (0, k.jsx)("p", { children: "按各市场最近一次收盘核对。美股按美东交易日。" }), /* @__PURE__ */ (0, k.jsxs)("div", {
				className: "fresh-grid",
				children: [/* @__PURE__ */ (0, k.jsx)(R, { items: [...b, ...C] }), i() ? v ? /* @__PURE__ */ (0, k.jsx)(z, {
					d: e,
					sessions: s
				}) : /* @__PURE__ */ (0, k.jsx)("p", { children: l ? "隐私模式已隐藏持仓和样本估值。" : e.busy ? "正在核对持仓资料。" : "持仓与估值版本待核，请重新检查更新。" }) : null]
			})]
		})]
	});
}
export { g as a, D as i, I as n, C as r, B as t };
