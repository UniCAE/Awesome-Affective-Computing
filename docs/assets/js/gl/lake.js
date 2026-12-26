/* One lake under five skies. The point on the plane mixes the pictures and drives water, rain, lightning, light and wind. */
import { base, clamp } from "../core.js";
import { loop, calm, fit, step } from "../ui.js";
import { compile, picture, texture, small } from "./scene.js";
export const SKY = { source: [0, 0], excitement: [.66, .78], fear: [-.66, .74], sadness: [-.7, -.5], contentment: [.66, -.46] };
const VS = `#version 300 es
in vec2 a;out vec2 v;void main(){v=a*.5+.5;gl_Position=vec4(a,0.,1.);}`;
const FS = `#version 300 es
precision highp float;in vec2 v;out vec4 o;uniform sampler2D I[5];uniform sampler2D Z;uniform float W[5];uniform vec2 R,P;uniform float T,LT,BE;uniform vec4 F;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
vec3 mixed(vec2 p){vec3 c=vec3(0.);if(W[0]>.004)c+=W[0]*texture(I[0],p).rgb;if(W[1]>.004)c+=W[1]*texture(I[1],p).rgb;if(W[2]>.004)c+=W[2]*texture(I[2],p).rgb;if(W[3]>.004)c+=W[3]*texture(I[3],p).rgb;if(W[4]>.004)c+=W[4]*texture(I[4],p).rgb;return c;}
float rain(vec2 p,float s,float t){p*=vec2(s,s*.22);p.x+=p.y*.55;p.y+=t;vec2 i=floor(p),f=fract(p);float k=h(i);return step(.72,k)*smoothstep(.0,.04,f.x-.4)*smoothstep(.0,.04,.5-f.x)*smoothstep(0.,.5,f.y)*smoothstep(1.,.5,f.y);}
void main(){vec2 u=(v-F.xy)/F.zw;u.y=1.-u.y;float d=texture(Z,u).r;vec2 p=u+P*vec2(-.02,.01)*(d-.4);
float storm=W[2],sad=W[3],ex=W[1],ok=W[4];float shore=.612,wat=smoothstep(shore,shore+.02,p.y)*(1.-step(.92,p.x)*0.);
/* wind in the tree and the reeds, clouds that move */
float tree=smoothstep(.62,.05,p.y)*smoothstep(.52,.30,p.x)*step(.05,d);p.x+=tree*(.0016+.010*storm)*sin(T*(1.1+2.6*storm)+p.y*7.+n(p*9.)*3.)*(1.-p.y);
float sky=1.-smoothstep(.02,.07,d);p.x+=sky*(n(vec2(p.x*3.+T*.03,p.y*5.))-.5)*(.012+.05*storm);p.y+=sky*(n(vec2(p.x*4.,p.y*6.-T*.02))-.5)*(.008+.02*storm);
/* water: waves grow with the storm, reflections break */
float dep=clamp((p.y-shore)/(1.-shore),0.,1.);float amp=(.0016+.0045*sad*.5+.017*storm+.0035*ex)*(.25+dep)*wat;float wv=sin(p.y*230./(1.+dep*2.4)-T*2.2+n(vec2(p.x*12.,p.y*50.)+T*.4)*6.);p.x+=amp*wv;p.y+=amp*.7*sin(p.x*26.+T*1.7+n(vec2(p.x*7.,T*.5))*5.);
vec3 c=mixed(clamp(p,.002,.998));
/* rings of rain on the lake */
if(sad+storm>.05){vec2 g=vec2(u.x*26.,(u.y-shore)*60./(.5+dep*1.6));vec2 i=floor(g),f=fract(g)-.5;float k=h(i+floor(T*.9+h(i)*9.)),a=fract(T*.9+h(i)*9.),r=length(f);c+=wat*(sad+storm*.6)*step(.5,k)*.16*smoothstep(.05,.0,abs(r-a*.45))*(1.-a);
vec2 q=v*vec2(R.x/R.y,1.);float s=rain(q,34.,T*(5.+3.*storm))*.5+rain(q+3.7,20.,T*(4.+3.*storm))*.7+rain(q+9.1,12.,T*3.4)*.6;c+=s*.20*(sad+storm);}
/* lightning lights the hills and the water */
c*=1.+storm*LT*1.5*mix(.6,1.25,sky);c+=storm*LT*vec3(.10,.12,.17);
/* the sun walks over the water, windows and lamps breathe, fireworks flash with the beat */
float gl=pow(n(vec2(p.x*60.+T*1.3,p.y*130.-T*.6)),9.)*wat;c+=gl*(ok*vec3(1.6,1.05,.55)+W[0]*vec3(.9,.95,1.));
float lum=max(c.r,max(c.g,c.b));c+=ex*c*smoothstep(.55,.95,lum)*(.30*sin(T*3.+u.x*14.)+.25+BE*.9);c+=ok*vec3(.10,.055,.0)*n(vec2(u.x*5.-u.y*3.+T*.05,T*.07))*smoothstep(.8,.1,u.y);
c*=1.+BE*.05;
c+=(h(v*R+T)-.5)/200.;o=vec4(c,1.);}`;
export async function lake(cv, { onframe } = {}) {
  const gl = cv.getContext("webgl2", { alpha: true, antialias: false }); if (!gl) return null; cv.style.opacity = 0; cv.style.transition = "opacity .7s"; const { p, u } = compile(gl, VS, FS), K = Object.keys(SKY), im = await Promise.all([...K.map(k => picture(`${base}assets/img/lake-${k}.webp`)), picture(`${base}assets/img/lake-source-z.webp`)]);
  im.forEach((x, i) => texture(gl, x, { unit: i, mip: i < 5 })); gl.useProgram(p); gl.uniform1iv(u["I[0]"], [0, 1, 2, 3, 4]); gl.uniform1i(u.Z, 5); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW); const l = gl.getAttribLocation(p, "a"); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, 2, gl.FLOAT, false, 0, 0);
  const S = { p: [0, 0], q: [0, 0], beat: 0, w: [1, 0, 0, 0, 0], mx: 0, my: 0, tx: 0, ty: 0, flash: 0, next: 1.5 }; addEventListener("pointermove", e => { S.tx = e.clientX / innerWidth * 2 - 1; S.ty = e.clientY / innerHeight * 2 - 1; }, { passive: true });
  loop(cv, (t, dt) => {
    fit(cv, 1.5); S.q = S.q.map((v, i) => v + (S.p[i] - v) * step(.07, dt)); let s = 0; const w = K.map(k => { const d = (SKY[k][0] - S.q[0]) ** 2 + (SKY[k][1] - S.q[1]) ** 2, x = Math.exp(-d / .10); s += x; return x; }); S.w = w.map(x => x / s); S.mx += (S.tx - S.mx) * step(.05, dt); S.my += (S.ty - S.my) * step(.05, dt); S.beat *= Math.exp(-dt * 7);
    if (!calm && (S.next -= dt) < 0) { S.flash = 1; S.next = Math.random() < .35 ? .16 : 2.2 + Math.random() * 3.6; } S.flash *= Math.exp(-dt * 6);
    const A = cv.width / cv.height, r = 1.5; let fw = 1, fh = A / r; if (fh < 1) { fh = 1; fw = r / A; } gl.viewport(0, 0, cv.width, cv.height); gl.uniform4f(u.F, (1 - fw) / 2, fh > 1 ? (1 - fh) * .42 : 0, fw, fh); gl.uniform1fv(u["W[0]"], S.w); gl.uniform2f(u.R, cv.width, cv.height); gl.uniform2f(u.P, S.mx, S.my); gl.uniform1f(u.T, calm ? 0 : t); gl.uniform1f(u.LT, S.flash); gl.uniform1f(u.BE, S.beat); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); if (cv.style.opacity === "0") cv.style.opacity = 1; onframe?.(t, dt, S);
  }); return S;
}
