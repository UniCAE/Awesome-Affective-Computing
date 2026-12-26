/* Three other bodies for the live head: a triangle mesh on clay, coloured points, and Gaussians that refine from a few
   large ones to many small ones. All of them take place and colour from the same photographs as the portrait. */
import { clamp } from "../core.js";
import { calm } from "../ui.js";
import { compile } from "./scene.js";
import { COMMON, TONE } from "./head.js";
import { POINTS, EDGES } from "./net.js";

const TL = `#define TEX(s,c,l) textureLod(s,c,l)
${TONE}
/* how much the skin is stretched here; points and Gaussians grow with it, so that a turn opens no gaps */
float wide(vec2 p,vec2 q){vec2 a=place(p+vec2(8.,0.))-q,b=place(p+vec2(0.,8.))-q;return clamp(max(length(a),length(b))/8.,.85,2.4);}`;
const LV = `#version 300 es
${COMMON}
in vec2 a;uniform vec4 V;uniform float G;out float w;void main(){float d=length((a-vec2(533.,450.))*vec2(1.,.8));w=smoothstep(0.,1.,clamp(G*1.9-d/620.,0.,1.));gl_Position=clip(place(a),V);}`;
const LF = `#version 300 es
precision highp float;in float w;uniform vec3 INK;uniform float AL;out vec4 o;void main(){o=vec4(INK,1.)*w*AL;}`;
const DV = `#version 300 es
${COMMON}
${TL}
in vec4 a;uniform vec4 V;uniform float G;out vec3 col;out float al;out float px;void main(){vec2 p=a.xy;col=tone(p,1.6);float g=smoothstep(0.,1.,clamp((G*1.6-a.z*.6),0.,1.)),l=dot(col,vec3(.3,.59,.11));
vec2 q0=place(p),q=q0+(1.-g)*(1.-g)*70.*vec2(cos(a.z*40.),sin(a.z*40.)-.4);gl_Position=clip(q,V);px=a.w*(1.06-.40*l)*g*wide(p,q0)*V.y*V.w/1024.;gl_PointSize=px+1.5;al=g;col=mix(col,col*col,.16);}`;
const DF = `#version 300 es
precision highp float;in vec3 col;in float al,px;out vec4 o;void main(){float r=length(gl_PointCoord*2.-1.)*(px+1.5)*.5,k=1.-smoothstep(px*.5-.6,px*.5+.6,r);if(k<.01)discard;o=vec4(col,1.)*k*min(1.,al*1.5);}`;
const SV = `#version 300 es
${COMMON}
${TL}
in vec4 a;in vec2 b;uniform vec4 V;uniform float G;out vec3 col;out float al;flat out vec4 r;void main(){vec2 p=a.xy;float s=a.w,g=smoothstep(0.,1.,clamp((G-b.y*.23)/.30,0.,1.));col=tone(p,max(0.,log2(s*.62)));
vec2 q=place(p);float big=s*(1.+.7*(1.-g))*wide(p,q);gl_Position=clip(q,V);float w=max(1.,big*(b.y<1.5?3.1:2.3)*V.y*V.w/1024.);gl_PointSize=w;r=vec4(cos(a.z),sin(a.z),b.x,0.);al=g;}`;
const SF = `#version 300 es
precision highp float;in vec3 col;in float al;flat in vec4 r;out vec4 o;void main(){vec2 c=gl_PointCoord*2.-1.,e=vec2(dot(c,r.xy),dot(c,vec2(-r.y,r.x))*r.z);float d=dot(e,e),k=exp(-d*3.4)-.034;if(k<.004)discard;o=vec4(col,1.)*min(1.,k*1.12)*al;}`;
const U16 = s => new Uint16Array(Uint8Array.from(atob(s), c => c.charCodeAt(0)).buffer), ease = x => x * x * (3 - 2 * x);

export async function skin(gl, S, img) {
  /* the portrait in small: where the person is, how fine the detail is, and which way the strands run */
  const n = 256, c = document.createElement("canvas"); c.width = c.height = n; const x = c.getContext("2d", { willReadFrequently: true }); x.drawImage(img, 0, 0, n, n); const d = x.getImageData(0, 0, n, n).data, L = new Float32Array(n * n), on = new Uint8Array(n * n);
  for (let i = 0; i < n * n; i++) { L[i] = .3 * d[i * 4] + .59 * d[i * 4 + 1] + .11 * d[i * 4 + 2]; on[i] = Math.min(d[i * 4], d[i * 4 + 1], d[i * 4 + 2]) < 234; }
  const T = [0, 1, 2].map(() => new Float32Array(n * n)); for (let j = 1; j < n - 1; j++) for (let i = 1; i < n - 1; i++) { const k = j * n + i, gx = L[k + 1] - L[k - 1], gy = L[k + n] - L[k - n]; T[0][k] = gx * gx; T[1][k] = gy * gy; T[2][k] = gx * gy; }
  const blur = (a, r) => { for (const [s, t] of [[1, n], [n, 1]]) { const o = new Float32Array(a.length); for (let j = 0; j < n; j++) { let m = 0; const at = i => a[j * t + clamp(i, 0, n - 1) * s]; for (let i = -r; i <= r; i++) m += at(i); for (let i = 0; i < n; i++) { o[j * t + i * s] = m / (2 * r + 1); m += at(i + r + 1) - at(i - r); } } a.set(o); } }; T.forEach(t => blur(t, 2));
  const see = (px, py) => clamp(py / 1024 * n | 0, 0, n - 1) * n + clamp(px / 1024 * n | 0, 0, n - 1), way = k => { const a = T[0][k], b = T[1][k], m = T[2][k], q = Math.hypot(a - b, 2 * m); return [.5 * Math.atan2(2 * m, a - b) + Math.PI / 2, q / (a + b + 60), Math.sqrt(a + b)]; };
  const dots = [], sp = 5.1; for (let y = sp; y < 1016; y += sp * .866) for (let i = 0; i < 1024 / sp; i++) { const px = (i + (Math.round(y / sp / .866) % 2) * .5 + (Math.random() - .5) * .34) * sp, py = y + (Math.random() - .5) * .34 * sp, k = see(px, py); if (on[k]) dots.push(px, py, Math.random(), sp); }
  const sa = [], sb = []; [[34, 0], [17, 0], [8.6, 5], [4.6, 17]].forEach(([s, need], l) => { const q = [], deep = Float32Array.from(on), rim = Float32Array.from(on); blur(deep, Math.max(1, Math.round(s * [.30, .30, .22, .1][l]))); blur(rim, 7); for (let y = s / 2; y < 1024; y += s) for (let i = s / 2; i < 1024; i += s) { const px = i + (Math.random() - .5) * s * .7, py = y + (Math.random() - .5) * s * .7, k = see(px, py); if (!on[k] || deep[k] < (l < 3 ? .985 : .6)) continue; const [w, co, e] = way(k); if (e < need && rim[k] > .985) continue; q.push([px, py, w, s * (1 + (l < 2 ? .15 : .7) * co), 1 + (l < 2 ? .5 : 1.7) * co, l]); } for (let i = q.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [q[i], q[j]] = [q[j], q[i]]; } for (const v of q) { sa.push(v[0], v[1], v[2], v[3]); sb.push(v[4], v[5]); } });
  const make = (vs, fs, at, idx) => { const { p, u } = compile(gl, vs, fs), v = gl.createVertexArray(); gl.bindVertexArray(v); for (const [k, [a, m]] of Object.entries(at)) { const l = gl.getAttribLocation(p, k); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, a, gl.STATIC_DRAW); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, m, gl.FLOAT, false, 0, 0); } if (idx) { gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, idx, gl.STATIC_DRAW); } return { p, u, v }; };
  const E = U16(EDGES), line = make(LV, LF, { a: [Float32Array.from(U16(POINTS), v => v / 4), 2] }, E), dot = make(DV, DF, { a: [new Float32Array(dots), 4] }), spl = make(SV, SF, { a: [new Float32Array(sa), 4], b: [new Float32Array(sb), 2] }), m = [1, 0, 0, 0], use = o => { gl.useProgram(o.p); S.bind(o.u); gl.bindVertexArray(o.v); };
  const f = (t, dt) => { for (let i = 0; i < 4; i++) m[i] = calm ? +(S.mode === i) : clamp(m[i] + (S.mode === i ? dt / [.8, 1, 1.5, 2.1][i] : -dt / .7), 0, 1); const a = ease(m[0]), b = ease(m[1]); S.photo = Math.min(1, a + b); S.clay = a + b ? b / (a + b) : 0; };
  f.draw = () => {
    if (m[1] > 0) { use(line); gl.uniform1f(line.u.G, m[1]); gl.uniform3f(line.u.INK, .13, .30, .52); gl.uniform1f(line.u.AL, .55 * Math.min(1, m[1] * 2)); gl.drawElements(gl.LINES, E.length, gl.UNSIGNED_SHORT, 0); }
    if (m[3] > 0) { use(spl); gl.uniform1f(spl.u.G, m[3]); gl.drawArrays(gl.POINTS, 0, sa.length / 4); }
    if (m[2] > 0) { use(dot); gl.uniform1f(dot.u.G, m[2]); gl.drawArrays(gl.POINTS, 0, dots.length / 4); }
  };
  return f;
}
