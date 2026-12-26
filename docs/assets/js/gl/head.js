/* A live head made of photographs. The bank holds one synthetic person with many expressions and two turned
   heads, and for every point of the neutral face the place where it lies in each photograph. A mixture moves
   the points and blends the colours at the same time, so every state between two photographs is a face again. */
import { base, clamp } from "../core.js";
import { EMO } from "../plane.js";
import { loop, calm, fit, step } from "../ui.js";
import { compile, picture, texture, small } from "./scene.js";
import { W, H, Q, BANK, TRI, VA, HULL } from "./bank.js";

export const AU = [1, 2, 4, 5, 6, 9, 12, 15, 20, 23, 26];
export const AUN = { 1: "inner brow raiser", 2: "outer brow raiser", 4: "brow lowerer", 5: "upper lid raiser", 6: "cheek raiser", 9: "nose wrinkler", 12: "lip corner puller", 15: "lip corner depressor", 20: "lip stretcher", 23: "lip tightener", 26: "jaw drop" };

/* a point of the plane of valence and arousal as a mixture of the three nearest photographs around it */
export function mix([v, a]) {
  const P = k => VA[k], put = o => { delete o.neutral; return o; };
  for (const [A, B, C] of TRI) { const [ax, ay] = P(A), [bx, by] = P(B), [cx, cy] = P(C), d = (by - cy) * (ax - cx) + (cx - bx) * (ay - cy), p = ((by - cy) * (v - cx) + (cx - bx) * (a - cy)) / d, q = ((cy - ay) * (v - cx) + (ax - cx) * (a - cy)) / d; if (p > -1e-6 && q > -1e-6 && p + q < 1 + 1e-6) return put({ [A]: p, [B]: q, [C]: 1 - p - q }); }
  let best = [9]; for (const [A, B] of HULL) { const [ax, ay] = P(A), [bx, by] = P(B), t = clamp(((v - ax) * (bx - ax) + (a - ay) * (by - ay)) / ((bx - ax) ** 2 + (by - ay) ** 2), 0, 1), d = Math.hypot(ax + (bx - ax) * t - v, ay + (by - ay) * t - a); if (d < best[0]) best = [d, A, B, t]; }
  return put({ [best[1]]: 1 - best[3], [best[2]]: best[3] });
}

export const COMMON = `precision highp float;precision highp int;precision highp sampler2DArray;
uniform sampler2D T;uniform sampler2DArray FX,FF,YT,YF;uniform vec4 BX,EY,MT;uniform int N;uniform float KL[8],KW[8];uniform vec4 SP;uniform float TN,ON;uniform vec2 L;
float g2(vec2 p,vec2 c,vec2 r){vec2 e=(p-c)/r;return exp(-dot(e,e)*.5);}
/* the mouth of the voice and the lids of a blink act only where they belong */
vec2 part(vec2 p){return vec2(SP.x*g2(p,MT.xy,MT.zw)*step(0.,SP.z),SP.y*min(1.,1.15*(g2(p,EY.xy,vec2(44.,24.))+g2(p,EY.zw,vec2(44.,24.)))));}
vec3 fl(vec2 p,float k){return textureLod(FF,vec3((p-BX.xy+.5)/BX.zw,k),0.).rgb;}
vec2 yf(vec2 p){return textureLod(YF,vec3((p+.5)/1024.,TN<0.?0.:1.),0.).rg;}
vec2 face(vec2 p){vec2 s=part(p),d=vec2(0.);float r=(1.-s.x)*(1.-s.y);for(int i=0;i<N;i++)d+=KW[i]*r*fl(p,KL[i]).xy;return d+s.x*(1.-s.y)*fl(p,SP.z).xy+s.y*fl(p,SP.w).xy;}
float dome(vec2 p){return g2(p,vec2(533.,430.),vec2(170.,210.))*(.75+.25*g2(p,vec2(533.,455.),vec2(46.,70.)));}
vec2 place(vec2 p){vec2 q=p+(ON>0.?face(p):vec2(0.));if(ON>1.)q+=abs(TN)*yf(p);q.y-=L.y*dome(p);
float k=1.-smoothstep(600.,900.,p.y),c=cos(L.x*k),s=sin(L.x*k);vec2 e=q-vec2(533.,820.);return vec2(533.,820.)+mat2(c,s,-s,c)*e;}
vec4 clip(vec2 q,vec4 V){return vec4((q.x/1024.-.5)*2.*V.x,(.5-q.y/1024.)*2.*V.y-V.z,0.,1.);}`;
/* the photographs are averaged with their weights; what is missing to 1 comes from the neutral one */
export const TONE = `
vec3 tone(vec2 p,float l){vec3 c0=TEX(T,p/1024.,l).rgb,c=c0;if(ON>0.){vec2 s=part(p),h=min(p-BX.xy,BX.xy+BX.zw-p);float r=(1.-s.x)*(1.-s.y),e=smoothstep(1.,9.,min(h.x,h.y)),m=0.;vec3 v=vec3(0.);
for(int i=0;i<N;i++){vec3 f=fl(p,KL[i]);float w=e*KW[i]*r*f.z;v+=w*TEX(FX,vec3((p+f.xy-BX.xy)/BX.zw,KL[i]),l).rgb;m+=w;}
if(SP.x>.001){float w=e*s.x*(1.-s.y);v+=w*TEX(FX,vec3((p+fl(p,SP.z).xy-BX.xy)/BX.zw,SP.z),l).rgb;m+=w;}if(SP.y>.001){float w=e*s.y;v+=w*TEX(FX,vec3((p+fl(p,SP.w).xy-BX.xy)/BX.zw,SP.w),l).rgb;m+=w;}
c=v/max(1.,m)+c0*max(0.,1.-m);}
if(ON>1.)c+=min(1.,abs(TN))*(TEX(YT,vec3((p+yf(p))/1024.,TN<0.?0.:1.),l).rgb-c0);return clamp(c,0.,1.);}`;
const VS = `#version 300 es
${COMMON}
in vec2 a;uniform vec4 V;out vec2 p;void main(){p=a;gl_Position=clip(place(a),V);}`;
const FS = `#version 300 es
${COMMON}
#define TEX(s,c,l) texture(s,c)
${TONE}
in vec2 p;uniform vec2 C;out vec4 o;
void main(){vec3 c=tone(p,0.);
if(C.y>0.){float l=dot(c,vec3(.3,.59,.11)),w=dot(textureLod(T,p/1024.,5.).rgb,vec3(.3,.59,.11)),u=dot(textureLod(T,p/1024.,7.).rgb,vec3(.3,.59,.11)),b=smoothstep(.90,.99,l)*smoothstep(.80,.96,w);
vec2 e=(p-vec2(533.,400.))/vec2(330.,430.);float k=.90+(l-w)*1.25+(w-u)*.34-.16*smoothstep(-.2,1.,dot(e,vec2(.62,.45)))-.10*dot(e,e);vec3 y=mix(vec3(.36,.36,.40),vec3(1.,.985,.965),clamp(k,0.,1.));c=mix(c,mix(y,vec3(1.),b),C.y);}
o=vec4(c,1.)*C.x;}`;

/* a strip of pictures, one below the other, becomes the layers of a texture */
const slices = (img, w, h, f) => { const c = document.createElement("canvas"); c.width = w; c.height = h; const x = c.getContext("2d", { willReadFrequently: true }), n = Math.round(img.height / h); for (let i = 0; i < n; i++) { x.drawImage(img, 0, i * h, w, h, 0, 0, w, h); f(c, i, x); } return n; };
function layers(gl, unit, img, w, h) {
  const n = Math.round(img.height / h), G = gl.TEXTURE_2D_ARRAY, m = Math.floor(Math.log2(Math.max(w, h))) + 1; gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(G, gl.createTexture()); gl.texStorage3D(G, m, gl.RGBA8, w, h, n); slices(img, w, h, (c, i) => gl.texSubImage3D(G, 0, 0, 0, i, w, h, 1, gl.RGBA, gl.UNSIGNED_BYTE, c));
  gl.generateMipmap(G); gl.texParameteri(G, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(G, gl.TEXTURE_MAG_FILTER, gl.LINEAR); gl.texParameteri(G, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(G, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
}
function field(gl, unit, img, w, h, read) {
  const n = Math.round(img.height / h), G = gl.TEXTURE_2D_ARRAY, D = new Float32Array(w * h * n * 3); slices(img, w, h, (c, i, x) => { const d = x.getImageData(0, 0, w, h).data; for (let k = 0, j = i * w * h * 3; k < d.length; k += 4, j += 3) [D[j], D[j + 1], D[j + 2]] = read(d[k], d[k + 1], d[k + 2]); });
  gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(G, gl.createTexture()); gl.texImage3D(G, 0, gl.RGB16F, w, h, n, 0, gl.RGB, gl.FLOAT, D); for (const [a, b] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(G, a, b); return D;
}
const look2 = (D, w, h, k, x, y) => { x = clamp(x, 0, w - 1.001); y = clamp(y, 0, h - 1.001); const i = Math.floor(x), j = Math.floor(y), u = x - i, v = y - j, o = k * w * h, q = (a, b, c) => D[(o + (j + b) * w + i + a) * 3 + c]; return [0, 1].map(c => (q(0, 0, c) * (1 - u) + q(1, 0, c) * u) * (1 - v) + (q(0, 1, c) * (1 - u) + q(1, 1, c) * u) * v); };

/* the strongest expressions stay a little below the photograph, as people do in company */
const SOFT = { surprise: .78, fear: .78, anger: .88, excitement: .9 }, soft = o => Object.fromEntries(Object.entries(o).map(([k, w]) => [k, w * (SOFT[k] ?? 1)]));
/* bank: "user" (feelings), "user-au" (single action units) or "companion" */
export async function head(cv, { size = 1, look = 1, pic = "user", bank = pic, turn = true, skin = null } = {}) {
  const gl = cv.getContext("webgl2", { alpha: true, premultipliedAlpha: true, antialias: !!skin }); if (!gl) return null;
  const B = BANK[bank], K = B.keys, img = n => picture(`${base}assets/img/${n}.webp`), first = await img(pic), { p, u } = compile(gl, VS, FS); texture(gl, first, { unit: 0 });
  /* fine squares on the face, coarser ones around it */
  const f = small() ? 6 : 4, o = f * 2, axis = (a, n) => { const r = []; for (let x = 0; x < a; x += o) r.push(x); for (let x = a; x < a + n; x += f) r.push(x); for (let x = a + n; x < 1024; x += o) r.push(x); r.push(1024); return r; }, X = axis(B.x, W), Y = axis(B.y, H), pos = new Float32Array(X.length * Y.length * 2), tri = new Uint32Array((X.length - 1) * (Y.length - 1) * 6);
  { let k = 0; for (const y of Y) for (const x of X) { pos[k++] = x; pos[k++] = y; } k = 0; const n = X.length; for (let j = 0; j < Y.length - 1; j++) for (let i = 0; i < n - 1; i++) { const a = j * n + i; tri.set([a, a + 1, a + n, a + 1, a + n + 1, a + n], k); k += 6; } }
  const vao = gl.createVertexArray(); gl.bindVertexArray(vao); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, pos, gl.STATIC_DRAW); { const l = gl.getAttribLocation(p, "a"); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, 2, gl.FLOAT, false, 0, 0); } gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, tri, gl.STATIC_DRAW);
  for (const n of [1, 2, 3, 4]) { gl.activeTexture(gl.TEXTURE0 + n); gl.bindTexture(gl.TEXTURE_2D_ARRAY, gl.createTexture()); n % 2 ? gl.texImage3D(gl.TEXTURE_2D_ARRAY, 0, gl.RGBA8, 1, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(4)) : gl.texImage3D(gl.TEXTURE_2D_ARRAY, 0, gl.RGB16F, 1, 1, 1, 0, gl.RGB, gl.FLOAT, new Float32Array(3)); }
  const S = { w: Object.fromEntries(K.map(k => [k, 0])), to: {}, turn: 0, ty: 0, tp: 0, pit: 0, open: 0, speak: 0, speed: .09, sway: 1, zoom: size * 1.165, mode: 0, onframe: null, on: 0, gl }, wq = W / Q, hq = H / Q; let FD = null, YD = null, roll = 0, nod = 0, blink = 0;
  S.ready = Promise.all([img(bank + "-tex"), img(bank + "-flow")]).then(([a, b]) => { layers(gl, 1, a, W, H); FD = field(gl, 2, b, wq, hq, (r, g, b) => [(r - 128) / 2.2, (g - 128) / 2.2, b / 255]); S.on = 1; return turn ? Promise.all([img(pic + "-turn"), img(pic + "-turnflow")]) : null; }).then(q => { if (!q) return; layers(gl, 3, q[0], 1024, 1024); YD = field(gl, 4, q[1], 128, 128, (r, g, b) => [r + (b >> 4) / 16 - 128, g + (b & 15) / 16 - 128, 1]); S.on = 2; });
  /* uniforms that every program of the head shares */
  const A = () => cv.width / cv.height, view = () => { const a = A(), k = S.zoom * Math.min(a, 1); return [k / a, k, S.zoom * .146, cv.height]; };
  S.live = () => { const r = K.map((k, i) => [i, S.w[k]]).filter(([i, w]) => w > .004 && K[i] !== "talk" && K[i] !== "blink").sort((a, b) => b[1] - a[1]).slice(0, 8); return r; };
  S.bind = u => { const r = S.live(), l = new Float32Array(8), w = new Float32Array(8); r.forEach(([i, v], j) => { l[j] = i; w[j] = v; }); gl.uniform1i(u.T, 0); gl.uniform1i(u.FX, 1); gl.uniform1i(u.FF, 2); gl.uniform1i(u.YT, 3); gl.uniform1i(u.YF, 4); gl.uniform1i(u.N, r.length); gl.uniform1fv(u["KL[0]"], l); gl.uniform1fv(u["KW[0]"], w); gl.uniform4f(u.BX, B.x, B.y, W, H); gl.uniform4f(u.EY, ...B.eyes); gl.uniform4f(u.MT, ...B.mouth); gl.uniform4f(u.SP, S.speak, blink, K.indexOf("talk"), K.indexOf("blink")); gl.uniform1f(u.TN, S.now); gl.uniform1f(u.ON, S.on); gl.uniform2f(u.L, roll, nod); gl.uniform4f(u.V, ...view()); };
  const more = skin ? await skin(gl, S, first) : null;
  let next = 1.5 + Math.random() * 2, t0 = -9, dead = false; cv.addEventListener("webglcontextlost", () => (dead = true)); S.now = 0; S.photo = 1; S.clay = 0;
  loop(cv, (t, dt) => {
    if (dead) return; fit(cv, 1.75); const sw = calm ? 0 : S.sway; for (const k of K) if (k !== "talk" && k !== "blink") S.w[k] += ((S.to[k] || 0) - S.w[k]) * (calm ? 1 : step(S.speed, dt)); S.speak += (clamp(S.open, 0, 1) - S.speak) * step(.45, dt);
    S.turn += (S.ty - S.turn) * step(.06, dt); S.pit += (S.tp - S.pit) * step(.07, dt); S.now = clamp(S.turn + sw * .10 * Math.sin(t * .53), -1.15, 1.15); roll = sw * .006 * Math.sin(t * .71 + 1); nod = S.pit * 60 + sw * 3 * Math.sin(t * .83);
    /* a blink every few seconds: down fast, up slower */
    if (!calm && t > next) { t0 = t; next = t + 2.4 + Math.random() * 4; } const b = t - t0; blink = b < .09 ? b / .09 : b < .13 ? 1 : b < .33 ? 1 - (b - .13) / .2 : 0; blink = blink * blink * (3 - 2 * blink);
    gl.viewport(0, 0, cv.width, cv.height); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); more?.(t, dt);
    if (S.photo > .003) { gl.useProgram(p); S.bind(u); gl.uniform2f(u.C, S.photo, S.clay); gl.bindVertexArray(vao); gl.drawElements(gl.TRIANGLES, tri.length, gl.UNSIGNED_INT, 0); } more?.draw(t); S.onframe?.(t);
  });
  if (look) addEventListener("pointermove", e => { const r = cv.getBoundingClientRect(); S.ty = clamp((e.clientX - r.left - r.width / 2) / innerWidth * 2, -.85, .85) * look; S.tp = clamp((r.top + r.height * .42 - e.clientY) / innerHeight * .4, -.16, .16) * look; }, { passive: true });
  /* a feeling by name, a point of the plane, or a mixture of the keys of the bank */
  S.feel = q => { if (pic === "companion") { const v = Array.isArray(q) ? q[0] : typeof q === "string" ? (EMO[q]?.[0] ?? 0) : 0; S.to = v > 0 ? { smile: Math.min(1, v * 1.35) } : { care: Math.min(1, -v * 1.35) }; } else S.to = soft(Array.isArray(q) ? mix(q) : typeof q === "string" ? (q === "neutral" ? {} : { [q]: 1 }) : q); };
  S.show = m => (S.mode = m);
  S.set = (w, t = 0, o = 0) => { for (const k of K) S.w[k] = w[k] || 0; S.to = { ...w }; S.turn = S.ty = t; S.open = S.speak = o; next = 1e9; };
  /* where a point of the portrait is now, as fractions of the canvas */
  S.at = (x, y) => { let X = x, Y = y; if (FD) for (const [i, w] of S.live()) { const d = look2(FD, wq, hq, i, (x - B.x) / Q - .5, (y - B.y) / Q - .5); X += d[0] * w; Y += d[1] * w; } if (YD) { const d = look2(YD, 128, 128, S.now < 0 ? 0 : 1, x / 8 - .5, y / 8 - .5), k = Math.abs(S.now); X += d[0] * k; Y += d[1] * k; } Y -= nod * .7; const V = view(); return [.5 + (X / 1024 - .5) * V[0], .5 - ((.5 - Y / 1024) * 2 * V[1] - V[2]) / 2]; };
  return S;
}
