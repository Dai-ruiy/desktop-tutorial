import { N as e, t } from "./jsx-runtime-CgoqkWF3.js";
import { t as n } from "./client-DSNqj2vp.js";
import { t as r } from "./access-CSDUYRDP.js";
import { i } from "./monitor-DQKMUaaD.js";
import { n as a, r as o } from "./nav-C_t4C6vd.js";
e();
var s = n(), c = t();
function l(e) {
	let t = document.createElement("button");
	t.textContent = "加载失败，点此重试", t.onclick = () => location.reload(), e.replaceChildren(t);
}
var u = document.querySelector(".site-tabs");
if (u) {
	let e = document.createElement("div");
	u.before(e), (0, s.createRoot)(e).render(/* @__PURE__ */ (0, c.jsx)(a, {})), u.hidden = !0;
}
var d = document.querySelector("#map-import");
d && import("./holdings-app-A5UueU4N.js").then((e) => e.holdingsApp()).catch(() => l(d));
var f = document.getElementById("industry-root");
f && (o ? (document.body.classList.add("ds-home"), (0, s.createRoot)(f).render(/* @__PURE__ */ (0, c.jsx)(i, { home: !0 }))) : (f.textContent = "正在核对行业收盘数据…", import("./industry-view-DrnY3mtu.js").then((e) => e.mount(f)).catch(() => l(f))));
var p = document.getElementById("us-app");
p && import("./us-app-DiPfTnF7.js").then(({ USApp: e }) => {
	location.pathname.includes("/us/holdings/") ? r(p, !0, (t) => (0, s.createRoot)(p).render(/* @__PURE__ */ (0, c.jsx)(e, { payload: t }))) : (0, s.createRoot)(p).render(/* @__PURE__ */ (0, c.jsx)(e, {}));
}).catch(() => l(p));
var m = document.getElementById("monitor-app");
m && (0, s.createRoot)(m).render(/* @__PURE__ */ (0, c.jsx)(i, {}));
