/* A painted scene in depth: the picture and its depth map are ray-marched in a WebGL2 shader.
   Parallax, depth of field that follows the pointer, wind, petals that pass behind people, light that runs along the ribbons,
   and the next scene that opens from the middle of the last one. */
import { base, clamp } from "../core.js";
import { governor } from "../ui.js";

const VS = `#version 300 es
in vec2 a;out vec2 v;void main(){v=a*.5+.5;gl_Position=vec4(a,0.,1.);}`;
const FS = `#version 300 es
precision highp float;in vec2 v;out vec4 o;
uniform sampler2D A,ZA,B,ZB;uniform vec2 R;uniform vec4 FA,FB;uniform vec2 P;uniform float T,M,K,G,S,F,AM,FD;uniform vec3 PA;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float dep(sampler2D z,vec2 p){return texture(z,clamp(p,.001,.999)).r;}
/* first surface that the shifted ray meets, from near to far; the crossing is refined, so that edges do not break into steps */
vec2 at(vec2 u,vec2 off,vec2 zo,float d){float k=zo.x+zo.y*d;vec2 p=u+off*(d-.42);p=.5+(p-.5)/(1.+k);p.y+=k*.06;return p;}
vec3 hit(sampler2D z,vec2 u,vec2 off,vec2 zo){
  float d=1.,a=1.,s=1./14.;
  for(int i=0;i<14;i++){if(dep(z,at(u,off,zo,d))>=d-.006)break;a=d;d-=s;}
  d=max(d,0.);
  for(int i=0;i<5;i++){float m=(a+d)*.5;if(dep(z,at(u,off,zo,m))>=m-.006)d=m;else a=m;}
  return vec3(at(u,off,zo,d),d);}
float LD;
vec3 blur(sampler2D t,vec2 p,float r,vec2 px){
  if(r<.6)return textureLod(t,p,max(0.,LD)).rgb;
  float l=max(LD,log2(max(1.,r*.62)));vec3 c=textureLod(t,p,l).rgb;float w=1.;
  for(int i=0;i<8;i++){float a=float(i)*2.39996,q=sqrt((float(i)+.5)/8.)*r;c+=textureLod(t,p+vec2(cos(a),sin(a))*q*px,l).rgb;w+=1.;}
  return c/w;}
vec4 scene(sampler2D t,sampler2D z,vec4 f,vec2 zo,float extra){
  vec2 u=(v-f.xy)/f.zw;u.y=1.-u.y;vec2 ts=vec2(textureSize(t,0)),px=1./ts;LD=log2(ts.x/(f.z*R.x));
  if(u.y<.0)return vec4(PA,0.);
  vec3 q=hit(z,u,P*vec2(-.030,.016),zo);vec2 p=q.xy;float d=dep(z,p);
  float w=smoothstep(.86,1.,p.y)*smoothstep(.55,.9,d)+smoothstep(.18,.0,min(p.x,1.-p.x))*smoothstep(.55,.3,p.y)*step(.03,d);
  p.x+=w*(sin(T*1.1+p.x*34.+p.y*9.)*.0011+sin(T*2.3+p.x*71.)*.0005);p.y+=w*sin(T*1.6+p.x*47.)*.0006;
  float r=abs(d-FD)*F*step(.02,d)*13.+extra*(7.+13.*d);
  vec3 c=blur(t,clamp(p,.001,.999),r,px);
  float mx=max(c.r,max(c.g,c.b)),mn=min(c.r,min(c.g,c.b)),sat=mx-mn;
  float bl=smoothstep(.18,.42,c.b-c.r)*smoothstep(.62,.85,c.b),orr=smoothstep(.42,.62,c.r-c.b)*smoothstep(.86,.98,c.r)*smoothstep(.40,.62,p.y)*smoothstep(.86,.78,p.y);
  float gr=smoothstep(.30,.5,c.g-c.b)*smoothstep(.10,.2,c.g-c.r)*smoothstep(.85,.97,c.g);
  float pu=pow(.5+.5*sin(p.x*38.-T*3.4),5.),pv=pow(.5+.5*sin(p.x*30.-T*2.2),6.);
  c+=bl*vec3(.30,.42,.5)*pu*(.45+AM*2.2)+orr*vec3(.42,.30,.10)*pu*(.35+AM*2.2)+gr*vec3(.25,.3,.12)*pv*.8;
  float sky=1.-smoothstep(.004,.03,d);
  float rays=n(vec2(p.x*7.-p.y*3.+T*.05,T*.06))*smoothstep(.95,.2,p.y)*.05*(1.-sky);c+=rays;
  float top=smoothstep(.06,-.0,u.y);c=mix(c,PA,top);
  float side=smoothstep(0.,.004,min(u.x,1.-u.x));c=mix(PA,c,max(side,step(1.,f.z)));
  return vec4(c,d);}
void main(){
  vec4 a=scene(A,ZA,FA,vec2(M*.26,K+M*.10),smoothstep(0.,.7,M));vec3 c=a.rgb;
  if(M>.001){vec4 b=scene(B,ZB,FB,vec2(0.,K),(1.-M)*(1.-M)*.9);
    vec2 as=vec2(R.x/R.y,1.);float e=length((v-vec2(.5,.36))*as)/length(vec2(.5,.64)*as)*.82+n(v*as*4.)*.13+n(v*as*15.)*.05;
    float m=smoothstep(e-.16,e+.10,M*1.36-.2);c=mix(c,b.rgb,m);}
  float bot=smoothstep(0.,G,v.y);c=mix(PA,c,G>0.?bot:1.);
  c=mix(c,PA,S);
  c+=(h(v*R+T)-.5)/255.;
  o=vec4(c,1.);}`;
const PV = `#version 300 es
in vec4 s;uniform float T,N,FD;uniform vec2 R,P;uniform vec4 FA;out float k,z;out vec2 q;out float hu;
void main(){float t=T*(.018+.022*s.w)+s.x;z=.25+.75*s.z;vec2 p;
  p.x=fract(s.x+T*.012*(.4+s.z)+.03*sin(T*.5*s.w+s.y*40.))*1.2-.1;p.y=fract(s.y-t*.9);
  p+=P*vec2(.05,-.02)*(z-.42);q=(vec2(p.x,p.y)-FA.xy)/FA.zw;q.y=1.-q.y;
  k=T*(.7+s.w)+s.x*20.;hu=s.w;gl_Position=vec4(p*2.-1.,0.,1.);gl_PointSize=(3.+11.*z*z)*R.y/900.*(1.+1.4*abs(z-FD));}`;
const PF = `#version 300 es
precision highp float;in float k,z,hu;in vec2 q;uniform sampler2D ZA;uniform float FD,V;out vec4 o;
void main(){vec2 c=gl_PointCoord*2.-1.;float a=k;c=mat2(cos(a),-sin(a),sin(a),cos(a))*c;c.y*=1.4+.9*sin(k*1.7);float r=length(c);
  float bl=clamp(abs(z-FD)*1.5,.12,.9),m=1.-smoothstep(1.-bl,1.,r);if(m<.01)discard;
  if(q.x>0.&&q.x<1.&&q.y>0.&&q.y<1.&&texture(ZA,q).r>z+.02)discard;
  vec3 col=mix(vec3(1.,.96,.95),vec3(1.,.83,.80),hu*.8);o=vec4(col*.97,m*.85*V);}`;

const calm = matchMedia("(prefers-reduced-motion:reduce)").matches;
export const small = () => innerWidth < 760 || (navigator.deviceMemory || 8) < 4;
const compile = (gl, vs, fs) => {
  const p = gl.createProgram(); for (const [t, s] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]]) { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(o)); gl.attachShader(p, o); }
  gl.linkProgram(p); const u = {}; for (let i = 0; i < gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i++) { const n = gl.getActiveUniform(p, i).name; u[n] = gl.getUniformLocation(p, n); } return { p, u };
};
export { compile };
export async function picture(src) { const i = new Image(); i.decoding = "async"; i.src = src; await i.decode(); return i; }
export function texture(gl, img, { mip = true, unit = 0 } = {}) {
  const t = gl.createTexture(); gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
  if (mip) gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, mip ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); return t;
}
/* canvas: the target; names: pictures img/<name>.webp with img/<name>-z.webp. fit: "ground" keeps the full width and extends the sky, "cover" fills */
export function stage(canvas, names, { fit = "ground", petals = 70, fade = .10, focus = .62, ratio = 2, minH = .58 } = {}) {
  const gl = canvas.getContext("webgl2", { antialias: false, alpha: true, powerPreference: "high-performance" }); if (!gl) return null;
  const main = compile(gl, VS, FS), pet = compile(gl, PV, PF), sm = small(), sfx = sm ? "-m" : "";
  const quad = gl.createVertexArray(); gl.bindVertexArray(quad); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW); let l = gl.getAttribLocation(main.p, "a"); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, 2, gl.FLOAT, false, 0, 0);
  const pv = gl.createVertexArray(); gl.bindVertexArray(pv); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(petals * 4).map(() => Math.random()), gl.STATIC_DRAW); l = gl.getAttribLocation(pet.p, "s"); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, 4, gl.FLOAT, false, 0, 0);
  const tex = {}, st = { at: 0, dolly: 0, veil: 0, amp: 0, pan: .5, focus, mx: 0, my: 0, tx: 0, ty: 0, fd: focus, tf: focus, live: true, petals: 1, hold: null, to: null, ph: 0 };
  const get = n => (tex[n] ??= (async () => { const [i, z] = await Promise.all([picture(`${base}assets/img/${n}${sfx}.webp`), picture(`${base}assets/img/${n}-z.webp`)]); const c = document.createElement("canvas"); c.width = 192; c.height = Math.round(192 * z.height / z.width); const x = c.getContext("2d", { willReadFrequently: true }); x.drawImage(z, 0, 0, c.width, c.height); const o = { i: texture(gl, i), z: texture(gl, z), r: i.width / i.height, d: x.getImageData(0, 0, c.width, c.height) }; tex[n].v = o; return o; })());
  let scale = 1; const gov = governor(s => (scale = s)), size = () => { const r = canvas.getBoundingClientRect(), d = Math.min(sm ? 1.5 : 1.5, devicePixelRatio || 1) * scale; const w = Math.round(r.width * d), h = Math.round(r.height * d); if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; } };
  /* place of the picture in the canvas: x, y, width, height, all in units of the canvas, y from the bottom */
  const place = o => { const a = canvas.width / canvas.height; if (fit === "contain") { let h = 1, w = o.r / a; if (w > 1) { h = 1 / w; w = 1; } return [clamp((st.cx ?? .5) - w / 2, 0, 1 - w), (1 - h) / 2, w, h]; } let w = 1, h = a / o.r; if (fit === "cover" ? h < 1 : h < minH) { h = fit === "cover" ? 1 : minH; w = h * o.r / a; } return [(1 - w) * st.pan, fit === "cover" ? (1 - h) / 2 : 0, w, h]; };
  const over = e => { const r = canvas.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height; st.tx = clamp(x * 2 - 1, -1, 1); st.ty = clamp(y * 2 - 1, -1, 1); const o = tex[names[Math.round(st.at)]]?.v; if (!o) return; const f = place(o), u = (x - f[0]) / f[2], v = 1 - (1 - y - f[1]) / f[3]; if (u > 0 && u < 1 && v > 0 && v < 1) { const d = o.d.data[(Math.floor(v * o.d.height) * o.d.width + Math.floor(u * o.d.width)) * 4] / 255; if (d > .03) st.tf = d; } };
  addEventListener("pointermove", over, { passive: true });
  if (sm) addEventListener("deviceorientation", e => { if (e.gamma == null) return; st.tx = clamp(e.gamma / 28, -1, 1); st.ty = clamp((e.beta - 45) / 30, -1, 1); }, { passive: true });
  /* on a narrow screen the picture is wider than the canvas: it drifts, and a finger moves it */
  if (fit === "ground") { const b = canvas.parentElement; let g = null, tm; b.style.touchAction = "pan-y"; b.addEventListener("pointerdown", e => { if (e.pointerType !== "mouse") g = [e.clientX, st.pan]; }); addEventListener("pointermove", e => { if (!g) return; const o = tex[names[Math.round(st.at)]]?.v, f = o && place(o); if (!f || f[2] < 1.05) return; clearTimeout(tm); st.to = clamp(g[1] - (e.clientX - g[0]) / canvas.clientWidth / (f[2] - 1), 0, 1); }); for (const n of ["pointerup", "pointercancel"]) addEventListener(n, () => { if (!g) return; g = null; tm = setTimeout(() => { st.ph = Math.asin(clamp(st.pan * 2 - 1, -1, 1)); st.to = null; }, 3500); }); }
  let on = true, t0 = performance.now(), last = 0; new IntersectionObserver(e => { on = e[0].isIntersecting; if (on) requestAnimationFrame(frame); }).observe(canvas); addEventListener("resize", size); size();
  const paper = [253 / 255, 253 / 255, 252 / 255]; canvas.style.opacity = 0; canvas.style.transition = "opacity .5s";
  function frame(now) {
    if (!on || !st.live) return; requestAnimationFrame(frame); const ms = now - last; if (ms < 15) return; last = now; gov(ms); const k = q => 1 - (1 - q) ** Math.min(6, ms / 16.7); const T = (now - t0) / 1000, i = clamp(Math.floor(st.at), 0, names.length - 1), j = Math.min(i + 1, names.length - 1), A = tex[names[i]]?.v, B = tex[names[j]]?.v; if (!A) return; if (canvas.style.opacity === "0") canvas.style.opacity = 1; const m = B && j !== i ? st.at - i : 0;
    const idle = calm ? 0 : 1; st.mx += (st.tx + idle * .25 * Math.sin(T * .35) - st.mx) * k(.05); st.my += (st.ty + idle * .18 * Math.cos(T * .28) - st.my) * k(.05); st.fd += (st.tf - st.fd) * k(.045); if (st.hold == null) st.veil += (0 - st.veil) * .05;
    size(); { const f = place(A); if (fit === "ground" && f[2] > 1.05) { if (!calm) st.ph += ms / 1000 * .2; const to = st.hold ? clamp((st.hold[0] * f[2] - .5) / (f[2] - 1), 0, 1) : st.to ?? .5 + .5 * Math.sin(st.ph); st.pan += (to - st.pan) * k(st.to == null && !st.hold ? .02 : .09); } else st.pan = .5; } gl.viewport(0, 0, canvas.width, canvas.height); gl.disable(gl.BLEND); gl.useProgram(main.p); gl.bindVertexArray(quad); const u = main.u, fa = place(A), fb = place(B || A);
    [[A.i, "A"], [A.z, "ZA"], [(B || A).i, "B"], [(B || A).z, "ZB"]].forEach(([t, n], k) => { gl.activeTexture(gl.TEXTURE0 + k); gl.bindTexture(gl.TEXTURE_2D, t); gl.uniform1i(u[n], k); });
    gl.uniform2f(u.R, canvas.width, canvas.height); gl.uniform4f(u.FA, ...fa); gl.uniform4f(u.FB, ...fb); gl.uniform2f(u.P, st.mx, st.my); gl.uniform1f(u.T, T); gl.uniform1f(u.M, m); gl.uniform1f(u.K, st.dolly); gl.uniform1f(u.G, fade); gl.uniform1f(u.S, st.veil); gl.uniform1f(u.F, sm ? .5 : 1); gl.uniform1f(u.AM, st.amp); gl.uniform1f(u.FD, st.fd); gl.uniform3f(u.PA, ...paper); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    if (petals && !calm) { const N = m < .5 ? A : B, f = m < .5 ? fa : fb; gl.enable(gl.BLEND); gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.useProgram(pet.p); gl.bindVertexArray(pv); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, N.z); gl.uniform1i(pet.u.ZA, 0); gl.uniform1f(pet.u.T, T); gl.uniform2f(pet.u.R, canvas.width, canvas.height); gl.uniform2f(pet.u.P, st.mx, st.my); gl.uniform4f(pet.u.FA, ...f); gl.uniform1f(pet.u.FD, st.fd); gl.uniform1f(pet.u.V, (1 - st.veil) * st.petals * (1 - Math.min(1, 3 * Math.min(m, 1 - m)) * .6)); gl.drawArrays(gl.POINTS, 0, petals); }
  }
  const ready = get(names[0]).then(() => { requestAnimationFrame(frame); setTimeout(() => names.slice(1).reduce((p, n) => p.then(() => get(n)), Promise.resolve()), 300); });
  return { st, gl, get, place, ready, names, kick: () => requestAnimationFrame(frame), at: (x, y, n = Math.round(st.at)) => { const o = tex[names[n]]?.v; if (!o) return null; const f = place(o); return [f[0] + x * f[2], 1 - (f[1] + (1 - y) * f[3])]; } };
}
