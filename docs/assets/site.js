/* Interactive companion of the survey. No dependencies. The data come from data.js, which scripts/build.py generates. */
(() => {
"use strict";
const D = window.SURVEY, $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;"}[c]));
const norm = s => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
const P = D.papers, BY = new Map(P.map(p => [p.id, p])), MODS = {T: "Text", A: "Audio", V: "Vision", P: "Physiology", M: "Music"};
const PIL = D.pillars, CH = new Map(D.chapters.map(c => [c.no, c])), SEC = new Map(), GROUPS = {understanding: "und", generation: "gen", unified: "uni", interaction: "int", foundations: "fnd", background: "fnd", outlook: "out"};
D.chapters.forEach(c => { SEC.set(c.no, c); c.sections.forEach(s => { SEC.set(s.no, s); s.tasks.forEach(t => SEC.set(t.no, t)); }); });
const chOf = no => no.split(".")[0], colour = no => `var(--${GROUPS[CH.get(chOf(no)).group]})`, inSec = (p, no) => p.section === no || p.section.startsWith(no + ".");
const count = no => P.filter(p => inSec(p, no)).length, works = n => `${n} ${n === 1 ? "work" : "works"}`;
const text = (el, s) => { el.textContent = s; };
let toastT; const toast = s => { const t = $("#toast"); t.textContent = s; t.classList.add("on"); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove("on"), 1900); };
const copy = async (s, msg) => {
  try { await navigator.clipboard.writeText(s); } catch { const a = document.createElement("textarea"); a.value = s; document.body.append(a); a.select(); document.execCommand("copy"); a.remove(); }
  toast(msg);
};
const ease = (el) => el.scrollIntoView({behavior: matchMedia("(prefers-reduced-motion:reduce)").matches ? "auto" : "smooth", block: "start"});
const secLink = (no, label) => { const s = SEC.get(no); return `<button class="lk" data-sec="${no}" style="--c:${colour(no)}"><b>§${no}</b> ${esc(label || s.short || s.title)}<span>${count(no)}</span></button>`; };

text($("[data-n=papers]"), P.length); text($("[data-n=datasets]"), D.datasets.length); text($("#date"), D.date); text($("#citeBib"), D.citation);
$("#copyCite").onclick = () => copy(D.citation, "Citation copied");

/* ---------- popover ---------- */
const pop = $("#pop");
function showPop(el, html, c) {
  pop.innerHTML = html; pop.style.setProperty("--c", c || "var(--ink)"); pop.hidden = false;
  const r = el.getBoundingClientRect(), w = pop.offsetWidth, h = pop.offsetHeight;
  pop.style.left = Math.max(8, Math.min(innerWidth - w - 8, r.left + r.width / 2 - w / 2)) + scrollX + "px";
  pop.style.top = (r.top - h - 12 > 60 ? r.top - h - 12 : r.bottom + 12) + scrollY + "px";
}
const hidePop = () => { pop.hidden = true; };
const hover = (el, html, c) => { el.addEventListener("pointerenter", () => showPop(el, html(), c)); el.addEventListener("focus", () => showPop(el, html(), c)); el.addEventListener("pointerleave", hidePop); el.addEventListener("blur", hidePop); };

/* ---------- cover scene ---------- */
const HOT = [ // label, subtitle, icon, position on the cover page in points, pillar, section, search words, text
  ["Understanding", "signals → affect", "", 112, 344, "und", "5", "", "A system infers an affect state from signals."],
  ["Unified models", "signals → affect → response", "", 306, 344, "uni", "7", "", "A system infers the affect of a user and decides on a response."],
  ["Generation", "affect → signals", "", 500, 344, "gen", "6", "", "A system expresses a given affect state."],
  ["Interaction", "each response changes the next signal", "", 306, 768, "int", "8", "", "Understanding and generation form a loop over time."],
  ["Language", "“It went well. Really.”", "i-quote", 224.1, 463.1, "und", "5.2", "", "Who feels what, toward which target, and why, often against the literal wording."],
  ["Face", "", "i-face", 200.5, 486.7, "und", "5.1.1", "", "Facial expressions, action units, and their change over time."],
  ["Speech", "", "i-mic", 224.1, 545.6, "und", "5.1.2", "", "Pitch, loudness, rate, and voice quality reveal the emotion of a speaker."],
  ["Body", "", "i-hand", 258.5, 566.5, "und", "5", "body gesture", "Posture, gesture, and gait carry emotion as well."],
  ["Physiology", "", "i-heart", 199.2, 702.9, "und", "5.1.4", "", "EEG, heart rate, and skin conductance, measured by worn sensors."],
  ["Speech", "", "i-speaker", 420.7, 558.7, "gen", "6.2", "", "Speech that delivers given words with a given emotion."],
  ["Face and avatar", "", "i-mask", 398.4, 367.4, "gen", "6.3", "", "Edited faces, talking heads, and avatars that express an emotion."],
  ["Image and video", "", "i-image", 393.1, 501.1, "gen", "6.4", "", "Pictures and videos that evoke a given emotion in the viewer."],
  ["Music", "", "i-music", 446.9, 467, "gen", "6.5", "", "Music that follows an emotion or the mood of a video."],
  ["Body motion", "", "i-body", 528.8, 422.5, "gen", "6.3.4", "", "Gestures and movement that accompany emotional speech."],
  ["Language", "“You still sound worried.”", "i-quote", 454.7, 588.9, "uni", "7.1", "", "Replies that recognize how the user feels and respond to it."],
  ["group interaction", "", "i-group", 216, 371, "int", "8.2", "", "Who is addressed, who speaks next, and how the group feels."],
  ["long-term companions", "", "i-clock", 428.5, 641.3, "int", "8.4", "", "Memory, learning from the user, and companionship over months."],
  ["social robots", "", "i-robot", 232, 737, "int", "8.3", "", "Virtual humans, robots, touch, and physiology in closed loops."]];
const scene = $("#scene"), TOP = 318;
HOT.forEach(([t, sub, icon, x, y, g, no, q, txt]) => {
  const make = parent => {
    const b = document.createElement("button"); b.className = "chip" + (icon ? "" : " big"); b.style.cssText = `--c:var(--${g});left:${x / 6.12}%;top:${(y - TOP) / 4.74}%`;
    b.innerHTML = icon ? `<svg viewBox="0 0 16 16" aria-hidden="true"><use href="#${icon}"/></svg><span>${esc(t)}${sub ? `<i>${esc(sub)}</i>` : ""}</span>` : `${esc(t)}<small>${esc(sub)}</small>`;
    const f = {sec: no, q}, n = () => select(f).length;
    b.onclick = () => { hidePop(); openLibrary(f); };
    hover(b, () => { const ex = select(f).filter(p => p.name || /^[^:]{2,26}:/.test(p.title)).sort((a, b) => b.year - a.year).slice(0, 4).map(short); return `<h4 class="serif">${esc(t[0].toUpperCase() + t.slice(1))}</h4><p>${esc(txt)}</p><p><b class="n">${works(n())}</b> in §${no}${q ? ", matching “" + esc(q.replace(" ", "” or “")) + "”" : ""}</p>${ex.length ? `<p class="ex">Recent: ${ex.map(esc).join(", ")}</p>` : ""}`; }, `var(--${g})`);
    parent.append(b);
  };
  make(scene); make($("#sceneList"));
});
const short = p => p.name || (/^[^:]{2,26}:/.test(p.title) ? p.title.split(":")[0] : p.authors[0].split(" ").pop() + (p.authors.length > 1 ? " et al." : ""));
["surprise", "excitement", "happiness", "calm", "fatigue", "sadness", "anger", "fear"].forEach((w, i) => {
  const a = -80 + i * 45, r = 46.5, up = Math.sin(a * Math.PI / 180) < .2; const x = r * Math.cos(a * Math.PI / 180), y = r * Math.sin(a * Math.PI / 180);
  $("#orbwords").insertAdjacentHTML("beforeend", `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" dy="2" text-anchor="middle" transform="rotate(${up ? a + 90 : a - 90} ${x.toFixed(1)} ${y.toFixed(1)})">${w}</text>`);
});
const orb = $(".orb"); orb.addEventListener("click", () => ease($("#plane")));
orb.addEventListener("pointerenter", () => showPop(orb, `<h4 class="serif">Affect state <i>z</i></h4><p>A label, a point of valence and arousal, a structure, or a description in words. Every task estimates it, receives it, or changes it.</p><p class="ex">Click to move the point yourself.</p>`)); orb.addEventListener("pointerleave", hidePop);

/* ---------- affective loop ---------- */
const ARC = {a: "M128 158C170 84 214 66 250 64", b: "M370 64C406 66 450 84 492 158", c: "M500 262C440 372 180 372 120 262"};
const ACTIVE = {understanding: "a", generation: "b", unified: "ab", interaction: "abc"};
function drawLoop(id) {
  const on = ACTIVE[id], pl = PIL.find(p => p.id === id), c = colour(pl.ch), y = id === "generation" ? "signals x that express z" : "response y";
  $("#loopSvg").style.setProperty("--c", c);
  $("#loopSvg").innerHTML = `<defs><clipPath id="ca"><circle cx="96" cy="210" r="58"/></clipPath><clipPath id="cb"><circle cx="524" cy="210" r="58"/></clipPath><marker id="mk" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="4.200" markerHeight="4.200" orient="auto-start-reverse"><path d="M1 1l7 4-7 4" fill="none" stroke="context-stroke" stroke-width="2"/></marker></defs>` +
    Object.entries(ARC).map(([k, d]) => `<path class="arc ${on.includes(k) ? "on" : ""}" d="${d}" marker-end="url(#mk)"/>${on.includes(k) ? `<path class="flow" d="${d}"/>` : ""}<path class="hit" d="${d}" data-k="${k}"/>`).join("") +
    `<image href="assets/img/person.webp" x="38" y="152" width="116" height="116" clip-path="url(#ca)"/><circle cx="96" cy="210" r="58" fill="none" stroke="#C9D1D9"/>
     <image href="assets/img/system.webp" x="466" y="152" width="116" height="116" clip-path="url(#cb)"/><circle cx="524" cy="210" r="58" fill="none" stroke="#C9D1D9"/>
     <g transform="translate(310 74)"><circle r="54" fill="#fff" stroke="#C9D1D9"/><path d="M-40 0H40M0-40V40" stroke="#D4DBE1"/><circle r="6" cx="-17" cy="-10" fill="var(--c)"/></g>
     <text class="t" x="96" y="292" text-anchor="middle">person</text><text class="t" x="524" y="292" text-anchor="middle">system</text><text class="t" x="310" y="152" text-anchor="middle">affect state z</text>
     <text class="${on.includes("a") ? "on" : ""}" x="132" y="86" text-anchor="end">signals x</text><text class="${on.includes("b") ? "on" : ""}" x="488" y="86">${y}</text><text class="${on.includes("c") ? "on" : ""}" x="310" y="378" text-anchor="middle">the response changes the next signal</text>
     <text x="310" y="222" text-anchor="middle" font-style="italic">context h: the dialogue,</text><text x="310" y="243" text-anchor="middle" font-style="italic">the speakers, the situation</text>`;
  $$("#loopSvg .hit").forEach(h => h.onclick = () => pickPillar({a: "understanding", b: "generation", c: "interaction"}[h.dataset.k]));
  const chap = CH.get(pl.ch), fig = {understanding: "understanding", generation: "generation", unified: "unified", interaction: "interaction"}[id];
  $("#pillarPanel").style.setProperty("--c", c);
  $("#pillarPanel").innerHTML = `<h3>${esc(pl.name)}</h3><p>${esc(pl.text)}</p><dl class="io"><dt>Given</dt><dd>${esc(pl.given)}</dd><dt>Produces</dt><dd>${esc(pl.produces)}</dd><dt>Form</dt><dd class="f">${esc(pl.form)}</dd><dt>Works</dt><dd>${count(pl.ch)}</dd></dl>
    <div class="links">${chap.sections.map(s => secLink(s.no, s.title)).join("")}</div>`;
  $("#loopFig").innerHTML = `<button class="thumb" style="--c:${c}" data-fig="${fig}"><img src="assets/fig/${fig}.webp" alt="Overview figure of the chapter: ${esc(pl.name)}"></button>`;
  $$("#pillarTabs button").forEach(b => b.setAttribute("aria-selected", b.dataset.id === id));
}
const pickPillar = id => drawLoop(id);
$("#pillarTabs").innerHTML = PIL.map(p => `<button role="tab" data-id="${p.id}" style="--c:${colour(p.ch)}">${esc(p.name)}<small>${count(p.ch)}</small></button>`).join("");
$$("#pillarTabs button").forEach(b => b.onclick = () => pickPillar(b.dataset.id)); drawLoop("understanding");

/* ---------- emotion plane ---------- */
const EMO = { // valence, arousal, face, scene, caption
  joy: [.78, .38, "joy", "contentment", "Sunlight dances on the lake."],
  excitement: [.58, .82, "excitement", "excitement", "Fireworks burst above the lake and set the water alight."],
  surprise: [.08, .86, "surprise", "excitement", "Suddenly, lights flare up on the other shore!"],
  fear: [-.52, .80, "fear", "fear", "Black waves crash toward the lonely house."],
  anger: [-.80, .50, "anger", "fear", "The storm beats against the house and does not stop."],
  disappointment: [-.62, -.12, "disappointed", "sadness", "The guests have left, and the lake is grey again."],
  sadness: [-.70, -.52, "sadness", "sadness", "A lonely house stands by the still water."],
  fatigue: [-.16, -.82, "fatigue", "sadness", "The lake lies heavy and quiet, and nothing moves."],
  contentment: [.66, -.48, "contentment", "contentment", "A little house rests beside the evening lake."],
  neutral: [0, 0, "neutral", "source", "A white house stands beside a lake."]};
const S = {v: .66, a: -.48, mode: "gen", target: null, guess: null, shown: false, off: new Set()}, near = (v, a) => Object.keys(EMO).reduce((b, k) => Math.hypot(EMO[k][0] - v, EMO[k][1] - a) < Math.hypot(EMO[b][0] - v, EMO[b][1] - a) ? k : b);
const R = 100, plane = $("#planeSvg");
plane.innerHTML = `<circle r="${R}" fill="#FAFCFD" stroke="#C9D1D9"/><path d="M-${R} 0H${R}M0-${R}V${R}" stroke="#D4DBE1"/><text class="ax" x="${R - 5}" y="-4" text-anchor="end">pleasant</text><text class="ax" x="-${R - 5}" y="-4">unpleasant</text><text class="ax" x="4" y="-${R + 5}">excited</text><text class="ax" x="4" y="${R + 12}">calm</text><g id="words"></g><line id="gap" stroke="#B8323A" stroke-dasharray="3 3" visibility="hidden"/><g id="aim" visibility="hidden"><circle r="6" fill="none" stroke="#B8323A" stroke-width="2"/><path d="M-9 0H9M0-9V9" stroke="#B8323A"/></g><circle id="pt" r="7.500" fill="#B8323A" stroke="#fff" stroke-width="2.500"/>`;
$("#words").innerHTML = Object.entries(EMO).map(([k, e]) => `<text data-k="${k}" x="${e[0] * R}" y="${-e[1] * R + 15}" text-anchor="middle">${k}</text><circle cx="${e[0] * R}" cy="${-e[1] * R}" r="1.8" fill="#9AA3AD"/>`).join("");
const eye = k => `<button class="eye" data-eye="${k}" aria-label="Hide or show this channel">hide</button>`;
$("#channels").innerHTML = `
 <div class="ch" data-ch="face"><header><h4>Face</h4><a href="#" data-go="6.3">§6.3</a>${eye("face")}</header><div class="body"><div class="stack face">${[...new Set(Object.values(EMO).map(e => e[2]))].map(f => `<img data-f="${f}" src="assets/img/face-${f}.webp" alt="" loading="lazy">`).join("")}</div></div></div>
 <div class="ch" data-ch="scene"><header><h4>Image and words</h4><a href="#" data-go="6.4">§6.1, 6.4</a>${eye("scene")}</header><div class="body"><div class="stack lake">${[...new Set(Object.values(EMO).map(e => e[3]))].map(f => `<img data-f="${f}" src="assets/img/lake-${f}.webp" alt="" loading="lazy">`).join("")}</div><p class="cap" id="cap"></p></div></div>
 <div class="ch" data-ch="voice"><header><h4>Voice</h4><a href="#" data-go="6.2">§6.2</a>${eye("voice")}</header><div class="body"><svg class="wave" id="wave" viewBox="0 0 320 110" aria-hidden="true"></svg><button class="play" id="playV"><svg viewBox="0 0 16 16"><use href="#i-play"/></svg>Play the melody of the sentence</button></div></div>
 <div class="ch" data-ch="music"><header><h4>Music</h4><a href="#" data-go="6.5">§6.5</a>${eye("music")}</header><div class="body"><svg class="wave" id="roll" viewBox="0 0 320 110" aria-hidden="true"></svg><button class="play" id="playM"><svg viewBox="0 0 16 16"><use href="#i-play"/></svg>Play the phrase</button></div></div>`;
$$("[data-go]").forEach(a => a.onclick = e => { e.preventDefault(); openLibrary({sec: a.dataset.go}); });
$$("[data-eye]").forEach(b => b.onclick = () => { const k = b.dataset.eye; S.off.has(k) ? S.off.delete(k) : S.off.add(k); paintEyes(); });
const paintEyes = () => $$(".ch").forEach(c => { const o = S.off.has(c.dataset.ch); c.classList.toggle("off", o); text($(".eye", c), o ? "show" : "hide"); });
const state = () => S.mode === "gen" ? [S.v, S.a] : [EMO[S.target][0], EMO[S.target][1]];
const seeded = n => { const x = Math.sin(n * 91.7) * 43758.5; return x - Math.floor(x); };
const pitch = (v, a) => [.1, .62, .35, 1, .7, .45, .2].map((s, i) => 165 + 55 * a + 14 * v + (s - .45) * (55 + 60 * a + 25 * Math.abs(v)) + (v > 0 && i === 6 ? 22 * v : 0) - (v < 0 ? i * 3.500 : 0)); // seven syllables, in Hz
const pace = a => .21 - .075 * a;
const SCALE = {up: [0, 2, 4, 7, 9, 12, 14, 16], down: [0, 2, 3, 7, 8, 12, 14, 15]};
const phrase = (v, a) => { const s = SCALE[v >= 0 ? "up" : "down"], fast = a > .25, n = fast ? 12 : a < -.4 ? 5 : 8, out = []; for (let i = 0; i < n; i++) { const k = Math.min(7, Math.max(0, Math.round(3.500 + 3 * Math.sin(i * (fast ? 1.900 : 1.100) + (v < 0 ? 2 : 0)) + (v > 0 ? 1 : -1)))); out.push([i, s[k], 1]); if (i % (fast ? 4 : 3) === 0) out.push([i, s[0] - 12, fast ? 3 : 2.500]); if (i === n - 1) out.push([i, s[2] - 0, 1]); } return {notes: out, n}; };
function drawChannels() {
  const [v, a] = state(), k = near(v, a), e = EMO[k];
  $$(".stack.face img").forEach(i => i.classList.toggle("on", i.dataset.f === e[2])); $$(".stack.lake img").forEach(i => i.classList.toggle("on", i.dataset.f === e[3])); text($("#cap"), "“" + e[4] + "”");
  const f = pitch(v, a), W = 320, dur = Math.min(1, pace(a) / .285), w = (W - 24) * dur, x0 = 12, amp = 12 + 15 * (a + 1) / 2 + 5 * Math.abs(v); let bars = "", n = Math.round(w / 3.600);
  for (let i = 0; i < n; i++) { const u = i / n * 7, s = Math.floor(u), env = Math.sin(Math.PI * (u - s)) ** .7, h = Math.max(1, amp * env * (.45 + .55 * seeded(i)) * (s === 3 ? 1.200 : .85)); bars += `<line x1="${(x0 + i * 3.600).toFixed(1)}" x2="${(x0 + i * 3.600).toFixed(1)}" y1="${(72 - h).toFixed(1)}" y2="${(72 + h).toFixed(1)}"/>`; }
  const pts = f.map((h, i) => [x0 + (i + .5) * w / 7, 60 - (h - 165) * .33]); let d = `M${pts[0]}`; for (let i = 1; i < 7; i++) { const [p, q] = [pts[i - 1], pts[i]], m = (p[0] + q[0]) / 2; d += `C${m} ${p[1]} ${m} ${q[1]} ${q}`; }
  $("#wave").innerHTML = `<g stroke="#E7A979" stroke-width="2" stroke-linecap="round">${bars}</g><path d="${d}" fill="none" stroke="#22283A" stroke-width="2.200" stroke-linecap="round"/>`;
  const ph = phrase(v, a), cw = 296 / ph.n, lo = -12, hi = 16; $("#roll").innerHTML = Array.from({length: 6}, (_, i) => `<line x1="12" x2="308" y1="${10 + i * 18}" y2="${10 + i * 18}" stroke="#EDF1F4"/>`).join("") + ph.notes.map(([i, s, l]) => `<rect x="${12 + i * cw + 1}" y="${(96 - (s - lo) / (hi - lo) * 86).toFixed(1)}" width="${Math.min(296 - i * cw, cw * l) - 2}" height="6" rx="2" fill="${s < 0 ? "#E7A979" : "#BF5A22"}"/>`).join("");
}
function drawPlane() {
  const g = S.mode === "gen", pt = $("#pt"), p = g ? [S.v, S.a] : S.guess, k = g ? near(S.v, S.a) : S.shown ? S.target : null;
  pt.setAttribute("visibility", p ? "visible" : "hidden"); if (p) { pt.setAttribute("cx", p[0] * R); pt.setAttribute("cy", -p[1] * R); }
  $$("#words text").forEach(t => t.classList.toggle("near", t.dataset.k === k));
  const aim = $("#aim"), gap = $("#gap"), on = !g && S.shown; aim.setAttribute("visibility", on ? "visible" : "hidden"); gap.setAttribute("visibility", on ? "visible" : "hidden");
  if (on) { const t = EMO[S.target]; aim.setAttribute("transform", `translate(${t[0] * R} ${-t[1] * R})`); Object.entries({x1: t[0] * R, y1: -t[1] * R, x2: S.guess[0] * R, y2: -S.guess[1] * R}).forEach(([a, b]) => gap.setAttribute(a, b)); }
  const f = n => (n < 0 ? "−" : "+") + Math.abs(n).toFixed(2), read = $("#planeRead");
  if (g) read.innerHTML = `<i>z</i> = (${f(S.v)}, ${f(S.a)}), close to <b>${k}</b>`;
  else if (!S.guess) read.innerHTML = "Look, read, and listen. Then click the point where you would place this state.";
  else if (!S.shown) read.innerHTML = `Your answer: (${f(S.guess[0])}, ${f(S.guess[1])}), close to <b>${near(...S.guess)}</b>`;
  else { const t = EMO[S.target], dd = Math.hypot(t[0] - S.guess[0], t[1] - S.guess[1]); read.innerHTML = `The signals were made for <b>${S.target}</b> at (${f(t[0])}, ${f(t[1])}). ${dd < .25 ? "Your answer is close to it." : dd < .7 ? "Your answer differs somewhat." : "Your answer is far from it."} People often differ on such labels (<a href="#" data-go2="5.4.3">§5.4.3</a>).`; $("[data-go2]").onclick = e => { e.preventDefault(); openLibrary({sec: "5.4.3"}); }; }
  $("#planeCtl").innerHTML = g ? `<button class="btn s" data-c="tour">Tour of the emotions</button>` : `<button class="btn s" data-c="show" ${S.guess && !S.shown ? "" : "disabled"}>Reveal</button><button class="btn s" data-c="next">Next signals</button>`;
}
const redraw = () => { drawPlane(); drawChannels(); };
let tour; const stopTour = () => { clearInterval(tour); tour = null; };
$("#planeCtl").onclick = e => {
  const c = e.target.dataset.c; if (!c) return;
  if (c === "show") { S.shown = true; S.off.clear(); paintEyes(); drawPlane(); }
  if (c === "next") newRound();
  if (c === "tour") { if (tour) return stopTour(); const ks = Object.keys(EMO); let i = 0; const go = () => { if (i >= ks.length) return stopTour(); [S.v, S.a] = EMO[ks[i++]]; redraw(); }; go(); tour = setInterval(go, 1700); }
};
function newRound() { const ks = Object.keys(EMO).filter(k => k !== "neutral" && k !== S.target); S.target = ks[Math.floor(Math.random() * ks.length)]; S.guess = null; S.shown = false; S.off = new Set(["face"]); paintEyes(); redraw(); }
$$("#planeMode button").forEach(b => b.onclick = () => { stopTour(); S.mode = b.dataset.m; $$("#planeMode button").forEach(x => x.classList.toggle("on", x === b)); if (S.mode === "und") newRound(); else { S.off.clear(); paintEyes(); redraw(); } });
const setPoint = (v, a) => { const r = Math.hypot(v, a); if (r > 1) { v /= r; a /= r; } if (S.mode === "gen") { S.v = v; S.a = a; redraw(); } else if (!S.shown) { S.guess = [v, a]; drawPlane(); } };
const fromEvent = e => { const m = plane.getScreenCTM().inverse(), q = new DOMPoint(e.clientX, e.clientY).matrixTransform(m); setPoint(q.x / R, -q.y / R); };
plane.addEventListener("pointerdown", e => { stopTour(); try { plane.setPointerCapture(e.pointerId); } catch {} plane.dataset.drag = 1; fromEvent(e); });
plane.addEventListener("pointermove", e => plane.dataset.drag && fromEvent(e)); ["pointerup", "pointercancel"].forEach(t => plane.addEventListener(t, () => delete plane.dataset.drag));
plane.addEventListener("keydown", e => { const m = {ArrowLeft: [-.06, 0], ArrowRight: [.06, 0], ArrowUp: [0, .06], ArrowDown: [0, -.06]}[e.key]; if (!m) return; e.preventDefault(); stopTour(); const c = S.mode === "gen" ? [S.v, S.a] : S.guess || [0, 0]; setPoint(c[0] + m[0], c[1] + m[1]); });
let AC; const audio = () => { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); AC.resume(); return AC; };
$("#playV").onclick = () => {
  const c = audio(), [v, a] = state(), f = pitch(v, a), T = pace(a), t0 = c.currentTime + .05, o = c.createOscillator(), out = c.createGain(), forms = [[650, 1], [1150, .55], [2600, .16 + .1 * a]];
  o.type = "sawtooth"; out.gain.value = .26 + .12 * a; out.connect(c.destination);
  const env = c.createGain(); env.gain.setValueAtTime(0, t0);
  forms.forEach(([hz, g], j) => { const b = c.createBiquadFilter(), k = c.createGain(); b.type = "bandpass"; b.Q.value = 7; k.gain.value = g; f.forEach((_, i) => b.frequency.linearRampToValueAtTime(hz * [1, .62, 1.180, .8, 1.050, .7, 1][(i + j) % 7], t0 + (i + .4) * T)); o.connect(b); b.connect(k); k.connect(env); });
  f.forEach((h, i) => { const s = t0 + i * T; o.frequency.linearRampToValueAtTime(h, s + T * .5); env.gain.linearRampToValueAtTime(i === 3 ? 1 : .75, s + T * .3); env.gain.linearRampToValueAtTime(.12, s + T * .95); });
  env.gain.linearRampToValueAtTime(0, t0 + 7.200 * T); env.connect(out); o.frequency.setValueAtTime(f[0], t0); o.start(t0); o.stop(t0 + 7.400 * T);
};
$("#playM").onclick = () => {
  const c = audio(), [v, a] = state(), ph = phrase(v, a), T = .36 - .17 * a, t0 = c.currentTime + .05, base = 57 + Math.round(3 * a + 2 * v);
  ph.notes.forEach(([i, s, l]) => { const o = c.createOscillator(), g = c.createGain(), t = t0 + i * T, d = Math.max(.35, T * l * 1.400); o.type = "triangle"; o.frequency.value = 440 * 2 ** ((base + s - 57) / 12) / 1.0; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime((s < 0 ? .13 : .2) * (1 + .4 * a), t + .015); g.gain.exponentialRampToValueAtTime(.001, t + d); o.connect(g); g.connect(c.destination); o.start(t); o.stop(t + d + .05); });
};
redraw();

/* ---------- taxonomy ---------- */
const T = {ch: "5", sec: "5.3", task: ""};
const spark = ps => { const y0 = 1995, y1 = 2027, c = {}; ps.forEach(p => { const y = Math.max(y0, p.year); c[y] = (c[y] || 0) + 1; }); const m = Math.max(...Object.values(c)), w = 420, k = w / (y1 - y0 + 1); return `<svg class="spark" viewBox="0 0 ${w} 78" role="img" aria-label="Works per year">${Object.entries(c).map(([y, n]) => `<rect x="${((y - y0) * k + 1).toFixed(1)}" y="${(58 - n / m * 48).toFixed(1)}" width="${(k - 2).toFixed(1)}" height="${(n / m * 48).toFixed(1)}" rx="1.500" fill="var(--c)"><title>${y}: ${works(n)}</title></rect>`).join("")}<line x1="0" x2="${w}" y1="58.500" y2="58.500" stroke="#C9D1D9"/><text x="0" y="73">1995</text><text x="${(2010 - y0) * k}" y="73">2010</text><text x="${(2020 - y0) * k}" y="73">2020</text><text x="${w}" y="73" text-anchor="end">${y1}</text></svg>`; };
function drawTax() {
  const row = (no, t, n, max, on, k) => `<button class="row ${on ? "on" : ""}" data-k="${k}" data-no="${no}" style="--c:${colour(no)}"><span class="t"><span class="no">${no}</span><span>${esc(t)}</span><span class="n">${n}</span></span><span class="bar" style="width:${(n / max * 82).toFixed(1)}%"></span></button>`;
  const chs = D.chapters.map(c => [c.no, c.title.replace("Cross-Modal ", ""), count(c.no)]), mc = Math.max(...chs.map(c => c[2])), ch = CH.get(T.ch), sec = SEC.get(T.sec);
  const items = []; ch.sections.filter(s => count(s.no)).forEach(s => { items.push([s.no, s.title, count(s.no), "sec"]); if (s.no === T.sec) s.tasks.forEach(t => items.push([t.no, t.short || t.title, count(t.no), "task"])); });
  const ms = Math.max(1, ...items.map(i => i[2])), cur = T.task || T.sec || T.ch, node = SEC.get(cur), ps = P.filter(p => inSec(p, cur));
  const ex = (node.examples || (node.tasks || []).flatMap(t => t.examples.slice(0, 2))).map(e => BY.get(e.id)).filter(Boolean), reps = (ex.length ? ex : ps.slice(0, 6)), ds = D.datasets.filter(d => d.section === cur || d.section.startsWith(cur + "."));
  const mods = Object.keys(MODS).map(m => [m, ps.filter(p => (p.modalities || []).includes(m)).length]).filter(m => m[1]);
  $("#tax").innerHTML = `<div class="col">${chs.map(c => row(c[0], c[1], c[2], mc, c[0] === T.ch, "ch")).join("")}</div><div class="col">${items.map(i => row(i[0], i[1], i[2], ms, i[0] === cur, i[3])).join("") || `<p class="note" style="padding:14px 16px;margin:0">This chapter has no further division.</p>`}</div>
   <div class="col detail" style="--c:${colour(cur)}"><h3>${esc(node.title)}</h3><p>${esc(node.text || (T.task ? SEC.get(cur.split(".").slice(0, 2).join(".")).text : ""))}</p>${spark(ps)}
   ${mods.length ? `<h5>Modalities</h5><div class="links">${mods.map(m => `<button class="lk" data-mod="${m[0]}">${MODS[m[0]]}<span>${m[1]}</span></button>`).join("")}</div>` : ""}
   <h5>${ex.length ? "Representative works" : "Recent works"}</h5><div class="links">${reps.map(p => `<a class="lk" href="${esc(p.paper)}" target="_blank" rel="noopener" data-p="${p.id}">${esc(short(p))}<span>${p.year}</span></a>`).join("")}</div>
   ${ds.length ? `<h5>Datasets</h5><div class="links">${ds.slice(0, 12).map(d => `<button class="lk" data-ds="${esc(d.name)}">${esc(d.name)}</button>`).join("")}${ds.length > 12 ? `<button class="lk" data-dsall="1">and ${ds.length - 12} more</button>` : ""}</div>` : ""}
   <p><button class="btn s" data-all="1">List all ${works(ps.length)}</button></p></div>`;
  const box = $("#tax");
  $$(".row", box).forEach(b => b.onclick = () => { const {k, no} = b.dataset; if (k === "ch") { T.ch = no; T.sec = ""; T.task = ""; } else if (k === "sec") { T.sec = no; T.task = ""; } else T.task = no; hidePop(); drawTax(); });
  $("[data-all]", box).onclick = () => openLibrary({sec: cur}); $$("[data-mod]", box).forEach(b => b.onclick = () => openLibrary({sec: cur, mod: b.dataset.mod}));
  $$("[data-ds]", box).forEach(b => b.onclick = () => openData(b.dataset.ds)); $$("[data-dsall]", box).forEach(b => b.onclick = () => openData(""));
  $$("[data-p]", box).forEach(a => hover(a, () => card(BY.get(a.dataset.p)), colour(cur)));
}
const card = p => `<h4 class="serif">${esc(p.title)}</h4><p class="ex">${esc(p.authors.slice(0, 3).join(", "))}${p.authors.length > 3 ? " et al." : ""}</p><p><b class="n">${esc(p.label)}</b></p>`;
drawTax();

/* ---------- section x modality ---------- */
(() => {
  const ks = Object.keys(MODS), hex = {und: [42, 98, 163], gen: [191, 90, 34], uni: [132, 44, 80], int: [79, 122, 52]}, lum = c => { const f = c.map(v => (v /= 255) <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4); return .2126 * f[0] + .7152 * f[1] + .0722 * f[2]; }; let max = 0; const cell = (no, m) => P.filter(p => inSec(p, no) && (p.modalities || []).includes(m)).length;
  const rows = PIL.map(pl => ({pl, secs: CH.get(pl.ch).sections.map(s => ({s, n: ks.map(m => { const c = cell(s.no, m); max = Math.max(max, c); return c; })}))}));
  $("#heat").innerHTML = `<thead><tr><th></th>${ks.map(k => `<th scope="col">${MODS[k]}</th>`).join("")}</tr></thead><tbody>` + rows.map(({pl, secs}) => { const g = GROUPS[pl.id]; return `<tr class="p" style="--c:var(--${g})"><th colspan="6">${esc(pl.name)}</th></tr>` + secs.map(({s, n}) => `<tr style="--c:var(--${g})"><th class="l" scope="row"><b>${s.no}</b>${esc(s.title)}</th>${n.map((c, i) => { if (!c) return `<td class="z">0</td>`; const t = .08 + .92 * Math.sqrt(c / max), bg = hex[g].map(v => Math.round(255 + (v - 255) * t)), l = lum(bg), white = 1.05 / (l + .05) > (l + .05) / (lum([34, 40, 58]) + .05); return `<td><button style="--bg:rgb(${bg});--fg:${white ? "#fff" : "#22283A"}" data-s="${s.no}" data-m="${ks[i]}" aria-label="§${s.no}, ${MODS[ks[i]]}: ${works(c)}">${c}</button></td>`; }).join("")}</tr>`).join(""); }).join("") + "</tbody>";
  $$("#heat button").forEach(b => b.onclick = () => openLibrary({sec: b.dataset.s, mod: b.dataset.m}));
})();

/* ---------- timeline ---------- */
const STAGES = [["Hand-crafted features", "about 1995 to 2012", 1995, 2012, "Recognition rested on designed acoustic and facial features, which were combined at the feature level or at the decision level."],
  ["Deep multimodal fusion", "about 2013 to 2019", 2013, 2019, "Neural networks increasingly replaced designed features, and fusion models learned how words, voice, and face relate."],
  ["Pre-training and generative models", "about 2019 to 2022", 2019, 2022, "Encoders trained on large unlabeled collections supplied the features, and generative models produced emotional speech, faces, and music."],
  ["LLMs and unified models", "since 2023", 2023, 2027, "Language models answer in open descriptions, explain their evidence, and connect the perception of affect with its expression."]];
const SER = [["understanding", "5", "--cund"], ["generation", "6", "--cgen"], ["unified", "7", "--cuni"], ["interaction", "8", "--cint"]], hiddenS = new Set(); let stage = 3;
const Y0 = 1995, Y1 = 2027, perYear = (ch, y) => P.filter(p => chOf(p.section) === ch && p.year === y).length, YEARS = Array.from({length: Y1 - Y0 + 1}, (_, i) => Y0 + i), CNT = Object.fromEntries(SER.map(s => [s[0], YEARS.map(y => perYear(s[1], y))]));
const pname = id => PIL.find(p => p.id === id).name;
const pen = document.createElement("canvas").getContext("2d"), textWidth = t => { pen.font = '13px "Times New Roman", Times, serif'; return pen.measureText(t).width; };
function drawYears() {
  const W = 1100, L = 34, H = 250, top = 14, k = (W - L) / YEARS.length, vis = SER.filter(s => !hiddenS.has(s[0])), tot = YEARS.map((_, i) => vis.reduce((a, s) => a + CNT[s[0]][i], 0)), max = Math.max(20, ...tot), nice = Math.ceil(max / 20) * 20, y = v => top + H - v / nice * H, st = STAGES[stage];
  let o = `<rect x="${L + (st[2] - Y0) * k}" y="${top - 8}" width="${(Math.min(Y1, st[3]) - st[2] + 1) * k}" height="${H + 8}" fill="#E8EEF3"/>`;
  for (let v = 0; v <= nice; v += nice > 80 ? 40 : 20) o += `<line x1="${L}" x2="${W}" y1="${y(v)}" y2="${y(v)}" stroke="${v ? "#D9E0E6" : "#9AA3AD"}"/><text x="${L - 7}" y="${y(v) + 4}" text-anchor="end">${v}</text>`;
  YEARS.forEach((yr, i) => { let b = 0; vis.forEach((s, j) => { const c = CNT[s[0]][i]; if (!c) return; const h = c / nice * H, last = vis.slice(j + 1).every(z => !CNT[z[0]][i]), x = L + i * k + 4, w = k - 8, yy = y(b + c), hh = Math.max(1, h - (b ? 2 : 0)); o += last && hh > 5 ? `<path d="M${x} ${yy + hh}V${yy + 4}q0-4 4-4H${x + w - 4}q4 0 4 4V${yy + hh}z" fill="var(${s[2]})"/>` : `<rect x="${x}" y="${yy}" width="${w}" height="${hh}" fill="var(${s[2]})"/>`; b += c; }); if (i % 5 === 0 || yr === 2026 && false) o += `<text x="${L + (i + .5) * k}" y="${top + H + 17}" text-anchor="middle">${yr}</text>`; });
  const base = top + H + 58, lane = 66, rows = [-9, 18, -23, 32]; SER.filter(s => !hiddenS.has(s[0])).forEach((s, j) => {
    const ly = base + j * lane, used = rows.map(() => []), ms = D.milestones.filter(m => m.group === s[0]).sort((a, b) => a.year - b.year);
    o += `<line x1="${L}" x2="${W}" y1="${ly}" y2="${ly}" stroke="var(${s[2]})" opacity=".35"/>`;
    ms.forEach(m => {
      const same = ms.filter(z => z.year === m.year), x = L + (m.year - Y0 + (same.length > 1 ? .28 + .44 * same.indexOf(m) : .5)) * k, tw = textWidth(m.name), right = x + tw > W, x1 = right ? x + 4 - tw : x - 4, x2 = x1 + tw;
      const q = Math.max(0, rows.findIndex((_, i) => used[i].every(u => x2 + 7 < u[0] || x1 - 7 > u[1]))); used[q].push([x1, x2]);
      o += `<g class="m" data-id="${m.id}" tabindex="0" role="link"><circle cx="${x.toFixed(1)}" cy="${ly}" r="4.5" fill="var(${s[2]})" stroke="#fff" stroke-width="1.5"/><text class="ms" x="${(right ? x + 4 : x - 4).toFixed(1)}" y="${ly + rows[q]}" ${right ? 'text-anchor="end"' : ""}>${esc(m.name)}</text></g>`;
    });
  });
  YEARS.forEach((yr, i) => o += `<rect class="hit" x="${L + i * k}" y="${top}" width="${k}" height="${H + 22}" data-i="${i}"/>`);
  const svg = $("#years"); svg.setAttribute("viewBox", `0 0 ${W} ${base + (vis.length - 1) * lane + 38}`); svg.innerHTML = o;
  $$(".hit", svg).forEach(h => { const i = +h.dataset.i; hover(h, () => `<h4 class="serif">${YEARS[i]}</h4>${vis.map(s => `<p style="margin:1px 0"><i style="display:inline-block;width:10px;height:10px;border-radius:2px;background:var(${s[2]});margin-right:7px"></i>${pname(s[0])} <b>${CNT[s[0]][i]}</b></p>`).join("")}<p class="ex">${works(tot[i])}. Click to list them.</p>`); h.onclick = () => { hidePop(); openLibrary({from: YEARS[i], to: YEARS[i], sec: vis.length === 1 ? vis[0][1] : "", ch4: vis.length !== 1}); }; });
  $$(".m", svg).forEach(m => { const p = BY.get(m.dataset.id); hover(m, () => card(p), colour(p.section)); m.onclick = () => open(p.paper, "_blank", "noopener"); m.onkeydown = e => { if (e.key === "Enter") m.onclick(); }; });
  const [t, w, a, b, d] = st, ms = D.milestones.filter(m => m.year >= a && m.year <= b).sort((x, z) => x.year - z.year);
  $("#stageInfo").innerHTML = `<h3>${t}, ${w}</h3><p>${d}</p><div class="links">${ms.map(m => { const p = BY.get(m.id); return `<a class="lk" style="--c:${colour(p.section)}" data-p="${p.id}" href="${esc(p.paper)}" target="_blank" rel="noopener"><b>${esc(m.name)}</b><span>${m.year}</span></a>`; }).join("")}<button class="lk" id="stageAll">All works of ${a} to ${Math.min(b, 2027)}</button></div>`;
  $$("#stageInfo [data-p]").forEach(x => hover(x, () => card(BY.get(x.dataset.p)), colour(BY.get(x.dataset.p).section))); $("#stageAll").onclick = () => openLibrary({from: a, to: b});
  $$("#stages button").forEach((x, i) => x.classList.toggle("on", i === stage)); $$("#yearLegend button").forEach(x => x.setAttribute("aria-pressed", !hiddenS.has(x.dataset.id)));
}
$("#stages").innerHTML = STAGES.map(s => `<button>${s[0]}</button>`).join(""); $$("#stages button").forEach((b, i) => b.onclick = () => { stage = i; drawYears(); });
$("#yearLegend").innerHTML = SER.map(s => `<button data-id="${s[0]}" aria-pressed="true" style="--c:var(${s[2]})" title="Show or hide"><i></i>${pname(s[0])}</button>`).join("");
$$("#yearLegend button").forEach(b => b.onclick = () => { const id = b.dataset.id; hiddenS.has(id) ? hiddenS.delete(id) : hiddenS.size < 3 && hiddenS.add(id); drawYears(); });
$("#yearTable").innerHTML = `<table><thead><tr><th>Year</th>${SER.map(s => `<th>${pname(s[0])}</th>`).join("")}<th>Total</th></tr></thead><tbody>${YEARS.map((y, i) => [y, ...SER.map(s => CNT[s[0]][i])]).filter(r => r.slice(1).some(Boolean)).reverse().map(r => `<tr>${r.map(c => `<td>${c}</td>`).join("")}<td>${r.slice(1).reduce((a, b) => a + b)}</td></tr>`).join("")}</tbody></table>`;
drawYears();

/* ---------- library ---------- */
const F0 = {q: "", ch: "", sec: "", venue: "", from: "", to: "", mod: "", code: "", proj: "", mine: "", sort: "new", pillars: ""}; let F = {...F0}, shown = 40;
P.forEach(p => { const s = SEC.get(p.section); p.hay = norm([p.title, p.name || "", p.alias || "", p.authors.join(" "), p.venue, p.label, s.title, s.short || "", p.id].join(" ")); p.vn = p.label.replace(/ (19|20)\d\d$/, ""); });
const mine = new Set((() => { try { return JSON.parse(localStorage.getItem("affective-list") || "[]"); } catch { return []; } })()); const saveMine = () => { try { localStorage.setItem("affective-list", JSON.stringify([...mine])); } catch {} text($("#mineN"), mine.size); };
function select(f) {
  const q = norm(f.q || "").trim(), any = q === "body gesture", w = q.split(/\s+/).filter(Boolean), ms = (f.mod || "").split("").filter(Boolean);
  return P.filter(p => (!f.sec || inSec(p, f.sec)) && (!f.ch || chOf(p.section) === f.ch) && (!f.pillars || "5678".includes(chOf(p.section))) && (!f.venue || p.vn === f.venue) && (!f.from || p.year >= f.from) && (!f.to || p.year <= f.to) && ms.every(m => (p.modalities || []).includes(m)) && (!f.code || p.code) && (!f.proj || p.project || p.demo) && (!f.mine || mine.has(p.id)) && (any ? /\b(body|bodily|gesture|gait|micro-gesture)/.test(norm(p.title)) : w.every(x => p.hay.includes(x))));
}
const sortKey = no => no.split(".").map(x => x.padStart(2, "0")).join(".");
const SORT = {new: (a, b) => b.year - a.year || a.title.localeCompare(b.title), old: (a, b) => a.year - b.year || a.title.localeCompare(b.title), sec: (a, b) => sortKey(a.section).localeCompare(sortKey(b.section)) || b.year - a.year, title: (a, b) => a.title.localeCompare(b.title)};
const markup = s => { const w = norm(F.q).split(/\s+/).filter(x => x.length > 1).map(x => x.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")); return w.length ? esc(s).replace(new RegExp(`(${w.join("|")})(?![^&]*;)`, "gi"), "<mark>$1</mark>") : esc(s); };
let results = [];
function item(p) {
  const s = SEC.get(p.section), res = [["paper", "Paper"], ["code", "Code"], ["project", "Project"], ["data", "Data"], ["model", "Model"], ["demo", "Demo"]].filter(r => p[r[0]]), au = p.authors, long = au.length > 6;
  return `<li data-id="${p.id}" style="--c:${colour(p.section)}"><div class="ven">${esc(p.label)}</div><div><a class="ti" href="${esc(p.paper)}" target="_blank" rel="noopener">${markup(p.title)}</a>${p.name ? `<span class="nm">${markup(p.name)}</span>` : ""}<div class="au">${markup(au.slice(0, long ? 5 : 6).join(", "))}${long ? ` <button data-a="more">and ${au.length - 5} more</button>` : ""}</div>
  <div class="acts"><button class="sec" data-a="sec" title="Show this section only">§${p.section} ${esc(s.short || s.title)}</button>${res.map(r => `<a class="${r[0] === "paper" ? "" : "res"}" href="${esc(p[r[0]])}" target="_blank" rel="noopener">${r[1]}</a>`).join("")}<button data-a="bib">Copy BibTeX</button>${p.modalities ? `<span class="md">${p.modalities.map(m => `<span title="${MODS[m]}">${MODS[m]}</span>`).join("")}</span>` : ""}</div></div><button class="star ${mine.has(p.id) ? "on" : ""}" data-a="star" aria-pressed="${mine.has(p.id)}" aria-label="Keep in my list" title="Keep in my list">★</button></li>`;
}
function hash() { const u = new URLSearchParams(); Object.keys(F0).forEach(k => { if (F[k] && F[k] !== F0[k]) u.set(k, F[k]); }); const s = u.toString(); return "#library" + (s ? "?" + s : ""); }
function render(push = true) {
  results = select(F).sort(SORT[F.sort] || SORT.new); const n = results.length;
  $("#list").innerHTML = results.slice(0, shown).map(item).join("") || `<li><div></div><p class="muted">No work matches these filters.</p></li>`; $("#more").hidden = shown >= n;
  text($("#count"), n === P.length ? `${n} works` : `${n} of ${P.length} works`); if (n > shown) $("#more").textContent = `Show ${Math.min(40, n - shown)} more`;
  if ($("#q").value !== F.q) $("#q").value = F.q; const ch = F.sec ? chOf(F.sec) : F.ch; $$("#chapterPills button").forEach(b => b.classList.toggle("on", b.dataset.no === (ch || "") && !F.pillars || b.dataset.no === "" && !!F.pillars));
  $("#fSec").innerHTML = `<option value="">All sections</option>` + D.chapters.filter(c => !ch || c.no === ch).map(c => `<optgroup label="${c.no} ${esc(c.title)}"><option value="${c.no}">All of chapter ${c.no}</option>${c.sections.filter(s => count(s.no)).map(s => `<option value="${s.no}">${s.no} ${esc(s.title)}</option>` + s.tasks.map(t => `<option value="${t.no}">\u2003${t.no} ${esc(t.short || t.title)}</option>`).join("")).join("")}</optgroup>`).join(""); $("#fSec").value = F.sec || F.ch || "";
  $("#fVenue").value = F.venue; $("#fFrom").value = F.from; $("#fTo").value = F.to; $("#fSort").value = F.sort; $$("#fMod button").forEach(b => { b.classList.toggle("on", F.mod.includes(b.dataset.m)); b.setAttribute("aria-pressed", F.mod.includes(b.dataset.m)); });
  [["#fCode", "code"], ["#fProj", "proj"], ["#fMine", "mine"]].forEach(([s, k]) => $(s).setAttribute("aria-pressed", !!F[k])); text($("#expBib"), `Download BibTeX (${n})`);
  if (push && (location.hash.startsWith("#library") || hash() !== "#library")) history.replaceState(null, "", hash());
}
const setF = o => { F = {...F, ...o}; shown = 40; render(); };
function openLibrary(o) { const x = {...o}; if (x.ch4) { x.pillars = "1"; } delete x.ch4; if (x.sec && !x.sec.includes(".")) { x.ch = x.sec; x.sec = ""; } F = {...F0, ...Object.fromEntries(Object.entries(x).map(([k, v]) => [k, v == null ? "" : String(v)]))}; shown = 40; render(); ease($("#library")); }
$("#chapterPills").innerHTML = `<button data-no="">All <small>${P.length}</small></button>` + D.chapters.map(c => `<button data-no="${c.no}" style="--c:${colour(c.no)}">${esc(({1: "Surveys", 2: "Background", 4: "Foundations", 5: "Understanding", 6: "Generation", 7: "Unified", 8: "Interaction", 9: "Applications", 10: "Challenges"})[c.no])} <small>${count(c.no)}</small></button>`).join("");
$$("#chapterPills button").forEach(b => b.onclick = () => setF({ch: b.dataset.no, sec: "", pillars: ""}));
const vc = {}; P.forEach(p => vc[p.vn] = (vc[p.vn] || 0) + 1); $("#fVenue").innerHTML = `<option value="">All venues</option>` + Object.entries(vc).filter(v => v[1] > 1).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).map(v => `<option value="${esc(v[0])}">${esc(v[0])} (${v[1]})</option>`).join("");
const ys = [...new Set(P.map(p => p.year))].sort((a, b) => b - a), yo = ys.map(y => `<option>${y}</option>`).join(""); $("#fFrom").innerHTML = `<option value="">any year</option>` + yo; $("#fTo").innerHTML = `<option value="">any year</option>` + yo;
const modBtns = (el, cb) => { el.innerHTML = Object.entries(MODS).map(([k, v]) => `<button data-m="${k}" aria-pressed="false">${v}</button>`).join(""); $$("button", el).forEach(b => b.onclick = () => cb(b.dataset.m)); }; const flip = (s, m) => s.includes(m) ? s.replace(m, "") : s + m;
modBtns($("#fMod"), m => setF({mod: flip(F.mod, m)}));
let qt; $("#q").oninput = e => { clearTimeout(qt); qt = setTimeout(() => setF({q: e.target.value}), 120); };
$("#fSec").onchange = e => { const v = e.target.value; setF(v.includes(".") ? {sec: v, ch: "", pillars: ""} : {sec: "", ch: v, pillars: ""}); }; $("#fVenue").onchange = e => setF({venue: e.target.value}); $("#fFrom").onchange = e => setF({from: e.target.value}); $("#fTo").onchange = e => setF({to: e.target.value}); $("#fSort").onchange = e => setF({sort: e.target.value});
$("#fCode").onclick = () => setF({code: F.code ? "" : "1"}); $("#fProj").onclick = () => setF({proj: F.proj ? "" : "1"}); $("#fMine").onclick = () => setF({mine: F.mine ? "" : "1"}); $("#reset").onclick = () => { F = {...F0}; shown = 40; render(); };
$("#more").onclick = () => { shown += 40; render(false); };
$("#share").onclick = () => copy(location.href.split("#")[0] + hash(), "Link to this selection copied");
$("#expBib").onclick = () => { const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([results.map(p => p.bib).join("\n\n") + "\n"], {type: "application/x-bibtex"})); a.download = "affective-computing.bib"; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000); toast(`BibTeX of ${works(results.length)}`); };
$("#lucky").onclick = () => { const p = P[Math.floor(Math.random() * P.length)]; F = {...F0, q: p.title}; shown = 40; render(false); };
$("#list").onclick = e => {
  const b = e.target.closest("[data-a]"); if (!b) return; const p = BY.get(b.closest("li").dataset.id), a = b.dataset.a;
  if (a === "bib") copy(p.bib, "BibTeX copied"); if (a === "sec") setF({...F0, sec: p.section, sort: F.sort}); if (a === "more") b.parentElement.textContent = p.authors.join(", ");
  if (a === "star") { mine.has(p.id) ? mine.delete(p.id) : mine.add(p.id); saveMine(); b.classList.toggle("on", mine.has(p.id)); b.setAttribute("aria-pressed", mine.has(p.id)); if (F.mine) render(false); }
};
document.addEventListener("click", e => { const b = e.target.closest("[data-sec]"); if (b && !b.closest("#list")) { hidePop(); openLibrary({sec: b.dataset.sec}); } const f = e.target.closest("[data-fig]"); if (f) openFig(f.dataset.fig); });
document.addEventListener("keydown", e => { if (e.key === "/" && !/INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName)) { e.preventDefault(); ease($("#library")); $("#q").focus({preventScroll: true}); } });

/* ---------- datasets ---------- */
const DS = {q: "", group: "", mod: "", key: "", dir: 1}, COLS = [["name", "Dataset"], ["year", "Year"], ["modalities", "Modality"], ["task", "Task"], ["size", "Size"], ["annotation", "Affect annotation"], ["section", "Section"]];
function drawData() {
  const w = norm(DS.q).split(/\s+/).filter(Boolean); let r = D.datasets.filter(d => (!DS.group || d.group === DS.group) && DS.mod.split("").every(m => d.modalities.includes(m)) && w.every(x => norm([d.name, d.task, d.annotation, d.size, d.group, d.year].join(" ")).includes(x)));
  if (DS.key) { const num = s => { const m = /([\d,.]+)\s*([kM])?/.exec(s); return m ? parseFloat(m[1].replace(/,/g, "")) * ({k: 1e3, M: 1e6}[m[2]] || 1) : -1; }, v = d => DS.key === "year" ? d.year : DS.key === "size" ? num(d.size) : DS.key === "section" ? sortKey(d.section) : String(d[DS.key]).toLowerCase(); r = [...r].sort((a, b) => (v(a) > v(b) ? 1 : v(a) < v(b) ? -1 : 0) * DS.dir); }
  $("#dTable").innerHTML = `<thead><tr>${COLS.map(c => `<th aria-sort="${DS.key === c[0] ? DS.dir > 0 ? "ascending" : "descending" : "none"}"><button data-k="${c[0]}">${c[1]}${DS.key === c[0] ? DS.dir > 0 ? " ↑" : " ↓" : ""}</button></th>`).join("")}</tr></thead><tbody>${r.map(d => { const p = BY.get(d.id); return `<tr><td><b><a href="${esc(p.paper)}" target="_blank" rel="noopener">${esc(d.name)}</a></b>${["data", "code", "project"].filter(k => p[k]).slice(0, 1).map(k => ` <a class="muted" href="${esc(p[k])}" target="_blank" rel="noopener">${k}</a>`).join("")}</td><td>${d.year}</td><td>${d.modalities.map(m => `<span title="${MODS[m]}">${m}</span>`).join(" ")}</td><td>${esc(d.task)}</td><td>${esc(d.size)}${d.secondary ? "†" : ""}</td><td>${esc(d.annotation)}</td><td><button class="lk" data-sec="${d.section}" style="--c:${colour(d.section)}"><b>§${d.section}</b></button></td></tr>`; }).join("")}</tbody>`;
  text($("#dCount"), `${r.length} of ${D.datasets.length}`); $("#dq").value !== DS.q && ($("#dq").value = DS.q); $("#dGroup").value = DS.group; $$("#dMod button").forEach(b => b.classList.toggle("on", DS.mod.includes(b.dataset.m)));
  $$("#dTable th button").forEach(b => b.onclick = () => { const k = b.dataset.k; if (DS.key === k) DS.dir = -DS.dir; else { DS.key = k; DS.dir = k === "year" || k === "size" ? -1 : 1; } drawData(); });
}
const openData = q => { DS.q = q; DS.group = ""; DS.mod = ""; drawData(); ease($("#datasets")); };
$("#dGroup").innerHTML = `<option value="">All groups</option>` + [...new Set(D.datasets.map(d => d.group))].map(g => `<option>${esc(g)}</option>`).join(""); $("#dGroup").onchange = e => { DS.group = e.target.value; drawData(); }; $("#dq").oninput = e => { DS.q = e.target.value; drawData(); }; modBtns($("#dMod"), m => { DS.mod = flip(DS.mod, m); drawData(); }); drawData();

/* ---------- open problems ---------- */
let pr = 0; function drawProb() {
  const c = D.challenges[pr]; $("#prob").innerHTML = `<div class="col">${D.challenges.map((x, i) => `<button class="row ${i === pr ? "on" : ""}" data-i="${i}" style="--c:var(--ink)"><span class="t"><span class="no">${x.no}</span><b>${esc(x.title)}</b></span></button>`).join("")}</div><div class="col detail"><h3>${c.no} ${esc(c.title)}</h3><blockquote>${esc(c.question)}</blockquote><div class="box"><h5>Evidence so far</h5><p>${esc(c.evidence)}</p></div><div class="box"><h5>Proposed test</h5><p>${esc(c.test)}</p></div><h5>Works to start from</h5><div class="links">${c.see.map(s => secLink(s)).join("")}</div></div>`;
  $$("#prob .row").forEach(b => b.onclick = () => { pr = +b.dataset.i; drawProb(); });
} drawProb();

/* ---------- figures ---------- */
const FIG = [["timeline", "Development of the four pillars from 1995 to 2026"], ["taxonomy", "Taxonomy of the tasks with representative works"], ["tasks", "Twenty tasks in pictures"], ["foundations", "Operators of fusion and alignment"], ["understanding", "One moment at three depths of understanding"], ["generation", "Output channels, their content, and their judges"], ["unified", "Four architectures of unified systems"], ["interaction", "Interaction on a time scale from fractions of a second to months"], ["datasets", "Size of the datasets for recognition"], ["applications", "Six applications and their evidence"], ["challenges", "Evidence and proposed tests of six directions"]];
$("#gallery").innerHTML = FIG.map(f => `<button class="thumb" data-fig="${f[0]}"><img loading="lazy" src="assets/fig/${f[0]}.webp" alt=""><span>${f[1]}</span></button>`).join("");
const box = $("#box"); let fi = 0; const showFig = () => { box.classList.remove("zoom"); $("img", box).src = `assets/fig/${FIG[fi][0]}.webp`; $("img", box).alt = FIG[fi][1]; text($("p", box), FIG[fi][1]); };
const openFig = id => { fi = FIG.findIndex(f => f[0] === id); showFig(); box.showModal(); }, step = d => { fi = (fi + d + FIG.length) % FIG.length; showFig(); };
$(".x", box).onclick = () => box.close(); $(".prev", box).onclick = () => step(-1); $(".next", box).onclick = () => step(1); $("img", box).onclick = () => box.classList.toggle("zoom"); box.onclick = e => { if (e.target === box) box.close(); }; box.onkeydown = e => { if (e.key === "ArrowLeft") step(-1); if (e.key === "ArrowRight") step(1); };

/* ---------- navigation and address ---------- */
const nav = $$(".nav nav a"), io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) nav.forEach(a => { const on = a.hash === "#" + e.target.id; a.classList.toggle("on", on); if (on) { const p = a.parentElement; p.scrollLeft = a.offsetLeft - p.offsetLeft - (p.clientWidth - a.offsetWidth) / 2; } }); }), {rootMargin: "-30% 0px -65% 0px"}); $$("main>section").forEach(s => io.observe(s));
function fromHash() { const [id, qs] = location.hash.split("?"); if (id !== "#library") return false; const u = new URLSearchParams(qs || ""); F = {...F0}; Object.keys(F0).forEach(k => { if (u.has(k)) F[k] = u.get(k); }); if (F.sec && !SEC.has(F.sec)) F.sec = ""; if (F.ch && !CH.has(F.ch)) F.ch = ""; if (!SORT[F.sort]) F.sort = "new"; shown = 40; render(false); return !!qs; }
saveMine(); if (!fromHash()) render(false); else requestAnimationFrame(() => $("#library").scrollIntoView());
addEventListener("hashchange", () => { if (location.hash.startsWith("#library") && location.hash !== hash()) { fromHash(); ease($("#library")); } }); addEventListener("scroll", hidePop, {passive: true});
})();
