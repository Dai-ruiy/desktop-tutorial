import "./rolldown-runtime-CYdcPHCu.js";
import { B as e, C as t, c as n, k as r, m as i, n as a, t as o } from "./createLucideIcon-B4jUWaEF.js";
import { t as s } from "./client-CmCJBMeZ.js";
e();
var c = s(), l = a(), u = "desk.lock", d = "desk.remember", f = location.hash.slice(1), p = /^[A-Za-z0-9_-]{43}$/.test(f) ? f : "";
p && history.replaceState(null, "", location.pathname + location.search);
var m = 0;
function h() {
	m++, sessionStorage.removeItem(i);
	for (let e of Object.keys(sessionStorage)) e.startsWith("desk.") && sessionStorage.removeItem(e);
}
function g() {
	h(), document.body.replaceChildren();
	let e = new URL(location.href);
	for (let t of [...e.searchParams.keys()]) t !== "view" && e.searchParams.delete(t);
	location.replace(e.href);
}
function _() {
	localStorage.removeItem(i), localStorage.removeItem(d), localStorage.setItem(u, crypto.randomUUID()), g();
}
function v() {
	try {
		sessionStorage.getItem("desk.epoch") !== (localStorage.getItem(u) || "") && (h(), sessionStorage.setItem("desk.epoch", localStorage.getItem(u) || ""));
		let e = localStorage.getItem(i);
		e && !localStorage.getItem(d) && (sessionStorage.setItem(i, e), localStorage.removeItem(i));
	} catch {}
}
v(), window.addEventListener("storage", (e) => {
	e.key === u || e.key === null ? g() : e.key === "jybd-report-key-v1" && e.newValue && (sessionStorage.removeItem(i), document.getElementById("pair-app") ? location.replace(t + "h/") : location.reload());
});
var y = r();
window.addEventListener("pageshow", (e) => {
	e.persisted && (v(), y !== r() && location.reload());
});
function b(e) {
	sessionStorage.removeItem(i), localStorage.setItem(d, "1"), localStorage.setItem(i, e);
}
function x() {
	return t + "h/?back=" + encodeURIComponent(location.pathname + location.search + location.hash);
}
function S(e, a, o) {
	let s = (0, c.createRoot)(e);
	async function f(e, c, l = !1) {
		let f = m, p;
		try {
			let o = localStorage.getItem(u), s = e.trim();
			if (/^https?:/.test(s) && (s = new URL(s).hash.slice(1)), !/^[A-Za-z0-9_-]{43}$/.test(s)) throw Error();
			let h = a ? await fetch(t + "us/portfolio.enc", { cache: "no-store" }).then((e) => {
				if (!e.ok) throw Error();
				return e.text();
			}) : document.querySelector("#mobile-ciphertext")?.textContent;
			if (p = await n(h?.trim() || "", s), f !== m || o !== localStorage.getItem(u)) return;
			if (l) {
				if (r() !== s) return;
			} else c ? b(s) : (sessionStorage.setItem(i, s), localStorage.removeItem(i), localStorage.removeItem(d));
		} catch {
			f === m && h("未能解锁，请检查密钥、网络和浏览器存储权限后重试。");
			return;
		}
		let g = new URLSearchParams(location.search).get("back");
		if (g) {
			let e = new URL(g, location.origin);
			if (e.origin === location.origin && e.href.startsWith(t) && !e.searchParams.has("back")) {
				location.replace(e.href);
				return;
			}
		}
		s.unmount(), o(p);
	}
	function h(n = "") {
		s.render(/* @__PURE__ */ (0, l.jsxs)("section", {
			className: "ds-panel access-box",
			children: [
				/* @__PURE__ */ (0, l.jsx)("h2", { children: a ? "解锁美股持仓" : "解锁投资观察" }),
				/* @__PURE__ */ (0, l.jsx)("p", { children: "仅在本机解密，默认只在当前标签页保留访问权限。" }),
				/* @__PURE__ */ (0, l.jsx)("input", {
					"aria-label": "解锁链接或访问密钥",
					type: "password",
					autoComplete: "off",
					placeholder: "粘贴解锁链接或访问密钥",
					onKeyDown: (t) => {
						t.key === "Enter" && e.querySelector("button")?.click();
					}
				}),
				/* @__PURE__ */ (0, l.jsxs)("label", { children: [/* @__PURE__ */ (0, l.jsx)("input", { type: "checkbox" }), " 在这台私人设备上记住密钥"] }),
				/* @__PURE__ */ (0, l.jsx)("button", {
					type: "button",
					className: "ds-primary",
					onClick: (t) => {
						let n = e.querySelectorAll("input"), r = n[0].value;
						n[0].value = "", t.currentTarget.disabled = !0, f(r, n[1].checked).finally(() => {
							let t = e.querySelector("button");
							t && (t.disabled = !1);
						});
					},
					children: a ? "打开持仓报告" : "打开报告"
				}),
				/* @__PURE__ */ (0, l.jsx)("a", {
					className: "pair-link",
					href: t + "pair/",
					children: "扫码配对"
				}),
				n && /* @__PURE__ */ (0, l.jsx)("p", {
					role: "alert",
					children: n
				})
			]
		}));
	}
	let g = p || r();
	g ? f(g, !1, !p) : h();
}
// node_modules/lucide-react/dist/esm/icons/smartphone.mjs
var C = {
	name: "smartphone",
	size: 24,
	node: [["rect", {
		width: "14",
		height: "20",
		x: "5",
		y: "2",
		rx: "2",
		ry: "2",
		key: "1yt0o3"
	}], ["path", {
		d: "M12 18h.01",
		key: "mhygvu"
	}]]
};
C.node;
var w = o(C);
export { x as a, b as i, S as n, _ as r, w as t };
