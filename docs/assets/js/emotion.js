import { $, $$, el, clamp, base, icon } from "./core.js";
import "./hero.js";
import { head } from "./gl/head.js";
import { EMO } from "./plane.js";
import { loop, fit, pad, hue, rgb, lerp, NAME, calm, button, when, step } from "./ui.js";
import { play, voice, level, stopAll } from "./sound.js";
const st = id => $(`[data-st="${id}"]`);

/* ---- the plane: the whole stage is the space, the head stands in it */
when(st("plane"), async S => {
  const bg = S.appendChild(el("canvas", { className: "bg" })), cv = S.appendChild(el("canvas", { className: "hd" })), names = Object.keys(EMO).filter(k => !["neutral", "sarcasm"].includes(k)).map(k => { const e = S.appendChild(el("button", { type: "button", className: "fw", textContent: NAME[k] || k })); const [lx, ly] = { surprise: [.43, .97], fatigue: [-.6, -.86], relaxed: [.62, -.84], relief: [.6, -.16] }[k] || EMO[k]; e.style.left = 50 + lx * 46 + "%"; e.style.top = 50 - ly * 44 + "%"; e.dataset.k = k; if (Math.abs(lx) < .72 && Math.abs(ly) < .5) e.classList.add("mid"); return e; }), dot = S.appendChild(el("i", { className: "pk" }));
  S.append(el("span", { className: "axl x", innerHTML: "<b>unpleasant</b><b>pleasant</b>" }), el("span", { className: "axl y", innerHTML: "<b>excited</b><b>calm</b>" }));
  const H = await head(cv, { size: .98 }); let p = [.05, .05], q = [.05, .05], hold = 0, auto = 0; const g = bg.getContext("2d"), P = Array.from({ length: 170 }, () => ({ x: Math.random(), y: Math.random(), s: Math.random(), a: Math.random() * 6.3 }));
  const at = e => { const r = S.getBoundingClientRect(); return [clamp(((e.clientX - r.left) / r.width - .5) / .46, -1, 1), clamp((.5 - (e.clientY - r.top) / r.height) / .44, -1, 1)]; };
  S.addEventListener("pointermove", e => { if (e.pointerType === "mouse" || e.buttons) { q = at(e); hold = performance.now(); } }); S.addEventListener("pointerdown", e => { q = at(e); hold = performance.now(); }); names.forEach(n => n.addEventListener("click", () => { q = [...EMO[n.dataset.k]]; hold = performance.now(); }));
  loop(bg, (t, dt) => {
    if (performance.now() - hold > 3500 && !calm) { auto += dt; q = [.74 * Math.cos(auto * .5), .66 * Math.sin(auto * .5 + .6)]; } p = p.map((v, i) => v + (q[i] - v) * step(.055, dt)); H?.feel(p);
    const d = fit(bg, .75), w = bg.width, h = bg.height, c = hue(p), a = (p[1] + 1) / 2; g.clearRect(0, 0, w, h); const R = Math.max(w, h) * .62, gr = g.createRadialGradient(w / 2, h * .5, h * .1, w / 2, h * .5, R * .8); gr.addColorStop(0, rgb(c, 0)); gr.addColorStop(.3, rgb(c, .10)); gr.addColorStop(.5, rgb(c, .36)); gr.addColorStop(1, rgb(c, 0)); g.fillStyle = gr; g.fillRect(0, 0, w, h);
    /* the air: slow and round when calm, fast and scattered when excited, falling when sad */
    for (const o of P) { const sp = (.012 + a * a * .24) * dt, turn = Math.sin(t * (1 + a * 5) + o.s * 40) * a * 1.6; o.a += turn * dt * 3; o.x += Math.cos(o.a) * sp; o.y += Math.sin(o.a) * sp - (p[0] * .035) * dt * (1 + a); if (o.x < 0) o.x++; if (o.x > 1) o.x--; if (o.y < 0) o.y++; if (o.y > 1) o.y--; const e = Math.min(1, 6 * Math.min(o.x, 1 - o.x, o.y, 1 - o.y)) * clamp((Math.hypot((o.x - .5) * w / h, (o.y - .55) * .86) - .3) * 7, 0, 1); g.fillStyle = rgb(c, (.16 + .5 * o.s) * e); g.beginPath(); g.arc(o.x * w, o.y * h, 1.5 + (1 - a * .5) * 5 * o.s, 0, 7); g.fill(); }
    dot.style.left = 50 + p[0] * 46 + "%"; dot.style.top = 50 - p[1] * 44 + "%"; dot.style.background = rgb(c); names.forEach(n => { const k = Math.hypot(EMO[n.dataset.k][0] - p[0], EMO[n.dataset.k][1] - p[1]); n.style.opacity = clamp(1.15 - k * .55, .28, 1); const z = 1 + .5 * Math.max(0, 1 - k * 2.6), hw = n.offsetWidth * z / 2, dx = n.offsetLeft - (.5 + p[0] * .46) * S.clientWidth, dy = n.offsetTop - (.5 - p[1] * .44) * S.clientHeight, gap = hw + 20;
      /* a word steps aside for the point: outwards, or below it where there is no room */
      let to = 0, dn = 0; const near = 13 + n.offsetHeight * z / 2; if (Math.abs(dy) < near && Math.abs(dx) < gap) { const o = n.dataset.k === "fear" ? 1 : Math.sign(n.offsetLeft - S.clientWidth / 2), x = n.offsetLeft - dx + o * gap; if (x - hw < 6 || x + hw > S.clientWidth - 6) dn = near + 4 - dy; else to = o * gap - dx; }
      n.mv = (n.mv || [0, 0]).map((v, i) => v + ([to, dn][i] - v) * step(.14, dt)); n.style.transform = `translate(calc(-50% + ${n.mv[0].toFixed(1)}px),calc(-50% + ${n.mv[1].toFixed(1)}px)) scale(${z})`; });
  });
});

/* ---- four signals of one moment, drawn as they happen */
when(st("signals"), async S => {
  const V = await voice(), v = V["m-wait"], D = v.d; S.innerHTML = `<div class="sig"><canvas></canvas></div>`; const cv = $("canvas", S), g = cv.getContext("2d"), face = S.appendChild(el("canvas", { className: "hd sm" })), H = await head(face, { size: .98, look: .6 }), btn = button("Play the moment", "play", () => go(), "round main"), row = el("div", { className: "bar2" }, btn); S.append(row);
  /* words with their times in the clip; heart rate is drawn, not measured */
  const W = [["I", .03], ["waited", .22], ["three", 1.02], ["hours.", 1.38], ["Nobody", 2.76], ["called.", 3.42]]; let T = -1, on = [1, 1, 1, 1]; const lane = ["words", "voice", "face", "heart"], tg = el("div", { className: "lanes" }); S.prepend(tg);
  lane.forEach((n, i) => tg.append(el("button", { type: "button", textContent: n, ariaPressed: "true", onclick: e => { on[i] = 1 - on[i]; e.currentTarget.setAttribute("aria-pressed", !!on[i]); } })));
  const beat = x => { const q = (x % 1 + 1) % 1; return 1.1 * Math.exp(-(((q - .30) / .018) ** 2)) - .24 * Math.exp(-(((q - .265) / .02) ** 2)) - .3 * Math.exp(-(((q - .34) / .02) ** 2)) + .2 * Math.exp(-(((q - .56) / .05) ** 2)) + .1 * Math.exp(-(((q - .16) / .03) ** 2)); }, phase = t => { let s = 0; const n = 40; for (let i = 0; i < n; i++) s += (1.25 + .75 / (1 + Math.exp(-(t * i / n - D * .55) * 3))) * t / n; return s; }, brow = t => clamp((t - D * .3) / (D * .3), 0, 1), lips = t => clamp((t - D * .66) / (D * .2), 0, 1);
  loop(cv, t => {
    const d = fit(cv), w = cv.width / d, h = cv.height / d, L = h / 4, X = s => 24 + s / D * (w - 48), now = T < 0 ? 1e9 : T, cut = X(Math.min(now, D)); g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, w, h); const dim = (k, x) => (on[k] ? 1 : .08) * (x < cut ? 1 : .16);
    g.textAlign = "left"; g.textBaseline = "middle"; W.forEach(([x, s], wi) => { const live = now > s, age = clamp((now - s) * 4, 0, 1); g.globalAlpha = dim(0, X(s)); g.fillStyle = "#19222c"; g.font = `500 ${(w < 700 ? 18 : 34) * (live ? 1 + .22 * (1 - age) : 1)}px "STIX Two Text",serif`; g.fillText(x, X(s), L * (w < 700 ? wi % 2 ? .74 : .36 : .5)); });
    const n = v.e.length, bar = w < 700 ? 90 : 190; for (let i = 0; i < bar; i++) { const s = i / bar * D, e = v.e[Math.floor(i / bar * n)] ?? -70, r = Math.max(.02, 10 ** ((e + 19) / 20)) * L * .42, near = Math.exp(-(((s - now) * 7) ** 2)); g.globalAlpha = dim(1, X(s)) * .5; g.fillStyle = "#2a62a3"; const bw = (w - 48) / bar * .5, y = L * 1.5; g.beginPath(); g.roundRect(X(s) - bw / 2, y - r * (1 + near * .3), bw, r * 2 * (1 + near * .3), bw / 2); g.fill(); }
    g.lineWidth = 3.4; g.lineCap = "round"; g.lineJoin = "round"; for (const pass of [0, 1]) { g.save(); g.beginPath(); pass ? g.rect(0, 0, cut, h) : g.rect(cut, 0, w, h); g.clip(); g.globalAlpha = (on[1] ? 1 : .08) * (pass ? 1 : .16); g.strokeStyle = "#1d4a80"; g.beginPath(); let up = false; for (let i = 0; i < n; i++) { const f = v.f[i]; if (!f) { up = false; continue; } const x = X(i / 100), y = L * 1.95 - Math.log2(f / 90) / Math.log2(420 / 90) * L * .9; up ? g.lineTo(x, y) : g.moveTo(x, y); up = true; } g.stroke();
      g.globalAlpha = (on[2] ? 1 : .08) * (pass ? 1 : .16); [[brow, "#b5561d", "brows", 0], [lips, "#c98f12", "lips", 1]].forEach(([f, c, nm, k]) => { g.strokeStyle = c; g.beginPath(); for (let i = 0; i <= 120; i++) { const s = i / 120 * D, y = L * (2.86 - f(s) * .62 * (k ? .8 : 1)); i ? g.lineTo(X(s), y) : g.moveTo(X(s), y); } g.stroke(); if (!pass) { g.restore(); g.save(); g.globalAlpha = on[2] ? .9 : .08; g.fillStyle = c; g.font = '15px "Survey Sans",sans-serif'; g.fillText(nm, X(0), L * (k ? 2.72 : 2.98)); g.beginPath(); g.rect(cut, 0, w, h); g.clip(); g.lineWidth = 3.4; g.globalAlpha = .16; } });
      g.globalAlpha = (on[3] ? 1 : .08) * (pass ? 1 : .16); g.strokeStyle = "#b8323a"; g.lineWidth = 2.6; g.beginPath(); for (let i = 0; i <= 700; i++) { const s = i / 700 * D; i ? g.lineTo(X(s), L * (3.62 - beat(phase(s)) * .4)) : g.moveTo(X(s), L * (3.62 - beat(phase(s)) * .4)); } g.stroke(); g.restore(); }
    g.globalAlpha = 1; if (T >= 0) { const gr = g.createLinearGradient(cut - 60, 0, cut, 0); gr.addColorStop(0, "rgba(253,253,252,0)"); gr.addColorStop(1, "rgba(42,98,163,.13)"); g.fillStyle = gr; g.fillRect(cut - 60, 0, 60, h); g.fillStyle = "#19222c"; g.fillRect(cut - .8, 0, 1.6, h); }
    const s = T < 0 ? D : T; H?.feel({ worry: brow(s) * (1 - .8 * lips(s)) * .8, sadness: lips(s) * .9 });
  });
  async function go() { T = 0; btn.disabled = true; await play("m-wait", { tick: (t, _, an) => { T = t; if (H) H.open += (level(an) * 3.2 - H.open) * .4; } }); if (H) H.open = 0; T = -1; btn.disabled = false; }
});

/* ---- felt, shown, seen */
when(st("views"), async S => {
  const A = [["felt", "felt", "“Hurt. I still hope he calls.”", "asked"], ["shown", "shown", "brows raised and drawn together", "measured"], ["seen", "seen", "“She looks annoyed.”", "judged"]];
  S.innerHTML = `<div class="tri">${A.map(([k, n, t, m], i) => `<figure><img src="${base}assets/img/${k}.webp" alt="" loading="lazy"><figcaption><b>${n}</b><span>${t}</span><i>${m}</i></figcaption></figure>`).join("")}</div>
  <div class="ten" role="img" aria-label="Of ten physiological datasets, eight record what people report about themselves, and two of these also record what others see."></div><p class="note"><span class="tk"></span></p>`;
  const ten = $(".ten", S), tk = $(".tk", S); /* 2 with both, 6 with self-reports only, 2 with the targeted emotion only */
  const T = [["Ten datasets with body signals", () => 1], ["Eight ask the person", i => i < 8], ["Two of them also ask an observer: AMIGOS and K-EmoCon", i => i < 2]]; for (let i = 0; i < 10; i++) ten.append(el("i"));
  let k = 0; const show = () => { $$("i", ten).forEach((e, i) => e.classList.toggle("on", !!T[k][1](i))); ten.dataset.k = k; tk.textContent = T[k][0]; $$("figure", S).forEach((f, i) => f.classList.toggle("dim", k === 1 && i > 0 || k === 2 && i === 1)); }; show(); new IntersectionObserver(e => { clearInterval(S.iv); if (e[0].isIntersecting) S.iv = setInterval(() => { k = (k + 1) % 3; show(); }, 3200); }).observe(ten); ten.onclick = () => { clearInterval(S.iv); k = (k + 1) % 3; show(); };
});

/* ---- three signals pull at one reading */
when(st("fusion"), async S => {
  const cv = S.appendChild(el("canvas", { className: "bg" })), fc = S.appendChild(el("canvas", { className: "hd mid" })), H = await head(fc, { size: .96, look: .5 }), g = cv.getContext("2d");
  const O = [{ n: "words", t: "“Congratulations!”", e: [.8, .5], a: -2.5, r: .62 }, { n: "voice", t: "quiet, falling", e: [-.62, -.38], a: -.62, r: .62 }, { n: "face", t: "a smile, raised brows", e: [-.18, .22], a: .55, r: .72 }], out = S.appendChild(el("p", { className: "read" })); if (innerWidth < 760) { O[0].r = O[1].r = .74; O[0].a = -2.2; O[1].a = -.94; }
  O.forEach(o => { o.el = S.appendChild(el("button", { type: "button", className: "pull", html: `<b>${o.n}</b><span>${o.t}</span>` })); o.el.style.setProperty("--c", rgb(hue(o.e))); let d = false; o.el.addEventListener("pointerdown", e => { d = true; o.el.setPointerCapture(e.pointerId); }); o.el.addEventListener("pointermove", e => { if (!d) return; const r = S.getBoundingClientRect(), x = (e.clientX - r.left - r.width / 2) / r.width * 2, y = (e.clientY - r.top - r.height / 2) / r.height * 2; o.a = Math.atan2(y, x); o.r = clamp(Math.hypot(x, y), .36, .9); }); o.el.addEventListener("pointerup", () => (d = false)); o.el.addEventListener("keydown", e => { if (e.key === "ArrowUp") o.r = Math.max(.36, o.r - .06); if (e.key === "ArrowDown") o.r = Math.min(.9, o.r + .06); if (/Arrow/.test(e.key)) e.preventDefault(); }); });
  let p = [0, 0]; const Q = Array.from({ length: 240 }, (_, i) => ({ k: i % 3, t: Math.random(), s: Math.random() }));
  loop(cv, (t, dt) => {
    const d = fit(cv, 1.5), w = cv.width / d, h = cv.height / d, W = O.map(o => ((.95 - o.r) / .6) ** 2.2 + .015), s = W.reduce((a, b) => a + b), q = [0, 1].map(i => O.reduce((a, o, k) => a + o.e[i] * W[k] / s, 0)); p = p.map((v, i) => v + (q[i] - v) * step(.08, dt)); H?.feel(p);
    g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, w, h); const c = hue(p), gr = g.createRadialGradient(w / 2, h / 2, 20, w / 2, h / 2, h * .62); gr.addColorStop(0, rgb(c, 0)); gr.addColorStop(.38, rgb(c, .12)); gr.addColorStop(.6, rgb(c, .34)); gr.addColorStop(1, rgb(c, 0)); g.fillStyle = gr; g.fillRect(0, 0, w, h);
    O.forEach((o, k) => { const x = w / 2 * (1 + Math.cos(o.a) * o.r), y = h / 2 * (1 + Math.sin(o.a) * o.r); o.x = x; o.y = y; o.w = W[k] / s; o.el.style.left = x + "px"; o.el.style.top = y + "px"; o.el.style.setProperty("--s", .8 + o.w * .55); });
    for (const m of Q) { const o = O[m.k]; m.t += dt * (.12 + o.w * .75); if (m.t > 1) { m.t = 0; m.s = Math.random(); } const u = m.t, b = (m.s - .5) * 130 * Math.sin(u * Math.PI), dx = w / 2 - o.x, dy = h / 2 - o.y, L = Math.hypot(dx, dy) || 1, x = o.x + dx * u * .62 - dy / L * b, y = o.y + dy * u * .62 + dx / L * b; g.fillStyle = rgb(hue(o.e), Math.sin(u * Math.PI) * (.12 + o.w * 1.05)); g.beginPath(); g.arc(x, y, 1.4 + o.w * 4.2 * (.4 + m.s), 0, 7); g.fill(); }
    const nm = Object.entries(EMO).map(([k, e]) => [k, Math.hypot(e[0] - p[0], e[1] - p[1])]).sort((a, b) => a[1] - b[1])[0][0]; if (S.nm !== nm) { S.nm = nm; out.textContent = NAME[nm] || nm; }
  });
});
