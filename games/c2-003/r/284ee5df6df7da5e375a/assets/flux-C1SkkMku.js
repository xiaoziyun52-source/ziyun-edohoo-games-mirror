import"./engine-DFsdP8Y5.js";import{U as c,g as y}from"./index-D0yAR6NI.js";import{Y as w,ar as v,L as C,a8 as z,H as b,d as k,aH as H,a4 as u,a7 as q,aD as R,Z as T,u as F}from"./geometry-CZJYVQ7R.js";const L=`precision highp float;
precision highp int;
uniform float time;
uniform vec4 wave;
uniform int fluxCells,fluxGuard;
flat out vec4 chroma;
flat out vec3 packet;

const float span=7.5;
const float tau=6.28318530718;

// Periodic gravity waves. Evaluate the water height, gradient and curvature
// together, before bending the short trains around the larger currents.
// Integer wave numbers make the duplicate rim agree with the centre.
void train(vec2 p,float t,vec4 x,vec4 z,vec4 amplitude,vec4 phase,
    inout float height,inout vec2 slope,inout vec3 hessian){
  x*=tau/span;
  z*=tau/span;
  vec4 frequency=sqrt(9.81*sqrt(x*x+z*z));
  vec4 a=p.x*x+p.y*z-frequency*t+phase;
  vec4 h=amplitude*sin(a),d=amplitude*cos(a);
  height+=dot(h,vec4(1.));
  slope+=vec2(dot(d,x),dot(d,z));
  hessian-=vec3(dot(h,x*x),dot(h,x*z),dot(h,z*z));
}

vec2 land(vec3 sun,vec3 normal,float index){
  vec3 ray=refract(-sun,normal,1./index);
  return ray.xz/(-ray.y);
}

void main(){
  int side=fluxCells+2*fluxGuard;
  ivec2 cell=ivec2(gl_VertexID%side,gl_VertexID/side)-fluxGuard;
  vec2 origin=(vec2(cell)+.5)/float(fluxCells);
  vec2 wrapped=vec2(cell)-floor(origin)*float(fluxCells);
  vec2 p=(wrapped+.5)*(span/float(fluxCells));
  float t=.72*time;
  float surge=.84*wave.y+.16*wave.z;
  vec2 flow=vec2(.135,.099);
  vec2 k=vec2(2.,3.)*(tau/span);
  vec2 drift=k*p.yx+t*vec2(.61,-.73);
  vec2 shift=flow*sin(drift),shear=k*flow*cos(drift);
  p+=shift;
  float h=0.;
  vec2 g=vec2(0.);
  vec3 H=vec3(0.);
  float chop=1.+.28*surge;
  train(p,t,vec4(2,-1,4,-5),vec4(1,2,-2,-1),
    vec4(.012,.009,.005,.003)*(1.+.9*surge),vec4(.2,2.22,1.68,4.1),h,g,H);
  train(p,t,vec4(9,-7,3,-12),vec4(-3,8,11,-6),
    vec4(.0035,.0032,.0033,.0025)*chop,vec4(.3,3.15,1.6,5.35),h,g,H);
  train(p,t,vec4(14,4,-14,-17),vec4(8,-16,13,-13),
    vec4(.0018,.0017,.00125,.00125)*chop,vec4(.1,.4,2.4,3.8),h,g,H);
  train(p,t,vec4(19,-7,21,-24),vec4(-2,23,-19,-7),
    vec4(.0008,.0006,.00052,.00055)*chop,vec4(1.7,4.3,.3,2.1),h,g,H);

  // Recover the derivatives in the original chart. A diverging bundle
  // must spread over a larger area than one that is going into a fold.
  vec2 slope=g+shear.yx*g.yx;
  vec2 diag=H.xz+2.*shear.yx*H.y+shear.yx*shear.yx*H.zx-(k*k*shift*g).yx;
  float mixed=dot(shear,H.xz)+(1.+shear.x*shear.y)*H.y;
  float curvature=.5*(diag.x+diag.y+length(vec2(diag.x-diag.y,2.*mixed)));
  float radius=2.15+clamp(1.69*(curvature-.08),0.,3.6);

  vec3 sun=normalize(vec3(.145,.95,-.616));
  vec3 n=normalize(vec3(-slope.x,1.,-slope.y));
  vec2 flatBeam=land(sun,vec3(0.,1.,0.),1.333);
  vec2 green=land(sun,n,1.333);
  float depth=2.5+h;
  vec2 hit=depth*green-2.5*flatBeam;
  // Retain the chromatic separation of the central beam as well as
  // the slightly different bending of each ray by the moving surface.
  chroma=(vec4(land(sun,n,1.331),land(sun,n,1.338))-green.xyxy)
    *(depth*2.*float(fluxCells)/span);
  float power=1.-dot(slope,sun.xz)/sun.y;
  float diameter=2.*(radius+1.25);
  packet=vec3(radius,diameter,4.*power/(radius*radius*radius*radius));
  gl_Position=vec4(2.*(origin+hit/span)-1.,0.,1.);
  gl_PointSize=diameter;
}
`,_=`precision highp float;
flat in vec4 chroma;
flat in vec3 packet;
out vec4 light;

// Integral of a triangular beam profile over a whole receiver pixel.
// This partition of unity keeps even a moving subpixel fold continuous.
// Its 1D integral is radius². The vertex divides by that on both axes.
vec3 footprint(vec3 d){
  vec3 q=.5-abs(d);
  vec3 a=max(vec3(0.),packet.x+q);
  vec3 b=max(vec3(0.),packet.x+q-1.);
  vec3 c=max(vec3(0.),q);
  return .5*(a*a-b*b)-c*c;
}
void main(){
  vec2 d=(vec2(gl_PointCoord.x,1.-gl_PointCoord.y)-.5)*packet.y;
  vec3 x=footprint(d.x-vec3(chroma.x,0.,chroma.z));
  vec3 y=footprint(d.y-vec3(chroma.y,0.,chroma.w));
  light=vec4(packet.z*x*y,0.);
}
`;function I(t,d){const n=d?128:224,s=16,a=new w(2*n,2*n,{type:b,depthBuffer:!1,generateMipmaps:!0,minFilter:z,magFilter:C,wrapS:v,wrapT:v});a.texture.name="La Renverse · caustiques",a.mipLevels=5,t.poolFlux=c(a.texture);const r=new k;r.setDrawRange(0,(n+s*2)**2);const i=y(L,_,{time:t.time,wave:t.wave,fluxCells:c(n),fluxGuard:c(s)},{depthTest:!1,depthWrite:!1,transparent:!0,blending:q,blendSrc:u,blendDst:u,blendEquation:H});i.name="La Renverse · dispersion solaire";const o=new R(r,i),p=new T,l=new F;o.frustumCulled=!1;function h(e,D){const g=e.getRenderTarget(),x=e.autoClear,m=e.getClearAlpha();e.getClearColor(l);try{e.autoClear=!0,e.setClearColor(0,0),e.setRenderTarget(a),e.render(o,p)}finally{e.setRenderTarget(g),e.setClearColor(l,m),e.autoClear=x}}function f(){r.dispose(),i.dispose(),a.dispose()}return{draw:h,dispose:f,passes:[[a,[o]]]}}export{I as c};
