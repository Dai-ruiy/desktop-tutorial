import { F as e, N as t, T as n, r, t as i, u as a } from "./jsx-runtime-CgoqkWF3.js";
import { t as o } from "./access-CSDUYRDP.js";
import { t as s } from "./client-DSNqj2vp.js";
import { A as c, B as l, C as u, D as d, E as f, F as p, G as m, H as h, I as g, K as _, L as v, M as y, N as b, O as x, P as S, R as C, S as w, T, U as E, V as D, W as O, _ as k, a as A, b as j, c as M, d as N, f as P, g as F, h as I, i as L, j as R, k as z, l as B, n as V, o as H, p as U, q as W, r as G, s as K, t as ee, u as te, v as ne, w as re, x as ie, y as ae, z as q } from "./select-BtTwRoww.js";
import { a as J, i as oe, o as se, r as ce, s as le, t as ue } from "./lightweight-charts.production-BW34mTXP.js";
import { t as Y } from "./createLucideIcon-COt9KUrW.js";
import { n as de } from "./lock-keyhole-DmSbg6rn.js";
import { t as fe } from "./nav-C_t4C6vd.js";
// node_modules/lucide-react/dist/esm/icons/arrow-down-right.mjs
var pe = {
	name: "arrow-down-right",
	size: 24,
	node: [["path", {
		d: "m7 7 10 10",
		key: "1fmybs"
	}], ["path", {
		d: "M17 7v10H7",
		key: "6fjiku"
	}]]
};
pe.node;
var me = Y(pe), he = {
	name: "circle-question-mark",
	size: 24,
	node: [
		["circle", {
			cx: "12",
			cy: "12",
			r: "10",
			key: "1mglay"
		}],
		["path", {
			d: "M9 9.5a3 2.5 0 016 0c0 2-2 2-3 3.5",
			key: "1awbb0"
		}],
		["path", {
			d: "M12 17h.01",
			key: "p32p05"
		}]
	],
	aliases: ["help-circle", "circle-help"]
};
he.node;
var ge = Y(he), _e = {
	name: "external-link",
	size: 24,
	node: [
		["path", {
			d: "M15 3h6v6",
			key: "1q9fwt"
		}],
		["path", {
			d: "M10 14 21 3",
			key: "gplh6r"
		}],
		["path", {
			d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",
			key: "a6xqqp"
		}]
	]
};
_e.node;
var ve = Y(_e), ye = {
	name: "shield-check",
	size: 24,
	node: [["path", {
		d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
		key: "oel41y"
	}], ["path", {
		d: "m9 12 2 2 4-4",
		key: "dzmm74"
	}]]
};
ye.node;
var be = Y(ye), X = /* @__PURE__ */ e(t(), 1), xe = /*#__PURE__*/ X.createContext(void 0);
function Se() {
	let e = X.useContext(xe);
	if (e === void 0) throw Error(D(64));
	return e;
}
// node_modules/@base-ui/react/tabs/root/TabsRootDataAttributes.mjs
var Ce = "data-activation-direction", we = { tabActivationDirection: (e) => ({ [Ce]: e }) }, Z = i(), Te = /*#__PURE__*/ X.forwardRef(function(e, t) {
	let { className: n, defaultValue: r = 0, onValueChange: i, orientation: a = "horizontal", render: o, value: s, style: l, ...u } = e, d = e.defaultValue !== void 0, f = X.useRef([]), [p, m] = X.useState(() => /* @__PURE__ */ new Map()), [g, _] = O({
		controlled: s,
		default: r,
		name: "Tabs",
		state: "value"
	}), v = s !== void 0, [b, x] = X.useState(() => /* @__PURE__ */ new Map()), C = X.useRef(void 0), w = X.useCallback((e) => Ee(b, e), [b]), [T, D] = X.useState(() => ({
		previousValue: g,
		tabActivationDirection: "none"
	})), { previousValue: k, tabActivationDirection: A } = T, j = A, M = !1;
	k !== g && (j = De(k, g, a, b), M = k != null && g != null && w(g) == null);
	let N = M ? k : g, P = k !== N || A !== j;
	E(() => {
		P && D({
			previousValue: N,
			tabActivationDirection: j
		});
	}, [
		N,
		P,
		j
	]);
	let F = h((e, t) => {
		t.activationDirection = De(g, e, a, b), i?.(e, t), t.isCanceled || _(() => e);
	}), I = h((e, t) => {
		i?.(e, S(t, void 0, void 0, { activationDirection: "none" }));
	}), L = h((e, t) => (m((n) => {
		let r = new Map(n);
		return r.set(e, t), r;
	}), () => {
		m((n) => {
			if (n.get(e) !== t) return n;
			let r = new Map(n);
			return r.delete(e), r;
		});
	})), z = X.useCallback((e) => p.get(e), [p]), B = X.useCallback((e) => {
		for (let t of b.values()) if (e === t.value) return t.id;
	}, [b]), V = X.useMemo(() => ({
		getTabElementBySelectedValue: w,
		getTabIdByPanelValue: B,
		getTabPanelIdByValue: z,
		onValueChange: F,
		orientation: a,
		registerMountedTabPanel: L,
		setTabMap: x,
		tabActivationDirection: j,
		value: g
	}), [
		w,
		B,
		z,
		F,
		a,
		L,
		x,
		j,
		g
	]), H = X.useMemo(() => {
		for (let e of b.values()) if (e.value === g) return e;
	}, [b, g]), U = X.useMemo(() => {
		for (let e of b.values()) if (!e.disabled) return e.value;
	}, [b]), W = X.useRef(!d), G = X.useRef(r), K = X.useRef(d), ee = X.useRef(!1);
	E(() => {
		if (v) return;
		function e(e, t) {
			_(() => e), D({
				previousValue: e,
				tabActivationDirection: "none"
			}), I(e, t), W.current = !1;
		}
		if (b.size === 0) {
			ee.current && g !== null && !C.current?.isConnected && e(null, y);
			return;
		}
		ee.current = !0, C.current = b.keys().next().value;
		let t = H?.disabled, n = H == null && g !== null;
		if (!t && g === G.current && (K.current = !1), K.current && t && g === G.current) return;
		let r = W.current;
		if (t || n) {
			let n = U ?? null;
			if (g === n) {
				W.current = !1;
				return;
			}
			let i = y;
			r ? i = R : t && (i = c), e(n, i);
		} else r && H != null && (I(g, R), W.current = !1);
	}, [
		U,
		v,
		I,
		H,
		_,
		b,
		g
	]);
	let te = re("div", e, {
		state: {
			orientation: a,
			tabActivationDirection: j
		},
		ref: t,
		props: u,
		stateAttributesMapping: we
	});
	return /*#__PURE__*/ (0, Z.jsx)(xe.Provider, {
		value: V,
		children: /*#__PURE__*/ (0, Z.jsx)(ae, {
			elementsRef: f,
			children: te
		})
	});
});
function Ee(e, t) {
	for (let [n, r] of e.entries()) if (t === r.value) return n;
	return null;
}
function De(e, t, n, r) {
	if (e == null || t == null) return "none";
	let [i, a, o] = n === "horizontal" ? [
		"left",
		"left",
		"right"
	] : [
		"top",
		"up",
		"down"
	], s = Ee(r, e), c = Ee(r, t);
	if (s == null || c == null) return s !== c && (typeof e == "number" || typeof e == "string") && typeof e == typeof t ? t > e ? o : a : "none";
	let l = s.getBoundingClientRect()[i], u = c.getBoundingClientRect()[i];
	return u < l ? a : u > l ? o : "none";
}
// node_modules/@base-ui/react/internals/composite/constants.mjs
var Oe = "data-composite-item-active";
// node_modules/@base-ui/react/internals/composite/item/useCompositeItem.mjs
function ke(e = {}) {
	let { highlightItemOnHover: t, highlightedIndex: n, onHighlightedIndexChange: r } = w(), { ref: i, index: a } = M(e), o = n === a, s = X.useRef(null), c = _(i, s);
	return {
		compositeProps: {
			tabIndex: o ? 0 : -1,
			onFocus() {
				r(a);
			},
			onMouseMove() {
				let e = s.current;
				if (!t || !e) return;
				let n = e.hasAttribute("disabled") || e.ariaDisabled === "true";
				!o && !n && e.focus();
			}
		},
		compositeRef: c,
		index: a
	};
}
// node_modules/@base-ui/react/tabs/list/TabsListContext.mjs
var Ae = /*#__PURE__*/ X.createContext(void 0);
function je() {
	let e = X.useContext(Ae);
	if (e === void 0) throw Error(D(65));
	return e;
}
// node_modules/@base-ui/react/tabs/tab/TabsTab.mjs
var Me = /*#__PURE__*/ X.forwardRef(function(e, t) {
	let { className: n, disabled: r = !1, render: i, value: a, id: o, nativeButton: s = !0, style: c, ...l } = e, { value: d, getTabPanelIdByValue: f, onValueChange: m, orientation: _, tabActivationDirection: v } = Se(), { activateOnFocus: y, registerTabResizeObserverElement: x, tabsListElement: T } = je(), { highlightedIndex: D, onHighlightedIndexChange: O } = w(), k = u(o), { compositeProps: A, compositeRef: M, index: N } = ke({ metadata: X.useMemo(() => ({
		disabled: r,
		id: k,
		value: a
	}), [
		r,
		k,
		a
	]) }), P = a === d, F = X.useRef(!1), I = X.useRef(null), L = h((e) => {
		I.current?.(), I.current = e ? x(e) : null;
	});
	E(() => {
		if (F.current) {
			F.current = !1;
			return;
		}
		if (!(P && N > -1 && D !== N)) return;
		let e = T;
		if (e != null) {
			let t = p(C(e));
			if (t && g(e, t)) return;
		}
		r || O(N);
	}, [
		P,
		N,
		D,
		O,
		r,
		T
	]);
	let { getButtonProps: R, buttonRef: z } = j({
		disabled: r,
		native: s,
		focusableWhenDisabled: !0
	}), B = f(a), V = X.useRef(!1), H = X.useRef(!1);
	function U(e) {
		m(a, S(b, e.nativeEvent, void 0, { activationDirection: "none" }));
	}
	function W(e) {
		P || r || U(e);
	}
	function G(e) {
		P || r || y && (!V.current || H.current) && U(e);
	}
	function K(e) {
		if (P || r) return;
		V.current = !0, H.current = e.button === 0;
		let t = C(e.currentTarget);
		function n() {
			V.current = !1, H.current = !1, t.removeEventListener("pointerup", n), t.removeEventListener("pointercancel", n);
		}
		t.addEventListener("pointerup", n), t.addEventListener("pointercancel", n);
	}
	return re("button", e, {
		state: {
			disabled: r,
			active: P,
			orientation: _,
			tabActivationDirection: v
		},
		ref: [
			t,
			z,
			M,
			L
		],
		props: [
			A,
			{
				role: "tab",
				"aria-controls": B,
				"aria-selected": P,
				id: k,
				onClick: W,
				onFocus: G,
				onPointerDown: K,
				[Oe]: P ? "" : void 0,
				onKeyDownCapture() {
					F.current = !0;
				}
			},
			l,
			R
		],
		stateAttributesMapping: we
	});
});
// node_modules/@base-ui/react/internals/composite/root/useCompositeRoot.mjs
function Ne(e) {
	let { loopFocus: t = !0, orientation: n = "both", grid: r, onLoop: i, direction: a, highlightedIndex: o, onHighlightedIndexChange: s, rootRef: c, enableHomeAndEndKeys: l = !1, stopEventPropagation: u, disabledIndices: p, modifierKeys: g = q } = e, [y, b] = X.useState(0), S = r != null, C = X.useRef(null), w = _(C, c), D = X.useRef([]), O = X.useRef(!1), A = X.useRef(null), j = o ?? y, M = h((e, t = !1) => {
		if (A.current = D.current[e] ?? null, (s ?? b)(e), t) {
			let t = D.current[e];
			k(C.current, t, a, n);
		}
	}), I = h((e) => {
		if (e.size === 0) return;
		if (O.current) {
			let e = D.current, t = e.indexOf(A.current);
			if (t === -1) {
				let t = e[j];
				!t || z(e, j, p) ? M(Pe(e, p)) : A.current = t;
			} else t !== j && M(t);
			return;
		}
		O.current = !0;
		let t = Array.from(e.keys()), r = t.find((e) => e?.hasAttribute("data-composite-item-active")) ?? null, i = r ? e.get(r)?.index ?? -1 : -1;
		if (i !== -1) M(i);
		else if (z(t, j, p)) {
			let e = T(t, { disabledIndices: p });
			x(t, e) || M(e);
		}
		k(C.current, r, a, n);
	});
	E(() => {
		if (p == null || o != null || !O.current) return;
		let e = D.current;
		if (z(e, j, p)) {
			let t = T(e, { disabledIndices: p });
			x(e, t) || M(t);
		}
	}, [
		p,
		o,
		j,
		D,
		M
	]);
	let L = h((e, t, n) => i ? i(e, t, n, D) : n), R = h((e) => {
		let o = e.key === "Home" || e.key === "End";
		if (!U.has(e.key) || !l && o || Fe(e, g) || !C.current) return;
		let s = a === "rtl", c = s ? te : N, h = s ? N : te, _ = n === "vertical" ? B : c, y = n === "vertical" ? P : h, b = v(e.nativeEvent);
		if (b != null && F(b) && !m(b)) {
			let t = b.selectionStart, n = b.selectionEnd, r = b.value;
			if (t == null || e.shiftKey || t !== n || e.key !== y && t < r.length || e.key !== _ && t > 0) return;
		}
		let w = j, E = d(D, p), O = f(D, p);
		r != null && (w = r({
			disabledIndices: p,
			elementsRef: D,
			event: e,
			highlightedIndex: j,
			loopFocus: t,
			maxIndex: O,
			minIndex: E,
			onLoop: L,
			orientation: n,
			rtl: s
		}));
		let k = n !== "vertical" && e.key === c || n !== "horizontal" && e.key === "ArrowDown", A = n !== "vertical" && e.key === h || n !== "horizontal" && e.key === "ArrowUp";
		l && (e.key === "Home" ? w = E : e.key === "End" && (w = O)), w === j && (k || A) && (t && w === O && k ? (w = E, i && (w = i(e, j, w, D))) : t && w === E && A ? (w = O, i && (w = i(e, j, w, D))) : w = T(D.current, {
			startingIndex: w,
			decrement: A,
			disabledIndices: p
		})), w !== j && !x(D.current, w) && (u && e.stopPropagation(), (S || o || k || A) && e.preventDefault(), M(w, !0), queueMicrotask(() => {
			D.current[w]?.focus();
		}));
	});
	return {
		props: {
			ref: w,
			onFocus(e) {
				let t = C.current, n = v(e.nativeEvent);
				t && n != null && F(n) && n.setSelectionRange(0, n.value.length);
			},
			onKeyDown: R
		},
		highlightedIndex: j,
		onHighlightedIndexChange: M,
		elementsRef: D,
		onMapChange: I,
		relayKeyboardEvent: R
	};
}
function Pe(e, t) {
	let n = -1;
	for (let r = 0; r < e.length; r += 1) {
		let i = e[r];
		if (i && !z(e, r, t)) {
			if (i.hasAttribute("data-composite-item-active")) return r;
			n === -1 && (n = r);
		}
	}
	return Math.max(n, 0);
}
function Fe(e, t) {
	for (let n of I) if (!t.includes(n) && e.getModifierState(n)) return !0;
	return !1;
}
// node_modules/@base-ui/react/internals/composite/root/CompositeRoot.mjs
function Ie(e) {
	let { render: t, className: n, style: r, refs: i = q, props: a = q, state: o = l, stateAttributesMapping: s, highlightedIndex: c, onHighlightedIndexChange: u, orientation: d, grid: f, loopFocus: p, onLoop: m, enableHomeAndEndKeys: h, onMapChange: g, stopEventPropagation: _ = !0, rootRef: v, disabledIndices: y, modifierKeys: b, highlightItemOnHover: x = !1, tag: S = "div", ...C } = e, { props: w, highlightedIndex: T, onHighlightedIndexChange: E, elementsRef: D, onMapChange: O, relayKeyboardEvent: k } = Ne({
		grid: f,
		loopFocus: p,
		onLoop: m,
		orientation: d,
		highlightedIndex: c,
		onHighlightedIndexChange: u,
		rootRef: v,
		stopEventPropagation: _,
		enableHomeAndEndKeys: h,
		direction: ne(),
		disabledIndices: y,
		modifierKeys: b
	}), A = re(S, e, {
		state: o,
		ref: i,
		props: [
			w,
			...a,
			C
		],
		stateAttributesMapping: s
	}), j = X.useMemo(() => ({
		highlightedIndex: T,
		onHighlightedIndexChange: E,
		highlightItemOnHover: x,
		relayKeyboardEvent: k
	}), [
		T,
		E,
		x,
		k
	]);
	return /*#__PURE__*/ (0, Z.jsx)(ie.Provider, {
		value: j,
		children: /*#__PURE__*/ (0, Z.jsx)(ae, {
			elementsRef: D,
			onMapChange: (e) => {
				g?.(e), O(e);
			},
			children: A
		})
	});
}
// node_modules/@base-ui/react/tabs/list/TabsList.mjs
var Le = /*#__PURE__*/ X.forwardRef(function(e, t) {
	let { activateOnFocus: n = !1, className: r, loopFocus: i = !0, render: a, style: o, ...s } = e, { orientation: c, setTabMap: l, tabActivationDirection: u } = Se(), [d, f] = X.useState(0), [p, m] = X.useState(null), g = X.useRef(/* @__PURE__ */ new Set()), _ = X.useRef(/* @__PURE__ */ new Set()), v = X.useRef(null);
	E(() => {
		if (typeof ResizeObserver > "u") return;
		let e = new ResizeObserver(() => {
			g.current.forEach((e) => {
				e();
			});
		});
		return v.current = e, p && e.observe(p), _.current.forEach((t) => {
			e.observe(t);
		}), () => {
			e.disconnect(), v.current = null;
		};
	}, [p]);
	let y = h((e) => (g.current.add(e), () => {
		g.current.delete(e);
	})), b = h((e) => (_.current.add(e), v.current?.observe(e), () => {
		_.current.delete(e), v.current?.unobserve(e);
	})), x = {
		orientation: c,
		tabActivationDirection: u
	}, S = {
		"aria-orientation": c === "vertical" ? "vertical" : void 0,
		role: "tablist"
	}, C = X.useMemo(() => ({
		activateOnFocus: n,
		registerIndicatorUpdateListener: y,
		registerTabResizeObserverElement: b,
		tabsListElement: p
	}), [
		n,
		y,
		b,
		p
	]);
	return /*#__PURE__*/ (0, Z.jsx)(Ae.Provider, {
		value: C,
		children: /*#__PURE__*/ (0, Z.jsx)(Ie, {
			render: a,
			className: r,
			style: o,
			state: x,
			refs: [t, m],
			props: [S, s],
			stateAttributesMapping: we,
			highlightedIndex: d,
			enableHomeAndEndKeys: !0,
			loopFocus: i,
			orientation: c,
			onHighlightedIndexChange: f,
			onMapChange: l,
			disabledIndices: q
		})
	});
}), Re = s(), ze = (e) => typeof e == "boolean" ? `${e}` : e === 0 ? "0" : e, Be = K, Ve = (e, t) => (n) => {
	if (t?.variants == null) return Be(e, n?.class, n?.className);
	let { variants: r, defaultVariants: i } = t, a = Object.keys(r).map((e) => {
		let t = n?.[e], a = i?.[e];
		if (t === null) return null;
		let o = ze(t) || ze(a);
		return r[e][o];
	}), o = n && Object.entries(n).reduce((e, t) => {
		let [n, r] = t;
		return r === void 0 || (e[n] = r), e;
	}, {});
	return Be(e, a, t?.compoundVariants?.reduce((e, t) => {
		let { class: n, className: r, ...a } = t;
		return Object.entries(a).every((e) => {
			let [t, n] = e;
			return Array.isArray(n) ? n.includes({
				...i,
				...o
			}[t]) : {
				...i,
				...o
			}[t] === n;
		}) ? [
			...e,
			n,
			r
		] : e;
	}, []), n?.class, n?.className);
};
// src/components/ui/tabs.tsx
function He({ className: e, orientation: t = "horizontal", ...n }) {
	return /* @__PURE__ */ (0, Z.jsx)(Te, {
		"data-slot": "tabs",
		"data-orientation": t,
		className: H("group/tabs flex gap-2 data-horizontal:flex-col", e),
		...n
	});
}
var Ue = Ve("group/tabs-list inline-flex w-fit items-center justify-center rounded-lg p-[3px] text-muted-foreground group-data-horizontal/tabs:h-8 group-data-vertical/tabs:h-fit group-data-vertical/tabs:flex-col data-[variant=line]:rounded-none", {
	variants: { variant: {
		default: "bg-muted",
		line: "gap-1 bg-transparent"
	} },
	defaultVariants: { variant: "default" }
});
function We({ className: e, variant: t = "default", ...n }) {
	return /* @__PURE__ */ (0, Z.jsx)(Le, {
		"data-slot": "tabs-list",
		"data-variant": t,
		className: H(Ue({ variant: t }), e),
		...n
	});
}
function Ge({ className: e, ...t }) {
	return /* @__PURE__ */ (0, Z.jsx)(Me, {
		"data-slot": "tabs-trigger",
		className: H("relative inline-flex h-[calc(100%-1px)] flex-1 items-center justify-center gap-1.5 rounded-md border border-transparent px-1.5 py-0.5 text-sm font-medium whitespace-nowrap text-foreground/60 transition-all group-data-vertical/tabs:w-full group-data-vertical/tabs:justify-start hover:text-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-1 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-50 has-data-[icon=inline-end]:pr-1 has-data-[icon=inline-start]:pl-1 aria-disabled:pointer-events-none aria-disabled:opacity-50 dark:text-muted-foreground dark:hover:text-foreground group-data-[variant=default]/tabs-list:data-active:shadow-sm group-data-[variant=line]/tabs-list:data-active:shadow-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4", "group-data-[variant=line]/tabs-list:bg-transparent group-data-[variant=line]/tabs-list:data-active:bg-transparent dark:group-data-[variant=line]/tabs-list:data-active:border-transparent dark:group-data-[variant=line]/tabs-list:data-active:bg-transparent", "data-active:bg-background data-active:text-foreground dark:data-active:border-input dark:data-active:bg-input/30 dark:data-active:text-foreground", "after:absolute after:bg-foreground after:opacity-0 after:transition-opacity group-data-horizontal/tabs:after:inset-x-0 group-data-horizontal/tabs:after:bottom-[-5px] group-data-horizontal/tabs:after:h-0.5 group-data-vertical/tabs:after:inset-y-0 group-data-vertical/tabs:after:-right-1 group-data-vertical/tabs:after:w-0.5 group-data-[variant=line]/tabs-list:data-active:after:opacity-100", e),
		...t
	});
}
// src/stock-detail.tsx
var Q = (e) => e.toFixed(2), $ = (e) => (e >= 0 ? "+" : "") + e.toFixed(2) + "%";
function Ke({ stock: e, bars: t, days: i, trades: o, snapshotDate: s }) {
	let c = X.useRef(null), l = X.useRef(null), u = n().rows.find((t) => t.symbol === e.symbol && t.plan && a(t)), [d, f] = X.useState(null), [p, m] = X.useState("");
	X.useEffect(() => {
		if (!c.current) return;
		let n = c.current, a = oe(n, {
			height: 300,
			autoSize: !0,
			layout: {
				background: {
					type: ce.Solid,
					color: "#ffffff"
				},
				textColor: "#7c8984",
				fontFamily: "-apple-system, BlinkMacSystemFont, PingFang SC, sans-serif",
				fontSize: 11,
				attributionLogo: !0
			},
			grid: {
				vertLines: { color: "#f4f6f3" },
				horzLines: { color: "#edf1ed" }
			},
			crosshair: { mode: ue.Normal },
			rightPriceScale: {
				borderVisible: !1,
				scaleMargins: {
					top: .15,
					bottom: .12
				}
			},
			timeScale: {
				borderVisible: !1,
				timeVisible: !1,
				rightOffset: 3
			},
			handleScale: {
				mouseWheel: !0,
				pinch: !0,
				axisPressedMouseMove: !0
			},
			handleScroll: {
				mouseWheel: !1,
				pressedMouseMove: !0,
				horzTouchDrag: !0,
				vertTouchDrag: !1
			}
		});
		l.current = a;
		let d = a.addSeries(le, {
			upColor: "#d55b54",
			downColor: "#15936e",
			borderUpColor: "#d55b54",
			borderDownColor: "#15936e",
			wickUpColor: "#d55b54",
			wickDownColor: "#15936e",
			priceLineVisible: !0,
			lastValueVisible: !0
		}), p = t.slice(-i);
		d.setData(p.map(([e, t, n, r, i]) => ({
			time: e,
			open: t,
			high: n,
			low: r,
			close: i
		})));
		let h = o.filter((e) => p.some((t) => t[0] === e.date)), g = /* @__PURE__ */ new Map();
		for (let e of h) {
			let t = e.date + ":" + e.side;
			g.set(t, [...g.get(t) || [], e]);
		}
		let _ = [...g.entries()].map(([e, t]) => {
			let n = t.reduce((e, t) => e + t.quantity, 0);
			return t.reduce((e, t) => e + t.price * t.quantity, 0) / n, {
				id: e,
				time: t[0].date,
				position: t[0].side === "BUY" ? "belowBar" : "aboveBar",
				color: t[0].side === "BUY" ? "#286dd8" : "#9b51c3",
				shape: t[0].side === "BUY" ? "arrowUp" : "arrowDown",
				text: t[0].side === "BUY" ? "买" : "卖"
			};
		});
		if (se(d, _), a.subscribeCrosshairMove((e) => {
			let t = String(e.hoveredInfo?.objectId ?? e.hoveredObjectId ?? ""), n = g.get(t);
			m(n ? n.map((e) => `${e.time} ${e.side === "BUY" ? "买入" : "卖出"} ${e.quantity}股 @ ${Q(e.price)}元`).join("；") : "");
		}), e.cost && e.cost > 0 && d.createPriceLine({
			price: e.cost,
			color: "#726599",
			lineWidth: 1,
			lineStyle: J.Dashed,
			axisLabelVisible: !0,
			title: "成本"
		}), u?.plan && u.tradeDate === s) for (let [e, t, n] of [[
			"减仓复核",
			u.plan.reduce,
			"#ba7143"
		], [
			"回补复核",
			u.plan.cover,
			"#347d68"
		]]) for (let i of r(t) || []) d.createPriceLine({
			price: i,
			color: n,
			lineWidth: 1,
			lineStyle: J.Dotted,
			title: e,
			axisLabelVisible: !1
		});
		e.technical && (d.createPriceLine({
			price: e.technical.low,
			color: "#219b79",
			lineWidth: 1,
			lineStyle: J.Dashed,
			axisLabelVisible: !0,
			title: "20日低"
		}), d.createPriceLine({
			price: e.technical.high,
			color: "#c2934b",
			lineWidth: 1,
			lineStyle: J.Dashed,
			axisLabelVisible: !0,
			title: "5日高"
		})), a.timeScale().fitContent();
		let v = new Map(p.map((e) => [e[0], e]));
		a.subscribeCrosshairMove((e) => {
			let t = typeof e.time == "string" ? e.time : "";
			f(v.get(t) ?? null);
		});
		let y = -1, b = 0, x = new ResizeObserver((e) => {
			let t = Math.round(e[0].contentRect.width);
			t === y || t <= 0 || (y = t, cancelAnimationFrame(b), b = requestAnimationFrame(() => {}));
		});
		return x.observe(n), () => {
			x.disconnect(), cancelAnimationFrame(b), l.current = null, a.remove();
		};
	}, [
		e,
		t,
		i,
		o,
		s,
		u?.plan?.reduce,
		u?.plan?.cover
	]);
	let h = d ?? t.at(-1);
	return /* @__PURE__ */ (0, Z.jsxs)(Z.Fragment, { children: [
		/* @__PURE__ */ (0, Z.jsxs)("div", {
			className: "sd-ohlc",
			"aria-live": "off",
			children: [
				/* @__PURE__ */ (0, Z.jsx)("span", { children: h[0] }),
				/* @__PURE__ */ (0, Z.jsxs)("span", { children: ["开 ", /* @__PURE__ */ (0, Z.jsx)("b", { children: Q(h[1]) })] }),
				/* @__PURE__ */ (0, Z.jsxs)("span", { children: ["高 ", /* @__PURE__ */ (0, Z.jsx)("b", { children: Q(h[2]) })] }),
				/* @__PURE__ */ (0, Z.jsxs)("span", { children: ["低 ", /* @__PURE__ */ (0, Z.jsx)("b", { children: Q(h[3]) })] }),
				/* @__PURE__ */ (0, Z.jsxs)("span", { children: ["收 ", /* @__PURE__ */ (0, Z.jsx)("b", { children: Q(h[4]) })] })
			]
		}),
		p && /* @__PURE__ */ (0, Z.jsx)("div", {
			className: "sd-trade-note",
			role: "status",
			children: p
		}),
		/* @__PURE__ */ (0, Z.jsx)("div", {
			className: "sd-chart",
			ref: c,
			"aria-label": `${e.name}前复权日K线，可拖动和缩放`,
			role: "img"
		}),
		/* @__PURE__ */ (0, Z.jsxs)("div", {
			className: "sd-chart-footer",
			children: [
				/* @__PURE__ */ (0, Z.jsx)("button", {
					type: "button",
					className: "sd-reset",
					onClick: () => l.current?.timeScale().fitContent(),
					children: "恢复图表范围"
				}),
				/* @__PURE__ */ (0, Z.jsxs)("span", { children: [
					/* @__PURE__ */ (0, Z.jsx)("i", { className: "sd-legend-support" }),
					"近20日低 ",
					/* @__PURE__ */ (0, Z.jsx)("i", { className: "sd-legend-pressure" }),
					"近5日高 ",
					/* @__PURE__ */ (0, Z.jsx)("span", {
						className: "sd-subtle",
						children: "· 红涨绿跌 · 拖动或缩放查看"
					})
				] }),
				/* @__PURE__ */ (0, Z.jsx)("a", {
					href: "https://www.tradingview.com/",
					target: "_blank",
					rel: "noopener noreferrer",
					children: "TradingView Lightweight Charts™ · © 2025 TradingView, Inc. ↗"
				})
			]
		})
	] });
}
function qe({ stock: e, snapshotDate: t, researchDate: n }) {
	let r = e.bookCases?.map((t) => ({
		name: t.name,
		low: e.bps * (t.bpsFactor ?? 1) * t.lo,
		high: e.bps * (t.bpsFactor ?? 1) * t.hi,
		formula: `每股净资产约 ${Q(e.bps)} 元 × ${((t.bpsFactor ?? 1) * 100).toFixed(0)}% × PB ${t.lo}–${t.hi} 倍（计算使用未取整数据）`,
		basis: t.basis
	})) ?? e.scenarios?.map(([t, n, r], i) => ({
		name: [
			"保守",
			"基准",
			"乐观"
		][i],
		low: t * n,
		high: t * r,
		formula: `EPS 约 ${Q(t)} 元 × PE ${n}–${r} 倍（计算使用未取整数据）`,
		basis: e.scenarioNotes?.[i] ?? ""
	})) ?? [], i = Math.max(e.price, ...r.map((e) => e.high)) * 1.08;
	return /* @__PURE__ */ (0, Z.jsxs)("section", {
		className: "sd-panel sd-valuation",
		"aria-labelledby": "sd-valuation-title",
		children: [
			/* @__PURE__ */ (0, Z.jsxs)("div", {
				className: "sd-section-heading",
				children: [/* @__PURE__ */ (0, Z.jsxs)("div", { children: [
					/* @__PURE__ */ (0, Z.jsx)("div", {
						className: "sd-overline",
						children: "SCENARIO ANALYSIS"
					}),
					/* @__PURE__ */ (0, Z.jsx)("h3", {
						id: "sd-valuation-title",
						children: "估值情景"
					}),
					/* @__PURE__ */ (0, Z.jsx)("p", { children: "2027年末压力测试 · 假设情景，不是目标价" })
				] }), /* @__PURE__ */ (0, Z.jsx)("span", {
					className: "sd-method",
					children: e.bookCases ? "PB 压力测试" : "EPS × PE 情景"
				})]
			}),
			/* @__PURE__ */ (0, Z.jsxs)("p", {
				className: "sd-case-note",
				children: [
					"研究复核：",
					n || "未记录",
					"；行情：",
					t,
					"。收入、利润率和估值倍数是研究假设，依据仍需补充，不能视为可靠预测或买卖价格；区间未计股息、概率及资金时间价值。"
				]
			}),
			e.bookCases && /* @__PURE__ */ (0, Z.jsxs)("p", {
				className: "sd-case-note",
				children: [
					e.caseBasis,
					" 以研究时每股净资产估算的快照 PB 约 ",
					Q(e.price / e.bps),
					" 倍；净资产及股本时点见估值依据。"
				]
			}),
			e.valuationContext && /* @__PURE__ */ (0, Z.jsxs)("details", {
				className: "sd-disclosure",
				children: [/* @__PURE__ */ (0, Z.jsx)("summary", { children: "查看历史估值、同行与经营依据" }), /* @__PURE__ */ (0, Z.jsx)("div", {
					className: "sd-evidence-grid",
					children: e.valuationContext.map((e) => /* @__PURE__ */ (0, Z.jsxs)("article", { children: [/* @__PURE__ */ (0, Z.jsx)("b", { children: e.label }), /* @__PURE__ */ (0, Z.jsx)("p", { children: e.text })] }, e.label))
				})]
			}),
			/* @__PURE__ */ (0, Z.jsx)("div", {
				className: "sd-scenario-grid",
				children: r.map((n, r) => /* @__PURE__ */ (0, Z.jsxs)("article", {
					className: `sd-scenario sd-scenario-${r}`,
					children: [
						/* @__PURE__ */ (0, Z.jsxs)("div", {
							className: "sd-case-title",
							children: [/* @__PURE__ */ (0, Z.jsxs)("span", {
								className: "sd-case-index",
								children: ["0", r + 1]
							}), /* @__PURE__ */ (0, Z.jsx)("b", { children: n.name })]
						}),
						/* @__PURE__ */ (0, Z.jsxs)("div", {
							className: "sd-case-price",
							children: [
								Q(n.low),
								" ",
								/* @__PURE__ */ (0, Z.jsx)("span", { children: "—" }),
								" ",
								Q(n.high),
								" ",
								/* @__PURE__ */ (0, Z.jsx)("small", { children: "元" })
							]
						}),
						/* @__PURE__ */ (0, Z.jsxs)("div", {
							className: "sd-case-relative",
							children: [
								"相对 ",
								t,
								" 收盘价 ",
								$((n.low / e.price - 1) * 100),
								" ~ ",
								$((n.high / e.price - 1) * 100)
							]
						}),
						/* @__PURE__ */ (0, Z.jsxs)("div", {
							className: "sd-case-rail",
							children: [/* @__PURE__ */ (0, Z.jsx)("span", { style: {
								left: `${n.low / i * 100}%`,
								width: `${(n.high - n.low) / i * 100}%`
							} }), /* @__PURE__ */ (0, Z.jsx)("i", {
								style: { left: `${e.price / i * 100}%` },
								title: `收盘价 ${Q(e.price)} 元`
							})]
						}),
						/* @__PURE__ */ (0, Z.jsx)("p", { children: n.formula }),
						n.basis && /* @__PURE__ */ (0, Z.jsx)("p", { children: n.basis })
					]
				}, n.name))
			}),
			/* @__PURE__ */ (0, Z.jsxs)("div", {
				className: "sd-case-key",
				children: [
					/* @__PURE__ */ (0, Z.jsxs)("span", { children: [/* @__PURE__ */ (0, Z.jsx)("i", {}), " 区间"] }),
					/* @__PURE__ */ (0, Z.jsxs)("span", { children: [
						/* @__PURE__ */ (0, Z.jsx)("b", {}),
						" 收盘价 ",
						Q(e.price),
						" 元"
					] }),
					/* @__PURE__ */ (0, Z.jsx)("span", { children: "竖线及区间使用同一比例尺" })
				]
			}),
			/* @__PURE__ */ (0, Z.jsxs)("details", {
				className: "sd-disclosure",
				children: [/* @__PURE__ */ (0, Z.jsxs)("summary", { children: [/* @__PURE__ */ (0, Z.jsxs)("span", { children: [/* @__PURE__ */ (0, Z.jsx)(ge, { size: 16 }), " 查看估值依据与限制"] }), /* @__PURE__ */ (0, Z.jsx)(W, { size: 16 })] }), /* @__PURE__ */ (0, Z.jsxs)("div", {
					className: "sd-disclosure-body",
					children: [
						/* @__PURE__ */ (0, Z.jsx)("p", { children: e.assumptions }),
						/* @__PURE__ */ (0, Z.jsx)("p", { children: e.evidenceNote }),
						/* @__PURE__ */ (0, Z.jsxs)("p", { children: [
							"近 20 日收盘区间 ",
							Q(e.recent20[0]),
							"–",
							Q(e.recent20[1]),
							" 元；近 60 日 ",
							Q(e.recent60[0]),
							"–",
							Q(e.recent60[1]),
							" 元。历史区间不是支撑或预测。"
						] }),
						e.bookCases && /* @__PURE__ */ (0, Z.jsxs)(Z.Fragment, { children: [/* @__PURE__ */ (0, Z.jsx)("p", { children: "以上是静态压力测试，每股净资产调整幅度及 PB 均为根据历史、同行和经营状况设定的情景假设，不代表合理估值或发生概率。亏损、减值、分红和股本变化均会改变结果。" }), /* @__PURE__ */ (0, Z.jsxs)("p", { children: [
							"按当前快照估算市值 ",
							Q(e.price * e.shareCapital / 1e8),
							" 亿元；按 20 倍市盈率反推需全年归母利润约 ",
							Q(e.price * e.shareCapital / 1e8 / 20),
							" 亿元，并非利润预测。"
						] })] })
					]
				})]
			})
		]
	});
}
function Je({ stock: e, snapshotDate: t }) {
	let n = e.technical;
	if (!n) return null;
	let r = [
		{
			name: "近期支撑",
			value: n.low,
			date: n.lowDate,
			note: "前20日最低",
			tone: "support"
		},
		{
			name: "关键支撑",
			value: n.low60,
			date: n.low60Date,
			note: "前60日最低",
			tone: "support"
		},
		{
			name: e.price > n.high ? "已突破近期高点" : "近期压力",
			value: n.high,
			date: n.highDate,
			note: "前5日最高",
			tone: "pressure"
		},
		{
			name: e.price > n.high20 ? "已突破20日高点" : "更远压力",
			value: n.high20,
			date: n.high20Date,
			note: "前20日最高",
			tone: "pressure"
		}
	];
	return /* @__PURE__ */ (0, Z.jsxs)("section", {
		className: "sd-panel",
		children: [
			/* @__PURE__ */ (0, Z.jsxs)("div", {
				className: "sd-section-heading",
				children: [/* @__PURE__ */ (0, Z.jsxs)("div", { children: [
					/* @__PURE__ */ (0, Z.jsx)("div", {
						className: "sd-overline",
						children: "PRICE LEVELS"
					}),
					/* @__PURE__ */ (0, Z.jsx)("h3", { children: "近期支撑与压力" }),
					/* @__PURE__ */ (0, Z.jsx)("p", { children: "基于收盘前历史高低点的观察位" })
				] }), /* @__PURE__ */ (0, Z.jsx)("span", {
					className: "sd-method",
					children: "前复权 · 元"
				})]
			}),
			/* @__PURE__ */ (0, Z.jsx)("div", {
				className: "sd-level-grid",
				children: r.map((t, n) => /* @__PURE__ */ (0, Z.jsxs)("div", {
					className: "sd-level",
					children: [
						/* @__PURE__ */ (0, Z.jsxs)("div", {
							className: "sd-level-top",
							children: [/* @__PURE__ */ (0, Z.jsxs)("span", { children: [/* @__PURE__ */ (0, Z.jsx)("i", { className: `sd-dot ${t.tone}` }), t.name] }), /* @__PURE__ */ (0, Z.jsx)("small", { children: t.note })]
						}),
						/* @__PURE__ */ (0, Z.jsxs)("div", {
							className: "sd-level-number",
							children: [
								Q(t.value),
								" ",
								/* @__PURE__ */ (0, Z.jsx)("small", { children: "元" })
							]
						}),
						/* @__PURE__ */ (0, Z.jsxs)("div", {
							className: "sd-level-bottom",
							children: [
								t.date,
								" · 相对收盘 ",
								$((t.value / e.price - 1) * 100)
							]
						})
					]
				}, n))
			}),
			/* @__PURE__ */ (0, Z.jsxs)("div", {
				className: "sd-level-context",
				children: [/* @__PURE__ */ (0, Z.jsx)("b", { children: "当前观察" }), /* @__PURE__ */ (0, Z.jsxs)("span", { children: [e.price < n.low ? "收盘已跌破近期低点，观察能否收复并连续站稳。" : "收盘在近期低点上方，观察回踩后能否止跌并收回该价。", " 反弹受阻时结合仓位复核；突破后观察能否站稳。"] })]
			}),
			/* @__PURE__ */ (0, Z.jsxs)("div", {
				className: "sd-indicators",
				children: [
					/* @__PURE__ */ (0, Z.jsxs)("span", { children: ["20 日均线 ", /* @__PURE__ */ (0, Z.jsx)("b", { children: Q(n.ma20) })] }),
					/* @__PURE__ */ (0, Z.jsxs)("span", { children: ["60 日均线 ", /* @__PURE__ */ (0, Z.jsx)("b", { children: Q(n.ma60) })] }),
					/* @__PURE__ */ (0, Z.jsxs)("span", { children: ["20 日量加权收盘均价 ", /* @__PURE__ */ (0, Z.jsx)("b", { children: Q(n.vwapClose) })] }),
					/* @__PURE__ */ (0, Z.jsxs)("span", { children: ["当日量 / 前20日均量 ", /* @__PURE__ */ (0, Z.jsxs)("b", { children: [Q(n.volumeRatio), " 倍"] })] })
				]
			}),
			/* @__PURE__ */ (0, Z.jsxs)("p", {
				className: "sd-fineprint",
				children: [
					"数据截至 ",
					t,
					" 收盘；高低点排除当日，均线与量价均价含当日。量加权收盘均价不是逐笔成交密集区或持仓成本；观察位并非保证支撑或自动交易信号。"
				]
			})
		]
	});
}
function Ye({ stock: e, bars: t, payload: n, onReady: r }) {
	let [i, a] = X.useState("60");
	X.useEffect(r, []);
	let o = (e.price / e.prev - 1) * 100, s = X.useMemo(() => (n.trades || []).filter((t) => t.symbol === e.symbol), [n.trades, e.symbol]), c = [
		...e.report ? [["公司季报", e.report]] : [],
		...e.annual ? [["公司年报", e.annual]] : [],
		...e.extra ? [e.extra] : [],
		...e.sources ?? []
	];
	return /* @__PURE__ */ (0, Z.jsxs)("div", {
		className: "stock-workspace",
		children: [
			/* @__PURE__ */ (0, Z.jsxs)("div", {
				className: "sd-hero",
				children: [/* @__PURE__ */ (0, Z.jsxs)("div", {
					className: "sd-identity",
					children: [
						/* @__PURE__ */ (0, Z.jsxs)("div", {
							className: "sd-overline",
							children: [
								"STOCK RESEARCH ",
								/* @__PURE__ */ (0, Z.jsx)("span", { children: " / " }),
								" ",
								e.symbol
							]
						}),
						/* @__PURE__ */ (0, Z.jsxs)("div", {
							className: "sd-name",
							children: [/* @__PURE__ */ (0, Z.jsx)("h2", { children: e.name }), /* @__PURE__ */ (0, Z.jsx)("span", { children: e.tag })]
						}),
						/* @__PURE__ */ (0, Z.jsx)("p", { children: e.role })
					]
				}), /* @__PURE__ */ (0, Z.jsxs)("div", {
					className: "sd-quote",
					children: [
						/* @__PURE__ */ (0, Z.jsxs)("small", { children: ["收盘价格 · ", n.snapshotDate] }),
						/* @__PURE__ */ (0, Z.jsxs)("div", { children: [
							/* @__PURE__ */ (0, Z.jsx)("strong", { children: Q(e.price) }),
							/* @__PURE__ */ (0, Z.jsx)("span", { children: " CNY" }),
							/* @__PURE__ */ (0, Z.jsxs)("b", {
								className: o >= 0 ? "up" : "down",
								children: [
									o >= 0 ? /* @__PURE__ */ (0, Z.jsx)(de, { size: 15 }) : /* @__PURE__ */ (0, Z.jsx)(me, { size: 15 }),
									" ",
									$(o)
								]
							})
						] }),
						/* @__PURE__ */ (0, Z.jsxs)("small", { children: [
							"收盘 ",
							e.time,
							" · 前复权"
						] })
					]
				})]
			}),
			/* @__PURE__ */ (0, Z.jsxs)("div", {
				className: "sd-metrics",
				children: [
					/* @__PURE__ */ (0, Z.jsxs)("div", { children: [
						/* @__PURE__ */ (0, Z.jsx)("small", { children: "综合持有排序" }),
						/* @__PURE__ */ (0, Z.jsxs)("strong", { children: [
							/* @__PURE__ */ (0, Z.jsxs)("em", { children: ["#", e.holdingRank] }),
							" / ",
							n.stocks.length
						] }),
						/* @__PURE__ */ (0, Z.jsx)("span", { children: "2–3 年持有视角" })
					] }),
					/* @__PURE__ */ (0, Z.jsxs)("div", { children: [
						/* @__PURE__ */ (0, Z.jsx)("small", { children: e.quantityScope === "ordinary_partial" ? "普通账户股数" : "持有股数" }),
						/* @__PURE__ */ (0, Z.jsxs)("strong", { children: [
							e.shares === null ? "待核验" : e.shares.toLocaleString(),
							" ",
							e.shares !== null && /* @__PURE__ */ (0, Z.jsx)("em", {
								className: "sd-unit",
								children: "股"
							})
						] }),
						/* @__PURE__ */ (0, Z.jsxs)("span", { children: [e.positionNote || "数量以记录为准", e.positionDate && ` · ${e.positionDate}`] })
					] }),
					/* @__PURE__ */ (0, Z.jsxs)("div", { children: [
						/* @__PURE__ */ (0, Z.jsx)("small", { children: "证券占比" }),
						/* @__PURE__ */ (0, Z.jsx)("strong", { children: e.weight === null ? "待核" : Q(e.weight) + "%" }),
						/* @__PURE__ */ (0, Z.jsx)("span", { children: "账户不完整，暂不计算" })
					] }),
					/* @__PURE__ */ (0, Z.jsxs)("div", { children: [
						/* @__PURE__ */ (0, Z.jsx)("small", { children: "券商显示成本" }),
						/* @__PURE__ */ (0, Z.jsx)("strong", { children: e.cost === null ? "待核验" : e.cost.toFixed(4) + " 元" }),
						/* @__PURE__ */ (0, Z.jsx)("span", { children: "不影响持有价值排序" })
					] })
				]
			}),
			/* @__PURE__ */ (0, Z.jsxs)("div", {
				className: "sd-thesis",
				children: [/* @__PURE__ */ (0, Z.jsx)("div", {
					className: "sd-thesis-mark",
					children: /* @__PURE__ */ (0, Z.jsx)(be, { size: 19 })
				}), /* @__PURE__ */ (0, Z.jsxs)("div", { children: [
					/* @__PURE__ */ (0, Z.jsx)("span", { children: "持有判断" }),
					/* @__PURE__ */ (0, Z.jsx)("p", { children: e.holdingReason }),
					/* @__PURE__ */ (0, Z.jsxs)("p", {
						className: "sd-thesis-meta",
						children: [
							"研究复核：",
							n.researchDate || n.snapshotDate,
							" · 综合经营质量、盈利与现金流、成长、估值和风险；历史估值及同行比较证据有限。以下复核条件变化时重新判断。"
						]
					})
				] })]
			}),
			/* @__PURE__ */ (0, Z.jsxs)("section", {
				className: "sd-panel sd-chart-panel",
				children: [
					/* @__PURE__ */ (0, Z.jsxs)("div", {
						className: "sd-section-heading sd-chart-heading",
						children: [/* @__PURE__ */ (0, Z.jsxs)("div", { children: [
							/* @__PURE__ */ (0, Z.jsx)("div", {
								className: "sd-overline",
								children: "PRICE HISTORY"
							}),
							/* @__PURE__ */ (0, Z.jsxs)("h3", { children: ["价格走势 ", /* @__PURE__ */ (0, Z.jsx)("span", { children: "日 K 线" })] }),
							/* @__PURE__ */ (0, Z.jsxs)("p", { children: [
								"长桥前复权 · ",
								t.slice(-Number(i))[0][0],
								" 至 ",
								n.snapshotDate
							] })
						] }), /* @__PURE__ */ (0, Z.jsx)(He, {
							value: i,
							onValueChange: (e) => {
								e && a(String(e));
							},
							children: /* @__PURE__ */ (0, Z.jsx)(We, {
								className: "sd-range-list",
								"aria-label": "K 线时间范围",
								children: [
									"30",
									"60",
									"120"
								].map((e) => /* @__PURE__ */ (0, Z.jsxs)(Ge, {
									value: e,
									className: "sd-range-tab",
									children: [e, " 日"]
								}, e))
							})
						})]
					}),
					/* @__PURE__ */ (0, Z.jsx)(Ke, {
						stock: e,
						bars: t,
						days: Number(i),
						trades: s,
						snapshotDate: n.snapshotDate
					}),
					/* @__PURE__ */ (0, Z.jsxs)("details", {
						className: "sd-trades",
						children: [
							/* @__PURE__ */ (0, Z.jsxs)("summary", { children: [
								"截图成交记录 · ",
								s.length,
								" 笔"
							] }),
							/* @__PURE__ */ (0, Z.jsx)("p", { children: n.tradeCoverage || "暂无可核对的成交记录；不代表没有交易。" }),
							s.map((e, t) => /* @__PURE__ */ (0, Z.jsxs)("p", { children: [
								e.date,
								" ",
								e.time,
								" · ",
								e.side === "SELL" ? "卖出" : "买入",
								" ",
								e.quantity,
								" 股 · ",
								Q(e.price),
								" 元 · ",
								e.source
							] }, t)),
							/* @__PURE__ */ (0, Z.jsx)("p", { children: "箭头只标出成交日和方向。历史成交原价与前复权日线可能存在差异。" })
						]
					})
				]
			}),
			/* @__PURE__ */ (0, Z.jsx)(qe, {
				stock: e,
				snapshotDate: n.snapshotDate,
				researchDate: n.researchDate
			}),
			/* @__PURE__ */ (0, Z.jsx)(Je, {
				stock: e,
				snapshotDate: n.snapshotDate
			}),
			/* @__PURE__ */ (0, Z.jsxs)("section", {
				className: "sd-panel sd-research",
				children: [
					/* @__PURE__ */ (0, Z.jsx)("div", {
						className: "sd-section-heading",
						children: /* @__PURE__ */ (0, Z.jsxs)("div", { children: [
							/* @__PURE__ */ (0, Z.jsx)("div", {
								className: "sd-overline",
								children: "RESEARCH NOTES"
							}),
							/* @__PURE__ */ (0, Z.jsx)("h3", { children: "经营与复核" }),
							/* @__PURE__ */ (0, Z.jsx)("p", { children: "保留原研究结论和信息来源" })
						] })
					}),
					/* @__PURE__ */ (0, Z.jsxs)("div", {
						className: "sd-research-grid",
						children: [/* @__PURE__ */ (0, Z.jsxs)("article", { children: [/* @__PURE__ */ (0, Z.jsx)("h4", { children: "经营概况" }), /* @__PURE__ */ (0, Z.jsx)("p", { children: e.facts })] }), /* @__PURE__ */ (0, Z.jsxs)("article", { children: [
							/* @__PURE__ */ (0, Z.jsx)("h4", { children: "下一次复核" }),
							/* @__PURE__ */ (0, Z.jsx)("p", { children: e.check }),
							/* @__PURE__ */ (0, Z.jsx)("p", {
								className: "sd-subtle",
								children: e.invalidate
							})
						] })]
					}),
					/* @__PURE__ */ (0, Z.jsxs)("div", {
						className: "sd-source-row",
						children: [/* @__PURE__ */ (0, Z.jsx)("span", { children: "资料来源" }), c.filter(([, e]) => e?.startsWith("https://")).map(([e, t], n) => /* @__PURE__ */ (0, Z.jsxs)("a", {
							href: t,
							target: "_blank",
							rel: "noopener noreferrer",
							children: [e, /* @__PURE__ */ (0, Z.jsx)(ve, { size: 13 })]
						}, n))]
					})
				]
			})
		]
	});
}
// src/holdings-app.tsx
function Xe() {
	o(document.querySelector("#map-import"), !1, (e) => window.renderHoldings(e));
	let e = document.querySelector("#map-report"), t, n, r = !1, i = () => {
		if (e?.querySelector("#map-stock-detail") && !e.querySelector(".ds-held-root")) {
			let t = document.createElement("div");
			t.className = "ds-held-root", e.prepend(t), (0, Re.createRoot)(t).render(/* @__PURE__ */ (0, Z.jsx)(fe, {}));
		}
		if (!r && e?.querySelector("#map-stock-detail")) {
			r = !0;
			let t = new URLSearchParams(location.search).get("stock");
			if (t) {
				let n = (JSON.parse(document.querySelector("#holdings-map-data")?.textContent || "{}").stocks || []).findIndex((e) => e.symbol === t);
				requestAnimationFrame(n >= 0 ? () => {
					e.querySelector("[data-stock-index=\"" + n + "\"]")?.click(), e.querySelector("#map-stock-detail")?.scrollIntoView();
				} : () => e.querySelector("#map-etfs")?.scrollIntoView());
			}
		}
		n && !n.isConnected && (t?.unmount(), t = void 0, n = void 0);
		let i = e?.querySelector("#map-stock-detail"), a = e?.querySelector("[data-stock-index][aria-pressed=\"true\"]"), o = document.querySelector("#holdings-map-data");
		if (i && a && o && !i.querySelector(".stock-workspace-mount")) try {
			let e = JSON.parse(o.textContent || ""), r = e.stocks[Number(a.dataset.stockIndex)], s = e.history[r.symbol];
			if (r && Array.isArray(s) && s.length) {
				let a = Array.from(i.children), o = document.createElement("div");
				o.className = "stock-workspace-mount", i.append(o), n = o, t = (0, Re.createRoot)(o), t.render(/* @__PURE__ */ (0, Z.jsx)(Ye, {
					stock: r,
					bars: s,
					payload: e,
					onReady: () => {
						o.isConnected && a.forEach((e) => {
							e.hidden = !0;
						});
					}
				}));
			}
		} catch {}
		let s = e?.querySelector("select[aria-label=\"股票排序方式\"]");
		if (s && !s.dataset.enhanced) {
			s.dataset.enhanced = "true";
			let e = Array.from(s.options).map((e) => ({
				value: e.value,
				label: e.text
			})), t = document.createElement("span");
			t.className = "workspace-sort-control", s.after(t), s.classList.add("workspace-native-select"), s.setAttribute("aria-hidden", "true"), s.tabIndex = -1, (0, Re.createRoot)(t).render(/* @__PURE__ */ (0, Z.jsxs)(ee, {
				value: s.value,
				items: e,
				onValueChange: (e) => {
					e && e !== s.value && (s.value = e, s.dispatchEvent(new Event("change", { bubbles: !0 })));
				},
				children: [/* @__PURE__ */ (0, Z.jsx)(L, {
					"aria-label": "股票排序方式",
					className: "workspace-select-trigger",
					children: /* @__PURE__ */ (0, Z.jsx)(A, {})
				}), /* @__PURE__ */ (0, Z.jsx)(V, {
					className: "workspace-select-menu",
					children: e.map((e) => /* @__PURE__ */ (0, Z.jsx)(G, {
						value: e.value,
						children: e.label
					}, e.value))
				})]
			}));
		}
		let c = e?.querySelector(".map-shortcuts");
		c && !c.dataset.enhanced && (c.dataset.enhanced = "true", c.querySelectorAll("a").forEach((e) => {
			e.classList.add("workspace-shortcut");
			let t = document.createElement("span");
			t.textContent = "↗", t.setAttribute("aria-hidden", "true"), e.append(t);
		}));
	};
	e && new MutationObserver(i).observe(e, {
		childList: !0,
		subtree: !0
	}), i();
}
export { Xe as holdingsApp };
