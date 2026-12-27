/* Start page: one garden, seven scenes, driven by the scroll. */
import { $, $$, el, clamp, base } from "./core.js";
import { stage, small } from "./gl/scene.js";
import { play, stopAll, playing, level } from "./sound.js";
import { orbit, PN, PC } from "./gl/works.js";
import { ease, calm, loop, step } from "./ui.js";
const walk = $("#walk"), pin = $(".pin", walk), cv = $("canvas.sc", walk), T = $$(".ti", walk), rail = $(".rail", walk), cue = $(".cue", walk);
const N = ["pano-home", "pano-emotion", "pano-understanding", "pano-generation", "pano-unified", "pano-interaction", "pano-use"], STEP = 1.15;
walk.style.height = `calc(${(N.length - 1) * STEP * 100 + 100}svh)`;
const G = stage(cv, N, { drop: .16 }); if (!G) cv.remove(); else G.ready.then(() => setTimeout(() => $(".fall", walk)?.remove(), 700));
["Start", ...T.slice(1).map(t => $("h2", t).textContent)].forEach((t, i) => rail.append(el("button", { type: "button", ariaLabel: t, title: t, onclick: () => scrollTo({ top: walk.offsetTop + i * STEP * innerHeight, behavior: calm ? "auto" : "smooth" }) })));
let talking = 0; const saying = () => $$(".say", walk);
/* the scroll picks a scene; the change itself runs in time, so that no reader stops between two pictures */
let cur = -1, pos = 0, dol = 0, s = 0;
function on() {
  s = clamp((scrollY - walk.offsetTop) / innerHeight / STEP, 0, N.length - 1); const c = Math.round(s); cue.style.opacity = s > .1 ? 0 : 1; if (c === cur) return;
  if (cur < 0) pos = c; cur = c; $$("button", rail).forEach((b, k) => b.setAttribute("aria-current", k === c)); rail.dataset.p = T[c].dataset.p || "acc"; if (c) stop(); put2();
}
function put2() {
  const i = Math.floor(pos), f = pos - i; if (G) { G.st.at = i + ease(f); G.st.dolly = dol; }
  T.forEach((t, k) => { const d = pos - k, o = clamp(1.25 - Math.abs(d) * 2.7, 0, 1); t.style.opacity = o; t.style.visibility = o > .02 ? "visible" : "hidden"; t.style.transform = `translateY(${-d * 70}px)`; });
}
addEventListener("scroll", on, { passive: true }); addEventListener("resize", on); on();
loop(pin, (t, dt) => { const d = cur - pos, v = Math.max(1, Math.abs(d) * 1.4) * dt / 1.05; pos = calm || Math.abs(d) <= v ? cur : pos + Math.sign(d) * v; dol += (clamp(s - cur + .5, 0, 1) * .09 - dol) * step(.06, dt); put2(); });
/* she speaks, the companion answers: waves run through the sphere */
const say = $$(".say", walk), hear = $("#hear");
function stop() { if (talking) { talking++; stopAll(); saying().forEach(x => x.classList.remove("on")); G && (G.st.amp = 0); } }
const put = () => { if (!G) return; [[.30, .37], [.70, .37]].forEach((p, i) => { const q = G.at(p[0], p[1], 0); if (q) { say[i].style.left = clamp(q[0], .2, .8) * 100 + "%"; say[i].style.top = q[1] * 100 + "%"; } }); };
hear.onclick = async () => { const me = ++talking; put(); G && (G.st.tf = .8); for (const [id, i] of [["say-worry", 0], ["r-worried", 1]]) { if (me !== talking) return; if (G) { G.st.to = i ? 1 : 0; if (innerWidth < 760) { await new Promise(r => setTimeout(r, 700)); put(); } } say.forEach((x, k) => x.classList.toggle("on", k === i)); await play(id, { tick: (t, d, an) => { G && (G.st.amp += (level(an) * 5 - G.st.amp) * .25); } }); G && (G.st.amp = 0); await new Promise(r => setTimeout(r, 350)); } if (me === talking) { say.forEach(x => x.classList.remove("on")); if (G) G.st.to = null; } };
/* the works */
const host = $('[data-st="works"]'), O = await orbit(host), lg = el("div", { className: "bar2" }); let only = -1;
PN.forEach((n, i) => lg.append(el("button", { type: "button", className: "key", ariaPressed: "false", html: `<i style="background:rgb(${PC[i]})"></i>${n}`, onclick: e => { only = only === i ? -1 : i; O?.only(only); $$("button", lg).forEach((b, k) => b.setAttribute("aria-pressed", k === only)); } }))); host.after(lg); lg.append(el("a", { className: "btn round small", href: base + "library.html", textContent: "All works" }));
