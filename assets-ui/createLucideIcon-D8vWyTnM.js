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
// src/outlook.ts
var d = /* @__PURE__ */ e(r()), f = [
	["authors", "作者对比"],
	["scenarios", "行情推演"],
	["industries", "行业机会"],
	["changes", "本周变化"],
	["checks", "观点验证"]
];
function p(e) {
	return typeof e == "string" ? e.trim() : "";
}
function m(e) {
	let t = p(e);
	return /^\d{4}-\d\d-\d\d$/.test(t) && Number.isFinite(Date.parse(t)) && new Date(t).toISOString().slice(0, 10) === t ? t : "";
}
function h(e) {
	try {
		let t = new URL(p(e));
		if (t.protocol === "https:" && !t.username && !t.password) return t.href;
	} catch {}
	return "";
}
function g(e, t) {
	if (!e || typeof e != "object") return [];
	let n = e, r = p(n.title), i = p(n.detail);
	return !r || !i || n.date !== void 0 && (!m(n.date) || m(n.date) > t) || n.validThrough !== void 0 && !m(n.validThrough) ? [] : [{
		title: r,
		detail: i,
		label: p(n.label),
		date: m(n.date),
		validThrough: m(n.validThrough),
		source: h(n.source)
	}];
}
function _(e, t) {
	if (!e || typeof e != "object") return null;
	let n = e, r = m(n.date), i = p(n.summary);
	if (!r || r > t || !i || n.validThrough !== void 0 && !m(n.validThrough)) return null;
	let a = f.flatMap(([e, t]) => {
		let i = n[e], a = Array.isArray(i) ? i.flatMap((e) => g(e, r)) : [];
		return a.length ? [{
			key: e,
			title: t,
			items: a
		}] : [];
	});
	return {
		date: r,
		summary: i,
		impact: p(n.impact),
		source: h(n.source),
		sourceLabel: p(n.sourceLabel),
		validThrough: m(n.validThrough),
		rankingDate: m(n.rankingDate),
		sections: a
	};
}
function v(e, t) {
	return e ? e < t ? e + " 已到期 · 待复核" : e === t ? "今日复核" : e + " 复核" : "复核日待定";
}
// src/desk-data.ts
var y = {
	A: {},
	HK: {}
}, b = {
	priority: "先看需要复核的",
	entry: "离首笔区间最近",
	watch: "离观察区间最近",
	risk: "持仓风险优先",
	rank: "行业内综合排名"
}, x = () => i();
function S(e) {
	return !e.study || e.study.paused || !(Date.parse(e.study.studyExpiresAt) > Date.now());
}
function C(e) {
	return !e.plan || e.plan.paused || !(Date.parse(e.planExpiresAt || "") > Date.now());
}
async function w(e) {
	let t = await fetch(A + "monitor/" + e, {
		cache: "no-store",
		signal: AbortSignal.timeout(15e3)
	});
	if (!t.ok) throw Error();
	return t;
}
var T = "jybd-report-key-v1";
async function E(e, t, n) {
	let r = await L("strategies.enc", e);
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
async function D() {
	let [e, t] = await Promise.all([w("confirmed.json").then((e) => e.json()), w("closes.json").then((e) => e.json())]);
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
	return y = e.sessions, {
		rows: n,
		version: e.version
	};
}
function O(e, t) {
	let n = e.study;
	if (!n || !J(e) || S(e)) return Infinity;
	let [r, i] = t ? [n.entryLow, n.entryHigh] : [n.low, n.high];
	return r == null || i == null ? Infinity : Math.max(0, e.close / i - 1, 1 - e.close / r);
}
function k(e) {
	let t = e.study;
	return e.note ? e.note : e.plan ? C(e) ? "持仓待复核" : x() < e.plan.validOn ? "下个有效日复核" : e.plan.priority : q(e) ? !t || S(e) ? "区间待复核" : t.eligible ? e.close < t.low ? "跌破观察下沿" : O(e, !0) === 0 ? "首笔待核" : t.entryLow && e.close < t.entryLow ? "低于首笔 · 先核风险" : O(e, !1) === 0 ? "观察区间内" : O(e, !1) <= .0300001 ? "接近观察位" : "等价格" : t.entryLow === null ? "仅压力测试" : "仅研究" : "收盘待核";
}
var A = new URL(/\/us\/holdings\//.test(location.pathname) ? "../../" : /\/(h|us|monitor|pair)\//.test(location.pathname) ? "../" : "./", location.href).href, j = new URLSearchParams(location.search), M = A + "monitor/", N = (e) => M + "?q=" + encodeURIComponent(e);
function P() {
	try {
		return sessionStorage.getItem("jybd-report-key-v1") || localStorage.getItem("jybd-report-key-v1") || "";
	} catch {
		return "";
	}
}
async function F(e, t) {
	let n = (e) => Uint8Array.from(atob(e), (e) => e.charCodeAt(0)), r = n(e.trim()), i = await crypto.subtle.importKey("raw", n(t.replace(/-/g, "+").replace(/_/g, "/")), "AES-GCM", !1, ["decrypt"]);
	return JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({
		name: "AES-GCM",
		iv: r.slice(0, 12)
	}, i, r.slice(12))));
}
var I = /* @__PURE__ */ new Map();
async function L(e, t) {
	let n = (await (await w(e)).text()).trim(), r = I.get(e);
	if (r?.raw === n && r.key === t) return r.value;
	let i = await F(n, t);
	return P() === t && I.set(e, {
		raw: n,
		key: t,
		value: i
	}), i;
}
async function R(e) {
	let t = await L("hub.enc", e);
	if (!t.version || !t.stocks?.length || !t.ranks || !l(Object.values(t.ranks).flat(), t.stocks.map((e) => e.symbol)) || t.stocks.some((e) => t.ranks[e.industry]?.[e.rank - 1] !== e.symbol)) throw Error("研究版本");
	return t;
}
var z = {
	rows: [],
	version: "",
	message: "正在核对收盘与区间版本",
	busy: !0
}, B = /* @__PURE__ */ new Set(), V = (e) => {
	z = e, B.forEach((e) => e());
}, H, U = !1, W = () => H || (V({
	...z,
	busy: !0
}), H = (async () => {
	try {
		let { rows: e, version: t } = await D(), n = P(), r, i = "公开研究 · 解锁后查看持仓", a = e, o, s = !1;
		if (n) {
			let [c, l] = await Promise.allSettled([E(n, t, e), U ? R(n) : Promise.resolve(void 0)]);
			l.status === "fulfilled" && l.value?.version === t && e.every((e) => l.value.stocks.some((t) => t.symbol === e.symbol && t.rank === e.study.rank && t.industry === e.industry)) && (o = l.value), c.status === "fulfilled" ? (a = c.value.rows, r = c.value.recent, i = "持仓已解锁" + (U && !o ? " · 研究版本待核" : "")) : (i = /^[A-Za-z0-9_-]{43}$/.test(n) ? "持仓读取失败或版本不符 · 仅展示公开研究" : "访问密钥无效，请锁定后重新解锁", s = !0);
		}
		P() === n && V({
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
		V({
			rows: [],
			version: "",
			message: "行情加载失败或版本不一致。请重试。",
			busy: !1,
			error: !0
		});
	}
})().finally(() => {
	H = void 0;
}), H), G;
function ee(e) {
	if (B.add(e), B.size === 1) {
		let e = () => {
			document.hidden || W();
		}, t, n = () => {
			clearTimeout(t), t = window.setTimeout(e, 180);
		}, r = window.setInterval(e, 3e5), i = window.setInterval(() => V({ ...z }), 15e3);
		window.addEventListener("focus", n), document.addEventListener("visibilitychange", n), G = () => {
			clearTimeout(t), clearInterval(r), clearInterval(i), window.removeEventListener("focus", n), document.removeEventListener("visibilitychange", n);
		}, (!z.checked || Date.now() - z.checked > 6e4) && W();
	}
	return () => {
		B.delete(e), B.size || G();
	};
}
var te = () => () => {}, ne = () => z;
function re(e = !1, t = !0) {
	return e && (U = !0), {
		...d.useSyncExternalStore(t ? ee : te, ne),
		refresh: W
	};
}
var K = (e) => s(e, y);
function q(e) {
	return (!e.note || e.note === "休市") && e.tradeDate === K(a(e.symbol)).expected;
}
var J = (e) => q(e) && !e.note;
function ie(e) {
	if (S(e) || !e.study) return "区间待复核";
	if (!J(e)) return e.note || "收盘待核";
	let t = e.study;
	return !t.entryLow || !t.entryHigh ? "仅压力测试" : t.eligible ? e.close < t.entryLow ? "低于下沿 · 核风险" : e.close <= t.entryHigh ? "首笔区间内 · 待核" : "还需回落 " + c(e.close, t.entryHigh) : "仅研究";
}
function ae(e) {
	if (!e.plan || C(e)) return "原计划到期或暂停";
	if (e.note) return e.note;
	if (!J(e)) return "收盘待核";
	if (x() < e.plan.validOn) return e.plan.validOn.slice(5) + " 待复核";
	let t = K(a(e.symbol));
	return t.live ? q(e) ? "盘中待核" : "收盘待核" : t.label + " · 待核";
}
var oe = (e, t = !1) => O(e, t) === 0, Y = (e) => !!e.study?.eligible && J(e) && !S(e), se = (e) => Y(e) && !e.plan, X = (e) => !!e.plan && x() === e.plan.validOn && !C(e) && J(e), ce = (e) => X(e) && K(a(e.symbol)).live;
function le(e = "") {
	let t = e.match(/(\d+\.?\d*)\s*[–—~-]\s*(\d+\.?\d*)/);
	return t ? [+t[1], +t[2]] : null;
}
var ue = (e) => C(e) ? "已到期或暂停" : ce(e) ? "盘中看提醒" : q(e) ? "计划日 " + e.plan.validOn.slice(5) : "收盘待核", de = (e) => M + "?view=research&q=" + encodeURIComponent(e), fe = (e, t = "") => M + "?sector=" + encodeURIComponent(e) + (t ? "&perm=" + encodeURIComponent(t) : "");
function pe() {
	try {
		return !!localStorage.getItem("desk.remember");
	} catch {
		return !1;
	}
}
var me = (e) => e ? e.length === 10 ? e : isNaN(Date.parse(e)) ? "待核" : new Intl.DateTimeFormat("zh-CN", {
	timeZone: "Asia/Shanghai",
	month: "2-digit",
	day: "2-digit",
	hour: "2-digit",
	minute: "2-digit",
	hour12: !1
}).format(new Date(e)) : "尚无记录";
function he(e, t, n) {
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
function ge(e) {
	let [t, n] = d.useState();
	return d.useEffect(() => {
		if (e) return;
		let t = !0;
		return w("outlook.json").then((e) => e.json()).then((e) => {
			t && n(_(e, x()));
		}).catch(() => {
			t && n(null);
		}), () => {
			t = !1;
		};
	}, [e]), t;
}
// node_modules/react/cjs/react-jsx-runtime.production.js
var _e = /* @__PURE__ */ t(((e) => {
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
})), ve = /* @__PURE__ */ t(((e, t) => {
	t.exports = _e();
})), ye = (e) => e?.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
// node_modules/lucide-react/dist/esm/shared/src/utils/toLucideIconData.mjs
function be(e, t, n = []) {
	if (t == null) throw Error("[lucide]: iconNode is required when icon name is used");
	return {
		name: ye(e),
		size: 24,
		node: t,
		...n.length > 0 ? { aliases: n } : {}
	};
}
// node_modules/lucide-react/dist/esm/shared/src/utils/toCamelCase.mjs
var xe = (e) => {
	let t = "", n = !1;
	for (let r of e) r === "-" || r === "_" || r <= " " ? n = t.length > 0 : (t.length === 0 ? t += r.toLowerCase() : t += n ? r.toUpperCase() : r, n = !1);
	return t;
}, Se = (e) => {
	let t = xe(e);
	return t.charAt(0).toUpperCase() + t.slice(1);
}, Z = (...e) => e.filter((e, t, n) => !!e && e.trim() !== "" && n.indexOf(e) === t).join(" ").trim(), Q = {
	xmlns: "http://www.w3.org/2000/svg",
	width: 24,
	height: 24,
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	"stroke-width": 2,
	"stroke-linecap": "round",
	"stroke-linejoin": "round"
};
// node_modules/lucide-react/dist/esm/shared/src/build/buildLucideIconNode.mjs
function $(e) {
	return e != null;
}
function Ce(e, t = {}) {
	let n = t.attributeNames ?? {}, r = (e) => n[e] ?? e, i = e.size ?? e.width ?? Q.width, a = e.size ?? e.height ?? Q.height, o = e.aliases?.filter((e) => typeof e == "string" && e.trim() !== "").map((e) => `lucide-${e}`) ?? [], s = [...e.name ? [`lucide-${e.name}`] : [], ...o], c = t.className?.split(" ").filter(Boolean) ?? [], l = t.includeDefaultClasses === !1 ? Z(...c) : Z("lucide", ...s, ...c), u = t.absoluteStrokeWidth ? Number(t.strokeWidth ?? Q["stroke-width"]) * Number(e.size ?? e.width ?? Q.width) / Number(t.size ?? t.width ?? Q.width) : t.strokeWidth ?? Q["stroke-width"];
	return [
		"svg",
		{
			...Object.entries(Q).reduce((e, [t, n]) => (e[r(t)] = n, e), {}),
			..."color" in t && t.color && { [r("stroke")]: t.color },
			..."size" in t && $(t.size) && {
				[r("width")]: t.size,
				[r("height")]: t.size
			},
			..."width" in t && $(t.width) && { [r("width")]: t.width },
			..."height" in t && $(t.height) && { [r("height")]: t.height },
			[r("stroke-width")]: u,
			...l && { [r("class")]: l },
			[r("viewBox")]: `0 0 ${i} ${a}`,
			...t.hasA11yProp === !1 ? { [r("aria-hidden")]: "true" } : {},
			..."attributes" in t && t.attributes
		},
		e.node.map((e) => {
			let [n, i, a] = e, o = t.nonScalingStroke ? {
				[r("vector-effect")]: "non-scaling-stroke",
				...i
			} : i;
			return a ? [
				n,
				o,
				a
			] : [n, o];
		})
	];
}
// node_modules/lucide-react/dist/esm/shared/src/build/buildLucideIconForReact.mjs
function we(e, t = {}) {
	return Ce(e, {
		...t,
		attributeNames: {
			...t.attributeNames,
			class: "className",
			"stroke-width": "strokeWidth",
			"stroke-linecap": "strokeLinecap",
			"stroke-linejoin": "strokeLinejoin",
			"vector-effect": "vectorEffect"
		}
	});
}
// node_modules/lucide-react/dist/esm/shared/src/utils/hasA11yProp.mjs
var Te = (e) => {
	for (let t in e) if (t.startsWith("aria-") || t === "role" || t === "title") return !0;
	return !1;
}, Ee = (0, d.createContext)({}), De = () => (0, d.useContext)(Ee), Oe = (0, d.forwardRef)(({ color: e, size: t, width: n, height: r, strokeWidth: i, absoluteStrokeWidth: a, nonScalingStroke: o, className: s = "", children: c, iconNode: l = [], icon: u = {
	node: l,
	aliases: [],
	size: 24
}, ...f }, p) => {
	let { size: m = 24, strokeWidth: h = 2, absoluteStrokeWidth: g = !1, nonScalingStroke: _ = !1, color: v = "currentColor", className: y = "" } = De() ?? {}, b = !!c || Te(f), [x, S, C = []] = we(u, {
		color: e ?? v,
		width: n ?? t ?? m,
		height: r ?? t ?? m,
		strokeWidth: i ?? h,
		absoluteStrokeWidth: a ?? g,
		nonScalingStroke: o ?? _,
		className: Z(y, s),
		hasA11yProp: b,
		attributes: f
	});
	return (0, d.createElement)(x, {
		ref: p,
		...S
	}, [...C.map(([e, t]) => (0, d.createElement)(e, t)), ...Array.isArray(c) ? c : [c]]);
});
// node_modules/lucide-react/dist/esm/createLucideIcon.mjs
function ke(e, t = [], n = []) {
	let r = typeof e == "string" ? be(e, t, n) : e, i = (0, d.forwardRef)(({ className: e, ...t }, n) => (0, d.createElement)(Oe, {
		ref: n,
		icon: r,
		className: e,
		...t
	}));
	return r.name && (i.displayName = Se(r.name)), i;
}
export { K as A, a as B, ie as C, w as D, fe as E, J as F, r as H, se as I, v as L, re as M, ge as N, C as O, he as P, u as R, X as S, A as T, c as V, me as _, le as a, ue as b, F as c, R as d, ce as f, k as g, T as h, j as i, P as j, S as k, Y as l, N as m, ve as n, q as o, oe as p, pe as r, x as s, ke as t, O as u, b as v, de as w, ae as x, M as y, o as z };
