import { n as e } from "./rolldown-runtime-CYdcPHCu.js";
import { D as t, O as n, P as r, T as i, _ as a, f as o, j as s, n as c, t as l } from "./jsx-runtime-BrO8z7I2.js";
import { a as u, c as d, l as f, n as p, o as m, r as h, s as g, t as _ } from "./monitor-Gosl7cNr.js";
// src/research.tsx
var v = /* @__PURE__ */ e(r()), y = l();
function b({ f: e, items: t, tracked: n }) {
	if (e.permission === "主板") return null;
	if (e.alt) return /* @__PURE__ */ (0, y.jsxs)("div", {
		className: "primary-alt",
		children: [/* @__PURE__ */ (0, y.jsx)(_, { name: e.alt }), /* @__PURE__ */ (0, y.jsx)("small", { children: "沿用已核实的日常候补" })]
	});
	let r = s(e, t), i = r[0];
	return i ? /* @__PURE__ */ (0, y.jsxs)("div", {
		className: "fallback",
		children: [
			/* @__PURE__ */ (0, y.jsxs)("p", { children: [
				"主板顺延 · ",
				/* @__PURE__ */ (0, y.jsxs)("a", {
					href: a + "?view=research&q=" + i.symbol,
					children: [
						i.name,
						"（",
						i.symbol,
						"）↗"
					]
				}),
				" · 第 ",
				i.rank,
				" 名"
			] }),
			/* @__PURE__ */ (0, y.jsx)("small", { children: n.has(i.symbol) ? "已在日常跟踪，避免重复计入。" : "按行业综合名次顺延，仅供研究，未新增提醒。" }),
			r.length > 1 && /* @__PURE__ */ (0, y.jsxs)("details", { children: [/* @__PURE__ */ (0, y.jsx)("summary", { children: "按综合排名查看其余候补" }), r.filter((e) => e !== i).map((e) => /* @__PURE__ */ (0, y.jsxs)("p", { children: [
				/* @__PURE__ */ (0, y.jsxs)("a", {
					href: a + "?view=research&q=" + e.symbol,
					children: [
						"第 ",
						e.rank,
						" 名　",
						e.name,
						"（",
						e.symbol,
						"）↗"
					]
				}),
				"　",
				n.has(e.symbol) ? "已跟踪" : "仅研究"
			] }, e.symbol))] })
		]
	}) : /* @__PURE__ */ (0, y.jsx)("p", {
		className: "fallback-none",
		children: "本行业后续名次没有主板候补。"
	});
}
function x({ d: e }) {
	let r = t(), s = e.hub, l = s?.stocks || [], _ = new Set(e.rows.map((e) => e.symbol));
	f(!!s);
	let x = c.has("q") || c.has("sector"), S = (e, t = "") => x ? c.get(e) || t : null, [C, w] = n("rq", "", S("q")), [T, E] = n("sector", "", S("sector")), [D, O] = n("kind", "rank", S("order", "rank")), [k, A] = n("rp", "", S("market")), [j, M] = n("rs", "", S("style")), [N, P] = n("rankView", "rank"), [F, I] = v.useState(!1), [L, R] = n("rpending", "", S("verify")), z = l.filter((e) => e.style !== "兑现待验证").map((e) => e.style), B = l.filter((e) => (!T || e.industry === T) && (!k || e.permission === k) && (!j || e.style === j) && (!L || e.style === "兑现待验证") && (e.symbol + e.name + e.role).toLowerCase().includes(C.trim().toLowerCase())), V = B.some((e) => e.star != null), H = D === "star" && !V ? "rank" : D, U = (e) => H === "star" ? e.star ?? 999 : H === "ind" ? e.ind : H === "pen" ? e.pen : e.rank, W = l.filter((e) => e.star != null).length;
	return /* @__PURE__ */ (0, y.jsxs)(y.Fragment, { children: [
		/* @__PURE__ */ (0, y.jsx)(h, {
			d: e,
			note: "2027　/　市场与公司",
			title: "2027 投资研究"
		}),
		/* @__PURE__ */ (0, y.jsxs)("details", {
			className: "ds-panel research-summary",
			children: [
				/* @__PURE__ */ (0, y.jsxs)("summary", { children: [/* @__PURE__ */ (0, y.jsx)("b", { children: "春季行情与跟踪条件" }), /* @__PURE__ */ (0, y.jsx)("span", { children: r?.date || "观点待核" })] }),
				r ? /* @__PURE__ */ (0, y.jsxs)(y.Fragment, { children: [
					/* @__PURE__ */ (0, y.jsx)("p", { children: r.summary }),
					/* @__PURE__ */ (0, y.jsxs)("a", {
						href: r.source,
						target: "_blank",
						rel: "noreferrer",
						children: [r.date, " · 弛策原文 ↗"]
					}),
					/* @__PURE__ */ (0, y.jsxs)("p", { children: [r.impact, " 海外利率预期缓和、国内流动性改善时再评估提前启动的可能。具体公司仍查订单、交付和回款。"] })
				] }) : /* @__PURE__ */ (0, y.jsx)("p", { children: "市场观点未载入，请稍后重试。" }),
				/* @__PURE__ */ (0, y.jsx)("a", {
					href: "./review.html",
					children: "历史归档 · 12 月 9 日四行业榜 ↗"
				})
			]
		}),
		s ? /* @__PURE__ */ (0, y.jsxs)(y.Fragment, { children: [
			/* @__PURE__ */ (0, y.jsxs)("div", {
				className: "ds-title ranking-top",
				children: [/* @__PURE__ */ (0, y.jsxs)("b", { children: [
					d(l.map((e) => e.industry)).length,
					" 行业 · ",
					l.length,
					" 家"
				] }), /* @__PURE__ */ (0, y.jsxs)("small", { children: [
					s.stamp,
					" 研究 · ",
					l[0].date,
					" 估值"
				] })]
			}),
			/* @__PURE__ */ (0, y.jsxs)("div", {
				className: "ds-controls research-tools " + (F ? "show" : ""),
				children: [
					/* @__PURE__ */ (0, y.jsx)(u, {
						name: "行业",
						v: T,
						change: E,
						options: g("全部行业", l.map((e) => e.industry))
					}),
					/* @__PURE__ */ (0, y.jsxs)("label", { children: ["排序", /* @__PURE__ */ (0, y.jsxs)("select", {
						value: H,
						onChange: (e) => O(e.target.value),
						children: [
							/* @__PURE__ */ (0, y.jsx)("option", {
								value: "rank",
								children: "综合排名"
							}),
							/* @__PURE__ */ (0, y.jsx)("option", {
								value: "ind",
								children: "独立排名"
							}),
							/* @__PURE__ */ (0, y.jsx)("option", {
								value: "pen",
								children: "企鹅法则"
							}),
							/* @__PURE__ */ (0, y.jsx)("option", {
								value: "star",
								disabled: !V,
								children: V ? "弛策评分" : "弛策暂无原分"
							})
						]
					})] }),
					/* @__PURE__ */ (0, y.jsx)(u, {
						name: "市场",
						v: k,
						change: A,
						options: g("全部市场", l.map((e) => e.permission))
					}),
					/* @__PURE__ */ (0, y.jsx)(u, {
						name: "投资风格",
						v: j,
						change: (e) => {
							M(e), e && R("");
						},
						options: g("全部风格", z)
					}),
					/* @__PURE__ */ (0, y.jsxs)("label", { children: ["搜索", /* @__PURE__ */ (0, y.jsx)("input", {
						placeholder: "名称、代码或业务",
						value: C,
						onChange: (e) => w(e.target.value)
					})] }),
					/* @__PURE__ */ (0, y.jsxs)("button", {
						className: "rank-more",
						"aria-expanded": F,
						onClick: () => I(!F),
						children: [
							F ? "收起" : "更多筛选",
							" ",
							F ? "⌃" : "⌄"
						]
					}),
					/* @__PURE__ */ (0, y.jsxs)("label", {
						className: "pending",
						children: [/* @__PURE__ */ (0, y.jsx)("input", {
							type: "checkbox",
							checked: !!L,
							onChange: (e) => {
								R(e.target.checked ? "1" : ""), M("");
							}
						}), "仅看业绩待验证"]
					})
				]
			}),
			/* @__PURE__ */ (0, y.jsxs)("div", {
				className: "rank-switch",
				children: [
					/* @__PURE__ */ (0, y.jsx)("button", {
						"aria-pressed": N === "rank",
						onClick: () => P("rank"),
						children: "四榜"
					}),
					/* @__PURE__ */ (0, y.jsx)("button", {
						"aria-pressed": N === "value",
						onClick: () => P("value"),
						children: "估值与风格"
					}),
					/* @__PURE__ */ (0, y.jsx)("button", {
						onClick: () => {
							for (let e of [
								w,
								E,
								A,
								M,
								R
							]) e("");
							O("rank"), x && location.replace(a + "?view=research");
						},
						children: x ? "返回研究榜" : "重置"
					}),
					/* @__PURE__ */ (0, y.jsxs)("small", { children: [B.length, " 家"] })
				]
			}),
			(j || k || L) && /* @__PURE__ */ (0, y.jsx)("small", { children: [
				j,
				k,
				L ? "业绩待验证" : ""
			].filter(Boolean).join(" · ") }),
			/* @__PURE__ */ (0, y.jsxs)("div", {
				className: "ds-section-summary",
				children: [
					"原分覆盖 ",
					W,
					"/",
					l.length,
					" · 其余按两榜综合，缺分不计零"
				]
			}),
			!B.length && /* @__PURE__ */ (0, y.jsx)("p", { children: "未找到匹配公司，请重置筛选。" }),
			d(B.map((e) => e.industry)).map((e) => {
				let t = l.filter((t) => t.industry === e), n = t.filter((e) => e.star != null).length;
				return /* @__PURE__ */ (0, y.jsxs)("section", {
					className: "ds-panel ds-ranking " + N,
					children: [
						/* @__PURE__ */ (0, y.jsxs)("div", {
							className: "ds-title",
							children: [/* @__PURE__ */ (0, y.jsxs)("div", { children: [/* @__PURE__ */ (0, y.jsx)("h2", { children: e }), /* @__PURE__ */ (0, y.jsxs)("small", { children: [n ? "弛策原分 " + n + " / " + t.length : "无原分 · 采用两榜", !n && H === "star" ? " · 按综合排序" : ""] })] }), /* @__PURE__ */ (0, y.jsx)("a", {
								href: a + "?sector=" + encodeURIComponent(e),
								children: "日常跟踪 ↗"
							})]
						}),
						/* @__PURE__ */ (0, y.jsxs)("div", {
							className: "ds-rankrow ds-headrow",
							children: [
								/* @__PURE__ */ (0, y.jsx)("span", { children: "股票 / 市场" }),
								/* @__PURE__ */ (0, y.jsx)("span", { children: "综合" }),
								/* @__PURE__ */ (0, y.jsx)("span", { children: "独立" }),
								/* @__PURE__ */ (0, y.jsx)("span", { children: "企鹅" }),
								/* @__PURE__ */ (0, y.jsx)("span", { children: "弛策 / 分" }),
								/* @__PURE__ */ (0, y.jsx)("span", {
									className: "wide-value",
									children: "估值"
								}),
								/* @__PURE__ */ (0, y.jsx)("span", {
									className: "rank-value",
									children: "估值"
								}),
								/* @__PURE__ */ (0, y.jsx)("span", {
									className: "rank-value",
									children: "风格"
								})
							]
						}),
						B.filter((t) => t.industry === e).sort((e, t) => U(e) - U(t) || e.rank - t.rank).map((e) => {
							let t = e.pe ? "PE " + e.pe : "PB " + (e.pb || "—"), n = e.style === "兑现待验证" ? "—" : e.style;
							return /* @__PURE__ */ (0, y.jsxs)("details", {
								"data-stock": e.symbol,
								open: B.length === 1 || void 0,
								children: [/* @__PURE__ */ (0, y.jsxs)("summary", {
									className: "ds-rankrow",
									children: [
										/* @__PURE__ */ (0, y.jsxs)("span", { children: [/* @__PURE__ */ (0, y.jsx)("b", { children: e.name }), /* @__PURE__ */ (0, y.jsxs)("small", {
											className: "ticker",
											children: [/* @__PURE__ */ (0, y.jsx)("span", { children: e.symbol }), /* @__PURE__ */ (0, y.jsx)("span", { children: e.permission })]
										})] }),
										/* @__PURE__ */ (0, y.jsxs)("span", { children: [/* @__PURE__ */ (0, y.jsx)("b", { children: e.rank }), /* @__PURE__ */ (0, y.jsxs)("small", { children: [e.score, /* @__PURE__ */ (0, y.jsxs)("span", {
											className: "score-src",
											children: [" · ", e.sourceCount]
										})] })] }),
										/* @__PURE__ */ (0, y.jsx)("span", { children: e.ind }),
										/* @__PURE__ */ (0, y.jsx)("span", { children: e.pen }),
										/* @__PURE__ */ (0, y.jsxs)("span", { children: [e.star ?? "—", /* @__PURE__ */ (0, y.jsx)("small", { children: e.raw ?? "无原分" })] }),
										/* @__PURE__ */ (0, y.jsxs)("span", {
											className: "wide-value",
											children: [t, /* @__PURE__ */ (0, y.jsx)("small", { children: n })]
										}),
										/* @__PURE__ */ (0, y.jsxs)("span", {
											className: "rank-value",
											children: [t, /* @__PURE__ */ (0, y.jsx)("small", { children: e.priced })]
										}),
										/* @__PURE__ */ (0, y.jsxs)("span", {
											className: "rank-value",
											children: [n, n === "—" && /* @__PURE__ */ (0, y.jsx)("small", { children: "业绩待验证" })]
										})
									]
								}), /* @__PURE__ */ (0, y.jsxs)("div", {
									className: "ds-body",
									children: [
										/* @__PURE__ */ (0, y.jsxs)("b", { children: [
											e.role,
											" · ",
											n === "—" ? "业绩兑现待验证" : n
										] }),
										/* @__PURE__ */ (0, y.jsx)("p", { children: e.thesis }),
										/* @__PURE__ */ (0, y.jsxs)("p", { children: ["弛策原表核对　", e.verified] }),
										/* @__PURE__ */ (0, y.jsx)(b, {
											f: e,
											items: l,
											tracked: _
										}),
										_.has(e.symbol) && /* @__PURE__ */ (0, y.jsx)("a", {
											href: o(e.symbol),
											children: "查看当前区间 ↗"
										}),
										/* @__PURE__ */ (0, y.jsx)(p, { f: e })
									]
								})]
							}, e.symbol);
						})
					]
				}, e);
			})
		] }) : !e.busy && !e.error && (i() ? /* @__PURE__ */ (0, y.jsx)("p", {
			className: "ds-alert",
			children: "研究包加载失败或与跟踪版本不符。请检查更新。"
		}) : /* @__PURE__ */ (0, y.jsx)(m, {}))
	] });
}
export { x as default };
