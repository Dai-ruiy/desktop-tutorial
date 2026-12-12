import { n as e } from "./rolldown-runtime-CYdcPHCu.js";
import { E as t, P as n, _ as r, t as i } from "./jsx-runtime-BrO8z7I2.js";
// src/sectors.tsx
var a = /* @__PURE__ */ e(n()), o = i(), s = {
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
}, c = [
	1,
	5,
	20,
	60,
	-1
], l = [
	"当日",
	"5日",
	"20日",
	"60日",
	"年初至今"
], u = (e) => Number.isFinite(e) ? Math.abs(e) < .05 ? "0.0%" : (e > 0 ? "+" : "") + e.toFixed(1) + "%" : "—";
function d(e, t) {
	let n = e.at(-1), r = t < 0 ? e.filter((e) => e[0].slice(0, 4) < n[0].slice(0, 4)).at(-1) : e.at(-1 - t);
	return r ? (n[1] / r[1] - 1) * 100 : NaN;
}
var f = [
	"var(--green)",
	"var(--gold)",
	"var(--blue)",
	"var(--violet)",
	"var(--cyan)",
	"var(--fade)"
];
function p({ series: e, benchmark: t, period: n, onJump: r }) {
	let i = c[n], a = e.daily, s = a.at(-1), f = i < 0 ? a.filter((e) => e[0].slice(0, 4) < s[0].slice(0, 4)).length - 1 : a.length - 1 - i, p = f >= 0 ? a.slice(f) : [], m = new Map(t.daily), h = p.length > 1 && p.every(([e]) => m.has(e)) && p[0][0] === t.daily.at(i < 0 ? -p.length : -1 - i)?.[0], g = d(a, i), _ = g - d(t.daily, i), v = h ? [p.map((e) => e[1]), p.map((e) => m.get(e[0]))].map((e) => e.map((t) => (t / e[0] - 1) * 100)) : [], y = Math.min(...v.flat(), 0), b = Math.max(...v.flat(), 0), x = (e) => 158 - 136 * (e - y) / (b - y || 1);
	return /* @__PURE__ */ (0, o.jsxs)("section", {
		className: "sector-peek",
		"aria-live": "polite",
		children: [
			/* @__PURE__ */ (0, o.jsxs)("div", {
				className: "ds-title",
				children: [/* @__PURE__ */ (0, o.jsx)("h3", { children: e.name }), /* @__PURE__ */ (0, o.jsxs)("small", { children: [l[n], "涨跌幅"] })]
			}),
			/* @__PURE__ */ (0, o.jsx)("strong", {
				className: g > 0 ? "up" : g < 0 ? "down" : "",
				children: u(g)
			}),
			/* @__PURE__ */ (0, o.jsxs)("p", { children: [
				"相对",
				t.name,
				" ",
				Number.isFinite(_) ? (_ >= .05 ? "+" : "") + _.toFixed(1) + " 个百分点" : "待核"
			] }),
			h && Number.isFinite(_) ? /* @__PURE__ */ (0, o.jsxs)(o.Fragment, { children: [/* @__PURE__ */ (0, o.jsxs)("svg", {
				viewBox: "0 0 310 196",
				role: "img",
				"aria-label": e.name + "与" + t.name + "同起点累计涨跌幅",
				children: [
					[
						22,
						68,
						113,
						158
					].map((e) => /* @__PURE__ */ (0, o.jsx)("path", {
						d: "M12 " + e + "H298",
						stroke: "var(--edge)",
						strokeDasharray: "3 4"
					}, e)),
					v.map((e, t) => /* @__PURE__ */ (0, o.jsxs)("g", {
						stroke: t ? "var(--fade)" : "var(--accent)",
						children: [/* @__PURE__ */ (0, o.jsx)("polyline", {
							fill: "none",
							strokeWidth: "2.5",
							strokeLinejoin: "round",
							strokeDasharray: t ? "5 3" : void 0,
							points: e.map((t, n) => 12 + 286 * n / (e.length - 1) + "," + x(t)).join(" ")
						}), /* @__PURE__ */ (0, o.jsx)("circle", {
							cx: "298",
							cy: x(e.at(-1)),
							r: "3",
							fill: t ? "var(--fade)" : "var(--accent)"
						})]
					}, t)),
					/* @__PURE__ */ (0, o.jsxs)("g", {
						fontSize: "11",
						fill: "var(--fade)",
						children: [/* @__PURE__ */ (0, o.jsx)("text", {
							x: "10",
							y: "185",
							children: p[0][0]
						}), /* @__PURE__ */ (0, o.jsx)("text", {
							x: "298",
							y: "185",
							textAnchor: "end",
							children: s[0]
						})]
					})
				]
			}), /* @__PURE__ */ (0, o.jsxs)("div", {
				className: "trend-label",
				children: [/* @__PURE__ */ (0, o.jsx)("span", { children: e.name }), /* @__PURE__ */ (0, o.jsx)("span", { children: t.name })]
			})] }) : /* @__PURE__ */ (0, o.jsx)("p", { children: "缺少同口径的日期，暂不绘制对比。" }),
			/* @__PURE__ */ (0, o.jsx)("button", {
				className: "go-chart",
				onClick: r,
				children: "展开完整走势 ↗"
			})
		]
	});
}
function m({ data: e, us: n = !1, onJump: i }) {
	let { hub: m, rows: h } = t(!n, !n), [g, _] = a.useState(2), [v, y] = a.useState(60), b = e.find((e) => e.name === "沪深300" || e.code === "SPY"), x = e.filter((e) => e !== b && e.code !== "QQQ"), [S, C] = a.useState(() => x.slice(0, 2).map((e) => e.name)), w = x.map((e) => {
		let t = e.daily, n = t.at(-1)[1], r = (e) => t.slice(-e).reduce((e, t) => e + t[1], 0) / e, i = c.map((e) => d(t, e)), a = Object.keys(s).filter((t) => s[t].includes(e.name)), o = n > r(20) && r(20) > r(60) ? "上行" : n < r(20) && r(20) < r(60) ? "下行" : i[1] > 0 && i[2] < 0 ? "反弹待核" : "震荡";
		return {
			...e,
			vals: i,
			links: a,
			trend: o,
			rel: i[g] - d(b.daily, c[g])
		};
	}).sort((e, t) => t.rel - e.rel), [T, E] = a.useState(""), D = w.find((e) => e.name === T) || w[0], O = [...x.filter((e) => S.includes(e.name)), b].map((e) => {
		let t = e.daily.slice(-v);
		return {
			name: e.name,
			points: t.map((e) => 100 * e[1] / t[0][1])
		};
	}), k = O.flatMap((e) => e.points), A = Math.min(...k) - 1, j = Math.max(...k) + 1, M = (e) => 14 + 162 * (j - e) / (j - A);
	return /* @__PURE__ */ (0, o.jsxs)("section", {
		className: "ds-panel ds-sector",
		children: [
			/* @__PURE__ */ (0, o.jsxs)("div", {
				className: "ds-title",
				children: [/* @__PURE__ */ (0, o.jsx)("h2", { children: "行业强弱与轮动" }), /* @__PURE__ */ (0, o.jsxs)("small", { children: [
					b.daily.at(-1)?.[0],
					" · 相对",
					b.name
				] })]
			}),
			!n && h.some((e) => /\.(SH|SZ)$/.test(e.symbol) && e.tradeDate > b.daily.at(-1)[0]) && /* @__PURE__ */ (0, o.jsx)("p", {
				className: "ds-alert",
				children: "行业数据落后于 A 股跟踪页。仅展示上次核准的收盘结果，请勿当作最新行情。"
			}),
			/* @__PURE__ */ (0, o.jsxs)("p", {
				className: "ds-note",
				children: ["红涨绿跌，按所选周期排序。点任一行看走势。", n ? "数据为 ETF 代理。" : "行业为指数口径，主题股单独查看。"]
			}),
			/* @__PURE__ */ (0, o.jsx)("div", {
				className: "ds-tabs",
				children: l.map((e, t) => /* @__PURE__ */ (0, o.jsx)("button", {
					onClick: () => {
						_(t), E("");
					},
					"aria-pressed": t === g,
					children: e
				}, e))
			}),
			/* @__PURE__ */ (0, o.jsxs)("div", {
				className: "market-grid",
				children: [/* @__PURE__ */ (0, o.jsx)("div", {
					className: "ds-over ds-heat",
					children: /* @__PURE__ */ (0, o.jsxs)("table", {
						"aria-label": "行业排名 · " + l[g],
						children: [/* @__PURE__ */ (0, o.jsx)("thead", { children: /* @__PURE__ */ (0, o.jsxs)("tr", { children: [
							/* @__PURE__ */ (0, o.jsx)("th", { children: "行业" }),
							l.map((e, t) => /* @__PURE__ */ (0, o.jsx)("th", {
								className: g === t ? "active-period" : "",
								"aria-sort": g === t ? "descending" : void 0,
								children: e
							}, e)),
							/* @__PURE__ */ (0, o.jsx)("th", {
								className: "excess",
								children: "超额百分点"
							}),
							/* @__PURE__ */ (0, o.jsx)("th", { children: "均线趋势" }),
							!n && /* @__PURE__ */ (0, o.jsx)("th", { children: "相关主题" })
						] }) }), /* @__PURE__ */ (0, o.jsx)("tbody", { children: w.map((e, t) => /* @__PURE__ */ (0, o.jsxs)("tr", {
							"aria-selected": e.name === D?.name,
							onClick: (t) => {
								t.target.closest("a") || (E(e.name), matchMedia("(max-width: 800px)").matches && i?.(e.name));
							},
							children: [
								/* @__PURE__ */ (0, o.jsx)("td", { children: /* @__PURE__ */ (0, o.jsxs)("button", {
									type: "button",
									children: [
										t + 1,
										"　",
										e.name
									]
								}) }),
								e.vals.map((e, t) => /* @__PURE__ */ (0, o.jsx)("td", {
									className: (g === t ? "active-period " : "") + (e > 0 ? "up" : e < 0 ? "down" : ""),
									style: { background: !Number.isFinite(e) || Math.abs(e) < .05 ? "transparent" : "rgba(" + (e > 0 ? "206,77,49" : "17,137,93") + "," + Math.min(.38, .045 + Math.abs(e) / (t === 0 ? 10 : 50)) + ")" },
									children: u(e)
								}, t)),
								/* @__PURE__ */ (0, o.jsx)("td", {
									className: "excess " + (e.rel > 0 ? "up" : e.rel < 0 ? "down" : ""),
									children: Number.isFinite(e.rel) ? (e.rel >= .05 ? "+" : "") + e.rel.toFixed(1) : "—"
								}),
								/* @__PURE__ */ (0, o.jsx)("td", { children: e.trend }),
								!n && /* @__PURE__ */ (0, o.jsx)("td", {
									className: "topic-links",
									children: e.links.map((e) => /* @__PURE__ */ (0, o.jsxs)("a", {
										href: r + "?sector=" + encodeURIComponent(e),
										children: [e, " ↗"]
									}, e))
								})
							]
						}, e.name)) })]
					})
				}, g), D && /* @__PURE__ */ (0, o.jsx)(p, {
					series: D,
					benchmark: b,
					period: g,
					onJump: () => i?.(D.name)
				})]
			}),
			/* @__PURE__ */ (0, o.jsxs)("details", {
				className: "ds-expand",
				children: [
					/* @__PURE__ */ (0, o.jsx)("summary", { children: "自选对比 · 最多五个行业和基准" }),
					/* @__PURE__ */ (0, o.jsx)("div", {
						className: "ds-tabs",
						children: x.map((e) => /* @__PURE__ */ (0, o.jsx)("button", {
							disabled: S.length >= 5 && !S.includes(e.name),
							"aria-pressed": S.includes(e.name),
							onClick: () => C(S.includes(e.name) ? S.filter((t) => t !== e.name) : [...S, e.name]),
							children: e.name
						}, e.name))
					}),
					/* @__PURE__ */ (0, o.jsxs)("div", {
						className: "ds-tools",
						children: [/* @__PURE__ */ (0, o.jsx)("b", { children: "起点 100" }), [
							20,
							60,
							120,
							250
						].map((e) => /* @__PURE__ */ (0, o.jsx)("button", {
							"aria-pressed": e === v,
							onClick: () => y(e),
							children: e === 250 ? "一年" : e + "日"
						}, e))]
					}),
					/* @__PURE__ */ (0, o.jsxs)("svg", {
						viewBox: "0 0 730 192",
						width: "100%",
						role: "img",
						"aria-label": "行业价格同起点比较",
						children: [[
							A,
							100,
							j
						].map((e) => /* @__PURE__ */ (0, o.jsxs)("g", { children: [/* @__PURE__ */ (0, o.jsx)("text", {
							x: "0",
							y: M(e) + 4,
							fill: "var(--fade)",
							fontSize: 12,
							children: e.toFixed(1)
						}), /* @__PURE__ */ (0, o.jsx)("path", {
							d: "M42 " + M(e) + " H728",
							stroke: "var(--edge)",
							strokeDasharray: "4 4"
						})] }, e)), O.map((e, t) => /* @__PURE__ */ (0, o.jsx)("polyline", {
							points: e.points.map((t, n) => 42 + n * 685 / (e.points.length - 1) + "," + M(t)).join(" "),
							fill: "none",
							stroke: f[t],
							strokeWidth: "2",
							strokeDasharray: t === O.length - 1 ? "5 3" : void 0
						}, e.name))]
					}),
					/* @__PURE__ */ (0, o.jsx)("div", {
						className: "ds-facts",
						children: O.map((e, t) => /* @__PURE__ */ (0, o.jsxs)("b", {
							style: { color: f[t] },
							children: [
								e.name,
								" ",
								u(e.points.at(-1) - 100)
							]
						}, e.name))
					})
				]
			}),
			!n && /* @__PURE__ */ (0, o.jsxs)(o.Fragment, { children: [
				/* @__PURE__ */ (0, o.jsxs)("div", {
					className: "ds-title",
					children: [/* @__PURE__ */ (0, o.jsx)("h2", { children: "2027 研究主题" }), /* @__PURE__ */ (0, o.jsx)("a", {
						href: r + "?view=research",
						children: "完整排名 ↗"
					})]
				}),
				/* @__PURE__ */ (0, o.jsxs)("p", {
					className: "ds-note",
					children: ["下方显示研究样本中个股正 PE 历史分位的中位数，最多 750 个交易日，至少 120 个有效样本。仅用于观察样本估值，不代表整个行业。", m ? "估值日 " + m.stocks[0].date : "解锁查看样本估值。"]
				}),
				/* @__PURE__ */ (0, o.jsx)("div", {
					className: "ds-themes",
					children: Object.keys(s).map((e) => {
						let t = m?.stocks.filter((t) => t.industry === e && t.pct).map((e) => e.pct[0]).sort((e, t) => e - t) || [], n = t.length ? (t[Math.floor(t.length / 2)] + t[Math.floor((t.length - 1) / 2)]) / 2 : null, i = h.filter((t) => t.industry === e);
						return /* @__PURE__ */ (0, o.jsxs)("a", {
							href: r + "?sector=" + encodeURIComponent(e),
							children: [
								/* @__PURE__ */ (0, o.jsxs)("b", { children: [e, " ↗"] }),
								/* @__PURE__ */ (0, o.jsxs)("small", { children: [
									"跟踪 ",
									i.length,
									" 只",
									i.some((e) => e.plan) ? " · 已持有" : ""
								] }),
								/* @__PURE__ */ (0, o.jsx)("span", { children: n == null ? "分位待核" : "分位 " + n + "% · " + t.length + " 家" })
							]
						}, e);
					})
				}),
				h.some((e) => e.plan) && /* @__PURE__ */ (0, o.jsxs)("p", {
					className: "ds-note",
					children: ["持仓涉及　", [...new Set(h.filter((e) => e.plan).map((e) => e.industry))].join("、")]
				})
			] })
		]
	});
}
export { m as t };
