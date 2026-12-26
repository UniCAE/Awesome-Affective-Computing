import { $, $$, el, esc, btn, icon, svg, seg } from "./kit.js";
const E = ["neutral", "joy", "sadness", "anger", "fear", "surprise"];
/* speaker, sentence, emotion, accepted causes (first one is the reference), reason */
const D = [
  ["Ana", "The gallery called this morning.", "neutral"],
  ["Ben", "Oh no. Did they cancel the exhibition?", "fear", [1], "Ben fears bad news, and the call is what sets it off."],
  ["Ana", "They want all twelve paintings. All of them!", "joy", [3], "The cause is stated in the same sentence."],
  ["Ben", "You did it!", "joy", [3], "Ben is happy about what Ana has just told him."],
  ["Ana", "The opening is on the fourth.", "neutral"],
  ["Ben", "But I have my final exam on the fourth. I cannot come.", "sadness", [5, 6], "The date is the trigger. The exam explains why it matters."],
  ["Ana", "Well, I told them that you would give the speech.", "neutral"],
  ["Ben", "You did what? Without asking me?", "anger", [7], "The promise made in his name angers him, and not the exam."],
  ["Ana", "I am sorry. I was so happy that I did not think.", "sadness", [8, 7], "Ana reacts to his anger. Her own promise is a defensible second answer."],
  ["Ben", "Oh, great. And now I have to choose.", "anger", [7, 5], "The words are positive and the attitude is not. Alone, this line reads like praise."]
], ALONE = [8, 4, 10];
export const tasks = [
  { t: "Label three sentences without knowing where they come from.", a: "All three allow more than one answer. “You did what?” can be delight, surprise, or anger." },
  { t: "Label the whole dialogue.", a: "The history settles most of the open cases. Recognition in conversation therefore takes the earlier turns and the speakers as input." },
  { t: "Link every emotion to its cause.", a: "Most causes lie in an earlier turn of the other person, and some in the emotional sentence itself. A pair counts only if both ends are right." }
];
export const facts = [
  { id: "5.2.1-2", t: "Emotion recognition in conversation assigns each utterance an emotion, with the dialogue history and the speaker identities as context." },
  { id: "5.2.1-4", t: "The emotion of a turn depends on who speaks and on what was said before." },
  { id: "5.2.3-2", t: "The output of cause analysis is a set of pairs of an emotion utterance and a cause utterance." },
  { id: "5.2.3-9", t: "Text alone misses causes that are seen or heard." }
];
export const note = "We wrote the dialogue and its reference labels. Where a second cause is defensible, it counts as correct. Real corpora have several annotators for each utterance, who often disagree as you may do here.";
export default function (body, api) {
  const alone = {}, lab = {}, cause = {}; let a = 1;
  const label = (host, on, cur) => { const o = el("div", { className: "opts c3" }); E.forEach((e, i) => { const b = btn(`<kbd>${i + 1}</kbd> ${e}`, () => on(e)); b.setAttribute("aria-pressed", cur === e); o.append(b); }); host.append(o); };
  const keys = e => { if (!body.isConnected) return document.removeEventListener("keydown", keys); if (/^[1-6]$/.test(e.key) && !e.target.matches("input,textarea")) { const r = body.getBoundingClientRect(); if (r.bottom > 60 && r.top < innerHeight) $$(".opts .btn", body)[e.key - 1]?.click(); } }; document.addEventListener("keydown", keys);
  function one(i = 0) {
    body.replaceChildren(el("h4", { textContent: `Without context, ${i + 1} of 3` }), el("p", { className: "say", textContent: `“${D[ALONE[i] - 1][1].split("? W")[0].replace(/did what$/, "did what?").split(". And")[0].replace(/great$/, "great.")}”` }), el("p", { className: "sm", textContent: "A single sentence from a conversation. Which emotion does the speaker express?" })); $(".say", body).style.margin = "26px 0 8px"; $(".sm", body).style.marginBottom = "22px"; $(".say", body).style.fontSize = "34px";
    label(body, e => { alone[ALONE[i]] = e; i < 2 ? one(i + 1) : (api.solve(1), dialog()); });
  }
  const row = (n, right, cls = "") => { const [w, t] = D[n - 1]; return el("button", { type: "button", className: `utt ${w === "Ben" ? "b" : ""} ${cls}`, "data-n": n, html: `<span class="wh">${w}</span><span class="tx">${esc(t)}</span><span class="rt">${right || ""}</span>` }); };
  function dialog() {
    const g = el("div", { className: "g2 a" }), L = el("div", { className: "dlg" }), R = el("div", { className: "ctl" }); g.append(L, R); body.replaceChildren(g);
    const draw = () => {
      L.replaceChildren(...D.map((_, i) => { const n = i + 1, r = row(n, lab[n] || "", n === a ? "on" : lab[n] ? "" : "todo"); r.onclick = () => { a = n; draw(); }; return r; })); const left = D.filter((_, i) => !lab[i + 1]).length;
      R.replaceChildren(el("h4", { textContent: `Sentence ${a}, spoken by ${D[a - 1][0]}` }), el("p", { className: "lead", textContent: `“${D[a - 1][1]}”` })); label(R, e => { lab[a] = e; let k = a; do k = k % 10 + 1; while (lab[k] && k !== a); a = k; draw(); if (Object.keys(lab).length === 10) api.solve(2); }, lab[a]);
      const ch = ALONE.filter(n => lab[n] && lab[n] !== alone[n]).length; R.append(left ? el("p", { className: "sm", textContent: `${left} of 10 left. Click a sentence to change its label.` }) : el("div", { className: "ctl", html: `<p>You agree with the reference on <b>${D.filter((d, i) => d[2] === lab[i + 1]).length} of 10</b> sentences. With the dialogue in view, you changed <b>${ch} of the 3</b> labels you had given without it.</p>` }, btn("Now find the causes" + icon("arrow"), causes, "main")));
    }; draw();
  }
  function arcs(host, list) { /* list: [cause, emotion, color, shift] */
    host.links = list; host.ro ??= (() => { const o = new ResizeObserver(() => arcs(host, host.links)); o.observe(host); return o; })(); $(".arcs", host)?.remove(); const h = host.offsetHeight, g = svg("svg", { class: "arcs", viewBox: `0 0 64 ${h}`, width: 64, height: h, "aria-hidden": "true" }), y = n => { const r = $(`[data-n="${n}"]`, host); return r.offsetTop + r.offsetHeight / 2; };
    list.forEach(([c, e, col, dash]) => { const y1 = y(c) + 5, y2 = y(e) - 5, d = 12 + Math.min(44, Math.abs(e - c) * 13); g.append(svg("path", { d: c === e ? `M58 ${y(c) - 9}C28 ${y(c) - 18} 28 ${y(c) + 18} 57 ${y(c) + 9}` : `M58 ${y1}C${58 - d} ${y1} ${58 - d} ${y2} 57 ${y2}`, fill: "none", stroke: col, "stroke-width": 2.2, ...(dash ? { "stroke-dasharray": "2 5", "stroke-linecap": "round" } : {}) }), svg("circle", { cx: 58, cy: c === e ? y(c) - 9 : y1, r: 3.6, fill: col })); }); host.prepend(g);
  }
  function causes() {
    const T = D.map((d, i) => [i + 1, d]).filter(([, d]) => d[3]).map(([n]) => n); let k = 0; const g = el("div", { className: "g2 a" }), L = el("div", { className: "dlg gut" }), R = el("div", { className: "ctl" }); g.append(L, R); body.replaceChildren(g);
    const draw = () => {
      const n = T[k]; L.replaceChildren(...D.map((d, i) => { const m = i + 1, r = row(m, d[3] ? d[2] : "", m === n ? "on" : m > n ? "off" : ""); r.disabled = m > n; r.onclick = () => { cause[n] = m; if (++k < T.length) draw(); else { api.solve(3); done(); } }; return r; })); arcs(L, Object.entries(cause).map(([e, c]) => [c, +e, "var(--p)"]));
      R.replaceChildren(el("h4", { textContent: `Emotion ${k + 1} of ${T.length}` }), el("p", { className: "lead", html: `What causes ${D[n - 1][0]}’s <b>${D[n - 1][2]}</b> in sentence ${n}?` }), el("p", { className: "sm", textContent: "Click the sentence that triggers it. This can be the same sentence. The labels are now those of the reference, so that you and the reference judge the same emotions." }));
    };
    function done() {
      const ok = T.filter(n => D[n - 1][3].includes(cause[n])), show = v => arcs(L, v === "you" ? T.map(n => [cause[n], n, D[n - 1][3].includes(cause[n]) ? "var(--int)" : "var(--acc)", !D[n - 1][3].includes(cause[n])]) : T.map(n => [D[n - 1][3][0], n, "var(--ink-2)"]));
      L.replaceChildren(...D.map((d, i) => row(i + 1, d[3] ? d[2] : ""))); $$("button", L).forEach(b => (b.onclick = () => { const d = D[b.dataset.n - 1]; wh.innerHTML = d[3] ? `<b>${d[2]}, sentence ${b.dataset.n}.</b> ${esc(d[4])}` : "A neutral sentence has no cause to look for."; $$(".on", L).forEach(x => x.classList.remove("on")); b.classList.add("on"); })); const wh = el("p", { textContent: "Click an emotional sentence to read why the reference chose its cause." });
      R.replaceChildren(el("div", { className: "mets", html: `<div><dd>${Math.round(ok.length / T.length * 100)}%</dd><dt>F1 over pairs<small>${ok.length} of ${T.length} pairs correct. You gave one cause per emotion, so precision and recall are equal.</small></dt></div>` }), seg({ label: "Show the links of", options: [["you", "You"], ["ref", "The reference"]], value: "you", on: show }).el, el("p", { className: "sm", textContent: "Green links agree with the reference, dashed red ones do not." }), wh, btn(icon("reset") + "Start over", () => { for (const o of [alone, lab, cause]) for (const q in o) delete o[q]; a = 1; one(); })); show("you");
    }
    draw();
  }
  one();
}
