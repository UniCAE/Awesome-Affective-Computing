import { $, $$, el, clamp, base, icon } from "./core.js";
import "./hero.js";
import { head, AU, AUN } from "./gl/head.js";
import { voices } from "./gl/voices.js";
import { EMO } from "./plane.js";
import { loop, fit, hue, rgb, lerp, calm, button, chips, when, step, sleep } from "./ui.js";
import { ac, play, voice, level, stopAll, buffer, analyse } from "./sound.js";
const st = id => $(`[data-st="${id}"]`), cap = s => s[0].toUpperCase() + s.slice(1);

/* ---- pull the face: every point carries an action unit, dragging it moves the muscle */
const PRO = { joy: { 6: .8, 12: .9 }, surprise: { 1: .9, 2: .9, 5: .8, 26: .8 }, fear: { 1: .9, 2: .6, 4: .7, 5: .9, 20: .9, 26: .35 }, sadness: { 1: .9, 4: .6, 15: .9 }, anger: { 4: 1, 5: .6, 23: .9 }, disgust: { 9: 1, 15: .5, 4: .4 } };
const read = v => { const s = { neutral: 2.6 - 5 * Math.max(...Object.values(v)) }; for (const e in PRO) { const p = PRO[e], k = Object.keys(p), inn = k.reduce((a, n) => a + Math.min(1, Math.max(0, v[n]) / p[n]), 0) / k.length, out = AU.reduce((a, n) => a + (p[n] ? 0 : Math.max(0, v[n])), 0); s[e] = 5.2 * inn - 1.5 * out; } const t = Object.values(s).reduce((a, x) => a + Math.exp(x), 0); return Object.fromEntries(Object.entries(s).map(([k, x]) => [k, Math.exp(x) / t])); };
when(st("face"), async S => {
  const cv = S.appendChild(el("canvas", { className: "hd" })), H = await head(cv, { size: .98, look: .4, bank: "user-au" }); if (!H) return; const v = Object.fromEntries(AU.map(n => [n, 0])); H.speed = .2;
  /* handle: position, the units it moves up, down, outwards, inwards */
  const HD = [[487, 306, { u: 1, d: 4 }], [560, 304, { u: 1, d: 4 }], [398, 300, { u: 2 }], [650, 293, { u: 2 }], [440, 334, { u: 5 }], [612, 330, { u: 5 }], [533, 470, { u: 9 }], [458, 543, { u: 12, d: 15, o: 20, s: -1 }], [607, 540, { u: 12, d: 15, o: 20, s: 1 }], [533, 590, { d: 26, u: 23 }], [412, 430, { u: 6 }], [656, 426, { u: 6 }]];
  const lab = S.appendChild(el("span", { className: "aul" })); let act = null; const B = HD.map(([x, y, m]) => { const b = S.appendChild(el("button", { type: "button", className: "hnd", ariaLabel: [m.u, m.d, m.o].filter(Boolean).map(n => AUN[n]).join(", ") })); let d = null; b.addEventListener("pointerdown", e => { b.setPointerCapture(e.pointerId); d = [e.clientX, e.clientY, { ...v }]; act = b; }); b.addEventListener("pointermove", e => { if (!d) return; const k = cv.getBoundingClientRect().height / 11, dx = (e.clientX - d[0]) / k, dy = (e.clientY - d[1]) / k, s = d[2], g = (a, b2) => { const z = (s[a] || 0) - (s[b2] || 0); return z; }; let z = (m.u ? s[m.u] : 0) - (m.d ? s[m.d] : 0) - dy; if (m.u) v[m.u] = clamp(z, 0, 1); if (m.d) v[m.d] = clamp(-z, 0, 1); if (m.o) v[m.o] = clamp(s[m.o] + dx * m.s, 0, 1); }); b.addEventListener("pointerup", () => { d = null; act = null; }); b.addEventListener("keydown", e => { const q = { ArrowUp: .15, ArrowDown: -.15 }[e.key]; if (!q) return; e.preventDefault(); let z = (m.u ? v[m.u] : 0) - (m.d ? v[m.d] : 0) + q; if (m.u) v[m.u] = clamp(z, 0, 1); if (m.d) v[m.d] = clamp(-z, 0, 1); }); return { b, x, y, m }; });
  const W = Object.entries({ joy: [.79, .29], surprise: [.76, .08], fear: [.2, .16], anger: [.13, .42], sadness: [.2, .74], disgust: [.84, .55], neutral: [.77, .82] }).map(([k, p]) => { const e = S.appendChild(el("b", { className: "gw", textContent: k })); e.style.color = k === "neutral" ? "var(--ink)" : rgb(hue(EMO[k] || [-.62, .1]).map(q => q * .82)); return { k, e, p, s: .1, n: 100 }; }), fit = () => W.forEach(w => (w.n = w.e.offsetWidth || 100)); fit(); new ResizeObserver(fit).observe(S); document.fonts?.ready.then(fit);
  /* on a narrow screen the words stand above the head and below it */
  const TP = { anger: [.15, .03], surprise: [.5, .03], joy: [.86, .03], fear: [.1, .15], disgust: [.9, .15], sadness: [.07, .77], neutral: [.93, .77] };
  S.append(el("div", { className: "bar2 low" }, ...["joy", "surprise", "fear", "sadness", "anger", "disgust"].map(k => button(cap(k), "", () => to(PRO[k]), "round small")), button("Rest", "reset", () => to({}), "round small"))); let tg = null; const to = p => (tg = Object.fromEntries(AU.map(n => [n, p[n] || 0]))); addEventListener("pointerdown", e => { if (e.target.closest?.(".hnd")) tg = null; }, true);
  setTimeout(() => { if (Object.values(v).every(x => !x)) to(PRO.joy); }, 900);
  loop(cv, (t, dt) => {
    if (tg) { let far = 0; for (const n of AU) { v[n] += (tg[n] - v[n]) * step(.12, dt); far = Math.max(far, Math.abs(tg[n] - v[n])); } if (far < .01) tg = null; } for (const n of AU) H.to["au" + n] = v[n]; const r = read(v), R = cv.getBoundingClientRect(), Q = S.getBoundingClientRect(), pos = B.map(o => { const p = H.at(o.x, o.y); return [R.left - Q.left + p[0] * R.width, R.top - Q.top + p[1] * R.height]; });
    B.forEach((o, i) => { o.b.style.left = pos[i][0] + "px"; o.b.style.top = pos[i][1] + "px"; o.b.style.setProperty("--k", Math.max(...[o.m.u, o.m.d, o.m.o].filter(Boolean).map(n => H.w["au" + n] || 0))); });
    const hl = R.left - Q.left + H.at(175, 500)[0] * R.width - 14, hr = R.left - Q.left + H.at(885, 500)[0] * R.width + 14;
    const tight = hl - 14 < 150;
    W.forEach(w => { w.s += (r[w.k] - w.s) * step(.12, dt); const [x0, x1] = w.p[0] < .5 ? [14, hl] : [hr, Q.width - 14], p = tight ? TP[w.k] : w.p, z = Math.min(.32 + 1.15 * Math.sqrt(w.s), tight ? .62 : (x1 - x0) / w.n), h = w.n * z / 2; w.e.style.left = (tight ? clamp(p[0] * Q.width, h + 8, Q.width - h - 8) : clamp(p[0] * Q.width, x0 + h, x1 - h)) + "px"; w.e.style.top = p[1] * 100 + "%"; w.e.style.transform = `translate(-50%,-50%) scale(${z})`; w.e.style.opacity = .22 + .78 * Math.min(1, w.s * 1.6); });
    const i = B.findIndex(o => o.b === act || (!act && o.b.matches(":hover"))); lab.style.opacity = i < 0 ? 0 : 1; if (i >= 0) { const m = B[i].m, n = [m.u, m.d, m.o].filter(Boolean).sort((a, b) => v[b] - v[a])[0]; lab.textContent = `${cap(AUN[n])}, AU ${n}`; lab.style.left = pos[i][0] + "px"; lab.style.top = pos[i][1] - 26 + "px"; }
  });
});

/* ---- eleven voices */
when(st("voice"), async S => {
  const cv = S.appendChild(el("canvas", { className: "bg" })), V = await voice(), Z = voices(cv), N = ["neutral", "joy", "excitement", "relief", "surprise", "worry", "fear", "anger", "sarcasm", "sadness", "fatigue"], col = k => hue(EMO[k]).map(x => x / 255); let tok = 0;
  S.append(el("span", { className: "axv", textContent: "height: pitch" }), el("span", { className: "axv b", textContent: "thickness: loudness" }), el("span", { className: "axv c", textContent: "length: time" }));
  const say = async k => { const me = ++tok; Z?.show(V["say-" + k], col(k)); if (Z) Z.ten = 1; await sleep(120); if (me === tok) await play("say-" + k, { tick: t => Z && (Z.ph = t) }); if (me === tok && Z) { Z.ten = 0; } };
  const C = chips(S, N.map(k => [k, k]), say, "neutral"); Z?.show(V["say-neutral"], col("neutral"));
  let i = 0; const iv = setInterval(() => { if (tok || document.hidden) return tok && clearInterval(iv); i = (i + 1) % N.length; C.set(N[i]); Z?.show(V["say-" + N[i]], col(N[i])); }, 3600);
  /* the visitor's own voice stays in the page */
  const rec = button("Use your voice", "mic", async () => {
    tok++; stopAll(); let str; try { str = await navigator.mediaDevices.getUserMedia({ audio: true }); } catch { rec.lastChild.textContent = "No microphone"; return; }
    const R = new MediaRecorder(str), parts = []; R.ondataavailable = e => parts.push(e.data); rec.disabled = true; R.start(); for (let s = 4; s > 0; s--) { rec.lastChild.textContent = `Say “It went well. Really.” ${s}`; await sleep(1000); } R.stop(); await new Promise(r => (R.onstop = r)); str.getTracks().forEach(t => t.stop());
    const b = await ac().decodeAudioData(await new Blob(parts).arrayBuffer()), v = analyse(b); rec.disabled = false; rec.lastChild.textContent = "Again"; C.set(""); if (!v.f.some(x => x)) { rec.lastChild.textContent = "No voice found. Again?"; return; } Z?.show(v, [.72, .2, .23]); if (Z) Z.ten = 1; await play(b, { tick: t => Z && (Z.ph = t) }); if (Z) Z.ten = 0;
  }, "round"); S.append(el("div", { className: "bar2" }, rec, el("span", { className: "note", textContent: "Your recording stays in this page." })));
});

/* ---- causes */
when(st("cause"), async S => {
  const T = [["Ben", "I finally got the Vega phone.", "p1", "joy", 0, "the new phone"], ["Mia", "The camera is stunning. The battery barely lasts until noon, though.", "p2", "disappointed", 1, "a battery that is empty by noon"], ["Ben", "Oh, come on!", "p3", "anger", 2, "the screen went black"], ["Mia", "After last night’s update it gets through the day. I take that back.", "p4", "relief", 3, "last night’s update"]];
  S.innerHTML = `<div class="cs"><div class="ph"><img class="a" src="${base}assets/img/phone-new.webp" alt="A new phone in two hands"><img class="b" src="${base}assets/img/phone.webp" alt="The same phone with a black screen"><i></i></div><ol>${T.map(([w, t, , e], i) => `<li><button type="button" data-i="${i}" style="--c:${rgb(hue(EMO[e]))}"><b>${w}</b><span>${t}</span><em>${e === "disappointed" ? "disappointment" : e}</em></button></li>`).join("")}</ol><canvas></canvas><p class="why"></p></div>`;
  const box = $(".cs", S), cv = $("canvas", S), g = cv.getContext("2d"), B = $$("button", S), why = $(".why", S), ph = $(".ph", S); let on = -1, u = 0, tok = 0, spot = $("i", ph);
  /* where each cause lies: on the phone, or inside a turn */
  const SP = [[.52, .52], [.5, .3], [.5, .5], [.5, .74]], pick = async i => { const me = ++tok; on = i; u = 0; B.forEach((b, k) => b.setAttribute("aria-pressed", k === i)); ph.classList.toggle("off", i === 2 || i === 1); why.innerHTML = `because of <b>${T[i][5]}</b>`; why.style.setProperty("--c", rgb(hue(EMO[T[i][3]]))); await play(T[i][2]); return me === tok; };
  B.forEach((b, i) => b.addEventListener("click", () => pick(i))); S.append(el("div", { className: "bar2" }, button("Play the talk", "play", async () => { for (let i = 0; i < 4; i++) { if (!(await pick(i))) return; await sleep(500); } }, "round main")));
  loop(cv, (t, dt) => { const d = fit(cv), w = cv.width / d, h = cv.height / d; g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, w, h); if (on < 0) return; u = Math.min(1, u + dt * 1.5); const R = box.getBoundingClientRect(), a = B[on].getBoundingClientRect(), p = ph.getBoundingClientRect(), x0 = a.left - R.left - 6, y0 = a.top - R.top + a.height / 2, x1 = p.left - R.left + p.width * SP[on][0] + 40, y1 = p.top - R.top + p.height * SP[on][1], c = hue(EMO[T[on][3]]); for (let k = 0; k < 70; k++) { const s = (k / 70 + t * .22) % 1; if (s > u) continue; const e = 1 - s, mx = (x0 + x1) / 2, x = x0 * e ** 3 + 3 * mx * e * e * s + 3 * mx * e * s * s + x1 * s ** 3, y = y0 * e ** 3 + 3 * y0 * e * e * s + 3 * y1 * e * s * s + y1 * s ** 3; g.fillStyle = rgb(c, .85 * Math.sin(Math.PI * clamp(s, .06, .94))); g.beginPath(); g.arc(x, y + Math.sin(s * 30 + t * 4) * 3, 2 + 2.6 * s, 0, 7); g.fill(); } spot.style.left = SP[on][0] * 100 + "%"; spot.style.top = SP[on][1] * 100 + "%"; spot.style.background = rgb(c, .8); spot.style.opacity = u > .9 ? 1 : 0; });
});

/* ---- evidence */
when(st("evidence"), async S => {
  const E = [["smile", "She smiles", [.565, .53], 1], ["brow", "Inner brows raised and drawn together", [.55, .26], 1], ["voice", "The voice falls and slows down", null, 1], ["words", "“It’s fine. Congratulations.”", null, 1], ["tears", "Tears in her eyes", [.45, .33], 0]];
  const V = (await voice())["m-congrats"], n = 74; S.innerHTML = `<div class="ev"><figure><img src="${base}assets/img/shown.webp" alt="A woman smiles with raised inner brows"><i></i></figure><div><p class="cl">“She congratulates him, but she is disappointed.”</p><ul>${E.map(([k, t], i) => `<li><button type="button" data-i="${i}">${t}</button></li>`).join("")}</ul><div class="wv">${Array.from({ length: n }, (_, i) => `<i style="height:${Math.max(4, 100 * 10 ** (((V.e[Math.floor(i / n * V.e.length)] ?? -70) + 19) / 20))}%"></i>`).join("")}</div></div></div>`;
  const spot = $("figure i", S), bars = $$(".wv i", S), B = $$("button", S), fig = $("figure", S); let iv; const pick = i => { const [k, , p, ok] = E[i]; B.forEach((b, j) => { b.setAttribute("aria-pressed", j === i); }); spot.style.opacity = p ? 1 : 0; if (p) { spot.style.left = p[0] * 100 + "%"; spot.style.top = p[1] * 100 + "%"; spot.classList.toggle("no", !ok); } fig.classList.toggle("lit", !!p); bars.forEach((b, j) => b.classList.toggle("on", k === "voice" && j > n * .55)); $("[data-i='4']", S).classList.toggle("no", i === 4); if (k === "words" || k === "voice") play("m-congrats", { tick: (t, d) => bars.forEach((b, j) => b.classList.toggle("ph", Math.abs(j / n - t / d) < .02)) }); };
  B.forEach((b, i) => b.addEventListener("click", () => pick(i))); pick(1);
});
