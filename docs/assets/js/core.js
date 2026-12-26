/* Shared by every page: settings, search, cards for works, figures and terms, saved reading data. */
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

/* ---- saved data: settings, progress, highlights, works, quiz answers, tasks of the experiments */
export const store = {
  read() { try { return JSON.parse(localStorage.cmac || "{}"); } catch { return {}; } },
  get(k, d) { return this.read()[k] ?? d; },
  set(k, v) { const s = this.read(); s[k] = v; try { localStorage.cmac = JSON.stringify(s); } catch { /* private mode */ } document.dispatchEvent(new CustomEvent("store", { detail: k })); },
  put(k, id, v) { const o = this.get(k, {}); v == null ? delete o[id] : (o[id] = v); this.set(k, o); }
};

let toastT;
export function toast(t) {
  let e = $(".toast") || document.body.appendChild(el("div", { className: "toast", role: "status" }));
  e.textContent = t; e.classList.add("on"); clearTimeout(toastT); toastT = setTimeout(() => e.classList.remove("on"), 2200);
}
export async function copy(t, msg = "Copied") { try { await navigator.clipboard.writeText(t); toast(msg); } catch { toast("Copying is not allowed here"); } }

const cache = {};
export const load = n => (cache[n] ??= fetch(`${base}assets/data/${n}.json`).then(r => r.json()));

/* ---- where a sentence, a section, a figure or a table can be found */
export function where(id) {
  const c = String(id).split(/[.-]/)[0];
  if (/^[ft]\d/.test(id) || /^e\d/.test(id)) return null;
  return `${base}read/${c}.html#${/-/.test(id) ? id : /[.]/.test(id) ? "s" + id : ""}`.replace(/#$/, "");
}

/* ---- cards */
let pop, popFor, popT;
export function closePop() { clearTimeout(popT); pop?.remove(); popFor?.classList.remove("on"); pop = popFor = null; }
export function openPop(anchor, html, { wide = false } = {}) {
  closePop();
  pop = el("div", { className: "pop" + (wide ? " wide" : ""), role: "dialog", html });
  document.body.append(pop); popFor = anchor; anchor.classList.add("on");
  const r = anchor.getClientRects()[0] || anchor.getBoundingClientRect(), w = pop.offsetWidth, h = pop.offsetHeight;
  const below = r.bottom + 10 + h < innerHeight || r.top < h + 10;
  pop.style.left = clamp(r.left + scrollX - 18, 14, innerWidth - w - 14) + "px";
  pop.style.top = (below ? r.bottom + 8 : r.top - h - 8) + scrollY + "px";
  pop.addEventListener("mouseenter", () => clearTimeout(popT));
  pop.addEventListener("mouseleave", () => { popT = setTimeout(closePop, 320); });
  return pop;
}
const later = () => { clearTimeout(popT); popT = setTimeout(closePop, 280); };
export const works = (() => { try { return JSON.parse($("#works")?.textContent || "{}"); } catch { return {}; } })();
export async function work(k) { return works[k] || (await load("works")).find(w => w.id === k) || null; }

export function workCard(k, w) {
  const saved = store.get("works", {})[k];
  return `<div data-work="${k}"><h5>${esc(w.t)}</h5><p class="by">${esc(w.a)}<br>${esc(w.v)}${w.v && !String(w.v).includes(w.y) ? ", " : ""}${String(w.v).includes(w.y) ? "" : w.y}</p>
  <p class="row">${w.u ? `<a href="${esc(w.u)}" target="_blank" rel="noopener">${icon("out")}Paper</a>` : ""}${w.c ? `<a href="${esc(w.c)}" target="_blank" rel="noopener">${icon("out")}Code</a>` : ""}<button type="button" data-save="${k}">${icon("mark")}${saved ? "Saved" : "Save"}</button><button type="button" data-said="${k}">In the survey</button></p></div>`;
}
export async function said(k, box) {
  const ix = await load("index"), names = Object.fromEntries(ix.secs.map(s => [s[0], s[1]]));
  const hits = ix.s.filter(s => s[2].includes(k));
  box.innerHTML = hits.length ? hits.map(([id, t]) => `<a href="${where(id)}"><b>${id.split("-")[0]}</b>${esc(t)}</a>`).join("") : `<p style="padding:10px 0" class="by">Cited in a table or a figure only.</p>`;
}
document.addEventListener("click", async e => {
  const s = e.target.closest("[data-save]"), q = e.target.closest("[data-said]");
  if (s) {
    const k = s.dataset.save, on = store.get("works", {})[k];
    if (on) store.put("works", k, null); else { const w = await work(k); store.put("works", k, { t: w.t, b: w.b, y: w.y, v: w.v, u: w.u }); }
    s.innerHTML = icon("mark") + (on ? "Save" : "Saved"); toast(on ? "Removed from your notebook" : "Saved in your notebook");
  }
  if (q) { const d = q.closest("[data-work]"); let b = $(".where", d); if (b) b.remove(); else { b = el("div", { className: "where" }); d.append(b); said(q.dataset.said, b); } }
});

async function showCite(a) {
  const ks = a.dataset.k.split(" "), ws = await Promise.all(ks.map(work));
  openPop(a, `<div class="multi">${ks.map((k, i) => ws[i] ? workCard(k, ws[i]) : "").join("")}</div>`);
}
async function showRef(a) {
  const id = a.dataset.r, ix = await load("index");
  if (/^[ft]/.test(id) && ix.ft[id]) {
    const f = ix.ft[id], url = `${base}read/${f.c}.html#${id}`, fig = id[0] === "f";
    openPop(a, `${fig ? `<a href="${url}"><img src="${base}assets/fig/${f.n}-m.webp" width="${f.w[0]}" height="${f.w[1]}" alt=""></a>` : ""}<h5 style="margin-top:${fig ? 12 : 0}px">${fig ? "Figure" : "Table"} ${f.n}. ${esc(f.t)}</h5><p class="by">${esc(f.x)}${f.x.length > 325 ? "…" : ""}</p><p class="row"><a href="${url}" data-jump="${id}">Go to the ${fig ? "figure" : "table"}</a></p>`, { wide: fig });
  } else if (/^e/.test(id)) {
    const q = document.getElementById(id);
    openPop(a, q ? `<div style="font-size:19px">${q.querySelector("math").outerHTML}</div><p class="row"><a href="#${id}" data-jump="${id}">Go to the equation</a></p>` : `<p>Equation ${id.slice(1)} is in chapter 3.</p><p class="row"><a href="${base}read/3.html#${id}">Go to the equation</a></p>`);
  } else {
    const n = id.slice(1), s = ix.secs.find(x => x[0] === n), c = n.split(".")[0], first = ix.s.filter(x => x[0].startsWith(n + "-")).slice(0, 2).map(x => x[1]).join(" ");
    openPop(a, `<h5>${/\./.test(n) ? n : (/[A-C]/.test(n) ? "Appendix " : "Chapter ") + n} ${esc(s?.[1] || "")}</h5><p class="by">${esc(first)}</p><p class="row"><a href="${base}read/${c}.html${/\./.test(n) ? "#s" + n : ""}" ${document.body.dataset.ch === c ? `data-jump="s${n}"` : ""}>Go there</a></p>`);
  }
}
async function showTerm(a) {
  const g = (await load("gloss")).find(x => x.id === a.dataset.t);
  if (g) openPop(a, `<h5>${esc(g.term)}${g.abbr ? ` (${esc(g.abbr)})` : ""}</h5><p>${esc(g.def)}</p><p class="row"><a href="${where(g.sec)}">Section ${g.sec}</a><a href="${base}glossary.html#${g.id}">Glossary</a></p>`);
}
const kind = t => t.closest?.(".ct a[data-k], .rf[data-r], .tm[data-t]");
const show = a => a.dataset.k ? showCite(a) : a.dataset.r ? showRef(a) : showTerm(a);
if (matchMedia("(hover:hover)").matches) {
  document.addEventListener("mouseover", e => { const a = kind(e.target); if (!a) return; clearTimeout(popT); if (a !== popFor) popT = setTimeout(() => show(a), 190); });
  document.addEventListener("mouseout", e => { if (kind(e.target)) later(); });
}
document.addEventListener("click", e => {
  const a = kind(e.target);
  if (a) { if (document.body.dataset.mode === "text" && a.matches(".tm")) return; e.preventDefault(); clearTimeout(popT); if (popFor !== a) show(a); return; }
  const j = e.target.closest("[data-jump]");
  if (j && document.getElementById(j.dataset.jump)) { e.preventDefault(); closePop(); jump(j.dataset.jump); return; }
  if (pop && !pop.contains(e.target)) closePop();
});
document.addEventListener("keydown", e => {
  if (e.key === "Escape") closePop();
  if ((e.key === "Enter" || e.key === " ") && kind(e.target)) { e.preventDefault(); show(kind(e.target)); }
});
$$(".ct a[data-k], .rf[data-r]").forEach(a => { a.tabIndex = 0; a.setAttribute("role", "button"); });

/* ---- jump inside a page, with a way back */
export function jump(id, back = true) {
  const t = document.getElementById(id); if (!t) return;
  const y = scrollY; history.replaceState(null, "", "#" + id);
  if (document.body.dataset.mode === "brief" && t.matches(".s:not(.key)")) $('[data-mode="guided"]')?.click();
  t.scrollIntoView({ behavior: Math.abs(t.getBoundingClientRect().top) > 6000 ? "auto" : "smooth", block: t.matches(".s") ? "center" : "start" });
  if (t.matches(".s")) flash(t);
  if (back) { $(".backto")?.remove(); const b = el("button", { className: "btn backto", type: "button", html: icon("back") + "Back to where you were" }); b.style.cssText = "position:fixed;left:50%;bottom:24px;transform:translateX(-50%);z-index:70;box-shadow:var(--shadow)"; b.onclick = () => { scrollTo({ top: y, behavior: "smooth" }); b.remove(); }; document.body.append(b); setTimeout(() => b.remove(), 12000); }
}
export function flash(t) { t.classList.add("flash"); setTimeout(() => t.classList.remove("flash"), 2600); }

/* ---- search over the text, the works, the datasets, the terms and the experiments */
let dlg;
const fold = s => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
async function openSearch(q0 = "") {
  closePop();
  if (!dlg) {
    dlg = el("dialog", { className: "palette", html: `<form method="dialog">${icon("search")}<label class="sr" for="pq">Search the survey</label><input id="pq" type="search" autocomplete="off" spellcheck="false" placeholder="Search the text, works, datasets, and terms"><button class="icon" value="x" aria-label="Close">${icon("close")}</button></form><div class="res" role="listbox"></div>` });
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
  const res = $(".res", dlg), [ix, ws, ds, gl] = await Promise.all(["index", "works", "datasets", "gloss"].map(load));
  const toks = fold(q.trim()).split(/\s+/).filter(Boolean);
  if (!toks.length) {
    res.innerHTML = `<p class="grp">Chapters</p>` + ix.secs.filter(s => /^\d+$/.test(s[0])).map(s => hit(`read/${s[0]}.html`, `${s[0]} ${s[1]}`)).join("") + `<p class="grp">Experiments</p>` + ix.labs.map(l => hit(`labs/${l[0]}.html`, l[1], "", l[2])).join("");
    return;
  }
  const re = new RegExp("(" + toks.map(t => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|") + ")", "gi"), mk = s => esc(s).replace(re, "<mark>$1</mark>");
  const rank = (txt, boost = 0) => { const f = fold(txt); let s = boost; for (const t of toks) { const i = f.indexOf(t); if (i < 0) return 0; s += 1 + (i === 0 ? 2 : /\W/.test(f[i - 1]) ? 1 : 0) + (new RegExp("(^|\\W)" + t.replace(/\W/g, "\\$&") + "($|\\W)").test(f) ? 1.5 : 0); } return s + 12 / (40 + f.length); };
  const top = (a, f, n) => a.map(x => [f(x), x]).filter(x => x[0] > 0).sort((x, y) => y[0] - x[0]).slice(0, n).map(x => x[1]);
  function hit(u, t, r = "", p = "") { return `<a class="hit" role="option" aria-selected="false" href="${/^http/.test(u) ? u : base + u}"><b>${toks.length ? mk(t) : esc(t)}</b><span>${esc(r)}</span>${p ? `<p>${toks.length ? mk(p) : esc(p)}</p>` : ""}</a>`; }
  const G = [];
  const g = top(gl, x => rank(x.term + " " + x.abbr + " " + x.also.join(" "), 1), 3); if (g.length) G.push(["Terms", g.map(x => hit(`glossary.html#${x.id}`, x.term + (x.abbr ? ` (${x.abbr})` : ""), "Section " + x.sec, x.def))]);
  const s = top(ix.secs, x => rank(x[0] + " " + x[1], 1), 5); if (s.length) G.push(["Sections", s.map(x => hit(`read/${x[2]}.html${/\./.test(x[0]) ? "#s" + x[0] : ""}`, x[0] + " " + x[1]))]);
  const l = top(ix.labs, x => rank(x[1] + " " + x[2]), 3); if (l.length) G.push(["Experiments", l.map(x => hit(`labs/${x[0]}.html`, x[1], "", x[2]))]);
  const w = top(ws, x => rank(x.t + " " + x.b + " " + x.v + " " + x.y + " " + (x.nm || "")), 7); if (w.length) G.push(["Works", w.map(x => hit(`library.html#w=${x.id}`, x.t, `${x.b}, ${x.y}`))]);
  const d = top(ds, x => rank(x.name + " " + x.task), 4); if (d.length) G.push(["Datasets", d.map(x => hit(`datasets.html#q=${encodeURIComponent(x.name)}`, x.name, x.year, x.task))]);
  const p = top(ix.s, x => rank(x[1]), 12); if (p.length) G.push(["In the text", p.map(x => hit(`read/${x[0].split(/[.-]/)[0]}.html#${x[0]}`, x[0].split("-")[0] + " " + (ix.secs.find(y => y[0] === x[0].split("-")[0])?.[1] || ""), "", x[1]))]);
  res.innerHTML = G.map(([n, h]) => `<p class="grp">${n}</p>${h.join("")}`).join("") || `<p class="none">Nothing found for “${esc(q)}”. Try one word, a method name, or an author.</p>`;
  $(".hit", res)?.setAttribute("aria-selected", "true"); res.scrollTop = 0;
}
document.addEventListener("click", e => {
  if (e.target.closest("[data-search]")) openSearch();
  const h = e.target.closest(".palette .hit");
  if (h) { const u = new URL(h.href); dlg.close(); if (u.pathname === location.pathname && u.hash) { const id = u.hash.slice(1); if (document.getElementById(id)) { e.preventDefault(); jump(id); } } }
});
document.addEventListener("keydown", e => { if ((e.key === "/" && !/input|textarea|select/i.test(e.target.tagName) && !e.target.isContentEditable) || (e.key === "k" && (e.metaKey || e.ctrlKey))) { e.preventDefault(); openSearch(); } });

/* ---- settings and menu */
const bt = $("[data-settings]"), menu = $(".burger");
bt?.addEventListener("click", e => {
  e.stopPropagation(); const o = $(".sets"); if (o) { o.remove(); bt.ariaExpanded = "false"; return; }
  const s = store.read(), seg = (n, v, opts) => `<span class="seg" data-set="${n}">${opts.map(([x, t]) => `<button type="button" value="${x}" aria-pressed="${String(v) === String(x)}">${t}</button>`).join("")}</span>`;
  const b = el("div", { className: "sets", html: `<div class="r">Theme ${seg("theme", s.theme || "", [["", "Day"], ["night", "Night"]])}</div><div class="r">Text size ${seg("fs", s.fs || "1", [[".92", "S"], ["1", "M"], ["1.12", "L"], ["1.25", "XL"]])}</div>` });
  b.addEventListener("click", ev => { ev.stopPropagation(); const x = ev.target.closest("button"); if (!x) return; const n = x.parentNode.dataset.set; store.set(n, x.value); $$("button", x.parentNode).forEach(y => y.setAttribute("aria-pressed", y === x)); apply(); document.dispatchEvent(new Event("theme")); });
  bt.parentNode.style.position = "relative"; bt.parentNode.append(b); bt.ariaExpanded = "true";
});
document.addEventListener("click", () => { $(".sets")?.remove(); if (bt) bt.ariaExpanded = "false"; });
function apply() { const s = store.read(), r = document.documentElement; s.theme ? (r.dataset.theme = s.theme) : delete r.dataset.theme; r.style.setProperty("--fs", s.fs || 1); }
menu?.addEventListener("click", () => { const n = $(".bar nav"), o = n.classList.toggle("open"); menu.ariaExpanded = o; });
const barEl = $(".bar"); addEventListener("scroll", () => barEl.classList.toggle("on", scrollY > 8), { passive: true });

const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px" });
$$(".fade").forEach(e => io.observe(e));
