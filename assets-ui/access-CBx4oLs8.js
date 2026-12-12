import "./rolldown-runtime-CYdcPHCu.js";
import { P as e, T as t, b as n, o as r, p as i, t as a } from "./jsx-runtime-BrO8z7I2.js";
import { t as o } from "./client-kuQSsi6O.js";
e();
var s = o(), c = a(), l = "desk.lock", u = "desk.remember", d = location.hash.slice(1), f = /^[A-Za-z0-9_-]{43}$/.test(d) ? d : "";
f && history.replaceState(null, "", location.pathname + location.search);
var p = 0;
function m() {
	p++, sessionStorage.removeItem(i);
	for (let e of Object.keys(sessionStorage)) e.startsWith("desk.") && sessionStorage.removeItem(e);
}
function h() {
	m(), document.body.replaceChildren();
	let e = new URL(location.href);
	for (let t of [...e.searchParams.keys()]) t !== "view" && e.searchParams.delete(t);
	location.replace(e.href);
}
function g() {
	localStorage.removeItem(i), localStorage.removeItem(u), localStorage.setItem(l, crypto.randomUUID()), h();
}
function _() {
	try {
		sessionStorage.getItem("desk.epoch") !== (localStorage.getItem(l) || "") && (m(), sessionStorage.setItem("desk.epoch", localStorage.getItem(l) || ""));
		let e = localStorage.getItem(i);
		e && !localStorage.getItem(u) && (sessionStorage.setItem(i, e), localStorage.removeItem(i));
	} catch {}
}
_(), window.addEventListener("storage", (e) => {
	e.key === l || e.key === null ? h() : e.key === "jybd-report-key-v1" && e.newValue && (sessionStorage.removeItem(i), document.getElementById("pair-app") ? location.replace(n + "h/") : location.reload());
});
var v = t();
window.addEventListener("pageshow", (e) => {
	e.persisted && (_(), v !== t() && location.reload());
});
function y(e) {
	sessionStorage.removeItem(i), localStorage.setItem(u, "1"), localStorage.setItem(i, e);
}
function b() {
	return n + "h/?back=" + encodeURIComponent(location.pathname + location.search + location.hash);
}
function x(e, a, o) {
	let d = (0, s.createRoot)(e);
	async function m(e, s, c = !1) {
		let f = p, m;
		try {
			let o = localStorage.getItem(l), d = e.trim();
			if (/^https?:/.test(d) && (d = new URL(d).hash.slice(1)), !/^[A-Za-z0-9_-]{43}$/.test(d)) throw Error();
			let h = a ? await fetch(n + "us/portfolio.enc", { cache: "no-store" }).then((e) => {
				if (!e.ok) throw Error();
				return e.text();
			}) : document.querySelector("#mobile-ciphertext")?.textContent;
			if (m = await r(h?.trim() || "", d), f !== p || o !== localStorage.getItem(l)) return;
			if (c) {
				if (t() !== d) return;
			} else s ? y(d) : (sessionStorage.setItem(i, d), localStorage.removeItem(i), localStorage.removeItem(u));
		} catch {
			f === p && h("未能解锁，请检查密钥、网络和浏览器存储权限后重试。");
			return;
		}
		let g = new URLSearchParams(location.search).get("back");
		if (g) {
			let e = new URL(g, location.origin);
			if (e.origin === location.origin && e.href.startsWith(n) && !e.searchParams.has("back")) {
				location.replace(e.href);
				return;
			}
		}
		d.unmount(), o(m);
	}
	function h(t = "") {
		d.render(/* @__PURE__ */ (0, c.jsxs)("section", {
			className: "ds-panel access-box",
			children: [
				/* @__PURE__ */ (0, c.jsx)("h2", { children: a ? "解锁美股持仓" : "解锁投资观察" }),
				/* @__PURE__ */ (0, c.jsx)("p", { children: "仅在本机解密，默认只在当前标签页保留访问权限。" }),
				/* @__PURE__ */ (0, c.jsx)("input", {
					"aria-label": "解锁链接或访问密钥",
					type: "password",
					autoComplete: "off",
					placeholder: "粘贴解锁链接或访问密钥",
					onKeyDown: (t) => {
						t.key === "Enter" && e.querySelector("button")?.click();
					}
				}),
				/* @__PURE__ */ (0, c.jsxs)("label", { children: [/* @__PURE__ */ (0, c.jsx)("input", { type: "checkbox" }), " 在这台私人设备上记住密钥"] }),
				/* @__PURE__ */ (0, c.jsx)("button", {
					type: "button",
					className: "ds-primary",
					onClick: (t) => {
						let n = e.querySelectorAll("input"), r = n[0].value;
						n[0].value = "", t.currentTarget.disabled = !0, m(r, n[1].checked).finally(() => {
							let t = e.querySelector("button");
							t && (t.disabled = !1);
						});
					},
					children: a ? "打开持仓报告" : "打开报告"
				}),
				/* @__PURE__ */ (0, c.jsx)("a", {
					className: "pair-link",
					href: n + "pair/",
					children: "扫码配对"
				}),
				t && /* @__PURE__ */ (0, c.jsx)("p", {
					role: "alert",
					children: t
				})
			]
		}));
	}
	let g = f || t();
	g ? m(g, !1, !f) : h();
}
export { b as i, g as n, y as r, x as t };
