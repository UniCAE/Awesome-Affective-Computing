import { $, el, seg, btn, icon, slider, img, bars, clamp, sleep, calm } from "./kit.js";
const AU = [[1, "Inner brow raiser"], [2, "Outer brow raiser"], [4, "Brow lowerer"], [5, "Upper lid raiser"], [6, "Cheek raiser"], [9, "Nose wrinkler"], [12, "Lip corner puller"], [15, "Lip corner depressor"], [20, "Lip stretcher"], [23, "Lip tightener"], [26, "Jaw drop"]];
const PRO = { joy: { 6: .8, 12: .9 }, surprise: { 1: .9, 2: .9, 5: .8, 26: .8 }, fear: { 1: .9, 2: .6, 4: .7, 5: .9, 20: .9, 26: .35 }, sadness: { 1: .9, 4: .6, 15: .9 }, anger: { 4: 1, 5: .6, 23: .9 }, disgust: { 9: 1, 15: .5, 4: .4 } };
/* [x, y, dx, dy, radius] in pixels of the portrait at full strength */
const MOVE = {
  1: [[487, 318, 4, -26, 32], [560, 316, -4, -26, 32]], 2: [[392, 312, 0, -22, 40], [656, 305, 0, -22, 40]], 4: [[484, 318, 13, 17, 34], [563, 316, -13, 17, 34], [430, 306, 6, 9, 34], [618, 298, -6, 9, 34]],
  5: [[440, 343, 0, -11, 17], [612, 339, 0, -11, 17]], 6: [[415, 425, 0, -16, 46], [652, 420, 0, -16, 46], [437, 373, 0, -9, 17], [611, 370, 0, -9, 17]], 9: [[490, 462, -2, -15, 26], [572, 458, 2, -15, 26], [533, 516, 0, -8, 26]],
  12: [[463, 543, -21, -22, 32], [602, 540, 21, -22, 32], [420, 470, -5, -8, 40], [650, 465, 5, -8, 40]], 15: [[463, 543, -3, 21, 25], [602, 540, 3, 21, 25]], 20: [[463, 543, -25, 5, 32], [602, 540, 25, 5, 32]], 23: [[533, 521, 0, 9, 34], [533, 566, 0, -9, 34], [463, 543, 8, 0, 20], [602, 540, -8, 0, 20]], 26: []
};
export const tasks = [
  { t: "Make the recognizer say joy with two movements.", a: "The lip corner puller alone is a polite smile. With the cheek raiser, the eyes take part in it." },
  { t: "Set the face to surprise, then turn it into fear without lowering the brows and lids you have raised.", a: "The two share raised brows and lids. The brow lowerer and the lip stretcher make the difference, which is why the two are easy to confuse." },
  { t: "Let the mouth smile while the brows worry (AU 1, 4, and 12).", a: "A classifier with one output has to choose. The two movements are both there, and only the situation tells which of them counts." }
];
export const facts = [
  { id: "2.2.3-2", t: "The face moves in action units, whose intensity and timing separate an ordinary expression from a brief and involuntary micro-expression." },
  { id: "5.1.1-2", t: "Recognition returns a basic or compound category, valence and arousal, or the presence and intensity of action units." },
  { id: "2.1.3-11", t: "People smile when happy and frown when sad more often than chance predicts, but the link is far from fixed." },
  { id: "5-6", t: "In one moment, a smile and a congratulation point to joy, whereas the brows, the voice, and the situation support disappointment." }
];
export const note = "The person does not exist. The movements are displacements that we placed on a synthetic portrait, and the recognizer is a short formula that compares the eleven values with textbook combinations. Trained systems learn from labeled images instead.";
const FS = `precision highp float;uniform sampler2D T;uniform vec4 C[30];uniform float R[30];uniform float O,W1,W4,W6,W9;uniform vec4 V;varying vec2 u;
float g(float a){return exp(-a*a*.5);}float sm(float a,float b,float x){return smoothstep(a,b,x);}
void main(){vec2 p=V.xy+u*V.zw,q=p;for(int i=0;i<30;i++){vec2 d=p-C[i].xy-C[i].zw;q-=C[i].zw*exp(-dot(d,d)/(2.*R[i]*R[i]));}
float x=(q.x-533.)/66.,b=pow(max(0.,1.-x*x),.62),G=O*64.,up=G*.16*b,lo=G*.84*b,y0=541.;vec3 c;float jaw=g((q.x-533.)/105.);
float t=q.y-y0;vec2 s=q;
if(t<0.){s.y=q.y+G*.16*b*exp(-pow(min(0.,t+up)/26.,2.));s.y=min(s.y,y0);}else{float ys=q.y;for(int i=0;i<6;i++){float k=sm(0.,52.,ys-y0);float f=1.-sm(640.,800.,ys);ys=q.y-G*.84*mix(b,jaw*.8,k)*f;}s.y=max(ys,y0);}
c=texture2D(T,s/1024.).rgb;
if(G>.5){float ins=sm(-up-1.2,-up+1.2,t)*(1.-sm(lo-1.2,lo+1.2,t));float h=max(up+lo,1.),r=(t+up)/h;vec3 m=mix(vec3(.2,.055,.055),vec3(.62,.27,.26),sm(.62,1.05,r)*.85);float tx=abs(q.x-533.),gp=g(tx/.8)+g((tx-15.)/.8)+g((tx-27.)/.8)+g((tx-37.)/.8)+g((tx-46.)/.8),eh=min(11.,h*.42)*(1.-.35*x*x)-1.1*gp-.6*sm(13.,17.,tx)*(1.-sm(25.,29.,tx));float te=(1.-sm(.66,.92,abs(x)))*(1.-sm(eh-1.4,eh+1.2,t+up))*sm(6.,15.,h);m=mix(m,vec3(.80,.755,.69)*(1.-.66*x*x)*(.5+.5*sm(0.,6.,t+up))*(1.-.2*gp),te);c=mix(c,m,ins*sm(1.,5.,h));}
float w=0.;for(int i=0;i<3;i++){float a=float(i),dx=q.x-524.,yy=276.-a*15.-14.*W1+3.6*cos(dx/(31.+a*5.)+a*.5)+dx*dx*.0011;w+=W1*g((q.y-yy)/3.1)*g(dx/60.)*(.62+.38*sin(dx/17.+a*2.1))*.13;}
w+=W4*(g((q.x-511.)/2.8)+g((q.x-537.)/2.8))*g((q.y-306.)/17.)*.24;w+=W9*(g((q.y-352.)/2.4)+g((q.y-364.)/2.4))*g((q.x-524.)/17.)*.18;
for(int i=0;i<3;i++){float a=float(i)-1.;w+=W6*(g((q.y-362.-a*11.-(382.-q.x)*a*.35)/2.2)*g((q.x-374.)/9.)+g((q.y-356.-a*11.-(q.x-668.)*a*.35)/2.2)*g((q.x-677.)/9.))*.2;}
gl_FragColor=vec4(c*(1.-w),1.);}`;
export function faceGL(cv, src) {
  const gl = cv.getContext("webgl", { preserveDrawingBuffer: true }); if (!gl) return null;
  const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(o)); return o; }, P = gl.createProgram();
  gl.attachShader(P, sh(gl.VERTEX_SHADER, "attribute vec2 a;varying vec2 u;void main(){u=vec2(a.x,1.-a.y);gl_Position=vec4(a*2.-1.,0.,1.);}")); gl.attachShader(P, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(P); gl.useProgram(P);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), gl.STATIC_DRAW); const a = gl.getAttribLocation(P, "a"); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, src); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  const U = n => gl.getUniformLocation(P, n), C = new Float32Array(120), R = new Float32Array(30);
  return v => { let i = 0; C.fill(0); R.fill(1); for (const [n] of AU) for (const [x, y, dx, dy, r] of MOVE[n]) { C.set([x, y, dx * v[n], dy * v[n]], i * 4); R[i++] = r; } gl.viewport(0, 0, cv.width, cv.height); gl.uniform4fv(U("C"), C); gl.uniform1fv(U("R"), R); gl.uniform1f(U("O"), v[26]); gl.uniform1f(U("W1"), Math.max(v[1], v[2] * .8)); gl.uniform1f(U("W4"), v[4]); gl.uniform1f(U("W6"), v[6]); gl.uniform1f(U("W9"), v[9]); gl.uniform4f(U("V"), 178, 78, 700, 700); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); };
}
export function read(v) {
  const s = { neutral: 2.6 - 5 * Math.max(...Object.values(v)) };
  for (const [e, p] of Object.entries(PRO)) { const k = Object.keys(p), inn = k.reduce((a, n) => a + Math.min(1, v[n] / p[n]), 0) / k.length, out = AU.reduce((a, [n]) => a + (p[n] ? 0 : v[n]), 0); s[e] = 5.2 * inn - 1.5 * out; }
  const t = Object.values(s).reduce((a, x) => a + Math.exp(x), 0); return Object.entries(s).map(([k, x]) => [k, Math.exp(x) / t]);
}
export default async function (body, api) {
  const g = el("div", { className: "g2" }), left = el("div", { className: "ctl" }), right = el("div", { className: "ctl" }), cv = el("canvas", { width: 760, height: 760, "aria-label": "Portrait whose muscles follow the sliders", role: "img" }); g.append(left, right); body.append(g); cv.style.cssText = "width:100%;aspect-ratio:1"; left.append(cv);
  const src = new Image(); src.src = img("user"); await src.decode(); const paint = faceGL(cv, src), v = Object.fromEntries(AU.map(([n]) => [n, 0])); if (!paint) { left.replaceChildren(el("p", { textContent: "This experiment needs WebGL, which the browser has switched off." })); return; }
  const out = el("div"), cmp = el("div", { className: "row" }), SL = {}; let was = "neutral";
  const upd = () => {
    paint(v); const r = read(v), top = [...r].sort((a, b) => b[1] - a[1])[0][0], on = AU.filter(([n]) => v[n] > .15).map(a => a[0]);
    out.innerHTML = `<h4>The recognizer reads</h4>` + bars(r.map(([k, x]) => ({ name: k, v: x, on: k === top, color: k === top ? "var(--p)" : "var(--rule-2)" })));
    if (top === "joy" && on.length <= 2) api.solve(1); if (top === "fear" && was === "surprise") api.solve(2); if (top === "surprise") was = "surprise"; else if (top !== "fear" && top !== was && v[2] < .3) was = top; if (v[12] > .35 && v[1] > .3 && v[4] > .3) api.solve(3);
    cmp.innerHTML = top === "disgust" ? "" : `<img src="${img("face-" + top)}" width="104" height="104" alt="Generated portrait: ${top}" style="border-radius:8px"><p class="sm" style="flex:1">The same person, drawn by an image generator that was asked for <b>${top}</b>. Compare its movements with yours.</p>`;
  };
  let run = 0; async function to(p) { const me = ++run, a = { ...v }, t0 = performance.now(); for (let k = 0; k < 1;) { await new Promise(requestAnimationFrame); if (me !== run) return; k = calm ? 1 : Math.min(1, (performance.now() - t0) / 420); const e = k * k * (3 - 2 * k); AU.forEach(([n]) => { v[n] = a[n] + ((p[n] || 0) - a[n]) * e; SL[n].set(v[n]); }); upd(); } }
  const sl = el("div", { className: "opts c2" }); sl.style.gap = "10px 22px"; AU.forEach(([n, t]) => { SL[n] = slider({ label: t, value: 0, fmt: x => "AU " + n, on: x => { run++; v[n] = x; upd(); } }); sl.append(SL[n].el); });
  left.append(el("div", { className: "row" }, btn(icon("reset") + "Neutral", () => to({}), "small"), ...["surprise", "anger", "disgust", "sadness"].map(k => btn(k[0].toUpperCase() + k.slice(1), () => to(PRO[k]), "small"))), cmp); right.append(sl, out); upd();
}
