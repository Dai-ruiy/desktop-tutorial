import { F as e, N as t, P as n, t as r } from "./jsx-runtime-CgoqkWF3.js";
import { n as i } from "./client-DSNqj2vp.js";
import { t as a } from "./createLucideIcon-COt9KUrW.js";
// node_modules/lucide-react/dist/esm/icons/check.mjs
var o = {
	name: "check",
	size: 24,
	node: [["path", {
		d: "M20 6 9 17l-5-5",
		key: "1gmf2c"
	}]]
};
o.node;
var s = a(o), c = {
	name: "chevron-down",
	size: 24,
	node: [["path", {
		d: "m6 9 6 6 6-6",
		key: "qrunsl"
	}]]
};
c.node;
var l = a(c), u = {
	name: "chevron-up",
	size: 24,
	node: [["path", {
		d: "m18 15-6-6-6 6",
		key: "153udz"
	}]]
};
u.node;
var d = a(u), f = /* @__PURE__ */ e(t(), 1), p = {
	clipPath: "inset(50%)",
	overflow: "hidden",
	whiteSpace: "nowrap",
	border: 0,
	padding: 0,
	width: 1,
	height: 1,
	margin: -1
}, m = {
	...p,
	position: "fixed",
	margin: 0,
	top: 0,
	left: 0
}, h = {
	...p,
	position: "absolute"
}, g = {};
function _(e, t) {
	let n = f.useRef(g);
	return n.current === g && (n.current = e(t)), n;
}
// node_modules/@base-ui/utils/useMergedRefs.mjs
function v(e, t, n, r) {
	let i = _(b).current;
	return x(i, e, t, n, r) && C(i, [
		e,
		t,
		n,
		r
	]), i.callback;
}
function y(e) {
	let t = _(b).current;
	return S(t, e) && C(t, e), t.callback;
}
function b() {
	return {
		callback: null,
		cleanup: null,
		refs: []
	};
}
function x(e, t, n, r, i) {
	return e.refs[0] !== t || e.refs[1] !== n || e.refs[2] !== r || e.refs[3] !== i;
}
function S(e, t) {
	return e.refs.length !== t.length || e.refs.some((e, n) => e !== t[n]);
}
function C(e, t) {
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
var w = /* @__PURE__ */ e(i(), 1), T = r();
function E(e) {
	let t = f.useRef(!0);
	t.current && (t.current = !1, e());
}
// node_modules/@base-ui/utils/usePreviousValue.mjs
function D(e) {
	let [t, n] = f.useState({
		current: e,
		previous: null
	});
	return Object.is(e, t.current) || n({
		current: e,
		previous: t.current
	}), t.previous;
}
// node_modules/@base-ui/utils/isElementDisabled.mjs
function O(e) {
	return e == null || e.hasAttribute("disabled") || e.getAttribute("aria-disabled") === "true";
}
// node_modules/@base-ui/utils/useControlled.mjs
function k({ controlled: e, default: t, name: n, state: r = "value" }) {
	let { current: i } = f.useRef(e !== void 0), [a, o] = f.useState(() => t);
	return [i && e !== void 0 ? e : a, f.useCallback((e) => {
		i || o(e);
	}, [])];
}
var A = typeof document < "u" ? f.useLayoutEffect : () => {}, j = { ...f }, M = j.useInsertionEffect, N = M && M !== j.useLayoutEffect ? M : (e) => e();
function P(e) {
	let t = _(F).current;
	return t.next = e, N(t.effect), t.trampoline;
}
function F() {
	let e = {
		next: void 0,
		callback: I,
		trampoline: (...t) => e.callback?.(...t),
		effect: () => {
			e.callback = e.next;
		}
	};
	return e;
}
function I() {}
// node_modules/@base-ui/utils/useValueAsRef.mjs
function L(e) {
	let t = _(R, e).current;
	return t.next = e, A(t.effect), t;
}
function R(e) {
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
function z(e, t) {
	return function(n, ...r) {
		let i = new URL(e);
		return i.searchParams.set("code", n.toString()), r.forEach((e) => i.searchParams.append("args[]", e)), `${t} error #${n}; visit ${i} for the full message.`;
	};
}
var B = z("https://base-ui.com/production-error", "Base UI"), V = /* @__PURE__ */ n(((e) => {
	var n = t();
	function r(e, t) {
		return e === t && (e !== 0 || 1 / e == 1 / t) || e !== e && t !== t;
	}
	var i = typeof Object.is == "function" ? Object.is : r, a = n.useState, o = n.useEffect, s = n.useLayoutEffect, c = n.useDebugValue;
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
	e.useSyncExternalStore = n.useSyncExternalStore === void 0 ? f : n.useSyncExternalStore;
})), H = /* @__PURE__ */ n(((e, t) => {
	t.exports = V();
})), ee = /* @__PURE__ */ n(((e) => {
	var n = t(), r = H();
	function i(e, t) {
		return e === t && (e !== 0 || 1 / e == 1 / t) || e !== e && t !== t;
	}
	var a = typeof Object.is == "function" ? Object.is : i, o = r.useSyncExternalStore, s = n.useRef, c = n.useEffect, l = n.useMemo, u = n.useDebugValue;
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
})), te = /* @__PURE__ */ n(((e, t) => {
	t.exports = ee();
})), U = H(), W = te(), ne = 19;
function re(e) {
	return ne >= e;
}
// node_modules/@base-ui/utils/fastHooks.mjs
var ie = [], ae = void 0;
function G() {
	return ae;
}
function oe(e) {
	ie.push(e);
}
// node_modules/@base-ui/utils/store/useStore.mjs
var se = re(19) ? ue : de;
function ce(e, t, n, r, i) {
	return se(e, t, n, r, i);
}
function le(e, t, n, r, i) {
	let a = f.useCallback(() => t(e.getSnapshot(), n, r, i), [
		e,
		t,
		n,
		r,
		i
	]);
	return (0, U.useSyncExternalStore)(e.subscribe, a, a);
}
oe({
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
		}), (0, U.useSyncExternalStore)(e.subscribe, e.getSnapshot, e.getSnapshot));
	}
});
function ue(e, t, n, r, i) {
	let a = G();
	if (!a) return le(e, t, n, r, i);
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
function de(e, t, n, r, i) {
	return (0, W.useSyncExternalStoreWithSelector)(e.subscribe, e.getSnapshot, e.getSnapshot, (e) => t(e, n, r, i));
}
// node_modules/@base-ui/utils/store/Store.mjs
var fe = class {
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
		return ce(this, e, t, n, r);
	}
};
// node_modules/@base-ui/utils/empty.mjs
function K() {}
var pe = Object.freeze([]), me = Object.freeze({}), he = class extends fe {
	constructor(e, t = {}, n) {
		super(e), this.context = t, this.selectors = n;
	}
	useSyncedValue(e, t) {
		f.useDebugValue(e);
		let n = this;
		A(() => {
			n.state[e] !== t && n.set(e, t);
		}, [
			n,
			e,
			t
		]);
	}
	useSyncedValueWithCleanup(e, t) {
		let n = this;
		A(() => (n.state[e] !== t && n.set(e, t), () => {
			n.set(e, void 0);
		}), [
			n,
			e,
			t
		]);
	}
	useSyncedValues(e) {
		let t = this;
		A(() => {
			t.update(e);
		}, [t, ...Object.values(e)]);
	}
	useControlledProp(e, t) {
		f.useDebugValue(e);
		let n = this, r = t !== void 0;
		A(() => {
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
		return f.useDebugValue(e), ce(this, this.selectors[e], t, n, r);
	}
	useContextCallback(e, t) {
		f.useDebugValue(e);
		let n = P(t ?? K);
		this.context[e] = n;
	}
	useStateSetter(e) {
		let t = f.useRef(void 0);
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
function _e(e) {
	return ye(e) ? (e.nodeName || "").toLowerCase() : "#document";
}
function q(e) {
	var t;
	return (e == null || (t = e.ownerDocument) == null ? void 0 : t.defaultView) || window;
}
function ve(e) {
	return ((ye(e) ? e.ownerDocument : e.document) || window.document)?.documentElement;
}
function ye(e) {
	return ge() ? e instanceof Node || e instanceof q(e).Node : !1;
}
function be(e) {
	return ge() ? e instanceof Element || e instanceof q(e).Element : !1;
}
function J(e) {
	return ge() ? e instanceof HTMLElement || e instanceof q(e).HTMLElement : !1;
}
function xe(e) {
	return !ge() || typeof ShadowRoot > "u" ? !1 : e instanceof ShadowRoot || e instanceof q(e).ShadowRoot;
}
function Se(e) {
	let { overflow: t, overflowX: n, overflowY: r, display: i } = Ne(e);
	return /auto|scroll|overlay|hidden|clip/.test(t + r + n) && i !== "inline" && i !== "contents";
}
function Ce(e) {
	return /^(table|td|th)$/.test(_e(e));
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
	for (; J(t) && !Me(t);) {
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
	return /^(html|body|#document)$/.test(_e(e));
}
function Ne(e) {
	return q(e).getComputedStyle(e);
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
	if (_e(e) === "html") return e;
	let t = e.assignedSlot || e.parentNode || xe(e) && e.host || ve(e);
	return xe(t) ? t.host : t;
}
function Ie(e) {
	let t = Fe(e);
	return Me(t) ? (e.ownerDocument || e).body : J(t) && Se(t) ? t : Ie(t);
}
function Le(e, t, n) {
	t === void 0 && (t = []), n === void 0 && (n = !0);
	let r = Ie(e), i = r === e.ownerDocument?.body, a = q(r);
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
function Y(e) {
	return e?.ownerDocument || document;
}
// node_modules/@base-ui/utils/addEventListener.mjs
function Be(e, t, n, r) {
	return e.addEventListener(t, n, r), () => {
		e.removeEventListener(t, n, r);
	};
}
// node_modules/@base-ui/utils/useForcedRerendering.mjs
function Ve() {
	let [, e] = f.useState({});
	return f.useCallback(() => {
		e({});
	}, []);
}
// node_modules/@base-ui/utils/useOnMount.mjs
function He(e) {
	f.useEffect(e, pe);
}
// node_modules/@base-ui/utils/useAnimationFrame.mjs
var Ue = null;
globalThis.requestAnimationFrame;
var We = new class {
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
}(), Ge = class e {
	static create() {
		return new e();
	}
	static request(e) {
		return We.request(e);
	}
	static cancel(e) {
		return We.cancel(e);
	}
	currentId = Ue;
	request(e) {
		this.cancel(), this.currentId = We.request(() => {
			this.currentId = Ue, e();
		});
	}
	cancel = () => {
		this.currentId !== Ue && (We.cancel(this.currentId), this.currentId = Ue);
	};
	disposeEffect = () => this.cancel;
};
function Ke() {
	let e = _(Ge.create).current;
	return He(e.disposeEffect), e;
}
// node_modules/@base-ui/utils/useTimeout.mjs
var qe = 0, Je = class e {
	static create() {
		return new e();
	}
	currentId = qe;
	start(e, t) {
		this.clear(), this.currentId = setTimeout(() => {
			this.currentId = qe, t();
		}, e);
	}
	isStarted() {
		return this.currentId !== qe;
	}
	clear = () => {
		this.currentId !== qe && (clearTimeout(this.currentId), this.currentId = qe);
	};
	disposeEffect = () => this.clear;
};
function Ye() {
	let e = _(Je.create).current;
	return He(e.disposeEffect), e;
}
// node_modules/@base-ui/utils/platform/shared.mjs
function Xe() {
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
var { userAgent: Ze, platform: Qe, maxTouchPoints: $e } = Xe(), et = Ze.toLowerCase(), tt = Qe.toLowerCase(), nt = /^i(os$|p)/.test(tt) || tt === "macintel" && $e > 1, rt = "android", it = tt === rt || et.includes(rt), at = !nt && tt.startsWith("mac");
tt.startsWith("win"), !it && /^(linux|chrome os)/.test(tt);
var ot = at || nt, st = typeof CSS < "u" && !!CSS.supports?.("-webkit-backdrop-filter:none");
!st && et.includes("firefox"), !st && et.includes("chrom");
// node_modules/@base-ui/utils/platform/screen-reader.mjs
var ct = ot, lt = /jsdom|happydom/.test(et);
// node_modules/@base-ui/react/floating-ui-react/utils/event.mjs
function ut(e) {
	e.preventDefault(), e.stopPropagation();
}
function dt(e) {
	return "nativeEvent" in e;
}
function ft(e) {
	return e.pointerType === "" && e.isTrusted ? !0 : it && e.pointerType ? e.type === "click" && e.buttons === 1 : e.detail === 0 && !e.pointerType;
}
function pt(e) {
	return lt ? !1 : !it && e.width === 0 && e.height === 0 || e.type === "pointerdown" && e.width === 1 && e.height === 1 && e.pressure === 0 && e.detail === 0 && e.pointerType === "mouse" && (it || e.buttons === 0) || e.width < 1 && e.height < 1 && e.pressure === 0 && e.detail === 0 && e.pointerType === "touch";
}
function mt(e, t) {
	let n = ["mouse", "pen"];
	return t || n.push("", void 0), n.includes(e);
}
function ht(e) {
	let t = e.type;
	return t === "click" || t === "mousedown" || t === "keydown" || t === "keyup";
}
// node_modules/@base-ui/utils/shadowDom.mjs
function gt(e) {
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
function _t(e, t) {
	let n = e;
	for (; n;) {
		if (be(n) && n.matches(t)) return n;
		n = n.assignedSlot ?? n.parentNode ?? (xe(n) ? n.host : null);
	}
	return null;
}
function vt(e) {
	return "composedPath" in e ? e.composedPath()[0] ?? e.target : e.target;
}
// node_modules/@base-ui/react/floating-ui-react/utils/constants.mjs
var yt = "data-base-ui-focusable", bt = "ArrowLeft", xt = "ArrowRight", St = "ArrowUp", Ct = "ArrowDown", wt = "data-starting-style", Tt = "data-ending-style", Et = { [wt]: "" }, Dt = { [Tt]: "" }, Ot = { transitionStatus(e) {
	return e === "starting" ? Et : e === "ending" ? Dt : null;
} }, kt = "data-open", At = "data-closed", jt = "data-anchor-hidden", Mt = "data-popup-open", Nt = "data-pressed", Pt = { [Mt]: "" }, Ft = {
	[Mt]: "",
	[Nt]: ""
}, It = { [kt]: "" }, Lt = { [At]: "" }, Rt = { [jt]: "" }, zt = { open(e) {
	return e ? Pt : null;
} }, Bt = { open(e) {
	return e ? Ft : null;
} }, Vt = {
	open(e) {
		return e ? It : Lt;
	},
	anchorHidden(e) {
		return e ? Rt : null;
	}
};
({
	...Vt,
	...Ot
});
// node_modules/@base-ui/react/floating-ui-react/utils/element.mjs
function Ht(e, t) {
	if (t == null) return !1;
	if ("composedPath" in e) return e.composedPath().includes(t);
	let n = e;
	return n.target != null && t.contains(n.target);
}
function Ut(e) {
	return e.matches("html,body");
}
function Wt(e) {
	return J(e) && e.matches("input:not([type='hidden']):not([disabled]),[contenteditable]:not([contenteditable='false']),textarea:not([disabled])");
}
function Gt(e) {
	return e ? e.getAttribute("role") === "combobox" && Wt(e) : !1;
}
function Kt(e) {
	return e ? e.hasAttribute("data-base-ui-focusable") ? e : e.querySelector("[data-base-ui-focusable]") || e : null;
}
// node_modules/@base-ui/react/internals/createBaseUIEventDetails.mjs
function qt(e, t, n, r) {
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
var Jt = "none", Yt = "trigger-press", Xt = "outside-press", Zt = "item-press", Qt = "focus-out", $t = "escape-key", en = "list-navigation", tn = "cancel-open", nn = "disabled", rn = "missing", an = "initial", on = "imperative-action", sn = "window-resize", cn = /*#__PURE__*/ f.forwardRef(function(e, t) {
	let [n, r] = f.useState();
	A(() => {
		ct && st && r("button");
	}, []);
	let i = {
		tabIndex: 0,
		role: n
	};
	return /*#__PURE__*/ (0, T.jsx)("span", {
		...e,
		ref: t,
		style: m,
		"aria-hidden": !n || void 0,
		...i,
		"data-base-ui-focus-guard": ""
	});
}), ln = Math.min, un = Math.max, dn = Math.round, fn = Math.floor, pn = (e) => ({
	x: e,
	y: e
}), mn = {
	left: "right",
	right: "left",
	bottom: "top",
	top: "bottom"
};
function hn(e, t, n) {
	return un(e, ln(t, n));
}
function gn(e, t) {
	return typeof e == "function" ? e(t) : e;
}
function _n(e) {
	return e.split("-")[0];
}
function vn(e) {
	return e.split("-")[1];
}
function yn(e) {
	return e === "x" ? "y" : "x";
}
function bn(e) {
	return e === "y" ? "height" : "width";
}
function xn(e) {
	let t = e[0];
	return t === "t" || t === "b" ? "y" : "x";
}
function Sn(e) {
	return yn(xn(e));
}
function Cn(e, t, n) {
	n === void 0 && (n = !1);
	let r = vn(e), i = Sn(e), a = bn(i), o = i === "x" ? r === (n ? "end" : "start") ? "right" : "left" : r === "start" ? "bottom" : "top";
	return t.reference[a] > t.floating[a] && (o = Mn(o)), [o, Mn(o)];
}
function wn(e) {
	let t = Mn(e);
	return [
		Tn(e),
		t,
		Tn(t)
	];
}
function Tn(e) {
	return e.includes("start") ? e.replace("start", "end") : e.replace("end", "start");
}
var En = ["left", "right"], Dn = ["right", "left"], On = ["top", "bottom"], kn = ["bottom", "top"];
function An(e, t, n) {
	switch (e) {
		case "top":
		case "bottom": return n ? t ? Dn : En : t ? En : Dn;
		case "left":
		case "right": return t ? On : kn;
		default: return [];
	}
}
function jn(e, t, n, r) {
	let i = vn(e), a = An(_n(e), n === "start", r);
	return i && (a = a.map((e) => e + "-" + i), t && (a = a.concat(a.map(Tn)))), a;
}
function Mn(e) {
	let t = _n(e);
	return mn[t] + e.slice(t.length);
}
function Nn(e) {
	return {
		top: e.top ?? 0,
		right: e.right ?? 0,
		bottom: e.bottom ?? 0,
		left: e.left ?? 0
	};
}
function Pn(e) {
	return typeof e == "number" ? {
		top: e,
		right: e,
		bottom: e,
		left: e
	} : Nn(e);
}
function Fn(e) {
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
function In(e, t) {
	return t < 0 || t >= e.length;
}
function Ln(e, t) {
	return Bn(e.current, { disabledIndices: t });
}
function Rn(e, t) {
	return Bn(e.current, {
		decrement: !0,
		startingIndex: e.current.length,
		disabledIndices: t
	});
}
function zn(e, t, n) {
	let { decrement: r, loopFocus: i, allowEscape: a, disabledIndices: o, minIndex: s, maxIndex: c } = n, l = () => Bn(e, {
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
		index: In(e, u) ? -1 : u,
		wrapped: d
	};
}
function Bn(e, { startingIndex: t = -1, decrement: n = !1, disabledIndices: r, amount: i = 1 } = {}) {
	let a = t;
	do
		a += n ? -i : i;
	while (a >= 0 && a <= e.length - 1 && Vn(e, a, r));
	return a;
}
function Vn(e, t, n) {
	if (typeof n == "function" ? n(t) : n?.includes(t) ?? !1) return !0;
	let r = e[t];
	return r ? !Un(r) || r.matches(":disabled") ? !0 : !n && (r.hasAttribute("disabled") || r.getAttribute("aria-disabled") === "true") : !1;
}
function Hn(e) {
	return e.visibility === "hidden" || e.visibility === "collapse";
}
function Un(e, t = e ? Ne(e) : null) {
	return !e || !e.isConnected || !t || Hn(t) ? !1 : typeof e.checkVisibility == "function" ? e.checkVisibility() : t.display !== "none" && t.display !== "contents";
}
// node_modules/@base-ui/react/floating-ui-react/utils/tabbable.mjs
var Wn = "a[href],button,input,select,textarea,summary,details,iframe,object,embed,[tabindex],[contenteditable]:not([contenteditable=\"false\"]),audio[controls],video[controls]";
function Gn(e) {
	let t = e.assignedSlot;
	if (t) return t;
	if (e.parentElement) return e.parentElement;
	let n = e.getRootNode();
	return xe(n) ? n.host : null;
}
function Kn(e) {
	for (let t of Array.from(e.children)) if (_e(t) === "summary") return t;
	return null;
}
function qn(e, t) {
	let n = Kn(t);
	return !!n && (e === n || X(n, e));
}
function Jn(e) {
	let t = e ? _e(e) : "";
	return e != null && e.matches(Wn) && (t !== "summary" || e.parentElement != null && _e(e.parentElement) === "details" && Kn(e.parentElement) === e) && (t !== "details" || Kn(e) == null) && (t !== "input" || e.type !== "hidden");
}
function Yn(e) {
	if (!Jn(e) || !e.isConnected || e.matches(":disabled")) return !1;
	for (let t = e; t; t = Gn(t)) {
		let n = t !== e, r = _e(t) === "slot";
		if (t.hasAttribute("inert") || n && _e(t) === "details" && !t.open && !qn(e, t) || t.hasAttribute("hidden") || !r && !Xn(t, n)) return !1;
	}
	return !0;
}
function Xn(e, t) {
	let n = Ne(e);
	return t ? n.display !== "none" : Un(e, n);
}
function Zn(e) {
	let t = e.tabIndex;
	if (t < 0) {
		let t = _e(e);
		if (t === "details" || t === "audio" || t === "video" || J(e) && e.isContentEditable) return 0;
	}
	return t;
}
function Qn(e) {
	if (_e(e) !== "input") return null;
	let t = e;
	return t.type === "radio" && t.name !== "" ? t : null;
}
function $n(e, t) {
	let n = Qn(e);
	if (!n) return !0;
	let r = t.find((e) => {
		let t = Qn(e);
		return t?.name === n.name && t.form === n.form && t.checked;
	});
	return r ? r === n : t.find((e) => {
		let t = Qn(e);
		return t?.name === n.name && t.form === n.form;
	}) === n;
}
function er(e) {
	if (J(e) && _e(e) === "slot") {
		let t = e.assignedElements({ flatten: !0 });
		if (t.length > 0) return t;
	}
	return J(e) && e.shadowRoot ? Array.from(e.shadowRoot.children) : Array.from(e.children);
}
function tr(e, t) {
	er(e).forEach((e) => {
		Jn(e) && t.push(e), tr(e, t);
	});
}
function nr(e, t, n) {
	er(e).forEach((e) => {
		J(e) && e.matches(t) && n.push(e), nr(e, t, n);
	});
}
function rr(e) {
	return Yn(e) && Zn(e) >= 0;
}
function ir(e) {
	let t = [];
	return tr(e, t), t.filter(Yn);
}
function ar(e) {
	let t = ir(e);
	return t.filter((e) => Zn(e) >= 0 && $n(e, t));
}
function or(e, t) {
	let n = ar(e), r = n.length;
	if (r === 0) return;
	let i = gt(Y(e)), a = n.indexOf(i);
	return n[a === -1 ? t === 1 ? 0 : r - 1 : a + t];
}
function sr(e) {
	return or(Y(e).body, 1) || e;
}
function cr(e) {
	return or(Y(e).body, -1) || e;
}
function lr(e, t) {
	let n = t || e.currentTarget, r = e.relatedTarget;
	return !r || !X(n, r);
}
function ur(e) {
	ar(e).forEach((e) => {
		e.dataset.tabindex = e.getAttribute("tabindex") || "", e.setAttribute("tabindex", "-1");
	});
}
function dr(e) {
	let t = [];
	nr(e, "[data-tabindex]", t), t.forEach((e) => {
		let t = e.dataset.tabindex;
		delete e.dataset.tabindex, t ? e.setAttribute("tabindex", t) : e.removeAttribute("tabindex");
	});
}
// node_modules/@base-ui/react/floating-ui-react/utils/nodes.mjs
function fr(e, t, n = !0) {
	return e.filter((e) => e.parentId === t).flatMap((t) => [...!n || t.context?.open ? [t] : [], ...fr(e, t.id, n)]);
}
function pr(e, t) {
	let n = [], r = e.find((e) => e.id === t)?.parentId;
	for (; r;) {
		let t = e.find((e) => e.id === r);
		r = t?.parentId, t && (n = n.concat(t));
	}
	return n;
}
// node_modules/@base-ui/react/floating-ui-react/utils/createAttribute.mjs
function mr(e) {
	return `data-base-ui-${e}`;
}
// node_modules/@base-ui/react/floating-ui-react/utils/enqueueFocus.mjs
var hr = 0;
function gr(e, t = {}) {
	let { preventScroll: n = !1, sync: r = !1, shouldFocus: i } = t;
	cancelAnimationFrame(hr);
	function a() {
		(!i || i()) && e?.focus({ preventScroll: n });
	}
	if (r) return a(), K;
	let o = requestAnimationFrame(a);
	return hr = o, () => {
		hr === o && (cancelAnimationFrame(o), hr = 0);
	};
}
// node_modules/@base-ui/react/floating-ui-react/utils/markOthers.mjs
var _r = "data-base-ui-inert", vr = /* @__PURE__ */ new WeakMap(), yr = /* @__PURE__ */ new WeakSet(), br = /* @__PURE__ */ new WeakMap(), xr = 0;
function Sr(e) {
	return e ? xe(e) ? e.host : Sr(e.parentNode) : null;
}
var Cr = (e, t) => t.map((t) => {
	if (e.contains(t)) return t;
	let n = Sr(t);
	return e.contains(n) ? n : null;
}).filter((e) => e != null), wr = (e) => {
	let t = /* @__PURE__ */ new Set();
	return e.forEach((e) => {
		let n = e;
		for (; n && !t.has(n);) t.add(n), n = n.parentNode;
	}), t;
}, Tr = (e, t, n) => {
	let r = [], i = (e) => {
		e && !n.has(e) && Array.from(e.children).forEach((e) => {
			_e(e) !== "script" && (t.has(e) ? i(e) : r.push(e));
		});
	};
	return i(e), r;
};
function Er(e, t, n, { mark: r = !0 }) {
	let i = Cr(t, e), a = r ? Tr(t, wr(i), new Set(i)) : [], o = [], s = [];
	if (n) {
		let e = Cr(t, Array.from(t.querySelectorAll("[aria-live]"))), n = i.concat(e);
		Tr(t, wr(n), new Set(n)).forEach((e) => {
			let t = e.getAttribute("aria-hidden"), n = t !== null && t !== "false", r = (vr.get(e) || 0) + 1;
			vr.set(e, r), o.push(e), r === 1 && n && yr.add(e), n || e.setAttribute("aria-hidden", "true");
		});
	}
	return r && a.forEach((e) => {
		let t = (br.get(e) || 0) + 1;
		br.set(e, t), s.push(e), t === 1 && e.setAttribute(_r, "");
	}), xr += 1, () => {
		o.forEach((e) => {
			let t = (vr.get(e) || 0) - 1;
			vr.set(e, t), t || (yr.has(e) || e.removeAttribute("aria-hidden"), yr.delete(e));
		}), r && s.forEach((e) => {
			let t = (br.get(e) || 0) - 1;
			br.set(e, t), t || e.removeAttribute(_r);
		}), --xr, xr || (vr = /* @__PURE__ */ new WeakMap(), yr = /* @__PURE__ */ new WeakSet(), br = /* @__PURE__ */ new WeakMap());
	};
}
function Dr(e, t = {}) {
	let { ariaHidden: n = !1, mark: r = !0 } = t, i = Y(e[0]).body;
	return Er(e, i, n, { mark: r });
}
// node_modules/@base-ui/utils/useId.mjs
var Or = 0;
function kr(e, t = "mui") {
	let n = f.useRef(void 0), r = Ve(), i = e ?? n.current;
	return f.useEffect(() => {
		n.current ?? (Or += 1, n.current = `${t}-${Or}`, e ?? r());
	}, [
		e,
		t,
		r
	]), i;
}
var Ar = j.useId;
function jr(e, t) {
	if (Ar !== void 0) {
		let n = Ar();
		return e ?? (t ? `${t}-${n}` : n);
	}
	return kr(e, t);
}
// node_modules/@base-ui/utils/getReactElementRef.mjs
function Mr(e) {
	if (!/*#__PURE__*/ f.isValidElement(e)) return null;
	let t = e, n = t.props;
	return (re(19) ? n?.ref : t.ref) ?? null;
}
// node_modules/@base-ui/utils/mergeObjects.mjs
function Nr(e, t) {
	if (e && !t) return e;
	if (!e && t) return t;
	if (e || t) return {
		...e,
		...t
	};
}
// node_modules/@base-ui/react/internals/getStateAttributesProps.mjs
function Pr(e, t) {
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
function Fr(e, t) {
	return typeof e == "function" ? e(t) : e;
}
// node_modules/@base-ui/react/utils/resolveStyle.mjs
function Ir(e, t) {
	return typeof e == "function" ? e(t) : e;
}
// node_modules/@base-ui/react/merge-props/mergeProps.mjs
var Lr = {};
function Rr(e, t, n, r, i) {
	if (!n && !r && !i && !e) return Br(t);
	let a = Br(e);
	return t && (a = Vr(a, t)), n && (a = Vr(a, n)), r && (a = Vr(a, r)), i && (a = Vr(a, i)), a;
}
function zr(e) {
	if (e.length === 0) return Lr;
	if (e.length === 1) return Br(e[0]);
	let t = Br(e[0]);
	for (let n = 1; n < e.length; n += 1) t = Vr(t, e[n]);
	return t;
}
function Br(e) {
	return Gr(e) ? { ...e(Lr) } : Hr(e);
}
function Vr(e, t) {
	return Gr(t) ? t(e) : Ur(e, t);
}
function Hr(e) {
	let t = { ...e };
	for (let e in t) {
		let n = t[e];
		Wr(e, n) && (t[e] = qr(n));
	}
	return t;
}
function Ur(e, t) {
	if (!t) return e;
	for (let n in t) {
		let r = t[n];
		switch (n) {
			case "style":
				e[n] = Nr(e.style, r);
				break;
			case "className":
				e[n] = Yr(e.className, r);
				break;
			default: e[n] = Wr(n, r) ? Kr(e[n], r) : r;
		}
	}
	return e;
}
function Wr(e, t) {
	let n = e.charCodeAt(0), r = e.charCodeAt(1), i = e.charCodeAt(2);
	return n === 111 && r === 110 && i >= 65 && i <= 90 && (typeof t == "function" || t === void 0);
}
function Gr(e) {
	return typeof e == "function";
}
function Kr(e, t) {
	return t ? e ? (...n) => {
		let r = n[0];
		if (Xr(r)) {
			let i = r;
			Jr(i);
			let a = t(...n);
			return i.baseUIHandlerPrevented || e?.(...n), a;
		}
		let i = t(...n);
		return e?.(...n), i;
	} : qr(t) : e;
}
function qr(e) {
	return e && ((...t) => {
		let n = t[0];
		return Xr(n) && Jr(n), e(...t);
	});
}
function Jr(e) {
	return e.preventBaseUIHandler = () => {
		e.baseUIHandlerPrevented = !0;
	}, e;
}
function Yr(e, t) {
	return t ? e ? t + " " + e : t : e;
}
function Xr(e) {
	return typeof e == "object" && !!e && "nativeEvent" in e;
}
// node_modules/@base-ui/react/internals/useRenderElement.mjs
function Zr(e, t, n = {}) {
	let r = t.render;
	n.enabled !== !1 && (r = ti(r));
	let i = Qr(t, n, r);
	if (n.enabled === !1) return null;
	let a = n.state ?? me;
	return ni(e, r, i, a);
}
function Qr(e, t, n) {
	let { className: r, style: i } = e, { state: a = me, ref: o, props: s, stateAttributesMapping: c, enabled: l = !0 } = t, u = l ? Fr(r, a) : void 0, d = l ? Ir(i, a) : void 0, f = l ? Pr(a, c) : me, p = l && s ? $r(s) : void 0, m = l ? Nr(f, p) ?? {} : me;
	return typeof document < "u" && (l ? m.ref = Array.isArray(o) ? y([
		m.ref,
		Mr(n),
		...o
	]) : v(m.ref, Mr(n), o) : v(null, null)), l ? (u !== void 0 && (m.className = Yr(m.className, u)), d !== void 0 && (m.style = Nr(m.style, d)), m) : me;
}
function $r(e) {
	return Array.isArray(e) ? zr(e) : Rr(void 0, e);
}
var ei = Symbol.for("react.lazy");
function ti(e) {
	if (e?.$$typeof !== ei) return e;
	let t = f.Children.toArray(e)[0];
	return /*#__PURE__*/ f.isValidElement(t) ? t : e;
}
function ni(e, t, n, r) {
	if (t) {
		if (typeof t == "function") return t(n, r);
		let e = Rr(n, t.props);
		return e.ref = n.ref, /*#__PURE__*/ f.cloneElement(t, e);
	}
	return ri(e, n);
}
function ri(e, t) {
	return e === "button" ? /*#__PURE__*/ (0, f.createElement)("button", {
		type: "button",
		...t,
		key: t.key
	}) : e === "img" ? /*#__PURE__*/ (0, f.createElement)("img", {
		alt: "",
		...t,
		key: t.key
	}) : /*#__PURE__*/ f.createElement(e, t);
}
// node_modules/@base-ui/react/internals/constants.mjs
var ii = { style: { transition: "none" } }, ai = { fallbackAxisSide: "none" }, oi = {
	clipPath: "inset(50%)",
	position: "fixed",
	top: 0,
	left: 0
}, si = /*#__PURE__*/ f.createContext(null), ci = () => f.useContext(si), li = mr("portal");
function ui(e = {}) {
	let { ref: t, container: n, componentProps: r = me, elementProps: i } = e, a = jr(), o = ci()?.portalNode, [s, c] = f.useState(null), [l, u] = f.useState(null), d = P((e) => {
		e !== null && u(e);
	}), p = f.useRef(null);
	A(() => {
		if (n === null) {
			p.current && (p.current = null, u(null), c(null));
			return;
		}
		let e = (n && (ye(n) ? n : n.current)) ?? o ?? document.body;
		e == null ? p.current && (p.current = null, u(null), c(null)) : p.current !== e && (p.current = e, u(null), c(e));
	}, [n, o]);
	let m = Zr("div", r, {
		ref: [t, d],
		props: [{
			id: a,
			[li]: ""
		}, i]
	}), h = s && m ? /*#__PURE__*/ w.createPortal(m, s) : null;
	return {
		node: l,
		nodeId: /*#__PURE__*/ f.isValidElement(m) ? m.props.id : void 0,
		subtree: h
	};
}
var di = /*#__PURE__*/ f.forwardRef(function(e, t) {
	let { render: n, className: r, style: i, children: a, container: o, portalOwnerRole: s, ...c } = e, { node: l, nodeId: u, subtree: d } = ui({
		container: o,
		ref: t,
		componentProps: e,
		elementProps: c
	}), p = f.useRef(null), m = f.useRef(null), h = f.useRef(null), g = f.useRef(null), [_, v] = f.useState(null), y = f.useRef(!1), b = _?.modal, x = _?.open, S = !!_ && !_.modal && _.open && !!l;
	f.useEffect(() => {
		if (!l || b) return;
		function e(e) {
			l && e.relatedTarget && lr(e) && (e.type === "focusin" ? y.current &&= (dr(l), !1) : (ur(l), y.current = !0));
		}
		return ze(Be(l, "focusin", e, !0), Be(l, "focusout", e, !0));
	}, [l, b]), A(() => {
		l && x === !0 && y.current && (dr(l), y.current = !1);
	}, [x, l]);
	let C = f.useMemo(() => ({
		beforeOutsideRef: p,
		afterOutsideRef: m,
		beforeInsideRef: h,
		afterInsideRef: g,
		portalNode: l,
		setFocusManagerState: v
	}), [l]);
	return /*#__PURE__*/ (0, T.jsxs)(f.Fragment, { children: [d, /*#__PURE__*/ (0, T.jsxs)(si.Provider, {
		value: C,
		children: [
			S && l && /*#__PURE__*/ (0, T.jsx)(cn, {
				"data-type": "outside",
				ref: p,
				onFocus: (e) => {
					lr(e, l) ? h.current?.focus() : cr(_ ? _.domReference : null)?.focus();
				}
			}),
			S && l && /*#__PURE__*/ (0, T.jsx)("span", {
				role: s,
				"aria-owns": u,
				style: oi
			}),
			l && /*#__PURE__*/ w.createPortal(a, l),
			S && l && /*#__PURE__*/ (0, T.jsx)(cn, {
				"data-type": "outside",
				ref: m,
				onFocus: (e) => {
					lr(e, l) ? g.current?.focus() : (sr(_ ? _.domReference : null)?.focus(), _?.closeOnFocusOut && _?.onOpenChange(!1, qt("focus-out", e.nativeEvent)));
				}
			})
		]
	})] });
});
// node_modules/@base-ui/react/floating-ui-react/utils/createEventEmitter.mjs
function fi() {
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
var pi = /*#__PURE__*/ f.createContext(null), mi = /*#__PURE__*/ f.createContext(null), hi = () => f.useContext(pi)?.id || null, gi = (e) => {
	let t = f.useContext(mi);
	return e ?? t;
};
// node_modules/@base-ui/react/utils/resolveRef.mjs
function _i(e) {
	return e == null ? e : "current" in e ? e.current : e;
}
// node_modules/@base-ui/react/floating-ui-react/components/FloatingFocusManager.mjs
function vi(e, t) {
	let n = q(vt(e));
	return e instanceof n.KeyboardEvent ? "keyboard" : e instanceof n.FocusEvent ? t || "keyboard" : "pointerType" in e ? e.pointerType || (ft(e) ? "keyboard" : t || "mouse") : "touches" in e ? "touch" : e instanceof n.MouseEvent ? t || (e.detail === 0 ? "keyboard" : "mouse") : "";
}
var yi = 20, bi = [];
function xi() {
	bi = bi.filter((e) => e.deref()?.isConnected);
}
function Si(e) {
	xi(), e && _e(e) !== "body" && (bi.push(new WeakRef(e)), bi.length > yi && (bi = bi.slice(-20)));
}
function Ci() {
	return xi(), bi[bi.length - 1]?.deref();
}
function wi(e) {
	return e ? rr(e) ? e : ar(e)[0] || e : null;
}
function Ti(e) {
	if (e.hasAttribute("tabindex") && !e.hasAttribute("data-tabindex") || !e.getAttribute("role")?.includes("dialog")) return;
	let t = ir(e).filter((e) => {
		let t = e.getAttribute("data-tabindex") || "";
		return rr(e) || e.hasAttribute("data-tabindex") && !t.startsWith("-");
	}), n = e.getAttribute("tabindex");
	t.length === 0 ? n !== "0" && (e.setAttribute("tabindex", "0"), e.setAttribute("data-tabindex", "0")) : (n !== "-1" || e.hasAttribute("data-tabindex") && e.getAttribute("data-tabindex") !== "-1") && (e.setAttribute("tabindex", "-1"), e.setAttribute("data-tabindex", "-1"));
}
function Ei(e) {
	let { context: t, children: n, disabled: r = !1, initialFocus: i = !0, returnFocus: a = !0, explicitReturnFocus: o, restoreFocus: s = !1, modal: c = !0, closeOnFocusOut: l = !0, openInteractionType: u = "", nextFocusableElement: d, previousFocusableElement: p, beforeContentFocusGuardRef: m, externalTree: h, getInsideElements: g } = e, _ = t.useState("open"), y = t.useState("domReferenceElement"), b = t.useState("floatingElement"), { events: x, dataRef: S } = t.context, C = P(() => S.current.floatingContext?.nodeId), w = i === !1, E = Gt(y) && w, D = L(i), O = L(a), k = L(o), j = L(u), M = L(_), N = gi(h), F = ci(), I = f.useRef(!1), R = f.useRef(!1), z = f.useRef(!1), B = f.useRef(null), V = f.useRef(""), H = f.useRef(""), ee = f.useRef(null), te = f.useRef(null), U = v(ee, m, F?.beforeInsideRef), W = v(te, F?.afterInsideRef), ne = Ye(), re = Ye(), ie = Ke(), ae = F != null, G = Kt(b), oe = P((e = G) => e ? ar(e) : []), se = P(() => g?.().filter((e) => e != null) ?? []);
	f.useEffect(() => {
		if (r || !c) return;
		function e(e) {
			e.key === "Tab" && X(G, gt(Y(G))) && oe().length === 0 && !E && ut(e);
		}
		return Be(Y(G), "keydown", e);
	}, [
		r,
		G,
		c,
		E,
		oe
	]), f.useEffect(() => {
		if (r || !_) return;
		let e = Y(G);
		function t() {
			z.current = !1;
		}
		function n(e) {
			let t = vt(e), n = se(), r = X(b, t) || X(y, t) || X(F?.portalNode, t) || n.some((e) => e === t || X(e, t));
			z.current = !r, H.current = e.pointerType || "keyboard", _t(t, "[data-base-ui-click-trigger]") && (R.current = !0, re.start(0, () => {
				R.current = !1;
			}));
		}
		function i() {
			H.current = "keyboard";
		}
		return ze(Be(e, "pointerdown", n, !0), Be(e, "pointerup", t, !0), Be(e, "pointercancel", t, !0), Be(e, "keydown", i, !0), t);
	}, [
		r,
		b,
		y,
		G,
		_,
		F,
		re,
		se
	]), f.useEffect(() => {
		if (r || !l) return;
		let e = Y(G);
		function n() {
			R.current = !0, re.start(0, () => {
				R.current = !1;
			});
		}
		function i(e) {
			let t = vt(e);
			rr(t) && (B.current = t);
		}
		function a(n) {
			let r = n.relatedTarget, i = n.currentTarget, a = vt(n);
			c && r == null && a != null && X(b, a) && Si(a), queueMicrotask(() => {
				let o = C(), l = t.context.triggerElements, u = se(), f = r?.hasAttribute(mr("focus-guard")) && [
					ee.current,
					te.current,
					F?.beforeInsideRef.current,
					F?.afterInsideRef.current,
					F?.beforeOutsideRef.current,
					F?.afterOutsideRef.current,
					_i(p),
					_i(d)
				].includes(r), m = !(X(y, r) || X(b, r) || X(r, b) || X(F?.portalNode, r) || u.some((e) => e === r || X(e, r)) || l.hasMatchingElement((e) => X(e, r)) || f || N && (fr(N.nodesRef.current, o).find((e) => X(e.context?.elements.floating, r) || X(e.context?.elements.domReference, r)) || pr(N.nodesRef.current, o).find((e) => [e.context?.elements.floating, Kt(e.context?.elements.floating)].includes(r) || e.context?.elements.domReference === r)));
				if (i === y && G && Ti(G), s && i !== y && !Un(a) && gt(e) === e.body) {
					if (J(G) && (G.focus(), s === "popup")) {
						ie.request(() => {
							G.focus();
						});
						return;
					}
					let e = oe(), t = B.current, n = (t && e.includes(t) ? t : null) || e[e.length - 1] || G;
					J(n) && n.focus();
				}
				S.current.insideReactTree ? S.current.insideReactTree = !1 : (E || !c) && r && m && !R.current && (E || r !== Ci()) && (I.current = !0, t.setOpen(!1, qt(Qt, n)));
			});
		}
		function o() {
			z.current || (S.current.insideReactTree = !0, ne.start(0, () => {
				S.current.insideReactTree = !1;
			}));
		}
		let u = J(y) ? y : null;
		if (b || u) return ze(u && Be(u, "focusout", a), u && Be(u, "pointerdown", n), b && Be(b, "focusin", i), b && Be(b, "focusout", a), b && F && Be(b, "focusout", o, !0));
	}, [
		r,
		y,
		b,
		G,
		c,
		N,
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
		d,
		p,
		se
	]), f.useEffect(() => {
		if (r || !b || !_) return;
		let e = Array.from(F?.portalNode?.querySelectorAll(`[${mr("portal")}]`) || []), t = (N ? pr(N.nodesRef.current, C()) : []).find((e) => Gt(e.context?.elements.domReference || null))?.context?.elements.domReference, n = Dr([
			b,
			...e,
			ee.current,
			te.current,
			F?.beforeOutsideRef.current,
			F?.afterOutsideRef.current,
			...se(),
			t,
			_i(p),
			_i(d),
			E ? y : null
		].filter((e) => e != null), {
			ariaHidden: c || E,
			mark: !1
		}), i = Dr([b, ...e].filter((e) => e != null));
		return () => {
			i(), n();
		};
	}, [
		_,
		r,
		y,
		b,
		c,
		F,
		E,
		N,
		C,
		d,
		p,
		se
	]), A(() => {
		if (!_ || r || !J(G)) return;
		V.current = "", H.current = "";
		let e = Y(G), t = gt(e);
		queueMicrotask(() => {
			let n = D.current, r = typeof n == "function" ? n(j.current || "") : n;
			if (r === void 0 || r === !1 || X(G, t)) return;
			let i = null, a = () => (i ??= oe(G), i[0] || G), o;
			o = r === !0 || r === null ? a() : _i(r), o ||= a();
			let s = X(G, gt(e)), c = S.current.openEvent, l = c?.type === "mousedown" && ft(c);
			gr(o, {
				sync: l,
				preventScroll: o === G,
				shouldFocus() {
					if (!M.current) return !1;
					if (s) return !0;
					let t = gt(e);
					return !(t !== o && X(G, t));
				}
			});
		});
	}, [
		r,
		_,
		G,
		oe,
		D,
		j,
		M,
		S
	]);
	let ce = f.useRef(null);
	A(() => {
		if (r || !G) {
			ce.current = null;
			return;
		}
		ce.current &&= (ce.current.cancelled = !0, null);
		let e = Y(G), t = gt(e), n = j.current == null;
		Si(t);
		function i(e) {
			if (e.open || (V.current = vi(e.nativeEvent, H.current)), (e.reason === "focus-out" && e.triggerElement?.hasAttribute(mr("focus-guard")) || e.reason === "trigger-hover" && e.nativeEvent.type === "mouseleave") && (I.current = !0), e.reason === "outside-press") {
				if (e.nested) I.current = !1;
				else if (ft(e.nativeEvent) || pt(e.nativeEvent)) I.current = !1;
				else {
					let e = !1;
					Y(G).createElement("div").focus({ get preventScroll() {
						return e = !0, !1;
					} }), e ? I.current = !1 : I.current = !0;
				}
			}
		}
		x.on("openchange", i);
		function a(e) {
			let r = O.current, i = typeof r == "function" ? r(e) : r;
			if (i === void 0 || i === !1) return null;
			i === null && (i = !0);
			let a = y?.isConnected ? y : null, o = t?.isConnected && _e(t) !== "body" ? t : null, s = n ? o || a : a || o;
			return s ||= Ci() || null, typeof i == "boolean" ? s : _i(i) || s || null;
		}
		return () => {
			x.off("openchange", i);
			let t = gt(e), n = se(), r = X(b, t) || n.some((e) => e === t || X(e, t)) || N && fr(N.nodesRef.current, C(), !1).some((e) => X(e.context?.elements.floating, t)), o = O.current, s = V.current, c = a(s), l = { cancelled: !1 };
			ce.current = l, queueMicrotask(() => {
				ce.current === l && (ce.current = null);
				let n = wi(c), i = k.current ?? typeof o != "boolean";
				if (!l.cancelled && o && !I.current && J(n) && (i || n === t || t === e.body || r)) {
					let e = { preventScroll: !0 };
					s === "keyboard" && (e.focusVisible = !0), n.focus(e);
				}
				I.current = !1;
			});
		};
	}, [
		r,
		b,
		G,
		O,
		k,
		j,
		x,
		N,
		y,
		C,
		se
	]), A(() => {
		if (!st || _ || !b) return;
		let e = gt(Y(b));
		J(e) && Wt(e) && X(b, e) && e.blur();
	}, [_, b]), A(() => {
		if (!r && F) return F.setFocusManagerState({
			modal: c,
			closeOnFocusOut: l,
			open: _,
			onOpenChange: t.setOpen,
			domReference: y
		}), () => {
			F.setFocusManagerState(null);
		};
	}, [
		r,
		F,
		c,
		_,
		t,
		l,
		y
	]), A(() => {
		if (!r && G) return Ti(G), () => {
			queueMicrotask(xi);
		};
	}, [r, G]);
	let le = !r && (!c || !E) && (ae || c);
	return /*#__PURE__*/ (0, T.jsxs)(f.Fragment, { children: [
		le && /*#__PURE__*/ (0, T.jsx)(cn, {
			"data-type": "inside",
			ref: U,
			onFocus: (e) => {
				if (c) {
					let e = oe();
					gr(e[e.length - 1]);
				} else F?.portalNode && (I.current = !1, lr(e, F.portalNode) ? sr(y)?.focus() : _i(p ?? F.beforeOutsideRef)?.focus());
			}
		}),
		n,
		le && /*#__PURE__*/ (0, T.jsx)(cn, {
			"data-type": "inside",
			ref: W,
			onFocus: (e) => {
				c ? gr(oe()[0]) : F?.portalNode && (l && (I.current = !0), lr(e, F.portalNode) ? cr(y)?.focus() : _i(d ?? F.afterOutsideRef)?.focus());
			}
		})
	] });
}
// node_modules/@base-ui/react/floating-ui-react/hooks/useClick.mjs
function Di(e, t = {}) {
	let { enabled: n = !0, event: r = "click", toggle: i = !0, ignoreMouse: a = !1, stickIfOpen: o = !0, touchOpenDelay: s = 0, reason: c = Yt } = t, l = e.context.dataRef, u = f.useRef(void 0), d = Ke(), p = Ye(), m = f.useMemo(() => {
		function t(t, n, r, i) {
			let a = qt(c, n, r);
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
				u.current = mt(e.pointerType, !0) && pt(e.nativeEvent) ? "virtual" : e.pointerType;
			},
			onMouseDown(i) {
				let o = u.current, s = i.nativeEvent, c = e.select("open");
				if (i.button !== 0 || r === "click" || mt(o, !0) && a) return;
				let l = n(c, i.currentTarget, (e) => e === "click" || e === "mousedown"), f = vt(s), p = Wt(f);
				if (p || o === "virtual") {
					t(l, s, p ? f : i.currentTarget, o);
					return;
				}
				let m = i.currentTarget;
				d.request(() => {
					t(l, s, m, o);
				});
			},
			onClick(i) {
				if (r === "mousedown-only") return;
				let o = u.current;
				r === "mousedown" && o ? u.current = void 0 : mt(o, !0) && a || t(n(e.select("open"), i.currentTarget, (e) => e === "click" || e === "mousedown" || e === "keydown" || e === "keyup"), i.nativeEvent, i.currentTarget, o);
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
		d,
		p,
		s
	]);
	return f.useMemo(() => n ? { reference: m } : me, [n, m]);
}
// node_modules/@base-ui/react/floating-ui-react/hooks/useDismiss.mjs
function Oi() {
	return !1;
}
function ki(e) {
	return {
		escapeKey: typeof e == "boolean" ? e : e?.escapeKey ?? !1,
		outsidePress: typeof e == "boolean" ? e : e?.outsidePress ?? !0
	};
}
function Ai(e, t = {}) {
	let { enabled: n = !0, escapeKey: r = !0, outsidePress: i = !0, outsidePressEvent: a = "sloppy", referencePress: o = Oi, bubbles: s, externalTree: c } = t, l = e.useState("open"), u = e.useState("floatingElement"), { dataRef: d, events: p } = e.context, m = gi(c), h = P(typeof i == "function" ? i : () => !1), g = typeof i == "function" ? h : i, _ = g !== !1, v = P(() => a), { escapeKey: y, outsidePress: b } = ki(s), x = f.useRef(!1), S = f.useRef(!1), C = f.useRef(!1), w = f.useRef(!1), T = f.useRef(!1), E = f.useRef(""), D = f.useRef(null), O = Ye(), k = Ye(), A = Ye(), j = P(() => {
		k.clear(), d.current.insideReactTree = !1;
	}), M = P((e) => {
		let t = d.current.floatingContext?.nodeId;
		return (m ? fr(m.nodesRef.current, t) : []).some((t) => t.context?.open && !t.context.dataRef.current[e]);
	}), N = P((t) => Ht(t, e.select("floatingElement")) || Ht(t, e.select("domReferenceElement"))), F = P((t) => {
		o() && e.setOpen(!1, qt(Yt, t.nativeEvent));
	}), I = P((t) => {
		if (!l || !n || !r || t.key !== "Escape") return;
		let i = dt(t) ? t.nativeEvent : t;
		if (T.current || i.isComposing || !y && M("__escapeKeyBubbles")) return;
		let a = qt($t, i);
		e.setOpen(!1, a), a.isCanceled || t.preventDefault(), !y && !a.isPropagationAllowed && t.stopPropagation();
	}), L = P(() => {
		d.current.insideReactTree = !0, k.start(0, j);
	}), R = P((t) => {
		if (!l || !n || t.button !== 0) return;
		let r = vt(t.nativeEvent);
		X(e.select("floatingElement"), r) && (x.current || (x.current = !0, S.current = !1));
	}), z = P((e) => {
		l && n && (e.defaultPrevented || e.nativeEvent.defaultPrevented) && x.current && (S.current = !0);
	});
	f.useEffect(() => {
		function e(e) {
			e.open || (w.current = !1);
		}
		return p.on("openchange", e), () => {
			p.off("openchange", e);
		};
	}, [p]), f.useEffect(() => j, [j]), f.useEffect(() => {
		if (!l || !n) return l || (w.current = !1, T.current = !1, E.current = "", D.current = null), j;
		d.current.__escapeKeyBubbles = y, d.current.__outsidePressBubbles = b;
		let t = new Je(), i = Y(u);
		function a() {
			A.clear(), T.current = !0;
		}
		function o() {
			T.current = !0, A.start(st ? 5 : 0, () => {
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
		function f() {
			let e = E.current, t = e === "pen" || !e ? "mouse" : e, n = v(), r = typeof n == "function" ? n() : n;
			return typeof r == "string" ? r : r[t];
		}
		function p(e) {
			let t = f();
			return t === "intentional" && e.type !== "click" || t === "sloppy" && e.type === "click";
		}
		function h(e) {
			let t = d.current.floatingContext?.nodeId, n = m && fr(m.nodesRef.current, t).some((t) => Ht(e, t.context?.elements.floating));
			return N(e) || n;
		}
		function k(n) {
			if (p(n)) {
				n.type !== "click" && !N(n) && (t.clear(), C.current = !1), j();
				return;
			}
			if (d.current.insideReactTree) {
				j();
				return;
			}
			let r = vt(n), i = `[${mr("inert")}]`, a = be(r) ? r.getRootNode() : null, o = Array.from((xe(a) ? a : Y(e.select("floatingElement"))).querySelectorAll(i)), s = e.context.triggerElements;
			if (r && (s.hasElement(r) || s.hasMatchingElement((e) => X(e, r)))) return;
			let c = be(r) ? r : null;
			for (; c && !Me(c);) {
				let e = Fe(c);
				if (Me(e) || !be(e)) break;
				c = e;
			}
			if (!(o.length && be(r) && !Ut(r) && !X(r, e.select("floatingElement")) && o.every((e) => !X(c, e)))) {
				if (J(r) && !("touches" in n)) {
					let e = Me(r), t = Ne(r), i = /auto|scroll/, a = e || i.test(t.overflowX), o = e || i.test(t.overflowY), s = a && r.clientWidth > 0 && r.scrollWidth > r.clientWidth, c = o && r.clientHeight > 0 && r.scrollHeight > r.clientHeight, l = t.direction === "rtl", u = c && (l ? n.offsetX <= r.offsetWidth - r.clientWidth : n.offsetX > r.clientWidth), d = s && n.offsetY > r.clientHeight;
					if (u || d) return;
				}
				if (!h(n)) {
					if (f() === "intentional") {
						if (n.detail !== 0 && !ft(n) && !w.current) return;
						if (C.current) {
							t.clear(), C.current = !1;
							return;
						}
					}
					typeof g == "function" && !g(n) || M("__outsidePressBubbles") || (e.setOpen(!1, qt(Xt, n)), j());
				}
			}
		}
		function P(t) {
			f() === "sloppy" && t.pointerType !== "touch" && e.select("open") && n && !N(t) && k(t);
		}
		function F(t) {
			if (f() !== "sloppy" || !e.select("open") || !n || N(t)) return;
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
			let n = vt(e);
			if (!n) return;
			let r = Be(n, e.type, () => {
				t(e), r();
			});
		}
		function R(e) {
			E.current = "touch", L(e, F);
		}
		function z(e) {
			O.clear(), e.type === "pointerdown" && (e.button === 0 && (w.current = !0), E.current = e.pointerType), (e.type !== "mousedown" || !D.current || D.current.dismissOnMouseDown) && L(e, (e) => {
				e.type === "pointerdown" ? P(e) : k(e);
			});
		}
		function B(e) {
			if (e.type === "pointercancel" && (w.current = !1), !x.current) return;
			let n = S.current;
			c(), f() === "intentional" && (e.type === "pointercancel" ? n && s() : h(e) || (n ? s() : (typeof g != "function" || g(e)) && (t.clear(), C.current = !0, j())));
		}
		function V(e) {
			if (f() !== "sloppy" || !D.current || N(e)) return;
			let t = e.touches[0];
			if (!t) return;
			let n = Math.abs(t.clientX - D.current.startX), r = Math.abs(t.clientY - D.current.startY), i = Math.sqrt(n * n + r * r);
			i > 5 && (D.current.dismissOnTouchEnd = !0), i > 10 && (k(e), O.clear(), D.current = null);
		}
		function H(e) {
			L(e, V);
		}
		function ee(e) {
			f() === "sloppy" && D.current && !N(e) && (D.current.dismissOnTouchEnd && k(e), O.clear(), D.current = null);
		}
		function te(e) {
			L(e, ee);
		}
		let U = ze(r && ze(Be(i, "keydown", I), Be(i, "compositionstart", a), Be(i, "compositionend", o)), _ && ze(Be(i, "click", z, !0), Be(i, "pointerdown", z, !0), Be(i, "pointerup", B, !0), Be(i, "pointercancel", B, !0), Be(i, "mousedown", z, !0), Be(i, "mouseup", B, !0), Be(i, "touchstart", R, {
			capture: !0,
			passive: !0
		}), Be(i, "touchmove", H, {
			capture: !0,
			passive: !0
		}), Be(i, "touchend", te, {
			capture: !0,
			passive: !0
		})));
		return () => {
			U(), t.clear(), c(), C.current = !1;
		};
	}, [
		d,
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
		N,
		m,
		e,
		O,
		A
	]);
	let B = f.useMemo(() => ({
		onKeyDown: I,
		onPointerDown: F,
		onClick: F
	}), [I, F]), V = f.useMemo(() => ({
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
	return f.useMemo(() => n ? {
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
function ji(e, t = !1, n = !1, r = !1) {
	let [i, a] = f.useState(e && t ? "idle" : void 0), [o, s] = f.useState(e && !r);
	return e && !o && (s(!0), a("starting")), !e && o && i !== "ending" && !n && a("ending"), !e && !o && i === "ending" && a(void 0), A(() => {
		if (!e && o && i !== "ending" && n) {
			let e = Ge.request(() => {
				a("ending");
			});
			return () => {
				Ge.cancel(e);
			};
		}
	}, [
		e,
		o,
		i,
		n
	]), A(() => {
		if (!e || t || i === void 0) return;
		let n = Ge.request(() => {
			a(void 0);
		});
		return () => {
			Ge.cancel(n);
		};
	}, [
		t,
		e,
		i
	]), A(() => {
		if (!e || !t) return;
		e && o && i !== "idle" && a("starting");
		let n = Ge.request(() => {
			a("idle");
		});
		return () => {
			Ge.cancel(n);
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
function Mi(e, t) {
	return e.getAnimations(t).filter((e) => {
		let t = e.effect?.getTiming();
		return t?.duration !== Infinity && t?.iterations !== Infinity;
	});
}
// node_modules/@base-ui/react/internals/useAnimationsFinished.mjs
var Ni = null;
function Pi(e) {
	if (!Ni) {
		let e = [];
		Ni = e, queueMicrotask(() => {
			Ni = null, w.flushSync(() => {
				for (let t of e) t();
			});
		});
	}
	Ni.push(e);
}
function Fi(e, t = !1, n = !1) {
	let r = Ke();
	return P((i, a = null) => {
		r.cancel();
		let o = _i(e);
		if (o == null) return;
		let s = o, c = () => {
			n ? Pi(() => {
				a?.aborted || i();
			}) : w.flushSync(i);
		};
		if (typeof s.getAnimations != "function" || globalThis.BASE_UI_ANIMATIONS_DISABLED) {
			i();
			return;
		}
		function l() {
			Promise.all(Mi(s).map((e) => e.finished.then(K))).then(() => {
				a?.aborted || c();
			}, () => {
				a?.aborted || (Mi(s).some((e) => e.pending || e.playState !== "finished") ? l() : c());
			});
		}
		if (t) {
			let e = wt;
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
function Ii(e) {
	let { enabled: t = !0, open: n, ref: r, batch: i = !1, onComplete: a } = e, o = P(a), s = Fi(r, n, i);
	f.useEffect(() => {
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
function Li(e) {
	let { open: t, ref: n, preventUnmountOnClose: r, setPreventUnmountOnClose: i, onUnmount: a, animateInitialOpen: o } = e, s = P(i), { mounted: c, setMounted: l, transitionStatus: u } = ji(t, !1, !1, o), d = !t && r;
	A(() => {
		t && s(!1);
	}, [t, s]);
	let p = f.useRef(c), m = f.useRef(!1), h = Ve(), g = () => {
		p.current = !1, l(!1), a();
	};
	A(() => {
		p.current = c, m.current && (m.current = !1, !t && c && g());
	});
	let _ = P(() => {
		p.current && (t ? (m.current = !0, h()) : g());
	});
	return Ii({
		enabled: c && !t && !d,
		open: t,
		ref: n,
		onComplete() {
			t || _();
		}
	}), {
		mounted: c,
		transitionStatus: u,
		preventUnmountingOnClose: d,
		forceUnmount: _
	};
}
// node_modules/@base-ui/react/utils/popups/popupStoreUtils.mjs
var Ri = {
	tabIndex: -1,
	[yt]: ""
};
function zi(e) {
	let t = !1;
	return e.preventUnmountOnClose = () => {
		t = !0;
	}, () => t;
}
// node_modules/@base-ui/react/utils/popups/popupTriggerMap.mjs
var Bi = class {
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
}, Vi = {
	open: (e) => e.open,
	transitionStatus: (e) => e.transitionStatus,
	domReferenceElement: (e) => e.domReferenceElement,
	referenceElement: (e) => e.positionReference ?? e.referenceElement,
	floatingElement: (e) => e.floatingElement,
	floatingId: (e) => e.floatingId
}, Hi = class extends he {
	constructor(e) {
		let { syncOnly: t, nested: n, onOpenChange: r, triggerElements: i, ...a } = e;
		super({
			...a,
			positionReference: a.referenceElement,
			domReferenceElement: a.referenceElement
		}, {
			onOpenChange: r,
			dataRef: { current: {} },
			events: fi(),
			nested: n,
			triggerElements: i
		}, Vi), this.syncOnly = t;
	}
	syncOpenEvent = (e, t) => {
		(!e || !this.state.open || t != null && ht(t)) && (this.context.dataRef.current.openEvent = e ? t : void 0);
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
function Ui(e) {
	let { open: t = !1, onOpenChange: n, elements: r = {} } = e, i = jr(), a = hi() != null, o = _(() => new Hi({
		open: t,
		transitionStatus: void 0,
		onOpenChange: n,
		referenceElement: r.reference ?? null,
		floatingElement: r.floating ?? null,
		triggerElements: new Bi(),
		floatingId: i,
		syncOnly: !1,
		nested: a
	})).current;
	return A(() => {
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
function Wi(e) {
	return st && e.movementX === 0 && e.movementY === 0;
}
function Gi(e, t, n) {
	switch (e) {
		case "vertical": return t;
		case "horizontal": return n;
		default: return t || n;
	}
}
function Ki(e, t) {
	return Gi(t, e === "ArrowUp" || e === "ArrowDown", e === "ArrowLeft" || e === "ArrowRight");
}
function qi(e, t, n) {
	return Gi(t, e === "ArrowDown", n ? e === "ArrowLeft" : e === "ArrowRight") || e === "Enter" || e === " " || e === "";
}
function Ji(e, t, n) {
	return Gi(t, n ? e === bt : e === xt, e === Ct);
}
function Yi(e, t, n, r) {
	return t === "both" || t === "horizontal" && r ? e === "Escape" : Gi(t, n ? e === xt : e === bt, e === St);
}
function Xi(e, t) {
	let { listRef: n, activeIndex: r, onNavigate: i = () => {}, enabled: a = !0, selectedIndex: o = null, allowEscape: s = !1, loopFocus: c = !1, nested: l = !1, rtl: u = !1, virtual: d = !1, focusItemOnOpen: p = "auto", focusItemOnHover: m = !0, openOnArrowKeyDown: h = !0, disabledIndices: g = void 0, orientation: _ = "vertical", triggerOrientation: v = _, parentOrientation: y, id: b, resetOnPointerLeave: x = !0, externalTree: S, nestedReturnFocusRef: C, grid: w } = t, T = w != null, E = e.useState("open"), D = e.useState("floatingElement"), O = e.useState("domReferenceElement"), k = e.context.dataRef, j = Kt(D), M = Gt(O), N = L(j), F = hi(), I = gi(S), R = f.useRef(p), z = f.useRef(o ?? -1), B = f.useRef(null), V = f.useRef(!0), H = P((e) => {
		i(z.current === -1 ? null : z.current, e);
	}), ee = f.useRef(!!D), te = f.useRef(E), U = f.useRef(!1), W = f.useRef(!1), ne = f.useRef(null), re = L(g), ie = L(E), ae = L(o), G = L(x), oe = Ke(), se = Ke(), ce = P(() => {
		oe.cancel();
		function e(e) {
			d || (ne.current = gr(e, {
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
	A(() => {
		k.current.orientation = _;
	}, [k, _]), A(() => {
		E || (B.current = null), E && p === "auto" || (R.current = p);
	}, [E, p]), A(() => {
		a && (E && D ? (z.current = o ?? -1, R.current && o != null && (W.current = !0, H())) : ee.current && (z.current = -1, H()));
	}, [
		a,
		E,
		D,
		o,
		H
	]), A(() => {
		if (a) {
			if (!E) U.current = !1;
			else if (D) {
				if (r == null) {
					if (U.current = !1, ae.current != null) return;
					if (ee.current && (z.current = -1, ce()), (!te.current || !ee.current) && R.current && (B.current != null || R.current === !0 && B.current == null)) {
						let e = 0, t = () => {
							n.current[0] == null ? (e < 2 && (e ? (e) => se.request(e) : queueMicrotask)(t), e += 1) : (z.current = B.current == null || qi(B.current, v, u) || l ? Ln(n) : Rn(n), B.current = null, H());
						};
						t();
					}
				} else In(n.current, r) || (z.current = r, ce(), W.current = !1);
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
	]), A(() => {
		if (!a || D || !I || d || !ee.current) return;
		let e = I.nodesRef.current, t = e.find((e) => e.id === F)?.context?.elements.floating, n = gt(Y(O ?? t ?? null)), r = e.some((e) => e.context && X(e.context.elements.floating, n));
		t && !r && V.current && t.focus({ preventScroll: !0 });
	}, [
		a,
		D,
		O,
		I,
		F,
		d
	]), A(() => {
		te.current = E, ee.current = !!D;
	});
	let le = r != null, ue = P((e) => {
		if (!ie.current) return;
		let t = n.current.indexOf(e.currentTarget);
		t !== -1 && (z.current !== t || r !== t) && (z.current = t, H(e));
	}), de = P(() => y ?? I?.nodesRef.current.find((e) => e.id === F)?.context?.dataRef?.current.orientation), fe = P(() => Ln(n, re.current)), K = P((t) => {
		if (V.current = !1, U.current = !0, t.which === 229 || !ie.current && t.currentTarget === N.current) return;
		if (l && Yi(t.key, _, u, T)) {
			Ki(t.key, de()) || ut(t), e.setOpen(!1, qt(en, t.nativeEvent));
			let n = C?.current ?? O;
			J(n) && n.focus();
			return;
		}
		r != null && r !== z.current && !In(n.current, r) && (z.current = r);
		let i = z.current, a = Ln(n, g), o = Rn(n, g);
		if (M || (t.key === "Home" && (ut(t), z.current = a, H(t)), t.key === "End" && (ut(t), z.current = o, H(t))), w != null) {
			let e = w(t, z.current, n, _, c, u, g, a, o);
			if (e != null && e !== z.current && (z.current = e, H(t)), _ === "both") return;
		}
		if (Ki(t.key, _)) {
			ut(t);
			let e = gt(t.currentTarget.ownerDocument);
			if (E && !d && X(t.currentTarget, e) && !n.current.some((t) => t != null && X(t, e))) {
				z.current = qi(t.key, _, u) ? a : o, H(t), r === z.current && ce();
				return;
			}
			let { index: l, wrapped: f } = zn(n.current, i, {
				decrement: !qi(t.key, _, u),
				loopFocus: c,
				allowEscape: s,
				disabledIndices: g,
				minIndex: a,
				maxIndex: o
			});
			f && (U.current = !1), z.current = l, H(t);
		}
	}), pe = f.useMemo(() => ({
		onFocus(e) {
			U.current = !0, ue(e);
		},
		onClick({ currentTarget: e }) {
			d || e.focus({ preventScroll: !0 });
		},
		onMouseMove(e) {
			Wi(e) || (U.current = !0, W.current = !1, m && ue(e));
		},
		onPointerLeave(e) {
			if (!ie.current || !V.current || e.pointerType === "touch") return;
			U.current = !0;
			let t = e.relatedTarget;
			if (m && !n.current.includes(t) && G.current && (ne.current?.(), ne.current = null, z.current = -1, H(e), !d)) {
				let e = N.current, t = gt(Y(e));
				e && X(e, t) && e.focus({ preventScroll: !0 });
			}
		}
	}), [
		ue,
		ie,
		N,
		m,
		n,
		H,
		G,
		d
	]), me = f.useMemo(() => d && E && le && { "aria-activedescendant": `${b}-${r}` }, [
		d,
		E,
		le,
		b,
		r
	]), he = f.useMemo(() => ({
		...M ? {} : me,
		onKeyDown(t) {
			if (t.key === "Tab" && t.shiftKey && E && !d) {
				let n = vt(t.nativeEvent);
				if (n && !X(N.current, n)) return;
				ut(t);
				let r = qt(Qt, t.nativeEvent);
				e.setOpen(!1, r);
				let i = C?.current ?? O;
				!r.isCanceled && J(i) && i.focus();
			} else K(t);
		},
		onPointerMove(e) {
			Wi(e) || (V.current = !0);
		}
	}), [
		me,
		K,
		N,
		M,
		e,
		E,
		d,
		O,
		C
	]), ge = f.useMemo(() => {
		function t(t) {
			e.setOpen(!0, qt(en, t.nativeEvent, t.currentTarget));
		}
		function n(e) {
			p === "auto" && ft(e.nativeEvent) && (R.current = !d);
		}
		function r(e) {
			R.current = p, p === "auto" && pt(e.nativeEvent) && (R.current = !0);
		}
		return {
			onKeyDown(n) {
				let r = e.select("open");
				V.current = !1;
				let i = n.key.startsWith("Arrow"), a = Ji(n.key, de(), u), o = Ki(n.key, r ? _ : v), s = (l ? a : o) || n.key === "Enter" || n.key.trim() === "";
				if (d && r && (!l || Wt(n.currentTarget))) return K(n);
				if (r || h || !i) {
					if (s) {
						let e = Ki(n.key, de());
						B.current = l && e ? null : n.key;
					}
					l ? a && (ut(n), r ? (z.current = fe(), H(n), d && N.current?.focus()) : t(n)) : o && (ae.current != null && (z.current = ae.current), ut(n), !r && h ? t(n) : K(n), r && H(n));
				}
			},
			onFocus(t) {
				t.target === t.currentTarget && e.select("open") && !d && (z.current = -1, H(t));
			},
			onPointerDown: r,
			onPointerEnter: r,
			onMouseDown: n,
			onClick: n
		};
	}, [
		K,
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
		d,
		N
	]), _e = f.useMemo(() => ({
		...me,
		...ge
	}), [me, ge]);
	return f.useMemo(() => a ? {
		reference: _e,
		floating: he,
		item: pe,
		trigger: ge
	} : {}, [
		a,
		_e,
		he,
		ge,
		pe
	]);
}
// node_modules/@base-ui/react/floating-ui-react/hooks/useTypeahead.mjs
function Zi(e, t) {
	let { listRef: n, elementsRef: r, activeIndex: i, onMatch: a, disabledIndices: o, onTyping: s, enabled: c = !0, resetMs: l = 750, selectedIndex: u = null } = t, d = P(s), p = e.useState("open"), m = Ye(), h = f.useRef(""), g = f.useRef(u ?? i ?? -1), _ = f.useRef(null), v = P((e) => {
		function t(e) {
			return r?.current[e];
		}
		function s(e) {
			let n = t(e);
			return n && !Un(n) || n?.matches(":disabled") ? !1 : o == null || !Vn(pe, e, o);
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
		let f = n.current;
		if (h.current.length > 0 && e.key === " " && (ut(e), d?.(!0)), h.current.length > 0 && h.current[0] !== " " && c(f, h.current) === -1 && e.key !== " " && d?.(!1), f == null || e.key.length !== 1 || e.ctrlKey || e.metaKey || e.altKey) return;
		p && e.key !== " " && (ut(e), d?.(!0));
		let v = h.current === "";
		v && (g.current = u ?? i ?? -1), f.every((e, t) => e && s(t) ? e[0]?.toLowerCase() !== e[1]?.toLowerCase() : !0) && h.current === e.key && (h.current = "", g.current = _.current), h.current += e.key, m.start(l, () => {
			h.current = "", g.current = _.current, d?.(!1);
		});
		let y = ((v ? u ?? i ?? -1 : g.current) ?? 0) + 1, b = c(f, h.current, y);
		b === -1 ? e.key !== " " && (h.current = "", d?.(!1)) : (a?.(b, e), _.current = b);
	}), y = P((t) => {
		let n = t.relatedTarget, r = e.select("domReferenceElement"), i = e.select("floatingElement");
		X(r, n) || X(i, n) || (m.clear(), h.current = "", g.current = _.current, d?.(!1));
	});
	A(() => {
		(p || u === null) && (m.clear(), _.current = null, h.current !== "" && (h.current = "", d?.(!1)));
	}, [
		p,
		u,
		m,
		d
	]);
	let b = f.useMemo(() => ({
		onKeyDown: v,
		onBlur: y
	}), [v, y]);
	return f.useMemo(() => c ? {
		reference: b,
		floating: b
	} : {}, [c, b]);
}
// node_modules/@floating-ui/core/dist/floating-ui.core.mjs
function Qi(e, t, n) {
	let { reference: r, floating: i } = e, a = xn(t), o = Sn(t), s = bn(o), c = _n(t), l = a === "y", u = r.x + r.width / 2 - i.width / 2, d = r.y + r.height / 2 - i.height / 2, f = r[s] / 2 - i[s] / 2, p;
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
	let m = vn(t);
	return m && (p[o] += f * (m === "end" ? 1 : -1) * (n && l ? -1 : 1)), p;
}
async function $i(e, t) {
	t === void 0 && (t = {});
	let { x: n, y: r, platform: i, rects: a, elements: o, strategy: s } = e, { boundary: c = "clippingAncestors", rootBoundary: l = "viewport", elementContext: u = "floating", altBoundary: d = !1, padding: f = 0 } = gn(t, e), p = Pn(f), m = o[d ? u === "floating" ? "reference" : "floating" : u], h = Fn(await i.getClippingRect({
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
	}, y = Fn(i.convertOffsetParentRelativeRectToViewportRelativeRect ? await i.convertOffsetParentRelativeRectToViewportRelativeRect({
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
var ea = 50, ta = async (e, t, n) => {
	let { placement: r = "bottom", strategy: i = "absolute", middleware: a = [], platform: o } = n, s = o.detectOverflow ? o : {
		...o,
		detectOverflow: $i
	}, c = await (o.isRTL == null ? void 0 : o.isRTL(t)), l = await o.getElementRects({
		reference: e,
		floating: t,
		strategy: i
	}), { x: u, y: d } = Qi(l, r, c), f = r, p = 0, m = {};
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
		}, x && p < ea && (p++, typeof x == "object" && (x.placement && (f = x.placement), x.rects && (l = x.rects === !0 ? await o.getElementRects({
			reference: e,
			floating: t,
			strategy: i
		}) : x.rects), {x: u, y: d} = Qi(l, f, c)), n = -1);
	}
	return {
		x: u,
		y: d,
		placement: f,
		strategy: i,
		middlewareData: m
	};
}, na = function(e) {
	return e === void 0 && (e = {}), {
		name: "flip",
		options: e,
		async fn(t) {
			var n;
			let { placement: r, middlewareData: i, rects: a, initialPlacement: o, platform: s, elements: c } = t, { mainAxis: l = !0, crossAxis: u = !0, fallbackPlacements: d, fallbackStrategy: f = "bestFit", fallbackAxisSideDirection: p = "none", flipAlignment: m = !0, ...h } = gn(e, t);
			if ((n = i.arrow) != null && n.alignmentOffset) return {};
			let g = _n(r), _ = xn(o), v = _n(o) === o, y = await (s.isRTL == null ? void 0 : s.isRTL(c.floating)), b = d || (v || !m ? [Mn(o)] : wn(o)), x = p !== "none";
			!d && x && b.push(...jn(o, m, p, y));
			let S = [o, ...b], C = await s.detectOverflow(t, h), w = [], T = i.flip?.overflows || [];
			if (l && w.push(C[g]), u) {
				let e = Cn(r, a, y);
				w.push(C[e[0]], C[e[1]]);
			}
			if (T = [...T, {
				placement: r,
				overflows: w
			}], !w.every((e) => e <= 0)) {
				let e = (i.flip?.index || 0) + 1, t = S[e];
				if (t && (u !== "alignment" || _ === xn(t) || T.every((e) => xn(e.placement) !== _ || e.overflows[0] > 0))) return {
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
								let t = xn(e.placement);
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
}, ra = /*#__PURE__*/ new Set(["left", "top"]);
async function ia(e, t) {
	let { placement: n, platform: r, elements: i } = e, a = await (r.isRTL == null ? void 0 : r.isRTL(i.floating)), o = _n(n), s = vn(n), c = xn(n) === "y", l = ra.has(o) ? -1 : 1, u = a && c ? -1 : 1, d = gn(t, e), { mainAxis: f, crossAxis: p, alignmentAxis: m } = typeof d == "number" ? {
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
var aa = function(e) {
	return e === void 0 && (e = 0), {
		name: "offset",
		options: e,
		async fn(t) {
			var n;
			let { x: r, y: i, placement: a, middlewareData: o } = t, s = await ia(t, e);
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
}, oa = function(e) {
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
			} }, ...l } = gn(e, t), u = {
				x: n,
				y: r
			}, d = await a.detectOverflow(t, l), f = xn(i), p = yn(f), m = u[p], h = u[f], g = (e, t) => hn(t + d[e === "y" ? "top" : "left"], t, t - d[e === "y" ? "bottom" : "right"]);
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
}, sa = function(e) {
	return e === void 0 && (e = {}), {
		options: e,
		fn(t) {
			let { x: n, y: r, placement: i, rects: a, middlewareData: o } = t, { offset: s = 0, mainAxis: c = !0, crossAxis: l = !0 } = gn(e, t), u = {
				x: n,
				y: r
			}, d = xn(i), f = yn(d), p = u[f], m = u[d], h = gn(s, t), g = typeof h == "number" ? {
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
				let e = f === "y" ? "width" : "height", t = ra.has(_n(i)), n = a.reference[d] - a.floating[e] + (t && o.offset?.[d] || 0) + (t ? 0 : g.crossAxis), r = a.reference[d] + a.reference[e] + (t ? 0 : o.offset?.[d] || 0) - (t ? g.crossAxis : 0);
				m < n ? m = n : m > r && (m = r);
			}
			return {
				[f]: p,
				[d]: m
			};
		}
	};
}, ca = function(e) {
	return e === void 0 && (e = {}), {
		name: "size",
		options: e,
		async fn(t) {
			let { placement: n, rects: r, platform: i, elements: a } = t, { apply: o = () => {}, ...s } = gn(e, t), c = await i.detectOverflow(t, s), l = _n(n), u = vn(n), d = xn(n) === "y", { width: f, height: p } = r.floating, m, h;
			l === "top" || l === "bottom" ? (m = l, h = u === (await (i.isRTL == null ? void 0 : i.isRTL(a.floating)) ? "start" : "end") ? "left" : "right") : (h = l, m = u === "end" ? "top" : "bottom");
			let g = p - c.top - c.bottom, _ = f - c.left - c.right, v = ln(p - c[m], g), y = ln(f - c[h], _), b = t.middlewareData.shift, x = !b, S = v, C = y;
			b != null && b.enabled.x && (C = _), b != null && b.enabled.y && (S = g), x && !u && (d ? C = f - 2 * un(c.left, c.right) : S = p - 2 * un(c.top, c.bottom)), await o({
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
function la(e) {
	let t = Ne(e), n = parseFloat(t.width) || 0, r = parseFloat(t.height) || 0, i = J(e), a = i ? e.offsetWidth : n, o = i ? e.offsetHeight : r, s = dn(n) !== a || dn(r) !== o;
	return s && (n = a, r = o), {
		width: n,
		height: r,
		$: s
	};
}
function ua(e) {
	return be(e) ? e : e.contextElement;
}
function da(e) {
	let t = ua(e);
	if (!J(t)) return pn(1);
	let n = t.getBoundingClientRect(), { width: r, height: i, $: a } = la(t), o = (a ? dn(n.width) : n.width) / r, s = (a ? dn(n.height) : n.height) / i;
	return o && Number.isFinite(o) || (o = 1), s && Number.isFinite(s) || (s = 1), {
		x: o,
		y: s
	};
}
var fa = /*#__PURE__*/ pn(0);
function pa(e) {
	let t = q(e);
	return !je() || !t.visualViewport ? fa : {
		x: t.visualViewport.offsetLeft,
		y: t.visualViewport.offsetTop
	};
}
function ma(e, t, n) {
	return t === void 0 && (t = !1), !!n && t && n === q(e);
}
function ha(e, t, n, r) {
	t === void 0 && (t = !1), n === void 0 && (n = !1);
	let i = e.getBoundingClientRect(), a = ua(e), o = pn(1);
	t && (r ? be(r) && (o = da(r)) : o = da(e));
	let s = ma(a, n, r) ? pa(a) : pn(0), c = (i.left + s.x) / o.x, l = (i.top + s.y) / o.y, u = i.width / o.x, d = i.height / o.y;
	if (a && r) {
		let e = q(a), t = be(r) ? q(r) : r, n = e, i = Re(n);
		for (; i && t !== n;) {
			let e = da(i), t = i.getBoundingClientRect(), r = Ne(i), a = t.left + (i.clientLeft + parseFloat(r.paddingLeft)) * e.x, o = t.top + (i.clientTop + parseFloat(r.paddingTop)) * e.y;
			c *= e.x, l *= e.y, u *= e.x, d *= e.y, c += a, l += o, n = q(i), i = Re(n);
		}
	}
	return Fn({
		width: u,
		height: d,
		x: c,
		y: l
	});
}
function ga(e, t) {
	let n = Pe(e).scrollLeft;
	return t ? t.left + n : ha(ve(e)).left + n;
}
function _a(e, t) {
	let n = e.getBoundingClientRect();
	return {
		x: n.left + t.scrollLeft - ga(e, n),
		y: n.top + t.scrollTop
	};
}
function va(e) {
	let { elements: t, rect: n, offsetParent: r, strategy: i } = e, a = i === "fixed", o = ve(r), s = t ? we(t.floating) : !1;
	if (r === o || s && a) return n;
	let c = {
		scrollLeft: 0,
		scrollTop: 0
	}, l = pn(1), u = pn(0), d = J(r);
	if ((d || !a) && ((_e(r) !== "body" || Se(o)) && (c = Pe(r)), d)) {
		let e = ha(r);
		l = da(r), u.x = e.x + r.clientLeft, u.y = e.y + r.clientTop;
	}
	let f = o && !d && !a ? _a(o, c) : pn(0);
	return {
		width: n.width * l.x,
		height: n.height * l.y,
		x: n.x * l.x - c.scrollLeft * l.x + u.x + f.x,
		y: n.y * l.y - c.scrollTop * l.y + u.y + f.y
	};
}
function ya(e) {
	return e.getClientRects ? Array.from(e.getClientRects()) : [];
}
function ba(e) {
	let t = Pe(e), n = e.ownerDocument.body, r = un(e.scrollWidth, e.clientWidth, n.scrollWidth, n.clientWidth), i = un(e.scrollHeight, e.clientHeight, n.scrollHeight, n.clientHeight), a = -t.scrollLeft + ga(e), o = -t.scrollTop;
	return Ne(n).direction === "rtl" && (a += un(e.clientWidth, n.clientWidth) - r), {
		width: r,
		height: i,
		x: a,
		y: o
	};
}
var xa = 25;
function Sa(e, t, n) {
	n === void 0 && (n = "viewport");
	let r = n === "layoutViewport", i = q(e), a = ve(e), o = i.visualViewport, s = a.clientWidth, c = a.clientHeight, l = 0, u = 0;
	if (o) {
		let e = !je() || t === "fixed";
		r ? e || (l = -o.offsetLeft, u = -o.offsetTop) : (s = o.width, c = o.height, e && (l = o.offsetLeft, u = o.offsetTop));
	}
	if (ga(a) <= 0) {
		let e = a.ownerDocument, t = e.body, n = getComputedStyle(t), r = e.compatMode === "CSS1Compat" && parseFloat(n.marginLeft) + parseFloat(n.marginRight) || 0, i = Math.abs(a.clientWidth - t.clientWidth - r), o = getComputedStyle(a).scrollbarGutter === "stable both-edges" ? i / 2 : i;
		o <= xa && (s -= o);
	}
	return {
		width: s,
		height: c,
		x: l,
		y: u
	};
}
function Ca(e, t) {
	let n = ha(e, !0, t === "fixed"), r = n.top + e.clientTop, i = n.left + e.clientLeft, a = da(e);
	return {
		width: e.clientWidth * a.x,
		height: e.clientHeight * a.y,
		x: i * a.x,
		y: r * a.y
	};
}
function wa(e, t, n) {
	let r;
	if (t === "viewport" || t === "layoutViewport") r = Sa(e, n, t);
	else if (t === "document") r = ba(ve(e));
	else if (be(t)) r = Ca(t, n);
	else {
		let n = pa(e);
		r = {
			x: t.x - n.x,
			y: t.y - n.y,
			width: t.width,
			height: t.height
		};
	}
	return Fn(r);
}
function Ta(e, t) {
	let n = t.get(e);
	if (n) return n;
	let r = Le(e, [], !1).filter((e) => be(e) && _e(e) !== "body"), i = null, a = Ne(e).position === "fixed", o = a ? Fe(e) : e;
	for (; be(o) && !Me(o);) {
		let e = Ne(o), t = ke(o), n = i ? i.position : a ? "fixed" : "";
		!t && (n === "fixed" || n === "absolute" && e.position === "static") ? r = r.filter((e) => e !== o) : i = e, o = Fe(o);
	}
	return t.set(e, r), r;
}
function Ea(e) {
	let { element: t, boundary: n, rootBoundary: r, strategy: i } = e, a = [...n === "clippingAncestors" ? we(t) ? [] : Ta(t, this._c) : [].concat(n), r], o = wa(t, a[0], i), s = o.top, c = o.right, l = o.bottom, u = o.left;
	for (let e = 1; e < a.length; e++) {
		let n = wa(t, a[e], i);
		s = un(n.top, s), c = ln(n.right, c), l = ln(n.bottom, l), u = un(n.left, u);
	}
	return {
		width: c - u,
		height: l - s,
		x: u,
		y: s
	};
}
function Da(e) {
	let { width: t, height: n } = la(e);
	return {
		width: t,
		height: n
	};
}
function Oa(e, t, n) {
	let r = J(t), i = ve(t), a = n === "fixed", o = ha(e, !0, a, t), s = {
		scrollLeft: 0,
		scrollTop: 0
	}, c = pn(0);
	if ((r || !a) && ((_e(t) !== "body" || Se(i)) && (s = Pe(t)), r)) {
		let e = ha(t, !0, a, t);
		c.x = e.x + t.clientLeft, c.y = e.y + t.clientTop;
	}
	!r && i && (c.x = ga(i));
	let l = i && !r && !a ? _a(i, s) : pn(0);
	return {
		x: o.left + s.scrollLeft - c.x - l.x,
		y: o.top + s.scrollTop - c.y - l.y,
		width: o.width,
		height: o.height
	};
}
function ka(e) {
	return Ne(e).position === "static";
}
function Aa(e, t) {
	if (!J(e) || Ne(e).position === "fixed") return null;
	if (t) return t(e);
	let n = e.offsetParent;
	return ve(e) === n && (n = n.ownerDocument.body), n;
}
function ja(e, t) {
	let n = q(e);
	if (we(e)) return n;
	if (!J(e)) {
		let t = Fe(e);
		for (; t && !Me(t);) {
			if (be(t) && !ka(t)) return t;
			t = Fe(t);
		}
		return n;
	}
	let r = Aa(e, t);
	for (; r && Ce(r) && ka(r);) r = Aa(r, t);
	return r && Me(r) && ka(r) && !ke(r) ? n : r || Ae(e) || n;
}
var Ma = async function(e) {
	let t = this.getOffsetParent || ja, n = this.getDimensions, r = await n(e.floating);
	return {
		reference: Oa(e.reference, await t(e.floating), e.strategy),
		floating: {
			x: 0,
			y: 0,
			width: r.width,
			height: r.height
		}
	};
};
function Na(e) {
	return Ne(e).direction === "rtl";
}
var Pa = {
	convertOffsetParentRelativeRectToViewportRelativeRect: va,
	getDocumentElement: ve,
	getClippingRect: Ea,
	getOffsetParent: ja,
	getElementRects: Ma,
	getClientRects: ya,
	getDimensions: Da,
	getScale: da,
	isElement: be,
	isRTL: Na
};
function Fa(e, t) {
	return e.x === t.x && e.y === t.y && e.width === t.width && e.height === t.height;
}
function Ia(e, t, n) {
	let r = null, i, a = ve(e);
	function o() {
		var e;
		clearTimeout(i), (e = r) == null || e.disconnect(), r = null;
	}
	function s(n, c) {
		n === void 0 && (n = !1), c === void 0 && (c = 1), o();
		let l = e.getBoundingClientRect(), { left: u, top: d, width: f, height: p } = l;
		if (n || t(), !f || !p) return;
		let m = fn(d), h = fn(a.clientWidth - (u + f)), g = fn(a.clientHeight - (d + p)), _ = fn(u), v = {
			rootMargin: -m + "px " + -h + "px " + -g + "px " + -_ + "px",
			threshold: un(0, ln(1, c)) || 1
		}, y = !0;
		function b(t) {
			let n = t[0].intersectionRatio;
			if (!Fa(l, e.getBoundingClientRect())) return s();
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
function La(e, t, n, r) {
	r === void 0 && (r = {});
	let { ancestorScroll: i = !0, ancestorResize: a = !0, elementResize: o = typeof ResizeObserver == "function", layoutShift: s = typeof IntersectionObserver == "function", animationFrame: c = !1 } = r, l = ua(e), u = i || a ? [...l ? Le(l) : [], ...t ? Le(t) : []] : [];
	u.forEach((e) => {
		i && e.addEventListener("scroll", n), a && e.addEventListener("resize", n);
	});
	let d = l && s ? Ia(l, n, a) : null, f = -1, p = null;
	o && (p = new ResizeObserver((e) => {
		let [r] = e;
		r && r.target === l && p && t && (p.unobserve(t), cancelAnimationFrame(f), f = requestAnimationFrame(() => {
			var e;
			(e = p) == null || e.observe(t);
		})), n();
	}), l && !c && p.observe(l), t && p.observe(t));
	let m, h = c ? ha(e) : null;
	c && g();
	function g() {
		let t = ha(e);
		h && !Fa(h, t) && n(), h = t, m = requestAnimationFrame(g);
	}
	return n(), () => {
		var e;
		u.forEach((e) => {
			i && e.removeEventListener("scroll", n), a && e.removeEventListener("resize", n);
		}), d?.(), (e = p) == null || e.disconnect(), p = null, c && cancelAnimationFrame(m);
	};
}
var Ra = aa, za = oa, Ba = na, Va = ca, Ha = sa, Ua = (e, t, n) => {
	let r = /* @__PURE__ */ new Map(), i = n ?? {}, a = {
		...Pa,
		...i.platform,
		_c: r
	};
	return ta(e, t, {
		...i,
		platform: a
	});
}, Wa = typeof document < "u" ? f.useLayoutEffect : function() {};
function Ga(e, t) {
	if (e === t) return !0;
	if (typeof e != typeof t) return !1;
	if (typeof e == "function" && e.toString() === t.toString()) return !0;
	let n, r, i;
	if (e && t && typeof e == "object") {
		if (Array.isArray(e)) {
			if (n = e.length, n !== t.length) return !1;
			for (r = n; r-- !== 0;) if (!Ga(e[r], t[r])) return !1;
			return !0;
		}
		if (i = Object.keys(e), n = i.length, n !== Object.keys(t).length) return !1;
		for (r = n; r-- !== 0;) if (!{}.hasOwnProperty.call(t, i[r])) return !1;
		for (r = n; r-- !== 0;) {
			let n = i[r];
			if (!(n === "_owner" && e.$$typeof) && !Ga(e[n], t[n])) return !1;
		}
		return !0;
	}
	return e !== e && t !== t;
}
function Ka(e) {
	return typeof window > "u" ? 1 : (e.ownerDocument.defaultView || window).devicePixelRatio || 1;
}
function qa(e, t) {
	let n = Ka(e);
	return Math.round(t * n) / n;
}
function Ja(e) {
	let t = f.useRef(e);
	return Wa(() => {
		t.current = e;
	}), t;
}
function Ya(e) {
	e === void 0 && (e = {});
	let { placement: t = "bottom", strategy: n = "absolute", middleware: r = [], platform: i, elements: { reference: a, floating: o } = {}, transform: s = !0, whileElementsMounted: c, open: l } = e, [u, d] = f.useState({
		x: 0,
		y: 0,
		strategy: n,
		placement: t,
		middlewareData: {},
		isPositioned: !1
	}), [p, m] = f.useState(r);
	Ga(p, r) || m(r);
	let [h, g] = f.useState(null), [_, v] = f.useState(null), y = f.useCallback((e) => {
		e !== C.current && (C.current = e, g(e));
	}, []), b = f.useCallback((e) => {
		e !== T.current && (T.current = e, v(e));
	}, []), x = a || h, S = o || _, C = f.useRef(null), T = f.useRef(null), E = f.useRef(u), D = c != null, O = Ja(c), k = Ja(i), A = Ja(l), j = f.useCallback(() => {
		if (!C.current || !T.current) return;
		let e = {
			placement: t,
			strategy: n,
			middleware: p
		};
		k.current && (e.platform = k.current), Ua(C.current, T.current, e).then((e) => {
			let t = {
				...e,
				isPositioned: A.current !== !1
			};
			M.current && !Ga(E.current, t) && (E.current = t, w.flushSync(() => {
				d(t);
			}));
		});
	}, [
		p,
		t,
		n,
		k,
		A
	]);
	Wa(() => {
		l === !1 && E.current.isPositioned && (E.current.isPositioned = !1, d((e) => ({
			...e,
			isPositioned: !1
		})));
	}, [l]);
	let M = f.useRef(!1);
	Wa(() => (M.current = !0, () => {
		M.current = !1;
	}), []), Wa(() => {
		if (x && (C.current = x), S && (T.current = S), x && S) {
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
	let N = f.useMemo(() => ({
		reference: C,
		floating: T,
		setReference: y,
		setFloating: b
	}), [y, b]), P = f.useMemo(() => ({
		reference: x,
		floating: S
	}), [x, S]), F = f.useMemo(() => {
		let e = {
			position: n,
			left: 0,
			top: 0
		};
		if (!P.floating) return e;
		let t = qa(P.floating, u.x), r = qa(P.floating, u.y);
		return s ? {
			...e,
			transform: "translate(" + t + "px, " + r + "px)",
			...Ka(P.floating) >= 1.5 && { willChange: "transform" }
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
	return f.useMemo(() => ({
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
var Xa = (e, t) => {
	let n = Ra(e);
	return {
		name: n.name,
		fn: n.fn,
		options: [e, t]
	};
}, Za = (e, t) => {
	let n = za(e);
	return {
		name: n.name,
		fn: n.fn,
		options: [e, t]
	};
}, Qa = (e, t) => ({
	fn: Ha(e).fn,
	options: [e, t]
}), $a = (e, t) => {
	let n = Ba(e);
	return {
		name: n.name,
		fn: n.fn,
		options: [e, t]
	};
}, eo = (e, t) => {
	let n = Va(e);
	return {
		name: n.name,
		fn: n.fn,
		options: [e, t]
	};
}, to = /*#__PURE__*/ f.createContext(void 0), no = /*#__PURE__*/ f.createContext(void 0);
function ro() {
	let e = f.useContext(to);
	if (e === void 0) throw Error(B(60));
	return e;
}
function io() {
	let e = f.useContext(no);
	if (e === void 0) throw Error(B(61));
	return e;
}
// node_modules/@base-ui/react/field/control/FieldControlDataAttributes.mjs
var ao = "data-valid", oo = "data-invalid", so = {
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
}, co = {
	disabled: !1,
	valid: null,
	touched: !1,
	dirty: !1,
	filled: !1,
	focused: !1
}, lo = { valid(e) {
	return e === null ? null : e ? { [ao]: "" } : { [oo]: "" };
} }, uo = {
	invalid: void 0,
	name: void 0,
	validityData: {
		state: so,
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
	state: co,
	registerFieldControl: K,
	validation: {
		getValidationProps: (e, t = me) => t,
		inputRef: { current: null },
		registeredInputs: /* @__PURE__ */ new Map(),
		registerInput: K,
		getInputControl: () => null,
		commit: async () => {},
		change: K
	}
}, fo = /*#__PURE__*/ f.createContext(uo);
function po(e = !0) {
	let t = f.useContext(fo);
	if (t.setValidityData === K && !e) throw Error(B(28));
	return t;
}
// node_modules/@base-ui/react/internals/field-register-control/useRegisterFieldControl.mjs
function mo(e, t, n, r, i = !0, a) {
	let { registerFieldControl: o } = po(), s = _(() => Symbol());
	A(() => {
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
	]), A(() => {
		let e = s.current;
		return () => {
			o(e, void 0);
		};
	}, [o, s]);
}
// node_modules/@base-ui/react/internals/useBaseUiId.mjs
function ho(e) {
	return jr(e, "base-ui");
}
// node_modules/@base-ui/react/internals/labelable-provider/LabelableContext.mjs
var go = /*#__PURE__*/ f.createContext({
	controlId: void 0,
	registerControlId: K,
	resetControlId: K,
	labelId: void 0,
	setLabelId: K,
	messageIds: [],
	setMessageIds: K,
	getDescriptionProps: (e) => e
});
function _o() {
	return f.useContext(go);
}
// node_modules/@base-ui/react/internals/labelable-provider/useLabelableId.mjs
function vo(e = {}) {
	let { id: t, enabled: n = !0 } = e, { controlId: r, registerControlId: i, resetControlId: a } = _o(), o = ho(), s = _(() => Symbol()), c = f.useRef(!1), l = f.useRef(!1), u = P(() => {
		c.current && i !== K && (c.current = !1, i(s.current, void 0));
	});
	return A(() => {
		if (!n || i === K) {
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
	]), A(() => u, [u]), (n ? r : void 0) ?? t ?? o;
}
// node_modules/@base-ui/utils/areArraysEqual.mjs
function yo(e, t, n = Object.is) {
	let { length: r } = e;
	if (r !== t.length) return !1;
	for (let i = 0; i < r; i += 1) if (!n(e[i], t[i])) return !1;
	return !0;
}
// node_modules/@base-ui/react/internals/itemEquality.mjs
var bo = (e, t) => Object.is(e, t);
function xo(e, t, n) {
	return e == null || t == null ? Object.is(e, t) : n(e, t);
}
function So(e, t, n) {
	return Array.isArray(e) && Array.isArray(t) ? !yo(e, t, (e, t) => xo(e, t, n)) : e !== t;
}
function Co(e, t, n) {
	return e ? e.some((e) => e !== void 0 && xo(t, e, n)) : !1;
}
function wo(e, t, n) {
	return e ? e.findIndex((e) => e !== void 0 && xo(e, t, n)) : -1;
}
function To(e, t) {
	if (t !== bo) return (n) => Co(e, n, t);
	let n = new Set(e);
	return n.delete(void 0), (t) => n.has(t) && (t !== 0 || e.some((e) => Object.is(t, e)));
}
function Eo(e, t, n, r) {
	let i = r && Array.isArray(t) ? e.findIndex(To(t, n)) : wo(e, t, n);
	return i === -1 ? null : i;
}
function Do(e, t, n, r, i, a) {
	return Co(r, t, i) ? a != null && e > a && Co(r, n[a], i) ? a : e : e === a ? Eo(n, r, i, !0) : a;
}
function Oo(e, t, n) {
	return e.filter((e) => !xo(t, e, n));
}
// node_modules/@base-ui/react/internals/serializeValue.mjs
function ko(e) {
	if (e == null) return "";
	if (typeof e == "string") return e;
	try {
		return JSON.stringify(e);
	} catch {
		return String(e);
	}
}
// node_modules/@base-ui/react/internals/resolveValueLabel.mjs
function Ao(e) {
	return typeof e == "object" && !!e && Array.isArray(e.items);
}
function jo(e) {
	return Ao(e?.[0]);
}
function Mo(e) {
	return jo(e) ? e.flatMap((e) => e.items) : e;
}
function No(e) {
	if (!Array.isArray(e)) return e != null && "null" in e;
	let t = e;
	if (jo(t)) {
		for (let e of t) for (let t of e.items) if (t && t.value == null && t.label != null) return !0;
		return !1;
	}
	for (let e of t) if (e && e.value == null && e.label != null) return !0;
	return !1;
}
function Po(e, t) {
	if (t && e != null) return t(e) ?? "";
	if (e && typeof e == "object") {
		if ("label" in e && e.label != null) return String(e.label);
		if ("value" in e) return String(e.value);
	}
	return ko(e);
}
function Fo(e, t) {
	return t && e != null ? t(e) ?? "" : e && typeof e == "object" && "value" in e && "label" in e ? ko(e.value) : ko(e);
}
function Io(e, t, n) {
	function r() {
		return Po(e, n);
	}
	if (n && e != null) return n(e);
	if (e && typeof e == "object" && "label" in e && e.label != null) return e.label;
	if (t && !Array.isArray(t)) return (Object.hasOwn(t, e) ? t[e] : void 0) ?? r();
	if (Array.isArray(t)) {
		let n = Mo(t);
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
function Lo(e, t, n) {
	return e.reduce((e, r, i) => (i > 0 && e.push(", "), e.push(/*#__PURE__*/ (0, T.jsx)(f.Fragment, { children: Io(r, t, n) }, i)), e), []);
}
// node_modules/@base-ui/react/select/store.mjs
var Ro = {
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
		return t == null ? !1 : n && Array.isArray(t) ? t.length > 0 : Fo(t, r) !== "";
	},
	hasNullItemLabel: (e, t) => t ? No(e.items) : !1,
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
		return e.multiple ? Array.isArray(r) && r.some((e) => xo(t, e, n)) : xo(t, r, n);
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
}, zo = /*#__PURE__*/ f.createContext({
	elementRef: { current: null },
	formRef: { current: { fields: /* @__PURE__ */ new Map() } },
	errors: {},
	clearErrors: K,
	validationMode: "onSubmit",
	submitCountRef: { current: 0 }
});
function Bo() {
	return f.useContext(zo);
}
// node_modules/@base-ui/react/internals/useValueChanged.mjs
function Vo(e, t) {
	let n = f.useRef(e), r = P(t);
	A(() => {
		n.current !== e && r(n.current), n.current = e;
	}, [e, r]);
}
// node_modules/@base-ui/utils/useEnhancedClickHandler.mjs
function Ho(e) {
	let t = f.useRef(""), n = f.useCallback((n) => {
		n.defaultPrevented || (t.current = n.pointerType, e(n, n.pointerType));
	}, [e]);
	return {
		onClick: f.useCallback((n) => {
			n.detail === 0 ? e(n, "keyboard") : ("pointerType" in n ? e(n, n.pointerType) : e(n, t.current), t.current = "");
		}, [e]),
		onPointerDown: n
	};
}
// node_modules/@base-ui/react/utils/useOpenInteractionType.mjs
function Uo(e, t) {
	let { onClick: n, onPointerDown: r } = Ho(P((n, r) => {
		(typeof e == "function" ? e() : e) || t(r || (nt ? "touch" : ""));
	}));
	return f.useMemo(() => ({
		onClick: n,
		onPointerDown: r
	}), [n, r]);
}
function Wo(e) {
	let [t, n] = f.useState(null), r = Uo(e, n);
	return Vo(e, (t) => {
		t && !e && n(null);
	}), f.useMemo(() => ({
		openMethod: t,
		triggerProps: r
	}), [t, r]);
}
// node_modules/@base-ui/utils/clamp.mjs
function Go(e, t = -(2 ** 53 - 1), n = 2 ** 53 - 1) {
	return Math.max(t, Math.min(e, n));
}
function Ko(e, t) {
	return Math.max(0, e - t);
}
function qo(e, t) {
	if (t <= 0) return 0;
	let n = Go(e, 0, t), r = n, i = t - n, a = r <= 1, o = i <= 1;
	return a && o ? r <= i ? 0 : t : a ? 0 : o ? t : n;
}
// node_modules/@base-ui/react/select/root/SelectRoot.mjs
function Jo(e) {
	let { id: t, value: n, defaultValue: r = null, onValueChange: i, open: a, defaultOpen: o = !1, onOpenChange: s, name: c, form: l, autoComplete: u, disabled: d = !1, readOnly: p = !1, required: g = !1, modal: y = !0, actionsRef: b, inputRef: x, onOpenChangeComplete: S, items: C, multiple: w = !1, itemToStringLabel: j, itemToStringValue: M, isItemEqualToValue: N = bo, highlightItemOnHover: F = !0, children: I } = e, { clearErrors: R } = Bo(), { setDirty: z, setTouched: B, setFocused: V, validityData: H, setFilled: ee, name: te, disabled: U, validation: W, validationMode: ne } = po(), re = vo({ id: t }), ie = U || d, ae = te ?? c, [G, oe] = k({
		controlled: n,
		default: w ? r ?? pe : r,
		name: "Select",
		state: "value"
	}), [se, ce] = k({
		controlled: a,
		default: o,
		name: "Select",
		state: "open"
	}), le = f.useRef([]), ue = f.useRef([]), de = f.useRef(null), fe = f.useRef(null), ge = f.useRef(0), _e = f.useRef(null), q = f.useRef([]), ve = f.useRef(!1), ye = f.useRef(null), be = f.useRef(null), J = f.useRef({
		allowSelectedMouseUp: !1,
		allowUnselectedMouseUp: !1,
		dragY: 0
	}), xe = f.useRef(!1), Se = f.useRef(G), { openMethod: Ce, triggerProps: we } = Wo(se), Te = _(() => new he({
		id: re,
		labelId: void 0,
		modal: y,
		multiple: w,
		disabled: ie,
		readOnly: p,
		required: g,
		highlightItemOnHover: F,
		itemToStringLabel: j,
		itemToStringValue: M,
		isItemEqualToValue: N,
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
			multiple: w,
			disabled: ie,
			readOnly: p,
			isItemEqualToValue: N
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
		listRef: le,
		popupRef: de,
		scrollHandlerRef: fe,
		scrollArrowsMountedCountRef: ge,
		valueRef: _e,
		valuesRef: q,
		labelsRef: ue,
		typingRef: ve,
		selectionRef: J,
		firstItemTextRef: ye,
		selectedItemTextRef: be,
		alignItemWithTriggerActiveRef: xe,
		initialValueRef: Se
	}, Ro)).current, [Ee, De] = f.useState(!1), { mounted: Oe, transitionStatus: ke, forceUnmount: Ae } = Li({
		open: se,
		ref: de,
		preventUnmountOnClose: Ee,
		setPreventUnmountOnClose: De,
		onUnmount() {
			Te.update({
				activeIndex: null,
				openMethod: null,
				scrollUpArrowVisible: !1,
				scrollDownArrowVisible: !1
			}), S?.(!1);
		}
	}), je = Te.useState("activeIndex"), Me = Te.useState("selectedIndex"), Ne = Te.useState("triggerElement"), Pe = Te.useState("positionerElement"), Fe = D(Ce), Ie = Ce ?? Fe, Le = f.useMemo(() => w ? "" : Fo(G, M), [
		w,
		G,
		M
	]), Re = f.useMemo(() => w && Array.isArray(G) ? G.map((e) => Fo(e, M)) : Fo(G, M), [
		w,
		G,
		M
	]);
	mo(L(Ne), re, G, P(() => Re), !ie, c);
	let ze = w ? Array.isArray(G) && G.length > 0 : G != null && Le !== "";
	A(() => {
		ee(ze);
	}, [ze, ee]), A(function() {
		let e = Eo(q.current, G, N, w);
		e === null && (be.current = null), se || Te.set("selectedIndex", e);
	}, [
		w,
		se,
		G,
		N,
		Te
	]), Vo(G, () => {
		R(ae), z(So(G, H.initialValue, N)), W.change(G);
	});
	let Y = P((e, t) => {
		let n = t, r = zi(n);
		s?.(e, n), t.isCanceled || (e || De(r()), ce(e), e || t.reason !== "focus-out" && t.reason !== "outside-press" || (B(!0), V(!1), ne === "onBlur" && W.commit(G)));
	});
	f.useImperativeHandle(b, () => ({
		unmount: Ae,
		close: () => {
			Te.state.open && Y(!1, qt(on));
		}
	}), [
		Ae,
		Y,
		Te
	]);
	let Be = P((e, t) => {
		i?.(e, t), t.isCanceled || oe(e);
	}), Ve = P((e) => {
		let t = Ko(e.scrollHeight, e.clientHeight), n = qo(e.scrollTop, t), r = n > 0, i = n < t;
		Te.set("scrollUpArrowVisible", r), Te.set("scrollDownArrowVisible", i);
	}), He = Ui({
		open: se,
		onOpenChange: Y,
		elements: {
			reference: Ne,
			floating: Pe
		}
	}), Ue = Di(He, {
		enabled: !ie,
		event: "mousedown"
	}), We = Ai(He), Ge = Xi(He, {
		enabled: !ie,
		listRef: le,
		activeIndex: je,
		selectedIndex: Me,
		disabledIndices: pe,
		onNavigate(e) {
			(e !== null || se) && Te.set("activeIndex", e);
		},
		focusItemOnHover: F
	}), Ke = Zi(He, {
		enabled: !ie && (se || !p && !w),
		listRef: ue,
		activeIndex: je,
		selectedIndex: Me,
		disabledIndices: (e) => O(le.current[e]),
		onMatch(e) {
			se ? Te.set("activeIndex", e) : Be(q.current[e], qt(Jt));
		},
		onTyping(e) {
			ve.current = e;
		}
	}), qe = f.useMemo(() => Rr(Ke.reference, Ge.reference, We.reference, Ue.reference, we), [
		Ue.reference,
		Ke.reference,
		Ge.reference,
		We.reference,
		we
	]), Je = f.useMemo(() => Rr(Ri, Ke.floating, Ge.floating, We.floating), [
		Ke.floating,
		Ge.floating,
		We.floating
	]), Ye = Ge.item ?? me, Xe = f.useMemo(() => ({
		props: Ye,
		multiple: w,
		disabled: ie,
		readOnly: p,
		isItemEqualToValue: N
	}), [
		Ye,
		w,
		ie,
		p,
		N
	]);
	Te.useContextCallback("setValue", Be), Te.useContextCallback("setOpen", Y), Te.useContextCallback("handleScrollArrowVisibility", Ve), Te.useContextCallback("onOpenChangeComplete", S), E(() => {
		Te.update({
			popupProps: Je,
			triggerProps: qe,
			itemRoot: Xe
		});
	}), Te.useSyncedValues({
		id: re,
		modal: y,
		multiple: w,
		disabled: ie,
		readOnly: p,
		required: g,
		highlightItemOnHover: F,
		value: G,
		open: se,
		mounted: Oe,
		transitionStatus: ke,
		popupProps: Je,
		triggerProps: qe,
		itemRoot: Xe,
		items: C,
		itemToStringLabel: j,
		itemToStringValue: M,
		isItemEqualToValue: N,
		openMethod: Ie
	});
	let Ze = v(x, W.inputRef), Qe = w ? void 0 : ae, $e = f.useMemo(() => !w || !Array.isArray(G) || !ae ? null : G.map((e) => {
		let t = Fo(e, M);
		return /*#__PURE__*/ (0, T.jsx)("input", {
			type: "hidden",
			form: l,
			name: ae,
			value: t,
			disabled: ie
		}, t);
	}), [
		w,
		G,
		l,
		ae,
		M,
		ie
	]);
	return /*#__PURE__*/ (0, T.jsxs)(to.Provider, {
		value: Te,
		children: [
			/*#__PURE__*/ (0, T.jsx)(no.Provider, {
				value: He,
				children: I
			}),
			/*#__PURE__*/ (0, T.jsx)("input", {
				...W.getValidationProps(ie, {
					onFocus() {
						Te.state.triggerElement?.focus({ focusVisible: !0 });
					},
					onChange(e) {
						if (e.nativeEvent.defaultPrevented || ie || p) return;
						let t = e.currentTarget.value, n = qt(Jt, e.nativeEvent);
						function r() {
							if (w) return;
							let e = t.toLowerCase(), r = q.current.findIndex((t) => Fo(t, M).toLowerCase() === e || Po(t, j).toLowerCase() === e);
							r === -1 && (r = q.current.findIndex((t, n) => {
								let r = ue.current[n];
								return r != null && r.toLowerCase() === e;
							}));
							let i = q.current[r];
							i != null && Be(i, n);
						}
						Te.set("forceMount", !0), queueMicrotask(r);
					}
				}),
				id: re && Qe == null ? `${re}-hidden-input` : void 0,
				form: l,
				name: Qe,
				autoComplete: u,
				value: Le,
				disabled: ie,
				required: g && !(w && ze),
				readOnly: p,
				ref: Ze,
				style: ae ? h : m,
				tabIndex: -1,
				"aria-hidden": !0,
				suppressHydrationWarning: !0
			}),
			$e
		]
	});
}
// node_modules/@base-ui/react/utils/resolveAriaLabelledBy.mjs
function Yo(e, t) {
	return e ?? t;
}
// node_modules/@base-ui/react/internals/field-root-context/useSetFieldFocused.mjs
function Xo(e, t, n) {
	let { setFocused: r, focusOwnerRef: i } = po(), a = P((t) => {
		(t ? !e : i.current === a) && (i.current = t && a, n?.(t), r(t));
	});
	return A(() => {
		let e = t.current;
		return e?.getRootNode()?.activeElement === e && a(!0), () => a(!1);
	}, [
		e,
		t,
		a
	]), a;
}
// node_modules/@base-ui/react/utils/getPseudoElementBounds.mjs
var Zo = 5;
function Qo(e, t) {
	let n = $o(t);
	return e.clientX >= n.left - Zo && e.clientX <= n.right + Zo && e.clientY >= n.top - Zo && e.clientY <= n.bottom + Zo;
}
function $o(e) {
	let t = e.getBoundingClientRect(), n = q(e);
	if (lt) return t;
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
var es = /*#__PURE__*/ f.createContext(void 0);
function ts(e = !1) {
	let t = f.useContext(es);
	if (t === void 0 && !e) throw Error(B(16));
	return t;
}
// node_modules/@base-ui/react/utils/useFocusableWhenDisabled.mjs
function ns(e) {
	let { focusableWhenDisabled: t, disabled: n, composite: r = !1, tabIndex: i = 0, isNativeButton: a } = e, o = r && t !== !1, s = r && t === !1;
	return { props: f.useMemo(() => {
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
function rs(e, t, { detail: n = 0, pointerType: r = "" } = {}) {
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
function is(e = {}) {
	let { disabled: t = !1, focusableWhenDisabled: n, tabIndex: r = 0, native: i = !0, composite: a } = e, o = f.useRef(null), s = ts(!0), c = a ?? s !== void 0, { props: l } = ns({
		focusableWhenDisabled: n,
		disabled: t,
		composite: c,
		tabIndex: r,
		isNativeButton: i
	}), u = f.useCallback(() => {
		let e = o.current;
		as(e) && c && t && l.disabled === void 0 && e.disabled && (e.disabled = !1);
	}, [
		t,
		l.disabled,
		c
	]);
	return A(u, [u]), {
		getButtonProps: f.useCallback((e = {}) => {
			let { onClick: n, onMouseDown: r, onKeyUp: a, onKeyDown: o, onPointerDown: s, ...u } = e;
			return Rr({
				onClick(e) {
					t ? e.preventDefault() : n?.(e);
				},
				onMouseDown(e) {
					t || r?.(e);
				},
				onKeyDown(e) {
					if (t || (Jr(e), o?.(e), e.baseUIHandlerPrevented)) return;
					let n = e.target === e.currentTarget, r = e.currentTarget, a = as(r), s = !i && os(r), l = n && (i ? a : !s), u = e.key === "Enter", d = e.key === " ", f = r.getAttribute("role"), p = f?.startsWith("menuitem") || f === "option" || f === "gridcell";
					if (n && c && d) {
						if (e.defaultPrevented && p) return;
						e.preventDefault(), (!i || a) && (e.preventBaseUIHandler(), rs(r, e));
					} else !l || i || !d && !u ? n && s && d && e.preventDefault() : e.defaultPrevented || (e.preventDefault(), u && (e.preventBaseUIHandler(), rs(r, e)));
				},
				onKeyUp(e) {
					t || (Jr(e), a?.(e), e.target === e.currentTarget && i && c && as(e.currentTarget) && e.key === " " ? e.preventDefault() : e.baseUIHandlerPrevented || e.target !== e.currentTarget || i || c || e.defaultPrevented || e.key !== " " || (e.preventBaseUIHandler(), rs(e.currentTarget, e)));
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
		buttonRef: P((e) => {
			o.current = e, u();
		})
	};
}
function as(e) {
	return J(e) && e.tagName === "BUTTON";
}
function os(e) {
	return J(e) && e.tagName === "A" && !!e.href;
}
var ss = "data-popup-side", cs = 400, ls = {
	...Bt,
	...lo,
	popupSide: (e) => e ? { [ss]: e } : null,
	value: () => null
}, us = /*#__PURE__*/ f.forwardRef(function(e, t) {
	let { render: n, className: r, id: i, disabled: a = !1, nativeButton: o = !0, style: s, ...c } = e, { setTouched: l, validationMode: u, validation: d, state: p, disabled: m } = po(), { labelId: h } = _o(), g = ro(), _ = g.useState("readOnly"), v = g.useState("required"), y = g.useState("disabled"), b = m || y || a, x = g.useState("open"), S = g.useState("mounted"), C = g.useState("value"), w = g.useState("triggerProps"), T = g.useState("positionerElement"), E = g.useState("listElement"), D = g.useState("popupSide"), O = g.useState("id"), k = g.useState("labelId"), A = g.useState("hasSelectedValue"), j = S && T ? D : null, M = i ?? O, N = Yo(h, k);
	vo({ id: i });
	let P = L(T), F = f.useRef(null), I = Xo(b, F), { getButtonProps: R, buttonRef: z } = is({
		disabled: b,
		native: o
	}), B = g.useStateSetter("triggerElement"), V = Ye(), H = Ye(), ee = Ye();
	f.useEffect(() => {
		if (x) return ee.start(cs, () => {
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
	let te = Rr(w, {
		id: M,
		role: "combobox",
		"aria-expanded": x,
		"aria-haspopup": "listbox",
		"aria-controls": x ? E?.id ?? Kt(T)?.id : void 0,
		"aria-labelledby": N,
		"aria-readonly": _ || void 0,
		"aria-required": v || void 0,
		tabIndex: b ? -1 : 0,
		onFocus(e) {
			I(!0), x && g.context.alignItemWithTriggerActiveRef.current && g.context.setOpen(!1, qt(Jt, e.nativeEvent)), V.start(0, () => {
				g.set("forceMount", !0);
			});
		},
		onBlur(e) {
			X(T, e.relatedTarget) || (l(!0), I(!1), u === "onBlur" && d.commit(C));
		},
		onMouseDown(e) {
			if (x) return;
			let t = Y(e.currentTarget);
			function n(e) {
				if (!F.current) return;
				let t = e.target;
				X(F.current, t) || X(P.current, t) || Qo(e, F.current) || g.context.setOpen(!1, qt(tn, e));
			}
			H.start(0, () => {
				t.addEventListener("mouseup", n, { once: !0 });
			});
		}
	}, c, R), U = d.getValidationProps(b, te);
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
	return Zr("button", e, {
		ref: [
			t,
			F,
			z,
			B
		],
		state: W,
		stateAttributesMapping: ls,
		props: U
	});
}), ds = { value: () => null }, fs = /*#__PURE__*/ f.forwardRef(function(e, t) {
	let { className: n, render: r, children: i, placeholder: a, style: o, ...s } = e, c = ro(), l = c.useState("value"), u = c.useState("items"), d = c.useState("itemToStringLabel"), f = c.useState("hasSelectedValue"), p = !f && a != null && i == null, m = c.useState("hasNullItemLabel", p), h = {
		value: l,
		placeholder: !f
	}, g = null;
	return g = typeof i == "function" ? i(l) : i ?? (p && !m ? a : Array.isArray(l) ? Lo(l, u, d) : Io(l, u, d)), Zr("span", e, {
		state: h,
		ref: [t, c.context.valueRef],
		props: [{ children: g }, s],
		stateAttributesMapping: ds
	});
}), ps = /*#__PURE__*/ f.forwardRef(function(e, t) {
	let { render: n, className: r, style: i, ...a } = e;
	return Zr("span", e, {
		state: { open: ro().useState("open") },
		ref: t,
		props: [{
			"aria-hidden": !0,
			children: "▼"
		}, a],
		stateAttributesMapping: zt
	});
}), ms = /*#__PURE__*/ f.forwardRef(function(e, t) {
	let n = ro(), r = n.useState("mounted"), i = n.useState("forceMount");
	return r || i ? /*#__PURE__*/ (0, T.jsx)(di, {
		ref: t,
		...e
	}) : null;
});
// node_modules/@base-ui/utils/inertValue.mjs
function hs(e) {
	return re(19) ? e : e ? "true" : void 0;
}
// node_modules/@base-ui/react/internals/composite/list/CompositeListContext.mjs
var gs = /*#__PURE__*/ f.createContext({
	register: () => {},
	unregister: () => {},
	subscribeMapChange: () => () => {},
	nextIndexRef: { current: 0 }
});
function _s() {
	return f.useContext(gs);
}
// node_modules/@base-ui/react/internals/composite/list/CompositeList.mjs
function vs(e) {
	let { children: t, elementsRef: n, labelsRef: r, onMapChange: i } = e, a = P(i), [, o] = f.useState(0), s = _(bs).current, c = _(ys).current, l = f.useRef(0), u = f.useRef(!0), d = f.useRef(null), p = f.useRef(null), m = P(() => {
		u.current || (u.current = !0, o((e) => e + 1));
	}), h = P((e, t) => {
		c.set(e, t), m();
	}), g = P((e) => {
		c.delete(e), m();
	}), v = P((e) => {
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
			if (!Cs(n)) return;
			let r = null;
			for (let n of e) if (n.isConnected) {
				if (r && ws(r, n) > 0) {
					t.disconnect(), m();
					return;
				}
				r = n;
			}
		});
		p.current = t;
		let n = /* @__PURE__ */ new Set();
		for (let t = 1; t < e.length; t += 1) {
			let r = Ss(e[t - 1], e[t]);
			r && n.add(r);
		}
		n.forEach((e) => t.observe(e, { childList: !0 }));
	}
	let b = P(() => {
		let [e, t] = xs(c), n = v(e), r = d.current, i = !r || r.length !== e.length || e.some((e, t) => {
			let n = r[t];
			return e.index !== n.index || e.element !== n.element || e.registration.index !== n.registration.index || e.registration.metadata !== n.registration.metadata;
		});
		y(t), d.current = e, u.current = !1, i && (s.forEach((e) => e(n)), a(n));
	});
	A(() => (!u.current && d.current && v(d.current), () => {
		n.current = [], r && (r.current = []);
	}), [
		n,
		r,
		v
	]), A(() => {
		u.current && b();
	}), A(() => () => {
		p.current?.disconnect(), u.current = !0;
	}, []);
	let x = P((e) => (s.add(e), () => {
		s.delete(e);
	})), S = f.useMemo(() => ({
		register: h,
		unregister: g,
		subscribeMapChange: x,
		nextIndexRef: l
	}), [
		h,
		g,
		x,
		l
	]);
	return /*#__PURE__*/ (0, T.jsx)(gs.Provider, {
		value: S,
		children: t
	});
}
function ys() {
	return /* @__PURE__ */ new Map();
}
function bs() {
	return /* @__PURE__ */ new Set();
}
function xs(e) {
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
	return r.sort((e, t) => ws(e.element, t.element)), r.forEach((e) => {
		for (; t.has(i);) i += 1;
		e.index = i, n.push(e), i += 1;
	}), t.size > 0 && n.sort((e, t) => e.index - t.index), [n, r.map((e) => e.element)];
}
function Ss(e, t) {
	let n = e.parentElement;
	for (; n && !n.contains(t);) n = n.parentElement;
	return n;
}
function Cs(e) {
	for (let t of e) for (let e = 0; e < t.removedNodes.length; e += 1) if (t.removedNodes[e].isConnected) return !0;
	return !1;
}
function ws(e, t) {
	return e.nextElementSibling === t ? -1 : t.nextElementSibling === e ? 1 : e.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1;
}
// node_modules/@base-ui/react/floating-ui-react/hooks/useFloating.mjs
function Ts(e) {
	let { nodeId: t, externalTree: n, rootContext: r } = e, i = r.useState("referenceElement"), a = r.useState("floatingElement"), o = r.useState("domReferenceElement"), s = r.useState("open"), c = r.useState("floatingId"), [l, u] = f.useState(null), d = f.useRef(null), p = gi(n), m = f.useMemo(() => ({
		reference: i,
		floating: a,
		domReference: o
	}), [
		i,
		a,
		o
	]), h = Ya({
		...e,
		elements: {
			...m,
			...l && { reference: l }
		}
	}), g = f.useCallback((e) => {
		let t = be(e) ? {
			getBoundingClientRect: () => e.getBoundingClientRect(),
			getClientRects: () => e.getClientRects(),
			contextElement: e
		} : e;
		u(t), h.refs.setReference(t);
	}, [h.refs]), _ = f.useMemo(() => ({
		...h.refs,
		setPositionReference: g,
		domReference: d
	}), [h.refs, g]), v = f.useMemo(() => ({
		...h.elements,
		domReference: o
	}), [h.elements, o]), y = f.useMemo(() => ({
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
	return A(() => {
		o && (d.current = o);
	}, [o]), A(() => {
		r.context.dataRef.current.floatingContext = y;
		let e = p?.nodesRef.current.find((e) => e.id === t);
		e && (e.context = y);
	}), f.useMemo(() => ({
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
var Es = /*#__PURE__*/ f.createContext(void 0);
function Ds() {
	return f.useContext(Es)?.direction ?? "ltr";
}
// node_modules/@base-ui/react/floating-ui-react/middleware/arrow.mjs
var Os = (e) => ({
	name: "arrow",
	options: e,
	async fn(t) {
		let { x: n, y: r, placement: i, rects: a, platform: o, elements: s, middlewareData: c } = t, { element: l, padding: u = 0 } = gn(e, t) || {};
		if (l == null) return {};
		let d = Pn(u), f = {
			x: n,
			y: r
		}, p = Sn(i), m = bn(p), h = await o.getDimensions(l), g = p === "y", _ = g ? "top" : "left", v = g ? "bottom" : "right", y = g ? "clientHeight" : "clientWidth", b = a.reference[m] + a.reference[p] - f[p] - a.floating[m], x = f[p] - a.reference[p], S = s.floating[y] || a.floating[m], C = b / 2 - x / 2, w = S / 2 - h[m] / 2 - 1, T = Math.min(d[_], w), E = Math.min(d[v], w), D = T, O = S - h[m] - E, k = S / 2 - h[m] / 2 + C, A = hn(D, k, O), j = !c.arrow && vn(i) != null && k !== A && a.reference[m] / 2 - (k < D ? T : E) - h[m] / 2 < 0, M = j ? k < D ? k - D : k - O : 0;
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
}), ks = (e, t) => {
	let { name: n, fn: r } = Os(e);
	return {
		name: n,
		fn: r,
		options: [e, t]
	};
}, As = {
	name: "hide",
	async fn(e) {
		let { width: t, height: n, x: r, y: i } = e.rects.reference, a = t === 0 && n === 0 && r === 0 && i === 0, o = await e.platform.detectOverflow(e, { elementContext: "reference" });
		return { data: { referenceHidden: o.top - n >= 0 || o.right - t >= 0 || o.bottom - n >= 0 || o.left - t >= 0 || a } };
	}
}, js = {
	sideX: "left",
	sideY: "top"
}, Ms = "--available-width", Ns = "--available-height", Ps = "--anchor-width", Fs = "--anchor-height", Is = "--transform-origin", Ls = Ms, Rs = Ns;
function zs(e, t, n) {
	let r = e === "inline-start" || e === "inline-end";
	return {
		top: "top",
		right: r ? n ? "inline-start" : "inline-end" : "right",
		bottom: "bottom",
		left: r ? n ? "inline-end" : "inline-start" : "left"
	}[t];
}
function Bs(e, t, n) {
	let { rects: r, placement: i } = e;
	return {
		side: zs(t, _n(i), n),
		align: vn(i) || "center",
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
function Vs(e) {
	return Hs(e, Ts);
}
function Hs(e, t) {
	let { anchor: n, positionMethod: r = "absolute", side: i = "bottom", sideOffset: a = 0, align: o = "center", alignOffset: s = 0, collisionBoundary: c, collisionPadding: l = 5, sticky: u = !1, arrowPadding: d = 5, disableAnchorTracking: p = !1, inline: m, keepMounted: h = !1, floatingRootContext: g, mounted: _, collisionAvoidance: v, shift: y, nodeId: b, adaptiveOrigin: x, lazyFlip: S = !1, externalTree: C } = e, w = v.side || "flip", T = v.align || "flip", E = v.fallbackAxisSide || "end", D = y?.crossAxis ?? !1, O = y?.rootBoundary, k = typeof n == "function" ? n : void 0, j = P(k), M = k ? j : n, N = L(n), F = L(_), I = Ds() === "rtl", [R, z] = f.useState(null);
	!_ && R !== null && z(null);
	let B = S === "placement", V = R ? _n(R) : null, H = R && B ? vn(R) || "center" : null, ee = V || {
		top: "top",
		right: "right",
		bottom: "bottom",
		left: "left",
		"inline-end": I ? "left" : "right",
		"inline-start": I ? "right" : "left"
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
	}, oe = f.useRef(null), se = L(a), ce = L(s), le = typeof a == "function" ? 0 : a, ue = typeof s == "function" ? 0 : s, de = [];
	m && de.push(m), de.push(Xa((e) => {
		let t = Bs(e, i, I), n = typeof se.current == "function" ? se.current(t) : se.current, r = typeof ce.current == "function" ? ce.current(t) : ce.current;
		return {
			mainAxis: n,
			crossAxis: r,
			alignmentAxis: r
		};
	}, [
		le,
		ue,
		I,
		i
	]));
	let fe = T === "none" && w !== "shift", K = !fe && (u || D || w === "shift"), pe = w === "none" ? null : $a({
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
	}), me = fe ? null : Za({
		...G,
		rootBoundary: O,
		mainAxis: T !== "none",
		crossAxis: K,
		limiter: u || D ? void 0 : Qa((e) => {
			if (!oe.current) return {};
			let { width: t, height: n } = oe.current.getBoundingClientRect(), r = xn(_n(e.placement)), i = r === "y" ? t : n, a = r === "y" ? W.left + W.right : W.top + W.bottom;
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
	w === "shift" || T === "shift" || te === "center" ? de.push(me, pe) : de.push(pe, me), de.push(eo({
		...G,
		apply({ elements: { floating: e }, availableWidth: t, availableHeight: n, rects: r }) {
			if (!F.current) return;
			let i = e.style;
			i.setProperty(Ls, `${t}px`), i.setProperty(Rs, `${n}px`);
			let a = q(e).devicePixelRatio || 1, { x: o, y: s, width: c, height: l } = r.reference, u = (Math.round((o + c) * a) - Math.round(o * a)) / a, d = (Math.round((s + l) * a) - Math.round(s * a)) / a;
			i.setProperty(Ps, `${u}px`), i.setProperty(Fs, `${d}px`);
		}
	}), ks((e) => ({
		element: oe.current || Y(e.elements.floating).createElement("div"),
		padding: oe.current ? d : 0
	}), [d]), {
		name: "transformOrigin",
		fn(e) {
			let { elements: { floating: t }, middlewareData: n, placement: r, platform: o, rects: s, y: c } = e, l = _n(r), u = vn(r), d = xn(l) === "y", f = oe.current, p = typeof a == "function" ? a(Bs(e, i, I)) : a, m;
			m = !f && u && Math.abs(d ? n.shift?.x || 0 : n.shift?.y || 0) <= 1 ? u === "start" === (d && o.isRTL?.(t) === !0) ? "100%" : "0%" : `${(d ? n.arrow?.x || 0 : n.arrow?.y || 0) + (d ? f?.clientWidth || 0 : f?.clientHeight || 0) / 2}px`;
			let h = l === "top" || l === "left" ? `calc(100% + ${p}px)` : `${-p}px`;
			return K && d && Math.abs(n.shift?.y || 0) > p && (h = `${s.reference.y + s.reference.height / 2 - c}px`), t.style.setProperty(Is, d ? `${m} ${h}` : `${h} ${m}`), {};
		}
	}, As, x), A(() => {
		!_ && g && g.update({
			referenceElement: null,
			floatingElement: null,
			domReferenceElement: null,
			positionReference: null
		});
	}, [_, g]);
	let he = f.useMemo(() => ({
		ancestorScroll: !p,
		elementResize: !p && typeof ResizeObserver < "u",
		layoutShift: !p && typeof IntersectionObserver < "u"
	}), [p]), { refs: ge, elements: _e, x: ve, y: ye, middlewareData: be, update: J, placement: xe, context: Se, isPositioned: Ce, floatingStyles: we } = t({
		rootContext: g,
		open: h ? _ : void 0,
		placement: U,
		middleware: de,
		strategy: r,
		whileElementsMounted: h ? void 0 : (...e) => La(...e, he),
		nodeId: b,
		externalTree: C
	}), { sideX: Te, sideY: Ee } = be.adaptiveOrigin || js, De = Ce ? r : "fixed", Oe = f.useMemo(() => {
		let e;
		return e = Ce ? x ? {
			position: De,
			[Te]: ve,
			[Ee]: ye
		} : {
			...we,
			position: De
		} : {
			position: De,
			top: 0,
			left: 0
		}, e[Ls] = "100vw", e[Rs] = "100vh", Ce || (e.opacity = 0), e;
	}, [
		x,
		De,
		Te,
		ve,
		Ee,
		ye,
		we,
		Ce
	]), ke = f.useRef(null);
	A(() => {
		if (!_) return;
		let e = N.current, t = typeof e == "function" ? e() : e, n = (Us(t) ? t.current : t) || null;
		n !== ke.current && (ge.setPositionReference(n), ke.current = n);
	}, [
		_,
		ge,
		M,
		N
	]), f.useEffect(() => {
		if (!_) return;
		let e = N.current;
		typeof e != "function" && Us(e) && e.current !== ke.current && (ge.setPositionReference(e.current), ke.current = e.current);
	}, [
		_,
		ge,
		M,
		N
	]), f.useEffect(() => {
		if (h && _ && _e.reference && _e.floating) return La(_e.reference, _e.floating, J, he);
	}, [
		h,
		_,
		_e,
		J,
		he
	]);
	let Ae = _n(xe), je = zs(i, Ae, I), Me = vn(xe) || "center", Ne = !!be.hide?.referenceHidden;
	A(() => {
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
	let Pe = f.useMemo(() => ({
		position: "absolute",
		top: be.arrow?.y,
		left: be.arrow?.x
	}), [be.arrow]), Fe = be.arrow?.centerOffset !== 0;
	return f.useMemo(() => ({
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
		update: J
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
		J
	]);
}
function Us(e) {
	return e != null && "current" in e;
}
// node_modules/@base-ui/react/select/positioner/SelectPositionerContext.mjs
var Ws = /*#__PURE__*/ f.createContext(void 0);
function Gs() {
	let e = f.useContext(Ws);
	if (!e) throw Error(B(59));
	return e;
}
// node_modules/@base-ui/react/utils/InternalBackdrop.mjs
var Ks = /*#__PURE__*/ f.forwardRef(function(e, t) {
	let { cutout: n, ...r } = e, i;
	if (n) {
		let e = n.getBoundingClientRect();
		i = `polygon(0% 0%,100% 0%,100% 100%,0% 100%,0% 0%,${e.left}px ${e.top}px,${e.left}px ${e.bottom}px,${e.right}px ${e.bottom}px,${e.right}px ${e.top}px,${e.left}px ${e.top}px)`;
	}
	return /*#__PURE__*/ (0, T.jsx)("div", {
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
function qs(e, t) {
	e && Object.assign(e.style, t);
}
var Js = {
	position: "relative",
	maxHeight: "100%",
	overflowX: "hidden",
	overflowY: "auto"
};
// node_modules/@base-ui/react/internals/getDisabledMountTransitionStyles.mjs
function Ys(e) {
	return e === "starting" ? ii : me;
}
// node_modules/@base-ui/react/utils/usePositioner.mjs
function Xs(e, t, { styles: n, transitionStatus: r, props: i, refs: a, hidden: o, inert: s = !1 }) {
	let c = { ...n };
	return s && (c.pointerEvents = "none"), Zr("div", e, {
		state: t,
		ref: a,
		props: [
			{
				role: "presentation",
				hidden: o,
				style: c
			},
			Ys(r),
			i
		],
		stateAttributesMapping: Vt
	});
}
// node_modules/@base-ui/utils/useScrollLock.mjs
var Zs = {}, Qs = {}, $s = "";
function ec(e, t) {
	return Se(e) ? e : t;
}
function tc(e, t, n) {
	return /hidden|clip/.test(e.getComputedStyle(ec(t, n)).overflowY);
}
function nc(e) {
	if (typeof document > "u") return !1;
	let t = Y(e);
	return q(t).innerWidth - t.documentElement.clientWidth > 0;
}
function rc(e) {
	if (!(typeof CSS < "u" && CSS.supports && CSS.supports("scrollbar-gutter", "stable")) || typeof document > "u") return !1;
	let t = Y(e), n = t.documentElement, r = t.body, i = ec(n, r), a = i.style.overflowY, o = n.style.scrollbarGutter;
	n.style.scrollbarGutter = "stable", i.style.overflowY = "scroll";
	let s = i.offsetWidth;
	i.style.overflowY = "hidden";
	let c = i.offsetWidth;
	return i.style.overflowY = a, n.style.scrollbarGutter = o, s === c;
}
function ic(e) {
	let t = Y(e), n = t.documentElement, r = t.body, i = ec(n, r), a = {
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
function ac(e) {
	let t = Y(e), n = t.documentElement, r = t.body, i = q(n), a = 0, o = 0, s = !1, c = Ge.create();
	if (st && (i.visualViewport?.scale ?? 1) !== 1) return () => {};
	function l() {
		let t = i.getComputedStyle(n), c = i.getComputedStyle(r), l = (t.scrollbarGutter || "").includes("both-edges") ? "stable both-edges" : "stable";
		a = n.scrollTop, o = n.scrollLeft, Zs = {
			scrollbarGutter: n.style.scrollbarGutter,
			overflowY: n.style.overflowY,
			overflowX: n.style.overflowX
		}, $s = n.style.scrollBehavior, Qs = {
			position: r.style.position,
			height: r.style.height,
			width: r.style.width,
			boxSizing: r.style.boxSizing,
			overflowY: r.style.overflowY,
			overflowX: r.style.overflowX,
			scrollBehavior: r.style.scrollBehavior
		};
		let u = n.scrollHeight > n.clientHeight, d = n.scrollWidth > n.clientWidth, f = t.overflowY === "scroll" || c.overflowY === "scroll", p = t.overflowX === "scroll" || c.overflowX === "scroll", m = Math.max(0, i.innerWidth - r.clientWidth), h = Math.max(0, i.innerHeight - r.clientHeight), g = parseFloat(c.marginTop) + parseFloat(c.marginBottom), _ = parseFloat(c.marginLeft) + parseFloat(c.marginRight), v = ec(n, r);
		s = rc(e), s ? (n.style.scrollbarGutter = l, v.style.overflowY = "hidden", v.style.overflowX = "hidden") : (Object.assign(n.style, {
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
		Object.assign(n.style, Zs), Object.assign(r.style, Qs), s || (n.scrollTop = a, n.scrollLeft = o, n.removeAttribute("data-base-ui-scroll-locked"), n.style.scrollBehavior = $s);
	}
	function d() {
		u(), c.request(l);
	}
	l();
	let f = Be(i, "resize", d);
	return () => {
		c.cancel(), u(), typeof i.removeEventListener == "function" && f();
	};
}
var oc = new class {
	lockCount = 0;
	restore = null;
	timeoutLock = Je.create();
	timeoutUnlock = Je.create();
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
		let t = Y(e), n = t.documentElement, r = t.body, i = q(n);
		if (tc(i, n, r)) {
			let t = new i.MutationObserver(() => {
				tc(i, n, r) || (t.disconnect(), this.restore = null, this.lock(e));
			}), a = { attributes: !0 };
			t.observe(n, a), t.observe(r, a), this.restore = () => t.disconnect();
			return;
		}
		let a = nt || !nc(e);
		this.restore = a ? ic(e) : ac(e);
	}
}();
function sc(e = !0, t = null) {
	A(() => {
		if (e) return oc.acquire(t);
	}, [e, t]);
}
// node_modules/@base-ui/react/utils/useAnchoredPopupScrollLock.mjs
var cc = 20;
function lc(e, t, n, r) {
	let [i, a] = f.useState(!1);
	A(() => {
		if (!e || !t || n == null) {
			a(!1);
			return;
		}
		let r = Y(n).documentElement.clientWidth, i = n.offsetWidth;
		a(r > 0 && i > 0 && i >= r - cc);
	}, [
		e,
		t,
		n
	]), sc(e && (!t || i), r);
}
// node_modules/@base-ui/react/select/positioner/SelectPositioner.mjs
var uc = { position: "fixed" }, dc = /*#__PURE__*/ f.forwardRef(function(e, t) {
	let { anchor: n, className: r, render: i, positionMethod: a, side: o, align: s, sideOffset: c, alignOffset: l, collisionBoundary: u = "clipping-ancestors", collisionPadding: d, arrowPadding: p, sticky: m, disableAnchorTracking: h, alignItemWithTrigger: g = !0, collisionAvoidance: _ = ai, style: v, ...y } = e, b = ro(), x = io(), S = b.useState("open"), C = b.useState("mounted"), w = b.useState("modal"), E = b.useState("value"), D = b.useState("openMethod"), O = b.useState("positionerElement"), k = b.useState("triggerElement"), j = b.useState("isItemEqualToValue"), M = b.useState("transitionStatus"), N = f.useRef(null), F = f.useRef(null), [I, L] = f.useState(g), R = C && I && D !== "touch";
	!C && I !== g && L(g), f.useImperativeHandle(b.context.alignItemWithTriggerActiveRef, () => R), lc((R || w) && S, D === "touch", O, k);
	let z = Vs({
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
		collisionPadding: d,
		sticky: m,
		disableAnchorTracking: h ?? R,
		collisionAvoidance: _,
		keepMounted: !0
	}), B = R ? "none" : z.side, V = R ? uc : z.positionerStyles, H = {
		open: S,
		side: B,
		align: z.align,
		anchorHidden: z.anchorHidden
	};
	A(() => {
		b.set("popupSide", z.side);
	}, [b, z.side]);
	let ee = Xs(e, H, {
		styles: V,
		transitionStatus: M,
		props: y,
		refs: [t, b.useStateSetter("positionerElement")],
		hidden: !C,
		inert: !S
	}), te = f.useRef(0), U = P((e) => {
		if (b.context.valuesRef.current.length === 0) return;
		let t = te.current;
		te.current = e.size;
		let n = qt(Jt);
		if (t !== 0 && !b.state.multiple && E !== null && wo(b.context.valuesRef.current, E, j) === -1) {
			let e = b.context.initialValueRef.current, t = e != null && wo(b.context.valuesRef.current, e, j) !== -1 ? e : null;
			b.context.setValue(t, n), t === null && (b.set("selectedIndex", null), b.context.selectedItemTextRef.current = null);
		}
		if (t !== 0 && b.state.multiple && Array.isArray(E)) {
			let e = E.filter((e) => wo(b.context.valuesRef.current, e, j) !== -1);
			e.length !== E.length && (b.context.setValue(e, n), e.length === 0 && (b.set("selectedIndex", null), b.context.selectedItemTextRef.current = null));
		}
		if (S && R) {
			b.update({
				scrollUpArrowVisible: !1,
				scrollDownArrowVisible: !1
			});
			let e = { height: "" };
			qs(O, e), qs(b.context.popupRef.current, e);
		}
	}), W = f.useMemo(() => ({
		...z,
		side: B,
		alignItemWithTriggerActive: R,
		setControlledAlignItemWithTrigger: L,
		scrollUpArrowRef: N,
		scrollDownArrowRef: F
	}), [
		z,
		B,
		R,
		L
	]);
	return /*#__PURE__*/ (0, T.jsx)(vs, {
		elementsRef: b.context.listRef,
		labelsRef: b.context.labelsRef,
		onMapChange: U,
		children: /*#__PURE__*/ (0, T.jsxs)(Ws.Provider, {
			value: W,
			children: [C && w && /*#__PURE__*/ (0, T.jsx)(Ks, {
				inert: hs(!S),
				cutout: k
			}), ee]
		})
	});
}), fc = "base-ui-disable-scrollbar", pc = {
	className: fc,
	getElement(e) {
		return /*#__PURE__*/ (0, T.jsx)("style", {
			nonce: e,
			href: fc,
			precedence: "base-ui:low",
			children: `.${fc}{scrollbar-width:none}.${fc}::-webkit-scrollbar{display:none}`
		});
	}
}, mc = /*#__PURE__*/ f.createContext(void 0);
function hc(e) {
	let t = f.useContext(mc);
	if (t === void 0 && !e) throw Error(B(69));
	return t;
}
// node_modules/@base-ui/react/internals/composite/composite.mjs
var gc = "ArrowUp", _c = "ArrowDown", vc = "ArrowLeft", yc = "ArrowRight", bc = "Home", xc = /* @__PURE__ */ new Set([
	gc,
	_c,
	vc,
	yc,
	bc,
	"End"
]), Sc = [
	"Shift",
	"Control",
	"Alt",
	"Meta"
];
function Cc(e) {
	return J(e) && e.tagName === "INPUT";
}
function wc(e) {
	return !!(Cc(e) && e.selectionStart != null || J(e) && e.tagName === "TEXTAREA");
}
function Tc(e, t, n, r) {
	if (!e || !t || !t.scrollTo) return;
	let i = e.scrollLeft, a = e.scrollTop, o = e.clientWidth < e.scrollWidth, s = e.clientHeight < e.scrollHeight;
	if (o && r !== "vertical") {
		let r = Ec(e, t, "left"), a = Dc(e), o = Dc(t);
		n === "ltr" && (r + t.offsetWidth + o.scrollMarginRight > e.scrollLeft + e.clientWidth - a.scrollPaddingRight ? i = r + t.offsetWidth + o.scrollMarginRight - e.clientWidth + a.scrollPaddingRight : r - o.scrollMarginLeft < e.scrollLeft + a.scrollPaddingLeft && (i = r - o.scrollMarginLeft - a.scrollPaddingLeft)), n === "rtl" && (r - o.scrollMarginLeft < e.scrollLeft + a.scrollPaddingLeft ? i = r - o.scrollMarginLeft - a.scrollPaddingLeft : r + t.offsetWidth + o.scrollMarginRight > e.scrollLeft + e.clientWidth - a.scrollPaddingRight && (i = r + t.offsetWidth + o.scrollMarginRight - e.clientWidth + a.scrollPaddingRight));
	}
	if (s && r !== "horizontal") {
		let n = Ec(e, t, "top"), r = Dc(e), i = Dc(t);
		n - i.scrollMarginTop < e.scrollTop + r.scrollPaddingTop ? a = n - i.scrollMarginTop - r.scrollPaddingTop : n + t.offsetHeight + i.scrollMarginBottom > e.scrollTop + e.clientHeight - r.scrollPaddingBottom && (a = n + t.offsetHeight + i.scrollMarginBottom - e.clientHeight + r.scrollPaddingBottom);
	}
	e.scrollTo({
		left: i,
		top: a,
		behavior: "auto"
	});
}
function Ec(e, t, n) {
	let r = n === "left" ? "offsetLeft" : "offsetTop", i = 0;
	for (; t.offsetParent && (i += t[r], t.offsetParent !== e);) t = t.offsetParent;
	return i;
}
function Dc(e) {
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
var Oc = /*#__PURE__*/ f.createContext(void 0), kc = { disableStyleElements: !1 };
function Ac() {
	return f.useContext(Oc) ?? kc;
}
// node_modules/@base-ui/react/select/positioner/SelectPositionerCssVars.mjs
var jc = "--transform-origin", Mc = {
	...Vt,
	...Ot
}, Nc = /*#__PURE__*/ f.forwardRef(function(e, t) {
	let { render: n, className: r, style: i, finalFocus: a, ...o } = e, s = ro(), c = s.useState("multiple"), l = s.useState("readOnly"), u = s.useState("highlightItemOnHover"), d = io(), { side: p, align: m, alignItemWithTriggerActive: h, isPositioned: g, setControlledAlignItemWithTrigger: _ } = Gs(), v = hc(!0) != null, y = Ds(), { nonce: b, disableStyleElements: x } = Ac(), S = s.useState("id"), C = s.useState("open"), w = s.useState("openMethod"), E = s.useState("mounted"), D = s.useState("popupProps"), O = s.useState("transitionStatus"), k = s.useState("triggerElement"), j = s.useState("positionerElement"), M = s.useState("listElement"), N = f.useRef(!1), F = f.useRef(!1), I = f.useRef({}), L = Ke(), R = P((e) => {
		if (!j || !s.context.popupRef.current || !F.current) return;
		let t = j.style.top === "0px", n = j.style.bottom === "0px";
		if (N.current || !h || !t && !n) {
			s.context.handleScrollArrowVisibility(e);
			return;
		}
		let r = Ic(j), i = Lc(j.getBoundingClientRect().height, "y", r), a = Y(j), o = q(j), c = o.getComputedStyle(j), l = parseFloat(c.marginTop), u = parseFloat(c.marginBottom), d = Pc(o.getComputedStyle(s.context.popupRef.current)), f = Math.min(a.documentElement.clientHeight - l - u, d), p = e.scrollTop, m = Fc(e), g = null, _ = (e) => {
			j.style.height = `${e}px`;
		}, v = t ? m - p : p, y = Math.min(i + v, f);
		if (v <= 1) {
			let n = Go(v, 0, f - i);
			n > 0 && _(i + n), e.scrollTop = t ? m : 0, f - (i + n) <= 1 && (N.current = !0), s.context.handleScrollArrowVisibility(e);
			return;
		}
		f - y > 1 ? g = t ? Infinity : 0 : n && p < m && (g = p - (v - (i + v - f)));
		let b = Math.ceil(y);
		if (b !== 0 && _(b), g != null) {
			let t = Go(g, 0, Fc(e));
			Math.abs(e.scrollTop - t) > 1 && (e.scrollTop = t);
		}
		b >= f - 1 && (N.current = !0), s.context.handleScrollArrowVisibility(e);
	});
	f.useImperativeHandle(s.context.scrollHandlerRef, () => R, [R]), Ii({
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
	A(() => {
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
	}, [s, j]), A(() => {
		C || h || (F.current = !1, N.current = !1, qs(j, I.current));
	}, [
		C,
		h,
		j
	]), A(() => {
		let e = s.context.popupRef.current;
		if (!C || !k || !j || !e || h && !g || s.state.transitionStatus === "ending") return;
		if (F.current = !0, e.style.removeProperty(jc), !h) {
			L.request(() => s.context.handleScrollArrowVisibility(M || e));
			return;
		}
		let t = Bc(e);
		try {
			let t = s.context.selectedItemTextRef.current;
			t?.isConnected || (t = !s.select("hasSelectedValue") && s.context.firstItemTextRef.current?.isConnected ? s.context.firstItemTextRef.current : null);
			let n = s.context.valueRef.current, r = q(j), i = r.getComputedStyle(j), a = r.getComputedStyle(e), o = Y(k), c = Ic(k), l = Rc(k.getBoundingClientRect(), c), d = Rc(j.getBoundingClientRect(), c), f = l.height, p = M || e, m = p.scrollHeight, h = parseFloat(a.borderBottomWidth), g = parseFloat(i.marginTop) || 10, v = parseFloat(i.marginBottom) || 10, b = parseFloat(i.minHeight) || 100, x = Pc(a), S = o.documentElement.clientHeight - g - v, C = o.documentElement.clientWidth, w = S - l.bottom + f, T, E = y === "rtl" ? l.right - d.width : l.left, D = 0;
			if (t && n) {
				let e = Rc(n.getBoundingClientRect(), c);
				T = Rc(t.getBoundingClientRect(), c), E = d.left + (y === "rtl" ? e.right - T.right : e.left - T.left);
				let r = e.top - l.top + e.height / 2;
				D = T.top - d.top + T.height / 2 - r;
			}
			let O = w + D + v + h, A = Math.min(S, O), P = S - g - v, F = O - A, L = C - 5;
			j.style.left = `${Go(E, 5, L - d.width)}px`, j.style.height = `${A}px`, j.style.maxHeight = "none", j.style.marginTop = `${g}px`, j.style.marginBottom = `${v}px`, e.style.height = "100%";
			let R = Fc(p), z = F >= R - 1;
			z && (A = Math.min(S, d.height) - (F - R));
			let B = l.top < 20 || l.bottom > S - 20 || Math.ceil(A) + 1 < Math.min(m, b), V = (r.visualViewport?.scale ?? 1) !== 1 && st;
			if (B || V) {
				qs(j, I.current), _(!1);
				return;
			}
			let H = Math.max(b, A);
			if (z) {
				let e = Math.max(0, S - O);
				j.style.top = d.height >= P ? "0" : `${e}px`, j.style.height = `${A}px`, p.scrollTop = Fc(p);
			} else j.style.bottom = "0", p.scrollTop = F;
			if (T) {
				let t = d.top, n = d.height, r = T.top + T.height / 2, i = Go(n > 0 ? (r - t) / n * 100 : 50, 0, 100);
				e.style.setProperty(jc, `50% ${i}%`);
			}
			(H === S || A >= x) && (N.current = !0), s.context.handleScrollArrowVisibility(p), u && s.state.selectedIndex === null && s.state.activeIndex === null && s.context.listRef.current[0] != null && s.set("activeIndex", 0);
		} finally {
			t();
		}
	}, [
		s,
		C,
		j,
		k,
		h,
		_,
		L,
		M,
		u,
		y,
		g
	]), f.useEffect(() => {
		if (!h || !j || !C) return;
		let e = q(j);
		function t(e) {
			s.context.setOpen(!1, qt(sn, e));
		}
		return Be(e, "resize", t);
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
			v && xc.has(e.key) && e.stopPropagation();
		},
		onScroll(e) {
			M || R(e.currentTarget);
		},
		...h && { style: M ? { height: "100%" } : Js },
		className: !M && h ? pc.className : void 0
	}, V = Zr("div", e, {
		ref: [t, s.context.popupRef],
		state: z,
		stateAttributesMapping: Mc,
		props: [
			D,
			B,
			Ys(O),
			o
		]
	});
	return /*#__PURE__*/ (0, T.jsxs)(f.Fragment, { children: [!x && pc.getElement(b), /*#__PURE__*/ (0, T.jsx)(Ei, {
		context: d,
		modal: !1,
		disabled: !E,
		openInteractionType: w,
		returnFocus: a,
		restoreFocus: !0,
		children: V
	})] });
});
function Pc(e) {
	let t = e.maxHeight;
	return t.endsWith("px") && parseFloat(t) || Infinity;
}
function Fc(e) {
	return Ko(e.scrollHeight, e.clientHeight);
}
function Ic(e) {
	return Pa.getScale(e);
}
function Lc(e, t, n) {
	return e / n[t];
}
function Rc(e, t) {
	return Fn({
		x: Lc(e.x, "x", t),
		y: Lc(e.y, "y", t),
		width: Lc(e.width, "x", t),
		height: Lc(e.height, "y", t)
	});
}
var zc = [
	["transform", "none"],
	["scale", "1"],
	["translate", "0 0"]
];
function Bc(e) {
	let { style: t } = e, n = {};
	for (let [e, r] of zc) n[e] = t.getPropertyValue(e), t.setProperty(e, r, "important");
	return () => {
		for (let [e] of zc) {
			let r = n[e];
			r ? t.setProperty(e, r) : t.removeProperty(e);
		}
	};
}
// node_modules/@base-ui/react/select/list/SelectList.mjs
var Vc = /*#__PURE__*/ f.forwardRef(function(e, t) {
	let { render: n, className: r, style: i, ...a } = e, o = ro(), s = o.useState("multiple"), c = o.useState("readOnly"), { alignItemWithTriggerActive: l } = Gs(), u = o.useState("hasScrollArrows"), d = o.useState("openMethod"), f = {
		id: `${o.useState("id")}-list`,
		role: "listbox",
		"aria-multiselectable": s || void 0,
		"aria-readonly": c || void 0,
		onScroll(e) {
			o.context.scrollHandlerRef.current?.(e.currentTarget);
		},
		...l && { style: Js },
		className: u && d !== "touch" ? pc.className : void 0
	};
	return Zr("div", e, {
		ref: [t, o.useStateSetter("listElement")],
		props: [f, a]
	});
});
// node_modules/@base-ui/react/internals/composite/list/useCompositeListItem.mjs
function Hc(e = {}) {
	let { guess: t, label: n, metadata: r, textRef: i, index: a } = e, { register: o, unregister: s, subscribeMapChange: c, nextIndexRef: l } = _s(), u = f.useRef(-1), [d, p] = f.useState(a == null && t ? () => {
		if (u.current === -1) {
			let e = l.current;
			l.current += 1, u.current = e;
		}
		return u.current;
	} : -1), m = a ?? d, h = f.useRef(null), g = f.useCallback((e) => {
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
	return A(() => {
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
var Uc = /*#__PURE__*/ f.createContext(void 0);
function Wc() {
	let e = f.useContext(Uc);
	if (!e) throw Error(B(57));
	return e;
}
// node_modules/@base-ui/react/select/item/SelectItem.mjs
var Gc = /*#__PURE__*/ f.memo(/*#__PURE__*/ f.forwardRef(function(e, t) {
	let { render: n, className: r, style: i, value: a = null, label: o, disabled: s = !1, nativeButton: c = !1, ...l } = e, u = f.useRef(null), d = Hc({
		guess: !0,
		label: o,
		textRef: u
	}), p = ro(), { props: m, multiple: h, disabled: g, readOnly: _, isItemEqualToValue: v } = p.useState("itemRoot"), y = g || s, b = p.useState("isActive", d.index), x = p.useState("open"), S = p.useState("isSelected", a), C = p.useState("isSelectedByFocus", d.index), w = d.index, E = f.useRef(null);
	A(() => {
		let e = p.context.valuesRef.current;
		return e[w] = a, () => {
			delete e[w];
		};
	}, [
		w,
		a,
		p
	]), A(() => {
		let e = p.state.value, t = p.state.selectedIndex, n = t, r;
		h && Array.isArray(e) ? (n = Do(w, a, p.context.valuesRef.current, e, v, t), r = n === w, w === t && !r && (p.context.selectedItemTextRef.current = null)) : (r = e !== void 0 && xo(a, e, v), r && (n = w)), p.set("selectedIndex", n), r && u.current && (p.context.selectedItemTextRef.current = u.current);
	}, [
		w,
		h,
		v,
		p,
		a
	]);
	let D = f.useRef("mouse"), O = f.useRef(!1), { getButtonProps: k, buttonRef: j } = is({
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
			let n = Array.isArray(t) ? t : [], r = S ? Oo(n, a, v) : [...n, a];
			p.context.setValue(r, qt(Zt, e));
		} else p.context.setValue(a, qt(Zt, e)), p.context.setOpen(!1, qt(Zt, e));
	}
	function P() {
		p.context.selectionRef.current.dragY = 0;
	}
	let F = {
		role: "option",
		"aria-selected": S,
		tabIndex: x && b ? 0 : -1,
		onKeyDown(e) {
			p.set("activeIndex", w), e.key === " " && p.context.typingRef.current && e.preventDefault();
		},
		onClick(e) {
			let t = D.current !== "touch", n = e.nativeEvent.pointerType, r = t && ft(e.nativeEvent) && (n !== void 0 || b), i = t && !r && !O.current;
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
	}, I = Zr("div", e, {
		ref: [
			j,
			t,
			d.ref,
			E
		],
		state: M,
		props: [
			m,
			F,
			l,
			k
		]
	}), L = f.useMemo(() => ({
		selected: S,
		index: w,
		textRef: u,
		selectedByFocus: C
	}), [
		S,
		w,
		u,
		C
	]);
	return /*#__PURE__*/ (0, T.jsx)(Uc.Provider, {
		value: L,
		children: I
	});
})), Kc = /*#__PURE__*/ f.memo(/*#__PURE__*/ f.forwardRef(function(e, t) {
	let { render: n, className: r, style: i, keepMounted: a, selected: o, ...s } = e, c = f.useRef(null), { transitionStatus: l, setMounted: u } = ji(o), d = Zr("span", e, {
		ref: [t, c],
		state: {
			selected: o,
			transitionStatus: l
		},
		props: [{
			"aria-hidden": !0,
			children: "✔️"
		}, s],
		stateAttributesMapping: Ot
	});
	return Ii({
		batch: !0,
		enabled: !o,
		open: o,
		ref: c,
		onComplete() {
			o || u(!1);
		}
	}), d;
})), qc = /*#__PURE__*/ f.forwardRef(function(e, t) {
	let { selected: n } = Wc();
	return e.keepMounted || n ? /*#__PURE__*/ (0, T.jsx)(Kc, {
		...e,
		selected: n,
		ref: t
	}) : null;
}), Jc = /*#__PURE__*/ f.memo(/*#__PURE__*/ f.forwardRef(function(e, t) {
	let { index: n, textRef: r, selectedByFocus: i } = Wc(), a = ro(), { render: o, className: s, style: c, ...l } = e;
	return Zr("div", e, {
		ref: [
			f.useCallback((e) => {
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
})), Yc = /*#__PURE__*/ f.forwardRef(function(e, t) {
	let { render: n, className: r, style: i, direction: a, keepMounted: o, ...s } = e, c = a === "up", l = ro(), { side: u, scrollDownArrowRef: d, scrollUpArrowRef: f } = Gs(), p = c ? "scrollUpArrowVisible" : "scrollDownArrowVisible", m = l.useState(p), h = l.useState("openMethod"), g = m && h !== "touch", _ = Ye(), v = c ? f : d, { mounted: y, transitionStatus: b, setMounted: x } = ji(g);
	A(() => (l.context.scrollArrowsMountedCountRef.current += 1, l.set("hasScrollArrows", !0), () => {
		l.context.scrollArrowsMountedCountRef.current = Math.max(0, l.context.scrollArrowsMountedCountRef.current - 1), l.context.scrollArrowsMountedCountRef.current === 0 && l.set("hasScrollArrows", !1);
	}), [l]), Ii({
		open: g,
		ref: v,
		onComplete() {
			g || x(!1);
		}
	});
	let S = Zr("div", e, {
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
					let n = Ko(e.scrollHeight, e.clientHeight), r = qo(e.scrollTop, n), i = r === (c ? 0 : n), a = l.context.listRef.current;
					if (r !== e.scrollTop && (e.scrollTop = r), i) _.clear();
					else {
						if (a.length > 0) {
							let t = v.current?.offsetHeight || 0;
							e.scrollTop = Xc(a, c, r, e.clientHeight, t, n);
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
		stateAttributesMapping: Ot
	});
	return y || o ? S : null;
});
function Xc(e, t, n, r, i, a) {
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
		return o < t && s ? qo(s.offsetTop - i, a) : 0;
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
	return c > o && l ? qo(l.offsetTop + l.offsetHeight - r + i, a) : a;
}
// node_modules/@base-ui/react/select/scroll-down-arrow/SelectScrollDownArrow.mjs
var Zc = /*#__PURE__*/ f.forwardRef(function(e, t) {
	return /*#__PURE__*/ (0, T.jsx)(Yc, {
		...e,
		ref: t,
		direction: "down"
	});
}), Qc = /*#__PURE__*/ f.forwardRef(function(e, t) {
	return /*#__PURE__*/ (0, T.jsx)(Yc, {
		...e,
		ref: t,
		direction: "up"
	});
});
// node_modules/clsx/dist/clsx.mjs
function $c(e) {
	var t, n, r = "";
	if (typeof e == "string" || typeof e == "number") r += e;
	else if (typeof e == "object") {
		if (Array.isArray(e)) {
			var i = e.length;
			for (t = 0; t < i; t++) e[t] && (n = $c(e[t])) && (r && (r += " "), r += n);
		} else for (n in e) e[n] && (r && (r += " "), r += n);
	}
	return r;
}
function el() {
	for (var e, t, n = 0, r = "", i = arguments.length; n < i; n++) (e = arguments[n]) && (t = $c(e)) && (r && (r += " "), r += t);
	return r;
}
// node_modules/tailwind-merge/dist/bundle-mjs.mjs
var tl = (e, t) => {
	let n = Array(e.length + t.length);
	for (let t = 0; t < e.length; t++) n[t] = e[t];
	for (let r = 0; r < t.length; r++) n[e.length + r] = t[r];
	return n;
}, nl = (e, t) => ({
	classGroupId: e,
	validator: t
}), rl = (e = /* @__PURE__ */ new Map(), t = null, n) => ({
	nextPart: e,
	validators: t,
	classGroupId: n
}), il = "-", al = [], ol = "arbitrary..", sl = (e) => {
	let t = ul(e), { conflictingClassGroups: n, conflictingClassGroupModifiers: r } = e;
	return {
		getClassGroupId: (e) => {
			if (e.startsWith("[") && e.endsWith("]")) return ll(e);
			let n = e.split(il);
			return cl(n, +(n[0] === "" && n.length > 1), t);
		},
		getConflictingClassGroupIds: (e, t) => {
			if (t) {
				let t = r[e], i = n[e];
				return t ? i ? tl(i, t) : t : i || al;
			}
			return n[e] || al;
		}
	};
}, cl = (e, t, n) => {
	if (e.length - t === 0) return n.classGroupId;
	let r = e[t], i = n.nextPart.get(r);
	if (i) {
		let n = cl(e, t + 1, i);
		if (n) return n;
	}
	let a = n.validators;
	if (a === null) return;
	let o = t === 0 ? e.join(il) : e.slice(t).join(il), s = a.length;
	for (let e = 0; e < s; e++) {
		let t = a[e];
		if (t.validator(o)) return t.classGroupId;
	}
}, ll = (e) => e.slice(1, -1).indexOf(":") === -1 ? void 0 : (() => {
	let t = e.slice(1, -1), n = t.indexOf(":"), r = t.slice(0, n);
	return r ? ol + r : void 0;
})(), ul = (e) => {
	let { theme: t, classGroups: n } = e;
	return dl(n, t);
}, dl = (e, t) => {
	let n = rl();
	for (let r in e) {
		let i = e[r];
		fl(i, n, r, t);
	}
	return n;
}, fl = (e, t, n, r) => {
	let i = e.length;
	for (let a = 0; a < i; a++) {
		let i = e[a];
		pl(i, t, n, r);
	}
}, pl = (e, t, n, r) => {
	typeof e == "string" ? ml(e, t, n) : typeof e == "function" ? hl(e, t, n, r) : gl(e, t, n, r);
}, ml = (e, t, n) => {
	let r = e === "" ? t : _l(t, e);
	r.classGroupId = n;
}, hl = (e, t, n, r) => {
	vl(e) ? fl(e(r), t, n, r) : (t.validators === null && (t.validators = []), t.validators.push(nl(n, e)));
}, gl = (e, t, n, r) => {
	let i = Object.entries(e), a = i.length;
	for (let e = 0; e < a; e++) {
		let [a, o] = i[e];
		fl(o, _l(t, a), n, r);
	}
}, _l = (e, t) => {
	let n = e, r = t.split(il), i = r.length;
	for (let e = 0; e < i; e++) {
		let t = r[e], i = n.nextPart.get(t);
		i || (i = rl(), n.nextPart.set(t, i)), n = i;
	}
	return n;
}, vl = (e) => "isThemeGetter" in e && e.isThemeGetter === !0, yl = (e) => {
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
}, bl = "!", xl = ":", Sl = [], Cl = (e, t, n, r, i) => ({
	modifiers: e,
	hasImportantModifier: t,
	baseClassName: n,
	maybePostfixModifierPosition: r,
	isExternal: i
}), wl = (e) => {
	let { prefix: t, experimentalParseClassName: n } = e, r = (e) => {
		let t = [], n = 0, r = 0, i = 0, a, o = e.length;
		for (let s = 0; s < o; s++) {
			let o = e[s];
			if (n === 0 && r === 0) {
				if (o === xl) {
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
		s.endsWith(bl) ? (c = s.slice(0, -1), l = !0) : s.startsWith(bl) && (c = s.slice(1), l = !0);
		let u = a && a > i ? a - i : void 0;
		return Cl(t, l, c, u);
	};
	if (t) {
		let e = t + xl, n = r;
		r = (t) => t.startsWith(e) ? n(t.slice(e.length)) : Cl(Sl, !1, t, void 0, !0);
	}
	if (n) {
		let e = r;
		r = (t) => n({
			className: t,
			parseClassName: e
		});
	}
	return r;
}, Tl = (e) => {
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
}, El = (e) => ({
	cache: yl(e.cacheSize),
	parseClassName: wl(e),
	sortModifiers: Tl(e),
	postfixLookupClassGroupIds: Dl(e),
	...sl(e)
}), Dl = (e) => {
	let t = Object.create(null), n = e.postfixLookupClassGroups;
	if (n) for (let e = 0; e < n.length; e++) t[n[e]] = !0;
	return t;
}, Ol = /\s+/, kl = (e, t) => {
	let { parseClassName: n, getClassGroupId: r, getConflictingClassGroupIds: i, sortModifiers: a, postfixLookupClassGroupIds: o } = t, s = [], c = e.trim().split(Ol), l = "";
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
		let _ = d.length === 0 ? "" : d.length === 1 ? d[0] : a(d).join(":"), v = f ? _ + bl : _, y = v + g;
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
}, Al = (...e) => {
	let t = 0, n, r, i = "";
	for (; t < e.length;) (n = e[t++]) && (r = jl(n)) && (i && (i += " "), i += r);
	return i;
}, jl = (e) => {
	if (typeof e == "string") return e;
	let t, n = "";
	for (let r = 0; r < e.length; r++) e[r] && (t = jl(e[r])) && (n && (n += " "), n += t);
	return n;
}, Ml = (e, ...t) => {
	let n, r, i, a, o = (o) => (n = El(t.reduce((e, t) => t(e), e())), r = n.cache.get, i = n.cache.set, a = s, s(o)), s = (e) => {
		let t = r(e);
		if (t) return t;
		let a = kl(e, n);
		return i(e, a), a;
	};
	return a = o, (...e) => a(Al(...e));
}, Nl = [], Pl = (e) => {
	let t = (t) => t[e] || Nl;
	return t.isThemeGetter = !0, t.themeKey = e, t;
}, Fl = /^\[(?:(\w[\w-]*):)?(.+)\]$/i, Il = /^\((?:(\w[\w-]*):)?(.+)\)$/i, Ll = /^\d+(?:\.\d+)?\/\d+(?:\.\d+)?$/, Rl = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/, zl = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/, Bl = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix|color|light-dark)\(.+\)$/, Vl = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/, Hl = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/, Ul = (e) => Ll.test(e), Z = (e) => !!e && !Number.isNaN(Number(e)), Wl = (e) => !!e && Number.isInteger(Number(e)), Gl = (e) => e.endsWith("%") && Z(e.slice(0, -1)), Kl = (e) => Rl.test(e), ql = () => !0, Jl = (e) => zl.test(e) && !Bl.test(e), Yl = () => !1, Xl = (e) => Vl.test(e), Zl = (e) => Hl.test(e), Ql = (e) => !Q(e) && !$(e), $l = (e) => e.startsWith("@container") && (e[10] === "/" && e[11] !== void 0 || e[11] === "s" && e[16] !== void 0 && e.startsWith("-size/", 10) || e[11] === "n" && e[18] !== void 0 && e.startsWith("-normal/", 10)), eu = (e) => hu(e, yu, Yl), Q = (e) => Fl.test(e), tu = (e) => hu(e, bu, Jl), nu = (e) => hu(e, xu, Z), ru = (e) => hu(e, Cu, ql), iu = (e) => hu(e, Su, Yl), au = (e) => hu(e, _u, Yl), ou = (e) => hu(e, vu, Zl), su = (e) => hu(e, wu, Xl), $ = (e) => Il.test(e), cu = (e) => gu(e, bu), lu = (e) => gu(e, Su), uu = (e) => gu(e, _u), du = (e) => gu(e, yu), fu = (e) => gu(e, vu), pu = (e) => gu(e, wu, !0), mu = (e) => gu(e, Cu, !0), hu = (e, t, n) => {
	let r = Fl.exec(e);
	return r ? r[1] ? t(r[1]) : n(r[2]) : !1;
}, gu = (e, t, n = !1) => {
	let r = Il.exec(e);
	return r ? r[1] ? t(r[1]) : n : !1;
}, _u = (e) => e === "position" || e === "percentage", vu = (e) => e === "image" || e === "url", yu = (e) => e === "length" || e === "size" || e === "bg-size", bu = (e) => e === "length", xu = (e) => e === "number", Su = (e) => e === "family-name", Cu = (e) => e === "number" || e === "weight", wu = (e) => e === "shadow", Tu = /*#__PURE__*/ Ml(() => {
	let e = Pl("color"), t = Pl("font"), n = Pl("text"), r = Pl("font-weight"), i = Pl("tracking"), a = Pl("leading"), o = Pl("breakpoint"), s = Pl("container"), c = Pl("spacing"), l = Pl("radius"), u = Pl("shadow"), d = Pl("inset-shadow"), f = Pl("text-shadow"), p = Pl("drop-shadow"), m = Pl("blur"), h = Pl("perspective"), g = Pl("aspect"), _ = Pl("ease"), v = Pl("animate"), y = () => [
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
		Ul,
		"full",
		"auto",
		...w()
	], E = () => [
		Wl,
		"none",
		"subgrid",
		$,
		Q
	], D = () => [
		"auto",
		{ span: [
			"full",
			Wl,
			$,
			Q
		] },
		Wl,
		$,
		Q
	], O = () => [
		Wl,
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
		Ul,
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
		Ul,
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
		Ul,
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
		uu,
		au,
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
		du,
		eu,
		{ size: [$, Q] }
	], B = () => [
		Gl,
		cu,
		tu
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
		cu,
		tu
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
		Gl,
		uu,
		au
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
		Ul,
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
			blur: [Kl],
			breakpoint: [Kl],
			color: [ql],
			container: [Kl],
			"drop-shadow": [Kl],
			ease: [
				"in",
				"out",
				"in-out"
			],
			font: [Ql],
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
			"inset-shadow": [Kl],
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
			radius: [Kl],
			shadow: [Kl],
			spacing: ["px", Z],
			text: [Kl],
			"text-shadow": [Kl],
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
				Ul,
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
			"container-named": [$l],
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
				Wl,
				"auto",
				$,
				Q
			] }],
			basis: [{ basis: [
				Ul,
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
				Ul,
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
				Wl,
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
				cu,
				tu
			] }],
			"font-smoothing": ["antialiased", "subpixel-antialiased"],
			"font-style": ["italic", "not-italic"],
			"font-weight": [{ font: [
				r,
				mu,
				ru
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
				Gl,
				Q
			] }],
			"font-family": [{ font: [
				lu,
				iu,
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
				nu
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
				tu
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
				Wl,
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
						Wl,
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
						Wl,
						$,
						Q
					]
				},
				fu,
				ou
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
				cu,
				tu
			] }],
			"outline-color": [{ outline: I() }],
			shadow: [{ shadow: [
				"",
				"inner",
				"none",
				u,
				pu,
				su
			] }],
			"shadow-color": [{ shadow: I() }],
			"inset-shadow": [{ "inset-shadow": [
				"none",
				d,
				pu,
				su
			] }],
			"inset-shadow-color": [{ "inset-shadow": I() }],
			"ring-w": [{ ring: H() }],
			"ring-w-inset": ["ring-inset"],
			"ring-color": [{ ring: I() }],
			"ring-offset-w": [{ "ring-offset": [Z, tu] }],
			"ring-offset-color": [{ "ring-offset": I() }],
			"inset-ring-w": [{ "inset-ring": H() }],
			"inset-ring-color": [{ "inset-ring": I() }],
			"text-shadow": [{ "text-shadow": [
				"none",
				f,
				pu,
				su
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
				pu,
				su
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
				Wl,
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
				cu,
				tu,
				nu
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
function Eu(...e) {
	return Tu(el(e));
}
// src/components/ui/select.tsx
var Du = Jo;
function Ou({ className: e, ...t }) {
	return /* @__PURE__ */ (0, T.jsx)(fs, {
		"data-slot": "select-value",
		className: Eu("flex flex-1 text-left", e),
		...t
	});
}
function ku({ className: e, size: t = "default", children: n, ...r }) {
	return /* @__PURE__ */ (0, T.jsxs)(us, {
		"data-slot": "select-trigger",
		"data-size": t,
		className: Eu("flex w-fit items-center justify-between gap-1.5 rounded-lg border border-input bg-transparent py-2 pr-2 pl-2.5 text-sm whitespace-nowrap transition-colors outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 data-placeholder:text-muted-foreground data-[size=default]:h-8 data-[size=sm]:h-7 data-[size=sm]:rounded-[min(var(--radius-md),10px)] *:data-[slot=select-value]:line-clamp-1 *:data-[slot=select-value]:flex *:data-[slot=select-value]:items-center *:data-[slot=select-value]:gap-1.5 dark:bg-input/30 dark:hover:bg-input/50 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4", e),
		...r,
		children: [n, /* @__PURE__ */ (0, T.jsx)(ps, { render: /* @__PURE__ */ (0, T.jsx)(l, { className: "pointer-events-none size-4 text-muted-foreground" }) })]
	});
}
function Au({ className: e, children: t, side: n = "bottom", sideOffset: r = 4, align: i = "center", alignOffset: a = 0, alignItemWithTrigger: o = !0, portalContainer: s, positionerClassName: c, ...l }) {
	return /* @__PURE__ */ (0, T.jsx)(ms, {
		container: s,
		children: /* @__PURE__ */ (0, T.jsx)(dc, {
			side: n,
			sideOffset: r,
			align: i,
			alignOffset: a,
			alignItemWithTrigger: o,
			className: Eu("isolate z-50", c),
			children: /* @__PURE__ */ (0, T.jsxs)(Nc, {
				"data-slot": "select-content",
				"data-align-trigger": o,
				className: Eu("relative isolate z-50 max-h-(--available-height) w-(--anchor-width) min-w-36 origin-(--transform-origin) overflow-x-hidden overflow-y-auto rounded-lg bg-popover text-popover-foreground shadow-md ring-1 ring-foreground/10 duration-100 data-[align-trigger=true]:animate-none data-[side=bottom]:slide-in-from-top-2 data-[side=inline-end]:slide-in-from-left-2 data-[side=inline-start]:slide-in-from-right-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95", e),
				...l,
				children: [
					/* @__PURE__ */ (0, T.jsx)(Mu, {}),
					/* @__PURE__ */ (0, T.jsx)(Vc, { children: t }),
					/* @__PURE__ */ (0, T.jsx)(Nu, {})
				]
			})
		})
	});
}
function ju({ className: e, children: t, ...n }) {
	return /* @__PURE__ */ (0, T.jsxs)(Gc, {
		"data-slot": "select-item",
		className: Eu("relative flex w-full cursor-default items-center gap-1.5 rounded-md py-1 pr-8 pl-1.5 text-sm outline-hidden select-none focus:bg-accent focus:text-accent-foreground not-data-[variant=destructive]:focus:**:text-accent-foreground data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 *:[span]:last:flex *:[span]:last:items-center *:[span]:last:gap-2", e),
		...n,
		children: [/* @__PURE__ */ (0, T.jsx)(Jc, {
			className: "flex flex-1 shrink-0 gap-2 whitespace-nowrap",
			children: t
		}), /* @__PURE__ */ (0, T.jsx)(qc, {
			render: /* @__PURE__ */ (0, T.jsx)("span", { className: "pointer-events-none absolute right-2 flex size-4 items-center justify-center" }),
			children: /* @__PURE__ */ (0, T.jsx)(s, { className: "pointer-events-none" })
		})]
	});
}
function Mu({ className: e, ...t }) {
	return /* @__PURE__ */ (0, T.jsx)(Qc, {
		"data-slot": "select-scroll-up-button",
		className: Eu("top-0 z-10 flex w-full cursor-default items-center justify-center bg-popover py-1 [&_svg:not([class*='size-'])]:size-4", e),
		...t,
		children: /* @__PURE__ */ (0, T.jsx)(d, {})
	});
}
function Nu({ className: e, ...t }) {
	return /* @__PURE__ */ (0, T.jsx)(Zc, {
		"data-slot": "select-scroll-down-button",
		className: Eu("bottom-0 z-10 flex w-full cursor-default items-center justify-center bg-popover py-1 [&_svg:not([class*='size-'])]:size-4", e),
		...t,
		children: /* @__PURE__ */ (0, T.jsx)(l, {})
	});
}
export { nn as A, me as B, ho as C, Ln as D, Rn as E, gt as F, O as G, P as H, X as I, v as K, vt as L, rn as M, Jt as N, In as O, qt as P, Y as R, ts as S, Bn as T, A as U, B as V, k as W, Tc as _, Ou as a, is as b, Hc as c, yc as d, gc as f, wc as g, Sc as h, ku as i, an as j, Vn as k, _c as l, bc as m, Au as n, Eu as o, xc as p, l as q, ju as r, el as s, Du as t, vc as u, Ds as v, Zr as w, es as x, vs as y, pe as z };
