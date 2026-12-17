import { _ as e, a as t, c as n, d as r, f as i, g as a, h as o, i as s, l as c, m as l, n as u, p as d, r as f, s as p, t as m, u as h } from "./monitor-BueMjBJf.js";
import { E as g, G as _, N as v, O as y, P as b, Q as x, T as S, U as C, V as w, W as T, X as E, Y as D, Z as O, _ as k, n as A, o as j, r as M, rt as N, tt as P } from "./preferences-Zir4t2s2.js";
import { o as F, r as I } from "./FreshnessPanel-DJReJsVV.js";
import { a as L, o as R, s as z } from "./nav-BaqNJxr0.js";
// src/history-report.tsx
var B = /* @__PURE__ */ N(P()), V = A();
async function H(e) {
	let { history: t } = await S("history.enc", e), n = new DOMParser().parseFromString(t, "text/html"), r = Array.from(n.querySelectorAll("section[id]"), (e) => ({
		title: e.querySelector("h2")?.textContent || "",
		rows: Array.from(e.querySelectorAll("tr"), (e) => Array.from(e.cells, (e) => Array.from(e.childNodes, (e) => e.textContent).join(" ")))
	}));
	if (r.length !== 4 || !r.every((e) => e.rows.length > 1)) throw Error("history");
	return {
		notes: Array.from(n.querySelectorAll("p"), (e) => e.textContent || ""),
		groups: r
	};
}
function U() {
	let [e, t] = B.useState(), [n, r] = B.useState(!1);
	return B.useEffect(() => {
		let r = w();
		if (!r || !n || e) return;
		let i = !0;
		return H(r).then((e) => {
			i && w() === r && t(e);
		}).catch(() => {
			i && t(null);
		}), () => {
			i = !1;
		};
	}, [n]), w() ? /* @__PURE__ */ (0, V.jsxs)("details", {
		className: "ds-panel archive-tables",
		onToggle: (e) => r(e.currentTarget.open),
		children: [/* @__PURE__ */ (0, V.jsx)("summary", { children: "历史四行业排名 · 2026-12-09" }), e === null ? /* @__PURE__ */ (0, V.jsx)("p", {
			role: "alert",
			children: "历史报告暂时无法读取，请收起后重试。"
		}) : e ? /* @__PURE__ */ (0, V.jsxs)(V.Fragment, { children: [e.notes.map((e, t) => /* @__PURE__ */ (0, V.jsx)("p", { children: e }, t)), e.groups.map((e) => /* @__PURE__ */ (0, V.jsxs)("div", { children: [/* @__PURE__ */ (0, V.jsx)("h3", { children: e.title }), /* @__PURE__ */ (0, V.jsx)("div", {
			className: "ds-over",
			children: /* @__PURE__ */ (0, V.jsxs)("table", { children: [/* @__PURE__ */ (0, V.jsx)("thead", { children: /* @__PURE__ */ (0, V.jsx)("tr", { children: e.rows[0].map((e, t) => /* @__PURE__ */ (0, V.jsx)("th", { children: e }, t)) }) }), /* @__PURE__ */ (0, V.jsx)("tbody", { children: e.rows.slice(1).map((e, t) => /* @__PURE__ */ (0, V.jsx)("tr", { children: e.map((e, t) => /* @__PURE__ */ (0, V.jsx)("td", { children: e }, t)) }, t)) })] })
		})] }, e.title))] }) : /* @__PURE__ */ (0, V.jsx)("p", { children: "读取中…" })]
	}) : null;
}
// src/research.tsx
function W({ f: e, items: t, tracked: n, excluded: r }) {
	if (e.permission === "主板") return null;
	if (e.alt) return /* @__PURE__ */ (0, V.jsxs)("div", {
		className: "primary-alt",
		children: [/* @__PURE__ */ (0, V.jsx)(m, { name: e.alt }), /* @__PURE__ */ (0, V.jsx)("small", { children: "按本期综合排名顺延，仅供研究。日常跟踪名单单独确认。" })]
	});
	let i = T(e, t).filter((e) => !r.has(e.symbol)), a = i[0];
	return a ? /* @__PURE__ */ (0, V.jsxs)("div", {
		className: "fallback",
		children: [
			/* @__PURE__ */ (0, V.jsxs)("p", { children: [
				"主板顺延 · ",
				/* @__PURE__ */ (0, V.jsxs)("a", {
					href: k + "?view=research&q=" + a.symbol,
					children: [
						a.name,
						"（",
						a.symbol,
						"）↗"
					]
				}),
				" · 第 ",
				a.rank,
				" 名"
			] }),
			/* @__PURE__ */ (0, V.jsx)("small", { children: n.has(a.symbol) ? "已在日常跟踪，避免重复计入。" : "按行业综合名次顺延，仅供研究，未新增提醒。" }),
			i.length > 1 && /* @__PURE__ */ (0, V.jsxs)("details", { children: [/* @__PURE__ */ (0, V.jsx)("summary", { children: "按综合排名查看其余候补" }), i.filter((e) => e !== a).map((e) => /* @__PURE__ */ (0, V.jsxs)("p", { children: [
				/* @__PURE__ */ (0, V.jsxs)("a", {
					href: k + "?view=research&q=" + e.symbol,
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
	}) : /* @__PURE__ */ (0, V.jsx)("p", {
		className: "fallback-none",
		children: "本行业后续名次没有主板候补。"
	});
}
function G({ busy: e }) {
	let t = v(e), [n, r] = B.useState(""), i = t?.sections.find((e) => e.key === n) ?? t?.sections[0], a = j(), o = !!t?.validThrough && t.validThrough < a;
	return /* @__PURE__ */ (0, V.jsxs)("details", {
		className: "ds-panel research-summary",
		children: [
			/* @__PURE__ */ (0, V.jsxs)("summary", { children: [/* @__PURE__ */ (0, V.jsxs)("div", {
				className: "outlook-lead",
				children: [/* @__PURE__ */ (0, V.jsxs)("div", { children: [/* @__PURE__ */ (0, V.jsx)("b", { children: "市场判断" }), t && /* @__PURE__ */ (0, V.jsxs)(V.Fragment, { children: [/* @__PURE__ */ (0, V.jsxs)("time", {
					dateTime: t.date,
					children: [t.date, " 更新"]
				}), /* @__PURE__ */ (0, V.jsx)("small", {
					className: o ? "due" : "",
					children: C(t.validThrough, a)
				})] })] }), t ? /* @__PURE__ */ (0, V.jsx)("p", { children: o ? "上期观点已到期，展开查看当时的判断和依据。" : t.summary }) : /* @__PURE__ */ (0, V.jsx)("p", {
					role: "status",
					children: t === void 0 ? "正在读取市场观点…" : "市场观点未载入，请点「检查更新」重试。"
				})]
			}), /* @__PURE__ */ (0, V.jsx)(x, {
				size: 17,
				"aria-hidden": "true"
			})] }),
			t && /* @__PURE__ */ (0, V.jsxs)(V.Fragment, { children: [
				o && /* @__PURE__ */ (0, V.jsxs)("p", { children: [/* @__PURE__ */ (0, V.jsx)("b", { children: "上期判断　" }), t.summary] }),
				t.impact && /* @__PURE__ */ (0, V.jsx)("p", {
					className: "outlook-impact",
					children: t.impact
				}),
				i && /* @__PURE__ */ (0, V.jsxs)(V.Fragment, { children: [/* @__PURE__ */ (0, V.jsx)("div", {
					className: "outlook-switch",
					role: "group",
					"aria-label": "市场研究分类",
					children: t.sections.map((e) => /* @__PURE__ */ (0, V.jsx)("button", {
						type: "button",
						"aria-pressed": i.key === e.key,
						"aria-controls": "outlook-cards",
						onClick: () => r(e.key),
						children: e.key === "changes" && o ? "当期变化" : e.title
					}, e.key))
				}), /* @__PURE__ */ (0, V.jsx)("div", {
					id: "outlook-cards",
					className: "outlook-cards",
					children: i.items.map((e, t) => /* @__PURE__ */ (0, V.jsxs)("article", { children: [
						/* @__PURE__ */ (0, V.jsxs)("header", { children: [/* @__PURE__ */ (0, V.jsx)("b", { children: e.title }), e.label && /* @__PURE__ */ (0, V.jsx)("small", { children: e.label })] }),
						/* @__PURE__ */ (0, V.jsx)("p", { children: e.detail }),
						/* @__PURE__ */ (0, V.jsxs)("footer", { children: [
							e.date && /* @__PURE__ */ (0, V.jsx)("time", {
								dateTime: e.date,
								children: e.date
							}),
							e.validThrough && /* @__PURE__ */ (0, V.jsx)("span", {
								className: e.validThrough < a ? "due" : "",
								children: C(e.validThrough, a)
							}),
							e.source ? /* @__PURE__ */ (0, V.jsx)("a", {
								target: "_blank",
								rel: "noreferrer",
								href: e.source,
								"aria-label": e.title + " · 查看来源",
								children: "来源 ↗"
							}) : i.key === "authors" && /* @__PURE__ */ (0, V.jsx)("span", { children: "未附原文链接" })
						] })
					] }, t))
				})] })
			] }),
			t?.source && /* @__PURE__ */ (0, V.jsx)("footer", {
				className: "outlook-links",
				children: /* @__PURE__ */ (0, V.jsxs)("a", {
					href: t.source,
					target: "_blank",
					rel: "noreferrer",
					children: [t.sourceLabel || "相关资料", " ↗"]
				})
			})
		]
	});
}
function K({ d: e }) {
	let n = w() ? e.hub : void 0;
	return /* @__PURE__ */ (0, V.jsxs)(V.Fragment, { children: [
		/* @__PURE__ */ (0, V.jsx)(t, {
			d: e,
			note: "2027　/　市场与公司",
			title: "2027 研究"
		}),
		/* @__PURE__ */ (0, V.jsx)(G, { busy: e.busy }),
		n ? /* @__PURE__ */ (0, V.jsxs)(V.Fragment, { children: [/* @__PURE__ */ (0, V.jsx)(U, {}), /* @__PURE__ */ (0, V.jsx)(Q, {
			d: e,
			hub: n
		})] }) : /* @__PURE__ */ (0, V.jsxs)(V.Fragment, { children: [!e.busy && w() && /* @__PURE__ */ (0, V.jsx)("p", {
			className: "ds-alert",
			children: "完整研究版本待核，当前显示独立排名。请检查更新。"
		}), /* @__PURE__ */ (0, V.jsx)(J, { busy: e.busy })] })
	] });
}
function q(t, n) {
	let r = M.has("q") || M.has("sector"), i = (e, t = "") => r ? M.get(e) || t : null, [o, s] = b("rq", "", i("q")), [l, u] = b("sector", "", i("sector")), [d, f] = b("kind", "rank", i("order", "rank")), [m, g] = b("rp", "", i("market")), [_, v] = b("rs", "", i("style")), [y, x] = b("rankView", "rank"), [S, C] = B.useState(!1), [w, T] = b("rpending", "", i("verify")), E = t.filter((e) => e.style !== "兑现待验证").map((e) => e.style), D = R(t, {
		sector: l,
		perm: m,
		style: _,
		pending: w,
		q: o
	}), O = !n && D.some((e) => e.star != null), A = n ? ["pe", "pb"].includes(d) ? d : "rank" : d === "star" && !O ? "rank" : d;
	return {
		choices: D,
		sort: A,
		perm: m,
		value: y,
		filters: /* @__PURE__ */ (0, V.jsxs)(V.Fragment, { children: [
			/* @__PURE__ */ (0, V.jsxs)("div", {
				className: "industry-pick",
				children: [
					/* @__PURE__ */ (0, V.jsx)(p, {
						name: "行业",
						v: l,
						change: u,
						options: c("全部行业", t.map((e) => e.industry))
					}),
					/* @__PURE__ */ (0, V.jsx)("div", {
						className: "ds-tabs",
						role: "group",
						"aria-label": "按行业筛选",
						children: h(t.map((e) => e.industry)).map((e) => /* @__PURE__ */ (0, V.jsx)("button", {
							type: "button",
							"aria-pressed": l === e,
							onClick: () => u(l === e ? "" : e),
							children: e
						}, e))
					}),
					/* @__PURE__ */ (0, V.jsxs)("button", {
						type: "button",
						className: "only-main",
						"aria-pressed": m === "主板",
						onClick: () => g(m === "主板" ? "" : "主板"),
						children: [/* @__PURE__ */ (0, V.jsx)("i", { "aria-hidden": "true" }), "仅主板"]
					})
				]
			}),
			/* @__PURE__ */ (0, V.jsxs)("div", {
				className: "ds-controls research-tools " + (S ? "show" : ""),
				children: [
					/* @__PURE__ */ (0, V.jsxs)("label", { children: ["排序", /* @__PURE__ */ (0, V.jsx)("select", {
						value: A,
						onChange: (e) => {
							f(e.target.value), n && x(e.target.value === "rank" ? "rank" : "value");
						},
						children: n ? /* @__PURE__ */ (0, V.jsxs)(V.Fragment, { children: [
							/* @__PURE__ */ (0, V.jsx)("option", {
								value: "rank",
								children: "独立排名"
							}),
							/* @__PURE__ */ (0, V.jsx)("option", {
								value: "pe",
								children: "PE 从低到高"
							}),
							/* @__PURE__ */ (0, V.jsx)("option", {
								value: "pb",
								children: "PB 从低到高"
							})
						] }) : /* @__PURE__ */ (0, V.jsxs)(V.Fragment, { children: [
							/* @__PURE__ */ (0, V.jsx)("option", {
								value: "rank",
								children: "综合排名"
							}),
							/* @__PURE__ */ (0, V.jsx)("option", {
								value: "ind",
								children: "独立排名"
							}),
							/* @__PURE__ */ (0, V.jsx)("option", {
								value: "pen",
								children: "企鹅法则"
							}),
							/* @__PURE__ */ (0, V.jsx)("option", {
								value: "star",
								disabled: !O,
								children: O ? "星球评分" : "星球暂无原分"
							})
						] })
					})] }),
					/* @__PURE__ */ (0, V.jsx)(p, {
						name: "市场",
						v: m,
						change: g,
						options: c("全部市场", t.map((e) => e.permission))
					}),
					/* @__PURE__ */ (0, V.jsx)(p, {
						name: "投资风格",
						v: _,
						change: (e) => {
							v(e), e && T("");
						},
						options: c("全部风格", E)
					}),
					/* @__PURE__ */ (0, V.jsxs)("label", {
						className: "rank-search",
						children: [
							"搜索",
							/* @__PURE__ */ (0, V.jsx)(a, {
								size: 16,
								"aria-hidden": "true"
							}),
							/* @__PURE__ */ (0, V.jsx)("input", {
								type: "search",
								placeholder: "名称、代码或业务",
								value: o,
								onChange: (e) => s(e.target.value)
							})
						]
					}),
					/* @__PURE__ */ (0, V.jsxs)("button", {
						className: "rank-more",
						"aria-label": S ? "收起筛选" : "更多筛选",
						"aria-expanded": S,
						onClick: () => C(!S),
						children: [/* @__PURE__ */ (0, V.jsx)(e, {
							size: 17,
							"aria-hidden": "true"
						}), S ? "收起" : "筛选"]
					}),
					/* @__PURE__ */ (0, V.jsxs)("label", {
						className: "pending",
						children: [/* @__PURE__ */ (0, V.jsx)("input", {
							type: "checkbox",
							checked: !!w,
							onChange: (e) => {
								T(e.target.checked ? "1" : ""), v("");
							}
						}), "仅看业绩待验证"]
					})
				]
			}),
			/* @__PURE__ */ (0, V.jsxs)("div", {
				className: "rank-switch",
				role: "group",
				"aria-label": "排名视图",
				children: [["rank", "value"].map((e) => /* @__PURE__ */ (0, V.jsxs)("button", {
					"aria-pressed": y === e,
					onClick: () => x(e),
					children: [e === "rank" ? n ? "独立研究" : "四榜" : "估值与风格", y === e && /* @__PURE__ */ (0, V.jsxs)("span", { children: [D.length, " 家"] })]
				}, e)), /* @__PURE__ */ (0, V.jsx)("button", {
					className: "rank-reset",
					onClick: () => {
						for (let e of [
							s,
							u,
							g,
							v,
							T
						]) e("");
						f("rank"), r && location.replace(k + "?view=research");
					},
					children: r ? "返回研究榜" : "重置"
				})]
			}),
			(_ || m || w || o) && /* @__PURE__ */ (0, V.jsx)("small", {
				className: "rank-applied",
				children: [
					o,
					_,
					m === "主板" ? "仅主板 · 保留原名次" : m,
					w ? "业绩待验证" : ""
				].filter(Boolean).join(" · ")
			}),
			!D.length && /* @__PURE__ */ (0, V.jsx)("p", { children: "未找到匹配公司，请重置筛选。" })
		] })
	};
}
function J({ busy: e }) {
	let [t, n] = B.useState();
	B.useEffect(() => {
		if (e) return;
		let t = !0;
		return y("public-research.json").then((e) => e.json()).then((e) => {
			t && n(z(e, j()));
		}).catch(() => {
			t && n(null);
		}), () => {
			t = !1;
		};
	}, [e]), r(!!t);
	let a = (t?.stocks ?? []).map((e) => ({
		...e,
		permission: _(e.symbol)
	})), { choices: o, sort: s, value: c, filters: l } = q(a, !0);
	if (!t) return /* @__PURE__ */ (0, V.jsx)("p", {
		role: "status",
		children: t === void 0 || e ? "正在读取独立研究…" : "独立排名未载入或版本待核，请点「检查更新」重试。"
	});
	let u = c === "value";
	return /* @__PURE__ */ (0, V.jsxs)(V.Fragment, { children: [
		/* @__PURE__ */ (0, V.jsxs)("div", {
			className: "ds-title ranking-top",
			children: [
				/* @__PURE__ */ (0, V.jsx)("h2", { children: "行业排名" }),
				/* @__PURE__ */ (0, V.jsxs)("small", { children: [
					h(a.map((e) => e.industry)).length,
					" 行业 · ",
					a.length,
					" 家"
				] }),
				/* @__PURE__ */ (0, V.jsxs)("small", { children: [
					"公开存档 · 研究 ",
					t.stamp,
					" · 估值 ",
					t.date
				] })
			]
		}),
		l,
		/* @__PURE__ */ (0, V.jsxs)("div", {
			className: "ds-section-summary",
			children: ["行业内排名依据业务兑现 30%、增长可见度 25%、利润与收现质量 25%、估值余地 20%。", s === "pe" && "亏损公司排在正市盈率公司之后。"]
		}),
		h(o.map((e) => e.industry)).map((e) => {
			let n = o.filter((t) => t.industry === e).sort((e, t) => L(e, t, s));
			return /* @__PURE__ */ (0, V.jsxs)("section", {
				className: "ds-panel ds-ranking public-ranks",
				children: [
					/* @__PURE__ */ (0, V.jsx)("div", {
						className: "ds-title",
						children: /* @__PURE__ */ (0, V.jsxs)("div", { children: [/* @__PURE__ */ (0, V.jsx)("h2", { children: e }), /* @__PURE__ */ (0, V.jsxs)("small", { children: [n.length, " 家"] })] })
					}),
					/* @__PURE__ */ (0, V.jsxs)("div", {
						className: "ds-rankrow ds-headrow",
						children: [
							/* @__PURE__ */ (0, V.jsx)("span", { children: "股票 / 市场" }),
							/* @__PURE__ */ (0, V.jsx)("span", { children: "名次" }),
							/* @__PURE__ */ (0, V.jsx)("span", { children: u ? "滚动 PE / PB" : "独立判断" }),
							/* @__PURE__ */ (0, V.jsx)("span", { children: u ? "投资风格" : "业务环节" })
						]
					}),
					n.map((e) => /* @__PURE__ */ (0, V.jsx)(i, {
						stock: e.symbol,
						name: e.name,
						symbol: e.symbol,
						single: o.length === 1,
						summary: /* @__PURE__ */ (0, V.jsxs)("summary", {
							className: "ds-rankrow",
							children: [
								/* @__PURE__ */ (0, V.jsxs)("span", { children: [/* @__PURE__ */ (0, V.jsx)("b", { children: e.name }), /* @__PURE__ */ (0, V.jsxs)("small", {
									className: "ticker",
									children: [/* @__PURE__ */ (0, V.jsx)("span", { children: e.symbol }), /* @__PURE__ */ (0, V.jsx)("span", { children: e.permission })]
								})] }),
								/* @__PURE__ */ (0, V.jsx)("span", { children: /* @__PURE__ */ (0, V.jsx)("b", { children: e.ind }) }),
								/* @__PURE__ */ (0, V.jsx)("span", { children: u ? /* @__PURE__ */ (0, V.jsxs)(V.Fragment, { children: [
									"PE ",
									e.pe,
									" · PB ",
									e.pb,
									/* @__PURE__ */ (0, V.jsx)("small", {
										className: "mobile-style",
										children: e.style
									})
								] }) : e.thesis }),
								/* @__PURE__ */ (0, V.jsx)("span", { children: u ? /* @__PURE__ */ (0, V.jsx)(d, { value: e.style }) : e.role })
							]
						}),
						children: /* @__PURE__ */ (0, V.jsxs)("div", {
							className: "ds-body",
							children: [
								/* @__PURE__ */ (0, V.jsxs)("b", { children: [
									e.industry,
									" · 独立排名第 ",
									e.ind,
									" 名"
								] }),
								/* @__PURE__ */ (0, V.jsxs)("p", { children: [
									e.role,
									" · ",
									e.style
								] }),
								/* @__PURE__ */ (0, V.jsx)("p", { children: e.thesis }),
								/* @__PURE__ */ (0, V.jsxs)("p", { children: [
									t.date,
									" 估值 · 滚动 PE ",
									e.pe,
									" · PB ",
									e.pb
								] }),
								/* @__PURE__ */ (0, V.jsx)("a", {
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
function Y({ update: e }) {
	let t = [
		["估值", E(e.nextValuation, "16:30")],
		["排名复核", E(e.nextRank, "10:00")],
		["候选复筛", E(e.nextScreen, "10:00")]
	];
	return /* @__PURE__ */ (0, V.jsxs)("div", {
		className: "rank-schedule",
		children: [/* @__PURE__ */ (0, V.jsxs)("span", { children: [
			/* @__PURE__ */ (0, V.jsx)(F, {
				size: 15,
				"aria-hidden": "true"
			}),
			"下次更新 ",
			/* @__PURE__ */ (0, V.jsx)("span", { children: "· 北京时间" })
		] }), t.map(([e, t]) => /* @__PURE__ */ (0, V.jsxs)("span", { children: [
			e,
			" ",
			/* @__PURE__ */ (0, V.jsx)("time", {
				dateTime: t.stamp,
				children: t.label
			}),
			t.due && /* @__PURE__ */ (0, V.jsx)("em", { children: "待更新" })
		] }, e))]
	});
}
function X({ change: e }) {
	return e ? /* @__PURE__ */ (0, V.jsxs)("span", {
		className: "rank-delta " + (e.delta > 0 ? "up" : e.delta < 0 ? "down" : "flat"),
		children: [/* @__PURE__ */ (0, V.jsxs)("span", { children: ["上期 ", e.previous] }), /* @__PURE__ */ (0, V.jsx)("em", {
			title: e.label,
			children: e.delta === 0 ? "持平" : (e.delta > 0 ? "↑ " : "↓ ") + Math.abs(e.delta)
		})]
	}) : /* @__PURE__ */ (0, V.jsx)("span", { children: "暂无上期" });
}
function Z({ f: e, change: t, update: n }) {
	return /* @__PURE__ */ (0, V.jsxs)("section", {
		className: "rank-detail",
		children: [
			/* @__PURE__ */ (0, V.jsxs)("div", { children: [/* @__PURE__ */ (0, V.jsxs)("b", { children: [
				"行业综合第 ",
				e.rank,
				" 名"
			] }), t && /* @__PURE__ */ (0, V.jsxs)("span", { children: [
				"上期第 ",
				t.previous,
				" 名 · ",
				t.label
			] })] }),
			t && t.delta !== 0 && /* @__PURE__ */ (0, V.jsx)("p", { children: e.rankReason || "排名变化原因待核。" }),
			/* @__PURE__ */ (0, V.jsxs)("small", { children: [
				t && (n?.previousDate === n?.rankDate ? "同日上一版" : n?.previousDate) + " → ",
				n?.rankDate || e.researchedOn,
				" · ",
				e.score,
				" 分 · ",
				e.sourceCount
			] })
		]
	});
}
function Q({ d: e, hub: t }) {
	let a = t.stocks, c = new Set(e.rows.map((e) => e.symbol)), p = t.rankUpdate, m = new Set(e.rows.filter((e) => e.study && !e.study.eligible && e.study.entryHigh == null).map((e) => e.symbol)), _ = o(t);
	r(!0);
	let { choices: v, sort: y, perm: b, value: x, filters: S } = q(a, !1), C = (e) => y === "star" ? e.star ?? 999 : y === "ind" ? e.ind : y === "pen" ? e.pen : e.rank, w = a.filter((e) => e.star != null).length, T = !!p?.previousDate && a.some((e) => O(e, p)), E = x === "value", k = p?.valuationDate || I(a.map((e) => e.date)) || "待核", A = p?.valuationCoverage;
	return /* @__PURE__ */ (0, V.jsxs)(V.Fragment, { children: [
		/* @__PURE__ */ (0, V.jsxs)("div", {
			className: "ds-title ranking-top",
			children: [
				/* @__PURE__ */ (0, V.jsx)("h2", { children: "行业排名" }),
				/* @__PURE__ */ (0, V.jsxs)("small", { children: [
					h(a.map((e) => e.industry)).length,
					" 行业 · ",
					a.length,
					" 家"
				] }),
				/* @__PURE__ */ (0, V.jsxs)("small", {
					className: "rank-dates",
					children: [
						/* @__PURE__ */ (0, V.jsxs)("span", { children: [
							!p || p.rankDate === t.stamp ? "研究与排名" : "研究",
							" ",
							t.stamp
						] }),
						p && p.rankDate !== t.stamp && /* @__PURE__ */ (0, V.jsxs)("span", { children: ["排名 ", p.rankDate] }),
						/* @__PURE__ */ (0, V.jsxs)("span", { children: [
							"估值 ",
							k,
							A != null && A < a.length && " · 估值已核 " + A + "/" + a.length
						] })
					]
				})
			]
		}),
		p && /* @__PURE__ */ (0, V.jsx)(Y, { update: p }),
		S,
		/* @__PURE__ */ (0, V.jsxs)("div", {
			className: "ds-section-summary rank-note",
			children: [/* @__PURE__ */ (0, V.jsx)("span", { children: T ? "较 " + (p.previousDate === p.rankDate ? "同日上一版" : p.previousDate) + " · 全榜 " + p.updatedCount + " 家综合名次有变化" : "暂无上期排名，首次重排后显示升降" }), /* @__PURE__ */ (0, V.jsx)("span", { children: E ? "取最近 120–750 个正市盈率样本，亏损时不计算分位" : "星球原分 " + w + "/" + a.length + " · 其余按两榜综合，缺分不计零" })]
		}),
		h(v.map((e) => e.industry)).map((r) => {
			let o = a.filter((e) => e.industry === r), h = o.filter((e) => e.star != null).length;
			return /* @__PURE__ */ (0, V.jsxs)("section", {
				className: "ds-panel ds-ranking private-ranks " + (E ? "valuation-view" : "blend-view") + (T ? " with-history" : ""),
				children: [
					/* @__PURE__ */ (0, V.jsxs)("div", {
						className: "ds-title",
						children: [/* @__PURE__ */ (0, V.jsxs)("div", { children: [/* @__PURE__ */ (0, V.jsx)("h2", { children: r }), /* @__PURE__ */ (0, V.jsxs)("small", { children: [h ? "星球原分 " + h + " / " + o.length : "无原分 · 采用两榜", !h && y === "star" ? " · 按综合排序" : ""] })] }), /* @__PURE__ */ (0, V.jsx)("a", {
							href: g(r, b === "主板" || b === "港股" ? b : /创业/.test(b) ? "创业板" : /科创/.test(b) ? "科创板" : /港股/.test(b) ? "港股" : ""),
							children: "日常跟踪 ↗"
						})]
					}),
					/* @__PURE__ */ (0, V.jsxs)("div", {
						className: "ds-rankrow ds-headrow",
						children: [
							/* @__PURE__ */ (0, V.jsx)("span", { children: "股票 / 市场" }),
							/* @__PURE__ */ (0, V.jsx)("span", {
								className: "rank-current",
								children: "综合"
							}),
							T && /* @__PURE__ */ (0, V.jsx)("span", {
								className: "rank-history",
								children: "上期 / 升降"
							}),
							E ? /* @__PURE__ */ (0, V.jsxs)(V.Fragment, { children: [
								/* @__PURE__ */ (0, V.jsx)("span", { children: "收盘" }),
								/* @__PURE__ */ (0, V.jsx)("span", { children: "PE / PB" }),
								/* @__PURE__ */ (0, V.jsx)("span", { children: "正 PE 分位" }),
								/* @__PURE__ */ (0, V.jsx)("span", {
									className: "rank-style",
									children: "风格"
								})
							] }) : /* @__PURE__ */ (0, V.jsxs)(V.Fragment, { children: [
								/* @__PURE__ */ (0, V.jsx)("span", { children: "独立" }),
								/* @__PURE__ */ (0, V.jsx)("span", { children: "企鹅" }),
								/* @__PURE__ */ (0, V.jsx)("span", { children: "星球 / 分" }),
								/* @__PURE__ */ (0, V.jsx)("span", {
									className: "rank-style",
									children: "估值"
								})
							] })
						]
					}),
					v.filter((e) => e.industry === r).sort((e, t) => C(e) - C(t) || e.rank - t.rank).map((r) => {
						let o = D(r.pe), h = D(r.pb), g = r.style === "兑现待验证" ? "业绩兑现待验证" : r.style, y = r.valuationStatus === "stale" || r.valuationStatus === "missing" ? r.date ? "上次 " + r.date : "收盘待核" : r.date || "日期待核", b = e.rows.find((e) => e.symbol === r.symbol), x = _?.items[r.symbol], S = O(r, p), C = x && r.newsURL && x.news !== r.newsURL, w = /* @__PURE__ */ (0, V.jsx)(Z, {
							f: r,
							change: S,
							update: p
						}), A = /* @__PURE__ */ (0, V.jsxs)(V.Fragment, { children: [
							/* @__PURE__ */ (0, V.jsxs)("b", { children: [
								r.role,
								" · ",
								g
							] }),
							/* @__PURE__ */ (0, V.jsxs)("p", { children: [
								t.stamp,
								" 研究 · ",
								r.thesis
							] }),
							/* @__PURE__ */ (0, V.jsxs)("p", { children: ["星球原表核对　", r.verified] }),
							/* @__PURE__ */ (0, V.jsx)(W, {
								f: r,
								items: a,
								tracked: c,
								excluded: m
							})
						] });
						return /* @__PURE__ */ (0, V.jsxs)(i, {
							stock: r.symbol,
							name: r.name,
							symbol: r.symbol,
							single: v.length === 1,
							summary: /* @__PURE__ */ (0, V.jsxs)("summary", {
								className: "ds-rankrow",
								children: [
									/* @__PURE__ */ (0, V.jsxs)("span", {
										className: "rank-firm",
										children: [
											/* @__PURE__ */ (0, V.jsx)("b", { children: r.name }),
											C && /* @__PURE__ */ (0, V.jsx)("em", {
												className: "change-badge",
												title: "对比本机 " + _?.date + " 版本",
												children: "公告有变"
											}),
											b && n(b) && /* @__PURE__ */ (0, V.jsx)("em", {
												className: "change-badge",
												children: "区间有调整"
											}),
											/* @__PURE__ */ (0, V.jsxs)("small", {
												className: "ticker",
												children: [/* @__PURE__ */ (0, V.jsx)("span", { children: r.symbol }), /* @__PURE__ */ (0, V.jsx)("span", {
													className: /创业|科创/.test(r.permission) ? "restricted" : "",
													children: r.permission
												})]
											}),
											E ? /* @__PURE__ */ (0, V.jsxs)("span", {
												className: "rank-mobile",
												children: [
													"综合第 ",
													r.rank,
													" 名"
												]
											}) : T && /* @__PURE__ */ (0, V.jsx)("span", {
												className: "rank-mobile",
												children: /* @__PURE__ */ (0, V.jsx)(X, { change: S })
											})
										]
									}),
									/* @__PURE__ */ (0, V.jsxs)("span", {
										className: "rank-current",
										children: [/* @__PURE__ */ (0, V.jsx)("b", { children: r.rank }), /* @__PURE__ */ (0, V.jsxs)("small", { children: [r.score, /* @__PURE__ */ (0, V.jsxs)("span", {
											className: "score-src",
											children: [" · ", r.sourceCount]
										})] })]
									}),
									T && /* @__PURE__ */ (0, V.jsxs)("span", {
										className: "rank-history",
										children: [/* @__PURE__ */ (0, V.jsx)(X, { change: S }), !!S?.delta && /* @__PURE__ */ (0, V.jsx)("small", {
											title: r.rankReason,
											children: r.rankReason || "原因待核"
										})]
									}),
									E ? /* @__PURE__ */ (0, V.jsxs)(V.Fragment, { children: [
										/* @__PURE__ */ (0, V.jsxs)("span", { children: [r.price ? /* @__PURE__ */ (0, V.jsxs)(V.Fragment, { children: [r.currency === "HKD" ? "HK$" : "¥", r.price] }) : "待核", /* @__PURE__ */ (0, V.jsx)("small", { children: y })] }),
										/* @__PURE__ */ (0, V.jsxs)("span", { children: [o, /* @__PURE__ */ (0, V.jsx)("small", { children: h })] }),
										/* @__PURE__ */ (0, V.jsxs)("span", { children: [
											r.pct ? r.pct[0] + "%" : "—",
											/* @__PURE__ */ (0, V.jsx)("small", {
												className: "rank-days",
												children: r.pct ? r.pct[1] + " 天" : Number(r.pe) < 0 ? "亏损不计" : "待核"
											}),
											/* @__PURE__ */ (0, V.jsx)("span", {
												className: "rank-mobile",
												children: /* @__PURE__ */ (0, V.jsx)(d, { value: r.style })
											})
										] }),
										/* @__PURE__ */ (0, V.jsx)("span", {
											className: "rank-style",
											children: /* @__PURE__ */ (0, V.jsx)(d, { value: r.style })
										})
									] }) : /* @__PURE__ */ (0, V.jsxs)(V.Fragment, { children: [
										/* @__PURE__ */ (0, V.jsx)("span", { children: r.ind }),
										/* @__PURE__ */ (0, V.jsx)("span", { children: r.pen }),
										/* @__PURE__ */ (0, V.jsxs)("span", { children: [r.star ?? "—", /* @__PURE__ */ (0, V.jsx)("small", { children: r.raw ?? "无原分" })] }),
										/* @__PURE__ */ (0, V.jsxs)("span", {
											className: "rank-style",
											children: [o === "—" ? h === "—" ? "估值待核" : "PB " + h : "PE " + o, /* @__PURE__ */ (0, V.jsx)("small", { children: r.date === k ? /* @__PURE__ */ (0, V.jsx)(d, { value: r.style }) : y })]
										})
									] })
								]
							}),
							children: [w, b ? /* @__PURE__ */ (0, V.jsxs)(V.Fragment, { children: [/* @__PURE__ */ (0, V.jsx)(u, {
								r: b,
								f: r,
								extra: A
							}), /* @__PURE__ */ (0, V.jsx)(f, {
								r: b,
								d: e
							})] }) : /* @__PURE__ */ (0, V.jsxs)("div", {
								className: "ds-body",
								children: [
									/* @__PURE__ */ (0, V.jsx)(l, {
										code: r.symbol,
										tracked: !1,
										held: !1,
										canCompare: !0
									}),
									A,
									/* @__PURE__ */ (0, V.jsx)(s, { f: r })
								]
							})]
						}, r.symbol);
					})
				]
			}, r);
		})
	] });
}
export { K as default };
