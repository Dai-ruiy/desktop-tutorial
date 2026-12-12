import { n as e } from "./rolldown-runtime-CYdcPHCu.js";
import { i as t } from "./access-CBx4oLs8.js";
import { P as n, T as r, _ as i, b as a, f as o, h as s, n as c, o as l, t as u } from "./jsx-runtime-BrO8z7I2.js";
// src/review.tsx
var d = /* @__PURE__ */ e(n()), f = u(), p = (e) => e.reduce((e, t) => e + t.value, 0), m = (e) => e.toLocaleString("zh-CN", { maximumFractionDigits: 2 });
function h({ rows: e, title: t, unit: n }) {
	let r = e.filter((e) => Number.isFinite(e.value) && e.value !== 0), i = p(r), a = [...new Set(r.map((e) => e.group))];
	return /* @__PURE__ */ (0, f.jsxs)("section", {
		className: "ds-panel",
		children: [
			/* @__PURE__ */ (0, f.jsxs)("div", {
				className: "ds-title",
				children: [/* @__PURE__ */ (0, f.jsx)("h2", { children: t }), /* @__PURE__ */ (0, f.jsx)("b", { children: r.length ? m(i) + " " + n : "待核" })]
			}),
			/* @__PURE__ */ (0, f.jsx)("p", {
				className: "ds-note",
				children: "仅列可估算的证券。占比以本表为基数，浮盈亏按已知成本和快照价估算，不含已实现收益、汇兑和分红。"
			}),
			/* @__PURE__ */ (0, f.jsx)("div", {
				className: "ds-facts",
				children: a.map((e) => /* @__PURE__ */ (0, f.jsxs)("span", { children: [
					e,
					" ",
					i > 0 ? (p(r.filter((t) => t.group === e)) / i * 100).toFixed(1) + "%" : "待核"
				] }, e))
			}),
			/* @__PURE__ */ (0, f.jsx)("div", {
				className: "ds-over",
				children: /* @__PURE__ */ (0, f.jsxs)("table", { children: [/* @__PURE__ */ (0, f.jsx)("thead", { children: /* @__PURE__ */ (0, f.jsxs)("tr", { children: [
					/* @__PURE__ */ (0, f.jsx)("th", { children: "按持仓浮盈亏排序" }),
					/* @__PURE__ */ (0, f.jsx)("th", { children: "市值" }),
					/* @__PURE__ */ (0, f.jsx)("th", { children: "占比" }),
					/* @__PURE__ */ (0, f.jsx)("th", { children: "浮盈亏" })
				] }) }), /* @__PURE__ */ (0, f.jsx)("tbody", { children: r.sort((e, t) => (t.pnl ?? -Infinity) - (e.pnl ?? -Infinity)).map((e, t) => /* @__PURE__ */ (0, f.jsxs)("tr", { children: [
					/* @__PURE__ */ (0, f.jsxs)("td", { children: [
						e.name,
						" ",
						/* @__PURE__ */ (0, f.jsxs)("small", { children: [
							e.symbol,
							" · ",
							e.source,
							r.filter((t) => t.symbol === e.symbol).length > 1 ? " · 多账户重复" : ""
						] })
					] }),
					/* @__PURE__ */ (0, f.jsx)("td", { children: m(e.value) }),
					/* @__PURE__ */ (0, f.jsx)("td", { children: i > 0 ? (100 * e.value / i).toFixed(1) + "%" : "—" }),
					/* @__PURE__ */ (0, f.jsx)("td", { children: e.pnl == null ? "待核" : m(e.pnl) })
				] }, t)) })] })
			})
		]
	});
}
function g({ hub: e, rows: t }) {
	let [n, r] = d.useState(""), [a, s] = d.useState(""), c = t.filter((e) => e.plan), l = e.stocks;
	return /* @__PURE__ */ (0, f.jsxs)("section", {
		className: "ds-panel",
		children: [/* @__PURE__ */ (0, f.jsx)("h2", { children: "持仓和候选股对比" }), /* @__PURE__ */ (0, f.jsxs)("div", {
			className: "ds-split",
			children: [/* @__PURE__ */ (0, f.jsxs)("div", { children: [/* @__PURE__ */ (0, f.jsxs)("select", {
				"aria-label": "选择持仓",
				value: n,
				onChange: (e) => r(e.target.value),
				children: [/* @__PURE__ */ (0, f.jsx)("option", {
					value: "",
					children: "选择持仓"
				}), c.map((e) => /* @__PURE__ */ (0, f.jsxs)("option", {
					value: e.symbol,
					children: [
						e.name,
						" · ",
						e.symbol
					]
				}, e.symbol))]
			}), c.filter((e) => e.symbol === n).map((e) => /* @__PURE__ */ (0, f.jsxs)("div", { children: [
				/* @__PURE__ */ (0, f.jsxs)("p", { children: [
					e.industry,
					" · ",
					e.tradeDate,
					" 收盘 ",
					e.close,
					" ",
					e.currency
				] }),
				/* @__PURE__ */ (0, f.jsx)("p", { children: e.plan?.business }),
				/* @__PURE__ */ (0, f.jsx)("p", { children: e.plan?.cancel }),
				/* @__PURE__ */ (0, f.jsx)("a", {
					href: o(n),
					children: "复核持仓计划 ↗"
				})
			] }, n))] }), /* @__PURE__ */ (0, f.jsxs)("div", { children: [/* @__PURE__ */ (0, f.jsxs)("select", {
				"aria-label": "选择候选",
				value: a,
				onChange: (e) => s(e.target.value),
				children: [/* @__PURE__ */ (0, f.jsx)("option", {
					value: "",
					children: "选择候选股"
				}), l.map((e) => /* @__PURE__ */ (0, f.jsxs)("option", {
					value: e.symbol,
					children: [
						e.industry,
						" · ",
						e.name,
						" · ",
						e.symbol
					]
				}, e.symbol))]
			}), l.filter((e) => e.symbol === a).map((e) => /* @__PURE__ */ (0, f.jsxs)("div", { children: [
				/* @__PURE__ */ (0, f.jsxs)("p", { children: [
					e.permission,
					" · ",
					e.date,
					" · PE ",
					e.pe || "—",
					" · PB ",
					e.pb || "—"
				] }),
				/* @__PURE__ */ (0, f.jsx)("p", { children: e.thesis }),
				/* @__PURE__ */ (0, f.jsx)("p", { children: e.next }),
				/* @__PURE__ */ (0, f.jsx)("a", {
					href: i + "?view=research&q=" + a,
					children: "复核估值与订单 ↗"
				})
			] }, a))] })]
		})]
	});
}
function _({ rows: e, hub: n, version: u, message: p }) {
	let [_, v] = d.useState(), [y, b] = d.useState();
	if (d.useEffect(() => {
		let e = r();
		if (!e || !u) return;
		let t = !0, n = async (e) => {
			let t = await fetch(a + e, { cache: "no-store" });
			if (!t.ok) throw Error();
			return t.text();
		};
		return n("h/").then((t) => l(t.match(/id="mobile-ciphertext"[^>]*>([^<]+)/)?.[1] || "", e)).then((e) => {
			t && v(e);
		}).catch(() => {
			t && v(null);
		}), n("us/portfolio.enc").then((t) => l(t, e)).then((e) => {
			t && b(e);
		}).catch(() => {
			t && b(null);
		}), () => {
			t = !1;
		};
	}, [u]), !n && r()) return /* @__PURE__ */ (0, f.jsxs)("section", {
		className: "ds-panel",
		children: [
			/* @__PURE__ */ (0, f.jsx)("h1", { children: "投资复盘" }),
			/* @__PURE__ */ (0, f.jsx)("p", { children: p }),
			/* @__PURE__ */ (0, f.jsx)("button", {
				className: "retry",
				onClick: () => location.reload(),
				children: "重新检查"
			})
		]
	});
	if (!n) return /* @__PURE__ */ (0, f.jsxs)("section", {
		className: "ds-panel",
		children: [
			/* @__PURE__ */ (0, f.jsx)("h1", { children: "投资复盘" }),
			/* @__PURE__ */ (0, f.jsx)("p", { children: p }),
			/* @__PURE__ */ (0, f.jsx)("a", {
				href: t(),
				children: "解锁持仓 ↗"
			})
		]
	});
	let x = n.status, S = _ ? [..._.stocks, ..._.etfs] : [], C = e.filter((e) => e.plan), w = C.filter((e) => !e.symbol.endsWith("HK") && (!_ || _.snapshotDate !== e.tradeDate || !S.some((t) => t.symbol === e.symbol && t.price === e.close))), T = S.filter((e) => Number.isFinite(e.shares)).map((e) => ({
		symbol: e.symbol,
		name: e.name,
		group: C.find((t) => t.symbol === e.symbol)?.industry || "未分类",
		value: e.shares * e.price,
		pnl: Number.isFinite(e.cost) ? (e.price - e.cost) * e.shares : null,
		source: "普通账户"
	})), E = [];
	if (y) {
		let e = (e, t, n, r) => {
			let i = e.replace(".US", ""), a = Number(y.quotes.find((e) => e.symbol.replace(".US", "") === i)?.last_done);
			Number.isFinite(t) && a && E.push({
				symbol: i,
				name: y.display?.[i] || i,
				source: r,
				group: y.fundSymbols?.includes(i) ? "ETF" : "股票等",
				value: t * a,
				pnl: n != null && Number(n) > 0 ? (a - Number(n)) * t : null
			});
		};
		for (let t of y.ibkr.positions) t.currency === "USD" && t.asset_class === "STK" && e(t.contract_description, Number(t.position), t.average_price, "盈透");
		for (let t of y.longbridge.list.flatMap((e) => e.stock_info)) t.market === "US" && e(t.symbol, Number(t.quantity), t.cost_price, "长桥");
	}
	let D = y?.ibkrBalances?.balances?.find((e) => e.currency === "USD")?.cash_balance, O = n.timeline.map((t) => ({
		...t,
		name: e.find((e) => e.symbol === t.symbol)?.name
	})), k = n.stocks.filter((t) => t.news && t.newsURL && e.some((e) => e.symbol === t.symbol)).map((e) => ({
		symbol: e.symbol,
		name: e.name,
		time: e.date,
		kind: "公告复核快照",
		note: e.news,
		url: e.newsURL
	})), A = [...O, ...k].sort((e, t) => t.time.localeCompare(e.time)), j = [..._?.trades || [], ...y?.chartTrades || []].sort((e, t) => String(t.date).localeCompare(String(e.date))), M = c.get("event"), N = [...n.events || []].sort((e, t) => Number(t.id === M) - Number(e.id === M));
	function P(e) {
		let t = String(e.symbol).replace(/\.US$/, ""), n = S.find((t) => t.symbol === e.symbol), r = y?.quotes?.find((e) => e.symbol.replace(/\.US$/, "") === t), i = n ? _?.snapshotDate : y?.asOf, a = Number(n?.price ?? r?.last_done);
		if (!e.date || !i || i <= e.date || !(Number(e.price) > 0) || !Number.isFinite(a) || !(a > 0)) return /* @__PURE__ */ (0, f.jsx)("small", {
			className: "trade-move",
			children: "暂无可比的后续收盘"
		});
		if (!n && (!Number.isFinite(Date.parse(r?.timestamp)) || new Intl.DateTimeFormat("sv-SE", {
			timeZone: "America/New_York",
			year: "numeric",
			month: "2-digit",
			day: "2-digit"
		}).format(new Date(r.timestamp)) !== i)) return /* @__PURE__ */ (0, f.jsx)("small", {
			className: "trade-move",
			children: "行情日期待核"
		});
		let o = 100 * (a / Number(e.price) - 1);
		return /* @__PURE__ */ (0, f.jsxs)("small", {
			className: "trade-move " + (o > 0 ? "up" : o < 0 ? "down" : ""),
			children: [
				i,
				" 收盘 ",
				a,
				" ",
				n ? "元" : "美元",
				" · 较成交价 ",
				o > 0 ? "+" : "",
				o.toFixed(2),
				"%"
			]
		});
	}
	let F = O.filter((e) => e.kind === "已核实送达"), I = new Set([...A, ...N].map((e) => e.symbol)), L = new Set(N.map((e) => e.symbol + "|" + e.id)), R = A.filter((e) => !("event_id" in e) || !L.has(e.symbol + "|" + e.event_id)), z = C.filter((e) => !e.symbol.endsWith(".HK")).length, B = (e, t) => /* @__PURE__ */ (0, f.jsxs)("div", { children: [
		/* @__PURE__ */ (0, f.jsxs)("small", { children: [
			s(e.time),
			" · ",
			e.kind
		] }),
		/* @__PURE__ */ (0, f.jsx)("p", { children: e.note }),
		"url" in e && /* @__PURE__ */ (0, f.jsx)("a", {
			href: String(e.url),
			rel: "noreferrer",
			target: "_blank",
			children: "原公告 ↗"
		})
	] }, t);
	return /* @__PURE__ */ (0, f.jsxs)(f.Fragment, { children: [
		/* @__PURE__ */ (0, f.jsx)("div", {
			className: "ds-kicker",
			children: "个人资料　/　本机解密"
		}),
		/* @__PURE__ */ (0, f.jsx)("h1", { children: "投资复盘" }),
		/* @__PURE__ */ (0, f.jsxs)("section", {
			className: "ds-panel",
			children: [
				/* @__PURE__ */ (0, f.jsxs)("div", {
					className: "ds-title",
					children: [/* @__PURE__ */ (0, f.jsx)("h2", { children: "最近变化与待核事项" }), /* @__PURE__ */ (0, f.jsx)("a", {
						href: i,
						children: "查看跟踪 ↗"
					})]
				}),
				/* @__PURE__ */ (0, f.jsxs)("p", { children: [
					N.length,
					" 条有编号事件 · ",
					I.size,
					" 只证券有记录 · ",
					F.length,
					" 条提醒有送达凭证"
				] }),
				/* @__PURE__ */ (0, f.jsxs)("small", { children: [M && N[0]?.id === M ? "已打开所选事件，其余按最近记录排序。" : "按最近记录时间排列。", "只按同一证券和事件编号关联，缺少凭证时不推断已成交。"] }),
				N.map((t, r) => {
					let i = O.filter((e) => e.event_id === t.id && e.symbol === t.symbol), a = j.filter((e) => e.symbol === t.symbol && e.event_id === t.id), s = e.find((e) => e.symbol === t.symbol)?.name || n.stocks.find((e) => e.symbol === t.symbol)?.name;
					return /* @__PURE__ */ (0, f.jsxs)("details", {
						className: "event-group",
						open: r === 0 || void 0,
						children: [/* @__PURE__ */ (0, f.jsx)("summary", { children: /* @__PURE__ */ (0, f.jsxs)("div", { children: [/* @__PURE__ */ (0, f.jsxs)("small", { children: [
							t.time,
							" · ",
							s,
							"（",
							t.symbol,
							"） · ",
							t.closed ? "已结束" : "待跟进"
						] }), /* @__PURE__ */ (0, f.jsx)("b", { children: t.title })] }) }), /* @__PURE__ */ (0, f.jsxs)("div", {
							className: "event-list",
							children: [
								/* @__PURE__ */ (0, f.jsxs)("p", { children: ["原判断　", t.origin || "待核"] }),
								/* @__PURE__ */ (0, f.jsxs)("p", { children: ["本次记录　", t.result || "暂无新结论"] }),
								t.verify && /* @__PURE__ */ (0, f.jsxs)("p", { children: ["核实条件　", t.verify] }),
								i.map(B),
								!i.some((e) => e.kind === "已核实送达") && /* @__PURE__ */ (0, f.jsx)("small", { children: "送达未确认" }),
								a.length ? a.map((e, t) => /* @__PURE__ */ (0, f.jsxs)("p", { children: [
									e.date,
									" · ",
									e.side === "BUY" ? "买入" : "卖出",
									" ",
									e.quantity,
									" × ",
									e.price,
									P(e)
								] }, t)) : /* @__PURE__ */ (0, f.jsx)("small", { children: "关联成交未确认" }),
								/* @__PURE__ */ (0, f.jsxs)("small", { children: [
									t.id,
									" · 第 ",
									t.revision,
									" 版"
								] }),
								/* @__PURE__ */ (0, f.jsx)("a", {
									href: o(t.symbol),
									children: "当前跟踪 ↗"
								})
							]
						})]
					}, t.id);
				}).slice(0, 4)
			]
		}),
		/* @__PURE__ */ (0, f.jsxs)("section", {
			className: "ds-panel",
			children: [/* @__PURE__ */ (0, f.jsxs)("details", { children: [/* @__PURE__ */ (0, f.jsx)("summary", { children: "全部事件与公告 · 选股票查看" }), Array.from(I).map((t) => /* @__PURE__ */ (0, f.jsxs)("details", {
				className: "event-group",
				children: [
					/* @__PURE__ */ (0, f.jsxs)("summary", { children: [
						e.find((e) => e.symbol === t)?.name,
						"（",
						t,
						"）"
					] }),
					N.filter((e) => e.symbol === t).map((e) => /* @__PURE__ */ (0, f.jsxs)("div", {
						className: "event-list",
						children: [
							/* @__PURE__ */ (0, f.jsxs)("small", { children: [
								e.time,
								" · ",
								e.id,
								" · 第 ",
								e.revision,
								" 版"
							] }),
							/* @__PURE__ */ (0, f.jsx)("b", { children: e.title }),
							/* @__PURE__ */ (0, f.jsxs)("p", { children: ["原判断　", e.origin || "待核"] }),
							/* @__PURE__ */ (0, f.jsxs)("p", { children: ["最新记录　", e.result || "待核"] }),
							e.verify && /* @__PURE__ */ (0, f.jsx)("p", { children: e.verify }),
							O.filter((n) => n.event_id === e.id && n.symbol === t).map(B),
							/* @__PURE__ */ (0, f.jsxs)("small", { children: [
								O.some((n) => n.event_id === e.id && n.symbol === t && n.kind === "已核实送达") ? "有送达凭证" : "送达未确认",
								" · ",
								j.some((n) => n.event_id === e.id && n.symbol === t) ? "已关联成交" : "关联成交未确认"
							] })
						]
					}, e.id)),
					R.some((e) => e.symbol === t) && /* @__PURE__ */ (0, f.jsxs)("div", {
						className: "event-list",
						children: [/* @__PURE__ */ (0, f.jsx)("b", { children: "独立记录 · 未关联事件" }), R.filter((e) => e.symbol === t).map(B)]
					}),
					/* @__PURE__ */ (0, f.jsx)("a", {
						href: o(t),
						children: "当前跟踪 ↗"
					})
				]
			}, t))] }), /* @__PURE__ */ (0, f.jsxs)("details", { children: [
				/* @__PURE__ */ (0, f.jsxs)("summary", { children: [
					"已送达提醒与区间复核 · ",
					O.length,
					" 条"
				] }),
				!O.length && /* @__PURE__ */ (0, f.jsx)("p", { children: "暂无已核实记录。" }),
				O.map((e, t) => /* @__PURE__ */ (0, f.jsxs)("div", { children: [/* @__PURE__ */ (0, f.jsxs)("b", { children: [
					e.name,
					"（",
					e.symbol,
					"）"
				] }), B(e, t)] }, t))
			] })]
		}),
		/* @__PURE__ */ (0, f.jsxs)("div", {
			className: "ds-flash",
			children: [
				"分市场查看，不合计为总资产。A 股持仓确认 ",
				_?.holdingsConfirmedAt || "待核",
				" · 行情 ",
				_?.snapshotDate || "待核",
				"。美股收盘 ",
				y?.asOf || "待核",
				"，盈透美元现金（",
				s(y?.cashAsOf?.IBKR || ""),
				" 读取）",
				D == null ? "待核" : m(Number(D)),
				"。其他账户、现金和基金份额未完整确认。"
			]
		}),
		/* @__PURE__ */ (0, f.jsx)(h, {
			rows: T,
			title: "A 股与场内 ETF",
			unit: "元"
		}),
		/* @__PURE__ */ (0, f.jsx)(h, {
			rows: E,
			title: "美股 · 盈透与长桥已覆盖部分",
			unit: "美元"
		}),
		/* @__PURE__ */ (0, f.jsxs)("section", {
			className: "ds-panel",
			children: [
				/* @__PURE__ */ (0, f.jsx)("h2", { children: "港股与场外基金" }),
				C.filter((e) => e.symbol.endsWith(".HK")).map((e) => /* @__PURE__ */ (0, f.jsxs)("p", { children: [
					/* @__PURE__ */ (0, f.jsxs)("a", {
						href: o(e.symbol),
						children: [
							e.name,
							"（",
							e.symbol,
							"）"
						]
					}),
					"　",
					e.tradeDate,
					" · ",
					e.close,
					" 港元，数量和市值待核。"
				] }, e.symbol)),
				/* @__PURE__ */ (0, f.jsxs)("details", { children: [/* @__PURE__ */ (0, f.jsxs)("summary", { children: [
					"场外基金 · ",
					n.funds.length,
					" 只，单列净值与日期"
				] }), n.funds.map((e) => /* @__PURE__ */ (0, f.jsxs)("p", { children: [
					e.名称,
					"（",
					e.代码,
					"） · ",
					e.净值日,
					" 净值 ",
					e.单位净值,
					" · ",
					e.复核
				] }, e.代码))] })
			]
		}),
		/* @__PURE__ */ (0, f.jsx)(g, {
			hub: n,
			rows: e
		}),
		/* @__PURE__ */ (0, f.jsx)("section", {
			className: "ds-panel",
			children: /* @__PURE__ */ (0, f.jsxs)("details", { children: [
				/* @__PURE__ */ (0, f.jsxs)("summary", { children: [
					"已确认日期的成交记录 · ",
					j.length,
					" 条"
				] }),
				/* @__PURE__ */ (0, f.jsxs)("p", {
					className: "ds-note",
					children: [
						"A 股已确认至 ",
						_?.tradeAsOf || "待核",
						"，美股成交读取于北京时间 ",
						s(y?.chartTradeCheckedAt || ""),
						"。记录按交易所当地日期排列，部分账户未覆盖。后续涨跌仅比较原始成交价和后续收盘，未复权、未扣费用，不代表账户盈亏。"
					]
				}),
				j.map((e, t) => /* @__PURE__ */ (0, f.jsxs)("p", { children: [
					e.date,
					" ",
					e.time?.includes("T") && Number.isFinite(Date.parse(e.time)) ? new Intl.DateTimeFormat("zh-CN", {
						timeZone: "America/New_York",
						hour: "2-digit",
						minute: "2-digit",
						second: "2-digit",
						hour12: !1
					}).format(new Date(e.time)) + " 美东" : e.time,
					" · ",
					e.symbol,
					" · ",
					e.side === "BUY" ? "买入" : e.side === "SELL" ? "卖出" : "方向待核",
					" ",
					e.quantity,
					" × ",
					e.price,
					P(e)
				] }, t))
			] })
		}),
		/* @__PURE__ */ (0, f.jsxs)("details", {
			className: "ds-panel system-review",
			children: [
				/* @__PURE__ */ (0, f.jsx)("summary", { children: "数据检查、账户覆盖与备份状态" }),
				/* @__PURE__ */ (0, f.jsxs)("div", {
					className: "ds-title",
					children: [/* @__PURE__ */ (0, f.jsx)("h2", { children: "数据与任务状态" }), /* @__PURE__ */ (0, f.jsx)("small", { children: u })]
				}),
				/* @__PURE__ */ (0, f.jsxs)("div", {
					className: "ds-split",
					children: [/* @__PURE__ */ (0, f.jsxs)("div", { children: [
						/* @__PURE__ */ (0, f.jsxs)("p", { children: [
							"最近回读核对　",
							x.checked || "待核",
							" · ",
							x.coverage ?? "—",
							" 只"
						] }),
						/* @__PURE__ */ (0, f.jsxs)("p", { children: ["持仓与跟踪价　", !_ || !z ? "暂不可比" : w.length || S.length !== z ? "版本或日期不同，待核" : "A 股 " + z + " 只一致"] }),
						/* @__PURE__ */ (0, f.jsxs)("p", { children: [
							"最近盘中核验　",
							s(n.lastQuote),
							" · 公告有记录 ",
							n.checked,
							" 只"
						] }),
						/* @__PURE__ */ (0, f.jsx)("small", { children: "按收盘上传的状态显示，盘中消息以 Codex 为准。" })
					] }), /* @__PURE__ */ (0, f.jsxs)("div", { children: [
						/* @__PURE__ */ (0, f.jsxs)("p", { children: [
							"私人备份　",
							x.backup || "待核",
							" · ",
							x.backupVerified ? "已验证恢复" : "恢复待核"
						] }),
						/* @__PURE__ */ (0, f.jsxs)("small", { children: [
							x.backupFiles,
							" 个文件 · ",
							x.backupId,
							" · 仅表示该版本"
						] }),
						/* @__PURE__ */ (0, f.jsx)("p", { children: x.mode }),
						/* @__PURE__ */ (0, f.jsx)("a", {
							href: x.backupLink,
							target: "_blank",
							rel: "noreferrer",
							children: "查看私人备份记录 ↗"
						})
					] })]
				})
			]
		})
	] });
}
export { _ as Review };
