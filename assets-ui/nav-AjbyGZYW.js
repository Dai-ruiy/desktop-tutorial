import { n as e } from "./rolldown-runtime-CYdcPHCu.js";
import { A as t, B as n, C as r, E as i, S as a, b as o, c as s, d as c, i as l, k as u, n as d, p as f, r as p, t as m, v as h } from "./createLucideIcon-B4jUWaEF.js";
import { n as g } from "./client-CmCJBMeZ.js";
import { a as _, r as v, t as y } from "./smartphone-DJrH30cG.js";
import { n as b, t as x } from "./chevron-down-oeIK-TOu.js";
// src/finder.tsx
var S = /* @__PURE__ */ e(n()), C = d();
function ee() {
	let [e, t] = S.useState(!1);
	return S.useEffect(() => {
		let e = (e) => {
			e.defaultPrevented || document.querySelector("dialog[open]") || (e.key === "/" && !e.target?.closest("input,select,textarea,[contenteditable]") || (e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") && (e.preventDefault(), t(!0));
		};
		return document.addEventListener("keydown", e), () => document.removeEventListener("keydown", e);
	}, []), /* @__PURE__ */ (0, C.jsxs)(C.Fragment, { children: [/* @__PURE__ */ (0, C.jsxs)("button", {
		className: "toolbar-icon find-trigger",
		title: "搜索股票  ⌘ K",
		"aria-label": "全站搜索",
		onClick: () => t(!0),
		children: [
			/* @__PURE__ */ (0, C.jsxs)("svg", {
				viewBox: "0 0 24 24",
				fill: "none",
				stroke: "currentColor",
				strokeLinecap: "round",
				children: [/* @__PURE__ */ (0, C.jsx)("circle", {
					cx: "10",
					cy: "10",
					r: "7"
				}), /* @__PURE__ */ (0, C.jsx)("path", { d: "m16 16 5 5" })]
			}),
			/* @__PURE__ */ (0, C.jsx)("span", { children: "搜索股票" }),
			/* @__PURE__ */ (0, C.jsx)("kbd", { children: "⌘ K" })
		]
	}), e && /* @__PURE__ */ (0, C.jsx)(te, { close: () => t(!1) })] });
}
function te({ close: e }) {
	let n = S.useRef(null), i = S.useRef(null), [o, c] = S.useState(""), [l, d] = S.useState(!1), [p, m] = S.useState(), [h, g] = S.useState(!1), _ = t(!0);
	S.useEffect(() => {
		n.current?.showModal(), i.current?.focus(), u() && !_.hub && _.refresh();
	}, []), S.useEffect(() => {
		let e = u();
		if (!l || !e || p) return;
		let t = new AbortController();
		return g(!1), fetch(r + "us/portfolio.enc", {
			cache: "no-store",
			signal: t.signal
		}).then((e) => {
			if (!e.ok) throw Error();
			return e.text();
		}).then((t) => s(t, e)).then((n) => {
			if (t.signal.aborted || u() !== e) return;
			let i = /* @__PURE__ */ new Map(), a = (e, t) => {
				if (!e) return;
				let r = e.replace(/\.US$/, "");
				i.set(r, n.display?.[r] || t || r);
			};
			for (let e of n.ibkr.positions) e.currency === "USD" && a(e.contract_description);
			for (let e of n.longbridge.list.flatMap((e) => e.stock_info)) e.market === "US" && a(e.symbol, e.symbol_name);
			for (let e of n.extraHoldings || []) a(e.symbol);
			m([...i].map(([e, t]) => ({
				symbol: e,
				name: t,
				note: "美股持仓报告",
				href: r + "us/holdings/?stock=" + encodeURIComponent(e) + (n.fundSymbols?.includes(e) ? "#funds" : "#stock-detail")
			})));
		}).catch(() => {
			t.signal.aborted || g(!0);
		}), () => t.abort();
	}, [l, p]);
	let v = /* @__PURE__ */ new Map();
	if (l) for (let e of p || []) v.set(e.symbol, e);
	else {
		for (let e of _.hub?.stocks || []) v.set(e.symbol, {
			...e,
			note: e.industry + " · " + e.permission,
			href: a(e.symbol)
		});
		for (let e of _.rows) v.set(e.symbol, {
			symbol: e.symbol,
			name: e.name,
			href: f(e.symbol),
			note: e.industry + (e.plan ? " · 持仓" : " · 跟踪"),
			research: v.has(e.symbol)
		});
	}
	let y = o.trim().toUpperCase(), b = [...v.values()].filter((e) => (e.name + " " + e.symbol + " " + e.note).toUpperCase().includes(y));
	return /* @__PURE__ */ (0, C.jsx)("dialog", {
		ref: n,
		className: "finder",
		"aria-label": "查找股票",
		onClose: e,
		onClick: (e) => {
			e.target === n.current && n.current.close();
		},
		children: /* @__PURE__ */ (0, C.jsxs)("div", { children: [
			/* @__PURE__ */ (0, C.jsxs)("div", {
				className: "find-bar",
				children: [/* @__PURE__ */ (0, C.jsx)("input", {
					autoComplete: "off",
					ref: i,
					placeholder: "搜索名称、代码或行业",
					"aria-label": "名称、代码或行业",
					value: o,
					onChange: (e) => c(e.target.value),
					onKeyDown: (e) => {
						e.key === "Enter" && !e.nativeEvent.isComposing && b.length && location.assign(b[0].href);
					}
				}), /* @__PURE__ */ (0, C.jsx)("button", {
					onClick: () => n.current?.close(),
					children: "取消"
				})]
			}),
			/* @__PURE__ */ (0, C.jsxs)("div", {
				className: "choices",
				children: [
					/* @__PURE__ */ (0, C.jsx)("button", {
						"aria-pressed": !l,
						onClick: () => d(!1),
						children: "A 股与港股"
					}),
					u() && /* @__PURE__ */ (0, C.jsx)("button", {
						"aria-pressed": l,
						onClick: () => d(!0),
						children: "美股持仓"
					}),
					/* @__PURE__ */ (0, C.jsxs)("small", { children: [b.length, " 个结果"] })
				]
			}),
			/* @__PURE__ */ (0, C.jsxs)("div", {
				className: "find-list",
				children: [b.map((e) => /* @__PURE__ */ (0, C.jsxs)("div", { children: [/* @__PURE__ */ (0, C.jsxs)("a", {
					href: e.href,
					children: [/* @__PURE__ */ (0, C.jsxs)("b", { children: [
						e.name,
						"　",
						e.symbol
					] }), /* @__PURE__ */ (0, C.jsx)("small", { children: e.note })]
				}), e.research && /* @__PURE__ */ (0, C.jsx)("a", {
					href: a(e.symbol),
					children: "研究 ↗"
				})] }, e.symbol)), !b.length && /* @__PURE__ */ (0, C.jsx)("p", { children: l && h || !l && _.error ? "读取失败，请重新打开搜索。" : l && !p || !l && _.busy ? "正在读取…" : "没有匹配结果" })]
			}),
			!u() && /* @__PURE__ */ (0, C.jsx)("p", { children: "解锁后可搜索完整研究和持仓。" })
		] })
	});
}
// src/preferences.ts
var ne = [
	"night",
	"privacy",
	"slim",
	"plain",
	"mono",
	"roomy"
], w = /* @__PURE__ */ new Set(), T = "observation.ui.", E = (e) => {
	try {
		return localStorage.getItem(T + e) === "on";
	} catch {
		return !1;
	}
};
function D(e, t) {
	document.documentElement.classList.toggle(e, t), e === "night" && document.querySelector("#chart-frame")?.contentDocument?.documentElement.classList.toggle("night", t), w.forEach((e) => e());
}
for (let e of ne) D(e, E(e));
addEventListener("storage", (e) => {
	for (let t of ne) e.key && e.key !== T + t || D(t, E(t));
});
var re = (e) => (w.add(e), () => {
	w.delete(e);
});
function O(e) {
	let t = (0, S.useSyncExternalStore)(re, () => document.documentElement.classList.contains(e));
	return [t, () => {
		try {
			localStorage.setItem(T + e, t ? "off" : "on");
		} catch {}
		D(e, !t);
	}];
}
// node_modules/lucide-react/dist/esm/icons/book-open.mjs
var ie = {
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
ie.node;
var ae = m(ie), oe = {
	name: "chart-no-axes-combined",
	size: 24,
	node: [
		["path", {
			d: "M12 16v5",
			key: "zza2cw"
		}],
		["path", {
			d: "M16 14.639V21",
			key: "1s85h0"
		}],
		["path", {
			d: "M20 10.656V21",
			key: "q45596"
		}],
		["path", {
			d: "m22 3-8.646 8.646a.5.5 0 0 1-.708 0L9.354 8.354a.5.5 0 0 0-.707 0L2 15",
			key: "1fw8x9"
		}],
		["path", {
			d: "M4 18.463V21",
			key: "1otddq"
		}],
		["path", {
			d: "M8 14.656V21",
			key: "1t2idw"
		}]
	]
};
oe.node;
var se = m(oe), ce = {
	name: "ellipsis",
	size: 24,
	node: [
		["circle", {
			cx: "12",
			cy: "12",
			r: "1",
			key: "41hilf"
		}],
		["circle", {
			cx: "19",
			cy: "12",
			r: "1",
			key: "1wjl8i"
		}],
		["circle", {
			cx: "5",
			cy: "12",
			r: "1",
			key: "1pcz8c"
		}]
	],
	aliases: ["more-horizontal"]
};
ce.node;
var le = m(ce), k = {
	name: "eye-off",
	size: 24,
	node: [
		["path", {
			d: "M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49",
			key: "ct8e1f"
		}],
		["path", {
			d: "M14.084 14.158a3 3 0 0 1-4.242-4.242",
			key: "151rxh"
		}],
		["path", {
			d: "M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143",
			key: "13bj9a"
		}],
		["path", {
			d: "m2 2 20 20",
			key: "1ooewy"
		}]
	]
};
k.node;
var A = m(k), j = {
	name: "eye",
	size: 24,
	node: [["path", {
		d: "M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",
		key: "1nclc0"
	}], ["circle", {
		cx: "12",
		cy: "12",
		r: "3",
		key: "1v7zrd"
	}]]
};
j.node;
var ue = m(j), M = {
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
M.node;
var de = m(M), N = {
	name: "lock-keyhole",
	size: 24,
	node: [
		["circle", {
			cx: "12",
			cy: "16",
			r: "1",
			key: "1au0dj"
		}],
		["rect", {
			x: "3",
			y: "10",
			width: "18",
			height: "12",
			rx: "2",
			key: "6s8ecr"
		}],
		["path", {
			d: "M7 10V7a5 5 0 0 1 10 0v3",
			key: "1pqi11"
		}]
	]
};
N.node;
var P = m(N), F = {
	name: "moon",
	size: 24,
	node: [["path", {
		d: "M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401",
		key: "kfwtm"
	}]]
};
F.node;
var fe = m(F), I = {
	name: "panel-left",
	size: 24,
	node: [["rect", {
		width: "18",
		height: "18",
		x: "3",
		y: "3",
		rx: "2",
		key: "afitv7"
	}], ["path", {
		d: "M9 3v18",
		key: "fh3hqa"
	}]],
	aliases: ["sidebar"]
};
I.node;
var L = m(I), R = {
	name: "rotate-ccw-clock",
	size: 24,
	node: [
		["path", {
			d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",
			key: "1357e3"
		}],
		["path", {
			d: "M3 3v5h5",
			key: "1xhq8a"
		}],
		["path", {
			d: "M12 7v5l4 2",
			key: "1fdv2h"
		}]
	],
	aliases: ["history"]
};
R.node;
var pe = m(R), z = {
	name: "scan-line",
	size: 24,
	node: [
		["path", {
			d: "M3 7V5a2 2 0 0 1 2-2h2",
			key: "aa7l1z"
		}],
		["path", {
			d: "M17 3h2a2 2 0 0 1 2 2v2",
			key: "4qcy5o"
		}],
		["path", {
			d: "M21 17v2a2 2 0 0 1-2 2h-2",
			key: "6vwrx8"
		}],
		["path", {
			d: "M7 21H5a2 2 0 0 1-2-2v-2",
			key: "ioqczr"
		}],
		["path", {
			d: "M7 12h10",
			key: "b7w52i"
		}]
	]
};
z.node;
var me = m(z), B = {
	name: "settings-2",
	size: 24,
	node: [
		["path", {
			d: "M14 17H5",
			key: "gfn3mx"
		}],
		["path", {
			d: "M19 7h-9",
			key: "6i9tg"
		}],
		["circle", {
			cx: "17",
			cy: "17",
			r: "3",
			key: "18b49y"
		}],
		["circle", {
			cx: "7",
			cy: "7",
			r: "3",
			key: "dfmy0x"
		}]
	]
};
B.node;
var he = m(B), V = {
	name: "star",
	size: 24,
	node: [["path", {
		d: "M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z",
		key: "r04s7s"
	}]]
};
V.node;
var ge = m(V), H = {
	name: "sun",
	size: 24,
	node: [
		["circle", {
			cx: "12",
			cy: "12",
			r: "4",
			key: "4exip2"
		}],
		["path", {
			d: "M12 2v2",
			key: "tus03m"
		}],
		["path", {
			d: "M12 20v2",
			key: "1lh1kg"
		}],
		["path", {
			d: "m4.93 4.93 1.41 1.41",
			key: "149t6j"
		}],
		["path", {
			d: "m17.66 17.66 1.41 1.41",
			key: "ptbguv"
		}],
		["path", {
			d: "M2 12h2",
			key: "1t8f8n"
		}],
		["path", {
			d: "M20 12h2",
			key: "1q8mjw"
		}],
		["path", {
			d: "m6.34 17.66-1.41 1.41",
			key: "1m8zz5"
		}],
		["path", {
			d: "m19.07 4.93-1.41 1.41",
			key: "1shlcs"
		}]
	]
};
H.node;
var _e = m(H), U = {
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
U.node;
var ve = m(U), W = {
	name: "x",
	size: 24,
	node: [["path", {
		d: "M18 6 6 18",
		key: "1bl5f8"
	}], ["path", {
		d: "m6 6 12 12",
		key: "d8bk6v"
	}]]
};
W.node;
var G = m(W), ye = /* @__PURE__ */ e(g()), be = location.pathname, K = /\/(h|us\/holdings)\/|mobile-holdings\.html/.test(be), q = be.includes("/us/"), J = !!document.querySelector("#industry-root") && location.hash === "#industry", xe = !!document.querySelector("#industry-root") && !J, Se = l.get("view") || "watch", Y = xe ? "today" : K ? "hold" : J || q ? "sector" : [
	"today",
	"research",
	"review"
].includes(Se) ? Se : "watch", X = {
	today: [
		"今日关注",
		"今日",
		r,
		de
	],
	watch: [
		"机会跟踪",
		"跟踪",
		h,
		me
	],
	hold: [
		"我的持仓",
		"持仓",
		r + "h/",
		ve
	],
	sector: [
		"市场行业",
		"行业",
		r + "#industry",
		se
	],
	research: [
		"2027 研究",
		"研究",
		h + "?view=research",
		ae
	],
	review: [
		"投资复盘",
		"复盘",
		h + "?view=review",
		pe
	]
};
document.querySelector(".site-tabs") && (document.body.dataset.page = Y, document.title = X[Y][0] + " · 投资观察"), document.querySelector("#industry-root") && window.addEventListener("hashchange", () => {
	J !== (location.hash === "#industry") && location.reload();
});
function Z({ label: e, close: t, children: n }) {
	let r = S.useRef(null);
	return S.useEffect(() => {
		let e = r.current;
		return e.showModal(), () => e.close();
	}, []), (0, ye.createPortal)(/* @__PURE__ */ (0, C.jsx)("dialog", {
		className: "os-dialog",
		"aria-label": e,
		ref: r,
		onCancel: t,
		onClick: (e) => {
			e.target === e.currentTarget && t();
		},
		children: /* @__PURE__ */ (0, C.jsxs)("div", { children: [/* @__PURE__ */ (0, C.jsxs)("header", { children: [/* @__PURE__ */ (0, C.jsx)("h2", { children: e }), /* @__PURE__ */ (0, C.jsx)("button", {
			className: "os-icon",
			"aria-label": "关闭",
			onClick: t,
			children: /* @__PURE__ */ (0, C.jsx)(G, {})
		})] }), n] })
	}), document.body);
}
function Ce({ close: e }) {
	let [t, n] = O("plain"), [r, i] = O("night"), [a, o] = O("mono"), [s, c] = O("roomy"), [l, u] = S.useState({
		plain: t,
		night: r,
		mono: a,
		roomy: s
	});
	function d() {
		l.plain !== t && n(), l.night !== r && i(), l.mono !== a && o(), l.roomy !== s && c(), e();
	}
	return /* @__PURE__ */ (0, C.jsxs)(Z, {
		label: "显示设置",
		close: e,
		children: [
			/* @__PURE__ */ (0, C.jsxs)("fieldset", {
				className: "os-swatches" + (l.night ? " dark-sample" : ""),
				children: [/* @__PURE__ */ (0, C.jsx)("legend", { children: "页头背景" }), ["柔和渐变", "纯色"].map((e, t) => /* @__PURE__ */ (0, C.jsxs)("label", { children: [/* @__PURE__ */ (0, C.jsx)("span", { className: "os-sample" }), /* @__PURE__ */ (0, C.jsxs)("span", { children: [e, /* @__PURE__ */ (0, C.jsx)("input", {
					type: "radio",
					name: "wash",
					checked: l.plain === !!t,
					onChange: () => u({
						...l,
						plain: !!t
					})
				})] })] }, e))]
			}),
			/* @__PURE__ */ (0, C.jsxs)("label", {
				className: "os-form",
				children: ["外观", /* @__PURE__ */ (0, C.jsxs)("select", {
					value: l.night ? "dark" : "light",
					onChange: (e) => u({
						...l,
						night: e.target.value === "dark"
					}),
					children: [/* @__PURE__ */ (0, C.jsx)("option", {
						value: "light",
						children: "浅色"
					}), /* @__PURE__ */ (0, C.jsx)("option", {
						value: "dark",
						children: "深色"
					})]
				})]
			}),
			/* @__PURE__ */ (0, C.jsxs)("label", {
				className: "os-form",
				children: ["品牌配色", /* @__PURE__ */ (0, C.jsxs)("select", {
					value: l.mono ? "mono" : "lime",
					onChange: (e) => u({
						...l,
						mono: e.target.value === "mono"
					}),
					children: [/* @__PURE__ */ (0, C.jsx)("option", {
						value: "lime",
						children: "Higgsfield 荧光黄绿"
					}), /* @__PURE__ */ (0, C.jsx)("option", {
						value: "mono",
						children: "OpenAI 黑白灰"
					})]
				})]
			}),
			/* @__PURE__ */ (0, C.jsxs)("label", {
				className: "os-form",
				children: ["列表密度", /* @__PURE__ */ (0, C.jsxs)("select", {
					value: l.roomy ? "roomy" : "compact",
					onChange: (e) => u({
						...l,
						roomy: e.target.value === "roomy"
					}),
					children: [/* @__PURE__ */ (0, C.jsx)("option", {
						value: "compact",
						children: "紧凑"
					}), /* @__PURE__ */ (0, C.jsx)("option", {
						value: "roomy",
						children: "标准"
					})]
				})]
			}),
			/* @__PURE__ */ (0, C.jsx)("button", {
				className: "os-apply",
				type: "button",
				onClick: d,
				children: "应用"
			})
		]
	});
}
function Q({ rail: e = !1, onDone: t }) {
	let [n, r] = S.useState(!1);
	return /* @__PURE__ */ (0, C.jsxs)(C.Fragment, { children: [/* @__PURE__ */ (0, C.jsxs)("button", {
		type: "button",
		className: e ? "os-item" : "os-display",
		title: "显示设置",
		"aria-label": "显示设置",
		"aria-haspopup": "dialog",
		onClick: () => r(!0),
		children: [/* @__PURE__ */ (0, C.jsx)(he, { size: 17 }), /* @__PURE__ */ (0, C.jsx)("span", { children: e ? "显示设置" : "显示" })]
	}), n && /* @__PURE__ */ (0, C.jsx)(Ce, { close: () => {
		r(!1), t?.();
	} })] });
}
function $({ id: e, short: t = !1 }) {
	let [n, r, i, a] = X[e];
	return /* @__PURE__ */ (0, C.jsxs)("a", {
		className: "os-item",
		href: i,
		title: n,
		"aria-current": Y === e ? "page" : void 0,
		children: [/* @__PURE__ */ (0, C.jsx)(a, {}), /* @__PURE__ */ (0, C.jsx)("span", { children: t ? r : n })]
	});
}
function we({ id: e }) {
	let t = e === "hold", n = t ? "持仓" : "行业", [i, a] = S.useState(!1);
	return /* @__PURE__ */ (0, C.jsxs)(C.Fragment, { children: [/* @__PURE__ */ (0, C.jsxs)("div", {
		className: "os-group",
		children: [/* @__PURE__ */ (0, C.jsx)($, { id: e }), /* @__PURE__ */ (0, C.jsx)("button", {
			className: "os-icon",
			"aria-label": n + "市场",
			"aria-expanded": i,
			onClick: () => a(!i),
			children: /* @__PURE__ */ (0, C.jsx)(x, {})
		})]
	}), i && /* @__PURE__ */ (0, C.jsxs)("div", {
		className: "os-children",
		children: [/* @__PURE__ */ (0, C.jsxs)("a", {
			href: X[e][2],
			children: ["A 股", n]
		}), /* @__PURE__ */ (0, C.jsxs)("a", {
			href: r + "us/" + (t ? "holdings/" : ""),
			children: ["美股", n]
		})]
	})] });
}
function Te() {
	let e = K ? "持仓" : "行业";
	return /* @__PURE__ */ (0, C.jsxs)("nav", {
		className: "ds-sub",
		"aria-label": e + "市场切换",
		children: [
			/* @__PURE__ */ (0, C.jsxs)("a", {
				"aria-current": q ? void 0 : "page",
				href: X[K ? "hold" : "sector"][2],
				children: ["A 股", e]
			}),
			/* @__PURE__ */ (0, C.jsxs)("a", {
				"aria-current": q ? "page" : void 0,
				href: r + "us/" + (K ? "holdings/" : ""),
				children: ["美股", e]
			}),
			K && /* @__PURE__ */ (0, C.jsxs)("a", {
				href: X.review[2],
				children: ["资产与复盘 ", /* @__PURE__ */ (0, C.jsx)(b, { size: 14 })]
			})
		]
	});
}
function Ee() {
	let [e, t] = S.useState(!!u()), [n, i] = O("night"), [a, o] = O("privacy"), [s, c] = O("slim"), [l, d] = S.useState(""), f = () => d("");
	S.useEffect(() => {
		let e = setInterval(() => t(!!u()), 800);
		return () => clearInterval(e);
	}, []);
	let m = /* @__PURE__ */ (0, C.jsxs)("a", {
		className: "os-item",
		href: e ? h + "?list=star" : r + "h/?back=" + encodeURIComponent(h + "?list=star"),
		title: "我的收藏",
		children: [/* @__PURE__ */ (0, C.jsx)(ge, {}), /* @__PURE__ */ (0, C.jsx)("span", { children: "我的收藏" })]
	}), g = /* @__PURE__ */ (0, C.jsxs)("button", {
		type: "button",
		className: "os-item",
		title: "设备管理",
		onClick: () => d("device"),
		children: [/* @__PURE__ */ (0, C.jsx)(y, {}), /* @__PURE__ */ (0, C.jsx)("span", { children: "设备管理" })]
	}), x = Y === "sector" || Y === "review";
	return /* @__PURE__ */ (0, C.jsxs)(C.Fragment, { children: [
		/* @__PURE__ */ (0, C.jsxs)("div", {
			className: "os-rail",
			children: [
				/* @__PURE__ */ (0, C.jsxs)("div", {
					className: "os-head",
					children: [
						/* @__PURE__ */ (0, C.jsxs)("a", {
							className: "os-brand",
							href: r,
							"aria-label": "投资观察",
							children: [/* @__PURE__ */ (0, C.jsxs)("svg", {
								width: "26",
								height: "26",
								viewBox: "0 0 26 26",
								"aria-hidden": "true",
								children: [/* @__PURE__ */ (0, C.jsx)("rect", {
									x: "1",
									y: "1",
									width: "24",
									height: "24",
									rx: "7",
									fill: "var(--accent)"
								}), /* @__PURE__ */ (0, C.jsx)("path", {
									d: "M7.5 17.8V13M13 17.8V7.3M18.5 17.8V10.6",
									stroke: "var(--on-accent)",
									strokeWidth: "2.3",
									strokeLinecap: "round"
								})]
							}), /* @__PURE__ */ (0, C.jsx)("span", { children: "投资观察" })]
						}),
						/* @__PURE__ */ (0, C.jsx)("button", {
							className: "os-icon os-fold",
							"aria-label": s ? "展开侧栏" : "收起侧栏",
							title: "切换侧栏",
							onClick: c,
							children: /* @__PURE__ */ (0, C.jsx)(L, {})
						}),
						/* @__PURE__ */ (0, C.jsx)("button", {
							className: "os-icon os-open",
							"aria-label": "展开导航",
							onClick: () => d("menu"),
							children: /* @__PURE__ */ (0, C.jsx)(L, {})
						})
					]
				}),
				/* @__PURE__ */ (0, C.jsx)("div", {
					className: "os-lookup",
					children: /* @__PURE__ */ (0, C.jsx)(ee, {})
				}),
				/* @__PURE__ */ (0, C.jsxs)("nav", {
					className: "os-links",
					"aria-label": "网站导航",
					children: [
						m,
						/* @__PURE__ */ (0, C.jsx)("div", {
							className: "os-section",
							children: "日常"
						}),
						/* @__PURE__ */ (0, C.jsx)($, { id: "today" }),
						/* @__PURE__ */ (0, C.jsx)($, { id: "watch" }),
						/* @__PURE__ */ (0, C.jsx)(we, { id: "hold" }),
						/* @__PURE__ */ (0, C.jsx)("div", {
							className: "os-section",
							children: "研究与复盘"
						}),
						/* @__PURE__ */ (0, C.jsx)(we, { id: "sector" }),
						/* @__PURE__ */ (0, C.jsx)($, { id: "research" }),
						/* @__PURE__ */ (0, C.jsx)($, { id: "review" })
					]
				}),
				/* @__PURE__ */ (0, C.jsxs)("div", {
					className: "os-foot",
					children: [g, /* @__PURE__ */ (0, C.jsx)(Q, { rail: !0 })]
				}),
				/* @__PURE__ */ (0, C.jsxs)("div", {
					className: "os-actions",
					children: [
						/* @__PURE__ */ (0, C.jsx)("button", {
							type: "button",
							className: "os-icon",
							"aria-pressed": n,
							"aria-label": "深色模式",
							title: n ? "切换浅色" : "切换深色",
							onClick: i,
							children: n ? /* @__PURE__ */ (0, C.jsx)(_e, {}) : /* @__PURE__ */ (0, C.jsx)(fe, {})
						}),
						e && /* @__PURE__ */ (0, C.jsx)("button", {
							type: "button",
							className: "os-icon",
							"aria-pressed": a,
							"aria-label": "隐藏私人数据",
							title: a ? "显示私人数据" : "隐藏金额、数量和盈亏",
							onClick: o,
							children: a ? /* @__PURE__ */ (0, C.jsx)(A, {}) : /* @__PURE__ */ (0, C.jsx)(ue, {})
						}),
						e ? /* @__PURE__ */ (0, C.jsxs)("button", {
							onClick: v,
							"aria-label": "锁定",
							className: "os-lock",
							title: "清除本机保存的解锁凭据",
							children: [/* @__PURE__ */ (0, C.jsx)(P, {}), /* @__PURE__ */ (0, C.jsx)("span", { children: "锁定" })]
						}) : /* @__PURE__ */ (0, C.jsxs)("a", {
							className: "os-lock",
							title: "解锁",
							"aria-label": "解锁",
							href: K ? location.pathname : _(),
							children: [/* @__PURE__ */ (0, C.jsx)(P, {}), /* @__PURE__ */ (0, C.jsx)("span", { children: "解锁" })]
						})
					]
				})
			]
		}),
		/* @__PURE__ */ (0, C.jsxs)("nav", {
			className: "os-mobile",
			"aria-label": "手机导航",
			children: [[
				"today",
				"watch",
				"hold",
				"research"
			].map((e) => /* @__PURE__ */ (0, C.jsx)($, {
				id: e,
				short: !0
			}, e)), /* @__PURE__ */ (0, C.jsxs)("button", {
				"aria-label": "更多栏目",
				"aria-expanded": l === "more",
				"aria-current": x ? "page" : void 0,
				className: "os-item",
				onClick: () => d("more"),
				children: [/* @__PURE__ */ (0, C.jsx)(le, {}), /* @__PURE__ */ (0, C.jsx)("span", { children: x ? X[Y][1] : "更多" })]
			})]
		}),
		(l === "menu" || l === "more") && /* @__PURE__ */ (0, C.jsx)(Z, {
			label: l === "more" ? "更多栏目" : "投资观察",
			close: f,
			children: /* @__PURE__ */ (0, C.jsxs)("nav", {
				className: "os-more",
				children: [
					l === "menu" && /* @__PURE__ */ (0, C.jsxs)(C.Fragment, { children: [
						/* @__PURE__ */ (0, C.jsx)($, { id: "today" }),
						/* @__PURE__ */ (0, C.jsx)($, { id: "watch" }),
						/* @__PURE__ */ (0, C.jsx)($, { id: "hold" }),
						/* @__PURE__ */ (0, C.jsx)($, { id: "research" })
					] }),
					/* @__PURE__ */ (0, C.jsx)($, { id: "sector" }),
					/* @__PURE__ */ (0, C.jsx)($, { id: "review" }),
					m,
					/* @__PURE__ */ (0, C.jsxs)("a", {
						className: "os-item",
						href: r + "us/",
						children: ["美股行业 ", /* @__PURE__ */ (0, C.jsx)(b, {})]
					}),
					/* @__PURE__ */ (0, C.jsxs)("a", {
						className: "os-item",
						href: r + "us/holdings/",
						children: ["美股持仓 ", /* @__PURE__ */ (0, C.jsx)(b, {})]
					}),
					g,
					/* @__PURE__ */ (0, C.jsx)(Q, {
						rail: !0,
						onDone: f
					})
				]
			})
		}),
		l === "device" && /* @__PURE__ */ (0, C.jsxs)(Z, {
			label: "设备管理",
			close: f,
			children: [
				/* @__PURE__ */ (0, C.jsx)("p", { children: e ? p() ? "这台设备已记住密钥。" : "仅当前标签页已解锁。" : "当前设备未解锁。" }),
				/* @__PURE__ */ (0, C.jsx)("p", { children: "仅向自己的设备授权。锁定只影响当前浏览器。" }),
				/* @__PURE__ */ (0, C.jsxs)("a", {
					className: "os-apply",
					href: r + "pair/",
					children: [/* @__PURE__ */ (0, C.jsx)(y, {}), e ? "授权手机" : "扫码配对"]
				})
			]
		}),
		a && e && /* @__PURE__ */ (0, C.jsxs)("div", {
			className: "privacy-msg",
			role: "status",
			children: [
				/* @__PURE__ */ (0, C.jsx)(A, { size: 15 }),
				"已隐藏金额和计划，股票名称仍可见 ",
				/* @__PURE__ */ (0, C.jsx)("button", {
					onClick: o,
					children: "恢复显示"
				})
			]
		}),
		(Y === "sector" || K) && /* @__PURE__ */ (0, C.jsx)(Te, {})
	] });
}
function De() {
	let e = t(), n = JSON.parse(document.querySelector("#holdings-map-data")?.textContent || "{}"), a = n.updateStatus, s = e.rows.filter((e) => e.plan && !e.symbol.endsWith("HK")).sort((e, t) => e.plan.order - t.plan.order), l = s.some((e) => e.tradeDate !== n.snapshotDate || ![...n.stocks, ...n.etfs].some((t) => t.symbol === e.symbol && t.price === e.close)), [u, d] = S.useState(""), [p, m] = S.useState(""), g = s.find((e) => e.symbol === u) || s.find((e) => e.symbol === new URLSearchParams(location.search).get("stock")) || s[0], _ = g?.plan, v = (e) => {
		m(e), innerWidth <= 800 && requestAnimationFrame(() => document.querySelector(e ? ".hold-action" : ".held-picks")?.scrollIntoView({ block: "start" }));
	}, y = {
		reduce: "减仓",
		cover: "回补",
		t: "做 T"
	};
	return /* @__PURE__ */ (0, C.jsxs)("section", {
		className: "ds-held",
		children: [
			/* @__PURE__ */ (0, C.jsxs)("div", {
				className: "ds-title",
				children: [/* @__PURE__ */ (0, C.jsx)("h2", { children: "持仓复核" }), /* @__PURE__ */ (0, C.jsx)("a", {
					href: h + "?scope=held",
					children: "全部计划 ↗"
				})]
			}),
			/* @__PURE__ */ (0, C.jsxs)("p", {
				className: l || a?.state !== "success" ? "ds-alert" : "ds-note",
				children: [
					"行情 ",
					n.snapshotDate,
					"　持仓确认 ",
					n.holdingsConfirmedAt,
					"　研究 ",
					n.researchDate,
					"。",
					l ? "跟踪页与持仓页日期或价格不同，先核对再操作。" : a?.reason,
					!s.length && !e.busy ? "跟踪计划未加载。" : ""
				]
			}),
			n.holdingsConfirmedAt !== n.snapshotDate && /* @__PURE__ */ (0, C.jsxs)("aside", {
				className: "freshness",
				children: [
					/* @__PURE__ */ (0, C.jsx)("b", { children: "持仓与行情日期不同" }),
					" 仓位按 ",
					n.holdingsConfirmedAt || "未确认",
					" 的记录。请先核对此后成交和可用数量。",
					n.researchDate === n.snapshotDate ? "" : "研究日期也早于行情，排名仅供参考。"
				]
			}),
			_ && /* @__PURE__ */ (0, C.jsxs)(C.Fragment, { children: [/* @__PURE__ */ (0, C.jsxs)("div", {
				className: "ds-tabs",
				children: [/* @__PURE__ */ (0, C.jsx)("button", {
					"aria-pressed": !p,
					onClick: () => v(""),
					children: "全部持仓"
				}), Object.keys(y).map((e) => /* @__PURE__ */ (0, C.jsx)("button", {
					"aria-pressed": p === e,
					onClick: () => v(e),
					children: y[e]
				}, e))]
			}), /* @__PURE__ */ (0, C.jsxs)("div", {
				className: "hold-layout",
				children: [/* @__PURE__ */ (0, C.jsxs)("section", {
					className: "ds-panel",
					children: [/* @__PURE__ */ (0, C.jsx)("h3", { children: "复核顺序" }), /* @__PURE__ */ (0, C.jsx)("div", {
						className: "ds-themes held-picks",
						children: s.map((e) => /* @__PURE__ */ (0, C.jsxs)("a", {
							href: f(e.symbol),
							"aria-current": g === e ? "true" : void 0,
							onClick: (t) => {
								t.ctrlKey || t.metaKey || t.shiftKey || t.altKey || (t.preventDefault(), d(e.symbol), innerWidth <= 800 && requestAnimationFrame(() => document.querySelector(".hold-action")?.scrollIntoView({ block: "start" })));
							},
							children: [/* @__PURE__ */ (0, C.jsxs)("div", { children: [/* @__PURE__ */ (0, C.jsx)("b", { children: e.name }), /* @__PURE__ */ (0, C.jsxs)("small", { children: [
								e.symbol,
								" · ",
								e.industry
							] })] }), /* @__PURE__ */ (0, C.jsx)("span", {
								className: "ds-tag " + (c(e) ? "amber" : "quiet"),
								children: o(e)
							})]
						}, e.symbol))
					})]
				}), /* @__PURE__ */ (0, C.jsxs)("section", {
					className: "ds-panel hold-action",
					"aria-live": "polite",
					children: [
						/* @__PURE__ */ (0, C.jsxs)("div", {
							className: "ds-title",
							children: [/* @__PURE__ */ (0, C.jsx)("h2", { children: g.name }), /* @__PURE__ */ (0, C.jsx)("small", { children: g.symbol })]
						}),
						/* @__PURE__ */ (0, C.jsxs)("div", {
							className: "ds-facts",
							children: [/* @__PURE__ */ (0, C.jsxs)("span", { children: [
								g.tradeDate,
								" 收盘 ",
								g.close,
								" ",
								g.currency
							] }), /* @__PURE__ */ (0, C.jsxs)("span", { children: [
								o(g),
								" · ",
								_.validOn
							] })]
						}),
						/* @__PURE__ */ (0, C.jsxs)("div", {
							className: "is-personal",
							children: [
								/* @__PURE__ */ (0, C.jsx)("h3", { children: _.priority }),
								/* @__PURE__ */ (0, C.jsx)("p", { children: _.trigger }),
								c(g) && /* @__PURE__ */ (0, C.jsx)("p", {
									className: "ds-alert",
									children: "盘中请看已核实的提醒，收盘快照不能确认是否触发。"
								}),
								i(g) && /* @__PURE__ */ (0, C.jsx)("p", {
									className: "ds-alert",
									children: "计划已过期或暂停，仅供回看。"
								}),
								Object.keys(y).filter((e) => !p || e === p).map((e) => /* @__PURE__ */ (0, C.jsxs)("div", {
									className: "hold-line",
									children: [/* @__PURE__ */ (0, C.jsx)("b", { children: y[e] }), /* @__PURE__ */ (0, C.jsx)("span", { children: _[e] })]
								}, e)),
								/* @__PURE__ */ (0, C.jsxs)("div", {
									className: "hold-line",
									children: [/* @__PURE__ */ (0, C.jsx)("b", { children: "取消" }), /* @__PURE__ */ (0, C.jsx)("span", { children: _.cancel })]
								})
							]
						}),
						/* @__PURE__ */ (0, C.jsxs)("div", {
							className: "ds-title",
							children: [
								/* @__PURE__ */ (0, C.jsx)("a", {
									href: f(g.symbol),
									children: "核对完整计划 ↗"
								}),
								/* @__PURE__ */ (0, C.jsx)("a", {
									href: h + "?view=review&stock=" + g.symbol,
									children: "该股复盘 ↗"
								}),
								/* @__PURE__ */ (0, C.jsxs)("a", {
									href: r + "h/?stock=" + g.symbol,
									children: [n.stocks.some((e) => e.symbol === g.symbol) ? "个股与 K 线" : "基金详情", " ↗"]
								})
							]
						}),
						/* @__PURE__ */ (0, C.jsx)("button", {
							className: "back-to-hold",
							onClick: () => document.querySelector(".ds-held .ds-tabs")?.scrollIntoView({ block: "start" }),
							children: "↑ 返回持仓和操作选择"
						})
					]
				})]
			})] })
		]
	});
}
export { G as a, O as c, xe as i, De as n, ge as o, Ee as r, P as s, Q as t };
