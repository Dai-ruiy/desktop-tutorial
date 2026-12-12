import { N as e, b as t, o as n, p as r, t as i, w as a } from "./jsx-runtime-CgoqkWF3.js";
import { t as o } from "./client-DSNqj2vp.js";
e();
var s = o(), c = i(), l = "desk.lock", u = "desk.remember", d = location.hash.slice(1), f = /^[A-Za-z0-9_-]{43}$/.test(d) ? d : "";
f && history.replaceState(null, "", location.pathname + location.search);
var p = 0;
function m() {
	p++, sessionStorage.removeItem(r);
	for (let e of Object.keys(sessionStorage)) e.startsWith("desk.") && sessionStorage.removeItem(e);
}
function h() {
	m(), document.body.replaceChildren();
	let e = new URL(location.href);
	for (let t of [...e.searchParams.keys()]) t !== "view" && e.searchParams.delete(t);
	location.replace(e.href);
}
function g() {
	localStorage.removeItem(r), localStorage.removeItem(u), localStorage.setItem(l, crypto.randomUUID()), h();
}
function _() {
	try {
		sessionStorage.getItem("desk.epoch") !== (localStorage.getItem(l) || "") && (m(), sessionStorage.setItem("desk.epoch", localStorage.getItem(l) || ""));
		let e = localStorage.getItem(r);
		e && !localStorage.getItem(u) && (sessionStorage.setItem(r, e), localStorage.removeItem(r));
	} catch {}
}
_(), window.addEventListener("storage", (e) => {
	e.key === l || e.key === null ? h() : e.key === "jybd-report-key-v1" && e.newValue && (sessionStorage.removeItem(r), location.reload());
});
var v = a();
window.addEventListener("pageshow", (e) => {
	e.persisted && (_(), v !== a() && location.reload());
});
function y() {
	return t + "h/?back=" + encodeURIComponent(location.pathname + location.search + location.hash);
}
function b(e, i, o) {
	let l = (0, s.createRoot)(e);
	async function d(e, a) {
		let s = p, c;
		try {
			let o = e.trim();
			if (/^https?:/.test(o) && (o = new URL(o).hash.slice(1)), !/^[A-Za-z0-9_-]{43}$/.test(o)) throw Error();
			let l = i ? await fetch(t + "us/portfolio.enc", { cache: "no-store" }).then((e) => {
				if (!e.ok) throw Error();
				return e.text();
			}) : document.querySelector("#mobile-ciphertext")?.textContent;
			if (c = await n(l?.trim() || "", o), s !== p) return;
			a ? (localStorage.setItem(u, "1"), localStorage.setItem(r, o), sessionStorage.removeItem(r)) : (sessionStorage.setItem(r, o), localStorage.removeItem(r), localStorage.removeItem(u));
		} catch {
			s === p && m("未能解锁，请检查密钥、网络和浏览器存储权限后重试。");
			return;
		}
		let d = new URLSearchParams(location.search).get("back");
		if (d) {
			let e = new URL(d, location.origin);
			if (e.origin === location.origin && e.href.startsWith(t) && !e.searchParams.has("back")) {
				location.replace(e.href);
				return;
			}
		}
		l.unmount(), o(c);
	}
	function m(t = "") {
		l.render(/* @__PURE__ */ (0, c.jsxs)("section", {
			className: "ds-panel access-box",
			children: [
				/* @__PURE__ */ (0, c.jsx)("h2", { children: i ? "解锁美股持仓" : "解锁投资观察" }),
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
						n[0].value = "", t.currentTarget.disabled = !0, d(r, n[1].checked).finally(() => {
							let t = e.querySelector("button");
							t && (t.disabled = !1);
						});
					},
					children: i ? "打开持仓报告" : "打开报告"
				}),
				t && /* @__PURE__ */ (0, c.jsx)("p", {
					role: "alert",
					children: t
				})
			]
		}));
	}
	let h = f || a();
	h ? d(h, !f && localStorage.getItem(u) === "1") : m();
}
export { g as n, y as r, b as t };
