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
	function w(e) {
		var t = {
			"=": "=0",
			":": "=2"
		};
		return "$" + e.replace(/[=:]/g, function(e) {
			return t[e];
		});
	}
	var T = /\/+/g;
	function E(e, t) {
		return typeof e == "object" && e && e.key != null ? w("" + e.key) : t.toString(36);
	}
	function oe(e) {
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
	function D(e, r, i, a, o) {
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
				case d: return c = e._init, D(c(e._payload), r, i, a, o);
			}
		}
		if (c) return o = o(e), c = a === "" ? "." + E(e, 0) : a, ie(o) ? (i = "", c != null && (i = c.replace(T, "$&/") + "/"), D(o, r, i, "", function(e) {
			return e;
		})) : o != null && (C(o) && (o = ae(o, i + (o.key == null || e && e.key === o.key ? "" : ("" + o.key).replace(T, "$&/") + "/") + c)), r.push(o)), 1;
		c = 0;
		var l = a === "" ? "." : a + ":";
		if (ie(e)) for (var u = 0; u < e.length; u++) a = e[u], s = l + E(a, u), c += D(a, r, i, s, o);
		else if (u = ne(e), typeof u == "function") for (e = u.call(e), u = 0; !(a = e.next()).done;) a = a.value, s = l + E(a, u++), c += D(a, r, i, s, o);
		else if (s === "object") {
			if (typeof e.then == "function") return D(oe(e), r, i, a, o);
			throw r = String(e), Error("Objects are not valid as a React child (found: " + (r === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : r) + "). If you meant to render a collection of children, use an array instead.");
		}
		return c;
	}
	function O(e, t, n) {
		if (e == null) return e;
		var r = [], i = 0;
		return D(e, r, "", "", function(e) {
			return t.call(n, e, i++);
		}), r;
	}
	function se(e) {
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
	var ce = typeof reportError == "function" ? reportError : function(e) {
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
			i !== null && i(n, r), typeof r == "object" && r && typeof r.then == "function" && r.then(y, ce);
		} catch (e) {
			ce(e);
		} finally {
			t !== null && n.types !== null && (t.types = n.types), b.T = t;
		}
	}
	function A(e) {
		var t = b.T;
		if (t !== null) {
			var n = t.types;
			n === null ? t.types = [e] : n.indexOf(e) === -1 && n.push(e);
		} else k(A.bind(null, e));
	}
	var le = {
		map: O,
		forEach: function(e, t, n) {
			O(e, function() {
				t.apply(this, arguments);
			}, n);
		},
		count: function(e) {
			var t = 0;
			return O(e, function() {
				t++;
			}), t;
		},
		toArray: function(e) {
			return O(e, function(e) {
				return e;
			}) || [];
		},
		only: function(e) {
			if (!C(e)) throw Error("React.Children.only expected to receive a single React element child.");
			return e;
		}
	};
	e.Activity = ee, e.Children = le, e.Component = g, e.Fragment = r, e.Profiler = a, e.PureComponent = _, e.StrictMode = i, e.Suspense = l, e.ViewTransition = te, e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = b, e.__COMPILER_RUNTIME = {
		__proto__: null,
		c: function(e) {
			return b.H.useMemoCache(e);
		}
	}, e.addTransitionType = A, e.cache = function(e) {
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
			_init: se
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
var C = b(ae), w = (e = /* @__PURE__ */ new Date()) => new Date(e.getTime() + 288e5).toISOString().slice(0, 10), T = (e) => e.endsWith(".HK") ? "HK" : "A";
function E(e) {
	return e.endsWith(".HK") ? "港股" : /^(5|15|16|18)/.test(e) ? "场内 ETF" : /^30/.test(e) ? "创业板" : /^68/.test(e) ? "科创板" : /^(60|00)/.test(e) ? "主板" : "其他";
}
var oe = (e) => (e.getUTCHours() + 8) % 24 * 60 + e.getUTCMinutes(), D = (e) => Number.isInteger(e) && e >= 0 && e < 1440;
function O(e, t, n) {
	for (let r = 1; r <= 15; r++) {
		let i = w(/* @__PURE__ */ new Date(n.getTime() - 864e5 * r)), a = t[e]?.[i];
		if (!D(a)) break;
		if (a > 0) return i;
	}
	return "";
}
function se(e, t, n = /* @__PURE__ */ new Date()) {
	let r = w(n), i = oe(n), a = t[e]?.[r];
	if (!D(a)) return {
		label: "日历待核",
		live: !1,
		expected: ""
	};
	let o = a ? i < 570 ? "盘前" : i >= a ? "已收盘" : i >= (e === "A" ? 690 : 720) && i < 780 ? "午休" : "盘中" : "休市", s = a && i >= a ? r : O(e, t, n);
	return {
		label: o,
		live: o === "盘中",
		expected: s
	};
}
function ce(e, t, n, r = /* @__PURE__ */ new Date()) {
	let i = se(e, t, r), a = i.label === "已收盘" && !!n && n < i.expected && n === O(e, t, r);
	return {
		...i,
		displayDay: a ? n : i.expected,
		pending: a,
		due: a && oe(r) >= 990
	};
}
function k(e, t) {
	let n = (e - t) * 100 / e;
	return n > 0 && n < .05 ? "不足 0.1%" : (Math.round((n + 1e-10) * 10) / 10).toFixed(1) + "%";
}
function A(e, t) {
	if (!Array.isArray(e) || !Array.isArray(t) || e.length !== t.length) return !1;
	let n = new Set(t);
	return n.size === t.length && new Set(e).size === n.size && e.every((e) => n.has(e));
}
function le(e, t) {
	return t.filter((t) => t.industry === e.industry && t.permission === "主板" && t.rank > e.rank).sort((e, t) => e.rank - t.rank);
}
// src/outlook.ts
var ue = [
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
function de(e) {
	try {
		let t = new URL(j(e));
		if (t.protocol === "https:" && !t.username && !t.password) return t.href;
	} catch {}
	return "";
}
function fe(e, t) {
	if (!e || typeof e != "object") return [];
	let n = e, r = j(n.title), i = j(n.detail);
	return !r || !i || n.date !== void 0 && (!M(n.date) || M(n.date) > t) || n.validThrough !== void 0 && !M(n.validThrough) ? [] : [{
		title: r,
		detail: i,
		label: j(n.label),
		date: M(n.date),
		validThrough: M(n.validThrough),
		source: de(n.source)
	}];
}
function pe(e, t) {
	if (!e || typeof e != "object") return null;
	let n = e, r = M(n.date), i = j(n.summary);
	if (!r || r > t || !i || n.validThrough !== void 0 && !M(n.validThrough)) return null;
	let a = ue.flatMap(([e, t]) => {
		let i = n[e], a = Array.isArray(i) ? i.flatMap((e) => fe(e, r)) : [];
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
		source: de(n.source),
		sourceLabel: j(n.sourceLabel),
		validThrough: M(n.validThrough),
		rankingDate: M(n.rankingDate),
		sections: a
	};
}
function me(e, t) {
	return e ? e < t ? e + " 已到期 · 待复核" : e === t ? "今日复核" : e + " 复核" : "复核日待定";
}
// src/access-crypto.ts
var he = "investment-observation/private-space/v1", N = (e) => Uint8Array.from(atob(e), (e) => e.charCodeAt(0)), ge = (e) => btoa(String.fromCharCode(...new Uint8Array(e))), _e = (e) => new TextEncoder().encode(e);
async function ve(e, t) {
	if (t.v !== 1 || t.iterations !== 12e5 || N(t.salt).length !== 24 || N(t.iv).length !== 12 || N(t.wrapped).length !== 48) throw Error("format");
	let n = await crypto.subtle.importKey("raw", _e(e.normalize("NFC")), "PBKDF2", !1, ["deriveKey"]), r = await crypto.subtle.deriveKey({
		name: "PBKDF2",
		iterations: t.iterations,
		hash: "SHA-256",
		salt: N(t.salt)
	}, n, {
		name: "AES-GCM",
		length: 256
	}, !1, ["decrypt"]);
	try {
		return await be(t, r, he);
	} catch {
		throw Error("password");
	}
}
async function ye(e, t, n) {
	let r = crypto.getRandomValues(/* @__PURE__ */ new Uint8Array(12)), i = await crypto.subtle.encrypt({
		name: "AES-GCM",
		iv: r,
		additionalData: _e(n)
	}, t, e);
	return {
		iv: ge(r.buffer),
		wrapped: ge(i)
	};
}
async function be(e, t, n) {
	return crypto.subtle.decrypt({
		name: "AES-GCM",
		iv: N(e.iv),
		additionalData: _e(n)
	}, t, N(e.wrapped));
}
var xe = (e) => {
	if (e.byteLength !== 32) throw Error("length");
	return ge(e).replaceAll("+", "-").replaceAll("/", "_").replace(/=+$/, "");
}, P = "observation.space.v1", F = "desk.lock", I = "observation.public-mode", Se = "jybd-device-access", Ce = typeof BroadcastChannel == "function" ? new BroadcastChannel("observation.access-change") : null, L = "", we = !1, R = "", z = !1, B = () => we ? "" : L, Te = () => we && !!L;
function Ee() {
	try {
		return !!localStorage.getItem(P);
	} catch {
		return !1;
	}
}
var De = () => [
	localStorage.getItem(F),
	localStorage.getItem(I),
	localStorage.getItem(P),
	sessionStorage.getItem(P)
].join("|"), Oe = () => location.origin + "/observation/device/" + (localStorage.getItem(F) || "initial");
async function ke(e) {
	let t = e ? await crypto.subtle.generateKey({
		name: "AES-GCM",
		length: 256
	}, !1, ["encrypt", "decrypt"]) : void 0;
	return new Promise((n, r) => {
		let i = indexedDB.open(Se, 1);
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
function Ae() {
	sessionStorage.removeItem(P);
	for (let e of Object.keys(sessionStorage)) e.startsWith("desk.") && sessionStorage.removeItem(e);
}
function je() {
	return /\/(?:h|us\/holdings)(?:\/|$)|\/mobile-holdings\.html$/.test(location.pathname) || new URLSearchParams(location.search).get("view") === "review";
}
function V(e, t) {
	if (z) return;
	z = !0, L = "", document.body.replaceChildren();
	let n = new URL(location.href);
	if (t && je()) location.replace(e);
	else {
		if (t) {
			let e = n.searchParams.get("view");
			n.search = "", (e === "research" || e === "today") && n.searchParams.set("view", e), n.hash !== "#industry" && (n.hash = ""), history.replaceState(null, "", n.href);
		}
		location.reload();
	}
}
function Me() {
	L = "", z = !0;
	let e = document.createElement("p");
	e.setAttribute("role", "alert"), e.textContent = "浏览器存储受限，无法确认授权已清除。请关闭本站所有标签页，并在浏览器设置中清除本站的访问授权。", document.body.replaceChildren(e);
}
function Ne(e, t) {
	if (L) try {
		t ? localStorage.setItem(I, "1") : localStorage.removeItem(I), V(e, t);
	} catch {
		Pe(e);
	}
}
function Pe(e) {
	L = "", document.body.replaceChildren();
	let t = !1;
	for (let e of [
		() => localStorage.removeItem(P),
		Ae,
		() => localStorage.setItem(F, crypto.randomUUID()),
		() => localStorage.removeItem(I),
		() => indexedDB.deleteDatabase(Se),
		() => Ce?.postMessage("locked")
	]) try {
		e();
	} catch {
		t = !0;
	}
	t ? Me() : V(e, !0);
}
async function Fe(e, t) {
	let n = location.hash, r = /^#(portfolio|events|stock-ranking|valuation-detail|trade-detail|funds|stock-detail|deals|system|map-[a-z-]+)$/.test(n);
	n && n !== "#industry" && !r && history.replaceState(null, "", location.pathname + location.search), Ce?.addEventListener("message", (t) => {
		if (!(t.data !== "locked" || z)) try {
			Ae(), V(e, !0);
		} catch {
			Me();
		}
	});
	try {
		let t = "jybd-report-key-v1";
		if ((localStorage.getItem(t) || sessionStorage.getItem(t)) && (localStorage.removeItem(t), sessionStorage.removeItem(t), localStorage.getItem(P) || localStorage.setItem(F, crypto.randomUUID())), localStorage.removeItem("desk.remember"), !localStorage.getItem("observation.pair-retired")) try {
			indexedDB.deleteDatabase("jybd-device-v1"), localStorage.setItem("observation.pair-retired", "1");
		} catch {}
		localStorage.removeItem("observation.ui.privacy"), document.documentElement.classList.remove("privacy"), sessionStorage.getItem("desk.epoch") !== (localStorage.getItem(F) || "") && (Ae(), sessionStorage.setItem("desk.epoch", localStorage.getItem(F) || "")), R = De();
		let n = () => {
			try {
				R !== De() && V(e, !0);
			} catch {
				L && Me();
			}
		};
		window.addEventListener("storage", n), window.addEventListener("pageshow", n), window.addEventListener("focus", n), document.addEventListener("visibilitychange", n);
		let r = localStorage.getItem(P) || sessionStorage.getItem(P);
		if (r) {
			let e = await ke(!1), t = await be(JSON.parse(r), e, Oe());
			if (n(), z) return !1;
			L = xe(t), we = localStorage.getItem(I) === "1";
		}
	} catch {
		L = "";
	}
	if (!B() && je()) return document.body.replaceChildren(), location.replace(e), !1;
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
async function Ie(e, t, n, r) {
	let i = await fetch(e + "private-access.json", {
		cache: "no-store",
		signal: AbortSignal.any([r, AbortSignal.timeout(15e3)])
	});
	if (!i.ok) throw Error("network");
	let a = await ve(t, await i.json());
	try {
		let t = await ye(a, await ke(!0), Oe());
		if (r.aborted || z) return;
		if (!R || R !== De()) throw Error("storage");
		(n ? localStorage : sessionStorage).setItem(P, JSON.stringify(t)), n ? sessionStorage.removeItem(P) : localStorage.removeItem(P), localStorage.removeItem(I), V(e, !1);
	} catch {
		throw Error("storage");
	}
}
// src/desk-data.ts
var Le = {
	A: {},
	HK: {}
}, H = {
	A: "",
	HK: ""
}, Re = {
	priority: "先看需要复核的",
	entry: "离首笔区间最近",
	watch: "离观察区间最近",
	risk: "持仓风险优先",
	rank: "行业内综合排名"
}, U = () => w();
function W(e) {
	return !e.study || e.study.paused || !(Date.parse(e.study.studyExpiresAt) > Date.now());
}
function G(e) {
	return !e.plan || e.plan.paused || !(Date.parse(e.planExpiresAt || "") > Date.now());
}
async function K(e) {
	let t = await fetch(He + "monitor/" + e, {
		cache: "no-store",
		signal: AbortSignal.timeout(15e3)
	});
	if (!t.ok) throw Error();
	return t;
}
async function ze(e, t, n) {
	let r = await Y("strategies.enc", e);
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
async function Be() {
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
	if (!n || !$(e) || W(e)) return Infinity;
	let [r, i] = t ? [n.entryLow, n.entryHigh] : [n.low, n.high];
	return r == null || i == null ? Infinity : Math.max(0, e.close / i - 1, 1 - e.close / r);
}
function Ve(e) {
	let t = e.study;
	return e.note ? e.note : e.plan ? G(e) ? "持仓待复核" : U() < e.plan.validOn ? "下个有效日复核" : e.plan.priority : $(e) ? !t || W(e) ? "区间待复核" : t.eligible ? e.close < t.low ? "跌破观察下沿" : q(e, !0) === 0 ? "首笔待核" : t.entryLow && e.close < t.entryLow ? "低于首笔 · 先核风险" : q(e, !1) === 0 ? "观察区间内" : q(e, !1) <= .0300001 ? "接近观察位" : "等价格" : t.entryLow === null ? "仅压力测试" : "仅研究" : "收盘待核";
}
var He = new URL(/\/us\/holdings\//.test(location.pathname) ? "../../" : /\/(h|us|monitor|pair)\//.test(location.pathname) ? "../" : "./", location.href).href, Ue = new URLSearchParams(location.search), J = He + "monitor/", We = (e) => J + "?q=" + encodeURIComponent(e);
async function Ge(e, t) {
	let n = (e) => Uint8Array.from(atob(e), (e) => e.charCodeAt(0)), r = n(e.trim()), i = await crypto.subtle.importKey("raw", n(t.replace(/-/g, "+").replace(/_/g, "/")), "AES-GCM", !1, ["decrypt"]);
	return JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({
		name: "AES-GCM",
		iv: r.slice(0, 12)
	}, i, r.slice(12))));
}
var Ke = /* @__PURE__ */ new Map();
async function Y(e, t) {
	let n = (await (await K(e)).text()).trim(), r = Ke.get(e);
	if (r?.raw === n && r.key === t) return r.value;
	let i = await Ge(n, t);
	return B() === t && Ke.set(e, {
		raw: n,
		key: t,
		value: i
	}), i;
}
async function qe(e) {
	let t = await Y("hub.enc", e);
	if (!t.version || !t.stocks?.length || !t.ranks || !A(Object.values(t.ranks).flat(), t.stocks.map((e) => e.symbol)) || t.stocks.some((e) => t.ranks[e.industry]?.[e.rank - 1] !== e.symbol)) throw Error("研究版本");
	return t;
}
var X = {
	rows: [],
	version: "",
	message: "正在核对收盘与区间版本",
	busy: !0
}, Z = /* @__PURE__ */ new Set(), Je = (e) => {
	X = e, Z.forEach((e) => e());
}, Ye, Xe = !1, Ze = () => Ye || (Je({
	...X,
	busy: !0
}), Ye = (async () => {
	try {
		let { rows: e, version: t, sessions: n } = await Be(), r = B(), i, a = "公开研究", o = e, s, c = !1;
		if (r) {
			let [n, l] = await Promise.allSettled([ze(r, t, e), Xe ? qe(r) : Promise.resolve(void 0)]);
			l.status === "fulfilled" && l.value?.version === t && e.every((e) => l.value.stocks.some((t) => t.symbol === e.symbol && t.rank === e.study.rank && t.industry === e.industry)) && (s = l.value), n.status === "fulfilled" ? (o = n.value.rows, i = n.value.recent, a = "持仓已解锁" + (Xe && !s ? " · 研究版本待核" : "")) : (a = /^[A-Za-z0-9_-]{43}$/.test(r) ? "持仓读取失败或版本不符 · 仅展示公开研究" : "授权失效，请锁定后重新解锁", c = !0);
		}
		if (B() === r) {
			Le = n, H = {
				A: "",
				HK: ""
			};
			for (let e of o) {
				let t = T(e.symbol);
				e.tradeDate > H[t] && (H[t] = e.tradeDate);
			}
			Je({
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
		Je({
			rows: [],
			version: "",
			message: "行情加载失败或版本不一致。请重试。",
			busy: !1,
			error: !0
		});
	}
})().finally(() => {
	Ye = void 0;
}), Ye), Qe;
function $e(e) {
	if (Z.add(e), Z.size === 1) {
		let e = () => {
			document.hidden || Ze();
		}, t, n = () => {
			clearTimeout(t), t = window.setTimeout(e, 180);
		}, r = window.setInterval(e, 3e5), i = window.setInterval(() => Je({ ...X }), 15e3);
		window.addEventListener("focus", n), document.addEventListener("visibilitychange", n), Qe = () => {
			clearTimeout(t), clearInterval(r), clearInterval(i), window.removeEventListener("focus", n), document.removeEventListener("visibilitychange", n);
		}, (!X.checked || Date.now() - X.checked > 6e4) && Ze();
	}
	return () => {
		Z.delete(e), Z.size || Qe();
	};
}
var et = () => () => {}, tt = () => X;
function nt(e = !1, t = !0) {
	return e && (Xe = !0), {
		...d.useSyncExternalStore(t ? $e : et, tt),
		refresh: Ze
	};
}
var rt = (e) => se(e, Le);
function Q(e) {
	return (!e.note || e.note === "休市") && e.tradeDate === rt(T(e.symbol)).expected;
}
var it = (e) => ce(e, Le, H[e]), $ = (e) => !e.note && e.close > 0 && Number.isFinite(e.close) && !!e.tradeDate && e.tradeDate === it(T(e.symbol)).displayDay;
function at(e) {
	if (W(e) || !e.study) return "区间待复核";
	if (!$(e)) return e.note || "收盘待核";
	let t = e.study;
	return !t.entryLow || !t.entryHigh ? "仅压力测试" : t.eligible ? e.close < t.entryLow ? "低于下沿 · 核风险" : e.close <= t.entryHigh ? "首笔区间内 · 待核" : "还需回落 " + k(e.close, t.entryHigh) : "仅研究";
}
function ot(e) {
	if (!e.plan || G(e)) return "原计划到期或暂停";
	if (e.note) return e.note;
	if (!Q(e) || e.note) return $(e) ? "等待收盘更新" : "收盘待核";
	if (U() < e.plan.validOn) return e.plan.validOn.slice(5) + " 待复核";
	let t = rt(T(e.symbol));
	return t.live ? Q(e) ? "盘中待核" : "收盘待核" : t.label + " · 待核";
}
var st = (e, t = !1) => q(e, t) === 0, ct = (e) => !!e.study?.eligible && $(e) && !W(e), lt = (e) => ct(e) && !e.plan, ut = (e) => !!e.plan && U() === e.plan.validOn && !G(e) && Q(e) && !e.note, dt = (e) => ut(e) && rt(T(e.symbol)).live;
function ft(e = "") {
	let t = e.match(/(\d+\.?\d*)\s*[–—~-]\s*(\d+\.?\d*)/);
	return t ? [+t[1], +t[2]] : null;
}
var pt = (e) => G(e) ? "已到期或暂停" : dt(e) ? "盘中看提醒" : Q(e) ? "计划日 " + e.plan.validOn.slice(5) : $(e) ? "等待收盘更新" : "收盘待核", mt = (e) => J + "?view=research&q=" + encodeURIComponent(e), ht = (e, t = "") => J + "?sector=" + encodeURIComponent(e) + (t ? "&perm=" + encodeURIComponent(t) : ""), gt = (e) => e ? e.length === 10 ? e : isNaN(Date.parse(e)) ? "待核" : new Intl.DateTimeFormat("zh-CN", {
	timeZone: "Asia/Shanghai",
	month: "2-digit",
	day: "2-digit",
	hour: "2-digit",
	minute: "2-digit",
	hour12: !1
}).format(new Date(e)) : "尚无记录", _t = (e) => (B() ? "desk.v3." : "public.v1.") + e;
function vt(e, t, n) {
	let r = _t(e), [i, a] = d.useState(() => {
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
function yt(e) {
	let [t, n] = d.useState();
	return d.useEffect(() => {
		if (e) return;
		let t = !0;
		return K("outlook.json").then((e) => e.json()).then(async (e) => {
			let r = B();
			if (r) {
				let t = await Y("context.enc", r).catch(() => null);
				if (r !== B()) return;
				t && t.date === e.date && (e = {
					...e,
					...t
				});
			}
			t && n(pe(e, U()));
		}).catch(() => {
			t && n(null);
		}), () => {
			t = !1;
		};
	}, [e]), t;
}
// node_modules/react/cjs/react-jsx-runtime.production.js
var bt = /* @__PURE__ */ o(((e) => {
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
})), xt = /* @__PURE__ */ o(((e, t) => {
	t.exports = bt();
})), St = [
	"night",
	"privacy",
	"slim",
	"plain",
	"mono",
	"roomy"
], Ct = /* @__PURE__ */ new Set(), wt = "observation.ui.", Tt = (e) => {
	try {
		return localStorage.getItem(wt + e) === "on";
	} catch {
		return !1;
	}
};
function Et(e, t) {
	document.documentElement.classList.toggle(e, t), e === "night" && document.querySelector("#chart-frame")?.contentDocument?.documentElement.classList.toggle("night", t), Ct.forEach((e) => e());
}
for (let e of St) Et(e, Tt(e));
addEventListener("storage", (e) => {
	for (let t of St) e.key && e.key !== wt + t || Et(t, Tt(t));
});
var Dt = (e) => (Ct.add(e), () => {
	Ct.delete(e);
});
function Ot(e) {
	let t = (0, d.useSyncExternalStore)(Dt, () => document.documentElement.classList.contains(e));
	return [t, () => {
		try {
			localStorage.setItem(wt + e, t ? "off" : "on");
		} catch {}
		Et(e, !t);
	}];
}
export { c as $, W as A, Ne as B, mt as C, $ as D, ht as E, lt as F, E as G, Ie as H, Pe as I, C as J, T as K, Te as L, nt as M, yt as N, K as O, vt as P, o as Q, Fe as R, at as S, Y as T, me as U, B as V, le as W, b as X, S as Y, u as Z, J as _, Q as a, ut as b, ct as c, dt as d, st as f, Re as g, gt as h, ft as i, it as j, G as k, q as l, Ve as m, xt as n, U as o, We as p, k as q, Ue as r, Ge as s, Ot as t, qe as u, pt as v, He as w, _t as x, ot as y, Ee as z };
