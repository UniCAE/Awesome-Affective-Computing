import { $, $$, el, seg, btn, icon, rng, store } from "./kit.js";
import { play, stopAll, voice, waveSVG, head } from "../sound.js";
const E = ["neutral", "joy", "sadness", "anger", "fear", "surprise"], SHARE = { neutral: 4, sadness: 3, joy: 2, anger: 1, fear: 1, surprise: 1 }, TXT = { table: "The letter is on the table.", eight: "We leave at eight." };
export const tasks = [
  { t: "Label twelve clips by ear.", a: "The sentences carry no emotion, so everything you used came from the voice." },
  { t: "Play a clip that you confused and listen for what misled you.", a: "Confusions usually join emotions with similar arousal. Loud and fast, or slow and quiet, is heard sooner than pleasant or unpleasant." },
  { t: "Compare yourself with a recognizer that always says neutral.", a: "It reaches 33% accuracy without listening, because neutral is the most frequent class here. Its unweighted recall is 17%, the chance level for six classes. That is why papers report both." }
];
export const facts = [
  { id: "5.1.2", t: "Speech emotion recognition: from acted studio recordings to podcasts, and from hand-crafted features to frozen encoders." },
  { id: "5.1.2-16", t: "On the splits of EmoBox, Whisper reaches an unweighted accuracy of 73.5% for the five classes of IEMOCAP and of 22.2% for the eight classes of MSP-Podcast." },
  { id: "6.6", t: "For generated speech, the same question returns: does a listener hear the emotion that the system was asked for?" }
];
export const note = "The 24 clips are synthetic speech: two neutral sentences, two voices, six requested emotions. A clip counts as correct when your label matches the emotion that was requested, which is itself a claim about the synthesizer. Your answers stay in this browser.";
export default async function (body, api) {
  const V = await voice(); let seed = store.get("ear", 1), Q, A;
  function start() {
    const u = rng(seed * 97 + 5), P = [];
    for (const e of E) P.push(...u.mix(["table-f", "table-m", "eight-f", "eight-m"]).slice(0, SHARE[e]).map(s => ({ id: `q-${s}-${e}`, e, s: s.split("-")[0] }))); Q = u.mix(P); A = []; ask();
  }
  async function hear(q, host) { const s = host && $("svg", host); await play(q.id, s ? { tick: t => head(s, t, 4.2), end: () => head(s, 9, 1) } : {}); }
  function ask() {
    const i = A.length, q = Q[i]; body.replaceChildren(); const w = el("div", { className: "vbig", html: waveSVG(V[q.id], { dur: 4.2, h: 120, pitch: false, label: "Loudness over time" }) }), P = btn(icon("play") + "Play the clip", () => hear(q, w), "main"), o = el("div", { className: "opts c3" });
    E.forEach((e, k) => o.append(btn(`<kbd>${k + 1}</kbd> ${e}`, () => { A.push(e); stopAll(); if (A.length < Q.length) { ask(); hear(Q[A.length], $(".vbig", body)); } else { api.solve(1); seed++; store.set("ear", seed); report(); } })));
    body.append(el("div", { className: "row", html: `<h4 style="margin:0">Clip ${i + 1} of ${Q.length}</h4><span class="dotsrow" style="display:flex;gap:5px;margin-left:auto">${Q.map((_, k) => `<i style="width:9px;height:9px;border-radius:50%;background:${k < i ? "var(--p)" : k === i ? "var(--ink)" : "var(--rule-2)"}"></i>`).join("")}</span>` }), el("p", { className: "say", textContent: `“${TXT[q.s]}”` }), w, el("div", { className: "row" }, P, el("p", { className: "sm", textContent: "What does the speaker express? Keys 1 to 6 work as well, and space plays the clip again." })), o); $$(".row", body).at(-1).style.margin = "0 0 18px"; $(".say", body).style.margin = "8px 0 12px";
  }
  const met = (y, p) => { const n = y.length, acc = y.filter((e, i) => e === p[i]).length / n, rec = [], f = []; for (const e of E) { const t = y.filter(x => x === e).length, c = y.filter((x, i) => x === e && p[i] === e).length, pr = p.filter(x => x === e).length; rec.push(t ? c / t : 0); f.push(c ? 2 * c / (t + pr) * t : 0); } return [acc, rec.reduce((a, b) => a + b) / E.length, f.reduce((a, b) => a + b) / n]; };
  function report() {
    const y = Q.map(q => q.e), sys = { you: A, neutral: y.map(() => "neutral") }; let who = "you"; body.replaceChildren(); const g = el("div", { className: "g2 a" }), L = el("div"), R = el("div", { className: "ctl" }); g.append(L, R); body.append(g);
    const show = () => {
      const p = sys[who], [a, u, f] = met(y, p); L.innerHTML = `<table class="cm"><caption>Rows: requested emotion. Columns: ${who === "you" ? "your answer" : "its answer"}.</caption><thead><tr><th></th>${E.map(e => `<th>${e}</th>`).join("")}</tr></thead><tbody>${E.map(r => { const t = y.filter(x => x === r).length; return `<tr><th>${r}</th>${E.map(c => { const n = y.filter((x, i) => x === r && p[i] === c).length; return `<td><button type="button" data-r="${r}" data-c="${c}" ${n ? "" : "disabled"} style="background:color-mix(in srgb,var(--p) ${Math.round(n / t * 78)}%,var(--tint))${n / t > .55 ? ";color:var(--card)" : ""}" aria-label="${n} clips of ${r} heard as ${c}">${n || ""}</button></td>`; }).join("")}</tr>`; }).join("")}</tbody></table>`;
      $$("button", L).forEach(b => (b.onclick = async () => { const hit = Q.filter((q, i) => q.e === b.dataset.r && p[i] === b.dataset.c); if (who === "you" && (b.dataset.r !== b.dataset.c || A.every((x, i) => x === y[i]))) api.solve(2); for (const q of hit) if (await play(q.id)) return; }));
      R.replaceChildren(seg({ label: "Who answers", options: [["you", "You"], ["neutral", "Always neutral"]], value: who, on: v => { who = v; if (v === "neutral") api.solve(3); show(); } }).el, el("dl", { className: "mets", html: [["Accuracy", a, "share of all clips (WA)"], ["Unweighted recall", u, "mean over the six emotions (UA)"], ["Weighted F1", f, "precision and recall, weighted by class size"]].map(([n, x, t]) => `<div><dd>${Math.round(x * 100)}%</dd><dt>${n}<small>${t}</small></dt></div>`).join("") }), el("p", { className: "sm", textContent: "Click a cell to hear its clips." }), btn("Twelve new clips", start));
    }; show();
  }
  const own = e => { if (!body.isConnected) return document.removeEventListener("keydown", own); if (e.target.matches("input,textarea") || A.length >= Q.length || !body.contains(document.activeElement) && document.activeElement !== document.body) return; const r = body.getBoundingClientRect(); if (r.bottom < 60 || r.top > innerHeight) return; if (/^[1-6]$/.test(e.key)) $$(".opts .btn", body)[e.key - 1]?.click(); else if (e.key === " " && document.activeElement === document.body) { e.preventDefault(); $(".btn.main", body)?.click(); } }; document.addEventListener("keydown", own);
  start();
}
