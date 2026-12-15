import { _ as e, a as t, c as n, d as r, f as i, g as a, h as o, i as s, l as c, m as l, n as u, p as d, r as f, s as p, t as m, u as h } from "./monitor-ApTIQk7y.js";
import { $ as g, E as _, G as v, J as y, N as b, O as x, P as S, T as C, U as w, V as T, W as E, Z as D, _ as O, n as k, o as A, r as j } from "./preferences-BvHMIwR_.js";
import { a as M, o as N, s as P } from "./nav-Bkdp4TFX.js";
// src/history-report.tsx
var F = /* @__PURE__ */ g(D()), I = k();
async function L(e) {
	let { history: t } = await C("history.enc", e), n = new DOMParser().parseFromString(t, "text/html"), r = Array.from(n.querySelectorAll("section[id]"), (e) => ({
		title: e.querySelector("h2")?.textContent || "",
		rows: Array.from(e.querySelectorAll("tr"), (e) => Array.from(e.cells, (e) => Array.from(e.childNodes, (e) => e.textContent).join(" ")))
	}));
	if (r.length !== 4 || !r.every((e) => e.rows.length > 1)) throw Error("history");
	return {
		notes: Array.from(n.querySelectorAll("p"), (e) => e.textContent || ""),
		groups: r
	};
}
function R() {
	let [e, t] = F.useState(), [n, r] = F.useState(!1);
	return F.useEffect(() => {
		let r = T();
		if (!r || !n || e) return;
		let i = !0;
		return L(r).then((e) => {
			i && T() === r && t(e);
		}).catch(() => {
			i && t(null);
		}), () => {
			i = !1;
		};
	}, [n]), T() ? /* @__PURE__ */ (0, I.jsxs)("details", {
		className: "ds-panel archive-tables",
		onToggle: (e) => r(e.currentTarget.open),
		children: [/* @__PURE__ */ (0, I.jsx)("summary", { children: "历史四行业排名 · 2026-12-09" }), e === null ? /* @__PURE__ */ (0, I.jsx)("p", {
			role: "alert",
			children: "历史报告暂时无法读取，请收起后重试。"
		}) : e ? /* @__PURE__ */ (0, I.jsxs)(I.Fragment, { children: [e.notes.map((e, t) => /* @__PURE__ */ (0, I.jsx)("p", { children: e }, t)), e.groups.map((e) => /* @__PURE__ */ (0, I.jsxs)("div", { children: [/* @__PURE__ */ (0, I.jsx)("h3", { children: e.title }), /* @__PURE__ */ (0, I.jsx)("div", {
			className: "ds-over",
			children: /* @__PURE__ */ (0, I.jsxs)("table", { children: [/* @__PURE__ */ (0, I.jsx)("thead", { children: /* @__PURE__ */ (0, I.jsx)("tr", { children: e.rows[0].map((e, t) => /* @__PURE__ */ (0, I.jsx)("th", { children: e }, t)) }) }), /* @__PURE__ */ (0, I.jsx)("tbody", { children: e.rows.slice(1).map((e, t) => /* @__PURE__ */ (0, I.jsx)("tr", { children: e.map((e, t) => /* @__PURE__ */ (0, I.jsx)("td", { children: e }, t)) }, t)) })] })
		})] }, e.title))] }) : /* @__PURE__ */ (0, I.jsx)("p", { children: "读取中…" })]
	}) : null;
}
// src/research.tsx
function z({ f: e, items: t, tracked: n }) {
	if (e.permission === "主板") return null;
	if (e.alt) return /* @__PURE__ */ (0, I.jsxs)("div", {
		className: "primary-alt",
		children: [/* @__PURE__ */ (0, I.jsx)(m, { name: e.alt }), /* @__PURE__ */ (0, I.jsx)("small", { children: "沿用已核实的日常候补" })]
	});
	let r = E(e, t), i = r[0];
	return i ? /* @__PURE__ */ (0, I.jsxs)("div", {
		className: "fallback",
		children: [
			/* @__PURE__ */ (0, I.jsxs)("p", { children: [
				"主板顺延 · ",
				/* @__PURE__ */ (0, I.jsxs)("a", {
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
			/* @__PURE__ */ (0, I.jsx)("small", { children: n.has(i.symbol) ? "已在日常跟踪，避免重复计入。" : "按行业综合名次顺延，仅供研究，未新增提醒。" }),
			r.length > 1 && /* @__PURE__ */ (0, I.jsxs)("details", { children: [/* @__PURE__ */ (0, I.jsx)("summary", { children: "按综合排名查看其余候补" }), r.filter((e) => e !== i).map((e) => /* @__PURE__ */ (0, I.jsxs)("p", { children: [
				/* @__PURE__ */ (0, I.jsxs)("a", {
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
	}) : /* @__PURE__ */ (0, I.jsx)("p", {
		className: "fallback-none",
		children: "本行业后续名次没有主板候补。"
	});
}
function B({ busy: e }) {
	let t = b(e), [n, r] = F.useState(""), i = t?.sections.find((e) => e.key === n) ?? t?.sections[0], a = A(), o = !!t?.validThrough && t.validThrough < a;
	return /* @__PURE__ */ (0, I.jsxs)("details", {
		className: "ds-panel research-summary",
		children: [
			/* @__PURE__ */ (0, I.jsxs)("summary", { children: [/* @__PURE__ */ (0, I.jsxs)("div", {
				className: "outlook-lead",
				children: [/* @__PURE__ */ (0, I.jsxs)("div", { children: [/* @__PURE__ */ (0, I.jsx)("b", { children: "市场判断" }), t && /* @__PURE__ */ (0, I.jsxs)(I.Fragment, { children: [/* @__PURE__ */ (0, I.jsxs)("time", {
					dateTime: t.date,
					children: [t.date, " 更新"]
				}), /* @__PURE__ */ (0, I.jsx)("small", {
					className: o ? "due" : "",
					children: w(t.validThrough, a)
				})] })] }), t ? /* @__PURE__ */ (0, I.jsx)("p", { children: o ? "上期观点已到期，展开查看当时的判断和依据。" : t.summary }) : /* @__PURE__ */ (0, I.jsx)("p", {
					role: "status",
					children: t === void 0 ? "正在读取市场观点…" : "市场观点未载入，请点「检查更新」重试。"
				})]
			}), /* @__PURE__ */ (0, I.jsx)(y, {
				size: 17,
				"aria-hidden": "true"
			})] }),
			t && /* @__PURE__ */ (0, I.jsxs)(I.Fragment, { children: [
				o && /* @__PURE__ */ (0, I.jsxs)("p", { children: [/* @__PURE__ */ (0, I.jsx)("b", { children: "上期判断　" }), t.summary] }),
				t.impact && /* @__PURE__ */ (0, I.jsx)("p", {
					className: "outlook-impact",
					children: t.impact
				}),
				i && /* @__PURE__ */ (0, I.jsxs)(I.Fragment, { children: [/* @__PURE__ */ (0, I.jsx)("div", {
					className: "outlook-switch",
					role: "group",
					"aria-label": "市场研究分类",
					children: t.sections.map((e) => /* @__PURE__ */ (0, I.jsx)("button", {
						type: "button",
						"aria-pressed": i.key === e.key,
						"aria-controls": "outlook-cards",
						onClick: () => r(e.key),
						children: e.key === "changes" && o ? "当期变化" : e.title
					}, e.key))
				}), /* @__PURE__ */ (0, I.jsx)("div", {
					id: "outlook-cards",
					className: "outlook-cards",
					children: i.items.map((e, t) => /* @__PURE__ */ (0, I.jsxs)("article", { children: [
						/* @__PURE__ */ (0, I.jsxs)("header", { children: [/* @__PURE__ */ (0, I.jsx)("b", { children: e.title }), e.label && /* @__PURE__ */ (0, I.jsx)("small", { children: e.label })] }),
						/* @__PURE__ */ (0, I.jsx)("p", { children: e.detail }),
						/* @__PURE__ */ (0, I.jsxs)("footer", { children: [
							e.date && /* @__PURE__ */ (0, I.jsx)("time", {
								dateTime: e.date,
								children: e.date
							}),
							e.validThrough && /* @__PURE__ */ (0, I.jsx)("span", {
								className: e.validThrough < a ? "due" : "",
								children: w(e.validThrough, a)
							}),
							e.source ? /* @__PURE__ */ (0, I.jsx)("a", {
								target: "_blank",
								rel: "noreferrer",
								href: e.source,
								"aria-label": e.title + " · 查看来源",
								children: "来源 ↗"
							}) : i.key === "authors" && /* @__PURE__ */ (0, I.jsx)("span", { children: "未附原文链接" })
						] })
					] }, t))
				})] })
			] }),
			t?.source && /* @__PURE__ */ (0, I.jsx)("footer", {
				className: "outlook-links",
				children: /* @__PURE__ */ (0, I.jsxs)("a", {
					href: t.source,
					target: "_blank",
					rel: "noreferrer",
					children: [t.sourceLabel || "相关资料", " ↗"]
				})
			})
		]
	});
}
function V({ d: e }) {
	let n = T() ? e.hub : void 0;
	return /* @__PURE__ */ (0, I.jsxs)(I.Fragment, { children: [
		/* @__PURE__ */ (0, I.jsx)(t, {
			d: e,
			note: "2027　/　市场与公司",
			title: "2027 研究"
		}),
		/* @__PURE__ */ (0, I.jsx)(B, { busy: e.busy }),
		n ? /* @__PURE__ */ (0, I.jsxs)(I.Fragment, { children: [/* @__PURE__ */ (0, I.jsx)(R, {}), /* @__PURE__ */ (0, I.jsx)(W, {
			d: e,
			hub: n
		})] }) : /* @__PURE__ */ (0, I.jsxs)(I.Fragment, { children: [!e.busy && T() && /* @__PURE__ */ (0, I.jsx)("p", {
			className: "ds-alert",
			children: "完整研究版本待核，当前显示独立排名。请检查更新。"
		}), /* @__PURE__ */ (0, I.jsx)(U, { busy: e.busy })] })
	] });
}
function H(t, n) {
	let r = j.has("q") || j.has("sector"), i = (e, t = "") => r ? j.get(e) || t : null, [o, s] = S("rq", "", i("q")), [l, u] = S("sector", "", i("sector")), [d, f] = S("kind", "rank", i("order", "rank")), [m, g] = S("rp", "", i("market")), [_, v] = S("rs", "", i("style")), [y, b] = S("rankView", "rank"), [x, C] = F.useState(!1), [w, T] = S("rpending", "", i("verify")), E = t.filter((e) => e.style !== "兑现待验证").map((e) => e.style), D = N(t, {
		sector: l,
		perm: m,
		style: _,
		pending: w,
		q: o
	}), k = !n && D.some((e) => e.star != null), A = n ? ["pe", "pb"].includes(d) ? d : "rank" : d === "star" && !k ? "rank" : d;
	return {
		choices: D,
		sort: A,
		perm: m,
		value: y,
		filters: /* @__PURE__ */ (0, I.jsxs)(I.Fragment, { children: [
			/* @__PURE__ */ (0, I.jsxs)("div", {
				className: "industry-pick",
				children: [
					/* @__PURE__ */ (0, I.jsx)(p, {
						name: "行业",
						v: l,
						change: u,
						options: c("全部行业", t.map((e) => e.industry))
					}),
					/* @__PURE__ */ (0, I.jsx)("div", {
						className: "ds-tabs",
						role: "group",
						"aria-label": "按行业筛选",
						children: h(t.map((e) => e.industry)).map((e) => /* @__PURE__ */ (0, I.jsx)("button", {
							type: "button",
							"aria-pressed": l === e,
							onClick: () => u(l === e ? "" : e),
							children: e
						}, e))
					}),
					/* @__PURE__ */ (0, I.jsxs)("button", {
						type: "button",
						className: "only-main",
						"aria-pressed": m === "主板",
						onClick: () => g(m === "主板" ? "" : "主板"),
						children: [/* @__PURE__ */ (0, I.jsx)("i", { "aria-hidden": "true" }), "仅主板"]
					})
				]
			}),
			/* @__PURE__ */ (0, I.jsxs)("div", {
				className: "ds-controls research-tools " + (x ? "show" : ""),
				children: [
					/* @__PURE__ */ (0, I.jsxs)("label", { children: ["排序", /* @__PURE__ */ (0, I.jsx)("select", {
						value: A,
						onChange: (e) => {
							f(e.target.value), n && b(e.target.value === "rank" ? "rank" : "value");
						},
						children: n ? /* @__PURE__ */ (0, I.jsxs)(I.Fragment, { children: [
							/* @__PURE__ */ (0, I.jsx)("option", {
								value: "rank",
								children: "独立排名"
							}),
							/* @__PURE__ */ (0, I.jsx)("option", {
								value: "pe",
								children: "PE 从低到高"
							}),
							/* @__PURE__ */ (0, I.jsx)("option", {
								value: "pb",
								children: "PB 从低到高"
							})
						] }) : /* @__PURE__ */ (0, I.jsxs)(I.Fragment, { children: [
							/* @__PURE__ */ (0, I.jsx)("option", {
								value: "rank",
								children: "综合排名"
							}),
							/* @__PURE__ */ (0, I.jsx)("option", {
								value: "ind",
								children: "独立排名"
							}),
							/* @__PURE__ */ (0, I.jsx)("option", {
								value: "pen",
								children: "企鹅法则"
							}),
							/* @__PURE__ */ (0, I.jsx)("option", {
								value: "star",
								disabled: !k,
								children: k ? "弛策评分" : "弛策暂无原分"
							})
						] })
					})] }),
					/* @__PURE__ */ (0, I.jsx)(p, {
						name: "市场",
						v: m,
						change: g,
						options: c("全部市场", t.map((e) => e.permission))
					}),
					/* @__PURE__ */ (0, I.jsx)(p, {
						name: "投资风格",
						v: _,
						change: (e) => {
							v(e), e && T("");
						},
						options: c("全部风格", E)
					}),
					/* @__PURE__ */ (0, I.jsxs)("label", {
						className: "rank-search",
						children: [
							"搜索",
							/* @__PURE__ */ (0, I.jsx)(a, {
								size: 16,
								"aria-hidden": "true"
							}),
							/* @__PURE__ */ (0, I.jsx)("input", {
								type: "search",
								placeholder: "名称、代码或业务",
								value: o,
								onChange: (e) => s(e.target.value)
							})
						]
					}),
					/* @__PURE__ */ (0, I.jsxs)("button", {
						className: "rank-more",
						"aria-label": x ? "收起筛选" : "更多筛选",
						"aria-expanded": x,
						onClick: () => C(!x),
						children: [/* @__PURE__ */ (0, I.jsx)(e, {
							size: 17,
							"aria-hidden": "true"
						}), x ? "收起" : "筛选"]
					}),
					/* @__PURE__ */ (0, I.jsxs)("label", {
						className: "pending",
						children: [/* @__PURE__ */ (0, I.jsx)("input", {
							type: "checkbox",
							checked: !!w,
							onChange: (e) => {
								T(e.target.checked ? "1" : ""), v("");
							}
						}), "仅看业绩待验证"]
					})
				]
			}),
			/* @__PURE__ */ (0, I.jsxs)("div", {
				className: "rank-switch",
				role: "group",
				"aria-label": "排名视图",
				children: [["rank", "value"].map((e) => /* @__PURE__ */ (0, I.jsxs)("button", {
					"aria-pressed": y === e,
					onClick: () => b(e),
					children: [e === "rank" ? n ? "独立研究" : "四榜" : "估值与风格", y === e && /* @__PURE__ */ (0, I.jsxs)("span", { children: [D.length, " 家"] })]
				}, e)), /* @__PURE__ */ (0, I.jsx)("button", {
					className: "rank-reset",
					onClick: () => {
						for (let e of [
							s,
							u,
							g,
							v,
							T
						]) e("");
						f("rank"), r && location.replace(O + "?view=research");
					},
					children: r ? "返回研究榜" : "重置"
				})]
			}),
			(_ || m || w || o) && /* @__PURE__ */ (0, I.jsx)("small", {
				className: "rank-applied",
				children: [
					o,
					_,
					m === "主板" ? "仅主板 · 保留原名次" : m,
					w ? "业绩待验证" : ""
				].filter(Boolean).join(" · ")
			}),
			!D.length && /* @__PURE__ */ (0, I.jsx)("p", { children: "未找到匹配公司，请重置筛选。" })
		] })
	};
}
function U({ busy: e }) {
	let [t, n] = F.useState();
	F.useEffect(() => {
		if (e) return;
		let t = !0;
		return x("public-research.json").then((e) => e.json()).then((e) => {
			t && n(P(e, A()));
		}).catch(() => {
			t && n(null);
		}), () => {
			t = !1;
		};
	}, [e]), r(!!t);
	let a = (t?.stocks ?? []).map((e) => ({
		...e,
		permission: v(e.symbol)
	})), { choices: o, sort: s, value: c, filters: l } = H(a, !0);
	if (!t) return /* @__PURE__ */ (0, I.jsx)("p", {
		role: "status",
		children: t === void 0 || e ? "正在读取独立研究…" : "独立排名未载入或版本待核，请点「检查更新」重试。"
	});
	let u = c === "value";
	return /* @__PURE__ */ (0, I.jsxs)(I.Fragment, { children: [
		/* @__PURE__ */ (0, I.jsxs)("div", {
			className: "ds-title ranking-top",
			children: [
				/* @__PURE__ */ (0, I.jsx)("h2", { children: "行业排名" }),
				/* @__PURE__ */ (0, I.jsxs)("small", { children: [
					h(a.map((e) => e.industry)).length,
					" 行业 · ",
					a.length,
					" 家"
				] }),
				/* @__PURE__ */ (0, I.jsxs)("small", { children: [
					t.stamp,
					" 独立研究 · ",
					t.date,
					" 估值"
				] })
			]
		}),
		l,
		/* @__PURE__ */ (0, I.jsxs)("div", {
			className: "ds-section-summary",
			children: ["行业内排名依据业务兑现 30%、增长可见度 25%、利润与收现质量 25%、估值余地 20%。", s === "pe" && "亏损公司排在正市盈率公司之后。"]
		}),
		h(o.map((e) => e.industry)).map((e) => {
			let n = o.filter((t) => t.industry === e).sort((e, t) => M(e, t, s));
			return /* @__PURE__ */ (0, I.jsxs)("section", {
				className: "ds-panel ds-ranking public-ranks",
				children: [
					/* @__PURE__ */ (0, I.jsx)("div", {
						className: "ds-title",
						children: /* @__PURE__ */ (0, I.jsxs)("div", { children: [/* @__PURE__ */ (0, I.jsx)("h2", { children: e }), /* @__PURE__ */ (0, I.jsxs)("small", { children: [n.length, " 家"] })] })
					}),
					/* @__PURE__ */ (0, I.jsxs)("div", {
						className: "ds-rankrow ds-headrow",
						children: [
							/* @__PURE__ */ (0, I.jsx)("span", { children: "股票 / 市场" }),
							/* @__PURE__ */ (0, I.jsx)("span", { children: "名次" }),
							/* @__PURE__ */ (0, I.jsx)("span", { children: u ? "滚动 PE / PB" : "独立判断" }),
							/* @__PURE__ */ (0, I.jsx)("span", { children: u ? "投资风格" : "业务环节" })
						]
					}),
					n.map((e) => /* @__PURE__ */ (0, I.jsx)(i, {
						stock: e.symbol,
						name: e.name,
						symbol: e.symbol,
						single: o.length === 1,
						summary: /* @__PURE__ */ (0, I.jsxs)("summary", {
							className: "ds-rankrow",
							children: [
								/* @__PURE__ */ (0, I.jsxs)("span", { children: [/* @__PURE__ */ (0, I.jsx)("b", { children: e.name }), /* @__PURE__ */ (0, I.jsxs)("small", {
									className: "ticker",
									children: [/* @__PURE__ */ (0, I.jsx)("span", { children: e.symbol }), /* @__PURE__ */ (0, I.jsx)("span", { children: e.permission })]
								})] }),
								/* @__PURE__ */ (0, I.jsx)("span", { children: /* @__PURE__ */ (0, I.jsx)("b", { children: e.ind }) }),
								/* @__PURE__ */ (0, I.jsx)("span", { children: u ? /* @__PURE__ */ (0, I.jsxs)(I.Fragment, { children: [
									"PE ",
									e.pe,
									" · PB ",
									e.pb,
									/* @__PURE__ */ (0, I.jsx)("small", {
										className: "mobile-style",
										children: e.style
									})
								] }) : e.thesis }),
								/* @__PURE__ */ (0, I.jsx)("span", { children: u ? /* @__PURE__ */ (0, I.jsx)(d, { value: e.style }) : e.role })
							]
						}),
						children: /* @__PURE__ */ (0, I.jsxs)("div", {
							className: "ds-body",
							children: [
								/* @__PURE__ */ (0, I.jsxs)("b", { children: [
									e.industry,
									" · 独立排名第 ",
									e.ind,
									" 名"
								] }),
								/* @__PURE__ */ (0, I.jsxs)("p", { children: [
									e.role,
									" · ",
									e.style
								] }),
								/* @__PURE__ */ (0, I.jsx)("p", { children: e.thesis }),
								/* @__PURE__ */ (0, I.jsxs)("p", { children: [
									t.date,
									" 估值 · 滚动 PE ",
									e.pe,
									" · PB ",
									e.pb
								] }),
								/* @__PURE__ */ (0, I.jsx)("a", {
									href: e.url,
									target: "_blank",
									rel: "noreferrer",
									children: "查看业务依据 ↗"
								})
							]
						})
					}, e.symbol))
				]
			}, e);
		})
	] });
}
function W({ d: e, hub: t }) {
	let a = t.stocks, c = new Set(e.rows.map((e) => e.symbol)), p = o(t);
	r(!0);
	let { choices: m, sort: g, perm: v, value: y, filters: b } = H(a, !1), x = (e) => g === "star" ? e.star ?? 999 : g === "ind" ? e.ind : g === "pen" ? e.pen : e.rank, S = a.filter((e) => e.star != null).length;
	return /* @__PURE__ */ (0, I.jsxs)(I.Fragment, { children: [
		/* @__PURE__ */ (0, I.jsxs)("div", {
			className: "ds-title ranking-top",
			children: [
				/* @__PURE__ */ (0, I.jsx)("h2", { children: "行业排名" }),
				/* @__PURE__ */ (0, I.jsxs)("small", { children: [
					h(a.map((e) => e.industry)).length,
					" 行业 · ",
					a.length,
					" 家"
				] }),
				/* @__PURE__ */ (0, I.jsxs)("small", { children: [
					t.stamp,
					" 研究 · ",
					a[0]?.date || "待核",
					" 估值"
				] })
			]
		}),
		b,
		/* @__PURE__ */ (0, I.jsxs)("div", {
			className: "ds-section-summary",
			children: [
				"原分覆盖 ",
				S,
				"/",
				a.length,
				" · 其余按两榜综合，缺分不计零",
				p && " · 变化对比本机 " + p.date + " 版本"
			]
		}),
		h(m.map((e) => e.industry)).map((t) => {
			let r = a.filter((e) => e.industry === t), o = r.filter((e) => e.star != null).length;
			return /* @__PURE__ */ (0, I.jsxs)("section", {
				className: "ds-panel ds-ranking " + y,
				children: [
					/* @__PURE__ */ (0, I.jsxs)("div", {
						className: "ds-title",
						children: [/* @__PURE__ */ (0, I.jsxs)("div", { children: [/* @__PURE__ */ (0, I.jsx)("h2", { children: t }), /* @__PURE__ */ (0, I.jsxs)("small", { children: [o ? "弛策原分 " + o + " / " + r.length : "无原分 · 采用两榜", !o && g === "star" ? " · 按综合排序" : ""] })] }), /* @__PURE__ */ (0, I.jsx)("a", {
							href: _(t, v === "主板" || v === "港股" ? v : /创业/.test(v) ? "创业板" : /科创/.test(v) ? "科创板" : /港股/.test(v) ? "港股" : ""),
							children: "日常跟踪 ↗"
						})]
					}),
					/* @__PURE__ */ (0, I.jsxs)("div", {
						className: "ds-rankrow ds-headrow",
						children: [
							/* @__PURE__ */ (0, I.jsx)("span", { children: "股票 / 市场" }),
							/* @__PURE__ */ (0, I.jsx)("span", { children: "综合" }),
							/* @__PURE__ */ (0, I.jsx)("span", { children: "独立" }),
							/* @__PURE__ */ (0, I.jsx)("span", { children: "企鹅" }),
							/* @__PURE__ */ (0, I.jsx)("span", { children: "弛策 / 分" }),
							/* @__PURE__ */ (0, I.jsx)("span", {
								className: "wide-value",
								children: "估值"
							}),
							/* @__PURE__ */ (0, I.jsx)("span", {
								className: "rank-value",
								children: "估值"
							}),
							/* @__PURE__ */ (0, I.jsx)("span", {
								className: "rank-value",
								children: "风格"
							})
						]
					}),
					m.filter((e) => e.industry === t).sort((e, t) => x(e) - x(t) || e.rank - t.rank).map((t) => {
						let r = t.pe ? "PE " + t.pe : "PB " + (t.pb || "—"), o = t.style === "兑现待验证" ? "—" : t.style, h = e.rows.find((e) => e.symbol === t.symbol), g = p?.items[t.symbol], _ = g && g.industry === t.industry ? g.rank - t.rank : 0, v = g && t.newsURL && g.news !== t.newsURL, y = /* @__PURE__ */ (0, I.jsxs)(I.Fragment, { children: [
							/* @__PURE__ */ (0, I.jsxs)("b", { children: [
								t.role,
								" · ",
								o === "—" ? "业绩兑现待验证" : o
							] }),
							/* @__PURE__ */ (0, I.jsx)("p", { children: t.thesis }),
							/* @__PURE__ */ (0, I.jsxs)("p", { children: ["弛策原表核对　", t.verified] }),
							/* @__PURE__ */ (0, I.jsx)(z, {
								f: t,
								items: a,
								tracked: c
							})
						] });
						return /* @__PURE__ */ (0, I.jsx)(i, {
							stock: t.symbol,
							name: t.name,
							symbol: t.symbol,
							single: m.length === 1,
							summary: /* @__PURE__ */ (0, I.jsxs)("summary", {
								className: "ds-rankrow",
								children: [
									/* @__PURE__ */ (0, I.jsxs)("span", { children: [
										/* @__PURE__ */ (0, I.jsx)("b", { children: t.name }),
										!!_ && /* @__PURE__ */ (0, I.jsxs)("em", {
											className: "change-badge",
											children: [
												_ > 0 ? "升" : "降",
												Math.abs(_),
												"名"
											]
										}),
										v && /* @__PURE__ */ (0, I.jsx)("em", {
											className: "change-badge",
											children: "公告更新"
										}),
										h && n(h) && /* @__PURE__ */ (0, I.jsx)("em", {
											className: "change-badge",
											children: "区间有调整"
										}),
										/* @__PURE__ */ (0, I.jsxs)("small", {
											className: "ticker",
											children: [/* @__PURE__ */ (0, I.jsx)("span", { children: t.symbol }), /* @__PURE__ */ (0, I.jsx)("span", {
												className: /创业|科创/.test(t.permission) ? "restricted" : "",
												children: t.permission
											})]
										})
									] }),
									/* @__PURE__ */ (0, I.jsxs)("span", { children: [/* @__PURE__ */ (0, I.jsx)("b", {
										className: t.rank === 1 ? "number-one" : void 0,
										children: t.rank
									}), /* @__PURE__ */ (0, I.jsxs)("small", { children: [t.score, /* @__PURE__ */ (0, I.jsxs)("span", {
										className: "score-src",
										children: [" · ", t.sourceCount]
									})] })] }),
									/* @__PURE__ */ (0, I.jsx)("span", { children: t.ind }),
									/* @__PURE__ */ (0, I.jsx)("span", { children: t.pen }),
									/* @__PURE__ */ (0, I.jsxs)("span", { children: [t.star ?? "—", /* @__PURE__ */ (0, I.jsx)("small", { children: t.raw ?? "无原分" })] }),
									/* @__PURE__ */ (0, I.jsxs)("span", {
										className: "wide-value",
										children: [r, /* @__PURE__ */ (0, I.jsx)("small", { children: /* @__PURE__ */ (0, I.jsx)(d, { value: t.style }) })]
									}),
									/* @__PURE__ */ (0, I.jsxs)("span", {
										className: "rank-value",
										children: [r, /* @__PURE__ */ (0, I.jsx)("small", { children: t.priced })]
									}),
									/* @__PURE__ */ (0, I.jsx)("span", {
										className: "rank-value",
										children: /* @__PURE__ */ (0, I.jsx)(d, { value: t.style })
									})
								]
							}),
							children: h ? /* @__PURE__ */ (0, I.jsxs)(I.Fragment, { children: [/* @__PURE__ */ (0, I.jsx)(u, {
								r: h,
								f: t,
								extra: y
							}), /* @__PURE__ */ (0, I.jsx)(f, {
								r: h,
								d: e
							})] }) : /* @__PURE__ */ (0, I.jsxs)("div", {
								className: "ds-body",
								children: [
									/* @__PURE__ */ (0, I.jsx)(l, {
										code: t.symbol,
										tracked: !1,
										held: !1,
										canCompare: !0
									}),
									y,
									/* @__PURE__ */ (0, I.jsx)(s, { f: t })
								]
							})
						}, t.symbol);
					})
				]
			}, t);
		})
	] });
}
export { V as default };
