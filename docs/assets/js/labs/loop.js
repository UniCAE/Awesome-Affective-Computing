import { $, el, seg, btn, icon, slider, chart, rng, svg, S, clamp, mean, calm } from "./kit.js";
import { plane } from "../plane.js";
export const POL = { none: "No system", cheer: "Always cheerful", mirror: "Mirror the emotion", ack: "Acknowledge, then lift" }, TURNS = 30;
/* one simulated person over thirty turns: err 0..1, delay in turns */
export function person(pol, err, delay, seed) {
  const u = rng(seed), b = [.22, -.12], X = [[.2 + u.n() * .06, -.1 + u.n() * .06]];
  for (let t = 1; t <= TURNS; t++) {
    let [v, a] = X[t - 1]; const p = X[Math.max(0, t - 1 - delay)], z = p.map(c => (1 - err) * c + err * (u() * 2 - 1)), r = [u.n(), u.n()];
    v += .09 * (b[0] - v) + r[0] * .035; a += .08 * (b[1] - a) + r[1] * .035; if (t === 4) { v -= .98; a += .62; } if (t === 18) { v -= .42; a += .3; }
    const low = v < -.12;
    if (pol === "cheer") { v += low ? -.03 : .035; a += low ? .03 : .01; }
    if (pol === "mirror") { const k = .24 * (1 - .85 * err), q = p.map(c => c + err * .5 * (u() * 2 - 1)); v += k * (1.2 * q[0] - v); a += k * (1.1 * q[1] - a); }
    if (pol === "ack") { if (z[0] < -.12) { v += low ? .095 : -.075; a -= low ? .06 : -.02; } else { v += low ? -.12 : .025; } }
    X.push([clamp(v, -1, 1), clamp(a, -1, 1)]);
  } return X;
}
export const group = (pol, err, delay, n = 240) => { const P = Array.from({ length: n }, (_, i) => person(pol, err, delay, 900 + i * 7)); return Array.from({ length: TURNS + 1 }, (_, t) => [mean(P.map(p => p[t][0])), mean(P.map(p => p[t][1]))]); };
export const score = m => mean(m.slice(4).map(p => p[0]));
export const tasks = [
  { t: "Find the policy for which better recognition leads to a worse outcome.", a: "Mirroring. The better the system reads a low mood, the more faithfully it returns it, and the person stays there longer. Recognition helps only as far as the policy uses it well." },
  { t: "Choose “Acknowledge, then lift” and raise the error until the system does no better than none.", a: "Beyond this point the system often cheers up a sad person or comforts a happy one. A system for people should therefore know when it does not know." },
  { t: "Keep recognition perfect and add a delay of four turns.", a: "Every estimate is right and too late. The reply answers a state that the person has already left." }
];
export const facts = [
  { id: "8.4.2-1", t: "After a response, the later behavior of the user is converted into a reward or into a new training example." },
  { id: "8.4.3-1", t: "The object of study is what changes for a person over days to months of use, such as loneliness, emotional dependence, or trust." },
  { id: "8.4.3-15", t: "Participants who chose to use a chatbot more reported slightly worse outcomes on all four measures, whatever their condition." },
  { id: "8.5-21", t: "Controlled studies of four weeks or longer exist for a relational agent, a robot, and a chatbot." }
];
export const note = "Everything here is a simulation with rules that we chose: a mood that drifts back to a baseline, two bad events, and a fixed effect for each kind of reply. It shows what follows from such assumptions. It is no evidence about people, for whom Section 8.4 lists the studies.";
export default function (body, api) {
  let pol = "ack", err = .2, del = 0, run = 0, who = 3, lo = false, hi = false; const memo = {}, G = (p, e, d) => (memo[[p, e.toFixed(2), d]] ??= group(p, e, d));
  const g = el("div", { className: "g2" }), L = el("div", { className: "ctl" }), R = el("div", { className: "ctl" }), low = el("div", { className: "g2" }); low.style.marginTop = "26px"; g.append(L, R); body.append(g, low);
  const P = plane(L, { names: ["joy", "contentment", "relaxed", "sadness", "worry", "fear", "fatigue"], label: "Mood of one simulated person" }); P.off(true); P.el.style.cursor = "default"; const path = svg("g"); P.under.append(path); const cap = el("p", { className: "sm" }); L.append(cap);
  const met = el("div", { className: "mets two" });
  R.append(seg({ label: "How the companion reacts", options: Object.entries(POL), value: pol, on: v => { pol = v; lo = hi = false; upd(); go(); }, grid: true }).el, slider({ label: "Recognition error", min: 0, max: 1, step: .05, value: err, fmt: v => Math.round(v * 100) + "%", ends: ["reads every mood", "guesses"], on: v => { err = v; upd(); } }).el, slider({ label: "Delay", min: 0, max: 6, step: 1, value: 0, fmt: v => v === 1 ? "1 turn" : v + " turns", ends: ["answers at once", "far behind"], on: v => { del = v; upd(); } }).el, met, el("div", { className: "row" }, btn(icon("play") + "Follow one person", go, "main"), btn("Another person", () => { who += 7; go(); })));
  const A = el("div"), B = el("div"); A.append(el("h4", { textContent: "Valence over thirty turns, mean of 240 people" })); B.append(el("h4", { textContent: "Does better recognition help?" })); low.append(A, B); const num = v => (v < 0 ? "−" : "") + Math.abs(v).toFixed(1);
  const C1 = chart(A, { w: 560, h: 280, x: { min: 0, max: 30, ticks: [0, 10, 20, 30], label: "turn" }, y: { min: -.9, max: .5, ticks: [-.8, -.4, 0, .4], label: "valence", fmt: num }, label: "Mean valence over thirty turns with and without the system" }), C2 = chart(B, { w: 560, h: 280, x: { min: 0, max: 100, ticks: [0, 25, 50, 75, 100], label: "recognition error, %" }, y: { min: -.5, max: .05, ticks: [-.4, -.2, 0], label: "mean valence after the event", fmt: v => (v < 0 ? "−" : "") + Math.abs(v).toFixed(2) }, label: "Mean valence against the recognition error for each policy" });
  const back = m => { const k = m.findIndex((p, t) => t > 4 && p[0] > -.12); return k < 0 ? "26+" : k - 4; };
  function upd() {
    const m = G(pol, err, del), n = G("none", 0, 0); C1.draw([{ name: pol === "none" ? "no system" : "with system", color: S[0], pts: m.map((p, t) => [t, p[0]]) }, ...(pol === "none" ? [] : [{ name: "without", color: "var(--ink-3)", dash: 1, pts: n.map((p, t) => [t, p[0]]) }])]);
    const es = [0, .1, .2, .3, .4, .5, .6, .7, .8, .9, 1]; C2.draw([["ack", "acknowledge", S[0]], ["mirror", "mirror", S[1]], ["cheer", "cheerful", S[2]]].map(([p, name, color]) => ({ name, color, pts: es.map(e => [e * 100, score(G(p, e, del))]) })).concat({ name: "no system", color: "var(--ink-3)", dash: 1, pts: es.map(e => [e * 100, score(n)]) }), err * 100);
    const s = score(m), s0 = score(n), d = s - s0; met.innerHTML = `<div><dd>${back(m)}</dd><dt>Turns to recover<small>from the first event to a valence near zero, ${back(n)} without a system</small></dt></div><div><dd>${pol === "none" ? "0" : (d < 0 ? "−" : "+") + Math.abs(d).toFixed(2)}</dd><dt>Mean valence<small>compared with no system</small></dt></div>`;
    if (pol === "mirror") { if (err <= .15) lo = true; if (err >= .6) hi = true; if (lo && hi && !del) api.solve(1); } if (pol === "ack" && del === 0 && err > .3 && d <= .015) api.solve(2); if (pol === "ack" && err <= .05 && del >= 4) api.solve(3); one(TURNS);
  }
  function one(t) { const X = person(pol, err, del, 900 + who); path.replaceChildren(); for (let i = 1; i <= t; i++) path.append(svg("line", { x1: P.X(X[i - 1][0]), y1: P.Y(X[i - 1][1]), x2: P.X(X[i][0]), y2: P.Y(X[i][1]), stroke: "var(--p)", "stroke-width": 2, opacity: .25 + .6 * i / TURNS })); for (let i = 0; i <= t; i++) path.append(svg("circle", { cx: P.X(X[i][0]), cy: P.Y(X[i][1]), r: i === 4 || i === 18 ? 6 : 3, fill: i === 4 || i === 18 ? "var(--acc)" : "var(--p)" })); P.set(X[t]); cap.textContent = t < 4 ? `Turn ${t}. An ordinary day.` : t < 9 ? `Turn ${t}. Bad news arrived at turn 4.` : t >= 18 && t < 23 ? `Turn ${t}. A second setback at turn 18.` : `Turn ${t}. Red points mark the two events.`; }
  async function go() { const me = ++run, t0 = performance.now(); for (;;) { const t = calm ? TURNS : Math.min(TURNS, Math.floor((performance.now() - t0) / 130)); if (me !== run) return; one(t); if (t >= TURNS) return; await new Promise(requestAnimationFrame); } }
  upd(); go();
}
