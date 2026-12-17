// \0rolldown/runtime.js
var e = Object.create, t = Object.defineProperty, n = Object.getOwnPropertyDescriptor, r = Object.getOwnPropertyNames, i = Object.getPrototypeOf, a = Object.prototype.hasOwnProperty, o = (e, t) => () => (t || (e((t = { exports: {} }).exports, t, t.exports), e = null), t.exports), s = (e, i, o, s) => {
	if (i && typeof i == "object" || typeof i == "function") for (var c = r(i), l = 0, u = c.length, d; l < u; l++) d = c[l], !a.call(e, d) && d !== o && t(e, d, {
		get: ((e) => i[e]).bind(null, d),
		enumerable: !(s = n(i, d)) || s.enumerable
	});
	return e;
}, c = (n, r, o) => (o = n == null ? {} : e(i(n)), s(r || !n || !n.__esModule || !a.call(n, "default") ? t(o, "default", {
	value: n,
	enumerable: !0
}) : o, n)), l = /* @__PURE__ */ o(((e) => {
	var t = Symbol.for("react.transitional.element"), n = Symbol.for("react.portal"), r = Symbol.for("react.fragment"), i = Symbol.for("react.strict_mode"), a = Symbol.for("react.profiler"), o = Symbol.for("react.consumer"), s = Symbol.for("react.context"), c = Symbol.for("react.forward_ref"), l = Symbol.for("react.suspense"), u = Symbol.for("react.memo"), d = Symbol.for("react.lazy"), f = Symbol.for("react.activity"), ee = Symbol.for("react.view_transition"), p = Symbol.iterator;
	function te(e) {
		return typeof e != "object" || !e ? null : (e = p && e[p] || e["@@iterator"], typeof e == "function" ? e : null);
	}
	var m = {
		isMounted: function() {
			return !1;
		},
		enqueueForceUpdate: function() {},
		enqueueReplaceState: function() {},
		enqueueSetState: function() {}
	}, h = Object.assign, g = {};
	function _(e, t, n) {
		this.props = e, this.context = t, this.refs = g, this.updater = n || m;
	}
	_.prototype.isReactComponent = {}, _.prototype.setState = function(e, t) {
		if (typeof e != "object" && typeof e != "function" && e != null) throw Error("takes an object of state variables to update or a function which returns an object of state variables.");
		this.updater.enqueueSetState(this, e, t, "setState");
	}, _.prototype.forceUpdate = function(e) {
		this.updater.enqueueForceUpdate(this, e, "forceUpdate");
	};
	function ne() {}
	ne.prototype = _.prototype;
	function v(e, t, n) {
		this.props = e, this.context = t, this.refs = g, this.updater = n || m;
	}
	var y = v.prototype = new ne();
	y.constructor = v, h(y, _.prototype), y.isPureReactComponent = !0;
	var re = Array.isArray;
	function b() {}
	var x = {
		H: null,
		A: null,
		T: null,
		S: null
	}, S = Object.prototype.hasOwnProperty;
	function C(e, n, r) {
		var i = r.ref;
		return {
			$$typeof: t,
			type: e,
			key: n,
			ref: i === void 0 ? null : i,
			props: r
		};
	}
	function ie(e, t) {
		return C(e.type, t, e.props);
	}
	function w(e) {
		return typeof e == "object" && !!e && e.$$typeof === t;
	}
	function ae(e) {
		var t = {
			"=": "=0",
			":": "=2"
		};
		return "$" + e.replace(/[=:]/g, function(e) {
			return t[e];
		});
	}
	var T = /\/+/g;
	function oe(e, t) {
		return typeof e == "object" && e && e.key != null ? ae("" + e.key) : t.toString(36);
	}
	function se(e) {
		switch (e.status) {
			case "fulfilled": return e.value;
			case "rejected": throw e.reason;
			default: switch (typeof e.status == "string" ? e.then(b, b) : (e.status = "pending", e.then(function(t) {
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
	function E(e, r, i, a, o) {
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
				case d: return c = e._init, E(c(e._payload), r, i, a, o);
			}
		}
		if (c) return o = o(e), c = a === "" ? "." + oe(e, 0) : a, re(o) ? (i = "", c != null && (i = c.replace(T, "$&/") + "/"), E(o, r, i, "", function(e) {
			return e;
		})) : o != null && (w(o) && (o = ie(o, i + (o.key == null || e && e.key === o.key ? "" : ("" + o.key).replace(T, "$&/") + "/") + c)), r.push(o)), 1;
		c = 0;
		var l = a === "" ? "." : a + ":";
		if (re(e)) for (var u = 0; u < e.length; u++) a = e[u], s = l + oe(a, u), c += E(a, r, i, s, o);
		else if (u = te(e), typeof u == "function") for (e = u.call(e), u = 0; !(a = e.next()).done;) a = a.value, s = l + oe(a, u++), c += E(a, r, i, s, o);
		else if (s === "object") {
			if (typeof e.then == "function") return E(se(e), r, i, a, o);
			throw r = String(e), Error("Objects are not valid as a React child (found: " + (r === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : r) + "). If you meant to render a collection of children, use an array instead.");
		}
		return c;
	}
	function D(e, t, n) {
		if (e == null) return e;
		var r = [], i = 0;
		return E(e, r, "", "", function(e) {
			return t.call(n, e, i++);
		}), r;
	}
	function ce(e) {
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
	var O = typeof reportError == "function" ? reportError : function(e) {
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
	function k(e) {
		var t = x.T, n = {};
		n.types = t === null ? null : t.types, x.T = n;
		try {
			var r = e(), i = x.S;
			i !== null && i(n, r), typeof r == "object" && r && typeof r.then == "function" && r.then(b, O);
		} catch (e) {
			O(e);
		} finally {
			t !== null && n.types !== null && (t.types = n.types), x.T = t;
		}
	}
	function le(e) {
		var t = x.T;
		if (t !== null) {
			var n = t.types;
			n === null ? t.types = [e] : n.indexOf(e) === -1 && n.push(e);
		} else k(le.bind(null, e));
	}
	var ue = {
		map: D,
		forEach: function(e, t, n) {
			D(e, function() {
				t.apply(this, arguments);
			}, n);
		},
		count: function(e) {
			var t = 0;
			return D(e, function() {
				t++;
			}), t;
		},
		toArray: function(e) {
			return D(e, function(e) {
				return e;
			}) || [];
		},
		only: function(e) {
			if (!w(e)) throw Error("React.Children.only expected to receive a single React element child.");
			return e;
		}
	};
	e.Activity = f, e.Children = ue, e.Component = _, e.Fragment = r, e.Profiler = a, e.PureComponent = v, e.StrictMode = i, e.Suspense = l, e.ViewTransition = ee, e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = x, e.__COMPILER_RUNTIME = {
		__proto__: null,
		c: function(e) {
			return x.H.useMemoCache(e);
		}
	}, e.addTransitionType = le, e.cache = function(e) {
		return function() {
			return e.apply(null, arguments);
		};
	}, e.cacheSignal = function() {
		return null;
	}, e.cloneElement = function(e, t, n) {
		if (e == null) throw Error("The argument must be a React element, but you passed " + e + ".");
		var r = h({}, e.props), i = e.key;
		if (t != null) for (a in t.key !== void 0 && (i = "" + t.key), t) !S.call(t, a) || a === "key" || a === "__self" || a === "__source" || a === "ref" && t.ref === void 0 || (r[a] = t[a]);
		var a = arguments.length - 2;
		if (a === 1) r.children = n;
		else if (1 < a) {
			for (var o = Array(a), s = 0; s < a; s++) o[s] = arguments[s + 2];
			r.children = o;
		}
		return C(e.type, i, r);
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
		if (t != null) for (r in t.key !== void 0 && (a = "" + t.key), t) S.call(t, r) && r !== "key" && r !== "__self" && r !== "__source" && (i[r] = t[r]);
		var o = arguments.length - 2;
		if (o === 1) i.children = n;
		else if (1 < o) {
			for (var s = Array(o), c = 0; c < o; c++) s[c] = arguments[c + 2];
			i.children = s;
		}
		if (e && e.defaultProps) for (r in o = e.defaultProps, o) i[r] === void 0 && (i[r] = o[r]);
		return C(e, a, i);
	}, e.createRef = function() {
		return { current: null };
	}, e.forwardRef = function(e) {
		return {
			$$typeof: c,
			render: e
		};
	}, e.isValidElement = w, e.lazy = function(e) {
		return {
			$$typeof: d,
			_payload: {
				_status: -1,
				_result: e
			},
			_init: ce
		};
	}, e.memo = function(e, t) {
		return {
			$$typeof: u,
			type: e,
			compare: t === void 0 ? null : t
		};
	}, e.startTransition = k, e.unstable_useCacheRefresh = function() {
		return x.H.useCacheRefresh();
	}, e.use = function(e) {
		return x.H.use(e);
	}, e.useActionState = function(e, t, n) {
		return x.H.useActionState(e, t, n);
	}, e.useCallback = function(e, t) {
		return x.H.useCallback(e, t);
	}, e.useContext = function(e) {
		return x.H.useContext(e);
	}, e.useDebugValue = function() {}, e.useDeferredValue = function(e, t) {
		return x.H.useDeferredValue(e, t);
	}, e.useEffect = function(e, t) {
		return x.H.useEffect(e, t);
	}, e.useEffectEvent = function(e) {
		return x.H.useEffectEvent(e);
	}, e.useId = function() {
		return x.H.useId();
	}, e.useImperativeHandle = function(e, t, n) {
		return x.H.useImperativeHandle(e, t, n);
	}, e.useInsertionEffect = function(e, t) {
		return x.H.useInsertionEffect(e, t);
	}, e.useLayoutEffect = function(e, t) {
		return x.H.useLayoutEffect(e, t);
	}, e.useMemo = function(e, t) {
		return x.H.useMemo(e, t);
	}, e.useOptimistic = function(e, t) {
		return x.H.useOptimistic(e, t);
	}, e.useReducer = function(e, t, n) {
		return x.H.useReducer(e, t, n);
	}, e.useRef = function(e) {
		return x.H.useRef(e);
	}, e.useState = function(e) {
		return x.H.useState(e);
	}, e.useSyncExternalStore = function(e, t, n) {
		return x.H.useSyncExternalStore(e, t, n);
	}, e.useTransition = function() {
		return x.H.useTransition();
	}, e.version = "19.3.1";
})), u = /* @__PURE__ */ o(((e, t) => {
	t.exports = l();
})), d = /* @__PURE__ */ c(u(), 1), f = (e) => e?.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
// node_modules/lucide-react/dist/esm/shared/src/utils/toLucideIconData.mjs
function ee(e, t, n = []) {
	if (t == null) throw Error("[lucide]: iconNode is required when icon name is used");
	return {
		name: f(e),
		size: 24,
		node: t,
		...n.length > 0 ? { aliases: n } : {}
	};
}
// node_modules/lucide-react/dist/esm/shared/src/utils/toCamelCase.mjs
var p = (e) => {
	let t = "", n = !1;
	for (let r of e) r === "-" || r === "_" || r <= " " ? n = t.length > 0 : (t.length === 0 ? t += r.toLowerCase() : t += n ? r.toUpperCase() : r, n = !1);
	return t;
}, te = (e) => {
	let t = p(e);
	return t.charAt(0).toUpperCase() + t.slice(1);
}, m = (...e) => e.filter((e, t, n) => !!e && e.trim() !== "" && n.indexOf(e) === t).join(" ").trim(), h = {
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
function g(e) {
	return e != null;
}
function _(e, t = {}) {
	let n = t.attributeNames ?? {}, r = (e) => n[e] ?? e, i = e.size ?? e.width ?? h.width, a = e.size ?? e.height ?? h.height, o = e.aliases?.filter((e) => typeof e == "string" && e.trim() !== "").map((e) => `lucide-${e}`) ?? [], s = [...e.name ? [`lucide-${e.name}`] : [], ...o], c = t.className?.split(" ").filter(Boolean) ?? [], l = t.includeDefaultClasses === !1 ? m(...c) : m("lucide", ...s, ...c), u = t.absoluteStrokeWidth ? Number(t.strokeWidth ?? h["stroke-width"]) * Number(e.size ?? e.width ?? h.width) / Number(t.size ?? t.width ?? h.width) : t.strokeWidth ?? h["stroke-width"];
	return [
		"svg",
		{
			...Object.entries(h).reduce((e, [t, n]) => (e[r(t)] = n, e), {}),
			..."color" in t && t.color && { [r("stroke")]: t.color },
			..."size" in t && g(t.size) && {
				[r("width")]: t.size,
				[r("height")]: t.size
			},
			..."width" in t && g(t.width) && { [r("width")]: t.width },
			..."height" in t && g(t.height) && { [r("height")]: t.height },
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
function ne(e, t = {}) {
	return _(e, {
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
var v = (e) => {
	for (let t in e) if (t.startsWith("aria-") || t === "role" || t === "title") return !0;
	return !1;
}, y = (0, d.createContext)({}), re = () => (0, d.useContext)(y), b = (0, d.forwardRef)(({ color: e, size: t, width: n, height: r, strokeWidth: i, absoluteStrokeWidth: a, nonScalingStroke: o, className: s = "", children: c, iconNode: l = [], icon: u = {
	node: l,
	aliases: [],
	size: 24
}, ...f }, ee) => {
	let { size: p = 24, strokeWidth: te = 2, absoluteStrokeWidth: h = !1, nonScalingStroke: g = !1, color: _ = "currentColor", className: y = "" } = re() ?? {}, b = !!c || v(f), [x, S, C = []] = ne(u, {
		color: e ?? _,
		width: n ?? t ?? p,
		height: r ?? t ?? p,
		strokeWidth: i ?? te,
		absoluteStrokeWidth: a ?? h,
		nonScalingStroke: o ?? g,
		className: m(y, s),
		hasA11yProp: b,
		attributes: f
	});
	return (0, d.createElement)(x, {
		ref: ee,
		...S
	}, [...C.map(([e, t]) => (0, d.createElement)(e, t)), ...Array.isArray(c) ? c : [c]]);
});
// node_modules/lucide-react/dist/esm/createLucideIcon.mjs
function x(e, t = [], n = []) {
	let r = typeof e == "string" ? ee(e, t, n) : e, i = (0, d.forwardRef)(({ className: e, ...t }, n) => (0, d.createElement)(b, {
		ref: n,
		icon: r,
		className: e,
		...t
	}));
	return r.name && (i.displayName = te(r.name)), i;
}
// node_modules/lucide-react/dist/esm/icons/arrow-up-right.mjs
var S = {
	name: "arrow-up-right",
	size: 24,
	node: [["path", {
		d: "M7 7h10v10",
		key: "1tivn9"
	}], ["path", {
		d: "M7 17 17 7",
		key: "1vkiza"
	}]]
};
S.node;
var C = x(S), ie = {
	name: "chevron-down",
	size: 24,
	node: [["path", {
		d: "m6 9 6 6 6-6",
		key: "qrunsl"
	}]]
};
ie.node;
var w = x(ie);
// src/rank-update.ts
function ae(e, t, n) {
	if (e.version !== n) return !1;
	let r = new Map(e.stocks.map((e) => [e.symbol, e]));
	return t.every(({ symbol: t, industry: n, study: i }) => {
		if (!i) return !0;
		let a = r.get(t);
		return !!a && a.industry === n && Number.isInteger(i.rank) && (e.rankUpdate ? a.trackingRank : a.rank) === i.rank;
	});
}
function T(e) {
	return !!e && /^\d{4}-\d{2}-\d{2}$/.test(e) && Number.isFinite(Date.parse(e)) && new Date(e).toISOString().slice(0, 10) === e;
}
function oe(e, t) {
	let n = e.previousRank;
	if (!t || !T(t.previousDate) || !T(t.rankDate) || t.previousDate > t.rankDate || t.previousDate === t.rankDate && !(Number.isInteger(t.revision) && (t.revision ?? 0) >= 2) || !Number.isInteger(n) || n == null || n < 1 || n > 10 || !Number.isInteger(e.rank) || e.rank < 1 || e.rank > 10) return null;
	let r = n - e.rank;
	return {
		previous: n,
		delta: r,
		label: r ? (r > 0 ? "升 " : "降 ") + Math.abs(r) + " 名" : "持平"
	};
}
function se(e, t, n = Date.now()) {
	if (!T(e)) return {
		label: "时间待核",
		due: !1
	};
	let r = e + "T" + t + ":00+08:00", i = n >= Date.parse(r), a = new Date(n + 288e5).getUTCFullYear();
	return {
		stamp: r,
		due: i,
		label: (Number(e.slice(0, 4)) === a ? e.slice(5) : e).replaceAll("-", "/") + " " + t
	};
}
function E(e) {
	return e != null && String(e).trim() && Number.isFinite(Number(e)) ? Number(e).toFixed(2) : "—";
}
function D(e, t) {
	let n = e?.match(/[0-9]{5,6}\.(?:SH|SZ|HK)/)?.[0];
	return n && t.has(n) ? "" : e || "";
}
function ce(e, t) {
	let n = new Set(e.filter((e) => e.study && !e.study.eligible && e.study.entryHigh == null).map((e) => e.symbol)), r = new Map(t?.stocks.map((e) => [e.symbol, e]));
	return e.map((e) => {
		if (!e.study) return e;
		let i = r.get(e.symbol), a = e.study.alternative || "";
		if (i && t?.rankUpdate && (a = D(i.alt, n), !a && i.permission !== "主板")) {
			let e = t.stocks.filter((e) => e.industry === i.industry && e.permission === "主板" && e.rank > i.rank && !n.has(e.symbol)).sort((e, t) => e.rank - t.rank)[0];
			e && (a = e.name + "（" + e.symbol + "）");
		}
		return a = D(a, n), {
			...e,
			study: {
				...e.study,
				alternative: a,
				researchRank: i?.rank
			}
		};
	});
}
// src/session.ts
var O = (e = /* @__PURE__ */ new Date()) => new Date(e.getTime() + 288e5).toISOString().slice(0, 10), k = (e) => e.endsWith(".HK") ? "HK" : "A";
function le(e) {
	return e.endsWith(".HK") ? "港股" : /^(5|15|16|18)/.test(e) ? "场内 ETF" : /^30/.test(e) ? "创业板" : /^68/.test(e) ? "科创板" : /^(60|00)/.test(e) ? "主板" : "其他";
}
var ue = (e) => (e.getUTCHours() + 8) % 24 * 60 + e.getUTCMinutes(), de = (e) => Number.isInteger(e) && e >= 0 && e < 1440;
function fe(e, t, n) {
	for (let r = 1; r <= 15; r++) {
		let i = O(/* @__PURE__ */ new Date(n.getTime() - 864e5 * r)), a = t[e]?.[i];
		if (!de(a)) break;
		if (a > 0) return i;
	}
	return "";
}
function pe(e, t, n = /* @__PURE__ */ new Date()) {
	let r = O(n), i = ue(n), a = t[e]?.[r];
	if (!de(a)) return {
		label: "日历待核",
		live: !1,
		expected: ""
	};
	let o = a ? i < 570 ? "盘前" : i >= a ? "已收盘" : i >= (e === "A" ? 690 : 720) && i < 780 ? "午休" : "盘中" : "休市", s = a && i >= a ? r : fe(e, t, n);
	return {
		label: o,
		live: o === "盘中",
		expected: s
	};
}
function me(e, t, n, r = /* @__PURE__ */ new Date()) {
	let i = pe(e, t, r), a = i.label === "已收盘" && !!n && n < i.expected && n === fe(e, t, r);
	return {
		...i,
		displayDay: a ? n : i.expected,
		pending: a,
		due: a && ue(r) >= 990
	};
}
function he(e, t) {
	let n = (e - t) * 100 / e;
	return n > 0 && n < .05 ? "不足 0.1%" : (Math.round((n + 1e-10) * 10) / 10).toFixed(1) + "%";
}
function A(e, t) {
	if (!Array.isArray(e) || !Array.isArray(t) || e.length !== t.length) return !1;
	let n = new Set(t);
	return n.size === t.length && new Set(e).size === n.size && e.every((e) => n.has(e));
}
function ge(e, t) {
	return t.filter((t) => t.industry === e.industry && t.permission === "主板" && t.rank > e.rank).sort((e, t) => e.rank - t.rank);
}
// src/outlook.ts
var _e = [
	["authors", "作者对比"],
	["scenarios", "行情推演"],
	["industries", "行业机会"],
	["changes", "本周变化"],
	["checks", "观点验证"]
];
function j(e) {
	return typeof e == "string" ? e.trim() : "";
}
function M(e) {
	let t = j(e);
	return /^\d{4}-\d\d-\d\d$/.test(t) && Number.isFinite(Date.parse(t)) && new Date(t).toISOString().slice(0, 10) === t ? t : "";
}
function ve(e) {
	try {
		let t = new URL(j(e));
		if (t.protocol === "https:" && !t.username && !t.password) return t.href;
	} catch {}
	return "";
}
function ye(e, t) {
	if (!e || typeof e != "object") return [];
	let n = e, r = j(n.title), i = j(n.detail);
	return !r || !i || n.date !== void 0 && (!M(n.date) || M(n.date) > t) || n.validThrough !== void 0 && !M(n.validThrough) ? [] : [{
		title: r,
		detail: i,
		label: j(n.label),
		date: M(n.date),
		validThrough: M(n.validThrough),
		source: ve(n.source)
	}];
}
function be(e, t) {
	if (!e || typeof e != "object") return null;
	let n = e, r = M(n.date), i = j(n.summary);
	if (!r || r > t || !i || n.validThrough !== void 0 && !M(n.validThrough)) return null;
	let a = _e.flatMap(([e, t]) => {
		let i = n[e], a = Array.isArray(i) ? i.flatMap((e) => ye(e, r)) : [];
		return a.length ? [{
			key: e,
			title: t,
			items: a
		}] : [];
	});
	return {
		date: r,
		summary: i,
		impact: j(n.impact),
		source: ve(n.source),
		sourceLabel: j(n.sourceLabel),
		validThrough: M(n.validThrough),
		rankingDate: M(n.rankingDate),
		sections: a
	};
}
function xe(e, t) {
	return e ? e < t ? e + " 已到期 · 待复核" : e === t ? "今日复核" : e + " 复核" : "复核日待定";
}
// src/access-crypto.ts
var Se = "investment-observation/private-space/v1", N = (e) => Uint8Array.from(atob(e), (e) => e.charCodeAt(0)), Ce = (e) => btoa(String.fromCharCode(...new Uint8Array(e))), we = (e) => new TextEncoder().encode(e);
async function Te(e, t) {
	if (t.v !== 1 || t.iterations !== 12e5 || N(t.salt).length !== 24 || N(t.iv).length !== 12 || N(t.wrapped).length !== 48) throw Error("format");
	let n = await crypto.subtle.importKey("raw", we(e.normalize("NFC")), "PBKDF2", !1, ["deriveKey"]), r = await crypto.subtle.deriveKey({
		name: "PBKDF2",
		iterations: t.iterations,
		hash: "SHA-256",
		salt: N(t.salt)
	}, n, {
		name: "AES-GCM",
		length: 256
	}, !1, ["decrypt"]);
	try {
		return await De(t, r, Se);
	} catch {
		throw Error("password");
	}
}
async function Ee(e, t, n) {
	let r = crypto.getRandomValues(/* @__PURE__ */ new Uint8Array(12)), i = await crypto.subtle.encrypt({
		name: "AES-GCM",
		iv: r,
		additionalData: we(n)
	}, t, e);
	return {
		iv: Ce(r.buffer),
		wrapped: Ce(i)
	};
}
async function De(e, t, n) {
	return crypto.subtle.decrypt({
		name: "AES-GCM",
		iv: N(e.iv),
		additionalData: we(n)
	}, t, N(e.wrapped));
}
var Oe = (e) => {
	if (e.byteLength !== 32) throw Error("length");
	return Ce(e).replaceAll("+", "-").replaceAll("/", "_").replace(/=+$/, "");
}, P = "observation.space.v1", F = "desk.lock", I = "observation.public-mode", ke = "jybd-device-access", Ae = typeof BroadcastChannel == "function" ? new BroadcastChannel("observation.access-change") : null, L = "", je = !1, R = "", z = !1, B = () => je ? "" : L, Me = () => je && !!L;
function Ne() {
	try {
		return !!localStorage.getItem(P);
	} catch {
		return !1;
	}
}
var Pe = () => [
	localStorage.getItem(F),
	localStorage.getItem(I),
	localStorage.getItem(P),
	sessionStorage.getItem(P)
].join("|"), Fe = () => location.origin + "/observation/device/" + (localStorage.getItem(F) || "initial");
async function Ie(e) {
	let t = e ? await crypto.subtle.generateKey({
		name: "AES-GCM",
		length: 256
	}, !1, ["encrypt", "decrypt"]) : void 0;
	return new Promise((n, r) => {
		let i = indexedDB.open(ke, 1);
		i.onupgradeneeded = () => i.result.createObjectStore("keys"), i.onerror = i.onblocked = () => r(Error("storage")), i.onsuccess = () => {
			let a = i.result, o = a.transaction("keys", e ? "readwrite" : "readonly"), s = o.objectStore("keys"), c = s.get("current"), l;
			c.onsuccess = () => {
				l = c.result, !l && t && (l = t, s.add(t, "current"));
			}, o.onabort = o.onerror = () => {
				a.close(), r(Error("storage"));
			}, o.oncomplete = () => {
				a.close(), l ? n(l) : r(Error("storage"));
			};
		};
	});
}
function Le() {
	sessionStorage.removeItem(P);
	for (let e of Object.keys(sessionStorage)) e.startsWith("desk.") && sessionStorage.removeItem(e);
}
function Re() {
	return /\/(?:h|us\/holdings)(?:\/|$)|\/mobile-holdings\.html$/.test(location.pathname) || new URLSearchParams(location.search).get("view") === "review";
}
function V(e, t) {
	if (z) return;
	z = !0, L = "", document.body.replaceChildren();
	let n = new URL(location.href);
	if (t && Re()) location.replace(e);
	else {
		if (t) {
			let e = n.searchParams.get("view");
			n.search = "", (e === "research" || e === "today") && n.searchParams.set("view", e), n.hash !== "#industry" && (n.hash = ""), history.replaceState(null, "", n.href);
		}
		location.reload();
	}
}
function ze() {
	L = "", z = !0;
	let e = document.createElement("p");
	e.setAttribute("role", "alert"), e.textContent = "浏览器存储受限，无法确认授权已清除。请关闭本站所有标签页，并在浏览器设置中清除本站的访问授权。", document.body.replaceChildren(e);
}
function Be(e, t) {
	if (L) try {
		t ? localStorage.setItem(I, "1") : localStorage.removeItem(I), V(e, t);
	} catch {
		Ve(e);
	}
}
function Ve(e) {
	L = "", document.body.replaceChildren();
	let t = !1;
	for (let e of [
		() => localStorage.removeItem(P),
		Le,
		() => localStorage.setItem(F, crypto.randomUUID()),
		() => localStorage.removeItem(I),
		() => indexedDB.deleteDatabase(ke),
		() => Ae?.postMessage("locked")
	]) try {
		e();
	} catch {
		t = !0;
	}
	t ? ze() : V(e, !0);
}
async function He(e, t) {
	let n = location.hash, r = /^#(portfolio|events|stock-ranking|valuation-detail|trade-detail|funds|stock-detail|deals|system|map-[a-z-]+)$/.test(n);
	n && n !== "#industry" && !r && history.replaceState(null, "", location.pathname + location.search), Ae?.addEventListener("message", (t) => {
		if (!(t.data !== "locked" || z)) try {
			Le(), V(e, !0);
		} catch {
			ze();
		}
	});
	try {
		let t = "jybd-report-key-v1";
		if ((localStorage.getItem(t) || sessionStorage.getItem(t)) && (localStorage.removeItem(t), sessionStorage.removeItem(t), localStorage.getItem(P) || localStorage.setItem(F, crypto.randomUUID())), localStorage.removeItem("desk.remember"), !localStorage.getItem("observation.pair-retired")) try {
			indexedDB.deleteDatabase("jybd-device-v1"), localStorage.setItem("observation.pair-retired", "1");
		} catch {}
		localStorage.removeItem("observation.ui.privacy"), document.documentElement.classList.remove("privacy"), sessionStorage.getItem("desk.epoch") !== (localStorage.getItem(F) || "") && (Le(), sessionStorage.setItem("desk.epoch", localStorage.getItem(F) || "")), R = Pe();
		let n = () => {
			try {
				R !== Pe() && V(e, !0);
			} catch {
				L && ze();
			}
		};
		window.addEventListener("storage", n), window.addEventListener("pageshow", n), window.addEventListener("focus", n), document.addEventListener("visibilitychange", n);
		let r = localStorage.getItem(P) || sessionStorage.getItem(P);
		if (r) {
			let e = await Ie(!1), t = await De(JSON.parse(r), e, Fe());
			if (n(), z) return !1;
			L = Oe(t), je = localStorage.getItem(I) === "1";
		}
	} catch {
		L = "";
	}
	if (!B() && Re()) return document.body.replaceChildren(), location.replace(e), !1;
	if (!B()) {
		let e = new URL(location.href), n = [
			"stock",
			"event",
			"list",
			"back"
		];
		t.get("scope") === "held" && n.push("scope"), t.get("sort") === "risk" && n.push("sort");
		for (let r of n) e.searchParams.delete(r), t.delete(r);
		r && (e.hash = ""), e.href !== location.href && history.replaceState(null, "", e.href);
	}
	return B() && window.dispatchEvent(new Event("private-space-ready")), !z;
}
async function Ue(e, t, n, r) {
	let i = await fetch(e + "private-access.json", {
		cache: "no-store",
		signal: AbortSignal.any([r, AbortSignal.timeout(15e3)])
	});
	if (!i.ok) throw Error("network");
	let a = await Te(t, await i.json());
	try {
		let t = await Ee(a, await Ie(!0), Fe());
		if (r.aborted || z) return;
		if (!R || R !== Pe()) throw Error("storage");
		(n ? localStorage : sessionStorage).setItem(P, JSON.stringify(t)), n ? sessionStorage.removeItem(P) : localStorage.removeItem(P), localStorage.removeItem(I), V(e, !1);
	} catch {
		throw Error("storage");
	}
}
// src/desk-data.ts
var We = {
	A: {},
	HK: {}
}, H = {
	A: "",
	HK: ""
}, Ge = {
	priority: "先看需要复核的",
	entry: "离首笔区间最近",
	watch: "离观察区间最近",
	risk: "持仓风险优先",
	rank: "行业内综合排名"
}, U = () => O();
function W(e) {
	return !e.study || e.study.paused || !(Date.parse(e.study.studyExpiresAt) > Date.now());
}
function G(e) {
	return !e.plan || e.plan.paused || !(Date.parse(e.planExpiresAt || "") > Date.now());
}
async function K(e) {
	let t = await fetch(Ye + "monitor/" + e, {
		cache: "no-store",
		signal: AbortSignal.timeout(15e3)
	});
	if (!t.ok) throw Error();
	return t;
}
async function Ke(e, t, n) {
	let r = await et("strategies.enc", e);
	if (!r.guard || r.version !== t || !A(r.symbols, r.positions.map((e) => e.symbol)) || !A(r.overlap, n.filter((e) => r.symbols.includes(e.symbol)).map((e) => e.symbol))) throw Error();
	let i = new Map(n.map((e) => [e.symbol, e]));
	for (let e of r.positions) {
		let t = i.get(e.symbol);
		if (!e.planExpiresAt || !e.plan || !e.plan.validOn || !e.plan.t || !e.plan.cover || !e.plan.reduce || !Number.isFinite(e.close) || !(e.close > 0) || !e.tradeDate || t && (t.close !== e.close || t.tradeDate !== e.tradeDate || t.name !== e.name || t.currency !== e.currency)) throw Error();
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
async function qe() {
	let [e, t] = await Promise.all([K("confirmed.json").then((e) => e.json()), K("closes.json").then((e) => e.json())]);
	if (e.schema !== 6 || !e.version || !e.stocks.length || !e.sessions.A || !e.sessions.HK || !A(e.symbols, e.stocks.map((e) => e.symbol)) || !A(e.symbols, t.map((e) => e.symbol))) throw Error();
	return {
		rows: e.stocks.map((n) => {
			let r = t.find((e) => e.symbol === n.symbol);
			if (!n.studyExpiresAt || !r || r.version !== e.version || r.low !== n.low || r.high !== n.high || n.entryLow !== r.entryLow || n.entryHigh !== r.entryHigh || !Number.isFinite(r.close) || !(r.close > 0) || !r.tradeDate || !n.watch || !n.entry) throw Error();
			return {
				...n,
				...r,
				previous: e.previous?.[n.symbol],
				study: {
					...n,
					...r
				}
			};
		}),
		version: e.version,
		sessions: e.sessions
	};
}
function q(e, t) {
	let n = e.study;
	if (!n || !Q(e) || W(e)) return Infinity;
	let [r, i] = t ? [n.entryLow, n.entryHigh] : [n.low, n.high];
	return r == null || i == null ? Infinity : Math.max(0, e.close / i - 1, 1 - e.close / r);
}
function Je(e) {
	let t = e.study;
	return e.note ? e.note : e.plan ? G(e) ? "持仓待复核" : U() < e.plan.validOn ? "下个有效日复核" : e.plan.priority : Q(e) ? !t || W(e) ? "区间待复核" : t.eligible ? e.close < t.low ? "跌破观察下沿" : q(e, !0) === 0 ? "首笔待核" : t.entryLow && e.close < t.entryLow ? "低于首笔 · 先核风险" : q(e, !1) === 0 ? "观察区间内" : q(e, !1) <= .0300001 ? "接近观察位" : "等价格" : t.entryLow === null ? "仅压力测试" : "仅研究" : "收盘待核";
}
var Ye = new URL(/\/us\/holdings\//.test(location.pathname) ? "../../" : /\/(h|us|monitor|pair)\//.test(location.pathname) ? "../" : "./", location.href).href, Xe = new URLSearchParams(location.search), J = Ye + "monitor/", Ze = (e) => J + "?q=" + encodeURIComponent(e);
async function Qe(e, t) {
	let n = (e) => Uint8Array.from(atob(e), (e) => e.charCodeAt(0)), r = n(e.trim()), i = await crypto.subtle.importKey("raw", n(t.replace(/-/g, "+").replace(/_/g, "/")), "AES-GCM", !1, ["decrypt"]);
	return JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({
		name: "AES-GCM",
		iv: r.slice(0, 12)
	}, i, r.slice(12))));
}
var $e = /* @__PURE__ */ new Map();
async function et(e, t) {
	let n = (await (await K(e)).text()).trim(), r = $e.get(e);
	if (r?.raw === n && r.key === t) return r.value;
	let i = await Qe(n, t);
	return B() === t && $e.set(e, {
		raw: n,
		key: t,
		value: i
	}), i;
}
async function tt(e) {
	let t = await et("hub.enc", e);
	if (!t.version || !t.stocks?.length || !t.ranks || !A(Object.values(t.ranks).flat(), t.stocks.map((e) => e.symbol)) || t.stocks.some((e) => t.ranks[e.industry]?.[e.rank - 1] !== e.symbol)) throw Error("研究版本");
	return {
		...t,
		stocks: t.stocks.map((e) => ({
			...e,
			researchedOn: t.stamp
		}))
	};
}
var Y = {
	rows: [],
	version: "",
	message: "正在核对收盘与区间版本",
	busy: !0
}, X = /* @__PURE__ */ new Set(), nt = (e) => {
	Y = e, X.forEach((e) => e());
}, rt, it = !1, at = () => rt || (nt({
	...Y,
	busy: !0
}), rt = (async () => {
	try {
		let { rows: e, version: t, sessions: n } = await qe(), r = B(), i, a = "公开研究", o = e, s, c = !1;
		if (r) {
			let [n, l] = await Promise.allSettled([Ke(r, t, e), it ? tt(r) : Promise.resolve(void 0)]);
			l.status === "fulfilled" && l.value && ae(l.value, e, t) && (s = l.value), n.status === "fulfilled" ? (o = n.value.rows, i = n.value.recent, a = "持仓已解锁" + (it && !s ? " · 研究版本待核" : "")) : (a = /^[A-Za-z0-9_-]{43}$/.test(r) ? "持仓读取失败或版本不符 · 仅展示公开研究" : "授权失效，请锁定后重新解锁", c = !0);
		}
		if (B() === r) {
			o = ce(o, s), We = n, H = {
				A: "",
				HK: ""
			};
			for (let e of o) {
				let t = k(e.symbol);
				e.tradeDate > H[t] && (H[t] = e.tradeDate);
			}
			nt({
				rows: o,
				version: t,
				recent: i,
				hub: s,
				message: a,
				busy: !1,
				partial: c,
				checked: Date.now()
			});
		}
	} catch {
		nt({
			rows: [],
			version: "",
			message: "行情加载失败或版本不一致。请重试。",
			busy: !1,
			error: !0
		});
	}
})().finally(() => {
	rt = void 0;
}), rt), ot;
function st(e) {
	if (X.add(e), X.size === 1) {
		let e = () => {
			document.hidden || at();
		}, t, n = () => {
			clearTimeout(t), t = window.setTimeout(e, 180);
		}, r = window.setInterval(e, 3e5), i = window.setInterval(() => nt({ ...Y }), 15e3);
		window.addEventListener("focus", n), document.addEventListener("visibilitychange", n), ot = () => {
			clearTimeout(t), clearInterval(r), clearInterval(i), window.removeEventListener("focus", n), document.removeEventListener("visibilitychange", n);
		}, (!Y.checked || Date.now() - Y.checked > 6e4) && at();
	}
	return () => {
		X.delete(e), X.size || ot();
	};
}
var ct = () => () => {}, lt = () => Y;
function ut(e = !1, t = !0) {
	return e && (it = !0), {
		...d.useSyncExternalStore(t ? st : ct, lt),
		refresh: at
	};
}
var dt = (e) => pe(e, We);
function Z(e) {
	return (!e.note || e.note === "休市") && e.tradeDate === dt(k(e.symbol)).expected;
}
var ft = (e) => me(e, We, H[e]), Q = (e) => !e.note && e.close > 0 && Number.isFinite(e.close) && !!e.tradeDate && e.tradeDate === ft(k(e.symbol)).displayDay;
function pt(e) {
	if (W(e) || !e.study) return "区间待复核";
	if (!Q(e)) return e.note || "收盘待核";
	let t = e.study;
	return !t.entryLow || !t.entryHigh ? "仅压力测试" : t.eligible ? e.close < t.entryLow ? "低于下沿 · 核风险" : e.close <= t.entryHigh ? "首笔区间内 · 待核" : "还需回落 " + he(e.close, t.entryHigh) : "仅研究";
}
function mt(e) {
	if (!e.plan || G(e)) return "原计划到期或暂停";
	if (e.note) return e.note;
	if (!Z(e) || e.note) return Q(e) ? "等待收盘更新" : "收盘待核";
	if (U() < e.plan.validOn) return e.plan.validOn.slice(5) + " 待复核";
	let t = dt(k(e.symbol));
	return t.live ? Z(e) ? "盘中待核" : "收盘待核" : t.label + " · 待核";
}
var ht = (e, t = !1) => q(e, t) === 0, gt = (e) => !!e.study?.eligible && Q(e) && !W(e), _t = (e) => gt(e) && !e.plan, vt = (e) => !!e.plan && U() === e.plan.validOn && !G(e) && Z(e) && !e.note, yt = (e) => vt(e) && dt(k(e.symbol)).live;
function bt(e = "") {
	let t = e.match(/(\d+\.?\d*)\s*[–—~-]\s*(\d+\.?\d*)/);
	return t ? [+t[1], +t[2]] : null;
}
var xt = (e) => G(e) ? "已到期或暂停" : yt(e) ? "盘中看提醒" : Z(e) ? "计划日 " + e.plan.validOn.slice(5) : Q(e) ? "等待收盘更新" : "收盘待核", St = (e) => J + "?view=research&q=" + encodeURIComponent(e), Ct = (e, t = "") => J + "?sector=" + encodeURIComponent(e) + (t ? "&perm=" + encodeURIComponent(t) : ""), wt = (e) => e ? e.length === 10 ? e : isNaN(Date.parse(e)) ? "待核" : new Intl.DateTimeFormat("zh-CN", {
	timeZone: "Asia/Shanghai",
	month: "2-digit",
	day: "2-digit",
	hour: "2-digit",
	minute: "2-digit",
	hour12: !1
}).format(new Date(e)) : "尚无记录", Tt = (e) => (B() ? "desk.v3." : "public.v1.") + e;
function Et(e, t, n) {
	let r = Tt(e), [i, a] = d.useState(() => {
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
function Dt(e) {
	let [t, n] = d.useState();
	return d.useEffect(() => {
		if (e) return;
		let t = !0;
		return K("outlook.json").then((e) => e.json()).then(async (e) => {
			let r = B();
			if (r) {
				let t = await et("context.enc", r).catch(() => null);
				if (r !== B()) return;
				t && t.date === e.date && (e = {
					...e,
					...t
				});
			}
			t && n(be(e, U()));
		}).catch(() => {
			t && n(null);
		}), () => {
			t = !1;
		};
	}, [e]), t;
}
// node_modules/react/cjs/react-jsx-runtime.production.js
var Ot = /* @__PURE__ */ o(((e) => {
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
})), kt = /* @__PURE__ */ o(((e, t) => {
	t.exports = Ot();
}));
// src/freshness.ts
function $(e) {
	return typeof e == "string" && /^\d{4}-\d{2}-\d{2}$/.test(e) && Number.isFinite(Date.parse(e)) && new Date(e).toISOString().slice(0, 10) === e;
}
var At = (e) => new Intl.DateTimeFormat("en-US", {
	timeZone: e,
	hourCycle: "h23",
	year: "numeric",
	month: "2-digit",
	day: "2-digit",
	hour: "2-digit",
	minute: "2-digit"
}), jt = At("America/New_York"), Mt = At("Asia/Shanghai");
function Nt(e, t, n = /* @__PURE__ */ new Date()) {
	let r = e?.[t];
	if (!r || !Number.isFinite(n.getTime())) return "";
	let i = (t === "US" ? jt : Mt).formatToParts(n), a = (e) => i.find((t) => t.type === e)?.value, o = Date.parse([
		a("year"),
		a("month"),
		a("day")
	].join("-")), s = Number(a("hour")) * 60 + Number(a("minute"));
	for (let e = 0; e <= 15; e++) {
		let t = (/* @__PURE__ */ new Date(o - e * 864e5)).toISOString().slice(0, 10), n = r[t];
		if (!Number.isInteger(n) || n < 0 || n >= 1440) return "";
		if (n && (e || s >= n)) return t;
	}
	return "";
}
function Pt(e) {
	if (!e.length || !e.every($)) return "";
	let t = [...e].sort();
	return t[0] === t.at(-1) ? t[0] : t[0] + " 至 " + t.at(-1);
}
function Ft(e, t, n = !1) {
	let r = Pt(e), i = (e) => ({
		value: r || "待核",
		note: e,
		alert: !0
	});
	return r ? $(t) ? r.includes(" 至 ") ? i("日期不一，应为 " + t) : r < t ? i("滞后，应为 " + t) : r > t ? i("早于收盘或日期有误") : n ? i("部分报价待核") : {
		value: r,
		note: "与最近收盘日一致"
	} : i("交易日历待核") : i("日期缺失或有误");
}
function It(e) {
	if ($(e)) return e;
	if (typeof e != "string" || !$(e.slice(0, 10)) || !/^\d{4}-\d\d-\d\d[T ]\d\d:\d\d(:\d\d(\.\d+)?)?(Z|[+-]\d\d:\d\d)?$/.test(e)) return "";
	let t = e.replace(" ", "T"), n = Date.parse(/(Z|[+-]\d\d:\d\d)$/.test(e) ? t : t + "+08:00");
	return Number.isFinite(n) ? new Date(n + 288e5).toISOString().slice(0, 10) : "";
}
var Lt = [
	"SPY",
	"QQQ",
	"XLK",
	"XLC",
	"XLY",
	"XLP",
	"XLF",
	"XLV",
	"XLI",
	"XLE",
	"XLB",
	"XLU",
	"XLRE",
	"SMH",
	"IGV"
];
function Rt(e, t) {
	if (!e || typeof e != "object") return "";
	let { asOf: n, date: r, series: i } = e, a = t === "A" ? n : r;
	if (!$(a) || !i || typeof i != "object") return "";
	let o;
	if (t === "A") {
		if (!Array.isArray(i) || i.length !== 21) return "";
		let e = i;
		if (e.some((e) => !e || !e.name || typeof e.name != "string" || e.end !== a || !Array.isArray(e.daily) || e.current !== e.daily.at(-1)?.[1])) return "";
		let t = new Set(e.map((e) => e.name));
		if (t.size !== e.length || !t.has("沪深300")) return "";
		o = e.map((e) => e.daily);
	} else {
		if (Object.keys(i).length !== Lt.length) return "";
		o = Lt.map((e) => i[e]);
	}
	let s = o[0];
	return !Array.isArray(s) || s.length < 61 || s.at(-1)?.[0] !== a || s.some((e, t) => !Array.isArray(e) || !$(e[0]) || t && e[0] <= s[t - 1][0]) || o.some((e) => !Array.isArray(e) || e.length !== s.length || e.some((e, t) => !Array.isArray(e) || e[0] !== s[t][0] || !Number.isFinite(e[1]) || e[1] <= 0)) ? "" : s.map((e) => e[0]);
}
function zt(e, t, n) {
	let r = new Set(n);
	return Object.entries(e?.[t] || {}).some(([e, t]) => e >= n[0] && e <= n.at(-1) && t > 0 !== r.has(e));
}
// src/preferences.ts
var Bt = [
	"night",
	"privacy",
	"slim",
	"plain",
	"mono",
	"roomy"
], Vt = /* @__PURE__ */ new Set(), Ht = "observation.ui.", Ut = (e) => {
	try {
		return localStorage.getItem(Ht + e) === "on";
	} catch {
		return !1;
	}
};
function Wt(e, t) {
	document.documentElement.classList.toggle(e, t), e === "night" && document.querySelector("#chart-frame")?.contentDocument?.documentElement.classList.toggle("night", t), Vt.forEach((e) => e());
}
for (let e of Bt) Wt(e, Ut(e));
addEventListener("storage", (e) => {
	for (let t of Bt) e.key && e.key !== Ht + t || Wt(t, Ut(t));
});
var Gt = (e) => (Vt.add(e), () => {
	Vt.delete(e);
});
function Kt(e) {
	let t = (0, d.useSyncExternalStore)(Gt, () => document.documentElement.classList.contains(e));
	return [t, () => {
		try {
			localStorage.setItem(Ht + e, t ? "off" : "on");
		} catch {}
		Wt(e, !t);
	}];
}
export { he as $, Ye as A, Et as B, J as C, Tt as D, vt as E, G as F, Ne as G, Ve as H, W as I, Ue as J, Be as K, ft as L, Ct as M, Q as N, pt as O, K as P, k as Q, ut as R, Ge as S, mt as T, Me as U, _t as V, He as W, ge as X, xe as Y, le as Z, yt as _, zt as a, w as at, Je as b, kt as c, u as ct, Z as d, ae as et, U as f, tt as g, q as h, Rt as i, D as it, et as j, St as k, Xe as l, o as lt, gt as m, It as n, se as nt, Nt as o, C as ot, Qe as p, B as q, Pt as r, oe as rt, Ft as s, x as st, Kt as t, E as tt, bt as u, c as ut, ht as v, xt as w, wt as x, Ze as y, Dt as z };
