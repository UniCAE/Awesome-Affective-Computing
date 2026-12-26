/* A live head: a portrait on a relief built from its depth map. Facial action units move the skin,
   the head turns with the pointer, and the surface can be shown as photo, mesh, points or Gaussians. */
import { base, clamp } from "../core.js";
import { EMO } from "../plane.js";
import { loop, calm, fit, step } from "../ui.js";
import { compile, picture, texture } from "./scene.js";

export const AU = [1, 2, 4, 5, 6, 9, 12, 15, 20, 23, 26];
export const AUN = { 1: "inner brow raiser", 2: "outer brow raiser", 4: "brow lowerer", 5: "upper lid raiser", 6: "cheek raiser", 9: "nose wrinkler", 12: "lip corner puller", 15: "lip corner depressor", 20: "lip stretcher", 23: "lip tightener", 26: "jaw drop" };
/* x, y, dx, dy, radius in pixels of the 1024 px portrait at full strength */
export const MOVE = {
  1: [[487, 318, 4, -26, 32], [560, 316, -4, -26, 32]], 2: [[392, 312, 0, -22, 40], [656, 305, 0, -22, 40]], 4: [[484, 318, 13, 17, 34], [563, 316, -13, 17, 34], [430, 306, 6, 9, 34], [618, 298, -6, 9, 34]],
  5: [[440, 343, 0, -11, 17], [612, 339, 0, -11, 17]], 6: [[415, 425, 0, -16, 46], [652, 420, 0, -16, 46], [437, 373, 0, -9, 17], [611, 370, 0, -9, 17]], 9: [[490, 462, -2, -15, 26], [572, 458, 2, -15, 26], [533, 516, 0, -8, 26]],
  12: [[463, 543, -21, -22, 32], [602, 540, 21, -22, 32], [420, 470, -5, -8, 40], [650, 465, 5, -8, 40]], 15: [[463, 543, -3, 21, 25], [602, 540, 3, 21, 25]], 20: [[463, 543, -25, 5, 32], [602, 540, 25, 5, 32]], 23: [[533, 521, 0, 9, 34], [533, 566, 0, -9, 34], [463, 543, 8, 0, 20], [602, 540, -8, 0, 20]], 26: []
};
export const FEEL = {
  neutral: {}, joy: { 6: .75, 12: .85 }, excitement: { 6: .6, 12: .95, 26: .36, 1: .35, 2: .45 }, contentment: { 12: .45, 6: .32 }, relaxed: { 12: .26, 5: -.75 }, surprise: { 1: .85, 2: .85, 5: .8, 26: .72 }, worry: { 1: .85, 4: .6, 20: .2 },
  fear: { 1: .9, 2: .5, 4: .6, 5: .9, 20: .85, 26: .3 }, anger: { 4: 1, 5: .4, 23: .85, 9: .35 }, disappointed: { 1: .6, 4: .3, 15: .7, 5: -.3 }, sadness: { 1: .95, 4: .5, 15: .95, 5: -.4 }, fatigue: { 5: -1.1, 15: .35, 1: .2 }, sarcasm: { 12: .3, 2: .5, 4: .3 }
};
/* action units for any point of the plane: a soft mix of the nearest feelings */
export function auOf([v, a]) { let W = 0; const o = {}; for (const k in FEEL) { if (k === "sarcasm") continue; const d = (EMO[k][0] - v) ** 2 + (EMO[k][1] - a) ** 2, w = Math.exp(-d / .034) + 1e-7; W += w; for (const n in FEEL[k]) o[n] = (o[n] || 0) + w * FEEL[k][n]; } for (const n in o) o[n] *= 1.18 / W; return o; }

const SKIN = `uniform vec4 C[30];uniform float Q[30];uniform float O,W1,W4,W6,W9;const vec4 V=vec4(0.,0.,1024.,1024.);
float g(float a){return exp(-a*a*.5);}float sm(float a,float b,float x){return smoothstep(a,b,x);}`;
const VS = `#version 300 es
precision highp float;in vec2 a;uniform sampler2D Z,T;uniform vec2 L;uniform float A,PS,MO,SZ,SW,OY,CL;out vec2 u,wq;out float d;out vec3 col;
${SKIN}
void main(){u=a;d=texture(Z,a).r;vec2 p=V.xy+a*V.zw,q=p;wq=p;if(MO<.5)for(int i=0;i<30;i++){vec2 e=p-C[i].xy-C[i].zw;wq-=C[i].zw*exp(-dot(e,e)/(2.*Q[i]*Q[i]));}
if(MO>.5){for(int i=0;i<30;i++){vec2 e=p-C[i].xy;q+=C[i].zw*exp(-dot(e,e)/(2.*Q[i]*Q[i]));}float x=(p.x-533.)/66.;float b=pow(max(0.,1.-x*x),.62),j=g((p.x-533.)/105.);if(p.y>541.)q.y+=O*54.*mix(b,j*.8,sm(0.,52.,p.y-541.))*(1.-sm(640.,800.,p.y));}
q=(q-V.xy)/V.zw;float z=(max(d,.24)-.55)*.46;vec3 r=vec3(q.x-.5,.5-q.y,z);
float k=fract(sin(dot(a,vec2(12.9898,78.233)))*43758.5453),sl=0.;if(MO>1.5){sl=length(vec2(texture(Z,a+vec2(.007,0.)).r-texture(Z,a-vec2(.007,0.)).r,texture(Z,a+vec2(0.,.007)).r-texture(Z,a-vec2(0.,.007)).r));r.z+=(k-.5)*.006;}
float cy=cos(L.x),sy=sin(L.x),cx=cos(L.y),sx=sin(L.y);r.z+=.10;r.xz=mat2(cy,sy,-sy,cy)*r.xz;r.y+=.10;r.yz=mat2(cx,-sx,sx,cx)*r.yz;r.y-=.10;r.z-=.10;
float w=1.-r.z/2.6;gl_Position=vec4(r.xy*2.*SZ/vec2(A,1.)/w*min(A,1.)-vec2(0.,OY),-r.z*.5-(MO>.5&&MO<1.5&&CL<.5?.004:0.),1.);gl_PointSize=PS*(MO>2.5?(.45+1.15*k*k)*(1.+7.*sl):(.6+.75*k))/w;if(MO>1.5&&MO<2.5&&sl>.24)gl_Position=vec4(9.);
col=texture(T,(V.xy+a*V.zw)/1024.).rgb;}`;
const FS = `#version 300 es
precision highp float;in vec2 u,wq;in float d;in vec3 col;uniform sampler2D T,Z;uniform vec2 L;uniform float MO,SW,DIR,CL;uniform vec3 INK;out vec4 o;
${SKIN}
vec3 skin(){vec2 q=wq;
float x=(q.x-533.)/66.,b=pow(max(0.,1.-x*x),.62),G=O*64.,up=G*.16*b,lo=G*.84*b,y0=541.;vec3 c;float jaw=g((q.x-533.)/105.);
float t=q.y-y0;vec2 s=q;
if(t<0.){s.y=q.y+G*.16*b*exp(-pow(min(0.,t+up)/26.,2.));s.y=min(s.y,y0);}else{float ys=q.y;for(int i=0;i<6;i++){float k=sm(0.,52.,ys-y0);float f=1.-sm(640.,800.,ys);ys=q.y-G*.84*mix(b,jaw*.8,k)*f;}s.y=max(ys,y0);}
c=texture(T,s/1024.).rgb;
if(G>.5){float ins=sm(-up-1.2,-up+1.2,t)*(1.-sm(lo-1.2,lo+1.2,t));float h=max(up+lo,1.),r=(t+up)/h;vec3 m=mix(vec3(.2,.055,.055),vec3(.62,.27,.26),sm(.62,1.05,r)*.85);float tx=abs(q.x-533.),gp=g(tx/.8)+g((tx-15.)/.8)+g((tx-27.)/.8)+g((tx-37.)/.8)+g((tx-46.)/.8),eh=min(11.,h*.42)*(1.-.35*x*x)-1.1*gp-.6*sm(13.,17.,tx)*(1.-sm(25.,29.,tx));float te=(1.-sm(.66,.92,abs(x)))*(1.-sm(eh-1.4,eh+1.2,t+up))*sm(6.,15.,h);m=mix(m,vec3(.80,.755,.69)*(1.-.66*x*x)*(.5+.5*sm(0.,6.,t+up))*(1.-.2*gp),te);c=mix(c,m,ins*sm(1.,5.,h));}
float w=0.;for(int i=0;i<3;i++){float a=float(i),dx=q.x-524.,yy=276.-a*15.-14.*W1+3.6*cos(dx/(31.+a*5.)+a*.5)+dx*dx*.0011;w+=W1*g((q.y-yy)/3.1)*g(dx/60.)*(.62+.38*sin(dx/17.+a*2.1))*.13;}
w+=W4*(g((q.x-511.)/2.8)+g((q.x-537.)/2.8))*g((q.y-306.)/17.)*.24;w+=W9*(g((q.y-352.)/2.4)+g((q.y-364.)/2.4))*g((q.x-524.)/17.)*.18;
for(int i=0;i<3;i++){float a=float(i)-1.;w+=W6*(g((q.y-362.-a*11.-(382.-q.x)*a*.35)/2.2)*g((q.x-374.)/9.)+g((q.y-356.-a*11.-(q.x-668.)*a*.35)/2.2)*g((q.x-677.)/9.))*.2;}
return c*(1.-w);}
void main(){float e=(u.y-SW)*DIR;if(e>0.)discard;float glow=DIR==0.?0.:exp(-abs(u.y-SW)*70.);
const float fade=1.;
if(MO<.5){vec3 c=skin();float lum=min(c.r,min(c.g,c.b));if(d<.05&&lum>.93){o=vec4(0.);return;}c=mix(c,INK,glow*.5);o=vec4(mix(vec3(1.),c,fade),1.);return;}
if(d<.2)discard;
if(MO<1.5){if(CL<.5){o=vec4(INK,1.)*(.24+glow*.5);return;}
vec3 n=vec3(0.);for(int i=1;i<4;i++){float e=.0035*float(i);n+=normalize(vec3((texture(Z,u-vec2(e,0.)).r-texture(Z,u+vec2(e,0.)).r)*.46,(texture(Z,u+vec2(0.,e)).r-texture(Z,u-vec2(0.,e)).r)*.46,2.*e));}
vec2 q1=(u*1024.-vec2(440.,352.))/vec2(62.,38.),q2=(u*1024.-vec2(612.,347.))/vec2(62.,38.);float ey=exp(-dot(q1,q1)*.5)+exp(-dot(q2,q2)*.5);n=normalize(n);n=normalize(vec3(n.xy*.80*(1.-.72*min(1.,ey)),n.z));float cy=cos(L.x),sy=sin(L.x);n.xz=mat2(cy,sy,-sy,cy)*n.xz;float df=max(0.,dot(n,normalize(vec3(-.55,.62,.62)))),f2=max(0.,dot(n,normalize(vec3(.8,.05,.35)))),sp=pow(max(0.,dot(n,normalize(vec3(-.3,.36,.9)))),26.);
vec3 c=mix(vec3(.60,.55,.56),vec3(1.,.975,.945),smoothstep(-.05,.95,df))+vec3(.95,.66,.42)*f2*.16+sp*.07;c*=.88+.14*d;float lu=dot(texture(T,u).rgb,vec3(.3,.6,.1));c*=mix(1.,.42+.66*sqrt(lu),clamp(.22+ey*1.1+exp(-dot((u*1024.-vec2(533.,541.))/vec2(75.,30.),(u*1024.-vec2(533.,541.))/vec2(75.,30.))*.5)*.7,0.,1.));o=vec4(mix(c,INK,glow*.6),1.);return;}
vec2 c=gl_PointCoord*2.-1.;float r=dot(c,c);if(r>1.)discard;
if(MO<2.5){o=vec4(mix(col,INK,.06+glow*.6),1.);return;}
float al=.92*exp(-r*2.4)*(1.-smoothstep(.7,1.,r));if(al<.01)discard;o=vec4(mix(col,INK,glow*.5),1.)*al;}`;
export async function head(cv, { size = 1, look = 1, ink = [.165, .384, .64], pic = "user" } = {}) {
  const gl = cv.getContext("webgl2", { alpha: true, premultipliedAlpha: true, antialias: true }); if (!gl) return null;
  const { p, u } = compile(gl, VS, FS), [im, z] = await Promise.all([picture(`${base}assets/img/${pic}.webp`), picture(`${base}assets/img/${pic}-z.webp`)]); gl.useProgram(p); texture(gl, im, { unit: 0 }); texture(gl, z, { unit: 1, mip: false }); gl.uniform1i(u.T, 0); gl.uniform1i(u.Z, 1);
  const N = 220, pos = new Float32Array((N + 1) ** 2 * 2), tri = new Uint32Array(N * N * 6), M = 92, ln = []; for (let j = 0, k = 0; j <= N; j++) for (let i = 0; i <= N; i++) { pos[k++] = i / N; pos[k++] = j / N; } for (let j = 0, k = 0; j < N; j++) for (let i = 0; i < N; i++) { const a = j * (N + 1) + i; tri.set([a, a + 1, a + N + 1, a + 1, a + N + 2, a + N + 1], k); k += 6; }
  for (let j = 0; j <= M; j++) for (let i = 0; i <= M; i++) { const x = i / M, y = j / M; if (i < M) ln.push(x, y, x + 1 / M, y); if (j < M) ln.push(x, y, x, y + 1 / M); if (i < M && j < M) ln.push(x + 1 / M, y, x, y + 1 / M); }
  const P2 = 260, pt = []; for (let j = 0; j < P2; j++) for (let i = 0; i < P2; i++) pt.push((i + .15 + .7 * Math.random()) / P2, (j + .15 + .7 * Math.random()) / P2);
  /* splats are drawn from back to front, so they are sorted once by the relief */
  const zc = document.createElement("canvas"); zc.width = zc.height = 256; const zg = zc.getContext("2d", { willReadFrequently: true }); zg.drawImage(z, 0, 0, 256, 256); const zd = zg.getImageData(0, 0, 256, 256).data, zo = Array.from({ length: P2 * P2 }, (_, i) => i).map(i => [zd[((pt[i * 2 + 1] * 256 | 0) * 256 + (pt[i * 2] * 256 | 0)) * 4], i]).sort((a, b) => a[0] - b[0]), ps = zo.flatMap(([, i]) => [pt[i * 2], pt[i * 2 + 1]]); pt.splice(0, pt.length); for (const v of ps) pt.push(v);
  const al = gl.getAttribLocation(p, "a"), va = (d, idx) => { const v = gl.createVertexArray(); gl.bindVertexArray(v); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, d, gl.STATIC_DRAW); gl.enableVertexAttribArray(al); gl.vertexAttribPointer(al, 2, gl.FLOAT, false, 0, 0); if (idx) { gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, idx, gl.STATIC_DRAW); } return v; };
  const grid = va(pos, tri), line = va(new Float32Array(ln)), pts = va(new Float32Array(pt)), C = new Float32Array(120), Q = new Float32Array(30);
  const S = { au: {}, now: Object.fromEntries(AU.map(n => [n, 0])), yaw: 0, pit: 0, ty: 0, tp: 0, mode: 0, from: 0, sw: 1, open: 0, speed: .09, sway: 1, spin: null, onframe: null };
  const paint = (mode, dir, sw, d) => { gl.uniform1f(u.MO, mode); gl.uniform1f(u.DIR, dir); gl.uniform1f(u.SW, sw); if (mode === 0) { gl.disable(gl.BLEND); gl.enable(gl.DEPTH_TEST); gl.bindVertexArray(grid); gl.drawElements(gl.TRIANGLES, tri.length, gl.UNSIGNED_INT, 0); } else { mode === 3 ? gl.disable(gl.DEPTH_TEST) : gl.enable(gl.DEPTH_TEST); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); if (mode === 1) { gl.uniform1f(u.CL, 1); gl.bindVertexArray(grid); gl.drawElements(gl.TRIANGLES, tri.length, gl.UNSIGNED_INT, 0); gl.uniform1f(u.CL, 0); gl.bindVertexArray(line); gl.drawArrays(gl.LINES, 0, ln.length / 2); } else { gl.bindVertexArray(pts); gl.uniform1f(u.PS, (mode === 2 ? 3.3 : 12) * cv.height * S.zoom / 760); gl.drawArrays(gl.POINTS, 0, pt.length / 2); } } };
  S.zoom = size * 1.13;
  loop(cv, (t, dt) => {
    fit(cv, 1.6); const w = cv.width, h = cv.height; for (const n of AU) S.now[n] += ((S.au[n] || 0) - S.now[n]) * (calm ? 1 : step(S.speed, dt)); const v = S.now, sw = calm ? 0 : S.sway;
    S.yaw += (S.ty - S.yaw) * step(.07, dt); S.pit += (S.tp - S.pit) * step(.07, dt); const yaw = S.spin ?? S.yaw + sw * .045 * Math.sin(t * .6), pit = S.pit + sw * .02 * Math.sin(t * .83 + 1);
    let i = 0; C.fill(0); Q.fill(1); const blink = calm || pic !== "user" ? 0 : Math.max(0, 1 - Math.abs(((t * .27 + .3 * Math.sin(t * .11)) % 1) - .5) * 60) * .9;
    for (const n of AU) for (const [x, y, dx, dy, r] of MOVE[n]) { const k = v[n] - (n === 5 ? blink * 1.25 : 0); C.set([x, y, dx * k, dy * k], i * 4); Q[i++] = r; }
    gl.viewport(0, 0, w, h); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); gl.uniform4fv(u["C[0]"], C); gl.uniform1fv(u["Q[0]"], Q); gl.uniform1f(u.O, clamp(v[26] + S.open, 0, 1)); gl.uniform1f(u.W1, Math.max(0, v[1], v[2] * .8)); gl.uniform1f(u.W4, Math.max(0, v[4])); gl.uniform1f(u.W6, Math.max(0, v[6])); gl.uniform1f(u.W9, Math.max(0, v[9]));
    gl.uniform2f(u.L, yaw, pit); gl.uniform1f(u.A, w / h); gl.uniform1f(u.SZ, S.zoom * (1 + sw * .006 * Math.sin(t * 1.4))); gl.uniform3f(u.INK, ...ink); gl.uniform1f(u.OY, S.zoom * .15);
    if (S.sw < 1) { S.sw = Math.min(1, S.sw + dt * .95); paint(S.from, -1, S.sw, 0); paint(S.mode, 1, S.sw, 0); } else paint(S.mode, 1, 2, 0);
    S.onframe?.(t);
  });
  if (look) addEventListener("pointermove", e => { if (S.spin != null) return; const r = cv.getBoundingClientRect(); S.ty = clamp((e.clientX - r.left - r.width / 2) / innerWidth * 1.1, -.42, .42) * look; S.tp = clamp((e.clientY - r.top - r.height * .42) / innerHeight * .6, -.2, .22) * look; }, { passive: true });
  S.feel = f => { S.au = Array.isArray(f) ? auOf(f) : FEEL[f] || f; };
  S.show = m => { if (m === S.mode) return; S.from = S.mode; S.mode = m; S.sw = calm ? 1 : 0; };
  /* place of a point of the portrait on the canvas, as fractions */
  S.at = (x, y) => { const A = cv.width / cv.height, k = S.zoom * Math.min(A, 1), q = [x / 1024 - .5, .5 - y / 1024], z = .12, w = 1 - z / 2.6, yaw = S.spin ?? S.yaw; return [.5 + (q[0] * Math.cos(yaw) - z * Math.sin(yaw)) * k / A / w, .5 - q[1] * k / w + S.zoom * .075]; };
  return S;
}
