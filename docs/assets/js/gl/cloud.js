/* Pictures out of noise: every pixel is a point that starts at a random place and moves to where it belongs. */
import { base, clamp } from "../core.js";
import { loop, calm, fit, step } from "../ui.js";
import { compile, picture, texture } from "./scene.js";
const VS = `#version 300 es
precision highp float;in vec3 a;in vec4 s;uniform sampler2D A,B,Z;uniform float N,X,T,H,AR,ZO;uniform vec2 L;out vec3 c;out float al;
void main(){float d=texture(Z,a.xy).r;vec3 c0=texture(A,a.xy).rgb,c1=texture(B,a.xy).rgb;float x=smoothstep(0.,1.,clamp(X*1.7-s.w*.7,0.,1.));c=mix(c0,c1,x);
float n=clamp(N,0.,1.);float ab=1.-n*n;/* share of the signal that is left */
vec3 home=vec3(a.x-.5,.5-a.y,(max(d,.24)-.55)*.42);float r=sqrt(-2.*log(max(s.x,1e-4)))*.30,th=s.y*6.2832;vec3 noise=vec3(cos(th)*r*.78*AR,sin(th)*r,(s.z-.5)*.9);
float sw=n*(1.-n)*4.;noise.xy+=sw*.10*vec2(sin(T*.8+s.w*20.+a.y*8.),cos(T*.7+s.z*20.+a.x*8.));noise+=.02*vec3(sin(T*.6+s.w*50.),cos(T*.5+s.z*50.),0.);
vec3 p=home*sqrt(ab)+noise*sqrt(1.-ab)*1.15;vec2 l=L*mix(.22,1.,smoothstep(0.,.5,n));float cy=cos(l.x),sy=sin(l.x),cx=cos(l.y),sx=sin(l.y);p.z+=.05;p.xz=mat2(cy,sy,-sy,cy)*p.xz;p.yz=mat2(cx,-sx,sx,cx)*p.yz;p.z-=.05;float w=1.-p.z/2.4;
gl_Position=vec4(p.x*2.*ZO/AR/w,p.y*2.*ZO/w-ZO*.15,0.,1.);float lo=min(c.r,min(c.g,c.b)),bg=(1.-smoothstep(.895,.96,lo))*smoothstep(.10,.17,a.x)*smoothstep(.90,.83,a.x);al=bg*mix(1.,.62,n);float g=dot(c,vec3(.3,.6,.1));c=mix(c,mix(vec3(g),vec3(.42,.46,.52),.35),n*.72);gl_PointSize=H*a.z*(mix(2.05+s.z*.4,1.15+s.z*.5,n)+1.15*smoothstep(0.,.05,n)*(1.-n)*(1.-n))/w;if(bg<.02)gl_Position=vec4(9.,9.,0.,1.);}`;
const FS = `#version 300 es
precision highp float;in vec3 c;in float al;out vec4 o;void main(){vec2 p=gl_PointCoord*2.-1.;float r=dot(p,p);if(r>1.)discard;float e=al*(1.-smoothstep(.6,1.,r));o=vec4(c*e,e);}`;
export async function cloud(cv, names) {
  const gl = cv.getContext("webgl2", { alpha: true, premultipliedAlpha: true, antialias: false }); if (!gl) return null; const { p, u } = compile(gl, VS, FS), a = [], s = [], P = innerWidth < 760 ? 1.45 : 1; const add = (x0, x1, y0, y1, q, skip) => { for (let y = y0; y < y1; y += q) for (let x = x0; x < x1; x += q) { const X = x + (.2 + .6 * Math.random()) * q, Y = y + (.2 + .6 * Math.random()) * q; if (skip && X > .3 && X < .7 && Y > .1 && Y < .64) continue; a.push(X, Y, q); s.push(Math.random(), Math.random(), Math.random(), Math.random()); } }; add(.09, .91, 0, .94, .0036 * P, true); add(.3, .7, .1, .64, .0019 * P);
  gl.useProgram(p); gl.bindVertexArray(gl.createVertexArray()); for (const [n, d, k] of [["a", a, 3], ["s", s, 4]]) { gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(d), gl.STATIC_DRAW); const l = gl.getAttribLocation(p, n); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, k, gl.FLOAT, false, 0, 0); }
  const tex = {}, get = async n => (tex[n] ??= texture(gl, await picture(`${base}assets/img/${n}.webp`), { unit: 5 })); await get(names[0]); texture(gl, await picture(`${base}assets/img/user-z.webp`), { unit: 2, mip: false }); gl.uniform1i(u.A, 0); gl.uniform1i(u.B, 1); gl.uniform1i(u.Z, 2);
  const S = { n: 1, tn: 1, a: names[0], b: names[0], x: 1, lx: 0, ly: 0, tx: 0, ty: 0, speed: .06 }; S.to = async n => { await get(n); S.a = S.b; S.b = n; S.x = 0; }; S.load = () => names.forEach(get);
  addEventListener("pointermove", e => { const r = cv.getBoundingClientRect(); S.tx = clamp((e.clientX - r.left) / r.width - .5, -.6, .6) * .7; S.ty = clamp((e.clientY - r.top) / r.height - .5, -.6, .6) * .35; }, { passive: true });
  loop(cv, (t, dt) => { fit(cv, 1.6); const w = cv.width, h = cv.height; S.n += (S.tn - S.n) * step(S.speed, dt); S.x = Math.min(1, S.x + dt * .8); S.lx += (S.tx - S.lx) * step(.06, dt); S.ly += (S.ty - S.ly) * step(.06, dt); gl.viewport(0, 0, w, h); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); [[S.a, 0], [S.b, 1]].forEach(([n, k]) => { gl.activeTexture(gl.TEXTURE0 + k); gl.bindTexture(gl.TEXTURE_2D, tex[n]); }); const zo = Math.min(1.22, w / h * 1.05); gl.uniform1f(u.N, S.n); gl.uniform1f(u.X, S.x); gl.uniform1f(u.T, calm ? 0 : t); gl.uniform1f(u.H, h * zo); gl.uniform1f(u.AR, w / h); gl.uniform1f(u.ZO, zo); gl.uniform2f(u.L, S.lx, S.ly); gl.drawArrays(gl.POINTS, 0, a.length / 3); S.onframe?.(t); });
  return S;
}
