import { F as e, N as t, T as n, _ as r, b as i, f as a, n as o, s, t as c, u as l, v as u, w as d } from "./jsx-runtime-CgoqkWF3.js";
import { t as f } from "./createLucideIcon-COt9KUrW.js";
import { t as p } from "./lock-keyhole-DmSbg6rn.js";
import { n as m, r as h } from "./access-CSDUYRDP.js";
// node_modules/lucide-react/dist/esm/icons/bell.mjs
var g = {
	name: "bell",
	size: 24,
	node: [["path", {
		d: "M10.268 21a2 2 0 0 0 3.464 0",
		key: "vwvbt9"
	}], ["path", {
		d: "M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326",
		key: "11g9vi"
	}]]
};
g.node;
var _ = f(g), v = {
	name: "book-open",
	size: 24,
	node: [["path", {
		d: "M12 5v16",
		key: "1f6ucr"
	}], ["path", {
		d: "M20.001 19A2 2 0 0022 17V5a2 2 0 00-1.999-2L16 3.002A5 5 0 0012 5a5 5 0 00-4-2H4a2 2 0 00-2 2v12a2 2 0 001.999 2H8a5 5 0 014 2 5 5 0 014-2z",
		key: "1fyvmf"
	}]]
};
v.node;
var y = f(v), b = {
	name: "chart-column",
	size: 24,
	node: [
		["path", {
			d: "M3 3v16a2 2 0 0 0 2 2h16",
			key: "c24i48"
		}],
		["path", {
			d: "M18 17V9",
			key: "2bz60n"
		}],
		["path", {
			d: "M13 17V5",
			key: "1frdt8"
		}],
		["path", {
			d: "M8 17v-3",
			key: "17ska0"
		}]
	],
	aliases: ["bar-chart-3"]
};
b.node;
var x = f(b), S = {
	name: "chart-pie",
	size: 24,
	node: [["path", {
		d: "M21 12c.552 0 1.005-.449.95-.998a10 10 0 0 0-8.953-8.951c-.55-.055-.998.398-.998.95v8a1 1 0 0 0 1 1z",
		key: "pzmjnu"
	}], ["path", {
		d: "M21.21 15.89A10 10 0 1 1 8 2.83",
		key: "k2fpak"
	}]],
	aliases: ["pie-chart"]
};
S.node;
var C = f(S), w = {
	name: "house",
	size: 24,
	node: [["path", {
		d: "M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8",
		key: "5wwlr5"
	}], ["path", {
		d: "M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",
		key: "r6nss1"
	}]],
	aliases: ["home"]
};
w.node;
var T = f(w), E = {
	name: "wallet",
	size: 24,
	node: [["path", {
		d: "M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1",
		key: "18etb6"
	}], ["path", {
		d: "M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4",
		key: "xoc0q4"
	}]]
};
E.node;
var D = f(E), O = /* @__PURE__ */ e(t()), k = c(), A = location.pathname, j = /\/(h|us\/holdings)\/|mobile-holdings\.html/.test(A), M = A.includes("/us/"), N = !!document.querySelector("#industry-root") && location.hash === "#industry", P = !!document.querySelector("#industry-root") && !N, F = P ? "today" : j ? "hold" : N || M ? "sector" : o.get("view") || "watch", I = [
	[
		"today",
		"今日关注",
		"今日",
		i,
		T
	],
	[
		"sector",
		"市场行业",
		"行业",
		i + "#industry",
		x
	],
	[
		"hold",
		"我的持仓",
		"持仓",
		i + "h/",
		D
	],
	[
		"research",
		"2027 研究",
		"研究",
		r + "?view=research",
		y
	],
	[
		"watch",
		"机会跟踪",
		"跟踪",
		r,
		_
	],
	[
		"review",
		"投资复盘",
		"复盘",
		r + "?view=review",
		C
	]
], L = {
	watch: "机会跟踪",
	research: "2027 投资研究",
	review: "投资复盘",
	today: "今日关注"
};
L[F] && (document.title = L[F] + " · 投资观察"), document.querySelector("#industry-root") && window.addEventListener("hashchange", () => {
	N !== (location.hash === "#industry") && location.reload();
});
function R() {
	let [e, t] = O.useState(!!d());
	return O.useEffect(() => {
		let e = setInterval(() => t(!!d()), 800);
		return () => clearInterval(e);
	}, []), /* @__PURE__ */ (0, k.jsxs)(k.Fragment, { children: [/* @__PURE__ */ (0, k.jsx)("header", {
		className: "ds-bar",
		children: /* @__PURE__ */ (0, k.jsxs)("div", { children: [
			/* @__PURE__ */ (0, k.jsxs)("a", {
				className: "ds-logo",
				href: i,
				children: [/* @__PURE__ */ (0, k.jsx)(x, { size: 21 }), "投资观察"]
			}),
			/* @__PURE__ */ (0, k.jsx)("nav", {
				"aria-label": "网站导航",
				children: I.map(([e, t, n, r, i]) => /* @__PURE__ */ (0, k.jsxs)("a", {
					href: r,
					"aria-current": e === F ? "page" : void 0,
					children: [
						/* @__PURE__ */ (0, k.jsx)(i, { size: 16 }),
						/* @__PURE__ */ (0, k.jsx)("span", { children: t }),
						/* @__PURE__ */ (0, k.jsx)("small", { children: n })
					]
				}, e))
			}),
			e ? /* @__PURE__ */ (0, k.jsxs)("button", {
				onClick: m,
				className: "ds-lock",
				title: "清除本机保存的解锁凭据",
				children: [/* @__PURE__ */ (0, k.jsx)(p, { size: 14 }), "锁定"]
			}) : /* @__PURE__ */ (0, k.jsxs)("a", {
				className: "ds-lock",
				href: j ? location.pathname : h(),
				children: [/* @__PURE__ */ (0, k.jsx)(p, { size: 14 }), "解锁"]
			})
		] })
	}), (F === "sector" || j) && /* @__PURE__ */ (0, k.jsxs)("nav", {
		className: "ds-sub",
		children: [
			/* @__PURE__ */ (0, k.jsxs)("a", {
				"aria-current": M ? void 0 : "page",
				href: i + (j ? "h/" : "#industry"),
				children: ["A 股", j ? "持仓" : "行业"]
			}),
			/* @__PURE__ */ (0, k.jsxs)("a", {
				"aria-current": M ? "page" : void 0,
				href: i + "us/" + (j ? "holdings/" : ""),
				children: ["美股", j ? "持仓" : "行业"]
			}),
			j && /* @__PURE__ */ (0, k.jsx)("a", {
				href: r + "?view=review",
				children: "资产与复盘 ↗"
			})
		]
	})] });
}
function z() {
	let e = n(), t = JSON.parse(document.querySelector("#holdings-map-data")?.textContent || "{}"), i = t.updateStatus, o = e.rows.filter((e) => e.plan && !e.symbol.endsWith("HK")).sort((e, t) => e.plan.order - t.plan.order), c = o.some((e) => e.tradeDate !== t.snapshotDate || ![...t.stocks, ...t.etfs].some((t) => t.symbol === e.symbol && t.price === e.close));
	return /* @__PURE__ */ (0, k.jsxs)("section", {
		className: "ds-panel ds-held",
		children: [
			/* @__PURE__ */ (0, k.jsxs)("div", {
				className: "ds-title",
				children: [/* @__PURE__ */ (0, k.jsx)("h2", { children: "持仓复核" }), /* @__PURE__ */ (0, k.jsx)("a", {
					href: r + "?scope=held",
					children: "减仓、回补与做 T ↗"
				})]
			}),
			/* @__PURE__ */ (0, k.jsxs)("p", {
				className: c || i?.state !== "success" ? "ds-alert" : "ds-note",
				children: [
					"行情 ",
					t.snapshotDate,
					"　持仓确认 ",
					t.holdingsConfirmedAt,
					"　研究 ",
					t.researchDate,
					"。",
					c ? "跟踪页与持仓页日期或价格不同，先核对再操作。" : i?.reason,
					!o.length && !e.busy ? "跟踪计划未加载。" : ""
				]
			}),
			/* @__PURE__ */ (0, k.jsx)("div", {
				className: "ds-themes",
				children: o.map((e) => /* @__PURE__ */ (0, k.jsxs)("a", {
					href: a(e.symbol),
					children: [
						/* @__PURE__ */ (0, k.jsxs)("b", { children: [e.name, " ↗"] }),
						/* @__PURE__ */ (0, k.jsxs)("small", { children: [
							e.symbol,
							" · ",
							e.tradeDate.slice(5)
						] }),
						/* @__PURE__ */ (0, k.jsx)("span", { children: l(e) ? e.plan?.priority : u(e) }),
						l(e) && /* @__PURE__ */ (0, k.jsxs)("small", { children: [
							"减仓 ",
							s(e, "reduce"),
							" · 回补 ",
							s(e, "cover")
						] })
					]
				}, e.symbol))
			})
		]
	});
}
export { R as n, P as r, z as t };
