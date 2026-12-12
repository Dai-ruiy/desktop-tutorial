import { n as e } from "./rolldown-runtime-CYdcPHCu.js";
import { L as t } from "./jsx-runtime-BITlOHP3.js";
import { t as n } from "./createLucideIcon-igDCm0sN.js";
// src/preferences.ts
var r = /* @__PURE__ */ e(t()), i = /* @__PURE__ */ new Set(), a = "observation.ui.", o = (e) => {
	try {
		return localStorage.getItem(a + e) === "on";
	} catch {
		return !1;
	}
};
function s(e, t) {
	document.documentElement.classList.toggle(e, t), e === "night" && document.querySelector("#chart-frame")?.contentDocument?.documentElement.classList.toggle("night", t), i.forEach((e) => e());
}
for (let e of ["night", "privacy"]) s(e, o(e));
addEventListener("storage", (e) => {
	for (let t of ["night", "privacy"]) e.key && e.key !== a + t || s(t, o(t));
});
var c = (e) => (i.add(e), () => {
	i.delete(e);
});
function l(e) {
	let t = (0, r.useSyncExternalStore)(c, () => document.documentElement.classList.contains(e));
	return [t, () => {
		try {
			localStorage.setItem(a + e, t ? "off" : "on");
		} catch {}
		s(e, !t);
	}];
}
// node_modules/lucide-react/dist/esm/icons/arrow-up-right.mjs
var u = {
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
u.node;
var d = n(u), f = {
	name: "layout-grid",
	size: 24,
	node: [
		["rect", {
			width: "7",
			height: "7",
			x: "3",
			y: "3",
			rx: "1",
			key: "1g98yp"
		}],
		["rect", {
			width: "7",
			height: "7",
			x: "14",
			y: "3",
			rx: "1",
			key: "6d4xhi"
		}],
		["rect", {
			width: "7",
			height: "7",
			x: "14",
			y: "14",
			rx: "1",
			key: "nxv5o0"
		}],
		["rect", {
			width: "7",
			height: "7",
			x: "3",
			y: "14",
			rx: "1",
			key: "1bb6yr"
		}]
	]
};
f.node;
var p = n(f), m = {
	name: "lock-keyhole",
	size: 24,
	node: [
		["circle", {
			cx: "12",
			cy: "16",
			r: "1",
			key: "1au0dj"
		}],
		["rect", {
			x: "3",
			y: "10",
			width: "18",
			height: "12",
			rx: "2",
			key: "6s8ecr"
		}],
		["path", {
			d: "M7 10V7a5 5 0 0 1 10 0v3",
			key: "1pqi11"
		}]
	]
};
m.node;
var h = n(m);
export { l as i, p as n, d as r, h as t };
