/* Three strands of points (words, tone, pauses) run from one person to the other; a gate that does not pass a strand lets it fall. */
import { loop, calm, fit, step } from "../ui.js";
import { compile } from "./scene.js";
const VS = `#version 300 es
precision highp float;in vec4 a;uniform float T,H,AR,PU,EN;uniform vec3 G;uniform vec3 K0,K1,K2;uniform vec2 X;uniform vec3 C[3];out vec3 c;out float al;
float hs(float n){return fract(sin(n*91.7)*43758.5);}
void main(){int k=int(a.x);float fk=float(k),s=a.y,r=a.z,q=a.w;float t=fract(s+T*(.055+.018*q));float x=mix(X.x,X.y,t);
float ph=x*7.2+T*.55+fk*2.0944,w=smoothstep(X.x,X.x+.16,x)*(1.-smoothstep(X.y-.16,X.y,x));float env=mix(.05,.150,w);
vec2 p=vec2(x,sin(ph)*env*(.8+.2*sin(x*3.+T*.3)));float dz=cos(ph);float th=q*6.2832,rad=sqrt(hs(r*77.+q))*(.030+.016*w);p+=vec2(cos(th)*rad*.5,sin(th)*rad);p.y+=.012*sin(x*24.+T*2.+q*9.);
vec3 K=k==0?K0:k==1?K1:K2;float lost=9.;if(r>=K.x)lost=G.x;else if(r>=K.y)lost=G.y;else if(r>=K.z)lost=G.z;
al=mix(.40,.95,.5+.5*dz)*smoothstep(X.x,X.x+.055,x)*(1.-smoothstep(X.y-.055,X.y,x));float d=x-lost;float sz=.0052+.0040*hs(q*31.+r);
if(d>0.){float e=d*5.;p.x=lost+d*.45+(hs(s*13.)-.5)*e*.05;p.y-=e*e*(.10+.10*hs(s*7.));p.y+=.03*e*(hs(r*3.)-.5);al*=exp(-e*1.25);}
al*=smoothstep(-.5,-.30,p.y);float pu=EN*exp(-pow((x-PU)*9.,2.));sz*=1.+pu*.9;c=mix(C[k],vec3(1.),.10*(1.-dz));al=min(1.,al*(1.+pu*.6));
gl_Position=vec4(p.x*2.-1.,p.y*2.,0.,1.);gl_PointSize=H*sz*(1.+.35*dz);}`;
const FS = `#version 300 es
precision highp float;in vec3 c;in float al;out vec4 o;void main(){vec2 p=gl_PointCoord*2.-1.;float r=dot(p,p);if(r>1.)discard;float e=al*(1.-smoothstep(.35,1.,r));vec3 q=mix(c,vec3(1.),.35*(1.-smoothstep(0.,.5,length(p-vec2(-.3,-.3)))));o=vec4(q*e,e);}`;
export function flow(cv, { gates = [.36, .5, .64], from = .205, to = .797 } = {}) {
  const gl = cv.getContext("webgl2", { alpha: true, premultipliedAlpha: true, antialias: false }); if (!gl) return null; const { p, u } = compile(gl, VS, FS), N = innerWidth < 760 ? 5000 : 13000, D = new Float32Array(N * 4); for (let i = 0; i < N; i++) D.set([i % 3, Math.random(), Math.random(), Math.random()], i * 4);
  gl.useProgram(p); gl.bindVertexArray(gl.createVertexArray()); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, D, gl.STATIC_DRAW); const l = gl.getAttribLocation(p, "a"); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, 4, gl.FLOAT, false, 0, 0);
  const S = { keep: [[1, 1, 1], [1, 1, 1], [1, 1, 1]], now: [[1, 1, 1], [1, 1, 1], [1, 1, 1]], pulse: -1, en: 0, ten: 0 };
  loop(cv, (t, dt) => { fit(cv, 1.6); const w = cv.width, h = cv.height; S.now = S.now.map((r, i) => r.map((v, j) => v + (S.keep[i][j] - v) * step(.06, dt))); S.en += (S.ten - S.en) * step(.1, dt); gl.viewport(0, 0, w, h); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.uniform1f(u.T, calm ? 40 : t + 40); gl.uniform1f(u.H, Math.min(h, w * .6)); gl.uniform1f(u.AR, w / h); gl.uniform3f(u.G, ...gates); gl.uniform2f(u.X, from, to); gl.uniform1f(u.PU, S.pulse); gl.uniform1f(u.EN, S.en); [u.K0, u.K1, u.K2].forEach((q, i) => gl.uniform3f(q, ...S.now[i].map(v => v >= .99 ? 2 : v))); gl.uniform3fv(u["C[0]"], [.80, .52, .05, .15, .37, .66, .30, .47, .19]); gl.drawArrays(gl.POINTS, 0, N); });
  return S;
}
