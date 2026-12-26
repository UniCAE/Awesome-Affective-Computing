/* A sentence as a body of points: length is time, height is pitch, thickness is loudness. One voice flows into the next. */
import { clamp } from "../core.js";
import { loop, calm, fit, step } from "../ui.js";
import { compile } from "./scene.js";
const VS = `#version 300 es
precision highp float;in vec3 a;uniform sampler2D A,B;uniform mat4 M;uniform float X,T,H,PH,SH,EN,LA,LB;uniform vec3 CA,CB;out vec3 c;out float al;
vec4 at(sampler2D s,float t){return texture(s,vec2(clamp(t,.002,.998),.5));}
void main(){float t=a.x;float m=smoothstep(0.,1.,clamp(X*1.6-t*.6,0.,1.));vec4 p=mix(at(A,t),at(B,t),m);float flow=m*(1.-m)*4.;
float r=p.g,ang=a.y*6.2832+t*7.+T*.35,k=sqrt(a.z);float near=exp(-pow((t-PH)*22.,2.))*EN;
float rad=(r*.44+.004)*(k*.85+.15)*(1.+near*.55)+flow*.10*k;vec3 q=vec3((t-.5*mix(LA,LB,m))*4.1,(p.r-.5)*1.05+sin(ang)*rad,cos(ang)*rad);
q.y+=flow*.12*sin(a.y*40.+t*30.+T*3.);q.z+=flow*.12*cos(a.z*50.+t*20.);
if(SH>.5){q.y=-.78;q.x+=.02;}
gl_Position=M*vec4(q,1.);float w=gl_Position.w;gl_PointSize=H*(.0032+.0040*k*(.3+r)+near*.005)/w*3.;vec3 col=mix(CA,CB,m);c=mix(col*.62,mix(col,vec3(1.),.35),.5+.5*sin(ang)*k);c=mix(c,vec3(1.,.93,.78),near*.55);al=SH>.5?.05*r:(.05+.80*smoothstep(.012,.13,r)+.4*flow);al*=1.-smoothstep(0.,.03,t-mix(LA,LB,m));}`;
const FS = `#version 300 es
precision highp float;in vec3 c;in float al;out vec4 o;void main(){vec2 p=gl_PointCoord*2.-1.;float r=dot(p,p);if(r>1.)discard;float e=al*(1.-smoothstep(.55,1.,r));o=vec4(c*e,e);}`;
const mul = (a, b) => { const o = new Float32Array(16); for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) { let s = 0; for (let k = 0; k < 4; k++) s += a[k * 4 + r] * b[c * 4 + k]; o[c * 4 + r] = s; } return o; };
export function voices(cv, { dur = 4.4, lo = 90, hi = 560 } = {}) {
  const gl = cv.getContext("webgl2", { alpha: true, premultipliedAlpha: true, antialias: false }); if (!gl) return null; const { p, u } = compile(gl, VS, FS), N = innerWidth < 760 ? 22000 : 52000, D = new Float32Array(N * 3).map(() => Math.random());
  gl.useProgram(p); gl.bindVertexArray(gl.createVertexArray()); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, D, gl.STATIC_DRAW); const l = gl.getAttribLocation(p, "a"); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, 3, gl.FLOAT, false, 0, 0);
  const W = 256, tex = [0, 1].map(i => { const t = gl.createTexture(); gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, t); for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v); return t; }); gl.uniform1i(u.A, 0); gl.uniform1i(u.B, 1);
  /* pitch and loudness over time; unvoiced parts keep the pitch around them */
  const put = (i, v) => { const n = v.e.length, a = new Uint8Array(W * 4), f = v.f.map((x, k) => { if (x) return x; let b = k, c = k; while (b >= 0 && !v.f[b]) b--; while (c < n && !v.f[c]) c++; const p0 = v.f[b], p1 = v.f[c]; return p0 && p1 ? p0 + (p1 - p0) * (k - b) / (c - b) : p0 || p1 || 180; }); const S = f.map((_, k) => { let s = 0, m = 0; for (let j = Math.max(0, k - 5); j <= Math.min(n - 1, k + 5); j++) { s += Math.log2(f[j]); m++; } return s / m; }); for (let k = 0; k < W; k++) { const q = (k + .5) / W * dur * 100, j = Math.min(n - 1, Math.floor(q)), y = clamp((S[j] - Math.log2(lo)) / Math.log2(hi / lo), 0, 1); let e = 0; for (let z = Math.max(0, j - 2); z <= Math.min(n - 1, j + 2); z++) e = Math.max(e, 10 ** ((v.e[z] + 19) / 20)); a.set([y * 255, q < n ? clamp(e, 0, 1) * 255 : 0, 0, 255], k * 4); } gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, tex[i]); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, W, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, a); };
  const S = { x: 1, ph: -1, en: 0, ten: 0, ry: -.32, rx: .16, cur: null, ca: [.3, .5, .7], cb: [.3, .5, .7] }; let ty = -.32, tx = .16;
  /* the clip ends with silence: the body stops shortly after the last sound */
  const len = v => { let k = v.e.length - 1; while (k > 0 && v.e[k] < -44) k--; return Math.min(1, (k / 100 + .08) / dur); };
  S.show = (v, col) => { if (!S.cur) { put(0, v); put(1, v); S.ca = S.cb = col; S.la = S.lb = len(v); S.x = 1; } else { put(0, S.cur); put(1, v); S.ca = S.cb; S.cb = col; S.la = S.lb; S.lb = len(v); S.x = calm ? 1 : 0; } S.cur = v; };
  addEventListener("pointermove", e => { const r = cv.getBoundingClientRect(); ty = -.05 + ((e.clientX - r.left) / r.width - .5) * -.95; tx = .14 + ((e.clientY - r.top) / r.height - .5) * .5; }, { passive: true });
  loop(cv, (t, dt) => {
    fit(cv, 1.6); const w = cv.width, h = cv.height, A = w / h; S.x = Math.min(1, S.x + dt * .8); S.ry += (ty + .12 * Math.sin(t * .3) - S.ry) * step(.05, dt); S.rx += (tx - S.rx) * step(.05, dt); S.en += (S.ten - S.en) * step(.2, dt);
    const cy = Math.cos(S.ry), sy = Math.sin(S.ry), cx = Math.cos(S.rx), sx = Math.sin(S.rx), f = 2.4, z = A > 1.6 ? 2.75 : 2.75 * 1.6 / A, Ry = [cy, 0, -sy, 0, 0, 1, 0, 0, sy, 0, cy, 0, 0, 0, 0, 1], Rx = [1, 0, 0, 0, 0, cx, sx, 0, 0, -sx, cx, 0, -.16, 0, -z * 1.1, 1], P = [f / A, 0, 0, 0, 0, f, 0, 0, 0, 0, -1.02, -1, 0, 0, -.2, 0];
    gl.viewport(0, 0, w, h); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.uniformMatrix4fv(u.M, false, mul(P, mul(Rx, Ry))); gl.uniform1f(u.X, S.x); gl.uniform1f(u.LA, S.la ?? 1); gl.uniform1f(u.LB, S.lb ?? 1); gl.uniform1f(u.T, calm ? 0 : t); gl.uniform1f(u.H, Math.min(h, w * .7)); gl.uniform1f(u.PH, S.ph / dur); gl.uniform1f(u.EN, S.en); gl.uniform3f(u.CA, ...S.ca); gl.uniform3f(u.CB, ...S.cb);
    gl.uniform1f(u.SH, 1); gl.drawArrays(gl.POINTS, 0, N / 4); gl.uniform1f(u.SH, 0); gl.drawArrays(gl.POINTS, 0, N);
  });
  return S;
}
