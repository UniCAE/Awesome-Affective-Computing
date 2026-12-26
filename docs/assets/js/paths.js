/* Learning paths: steps mark themselves from the reading data, or by hand. */
import { $, $$, el, icon, load, store } from "./core.js";
const ix = await load("index"), leaf = {};
ix.s.forEach(([id]) => { const s = id.split("-")[0]; if (/\./.test(s)) leaf[s] = 1; });
const auto = (k, v) => {
  if (k === "lab") return Object.keys(store.get("labs", {})).filter(x => x.startsWith(v + ".")).length >= 2;
  const r = store.get("read", {}), L = Object.keys(leaf).filter(s => s === v || s.startsWith(v + ".")); return L.length > 0 && L.filter(s => r[s]).length / L.length >= .8;
};
const done = li => store.get("done", {})[`${li.dataset.k}:${li.dataset.v}`] ?? auto(li.dataset.k, li.dataset.v);
function draw() {
  $$(".path").forEach(p => {
    const L = $$("ol > li", p); let n = 0, next = null;
    L.forEach(li => { const d = !!done(li); n += d; if (!d && !next) next = li; li.classList.toggle("ok", d); li.classList.remove("next"); const t = $(".tick", li); t.setAttribute("aria-pressed", d); t.setAttribute("aria-label", d ? "Mark as not done" : "Mark as done"); });
    $("[data-done]", p).textContent = n; p.style.setProperty("--d", n / L.length); if (n && next) next.classList.add("next");
    let g = $(".go", p); if (!g) $(".ph", p).append(g = el("a", { className: "btn main go" })); g.hidden = !next; if (next) { g.href = $("a", next).href; g.textContent = n ? "Continue" : "Start"; }
  });
}
document.addEventListener("click", e => { const t = e.target.closest(".tick"); if (!t) return; const li = t.closest("li"); store.put("done", `${li.dataset.k}:${li.dataset.v}`, done(li) ? 0 : 1); draw(); });
draw(); addEventListener("pageshow", draw); addEventListener("storage", draw);
const nav = el("nav", { className: "pj", "aria-label": "Paths" }); $$(".path").forEach(p => nav.append(el("a", { href: "#" + p.id, textContent: $("h2", p).textContent }))); $(".head").append(nav);
