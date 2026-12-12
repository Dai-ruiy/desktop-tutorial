import { n as e } from "./rolldown-runtime-CYdcPHCu.js";
import { a as t, c as n, l as r, n as i, o as a, r as o, s, t as c, u as l } from "./monitor-Ba_OkRyv.js";
import { D as u, O as d, P as f, T as p, _ as m, f as h, j as g, n as _, t as v } from "./jsx-runtime-BrO8z7I2.js";
// src/research.tsx
var y = /* @__PURE__ */ e(f()), b = v();
function x({ f: e, items: t, tracked: n }) {
	if (e.permission === "主板") return null;
	if (e.alt) return /* @__PURE__ */ (0, b.jsxs)("div", {
		className: "primary-alt",
		children: [/* @__PURE__ */ (0, b.jsx)(c, { name: e.alt }), /* @__PURE__ */ (0, b.jsx)("small", { children: "沿用已核实的日常候补" })]
	});
	let r = g(e, t), i = r[0];
	return i ? /* @__PURE__ */ (0, b.jsxs)("div", {
		className: "fallback",
		children: [
			/* @__PURE__ */ (0, b.jsxs)("p", { children: [
				"主板顺延 · ",
				/* @__PURE__ */ (0, b.jsxs)("a", {
					href: m + "?view=research&q=" + i.symbol,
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
			/* @__PURE__ */ (0, b.jsx)("small", { children: n.has(i.symbol) ? "已在日常跟踪，避免重复计入。" : "按行业综合名次顺延，仅供研究，未新增提醒。" }),
			r.length > 1 && /* @__PURE__ */ (0, b.jsxs)("details", { children: [/* @__PURE__ */ (0, b.jsx)("summary", { children: "按综合排名查看其余候补" }), r.filter((e) => e !== i).map((e) => /* @__PURE__ */ (0, b.jsxs)("p", { children: [
				/* @__PURE__ */ (0, b.jsxs)("a", {
					href: m + "?view=research&q=" + e.symbol,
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
	}) : /* @__PURE__ */ (0, b.jsx)("p", {
		className: "fallback-none",
		children: "本行业后续名次没有主板候补。"
	});
}
function S({ d: e }) {
	let c = u(), f = e.hub, g = f?.stocks || [], v = new Set(e.rows.map((e) => e.symbol));
	r(!!f);
	let S = _.has("q") || _.has("sector"), C = (e, t = "") => S ? _.get(e) || t : null, [w, T] = d("rq", "", C("q")), [E, D] = d("sector", "", C("sector")), [O, k] = d("kind", "rank", C("order", "rank")), [A, j] = d("rp", "", C("market")), [M, N] = d("rs", "", C("style")), [P, F] = d("rankView", "rank"), [I, L] = y.useState(!1), [R, z] = d("rpending", "", C("verify")), B = g.filter((e) => e.style !== "兑现待验证").map((e) => e.style), V = g.filter((e) => (!E || e.industry === E) && (!A || e.permission === A) && (!M || e.style === M) && (!R || e.style === "兑现待验证") && (e.symbol + e.name + e.role).toLowerCase().includes(w.trim().toLowerCase())), H = V.some((e) => e.star != null), U = O === "star" && !H ? "rank" : O, W = (e) => U === "star" ? e.star ?? 999 : U === "ind" ? e.ind : U === "pen" ? e.pen : e.rank, G = g.filter((e) => e.star != null).length;
	return /* @__PURE__ */ (0, b.jsxs)(b.Fragment, { children: [
		/* @__PURE__ */ (0, b.jsx)(o, {
			d: e,
			note: "2027　/　市场与公司",
			title: "2027 研究"
		}),
		/* @__PURE__ */ (0, b.jsxs)("details", {
			className: "ds-panel research-summary",
			children: [
				/* @__PURE__ */ (0, b.jsxs)("summary", { children: [/* @__PURE__ */ (0, b.jsx)("b", { children: "春季行情与跟踪条件" }), /* @__PURE__ */ (0, b.jsx)("span", { children: c?.date || "观点待核" })] }),
				c ? /* @__PURE__ */ (0, b.jsxs)(b.Fragment, { children: [
					/* @__PURE__ */ (0, b.jsx)("p", { children: c.summary }),
					/* @__PURE__ */ (0, b.jsxs)("a", {
						href: c.source,
						target: "_blank",
						rel: "noreferrer",
						children: [c.date, " · 弛策原文 ↗"]
					}),
					/* @__PURE__ */ (0, b.jsxs)("p", { children: [c.impact, " 海外利率预期缓和、国内流动性改善时再评估提前启动的可能。具体公司仍查订单、交付和回款。"] })
				] }) : /* @__PURE__ */ (0, b.jsx)("p", { children: "市场观点未载入，请稍后重试。" }),
				/* @__PURE__ */ (0, b.jsx)("a", {
					href: "./review.html",
					children: "历史归档 · 12 月 9 日四行业榜 ↗"
				})
			]
		}),
		f ? /* @__PURE__ */ (0, b.jsxs)(b.Fragment, { children: [
			/* @__PURE__ */ (0, b.jsxs)("div", {
				className: "ds-title ranking-top",
				children: [/* @__PURE__ */ (0, b.jsxs)("b", { children: [
					n(g.map((e) => e.industry)).length,
					" 行业 · ",
					g.length,
					" 家"
				] }), /* @__PURE__ */ (0, b.jsxs)("small", { children: [
					f.stamp,
					" 研究 · ",
					g[0].date,
					" 估值"
				] })]
			}),
			/* @__PURE__ */ (0, b.jsxs)("div", {
				className: "industry-pick",
				children: [
					/* @__PURE__ */ (0, b.jsx)(t, {
						name: "行业",
						v: E,
						change: D,
						options: s("全部行业", g.map((e) => e.industry))
					}),
					/* @__PURE__ */ (0, b.jsx)("div", {
						className: "ds-tabs",
						"aria-label": "按行业筛选",
						children: n(g.map((e) => e.industry)).map((e) => /* @__PURE__ */ (0, b.jsx)("button", {
							type: "button",
							"aria-pressed": E === e,
							onClick: () => D(E === e ? "" : e),
							children: e
						}, e))
					}),
					/* @__PURE__ */ (0, b.jsxs)("button", {
						type: "button",
						className: "only-main",
						"aria-pressed": A === "主板",
						onClick: () => j(A === "主板" ? "" : "主板"),
						children: [/* @__PURE__ */ (0, b.jsx)("i", { "aria-hidden": "true" }), "仅主板"]
					})
				]
			}),
			/* @__PURE__ */ (0, b.jsxs)("div", {
				className: "ds-controls research-tools " + (I ? "show" : ""),
				children: [
					/* @__PURE__ */ (0, b.jsxs)("label", { children: ["排序", /* @__PURE__ */ (0, b.jsxs)("select", {
						value: U,
						onChange: (e) => k(e.target.value),
						children: [
							/* @__PURE__ */ (0, b.jsx)("option", {
								value: "rank",
								children: "综合排名"
							}),
							/* @__PURE__ */ (0, b.jsx)("option", {
								value: "ind",
								children: "独立排名"
							}),
							/* @__PURE__ */ (0, b.jsx)("option", {
								value: "pen",
								children: "企鹅法则"
							}),
							/* @__PURE__ */ (0, b.jsx)("option", {
								value: "star",
								disabled: !H,
								children: H ? "弛策评分" : "弛策暂无原分"
							})
						]
					})] }),
					/* @__PURE__ */ (0, b.jsx)(t, {
						name: "市场",
						v: A,
						change: j,
						options: s("全部市场", g.map((e) => e.permission))
					}),
					/* @__PURE__ */ (0, b.jsx)(t, {
						name: "投资风格",
						v: M,
						change: (e) => {
							N(e), e && z("");
						},
						options: s("全部风格", B)
					}),
					/* @__PURE__ */ (0, b.jsxs)("label", { children: ["搜索", /* @__PURE__ */ (0, b.jsx)("input", {
						placeholder: "名称、代码或业务",
						value: w,
						onChange: (e) => T(e.target.value)
					})] }),
					/* @__PURE__ */ (0, b.jsxs)("button", {
						className: "rank-more",
						"aria-expanded": I,
						onClick: () => L(!I),
						children: [
							I ? "收起" : "更多筛选",
							" ",
							I ? "⌃" : "⌄"
						]
					}),
					/* @__PURE__ */ (0, b.jsxs)("label", {
						className: "pending",
						children: [/* @__PURE__ */ (0, b.jsx)("input", {
							type: "checkbox",
							checked: !!R,
							onChange: (e) => {
								z(e.target.checked ? "1" : ""), N("");
							}
						}), "仅看业绩待验证"]
					})
				]
			}),
			/* @__PURE__ */ (0, b.jsxs)("div", {
				className: "rank-switch",
				children: [
					/* @__PURE__ */ (0, b.jsx)("button", {
						"aria-pressed": P === "rank",
						onClick: () => F("rank"),
						children: "四榜"
					}),
					/* @__PURE__ */ (0, b.jsx)("button", {
						"aria-pressed": P === "value",
						onClick: () => F("value"),
						children: "估值与风格"
					}),
					/* @__PURE__ */ (0, b.jsx)("button", {
						onClick: () => {
							for (let e of [
								T,
								D,
								j,
								N,
								z
							]) e("");
							k("rank"), S && location.replace(m + "?view=research");
						},
						children: S ? "返回研究榜" : "重置"
					}),
					/* @__PURE__ */ (0, b.jsxs)("small", { children: [V.length, " 家"] })
				]
			}),
			(M || A || R || w) && /* @__PURE__ */ (0, b.jsx)("small", { children: [
				w,
				M,
				A === "主板" ? "仅主板 · 保留原名次" : A,
				R ? "业绩待验证" : ""
			].filter(Boolean).join(" · ") }),
			/* @__PURE__ */ (0, b.jsxs)("div", {
				className: "ds-section-summary",
				children: [
					"原分覆盖 ",
					G,
					"/",
					g.length,
					" · 其余按两榜综合，缺分不计零"
				]
			}),
			!V.length && /* @__PURE__ */ (0, b.jsx)("p", { children: "未找到匹配公司，请重置筛选。" }),
			n(V.map((e) => e.industry)).map((e) => {
				let t = g.filter((t) => t.industry === e), n = t.filter((e) => e.star != null).length;
				return /* @__PURE__ */ (0, b.jsxs)("section", {
					className: "ds-panel ds-ranking " + P,
					children: [
						/* @__PURE__ */ (0, b.jsxs)("div", {
							className: "ds-title",
							children: [/* @__PURE__ */ (0, b.jsxs)("div", { children: [/* @__PURE__ */ (0, b.jsx)("h2", { children: e }), /* @__PURE__ */ (0, b.jsxs)("small", { children: [n ? "弛策原分 " + n + " / " + t.length : "无原分 · 采用两榜", !n && U === "star" ? " · 按综合排序" : ""] })] }), /* @__PURE__ */ (0, b.jsx)("a", {
								href: m + "?sector=" + encodeURIComponent(e),
								children: "日常跟踪 ↗"
							})]
						}),
						/* @__PURE__ */ (0, b.jsxs)("div", {
							className: "ds-rankrow ds-headrow",
							children: [
								/* @__PURE__ */ (0, b.jsx)("span", { children: "股票 / 市场" }),
								/* @__PURE__ */ (0, b.jsx)("span", { children: "综合" }),
								/* @__PURE__ */ (0, b.jsx)("span", { children: "独立" }),
								/* @__PURE__ */ (0, b.jsx)("span", { children: "企鹅" }),
								/* @__PURE__ */ (0, b.jsx)("span", { children: "弛策 / 分" }),
								/* @__PURE__ */ (0, b.jsx)("span", {
									className: "wide-value",
									children: "估值"
								}),
								/* @__PURE__ */ (0, b.jsx)("span", {
									className: "rank-value",
									children: "估值"
								}),
								/* @__PURE__ */ (0, b.jsx)("span", {
									className: "rank-value",
									children: "风格"
								})
							]
						}),
						V.filter((t) => t.industry === e).sort((e, t) => W(e) - W(t) || e.rank - t.rank).map((e) => {
							let t = e.pe ? "PE " + e.pe : "PB " + (e.pb || "—"), n = e.style === "兑现待验证" ? "—" : e.style;
							return /* @__PURE__ */ (0, b.jsx)(l, {
								stock: e.symbol,
								name: e.name,
								symbol: e.symbol,
								single: V.length === 1,
								summary: /* @__PURE__ */ (0, b.jsxs)("summary", {
									className: "ds-rankrow",
									children: [
										/* @__PURE__ */ (0, b.jsxs)("span", { children: [/* @__PURE__ */ (0, b.jsx)("b", { children: e.name }), /* @__PURE__ */ (0, b.jsxs)("small", {
											className: "ticker",
											children: [/* @__PURE__ */ (0, b.jsx)("span", { children: e.symbol }), /* @__PURE__ */ (0, b.jsx)("span", {
												className: /创业|科创/.test(e.permission) ? "restricted" : "",
												children: e.permission
											})]
										})] }),
										/* @__PURE__ */ (0, b.jsxs)("span", { children: [/* @__PURE__ */ (0, b.jsx)("b", {
											className: e.rank === 1 ? "number-one" : void 0,
											children: e.rank
										}), /* @__PURE__ */ (0, b.jsxs)("small", { children: [e.score, /* @__PURE__ */ (0, b.jsxs)("span", {
											className: "score-src",
											children: [" · ", e.sourceCount]
										})] })] }),
										/* @__PURE__ */ (0, b.jsx)("span", { children: e.ind }),
										/* @__PURE__ */ (0, b.jsx)("span", { children: e.pen }),
										/* @__PURE__ */ (0, b.jsxs)("span", { children: [e.star ?? "—", /* @__PURE__ */ (0, b.jsx)("small", { children: e.raw ?? "无原分" })] }),
										/* @__PURE__ */ (0, b.jsxs)("span", {
											className: "wide-value",
											children: [t, /* @__PURE__ */ (0, b.jsx)("small", { children: n })]
										}),
										/* @__PURE__ */ (0, b.jsxs)("span", {
											className: "rank-value",
											children: [t, /* @__PURE__ */ (0, b.jsx)("small", { children: e.priced })]
										}),
										/* @__PURE__ */ (0, b.jsxs)("span", {
											className: "rank-value",
											children: [n, n === "—" && /* @__PURE__ */ (0, b.jsx)("small", { children: "业绩待验证" })]
										})
									]
								}),
								children: /* @__PURE__ */ (0, b.jsxs)("div", {
									className: "ds-body",
									children: [
										/* @__PURE__ */ (0, b.jsxs)("b", { children: [
											e.role,
											" · ",
											n === "—" ? "业绩兑现待验证" : n
										] }),
										/* @__PURE__ */ (0, b.jsx)("p", { children: e.thesis }),
										/* @__PURE__ */ (0, b.jsxs)("p", { children: ["弛策原表核对　", e.verified] }),
										/* @__PURE__ */ (0, b.jsx)(x, {
											f: e,
											items: g,
											tracked: v
										}),
										v.has(e.symbol) && /* @__PURE__ */ (0, b.jsx)("a", {
											href: h(e.symbol),
											children: "查看当前区间 ↗"
										}),
										/* @__PURE__ */ (0, b.jsx)(i, { f: e })
									]
								})
							}, e.symbol);
						})
					]
				}, e);
			})
		] }) : !e.busy && !e.error && (p() ? /* @__PURE__ */ (0, b.jsx)("p", {
			className: "ds-alert",
			children: "研究包加载失败或与跟踪版本不符。请检查更新。"
		}) : /* @__PURE__ */ (0, b.jsx)(a, {}))
	] });
}
export { S as default };
