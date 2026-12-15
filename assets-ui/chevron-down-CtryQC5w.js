import { n as e } from "./rolldown-runtime-CYdcPHCu.js";
import { H as t, t as n } from "./createLucideIcon-D8vWyTnM.js";
// src/preferences.ts
var r = /* @__PURE__ */ e(t()), i = [
	"night",
	"privacy",
	"slim",
	"plain",
	"mono",
	"roomy"
], a = /* @__PURE__ */ new Set(), o = "observation.ui.", s = (e) => {
	try {
		return localStorage.getItem(o + e) === "on";
	} catch {
		return !1;
	}
};
function c(e, t) {
	document.documentElement.classList.toggle(e, t), e === "night" && document.querySelector("#chart-frame")?.contentDocument?.documentElement.classList.toggle("night", t), a.forEach((e) => e());
}
for (let e of i) c(e, s(e));
addEventListener("storage", (e) => {
	for (let t of i) e.key && e.key !== o + t || c(t, s(t));
});
var l = (e) => (a.add(e), () => {
	a.delete(e);
});
function u(e) {
	let t = (0, r.useSyncExternalStore)(l, () => document.documentElement.classList.contains(e));
	return [t, () => {
		try {
			localStorage.setItem(o + e, t ? "off" : "on");
		} catch {}
		c(e, !t);
	}];
}
// node_modules/lucide-react/dist/esm/icons/arrow-up-right.mjs
var d = {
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
d.node;
var f = n(d), p = {
	name: "chevron-down",
	size: 24,
	node: [["path", {
		d: "m6 9 6 6 6-6",
		key: "qrunsl"
	}]]
};
p.node;
var m = n(p);
export { f as n, u as r, m as t };
