import { $, $$, el, esc, seg, btn, icon, svg, calm, sleep, clamp } from "./kit.js";
import { play, stopAll, voice, waveSVG, head, buffer } from "../sound.js";
import { psola } from "./voice.js";
/* every stage: [name, what it hands on, words, tone, timing]  with 1 = kept, .5 = in part, 0 = lost */
const HEAR = ["The user", "sound", 1, 1, 1], SAY = { glad: "Glad that you are fine! Have a great evening!", tired: "You sound tired. Do you want to talk about it?" };
const A = {
  cascade: { name: "Cascade", id: "7.2.1", opt: { label: "What the recognizer hands on", o: [
    ["text", "Transcript only", [["Speech recognizer", "“I’m fine. Long day.”", 1, 0, 0], ["Dialogue model", "“Glad that you are fine! …”", 1, 0, 0], ["Speech synthesizer", "cheerful voice", 1, 0, 0]], "glad", "The reply takes the words at face value. You can see why: the first interface carries a transcript and nothing else.", "On ParaS2S, a pipeline that passes only the transcript scores 3.18 of 5.", "7.2.1-14"],
    ["label", "Plus a label", [["Speech and emotion recognizers", "“I’m fine. Long day.” + tired", 1, .5, 0], ["Dialogue model", "“You sound tired. …” + gentle", 1, .5, 0], ["Speech synthesizer", "gentle voice", 1, .5, 0]], "tired", "One word crossed the interface, and the dialogue model could use it without being trained again. The sigh and the slow pace were folded into that word.", "In a comparison by Xie et al., the rated empathy of a text model rises from 2.87 to 3.64 of 5 with the output of an emotion recognizer.", "7.2.1-16"],
    ["desc", "Plus a description", [["Speech recognizer and captioner", "“I’m fine. Long day.” spoken slowly, flat, with a sigh", 1, 1, .5], ["Dialogue model", "“You sound tired. …” slowly, warmly", 1, 1, .5], ["Speech synthesizer", "slow, warm voice", 1, 1, .5]], "tired", "A sentence can carry what a closed set of labels cannot name. The interface can still be read and checked.", "Given the true words and speaking style, the same kind of pipeline reaches 4.73 of 5 on ParaS2S.", "7.2.1-14"]] } },
  decoder: { name: "LLM with decoders", id: "7.2.2", opt: { label: "What the LLM hands to its decoder", o: [
    ["plain", "Text", [["Audio encoder", "features of words and voice", 1, 1, .5], ["Large language model", "“You sound tired. …”", 1, 1, 0], ["Speech decoder", "voice without instruction", 1, 0, 0]], "flat", "The model understood the voice, and the words are right. The decoder was never told how to say them.", "Without tokens for pitch and style, Spirit LM continues spoken prompts in the right sentiment at the chance level of 33%.", "7.2.2-6"],
    ["style", "Text and style tokens", [["Audio encoder", "features of words and voice", 1, 1, .5], ["Large language model", "“You sound tired. …” + pitch and style tokens", 1, 1, .5], ["Speech decoder", "slow, warm voice", 1, 1, .5]], "tired", "The state inside the model reaches the decoder, and the words and the voice of the reply agree.", "With these tokens, the share of continuations in the right sentiment rises to 54%.", "7.2.2-6"]] } },
  e2e: { name: "End to end", id: "7.2.3", opt: { label: "What the speech tokens retain", o: [
    ["content", "Content only", [["Speech tokenizer", "417 · 92 · 1038 · 6 · 551 …", 1, 0, 0], ["One speech model", "88 · 1204 · 73 · 640 …", 1, 0, 0], ["Token decoder", "cheerful voice", 1, 0, 0]], "glad", "The reply is wrong, and nothing inside can be read. Did the tokenizer remove the tone, or did the model ignore it? From outside, both look the same.", "A backbone that ignores the tone of voice and a tokenizer that has already removed it are two causes of the same unsuitable response.", "7.2.3-5"],
    ["prosody", "Content and prosody", [["Speech tokenizer", "417 · 92 · 1038 · 6 · 551 …", 1, 1, 1], ["One speech model", "71 · 903 · 15 · 226 …", 1, 1, 1], ["Token decoder", "slow, warm voice", 1, 1, 1]], "tired", "Nothing was forced through a label, so even the timing survives. The reason for the reply remains implicit.", "A classifier on the speech tokens of USDM recognizes six acted emotions with 60.8% accuracy, where chance is 16.6%.", "7.2.3-14"]] } },
  agents: { name: "Agents", id: "7.2.4", opt: { label: "What the listening agent reports", o: [
    ["text", "The words", [["Listener", "“She says that she is fine.”", 1, 0, 0], ["Strategist", "“No problem. Close warmly.”", 1, 0, 0], ["Writer and voice tool", "cheerful voice", 1, 0, 0]], "glad", "Three agents reason carefully about a report that lacks the one important fact.", "The affect state is text in every message, and a message can return to an earlier role for revision.", "7.2.4-3"],
    ["both", "Words and voice", [["Listener", "“Says fine. Slow, sighs. Probably tired.”", 1, 1, .5], ["Strategist", "“Do not advise. Name it and ask.”", 1, 1, .5], ["Writer and voice tool", "slow, warm voice", 1, 1, .5]], "tired", "The strategist sent a first draft with advice back to the writer. Every decision can be read afterwards.", "MultiAgentESC divides emotional support into analysis, strategy, and response, with several agents at each stage and no training.", "7.2.4-5"]] } }
};
export const tasks = [
  { t: "Send the sentence through a cascade that passes only the transcript. Then repair the reply without changing the dialogue model.", a: "It is enough to let the affect cross the first interface, as a label or as a description." },
  { t: "Find the design in which nobody can tell where the error came from.", a: "In an end-to-end model the affect state is no variable that one could read. Probing classifiers on its tokens are one way to look inside." },
  { t: "Produce a reply with the right words in the wrong voice.", a: "The language model can be right and its decoder uninformed. That is why evaluation scores the consistency of the outputs as a level of its own." }
];
export const facts = [
  { id: "7.2-2", t: "The architecture determines in which form the affect state travels from the first step to the second." },
  { id: "7.2.1-13", t: "Cascades remain competitive baselines, and they gain when the affect of the user crosses the interface." },
  { id: "7.2.3-13", t: "A model can respond only to what its input representation retains." },
  { id: "7.4-4", t: "Words and voice can each be rated well and still contradict each other." }
];
export const note = "The four systems are drawings of the designs in Section 7.2 and do not run in your browser. The user’s sentence and the replies are synthetic speech, and the flat reply is the warm one with its melody removed. The scores come from the works that the survey cites.";
export default async function (body, api) {
  const V = await voice(); let k = "cascade", o = "text", run = 0, bad = false; const top = el("div", { className: "row" }), box = el("div"); top.style.marginBottom = "16px"; body.append(top, box);
  top.append(seg({ options: Object.entries(A).map(([i, a]) => [i, a.name]), value: k, on: v => { k = v; o = A[k].opt.o[0][0]; run++; stopAll(); draw(); } }).el);
  const mark = x => `<span class="dot ${x === 1 ? "full" : x ? "half" : ""}" role="img" aria-label="${x === 1 ? "kept" : x ? "in part" : "lost"}"></span>`;
  function draw() {
    const a = A[k], c = a.opt.o.find(x => x[0] === o), st = [HEAR, ...c[2]], n = st.length, reply = c[3];
    box.innerHTML = `<div class="flow" style="--n:${n}">${st.map((s, i) => `<div class="nd" data-i="${i}"><b>${esc(s[0])}</b></div>${i < n ? `<div class="ms" data-i="${i}"><span>hands on</span><p>${i ? esc(s[1]) : waveSVG(V["u-fine"], { w: 240, h: 60, bars: 34, pitch: false, color: "var(--ink-2)", label: "Sound of the sentence" })}</p></div>` : ""}`).join("")}
    <table class="keep"><tbody>${["the words", "the tone of voice", "pace and pauses"].map((t, r) => `<tr><th>${t}</th>${st.map((s, i) => `<td data-i="${i}">${mark(s[2 + r])}</td>`).join("")}</tr>`).join("")}</tbody></table></div><div class="reply" hidden></div>`;
    const ctl = el("div", { className: "row" }, btn(icon("play") + "Send “I’m fine. Long day.”", go, "main")), sg = seg({ label: a.opt.label, options: a.opt.o.map(x => [x[0], x[1]]), value: o, on: v => { o = v; run++; stopAll(); draw(); } }); ctl.style.cssText = "align-items:flex-end;justify-content:space-between;margin-bottom:20px"; ctl.prepend(sg.el); box.prepend(ctl);
  }
  async function go() {
    const me = ++run, c = A[k].opt.o.find(x => x[0] === o), F = $(".flow", box), re = $(".reply", box); F.classList.add("run"); $$(".at", F).forEach(x => x.classList.remove("at")); re.hidden = true; const lit = i => $$(`[data-i="${i}"]`, F).forEach(x => x.classList.add("at"));
    lit(0); const w = $(".ms svg", F); await play("u-fine", { tick: t => head(w, t, V["u-fine"].d, 240), end: () => head(w, 9, 1) }); for (let i = 1; i <= 3; i++) { if (me !== run) return; lit(i); await sleep(calm ? 0 : 750); } if (me !== run) return;
    const flat = c[3] === "flat", id = c[3] === "glad" ? "r-glad" : "r-tired", v = V[id]; re.hidden = false; re.innerHTML = `<div><p class="say">“${SAY[flat ? "tired" : c[3]]}”</p>${waveSVG(v, { w: 420, h: 60, bars: 60, pitch: false, color: "var(--p)", label: "Sound of the reply" })}<button type="button" class="btn small">${icon("play")}Hear the reply</button></div><div><p>${esc(c[4])}</p><p class="sm" style="margin-top:10px">${esc(c[5])} <a class="rf" href="../read/7.html#${c[6]}">${c[6].split("-")[0]}</a></p></div>`;
    const sg = $("svg", re), hear = async () => { let b = id; if (flat) { const buf = await buffer(id), f = v.f.filter(x => x).sort((a, b) => a - b), m = f[f.length >> 1]; b = psola(buf, v.f, v.f.map(x => x ? m : 0), 1.12); } await play(b, { tick: (t, d) => head(sg, t, d, 420), end: () => head(sg, 9, 1) }); }; $(".btn", re).onclick = hear;
    if (k === "cascade") { if (o === "text") bad = true; else if (bad) api.solve(1); } if (k === "e2e" && o === "content") api.solve(2); if (flat) api.solve(3); hear();
  }
  draw();
}
