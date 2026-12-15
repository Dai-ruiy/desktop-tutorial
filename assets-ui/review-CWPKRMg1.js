import { n as e } from "./rolldown-runtime-CYdcPHCu.js";
import { a as t } from "./smartphone-DJrH30cG.js";
import { B as n, C as r, c as i, g as a, i as o, k as s, n as c, p as l, v as u } from "./createLucideIcon-B4jUWaEF.js";
import { n as d } from "./chevron-down-oeIK-TOu.js";
import { s as f, t as p } from "./nav-AjbyGZYW.js";
import { t as m } from "./refresh-cw-BNw-1l5U.js";
// src/review.tsx
var h = /* @__PURE__ */ e(n()), g = c(), _ = (e) => e.reduce((e, t) => e + t.value, 0), v = (e) => e.toLocaleString("zh-CN", { maximumFractionDigits: 2 });
function y({ rows: e, title: t, unit: n }) {
	let r = e.filter((e) => Number.isFinite(e.value) && e.value !== 0), i = _(r), a = [...new Set(r.map((e) => e.group))];
	return /* @__PURE__ */ (0, g.jsxs)("section", {
		className: "ds-panel review-assets",
		children: [
			/* @__PURE__ */ (0, g.jsxs)("div", {
				className: "ds-title",
				children: [/* @__PURE__ */ (0, g.jsx)("h2", { children: t }), /* @__PURE__ */ (0, g.jsx)("b", { children: r.length ? v(i) + " " + n : "待核" })]
			}),
			/* @__PURE__ */ (0, g.jsx)("p", {
				className: "ds-note",
				children: "仅列可估算的证券。占比以本表为基数，浮盈亏按已知成本和快照价估算，不含已实现收益、汇兑和分红。"
			}),
			/* @__PURE__ */ (0, g.jsx)("div", {
				className: "ds-facts",
				children: a.map((e) => /* @__PURE__ */ (0, g.jsxs)("span", { children: [
					e,
					" ",
					i > 0 ? (_(r.filter((t) => t.group === e)) / i * 100).toFixed(1) + "%" : "待核"
				] }, e))
			}),
			/* @__PURE__ */ (0, g.jsx)("div", {
				className: "ds-over",
				children: /* @__PURE__ */ (0, g.jsxs)("table", {
					"aria-label": t,
					children: [/* @__PURE__ */ (0, g.jsx)("thead", { children: /* @__PURE__ */ (0, g.jsxs)("tr", { children: [
						/* @__PURE__ */ (0, g.jsx)("th", {
							scope: "col",
							children: "按持仓浮盈亏排序"
						}),
						/* @__PURE__ */ (0, g.jsxs)("th", {
							scope: "col",
							children: ["市值", /* @__PURE__ */ (0, g.jsx)("small", {
								className: "compact-share",
								children: "占比"
							})]
						}),
						/* @__PURE__ */ (0, g.jsx)("th", {
							scope: "col",
							children: "占比"
						}),
						/* @__PURE__ */ (0, g.jsx)("th", {
							scope: "col",
							children: "浮盈亏"
						})
					] }) }), /* @__PURE__ */ (0, g.jsx)("tbody", { children: r.sort((e, t) => (t.pnl ?? -Infinity) - (e.pnl ?? -Infinity)).map((e, t) => {
						let n = i > 0 ? (100 * e.value / i).toFixed(1) + "%" : "—";
						return /* @__PURE__ */ (0, g.jsxs)("tr", { children: [
							/* @__PURE__ */ (0, g.jsxs)("td", { children: [/* @__PURE__ */ (0, g.jsx)("b", { children: e.name }), /* @__PURE__ */ (0, g.jsxs)("small", { children: [
								e.symbol,
								" · ",
								e.source,
								r.filter((t) => t.symbol === e.symbol).length > 1 ? " · 多账户重复" : ""
							] })] }),
							/* @__PURE__ */ (0, g.jsxs)("td", { children: [v(e.value), /* @__PURE__ */ (0, g.jsx)("small", {
								className: "compact-share",
								children: n
							})] }),
							/* @__PURE__ */ (0, g.jsx)("td", { children: n }),
							/* @__PURE__ */ (0, g.jsx)("td", { children: e.pnl == null ? "待核" : v(e.pnl) })
						] }, t);
					}) })]
				})
			})
		]
	});
}
function b({ hub: e, rows: t }) {
	let [n, r] = h.useState(""), [i, a] = h.useState(""), o = t.filter((e) => e.plan), s = e.stocks;
	return /* @__PURE__ */ (0, g.jsxs)("section", {
		className: "ds-panel",
		children: [/* @__PURE__ */ (0, g.jsx)("h2", { children: "持仓和候选股对比" }), /* @__PURE__ */ (0, g.jsxs)("div", {
			className: "ds-split",
			children: [/* @__PURE__ */ (0, g.jsxs)("div", { children: [/* @__PURE__ */ (0, g.jsxs)("select", {
				"aria-label": "选择持仓",
				value: n,
				onChange: (e) => r(e.target.value),
				children: [/* @__PURE__ */ (0, g.jsx)("option", {
					value: "",
					children: "选择持仓"
				}), o.map((e) => /* @__PURE__ */ (0, g.jsxs)("option", {
					value: e.symbol,
					children: [
						e.name,
						" · ",
						e.symbol
					]
				}, e.symbol))]
			}), o.filter((e) => e.symbol === n).map((e) => /* @__PURE__ */ (0, g.jsxs)("div", { children: [
				/* @__PURE__ */ (0, g.jsxs)("p", { children: [
					e.industry,
					" · ",
					e.tradeDate,
					" 收盘 ",
					e.close,
					" ",
					e.currency
				] }),
				/* @__PURE__ */ (0, g.jsx)("p", { children: e.plan?.business }),
				/* @__PURE__ */ (0, g.jsx)("p", { children: e.plan?.cancel }),
				/* @__PURE__ */ (0, g.jsx)("a", {
					href: l(n),
					children: "复核持仓计划 ↗"
				})
			] }, n))] }), /* @__PURE__ */ (0, g.jsxs)("div", { children: [/* @__PURE__ */ (0, g.jsxs)("select", {
				"aria-label": "选择候选",
				value: i,
				onChange: (e) => a(e.target.value),
				children: [/* @__PURE__ */ (0, g.jsx)("option", {
					value: "",
					children: "选择候选股"
				}), s.map((e) => /* @__PURE__ */ (0, g.jsxs)("option", {
					value: e.symbol,
					children: [
						e.industry,
						" · ",
						e.name,
						" · ",
						e.symbol
					]
				}, e.symbol))]
			}), s.filter((e) => e.symbol === i).map((e) => /* @__PURE__ */ (0, g.jsxs)("div", { children: [
				/* @__PURE__ */ (0, g.jsxs)("p", { children: [
					e.permission,
					" · ",
					e.date,
					" · PE ",
					e.pe || "—",
					" · PB ",
					e.pb || "—"
				] }),
				/* @__PURE__ */ (0, g.jsx)("p", { children: e.thesis }),
				/* @__PURE__ */ (0, g.jsx)("p", { children: e.next }),
				/* @__PURE__ */ (0, g.jsx)("a", {
					href: u + "?view=research&q=" + i,
					children: "复核估值与订单 ↗"
				})
			] }, i))] })]
		})]
	});
}
function x({ rows: e, hub: n, version: c, message: _ }) {
	h.useEffect(() => {
		n && location.hash === "#system" && document.getElementById("system")?.scrollIntoView();
	}, [n]);
	let [x, S] = h.useState(""), [C, w] = h.useState(), [T, E] = h.useState();
	h.useEffect(() => {
		let e = s();
		if (!e || !c) return;
		let t = !0, n = async (e) => {
			let t = await fetch(r + e, { cache: "no-store" });
			if (!t.ok) throw Error();
			return t.text();
		};
		return n("h/").then((t) => i(t.match(/id="mobile-ciphertext"[^>]*>([^<]+)/)?.[1] || "", e)).then((e) => {
			t && w(e);
		}).catch(() => {
			t && w(null);
		}), n("us/portfolio.enc").then((t) => i(t, e)).then((e) => {
			t && E(e);
		}).catch(() => {
			t && E(null);
		}), () => {
			t = !1;
		};
	}, [c]);
	let D = /* @__PURE__ */ (0, g.jsxs)("div", {
		className: "ds-head",
		children: [/* @__PURE__ */ (0, g.jsx)("div", { children: /* @__PURE__ */ (0, g.jsx)("h1", { children: "投资复盘" }) }), /* @__PURE__ */ (0, g.jsx)("div", {
			className: "desk-tools",
			children: /* @__PURE__ */ (0, g.jsx)(p, {})
		})]
	});
	if (!n) return /* @__PURE__ */ (0, g.jsxs)(g.Fragment, { children: [D, /* @__PURE__ */ (0, g.jsxs)("section", {
		className: "ds-panel unlock review-access",
		children: [
			s() ? /* @__PURE__ */ (0, g.jsxs)(g.Fragment, { children: [/* @__PURE__ */ (0, g.jsx)(m, {
				size: 18,
				"aria-hidden": "true"
			}), /* @__PURE__ */ (0, g.jsx)("strong", { children: "核对复盘资料" })] }) : /* @__PURE__ */ (0, g.jsxs)(g.Fragment, { children: [/* @__PURE__ */ (0, g.jsx)(f, {
				size: 20,
				"aria-hidden": "true"
			}), /* @__PURE__ */ (0, g.jsx)("strong", { children: "在这台设备上解锁" })] }),
			/* @__PURE__ */ (0, g.jsx)("p", {
				role: "status",
				children: _
			}),
			s() ? /* @__PURE__ */ (0, g.jsxs)("button", {
				className: "retry ds-primary",
				onClick: () => location.reload(),
				children: [/* @__PURE__ */ (0, g.jsx)(m, { size: 15 }), "重新检查"]
			}) : /* @__PURE__ */ (0, g.jsxs)("a", {
				className: "ds-primary",
				href: t(),
				children: ["解锁持仓 ", /* @__PURE__ */ (0, g.jsx)(d, { size: 15 })]
			})
		]
	})] });
	let O = n.status, k = C ? [...C.stocks, ...C.etfs] : [], A = e.filter((e) => e.plan), j = A.filter((e) => !e.symbol.endsWith("HK") && (!C || C.snapshotDate !== e.tradeDate || !k.some((t) => t.symbol === e.symbol && t.price === e.close))), M = k.filter((e) => Number.isFinite(e.shares)).map((e) => ({
		symbol: e.symbol,
		name: e.name,
		group: A.find((t) => t.symbol === e.symbol)?.industry || "未分类",
		value: e.shares * e.price,
		pnl: Number.isFinite(e.cost) ? (e.price - e.cost) * e.shares : null,
		source: "普通账户"
	})), N = [];
	if (T) {
		let e = (e, t, n, r) => {
			let i = e.replace(".US", ""), a = Number(T.quotes.find((e) => e.symbol.replace(".US", "") === i)?.last_done);
			Number.isFinite(t) && a && N.push({
				symbol: i,
				name: T.display?.[i] || i,
				source: r,
				group: T.fundSymbols?.includes(i) ? "ETF" : "股票等",
				value: t * a,
				pnl: n != null && Number(n) > 0 ? (a - Number(n)) * t : null
			});
		};
		for (let t of T.ibkr.positions) t.currency === "USD" && t.asset_class === "STK" && e(t.contract_description, Number(t.position), t.average_price, "盈透");
		for (let t of T.longbridge.list.flatMap((e) => e.stock_info)) t.market === "US" && e(t.symbol, Number(t.quantity), t.cost_price, "长桥");
	}
	let P = T?.ibkrBalances?.balances?.find((e) => e.currency === "USD")?.cash_balance, F = o.get("stock"), I = F ? e.find((e) => e.symbol === F) : null, L = (e) => !F || e === F, R = n.timeline.filter((e) => L(e.symbol)).map((t) => ({
		...t,
		name: e.find((e) => e.symbol === t.symbol)?.name
	})), z = n.stocks.filter((t) => L(t.symbol) && t.news && t.newsURL && e.some((e) => e.symbol === t.symbol)).map((e) => ({
		symbol: e.symbol,
		name: e.name,
		time: e.date,
		kind: "公告复核快照",
		note: e.news,
		url: e.newsURL
	})), B = [...R, ...z].sort((e, t) => t.time.localeCompare(e.time)), V = [...C?.trades || [], ...T?.chartTrades || []].filter((e) => L(e.symbol)).sort((e, t) => String(t.date).localeCompare(String(e.date))), H = o.get("event"), U = [...n.events || []].filter((e) => L(e.symbol)).sort((e, t) => Number(t.id === H) - Number(e.id === H)), W = U.slice(0, 4).find((e) => e.id === x)?.id || U[0]?.id;
	function G(e) {
		let t = String(e.symbol).replace(/\.US$/, ""), n = k.find((t) => t.symbol === e.symbol), r = T?.quotes?.find((e) => e.symbol.replace(/\.US$/, "") === t), i = n ? C?.snapshotDate : T?.asOf, a = Number(n?.price ?? r?.last_done);
		if (!e.date || !i || i <= e.date || !(Number(e.price) > 0) || !Number.isFinite(a) || !(a > 0)) return /* @__PURE__ */ (0, g.jsx)("small", {
			className: "trade-move",
			children: "暂无可比的后续收盘"
		});
		if (!n && (!Number.isFinite(Date.parse(r?.timestamp)) || new Intl.DateTimeFormat("sv-SE", {
			timeZone: "America/New_York",
			year: "numeric",
			month: "2-digit",
			day: "2-digit"
		}).format(new Date(r.timestamp)) !== i)) return /* @__PURE__ */ (0, g.jsx)("small", {
			className: "trade-move",
			children: "行情日期待核"
		});
		let o = 100 * (a / Number(e.price) - 1);
		return /* @__PURE__ */ (0, g.jsxs)("small", {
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
	let K = R.filter((e) => e.kind === "已核实送达"), q = new Set([...B, ...U].map((e) => e.symbol)), J = new Set(U.map((e) => e.symbol + "|" + e.id)), Y = B.filter((e) => !("event_id" in e) || !J.has(e.symbol + "|" + e.event_id)), X = A.filter((e) => !e.symbol.endsWith(".HK")).length, Z = (e, t) => /* @__PURE__ */ (0, g.jsxs)("div", { children: [
		/* @__PURE__ */ (0, g.jsxs)("small", { children: [
			a(e.time),
			" · ",
			e.kind
		] }),
		/* @__PURE__ */ (0, g.jsx)("p", { children: e.note }),
		"url" in e && /* @__PURE__ */ (0, g.jsx)("a", {
			href: String(e.url),
			rel: "noreferrer",
			target: "_blank",
			children: "原公告 ↗"
		})
	] }, t);
	return /* @__PURE__ */ (0, g.jsxs)(g.Fragment, { children: [D, /* @__PURE__ */ (0, g.jsxs)("div", {
		className: "is-personal review-content",
		children: [
			/* @__PURE__ */ (0, g.jsxs)("section", {
				className: "ds-panel",
				children: [
					/* @__PURE__ */ (0, g.jsxs)("div", {
						className: "ds-title",
						children: [/* @__PURE__ */ (0, g.jsx)("h2", { children: "最近变化与待核事项" }), /* @__PURE__ */ (0, g.jsx)("a", {
							href: u,
							children: "查看跟踪 ↗"
						})]
					}),
					F && /* @__PURE__ */ (0, g.jsxs)("div", {
						className: "review-focus",
						children: [
							/* @__PURE__ */ (0, g.jsx)("b", { children: I ? I.name + " · " + I.symbol : "该证券不在跟踪池" }),
							"　",
							/* @__PURE__ */ (0, g.jsx)("a", {
								href: u + "?view=review",
								children: "全部复盘"
							}),
							/* @__PURE__ */ (0, g.jsx)("p", { children: "仅显示该股事件、提醒与成交。下方资产概览仍为全账户范围。" }),
							!U.length && /* @__PURE__ */ (0, g.jsxs)("p", { children: ["该股票没有已关联的编号事件。", R.length ? "请查看下方提醒与复核记录。" : "未查到已核实的提醒。"] }),
							/* @__PURE__ */ (0, g.jsx)("a", {
								href: "#deals",
								children: "查看该股成交 ↓"
							})
						]
					}),
					/* @__PURE__ */ (0, g.jsxs)("div", {
						className: "review-totals",
						children: [
							/* @__PURE__ */ (0, g.jsxs)("span", { children: [/* @__PURE__ */ (0, g.jsx)("b", { children: U.length }), " 条有编号事件"] }),
							/* @__PURE__ */ (0, g.jsxs)("span", { children: [/* @__PURE__ */ (0, g.jsx)("b", { children: q.size }), " 只证券有记录"] }),
							/* @__PURE__ */ (0, g.jsxs)("span", { children: [/* @__PURE__ */ (0, g.jsx)("b", { children: K.length }), " 条提醒有送达凭证"] })
						]
					}),
					/* @__PURE__ */ (0, g.jsxs)("small", { children: [H && U[0]?.id === H ? "已打开所选事件，其余按最近记录排序。" : "按最近记录时间排列。", "只按同一证券和事件编号关联，缺少凭证时不推断已成交。"] }),
					!!U.length && /* @__PURE__ */ (0, g.jsxs)("div", {
						className: "event-desk",
						children: [/* @__PURE__ */ (0, g.jsx)("div", {
							className: "event-index",
							role: "group",
							"aria-label": "近期事件",
							children: U.slice(0, 4).map((e) => /* @__PURE__ */ (0, g.jsxs)("button", {
								type: "button",
								"aria-pressed": W === e.id,
								onClick: () => {
									S(e.id);
									let t = new URL(location.href);
									t.searchParams.set("event", e.id), history.replaceState(history.state, "", t), requestAnimationFrame(() => {
										let e = document.querySelector(".event-desk .event-group");
										e && (e.open = !0), innerWidth <= 800 && e?.scrollIntoView({ block: "start" });
									});
								},
								children: [/* @__PURE__ */ (0, g.jsxs)("span", { children: [/* @__PURE__ */ (0, g.jsx)("b", { children: e.title }), /* @__PURE__ */ (0, g.jsxs)("small", { children: [
									e.time,
									" · ",
									e.symbol
								] })] }), /* @__PURE__ */ (0, g.jsx)("span", {
									className: "ds-tag " + (e.closed ? "quiet" : "amber"),
									children: e.closed ? "已结束" : "待跟进"
								})]
							}, e.id))
						}), U.filter((e) => e.id === W).map((t) => {
							let r = R.filter((e) => e.event_id === t.id && e.symbol === t.symbol), i = V.filter((e) => e.symbol === t.symbol && e.event_id === t.id), a = e.find((e) => e.symbol === t.symbol)?.name || n.stocks.find((e) => e.symbol === t.symbol)?.name;
							return /* @__PURE__ */ (0, g.jsxs)("details", {
								className: "event-group",
								open: !0,
								children: [/* @__PURE__ */ (0, g.jsx)("summary", { children: /* @__PURE__ */ (0, g.jsxs)("div", { children: [/* @__PURE__ */ (0, g.jsxs)("small", { children: [
									t.time,
									" · ",
									a,
									"（",
									t.symbol,
									"） · ",
									t.closed ? "已结束" : "待跟进"
								] }), /* @__PURE__ */ (0, g.jsx)("b", { children: t.title })] }) }), /* @__PURE__ */ (0, g.jsxs)("div", {
									className: "event-list",
									children: [
										/* @__PURE__ */ (0, g.jsxs)("div", {
											className: "milestone",
											children: [/* @__PURE__ */ (0, g.jsx)("b", { children: "原判断" }), /* @__PURE__ */ (0, g.jsx)("p", { children: t.origin || "待核" })]
										}),
										/* @__PURE__ */ (0, g.jsxs)("div", {
											className: "milestone",
											children: [/* @__PURE__ */ (0, g.jsx)("b", { children: "本次变化" }), /* @__PURE__ */ (0, g.jsx)("p", { children: t.result || "暂无新结论" })]
										}),
										t.verify && /* @__PURE__ */ (0, g.jsxs)("div", {
											className: "milestone",
											children: [/* @__PURE__ */ (0, g.jsx)("b", { children: "下一步核实" }), /* @__PURE__ */ (0, g.jsx)("p", { children: t.verify })]
										}),
										/* @__PURE__ */ (0, g.jsxs)("div", {
											className: "milestone",
											children: [
												/* @__PURE__ */ (0, g.jsx)("b", { children: "提醒与成交" }),
												r.map(Z),
												!r.some((e) => e.kind === "已核实送达") && /* @__PURE__ */ (0, g.jsx)("small", { children: "送达未确认" }),
												i.length ? i.map((e, t) => /* @__PURE__ */ (0, g.jsxs)("p", { children: [
													e.date,
													" · ",
													e.side === "BUY" ? "买入" : "卖出",
													" ",
													e.quantity,
													" × ",
													e.price,
													G(e)
												] }, t)) : /* @__PURE__ */ (0, g.jsx)("small", { children: "关联成交未确认" })
											]
										}),
										/* @__PURE__ */ (0, g.jsxs)("small", { children: [
											t.id,
											" · 第 ",
											t.revision,
											" 版"
										] }),
										/* @__PURE__ */ (0, g.jsx)("a", {
											href: l(t.symbol),
											children: "当前跟踪 ↗"
										})
									]
								})]
							}, t.id);
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, g.jsxs)("section", {
				className: "ds-panel",
				children: [/* @__PURE__ */ (0, g.jsxs)("details", { children: [/* @__PURE__ */ (0, g.jsx)("summary", { children: "全部事件与公告 · 选股票查看" }), Array.from(q).map((t) => /* @__PURE__ */ (0, g.jsxs)("details", {
					className: "event-group",
					children: [
						/* @__PURE__ */ (0, g.jsxs)("summary", { children: [
							e.find((e) => e.symbol === t)?.name,
							"（",
							t,
							"）"
						] }),
						U.filter((e) => e.symbol === t).map((e) => /* @__PURE__ */ (0, g.jsxs)("div", {
							className: "event-list",
							children: [
								/* @__PURE__ */ (0, g.jsxs)("small", { children: [
									e.time,
									" · ",
									e.id,
									" · 第 ",
									e.revision,
									" 版"
								] }),
								/* @__PURE__ */ (0, g.jsx)("b", { children: e.title }),
								/* @__PURE__ */ (0, g.jsxs)("p", { children: ["原判断　", e.origin || "待核"] }),
								/* @__PURE__ */ (0, g.jsxs)("p", { children: ["最新记录　", e.result || "待核"] }),
								e.verify && /* @__PURE__ */ (0, g.jsx)("p", { children: e.verify }),
								R.filter((n) => n.event_id === e.id && n.symbol === t).map(Z),
								/* @__PURE__ */ (0, g.jsxs)("small", { children: [
									R.some((n) => n.event_id === e.id && n.symbol === t && n.kind === "已核实送达") ? "有送达凭证" : "送达未确认",
									" · ",
									V.some((n) => n.event_id === e.id && n.symbol === t) ? "已关联成交" : "关联成交未确认"
								] })
							]
						}, e.id)),
						Y.some((e) => e.symbol === t) && /* @__PURE__ */ (0, g.jsxs)("div", {
							className: "event-list",
							children: [/* @__PURE__ */ (0, g.jsx)("b", { children: "独立记录 · 未关联事件" }), Y.filter((e) => e.symbol === t).map(Z)]
						}),
						/* @__PURE__ */ (0, g.jsx)("a", {
							href: l(t),
							children: "当前跟踪 ↗"
						})
					]
				}, t))] }), /* @__PURE__ */ (0, g.jsxs)("details", { children: [
					/* @__PURE__ */ (0, g.jsxs)("summary", { children: [
						"已送达提醒与区间复核 · ",
						R.length,
						" 条"
					] }),
					!R.length && /* @__PURE__ */ (0, g.jsx)("p", { children: "暂无已核实记录。" }),
					R.map((e, t) => /* @__PURE__ */ (0, g.jsxs)("div", { children: [/* @__PURE__ */ (0, g.jsxs)("b", { children: [
						e.name,
						"（",
						e.symbol,
						"）"
					] }), Z(e, t)] }, t))
				] })]
			}),
			/* @__PURE__ */ (0, g.jsxs)("div", {
				className: "ds-flash review-coverage",
				children: [
					/* @__PURE__ */ (0, g.jsx)("b", { children: "分市场查看，不合计为总资产。其他账户、现金和基金份额未完整确认。" }),
					/* @__PURE__ */ (0, g.jsxs)("span", { children: [
						"A 股持仓确认 ",
						C?.holdingsConfirmedAt || "待核",
						" · 行情 ",
						C?.snapshotDate || "待核"
					] }),
					/* @__PURE__ */ (0, g.jsxs)("span", { children: [
						"美股收盘 ",
						T?.asOf || "待核",
						"，盈透美元现金（",
						a(T?.cashAsOf?.IBKR || ""),
						" 读取）",
						P == null ? "待核" : v(Number(P)),
						"。"
					] })
				]
			}),
			/* @__PURE__ */ (0, g.jsx)(y, {
				rows: M,
				title: "A 股与场内 ETF",
				unit: "元"
			}),
			/* @__PURE__ */ (0, g.jsx)(y, {
				rows: N,
				title: "美股 · 盈透与长桥已覆盖部分",
				unit: "美元"
			}),
			/* @__PURE__ */ (0, g.jsxs)("section", {
				className: "ds-panel",
				children: [
					/* @__PURE__ */ (0, g.jsx)("h2", { children: "港股与场外基金" }),
					A.filter((e) => e.symbol.endsWith(".HK")).map((e) => /* @__PURE__ */ (0, g.jsxs)("p", { children: [
						/* @__PURE__ */ (0, g.jsxs)("a", {
							href: l(e.symbol),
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
					/* @__PURE__ */ (0, g.jsxs)("details", { children: [/* @__PURE__ */ (0, g.jsxs)("summary", { children: [
						"场外基金 · ",
						n.funds.length,
						" 只，单列净值与日期"
					] }), n.funds.map((e) => /* @__PURE__ */ (0, g.jsxs)("p", { children: [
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
			/* @__PURE__ */ (0, g.jsx)(b, {
				hub: n,
				rows: e
			}),
			/* @__PURE__ */ (0, g.jsx)("section", {
				id: "deals",
				className: "ds-panel",
				children: /* @__PURE__ */ (0, g.jsxs)("details", {
					open: !!F,
					children: [
						/* @__PURE__ */ (0, g.jsxs)("summary", { children: [
							"已确认日期的成交记录 · ",
							V.length,
							" 条"
						] }),
						/* @__PURE__ */ (0, g.jsxs)("p", {
							className: "ds-note",
							children: [
								"A 股已确认至 ",
								C?.tradeAsOf || "待核",
								"，美股成交读取于北京时间 ",
								a(T?.chartTradeCheckedAt || ""),
								"。记录按交易所当地日期排列，部分账户未覆盖。后续涨跌仅比较原始成交价和后续收盘，未复权、未扣费用，不代表账户盈亏。"
							]
						}),
						F && !V.length && /* @__PURE__ */ (0, g.jsx)("p", { children: "已读取记录里未找到这只股票的成交。" }),
						V.map((e, t) => /* @__PURE__ */ (0, g.jsxs)("p", { children: [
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
							G(e)
						] }, t))
					]
				})
			}),
			/* @__PURE__ */ (0, g.jsxs)("details", {
				id: "system",
				open: location.hash === "#system",
				className: "ds-panel system-review",
				children: [
					/* @__PURE__ */ (0, g.jsx)("summary", { children: "数据检查、账户覆盖与备份状态" }),
					/* @__PURE__ */ (0, g.jsxs)("div", {
						className: "ds-title",
						children: [/* @__PURE__ */ (0, g.jsx)("h2", { children: "数据与任务状态" }), /* @__PURE__ */ (0, g.jsx)("small", { children: c })]
					}),
					/* @__PURE__ */ (0, g.jsxs)("div", {
						className: "ds-split",
						children: [/* @__PURE__ */ (0, g.jsxs)("div", { children: [
							/* @__PURE__ */ (0, g.jsxs)("p", { children: [
								"最近回读核对　",
								O.checked || "待核",
								" · ",
								O.coverage ?? "—",
								" 只"
							] }),
							/* @__PURE__ */ (0, g.jsxs)("p", { children: ["持仓与跟踪价　", !C || !X ? "暂不可比" : j.length || k.length !== X ? "版本或日期不同，待核" : "A 股 " + X + " 只一致"] }),
							/* @__PURE__ */ (0, g.jsxs)("p", { children: [
								"最近盘中核验　",
								a(n.lastQuote),
								" · 公告有记录 ",
								n.checked,
								" 只"
							] }),
							/* @__PURE__ */ (0, g.jsx)("small", { children: "按收盘上传的状态显示，盘中消息以 Codex 为准。" })
						] }), /* @__PURE__ */ (0, g.jsxs)("div", { children: [
							/* @__PURE__ */ (0, g.jsxs)("p", { children: [
								"私人备份　",
								O.backup || "待核",
								" · ",
								O.backupVerified ? "已验证恢复" : "恢复待核"
							] }),
							/* @__PURE__ */ (0, g.jsxs)("small", { children: [
								O.backupFiles,
								" 个文件 · ",
								O.backupId,
								" · 仅表示该版本"
							] }),
							/* @__PURE__ */ (0, g.jsx)("p", { children: O.mode }),
							/* @__PURE__ */ (0, g.jsx)("a", {
								href: O.backupLink,
								target: "_blank",
								rel: "noreferrer",
								children: "查看私人备份记录 ↗"
							})
						] })]
					})
				]
			})
		]
	})] });
}
export { x as Review };
