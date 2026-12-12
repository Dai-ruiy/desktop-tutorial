import { n as e } from "./rolldown-runtime-CYdcPHCu.js";
import { A as t, C as n, D as r, E as i, M as a, N as o, O as s, P as c, S as l, T as u, _ as d, a as f, b as p, c as ee, d as m, f as h, g, i as _, k as v, l as y, m as b, n as x, s as S, t as C, u as w, v as T, w as E, y as D } from "./jsx-runtime-BrO8z7I2.js";
import { i as O } from "./access-CBx4oLs8.js";
import { t as k } from "./createLucideIcon-CPzdrEcD.js";
import { n as A, t as j } from "./lock-keyhole-D4U2CEpv.js";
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
var ie = k(L), R = /* @__PURE__ */ e(c()), z = C(), B = R.lazy(() => import("./research-Dx-ZoKOx.js")), V = R.lazy(() => import("./review-PAM84rVI.js").then((e) => ({ default: e.Review }))), H = (e) => [...new Set(e.filter(Boolean))], ae = (e) => e.plan ? T(e) : b(e);
function oe(e) {
	return !v(e) || e.plan && l(e) || e.study && n(e) ? "quiet" : e.plan ? w(e) ? "amber" : "quiet" : e.study?.eligible ? e.close < (e.study.entryLow || e.study.low) ? "red" : m(e) ? "jade" : "soft" : "quiet";
}
function U(e) {
	let t = e.filter((e) => e.study), r = t.filter(n);
	return {
		suspended: r,
		missing: e.filter((e) => !_(e)),
		shut: t.filter((e) => e.note === "休市"),
		expired: t.length > 0 && r.length === t.length
	};
}
function W(e, t) {
	let r = e.filter((e) => e.study), i = r.filter((e) => v(e) && !n(e)), a = i.filter(t).length;
	return r.length ? i.length ? i.length < r.length ? a ? a + " · 部分" : "待核" : a : r.every(n) ? "待复核" : r.every((e) => e.note === "休市") ? "休市" : "待核" : "—";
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
function K({ title: e, note: t, d: n }) {
	let { suspended: r, missing: i, expired: a, shut: s } = U(n.rows);
	return /* @__PURE__ */ (0, z.jsxs)(z.Fragment, { children: [
		/* @__PURE__ */ (0, z.jsxs)("div", {
			className: "ds-head",
			children: [/* @__PURE__ */ (0, z.jsxs)("div", { children: [/* @__PURE__ */ (0, z.jsx)("div", {
				className: "ds-kicker",
				children: t
			}), /* @__PURE__ */ (0, z.jsx)("h1", { children: e })] }), /* @__PURE__ */ (0, z.jsxs)("button", {
				className: "ds-refresh",
				onClick: n.refresh,
				disabled: n.busy,
				children: [/* @__PURE__ */ (0, z.jsx)(I, { size: 14 }), n.busy ? "核对中" : "检查更新"]
			})]
		}),
		/* @__PURE__ */ (0, z.jsxs)("div", {
			className: "ds-meta",
			children: [
				/* @__PURE__ */ (0, z.jsx)("span", { children: "收盘快照 · 非实时" }),
				["A", "HK"].map((e) => {
					let t = n.rows.filter((t) => o(t.symbol) === e);
					return t.length ? /* @__PURE__ */ (0, z.jsxs)("span", { children: [
						e === "A" ? "A 股" : "港股",
						" ",
						H(t.map((e) => e.tradeDate)).sort().join(" / "),
						" · ",
						E(e).label
					] }, e) : null;
				}),
				/* @__PURE__ */ (0, z.jsx)("span", {
					role: "status",
					children: n.message
				}),
				!u() && /* @__PURE__ */ (0, z.jsx)("a", {
					href: O(),
					children: "解锁持仓 ↗"
				})
			]
		}),
		n.error ? /* @__PURE__ */ (0, z.jsxs)("div", {
			className: "ds-alert",
			role: "alert",
			children: ["未取得完整数据，无法判断到价情况。", /* @__PURE__ */ (0, z.jsx)("button", {
				onClick: n.refresh,
				children: "重试"
			})]
		}) : null,
		(r.length > 0 || i.length > 0 || s.length > 0 || n.partial) && /* @__PURE__ */ (0, z.jsxs)("div", {
			className: "ds-alert",
			role: "status",
			children: [
				a ? "全部研究区间已到期或暂停，等待复核。" : r.length > 0 ? r.length + " 只研究区间已停用。" : "",
				i.length > 0 && i.length + " 只收盘或交易日待核。",
				s.length > 0 && s.length + " 只休市，保留上次收盘。",
				n.partial && "持仓未核实。",
				"仅统计可核实项目。"
			]
		})
	] });
}
function q({ row: e }) {
	let t = e.study;
	if (!t || n(e) || !v(e)) return null;
	let r = Math.min(t.low, e.close) * .97, i = Math.max(t.high, e.close) * 1.03, a = (e) => (e - r) * 100 / (i - r) + "%", o = (e, t) => ({
		left: a(e),
		width: a(t - e + r)
	});
	return /* @__PURE__ */ (0, z.jsxs)("div", {
		className: "ds-gauge",
		children: [/* @__PURE__ */ (0, z.jsxs)("div", { children: [
			/* @__PURE__ */ (0, z.jsx)("span", { style: o(t.low, t.high) }),
			t.entryLow != null && t.entryHigh != null && /* @__PURE__ */ (0, z.jsx)("b", { style: o(t.entryLow, t.entryHigh) }),
			/* @__PURE__ */ (0, z.jsx)("i", { style: { left: a(e.close) } })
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
		href: d + "?view=research&q=" + t,
		children: [e, " ↗"]
	}) : e] });
}
function se({ r: e, f: t }) {
	let r = e.study, i = e.plan;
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
					r && /* @__PURE__ */ (0, z.jsxs)("span", { children: [
						r.permission,
						" · ",
						r.style,
						" · 行业内第 ",
						r.rank,
						" 名"
					] })
				]
			}),
			e.note && /* @__PURE__ */ (0, z.jsxs)("p", { children: ["保留原收盘 · ", e.note] }),
			i && /* @__PURE__ */ (0, z.jsxs)("section", {
				className: "watch-held",
				children: [
					/* @__PURE__ */ (0, z.jsx)("b", { children: l(e) ? "原计划已到期或暂停 · 仅回看" : f() < i.validOn ? "待生效 · 仅 " + i.validOn + " 有效" : T(e) + " · 计划日 " + i.validOn }),
					/* @__PURE__ */ (0, z.jsxs)("p", { children: [
						i.priority,
						" · 计划日 ",
						i.validOn
					] }),
					/* @__PURE__ */ (0, z.jsxs)("p", { children: [
						/* @__PURE__ */ (0, z.jsx)("b", { children: "减仓" }),
						i.reduce,
						"　",
						w(e) && S(e, "reduce")
					] }),
					/* @__PURE__ */ (0, z.jsx)("p", { children: i.trigger }),
					/* @__PURE__ */ (0, z.jsxs)("p", { children: [
						/* @__PURE__ */ (0, z.jsx)("b", { children: "回补" }),
						i.cover,
						"　",
						w(e) && S(e, "cover")
					] }),
					/* @__PURE__ */ (0, z.jsxs)("p", { children: [/* @__PURE__ */ (0, z.jsx)("b", { children: "做 T" }), i.t] }),
					/* @__PURE__ */ (0, z.jsxs)("p", { children: [/* @__PURE__ */ (0, z.jsx)("b", { children: "取消" }), i.cancel] }),
					/* @__PURE__ */ (0, z.jsxs)("details", { children: [
						/* @__PURE__ */ (0, z.jsx)("summary", { children: "加仓限制与经营条件" }),
						/* @__PURE__ */ (0, z.jsx)("p", { children: i.limit }),
						/* @__PURE__ */ (0, z.jsx)("p", { children: i.business }),
						/* @__PURE__ */ (0, z.jsx)("p", { children: i.guard })
					] }),
					e.symbol.endsWith(".HK") ? null : /* @__PURE__ */ (0, z.jsx)("a", {
						href: p + "h/?stock=" + e.symbol,
						children: "持仓详情与 K 线 ↗"
					})
				]
			}),
			r && /* @__PURE__ */ (0, z.jsxs)(z.Fragment, { children: [
				/* @__PURE__ */ (0, z.jsx)(q, { row: e }),
				/* @__PURE__ */ (0, z.jsxs)("p", { children: [
					/* @__PURE__ */ (0, z.jsx)("b", { children: n(e) ? "历史观察区间 · 已停用" : v(e) ? "观察区间" : "观察区间 · 收盘待核" }),
					r.watch,
					"　",
					r.distanceText
				] }),
				/* @__PURE__ */ (0, z.jsxs)("p", { children: [
					/* @__PURE__ */ (0, z.jsx)("b", { children: n(e) ? "历史首笔区间 · 已停用" : v(e) ? e.plan ? "原首笔模型 · 已持有" : r.eligible ? "首笔建仓" : "首笔模型 · 仅研究" : "首笔区间 · 收盘待核" }),
					r.entry,
					"　",
					r.entryHigh === null ? "" : r.entryDistanceText
				] }),
				!i && r.eligible && /* @__PURE__ */ (0, z.jsxs)("p", { children: [/* @__PURE__ */ (0, z.jsx)("b", { children: "从收盘价算" }), D(e)] }),
				/* @__PURE__ */ (0, z.jsxs)("p", { children: [/* @__PURE__ */ (0, z.jsx)("b", { children: "还需核实" }), r.check] }),
				/* @__PURE__ */ (0, z.jsx)(Y, { name: r.alternative }),
				/* @__PURE__ */ (0, z.jsxs)("p", { children: [
					"有效至 ",
					r.validThrough,
					" · 经营核对 ",
					r.businessDate,
					"　",
					/* @__PURE__ */ (0, z.jsx)("a", {
						href: r.businessEvidence,
						target: "_blank",
						rel: "noreferrer",
						children: "核验依据 ↗"
					})
				] }),
				/* @__PURE__ */ (0, z.jsx)("p", { children: r.review })
			] }),
			t && /* @__PURE__ */ (0, z.jsxs)("details", { children: [/* @__PURE__ */ (0, z.jsx)("summary", { children: "订单、业绩与估值" }), /* @__PURE__ */ (0, z.jsx)(J, { f: t })] })
		]
	});
}
function X({ r: e }) {
	return /* @__PURE__ */ (0, z.jsxs)("a", {
		className: "ds-mini",
		href: h(e.symbol),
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
var Z = (e) => e.plan ? l(e) || e.note ? 85 : e.plan.order : e.study?.eligible ? !v(e) || n(e) ? 80 : e.close < (e.study.entryLow || e.study.low) ? 10 : m(e, !0) ? 11 : m(e) ? 12 : y(e, !1) <= .0300001 ? 13 : 14 : 100;
function ce({ rows: e }) {
	let t = e.filter((e) => e.study && e.previous && v(e) && !n(e)), r = t.flatMap((e) => {
		let t = e.previous, n = e.study;
		if (!t.low || !t.high) return [];
		let r = t.low !== n.low || t.high !== n.high || t.entryLow !== n.entryLow || t.entryHigh !== n.entryHigh ? "区间有调整" : e.close < n.low && t.close >= t.low ? "跌破观察下沿" : m(e, !0) && t.entryLow && t.entryHigh && (t.close < t.entryLow || t.close > t.entryHigh) ? n.eligible && !e.plan ? "进入首笔区间 · 待核" : "进入参考区间" : m(e) && (t.close < t.low || t.close > t.high) ? "已回到观察区间" : !m(e) && t.close >= t.low && t.close <= t.high ? "离开观察区间" : "";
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
				href: d + "?view=review",
				children: "公告与复盘 ↗"
			})]
		}), t.length ? /* @__PURE__ */ (0, z.jsxs)(z.Fragment, { children: [/* @__PURE__ */ (0, z.jsxs)("small", { children: [
			"可比较 ",
			t.length,
			" 只 · ",
			r.length,
			" 只变化"
		] }), r.map(({ r: e, kind: t }) => /* @__PURE__ */ (0, z.jsxs)("a", {
			className: "ds-mini",
			href: h(e.symbol),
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
var le = (e) => !!(e.study && t(e) && e.close > e.study.high && y(e, !1) <= .0300001);
function ue({ d: e }) {
	let n = e.rows.filter((e) => e.plan), i = e.rows.filter(t), a = e.rows.filter((e) => e.study?.eligible && !e.plan), o = e.rows.filter((e) => e.study && !e.study.eligible), s = (e) => [...e].sort((e, t) => Z(e) - Z(t) || y(e, !0) - y(t, !0)), c = W(a, (e) => m(e, !0)), l = i.filter((e) => e.close < (e.study?.entryLow || e.study?.low || 0)), u = n.filter(w), { suspended: f, missing: ee, expired: h, shut: g } = U(e.rows), _ = !!(f.length || ee.length || g.length || e.partial), v = [
		[
			"持仓计划",
			n.length || "—",
			n.length ? u.length + " 条处于交易时段" : "解锁查看",
			"held"
		],
		[
			"接近观察",
			W(a, le),
			"上沿外 3% 以内",
			"near"
		],
		[
			"主板观察区间内",
			W(a, (e) => m(e)),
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
			W(o, (e) => m(e)),
			"受限或仅参考",
			"refIn"
		]
	], b = r(), x = s(i.filter((e) => m(e) || l.includes(e) || le(e))), S = n.slice().sort((e, t) => Number(w(t)) - Number(w(e)) || e.plan.order - t.plan.order);
	return /* @__PURE__ */ (0, z.jsxs)(z.Fragment, { children: [/* @__PURE__ */ (0, z.jsx)(K, {
		d: e,
		title: "今日关注",
		note: "投资观察　/　收盘速览"
	}), !!e.rows.length && /* @__PURE__ */ (0, z.jsxs)(z.Fragment, { children: [
		/* @__PURE__ */ (0, z.jsxs)("div", {
			className: "ds-flash",
			children: [/* @__PURE__ */ (0, z.jsx)(N, { size: 18 }), /* @__PURE__ */ (0, z.jsxs)("div", { children: [/* @__PURE__ */ (0, z.jsx)("b", { children: h ? "区间到期，先复核" : _ ? "部分数据待核" : l.length ? l.length + " 只跌破下沿，先核风险" : c === 0 ? "主板暂无股票进入首笔区间" : c === "—" ? "暂无主板样本" : c + " 只进入首笔区间，条件待核" }), /* @__PURE__ */ (0, z.jsxs)("small", { children: [n.length ? u.length ? "盘中条件和送达状态请查看实际提醒。" : "当前没有处于交易时段的持仓计划。" : "请解锁后核对已有持仓。", "收盘到价不代表已触发或成交。"] })] })]
		}),
		/* @__PURE__ */ (0, z.jsx)("section", {
			className: "ds-metrics",
			children: v.map(([e, t, r, i], a) => /* @__PURE__ */ (0, z.jsxs)("a", {
				href: !a && !n.length ? O() : d + "?scope=" + i,
				children: [
					/* @__PURE__ */ (0, z.jsxs)("span", { children: [e, /* @__PURE__ */ (0, z.jsx)(A, { size: 14 })] }),
					/* @__PURE__ */ (0, z.jsx)("b", { children: t }),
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
						href: n.length ? d + "?scope=held" : O(),
						children: "全部持仓 ↗"
					})]
				}), n.length ? /* @__PURE__ */ (0, z.jsx)(z.Fragment, { children: S.slice(0, 5).map((e) => /* @__PURE__ */ (0, z.jsx)(X, { r: e }, e.symbol)) }) : /* @__PURE__ */ (0, z.jsx)(G, {})]
			}), /* @__PURE__ */ (0, z.jsxs)("section", {
				className: "ds-panel",
				children: [/* @__PURE__ */ (0, z.jsxs)("div", {
					className: "ds-title",
					children: [/* @__PURE__ */ (0, z.jsx)("h2", { children: "主板复核顺序" }), /* @__PURE__ */ (0, z.jsx)("a", {
						href: d + "?scope=open&sort=entry",
						children: "查看全部 ↗"
					})]
				}), x.length ? x.slice(0, 5).map((e) => /* @__PURE__ */ (0, z.jsx)(X, { r: e }, e.symbol)) : /* @__PURE__ */ (0, z.jsx)("p", { children: _ ? "完整判断需等待数据复核。" : "暂无接近观察区间的主板股。" })]
			})]
		}),
		/* @__PURE__ */ (0, z.jsx)(ce, { rows: e.rows }),
		!!e.recent?.length && /* @__PURE__ */ (0, z.jsxs)("section", {
			className: "ds-panel today-news",
			children: [/* @__PURE__ */ (0, z.jsxs)("div", {
				className: "ds-title",
				children: [/* @__PURE__ */ (0, z.jsx)("h2", { children: "最近公告与判断记录" }), /* @__PURE__ */ (0, z.jsx)("a", {
					href: d + "?view=review",
					children: "全部复盘 ↗"
				})]
			}), e.recent.map((t) => /* @__PURE__ */ (0, z.jsxs)("a", {
				className: "ds-mini",
				href: d + "?view=review&event=" + encodeURIComponent(t.id),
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
						href: d + "?view=research",
						children: "行业排名 ↗"
					})]
				}),
				/* @__PURE__ */ (0, z.jsx)("p", { children: b ? b.date + "　" + b.summary : "观点未载入，请核对来源。" }),
				/* @__PURE__ */ (0, z.jsx)("a", {
					href: p + "#industry",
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
	let r = e.rows, i = [
		"q",
		"sector",
		"scope",
		"sort"
	].some((e) => x.has(e)), o = (e) => i ? x.get(e) || "" : null, [c, l] = s("sort", "priority", i ? x.get("sort") || "priority" : null), [u, f] = s("scope", "", o("scope")), [p, h] = s("industry", "", o("sector")), [_, b] = s("q", "", o("q")), [C, T] = s("style", "", o("style")), [E, O] = s("board", "", o("perm")), [k, A] = s("view", "list"), [j, M] = R.useState(!1), [N, P] = s("tVerify", "", o("verify")), ne = {
		held: (e) => !!e.plan,
		eligible: ee,
		open: t,
		research: (e) => !!e.study,
		inside: (e) => m(e),
		ready: (e) => t(e) && m(e),
		first: (e) => t(e) && m(e, !0),
		refIn: (e) => !e.study?.eligible && m(e),
		near: le,
		only: (e) => !!e.study && !e.study.eligible
	}, F = (e) => c === "rank" ? e.study?.rank ?? 99 : c === "risk" ? e.plan?.order ?? 99 : c === "priority" ? Z(e) : y(e, c === "entry"), I = r.filter((e) => (!p || e.industry === p) && (!u || ne[u]?.(e)) && (!C || e.study?.style === C) && (!N || e.study?.style === "兑现待验证") && (!E || a(e.symbol) === E) && (e.name + e.symbol).toLowerCase().includes(_.trim().toLowerCase())).sort((e, t) => (c === "rank" ? e.industry.localeCompare(t.industry, "zh") : 0) || F(e) - F(t) || Z(e) - Z(t) || y(e, !0) - y(t, !0) || e.symbol.localeCompare(t.symbol)), L = () => {
		for (let e of [
			T,
			O,
			b,
			h,
			f,
			P
		]) e("");
		if (l("priority"), M(!1), i) {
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
		C,
		N ? "业绩待验证" : "",
		_
	].filter(Boolean), q = (e) => {
		f(e), e === "held" && (T(""), P(""));
	}, J = r.some((e) => e.plan), Y = I.filter((e) => e.plan).length, X = U(r), ce = X.missing.length || X.suspended.length || X.shut.length;
	return /* @__PURE__ */ (0, z.jsxs)(z.Fragment, { children: [/* @__PURE__ */ (0, z.jsx)(K, {
		title: "建仓与持仓跟踪",
		note: "A 股与港股　/　机会跟踪",
		d: e
	}), r.length > 0 && /* @__PURE__ */ (0, z.jsxs)(z.Fragment, { children: [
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
						value: _,
						onChange: (e) => b(e.target.value),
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
							v: c,
							change: l,
							options: g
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
							options: $("全部行业", r.map((e) => e.industry))
						}),
						/* @__PURE__ */ (0, z.jsx)(Q, {
							name: "市场与类型",
							v: E,
							change: O,
							options: $("全部市场", r.map((e) => a(e.symbol)))
						}),
						u !== "held" && /* @__PURE__ */ (0, z.jsxs)(z.Fragment, { children: [/* @__PURE__ */ (0, z.jsx)(Q, {
							name: "投资风格",
							v: C,
							change: (e) => {
								T(e), e && P("");
							},
							options: $("全部风格", r.map((e) => e.study?.style || "").filter((e) => e !== "兑现待验证"))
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
							r.length,
							" 只"
						] }),
						/* @__PURE__ */ (0, z.jsx)("button", {
							onClick: L,
							children: i ? "显示全部" : "清空筛选"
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
				!!(G.length || c !== "priority") && /* @__PURE__ */ (0, z.jsx)("div", {
					className: "applied",
					children: [...G, c === "priority" ? "" : g[c]].filter(Boolean).join(" · ")
				})
			]
		}),
		I.length > 0 && /* @__PURE__ */ (0, z.jsxs)("div", {
			className: "compact-count",
			children: [
				"主板观察 ",
				/* @__PURE__ */ (0, z.jsx)("b", { children: W(V, (e) => m(e)) }),
				"　首笔 ",
				/* @__PURE__ */ (0, z.jsx)("b", { children: W(V, (e) => m(e, !0)) }),
				"　仅研究到价 ",
				/* @__PURE__ */ (0, z.jsx)("b", { children: W(I.filter((e) => !e.study?.eligible), (e) => m(e)) }),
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
				let r = t.study, i = t.plan, o = e.hub?.stocks.find((e) => e.symbol === t.symbol), s = /* @__PURE__ */ (0, z.jsxs)("div", {
					className: "ds-line",
					children: [
						/* @__PURE__ */ (0, z.jsxs)("span", { children: [/* @__PURE__ */ (0, z.jsx)("b", { children: t.name }), /* @__PURE__ */ (0, z.jsxs)("small", { children: [t.symbol, /* @__PURE__ */ (0, z.jsxs)("i", {
							className: "ds-phone",
							children: [
								t.industry,
								" · ",
								r?.style || a(t.symbol)
							]
						})] })] }),
						/* @__PURE__ */ (0, z.jsxs)("span", { children: [t.industry, /* @__PURE__ */ (0, z.jsx)("small", { children: r?.style || a(t.symbol) })] }),
						/* @__PURE__ */ (0, z.jsxs)("span", { children: [/* @__PURE__ */ (0, z.jsxs)("b", { children: [/* @__PURE__ */ (0, z.jsx)("i", {
							className: "phone-unit",
							children: t.currency === "港元" ? "HK$" : "¥"
						}), t.close] }), /* @__PURE__ */ (0, z.jsxs)("small", { children: [/* @__PURE__ */ (0, z.jsxs)("span", {
							className: "wide-currency",
							children: [t.currency, " · "]
						}), t.tradeDate.slice(5)] })] }),
						i ? ["reduce", "cover"].map((e) => /* @__PURE__ */ (0, z.jsxs)("span", { children: [e === "reduce" ? "减仓" : "回补", /* @__PURE__ */ (0, z.jsx)("small", { children: w(t) ? S(t, e) : "计划日 " + i.validOn.slice(5) })] }, e)) : ["watch", "entry"].map((e) => /* @__PURE__ */ (0, z.jsxs)("span", { children: [n(t) || !v(t) ? "待复核" : r?.[e], /* @__PURE__ */ (0, z.jsx)("small", { children: !n(t) && v(t) && (e === "watch" ? r?.distanceText : D(t)) })] }, e)),
						/* @__PURE__ */ (0, z.jsxs)("span", { children: [
							/* @__PURE__ */ (0, z.jsx)("em", {
								className: "ds-tag " + oe(t),
								children: ae(t)
							}),
							!i && r?.eligible && /* @__PURE__ */ (0, z.jsxs)("small", {
								className: "ds-phone",
								children: [r.entryHigh && !n(t) && v(t) && /* @__PURE__ */ (0, z.jsxs)("span", {
									className: "limit-price",
									children: ["首笔上沿 ", r.entryHigh]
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
							s,
							B && r && !i && /* @__PURE__ */ (0, z.jsxs)("div", {
								className: "grid-note",
								children: [
									"观察 ",
									r.watch,
									" · 首笔 ",
									r.entry,
									" · ",
									D(t)
								]
							}),
							B && i && /* @__PURE__ */ (0, z.jsxs)("div", {
								className: "grid-note",
								children: [
									i.priority,
									" · 计划日 ",
									i.validOn
								]
							})
						] }), /* @__PURE__ */ (0, z.jsx)(se, {
							r: t,
							f: o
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
					href: d + "?view=research",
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
	let t = x.get("view"), n = i(!e && t !== "today");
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
