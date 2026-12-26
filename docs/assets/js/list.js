import { $, $$, store } from "./core.js";
const rd = store.get("read", {}), lb = store.get("labs", {});
$$(".chaps [data-c]").forEach(a => { const n = +a.dataset.n, d = Object.keys(rd).filter(s => s.split(".")[0] === a.dataset.c).length; $("i", a)?.style.setProperty("--w", n ? Math.min(100, d / n * 100) + "%" : "0%"); });
$$(".labs [data-lab]").forEach(a => { const n = Object.keys(lb).filter(k => k.startsWith(a.dataset.lab + ".")).length; if (n) $("small", a).innerHTML += ` <span class="ok">${n} tasks solved</span>`; });
