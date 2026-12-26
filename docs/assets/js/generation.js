import { $, $$, el, clamp, base, icon } from "./core.js";
import "./hero.js";
import { head, FEEL } from "./gl/head.js";
import { lake, SKY } from "./gl/lake.js";
import { cloud } from "./gl/cloud.js";
import { settings, compose, render } from "./music.js";
import { EMO } from "./plane.js";
import { loop, fit, pad, hue, rgb, lerp, NAME, calm, button, chips, when, step, sleep } from "./ui.js";
import { ac, play, voice, level, stopAll, buffer, psola } from "./sound.js";
import { picture } from "./gl/scene.js";
const st = id => $(`[data-st="${id}"]`), cap = s => s[0].toUpperCase() + s.slice(1);

/* ---- lake: the point sets the sky, the water and the music */
when(st("lake"), async S => {
  const cv = S.appendChild(el("canvas", { className: "bg", ariaLabel: "A lake with a house and a tree whose weather follows the mood", role: "img" })), ov = S.appendChild(el("canvas", { className: "bg nt" })), g = ov.getContext("2d"); let N = [], T = -1, bpm = 100, sound = false, tok = 0, seed = 4, near = 0, G = [];
  const L = await lake(cv, { onframe(t, dt) {
    const d = fit(ov, 1.5), w = ov.width / d, h = ov.height / d; g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, w, h); if (T >= 0) { const b = T / 60 * bpm; while (near < N.length && N[near].t <= b) { const n = N[near++]; if (n.mel) { G.push({ x: .30 + (n.n - 48) / 48 * .55, u: 0, s: n.l }); L.beat = 1; } } }
    /* every note of the melody rises from the water as a light */
    G = G.filter(p => (p.u += dt * .34) < 1); for (const p of G) { const x = p.x * w + Math.sin(p.u * 7 + p.x * 30) * 16, y = h * (.70 - p.u * .48), a = Math.sin(Math.PI * Math.min(1, p.u * 1.1)); const r = 5 + 5 * p.s, q = g.createRadialGradient(x, y, 0, x, y, r * 4.4); q.addColorStop(0, `rgba(255,248,222,${a})`); q.addColorStop(.18, `rgba(255,226,160,${a * .75})`); q.addColorStop(1, "rgba(255,210,130,0)"); g.fillStyle = q; g.fillRect(x - r * 5, y - r * 5, r * 10, r * 10); }
  } });
  const start = async () => { const me = ++tok, q = settings(P.value); N = compose(q, seed).sort((a, b) => a.t - b.t); bpm = q.tempo; near = 0; const b = await render(q, seed); if (me !== tok || !sound) return; await play(b, { tick: t => (T = t), end: () => (T = -1) }); if (me === tok && sound) { seed++; start(); } };
  let user = false; const P = pad(S, { value: [0, 0], names: ["joy", "excitement", "fear", "sadness", "contentment"], on(p, final) { user = true; if (L) L.p = p; if (final && sound) start(); } }); P.el.classList.add("over");
  const b = button("Music on", "sound", () => { sound = !sound; b.innerHTML = icon(sound ? "stop" : "sound") + (sound ? "Music off" : "Music on"); if (sound) start(); else { tok++; stopAll(); } }, "round glass mu"); S.append(b);
  /* a slow tour until somebody takes the point */
  const tour = Object.values(SKY); let i = 0; const go = () => { if (user || !L) return; i = (i + 1) % tour.length; P.set(tour[i]); L.p = tour[i]; }; setTimeout(go, 1600); setInterval(go, 6500);
});

/* ---- noise */
when(st("noise"), async S => {
  const cv = S.appendChild(el("canvas", { className: "bg" })), F = ["joy", "surprise", "sadness", "anger", "fear", "contentment"], C = await cloud(cv, F.map(k => "ex-" + k)); if (!C) return; C.load(); let user = false;
  const r = el("input", { type: "range", min: 0, max: 100, value: 0, ariaLabel: "From noise to picture" }), row = el("div", { className: "nz" }, el("span", { textContent: "noise" }), r, el("span", { textContent: "face" })); S.append(row); r.oninput = () => { user = true; C.speed = .25; C.tn = 1 - r.value / 100; };
  let me = 0; const gen = async k => { const m = ++me; C.speed = .045; C.tn = Math.max(C.n, .93); while (C.n < .82 && m === me) await sleep(30); if (m !== me) return; await C.to("ex-" + k); C.x = 1; C.a = C.b; C.speed = .032; C.tn = 0; };
  C.onframe = () => { if (document.activeElement !== r || !user) r.value = 100 - C.n * 100; }; const ch = chips(S, F.map(k => [k, k]), k => { user = false; r.blur(); touched = true; gen(k); }, "joy"); let touched = false; gen("joy"); let i = 0; const iv = setInterval(() => { if (touched || user) return clearInterval(iv); i = (i + 1) % F.length; ch.set(F[i]); gen(F[i]); }, 8000);
});

/* ---- skin */
when(st("skin"), async S => {
  const cv = S.appendChild(el("canvas", { className: "hd" })), H = await head(cv, { size: 1.12, look: 0 }); if (!H) return; H.feel("contentment"); const M = [["0", "Photo"], ["2", "Points"], ["1", "Mesh"], ["3", "Gaussians"]]; let k = 0, touched = false, d = null, t0 = 0;
  const C = chips(S, M, m => { touched = true; H.show(+m); }, "0"); const next = () => { if (touched) return; k = (k + 1) % 4; C.set(M[k][0]); H.show(+M[k][0]); }; setTimeout(next, 1800); const iv = setInterval(() => touched ? clearInterval(iv) : next(), 4200);
  S.addEventListener("pointerdown", e => { if (e.target.closest("button")) return; d = [e.clientX, e.clientY, H.ty, H.tp]; S.setPointerCapture(e.pointerId); }); S.addEventListener("pointermove", e => { if (d) { H.ty = clamp(d[2] + (e.clientX - d[0]) * .0022, -.42, .42); H.tp = clamp(d[3] + (e.clientY - d[1]) * .0016, -.3, .3); t0 = performance.now(); } }); S.addEventListener("pointerup", () => (d = null)); H.onframe = t => { if (!d && performance.now() - t0 > 2500 && !calm) { H.ty = .24 * Math.sin(t * .55); H.tp = .06 * Math.sin(t * .4); } };
});

/* ---- pitch */
when(st("pitch"), async S => {
  const V = await voice(), v = V["say-neutral"], n = v.f.length, LO = 90, HI = 520, box = S.appendChild(el("div", { className: "dw" })), cv = box.appendChild(el("canvas", { tabIndex: 0, role: "img", ariaLabel: "Melody of the sentence “It went well. Really.” Draw over it to change it." })), g = cv.getContext("2d"), fc = S.appendChild(el("canvas", { className: "hd sm" })), H = await head(fc, { size: 1.08, look: .7 }); let T = [...v.f], Q = [...v.f], ph = -1, last = null, dirty = 0, hand = 0; const vi = v.f.map((f, i) => f ? i : -1).filter(i => i >= 0), base0 = Math.exp(vi.reduce((s, i) => s + Math.log(v.f[i]), 0) / vi.length);
  const Y = (f, h) => h * .86 - Math.log2(f / LO) / Math.log2(HI / LO) * h * .74, inv = (y, h) => LO * 2 ** ((h * .86 - y) / (h * .74) * Math.log2(HI / LO)), WD = [["It", 0], ["went", .07], ["well.", .2], ["Really.", .785]];
  const shape = k => v.f.map((f, i) => { if (!f) return 0; const p = vi.indexOf(i) / vi.length; return clamp(k === "flat" ? base0 : k === "wide" ? base0 * (f / base0) ** 2.6 * 1.15 : k === "ask" ? (p > .6 ? f * (1 + 1.5 * ((p - .6) / .4) ** 1.4) : f) : k === "sigh" ? f * (1.12 - .55 * p) : f, LO, HI); });
  loop(cv, (t, dt) => {
    const d = fit(cv), w = cv.width / d, h = cv.height / d, X = i => i / n * w; Q = Q.map((f, i) => f + (T[i] - f) * step(.22, dt)); g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, w, h); const at = ph < 0 ? -1 : ph / v.d * n;
    const runs = []; for (let i = 0; i < n; i++) if (v.f[i]) { if (!v.f[i - 1]) runs.push([]); runs.at(-1).push(i); }
    for (const r of runs) { const top = [], bot = []; for (const i of r) { const e = 10 ** ((v.e[i] + 19) / 20), nr = at < 0 ? 0 : Math.exp(-(((i - at) / 7) ** 2)), q = (6 + e * h * .10) * (1 + nr * .5), y = Y(Q[i], h) + Math.sin(t * 1.4 + i * .09) * 2; top.push([X(i), y - q]); bot.unshift([X(i), y + q]); } const c0 = Math.min(...r.map(i => Q[i])), c1 = Math.max(...r.map(i => Q[i])), gr = g.createLinearGradient(0, Y(HI, h), 0, Y(LO, h)); gr.addColorStop(0, "rgba(224,112,34,.92)"); gr.addColorStop(.5, "rgba(200,132,60,.85)"); gr.addColorStop(1, "rgba(42,98,163,.88)"); g.fillStyle = gr; g.beginPath(); [...top, ...bot].forEach((p, i) => i ? g.lineTo(...p) : g.moveTo(...p)); g.closePath(); g.shadowColor = "rgba(181,86,29,.28)"; g.shadowBlur = 26; g.shadowOffsetY = 12; g.fill(); g.shadowColor = "transparent"; g.strokeStyle = "rgba(255,255,255,.85)"; g.lineWidth = 2; g.beginPath(); r.forEach((i, j) => { const y = Y(Q[i], h) + Math.sin(t * 1.4 + i * .09) * 2; j ? g.lineTo(X(i), y) : g.moveTo(X(i), y); }); g.stroke(); }
    g.setLineDash([1, 7]); g.lineCap = "round"; g.strokeStyle = "rgba(25,34,44,.4)"; g.lineWidth = 2; g.beginPath(); v.f.forEach((f, i) => { if (!f) return; v.f[i - 1] ? g.lineTo(X(i), Y(f, h)) : g.moveTo(X(i), Y(f, h)); }); g.stroke(); g.setLineDash([]); g.fillStyle = "#4a5562"; g.font = `italic ${w < 600 ? 19 : 26}px "STIX Two Text",serif`; g.textAlign = "left"; WD.forEach(([x, k]) => g.fillText(x, k * w + 6, h - 8)); if (at >= 0) { g.fillStyle = "rgba(25,34,44,.8)"; g.fillRect(X(at), h * .04, 1.5, h * .84); }
    H?.feel([clamp((Math.log2(T.filter(Boolean).reduce((a, b) => a + b, 0) / vi.length / base0)) * 1.2, -.7, .7), clamp((Math.max(...T) / base0 - 1.6) * 1.1, -.5, .8)]);
  });
  const mv = e => { const r = cv.getBoundingClientRect(), i = clamp((e.clientX - r.left) / r.width, 0, .999) * n, y = clamp(e.clientY - r.top, r.height * .12, r.height * .86), [i0, y0] = last || [i, y]; for (let j = Math.floor(Math.min(i, i0)) - 2; j <= Math.max(i, i0) + 2; j++) if (v.f[j]) { const k = i === i0 ? 1 : clamp((j - i0) / (i - i0), 0, 1); T[j] = clamp(inv(y0 + (y - y0) * k, r.height), LO, HI); } last = [i, y]; };
  cv.addEventListener("pointerdown", e => { cv.setPointerCapture(e.pointerId); last = null; mv(e); }); cv.addEventListener("pointermove", e => last && mv(e)); cv.addEventListener("pointerup", () => { last = null; T = T.map((f, i) => { if (!f) return 0; let s = 0, m = 0; for (let j = i - 3; j <= i + 3; j++) if (T[j]) { s += T[j]; m++; } return s / m; }); go(); });
  async function go() { const b = psola(await buffer("say-neutral"), v.f, T); await play(b, { tick: (t, _, an) => { ph = t; if (H) H.open += (level(an) * 3 - H.open) * .4; }, end: () => { ph = -1; if (H) H.open = 0; } }); }
  S.append(el("div", { className: "bar2" }, button("Say it", "play", go, "round main"), ...[["flat", "Monotone"], ["wide", "Lively"], ["ask", "As a question"], ["sigh", "With a sigh"], ["", "Original"]].map(([k, t]) => button(t, "", () => { T = shape(k); go(); }, "round small"))));
});

/* ---- dose: 0, 25, 50, 75, 100 % of three feelings */
when(st("dose"), async S => {
  const K = ["joy", "anger", "sadness"], IM = {}; let k = "joy", x = 0, tx = .5, user = false; const box = S.appendChild(el("div", { className: "ds" })), cv = box.appendChild(el("canvas", { width: 700, height: 700, tabIndex: 0, role: "slider", ariaLabel: "Strength of the feeling" })), g = cv.getContext("2d"), wd = box.appendChild(el("canvas", { className: "wdg" })), lb = box.appendChild(el("b")); const zero = await picture(`${base}assets/img/mix-0.webp`);
  const get = async q => (IM[q] ??= [zero, ...await Promise.all([25, 50, 75, 100].map(p => picture(`${base}assets/img/mix-${q}-${p}.webp`)))]); await get(k); K.forEach(get);
  chips(S, K.map(q => [q, q]), async q => { await get(q); k = q; x = 0; tx = .75; user = true; }, k); const at = e => { const r = box.getBoundingClientRect(); tx = clamp((e.clientX - r.left) / r.width, 0, 1); user = true; }; let d = false; box.addEventListener("pointerdown", e => { d = true; box.setPointerCapture(e.pointerId); at(e); }); box.addEventListener("pointermove", e => (d || e.pointerType === "mouse") && at(e)); box.addEventListener("pointerup", () => (d = false)); cv.addEventListener("keydown", e => { if (/Arrow(L|R)/.test(e.key)) { e.preventDefault(); user = true; tx = clamp(tx + (e.key === "ArrowRight" ? .05 : -.05), 0, 1); } });
  loop(cv, (t, dt) => { if (!user && !calm) tx = .5 - .5 * Math.cos(t * .8); x += (tx - x) * step(.14, dt); const s = x * 4, i = Math.min(3, Math.floor(s)), f = s - i, A = IM[k]; g.globalAlpha = 1; g.drawImage(A[i], 0, 0); g.globalAlpha = f * f * (3 - 2 * f); g.drawImage(A[i + 1], 0, 0); const c = hue(EMO[k]); lb.textContent = `${Math.round(x * 100)}%`; lb.style.left = x * 100 + "%"; const q = fit(wd), w = wd.width / q, h = wd.height / q, w2 = wd.getContext("2d"); w2.setTransform(q, 0, 0, q, 0, 0); w2.clearRect(0, 0, w, h); const tri = a => { w2.beginPath(); w2.moveTo(0, h * .5); w2.lineTo(a * w, h * .5 - a * h * .44); w2.lineTo(a * w, h * .5 + a * h * .44); w2.closePath(); w2.fill(); }; w2.fillStyle = "#e6eaed"; tri(1); w2.fillStyle = rgb(c); tri(x); });
});
