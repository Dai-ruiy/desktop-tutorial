import { n as e } from "./rolldown-runtime-CYdcPHCu.js";
import { A as t, D as n, E as r, I as i, L as a, M as o, N as s, O as c, P as l, R as u, S as d, T as f, _ as p, a as m, b as h, c as ee, d as g, f as _, g as v, h as y, j as b, k as x, l as S, m as C, o as w, r as T, s as E, t as D, u as O, v as te, x as k, y as A } from "./jsx-runtime-BInieH1z.js";
import { i as j, n as ne, r as M, t as re } from "./lock-keyhole--sWe4oib.js";
import { t as N } from "./createLucideIcon-SZDkpmG6.js";
import { i as P } from "./access-ClxWX1Un.js";
import { t as ie } from "./clock-3-DqBAUreV.js";
// src/organize.tsx
var F = /* @__PURE__ */ e(u()), I = D(), L = () => ({
	star: [],
	pin: [],
	hide: [],
	compare: []
}), R = "observation.private.list.v1", z = L(), B = !1, V = !1, H = 0, U = /* @__PURE__ */ new Set();
function W(e) {
	z = e, U.forEach((e) => e());
}
function ae(e) {
	return U.add(e), () => {
		U.delete(e);
	};
}
var G = {
	star: "收藏",
	pin: "置顶",
	hide: "隐藏",
	compare: "加入对比"
};
async function K() {
	let e = ++H, t = c();
	try {
		let n = localStorage.getItem(R), r = n && t ? await E(n, t) : L();
		if (e !== H || c() !== t) return;
		let i = L();
		for (let e of Object.keys(i)) Array.isArray(r[e]) && (i[e] = r[e].filter((e) => typeof e == "string" && /^\d{5,6}\.(SH|SZ|HK)$/.test(e)).slice(0, e === "compare" ? 4 : 150));
		B = !0, V = !1, W(i);
	} catch {
		e === H && (B = !0, V = !0, W(L()));
	}
}
c() && K(), addEventListener("storage", (e) => {
	e.key === R && c() && K();
}), addEventListener("pageshow", (e) => {
	e.persisted && c() && K();
});
async function q(e) {
	let t = ++H, n = c();
	if (n && B) {
		W(e);
		try {
			let r = await se(n, e);
			if (t !== H || c() !== n) return;
			localStorage.setItem(R, r), V && (V = !1, W({ ...e }));
		} catch {
			t === H && (V = !0, W({ ...e }));
		}
	}
}
function oe() {
	return F.useSyncExternalStore(ae, () => z);
}
function J(e, t) {
	let n = { ...z }, r = z[t];
	t === "compare" && !r.includes(e) && r.length >= 4 || (n[t] = r.includes(e) ? r.filter((t) => t !== e) : r.concat(e), t === "pin" && (n.hide = n.hide.filter((t) => t !== e)), t === "hide" && (n.pin = n.pin.filter((t) => t !== e)), q(n));
}
function Y({ code: e, tracked: t, held: n, canCompare: r }) {
	let i = oe();
	if (!c()) return null;
	let a = t ? n ? ["star", "pin"] : [
		"star",
		"pin",
		"hide"
	] : [];
	return r && a.push("compare"), a.length ? /* @__PURE__ */ (0, I.jsxs)("div", {
		className: "organize",
		children: [/* @__PURE__ */ (0, I.jsxs)("div", {
			className: "choices",
			children: [a.map((t) => {
				let n = i[t].includes(e), r = t === "compare" && !n && i.compare.length >= 4;
				return /* @__PURE__ */ (0, I.jsx)("button", {
					type: "button",
					"data-group": t,
					"aria-pressed": n,
					disabled: !B || r,
					onClick: () => J(e, t),
					children: r ? "对比已满" : n ? t === "hide" ? "恢复显示" : t === "compare" ? "移出对比" : "取消" + G[t] : G[t]
				}, t);
			}), r && i.compare.length >= 2 && /* @__PURE__ */ (0, I.jsxs)("button", {
				className: "compare-go",
				onClick: () => window.dispatchEvent(new Event("desk-compare")),
				children: ["查看对比 · ", i.compare.length]
			})]
		}), V ? /* @__PURE__ */ (0, I.jsx)("small", { children: "浏览器无法保存，本页临时生效。" }) : t && !n ? /* @__PURE__ */ (0, I.jsx)("small", { children: "隐藏仅影响默认列表，提醒照常保留。" }) : null]
	}) : null;
}
async function se(e, t) {
	let n = crypto.getRandomValues(/* @__PURE__ */ new Uint8Array(12)), r = Uint8Array.from(atob(e.replace(/-/g, "+").replace(/_/g, "/")), (e) => e.charCodeAt(0)), i = await crypto.subtle.importKey("raw", r, "AES-GCM", !1, ["encrypt"]), a = await crypto.subtle.encrypt({
		name: "AES-GCM",
		iv: n
	}, i, new TextEncoder().encode(JSON.stringify(t)));
	return btoa(String.fromCharCode(...n, ...new Uint8Array(a)));
}
var ce = "observation.private.editions.v1";
function le(e) {
	let [t, n] = F.useState();
	return F.useEffect(() => {
		let t = c();
		if (!t || !e) return;
		let r = !0;
		return (async () => {
			let i = {
				date: e.stamp,
				items: Object.fromEntries(e.stocks.map((e) => [e.symbol, {
					industry: e.industry,
					rank: e.rank,
					news: e.newsURL || ""
				}]))
			}, a = localStorage.getItem(ce), o = a ? await E(a, t) : void 0;
			if (!r || t !== c() || !i.date || o && o.last.date > i.date) return;
			let s = o?.last.date === i.date ? o.prior : o?.last;
			if (n(s), o && JSON.stringify(o.last) === JSON.stringify(i)) return;
			let l = await se(t, {
				last: i,
				prior: s
			});
			r && t === c() && a === localStorage.getItem(ce) && localStorage.setItem(ce, l);
		})().catch(() => {
			r && n(void 0);
		}), () => {
			r = !1;
		};
	}, [e]), t;
}
// src/agenda.ts
var ue = "https://www.federalreserve.gov/newsevents/pressreleases/monetary20261112a.htm", de = [
	"01-26",
	"03-16",
	"04-27",
	"06-08",
	"07-27",
	"09-14",
	"10-26",
	"11-16"
].map((e) => ({
	start: "2027-" + e,
	end: "2027-" + e.slice(0, 3) + String(Number(e.slice(-2)) + 1).padStart(2, "0"),
	kind: "会议",
	title: e === "10-26" ? "美联储策略讨论会" : "美联储议息会议",
	source: ue,
	note: e === "10-26" ? "美国当地暂定日期 · 货币政策策略讨论，不按常规会议预期利率决议。" : "美国当地暂定日期 · 跟进利率预期变化。"
}));
function fe(e) {
	return /^\d{4}-\d\d-\d\d$/.test(e) && Number.isFinite(Date.parse(e)) && new Date(e).toISOString().slice(0, 10) === e;
}
function pe(e) {
	try {
		let t = new URL(e);
		return t.protocol === "https:" && !t.username && !t.password;
	} catch {
		return !1;
	}
}
function me(e, t, n) {
	let r = /* @__PURE__ */ new Set();
	return [...Array.isArray(e) ? e : [], ...de].filter((e) => {
		if (!e || !["财报", "会议"].includes(e.kind) || !pe(e.source) || !fe(e.start) || typeof e.title != "string" || !e.title.trim() || typeof e.note != "string" || e.end != null && (!fe(e.end) || e.end < e.start) || (e.end || e.start) < t || e.symbol && !n.has(e.symbol) || e.kind === "财报" && !e.symbol) return !1;
		let i = JSON.stringify([
			e.symbol,
			e.kind,
			e.title,
			e.start
		]);
		return !r.has(i) && (r.add(i), !0);
	});
}
// src/today.tsx
var he = [
	"优先核风险",
	"复核持仓",
	"接近或进入首笔区间",
	"研究与数据复核",
	"暂时观察"
];
function ge(e, t) {
	let n = he.map(() => []), i = /* @__PURE__ */ new Map();
	if (!t) for (let t of e.recent || []) i.has(t.symbol) || i.set(t.symbol, t);
	for (let a of e.rows) {
		let s = a.study, c = a.plan, l = a.previous, u = i.get(a.symbol);
		if (c && t) continue;
		let d = (e, t, r, i = _(a.symbol)) => n[e].push({
			name: a.name,
			code: a.symbol,
			title: t,
			reason: r,
			url: i
		});
		if (c) {
			if (f(a) || !m(a) || a.note) {
				d(0, "先核对原仓", a.note || (m(a) ? "原计划已到期或暂停，等新版计划。" : "收盘未更新，先核对行情。"));
				continue;
			}
			d(1, c.validOn.slice(5) + " · " + c.priority, c.trigger);
		} else s ? e.partial ? d(3, "持仓信息待核", "先重试持仓读取，再判断是否属于首笔候选。") : r(a) || !o(a) ? d(3, "暂不判断价格", r(a) ? "区间到期或暂停，先核对经营变化。" : "等待有效收盘数据。") : s.eligible && a.close < (s.entryLow || s.low) ? d(0, "收盘低于下沿", s.check) : l?.low && l.high && l.tradeDate <= a.tradeDate && (l.low !== s.low || l.high !== s.high || l.entryLow !== s.entryLow || l.entryHigh !== s.entryHigh) ? d(3, "区间有调整", "前次观察 " + l.low + "–" + l.high + "，本次 " + s.watch + "。核对调整依据。") : s.eligible && s.entryHigh && g(a) && (g(a, !0) || (a.close - s.entryHigh) / a.close <= .05 || a.close - s.entryHigh <= s.atr) ? d(2, h(a), s.check) : u ? d(3, u.time + " · 近期复核", u.title, p + "?view=review&event=" + encodeURIComponent(u.id)) : s.eligible ? d(4, g(a) ? "仅到观察位" : S(a, !1) <= .0300001 ? "接近观察位" : "等待回落", h(a) + "。" + s.check) : d(4, s.permission + " · 仅研究", s.alternative ? "主板候补 " + s.alternative : s.check) : d(3, "数据待核", "缺少研究记录。");
	}
	return n;
}
function _e({ d: e, privateView: t }) {
	let n = ge(e, t);
	return /* @__PURE__ */ (0, I.jsxs)("div", {
		className: "agenda-block queue",
		children: [/* @__PURE__ */ (0, I.jsxs)("p", { children: [c() ? t ? "持仓计划已隐藏。" : "" : "未解锁，暂未排除已持有的股票。", "按已核实的收盘快照分组。接近首笔指进入观察区间后，距首笔上沿不超过 5% 或一倍 ATR。仍需核对经营、止跌和预算。"] }), n.map((e, t) => !!e.length && /* @__PURE__ */ (0, I.jsxs)("details", {
			open: t === 0 || t === 1 && n[0].length === 0,
			children: [
				/* @__PURE__ */ (0, I.jsxs)("summary", { children: [
					/* @__PURE__ */ (0, I.jsx)("i", { className: "priority-" + t }),
					he[t],
					/* @__PURE__ */ (0, I.jsx)("b", { children: e.length })
				] }),
				t === 1 && /* @__PURE__ */ (0, I.jsx)("p", { children: "按计划日期复核减仓、回补和做 T。可卖数量和同账户减仓记录需单独确认，盘中信号看提醒。" }),
				e.map((e) => /* @__PURE__ */ (0, I.jsxs)("a", {
					href: e.url,
					children: [
						/* @__PURE__ */ (0, I.jsxs)("span", { children: [/* @__PURE__ */ (0, I.jsx)("b", { children: e.name }), /* @__PURE__ */ (0, I.jsx)("small", { children: e.code })] }),
						/* @__PURE__ */ (0, I.jsxs)("span", { children: [/* @__PURE__ */ (0, I.jsx)("b", { children: e.title }), /* @__PURE__ */ (0, I.jsx)("small", { children: e.reason })] }),
						/* @__PURE__ */ (0, I.jsx)("span", { children: "›" })
					]
				}, e.code))
			]
		}, t))]
	});
}
function ve({ d: e, privateView: t }) {
	let [n, i] = F.useState("全部"), o = w(), s = [], l = new Set(e.rows.map((e) => e.symbol)), u = me(e.hub?.agenda || [], o, l);
	for (let e of u) s.push({
		date: e.start,
		label: (e.symbol ? e.symbol + " · " : "") + e.title + (e.end ? " · 至 " + e.end.slice(5) : ""),
		note: e.note,
		href: e.source,
		category: e.kind
	});
	for (let n of e.rows) {
		let e = n.study, i = n.plan;
		i && !t && !f(n) && i.validOn >= o && s.push({
			date: i.validOn,
			label: n.name + " · " + n.symbol,
			note: i.priority + "。先核实仓位、成交和计划状态。",
			href: _(n.symbol),
			category: "持仓计划"
		}), e && !r(n) && e.validThrough >= o && s.push({
			date: e.validThrough,
			label: n.name + " · " + n.symbol,
			note: (a(n.symbol) === "HK" ? "港股" : "A 股") + "收盘到期 · " + e.check,
			href: _(n.symbol),
			category: "区间复核"
		});
	}
	let d = s.filter((e) => n === "全部" || n === e.category).sort((e, t) => e.date.localeCompare(t.date));
	return /* @__PURE__ */ (0, I.jsxs)("div", {
		className: "agenda-block calendar",
		children: [
			/* @__PURE__ */ (0, I.jsx)("div", {
				className: "choices",
				children: [
					"全部",
					"持仓计划",
					"区间复核",
					"财报",
					"会议"
				].filter((e) => e !== "持仓计划" || c() && !t).map((e) => /* @__PURE__ */ (0, I.jsx)("button", {
					"aria-pressed": e === n,
					onClick: () => i(e),
					children: e
				}, e))
			}),
			n === "财报" && !u.some((e) => e.kind === "财报") ? /* @__PURE__ */ (0, I.jsxs)("p", { children: [
				c() ? e.hub ? "当前跟踪名单没有已核实的未来财报日期。" : "研究资料未载入，财报日期待核。" : "解锁后可查看已核实的财报日程。",
				"可查",
				" ",
				/* @__PURE__ */ (0, I.jsx)("a", {
					href: "https://www.sse.com.cn/disclosure/listedinfo/periodic/",
					target: "_blank",
					rel: "noreferrer",
					children: "上交所预约披露表 ↗"
				})
			] }) : d.length ? null : /* @__PURE__ */ (0, I.jsx)("p", { children: "暂无已确认的安排。" }),
			[...new Set(d.map((e) => e.date))].map((e, t) => {
				let r = d.filter((t) => t.date === e);
				return /* @__PURE__ */ (0, I.jsxs)("details", {
					open: t === 0 && r.length <= 4,
					children: [/* @__PURE__ */ (0, I.jsxs)("summary", { children: [
						/* @__PURE__ */ (0, I.jsx)("b", { children: e }),
						[...new Set(r.map((e) => e.category))].join(" · "),
						/* @__PURE__ */ (0, I.jsxs)("small", { children: [r.length, " 项"] })
					] }), r.map((e) => /* @__PURE__ */ (0, I.jsxs)("a", {
						href: e.href,
						...e.href.startsWith("https://") && !e.href.startsWith(location.origin) ? {
							target: "_blank",
							rel: "noreferrer"
						} : {},
						children: [
							/* @__PURE__ */ (0, I.jsx)("span", { children: e.label }),
							/* @__PURE__ */ (0, I.jsx)("small", { children: e.note }),
							/* @__PURE__ */ (0, I.jsx)("span", { children: "↗" })
						]
					}, e.href + e.category + e.label))]
				}, e + n);
			})
		]
	});
}
function ye({ d: e, privateView: t }) {
	let [n, r] = F.useState(""), [i, s] = F.useState(0);
	F.useEffect(() => {
		let e = !0;
		return r(""), fetch(p, {
			method: "HEAD",
			cache: "no-store",
			signal: AbortSignal.timeout(8e3)
		}).then((t) => {
			let n = t.ok ? t.headers.get("last-modified") : "";
			e && r(n && Number.isFinite(Date.parse(n)) ? y(n) : "待核");
		}).catch(() => {
			e && r("待核");
		}), () => {
			e = !1;
		};
	}, [i]);
	let l = t ? void 0 : e.hub, u = l?.status, d = [...new Set(e.rows.map((e) => a(e.symbol) + " " + e.tradeDate))].map((e) => e.replace(/^A /, "A 股 ").replace(/^HK /, "港股 ")), f = e.rows.filter((e) => !o(e)), m = d.join(" · "), h = u?.coverage, ee = h != null && h !== e.rows.length, g = [
		[
			"收盘快照",
			m || "待核",
			f.length ? f.length + " 只行情待核或休市" : e.partial ? "仅公开研究 · 持仓未核实" : "交易日期 · 非实时",
			!!f.length || !m || e.partial
		],
		[
			"网站发布",
			n || "核对中",
			"服务器文件更新时间 · 北京时间",
			n === "待核"
		],
		...l ? [
			[
				"盘中行情检查",
				l.lastQuote ? y(l.lastQuote) : "待核",
				l.lastQuote ? "最近一笔行情记录，不代表提醒已送达" : "暂无已核实记录",
				!l.lastQuote
			],
			[
				"公告检查",
				y(l.lastCheck),
				l.checked + " 只留有记录 · 最近一次",
				!l.lastCheck
			],
			[
				"Notion 同步",
				u?.checked || "待核",
				ee ? "上次核对数量和本期不符" : "上次三端回读 · " + (h ?? "—") + " 只",
				ee || !u?.checked || !h
			],
			[
				"私人备份",
				u?.backup || "待核",
				(u?.backupVerified ? "该版恢复已验证" : "恢复待核") + " · " + (u?.backupFiles ?? "—") + " 个文件",
				!u?.backupVerified
			]
		] : []
	];
	return /* @__PURE__ */ (0, I.jsxs)("div", {
		className: "agenda-block operations",
		children: [
			/* @__PURE__ */ (0, I.jsx)("div", {
				className: "op-grid",
				children: g.map(([e, t, n, r]) => /* @__PURE__ */ (0, I.jsxs)("div", {
					className: r ? "op-check" : "",
					children: [
						/* @__PURE__ */ (0, I.jsx)("small", { children: e }),
						/* @__PURE__ */ (0, I.jsx)("b", { children: t }),
						/* @__PURE__ */ (0, I.jsx)("small", { children: n })
					]
				}, String(e)))
			}),
			/* @__PURE__ */ (0, I.jsx)("p", { children: l ? "显示上次上传的记录。同步与备份时间不代表当前任务已经运行。" : e.busy ? "核对中…" : t ? "私人运行记录已隐藏。" : c() ? "私人记录未能读取，请重试。" : "解锁可查看同步、提醒和备份记录。" }),
			/* @__PURE__ */ (0, I.jsxs)("div", {
				className: "choices",
				children: [/* @__PURE__ */ (0, I.jsx)("button", {
					disabled: e.busy,
					onClick: () => {
						e.refresh(), s(i + 1);
					},
					children: "重新核对"
				}), l && /* @__PURE__ */ (0, I.jsx)("a", {
					href: p + "?view=review#system",
					children: "查看核对明细 ↗"
				})]
			})
		]
	});
}
function be({ tab: e, privateView: t }) {
	let n = x(!!c() && !t);
	return F.useEffect(() => {
		c() && !t && !n.hub && n.refresh();
	}, [t]), e === 1 ? /* @__PURE__ */ (0, I.jsx)(ve, {
		privateView: t,
		d: n
	}) : /* @__PURE__ */ (0, I.jsx)(ye, {
		privateView: t,
		d: n
	});
}
function xe({ d: e }) {
	let [t, n] = F.useState(-1), [i] = j("privacy"), a = i && !!c(), s = ge(e, a), l = e.rows.flatMap((e) => [!a && e.plan && !f(e) && e.plan.validOn || "", e.study && !r(e) && e.study.validThrough || ""]).filter((e) => e >= w()).sort()[0], u = e.rows.filter((e) => !(a && e.plan) && (!o(e) || e.study && r(e) || e.plan && f(e))).length, d = [
		["今日清单", s[0].length ? s[0].length + " 项风险待核" : s[1].length ? s[1].length + " 份持仓计划" : s[2].length ? s[2].length + " 只临近首笔" : "查看分组"],
		["机会日历", l ? "最近 " + l.slice(5) : "查看安排"],
		["运行状态", e.partial ? "持仓待核" : u ? u + " 只待核" : "核对记录"]
	];
	return /* @__PURE__ */ (0, I.jsxs)("section", {
		className: "daily ds-panel",
		children: [/* @__PURE__ */ (0, I.jsx)("div", {
			className: "daily-nav",
			children: d.map(([e, r], i) => /* @__PURE__ */ (0, I.jsxs)("button", {
				"aria-expanded": i === t,
				onClick: () => n(i === t ? -1 : i),
				children: [
					/* @__PURE__ */ (0, I.jsx)("b", { children: e }),
					/* @__PURE__ */ (0, I.jsx)("small", { children: r }),
					/* @__PURE__ */ (0, I.jsx)("span", {
						"aria-hidden": "true",
						children: "⌄"
					})
				]
			}, i))
		}), t === 0 ? /* @__PURE__ */ (0, I.jsx)(_e, {
			d: e,
			privateView: a
		}) : t > 0 ? /* @__PURE__ */ (0, I.jsx)(be, {
			tab: t,
			privateView: a
		}) : null]
	});
}
// node_modules/lucide-react/dist/esm/icons/activity.mjs
var Se = {
	name: "activity",
	size: 24,
	node: [["path", {
		d: "M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2",
		key: "169zse"
	}]]
};
Se.node;
var Ce = N(Se), we = {
	name: "arrow-right",
	size: 24,
	node: [["path", {
		d: "M5 12h14",
		key: "1ays0h"
	}], ["path", {
		d: "m12 5 7 7-7 7",
		key: "xquz4c"
	}]]
};
we.node;
var Te = N(we), Ee = {
	name: "chevron-right",
	size: 24,
	node: [["path", {
		d: "m9 18 6-6-6-6",
		key: "mthhwq"
	}]]
};
Ee.node;
var De = N(Ee), Oe = {
	name: "file-text",
	size: 24,
	node: [
		["path", {
			d: "M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z",
			key: "1oefj6"
		}],
		["path", {
			d: "M14 2v5a1 1 0 0 0 1 1h5",
			key: "wfsgrz"
		}],
		["path", {
			d: "M10 9H8",
			key: "b1mrlr"
		}],
		["path", {
			d: "M16 13H8",
			key: "t4e002"
		}],
		["path", {
			d: "M16 17H8",
			key: "z1uh3a"
		}]
	]
};
Oe.node;
var ke = N(Oe), Ae = {
	name: "refresh-cw",
	size: 24,
	node: [
		["path", {
			d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8",
			key: "v9h5vc"
		}],
		["path", {
			d: "M21 3v5h-5",
			key: "1q7to0"
		}],
		["path", {
			d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16",
			key: "3uifl3"
		}],
		["path", {
			d: "M8 16H3v5",
			key: "1cv678"
		}]
	]
};
Ae.node;
var je = N(Ae), Me = {
	name: "table-2",
	size: 24,
	node: [
		["path", {
			d: "M3 9h18",
			key: "1pudct"
		}],
		["path", {
			d: "M9 3v18",
			key: "fh3hqa"
		}],
		["rect", {
			x: "3",
			y: "3",
			width: "18",
			height: "18",
			rx: "2",
			key: "h1oib"
		}]
	]
};
Me.node;
var Ne = N(Me), Pe = {
	name: "x",
	size: 24,
	node: [["path", {
		d: "M18 6 6 18",
		key: "1bl5f8"
	}], ["path", {
		d: "m6 6 12 12",
		key: "d8bk6v"
	}]]
};
Pe.node;
var Fe = N(Pe);
// src/visual.tsx
function Ie(e, t) {
	return [
		"M185 " + (166 + t * 100) + " Q305 " + (126 + t * 80) + " 395 " + (137 + t * 69) + " C510 " + (147 + t * 30) + " 560 " + (47 + t * 150) + " 636 " + (86 + t * 145) + " C714 " + (127 + t * 70) + " 760 " + (32 + t * 123) + " 840 " + (54 + t * 90),
		"M100 " + (202 + t * 85) + " C306 " + (215 + t * 72) + " 365 " + (57 + t * 177) + " 495 " + (118 + t * 131) + " S680 " + (107 + t * 89) + " 815 " + (67 + t * 96),
		"M165 " + (209 + t * 63) + " C298 " + (208 + t * 33) + " 322 " + (143 + t * 42) + " 422 " + (175 + t * 98) + " C534 " + (209 + t * 96) + " 566 " + (100 + t * 115) + " 680 " + (122 + t * 148) + " Q760 " + (134 + t * 106) + " 848 " + (60 + t * 139)
	][e].replace(/\d+\.\d+/g, (e) => (+e).toFixed(1));
}
var Le = F.memo(function() {
	return /* @__PURE__ */ (0, I.jsxs)("svg", {
		className: "land",
		viewBox: "0 0 780 229",
		preserveAspectRatio: "none",
		"aria-hidden": "true",
		children: [
			/* @__PURE__ */ (0, I.jsxs)("defs", { children: [
				/* @__PURE__ */ (0, I.jsxs)("linearGradient", {
					id: "ridge-ink",
					children: [
						/* @__PURE__ */ (0, I.jsx)("stop", {
							offset: ".23",
							stopColor: "#53cdae",
							stopOpacity: "0"
						}),
						/* @__PURE__ */ (0, I.jsx)("stop", {
							offset: ".62",
							stopColor: "#6ae7be",
							stopOpacity: ".65"
						}),
						/* @__PURE__ */ (0, I.jsx)("stop", {
							offset: "1",
							stopColor: "#caffa1",
							stopOpacity: ".92"
						})
					]
				}),
				/* @__PURE__ */ (0, I.jsxs)("radialGradient", {
					id: "mist",
					children: [/* @__PURE__ */ (0, I.jsx)("stop", {
						stopColor: "#b5f6af",
						stopOpacity: ".33"
					}), /* @__PURE__ */ (0, I.jsx)("stop", {
						offset: "1",
						stopColor: "#30deaa",
						stopOpacity: "0"
					})]
				}),
				/* @__PURE__ */ (0, I.jsxs)("linearGradient", {
					id: "haze",
					children: [
						/* @__PURE__ */ (0, I.jsx)("stop", { stopColor: "#073830" }),
						/* @__PURE__ */ (0, I.jsx)("stop", {
							offset: ".27",
							stopColor: "#073830"
						}),
						/* @__PURE__ */ (0, I.jsx)("stop", {
							offset: ".58",
							stopColor: "#073830",
							stopOpacity: "0"
						})
					]
				})
			] }),
			/* @__PURE__ */ (0, I.jsx)("ellipse", {
				fill: "url(#mist)",
				cx: "669",
				cy: "100",
				rx: "175",
				ry: "146"
			}),
			/* @__PURE__ */ (0, I.jsx)("circle", {
				cx: "649",
				cy: "79",
				r: "36",
				fill: "#cff4ba",
				opacity: ".92"
			}),
			/* @__PURE__ */ (0, I.jsx)("circle", {
				cx: "649",
				cy: "79",
				r: "52",
				fill: "none",
				stroke: "#cbf7cf",
				opacity: ".17"
			}),
			/* @__PURE__ */ (0, I.jsx)("circle", {
				cx: "649",
				cy: "79",
				r: "73",
				fill: "none",
				stroke: "#cbf7cf",
				opacity: ".12"
			}),
			[
				30,
				39,
				45
			].map((e, t) => /* @__PURE__ */ (0, I.jsxs)("g", { children: [/* @__PURE__ */ (0, I.jsx)("path", {
				d: Ie(t, 0) + "V340H60Z",
				fill: [
					"#19634f",
					"#115740",
					"#0a443a"
				][t]
			}), Array.from({ length: e }, (n, r) => /* @__PURE__ */ (0, I.jsx)("path", {
				d: Ie(t, r / (e - 1)),
				fill: "none",
				stroke: "url(#ridge-ink)",
				strokeWidth: r ? .85 : 1.2,
				opacity: [
					.58,
					.72,
					.86
				][t] * (1 - r / (e - 1) * .65)
			}, r))] }, t)),
			/* @__PURE__ */ (0, I.jsx)("rect", {
				width: "780",
				height: "229",
				fill: "url(#haze)"
			})
		]
	});
});
function Re({ title: e, note: t, link: n, retry: r, emphasis: i, action: a }) {
	return /* @__PURE__ */ (0, I.jsxs)("div", {
		className: "feature",
		children: [
			/* @__PURE__ */ (0, I.jsx)(Le, {}),
			/* @__PURE__ */ (0, I.jsxs)("span", {
				className: "lead-caption",
				children: [/* @__PURE__ */ (0, I.jsx)(Ce, { size: 17 }), "收盘摘要"]
			}),
			/* @__PURE__ */ (0, I.jsx)("h2", { children: e }),
			/* @__PURE__ */ (0, I.jsx)("p", { children: t }),
			/* @__PURE__ */ (0, I.jsx)("span", {
				className: "lead-next",
				children: i
			}),
			n ? /* @__PURE__ */ (0, I.jsxs)("a", {
				href: n,
				children: [a, /* @__PURE__ */ (0, I.jsx)(Te, { size: 15 })]
			}) : /* @__PURE__ */ (0, I.jsx)("button", {
				onClick: r,
				children: a
			})
		]
	});
}
function ze({ counts: e, total: t, known: n }) {
	let r = e.reduce((e, t) => e + t, 0);
	return /* @__PURE__ */ (0, I.jsxs)("section", {
		className: "ds-panel summary-pool",
		children: [
			/* @__PURE__ */ (0, I.jsxs)("div", {
				className: "ds-title",
				children: [/* @__PURE__ */ (0, I.jsx)("h2", { children: "主板观察池" }), /* @__PURE__ */ (0, I.jsx)("small", { children: n ? "不含已持有" : "持仓重合待核" })]
			}),
			/* @__PURE__ */ (0, I.jsxs)("div", {
				className: "pool-total",
				children: [
					/* @__PURE__ */ (0, I.jsx)("b", { children: r || "—" }),
					" 只可核实 ",
					r < t && /* @__PURE__ */ (0, I.jsxs)("small", { children: [
						" · ",
						t - r,
						" 只待核"
					] })
				]
			}),
			/* @__PURE__ */ (0, I.jsx)("div", {
				className: "segments",
				"aria-hidden": "true",
				children: e.map((e, t) => Array.from({ length: e }, (e, n) => /* @__PURE__ */ (0, I.jsx)("i", { className: "c" + t }, t + "-" + n)))
			}),
			/* @__PURE__ */ (0, I.jsx)("div", {
				className: "pool-keys",
				children: [
					"首笔区间",
					"仅观察",
					"接近观察",
					"其他"
				].map((t, n) => /* @__PURE__ */ (0, I.jsxs)("span", { children: [
					/* @__PURE__ */ (0, I.jsx)("i", { className: "c" + n }),
					t,
					/* @__PURE__ */ (0, I.jsx)("b", { children: r ? e[n] : "—" })
				] }, t))
			})
		]
	});
}
function X({ value: e }) {
	return e ? /* @__PURE__ */ (0, I.jsx)("span", {
		className: "style-flag",
		"data-style": e,
		children: e
	}) : null;
}
function Be({ r: e, expanded: t = !1 }) {
	let n = e.study;
	if (!n || !o(e) || r(e)) return null;
	let i = n.entryLow, a = n.entryHigh, s = Math.min(n.low, i ?? n.low, e.close), c = Math.max(n.high, a ?? n.high, e.close), l = a || n.high, u = Math.min(l * .785, s), d = Math.max(l * 1.125, c);
	if (d <= u) return null;
	let f = (e) => 4 + 92 * (e - u) / (d - u), p = (e, t) => ({
		left: f(e) + "%",
		width: f(t) - f(e) + "%"
	}), m = "观察 " + n.watch + "　" + (i != null && a != null ? "首笔 " + n.entry + "　" : "") + "收盘 " + e.close + " " + e.currency;
	return /* @__PURE__ */ (0, I.jsxs)(I.Fragment, { children: [/* @__PURE__ */ (0, I.jsxs)("span", {
		className: "price-scale",
		title: m,
		role: "img",
		"aria-label": m,
		children: [
			/* @__PURE__ */ (0, I.jsx)("i", { style: p(n.low, n.high) }),
			i != null && a != null && /* @__PURE__ */ (0, I.jsx)("i", {
				className: "entry",
				style: p(i, a)
			}),
			/* @__PURE__ */ (0, I.jsx)("b", { style: { left: f(e.close) + "%" } })
		]
	}), t && /* @__PURE__ */ (0, I.jsxs)("span", {
		className: "scale-values",
		children: [
			/* @__PURE__ */ (0, I.jsxs)("span", { children: ["观察 ", n.watch] }),
			i != null && a != null && /* @__PURE__ */ (0, I.jsxs)("span", { children: ["首笔 ", n.entry] }),
			/* @__PURE__ */ (0, I.jsxs)("span", { children: ["收盘 ", e.close] })
		]
	})] });
}
function Ve() {
	return /* @__PURE__ */ (0, I.jsxs)("div", {
		className: "scale-key",
		children: [
			/* @__PURE__ */ (0, I.jsx)("span", { children: "观察区间" }),
			/* @__PURE__ */ (0, I.jsx)("span", { children: "首笔区间" }),
			/* @__PURE__ */ (0, I.jsx)("span", { children: "收盘价" }),
			/* @__PURE__ */ (0, I.jsx)("small", { children: "回落幅度按收盘价计算" })
		]
	});
}
function He({ rows: e, incomplete: t, known: n, risk: r }) {
	return /* @__PURE__ */ (0, I.jsxs)("section", {
		className: "ds-panel proximity",
		children: [/* @__PURE__ */ (0, I.jsxs)("div", {
			className: "ds-title",
			children: [/* @__PURE__ */ (0, I.jsxs)("h2", { children: [
				r ? "优先核对下沿风险" : "距首笔最近",
				" ",
				/* @__PURE__ */ (0, I.jsx)("small", { children: n ? "主板 · 不含已持有" : "主板 · 持仓重合待核" })
			] }), /* @__PURE__ */ (0, I.jsxs)("a", {
				href: p + "?scope=all",
				children: ["全部跟踪 ", /* @__PURE__ */ (0, I.jsx)(Te, { size: 15 })]
			})]
		}), e.length ? /* @__PURE__ */ (0, I.jsxs)(I.Fragment, { children: [
			/* @__PURE__ */ (0, I.jsxs)("div", {
				className: "range-row range-columns",
				children: [
					/* @__PURE__ */ (0, I.jsx)("span", { children: "股票 / 行业" }),
					/* @__PURE__ */ (0, I.jsx)("span", { children: "收盘价" }),
					/* @__PURE__ */ (0, I.jsx)("span", { children: "区间位置" }),
					/* @__PURE__ */ (0, I.jsx)("span", { children: "距首笔" })
				]
			}),
			e.map((e) => /* @__PURE__ */ (0, I.jsxs)("a", {
				className: "ds-mini range-row",
				href: _(e.symbol),
				children: [
					/* @__PURE__ */ (0, I.jsxs)("span", { children: [/* @__PURE__ */ (0, I.jsx)("b", { children: e.name }), /* @__PURE__ */ (0, I.jsxs)("small", { children: [
						e.industry,
						" · ",
						e.symbol
					] })] }),
					/* @__PURE__ */ (0, I.jsxs)("b", { children: ["¥", e.close] }),
					/* @__PURE__ */ (0, I.jsx)(Be, { r: e }),
					/* @__PURE__ */ (0, I.jsx)("b", {
						className: h(e).startsWith("还需") ? "" : "review-needed",
						children: h(e)
					}),
					/* @__PURE__ */ (0, I.jsx)(De, { size: 15 })
				]
			}, e.symbol)),
			/* @__PURE__ */ (0, I.jsx)(Ve, {})
		] }) : /* @__PURE__ */ (0, I.jsx)("p", { children: t ? "完整判断需等待数据复核。" : "暂无接近观察区间的主板股。" })]
	});
}
function Ue({ name: e, symbol: t, children: n, summary: r, single: i, inline: a, stock: o }) {
	let s = F.useRef(null), c = F.useRef(null), l = () => {
		c.current && (c.current.open = !1);
	}, u = () => {
		let e = s.current;
		e && c.current && (c.current.open && !e.open ? e.showModal() : !c.current.open && e.open && e.close());
	};
	return F.useLayoutEffect(() => {
		u();
	}, [i]), /* @__PURE__ */ (0, I.jsxs)("details", {
		ref: c,
		"data-stock": o,
		open: i || void 0,
		onToggle: (e) => {
			e.target === e.currentTarget && u();
		},
		onClick: (e) => {
			s.current && e.target.closest("summary") === e.currentTarget.firstElementChild && (e.preventDefault(), e.currentTarget.open = !0, u());
		},
		children: [r, i || a ? /* @__PURE__ */ (0, I.jsx)("section", {
			className: "one-stock",
			children: n
		}) : /* @__PURE__ */ (0, I.jsx)("dialog", {
			ref: s,
			className: "stock-sheet",
			"aria-label": e + "详情",
			onClose: l,
			onClick: (e) => {
				e.target === s.current && s.current.close();
			},
			children: /* @__PURE__ */ (0, I.jsxs)("div", { children: [/* @__PURE__ */ (0, I.jsxs)("div", {
				className: "sheet-top",
				children: [/* @__PURE__ */ (0, I.jsxs)("h2", { children: [
					e,
					" ",
					/* @__PURE__ */ (0, I.jsx)("small", { children: t })
				] }), /* @__PURE__ */ (0, I.jsx)("button", {
					"aria-label": "关闭详情",
					onClick: () => s.current?.close(),
					children: /* @__PURE__ */ (0, I.jsx)(Fe, { size: 19 })
				})]
			}), n] })
		})]
	});
}
// src/compare.tsx
function We(e, t) {
	return /* @__PURE__ */ (0, I.jsx)("div", {
		className: "compare-scroll",
		tabIndex: 0,
		children: /* @__PURE__ */ (0, I.jsxs)("table", {
			style: { minWidth: "calc(var(--label-w) + " + e.length + " * var(--company-w))" },
			children: [/* @__PURE__ */ (0, I.jsx)("thead", { children: /* @__PURE__ */ (0, I.jsxs)("tr", { children: [/* @__PURE__ */ (0, I.jsx)("th", { children: "对比项" }), e.map(({ f: e }) => /* @__PURE__ */ (0, I.jsxs)("th", {
				scope: "col",
				children: [
					/* @__PURE__ */ (0, I.jsx)("button", {
						"aria-label": "移除" + e.name,
						onClick: () => J(e.symbol, "compare"),
						children: "×"
					}),
					e.name,
					/* @__PURE__ */ (0, I.jsx)("small", { children: e.symbol })
				]
			}, e.symbol))] }) }), /* @__PURE__ */ (0, I.jsx)("tbody", { children: [
				["行业内排名", (e) => /* @__PURE__ */ (0, I.jsxs)(I.Fragment, { children: [
					e.industry,
					" · 第 ",
					e.rank,
					" 名",
					/* @__PURE__ */ (0, I.jsxs)("small", { children: [
						"独立 ",
						e.ind,
						" / 企鹅 ",
						e.pen,
						" / 弛策 ",
						e.star ?? "—"
					] })
				] })],
				["权限与风格", (e) => /* @__PURE__ */ (0, I.jsxs)(I.Fragment, { children: [
					e.permission,
					/* @__PURE__ */ (0, I.jsx)("small", { children: /* @__PURE__ */ (0, I.jsx)(X, { value: e.style }) }),
					!!e.alt && e.permission !== "主板" && /* @__PURE__ */ (0, I.jsxs)("small", { children: ["主板候补 ", e.alt] })
				] })],
				["收盘快照", (e, t) => t && o(t) ? /* @__PURE__ */ (0, I.jsxs)(I.Fragment, { children: [
					t.close,
					" ",
					t.currency,
					/* @__PURE__ */ (0, I.jsx)("small", { children: t.tradeDate })
				] }) : t ? "行情待核" : "未日常跟踪"],
				["观察 / 首笔", (e, n) => {
					if (!n?.study) return n ? "无研究区间" : "研究候选 · 未设区间";
					if (r(n) || !o(n)) return "区间待核";
					let i = n.study;
					return i.eligible ? /* @__PURE__ */ (0, I.jsxs)(I.Fragment, { children: [
						i.watch,
						" / ",
						i.entry,
						/* @__PURE__ */ (0, I.jsx)("small", { children: n.plan ? t ? "仅看模型" : "已有持仓 · 看原仓计划" : h(n) }),
						/* @__PURE__ */ (0, I.jsxs)("small", { children: ["有效至 ", i.validThrough] })
					] }) : /* @__PURE__ */ (0, I.jsxs)(I.Fragment, { children: [
						"仅研究 · ",
						i.watch,
						/* @__PURE__ */ (0, I.jsxs)("small", { children: ["有效至 ", i.validThrough] })
					] });
				}],
				["估值基准", (e) => /* @__PURE__ */ (0, I.jsxs)(I.Fragment, { children: [
					e.price,
					" ",
					e.currency,
					/* @__PURE__ */ (0, I.jsx)("small", { children: e.date })
				] })],
				["滚动 PE / PB", (e) => (e.pe || "—") + " / " + (e.pb || "—")],
				["正 PE 分位", (e) => e.pct && e.pct[1] > 0 ? e.pct[0] + "% · " + e.pct[1] + " 天" : "待核"],
				["2027 预测 PE", (e) => e.forward || "—"],
				["预期计入", (e) => e.priced || "待核"],
				["报告期", (e) => e.period],
				["营收同比", (e) => e.revenue],
				["归母同比", (e) => e.income],
				["经营现金流", (e) => e.cash !== "" && e.cash != null ? e.cash + " 亿 " + e.unit : "—"],
				["业务与订单", (e) => e.evidence || e.thesis],
				["估值与风险", (e) => e.value],
				["下一步核实", (e, t) => /* @__PURE__ */ (0, I.jsxs)(I.Fragment, { children: [e.next, t?.study?.check && e.next !== t.study.check && /* @__PURE__ */ (0, I.jsx)("small", { children: t.study.check })] })],
				["查看依据", (e, t) => /* @__PURE__ */ (0, I.jsxs)(I.Fragment, { children: [/* @__PURE__ */ (0, I.jsx)("a", {
					href: t ? _(e.symbol) : k(e.symbol),
					children: "个股详情"
				}), e.url?.startsWith("https://") && /* @__PURE__ */ (0, I.jsx)("a", {
					href: e.url,
					target: "_blank",
					rel: "noreferrer",
					children: "公司披露 ↗"
				})] })]
			].map(([t, n]) => /* @__PURE__ */ (0, I.jsxs)("tr", { children: [/* @__PURE__ */ (0, I.jsx)("th", {
				scope: "row",
				children: t
			}), e.map(({ f: e, r: t }) => /* @__PURE__ */ (0, I.jsx)("td", { children: n(e, t) || "—" }, e.symbol))] }, t)) })]
		})
	});
}
function Ge({ d: e }) {
	let t = F.useRef(null), [n, r] = F.useState(!1), [i, a] = F.useState(""), [o, s] = F.useState(!1), [c] = j("privacy"), l = oe(), u = e.hub?.stocks || [], d = l.compare.flatMap((t) => {
		let n = u.find((e) => e.symbol === t);
		return n ? [{
			f: n,
			r: e.rows.find((e) => e.symbol === t)
		}] : [];
	}), f = d.length, p = F.useCallback(() => {
		r(!0), t.current?.showModal();
	}, []);
	F.useEffect(() => (window.addEventListener("desk-compare", p), () => window.removeEventListener("desk-compare", p)), [p]), F.useEffect(() => {
		u.length && f !== l.compare.length && q({
			...l,
			compare: d.map((e) => e.f.symbol)
		});
	}, [l, u]);
	let m = u.filter((e) => (!o || e.permission === "主板") && !l.compare.includes(e.symbol) && [
		e.symbol,
		e.name,
		e.industry
	].some((e) => e.toLowerCase().includes(i.trim().toLowerCase())));
	return /* @__PURE__ */ (0, I.jsxs)(I.Fragment, { children: [/* @__PURE__ */ (0, I.jsxs)("button", {
		className: "compare-trigger",
		onClick: p,
		children: [
			"对比 ",
			f,
			"/4"
		]
	}), /* @__PURE__ */ (0, I.jsx)("dialog", {
		ref: t,
		className: "compare-box",
		"aria-label": "股票横向对比",
		onClick: (e) => {
			e.target === e.currentTarget && t.current?.close();
		},
		onClose: () => {
			r(!1), a("");
		},
		children: n && /* @__PURE__ */ (0, I.jsxs)("div", { children: [
			/* @__PURE__ */ (0, I.jsxs)("div", {
				className: "cmp-title",
				children: [
					/* @__PURE__ */ (0, I.jsxs)("h2", { children: [
						"股票对比 · ",
						f,
						"/4"
					] }),
					!!f && /* @__PURE__ */ (0, I.jsx)("button", {
						onClick: () => void q({
							...l,
							compare: []
						}),
						children: "清空"
					}),
					/* @__PURE__ */ (0, I.jsx)("button", {
						onClick: () => t.current?.close(),
						children: "关闭"
					})
				]
			}),
			/* @__PURE__ */ (0, I.jsxs)("div", {
				className: "find-bar",
				children: [/* @__PURE__ */ (0, I.jsx)("input", {
					placeholder: "搜索股票、代码或行业",
					"aria-label": "搜索对比股票",
					value: i,
					onChange: (e) => a(e.target.value)
				}), /* @__PURE__ */ (0, I.jsx)("button", {
					"aria-pressed": o,
					onClick: () => s(!o),
					children: "仅主板"
				})]
			}),
			/* @__PURE__ */ (0, I.jsx)("div", {
				className: "compare-pick",
				children: f >= 4 ? "已选满 4 只，移除后可替换" : m.length ? m.slice(0, 6).map((e) => /* @__PURE__ */ (0, I.jsxs)("button", {
					title: e.symbol + " · " + e.permission,
					onClick: () => {
						J(e.symbol, "compare"), a("");
					},
					children: ["+ ", e.name]
				}, e.symbol)) : "没有其他匹配项"
			}),
			f < 2 ? /* @__PURE__ */ (0, I.jsxs)("div", {
				className: "cmp-hint",
				children: [
					d.map(({ f: e }) => /* @__PURE__ */ (0, I.jsxs)("button", {
						onClick: () => J(e.symbol, "compare"),
						children: [e.name, " ×"]
					}, e.symbol)),
					"再选 ",
					2 - f,
					" 只即可对比，可从研究榜或跟踪详情加入。"
				]
			}) : /* @__PURE__ */ (0, I.jsxs)(I.Fragment, { children: [/* @__PURE__ */ (0, I.jsx)("small", {
				className: "cmp-hint",
				children: "排名仅在各自行业内比较。估值按研究日计算，收盘单独更新。横滑查看更多。"
			}), We(d, c)] })
		] })
	})] });
}
// src/monitor.tsx
var Ke = F.lazy(() => import("./research-CpD5gjQA.js")), qe = F.lazy(() => import("./review-l3tq3Fby.js").then((e) => ({ default: e.Review }))), Je = (e) => [...new Set(e.filter(Boolean))], Ye = (e) => e.plan ? A(e) : C(e);
function Xe(e) {
	return !o(e) || e.plan && f(e) || !e.plan && e.study && r(e) ? "quiet" : e.plan ? O(e) ? "amber" : "quiet" : e.study?.eligible ? e.close < (e.study.entryLow || e.study.low) ? "red" : g(e, !0) ? "blue" : g(e) ? "jade" : ct(e) ? "amber" : "soft" : "quiet";
}
function Ze(e) {
	let t = e.filter((e) => e.study), n = t.filter(r);
	return {
		suspended: n,
		missing: e.filter((e) => !m(e)),
		shut: t.filter((e) => e.note === "休市"),
		expired: t.length > 0 && n.length === t.length
	};
}
function Z(e, t) {
	let n = e.filter((e) => e.study), i = n.filter((e) => o(e) && !r(e)), a = i.filter(t).length;
	return n.length ? i.length ? i.length < n.length ? a ? a + " · 部分" : "待核" : a : n.every(r) ? "待复核" : n.every((e) => e.note === "休市") ? "休市" : "待核" : "—";
}
function Qe() {
	return /* @__PURE__ */ (0, I.jsxs)("div", {
		className: "ds-panel unlock",
		children: [
			/* @__PURE__ */ (0, I.jsx)(re, { size: 20 }),
			/* @__PURE__ */ (0, I.jsx)("strong", { children: "在这台设备上解锁" }),
			/* @__PURE__ */ (0, I.jsx)("p", { children: "完整研究、持仓和复盘记录只在本机解密，解锁后自动返回。" }),
			/* @__PURE__ */ (0, I.jsxs)("a", {
				className: "ds-primary",
				href: P(),
				children: ["解锁并返回 ", /* @__PURE__ */ (0, I.jsx)(M, { size: 15 })]
			})
		]
	});
}
function $e({ title: e, note: t, d: r }) {
	let { suspended: i, missing: o, expired: s, shut: l } = Ze(r.rows);
	return /* @__PURE__ */ (0, I.jsxs)(I.Fragment, { children: [
		/* @__PURE__ */ (0, I.jsxs)("div", {
			className: "ds-head",
			children: [/* @__PURE__ */ (0, I.jsx)("div", { children: /* @__PURE__ */ (0, I.jsx)("h1", {
				title: t,
				children: e
			}) }), /* @__PURE__ */ (0, I.jsxs)("div", {
				className: "desk-tools",
				children: [e !== "今日关注" && r.hub && /* @__PURE__ */ (0, I.jsx)(Ge, { d: r }), /* @__PURE__ */ (0, I.jsxs)("button", {
					className: "ds-refresh",
					onClick: r.refresh,
					disabled: r.busy,
					children: [/* @__PURE__ */ (0, I.jsx)(je, { size: 14 }), r.busy ? "核对中" : "检查更新"]
				})]
			})]
		}),
		/* @__PURE__ */ (0, I.jsxs)("div", {
			className: "ds-meta",
			children: [
				/* @__PURE__ */ (0, I.jsxs)("span", { children: [/* @__PURE__ */ (0, I.jsx)(ie, { size: 13 }), " 收盘快照 · 非实时"] }),
				["A", "HK"].map((e) => {
					let t = r.rows.filter((t) => a(t.symbol) === e);
					return t.length ? /* @__PURE__ */ (0, I.jsxs)("span", { children: [
						e === "A" ? "A 股" : "港股",
						" ",
						Je(t.map((e) => e.tradeDate)).sort().join(" / "),
						" · ",
						n(e).label
					] }, e) : null;
				}),
				/* @__PURE__ */ (0, I.jsx)("span", {
					role: "status",
					children: r.message
				}),
				!c() && /* @__PURE__ */ (0, I.jsx)("a", {
					href: P(),
					children: "解锁持仓 ↗"
				})
			]
		}),
		["A", "HK"].some((e) => n(e).live && r.rows.some((t) => a(t.symbol) === e)) && /* @__PURE__ */ (0, I.jsx)("div", {
			className: "session-note",
			children: "盘中 · 网站按上次收盘复盘，盘中触发请看提醒。"
		}),
		r.error ? /* @__PURE__ */ (0, I.jsxs)("div", {
			className: "ds-alert",
			role: "alert",
			children: ["未取得完整数据，无法判断到价情况。", /* @__PURE__ */ (0, I.jsx)("button", {
				onClick: r.refresh,
				children: "重试"
			})]
		}) : null,
		(i.length > 0 || o.length > 0 || l.length > 0 || r.partial) && /* @__PURE__ */ (0, I.jsxs)("div", {
			className: "ds-alert",
			role: "status",
			children: [
				s ? "全部研究区间已到期或暂停，等待复核。" : i.length > 0 ? i.length + " 只研究区间已停用。" : "",
				o.length > 0 && o.length + " 只收盘或交易日待核。",
				l.length > 0 && l.length + " 只休市，保留上次收盘。",
				r.partial && "持仓未核实。",
				"仅统计可核实项目。"
			]
		})
	] });
}
function et({ row: e }) {
	return !e.study || r(e) || !o(e) ? null : /* @__PURE__ */ (0, I.jsxs)("div", {
		className: "detail-scale",
		children: [/* @__PURE__ */ (0, I.jsx)(Be, {
			r: e,
			expanded: !0
		}), /* @__PURE__ */ (0, I.jsx)(Ve, {})]
	});
}
function tt({ f: e }) {
	return /* @__PURE__ */ (0, I.jsxs)("section", {
		className: "ds-evidence",
		children: [
			/* @__PURE__ */ (0, I.jsxs)("div", {
				className: "ds-facts",
				children: [
					/* @__PURE__ */ (0, I.jsxs)("span", { children: [
						e.date,
						" · ",
						e.price,
						" ",
						e.currency
					] }),
					/* @__PURE__ */ (0, I.jsxs)("span", { children: ["滚动 PE ", e.pe || "—"] }),
					/* @__PURE__ */ (0, I.jsxs)("span", { children: ["PB ", e.pb || "—"] }),
					/* @__PURE__ */ (0, I.jsxs)("span", { children: ["2027 预测 PE ", e.forward || "—"] }),
					/* @__PURE__ */ (0, I.jsxs)("span", { children: ["预期计入 ", e.priced || "待核"] }),
					/* @__PURE__ */ (0, I.jsx)("span", { children: e.pct ? "正 PE 分位 " + e.pct[0] + "% · " + e.pct[1] + " 天" : "历史分位待核" })
				]
			}),
			/* @__PURE__ */ (0, I.jsxs)("p", { children: [/* @__PURE__ */ (0, I.jsx)("b", { children: "业务与订单" }), e.evidence || e.thesis] }),
			/* @__PURE__ */ (0, I.jsxs)("p", { children: [
				/* @__PURE__ */ (0, I.jsx)("b", { children: "业绩" }),
				e.period,
				" · 营收同比 ",
				e.revenue || "—",
				" · 归母同比 ",
				e.income || "—",
				" · 经营现金流 ",
				e.cash || "—",
				" 亿 ",
				e.unit
			] }),
			/* @__PURE__ */ (0, I.jsxs)("p", { children: [/* @__PURE__ */ (0, I.jsx)("b", { children: "估值判断" }), e.value] }),
			/* @__PURE__ */ (0, I.jsxs)("p", { children: [/* @__PURE__ */ (0, I.jsx)("b", { children: "下次核对" }), e.next] }),
			e.news && /* @__PURE__ */ (0, I.jsxs)("p", { children: [/* @__PURE__ */ (0, I.jsx)("b", { children: "公告记录" }), e.news] }),
			e.url?.startsWith("https://") && /* @__PURE__ */ (0, I.jsx)("a", {
				target: "_blank",
				rel: "noreferrer",
				href: e.url,
				children: "公司披露 ↗"
			}),
			"　",
			e.newsURL && /* @__PURE__ */ (0, I.jsx)("a", {
				target: "_blank",
				rel: "noreferrer",
				href: e.newsURL,
				children: "公告原文 ↗"
			})
		]
	});
}
function nt({ name: e }) {
	if (!e) return null;
	let t = e.match(/[\d]{5,6}\.(?:SZ|SH|HK)/)?.[0];
	return /* @__PURE__ */ (0, I.jsxs)("p", { children: ["主板候补　", t ? /* @__PURE__ */ (0, I.jsxs)("a", {
		href: p + "?view=research&q=" + t,
		children: [e, " ↗"]
	}) : e] });
}
function rt({ r: e, f: t, extra: n }) {
	let i = e.study, a = e.plan, s = !!i && !r(e) && o(e);
	return /* @__PURE__ */ (0, I.jsxs)("div", {
		className: "ds-body",
		children: [
			/* @__PURE__ */ (0, I.jsxs)("div", {
				className: "stock-quote",
				children: [/* @__PURE__ */ (0, I.jsxs)("b", { children: [e.currency === "港元" ? "HK$" : "¥", e.close] }), /* @__PURE__ */ (0, I.jsx)("span", {
					className: "ds-tag " + Xe(e),
					children: Ye(e)
				})]
			}),
			/* @__PURE__ */ (0, I.jsxs)("div", {
				className: "ds-facts",
				children: [
					/* @__PURE__ */ (0, I.jsx)("b", { children: e.industry }),
					/* @__PURE__ */ (0, I.jsxs)("span", { children: [
						e.tradeDate,
						" 收盘 · ",
						e.currency
					] }),
					i && /* @__PURE__ */ (0, I.jsxs)("span", { children: [
						i.permission,
						" · ",
						/* @__PURE__ */ (0, I.jsx)(X, { value: i.style }),
						" · 行业内第 ",
						i.rank,
						" 名"
					] })
				]
			}),
			/* @__PURE__ */ (0, I.jsx)(Y, {
				code: e.symbol,
				tracked: !0,
				held: !!a,
				canCompare: !!t
			}),
			e.note && /* @__PURE__ */ (0, I.jsxs)("p", { children: ["保留原收盘 · ", e.note] }),
			a && /* @__PURE__ */ (0, I.jsxs)("section", {
				className: "watch-held is-personal",
				children: [
					/* @__PURE__ */ (0, I.jsx)("b", { children: f(e) ? "原计划已到期或暂停 · 仅回看" : w() < a.validOn ? "待生效 · 仅 " + a.validOn + " 有效" : A(e) + " · 计划日 " + a.validOn }),
					O(e) && /* @__PURE__ */ (0, I.jsx)("p", {
						className: "ds-alert",
						children: "这里只有上次收盘价。盘中是否触发，请以核实过的提醒为准。"
					}),
					/* @__PURE__ */ (0, I.jsxs)("p", { children: [
						a.priority,
						" · 计划日 ",
						a.validOn
					] }),
					/* @__PURE__ */ (0, I.jsxs)("p", { children: [/* @__PURE__ */ (0, I.jsx)("b", { children: "减仓" }), a.reduce] }),
					/* @__PURE__ */ (0, I.jsx)("p", { children: a.trigger }),
					/* @__PURE__ */ (0, I.jsxs)("p", { children: [/* @__PURE__ */ (0, I.jsx)("b", { children: "回补" }), a.cover] }),
					/* @__PURE__ */ (0, I.jsxs)("p", { children: [/* @__PURE__ */ (0, I.jsx)("b", { children: "做 T" }), a.t] }),
					/* @__PURE__ */ (0, I.jsxs)("p", { children: [/* @__PURE__ */ (0, I.jsx)("b", { children: "取消" }), a.cancel] }),
					/* @__PURE__ */ (0, I.jsxs)("details", { children: [
						/* @__PURE__ */ (0, I.jsx)("summary", { children: "加仓限制与经营条件" }),
						/* @__PURE__ */ (0, I.jsx)("p", { children: a.limit }),
						/* @__PURE__ */ (0, I.jsx)("p", { children: a.business }),
						/* @__PURE__ */ (0, I.jsx)("p", { children: a.guard })
					] }),
					e.symbol.endsWith(".HK") ? null : /* @__PURE__ */ (0, I.jsx)("a", {
						href: d + "h/?stock=" + e.symbol,
						children: "持仓详情与 K 线 ↗"
					})
				]
			}),
			i && !s && /* @__PURE__ */ (0, I.jsxs)("details", {
				className: "retired",
				children: [
					/* @__PURE__ */ (0, I.jsx)("summary", { children: r(e) ? "区间到期或暂停 · 查看历史观察区间" : "收盘待核 · 查看历史区间" }),
					/* @__PURE__ */ (0, I.jsxs)("p", { children: [
						e.tradeDate,
						" 快照，仅供回看。原观察 ",
						i.watch,
						"，原首笔 ",
						i.entry,
						"。"
					] }),
					/* @__PURE__ */ (0, I.jsxs)("p", { children: [
						"原有效期至 ",
						i.validThrough,
						" · ",
						i.review
					] }),
					/* @__PURE__ */ (0, I.jsx)("p", { children: i.check }),
					!n && /* @__PURE__ */ (0, I.jsx)(nt, { name: i.alternative })
				]
			}),
			i && s && /* @__PURE__ */ (0, I.jsxs)(I.Fragment, { children: [
				/* @__PURE__ */ (0, I.jsx)(et, { row: e }),
				/* @__PURE__ */ (0, I.jsxs)("p", { children: [
					/* @__PURE__ */ (0, I.jsx)("b", { children: "观察区间" }),
					i.watch,
					"　",
					i.distanceText
				] }),
				/* @__PURE__ */ (0, I.jsxs)("p", { children: [
					/* @__PURE__ */ (0, I.jsx)("b", { children: e.plan ? "原首笔模型 · 已持有" : i.eligible ? "首笔建仓" : "首笔模型 · 仅研究" }),
					i.entry,
					"　",
					i.entryHigh === null ? "" : i.entryDistanceText
				] }),
				!a && i.eligible && /* @__PURE__ */ (0, I.jsxs)("p", { children: [/* @__PURE__ */ (0, I.jsx)("b", { children: "从收盘价算" }), h(e)] }),
				/* @__PURE__ */ (0, I.jsxs)("p", { children: [/* @__PURE__ */ (0, I.jsx)("b", { children: "还需核实" }), i.check] }),
				!n && /* @__PURE__ */ (0, I.jsx)(nt, { name: i.alternative }),
				/* @__PURE__ */ (0, I.jsxs)("p", { children: [
					"有效至 ",
					i.validThrough,
					" · 经营核对 ",
					i.businessDate,
					"　",
					/* @__PURE__ */ (0, I.jsx)("a", {
						href: i.businessEvidence,
						target: "_blank",
						rel: "noreferrer",
						children: "核验依据 ↗"
					})
				] }),
				/* @__PURE__ */ (0, I.jsx)("p", { children: i.review })
			] }),
			n,
			t && /* @__PURE__ */ (0, I.jsxs)("details", {
				open: !!n,
				children: [/* @__PURE__ */ (0, I.jsx)("summary", { children: "订单、业绩与估值" }), /* @__PURE__ */ (0, I.jsx)(tt, { f: t })]
			})
		]
	});
}
function it({ r: e, d: t }) {
	let n = t.hub?.events.filter((t) => t.symbol === e.symbol).slice(0, 4) || [];
	return /* @__PURE__ */ (0, I.jsxs)("div", {
		className: "stock-links",
		children: [
			n.length > 0 && /* @__PURE__ */ (0, I.jsxs)(I.Fragment, { children: [/* @__PURE__ */ (0, I.jsx)("b", {
				className: "is-personal",
				children: "相关记录"
			}), n.map((e) => /* @__PURE__ */ (0, I.jsxs)("a", {
				className: "is-personal",
				href: p + "?view=review&event=" + encodeURIComponent(e.id),
				children: [
					e.time,
					" · ",
					e.title,
					" ↗"
				]
			}, e.id))] }),
			e.study && /* @__PURE__ */ (0, I.jsx)("a", {
				href: p + "?view=research&q=" + encodeURIComponent(e.symbol),
				children: "查行业排名、订单与估值 ↗"
			}),
			e.plan && /* @__PURE__ */ (0, I.jsx)("a", {
				href: p + "?view=review&stock=" + e.symbol,
				children: "核对提醒与成交记录 ↗"
			})
		]
	});
}
function at({ r: e }) {
	return /* @__PURE__ */ (0, I.jsxs)("a", {
		className: "ds-mini",
		href: _(e.symbol),
		children: [
			/* @__PURE__ */ (0, I.jsxs)("div", { children: [/* @__PURE__ */ (0, I.jsx)("b", { children: e.name }), /* @__PURE__ */ (0, I.jsxs)("small", { children: [
				e.symbol,
				" · ",
				e.industry
			] })] }),
			/* @__PURE__ */ (0, I.jsxs)("div", { children: [/* @__PURE__ */ (0, I.jsx)("b", { children: e.plan ? Ye(e) : h(e) }), /* @__PURE__ */ (0, I.jsxs)("small", { children: [
				"收盘 ",
				e.close,
				" ",
				e.currency,
				!e.plan && e.study?.entryHigh ? " · 上沿 " + e.study.entryHigh : ""
			] })] }),
			/* @__PURE__ */ (0, I.jsx)(De, { size: 16 })
		]
	});
}
var Q = (e) => e.plan ? f(e) || e.note ? 85 : e.plan.order : e.study?.eligible ? !o(e) || r(e) ? 80 : e.close < (e.study.entryLow || e.study.low) ? 10 : g(e, !0) ? 11 : g(e) ? 12 : S(e, !1) <= .0300001 ? 13 : 14 : 100;
function ot(e) {
	let t = e.previous, n = e.study;
	return !!(t?.low && t.high && n && o(e) && !r(e) && t.tradeDate <= e.tradeDate && (t.low !== n.low || t.high !== n.high || t.entryLow !== n.entryLow || t.entryHigh !== n.entryHigh));
}
function st({ rows: e }) {
	let t = e.filter((e) => e.study && e.previous && o(e) && !r(e)), n = t.flatMap((e) => {
		let t = e.previous, n = e.study;
		if (!t.low || !t.high) return [];
		let r = ot(e) ? "区间有调整" : e.close < n.low && t.close >= t.low ? "跌破观察下沿" : g(e, !0) && t.entryLow && t.entryHigh && (t.close < t.entryLow || t.close > t.entryHigh) ? n.eligible && !e.plan ? "进入首笔区间 · 待核" : "进入参考区间" : g(e) && (t.close < t.low || t.close > t.high) ? "已回到观察区间" : !g(e) && t.close >= t.low && t.close <= t.high ? "离开观察区间" : "";
		return r ? [{
			r: e,
			kind: r
		}] : [];
	});
	return /* @__PURE__ */ (0, I.jsxs)("section", {
		className: "ds-panel latest",
		children: [/* @__PURE__ */ (0, I.jsxs)("div", {
			className: "ds-title",
			children: [/* @__PURE__ */ (0, I.jsx)("h2", { children: "与上次收盘相比" }), /* @__PURE__ */ (0, I.jsx)("a", {
				href: p + "?view=review",
				children: "公告与复盘 ↗"
			})]
		}), t.length ? /* @__PURE__ */ (0, I.jsxs)(I.Fragment, { children: [/* @__PURE__ */ (0, I.jsxs)("small", { children: [
			"可比较 ",
			t.length,
			" 只 · ",
			n.length,
			" 只变化"
		] }), n.map(({ r: e, kind: t }) => /* @__PURE__ */ (0, I.jsxs)("a", {
			className: "ds-mini",
			href: _(e.symbol),
			children: [/* @__PURE__ */ (0, I.jsxs)("b", { children: [
				e.name,
				" · ",
				e.symbol
			] }), /* @__PURE__ */ (0, I.jsxs)("span", { children: [t, " ↗"] })]
		}, e.symbol))] }) : /* @__PURE__ */ (0, I.jsx)("p", {
			className: "ds-note",
			children: "暂无可比的上次收盘。下一次有效更新后显示变化。"
		})]
	});
}
var ct = (e) => !!(e.study && s(e) && e.close > e.study.high && S(e, !1) <= .0300001);
function lt({ d: e }) {
	let n = e.rows.filter((e) => e.plan), r = e.rows.filter(s), i = e.rows.filter((e) => e.study?.eligible && !e.plan), a = e.rows.filter((e) => e.study && !e.study.eligible), o = (e) => [...e].sort((e, t) => S(e, !0) - S(t, !0) || Q(e) - Q(t) || e.symbol.localeCompare(t.symbol)), c = Z(i, (e) => g(e, !0)), u = r.filter((e) => e.close < (e.study?.entryLow || e.study?.low || 0)), f = n.filter(O), { suspended: m, missing: h, expired: ee, shut: _ } = Ze(e.rows), v = !!(m.length || h.length || _.length || e.partial), y = [
		[
			"持仓计划",
			n.length || "—",
			n.length ? f.length + " 条处于交易时段" : e.partial ? "读取待核" : "解锁查看",
			"held"
		],
		[
			"接近观察",
			Z(i, ct),
			"上沿外 3% 以内",
			"near"
		],
		[
			"主板观察区间内",
			Z(i, (e) => g(e)),
			n.length ? "剔除已知持仓" : "持仓重合待核",
			"ready"
		],
		[
			"主板首笔区间内",
			c,
			"仍需核实条件",
			"first"
		],
		[
			"仅研究到价",
			Z(a, (e) => g(e)),
			"受限或仅参考",
			"refIn"
		]
	], b = t(e.busy), x = [...o(u), ...o(r.filter((e) => !u.includes(e) && (g(e) || ct(e))))], C = n.slice().sort((e, t) => Number(O(t)) - Number(O(e)) || e.plan.order - t.plan.order), T = r.filter((e) => g(e, !0)).length, E = r.filter((e) => g(e) && !g(e, !0)).length, D = r.filter((e) => ct(e) && !g(e, !0)).length, te = ee ? "区间到期，先复核" : v ? "部分数据待核" : u.length ? u.length + " 只跌破下沿，先核风险" : c === 0 ? "主板暂无股票进入首笔区间" : c === "—" ? "暂无主板样本" : c + " 只进入首笔区间，条件待核", k = e.partial ? void 0 : n.length ? v || u.length ? p : c ? p + "?scope=first" : d + "h/" : P(), A = e.partial ? "持仓未核实，暂时无法排除已持有的股票。" : n.length ? f.length ? "盘中条件和送达状态请查看实际提醒。" : "当前为收盘复核。" : "解锁后可核对持仓。", j = e.recent || [], ne = v ? "先核对数据，再看区间" : u.length ? "低于下沿需先排查风险" : T ? "先核订单兑现和止跌条件" : E || D ? "仅观察 " + E + " 只　接近观察 " + D + " 只" : "暂无接近观察位的主板候选";
	return /* @__PURE__ */ (0, I.jsxs)(I.Fragment, { children: [/* @__PURE__ */ (0, I.jsx)($e, {
		d: e,
		title: "今日关注",
		note: "投资观察　/　收盘速览"
	}), !!e.rows.length && /* @__PURE__ */ (0, I.jsxs)(I.Fragment, { children: [
		/* @__PURE__ */ (0, I.jsxs)("div", {
			className: "day-grid",
			children: [/* @__PURE__ */ (0, I.jsx)(Re, {
				title: te,
				emphasis: ne,
				note: A + "收盘到价仍需核实。",
				link: k,
				retry: e.refresh,
				action: e.partial ? "重新读取" : n.length ? v || u.length ? "复核跟踪" : c ? "查看首笔条件" : "查看持仓" : "解锁持仓"
			}), /* @__PURE__ */ (0, I.jsx)(ze, {
				counts: [
					T,
					E,
					D,
					r.length - T - E - D
				],
				total: i.length,
				known: !!n.length
			})]
		}),
		/* @__PURE__ */ (0, I.jsx)(xe, { d: e }),
		/* @__PURE__ */ (0, I.jsxs)("div", {
			className: "day-grid",
			children: [/* @__PURE__ */ (0, I.jsx)(He, {
				risk: u.length > 0,
				rows: x.slice(0, 5),
				incomplete: v,
				known: !!n.length
			}), j.length ? /* @__PURE__ */ (0, I.jsxs)("section", {
				className: "ds-panel today-news",
				children: [/* @__PURE__ */ (0, I.jsxs)("div", {
					className: "ds-title",
					children: [/* @__PURE__ */ (0, I.jsx)("h2", { children: "最近变化" }), /* @__PURE__ */ (0, I.jsxs)("a", {
						href: p + "?view=review",
						children: ["查看复盘 ", /* @__PURE__ */ (0, I.jsx)(Te, { size: 15 })]
					})]
				}), /* @__PURE__ */ (0, I.jsx)("div", {
					className: "bulletins",
					children: j.slice(0, 4).map((t) => /* @__PURE__ */ (0, I.jsxs)("a", {
						className: "ds-mini",
						href: p + "?view=review&event=" + encodeURIComponent(t.id),
						children: [
							/* @__PURE__ */ (0, I.jsx)("i", { children: /* @__PURE__ */ (0, I.jsx)(ke, { size: 17 }) }),
							/* @__PURE__ */ (0, I.jsxs)("div", { children: [
								/* @__PURE__ */ (0, I.jsx)("b", { children: t.title }),
								/* @__PURE__ */ (0, I.jsxs)("small", { children: [
									e.rows.find((e) => e.symbol === t.symbol)?.name,
									" · ",
									t.symbol
								] }),
								/* @__PURE__ */ (0, I.jsx)("small", { children: t.time })
							] }),
							/* @__PURE__ */ (0, I.jsx)(De, { size: 15 })
						]
					}, t.id))
				})]
			}) : /* @__PURE__ */ (0, I.jsxs)("section", {
				className: "ds-panel bulletin-empty",
				children: [/* @__PURE__ */ (0, I.jsx)("h2", { children: "公告与持仓变化" }), n.length ? /* @__PURE__ */ (0, I.jsx)("p", { children: "暂无可核对的近期事件。" }) : e.partial ? /* @__PURE__ */ (0, I.jsx)("p", { children: "读取失败，请重新检查。" }) : /* @__PURE__ */ (0, I.jsx)(Qe, {})]
			})]
		}),
		/* @__PURE__ */ (0, I.jsx)("section", {
			className: "ds-metrics",
			children: y.map(([t, r, i, a], o) => /* @__PURE__ */ (0, I.jsxs)("a", {
				href: !o && !n.length && !e.partial ? P() : p + "?scope=" + a,
				children: [
					/* @__PURE__ */ (0, I.jsxs)("span", { children: [t, /* @__PURE__ */ (0, I.jsx)(M, { size: 14 })] }),
					/* @__PURE__ */ (0, I.jsx)("b", { children: r }),
					/* @__PURE__ */ (0, I.jsx)("small", { children: i })
				]
			}, a))
		}),
		/* @__PURE__ */ (0, I.jsxs)("div", {
			className: "ds-split more-today",
			children: [/* @__PURE__ */ (0, I.jsxs)("section", {
				className: "ds-panel",
				children: [/* @__PURE__ */ (0, I.jsxs)("div", {
					className: "ds-title",
					children: [/* @__PURE__ */ (0, I.jsx)("h2", { children: "持仓风险与计划" }), /* @__PURE__ */ (0, I.jsx)("a", {
						href: n.length || e.partial ? p + "?scope=held" : P(),
						children: "全部持仓 ↗"
					})]
				}), n.length ? C.slice(0, 5).map((e) => /* @__PURE__ */ (0, I.jsx)(at, { r: e }, e.symbol)) : /* @__PURE__ */ (0, I.jsx)("p", { children: e.partial ? "读取持仓失败，请检查更新后重试。" : "解锁后显示持仓复核顺序。" })]
			}), /* @__PURE__ */ (0, I.jsxs)("div", { children: [/* @__PURE__ */ (0, I.jsx)(st, { rows: e.rows }), /* @__PURE__ */ (0, I.jsxs)("section", {
				className: "ds-panel",
				children: [
					/* @__PURE__ */ (0, I.jsxs)("div", {
						className: "ds-title",
						children: [/* @__PURE__ */ (0, I.jsx)("h2", { children: "市场判断" }), /* @__PURE__ */ (0, I.jsx)("a", {
							href: p + "?view=research",
							children: "观点与行业排名 ↗"
						})]
					}),
					b ? /* @__PURE__ */ (0, I.jsxs)(I.Fragment, { children: [/* @__PURE__ */ (0, I.jsxs)("small", { children: [
						b.date,
						" 更新 · ",
						l(b.validThrough, w())
					] }), /* @__PURE__ */ (0, I.jsx)("p", { children: b.validThrough && b.validThrough < w() ? "上期判断已到期，可在研究页查看历史依据。" : b.summary })] }) : /* @__PURE__ */ (0, I.jsx)("p", { children: b === void 0 ? "正在读取观点…" : "观点未载入，请检查更新。" }),
					/* @__PURE__ */ (0, I.jsx)("a", {
						href: d + "#industry",
						children: "行业强弱与轮动 →"
					})
				]
			})] })]
		})
	] })] });
}
function ut() {
	try {
		return sessionStorage.getItem("desk.v3.rp") === "主板" ? "主板" : "";
	} catch {
		return "";
	}
}
function $({ name: e, v: t, change: n, options: r }) {
	return /* @__PURE__ */ (0, I.jsxs)("label", { children: [e, /* @__PURE__ */ (0, I.jsx)("select", {
		value: t,
		onChange: (e) => n(e.target.value),
		children: Object.entries(r).map(([e, t]) => /* @__PURE__ */ (0, I.jsx)("option", {
			value: e,
			children: t
		}, e))
	})] });
}
var dt = (e, t) => Object.fromEntries([["", e], ...Je(t).map((e) => [e, e])]);
function ft({ d: e }) {
	let t = e.rows, n = oe(), [a, l] = F.useState(""), u = (e) => Number(n.pin.includes(e.symbol)), d = (e) => !e.plan && !!e.study && !r(e) && o(e) && e.close >= (e.study.entryLow || e.study.low), f = [
		"q",
		"sector",
		"scope",
		"sort",
		"perm"
	].some((e) => T.has(e)), m = (e) => f ? T.get(e) || "" : null, [_, y] = b("sort", "priority", f ? T.get("sort") || "priority" : null), [x, C] = b("scope", "", T.get("scope") === "all" ? "" : m("scope")), [w, E] = b("industry", "", m("sector")), [D, O] = b("q", "", m("q")), [k, A] = b("style", "", m("style")), [j, M] = b("board", ut(), m("perm")), [re, N] = b("view", "list"), [P, ie] = F.useState(!1), [L, R] = b("tVerify", "", m("verify")), z = {
		held: (e) => !!e.plan,
		eligible: ee,
		open: s,
		research: (e) => !!e.study,
		inside: (e) => g(e),
		ready: (e) => s(e) && g(e),
		first: (e) => s(e) && g(e, !0),
		refIn: (e) => !e.study?.eligible && g(e),
		near: ct,
		only: (e) => !!e.study && !e.study.eligible
	}, B = (e) => _ === "rank" ? e.study?.rank ?? 99 : _ === "risk" ? e.plan?.order ?? 99 : _ === "priority" ? Q(e) : S(e, _ === "entry"), V = t.filter((e) => a === "star" ? n.star.includes(e.symbol) : a === "hide" ? n.hide.includes(e.symbol) : a === "pin" ? !!u(e) : a === "all" || f || !!D || !!x || !!w || !!j || !!k || !!L || !d(e) || !n.hide.includes(e.symbol)).filter((e) => (!w || e.industry === w) && (!x || z[x]?.(e)) && (!k || e.study?.style === k) && (!L || e.study?.style === "兑现待验证") && (!j || i(e.symbol) === j) && (e.name + e.symbol).toLowerCase().includes(D.trim().toLowerCase())).sort((e, t) => (_ === "priority" ? u(t) - u(e) : 0) || (_ === "rank" ? e.industry.localeCompare(t.industry, "zh") : 0) || B(e) - B(t) || Q(e) - Q(t) || S(e, !0) - S(t, !0) || e.symbol.localeCompare(t.symbol)), H = () => {
		l("all"), sessionStorage.removeItem("desk.v3.rp");
		for (let e of [
			A,
			M,
			O,
			E,
			C,
			R
		]) e("");
		if (y("priority"), ie(!1), f) {
			for (let e of [
				"scope",
				"industry",
				"q",
				"style",
				"board",
				"sort",
				"tVerify"
			]) sessionStorage.removeItem("desk.v3." + e);
			location.replace(location.pathname + "?scope=all");
		}
	}, U = re === "grid", W = V.filter((e) => e.study?.eligible && !e.plan), ae = {
		"": "全部",
		held: "持仓复核",
		open: "主板首笔候选",
		eligible: "主板有首笔区间",
		research: "行业研究",
		inside: "收盘在观察区间",
		near: "接近观察上沿",
		ready: "主板观察到价",
		first: "主板首笔到价",
		refIn: "仅研究到价",
		only: "仅研究或压力测试"
	}, G = [
		a === "star" ? "我的收藏" : a === "hide" ? "已隐藏" : a === "pin" ? "置顶" : "",
		x ? ae[x] : "",
		w,
		j,
		k,
		L ? "业绩待验证" : "",
		D
	].filter(Boolean), K = (e) => {
		l(""), C(e), e === "held" && (A(""), R(""));
	}, q = t.some((e) => e.plan), J = V.filter((e) => e.plan).length, Y = Ze(t), se = Y.missing.length || Y.suspended.length || Y.shut.length;
	return /* @__PURE__ */ (0, I.jsxs)(I.Fragment, { children: [/* @__PURE__ */ (0, I.jsx)($e, {
		title: "机会跟踪",
		note: "A 股与港股　/　机会跟踪",
		d: e
	}), t.length > 0 && /* @__PURE__ */ (0, I.jsxs)(I.Fragment, { children: [
		/* @__PURE__ */ (0, I.jsxs)("div", {
			className: "quick-filter",
			children: [
				/* @__PURE__ */ (0, I.jsx)("div", {
					className: "pills",
					"aria-label": "快捷范围",
					children: [
						"",
						"held",
						"ready",
						"first",
						"near",
						"only"
					].map((e, t) => /* @__PURE__ */ (0, I.jsxs)("button", {
						"aria-pressed": e ? e === x : !G.length,
						onClick: () => e ? K(e) : H(),
						children: [/* @__PURE__ */ (0, I.jsx)("span", {
							className: "full-pill",
							children: [
								"全部",
								"持仓",
								"观察到价",
								"首笔到价",
								"接近观察",
								"仅研究"
							][t]
						}), /* @__PURE__ */ (0, I.jsx)("span", {
							className: "short-pill",
							children: [
								"全部",
								"持仓",
								"观察到价",
								"首笔到价",
								"接近",
								"仅研究"
							][t]
						})]
					}, e))
				}),
				/* @__PURE__ */ (0, I.jsxs)("div", {
					className: "searchline",
					children: [/* @__PURE__ */ (0, I.jsx)("input", {
						"aria-label": "搜索股票",
						value: D,
						onChange: (e) => O(e.target.value),
						placeholder: "名称或代码"
					}), /* @__PURE__ */ (0, I.jsxs)("button", {
						"aria-expanded": P,
						onClick: () => ie(!P),
						children: [
							P ? "收起" : "更多筛选",
							" ",
							P ? "⌃" : "⌄"
						]
					})]
				}),
				/* @__PURE__ */ (0, I.jsxs)("div", {
					className: "ds-controls expandable " + (P ? "show" : ""),
					children: [
						/* @__PURE__ */ (0, I.jsx)($, {
							name: "排序",
							v: _,
							change: y,
							options: v
						}),
						/* @__PURE__ */ (0, I.jsx)($, {
							name: "范围",
							v: x,
							change: K,
							options: ae
						}),
						/* @__PURE__ */ (0, I.jsx)($, {
							name: "行业",
							v: w,
							change: E,
							options: dt("全部行业", t.map((e) => e.industry))
						}),
						/* @__PURE__ */ (0, I.jsx)($, {
							name: "市场与类型",
							v: j,
							change: M,
							options: dt("全部市场", t.map((e) => i(e.symbol)))
						}),
						x !== "held" && /* @__PURE__ */ (0, I.jsxs)(I.Fragment, { children: [/* @__PURE__ */ (0, I.jsx)($, {
							name: "投资风格",
							v: k,
							change: (e) => {
								A(e), e && R("");
							},
							options: dt("全部风格", t.map((e) => e.study?.style || "").filter((e) => e !== "兑现待验证"))
						}), /* @__PURE__ */ (0, I.jsxs)("label", {
							className: "pending",
							children: [/* @__PURE__ */ (0, I.jsx)("input", {
								type: "checkbox",
								checked: !!L,
								onChange: (e) => {
									R(e.target.checked ? "1" : ""), A("");
								}
							}), "仅看业绩待验证"]
						})] })
					]
				}),
				c() && !!(n.star.length || n.pin.length || n.hide.length) && /* @__PURE__ */ (0, I.jsx)("div", {
					className: "custom-tabs choices",
					children: [
						["star", "收藏"],
						["pin", "置顶"],
						["hide", "已隐藏"]
					].map(([e, t]) => n[e].length > 0 && /* @__PURE__ */ (0, I.jsxs)("button", {
						"aria-pressed": a === e,
						onClick: () => {
							l(a === e ? "" : e);
							for (let e of [
								A,
								M,
								O,
								E,
								C,
								R
							]) e("");
						},
						children: [
							t,
							" ",
							n[e].length
						]
					}, e))
				}),
				/* @__PURE__ */ (0, I.jsxs)("div", {
					className: "ds-tools",
					children: [
						/* @__PURE__ */ (0, I.jsxs)("b", { children: [
							V.length,
							" / ",
							t.length,
							" 只"
						] }),
						/* @__PURE__ */ (0, I.jsx)("button", {
							onClick: H,
							children: "清空筛选"
						}),
						/* @__PURE__ */ (0, I.jsxs)("button", {
							"aria-pressed": !U,
							onClick: () => N("list"),
							children: [/* @__PURE__ */ (0, I.jsx)(Ne, { size: 15 }), "列表"]
						}),
						/* @__PURE__ */ (0, I.jsxs)("button", {
							"aria-pressed": U,
							onClick: () => N("grid"),
							children: [/* @__PURE__ */ (0, I.jsx)(ne, { size: 15 }), "卡片"]
						})
					]
				}),
				!!(G.length || _ !== "priority") && /* @__PURE__ */ (0, I.jsx)("div", {
					className: "applied",
					children: [...G, _ === "priority" ? "" : v[_]].filter(Boolean).join(" · ")
				})
			]
		}),
		V.length > 0 && /* @__PURE__ */ (0, I.jsxs)("div", {
			className: "compact-count",
			children: [
				"主板观察 ",
				/* @__PURE__ */ (0, I.jsx)("b", { children: Z(W, (e) => g(e)) }),
				"　首笔 ",
				/* @__PURE__ */ (0, I.jsx)("b", { children: Z(W, (e) => g(e, !0)) }),
				"　仅研究到价 ",
				/* @__PURE__ */ (0, I.jsx)("b", { children: Z(V.filter((e) => !e.study?.eligible), (e) => g(e)) }),
				"　持仓 ",
				/* @__PURE__ */ (0, I.jsx)("b", { children: q ? J : "—" })
			]
		}),
		!V.length && !e.busy && /* @__PURE__ */ (0, I.jsx)("p", {
			className: "ds-panel",
			children: x === "held" && !q ? e.partial ? "持仓未能加载。请先看上方提示，再重新检查。" : "持仓需先解锁。" : se && [
				"first",
				"inside",
				"ready",
				"near",
				"open",
				"eligible",
				"refIn"
			].includes(x) ? "区间或行情尚待核实，当前筛选结果不完整。" : "没有符合条件的股票，试试清空筛选。"
		}),
		/* @__PURE__ */ (0, I.jsxs)("div", {
			className: U ? "ds-cards" : "ds-panel ds-list",
			children: [!U && /* @__PURE__ */ (0, I.jsxs)("div", {
				className: "ds-line ds-headrow",
				children: [
					/* @__PURE__ */ (0, I.jsx)("span", { children: "股票 / 代码" }),
					/* @__PURE__ */ (0, I.jsx)("span", { children: "行业 / 风格" }),
					/* @__PURE__ */ (0, I.jsx)("span", { children: "收盘" }),
					/* @__PURE__ */ (0, I.jsx)("span", { children: "观察 / 减仓" }),
					/* @__PURE__ */ (0, I.jsx)("span", { children: "首笔 / 回补" }),
					/* @__PURE__ */ (0, I.jsx)("span", { children: "当前状态" })
				]
			}), V.map((t) => {
				let a = t.study, s = t.plan, c = e.hub?.stocks.find((e) => e.symbol === t.symbol), l = /* @__PURE__ */ (0, I.jsxs)("div", {
					className: "ds-line",
					children: [
						/* @__PURE__ */ (0, I.jsxs)("span", { children: [/* @__PURE__ */ (0, I.jsxs)("b", { children: [
							t.name,
							ot(t) && /* @__PURE__ */ (0, I.jsx)("em", {
								className: "change-badge",
								children: "区间有调整"
							}),
							u(t) ? /* @__PURE__ */ (0, I.jsx)("i", {
								className: "pin-label",
								children: "顶"
							}) : n.star.includes(t.symbol) ? /* @__PURE__ */ (0, I.jsx)("i", {
								className: "pin-label",
								children: "★"
							}) : null
						] }), /* @__PURE__ */ (0, I.jsxs)("small", { children: [t.symbol, /* @__PURE__ */ (0, I.jsxs)("i", {
							className: "ds-phone",
							children: [
								t.industry,
								" · ",
								a ? /* @__PURE__ */ (0, I.jsx)(X, { value: a.style }) : i(t.symbol)
							]
						})] })] }),
						/* @__PURE__ */ (0, I.jsxs)("span", { children: [t.industry, /* @__PURE__ */ (0, I.jsx)("small", { children: a ? /* @__PURE__ */ (0, I.jsx)(X, { value: a.style }) : i(t.symbol) })] }),
						/* @__PURE__ */ (0, I.jsxs)("span", { children: [
							/* @__PURE__ */ (0, I.jsxs)("b", { children: [/* @__PURE__ */ (0, I.jsx)("i", {
								className: "phone-unit",
								children: t.currency === "港元" ? "HK$" : "¥"
							}), t.close] }),
							/* @__PURE__ */ (0, I.jsxs)("small", { children: [/* @__PURE__ */ (0, I.jsxs)("span", {
								className: "wide-currency",
								children: [t.currency, " · "]
							}), t.tradeDate.slice(5)] }),
							a && !s && /* @__PURE__ */ (0, I.jsx)(Be, { r: t })
						] }),
						s ? ["reduce", "cover"].map((e) => /* @__PURE__ */ (0, I.jsxs)("span", { children: [e === "reduce" ? "减仓" : "回补", /* @__PURE__ */ (0, I.jsx)("small", {
							className: "private-note",
							children: te(t)
						})] }, e)) : ["watch", "entry"].map((e) => /* @__PURE__ */ (0, I.jsxs)("span", { children: [r(t) || !o(t) ? "待复核" : a?.[e], /* @__PURE__ */ (0, I.jsx)("small", { children: !r(t) && o(t) && (e === "watch" ? a?.distanceText : h(t)) })] }, e)),
						/* @__PURE__ */ (0, I.jsxs)("span", { children: [
							/* @__PURE__ */ (0, I.jsx)("em", {
								className: "ds-tag " + Xe(t),
								children: Ye(t)
							}),
							!s && a?.eligible && /* @__PURE__ */ (0, I.jsxs)("small", {
								className: "ds-phone",
								children: [a.entryHigh && !r(t) && o(t) && /* @__PURE__ */ (0, I.jsxs)("span", {
									className: "limit-price",
									children: ["首笔上沿 ", a.entryHigh]
								}), h(t)]
							}),
							/* @__PURE__ */ (0, I.jsx)(De, { size: 14 })
						] })
					]
				});
				return /* @__PURE__ */ (0, I.jsx)("article", {
					"data-code": t.symbol,
					children: /* @__PURE__ */ (0, I.jsxs)(Ue, {
						single: V.length === 1,
						name: t.name,
						symbol: t.symbol,
						inline: U,
						summary: /* @__PURE__ */ (0, I.jsxs)("summary", { children: [
							l,
							U && a && !s && !r(t) && o(t) && /* @__PURE__ */ (0, I.jsxs)("div", {
								className: "grid-note",
								children: [
									"观察 ",
									a.watch,
									" · 首笔 ",
									a.entry,
									" · ",
									h(t)
								]
							}),
							U && s && /* @__PURE__ */ (0, I.jsxs)("div", {
								className: "grid-note private-note",
								children: [
									s.priority,
									" · 计划日 ",
									s.validOn
								]
							})
						] }),
						children: [/* @__PURE__ */ (0, I.jsx)(rt, {
							r: t,
							f: c
						}), /* @__PURE__ */ (0, I.jsx)(it, {
							r: t,
							d: e
						})]
					}, re + "-" + (V.length === 1))
				}, t.symbol);
			})]
		}),
		/* @__PURE__ */ (0, I.jsxs)("details", {
			className: "ds-note",
			children: [
				/* @__PURE__ */ (0, I.jsx)("summary", { children: "查看跟踪规则与研究排名" }),
				/* @__PURE__ */ (0, I.jsx)("p", { children: "主板到价排除已解锁的持仓。收盘未更新、休市和停用的区间不参与到价统计。回落幅度以收盘价为基数，高于上沿的幅度以上沿为基数。到价后仍要核对经营、止跌、公告和预算。回补须有同账户减仓记录。" }),
				/* @__PURE__ */ (0, I.jsx)("a", {
					href: p + "?view=research",
					children: "四榜对照 ↗"
				})
			]
		})
	] })] });
}
function pt(e) {
	let t = F.useRef(!1);
	F.useLayoutEffect(() => {
		if (!e || t.current) return;
		t.current = !0;
		let n = history.state?.desk;
		if (n && Array.isArray(n.open) && Number.isFinite(n.top)) {
			let e = document.querySelectorAll("main details");
			if (n.count === e.length) {
				for (let t of n.open) e[t] && (e[t].open = !0);
				requestAnimationFrame(() => window.scrollTo({
					top: n.top,
					behavior: "instant"
				}));
			}
		}
	}, [e]), F.useEffect(() => {
		let e = () => {
			let e = Array.from(document.querySelectorAll("main details")), t = e.flatMap((e, t) => e.open ? [t] : []);
			history.replaceState({
				...history.state,
				desk: {
					open: t,
					count: e.length,
					top: scrollY
				}
			}, "");
		}, t, n = () => {
			clearTimeout(t), t = window.setTimeout(e, 70);
		}, r = (t) => {
			t.target?.closest?.("a[href]") && e();
		};
		return document.addEventListener("click", r, !0), document.addEventListener("toggle", n, !0), addEventListener("scroll", n, { passive: !0 }), () => {
			clearTimeout(t), document.removeEventListener("click", r, !0), document.removeEventListener("toggle", n, !0), removeEventListener("scroll", n);
		};
	}, []);
}
function mt({ home: e = !1 }) {
	let t = T.get("view"), n = x(!e && t !== "today");
	return pt(n.rows.length > 0 && t !== "review" && t !== "research"), /* @__PURE__ */ (0, I.jsx)("main", {
		className: "ds-main " + (e ? "today-page" : t === "review" ? "review-page" : t === "research" ? "research-page" : "watch-page"),
		children: e || t === "today" ? /* @__PURE__ */ (0, I.jsx)(lt, { d: n }) : t === "research" ? /* @__PURE__ */ (0, I.jsx)(F.Suspense, {
			fallback: /* @__PURE__ */ (0, I.jsx)("p", { children: "正在打开研究榜…" }),
			children: /* @__PURE__ */ (0, I.jsx)(Ke, { d: n })
		}) : t === "review" ? /* @__PURE__ */ (0, I.jsx)(F.Suspense, {
			fallback: /* @__PURE__ */ (0, I.jsx)("p", { children: "正在打开复盘…" }),
			children: /* @__PURE__ */ (0, I.jsx)(qe, { ...n })
		}) : /* @__PURE__ */ (0, I.jsx)(ft, { d: n })
	});
}
export { $e as a, Qe as c, Je as d, pt as f, le as g, Y as h, tt as i, ot as l, X as m, rt as n, mt as o, Ue as p, it as r, $ as s, nt as t, dt as u };
