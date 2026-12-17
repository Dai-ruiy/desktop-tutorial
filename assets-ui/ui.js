import { A as e, W as t, c as n, ct as r, l as i } from "./preferences-DaJMjOKY.js";
import { t as a } from "./client-CckF9edE.js";
import { i as o, r as s, u as c } from "./nav-CdNtt-Gt.js";
import { o as l } from "./monitor-D6U7c1wB.js";
r();
var u = a(), d = n();
function f(e) {
	let t = document.createElement("button");
	t.textContent = "加载失败，点此重试", t.onclick = () => location.reload(), e.replaceChildren(t);
}
async function p() {
	if (!await t(e, i)) return;
	document.documentElement.classList.add("space-ready");
	let n = document.querySelector(".site-tabs");
	if (n) {
		let e = document.createElement("div");
		e.className = "navigation-root", n.before(e), (0, u.createRoot)(e).render(/* @__PURE__ */ (0, d.jsx)(s, {})), n.hidden = !0;
	}
	let r = document.querySelector("#map-import");
	r && import("./holdings-app-D-MeQ7kA.js").then((e) => e.holdingsApp()).catch(() => f(r));
	let a = document.getElementById("industry-root");
	a && (o ? (document.body.classList.add("ds-home"), (0, u.createRoot)(a).render(/* @__PURE__ */ (0, d.jsx)(l, { home: !0 }))) : (a.textContent = "正在核对行业收盘数据…", import("./industry-view-DmqVpu1k.js").then((e) => e.mount(a)).catch(() => f(a))));
	let p = document.getElementById("us-app");
	p && import("./us-app-dkJ2GM1Q.js").then(({ USApp: e }) => {
		location.pathname.includes("/us/holdings/") ? c(p, !0, (t) => (0, u.createRoot)(p).render(/* @__PURE__ */ (0, d.jsx)(e, { payload: t }))) : (0, u.createRoot)(p).render(/* @__PURE__ */ (0, d.jsx)(e, {}));
	}).catch(() => f(p));
	let m = document.getElementById("monitor-app");
	m && (0, u.createRoot)(m).render(/* @__PURE__ */ (0, d.jsx)(l, {}));
}
p();
