import { n as e, t } from "./rolldown-runtime-CYdcPHCu.js";
import { H as n, n as r } from "./createLucideIcon-D8vWyTnM.js";
import { n as i } from "./client-CJwXDfWt.js";
import { t as a } from "./chevron-down-CtryQC5w.js";
import { t as o } from "./check-BvtU9HSB.js";
import { t as s } from "./chevron-up-Bxvf0TrV.js";
// node_modules/@base-ui/utils/visuallyHidden.mjs
var c = /* @__PURE__ */ e(n(), 1), l = {
	clipPath: "inset(50%)",
	overflow: "hidden",
	whiteSpace: "nowrap",
	border: 0,
	padding: 0,
	width: 1,
	height: 1,
	margin: -1
}, u = {
	...l,
	position: "fixed",
	margin: 0,
	top: 0,
	left: 0
}, d = {
	...l,
	position: "absolute"
}, f = {};
function p(e, t) {
	let n = c.useRef(f);
	return n.current === f && (n.current = e(t)), n;
}
// node_modules/@base-ui/utils/useMergedRefs.mjs
function m(e, t, n, r) {
	let i = p(g).current;
	return _(i, e, t, n, r) && y(i, [
		e,
		t,
		n,
		r
	]), i.callback;
}
function h(e) {
	let t = p(g).current;
	return v(t, e) && y(t, e), t.callback;
}
function g() {
	return {
		callback: null,
		cleanup: null,
		refs: []
	};
}
function _(e, t, n, r, i) {
	return e.refs[0] !== t || e.refs[1] !== n || e.refs[2] !== r || e.refs[3] !== i;
}
function v(e, t) {
	return e.refs.length !== t.length || e.refs.some((e, n) => e !== t[n]);
}
function y(e, t) {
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
var b = /* @__PURE__ */ e(i(), 1), x = r();
function S(e) {
	let t = c.useRef(!0);
	t.current && (t.current = !1, e());
}
// node_modules/@base-ui/utils/usePreviousValue.mjs
function C(e) {
	let [t, n] = c.useState({
		current: e,
		previous: null
	});
	return Object.is(e, t.current) || n({
		current: e,
		previous: t.current
	}), t.previous;
}
// node_modules/@base-ui/utils/isElementDisabled.mjs
function w(e) {
	return e == null || e.hasAttribute("disabled") || e.getAttribute("aria-disabled") === "true";
}
// node_modules/@base-ui/utils/useControlled.mjs
function T({ controlled: e, default: t, name: n, state: r = "value" }) {
	let { current: i } = c.useRef(e !== void 0), [a, o] = c.useState(() => t);
	return [i && e !== void 0 ? e : a, c.useCallback((e) => {
		i || o(e);
	}, [])];
}
var E = typeof document < "u" ? c.useLayoutEffect : () => {}, D = { ...c }, O = D.useInsertionEffect, k = O && O !== D.useLayoutEffect ? O : (e) => e();
function A(e) {
	let t = p(j).current;
	return t.next = e, k(t.effect), t.trampoline;
}
function j() {
	let e = {
		next: void 0,
		callback: M,
		trampoline: (...t) => e.callback?.(...t),
		effect: () => {
			e.callback = e.next;
		}
	};
	return e;
}
function M() {}
// node_modules/@base-ui/utils/useValueAsRef.mjs
function N(e) {
	let t = p(P, e).current;
	return t.next = e, E(t.effect), t;
}
function P(e) {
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
function F(e, t) {
	return function(n, ...r) {
		let i = new URL(e);
		return i.searchParams.set("code", n.toString()), r.forEach((e) => i.searchParams.append("args[]", e)), `${t} error #${n}; visit ${i} for the full message.`;
	};
}
var I = F("https://base-ui.com/production-error", "Base UI"), L = /* @__PURE__ */ t(((e) => {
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
})), R = /* @__PURE__ */ t(((e, t) => {
	t.exports = L();
})), z = /* @__PURE__ */ t(((e) => {
	var t = n(), r = R();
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
})), B = /* @__PURE__ */ t(((e, t) => {
	t.exports = z();
})), V = R(), H = B(), ee = 19;
function te(e) {
	return ee >= e;
}
// node_modules/@base-ui/utils/fastHooks.mjs
var U = [], W = void 0;
function ne() {
	return W;
}
function re(e) {
	U.push(e);
}
// node_modules/@base-ui/utils/store/useStore.mjs
var ie = te(19) ? oe : se;
function ae(e, t, n, r, i) {
	return ie(e, t, n, r, i);
}
function G(e, t, n, r, i) {
	let a = c.useCallback(() => t(e.getSnapshot(), n, r, i), [
		e,
		t,
		n,
		r,
		i
	]);
	return (0, V.useSyncExternalStore)(e.subscribe, a, a);
}
re({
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
		}), (0, V.useSyncExternalStore)(e.subscribe, e.getSnapshot, e.getSnapshot));
	}
});
function oe(e, t, n, r, i) {
	let a = ne();
	if (!a) return G(e, t, n, r, i);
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
function se(e, t, n, r, i) {
	return (0, H.useSyncExternalStoreWithSelector)(e.subscribe, e.getSnapshot, e.getSnapshot, (e) => t(e, n, r, i));
}
// node_modules/@base-ui/utils/store/Store.mjs
var ce = class {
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
		return ae(this, e, t, n, r);
	}
};
// node_modules/@base-ui/utils/empty.mjs
function K() {}
var le = Object.freeze([]), ue = Object.freeze({}), de = class extends ce {
	constructor(e, t = {}, n) {
		super(e), this.context = t, this.selectors = n;
	}
	useSyncedValue(e, t) {
		c.useDebugValue(e);
		let n = this;
		E(() => {
			n.state[e] !== t && n.set(e, t);
		}, [
			n,
			e,
			t
		]);
	}
	useSyncedValueWithCleanup(e, t) {
		let n = this;
		E(() => (n.state[e] !== t && n.set(e, t), () => {
			n.set(e, void 0);
		}), [
			n,
			e,
			t
		]);
	}
	useSyncedValues(e) {
		let t = this;
		E(() => {
			t.update(e);
		}, [t, ...Object.values(e)]);
	}
	useControlledProp(e, t) {
		c.useDebugValue(e);
		let n = this, r = t !== void 0;
		E(() => {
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
		return c.useDebugValue(e), ae(this, this.selectors[e], t, n, r);
	}
	useContextCallback(e, t) {
		c.useDebugValue(e);
		let n = A(t ?? K);
		this.context[e] = n;
	}
	useStateSetter(e) {
		let t = c.useRef(void 0);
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
function fe() {
	return typeof window < "u";
}
function pe(e) {
	return he(e) ? (e.nodeName || "").toLowerCase() : "#document";
}
function q(e) {
	var t;
	return (e == null || (t = e.ownerDocument) == null ? void 0 : t.defaultView) || window;
}
function me(e) {
	return ((he(e) ? e.ownerDocument : e.document) || window.document)?.documentElement;
}
function he(e) {
	return fe() ? e instanceof Node || e instanceof q(e).Node : !1;
}
function ge(e) {
	return fe() ? e instanceof Element || e instanceof q(e).Element : !1;
}
function J(e) {
	return fe() ? e instanceof HTMLElement || e instanceof q(e).HTMLElement : !1;
}
function _e(e) {
	return !fe() || typeof ShadowRoot > "u" ? !1 : e instanceof ShadowRoot || e instanceof q(e).ShadowRoot;
}
function ve(e) {
	let { overflow: t, overflowX: n, overflowY: r, display: i } = ke(e);
	return /auto|scroll|overlay|hidden|clip/.test(t + r + n) && i !== "inline" && i !== "contents";
}
function ye(e) {
	return /^(table|td|th)$/.test(pe(e));
}
function be(e) {
	try {
		if (e.matches(":popover-open")) return !0;
	} catch {}
	try {
		return e.matches(":modal");
	} catch {
		return !1;
	}
}
var xe = /transform|translate|scale|rotate|perspective|filter/, Se = /paint|layout|strict|content/, Ce = (e) => !!e && e !== "none", we;
function Te(e) {
	let t = ge(e) ? ke(e) : e;
	return Ce(t.transform) || Ce(t.translate) || Ce(t.scale) || Ce(t.rotate) || Ce(t.perspective) || !De() && (Ce(t.backdropFilter) || Ce(t.filter)) || xe.test(t.willChange || "") || Se.test(t.contain || "");
}
function Ee(e) {
	let t = je(e);
	for (; J(t) && !Oe(t);) {
		if (Te(t)) return t;
		if (be(t)) return null;
		t = je(t);
	}
	return null;
}
function De() {
	return we ??= typeof CSS < "u" && CSS.supports && CSS.supports("-webkit-backdrop-filter", "none"), we;
}
function Oe(e) {
	return /^(html|body|#document)$/.test(pe(e));
}
function ke(e) {
	return q(e).getComputedStyle(e);
}
function Ae(e) {
	return ge(e) ? {
		scrollLeft: e.scrollLeft,
		scrollTop: e.scrollTop
	} : {
		scrollLeft: e.scrollX,
		scrollTop: e.scrollY
	};
}
function je(e) {
	if (pe(e) === "html") return e;
	let t = e.assignedSlot || e.parentNode || _e(e) && e.host || me(e);
	return _e(t) ? t.host : t;
}
function Me(e) {
	let t = je(e);
	return Oe(t) ? (e.ownerDocument || e).body : J(t) && ve(t) ? t : Me(t);
}
function Ne(e, t, n) {
	t === void 0 && (t = []), n === void 0 && (n = !0);
	let r = Me(e), i = r === e.ownerDocument?.body, a = q(r);
	if (i) {
		let e = Pe(a);
		return t.concat(a, a.visualViewport || [], ve(r) ? r : [], e && n ? Ne(e) : []);
	}
	return t.concat(r, Ne(r, [], n));
}
function Pe(e) {
	return e.parent && Object.getPrototypeOf(e.parent) ? e.frameElement : null;
}
// node_modules/@base-ui/utils/mergeCleanups.mjs
function Fe(...e) {
	return () => {
		for (let t = 0; t < e.length; t += 1) {
			let n = e[t];
			n && n();
		}
	};
}
// node_modules/@base-ui/utils/owner.mjs
function Ie(e) {
	return e?.ownerDocument || document;
}
// node_modules/@base-ui/utils/addEventListener.mjs
function Y(e, t, n, r) {
	return e.addEventListener(t, n, r), () => {
		e.removeEventListener(t, n, r);
	};
}
// node_modules/@base-ui/utils/useForcedRerendering.mjs
function Le() {
	let [, e] = c.useState({});
	return c.useCallback(() => {
		e({});
	}, []);
}
// node_modules/@base-ui/utils/useOnMount.mjs
function Re(e) {
	c.useEffect(e, le);
}
// node_modules/@base-ui/utils/useAnimationFrame.mjs
var ze = null;
globalThis.requestAnimationFrame;
var Be = new class {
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
}(), Ve = class e {
	static create() {
		return new e();
	}
	static request(e) {
		return Be.request(e);
	}
	static cancel(e) {
		return Be.cancel(e);
	}
	currentId = ze;
	request(e) {
		this.cancel(), this.currentId = Be.request(() => {
			this.currentId = ze, e();
		});
	}
	cancel = () => {
		this.currentId !== ze && (Be.cancel(this.currentId), this.currentId = ze);
	};
	disposeEffect = () => this.cancel;
};
function He() {
	let e = p(Ve.create).current;
	return Re(e.disposeEffect), e;
}
// node_modules/@base-ui/utils/useTimeout.mjs
var Ue = 0, We = class e {
	static create() {
		return new e();
	}
	currentId = Ue;
	start(e, t) {
		this.clear(), this.currentId = setTimeout(() => {
			this.currentId = Ue, t();
		}, e);
	}
	isStarted() {
		return this.currentId !== Ue;
	}
	clear = () => {
		this.currentId !== Ue && (clearTimeout(this.currentId), this.currentId = Ue);
	};
	disposeEffect = () => this.clear;
};
function Ge() {
	let e = p(We.create).current;
	return Re(e.disposeEffect), e;
}
// node_modules/@base-ui/utils/platform/shared.mjs
function Ke() {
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
var { userAgent: qe, platform: Je, maxTouchPoints: Ye } = Ke(), Xe = qe.toLowerCase(), Ze = Je.toLowerCase(), Qe = /^i(os$|p)/.test(Ze) || Ze === "macintel" && Ye > 1, $e = "android", et = Ze === $e || Xe.includes($e), tt = !Qe && Ze.startsWith("mac");
Ze.startsWith("win"), !et && /^(linux|chrome os)/.test(Ze);
var nt = tt || Qe, rt = typeof CSS < "u" && !!CSS.supports?.("-webkit-backdrop-filter:none");
!rt && Xe.includes("firefox"), !rt && Xe.includes("chrom");
// node_modules/@base-ui/utils/platform/screen-reader.mjs
var it = nt, at = /jsdom|happydom/.test(Xe);
// node_modules/@base-ui/react/floating-ui-react/utils/event.mjs
function ot(e) {
	e.preventDefault(), e.stopPropagation();
}
function st(e) {
	return "nativeEvent" in e;
}
function ct(e) {
	return e.pointerType === "" && e.isTrusted ? !0 : et && e.pointerType ? e.type === "click" && e.buttons === 1 : e.detail === 0 && !e.pointerType;
}
function lt(e) {
	return at ? !1 : !et && e.width === 0 && e.height === 0 || e.type === "pointerdown" && e.width === 1 && e.height === 1 && e.pressure === 0 && e.detail === 0 && e.pointerType === "mouse" && (et || e.buttons === 0) || e.width < 1 && e.height < 1 && e.pressure === 0 && e.detail === 0 && e.pointerType === "touch";
}
function ut(e, t) {
	let n = ["mouse", "pen"];
	return t || n.push("", void 0), n.includes(e);
}
function dt(e) {
	let t = e.type;
	return t === "click" || t === "mousedown" || t === "keydown" || t === "keyup";
}
// node_modules/@base-ui/utils/shadowDom.mjs
function ft(e) {
	let t = e.activeElement;
	for (; t?.shadowRoot?.activeElement != null;) t = t.shadowRoot.activeElement;
	return t;
}
function X(e, t) {
	if (!e || !t) return !1;
	let n = t.getRootNode?.();
	if (e.contains(t)) return !0;
	if (n && _e(n)) {
		let n = t;
		for (; n;) {
			if (e === n) return !0;
			n = n.parentNode || n.host;
		}
	}
	return !1;
}
function pt(e, t) {
	let n = e;
	for (; n;) {
		if (ge(n) && n.matches(t)) return n;
		n = n.assignedSlot ?? n.parentNode ?? (_e(n) ? n.host : null);
	}
	return null;
}
function mt(e) {
	return "composedPath" in e ? e.composedPath()[0] ?? e.target : e.target;
}
// node_modules/@base-ui/react/floating-ui-react/utils/constants.mjs
var ht = "data-base-ui-focusable", gt = "ArrowLeft", _t = "ArrowRight", vt = "ArrowUp", yt = "ArrowDown", bt = "data-starting-style", xt = "data-ending-style", St = { [bt]: "" }, Ct = { [xt]: "" }, wt = { transitionStatus(e) {
	return e === "starting" ? St : e === "ending" ? Ct : null;
} }, Tt = "data-open", Et = "data-closed", Dt = "data-anchor-hidden", Ot = "data-popup-open", kt = "data-pressed", At = { [Ot]: "" }, jt = {
	[Ot]: "",
	[kt]: ""
}, Mt = { [Tt]: "" }, Nt = { [Et]: "" }, Pt = { [Dt]: "" }, Ft = { open(e) {
	return e ? At : null;
} }, It = { open(e) {
	return e ? jt : null;
} }, Lt = {
	open(e) {
		return e ? Mt : Nt;
	},
	anchorHidden(e) {
		return e ? Pt : null;
	}
};
({
	...Lt,
	...wt
});
// node_modules/@base-ui/react/floating-ui-react/utils/element.mjs
function Rt(e, t) {
	if (t == null) return !1;
	if ("composedPath" in e) return e.composedPath().includes(t);
	let n = e;
	return n.target != null && t.contains(n.target);
}
function zt(e) {
	return e.matches("html,body");
}
function Bt(e) {
	return J(e) && e.matches("input:not([type='hidden']):not([disabled]),[contenteditable]:not([contenteditable='false']),textarea:not([disabled])");
}
function Vt(e) {
	return e ? e.getAttribute("role") === "combobox" && Bt(e) : !1;
}
function Ht(e) {
	return e ? e.hasAttribute("data-base-ui-focusable") ? e : e.querySelector("[data-base-ui-focusable]") || e : null;
}
// node_modules/@base-ui/react/internals/createBaseUIEventDetails.mjs
function Ut(e, t, n, r) {
	let i = !1, a = !1, o = r ?? ue;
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
var Wt = "none", Gt = "trigger-press", Kt = "outside-press", qt = "item-press", Jt = "focus-out", Yt = "escape-key", Xt = "list-navigation", Zt = "cancel-open", Qt = "disabled", $t = "missing", en = "initial", tn = "imperative-action", nn = "window-resize", rn = /*#__PURE__*/ c.forwardRef(function(e, t) {
	let [n, r] = c.useState();
	E(() => {
		it && rt && r("button");
	}, []);
	let i = {
		tabIndex: 0,
		role: n
	};
	return /*#__PURE__*/ (0, x.jsx)("span", {
		...e,
		ref: t,
		style: u,
		"aria-hidden": !n || void 0,
		...i,
		"data-base-ui-focus-guard": ""
	});
}), an = Math.min, on = Math.max, sn = Math.round, cn = Math.floor, ln = (e) => ({
	x: e,
	y: e
}), un = {
	left: "right",
	right: "left",
	bottom: "top",
	top: "bottom"
};
function dn(e, t, n) {
	return on(e, an(t, n));
}
function fn(e, t) {
	return typeof e == "function" ? e(t) : e;
}
function pn(e) {
	return e.split("-")[0];
}
function mn(e) {
	return e.split("-")[1];
}
function hn(e) {
	return e === "x" ? "y" : "x";
}
function gn(e) {
	return e === "y" ? "height" : "width";
}
function _n(e) {
	let t = e[0];
	return t === "t" || t === "b" ? "y" : "x";
}
function vn(e) {
	return hn(_n(e));
}
function yn(e, t, n) {
	n === void 0 && (n = !1);
	let r = mn(e), i = vn(e), a = gn(i), o = i === "x" ? r === (n ? "end" : "start") ? "right" : "left" : r === "start" ? "bottom" : "top";
	return t.reference[a] > t.floating[a] && (o = On(o)), [o, On(o)];
}
function bn(e) {
	let t = On(e);
	return [
		xn(e),
		t,
		xn(t)
	];
}
function xn(e) {
	return e.includes("start") ? e.replace("start", "end") : e.replace("end", "start");
}
var Sn = ["left", "right"], Cn = ["right", "left"], wn = ["top", "bottom"], Tn = ["bottom", "top"];
function En(e, t, n) {
	switch (e) {
		case "top":
		case "bottom": return n ? t ? Cn : Sn : t ? Sn : Cn;
		case "left":
		case "right": return t ? wn : Tn;
		default: return [];
	}
}
function Dn(e, t, n, r) {
	let i = mn(e), a = En(pn(e), n === "start", r);
	return i && (a = a.map((e) => e + "-" + i), t && (a = a.concat(a.map(xn)))), a;
}
function On(e) {
	let t = pn(e);
	return un[t] + e.slice(t.length);
}
function kn(e) {
	return {
		top: e.top ?? 0,
		right: e.right ?? 0,
		bottom: e.bottom ?? 0,
		left: e.left ?? 0
	};
}
function An(e) {
	return typeof e == "number" ? {
		top: e,
		right: e,
		bottom: e,
		left: e
	} : kn(e);
}
function jn(e) {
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
function Mn(e, t) {
	return t < 0 || t >= e.length;
}
function Nn(e, t) {
	return In(e.current, { disabledIndices: t });
}
function Pn(e, t) {
	return In(e.current, {
		decrement: !0,
		startingIndex: e.current.length,
		disabledIndices: t
	});
}
function Fn(e, t, n) {
	let { decrement: r, loopFocus: i, allowEscape: a, disabledIndices: o, minIndex: s, maxIndex: c } = n, l = () => In(e, {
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
		index: Mn(e, u) ? -1 : u,
		wrapped: d
	};
}
function In(e, { startingIndex: t = -1, decrement: n = !1, disabledIndices: r, amount: i = 1 } = {}) {
	let a = t;
	do
		a += n ? -i : i;
	while (a >= 0 && a <= e.length - 1 && Ln(e, a, r));
	return a;
}
function Ln(e, t, n) {
	if (typeof n == "function" ? n(t) : n?.includes(t) ?? !1) return !0;
	let r = e[t];
	return r ? !zn(r) || r.matches(":disabled") ? !0 : !n && (r.hasAttribute("disabled") || r.getAttribute("aria-disabled") === "true") : !1;
}
function Rn(e) {
	return e.visibility === "hidden" || e.visibility === "collapse";
}
function zn(e, t = e ? ke(e) : null) {
	return !e || !e.isConnected || !t || Rn(t) ? !1 : typeof e.checkVisibility == "function" ? e.checkVisibility() : t.display !== "none" && t.display !== "contents";
}
// node_modules/@base-ui/react/floating-ui-react/utils/tabbable.mjs
var Bn = "a[href],button,input,select,textarea,summary,details,iframe,object,embed,[tabindex],[contenteditable]:not([contenteditable=\"false\"]),audio[controls],video[controls]";
function Vn(e) {
	let t = e.assignedSlot;
	if (t) return t;
	if (e.parentElement) return e.parentElement;
	let n = e.getRootNode();
	return _e(n) ? n.host : null;
}
function Hn(e) {
	for (let t of Array.from(e.children)) if (pe(t) === "summary") return t;
	return null;
}
function Un(e, t) {
	let n = Hn(t);
	return !!n && (e === n || X(n, e));
}
function Wn(e) {
	let t = e ? pe(e) : "";
	return e != null && e.matches(Bn) && (t !== "summary" || e.parentElement != null && pe(e.parentElement) === "details" && Hn(e.parentElement) === e) && (t !== "details" || Hn(e) == null) && (t !== "input" || e.type !== "hidden");
}
function Gn(e) {
	if (!Wn(e) || !e.isConnected || e.matches(":disabled")) return !1;
	for (let t = e; t; t = Vn(t)) {
		let n = t !== e, r = pe(t) === "slot";
		if (t.hasAttribute("inert") || n && pe(t) === "details" && !t.open && !Un(e, t) || t.hasAttribute("hidden") || !r && !Kn(t, n)) return !1;
	}
	return !0;
}
function Kn(e, t) {
	let n = ke(e);
	return t ? n.display !== "none" : zn(e, n);
}
function qn(e) {
	let t = e.tabIndex;
	if (t < 0) {
		let t = pe(e);
		if (t === "details" || t === "audio" || t === "video" || J(e) && e.isContentEditable) return 0;
	}
	return t;
}
function Jn(e) {
	if (pe(e) !== "input") return null;
	let t = e;
	return t.type === "radio" && t.name !== "" ? t : null;
}
function Yn(e, t) {
	let n = Jn(e);
	if (!n) return !0;
	let r = t.find((e) => {
		let t = Jn(e);
		return t?.name === n.name && t.form === n.form && t.checked;
	});
	return r ? r === n : t.find((e) => {
		let t = Jn(e);
		return t?.name === n.name && t.form === n.form;
	}) === n;
}
function Xn(e) {
	if (J(e) && pe(e) === "slot") {
		let t = e.assignedElements({ flatten: !0 });
		if (t.length > 0) return t;
	}
	return J(e) && e.shadowRoot ? Array.from(e.shadowRoot.children) : Array.from(e.children);
}
function Zn(e, t) {
	Xn(e).forEach((e) => {
		Wn(e) && t.push(e), Zn(e, t);
	});
}
function Qn(e, t, n) {
	Xn(e).forEach((e) => {
		J(e) && e.matches(t) && n.push(e), Qn(e, t, n);
	});
}
function $n(e) {
	return Gn(e) && qn(e) >= 0;
}
function er(e) {
	let t = [];
	return Zn(e, t), t.filter(Gn);
}
function tr(e) {
	let t = er(e);
	return t.filter((e) => qn(e) >= 0 && Yn(e, t));
}
function nr(e, t) {
	let n = tr(e), r = n.length;
	if (r === 0) return;
	let i = ft(Ie(e)), a = n.indexOf(i);
	return n[a === -1 ? t === 1 ? 0 : r - 1 : a + t];
}
function rr(e) {
	return nr(Ie(e).body, 1) || e;
}
function ir(e) {
	return nr(Ie(e).body, -1) || e;
}
function ar(e, t) {
	let n = t || e.currentTarget, r = e.relatedTarget;
	return !r || !X(n, r);
}
function or(e) {
	tr(e).forEach((e) => {
		e.dataset.tabindex = e.getAttribute("tabindex") || "", e.setAttribute("tabindex", "-1");
	});
}
function sr(e) {
	let t = [];
	Qn(e, "[data-tabindex]", t), t.forEach((e) => {
		let t = e.dataset.tabindex;
		delete e.dataset.tabindex, t ? e.setAttribute("tabindex", t) : e.removeAttribute("tabindex");
	});
}
// node_modules/@base-ui/react/floating-ui-react/utils/nodes.mjs
function cr(e, t, n = !0) {
	return e.filter((e) => e.parentId === t).flatMap((t) => [...!n || t.context?.open ? [t] : [], ...cr(e, t.id, n)]);
}
function lr(e, t) {
	let n = [], r = e.find((e) => e.id === t)?.parentId;
	for (; r;) {
		let t = e.find((e) => e.id === r);
		r = t?.parentId, t && (n = n.concat(t));
	}
	return n;
}
// node_modules/@base-ui/react/floating-ui-react/utils/createAttribute.mjs
function ur(e) {
	return `data-base-ui-${e}`;
}
// node_modules/@base-ui/react/floating-ui-react/utils/enqueueFocus.mjs
var dr = 0;
function fr(e, t = {}) {
	let { preventScroll: n = !1, sync: r = !1, shouldFocus: i } = t;
	cancelAnimationFrame(dr);
	function a() {
		(!i || i()) && e?.focus({ preventScroll: n });
	}
	if (r) return a(), K;
	let o = requestAnimationFrame(a);
	return dr = o, () => {
		dr === o && (cancelAnimationFrame(o), dr = 0);
	};
}
// node_modules/@base-ui/react/floating-ui-react/utils/markOthers.mjs
var pr = "data-base-ui-inert", mr = /* @__PURE__ */ new WeakMap(), hr = /* @__PURE__ */ new WeakSet(), gr = /* @__PURE__ */ new WeakMap(), _r = 0;
function vr(e) {
	return e ? _e(e) ? e.host : vr(e.parentNode) : null;
}
var yr = (e, t) => t.map((t) => {
	if (e.contains(t)) return t;
	let n = vr(t);
	return e.contains(n) ? n : null;
}).filter((e) => e != null), br = (e) => {
	let t = /* @__PURE__ */ new Set();
	return e.forEach((e) => {
		let n = e;
		for (; n && !t.has(n);) t.add(n), n = n.parentNode;
	}), t;
}, xr = (e, t, n) => {
	let r = [], i = (e) => {
		e && !n.has(e) && Array.from(e.children).forEach((e) => {
			pe(e) !== "script" && (t.has(e) ? i(e) : r.push(e));
		});
	};
	return i(e), r;
};
function Sr(e, t, n, { mark: r = !0 }) {
	let i = yr(t, e), a = r ? xr(t, br(i), new Set(i)) : [], o = [], s = [];
	if (n) {
		let e = yr(t, Array.from(t.querySelectorAll("[aria-live]"))), n = i.concat(e);
		xr(t, br(n), new Set(n)).forEach((e) => {
			let t = e.getAttribute("aria-hidden"), n = t !== null && t !== "false", r = (mr.get(e) || 0) + 1;
			mr.set(e, r), o.push(e), r === 1 && n && hr.add(e), n || e.setAttribute("aria-hidden", "true");
		});
	}
	return r && a.forEach((e) => {
		let t = (gr.get(e) || 0) + 1;
		gr.set(e, t), s.push(e), t === 1 && e.setAttribute(pr, "");
	}), _r += 1, () => {
		o.forEach((e) => {
			let t = (mr.get(e) || 0) - 1;
			mr.set(e, t), t || (hr.has(e) || e.removeAttribute("aria-hidden"), hr.delete(e));
		}), r && s.forEach((e) => {
			let t = (gr.get(e) || 0) - 1;
			gr.set(e, t), t || e.removeAttribute(pr);
		}), --_r, _r || (mr = /* @__PURE__ */ new WeakMap(), hr = /* @__PURE__ */ new WeakSet(), gr = /* @__PURE__ */ new WeakMap());
	};
}
function Cr(e, t = {}) {
	let { ariaHidden: n = !1, mark: r = !0 } = t, i = Ie(e[0]).body;
	return Sr(e, i, n, { mark: r });
}
// node_modules/@base-ui/utils/useId.mjs
var wr = 0;
function Tr(e, t = "mui") {
	let n = c.useRef(void 0), r = Le(), i = e ?? n.current;
	return c.useEffect(() => {
		n.current ?? (wr += 1, n.current = `${t}-${wr}`, e ?? r());
	}, [
		e,
		t,
		r
	]), i;
}
var Er = D.useId;
function Dr(e, t) {
	if (Er !== void 0) {
		let n = Er();
		return e ?? (t ? `${t}-${n}` : n);
	}
	return Tr(e, t);
}
// node_modules/@base-ui/utils/getReactElementRef.mjs
function Or(e) {
	if (!/*#__PURE__*/ c.isValidElement(e)) return null;
	let t = e, n = t.props;
	return (te(19) ? n?.ref : t.ref) ?? null;
}
// node_modules/@base-ui/utils/mergeObjects.mjs
function kr(e, t) {
	if (e && !t) return e;
	if (!e && t) return t;
	if (e || t) return {
		...e,
		...t
	};
}
// node_modules/@base-ui/react/internals/getStateAttributesProps.mjs
function Ar(e, t) {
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
function jr(e, t) {
	return typeof e == "function" ? e(t) : e;
}
// node_modules/@base-ui/react/utils/resolveStyle.mjs
function Mr(e, t) {
	return typeof e == "function" ? e(t) : e;
}
// node_modules/@base-ui/react/merge-props/mergeProps.mjs
var Nr = {};
function Pr(e, t, n, r, i) {
	if (!n && !r && !i && !e) return Ir(t);
	let a = Ir(e);
	return t && (a = Lr(a, t)), n && (a = Lr(a, n)), r && (a = Lr(a, r)), i && (a = Lr(a, i)), a;
}
function Fr(e) {
	if (e.length === 0) return Nr;
	if (e.length === 1) return Ir(e[0]);
	let t = Ir(e[0]);
	for (let n = 1; n < e.length; n += 1) t = Lr(t, e[n]);
	return t;
}
function Ir(e) {
	return Vr(e) ? { ...e(Nr) } : Rr(e);
}
function Lr(e, t) {
	return Vr(t) ? t(e) : zr(e, t);
}
function Rr(e) {
	let t = { ...e };
	for (let e in t) {
		let n = t[e];
		Br(e, n) && (t[e] = Ur(n));
	}
	return t;
}
function zr(e, t) {
	if (!t) return e;
	for (let n in t) {
		let r = t[n];
		switch (n) {
			case "style":
				e[n] = kr(e.style, r);
				break;
			case "className":
				e[n] = Gr(e.className, r);
				break;
			default: e[n] = Br(n, r) ? Hr(e[n], r) : r;
		}
	}
	return e;
}
function Br(e, t) {
	let n = e.charCodeAt(0), r = e.charCodeAt(1), i = e.charCodeAt(2);
	return n === 111 && r === 110 && i >= 65 && i <= 90 && (typeof t == "function" || t === void 0);
}
function Vr(e) {
	return typeof e == "function";
}
function Hr(e, t) {
	return t ? e ? (...n) => {
		let r = n[0];
		if (Kr(r)) {
			let i = r;
			Wr(i);
			let a = t(...n);
			return i.baseUIHandlerPrevented || e?.(...n), a;
		}
		let i = t(...n);
		return e?.(...n), i;
	} : Ur(t) : e;
}
function Ur(e) {
	return e && ((...t) => {
		let n = t[0];
		return Kr(n) && Wr(n), e(...t);
	});
}
function Wr(e) {
	return e.preventBaseUIHandler = () => {
		e.baseUIHandlerPrevented = !0;
	}, e;
}
function Gr(e, t) {
	return t ? e ? t + " " + e : t : e;
}
function Kr(e) {
	return typeof e == "object" && !!e && "nativeEvent" in e;
}
// node_modules/@base-ui/react/internals/useRenderElement.mjs
function qr(e, t, n = {}) {
	let r = t.render;
	n.enabled !== !1 && (r = Zr(r));
	let i = Jr(t, n, r);
	if (n.enabled === !1) return null;
	let a = n.state ?? ue;
	return Qr(e, r, i, a);
}
function Jr(e, t, n) {
	let { className: r, style: i } = e, { state: a = ue, ref: o, props: s, stateAttributesMapping: c, enabled: l = !0 } = t, u = l ? jr(r, a) : void 0, d = l ? Mr(i, a) : void 0, f = l ? Ar(a, c) : ue, p = l && s ? Yr(s) : void 0, g = l ? kr(f, p) ?? {} : ue;
	return typeof document < "u" && (l ? g.ref = Array.isArray(o) ? h([
		g.ref,
		Or(n),
		...o
	]) : m(g.ref, Or(n), o) : m(null, null)), l ? (u !== void 0 && (g.className = Gr(g.className, u)), d !== void 0 && (g.style = kr(g.style, d)), g) : ue;
}
function Yr(e) {
	return Array.isArray(e) ? Fr(e) : Pr(void 0, e);
}
var Xr = Symbol.for("react.lazy");
function Zr(e) {
	if (e?.$$typeof !== Xr) return e;
	let t = c.Children.toArray(e)[0];
	return /*#__PURE__*/ c.isValidElement(t) ? t : e;
}
function Qr(e, t, n, r) {
	if (t) {
		if (typeof t == "function") return t(n, r);
		let e = Pr(n, t.props);
		return e.ref = n.ref, /*#__PURE__*/ c.cloneElement(t, e);
	}
	return $r(e, n);
}
function $r(e, t) {
	return e === "button" ? /*#__PURE__*/ (0, c.createElement)("button", {
		type: "button",
		...t,
		key: t.key
	}) : e === "img" ? /*#__PURE__*/ (0, c.createElement)("img", {
		alt: "",
		...t,
		key: t.key
	}) : /*#__PURE__*/ c.createElement(e, t);
}
// node_modules/@base-ui/react/internals/constants.mjs
var ei = { style: { transition: "none" } }, ti = { fallbackAxisSide: "none" }, ni = {
	clipPath: "inset(50%)",
	position: "fixed",
	top: 0,
	left: 0
}, ri = /*#__PURE__*/ c.createContext(null), ii = () => c.useContext(ri), ai = ur("portal");
function oi(e = {}) {
	let { ref: t, container: n, componentProps: r = ue, elementProps: i } = e, a = Dr(), o = ii()?.portalNode, [s, l] = c.useState(null), [u, d] = c.useState(null), f = A((e) => {
		e !== null && d(e);
	}), p = c.useRef(null);
	E(() => {
		if (n === null) {
			p.current && (p.current = null, d(null), l(null));
			return;
		}
		let e = (n && (he(n) ? n : n.current)) ?? o ?? document.body;
		e == null ? p.current && (p.current = null, d(null), l(null)) : p.current !== e && (p.current = e, d(null), l(e));
	}, [n, o]);
	let m = qr("div", r, {
		ref: [t, f],
		props: [{
			id: a,
			[ai]: ""
		}, i]
	}), h = s && m ? /*#__PURE__*/ b.createPortal(m, s) : null;
	return {
		node: u,
		nodeId: /*#__PURE__*/ c.isValidElement(m) ? m.props.id : void 0,
		subtree: h
	};
}
var si = /*#__PURE__*/ c.forwardRef(function(e, t) {
	let { render: n, className: r, style: i, children: a, container: o, portalOwnerRole: s, ...l } = e, { node: u, nodeId: d, subtree: f } = oi({
		container: o,
		ref: t,
		componentProps: e,
		elementProps: l
	}), p = c.useRef(null), m = c.useRef(null), h = c.useRef(null), g = c.useRef(null), [_, v] = c.useState(null), y = c.useRef(!1), S = _?.modal, C = _?.open, w = !!_ && !_.modal && _.open && !!u;
	c.useEffect(() => {
		if (!u || S) return;
		function e(e) {
			u && e.relatedTarget && ar(e) && (e.type === "focusin" ? y.current &&= (sr(u), !1) : (or(u), y.current = !0));
		}
		return Fe(Y(u, "focusin", e, !0), Y(u, "focusout", e, !0));
	}, [u, S]), E(() => {
		u && C === !0 && y.current && (sr(u), y.current = !1);
	}, [C, u]);
	let T = c.useMemo(() => ({
		beforeOutsideRef: p,
		afterOutsideRef: m,
		beforeInsideRef: h,
		afterInsideRef: g,
		portalNode: u,
		setFocusManagerState: v
	}), [u]);
	return /*#__PURE__*/ (0, x.jsxs)(c.Fragment, { children: [f, /*#__PURE__*/ (0, x.jsxs)(ri.Provider, {
		value: T,
		children: [
			w && u && /*#__PURE__*/ (0, x.jsx)(rn, {
				"data-type": "outside",
				ref: p,
				onFocus: (e) => {
					ar(e, u) ? h.current?.focus() : ir(_ ? _.domReference : null)?.focus();
				}
			}),
			w && u && /*#__PURE__*/ (0, x.jsx)("span", {
				role: s,
				"aria-owns": d,
				style: ni
			}),
			u && /*#__PURE__*/ b.createPortal(a, u),
			w && u && /*#__PURE__*/ (0, x.jsx)(rn, {
				"data-type": "outside",
				ref: m,
				onFocus: (e) => {
					ar(e, u) ? g.current?.focus() : (rr(_ ? _.domReference : null)?.focus(), _?.closeOnFocusOut && _?.onOpenChange(!1, Ut("focus-out", e.nativeEvent)));
				}
			})
		]
	})] });
});
// node_modules/@base-ui/react/floating-ui-react/utils/createEventEmitter.mjs
function ci() {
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
var li = /*#__PURE__*/ c.createContext(null), ui = /*#__PURE__*/ c.createContext(null), di = () => c.useContext(li)?.id || null, fi = (e) => {
	let t = c.useContext(ui);
	return e ?? t;
};
// node_modules/@base-ui/react/utils/resolveRef.mjs
function pi(e) {
	return e == null ? e : "current" in e ? e.current : e;
}
// node_modules/@base-ui/react/floating-ui-react/components/FloatingFocusManager.mjs
function mi(e, t) {
	let n = q(mt(e));
	return e instanceof n.KeyboardEvent ? "keyboard" : e instanceof n.FocusEvent ? t || "keyboard" : "pointerType" in e ? e.pointerType || (ct(e) ? "keyboard" : t || "mouse") : "touches" in e ? "touch" : e instanceof n.MouseEvent ? t || (e.detail === 0 ? "keyboard" : "mouse") : "";
}
var hi = 20, gi = [];
function _i() {
	gi = gi.filter((e) => e.deref()?.isConnected);
}
function vi(e) {
	_i(), e && pe(e) !== "body" && (gi.push(new WeakRef(e)), gi.length > hi && (gi = gi.slice(-20)));
}
function yi() {
	return _i(), gi[gi.length - 1]?.deref();
}
function bi(e) {
	return e ? $n(e) ? e : tr(e)[0] || e : null;
}
function xi(e) {
	if (e.hasAttribute("tabindex") && !e.hasAttribute("data-tabindex") || !e.getAttribute("role")?.includes("dialog")) return;
	let t = er(e).filter((e) => {
		let t = e.getAttribute("data-tabindex") || "";
		return $n(e) || e.hasAttribute("data-tabindex") && !t.startsWith("-");
	}), n = e.getAttribute("tabindex");
	t.length === 0 ? n !== "0" && (e.setAttribute("tabindex", "0"), e.setAttribute("data-tabindex", "0")) : (n !== "-1" || e.hasAttribute("data-tabindex") && e.getAttribute("data-tabindex") !== "-1") && (e.setAttribute("tabindex", "-1"), e.setAttribute("data-tabindex", "-1"));
}
function Si(e) {
	let { context: t, children: n, disabled: r = !1, initialFocus: i = !0, returnFocus: a = !0, explicitReturnFocus: o, restoreFocus: s = !1, modal: l = !0, closeOnFocusOut: u = !0, openInteractionType: d = "", nextFocusableElement: f, previousFocusableElement: p, beforeContentFocusGuardRef: h, externalTree: g, getInsideElements: _ } = e, v = t.useState("open"), y = t.useState("domReferenceElement"), b = t.useState("floatingElement"), { events: S, dataRef: C } = t.context, w = A(() => C.current.floatingContext?.nodeId), T = i === !1, D = Vt(y) && T, O = N(i), k = N(a), j = N(o), M = N(d), P = N(v), F = fi(g), I = ii(), L = c.useRef(!1), R = c.useRef(!1), z = c.useRef(!1), B = c.useRef(null), V = c.useRef(""), H = c.useRef(""), ee = c.useRef(null), te = c.useRef(null), U = m(ee, h, I?.beforeInsideRef), W = m(te, I?.afterInsideRef), ne = Ge(), re = Ge(), ie = He(), ae = I != null, G = Ht(b), oe = A((e = G) => e ? tr(e) : []), se = A(() => _?.().filter((e) => e != null) ?? []);
	c.useEffect(() => {
		if (r || !l) return;
		function e(e) {
			e.key === "Tab" && X(G, ft(Ie(G))) && oe().length === 0 && !D && ot(e);
		}
		return Y(Ie(G), "keydown", e);
	}, [
		r,
		G,
		l,
		D,
		oe
	]), c.useEffect(() => {
		if (r || !v) return;
		let e = Ie(G);
		function t() {
			z.current = !1;
		}
		function n(e) {
			let t = mt(e), n = se(), r = X(b, t) || X(y, t) || X(I?.portalNode, t) || n.some((e) => e === t || X(e, t));
			z.current = !r, H.current = e.pointerType || "keyboard", pt(t, "[data-base-ui-click-trigger]") && (R.current = !0, re.start(0, () => {
				R.current = !1;
			}));
		}
		function i() {
			H.current = "keyboard";
		}
		return Fe(Y(e, "pointerdown", n, !0), Y(e, "pointerup", t, !0), Y(e, "pointercancel", t, !0), Y(e, "keydown", i, !0), t);
	}, [
		r,
		b,
		y,
		G,
		v,
		I,
		re,
		se
	]), c.useEffect(() => {
		if (r || !u) return;
		let e = Ie(G);
		function n() {
			R.current = !0, re.start(0, () => {
				R.current = !1;
			});
		}
		function i(e) {
			let t = mt(e);
			$n(t) && (B.current = t);
		}
		function a(n) {
			let r = n.relatedTarget, i = n.currentTarget, a = mt(n);
			l && r == null && a != null && X(b, a) && vi(a), queueMicrotask(() => {
				let o = w(), c = t.context.triggerElements, u = se(), d = r?.hasAttribute(ur("focus-guard")) && [
					ee.current,
					te.current,
					I?.beforeInsideRef.current,
					I?.afterInsideRef.current,
					I?.beforeOutsideRef.current,
					I?.afterOutsideRef.current,
					pi(p),
					pi(f)
				].includes(r), m = !(X(y, r) || X(b, r) || X(r, b) || X(I?.portalNode, r) || u.some((e) => e === r || X(e, r)) || c.hasMatchingElement((e) => X(e, r)) || d || F && (cr(F.nodesRef.current, o).find((e) => X(e.context?.elements.floating, r) || X(e.context?.elements.domReference, r)) || lr(F.nodesRef.current, o).find((e) => [e.context?.elements.floating, Ht(e.context?.elements.floating)].includes(r) || e.context?.elements.domReference === r)));
				if (i === y && G && xi(G), s && i !== y && !zn(a) && ft(e) === e.body) {
					if (J(G) && (G.focus(), s === "popup")) {
						ie.request(() => {
							G.focus();
						});
						return;
					}
					let e = oe(), t = B.current, n = (t && e.includes(t) ? t : null) || e[e.length - 1] || G;
					J(n) && n.focus();
				}
				C.current.insideReactTree ? C.current.insideReactTree = !1 : (D || !l) && r && m && !R.current && (D || r !== yi()) && (L.current = !0, t.setOpen(!1, Ut(Jt, n)));
			});
		}
		function o() {
			z.current || (C.current.insideReactTree = !0, ne.start(0, () => {
				C.current.insideReactTree = !1;
			}));
		}
		let c = J(y) ? y : null;
		if (b || c) return Fe(c && Y(c, "focusout", a), c && Y(c, "pointerdown", n), b && Y(b, "focusin", i), b && Y(b, "focusout", a), b && I && Y(b, "focusout", o, !0));
	}, [
		r,
		y,
		b,
		G,
		l,
		F,
		I,
		t,
		u,
		s,
		oe,
		D,
		w,
		C,
		ne,
		re,
		ie,
		f,
		p,
		se
	]), c.useEffect(() => {
		if (r || !b || !v) return;
		let e = Array.from(I?.portalNode?.querySelectorAll(`[${ur("portal")}]`) || []), t = (F ? lr(F.nodesRef.current, w()) : []).find((e) => Vt(e.context?.elements.domReference || null))?.context?.elements.domReference, n = Cr([
			b,
			...e,
			ee.current,
			te.current,
			I?.beforeOutsideRef.current,
			I?.afterOutsideRef.current,
			...se(),
			t,
			pi(p),
			pi(f),
			D ? y : null
		].filter((e) => e != null), {
			ariaHidden: l || D,
			mark: !1
		}), i = Cr([b, ...e].filter((e) => e != null));
		return () => {
			i(), n();
		};
	}, [
		v,
		r,
		y,
		b,
		l,
		I,
		D,
		F,
		w,
		f,
		p,
		se
	]), E(() => {
		if (!v || r || !J(G)) return;
		V.current = "", H.current = "";
		let e = Ie(G), t = ft(e);
		queueMicrotask(() => {
			let n = O.current, r = typeof n == "function" ? n(M.current || "") : n;
			if (r === void 0 || r === !1 || X(G, t)) return;
			let i = null, a = () => (i ??= oe(G), i[0] || G), o;
			o = r === !0 || r === null ? a() : pi(r), o ||= a();
			let s = X(G, ft(e)), c = C.current.openEvent, l = c?.type === "mousedown" && ct(c);
			fr(o, {
				sync: l,
				preventScroll: o === G,
				shouldFocus() {
					if (!P.current) return !1;
					if (s) return !0;
					let t = ft(e);
					return !(t !== o && X(G, t));
				}
			});
		});
	}, [
		r,
		v,
		G,
		oe,
		O,
		M,
		P,
		C
	]);
	let ce = c.useRef(null);
	E(() => {
		if (r || !G) {
			ce.current = null;
			return;
		}
		ce.current &&= (ce.current.cancelled = !0, null);
		let e = Ie(G), t = ft(e), n = M.current == null;
		vi(t);
		function i(e) {
			if (e.open || (V.current = mi(e.nativeEvent, H.current)), (e.reason === "focus-out" && e.triggerElement?.hasAttribute(ur("focus-guard")) || e.reason === "trigger-hover" && e.nativeEvent.type === "mouseleave") && (L.current = !0), e.reason === "outside-press") {
				if (e.nested) L.current = !1;
				else if (ct(e.nativeEvent) || lt(e.nativeEvent)) L.current = !1;
				else {
					let e = !1;
					Ie(G).createElement("div").focus({ get preventScroll() {
						return e = !0, !1;
					} }), e ? L.current = !1 : L.current = !0;
				}
			}
		}
		S.on("openchange", i);
		function a(e) {
			let r = k.current, i = typeof r == "function" ? r(e) : r;
			if (i === void 0 || i === !1) return null;
			i === null && (i = !0);
			let a = y?.isConnected ? y : null, o = t?.isConnected && pe(t) !== "body" ? t : null, s = n ? o || a : a || o;
			return s ||= yi() || null, typeof i == "boolean" ? s : pi(i) || s || null;
		}
		return () => {
			S.off("openchange", i);
			let t = ft(e), n = se(), r = X(b, t) || n.some((e) => e === t || X(e, t)) || F && cr(F.nodesRef.current, w(), !1).some((e) => X(e.context?.elements.floating, t)), o = k.current, s = V.current, c = a(s), l = { cancelled: !1 };
			ce.current = l, queueMicrotask(() => {
				ce.current === l && (ce.current = null);
				let n = bi(c), i = j.current ?? typeof o != "boolean";
				if (!l.cancelled && o && !L.current && J(n) && (i || n === t || t === e.body || r)) {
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
		k,
		j,
		M,
		S,
		F,
		y,
		w,
		se
	]), E(() => {
		if (!rt || v || !b) return;
		let e = ft(Ie(b));
		J(e) && Bt(e) && X(b, e) && e.blur();
	}, [v, b]), E(() => {
		if (!r && I) return I.setFocusManagerState({
			modal: l,
			closeOnFocusOut: u,
			open: v,
			onOpenChange: t.setOpen,
			domReference: y
		}), () => {
			I.setFocusManagerState(null);
		};
	}, [
		r,
		I,
		l,
		v,
		t,
		u,
		y
	]), E(() => {
		if (!r && G) return xi(G), () => {
			queueMicrotask(_i);
		};
	}, [r, G]);
	let K = !r && (!l || !D) && (ae || l);
	return /*#__PURE__*/ (0, x.jsxs)(c.Fragment, { children: [
		K && /*#__PURE__*/ (0, x.jsx)(rn, {
			"data-type": "inside",
			ref: U,
			onFocus: (e) => {
				if (l) {
					let e = oe();
					fr(e[e.length - 1]);
				} else I?.portalNode && (L.current = !1, ar(e, I.portalNode) ? rr(y)?.focus() : pi(p ?? I.beforeOutsideRef)?.focus());
			}
		}),
		n,
		K && /*#__PURE__*/ (0, x.jsx)(rn, {
			"data-type": "inside",
			ref: W,
			onFocus: (e) => {
				l ? fr(oe()[0]) : I?.portalNode && (u && (L.current = !0), ar(e, I.portalNode) ? ir(y)?.focus() : pi(f ?? I.afterOutsideRef)?.focus());
			}
		})
	] });
}
// node_modules/@base-ui/react/floating-ui-react/hooks/useClick.mjs
function Ci(e, t = {}) {
	let { enabled: n = !0, event: r = "click", toggle: i = !0, ignoreMouse: a = !1, stickIfOpen: o = !0, touchOpenDelay: s = 0, reason: l = Gt } = t, u = e.context.dataRef, d = c.useRef(void 0), f = He(), p = Ge(), m = c.useMemo(() => {
		function t(t, n, r, i) {
			let a = Ut(l, n, r);
			t && i === "touch" && s > 0 ? p.start(s, () => {
				e.setOpen(!0, a);
			}) : e.setOpen(t, a);
		}
		function n(t, n, r) {
			let a = u.current.openEvent, s = e.select("domReferenceElement") !== n;
			return t && s || !t || !i ? !0 : a && (typeof o == "function" ? o() : o) ? !r(a.type) : !1;
		}
		return {
			onPointerDown(e) {
				d.current = ut(e.pointerType, !0) && lt(e.nativeEvent) ? "virtual" : e.pointerType;
			},
			onMouseDown(i) {
				let o = d.current, s = i.nativeEvent, c = e.select("open");
				if (i.button !== 0 || r === "click" || ut(o, !0) && a) return;
				let l = n(c, i.currentTarget, (e) => e === "click" || e === "mousedown"), u = mt(s), p = Bt(u);
				if (p || o === "virtual") {
					t(l, s, p ? u : i.currentTarget, o);
					return;
				}
				let m = i.currentTarget;
				f.request(() => {
					t(l, s, m, o);
				});
			},
			onClick(i) {
				if (r === "mousedown-only") return;
				let o = d.current;
				r === "mousedown" && o ? d.current = void 0 : ut(o, !0) && a || t(n(e.select("open"), i.currentTarget, (e) => e === "click" || e === "mousedown" || e === "keydown" || e === "keyup"), i.nativeEvent, i.currentTarget, o);
			},
			onKeyDown() {
				d.current = void 0;
			}
		};
	}, [
		u,
		r,
		a,
		l,
		e,
		o,
		i,
		f,
		p,
		s
	]);
	return c.useMemo(() => n ? { reference: m } : ue, [n, m]);
}
// node_modules/@base-ui/react/floating-ui-react/hooks/useDismiss.mjs
function wi() {
	return !1;
}
function Ti(e) {
	return {
		escapeKey: typeof e == "boolean" ? e : e?.escapeKey ?? !1,
		outsidePress: typeof e == "boolean" ? e : e?.outsidePress ?? !0
	};
}
function Ei(e, t = {}) {
	let { enabled: n = !0, escapeKey: r = !0, outsidePress: i = !0, outsidePressEvent: a = "sloppy", referencePress: o = wi, bubbles: s, externalTree: l } = t, u = e.useState("open"), d = e.useState("floatingElement"), { dataRef: f, events: p } = e.context, m = fi(l), h = A(typeof i == "function" ? i : () => !1), g = typeof i == "function" ? h : i, _ = g !== !1, v = A(() => a), { escapeKey: y, outsidePress: b } = Ti(s), x = c.useRef(!1), S = c.useRef(!1), C = c.useRef(!1), w = c.useRef(!1), T = c.useRef(!1), E = c.useRef(""), D = c.useRef(null), O = Ge(), k = Ge(), j = Ge(), M = A(() => {
		k.clear(), f.current.insideReactTree = !1;
	}), N = A((e) => {
		let t = f.current.floatingContext?.nodeId;
		return (m ? cr(m.nodesRef.current, t) : []).some((t) => t.context?.open && !t.context.dataRef.current[e]);
	}), P = A((t) => Rt(t, e.select("floatingElement")) || Rt(t, e.select("domReferenceElement"))), F = A((t) => {
		o() && e.setOpen(!1, Ut(Gt, t.nativeEvent));
	}), I = A((t) => {
		if (!u || !n || !r || t.key !== "Escape") return;
		let i = st(t) ? t.nativeEvent : t;
		if (T.current || i.isComposing || !y && N("__escapeKeyBubbles")) return;
		let a = Ut(Yt, i);
		e.setOpen(!1, a), a.isCanceled || t.preventDefault(), !y && !a.isPropagationAllowed && t.stopPropagation();
	}), L = A(() => {
		f.current.insideReactTree = !0, k.start(0, M);
	}), R = A((t) => {
		if (!u || !n || t.button !== 0) return;
		let r = mt(t.nativeEvent);
		X(e.select("floatingElement"), r) && (x.current || (x.current = !0, S.current = !1));
	}), z = A((e) => {
		u && n && (e.defaultPrevented || e.nativeEvent.defaultPrevented) && x.current && (S.current = !0);
	});
	c.useEffect(() => {
		function e(e) {
			e.open || (w.current = !1);
		}
		return p.on("openchange", e), () => {
			p.off("openchange", e);
		};
	}, [p]), c.useEffect(() => M, [M]), c.useEffect(() => {
		if (!u || !n) return u || (w.current = !1, T.current = !1, E.current = "", D.current = null), M;
		f.current.__escapeKeyBubbles = y, f.current.__outsidePressBubbles = b;
		let t = new We(), i = Ie(d);
		function a() {
			j.clear(), T.current = !0;
		}
		function o() {
			T.current = !0, j.start(rt ? 5 : 0, () => {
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
		function l() {
			let e = E.current, t = e === "pen" || !e ? "mouse" : e, n = v(), r = typeof n == "function" ? n() : n;
			return typeof r == "string" ? r : r[t];
		}
		function p(e) {
			let t = l();
			return t === "intentional" && e.type !== "click" || t === "sloppy" && e.type === "click";
		}
		function h(e) {
			let t = f.current.floatingContext?.nodeId, n = m && cr(m.nodesRef.current, t).some((t) => Rt(e, t.context?.elements.floating));
			return P(e) || n;
		}
		function k(n) {
			if (p(n)) {
				n.type !== "click" && !P(n) && (t.clear(), C.current = !1), M();
				return;
			}
			if (f.current.insideReactTree) {
				M();
				return;
			}
			let r = mt(n), i = `[${ur("inert")}]`, a = ge(r) ? r.getRootNode() : null, o = Array.from((_e(a) ? a : Ie(e.select("floatingElement"))).querySelectorAll(i)), s = e.context.triggerElements;
			if (r && (s.hasElement(r) || s.hasMatchingElement((e) => X(e, r)))) return;
			let c = ge(r) ? r : null;
			for (; c && !Oe(c);) {
				let e = je(c);
				if (Oe(e) || !ge(e)) break;
				c = e;
			}
			if (!(o.length && ge(r) && !zt(r) && !X(r, e.select("floatingElement")) && o.every((e) => !X(c, e)))) {
				if (J(r) && !("touches" in n)) {
					let e = Oe(r), t = ke(r), i = /auto|scroll/, a = e || i.test(t.overflowX), o = e || i.test(t.overflowY), s = a && r.clientWidth > 0 && r.scrollWidth > r.clientWidth, c = o && r.clientHeight > 0 && r.scrollHeight > r.clientHeight, l = t.direction === "rtl", u = c && (l ? n.offsetX <= r.offsetWidth - r.clientWidth : n.offsetX > r.clientWidth), d = s && n.offsetY > r.clientHeight;
					if (u || d) return;
				}
				if (!h(n)) {
					if (l() === "intentional") {
						if (n.detail !== 0 && !ct(n) && !w.current) return;
						if (C.current) {
							t.clear(), C.current = !1;
							return;
						}
					}
					typeof g == "function" && !g(n) || N("__outsidePressBubbles") || (e.setOpen(!1, Ut(Kt, n)), M());
				}
			}
		}
		function A(t) {
			l() === "sloppy" && t.pointerType !== "touch" && e.select("open") && n && !P(t) && k(t);
		}
		function F(t) {
			if (l() !== "sloppy" || !e.select("open") || !n || P(t)) return;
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
			let n = mt(e);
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
				e.type === "pointerdown" ? A(e) : k(e);
			});
		}
		function B(e) {
			if (e.type === "pointercancel" && (w.current = !1), !x.current) return;
			let n = S.current;
			c(), l() === "intentional" && (e.type === "pointercancel" ? n && s() : h(e) || (n ? s() : (typeof g != "function" || g(e)) && (t.clear(), C.current = !0, M())));
		}
		function V(e) {
			if (l() !== "sloppy" || !D.current || P(e)) return;
			let t = e.touches[0];
			if (!t) return;
			let n = Math.abs(t.clientX - D.current.startX), r = Math.abs(t.clientY - D.current.startY), i = Math.sqrt(n * n + r * r);
			i > 5 && (D.current.dismissOnTouchEnd = !0), i > 10 && (k(e), O.clear(), D.current = null);
		}
		function H(e) {
			L(e, V);
		}
		function ee(e) {
			l() === "sloppy" && D.current && !P(e) && (D.current.dismissOnTouchEnd && k(e), O.clear(), D.current = null);
		}
		function te(e) {
			L(e, ee);
		}
		let U = Fe(r && Fe(Y(i, "keydown", I), Y(i, "compositionstart", a), Y(i, "compositionend", o)), _ && Fe(Y(i, "click", z, !0), Y(i, "pointerdown", z, !0), Y(i, "pointerup", B, !0), Y(i, "pointercancel", B, !0), Y(i, "mousedown", z, !0), Y(i, "mouseup", B, !0), Y(i, "touchstart", R, {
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
		d,
		r,
		_,
		g,
		u,
		n,
		y,
		b,
		I,
		M,
		v,
		N,
		P,
		m,
		e,
		O,
		j
	]);
	let B = c.useMemo(() => ({
		onKeyDown: I,
		onPointerDown: F,
		onClick: F
	}), [I, F]), V = c.useMemo(() => ({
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
	return c.useMemo(() => n ? {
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
function Di(e, t = !1, n = !1, r = !1) {
	let [i, a] = c.useState(e && t ? "idle" : void 0), [o, s] = c.useState(e && !r);
	return e && !o && (s(!0), a("starting")), !e && o && i !== "ending" && !n && a("ending"), !e && !o && i === "ending" && a(void 0), E(() => {
		if (!e && o && i !== "ending" && n) {
			let e = Ve.request(() => {
				a("ending");
			});
			return () => {
				Ve.cancel(e);
			};
		}
	}, [
		e,
		o,
		i,
		n
	]), E(() => {
		if (!e || t || i === void 0) return;
		let n = Ve.request(() => {
			a(void 0);
		});
		return () => {
			Ve.cancel(n);
		};
	}, [
		t,
		e,
		i
	]), E(() => {
		if (!e || !t) return;
		e && o && i !== "idle" && a("starting");
		let n = Ve.request(() => {
			a("idle");
		});
		return () => {
			Ve.cancel(n);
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
function Oi(e, t) {
	return e.getAnimations(t).filter((e) => {
		let t = e.effect?.getTiming();
		return t?.duration !== Infinity && t?.iterations !== Infinity;
	});
}
// node_modules/@base-ui/react/internals/useAnimationsFinished.mjs
var ki = null;
function Ai(e) {
	if (!ki) {
		let e = [];
		ki = e, queueMicrotask(() => {
			ki = null, b.flushSync(() => {
				for (let t of e) t();
			});
		});
	}
	ki.push(e);
}
function ji(e, t = !1, n = !1) {
	let r = He();
	return A((i, a = null) => {
		r.cancel();
		let o = pi(e);
		if (o == null) return;
		let s = o, c = () => {
			n ? Ai(() => {
				a?.aborted || i();
			}) : b.flushSync(i);
		};
		if (typeof s.getAnimations != "function" || globalThis.BASE_UI_ANIMATIONS_DISABLED) {
			i();
			return;
		}
		function l() {
			Promise.all(Oi(s).map((e) => e.finished.then(K))).then(() => {
				a?.aborted || c();
			}, () => {
				a?.aborted || (Oi(s).some((e) => e.pending || e.playState !== "finished") ? l() : c());
			});
		}
		if (t) {
			let e = bt;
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
function Mi(e) {
	let { enabled: t = !0, open: n, ref: r, batch: i = !1, onComplete: a } = e, o = A(a), s = ji(r, n, i);
	c.useEffect(() => {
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
function Ni(e) {
	let { open: t, ref: n, preventUnmountOnClose: r, setPreventUnmountOnClose: i, onUnmount: a, animateInitialOpen: o } = e, s = A(i), { mounted: l, setMounted: u, transitionStatus: d } = Di(t, !1, !1, o), f = !t && r;
	E(() => {
		t && s(!1);
	}, [t, s]);
	let p = c.useRef(l), m = c.useRef(!1), h = Le(), g = () => {
		p.current = !1, u(!1), a();
	};
	E(() => {
		p.current = l, m.current && (m.current = !1, !t && l && g());
	});
	let _ = A(() => {
		p.current && (t ? (m.current = !0, h()) : g());
	});
	return Mi({
		enabled: l && !t && !f,
		open: t,
		ref: n,
		onComplete() {
			t || _();
		}
	}), {
		mounted: l,
		transitionStatus: d,
		preventUnmountingOnClose: f,
		forceUnmount: _
	};
}
// node_modules/@base-ui/react/utils/popups/popupStoreUtils.mjs
var Pi = {
	tabIndex: -1,
	[ht]: ""
};
function Fi(e) {
	let t = !1;
	return e.preventUnmountOnClose = () => {
		t = !0;
	}, () => t;
}
// node_modules/@base-ui/react/utils/popups/popupTriggerMap.mjs
var Ii = class {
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
}, Li = {
	open: (e) => e.open,
	transitionStatus: (e) => e.transitionStatus,
	domReferenceElement: (e) => e.domReferenceElement,
	referenceElement: (e) => e.positionReference ?? e.referenceElement,
	floatingElement: (e) => e.floatingElement,
	floatingId: (e) => e.floatingId
}, Ri = class extends de {
	constructor(e) {
		let { syncOnly: t, nested: n, onOpenChange: r, triggerElements: i, ...a } = e;
		super({
			...a,
			positionReference: a.referenceElement,
			domReferenceElement: a.referenceElement
		}, {
			onOpenChange: r,
			dataRef: { current: {} },
			events: ci(),
			nested: n,
			triggerElements: i
		}, Li), this.syncOnly = t;
	}
	syncOpenEvent = (e, t) => {
		(!e || !this.state.open || t != null && dt(t)) && (this.context.dataRef.current.openEvent = e ? t : void 0);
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
function zi(e) {
	let { open: t = !1, onOpenChange: n, elements: r = {} } = e, i = Dr(), a = di() != null, o = p(() => new Ri({
		open: t,
		transitionStatus: void 0,
		onOpenChange: n,
		referenceElement: r.reference ?? null,
		floatingElement: r.floating ?? null,
		triggerElements: new Ii(),
		floatingId: i,
		syncOnly: !1,
		nested: a
	})).current;
	return E(() => {
		let e = {
			open: t,
			floatingId: i
		};
		r.reference !== void 0 && (e.referenceElement = r.reference, e.domReferenceElement = ge(r.reference) ? r.reference : null), r.floating !== void 0 && (e.floatingElement = r.floating), o.update(e);
	}, [
		t,
		i,
		r.reference,
		r.floating,
		o
	]), o.context.onOpenChange = n, o.context.nested = a, o;
}
// node_modules/@base-ui/react/floating-ui-react/hooks/useListNavigation.mjs
function Bi(e) {
	return rt && e.movementX === 0 && e.movementY === 0;
}
function Vi(e, t, n) {
	switch (e) {
		case "vertical": return t;
		case "horizontal": return n;
		default: return t || n;
	}
}
function Hi(e, t) {
	return Vi(t, e === "ArrowUp" || e === "ArrowDown", e === "ArrowLeft" || e === "ArrowRight");
}
function Ui(e, t, n) {
	return Vi(t, e === "ArrowDown", n ? e === "ArrowLeft" : e === "ArrowRight") || e === "Enter" || e === " " || e === "";
}
function Wi(e, t, n) {
	return Vi(t, n ? e === gt : e === _t, e === yt);
}
function Gi(e, t, n, r) {
	return t === "both" || t === "horizontal" && r ? e === "Escape" : Vi(t, n ? e === _t : e === gt, e === vt);
}
function Ki(e, t) {
	let { listRef: n, activeIndex: r, onNavigate: i = () => {}, enabled: a = !0, selectedIndex: o = null, allowEscape: s = !1, loopFocus: l = !1, nested: u = !1, rtl: d = !1, virtual: f = !1, focusItemOnOpen: p = "auto", focusItemOnHover: m = !0, openOnArrowKeyDown: h = !0, disabledIndices: g = void 0, orientation: _ = "vertical", triggerOrientation: v = _, parentOrientation: y, id: b, resetOnPointerLeave: x = !0, externalTree: S, nestedReturnFocusRef: C, grid: w } = t, T = w != null, D = e.useState("open"), O = e.useState("floatingElement"), k = e.useState("domReferenceElement"), j = e.context.dataRef, M = Ht(O), P = Vt(k), F = N(M), I = di(), L = fi(S), R = c.useRef(p), z = c.useRef(o ?? -1), B = c.useRef(null), V = c.useRef(!0), H = A((e) => {
		i(z.current === -1 ? null : z.current, e);
	}), ee = c.useRef(!!O), te = c.useRef(D), U = c.useRef(!1), W = c.useRef(!1), ne = c.useRef(null), re = N(g), ie = N(D), ae = N(o), G = N(x), oe = He(), se = He(), ce = A(() => {
		oe.cancel();
		function e(e) {
			f || (ne.current = fr(e, {
				sync: U.current,
				preventScroll: !0
			}));
		}
		let t = n.current[z.current], r = W.current;
		t && e(t), (U.current ? (e) => e() : (e) => oe.request(e))(() => {
			let i = n.current[z.current] || t;
			i && (t || e(i), pe && (r || !V.current) && i.scrollIntoView?.({
				block: "nearest",
				inline: "nearest"
			}));
		});
	});
	E(() => {
		j.current.orientation = _;
	}, [j, _]), E(() => {
		D || (B.current = null), D && p === "auto" || (R.current = p);
	}, [D, p]), E(() => {
		a && (D && O ? (z.current = o ?? -1, R.current && o != null && (W.current = !0, H())) : ee.current && (z.current = -1, H()));
	}, [
		a,
		D,
		O,
		o,
		H
	]), E(() => {
		if (a) {
			if (!D) U.current = !1;
			else if (O) {
				if (r == null) {
					if (U.current = !1, ae.current != null) return;
					if (ee.current && (z.current = -1, ce()), (!te.current || !ee.current) && R.current && (B.current != null || R.current === !0 && B.current == null)) {
						let e = 0, t = () => {
							n.current[0] == null ? (e < 2 && (e ? (e) => se.request(e) : queueMicrotask)(t), e += 1) : (z.current = B.current == null || Ui(B.current, v, d) || u ? Nn(n) : Pn(n), B.current = null, H());
						};
						t();
					}
				} else Mn(n.current, r) || (z.current = r, ce(), W.current = !1);
			}
		}
	}, [
		a,
		D,
		O,
		r,
		ae,
		u,
		n,
		v,
		d,
		H,
		ce,
		se
	]), E(() => {
		if (!a || O || !L || f || !ee.current) return;
		let e = L.nodesRef.current, t = e.find((e) => e.id === I)?.context?.elements.floating, n = ft(Ie(k ?? t ?? null)), r = e.some((e) => e.context && X(e.context.elements.floating, n));
		t && !r && V.current && t.focus({ preventScroll: !0 });
	}, [
		a,
		O,
		k,
		L,
		I,
		f
	]), E(() => {
		te.current = D, ee.current = !!O;
	});
	let K = r != null, le = A((e) => {
		if (!ie.current) return;
		let t = n.current.indexOf(e.currentTarget);
		t !== -1 && (z.current !== t || r !== t) && (z.current = t, H(e));
	}), ue = A(() => y ?? L?.nodesRef.current.find((e) => e.id === I)?.context?.dataRef?.current.orientation), de = A(() => Nn(n, re.current)), fe = A((t) => {
		if (V.current = !1, U.current = !0, t.which === 229 || !ie.current && t.currentTarget === F.current) return;
		if (u && Gi(t.key, _, d, T)) {
			Hi(t.key, ue()) || ot(t), e.setOpen(!1, Ut(Xt, t.nativeEvent));
			let n = C?.current ?? k;
			J(n) && n.focus();
			return;
		}
		r != null && r !== z.current && !Mn(n.current, r) && (z.current = r);
		let i = z.current, a = Nn(n, g), o = Pn(n, g);
		if (P || (t.key === "Home" && (ot(t), z.current = a, H(t)), t.key === "End" && (ot(t), z.current = o, H(t))), w != null) {
			let e = w(t, z.current, n, _, l, d, g, a, o);
			if (e != null && e !== z.current && (z.current = e, H(t)), _ === "both") return;
		}
		if (Hi(t.key, _)) {
			ot(t);
			let e = ft(t.currentTarget.ownerDocument);
			if (D && !f && X(t.currentTarget, e) && !n.current.some((t) => t != null && X(t, e))) {
				z.current = Ui(t.key, _, d) ? a : o, H(t), r === z.current && ce();
				return;
			}
			let { index: c, wrapped: u } = Fn(n.current, i, {
				decrement: !Ui(t.key, _, d),
				loopFocus: l,
				allowEscape: s,
				disabledIndices: g,
				minIndex: a,
				maxIndex: o
			});
			u && (U.current = !1), z.current = c, H(t);
		}
	}), pe = c.useMemo(() => ({
		onFocus(e) {
			U.current = !0, le(e);
		},
		onClick({ currentTarget: e }) {
			f || e.focus({ preventScroll: !0 });
		},
		onMouseMove(e) {
			Bi(e) || (U.current = !0, W.current = !1, m && le(e));
		},
		onPointerLeave(e) {
			if (!ie.current || !V.current || e.pointerType === "touch") return;
			U.current = !0;
			let t = e.relatedTarget;
			if (m && !n.current.includes(t) && G.current && (ne.current?.(), ne.current = null, z.current = -1, H(e), !f)) {
				let e = F.current, t = ft(Ie(e));
				e && X(e, t) && e.focus({ preventScroll: !0 });
			}
		}
	}), [
		le,
		ie,
		F,
		m,
		n,
		H,
		G,
		f
	]), q = c.useMemo(() => f && D && K && { "aria-activedescendant": `${b}-${r}` }, [
		f,
		D,
		K,
		b,
		r
	]), me = c.useMemo(() => ({
		...P ? {} : q,
		onKeyDown(t) {
			if (t.key === "Tab" && t.shiftKey && D && !f) {
				let n = mt(t.nativeEvent);
				if (n && !X(F.current, n)) return;
				ot(t);
				let r = Ut(Jt, t.nativeEvent);
				e.setOpen(!1, r);
				let i = C?.current ?? k;
				!r.isCanceled && J(i) && i.focus();
			} else fe(t);
		},
		onPointerMove(e) {
			Bi(e) || (V.current = !0);
		}
	}), [
		q,
		fe,
		F,
		P,
		e,
		D,
		f,
		k,
		C
	]), he = c.useMemo(() => {
		function t(t) {
			e.setOpen(!0, Ut(Xt, t.nativeEvent, t.currentTarget));
		}
		function n(e) {
			p === "auto" && ct(e.nativeEvent) && (R.current = !f);
		}
		function r(e) {
			R.current = p, p === "auto" && lt(e.nativeEvent) && (R.current = !0);
		}
		return {
			onKeyDown(n) {
				let r = e.select("open");
				V.current = !1;
				let i = n.key.startsWith("Arrow"), a = Wi(n.key, ue(), d), o = Hi(n.key, r ? _ : v), s = (u ? a : o) || n.key === "Enter" || n.key.trim() === "";
				if (f && r && (!u || Bt(n.currentTarget))) return fe(n);
				if (r || h || !i) {
					if (s) {
						let e = Hi(n.key, ue());
						B.current = u && e ? null : n.key;
					}
					u ? a && (ot(n), r ? (z.current = de(), H(n), f && F.current?.focus()) : t(n)) : o && (ae.current != null && (z.current = ae.current), ot(n), !r && h ? t(n) : fe(n), r && H(n));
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
		fe,
		p,
		de,
		u,
		H,
		e,
		h,
		_,
		v,
		ue,
		d,
		ae,
		f,
		F
	]), ge = c.useMemo(() => ({
		...q,
		...he
	}), [q, he]);
	return c.useMemo(() => a ? {
		reference: ge,
		floating: me,
		item: pe,
		trigger: he
	} : {}, [
		a,
		ge,
		me,
		he,
		pe
	]);
}
// node_modules/@base-ui/react/floating-ui-react/hooks/useTypeahead.mjs
function qi(e, t) {
	let { listRef: n, elementsRef: r, activeIndex: i, onMatch: a, disabledIndices: o, onTyping: s, enabled: l = !0, resetMs: u = 750, selectedIndex: d = null } = t, f = A(s), p = e.useState("open"), m = Ge(), h = c.useRef(""), g = c.useRef(d ?? i ?? -1), _ = c.useRef(null), v = A((e) => {
		function t(e) {
			return r?.current[e];
		}
		function s(e) {
			let n = t(e);
			return n && !zn(n) || n?.matches(":disabled") ? !1 : o == null || !Ln(le, e, o);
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
		let l = n.current;
		if (h.current.length > 0 && e.key === " " && (ot(e), f?.(!0)), h.current.length > 0 && h.current[0] !== " " && c(l, h.current) === -1 && e.key !== " " && f?.(!1), l == null || e.key.length !== 1 || e.ctrlKey || e.metaKey || e.altKey) return;
		p && e.key !== " " && (ot(e), f?.(!0));
		let v = h.current === "";
		v && (g.current = d ?? i ?? -1), l.every((e, t) => e && s(t) ? e[0]?.toLowerCase() !== e[1]?.toLowerCase() : !0) && h.current === e.key && (h.current = "", g.current = _.current), h.current += e.key, m.start(u, () => {
			h.current = "", g.current = _.current, f?.(!1);
		});
		let y = ((v ? d ?? i ?? -1 : g.current) ?? 0) + 1, b = c(l, h.current, y);
		b === -1 ? e.key !== " " && (h.current = "", f?.(!1)) : (a?.(b, e), _.current = b);
	}), y = A((t) => {
		let n = t.relatedTarget, r = e.select("domReferenceElement"), i = e.select("floatingElement");
		X(r, n) || X(i, n) || (m.clear(), h.current = "", g.current = _.current, f?.(!1));
	});
	E(() => {
		(p || d === null) && (m.clear(), _.current = null, h.current !== "" && (h.current = "", f?.(!1)));
	}, [
		p,
		d,
		m,
		f
	]);
	let b = c.useMemo(() => ({
		onKeyDown: v,
		onBlur: y
	}), [v, y]);
	return c.useMemo(() => l ? {
		reference: b,
		floating: b
	} : {}, [l, b]);
}
// node_modules/@floating-ui/core/dist/floating-ui.core.mjs
function Ji(e, t, n) {
	let { reference: r, floating: i } = e, a = _n(t), o = vn(t), s = gn(o), c = pn(t), l = a === "y", u = r.x + r.width / 2 - i.width / 2, d = r.y + r.height / 2 - i.height / 2, f = r[s] / 2 - i[s] / 2, p;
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
	let m = mn(t);
	return m && (p[o] += f * (m === "end" ? 1 : -1) * (n && l ? -1 : 1)), p;
}
async function Yi(e, t) {
	t === void 0 && (t = {});
	let { x: n, y: r, platform: i, rects: a, elements: o, strategy: s } = e, { boundary: c = "clippingAncestors", rootBoundary: l = "viewport", elementContext: u = "floating", altBoundary: d = !1, padding: f = 0 } = fn(t, e), p = An(f), m = o[d ? u === "floating" ? "reference" : "floating" : u], h = jn(await i.getClippingRect({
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
	}, y = jn(i.convertOffsetParentRelativeRectToViewportRelativeRect ? await i.convertOffsetParentRelativeRectToViewportRelativeRect({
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
var Xi = 50, Zi = async (e, t, n) => {
	let { placement: r = "bottom", strategy: i = "absolute", middleware: a = [], platform: o } = n, s = o.detectOverflow ? o : {
		...o,
		detectOverflow: Yi
	}, c = await (o.isRTL == null ? void 0 : o.isRTL(t)), l = await o.getElementRects({
		reference: e,
		floating: t,
		strategy: i
	}), { x: u, y: d } = Ji(l, r, c), f = r, p = 0, m = {};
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
		}, x && p < Xi && (p++, typeof x == "object" && (x.placement && (f = x.placement), x.rects && (l = x.rects === !0 ? await o.getElementRects({
			reference: e,
			floating: t,
			strategy: i
		}) : x.rects), {x: u, y: d} = Ji(l, f, c)), n = -1);
	}
	return {
		x: u,
		y: d,
		placement: f,
		strategy: i,
		middlewareData: m
	};
}, Qi = function(e) {
	return e === void 0 && (e = {}), {
		name: "flip",
		options: e,
		async fn(t) {
			var n;
			let { placement: r, middlewareData: i, rects: a, initialPlacement: o, platform: s, elements: c } = t, { mainAxis: l = !0, crossAxis: u = !0, fallbackPlacements: d, fallbackStrategy: f = "bestFit", fallbackAxisSideDirection: p = "none", flipAlignment: m = !0, ...h } = fn(e, t);
			if ((n = i.arrow) != null && n.alignmentOffset) return {};
			let g = pn(r), _ = _n(o), v = pn(o) === o, y = await (s.isRTL == null ? void 0 : s.isRTL(c.floating)), b = d || (v || !m ? [On(o)] : bn(o)), x = p !== "none";
			!d && x && b.push(...Dn(o, m, p, y));
			let S = [o, ...b], C = await s.detectOverflow(t, h), w = [], T = i.flip?.overflows || [];
			if (l && w.push(C[g]), u) {
				let e = yn(r, a, y);
				w.push(C[e[0]], C[e[1]]);
			}
			if (T = [...T, {
				placement: r,
				overflows: w
			}], !w.every((e) => e <= 0)) {
				let e = (i.flip?.index || 0) + 1, t = S[e];
				if (t && (u !== "alignment" || _ === _n(t) || T.every((e) => _n(e.placement) !== _ || e.overflows[0] > 0))) return {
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
								let t = _n(e.placement);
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
}, $i = /*#__PURE__*/ new Set(["left", "top"]);
async function ea(e, t) {
	let { placement: n, platform: r, elements: i } = e, a = await (r.isRTL == null ? void 0 : r.isRTL(i.floating)), o = pn(n), s = mn(n), c = _n(n) === "y", l = $i.has(o) ? -1 : 1, u = a && c ? -1 : 1, d = fn(t, e), { mainAxis: f, crossAxis: p, alignmentAxis: m } = typeof d == "number" ? {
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
var ta = function(e) {
	return e === void 0 && (e = 0), {
		name: "offset",
		options: e,
		async fn(t) {
			var n;
			let { x: r, y: i, placement: a, middlewareData: o } = t, s = await ea(t, e);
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
}, na = function(e) {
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
			} }, ...l } = fn(e, t), u = {
				x: n,
				y: r
			}, d = await a.detectOverflow(t, l), f = _n(i), p = hn(f), m = u[p], h = u[f], g = (e, t) => dn(t + d[e === "y" ? "top" : "left"], t, t - d[e === "y" ? "bottom" : "right"]);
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
}, ra = function(e) {
	return e === void 0 && (e = {}), {
		options: e,
		fn(t) {
			let { x: n, y: r, placement: i, rects: a, middlewareData: o } = t, { offset: s = 0, mainAxis: c = !0, crossAxis: l = !0 } = fn(e, t), u = {
				x: n,
				y: r
			}, d = _n(i), f = hn(d), p = u[f], m = u[d], h = fn(s, t), g = typeof h == "number" ? {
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
				let e = f === "y" ? "width" : "height", t = $i.has(pn(i)), n = a.reference[d] - a.floating[e] + (t && o.offset?.[d] || 0) + (t ? 0 : g.crossAxis), r = a.reference[d] + a.reference[e] + (t ? 0 : o.offset?.[d] || 0) - (t ? g.crossAxis : 0);
				m < n ? m = n : m > r && (m = r);
			}
			return {
				[f]: p,
				[d]: m
			};
		}
	};
}, ia = function(e) {
	return e === void 0 && (e = {}), {
		name: "size",
		options: e,
		async fn(t) {
			let { placement: n, rects: r, platform: i, elements: a } = t, { apply: o = () => {}, ...s } = fn(e, t), c = await i.detectOverflow(t, s), l = pn(n), u = mn(n), d = _n(n) === "y", { width: f, height: p } = r.floating, m, h;
			l === "top" || l === "bottom" ? (m = l, h = u === (await (i.isRTL == null ? void 0 : i.isRTL(a.floating)) ? "start" : "end") ? "left" : "right") : (h = l, m = u === "end" ? "top" : "bottom");
			let g = p - c.top - c.bottom, _ = f - c.left - c.right, v = an(p - c[m], g), y = an(f - c[h], _), b = t.middlewareData.shift, x = !b, S = v, C = y;
			b != null && b.enabled.x && (C = _), b != null && b.enabled.y && (S = g), x && !u && (d ? C = f - 2 * on(c.left, c.right) : S = p - 2 * on(c.top, c.bottom)), await o({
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
function aa(e) {
	let t = ke(e), n = parseFloat(t.width) || 0, r = parseFloat(t.height) || 0, i = J(e), a = i ? e.offsetWidth : n, o = i ? e.offsetHeight : r, s = sn(n) !== a || sn(r) !== o;
	return s && (n = a, r = o), {
		width: n,
		height: r,
		$: s
	};
}
function oa(e) {
	return ge(e) ? e : e.contextElement;
}
function sa(e) {
	let t = oa(e);
	if (!J(t)) return ln(1);
	let n = t.getBoundingClientRect(), { width: r, height: i, $: a } = aa(t), o = (a ? sn(n.width) : n.width) / r, s = (a ? sn(n.height) : n.height) / i;
	return o && Number.isFinite(o) || (o = 1), s && Number.isFinite(s) || (s = 1), {
		x: o,
		y: s
	};
}
var ca = /*#__PURE__*/ ln(0);
function la(e) {
	let t = q(e);
	return !De() || !t.visualViewport ? ca : {
		x: t.visualViewport.offsetLeft,
		y: t.visualViewport.offsetTop
	};
}
function ua(e, t, n) {
	return t === void 0 && (t = !1), !!n && t && n === q(e);
}
function da(e, t, n, r) {
	t === void 0 && (t = !1), n === void 0 && (n = !1);
	let i = e.getBoundingClientRect(), a = oa(e), o = ln(1);
	t && (r ? ge(r) && (o = sa(r)) : o = sa(e));
	let s = ua(a, n, r) ? la(a) : ln(0), c = (i.left + s.x) / o.x, l = (i.top + s.y) / o.y, u = i.width / o.x, d = i.height / o.y;
	if (a && r) {
		let e = q(a), t = ge(r) ? q(r) : r, n = e, i = Pe(n);
		for (; i && t !== n;) {
			let e = sa(i), t = i.getBoundingClientRect(), r = ke(i), a = t.left + (i.clientLeft + parseFloat(r.paddingLeft)) * e.x, o = t.top + (i.clientTop + parseFloat(r.paddingTop)) * e.y;
			c *= e.x, l *= e.y, u *= e.x, d *= e.y, c += a, l += o, n = q(i), i = Pe(n);
		}
	}
	return jn({
		width: u,
		height: d,
		x: c,
		y: l
	});
}
function fa(e, t) {
	let n = Ae(e).scrollLeft;
	return t ? t.left + n : da(me(e)).left + n;
}
function pa(e, t) {
	let n = e.getBoundingClientRect();
	return {
		x: n.left + t.scrollLeft - fa(e, n),
		y: n.top + t.scrollTop
	};
}
function ma(e) {
	let { elements: t, rect: n, offsetParent: r, strategy: i } = e, a = i === "fixed", o = me(r), s = t ? be(t.floating) : !1;
	if (r === o || s && a) return n;
	let c = {
		scrollLeft: 0,
		scrollTop: 0
	}, l = ln(1), u = ln(0), d = J(r);
	if ((d || !a) && ((pe(r) !== "body" || ve(o)) && (c = Ae(r)), d)) {
		let e = da(r);
		l = sa(r), u.x = e.x + r.clientLeft, u.y = e.y + r.clientTop;
	}
	let f = o && !d && !a ? pa(o, c) : ln(0);
	return {
		width: n.width * l.x,
		height: n.height * l.y,
		x: n.x * l.x - c.scrollLeft * l.x + u.x + f.x,
		y: n.y * l.y - c.scrollTop * l.y + u.y + f.y
	};
}
function ha(e) {
	return e.getClientRects ? Array.from(e.getClientRects()) : [];
}
function ga(e) {
	let t = Ae(e), n = e.ownerDocument.body, r = on(e.scrollWidth, e.clientWidth, n.scrollWidth, n.clientWidth), i = on(e.scrollHeight, e.clientHeight, n.scrollHeight, n.clientHeight), a = -t.scrollLeft + fa(e), o = -t.scrollTop;
	return ke(n).direction === "rtl" && (a += on(e.clientWidth, n.clientWidth) - r), {
		width: r,
		height: i,
		x: a,
		y: o
	};
}
var _a = 25;
function va(e, t, n) {
	n === void 0 && (n = "viewport");
	let r = n === "layoutViewport", i = q(e), a = me(e), o = i.visualViewport, s = a.clientWidth, c = a.clientHeight, l = 0, u = 0;
	if (o) {
		let e = !De() || t === "fixed";
		r ? e || (l = -o.offsetLeft, u = -o.offsetTop) : (s = o.width, c = o.height, e && (l = o.offsetLeft, u = o.offsetTop));
	}
	if (fa(a) <= 0) {
		let e = a.ownerDocument, t = e.body, n = getComputedStyle(t), r = e.compatMode === "CSS1Compat" && parseFloat(n.marginLeft) + parseFloat(n.marginRight) || 0, i = Math.abs(a.clientWidth - t.clientWidth - r), o = getComputedStyle(a).scrollbarGutter === "stable both-edges" ? i / 2 : i;
		o <= _a && (s -= o);
	}
	return {
		width: s,
		height: c,
		x: l,
		y: u
	};
}
function ya(e, t) {
	let n = da(e, !0, t === "fixed"), r = n.top + e.clientTop, i = n.left + e.clientLeft, a = sa(e);
	return {
		width: e.clientWidth * a.x,
		height: e.clientHeight * a.y,
		x: i * a.x,
		y: r * a.y
	};
}
function ba(e, t, n) {
	let r;
	if (t === "viewport" || t === "layoutViewport") r = va(e, n, t);
	else if (t === "document") r = ga(me(e));
	else if (ge(t)) r = ya(t, n);
	else {
		let n = la(e);
		r = {
			x: t.x - n.x,
			y: t.y - n.y,
			width: t.width,
			height: t.height
		};
	}
	return jn(r);
}
function xa(e, t) {
	let n = t.get(e);
	if (n) return n;
	let r = Ne(e, [], !1).filter((e) => ge(e) && pe(e) !== "body"), i = null, a = ke(e).position === "fixed", o = a ? je(e) : e;
	for (; ge(o) && !Oe(o);) {
		let e = ke(o), t = Te(o), n = i ? i.position : a ? "fixed" : "";
		!t && (n === "fixed" || n === "absolute" && e.position === "static") ? r = r.filter((e) => e !== o) : i = e, o = je(o);
	}
	return t.set(e, r), r;
}
function Sa(e) {
	let { element: t, boundary: n, rootBoundary: r, strategy: i } = e, a = [...n === "clippingAncestors" ? be(t) ? [] : xa(t, this._c) : [].concat(n), r], o = ba(t, a[0], i), s = o.top, c = o.right, l = o.bottom, u = o.left;
	for (let e = 1; e < a.length; e++) {
		let n = ba(t, a[e], i);
		s = on(n.top, s), c = an(n.right, c), l = an(n.bottom, l), u = on(n.left, u);
	}
	return {
		width: c - u,
		height: l - s,
		x: u,
		y: s
	};
}
function Ca(e) {
	let { width: t, height: n } = aa(e);
	return {
		width: t,
		height: n
	};
}
function wa(e, t, n) {
	let r = J(t), i = me(t), a = n === "fixed", o = da(e, !0, a, t), s = {
		scrollLeft: 0,
		scrollTop: 0
	}, c = ln(0);
	if ((r || !a) && ((pe(t) !== "body" || ve(i)) && (s = Ae(t)), r)) {
		let e = da(t, !0, a, t);
		c.x = e.x + t.clientLeft, c.y = e.y + t.clientTop;
	}
	!r && i && (c.x = fa(i));
	let l = i && !r && !a ? pa(i, s) : ln(0);
	return {
		x: o.left + s.scrollLeft - c.x - l.x,
		y: o.top + s.scrollTop - c.y - l.y,
		width: o.width,
		height: o.height
	};
}
function Ta(e) {
	return ke(e).position === "static";
}
function Ea(e, t) {
	if (!J(e) || ke(e).position === "fixed") return null;
	if (t) return t(e);
	let n = e.offsetParent;
	return me(e) === n && (n = n.ownerDocument.body), n;
}
function Da(e, t) {
	let n = q(e);
	if (be(e)) return n;
	if (!J(e)) {
		let t = je(e);
		for (; t && !Oe(t);) {
			if (ge(t) && !Ta(t)) return t;
			t = je(t);
		}
		return n;
	}
	let r = Ea(e, t);
	for (; r && ye(r) && Ta(r);) r = Ea(r, t);
	return r && Oe(r) && Ta(r) && !Te(r) ? n : r || Ee(e) || n;
}
var Oa = async function(e) {
	let t = this.getOffsetParent || Da, n = this.getDimensions, r = await n(e.floating);
	return {
		reference: wa(e.reference, await t(e.floating), e.strategy),
		floating: {
			x: 0,
			y: 0,
			width: r.width,
			height: r.height
		}
	};
};
function ka(e) {
	return ke(e).direction === "rtl";
}
var Aa = {
	convertOffsetParentRelativeRectToViewportRelativeRect: ma,
	getDocumentElement: me,
	getClippingRect: Sa,
	getOffsetParent: Da,
	getElementRects: Oa,
	getClientRects: ha,
	getDimensions: Ca,
	getScale: sa,
	isElement: ge,
	isRTL: ka
};
function ja(e, t) {
	return e.x === t.x && e.y === t.y && e.width === t.width && e.height === t.height;
}
function Ma(e, t, n) {
	let r = null, i, a = me(e);
	function o() {
		var e;
		clearTimeout(i), (e = r) == null || e.disconnect(), r = null;
	}
	function s(n, c) {
		n === void 0 && (n = !1), c === void 0 && (c = 1), o();
		let l = e.getBoundingClientRect(), { left: u, top: d, width: f, height: p } = l;
		if (n || t(), !f || !p) return;
		let m = cn(d), h = cn(a.clientWidth - (u + f)), g = cn(a.clientHeight - (d + p)), _ = cn(u), v = {
			rootMargin: -m + "px " + -h + "px " + -g + "px " + -_ + "px",
			threshold: on(0, an(1, c)) || 1
		}, y = !0;
		function b(t) {
			let n = t[0].intersectionRatio;
			if (!ja(l, e.getBoundingClientRect())) return s();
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
	let c = q(e), l = () => s(n);
	return c.addEventListener("resize", l), s(!0), () => {
		c.removeEventListener("resize", l), o();
	};
}
function Na(e, t, n, r) {
	r === void 0 && (r = {});
	let { ancestorScroll: i = !0, ancestorResize: a = !0, elementResize: o = typeof ResizeObserver == "function", layoutShift: s = typeof IntersectionObserver == "function", animationFrame: c = !1 } = r, l = oa(e), u = i || a ? [...l ? Ne(l) : [], ...t ? Ne(t) : []] : [];
	u.forEach((e) => {
		i && e.addEventListener("scroll", n), a && e.addEventListener("resize", n);
	});
	let d = l && s ? Ma(l, n, a) : null, f = -1, p = null;
	o && (p = new ResizeObserver((e) => {
		let [r] = e;
		r && r.target === l && p && t && (p.unobserve(t), cancelAnimationFrame(f), f = requestAnimationFrame(() => {
			var e;
			(e = p) == null || e.observe(t);
		})), n();
	}), l && !c && p.observe(l), t && p.observe(t));
	let m, h = c ? da(e) : null;
	c && g();
	function g() {
		let t = da(e);
		h && !ja(h, t) && n(), h = t, m = requestAnimationFrame(g);
	}
	return n(), () => {
		var e;
		u.forEach((e) => {
			i && e.removeEventListener("scroll", n), a && e.removeEventListener("resize", n);
		}), d?.(), (e = p) == null || e.disconnect(), p = null, c && cancelAnimationFrame(m);
	};
}
var Pa = ta, Fa = na, Ia = Qi, La = ia, Ra = ra, za = (e, t, n) => {
	let r = /* @__PURE__ */ new Map(), i = n ?? {}, a = {
		...Aa,
		...i.platform,
		_c: r
	};
	return Zi(e, t, {
		...i,
		platform: a
	});
}, Ba = typeof document < "u" ? c.useLayoutEffect : function() {};
function Va(e, t) {
	if (e === t) return !0;
	if (typeof e != typeof t) return !1;
	if (typeof e == "function" && e.toString() === t.toString()) return !0;
	let n, r, i;
	if (e && t && typeof e == "object") {
		if (Array.isArray(e)) {
			if (n = e.length, n !== t.length) return !1;
			for (r = n; r-- !== 0;) if (!Va(e[r], t[r])) return !1;
			return !0;
		}
		if (i = Object.keys(e), n = i.length, n !== Object.keys(t).length) return !1;
		for (r = n; r-- !== 0;) if (!{}.hasOwnProperty.call(t, i[r])) return !1;
		for (r = n; r-- !== 0;) {
			let n = i[r];
			if (!(n === "_owner" && e.$$typeof) && !Va(e[n], t[n])) return !1;
		}
		return !0;
	}
	return e !== e && t !== t;
}
function Ha(e) {
	return typeof window > "u" ? 1 : (e.ownerDocument.defaultView || window).devicePixelRatio || 1;
}
function Ua(e, t) {
	let n = Ha(e);
	return Math.round(t * n) / n;
}
function Wa(e) {
	let t = c.useRef(e);
	return Ba(() => {
		t.current = e;
	}), t;
}
function Ga(e) {
	e === void 0 && (e = {});
	let { placement: t = "bottom", strategy: n = "absolute", middleware: r = [], platform: i, elements: { reference: a, floating: o } = {}, transform: s = !0, whileElementsMounted: l, open: u } = e, [d, f] = c.useState({
		x: 0,
		y: 0,
		strategy: n,
		placement: t,
		middlewareData: {},
		isPositioned: !1
	}), [p, m] = c.useState(r);
	Va(p, r) || m(r);
	let [h, g] = c.useState(null), [_, v] = c.useState(null), y = c.useCallback((e) => {
		e !== w.current && (w.current = e, g(e));
	}, []), x = c.useCallback((e) => {
		e !== T.current && (T.current = e, v(e));
	}, []), S = a || h, C = o || _, w = c.useRef(null), T = c.useRef(null), E = c.useRef(d), D = l != null, O = Wa(l), k = Wa(i), A = Wa(u), j = c.useCallback(() => {
		if (!w.current || !T.current) return;
		let e = {
			placement: t,
			strategy: n,
			middleware: p
		};
		k.current && (e.platform = k.current), za(w.current, T.current, e).then((e) => {
			let t = {
				...e,
				isPositioned: A.current !== !1
			};
			M.current && !Va(E.current, t) && (E.current = t, b.flushSync(() => {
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
	Ba(() => {
		u === !1 && E.current.isPositioned && (E.current.isPositioned = !1, f((e) => ({
			...e,
			isPositioned: !1
		})));
	}, [u]);
	let M = c.useRef(!1);
	Ba(() => (M.current = !0, () => {
		M.current = !1;
	}), []), Ba(() => {
		if (S && (w.current = S), C && (T.current = C), S && C) {
			if (O.current) return O.current(S, C, j);
			j();
		}
	}, [
		S,
		C,
		j,
		O,
		D
	]);
	let N = c.useMemo(() => ({
		reference: w,
		floating: T,
		setReference: y,
		setFloating: x
	}), [y, x]), P = c.useMemo(() => ({
		reference: S,
		floating: C
	}), [S, C]), F = c.useMemo(() => {
		let e = {
			position: n,
			left: 0,
			top: 0
		};
		if (!P.floating) return e;
		let t = Ua(P.floating, d.x), r = Ua(P.floating, d.y);
		return s ? {
			...e,
			transform: "translate(" + t + "px, " + r + "px)",
			...Ha(P.floating) >= 1.5 && { willChange: "transform" }
		} : {
			position: n,
			left: t,
			top: r
		};
	}, [
		n,
		s,
		P.floating,
		d.x,
		d.y
	]);
	return c.useMemo(() => ({
		...d,
		update: j,
		refs: N,
		elements: P,
		floatingStyles: F
	}), [
		d,
		j,
		N,
		P,
		F
	]);
}
var Ka = (e, t) => {
	let n = Pa(e);
	return {
		name: n.name,
		fn: n.fn,
		options: [e, t]
	};
}, qa = (e, t) => {
	let n = Fa(e);
	return {
		name: n.name,
		fn: n.fn,
		options: [e, t]
	};
}, Ja = (e, t) => ({
	fn: Ra(e).fn,
	options: [e, t]
}), Ya = (e, t) => {
	let n = Ia(e);
	return {
		name: n.name,
		fn: n.fn,
		options: [e, t]
	};
}, Xa = (e, t) => {
	let n = La(e);
	return {
		name: n.name,
		fn: n.fn,
		options: [e, t]
	};
}, Za = /*#__PURE__*/ c.createContext(void 0), Qa = /*#__PURE__*/ c.createContext(void 0);
function $a() {
	let e = c.useContext(Za);
	if (e === void 0) throw Error(I(60));
	return e;
}
function eo() {
	let e = c.useContext(Qa);
	if (e === void 0) throw Error(I(61));
	return e;
}
// node_modules/@base-ui/react/field/control/FieldControlDataAttributes.mjs
var to = "data-valid", no = "data-invalid", ro = {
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
}, io = {
	disabled: !1,
	valid: null,
	touched: !1,
	dirty: !1,
	filled: !1,
	focused: !1
}, ao = { valid(e) {
	return e === null ? null : e ? { [to]: "" } : { [no]: "" };
} }, oo = {
	invalid: void 0,
	name: void 0,
	validityData: {
		state: ro,
		errors: [],
		error: "",
		value: "",
		initialValue: null
	},
	setValidityData: K,
	disabled: void 0,
	setTouched: K,
	setDirty: K,
	setFilled: K,
	setFocused: K,
	focusOwnerRef: { current: void 0 },
	validationMode: "onSubmit",
	shouldValidateOnChange: () => !1,
	state: io,
	registerFieldControl: K,
	validation: {
		getValidationProps: (e, t = ue) => t,
		inputRef: { current: null },
		registeredInputs: /* @__PURE__ */ new Map(),
		registerInput: K,
		getInputControl: () => null,
		commit: async () => {},
		change: K
	}
}, so = /*#__PURE__*/ c.createContext(oo);
function co(e = !0) {
	let t = c.useContext(so);
	if (t.setValidityData === K && !e) throw Error(I(28));
	return t;
}
// node_modules/@base-ui/react/internals/field-register-control/useRegisterFieldControl.mjs
function lo(e, t, n, r, i = !0, a) {
	let { registerFieldControl: o } = co(), s = p(() => Symbol());
	E(() => {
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
	]), E(() => {
		let e = s.current;
		return () => {
			o(e, void 0);
		};
	}, [o, s]);
}
// node_modules/@base-ui/react/internals/useBaseUiId.mjs
function uo(e) {
	return Dr(e, "base-ui");
}
// node_modules/@base-ui/react/internals/labelable-provider/LabelableContext.mjs
var fo = /*#__PURE__*/ c.createContext({
	controlId: void 0,
	registerControlId: K,
	resetControlId: K,
	labelId: void 0,
	setLabelId: K,
	messageIds: [],
	setMessageIds: K,
	getDescriptionProps: (e) => e
});
function po() {
	return c.useContext(fo);
}
// node_modules/@base-ui/react/internals/labelable-provider/useLabelableId.mjs
function mo(e = {}) {
	let { id: t, enabled: n = !0 } = e, { controlId: r, registerControlId: i, resetControlId: a } = po(), o = uo(), s = p(() => Symbol()), l = c.useRef(!1), u = c.useRef(!1), d = A(() => {
		l.current && i !== K && (l.current = !1, i(s.current, void 0));
	});
	return E(() => {
		if (!n || i === K) {
			d();
			return;
		}
		let e;
		if (t !== void 0) u.current = !0, e = t;
		else if (u.current) e = o;
		else {
			a();
			return;
		}
		e === void 0 ? d() : (l.current = !0, i(s.current, e));
	}, [
		t,
		n,
		i,
		a,
		o,
		s,
		d
	]), E(() => d, [d]), (n ? r : void 0) ?? t ?? o;
}
// node_modules/@base-ui/utils/areArraysEqual.mjs
function ho(e, t, n = Object.is) {
	let { length: r } = e;
	if (r !== t.length) return !1;
	for (let i = 0; i < r; i += 1) if (!n(e[i], t[i])) return !1;
	return !0;
}
// node_modules/@base-ui/react/internals/itemEquality.mjs
var go = (e, t) => Object.is(e, t);
function _o(e, t, n) {
	return e == null || t == null ? Object.is(e, t) : n(e, t);
}
function vo(e, t, n) {
	return Array.isArray(e) && Array.isArray(t) ? !ho(e, t, (e, t) => _o(e, t, n)) : e !== t;
}
function yo(e, t, n) {
	return e ? e.some((e) => e !== void 0 && _o(t, e, n)) : !1;
}
function bo(e, t, n) {
	return e ? e.findIndex((e) => e !== void 0 && _o(e, t, n)) : -1;
}
function xo(e, t) {
	if (t !== go) return (n) => yo(e, n, t);
	let n = new Set(e);
	return n.delete(void 0), (t) => n.has(t) && (t !== 0 || e.some((e) => Object.is(t, e)));
}
function So(e, t, n, r) {
	let i = r && Array.isArray(t) ? e.findIndex(xo(t, n)) : bo(e, t, n);
	return i === -1 ? null : i;
}
function Co(e, t, n, r, i, a) {
	return yo(r, t, i) ? a != null && e > a && yo(r, n[a], i) ? a : e : e === a ? So(n, r, i, !0) : a;
}
function wo(e, t, n) {
	return e.filter((e) => !_o(t, e, n));
}
// node_modules/@base-ui/react/internals/serializeValue.mjs
function To(e) {
	if (e == null) return "";
	if (typeof e == "string") return e;
	try {
		return JSON.stringify(e);
	} catch {
		return String(e);
	}
}
// node_modules/@base-ui/react/internals/resolveValueLabel.mjs
function Eo(e) {
	return typeof e == "object" && !!e && Array.isArray(e.items);
}
function Do(e) {
	return Eo(e?.[0]);
}
function Oo(e) {
	return Do(e) ? e.flatMap((e) => e.items) : e;
}
function ko(e) {
	if (!Array.isArray(e)) return e != null && "null" in e;
	let t = e;
	if (Do(t)) {
		for (let e of t) for (let t of e.items) if (t && t.value == null && t.label != null) return !0;
		return !1;
	}
	for (let e of t) if (e && e.value == null && e.label != null) return !0;
	return !1;
}
function Ao(e, t) {
	if (t && e != null) return t(e) ?? "";
	if (e && typeof e == "object") {
		if ("label" in e && e.label != null) return String(e.label);
		if ("value" in e) return String(e.value);
	}
	return To(e);
}
function jo(e, t) {
	return t && e != null ? t(e) ?? "" : e && typeof e == "object" && "value" in e && "label" in e ? To(e.value) : To(e);
}
function Mo(e, t, n) {
	function r() {
		return Ao(e, n);
	}
	if (n && e != null) return n(e);
	if (e && typeof e == "object" && "label" in e && e.label != null) return e.label;
	if (t && !Array.isArray(t)) return (Object.hasOwn(t, e) ? t[e] : void 0) ?? r();
	if (Array.isArray(t)) {
		let n = Oo(t);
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
function No(e, t, n) {
	return e.reduce((e, r, i) => (i > 0 && e.push(", "), e.push(/*#__PURE__*/ (0, x.jsx)(c.Fragment, { children: Mo(r, t, n) }, i)), e), []);
}
// node_modules/@base-ui/react/select/store.mjs
var Po = {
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
		return t == null ? !1 : n && Array.isArray(t) ? t.length > 0 : jo(t, r) !== "";
	},
	hasNullItemLabel: (e, t) => t ? ko(e.items) : !1,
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
		return e.multiple ? Array.isArray(r) && r.some((e) => _o(t, e, n)) : _o(t, r, n);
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
}, Fo = /*#__PURE__*/ c.createContext({
	elementRef: { current: null },
	formRef: { current: { fields: /* @__PURE__ */ new Map() } },
	errors: {},
	clearErrors: K,
	validationMode: "onSubmit",
	submitCountRef: { current: 0 }
});
function Io() {
	return c.useContext(Fo);
}
// node_modules/@base-ui/react/internals/useValueChanged.mjs
function Lo(e, t) {
	let n = c.useRef(e), r = A(t);
	E(() => {
		n.current !== e && r(n.current), n.current = e;
	}, [e, r]);
}
// node_modules/@base-ui/utils/useEnhancedClickHandler.mjs
function Ro(e) {
	let t = c.useRef(""), n = c.useCallback((n) => {
		n.defaultPrevented || (t.current = n.pointerType, e(n, n.pointerType));
	}, [e]);
	return {
		onClick: c.useCallback((n) => {
			n.detail === 0 ? e(n, "keyboard") : ("pointerType" in n ? e(n, n.pointerType) : e(n, t.current), t.current = "");
		}, [e]),
		onPointerDown: n
	};
}
// node_modules/@base-ui/react/utils/useOpenInteractionType.mjs
function zo(e, t) {
	let { onClick: n, onPointerDown: r } = Ro(A((n, r) => {
		(typeof e == "function" ? e() : e) || t(r || (Qe ? "touch" : ""));
	}));
	return c.useMemo(() => ({
		onClick: n,
		onPointerDown: r
	}), [n, r]);
}
function Bo(e) {
	let [t, n] = c.useState(null), r = zo(e, n);
	return Lo(e, (t) => {
		t && !e && n(null);
	}), c.useMemo(() => ({
		openMethod: t,
		triggerProps: r
	}), [t, r]);
}
// node_modules/@base-ui/utils/clamp.mjs
function Vo(e, t = -(2 ** 53 - 1), n = 2 ** 53 - 1) {
	return Math.max(t, Math.min(e, n));
}
function Ho(e, t) {
	return Math.max(0, e - t);
}
function Uo(e, t) {
	if (t <= 0) return 0;
	let n = Vo(e, 0, t), r = n, i = t - n, a = r <= 1, o = i <= 1;
	return a && o ? r <= i ? 0 : t : a ? 0 : o ? t : n;
}
// node_modules/@base-ui/react/select/root/SelectRoot.mjs
function Wo(e) {
	let { id: t, value: n, defaultValue: r = null, onValueChange: i, open: a, defaultOpen: o = !1, onOpenChange: s, name: l, form: f, autoComplete: h, disabled: g = !1, readOnly: _ = !1, required: v = !1, modal: y = !0, actionsRef: b, inputRef: D, onOpenChangeComplete: O, items: k, multiple: j = !1, itemToStringLabel: M, itemToStringValue: P, isItemEqualToValue: F = go, highlightItemOnHover: I = !0, children: L } = e, { clearErrors: R } = Io(), { setDirty: z, setTouched: B, setFocused: V, validityData: H, setFilled: ee, name: te, disabled: U, validation: W, validationMode: ne } = co(), re = mo({ id: t }), ie = U || g, ae = te ?? l, [G, oe] = T({
		controlled: n,
		default: j ? r ?? le : r,
		name: "Select",
		state: "value"
	}), [se, ce] = T({
		controlled: a,
		default: o,
		name: "Select",
		state: "open"
	}), fe = c.useRef([]), pe = c.useRef([]), q = c.useRef(null), me = c.useRef(null), he = c.useRef(0), ge = c.useRef(null), J = c.useRef([]), _e = c.useRef(!1), ve = c.useRef(null), ye = c.useRef(null), be = c.useRef({
		allowSelectedMouseUp: !1,
		allowUnselectedMouseUp: !1,
		dragY: 0
	}), xe = c.useRef(!1), Se = c.useRef(G), { openMethod: Ce, triggerProps: we } = Bo(se), Te = p(() => new de({
		id: re,
		labelId: void 0,
		modal: y,
		multiple: j,
		disabled: ie,
		readOnly: _,
		required: v,
		highlightItemOnHover: I,
		itemToStringLabel: M,
		itemToStringValue: P,
		isItemEqualToValue: F,
		value: G,
		open: se,
		mounted: se,
		transitionStatus: void 0,
		items: k,
		forceMount: !1,
		openMethod: null,
		activeIndex: null,
		selectedIndex: null,
		popupProps: ue,
		triggerProps: ue,
		itemRoot: {
			props: ue,
			multiple: j,
			disabled: ie,
			readOnly: _,
			isItemEqualToValue: F
		},
		triggerElement: null,
		positionerElement: null,
		listElement: null,
		popupSide: null,
		scrollUpArrowVisible: !1,
		scrollDownArrowVisible: !1,
		hasScrollArrows: !1
	}, {
		setValue: K,
		setOpen: K,
		handleScrollArrowVisibility: K,
		onOpenChangeComplete: K,
		listRef: fe,
		popupRef: q,
		scrollHandlerRef: me,
		scrollArrowsMountedCountRef: he,
		valueRef: ge,
		valuesRef: J,
		labelsRef: pe,
		typingRef: _e,
		selectionRef: be,
		firstItemTextRef: ve,
		selectedItemTextRef: ye,
		alignItemWithTriggerActiveRef: xe,
		initialValueRef: Se
	}, Po)).current, [Ee, De] = c.useState(!1), { mounted: Oe, transitionStatus: ke, forceUnmount: Ae } = Ni({
		open: se,
		ref: q,
		preventUnmountOnClose: Ee,
		setPreventUnmountOnClose: De,
		onUnmount() {
			Te.update({
				activeIndex: null,
				openMethod: null,
				scrollUpArrowVisible: !1,
				scrollDownArrowVisible: !1
			}), O?.(!1);
		}
	}), je = Te.useState("activeIndex"), Me = Te.useState("selectedIndex"), Ne = Te.useState("triggerElement"), Pe = Te.useState("positionerElement"), Fe = C(Ce), Ie = Ce ?? Fe, Y = c.useMemo(() => j ? "" : jo(G, P), [
		j,
		G,
		P
	]), Le = c.useMemo(() => j && Array.isArray(G) ? G.map((e) => jo(e, P)) : jo(G, P), [
		j,
		G,
		P
	]);
	lo(N(Ne), re, G, A(() => Le), !ie, l);
	let Re = j ? Array.isArray(G) && G.length > 0 : G != null && Y !== "";
	E(() => {
		ee(Re);
	}, [Re, ee]), E(function() {
		let e = So(J.current, G, F, j);
		e === null && (ye.current = null), se || Te.set("selectedIndex", e);
	}, [
		j,
		se,
		G,
		F,
		Te
	]), Lo(G, () => {
		R(ae), z(vo(G, H.initialValue, F)), W.change(G);
	});
	let ze = A((e, t) => {
		let n = t, r = Fi(n);
		s?.(e, n), t.isCanceled || (e || De(r()), ce(e), e || t.reason !== "focus-out" && t.reason !== "outside-press" || (B(!0), V(!1), ne === "onBlur" && W.commit(G)));
	});
	c.useImperativeHandle(b, () => ({
		unmount: Ae,
		close: () => {
			Te.state.open && ze(!1, Ut(tn));
		}
	}), [
		Ae,
		ze,
		Te
	]);
	let Be = A((e, t) => {
		i?.(e, t), t.isCanceled || oe(e);
	}), Ve = A((e) => {
		let t = Ho(e.scrollHeight, e.clientHeight), n = Uo(e.scrollTop, t), r = n > 0, i = n < t;
		Te.set("scrollUpArrowVisible", r), Te.set("scrollDownArrowVisible", i);
	}), He = zi({
		open: se,
		onOpenChange: ze,
		elements: {
			reference: Ne,
			floating: Pe
		}
	}), Ue = Ci(He, {
		enabled: !ie,
		event: "mousedown"
	}), We = Ei(He), Ge = Ki(He, {
		enabled: !ie,
		listRef: fe,
		activeIndex: je,
		selectedIndex: Me,
		disabledIndices: le,
		onNavigate(e) {
			(e !== null || se) && Te.set("activeIndex", e);
		},
		focusItemOnHover: I
	}), Ke = qi(He, {
		enabled: !ie && (se || !_ && !j),
		listRef: pe,
		activeIndex: je,
		selectedIndex: Me,
		disabledIndices: (e) => w(fe.current[e]),
		onMatch(e) {
			se ? Te.set("activeIndex", e) : Be(J.current[e], Ut(Wt));
		},
		onTyping(e) {
			_e.current = e;
		}
	}), qe = c.useMemo(() => Pr(Ke.reference, Ge.reference, We.reference, Ue.reference, we), [
		Ue.reference,
		Ke.reference,
		Ge.reference,
		We.reference,
		we
	]), Je = c.useMemo(() => Pr(Pi, Ke.floating, Ge.floating, We.floating), [
		Ke.floating,
		Ge.floating,
		We.floating
	]), Ye = Ge.item ?? ue, Xe = c.useMemo(() => ({
		props: Ye,
		multiple: j,
		disabled: ie,
		readOnly: _,
		isItemEqualToValue: F
	}), [
		Ye,
		j,
		ie,
		_,
		F
	]);
	Te.useContextCallback("setValue", Be), Te.useContextCallback("setOpen", ze), Te.useContextCallback("handleScrollArrowVisibility", Ve), Te.useContextCallback("onOpenChangeComplete", O), S(() => {
		Te.update({
			popupProps: Je,
			triggerProps: qe,
			itemRoot: Xe
		});
	}), Te.useSyncedValues({
		id: re,
		modal: y,
		multiple: j,
		disabled: ie,
		readOnly: _,
		required: v,
		highlightItemOnHover: I,
		value: G,
		open: se,
		mounted: Oe,
		transitionStatus: ke,
		popupProps: Je,
		triggerProps: qe,
		itemRoot: Xe,
		items: k,
		itemToStringLabel: M,
		itemToStringValue: P,
		isItemEqualToValue: F,
		openMethod: Ie
	});
	let Ze = m(D, W.inputRef), Qe = j ? void 0 : ae, $e = c.useMemo(() => !j || !Array.isArray(G) || !ae ? null : G.map((e) => {
		let t = jo(e, P);
		return /*#__PURE__*/ (0, x.jsx)("input", {
			type: "hidden",
			form: f,
			name: ae,
			value: t,
			disabled: ie
		}, t);
	}), [
		j,
		G,
		f,
		ae,
		P,
		ie
	]);
	return /*#__PURE__*/ (0, x.jsxs)(Za.Provider, {
		value: Te,
		children: [
			/*#__PURE__*/ (0, x.jsx)(Qa.Provider, {
				value: He,
				children: L
			}),
			/*#__PURE__*/ (0, x.jsx)("input", {
				...W.getValidationProps(ie, {
					onFocus() {
						Te.state.triggerElement?.focus({ focusVisible: !0 });
					},
					onChange(e) {
						if (e.nativeEvent.defaultPrevented || ie || _) return;
						let t = e.currentTarget.value, n = Ut(Wt, e.nativeEvent);
						function r() {
							if (j) return;
							let e = t.toLowerCase(), r = J.current.findIndex((t) => jo(t, P).toLowerCase() === e || Ao(t, M).toLowerCase() === e);
							r === -1 && (r = J.current.findIndex((t, n) => {
								let r = pe.current[n];
								return r != null && r.toLowerCase() === e;
							}));
							let i = J.current[r];
							i != null && Be(i, n);
						}
						Te.set("forceMount", !0), queueMicrotask(r);
					}
				}),
				id: re && Qe == null ? `${re}-hidden-input` : void 0,
				form: f,
				name: Qe,
				autoComplete: h,
				value: Y,
				disabled: ie,
				required: v && !(j && Re),
				readOnly: _,
				ref: Ze,
				style: ae ? d : u,
				tabIndex: -1,
				"aria-hidden": !0,
				suppressHydrationWarning: !0
			}),
			$e
		]
	});
}
// node_modules/@base-ui/react/utils/resolveAriaLabelledBy.mjs
function Go(e, t) {
	return e ?? t;
}
// node_modules/@base-ui/react/internals/field-root-context/useSetFieldFocused.mjs
function Ko(e, t, n) {
	let { setFocused: r, focusOwnerRef: i } = co(), a = A((t) => {
		(t ? !e : i.current === a) && (i.current = t && a, n?.(t), r(t));
	});
	return E(() => {
		let e = t.current;
		return e?.getRootNode()?.activeElement === e && a(!0), () => a(!1);
	}, [
		e,
		t,
		a
	]), a;
}
// node_modules/@base-ui/react/utils/getPseudoElementBounds.mjs
var qo = 5;
function Jo(e, t) {
	let n = Yo(t);
	return e.clientX >= n.left - qo && e.clientX <= n.right + qo && e.clientY >= n.top - qo && e.clientY <= n.bottom + qo;
}
function Yo(e) {
	let t = e.getBoundingClientRect(), n = q(e);
	if (at) return t;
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
var Xo = /*#__PURE__*/ c.createContext(void 0);
function Zo(e = !1) {
	let t = c.useContext(Xo);
	if (t === void 0 && !e) throw Error(I(16));
	return t;
}
// node_modules/@base-ui/react/utils/useFocusableWhenDisabled.mjs
function Qo(e) {
	let { focusableWhenDisabled: t, disabled: n, composite: r = !1, tabIndex: i = 0, isNativeButton: a } = e, o = r && t !== !1, s = r && t === !1;
	return { props: c.useMemo(() => {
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
function $o(e, t, { detail: n = 0, pointerType: r = "" } = {}) {
	e.dispatchEvent(new (q(e)).PointerEvent("click", {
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
function es(e = {}) {
	let { disabled: t = !1, focusableWhenDisabled: n, tabIndex: r = 0, native: i = !0, composite: a } = e, o = c.useRef(null), s = Zo(!0), l = a ?? s !== void 0, { props: u } = Qo({
		focusableWhenDisabled: n,
		disabled: t,
		composite: l,
		tabIndex: r,
		isNativeButton: i
	}), d = c.useCallback(() => {
		let e = o.current;
		ts(e) && l && t && u.disabled === void 0 && e.disabled && (e.disabled = !1);
	}, [
		t,
		u.disabled,
		l
	]);
	return E(d, [d]), {
		getButtonProps: c.useCallback((e = {}) => {
			let { onClick: n, onMouseDown: r, onKeyUp: a, onKeyDown: o, onPointerDown: s, ...c } = e;
			return Pr({
				onClick(e) {
					t ? e.preventDefault() : n?.(e);
				},
				onMouseDown(e) {
					t || r?.(e);
				},
				onKeyDown(e) {
					if (t || (Wr(e), o?.(e), e.baseUIHandlerPrevented)) return;
					let n = e.target === e.currentTarget, r = e.currentTarget, a = ts(r), s = !i && ns(r), c = n && (i ? a : !s), u = e.key === "Enter", d = e.key === " ", f = r.getAttribute("role"), p = f?.startsWith("menuitem") || f === "option" || f === "gridcell";
					if (n && l && d) {
						if (e.defaultPrevented && p) return;
						e.preventDefault(), (!i || a) && (e.preventBaseUIHandler(), $o(r, e));
					} else !c || i || !d && !u ? n && s && d && e.preventDefault() : e.defaultPrevented || (e.preventDefault(), u && (e.preventBaseUIHandler(), $o(r, e)));
				},
				onKeyUp(e) {
					t || (Wr(e), a?.(e), e.target === e.currentTarget && i && l && ts(e.currentTarget) && e.key === " " ? e.preventDefault() : e.baseUIHandlerPrevented || e.target !== e.currentTarget || i || l || e.defaultPrevented || e.key !== " " || (e.preventBaseUIHandler(), $o(e.currentTarget, e)));
				},
				onPointerDown(e) {
					t ? e.preventDefault() : s?.(e);
				}
			}, i ? { type: "button" } : { role: "button" }, u, c);
		}, [
			t,
			u,
			l,
			i
		]),
		buttonRef: A((e) => {
			o.current = e, d();
		})
	};
}
function ts(e) {
	return J(e) && e.tagName === "BUTTON";
}
function ns(e) {
	return J(e) && e.tagName === "A" && !!e.href;
}
var rs = "data-popup-side", is = 400, as = {
	...It,
	...ao,
	popupSide: (e) => e ? { [rs]: e } : null,
	value: () => null
}, os = /*#__PURE__*/ c.forwardRef(function(e, t) {
	let { render: n, className: r, id: i, disabled: a = !1, nativeButton: o = !0, style: s, ...l } = e, { setTouched: u, validationMode: d, validation: f, state: p, disabled: m } = co(), { labelId: h } = po(), g = $a(), _ = g.useState("readOnly"), v = g.useState("required"), y = g.useState("disabled"), b = m || y || a, x = g.useState("open"), S = g.useState("mounted"), C = g.useState("value"), w = g.useState("triggerProps"), T = g.useState("positionerElement"), E = g.useState("listElement"), D = g.useState("popupSide"), O = g.useState("id"), k = g.useState("labelId"), A = g.useState("hasSelectedValue"), j = S && T ? D : null, M = i ?? O, P = Go(h, k);
	mo({ id: i });
	let F = N(T), I = c.useRef(null), L = Ko(b, I), { getButtonProps: R, buttonRef: z } = es({
		disabled: b,
		native: o
	}), B = g.useStateSetter("triggerElement"), V = Ge(), H = Ge(), ee = Ge();
	c.useEffect(() => {
		if (x) return ee.start(is, () => {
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
	let te = Pr(w, {
		id: M,
		role: "combobox",
		"aria-expanded": x,
		"aria-haspopup": "listbox",
		"aria-controls": x ? E?.id ?? Ht(T)?.id : void 0,
		"aria-labelledby": P,
		"aria-readonly": _ || void 0,
		"aria-required": v || void 0,
		tabIndex: b ? -1 : 0,
		onFocus(e) {
			L(!0), x && g.context.alignItemWithTriggerActiveRef.current && g.context.setOpen(!1, Ut(Wt, e.nativeEvent)), V.start(0, () => {
				g.set("forceMount", !0);
			});
		},
		onBlur(e) {
			X(T, e.relatedTarget) || (u(!0), L(!1), d === "onBlur" && f.commit(C));
		},
		onMouseDown(e) {
			if (x) return;
			let t = Ie(e.currentTarget);
			function n(e) {
				if (!I.current) return;
				let t = e.target;
				X(I.current, t) || X(F.current, t) || Jo(e, I.current) || g.context.setOpen(!1, Ut(Zt, e));
			}
			H.start(0, () => {
				t.addEventListener("mouseup", n, { once: !0 });
			});
		}
	}, l, R), U = f.getValidationProps(b, te);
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
	return qr("button", e, {
		ref: [
			t,
			I,
			z,
			B
		],
		state: W,
		stateAttributesMapping: as,
		props: U
	});
}), ss = { value: () => null }, cs = /*#__PURE__*/ c.forwardRef(function(e, t) {
	let { className: n, render: r, children: i, placeholder: a, style: o, ...s } = e, c = $a(), l = c.useState("value"), u = c.useState("items"), d = c.useState("itemToStringLabel"), f = c.useState("hasSelectedValue"), p = !f && a != null && i == null, m = c.useState("hasNullItemLabel", p), h = {
		value: l,
		placeholder: !f
	}, g = null;
	return g = typeof i == "function" ? i(l) : i ?? (p && !m ? a : Array.isArray(l) ? No(l, u, d) : Mo(l, u, d)), qr("span", e, {
		state: h,
		ref: [t, c.context.valueRef],
		props: [{ children: g }, s],
		stateAttributesMapping: ss
	});
}), ls = /*#__PURE__*/ c.forwardRef(function(e, t) {
	let { render: n, className: r, style: i, ...a } = e;
	return qr("span", e, {
		state: { open: $a().useState("open") },
		ref: t,
		props: [{
			"aria-hidden": !0,
			children: "▼"
		}, a],
		stateAttributesMapping: Ft
	});
}), us = /*#__PURE__*/ c.forwardRef(function(e, t) {
	let n = $a(), r = n.useState("mounted"), i = n.useState("forceMount");
	return r || i ? /*#__PURE__*/ (0, x.jsx)(si, {
		ref: t,
		...e
	}) : null;
});
// node_modules/@base-ui/utils/inertValue.mjs
function ds(e) {
	return te(19) ? e : e ? "true" : void 0;
}
// node_modules/@base-ui/react/internals/composite/list/CompositeListContext.mjs
var fs = /*#__PURE__*/ c.createContext({
	register: () => {},
	unregister: () => {},
	subscribeMapChange: () => () => {},
	nextIndexRef: { current: 0 }
});
function ps() {
	return c.useContext(fs);
}
// node_modules/@base-ui/react/internals/composite/list/CompositeList.mjs
function ms(e) {
	let { children: t, elementsRef: n, labelsRef: r, onMapChange: i } = e, a = A(i), [, o] = c.useState(0), s = p(gs).current, l = p(hs).current, u = c.useRef(0), d = c.useRef(!0), f = c.useRef(null), m = c.useRef(null), h = A(() => {
		d.current || (d.current = !0, o((e) => e + 1));
	}), g = A((e, t) => {
		l.set(e, t), h();
	}), _ = A((e) => {
		l.delete(e), h();
	}), v = A((e) => {
		let t = /* @__PURE__ */ new Map();
		return n.current.length = 0, r && (r.current.length = 0), e.forEach((e) => {
			t.set(e.element, {
				...e.registration.metadata ?? {},
				index: e.index
			}), n.current[e.index] = e.element, r && (r.current[e.index] = e.registration.label === void 0 ? e.registration.textRef?.current?.textContent ?? e.element.textContent : e.registration.label);
		}), u.current = n.current.length, t;
	});
	function y(e) {
		if (m.current?.disconnect(), m.current = null, typeof MutationObserver != "function" || e.length < 2) return;
		let t = new MutationObserver((n) => {
			if (!ys(n)) return;
			let r = null;
			for (let n of e) if (n.isConnected) {
				if (r && bs(r, n) > 0) {
					t.disconnect(), h();
					return;
				}
				r = n;
			}
		});
		m.current = t;
		let n = /* @__PURE__ */ new Set();
		for (let t = 1; t < e.length; t += 1) {
			let r = vs(e[t - 1], e[t]);
			r && n.add(r);
		}
		n.forEach((e) => t.observe(e, { childList: !0 }));
	}
	let b = A(() => {
		let [e, t] = _s(l), n = v(e), r = f.current, i = !r || r.length !== e.length || e.some((e, t) => {
			let n = r[t];
			return e.index !== n.index || e.element !== n.element || e.registration.index !== n.registration.index || e.registration.metadata !== n.registration.metadata;
		});
		y(t), f.current = e, d.current = !1, i && (s.forEach((e) => e(n)), a(n));
	});
	E(() => (!d.current && f.current && v(f.current), () => {
		n.current = [], r && (r.current = []);
	}), [
		n,
		r,
		v
	]), E(() => {
		d.current && b();
	}), E(() => () => {
		m.current?.disconnect(), d.current = !0;
	}, []);
	let S = A((e) => (s.add(e), () => {
		s.delete(e);
	})), C = c.useMemo(() => ({
		register: g,
		unregister: _,
		subscribeMapChange: S,
		nextIndexRef: u
	}), [
		g,
		_,
		S,
		u
	]);
	return /*#__PURE__*/ (0, x.jsx)(fs.Provider, {
		value: C,
		children: t
	});
}
function hs() {
	return /* @__PURE__ */ new Map();
}
function gs() {
	return /* @__PURE__ */ new Set();
}
function _s(e) {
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
	return r.sort((e, t) => bs(e.element, t.element)), r.forEach((e) => {
		for (; t.has(i);) i += 1;
		e.index = i, n.push(e), i += 1;
	}), t.size > 0 && n.sort((e, t) => e.index - t.index), [n, r.map((e) => e.element)];
}
function vs(e, t) {
	let n = e.parentElement;
	for (; n && !n.contains(t);) n = n.parentElement;
	return n;
}
function ys(e) {
	for (let t of e) for (let e = 0; e < t.removedNodes.length; e += 1) if (t.removedNodes[e].isConnected) return !0;
	return !1;
}
function bs(e, t) {
	return e.nextElementSibling === t ? -1 : t.nextElementSibling === e ? 1 : e.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1;
}
// node_modules/@base-ui/react/floating-ui-react/hooks/useFloating.mjs
function xs(e) {
	let { nodeId: t, externalTree: n, rootContext: r } = e, i = r.useState("referenceElement"), a = r.useState("floatingElement"), o = r.useState("domReferenceElement"), s = r.useState("open"), l = r.useState("floatingId"), [u, d] = c.useState(null), f = c.useRef(null), p = fi(n), m = c.useMemo(() => ({
		reference: i,
		floating: a,
		domReference: o
	}), [
		i,
		a,
		o
	]), h = Ga({
		...e,
		elements: {
			...m,
			...u && { reference: u }
		}
	}), g = c.useCallback((e) => {
		let t = ge(e) ? {
			getBoundingClientRect: () => e.getBoundingClientRect(),
			getClientRects: () => e.getClientRects(),
			contextElement: e
		} : e;
		d(t), h.refs.setReference(t);
	}, [h.refs]), _ = c.useMemo(() => ({
		...h.refs,
		setPositionReference: g,
		domReference: f
	}), [h.refs, g]), v = c.useMemo(() => ({
		...h.elements,
		domReference: o
	}), [h.elements, o]), y = c.useMemo(() => ({
		...h,
		dataRef: r.context.dataRef,
		open: s,
		onOpenChange: r.setOpen,
		events: r.context.events,
		floatingId: l,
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
		l
	]);
	return E(() => {
		o && (f.current = o);
	}, [o]), E(() => {
		r.context.dataRef.current.floatingContext = y;
		let e = p?.nodesRef.current.find((e) => e.id === t);
		e && (e.context = y);
	}), c.useMemo(() => ({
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
var Ss = /*#__PURE__*/ c.createContext(void 0);
function Cs() {
	return c.useContext(Ss)?.direction ?? "ltr";
}
// node_modules/@base-ui/react/floating-ui-react/middleware/arrow.mjs
var ws = (e) => ({
	name: "arrow",
	options: e,
	async fn(t) {
		let { x: n, y: r, placement: i, rects: a, platform: o, elements: s, middlewareData: c } = t, { element: l, padding: u = 0 } = fn(e, t) || {};
		if (l == null) return {};
		let d = An(u), f = {
			x: n,
			y: r
		}, p = vn(i), m = gn(p), h = await o.getDimensions(l), g = p === "y", _ = g ? "top" : "left", v = g ? "bottom" : "right", y = g ? "clientHeight" : "clientWidth", b = a.reference[m] + a.reference[p] - f[p] - a.floating[m], x = f[p] - a.reference[p], S = s.floating[y] || a.floating[m], C = b / 2 - x / 2, w = S / 2 - h[m] / 2 - 1, T = Math.min(d[_], w), E = Math.min(d[v], w), D = T, O = S - h[m] - E, k = S / 2 - h[m] / 2 + C, A = dn(D, k, O), j = !c.arrow && mn(i) != null && k !== A && a.reference[m] / 2 - (k < D ? T : E) - h[m] / 2 < 0, M = j ? k < D ? k - D : k - O : 0;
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
}), Ts = (e, t) => {
	let { name: n, fn: r } = ws(e);
	return {
		name: n,
		fn: r,
		options: [e, t]
	};
}, Es = {
	name: "hide",
	async fn(e) {
		let { width: t, height: n, x: r, y: i } = e.rects.reference, a = t === 0 && n === 0 && r === 0 && i === 0, o = await e.platform.detectOverflow(e, { elementContext: "reference" });
		return { data: { referenceHidden: o.top - n >= 0 || o.right - t >= 0 || o.bottom - n >= 0 || o.left - t >= 0 || a } };
	}
}, Ds = {
	sideX: "left",
	sideY: "top"
}, Os = "--available-width", ks = "--available-height", As = "--anchor-width", js = "--anchor-height", Ms = "--transform-origin", Ns = Os, Ps = ks;
function Fs(e, t, n) {
	let r = e === "inline-start" || e === "inline-end";
	return {
		top: "top",
		right: r ? n ? "inline-start" : "inline-end" : "right",
		bottom: "bottom",
		left: r ? n ? "inline-end" : "inline-start" : "left"
	}[t];
}
function Is(e, t, n) {
	let { rects: r, placement: i } = e;
	return {
		side: Fs(t, pn(i), n),
		align: mn(i) || "center",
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
function Ls(e) {
	return Rs(e, xs);
}
function Rs(e, t) {
	let { anchor: n, positionMethod: r = "absolute", side: i = "bottom", sideOffset: a = 0, align: o = "center", alignOffset: s = 0, collisionBoundary: l, collisionPadding: u = 5, sticky: d = !1, arrowPadding: f = 5, disableAnchorTracking: p = !1, inline: m, keepMounted: h = !1, floatingRootContext: g, mounted: _, collisionAvoidance: v, shift: y, nodeId: b, adaptiveOrigin: x, lazyFlip: S = !1, externalTree: C } = e, w = v.side || "flip", T = v.align || "flip", D = v.fallbackAxisSide || "end", O = y?.crossAxis ?? !1, k = y?.rootBoundary, j = typeof n == "function" ? n : void 0, M = A(j), P = j ? M : n, F = N(n), I = N(_), L = Cs() === "rtl", [R, z] = c.useState(null);
	!_ && R !== null && z(null);
	let B = S === "placement", V = R ? pn(R) : null, H = R && B ? mn(R) || "center" : null, ee = V || {
		top: "top",
		right: "right",
		bottom: "bottom",
		left: "left",
		"inline-end": L ? "left" : "right",
		"inline-start": L ? "right" : "left"
	}[i], te = H || o, U = te === "center" ? ee : `${ee}-${te}`, W = u;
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
		boundary: l === "clipping-ancestors" ? "clippingAncestors" : l,
		padding: W
	}, oe = c.useRef(null), se = N(a), ce = N(s), K = typeof a == "function" ? 0 : a, le = typeof s == "function" ? 0 : s, ue = [];
	m && ue.push(m), ue.push(Ka((e) => {
		let t = Is(e, i, L), n = typeof se.current == "function" ? se.current(t) : se.current, r = typeof ce.current == "function" ? ce.current(t) : ce.current;
		return {
			mainAxis: n,
			crossAxis: r,
			alignmentAxis: r
		};
	}, [
		K,
		le,
		L,
		i
	]));
	let de = T === "none" && w !== "shift", fe = !de && (d || O || w === "shift"), pe = w === "none" ? null : Ya({
		...G,
		padding: {
			top: W.top + 1 + ne,
			right: W.right + 1 + ae,
			bottom: W.bottom + 1 + re,
			left: W.left + 1 + ie
		},
		mainAxis: !O && w === "flip",
		crossAxis: T === "flip" && "alignment",
		fallbackAxisSideDirection: D
	}), me = de ? null : qa({
		...G,
		rootBoundary: k,
		mainAxis: T !== "none",
		crossAxis: fe,
		limiter: d || O ? void 0 : Ja((e) => {
			if (!oe.current) return {};
			let { width: t, height: n } = oe.current.getBoundingClientRect(), r = _n(pn(e.placement)), i = r === "y" ? t : n, a = r === "y" ? W.left + W.right : W.top + W.bottom;
			return { offset: i / 2 + a / 2 };
		})
	}, [
		G,
		d,
		O,
		k,
		W,
		T
	]);
	w === "shift" || T === "shift" || te === "center" ? ue.push(me, pe) : ue.push(pe, me), ue.push(Xa({
		...G,
		apply({ elements: { floating: e }, availableWidth: t, availableHeight: n, rects: r }) {
			if (!I.current) return;
			let i = e.style;
			i.setProperty(Ns, `${t}px`), i.setProperty(Ps, `${n}px`);
			let a = q(e).devicePixelRatio || 1, { x: o, y: s, width: c, height: l } = r.reference, u = (Math.round((o + c) * a) - Math.round(o * a)) / a, d = (Math.round((s + l) * a) - Math.round(s * a)) / a;
			i.setProperty(As, `${u}px`), i.setProperty(js, `${d}px`);
		}
	}), Ts((e) => ({
		element: oe.current || Ie(e.elements.floating).createElement("div"),
		padding: oe.current ? f : 0
	}), [f]), {
		name: "transformOrigin",
		fn(e) {
			let { elements: { floating: t }, middlewareData: n, placement: r, platform: o, rects: s, y: c } = e, l = pn(r), u = mn(r), d = _n(l) === "y", f = oe.current, p = typeof a == "function" ? a(Is(e, i, L)) : a, m;
			m = !f && u && Math.abs(d ? n.shift?.x || 0 : n.shift?.y || 0) <= 1 ? u === "start" === (d && o.isRTL?.(t) === !0) ? "100%" : "0%" : `${(d ? n.arrow?.x || 0 : n.arrow?.y || 0) + (d ? f?.clientWidth || 0 : f?.clientHeight || 0) / 2}px`;
			let h = l === "top" || l === "left" ? `calc(100% + ${p}px)` : `${-p}px`;
			return fe && d && Math.abs(n.shift?.y || 0) > p && (h = `${s.reference.y + s.reference.height / 2 - c}px`), t.style.setProperty(Ms, d ? `${m} ${h}` : `${h} ${m}`), {};
		}
	}, Es, x), E(() => {
		!_ && g && g.update({
			referenceElement: null,
			floatingElement: null,
			domReferenceElement: null,
			positionReference: null
		});
	}, [_, g]);
	let he = c.useMemo(() => ({
		ancestorScroll: !p,
		elementResize: !p && typeof ResizeObserver < "u",
		layoutShift: !p && typeof IntersectionObserver < "u"
	}), [p]), { refs: ge, elements: J, x: _e, y: ve, middlewareData: ye, update: be, placement: xe, context: Se, isPositioned: Ce, floatingStyles: we } = t({
		rootContext: g,
		open: h ? _ : void 0,
		placement: U,
		middleware: ue,
		strategy: r,
		whileElementsMounted: h ? void 0 : (...e) => Na(...e, he),
		nodeId: b,
		externalTree: C
	}), { sideX: Te, sideY: Ee } = ye.adaptiveOrigin || Ds, De = Ce ? r : "fixed", Oe = c.useMemo(() => {
		let e;
		return e = Ce ? x ? {
			position: De,
			[Te]: _e,
			[Ee]: ve
		} : {
			...we,
			position: De
		} : {
			position: De,
			top: 0,
			left: 0
		}, e[Ns] = "100vw", e[Ps] = "100vh", Ce || (e.opacity = 0), e;
	}, [
		x,
		De,
		Te,
		_e,
		Ee,
		ve,
		we,
		Ce
	]), ke = c.useRef(null);
	E(() => {
		if (!_) return;
		let e = F.current, t = typeof e == "function" ? e() : e, n = (zs(t) ? t.current : t) || null;
		n !== ke.current && (ge.setPositionReference(n), ke.current = n);
	}, [
		_,
		ge,
		P,
		F
	]), c.useEffect(() => {
		if (!_) return;
		let e = F.current;
		typeof e != "function" && zs(e) && e.current !== ke.current && (ge.setPositionReference(e.current), ke.current = e.current);
	}, [
		_,
		ge,
		P,
		F
	]), c.useEffect(() => {
		if (h && _ && J.reference && J.floating) return Na(J.reference, J.floating, be, he);
	}, [
		h,
		_,
		J,
		be,
		he
	]);
	let Ae = pn(xe), je = Fs(i, Ae, L), Me = mn(xe) || "center", Ne = !!ye.hide?.referenceHidden;
	E(() => {
		S && _ && Ce && (Ae !== ee || B && Me !== te) && z(xe);
	}, [
		S,
		B,
		_,
		Ce,
		xe,
		Ae,
		Me,
		ee,
		te
	]);
	let Pe = c.useMemo(() => ({
		position: "absolute",
		top: ye.arrow?.y,
		left: ye.arrow?.x
	}), [ye.arrow]), Fe = ye.arrow?.centerOffset !== 0;
	return c.useMemo(() => ({
		positionerStyles: Oe,
		arrowStyles: Pe,
		arrowRef: oe,
		arrowUncentered: Fe,
		side: je,
		align: Me,
		physicalSide: Ae,
		anchorHidden: Ne,
		refs: ge,
		context: Se,
		isPositioned: Ce,
		update: be
	}), [
		Oe,
		Pe,
		oe,
		Fe,
		je,
		Me,
		Ae,
		Ne,
		ge,
		Se,
		Ce,
		be
	]);
}
function zs(e) {
	return e != null && "current" in e;
}
// node_modules/@base-ui/react/select/positioner/SelectPositionerContext.mjs
var Bs = /*#__PURE__*/ c.createContext(void 0);
function Vs() {
	let e = c.useContext(Bs);
	if (!e) throw Error(I(59));
	return e;
}
// node_modules/@base-ui/react/utils/InternalBackdrop.mjs
var Hs = /*#__PURE__*/ c.forwardRef(function(e, t) {
	let { cutout: n, ...r } = e, i;
	if (n) {
		let e = n.getBoundingClientRect();
		i = `polygon(0% 0%,100% 0%,100% 100%,0% 100%,0% 0%,${e.left}px ${e.top}px,${e.left}px ${e.bottom}px,${e.right}px ${e.bottom}px,${e.right}px ${e.top}px,${e.left}px ${e.top}px)`;
	}
	return /*#__PURE__*/ (0, x.jsx)("div", {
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
function Us(e, t) {
	e && Object.assign(e.style, t);
}
var Ws = {
	position: "relative",
	maxHeight: "100%",
	overflowX: "hidden",
	overflowY: "auto"
};
// node_modules/@base-ui/react/internals/getDisabledMountTransitionStyles.mjs
function Gs(e) {
	return e === "starting" ? ei : ue;
}
// node_modules/@base-ui/react/utils/usePositioner.mjs
function Ks(e, t, { styles: n, transitionStatus: r, props: i, refs: a, hidden: o, inert: s = !1 }) {
	let c = { ...n };
	return s && (c.pointerEvents = "none"), qr("div", e, {
		state: t,
		ref: a,
		props: [
			{
				role: "presentation",
				hidden: o,
				style: c
			},
			Gs(r),
			i
		],
		stateAttributesMapping: Lt
	});
}
// node_modules/@base-ui/utils/useScrollLock.mjs
var qs = {}, Js = {}, Ys = "";
function Xs(e, t) {
	return ve(e) ? e : t;
}
function Zs(e, t, n) {
	return /hidden|clip/.test(e.getComputedStyle(Xs(t, n)).overflowY);
}
function Qs(e) {
	if (typeof document > "u") return !1;
	let t = Ie(e);
	return q(t).innerWidth - t.documentElement.clientWidth > 0;
}
function $s(e) {
	if (!(typeof CSS < "u" && CSS.supports && CSS.supports("scrollbar-gutter", "stable")) || typeof document > "u") return !1;
	let t = Ie(e), n = t.documentElement, r = t.body, i = Xs(n, r), a = i.style.overflowY, o = n.style.scrollbarGutter;
	n.style.scrollbarGutter = "stable", i.style.overflowY = "scroll";
	let s = i.offsetWidth;
	i.style.overflowY = "hidden";
	let c = i.offsetWidth;
	return i.style.overflowY = a, n.style.scrollbarGutter = o, s === c;
}
function ec(e) {
	let t = Ie(e), n = t.documentElement, r = t.body, i = Xs(n, r), a = {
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
function tc(e) {
	let t = Ie(e), n = t.documentElement, r = t.body, i = q(n), a = 0, o = 0, s = !1, c = Ve.create();
	if (rt && (i.visualViewport?.scale ?? 1) !== 1) return () => {};
	function l() {
		let t = i.getComputedStyle(n), c = i.getComputedStyle(r), l = (t.scrollbarGutter || "").includes("both-edges") ? "stable both-edges" : "stable";
		a = n.scrollTop, o = n.scrollLeft, qs = {
			scrollbarGutter: n.style.scrollbarGutter,
			overflowY: n.style.overflowY,
			overflowX: n.style.overflowX
		}, Ys = n.style.scrollBehavior, Js = {
			position: r.style.position,
			height: r.style.height,
			width: r.style.width,
			boxSizing: r.style.boxSizing,
			overflowY: r.style.overflowY,
			overflowX: r.style.overflowX,
			scrollBehavior: r.style.scrollBehavior
		};
		let u = n.scrollHeight > n.clientHeight, d = n.scrollWidth > n.clientWidth, f = t.overflowY === "scroll" || c.overflowY === "scroll", p = t.overflowX === "scroll" || c.overflowX === "scroll", m = Math.max(0, i.innerWidth - r.clientWidth), h = Math.max(0, i.innerHeight - r.clientHeight), g = parseFloat(c.marginTop) + parseFloat(c.marginBottom), _ = parseFloat(c.marginLeft) + parseFloat(c.marginRight), v = Xs(n, r);
		s = $s(e), s ? (n.style.scrollbarGutter = l, v.style.overflowY = "hidden", v.style.overflowX = "hidden") : (Object.assign(n.style, {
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
		Object.assign(n.style, qs), Object.assign(r.style, Js), s || (n.scrollTop = a, n.scrollLeft = o, n.removeAttribute("data-base-ui-scroll-locked"), n.style.scrollBehavior = Ys);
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
var nc = new class {
	lockCount = 0;
	restore = null;
	timeoutLock = We.create();
	timeoutUnlock = We.create();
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
		let t = Ie(e), n = t.documentElement, r = t.body, i = q(n);
		if (Zs(i, n, r)) {
			let t = new i.MutationObserver(() => {
				Zs(i, n, r) || (t.disconnect(), this.restore = null, this.lock(e));
			}), a = { attributes: !0 };
			t.observe(n, a), t.observe(r, a), this.restore = () => t.disconnect();
			return;
		}
		let a = Qe || !Qs(e);
		this.restore = a ? ec(e) : tc(e);
	}
}();
function rc(e = !0, t = null) {
	E(() => {
		if (e) return nc.acquire(t);
	}, [e, t]);
}
// node_modules/@base-ui/react/utils/useAnchoredPopupScrollLock.mjs
var ic = 20;
function ac(e, t, n, r) {
	let [i, a] = c.useState(!1);
	E(() => {
		if (!e || !t || n == null) {
			a(!1);
			return;
		}
		let r = Ie(n).documentElement.clientWidth, i = n.offsetWidth;
		a(r > 0 && i > 0 && i >= r - ic);
	}, [
		e,
		t,
		n
	]), rc(e && (!t || i), r);
}
// node_modules/@base-ui/react/select/positioner/SelectPositioner.mjs
var oc = { position: "fixed" }, sc = /*#__PURE__*/ c.forwardRef(function(e, t) {
	let { anchor: n, className: r, render: i, positionMethod: a, side: o, align: s, sideOffset: l, alignOffset: u, collisionBoundary: d = "clipping-ancestors", collisionPadding: f, arrowPadding: p, sticky: m, disableAnchorTracking: h, alignItemWithTrigger: g = !0, collisionAvoidance: _ = ti, style: v, ...y } = e, b = $a(), S = eo(), C = b.useState("open"), w = b.useState("mounted"), T = b.useState("modal"), D = b.useState("value"), O = b.useState("openMethod"), k = b.useState("positionerElement"), j = b.useState("triggerElement"), M = b.useState("isItemEqualToValue"), N = b.useState("transitionStatus"), P = c.useRef(null), F = c.useRef(null), [I, L] = c.useState(g), R = w && I && O !== "touch";
	!w && I !== g && L(g), c.useImperativeHandle(b.context.alignItemWithTriggerActiveRef, () => R), ac((R || T) && C, O === "touch", k, j);
	let z = Ls({
		anchor: n,
		floatingRootContext: S,
		positionMethod: a,
		mounted: w,
		side: o,
		sideOffset: l,
		align: s,
		alignOffset: u,
		arrowPadding: p,
		collisionBoundary: d,
		collisionPadding: f,
		sticky: m,
		disableAnchorTracking: h ?? R,
		collisionAvoidance: _,
		keepMounted: !0
	}), B = R ? "none" : z.side, V = R ? oc : z.positionerStyles, H = {
		open: C,
		side: B,
		align: z.align,
		anchorHidden: z.anchorHidden
	};
	E(() => {
		b.set("popupSide", z.side);
	}, [b, z.side]);
	let ee = Ks(e, H, {
		styles: V,
		transitionStatus: N,
		props: y,
		refs: [t, b.useStateSetter("positionerElement")],
		hidden: !w,
		inert: !C
	}), te = c.useRef(0), U = A((e) => {
		if (b.context.valuesRef.current.length === 0) return;
		let t = te.current;
		te.current = e.size;
		let n = Ut(Wt);
		if (t !== 0 && !b.state.multiple && D !== null && bo(b.context.valuesRef.current, D, M) === -1) {
			let e = b.context.initialValueRef.current, t = e != null && bo(b.context.valuesRef.current, e, M) !== -1 ? e : null;
			b.context.setValue(t, n), t === null && (b.set("selectedIndex", null), b.context.selectedItemTextRef.current = null);
		}
		if (t !== 0 && b.state.multiple && Array.isArray(D)) {
			let e = D.filter((e) => bo(b.context.valuesRef.current, e, M) !== -1);
			e.length !== D.length && (b.context.setValue(e, n), e.length === 0 && (b.set("selectedIndex", null), b.context.selectedItemTextRef.current = null));
		}
		if (C && R) {
			b.update({
				scrollUpArrowVisible: !1,
				scrollDownArrowVisible: !1
			});
			let e = { height: "" };
			Us(k, e), Us(b.context.popupRef.current, e);
		}
	}), W = c.useMemo(() => ({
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
	return /*#__PURE__*/ (0, x.jsx)(ms, {
		elementsRef: b.context.listRef,
		labelsRef: b.context.labelsRef,
		onMapChange: U,
		children: /*#__PURE__*/ (0, x.jsxs)(Bs.Provider, {
			value: W,
			children: [w && T && /*#__PURE__*/ (0, x.jsx)(Hs, {
				inert: ds(!C),
				cutout: j
			}), ee]
		})
	});
}), cc = "base-ui-disable-scrollbar", lc = {
	className: cc,
	getElement(e) {
		return /*#__PURE__*/ (0, x.jsx)("style", {
			nonce: e,
			href: cc,
			precedence: "base-ui:low",
			children: `.${cc}{scrollbar-width:none}.${cc}::-webkit-scrollbar{display:none}`
		});
	}
}, uc = /*#__PURE__*/ c.createContext(void 0);
function dc(e) {
	let t = c.useContext(uc);
	if (t === void 0 && !e) throw Error(I(69));
	return t;
}
// node_modules/@base-ui/react/internals/composite/composite.mjs
var fc = "ArrowUp", pc = "ArrowDown", mc = "ArrowLeft", hc = "ArrowRight", gc = "Home", _c = /* @__PURE__ */ new Set([
	fc,
	pc,
	mc,
	hc,
	gc,
	"End"
]), vc = [
	"Shift",
	"Control",
	"Alt",
	"Meta"
];
function yc(e) {
	return J(e) && e.tagName === "INPUT";
}
function bc(e) {
	return !!(yc(e) && e.selectionStart != null || J(e) && e.tagName === "TEXTAREA");
}
function xc(e, t, n, r) {
	if (!e || !t || !t.scrollTo) return;
	let i = e.scrollLeft, a = e.scrollTop, o = e.clientWidth < e.scrollWidth, s = e.clientHeight < e.scrollHeight;
	if (o && r !== "vertical") {
		let r = Sc(e, t, "left"), a = Cc(e), o = Cc(t);
		n === "ltr" && (r + t.offsetWidth + o.scrollMarginRight > e.scrollLeft + e.clientWidth - a.scrollPaddingRight ? i = r + t.offsetWidth + o.scrollMarginRight - e.clientWidth + a.scrollPaddingRight : r - o.scrollMarginLeft < e.scrollLeft + a.scrollPaddingLeft && (i = r - o.scrollMarginLeft - a.scrollPaddingLeft)), n === "rtl" && (r - o.scrollMarginLeft < e.scrollLeft + a.scrollPaddingLeft ? i = r - o.scrollMarginLeft - a.scrollPaddingLeft : r + t.offsetWidth + o.scrollMarginRight > e.scrollLeft + e.clientWidth - a.scrollPaddingRight && (i = r + t.offsetWidth + o.scrollMarginRight - e.clientWidth + a.scrollPaddingRight));
	}
	if (s && r !== "horizontal") {
		let n = Sc(e, t, "top"), r = Cc(e), i = Cc(t);
		n - i.scrollMarginTop < e.scrollTop + r.scrollPaddingTop ? a = n - i.scrollMarginTop - r.scrollPaddingTop : n + t.offsetHeight + i.scrollMarginBottom > e.scrollTop + e.clientHeight - r.scrollPaddingBottom && (a = n + t.offsetHeight + i.scrollMarginBottom - e.clientHeight + r.scrollPaddingBottom);
	}
	e.scrollTo({
		left: i,
		top: a,
		behavior: "auto"
	});
}
function Sc(e, t, n) {
	let r = n === "left" ? "offsetLeft" : "offsetTop", i = 0;
	for (; t.offsetParent && (i += t[r], t.offsetParent !== e);) t = t.offsetParent;
	return i;
}
function Cc(e) {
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
var wc = /*#__PURE__*/ c.createContext(void 0), Tc = { disableStyleElements: !1 };
function Ec() {
	return c.useContext(wc) ?? Tc;
}
// node_modules/@base-ui/react/select/positioner/SelectPositionerCssVars.mjs
var Dc = "--transform-origin", Oc = {
	...Lt,
	...wt
}, kc = /*#__PURE__*/ c.forwardRef(function(e, t) {
	let { render: n, className: r, style: i, finalFocus: a, ...o } = e, s = $a(), l = s.useState("multiple"), u = s.useState("readOnly"), d = s.useState("highlightItemOnHover"), f = eo(), { side: p, align: m, alignItemWithTriggerActive: h, isPositioned: g, setControlledAlignItemWithTrigger: _ } = Vs(), v = dc(!0) != null, y = Cs(), { nonce: b, disableStyleElements: S } = Ec(), C = s.useState("id"), w = s.useState("open"), T = s.useState("openMethod"), D = s.useState("mounted"), O = s.useState("popupProps"), k = s.useState("transitionStatus"), j = s.useState("triggerElement"), M = s.useState("positionerElement"), N = s.useState("listElement"), P = c.useRef(!1), F = c.useRef(!1), I = c.useRef({}), L = He(), R = A((e) => {
		if (!M || !s.context.popupRef.current || !F.current) return;
		let t = M.style.top === "0px", n = M.style.bottom === "0px";
		if (P.current || !h || !t && !n) {
			s.context.handleScrollArrowVisibility(e);
			return;
		}
		let r = Mc(M), i = Nc(M.getBoundingClientRect().height, "y", r), a = Ie(M), o = q(M), c = o.getComputedStyle(M), l = parseFloat(c.marginTop), u = parseFloat(c.marginBottom), d = Ac(o.getComputedStyle(s.context.popupRef.current)), f = Math.min(a.documentElement.clientHeight - l - u, d), p = e.scrollTop, m = jc(e), g = null, _ = (e) => {
			M.style.height = `${e}px`;
		}, v = t ? m - p : p, y = Math.min(i + v, f);
		if (v <= 1) {
			let n = Vo(v, 0, f - i);
			n > 0 && _(i + n), e.scrollTop = t ? m : 0, f - (i + n) <= 1 && (P.current = !0), s.context.handleScrollArrowVisibility(e);
			return;
		}
		f - y > 1 ? g = t ? Infinity : 0 : n && p < m && (g = p - (v - (i + v - f)));
		let b = Math.ceil(y);
		if (b !== 0 && _(b), g != null) {
			let t = Vo(g, 0, jc(e));
			Math.abs(e.scrollTop - t) > 1 && (e.scrollTop = t);
		}
		b >= f - 1 && (P.current = !0), s.context.handleScrollArrowVisibility(e);
	});
	c.useImperativeHandle(s.context.scrollHandlerRef, () => R, [R]), Mi({
		open: w,
		ref: s.context.popupRef,
		onComplete() {
			w && s.context.onOpenChangeComplete(!0);
		}
	});
	let z = {
		open: w,
		transitionStatus: k,
		side: p,
		align: m
	};
	E(() => {
		M && s.context.popupRef.current && !Object.keys(I.current).length && (I.current = {
			top: M.style.top || "0",
			left: M.style.left || "0",
			right: M.style.right,
			height: M.style.height,
			bottom: M.style.bottom,
			minHeight: M.style.minHeight,
			maxHeight: M.style.maxHeight,
			marginTop: M.style.marginTop,
			marginBottom: M.style.marginBottom
		});
	}, [s, M]), E(() => {
		w || h || (F.current = !1, P.current = !1, Us(M, I.current));
	}, [
		w,
		h,
		M
	]), E(() => {
		let e = s.context.popupRef.current;
		if (!w || !j || !M || !e || h && !g || s.state.transitionStatus === "ending") return;
		if (F.current = !0, e.style.removeProperty(Dc), !h) {
			L.request(() => s.context.handleScrollArrowVisibility(N || e));
			return;
		}
		let t = Ic(e);
		try {
			let t = s.context.selectedItemTextRef.current;
			t?.isConnected || (t = !s.select("hasSelectedValue") && s.context.firstItemTextRef.current?.isConnected ? s.context.firstItemTextRef.current : null);
			let n = s.context.valueRef.current, r = q(M), i = r.getComputedStyle(M), a = r.getComputedStyle(e), o = Ie(j), c = Mc(j), l = Pc(j.getBoundingClientRect(), c), u = Pc(M.getBoundingClientRect(), c), f = l.height, p = N || e, m = p.scrollHeight, h = parseFloat(a.borderBottomWidth), g = parseFloat(i.marginTop) || 10, v = parseFloat(i.marginBottom) || 10, b = parseFloat(i.minHeight) || 100, x = Ac(a), S = o.documentElement.clientHeight - g - v, C = o.documentElement.clientWidth, w = S - l.bottom + f, T, E = y === "rtl" ? l.right - u.width : l.left, D = 0;
			if (t && n) {
				let e = Pc(n.getBoundingClientRect(), c);
				T = Pc(t.getBoundingClientRect(), c), E = u.left + (y === "rtl" ? e.right - T.right : e.left - T.left);
				let r = e.top - l.top + e.height / 2;
				D = T.top - u.top + T.height / 2 - r;
			}
			let O = w + D + v + h, k = Math.min(S, O), A = S - g - v, F = O - k, L = C - 5;
			M.style.left = `${Vo(E, 5, L - u.width)}px`, M.style.height = `${k}px`, M.style.maxHeight = "none", M.style.marginTop = `${g}px`, M.style.marginBottom = `${v}px`, e.style.height = "100%";
			let R = jc(p), z = F >= R - 1;
			z && (k = Math.min(S, u.height) - (F - R));
			let B = l.top < 20 || l.bottom > S - 20 || Math.ceil(k) + 1 < Math.min(m, b), V = (r.visualViewport?.scale ?? 1) !== 1 && rt;
			if (B || V) {
				Us(M, I.current), _(!1);
				return;
			}
			let H = Math.max(b, k);
			if (z) {
				let e = Math.max(0, S - O);
				M.style.top = u.height >= A ? "0" : `${e}px`, M.style.height = `${k}px`, p.scrollTop = jc(p);
			} else M.style.bottom = "0", p.scrollTop = F;
			if (T) {
				let t = u.top, n = u.height, r = T.top + T.height / 2, i = Vo(n > 0 ? (r - t) / n * 100 : 50, 0, 100);
				e.style.setProperty(Dc, `50% ${i}%`);
			}
			(H === S || k >= x) && (P.current = !0), s.context.handleScrollArrowVisibility(p), d && s.state.selectedIndex === null && s.state.activeIndex === null && s.context.listRef.current[0] != null && s.set("activeIndex", 0);
		} finally {
			t();
		}
	}, [
		s,
		w,
		M,
		j,
		h,
		_,
		L,
		N,
		d,
		y,
		g
	]), c.useEffect(() => {
		if (!h || !M || !w) return;
		let e = q(M);
		function t(e) {
			s.context.setOpen(!1, Ut(nn, e));
		}
		return Y(e, "resize", t);
	}, [
		s,
		h,
		M,
		w
	]);
	let B = {
		...N ? { role: "presentation" } : {
			role: "listbox",
			"aria-multiselectable": l || void 0,
			"aria-readonly": u || void 0,
			id: `${C}-list`
		},
		onKeyDown(e) {
			v && _c.has(e.key) && e.stopPropagation();
		},
		onScroll(e) {
			N || R(e.currentTarget);
		},
		...h && { style: N ? { height: "100%" } : Ws },
		className: !N && h ? lc.className : void 0
	}, V = qr("div", e, {
		ref: [t, s.context.popupRef],
		state: z,
		stateAttributesMapping: Oc,
		props: [
			O,
			B,
			Gs(k),
			o
		]
	});
	return /*#__PURE__*/ (0, x.jsxs)(c.Fragment, { children: [!S && lc.getElement(b), /*#__PURE__*/ (0, x.jsx)(Si, {
		context: f,
		modal: !1,
		disabled: !D,
		openInteractionType: T,
		returnFocus: a,
		restoreFocus: !0,
		children: V
	})] });
});
function Ac(e) {
	let t = e.maxHeight;
	return t.endsWith("px") && parseFloat(t) || Infinity;
}
function jc(e) {
	return Ho(e.scrollHeight, e.clientHeight);
}
function Mc(e) {
	return Aa.getScale(e);
}
function Nc(e, t, n) {
	return e / n[t];
}
function Pc(e, t) {
	return jn({
		x: Nc(e.x, "x", t),
		y: Nc(e.y, "y", t),
		width: Nc(e.width, "x", t),
		height: Nc(e.height, "y", t)
	});
}
var Fc = [
	["transform", "none"],
	["scale", "1"],
	["translate", "0 0"]
];
function Ic(e) {
	let { style: t } = e, n = {};
	for (let [e, r] of Fc) n[e] = t.getPropertyValue(e), t.setProperty(e, r, "important");
	return () => {
		for (let [e] of Fc) {
			let r = n[e];
			r ? t.setProperty(e, r) : t.removeProperty(e);
		}
	};
}
// node_modules/@base-ui/react/select/list/SelectList.mjs
var Lc = /*#__PURE__*/ c.forwardRef(function(e, t) {
	let { render: n, className: r, style: i, ...a } = e, o = $a(), s = o.useState("multiple"), c = o.useState("readOnly"), { alignItemWithTriggerActive: l } = Vs(), u = o.useState("hasScrollArrows"), d = o.useState("openMethod"), f = {
		id: `${o.useState("id")}-list`,
		role: "listbox",
		"aria-multiselectable": s || void 0,
		"aria-readonly": c || void 0,
		onScroll(e) {
			o.context.scrollHandlerRef.current?.(e.currentTarget);
		},
		...l && { style: Ws },
		className: u && d !== "touch" ? lc.className : void 0
	};
	return qr("div", e, {
		ref: [t, o.useStateSetter("listElement")],
		props: [f, a]
	});
});
// node_modules/@base-ui/react/internals/composite/list/useCompositeListItem.mjs
function Rc(e = {}) {
	let { guess: t, label: n, metadata: r, textRef: i, index: a } = e, { register: o, unregister: s, subscribeMapChange: l, nextIndexRef: u } = ps(), d = c.useRef(-1), [f, p] = c.useState(a == null && t ? () => {
		if (d.current === -1) {
			let e = u.current;
			u.current += 1, d.current = e;
		}
		return d.current;
	} : -1), m = a ?? f, h = c.useRef(null), g = c.useCallback((e) => {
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
	return E(() => {
		if (a == null) return l((e) => {
			let t = h.current ? e.get(h.current)?.index : null;
			t != null && p(t);
		});
	}, [a, l]), {
		ref: g,
		index: m
	};
}
// node_modules/@base-ui/react/select/item/SelectItemContext.mjs
var zc = /*#__PURE__*/ c.createContext(void 0);
function Bc() {
	let e = c.useContext(zc);
	if (!e) throw Error(I(57));
	return e;
}
// node_modules/@base-ui/react/select/item/SelectItem.mjs
var Vc = /*#__PURE__*/ c.memo(/*#__PURE__*/ c.forwardRef(function(e, t) {
	let { render: n, className: r, style: i, value: a = null, label: o, disabled: s = !1, nativeButton: l = !1, ...u } = e, d = c.useRef(null), f = Rc({
		guess: !0,
		label: o,
		textRef: d
	}), p = $a(), { props: m, multiple: h, disabled: g, readOnly: _, isItemEqualToValue: v } = p.useState("itemRoot"), y = g || s, b = p.useState("isActive", f.index), S = p.useState("open"), C = p.useState("isSelected", a), w = p.useState("isSelectedByFocus", f.index), T = f.index, D = c.useRef(null);
	E(() => {
		let e = p.context.valuesRef.current;
		return e[T] = a, () => {
			delete e[T];
		};
	}, [
		T,
		a,
		p
	]), E(() => {
		let e = p.state.value, t = p.state.selectedIndex, n = t, r;
		h && Array.isArray(e) ? (n = Co(T, a, p.context.valuesRef.current, e, v, t), r = n === T, T === t && !r && (p.context.selectedItemTextRef.current = null)) : (r = e !== void 0 && _o(a, e, v), r && (n = T)), p.set("selectedIndex", n), r && d.current && (p.context.selectedItemTextRef.current = d.current);
	}, [
		T,
		h,
		v,
		p,
		a
	]);
	let O = c.useRef("mouse"), k = c.useRef(!1), { getButtonProps: A, buttonRef: j } = es({
		disabled: y,
		focusableWhenDisabled: !0,
		native: l,
		composite: !0
	}), M = {
		disabled: y,
		selected: C,
		highlighted: b
	};
	function N(e) {
		if (g || _) return;
		let t = p.state.value;
		if (h) {
			let n = Array.isArray(t) ? t : [], r = C ? wo(n, a, v) : [...n, a];
			p.context.setValue(r, Ut(qt, e));
		} else p.context.setValue(a, Ut(qt, e)), p.context.setOpen(!1, Ut(qt, e));
	}
	function P() {
		p.context.selectionRef.current.dragY = 0;
	}
	let F = {
		role: "option",
		"aria-selected": C,
		tabIndex: S && b ? 0 : -1,
		onKeyDown(e) {
			p.set("activeIndex", T), e.key === " " && p.context.typingRef.current && e.preventDefault();
		},
		onClick(e) {
			let t = O.current !== "touch", n = e.nativeEvent.pointerType, r = t && ct(e.nativeEvent) && (n !== void 0 || b), i = t && !r && !k.current;
			k.current = !1, y || i || N(e.nativeEvent);
		},
		onPointerEnter(e) {
			O.current = e.pointerType;
		},
		onPointerMove(e) {
			if (e.pointerType === "mouse" && e.buttons === 1) {
				let t = p.context.selectionRef.current;
				t.dragY += e.movementY, t.dragY ** 2 >= 64 && (t.allowUnselectedMouseUp = !0);
			}
		},
		onPointerDown(e) {
			O.current = e.pointerType, k.current = !0, P();
		},
		onMouseUp() {
			if (P(), y || O.current === "touch" || k.current) return;
			let e = !p.context.selectionRef.current.allowSelectedMouseUp && C, t = !p.context.selectionRef.current.allowUnselectedMouseUp && !C;
			e || t || (k.current = !0, D.current?.click(), k.current = !1);
		}
	}, I = qr("div", e, {
		ref: [
			j,
			t,
			f.ref,
			D
		],
		state: M,
		props: [
			m,
			F,
			u,
			A
		]
	}), L = c.useMemo(() => ({
		selected: C,
		index: T,
		textRef: d,
		selectedByFocus: w
	}), [
		C,
		T,
		d,
		w
	]);
	return /*#__PURE__*/ (0, x.jsx)(zc.Provider, {
		value: L,
		children: I
	});
})), Hc = /*#__PURE__*/ c.memo(/*#__PURE__*/ c.forwardRef(function(e, t) {
	let { render: n, className: r, style: i, keepMounted: a, selected: o, ...s } = e, l = c.useRef(null), { transitionStatus: u, setMounted: d } = Di(o), f = qr("span", e, {
		ref: [t, l],
		state: {
			selected: o,
			transitionStatus: u
		},
		props: [{
			"aria-hidden": !0,
			children: "✔️"
		}, s],
		stateAttributesMapping: wt
	});
	return Mi({
		batch: !0,
		enabled: !o,
		open: o,
		ref: l,
		onComplete() {
			o || d(!1);
		}
	}), f;
})), Uc = /*#__PURE__*/ c.forwardRef(function(e, t) {
	let { selected: n } = Bc();
	return e.keepMounted || n ? /*#__PURE__*/ (0, x.jsx)(Hc, {
		...e,
		selected: n,
		ref: t
	}) : null;
}), Wc = /*#__PURE__*/ c.memo(/*#__PURE__*/ c.forwardRef(function(e, t) {
	let { index: n, textRef: r, selectedByFocus: i } = Bc(), a = $a(), { render: o, className: s, style: l, ...u } = e;
	return qr("div", e, {
		ref: [
			c.useCallback((e) => {
				e && (n === 0 && (a.context.firstItemTextRef.current = e), i && (a.context.selectedItemTextRef.current = e));
			}, [
				a,
				n,
				i
			]),
			t,
			r
		],
		props: u
	});
})), Gc = /*#__PURE__*/ c.forwardRef(function(e, t) {
	let { render: n, className: r, style: i, direction: a, keepMounted: o, ...s } = e, c = a === "up", l = $a(), { side: u, scrollDownArrowRef: d, scrollUpArrowRef: f } = Vs(), p = c ? "scrollUpArrowVisible" : "scrollDownArrowVisible", m = l.useState(p), h = l.useState("openMethod"), g = m && h !== "touch", _ = Ge(), v = c ? f : d, { mounted: y, transitionStatus: b, setMounted: x } = Di(g);
	E(() => (l.context.scrollArrowsMountedCountRef.current += 1, l.set("hasScrollArrows", !0), () => {
		l.context.scrollArrowsMountedCountRef.current = Math.max(0, l.context.scrollArrowsMountedCountRef.current - 1), l.context.scrollArrowsMountedCountRef.current === 0 && l.set("hasScrollArrows", !1);
	}), [l]), Mi({
		open: g,
		ref: v,
		onComplete() {
			g || x(!1);
		}
	});
	let S = qr("div", e, {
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
					let n = Ho(e.scrollHeight, e.clientHeight), r = Uo(e.scrollTop, n), i = r === (c ? 0 : n), a = l.context.listRef.current;
					if (r !== e.scrollTop && (e.scrollTop = r), i) _.clear();
					else {
						if (a.length > 0) {
							let t = v.current?.offsetHeight || 0;
							e.scrollTop = Kc(a, c, r, e.clientHeight, t, n);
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
		stateAttributesMapping: wt
	});
	return y || o ? S : null;
});
function Kc(e, t, n, r, i, a) {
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
		return o < t && s ? Uo(s.offsetTop - i, a) : 0;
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
	return c > o && l ? Uo(l.offsetTop + l.offsetHeight - r + i, a) : a;
}
// node_modules/@base-ui/react/select/scroll-down-arrow/SelectScrollDownArrow.mjs
var qc = /*#__PURE__*/ c.forwardRef(function(e, t) {
	return /*#__PURE__*/ (0, x.jsx)(Gc, {
		...e,
		ref: t,
		direction: "down"
	});
}), Jc = /*#__PURE__*/ c.forwardRef(function(e, t) {
	return /*#__PURE__*/ (0, x.jsx)(Gc, {
		...e,
		ref: t,
		direction: "up"
	});
});
// node_modules/clsx/dist/clsx.mjs
function Yc(e) {
	var t, n, r = "";
	if (typeof e == "string" || typeof e == "number") r += e;
	else if (typeof e == "object") {
		if (Array.isArray(e)) {
			var i = e.length;
			for (t = 0; t < i; t++) e[t] && (n = Yc(e[t])) && (r && (r += " "), r += n);
		} else for (n in e) e[n] && (r && (r += " "), r += n);
	}
	return r;
}
function Xc() {
	for (var e, t, n = 0, r = "", i = arguments.length; n < i; n++) (e = arguments[n]) && (t = Yc(e)) && (r && (r += " "), r += t);
	return r;
}
// node_modules/tailwind-merge/dist/bundle-mjs.mjs
var Zc = (e, t) => {
	let n = Array(e.length + t.length);
	for (let t = 0; t < e.length; t++) n[t] = e[t];
	for (let r = 0; r < t.length; r++) n[e.length + r] = t[r];
	return n;
}, Qc = (e, t) => ({
	classGroupId: e,
	validator: t
}), $c = (e = /* @__PURE__ */ new Map(), t = null, n) => ({
	nextPart: e,
	validators: t,
	classGroupId: n
}), el = "-", tl = [], nl = "arbitrary..", rl = (e) => {
	let t = ol(e), { conflictingClassGroups: n, conflictingClassGroupModifiers: r } = e;
	return {
		getClassGroupId: (e) => {
			if (e.startsWith("[") && e.endsWith("]")) return al(e);
			let n = e.split(el);
			return il(n, +(n[0] === "" && n.length > 1), t);
		},
		getConflictingClassGroupIds: (e, t) => {
			if (t) {
				let t = r[e], i = n[e];
				return t ? i ? Zc(i, t) : t : i || tl;
			}
			return n[e] || tl;
		}
	};
}, il = (e, t, n) => {
	if (e.length - t === 0) return n.classGroupId;
	let r = e[t], i = n.nextPart.get(r);
	if (i) {
		let n = il(e, t + 1, i);
		if (n) return n;
	}
	let a = n.validators;
	if (a === null) return;
	let o = t === 0 ? e.join(el) : e.slice(t).join(el), s = a.length;
	for (let e = 0; e < s; e++) {
		let t = a[e];
		if (t.validator(o)) return t.classGroupId;
	}
}, al = (e) => e.slice(1, -1).indexOf(":") === -1 ? void 0 : (() => {
	let t = e.slice(1, -1), n = t.indexOf(":"), r = t.slice(0, n);
	return r ? nl + r : void 0;
})(), ol = (e) => {
	let { theme: t, classGroups: n } = e;
	return sl(n, t);
}, sl = (e, t) => {
	let n = $c();
	for (let r in e) {
		let i = e[r];
		cl(i, n, r, t);
	}
	return n;
}, cl = (e, t, n, r) => {
	let i = e.length;
	for (let a = 0; a < i; a++) {
		let i = e[a];
		ll(i, t, n, r);
	}
}, ll = (e, t, n, r) => {
	typeof e == "string" ? ul(e, t, n) : typeof e == "function" ? dl(e, t, n, r) : fl(e, t, n, r);
}, ul = (e, t, n) => {
	let r = e === "" ? t : pl(t, e);
	r.classGroupId = n;
}, dl = (e, t, n, r) => {
	ml(e) ? cl(e(r), t, n, r) : (t.validators === null && (t.validators = []), t.validators.push(Qc(n, e)));
}, fl = (e, t, n, r) => {
	let i = Object.entries(e), a = i.length;
	for (let e = 0; e < a; e++) {
		let [a, o] = i[e];
		cl(o, pl(t, a), n, r);
	}
}, pl = (e, t) => {
	let n = e, r = t.split(el), i = r.length;
	for (let e = 0; e < i; e++) {
		let t = r[e], i = n.nextPart.get(t);
		i || (i = $c(), n.nextPart.set(t, i)), n = i;
	}
	return n;
}, ml = (e) => "isThemeGetter" in e && e.isThemeGetter === !0, hl = (e) => {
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
}, gl = "!", _l = ":", vl = [], yl = (e, t, n, r, i) => ({
	modifiers: e,
	hasImportantModifier: t,
	baseClassName: n,
	maybePostfixModifierPosition: r,
	isExternal: i
}), bl = (e) => {
	let { prefix: t, experimentalParseClassName: n } = e, r = (e) => {
		let t = [], n = 0, r = 0, i = 0, a, o = e.length;
		for (let s = 0; s < o; s++) {
			let o = e[s];
			if (n === 0 && r === 0) {
				if (o === _l) {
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
		s.endsWith(gl) ? (c = s.slice(0, -1), l = !0) : s.startsWith(gl) && (c = s.slice(1), l = !0);
		let u = a && a > i ? a - i : void 0;
		return yl(t, l, c, u);
	};
	if (t) {
		let e = t + _l, n = r;
		r = (t) => t.startsWith(e) ? n(t.slice(e.length)) : yl(vl, !1, t, void 0, !0);
	}
	if (n) {
		let e = r;
		r = (t) => n({
			className: t,
			parseClassName: e
		});
	}
	return r;
}, xl = (e) => {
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
}, Sl = (e) => ({
	cache: hl(e.cacheSize),
	parseClassName: bl(e),
	sortModifiers: xl(e),
	postfixLookupClassGroupIds: Cl(e),
	...rl(e)
}), Cl = (e) => {
	let t = Object.create(null), n = e.postfixLookupClassGroups;
	if (n) for (let e = 0; e < n.length; e++) t[n[e]] = !0;
	return t;
}, wl = /\s+/, Tl = (e, t) => {
	let { parseClassName: n, getClassGroupId: r, getConflictingClassGroupIds: i, sortModifiers: a, postfixLookupClassGroupIds: o } = t, s = [], c = e.trim().split(wl), l = "";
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
		let _ = d.length === 0 ? "" : d.length === 1 ? d[0] : a(d).join(":"), v = f ? _ + gl : _, y = v + g;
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
}, El = (...e) => {
	let t = 0, n, r, i = "";
	for (; t < e.length;) (n = e[t++]) && (r = Dl(n)) && (i && (i += " "), i += r);
	return i;
}, Dl = (e) => {
	if (typeof e == "string") return e;
	let t, n = "";
	for (let r = 0; r < e.length; r++) e[r] && (t = Dl(e[r])) && (n && (n += " "), n += t);
	return n;
}, Ol = (e, ...t) => {
	let n, r, i, a, o = (o) => (n = Sl(t.reduce((e, t) => t(e), e())), r = n.cache.get, i = n.cache.set, a = s, s(o)), s = (e) => {
		let t = r(e);
		if (t) return t;
		let a = Tl(e, n);
		return i(e, a), a;
	};
	return a = o, (...e) => a(El(...e));
}, kl = [], Al = (e) => {
	let t = (t) => t[e] || kl;
	return t.isThemeGetter = !0, t.themeKey = e, t;
}, jl = /^\[(?:(\w[\w-]*):)?(.+)\]$/i, Ml = /^\((?:(\w[\w-]*):)?(.+)\)$/i, Nl = /^\d+(?:\.\d+)?\/\d+(?:\.\d+)?$/, Pl = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/, Fl = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/, Il = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix|color|light-dark)\(.+\)$/, Ll = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/, Rl = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/, zl = (e) => Nl.test(e), Z = (e) => !!e && !Number.isNaN(Number(e)), Bl = (e) => !!e && Number.isInteger(Number(e)), Vl = (e) => e.endsWith("%") && Z(e.slice(0, -1)), Hl = (e) => Pl.test(e), Ul = () => !0, Wl = (e) => Fl.test(e) && !Il.test(e), Gl = () => !1, Kl = (e) => Ll.test(e), ql = (e) => Rl.test(e), Jl = (e) => !Q(e) && !$(e), Yl = (e) => e.startsWith("@container") && (e[10] === "/" && e[11] !== void 0 || e[11] === "s" && e[16] !== void 0 && e.startsWith("-size/", 10) || e[11] === "n" && e[18] !== void 0 && e.startsWith("-normal/", 10)), Xl = (e) => du(e, hu, Gl), Q = (e) => jl.test(e), Zl = (e) => du(e, gu, Wl), Ql = (e) => du(e, _u, Z), $l = (e) => du(e, yu, Ul), eu = (e) => du(e, vu, Gl), tu = (e) => du(e, pu, Gl), nu = (e) => du(e, mu, ql), ru = (e) => du(e, bu, Kl), $ = (e) => Ml.test(e), iu = (e) => fu(e, gu), au = (e) => fu(e, vu), ou = (e) => fu(e, pu), su = (e) => fu(e, hu), cu = (e) => fu(e, mu), lu = (e) => fu(e, bu, !0), uu = (e) => fu(e, yu, !0), du = (e, t, n) => {
	let r = jl.exec(e);
	return r ? r[1] ? t(r[1]) : n(r[2]) : !1;
}, fu = (e, t, n = !1) => {
	let r = Ml.exec(e);
	return r ? r[1] ? t(r[1]) : n : !1;
}, pu = (e) => e === "position" || e === "percentage", mu = (e) => e === "image" || e === "url", hu = (e) => e === "length" || e === "size" || e === "bg-size", gu = (e) => e === "length", _u = (e) => e === "number", vu = (e) => e === "family-name", yu = (e) => e === "number" || e === "weight", bu = (e) => e === "shadow", xu = /*#__PURE__*/ Ol(() => {
	let e = Al("color"), t = Al("font"), n = Al("text"), r = Al("font-weight"), i = Al("tracking"), a = Al("leading"), o = Al("breakpoint"), s = Al("container"), c = Al("spacing"), l = Al("radius"), u = Al("shadow"), d = Al("inset-shadow"), f = Al("text-shadow"), p = Al("drop-shadow"), m = Al("blur"), h = Al("perspective"), g = Al("aspect"), _ = Al("ease"), v = Al("animate"), y = () => [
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
		zl,
		"full",
		"auto",
		...w()
	], E = () => [
		Bl,
		"none",
		"subgrid",
		$,
		Q
	], D = () => [
		"auto",
		{ span: [
			"full",
			Bl,
			$,
			Q
		] },
		Bl,
		$,
		Q
	], O = () => [
		Bl,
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
		zl,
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
		zl,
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
		zl,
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
		ou,
		tu,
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
		su,
		Xl,
		{ size: [$, Q] }
	], B = () => [
		Vl,
		iu,
		Zl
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
		iu,
		Zl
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
		Vl,
		ou,
		tu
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
		zl,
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
			blur: [Hl],
			breakpoint: [Hl],
			color: [Ul],
			container: [Hl],
			"drop-shadow": [Hl],
			ease: [
				"in",
				"out",
				"in-out"
			],
			font: [Jl],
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
			"inset-shadow": [Hl],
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
			radius: [Hl],
			shadow: [Hl],
			spacing: ["px", Z],
			text: [Hl],
			"text-shadow": [Hl],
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
				zl,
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
			"container-named": [Yl],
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
				Bl,
				"auto",
				$,
				Q
			] }],
			basis: [{ basis: [
				zl,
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
				zl,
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
				Bl,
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
				iu,
				Zl
			] }],
			"font-smoothing": ["antialiased", "subpixel-antialiased"],
			"font-style": ["italic", "not-italic"],
			"font-weight": [{ font: [
				r,
				uu,
				$l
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
				Vl,
				Q
			] }],
			"font-family": [{ font: [
				au,
				eu,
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
				Ql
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
				Zl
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
				Bl,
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
						Bl,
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
						Bl,
						$,
						Q
					]
				},
				cu,
				nu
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
				iu,
				Zl
			] }],
			"outline-color": [{ outline: I() }],
			shadow: [{ shadow: [
				"",
				"inner",
				"none",
				u,
				lu,
				ru
			] }],
			"shadow-color": [{ shadow: I() }],
			"inset-shadow": [{ "inset-shadow": [
				"none",
				d,
				lu,
				ru
			] }],
			"inset-shadow-color": [{ "inset-shadow": I() }],
			"ring-w": [{ ring: H() }],
			"ring-w-inset": ["ring-inset"],
			"ring-color": [{ ring: I() }],
			"ring-offset-w": [{ "ring-offset": [Z, Zl] }],
			"ring-offset-color": [{ "ring-offset": I() }],
			"inset-ring-w": [{ "inset-ring": H() }],
			"inset-ring-color": [{ "inset-ring": I() }],
			"text-shadow": [{ "text-shadow": [
				"none",
				f,
				lu,
				ru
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
				lu,
				ru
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
				Bl,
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
				iu,
				Zl,
				Ql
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
function Su(...e) {
	return xu(Xc(e));
}
// src/components/ui/select.tsx
var Cu = Wo;
function wu({ className: e, ...t }) {
	return /* @__PURE__ */ (0, x.jsx)(cs, {
		"data-slot": "select-value",
		className: Su("flex flex-1 text-left", e),
		...t
	});
}
function Tu({ className: e, size: t = "default", children: n, ...r }) {
	return /* @__PURE__ */ (0, x.jsxs)(os, {
		"data-slot": "select-trigger",
		"data-size": t,
		className: Su("flex w-fit items-center justify-between gap-1.5 rounded-lg border border-input bg-transparent py-2 pr-2 pl-2.5 text-sm whitespace-nowrap transition-colors outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 data-placeholder:text-muted-foreground data-[size=default]:h-8 data-[size=sm]:h-7 data-[size=sm]:rounded-[min(var(--radius-md),10px)] *:data-[slot=select-value]:line-clamp-1 *:data-[slot=select-value]:flex *:data-[slot=select-value]:items-center *:data-[slot=select-value]:gap-1.5 dark:bg-input/30 dark:hover:bg-input/50 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4", e),
		...r,
		children: [n, /* @__PURE__ */ (0, x.jsx)(ls, { render: /* @__PURE__ */ (0, x.jsx)(a, { className: "pointer-events-none size-4 text-muted-foreground" }) })]
	});
}
function Eu({ className: e, children: t, side: n = "bottom", sideOffset: r = 4, align: i = "center", alignOffset: a = 0, alignItemWithTrigger: o = !0, portalContainer: s, positionerClassName: c, ...l }) {
	return /* @__PURE__ */ (0, x.jsx)(us, {
		container: s,
		children: /* @__PURE__ */ (0, x.jsx)(sc, {
			side: n,
			sideOffset: r,
			align: i,
			alignOffset: a,
			alignItemWithTrigger: o,
			className: Su("isolate z-50", c),
			children: /* @__PURE__ */ (0, x.jsxs)(kc, {
				"data-slot": "select-content",
				"data-align-trigger": o,
				className: Su("relative isolate z-50 max-h-(--available-height) w-(--anchor-width) min-w-36 origin-(--transform-origin) overflow-x-hidden overflow-y-auto rounded-lg bg-popover text-popover-foreground shadow-md ring-1 ring-foreground/10 duration-100 data-[align-trigger=true]:animate-none data-[side=bottom]:slide-in-from-top-2 data-[side=inline-end]:slide-in-from-left-2 data-[side=inline-start]:slide-in-from-right-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95", e),
				...l,
				children: [
					/* @__PURE__ */ (0, x.jsx)(Ou, {}),
					/* @__PURE__ */ (0, x.jsx)(Lc, { children: t }),
					/* @__PURE__ */ (0, x.jsx)(ku, {})
				]
			})
		})
	});
}
function Du({ className: e, children: t, ...n }) {
	return /* @__PURE__ */ (0, x.jsxs)(Vc, {
		"data-slot": "select-item",
		className: Su("relative flex w-full cursor-default items-center gap-1.5 rounded-md py-1 pr-8 pl-1.5 text-sm outline-hidden select-none focus:bg-accent focus:text-accent-foreground not-data-[variant=destructive]:focus:**:text-accent-foreground data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 *:[span]:last:flex *:[span]:last:items-center *:[span]:last:gap-2", e),
		...n,
		children: [/* @__PURE__ */ (0, x.jsx)(Wc, {
			className: "flex flex-1 shrink-0 gap-2 whitespace-nowrap",
			children: t
		}), /* @__PURE__ */ (0, x.jsx)(Uc, {
			render: /* @__PURE__ */ (0, x.jsx)("span", { className: "pointer-events-none absolute right-2 flex size-4 items-center justify-center" }),
			children: /* @__PURE__ */ (0, x.jsx)(o, { className: "pointer-events-none" })
		})]
	});
}
function Ou({ className: e, ...t }) {
	return /* @__PURE__ */ (0, x.jsx)(Jc, {
		"data-slot": "select-scroll-up-button",
		className: Su("top-0 z-10 flex w-full cursor-default items-center justify-center bg-popover py-1 [&_svg:not([class*='size-'])]:size-4", e),
		...t,
		children: /* @__PURE__ */ (0, x.jsx)(s, {})
	});
}
function ku({ className: e, ...t }) {
	return /* @__PURE__ */ (0, x.jsx)(qc, {
		"data-slot": "select-scroll-down-button",
		className: Su("bottom-0 z-10 flex w-full cursor-default items-center justify-center bg-popover py-1 [&_svg:not([class*='size-'])]:size-4", e),
		...t,
		children: /* @__PURE__ */ (0, x.jsx)(a, {})
	});
}
export { Qt as A, ue as B, uo as C, Nn as D, Pn as E, ft as F, w as G, A as H, X as I, m as K, mt as L, $t as M, Wt as N, Mn as O, Ut as P, Ie as R, Zo as S, In as T, E as U, I as V, T as W, xc as _, wu as a, es as b, Rc as c, hc as d, fc as f, bc as g, vc as h, Tu as i, en as j, Ln as k, pc as l, gc as m, Eu as n, Su as o, _c as p, Du as r, Xc as s, Cu as t, mc as u, Cs as v, qr as w, Xo as x, ms as y, le as z };
