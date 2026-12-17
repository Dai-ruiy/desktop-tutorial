import { V as e, _ as t, h as n, it as r, n as i, nt as a, p as o, r as s, s as c, w as l } from "./preferences-CKseWsWD.js";
import { t as u } from "./refresh-cw-CgjDyxye.js";
import { t as d } from "./nav-ob_YQZgo.js";
// src/review.tsx
var f = /* @__PURE__ */ r(a()), p = i(), m = (e) => e.reduce((e, t) => e + t.value, 0), h = (e) => e.toLocaleString("zh-CN", { maximumFractionDigits: 2 });
function g({ rows: e, title: t, unit: n }) {
	let r = e.filter((e) => Number.isFinite(e.value) && e.value !== 0), i = m(r), a = [...new Set(r.map((e) => e.group))];
	return /* @__PURE__ */ (0, p.jsxs)("section", {
		className: "ds-panel review-assets",
		children: [
			/* @__PURE__ */ (0, p.jsxs)("div", {
				className: "ds-title",
				children: [/* @__PURE__ */ (0, p.jsx)("h2", { children: t }), /* @__PURE__ */ (0, p.jsx)("b", { children: r.length ? h(i) + " " + n : "待核" })]
			}),
			/* @__PURE__ */ (0, p.jsx)("p", {
				className: "ds-note",
				children: "仅列可估算的证券。占比以本表为基数，浮盈亏按已知成本和快照价估算，不含已实现收益、汇兑和分红。"
			}),
			/* @__PURE__ */ (0, p.jsx)("div", {
				className: "ds-facts",
				children: a.map((e) => /* @__PURE__ */ (0, p.jsxs)("span", { children: [
					e,
					" ",
					i > 0 ? (m(r.filter((t) => t.group === e)) / i * 100).toFixed(1) + "%" : "待核"
				] }, e))
			}),
			/* @__PURE__ */ (0, p.jsx)("div", {
				className: "ds-over",
				children: /* @__PURE__ */ (0, p.jsxs)("table", {
					"aria-label": t,
					children: [/* @__PURE__ */ (0, p.jsx)("thead", { children: /* @__PURE__ */ (0, p.jsxs)("tr", { children: [
						/* @__PURE__ */ (0, p.jsx)("th", {
							scope: "col",
							children: "按持仓浮盈亏排序"
						}),
						/* @__PURE__ */ (0, p.jsxs)("th", {
							scope: "col",
							children: ["市值", /* @__PURE__ */ (0, p.jsx)("small", {
								className: "compact-share",
								children: "占比"
							})]
						}),
						/* @__PURE__ */ (0, p.jsx)("th", {
							scope: "col",
							children: "占比"
						}),
						/* @__PURE__ */ (0, p.jsx)("th", {
							scope: "col",
							children: "浮盈亏"
						})
					] }) }), /* @__PURE__ */ (0, p.jsx)("tbody", { children: r.sort((e, t) => (t.pnl ?? -Infinity) - (e.pnl ?? -Infinity)).map((e, t) => {
						let n = i > 0 ? (100 * e.value / i).toFixed(1) + "%" : "—";
						return /* @__PURE__ */ (0, p.jsxs)("tr", { children: [
							/* @__PURE__ */ (0, p.jsxs)("td", { children: [/* @__PURE__ */ (0, p.jsx)("b", { children: e.name }), /* @__PURE__ */ (0, p.jsxs)("small", { children: [
								e.symbol,
								" · ",
								e.source,
								r.filter((t) => t.symbol === e.symbol).length > 1 ? " · 多账户重复" : ""
							] })] }),
							/* @__PURE__ */ (0, p.jsxs)("td", { children: [h(e.value), /* @__PURE__ */ (0, p.jsx)("small", {
								className: "compact-share",
								children: n
							})] }),
							/* @__PURE__ */ (0, p.jsx)("td", { children: n }),
							/* @__PURE__ */ (0, p.jsx)("td", { children: e.pnl == null ? "待核" : h(e.pnl) })
						] }, t);
					}) })]
				})
			})
		]
	});
}
function _({ hub: e, rows: n }) {
	let [r, i] = f.useState(""), [a, s] = f.useState(""), c = n.filter((e) => e.plan), l = e.stocks;
	return /* @__PURE__ */ (0, p.jsxs)("section", {
		className: "ds-panel",
		children: [/* @__PURE__ */ (0, p.jsx)("h2", { children: "持仓和候选股对比" }), /* @__PURE__ */ (0, p.jsxs)("div", {
			className: "ds-split",
			children: [/* @__PURE__ */ (0, p.jsxs)("div", { children: [/* @__PURE__ */ (0, p.jsxs)("select", {
				"aria-label": "选择持仓",
				value: r,
				onChange: (e) => i(e.target.value),
				children: [/* @__PURE__ */ (0, p.jsx)("option", {
					value: "",
					children: "选择持仓"
				}), c.map((e) => /* @__PURE__ */ (0, p.jsxs)("option", {
					value: e.symbol,
					children: [
						e.name,
						" · ",
						e.symbol
					]
				}, e.symbol))]
			}), c.filter((e) => e.symbol === r).map((e) => /* @__PURE__ */ (0, p.jsxs)("div", { children: [
				/* @__PURE__ */ (0, p.jsxs)("p", { children: [
					e.industry,
					" · ",
					e.tradeDate,
					" 收盘 ",
					e.close,
					" ",
					e.currency
				] }),
				/* @__PURE__ */ (0, p.jsx)("p", { children: e.plan?.business }),
				/* @__PURE__ */ (0, p.jsx)("p", { children: e.plan?.cancel }),
				/* @__PURE__ */ (0, p.jsx)("a", {
					href: o(r),
					children: "复核持仓计划 ↗"
				})
			] }, r))] }), /* @__PURE__ */ (0, p.jsxs)("div", { children: [/* @__PURE__ */ (0, p.jsxs)("select", {
				"aria-label": "选择候选",
				value: a,
				onChange: (e) => s(e.target.value),
				children: [/* @__PURE__ */ (0, p.jsx)("option", {
					value: "",
					children: "选择候选股"
				}), l.map((e) => /* @__PURE__ */ (0, p.jsxs)("option", {
					value: e.symbol,
					children: [
						e.industry,
						" · ",
						e.name,
						" · ",
						e.symbol
					]
				}, e.symbol))]
			}), l.filter((e) => e.symbol === a).map((e) => /* @__PURE__ */ (0, p.jsxs)("div", { children: [
				/* @__PURE__ */ (0, p.jsxs)("p", { children: [
					e.permission,
					" · ",
					e.date,
					" · PE ",
					e.pe || "—",
					" · PB ",
					e.pb || "—"
				] }),
				/* @__PURE__ */ (0, p.jsx)("p", { children: e.thesis }),
				/* @__PURE__ */ (0, p.jsx)("p", { children: e.next }),
				/* @__PURE__ */ (0, p.jsx)("a", {
					href: t + "?view=research&q=" + a,
					children: "复核估值与订单 ↗"
				})
			] }, a))] })]
		})]
	});
}
function v({ rows: r, hub: i, version: a, message: m }) {
	f.useEffect(() => {
		i && location.hash === "#system" && document.getElementById("system")?.scrollIntoView();
	}, [i]);
	let [v, y] = f.useState(""), [b, x] = f.useState(), [S, C] = f.useState();
	f.useEffect(() => {
		let t = e();
		if (!t || !a) return;
		let n = !0, r = async (e) => {
			let t = await fetch(l + e, { cache: "no-store" });
			if (!t.ok) throw Error();
			return t.text();
		};
		return r("h/").then((e) => c(e.match(/id="mobile-ciphertext"[^>]*>([^<]+)/)?.[1] || "", t)).then((e) => {
			n && x(e);
		}).catch(() => {
			n && x(null);
		}), r("us/portfolio.enc").then((e) => c(e, t)).then((e) => {
			n && C(e);
		}).catch(() => {
			n && C(null);
		}), () => {
			n = !1;
		};
	}, [a]);
	let w = /* @__PURE__ */ (0, p.jsxs)("div", {
		className: "ds-head",
		children: [/* @__PURE__ */ (0, p.jsx)("div", { children: /* @__PURE__ */ (0, p.jsx)("h1", { children: "投资复盘" }) }), /* @__PURE__ */ (0, p.jsx)("div", {
			className: "desk-tools",
			children: /* @__PURE__ */ (0, p.jsx)(d, {})
		})]
	});
	if (!e()) return null;
	if (!i) return /* @__PURE__ */ (0, p.jsxs)(p.Fragment, { children: [w, /* @__PURE__ */ (0, p.jsxs)("section", {
		className: "ds-panel unlock review-access",
		children: [
			/* @__PURE__ */ (0, p.jsx)(u, {
				size: 18,
				"aria-hidden": "true"
			}),
			/* @__PURE__ */ (0, p.jsx)("strong", { children: "核对复盘资料" }),
			/* @__PURE__ */ (0, p.jsx)("p", {
				role: "status",
				children: m
			}),
			/* @__PURE__ */ (0, p.jsx)("button", {
				className: "retry ds-primary",
				onClick: () => location.reload(),
				children: "重新检查"
			})
		]
	})] });
	let T = i.status, E = b ? [...b.stocks, ...b.etfs] : [], D = r.filter((e) => e.plan), O = D.filter((e) => !e.symbol.endsWith("HK") && (!b || b.snapshotDate !== e.tradeDate || !E.some((t) => t.symbol === e.symbol && t.price === e.close))), k = E.filter((e) => Number.isFinite(e.shares)).map((e) => ({
		symbol: e.symbol,
		name: e.name,
		group: D.find((t) => t.symbol === e.symbol)?.industry || "未分类",
		value: e.shares * e.price,
		pnl: Number.isFinite(e.cost) ? (e.price - e.cost) * e.shares : null,
		source: "普通账户"
	})), A = [];
	if (S) {
		let e = (e, t, n, r) => {
			let i = e.replace(".US", ""), a = Number(S.quotes.find((e) => e.symbol.replace(".US", "") === i)?.last_done);
			Number.isFinite(t) && a && A.push({
				symbol: i,
				name: S.display?.[i] || i,
				source: r,
				group: S.fundSymbols?.includes(i) ? "ETF" : "股票等",
				value: t * a,
				pnl: n != null && Number(n) > 0 ? (a - Number(n)) * t : null
			});
		};
		for (let t of S.ibkr.positions) t.currency === "USD" && t.asset_class === "STK" && e(t.contract_description, Number(t.position), t.average_price, "盈透");
		for (let t of S.longbridge.list.flatMap((e) => e.stock_info)) t.market === "US" && e(t.symbol, Number(t.quantity), t.cost_price, "长桥");
	}
	let j = S?.ibkrBalances?.balances?.find((e) => e.currency === "USD")?.cash_balance, M = s.get("stock"), N = M ? r.find((e) => e.symbol === M) : null, P = (e) => !M || e === M, F = i.timeline.filter((e) => P(e.symbol)).map((e) => ({
		...e,
		name: r.find((t) => t.symbol === e.symbol)?.name
	})), I = i.stocks.filter((e) => P(e.symbol) && e.news && e.newsURL && r.some((t) => t.symbol === e.symbol)).map((e) => ({
		symbol: e.symbol,
		name: e.name,
		time: e.date,
		kind: "公告复核快照",
		note: e.news,
		url: e.newsURL
	})), L = [...F, ...I].sort((e, t) => t.time.localeCompare(e.time)), R = [...b?.trades || [], ...S?.chartTrades || []].filter((e) => P(e.symbol)).sort((e, t) => String(t.date).localeCompare(String(e.date))), z = s.get("event"), B = [...i.events || []].filter((e) => P(e.symbol)).sort((e, t) => Number(t.id === z) - Number(e.id === z)), V = B.slice(0, 4).find((e) => e.id === v)?.id || B[0]?.id;
	function H(e) {
		let t = String(e.symbol).replace(/\.US$/, ""), n = E.find((t) => t.symbol === e.symbol), r = S?.quotes?.find((e) => e.symbol.replace(/\.US$/, "") === t), i = n ? b?.snapshotDate : S?.asOf, a = Number(n?.price ?? r?.last_done);
		if (!e.date || !i || i <= e.date || !(Number(e.price) > 0) || !Number.isFinite(a) || !(a > 0)) return /* @__PURE__ */ (0, p.jsx)("small", {
			className: "trade-move",
			children: "暂无可比的后续收盘"
		});
		if (!n && (!Number.isFinite(Date.parse(r?.timestamp)) || new Intl.DateTimeFormat("sv-SE", {
			timeZone: "America/New_York",
			year: "numeric",
			month: "2-digit",
			day: "2-digit"
		}).format(new Date(r.timestamp)) !== i)) return /* @__PURE__ */ (0, p.jsx)("small", {
			className: "trade-move",
			children: "行情日期待核"
		});
		let o = 100 * (a / Number(e.price) - 1);
		return /* @__PURE__ */ (0, p.jsxs)("small", {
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
	let U = F.filter((e) => e.kind === "已核实送达"), W = new Set([...L, ...B].map((e) => e.symbol)), G = new Set(B.map((e) => e.symbol + "|" + e.id)), K = L.filter((e) => !("event_id" in e) || !G.has(e.symbol + "|" + e.event_id)), q = D.filter((e) => !e.symbol.endsWith(".HK")).length, J = (e, t) => /* @__PURE__ */ (0, p.jsxs)("div", { children: [
		/* @__PURE__ */ (0, p.jsxs)("small", { children: [
			n(e.time),
			" · ",
			e.kind
		] }),
		/* @__PURE__ */ (0, p.jsx)("p", { children: e.note }),
		"url" in e && /* @__PURE__ */ (0, p.jsx)("a", {
			href: String(e.url),
			rel: "noreferrer",
			target: "_blank",
			children: "原公告 ↗"
		})
	] }, t);
	return /* @__PURE__ */ (0, p.jsxs)(p.Fragment, { children: [w, /* @__PURE__ */ (0, p.jsxs)("div", {
		className: "is-personal review-content",
		children: [
			/* @__PURE__ */ (0, p.jsxs)("section", {
				className: "ds-panel",
				children: [
					/* @__PURE__ */ (0, p.jsxs)("div", {
						className: "ds-title",
						children: [/* @__PURE__ */ (0, p.jsx)("h2", { children: "最近变化与待核事项" }), /* @__PURE__ */ (0, p.jsx)("a", {
							href: t,
							children: "查看跟踪 ↗"
						})]
					}),
					M && /* @__PURE__ */ (0, p.jsxs)("div", {
						className: "review-focus",
						children: [
							/* @__PURE__ */ (0, p.jsx)("b", { children: N ? N.name + " · " + N.symbol : "该证券不在跟踪池" }),
							"　",
							/* @__PURE__ */ (0, p.jsx)("a", {
								href: t + "?view=review",
								children: "全部复盘"
							}),
							/* @__PURE__ */ (0, p.jsx)("p", { children: "仅显示该股事件、提醒与成交。下方资产概览仍为全账户范围。" }),
							!B.length && /* @__PURE__ */ (0, p.jsxs)("p", { children: ["该股票没有已关联的编号事件。", F.length ? "请查看下方提醒与复核记录。" : "未查到已核实的提醒。"] }),
							/* @__PURE__ */ (0, p.jsx)("a", {
								href: "#deals",
								children: "查看该股成交 ↓"
							})
						]
					}),
					/* @__PURE__ */ (0, p.jsxs)("div", {
						className: "review-totals",
						children: [
							/* @__PURE__ */ (0, p.jsxs)("span", { children: [/* @__PURE__ */ (0, p.jsx)("b", { children: B.length }), " 条有编号事件"] }),
							/* @__PURE__ */ (0, p.jsxs)("span", { children: [/* @__PURE__ */ (0, p.jsx)("b", { children: W.size }), " 只证券有记录"] }),
							/* @__PURE__ */ (0, p.jsxs)("span", { children: [/* @__PURE__ */ (0, p.jsx)("b", { children: U.length }), " 条提醒有送达凭证"] })
						]
					}),
					/* @__PURE__ */ (0, p.jsxs)("small", { children: [z && B[0]?.id === z ? "已打开所选事件，其余按最近记录排序。" : "按最近记录时间排列。", "只按同一证券和事件编号关联，缺少凭证时不推断已成交。"] }),
					!!B.length && /* @__PURE__ */ (0, p.jsxs)("div", {
						className: "event-desk",
						children: [/* @__PURE__ */ (0, p.jsx)("div", {
							className: "event-index",
							role: "group",
							"aria-label": "近期事件",
							children: B.slice(0, 4).map((e) => /* @__PURE__ */ (0, p.jsxs)("button", {
								type: "button",
								"aria-pressed": V === e.id,
								onClick: () => {
									y(e.id);
									let t = new URL(location.href);
									t.searchParams.set("event", e.id), history.replaceState(history.state, "", t), requestAnimationFrame(() => {
										let e = document.querySelector(".event-desk .event-group");
										e && (e.open = !0), innerWidth <= 800 && e?.scrollIntoView({ block: "start" });
									});
								},
								children: [/* @__PURE__ */ (0, p.jsxs)("span", { children: [/* @__PURE__ */ (0, p.jsx)("b", { children: e.title }), /* @__PURE__ */ (0, p.jsxs)("small", { children: [
									e.time,
									" · ",
									e.symbol
								] })] }), /* @__PURE__ */ (0, p.jsx)("span", {
									className: "ds-tag " + (e.closed ? "quiet" : "amber"),
									children: e.closed ? "已结束" : "待跟进"
								})]
							}, e.id))
						}), B.filter((e) => e.id === V).map((e) => {
							let t = F.filter((t) => t.event_id === e.id && t.symbol === e.symbol), n = R.filter((t) => t.symbol === e.symbol && t.event_id === e.id), a = r.find((t) => t.symbol === e.symbol)?.name || i.stocks.find((t) => t.symbol === e.symbol)?.name;
							return /* @__PURE__ */ (0, p.jsxs)("details", {
								className: "event-group",
								open: !0,
								children: [/* @__PURE__ */ (0, p.jsx)("summary", { children: /* @__PURE__ */ (0, p.jsxs)("div", { children: [/* @__PURE__ */ (0, p.jsxs)("small", { children: [
									e.time,
									" · ",
									a,
									"（",
									e.symbol,
									"） · ",
									e.closed ? "已结束" : "待跟进"
								] }), /* @__PURE__ */ (0, p.jsx)("b", { children: e.title })] }) }), /* @__PURE__ */ (0, p.jsxs)("div", {
									className: "event-list",
									children: [
										/* @__PURE__ */ (0, p.jsxs)("div", {
											className: "milestone",
											children: [/* @__PURE__ */ (0, p.jsx)("b", { children: "原判断" }), /* @__PURE__ */ (0, p.jsx)("p", { children: e.origin || "待核" })]
										}),
										/* @__PURE__ */ (0, p.jsxs)("div", {
											className: "milestone",
											children: [/* @__PURE__ */ (0, p.jsx)("b", { children: "本次变化" }), /* @__PURE__ */ (0, p.jsx)("p", { children: e.result || "暂无新结论" })]
										}),
										e.verify && /* @__PURE__ */ (0, p.jsxs)("div", {
											className: "milestone",
											children: [/* @__PURE__ */ (0, p.jsx)("b", { children: "下一步核实" }), /* @__PURE__ */ (0, p.jsx)("p", { children: e.verify })]
										}),
										/* @__PURE__ */ (0, p.jsxs)("div", {
											className: "milestone",
											children: [
												/* @__PURE__ */ (0, p.jsx)("b", { children: "提醒与成交" }),
												t.map(J),
												!t.some((e) => e.kind === "已核实送达") && /* @__PURE__ */ (0, p.jsx)("small", { children: "送达未确认" }),
												n.length ? n.map((e, t) => /* @__PURE__ */ (0, p.jsxs)("p", { children: [
													e.date,
													" · ",
													e.side === "BUY" ? "买入" : "卖出",
													" ",
													e.quantity,
													" × ",
													e.price,
													H(e)
												] }, t)) : /* @__PURE__ */ (0, p.jsx)("small", { children: "关联成交未确认" })
											]
										}),
										/* @__PURE__ */ (0, p.jsxs)("small", { children: [
											e.id,
											" · 第 ",
											e.revision,
											" 版"
										] }),
										/* @__PURE__ */ (0, p.jsx)("a", {
											href: o(e.symbol),
											children: "当前跟踪 ↗"
										})
									]
								})]
							}, e.id);
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, p.jsxs)("section", {
				className: "ds-panel",
				children: [/* @__PURE__ */ (0, p.jsxs)("details", { children: [/* @__PURE__ */ (0, p.jsx)("summary", { children: "全部事件与公告 · 选股票查看" }), Array.from(W).map((e) => /* @__PURE__ */ (0, p.jsxs)("details", {
					className: "event-group",
					children: [
						/* @__PURE__ */ (0, p.jsxs)("summary", { children: [
							r.find((t) => t.symbol === e)?.name,
							"（",
							e,
							"）"
						] }),
						B.filter((t) => t.symbol === e).map((t) => /* @__PURE__ */ (0, p.jsxs)("div", {
							className: "event-list",
							children: [
								/* @__PURE__ */ (0, p.jsxs)("small", { children: [
									t.time,
									" · ",
									t.id,
									" · 第 ",
									t.revision,
									" 版"
								] }),
								/* @__PURE__ */ (0, p.jsx)("b", { children: t.title }),
								/* @__PURE__ */ (0, p.jsxs)("p", { children: ["原判断　", t.origin || "待核"] }),
								/* @__PURE__ */ (0, p.jsxs)("p", { children: ["最新记录　", t.result || "待核"] }),
								t.verify && /* @__PURE__ */ (0, p.jsx)("p", { children: t.verify }),
								F.filter((n) => n.event_id === t.id && n.symbol === e).map(J),
								/* @__PURE__ */ (0, p.jsxs)("small", { children: [
									F.some((n) => n.event_id === t.id && n.symbol === e && n.kind === "已核实送达") ? "有送达凭证" : "送达未确认",
									" · ",
									R.some((n) => n.event_id === t.id && n.symbol === e) ? "已关联成交" : "关联成交未确认"
								] })
							]
						}, t.id)),
						K.some((t) => t.symbol === e) && /* @__PURE__ */ (0, p.jsxs)("div", {
							className: "event-list",
							children: [/* @__PURE__ */ (0, p.jsx)("b", { children: "独立记录 · 未关联事件" }), K.filter((t) => t.symbol === e).map(J)]
						}),
						/* @__PURE__ */ (0, p.jsx)("a", {
							href: o(e),
							children: "当前跟踪 ↗"
						})
					]
				}, e))] }), /* @__PURE__ */ (0, p.jsxs)("details", { children: [
					/* @__PURE__ */ (0, p.jsxs)("summary", { children: [
						"已送达提醒与区间复核 · ",
						F.length,
						" 条"
					] }),
					!F.length && /* @__PURE__ */ (0, p.jsx)("p", { children: "暂无已核实记录。" }),
					F.map((e, t) => /* @__PURE__ */ (0, p.jsxs)("div", { children: [/* @__PURE__ */ (0, p.jsxs)("b", { children: [
						e.name,
						"（",
						e.symbol,
						"）"
					] }), J(e, t)] }, t))
				] })]
			}),
			/* @__PURE__ */ (0, p.jsxs)("div", {
				className: "ds-flash review-coverage",
				children: [
					/* @__PURE__ */ (0, p.jsx)("b", { children: "分市场查看，不合计为总资产。其他账户、现金和基金份额未完整确认。" }),
					/* @__PURE__ */ (0, p.jsxs)("span", { children: [
						"A 股持仓确认 ",
						b?.holdingsConfirmedAt || "待核",
						" · 行情 ",
						b?.snapshotDate || "待核"
					] }),
					/* @__PURE__ */ (0, p.jsxs)("span", { children: [
						"美股收盘 ",
						S?.asOf || "待核",
						"，盈透美元现金（",
						n(S?.cashAsOf?.IBKR || ""),
						" 读取）",
						j == null ? "待核" : h(Number(j)),
						"。"
					] })
				]
			}),
			/* @__PURE__ */ (0, p.jsx)(g, {
				rows: k,
				title: "A 股与场内 ETF",
				unit: "元"
			}),
			/* @__PURE__ */ (0, p.jsx)(g, {
				rows: A,
				title: "美股 · 盈透与长桥已覆盖部分",
				unit: "美元"
			}),
			/* @__PURE__ */ (0, p.jsxs)("section", {
				className: "ds-panel",
				children: [
					/* @__PURE__ */ (0, p.jsx)("h2", { children: "港股与场外基金" }),
					D.filter((e) => e.symbol.endsWith(".HK")).map((e) => /* @__PURE__ */ (0, p.jsxs)("p", { children: [
						/* @__PURE__ */ (0, p.jsxs)("a", {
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
					/* @__PURE__ */ (0, p.jsxs)("details", { children: [/* @__PURE__ */ (0, p.jsxs)("summary", { children: [
						"场外基金 · ",
						i.funds.length,
						" 只，单列净值与日期"
					] }), i.funds.map((e) => /* @__PURE__ */ (0, p.jsxs)("p", { children: [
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
			/* @__PURE__ */ (0, p.jsx)(_, {
				hub: i,
				rows: r
			}),
			/* @__PURE__ */ (0, p.jsx)("section", {
				id: "deals",
				className: "ds-panel",
				children: /* @__PURE__ */ (0, p.jsxs)("details", {
					open: !!M,
					children: [
						/* @__PURE__ */ (0, p.jsxs)("summary", { children: [
							"已确认日期的成交记录 · ",
							R.length,
							" 条"
						] }),
						/* @__PURE__ */ (0, p.jsxs)("p", {
							className: "ds-note",
							children: [
								"A 股已确认至 ",
								b?.tradeAsOf || "待核",
								"，美股成交读取于北京时间 ",
								n(S?.chartTradeCheckedAt || ""),
								"。记录按交易所当地日期排列，部分账户未覆盖。后续涨跌仅比较原始成交价和后续收盘，未复权、未扣费用，不代表账户盈亏。"
							]
						}),
						M && !R.length && /* @__PURE__ */ (0, p.jsx)("p", { children: "已读取记录里未找到这只股票的成交。" }),
						R.map((e, t) => /* @__PURE__ */ (0, p.jsxs)("p", { children: [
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
							H(e)
						] }, t))
					]
				})
			}),
			/* @__PURE__ */ (0, p.jsxs)("details", {
				id: "system",
				open: location.hash === "#system",
				className: "ds-panel system-review",
				children: [
					/* @__PURE__ */ (0, p.jsx)("summary", { children: "数据检查、账户覆盖与备份状态" }),
					/* @__PURE__ */ (0, p.jsxs)("div", {
						className: "ds-title",
						children: [/* @__PURE__ */ (0, p.jsx)("h2", { children: "数据与任务状态" }), /* @__PURE__ */ (0, p.jsx)("small", { children: a })]
					}),
					/* @__PURE__ */ (0, p.jsxs)("div", {
						className: "ds-split",
						children: [/* @__PURE__ */ (0, p.jsxs)("div", { children: [
							/* @__PURE__ */ (0, p.jsxs)("p", { children: [
								"最近回读核对　",
								T.checked || "待核",
								" · ",
								T.coverage ?? "—",
								" 只"
							] }),
							/* @__PURE__ */ (0, p.jsxs)("p", { children: ["持仓与跟踪价　", !b || !q ? "暂不可比" : O.length || E.length !== q ? "版本或日期不同，待核" : "A 股 " + q + " 只一致"] }),
							/* @__PURE__ */ (0, p.jsxs)("p", { children: [
								"最近盘中核验　",
								n(i.lastQuote),
								" · 公告有记录 ",
								i.checked,
								" 只"
							] }),
							/* @__PURE__ */ (0, p.jsx)("small", { children: "按收盘上传的状态显示，盘中消息以 Codex 为准。" })
						] }), /* @__PURE__ */ (0, p.jsxs)("div", { children: [
							/* @__PURE__ */ (0, p.jsxs)("p", { children: [
								"私人备份　",
								T.backup || "待核",
								" · ",
								T.backupVerified ? "已验证恢复" : "恢复待核"
							] }),
							/* @__PURE__ */ (0, p.jsxs)("small", { children: [
								T.backupFiles,
								" 个文件 · ",
								T.backupId,
								" · 仅表示该版本"
							] }),
							/* @__PURE__ */ (0, p.jsx)("p", { children: T.mode }),
							/* @__PURE__ */ (0, p.jsx)("a", {
								href: T.backupLink,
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
export { v as Review };
