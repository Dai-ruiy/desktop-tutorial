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
	var t = Symbol.for("react.transitional.element"), n = Symbol.for("react.portal"), r = Symbol.for("react.fragment"), i = Symbol.for("react.strict_mode"), a = Symbol.for("react.profiler"), o = Symbol.for("react.consumer"), s = Symbol.for("react.context"), c = Symbol.for("react.forward_ref"), l = Symbol.for("react.suspense"), u = Symbol.for("react.memo"), d = Symbol.for("react.lazy"), ee = Symbol.for("react.activity"), te = Symbol.for("react.view_transition"), f = Symbol.iterator;
	function ne(e) {
		return typeof e != "object" || !e ? null : (e = f && e[f] || e["@@iterator"], typeof e == "function" ? e : null);
	}
	var p = {
		isMounted: function() {
			return !1;
		},
		enqueueForceUpdate: function() {},
		enqueueReplaceState: function() {},
		enqueueSetState: function() {}
	}, m = Object.assign, h = {};
	function g(e, t, n) {
		this.props = e, this.context = t, this.refs = h, this.updater = n || p;
	}
	g.prototype.isReactComponent = {}, g.prototype.setState = function(e, t) {
		if (typeof e != "object" && typeof e != "function" && e != null) throw Error("takes an object of state variables to update or a function which returns an object of state variables.");
		this.updater.enqueueSetState(this, e, t, "setState");
	}, g.prototype.forceUpdate = function(e) {
		this.updater.enqueueForceUpdate(this, e, "forceUpdate");
	};
	function re() {}
	re.prototype = g.prototype;
	function _(e, t, n) {
		this.props = e, this.context = t, this.refs = h, this.updater = n || p;
	}
	var v = _.prototype = new re();
	v.constructor = _, m(v, g.prototype), v.isPureReactComponent = !0;
	var ie = Array.isArray;
	function y() {}
	var b = {
		H: null,
		A: null,
		T: null,
		S: null
	}, x = Object.prototype.hasOwnProperty;
	function S(e, n, r) {
		var i = r.ref;
		return {
			$$typeof: t,
			type: e,
			key: n,
			ref: i === void 0 ? null : i,
			props: r
		};
	}
	function ae(e, t) {
		return S(e.type, t, e.props);
	}
	function C(e) {
		return typeof e == "object" && !!e && e.$$typeof === t;
	}
	function oe(e) {
		var t = {
			"=": "=0",
			":": "=2"
		};
		return "$" + e.replace(/[=:]/g, function(e) {
			return t[e];
		});
	}
	var w = /\/+/g;
	function T(e, t) {
		return typeof e == "object" && e && e.key != null ? oe("" + e.key) : t.toString(36);
	}
	function se(e) {
		switch (e.status) {
			case "fulfilled": return e.value;
			case "rejected": throw e.reason;
			default: switch (typeof e.status == "string" ? e.then(y, y) : (e.status = "pending", e.then(function(t) {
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
		if (c) return o = o(e), c = a === "" ? "." + T(e, 0) : a, ie(o) ? (i = "", c != null && (i = c.replace(w, "$&/") + "/"), E(o, r, i, "", function(e) {
			return e;
		})) : o != null && (C(o) && (o = ae(o, i + (o.key == null || e && e.key === o.key ? "" : ("" + o.key).replace(w, "$&/") + "/") + c)), r.push(o)), 1;
		c = 0;
		var l = a === "" ? "." : a + ":";
		if (ie(e)) for (var u = 0; u < e.length; u++) a = e[u], s = l + T(a, u), c += E(a, r, i, s, o);
		else if (u = ne(e), typeof u == "function") for (e = u.call(e), u = 0; !(a = e.next()).done;) a = a.value, s = l + T(a, u++), c += E(a, r, i, s, o);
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
		var t = b.T, n = {};
		n.types = t === null ? null : t.types, b.T = n;
		try {
			var r = e(), i = b.S;
			i !== null && i(n, r), typeof r == "object" && r && typeof r.then == "function" && r.then(y, O);
		} catch (e) {
			O(e);
		} finally {
			t !== null && n.types !== null && (t.types = n.types), b.T = t;
		}
	}
	function le(e) {
		var t = b.T;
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
			if (!C(e)) throw Error("React.Children.only expected to receive a single React element child.");
			return e;
		}
	};
	e.Activity = ee, e.Children = ue, e.Component = g, e.Fragment = r, e.Profiler = a, e.PureComponent = _, e.StrictMode = i, e.Suspense = l, e.ViewTransition = te, e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = b, e.__COMPILER_RUNTIME = {
		__proto__: null,
		c: function(e) {
			return b.H.useMemoCache(e);
		}
	}, e.addTransitionType = le, e.cache = function(e) {
		return function() {
			return e.apply(null, arguments);
		};
	}, e.cacheSignal = function() {
		return null;
	}, e.cloneElement = function(e, t, n) {
		if (e == null) throw Error("The argument must be a React element, but you passed " + e + ".");
		var r = m({}, e.props), i = e.key;
		if (t != null) for (a in t.key !== void 0 && (i = "" + t.key), t) !x.call(t, a) || a === "key" || a === "__self" || a === "__source" || a === "ref" && t.ref === void 0 || (r[a] = t[a]);
		var a = arguments.length - 2;
		if (a === 1) r.children = n;
		else if (1 < a) {
			for (var o = Array(a), s = 0; s < a; s++) o[s] = arguments[s + 2];
			r.children = o;
		}
		return S(e.type, i, r);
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
		if (t != null) for (r in t.key !== void 0 && (a = "" + t.key), t) x.call(t, r) && r !== "key" && r !== "__self" && r !== "__source" && (i[r] = t[r]);
		var o = arguments.length - 2;
		if (o === 1) i.children = n;
		else if (1 < o) {
			for (var s = Array(o), c = 0; c < o; c++) s[c] = arguments[c + 2];
			i.children = s;
		}
		if (e && e.defaultProps) for (r in o = e.defaultProps, o) i[r] === void 0 && (i[r] = o[r]);
		return S(e, a, i);
	}, e.createRef = function() {
		return { current: null };
	}, e.forwardRef = function(e) {
		return {
			$$typeof: c,
			render: e
		};
	}, e.isValidElement = C, e.lazy = function(e) {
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
		return b.H.useCacheRefresh();
	}, e.use = function(e) {
		return b.H.use(e);
	}, e.useActionState = function(e, t, n) {
		return b.H.useActionState(e, t, n);
	}, e.useCallback = function(e, t) {
		return b.H.useCallback(e, t);
	}, e.useContext = function(e) {
		return b.H.useContext(e);
	}, e.useDebugValue = function() {}, e.useDeferredValue = function(e, t) {
		return b.H.useDeferredValue(e, t);
	}, e.useEffect = function(e, t) {
		return b.H.useEffect(e, t);
	}, e.useEffectEvent = function(e) {
		return b.H.useEffectEvent(e);
	}, e.useId = function() {
		return b.H.useId();
	}, e.useImperativeHandle = function(e, t, n) {
		return b.H.useImperativeHandle(e, t, n);
	}, e.useInsertionEffect = function(e, t) {
		return b.H.useInsertionEffect(e, t);
	}, e.useLayoutEffect = function(e, t) {
		return b.H.useLayoutEffect(e, t);
	}, e.useMemo = function(e, t) {
		return b.H.useMemo(e, t);
	}, e.useOptimistic = function(e, t) {
		return b.H.useOptimistic(e, t);
	}, e.useReducer = function(e, t, n) {
		return b.H.useReducer(e, t, n);
	}, e.useRef = function(e) {
		return b.H.useRef(e);
	}, e.useState = function(e) {
		return b.H.useState(e);
	}, e.useSyncExternalStore = function(e, t, n) {
		return b.H.useSyncExternalStore(e, t, n);
	}, e.useTransition = function() {
		return b.H.useTransition();
	}, e.version = "19.3.1";
})), u = /* @__PURE__ */ o(((e, t) => {
	t.exports = l();
})), d = /* @__PURE__ */ c(u(), 1), ee = (e) => e?.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
// node_modules/lucide-react/dist/esm/shared/src/utils/toLucideIconData.mjs
function te(e, t, n = []) {
	if (t == null) throw Error("[lucide]: iconNode is required when icon name is used");
	return {
		name: ee(e),
		size: 24,
		node: t,
		...n.length > 0 ? { aliases: n } : {}
	};
}
// node_modules/lucide-react/dist/esm/shared/src/utils/toCamelCase.mjs
var f = (e) => {
	let t = "", n = !1;
	for (let r of e) r === "-" || r === "_" || r <= " " ? n = t.length > 0 : (t.length === 0 ? t += r.toLowerCase() : t += n ? r.toUpperCase() : r, n = !1);
	return t;
}, ne = (e) => {
	let t = f(e);
	return t.charAt(0).toUpperCase() + t.slice(1);
}, p = (...e) => e.filter((e, t, n) => !!e && e.trim() !== "" && n.indexOf(e) === t).join(" ").trim(), m = {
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
function h(e) {
	return e != null;
}
function g(e, t = {}) {
	let n = t.attributeNames ?? {}, r = (e) => n[e] ?? e, i = e.size ?? e.width ?? m.width, a = e.size ?? e.height ?? m.height, o = e.aliases?.filter((e) => typeof e == "string" && e.trim() !== "").map((e) => `lucide-${e}`) ?? [], s = [...e.name ? [`lucide-${e.name}`] : [], ...o], c = t.className?.split(" ").filter(Boolean) ?? [], l = t.includeDefaultClasses === !1 ? p(...c) : p("lucide", ...s, ...c), u = t.absoluteStrokeWidth ? Number(t.strokeWidth ?? m["stroke-width"]) * Number(e.size ?? e.width ?? m.width) / Number(t.size ?? t.width ?? m.width) : t.strokeWidth ?? m["stroke-width"];
	return [
		"svg",
		{
			...Object.entries(m).reduce((e, [t, n]) => (e[r(t)] = n, e), {}),
			..."color" in t && t.color && { [r("stroke")]: t.color },
			..."size" in t && h(t.size) && {
				[r("width")]: t.size,
				[r("height")]: t.size
			},
			..."width" in t && h(t.width) && { [r("width")]: t.width },
			..."height" in t && h(t.height) && { [r("height")]: t.height },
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
function re(e, t = {}) {
	return g(e, {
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
var _ = (e) => {
	for (let t in e) if (t.startsWith("aria-") || t === "role" || t === "title") return !0;
	return !1;
}, v = (0, d.createContext)({}), ie = () => (0, d.useContext)(v), y = (0, d.forwardRef)(({ color: e, size: t, width: n, height: r, strokeWidth: i, absoluteStrokeWidth: a, nonScalingStroke: o, className: s = "", children: c, iconNode: l = [], icon: u = {
	node: l,
	aliases: [],
	size: 24
}, ...ee }, te) => {
	let { size: f = 24, strokeWidth: ne = 2, absoluteStrokeWidth: m = !1, nonScalingStroke: h = !1, color: g = "currentColor", className: v = "" } = ie() ?? {}, y = !!c || _(ee), [b, x, S = []] = re(u, {
		color: e ?? g,
		width: n ?? t ?? f,
		height: r ?? t ?? f,
		strokeWidth: i ?? ne,
		absoluteStrokeWidth: a ?? m,
		nonScalingStroke: o ?? h,
		className: p(v, s),
		hasA11yProp: y,
		attributes: ee
	});
	return (0, d.createElement)(b, {
		ref: te,
		...x
	}, [...S.map(([e, t]) => (0, d.createElement)(e, t)), ...Array.isArray(c) ? c : [c]]);
});
// node_modules/lucide-react/dist/esm/createLucideIcon.mjs
function b(e, t = [], n = []) {
	let r = typeof e == "string" ? te(e, t, n) : e, i = (0, d.forwardRef)(({ className: e, ...t }, n) => (0, d.createElement)(y, {
		ref: n,
		icon: r,
		className: e,
		...t
	}));
	return r.name && (i.displayName = ne(r.name)), i;
}
// node_modules/lucide-react/dist/esm/icons/arrow-up-right.mjs
var x = {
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
x.node;
var S = b(x), ae = {
	name: "chevron-down",
	size: 24,
	node: [["path", {
		d: "m6 9 6 6 6-6",
		key: "qrunsl"
	}]]
};
ae.node;
var C = b(ae);
// src/rank-update.ts
function oe(e, t, n) {
	if (e.version !== n) return !1;
	let r = new Map(e.stocks.map((e) => [e.symbol, e]));
	return t.every(({ symbol: t, industry: n, study: i }) => {
		if (!i) return !0;
		let a = r.get(t);
		return !!a && a.industry === n && Number.isInteger(i.rank) && (e.rankUpdate ? a.trackingRank : a.rank) === i.rank;
	});
}
function w(e) {
	return !!e && /^\d{4}-\d{2}-\d{2}$/.test(e) && Number.isFinite(Date.parse(e)) && new Date(e).toISOString().slice(0, 10) === e;
}
function T(e, t) {
	let n = e.previousRank;
	if (!t || !w(t.previousDate) || !w(t.rankDate) || t.previousDate > t.rankDate || t.previousDate === t.rankDate && !(Number.isInteger(t.revision) && (t.revision ?? 0) >= 2) || !Number.isInteger(n) || n == null || n < 1 || n > 10 || !Number.isInteger(e.rank) || e.rank < 1 || e.rank > 10) return null;
	let r = n - e.rank;
	return {
		previous: n,
		delta: r,
		label: r ? (r > 0 ? "升 " : "降 ") + Math.abs(r) + " 名" : "持平"
	};
}
function se(e, t, n = Date.now()) {
	if (!w(e)) return {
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
// src/position-review.ts
function Se(e, t = Date.now()) {
	let n = e.positionReview;
	if (!e.plan?.paused || !n || n.forPlan !== e.plan.validOn || [
		n.label,
		n.summary,
		n.reduce,
		n.cover,
		n.t,
		n.cancel
	].some((e) => typeof e != "string" || !e.trim())) return null;
	let r = [
		n.sourceAt,
		n.asOf,
		n.until
	];
	if (r.some((e) => typeof e != "string" || !/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d\+08:00$/.test(e))) return null;
	let [i, a, o] = r.map((e) => Date.parse(e)), s = n.asOf.slice(0, 10);
	return !r.every((e) => e.startsWith(s)) || s < n.forPlan || !(i <= a && a <= t && a < o) ? null : {
		data: n,
		historical: t >= o || e.tradeDate >= s || !!e.note,
		date: s,
		stamp: s + " " + n.asOf.slice(11, 16)
	};
}
function Ce(e, t, n) {
	let r = t?.rows.find((e) => e.symbol === n);
	return !!t && !!r && /^[a-f0-9]{64}$/.test(e.sourceId) && t.sourceId === e.sourceId && t.date + "T" + t.time === e.sourceAt.slice(0, 16) && r.shares === e.shares && r.available === e.available && r.cost === e.cost;
}
// src/broker-snapshot.ts
function we(e, t) {
	let n = e?.brokerSnapshot;
	if (!e || !n || !t || n.date !== t || !/^([01]\d|2[0-3]):[0-5]\d$/.test(n.time)) return null;
	let r = [...e.stocks, ...e.etfs];
	if (!Array.isArray(n.rows) || !n.rows.length || n.rows.length !== r.length || ![
		n.value,
		n.pnl,
		n.dayPnl,
		n.dayPct
	].every(Number.isFinite)) return null;
	let i = new Map(n.rows.map((e) => [e.symbol, e]));
	if (i.size !== r.length || new Set(r.map((e) => e.symbol)).size !== r.length) return null;
	for (let e of r) {
		let n = i.get(e.symbol);
		if (!n || e.positionDate !== t || !["ordinary", "ordinary_partial"].includes(e.quantityScope) || n.shares !== e.shares || n.cost !== e.cost || !Number.isSafeInteger(n.shares) || n.shares <= 0 || !Number.isSafeInteger(n.available) || n.available < 0 || n.available > n.shares || ![
			n.price,
			n.value,
			n.cost,
			n.pnl,
			n.pct
		].every(Number.isFinite) || n.price <= 0 || Math.abs(n.shares * n.price - n.value) > .005) return null;
	}
	for (let e of ["value", "pnl"]) if (Math.abs(n.rows.reduce((t, n) => t + n[e], 0) - n[e]) > .005) return null;
	return n;
}
function Te(e, t, n) {
	return e ? t && t >= e ? "close" : n?.date === e ? "broker" : "unavailable" : "unavailable";
}
// src/freshness.ts
function N(e) {
	return typeof e == "string" && /^\d{4}-\d{2}-\d{2}$/.test(e) && Number.isFinite(Date.parse(e)) && new Date(e).toISOString().slice(0, 10) === e;
}
var Ee = (e) => new Intl.DateTimeFormat("en-US", {
	timeZone: e,
	hourCycle: "h23",
	year: "numeric",
	month: "2-digit",
	day: "2-digit",
	hour: "2-digit",
	minute: "2-digit"
}), De = Ee("America/New_York"), Oe = Ee("Asia/Shanghai");
function ke(e, t, n = /* @__PURE__ */ new Date()) {
	let r = e?.[t];
	if (!r || !Number.isFinite(n.getTime())) return "";
	let i = (t === "US" ? De : Oe).formatToParts(n), a = (e) => i.find((t) => t.type === e)?.value, o = Date.parse([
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
function Ae(e) {
	if (!e.length || !e.every(N)) return "";
	let t = [...e].sort();
	return t[0] === t.at(-1) ? t[0] : t[0] + " 至 " + t.at(-1);
}
function je(e, t, n = !1) {
	let r = Ae(e), i = (e) => ({
		value: r || "待核",
		note: e,
		alert: !0
	});
	return r ? N(t) ? r.includes(" 至 ") ? i("日期不一，应为 " + t) : r < t ? i("滞后，应为 " + t) : r > t ? i("早于收盘或日期有误") : n ? i("部分报价待核") : {
		value: r,
		note: "与最近收盘日一致"
	} : i("交易日历待核") : i("日期缺失或有误");
}
function Me(e) {
	if (N(e)) return e;
	if (typeof e != "string" || !N(e.slice(0, 10)) || !/^\d{4}-\d\d-\d\d[T ]\d\d:\d\d(:\d\d(\.\d+)?)?(Z|[+-]\d\d:\d\d)?$/.test(e)) return "";
	let t = e.replace(" ", "T"), n = Date.parse(/(Z|[+-]\d\d:\d\d)$/.test(e) ? t : t + "+08:00");
	return Number.isFinite(n) ? new Date(n + 288e5).toISOString().slice(0, 10) : "";
}
var Ne = [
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
function Pe(e, t) {
	if (!e || typeof e != "object") return "";
	let { asOf: n, date: r, series: i } = e, a = t === "A" ? n : r;
	if (!N(a) || !i || typeof i != "object") return "";
	let o;
	if (t === "A") {
		if (!Array.isArray(i) || i.length !== 21) return "";
		let e = i;
		if (e.some((e) => !e || !e.name || typeof e.name != "string" || e.end !== a || !Array.isArray(e.daily) || e.current !== e.daily.at(-1)?.[1])) return "";
		let t = new Set(e.map((e) => e.name));
		if (t.size !== e.length || !t.has("沪深300")) return "";
		o = e.map((e) => e.daily);
	} else {
		if (Object.keys(i).length !== Ne.length) return "";
		o = Ne.map((e) => i[e]);
	}
	let s = o[0];
	return !Array.isArray(s) || s.length < 61 || s.at(-1)?.[0] !== a || s.some((e, t) => !Array.isArray(e) || !N(e[0]) || t && e[0] <= s[t - 1][0]) || o.some((e) => !Array.isArray(e) || e.length !== s.length || e.some((e, t) => !Array.isArray(e) || e[0] !== s[t][0] || !Number.isFinite(e[1]) || e[1] <= 0)) ? "" : s.map((e) => e[0]);
}
function Fe(e, t, n) {
	let r = new Set(n);
	return Object.entries(e?.[t] || {}).some(([e, t]) => e >= n[0] && e <= n.at(-1) && t > 0 !== r.has(e));
}
// src/access-crypto.ts
var Ie = "investment-observation/private-space/v1", P = (e) => Uint8Array.from(atob(e), (e) => e.charCodeAt(0)), Le = (e) => btoa(String.fromCharCode(...new Uint8Array(e))), Re = (e) => new TextEncoder().encode(e);
async function ze(e, t) {
	if (t.v !== 1 || t.iterations !== 12e5 || P(t.salt).length !== 24 || P(t.iv).length !== 12 || P(t.wrapped).length !== 48) throw Error("format");
	let n = await crypto.subtle.importKey("raw", Re(e.normalize("NFC")), "PBKDF2", !1, ["deriveKey"]), r = await crypto.subtle.deriveKey({
		name: "PBKDF2",
		iterations: t.iterations,
		hash: "SHA-256",
		salt: P(t.salt)
	}, n, {
		name: "AES-GCM",
		length: 256
	}, !1, ["decrypt"]);
	try {
		return await Ve(t, r, Ie);
	} catch {
		throw Error("password");
	}
}
async function Be(e, t, n) {
	let r = crypto.getRandomValues(/* @__PURE__ */ new Uint8Array(12)), i = await crypto.subtle.encrypt({
		name: "AES-GCM",
		iv: r,
		additionalData: Re(n)
	}, t, e);
	return {
		iv: Le(r.buffer),
		wrapped: Le(i)
	};
}
async function Ve(e, t, n) {
	return crypto.subtle.decrypt({
		name: "AES-GCM",
		iv: P(e.iv),
		additionalData: Re(n)
	}, t, P(e.wrapped));
}
var He = (e) => {
	if (e.byteLength !== 32) throw Error("length");
	return Le(e).replaceAll("+", "-").replaceAll("/", "_").replace(/=+$/, "");
}, F = "observation.space.v1", I = "desk.lock", L = "observation.public-mode", Ue = "jybd-device-access", We = typeof BroadcastChannel == "function" ? new BroadcastChannel("observation.access-change") : null, R = "", Ge = !1, z = "", B = !1, V = () => Ge ? "" : R, Ke = () => Ge && !!R;
function qe() {
	try {
		return !!localStorage.getItem(F);
	} catch {
		return !1;
	}
}
var Je = () => [
	localStorage.getItem(I),
	localStorage.getItem(L),
	localStorage.getItem(F),
	sessionStorage.getItem(F)
].join("|"), Ye = () => location.origin + "/observation/device/" + (localStorage.getItem(I) || "initial");
async function Xe(e) {
	let t = e ? await crypto.subtle.generateKey({
		name: "AES-GCM",
		length: 256
	}, !1, ["encrypt", "decrypt"]) : void 0;
	return new Promise((n, r) => {
		let i = indexedDB.open(Ue, 1);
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
function Ze() {
	sessionStorage.removeItem(F);
	for (let e of Object.keys(sessionStorage)) e.startsWith("desk.") && sessionStorage.removeItem(e);
}
function Qe() {
	return /\/(?:h|us\/holdings)(?:\/|$)|\/mobile-holdings\.html$/.test(location.pathname) || new URLSearchParams(location.search).get("view") === "review";
}
function H(e, t) {
	if (B) return;
	B = !0, R = "", document.body.replaceChildren();
	let n = new URL(location.href);
	if (t && Qe()) location.replace(e);
	else {
		if (t) {
			let e = n.searchParams.get("view");
			n.search = "", (e === "research" || e === "today") && n.searchParams.set("view", e), n.hash !== "#industry" && (n.hash = ""), history.replaceState(null, "", n.href);
		}
		location.reload();
	}
}
function $e() {
	R = "", B = !0;
	let e = document.createElement("p");
	e.setAttribute("role", "alert"), e.textContent = "浏览器存储受限，无法确认授权已清除。请关闭本站所有标签页，并在浏览器设置中清除本站的访问授权。", document.body.replaceChildren(e);
}
function et(e, t) {
	if (R) try {
		t ? localStorage.setItem(L, "1") : localStorage.removeItem(L), H(e, t);
	} catch {
		tt(e);
	}
}
function tt(e) {
	R = "", document.body.replaceChildren();
	let t = !1;
	for (let e of [
		() => localStorage.removeItem(F),
		Ze,
		() => localStorage.setItem(I, crypto.randomUUID()),
		() => localStorage.removeItem(L),
		() => indexedDB.deleteDatabase(Ue),
		() => We?.postMessage("locked")
	]) try {
		e();
	} catch {
		t = !0;
	}
	t ? $e() : H(e, !0);
}
async function nt(e, t) {
	let n = location.hash, r = /^#(portfolio|events|stock-ranking|valuation-detail|trade-detail|funds|stock-detail|deals|system|map-[a-z-]+)$/.test(n);
	n && n !== "#industry" && !r && history.replaceState(null, "", location.pathname + location.search), We?.addEventListener("message", (t) => {
		if (!(t.data !== "locked" || B)) try {
			Ze(), H(e, !0);
		} catch {
			$e();
		}
	});
	try {
		let t = "jybd-report-key-v1";
		if ((localStorage.getItem(t) || sessionStorage.getItem(t)) && (localStorage.removeItem(t), sessionStorage.removeItem(t), localStorage.getItem(F) || localStorage.setItem(I, crypto.randomUUID())), localStorage.removeItem("desk.remember"), !localStorage.getItem("observation.pair-retired")) try {
			indexedDB.deleteDatabase("jybd-device-v1"), localStorage.setItem("observation.pair-retired", "1");
		} catch {}
		localStorage.removeItem("observation.ui.privacy"), document.documentElement.classList.remove("privacy"), sessionStorage.getItem("desk.epoch") !== (localStorage.getItem(I) || "") && (Ze(), sessionStorage.setItem("desk.epoch", localStorage.getItem(I) || "")), z = Je();
		let n = () => {
			try {
				z !== Je() && H(e, !0);
			} catch {
				R && $e();
			}
		};
		window.addEventListener("storage", n), window.addEventListener("pageshow", n), window.addEventListener("focus", n), document.addEventListener("visibilitychange", n);
		let r = localStorage.getItem(F) || sessionStorage.getItem(F);
		if (r) {
			let e = await Xe(!1), t = await Ve(JSON.parse(r), e, Ye());
			if (n(), B) return !1;
			R = He(t), Ge = localStorage.getItem(L) === "1";
		}
	} catch {
		R = "";
	}
	if (!V() && Qe()) return document.body.replaceChildren(), location.replace(e), !1;
	if (!V()) {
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
	return V() && window.dispatchEvent(new Event("private-space-ready")), !B;
}
async function rt(e, t, n, r) {
	let i = await fetch(e + "private-access.json", {
		cache: "no-store",
		signal: AbortSignal.any([r, AbortSignal.timeout(15e3)])
	});
	if (!i.ok) throw Error("network");
	let a = await ze(t, await i.json());
	try {
		let t = await Be(a, await Xe(!0), Ye());
		if (r.aborted || B) return;
		if (!z || z !== Je()) throw Error("storage");
		(n ? localStorage : sessionStorage).setItem(F, JSON.stringify(t)), n ? sessionStorage.removeItem(F) : localStorage.removeItem(F), localStorage.removeItem(L), H(e, !1);
	} catch {
		throw Error("storage");
	}
}
// src/desk-data.ts
var it = {
	A: {},
	HK: {}
}, U = {
	A: "",
	HK: ""
}, at = {
	priority: "先看需要复核的",
	entry: "离首笔区间最近",
	watch: "离观察区间最近",
	risk: "持仓风险优先",
	rank: "行业内综合排名"
}, W = () => O();
function G(e) {
	return !e.study || e.study.paused || !(Date.parse(e.study.studyExpiresAt) > Date.now());
}
function K(e) {
	return !e.plan || e.plan.paused || !(Date.parse(e.planExpiresAt || "") > Date.now());
}
async function q(e) {
	let t = await fetch(ut + "monitor/" + e, {
		cache: "no-store",
		signal: AbortSignal.timeout(15e3)
	});
	if (!t.ok) throw Error();
	return t;
}
async function ot(e) {
	try {
		let t = document.querySelector("#holdings-map-data")?.textContent;
		if (t) {
			let e = JSON.parse(t);
			return we(e, Me(e.holdingsConfirmedAt));
		}
		let n = await fetch(ut + "h/", {
			cache: "no-store",
			signal: AbortSignal.timeout(5e3)
		});
		if (!n.ok || V() !== e) return null;
		let r = (await n.text()).match(/id="mobile-ciphertext"[^>]*>([^<]+)/)?.[1];
		if (!r) return null;
		let i = await mt(r, e);
		return we(i, Me(i.holdingsConfirmedAt));
	} catch {
		return null;
	}
}
async function st(e, t, n) {
	let r = await Y("strategies.enc", e);
	if (!r.guard || r.version !== t || !A(r.symbols, r.positions.map((e) => e.symbol)) || !A(r.overlap, n.filter((e) => r.symbols.includes(e.symbol)).map((e) => e.symbol))) throw Error();
	let i = new Map(n.map((e) => [e.symbol, e])), a = r.positionReviews ? await ot(e) : null;
	for (let e of r.positions) {
		let t = i.get(e.symbol);
		if (!e.planExpiresAt || !e.plan || !e.plan.validOn || !e.plan.t || !e.plan.cover || !e.plan.reduce || !Number.isFinite(e.close) || !(e.close > 0) || !e.tradeDate || t && (t.close !== e.close || t.tradeDate !== e.tradeDate || t.name !== e.name || t.currency !== e.currency)) throw Error();
		e.plan.guard = r.guard;
		let n = r.positionReviews?.[e.symbol], o = n && Ce(n, a, e.symbol) ? n : void 0;
		i.set(e.symbol, t ? {
			...t,
			plan: e.plan,
			planExpiresAt: e.planExpiresAt,
			positionReview: o
		} : {
			...e,
			previous: r.previous?.[e.symbol],
			positionReview: o
		});
	}
	if (i.size !== r.universe) throw Error();
	return {
		rows: Array.from(i.values()),
		recent: r.recent
	};
}
async function ct() {
	let [e, t] = await Promise.all([q("confirmed.json").then((e) => e.json()), q("closes.json").then((e) => e.json())]);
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
function J(e, t) {
	let n = e.study;
	if (!n || !$(e) || G(e)) return Infinity;
	let [r, i] = t ? [n.entryLow, n.entryHigh] : [n.low, n.high];
	return r == null || i == null ? Infinity : Math.max(0, e.close / i - 1, 1 - e.close / r);
}
function lt(e) {
	let t = e.study;
	return e.note ? e.note : e.plan ? K(e) ? kt(e) : W() < e.plan.validOn ? "下个有效日复核" : e.plan.priority : $(e) ? !t || G(e) ? "区间待复核" : t.eligible ? e.close < t.low ? "跌破观察下沿" : J(e, !0) === 0 ? "首笔待核" : t.entryLow && e.close < t.entryLow ? "低于首笔 · 先核风险" : J(e, !1) === 0 ? "观察区间内" : J(e, !1) <= .0300001 ? "接近观察位" : "等价格" : t.entryLow === null ? "仅压力测试" : "仅研究" : "收盘待核";
}
var ut = new URL(/\/us\/holdings\//.test(location.pathname) ? "../../" : /\/(h|us|monitor|pair)\//.test(location.pathname) ? "../" : "./", location.href).href, dt = new URLSearchParams(location.search), ft = ut + "monitor/", pt = (e) => ft + "?q=" + encodeURIComponent(e);
async function mt(e, t) {
	let n = (e) => Uint8Array.from(atob(e), (e) => e.charCodeAt(0)), r = n(e.trim()), i = await crypto.subtle.importKey("raw", n(t.replace(/-/g, "+").replace(/_/g, "/")), "AES-GCM", !1, ["decrypt"]);
	return JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({
		name: "AES-GCM",
		iv: r.slice(0, 12)
	}, i, r.slice(12))));
}
var ht = /* @__PURE__ */ new Map();
async function Y(e, t) {
	let n = (await (await q(e)).text()).trim(), r = ht.get(e);
	if (r?.raw === n && r.key === t) return r.value;
	let i = await mt(n, t);
	return V() === t && ht.set(e, {
		raw: n,
		key: t,
		value: i
	}), i;
}
async function gt(e) {
	let t = await Y("hub.enc", e);
	if (!t.version || !t.stocks?.length || !t.ranks || !A(Object.values(t.ranks).flat(), t.stocks.map((e) => e.symbol)) || t.stocks.some((e) => t.ranks[e.industry]?.[e.rank - 1] !== e.symbol)) throw Error("研究版本");
	return {
		...t,
		stocks: t.stocks.map((e) => ({
			...e,
			researchedOn: t.stamp
		}))
	};
}
var X = {
	rows: [],
	version: "",
	message: "正在核对收盘与区间版本",
	busy: !0
}, Z = /* @__PURE__ */ new Set(), _t = (e) => {
	X = e, Z.forEach((e) => e());
}, vt, yt = !1, bt = () => vt || (_t({
	...X,
	busy: !0
}), vt = (async () => {
	try {
		let { rows: e, version: t, sessions: n } = await ct(), r = V(), i, a = "公开研究", o = e, s, c = !1;
		if (r) {
			let [n, l] = await Promise.allSettled([st(r, t, e), yt ? gt(r) : Promise.resolve(void 0)]);
			l.status === "fulfilled" && l.value && oe(l.value, e, t) && (s = l.value), n.status === "fulfilled" ? (o = n.value.rows, i = n.value.recent, a = "持仓已解锁" + (yt && !s ? " · 研究版本待核" : "")) : (a = /^[A-Za-z0-9_-]{43}$/.test(r) ? "持仓读取失败或版本不符 · 仅展示公开研究" : "授权失效，请锁定后重新解锁", c = !0);
		}
		if (V() === r) {
			o = ce(o, s), it = n, U = {
				A: "",
				HK: ""
			};
			for (let e of o) {
				let t = k(e.symbol);
				e.tradeDate > U[t] && (U[t] = e.tradeDate);
			}
			_t({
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
		_t({
			rows: [],
			version: "",
			message: "行情加载失败或版本不一致。请重试。",
			busy: !1,
			error: !0
		});
	}
})().finally(() => {
	vt = void 0;
}), vt), xt;
function St(e) {
	if (Z.add(e), Z.size === 1) {
		let e = () => {
			document.hidden || bt();
		}, t, n = () => {
			clearTimeout(t), t = window.setTimeout(e, 180);
		}, r = window.setInterval(e, 3e5), i = window.setInterval(() => _t({ ...X }), 15e3);
		window.addEventListener("focus", n), document.addEventListener("visibilitychange", n), xt = () => {
			clearTimeout(t), clearInterval(r), clearInterval(i), window.removeEventListener("focus", n), document.removeEventListener("visibilitychange", n);
		}, (!X.checked || Date.now() - X.checked > 6e4) && bt();
	}
	return () => {
		Z.delete(e), Z.size || xt();
	};
}
var Ct = () => () => {}, wt = () => X;
function Tt(e = !1, t = !0) {
	return e && (yt = !0), {
		...d.useSyncExternalStore(t ? St : Ct, wt),
		refresh: bt
	};
}
var Et = (e) => pe(e, it);
function Q(e) {
	return (!e.note || e.note === "休市") && e.tradeDate === Et(k(e.symbol)).expected;
}
var Dt = (e) => me(e, it, U[e]), $ = (e) => !e.note && e.close > 0 && Number.isFinite(e.close) && !!e.tradeDate && e.tradeDate === Dt(k(e.symbol)).displayDay;
function Ot(e) {
	if (G(e) || !e.study) return "区间待复核";
	if (!$(e)) return e.note || "收盘待核";
	let t = e.study;
	return !t.entryLow || !t.entryHigh ? "仅压力测试" : t.eligible ? e.close < t.entryLow ? "低于下沿 · 核风险" : e.close <= t.entryHigh ? "首笔区间内 · 待核" : "还需回落 " + he(e.close, t.entryHigh) : "仅研究";
}
function kt(e) {
	let t = Se(e);
	if (t) return t.historical ? t.date.slice(5) + " 复核" : t.data.label;
	if (e.plan?.paused) return "旧计划暂停";
	if (!e.plan || K(e)) return "计划到期";
	if (e.note) return e.note;
	if (!Q(e) || e.note) return $(e) ? "等待收盘更新" : "收盘待核";
	if (W() < e.plan.validOn) return e.plan.validOn.slice(5) + " 待复核";
	let n = Et(k(e.symbol));
	return n.live ? Q(e) ? "盘中待核" : "收盘待核" : n.label + " · 待核";
}
var At = (e, t = !1) => J(e, t) === 0, jt = (e) => !!e.study?.eligible && $(e) && !G(e), Mt = (e) => jt(e) && !e.plan, Nt = (e) => !!e.plan && W() === e.plan.validOn && !K(e) && Q(e) && !e.note, Pt = (e) => Nt(e) && Et(k(e.symbol)).live;
function Ft(e = "") {
	let t = e.match(/(\d+\.?\d*)\s*[–—~-]\s*(\d+\.?\d*)/);
	return t ? [+t[1], +t[2]] : null;
}
var It = (e) => {
	let t = Se(e);
	return t ? t.historical ? "仅回看" : t.date.slice(5) + " 盘中复核" : K(e) ? "仅回看" : Pt(e) ? "盘中看提醒" : Q(e) ? "计划日 " + e.plan.validOn.slice(5) : $(e) ? "等待收盘更新" : "收盘待核";
}, Lt = (e) => ft + "?view=research&q=" + encodeURIComponent(e), Rt = (e, t = "") => ft + "?sector=" + encodeURIComponent(e) + (t ? "&perm=" + encodeURIComponent(t) : ""), zt = (e) => e ? e.length === 10 ? e : isNaN(Date.parse(e)) ? "待核" : new Intl.DateTimeFormat("zh-CN", {
	timeZone: "Asia/Shanghai",
	month: "2-digit",
	day: "2-digit",
	hour: "2-digit",
	minute: "2-digit",
	hour12: !1
}).format(new Date(e)) : "尚无记录", Bt = (e) => (V() ? "desk.v3." : "public.v1.") + e;
function Vt(e, t, n) {
	let r = Bt(e), [i, a] = d.useState(() => {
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
function Ht(e) {
	let [t, n] = d.useState();
	return d.useEffect(() => {
		if (e) return;
		let t = !0;
		return q("outlook.json").then((e) => e.json()).then(async (e) => {
			let r = V();
			if (r) {
				let t = await Y("context.enc", r).catch(() => null);
				if (r !== V()) return;
				t && t.date === e.date && (e = {
					...e,
					...t
				});
			}
			t && n(be(e, W()));
		}).catch(() => {
			t && n(null);
		}), () => {
			t = !1;
		};
	}, [e]), t;
}
// node_modules/react/cjs/react-jsx-runtime.production.js
var Ut = /* @__PURE__ */ o(((e) => {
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
})), Wt = /* @__PURE__ */ o(((e, t) => {
	t.exports = Ut();
})), Gt = [
	"night",
	"privacy",
	"slim",
	"plain",
	"mono",
	"roomy"
], Kt = /* @__PURE__ */ new Set(), qt = "observation.ui.", Jt = (e) => {
	try {
		return localStorage.getItem(qt + e) === "on";
	} catch {
		return !1;
	}
};
function Yt(e, t) {
	document.documentElement.classList.toggle(e, t), e === "night" && document.querySelector("#chart-frame")?.contentDocument?.documentElement.classList.toggle("night", t), Kt.forEach((e) => e());
}
for (let e of Gt) Yt(e, Jt(e));
addEventListener("storage", (e) => {
	for (let t of Gt) e.key && e.key !== qt + t || Yt(t, Jt(t));
});
var Xt = (e) => (Kt.add(e), () => {
	Kt.delete(e);
});
function Zt(e) {
	let t = (0, d.useSyncExternalStore)(Xt, () => document.documentElement.classList.contains(e));
	return [t, () => {
		try {
			localStorage.setItem(qt + e, t ? "off" : "on");
		} catch {}
		Yt(e, !t);
	}];
}
export { xe as $, G as A, et as B, Lt as C, $ as D, Rt as E, Mt as F, Pe as G, rt as H, tt as I, je as J, Fe as K, Ke as L, Tt as M, Ht as N, q as O, Vt as P, Se as Q, nt as R, Ot as S, Y as T, Me as U, V, Ae as W, Te as X, we as Y, Ce as Z, ft as _, Q as a, E as at, Nt as b, jt as c, D as ct, Pt as d, b as dt, ge as et, At as f, u as ft, at as g, zt as h, Ft as i, oe as it, Dt as j, K as k, J as l, C as lt, lt as m, c as mt, Wt as n, k as nt, W as o, se as ot, pt as p, o as pt, ke as q, dt as r, he as rt, mt as s, T as st, Zt as t, le as tt, gt as u, S as ut, It as v, ut as w, Bt as x, kt as y, qe as z };
