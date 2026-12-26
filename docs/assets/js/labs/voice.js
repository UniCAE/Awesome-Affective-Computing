import { $, $$, el, esc, seg, btn, icon, slider, svg, mean, clamp, store } from "./kit.js";
import { ac, buffer, voice, play, stopAll, shape, waveSVG, head, playing } from "../sound.js";
const NAMES = ["neutral", "joy", "excitement", "relief", "surprise", "worry", "fear", "anger", "sarcasm", "sadness", "fatigue"], D = 4.4, LO = 90, HI = 620;
export const tasks = [
  { t: "Play the neutral and the worried version. Which part of the sentence takes so much longer?", a: "The words take about as long. Most of the extra time is silence: in the worried version, about two thirds of the span from the first to the last sound are pauses." },
  { t: "Order the voices by loudness and look at the two ends of the list.", a: "Fear is the loudest of these recordings and sadness the quietest. Both are unpleasant, so loudness follows arousal more closely than valence." },
  { t: "Draw a contour that turns the neutral statement into a question, and play it.", a: "You changed one number per hundredth of a second and left the words and the speaker as they were. Prosody transfer and expressive synthesis learn to choose such contours." }
];
export const facts = [
  { id: "2.2.2-2", t: "The main cues are prosody (pitch, loudness, tempo, and pauses) and voice quality." },
  { id: "2.2.2-3", t: "In 224 portrayals of 14 emotions by actors, acoustic parameters reflect the intensity of an emotion and also distinguish its valence." },
  { id: "2.2.2-9", t: "GeMAPS selects a small standard set of parameters for pitch, loudness, voice quality, and timing." },
  { id: "6.2", t: "Expressive speech synthesis runs in the other direction, from an emotion to such a contour." }
];
export const note = "All eleven recordings are synthetic speech that was asked for the emotion in its name. The pitch lines and the energy are measured from the audio you hear. Drawn contours are imposed on the recording by pitch-synchronous overlap-add in your browser.";
const semi = (a, b) => 12 * Math.log2(a / b);
function measure(v) {
  const f = v.f.filter(x => x), s = [...f].sort((a, b) => a - b), q = p => s[Math.floor(p * (s.length - 1))] || 1, i0 = v.f.findIndex(x => x), i1 = v.f.findLastIndex(x => x), sg = v.e.slice(i0, i1 + 1), pk = Math.max(...v.e);
  return { d: v.d, hz: Math.exp(mean(f.map(Math.log))), rng: semi(q(.9), q(.1)), pause: sg.filter(e => e < pk - 32).length / sg.length, e: mean(v.e.filter((_, i) => v.f[i])) };
}
/* pitch-synchronous overlap-add: f0 (per 10 ms, 0 = unvoiced) -> target f1, tempo r */
export function psola(buf, f0, f1, r = 1) {
  const x = buf.getChannelData(0), sr = buf.sampleRate, N = x.length, fr = t => clamp(Math.round(t / sr * 100), 0, f0.length - 1), M = [];
  for (let t = Math.round(sr * .005); t < N;) { const p = f0[fr(t)] ? sr / f0[fr(t)] : sr * .008; if (f0[fr(t)]) { let b = t, m = -1; const w = Math.round(p * .3); for (let j = Math.max(0, t - w); j < Math.min(N, t + w); j++) if (Math.abs(x[j]) > m) { m = Math.abs(x[j]); b = j; } if (M.length && b - M.at(-1).t < p * .55) b = t; M.push({ t: b, p }); t = Math.round(b + p); } else { M.push({ t, p }); t = Math.round(t + p); } }
  const L = Math.ceil(N / r), y = new Float32Array(L), W = new Float32Array(L); let k = 0;
  for (let t = M[0].t / r; t < L;) { const s = t * r; while (k < M.length - 1 && Math.abs(M[k + 1].t - s) < Math.abs(M[k].t - s)) k++; const m = M[k], i = fr(s), v = f0[i] && f1[i], p = v ? sr / f1[i] : m.p, w = Math.round(m.p), o = Math.round(t); for (let j = -w; j <= w; j++) { const a = m.t + j, b = o + j; if (a < 0 || a >= N || b < 0 || b >= L) continue; const h = .5 + .5 * Math.cos(Math.PI * j / w); y[b] += x[a] * h; W[b] += h; } t += p; }
  for (let i = 0; i < L; i++) y[i] = W[i] > .3 ? y[i] / W[i] : y[i]; const out = ac().createBuffer(1, L, sr); out.copyToChannel(y, 0); return out;
}
/* energy and pitch of a recording, in the format of the stored clips */
export function analyse(buf) {
  const x = buf.getChannelData(0), sr = buf.sampleRate, H = Math.round(sr / 100), W = Math.round(sr * .036), e = [], f = [], st = Math.max(1, Math.round(sr / 11000));
  for (let t = 0; t + H < x.length; t += H) { let s = 0; for (let j = t; j < t + H; j++) s += x[j] * x[j]; e.push(10 * Math.log10(s / H + 1e-9)); }
  const pk = Math.max(...e);
  for (let n = 0; n < e.length; n++) { const t = n * H; if (e[n] < pk - 26 || t + 2 * W >= x.length) { f.push(0); continue; } let b = 0, bl = 0, e0 = 0; for (let j = 0; j < W; j += st) e0 += x[t + j] ** 2; const C = []; for (let l = Math.round(sr / 480); l < Math.round(sr / 75); l += 2) { let s = 0, e1 = 0; for (let j = 0; j < W; j += st) { s += x[t + j] * x[t + j + l]; e1 += x[t + j + l] ** 2; } const c = s / Math.sqrt(e0 * e1 + 1e-9); C.push([l, c]); if (c > b) { b = c; bl = l; } } const first = C.find((c, i) => c[1] > .9 * b && c[1] >= (C[i + 1]?.[1] ?? 0)); f.push(b > .62 ? sr / (first?.[0] || bl) : 0); }
  for (let i = 1; i < f.length - 1; i++) if (f[i] && !f[i - 1] && !f[i + 1]) f[i] = 0;
  return { d: buf.duration, e: e.map(v => v - pk - 14), f };
}
export default async function (body, api) {
  const V = await voice(), M = Object.fromEntries(NAMES.map(n => [n, measure(V["say-" + n])])); let cur = "neutral", mode = "listen", order = "own"; const heard = new Set();
  const top = el("div", { className: "row" }), main = el("div"); top.style.cssText = "justify-content:space-between;margin-bottom:18px"; body.append(top, main);
  top.append(el("p", { className: "say", textContent: "“It went well. Really.”" }), seg({ options: [["listen", "Listen"], ["draw", "Draw a contour"], ["own", "Use your voice"]], value: "listen", on: v => { mode = v; stopAll(); ({ listen, draw, own })[v](); } }).el);
  const W = 640, H = 150, overlay = (a, b, col = "var(--und)") => { const s = shape(b, W, H, { dur: D, lo: LO, hi: HI }), t = el("div", { html: waveSVG(a, { w: W, h: H, dur: D, color: col, label: "Energy and pitch over time" }) }), A = shape(a, W, H, { dur: D, lo: LO, hi: HI }), g = $("svg", t); $("path", g).setAttribute("d", A.pitch); if (b !== a) g.insertBefore(svg("path", { d: s.pitch, fill: "none", stroke: "var(--ink-3)", "stroke-width": 2, "stroke-dasharray": "1 6", "stroke-linecap": "round" }), $("path", g)); return t; };
  function listen() {
    main.replaceChildren(); const big = el("div", { className: "vbig" }), g = el("div", { className: "g2 a" }), list = el("div", { className: "vox" }), side = el("div", { className: "ctl" }); g.append(list, side);
    const show = () => {
      const v = V["say-" + cur], m = M[cur], n = M.neutral, d = (a, b, u, k = 1) => cur === "neutral" ? "" : `${a - b >= 0 ? "+" : "−"}${Math.abs((a - b) * k).toFixed(u)}`;
      big.replaceChildren(el("div", { className: "top" }, el("h4", { textContent: cur[0].toUpperCase() + cur.slice(1) }), el("span", { className: "lgd", html: `<span><i style="background:var(--und)"></i>${cur}</span>${cur === "neutral" ? "" : `<span><i style="background:repeating-linear-gradient(90deg,var(--ink-3) 0 2px,transparent 2px 5px)"></i>neutral</span>`}` }), btn(icon("play") + "Play", () => say(cur), "small")), overlay(v, V["say-neutral"])); $("h4", big).style.margin = 0;
      side.innerHTML = `<table class="mtab"><thead><tr><th>Measured</th><th>${cur}</th><th>vs. neutral</th></tr></thead><tbody><tr><th>Length, s</th><td>${m.d.toFixed(1)}</td><td>${d(m.d, n.d, 1)}</td></tr><tr><th>Mean pitch, Hz</th><td>${m.hz.toFixed(0)}</td><td>${d(m.hz, n.hz, 0)}</td></tr><tr><th>Pitch range, semitones</th><td>${m.rng.toFixed(0)}</td><td>${d(m.rng, n.rng, 0)}</td></tr><tr><th>Loudness, dB</th><td>${m.e.toFixed(0).replace("-", "−")}</td><td>${d(m.e, n.e, 0)}</td></tr><tr><th>Silence, %</th><td>${(m.pause * 100).toFixed(0)}</td><td>${d(m.pause, n.pause, 0, 100)}</td></tr></tbody></table><p class="sm">Pitch range: from the 10th to the 90th percentile. Loudness: mean over the voiced parts. Silence: share of pauses between the first and the last sound.</p>`;
      side.prepend(ord.el); $$("button", list).forEach(b => b.setAttribute("aria-pressed", b.dataset.n === cur));
    };
    async function say(n) { cur = n; show(); heard.add(n); if (heard.has("neutral") && heard.has("worry")) api.solve(1); await play("say-" + n, { tick: t => head($("svg", big), t, D, W), end: () => head($("svg", big), 9, 1) }); }
    const ord = seg({ label: "Order the voices by", options: [["own", "Name"], ["hz", "Pitch"], ["e", "Loudness"], ["d", "Length"]], value: order, on: v => { order = v; fill(); show(); if (v === "e") api.solve(2); } });
    const fill = () => { list.replaceChildren(...[...NAMES].sort((a, b) => order === "own" ? 0 : M[b][order] - M[a][order]).map(n => { const s = shape(V["say-" + n], 420, 44, { bars: 70, dur: D, lo: LO, hi: HI }); return el("button", { type: "button", "data-n": n, onclick: () => say(n), html: `<b>${n}</b><svg viewBox="0 -3 420 50" preserveAspectRatio="none" aria-hidden="true">${s.bars.filter(b => b.r > .013).map(b => `<line x1="${b.x}" x2="${b.x}" y1="${22 - b.r * 20}" y2="${22 + b.r * 20}" stroke="var(--und)" stroke-width="2.6" opacity=".26"/>`).join("")}<path d="${s.pitch}" fill="none" stroke="var(--und)" stroke-width="2.2" stroke-linejoin="round"/></svg><em>${order === "hz" ? M[n].hz.toFixed(0) + " Hz" : order === "e" ? M[n].e.toFixed(0).replace("-", "−") + " dB" : M[n].d.toFixed(1) + " s"}</em>` }); })); };
    fill(); show(); main.append(big, g);
  }
  function draw() {
    main.replaceChildren(); const v = V["say-neutral"], n = v.f.length, h = 230, w = 640, y = f => h - Math.log2(f / LO) / Math.log2(HI / LO) * h, inv = p => LO * 2 ** ((h - p) / h * Math.log2(HI / LO)), x = i => i / n * w; let T = [...v.f], tempo = 1;
    const g = svg("svg", { viewBox: `0 -8 ${w} ${h + 34}`, class: "drawp", role: "img", "aria-label": "Pitch contour, draw to change it" }); [100, 200, 400].forEach(f => { const t = svg("text", { x: 2, y: y(f) - 5, "font-size": 13.5, "font-family": "var(--sans)" }); t.style.fill = "var(--ink-3)"; t.textContent = f + " Hz"; g.append(svg("line", { x1: 0, x2: w, y1: y(f), y2: y(f), stroke: "var(--rule)" }), t); });
    const s = shape(v, w, h, { bars: 90 }); s.bars.forEach(b => g.append(svg("line", { x1: b.x, x2: b.x, y1: h / 2 - b.r * h * .42, y2: h / 2 + b.r * h * .42, stroke: "var(--und)", "stroke-width": 3.2, opacity: .14, "stroke-linecap": "round" })));
    [["It", .06], ["went", .19], ["well.", .36], ["Really.", .8]].forEach(([t, p]) => { const e = svg("text", { x: p * w, y: h + 20, "font-size": 17, "text-anchor": "middle", "font-family": "var(--serif)", "font-style": "italic" }); e.style.fill = "var(--ink-2)"; e.textContent = t; g.append(e); });
    const line = (F, a) => { let d = "", on = false; F.forEach((f, i) => { if (!f) { on = false; return; } d += `${on ? "L" : "M"}${x(i).toFixed(1)} ${y(f).toFixed(1)}`; on = true; }); return svg("path", { d, fill: "none", "stroke-linecap": "round", "stroke-linejoin": "round", ...a }); };
    const old = line(v.f, { stroke: "var(--ink-3)", "stroke-width": 2, "stroke-dasharray": "1 6" }), lay = svg("g"), ph = svg("line", { y1: -6, y2: h + 2, stroke: "var(--ink)", opacity: 0, "stroke-width": 1.6 }); g.append(old, lay, ph); const paint = () => lay.replaceChildren(line(T, { stroke: "var(--und)", "stroke-width": 4 })); paint();
    let last = null; const at = e => { const r = g.getBoundingClientRect(); return [clamp((e.clientX - r.left) / r.width, 0, .999) * n, clamp((e.clientY - r.top) / r.height * (h + 34) - 8, 4, h - 4)]; };
    const put = e => { const [i, p] = at(e), [i0, p0] = last || [i, p], a = Math.min(i, i0), b = Math.max(i, i0); for (let j = Math.floor(a); j <= Math.ceil(b); j++) if (v.f[j]) T[j] = inv(b === a ? p : p0 + (p - p0) * clamp((j - i0) / (i - i0 || 1), 0, 1)); last = [i, p]; paint(); };
    g.addEventListener("pointerdown", e => { g.setPointerCapture(e.pointerId); last = null; put(e); }); g.addEventListener("pointermove", e => last && put(e)); g.addEventListener("pointerup", () => { last = null; const q = []; T.forEach((f, i) => { if (!f) return q.push(0); const a = []; for (let j = i - 2; j <= i + 2; j++) if (T[j]) a.push(T[j]); q.push(mean(a)); }); T = q; paint(); });
    const vi = v.f.map((f, i) => f ? i : -1).filter(i => i >= 0), base = Math.exp(mean(v.f.filter(f => f).map(Math.log))), preset = k => { T = v.f.map((f, i) => { if (!f) return 0; const p = (vi.indexOf(i)) / vi.length; return clamp(k === "flat" ? base : k === "wide" ? base * (f / base) ** 2.4 * 1.12 : k === "low" ? f * .74 : k === "ask" ? (p > .62 ? f * (1 + 1.5 * ((p - .62) / .38) ** 1.4) : f) : f, LO, HI); }); paint(); };
    async function go() { const o = await buffer("say-neutral"), b = psola(o, v.f, T, tempo), tail = vi.slice(-Math.round(vi.length * .14)), body0 = vi.slice(Math.round(vi.length * .35), Math.round(vi.length * .75)); if (mean(tail.map(i => T[i])) > 1.3 * mean(body0.map(i => T[i]))) api.solve(3); await play(b, { tick: (t, d) => { const X = t / d * w; ph.setAttribute("opacity", t < d ? 1 : 0); ph.setAttribute("x1", X); ph.setAttribute("x2", X); }, end: () => ph.setAttribute("opacity", 0) }); }
    main.append(el("p", { className: "sm", textContent: "Draw over the line. The dotted line is the original contour of the neutral recording, and gaps are sounds without pitch." }), g, el("div", { className: "row" }, btn(icon("play") + "Play your version", go, "main"), btn("Play the original", () => play("say-neutral")), btn(icon("reset") + "Reset", () => preset("")))); $(".row", main).style.margin = "14px 0 18px";
    main.append(el("div", { className: "g2" }, el("div", { className: "sg" }, el("b", { textContent: "Start from" }), el("div", { className: "row" }, ...[["flat", "Monotone"], ["wide", "Wider range"], ["low", "Lower"], ["ask", "Rising end"]].map(([k, t]) => btn(t, () => { preset(k); go(); }, "small")))), slider({ label: "Tempo", min: .6, max: 1.5, step: .05, value: 1, fmt: x => x.toFixed(2) + "×", ends: ["slower", "faster"], on: x => (tempo = x) }).el));
  }
  function own() {
    main.replaceChildren(); let rec = null, buf = null, vv = null; const st = el("p", { className: "sm", role: "status", textContent: "Say “It went well. Really.” in any emotion. The recording stays in the memory of this page and is not sent or saved." }), out = el("div"), b = btn("Record for four seconds", go, "main");
    async function go() {
      stopAll(); let str; try { str = await navigator.mediaDevices.getUserMedia({ audio: true }); } catch { st.textContent = "The browser did not give access to a microphone. The other two parts of the experiment work without it."; return; }
      const c = ac(), src = c.createMediaStreamSource(str), an = c.createAnalyser(); an.fftSize = 2048; src.connect(an); const R = new MediaRecorder(str), parts = []; R.ondataavailable = e => parts.push(e.data); b.disabled = true; R.start(); const t0 = Date.now(), iv = setInterval(() => (b.textContent = `Recording, ${Math.max(0, 4 - (Date.now() - t0) / 1000).toFixed(1)} s`), 100);
      await new Promise(r => setTimeout(r, 4000)); R.stop(); clearInterval(iv); await new Promise(r => (R.onstop = r)); str.getTracks().forEach(t => t.stop()); buf = await c.decodeAudioData(await new Blob(parts).arrayBuffer()); vv = analyse(buf); b.disabled = false; b.textContent = "Record again"; show();
    }
    function show() {
      if (!vv.f.some(x => x)) { st.textContent = "No voice was found in this recording. Try again a little closer to the microphone."; return; } const m = measure(vv), z = NAMES.map(n => { const q = M[n], r = M.neutral; return [n, Math.hypot(semi(q.hz, r.hz) / 6, (q.rng - m.rng) / 6, Math.log2(q.d / 2) - Math.log2(Math.max(.5, m.d * (1 - m.pause)) / 1.6)) + 0]; });
      out.replaceChildren(el("div", { className: "vbig" }, overlay(vv, vv), el("div", { className: "row" }, btn(icon("play") + "Play your voice", () => play(buf, { tick: t => head($("svg", out), t, D, W), end: () => head($("svg", out), 9, 1) }), "small"))), el("dl", { className: "kv", html: `<dt>Mean pitch</dt><dd>${m.hz.toFixed(0)} Hz</dd><dt>Pitch range</dt><dd>${m.rng.toFixed(0)} semitones</dd><dt>Silence</dt><dd>${(m.pause * 100).toFixed(0)}% between the first and the last sound</dd>` })); st.textContent = "Record a second emotion and compare the three numbers. Your mean pitch depends on you far more than on the emotion, which is why recognizers normalize it for each speaker.";
    }
    main.append(st, el("div", { className: "row" }, b), out); $(".row", main).style.margin = "14px 0";
  }
  listen();
}
