import { $, el, esc, seg, btn, icon, rng, svg, mean, sleep, calm, store } from "./kit.js";
import { plane, EMO, dist, nearest } from "../plane.js";
const SIT = [
  ["Your best friend calls. The tests came back, and everything is fine.", [[.5, -.3, .5], [.78, .5, .5]]],
  ["A colleague presents your idea in a meeting and does not mention you.", [[-.72, .74, .55], [-.55, -.2, .33], [-.1, .1, .12]]],
  ["Your train is canceled. The next one leaves in two hours.", [[-.55, .5, .42], [-.3, -.42, .3], [.3, -.45, .28]]],
  ["You walk onto a stage in front of three hundred people.", [[-.55, .76, .46], [.6, .8, .54]]],
  ["You lock the apartment in which you grew up, for the last time.", [[-.66, -.38, .55], [.42, -.42, .45]]],
  ["A stranger hands you an umbrella and walks off into the rain.", [[.7, .3, .6], [.15, .7, .4]]]
];
const SET = ["joy", "contentment", "surprise", "fear", "anger", "sadness", "neutral"];
const DOM = { joy: .52, excitement: .42, contentment: .34, relief: .2, relaxed: .3, neutral: 0, surprise: -.18, worry: -.55, fear: -.8, anger: .66, sarcasm: .24, disappointed: -.38, sadness: -.66, fatigue: -.5 };
export const tasks = [
  { t: "Rate three situations and compare yourself with the others.", a: "The ratings scatter although everyone read the same words. Whose emotion a label describes is a decision of the dataset." },
  { t: "Find a situation in which the majority label is wrong for at least half of the raters.", a: "A corpus with one label per sample would store this majority and forget the rest." },
  { t: "Fear and anger nearly touch on this plane. Find the axis that separates them.", a: "Both are unpleasant and excited. Anger comes with a sense of control and fear without it, which is what dominance describes." }
];
export const facts = [
  { id: "2.1.2-9", t: "Russell and Mehrabian use three factors: pleasure, arousal, and dominance." },
  { id: "2.1.2-18", t: "A category occupies a region of the plane, and a pattern of appraisals implies a category." },
  { id: "5.4.3-7", t: "A majority label hides how many annotators disagreed and who they were." },
  { id: "5.4.3-9", t: "On FER+, training on the distribution of ten votes performs better than majority voting." }
];
export const note = "The 24 raters are drawn from two or three groups that we wrote for each situation. The positions of the emotion words, and their dominance above all, are illustrative and not taken from a rating study.";
export default function (body, api) {
  let k = 0, mine = null, view = "all", mode = "rate"; const seen = new Set();
  const R = SIT.map(([, g], i) => { const u = rng(71 + i * 13); return Array.from({ length: 24 }, () => { let r = u(), c = g[0]; for (const x of g) { if (r < x[2]) { c = x; break; } r -= x[2]; } return [Math.max(-.97, Math.min(.97, c[0] + u.n() * .13)), Math.max(-.97, Math.min(.97, c[1] + u.n() * .13))]; }); });
  const lab = R.map(r => r.map(p => nearest(p, SET)[0][0])), maj = lab.map(l => SET.map(e => [e, l.filter(x => x === e).length / l.length]).sort((a, b) => b[1] - a[1]));
  const top = el("div", { className: "row" }), g = el("div", { className: "g2" }), left = el("div"), right = el("div", { className: "ctl" }); top.style.marginBottom = "18px"; g.append(left, right); body.append(top, g);
  top.append(seg({ options: [["rate", "Rate a situation"], ["third", "Look for the missing axis"]], value: "rate", on: v => { mode = v; draw(); } }).el);
  const P = plane(left, { pick(q) { if (mode !== "rate") return; mine = q; seen.add(k); if (seen.size >= 3) api.solve(1); view = "all"; draw(true); } });
  const dots = svg("g"), extra = svg("g"); P.under.append(dots, extra);
  const word = (x, y, t, o = {}) => { const e = svg("text", { x, y, "text-anchor": "middle", "font-size": 15, "font-family": "var(--serif)", "font-style": "italic" }); e.style.fill = o.c || "var(--ink-2)"; if (o.b) e.setAttribute("font-weight", 600); e.textContent = t; return e; };
  const VIEW = seg({ label: "What the dataset stores", options: [["all", "Everything"], ["mean", "Mean"], ["label", "Majority"], ["share", "Shares"]], value: "all", on: v => { view = v; paint(); info(); if (v === "label" && maj[k][0][1] <= .5) api.solve(2); } });
  const box = el("dl", { className: "kv" });
  function paint(first) {
    extra.replaceChildren(); const M = maj[k][0][0], c = [mean(R[k].map(p => p[0])), mean(R[k].map(p => p[1]))];
    if (!dots.childNodes.length) R[k].forEach(p => { const o = svg("circle", { r: 6, cx: P.X(p[0]), cy: P.Y(p[1]), fill: "var(--ink-3)", stroke: "var(--tint)", "stroke-width": 1.5 }); o.style.transition = calm ? "none" : "cx .55s,cy .55s,opacity .4s"; if (first && !calm) { o.style.opacity = 0; setTimeout(() => (o.style.opacity = .75), 30 * dots.childNodes.length); } else o.style.opacity = .75; dots.append(o); });
    [...dots.children].forEach((o, i) => { const p = R[k][i], q = view === "label" ? EMO[M] : view === "share" ? EMO[lab[k][i]] : view === "mean" ? c : p; o.setAttribute("cx", P.X(q[0])); o.setAttribute("cy", P.Y(q[1])); if (!first) o.style.opacity = view === "all" ? .75 : view === "mean" ? .25 : .12; });
    if (view === "mean") extra.append(svg("circle", { cx: P.X(c[0]), cy: P.Y(c[1]), r: 11, fill: "var(--ink)" }));
    if (view === "label") extra.append(svg("circle", { cx: P.X(EMO[M][0]), cy: P.Y(EMO[M][1]), r: 11, fill: "var(--ink)" }), word(P.X(EMO[M][0]), P.Y(EMO[M][1]) - 18, M, { b: 1, c: "var(--ink)" }));
    if (view === "share") maj[k].filter(m => m[1]).forEach(([e, s]) => extra.append(svg("circle", { cx: P.X(EMO[e][0]), cy: P.Y(EMO[e][1]), r: 6 + 30 * Math.sqrt(s), fill: "var(--ink)", opacity: .8 }), word(P.X(EMO[e][0]), P.Y(EMO[e][1]) + 5, Math.round(s * 100) + "%", { c: "var(--paper)", b: 1 }), word(P.X(EMO[e][0]), P.Y(EMO[e][1]) - 12 - 30 * Math.sqrt(s), e)));
    if (mine) P.set(mine);
  }
  function info() {
    const c = [mean(R[k].map(p => p[0])), mean(R[k].map(p => p[1]))], M = maj[k][0], keep = { all: "Everything, for 24 pairs of numbers.", mean: "One pair of numbers. No rater may be near it.", label: "One word. Position, strength, and disagreement are gone.", share: "How the raters divide among seven words." }[view];
    box.innerHTML = `<dt>Your rating</dt><dd>${nearest(mine, SET)[0][0]}, ${dist(mine, c).toFixed(2)} from the mean</dd><dt>Majority</dt><dd>${M[0]}, ${Math.round(M[1] * 100)}% of the raters</dd><dt>What is kept</dt><dd>${keep}</dd>`;
  }
  const names = svg("g"); P.over.append(names); let third = false;
  async function axes() {
    right.replaceChildren(el("p", { className: "lead", textContent: "The same words, seen from another side." }), seg({ label: "Vertical axis", options: [["a", "Arousal"], ["d", "Dominance"]], value: third ? "d" : "a", on: v => { third = v === "d"; place(); if (third) api.solve(3); } }).el, el("p", { className: "sm", textContent: "Arousal says how excited a state is. Dominance says how much control a person feels in it. Two states can agree in the first and differ in the second." }));
    const place = () => { P.axis(...(third ? ["in control", "dominance", "without control"] : ["excited", "arousal", "calm"])); [...names.children].forEach(n => { const e = n.dataset.e, y = third ? DOM[e] : EMO[e][1]; n.style.transform = `translate(${P.X(EMO[e][0])}px,${P.Y(y)}px)`; }); };
    if (!names.childNodes.length) ["fear", "anger", "joy", "contentment", "surprise", "sadness", "fatigue", "neutral", "sarcasm"].forEach(e => { const hot = e === "fear" || e === "anger", n = svg("g", { "data-e": e }, svg("circle", { r: hot ? 6 : 3.5, fill: hot ? "var(--acc)" : "var(--ink-3)" })), t = svg("text", { x: hot && e === "fear" ? 11 : e === "anger" ? 11 : 0, y: hot ? 5 : -8, "text-anchor": hot ? "start" : "middle", "font-size": 15, "font-family": "var(--serif)", "font-weight": hot ? 600 : 400 }); t.style.fill = hot ? "var(--ink)" : "var(--ink-2)"; t.textContent = { disappointed: "disappointment", relaxed: "relaxation" }[e] || e; n.append(t); n.style.transition = calm ? "none" : "transform .9s cubic-bezier(.6,0,.2,1)"; names.append(n); });
    place();
  }
  function draw(first) {
    names.style.display = mode === "third" ? "" : "none"; dots.style.display = extra.style.display = mode === "rate" ? "" : "none";
    if (mode === "third") { P.hide(); P.off(true); axes(); return; }
    P.off(false); P.axis("excited", "arousal", "calm"); right.replaceChildren();
    const s = el("div", { className: "sit" }, el("small", { textContent: `Situation ${k + 1} of ${SIT.length}` }), el("p", { className: "lead", textContent: SIT[k][0] })); s.style.margin = 0; right.append(s);
    if (!mine) { dots.replaceChildren(); extra.replaceChildren(); P.hide(); right.append(el("p", { className: "sm", textContent: "How would you feel? Click the plane to rate it. Further right is more pleasant, further up is more excited." })); }
    else { VIEW.set(view); paint(first); info(); right.append(VIEW.el, box); }
    right.append(el("div", { className: "row" }, btn(`${mine ? "Next situation" : "Skip"}${icon("arrow")}`, () => { k = (k + 1) % SIT.length; mine = null; view = "all"; dots.replaceChildren(); extra.replaceChildren(); draw(); }, mine ? "main" : "")));
  }
  draw();
}
