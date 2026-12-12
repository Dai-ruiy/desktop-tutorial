import { C as e, D as t, E as n, F as r, M as i, N as a, O as o, S as s, T as c, _ as l, a as u, b as d, c as ee, d as f, f as p, g as m, i as h, j as g, k as _, l as v, m as y, n as b, s as x, t as S, u as C, v as w, w as T, x as E, y as D } from "./jsx-runtime-CgoqkWF3.js";
import { r as O } from "./access-CSDUYRDP.js";
import { t as k } from "./createLucideIcon-COt9KUrW.js";
import { n as A, t as j } from "./lock-keyhole-DmSbg6rn.js";
// node_modules/lucide-react/dist/esm/icons/activity.mjs
var M = {
	name: "activity",
	size: 24,
	node: [["path", {
		d: "M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2",
		key: "169zse"
	}]]
};
M.node;
var N = k(M), P = {
	name: "chevron-right",
	size: 24,
	node: [["path", {
		d: "m9 18 6-6-6-6",
		key: "mthhwq"
	}]]
};
P.node;
var te = k(P), ne = {
	name: "layout-grid",
	size: 24,
	node: [
		["rect", {
			width: "7",
			height: "7",
			x: "3",
			y: "3",
			rx: "1",
			key: "1g98yp"
		}],
		["rect", {
			width: "7",
			height: "7",
			x: "14",
			y: "3",
			rx: "1",
			key: "6d4xhi"
		}],
		["rect", {
			width: "7",
			height: "7",
			x: "14",
			y: "14",
			rx: "1",
			key: "nxv5o0"
		}],
		["rect", {
			width: "7",
			height: "7",
			x: "3",
			y: "14",
			rx: "1",
			key: "1bb6yr"
		}]
	]
};
ne.node;
var re = k(ne), F = {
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
F.node;
var I = k(F), L = {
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
L.node;
var ie = k(L), R = /* @__PURE__ */ r(a()), z = S(), B = R.lazy(() => import("./research-yHI1rrEx.js")), V = R.lazy(() => import("./review-CJC4qu11.js").then((e) => ({ default: e.Review }))), H = (e) => [...new Set(e.filter(Boolean))], ae = (e) => e.plan ? w(e) : y(e);
function oe(e) {
	return !o(e) || e.plan && E(e) || e.study && s(e) ? "quiet" : e.plan ? C(e) ? "amber" : "quiet" : e.study?.eligible ? e.close < (e.study.entryLow || e.study.low) ? "red" : f(e) ? "jade" : "soft" : "quiet";
}
function U(e) {
	let t = e.filter((e) => e.study), n = t.filter(s);
	return {
		suspended: n,
		missing: e.filter((e) => !h(e)),
		shut: t.filter((e) => e.note === "休市"),
		expired: t.length > 0 && n.length === t.length
	};
}
function W(e, t) {
	let n = e.filter((e) => e.study), r = n.filter((e) => o(e) && !s(e)), i = r.filter(t).length;
	return n.length ? r.length ? r.length < n.length ? i ? i + " · 部分" : "待核" : i : n.every(s) ? "待复核" : n.every((e) => e.note === "休市") ? "休市" : "待核" : "—";
}
function G() {
	return /* @__PURE__ */ (0, z.jsxs)("div", {
		className: "ds-panel unlock",
		children: [
			/* @__PURE__ */ (0, z.jsx)(j, { size: 20 }),
			/* @__PURE__ */ (0, z.jsx)("strong", { children: "在这台设备上解锁" }),
			/* @__PURE__ */ (0, z.jsx)("p", { children: "完整研究、持仓和复盘记录只在本机解密，解锁后自动返回。" }),
			/* @__PURE__ */ (0, z.jsxs)("a", {
				className: "ds-primary",
				href: O(),
				children: ["解锁并返回 ", /* @__PURE__ */ (0, z.jsx)(A, { size: 15 })]
			})
		]
	});
}
function K({ title: t, note: n, d: r }) {
	let { suspended: a, missing: o, expired: s, shut: c } = U(r.rows);
	return /* @__PURE__ */ (0, z.jsxs)(z.Fragment, { children: [
		/* @__PURE__ */ (0, z.jsxs)("div", {
			className: "ds-head",
			children: [/* @__PURE__ */ (0, z.jsxs)("div", { children: [/* @__PURE__ */ (0, z.jsx)("div", {
				className: "ds-kicker",
				children: n
			}), /* @__PURE__ */ (0, z.jsx)("h1", { children: t })] }), /* @__PURE__ */ (0, z.jsxs)("button", {
				className: "ds-refresh",
				onClick: r.refresh,
				disabled: r.busy,
				children: [/* @__PURE__ */ (0, z.jsx)(I, { size: 14 }), r.busy ? "核对中" : "检查更新"]
			})]
		}),
		/* @__PURE__ */ (0, z.jsxs)("div", {
			className: "ds-meta",
			children: [
				/* @__PURE__ */ (0, z.jsx)("span", { children: "收盘快照 · 非实时" }),
				["A", "HK"].map((t) => {
					let n = r.rows.filter((e) => i(e.symbol) === t);
					return n.length ? /* @__PURE__ */ (0, z.jsxs)("span", { children: [
						t === "A" ? "A 股" : "港股",
						" ",
						H(n.map((e) => e.tradeDate)).sort().join(" / "),
						" · ",
						e(t).label
					] }, t) : null;
				}),
				/* @__PURE__ */ (0, z.jsx)("span", {
					role: "status",
					children: r.message
				}),
				!T() && /* @__PURE__ */ (0, z.jsx)("a", {
					href: O(),
					children: "解锁持仓 ↗"
				})
			]
		}),
		r.error ? /* @__PURE__ */ (0, z.jsxs)("div", {
			className: "ds-alert",
			role: "alert",
			children: ["未取得完整数据，无法判断到价情况。", /* @__PURE__ */ (0, z.jsx)("button", {
				onClick: r.refresh,
				children: "重试"
			})]
		}) : null,
		(a.length > 0 || o.length > 0 || c.length > 0 || r.partial) && /* @__PURE__ */ (0, z.jsxs)("div", {
			className: "ds-alert",
			role: "status",
			children: [
				s ? "全部研究区间已到期或暂停，等待复核。" : a.length > 0 ? a.length + " 只研究区间已停用。" : "",
				o.length > 0 && o.length + " 只收盘或交易日待核。",
				c.length > 0 && c.length + " 只休市，保留上次收盘。",
				r.partial && "持仓未核实。",
				"仅统计可核实项目。"
			]
		})
	] });
}
function q({ row: e }) {
	let t = e.study;
	if (!t || s(e) || !o(e)) return null;
	let n = Math.min(t.low, e.close) * .97, r = Math.max(t.high, e.close) * 1.03, i = (e) => (e - n) * 100 / (r - n) + "%", a = (e, t) => ({
		left: i(e),
		width: i(t - e + n)
	});
	return /* @__PURE__ */ (0, z.jsxs)("div", {
		className: "ds-gauge",
		children: [/* @__PURE__ */ (0, z.jsxs)("div", { children: [
			/* @__PURE__ */ (0, z.jsx)("span", { style: a(t.low, t.high) }),
			t.entryLow != null && t.entryHigh != null && /* @__PURE__ */ (0, z.jsx)("b", { style: a(t.entryLow, t.entryHigh) }),
			/* @__PURE__ */ (0, z.jsx)("i", { style: { left: i(e.close) } })
		] }), /* @__PURE__ */ (0, z.jsxs)("small", { children: [
			"▏收盘 ",
			e.close,
			"　",
			/* @__PURE__ */ (0, z.jsx)("span", { children: "■ 观察" }),
			"　",
			t.entryLow != null && "■ 首笔模型"
		] })]
	});
}
function J({ f: e }) {
	return /* @__PURE__ */ (0, z.jsxs)("section", {
		className: "ds-evidence",
		children: [
			/* @__PURE__ */ (0, z.jsxs)("div", {
				className: "ds-facts",
				children: [
					/* @__PURE__ */ (0, z.jsxs)("span", { children: [
						e.date,
						" · ",
						e.price,
						" ",
						e.currency
					] }),
					/* @__PURE__ */ (0, z.jsxs)("span", { children: ["滚动 PE ", e.pe || "—"] }),
					/* @__PURE__ */ (0, z.jsxs)("span", { children: ["PB ", e.pb || "—"] }),
					/* @__PURE__ */ (0, z.jsxs)("span", { children: ["2027 预测 PE ", e.forward || "—"] }),
					/* @__PURE__ */ (0, z.jsxs)("span", { children: ["预期计入 ", e.priced || "待核"] }),
					/* @__PURE__ */ (0, z.jsx)("span", { children: e.pct ? "正 PE 分位 " + e.pct[0] + "% · " + e.pct[1] + " 天" : "历史分位待核" })
				]
			}),
			/* @__PURE__ */ (0, z.jsxs)("p", { children: [/* @__PURE__ */ (0, z.jsx)("b", { children: "业务与订单" }), e.evidence || e.thesis] }),
			/* @__PURE__ */ (0, z.jsxs)("p", { children: [
				/* @__PURE__ */ (0, z.jsx)("b", { children: "业绩" }),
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
			/* @__PURE__ */ (0, z.jsxs)("p", { children: [/* @__PURE__ */ (0, z.jsx)("b", { children: "估值判断" }), e.value] }),
			/* @__PURE__ */ (0, z.jsxs)("p", { children: [/* @__PURE__ */ (0, z.jsx)("b", { children: "下次核对" }), e.next] }),
			e.news && /* @__PURE__ */ (0, z.jsxs)("p", { children: [/* @__PURE__ */ (0, z.jsx)("b", { children: "公告记录" }), e.news] }),
			e.url?.startsWith("https://") && /* @__PURE__ */ (0, z.jsx)("a", {
				target: "_blank",
				rel: "noreferrer",
				href: e.url,
				children: "公司披露 ↗"
			}),
			"　",
			e.newsURL && /* @__PURE__ */ (0, z.jsx)("a", {
				target: "_blank",
				rel: "noreferrer",
				href: e.newsURL,
				children: "公告原文 ↗"
			})
		]
	});
}
function Y({ name: e }) {
	if (!e) return null;
	let t = e.match(/[\d]{5,6}\.(?:SZ|SH|HK)/)?.[0];
	return /* @__PURE__ */ (0, z.jsxs)("p", { children: ["主板候补　", t ? /* @__PURE__ */ (0, z.jsxs)("a", {
		href: l + "?view=research&q=" + t,
		children: [e, " ↗"]
	}) : e] });
}
function se({ r: e, f: t }) {
	let n = e.study, r = e.plan;
	return /* @__PURE__ */ (0, z.jsxs)("div", {
		className: "ds-body",
		children: [
			/* @__PURE__ */ (0, z.jsxs)("div", {
				className: "ds-facts",
				children: [
					/* @__PURE__ */ (0, z.jsx)("b", { children: e.industry }),
					/* @__PURE__ */ (0, z.jsxs)("span", { children: [
						e.tradeDate,
						" 收盘 ",
						e.close,
						" ",
						e.currency
					] }),
					n && /* @__PURE__ */ (0, z.jsxs)("span", { children: [
						n.permission,
						" · ",
						n.style,
						" · 行业内第 ",
						n.rank,
						" 名"
					] })
				]
			}),
			e.note && /* @__PURE__ */ (0, z.jsxs)("p", { children: ["保留原收盘 · ", e.note] }),
			r && /* @__PURE__ */ (0, z.jsxs)("section", {
				className: "watch-held",
				children: [
					/* @__PURE__ */ (0, z.jsx)("b", { children: E(e) ? "原计划已到期或暂停 · 仅回看" : u() < r.validOn ? "待生效 · 仅 " + r.validOn + " 有效" : w(e) + " · 计划日 " + r.validOn }),
					/* @__PURE__ */ (0, z.jsxs)("p", { children: [
						r.priority,
						" · 计划日 ",
						r.validOn
					] }),
					/* @__PURE__ */ (0, z.jsxs)("p", { children: [
						/* @__PURE__ */ (0, z.jsx)("b", { children: "减仓" }),
						r.reduce,
						"　",
						C(e) && x(e, "reduce")
					] }),
					/* @__PURE__ */ (0, z.jsx)("p", { children: r.trigger }),
					/* @__PURE__ */ (0, z.jsxs)("p", { children: [
						/* @__PURE__ */ (0, z.jsx)("b", { children: "回补" }),
						r.cover,
						"　",
						C(e) && x(e, "cover")
					] }),
					/* @__PURE__ */ (0, z.jsxs)("p", { children: [/* @__PURE__ */ (0, z.jsx)("b", { children: "做 T" }), r.t] }),
					/* @__PURE__ */ (0, z.jsxs)("p", { children: [/* @__PURE__ */ (0, z.jsx)("b", { children: "取消" }), r.cancel] }),
					/* @__PURE__ */ (0, z.jsxs)("details", { children: [
						/* @__PURE__ */ (0, z.jsx)("summary", { children: "加仓限制与经营条件" }),
						/* @__PURE__ */ (0, z.jsx)("p", { children: r.limit }),
						/* @__PURE__ */ (0, z.jsx)("p", { children: r.business }),
						/* @__PURE__ */ (0, z.jsx)("p", { children: r.guard })
					] }),
					e.symbol.endsWith(".HK") ? null : /* @__PURE__ */ (0, z.jsx)("a", {
						href: d + "h/?stock=" + e.symbol,
						children: "持仓详情与 K 线 ↗"
					})
				]
			}),
			n && /* @__PURE__ */ (0, z.jsxs)(z.Fragment, { children: [
				/* @__PURE__ */ (0, z.jsx)(q, { row: e }),
				/* @__PURE__ */ (0, z.jsxs)("p", { children: [
					/* @__PURE__ */ (0, z.jsx)("b", { children: s(e) ? "历史观察区间 · 已停用" : o(e) ? "观察区间" : "观察区间 · 收盘待核" }),
					n.watch,
					"　",
					n.distanceText
				] }),
				/* @__PURE__ */ (0, z.jsxs)("p", { children: [
					/* @__PURE__ */ (0, z.jsx)("b", { children: s(e) ? "历史首笔区间 · 已停用" : o(e) ? e.plan ? "原首笔模型 · 已持有" : n.eligible ? "首笔建仓" : "首笔模型 · 仅研究" : "首笔区间 · 收盘待核" }),
					n.entry,
					"　",
					n.entryHigh === null ? "" : n.entryDistanceText
				] }),
				!r && n.eligible && /* @__PURE__ */ (0, z.jsxs)("p", { children: [/* @__PURE__ */ (0, z.jsx)("b", { children: "从收盘价算" }), D(e)] }),
				/* @__PURE__ */ (0, z.jsxs)("p", { children: [/* @__PURE__ */ (0, z.jsx)("b", { children: "还需核实" }), n.check] }),
				/* @__PURE__ */ (0, z.jsx)(Y, { name: n.alternative }),
				/* @__PURE__ */ (0, z.jsxs)("p", { children: [
					"有效至 ",
					n.validThrough,
					" · 经营核对 ",
					n.businessDate,
					"　",
					/* @__PURE__ */ (0, z.jsx)("a", {
						href: n.businessEvidence,
						target: "_blank",
						rel: "noreferrer",
						children: "核验依据 ↗"
					})
				] }),
				/* @__PURE__ */ (0, z.jsx)("p", { children: n.review })
			] }),
			t && /* @__PURE__ */ (0, z.jsxs)("details", { children: [/* @__PURE__ */ (0, z.jsx)("summary", { children: "订单、业绩与估值" }), /* @__PURE__ */ (0, z.jsx)(J, { f: t })] })
		]
	});
}
function X({ r: e }) {
	return /* @__PURE__ */ (0, z.jsxs)("a", {
		className: "ds-mini",
		href: p(e.symbol),
		children: [
			/* @__PURE__ */ (0, z.jsxs)("div", { children: [/* @__PURE__ */ (0, z.jsx)("b", { children: e.name }), /* @__PURE__ */ (0, z.jsxs)("small", { children: [
				e.symbol,
				" · ",
				e.industry
			] })] }),
			/* @__PURE__ */ (0, z.jsxs)("div", { children: [/* @__PURE__ */ (0, z.jsx)("b", { children: e.plan ? ae(e) : D(e) }), /* @__PURE__ */ (0, z.jsxs)("small", { children: [
				"收盘 ",
				e.close,
				" ",
				e.currency,
				!e.plan && e.study?.entryHigh ? " · 上沿 " + e.study.entryHigh : ""
			] })] }),
			/* @__PURE__ */ (0, z.jsx)(te, { size: 16 })
		]
	});
}
var Z = (e) => e.plan ? E(e) || e.note ? 85 : e.plan.order : e.study?.eligible ? !o(e) || s(e) ? 80 : e.close < (e.study.entryLow || e.study.low) ? 10 : f(e, !0) ? 11 : f(e) ? 12 : v(e, !1) <= .0300001 ? 13 : 14 : 100;
function ce({ rows: e }) {
	let t = e.filter((e) => e.study && e.previous && o(e) && !s(e)), n = t.flatMap((e) => {
		let t = e.previous, n = e.study;
		if (!t.low || !t.high) return [];
		let r = t.low !== n.low || t.high !== n.high || t.entryLow !== n.entryLow || t.entryHigh !== n.entryHigh ? "区间有调整" : e.close < n.low && t.close >= t.low ? "跌破观察下沿" : f(e, !0) && t.entryLow && t.entryHigh && (t.close < t.entryLow || t.close > t.entryHigh) ? n.eligible && !e.plan ? "进入首笔区间 · 待核" : "进入参考区间" : f(e) && (t.close < t.low || t.close > t.high) ? "已回到观察区间" : !f(e) && t.close >= t.low && t.close <= t.high ? "离开观察区间" : "";
		return r ? [{
			r: e,
			kind: r
		}] : [];
	});
	return /* @__PURE__ */ (0, z.jsxs)("section", {
		className: "ds-panel latest",
		children: [/* @__PURE__ */ (0, z.jsxs)("div", {
			className: "ds-title",
			children: [/* @__PURE__ */ (0, z.jsx)("h2", { children: "与上次收盘相比" }), /* @__PURE__ */ (0, z.jsx)("a", {
				href: l + "?view=review",
				children: "公告与复盘 ↗"
			})]
		}), t.length ? /* @__PURE__ */ (0, z.jsxs)(z.Fragment, { children: [/* @__PURE__ */ (0, z.jsxs)("small", { children: [
			"可比较 ",
			t.length,
			" 只 · ",
			n.length,
			" 只变化"
		] }), n.map(({ r: e, kind: t }) => /* @__PURE__ */ (0, z.jsxs)("a", {
			className: "ds-mini",
			href: p(e.symbol),
			children: [/* @__PURE__ */ (0, z.jsxs)("b", { children: [
				e.name,
				" · ",
				e.symbol
			] }), /* @__PURE__ */ (0, z.jsxs)("span", { children: [t, " ↗"] })]
		}, e.symbol))] }) : /* @__PURE__ */ (0, z.jsx)("p", {
			className: "ds-note",
			children: "暂无可比的上次收盘。下一次有效更新后显示变化。"
		})]
	});
}
var le = (e) => !!(e.study && _(e) && e.close > e.study.high && v(e, !1) <= .0300001);
function ue({ d: e }) {
	let t = e.rows.filter((e) => e.plan), r = e.rows.filter(_), i = e.rows.filter((e) => e.study?.eligible && !e.plan), a = e.rows.filter((e) => e.study && !e.study.eligible), o = (e) => [...e].sort((e, t) => Z(e) - Z(t) || v(e, !0) - v(t, !0)), s = W(i, (e) => f(e, !0)), c = r.filter((e) => e.close < (e.study?.entryLow || e.study?.low || 0)), u = t.filter(C), { suspended: ee, missing: p, expired: m, shut: h } = U(e.rows), g = !!(ee.length || p.length || h.length || e.partial), y = [
		[
			"持仓计划",
			t.length || "—",
			t.length ? u.length + " 条处于交易时段" : "解锁查看",
			"held"
		],
		[
			"接近观察",
			W(i, le),
			"上沿外 3% 以内",
			"near"
		],
		[
			"主板观察区间内",
			W(i, (e) => f(e)),
			t.length ? "剔除已知持仓" : "持仓重合待核",
			"ready"
		],
		[
			"主板首笔区间内",
			s,
			"仍需核实条件",
			"first"
		],
		[
			"仅研究到价",
			W(a, (e) => f(e)),
			"受限或仅参考",
			"refIn"
		]
	], b = n(), x = o(r.filter((e) => f(e) || c.includes(e) || le(e))), S = t.slice().sort((e, t) => Number(C(t)) - Number(C(e)) || e.plan.order - t.plan.order);
	return /* @__PURE__ */ (0, z.jsxs)(z.Fragment, { children: [/* @__PURE__ */ (0, z.jsx)(K, {
		d: e,
		title: "今日关注",
		note: "投资观察　/　收盘速览"
	}), !!e.rows.length && /* @__PURE__ */ (0, z.jsxs)(z.Fragment, { children: [
		/* @__PURE__ */ (0, z.jsxs)("div", {
			className: "ds-flash",
			children: [/* @__PURE__ */ (0, z.jsx)(N, { size: 18 }), /* @__PURE__ */ (0, z.jsxs)("div", { children: [/* @__PURE__ */ (0, z.jsx)("b", { children: m ? "区间到期，先复核" : g ? "部分数据待核" : c.length ? c.length + " 只跌破下沿，先核风险" : s === 0 ? "主板暂无股票进入首笔区间" : s === "—" ? "暂无主板样本" : s + " 只进入首笔区间，条件待核" }), /* @__PURE__ */ (0, z.jsxs)("small", { children: [t.length ? u.length ? "盘中条件和送达状态请查看实际提醒。" : "当前没有处于交易时段的持仓计划。" : "请解锁后核对已有持仓。", "收盘到价不代表已触发或成交。"] })] })]
		}),
		/* @__PURE__ */ (0, z.jsx)("section", {
			className: "ds-metrics",
			children: y.map(([e, n, r, i], a) => /* @__PURE__ */ (0, z.jsxs)("a", {
				href: !a && !t.length ? O() : l + "?scope=" + i,
				children: [
					/* @__PURE__ */ (0, z.jsxs)("span", { children: [e, /* @__PURE__ */ (0, z.jsx)(A, { size: 14 })] }),
					/* @__PURE__ */ (0, z.jsx)("b", { children: n }),
					/* @__PURE__ */ (0, z.jsx)("small", { children: r })
				]
			}, i))
		}),
		/* @__PURE__ */ (0, z.jsxs)("div", {
			className: "ds-split",
			children: [/* @__PURE__ */ (0, z.jsxs)("section", {
				className: "ds-panel",
				children: [/* @__PURE__ */ (0, z.jsxs)("div", {
					className: "ds-title",
					children: [/* @__PURE__ */ (0, z.jsx)("h2", { children: "持仓风险与计划" }), /* @__PURE__ */ (0, z.jsx)("a", {
						href: t.length ? l + "?scope=held" : O(),
						children: "全部持仓 ↗"
					})]
				}), t.length ? /* @__PURE__ */ (0, z.jsx)(z.Fragment, { children: S.slice(0, 5).map((e) => /* @__PURE__ */ (0, z.jsx)(X, { r: e }, e.symbol)) }) : /* @__PURE__ */ (0, z.jsx)(G, {})]
			}), /* @__PURE__ */ (0, z.jsxs)("section", {
				className: "ds-panel",
				children: [/* @__PURE__ */ (0, z.jsxs)("div", {
					className: "ds-title",
					children: [/* @__PURE__ */ (0, z.jsx)("h2", { children: "主板复核顺序" }), /* @__PURE__ */ (0, z.jsx)("a", {
						href: l + "?scope=open&sort=entry",
						children: "查看全部 ↗"
					})]
				}), x.length ? x.slice(0, 5).map((e) => /* @__PURE__ */ (0, z.jsx)(X, { r: e }, e.symbol)) : /* @__PURE__ */ (0, z.jsx)("p", { children: g ? "完整判断需等待数据复核。" : "暂无接近观察区间的主板股。" })]
			})]
		}),
		/* @__PURE__ */ (0, z.jsx)(ce, { rows: e.rows }),
		!!e.recent?.length && /* @__PURE__ */ (0, z.jsxs)("section", {
			className: "ds-panel today-news",
			children: [/* @__PURE__ */ (0, z.jsxs)("div", {
				className: "ds-title",
				children: [/* @__PURE__ */ (0, z.jsx)("h2", { children: "最近公告与判断记录" }), /* @__PURE__ */ (0, z.jsx)("a", {
					href: l + "?view=review",
					children: "全部复盘 ↗"
				})]
			}), e.recent.map((t) => /* @__PURE__ */ (0, z.jsxs)("a", {
				className: "ds-mini",
				href: l + "?view=review&event=" + encodeURIComponent(t.id),
				children: [/* @__PURE__ */ (0, z.jsxs)("div", { children: [/* @__PURE__ */ (0, z.jsxs)("b", { children: [
					e.rows.find((e) => e.symbol === t.symbol)?.name,
					"（",
					t.symbol,
					"）"
				] }), /* @__PURE__ */ (0, z.jsxs)("small", { children: [
					t.time,
					" · ",
					t.title
				] })] }), /* @__PURE__ */ (0, z.jsx)(te, { size: 16 })]
			}, t.id))]
		}),
		/* @__PURE__ */ (0, z.jsxs)("section", {
			className: "ds-panel",
			children: [
				/* @__PURE__ */ (0, z.jsxs)("div", {
					className: "ds-title",
					children: [/* @__PURE__ */ (0, z.jsx)("h2", { children: "市场判断" }), /* @__PURE__ */ (0, z.jsx)("a", {
						href: l + "?view=research",
						children: "行业排名 ↗"
					})]
				}),
				/* @__PURE__ */ (0, z.jsx)("p", { children: b ? b.date + "　" + b.summary : "观点未载入，请核对来源。" }),
				/* @__PURE__ */ (0, z.jsx)("a", {
					href: d + "#industry",
					children: "行业强弱与轮动 →"
				})
			]
		})
	] })] });
}
function Q({ name: e, v: t, change: n, options: r }) {
	return /* @__PURE__ */ (0, z.jsxs)("label", { children: [e, /* @__PURE__ */ (0, z.jsx)("select", {
		value: t,
		onChange: (e) => n(e.target.value),
		children: Object.entries(r).map(([e, t]) => /* @__PURE__ */ (0, z.jsx)("option", {
			value: e,
			children: t
		}, e))
	})] });
}
var $ = (e, t) => Object.fromEntries([["", e], ...H(t).map((e) => [e, e])]);
function de({ d: e }) {
	let n = e.rows, r = [
		"q",
		"sector",
		"scope",
		"sort"
	].some((e) => b.has(e)), i = (e) => r ? b.get(e) || "" : null, [a, c] = t("sort", "priority", r ? b.get("sort") || "priority" : null), [u, d] = t("scope", "", i("scope")), [p, h] = t("industry", "", i("sector")), [y, S] = t("q", "", i("q")), [w, T] = t("style", "", i("style")), [E, O] = t("board", "", i("perm")), [k, A] = t("view", "list"), [j, M] = R.useState(!1), [N, P] = t("tVerify", "", i("verify")), ne = {
		held: (e) => !!e.plan,
		eligible: ee,
		open: _,
		research: (e) => !!e.study,
		inside: (e) => f(e),
		ready: (e) => _(e) && f(e),
		first: (e) => _(e) && f(e, !0),
		refIn: (e) => !e.study?.eligible && f(e),
		near: le,
		only: (e) => !!e.study && !e.study.eligible
	}, F = (e) => a === "rank" ? e.study?.rank ?? 99 : a === "risk" ? e.plan?.order ?? 99 : a === "priority" ? Z(e) : v(e, a === "entry"), I = n.filter((e) => (!p || e.industry === p) && (!u || ne[u]?.(e)) && (!w || e.study?.style === w) && (!N || e.study?.style === "兑现待验证") && (!E || g(e.symbol) === E) && (e.name + e.symbol).toLowerCase().includes(y.trim().toLowerCase())).sort((e, t) => (a === "rank" ? e.industry.localeCompare(t.industry, "zh") : 0) || F(e) - F(t) || Z(e) - Z(t) || v(e, !0) - v(t, !0) || e.symbol.localeCompare(t.symbol)), L = () => {
		for (let e of [
			T,
			O,
			S,
			h,
			d,
			P
		]) e("");
		if (c("priority"), M(!1), r) {
			for (let e of [
				"scope",
				"industry",
				"q",
				"style",
				"board",
				"sort",
				"tVerify"
			]) sessionStorage.removeItem("desk.v3." + e);
			location.replace(location.pathname);
		}
	}, B = k === "grid", V = I.filter((e) => e.study?.eligible && !e.plan), H = {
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
		u ? H[u] : "",
		p,
		E,
		w,
		N ? "业绩待验证" : "",
		y
	].filter(Boolean), q = (e) => {
		d(e), e === "held" && (T(""), P(""));
	}, J = n.some((e) => e.plan), Y = I.filter((e) => e.plan).length, X = U(n), ce = X.missing.length || X.suspended.length || X.shut.length;
	return /* @__PURE__ */ (0, z.jsxs)(z.Fragment, { children: [/* @__PURE__ */ (0, z.jsx)(K, {
		title: "建仓与持仓跟踪",
		note: "A 股与港股　/　机会跟踪",
		d: e
	}), n.length > 0 && /* @__PURE__ */ (0, z.jsxs)(z.Fragment, { children: [
		/* @__PURE__ */ (0, z.jsxs)("div", {
			className: "quick-filter",
			children: [
				/* @__PURE__ */ (0, z.jsx)("div", {
					className: "pills",
					"aria-label": "快捷范围",
					children: [
						"",
						"held",
						"ready",
						"first",
						"near",
						"only"
					].map((e, t) => /* @__PURE__ */ (0, z.jsxs)("button", {
						"aria-pressed": e === u,
						onClick: () => q(e),
						children: [/* @__PURE__ */ (0, z.jsx)("span", {
							className: "full-pill",
							children: [
								"全部",
								"持仓",
								"观察到价",
								"首笔到价",
								"接近观察",
								"仅研究"
							][t]
						}), /* @__PURE__ */ (0, z.jsx)("span", {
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
				/* @__PURE__ */ (0, z.jsxs)("div", {
					className: "searchline",
					children: [/* @__PURE__ */ (0, z.jsx)("input", {
						"aria-label": "搜索股票",
						value: y,
						onChange: (e) => S(e.target.value),
						placeholder: "名称或代码"
					}), /* @__PURE__ */ (0, z.jsxs)("button", {
						"aria-expanded": j,
						onClick: () => M(!j),
						children: [
							j ? "收起" : "更多筛选",
							" ",
							j ? "⌃" : "⌄"
						]
					})]
				}),
				/* @__PURE__ */ (0, z.jsxs)("div", {
					className: "ds-controls expandable " + (j ? "show" : ""),
					children: [
						/* @__PURE__ */ (0, z.jsx)(Q, {
							name: "排序",
							v: a,
							change: c,
							options: m
						}),
						/* @__PURE__ */ (0, z.jsx)(Q, {
							name: "范围",
							v: u,
							change: q,
							options: H
						}),
						/* @__PURE__ */ (0, z.jsx)(Q, {
							name: "行业",
							v: p,
							change: h,
							options: $("全部行业", n.map((e) => e.industry))
						}),
						/* @__PURE__ */ (0, z.jsx)(Q, {
							name: "市场与类型",
							v: E,
							change: O,
							options: $("全部市场", n.map((e) => g(e.symbol)))
						}),
						u !== "held" && /* @__PURE__ */ (0, z.jsxs)(z.Fragment, { children: [/* @__PURE__ */ (0, z.jsx)(Q, {
							name: "投资风格",
							v: w,
							change: (e) => {
								T(e), e && P("");
							},
							options: $("全部风格", n.map((e) => e.study?.style || "").filter((e) => e !== "兑现待验证"))
						}), /* @__PURE__ */ (0, z.jsxs)("label", {
							className: "pending",
							children: [/* @__PURE__ */ (0, z.jsx)("input", {
								type: "checkbox",
								checked: !!N,
								onChange: (e) => {
									P(e.target.checked ? "1" : ""), T("");
								}
							}), "仅看业绩待验证"]
						})] })
					]
				}),
				/* @__PURE__ */ (0, z.jsxs)("div", {
					className: "ds-tools",
					children: [
						/* @__PURE__ */ (0, z.jsxs)("b", { children: [
							I.length,
							" / ",
							n.length,
							" 只"
						] }),
						/* @__PURE__ */ (0, z.jsx)("button", {
							onClick: L,
							children: r ? "显示全部" : "清空筛选"
						}),
						/* @__PURE__ */ (0, z.jsxs)("button", {
							"aria-pressed": !B,
							onClick: () => A("list"),
							children: [/* @__PURE__ */ (0, z.jsx)(ie, { size: 15 }), "列表"]
						}),
						/* @__PURE__ */ (0, z.jsxs)("button", {
							"aria-pressed": B,
							onClick: () => A("grid"),
							children: [/* @__PURE__ */ (0, z.jsx)(re, { size: 15 }), "卡片"]
						})
					]
				}),
				!!(G.length || a !== "priority") && /* @__PURE__ */ (0, z.jsx)("div", {
					className: "applied",
					children: [...G, a === "priority" ? "" : m[a]].filter(Boolean).join(" · ")
				})
			]
		}),
		I.length > 0 && /* @__PURE__ */ (0, z.jsxs)("div", {
			className: "compact-count",
			children: [
				"主板观察 ",
				/* @__PURE__ */ (0, z.jsx)("b", { children: W(V, (e) => f(e)) }),
				"　首笔 ",
				/* @__PURE__ */ (0, z.jsx)("b", { children: W(V, (e) => f(e, !0)) }),
				"　仅研究到价 ",
				/* @__PURE__ */ (0, z.jsx)("b", { children: W(I.filter((e) => !e.study?.eligible), (e) => f(e)) }),
				"　持仓 ",
				/* @__PURE__ */ (0, z.jsx)("b", { children: J ? Y : "—" })
			]
		}),
		!I.length && !e.busy && /* @__PURE__ */ (0, z.jsx)("p", {
			className: "ds-panel",
			children: u === "held" && !J ? "持仓需先解锁。" : ce && [
				"first",
				"inside",
				"ready",
				"near",
				"open",
				"eligible",
				"refIn"
			].includes(u) ? "区间或行情尚待核实，当前筛选结果不完整。" : "没有符合条件的股票，试试清空筛选。"
		}),
		/* @__PURE__ */ (0, z.jsxs)("div", {
			className: B ? "ds-cards" : "ds-panel ds-list",
			children: [!B && /* @__PURE__ */ (0, z.jsxs)("div", {
				className: "ds-line ds-headrow",
				children: [
					/* @__PURE__ */ (0, z.jsx)("span", { children: "股票 / 代码" }),
					/* @__PURE__ */ (0, z.jsx)("span", { children: "行业 / 风格" }),
					/* @__PURE__ */ (0, z.jsx)("span", { children: "收盘" }),
					/* @__PURE__ */ (0, z.jsx)("span", { children: "观察 / 减仓" }),
					/* @__PURE__ */ (0, z.jsx)("span", { children: "首笔 / 回补" }),
					/* @__PURE__ */ (0, z.jsx)("span", { children: "当前状态" })
				]
			}), I.map((t) => {
				let n = t.study, r = t.plan, i = e.hub?.stocks.find((e) => e.symbol === t.symbol), a = /* @__PURE__ */ (0, z.jsxs)("div", {
					className: "ds-line",
					children: [
						/* @__PURE__ */ (0, z.jsxs)("span", { children: [/* @__PURE__ */ (0, z.jsx)("b", { children: t.name }), /* @__PURE__ */ (0, z.jsxs)("small", { children: [t.symbol, /* @__PURE__ */ (0, z.jsxs)("i", {
							className: "ds-phone",
							children: [
								t.industry,
								" · ",
								n?.style || g(t.symbol)
							]
						})] })] }),
						/* @__PURE__ */ (0, z.jsxs)("span", { children: [t.industry, /* @__PURE__ */ (0, z.jsx)("small", { children: n?.style || g(t.symbol) })] }),
						/* @__PURE__ */ (0, z.jsxs)("span", { children: [/* @__PURE__ */ (0, z.jsxs)("b", { children: [/* @__PURE__ */ (0, z.jsx)("i", {
							className: "phone-unit",
							children: t.currency === "港元" ? "HK$" : "¥"
						}), t.close] }), /* @__PURE__ */ (0, z.jsxs)("small", { children: [/* @__PURE__ */ (0, z.jsxs)("span", {
							className: "wide-currency",
							children: [t.currency, " · "]
						}), t.tradeDate.slice(5)] })] }),
						r ? ["reduce", "cover"].map((e) => /* @__PURE__ */ (0, z.jsxs)("span", { children: [e === "reduce" ? "减仓" : "回补", /* @__PURE__ */ (0, z.jsx)("small", { children: C(t) ? x(t, e) : "计划日 " + r.validOn.slice(5) })] }, e)) : ["watch", "entry"].map((e) => /* @__PURE__ */ (0, z.jsxs)("span", { children: [s(t) || !o(t) ? "待复核" : n?.[e], /* @__PURE__ */ (0, z.jsx)("small", { children: !s(t) && o(t) && (e === "watch" ? n?.distanceText : D(t)) })] }, e)),
						/* @__PURE__ */ (0, z.jsxs)("span", { children: [
							/* @__PURE__ */ (0, z.jsx)("em", {
								className: "ds-tag " + oe(t),
								children: ae(t)
							}),
							!r && n?.eligible && /* @__PURE__ */ (0, z.jsxs)("small", {
								className: "ds-phone",
								children: [n.entryHigh && !s(t) && o(t) && /* @__PURE__ */ (0, z.jsxs)("span", {
									className: "limit-price",
									children: ["首笔上沿 ", n.entryHigh]
								}), D(t)]
							}),
							/* @__PURE__ */ (0, z.jsx)(te, { size: 14 })
						] })
					]
				});
				return /* @__PURE__ */ (0, z.jsx)("article", {
					"data-code": t.symbol,
					children: /* @__PURE__ */ (0, z.jsxs)("details", {
						open: I.length === 1 || void 0,
						children: [/* @__PURE__ */ (0, z.jsxs)("summary", { children: [
							a,
							B && n && !r && /* @__PURE__ */ (0, z.jsxs)("div", {
								className: "grid-note",
								children: [
									"观察 ",
									n.watch,
									" · 首笔 ",
									n.entry,
									" · ",
									D(t)
								]
							}),
							B && r && /* @__PURE__ */ (0, z.jsxs)("div", {
								className: "grid-note",
								children: [
									r.priority,
									" · 计划日 ",
									r.validOn
								]
							})
						] }), /* @__PURE__ */ (0, z.jsx)(se, {
							r: t,
							f: i
						})]
					}, k + "-" + (I.length === 1))
				}, t.symbol);
			})]
		}),
		/* @__PURE__ */ (0, z.jsxs)("details", {
			className: "ds-note",
			children: [
				/* @__PURE__ */ (0, z.jsx)("summary", { children: "查看跟踪规则与研究排名" }),
				/* @__PURE__ */ (0, z.jsx)("p", { children: "主板到价排除已解锁的持仓。收盘未更新、休市和停用的区间不参与到价统计。回落幅度以收盘价为基数，高于上沿的幅度以上沿为基数。到价后仍要核对经营、止跌、公告和预算。回补须有同账户减仓记录。" }),
				/* @__PURE__ */ (0, z.jsx)("a", {
					href: l + "?view=research",
					children: "四榜对照 ↗"
				})
			]
		})
	] })] });
}
function fe(e) {
	let t = R.useRef(!1);
	R.useLayoutEffect(() => {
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
	}, [e]), R.useEffect(() => {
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
function pe({ home: e = !1 }) {
	let t = b.get("view"), n = c(!e && t !== "today");
	return fe(n.rows.length > 0 && t !== "review" && t !== "research"), /* @__PURE__ */ (0, z.jsx)("main", {
		className: "ds-main",
		children: e || t === "today" ? /* @__PURE__ */ (0, z.jsx)(ue, { d: n }) : t === "research" ? /* @__PURE__ */ (0, z.jsx)(R.Suspense, {
			fallback: /* @__PURE__ */ (0, z.jsx)("p", { children: "正在打开研究榜…" }),
			children: /* @__PURE__ */ (0, z.jsx)(B, { d: n })
		}) : t === "review" ? /* @__PURE__ */ (0, z.jsx)(R.Suspense, {
			fallback: /* @__PURE__ */ (0, z.jsx)("p", { children: "正在打开复盘…" }),
			children: /* @__PURE__ */ (0, z.jsx)(V, { ...n })
		}) : /* @__PURE__ */ (0, z.jsx)(de, { d: n })
	});
}
export { Q as a, H as c, pe as i, fe as l, J as n, G as o, K as r, $ as s, Y as t };
