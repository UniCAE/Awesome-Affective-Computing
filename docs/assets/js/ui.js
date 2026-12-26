/* Small pieces used by the plates: loops that run only in view, easing, the mood pad, chips. */
import { $, $$, el, clamp, icon } from "./core.js";
import { EMO } from "./plane.js";
export const calm = matchMedia("(prefers-reduced-motion:reduce)").matches;
export const lerp = (a, b, t) => a + (b - a) * t, ease = t => t * t * (3 - 2 * t), sleep = ms => new Promise(r => setTimeout(r, ms));
/* lowers the resolution when frames take long, and takes it back when that did not help */
export function governor(set) {
  let avg = 16, n = 0, s = 1, was = 0, done = false;
  return ms => { if (done || ms > 250) return; avg += (ms - avg) * .06; if (++n < 70) return; n = 0; if (was && avg > was * .88) { s /= .8; done = true; set(s); return; } if (avg > 22 && s > .55) { was = avg; s *= .8; set(s); } else was = 0; };
}
/* calls f(seconds, delta) on every frame while the element is on screen; slow devices get a smaller canvas (node.scale) */
export function loop(node, f) {
  let on = false, last = 0, t = 0; const gov = governor(s => (node.scale = s));
  const tick = now => { if (!on) return; requestAnimationFrame(tick); const ms = Math.max(0, now - last), d = Math.min(.1, ms / 1000 || .016); last = now; t += d; gov(ms); f(t, d); };
  new IntersectionObserver(e => { const o = e.at(-1).isIntersecting; if (o && !on) { on = true; last = performance.now(); requestAnimationFrame(tick); } on = o; }).observe(node);
}
/* share of the way to go in this frame, for an easing of k per frame at 60 frames a second */
export const step = (k, d) => 1 - (1 - k) ** (d * 60);
/* builds a plate only when the reader comes near it */
export const when = (node, f) => node && new IntersectionObserver((e, o) => { if (e.some(x => x.isIntersecting)) { o.disconnect(); f(node); } }, { rootMargin: "70% 0px" }).observe(node);
export function fit(cv, max = 2) { const r = cv.getBoundingClientRect(), d = Math.min(max, devicePixelRatio || 1) * (cv.scale || 1), w = Math.max(2, Math.round(r.width * d)), h = Math.max(2, Math.round(r.height * d)); if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; } return d; }
/* colour of a point on the plane: gold and orange on the pleasant and excited side, red for tension, blue for sadness, green for calm */
const COL = [[.8, .5, 226, 160, 28], [.6, .85, 224, 112, 34], [.6, -.45, 122, 158, 62], [.4, -.8, 74, 128, 96], [-.7, .8, 190, 52, 40], [-.45, .35, 176, 104, 62], [-.7, -.4, 48, 92, 150], [-.25, -.8, 98, 116, 134], [0, 0, 168, 158, 140]];
export const hue = ([v, a]) => { let W = 0, c = [0, 0, 0]; for (const [x, y, ...k] of COL) { const w = 1 / (.02 + (x - v) ** 2 + (y - a) ** 2) ** 1.6; W += w; k.forEach((q, i) => (c[i] += w * q)); } return c.map(q => q / W); };
export const rgb = (c, a = 1) => `rgba(${c.map(Math.round).join(",")},${a})`;
export const NAME = { disappointed: "disappointment", relaxed: "calm", worry: "worry" };
/* a round, soft pad for valence and arousal */
export function pad(host, { value = [0, 0], names = ["joy", "excitement", "surprise", "fear", "anger", "sadness", "fatigue", "relaxed", "contentment"], on, label = "Mood" } = {}) {
  const e = el("div", { className: "pad", tabIndex: 0, role: "application", ariaLabel: label + ". Arrow keys move the point." }), cv = el("canvas", { width: 220, height: 220 }), dot = el("i"); e.append(cv, ...names.map(n => { const s = el("span", { textContent: NAME[n] || n }); s.style.left = (EMO[n][0] * .82 + 1) * 50 + "%"; s.style.top = (1 - EMO[n][1] * .86) * 50 + "%"; s.dataset.n = n; return s; }), dot); host.append(e);
  const x = cv.getContext("2d"), im = x.createImageData(220, 220); for (let j = 0; j < 220; j++) for (let i = 0; i < 220; i++) { const c = hue([i / 110 - 1, 1 - j / 110]), k = (j * 220 + i) * 4; im.data.set([...c, 255], k); } x.putImageData(im, 0, 0);
  let p = [...value]; const put = () => { dot.style.left = (p[0] + 1) * 50 + "%"; dot.style.top = (1 - p[1]) * 50 + "%"; dot.style.background = rgb(hue(p)); const n = names.map(k => [k, Math.hypot(EMO[k][0] - p[0], EMO[k][1] - p[1])]).sort((a, b) => a[1] - b[1])[0]; const w = e.clientWidth || 200; $$("span", e).forEach(s => { s.classList.toggle("on", s.dataset.n === n[0] && n[1] < .45); /* a word steps aside for the point */ const v = EMO[s.dataset.n], x = (v[0] * .82 - p[0]) * w / 2, y = (p[1] - v[1] * .86) * w / 2; const h = s.offsetWidth / 2 + 17; s.style.translate = Math.abs(x) < h - 3 && Math.abs(y) < 24 ? `${(p[0] > 0 ? -h : h) - x}px 0` : ""; }); };
  const at = ev => { const r = e.getBoundingClientRect(); return [clamp((ev.clientX - r.left) / r.width * 2 - 1, -1, 1), clamp(1 - (ev.clientY - r.top) / r.height * 2, -1, 1)]; }, set = (q, fire = true, final = false) => { p = q; put(); if (fire) on?.(p, final); };
  let down = false; e.addEventListener("pointerdown", ev => { down = true; e.setPointerCapture(ev.pointerId); set(at(ev)); }); e.addEventListener("pointermove", ev => down && set(at(ev))); e.addEventListener("pointerup", () => { if (down) { down = false; set(p, true, true); } });
  e.addEventListener("keydown", ev => { const d = { ArrowLeft: [-.1, 0], ArrowRight: [.1, 0], ArrowUp: [0, .1], ArrowDown: [0, -.1] }[ev.key]; if (d) { ev.preventDefault(); set([clamp(p[0] + d[0], -1, 1), clamp(p[1] + d[1], -1, 1)], true, true); } }); put();
  return { el: e, get value() { return p; }, set: q => set(q, false) };
}
export function chips(host, opts, on, cur) {
  const e = el("div", { className: "chips", role: "group" }); opts.forEach(([k, t]) => e.append(el("button", { type: "button", value: k, textContent: t, ariaPressed: String(k === cur) }))); host.append(e);
  const set = k => $$("button", e).forEach(b => b.setAttribute("aria-pressed", b.value === k)); e.addEventListener("click", ev => { const b = ev.target.closest("button"); if (b) { set(b.value); on(b.value, b); } }); return { el: e, set };
}
export const button = (t, ic, on, cls = "") => el("button", { type: "button", className: "btn " + cls, html: (ic ? icon(ic) : "") + t, onclick: on });
