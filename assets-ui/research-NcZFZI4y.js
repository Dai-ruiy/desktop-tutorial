import { n as e } from "./rolldown-runtime-CYdcPHCu.js";
import { _ as t, a as n, c as r, d as i, f as a, g as o, h as s, i as c, l, m as u, n as d, p as f, r as p, s as m, t as h, u as g, v as _ } from "./monitor-CUXI4ykC.js";
import { E as v, H as y, L as b, N as x, P as S, R as C, i as w, j as T, n as E, s as D, y as O } from "./createLucideIcon-D8vWyTnM.js";
import { t as k } from "./chevron-down-CtryQC5w.js";
// src/research.tsx
var A = /* @__PURE__ */ e(y()), j = E();
function M({ f: e, items: t, tracked: n }) {
	if (e.permission === "主板") return null;
	if (e.alt) return /* @__PURE__ */ (0, j.jsxs)("div", {
		className: "primary-alt",
		children: [/* @__PURE__ */ (0, j.jsx)(h, { name: e.alt }), /* @__PURE__ */ (0, j.jsx)("small", { children: "沿用已核实的日常候补" })]
	});
	let r = C(e, t), i = r[0];
	return i ? /* @__PURE__ */ (0, j.jsxs)("div", {
		className: "fallback",
		children: [
			/* @__PURE__ */ (0, j.jsxs)("p", { children: [
				"主板顺延 · ",
				/* @__PURE__ */ (0, j.jsxs)("a", {
					href: O + "?view=research&q=" + i.symbol,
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
			/* @__PURE__ */ (0, j.jsx)("small", { children: n.has(i.symbol) ? "已在日常跟踪，避免重复计入。" : "按行业综合名次顺延，仅供研究，未新增提醒。" }),
			r.length > 1 && /* @__PURE__ */ (0, j.jsxs)("details", { children: [/* @__PURE__ */ (0, j.jsx)("summary", { children: "按综合排名查看其余候补" }), r.filter((e) => e !== i).map((e) => /* @__PURE__ */ (0, j.jsxs)("p", { children: [
				/* @__PURE__ */ (0, j.jsxs)("a", {
					href: O + "?view=research&q=" + e.symbol,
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
	}) : /* @__PURE__ */ (0, j.jsx)("p", {
		className: "fallback-none",
		children: "本行业后续名次没有主板候补。"
	});
}
function N({ busy: e }) {
	let t = x(e), [n, r] = A.useState(""), i = t?.sections.find((e) => e.key === n) ?? t?.sections[0], a = D(), o = !!t?.validThrough && t.validThrough < a;
	return /* @__PURE__ */ (0, j.jsxs)("details", {
		className: "ds-panel research-summary",
		children: [
			/* @__PURE__ */ (0, j.jsxs)("summary", { children: [/* @__PURE__ */ (0, j.jsxs)("div", {
				className: "outlook-lead",
				children: [/* @__PURE__ */ (0, j.jsxs)("div", { children: [/* @__PURE__ */ (0, j.jsx)("b", { children: "市场判断" }), t && /* @__PURE__ */ (0, j.jsxs)(j.Fragment, { children: [/* @__PURE__ */ (0, j.jsxs)("time", {
					dateTime: t.date,
					children: [t.date, " 更新"]
				}), /* @__PURE__ */ (0, j.jsx)("small", {
					className: o ? "due" : "",
					children: b(t.validThrough, a)
				})] })] }), t ? /* @__PURE__ */ (0, j.jsx)("p", { children: o ? "上期观点已到期，展开查看当时的判断和依据。" : t.summary }) : /* @__PURE__ */ (0, j.jsx)("p", {
					role: "status",
					children: t === void 0 ? "正在读取市场观点…" : "市场观点未载入，请点「检查更新」重试。"
				})]
			}), /* @__PURE__ */ (0, j.jsx)(k, {
				size: 17,
				"aria-hidden": "true"
			})] }),
			t && /* @__PURE__ */ (0, j.jsxs)(j.Fragment, { children: [
				o && /* @__PURE__ */ (0, j.jsxs)("p", { children: [/* @__PURE__ */ (0, j.jsx)("b", { children: "上期判断　" }), t.summary] }),
				t.impact && /* @__PURE__ */ (0, j.jsx)("p", {
					className: "outlook-impact",
					children: t.impact
				}),
				i && /* @__PURE__ */ (0, j.jsxs)(j.Fragment, { children: [/* @__PURE__ */ (0, j.jsx)("div", {
					className: "outlook-switch",
					role: "group",
					"aria-label": "市场研究分类",
					children: t.sections.map((e) => /* @__PURE__ */ (0, j.jsx)("button", {
						type: "button",
						"aria-pressed": i.key === e.key,
						"aria-controls": "outlook-cards",
						onClick: () => r(e.key),
						children: e.key === "changes" && o ? "当期变化" : e.title
					}, e.key))
				}), /* @__PURE__ */ (0, j.jsx)("div", {
					id: "outlook-cards",
					className: "outlook-cards",
					children: i.items.map((e, t) => /* @__PURE__ */ (0, j.jsxs)("article", { children: [
						/* @__PURE__ */ (0, j.jsxs)("header", { children: [/* @__PURE__ */ (0, j.jsx)("b", { children: e.title }), e.label && /* @__PURE__ */ (0, j.jsx)("small", { children: e.label })] }),
						/* @__PURE__ */ (0, j.jsx)("p", { children: e.detail }),
						/* @__PURE__ */ (0, j.jsxs)("footer", { children: [
							e.date && /* @__PURE__ */ (0, j.jsx)("time", {
								dateTime: e.date,
								children: e.date
							}),
							e.validThrough && /* @__PURE__ */ (0, j.jsx)("span", {
								className: e.validThrough < a ? "due" : "",
								children: b(e.validThrough, a)
							}),
							e.source ? /* @__PURE__ */ (0, j.jsx)("a", {
								target: "_blank",
								rel: "noreferrer",
								href: e.source,
								"aria-label": e.title + " · 查看来源",
								children: "来源 ↗"
							}) : i.key === "authors" && /* @__PURE__ */ (0, j.jsx)("span", { children: "未附原文链接" })
						] })
					] }, t))
				})] })
			] }),
			/* @__PURE__ */ (0, j.jsxs)("footer", {
				className: "outlook-links",
				children: [t?.source && /* @__PURE__ */ (0, j.jsxs)("a", {
					href: t.source,
					target: "_blank",
					rel: "noreferrer",
					children: [t.sourceLabel || "相关资料", " ↗"]
				}), /* @__PURE__ */ (0, j.jsxs)("a", {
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
function P({ d: e }) {
	let h = e.hub, y = h?.stocks || [], b = new Set(e.rows.map((e) => e.symbol)), x = o(h);
	a(!!h);
	let C = w.has("q") || w.has("sector"), E = (e, t = "") => C ? w.get(e) || t : null, [D, k] = S("rq", "", E("q")), [P, F] = S("sector", "", E("sector")), [I, L] = S("kind", "rank", E("order", "rank")), [R, z] = S("rp", "", E("market")), [B, V] = S("rs", "", E("style")), [H, U] = S("rankView", "rank"), [W, G] = A.useState(!1), [K, q] = S("rpending", "", E("verify")), J = y.filter((e) => e.style !== "兑现待验证").map((e) => e.style), Y = y.filter((e) => (!P || e.industry === P) && (!R || e.permission === R) && (!B || e.style === B) && (!K || e.style === "兑现待验证") && (e.symbol + e.name + e.role).toLowerCase().includes(D.trim().toLowerCase())), X = Y.some((e) => e.star != null), Z = I === "star" && !X ? "rank" : I, Q = (e) => Z === "star" ? e.star ?? 999 : Z === "ind" ? e.ind : Z === "pen" ? e.pen : e.rank, $ = y.filter((e) => e.star != null).length;
	return /* @__PURE__ */ (0, j.jsxs)(j.Fragment, { children: [
		/* @__PURE__ */ (0, j.jsx)(n, {
			d: e,
			note: "2027　/　市场与公司",
			title: "2027 研究"
		}),
		/* @__PURE__ */ (0, j.jsx)(N, { busy: e.busy }),
		h ? /* @__PURE__ */ (0, j.jsxs)(j.Fragment, { children: [
			/* @__PURE__ */ (0, j.jsxs)("div", {
				className: "ds-title ranking-top",
				children: [
					/* @__PURE__ */ (0, j.jsx)("h2", { children: "行业排名" }),
					/* @__PURE__ */ (0, j.jsxs)("small", { children: [
						i(y.map((e) => e.industry)).length,
						" 行业 · ",
						y.length,
						" 家"
					] }),
					/* @__PURE__ */ (0, j.jsxs)("small", { children: [
						h.stamp,
						" 研究 · ",
						y[0]?.date || "待核",
						" 估值"
					] })
				]
			}),
			/* @__PURE__ */ (0, j.jsxs)("div", {
				className: "industry-pick",
				children: [
					/* @__PURE__ */ (0, j.jsx)(m, {
						name: "行业",
						v: P,
						change: F,
						options: g("全部行业", y.map((e) => e.industry))
					}),
					/* @__PURE__ */ (0, j.jsx)("div", {
						className: "ds-tabs",
						role: "group",
						"aria-label": "按行业筛选",
						children: i(y.map((e) => e.industry)).map((e) => /* @__PURE__ */ (0, j.jsx)("button", {
							type: "button",
							"aria-pressed": P === e,
							onClick: () => F(P === e ? "" : e),
							children: e
						}, e))
					}),
					/* @__PURE__ */ (0, j.jsxs)("button", {
						type: "button",
						className: "only-main",
						"aria-pressed": R === "主板",
						onClick: () => z(R === "主板" ? "" : "主板"),
						children: [/* @__PURE__ */ (0, j.jsx)("i", { "aria-hidden": "true" }), "仅主板"]
					})
				]
			}),
			/* @__PURE__ */ (0, j.jsxs)("div", {
				className: "ds-controls research-tools " + (W ? "show" : ""),
				children: [
					/* @__PURE__ */ (0, j.jsxs)("label", { children: ["排序", /* @__PURE__ */ (0, j.jsxs)("select", {
						value: Z,
						onChange: (e) => L(e.target.value),
						children: [
							/* @__PURE__ */ (0, j.jsx)("option", {
								value: "rank",
								children: "综合排名"
							}),
							/* @__PURE__ */ (0, j.jsx)("option", {
								value: "ind",
								children: "独立排名"
							}),
							/* @__PURE__ */ (0, j.jsx)("option", {
								value: "pen",
								children: "企鹅法则"
							}),
							/* @__PURE__ */ (0, j.jsx)("option", {
								value: "star",
								disabled: !X,
								children: X ? "弛策评分" : "弛策暂无原分"
							})
						]
					})] }),
					/* @__PURE__ */ (0, j.jsx)(m, {
						name: "市场",
						v: R,
						change: z,
						options: g("全部市场", y.map((e) => e.permission))
					}),
					/* @__PURE__ */ (0, j.jsx)(m, {
						name: "投资风格",
						v: B,
						change: (e) => {
							V(e), e && q("");
						},
						options: g("全部风格", J)
					}),
					/* @__PURE__ */ (0, j.jsxs)("label", {
						className: "rank-search",
						children: [
							"搜索",
							/* @__PURE__ */ (0, j.jsx)(t, {
								size: 16,
								"aria-hidden": "true"
							}),
							/* @__PURE__ */ (0, j.jsx)("input", {
								type: "search",
								placeholder: "名称、代码或业务",
								value: D,
								onChange: (e) => k(e.target.value)
							})
						]
					}),
					/* @__PURE__ */ (0, j.jsxs)("button", {
						className: "rank-more",
						"aria-label": W ? "收起筛选" : "更多筛选",
						"aria-expanded": W,
						onClick: () => G(!W),
						children: [/* @__PURE__ */ (0, j.jsx)(_, {
							size: 17,
							"aria-hidden": "true"
						}), W ? "收起" : "筛选"]
					}),
					/* @__PURE__ */ (0, j.jsxs)("label", {
						className: "pending",
						children: [/* @__PURE__ */ (0, j.jsx)("input", {
							type: "checkbox",
							checked: !!K,
							onChange: (e) => {
								q(e.target.checked ? "1" : ""), V("");
							}
						}), "仅看业绩待验证"]
					})
				]
			}),
			/* @__PURE__ */ (0, j.jsxs)("div", {
				className: "rank-switch",
				role: "group",
				"aria-label": "排名视图",
				children: [["rank", "value"].map((e) => /* @__PURE__ */ (0, j.jsxs)("button", {
					"aria-pressed": H === e,
					onClick: () => U(e),
					children: [e === "rank" ? "四榜" : "估值与风格", H === e && /* @__PURE__ */ (0, j.jsxs)("span", { children: [Y.length, " 家"] })]
				}, e)), /* @__PURE__ */ (0, j.jsx)("button", {
					className: "rank-reset",
					onClick: () => {
						for (let e of [
							k,
							F,
							z,
							V,
							q
						]) e("");
						L("rank"), C && location.replace(O + "?view=research");
					},
					children: C ? "返回研究榜" : "重置"
				})]
			}),
			(B || R || K || D) && /* @__PURE__ */ (0, j.jsx)("small", {
				className: "rank-applied",
				children: [
					D,
					B,
					R === "主板" ? "仅主板 · 保留原名次" : R,
					K ? "业绩待验证" : ""
				].filter(Boolean).join(" · ")
			}),
			/* @__PURE__ */ (0, j.jsxs)("div", {
				className: "ds-section-summary",
				children: [
					"原分覆盖 ",
					$,
					"/",
					y.length,
					" · 其余按两榜综合，缺分不计零",
					x && " · 变化对比本机 " + x.date + " 版本"
				]
			}),
			!Y.length && /* @__PURE__ */ (0, j.jsx)("p", { children: "未找到匹配公司，请重置筛选。" }),
			i(Y.map((e) => e.industry)).map((t) => {
				let n = y.filter((e) => e.industry === t), r = n.filter((e) => e.star != null).length;
				return /* @__PURE__ */ (0, j.jsxs)("section", {
					className: "ds-panel ds-ranking " + H,
					children: [
						/* @__PURE__ */ (0, j.jsxs)("div", {
							className: "ds-title",
							children: [/* @__PURE__ */ (0, j.jsxs)("div", { children: [/* @__PURE__ */ (0, j.jsx)("h2", { children: t }), /* @__PURE__ */ (0, j.jsxs)("small", { children: [r ? "弛策原分 " + r + " / " + n.length : "无原分 · 采用两榜", !r && Z === "star" ? " · 按综合排序" : ""] })] }), /* @__PURE__ */ (0, j.jsx)("a", {
								href: v(t, R === "主板" || R === "港股" ? R : /创业/.test(R) ? "创业板" : /科创/.test(R) ? "科创板" : /港股/.test(R) ? "港股" : ""),
								children: "日常跟踪 ↗"
							})]
						}),
						/* @__PURE__ */ (0, j.jsxs)("div", {
							className: "ds-rankrow ds-headrow",
							children: [
								/* @__PURE__ */ (0, j.jsx)("span", { children: "股票 / 市场" }),
								/* @__PURE__ */ (0, j.jsx)("span", { children: "综合" }),
								/* @__PURE__ */ (0, j.jsx)("span", { children: "独立" }),
								/* @__PURE__ */ (0, j.jsx)("span", { children: "企鹅" }),
								/* @__PURE__ */ (0, j.jsx)("span", { children: "弛策 / 分" }),
								/* @__PURE__ */ (0, j.jsx)("span", {
									className: "wide-value",
									children: "估值"
								}),
								/* @__PURE__ */ (0, j.jsx)("span", {
									className: "rank-value",
									children: "估值"
								}),
								/* @__PURE__ */ (0, j.jsx)("span", {
									className: "rank-value",
									children: "风格"
								})
							]
						}),
						Y.filter((e) => e.industry === t).sort((e, t) => Q(e) - Q(t) || e.rank - t.rank).map((t) => {
							let n = t.pe ? "PE " + t.pe : "PB " + (t.pb || "—"), r = t.style === "兑现待验证" ? "—" : t.style, i = e.rows.find((e) => e.symbol === t.symbol), a = x?.items[t.symbol], o = a && a.industry === t.industry ? a.rank - t.rank : 0, m = a && t.newsURL && a.news !== t.newsURL, h = /* @__PURE__ */ (0, j.jsxs)(j.Fragment, { children: [
								/* @__PURE__ */ (0, j.jsxs)("b", { children: [
									t.role,
									" · ",
									r === "—" ? "业绩兑现待验证" : r
								] }),
								/* @__PURE__ */ (0, j.jsx)("p", { children: t.thesis }),
								/* @__PURE__ */ (0, j.jsxs)("p", { children: ["弛策原表核对　", t.verified] }),
								/* @__PURE__ */ (0, j.jsx)(M, {
									f: t,
									items: y,
									tracked: b
								})
							] });
							return /* @__PURE__ */ (0, j.jsx)(f, {
								stock: t.symbol,
								name: t.name,
								symbol: t.symbol,
								single: Y.length === 1,
								summary: /* @__PURE__ */ (0, j.jsxs)("summary", {
									className: "ds-rankrow",
									children: [
										/* @__PURE__ */ (0, j.jsxs)("span", { children: [
											/* @__PURE__ */ (0, j.jsx)("b", { children: t.name }),
											!!o && /* @__PURE__ */ (0, j.jsxs)("em", {
												className: "change-badge",
												children: [
													o > 0 ? "升" : "降",
													Math.abs(o),
													"名"
												]
											}),
											m && /* @__PURE__ */ (0, j.jsx)("em", {
												className: "change-badge",
												children: "公告更新"
											}),
											i && l(i) && /* @__PURE__ */ (0, j.jsx)("em", {
												className: "change-badge",
												children: "区间有调整"
											}),
											/* @__PURE__ */ (0, j.jsxs)("small", {
												className: "ticker",
												children: [/* @__PURE__ */ (0, j.jsx)("span", { children: t.symbol }), /* @__PURE__ */ (0, j.jsx)("span", {
													className: /创业|科创/.test(t.permission) ? "restricted" : "",
													children: t.permission
												})]
											})
										] }),
										/* @__PURE__ */ (0, j.jsxs)("span", { children: [/* @__PURE__ */ (0, j.jsx)("b", {
											className: t.rank === 1 ? "number-one" : void 0,
											children: t.rank
										}), /* @__PURE__ */ (0, j.jsxs)("small", { children: [t.score, /* @__PURE__ */ (0, j.jsxs)("span", {
											className: "score-src",
											children: [" · ", t.sourceCount]
										})] })] }),
										/* @__PURE__ */ (0, j.jsx)("span", { children: t.ind }),
										/* @__PURE__ */ (0, j.jsx)("span", { children: t.pen }),
										/* @__PURE__ */ (0, j.jsxs)("span", { children: [t.star ?? "—", /* @__PURE__ */ (0, j.jsx)("small", { children: t.raw ?? "无原分" })] }),
										/* @__PURE__ */ (0, j.jsxs)("span", {
											className: "wide-value",
											children: [n, /* @__PURE__ */ (0, j.jsx)("small", { children: /* @__PURE__ */ (0, j.jsx)(u, { value: t.style }) })]
										}),
										/* @__PURE__ */ (0, j.jsxs)("span", {
											className: "rank-value",
											children: [n, /* @__PURE__ */ (0, j.jsx)("small", { children: t.priced })]
										}),
										/* @__PURE__ */ (0, j.jsx)("span", {
											className: "rank-value",
											children: /* @__PURE__ */ (0, j.jsx)(u, { value: t.style })
										})
									]
								}),
								children: i ? /* @__PURE__ */ (0, j.jsxs)(j.Fragment, { children: [/* @__PURE__ */ (0, j.jsx)(d, {
									r: i,
									f: t,
									extra: h
								}), /* @__PURE__ */ (0, j.jsx)(p, {
									r: i,
									d: e
								})] }) : /* @__PURE__ */ (0, j.jsxs)("div", {
									className: "ds-body",
									children: [
										/* @__PURE__ */ (0, j.jsx)(s, {
											code: t.symbol,
											tracked: !1,
											held: !1,
											canCompare: !0
										}),
										h,
										/* @__PURE__ */ (0, j.jsx)(c, { f: t })
									]
								})
							}, t.symbol);
						})
					]
				}, t);
			})
		] }) : !e.busy && !e.error && (T() ? /* @__PURE__ */ (0, j.jsx)("p", {
			className: "ds-alert",
			children: "研究包加载失败或与跟踪版本不符。请检查更新。"
		}) : /* @__PURE__ */ (0, j.jsx)(r, {}))
	] });
}
export { P as default };
