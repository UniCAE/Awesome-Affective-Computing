/* Sound: one shared audio context, cached clips, one clip at a time. */
import { base, load } from "./core.js";
let ctx, cur;
export function ac() { ctx ??= new (window.AudioContext || window.webkitAudioContext)(); if (ctx.state === "suspended") ctx.resume(); return ctx; }
const bufs = {};
export const buffer = id => (bufs[id] ??= fetch(`${base}assets/audio/${id}.mp3`).then(r => r.arrayBuffer()).then(b => ac().decodeAudioData(b)));
/* short islands of pitch far from the median are tracking errors */
const tidy = v => { const s = v.f.filter(Boolean).sort((a, b) => a - b), m = s[s.length >> 1]; for (let i = 0; i < v.f.length;) { let j = i, t = 0; while (j < v.f.length && !!v.f[j] === !!v.f[i]) t += v.f[j++]; const q = t / (j - i) / m; if (v.f[i] && j - i < 14 && (q > 1.5 || q < .62)) v.f.fill(0, i, j); i = j; } return v; };
let clean; export const voice = () => (clean ??= load("voice").then(V => (Object.values(V).forEach(tidy), V)));
export function stopAll() { const c = cur; cur = null; try { c?.src.stop(); } catch { /* already stopped */ } c?.end?.(); }
/* plays a clip id or an AudioBuffer; tick(t, duration) runs on every frame */
export async function play(what, { tick, end, rate = 1 } = {}) {
  const c = ac(), buf = typeof what === "string" ? await buffer(what) : what; stopAll();
  const src = c.createBufferSource(), an = c.createAnalyser(); an.fftSize = 512; src.buffer = buf; src.playbackRate.value = rate; src.connect(an).connect(c.destination);
  const t0 = c.currentTime + .03, me = { src, an, end, dur: buf.duration / rate }; cur = me; src.start(t0);
  return new Promise(res => {
    src.onended = () => { if (cur === me) { cur = null; end?.(); } res(cur !== me); };
    if (tick) (function f() { if (cur !== me) return; tick(Math.max(0, c.currentTime - t0) * rate, buf.duration, an); requestAnimationFrame(f); })();
  });
}
export const playing = () => !!cur;
export const level = an => { const a = new Uint8Array(an.fftSize); an.getByteTimeDomainData(a); let s = 0; for (const v of a) s += (v - 128) ** 2; return Math.sqrt(s / a.length) / 128; };
/* recorded data of a clip as drawing instructions: bars of energy and pieces of the pitch line */
export function shape(v, w, h, { bars = 84, lo = 70, hi = 460, dur = v.d } = {}) {
  const n = v.e.length, B = [], f = dur / v.d * n, y = p => h - (Math.log2(Math.max(p, lo) / lo) / Math.log2(hi / lo)) * h;
  for (let i = 0; i < bars; i++) { const a = Math.floor(i / bars * f), b = Math.max(a + 1, Math.floor((i + 1) / bars * f)); let m = -70; for (let j = a; j < b && j < n; j++) m = Math.max(m, v.e[j]); B.push({ x: (i + .5) / bars * w, r: Math.max(.012, Math.min(1, 10 ** ((m + 19) / 20))) }); }
  let P = "", on = false; v.f.forEach((p, i) => { if (!p) { on = false; return; } P += `${on ? "L" : "M"}${(i / f * w).toFixed(1)} ${y(p).toFixed(1)}`; on = true; });
  return { bars: B, pitch: P, y, x: i => i / f * w };
}
export function waveSVG(v, { w = 640, h = 150, color = "var(--und)", bars = 84, pitch = true, dur, label = "" } = {}) {
  const s = shape(v, w, h, { bars, dur });
  return `<svg viewBox="0 -6 ${w} ${h + 12}" role="img" aria-label="${label}" style="width:100%;height:auto;overflow:visible">${s.bars.map(b => `<line x1="${b.x.toFixed(1)}" x2="${b.x.toFixed(1)}" y1="${(h / 2 - b.r * h * .47).toFixed(1)}" y2="${(h / 2 + b.r * h * .47).toFixed(1)}" stroke="${color}" stroke-width="${(w / bars * .46).toFixed(1)}" stroke-linecap="round" opacity="${pitch ? .3 : .85}"/>`).join("")}${pitch ? `<path d="${s.pitch}" fill="none" stroke="${color}" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>` : ""}<line class="ph" x1="0" x2="0" y1="-4" y2="${h + 4}" stroke="var(--ink)" stroke-width="1.6" opacity="0"/></svg>`;
}
export function head(svg, t, dur, w = 640) { const l = svg?.querySelector(".ph"); if (l) { l.setAttribute("opacity", t < dur ? 1 : 0); const x = t / dur * w; l.setAttribute("x1", x); l.setAttribute("x2", x); } }
