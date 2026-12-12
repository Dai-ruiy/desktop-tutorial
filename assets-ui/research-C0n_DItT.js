import { n as e } from "./rolldown-runtime-CYdcPHCu.js";
import { a as t, c as n, d as r, f as i, g as a, h as o, i as s, l as c, m as l, n as u, p as d, r as f, s as p, t as m, u as h } from "./monitor-DKOdP9jZ.js";
import { A as g, C as _, L as v, O as y, P as b, _ as x, j as S, r as C, t as w } from "./jsx-runtime-BITlOHP3.js";
// src/research.tsx
var T = /* @__PURE__ */ e(v()), E = w();
function D({ f: e, items: t, tracked: n }) {
	if (e.permission === "主板") return null;
	if (e.alt) return /* @__PURE__ */ (0, E.jsxs)("div", {
		className: "primary-alt",
		children: [/* @__PURE__ */ (0, E.jsx)(m, { name: e.alt }), /* @__PURE__ */ (0, E.jsx)("small", { children: "沿用已核实的日常候补" })]
	});
	let r = b(e, t), i = r[0];
	return i ? /* @__PURE__ */ (0, E.jsxs)("div", {
		className: "fallback",
		children: [
			/* @__PURE__ */ (0, E.jsxs)("p", { children: [
				"主板顺延 · ",
				/* @__PURE__ */ (0, E.jsxs)("a", {
					href: x + "?view=research&q=" + i.symbol,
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
			/* @__PURE__ */ (0, E.jsx)("small", { children: n.has(i.symbol) ? "已在日常跟踪，避免重复计入。" : "按行业综合名次顺延，仅供研究，未新增提醒。" }),
			r.length > 1 && /* @__PURE__ */ (0, E.jsxs)("details", { children: [/* @__PURE__ */ (0, E.jsx)("summary", { children: "按综合排名查看其余候补" }), r.filter((e) => e !== i).map((e) => /* @__PURE__ */ (0, E.jsxs)("p", { children: [
				/* @__PURE__ */ (0, E.jsxs)("a", {
					href: x + "?view=research&q=" + e.symbol,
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
	}) : /* @__PURE__ */ (0, E.jsx)("p", {
		className: "fallback-none",
		children: "本行业后续名次没有主板候补。"
	});
}
function O({ d: e }) {
	let m = g(), v = e.hub, b = v?.stocks || [], w = new Set(e.rows.map((e) => e.symbol)), O = a(v);
	i(!!v);
	let k = C.has("q") || C.has("sector"), A = (e, t = "") => k ? C.get(e) || t : null, [j, M] = S("rq", "", A("q")), [N, P] = S("sector", "", A("sector")), [F, I] = S("kind", "rank", A("order", "rank")), [L, R] = S("rp", "", A("market")), [z, B] = S("rs", "", A("style")), [V, H] = S("rankView", "rank"), [U, W] = T.useState(!1), [G, K] = S("rpending", "", A("verify")), q = b.filter((e) => e.style !== "兑现待验证").map((e) => e.style), J = b.filter((e) => (!N || e.industry === N) && (!L || e.permission === L) && (!z || e.style === z) && (!G || e.style === "兑现待验证") && (e.symbol + e.name + e.role).toLowerCase().includes(j.trim().toLowerCase())), Y = J.some((e) => e.star != null), X = F === "star" && !Y ? "rank" : F, Z = (e) => X === "star" ? e.star ?? 999 : X === "ind" ? e.ind : X === "pen" ? e.pen : e.rank, Q = b.filter((e) => e.star != null).length;
	return /* @__PURE__ */ (0, E.jsxs)(E.Fragment, { children: [
		/* @__PURE__ */ (0, E.jsx)(t, {
			d: e,
			note: "2027　/　市场与公司",
			title: "2027 研究"
		}),
		/* @__PURE__ */ (0, E.jsxs)("details", {
			className: "ds-panel research-summary",
			children: [
				/* @__PURE__ */ (0, E.jsxs)("summary", { children: [/* @__PURE__ */ (0, E.jsx)("b", { children: "春季行情与跟踪条件" }), /* @__PURE__ */ (0, E.jsx)("span", { children: m?.date || "观点待核" })] }),
				m ? /* @__PURE__ */ (0, E.jsxs)(E.Fragment, { children: [
					/* @__PURE__ */ (0, E.jsx)("p", { children: m.summary }),
					/* @__PURE__ */ (0, E.jsxs)("a", {
						href: m.source,
						target: "_blank",
						rel: "noreferrer",
						children: [m.date, " · 弛策原文 ↗"]
					}),
					/* @__PURE__ */ (0, E.jsxs)("p", { children: [m.impact, " 海外利率预期缓和、国内流动性改善时再评估提前启动的可能。具体公司仍查订单、交付和回款。"] })
				] }) : /* @__PURE__ */ (0, E.jsx)("p", { children: "市场观点未载入，请稍后重试。" }),
				/* @__PURE__ */ (0, E.jsx)("a", {
					href: "./review.html",
					children: "历史归档 · 12 月 9 日四行业榜 ↗"
				})
			]
		}),
		v ? /* @__PURE__ */ (0, E.jsxs)(E.Fragment, { children: [
			/* @__PURE__ */ (0, E.jsxs)("div", {
				className: "ds-title ranking-top",
				children: [/* @__PURE__ */ (0, E.jsxs)("b", { children: [
					r(b.map((e) => e.industry)).length,
					" 行业 · ",
					b.length,
					" 家"
				] }), /* @__PURE__ */ (0, E.jsxs)("small", { children: [
					v.stamp,
					" 研究 · ",
					b[0].date,
					" 估值"
				] })]
			}),
			/* @__PURE__ */ (0, E.jsxs)("div", {
				className: "industry-pick",
				children: [
					/* @__PURE__ */ (0, E.jsx)(p, {
						name: "行业",
						v: N,
						change: P,
						options: h("全部行业", b.map((e) => e.industry))
					}),
					/* @__PURE__ */ (0, E.jsx)("div", {
						className: "ds-tabs",
						"aria-label": "按行业筛选",
						children: r(b.map((e) => e.industry)).map((e) => /* @__PURE__ */ (0, E.jsx)("button", {
							type: "button",
							"aria-pressed": N === e,
							onClick: () => P(N === e ? "" : e),
							children: e
						}, e))
					}),
					/* @__PURE__ */ (0, E.jsxs)("button", {
						type: "button",
						className: "only-main",
						"aria-pressed": L === "主板",
						onClick: () => R(L === "主板" ? "" : "主板"),
						children: [/* @__PURE__ */ (0, E.jsx)("i", { "aria-hidden": "true" }), "仅主板"]
					})
				]
			}),
			/* @__PURE__ */ (0, E.jsxs)("div", {
				className: "ds-controls research-tools " + (U ? "show" : ""),
				children: [
					/* @__PURE__ */ (0, E.jsxs)("label", { children: ["排序", /* @__PURE__ */ (0, E.jsxs)("select", {
						value: X,
						onChange: (e) => I(e.target.value),
						children: [
							/* @__PURE__ */ (0, E.jsx)("option", {
								value: "rank",
								children: "综合排名"
							}),
							/* @__PURE__ */ (0, E.jsx)("option", {
								value: "ind",
								children: "独立排名"
							}),
							/* @__PURE__ */ (0, E.jsx)("option", {
								value: "pen",
								children: "企鹅法则"
							}),
							/* @__PURE__ */ (0, E.jsx)("option", {
								value: "star",
								disabled: !Y,
								children: Y ? "弛策评分" : "弛策暂无原分"
							})
						]
					})] }),
					/* @__PURE__ */ (0, E.jsx)(p, {
						name: "市场",
						v: L,
						change: R,
						options: h("全部市场", b.map((e) => e.permission))
					}),
					/* @__PURE__ */ (0, E.jsx)(p, {
						name: "投资风格",
						v: z,
						change: (e) => {
							B(e), e && K("");
						},
						options: h("全部风格", q)
					}),
					/* @__PURE__ */ (0, E.jsxs)("label", { children: ["搜索", /* @__PURE__ */ (0, E.jsx)("input", {
						placeholder: "名称、代码或业务",
						value: j,
						onChange: (e) => M(e.target.value)
					})] }),
					/* @__PURE__ */ (0, E.jsxs)("button", {
						className: "rank-more",
						"aria-expanded": U,
						onClick: () => W(!U),
						children: [
							U ? "收起" : "更多筛选",
							" ",
							U ? "⌃" : "⌄"
						]
					}),
					/* @__PURE__ */ (0, E.jsxs)("label", {
						className: "pending",
						children: [/* @__PURE__ */ (0, E.jsx)("input", {
							type: "checkbox",
							checked: !!G,
							onChange: (e) => {
								K(e.target.checked ? "1" : ""), B("");
							}
						}), "仅看业绩待验证"]
					})
				]
			}),
			/* @__PURE__ */ (0, E.jsxs)("div", {
				className: "rank-switch",
				children: [
					/* @__PURE__ */ (0, E.jsx)("button", {
						"aria-pressed": V === "rank",
						onClick: () => H("rank"),
						children: "四榜"
					}),
					/* @__PURE__ */ (0, E.jsx)("button", {
						"aria-pressed": V === "value",
						onClick: () => H("value"),
						children: "估值与风格"
					}),
					/* @__PURE__ */ (0, E.jsx)("button", {
						onClick: () => {
							for (let e of [
								M,
								P,
								R,
								B,
								K
							]) e("");
							I("rank"), k && location.replace(x + "?view=research");
						},
						children: k ? "返回研究榜" : "重置"
					}),
					/* @__PURE__ */ (0, E.jsxs)("small", { children: [J.length, " 家"] })
				]
			}),
			(z || L || G || j) && /* @__PURE__ */ (0, E.jsx)("small", { children: [
				j,
				z,
				L === "主板" ? "仅主板 · 保留原名次" : L,
				G ? "业绩待验证" : ""
			].filter(Boolean).join(" · ") }),
			/* @__PURE__ */ (0, E.jsxs)("div", {
				className: "ds-section-summary",
				children: [
					"原分覆盖 ",
					Q,
					"/",
					b.length,
					" · 其余按两榜综合，缺分不计零",
					O && " · 变化对比本机 " + O.date + " 版本"
				]
			}),
			!J.length && /* @__PURE__ */ (0, E.jsx)("p", { children: "未找到匹配公司，请重置筛选。" }),
			r(J.map((e) => e.industry)).map((t) => {
				let n = b.filter((e) => e.industry === t), r = n.filter((e) => e.star != null).length;
				return /* @__PURE__ */ (0, E.jsxs)("section", {
					className: "ds-panel ds-ranking " + V,
					children: [
						/* @__PURE__ */ (0, E.jsxs)("div", {
							className: "ds-title",
							children: [/* @__PURE__ */ (0, E.jsxs)("div", { children: [/* @__PURE__ */ (0, E.jsx)("h2", { children: t }), /* @__PURE__ */ (0, E.jsxs)("small", { children: [r ? "弛策原分 " + r + " / " + n.length : "无原分 · 采用两榜", !r && X === "star" ? " · 按综合排序" : ""] })] }), /* @__PURE__ */ (0, E.jsx)("a", {
								href: _(t, L === "主板" || L === "港股" ? L : /创业/.test(L) ? "创业板" : /科创/.test(L) ? "科创板" : /港股/.test(L) ? "港股" : ""),
								children: "日常跟踪 ↗"
							})]
						}),
						/* @__PURE__ */ (0, E.jsxs)("div", {
							className: "ds-rankrow ds-headrow",
							children: [
								/* @__PURE__ */ (0, E.jsx)("span", { children: "股票 / 市场" }),
								/* @__PURE__ */ (0, E.jsx)("span", { children: "综合" }),
								/* @__PURE__ */ (0, E.jsx)("span", { children: "独立" }),
								/* @__PURE__ */ (0, E.jsx)("span", { children: "企鹅" }),
								/* @__PURE__ */ (0, E.jsx)("span", { children: "弛策 / 分" }),
								/* @__PURE__ */ (0, E.jsx)("span", {
									className: "wide-value",
									children: "估值"
								}),
								/* @__PURE__ */ (0, E.jsx)("span", {
									className: "rank-value",
									children: "估值"
								}),
								/* @__PURE__ */ (0, E.jsx)("span", {
									className: "rank-value",
									children: "风格"
								})
							]
						}),
						J.filter((e) => e.industry === t).sort((e, t) => Z(e) - Z(t) || e.rank - t.rank).map((t) => {
							let n = t.pe ? "PE " + t.pe : "PB " + (t.pb || "—"), r = t.style === "兑现待验证" ? "—" : t.style, i = e.rows.find((e) => e.symbol === t.symbol), a = O?.items[t.symbol], p = a && a.industry === t.industry ? a.rank - t.rank : 0, m = a && t.newsURL && a.news !== t.newsURL, h = /* @__PURE__ */ (0, E.jsxs)(E.Fragment, { children: [
								/* @__PURE__ */ (0, E.jsxs)("b", { children: [
									t.role,
									" · ",
									r === "—" ? "业绩兑现待验证" : r
								] }),
								/* @__PURE__ */ (0, E.jsx)("p", { children: t.thesis }),
								/* @__PURE__ */ (0, E.jsxs)("p", { children: ["弛策原表核对　", t.verified] }),
								/* @__PURE__ */ (0, E.jsx)(D, {
									f: t,
									items: b,
									tracked: w
								})
							] });
							return /* @__PURE__ */ (0, E.jsx)(d, {
								stock: t.symbol,
								name: t.name,
								symbol: t.symbol,
								single: J.length === 1,
								summary: /* @__PURE__ */ (0, E.jsxs)("summary", {
									className: "ds-rankrow",
									children: [
										/* @__PURE__ */ (0, E.jsxs)("span", { children: [
											/* @__PURE__ */ (0, E.jsx)("b", { children: t.name }),
											!!p && /* @__PURE__ */ (0, E.jsxs)("em", {
												className: "change-badge",
												children: [
													p > 0 ? "升" : "降",
													Math.abs(p),
													"名"
												]
											}),
											m && /* @__PURE__ */ (0, E.jsx)("em", {
												className: "change-badge",
												children: "公告更新"
											}),
											i && c(i) && /* @__PURE__ */ (0, E.jsx)("em", {
												className: "change-badge",
												children: "区间有调整"
											}),
											/* @__PURE__ */ (0, E.jsxs)("small", {
												className: "ticker",
												children: [/* @__PURE__ */ (0, E.jsx)("span", { children: t.symbol }), /* @__PURE__ */ (0, E.jsx)("span", {
													className: /创业|科创/.test(t.permission) ? "restricted" : "",
													children: t.permission
												})]
											})
										] }),
										/* @__PURE__ */ (0, E.jsxs)("span", { children: [/* @__PURE__ */ (0, E.jsx)("b", {
											className: t.rank === 1 ? "number-one" : void 0,
											children: t.rank
										}), /* @__PURE__ */ (0, E.jsxs)("small", { children: [t.score, /* @__PURE__ */ (0, E.jsxs)("span", {
											className: "score-src",
											children: [" · ", t.sourceCount]
										})] })] }),
										/* @__PURE__ */ (0, E.jsx)("span", { children: t.ind }),
										/* @__PURE__ */ (0, E.jsx)("span", { children: t.pen }),
										/* @__PURE__ */ (0, E.jsxs)("span", { children: [t.star ?? "—", /* @__PURE__ */ (0, E.jsx)("small", { children: t.raw ?? "无原分" })] }),
										/* @__PURE__ */ (0, E.jsxs)("span", {
											className: "wide-value",
											children: [n, /* @__PURE__ */ (0, E.jsx)("small", { children: /* @__PURE__ */ (0, E.jsx)(l, { value: t.style }) })]
										}),
										/* @__PURE__ */ (0, E.jsxs)("span", {
											className: "rank-value",
											children: [n, /* @__PURE__ */ (0, E.jsx)("small", { children: t.priced })]
										}),
										/* @__PURE__ */ (0, E.jsx)("span", {
											className: "rank-value",
											children: /* @__PURE__ */ (0, E.jsx)(l, { value: t.style })
										})
									]
								}),
								children: i ? /* @__PURE__ */ (0, E.jsxs)(E.Fragment, { children: [/* @__PURE__ */ (0, E.jsx)(u, {
									r: i,
									f: t,
									extra: h
								}), /* @__PURE__ */ (0, E.jsx)(f, {
									r: i,
									d: e
								})] }) : /* @__PURE__ */ (0, E.jsxs)("div", {
									className: "ds-body",
									children: [
										/* @__PURE__ */ (0, E.jsx)(o, {
											code: t.symbol,
											tracked: !1,
											held: !1,
											canCompare: !0
										}),
										h,
										/* @__PURE__ */ (0, E.jsx)(s, { f: t })
									]
								})
							}, t.symbol);
						})
					]
				}, t);
			})
		] }) : !e.busy && !e.error && (y() ? /* @__PURE__ */ (0, E.jsx)("p", {
			className: "ds-alert",
			children: "研究包加载失败或与跟踪版本不符。请检查更新。"
		}) : /* @__PURE__ */ (0, E.jsx)(n, {}))
	] });
}
export { O as default };
