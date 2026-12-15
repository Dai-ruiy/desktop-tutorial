import { n as e } from "./rolldown-runtime-CYdcPHCu.js";
import { A as t, B as n, n as r, v as i } from "./createLucideIcon-B4jUWaEF.js";
import { t as a } from "./clock-3-BXUOPMXV.js";
import { n as o, t as s } from "./chevron-down-oeIK-TOu.js";
// src/sectors.tsx
var c = /* @__PURE__ */ e(n()), l = r(), u = {
	CXO: ["医疗服务", "化学制药"],
	创新药: ["化学制药"],
	电网设备: ["电网设备"],
	"AI 端侧": [
		"半导体",
		"消费电子",
		"元件"
	],
	国产算力: [
		"通信设备",
		"IT服务",
		"半导体"
	],
	智能驾驶: ["汽车", "半导体"],
	黄金股: ["有色金属"],
	商业航天: ["通信设备", "元件"]
}, d = [
	1,
	5,
	20,
	60,
	-1
], f = [
	"当日",
	"5日",
	"20日",
	"60日",
	"年初至今"
], p = (e) => Number.isFinite(e) ? Math.abs(e) < .05 ? "0.0%" : (e > 0 ? "+" : "") + e.toFixed(1) + "%" : "—";
function m(e, t) {
	let n = e.at(-1), r = t < 0 ? e.filter((e) => e[0].slice(0, 4) < n[0].slice(0, 4)).at(-1) : e.at(-1 - t);
	return r ? (n[1] / r[1] - 1) * 100 : NaN;
}
var h = [
	"var(--ink)",
	"var(--gold)",
	"var(--blue)",
	"var(--violet)",
	"var(--cyan)",
	"var(--fade)"
];
function g({ series: e, benchmark: t, period: n, onJump: r }) {
	let i = d[n], a = e.daily, s = a.at(-1), c = i < 0 ? a.filter((e) => e[0].slice(0, 4) < s[0].slice(0, 4)).length - 1 : a.length - 1 - i, u = c >= 0 ? a.slice(c) : [], h = new Map(t.daily), g = u.length > 1 && u.every(([e]) => h.has(e)) && u[0][0] === t.daily.at(i < 0 ? -u.length : -1 - i)?.[0], _ = m(a, i), v = _ - m(t.daily, i), y = g ? [u.map((e) => e[1]), u.map((e) => h.get(e[0]))].map((e) => e.map((t) => (t / e[0] - 1) * 100)) : [], b = Math.min(...y.flat(), 0), x = Math.max(...y.flat(), 0), S = (e) => 158 - 136 * (e - b) / (x - b || 1);
	return /* @__PURE__ */ (0, l.jsxs)("section", {
		className: "sector-peek",
		"aria-live": "polite",
		children: [
			/* @__PURE__ */ (0, l.jsxs)("div", {
				className: "ds-title",
				children: [/* @__PURE__ */ (0, l.jsx)("h3", { children: e.name }), /* @__PURE__ */ (0, l.jsxs)("small", { children: [f[n], "涨跌幅"] })]
			}),
			/* @__PURE__ */ (0, l.jsx)("strong", {
				className: _ > 0 ? "up" : _ < 0 ? "down" : "",
				children: p(_)
			}),
			/* @__PURE__ */ (0, l.jsxs)("p", { children: [
				"相对",
				t.name,
				" ",
				Number.isFinite(v) ? (v >= .05 ? "+" : "") + v.toFixed(1) + " 个百分点" : "待核"
			] }),
			g && Number.isFinite(v) ? /* @__PURE__ */ (0, l.jsxs)(l.Fragment, { children: [/* @__PURE__ */ (0, l.jsxs)("svg", {
				viewBox: "0 0 310 196",
				role: "img",
				"aria-label": e.name + "与" + t.name + "同起点累计涨跌幅",
				children: [
					[
						22,
						68,
						113,
						158
					].map((e) => /* @__PURE__ */ (0, l.jsx)("path", {
						d: "M12 " + e + "H298",
						stroke: "var(--edge)",
						strokeDasharray: "3 4"
					}, e)),
					y.map((e, t) => /* @__PURE__ */ (0, l.jsxs)("g", {
						stroke: t ? "var(--fade)" : "var(--ink)",
						children: [/* @__PURE__ */ (0, l.jsx)("polyline", {
							fill: "none",
							strokeWidth: "2.5",
							strokeLinejoin: "round",
							strokeDasharray: t ? "5 3" : void 0,
							points: e.map((t, n) => 12 + 286 * n / (e.length - 1) + "," + S(t)).join(" ")
						}), /* @__PURE__ */ (0, l.jsx)("circle", {
							cx: "298",
							cy: S(e.at(-1)),
							r: "3",
							fill: t ? "var(--fade)" : "var(--ink)"
						})]
					}, t)),
					/* @__PURE__ */ (0, l.jsxs)("g", {
						fontSize: "11",
						fill: "var(--fade)",
						children: [/* @__PURE__ */ (0, l.jsx)("text", {
							x: "10",
							y: "185",
							children: u[0][0]
						}), /* @__PURE__ */ (0, l.jsx)("text", {
							x: "298",
							y: "185",
							textAnchor: "end",
							children: s[0]
						})]
					})
				]
			}), /* @__PURE__ */ (0, l.jsxs)("div", {
				className: "trend-label",
				children: [/* @__PURE__ */ (0, l.jsx)("span", { children: e.name }), /* @__PURE__ */ (0, l.jsx)("span", { children: t.name })]
			})] }) : /* @__PURE__ */ (0, l.jsx)("p", { children: "缺少同口径的日期，暂不绘制对比。" }),
			/* @__PURE__ */ (0, l.jsxs)("button", {
				className: "go-chart",
				onClick: r,
				children: ["展开完整走势 ", /* @__PURE__ */ (0, l.jsx)(o, {
					size: 16,
					"aria-hidden": "true"
				})]
			})
		]
	});
}
function _({ data: e, us: n = !1, onJump: r, snapshot: o }) {
	let { hub: _, rows: v } = t(!n, !n), [y, b] = c.useState(2), [x, S] = c.useState(60), C = e.find((e) => e.name === "沪深300" || e.code === "SPY"), w = e.filter((e) => e !== C && e.code !== "QQQ"), [T, E] = c.useState(() => w.slice(0, 2).map((e) => e.name)), D = w.map((e) => {
		let t = e.daily, n = t.at(-1)[1], r = (e) => t.slice(-e).reduce((e, t) => e + t[1], 0) / e, i = d.map((e) => m(t, e)), a = Object.keys(u).filter((t) => u[t].includes(e.name)), o = n > r(20) && r(20) > r(60) ? "上行" : n < r(20) && r(20) < r(60) ? "下行" : i[1] > 0 && i[2] < 0 ? "反弹待核" : "震荡";
		return {
			...e,
			vals: i,
			links: a,
			trend: o,
			rel: i[y] - m(C.daily, d[y])
		};
	}).sort((e, t) => t.rel - e.rel), [O, k] = c.useState(""), A = D.find((e) => e.name === O) || D[0], j = [...w.filter((e) => T.includes(e.name)), C].map((e) => {
		let t = e.daily.slice(-x);
		return {
			name: e.name,
			points: t.map((e) => 100 * e[1] / t[0][1])
		};
	}), M = j.flatMap((e) => e.points), N = Math.min(...M) - 1, P = Math.max(...M) + 1, F = (e) => 14 + 162 * (P - e) / (P - N);
	return /* @__PURE__ */ (0, l.jsxs)("section", {
		className: "ds-panel ds-sector",
		children: [
			/* @__PURE__ */ (0, l.jsxs)("header", {
				className: "market-head",
				children: [/* @__PURE__ */ (0, l.jsx)("h1", { children: "行业强弱与轮动" }), /* @__PURE__ */ (0, l.jsxs)("div", {
					className: "market-snapshot",
					children: [/* @__PURE__ */ (0, l.jsx)(a, {
						size: 14,
						"aria-hidden": "true"
					}), o]
				})]
			}),
			!n && v.some((e) => /\.(SH|SZ)$/.test(e.symbol) && e.tradeDate > C.daily.at(-1)[0]) && /* @__PURE__ */ (0, l.jsx)("p", {
				className: "ds-alert",
				children: "行业数据落后于 A 股跟踪页。仅展示上次核准的收盘结果，请勿当作最新行情。"
			}),
			/* @__PURE__ */ (0, l.jsx)("div", {
				className: "ds-tabs",
				role: "group",
				"aria-label": "行业排名周期",
				children: f.map((e, t) => /* @__PURE__ */ (0, l.jsx)("button", {
					onClick: () => {
						b(t), k("");
					},
					"aria-pressed": t === y,
					children: e
				}, e))
			}),
			/* @__PURE__ */ (0, l.jsxs)("div", {
				className: "market-guide",
				children: [/* @__PURE__ */ (0, l.jsxs)("span", { children: [
					w.length,
					" 个",
					n ? "行业及细分方向" : "行业指数",
					" · 相对",
					C.name,
					n ? "（SPY）" : ""
				] }), /* @__PURE__ */ (0, l.jsx)("span", { children: "红涨绿跌 · 点选行业看走势" })]
			}),
			/* @__PURE__ */ (0, l.jsxs)("div", {
				className: "market-grid",
				children: [/* @__PURE__ */ (0, l.jsx)("div", {
					className: "ds-over ds-heat",
					children: /* @__PURE__ */ (0, l.jsxs)("table", {
						"aria-label": "行业排名 · " + f[y],
						children: [/* @__PURE__ */ (0, l.jsx)("thead", { children: /* @__PURE__ */ (0, l.jsxs)("tr", { children: [
							/* @__PURE__ */ (0, l.jsx)("th", { children: "行业" }),
							f.map((e, t) => /* @__PURE__ */ (0, l.jsx)("th", {
								className: y === t ? "active-period" : "",
								"aria-sort": y === t ? "descending" : void 0,
								children: e
							}, e)),
							/* @__PURE__ */ (0, l.jsx)("th", {
								className: "excess",
								children: "超额百分点"
							}),
							/* @__PURE__ */ (0, l.jsx)("th", { children: "均线趋势" }),
							!n && /* @__PURE__ */ (0, l.jsx)("th", { children: "相关主题" })
						] }) }), /* @__PURE__ */ (0, l.jsx)("tbody", { children: D.map((e, t) => /* @__PURE__ */ (0, l.jsxs)("tr", {
							"aria-selected": e.name === A?.name,
							onClick: (t) => {
								t.target.closest("a") || (k(e.name), matchMedia("(max-width: 800px)").matches && r?.(e.name));
							},
							children: [
								/* @__PURE__ */ (0, l.jsx)("td", { children: /* @__PURE__ */ (0, l.jsxs)("button", {
									type: "button",
									"aria-pressed": e.name === A.name,
									children: [/* @__PURE__ */ (0, l.jsx)("span", {
										className: "market-rank",
										children: t + 1
									}), /* @__PURE__ */ (0, l.jsxs)("span", { children: [e.name, /* @__PURE__ */ (0, l.jsx)("small", {
										className: "market-trend",
										children: e.trend
									})] })]
								}) }),
								e.vals.map((e, t) => /* @__PURE__ */ (0, l.jsx)("td", {
									className: (y === t ? "active-period " : "") + (e > 0 ? "up" : e < 0 ? "down" : ""),
									style: { background: !Number.isFinite(e) || Math.abs(e) < .05 ? "transparent" : "rgba(" + (e > 0 ? "206,77,49" : "17,137,93") + "," + Math.min(.22, .018 + Math.abs(e) / (t === 0 ? 22 : 105)) + ")" },
									children: p(e)
								}, t)),
								/* @__PURE__ */ (0, l.jsx)("td", {
									className: "excess " + (e.rel > 0 ? "up" : e.rel < 0 ? "down" : ""),
									children: Number.isFinite(e.rel) ? (e.rel >= .05 ? "+" : "") + e.rel.toFixed(1) : "—"
								}),
								/* @__PURE__ */ (0, l.jsx)("td", { children: e.trend }),
								!n && /* @__PURE__ */ (0, l.jsx)("td", {
									className: "topic-links",
									children: e.links.map((e) => /* @__PURE__ */ (0, l.jsxs)("a", {
										href: i + "?sector=" + encodeURIComponent(e),
										children: [e, " ↗"]
									}, e))
								})
							]
						}, e.name)) })]
					})
				}, y), A && /* @__PURE__ */ (0, l.jsx)(g, {
					series: A,
					benchmark: C,
					period: y,
					onJump: () => r?.(A.name)
				})]
			}),
			/* @__PURE__ */ (0, l.jsxs)("details", {
				className: "ds-expand",
				children: [
					/* @__PURE__ */ (0, l.jsxs)("summary", { children: ["自选对比 · 最多五个行业和基准 ", /* @__PURE__ */ (0, l.jsx)(s, {
						size: 16,
						"aria-hidden": "true"
					})] }),
					/* @__PURE__ */ (0, l.jsx)("div", {
						className: "ds-tabs",
						children: w.map((e) => /* @__PURE__ */ (0, l.jsx)("button", {
							disabled: T.length >= 5 && !T.includes(e.name),
							"aria-pressed": T.includes(e.name),
							onClick: () => E(T.includes(e.name) ? T.filter((t) => t !== e.name) : [...T, e.name]),
							children: e.name
						}, e.name))
					}),
					/* @__PURE__ */ (0, l.jsxs)("div", {
						className: "ds-tools",
						children: [/* @__PURE__ */ (0, l.jsx)("b", { children: "起点 100" }), [
							20,
							60,
							120,
							250
						].map((e) => /* @__PURE__ */ (0, l.jsx)("button", {
							"aria-pressed": e === x,
							onClick: () => S(e),
							children: e === 250 ? "一年" : e + "日"
						}, e))]
					}),
					/* @__PURE__ */ (0, l.jsxs)("svg", {
						viewBox: "0 0 730 192",
						width: "100%",
						role: "img",
						"aria-label": "行业价格同起点比较",
						children: [[
							N,
							100,
							P
						].map((e) => /* @__PURE__ */ (0, l.jsxs)("g", { children: [/* @__PURE__ */ (0, l.jsx)("text", {
							x: "0",
							y: F(e) + 4,
							fill: "var(--fade)",
							fontSize: 12,
							children: e.toFixed(1)
						}), /* @__PURE__ */ (0, l.jsx)("path", {
							d: "M42 " + F(e) + " H728",
							stroke: "var(--edge)",
							strokeDasharray: "4 4"
						})] }, e)), j.map((e, t) => /* @__PURE__ */ (0, l.jsx)("polyline", {
							points: e.points.map((t, n) => 42 + n * 685 / (e.points.length - 1) + "," + F(t)).join(" "),
							fill: "none",
							stroke: h[t],
							strokeWidth: "2",
							strokeDasharray: t === j.length - 1 ? "5 3" : void 0
						}, e.name))]
					}),
					/* @__PURE__ */ (0, l.jsx)("div", {
						className: "ds-facts",
						children: j.map((e, t) => /* @__PURE__ */ (0, l.jsxs)("b", {
							style: { color: h[t] },
							children: [
								e.name,
								" ",
								p(e.points.at(-1) - 100)
							]
						}, e.name))
					})
				]
			}),
			!n && /* @__PURE__ */ (0, l.jsxs)(l.Fragment, { children: [
				/* @__PURE__ */ (0, l.jsxs)("div", {
					className: "ds-title",
					children: [/* @__PURE__ */ (0, l.jsx)("h2", { children: "2027 研究主题" }), /* @__PURE__ */ (0, l.jsx)("a", {
						href: i + "?view=research",
						children: "完整排名 ↗"
					})]
				}),
				/* @__PURE__ */ (0, l.jsxs)("p", {
					className: "ds-note",
					children: ["下方显示研究样本中个股正 PE 历史分位的中位数，最多 750 个交易日，至少 120 个有效样本。仅用于观察样本估值，不代表整个行业。", _ ? "估值日 " + _.stocks[0].date : "解锁查看样本估值。"]
				}),
				/* @__PURE__ */ (0, l.jsx)("div", {
					className: "ds-themes",
					children: Object.keys(u).map((e) => {
						let t = _?.stocks.filter((t) => t.industry === e && t.pct).map((e) => e.pct[0]).sort((e, t) => e - t) || [], n = t.length ? (t[Math.floor(t.length / 2)] + t[Math.floor((t.length - 1) / 2)]) / 2 : null, r = v.filter((t) => t.industry === e);
						return /* @__PURE__ */ (0, l.jsxs)("a", {
							href: i + "?sector=" + encodeURIComponent(e),
							children: [
								/* @__PURE__ */ (0, l.jsxs)("b", { children: [e, " ↗"] }),
								/* @__PURE__ */ (0, l.jsxs)("small", { children: [
									"跟踪 ",
									r.length,
									" 只",
									r.some((e) => e.plan) ? " · 已持有" : ""
								] }),
								/* @__PURE__ */ (0, l.jsx)("span", { children: n == null ? "分位待核" : "分位 " + n + "% · " + t.length + " 家" })
							]
						}, e);
					})
				}),
				v.some((e) => e.plan) && /* @__PURE__ */ (0, l.jsxs)("p", {
					className: "ds-note",
					children: ["持仓涉及　", [...new Set(v.filter((e) => e.plan).map((e) => e.industry))].join("、")]
				})
			] })
		]
	});
}
export { _ as t };
