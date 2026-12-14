import { n as e } from "./rolldown-runtime-CYdcPHCu.js";
import { a as t, c as n, d as r, f as i, g as a, h as o, i as s, l as c, m as l, n as u, p as d, r as f, s as p, t as m, u as h } from "./monitor-CmhP0_Vb.js";
import { A as g, C as _, F as v, O as y, P as b, R as x, _ as S, j as C, o as w, r as T, t as E } from "./jsx-runtime-BInieH1z.js";
// src/research.tsx
var D = /* @__PURE__ */ e(x()), O = E();
function k({ f: e, items: t, tracked: n }) {
	if (e.permission === "主板") return null;
	if (e.alt) return /* @__PURE__ */ (0, O.jsxs)("div", {
		className: "primary-alt",
		children: [/* @__PURE__ */ (0, O.jsx)(m, { name: e.alt }), /* @__PURE__ */ (0, O.jsx)("small", { children: "沿用已核实的日常候补" })]
	});
	let r = v(e, t), i = r[0];
	return i ? /* @__PURE__ */ (0, O.jsxs)("div", {
		className: "fallback",
		children: [
			/* @__PURE__ */ (0, O.jsxs)("p", { children: [
				"主板顺延 · ",
				/* @__PURE__ */ (0, O.jsxs)("a", {
					href: S + "?view=research&q=" + i.symbol,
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
			/* @__PURE__ */ (0, O.jsx)("small", { children: n.has(i.symbol) ? "已在日常跟踪，避免重复计入。" : "按行业综合名次顺延，仅供研究，未新增提醒。" }),
			r.length > 1 && /* @__PURE__ */ (0, O.jsxs)("details", { children: [/* @__PURE__ */ (0, O.jsx)("summary", { children: "按综合排名查看其余候补" }), r.filter((e) => e !== i).map((e) => /* @__PURE__ */ (0, O.jsxs)("p", { children: [
				/* @__PURE__ */ (0, O.jsxs)("a", {
					href: S + "?view=research&q=" + e.symbol,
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
	}) : /* @__PURE__ */ (0, O.jsx)("p", {
		className: "fallback-none",
		children: "本行业后续名次没有主板候补。"
	});
}
function A({ busy: e }) {
	let t = g(e), [n, r] = D.useState(""), i = t?.sections.find((e) => e.key === n) ?? t?.sections[0], a = w(), o = !!t?.validThrough && t.validThrough < a;
	return /* @__PURE__ */ (0, O.jsxs)("details", {
		className: "ds-panel research-summary",
		children: [
			/* @__PURE__ */ (0, O.jsx)("summary", { children: /* @__PURE__ */ (0, O.jsxs)("div", {
				className: "outlook-lead",
				children: [/* @__PURE__ */ (0, O.jsxs)("div", { children: [/* @__PURE__ */ (0, O.jsx)("b", { children: "市场判断" }), t && /* @__PURE__ */ (0, O.jsxs)(O.Fragment, { children: [/* @__PURE__ */ (0, O.jsxs)("time", {
					dateTime: t.date,
					children: [t.date, " 更新"]
				}), /* @__PURE__ */ (0, O.jsx)("small", {
					className: o ? "due" : "",
					children: b(t.validThrough, a)
				})] })] }), t ? /* @__PURE__ */ (0, O.jsx)("p", { children: o ? "上期观点已到期，展开查看当时的判断和依据。" : t.summary }) : /* @__PURE__ */ (0, O.jsx)("p", {
					role: "status",
					children: t === void 0 ? "正在读取市场观点…" : "市场观点未载入，请点「检查更新」重试。"
				})]
			}) }),
			t && /* @__PURE__ */ (0, O.jsxs)(O.Fragment, { children: [
				o && /* @__PURE__ */ (0, O.jsxs)("p", { children: [/* @__PURE__ */ (0, O.jsx)("b", { children: "上期判断　" }), t.summary] }),
				t.impact && /* @__PURE__ */ (0, O.jsx)("p", {
					className: "outlook-impact",
					children: t.impact
				}),
				i && /* @__PURE__ */ (0, O.jsxs)(O.Fragment, { children: [/* @__PURE__ */ (0, O.jsx)("div", {
					className: "outlook-switch",
					role: "group",
					"aria-label": "市场研究分类",
					children: t.sections.map((e) => /* @__PURE__ */ (0, O.jsx)("button", {
						type: "button",
						"aria-pressed": i.key === e.key,
						"aria-controls": "outlook-cards",
						onClick: () => r(e.key),
						children: e.key === "changes" && o ? "当期变化" : e.title
					}, e.key))
				}), /* @__PURE__ */ (0, O.jsx)("div", {
					id: "outlook-cards",
					className: "outlook-cards",
					children: i.items.map((e, t) => /* @__PURE__ */ (0, O.jsxs)("article", { children: [
						/* @__PURE__ */ (0, O.jsxs)("header", { children: [/* @__PURE__ */ (0, O.jsx)("b", { children: e.title }), e.label && /* @__PURE__ */ (0, O.jsx)("small", { children: e.label })] }),
						/* @__PURE__ */ (0, O.jsx)("p", { children: e.detail }),
						/* @__PURE__ */ (0, O.jsxs)("footer", { children: [
							e.date && /* @__PURE__ */ (0, O.jsx)("time", {
								dateTime: e.date,
								children: e.date
							}),
							e.validThrough && /* @__PURE__ */ (0, O.jsx)("span", {
								className: e.validThrough < a ? "due" : "",
								children: b(e.validThrough, a)
							}),
							e.source ? /* @__PURE__ */ (0, O.jsx)("a", {
								target: "_blank",
								rel: "noreferrer",
								href: e.source,
								"aria-label": e.title + " · 查看来源",
								children: "来源 ↗"
							}) : i.key === "authors" && /* @__PURE__ */ (0, O.jsx)("span", { children: "未附原文链接" })
						] })
					] }, t))
				})] })
			] }),
			/* @__PURE__ */ (0, O.jsxs)("footer", {
				className: "outlook-links",
				children: [t?.source && /* @__PURE__ */ (0, O.jsxs)("a", {
					href: t.source,
					target: "_blank",
					rel: "noreferrer",
					children: [t.sourceLabel || "相关资料", " ↗"]
				}), /* @__PURE__ */ (0, O.jsxs)("a", {
					href: "./review.html",
					children: [
						"历史四行业榜",
						t?.rankingDate && " · " + t.rankingDate,
						" ↗"
					]
				})]
			})
		]
	});
}
function j({ d: e }) {
	let m = e.hub, g = m?.stocks || [], v = new Set(e.rows.map((e) => e.symbol)), b = a(m);
	i(!!m);
	let x = T.has("q") || T.has("sector"), w = (e, t = "") => x ? T.get(e) || t : null, [E, j] = C("rq", "", w("q")), [M, N] = C("sector", "", w("sector")), [P, F] = C("kind", "rank", w("order", "rank")), [I, L] = C("rp", "", w("market")), [R, z] = C("rs", "", w("style")), [B, V] = C("rankView", "rank"), [H, U] = D.useState(!1), [W, G] = C("rpending", "", w("verify")), K = g.filter((e) => e.style !== "兑现待验证").map((e) => e.style), q = g.filter((e) => (!M || e.industry === M) && (!I || e.permission === I) && (!R || e.style === R) && (!W || e.style === "兑现待验证") && (e.symbol + e.name + e.role).toLowerCase().includes(E.trim().toLowerCase())), J = q.some((e) => e.star != null), Y = P === "star" && !J ? "rank" : P, X = (e) => Y === "star" ? e.star ?? 999 : Y === "ind" ? e.ind : Y === "pen" ? e.pen : e.rank, Z = g.filter((e) => e.star != null).length;
	return /* @__PURE__ */ (0, O.jsxs)(O.Fragment, { children: [
		/* @__PURE__ */ (0, O.jsx)(t, {
			d: e,
			note: "2027　/　市场与公司",
			title: "2027 研究"
		}),
		/* @__PURE__ */ (0, O.jsx)(A, { busy: e.busy }),
		m ? /* @__PURE__ */ (0, O.jsxs)(O.Fragment, { children: [
			/* @__PURE__ */ (0, O.jsxs)("div", {
				className: "ds-title ranking-top",
				children: [/* @__PURE__ */ (0, O.jsxs)("b", { children: [
					r(g.map((e) => e.industry)).length,
					" 行业 · ",
					g.length,
					" 家"
				] }), /* @__PURE__ */ (0, O.jsxs)("small", { children: [
					m.stamp,
					" 研究 · ",
					g[0].date,
					" 估值"
				] })]
			}),
			/* @__PURE__ */ (0, O.jsxs)("div", {
				className: "industry-pick",
				children: [
					/* @__PURE__ */ (0, O.jsx)(p, {
						name: "行业",
						v: M,
						change: N,
						options: h("全部行业", g.map((e) => e.industry))
					}),
					/* @__PURE__ */ (0, O.jsx)("div", {
						className: "ds-tabs",
						"aria-label": "按行业筛选",
						children: r(g.map((e) => e.industry)).map((e) => /* @__PURE__ */ (0, O.jsx)("button", {
							type: "button",
							"aria-pressed": M === e,
							onClick: () => N(M === e ? "" : e),
							children: e
						}, e))
					}),
					/* @__PURE__ */ (0, O.jsxs)("button", {
						type: "button",
						className: "only-main",
						"aria-pressed": I === "主板",
						onClick: () => L(I === "主板" ? "" : "主板"),
						children: [/* @__PURE__ */ (0, O.jsx)("i", { "aria-hidden": "true" }), "仅主板"]
					})
				]
			}),
			/* @__PURE__ */ (0, O.jsxs)("div", {
				className: "ds-controls research-tools " + (H ? "show" : ""),
				children: [
					/* @__PURE__ */ (0, O.jsxs)("label", { children: ["排序", /* @__PURE__ */ (0, O.jsxs)("select", {
						value: Y,
						onChange: (e) => F(e.target.value),
						children: [
							/* @__PURE__ */ (0, O.jsx)("option", {
								value: "rank",
								children: "综合排名"
							}),
							/* @__PURE__ */ (0, O.jsx)("option", {
								value: "ind",
								children: "独立排名"
							}),
							/* @__PURE__ */ (0, O.jsx)("option", {
								value: "pen",
								children: "企鹅法则"
							}),
							/* @__PURE__ */ (0, O.jsx)("option", {
								value: "star",
								disabled: !J,
								children: J ? "弛策评分" : "弛策暂无原分"
							})
						]
					})] }),
					/* @__PURE__ */ (0, O.jsx)(p, {
						name: "市场",
						v: I,
						change: L,
						options: h("全部市场", g.map((e) => e.permission))
					}),
					/* @__PURE__ */ (0, O.jsx)(p, {
						name: "投资风格",
						v: R,
						change: (e) => {
							z(e), e && G("");
						},
						options: h("全部风格", K)
					}),
					/* @__PURE__ */ (0, O.jsxs)("label", { children: ["搜索", /* @__PURE__ */ (0, O.jsx)("input", {
						placeholder: "名称、代码或业务",
						value: E,
						onChange: (e) => j(e.target.value)
					})] }),
					/* @__PURE__ */ (0, O.jsxs)("button", {
						className: "rank-more",
						"aria-expanded": H,
						onClick: () => U(!H),
						children: [
							H ? "收起" : "更多筛选",
							" ",
							H ? "⌃" : "⌄"
						]
					}),
					/* @__PURE__ */ (0, O.jsxs)("label", {
						className: "pending",
						children: [/* @__PURE__ */ (0, O.jsx)("input", {
							type: "checkbox",
							checked: !!W,
							onChange: (e) => {
								G(e.target.checked ? "1" : ""), z("");
							}
						}), "仅看业绩待验证"]
					})
				]
			}),
			/* @__PURE__ */ (0, O.jsxs)("div", {
				className: "rank-switch",
				children: [
					/* @__PURE__ */ (0, O.jsx)("button", {
						"aria-pressed": B === "rank",
						onClick: () => V("rank"),
						children: "四榜"
					}),
					/* @__PURE__ */ (0, O.jsx)("button", {
						"aria-pressed": B === "value",
						onClick: () => V("value"),
						children: "估值与风格"
					}),
					/* @__PURE__ */ (0, O.jsx)("button", {
						onClick: () => {
							for (let e of [
								j,
								N,
								L,
								z,
								G
							]) e("");
							F("rank"), x && location.replace(S + "?view=research");
						},
						children: x ? "返回研究榜" : "重置"
					}),
					/* @__PURE__ */ (0, O.jsxs)("small", { children: [q.length, " 家"] })
				]
			}),
			(R || I || W || E) && /* @__PURE__ */ (0, O.jsx)("small", { children: [
				E,
				R,
				I === "主板" ? "仅主板 · 保留原名次" : I,
				W ? "业绩待验证" : ""
			].filter(Boolean).join(" · ") }),
			/* @__PURE__ */ (0, O.jsxs)("div", {
				className: "ds-section-summary",
				children: [
					"原分覆盖 ",
					Z,
					"/",
					g.length,
					" · 其余按两榜综合，缺分不计零",
					b && " · 变化对比本机 " + b.date + " 版本"
				]
			}),
			!q.length && /* @__PURE__ */ (0, O.jsx)("p", { children: "未找到匹配公司，请重置筛选。" }),
			r(q.map((e) => e.industry)).map((t) => {
				let n = g.filter((e) => e.industry === t), r = n.filter((e) => e.star != null).length;
				return /* @__PURE__ */ (0, O.jsxs)("section", {
					className: "ds-panel ds-ranking " + B,
					children: [
						/* @__PURE__ */ (0, O.jsxs)("div", {
							className: "ds-title",
							children: [/* @__PURE__ */ (0, O.jsxs)("div", { children: [/* @__PURE__ */ (0, O.jsx)("h2", { children: t }), /* @__PURE__ */ (0, O.jsxs)("small", { children: [r ? "弛策原分 " + r + " / " + n.length : "无原分 · 采用两榜", !r && Y === "star" ? " · 按综合排序" : ""] })] }), /* @__PURE__ */ (0, O.jsx)("a", {
								href: _(t, I === "主板" || I === "港股" ? I : /创业/.test(I) ? "创业板" : /科创/.test(I) ? "科创板" : /港股/.test(I) ? "港股" : ""),
								children: "日常跟踪 ↗"
							})]
						}),
						/* @__PURE__ */ (0, O.jsxs)("div", {
							className: "ds-rankrow ds-headrow",
							children: [
								/* @__PURE__ */ (0, O.jsx)("span", { children: "股票 / 市场" }),
								/* @__PURE__ */ (0, O.jsx)("span", { children: "综合" }),
								/* @__PURE__ */ (0, O.jsx)("span", { children: "独立" }),
								/* @__PURE__ */ (0, O.jsx)("span", { children: "企鹅" }),
								/* @__PURE__ */ (0, O.jsx)("span", { children: "弛策 / 分" }),
								/* @__PURE__ */ (0, O.jsx)("span", {
									className: "wide-value",
									children: "估值"
								}),
								/* @__PURE__ */ (0, O.jsx)("span", {
									className: "rank-value",
									children: "估值"
								}),
								/* @__PURE__ */ (0, O.jsx)("span", {
									className: "rank-value",
									children: "风格"
								})
							]
						}),
						q.filter((e) => e.industry === t).sort((e, t) => X(e) - X(t) || e.rank - t.rank).map((t) => {
							let n = t.pe ? "PE " + t.pe : "PB " + (t.pb || "—"), r = t.style === "兑现待验证" ? "—" : t.style, i = e.rows.find((e) => e.symbol === t.symbol), a = b?.items[t.symbol], p = a && a.industry === t.industry ? a.rank - t.rank : 0, m = a && t.newsURL && a.news !== t.newsURL, h = /* @__PURE__ */ (0, O.jsxs)(O.Fragment, { children: [
								/* @__PURE__ */ (0, O.jsxs)("b", { children: [
									t.role,
									" · ",
									r === "—" ? "业绩兑现待验证" : r
								] }),
								/* @__PURE__ */ (0, O.jsx)("p", { children: t.thesis }),
								/* @__PURE__ */ (0, O.jsxs)("p", { children: ["弛策原表核对　", t.verified] }),
								/* @__PURE__ */ (0, O.jsx)(k, {
									f: t,
									items: g,
									tracked: v
								})
							] });
							return /* @__PURE__ */ (0, O.jsx)(d, {
								stock: t.symbol,
								name: t.name,
								symbol: t.symbol,
								single: q.length === 1,
								summary: /* @__PURE__ */ (0, O.jsxs)("summary", {
									className: "ds-rankrow",
									children: [
										/* @__PURE__ */ (0, O.jsxs)("span", { children: [
											/* @__PURE__ */ (0, O.jsx)("b", { children: t.name }),
											!!p && /* @__PURE__ */ (0, O.jsxs)("em", {
												className: "change-badge",
												children: [
													p > 0 ? "升" : "降",
													Math.abs(p),
													"名"
												]
											}),
											m && /* @__PURE__ */ (0, O.jsx)("em", {
												className: "change-badge",
												children: "公告更新"
											}),
											i && c(i) && /* @__PURE__ */ (0, O.jsx)("em", {
												className: "change-badge",
												children: "区间有调整"
											}),
											/* @__PURE__ */ (0, O.jsxs)("small", {
												className: "ticker",
												children: [/* @__PURE__ */ (0, O.jsx)("span", { children: t.symbol }), /* @__PURE__ */ (0, O.jsx)("span", {
													className: /创业|科创/.test(t.permission) ? "restricted" : "",
													children: t.permission
												})]
											})
										] }),
										/* @__PURE__ */ (0, O.jsxs)("span", { children: [/* @__PURE__ */ (0, O.jsx)("b", {
											className: t.rank === 1 ? "number-one" : void 0,
											children: t.rank
										}), /* @__PURE__ */ (0, O.jsxs)("small", { children: [t.score, /* @__PURE__ */ (0, O.jsxs)("span", {
											className: "score-src",
											children: [" · ", t.sourceCount]
										})] })] }),
										/* @__PURE__ */ (0, O.jsx)("span", { children: t.ind }),
										/* @__PURE__ */ (0, O.jsx)("span", { children: t.pen }),
										/* @__PURE__ */ (0, O.jsxs)("span", { children: [t.star ?? "—", /* @__PURE__ */ (0, O.jsx)("small", { children: t.raw ?? "无原分" })] }),
										/* @__PURE__ */ (0, O.jsxs)("span", {
											className: "wide-value",
											children: [n, /* @__PURE__ */ (0, O.jsx)("small", { children: /* @__PURE__ */ (0, O.jsx)(l, { value: t.style }) })]
										}),
										/* @__PURE__ */ (0, O.jsxs)("span", {
											className: "rank-value",
											children: [n, /* @__PURE__ */ (0, O.jsx)("small", { children: t.priced })]
										}),
										/* @__PURE__ */ (0, O.jsx)("span", {
											className: "rank-value",
											children: /* @__PURE__ */ (0, O.jsx)(l, { value: t.style })
										})
									]
								}),
								children: i ? /* @__PURE__ */ (0, O.jsxs)(O.Fragment, { children: [/* @__PURE__ */ (0, O.jsx)(u, {
									r: i,
									f: t,
									extra: h
								}), /* @__PURE__ */ (0, O.jsx)(f, {
									r: i,
									d: e
								})] }) : /* @__PURE__ */ (0, O.jsxs)("div", {
									className: "ds-body",
									children: [
										/* @__PURE__ */ (0, O.jsx)(o, {
											code: t.symbol,
											tracked: !1,
											held: !1,
											canCompare: !0
										}),
										h,
										/* @__PURE__ */ (0, O.jsx)(s, { f: t })
									]
								})
							}, t.symbol);
						})
					]
				}, t);
			})
		] }) : !e.busy && !e.error && (y() ? /* @__PURE__ */ (0, O.jsx)("p", {
			className: "ds-alert",
			children: "研究包加载失败或与跟踪版本不符。请检查更新。"
		}) : /* @__PURE__ */ (0, O.jsx)(n, {}))
	] });
}
export { j as default };
