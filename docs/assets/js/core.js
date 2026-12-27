/* Shared by every page: helpers, cards for works, search, menu. */
export const $ = (s, r = document) => r.querySelector(s);
export const $$ = (s, r = document) => [...r.querySelectorAll(s)];
export const base = document.body.dataset.base || "";
export const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
export const icon = n => `<svg class="ic" aria-hidden="true"><use href="#i-${n}"/></svg>`;
export const el = (tag, props = {}, ...kids) => {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) k === "html" ? (e.innerHTML = v) : k in e && k !== "list" ? (e[k] = v) : e.setAttribute(k, v);
  e.append(...kids);
  return e;
};
export const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
export const css = n => getComputedStyle(document.body).getPropertyValue(n).trim();


let toastT;
export function toast(t) {
  let e = $(".toast") || document.body.appendChild(el("div", { className: "toast", role: "status" }));
  e.textContent = t; e.classList.add("on"); clearTimeout(toastT); toastT = setTimeout(() => e.classList.remove("on"), 2200);
}
export async function copy(t, msg = "Copied") { try { await navigator.clipboard.writeText(t); toast(msg); } catch { toast("Copying is not allowed here"); } }

const cache = {};
export const load = n => (cache[n] ??= fetch(`${base}assets/data/${n}.json${new URL(import.meta.url).search}`).then(r => r.json()));

/* ---- the page of the site that belongs to a section of the survey */
const PAGE = { 2: ["emotion", "Emotion"], 3: ["emotion", "Emotion"], 4: ["emotion", "Emotion"], 5: ["understanding", "Understanding"], 6: ["generation", "Generation"], 7: ["unified", "Unified systems"], 8: ["interaction", "Interaction"], 9: ["use", "In use"], 10: ["use", "In use"] };
export const PAGES = Object.values(PAGE).filter((p, i, a) => a.findIndex(q => q[0] === p[0]) === i);
export const where = s => { const p = PAGE[String(s).split(".")[0]]; return p ? `${base}${p[0]}.html` : `${base}index.html`; };
export const pageName = s => PAGE[String(s).split(".")[0]]?.[1] || "Overview";

/* ---- cards */
let pop, popFor;
export function closePop() { pop?.remove(); popFor?.classList.remove("on"); pop = popFor = null; }
export function openPop(anchor, html, { wide = false } = {}) {
  closePop();
  pop = el("div", { className: "pop" + (wide ? " wide" : ""), role: "dialog", html });
  document.body.append(pop); popFor = anchor; anchor.classList?.add("on");
  const r = anchor.getClientRects?.()[0] || anchor, w = pop.offsetWidth, h = pop.offsetHeight;
  const below = r.bottom + 10 + h < innerHeight || r.top < h + 10;
  pop.style.left = clamp(r.left + scrollX - 18, 14, innerWidth - w - 14) + "px";
  pop.style.top = (below ? r.bottom + 8 : r.top - h - 8) + scrollY + "px";
  return pop;
}
export async function work(k) { return (await load("works")).find(w => w.id === k) || null; }
export function workCard(k, w) {
  return `<div data-work="${k}"><h5>${esc(w.t)}</h5><p class="by">${esc(w.a)}<br>${esc(w.v)}${w.v && !String(w.v).includes(w.y) ? ", " : ""}${String(w.v).includes(w.y) ? "" : w.y}</p>
  <p class="row">${w.u ? `<a href="${esc(w.u)}" target="_blank" rel="noopener">${icon("out")}Paper</a>` : ""}${w.c ? `<a href="${esc(w.c)}" target="_blank" rel="noopener">${icon("out")}Code</a>` : ""}<a href="${base}library.html#w=${k}">${icon("link")}Show in the body</a></p></div>`;
}
document.addEventListener("click", async e => {
  const so = e.target.closest("[data-soon]"); if (so) return toast(so.dataset.soon);
  const b = e.target.closest("[data-works]");
  if (b) { if (popFor === b) return closePop(); const W = await load("works"), ks = b.dataset.works.split(" "); openPop(b, `<div class="multi wl">${ks.map(x => { const [k, n] = x.split("|"), w = W.find(y => y.id === k); return w ? `<a href="${esc(w.u || base + "library.html#w=" + k)}" target="_blank" rel="noopener"><b>${esc(n.replaceAll("_", " "))}</b><span>${esc(w.t)}</span><i>${w.y}</i></a>` : ""; }).join("")}</div>`, { wide: true }); return; }
  if (pop && !pop.contains(e.target) && !popFor?.contains?.(e.target)) closePop();
});
document.addEventListener("keydown", e => { if (e.key === "Escape") closePop(); });

/* ---- search over the works, the datasets and the pages */
let dlg;
const fold = s => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
async function openSearch(q0 = "") {
  closePop();
  if (!dlg) {
    dlg = el("dialog", { className: "palette", html: `<form method="dialog">${icon("search")}<label class="sr" for="pq">Search</label><input id="pq" type="search" autocomplete="off" spellcheck="false" placeholder="Search 726 works and 213 datasets"><button class="icon" value="x" aria-label="Close">${icon("close")}</button></form><div class="res" role="listbox"></div>` });
    document.body.append(dlg);
    dlg.addEventListener("click", e => { if (e.target === dlg) dlg.close(); });
    const inp = $("input", dlg); let t; inp.addEventListener("input", () => { clearTimeout(t); t = setTimeout(() => find(inp.value), 60); });
    dlg.addEventListener("keydown", e => {
      const hs = $$(".hit", dlg), i = hs.findIndex(h => h.ariaSelected === "true");
      if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); const n = hs[clamp(i + (e.key === "ArrowDown" ? 1 : -1), 0, hs.length - 1)]; hs.forEach(h => h.setAttribute("aria-selected", h === n)); n?.scrollIntoView({ block: "nearest" }); }
      if (e.key === "Enter") { e.preventDefault(); (hs[i] || hs[0])?.click(); }
    });
  }
  dlg.showModal(); const inp = $("input", dlg); inp.value = q0 || inp.value; inp.select(); find(inp.value);
}
async function find(q) {
  const res = $(".res", dlg), [ws, ds] = await Promise.all(["works", "datasets"].map(load)), toks = fold(q.trim()).split(/\s+/).filter(Boolean);
  const re = new RegExp("(" + toks.map(t => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|") + ")", "gi"), mk = s => toks.length ? esc(s).replace(re, "<mark>$1</mark>") : esc(s);
  const hit = (u, t, r = "", p = "") => `<a class="hit" role="option" aria-selected="false" href="${/^http/.test(u) ? u : base + u}"><b>${mk(t)}</b><span>${esc(r)}</span>${p ? `<p>${mk(p)}</p>` : ""}</a>`;
  if (!toks.length) { res.innerHTML = `<p class="grp">Pages</p>` + [...PAGES, ["library", "Works"], ["datasets", "Datasets"], ["results", "Results"], ["figures", "Figures"]].map(p => hit(p[0] + ".html", p[1])).join(""); return; }
  const rank = txt => { const f = fold(txt); let s = 0; for (const t of toks) { const i = f.indexOf(t); if (i < 0) return 0; s += 1 + (i === 0 ? 2 : /\W/.test(f[i - 1]) ? 1 : 0) + (new RegExp("(^|\\W)" + t.replace(/\W/g, "\\$&") + "($|\\W)").test(f) ? 1.5 : 0); } return s + 12 / (40 + f.length); };
  const top = (a, f, n) => a.map(x => [f(x), x]).filter(x => x[0] > 0).sort((x, y) => y[0] - x[0]).slice(0, n).map(x => x[1]), G = [];
  const w = top(ws, x => rank(x.t + " " + x.b + " " + x.v + " " + x.y + " " + (x.nm || "")), 12); if (w.length) G.push(["Works", w.map(x => hit(`library.html#w=${x.id}`, x.t, `${x.b}, ${x.y}`))]);
  const d = top(ds, x => rank(x.name + " " + x.task), 6); if (d.length) G.push(["Datasets", d.map(x => hit(`datasets.html#q=${encodeURIComponent(x.name)}`, x.name, x.year, x.task))]);
  res.innerHTML = G.map(([n, h]) => `<p class="grp">${n}</p>${h.join("")}`).join("") || `<p class="none">Nothing found for “${esc(q)}”. Try one word, a method name, or an author.</p>`;
  $(".hit", res)?.setAttribute("aria-selected", "true"); res.scrollTop = 0;
}
document.addEventListener("click", e => { if (e.target.closest("[data-search]")) openSearch(); if (e.target.closest(".palette .hit")) dlg.close(); });
document.addEventListener("keydown", e => { if ((e.key === "/" && !/input|textarea|select/i.test(e.target.tagName) && !e.target.isContentEditable) || (e.key === "k" && (e.metaKey || e.ctrlKey))) { e.preventDefault(); openSearch(); } });

/* ---- menu, bar, things that appear */
const menu = $(".burger");
menu?.addEventListener("click", () => { const n = $(".bar nav"), o = n.classList.toggle("open"); menu.ariaExpanded = o; $(".bar").classList.toggle("mo", o); });
const barEl = $(".bar"), onbar = () => barEl.classList.toggle("on", scrollY > 8); addEventListener("scroll", onbar, { passive: true }); onbar();
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -12% 0px" });
$$(".fade").forEach(e => io.observe(e));
$("[data-copy]")?.addEventListener("click", e => copy($(e.currentTarget.dataset.copy).textContent, "BibTeX copied"));
