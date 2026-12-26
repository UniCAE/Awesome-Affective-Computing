import { $, $$, base, el, esc, icon, store, load, css, clamp } from "./core.js";
import { play, stopAll, level, voice, waveSVG, head, shape } from "./sound.js";
import { plane, EMO, dist, nearest } from "./plane.js";

/* addresses of the first version of the website */
const OLD = { "#library": "library.html", "#datasets": "datasets.html", "#timeline": "read/2.html#s2.3", "#taxonomy": "read/3.html", "#loop": "labs/loop.html" }[location.hash];
if (OLD) location.replace(base + OLD);

/* ---- the painting: her voice and the reply run along the painted waves */
const cv = $(".hero canvas"), hx = cv.getContext("2d"), A = $(".say.a"), Bb = $(".say.b"), hb = $("#hear");
const calm = matchMedia("(prefers-reduced-motion:reduce)").matches;
let amp = 0, who = 0, t0 = performance.now(), run = true;
function size() { const r = cv.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1); cv.width = 1584 * d * Math.min(1, r.width / 1584 * 1.2); cv.height = cv.width * 1225 / 1584; }
size(); addEventListener("resize", size);
function wave(x0, y0, x1, y1, col, a, t) {
  hx.lineCap = "round"; for (let k = 0; k < 3; k++) { hx.beginPath(); for (let i = 0; i <= 60; i++) { const u = i / 60, e = Math.sin(Math.PI * u) ** .8, x = x0 + (x1 - x0) * u, y = y0 + (y1 - y0) * u + Math.sin(u * 26 - t * 7 + k * .7) * e * (4 + a * 95) * (1 - k * .3); i ? hx.lineTo(x, y) : hx.moveTo(x, y); } hx.strokeStyle = col; hx.globalAlpha = (.9 - k * .28) * (a > .01 ? 1 : .28); hx.lineWidth = 4 - k; hx.stroke(); }
  hx.globalAlpha = 1;
}
function draw(now) {
  if (run) {
    const t = (now - t0) / 1000, k = cv.width / 1584; hx.setTransform(k, 0, 0, k, 0, 0); hx.clearRect(0, 0, 1584, 1225);
    if (who !== 2) wave(468, 533, 672, 510, "#2f7fd8", who === 1 ? amp : 0, t); if (who !== 1) wave(905, 505, 1222, 572, "#ef7d2c", who === 2 ? amp : 0, t);
    const g = 6 * Math.sin(t * 1.6) + amp * 60; hx.beginPath(); hx.arc(785, 495, 118 + g, 0, 7); hx.strokeStyle = "rgba(255,255,255,.75)"; hx.lineWidth = 3; hx.stroke();
  }
  if (!calm || amp) requestAnimationFrame(draw); else setTimeout(() => requestAnimationFrame(draw), 400);
}
requestAnimationFrame(draw); new IntersectionObserver(e => (run = e[0].isIntersecting)).observe(cv);
hb.onclick = async () => {
  hb.disabled = true; Bb.classList.remove("on"); A.classList.add("on"); who = 1; const tick = (t, d, an) => (amp = amp * .7 + level(an) * .9);
  await play("say-worry", { tick }); amp = 0; await new Promise(r => setTimeout(r, 500)); A.classList.remove("on"); Bb.classList.add("on"); who = 2; await play("r-worried", { tick }); amp = 0; who = 0; hb.disabled = false; hb.innerHTML = icon("play") + "Hear them again"; setTimeout(() => Bb.classList.remove("on"), 3500);
};

/* ---- one sentence, step by step */
const TRUE = [-.46, .42], st = { g: [], i: 0, reply: null }, S = $(".story"), view = $(".view"), tell = $(".tell"), nav = $(".steps");
const faceFor = { joy: "joy", excitement: "excitement", contentment: "contentment", relief: "contentment", relaxed: "relaxed", neutral: "neutral", surprise: "surprise", worry: "mask", fear: "fear", anger: "anger", sarcasm: "neutral", disappointed: "disappointed", sadness: "sadness", fatigue: "fatigue" };
const voiceFor = { contentment: "relief", relaxed: "relief", disappointed: "sadness" }, img = (n, a = "") => `${base}assets/img/${n}.webp`;
const V = await voice(), guessName = p => { const n = nearest(p)[0][0]; return n === "disappointed" ? "disappointment" : n === "relaxed" ? "relaxation" : n; };
const wv = (id, c) => `<div style="width:100%;max-width:560px" data-wave="${id}">${waveSVG(V[id], { w: 640, h: 170, color: c || "var(--und)", label: "Waveform and pitch" })}</div>`;
const playBtn = (id, t = "Play") => `<button class="btn" type="button" data-clip="${id}">${icon("play")}${t}</button>`;
const quote = `<p class="quote">“It went well.<br>Really.”</p>`;
const face = `<div class="stack"><div class="ann"><img src="${img("face-mask")}" width="480" height="480" alt="A smile with raised and drawn brows"><svg viewBox="0 0 480 480"><g fill="none" stroke="var(--und)" stroke-width="2.2" stroke-linecap="round"><path d="M172 214c18-12 44-17 74-14M290 197c28-4 58 0 80 12"/><path d="M222 402c26 26 96 28 126-4"/></g><g font-family="var(--sans)" font-size="15" font-weight="600" text-anchor="middle"><circle cx="268" cy="176" r="12" fill="var(--und)"/><text x="268" y="181.5" style="fill:#fff">1</text><circle cx="286" cy="444" r="12" fill="var(--und)"/><text x="286" y="449.5" style="fill:#fff">2</text></g></svg></div><p style="font-size:17px;color:var(--ink-2)"><b>1</b> Brows raised and drawn together &nbsp;&nbsp; <b>2</b> Corners of the lips up</p></div>`;
const STEP = [
  { n: "Words", p: "und", f: "f(x<sup>T</sup>)", v: () => quote, h: "A friend tells you this.", t: "You have only the text. How does your friend feel? Click the plane: further right is more pleasant, further up is more excited.", ask: 1 },
  { n: "Voice", p: "und", f: "f(x<sup>T</sup>, x<sup>A</sup>)", v: () => `<div class="stack"><p class="quote" style="font-size:34px">“It went well. Really.”</p>${wv("say-worry")}${playBtn("say-worry", "Play the voice")}</div>`, h: "Now you hear it.", t: "The words have not changed. The voice is slow and quiet, with long gaps, and the line shows its pitch. Where do you place your friend now?", ask: 1, auto: "say-worry" },
  { n: "Face", p: "und", f: "f(x<sup>T</sup>, x<sup>A</sup>, x<sup>V</sup>)", v: () => face, h: "And you see it.", t: "The mouth smiles, but the brows do not agree with it. Two parts of one face give two answers, and you have to weigh them.", ask: 1 },
  { n: "Context", p: "und", f: "f(x<sup>S</sup>, h)", v: () => `<div class="stack"><img src="${base}assets/img/phone.webp" width="800" height="533" style="border-radius:12px;max-width:450px;width:100%;aspect-ratio:4/3;object-fit:cover" alt="A silent phone in two hands"><p class="bubble">It is ten past eight in the evening. After the job interview, the company promised to call by five.</p></div>`, h: "One fact about the day.", t: "Nothing in the voice or the face has changed. Does the same smile still mean the same?", ask: 1 },
  { n: "Answer", p: "und", f: "(x<sup>S</sup>, h) → z", v: () => `<div class="stack" data-ans></div>`, h: "“I am worried that I did not get it.”", t: "" },
  { n: "Express", p: "gen", f: "(z, c) → x", v: () => `<div class="stack"><div class="ann" style="width:min(380px,100%)"><img class="f" data-face src="${img("face-mask")}" width="480" height="480" alt=""></div><div data-ew style="width:100%;max-width:470px"></div></div>`, h: "Now turn the direction around.", t: "Choose a state on the plane. The words stay the same, and the face and the voice express what you chose. That is <b>generation</b>.", gen: 1 },
  { n: "Respond", p: "uni", f: "(x<sup>S</sup>, h) → z → y", v: () => `<div class="stack"><img class="f" data-rob src="${img("companion-listen")}" width="480" height="480" alt="The companion listens" style="width:min(360px,100%)"></div>`, h: "What should a companion say?", t: "A <b>unified</b> system is told neither the emotion nor the reply. It has to infer one and find the other.", rep: 1 },
  { n: "Repeat", p: "int", f: "y<sub>t</sub> changes x<sub>t+1</sub>", v: () => `<div class="stack" data-loop></div>`, h: "Every reply changes what comes next.", t: "In <b>interaction</b> the answer of the system returns as its next input. A single good reply is then no longer the goal. The state of the person after many turns is." }
];
let pl, k;
nav.innerHTML = STEP.map((s, i) => `<button type="button" data-i="${i}" data-p="${s.p}">${s.n}</button>`).join("");
const reached = () => Math.min(STEP.length - 1, st.g.length >= 4 ? STEP.length - 1 : st.g.length);
function go(i) {
  stopAll(); clearInterval(k); st.i = i; const s = STEP[i]; S.dataset.p = s.p;
  $$("button", nav).forEach((b, n) => { b.toggleAttribute("aria-current", n === i); b.classList.toggle("was", n <= reached()); b.disabled = n > reached(); });
  const nb = $(`[data-i="${i}"]`, nav); nav.scrollTo({ left: nb.offsetLeft - nav.offsetLeft - nav.clientWidth / 2 + nb.offsetWidth / 2, behavior: "smooth" });
  view.innerHTML = s.v(); tell.innerHTML = `<h3>${s.h}</h3>${s.t ? `<p>${s.t}</p>` : ""}<div data-x></div><div class="nav">${i ? `<button class="quiet" type="button" data-prev>${icon("back")}Back</button>` : ""}<button class="btn main" type="button" data-next ${s.ask && !st.g[i] ? "disabled" : ""}>${i === STEP.length - 1 ? "Start again" : "Next"}</button><span class="fm">${s.f}</span></div>`;
  $("[data-prev]", tell)?.addEventListener("click", () => go(i - 1)); $("[data-next]", tell).onclick = () => { if (i === STEP.length - 1) { st.g = []; st.reply = null; go(0); } else go(i + 1); };
  const x = $("[data-x]", tell);
  if (s.ask) {
    const say = el("p"); pl = plane(x, { label: "Your guess", value: st.g[i], pick: q => { st.g[i] = q; st.g.length = Math.max(st.g.length, i + 1); show(); $("[data-next]", tell).disabled = false; $$("button", nav).forEach((b, n) => { b.disabled = n > reached(); }); } }); x.append(say);
    const show = () => { const g = st.g.slice(0, i + 1).filter(Boolean); pl.trail(g); pl.hide(); if (st.g[i]) { const d = i && st.g[i - 1] ? dist(st.g[i], st.g[i - 1]) : 0; say.innerHTML = `Your guess is close to <b>${guessName(st.g[i])}</b>.${i && st.g[i - 1] ? d < .15 ? " The new evidence hardly moved you." : ` The new evidence moved you by ${d.toFixed(1)} on a plane that is 2 wide.` : ""}`; } else say.textContent = ""; };
    show();
  }
  if (s.n === "Answer") {
    $("[data-ans]", view).style.width = "min(430px,100%)"; const p = plane($("[data-ans]", view), { label: "Your guesses and the answer" }); p.off(true); p.trail(st.g, TRUE); p.el.style.width = "100%";
    const D = st.g.map(g => dist(g, TRUE)), names = ["words", "voice", "face", "context"], best = D.indexOf(Math.min(...D));
    x.innerHTML = `<p>The golden dot is what your friend would say. Your four guesses lie this far from it:</p><div style="display:grid;grid-template-columns:auto 1fr auto;gap:7px 14px;align-items:center;font-size:16.5px;margin:4px 0 16px">${D.map((d, n) => `<span>${n + 1} ${n ? "+ " : ""}${names[n]}</span><i style="height:11px;border-radius:3px;background:${n === best ? "var(--p)" : "var(--rule-2)"};width:${clamp(d / 1.6, .02, 1) * 100}%"></i><b class="num">${d.toFixed(1)}</b>`).join("")}</div><p>${D[3] < D[0] - .1 ? "Every channel you added carried information that the words left out." : D[0] < .35 ? "You suspected it from the words alone. A machine that reads only the text has no reason to." : "More evidence did not bring you closer, which happens to machines as well: a smile is a strong cue, and it can mislead."} This inference is <b>understanding</b>, and <a href="${base}read/5.html">Chapter 5</a> shows how systems learn it.</p>`;
  }
  if (s.gen) {
    const f = $("[data-face]", view), w = $("[data-ew]", view), say = el("p"); let last = ""; const upd = (q, fin) => { const e = nearest(q, Object.keys(faceFor))[0][0], c = "say-" + (voiceFor[e] || e); if (e !== last) { last = e; f.src = img("face-" + faceFor[e]); w.innerHTML = waveSVG(V[c], { w: 640, h: 120, color: "var(--gen)", dur: 4.4, bars: 90 }); say.innerHTML = `Nearest expression: <b>${guessName(EMO[e])}</b>.`; } if (fin) sound(c, w.firstChild); };
    pl = plane(x, { label: "Choose a state", live: true, pick: upd }); x.append(say, el("p", { html: `What must stay fixed while the emotion changes is the central question of <a href="${base}read/6.html">Chapter 6</a>.` }));
    pl.set(EMO.excitement); upd(EMO.excitement, false);
  }
  if (s.rep) {
    const R = [["great", "Great to hear! What is next on your list?", "It takes the words literally. A pipeline that passes on only the transcript answers like this.", "speak-3"], ["worried", "You still sound worried.", "It used the voice. The reply names the state and leaves room to talk.", "speak"], ["none", "(It says nothing and nods.)", "Silence is a response as well, and its effect depends on the moment. Chapter 8 returns to it.", "calm"]];
    x.innerHTML = `<div class="replies">${R.map(r => `<button type="button" data-r="${r[0]}" aria-pressed="${st.reply === r[0]}">${icon(r[0] === "none" ? "check" : "sound")}<span>${r[1]}</span></button>`).join("")}</div><p data-c>${st.reply ? R.find(r => r[0] === st.reply)[2] : "Choose one and listen."}</p><p>Where the inferred state lives inside such a system is the subject of <a href="${base}read/7.html">Chapter 7</a>.</p>`;
    $$("[data-r]", x).forEach(b => (b.onclick = () => { st.reply = b.dataset.r; $$("[data-r]", x).forEach(c => c.setAttribute("aria-pressed", c === b)); const r = R.find(q => q[0] === st.reply); $("[data-c]", x).textContent = r[2]; $("[data-rob]", view).src = img("companion-" + r[3]); if (r[0] !== "none") play("r-" + r[0], { end: () => { const o = $("[data-rob]", view); if (o) o.src = img("companion-calm"); } }); }));
  }
  if (s.n === "Repeat") {
    const box = $("[data-loop]", view); box.style.width = "min(430px,100%)"; const p = plane(box, { label: "Two courses of one conversation" }); p.off(true); p.el.style.width = "100%";
    const run = (toward, n) => { const o = [[...TRUE]]; for (let i = 0; i < n; i++) { const a = o.at(-1); o.push([a[0] + (toward[0] - a[0]) * .33 + Math.sin(i * 2.1) * .035, a[1] + (toward[1] - a[1]) * .33 + Math.cos(i * 1.7) * .035]); } return o; };
    const paths = [[run([.32, -.32], 6), "var(--int)", "worry is named"], [run([-.72, -.12], 6), "var(--ink-3)", "worry is overlooked"]]; let n = 0;
    const paint = () => { p.over.replaceChildren(); paths.forEach(([q, c, t]) => { const s = q.slice(0, n + 1); p.over.insertAdjacentHTML("beforeend", `<path d="${s.map((a, i) => (i ? "L" : "M") + p.X(a[0]).toFixed(1) + " " + p.Y(a[1]).toFixed(1)).join("")}" fill="none" stroke="${c}" stroke-width="2.4"/>${s.map(a => `<circle cx="${p.X(a[0])}" cy="${p.Y(a[1])}" r="5" fill="${c}"/>`).join("")}${n >= 6 ? `<text x="${p.X(q[6][0]) + (q[6][0] > 0 ? 0 : 0)}" y="${p.Y(q[6][1]) + 24}" text-anchor="middle" font-size="15" fill="var(--ink)" font-family="var(--sans)">${t}</text>` : ""}`); }); if (n < 6) n++; else clearInterval(k); };
    paint(); k = setInterval(paint, 420);
    x.innerHTML = `<p>The two lines are invented to show the idea. <a href="${base}read/8.html">Chapter 8</a> asks what real studies have measured, and the experiment <a href="${base}labs/loop.html">Closing the loop</a> lets you set the policy, its errors, and its delay.</p><p style="display:flex;gap:10px;flex-wrap:wrap;margin-top:18px"><a class="btn" href="${base}read/1.html">${icon("book")}Read from the beginning</a><a class="btn" href="${base}paths.html">Choose a learning path</a></p>`;
  }
  if (s.auto && st.auto !== i) { st.auto = i; sound(s.auto, $("[data-wave] svg", view)); }
}
const sound = (id, svg) => play(id, { tick: (t, d) => head(svg, t, svg.closest("[data-ew]") ? 4.4 : d), end: () => head(svg, 1, 0) });
view.addEventListener("click", e => { const b = e.target.closest("[data-clip]"); if (b) sound(b.dataset.clip, $("[data-wave] svg", view)); });
nav.addEventListener("click", e => { const b = e.target.closest("button"); if (b && !b.disabled) go(+b.dataset.i); });
go(0);

/* ---- progress on the chapter list, last place */
const rd = store.get("read", {}); $$(".chaps [data-c]").forEach(a => { const n = +a.dataset.n, d = Object.keys(rd).filter(s => s.split(".")[0] === a.dataset.c).length; $("i", a)?.style.setProperty("--w", n ? Math.min(100, d / n * 100) + "%" : "0%"); });
const last = store.get("last"); if (last) { const r = $(".resume"); r.hidden = false; $("span", r).innerHTML = `You stopped at <b>${esc(last.t)}</b>${last.s ? `, section ${esc(last.s)}` : ""}.`; $("a", r).href = `${base}read/${last.ch}.html${last.s ? "#s" + last.s : ""}`; }

/* ---- every work is a dot */
(await import("./dots.js")).dots($(".dots"), w => (location.href = `${base}library.html#w=${w.id}`));
