import { R as e, n as t, r as n, tt as r, w as i } from "./preferences-Zir4t2s2.js";
import { t as a } from "./client-zV2JVBmz.js";
import { c as o, i as s, r as c } from "./nav-BaqNJxr0.js";
import { o as l } from "./monitor-BueMjBJf.js";
r();
var u = a(), d = t();
function f(e) {
	let t = document.createElement("button");
	t.textContent = "加载失败，点此重试", t.onclick = () => location.reload(), e.replaceChildren(t);
}
async function p() {
	if (!await e(i, n)) return;
	document.documentElement.classList.add("space-ready");
	let t = document.querySelector(".site-tabs");
	if (t) {
		let e = document.createElement("div");
		e.className = "navigation-root", t.before(e), (0, u.createRoot)(e).render(/* @__PURE__ */ (0, d.jsx)(c, {})), t.hidden = !0;
	}
	let r = document.querySelector("#map-import");
	r && import("./holdings-app-DD8gKlTy.js").then((e) => e.holdingsApp()).catch(() => f(r));
	let a = document.getElementById("industry-root");
	a && (s ? (document.body.classList.add("ds-home"), (0, u.createRoot)(a).render(/* @__PURE__ */ (0, d.jsx)(l, { home: !0 }))) : (a.textContent = "正在核对行业收盘数据…", import("./industry-view-DWPCFEvW.js").then((e) => e.mount(a)).catch(() => f(a))));
	let p = document.getElementById("us-app");
	p && import("./us-app-DJjF3gCc.js").then(({ USApp: e }) => {
		location.pathname.includes("/us/holdings/") ? o(p, !0, (t) => (0, u.createRoot)(p).render(/* @__PURE__ */ (0, d.jsx)(e, { payload: t }))) : (0, u.createRoot)(p).render(/* @__PURE__ */ (0, d.jsx)(e, {}));
	}).catch(() => f(p));
	let m = document.getElementById("monitor-app");
	m && (0, u.createRoot)(m).render(/* @__PURE__ */ (0, d.jsx)(l, {}));
}
p();
