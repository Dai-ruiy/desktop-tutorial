import { n as e, t } from "./rolldown-runtime-CYdcPHCu.js";
// node_modules/react/cjs/react.production.js
var n = /* @__PURE__ */ t(((e) => {
	var t = Symbol.for("react.transitional.element"), n = Symbol.for("react.portal"), r = Symbol.for("react.fragment"), i = Symbol.for("react.strict_mode"), a = Symbol.for("react.profiler"), o = Symbol.for("react.consumer"), s = Symbol.for("react.context"), c = Symbol.for("react.forward_ref"), l = Symbol.for("react.suspense"), u = Symbol.for("react.memo"), d = Symbol.for("react.lazy"), f = Symbol.for("react.activity"), p = Symbol.for("react.view_transition"), m = Symbol.iterator;
	function h(e) {
		return typeof e != "object" || !e ? null : (e = m && e[m] || e["@@iterator"], typeof e == "function" ? e : null);
	}
	var g = {
		isMounted: function() {
			return !1;
		},
		enqueueForceUpdate: function() {},
		enqueueReplaceState: function() {},
		enqueueSetState: function() {}
	}, _ = Object.assign, v = {};
	function y(e, t, n) {
		this.props = e, this.context = t, this.refs = v, this.updater = n || g;
	}
	y.prototype.isReactComponent = {}, y.prototype.setState = function(e, t) {
		if (typeof e != "object" && typeof e != "function" && e != null) throw Error("takes an object of state variables to update or a function which returns an object of state variables.");
		this.updater.enqueueSetState(this, e, t, "setState");
	}, y.prototype.forceUpdate = function(e) {
		this.updater.enqueueForceUpdate(this, e, "forceUpdate");
	};
	function b() {}
	b.prototype = y.prototype;
	function x(e, t, n) {
		this.props = e, this.context = t, this.refs = v, this.updater = n || g;
	}
	var S = x.prototype = new b();
	S.constructor = x, _(S, y.prototype), S.isPureReactComponent = !0;
	var C = Array.isArray;
	function w() {}
	var T = {
		H: null,
		A: null,
		T: null,
		S: null
	}, E = Object.prototype.hasOwnProperty;
	function D(e, n, r) {
		var i = r.ref;
		return {
			$$typeof: t,
			type: e,
			key: n,
			ref: i === void 0 ? null : i,
			props: r
		};
	}
	function O(e, t) {
		return D(e.type, t, e.props);
	}
	function k(e) {
		return typeof e == "object" && !!e && e.$$typeof === t;
	}
	function A(e) {
		var t = {
			"=": "=0",
			":": "=2"
		};
		return "$" + e.replace(/[=:]/g, function(e) {
			return t[e];
		});
	}
	var j = /\/+/g;
	function M(e, t) {
		return typeof e == "object" && e && e.key != null ? A("" + e.key) : t.toString(36);
	}
	function N(e) {
		switch (e.status) {
			case "fulfilled": return e.value;
			case "rejected": throw e.reason;
			default: switch (typeof e.status == "string" ? e.then(w, w) : (e.status = "pending", e.then(function(t) {
				e.status === "pending" && (e.status = "fulfilled", e.value = t);
			}, function(t) {
				e.status === "pending" && (e.status = "rejected", e.reason = t);
			})), e.status) {
				case "fulfilled": return e.value;
				case "rejected": throw e.reason;
			}
		}
		throw e;
	}
	function P(e, r, i, a, o) {
		var s = typeof e;
		(s === "undefined" || s === "boolean") && (e = null);
		var c = !1;
		if (e === null) c = !0;
		else switch (s) {
			case "bigint":
			case "string":
			case "number":
				c = !0;
				break;
			case "object": switch (e.$$typeof) {
				case t:
				case n:
					c = !0;
					break;
				case d: return c = e._init, P(c(e._payload), r, i, a, o);
			}
		}
		if (c) return o = o(e), c = a === "" ? "." + M(e, 0) : a, C(o) ? (i = "", c != null && (i = c.replace(j, "$&/") + "/"), P(o, r, i, "", function(e) {
			return e;
		})) : o != null && (k(o) && (o = O(o, i + (o.key == null || e && e.key === o.key ? "" : ("" + o.key).replace(j, "$&/") + "/") + c)), r.push(o)), 1;
		c = 0;
		var l = a === "" ? "." : a + ":";
		if (C(e)) for (var u = 0; u < e.length; u++) a = e[u], s = l + M(a, u), c += P(a, r, i, s, o);
		else if (u = h(e), typeof u == "function") for (e = u.call(e), u = 0; !(a = e.next()).done;) a = a.value, s = l + M(a, u++), c += P(a, r, i, s, o);
		else if (s === "object") {
			if (typeof e.then == "function") return P(N(e), r, i, a, o);
			throw r = String(e), Error("Objects are not valid as a React child (found: " + (r === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : r) + "). If you meant to render a collection of children, use an array instead.");
		}
		return c;
	}
	function F(e, t, n) {
		if (e == null) return e;
		var r = [], i = 0;
		return P(e, r, "", "", function(e) {
			return t.call(n, e, i++);
		}), r;
	}
	function I(e) {
		if (e._status === -1) {
			var t = e._result, n = t();
			n.then(function(t) {
				(e._status === 0 || e._status === -1) && (e._status = 1, e._result = t, n.status === void 0 && (n.status = "fulfilled", n.value = t));
			}, function(t) {
				(e._status === 0 || e._status === -1) && (e._status = 2, e._result = t, n.status === void 0 && (n.status = "rejected", n.reason = t));
			}), e._status === -1 && (e._status = 0, e._result = n);
		}
		if (e._status === 1) return e._result.default;
		throw e._result;
	}
	var L = typeof reportError == "function" ? reportError : function(e) {
		if (typeof window == "object" && typeof window.ErrorEvent == "function") {
			var t = new window.ErrorEvent("error", {
				bubbles: !0,
				cancelable: !0,
				message: typeof e == "object" && e && typeof e.message == "string" ? String(e.message) : String(e),
				error: e
			});
			if (!window.dispatchEvent(t)) return;
		} else if (typeof process == "object" && typeof process.emit == "function") {
			process.emit("uncaughtException", e);
			return;
		}
		console.error(e);
	};
	function R(e) {
		var t = T.T, n = {};
		n.types = t === null ? null : t.types, T.T = n;
		try {
			var r = e(), i = T.S;
			i !== null && i(n, r), typeof r == "object" && r && typeof r.then == "function" && r.then(w, L);
		} catch (e) {
			L(e);
		} finally {
			t !== null && n.types !== null && (t.types = n.types), T.T = t;
		}
	}
	function z(e) {
		var t = T.T;
		if (t !== null) {
			var n = t.types;
			n === null ? t.types = [e] : n.indexOf(e) === -1 && n.push(e);
		} else R(z.bind(null, e));
	}
	var B = {
		map: F,
		forEach: function(e, t, n) {
			F(e, function() {
				t.apply(this, arguments);
			}, n);
		},
		count: function(e) {
			var t = 0;
			return F(e, function() {
				t++;
			}), t;
		},
		toArray: function(e) {
			return F(e, function(e) {
				return e;
			}) || [];
		},
		only: function(e) {
			if (!k(e)) throw Error("React.Children.only expected to receive a single React element child.");
			return e;
		}
	};
	e.Activity = f, e.Children = B, e.Component = y, e.Fragment = r, e.Profiler = a, e.PureComponent = x, e.StrictMode = i, e.Suspense = l, e.ViewTransition = p, e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = T, e.__COMPILER_RUNTIME = {
		__proto__: null,
		c: function(e) {
			return T.H.useMemoCache(e);
		}
	}, e.addTransitionType = z, e.cache = function(e) {
		return function() {
			return e.apply(null, arguments);
		};
	}, e.cacheSignal = function() {
		return null;
	}, e.cloneElement = function(e, t, n) {
		if (e == null) throw Error("The argument must be a React element, but you passed " + e + ".");
		var r = _({}, e.props), i = e.key;
		if (t != null) for (a in t.key !== void 0 && (i = "" + t.key), t) !E.call(t, a) || a === "key" || a === "__self" || a === "__source" || a === "ref" && t.ref === void 0 || (r[a] = t[a]);
		var a = arguments.length - 2;
		if (a === 1) r.children = n;
		else if (1 < a) {
			for (var o = Array(a), s = 0; s < a; s++) o[s] = arguments[s + 2];
			r.children = o;
		}
		return D(e.type, i, r);
	}, e.createContext = function(e) {
		return e = {
			$$typeof: s,
			_currentValue: e,
			_currentValue2: e,
			_threadCount: 0,
			Provider: null,
			Consumer: null
		}, e.Provider = e, e.Consumer = {
			$$typeof: o,
			_context: e
		}, e;
	}, e.createElement = function(e, t, n) {
		var r, i = {}, a = null;
		if (t != null) for (r in t.key !== void 0 && (a = "" + t.key), t) E.call(t, r) && r !== "key" && r !== "__self" && r !== "__source" && (i[r] = t[r]);
		var o = arguments.length - 2;
		if (o === 1) i.children = n;
		else if (1 < o) {
			for (var s = Array(o), c = 0; c < o; c++) s[c] = arguments[c + 2];
			i.children = s;
		}
		if (e && e.defaultProps) for (r in o = e.defaultProps, o) i[r] === void 0 && (i[r] = o[r]);
		return D(e, a, i);
	}, e.createRef = function() {
		return { current: null };
	}, e.forwardRef = function(e) {
		return {
			$$typeof: c,
			render: e
		};
	}, e.isValidElement = k, e.lazy = function(e) {
		return {
			$$typeof: d,
			_payload: {
				_status: -1,
				_result: e
			},
			_init: I
		};
	}, e.memo = function(e, t) {
		return {
			$$typeof: u,
			type: e,
			compare: t === void 0 ? null : t
		};
	}, e.startTransition = R, e.unstable_useCacheRefresh = function() {
		return T.H.useCacheRefresh();
	}, e.use = function(e) {
		return T.H.use(e);
	}, e.useActionState = function(e, t, n) {
		return T.H.useActionState(e, t, n);
	}, e.useCallback = function(e, t) {
		return T.H.useCallback(e, t);
	}, e.useContext = function(e) {
		return T.H.useContext(e);
	}, e.useDebugValue = function() {}, e.useDeferredValue = function(e, t) {
		return T.H.useDeferredValue(e, t);
	}, e.useEffect = function(e, t) {
		return T.H.useEffect(e, t);
	}, e.useEffectEvent = function(e) {
		return T.H.useEffectEvent(e);
	}, e.useId = function() {
		return T.H.useId();
	}, e.useImperativeHandle = function(e, t, n) {
		return T.H.useImperativeHandle(e, t, n);
	}, e.useInsertionEffect = function(e, t) {
		return T.H.useInsertionEffect(e, t);
	}, e.useLayoutEffect = function(e, t) {
		return T.H.useLayoutEffect(e, t);
	}, e.useMemo = function(e, t) {
		return T.H.useMemo(e, t);
	}, e.useOptimistic = function(e, t) {
		return T.H.useOptimistic(e, t);
	}, e.useReducer = function(e, t, n) {
		return T.H.useReducer(e, t, n);
	}, e.useRef = function(e) {
		return T.H.useRef(e);
	}, e.useState = function(e) {
		return T.H.useState(e);
	}, e.useSyncExternalStore = function(e, t, n) {
		return T.H.useSyncExternalStore(e, t, n);
	}, e.useTransition = function() {
		return T.H.useTransition();
	}, e.version = "19.3.1";
})), r = /* @__PURE__ */ t(((e, t) => {
	t.exports = n();
})), i = (e = /* @__PURE__ */ new Date()) => new Date(e.getTime() + 288e5).toISOString().slice(0, 10), a = (e) => e.endsWith(".HK") ? "HK" : "A";
function o(e) {
	return e.endsWith(".HK") ? "港股" : /^(5|15|16|18)/.test(e) ? "场内 ETF" : /^30/.test(e) ? "创业板" : /^68/.test(e) ? "科创板" : /^(60|00)/.test(e) ? "主板" : "其他";
}
function s(e, t, n = /* @__PURE__ */ new Date()) {
	let r = i(n), a = (n.getUTCHours() + 8) % 24 * 60 + n.getUTCMinutes(), o = t[e]?.[r];
	if (o == null) return {
		label: "日历待核",
		live: !1,
		expected: ""
	};
	let s = o ? a < 570 ? "盘前" : a >= o ? "已收盘" : a >= (e === "A" ? 690 : 720) && a < 780 ? "午休" : "盘中" : "休市", c = r;
	if (!o || a < o) {
		c = "";
		for (let r = 1; r <= 15; r++) {
			let a = i(/* @__PURE__ */ new Date(n.getTime() - 864e5 * r));
			if (t[e][a] == null) break;
			if (t[e][a] > 0) {
				c = a;
				break;
			}
		}
	}
	return {
		label: s,
		live: s === "盘中",
		expected: c
	};
}
function c(e, t) {
	let n = (e - t) * 100 / e;
	return n > 0 && n < .05 ? "不足 0.1%" : (Math.round((n + 1e-10) * 10) / 10).toFixed(1) + "%";
}
function l(e, t) {
	if (!Array.isArray(e) || !Array.isArray(t) || e.length !== t.length) return !1;
	let n = new Set(t);
	return n.size === t.length && new Set(e).size === n.size && e.every((e) => n.has(e));
}
function u(e, t) {
	return t.filter((t) => t.industry === e.industry && t.permission === "主板" && t.rank > e.rank).sort((e, t) => e.rank - t.rank);
}
// src/desk-data.ts
var d = /* @__PURE__ */ e(r()), f = {
	A: {},
	HK: {}
}, p = {
	priority: "先看需要复核的",
	entry: "离首笔区间最近",
	watch: "离观察区间最近",
	risk: "持仓风险优先",
	rank: "行业内综合排名"
}, m = () => i();
function h(e) {
	return !e.study || e.study.paused || !(Date.parse(e.study.studyExpiresAt) > Date.now());
}
function g(e) {
	return !e.plan || e.plan.paused || !(Date.parse(e.planExpiresAt || "") > Date.now());
}
async function _(e) {
	let t = await fetch(C + "monitor/" + e, {
		cache: "no-store",
		signal: AbortSignal.timeout(15e3)
	});
	if (!t.ok) throw Error();
	return t;
}
var v = "jybd-report-key-v1";
async function y(e, t, n) {
	let r = await A("strategies.enc", e);
	if (!r.guard || r.version !== t || !l(r.symbols, r.positions.map((e) => e.symbol)) || !l(r.overlap, n.filter((e) => r.symbols.includes(e.symbol)).map((e) => e.symbol))) throw Error();
	let i = new Map(n.map((e) => [e.symbol, e]));
	for (let e of r.positions) {
		let t = i.get(e.symbol);
		if (!e.planExpiresAt || !e.plan || !e.plan.validOn || !e.plan.t || !e.plan.cover || !e.plan.reduce || !(e.close > 0) || !e.tradeDate || t && (t.close !== e.close || t.tradeDate !== e.tradeDate || t.name !== e.name || t.currency !== e.currency)) throw Error();
		e.plan.guard = r.guard, i.set(e.symbol, t ? {
			...t,
			plan: e.plan,
			planExpiresAt: e.planExpiresAt
		} : {
			...e,
			previous: r.previous?.[e.symbol]
		});
	}
	if (i.size !== r.universe) throw Error();
	return {
		rows: Array.from(i.values()),
		recent: r.recent
	};
}
async function b() {
	let [e, t] = await Promise.all([_("confirmed.json").then((e) => e.json()), _("closes.json").then((e) => e.json())]);
	if (e.schema !== 6 || !e.version || !e.stocks.length || !e.sessions.A || !e.sessions.HK || !l(e.symbols, e.stocks.map((e) => e.symbol)) || !l(e.symbols, t.map((e) => e.symbol))) throw Error();
	let n = e.stocks.map((n) => {
		let r = t.find((e) => e.symbol === n.symbol);
		if (!n.studyExpiresAt || !r || r.version !== e.version || r.low !== n.low || r.high !== n.high || n.entryLow !== r.entryLow || n.entryHigh !== r.entryHigh || !(r.close > 0) || !r.tradeDate || !n.watch || !n.entry) throw Error();
		return {
			...n,
			...r,
			previous: e.previous?.[n.symbol],
			study: {
				...n,
				...r
			}
		};
	});
	return f = e.sessions, {
		rows: n,
		version: e.version
	};
}
function x(e, t) {
	let n = e.study;
	if (!n || !G(e) || h(e)) return Infinity;
	let [r, i] = t ? [n.entryLow, n.entryHigh] : [n.low, n.high];
	return r == null || i == null ? Infinity : Math.max(0, e.close / i - 1, 1 - e.close / r);
}
function S(e) {
	let t = e.study;
	return e.note ? e.note : e.plan ? g(e) ? "持仓待复核" : m() < e.plan.validOn ? "下个有效日复核" : e.plan.priority : W(e) ? !t || h(e) ? "区间待复核" : t.eligible ? e.close < t.low ? "跌破观察下沿" : x(e, !0) === 0 ? "首笔待核" : t.entryLow && e.close < t.entryLow ? "低于首笔 · 先核风险" : x(e, !1) === 0 ? "观察区间内" : x(e, !1) <= .0300001 ? "接近观察位" : "等价格" : t.entryLow === null ? "仅压力测试" : "仅研究" : "收盘待核";
}
var C = new URL(/\/us\/holdings\//.test(location.pathname) ? "../../" : /\/(h|us|monitor|pair)\//.test(location.pathname) ? "../" : "./", location.href).href, w = new URLSearchParams(location.search), T = C + "monitor/", E = (e) => T + "?q=" + encodeURIComponent(e);
function D() {
	try {
		return sessionStorage.getItem("jybd-report-key-v1") || localStorage.getItem("jybd-report-key-v1") || "";
	} catch {
		return "";
	}
}
async function O(e, t) {
	let n = (e) => Uint8Array.from(atob(e), (e) => e.charCodeAt(0)), r = n(e.trim()), i = await crypto.subtle.importKey("raw", n(t.replace(/-/g, "+").replace(/_/g, "/")), "AES-GCM", !1, ["decrypt"]);
	return JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({
		name: "AES-GCM",
		iv: r.slice(0, 12)
	}, i, r.slice(12))));
}
var k = /* @__PURE__ */ new Map();
async function A(e, t) {
	let n = (await (await _(e)).text()).trim(), r = k.get(e);
	if (r?.raw === n && r.key === t) return r.value;
	let i = await O(n, t);
	return D() === t && k.set(e, {
		raw: n,
		key: t,
		value: i
	}), i;
}
async function j(e) {
	let t = await A("hub.enc", e);
	if (!t.version || !t.stocks?.length || !t.ranks || !l(Object.values(t.ranks).flat(), t.stocks.map((e) => e.symbol)) || t.stocks.some((e) => t.ranks[e.industry]?.[e.rank - 1] !== e.symbol)) throw Error("研究版本");
	return t;
}
var M = {
	rows: [],
	version: "",
	message: "正在核对收盘与区间版本",
	busy: !0
}, N = /* @__PURE__ */ new Set(), P = (e) => {
	M = e, N.forEach((e) => e());
}, F, I = !1, L = () => F || (P({
	...M,
	busy: !0
}), F = (async () => {
	try {
		let { rows: e, version: t } = await b(), n = D(), r, i = "公开研究 · 解锁后查看持仓", a = e, o, s = !1;
		if (n) {
			let [c, l] = await Promise.allSettled([y(n, t, e), I ? j(n) : Promise.resolve(void 0)]);
			l.status === "fulfilled" && l.value?.version === t && e.every((e) => l.value.stocks.some((t) => t.symbol === e.symbol && t.rank === e.study.rank && t.industry === e.industry)) && (o = l.value), c.status === "fulfilled" ? (a = c.value.rows, r = c.value.recent, i = "持仓已解锁" + (I && !o ? " · 研究版本待核" : "")) : (i = /^[A-Za-z0-9_-]{43}$/.test(n) ? "持仓读取失败或版本不符 · 仅展示公开研究" : "访问密钥无效，请锁定后重新解锁", s = !0);
		}
		D() === n && P({
			rows: a,
			version: t,
			recent: r,
			hub: o,
			message: i,
			busy: !1,
			partial: s,
			checked: Date.now()
		});
	} catch {
		P({
			rows: [],
			version: "",
			message: "行情加载失败或版本不一致。请重试。",
			busy: !1,
			error: !0
		});
	}
})().finally(() => {
	F = void 0;
}), F), R;
function z(e) {
	if (N.add(e), N.size === 1) {
		let e = () => {
			document.hidden || L();
		}, t, n = () => {
			clearTimeout(t), t = window.setTimeout(e, 180);
		}, r = window.setInterval(e, 3e5), i = window.setInterval(() => P({ ...M }), 15e3);
		window.addEventListener("focus", n), document.addEventListener("visibilitychange", n), R = () => {
			clearTimeout(t), clearInterval(r), clearInterval(i), window.removeEventListener("focus", n), document.removeEventListener("visibilitychange", n);
		}, (!M.checked || Date.now() - M.checked > 6e4) && L();
	}
	return () => {
		N.delete(e), N.size || R();
	};
}
var B = () => () => {}, V = () => M;
function H(e = !1, t = !0) {
	return e && (I = !0), {
		...d.useSyncExternalStore(t ? z : B, V),
		refresh: L
	};
}
var U = (e) => s(e, f);
function W(e) {
	return (!e.note || e.note === "休市") && e.tradeDate === U(a(e.symbol)).expected;
}
var G = (e) => W(e) && !e.note;
function K(e) {
	if (h(e) || !e.study) return "区间待复核";
	if (!G(e)) return e.note || "收盘待核";
	let t = e.study;
	return !t.entryLow || !t.entryHigh ? "仅压力测试" : t.eligible ? e.close < t.entryLow ? "低于下沿 · 核风险" : e.close <= t.entryHigh ? "首笔区间内 · 待核" : "还需回落 " + c(e.close, t.entryHigh) : "仅研究";
}
function q(e) {
	if (!e.plan || g(e)) return "原计划到期或暂停";
	if (e.note) return e.note;
	if (m() < e.plan.validOn) return e.plan.validOn.slice(5) + " 待复核";
	let t = U(a(e.symbol));
	return t.live ? W(e) ? "盘中待核" : "收盘待核" : t.label + " · 待核";
}
var J = (e, t = !1) => x(e, t) === 0, Y = (e) => !!e.study?.eligible && G(e) && !h(e), X = (e) => Y(e) && !e.plan, Z = (e) => !!e.plan && m() === e.plan.validOn && !g(e) && G(e) && U(a(e.symbol)).live;
function Q(e = "") {
	let t = e.match(/(\d+\.?\d*)\s*[–—~-]\s*(\d+\.?\d*)/);
	return t ? [+t[1], +t[2]] : null;
}
var $ = (e) => g(e) ? "已到期或暂停" : Z(e) ? "盘中看提醒" : W(e) ? "计划日 " + e.plan.validOn.slice(5) : "收盘待核", ee = (e) => T + "?view=research&q=" + encodeURIComponent(e), te = (e, t = "") => T + "?sector=" + encodeURIComponent(e) + (t ? "&perm=" + encodeURIComponent(t) : "");
function ne() {
	try {
		return !!localStorage.getItem("desk.remember");
	} catch {
		return !1;
	}
}
var re = (e) => e ? e.length === 10 ? e : isNaN(Date.parse(e)) ? "待核" : new Intl.DateTimeFormat("zh-CN", {
	timeZone: "Asia/Shanghai",
	month: "2-digit",
	day: "2-digit",
	hour: "2-digit",
	minute: "2-digit",
	hour12: !1
}).format(new Date(e)) : "尚无记录";
function ie(e, t, n) {
	let r = "desk.v3." + e, [i, a] = d.useState(() => {
		try {
			return n ?? sessionStorage.getItem(r) ?? t;
		} catch {
			return t;
		}
	});
	return [i, (e) => {
		a(e);
		try {
			n ?? sessionStorage.setItem(r, e);
		} catch {}
	}];
}
function ae() {
	let [e, t] = d.useState();
	return d.useEffect(() => {
		_("outlook.json").then((e) => e.json()).then(t).catch(() => {});
	}, []), e;
}
// node_modules/react/cjs/react-jsx-runtime.production.js
var oe = /* @__PURE__ */ t(((e) => {
	var t = Symbol.for("react.transitional.element"), n = Symbol.for("react.fragment");
	function r(e, n, r) {
		var i = null;
		if (r !== void 0 && (i = "" + r), n.key !== void 0 && (i = "" + n.key), "key" in n) for (var a in r = {}, n) a !== "key" && (r[a] = n[a]);
		else r = n;
		return n = r.ref, {
			$$typeof: t,
			type: e,
			key: i,
			ref: n === void 0 ? null : n,
			props: r
		};
	}
	e.Fragment = n, e.jsx = r, e.jsxs = r;
})), se = /* @__PURE__ */ t(((e, t) => {
	t.exports = oe();
}));
export { ae as A, te as C, U as D, h as E, o as F, a as I, r as L, G as M, X as N, D as O, u as P, C as S, g as T, T as _, W as a, K as b, Y as c, J as d, E as f, p as g, re as h, Q as i, ie as j, H as k, x as l, S as m, ne as n, m as o, v as p, w as r, O as s, se as t, Z as u, $ as v, _ as w, ee as x, q as y };
