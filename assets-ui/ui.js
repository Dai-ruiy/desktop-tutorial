import "./rolldown-runtime-CYdcPHCu.js";
import { R as e, t } from "./jsx-runtime-BInieH1z.js";
import { t as n } from "./client-BLPMXeb6.js";
import { t as r } from "./access-ClxWX1Un.js";
import { o as i } from "./monitor-CmhP0_Vb.js";
import { n as a, r as o } from "./nav-DKqzZygC.js";
e();
var s = n(), c = t();
function l(e) {
	let t = document.createElement("button");
	t.textContent = "加载失败，点此重试", t.onclick = () => location.reload(), e.replaceChildren(t);
}
var u = document.getElementById("pair-app");
if (u) {
	window.addEventListener("hashchange", () => {
		location.hash && location.reload();
	});
	let e = location.hash.slice(1);
	e && history.replaceState(null, "", location.pathname), import("./pairing-CZpVOcm9.js").then((t) => t.mount(u, e)).catch(() => l(u));
}
var d = document.querySelector(".site-tabs");
if (d) {
	let e = document.createElement("div");
	e.className = "navigation-root", d.before(e), (0, s.createRoot)(e).render(/* @__PURE__ */ (0, c.jsx)(a, {})), d.hidden = !0;
}
var f = document.querySelector("#map-import");
f && import("./holdings-app-BWiORVBe.js").then((e) => e.holdingsApp()).catch(() => l(f));
var p = document.getElementById("industry-root");
p && (o ? (document.body.classList.add("ds-home"), (0, s.createRoot)(p).render(/* @__PURE__ */ (0, c.jsx)(i, { home: !0 }))) : (p.textContent = "正在核对行业收盘数据…", import("./industry-view-DlC2P_6A.js").then((e) => e.mount(p)).catch(() => l(p))));
var m = document.getElementById("us-app");
m && import("./us-app-B0HAKHSK.js").then(({ USApp: e }) => {
	location.pathname.includes("/us/holdings/") ? r(m, !0, (t) => (0, s.createRoot)(m).render(/* @__PURE__ */ (0, c.jsx)(e, { payload: t }))) : (0, s.createRoot)(m).render(/* @__PURE__ */ (0, c.jsx)(e, {}));
}).catch(() => l(m));
var h = document.getElementById("monitor-app");
h && (0, s.createRoot)(h).render(/* @__PURE__ */ (0, c.jsx)(i, {}));
