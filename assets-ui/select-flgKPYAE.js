import { n as e, t } from "./rolldown-runtime-CYdcPHCu.js";
import { P as n, t as r } from "./jsx-runtime-BrO8z7I2.js";
import { n as i } from "./client-kuQSsi6O.js";
import { t as a } from "./createLucideIcon-CPzdrEcD.js";
import { t as o } from "./check-CcNdTyRW.js";
// node_modules/lucide-react/dist/esm/icons/chevron-down.mjs
var s = {
	name: "chevron-down",
	size: 24,
	node: [["path", {
		d: "m6 9 6 6 6-6",
		key: "qrunsl"
	}]]
};
s.node;
var c = a(s), l = {
	name: "chevron-up",
	size: 24,
	node: [["path", {
		d: "m18 15-6-6-6 6",
		key: "153udz"
	}]]
};
l.node;
var u = a(l), d = /* @__PURE__ */ e(n(), 1), f = {
	clipPath: "inset(50%)",
	overflow: "hidden",
	whiteSpace: "nowrap",
	border: 0,
	padding: 0,
	width: 1,
	height: 1,
	margin: -1
}, p = {
	...f,
	position: "fixed",
	margin: 0,
	top: 0,
	left: 0
}, m = {
	...f,
	position: "absolute"
}, h = {};
function g(e, t) {
	let n = d.useRef(h);
	return n.current === h && (n.current = e(t)), n;
}
// node_modules/@base-ui/utils/useMergedRefs.mjs
function _(e, t, n, r) {
	let i = g(y).current;
	return b(i, e, t, n, r) && S(i, [
		e,
		t,
		n,
		r
	]), i.callback;
}
function v(e) {
	let t = g(y).current;
	return x(t, e) && S(t, e), t.callback;
}
function y() {
	return {
		callback: null,
		cleanup: null,
		refs: []
	};
}
function b(e, t, n, r, i) {
	return e.refs[0] !== t || e.refs[1] !== n || e.refs[2] !== r || e.refs[3] !== i;
}
function x(e, t) {
	return e.refs.length !== t.length || e.refs.some((e, n) => e !== t[n]);
}
function S(e, t) {
	e.refs = t, e.callback = t.every((e) => e == null) ? null : (n) => {
		if (e.cleanup &&= (e.cleanup(), null), n != null) {
			let r = Array(t.length).fill(null);
			for (let e = 0; e < t.length; e += 1) {
				let i = t[e];
				if (i != null) switch (typeof i) {
					case "function": {
						let t = i(n);
						typeof t == "function" && (r[e] = t);
						break;
					}
					case "object": i.current = n;
				}
			}
			e.cleanup = () => {
				for (let e = 0; e < t.length; e += 1) {
					let n = t[e];
					if (n != null) switch (typeof n) {
						case "function": {
							let t = r[e];
							typeof t == "function" ? t() : n(null);
							break;
						}
						case "object": n.current = null;
					}
				}
			};
		}
	};
}
// node_modules/@base-ui/utils/useOnFirstRender.mjs
var C = /* @__PURE__ */ e(i(), 1), w = r();
function T(e) {
	let t = d.useRef(!0);
	t.current && (t.current = !1, e());
}
// node_modules/@base-ui/utils/usePreviousValue.mjs
function E(e) {
	let [t, n] = d.useState({
		current: e,
		previous: null
	});
	return Object.is(e, t.current) || n({
		current: e,
		previous: t.current
	}), t.previous;
}
// node_modules/@base-ui/utils/isElementDisabled.mjs
function D(e) {
	return e == null || e.hasAttribute("disabled") || e.getAttribute("aria-disabled") === "true";
}
// node_modules/@base-ui/utils/useControlled.mjs
function O({ controlled: e, default: t, name: n, state: r = "value" }) {
	let { current: i } = d.useRef(e !== void 0), [a, o] = d.useState(() => t);
	return [i && e !== void 0 ? e : a, d.useCallback((e) => {
		i || o(e);
	}, [])];
}
var k = typeof document < "u" ? d.useLayoutEffect : () => {}, A = { ...d }, j = A.useInsertionEffect, M = j && j !== A.useLayoutEffect ? j : (e) => e();
function N(e) {
	let t = g(P).current;
	return t.next = e, M(t.effect), t.trampoline;
}
function P() {
	let e = {
		next: void 0,
		callback: F,
		trampoline: (...t) => e.callback?.(...t),
		effect: () => {
			e.callback = e.next;
		}
	};
	return e;
}
function F() {}
// node_modules/@base-ui/utils/useValueAsRef.mjs
function I(e) {
	let t = g(L, e).current;
	return t.next = e, k(t.effect), t;
}
function L(e) {
	let t = {
		current: e,
		next: e,
		effect: () => {
			t.current = t.next;
		}
	};
	return t;
}
// node_modules/@base-ui/utils/formatErrorMessage.mjs
function R(e, t) {
	return function(n, ...r) {
		let i = new URL(e);
		return i.searchParams.set("code", n.toString()), r.forEach((e) => i.searchParams.append("args[]", e)), `${t} error #${n}; visit ${i} for the full message.`;
	};
}
var z = R("https://base-ui.com/production-error", "Base UI"), B = /* @__PURE__ */ t(((e) => {
	var t = n();
	function r(e, t) {
		return e === t && (e !== 0 || 1 / e == 1 / t) || e !== e && t !== t;
	}
	var i = typeof Object.is == "function" ? Object.is : r, a = t.useState, o = t.useEffect, s = t.useLayoutEffect, c = t.useDebugValue;
	function l(e, t) {
		var n = t(), r = a({ inst: {
			value: n,
			getSnapshot: t
		} }), i = r[0].inst, l = r[1];
		return s(function() {
			i.value = n, i.getSnapshot = t, u(i) && l({ inst: i });
		}, [
			e,
			n,
			t
		]), o(function() {
			return u(i) && l({ inst: i }), e(function() {
				u(i) && l({ inst: i });
			});
		}, [e]), c(n), n;
	}
	function u(e) {
		var t = e.getSnapshot;
		e = e.value;
		try {
			var n = t();
			return !i(e, n);
		} catch {
			return !0;
		}
	}
	function d(e, t) {
		return t();
	}
	var f = typeof window > "u" || window.document === void 0 || window.document.createElement === void 0 ? d : l;
	e.useSyncExternalStore = t.useSyncExternalStore === void 0 ? f : t.useSyncExternalStore;
})), V = /* @__PURE__ */ t(((e, t) => {
	t.exports = B();
})), H = /* @__PURE__ */ t(((e) => {
	var t = n(), r = V();
	function i(e, t) {
		return e === t && (e !== 0 || 1 / e == 1 / t) || e !== e && t !== t;
	}
	var a = typeof Object.is == "function" ? Object.is : i, o = r.useSyncExternalStore, s = t.useRef, c = t.useEffect, l = t.useMemo, u = t.useDebugValue;
	e.useSyncExternalStoreWithSelector = function(e, t, n, r, i) {
		var d = s(null);
		if (d.current === null) {
			var f = {
				hasValue: !1,
				value: null
			};
			d.current = f;
		} else f = d.current;
		d = l(function() {
			function e(e) {
				if (!o) {
					if (o = !0, s = e, e = r(e), i !== void 0 && f.hasValue) {
						var t = f.value;
						if (i(t, e)) return c = t;
					}
					return c = e;
				}
				if (t = c, a(s, e)) return t;
				var n = r(e);
				return i !== void 0 && i(t, n) ? (s = e, t) : (s = e, c = n);
			}
			var o = !1, s, c, l = n === void 0 ? null : n;
			return [function() {
				return e(t());
			}, l === null ? void 0 : function() {
				return e(l());
			}];
		}, [
			t,
			n,
			r,
			i
		]);
		var p = o(e, d[0], d[1]);
		return c(function() {
			f.hasValue = !0, f.value = p;
		}, [p]), u(p), p;
	};
})), ee = /* @__PURE__ */ t(((e, t) => {
	t.exports = H();
})), te = V(), U = ee(), W = 19;
function ne(e) {
	return W >= e;
}
// node_modules/@base-ui/utils/fastHooks.mjs
var re = [], ie = void 0;
function ae() {
	return ie;
}
function G(e) {
	re.push(e);
}
// node_modules/@base-ui/utils/store/useStore.mjs
var oe = ne(19) ? le : ue;
function se(e, t, n, r, i) {
	return oe(e, t, n, r, i);
}
function ce(e, t, n, r, i) {
	let a = d.useCallback(() => t(e.getSnapshot(), n, r, i), [
		e,
		t,
		n,
		r,
		i
	]);
	return (0, te.useSyncExternalStore)(e.subscribe, a, a);
}
G({
	before(e) {
		e.syncIndex = 0, e.didInitialize || (e.syncTick = 1, e.syncHooks = [], e.didChangeStore = !0, e.getSnapshot = () => {
			let t = !1;
			for (let n = 0; n < e.syncHooks.length; n += 1) {
				let r = e.syncHooks[n], i = r.selector(r.store.state, r.a1, r.a2, r.a3);
				Object.is(r.value, i) || (t = !0, r.value = i);
			}
			return t && (e.syncTick += 1), e.syncTick;
		});
	},
	after(e) {
		e.syncHooks.length > 0 && (e.didChangeStore && (e.didChangeStore = !1, e.subscribe = (t) => {
			let n = /* @__PURE__ */ new Set();
			for (let t of e.syncHooks) n.add(t.store);
			let r = [];
			for (let e of n) r.push(e.subscribe(t));
			return () => {
				for (let e of r) e();
			};
		}), (0, te.useSyncExternalStore)(e.subscribe, e.getSnapshot, e.getSnapshot));
	}
});
function le(e, t, n, r, i) {
	let a = ae();
	if (!a) return ce(e, t, n, r, i);
	let o = a.syncIndex;
	a.syncIndex += 1;
	let s;
	return a.didInitialize ? (s = a.syncHooks[o], s.store === e && s.selector === t && Object.is(s.a1, n) && Object.is(s.a2, r) && Object.is(s.a3, i) || (s.store !== e && (a.didChangeStore = !0), s.store = e, s.selector = t, s.a1 = n, s.a2 = r, s.a3 = i, s.value = t(e.getSnapshot(), n, r, i))) : (s = {
		store: e,
		selector: t,
		a1: n,
		a2: r,
		a3: i,
		value: t(e.getSnapshot(), n, r, i)
	}, a.syncHooks.push(s)), s.value;
}
function ue(e, t, n, r, i) {
	return (0, U.useSyncExternalStoreWithSelector)(e.subscribe, e.getSnapshot, e.getSnapshot, (e) => t(e, n, r, i));
}
// node_modules/@base-ui/utils/store/Store.mjs
var de = class {
	static create(e) {
		return new this(e);
	}
	constructor(e) {
		this.state = e, this.listeners = /* @__PURE__ */ new Set(), this.updateTick = 0;
	}
	subscribe = (e) => (this.listeners.add(e), () => {
		this.listeners.delete(e);
	});
	getSnapshot = () => this.state;
	setState(e) {
		if (this.state === e) return;
		this.state = e, this.updateTick += 1;
		let t = this.updateTick;
		for (let n of this.listeners) {
			if (t !== this.updateTick) return;
			n(e);
		}
	}
	update(e) {
		for (let t in e) if (!Object.is(this.state[t], e[t])) {
			this.setState({
				...this.state,
				...e
			});
			return;
		}
	}
	set(e, t) {
		Object.is(this.state[e], t) || this.setState({
			...this.state,
			[e]: t
		});
	}
	notifyAll() {
		let e = { ...this.state };
		this.setState(e);
	}
	use(e, t, n, r) {
		return se(this, e, t, n, r);
	}
};
// node_modules/@base-ui/utils/empty.mjs
function fe() {}
var pe = Object.freeze([]), me = Object.freeze({}), he = class extends de {
	constructor(e, t = {}, n) {
		super(e), this.context = t, this.selectors = n;
	}
	useSyncedValue(e, t) {
		d.useDebugValue(e);
		let n = this;
		k(() => {
			n.state[e] !== t && n.set(e, t);
		}, [
			n,
			e,
			t
		]);
	}
	useSyncedValueWithCleanup(e, t) {
		let n = this;
		k(() => (n.state[e] !== t && n.set(e, t), () => {
			n.set(e, void 0);
		}), [
			n,
			e,
			t
		]);
	}
	useSyncedValues(e) {
		let t = this;
		k(() => {
			t.update(e);
		}, [t, ...Object.values(e)]);
	}
	useControlledProp(e, t) {
		d.useDebugValue(e);
		let n = this, r = t !== void 0;
		k(() => {
			r && !Object.is(n.state[e], t) && n.setState({
				...n.state,
				[e]: t
			});
		}, [
			n,
			e,
			t,
			r
		]);
	}
	select(e, t, n, r) {
		let i = this.selectors[e];
		return i(this.state, t, n, r);
	}
	useState(e, t, n, r) {
		return d.useDebugValue(e), se(this, this.selectors[e], t, n, r);
	}
	useContextCallback(e, t) {
		d.useDebugValue(e);
		let n = N(t ?? fe);
		this.context[e] = n;
	}
	useStateSetter(e) {
		let t = d.useRef(void 0);
		return t.current === void 0 && (t.current = (t) => {
			this.set(e, t);
		}), t.current;
	}
	observe(e, t) {
		let n;
		n = typeof e == "function" ? e : this.selectors[e];
		let r = n(this.state);
		return t(r, r, this), this.subscribe((e) => {
			let i = n(e);
			if (!Object.is(r, i)) {
				let e = r;
				r = i, t(i, e, this);
			}
		});
	}
};
// node_modules/@floating-ui/utils/dist/floating-ui.utils.dom.mjs
function ge() {
	return typeof window < "u";
}
function K(e) {
	return ye(e) ? (e.nodeName || "").toLowerCase() : "#document";
}
function _e(e) {
	var t;
	return (e == null || (t = e.ownerDocument) == null ? void 0 : t.defaultView) || window;
}
function ve(e) {
	return ((ye(e) ? e.ownerDocument : e.document) || window.document)?.documentElement;
}
function ye(e) {
	return ge() ? e instanceof Node || e instanceof _e(e).Node : !1;
}
function be(e) {
	return ge() ? e instanceof Element || e instanceof _e(e).Element : !1;
}
function q(e) {
	return ge() ? e instanceof HTMLElement || e instanceof _e(e).HTMLElement : !1;
}
function xe(e) {
	return !ge() || typeof ShadowRoot > "u" ? !1 : e instanceof ShadowRoot || e instanceof _e(e).ShadowRoot;
}
function Se(e) {
	let { overflow: t, overflowX: n, overflowY: r, display: i } = Ne(e);
	return /auto|scroll|overlay|hidden|clip/.test(t + r + n) && i !== "inline" && i !== "contents";
}
function Ce(e) {
	return /^(table|td|th)$/.test(K(e));
}
function we(e) {
	try {
		if (e.matches(":popover-open")) return !0;
	} catch {}
	try {
		return e.matches(":modal");
	} catch {
		return !1;
	}
}
var Te = /transform|translate|scale|rotate|perspective|filter/, Ee = /paint|layout|strict|content/, De = (e) => !!e && e !== "none", Oe;
function ke(e) {
	let t = be(e) ? Ne(e) : e;
	return De(t.transform) || De(t.translate) || De(t.scale) || De(t.rotate) || De(t.perspective) || !je() && (De(t.backdropFilter) || De(t.filter)) || Te.test(t.willChange || "") || Ee.test(t.contain || "");
}
function Ae(e) {
	let t = Fe(e);
	for (; q(t) && !Me(t);) {
		if (ke(t)) return t;
		if (we(t)) return null;
		t = Fe(t);
	}
	return null;
}
function je() {
	return Oe ??= typeof CSS < "u" && CSS.supports && CSS.supports("-webkit-backdrop-filter", "none"), Oe;
}
function Me(e) {
	return /^(html|body|#document)$/.test(K(e));
}
function Ne(e) {
	return _e(e).getComputedStyle(e);
}
function Pe(e) {
	return be(e) ? {
		scrollLeft: e.scrollLeft,
		scrollTop: e.scrollTop
	} : {
		scrollLeft: e.scrollX,
		scrollTop: e.scrollY
	};
}
function Fe(e) {
	if (K(e) === "html") return e;
	let t = e.assignedSlot || e.parentNode || xe(e) && e.host || ve(e);
	return xe(t) ? t.host : t;
}
function Ie(e) {
	let t = Fe(e);
	return Me(t) ? (e.ownerDocument || e).body : q(t) && Se(t) ? t : Ie(t);
}
function Le(e, t, n) {
	t === void 0 && (t = []), n === void 0 && (n = !0);
	let r = Ie(e), i = r === e.ownerDocument?.body, a = _e(r);
	if (i) {
		let e = Re(a);
		return t.concat(a, a.visualViewport || [], Se(r) ? r : [], e && n ? Le(e) : []);
	}
	return t.concat(r, Le(r, [], n));
}
function Re(e) {
	return e.parent && Object.getPrototypeOf(e.parent) ? e.frameElement : null;
}
// node_modules/@base-ui/utils/mergeCleanups.mjs
function ze(...e) {
	return () => {
		for (let t = 0; t < e.length; t += 1) {
			let n = e[t];
			n && n();
		}
	};
}
// node_modules/@base-ui/utils/owner.mjs
function J(e) {
	return e?.ownerDocument || document;
}
// node_modules/@base-ui/utils/addEventListener.mjs
function Y(e, t, n, r) {
	return e.addEventListener(t, n, r), () => {
		e.removeEventListener(t, n, r);
	};
}
// node_modules/@base-ui/utils/useForcedRerendering.mjs
function Be() {
	let [, e] = d.useState({});
	return d.useCallback(() => {
		e({});
	}, []);
}
// node_modules/@base-ui/utils/useOnMount.mjs
function Ve(e) {
	d.useEffect(e, pe);
}
// node_modules/@base-ui/utils/useAnimationFrame.mjs
var He = null;
globalThis.requestAnimationFrame;
var Ue = new class {
	callbacks = [];
	callbacksCount = 0;
	nextId = 1;
	startId = 1;
	isScheduled = !1;
	tick = (e) => {
		this.isScheduled = !1;
		let t = this.callbacks, n = this.callbacksCount;
		if (this.callbacks = [], this.callbacksCount = 0, this.startId = this.nextId, n > 0) for (let n = 0; n < t.length; n += 1) t[n]?.(e);
	};
	request(e) {
		let t = this.nextId;
		return this.nextId += 1, this.callbacks.push(e), this.callbacksCount += 1, this.isScheduled ||= (requestAnimationFrame(this.tick), !0), t;
	}
	cancel(e) {
		let t = e - this.startId;
		t < 0 || t >= this.callbacks.length || this.callbacks[t] !== null && (this.callbacks[t] = null, --this.callbacksCount);
	}
}(), We = class e {
	static create() {
		return new e();
	}
	static request(e) {
		return Ue.request(e);
	}
	static cancel(e) {
		return Ue.cancel(e);
	}
	currentId = He;
	request(e) {
		this.cancel(), this.currentId = Ue.request(() => {
			this.currentId = He, e();
		});
	}
	cancel = () => {
		this.currentId !== He && (Ue.cancel(this.currentId), this.currentId = He);
	};
	disposeEffect = () => this.cancel;
};
function Ge() {
	let e = g(We.create).current;
	return Ve(e.disposeEffect), e;
}
// node_modules/@base-ui/utils/useTimeout.mjs
var Ke = 0, qe = class e {
	static create() {
		return new e();
	}
	currentId = Ke;
	start(e, t) {
		this.clear(), this.currentId = setTimeout(() => {
			this.currentId = Ke, t();
		}, e);
	}
	isStarted() {
		return this.currentId !== Ke;
	}
	clear = () => {
		this.currentId !== Ke && (clearTimeout(this.currentId), this.currentId = Ke);
	};
	disposeEffect = () => this.clear;
};
function Je() {
	let e = g(qe.create).current;
	return Ve(e.disposeEffect), e;
}
// node_modules/@base-ui/utils/platform/shared.mjs
function Ye() {
	return typeof navigator > "u" ? {
		userAgent: "",
		platform: "",
		maxTouchPoints: 0
	} : {
		userAgent: navigator.userAgent,
		platform: navigator.platform ?? "",
		maxTouchPoints: navigator.maxTouchPoints ?? 0
	};
}
var { userAgent: Xe, platform: Ze, maxTouchPoints: Qe } = Ye(), $e = Xe.toLowerCase(), et = Ze.toLowerCase(), tt = /^i(os$|p)/.test(et) || et === "macintel" && Qe > 1, nt = "android", rt = et === nt || $e.includes(nt), it = !tt && et.startsWith("mac");
et.startsWith("win"), !rt && /^(linux|chrome os)/.test(et);
var at = it || tt, ot = typeof CSS < "u" && !!CSS.supports?.("-webkit-backdrop-filter:none");
!ot && $e.includes("firefox"), !ot && $e.includes("chrom");
// node_modules/@base-ui/utils/platform/screen-reader.mjs
var st = at, ct = /jsdom|happydom/.test($e);
// node_modules/@base-ui/react/floating-ui-react/utils/event.mjs
function lt(e) {
	e.preventDefault(), e.stopPropagation();
}
function ut(e) {
	return "nativeEvent" in e;
}
function dt(e) {
	return e.pointerType === "" && e.isTrusted ? !0 : rt && e.pointerType ? e.type === "click" && e.buttons === 1 : e.detail === 0 && !e.pointerType;
}
function ft(e) {
	return ct ? !1 : !rt && e.width === 0 && e.height === 0 || e.type === "pointerdown" && e.width === 1 && e.height === 1 && e.pressure === 0 && e.detail === 0 && e.pointerType === "mouse" && (rt || e.buttons === 0) || e.width < 1 && e.height < 1 && e.pressure === 0 && e.detail === 0 && e.pointerType === "touch";
}
function pt(e, t) {
	let n = ["mouse", "pen"];
	return t || n.push("", void 0), n.includes(e);
}
function mt(e) {
	let t = e.type;
	return t === "click" || t === "mousedown" || t === "keydown" || t === "keyup";
}
// node_modules/@base-ui/utils/shadowDom.mjs
function ht(e) {
	let t = e.activeElement;
	for (; t?.shadowRoot?.activeElement != null;) t = t.shadowRoot.activeElement;
	return t;
}
function X(e, t) {
	if (!e || !t) return !1;
	let n = t.getRootNode?.();
	if (e.contains(t)) return !0;
	if (n && xe(n)) {
		let n = t;
		for (; n;) {
			if (e === n) return !0;
			n = n.parentNode || n.host;
		}
	}
	return !1;
}
function gt(e, t) {
	let n = e;
	for (; n;) {
		if (be(n) && n.matches(t)) return n;
		n = n.assignedSlot ?? n.parentNode ?? (xe(n) ? n.host : null);
	}
	return null;
}
function _t(e) {
	return "composedPath" in e ? e.composedPath()[0] ?? e.target : e.target;
}
// node_modules/@base-ui/react/floating-ui-react/utils/constants.mjs
var vt = "data-base-ui-focusable", yt = "ArrowLeft", bt = "ArrowRight", xt = "ArrowUp", St = "ArrowDown", Ct = "data-starting-style", wt = "data-ending-style", Tt = { [Ct]: "" }, Et = { [wt]: "" }, Dt = { transitionStatus(e) {
	return e === "starting" ? Tt : e === "ending" ? Et : null;
} }, Ot = "data-open", kt = "data-closed", At = "data-anchor-hidden", jt = "data-popup-open", Mt = "data-pressed", Nt = { [jt]: "" }, Pt = {
	[jt]: "",
	[Mt]: ""
}, Ft = { [Ot]: "" }, It = { [kt]: "" }, Lt = { [At]: "" }, Rt = { open(e) {
	return e ? Nt : null;
} }, zt = { open(e) {
	return e ? Pt : null;
} }, Bt = {
	open(e) {
		return e ? Ft : It;
	},
	anchorHidden(e) {
		return e ? Lt : null;
	}
};
({
	...Bt,
	...Dt
});
// node_modules/@base-ui/react/floating-ui-react/utils/element.mjs
function Vt(e, t) {
	if (t == null) return !1;
	if ("composedPath" in e) return e.composedPath().includes(t);
	let n = e;
	return n.target != null && t.contains(n.target);
}
function Ht(e) {
	return e.matches("html,body");
}
function Ut(e) {
	return q(e) && e.matches("input:not([type='hidden']):not([disabled]),[contenteditable]:not([contenteditable='false']),textarea:not([disabled])");
}
function Wt(e) {
	return e ? e.getAttribute("role") === "combobox" && Ut(e) : !1;
}
function Gt(e) {
	return e ? e.hasAttribute("data-base-ui-focusable") ? e : e.querySelector("[data-base-ui-focusable]") || e : null;
}
// node_modules/@base-ui/react/internals/createBaseUIEventDetails.mjs
function Kt(e, t, n, r) {
	let i = !1, a = !1, o = r ?? me;
	return {
		reason: e,
		event: t ?? new Event("base-ui"),
		cancel() {
			i = !0;
		},
		allowPropagation() {
			a = !0;
		},
		get isCanceled() {
			return i;
		},
		get isPropagationAllowed() {
			return a;
		},
		trigger: n,
		...o
	};
}
// node_modules/@base-ui/react/internals/reason-parts.mjs
var qt = "none", Jt = "trigger-press", Yt = "outside-press", Xt = "item-press", Zt = "focus-out", Qt = "escape-key", $t = "list-navigation", en = "cancel-open", tn = "disabled", nn = "missing", rn = "initial", an = "imperative-action", on = "window-resize", sn = /*#__PURE__*/ d.forwardRef(function(e, t) {
	let [n, r] = d.useState();
	k(() => {
		st && ot && r("button");
	}, []);
	let i = {
		tabIndex: 0,
		role: n
	};
	return /*#__PURE__*/ (0, w.jsx)("span", {
		...e,
		ref: t,
		style: p,
		"aria-hidden": !n || void 0,
		...i,
		"data-base-ui-focus-guard": ""
	});
}), cn = Math.min, ln = Math.max, un = Math.round, dn = Math.floor, fn = (e) => ({
	x: e,
	y: e
}), pn = {
	left: "right",
	right: "left",
	bottom: "top",
	top: "bottom"
};
function mn(e, t, n) {
	return ln(e, cn(t, n));
}
function hn(e, t) {
	return typeof e == "function" ? e(t) : e;
}
function gn(e) {
	return e.split("-")[0];
}
function _n(e) {
	return e.split("-")[1];
}
function vn(e) {
	return e === "x" ? "y" : "x";
}
function yn(e) {
	return e === "y" ? "height" : "width";
}
function bn(e) {
	let t = e[0];
	return t === "t" || t === "b" ? "y" : "x";
}
function xn(e) {
	return vn(bn(e));
}
function Sn(e, t, n) {
	n === void 0 && (n = !1);
	let r = _n(e), i = xn(e), a = yn(i), o = i === "x" ? r === (n ? "end" : "start") ? "right" : "left" : r === "start" ? "bottom" : "top";
	return t.reference[a] > t.floating[a] && (o = jn(o)), [o, jn(o)];
}
function Cn(e) {
	let t = jn(e);
	return [
		wn(e),
		t,
		wn(t)
	];
}
function wn(e) {
	return e.includes("start") ? e.replace("start", "end") : e.replace("end", "start");
}
var Tn = ["left", "right"], En = ["right", "left"], Dn = ["top", "bottom"], On = ["bottom", "top"];
function kn(e, t, n) {
	switch (e) {
		case "top":
		case "bottom": return n ? t ? En : Tn : t ? Tn : En;
		case "left":
		case "right": return t ? Dn : On;
		default: return [];
	}
}
function An(e, t, n, r) {
	let i = _n(e), a = kn(gn(e), n === "start", r);
	return i && (a = a.map((e) => e + "-" + i), t && (a = a.concat(a.map(wn)))), a;
}
function jn(e) {
	let t = gn(e);
	return pn[t] + e.slice(t.length);
}
function Mn(e) {
	return {
		top: e.top ?? 0,
		right: e.right ?? 0,
		bottom: e.bottom ?? 0,
		left: e.left ?? 0
	};
}
function Nn(e) {
	return typeof e == "number" ? {
		top: e,
		right: e,
		bottom: e,
		left: e
	} : Mn(e);
}
function Pn(e) {
	let { x: t, y: n, width: r, height: i } = e;
	return {
		width: r,
		height: i,
		top: n,
		left: t,
		right: t + r,
		bottom: n + i,
		x: t,
		y: n
	};
}
// node_modules/@base-ui/react/floating-ui-react/utils/composite.mjs
function Fn(e, t) {
	return t < 0 || t >= e.length;
}
function In(e, t) {
	return zn(e.current, { disabledIndices: t });
}
function Ln(e, t) {
	return zn(e.current, {
		decrement: !0,
		startingIndex: e.current.length,
		disabledIndices: t
	});
}
function Rn(e, t, n) {
	let { decrement: r, loopFocus: i, allowEscape: a, disabledIndices: o, minIndex: s, maxIndex: c } = n, l = () => zn(e, {
		startingIndex: t,
		decrement: r,
		disabledIndices: o
	}), u, d = !1;
	if (!i) u = r ? Math.max(s, l()) : Math.min(c, l());
	else if (r ? t <= s : t >= c) {
		let n = r ? -1 : e.length;
		a && t !== n ? u = -1 : (u = r ? c : s, d = !0);
	} else u = l();
	return {
		index: Fn(e, u) ? -1 : u,
		wrapped: d
	};
}
function zn(e, { startingIndex: t = -1, decrement: n = !1, disabledIndices: r, amount: i = 1 } = {}) {
	let a = t;
	do
		a += n ? -i : i;
	while (a >= 0 && a <= e.length - 1 && Bn(e, a, r));
	return a;
}
function Bn(e, t, n) {
	if (typeof n == "function" ? n(t) : n?.includes(t) ?? !1) return !0;
	let r = e[t];
	return r ? !Hn(r) || r.matches(":disabled") ? !0 : !n && (r.hasAttribute("disabled") || r.getAttribute("aria-disabled") === "true") : !1;
}
function Vn(e) {
	return e.visibility === "hidden" || e.visibility === "collapse";
}
function Hn(e, t = e ? Ne(e) : null) {
	return !e || !e.isConnected || !t || Vn(t) ? !1 : typeof e.checkVisibility == "function" ? e.checkVisibility() : t.display !== "none" && t.display !== "contents";
}
// node_modules/@base-ui/react/floating-ui-react/utils/tabbable.mjs
var Un = "a[href],button,input,select,textarea,summary,details,iframe,object,embed,[tabindex],[contenteditable]:not([contenteditable=\"false\"]),audio[controls],video[controls]";
function Wn(e) {
	let t = e.assignedSlot;
	if (t) return t;
	if (e.parentElement) return e.parentElement;
	let n = e.getRootNode();
	return xe(n) ? n.host : null;
}
function Gn(e) {
	for (let t of Array.from(e.children)) if (K(t) === "summary") return t;
	return null;
}
function Kn(e, t) {
	let n = Gn(t);
	return !!n && (e === n || X(n, e));
}
function qn(e) {
	let t = e ? K(e) : "";
	return e != null && e.matches(Un) && (t !== "summary" || e.parentElement != null && K(e.parentElement) === "details" && Gn(e.parentElement) === e) && (t !== "details" || Gn(e) == null) && (t !== "input" || e.type !== "hidden");
}
function Jn(e) {
	if (!qn(e) || !e.isConnected || e.matches(":disabled")) return !1;
	for (let t = e; t; t = Wn(t)) {
		let n = t !== e, r = K(t) === "slot";
		if (t.hasAttribute("inert") || n && K(t) === "details" && !t.open && !Kn(e, t) || t.hasAttribute("hidden") || !r && !Yn(t, n)) return !1;
	}
	return !0;
}
function Yn(e, t) {
	let n = Ne(e);
	return t ? n.display !== "none" : Hn(e, n);
}
function Xn(e) {
	let t = e.tabIndex;
	if (t < 0) {
		let t = K(e);
		if (t === "details" || t === "audio" || t === "video" || q(e) && e.isContentEditable) return 0;
	}
	return t;
}
function Zn(e) {
	if (K(e) !== "input") return null;
	let t = e;
	return t.type === "radio" && t.name !== "" ? t : null;
}
function Qn(e, t) {
	let n = Zn(e);
	if (!n) return !0;
	let r = t.find((e) => {
		let t = Zn(e);
		return t?.name === n.name && t.form === n.form && t.checked;
	});
	return r ? r === n : t.find((e) => {
		let t = Zn(e);
		return t?.name === n.name && t.form === n.form;
	}) === n;
}
function $n(e) {
	if (q(e) && K(e) === "slot") {
		let t = e.assignedElements({ flatten: !0 });
		if (t.length > 0) return t;
	}
	return q(e) && e.shadowRoot ? Array.from(e.shadowRoot.children) : Array.from(e.children);
}
function er(e, t) {
	$n(e).forEach((e) => {
		qn(e) && t.push(e), er(e, t);
	});
}
function tr(e, t, n) {
	$n(e).forEach((e) => {
		q(e) && e.matches(t) && n.push(e), tr(e, t, n);
	});
}
function nr(e) {
	return Jn(e) && Xn(e) >= 0;
}
function rr(e) {
	let t = [];
	return er(e, t), t.filter(Jn);
}
function ir(e) {
	let t = rr(e);
	return t.filter((e) => Xn(e) >= 0 && Qn(e, t));
}
function ar(e, t) {
	let n = ir(e), r = n.length;
	if (r === 0) return;
	let i = ht(J(e)), a = n.indexOf(i);
	return n[a === -1 ? t === 1 ? 0 : r - 1 : a + t];
}
function or(e) {
	return ar(J(e).body, 1) || e;
}
function sr(e) {
	return ar(J(e).body, -1) || e;
}
function cr(e, t) {
	let n = t || e.currentTarget, r = e.relatedTarget;
	return !r || !X(n, r);
}
function lr(e) {
	ir(e).forEach((e) => {
		e.dataset.tabindex = e.getAttribute("tabindex") || "", e.setAttribute("tabindex", "-1");
	});
}
function ur(e) {
	let t = [];
	tr(e, "[data-tabindex]", t), t.forEach((e) => {
		let t = e.dataset.tabindex;
		delete e.dataset.tabindex, t ? e.setAttribute("tabindex", t) : e.removeAttribute("tabindex");
	});
}
// node_modules/@base-ui/react/floating-ui-react/utils/nodes.mjs
function dr(e, t, n = !0) {
	return e.filter((e) => e.parentId === t).flatMap((t) => [...!n || t.context?.open ? [t] : [], ...dr(e, t.id, n)]);
}
function fr(e, t) {
	let n = [], r = e.find((e) => e.id === t)?.parentId;
	for (; r;) {
		let t = e.find((e) => e.id === r);
		r = t?.parentId, t && (n = n.concat(t));
	}
	return n;
}
// node_modules/@base-ui/react/floating-ui-react/utils/createAttribute.mjs
function pr(e) {
	return `data-base-ui-${e}`;
}
// node_modules/@base-ui/react/floating-ui-react/utils/enqueueFocus.mjs
var mr = 0;
function hr(e, t = {}) {
	let { preventScroll: n = !1, sync: r = !1, shouldFocus: i } = t;
	cancelAnimationFrame(mr);
	function a() {
		(!i || i()) && e?.focus({ preventScroll: n });
	}
	if (r) return a(), fe;
	let o = requestAnimationFrame(a);
	return mr = o, () => {
		mr === o && (cancelAnimationFrame(o), mr = 0);
	};
}
// node_modules/@base-ui/react/floating-ui-react/utils/markOthers.mjs
var gr = "data-base-ui-inert", _r = /* @__PURE__ */ new WeakMap(), vr = /* @__PURE__ */ new WeakSet(), yr = /* @__PURE__ */ new WeakMap(), br = 0;
function xr(e) {
	return e ? xe(e) ? e.host : xr(e.parentNode) : null;
}
var Sr = (e, t) => t.map((t) => {
	if (e.contains(t)) return t;
	let n = xr(t);
	return e.contains(n) ? n : null;
}).filter((e) => e != null), Cr = (e) => {
	let t = /* @__PURE__ */ new Set();
	return e.forEach((e) => {
		let n = e;
		for (; n && !t.has(n);) t.add(n), n = n.parentNode;
	}), t;
}, wr = (e, t, n) => {
	let r = [], i = (e) => {
		e && !n.has(e) && Array.from(e.children).forEach((e) => {
			K(e) !== "script" && (t.has(e) ? i(e) : r.push(e));
		});
	};
	return i(e), r;
};
function Tr(e, t, n, { mark: r = !0 }) {
	let i = Sr(t, e), a = r ? wr(t, Cr(i), new Set(i)) : [], o = [], s = [];
	if (n) {
		let e = Sr(t, Array.from(t.querySelectorAll("[aria-live]"))), n = i.concat(e);
		wr(t, Cr(n), new Set(n)).forEach((e) => {
			let t = e.getAttribute("aria-hidden"), n = t !== null && t !== "false", r = (_r.get(e) || 0) + 1;
			_r.set(e, r), o.push(e), r === 1 && n && vr.add(e), n || e.setAttribute("aria-hidden", "true");
		});
	}
	return r && a.forEach((e) => {
		let t = (yr.get(e) || 0) + 1;
		yr.set(e, t), s.push(e), t === 1 && e.setAttribute(gr, "");
	}), br += 1, () => {
		o.forEach((e) => {
			let t = (_r.get(e) || 0) - 1;
			_r.set(e, t), t || (vr.has(e) || e.removeAttribute("aria-hidden"), vr.delete(e));
		}), r && s.forEach((e) => {
			let t = (yr.get(e) || 0) - 1;
			yr.set(e, t), t || e.removeAttribute(gr);
		}), --br, br || (_r = /* @__PURE__ */ new WeakMap(), vr = /* @__PURE__ */ new WeakSet(), yr = /* @__PURE__ */ new WeakMap());
	};
}
function Er(e, t = {}) {
	let { ariaHidden: n = !1, mark: r = !0 } = t, i = J(e[0]).body;
	return Tr(e, i, n, { mark: r });
}
// node_modules/@base-ui/utils/useId.mjs
var Dr = 0;
function Or(e, t = "mui") {
	let n = d.useRef(void 0), r = Be(), i = e ?? n.current;
	return d.useEffect(() => {
		n.current ?? (Dr += 1, n.current = `${t}-${Dr}`, e ?? r());
	}, [
		e,
		t,
		r
	]), i;
}
var kr = A.useId;
function Ar(e, t) {
	if (kr !== void 0) {
		let n = kr();
		return e ?? (t ? `${t}-${n}` : n);
	}
	return Or(e, t);
}
// node_modules/@base-ui/utils/getReactElementRef.mjs
function jr(e) {
	if (!/*#__PURE__*/ d.isValidElement(e)) return null;
	let t = e, n = t.props;
	return (ne(19) ? n?.ref : t.ref) ?? null;
}
// node_modules/@base-ui/utils/mergeObjects.mjs
function Mr(e, t) {
	if (e && !t) return e;
	if (!e && t) return t;
	if (e || t) return {
		...e,
		...t
	};
}
// node_modules/@base-ui/react/internals/getStateAttributesProps.mjs
function Nr(e, t) {
	let n = {};
	for (let r in e) {
		let i = e[r];
		if (t?.hasOwnProperty(r)) {
			let e = t[r](i);
			e != null && Object.assign(n, e);
		} else i === !0 ? n[`data-${r.toLowerCase()}`] = "" : i && (n[`data-${r.toLowerCase()}`] = i.toString());
	}
	return n;
}
// node_modules/@base-ui/react/utils/resolveClassName.mjs
function Pr(e, t) {
	return typeof e == "function" ? e(t) : e;
}
// node_modules/@base-ui/react/utils/resolveStyle.mjs
function Fr(e, t) {
	return typeof e == "function" ? e(t) : e;
}
// node_modules/@base-ui/react/merge-props/mergeProps.mjs
var Ir = {};
function Lr(e, t, n, r, i) {
	if (!n && !r && !i && !e) return zr(t);
	let a = zr(e);
	return t && (a = Br(a, t)), n && (a = Br(a, n)), r && (a = Br(a, r)), i && (a = Br(a, i)), a;
}
function Rr(e) {
	if (e.length === 0) return Ir;
	if (e.length === 1) return zr(e[0]);
	let t = zr(e[0]);
	for (let n = 1; n < e.length; n += 1) t = Br(t, e[n]);
	return t;
}
function zr(e) {
	return Wr(e) ? { ...e(Ir) } : Vr(e);
}
function Br(e, t) {
	return Wr(t) ? t(e) : Hr(e, t);
}
function Vr(e) {
	let t = { ...e };
	for (let e in t) {
		let n = t[e];
		Ur(e, n) && (t[e] = Kr(n));
	}
	return t;
}
function Hr(e, t) {
	if (!t) return e;
	for (let n in t) {
		let r = t[n];
		switch (n) {
			case "style":
				e[n] = Mr(e.style, r);
				break;
			case "className":
				e[n] = Jr(e.className, r);
				break;
			default: e[n] = Ur(n, r) ? Gr(e[n], r) : r;
		}
	}
	return e;
}
function Ur(e, t) {
	let n = e.charCodeAt(0), r = e.charCodeAt(1), i = e.charCodeAt(2);
	return n === 111 && r === 110 && i >= 65 && i <= 90 && (typeof t == "function" || t === void 0);
}
function Wr(e) {
	return typeof e == "function";
}
function Gr(e, t) {
	return t ? e ? (...n) => {
		let r = n[0];
		if (Yr(r)) {
			let i = r;
			qr(i);
			let a = t(...n);
			return i.baseUIHandlerPrevented || e?.(...n), a;
		}
		let i = t(...n);
		return e?.(...n), i;
	} : Kr(t) : e;
}
function Kr(e) {
	return e && ((...t) => {
		let n = t[0];
		return Yr(n) && qr(n), e(...t);
	});
}
function qr(e) {
	return e.preventBaseUIHandler = () => {
		e.baseUIHandlerPrevented = !0;
	}, e;
}
function Jr(e, t) {
	return t ? e ? t + " " + e : t : e;
}
function Yr(e) {
	return typeof e == "object" && !!e && "nativeEvent" in e;
}
// node_modules/@base-ui/react/internals/useRenderElement.mjs
function Xr(e, t, n = {}) {
	let r = t.render;
	n.enabled !== !1 && (r = ei(r));
	let i = Zr(t, n, r);
	if (n.enabled === !1) return null;
	let a = n.state ?? me;
	return ti(e, r, i, a);
}
function Zr(e, t, n) {
	let { className: r, style: i } = e, { state: a = me, ref: o, props: s, stateAttributesMapping: c, enabled: l = !0 } = t, u = l ? Pr(r, a) : void 0, d = l ? Fr(i, a) : void 0, f = l ? Nr(a, c) : me, p = l && s ? Qr(s) : void 0, m = l ? Mr(f, p) ?? {} : me;
	return typeof document < "u" && (l ? m.ref = Array.isArray(o) ? v([
		m.ref,
		jr(n),
		...o
	]) : _(m.ref, jr(n), o) : _(null, null)), l ? (u !== void 0 && (m.className = Jr(m.className, u)), d !== void 0 && (m.style = Mr(m.style, d)), m) : me;
}
function Qr(e) {
	return Array.isArray(e) ? Rr(e) : Lr(void 0, e);
}
var $r = Symbol.for("react.lazy");
function ei(e) {
	if (e?.$$typeof !== $r) return e;
	let t = d.Children.toArray(e)[0];
	return /*#__PURE__*/ d.isValidElement(t) ? t : e;
}
function ti(e, t, n, r) {
	if (t) {
		if (typeof t == "function") return t(n, r);
		let e = Lr(n, t.props);
		return e.ref = n.ref, /*#__PURE__*/ d.cloneElement(t, e);
	}
	return ni(e, n);
}
function ni(e, t) {
	return e === "button" ? /*#__PURE__*/ (0, d.createElement)("button", {
		type: "button",
		...t,
		key: t.key
	}) : e === "img" ? /*#__PURE__*/ (0, d.createElement)("img", {
		alt: "",
		...t,
		key: t.key
	}) : /*#__PURE__*/ d.createElement(e, t);
}
// node_modules/@base-ui/react/internals/constants.mjs
var ri = { style: { transition: "none" } }, ii = { fallbackAxisSide: "none" }, ai = {
	clipPath: "inset(50%)",
	position: "fixed",
	top: 0,
	left: 0
}, oi = /*#__PURE__*/ d.createContext(null), si = () => d.useContext(oi), ci = pr("portal");
function li(e = {}) {
	let { ref: t, container: n, componentProps: r = me, elementProps: i } = e, a = Ar(), o = si()?.portalNode, [s, c] = d.useState(null), [l, u] = d.useState(null), f = N((e) => {
		e !== null && u(e);
	}), p = d.useRef(null);
	k(() => {
		if (n === null) {
			p.current && (p.current = null, u(null), c(null));
			return;
		}
		let e = (n && (ye(n) ? n : n.current)) ?? o ?? document.body;
		e == null ? p.current && (p.current = null, u(null), c(null)) : p.current !== e && (p.current = e, u(null), c(e));
	}, [n, o]);
	let m = Xr("div", r, {
		ref: [t, f],
		props: [{
			id: a,
			[ci]: ""
		}, i]
	}), h = s && m ? /*#__PURE__*/ C.createPortal(m, s) : null;
	return {
		node: l,
		nodeId: /*#__PURE__*/ d.isValidElement(m) ? m.props.id : void 0,
		subtree: h
	};
}
var ui = /*#__PURE__*/ d.forwardRef(function(e, t) {
	let { render: n, className: r, style: i, children: a, container: o, portalOwnerRole: s, ...c } = e, { node: l, nodeId: u, subtree: f } = li({
		container: o,
		ref: t,
		componentProps: e,
		elementProps: c
	}), p = d.useRef(null), m = d.useRef(null), h = d.useRef(null), g = d.useRef(null), [_, v] = d.useState(null), y = d.useRef(!1), b = _?.modal, x = _?.open, S = !!_ && !_.modal && _.open && !!l;
	d.useEffect(() => {
		if (!l || b) return;
		function e(e) {
			l && e.relatedTarget && cr(e) && (e.type === "focusin" ? y.current &&= (ur(l), !1) : (lr(l), y.current = !0));
		}
		return ze(Y(l, "focusin", e, !0), Y(l, "focusout", e, !0));
	}, [l, b]), k(() => {
		l && x === !0 && y.current && (ur(l), y.current = !1);
	}, [x, l]);
	let T = d.useMemo(() => ({
		beforeOutsideRef: p,
		afterOutsideRef: m,
		beforeInsideRef: h,
		afterInsideRef: g,
		portalNode: l,
		setFocusManagerState: v
	}), [l]);
	return /*#__PURE__*/ (0, w.jsxs)(d.Fragment, { children: [f, /*#__PURE__*/ (0, w.jsxs)(oi.Provider, {
		value: T,
		children: [
			S && l && /*#__PURE__*/ (0, w.jsx)(sn, {
				"data-type": "outside",
				ref: p,
				onFocus: (e) => {
					cr(e, l) ? h.current?.focus() : sr(_ ? _.domReference : null)?.focus();
				}
			}),
			S && l && /*#__PURE__*/ (0, w.jsx)("span", {
				role: s,
				"aria-owns": u,
				style: ai
			}),
			l && /*#__PURE__*/ C.createPortal(a, l),
			S && l && /*#__PURE__*/ (0, w.jsx)(sn, {
				"data-type": "outside",
				ref: m,
				onFocus: (e) => {
					cr(e, l) ? g.current?.focus() : (or(_ ? _.domReference : null)?.focus(), _?.closeOnFocusOut && _?.onOpenChange(!1, Kt("focus-out", e.nativeEvent)));
				}
			})
		]
	})] });
});
// node_modules/@base-ui/react/floating-ui-react/utils/createEventEmitter.mjs
function di() {
	let e = /* @__PURE__ */ new Map();
	return {
		emit(t, n) {
			e.get(t)?.forEach((e) => e(n));
		},
		on(t, n) {
			e.has(t) || e.set(t, /* @__PURE__ */ new Set()), e.get(t).add(n);
		},
		off(t, n) {
			e.get(t)?.delete(n);
		}
	};
}
// node_modules/@base-ui/react/floating-ui-react/components/FloatingTree.mjs
var fi = /*#__PURE__*/ d.createContext(null), pi = /*#__PURE__*/ d.createContext(null), mi = () => d.useContext(fi)?.id || null, hi = (e) => {
	let t = d.useContext(pi);
	return e ?? t;
};
// node_modules/@base-ui/react/utils/resolveRef.mjs
function gi(e) {
	return e == null ? e : "current" in e ? e.current : e;
}
// node_modules/@base-ui/react/floating-ui-react/components/FloatingFocusManager.mjs
function _i(e, t) {
	let n = _e(_t(e));
	return e instanceof n.KeyboardEvent ? "keyboard" : e instanceof n.FocusEvent ? t || "keyboard" : "pointerType" in e ? e.pointerType || (dt(e) ? "keyboard" : t || "mouse") : "touches" in e ? "touch" : e instanceof n.MouseEvent ? t || (e.detail === 0 ? "keyboard" : "mouse") : "";
}
var vi = 20, yi = [];
function bi() {
	yi = yi.filter((e) => e.deref()?.isConnected);
}
function xi(e) {
	bi(), e && K(e) !== "body" && (yi.push(new WeakRef(e)), yi.length > vi && (yi = yi.slice(-20)));
}
function Si() {
	return bi(), yi[yi.length - 1]?.deref();
}
function Ci(e) {
	return e ? nr(e) ? e : ir(e)[0] || e : null;
}
function wi(e) {
	if (e.hasAttribute("tabindex") && !e.hasAttribute("data-tabindex") || !e.getAttribute("role")?.includes("dialog")) return;
	let t = rr(e).filter((e) => {
		let t = e.getAttribute("data-tabindex") || "";
		return nr(e) || e.hasAttribute("data-tabindex") && !t.startsWith("-");
	}), n = e.getAttribute("tabindex");
	t.length === 0 ? n !== "0" && (e.setAttribute("tabindex", "0"), e.setAttribute("data-tabindex", "0")) : (n !== "-1" || e.hasAttribute("data-tabindex") && e.getAttribute("data-tabindex") !== "-1") && (e.setAttribute("tabindex", "-1"), e.setAttribute("data-tabindex", "-1"));
}
function Ti(e) {
	let { context: t, children: n, disabled: r = !1, initialFocus: i = !0, returnFocus: a = !0, explicitReturnFocus: o, restoreFocus: s = !1, modal: c = !0, closeOnFocusOut: l = !0, openInteractionType: u = "", nextFocusableElement: f, previousFocusableElement: p, beforeContentFocusGuardRef: m, externalTree: h, getInsideElements: g } = e, v = t.useState("open"), y = t.useState("domReferenceElement"), b = t.useState("floatingElement"), { events: x, dataRef: S } = t.context, C = N(() => S.current.floatingContext?.nodeId), T = i === !1, E = Wt(y) && T, D = I(i), O = I(a), A = I(o), j = I(u), M = I(v), P = hi(h), F = si(), L = d.useRef(!1), R = d.useRef(!1), z = d.useRef(!1), B = d.useRef(null), V = d.useRef(""), H = d.useRef(""), ee = d.useRef(null), te = d.useRef(null), U = _(ee, m, F?.beforeInsideRef), W = _(te, F?.afterInsideRef), ne = Je(), re = Je(), ie = Ge(), ae = F != null, G = Gt(b), oe = N((e = G) => e ? ir(e) : []), se = N(() => g?.().filter((e) => e != null) ?? []);
	d.useEffect(() => {
		if (r || !c) return;
		function e(e) {
			e.key === "Tab" && X(G, ht(J(G))) && oe().length === 0 && !E && lt(e);
		}
		return Y(J(G), "keydown", e);
	}, [
		r,
		G,
		c,
		E,
		oe
	]), d.useEffect(() => {
		if (r || !v) return;
		let e = J(G);
		function t() {
			z.current = !1;
		}
		function n(e) {
			let t = _t(e), n = se(), r = X(b, t) || X(y, t) || X(F?.portalNode, t) || n.some((e) => e === t || X(e, t));
			z.current = !r, H.current = e.pointerType || "keyboard", gt(t, "[data-base-ui-click-trigger]") && (R.current = !0, re.start(0, () => {
				R.current = !1;
			}));
		}
		function i() {
			H.current = "keyboard";
		}
		return ze(Y(e, "pointerdown", n, !0), Y(e, "pointerup", t, !0), Y(e, "pointercancel", t, !0), Y(e, "keydown", i, !0), t);
	}, [
		r,
		b,
		y,
		G,
		v,
		F,
		re,
		se
	]), d.useEffect(() => {
		if (r || !l) return;
		let e = J(G);
		function n() {
			R.current = !0, re.start(0, () => {
				R.current = !1;
			});
		}
		function i(e) {
			let t = _t(e);
			nr(t) && (B.current = t);
		}
		function a(n) {
			let r = n.relatedTarget, i = n.currentTarget, a = _t(n);
			c && r == null && a != null && X(b, a) && xi(a), queueMicrotask(() => {
				let o = C(), l = t.context.triggerElements, u = se(), d = r?.hasAttribute(pr("focus-guard")) && [
					ee.current,
					te.current,
					F?.beforeInsideRef.current,
					F?.afterInsideRef.current,
					F?.beforeOutsideRef.current,
					F?.afterOutsideRef.current,
					gi(p),
					gi(f)
				].includes(r), m = !(X(y, r) || X(b, r) || X(r, b) || X(F?.portalNode, r) || u.some((e) => e === r || X(e, r)) || l.hasMatchingElement((e) => X(e, r)) || d || P && (dr(P.nodesRef.current, o).find((e) => X(e.context?.elements.floating, r) || X(e.context?.elements.domReference, r)) || fr(P.nodesRef.current, o).find((e) => [e.context?.elements.floating, Gt(e.context?.elements.floating)].includes(r) || e.context?.elements.domReference === r)));
				if (i === y && G && wi(G), s && i !== y && !Hn(a) && ht(e) === e.body) {
					if (q(G) && (G.focus(), s === "popup")) {
						ie.request(() => {
							G.focus();
						});
						return;
					}
					let e = oe(), t = B.current, n = (t && e.includes(t) ? t : null) || e[e.length - 1] || G;
					q(n) && n.focus();
				}
				S.current.insideReactTree ? S.current.insideReactTree = !1 : (E || !c) && r && m && !R.current && (E || r !== Si()) && (L.current = !0, t.setOpen(!1, Kt(Zt, n)));
			});
		}
		function o() {
			z.current || (S.current.insideReactTree = !0, ne.start(0, () => {
				S.current.insideReactTree = !1;
			}));
		}
		let u = q(y) ? y : null;
		if (b || u) return ze(u && Y(u, "focusout", a), u && Y(u, "pointerdown", n), b && Y(b, "focusin", i), b && Y(b, "focusout", a), b && F && Y(b, "focusout", o, !0));
	}, [
		r,
		y,
		b,
		G,
		c,
		P,
		F,
		t,
		l,
		s,
		oe,
		E,
		C,
		S,
		ne,
		re,
		ie,
		f,
		p,
		se
	]), d.useEffect(() => {
		if (r || !b || !v) return;
		let e = Array.from(F?.portalNode?.querySelectorAll(`[${pr("portal")}]`) || []), t = (P ? fr(P.nodesRef.current, C()) : []).find((e) => Wt(e.context?.elements.domReference || null))?.context?.elements.domReference, n = Er([
			b,
			...e,
			ee.current,
			te.current,
			F?.beforeOutsideRef.current,
			F?.afterOutsideRef.current,
			...se(),
			t,
			gi(p),
			gi(f),
			E ? y : null
		].filter((e) => e != null), {
			ariaHidden: c || E,
			mark: !1
		}), i = Er([b, ...e].filter((e) => e != null));
		return () => {
			i(), n();
		};
	}, [
		v,
		r,
		y,
		b,
		c,
		F,
		E,
		P,
		C,
		f,
		p,
		se
	]), k(() => {
		if (!v || r || !q(G)) return;
		V.current = "", H.current = "";
		let e = J(G), t = ht(e);
		queueMicrotask(() => {
			let n = D.current, r = typeof n == "function" ? n(j.current || "") : n;
			if (r === void 0 || r === !1 || X(G, t)) return;
			let i = null, a = () => (i ??= oe(G), i[0] || G), o;
			o = r === !0 || r === null ? a() : gi(r), o ||= a();
			let s = X(G, ht(e)), c = S.current.openEvent, l = c?.type === "mousedown" && dt(c);
			hr(o, {
				sync: l,
				preventScroll: o === G,
				shouldFocus() {
					if (!M.current) return !1;
					if (s) return !0;
					let t = ht(e);
					return !(t !== o && X(G, t));
				}
			});
		});
	}, [
		r,
		v,
		G,
		oe,
		D,
		j,
		M,
		S
	]);
	let ce = d.useRef(null);
	k(() => {
		if (r || !G) {
			ce.current = null;
			return;
		}
		ce.current &&= (ce.current.cancelled = !0, null);
		let e = J(G), t = ht(e), n = j.current == null;
		xi(t);
		function i(e) {
			if (e.open || (V.current = _i(e.nativeEvent, H.current)), (e.reason === "focus-out" && e.triggerElement?.hasAttribute(pr("focus-guard")) || e.reason === "trigger-hover" && e.nativeEvent.type === "mouseleave") && (L.current = !0), e.reason === "outside-press") {
				if (e.nested) L.current = !1;
				else if (dt(e.nativeEvent) || ft(e.nativeEvent)) L.current = !1;
				else {
					let e = !1;
					J(G).createElement("div").focus({ get preventScroll() {
						return e = !0, !1;
					} }), e ? L.current = !1 : L.current = !0;
				}
			}
		}
		x.on("openchange", i);
		function a(e) {
			let r = O.current, i = typeof r == "function" ? r(e) : r;
			if (i === void 0 || i === !1) return null;
			i === null && (i = !0);
			let a = y?.isConnected ? y : null, o = t?.isConnected && K(t) !== "body" ? t : null, s = n ? o || a : a || o;
			return s ||= Si() || null, typeof i == "boolean" ? s : gi(i) || s || null;
		}
		return () => {
			x.off("openchange", i);
			let t = ht(e), n = se(), r = X(b, t) || n.some((e) => e === t || X(e, t)) || P && dr(P.nodesRef.current, C(), !1).some((e) => X(e.context?.elements.floating, t)), o = O.current, s = V.current, c = a(s), l = { cancelled: !1 };
			ce.current = l, queueMicrotask(() => {
				ce.current === l && (ce.current = null);
				let n = Ci(c), i = A.current ?? typeof o != "boolean";
				if (!l.cancelled && o && !L.current && q(n) && (i || n === t || t === e.body || r)) {
					let e = { preventScroll: !0 };
					s === "keyboard" && (e.focusVisible = !0), n.focus(e);
				}
				L.current = !1;
			});
		};
	}, [
		r,
		b,
		G,
		O,
		A,
		j,
		x,
		P,
		y,
		C,
		se
	]), k(() => {
		if (!ot || v || !b) return;
		let e = ht(J(b));
		q(e) && Ut(e) && X(b, e) && e.blur();
	}, [v, b]), k(() => {
		if (!r && F) return F.setFocusManagerState({
			modal: c,
			closeOnFocusOut: l,
			open: v,
			onOpenChange: t.setOpen,
			domReference: y
		}), () => {
			F.setFocusManagerState(null);
		};
	}, [
		r,
		F,
		c,
		v,
		t,
		l,
		y
	]), k(() => {
		if (!r && G) return wi(G), () => {
			queueMicrotask(bi);
		};
	}, [r, G]);
	let le = !r && (!c || !E) && (ae || c);
	return /*#__PURE__*/ (0, w.jsxs)(d.Fragment, { children: [
		le && /*#__PURE__*/ (0, w.jsx)(sn, {
			"data-type": "inside",
			ref: U,
			onFocus: (e) => {
				if (c) {
					let e = oe();
					hr(e[e.length - 1]);
				} else F?.portalNode && (L.current = !1, cr(e, F.portalNode) ? or(y)?.focus() : gi(p ?? F.beforeOutsideRef)?.focus());
			}
		}),
		n,
		le && /*#__PURE__*/ (0, w.jsx)(sn, {
			"data-type": "inside",
			ref: W,
			onFocus: (e) => {
				c ? hr(oe()[0]) : F?.portalNode && (l && (L.current = !0), cr(e, F.portalNode) ? sr(y)?.focus() : gi(f ?? F.afterOutsideRef)?.focus());
			}
		})
	] });
}
// node_modules/@base-ui/react/floating-ui-react/hooks/useClick.mjs
function Ei(e, t = {}) {
	let { enabled: n = !0, event: r = "click", toggle: i = !0, ignoreMouse: a = !1, stickIfOpen: o = !0, touchOpenDelay: s = 0, reason: c = Jt } = t, l = e.context.dataRef, u = d.useRef(void 0), f = Ge(), p = Je(), m = d.useMemo(() => {
		function t(t, n, r, i) {
			let a = Kt(c, n, r);
			t && i === "touch" && s > 0 ? p.start(s, () => {
				e.setOpen(!0, a);
			}) : e.setOpen(t, a);
		}
		function n(t, n, r) {
			let a = l.current.openEvent, s = e.select("domReferenceElement") !== n;
			return t && s || !t || !i ? !0 : a && (typeof o == "function" ? o() : o) ? !r(a.type) : !1;
		}
		return {
			onPointerDown(e) {
				u.current = pt(e.pointerType, !0) && ft(e.nativeEvent) ? "virtual" : e.pointerType;
			},
			onMouseDown(i) {
				let o = u.current, s = i.nativeEvent, c = e.select("open");
				if (i.button !== 0 || r === "click" || pt(o, !0) && a) return;
				let l = n(c, i.currentTarget, (e) => e === "click" || e === "mousedown"), d = _t(s), p = Ut(d);
				if (p || o === "virtual") {
					t(l, s, p ? d : i.currentTarget, o);
					return;
				}
				let m = i.currentTarget;
				f.request(() => {
					t(l, s, m, o);
				});
			},
			onClick(i) {
				if (r === "mousedown-only") return;
				let o = u.current;
				r === "mousedown" && o ? u.current = void 0 : pt(o, !0) && a || t(n(e.select("open"), i.currentTarget, (e) => e === "click" || e === "mousedown" || e === "keydown" || e === "keyup"), i.nativeEvent, i.currentTarget, o);
			},
			onKeyDown() {
				u.current = void 0;
			}
		};
	}, [
		l,
		r,
		a,
		c,
		e,
		o,
		i,
		f,
		p,
		s
	]);
	return d.useMemo(() => n ? { reference: m } : me, [n, m]);
}
// node_modules/@base-ui/react/floating-ui-react/hooks/useDismiss.mjs
function Di() {
	return !1;
}
function Oi(e) {
	return {
		escapeKey: typeof e == "boolean" ? e : e?.escapeKey ?? !1,
		outsidePress: typeof e == "boolean" ? e : e?.outsidePress ?? !0
	};
}
function ki(e, t = {}) {
	let { enabled: n = !0, escapeKey: r = !0, outsidePress: i = !0, outsidePressEvent: a = "sloppy", referencePress: o = Di, bubbles: s, externalTree: c } = t, l = e.useState("open"), u = e.useState("floatingElement"), { dataRef: f, events: p } = e.context, m = hi(c), h = N(typeof i == "function" ? i : () => !1), g = typeof i == "function" ? h : i, _ = g !== !1, v = N(() => a), { escapeKey: y, outsidePress: b } = Oi(s), x = d.useRef(!1), S = d.useRef(!1), C = d.useRef(!1), w = d.useRef(!1), T = d.useRef(!1), E = d.useRef(""), D = d.useRef(null), O = Je(), k = Je(), A = Je(), j = N(() => {
		k.clear(), f.current.insideReactTree = !1;
	}), M = N((e) => {
		let t = f.current.floatingContext?.nodeId;
		return (m ? dr(m.nodesRef.current, t) : []).some((t) => t.context?.open && !t.context.dataRef.current[e]);
	}), P = N((t) => Vt(t, e.select("floatingElement")) || Vt(t, e.select("domReferenceElement"))), F = N((t) => {
		o() && e.setOpen(!1, Kt(Jt, t.nativeEvent));
	}), I = N((t) => {
		if (!l || !n || !r || t.key !== "Escape") return;
		let i = ut(t) ? t.nativeEvent : t;
		if (T.current || i.isComposing || !y && M("__escapeKeyBubbles")) return;
		let a = Kt(Qt, i);
		e.setOpen(!1, a), a.isCanceled || t.preventDefault(), !y && !a.isPropagationAllowed && t.stopPropagation();
	}), L = N(() => {
		f.current.insideReactTree = !0, k.start(0, j);
	}), R = N((t) => {
		if (!l || !n || t.button !== 0) return;
		let r = _t(t.nativeEvent);
		X(e.select("floatingElement"), r) && (x.current || (x.current = !0, S.current = !1));
	}), z = N((e) => {
		l && n && (e.defaultPrevented || e.nativeEvent.defaultPrevented) && x.current && (S.current = !0);
	});
	d.useEffect(() => {
		function e(e) {
			e.open || (w.current = !1);
		}
		return p.on("openchange", e), () => {
			p.off("openchange", e);
		};
	}, [p]), d.useEffect(() => j, [j]), d.useEffect(() => {
		if (!l || !n) return l || (w.current = !1, T.current = !1, E.current = "", D.current = null), j;
		f.current.__escapeKeyBubbles = y, f.current.__outsidePressBubbles = b;
		let t = new qe(), i = J(u);
		function a() {
			A.clear(), T.current = !0;
		}
		function o() {
			T.current = !0, A.start(ot ? 5 : 0, () => {
				T.current = !1;
			});
		}
		function s() {
			C.current = !0, t.start(0, () => {
				C.current = !1;
			});
		}
		function c() {
			x.current = !1, S.current = !1;
		}
		function d() {
			let e = E.current, t = e === "pen" || !e ? "mouse" : e, n = v(), r = typeof n == "function" ? n() : n;
			return typeof r == "string" ? r : r[t];
		}
		function p(e) {
			let t = d();
			return t === "intentional" && e.type !== "click" || t === "sloppy" && e.type === "click";
		}
		function h(e) {
			let t = f.current.floatingContext?.nodeId, n = m && dr(m.nodesRef.current, t).some((t) => Vt(e, t.context?.elements.floating));
			return P(e) || n;
		}
		function k(n) {
			if (p(n)) {
				n.type !== "click" && !P(n) && (t.clear(), C.current = !1), j();
				return;
			}
			if (f.current.insideReactTree) {
				j();
				return;
			}
			let r = _t(n), i = `[${pr("inert")}]`, a = be(r) ? r.getRootNode() : null, o = Array.from((xe(a) ? a : J(e.select("floatingElement"))).querySelectorAll(i)), s = e.context.triggerElements;
			if (r && (s.hasElement(r) || s.hasMatchingElement((e) => X(e, r)))) return;
			let c = be(r) ? r : null;
			for (; c && !Me(c);) {
				let e = Fe(c);
				if (Me(e) || !be(e)) break;
				c = e;
			}
			if (!(o.length && be(r) && !Ht(r) && !X(r, e.select("floatingElement")) && o.every((e) => !X(c, e)))) {
				if (q(r) && !("touches" in n)) {
					let e = Me(r), t = Ne(r), i = /auto|scroll/, a = e || i.test(t.overflowX), o = e || i.test(t.overflowY), s = a && r.clientWidth > 0 && r.scrollWidth > r.clientWidth, c = o && r.clientHeight > 0 && r.scrollHeight > r.clientHeight, l = t.direction === "rtl", u = c && (l ? n.offsetX <= r.offsetWidth - r.clientWidth : n.offsetX > r.clientWidth), d = s && n.offsetY > r.clientHeight;
					if (u || d) return;
				}
				if (!h(n)) {
					if (d() === "intentional") {
						if (n.detail !== 0 && !dt(n) && !w.current) return;
						if (C.current) {
							t.clear(), C.current = !1;
							return;
						}
					}
					typeof g == "function" && !g(n) || M("__outsidePressBubbles") || (e.setOpen(!1, Kt(Yt, n)), j());
				}
			}
		}
		function N(t) {
			d() === "sloppy" && t.pointerType !== "touch" && e.select("open") && n && !P(t) && k(t);
		}
		function F(t) {
			if (d() !== "sloppy" || !e.select("open") || !n || P(t)) return;
			let r = t.touches[0];
			r && (D.current = {
				startTime: Date.now(),
				startX: r.clientX,
				startY: r.clientY,
				dismissOnTouchEnd: !1,
				dismissOnMouseDown: !0
			}, O.start(1e3, () => {
				D.current && (D.current.dismissOnTouchEnd = !1, D.current.dismissOnMouseDown = !1);
			}));
		}
		function L(e, t) {
			let n = _t(e);
			if (!n) return;
			let r = Y(n, e.type, () => {
				t(e), r();
			});
		}
		function R(e) {
			E.current = "touch", L(e, F);
		}
		function z(e) {
			O.clear(), e.type === "pointerdown" && (e.button === 0 && (w.current = !0), E.current = e.pointerType), (e.type !== "mousedown" || !D.current || D.current.dismissOnMouseDown) && L(e, (e) => {
				e.type === "pointerdown" ? N(e) : k(e);
			});
		}
		function B(e) {
			if (e.type === "pointercancel" && (w.current = !1), !x.current) return;
			let n = S.current;
			c(), d() === "intentional" && (e.type === "pointercancel" ? n && s() : h(e) || (n ? s() : (typeof g != "function" || g(e)) && (t.clear(), C.current = !0, j())));
		}
		function V(e) {
			if (d() !== "sloppy" || !D.current || P(e)) return;
			let t = e.touches[0];
			if (!t) return;
			let n = Math.abs(t.clientX - D.current.startX), r = Math.abs(t.clientY - D.current.startY), i = Math.sqrt(n * n + r * r);
			i > 5 && (D.current.dismissOnTouchEnd = !0), i > 10 && (k(e), O.clear(), D.current = null);
		}
		function H(e) {
			L(e, V);
		}
		function ee(e) {
			d() === "sloppy" && D.current && !P(e) && (D.current.dismissOnTouchEnd && k(e), O.clear(), D.current = null);
		}
		function te(e) {
			L(e, ee);
		}
		let U = ze(r && ze(Y(i, "keydown", I), Y(i, "compositionstart", a), Y(i, "compositionend", o)), _ && ze(Y(i, "click", z, !0), Y(i, "pointerdown", z, !0), Y(i, "pointerup", B, !0), Y(i, "pointercancel", B, !0), Y(i, "mousedown", z, !0), Y(i, "mouseup", B, !0), Y(i, "touchstart", R, {
			capture: !0,
			passive: !0
		}), Y(i, "touchmove", H, {
			capture: !0,
			passive: !0
		}), Y(i, "touchend", te, {
			capture: !0,
			passive: !0
		})));
		return () => {
			U(), t.clear(), c(), C.current = !1;
		};
	}, [
		f,
		u,
		r,
		_,
		g,
		l,
		n,
		y,
		b,
		I,
		j,
		v,
		M,
		P,
		m,
		e,
		O,
		A
	]);
	let B = d.useMemo(() => ({
		onKeyDown: I,
		onPointerDown: F,
		onClick: F
	}), [I, F]), V = d.useMemo(() => ({
		onKeyDown: I,
		onPointerDown: z,
		onMouseDown: z,
		onClickCapture: L,
		onMouseDownCapture(e) {
			L(), R(e);
		},
		onPointerDownCapture(e) {
			L(), R(e);
		},
		onMouseUpCapture: L,
		onTouchEndCapture: L,
		onTouchMoveCapture: L
	}), [
		I,
		L,
		R,
		z
	]);
	return d.useMemo(() => n ? {
		reference: B,
		floating: V,
		trigger: B
	} : {}, [
		n,
		B,
		V
	]);
}
// node_modules/@base-ui/react/internals/useTransitionStatus.mjs
function Ai(e, t = !1, n = !1, r = !1) {
	let [i, a] = d.useState(e && t ? "idle" : void 0), [o, s] = d.useState(e && !r);
	return e && !o && (s(!0), a("starting")), !e && o && i !== "ending" && !n && a("ending"), !e && !o && i === "ending" && a(void 0), k(() => {
		if (!e && o && i !== "ending" && n) {
			let e = We.request(() => {
				a("ending");
			});
			return () => {
				We.cancel(e);
			};
		}
	}, [
		e,
		o,
		i,
		n
	]), k(() => {
		if (!e || t || i === void 0) return;
		let n = We.request(() => {
			a(void 0);
		});
		return () => {
			We.cancel(n);
		};
	}, [
		t,
		e,
		i
	]), k(() => {
		if (!e || !t) return;
		e && o && i !== "idle" && a("starting");
		let n = We.request(() => {
			a("idle");
		});
		return () => {
			We.cancel(n);
		};
	}, [
		t,
		e,
		o,
		i
	]), {
		mounted: o,
		setMounted: s,
		transitionStatus: i
	};
}
// node_modules/@base-ui/react/utils/getFiniteAnimations.mjs
function ji(e, t) {
	return e.getAnimations(t).filter((e) => {
		let t = e.effect?.getTiming();
		return t?.duration !== Infinity && t?.iterations !== Infinity;
	});
}
// node_modules/@base-ui/react/internals/useAnimationsFinished.mjs
var Mi = null;
function Ni(e) {
	if (!Mi) {
		let e = [];
		Mi = e, queueMicrotask(() => {
			Mi = null, C.flushSync(() => {
				for (let t of e) t();
			});
		});
	}
	Mi.push(e);
}
function Pi(e, t = !1, n = !1) {
	let r = Ge();
	return N((i, a = null) => {
		r.cancel();
		let o = gi(e);
		if (o == null) return;
		let s = o, c = () => {
			n ? Ni(() => {
				a?.aborted || i();
			}) : C.flushSync(i);
		};
		if (typeof s.getAnimations != "function" || globalThis.BASE_UI_ANIMATIONS_DISABLED) {
			i();
			return;
		}
		function l() {
			Promise.all(ji(s).map((e) => e.finished.then(fe))).then(() => {
				a?.aborted || c();
			}, () => {
				a?.aborted || (ji(s).some((e) => e.pending || e.playState !== "finished") ? l() : c());
			});
		}
		if (t) {
			let e = Ct;
			if (!s.hasAttribute(e)) {
				r.request(l);
				return;
			}
			let t = new MutationObserver(() => {
				s.hasAttribute(e) || (t.disconnect(), l());
			});
			t.observe(s, {
				attributes: !0,
				attributeFilter: [e]
			}), a?.addEventListener("abort", () => t.disconnect(), { once: !0 });
		} else r.request(l);
	});
}
// node_modules/@base-ui/react/internals/useOpenChangeComplete.mjs
function Fi(e) {
	let { enabled: t = !0, open: n, ref: r, batch: i = !1, onComplete: a } = e, o = N(a), s = Pi(r, n, i);
	d.useEffect(() => {
		if (!t) return;
		let e = new AbortController();
		return s(o, e.signal), () => {
			e.abort();
		};
	}, [
		t,
		n,
		o,
		s
	]);
}
// node_modules/@base-ui/react/internals/useUnmountAfterClose.mjs
function Ii(e) {
	let { open: t, ref: n, preventUnmountOnClose: r, setPreventUnmountOnClose: i, onUnmount: a, animateInitialOpen: o } = e, s = N(i), { mounted: c, setMounted: l, transitionStatus: u } = Ai(t, !1, !1, o), f = !t && r;
	k(() => {
		t && s(!1);
	}, [t, s]);
	let p = d.useRef(c), m = d.useRef(!1), h = Be(), g = () => {
		p.current = !1, l(!1), a();
	};
	k(() => {
		p.current = c, m.current && (m.current = !1, !t && c && g());
	});
	let _ = N(() => {
		p.current && (t ? (m.current = !0, h()) : g());
	});
	return Fi({
		enabled: c && !t && !f,
		open: t,
		ref: n,
		onComplete() {
			t || _();
		}
	}), {
		mounted: c,
		transitionStatus: u,
		preventUnmountingOnClose: f,
		forceUnmount: _
	};
}
// node_modules/@base-ui/react/utils/popups/popupStoreUtils.mjs
var Li = {
	tabIndex: -1,
	[vt]: ""
};
function Ri(e) {
	let t = !1;
	return e.preventUnmountOnClose = () => {
		t = !0;
	}, () => t;
}
// node_modules/@base-ui/react/utils/popups/popupTriggerMap.mjs
var zi = class {
	idMap = /* @__PURE__ */ new Map();
	add(e, t) {
		this.idMap.set(e, t);
	}
	delete(e) {
		this.idMap.delete(e);
	}
	hasElement(e) {
		for (let t of this.idMap.values()) if (t === e) return !0;
		return !1;
	}
	hasMatchingElement(e) {
		for (let t of this.idMap.values()) if (e(t)) return !0;
		return !1;
	}
	getById(e) {
		return this.idMap.get(e);
	}
	entries() {
		return this.idMap.entries();
	}
	elements() {
		return this.idMap.values();
	}
	get size() {
		return this.idMap.size;
	}
}, Bi = {
	open: (e) => e.open,
	transitionStatus: (e) => e.transitionStatus,
	domReferenceElement: (e) => e.domReferenceElement,
	referenceElement: (e) => e.positionReference ?? e.referenceElement,
	floatingElement: (e) => e.floatingElement,
	floatingId: (e) => e.floatingId
}, Vi = class extends he {
	constructor(e) {
		let { syncOnly: t, nested: n, onOpenChange: r, triggerElements: i, ...a } = e;
		super({
			...a,
			positionReference: a.referenceElement,
			domReferenceElement: a.referenceElement
		}, {
			onOpenChange: r,
			dataRef: { current: {} },
			events: di(),
			nested: n,
			triggerElements: i
		}, Bi), this.syncOnly = t;
	}
	syncOpenEvent = (e, t) => {
		(!e || !this.state.open || t != null && mt(t)) && (this.context.dataRef.current.openEvent = e ? t : void 0);
	};
	dispatchOpenChange = (e, t) => {
		this.syncOpenEvent(e, t.event);
		let n = {
			open: e,
			reason: t.reason,
			nativeEvent: t.event,
			nested: this.context.nested,
			triggerElement: t.trigger
		};
		this.context.events.emit("openchange", n);
	};
	setOpen = (e, t) => {
		this.syncOnly || this.dispatchOpenChange(e, t), this.context.onOpenChange?.(e, t);
	};
};
// node_modules/@base-ui/react/floating-ui-react/hooks/useFloatingRootContext.mjs
function Hi(e) {
	let { open: t = !1, onOpenChange: n, elements: r = {} } = e, i = Ar(), a = mi() != null, o = g(() => new Vi({
		open: t,
		transitionStatus: void 0,
		onOpenChange: n,
		referenceElement: r.reference ?? null,
		floatingElement: r.floating ?? null,
		triggerElements: new zi(),
		floatingId: i,
		syncOnly: !1,
		nested: a
	})).current;
	return k(() => {
		let e = {
			open: t,
			floatingId: i
		};
		r.reference !== void 0 && (e.referenceElement = r.reference, e.domReferenceElement = be(r.reference) ? r.reference : null), r.floating !== void 0 && (e.floatingElement = r.floating), o.update(e);
	}, [
		t,
		i,
		r.reference,
		r.floating,
		o
	]), o.context.onOpenChange = n, o.context.nested = a, o;
}
// node_modules/@base-ui/react/floating-ui-react/hooks/useListNavigation.mjs
function Ui(e) {
	return ot && e.movementX === 0 && e.movementY === 0;
}
function Wi(e, t, n) {
	switch (e) {
		case "vertical": return t;
		case "horizontal": return n;
		default: return t || n;
	}
}
function Gi(e, t) {
	return Wi(t, e === "ArrowUp" || e === "ArrowDown", e === "ArrowLeft" || e === "ArrowRight");
}
function Ki(e, t, n) {
	return Wi(t, e === "ArrowDown", n ? e === "ArrowLeft" : e === "ArrowRight") || e === "Enter" || e === " " || e === "";
}
function qi(e, t, n) {
	return Wi(t, n ? e === yt : e === bt, e === St);
}
function Ji(e, t, n, r) {
	return t === "both" || t === "horizontal" && r ? e === "Escape" : Wi(t, n ? e === bt : e === yt, e === xt);
}
function Yi(e, t) {
	let { listRef: n, activeIndex: r, onNavigate: i = () => {}, enabled: a = !0, selectedIndex: o = null, allowEscape: s = !1, loopFocus: c = !1, nested: l = !1, rtl: u = !1, virtual: f = !1, focusItemOnOpen: p = "auto", focusItemOnHover: m = !0, openOnArrowKeyDown: h = !0, disabledIndices: g = void 0, orientation: _ = "vertical", triggerOrientation: v = _, parentOrientation: y, id: b, resetOnPointerLeave: x = !0, externalTree: S, nestedReturnFocusRef: C, grid: w } = t, T = w != null, E = e.useState("open"), D = e.useState("floatingElement"), O = e.useState("domReferenceElement"), A = e.context.dataRef, j = Gt(D), M = Wt(O), P = I(j), F = mi(), L = hi(S), R = d.useRef(p), z = d.useRef(o ?? -1), B = d.useRef(null), V = d.useRef(!0), H = N((e) => {
		i(z.current === -1 ? null : z.current, e);
	}), ee = d.useRef(!!D), te = d.useRef(E), U = d.useRef(!1), W = d.useRef(!1), ne = d.useRef(null), re = I(g), ie = I(E), ae = I(o), G = I(x), oe = Ge(), se = Ge(), ce = N(() => {
		oe.cancel();
		function e(e) {
			f || (ne.current = hr(e, {
				sync: U.current,
				preventScroll: !0
			}));
		}
		let t = n.current[z.current], r = W.current;
		t && e(t), (U.current ? (e) => e() : (e) => oe.request(e))(() => {
			let i = n.current[z.current] || t;
			i && (t || e(i), me && (r || !V.current) && i.scrollIntoView?.({
				block: "nearest",
				inline: "nearest"
			}));
		});
	});
	k(() => {
		A.current.orientation = _;
	}, [A, _]), k(() => {
		E || (B.current = null), E && p === "auto" || (R.current = p);
	}, [E, p]), k(() => {
		a && (E && D ? (z.current = o ?? -1, R.current && o != null && (W.current = !0, H())) : ee.current && (z.current = -1, H()));
	}, [
		a,
		E,
		D,
		o,
		H
	]), k(() => {
		if (a) {
			if (!E) U.current = !1;
			else if (D) {
				if (r == null) {
					if (U.current = !1, ae.current != null) return;
					if (ee.current && (z.current = -1, ce()), (!te.current || !ee.current) && R.current && (B.current != null || R.current === !0 && B.current == null)) {
						let e = 0, t = () => {
							n.current[0] == null ? (e < 2 && (e ? (e) => se.request(e) : queueMicrotask)(t), e += 1) : (z.current = B.current == null || Ki(B.current, v, u) || l ? In(n) : Ln(n), B.current = null, H());
						};
						t();
					}
				} else Fn(n.current, r) || (z.current = r, ce(), W.current = !1);
			}
		}
	}, [
		a,
		E,
		D,
		r,
		ae,
		l,
		n,
		v,
		u,
		H,
		ce,
		se
	]), k(() => {
		if (!a || D || !L || f || !ee.current) return;
		let e = L.nodesRef.current, t = e.find((e) => e.id === F)?.context?.elements.floating, n = ht(J(O ?? t ?? null)), r = e.some((e) => e.context && X(e.context.elements.floating, n));
		t && !r && V.current && t.focus({ preventScroll: !0 });
	}, [
		a,
		D,
		O,
		L,
		F,
		f
	]), k(() => {
		te.current = E, ee.current = !!D;
	});
	let le = r != null, ue = N((e) => {
		if (!ie.current) return;
		let t = n.current.indexOf(e.currentTarget);
		t !== -1 && (z.current !== t || r !== t) && (z.current = t, H(e));
	}), de = N(() => y ?? L?.nodesRef.current.find((e) => e.id === F)?.context?.dataRef?.current.orientation), fe = N(() => In(n, re.current)), pe = N((t) => {
		if (V.current = !1, U.current = !0, t.which === 229 || !ie.current && t.currentTarget === P.current) return;
		if (l && Ji(t.key, _, u, T)) {
			Gi(t.key, de()) || lt(t), e.setOpen(!1, Kt($t, t.nativeEvent));
			let n = C?.current ?? O;
			q(n) && n.focus();
			return;
		}
		r != null && r !== z.current && !Fn(n.current, r) && (z.current = r);
		let i = z.current, a = In(n, g), o = Ln(n, g);
		if (M || (t.key === "Home" && (lt(t), z.current = a, H(t)), t.key === "End" && (lt(t), z.current = o, H(t))), w != null) {
			let e = w(t, z.current, n, _, c, u, g, a, o);
			if (e != null && e !== z.current && (z.current = e, H(t)), _ === "both") return;
		}
		if (Gi(t.key, _)) {
			lt(t);
			let e = ht(t.currentTarget.ownerDocument);
			if (E && !f && X(t.currentTarget, e) && !n.current.some((t) => t != null && X(t, e))) {
				z.current = Ki(t.key, _, u) ? a : o, H(t), r === z.current && ce();
				return;
			}
			let { index: l, wrapped: d } = Rn(n.current, i, {
				decrement: !Ki(t.key, _, u),
				loopFocus: c,
				allowEscape: s,
				disabledIndices: g,
				minIndex: a,
				maxIndex: o
			});
			d && (U.current = !1), z.current = l, H(t);
		}
	}), me = d.useMemo(() => ({
		onFocus(e) {
			U.current = !0, ue(e);
		},
		onClick({ currentTarget: e }) {
			f || e.focus({ preventScroll: !0 });
		},
		onMouseMove(e) {
			Ui(e) || (U.current = !0, W.current = !1, m && ue(e));
		},
		onPointerLeave(e) {
			if (!ie.current || !V.current || e.pointerType === "touch") return;
			U.current = !0;
			let t = e.relatedTarget;
			if (m && !n.current.includes(t) && G.current && (ne.current?.(), ne.current = null, z.current = -1, H(e), !f)) {
				let e = P.current, t = ht(J(e));
				e && X(e, t) && e.focus({ preventScroll: !0 });
			}
		}
	}), [
		ue,
		ie,
		P,
		m,
		n,
		H,
		G,
		f
	]), he = d.useMemo(() => f && E && le && { "aria-activedescendant": `${b}-${r}` }, [
		f,
		E,
		le,
		b,
		r
	]), ge = d.useMemo(() => ({
		...M ? {} : he,
		onKeyDown(t) {
			if (t.key === "Tab" && t.shiftKey && E && !f) {
				let n = _t(t.nativeEvent);
				if (n && !X(P.current, n)) return;
				lt(t);
				let r = Kt(Zt, t.nativeEvent);
				e.setOpen(!1, r);
				let i = C?.current ?? O;
				!r.isCanceled && q(i) && i.focus();
			} else pe(t);
		},
		onPointerMove(e) {
			Ui(e) || (V.current = !0);
		}
	}), [
		he,
		pe,
		P,
		M,
		e,
		E,
		f,
		O,
		C
	]), K = d.useMemo(() => {
		function t(t) {
			e.setOpen(!0, Kt($t, t.nativeEvent, t.currentTarget));
		}
		function n(e) {
			p === "auto" && dt(e.nativeEvent) && (R.current = !f);
		}
		function r(e) {
			R.current = p, p === "auto" && ft(e.nativeEvent) && (R.current = !0);
		}
		return {
			onKeyDown(n) {
				let r = e.select("open");
				V.current = !1;
				let i = n.key.startsWith("Arrow"), a = qi(n.key, de(), u), o = Gi(n.key, r ? _ : v), s = (l ? a : o) || n.key === "Enter" || n.key.trim() === "";
				if (f && r && (!l || Ut(n.currentTarget))) return pe(n);
				if (r || h || !i) {
					if (s) {
						let e = Gi(n.key, de());
						B.current = l && e ? null : n.key;
					}
					l ? a && (lt(n), r ? (z.current = fe(), H(n), f && P.current?.focus()) : t(n)) : o && (ae.current != null && (z.current = ae.current), lt(n), !r && h ? t(n) : pe(n), r && H(n));
				}
			},
			onFocus(t) {
				t.target === t.currentTarget && e.select("open") && !f && (z.current = -1, H(t));
			},
			onPointerDown: r,
			onPointerEnter: r,
			onMouseDown: n,
			onClick: n
		};
	}, [
		pe,
		p,
		fe,
		l,
		H,
		e,
		h,
		_,
		v,
		de,
		u,
		ae,
		f,
		P
	]), _e = d.useMemo(() => ({
		...he,
		...K
	}), [he, K]);
	return d.useMemo(() => a ? {
		reference: _e,
		floating: ge,
		item: me,
		trigger: K
	} : {}, [
		a,
		_e,
		ge,
		K,
		me
	]);
}
// node_modules/@base-ui/react/floating-ui-react/hooks/useTypeahead.mjs
function Xi(e, t) {
	let { listRef: n, elementsRef: r, activeIndex: i, onMatch: a, disabledIndices: o, onTyping: s, enabled: c = !0, resetMs: l = 750, selectedIndex: u = null } = t, f = N(s), p = e.useState("open"), m = Je(), h = d.useRef(""), g = d.useRef(u ?? i ?? -1), _ = d.useRef(null), v = N((e) => {
		function t(e) {
			return r?.current[e];
		}
		function s(e) {
			let n = t(e);
			return n && !Hn(n) || n?.matches(":disabled") ? !1 : o == null || !Bn(pe, e, o);
		}
		function c(e, t, n = 0) {
			if (e.length === 0) return -1;
			let r = (n % e.length + e.length) % e.length, i = t.toLowerCase();
			for (let t = 0; t < e.length; t += 1) {
				let n = (r + t) % e.length;
				if (e[n]?.toLowerCase().startsWith(i) && s(n)) return n;
			}
			return -1;
		}
		let d = n.current;
		if (h.current.length > 0 && e.key === " " && (lt(e), f?.(!0)), h.current.length > 0 && h.current[0] !== " " && c(d, h.current) === -1 && e.key !== " " && f?.(!1), d == null || e.key.length !== 1 || e.ctrlKey || e.metaKey || e.altKey) return;
		p && e.key !== " " && (lt(e), f?.(!0));
		let v = h.current === "";
		v && (g.current = u ?? i ?? -1), d.every((e, t) => e && s(t) ? e[0]?.toLowerCase() !== e[1]?.toLowerCase() : !0) && h.current === e.key && (h.current = "", g.current = _.current), h.current += e.key, m.start(l, () => {
			h.current = "", g.current = _.current, f?.(!1);
		});
		let y = ((v ? u ?? i ?? -1 : g.current) ?? 0) + 1, b = c(d, h.current, y);
		b === -1 ? e.key !== " " && (h.current = "", f?.(!1)) : (a?.(b, e), _.current = b);
	}), y = N((t) => {
		let n = t.relatedTarget, r = e.select("domReferenceElement"), i = e.select("floatingElement");
		X(r, n) || X(i, n) || (m.clear(), h.current = "", g.current = _.current, f?.(!1));
	});
	k(() => {
		(p || u === null) && (m.clear(), _.current = null, h.current !== "" && (h.current = "", f?.(!1)));
	}, [
		p,
		u,
		m,
		f
	]);
	let b = d.useMemo(() => ({
		onKeyDown: v,
		onBlur: y
	}), [v, y]);
	return d.useMemo(() => c ? {
		reference: b,
		floating: b
	} : {}, [c, b]);
}
// node_modules/@floating-ui/core/dist/floating-ui.core.mjs
function Zi(e, t, n) {
	let { reference: r, floating: i } = e, a = bn(t), o = xn(t), s = yn(o), c = gn(t), l = a === "y", u = r.x + r.width / 2 - i.width / 2, d = r.y + r.height / 2 - i.height / 2, f = r[s] / 2 - i[s] / 2, p;
	switch (c) {
		case "top":
			p = {
				x: u,
				y: r.y - i.height
			};
			break;
		case "bottom":
			p = {
				x: u,
				y: r.y + r.height
			};
			break;
		case "right":
			p = {
				x: r.x + r.width,
				y: d
			};
			break;
		case "left":
			p = {
				x: r.x - i.width,
				y: d
			};
			break;
		default: p = {
			x: r.x,
			y: r.y
		};
	}
	let m = _n(t);
	return m && (p[o] += f * (m === "end" ? 1 : -1) * (n && l ? -1 : 1)), p;
}
async function Qi(e, t) {
	t === void 0 && (t = {});
	let { x: n, y: r, platform: i, rects: a, elements: o, strategy: s } = e, { boundary: c = "clippingAncestors", rootBoundary: l = "viewport", elementContext: u = "floating", altBoundary: d = !1, padding: f = 0 } = hn(t, e), p = Nn(f), m = o[d ? u === "floating" ? "reference" : "floating" : u], h = Pn(await i.getClippingRect({
		element: await (i.isElement == null ? void 0 : i.isElement(m)) ?? !0 ? m : m.contextElement || await (i.getDocumentElement == null ? void 0 : i.getDocumentElement(o.floating)),
		boundary: c,
		rootBoundary: l,
		strategy: s
	})), g = u === "floating" ? {
		x: n,
		y: r,
		width: a.floating.width,
		height: a.floating.height
	} : a.reference, _ = await (i.getOffsetParent == null ? void 0 : i.getOffsetParent(o.floating)), v = await (i.isElement == null ? void 0 : i.isElement(_)) && await (i.getScale == null ? void 0 : i.getScale(_)) || {
		x: 1,
		y: 1
	}, y = Pn(i.convertOffsetParentRelativeRectToViewportRelativeRect ? await i.convertOffsetParentRelativeRectToViewportRelativeRect({
		elements: o,
		rect: g,
		offsetParent: _,
		strategy: s
	}) : g);
	return {
		top: (h.top - y.top + p.top) / v.y,
		bottom: (y.bottom - h.bottom + p.bottom) / v.y,
		left: (h.left - y.left + p.left) / v.x,
		right: (y.right - h.right + p.right) / v.x
	};
}
var $i = 50, ea = async (e, t, n) => {
	let { placement: r = "bottom", strategy: i = "absolute", middleware: a = [], platform: o } = n, s = o.detectOverflow ? o : {
		...o,
		detectOverflow: Qi
	}, c = await (o.isRTL == null ? void 0 : o.isRTL(t)), l = await o.getElementRects({
		reference: e,
		floating: t,
		strategy: i
	}), { x: u, y: d } = Zi(l, r, c), f = r, p = 0, m = {};
	for (let n = 0; n < a.length; n++) {
		let h = a[n];
		if (!h) continue;
		let { name: g, fn: _ } = h, { x: v, y, data: b, reset: x } = await _({
			x: u,
			y: d,
			initialPlacement: r,
			placement: f,
			strategy: i,
			middlewareData: m,
			rects: l,
			platform: s,
			elements: {
				reference: e,
				floating: t
			}
		});
		u = v ?? u, d = y ?? d, m[g] = {
			...m[g],
			...b
		}, x && p < $i && (p++, typeof x == "object" && (x.placement && (f = x.placement), x.rects && (l = x.rects === !0 ? await o.getElementRects({
			reference: e,
			floating: t,
			strategy: i
		}) : x.rects), {x: u, y: d} = Zi(l, f, c)), n = -1);
	}
	return {
		x: u,
		y: d,
		placement: f,
		strategy: i,
		middlewareData: m
	};
}, ta = function(e) {
	return e === void 0 && (e = {}), {
		name: "flip",
		options: e,
		async fn(t) {
			var n;
			let { placement: r, middlewareData: i, rects: a, initialPlacement: o, platform: s, elements: c } = t, { mainAxis: l = !0, crossAxis: u = !0, fallbackPlacements: d, fallbackStrategy: f = "bestFit", fallbackAxisSideDirection: p = "none", flipAlignment: m = !0, ...h } = hn(e, t);
			if ((n = i.arrow) != null && n.alignmentOffset) return {};
			let g = gn(r), _ = bn(o), v = gn(o) === o, y = await (s.isRTL == null ? void 0 : s.isRTL(c.floating)), b = d || (v || !m ? [jn(o)] : Cn(o)), x = p !== "none";
			!d && x && b.push(...An(o, m, p, y));
			let S = [o, ...b], C = await s.detectOverflow(t, h), w = [], T = i.flip?.overflows || [];
			if (l && w.push(C[g]), u) {
				let e = Sn(r, a, y);
				w.push(C[e[0]], C[e[1]]);
			}
			if (T = [...T, {
				placement: r,
				overflows: w
			}], !w.every((e) => e <= 0)) {
				let e = (i.flip?.index || 0) + 1, t = S[e];
				if (t && (u !== "alignment" || _ === bn(t) || T.every((e) => bn(e.placement) !== _ || e.overflows[0] > 0))) return {
					data: {
						index: e,
						overflows: T
					},
					reset: { placement: t }
				};
				let n = T.filter((e) => e.overflows[0] <= 0).sort((e, t) => e.overflows[1] - t.overflows[1])[0]?.placement;
				if (!n) switch (f) {
					case "bestFit": {
						let e = T.filter((e) => {
							if (x) {
								let t = bn(e.placement);
								return t === _ || t === "y";
							}
							return !0;
						}).map((e) => [e.placement, e.overflows.filter((e) => e > 0).reduce((e, t) => e + t, 0)]).sort((e, t) => e[1] - t[1])[0]?.[0];
						e && (n = e);
						break;
					}
					case "initialPlacement": n = o;
				}
				if (r !== n) return { reset: { placement: n } };
			}
			return {};
		}
	};
}, na = /*#__PURE__*/ new Set(["left", "top"]);
async function ra(e, t) {
	let { placement: n, platform: r, elements: i } = e, a = await (r.isRTL == null ? void 0 : r.isRTL(i.floating)), o = gn(n), s = _n(n), c = bn(n) === "y", l = na.has(o) ? -1 : 1, u = a && c ? -1 : 1, d = hn(t, e), { mainAxis: f, crossAxis: p, alignmentAxis: m } = typeof d == "number" ? {
		mainAxis: d,
		crossAxis: 0,
		alignmentAxis: null
	} : {
		mainAxis: d.mainAxis || 0,
		crossAxis: d.crossAxis || 0,
		alignmentAxis: d.alignmentAxis
	};
	return s && typeof m == "number" && (p = s === "end" ? m * -1 : m), c ? {
		x: p * u,
		y: f * l
	} : {
		x: f * l,
		y: p * u
	};
}
var ia = function(e) {
	return e === void 0 && (e = 0), {
		name: "offset",
		options: e,
		async fn(t) {
			var n;
			let { x: r, y: i, placement: a, middlewareData: o } = t, s = await ra(t, e);
			return a === o.offset?.placement && (n = o.arrow) != null && n.alignmentOffset ? {} : {
				x: r + s.x,
				y: i + s.y,
				data: {
					...s,
					placement: a
				}
			};
		}
	};
}, aa = function(e) {
	return e === void 0 && (e = {}), {
		name: "shift",
		options: e,
		async fn(t) {
			let { x: n, y: r, placement: i, platform: a } = t, { mainAxis: o = !0, crossAxis: s = !1, limiter: c = { fn: (e) => {
				let { x: t, y: n } = e;
				return {
					x: t,
					y: n
				};
			} }, ...l } = hn(e, t), u = {
				x: n,
				y: r
			}, d = await a.detectOverflow(t, l), f = bn(i), p = vn(f), m = u[p], h = u[f], g = (e, t) => mn(t + d[e === "y" ? "top" : "left"], t, t - d[e === "y" ? "bottom" : "right"]);
			o && (m = g(p, m)), s && (h = g(f, h));
			let _ = c.fn({
				...t,
				[p]: m,
				[f]: h
			});
			return {
				..._,
				data: {
					x: _.x - n,
					y: _.y - r,
					enabled: {
						[p]: o,
						[f]: s
					}
				}
			};
		}
	};
}, oa = function(e) {
	return e === void 0 && (e = {}), {
		options: e,
		fn(t) {
			let { x: n, y: r, placement: i, rects: a, middlewareData: o } = t, { offset: s = 0, mainAxis: c = !0, crossAxis: l = !0 } = hn(e, t), u = {
				x: n,
				y: r
			}, d = bn(i), f = vn(d), p = u[f], m = u[d], h = hn(s, t), g = typeof h == "number" ? {
				mainAxis: h,
				crossAxis: 0
			} : {
				mainAxis: h.mainAxis ?? 0,
				crossAxis: h.crossAxis ?? 0
			};
			if (c) {
				let e = f === "y" ? "height" : "width", t = a.reference[f] - a.floating[e] + g.mainAxis, n = a.reference[f] + a.reference[e] - g.mainAxis;
				p < t ? p = t : p > n && (p = n);
			}
			if (l) {
				let e = f === "y" ? "width" : "height", t = na.has(gn(i)), n = a.reference[d] - a.floating[e] + (t && o.offset?.[d] || 0) + (t ? 0 : g.crossAxis), r = a.reference[d] + a.reference[e] + (t ? 0 : o.offset?.[d] || 0) - (t ? g.crossAxis : 0);
				m < n ? m = n : m > r && (m = r);
			}
			return {
				[f]: p,
				[d]: m
			};
		}
	};
}, sa = function(e) {
	return e === void 0 && (e = {}), {
		name: "size",
		options: e,
		async fn(t) {
			let { placement: n, rects: r, platform: i, elements: a } = t, { apply: o = () => {}, ...s } = hn(e, t), c = await i.detectOverflow(t, s), l = gn(n), u = _n(n), d = bn(n) === "y", { width: f, height: p } = r.floating, m, h;
			l === "top" || l === "bottom" ? (m = l, h = u === (await (i.isRTL == null ? void 0 : i.isRTL(a.floating)) ? "start" : "end") ? "left" : "right") : (h = l, m = u === "end" ? "top" : "bottom");
			let g = p - c.top - c.bottom, _ = f - c.left - c.right, v = cn(p - c[m], g), y = cn(f - c[h], _), b = t.middlewareData.shift, x = !b, S = v, C = y;
			b != null && b.enabled.x && (C = _), b != null && b.enabled.y && (S = g), x && !u && (d ? C = f - 2 * ln(c.left, c.right) : S = p - 2 * ln(c.top, c.bottom)), await o({
				...t,
				availableWidth: C,
				availableHeight: S
			});
			let w = await i.getDimensions(a.floating);
			return f !== w.width || p !== w.height ? { reset: { rects: !0 } } : {};
		}
	};
};
// node_modules/@floating-ui/dom/dist/floating-ui.dom.mjs
function ca(e) {
	let t = Ne(e), n = parseFloat(t.width) || 0, r = parseFloat(t.height) || 0, i = q(e), a = i ? e.offsetWidth : n, o = i ? e.offsetHeight : r, s = un(n) !== a || un(r) !== o;
	return s && (n = a, r = o), {
		width: n,
		height: r,
		$: s
	};
}
function la(e) {
	return be(e) ? e : e.contextElement;
}
function ua(e) {
	let t = la(e);
	if (!q(t)) return fn(1);
	let n = t.getBoundingClientRect(), { width: r, height: i, $: a } = ca(t), o = (a ? un(n.width) : n.width) / r, s = (a ? un(n.height) : n.height) / i;
	return o && Number.isFinite(o) || (o = 1), s && Number.isFinite(s) || (s = 1), {
		x: o,
		y: s
	};
}
var da = /*#__PURE__*/ fn(0);
function fa(e) {
	let t = _e(e);
	return !je() || !t.visualViewport ? da : {
		x: t.visualViewport.offsetLeft,
		y: t.visualViewport.offsetTop
	};
}
function pa(e, t, n) {
	return t === void 0 && (t = !1), !!n && t && n === _e(e);
}
function ma(e, t, n, r) {
	t === void 0 && (t = !1), n === void 0 && (n = !1);
	let i = e.getBoundingClientRect(), a = la(e), o = fn(1);
	t && (r ? be(r) && (o = ua(r)) : o = ua(e));
	let s = pa(a, n, r) ? fa(a) : fn(0), c = (i.left + s.x) / o.x, l = (i.top + s.y) / o.y, u = i.width / o.x, d = i.height / o.y;
	if (a && r) {
		let e = _e(a), t = be(r) ? _e(r) : r, n = e, i = Re(n);
		for (; i && t !== n;) {
			let e = ua(i), t = i.getBoundingClientRect(), r = Ne(i), a = t.left + (i.clientLeft + parseFloat(r.paddingLeft)) * e.x, o = t.top + (i.clientTop + parseFloat(r.paddingTop)) * e.y;
			c *= e.x, l *= e.y, u *= e.x, d *= e.y, c += a, l += o, n = _e(i), i = Re(n);
		}
	}
	return Pn({
		width: u,
		height: d,
		x: c,
		y: l
	});
}
function ha(e, t) {
	let n = Pe(e).scrollLeft;
	return t ? t.left + n : ma(ve(e)).left + n;
}
function ga(e, t) {
	let n = e.getBoundingClientRect();
	return {
		x: n.left + t.scrollLeft - ha(e, n),
		y: n.top + t.scrollTop
	};
}
function _a(e) {
	let { elements: t, rect: n, offsetParent: r, strategy: i } = e, a = i === "fixed", o = ve(r), s = t ? we(t.floating) : !1;
	if (r === o || s && a) return n;
	let c = {
		scrollLeft: 0,
		scrollTop: 0
	}, l = fn(1), u = fn(0), d = q(r);
	if ((d || !a) && ((K(r) !== "body" || Se(o)) && (c = Pe(r)), d)) {
		let e = ma(r);
		l = ua(r), u.x = e.x + r.clientLeft, u.y = e.y + r.clientTop;
	}
	let f = o && !d && !a ? ga(o, c) : fn(0);
	return {
		width: n.width * l.x,
		height: n.height * l.y,
		x: n.x * l.x - c.scrollLeft * l.x + u.x + f.x,
		y: n.y * l.y - c.scrollTop * l.y + u.y + f.y
	};
}
function va(e) {
	return e.getClientRects ? Array.from(e.getClientRects()) : [];
}
function ya(e) {
	let t = Pe(e), n = e.ownerDocument.body, r = ln(e.scrollWidth, e.clientWidth, n.scrollWidth, n.clientWidth), i = ln(e.scrollHeight, e.clientHeight, n.scrollHeight, n.clientHeight), a = -t.scrollLeft + ha(e), o = -t.scrollTop;
	return Ne(n).direction === "rtl" && (a += ln(e.clientWidth, n.clientWidth) - r), {
		width: r,
		height: i,
		x: a,
		y: o
	};
}
var ba = 25;
function xa(e, t, n) {
	n === void 0 && (n = "viewport");
	let r = n === "layoutViewport", i = _e(e), a = ve(e), o = i.visualViewport, s = a.clientWidth, c = a.clientHeight, l = 0, u = 0;
	if (o) {
		let e = !je() || t === "fixed";
		r ? e || (l = -o.offsetLeft, u = -o.offsetTop) : (s = o.width, c = o.height, e && (l = o.offsetLeft, u = o.offsetTop));
	}
	if (ha(a) <= 0) {
		let e = a.ownerDocument, t = e.body, n = getComputedStyle(t), r = e.compatMode === "CSS1Compat" && parseFloat(n.marginLeft) + parseFloat(n.marginRight) || 0, i = Math.abs(a.clientWidth - t.clientWidth - r), o = getComputedStyle(a).scrollbarGutter === "stable both-edges" ? i / 2 : i;
		o <= ba && (s -= o);
	}
	return {
		width: s,
		height: c,
		x: l,
		y: u
	};
}
function Sa(e, t) {
	let n = ma(e, !0, t === "fixed"), r = n.top + e.clientTop, i = n.left + e.clientLeft, a = ua(e);
	return {
		width: e.clientWidth * a.x,
		height: e.clientHeight * a.y,
		x: i * a.x,
		y: r * a.y
	};
}
function Ca(e, t, n) {
	let r;
	if (t === "viewport" || t === "layoutViewport") r = xa(e, n, t);
	else if (t === "document") r = ya(ve(e));
	else if (be(t)) r = Sa(t, n);
	else {
		let n = fa(e);
		r = {
			x: t.x - n.x,
			y: t.y - n.y,
			width: t.width,
			height: t.height
		};
	}
	return Pn(r);
}
function wa(e, t) {
	let n = t.get(e);
	if (n) return n;
	let r = Le(e, [], !1).filter((e) => be(e) && K(e) !== "body"), i = null, a = Ne(e).position === "fixed", o = a ? Fe(e) : e;
	for (; be(o) && !Me(o);) {
		let e = Ne(o), t = ke(o), n = i ? i.position : a ? "fixed" : "";
		!t && (n === "fixed" || n === "absolute" && e.position === "static") ? r = r.filter((e) => e !== o) : i = e, o = Fe(o);
	}
	return t.set(e, r), r;
}
function Ta(e) {
	let { element: t, boundary: n, rootBoundary: r, strategy: i } = e, a = [...n === "clippingAncestors" ? we(t) ? [] : wa(t, this._c) : [].concat(n), r], o = Ca(t, a[0], i), s = o.top, c = o.right, l = o.bottom, u = o.left;
	for (let e = 1; e < a.length; e++) {
		let n = Ca(t, a[e], i);
		s = ln(n.top, s), c = cn(n.right, c), l = cn(n.bottom, l), u = ln(n.left, u);
	}
	return {
		width: c - u,
		height: l - s,
		x: u,
		y: s
	};
}
function Ea(e) {
	let { width: t, height: n } = ca(e);
	return {
		width: t,
		height: n
	};
}
function Da(e, t, n) {
	let r = q(t), i = ve(t), a = n === "fixed", o = ma(e, !0, a, t), s = {
		scrollLeft: 0,
		scrollTop: 0
	}, c = fn(0);
	if ((r || !a) && ((K(t) !== "body" || Se(i)) && (s = Pe(t)), r)) {
		let e = ma(t, !0, a, t);
		c.x = e.x + t.clientLeft, c.y = e.y + t.clientTop;
	}
	!r && i && (c.x = ha(i));
	let l = i && !r && !a ? ga(i, s) : fn(0);
	return {
		x: o.left + s.scrollLeft - c.x - l.x,
		y: o.top + s.scrollTop - c.y - l.y,
		width: o.width,
		height: o.height
	};
}
function Oa(e) {
	return Ne(e).position === "static";
}
function ka(e, t) {
	if (!q(e) || Ne(e).position === "fixed") return null;
	if (t) return t(e);
	let n = e.offsetParent;
	return ve(e) === n && (n = n.ownerDocument.body), n;
}
function Aa(e, t) {
	let n = _e(e);
	if (we(e)) return n;
	if (!q(e)) {
		let t = Fe(e);
		for (; t && !Me(t);) {
			if (be(t) && !Oa(t)) return t;
			t = Fe(t);
		}
		return n;
	}
	let r = ka(e, t);
	for (; r && Ce(r) && Oa(r);) r = ka(r, t);
	return r && Me(r) && Oa(r) && !ke(r) ? n : r || Ae(e) || n;
}
var ja = async function(e) {
	let t = this.getOffsetParent || Aa, n = this.getDimensions, r = await n(e.floating);
	return {
		reference: Da(e.reference, await t(e.floating), e.strategy),
		floating: {
			x: 0,
			y: 0,
			width: r.width,
			height: r.height
		}
	};
};
function Ma(e) {
	return Ne(e).direction === "rtl";
}
var Na = {
	convertOffsetParentRelativeRectToViewportRelativeRect: _a,
	getDocumentElement: ve,
	getClippingRect: Ta,
	getOffsetParent: Aa,
	getElementRects: ja,
	getClientRects: va,
	getDimensions: Ea,
	getScale: ua,
	isElement: be,
	isRTL: Ma
};
function Pa(e, t) {
	return e.x === t.x && e.y === t.y && e.width === t.width && e.height === t.height;
}
function Fa(e, t, n) {
	let r = null, i, a = ve(e);
	function o() {
		var e;
		clearTimeout(i), (e = r) == null || e.disconnect(), r = null;
	}
	function s(n, c) {
		n === void 0 && (n = !1), c === void 0 && (c = 1), o();
		let l = e.getBoundingClientRect(), { left: u, top: d, width: f, height: p } = l;
		if (n || t(), !f || !p) return;
		let m = dn(d), h = dn(a.clientWidth - (u + f)), g = dn(a.clientHeight - (d + p)), _ = dn(u), v = {
			rootMargin: -m + "px " + -h + "px " + -g + "px " + -_ + "px",
			threshold: ln(0, cn(1, c)) || 1
		}, y = !0;
		function b(t) {
			let n = t[0].intersectionRatio;
			if (!Pa(l, e.getBoundingClientRect())) return s();
			if (n !== c) {
				if (!y) return s();
				n ? s(!1, n) : i = setTimeout(() => {
					s(!1, 1e-7);
				}, 1e3);
			}
			y = !1;
		}
		try {
			r = new IntersectionObserver(b, {
				...v,
				root: a.ownerDocument
			});
		} catch {
			r = new IntersectionObserver(b, v);
		}
		r.observe(e);
	}
	let c = _e(e), l = () => s(n);
	return c.addEventListener("resize", l), s(!0), () => {
		c.removeEventListener("resize", l), o();
	};
}
function Ia(e, t, n, r) {
	r === void 0 && (r = {});
	let { ancestorScroll: i = !0, ancestorResize: a = !0, elementResize: o = typeof ResizeObserver == "function", layoutShift: s = typeof IntersectionObserver == "function", animationFrame: c = !1 } = r, l = la(e), u = i || a ? [...l ? Le(l) : [], ...t ? Le(t) : []] : [];
	u.forEach((e) => {
		i && e.addEventListener("scroll", n), a && e.addEventListener("resize", n);
	});
	let d = l && s ? Fa(l, n, a) : null, f = -1, p = null;
	o && (p = new ResizeObserver((e) => {
		let [r] = e;
		r && r.target === l && p && t && (p.unobserve(t), cancelAnimationFrame(f), f = requestAnimationFrame(() => {
			var e;
			(e = p) == null || e.observe(t);
		})), n();
	}), l && !c && p.observe(l), t && p.observe(t));
	let m, h = c ? ma(e) : null;
	c && g();
	function g() {
		let t = ma(e);
		h && !Pa(h, t) && n(), h = t, m = requestAnimationFrame(g);
	}
	return n(), () => {
		var e;
		u.forEach((e) => {
			i && e.removeEventListener("scroll", n), a && e.removeEventListener("resize", n);
		}), d?.(), (e = p) == null || e.disconnect(), p = null, c && cancelAnimationFrame(m);
	};
}
var La = ia, Ra = aa, za = ta, Ba = sa, Va = oa, Ha = (e, t, n) => {
	let r = /* @__PURE__ */ new Map(), i = n ?? {}, a = {
		...Na,
		...i.platform,
		_c: r
	};
	return ea(e, t, {
		...i,
		platform: a
	});
}, Ua = typeof document < "u" ? d.useLayoutEffect : function() {};
function Wa(e, t) {
	if (e === t) return !0;
	if (typeof e != typeof t) return !1;
	if (typeof e == "function" && e.toString() === t.toString()) return !0;
	let n, r, i;
	if (e && t && typeof e == "object") {
		if (Array.isArray(e)) {
			if (n = e.length, n !== t.length) return !1;
			for (r = n; r-- !== 0;) if (!Wa(e[r], t[r])) return !1;
			return !0;
		}
		if (i = Object.keys(e), n = i.length, n !== Object.keys(t).length) return !1;
		for (r = n; r-- !== 0;) if (!{}.hasOwnProperty.call(t, i[r])) return !1;
		for (r = n; r-- !== 0;) {
			let n = i[r];
			if (!(n === "_owner" && e.$$typeof) && !Wa(e[n], t[n])) return !1;
		}
		return !0;
	}
	return e !== e && t !== t;
}
function Ga(e) {
	return typeof window > "u" ? 1 : (e.ownerDocument.defaultView || window).devicePixelRatio || 1;
}
function Ka(e, t) {
	let n = Ga(e);
	return Math.round(t * n) / n;
}
function qa(e) {
	let t = d.useRef(e);
	return Ua(() => {
		t.current = e;
	}), t;
}
function Ja(e) {
	e === void 0 && (e = {});
	let { placement: t = "bottom", strategy: n = "absolute", middleware: r = [], platform: i, elements: { reference: a, floating: o } = {}, transform: s = !0, whileElementsMounted: c, open: l } = e, [u, f] = d.useState({
		x: 0,
		y: 0,
		strategy: n,
		placement: t,
		middlewareData: {},
		isPositioned: !1
	}), [p, m] = d.useState(r);
	Wa(p, r) || m(r);
	let [h, g] = d.useState(null), [_, v] = d.useState(null), y = d.useCallback((e) => {
		e !== w.current && (w.current = e, g(e));
	}, []), b = d.useCallback((e) => {
		e !== T.current && (T.current = e, v(e));
	}, []), x = a || h, S = o || _, w = d.useRef(null), T = d.useRef(null), E = d.useRef(u), D = c != null, O = qa(c), k = qa(i), A = qa(l), j = d.useCallback(() => {
		if (!w.current || !T.current) return;
		let e = {
			placement: t,
			strategy: n,
			middleware: p
		};
		k.current && (e.platform = k.current), Ha(w.current, T.current, e).then((e) => {
			let t = {
				...e,
				isPositioned: A.current !== !1
			};
			M.current && !Wa(E.current, t) && (E.current = t, C.flushSync(() => {
				f(t);
			}));
		});
	}, [
		p,
		t,
		n,
		k,
		A
	]);
	Ua(() => {
		l === !1 && E.current.isPositioned && (E.current.isPositioned = !1, f((e) => ({
			...e,
			isPositioned: !1
		})));
	}, [l]);
	let M = d.useRef(!1);
	Ua(() => (M.current = !0, () => {
		M.current = !1;
	}), []), Ua(() => {
		if (x && (w.current = x), S && (T.current = S), x && S) {
			if (O.current) return O.current(x, S, j);
			j();
		}
	}, [
		x,
		S,
		j,
		O,
		D
	]);
	let N = d.useMemo(() => ({
		reference: w,
		floating: T,
		setReference: y,
		setFloating: b
	}), [y, b]), P = d.useMemo(() => ({
		reference: x,
		floating: S
	}), [x, S]), F = d.useMemo(() => {
		let e = {
			position: n,
			left: 0,
			top: 0
		};
		if (!P.floating) return e;
		let t = Ka(P.floating, u.x), r = Ka(P.floating, u.y);
		return s ? {
			...e,
			transform: "translate(" + t + "px, " + r + "px)",
			...Ga(P.floating) >= 1.5 && { willChange: "transform" }
		} : {
			position: n,
			left: t,
			top: r
		};
	}, [
		n,
		s,
		P.floating,
		u.x,
		u.y
	]);
	return d.useMemo(() => ({
		...u,
		update: j,
		refs: N,
		elements: P,
		floatingStyles: F
	}), [
		u,
		j,
		N,
		P,
		F
	]);
}
var Ya = (e, t) => {
	let n = La(e);
	return {
		name: n.name,
		fn: n.fn,
		options: [e, t]
	};
}, Xa = (e, t) => {
	let n = Ra(e);
	return {
		name: n.name,
		fn: n.fn,
		options: [e, t]
	};
}, Za = (e, t) => ({
	fn: Va(e).fn,
	options: [e, t]
}), Qa = (e, t) => {
	let n = za(e);
	return {
		name: n.name,
		fn: n.fn,
		options: [e, t]
	};
}, $a = (e, t) => {
	let n = Ba(e);
	return {
		name: n.name,
		fn: n.fn,
		options: [e, t]
	};
}, eo = /*#__PURE__*/ d.createContext(void 0), to = /*#__PURE__*/ d.createContext(void 0);
function no() {
	let e = d.useContext(eo);
	if (e === void 0) throw Error(z(60));
	return e;
}
function ro() {
	let e = d.useContext(to);
	if (e === void 0) throw Error(z(61));
	return e;
}
// node_modules/@base-ui/react/field/control/FieldControlDataAttributes.mjs
var io = "data-valid", ao = "data-invalid", oo = {
	badInput: !1,
	customError: !1,
	patternMismatch: !1,
	rangeOverflow: !1,
	rangeUnderflow: !1,
	stepMismatch: !1,
	tooLong: !1,
	tooShort: !1,
	typeMismatch: !1,
	valid: null,
	valueMissing: !1
}, so = {
	disabled: !1,
	valid: null,
	touched: !1,
	dirty: !1,
	filled: !1,
	focused: !1
}, co = { valid(e) {
	return e === null ? null : e ? { [io]: "" } : { [ao]: "" };
} }, lo = {
	invalid: void 0,
	name: void 0,
	validityData: {
		state: oo,
		errors: [],
		error: "",
		value: "",
		initialValue: null
	},
	setValidityData: fe,
	disabled: void 0,
	setTouched: fe,
	setDirty: fe,
	setFilled: fe,
	setFocused: fe,
	focusOwnerRef: { current: void 0 },
	validationMode: "onSubmit",
	shouldValidateOnChange: () => !1,
	state: so,
	registerFieldControl: fe,
	validation: {
		getValidationProps: (e, t = me) => t,
		inputRef: { current: null },
		registeredInputs: /* @__PURE__ */ new Map(),
		registerInput: fe,
		getInputControl: () => null,
		commit: async () => {},
		change: fe
	}
}, uo = /*#__PURE__*/ d.createContext(lo);
function fo(e = !0) {
	let t = d.useContext(uo);
	if (t.setValidityData === fe && !e) throw Error(z(28));
	return t;
}
// node_modules/@base-ui/react/internals/field-register-control/useRegisterFieldControl.mjs
function po(e, t, n, r, i = !0, a) {
	let { registerFieldControl: o } = fo(), s = g(() => Symbol());
	k(() => {
		let c = s.current;
		i ? o(c, {
			controlRef: e,
			getValue: r,
			id: t,
			name: a,
			value: n
		}) : o(c, void 0);
	}, [
		e,
		i,
		r,
		t,
		a,
		o,
		s,
		n
	]), k(() => {
		let e = s.current;
		return () => {
			o(e, void 0);
		};
	}, [o, s]);
}
// node_modules/@base-ui/react/internals/useBaseUiId.mjs
function mo(e) {
	return Ar(e, "base-ui");
}
// node_modules/@base-ui/react/internals/labelable-provider/LabelableContext.mjs
var ho = /*#__PURE__*/ d.createContext({
	controlId: void 0,
	registerControlId: fe,
	resetControlId: fe,
	labelId: void 0,
	setLabelId: fe,
	messageIds: [],
	setMessageIds: fe,
	getDescriptionProps: (e) => e
});
function go() {
	return d.useContext(ho);
}
// node_modules/@base-ui/react/internals/labelable-provider/useLabelableId.mjs
function _o(e = {}) {
	let { id: t, enabled: n = !0 } = e, { controlId: r, registerControlId: i, resetControlId: a } = go(), o = mo(), s = g(() => Symbol()), c = d.useRef(!1), l = d.useRef(!1), u = N(() => {
		c.current && i !== fe && (c.current = !1, i(s.current, void 0));
	});
	return k(() => {
		if (!n || i === fe) {
			u();
			return;
		}
		let e;
		if (t !== void 0) l.current = !0, e = t;
		else if (l.current) e = o;
		else {
			a();
			return;
		}
		e === void 0 ? u() : (c.current = !0, i(s.current, e));
	}, [
		t,
		n,
		i,
		a,
		o,
		s,
		u
	]), k(() => u, [u]), (n ? r : void 0) ?? t ?? o;
}
// node_modules/@base-ui/utils/areArraysEqual.mjs
function vo(e, t, n = Object.is) {
	let { length: r } = e;
	if (r !== t.length) return !1;
	for (let i = 0; i < r; i += 1) if (!n(e[i], t[i])) return !1;
	return !0;
}
// node_modules/@base-ui/react/internals/itemEquality.mjs
var yo = (e, t) => Object.is(e, t);
function bo(e, t, n) {
	return e == null || t == null ? Object.is(e, t) : n(e, t);
}
function xo(e, t, n) {
	return Array.isArray(e) && Array.isArray(t) ? !vo(e, t, (e, t) => bo(e, t, n)) : e !== t;
}
function So(e, t, n) {
	return e ? e.some((e) => e !== void 0 && bo(t, e, n)) : !1;
}
function Co(e, t, n) {
	return e ? e.findIndex((e) => e !== void 0 && bo(e, t, n)) : -1;
}
function wo(e, t) {
	if (t !== yo) return (n) => So(e, n, t);
	let n = new Set(e);
	return n.delete(void 0), (t) => n.has(t) && (t !== 0 || e.some((e) => Object.is(t, e)));
}
function To(e, t, n, r) {
	let i = r && Array.isArray(t) ? e.findIndex(wo(t, n)) : Co(e, t, n);
	return i === -1 ? null : i;
}
function Eo(e, t, n, r, i, a) {
	return So(r, t, i) ? a != null && e > a && So(r, n[a], i) ? a : e : e === a ? To(n, r, i, !0) : a;
}
function Do(e, t, n) {
	return e.filter((e) => !bo(t, e, n));
}
// node_modules/@base-ui/react/internals/serializeValue.mjs
function Oo(e) {
	if (e == null) return "";
	if (typeof e == "string") return e;
	try {
		return JSON.stringify(e);
	} catch {
		return String(e);
	}
}
// node_modules/@base-ui/react/internals/resolveValueLabel.mjs
function ko(e) {
	return typeof e == "object" && !!e && Array.isArray(e.items);
}
function Ao(e) {
	return ko(e?.[0]);
}
function jo(e) {
	return Ao(e) ? e.flatMap((e) => e.items) : e;
}
function Mo(e) {
	if (!Array.isArray(e)) return e != null && "null" in e;
	let t = e;
	if (Ao(t)) {
		for (let e of t) for (let t of e.items) if (t && t.value == null && t.label != null) return !0;
		return !1;
	}
	for (let e of t) if (e && e.value == null && e.label != null) return !0;
	return !1;
}
function No(e, t) {
	if (t && e != null) return t(e) ?? "";
	if (e && typeof e == "object") {
		if ("label" in e && e.label != null) return String(e.label);
		if ("value" in e) return String(e.value);
	}
	return Oo(e);
}
function Po(e, t) {
	return t && e != null ? t(e) ?? "" : e && typeof e == "object" && "value" in e && "label" in e ? Oo(e.value) : Oo(e);
}
function Fo(e, t, n) {
	function r() {
		return No(e, n);
	}
	if (n && e != null) return n(e);
	if (e && typeof e == "object" && "label" in e && e.label != null) return e.label;
	if (t && !Array.isArray(t)) return (Object.hasOwn(t, e) ? t[e] : void 0) ?? r();
	if (Array.isArray(t)) {
		let n = jo(t);
		if (typeof e != "object" || !e) {
			let t = n.find((t) => t.value === e);
			return t && t.label != null ? t.label : r();
		}
		if ("value" in e) {
			let t = n.find((t) => t && t.value === e.value);
			if (t && t.label != null) return t.label;
		}
	}
	return r();
}
function Io(e, t, n) {
	return e.reduce((e, r, i) => (i > 0 && e.push(", "), e.push(/*#__PURE__*/ (0, w.jsx)(d.Fragment, { children: Fo(r, t, n) }, i)), e), []);
}
// node_modules/@base-ui/react/select/store.mjs
var Lo = {
	id: (e) => e.id,
	labelId: (e) => e.labelId,
	modal: (e) => e.modal,
	multiple: (e) => e.multiple,
	disabled: (e) => e.disabled,
	readOnly: (e) => e.readOnly,
	required: (e) => e.required,
	highlightItemOnHover: (e) => e.highlightItemOnHover,
	items: (e) => e.items,
	itemToStringLabel: (e) => e.itemToStringLabel,
	isItemEqualToValue: (e) => e.isItemEqualToValue,
	value: (e) => e.value,
	hasSelectedValue: (e) => {
		let { value: t, multiple: n, itemToStringValue: r } = e;
		return t == null ? !1 : n && Array.isArray(t) ? t.length > 0 : Po(t, r) !== "";
	},
	hasNullItemLabel: (e, t) => t ? Mo(e.items) : !1,
	open: (e) => e.open,
	mounted: (e) => e.mounted,
	forceMount: (e) => e.forceMount,
	transitionStatus: (e) => e.transitionStatus,
	openMethod: (e) => e.openMethod,
	activeIndex: (e) => e.activeIndex,
	selectedIndex: (e) => e.selectedIndex,
	isActive: (e, t) => e.activeIndex === t,
	isSelected: (e, t) => {
		let n = e.isItemEqualToValue, r = e.value;
		return e.multiple ? Array.isArray(r) && r.some((e) => bo(t, e, n)) : bo(t, r, n);
	},
	isSelectedByFocus: (e, t) => e.selectedIndex === t,
	popupProps: (e) => e.popupProps,
	triggerProps: (e) => e.triggerProps,
	itemRoot: (e) => e.itemRoot,
	triggerElement: (e) => e.triggerElement,
	positionerElement: (e) => e.positionerElement,
	listElement: (e) => e.listElement,
	popupSide: (e) => e.popupSide,
	scrollUpArrowVisible: (e) => e.scrollUpArrowVisible,
	scrollDownArrowVisible: (e) => e.scrollDownArrowVisible,
	hasScrollArrows: (e) => e.hasScrollArrows
}, Ro = /*#__PURE__*/ d.createContext({
	elementRef: { current: null },
	formRef: { current: { fields: /* @__PURE__ */ new Map() } },
	errors: {},
	clearErrors: fe,
	validationMode: "onSubmit",
	submitCountRef: { current: 0 }
});
function zo() {
	return d.useContext(Ro);
}
// node_modules/@base-ui/react/internals/useValueChanged.mjs
function Bo(e, t) {
	let n = d.useRef(e), r = N(t);
	k(() => {
		n.current !== e && r(n.current), n.current = e;
	}, [e, r]);
}
// node_modules/@base-ui/utils/useEnhancedClickHandler.mjs
function Vo(e) {
	let t = d.useRef(""), n = d.useCallback((n) => {
		n.defaultPrevented || (t.current = n.pointerType, e(n, n.pointerType));
	}, [e]);
	return {
		onClick: d.useCallback((n) => {
			n.detail === 0 ? e(n, "keyboard") : ("pointerType" in n ? e(n, n.pointerType) : e(n, t.current), t.current = "");
		}, [e]),
		onPointerDown: n
	};
}
// node_modules/@base-ui/react/utils/useOpenInteractionType.mjs
function Ho(e, t) {
	let { onClick: n, onPointerDown: r } = Vo(N((n, r) => {
		(typeof e == "function" ? e() : e) || t(r || (tt ? "touch" : ""));
	}));
	return d.useMemo(() => ({
		onClick: n,
		onPointerDown: r
	}), [n, r]);
}
function Uo(e) {
	let [t, n] = d.useState(null), r = Ho(e, n);
	return Bo(e, (t) => {
		t && !e && n(null);
	}), d.useMemo(() => ({
		openMethod: t,
		triggerProps: r
	}), [t, r]);
}
// node_modules/@base-ui/utils/clamp.mjs
function Wo(e, t = -(2 ** 53 - 1), n = 2 ** 53 - 1) {
	return Math.max(t, Math.min(e, n));
}
function Go(e, t) {
	return Math.max(0, e - t);
}
function Ko(e, t) {
	if (t <= 0) return 0;
	let n = Wo(e, 0, t), r = n, i = t - n, a = r <= 1, o = i <= 1;
	return a && o ? r <= i ? 0 : t : a ? 0 : o ? t : n;
}
// node_modules/@base-ui/react/select/root/SelectRoot.mjs
function qo(e) {
	let { id: t, value: n, defaultValue: r = null, onValueChange: i, open: a, defaultOpen: o = !1, onOpenChange: s, name: c, form: l, autoComplete: u, disabled: f = !1, readOnly: h = !1, required: v = !1, modal: y = !0, actionsRef: b, inputRef: x, onOpenChangeComplete: S, items: C, multiple: A = !1, itemToStringLabel: j, itemToStringValue: M, isItemEqualToValue: P = yo, highlightItemOnHover: F = !0, children: L } = e, { clearErrors: R } = zo(), { setDirty: z, setTouched: B, setFocused: V, validityData: H, setFilled: ee, name: te, disabled: U, validation: W, validationMode: ne } = fo(), re = _o({ id: t }), ie = U || f, ae = te ?? c, [G, oe] = O({
		controlled: n,
		default: A ? r ?? pe : r,
		name: "Select",
		state: "value"
	}), [se, ce] = O({
		controlled: a,
		default: o,
		name: "Select",
		state: "open"
	}), le = d.useRef([]), ue = d.useRef([]), de = d.useRef(null), ge = d.useRef(null), K = d.useRef(0), _e = d.useRef(null), ve = d.useRef([]), ye = d.useRef(!1), be = d.useRef(null), q = d.useRef(null), xe = d.useRef({
		allowSelectedMouseUp: !1,
		allowUnselectedMouseUp: !1,
		dragY: 0
	}), Se = d.useRef(!1), Ce = d.useRef(G), { openMethod: we, triggerProps: Te } = Uo(se), Ee = g(() => new he({
		id: re,
		labelId: void 0,
		modal: y,
		multiple: A,
		disabled: ie,
		readOnly: h,
		required: v,
		highlightItemOnHover: F,
		itemToStringLabel: j,
		itemToStringValue: M,
		isItemEqualToValue: P,
		value: G,
		open: se,
		mounted: se,
		transitionStatus: void 0,
		items: C,
		forceMount: !1,
		openMethod: null,
		activeIndex: null,
		selectedIndex: null,
		popupProps: me,
		triggerProps: me,
		itemRoot: {
			props: me,
			multiple: A,
			disabled: ie,
			readOnly: h,
			isItemEqualToValue: P
		},
		triggerElement: null,
		positionerElement: null,
		listElement: null,
		popupSide: null,
		scrollUpArrowVisible: !1,
		scrollDownArrowVisible: !1,
		hasScrollArrows: !1
	}, {
		setValue: fe,
		setOpen: fe,
		handleScrollArrowVisibility: fe,
		onOpenChangeComplete: fe,
		listRef: le,
		popupRef: de,
		scrollHandlerRef: ge,
		scrollArrowsMountedCountRef: K,
		valueRef: _e,
		valuesRef: ve,
		labelsRef: ue,
		typingRef: ye,
		selectionRef: xe,
		firstItemTextRef: be,
		selectedItemTextRef: q,
		alignItemWithTriggerActiveRef: Se,
		initialValueRef: Ce
	}, Lo)).current, [De, Oe] = d.useState(!1), { mounted: ke, transitionStatus: Ae, forceUnmount: je } = Ii({
		open: se,
		ref: de,
		preventUnmountOnClose: De,
		setPreventUnmountOnClose: Oe,
		onUnmount() {
			Ee.update({
				activeIndex: null,
				openMethod: null,
				scrollUpArrowVisible: !1,
				scrollDownArrowVisible: !1
			}), S?.(!1);
		}
	}), Me = Ee.useState("activeIndex"), Ne = Ee.useState("selectedIndex"), Pe = Ee.useState("triggerElement"), Fe = Ee.useState("positionerElement"), Ie = E(we), Le = we ?? Ie, Re = d.useMemo(() => A ? "" : Po(G, M), [
		A,
		G,
		M
	]), ze = d.useMemo(() => A && Array.isArray(G) ? G.map((e) => Po(e, M)) : Po(G, M), [
		A,
		G,
		M
	]);
	po(I(Pe), re, G, N(() => ze), !ie, c);
	let J = A ? Array.isArray(G) && G.length > 0 : G != null && Re !== "";
	k(() => {
		ee(J);
	}, [J, ee]), k(function() {
		let e = To(ve.current, G, P, A);
		e === null && (q.current = null), se || Ee.set("selectedIndex", e);
	}, [
		A,
		se,
		G,
		P,
		Ee
	]), Bo(G, () => {
		R(ae), z(xo(G, H.initialValue, P)), W.change(G);
	});
	let Y = N((e, t) => {
		let n = t, r = Ri(n);
		s?.(e, n), t.isCanceled || (e || Oe(r()), ce(e), e || t.reason !== "focus-out" && t.reason !== "outside-press" || (B(!0), V(!1), ne === "onBlur" && W.commit(G)));
	});
	d.useImperativeHandle(b, () => ({
		unmount: je,
		close: () => {
			Ee.state.open && Y(!1, Kt(an));
		}
	}), [
		je,
		Y,
		Ee
	]);
	let Be = N((e, t) => {
		i?.(e, t), t.isCanceled || oe(e);
	}), Ve = N((e) => {
		let t = Go(e.scrollHeight, e.clientHeight), n = Ko(e.scrollTop, t), r = n > 0, i = n < t;
		Ee.set("scrollUpArrowVisible", r), Ee.set("scrollDownArrowVisible", i);
	}), He = Hi({
		open: se,
		onOpenChange: Y,
		elements: {
			reference: Pe,
			floating: Fe
		}
	}), Ue = Ei(He, {
		enabled: !ie,
		event: "mousedown"
	}), We = ki(He), Ge = Yi(He, {
		enabled: !ie,
		listRef: le,
		activeIndex: Me,
		selectedIndex: Ne,
		disabledIndices: pe,
		onNavigate(e) {
			(e !== null || se) && Ee.set("activeIndex", e);
		},
		focusItemOnHover: F
	}), Ke = Xi(He, {
		enabled: !ie && (se || !h && !A),
		listRef: ue,
		activeIndex: Me,
		selectedIndex: Ne,
		disabledIndices: (e) => D(le.current[e]),
		onMatch(e) {
			se ? Ee.set("activeIndex", e) : Be(ve.current[e], Kt(qt));
		},
		onTyping(e) {
			ye.current = e;
		}
	}), qe = d.useMemo(() => Lr(Ke.reference, Ge.reference, We.reference, Ue.reference, Te), [
		Ue.reference,
		Ke.reference,
		Ge.reference,
		We.reference,
		Te
	]), Je = d.useMemo(() => Lr(Li, Ke.floating, Ge.floating, We.floating), [
		Ke.floating,
		Ge.floating,
		We.floating
	]), Ye = Ge.item ?? me, Xe = d.useMemo(() => ({
		props: Ye,
		multiple: A,
		disabled: ie,
		readOnly: h,
		isItemEqualToValue: P
	}), [
		Ye,
		A,
		ie,
		h,
		P
	]);
	Ee.useContextCallback("setValue", Be), Ee.useContextCallback("setOpen", Y), Ee.useContextCallback("handleScrollArrowVisibility", Ve), Ee.useContextCallback("onOpenChangeComplete", S), T(() => {
		Ee.update({
			popupProps: Je,
			triggerProps: qe,
			itemRoot: Xe
		});
	}), Ee.useSyncedValues({
		id: re,
		modal: y,
		multiple: A,
		disabled: ie,
		readOnly: h,
		required: v,
		highlightItemOnHover: F,
		value: G,
		open: se,
		mounted: ke,
		transitionStatus: Ae,
		popupProps: Je,
		triggerProps: qe,
		itemRoot: Xe,
		items: C,
		itemToStringLabel: j,
		itemToStringValue: M,
		isItemEqualToValue: P,
		openMethod: Le
	});
	let Ze = _(x, W.inputRef), Qe = A ? void 0 : ae, $e = d.useMemo(() => !A || !Array.isArray(G) || !ae ? null : G.map((e) => {
		let t = Po(e, M);
		return /*#__PURE__*/ (0, w.jsx)("input", {
			type: "hidden",
			form: l,
			name: ae,
			value: t,
			disabled: ie
		}, t);
	}), [
		A,
		G,
		l,
		ae,
		M,
		ie
	]);
	return /*#__PURE__*/ (0, w.jsxs)(eo.Provider, {
		value: Ee,
		children: [
			/*#__PURE__*/ (0, w.jsx)(to.Provider, {
				value: He,
				children: L
			}),
			/*#__PURE__*/ (0, w.jsx)("input", {
				...W.getValidationProps(ie, {
					onFocus() {
						Ee.state.triggerElement?.focus({ focusVisible: !0 });
					},
					onChange(e) {
						if (e.nativeEvent.defaultPrevented || ie || h) return;
						let t = e.currentTarget.value, n = Kt(qt, e.nativeEvent);
						function r() {
							if (A) return;
							let e = t.toLowerCase(), r = ve.current.findIndex((t) => Po(t, M).toLowerCase() === e || No(t, j).toLowerCase() === e);
							r === -1 && (r = ve.current.findIndex((t, n) => {
								let r = ue.current[n];
								return r != null && r.toLowerCase() === e;
							}));
							let i = ve.current[r];
							i != null && Be(i, n);
						}
						Ee.set("forceMount", !0), queueMicrotask(r);
					}
				}),
				id: re && Qe == null ? `${re}-hidden-input` : void 0,
				form: l,
				name: Qe,
				autoComplete: u,
				value: Re,
				disabled: ie,
				required: v && !(A && J),
				readOnly: h,
				ref: Ze,
				style: ae ? m : p,
				tabIndex: -1,
				"aria-hidden": !0,
				suppressHydrationWarning: !0
			}),
			$e
		]
	});
}
// node_modules/@base-ui/react/utils/resolveAriaLabelledBy.mjs
function Jo(e, t) {
	return e ?? t;
}
// node_modules/@base-ui/react/internals/field-root-context/useSetFieldFocused.mjs
function Yo(e, t, n) {
	let { setFocused: r, focusOwnerRef: i } = fo(), a = N((t) => {
		(t ? !e : i.current === a) && (i.current = t && a, n?.(t), r(t));
	});
	return k(() => {
		let e = t.current;
		return e?.getRootNode()?.activeElement === e && a(!0), () => a(!1);
	}, [
		e,
		t,
		a
	]), a;
}
// node_modules/@base-ui/react/utils/getPseudoElementBounds.mjs
var Xo = 5;
function Zo(e, t) {
	let n = Qo(t);
	return e.clientX >= n.left - Xo && e.clientX <= n.right + Xo && e.clientY >= n.top - Xo && e.clientY <= n.bottom + Xo;
}
function Qo(e) {
	let t = e.getBoundingClientRect(), n = _e(e);
	if (ct) return t;
	let r = n.getComputedStyle(e, "::before"), i = n.getComputedStyle(e, "::after");
	if (r.content === "none" && i.content === "none") return t;
	let a = parseFloat(r.width) || 0, o = parseFloat(r.height) || 0, s = parseFloat(i.width) || 0, c = parseFloat(i.height) || 0, l = Math.max(t.width, a, s), u = Math.max(t.height, o, c), d = l - t.width, f = u - t.height;
	return {
		left: t.left - d / 2,
		right: t.right + d / 2,
		top: t.top - f / 2,
		bottom: t.bottom + f / 2
	};
}
// node_modules/@base-ui/react/internals/composite/root/CompositeRootContext.mjs
var $o = /*#__PURE__*/ d.createContext(void 0);
function es(e = !1) {
	let t = d.useContext($o);
	if (t === void 0 && !e) throw Error(z(16));
	return t;
}
// node_modules/@base-ui/react/utils/useFocusableWhenDisabled.mjs
function ts(e) {
	let { focusableWhenDisabled: t, disabled: n, composite: r = !1, tabIndex: i = 0, isNativeButton: a } = e, o = r && t !== !1, s = r && t === !1;
	return { props: d.useMemo(() => {
		let e = { onKeyDown(e) {
			n && t && e.key !== "Tab" && e.preventDefault();
		} };
		return r || (e.tabIndex = i, !a && n && (e.tabIndex = t ? i : -1)), (a && (t || o) || !a && n) && (e["aria-disabled"] = n), a && (!t || s) && (e.disabled = n), e;
	}, [
		r,
		n,
		t,
		o,
		s,
		a,
		i
	]) };
}
// node_modules/@base-ui/react/utils/dispatchClickWithModifiers.mjs
function ns(e, t, { detail: n = 0, pointerType: r = "" } = {}) {
	e.dispatchEvent(new (_e(e)).PointerEvent("click", {
		bubbles: !0,
		cancelable: !0,
		composed: !0,
		detail: n,
		pointerType: r,
		shiftKey: t.shiftKey,
		ctrlKey: t.ctrlKey,
		altKey: t.altKey,
		metaKey: t.metaKey
	}));
}
// node_modules/@base-ui/react/internals/use-button/useButton.mjs
function rs(e = {}) {
	let { disabled: t = !1, focusableWhenDisabled: n, tabIndex: r = 0, native: i = !0, composite: a } = e, o = d.useRef(null), s = es(!0), c = a ?? s !== void 0, { props: l } = ts({
		focusableWhenDisabled: n,
		disabled: t,
		composite: c,
		tabIndex: r,
		isNativeButton: i
	}), u = d.useCallback(() => {
		let e = o.current;
		is(e) && c && t && l.disabled === void 0 && e.disabled && (e.disabled = !1);
	}, [
		t,
		l.disabled,
		c
	]);
	return k(u, [u]), {
		getButtonProps: d.useCallback((e = {}) => {
			let { onClick: n, onMouseDown: r, onKeyUp: a, onKeyDown: o, onPointerDown: s, ...u } = e;
			return Lr({
				onClick(e) {
					t ? e.preventDefault() : n?.(e);
				},
				onMouseDown(e) {
					t || r?.(e);
				},
				onKeyDown(e) {
					if (t || (qr(e), o?.(e), e.baseUIHandlerPrevented)) return;
					let n = e.target === e.currentTarget, r = e.currentTarget, a = is(r), s = !i && as(r), l = n && (i ? a : !s), u = e.key === "Enter", d = e.key === " ", f = r.getAttribute("role"), p = f?.startsWith("menuitem") || f === "option" || f === "gridcell";
					if (n && c && d) {
						if (e.defaultPrevented && p) return;
						e.preventDefault(), (!i || a) && (e.preventBaseUIHandler(), ns(r, e));
					} else !l || i || !d && !u ? n && s && d && e.preventDefault() : e.defaultPrevented || (e.preventDefault(), u && (e.preventBaseUIHandler(), ns(r, e)));
				},
				onKeyUp(e) {
					t || (qr(e), a?.(e), e.target === e.currentTarget && i && c && is(e.currentTarget) && e.key === " " ? e.preventDefault() : e.baseUIHandlerPrevented || e.target !== e.currentTarget || i || c || e.defaultPrevented || e.key !== " " || (e.preventBaseUIHandler(), ns(e.currentTarget, e)));
				},
				onPointerDown(e) {
					t ? e.preventDefault() : s?.(e);
				}
			}, i ? { type: "button" } : { role: "button" }, l, u);
		}, [
			t,
			l,
			c,
			i
		]),
		buttonRef: N((e) => {
			o.current = e, u();
		})
	};
}
function is(e) {
	return q(e) && e.tagName === "BUTTON";
}
function as(e) {
	return q(e) && e.tagName === "A" && !!e.href;
}
var os = "data-popup-side", ss = 400, cs = {
	...zt,
	...co,
	popupSide: (e) => e ? { [os]: e } : null,
	value: () => null
}, ls = /*#__PURE__*/ d.forwardRef(function(e, t) {
	let { render: n, className: r, id: i, disabled: a = !1, nativeButton: o = !0, style: s, ...c } = e, { setTouched: l, validationMode: u, validation: f, state: p, disabled: m } = fo(), { labelId: h } = go(), g = no(), _ = g.useState("readOnly"), v = g.useState("required"), y = g.useState("disabled"), b = m || y || a, x = g.useState("open"), S = g.useState("mounted"), C = g.useState("value"), w = g.useState("triggerProps"), T = g.useState("positionerElement"), E = g.useState("listElement"), D = g.useState("popupSide"), O = g.useState("id"), k = g.useState("labelId"), A = g.useState("hasSelectedValue"), j = S && T ? D : null, M = i ?? O, N = Jo(h, k);
	_o({ id: i });
	let P = I(T), F = d.useRef(null), L = Yo(b, F), { getButtonProps: R, buttonRef: z } = rs({
		disabled: b,
		native: o
	}), B = g.useStateSetter("triggerElement"), V = Je(), H = Je(), ee = Je();
	d.useEffect(() => {
		if (x) return ee.start(ss, () => {
			g.context.selectionRef.current.allowUnselectedMouseUp = !0, g.context.selectionRef.current.allowSelectedMouseUp = !0;
		}), () => {
			ee.clear();
		};
		g.context.selectionRef.current = {
			allowSelectedMouseUp: !1,
			allowUnselectedMouseUp: !1,
			dragY: 0
		}, H.clear();
	}, [
		x,
		g,
		H,
		ee
	]);
	let te = Lr(w, {
		id: M,
		role: "combobox",
		"aria-expanded": x,
		"aria-haspopup": "listbox",
		"aria-controls": x ? E?.id ?? Gt(T)?.id : void 0,
		"aria-labelledby": N,
		"aria-readonly": _ || void 0,
		"aria-required": v || void 0,
		tabIndex: b ? -1 : 0,
		onFocus(e) {
			L(!0), x && g.context.alignItemWithTriggerActiveRef.current && g.context.setOpen(!1, Kt(qt, e.nativeEvent)), V.start(0, () => {
				g.set("forceMount", !0);
			});
		},
		onBlur(e) {
			X(T, e.relatedTarget) || (l(!0), L(!1), u === "onBlur" && f.commit(C));
		},
		onMouseDown(e) {
			if (x) return;
			let t = J(e.currentTarget);
			function n(e) {
				if (!F.current) return;
				let t = e.target;
				X(F.current, t) || X(P.current, t) || Zo(e, F.current) || g.context.setOpen(!1, Kt(en, e));
			}
			H.start(0, () => {
				t.addEventListener("mouseup", n, { once: !0 });
			});
		}
	}, c, R), U = f.getValidationProps(b, te);
	U.role = "combobox";
	let W = {
		...p,
		open: x,
		disabled: b,
		value: C,
		readOnly: _,
		popupSide: j,
		placeholder: !A
	};
	return Xr("button", e, {
		ref: [
			t,
			F,
			z,
			B
		],
		state: W,
		stateAttributesMapping: cs,
		props: U
	});
}), us = { value: () => null }, ds = /*#__PURE__*/ d.forwardRef(function(e, t) {
	let { className: n, render: r, children: i, placeholder: a, style: o, ...s } = e, c = no(), l = c.useState("value"), u = c.useState("items"), d = c.useState("itemToStringLabel"), f = c.useState("hasSelectedValue"), p = !f && a != null && i == null, m = c.useState("hasNullItemLabel", p), h = {
		value: l,
		placeholder: !f
	}, g = null;
	return g = typeof i == "function" ? i(l) : i ?? (p && !m ? a : Array.isArray(l) ? Io(l, u, d) : Fo(l, u, d)), Xr("span", e, {
		state: h,
		ref: [t, c.context.valueRef],
		props: [{ children: g }, s],
		stateAttributesMapping: us
	});
}), fs = /*#__PURE__*/ d.forwardRef(function(e, t) {
	let { render: n, className: r, style: i, ...a } = e;
	return Xr("span", e, {
		state: { open: no().useState("open") },
		ref: t,
		props: [{
			"aria-hidden": !0,
			children: "▼"
		}, a],
		stateAttributesMapping: Rt
	});
}), ps = /*#__PURE__*/ d.forwardRef(function(e, t) {
	let n = no(), r = n.useState("mounted"), i = n.useState("forceMount");
	return r || i ? /*#__PURE__*/ (0, w.jsx)(ui, {
		ref: t,
		...e
	}) : null;
});
// node_modules/@base-ui/utils/inertValue.mjs
function ms(e) {
	return ne(19) ? e : e ? "true" : void 0;
}
// node_modules/@base-ui/react/internals/composite/list/CompositeListContext.mjs
var hs = /*#__PURE__*/ d.createContext({
	register: () => {},
	unregister: () => {},
	subscribeMapChange: () => () => {},
	nextIndexRef: { current: 0 }
});
function gs() {
	return d.useContext(hs);
}
// node_modules/@base-ui/react/internals/composite/list/CompositeList.mjs
function _s(e) {
	let { children: t, elementsRef: n, labelsRef: r, onMapChange: i } = e, a = N(i), [, o] = d.useState(0), s = g(ys).current, c = g(vs).current, l = d.useRef(0), u = d.useRef(!0), f = d.useRef(null), p = d.useRef(null), m = N(() => {
		u.current || (u.current = !0, o((e) => e + 1));
	}), h = N((e, t) => {
		c.set(e, t), m();
	}), _ = N((e) => {
		c.delete(e), m();
	}), v = N((e) => {
		let t = /* @__PURE__ */ new Map();
		return n.current.length = 0, r && (r.current.length = 0), e.forEach((e) => {
			t.set(e.element, {
				...e.registration.metadata ?? {},
				index: e.index
			}), n.current[e.index] = e.element, r && (r.current[e.index] = e.registration.label === void 0 ? e.registration.textRef?.current?.textContent ?? e.element.textContent : e.registration.label);
		}), l.current = n.current.length, t;
	});
	function y(e) {
		if (p.current?.disconnect(), p.current = null, typeof MutationObserver != "function" || e.length < 2) return;
		let t = new MutationObserver((n) => {
			if (!Ss(n)) return;
			let r = null;
			for (let n of e) if (n.isConnected) {
				if (r && Cs(r, n) > 0) {
					t.disconnect(), m();
					return;
				}
				r = n;
			}
		});
		p.current = t;
		let n = /* @__PURE__ */ new Set();
		for (let t = 1; t < e.length; t += 1) {
			let r = xs(e[t - 1], e[t]);
			r && n.add(r);
		}
		n.forEach((e) => t.observe(e, { childList: !0 }));
	}
	let b = N(() => {
		let [e, t] = bs(c), n = v(e), r = f.current, i = !r || r.length !== e.length || e.some((e, t) => {
			let n = r[t];
			return e.index !== n.index || e.element !== n.element || e.registration.index !== n.registration.index || e.registration.metadata !== n.registration.metadata;
		});
		y(t), f.current = e, u.current = !1, i && (s.forEach((e) => e(n)), a(n));
	});
	k(() => (!u.current && f.current && v(f.current), () => {
		n.current = [], r && (r.current = []);
	}), [
		n,
		r,
		v
	]), k(() => {
		u.current && b();
	}), k(() => () => {
		p.current?.disconnect(), u.current = !0;
	}, []);
	let x = N((e) => (s.add(e), () => {
		s.delete(e);
	})), S = d.useMemo(() => ({
		register: h,
		unregister: _,
		subscribeMapChange: x,
		nextIndexRef: l
	}), [
		h,
		_,
		x,
		l
	]);
	return /*#__PURE__*/ (0, w.jsx)(hs.Provider, {
		value: S,
		children: t
	});
}
function vs() {
	return /* @__PURE__ */ new Map();
}
function ys() {
	return /* @__PURE__ */ new Set();
}
function bs(e) {
	let t = /* @__PURE__ */ new Set(), n = [], r = [];
	e.forEach((e, i) => {
		if (!i.isConnected) return;
		let a = e.index, o = {
			index: a ?? -1,
			element: i,
			registration: e
		};
		a === null ? r.push(o) : a >= 0 && (t.add(a), n.push(o));
	});
	let i = 0;
	return r.sort((e, t) => Cs(e.element, t.element)), r.forEach((e) => {
		for (; t.has(i);) i += 1;
		e.index = i, n.push(e), i += 1;
	}), t.size > 0 && n.sort((e, t) => e.index - t.index), [n, r.map((e) => e.element)];
}
function xs(e, t) {
	let n = e.parentElement;
	for (; n && !n.contains(t);) n = n.parentElement;
	return n;
}
function Ss(e) {
	for (let t of e) for (let e = 0; e < t.removedNodes.length; e += 1) if (t.removedNodes[e].isConnected) return !0;
	return !1;
}
function Cs(e, t) {
	return e.nextElementSibling === t ? -1 : t.nextElementSibling === e ? 1 : e.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1;
}
// node_modules/@base-ui/react/floating-ui-react/hooks/useFloating.mjs
function ws(e) {
	let { nodeId: t, externalTree: n, rootContext: r } = e, i = r.useState("referenceElement"), a = r.useState("floatingElement"), o = r.useState("domReferenceElement"), s = r.useState("open"), c = r.useState("floatingId"), [l, u] = d.useState(null), f = d.useRef(null), p = hi(n), m = d.useMemo(() => ({
		reference: i,
		floating: a,
		domReference: o
	}), [
		i,
		a,
		o
	]), h = Ja({
		...e,
		elements: {
			...m,
			...l && { reference: l }
		}
	}), g = d.useCallback((e) => {
		let t = be(e) ? {
			getBoundingClientRect: () => e.getBoundingClientRect(),
			getClientRects: () => e.getClientRects(),
			contextElement: e
		} : e;
		u(t), h.refs.setReference(t);
	}, [h.refs]), _ = d.useMemo(() => ({
		...h.refs,
		setPositionReference: g,
		domReference: f
	}), [h.refs, g]), v = d.useMemo(() => ({
		...h.elements,
		domReference: o
	}), [h.elements, o]), y = d.useMemo(() => ({
		...h,
		dataRef: r.context.dataRef,
		open: s,
		onOpenChange: r.setOpen,
		events: r.context.events,
		floatingId: c,
		refs: _,
		elements: v,
		nodeId: t,
		rootStore: r
	}), [
		h,
		_,
		v,
		t,
		r,
		s,
		c
	]);
	return k(() => {
		o && (f.current = o);
	}, [o]), k(() => {
		r.context.dataRef.current.floatingContext = y;
		let e = p?.nodesRef.current.find((e) => e.id === t);
		e && (e.context = y);
	}), d.useMemo(() => ({
		...h,
		context: y,
		refs: _,
		elements: v,
		rootStore: r
	}), [
		h,
		_,
		v,
		y,
		r
	]);
}
// node_modules/@base-ui/react/internals/direction-context/DirectionContext.mjs
var Ts = /*#__PURE__*/ d.createContext(void 0);
function Es() {
	return d.useContext(Ts)?.direction ?? "ltr";
}
// node_modules/@base-ui/react/floating-ui-react/middleware/arrow.mjs
var Ds = (e) => ({
	name: "arrow",
	options: e,
	async fn(t) {
		let { x: n, y: r, placement: i, rects: a, platform: o, elements: s, middlewareData: c } = t, { element: l, padding: u = 0 } = hn(e, t) || {};
		if (l == null) return {};
		let d = Nn(u), f = {
			x: n,
			y: r
		}, p = xn(i), m = yn(p), h = await o.getDimensions(l), g = p === "y", _ = g ? "top" : "left", v = g ? "bottom" : "right", y = g ? "clientHeight" : "clientWidth", b = a.reference[m] + a.reference[p] - f[p] - a.floating[m], x = f[p] - a.reference[p], S = s.floating[y] || a.floating[m], C = b / 2 - x / 2, w = S / 2 - h[m] / 2 - 1, T = Math.min(d[_], w), E = Math.min(d[v], w), D = T, O = S - h[m] - E, k = S / 2 - h[m] / 2 + C, A = mn(D, k, O), j = !c.arrow && _n(i) != null && k !== A && a.reference[m] / 2 - (k < D ? T : E) - h[m] / 2 < 0, M = j ? k < D ? k - D : k - O : 0;
		return {
			[p]: f[p] + M,
			data: {
				[p]: A,
				centerOffset: k - A - M,
				...j && { alignmentOffset: M }
			},
			reset: j
		};
	}
}), Os = (e, t) => {
	let { name: n, fn: r } = Ds(e);
	return {
		name: n,
		fn: r,
		options: [e, t]
	};
}, ks = {
	name: "hide",
	async fn(e) {
		let { width: t, height: n, x: r, y: i } = e.rects.reference, a = t === 0 && n === 0 && r === 0 && i === 0, o = await e.platform.detectOverflow(e, { elementContext: "reference" });
		return { data: { referenceHidden: o.top - n >= 0 || o.right - t >= 0 || o.bottom - n >= 0 || o.left - t >= 0 || a } };
	}
}, As = {
	sideX: "left",
	sideY: "top"
}, js = "--available-width", Ms = "--available-height", Ns = "--anchor-width", Ps = "--anchor-height", Fs = "--transform-origin", Is = js, Ls = Ms;
function Rs(e, t, n) {
	let r = e === "inline-start" || e === "inline-end";
	return {
		top: "top",
		right: r ? n ? "inline-start" : "inline-end" : "right",
		bottom: "bottom",
		left: r ? n ? "inline-end" : "inline-start" : "left"
	}[t];
}
function zs(e, t, n) {
	let { rects: r, placement: i } = e;
	return {
		side: Rs(t, gn(i), n),
		align: _n(i) || "center",
		anchor: {
			width: r.reference.width,
			height: r.reference.height
		},
		positioner: {
			width: r.floating.width,
			height: r.floating.height
		}
	};
}
function Bs(e) {
	return Vs(e, ws);
}
function Vs(e, t) {
	let { anchor: n, positionMethod: r = "absolute", side: i = "bottom", sideOffset: a = 0, align: o = "center", alignOffset: s = 0, collisionBoundary: c, collisionPadding: l = 5, sticky: u = !1, arrowPadding: f = 5, disableAnchorTracking: p = !1, inline: m, keepMounted: h = !1, floatingRootContext: g, mounted: _, collisionAvoidance: v, shift: y, nodeId: b, adaptiveOrigin: x, lazyFlip: S = !1, externalTree: C } = e, w = v.side || "flip", T = v.align || "flip", E = v.fallbackAxisSide || "end", D = y?.crossAxis ?? !1, O = y?.rootBoundary, A = typeof n == "function" ? n : void 0, j = N(A), M = A ? j : n, P = I(n), F = I(_), L = Es() === "rtl", [R, z] = d.useState(null);
	!_ && R !== null && z(null);
	let B = S === "placement", V = R ? gn(R) : null, H = R && B ? _n(R) || "center" : null, ee = V || {
		top: "top",
		right: "right",
		bottom: "bottom",
		left: "left",
		"inline-end": L ? "left" : "right",
		"inline-start": L ? "right" : "left"
	}[i], te = H || o, U = te === "center" ? ee : `${ee}-${te}`, W = l;
	typeof W == "number" ? W = {
		top: W,
		right: W,
		bottom: W,
		left: W
	} : W &&= {
		top: W.top || 0,
		right: W.right || 0,
		bottom: W.bottom || 0,
		left: W.left || 0
	};
	let ne = +(i === "bottom"), re = +(i === "top"), ie = +(i === "right"), ae = +(i === "left"), G = {
		boundary: c === "clipping-ancestors" ? "clippingAncestors" : c,
		padding: W
	}, oe = d.useRef(null), se = I(a), ce = I(s), le = typeof a == "function" ? 0 : a, ue = typeof s == "function" ? 0 : s, de = [];
	m && de.push(m), de.push(Ya((e) => {
		let t = zs(e, i, L), n = typeof se.current == "function" ? se.current(t) : se.current, r = typeof ce.current == "function" ? ce.current(t) : ce.current;
		return {
			mainAxis: n,
			crossAxis: r,
			alignmentAxis: r
		};
	}, [
		le,
		ue,
		L,
		i
	]));
	let fe = T === "none" && w !== "shift", pe = !fe && (u || D || w === "shift"), me = w === "none" ? null : Qa({
		...G,
		padding: {
			top: W.top + 1 + ne,
			right: W.right + 1 + ae,
			bottom: W.bottom + 1 + re,
			left: W.left + 1 + ie
		},
		mainAxis: !D && w === "flip",
		crossAxis: T === "flip" && "alignment",
		fallbackAxisSideDirection: E
	}), he = fe ? null : Xa({
		...G,
		rootBoundary: O,
		mainAxis: T !== "none",
		crossAxis: pe,
		limiter: u || D ? void 0 : Za((e) => {
			if (!oe.current) return {};
			let { width: t, height: n } = oe.current.getBoundingClientRect(), r = bn(gn(e.placement)), i = r === "y" ? t : n, a = r === "y" ? W.left + W.right : W.top + W.bottom;
			return { offset: i / 2 + a / 2 };
		})
	}, [
		G,
		u,
		D,
		O,
		W,
		T
	]);
	w === "shift" || T === "shift" || te === "center" ? de.push(he, me) : de.push(me, he), de.push($a({
		...G,
		apply({ elements: { floating: e }, availableWidth: t, availableHeight: n, rects: r }) {
			if (!F.current) return;
			let i = e.style;
			i.setProperty(Is, `${t}px`), i.setProperty(Ls, `${n}px`);
			let a = _e(e).devicePixelRatio || 1, { x: o, y: s, width: c, height: l } = r.reference, u = (Math.round((o + c) * a) - Math.round(o * a)) / a, d = (Math.round((s + l) * a) - Math.round(s * a)) / a;
			i.setProperty(Ns, `${u}px`), i.setProperty(Ps, `${d}px`);
		}
	}), Os((e) => ({
		element: oe.current || J(e.elements.floating).createElement("div"),
		padding: oe.current ? f : 0
	}), [f]), {
		name: "transformOrigin",
		fn(e) {
			let { elements: { floating: t }, middlewareData: n, placement: r, platform: o, rects: s, y: c } = e, l = gn(r), u = _n(r), d = bn(l) === "y", f = oe.current, p = typeof a == "function" ? a(zs(e, i, L)) : a, m;
			m = !f && u && Math.abs(d ? n.shift?.x || 0 : n.shift?.y || 0) <= 1 ? u === "start" === (d && o.isRTL?.(t) === !0) ? "100%" : "0%" : `${(d ? n.arrow?.x || 0 : n.arrow?.y || 0) + (d ? f?.clientWidth || 0 : f?.clientHeight || 0) / 2}px`;
			let h = l === "top" || l === "left" ? `calc(100% + ${p}px)` : `${-p}px`;
			return pe && d && Math.abs(n.shift?.y || 0) > p && (h = `${s.reference.y + s.reference.height / 2 - c}px`), t.style.setProperty(Fs, d ? `${m} ${h}` : `${h} ${m}`), {};
		}
	}, ks, x), k(() => {
		!_ && g && g.update({
			referenceElement: null,
			floatingElement: null,
			domReferenceElement: null,
			positionReference: null
		});
	}, [_, g]);
	let ge = d.useMemo(() => ({
		ancestorScroll: !p,
		elementResize: !p && typeof ResizeObserver < "u",
		layoutShift: !p && typeof IntersectionObserver < "u"
	}), [p]), { refs: K, elements: ve, x: ye, y: be, middlewareData: q, update: xe, placement: Se, context: Ce, isPositioned: we, floatingStyles: Te } = t({
		rootContext: g,
		open: h ? _ : void 0,
		placement: U,
		middleware: de,
		strategy: r,
		whileElementsMounted: h ? void 0 : (...e) => Ia(...e, ge),
		nodeId: b,
		externalTree: C
	}), { sideX: Ee, sideY: De } = q.adaptiveOrigin || As, Oe = we ? r : "fixed", ke = d.useMemo(() => {
		let e;
		return e = we ? x ? {
			position: Oe,
			[Ee]: ye,
			[De]: be
		} : {
			...Te,
			position: Oe
		} : {
			position: Oe,
			top: 0,
			left: 0
		}, e[Is] = "100vw", e[Ls] = "100vh", we || (e.opacity = 0), e;
	}, [
		x,
		Oe,
		Ee,
		ye,
		De,
		be,
		Te,
		we
	]), Ae = d.useRef(null);
	k(() => {
		if (!_) return;
		let e = P.current, t = typeof e == "function" ? e() : e, n = (Hs(t) ? t.current : t) || null;
		n !== Ae.current && (K.setPositionReference(n), Ae.current = n);
	}, [
		_,
		K,
		M,
		P
	]), d.useEffect(() => {
		if (!_) return;
		let e = P.current;
		typeof e != "function" && Hs(e) && e.current !== Ae.current && (K.setPositionReference(e.current), Ae.current = e.current);
	}, [
		_,
		K,
		M,
		P
	]), d.useEffect(() => {
		if (h && _ && ve.reference && ve.floating) return Ia(ve.reference, ve.floating, xe, ge);
	}, [
		h,
		_,
		ve,
		xe,
		ge
	]);
	let je = gn(Se), Me = Rs(i, je, L), Ne = _n(Se) || "center", Pe = !!q.hide?.referenceHidden;
	k(() => {
		S && _ && we && (je !== ee || B && Ne !== te) && z(Se);
	}, [
		S,
		B,
		_,
		we,
		Se,
		je,
		Ne,
		ee,
		te
	]);
	let Fe = d.useMemo(() => ({
		position: "absolute",
		top: q.arrow?.y,
		left: q.arrow?.x
	}), [q.arrow]), Ie = q.arrow?.centerOffset !== 0;
	return d.useMemo(() => ({
		positionerStyles: ke,
		arrowStyles: Fe,
		arrowRef: oe,
		arrowUncentered: Ie,
		side: Me,
		align: Ne,
		physicalSide: je,
		anchorHidden: Pe,
		refs: K,
		context: Ce,
		isPositioned: we,
		update: xe
	}), [
		ke,
		Fe,
		oe,
		Ie,
		Me,
		Ne,
		je,
		Pe,
		K,
		Ce,
		we,
		xe
	]);
}
function Hs(e) {
	return e != null && "current" in e;
}
// node_modules/@base-ui/react/select/positioner/SelectPositionerContext.mjs
var Us = /*#__PURE__*/ d.createContext(void 0);
function Ws() {
	let e = d.useContext(Us);
	if (!e) throw Error(z(59));
	return e;
}
// node_modules/@base-ui/react/utils/InternalBackdrop.mjs
var Gs = /*#__PURE__*/ d.forwardRef(function(e, t) {
	let { cutout: n, ...r } = e, i;
	if (n) {
		let e = n.getBoundingClientRect();
		i = `polygon(0% 0%,100% 0%,100% 100%,0% 100%,0% 0%,${e.left}px ${e.top}px,${e.left}px ${e.bottom}px,${e.right}px ${e.bottom}px,${e.right}px ${e.top}px,${e.left}px ${e.top}px)`;
	}
	return /*#__PURE__*/ (0, w.jsx)("div", {
		ref: t,
		role: "presentation",
		"data-base-ui-inert": "",
		...r,
		style: {
			position: "fixed",
			inset: 0,
			userSelect: "none",
			WebkitUserSelect: "none",
			clipPath: i
		}
	});
});
// node_modules/@base-ui/react/select/popup/utils.mjs
function Ks(e, t) {
	e && Object.assign(e.style, t);
}
var qs = {
	position: "relative",
	maxHeight: "100%",
	overflowX: "hidden",
	overflowY: "auto"
};
// node_modules/@base-ui/react/internals/getDisabledMountTransitionStyles.mjs
function Js(e) {
	return e === "starting" ? ri : me;
}
// node_modules/@base-ui/react/utils/usePositioner.mjs
function Ys(e, t, { styles: n, transitionStatus: r, props: i, refs: a, hidden: o, inert: s = !1 }) {
	let c = { ...n };
	return s && (c.pointerEvents = "none"), Xr("div", e, {
		state: t,
		ref: a,
		props: [
			{
				role: "presentation",
				hidden: o,
				style: c
			},
			Js(r),
			i
		],
		stateAttributesMapping: Bt
	});
}
// node_modules/@base-ui/utils/useScrollLock.mjs
var Xs = {}, Zs = {}, Qs = "";
function $s(e, t) {
	return Se(e) ? e : t;
}
function ec(e, t, n) {
	return /hidden|clip/.test(e.getComputedStyle($s(t, n)).overflowY);
}
function tc(e) {
	if (typeof document > "u") return !1;
	let t = J(e);
	return _e(t).innerWidth - t.documentElement.clientWidth > 0;
}
function nc(e) {
	if (!(typeof CSS < "u" && CSS.supports && CSS.supports("scrollbar-gutter", "stable")) || typeof document > "u") return !1;
	let t = J(e), n = t.documentElement, r = t.body, i = $s(n, r), a = i.style.overflowY, o = n.style.scrollbarGutter;
	n.style.scrollbarGutter = "stable", i.style.overflowY = "scroll";
	let s = i.offsetWidth;
	i.style.overflowY = "hidden";
	let c = i.offsetWidth;
	return i.style.overflowY = a, n.style.scrollbarGutter = o, s === c;
}
function rc(e) {
	let t = J(e), n = t.documentElement, r = t.body, i = $s(n, r), a = {
		overflowY: i.style.overflowY,
		overflowX: i.style.overflowX
	};
	return Object.assign(i.style, {
		overflowY: "hidden",
		overflowX: "hidden"
	}), () => {
		Object.assign(i.style, a);
	};
}
function ic(e) {
	let t = J(e), n = t.documentElement, r = t.body, i = _e(n), a = 0, o = 0, s = !1, c = We.create();
	if (ot && (i.visualViewport?.scale ?? 1) !== 1) return () => {};
	function l() {
		let t = i.getComputedStyle(n), c = i.getComputedStyle(r), l = (t.scrollbarGutter || "").includes("both-edges") ? "stable both-edges" : "stable";
		a = n.scrollTop, o = n.scrollLeft, Xs = {
			scrollbarGutter: n.style.scrollbarGutter,
			overflowY: n.style.overflowY,
			overflowX: n.style.overflowX
		}, Qs = n.style.scrollBehavior, Zs = {
			position: r.style.position,
			height: r.style.height,
			width: r.style.width,
			boxSizing: r.style.boxSizing,
			overflowY: r.style.overflowY,
			overflowX: r.style.overflowX,
			scrollBehavior: r.style.scrollBehavior
		};
		let u = n.scrollHeight > n.clientHeight, d = n.scrollWidth > n.clientWidth, f = t.overflowY === "scroll" || c.overflowY === "scroll", p = t.overflowX === "scroll" || c.overflowX === "scroll", m = Math.max(0, i.innerWidth - r.clientWidth), h = Math.max(0, i.innerHeight - r.clientHeight), g = parseFloat(c.marginTop) + parseFloat(c.marginBottom), _ = parseFloat(c.marginLeft) + parseFloat(c.marginRight), v = $s(n, r);
		s = nc(e), s ? (n.style.scrollbarGutter = l, v.style.overflowY = "hidden", v.style.overflowX = "hidden") : (Object.assign(n.style, {
			scrollbarGutter: l,
			overflowY: "hidden",
			overflowX: "hidden"
		}), (u || f) && (n.style.overflowY = "scroll"), (d || p) && (n.style.overflowX = "scroll"), Object.assign(r.style, {
			position: "relative",
			height: g || h ? `calc(100dvh - ${g + h}px)` : "100dvh",
			width: _ || m ? `calc(100vw - ${_ + m}px)` : "100vw",
			boxSizing: "border-box",
			overflowY: "hidden",
			overflowX: "hidden",
			scrollBehavior: "unset"
		}), r.scrollTop = a, r.scrollLeft = o, n.setAttribute("data-base-ui-scroll-locked", ""), n.style.scrollBehavior = "unset");
	}
	function u() {
		Object.assign(n.style, Xs), Object.assign(r.style, Zs), s || (n.scrollTop = a, n.scrollLeft = o, n.removeAttribute("data-base-ui-scroll-locked"), n.style.scrollBehavior = Qs);
	}
	function d() {
		u(), c.request(l);
	}
	l();
	let f = Y(i, "resize", d);
	return () => {
		c.cancel(), u(), typeof i.removeEventListener == "function" && f();
	};
}
var ac = new class {
	lockCount = 0;
	restore = null;
	timeoutLock = qe.create();
	timeoutUnlock = qe.create();
	acquire(e) {
		return this.lockCount += 1, this.lockCount === 1 && this.restore === null && this.timeoutLock.start(0, () => this.lock(e)), this.release;
	}
	release = () => {
		--this.lockCount, this.lockCount === 0 && this.restore && this.timeoutUnlock.start(0, this.unlock);
	};
	unlock = () => {
		this.lockCount === 0 && this.restore && (this.restore?.(), this.restore = null);
	};
	lock(e) {
		if (this.lockCount === 0 || this.restore !== null) return;
		let t = J(e), n = t.documentElement, r = t.body, i = _e(n);
		if (ec(i, n, r)) {
			let t = new i.MutationObserver(() => {
				ec(i, n, r) || (t.disconnect(), this.restore = null, this.lock(e));
			}), a = { attributes: !0 };
			t.observe(n, a), t.observe(r, a), this.restore = () => t.disconnect();
			return;
		}
		let a = tt || !tc(e);
		this.restore = a ? rc(e) : ic(e);
	}
}();
function oc(e = !0, t = null) {
	k(() => {
		if (e) return ac.acquire(t);
	}, [e, t]);
}
// node_modules/@base-ui/react/utils/useAnchoredPopupScrollLock.mjs
var sc = 20;
function cc(e, t, n, r) {
	let [i, a] = d.useState(!1);
	k(() => {
		if (!e || !t || n == null) {
			a(!1);
			return;
		}
		let r = J(n).documentElement.clientWidth, i = n.offsetWidth;
		a(r > 0 && i > 0 && i >= r - sc);
	}, [
		e,
		t,
		n
	]), oc(e && (!t || i), r);
}
// node_modules/@base-ui/react/select/positioner/SelectPositioner.mjs
var lc = { position: "fixed" }, uc = /*#__PURE__*/ d.forwardRef(function(e, t) {
	let { anchor: n, className: r, render: i, positionMethod: a, side: o, align: s, sideOffset: c, alignOffset: l, collisionBoundary: u = "clipping-ancestors", collisionPadding: f, arrowPadding: p, sticky: m, disableAnchorTracking: h, alignItemWithTrigger: g = !0, collisionAvoidance: _ = ii, style: v, ...y } = e, b = no(), x = ro(), S = b.useState("open"), C = b.useState("mounted"), T = b.useState("modal"), E = b.useState("value"), D = b.useState("openMethod"), O = b.useState("positionerElement"), A = b.useState("triggerElement"), j = b.useState("isItemEqualToValue"), M = b.useState("transitionStatus"), P = d.useRef(null), F = d.useRef(null), [I, L] = d.useState(g), R = C && I && D !== "touch";
	!C && I !== g && L(g), d.useImperativeHandle(b.context.alignItemWithTriggerActiveRef, () => R), cc((R || T) && S, D === "touch", O, A);
	let z = Bs({
		anchor: n,
		floatingRootContext: x,
		positionMethod: a,
		mounted: C,
		side: o,
		sideOffset: c,
		align: s,
		alignOffset: l,
		arrowPadding: p,
		collisionBoundary: u,
		collisionPadding: f,
		sticky: m,
		disableAnchorTracking: h ?? R,
		collisionAvoidance: _,
		keepMounted: !0
	}), B = R ? "none" : z.side, V = R ? lc : z.positionerStyles, H = {
		open: S,
		side: B,
		align: z.align,
		anchorHidden: z.anchorHidden
	};
	k(() => {
		b.set("popupSide", z.side);
	}, [b, z.side]);
	let ee = Ys(e, H, {
		styles: V,
		transitionStatus: M,
		props: y,
		refs: [t, b.useStateSetter("positionerElement")],
		hidden: !C,
		inert: !S
	}), te = d.useRef(0), U = N((e) => {
		if (b.context.valuesRef.current.length === 0) return;
		let t = te.current;
		te.current = e.size;
		let n = Kt(qt);
		if (t !== 0 && !b.state.multiple && E !== null && Co(b.context.valuesRef.current, E, j) === -1) {
			let e = b.context.initialValueRef.current, t = e != null && Co(b.context.valuesRef.current, e, j) !== -1 ? e : null;
			b.context.setValue(t, n), t === null && (b.set("selectedIndex", null), b.context.selectedItemTextRef.current = null);
		}
		if (t !== 0 && b.state.multiple && Array.isArray(E)) {
			let e = E.filter((e) => Co(b.context.valuesRef.current, e, j) !== -1);
			e.length !== E.length && (b.context.setValue(e, n), e.length === 0 && (b.set("selectedIndex", null), b.context.selectedItemTextRef.current = null));
		}
		if (S && R) {
			b.update({
				scrollUpArrowVisible: !1,
				scrollDownArrowVisible: !1
			});
			let e = { height: "" };
			Ks(O, e), Ks(b.context.popupRef.current, e);
		}
	}), W = d.useMemo(() => ({
		...z,
		side: B,
		alignItemWithTriggerActive: R,
		setControlledAlignItemWithTrigger: L,
		scrollUpArrowRef: P,
		scrollDownArrowRef: F
	}), [
		z,
		B,
		R,
		L
	]);
	return /*#__PURE__*/ (0, w.jsx)(_s, {
		elementsRef: b.context.listRef,
		labelsRef: b.context.labelsRef,
		onMapChange: U,
		children: /*#__PURE__*/ (0, w.jsxs)(Us.Provider, {
			value: W,
			children: [C && T && /*#__PURE__*/ (0, w.jsx)(Gs, {
				inert: ms(!S),
				cutout: A
			}), ee]
		})
	});
}), dc = "base-ui-disable-scrollbar", fc = {
	className: dc,
	getElement(e) {
		return /*#__PURE__*/ (0, w.jsx)("style", {
			nonce: e,
			href: dc,
			precedence: "base-ui:low",
			children: `.${dc}{scrollbar-width:none}.${dc}::-webkit-scrollbar{display:none}`
		});
	}
}, pc = /*#__PURE__*/ d.createContext(void 0);
function mc(e) {
	let t = d.useContext(pc);
	if (t === void 0 && !e) throw Error(z(69));
	return t;
}
// node_modules/@base-ui/react/internals/composite/composite.mjs
var hc = "ArrowUp", gc = "ArrowDown", _c = "ArrowLeft", vc = "ArrowRight", yc = "Home", bc = /* @__PURE__ */ new Set([
	hc,
	gc,
	_c,
	vc,
	yc,
	"End"
]), xc = [
	"Shift",
	"Control",
	"Alt",
	"Meta"
];
function Sc(e) {
	return q(e) && e.tagName === "INPUT";
}
function Cc(e) {
	return !!(Sc(e) && e.selectionStart != null || q(e) && e.tagName === "TEXTAREA");
}
function wc(e, t, n, r) {
	if (!e || !t || !t.scrollTo) return;
	let i = e.scrollLeft, a = e.scrollTop, o = e.clientWidth < e.scrollWidth, s = e.clientHeight < e.scrollHeight;
	if (o && r !== "vertical") {
		let r = Tc(e, t, "left"), a = Ec(e), o = Ec(t);
		n === "ltr" && (r + t.offsetWidth + o.scrollMarginRight > e.scrollLeft + e.clientWidth - a.scrollPaddingRight ? i = r + t.offsetWidth + o.scrollMarginRight - e.clientWidth + a.scrollPaddingRight : r - o.scrollMarginLeft < e.scrollLeft + a.scrollPaddingLeft && (i = r - o.scrollMarginLeft - a.scrollPaddingLeft)), n === "rtl" && (r - o.scrollMarginLeft < e.scrollLeft + a.scrollPaddingLeft ? i = r - o.scrollMarginLeft - a.scrollPaddingLeft : r + t.offsetWidth + o.scrollMarginRight > e.scrollLeft + e.clientWidth - a.scrollPaddingRight && (i = r + t.offsetWidth + o.scrollMarginRight - e.clientWidth + a.scrollPaddingRight));
	}
	if (s && r !== "horizontal") {
		let n = Tc(e, t, "top"), r = Ec(e), i = Ec(t);
		n - i.scrollMarginTop < e.scrollTop + r.scrollPaddingTop ? a = n - i.scrollMarginTop - r.scrollPaddingTop : n + t.offsetHeight + i.scrollMarginBottom > e.scrollTop + e.clientHeight - r.scrollPaddingBottom && (a = n + t.offsetHeight + i.scrollMarginBottom - e.clientHeight + r.scrollPaddingBottom);
	}
	e.scrollTo({
		left: i,
		top: a,
		behavior: "auto"
	});
}
function Tc(e, t, n) {
	let r = n === "left" ? "offsetLeft" : "offsetTop", i = 0;
	for (; t.offsetParent && (i += t[r], t.offsetParent !== e);) t = t.offsetParent;
	return i;
}
function Ec(e) {
	let t = getComputedStyle(e);
	return {
		scrollMarginTop: parseFloat(t.scrollMarginTop) || 0,
		scrollMarginRight: parseFloat(t.scrollMarginRight) || 0,
		scrollMarginBottom: parseFloat(t.scrollMarginBottom) || 0,
		scrollMarginLeft: parseFloat(t.scrollMarginLeft) || 0,
		scrollPaddingTop: parseFloat(t.scrollPaddingTop) || 0,
		scrollPaddingRight: parseFloat(t.scrollPaddingRight) || 0,
		scrollPaddingBottom: parseFloat(t.scrollPaddingBottom) || 0,
		scrollPaddingLeft: parseFloat(t.scrollPaddingLeft) || 0
	};
}
// node_modules/@base-ui/react/internals/csp-context/CSPContext.mjs
var Dc = /*#__PURE__*/ d.createContext(void 0), Oc = { disableStyleElements: !1 };
function kc() {
	return d.useContext(Dc) ?? Oc;
}
// node_modules/@base-ui/react/select/positioner/SelectPositionerCssVars.mjs
var Ac = "--transform-origin", jc = {
	...Bt,
	...Dt
}, Mc = /*#__PURE__*/ d.forwardRef(function(e, t) {
	let { render: n, className: r, style: i, finalFocus: a, ...o } = e, s = no(), c = s.useState("multiple"), l = s.useState("readOnly"), u = s.useState("highlightItemOnHover"), f = ro(), { side: p, align: m, alignItemWithTriggerActive: h, isPositioned: g, setControlledAlignItemWithTrigger: _ } = Ws(), v = mc(!0) != null, y = Es(), { nonce: b, disableStyleElements: x } = kc(), S = s.useState("id"), C = s.useState("open"), T = s.useState("openMethod"), E = s.useState("mounted"), D = s.useState("popupProps"), O = s.useState("transitionStatus"), A = s.useState("triggerElement"), j = s.useState("positionerElement"), M = s.useState("listElement"), P = d.useRef(!1), F = d.useRef(!1), I = d.useRef({}), L = Ge(), R = N((e) => {
		if (!j || !s.context.popupRef.current || !F.current) return;
		let t = j.style.top === "0px", n = j.style.bottom === "0px";
		if (P.current || !h || !t && !n) {
			s.context.handleScrollArrowVisibility(e);
			return;
		}
		let r = Fc(j), i = Ic(j.getBoundingClientRect().height, "y", r), a = J(j), o = _e(j), c = o.getComputedStyle(j), l = parseFloat(c.marginTop), u = parseFloat(c.marginBottom), d = Nc(o.getComputedStyle(s.context.popupRef.current)), f = Math.min(a.documentElement.clientHeight - l - u, d), p = e.scrollTop, m = Pc(e), g = null, _ = (e) => {
			j.style.height = `${e}px`;
		}, v = t ? m - p : p, y = Math.min(i + v, f);
		if (v <= 1) {
			let n = Wo(v, 0, f - i);
			n > 0 && _(i + n), e.scrollTop = t ? m : 0, f - (i + n) <= 1 && (P.current = !0), s.context.handleScrollArrowVisibility(e);
			return;
		}
		f - y > 1 ? g = t ? Infinity : 0 : n && p < m && (g = p - (v - (i + v - f)));
		let b = Math.ceil(y);
		if (b !== 0 && _(b), g != null) {
			let t = Wo(g, 0, Pc(e));
			Math.abs(e.scrollTop - t) > 1 && (e.scrollTop = t);
		}
		b >= f - 1 && (P.current = !0), s.context.handleScrollArrowVisibility(e);
	});
	d.useImperativeHandle(s.context.scrollHandlerRef, () => R, [R]), Fi({
		open: C,
		ref: s.context.popupRef,
		onComplete() {
			C && s.context.onOpenChangeComplete(!0);
		}
	});
	let z = {
		open: C,
		transitionStatus: O,
		side: p,
		align: m
	};
	k(() => {
		j && s.context.popupRef.current && !Object.keys(I.current).length && (I.current = {
			top: j.style.top || "0",
			left: j.style.left || "0",
			right: j.style.right,
			height: j.style.height,
			bottom: j.style.bottom,
			minHeight: j.style.minHeight,
			maxHeight: j.style.maxHeight,
			marginTop: j.style.marginTop,
			marginBottom: j.style.marginBottom
		});
	}, [s, j]), k(() => {
		C || h || (F.current = !1, P.current = !1, Ks(j, I.current));
	}, [
		C,
		h,
		j
	]), k(() => {
		let e = s.context.popupRef.current;
		if (!C || !A || !j || !e || h && !g || s.state.transitionStatus === "ending") return;
		if (F.current = !0, e.style.removeProperty(Ac), !h) {
			L.request(() => s.context.handleScrollArrowVisibility(M || e));
			return;
		}
		let t = zc(e);
		try {
			let t = s.context.selectedItemTextRef.current;
			t?.isConnected || (t = !s.select("hasSelectedValue") && s.context.firstItemTextRef.current?.isConnected ? s.context.firstItemTextRef.current : null);
			let n = s.context.valueRef.current, r = _e(j), i = r.getComputedStyle(j), a = r.getComputedStyle(e), o = J(A), c = Fc(A), l = Lc(A.getBoundingClientRect(), c), d = Lc(j.getBoundingClientRect(), c), f = l.height, p = M || e, m = p.scrollHeight, h = parseFloat(a.borderBottomWidth), g = parseFloat(i.marginTop) || 10, v = parseFloat(i.marginBottom) || 10, b = parseFloat(i.minHeight) || 100, x = Nc(a), S = o.documentElement.clientHeight - g - v, C = o.documentElement.clientWidth, w = S - l.bottom + f, T, E = y === "rtl" ? l.right - d.width : l.left, D = 0;
			if (t && n) {
				let e = Lc(n.getBoundingClientRect(), c);
				T = Lc(t.getBoundingClientRect(), c), E = d.left + (y === "rtl" ? e.right - T.right : e.left - T.left);
				let r = e.top - l.top + e.height / 2;
				D = T.top - d.top + T.height / 2 - r;
			}
			let O = w + D + v + h, k = Math.min(S, O), N = S - g - v, F = O - k, L = C - 5;
			j.style.left = `${Wo(E, 5, L - d.width)}px`, j.style.height = `${k}px`, j.style.maxHeight = "none", j.style.marginTop = `${g}px`, j.style.marginBottom = `${v}px`, e.style.height = "100%";
			let R = Pc(p), z = F >= R - 1;
			z && (k = Math.min(S, d.height) - (F - R));
			let B = l.top < 20 || l.bottom > S - 20 || Math.ceil(k) + 1 < Math.min(m, b), V = (r.visualViewport?.scale ?? 1) !== 1 && ot;
			if (B || V) {
				Ks(j, I.current), _(!1);
				return;
			}
			let H = Math.max(b, k);
			if (z) {
				let e = Math.max(0, S - O);
				j.style.top = d.height >= N ? "0" : `${e}px`, j.style.height = `${k}px`, p.scrollTop = Pc(p);
			} else j.style.bottom = "0", p.scrollTop = F;
			if (T) {
				let t = d.top, n = d.height, r = T.top + T.height / 2, i = Wo(n > 0 ? (r - t) / n * 100 : 50, 0, 100);
				e.style.setProperty(Ac, `50% ${i}%`);
			}
			(H === S || k >= x) && (P.current = !0), s.context.handleScrollArrowVisibility(p), u && s.state.selectedIndex === null && s.state.activeIndex === null && s.context.listRef.current[0] != null && s.set("activeIndex", 0);
		} finally {
			t();
		}
	}, [
		s,
		C,
		j,
		A,
		h,
		_,
		L,
		M,
		u,
		y,
		g
	]), d.useEffect(() => {
		if (!h || !j || !C) return;
		let e = _e(j);
		function t(e) {
			s.context.setOpen(!1, Kt(on, e));
		}
		return Y(e, "resize", t);
	}, [
		s,
		h,
		j,
		C
	]);
	let B = {
		...M ? { role: "presentation" } : {
			role: "listbox",
			"aria-multiselectable": c || void 0,
			"aria-readonly": l || void 0,
			id: `${S}-list`
		},
		onKeyDown(e) {
			v && bc.has(e.key) && e.stopPropagation();
		},
		onScroll(e) {
			M || R(e.currentTarget);
		},
		...h && { style: M ? { height: "100%" } : qs },
		className: !M && h ? fc.className : void 0
	}, V = Xr("div", e, {
		ref: [t, s.context.popupRef],
		state: z,
		stateAttributesMapping: jc,
		props: [
			D,
			B,
			Js(O),
			o
		]
	});
	return /*#__PURE__*/ (0, w.jsxs)(d.Fragment, { children: [!x && fc.getElement(b), /*#__PURE__*/ (0, w.jsx)(Ti, {
		context: f,
		modal: !1,
		disabled: !E,
		openInteractionType: T,
		returnFocus: a,
		restoreFocus: !0,
		children: V
	})] });
});
function Nc(e) {
	let t = e.maxHeight;
	return t.endsWith("px") && parseFloat(t) || Infinity;
}
function Pc(e) {
	return Go(e.scrollHeight, e.clientHeight);
}
function Fc(e) {
	return Na.getScale(e);
}
function Ic(e, t, n) {
	return e / n[t];
}
function Lc(e, t) {
	return Pn({
		x: Ic(e.x, "x", t),
		y: Ic(e.y, "y", t),
		width: Ic(e.width, "x", t),
		height: Ic(e.height, "y", t)
	});
}
var Rc = [
	["transform", "none"],
	["scale", "1"],
	["translate", "0 0"]
];
function zc(e) {
	let { style: t } = e, n = {};
	for (let [e, r] of Rc) n[e] = t.getPropertyValue(e), t.setProperty(e, r, "important");
	return () => {
		for (let [e] of Rc) {
			let r = n[e];
			r ? t.setProperty(e, r) : t.removeProperty(e);
		}
	};
}
// node_modules/@base-ui/react/select/list/SelectList.mjs
var Bc = /*#__PURE__*/ d.forwardRef(function(e, t) {
	let { render: n, className: r, style: i, ...a } = e, o = no(), s = o.useState("multiple"), c = o.useState("readOnly"), { alignItemWithTriggerActive: l } = Ws(), u = o.useState("hasScrollArrows"), d = o.useState("openMethod"), f = {
		id: `${o.useState("id")}-list`,
		role: "listbox",
		"aria-multiselectable": s || void 0,
		"aria-readonly": c || void 0,
		onScroll(e) {
			o.context.scrollHandlerRef.current?.(e.currentTarget);
		},
		...l && { style: qs },
		className: u && d !== "touch" ? fc.className : void 0
	};
	return Xr("div", e, {
		ref: [t, o.useStateSetter("listElement")],
		props: [f, a]
	});
});
// node_modules/@base-ui/react/internals/composite/list/useCompositeListItem.mjs
function Vc(e = {}) {
	let { guess: t, label: n, metadata: r, textRef: i, index: a } = e, { register: o, unregister: s, subscribeMapChange: c, nextIndexRef: l } = gs(), u = d.useRef(-1), [f, p] = d.useState(a == null && t ? () => {
		if (u.current === -1) {
			let e = l.current;
			l.current += 1, u.current = e;
		}
		return u.current;
	} : -1), m = a ?? f, h = d.useRef(null), g = d.useCallback((e) => {
		let t = h.current;
		t && s(t), h.current = e, e && o(e, {
			metadata: r ?? null,
			index: a ?? null,
			label: n,
			textRef: i
		});
	}, [
		a,
		o,
		s,
		r,
		n,
		i
	]);
	return k(() => {
		if (a == null) return c((e) => {
			let t = h.current ? e.get(h.current)?.index : null;
			t != null && p(t);
		});
	}, [a, c]), {
		ref: g,
		index: m
	};
}
// node_modules/@base-ui/react/select/item/SelectItemContext.mjs
var Hc = /*#__PURE__*/ d.createContext(void 0);
function Uc() {
	let e = d.useContext(Hc);
	if (!e) throw Error(z(57));
	return e;
}
// node_modules/@base-ui/react/select/item/SelectItem.mjs
var Wc = /*#__PURE__*/ d.memo(/*#__PURE__*/ d.forwardRef(function(e, t) {
	let { render: n, className: r, style: i, value: a = null, label: o, disabled: s = !1, nativeButton: c = !1, ...l } = e, u = d.useRef(null), f = Vc({
		guess: !0,
		label: o,
		textRef: u
	}), p = no(), { props: m, multiple: h, disabled: g, readOnly: _, isItemEqualToValue: v } = p.useState("itemRoot"), y = g || s, b = p.useState("isActive", f.index), x = p.useState("open"), S = p.useState("isSelected", a), C = p.useState("isSelectedByFocus", f.index), T = f.index, E = d.useRef(null);
	k(() => {
		let e = p.context.valuesRef.current;
		return e[T] = a, () => {
			delete e[T];
		};
	}, [
		T,
		a,
		p
	]), k(() => {
		let e = p.state.value, t = p.state.selectedIndex, n = t, r;
		h && Array.isArray(e) ? (n = Eo(T, a, p.context.valuesRef.current, e, v, t), r = n === T, T === t && !r && (p.context.selectedItemTextRef.current = null)) : (r = e !== void 0 && bo(a, e, v), r && (n = T)), p.set("selectedIndex", n), r && u.current && (p.context.selectedItemTextRef.current = u.current);
	}, [
		T,
		h,
		v,
		p,
		a
	]);
	let D = d.useRef("mouse"), O = d.useRef(!1), { getButtonProps: A, buttonRef: j } = rs({
		disabled: y,
		focusableWhenDisabled: !0,
		native: c,
		composite: !0
	}), M = {
		disabled: y,
		selected: S,
		highlighted: b
	};
	function N(e) {
		if (g || _) return;
		let t = p.state.value;
		if (h) {
			let n = Array.isArray(t) ? t : [], r = S ? Do(n, a, v) : [...n, a];
			p.context.setValue(r, Kt(Xt, e));
		} else p.context.setValue(a, Kt(Xt, e)), p.context.setOpen(!1, Kt(Xt, e));
	}
	function P() {
		p.context.selectionRef.current.dragY = 0;
	}
	let F = {
		role: "option",
		"aria-selected": S,
		tabIndex: x && b ? 0 : -1,
		onKeyDown(e) {
			p.set("activeIndex", T), e.key === " " && p.context.typingRef.current && e.preventDefault();
		},
		onClick(e) {
			let t = D.current !== "touch", n = e.nativeEvent.pointerType, r = t && dt(e.nativeEvent) && (n !== void 0 || b), i = t && !r && !O.current;
			O.current = !1, y || i || N(e.nativeEvent);
		},
		onPointerEnter(e) {
			D.current = e.pointerType;
		},
		onPointerMove(e) {
			if (e.pointerType === "mouse" && e.buttons === 1) {
				let t = p.context.selectionRef.current;
				t.dragY += e.movementY, t.dragY ** 2 >= 64 && (t.allowUnselectedMouseUp = !0);
			}
		},
		onPointerDown(e) {
			D.current = e.pointerType, O.current = !0, P();
		},
		onMouseUp() {
			if (P(), y || D.current === "touch" || O.current) return;
			let e = !p.context.selectionRef.current.allowSelectedMouseUp && S, t = !p.context.selectionRef.current.allowUnselectedMouseUp && !S;
			e || t || (O.current = !0, E.current?.click(), O.current = !1);
		}
	}, I = Xr("div", e, {
		ref: [
			j,
			t,
			f.ref,
			E
		],
		state: M,
		props: [
			m,
			F,
			l,
			A
		]
	}), L = d.useMemo(() => ({
		selected: S,
		index: T,
		textRef: u,
		selectedByFocus: C
	}), [
		S,
		T,
		u,
		C
	]);
	return /*#__PURE__*/ (0, w.jsx)(Hc.Provider, {
		value: L,
		children: I
	});
})), Gc = /*#__PURE__*/ d.memo(/*#__PURE__*/ d.forwardRef(function(e, t) {
	let { render: n, className: r, style: i, keepMounted: a, selected: o, ...s } = e, c = d.useRef(null), { transitionStatus: l, setMounted: u } = Ai(o), f = Xr("span", e, {
		ref: [t, c],
		state: {
			selected: o,
			transitionStatus: l
		},
		props: [{
			"aria-hidden": !0,
			children: "✔️"
		}, s],
		stateAttributesMapping: Dt
	});
	return Fi({
		batch: !0,
		enabled: !o,
		open: o,
		ref: c,
		onComplete() {
			o || u(!1);
		}
	}), f;
})), Kc = /*#__PURE__*/ d.forwardRef(function(e, t) {
	let { selected: n } = Uc();
	return e.keepMounted || n ? /*#__PURE__*/ (0, w.jsx)(Gc, {
		...e,
		selected: n,
		ref: t
	}) : null;
}), qc = /*#__PURE__*/ d.memo(/*#__PURE__*/ d.forwardRef(function(e, t) {
	let { index: n, textRef: r, selectedByFocus: i } = Uc(), a = no(), { render: o, className: s, style: c, ...l } = e;
	return Xr("div", e, {
		ref: [
			d.useCallback((e) => {
				e && (n === 0 && (a.context.firstItemTextRef.current = e), i && (a.context.selectedItemTextRef.current = e));
			}, [
				a,
				n,
				i
			]),
			t,
			r
		],
		props: l
	});
})), Jc = /*#__PURE__*/ d.forwardRef(function(e, t) {
	let { render: n, className: r, style: i, direction: a, keepMounted: o, ...s } = e, c = a === "up", l = no(), { side: u, scrollDownArrowRef: d, scrollUpArrowRef: f } = Ws(), p = c ? "scrollUpArrowVisible" : "scrollDownArrowVisible", m = l.useState(p), h = l.useState("openMethod"), g = m && h !== "touch", _ = Je(), v = c ? f : d, { mounted: y, transitionStatus: b, setMounted: x } = Ai(g);
	k(() => (l.context.scrollArrowsMountedCountRef.current += 1, l.set("hasScrollArrows", !0), () => {
		l.context.scrollArrowsMountedCountRef.current = Math.max(0, l.context.scrollArrowsMountedCountRef.current - 1), l.context.scrollArrowsMountedCountRef.current === 0 && l.set("hasScrollArrows", !1);
	}), [l]), Fi({
		open: g,
		ref: v,
		onComplete() {
			g || x(!1);
		}
	});
	let S = Xr("div", e, {
		ref: [t, v],
		state: {
			direction: a,
			visible: g,
			side: u,
			transitionStatus: b
		},
		props: [{
			"aria-hidden": !0,
			children: c ? "▲" : "▼",
			style: { position: "absolute" },
			onMouseMove(e) {
				if (e.movementX === 0 && e.movementY === 0 || _.isStarted()) return;
				l.set("activeIndex", null);
				function t() {
					let e = l.state.listElement ?? l.context.popupRef.current;
					if (!e) return;
					l.set("activeIndex", null), l.context.handleScrollArrowVisibility(e);
					let n = Go(e.scrollHeight, e.clientHeight), r = Ko(e.scrollTop, n), i = r === (c ? 0 : n), a = l.context.listRef.current;
					if (r !== e.scrollTop && (e.scrollTop = r), i) _.clear();
					else {
						if (a.length > 0) {
							let t = v.current?.offsetHeight || 0;
							e.scrollTop = Yc(a, c, r, e.clientHeight, t, n);
						}
						_.start(40, t);
					}
				}
				_.start(40, t);
			},
			onMouseLeave() {
				_.clear();
			}
		}, s],
		stateAttributesMapping: Dt
	});
	return y || o ? S : null;
});
function Yc(e, t, n, r, i, a) {
	if (t) {
		let t = 0, r = n + i - 1;
		for (let n = 0; n < e.length; n += 1) {
			let i = e[n];
			if (i && i.offsetTop >= r) {
				t = n;
				break;
			}
		}
		let o = Math.max(0, t - 1), s = e[o];
		return o < t && s ? Ko(s.offsetTop - i, a) : 0;
	}
	let o = e.length - 1, s = n + r - i + 1;
	for (let t = 0; t < e.length; t += 1) {
		let n = e[t];
		if (n && n.offsetTop + n.offsetHeight > s) {
			o = Math.max(0, t - 1);
			break;
		}
	}
	let c = Math.min(e.length - 1, o + 1), l = e[c];
	return c > o && l ? Ko(l.offsetTop + l.offsetHeight - r + i, a) : a;
}
// node_modules/@base-ui/react/select/scroll-down-arrow/SelectScrollDownArrow.mjs
var Xc = /*#__PURE__*/ d.forwardRef(function(e, t) {
	return /*#__PURE__*/ (0, w.jsx)(Jc, {
		...e,
		ref: t,
		direction: "down"
	});
}), Zc = /*#__PURE__*/ d.forwardRef(function(e, t) {
	return /*#__PURE__*/ (0, w.jsx)(Jc, {
		...e,
		ref: t,
		direction: "up"
	});
});
// node_modules/clsx/dist/clsx.mjs
function Qc(e) {
	var t, n, r = "";
	if (typeof e == "string" || typeof e == "number") r += e;
	else if (typeof e == "object") {
		if (Array.isArray(e)) {
			var i = e.length;
			for (t = 0; t < i; t++) e[t] && (n = Qc(e[t])) && (r && (r += " "), r += n);
		} else for (n in e) e[n] && (r && (r += " "), r += n);
	}
	return r;
}
function $c() {
	for (var e, t, n = 0, r = "", i = arguments.length; n < i; n++) (e = arguments[n]) && (t = Qc(e)) && (r && (r += " "), r += t);
	return r;
}
// node_modules/tailwind-merge/dist/bundle-mjs.mjs
var el = (e, t) => {
	let n = Array(e.length + t.length);
	for (let t = 0; t < e.length; t++) n[t] = e[t];
	for (let r = 0; r < t.length; r++) n[e.length + r] = t[r];
	return n;
}, tl = (e, t) => ({
	classGroupId: e,
	validator: t
}), nl = (e = /* @__PURE__ */ new Map(), t = null, n) => ({
	nextPart: e,
	validators: t,
	classGroupId: n
}), rl = "-", il = [], al = "arbitrary..", ol = (e) => {
	let t = ll(e), { conflictingClassGroups: n, conflictingClassGroupModifiers: r } = e;
	return {
		getClassGroupId: (e) => {
			if (e.startsWith("[") && e.endsWith("]")) return cl(e);
			let n = e.split(rl);
			return sl(n, +(n[0] === "" && n.length > 1), t);
		},
		getConflictingClassGroupIds: (e, t) => {
			if (t) {
				let t = r[e], i = n[e];
				return t ? i ? el(i, t) : t : i || il;
			}
			return n[e] || il;
		}
	};
}, sl = (e, t, n) => {
	if (e.length - t === 0) return n.classGroupId;
	let r = e[t], i = n.nextPart.get(r);
	if (i) {
		let n = sl(e, t + 1, i);
		if (n) return n;
	}
	let a = n.validators;
	if (a === null) return;
	let o = t === 0 ? e.join(rl) : e.slice(t).join(rl), s = a.length;
	for (let e = 0; e < s; e++) {
		let t = a[e];
		if (t.validator(o)) return t.classGroupId;
	}
}, cl = (e) => e.slice(1, -1).indexOf(":") === -1 ? void 0 : (() => {
	let t = e.slice(1, -1), n = t.indexOf(":"), r = t.slice(0, n);
	return r ? al + r : void 0;
})(), ll = (e) => {
	let { theme: t, classGroups: n } = e;
	return ul(n, t);
}, ul = (e, t) => {
	let n = nl();
	for (let r in e) {
		let i = e[r];
		dl(i, n, r, t);
	}
	return n;
}, dl = (e, t, n, r) => {
	let i = e.length;
	for (let a = 0; a < i; a++) {
		let i = e[a];
		fl(i, t, n, r);
	}
}, fl = (e, t, n, r) => {
	typeof e == "string" ? pl(e, t, n) : typeof e == "function" ? ml(e, t, n, r) : hl(e, t, n, r);
}, pl = (e, t, n) => {
	let r = e === "" ? t : gl(t, e);
	r.classGroupId = n;
}, ml = (e, t, n, r) => {
	_l(e) ? dl(e(r), t, n, r) : (t.validators === null && (t.validators = []), t.validators.push(tl(n, e)));
}, hl = (e, t, n, r) => {
	let i = Object.entries(e), a = i.length;
	for (let e = 0; e < a; e++) {
		let [a, o] = i[e];
		dl(o, gl(t, a), n, r);
	}
}, gl = (e, t) => {
	let n = e, r = t.split(rl), i = r.length;
	for (let e = 0; e < i; e++) {
		let t = r[e], i = n.nextPart.get(t);
		i || (i = nl(), n.nextPart.set(t, i)), n = i;
	}
	return n;
}, _l = (e) => "isThemeGetter" in e && e.isThemeGetter === !0, vl = (e) => {
	if (e < 1) return {
		get: () => void 0,
		set: () => {}
	};
	let t = 0, n = Object.create(null), r = Object.create(null), i = (i, a) => {
		n[i] = a, t++, t > e && (t = 0, r = n, n = Object.create(null));
	};
	return {
		get(e) {
			let t = n[e];
			if (t !== void 0) return t;
			if ((t = r[e]) !== void 0) return i(e, t), t;
		},
		set(e, t) {
			e in n ? n[e] = t : i(e, t);
		}
	};
}, yl = "!", bl = ":", xl = [], Sl = (e, t, n, r, i) => ({
	modifiers: e,
	hasImportantModifier: t,
	baseClassName: n,
	maybePostfixModifierPosition: r,
	isExternal: i
}), Cl = (e) => {
	let { prefix: t, experimentalParseClassName: n } = e, r = (e) => {
		let t = [], n = 0, r = 0, i = 0, a, o = e.length;
		for (let s = 0; s < o; s++) {
			let o = e[s];
			if (n === 0 && r === 0) {
				if (o === bl) {
					t.push(e.slice(i, s)), i = s + 1;
					continue;
				}
				if (o === "/") {
					a = s;
					continue;
				}
			}
			o === "[" ? n++ : o === "]" ? n-- : o === "(" ? r++ : o === ")" && r--;
		}
		let s = t.length === 0 ? e : e.slice(i), c = s, l = !1;
		s.endsWith(yl) ? (c = s.slice(0, -1), l = !0) : s.startsWith(yl) && (c = s.slice(1), l = !0);
		let u = a && a > i ? a - i : void 0;
		return Sl(t, l, c, u);
	};
	if (t) {
		let e = t + bl, n = r;
		r = (t) => t.startsWith(e) ? n(t.slice(e.length)) : Sl(xl, !1, t, void 0, !0);
	}
	if (n) {
		let e = r;
		r = (t) => n({
			className: t,
			parseClassName: e
		});
	}
	return r;
}, wl = (e) => {
	let t = /* @__PURE__ */ new Map();
	return e.orderSensitiveModifiers.forEach((e, n) => {
		t.set(e, 1e6 + n);
	}), (e) => {
		let n = [], r = [];
		for (let i = 0; i < e.length; i++) {
			let a = e[i], o = a[0] === "[", s = t.has(a);
			o || s ? (r.length > 0 && (r.sort(), n.push(...r), r = []), n.push(a)) : r.push(a);
		}
		return r.length > 0 && (r.sort(), n.push(...r)), n;
	};
}, Tl = (e) => ({
	cache: vl(e.cacheSize),
	parseClassName: Cl(e),
	sortModifiers: wl(e),
	postfixLookupClassGroupIds: El(e),
	...ol(e)
}), El = (e) => {
	let t = Object.create(null), n = e.postfixLookupClassGroups;
	if (n) for (let e = 0; e < n.length; e++) t[n[e]] = !0;
	return t;
}, Dl = /\s+/, Ol = (e, t) => {
	let { parseClassName: n, getClassGroupId: r, getConflictingClassGroupIds: i, sortModifiers: a, postfixLookupClassGroupIds: o } = t, s = [], c = e.trim().split(Dl), l = "";
	for (let e = c.length - 1; e >= 0; --e) {
		let t = c[e], { isExternal: u, modifiers: d, hasImportantModifier: f, baseClassName: p, maybePostfixModifierPosition: m } = n(t);
		if (u) {
			l = t + (l.length > 0 ? " " + l : l);
			continue;
		}
		let h = !!m, g;
		if (h) {
			g = r(p.substring(0, m));
			let e = g && o[g] ? r(p) : void 0;
			e && e !== g && (g = e, h = !1);
		} else g = r(p);
		if (!g) {
			if (!h || (g = r(p), !g)) {
				l = t + (l.length > 0 ? " " + l : l);
				continue;
			}
			h = !1;
		}
		let _ = d.length === 0 ? "" : d.length === 1 ? d[0] : a(d).join(":"), v = f ? _ + yl : _, y = v + g;
		if (s.indexOf(y) > -1) continue;
		s.push(y);
		let b = i(g, h);
		for (let e = 0; e < b.length; ++e) {
			let t = b[e];
			s.push(v + t);
		}
		l = t + (l.length > 0 ? " " + l : l);
	}
	return l;
}, kl = (...e) => {
	let t = 0, n, r, i = "";
	for (; t < e.length;) (n = e[t++]) && (r = Al(n)) && (i && (i += " "), i += r);
	return i;
}, Al = (e) => {
	if (typeof e == "string") return e;
	let t, n = "";
	for (let r = 0; r < e.length; r++) e[r] && (t = Al(e[r])) && (n && (n += " "), n += t);
	return n;
}, jl = (e, ...t) => {
	let n, r, i, a, o = (o) => (n = Tl(t.reduce((e, t) => t(e), e())), r = n.cache.get, i = n.cache.set, a = s, s(o)), s = (e) => {
		let t = r(e);
		if (t) return t;
		let a = Ol(e, n);
		return i(e, a), a;
	};
	return a = o, (...e) => a(kl(...e));
}, Ml = [], Nl = (e) => {
	let t = (t) => t[e] || Ml;
	return t.isThemeGetter = !0, t.themeKey = e, t;
}, Pl = /^\[(?:(\w[\w-]*):)?(.+)\]$/i, Fl = /^\((?:(\w[\w-]*):)?(.+)\)$/i, Il = /^\d+(?:\.\d+)?\/\d+(?:\.\d+)?$/, Ll = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/, Rl = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/, zl = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix|color|light-dark)\(.+\)$/, Bl = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/, Vl = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/, Hl = (e) => Il.test(e), Z = (e) => !!e && !Number.isNaN(Number(e)), Ul = (e) => !!e && Number.isInteger(Number(e)), Wl = (e) => e.endsWith("%") && Z(e.slice(0, -1)), Gl = (e) => Ll.test(e), Kl = () => !0, ql = (e) => Rl.test(e) && !zl.test(e), Jl = () => !1, Yl = (e) => Bl.test(e), Xl = (e) => Vl.test(e), Zl = (e) => !Q(e) && !$(e), Ql = (e) => e.startsWith("@container") && (e[10] === "/" && e[11] !== void 0 || e[11] === "s" && e[16] !== void 0 && e.startsWith("-size/", 10) || e[11] === "n" && e[18] !== void 0 && e.startsWith("-normal/", 10)), $l = (e) => mu(e, vu, Jl), Q = (e) => Pl.test(e), eu = (e) => mu(e, yu, ql), tu = (e) => mu(e, bu, Z), nu = (e) => mu(e, Su, Kl), ru = (e) => mu(e, xu, Jl), iu = (e) => mu(e, gu, Jl), au = (e) => mu(e, _u, Xl), ou = (e) => mu(e, Cu, Yl), $ = (e) => Fl.test(e), su = (e) => hu(e, yu), cu = (e) => hu(e, xu), lu = (e) => hu(e, gu), uu = (e) => hu(e, vu), du = (e) => hu(e, _u), fu = (e) => hu(e, Cu, !0), pu = (e) => hu(e, Su, !0), mu = (e, t, n) => {
	let r = Pl.exec(e);
	return r ? r[1] ? t(r[1]) : n(r[2]) : !1;
}, hu = (e, t, n = !1) => {
	let r = Fl.exec(e);
	return r ? r[1] ? t(r[1]) : n : !1;
}, gu = (e) => e === "position" || e === "percentage", _u = (e) => e === "image" || e === "url", vu = (e) => e === "length" || e === "size" || e === "bg-size", yu = (e) => e === "length", bu = (e) => e === "number", xu = (e) => e === "family-name", Su = (e) => e === "number" || e === "weight", Cu = (e) => e === "shadow", wu = /*#__PURE__*/ jl(() => {
	let e = Nl("color"), t = Nl("font"), n = Nl("text"), r = Nl("font-weight"), i = Nl("tracking"), a = Nl("leading"), o = Nl("breakpoint"), s = Nl("container"), c = Nl("spacing"), l = Nl("radius"), u = Nl("shadow"), d = Nl("inset-shadow"), f = Nl("text-shadow"), p = Nl("drop-shadow"), m = Nl("blur"), h = Nl("perspective"), g = Nl("aspect"), _ = Nl("ease"), v = Nl("animate"), y = () => [
		"auto",
		"avoid",
		"all",
		"avoid-page",
		"page",
		"left",
		"right",
		"column"
	], b = () => [
		"center",
		"top",
		"bottom",
		"left",
		"right",
		"top-left",
		"left-top",
		"top-right",
		"right-top",
		"bottom-right",
		"right-bottom",
		"bottom-left",
		"left-bottom"
	], x = () => [
		...b(),
		$,
		Q
	], S = () => [
		"auto",
		"hidden",
		"clip",
		"visible",
		"scroll"
	], C = () => [
		"auto",
		"contain",
		"none"
	], w = () => [
		$,
		Q,
		c
	], T = () => [
		Hl,
		"full",
		"auto",
		...w()
	], E = () => [
		Ul,
		"none",
		"subgrid",
		$,
		Q
	], D = () => [
		"auto",
		{ span: [
			"full",
			Ul,
			$,
			Q
		] },
		Ul,
		$,
		Q
	], O = () => [
		Ul,
		"auto",
		$,
		Q
	], k = () => [
		"auto",
		"min",
		"max",
		"fr",
		$,
		Q
	], A = () => [
		"start",
		"end",
		"center",
		"between",
		"around",
		"evenly",
		"stretch",
		"baseline",
		"center-safe",
		"end-safe"
	], j = () => [
		"start",
		"end",
		"center",
		"stretch",
		"center-safe",
		"end-safe"
	], M = () => ["auto", ...w()], N = () => [
		Hl,
		"auto",
		"full",
		"dvw",
		"dvh",
		"lvw",
		"lvh",
		"svw",
		"svh",
		"min",
		"max",
		"fit",
		...w()
	], P = () => [
		s,
		Hl,
		"screen",
		"full",
		"dvw",
		"lvw",
		"svw",
		"min",
		"max",
		"fit",
		...w()
	], F = () => [
		Hl,
		"screen",
		"full",
		"lh",
		"dvh",
		"lvh",
		"svh",
		"min",
		"max",
		"fit",
		...w()
	], I = () => [
		e,
		$,
		Q
	], L = () => [
		...b(),
		lu,
		iu,
		{ position: [$, Q] }
	], R = () => ["no-repeat", { repeat: [
		"",
		"x",
		"y",
		"space",
		"round"
	] }], z = () => [
		"auto",
		"cover",
		"contain",
		uu,
		$l,
		{ size: [$, Q] }
	], B = () => [
		Wl,
		su,
		eu
	], V = () => [
		"",
		"none",
		"full",
		l,
		$,
		Q
	], H = () => [
		"",
		Z,
		su,
		eu
	], ee = () => [
		"solid",
		"dashed",
		"dotted",
		"double"
	], te = () => [
		"normal",
		"multiply",
		"screen",
		"overlay",
		"darken",
		"lighten",
		"color-dodge",
		"color-burn",
		"hard-light",
		"soft-light",
		"difference",
		"exclusion",
		"hue",
		"saturation",
		"color",
		"luminosity"
	], U = () => [
		Z,
		Wl,
		lu,
		iu
	], W = () => [
		"",
		"none",
		m,
		$,
		Q
	], ne = () => [
		"none",
		Z,
		$,
		Q
	], re = () => [
		"none",
		Z,
		$,
		Q
	], ie = () => [
		Z,
		$,
		Q
	], ae = () => [
		Hl,
		"full",
		...w()
	];
	return {
		cacheSize: 500,
		theme: {
			animate: [
				"spin",
				"ping",
				"pulse",
				"bounce"
			],
			aspect: ["video"],
			blur: [Gl],
			breakpoint: [Gl],
			color: [Kl],
			container: [Gl],
			"drop-shadow": [Gl],
			ease: [
				"in",
				"out",
				"in-out"
			],
			font: [Zl],
			"font-weight": [
				"thin",
				"extralight",
				"light",
				"normal",
				"medium",
				"semibold",
				"bold",
				"extrabold",
				"black"
			],
			"inset-shadow": [Gl],
			leading: [
				"none",
				"tight",
				"snug",
				"normal",
				"relaxed",
				"loose"
			],
			perspective: [
				"dramatic",
				"near",
				"normal",
				"midrange",
				"distant",
				"none"
			],
			radius: [Gl],
			shadow: [Gl],
			spacing: ["px", Z],
			text: [Gl],
			"text-shadow": [Gl],
			tracking: [
				"tighter",
				"tight",
				"normal",
				"wide",
				"wider",
				"widest"
			]
		},
		classGroups: {
			aspect: [{ aspect: [
				"auto",
				"square",
				Hl,
				Q,
				$,
				g
			] }],
			container: ["container"],
			"container-type": [{ "@container": [
				"",
				"normal",
				"size",
				$,
				Q
			] }],
			"container-named": [Ql],
			columns: [{ columns: [
				Z,
				"auto",
				Q,
				$,
				s
			] }],
			"break-after": [{ "break-after": y() }],
			"break-before": [{ "break-before": y() }],
			"break-inside": [{ "break-inside": [
				"auto",
				"avoid",
				"avoid-page",
				"avoid-column"
			] }],
			"box-decoration": [{ "box-decoration": ["slice", "clone"] }],
			box: [{ box: ["border", "content"] }],
			display: [
				"block",
				"inline-block",
				"inline",
				"flex",
				"inline-flex",
				"table",
				"inline-table",
				"table-caption",
				"table-cell",
				"table-column",
				"table-column-group",
				"table-footer-group",
				"table-header-group",
				"table-row-group",
				"table-row",
				"flow-root",
				"grid",
				"inline-grid",
				"contents",
				"list-item",
				"hidden"
			],
			sr: ["sr-only", "not-sr-only"],
			float: [{ float: [
				"right",
				"left",
				"none",
				"start",
				"end"
			] }],
			clear: [{ clear: [
				"left",
				"right",
				"both",
				"none",
				"start",
				"end"
			] }],
			isolation: ["isolate", "isolation-auto"],
			"object-fit": [{ object: [
				"contain",
				"cover",
				"fill",
				"none",
				"scale-down"
			] }],
			"object-position": [{ object: x() }],
			overflow: [{ overflow: S() }],
			"overflow-x": [{ "overflow-x": S() }],
			"overflow-y": [{ "overflow-y": S() }],
			overscroll: [{ overscroll: C() }],
			"overscroll-x": [{ "overscroll-x": C() }],
			"overscroll-y": [{ "overscroll-y": C() }],
			position: [
				"static",
				"fixed",
				"absolute",
				"relative",
				"sticky"
			],
			inset: [{ inset: T() }],
			"inset-x": [{ "inset-x": T() }],
			"inset-y": [{ "inset-y": T() }],
			start: [{
				"inset-s": T(),
				start: T()
			}],
			end: [{
				"inset-e": T(),
				end: T()
			}],
			"inset-bs": [{ "inset-bs": T() }],
			"inset-be": [{ "inset-be": T() }],
			top: [{ top: T() }],
			right: [{ right: T() }],
			bottom: [{ bottom: T() }],
			left: [{ left: T() }],
			visibility: [
				"visible",
				"invisible",
				"collapse"
			],
			z: [{ z: [
				Ul,
				"auto",
				$,
				Q
			] }],
			basis: [{ basis: [
				Hl,
				"full",
				"auto",
				s,
				...w()
			] }],
			"flex-direction": [{ flex: [
				"row",
				"row-reverse",
				"col",
				"col-reverse"
			] }],
			"flex-wrap": [{ flex: [
				"nowrap",
				"wrap",
				"wrap-reverse"
			] }],
			flex: [{ flex: [
				Z,
				Hl,
				"auto",
				"initial",
				"none",
				Q
			] }],
			grow: [{ grow: [
				"",
				Z,
				$,
				Q
			] }],
			shrink: [{ shrink: [
				"",
				Z,
				$,
				Q
			] }],
			order: [{ order: [
				Ul,
				"first",
				"last",
				"none",
				$,
				Q
			] }],
			"grid-cols": [{ "grid-cols": E() }],
			"col-start-end": [{ col: D() }],
			"col-start": [{ "col-start": O() }],
			"col-end": [{ "col-end": O() }],
			"grid-rows": [{ "grid-rows": E() }],
			"row-start-end": [{ row: D() }],
			"row-start": [{ "row-start": O() }],
			"row-end": [{ "row-end": O() }],
			"grid-flow": [{ "grid-flow": [
				"row",
				"col",
				"dense",
				"row-dense",
				"col-dense"
			] }],
			"auto-cols": [{ "auto-cols": k() }],
			"auto-rows": [{ "auto-rows": k() }],
			gap: [{ gap: w() }],
			"gap-x": [{ "gap-x": w() }],
			"gap-y": [{ "gap-y": w() }],
			"justify-content": [{ justify: [...A(), "normal"] }],
			"justify-items": [{ "justify-items": [...j(), "normal"] }],
			"justify-self": [{ "justify-self": ["auto", ...j()] }],
			"align-content": [{ content: ["normal", ...A()] }],
			"align-items": [{ items: [...j(), { baseline: ["", "last"] }] }],
			"align-self": [{ self: [
				"auto",
				...j(),
				{ baseline: ["", "last"] }
			] }],
			"place-content": [{ "place-content": A() }],
			"place-items": [{ "place-items": [...j(), "baseline"] }],
			"place-self": [{ "place-self": ["auto", ...j()] }],
			p: [{ p: w() }],
			px: [{ px: w() }],
			py: [{ py: w() }],
			ps: [{ ps: w() }],
			pe: [{ pe: w() }],
			pbs: [{ pbs: w() }],
			pbe: [{ pbe: w() }],
			pt: [{ pt: w() }],
			pr: [{ pr: w() }],
			pb: [{ pb: w() }],
			pl: [{ pl: w() }],
			m: [{ m: M() }],
			mx: [{ mx: M() }],
			my: [{ my: M() }],
			ms: [{ ms: M() }],
			me: [{ me: M() }],
			mbs: [{ mbs: M() }],
			mbe: [{ mbe: M() }],
			mt: [{ mt: M() }],
			mr: [{ mr: M() }],
			mb: [{ mb: M() }],
			ml: [{ ml: M() }],
			"space-x": [{ "space-x": w() }],
			"space-x-reverse": ["space-x-reverse"],
			"space-y": [{ "space-y": w() }],
			"space-y-reverse": ["space-y-reverse"],
			size: [{ size: N() }],
			"inline-size": [{ inline: ["auto", ...P()] }],
			"min-inline-size": [{ "min-inline": ["auto", ...P()] }],
			"max-inline-size": [{ "max-inline": ["none", ...P()] }],
			"block-size": [{ block: ["auto", ...F()] }],
			"min-block-size": [{ "min-block": ["auto", ...F()] }],
			"max-block-size": [{ "max-block": ["none", ...F()] }],
			w: [{ w: [
				s,
				"screen",
				...N()
			] }],
			"min-w": [{ "min-w": [
				s,
				"screen",
				"none",
				...N()
			] }],
			"max-w": [{ "max-w": [
				s,
				"screen",
				"none",
				"prose",
				{ screen: [o] },
				...N()
			] }],
			h: [{ h: [
				"screen",
				"lh",
				...N()
			] }],
			"min-h": [{ "min-h": [
				"screen",
				"lh",
				"none",
				...N()
			] }],
			"max-h": [{ "max-h": [
				"screen",
				"lh",
				"none",
				...N()
			] }],
			"font-size": [{ text: [
				"base",
				n,
				su,
				eu
			] }],
			"font-smoothing": ["antialiased", "subpixel-antialiased"],
			"font-style": ["italic", "not-italic"],
			"font-weight": [{ font: [
				r,
				pu,
				nu
			] }],
			"font-stretch": [{ "font-stretch": [
				"ultra-condensed",
				"extra-condensed",
				"condensed",
				"semi-condensed",
				"normal",
				"semi-expanded",
				"expanded",
				"extra-expanded",
				"ultra-expanded",
				Wl,
				Q
			] }],
			"font-family": [{ font: [
				cu,
				ru,
				t
			] }],
			"font-features": [{ "font-features": [Q] }],
			"fvn-normal": ["normal-nums"],
			"fvn-ordinal": ["ordinal"],
			"fvn-slashed-zero": ["slashed-zero"],
			"fvn-figure": ["lining-nums", "oldstyle-nums"],
			"fvn-spacing": ["proportional-nums", "tabular-nums"],
			"fvn-fraction": ["diagonal-fractions", "stacked-fractions"],
			tracking: [{ tracking: [
				i,
				$,
				Q
			] }],
			"line-clamp": [{ "line-clamp": [
				Z,
				"none",
				$,
				tu
			] }],
			leading: [{ leading: [
				"none",
				a,
				...w()
			] }],
			"list-image": [{ "list-image": [
				"none",
				$,
				Q
			] }],
			"list-style-position": [{ list: ["inside", "outside"] }],
			"list-style-type": [{ list: [
				"disc",
				"decimal",
				"none",
				$,
				Q
			] }],
			"text-alignment": [{ text: [
				"left",
				"center",
				"right",
				"justify",
				"start",
				"end"
			] }],
			"placeholder-color": [{ placeholder: I() }],
			"text-color": [{ text: I() }],
			"text-decoration": [
				"underline",
				"overline",
				"line-through",
				"no-underline"
			],
			"text-decoration-style": [{ decoration: [...ee(), "wavy"] }],
			"text-decoration-thickness": [{ decoration: [
				Z,
				"from-font",
				"auto",
				$,
				eu
			] }],
			"text-decoration-color": [{ decoration: I() }],
			"underline-offset": [{ "underline-offset": [
				Z,
				"auto",
				$,
				Q
			] }],
			"text-transform": [
				"uppercase",
				"lowercase",
				"capitalize",
				"normal-case"
			],
			"text-overflow": [
				"truncate",
				"text-ellipsis",
				"text-clip"
			],
			"text-wrap": [{ text: [
				"wrap",
				"nowrap",
				"balance",
				"pretty"
			] }],
			indent: [{ indent: w() }],
			"tab-size": [{ tab: [
				Ul,
				$,
				Q
			] }],
			"vertical-align": [{ align: [
				"baseline",
				"top",
				"middle",
				"bottom",
				"text-top",
				"text-bottom",
				"sub",
				"super",
				$,
				Q
			] }],
			whitespace: [{ whitespace: [
				"normal",
				"nowrap",
				"pre",
				"pre-line",
				"pre-wrap",
				"break-spaces"
			] }],
			break: [{ break: [
				"normal",
				"words",
				"all",
				"keep"
			] }],
			wrap: [{ wrap: [
				"break-word",
				"anywhere",
				"normal"
			] }],
			hyphens: [{ hyphens: [
				"none",
				"manual",
				"auto"
			] }],
			content: [{ content: [
				"none",
				$,
				Q
			] }],
			"bg-attachment": [{ bg: [
				"fixed",
				"local",
				"scroll"
			] }],
			"bg-clip": [{ "bg-clip": [
				"border",
				"padding",
				"content",
				"text"
			] }],
			"bg-origin": [{ "bg-origin": [
				"border",
				"padding",
				"content"
			] }],
			"bg-position": [{ bg: L() }],
			"bg-repeat": [{ bg: R() }],
			"bg-size": [{ bg: z() }],
			"bg-image": [{ bg: [
				"none",
				{
					linear: [
						{ to: [
							"t",
							"tr",
							"r",
							"br",
							"b",
							"bl",
							"l",
							"tl"
						] },
						Ul,
						$,
						Q
					],
					radial: [
						"",
						$,
						Q
					],
					conic: [
						"",
						Ul,
						$,
						Q
					]
				},
				du,
				au
			] }],
			"bg-color": [{ bg: I() }],
			"gradient-from-pos": [{ from: B() }],
			"gradient-via-pos": [{ via: B() }],
			"gradient-to-pos": [{ to: B() }],
			"gradient-from": [{ from: I() }],
			"gradient-via": [{ via: I() }],
			"gradient-to": [{ to: I() }],
			rounded: [{ rounded: V() }],
			"rounded-s": [{ "rounded-s": V() }],
			"rounded-e": [{ "rounded-e": V() }],
			"rounded-t": [{ "rounded-t": V() }],
			"rounded-r": [{ "rounded-r": V() }],
			"rounded-b": [{ "rounded-b": V() }],
			"rounded-l": [{ "rounded-l": V() }],
			"rounded-ss": [{ "rounded-ss": V() }],
			"rounded-se": [{ "rounded-se": V() }],
			"rounded-ee": [{ "rounded-ee": V() }],
			"rounded-es": [{ "rounded-es": V() }],
			"rounded-tl": [{ "rounded-tl": V() }],
			"rounded-tr": [{ "rounded-tr": V() }],
			"rounded-br": [{ "rounded-br": V() }],
			"rounded-bl": [{ "rounded-bl": V() }],
			"border-w": [{ border: H() }],
			"border-w-x": [{ "border-x": H() }],
			"border-w-y": [{ "border-y": H() }],
			"border-w-s": [{ "border-s": H() }],
			"border-w-e": [{ "border-e": H() }],
			"border-w-bs": [{ "border-bs": H() }],
			"border-w-be": [{ "border-be": H() }],
			"border-w-t": [{ "border-t": H() }],
			"border-w-r": [{ "border-r": H() }],
			"border-w-b": [{ "border-b": H() }],
			"border-w-l": [{ "border-l": H() }],
			"divide-x": [{ "divide-x": H() }],
			"divide-x-reverse": ["divide-x-reverse"],
			"divide-y": [{ "divide-y": H() }],
			"divide-y-reverse": ["divide-y-reverse"],
			"border-style": [{ border: [
				...ee(),
				"hidden",
				"none"
			] }],
			"divide-style": [{ divide: [
				...ee(),
				"hidden",
				"none"
			] }],
			"border-color": [{ border: I() }],
			"border-color-x": [{ "border-x": I() }],
			"border-color-y": [{ "border-y": I() }],
			"border-color-s": [{ "border-s": I() }],
			"border-color-e": [{ "border-e": I() }],
			"border-color-bs": [{ "border-bs": I() }],
			"border-color-be": [{ "border-be": I() }],
			"border-color-t": [{ "border-t": I() }],
			"border-color-r": [{ "border-r": I() }],
			"border-color-b": [{ "border-b": I() }],
			"border-color-l": [{ "border-l": I() }],
			"divide-color": [{ divide: I() }],
			"outline-style": [{ outline: [
				...ee(),
				"none",
				"hidden"
			] }],
			"outline-offset": [{ "outline-offset": [
				Z,
				$,
				Q
			] }],
			"outline-w": [{ outline: [
				"",
				Z,
				su,
				eu
			] }],
			"outline-color": [{ outline: I() }],
			shadow: [{ shadow: [
				"",
				"inner",
				"none",
				u,
				fu,
				ou
			] }],
			"shadow-color": [{ shadow: I() }],
			"inset-shadow": [{ "inset-shadow": [
				"none",
				d,
				fu,
				ou
			] }],
			"inset-shadow-color": [{ "inset-shadow": I() }],
			"ring-w": [{ ring: H() }],
			"ring-w-inset": ["ring-inset"],
			"ring-color": [{ ring: I() }],
			"ring-offset-w": [{ "ring-offset": [Z, eu] }],
			"ring-offset-color": [{ "ring-offset": I() }],
			"inset-ring-w": [{ "inset-ring": H() }],
			"inset-ring-color": [{ "inset-ring": I() }],
			"text-shadow": [{ "text-shadow": [
				"none",
				f,
				fu,
				ou
			] }],
			"text-shadow-color": [{ "text-shadow": I() }],
			opacity: [{ opacity: [
				Z,
				$,
				Q
			] }],
			"mix-blend": [{ "mix-blend": [
				...te(),
				"plus-darker",
				"plus-lighter"
			] }],
			"bg-blend": [{ "bg-blend": te() }],
			"mask-clip": [{ "mask-clip": [
				"border",
				"padding",
				"content",
				"fill",
				"stroke",
				"view"
			] }, "mask-no-clip"],
			"mask-composite": [{ mask: [
				"add",
				"subtract",
				"intersect",
				"exclude"
			] }],
			"mask-image-linear-pos": [{ "mask-linear": [Z] }],
			"mask-image-linear-from-pos": [{ "mask-linear-from": U() }],
			"mask-image-linear-to-pos": [{ "mask-linear-to": U() }],
			"mask-image-linear-from-color": [{ "mask-linear-from": I() }],
			"mask-image-linear-to-color": [{ "mask-linear-to": I() }],
			"mask-image-t-from-pos": [{ "mask-t-from": U() }],
			"mask-image-t-to-pos": [{ "mask-t-to": U() }],
			"mask-image-t-from-color": [{ "mask-t-from": I() }],
			"mask-image-t-to-color": [{ "mask-t-to": I() }],
			"mask-image-r-from-pos": [{ "mask-r-from": U() }],
			"mask-image-r-to-pos": [{ "mask-r-to": U() }],
			"mask-image-r-from-color": [{ "mask-r-from": I() }],
			"mask-image-r-to-color": [{ "mask-r-to": I() }],
			"mask-image-b-from-pos": [{ "mask-b-from": U() }],
			"mask-image-b-to-pos": [{ "mask-b-to": U() }],
			"mask-image-b-from-color": [{ "mask-b-from": I() }],
			"mask-image-b-to-color": [{ "mask-b-to": I() }],
			"mask-image-l-from-pos": [{ "mask-l-from": U() }],
			"mask-image-l-to-pos": [{ "mask-l-to": U() }],
			"mask-image-l-from-color": [{ "mask-l-from": I() }],
			"mask-image-l-to-color": [{ "mask-l-to": I() }],
			"mask-image-x-from-pos": [{ "mask-x-from": U() }],
			"mask-image-x-to-pos": [{ "mask-x-to": U() }],
			"mask-image-x-from-color": [{ "mask-x-from": I() }],
			"mask-image-x-to-color": [{ "mask-x-to": I() }],
			"mask-image-y-from-pos": [{ "mask-y-from": U() }],
			"mask-image-y-to-pos": [{ "mask-y-to": U() }],
			"mask-image-y-from-color": [{ "mask-y-from": I() }],
			"mask-image-y-to-color": [{ "mask-y-to": I() }],
			"mask-image-radial": [{ "mask-radial": [$, Q] }],
			"mask-image-radial-from-pos": [{ "mask-radial-from": U() }],
			"mask-image-radial-to-pos": [{ "mask-radial-to": U() }],
			"mask-image-radial-from-color": [{ "mask-radial-from": I() }],
			"mask-image-radial-to-color": [{ "mask-radial-to": I() }],
			"mask-image-radial-shape": [{ "mask-radial": ["circle", "ellipse"] }],
			"mask-image-radial-size": [{ "mask-radial": [{
				closest: ["side", "corner"],
				farthest: ["side", "corner"]
			}] }],
			"mask-image-radial-pos": [{ "mask-radial-at": b() }],
			"mask-image-conic-pos": [{ "mask-conic": [Z] }],
			"mask-image-conic-from-pos": [{ "mask-conic-from": U() }],
			"mask-image-conic-to-pos": [{ "mask-conic-to": U() }],
			"mask-image-conic-from-color": [{ "mask-conic-from": I() }],
			"mask-image-conic-to-color": [{ "mask-conic-to": I() }],
			"mask-mode": [{ mask: [
				"alpha",
				"luminance",
				"match"
			] }],
			"mask-origin": [{ "mask-origin": [
				"border",
				"padding",
				"content",
				"fill",
				"stroke",
				"view"
			] }],
			"mask-position": [{ mask: L() }],
			"mask-repeat": [{ mask: R() }],
			"mask-size": [{ mask: z() }],
			"mask-type": [{ "mask-type": ["alpha", "luminance"] }],
			"mask-image": [{ mask: [
				"none",
				$,
				Q
			] }],
			filter: [{ filter: [
				"",
				"none",
				$,
				Q
			] }],
			blur: [{ blur: W() }],
			brightness: [{ brightness: [
				Z,
				$,
				Q
			] }],
			contrast: [{ contrast: [
				Z,
				$,
				Q
			] }],
			"drop-shadow": [{ "drop-shadow": [
				"",
				"none",
				p,
				fu,
				ou
			] }],
			"drop-shadow-color": [{ "drop-shadow": I() }],
			grayscale: [{ grayscale: [
				"",
				Z,
				$,
				Q
			] }],
			"hue-rotate": [{ "hue-rotate": [
				Z,
				$,
				Q
			] }],
			invert: [{ invert: [
				"",
				Z,
				$,
				Q
			] }],
			saturate: [{ saturate: [
				Z,
				$,
				Q
			] }],
			sepia: [{ sepia: [
				"",
				Z,
				$,
				Q
			] }],
			"backdrop-filter": [{ "backdrop-filter": [
				"",
				"none",
				$,
				Q
			] }],
			"backdrop-blur": [{ "backdrop-blur": W() }],
			"backdrop-brightness": [{ "backdrop-brightness": [
				Z,
				$,
				Q
			] }],
			"backdrop-contrast": [{ "backdrop-contrast": [
				Z,
				$,
				Q
			] }],
			"backdrop-grayscale": [{ "backdrop-grayscale": [
				"",
				Z,
				$,
				Q
			] }],
			"backdrop-hue-rotate": [{ "backdrop-hue-rotate": [
				Z,
				$,
				Q
			] }],
			"backdrop-invert": [{ "backdrop-invert": [
				"",
				Z,
				$,
				Q
			] }],
			"backdrop-opacity": [{ "backdrop-opacity": [
				Z,
				$,
				Q
			] }],
			"backdrop-saturate": [{ "backdrop-saturate": [
				Z,
				$,
				Q
			] }],
			"backdrop-sepia": [{ "backdrop-sepia": [
				"",
				Z,
				$,
				Q
			] }],
			"border-collapse": [{ border: ["collapse", "separate"] }],
			"border-spacing": [{ "border-spacing": w() }],
			"border-spacing-x": [{ "border-spacing-x": w() }],
			"border-spacing-y": [{ "border-spacing-y": w() }],
			"table-layout": [{ table: ["auto", "fixed"] }],
			caption: [{ caption: ["top", "bottom"] }],
			transition: [{ transition: [
				"",
				"all",
				"colors",
				"opacity",
				"shadow",
				"transform",
				"none",
				$,
				Q
			] }],
			"transition-behavior": [{ transition: ["normal", "discrete"] }],
			duration: [{ duration: [
				Z,
				"initial",
				$,
				Q
			] }],
			ease: [{ ease: [
				"linear",
				"initial",
				_,
				$,
				Q
			] }],
			delay: [{ delay: [
				Z,
				$,
				Q
			] }],
			animate: [{ animate: [
				"none",
				v,
				$,
				Q
			] }],
			backface: [{ backface: ["hidden", "visible"] }],
			perspective: [{ perspective: [
				h,
				$,
				Q
			] }],
			"perspective-origin": [{ "perspective-origin": x() }],
			rotate: [{ rotate: ne() }],
			"rotate-x": [{ "rotate-x": ne() }],
			"rotate-y": [{ "rotate-y": ne() }],
			"rotate-z": [{ "rotate-z": ne() }],
			scale: [{ scale: re() }],
			"scale-x": [{ "scale-x": re() }],
			"scale-y": [{ "scale-y": re() }],
			"scale-z": [{ "scale-z": re() }],
			"scale-3d": ["scale-3d"],
			skew: [{ skew: ie() }],
			"skew-x": [{ "skew-x": ie() }],
			"skew-y": [{ "skew-y": ie() }],
			transform: [{ transform: [
				$,
				Q,
				"",
				"none",
				"gpu",
				"cpu"
			] }],
			"transform-origin": [{ origin: x() }],
			"transform-style": [{ transform: ["3d", "flat"] }],
			translate: [{ translate: ae() }],
			"translate-x": [{ "translate-x": ae() }],
			"translate-y": [{ "translate-y": ae() }],
			"translate-z": [{ "translate-z": ae() }],
			"translate-none": ["translate-none"],
			zoom: [{ zoom: [
				Ul,
				$,
				Q
			] }],
			accent: [{ accent: I() }],
			appearance: [{ appearance: ["none", "auto"] }],
			"caret-color": [{ caret: I() }],
			"color-scheme": [{ scheme: [
				"normal",
				"dark",
				"light",
				"light-dark",
				"only-dark",
				"only-light"
			] }],
			cursor: [{ cursor: [
				"auto",
				"default",
				"pointer",
				"wait",
				"text",
				"move",
				"help",
				"not-allowed",
				"none",
				"context-menu",
				"progress",
				"cell",
				"crosshair",
				"vertical-text",
				"alias",
				"copy",
				"no-drop",
				"grab",
				"grabbing",
				"all-scroll",
				"col-resize",
				"row-resize",
				"n-resize",
				"e-resize",
				"s-resize",
				"w-resize",
				"ne-resize",
				"nw-resize",
				"se-resize",
				"sw-resize",
				"ew-resize",
				"ns-resize",
				"nesw-resize",
				"nwse-resize",
				"zoom-in",
				"zoom-out",
				$,
				Q
			] }],
			"field-sizing": [{ "field-sizing": ["fixed", "content"] }],
			"pointer-events": [{ "pointer-events": ["auto", "none"] }],
			resize: [{ resize: [
				"none",
				"",
				"y",
				"x"
			] }],
			"scroll-behavior": [{ scroll: ["auto", "smooth"] }],
			"scrollbar-thumb-color": [{ "scrollbar-thumb": I() }],
			"scrollbar-track-color": [{ "scrollbar-track": I() }],
			"scrollbar-gutter": [{ "scrollbar-gutter": [
				"auto",
				"stable",
				"both"
			] }],
			"scrollbar-w": [{ scrollbar: [
				"auto",
				"thin",
				"none"
			] }],
			"scroll-m": [{ "scroll-m": w() }],
			"scroll-mx": [{ "scroll-mx": w() }],
			"scroll-my": [{ "scroll-my": w() }],
			"scroll-ms": [{ "scroll-ms": w() }],
			"scroll-me": [{ "scroll-me": w() }],
			"scroll-mbs": [{ "scroll-mbs": w() }],
			"scroll-mbe": [{ "scroll-mbe": w() }],
			"scroll-mt": [{ "scroll-mt": w() }],
			"scroll-mr": [{ "scroll-mr": w() }],
			"scroll-mb": [{ "scroll-mb": w() }],
			"scroll-ml": [{ "scroll-ml": w() }],
			"scroll-p": [{ "scroll-p": w() }],
			"scroll-px": [{ "scroll-px": w() }],
			"scroll-py": [{ "scroll-py": w() }],
			"scroll-ps": [{ "scroll-ps": w() }],
			"scroll-pe": [{ "scroll-pe": w() }],
			"scroll-pbs": [{ "scroll-pbs": w() }],
			"scroll-pbe": [{ "scroll-pbe": w() }],
			"scroll-pt": [{ "scroll-pt": w() }],
			"scroll-pr": [{ "scroll-pr": w() }],
			"scroll-pb": [{ "scroll-pb": w() }],
			"scroll-pl": [{ "scroll-pl": w() }],
			"snap-align": [{ snap: [
				"start",
				"end",
				"center",
				"align-none"
			] }],
			"snap-stop": [{ snap: ["normal", "always"] }],
			"snap-type": [{ snap: [
				"none",
				"x",
				"y",
				"both"
			] }],
			"snap-strictness": [{ snap: ["mandatory", "proximity"] }],
			touch: [{ touch: [
				"auto",
				"none",
				"manipulation"
			] }],
			"touch-x": [{ "touch-pan": [
				"x",
				"left",
				"right"
			] }],
			"touch-y": [{ "touch-pan": [
				"y",
				"up",
				"down"
			] }],
			"touch-pz": ["touch-pinch-zoom"],
			select: [{ select: [
				"none",
				"text",
				"all",
				"auto"
			] }],
			"will-change": [{ "will-change": [
				"auto",
				"scroll",
				"contents",
				"transform",
				$,
				Q
			] }],
			fill: [{ fill: ["none", ...I()] }],
			"stroke-w": [{ stroke: [
				Z,
				su,
				eu,
				tu
			] }],
			stroke: [{ stroke: ["none", ...I()] }],
			"forced-color-adjust": [{ "forced-color-adjust": ["auto", "none"] }]
		},
		conflictingClassGroups: {
			"container-named": ["container-type"],
			overflow: ["overflow-x", "overflow-y"],
			overscroll: ["overscroll-x", "overscroll-y"],
			inset: [
				"inset-x",
				"inset-y",
				"inset-bs",
				"inset-be",
				"start",
				"end",
				"top",
				"right",
				"bottom",
				"left"
			],
			"inset-x": [
				"start",
				"end",
				"right",
				"left"
			],
			"inset-y": [
				"inset-bs",
				"inset-be",
				"top",
				"bottom"
			],
			flex: [
				"basis",
				"grow",
				"shrink"
			],
			gap: ["gap-x", "gap-y"],
			p: [
				"px",
				"py",
				"ps",
				"pe",
				"pbs",
				"pbe",
				"pt",
				"pr",
				"pb",
				"pl"
			],
			px: [
				"ps",
				"pe",
				"pr",
				"pl"
			],
			py: [
				"pbs",
				"pbe",
				"pt",
				"pb"
			],
			m: [
				"mx",
				"my",
				"ms",
				"me",
				"mbs",
				"mbe",
				"mt",
				"mr",
				"mb",
				"ml"
			],
			mx: [
				"ms",
				"me",
				"mr",
				"ml"
			],
			my: [
				"mbs",
				"mbe",
				"mt",
				"mb"
			],
			size: ["w", "h"],
			"font-size": ["leading"],
			"fvn-normal": [
				"fvn-ordinal",
				"fvn-slashed-zero",
				"fvn-figure",
				"fvn-spacing",
				"fvn-fraction"
			],
			"fvn-ordinal": ["fvn-normal"],
			"fvn-slashed-zero": ["fvn-normal"],
			"fvn-figure": ["fvn-normal"],
			"fvn-spacing": ["fvn-normal"],
			"fvn-fraction": ["fvn-normal"],
			"line-clamp": ["display", "overflow"],
			rounded: [
				"rounded-s",
				"rounded-e",
				"rounded-t",
				"rounded-r",
				"rounded-b",
				"rounded-l",
				"rounded-ss",
				"rounded-se",
				"rounded-ee",
				"rounded-es",
				"rounded-tl",
				"rounded-tr",
				"rounded-br",
				"rounded-bl"
			],
			"rounded-s": ["rounded-ss", "rounded-es"],
			"rounded-e": ["rounded-se", "rounded-ee"],
			"rounded-t": ["rounded-tl", "rounded-tr"],
			"rounded-r": ["rounded-tr", "rounded-br"],
			"rounded-b": ["rounded-br", "rounded-bl"],
			"rounded-l": ["rounded-tl", "rounded-bl"],
			"border-spacing": ["border-spacing-x", "border-spacing-y"],
			"border-w": [
				"border-w-x",
				"border-w-y",
				"border-w-s",
				"border-w-e",
				"border-w-bs",
				"border-w-be",
				"border-w-t",
				"border-w-r",
				"border-w-b",
				"border-w-l"
			],
			"border-w-x": [
				"border-w-s",
				"border-w-e",
				"border-w-r",
				"border-w-l"
			],
			"border-w-y": [
				"border-w-bs",
				"border-w-be",
				"border-w-t",
				"border-w-b"
			],
			"border-color": [
				"border-color-x",
				"border-color-y",
				"border-color-s",
				"border-color-e",
				"border-color-bs",
				"border-color-be",
				"border-color-t",
				"border-color-r",
				"border-color-b",
				"border-color-l"
			],
			"border-color-x": [
				"border-color-s",
				"border-color-e",
				"border-color-r",
				"border-color-l"
			],
			"border-color-y": [
				"border-color-bs",
				"border-color-be",
				"border-color-t",
				"border-color-b"
			],
			translate: [
				"translate-x",
				"translate-y",
				"translate-none"
			],
			"translate-none": [
				"translate",
				"translate-x",
				"translate-y",
				"translate-z"
			],
			"scroll-m": [
				"scroll-mx",
				"scroll-my",
				"scroll-ms",
				"scroll-me",
				"scroll-mbs",
				"scroll-mbe",
				"scroll-mt",
				"scroll-mr",
				"scroll-mb",
				"scroll-ml"
			],
			"scroll-mx": [
				"scroll-ms",
				"scroll-me",
				"scroll-mr",
				"scroll-ml"
			],
			"scroll-my": [
				"scroll-mbs",
				"scroll-mbe",
				"scroll-mt",
				"scroll-mb"
			],
			"scroll-p": [
				"scroll-px",
				"scroll-py",
				"scroll-ps",
				"scroll-pe",
				"scroll-pbs",
				"scroll-pbe",
				"scroll-pt",
				"scroll-pr",
				"scroll-pb",
				"scroll-pl"
			],
			"scroll-px": [
				"scroll-ps",
				"scroll-pe",
				"scroll-pr",
				"scroll-pl"
			],
			"scroll-py": [
				"scroll-pbs",
				"scroll-pbe",
				"scroll-pt",
				"scroll-pb"
			],
			touch: [
				"touch-x",
				"touch-y",
				"touch-pz"
			],
			"touch-x": ["touch"],
			"touch-y": ["touch"],
			"touch-pz": ["touch"]
		},
		conflictingClassGroupModifiers: { "font-size": ["leading"] },
		postfixLookupClassGroups: ["container-type"],
		orderSensitiveModifiers: [
			"*",
			"**",
			"after",
			"backdrop",
			"before",
			"details-content",
			"file",
			"first-letter",
			"first-line",
			"marker",
			"placeholder",
			"selection"
		]
	};
});
// src/lib/utils.ts
function Tu(...e) {
	return wu($c(e));
}
// src/components/ui/select.tsx
var Eu = qo;
function Du({ className: e, ...t }) {
	return /* @__PURE__ */ (0, w.jsx)(ds, {
		"data-slot": "select-value",
		className: Tu("flex flex-1 text-left", e),
		...t
	});
}
function Ou({ className: e, size: t = "default", children: n, ...r }) {
	return /* @__PURE__ */ (0, w.jsxs)(ls, {
		"data-slot": "select-trigger",
		"data-size": t,
		className: Tu("flex w-fit items-center justify-between gap-1.5 rounded-lg border border-input bg-transparent py-2 pr-2 pl-2.5 text-sm whitespace-nowrap transition-colors outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 data-placeholder:text-muted-foreground data-[size=default]:h-8 data-[size=sm]:h-7 data-[size=sm]:rounded-[min(var(--radius-md),10px)] *:data-[slot=select-value]:line-clamp-1 *:data-[slot=select-value]:flex *:data-[slot=select-value]:items-center *:data-[slot=select-value]:gap-1.5 dark:bg-input/30 dark:hover:bg-input/50 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4", e),
		...r,
		children: [n, /* @__PURE__ */ (0, w.jsx)(fs, { render: /* @__PURE__ */ (0, w.jsx)(c, { className: "pointer-events-none size-4 text-muted-foreground" }) })]
	});
}
function ku({ className: e, children: t, side: n = "bottom", sideOffset: r = 4, align: i = "center", alignOffset: a = 0, alignItemWithTrigger: o = !0, portalContainer: s, positionerClassName: c, ...l }) {
	return /* @__PURE__ */ (0, w.jsx)(ps, {
		container: s,
		children: /* @__PURE__ */ (0, w.jsx)(uc, {
			side: n,
			sideOffset: r,
			align: i,
			alignOffset: a,
			alignItemWithTrigger: o,
			className: Tu("isolate z-50", c),
			children: /* @__PURE__ */ (0, w.jsxs)(Mc, {
				"data-slot": "select-content",
				"data-align-trigger": o,
				className: Tu("relative isolate z-50 max-h-(--available-height) w-(--anchor-width) min-w-36 origin-(--transform-origin) overflow-x-hidden overflow-y-auto rounded-lg bg-popover text-popover-foreground shadow-md ring-1 ring-foreground/10 duration-100 data-[align-trigger=true]:animate-none data-[side=bottom]:slide-in-from-top-2 data-[side=inline-end]:slide-in-from-left-2 data-[side=inline-start]:slide-in-from-right-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95", e),
				...l,
				children: [
					/* @__PURE__ */ (0, w.jsx)(ju, {}),
					/* @__PURE__ */ (0, w.jsx)(Bc, { children: t }),
					/* @__PURE__ */ (0, w.jsx)(Mu, {})
				]
			})
		})
	});
}
function Au({ className: e, children: t, ...n }) {
	return /* @__PURE__ */ (0, w.jsxs)(Wc, {
		"data-slot": "select-item",
		className: Tu("relative flex w-full cursor-default items-center gap-1.5 rounded-md py-1 pr-8 pl-1.5 text-sm outline-hidden select-none focus:bg-accent focus:text-accent-foreground not-data-[variant=destructive]:focus:**:text-accent-foreground data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 *:[span]:last:flex *:[span]:last:items-center *:[span]:last:gap-2", e),
		...n,
		children: [/* @__PURE__ */ (0, w.jsx)(qc, {
			className: "flex flex-1 shrink-0 gap-2 whitespace-nowrap",
			children: t
		}), /* @__PURE__ */ (0, w.jsx)(Kc, {
			render: /* @__PURE__ */ (0, w.jsx)("span", { className: "pointer-events-none absolute right-2 flex size-4 items-center justify-center" }),
			children: /* @__PURE__ */ (0, w.jsx)(o, { className: "pointer-events-none" })
		})]
	});
}
function ju({ className: e, ...t }) {
	return /* @__PURE__ */ (0, w.jsx)(Zc, {
		"data-slot": "select-scroll-up-button",
		className: Tu("top-0 z-10 flex w-full cursor-default items-center justify-center bg-popover py-1 [&_svg:not([class*='size-'])]:size-4", e),
		...t,
		children: /* @__PURE__ */ (0, w.jsx)(u, {})
	});
}
function Mu({ className: e, ...t }) {
	return /* @__PURE__ */ (0, w.jsx)(Xc, {
		"data-slot": "select-scroll-down-button",
		className: Tu("bottom-0 z-10 flex w-full cursor-default items-center justify-center bg-popover py-1 [&_svg:not([class*='size-'])]:size-4", e),
		...t,
		children: /* @__PURE__ */ (0, w.jsx)(c, {})
	});
}
export { tn as A, me as B, mo as C, In as D, Ln as E, ht as F, D as G, N as H, X as I, _ as K, _t as L, nn as M, qt as N, Fn as O, Kt as P, J as R, es as S, zn as T, k as U, z as V, O as W, wc as _, Du as a, rs as b, Vc as c, vc as d, hc as f, Cc as g, xc as h, Ou as i, rn as j, Bn as k, gc as l, yc as m, ku as n, Tu as o, bc as p, c as q, Au as r, $c as s, Eu as t, _c as u, Es as v, Xr as w, $o as x, _s as y, pe as z };
