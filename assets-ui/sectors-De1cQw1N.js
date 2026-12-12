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
	"#1d7557",
	"#ba6819",
	"#536dbc",
	"#995378",
	"#21919c",
	"#738277"
];
function p({ data: e, us: n = !1, onJump: i }) {
	let { hub: p, rows: m } = t(!n, !n), [h, g] = a.useState(2), [_, v] = a.useState(60), y = e.find((e) => e.name === "沪深300" || e.code === "SPY"), b = e.filter((e) => e !== y && e.code !== "QQQ"), [x, S] = a.useState(() => b.slice(0, 2).map((e) => e.name)), C = b.map((e) => {
		let t = e.daily, n = t.at(-1)[1], r = (e) => t.slice(-e).reduce((e, t) => e + t[1], 0) / e, i = c.map((e) => d(t, e)), a = Object.keys(s).filter((t) => s[t].includes(e.name)), o = n > r(20) && r(20) > r(60) ? "上行" : n < r(20) && r(20) < r(60) ? "下行" : i[1] > 0 && i[2] < 0 ? "反弹待核" : "震荡";
		return {
			...e,
			vals: i,
			links: a,
			trend: o,
			rel: i[h] - d(y.daily, c[h])
		};
	}).sort((e, t) => t.rel - e.rel), w = [...b.filter((e) => x.includes(e.name)), y].map((e) => {
		let t = e.daily.slice(-_);
		return {
			name: e.name,
			points: t.map((e) => 100 * e[1] / t[0][1])
		};
	}), T = w.flatMap((e) => e.points), E = Math.min(...T) - 1, D = Math.max(...T) + 1, O = (e) => 14 + 162 * (D - e) / (D - E);
	return /* @__PURE__ */ (0, o.jsxs)("section", {
		className: "ds-panel ds-sector",
		children: [
			/* @__PURE__ */ (0, o.jsxs)("div", {
				className: "ds-title",
				children: [/* @__PURE__ */ (0, o.jsx)("h2", { children: "行业强弱与轮动" }), /* @__PURE__ */ (0, o.jsxs)("small", { children: [
					y.daily.at(-1)?.[0],
					" · 相对",
					y.name
				] })]
			}),
			!n && m.some((e) => /\.(SH|SZ)$/.test(e.symbol) && e.tradeDate > y.daily.at(-1)[0]) && /* @__PURE__ */ (0, o.jsx)("p", {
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
					onClick: () => g(t),
					"aria-pressed": t === h,
					children: e
				}, e))
			}),
			/* @__PURE__ */ (0, o.jsx)("div", {
				className: "ds-over ds-heat",
				children: /* @__PURE__ */ (0, o.jsxs)("table", {
					"aria-label": "行业排名 · " + l[h],
					children: [/* @__PURE__ */ (0, o.jsx)("thead", { children: /* @__PURE__ */ (0, o.jsxs)("tr", { children: [
						/* @__PURE__ */ (0, o.jsx)("th", { children: "行业" }),
						l.map((e, t) => /* @__PURE__ */ (0, o.jsx)("th", {
							className: h === t ? "active-period" : "",
							"aria-sort": h === t ? "descending" : void 0,
							children: e
						}, e)),
						/* @__PURE__ */ (0, o.jsx)("th", {
							className: "excess",
							children: "超额百分点"
						}),
						/* @__PURE__ */ (0, o.jsx)("th", { children: "均线趋势" }),
						!n && /* @__PURE__ */ (0, o.jsx)("th", { children: "相关主题" })
					] }) }), /* @__PURE__ */ (0, o.jsx)("tbody", { children: C.map((e, t) => /* @__PURE__ */ (0, o.jsxs)("tr", {
						onClick: (t) => {
							t.target.closest("a") || i?.(e.name);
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
								className: (h === t ? "active-period " : "") + (e > 0 ? "up" : e < 0 ? "down" : ""),
								style: { background: !Number.isFinite(e) || Math.abs(e) < .05 ? "transparent" : "rgba(" + (e > 0 ? "206,77,49" : "17,137,93") + "," + Math.min(.38, .045 + Math.abs(e) / (t === 0 ? 10 : 50)) + ")" },
								children: u(e)
							}, t)),
							/* @__PURE__ */ (0, o.jsx)("td", {
								className: "excess " + (e.rel > 0 ? "up" : e.rel < 0 ? "down" : ""),
								children: Number.isFinite(e.rel) ? (e.rel >= .05 ? "+" : "") + e.rel.toFixed(1) : "—"
							}),
							/* @__PURE__ */ (0, o.jsx)("td", { children: e.trend }),
							!n && /* @__PURE__ */ (0, o.jsx)("td", { children: e.links.map((e) => /* @__PURE__ */ (0, o.jsxs)("a", {
								href: r + "?sector=" + encodeURIComponent(e),
								children: [e, " ↗　"]
							}, e)) })
						]
					}, e.name)) })]
				})
			}, h),
			/* @__PURE__ */ (0, o.jsxs)("details", {
				className: "ds-expand",
				children: [
					/* @__PURE__ */ (0, o.jsx)("summary", { children: "自选对比 · 最多五个行业和基准" }),
					/* @__PURE__ */ (0, o.jsx)("div", {
						className: "ds-tabs",
						children: b.map((e) => /* @__PURE__ */ (0, o.jsx)("button", {
							disabled: x.length >= 5 && !x.includes(e.name),
							"aria-pressed": x.includes(e.name),
							onClick: () => S(x.includes(e.name) ? x.filter((t) => t !== e.name) : [...x, e.name]),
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
							"aria-pressed": e === _,
							onClick: () => v(e),
							children: e === 250 ? "一年" : e + "日"
						}, e))]
					}),
					/* @__PURE__ */ (0, o.jsxs)("svg", {
						viewBox: "0 0 730 192",
						width: "100%",
						role: "img",
						"aria-label": "行业价格同起点比较",
						children: [[
							E,
							100,
							D
						].map((e) => /* @__PURE__ */ (0, o.jsxs)("g", { children: [/* @__PURE__ */ (0, o.jsx)("text", {
							x: "0",
							y: O(e) + 4,
							fill: "#688278",
							fontSize: 12,
							children: e.toFixed(1)
						}), /* @__PURE__ */ (0, o.jsx)("path", {
							d: "M42 " + O(e) + " H728",
							stroke: "#cfded7",
							strokeDasharray: "4 4"
						})] }, e)), w.map((e, t) => /* @__PURE__ */ (0, o.jsx)("polyline", {
							points: e.points.map((t, n) => 42 + n * 685 / (e.points.length - 1) + "," + O(t)).join(" "),
							fill: "none",
							stroke: f[t],
							strokeWidth: "2",
							strokeDasharray: t === w.length - 1 ? "5 3" : void 0
						}, e.name))]
					}),
					/* @__PURE__ */ (0, o.jsx)("div", {
						className: "ds-facts",
						children: w.map((e, t) => /* @__PURE__ */ (0, o.jsxs)("b", {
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
					children: ["下方显示研究样本中个股正 PE 历史分位的中位数，最多 750 个交易日，至少 120 个有效样本。仅用于观察样本估值，不代表整个行业。", p ? "估值日 " + p.stocks[0].date : "解锁查看样本估值。"]
				}),
				/* @__PURE__ */ (0, o.jsx)("div", {
					className: "ds-themes",
					children: Object.keys(s).map((e) => {
						let t = p?.stocks.filter((t) => t.industry === e && t.pct).map((e) => e.pct[0]).sort((e, t) => e - t) || [], n = t.length ? (t[Math.floor(t.length / 2)] + t[Math.floor((t.length - 1) / 2)]) / 2 : null, i = m.filter((t) => t.industry === e);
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
				m.some((e) => e.plan) && /* @__PURE__ */ (0, o.jsxs)("p", {
					className: "ds-note",
					children: ["持仓涉及　", [...new Set(m.filter((e) => e.plan).map((e) => e.industry))].join("、")]
				})
			] })
		]
	});
}
export { p as t };
