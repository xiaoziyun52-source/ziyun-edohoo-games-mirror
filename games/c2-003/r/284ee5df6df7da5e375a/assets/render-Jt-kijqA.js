import{U as f,g as te,bY as Xe,t as Ce,f as Ve,aq as ot,ck as Ze,n as rt,S as it,z as st,G as lt,cl as Be}from"./index-D0yAR6NI.js";import{Q as Me,a2 as Re,k as ct}from"./span-transfer-BzAndOBH.js";import{d as Ie,f as dt,s as ht,l as pt,b as Ne,r as ft}from"./culling-B7HDiCsq.js";import{a as vt}from"./patina-B5XSxNkt.js";import"./engine-DFsdP8Y5.js";import{V as xe,S as mt}from"./pool-ZTXhR53_.js";import{aa as ut,c as He,au as xt,L as gt,aB as _e,e as bt,a4 as yt,a5 as wt,ax as zt,ay as kt,a7 as qt,o as se,g as $e,a as Se,t as he,a8 as Je,ar as St,P as Pt,I as Ft,aC as Tt,aw as ze,R as Lt,H as jt,aF as Pe,Y as Ct,_ as Vt,ab as Dt,$ as At,aA as Bt,V as J,m as Mt}from"./geometry-CZJYVQ7R.js";import{ao as H,cz as O,y as ge,z as be,c$ as Rt,d0 as Qe,d1 as It,d2 as Nt,d3 as Fe,d4 as Et,d5 as Ee,d6 as Wt,A as Ut,d7 as We,aC as Kt,aK as Ot,am as Yt,d8 as Gt}from"./acoustics-CyDpeWb4.js";import"./site-shared-DwFQKxTe.js";import"./cloth-streams-fkESUnsf.js";import"./iris-DgaEgb03.js";import"./teaching-Cpmkl0eW.js";import"./load-B2_HSQfE.js";import"./batch-FMbbXnBS.js";import"./lobby-kit-B05dLGNK.js";import"./textiles-C-hr_vtY.js";const et=[194,40,194],De=[1024,2048],Xt=et.reduce((a,l)=>a*l,4),Zt=2*De[0]*De[1];async function Ht(a){return fetch("./"+"bains/irradiance.bin",{signal:a})}async function _t(a){const l=await Ht(a);if(xe(a),!l.ok)throw Error("Missing Les Bains Infinis light field");if(a&&typeof Worker<"u"){const t=await l.blob();xe(a);let e;try{e=await mt(()=>new Worker(new URL(""+new URL("fields.worker-KVivpV5C.js",import.meta.url).href,import.meta.url),{type:"module"}),{file:"ambient",blob:t},a)}catch{return xe(a),Me(await Re(new Response(t),"Les Bains Infinis"))}if(e.error)throw Error(e.error);return e.data}return Me(await Re(l,"Les Bains Infinis"))}function Ue(a,l){return a.name="Les Bains Infinis · "+l,a.magFilter=a.minFilter=gt,a.onUpdate=t=>{const{width:e,height:n,depth:s}=t.image;t.image={width:e,height:n,depth:s},t.onUpdate=null},a.needsUpdate=!0,f(a)}async function $t(a,l,t){xe(l);const e=await _t(l);xe(l);const n=64+Xt;if(e.length!==n+Zt)throw Error("Incorrect Les Bains Infinis light field size");const s=new ut(e.subarray(64,n),...et),r=new He(e.subarray(n),...De,xt);return{uniforms:{bathVolume:Ue(s,"lumière indirecte"),bathContacts:Ue(r,"contacts")},dispose(){s.dispose(),r.dispose()}}}const ue=6.72,ke=2*Math.PI,Jt=[Qe,It],Ke=[[2,2,4.9],[-1,-3,3.98],[4,-1,3.07],[-5,2,2.5],[3,5,1.96],[-5,-6,1.51],[8,2,1.14],[-8,6,1.12],[5,-10,.93],[-2,12,.87],[-11,-7,.71],[12,8,.64],[-15,3,.57],[16,-6,.48],[4,18,.51],[-16,11,.44],[-9,-19,.41],[22,4,.34],[13,-20,.32],[-22,16,.26],[25,15,.24],[-8,30,.24],[-33,-7,.19],[29,-23,.17],[13,39,.134],[-40,17,.122],[40,27,.112],[-25,-45,.09],[12,-54,.082],[-56,21,.069],[55,32,.062],[-39,59,.051]].map(([a,l,t],e)=>{const n=ke*Math.hypot(a,l)/ue;return[ke*a/ue,ke*l/ue,.001*t,Math.sqrt(9.81*n+73e-6*n**3),e*2.186+.813*e*e]});function Qt(a,l){for(let t=0;t<Ke.length;t++){const[e,n,s,r,c]=Ke[t],w=t*4;a[w]=e,a[w+1]=n,a[w+2]=(c-l*r)%ke,a[w+3]=s}}function ea(){const a=new Float32Array(48),l=new Float32Array(8),t=new Float32Array(4),e=new Float32Array(4),n=[];let s=0,r=0,c=0;function w(d){s=d,n.length=0}function y(d,p,g,v){v<.013||(n.length===10&&n.shift(),n.push([d-ge,p-be,g,v]))}function B(d,p,g,v,h,o){const b=o.bainsTime??s;if(d==="stroke"){const m=o.body.stroke,L=Math.sin(o.body.yaw),S=Math.cos(o.body.yaw),M=.29+.19*m.forward,j=m.paired?.165:.22,V=p.x-M*L,G=p.z-M*S,I=o.swim?H-o.swim.eye:o.waterDepth,R=g*(1-O(.025,.55,I))*(m.paired?.21:.35);m.paired?(y(V-j*S,G+j*L,b,R),y(V+j*S,G-j*L,b,R)):y(V+h*j*S,G-h*j*L,b,R);return}const i={splash:.93,pull:.47,exit:.53,under:.42,emerge:.51}[d];i&&y(p.x,p.z,b,i*g)}function C(d,p,g,v,h){p<H+.018&&p>H-.4&&y(d,g,s,.16*Math.min(2,h))}function q(d,p,g,v){const h=r++*4,o=v<0?.36+.69*g:1.04+1.18*g;a[h]=d,a[h+1]=p,a[h+2]=g,a[h+3]=v,t[0]=Math.min(t[0],d-o),t[1]=Math.min(t[1],p-o),t[2]=Math.max(t[2],d+o),t[3]=Math.max(t[3],p+o)}function T(d,p,g,v){const h=4*c++;l[h]=d,l[h+1]=p,l[h+2]=g,l[h+3]=v}function u(d,p){if(d<s&&w(d),s=d,r=c=0,t[0]=t[1]=1e4,t[2]=t[3]=-1e4,e.fill(0),p?.swim){const{swim:v,position:h,vx:o,vz:b}=p,i=O(-.51,.02,v.eye-H)*(1-O(.27,.75,v.eye-H));e[0]=h.x-ge,e[1]=h.z-be,e[2]=o*i,e[3]=b*i}const g=d%144;for(const[v,h,o,b]of Rt){const i=g-v;i>=0&&i<2.86&&q(h,o,i,-b),i>=-1.11&&i<.41&&T(h,o,i,b)}for(const[v,h,o,b]of Jt){const i=g-v;i>=0&&i<4.2&&q(h,o,i,b),i>=0&&i<.47&&T(h,o,i,-b)}for(let v=n.length-1;v>=0;v--){const[h,o,b,i]=n[v],m=d-b;if(m>=4.2){n.splice(v,1);continue}m>=0&&q(h,o,m,i)}return{count:r,beads:c}}return{hits:a,bounds:t,fall:l,swimmer:e,update:u,bodyEvent:B,step:C,seek:w}}const ta=`
precision highp float;
in vec3 position;
uniform vec4 waveDrops[2];
uniform mat4 viewMatrix,projectionMatrix;
uniform vec2 pointViewport;
out vec2 uv;
out vec3 toEye;
flat out float cover;
void main(){
  gl_Position=vec4(3.,3.,1.,1.);
  int id=gl_InstanceID%24;
  vec4 hit=waveDrops[gl_InstanceID/24];
  float t=hit.z;
  vec3 p=vec3(hit.x,-.11,hit.y);
  // Both courts throw up the same small crown, down to the last bead.
  bool crown=hit.w<0.;
  float seed=float(id)+(crown?5.36:9.41*hit.x+4.83*hit.y);
  vec3 r=fract(seed*vec3(.754878,.56984,.4311));
  float radius,stretch;
  if(crown){
    t-=.034*r.x*r.x;
    if(t<0.)return;
    float a=seed*2.399963;
    float rise=(.72+1.38*r.z)*abs(hit.w);
    p.y+=t*(rise-4.905*t);
    if(p.y<-.11)return;
    p.xz+=vec2(cos(a),sin(a))*(.084+t*(.24+1.03*r.y));
    radius=.0026+.0034*r.x;
    stretch=1.+.42*abs(rise-9.81*t);
  }else if(id<5){
    // The ligament below a leaking joint breaks into successively
    // smaller beads. Its tail is still in the air as the crown opens.
    t-=(.014+.0026*r.x)*float(id);
    if(t>0.)return;
    p.y-=t*(8.61+.28*t);
    radius=(id==0?.0032:.00126+.00071*r.y)*(.58+.42*hit.w);
    stretch=1.+(.009+.012*r.z)/radius;
  }else{
    t-=.063*r.x*r.x;
    if(t<0.)return;
    float a=seed*2.399963;
    float rise=(.44+1.23*r.z)*(.6+.4*hit.w);
    p.y+=t*(rise-4.905*t);
    if(p.y<-.11)return;
    p.xz+=vec2(cos(a),sin(a))*t*(.09+.59*r.y);
    radius=.0011+.00197*r.x;
    stretch=1.+.38*abs(rise-9.81*t);
  }
  vec4 camera=viewMatrix*vec4(p,1.);
  if(camera.z>-.06)return;
  float pixel=-2.*camera.z/(projectionMatrix[1].y*pointViewport.y);
  float extent=max(1.02*pixel,radius);
  cover=clamp(radius/extent,0.,1.)*smoothstep(-1.11,-.94,t);
  uv=position.xy;
  toEye=-camera.xyz;
  vec2 up=viewMatrix[1].xy;
  camera.xy+=extent*uv+radius*up*dot(up,uv)*(stretch-1.);
  gl_Position=projectionMatrix*camera;
}
`,aa=`
precision highp float;
in vec2 uv;
in vec3 toEye;
flat in float cover;
uniform mat4 viewMatrix;
uniform vec3 sunDir,sunRadiance;
uniform float night;
uniform sampler2D opaqueColor;
out vec4 result;
void main(){
  float r2=dot(uv,uv);
  if(r2>=1.)discard;
  vec3 n=vec3(uv,sqrt(1.-r2));
  vec3 ray=reflect(-normalize(toEye),n);
  vec2 screen=gl_FragCoord.xy/vec2(textureSize(opaqueColor,0));
  vec3 backdrop=textureLod(opaqueColor,clamp(screen-.096*n.xy,.001,.999),0.).rgb;
  float spark=pow(max(0.,dot(ray,mat3(viewMatrix)*sunDir)),63.);
  float edge=smoothstep(.26,.86,r2);
  float sky=max(.0,dot(ray,viewMatrix[1].xyz));
  vec3 lamp=mix(vec3(1.73,1.66,1.42),vec3(.69,.86,.78),night);
  vec3 color=backdrop*.67+lamp*(.116+.39*edge+1.84*sky*sky)+sunRadiance*spark;
  result=vec4(color,cover*(1.-smoothstep(.76,1.,r2)));
}
`;function na(a){const l=new _e;l.setAttribute("position",new bt([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),l.setIndex([0,1,2,0,2,3]),l.instanceCount=0;const t=te(ta,aa,a,{side:se,transparent:!0,forceSinglePass:!0,depthWrite:!1,blending:qt,blendSrc:kt,blendDst:zt,blendSrcAlpha:wt,blendDstAlpha:yt});t.name="Les Bains · gouttes";const e=new $e(l,t);return e.frustumCulled=e.visible=!1,e}const{abs:ie,atan2:oa,cos:ae,exp:qe,hypot:X,max:ee,min:Te,sin:le,sqrt:tt}=Math,Ae=.364,ra=.037;function ia(a){const l=[];for(const t of[0,1])for(let e=0;e<a.length;e+=4){const n=a[e],s=a[e+1],r=X(n,s),c=t?1.493*(.8*n+.6*s):n,w=t?1.493*(.8*s-.6*n):s,y=X(c,w),B=t?ue*(.31*n+.402*s):0,C=t?ue*(.0053*n-.0046*s):0,q=tt(9.81*r+73e-6*r**3)-C;let T=0,u=0;for(let v=0;v<48;v++){const h=ae(Xe*v/48),o=y*Ae*h;T+=ae(o)/48,u+=h*le(o)/(24*Ae)}const d=q/14.3,p=oa(1.48*d,1-d*d),g=(t?.318:1)*a[e+3]*qe(-.0012*y*y)/X(1-d*d,1.48*d);l.push({i:e+2,x:c,z:w,rate:C,phase:B+p,h:g*T,s:g*u/y})}return l}const me=Xe/144;function sa(a,l){const t=me*a,e=ae(t),n=le(t),s=me*(a-Qe[0]),r=ee(0,ae(s)),c=r*r*r,w=-3*r*r*le(s);l.x=1.77+1.69*e+.73*n+.09*le(3*t-1.6)-2.69*c,l.z=1.78+1.27*e+1.29*n+.18*le(2*t-2)+1.78*c,l.vx=me*(-1.69*n+.73*e+.27*ae(3*t-1.6)-2.69*w),l.vz=me*(-1.27*n+1.29*e+.36*ae(2*t-2)+1.78*w)}const we=Et-.555;function la(){const a=new Se,l=new he,t={},e=new Float32Array(4);let n,s,r,c,w,y,B,C,q,T,u,d,p;function g(){n=s=r=c=w=y=B=C=q=T=0,p=0,u=NaN}g();function v(i,m,L){let S=t.x+n-i,M=t.z+s-m;const j=X(S,M);if(j>=L)return;j<1e-4?(S=0,M=1):(S/=j,M/=j),n+=S*(L-j),s+=M*(L-j);const V=ee(0,-S*(r+t.vx)-M*(c+t.vz))*1.29;r+=S*V,c+=M*V}function h(){const i=t.x+n,m=t.z+s;ie(i)>we&&(n=Math.sign(i)*we-t.x,i*(r+t.vx)>0&&(r=-.31*(r+t.vx)-t.vx)),ie(m)>we&&(s=Math.sign(m)*we-t.z,m*(c+t.vz)>0&&(c=-.31*(c+t.vz)-t.vz))}function o(i,m,L,S,M,j,V){const G=qe(-i*(.557+.42*X(r,c)));r=(r-.022*n*i)*G,c=(c-.022*s*i)*G;let I=t.x+n,R=t.z+s;if(L>0){const x=m[0]+V*(e[0]-m[0]),P=m[1]+V*(e[1]-m[1]),A=m[2]+V*(e[2]-m[2]),Y=m[3]+V*(e[3]-m[3]);let z=I-x,F=R-P;const E=X(z,F),U=.79*tt(L);if(E<1.78){E<.001&&(z=A||.3,F=Y||.45),ie(I)>6.99&&I*z>0&&ie(F)<.35&&(F+=R>0?-.44:.44),ie(R)>6.99&&R*F>0&&ie(z)<.35&&(z+=I>0?-.44:.44);const ne=1/X(z,F);z*=ne,F*=ne;const oe=ee(0,(A-r-t.vx)*z+(Y-c-t.vz)*F),ce=L*(1-O(.62,1.78,E));if(r+=ce*i*(.49*A+.74*oe*z),c+=ce*i*(.49*Y+.74*oe*F),E<U){const _=Te(1.43,.88*oe+.92*(U-E));n+=(U-E)*z,s+=(U-E)*F,r+=_*z,c+=_*F,y+=.63*_*(z*Y-F*A),q+=.31*_*z,T+=.31*_*F}}}for(let x=0;x<M*4;x+=4){const P=S[x+3],A=S[x+2]-j;if(P<=0||A<=0||A>2.65)continue;const Y=I-S[x],z=R-S[x+1],F=X(Y,z),E=F-Ae-.079-.61*A;if(ie(E)>.82)continue;const U=i*P*O(0,.075,A)*qe(-9*E*E-1.6*A)/ee(.16,F);r+=.74*U*Y,c+=.74*U*z,q+=1.38*U*Y,T+=1.38*U*z}const Q=1/ee(1,X(r,c)/2.25);r*=Q,c*=Q,n+=r*i,s+=c*i,h(),I=t.x+n,R=t.z+s;const pe=ee(-.145,Te(.145,(I+2.55)*.98979+(R-2.8)*.14251));if(v(-2.55+pe*.98979,2.8+pe*.14251,.602),ie(I)>7.1)for(const x of Nt){const P=x.x+x.side*Fe.wet;v(P,x.z-Fe.halfWidth,.572),v(P,x.z+Fe.halfWidth,.572)}y=ee(-2.4,Te(2.4,y))*qe(-.93*i),w+=y*i,q-=(72*B+7.6*q)*i,T-=(72*C+7.6*T)*i,B+=q*i,C+=T*i}function b(i,m,L,S,M){if(i===u)return;(i<u||i-u>.5)&&g();const j=Number.isFinite(u)?i-u:0,V=ee(1,Math.ceil(j*120-1e-8)),G=j/V,I=M?.swim?.eye,R=I===void 0?0:O(-.51,.02,I-H)*(1-O(.27,.75,I-H)),{swimmer:Q,hits:pe}=L,x=p>0&&R>0&&j>0&&X(Q[0]-e[0],Q[1]-e[1])<2;for(let D=0;D<V;D++){const Z=(V-D-1)*G,$=x?Z/j:0;sa(i-Z,t),o(G,Q,R+$*(p-R),pe,S,Z,$)}e.set(Q),p=R,u=i;const P=t.x+n,A=t.z+s;l.set(P,A,t.vx+r,t.vz+c);let Y=H+ra,z=B,F=C;d??=ia(m);for(const D of d){const Z=m[D.i]+D.phase+D.rate*i+D.x*P+D.z*A;Y+=le(Z)*D.h;const $=ae(Z)*D.s;z+=D.x*$,F+=D.z*$}const E=.371+.256*le(me*i)+.083*ae(2*me*i)+w,U=ae(E),ne=le(E);z-=.009*U,F+=.009*ne;const oe=1/ee(1,X(z,F)/.141);z*=oe,F*=oe;const ce=z*U-F*ne,_=1/X(1,ce),de=1/X(1,z,F),k=U*_,K=ce*_,N=-ne*_,W=-z*de,fe=-F*de;a.set(k,W,K*fe-N*de,P,K,de,N*W-k*fe,Y,N,fe,k*de-K*W,A,0,0,0,1)}return{pose:a,contact:l,update:b,seek:g}}const ca=`precision highp float;
in vec2 uv;
out vec4 field;
uniform vec4 bathModes[32];
uniform float bathSpan;
void main(){
  vec3 surface=vec3(0.);
  vec2 p=uv*bathSpan;
  for(int i=0;i<32;i++){
    vec4 mode=bathModes[i];
    float phase=dot(mode.xy,p)+mode.z;
    surface+=mode.w*vec3(mode.xy*cos(phase),sin(phase));
  }
  // The fourth channel is a second moment. Each downsample conserves
  // unresolved slope energy for the highlight filter.
  field=vec4(surface,dot(surface.xy,surface.xy));
}
`,Oe=`uniform float time,bathSpan;
uniform vec3 eye;
uniform sampler2D bathField;
uniform int waveCount;
uniform vec4 waveBounds,waveHits[12],waveSwimmer;
const float bathLevel=-.11;
const mat2 waveTurn=mat2(.8,.6,-.6,.8);
vec2 bathUV(vec2 local,vec2 world){
  return (local+.147*(world-local))/bathSpan;
}
vec2 bathCross(vec2 uv){
  return waveTurn*uv*1.493+vec2(.31,.402)+vec2(.0053,-.0046)*time;
}
float corkBob(){
  return .009*sin(time*2.9)+.005*sin(time*5.7);
}
// Pressure in front of the chest curls around the shoulders. Resolve
// the ridge in the moving frame, independent of the direction of gaze.
vec3 bowWave(vec2 p){
  vec2 delta=p-waveSwimmer.xy;
  float v2=dot(waveSwimmer.zw,waveSwimmer.zw);
  if(v2<.001||dot(delta,delta)>3.24)return vec3(0.);
  float speed=sqrt(v2);
  vec2 forward=waveSwimmer.zw/speed,lateral=vec2(-forward.y,forward.x);
  float x=dot(delta,lateral),z=dot(delta,forward);
  float front=z-.318+.92*x*x;
  float amplitude=.0081*min(1.86,speed)*exp(-6.87*front*front-3.31*x*x);
  float height=amplitude*cos(14.1*front);
  float gradient=-14.1*amplitude*sin(14.1*front)-13.74*front*height;
  return vec3(gradient*forward+x*(1.84*gradient-6.62*height)*lateral,height);
}
// Propagating packets: a crest travels faster than its envelope. In the
// wake, shorter wavelengths follow the long leading wave. Differentiate
// both carrier and envelope to keep the optical slope on the mesh crest.
vec4 wavePacket(vec2 p,vec2 dx,vec2 dy,out float focus){
  focus=0.;
  vec4 sum=vec4(bowWave(p),0.);
  if(waveCount==0||any(lessThan(p,waveBounds.xy))||any(greaterThan(p,waveBounds.zw)))return sum;
  for(int i=0;i<12;i++){
    if(i>=waveCount)break;
    vec4 hit=waveHits[i];
    vec2 delta=p-hit.xy;
    bool bead=hit.w<0.;
    float t=hit.z;
    float radius=bead?.032+.35*t:.079+.61*t;
    float extent=bead?.101+.109*t:.302+.18*t;
    float r=length(delta);
    float x=(r-radius)/extent;
    if(abs(x)>3.)continue;
    float k=bead?45.7:15.3;
    float omega=bead?21.34:12.26;
    float onset=smoothstep(.0,bead?.025:.075,t);
    float fade=1.-smoothstep(bead?1.12:2.1,bead?2.86:4.2,t);
    float drive=abs(hit.w)*fade*onset;
    float amp=drive*(bead?.00404/(1.+2.15*t):.032/(1.+1.91*t));
    float phase=k*(r-.081*x*x*extent)-omega*t;
    float h=amp*exp(-x*x);
    float carrier=sin(phase);
    float height=h*carrier;
    float gradient=h*k*(1.-.162*x)*cos(phase)-2.*x*height/extent;
    // At grazing angles a pixel may span several crests along the
    // direction of sight and still resolve the sides of the same ring.
    vec2 radial=delta/max(.009,r);
    float width=length(vec2(dot(radial,dx),dot(radial,dy)));
    float weight=1.-smoothstep(1.,5.74,k*width);
    sum.xy+=radial*(gradient*weight);
    sum.z+=height;
    // Signed curvature of the carrier controls the narrow return from
    // the pool lighting. Adjacent concave facets spread that light out.
    focus+=weight*carrier*carrier*clamp(.264*k*k*height,-1.,1.);
    if(!bead)sum.w+=drive*exp(-3.16*t-.83*x*x);
  }
  return sum;
}
`,da=`precision highp float;
invariant gl_Position;
in vec3 position;
uniform mat4 projectionMatrix,viewMatrix;
out vec3 bathPoint,bathX,bathY,bathZ;
out vec2 bathLocal;
#include <placement>
#include <waves>
void main(){
  mat3 frame;
  vec3 p=throughBath(position,frame);
  bathLocal=position.xz;
  bathX=frame[0];bathY=frame[1];bathZ=frame[2];
  vec2 uv=bathUV(bathLocal,p.xz);
  float height=textureLod(bathField,uv,1.26).z;
  height+=.318*textureLod(bathField,bathCross(uv),1.61).z;
  // Avoid swimming the lens through the back face of its own bow wave.
  // Other patches keep the full height down to their tiled coping.
  vec3 d=eye-p;
  float weight=smoothstep(.042,.23,length(d));
  if(abs(p.y-bathLevel)<.1){
    float focus;
    height+=wavePacket(p.xz,vec2(0.),vec2(0.),focus).z;
    float cork=1.-smoothstep(.085,.44,length(p.xz-vec2(-2.55,2.8)));
    height=mix(height,corkBob(),cork*.82);
  }
  bathPoint=p+bathY*clamp(height*weight,-.075,.075);
  gl_Position=projectionMatrix*viewMatrix*vec4(bathPoint,1.);
}
`,ha=`precision highp float;
precision highp int;
in vec3 bathPoint,bathX,bathY,bathZ;
in vec2 bathLocal;
out vec4 result;
uniform vec3 sunDir,sunRadiance,haze;
uniform vec4 lampFrom;
uniform float night,submerged,mirrorEnabled;
uniform mat4 projectionMatrix,viewMatrix,viewProjectionInverse,mirrorVP;
uniform sampler2D opaqueColor,opaqueDepth,mirrorColor,mirrorDepth,lightGrid;
#include <waves>
#include <boundary>
#include <visibility>
#include <lampGrid>

const float airToWater=1./1.333;
const vec3 vertical=vec3(0.,1.,0.);
const vec3 extinction=vec3(.421,.123,.179);
vec3 deepColor(){
  return mix(vec3(.016,.117,.086),vec3(.0019,.019,.022),night);
}
vec2 projectBath(vec4 h){
  return .5+.5*h.xy/max(.0001,h.w);
}
// Leave valid interior rays untouched. Compress just the last part of
// their travel when there is no more image beyond the texture border.
vec2 bathEdge(vec2 start,vec2 to){
  vec2 stepUV=to-start;
  vec2 room=max(vec2(.001),mix(start,1.-start,step(vec2(0.),stepUV)));
  vec2 ratio=abs(stepUV)/room;
  vec2 over=max(vec2(0.),ratio-.79);
  vec2 fraction=min(ratio,vec2(.79))+over/(1.+4.7619*over);
  return clamp(start+sign(stepUV)*room*fraction,.0005,.9995);
}

uniform mat4 boueePose;
uniform vec4 boueeContact;
// At the tiled lip the water climbs a few millimetres. Continue this
// meniscus around both stainless uprights and the wet seam of the cork.
vec3 bathContact(vec2 p,float width,vec2 ripples){
  vec2 d=max(vec2(0.),8.-abs(p));
  float edge=min(d.x,d.y);
  float strength=1.-smoothstep(.007,.091,width);
  vec2 slope=.214*sign(p)*exp(-d*132.)*strength;
  float light=1.-.52*exp(-edge*18.);
  if(edge<.53&&abs(p.x)>7.41&&strength>0.){
    float z=p.y+5.*sign(p.x);
    vec2 post=vec2(p.x-7.76*sign(p.x),z-.30*sign(z));
    float radius=length(post),gap=max(0.,radius-.0335);
    float rebounding=.034*sin(87.*gap-19.83*time+z)*exp(-16.*gap);
    slope-=strength*(.273*exp(-177.*gap)+rebounding)*post/max(.001,radius);
    light*=1.-.62*exp(-36.*gap);
  }
  vec2 source=bathPoint.xz-vec2(-2.55,2.8);
  if(dot(source,source)<.49&&abs(bathPoint.y-bathLevel)<.1){
    vec2 axis=vec2(.98979,.14251);
    vec2 mid=source-axis*clamp(dot(axis,source),-.145,.145);
    float r=length(mid),gap=max(.0,r-.066);
    float curve=exp(-19.*gap);
    float rise=(.021+.57*corkBob())*sin(44.*gap-6.2*time);
    slope+=mid*((rise*curve-.126*exp(-131.*gap))*strength/max(.001,r));
    light*=1.-.62*exp(-19.*gap);
  }
  vec2 delta=bathPoint.xz-boueeContact.xy;
  if(dot(delta,delta)<.5625&&abs(bathPoint.y-bathLevel)<.1){
    // Intersect the actual crest with the tilted elliptical section.
    // The inside and outside edges pull the meniscus in opposite ways.
    vec3 local=transpose(mat3(boueePose))*(bathPoint-boueePose[3].xyz);
    float edgeR=length(local.xz)-.364;
    float height=abs(local.y)/.086;
    float gap=max(.0,abs(edgeR)-.094*sqrt(max(.0,1.-height*height)));
    float wet=1.-smoothstep(.85,1.08,height);
    float contact=wet*exp(-22.*gap);
    vec2 outward=sign(edgeR)*delta/max(.001,length(delta));
    float speed=clamp(dot(outward,boueeContact.zw),-1.3,1.3);
    float wake=.032*speed*cos(46.*gap)*exp(-13.*gap);
    slope-=strength*(outward*wet*(.15*exp(-139.*gap)+wake)+.38*contact*ripples);
    light*=1.-.41*contact;
  }
  return vec3(slope,light);
}

// Sub-centimetre elevation and the small capillary band close to the
// lens. A second, turned sample breaks up the repeat across a whole pool.
vec4 bathRipples(vec3 p,float width,float distanceToEye,out float focus){
  vec2 uv=bathUV(bathLocal,p.xz);
  // The field produces six downsampled levels. Beyond those, carry
  // their second moment into the specular lobe as the mean slope fades.
  vec2 dx=dFdx(uv),dy=dFdy(uv);
  float size=float(textureSize(bathField,0).x);
  float lod=.5*log2(max(1.e-7,max(dot(dx,dx),dot(dy,dy))*size*size));
  float second=lod+log2(1.493);
  vec4 a=textureLod(bathField,uv,min(6.,lod));
  vec4 b=textureLod(bathField,bathCross(uv),min(6.,second));
  a.xy*=1.-smoothstep(5.6,7.3,lod);
  b.xy*=1.-smoothstep(5.6,7.3,second);
  vec2 slope=a.xy+.4748*(transpose(waveTurn)*b.xy);
  float variance=max(.0,a.w-dot(a.xy,a.xy)+.22547*(b.w-dot(b.xy,b.xy)));
  if(distanceToEye<6.&&width<.037){
    float gain=(1.-smoothstep(2.,6.,distanceToEye))*(1.-smoothstep(.009,.037,width));
    vec2 phase=vec2(dot(bathLocal,vec2(102.,-37.)),dot(bathLocal,vec2(69.,127.)));
    vec2 cap=sin(phase+2.7*slope-vec2(34.07,40.46)*time)*gain;
    slope+=.0064*cap.x*vec2(.94,-.34)+.0047*cap.y*vec2(.48,.88);
  }
  vec2 chartX=dFdx(p.xz),chartZ=dFdy(p.xz);
  vec4 impulse=vec4(0.);
  focus=.0;
  if(abs(p.y-bathLevel)<.1)impulse=wavePacket(p.xz,chartX,chartZ,focus);
  // The travelling field mixes local and chart coordinates. Hand and
  // shoulder waves are entirely in chart metres, even in a skew annexe.
  vec2 chart=.147*slope+clamp(impulse.xy,vec2(-.65),vec2(.65));
  slope=.853*slope+vec2(dot(chart,bathX.xz),dot(chart,bathZ.xz));
  return vec4(slope,variance,impulse.w);
}

// A mirrored camera has an oblique near plane. Recover the travel from
// the surface to a reflected object along this particular homogeneous
// ray. The usual near/far linearisation would put a ladder on the roof.
float mirrorTravel(vec4 origin,vec4 ray,vec2 q){
  float z=textureLod(mirrorDepth,q,0.).x*2.-1.;
  float denom=ray.z-z*ray.w;
  if(z>.99998||denom<=.00001)return 83.;
  return clamp((z*origin.w-origin.z)/denom,.006,83.);
}
vec3 bathMirror(vec3 p,vec3 v,vec3 ray,float variance,out float travel){
  vec4 a=mirrorVP*vec4(p,1.),b=mirrorVP*vec4(ray,0.);
  vec4 anchor=a-2.*(p.y-bathLevel)*mirrorVP[1];
  vec4 first=mirrorVP*vec4(reflect(-v,vertical),0.);
  vec2 origin=clamp(projectBath(anchor),.001,.999);
  travel=mirrorTravel(anchor,first,origin);
  vec2 q=bathEdge(origin,projectBath(a+b*travel));
#ifndef BATH_COMPACT
  // One correction for the displaced silhouette. A far pane can be
  // displaced considerably more than a nearby railing or ladder.
  float next=mirrorTravel(a,b,q);
  travel=mix(travel,next,travel>next?.71:.87);
  q=bathEdge(origin,projectBath(a+b*travel));
#endif
  vec2 pixels=vec2(textureSize(mirrorColor,0));
  vec2 dx=dFdx(q),dy=dFdy(q);
  vec2 x=dx*pixels,y=dy*pixels;
  float x2=dot(x,x),y2=dot(y,y);
  float parallax=travel/max(.1,a.w+b.w*travel);
  float radius=clamp(.19*sqrt(variance)*pixels.y*parallax,1.,9.);
#ifdef BATH_COMPACT
  float lod=log2(max(radius,.48*sqrt(max(x2,y2))));
  return textureLod(mirrorColor,q,min(3.88,lod)).rgb;
#else
  // A low swimmer's pixel can be a long, very narrow strip of water.
  // Sample the major direction independently to preserve thin ironwork.
  vec2 axis=x2>=y2?dx:dy;
  float longer=max(x2,y2),shorter=min(x2,y2);
  float lod=min(3.84,.5*log2(max(radius*radius,max(.49*shorter,.047*longer))));
  vec3 center=textureLod(mirrorColor,q,lod).rgb;
  if(longer<3.*max(radius*radius,shorter))return center;
  vec2 span=axis*min(.31,7./sqrt(longer));
  vec3 sides=textureLod(mirrorColor,q+span,lod).rgb+textureLod(mirrorColor,q-span,lod).rgb;
  return (center+sides)/3.;
#endif
}

// Undo the flat-interface projection when measuring absorption. The
// physical path begins at the wave crest, not the camera or virtual tile.
vec3 bathReceiver(vec2 uv){
  float depth=textureLod(opaqueDepth,uv,0.).x;
  vec4 h=viewProjectionInverse*vec4(2.*uv-1.,2.*depth-1.,1.);
  return h.xyz/max(1.e-6,h.w);
}
float actualDepth(vec3 p,float warp,out vec2 tilt){
  float h=max(.016,eye.y-bathLevel);
  vec2 tangent=(p.xz-eye.xz)/max(.016,eye.y-p.y);
  const float b=1.-airToWater*airToWater;
  float q=inversesqrt(1.+b*dot(tangent,tangent));
  float m=airToWater*q;
  float d=clamp((bathLevel-p.y)/mix(1.,m,warp),.0,2.42);
  // Derivative of the apparent height with respect to horizontal
  // displacement at the receiver. A moving normal shifts both axes.
  float k=d*m*q*q;
  tilt=warp*tangent*(b*k/(h+k));
  return d;
}
// tile.vert leaves the return and the half-cylinder in physical space.
// Intersect the actual Snell ray with the receiver's plane or radius.
// The positive root is rationalised at the rim where travel goes to zero.
float foldTravel(vec3 p,vec3 hit,vec3 up,vec3 ray){
  if(up.y<-.999)return clamp(dot(p-hit,up)/max(.35,-dot(up,ray)),.0,3.8);
  vec2 radial=p.xy-vec2(41.332764,7.12);
  vec2 delta=hit.xy-p.xy;
  float span=clamp(dot(delta,2.*radial+delta),.0,39.7);
  float along=max(.001,dot(radial,ray.xy));
  return min(3.8,span/(along+sqrt(along*along+dot(ray.xy,ray.xy)*span)));
}
vec3 transmission(vec3 p,vec3 v,vec3 n,vec3 up,vec2 uv,float level,bool wet,float f){
  if(f>=.9999)return vec3(0.);
  vec3 first=bathReceiver(uv);
  vec3 ray=refract(-v,n,wet?1.333:airToWater);
  vec3 target;
  float warp=level*smoothstep(.016,.093,eye.y-bathLevel);
  if(wet){
    // Rays leaving the water open out through Snell's window. Outside
    // it the full pixel has already gone to the internal reflection.
    target=p+ray*clamp(length(first-p),.012,55.);
  }else if(level>.98){
    vec2 tilt;
    float depth=actualDepth(first,warp,tilt);
    vec3 smoothRay=refract(-v,vertical,airToWater);
    vec2 slope=ray.xz/max(.22,-ray.y);
    vec2 offset=(slope-smoothRay.xz/max(.22,-smoothRay.y))*depth;
    offset+=(p.y-bathLevel)*(slope+v.xz/max(.09,v.y));
    offset*=inversesqrt(1.+2.61*dot(offset,offset));
    target=first+vec3(offset.x,dot(tilt,offset),offset.y);
  }else{
    target=p+ray*foldTravel(p,first,up,ray);
  }
  vec4 clip=projectionMatrix*(viewMatrix*vec4(target,1.));
  vec2 q=bathEdge(uv,projectBath(clip));
  vec3 hit=bathReceiver(q);
  if(wet&&hit.y<.21){
    // The projected background can land on the near side of a floating
    // object. Refraction over those few centimetres cannot move it a
    // metre sideways. Reproject at its own height instead of sampling
    // the same ring again at the apparent depth of the distant roof.
    float reach=max(.0,hit.y-p.y)/max(.054,ray.y);
    vec3 surface=p+ray*min(reach,.62);
    if(length(surface-hit)>.076){
      q=uv;
      hit=first;
    }
  }
  // Reject the dry side of a coping edge or a foreground handrail.
  if(clip.w<=.026||dot(hit-p,v)>.025||(!wet&&dot(hit-p,up)>.02)){
    q=uv;hit=first;
  }
  vec3 scene=textureLod(opaqueColor,q,.0).rgb;
  if(wet)return scene*1.52;
  if(level>.98){
    vec2 tilt;
    hit.y=bathLevel-actualDepth(hit,warp,tilt);
  }
  float path=level>.98?clamp(length(hit-p),.006,5.1):foldTravel(p,hit,up,ray);
  vec3 through=exp(-extinction*path);
  return scene*through+deepColor()*(1.-through);
}

// The unresolved wave band and projected solar image both broaden the
// highlight. Conserve its integral as it shrinks below a single pixel.
vec3 bathSun(vec3 p,vec3 ray,vec3 up,float variance){
  float mu=clamp(dot(ray,sunDir),.0,1.);
  vec3 x=dFdx(ray),y=dFdy(ray);
  float blur=min(.015,(dot(x,x)+dot(y,y))/24.+variance*1.36);
  if(mu<.78||night>=.999)return vec3(.0);
  float k=1./(.000241+blur);
  float beam=pow(mu,k)*k*.00191+.017*pow(mu,172.);
  return beam*sunRadiance*bathShadow(p,up);
}

// The pendants hang at 5.49 m with their gallery offset of -78 mm.
// The light grid is ordered by distance to the reflected crossing.
// Broaden each opal by the pixel footprint while preserving its energy.
float foldFittings(vec3 p,vec3 ray,float variance){
  vec3 dx=dFdx(ray),dy=dFdy(ray);
  float angular=.000025+min(.0024,(dot(dx,dx)+dot(dy,dy))/12.+2.5*variance);
  float travel=(5.412-p.y)*sign(ray.y)/max(.025,abs(ray.y));
  if(travel<=.0||travel>44.)return .0;
  vec3 crossing=p+travel*ray;
  ivec2 base=bathLampBase(vec3(crossing.x,5.412,crossing.z));
  float t=mod(time,144.),glow=.0;
#ifdef BATH_COMPACT
  const int count=2;
#else
  const int count=3;
#endif
  for(int i=0;i<count;i++){
    vec4 lamp=texelFetch(lightGrid,base+ivec2(i,0),0);
    if(lamp.w==.0)break;
    vec3 delta=lamp.xyz-p;
    float along=dot(delta,ray);
    float r2=lamp.w<.0?.0052:.036;
    float area=r2+angular*along*along;
    float miss=max(.0,dot(delta,delta)-along*along)/area;
    if(along<=.0||miss>18.)continue;
    float off=abs(lamp.w);
    float live=1.-(1.-smoothstep(122.,136.,t))*smoothstep(off-.05,off+.07,t);
    glow+=live*bathLampPower(lamp)*(r2/area)*(1.3*exp(-.94*miss)+.069*exp(-.18*miss));
  }
  return glow*(1.-smoothstep(33.,44.,travel));
}

// Past the turn, neighbouring pools no longer share a mirror plane.
// Intersect the outgoing direction in each room's own coordinates with
// the eaves and opal rows. Keep only the broad diagonal ribs of the
// 24-metre vault when their angular footprint is large.
vec3 bathVault(vec3 ray,vec3 up,float d,float variance){
  float height=dot(up,ray);
  vec2 aim=vec2(dot(ray,normalize(bathX)),dot(ray,normalize(bathZ)));
  vec2 slope=aim/max(.093,height);
  vec2 roof=abs(mod(bathLocal+18.74*slope+12.,24.)-12.);
  float rib=smoothstep(.15,.55,abs(roof.x-roof.y));
  float skylight=rib*(1.-smoothstep(10.43,11.86,max(roof.x,roof.y)));
  float distant=1.-smoothstep(.08,.47,height);
  float light=mix(skylight,.16,distant);
  vec3 color=mix(haze*.21,haze*1.16+.195*sunRadiance,light);
  if(up.y<.97){
    float glow=foldFittings(bathPoint,ray,variance);
    // The returned standard sits off the horizontal pendant plane. Trace
    // its glint to the actual opal, using the local curved water normal.
    if(lampFrom.w>0.&&lampFrom.x>41.33){
      vec3 delta=lampFrom.xyz-bathPoint;
      float along=dot(delta,ray);
      float area=.085+(.000025+2.5*variance)*along*along;
      float miss=max(.0,dot(delta,delta)-along*along);
      if(along>.0)glow+=lampFrom.w*4.9*(.085/area)*exp(-miss/area);
    }
    vec3 water=mix(.53*haze,deepColor(),smoothstep(.13,.75,-ray.y));
    return mix(water,color,smoothstep(-.17,.54,ray.y))+glow*vec3(1.,.61,.268);
  }
  vec2 gallery=abs(mod(bathLocal+5.89*slope+12.,24.)-12.);
  vec2 lamp=vec2(max(gallery.x,gallery.y)-12.,min(gallery.x,gallery.y));
  float r2=dot(lamp,lamp);
  float live=mix(1.,.49*smoothstep(27.,71.,d+5.89/max(.05,height)),night);
  float glow=live*smoothstep(.067,.18,height)*(.29*exp(-.79*r2)+3.42*exp(-8.*r2));
  float beam=1.-smoothstep(.31,1.74,abs(lamp.x));
  color*=1.-.73*beam*smoothstep(.089,.29,height);
  return color+glow*vec3(1.,.63,.32);
}

// With the mirror disabled, the immersed eye still sees total internal
// reflection. Intersect the actual liner in the tangent frame of this
// bath and reuse the opaque pass wherever the reflected point is visible.
// The lane bands and recessed ports continue outside the viewport.
vec3 bathLiner(vec3 p,vec3 ray){
  vec2 x=vec2(bathZ.z,-bathZ.x),z=vec2(-bathX.z,bathX.x);
  vec2 dir=vec2(dot(ray.xz,x),dot(ray.xz,z))/max(.001,dot(bathX.xz,x));
  vec2 wall=(8.-sign(dir)*bathLocal)/max(vec2(.001),abs(dir));
  float path=max(.001,min(min(wall.x,wall.y),(p.y+2.4)/max(.001,-ray.y)));
  vec3 hit=p+path*ray;
  vec2 tile=abs(bathLocal+path*dir);
  float stripe=abs(abs(tile.x-3.2)-1.6);
  float lane=(1.-smoothstep(.06,.16,stripe))*(1.-smoothstep(-1.16,-1.03,hit.y));
  vec3 port=vec3(tile.x-8.,hit.y+1.,tile.y-4.);
  float radius=dot(port,port);
  vec3 liner=mix(vec3(.084,.282,.213),vec3(.003,.033,.031),night)*(1.-.67*lane);
  // The convergence of adjacent rays gives an approximation to the
  // caustics when the lit receiver is behind the camera.
  vec3 sun=refract(-sunDir,vertical,airToWater);
  float depth=max(.0,bathLevel-hit.y);
  vec2 source=hit.xz-sun.xz*(depth/max(.3,-sun.y));
  vec2 center=source/bathSpan,stepUV=vec2(.044/bathSpan,.0);
  vec2 slope=textureLod(bathField,center,1.).xy;
  vec2 dX=(textureLod(bathField,center+stepUV,1.).xy-slope)*(8.3*depth);
  vec2 dZ=(textureLod(bathField,center+stepUV.yx,1.).xy-slope)*(8.3*depth);
  float area=abs((1.+dX.x)*(1.+dZ.y)-dX.y*dZ.x);
  liner*=mix(.53+.56/(.19+area),.73+.39/(.45+area),night);
  liner+=vec3(.45,1.,.76)*(.38+.81*night)*(.37*exp(-.68*radius)+2.53*exp(-29.*radius));
  vec4 clip=projectionMatrix*(viewMatrix*vec4(hit,1.));
  vec2 uv=projectBath(clip);
  vec2 edge=min(uv,1.-uv);
  float coverage=smoothstep(.001,.08,min(edge.x,edge.y));
  if(coverage>.0&&clip.w>.038){
    float error=length(bathReceiver(uv)-hit);
    vec3 color=textureLod(opaqueColor,uv,.0).rgb;
    liner=mix(liner,color,coverage*(1.-smoothstep(.16,1.06,error)));
  }
  return mix(deepColor(),liner,exp(-extinction*path));
}

// Air dragged in by an impact gathers in beads, initially on the
// outward ring. Integrate their area once a texel spans several beads.
float aeration(vec2 p,float width){
  vec2 cell=p*102.-time*vec2(.84,-.63);
  vec3 bits=fract(floor(cell).xyx*vec3(.1031,.103,.0973));
  bits+=dot(bits,bits.yzx+33.33);
  bits=fract((bits.xxy+bits.yzz)*bits.zyx);
  float r=.093+.267*bits.z;
  float dist=length(fract(cell)-.5+.28*(bits.xy-.5));
  float aa=clamp(width*53.,.026,.52);
  float bubble=1.-smoothstep(r-aa,r+aa,dist);
  return mix(bubble,.18,smoothstep(.14,.57,aa));
}
void main(){
  vec3 p=bathPoint;
  float d=max(.001,length(eye-p));
  vec3 v=(eye-p)/d;
  float width=max(length(dFdx(bathLocal)),length(dFdy(bathLocal)));
  float focus;
  vec4 surface=bathRipples(p,width,d,focus);
  vec3 contact=bathContact(bathLocal,width,surface.xy);
  vec2 slope=surface.xy+contact.xy;
  // The repeated bays bend along the far wall. Push the two tangents
  // through the placement Jacobian before taking their cross product.
  vec3 up=normalize(bathY);
  vec3 normal=cross(bathZ+slope.y*bathY,bathX+slope.x*bathY);
  normal*=inversesqrt(max(1.e-12,dot(normal,normal)));
  if(dot(normal,up)<0.)normal=-normal;
  float level=smoothstep(.97,.9994,up.y)*(1.-smoothstep(.1,.3,abs(p.y-bathLevel)));
  bool wet=submerged>.5&&level>.98;
  vec3 n=wet?-normal:normal;
  n=normalize(n+v*max(.0,.014-dot(n,v)));
  float nv=clamp(dot(n,v),.0,1.);
  float f=poolFresnel(nv,wet?1.333:airToWater);
  if(wet)f=mix(1.,f,smoothstep(.661,.666+min(.039,.44*fwidth(nv)),nv));
  vec3 ray=reflect(-v,n);
  vec2 uv=gl_FragCoord.xy/vec2(textureSize(opaqueColor,0));
  vec3 through=transmission(p,v,n,up,uv,level,wet,f)*contact.z;
  vec3 mirror=deepColor();
  if(wet&&mirrorEnabled<=.5)mirror=bathLiner(p,ray);
  if(!wet&&(mirrorEnabled<=.5||level<1.))mirror=bathVault(ray,up,d,surface.z);
  if(mirrorEnabled>.5&&level>.001){
    ray.y=wet?min(-.001,ray.y):max(.001,ray.y);
    float path;
    vec3 room=bathMirror(p,v,normalize(ray),surface.z,path);
    if(wet)room=mix(deepColor(),room,exp(-extinction*min(path,22.)));
    mirror=mix(mirror,room,level);
  }
  vec3 rgb=mix(through,mirror,f);
  if(focus!=.0){
    vec3 gathered=min(.26*mirror+.24*through+.64*deepColor(),vec3(.19,.28,.25));
    rgb+=clamp(focus,-1.,1.)*(focus<.0?.25*rgb:gathered);
  }
  if(!wet)rgb+=bathSun(p,ray,up,surface.z);
  if(surface.w>.001){
    float alpha=min(.91,surface.w)*aeration(p.xz+surface.xy*.009,width);
    rgb=mix(rgb,mix(vec3(.63,.82,.79),vec3(.038,.121,.133),night)+.09*mirror,alpha);
  }
  rgb=mix(rgb,haze,(1.-level)*smoothstep(24.,88.,d)*.84);
  result=vec4(clamp(rgb,vec3(.0),vec3(64.)),.24);
}
`,pa=`
float bathApparentY(vec3 p,vec3 lens){
  const float eta=1./1.333,b=1.-eta*eta;
  float height=lens.y+.11,depth=-.11-p.y;
  if(depth<=0.||height<=.016)return p.y;
  float span=length(p.xz-lens.xz);
  float t=max(span/(height+eta*depth),(span-eta*depth/sqrt(b))/height);
  for(int j=0;j<5;j++){
    float q=inversesqrt(1.+b*t*t);
    float virtualDepth=eta*depth*q;
    t+=(span-t*(height+virtualDepth))/(height+virtualDepth*q*q);
  }
  float apparent=depth*eta*inversesqrt(1.+b*t*t);
  return mix(p.y,-.11-apparent,smoothstep(.016,.093,height));
}
`;function fa(a,l,t){const e=ea(),n=la(),s=l?192:384,r=Ce(s,s),c=r.texture;c.name="Les Bains · ondes",c.generateMipmaps=!0,c.minFilter=Je,c.wrapS=c.wrapT=St,r.mipLevels=6;const w=new Float32Array(128),y={...a,bathField:f(c),bathSpan:f(ue),bathModes:f(w),waveSwimmer:f(e.swimmer),waveCount:f(0),waveHits:f(e.hits),waveBounds:f(e.bounds),waveDrops:f(e.fall),boueePose:f(n.pose),boueeContact:f(n.contact)},B=Ve(ca,y);B.material.name="Les Bains · clapot";const C=da.replace("#include <placement>",t.placement).replace("#include <waves>",Oe),q=(l?`#define BATH_COMPACT
`:"")+ha.replace("#include <visibility>",t.visibility).replace("#include <waves>",Oe).replace("#include <boundary>",ot).replace("#include <lampGrid>",Ze),T=te(C,q,y,{side:se});T.name="Les Bains · eau";const u=na(y);let d=NaN;function p(h){e.seek(h),n.seek(),d=NaN}function g(h,o,b,i){const{count:m,beads:L}=e.update(o,i);if(y.waveCount.value=m,u.visible=L>0,u.geometry.instanceCount=L*24,d===o)return;Qt(w,o),n.update(o,w,e,m,i);const S=h.getRenderTarget();try{B.render(h,r),d=o}finally{h.setRenderTarget(S)}}function v(h=!0){r.dispose(),B.material.dispose(),h&&T.dispose(),u.material.dispose(),u.geometry.dispose()}return{material:T,drops:u,pass:[r,[B.mesh]],update:g,dispose:v,bodyEvent:e.bodyEvent,step:e.step,seek:p}}const va=`
precision highp float;
uniform mat4 projectionMatrix,viewMatrix;
uniform float time,night,submerged,air;
uniform vec4 lampFrom,lampTo;
in vec3 position;
in vec4 lampOrigin;
out vec2 delta;
out vec4 source;
void main(){
  vec4 p=viewMatrix*vec4(lampOrigin.xyz,1.);
  float t=mod(time,144.);
  float off=abs(lampOrigin.w);
  float power=1.-(1.-smoothstep(122.,136.,t))*smoothstep(off-.05,off+.07,t);
  vec3 a=lampOrigin.xyz-lampFrom.xyz,b=lampOrigin.xyz-lampTo.xyz;
  power*=1.+1.47*dot(1.-step(.25,vec2(dot(a,a),dot(b,b))),vec2(lampFrom.w,lampTo.w));
  power*=air*(1.-submerged)*smoothstep(.42,1.3,-p.z)*(1.-smoothstep(38.,64.,-p.z));
  bool small=lampOrigin.w<0.;
  float r=small?1.02:2.07;
  delta=position.xy;
  vec4 front=projectionMatrix*vec4(p.xy,p.z+(small?.26:.48),1.);
  source=vec4(.5+.5*front.xyz/max(.001,front.w),power*(small?.0075:.011)*(1.+2.45*night));
  p.xy+=r*delta;
  gl_Position=power<.0001?vec4(3.,3.,1.,1.):projectionMatrix*p;
}
`,ma=`
precision highp float;
uniform sampler2D opaqueDepth;
in vec2 delta;
in vec4 source;
out vec4 result;
void main(){
  float d2=dot(delta,delta);
  if(d2>=1.)discard;
  float visible=1.;
  vec2 edge=min(source.xy,1.-source.xy);
  if(min(edge.x,edge.y)>0.){
    float blocker=textureLod(opaqueDepth,source.xy,0.).x;
    visible=step(source.z,blocker);
  }
  float glow=(inversesqrt(.005+d2)-.9975)*(1.-smoothstep(.19,1.,d2));
  result=vec4(vec3(1.,.51,.205)*source.w*glow*visible,0.);
}
`;function ua(a,l){const t=new _e,e=new Pt(2,2);t.setIndex(e.index),t.setAttribute("position",e.getAttribute("position")),t.setAttribute("lampOrigin",new Ft(a,4)),t.instanceCount=a.length/4;const n=te(va,ma,l,{transparent:!0,premultipliedAlpha:!0,blending:Tt,depthTest:!0,depthWrite:!1}),s=new $e(t,n);return s.frustumCulled=!1,s.name=n.name="Les Bains · opales dans la brume",s.renderOrder=50,s}const Le=6.6;function xa(){const a=new he(0,0,1,0),l=new he(0,0,0,0),t={bathSteamFrame:f(a),bathSteamFlow:f(l)};function e(n,s){let r,c=Le*Le;for(const m of Ee){const L=n.x-m.x,S=n.z-m.z,M=L*L+S*S;M<c&&(r=m,c=M)}if(!r){l.set(0,0,0,0);return}const{tx:w,tz:y}=r.id<r.opposite?r:Ee[r.opposite];a.set(r.x,r.z,w,y);const B=Wt(r)?Ut.rise:0,C=B+(n.y-B>4.7?6.4:0),q=n.y-C,T=(1-O(3.6,Le,Math.sqrt(c)))*O(-.12,.32,q)*(1-O(3.06,4.55,q)),u=n.x-r.x,d=n.z-r.z;let p=u*r.tx+d*r.tz,g=d*r.tx-u*r.tz;const v=s?.seam===r&&Math.abs(s.distance-g)<.49&&Math.abs(s.along-p)<.49;v&&(g=s.distance,p=s.along);const h=(1-O(We+.01,We+.27,Math.abs(p)))*O(.12,.67,q)*(1-O(2.37,2.88,q)),o=Math.abs(g),b=h*(1-O(.31,1.22,o)),i=h*(1-O(v?.135:.41,v?.51:.72,o));l.set(C,T,b,i)}return{uniforms:t,update:e}}const Ye=`precision highp float;
uniform mat4 projectionMatrix,viewMatrix;
in vec3 position,normal;
in vec4 dye,bathOrigin,bathSide,bathInfo;
out vec3 point,local,norm;
out vec4 colorKind,lampFrame,mosaic;
out vec2 course;
void main(){
  vec3 a=position;
  vec2 du=bathOrigin.zw+bathSide.zw*a.z;
  vec2 dv=bathSide.xy+bathSide.zw*a.x;
  vec2 xz=bathOrigin.xy+du*a.x+bathSide.xy*a.z;
  float code=floor((bathInfo.x+15.)/40.);
  float floorY=bathInfo.x-code*40.+dot(a.xz,bathInfo.yz)+a.x*a.z*bathInfo.w;
  vec2 grade=bathInfo.yz+a.zx*bathInfo.w;
  // Extend the piers down into the lower nave but keep the vault spring
  // level with the main gallery. Farther away, the pools and roof converge.
  float r=length(bathOrigin.xy);
  float span=clamp((161.-r)*.0117,.046,1.);
  float factor=1.;
  float y=floorY+a.y*span;
  if(code>1.5){
    float ceiling=floorY<0.?7.65:18.69;
    factor=max(0.,1.-a.y/ceiling);
    span=1.-floorY/ceiling;
    y=a.y+floorY*factor;
  }
  point=vec3(xz.x,y,xz.y);
  vec3 along=vec3(du.x,grade.x*factor,du.y),across=vec3(dv.x,grade.y*factor,dv.y);
  vec3 up=vec3(0.,max(span,.001),0.);
  norm=normalize(mat3(cross(up,across),cross(across,along),cross(along,up))*normal);
  // Inverse of the projected pool chart per metre of local elevation.
  float det=du.x*dv.y-du.y*dv.x;
  lampFrame=vec4(dv.y,-dv.x,-du.y,du.x)*(span*sign(det)/max(abs(det),.01));
  // Flatten the two centre tangents into a metric frame in the surface.
  // A square tile stays square even where the chart axes almost coincide.
  vec3 u=vec3(bathOrigin.zw,bathInfo.y),v=vec3(bathSide.xy,bathInfo.z);
  vec3 axis=normalize(u);
  float shear=dot(axis,v);
  float scale=code>1.5?1.:span;
  mosaic=vec4(vec3(length(u),shear,length(v-axis*shear))/scale,scale);
  local=a;
  // Hold a stable phase for each court when viewed from either camera.
  vec2 seed=fract(bathOrigin.xy*vec2(.1087,.1361));
  float phase=fract((seed.x+.197)*(seed.y+.511)*27.27);
  course=vec2(code<.5?0.:1.65+9.35*pow(clamp((r-77.)/73.,0.,1.),1.8),phase);
  colorKind=vec4(pow(dye.rgb,vec3(2.2)),floor(dye.a*255.+.5));
  gl_Position=projectionMatrix*viewMatrix*vec4(point,1.);
}
`,ga=`precision highp float;
in vec3 point,local,norm;
in vec4 colorKind,lampFrame,mosaic;
in vec2 course;
uniform vec3 eye,haze,sunDir;
#include <visibility>
uniform sampler2D bathField;
uniform float bathSpan,time,night,reflected;
out vec4 result;

float band(float x,float r,float w){
  return 1.-smoothstep(r-w,r+w,abs(x));
}
vec2 metres(vec2 q){
  return vec2(dot(mosaic.xy,q),mosaic.z*q.y);
}
vec2 chart(vec2 d){
  return vec2(dot(lampFrame.xy,d),dot(lampFrame.zw,d));
}
// One fired colour per tile. Filter back to the batch colour as the
// distant foreshortened runs become smaller than the pixel footprint.
float kiln(vec2 tile,float width){
  vec3 p=fract(floor(tile).xyx*vec3(.1031,.103,.0973));
  p+=dot(p,p.yzx+33.33);
  return (fract((p.x+p.y)*p.z)-.5)*(1.-smoothstep(.12,.52,width));
}
// Use the same slope field as the live pools. Estimate the convergence
// of refracted rays with the local curvature from a three-point sample.
float focus(vec2 uv,float depth,float lod){
  float stepUV=.0058*exp2(.56*lod);
  vec2 slope=textureLod(bathField,uv,lod).xy;
  vec2 xx=textureLod(bathField,uv+vec2(stepUV,0.),lod).xy-slope;
  vec2 zz=textureLod(bathField,uv+vec2(0.,stepUV),lod).xy-slope;
  float b=(.067+.063*depth)/stepUV;
  float area=(1.+b*xx.x)*(1.+b*zz.y)-b*b*xx.y*zz.x;
  return 1./(.153+.066*lod+abs(area))-1./(1.153+.066*lod);
}
float joint(vec2 q,float width){
  vec2 p=abs(fract(q+.5)-.5);
  float d=min(p.x,p.y);
  float coverage=clamp((.032+width-d)/(2.*width),.0,min(1.,.032/width));
  return mix(coverage,.124,smoothstep(.19,.51,width));
}
void main(){
  vec2 q=local.xz;
  float row=course.x,phase=course.y;
  float day=1.-night;
  float closed=smoothstep(81.,95.,mod(time,144.))*(1.-smoothstep(122.,136.,mod(time,144.)));
  float theta=atan(point.z,point.x);
  float span=length(point.xz);
  float live=.5+.5*cos(theta*3.+row*.83);
  float bulbs=mix(1.,.09+.91*smoothstep(.57,.84,live),closed);
  vec3 warm=vec3(1.,.495,.177)*bulbs;
  vec3 V=normalize(eye-point),N=normalize(norm);
  // The same screened glass roof extends beyond the local shadow map.
  // Patchy sunlight picks out whole courts on opposite sides of the nave.
  float skyLight=bathTransmission(point);
  float sun=clamp(.17+.71*skyLight+.19*sin(point.x*.31+point.z*.173+2.*sin(.57*point.y)),.08,1.);
  float key=day*(.035+sun*.92);
  vec3 light;
  if(colorKind.a>54.5){
    float align=max(0.,dot(-V,sunDir));
    vec3 pane=mix(vec3(.089,.139,.191),vec3(.58,.395,.258),pow(align,3.8));
    vec2 grid=abs(q.x)>abs(q.y)?q.yx:q;
    grid.x/=max(.1,abs(grid.y));
    grid*=vec2(8.,9.);
    float bars=joint(grid,clamp(fwidth(grid.x)*.5,.008,.92));
    light=colorKind.rgb*mix(vec3(.001,.002,.003),pane*(1.-.68*bars),day);
  }else if(colorKind.a<2.5){
    vec2 corner=abs(q)-.699;
    float edge=length(max(corner,vec2(.0)))+min(max(corner.x,corner.y),.0)+.699;
    float aa=clamp(.6*fwidth(edge),.001,.07);
    float px=length(fwidth(q));
    vec2 floorUV=metres(q);
    float pixel=max(.001,max(length(dFdx(floorUV)),length(dFdy(floorUV))));
    // After the last modelled rail the narrowest courts can be over
    // twenty times as long as wide. Join opposite walks across the
    // long axis, cutting a second little plunge bath into the same slab.
    vec2 axis=mosaic.x>length(mosaic.yz)+.001?vec2(1.,.0):normalize(mosaic.yz);
    float run=abs(mosaic.x*axis.x)+abs(dot(mosaic.yz,axis));
    float stretch=run*run/(mosaic.x*mosaic.z);
    float divided=smoothstep(5.8,10.,stretch)*smoothstep(2.,3.5,row);
    float crossing=abs(dot(floorUV,axis)/run+.19*(phase-.5));
    float apron=max(edge,.841-1.42*crossing-.46*(1.-divided));
    float pool=row<1.5?(local.y<-.01?1.:0.):band(apron,.772,aa);

    // Keep the waves in world metres. Each enclosed basin has a
    // different phase, fixed to its masonry in both camera passes.
    vec2 uv=point.xz/bathSpan+vec2(1.37,3.83)*phase+.091*q;
    float size=float(textureSize(bathField,0).x);
    float lod=clamp(log2(max(.01,max(length(dFdx(uv)),length(dFdy(uv)))*size))-.23,.0,5.9);
    vec4 wave=vec4(.0);
    if(pool>.0)wave=textureLod(bathField,uv,lod);
    float variance=max(.0,wave.w-dot(wave.xy,wave.xy));
    vec3 ripple=normalize(N-vec3(wave.x,.0,wave.y)*1.12*pool);
    vec3 R=reflect(-V,ripple);
    float nv=clamp(dot(V,ripple),.0,1.);

    float caustic=.0;
    vec3 jade=vec3(.0);
    if(pool>.0){
      // Snell's law, followed by the first of four glazed walls or the
      // gently sloping floor. Travel is measured vertically in this court.
      vec3 T=refract(-V,ripple,.75019);
      float down=N.y/max(.31,-dot(N,T));
      vec2 toward=chart(T.xz)*down;
      vec2 sides=(.772-sign(toward)*q)/max(abs(toward),vec2(.0001));
      float slope=phase<.5?.47:-.47;
      float depth=clamp((1.36+.99*phase+slope*q.y)/max(.51,1.-slope*toward.y),.72,2.88);
      float travel=clamp(min(sides.x,sides.y),.0,depth);
      vec2 hit=q+travel*toward;
      float wall=smoothstep(.0,.13,depth-travel);
      vec2 bed=metres(hit);
      float along=sides.x<sides.y?hit.y*length(mosaic.yz):hit.x*mosaic.x;
      vec2 tessera=mix(bed,vec2(along,travel),wall)*6.25;
      float seam=joint(tessera,pixel*3.1);
      float glaze=kiln(tessera,pixel*3.1);
      float fringe=1.-smoothstep(.013,.18,.772-max(abs(hit.x),abs(hit.y)));
      // A matched pair of cobalt races or a single centre, with a T
      // before each end. Leave the smallest baths free of lane lines.
      vec2 lane=mosaic.x+.001<length(mosaic.yz)?abs(hit):abs(hit.yx);
      float stripe=abs(lane.x-(phase<.74?.0:.307));
      float races=max(band(stripe,.016,aa)*band(lane.y,.594,aa),
        band(lane.y-.586,.016,aa)*band(stripe,.117,aa));
      float border=abs(max(lane.x,lane.y)-.669);
      float flutes=band(border-.022,.011,aa);
      races=max(races*smoothstep(.55,.65,phase),.83*flutes)*(1.-smoothstep(.022,.11,px))*(1.-wall);
      float tide=band(travel-.247,.061,min(.17,pixel))*wall;
      // Trace back from the mosaic to the sunlit part of the surface.
      // The displaced caustic web follows the submerged receiver.
      vec3 sunRay=refract(-sunDir,N,.75019);
      vec2 offset=T.xz*down-sunRay.xz*(N.y/max(.31,-dot(N,sunRay)));
      caustic=focus(uv+offset*(mosaic.w*travel/bathSpan),travel,lod);
      vec3 faience=mix(vec3(.048,.205,.18),vec3(.116,.33,.204),phase);
      faience=mix(faience,vec3(.102,.255,.206),wall);
      faience*=(1.+.38*glaze-.28*seam)*(1.-.73*races)*(1.-.71*tide);
      faience*=1.-.43*fringe-.24*wall;
      float clarity=.28+.73*sun;
      vec3 lining=faience*(.078+day*clarity);
      lining+=day*vec3(.265,.308,.042)*max(-.097,caustic)*clarity*(.59+.41*sun);
      // Opposite ports sit in the long walls, below the waterline.
      // A visible return on the floor survives even at a steep angle.
      vec2 port=metres(hit-sign(hit.x)*vec2(.772,.45-.86*phase));
      float radius=dot(port,port)+(travel-.67)*(travel-.67);
      float poolLive=smoothstep(.23,.48,phase+.22*bulbs)*(1.-smoothstep(5.,9.,row));
      float halo=.43*exp2(-.68*radius)+3.18*exp2(-38.*radius);
      lining+=vec3(.22,.94,.81)*poolLive*halo*max(.31,1.+.64*caustic);
      vec3 transmittance=exp(-vec3(.49,.138,.187)*travel*down);
      jade=mix(vec3(.003,.073,.064)*(.12+.88*day),lining,transmittance);
      jade*=1.-.49*smoothstep(.694,.784,apron);
    }

    // Intersect the reflected ray with the rail on the first side it
    // meets, preserving the breaks for the brass ladder at each side.
    float up=N.y/max(.057,dot(N,R));
    vec2 ray=chart(R.xz)*up;
    vec2 rail=(.838-sign(ray)*q)/max(abs(ray),vec2(.0001));
    float station=max(.0,min(rail.x,rail.y));
    vec2 fence=q+ray*station;
    float height=station+local.y;
    float tangent=rail.x<rail.y?fence.y*sign(fence.x):fence.x;
    float passage=rail.x<rail.y?band(tangent-.289,.121,aa):.0;
    float blur=min(.18,.032+.48*pixel+1.66*sqrt(variance));
    float pillar=band(abs(tangent)-.838,.059,aa+.016);
    float posts=band(fract((tangent+.838)*4.176+.5)-.5,.061,.061+aa*3.);
    float iron=max(band(height-.391,.048,blur),posts*(1.-smoothstep(.83,.94,height)));
    float gilt=band(height-.887,.053,blur);
    float guard=(1.-passage)*(1.-smoothstep(2.4,5.8,row));

    // Project the curved vault, its diagonal ribs and lower pendant
    // gallery onto the moving surface. At grazing angles retain only
    // the broad dark iron and the warm flashes of the opal row.
    const mat2 frame=mat2(.946,.324,-.324,.946);
    vec2 aim=R.xz/max(.154,R.y);
    vec2 roof=abs(fract(frame*(point.xz+aim*max(2.1,18.3-point.y))/23.6)-.5);
    float border=max(roof.x,roof.y);
    float vault=smoothstep(.006,.026+aa,abs(roof.x-roof.y))*(1.-smoothstep(.42,.495,border));
    float bars=joint(roof*9.,min(.96,blur*3.1));
    float window=mix(.14,vault*(1.-.78*bars),smoothstep(.062,.44,R.y));
    vec3 sky=mix(vec3(.015,.048,.042),vec3(.47,.541,.523),window);
    vec2 gallery=abs(fract(frame*(point.xz+aim*max(1.4,4.2-.52*point.y))/23.6)-.5);
    vec2 chain=vec2(.5-max(gallery.x,gallery.y),min(gallery.x,gallery.y));
    float bridge=1.-smoothstep(.018,.083,chain.x);
    chain.y=min(chain.y,abs(chain.y-.25));
    float pendant=exp2(-dot(chain,chain)/(.000081+.105*variance))*smoothstep(.06,.27,R.y);
    float screen=max(bridge,max(pillar,iron*guard));
    sky*=1.-.83*screen;
    jade*=1.-.18*screen;
    sky+=vec3(.87,.53,.14)*gilt*guard;

    // Project the standards at their actual mounting height. Measure
    // miss distance across the reflected ray, so each opal has a
    // narrow core and a long broken tail when viewed low over the rim.
    vec2 globe=vec2(-.846,.829);
    vec2 lampHit=q+ray*(1.56-local.y);
    vec2 d=metres(lampHit-globe),e=metres(lampHit+globe);
    if(row<1.5&&dot(e,e)<dot(d,d))d=e;
    vec2 dir=metres(ray);
    dir*=inversesqrt(max(.0001,dot(dir,dir)));
    float projection=dot(d,dir);
    float lateral=max(.0,dot(d,d)-projection*projection),parallel=projection*max(.14,nv);
    float area=.028+min(.19,.28*pixel*pixel+variance*up*up*5.);
    float glint=(.029/area)*(2.97*exp2(-(lateral+parallel*parallel)/area)
      +.45*exp2(-7.3*lateral-1.12*parallel*parallel));
    glint*=1.-smoothstep(4.6,8.4,row);
    float fresnel=.037+.77*pow(1.-nv,4.);
    vec3 water=mix(jade,sky*(.027+.973*day),fresnel);
    float reflectSun=pow(max(.0,dot(R,sunDir)),1./(.00191+2.02*variance));
    water+=warm*(glint+1.86*pendant)+day*vec3(7.6,4.68,1.98)*reflectSun*(.076+.98*skyLight);

    vec2 aperture=point.xz+sunDir.xz*((15.-point.y)/sunDir.y);
    vec2 rib=abs(fract(mat2(.881,.473,-.473,.881)*aperture/11.2)-.5);
    float transom=smoothstep(.008,.028,min(rib.x,rib.y));
    float mullion=joint(aperture*.987,min(.65,pixel*.51));
    float shade=(.48+.52*transom)*(1.-.34*mullion);
    vec2 arch=abs(fract(frame*aperture/23.6)-.5);
    float gap=smoothstep(.048,.125,min(arch.x,arch.y));
    water*=mix(.53,.86+.18*shade,gap);
    vec2 foot=metres(q-globe),other=metres(q+globe);
    float lamp2=row<1.5?min(dot(foot,foot),dot(other,other)):dot(foot,foot);
    float spread=exp2(-1.32*lamp2)*(1.-smoothstep(5.,8.,row));
    float damp=.18+.82*exp(-abs(apron-.784)*10.);
    water+=warm*spread*(.076+.42*max(.0,caustic))*damp;
    vec3 dry=vec3(.0);
    if(pool<1.){
      // Honed stone, a slotted overflow and a rolled enamel return.
      // Scale the grout by the pixel footprint before it can form moiré.
      vec2 paving=floorUV*2.83;
      float tile=joint(paving,pixel*1.41);
      float batch=kiln(paving,pixel*1.41);
      float drain=band(apron-.813,.014,aa)*(1.-smoothstep(.028,.12,px));
      float slot=band(fract((abs(q.x)>abs(q.y)?floorUV.y:floorUV.x)*9.)-.5,.19,min(.47,pixel*4.5));
      float lip=band(apron-.778,.008,aa);
      vec3 cream=mix(vec3(.677,.584,.451),vec3(.839,.749,.59),phase);
      dry=cream*(.116*day+.62*key*shade)+vec3(.006,.012,.014);
      dry*=mix(.54,1.,gap)*(.99+.22*batch-.41*tile);
      float wet=pow(max(.0,dot(R,sunDir)),48.);
      dry+=day*damp*(sky*(.1+.75*fresnel)+vec3(1.,.68,.37)*wet*gap*shade*key*1.74);
      dry+=warm*(.005+1.16*spread+(.031+.57*spread)*damp+(.51*glint+.23*pendant)*damp);
      dry*=1.-(.54+.34*slot)*drain;
      dry+=lip*(warm*.107+vec3(.56,.39,.148)*key);
      dry*=1.-.41*band(edge-1.,.006,aa)*(1.-smoothstep(.021,.085,px));
    }
    light=mix(dry,water,pool);
  }else if(abs(colorKind.a-12.)<.1){
    light=warm*vec3(9.3,8.9,8.1)*(.46+.54*abs(dot(N,V)));
  }else if(abs(colorKind.a-25.)<.1||(abs(colorKind.a-41.)<.1&&abs(N.y)>.22)){
    // Both levels of the axial walk shrink with the arches. Invert
    // their taper so the lamps and the faïence follow the same rhythm.
    bool walk=colorKind.a<30.;
    float t=(1.68-sqrt(max(.01,2.8224+.043871*(q.y+1.04))))/1.36;
    float width=1.-.89*t;
    vec2 path=walk?vec2(q.x/width,98.*t):metres(q);
    vec2 paving=path*2.71;
    float pixel=clamp(.43*length(fwidth(paving)),.006,1.);
    float edge=walk?abs(path.x)/1.47:abs(q.y)/.088;
    float border=band(edge-.804,.051,min(.31,.52*fwidth(edge)+.011));
    float glaze=kiln(paving,pixel);
    float pools=exp2(-32.*pow(abs(fract((walk?14.*t:2.*q.x)+.5)-.5),2.));
    float wet=pow(max(.0,dot(reflect(-V,N),sunDir)),33.);
    light=colorKind.rgb*(vec3(.098,.134,.129)*day+vec3(1.,.88,.665)*key*.61+.013);
    light*=1.+.21*glaze-.39*joint(paving,pixel);
    light+=vec3(.93,.68,.39)*wet*key+warm*(.018+(walk?.29:.089)*pools);
    light*=1.-.67*border-.21*smoothstep(.73,1.,edge);
  }else if(abs(colorKind.a-41.)<.1){
    float bed=local.y*3.5;
    vec2 uv=vec2(atan(q.y,q.x)*2.54648,bed);
    float seams=joint(uv,clamp(.49*fwidth(bed),.007,.77));
    float veins=sin(local.y*31.+4.*sin(uv.x*2.5+bed));
    // The local chart is reflected in Z relative to the deck.
    float facing=max(.0,dot(-N,sunDir));
    float foot=smoothstep(.0,.44,local.y);
    light=colorKind.rgb*(vec3(.047,.079,.065)+vec3(1.,.845,.612)*key*(.14+.7*facing));
    light*=(.73+.27*foot)*(.98+.048*veins-.55*seams+.17*kiln(uv,.43*length(fwidth(uv))));
    light+=warm*.22*exp(-abs(local.y-1.6)*1.47);
  }else{
    light=colorKind.rgb*(vec3(.056,.095,.079)+vec3(1.,.778,.54)*key*(.26+.74*abs(dot(N,sunDir))));
    light+=vec3(.01,.055,.041)*abs(N.y);
    float brass=1.-step(.25,abs(colorKind.a-6.));
    float glint=pow(max(.0,dot(reflect(-V,N),sunDir)),33.);
    float edge=pow(1.-clamp(abs(dot(N,V)),.0,1.),3.);
    float rail=brass*band(local.y-.887,.083,.012)*step(max(abs(q.x),abs(q.y)),1.);
    float polish=smoothstep(.841,.916,local.y);
    light*=1.-.52*rail*(1.-polish);
    light+=vec3(.57,.282,.088)*rail*polish*(.24*day+key);
    light+=vec3(1.,.702,.343)*(.21+brass*1.64)*glint*day;
    light+=warm*(.008+.063*brass)*(.43+edge);
  }
  // Exponential perspective uses physical radius so neighbouring
  // columns, rails and the water below them fade at the same rate.
  float mist=max(0.,span-67.);
  float k=exp(-.000074*mist*mist)*(1.-smoothstep(122.,152.,span));
  if(abs(colorKind.a-12.)<.1)k=sqrt(k);
  vec3 air=mix(haze,haze*vec3(2.84,1.91,1.18),day*pow(max(0.,dot(-V,sunDir)),3.));
  air+=day*vec3(.103,.057,.006)*smoothstep(64.,113.,span);
  if(night>.0&&colorKind.a!=12.)light*=1.-.57*night;
  if(reflected>.5)k*=exp(-.009*distance(eye,point));
  result=vec4(mix(air,light,k),1.);
}
`,ba=`precision highp float;
invariant gl_Position;
uniform mat4 projectionMatrix,viewMatrix;
in vec3 position;
in vec2 uv;
#include <placement>
out vec3 point;
out vec2 pane;

void main(){
  mat3 basis;
  point=throughBath(position,basis);
  pane=uv;
  gl_Position=projectionMatrix*viewMatrix*vec4(point,1.);
}
`,ya=`precision highp float;
precision highp int;
in vec3 point;
in vec2 pane;
out vec4 result;
uniform mat4 viewProjectionInverse,mirrorVP;
uniform sampler2D opaqueColor,opaqueDepth,mirrorColor,bathWeather,bathField;
uniform vec3 eye,haze,sunDir,sunRadiance;
uniform float time,night,mirrorEnabled;

const vec2 court=vec2(0.,26.666382);
const vec3 gold=vec3(1.,.559,.217);
const vec3 lamp=vec3(1.,.612,.266);
const vec3 iron=vec3(.014,.028,.025);
const vec2 n36=vec2(-.5877852523,.8090169944);
const vec2 n72=vec2(-.9510565163,.3090169944);
const float halfEdge=.3134348315;
const float well=8.85;
const float span=8.92;

float stroke(float d,float r,float aa){
  return max(0.,min(d+aa,r)-max(d-aa,-r))/(2.*aa);
}
float disc(float d,float r,float aa){
  return 1.-smoothstep(r-aa,r+aa,d);
}
float grid(vec2 p,float pitch,float aa){
  vec2 q=abs(fract(p/pitch+.5)-.5);
  return stroke(min(q.x,q.y)*pitch,pitch*.047,aa)*(1.-smoothstep(.15,.55,aa/pitch));
}
float seed(vec2 p){
  vec3 h=fract(p.xyx*vec3(.1031,.103,.0973));
  h+=dot(h,h.yzx+33.33);
  return fract((h.x+h.y)*h.z);
}

// A triangle of the {4,5} tiling has angles pi/5 at the junction, pi/2
// on the path and pi/4 at the centre of the water. Reflect across its
// two diameters, then invert in the circle through the edge midpoint.
// Transport the sightline as well, so verticals keep their direction
// across a mirror seam. The common conformal scale is accounted for once.
void hinge(inout vec2 p,inout mat2 frame,vec2 n){
  if(dot(p,n)<=0.)return;
  p=reflect(p,n);
  frame[0]=reflect(frame[0],n);
  frame[1]=reflect(frame[1],n);
}
vec2 triangle(vec2 p,inout mat2 frame){
  const vec2 centre=vec2(1.79890744,0.);
  for(int i=0;i<9;i++){
    hinge(p,frame,vec2(0.,-1.));
    hinge(p,frame,n72);
    hinge(p,frame,vec2(0.,-1.));
    hinge(p,frame,n36);
    vec2 v=p-centre;
    float d=dot(v,v);
    if(d>=2.23606798)break;
    vec2 n=v*inversesqrt(d);
    frame[0]=reflect(frame[0],n);
    frame[1]=reflect(frame[1],n);
    p=centre+v*(2.23606798/d);
  }
  return p;
}

// Translate the bath centre to zero in the disc. The two diagonals now
// run along the axes, and adjacent triangles exchange rows and columns.
vec2 bedChart(vec2 p){
  const float c=.397975427;
  vec2 q=vec2(dot(p,vec2(n36.y,-n36.x)),dot(p,n36));
  vec2 b=vec2(1.,0.)-c*q;
  q.x-=c;
  return vec2(dot(q,b),q.y*b.x-q.x*b.y)/dot(b,b);
}

// Project the moving normals of the real baths into the smaller world.
// The inverse projected area of three neighbouring rays picks out the
// knots and long luminous folds on the enamel below.
float focus(vec2 at,float lod,float pixel){
  vec2 a=textureLod(bathField,at,lod).xy;
  vec2 x=textureLod(bathField,at+vec2(.004,0.),lod).xy-a;
  vec2 y=textureLod(bathField,at+vec2(0.,.004),lod).xy-a;
  float det=(1.+113.*x.x)*(1.+113.*y.y)-12769.*x.y*y.x;
  float blur=.09+min(.9,pixel*72.);
  return max(0.,inversesqrt(det*det+blur*blur)-.82);
}

vec3 water(vec2 p,mat2 frame,vec2 at,vec3 ray,vec2 slope,float aa,float pixel,
           float sky,float edge,float day,float lod){
  // The vitrified bands lie below the water, displaced by the refracted
  // eye ray. The top of the coping stays fixed as the swimmer looks across.
  vec3 refracted=refract(ray,normalize(vec3(-slope.x,1.,-slope.y)),.75019);
  vec2 floorPoint=p+.057*(1.-dot(p,p))*(frame*refracted.xz)/max(.51,-refracted.y);
  vec2 uv=bedChart(floorPoint);
  float diagonal=min(abs(uv.x),abs(uv.y));
  float lanes=stroke(diagonal-.012,.0051,aa)+stroke(diagonal-.024,.0021,aa);
  vec2 tiles=.7071068*vec2(uv.x+uv.y,uv.x-uv.y);
  vec2 cell=abs(floor(tiles/.011)+.5);
  float glaze=seed(vec2(min(cell.x,cell.y),max(cell.x,cell.y)))-.5;
  float pattern=1.+.39*glaze*(1.-smoothstep(.002,.006,aa))-.36*grid(tiles,.011,aa);
  float wall=floorPoint.y/max(.4,1.-dot(floorPoint,floorPoint));
  float ambient=.39+.61*smoothstep(.021,.071,edge);
  float depth=.42+.58*smoothstep(.022,.032,wall);
  float strands=focus(at*1.72+slope*.043,lod,pixel);
  vec3 glazeLight=mix(vec3(.003,.035,.031),vec3(.021,.161,.076),sky);
  vec3 green=mix(vec3(.002,.020,.023),glazeLight,day);
  green+=vec3(.007,.085,.063)*night*exp(-19.*abs(edge-.06));
  green+=(.026*night+day*sky)*vec3(.119,.155,.029)*strands;
  green*=ambient*depth*pattern*(1.-.72*min(1.,lanes));

  // Return image of the high iron trusses, distorted at the free surface.
  vec3 r=reflect(ray,normalize(vec3(-slope.x,1.,-slope.y)));
  vec2 ripple=textureLod(bathField,at*1.54,lod+2.).xy;
  vec2 paneAt=at+.46*ray.xz/max(.36,-ray.y)+.31*ripple+.05*slope;
  vec2 bars=.7071068*vec2(paneAt.x+paneAt.y,paneAt.x-paneAt.y);
  float rib=grid(bars,.243,pixel*1.45);
  float truss=grid(paneAt+.081,.398,pixel*1.45);
  float light=(1.-.81*max(rib,.77*truss))*(1.-.54*grid(bars,.03471,pixel*1.3));
  float vault=.34+.66*smoothstep(-.21,.36,at.x+.24*at.y);
  green+=vec3(.043,.071,.072)*light*(.072+.928*day)*vault*(1.-.77*sky);
  vec3 window=normalize(vec3(-.386,.89,-.29));
  float align=clamp(dot(window,r),0.,1.);
  float shimmer=pow(align,124.)*.28+pow(align,1340.)*6.8;
  green+=day*vec3(1.,.64,.25)*shimmer*(.27+.73*light);
  return green;
}

// In local distance units the two ends of the segment are at heights
// lo and hi. Project their silhouette onto the path along the eye ray.
float upright(vec2 at,vec2 toEye,float lo,float hi){
  float t=clamp(-dot(at,toEye)/max(.000001,dot(toEye,toEye)),lo,hi);
  return length(at+t*toEye);
}

vec3 promenade(vec3 pond,vec2 q,vec2 toward,vec2 sun,float aa,float sky,float day,float wear){
  float edge=q.y;
  float lit=(.12+.88*day)*(.54+.76*sky);
  float heel=1.-.44*stroke(edge-.021,.0021,aa);
  float grout=grid(q,halfEdge/34.,aa);
  vec3 stone=vec3(.69,.49,.287)*lit*(.73+.43*wear)*heel*(1.-.38*grout);
  stone=mix(stone,vec3(.104,.126,.094)*lit,stroke(edge-.0188,.0012,aa));
  stone+=gold*lit*stroke(edge-.024,.00145,aa);
  float drain=stroke(q.x-.2,.009,aa)*stroke(edge,.0058,aa);
  stone*=1.-drain*(.57+.42*stroke(fract(q.x*343.)-.5,.2,aa*343.));
  float shadow=stroke(edge-.032,.004,aa);
  vec3 col=mix(pond*(1.-.43*shadow),stone,disc(edge,.026,aa));
  float shade=stroke(q.y+.027*sun.y-.022,.003,.0019+aa);
  col*=1.-.33*shade*day;

  // Ladders face the sun. The shaded side has a slatted teak seat.
  float landing=smoothstep(-.09,.09,sun.y);
  float x=q.x+.023*toward.x;
  float rail=1.-landing*(1.-smoothstep(.017,.023,abs(x-.128)));
  rail*=smoothstep(.033,.048,x);
  float post=halfEdge/8.;
  float u=post*floor((q.x+.013*toward.x)/post+.5);
  float leg=upright(q-vec2(u,.022),toward,0.,.027);
  float bar=q.y+.027*toward.y-.022;
  float under=q.y+.012*toward.y-.022;
  float metal=max(stroke(leg,.002,aa),max(stroke(bar,.0023,aa),stroke(under,.0012,aa)));
  vec3 brass=lit*gold*(.041+.107*wear+.94*stroke(bar-.0008,.00066,aa));
  col=mix(col,brass,metal*rail);
  if(abs(q.x-.128)<.09){
    for(int i=0;i<2;i++){
      vec2 foot=q-vec2(.115+.026*float(i),.019);
      float side=upright(foot,toward,0.,.018);
      float wet=upright(foot-vec2(0.,.019),toward,-.013,.018);
      vec2 crown=foot+.024*toward;
      float loop=length(vec2(crown.x,max(.0,abs(crown.y-.0095)-.0095)));
      float ladder=min(loop,min(side,wet));
      col=mix(col,iron,landing*stroke(ladder,.0028,aa));
      col+=lit*vec3(.91,.721,.411)*landing*stroke(ladder,.00129,aa);
    }
    float seat=1.-landing;
    vec2 wood=q-vec2(.128,.011);
    vec2 b=abs(wood+.015*toward);
    float slats=1.-.72*stroke(b.y-.0033,.00072,aa);
    float back=stroke(wood.y-.006+.026*toward.y,.0019,aa)*disc(b.x,.035,aa);
    float top=disc(max(b.x-.032,b.y-.006),0.,aa);
    col*=1.-seat*.56*disc(max(abs(wood.x)-.035,abs(wood.y)-.009),.001,aa+.002);
    col=mix(col,vec3(.29,.103,.034)*lit*slats,seat*top);
    col=mix(col,gold*(.12+.55*wear)*lit,seat*back);
  }
  return col;
}

vec3 globes(vec3 col,vec2 q,vec2 toward,vec2 sun,float aa,float day,float mainHub){
  float r=length(q);
  vec3 medallion=gold*(.29+.41*day+.49*stroke(r-.011,.0014,aa));
  col=mix(col,medallion,disc(r,.015,aa));
  if(mainHub>.5||r>.248)return col;
  float shade=upright(q,sun,0.,.109);
  col*=1.-.52*day*disc(shade,.008,aa+.006);
  col+=gold*(.14+.41*night)*exp(-566.*r*r);
  float shaft=upright(q,toward,0.,.085);
  float foot=upright(q,toward,0.,.013);
  float collar=upright(q,toward,.074,.084);
  float mask=max(disc(shaft,.004,aa),max(disc(foot,.010,aa),disc(collar,.007,aa)));
  vec3 brass=gold*(.14+.36*day)*(.16+.51*stroke(shaft,.0014,aa));
  col=mix(col,brass,mask);
  // Closest approach to the sphere. The projected halo softens first
  // as the successive rows disappear into the humid outer galleries.
  vec2 rel=q+toward*.093;
  float dz=dot(rel,toward)/(1.+dot(toward,toward));
  float d=length(vec3(rel-dz*toward,dz));
  float emission=.83+.17*day;
  float core=disc(d,.0105,aa)*min(1.,.000113/(aa*aa));
  col=mix(col,lamp*8.6*emission,core);
  col+=lamp*emission*(.223*exp(-395.*d*d)+1.16*exp(-2660.*d*d));
  return col;
}

// One unattended life ring gives a scale to the central baths.
vec3 buoy(vec3 col,vec2 v,vec2 toward,float aa,float day){
  vec2 delta=v-vec2(.067,-.287)-.003*vec2(cos(.29*time),sin(.44*time));
  float r=length(delta);
  if(r>.198)return col;
  float phase=r*348.-time*5.2;
  float ripple=smoothstep(.017,.026,r)*(1.-smoothstep(.027,.184,r));
  col*=1.+.133*cos(phase)*ripple;
  col+=vec3(.45,.64,.65)*pow(.5+.5*cos(phase),9.)*ripple*(.031+.096*day);
  float shadow=length(delta+vec2(-.003,-.006));
  col*=1.-.64*stroke(shadow-.014,.006,aa);
  vec2 top=delta+.003*toward;
  float inside=length(top)-.014;
  float band=stroke(min(abs(top.x),abs(top.y)),.0023,aa);
  vec3 cork=mix(vec3(.82,.026,.008),vec3(.94,.817,.576),band);
  cork*=.28+.84*day+.39*disc(abs(inside+.001),.001,aa);
  return mix(col,cork,stroke(inside,.0046,aa));
}

// Two storeys of the open arcade, concentric with the aperture. Solve
// the lateral cylinder hit in site metres so a passer-by can see the
// same rows of pools through successive arches as the viewpoint moves.
vec3 gallery(vec3 color,vec2 start,vec2 travel,float pixel,float day,float radius,float bays){
  float period=6.2831853*radius/bays;
  float a=dot(travel,travel);
  float b=dot(start,travel);
  float c=radius*radius-dot(start,start);
  float depth=c/max(.0001,sqrt(b*b+a*c)+b);
  vec2 hit=start+depth*travel;
  float aa=clamp(.65*pixel*span*depth/well,.002,.138);
  float theta=atan(hit.y,hit.x);
  float x=period*(fract(theta*.15915494*bays+.5)-.5);
  float y=mod(depth+.79,4.82);
  float edge=.5*period-abs(x);
  float arc=length(vec2(x,max(0.,1.79-y)))-.5*period;
  float light=.18+.86*day*(.63-.33*hit.x/radius);
  float brass=stroke(arc+.128,.021,aa)+stroke(arc+.043,.015,aa);
  float structure=max(smoothstep(-.105-aa,-.105+aa,arc),disc(edge,.093,aa));
  vec3 pier=iron*light+gold*light*(.034+.31*brass);
  pier+=gold*light*.17*stroke(edge-.058,.011,aa);
  float top=stroke(arc+.196,.017,aa);
  vec3 view=mix(color,pier,structure);
  view=mix(view,gold*.42*light,top);
  // Two handrails stand in front of the drum. Repeat thin balusters
  // between the fluted piers, then pick out the rolled edges in brass.
  float posts=period/12.*(fract(12.*x/period+.5)-.5);
  float rail=max(stroke(y-3.85,.031,aa),stroke(y-4.18,.018,aa));
  float post=stroke(posts,.022,aa)*stroke(y-4.19,.34,aa);
  float band=stroke(y-4.64,.18,aa)+stroke(y-.056,.057,aa);
  float bead=stroke(y-4.51,.031,aa)+stroke(y-4.726,.024,aa);
  vec3 metal=iron+gold*light*(.078+.37*bead+.36*stroke(y-3.84,.016,aa));
  view=mix(view,metal,min(1.,max(max(rail,post),band)));
  float r=length(vec2(edge,y-3.24));
  float core=disc(r,.076,aa);
  view+=lamp*(core*4.3+.61*exp(-20.*r*r)+.105*exp(-2.2*r*r));
  return mix(color,view,disc(depth,well-.01,aa));
}

// At grazing angles the view passes through the first gallery and on
// to a second iron drum. It shares the same sightline and denser haze.
vec3 surround(vec3 color,vec2 start,vec2 travel,float pixel,float day,float r2){
  if(r2>2.54){
    vec3 farther=gallery(color,start,travel,pixel,day,14.25,30.);
    color=mix(color,farther,.61);
  }
  if(r2>1.085)color=gallery(color,start,travel,pixel,day,9.32,20.);
  return color;
}

vec3 lowerHall(vec2 v,vec3 ray,float pixel){
  float day=1.-night;
  float r2=dot(v,v);
  vec2 slope=-ray.xz/max(.04,-ray.y);
  vec2 start=v*span+slope*well;
  vec3 vapour=mix(vec3(.006,.017,.024),vec3(.113,.149,.153),day);
  // The paths disappear before the inverse chart runs out of precision.
  if(r2>3.5)return surround(vapour,start,-slope,pixel,day,r2);
  // A soft equatorial turn keeps the whole plane inside the unit disc.
  // Keep the derivative of that turn when projecting the verticals.
  float k=inversesqrt(sqrt(1.+r2*r2));
  vec2 q=k*vec2(v.y,-v.x);
  float q2=dot(q,q);
  mat2 frame=mat2(vec2(0.,-1.)+q*(q2*q.y),vec2(1.,0.)-q*(q2*q.x));
  vec2 p=triangle(q,frame);
  float aa=clamp(.65*pixel*k/max(.005,1.-q2),.00011,.048);
  vec2 path=vec2(.5*log((1.+p.x)/(1.-p.x)),p.y/(1.-dot(p,p)));
  vec2 toward=frame*slope;
  vec3 age=textureLod(bathWeather,v*.77,max(0.,log2(pixel*596.))).rgb;
  float lod=clamp(log2(pixel*float(textureSize(bathField,0).x)*3.1),0.,5.);
  vec2 waves=textureLod(bathField,v*3.1,lod).xy;
  waves+=.58*textureLod(bathField,vec2(-v.y,v.x)*4.57+.017*time,lod+.56).yx;
  float beam=v.x-.37*v.y+.184+.057*(age.g-.5);
  float sky=.043+.87*(1.-smoothstep(.15,.43,abs(beam)));
  sky+=.29*exp(-49.*(beam+.557)*(beam+.557));
  sky*=.47+.53*smoothstep(-.73,-.215,v.y);
  vec3 pond=water(p,frame,v,ray,waves*1.6,aa,pixel,sky,path.y,day,lod);
  vec2 sun=frame*sunDir.xz;
  vec3 color=promenade(pond,path,toward,sun,aa,sky,day,age.b);
  color=globes(color,path,toward,sun,aa,day,1.-step(.106,q2));
  color=buoy(color,v,slope,pixel*.65,day);
  // Sun from the high left window crosses suspended mist before reaching
  // the pools. The lines of scatter stay in the hall as the eye moves.
  float shaft=v.x-.61*v.y+.33;
  float dust=exp(-19.*(v.y+.57)*(v.y+.57));
  float rays=exp(-112.*shaft*shaft)+.56*exp(-586.*(shaft+.15)*(shaft+.15));
  color+=gold*day*dust*rays*(.19+.44*age.r);
  float fog=smoothstep(.57,1.04,q2)*(.61+.24*age.r)+.46*smoothstep(1.13,3.,r2);
  color=mix(color,vapour,min(1.,fog));
  return surround(color,start,-slope,pixel,day,r2);
}

// The braces, threaded rim and turned bosses are real opaque geometry.
// Keep their first visible surface under the plate and tint that image
// with the same glass as the open sections of the well.
void main(){
  vec3 ray=normalize(point-eye);
  vec2 v=(point.xz-court+ray.xz*(well/max(.04,-ray.y)))/span;
  float pixel=max(.00001,max(length(dFdx(v)),length(dFdy(v))));
  ivec2 ij=ivec2(gl_FragCoord.xy);
  vec2 uv=gl_FragCoord.xy/vec2(textureSize(opaqueDepth,0));
  float z=texelFetch(opaqueDepth,ij,0).x;
  vec4 h=viewProjectionInverse*vec4(uv*2.-1.,z*2.-1.,1.);
  vec3 at=h.xyz/max(.000001,h.w);
  vec2 inWell=at.xz-court;
  vec3 through;
  if(at.y>=-1.88&&at.y<=.003&&dot(inWell,inWell)<50.8){
    through=texelFetch(opaqueColor,ij,0).rgb;
  }else{
    through=lowerHall(v,ray,pixel);
  }

  vec3 patina=texture(bathWeather,point.xz*.78).rgb;
  vec2 sides=min(pane,1.-pane);
  float edge=min(sides.x,sides.y);
  float bevel=1.-smoothstep(.003,.011,edge);
  float fresnel=.026+.748*pow(1.-clamp(-ray.y,0.,1.),5.);
  vec3 reflected=.46*haze;
  if(mirrorEnabled>.5){
    vec4 clip=mirrorVP*vec4(point.x,-.11,point.z,1.);
    vec2 sampleAt=.5+.5*clip.xy/max(.0001,clip.w);
    sampleAt+=(patina.rg-.5)*.00031+.0013*bevel*(pane-.5);
    float border=max(abs(sampleAt.x-.5),abs(sampleAt.y-.5));
    vec3 room=textureLod(mirrorColor,sampleAt,1.18+bevel).rgb;
    reflected=mix(reflected,room,1.-smoothstep(.434,.5,border));
  }
  vec3 image=through*vec3(.944,.986,.969)*(1.-.19*bevel);
  image=mix(image,reflected,fresnel);
  vec3 bounce=vec3(ray.x,-ray.y,ray.z);
  image+=sunRadiance*pow(max(0.,dot(bounce,sunDir)),780.)*.184;
  image+=bevel*(.035+.078*patina.g)*mix(vec3(.68,.87,.89),vec3(.07,.17,.22),night);
  result=vec4(clamp(image,vec3(.0),vec3(64.)),.24);
}
`,wa=`precision highp float;
invariant gl_Position;
uniform mat4 projectionMatrix,viewMatrix;
in vec3 position,normal;
in vec4 dye;
in vec2 uv;
#include <placement>
#ifndef SUN
uniform float time,reflected;
uniform vec3 eye;
uniform mat4 boueePose;
out vec3 localPos,localNormal,point,frameX,frameY,frameZ;
out vec4 colorKind;
out vec2 st;
out float relay;
#include <refraction>
#endif
void main(){
  vec3 a=position;
  float id=floor(255.*dye.a+.5);
  mat3 basis;
#ifdef SUN
  if(id==55.||id==12.||id==29.){
    gl_Position=vec4(3.,3.,1.,1.);
    return;
  }
  vec3 p=throughBath(a,basis);
#else
  vec3 n=normal;
  // The ring moves within the first bay. Save its physical coordinates
  // for the waterline and caustics before projecting the immersed side.
  bool ring=bathInfo.z==-2.;
  if(ring){
    a=(boueePose*vec4(a,1.)).xyz;
    n=mat3(boueePose)*n;
  }
  if(id==28.){
    vec2 d=a.xz-vec2(-1.931,17.816);
    float r=length(d);
    if(a.y<.823){
      float phase=190.*r-10.*time,amp=.0025/(1.+r*16.);
      a.y+=amp*sin(phase);
      n.xz-=sign(n.y)*190.*amp*cos(phase)*d/max(.002,r);
    }else{
      a.x+=.0012*sin(a.y*96.+time*25.)*(1.-smoothstep(.82,1.05,a.y));
    }
  }
  if(id==24.||id==33.||id==35.){
    float angle=-6.2831853*sign(a.z)*fract(time/(id==24.?60.:id==33.?3600.:43200.));
    float c=cos(angle),s=sin(angle);
    mat2 f=mat2(c,s,-s,c);
    vec2 o=vec2(-1.67,4.88);
    a.xy=o+f*(a.xy-o);
    n.xy=f*n.xy;
  }
  vec3 p=throughBath(a,basis);
  if(!ring&&abs(p.y+.104)<.235&&length(p.xz-vec2(-2.55,2.8))<.555){
    p.y+=.009*sin(time*2.9)+.005*sin(time*5.7);
  }
  localPos=a;localNormal=n;
  frameX=basis[0];frameY=basis[1];frameZ=basis[2];
  point=p;st=uv;
  relay=bathInfo.z;
  colorKind=vec4(pow(dye.rgb,vec3(2.2)),id);
  if((ring||relay>=0.)&&reflected<.5&&p.y<-.11&&bathInfo.y<.5&&distance(p.xz,vec2(0.,26.666382))>7.5)p.y=bathApparentY(p,eye);
#endif
  gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
#ifndef SUN
  if(ring&&reflected>.5){
    // The oblique mirror clips at the deck to hide its underside.
    // z+w is proportional to signed distance from that plane. Move
    // its zero to the waterline for the ring, keeping depth ordering.
    vec4 line=projectionMatrix*(viewMatrix[3]-.11*viewMatrix[1]);
    gl_Position.z-=line.z+line.w;
  }
#endif
}
`,za=`precision highp float;
precision highp int;
in vec3 localPos,localNormal,point,frameX,frameY,frameZ;
in vec4 colorKind;
in vec2 st;
in float relay;
out vec4 result;
uniform float time,night,reflected,mirrorEnabled,torchPower,contactGI;
uniform vec3 sunDir,sunRadiance,eye,haze;
uniform vec4 lampFrom,lampTo;
uniform mat4 mirrorVP,torchVP,boueePose;
uniform sampler2D mirrorColor,opticsTable,lightGrid,bathReflets;
float sat(float v){return clamp(v,0.,1.);}
#include <visitor>
#include <lampGrid>
#include <finish>
#include <indirect>
#include <visibility>
#include <caustic>

float liveAt(float off){
  float t=mod(time,144.);
  return 1.-(1.-smoothstep(122.,136.,t))*smoothstep(off-.05,off+.07,t);
}
float circuit(vec3 p){
  if(relay>1.)return liveAt(relay);
  float sweep=76.25+15.75*(.5+atan(p.x,-p.z-.00003)/6.283185)+.012*length(p.xz);
  float t=mod(time,144.);
  return 1.-(1.-smoothstep(122.,136.,t))*smoothstep(sweep-2.,sweep+2.,t);
}
float passingLight(vec3 p){
  vec3 a=p-lampFrom.xyz,b=p-lampTo.xyz;
  vec2 d=vec2(dot(a,a),dot(b,b));
  return dot(1.-smoothstep(.1024,.36,d),vec2(lampFrom.w,lampTo.w));
}
vec3 microfacet(vec3 N,vec3 V,vec3 L,vec3 f0,float roughness){
  vec3 H=normalize(V+L);
  float vn=max(.003,dot(V,N)),ln=max(.003,dot(L,N)),hn=max(0.,dot(H,N));
  float a=max(.0035,roughness*roughness),a2=a*a;
  float m=hn*hn*(a2-1.)+1.;
  float g=.5/(ln*sqrt(vn*vn*(1.-a2)+a2)+vn*sqrt(ln*ln*(1.-a2)+a2));
  vec3 f=mix(f0,vec3(1.),pow(1.-max(0.,dot(H,V)),5.));
  return f*(a2*.31831*g/(m*m));
}
vec3 opal(vec3 v,vec3 N,vec3 V,vec3 diffuse,vec3 f0,float rough,vec3 flux){
  float d2=max(dot(v,v),.06);
  vec3 L=v*inversesqrt(d2);
  return flux*max(0.,dot(L,N))*(diffuse+microfacet(N,V,L,f0,max(.215,rough)))/(.14+d2);
}
// Octahedral directions, Y up. Keep the 8px gutter sampled only by the
// filter. Daylight, the switched opals and the submerged ports are
// separate bases. At closing the handrails still pick up the green water.
vec3 bathRadiance(vec3 hit,float row,float mip,float day,float lamps){
  vec3 d=hit-vec3(0.,1.7+6.5*row,0.);
  vec2 q=d.xz/max(.001,dot(abs(d),vec3(1.)));
  if(d.y<0.)q=(1.-abs(q.yx))*(2.*step(vec2(0.),q)-1.);
  vec2 uv=vec2(.25,.25+.5*row)+q*(120./512.);
  vec3 sky=textureLod(bathReflets,uv,mip).rgb;
  vec3 bulb=textureLod(bathReflets,uv+vec2(.5,0.),mip).rgb;
  vec3 electric=bulb.r*lamps*vec3(.842,.425,.17)+vec3(.19*bulb.g,bulb.gb);
  return 6.*(sky*mix(vec3(.021,.049,.081),vec3(1.),day)+electric);
}
vec3 bathGloss(vec3 p,vec3 ray,float rough,float day,float lamps){
  // Project against the local bay. This keeps reflected rafters at
  // ceiling height as the observer moves from the water to the gallery.
  vec2 a=abs(p.xz);
  vec2 offset=p.xz*(1.-smoothstep(vec2(11.),vec2(22.),a));
  vec3 origin=vec3(offset.x,clamp(p.y,.018,18.55),offset.y);
  vec3 wall=vec3(16.,9.35,16.);
  vec3 path=(wall-(origin-vec3(0.,9.25,0.))*sign(ray))/max(abs(ray),vec3(.0001));
  vec3 hit=origin+ray*max(.15,min(min(path.x,path.z),path.y));
  float mip=clamp(log2(1.+46.*rough*rough),.85,3.7);
  float row=smoothstep(4.,6.36,p.y);
  if(row<=.0||row>=1.)return bathRadiance(hit,row,mip,day,lamps);
  return mix(bathRadiance(hit,0.,mip,day,lamps),bathRadiance(hit,1.,mip,day,lamps),row);
}
void main(){
  vec3 p=point,V=normalize(eye-p);
  bool ring=relay< -1.5;
  mat3 basis=mat3(frameX,frameY,frameZ);
  mat3 cof=mat3(cross(frameY,frameZ),cross(frameZ,frameX),cross(frameX,frameY));
  bathRoomPoint=p;
  bathEyeDir=normalize(V*cof);
  vec3 g=normalize(localNormal);
  if(dot(g,bathEyeDir)<0.)g=-g;
  vec3 face=normalize(cof*g),N;
  float kind=colorKind.a,rough,metal,film,ao;
  vec3 albedo=colorKind.rgb;
  // Keep the weave attached to the cork while it yaws and rolls.
  vec3 materialPos=localPos;
  if(ring){
    mat3 toCork=transpose(mat3(boueePose));
    materialPos=toCork*(localPos-boueePose[3].xyz);
    g=toCork*g;
    bathEyeDir=toCork*bathEyeDir;
  }
  bathSurface(materialPos,g,st,kind,albedo,N,rough,metal,film,ao);
  if(ring)N=mat3(boueePose)*N;
  bool clockFace=abs(kind-38.)<.48;
  if(clockFace){
    albedo=mix(albedo,colorKind.rgb,.8);
    rough=.32;metal=.0;
  }
  N=normalize(cof*N);
  float day=1.-night,lamps=circuit(p),dist=length(eye-p);
  vec3 light;
  float share=0.;
  if(kind>54.5&&kind<55.5){
    float align=max(0.,dot(-V,sunDir));
    vec3 pane=textureLod(bathWeather,localPos.xz*.092+localPos.y*.037,1.).rgb;
    float structure=.62+.53*pane.r+.22*pane.g;
    vec3 sky=mix(vec3(.064,.094,.145),vec3(.56,.39,.256),pow(align,4.));
    sky+=vec3(1.,.699,.39)*(1.05*pow(align,29.)+31.*pow(align,1340.));
    light=(.257+1.06*colorKind.rgb)*(.36+.77*bathTransmission(p))*structure*mix(vec3(.002,.005,.0091),sky,day);
  }else if(abs(kind-12.)<.48){
    float limb=max(0.,dot(face,V));
    // A blown opal has a dense cool rim, a warm heart and a shadow at
    // the crown. Leave range for the specular filament in the HDR buffer.
    float cusp=smoothstep(.57,.98,abs(face.y));
    float rib=cos(32.*atan(face.z,face.x+.0001))*(1.-smoothstep(3.,11.,dist));
    float glass=(.13+.87*pow(limb,1.27))*(1.-.52*cusp)*(.98+.038*rib);
    vec3 pearl=vec3(.134,.119,.099)*day+vec3(.008,.015,.017)*night;
    vec3 wick=vec3(3.82,1.92,.574)*glass+vec3(3.21,2.23,1.09)*pow(limb,10.);
    light=mix(pearl,wick+vec3(.225,.151,.069),lamps);
    light+=lamps*passingLight(p)*(.54*wick+vec3(.71,.446,.14));
  }else if(abs(kind-29.)<.48){
    light=vec3(1.05,6.41,3.55);
  }else{
    float localSun;
    vec3 poolLight;
    vec3 indirect=bathIndirect(p,face,day+.021*night,lamps,1.,localSun,poolLight);
    vec3 gain=mix(.45,1.,contactGI)*vec3(.684,.727,.808);
    indirect*=gain;
    bool shaft=(relay<0.&&!ring)||distance(p.xz,vec2(0.,26.666382))<7.5;
    bool immersed=!shaft&&localPos.y<-.11;
    // At depth, the roof shadow belongs to the point where the ray
    // enters the water. Use that same crossing on the curled section.
    vec3 incoming=sunDir,receiver=p,receiverNormal=face;
    float throughput=1.;
    if(immersed){
      vec3 up=normalize(frameY);
      float air=dot(sunDir,up);
      if(air>.0){
        incoming=-refract(-sunDir,up,1./1.333);
        float water=dot(incoming,up),path;
        vec2 shift=bathCrossing(up,incoming,water,-.11-localPos.y,path);
        receiver=p+incoming*path;
        receiverNormal=up;
        localSun=bathAperture(localPos.xz+shift);
        if(!ring&&up.y>.999&&max(abs(p.x),abs(p.z))<8.01){
          // Intersect the actual floating plane with the refracted ray.
          // A moving object must never leave a shadow in the static map.
          vec3 a=boueePose[1].xyz,delta=receiver-boueePose[3].xyz;
          delta-=incoming*dot(delta,a)/max(.2,dot(incoming,a));
          float penumbra=.012+.007*path;
          localSun*=smoothstep(.094-penumbra,.094+penumbra,abs(length(delta)-.364));
        }
        throughput=air/water;
      }else localSun=.0;
    }
    float shadow=localSun*bathShadow(receiver,receiverNormal);
    vec3 diffuse=albedo*(1.-metal),f0=mix(vec3(.043),albedo,metal);
    float nv=max(0.,dot(N,V)),nl=max(0.,dot(N,incoming));
    vec3 direct=sunRadiance*nl*shadow*throughput;
    vec3 sunSpec=microfacet(N,V,incoming,f0,max(.107,rough));
    vec3 key=direct*(diffuse*.31831+min(sunSpec,vec3(12.)));
    vec3 R=reflect(-V,N);
    vec3 ambient=mix(vec3(.003,.012,.013),vec3(.04,.068,.058),day);
    vec3 env=mix(ambient,haze,.12+.7*max(0.,R.y));
    env+=day*vec3(.81,.573,.334)*pow(max(0.,dot(R,sunDir)),6.);
    if(!immersed&&dist<44.&&rough<.61){
      float weight=(1.-smoothstep(27.,44.,dist))*(1.-smoothstep(.28,.61,rough));
      vec3 room=bathGloss(p,R,rough,day,lamps);
      env=mix(env,room,.94*weight);
    }
    if(reflected<.5&&mirrorEnabled>.5&&p.y>-.09&&p.y<1.225&&face.y>.78&&V.y>.0){
      // Trace the reflected eye ray back to the common water plane.
      // Shift the hit by twice the offset between the two planes.
      // Project a point on the specular ray as well, so distortion is
      // measured in camera space even when looking across the tiles.
      vec4 h=mirrorVP*vec4(p.x,-.22-p.y,p.z,1.);
      vec4 delta=mirrorVP*vec4(R,0.);
      vec4 hit=h+delta*min(11.,2.8/max(.21,R.y));
      vec2 uv=.5+.5*hit.xy/max(.01,hit.w);
      float edge=max(abs(uv.x-.5),abs(uv.y-.5));
      vec3 image=textureLod(mirrorColor,uv,min(5.,rough*8.4)).rgb;
      env=mix(env,image,(1.-smoothstep(.412,.498,edge))*(.11+.89*film));
    }
    vec3 fresnel=mix(f0,vec3(1.),pow(1.-nv,5.));
    if(p.y>=-.09&&face.y>.78){
      float wet=film*film;
      fresnel*=mix(.54+wet,1.,metal);
      diffuse*=1.-wet*(.172+.8*pow(1.-nv,4.));
    }
    light=ao*(diffuse*indirect+env*fresnel*(1.-.84*rough))+key;
    if(abs(kind-6.)<.48)light+=passingLight(p)*lamps*albedo*vec3(.61,.456,.27);
    if(p.y<15.&&p.y>-.11&&dist<49.){
      ivec2 base=bathLampBase(p);
      for(int i=0;i<6;i++){
        vec4 lamp=texelFetch(lightGrid,base+ivec2(i,0),0);
        if(lamp.w==0.)break;
        vec3 delta=lamp.xyz-p;
        float falloff=1.-smoothstep(13.,52.,dot(delta,delta));
        float energy=liveAt(abs(lamp.w))*falloff;
        if(energy<.001)continue;
        float power=bathLampPower(lamp);
        light+=opal(delta,N,V,diffuse*.31831,f0,rough,energy*power*vec3(.842,.425,.17))*
          (1.-smoothstep(39.,49.,dist));
      }
    }
    if(abs(kind-45.)<.48){
      // A low wattage light inside the leaded glass. Both sides still
      // catch the glasshouse and go cool as the current cuts out.
      float rib=dot(p,vec3(13.71,2.77,15.92));
      vec3 lens=textureLod(bathWeather,p.xy*.28+p.z*vec2(.302,.163),.81).rgb;
      float leaded=.73+.34*lens.r+.12*sin(rib+4.*lens.b);
      light=light*.36+colorKind.rgb*leaded*(vec3(.143,.19,.236)*day+vec3(.844,.635,.407)*lamps);
      light+=env*fresnel*(.66+.8*lens.b);
    }
    if(immersed){
      vec3 tank=vec3(7.98*sign(localPos.x),-1.,4.*sign(localPos.z));
      vec3 d=basis*(tank-localPos);
      light+=opal(d,N,V,diffuse*.31831,f0,rough,vec3(1.61,5.47,3.15));
      float depth=-.11-localPos.y;
      light*=exp(-depth*vec3(.48,.111,.169));
    }
    // The projected ripple belongs to the diffuse light from the pool.
    // Use the same directional visibility, contact and AO as its steady
    // component, so a lit patch cannot jump onto a shaded prop behind it.
    poolLight*=ao*gain;
    vec3 caustic=shaft?vec3(0.):diffuse*bathFocus(p,localPos,immersed?N:face,sunDir,night,shadow,time,poolLight);
    if(clockFace){
      // The clock shares the night-watch feed. Its dim backlight keeps
      // the hands legible after the main opals switch off.
      light+=colorKind.rgb*mix(vec3(.24,.18,.11),vec3(.036,.024,.012),night);
      caustic*=.15;
    }
    light+=caustic;
    if(immersed)key+=caustic*day;
    // The returned lane at the east is lit through the pool below.
    // The normal component travels along the coiling wall.
    if(frameY.y<.995&&localPos.y<.1){
      float bounce=max(0.,dot(N,normalize(frameY+vec3(-.25,-.28,-.38))));
      float returned=.14+.72*bounce;
      light+=diffuse*returned*vec3(.118,.178,.134)*day;
    }
    if(torchPower>0.){
      vec4 h=torchVP*vec4(p+vec3(160.,0.,13.),1.);
      vec2 q=h.xy/max(h.w,.001);
      if(h.w>.065&&h.w<33.&&length(q-.5)<.5){
        vec3 lamp=textureLod(opticsTable,(.5+q*383.)/vec2(512.,384.),0.).rgb;
        light+=torchPower*lamp*max(0.,dot(V,N))*(diffuse+microfacet(N,V,V,f0,rough))/(.67+h.w*h.w);
      }
    }
    share=clamp(dot(key,vec3(.25,.65,.1))/(.04+dot(light,vec3(.25,.65,.1))),0.,1.);
    // The shared resolve deliberately skips interfaces. Carry the shadow
    // of the bather in the transmitted image of the submerged mosaics.
    if(!shaft&&reflected<.5&&eye.y>-.11&&p.y<-.11&&dist<13.){
      light*=visitorVisibility(p+vec3(160.,0.,13.),dist,1.+share,1./float(textureSize(mirrorColor,0).y));
    }
  }
  if(reflected>.5)light=mix(haze,light,exp(-.011*dist));
  result=vec4(max(light,vec3(0.)),1.+share);
}
`,je=`in vec4 bathOrigin,bathSide,bathInfo;

// Derivatives of the same bilinear chart used to support feet, rungs
// and swimming. A unit cell in the east arcade continues up and over.
vec3 throughBath(vec3 local,out mat3 jacobian){
  vec2 du=bathOrigin.zw+bathSide.zw*local.z;
  vec2 dv=bathSide.xy+bathSide.zw*local.x;
  vec2 xz=bathOrigin.xy+du*local.x+bathSide.xy*local.z;
  vec3 p=vec3(xz.x,local.y+bathInfo.x,xz.y);
  vec3 x=vec3(1.,0.,0.),y=vec3(0.,1.,0.),z=vec3(0.,0.,1.);
  if(bathInfo.y>.5){
    float r=7.12,start=41.332764;
    float t=clamp((p.x-start)/r,0.,3.14159265),c=cos(t),s=sin(t);
    x=vec3(c,s,0.)*(p.x>start+3.14159265*r?1.:1.-p.y/r);
    y=vec3(-s,c,0.);
    p.xy=vec2(start,r)+y.xy*(p.y-r)+vec2(min(0.,start+3.14159265*r-p.x),0.);
  }
  jacobian=mat3(x*du.x+z*du.y,y,x*dv.x+z*dv.y);
  return p;
}
`,ve=`uniform mat4 brassVP;
uniform sampler2D brassDepth;
// The two transverse axes of the orthographic sun camera travel with
// a sun ray. Reuse the same patch of roof for the receiver and for every
// intervening drop of mist. The dark bays have an extra layer of linen
// blinds above the glass, the narrow clear lights are left uncovered.
float bathVerriere(vec2 xy){
  vec2 pane=(xy-.5)*vec2(110.,94.);
  vec2 span=vec2(pane.x*.824+pane.y*1.21,pane.y*1.71-pane.x*.584);
  vec2 u=(span+vec2(3.2,2.1))/24.;
  vec2 grid=abs(fract(u)-.5);
  float veil=1.-smoothstep(.129,.255,max(grid.x,grid.y));
  float slits=1.-smoothstep(.044,.094,abs(fract(4.*u.x)-.5));
  // One short awning over the entrance is wound back. Its opening
  // lights a diagonal through the water behind the west ladder.
  vec2 opening=abs(pane-vec2(4.32,-3.93));
  float clear=(1.-smoothstep(1.63,2.1,opening.x))*(1.-smoothstep(2.42,3.37,opening.y));
  return .023+.977*max(max(clear,veil),slits*(.18+.64*smoothstep(.15,.43,grid.y)));
}
float bathTransmission(vec3 p){
  return bathVerriere((brassVP*vec4(p,1.)).xy*.5+.5);
}
float bathShadow(vec3 p,vec3 n){
  vec3 q=(brassVP*vec4(p+n*.013,1.)).xyz*.5+.5;
  float edge=max(abs(q.x-.5),abs(q.y-.5));
  if(edge>.497)return .38;
  vec2 size=vec2(textureSize(brassDepth,0));
  vec2 uv=q.xy*size-.5;
  vec2 t=fract(uv);
  ivec2 base=ivec2(floor(uv));
  vec3 a=vec3(1.-t.x,1.,t.x),b=vec3(1.-t.y,1.,t.y);
  float mask=0.;
  for(int j=0;j<3;j++)for(int i=0;i<3;i++){
    float d=texelFetch(brassDepth,base+ivec2(i-1,j-1),0).r;
    mask+=a[i]*b[j]*smoothstep(q.z-.0004,q.z-.000018,d)*.25;
  }
  return mix(mask*bathVerriere(q.xy),.38,smoothstep(.43,.497,edge));
}
`,Ge=`uniform highp sampler3D bathVolume;
uniform sampler2D bathContacts;

// Keep probe rows on both sides of the gallery and just above the deck.
// The wide outer cells cover the five ways beyond each of the four piers.
vec3 bathProbe(vec3 p){
  vec2 a=abs(p.xz);
  vec2 u=48.+sign(p.xz)*(2.*min(a,13.)+clamp(a-13.,0.,10.)+.375*max(a-23.,vec2(0.)));
  float v=clamp((p.y+2.25)/.6,0.,4.)+clamp((p.y-.15)/.75,0.,7.)
    +clamp((p.y-5.4)/.58,0.,2.)+clamp((p.y-6.56)/1.22,0.,2.)
    +clamp((p.y-9.)/2.75,0.,4.);
  return (clamp(vec3(u.x,v,u.y),vec3(0.),vec3(96.,19.,96.))+.5)/vec3(194.,40.,194.);
}

// In the two unused openings pack the landing at 30 samples per tread
// and both halves of the long west stair at 24 samples per tread.
// R is ambient visibility. G bounds the visibility of the solar disc
// near the receiver, covering the bias on the live shadow map.
vec2 bathContactLight(vec3 p,vec3 n){
  float extent=max(abs(p.x),abs(p.z));
  if(n.y>.42&&p.x< -17.5&&p.x> -35.&&abs(p.z-9.55)<1.59&&abs(p.y)<.033){
    vec2 local=vec2((p.z-9.55)/1.5,p.x+26.25);
    vec2 uv=vec2(local.x+7.9375,local.y)/32.+.5;
    vec2 light=textureLod(bathContacts,vec2(uv.x,.5+.5*uv.y),0.).rg;
    float edge=max(abs(local.x)/1.0625,abs(local.y)/8.75);
    return mix(light,vec2(1.),max(smoothstep(.935,.995,edge),smoothstep(.006,.033,abs(p.y))));
  }
  if(n.y<=.42||extent>=15.98||extent<7.94)return vec2(1.);
  vec2 q=p.xz;
  float layer=0.,height=0.;
  if(abs(p.x+10.25)<1.02&&p.z>=-5.2&&p.z<7.62&&p.y>.12&&abs(p.y-.5*(7.6-p.z)-.08)<.114){
    float halfFlight=step(1.2,p.z);
    q=vec2(3.125*(p.x+10.25)+7.*(halfFlight-.5),2.34375*(p.z+2.-6.4*halfFlight));
    layer=1.;
    height=.16*min(40.,ceil((7.619-p.z)/.32));
  }else if(p.y>6.36){
    layer=1.;
    height=6.4;
  }else if(abs(p.x)<3.36&&p.z>=8.983&&p.z<14.&&p.y>.12){
    q=vec2(2.25*p.x,3.125*(p.z-11.5));
    height=.15*min(8.,ceil((p.z-8.984)/.3));
  }
  float distanceToFloor=abs(p.y-height);
  if(distanceToFloor>.033)return vec2(1.);
  vec2 uv=q/32.+.5;
  vec2 light=textureLod(bathContacts,vec2(uv.x,.5*(uv.y+layer)),0.).rg;
  return mix(vec2(1.),light,smoothstep(.42,.91,n.y)*(1.-smoothstep(.006,.033,distanceToFloor)));
}

// All three bases are E / pi, before the receiver's albedo. Direct sun,
// opal globes and the recessed lights are resolved by the surface shader.
vec3 bathIndirect(vec3 p,vec3 N,float day,float lamps,float pools,out float localSun,out vec3 poolLight){
  localSun=1.;
  poolLight=vec3(0.);
  float radius=length(p.xz);
  vec3 horizon=mix(vec3(.044,.064,.071),vec3(.152,.192,.245),.5+.5*N.y)*day
    +vec3(.009,.0045,.0018)*lamps+vec3(.003,.019,.016)*pools*(.61-.39*N.y);
  if(radius>=54.)return horizon;
  vec3 q=bathProbe(p+N*vec3(.196,.16,.196));
  vec3 side=.5*step(N,vec3(0.));
  vec4 x=textureLod(bathVolume,q+vec3(side.x,0.,0.),0.);
  vec4 y=textureLod(bathVolume,q+vec3(side.y,.5,0.),0.);
  vec4 z=textureLod(bathVolume,q+vec3(side.z,0.,.5),0.);
  vec3 w=N*N;
  vec4 e=x*x*w.x+y*y*w.y+z*z*w.z;
  vec3 light=e.rgb*(1.44*day)+e.a*lamps*vec3(.4,.193,.071);
  if(pools>.0){
    // The lamps under the water have a distinct angular distribution.
    // Store their six green integrals with the measured R/G and B/G
    // after absorption, refraction and reflection from the mosaic.
    vec4 a=textureLod(bathVolume,q+vec3(0.,.5,.5),0.);
    vec4 b=textureLod(bathVolume,q+vec3(.5),0.);
    vec3 fill=mix(vec3(a.x,a.z,b.x),vec3(a.y,a.w,b.y),2.*side);
    // Include the diffuse return off the white liner in the lamp gain.
    poolLight=vec3(1.25*b.z,1.,1.25*b.w)*(.36*1.24*pools*dot(w,fill*fill));
    light+=poolLight;
  }
  vec2 contact=bathContactLight(p,N);
  light*=contact.x;
  localSun=contact.y;
  float fade=smoothstep(42.,54.,radius);
  poolLight*=contact.x*(1.-fade);
  return mix(light,horizon,fade);
}

vec3 bathIndirect(vec3 p,vec3 N,float day,float lamps,float pools,out float localSun){
  vec3 poolLight;
  return bathIndirect(p,N,day,lamps,pools,localSun,poolLight);
}

vec3 bathIndirect(vec3 p,vec3 N,float day,float lamps,float pools){
  float localSun;
  return bathIndirect(p,N,day,lamps,pools,localSun);
}
`,ka=`// Canonical metres before the hall is folded. Surface IDs come from
// large/workshop.js. Pigment is sRGB, the other planes are linear.
uniform sampler2D bathPigment,bathRelief,bathWeather;
vec3 bathEyeDir=vec3(0.),bathRoomPoint=vec3(0.);

vec3 bathSeed(vec2 cell){
  vec3 h=fract(cell.xyx*vec3(.1031,.1030,.0973));
  h+=dot(h,h.yzx+33.33);
  return fract((h.xxy+h.yzz)*h.zyx);
}

// Cast-off water after leaving the basin. One pair of heels follows the
// brass gutter, another turns towards the changing-room hatch. Keep the
// shape in site metres so a trail can cross between two skew tile charts.
float bathPrint(vec2 p,float pixel,float broken){
  if(abs(p.x)>.54||p.y<-.17||p.y>5.3||pixel>.054)return 0.;
  float i=floor(p.y/.561+.5),foot=2.*mod(i,2.)-1.;
  vec3 jitter=bathSeed(vec2(i,7.53))-.5;
  float y=p.y-i*.561-.082*jitter.x;
  float turn=.114+.045*jitter.y+.17*foot*cos(i*.49);
  float x=(p.x-.186*sin(i*.49)-.04*jitter.z)*foot-.091-turn*y;
  if(abs(x)>.093||abs(y)>.165)return 0.;
  float heel=length(vec2(x+.001,y+.079)*vec2(1.,.809))-.032;
  float ball=length(vec2(x+.001,y-.042)*vec2(.908,1.))-.045;
  float arch=length(vec2(x-.024,y+.016)*vec2(1.,.33))-.018;
  float k=clamp(floor((x+.05)*46.),0.,4.);
  vec2 toe=vec2(-.037+.022*k,.112-.0031*k*k+.001*k);
  float pad=length(vec2(.97,.804)*(vec2(x,y)-toe))-(k==0.?.014:.010-.00075*k);
  float d=min(min(heel,ball),min(arch,pad))+.011*(broken-.45);
  return (1.-.093*i)*(1.-smoothstep(-.003-pixel,.003+pixel,d));
}

// A slow, oblique moisture field breaks up the repeat across a whole bay.
vec2 bathDrain(vec2 q){return .069*q+.043*vec2(-q.y,q.x);}

// Take derivatives before crossing either a tile boundary or the wrapped
// apron. Fade unresolved relief before it can read a neighbouring material.
vec3 bathSwatch(vec2 q,vec2 dx,vec2 dy,vec3 cell,float base,out vec3 maps){
  float footprint=max(dot(dx,dx),dot(dy,dy));
  float weight=1.-smoothstep(.0012,.012,footprint);
  maps=vec3(0.,0.,base);
  if(weight<=0.)return vec3(1.);
  vec2 uv=.25*(cell.xy+cell.z*(.03125+.9375*fract(q)));
  float extent=.234375*cell.z;
  vec2 a=extent*clamp(dx,-.034,.034),b=extent*clamp(dy,-.034,.034);
  vec3 relief=textureGrad(bathRelief,uv,a,b).rgb;
  maps=mix(maps,vec3(2.*relief.rg-1.,relief.b),weight);
  return mix(vec3(1.),textureGrad(bathPigment,uv,a,b).rgb*(1./.36),weight);
}

// A glazed tile sits on two bevels and a flat recessed mortar bed.
// Intersect the eye ray with both ramps analytically, taking the deeper
// cut where two trenches meet. All dimensions below are in metres.
vec2 bathBed(vec2 d,vec2 ray,float gap,float bevel,float depth){
  float lip=gap+bevel;
  float k=bevel/depth;
  vec2 first=(lip-d)/max(vec2(.001),k-ray);
  vec2 last=(lip+d)/max(vec2(.001),k+ray);
  vec2 z=clamp(min(first,last),0.,depth);
  return d-ray*max(z.x,z.y);
}

float bathJoints(vec2 q,vec2 aa,vec2 ray,float pitch,bool deck,bool mosaic,
  float loss,out vec2 tilt,out float edge){
  float gap=mosaic?.00103:deck?.00226:.00157;
  float bevel=mosaic?.00178:deck?.0042:.00343;
  float depth=mosaic?.00086:deck?.0018:.00157;
  gap+=loss*bevel*.84;
  vec2 d=(fract(q/pitch+.5)-.5)*pitch;
  vec2 fade=1.-smoothstep(vec2(.38),vec2(2.4),aa/bevel);
  d=bathBed(d,ray*fade,gap,bevel,depth);
  // Integrate over the pixel, including a subpixel strip. Far from the
  // eye the two axis coverages independently converge to their averages.
  vec2 overlap=min(d+aa,vec2(gap))-max(d-aa,vec2(-gap));
  vec2 seam=clamp(overlap/(2.*aa),0.,1.);
  seam=mix(seam,vec2(2.*gap/pitch),smoothstep(vec2(.19),vec2(.48),aa/pitch));
  vec2 t=clamp((abs(d)-gap)/bevel,0.,1.);
  vec2 arch=4.*t*(1.-t);
  tilt=-sign(d)*arch*fade*(depth/bevel)*(1.-seam.yx);
  edge=1.-smoothstep(gap,gap+bevel*2.7,min(abs(d.x),abs(d.y)));
  edge*=max(fade.x,fade.y);
  return seam.x+seam.y-seam.x*seam.y;
}

// A bead adds a rounded glint and a dark wet footprint. Individual drops
// disappear under a continuous film and once smaller than a pixel.
void bathBeads(vec2 q,float pixel,float spray,inout vec2 tilt,
  inout vec3 dye,inout float rough,inout float film){
  if(pixel>.006||spray<.04||film>.93)return;
  vec2 lattice=q*52.;
  vec3 rnd=bathSeed(floor(lattice)+17.36);
  vec2 d=fract(lattice)-.209-.582*rnd.xy;
  float r=.044+.124*rnd.y*rnd.y;
  float aa=.012+pixel*24.;
  float bead=(1.-smoothstep(r-aa,r+aa,length(d)))*(1.-smoothstep(.001,.006,pixel));
  bead*=smoothstep(.937,1.04,rnd.z+.23*spray)*(1.-film);
  tilt+=d*(.58*bead/r);
  rough=mix(rough,.07,bead);
  film=mix(film,1.,bead);
  dye*=1.-bead*.17;
}

void bathSurface(vec3 p,vec3 norm,vec2 st,float kind,inout vec3 albedo,
  out vec3 detail,out float rough,out float metal,out float film,out float occlusion){
  int k=int(kind+.5);
  bool mosaic=k==16||k==25,deck=k==2||k==59,tiled=k==1||deck||mosaic;
  bool bare=k==5||k==6,foundry=k==3||k==10;
  bool fabric=k==8||k==21||k==26||k==31;
  vec3 dpdx=dFdx(p),dpdy=dFdy(p);
  vec3 axis=abs(norm);
  bool flatFace=axis.y>max(axis.x,axis.z);
  vec3 tangent=flatFace||axis.z>=axis.x?vec3(1.,0.,0.):vec3(0.,0.,1.);
  vec3 crosswise=flatFace?vec3(0.,0.,1.):vec3(0.,1.,0.);
  if(bare||fabric||k==14){
    // Use a continuous diagonal projection around a curved rail or cloth
    // fold. A dominant-axis switch here would cut a scratch in two.
    tangent=vec3(1.,0.,-.773);
    crosswise=vec3(.392,1.,.471);
  }else if(k==4){
    // Run the grain along the long axis of each slat or cupboard panel.
    // Only the ratio of the two dimensions matters, so the common UV
    // determinant cancels, including on the thin edge of a rounded rail.
    vec2 a=dFdx(st),b=dFdy(st);
    vec3 span=max(abs(dpdx*b.y-dpdy*a.y),abs(dpdy*a.x-dpdx*b.x));
    if(dot(crosswise,span)>dot(tangent,span)){
      vec3 swapAxis=tangent;tangent=crosswise;crosswise=swapAxis;
    }
  }
  vec2 q=vec2(dot(tangent,p),dot(crosswise,p));
  vec2 dx=vec2(dot(tangent,dpdx),dot(crosswise,dpdx));
  vec2 dy=vec2(dot(tangent,dpdy),dot(crosswise,dpdy));
  vec2 aa=max(vec2(.000025),.53*(abs(dx)+abs(dy)));
  float pixel=max(aa.x,aa.y)*1.6;
  vec3 age=textureGrad(bathWeather,q*.233,dx*.233,dy*.233).rgb;
  vec3 grain=textureGrad(bathWeather,q*1.817+.317,dx*1.817,dy*1.817).rgb;
  float foot=1.-smoothstep(.03,.55,p.y+.13*(grain.r-.5));
  float line=1.-smoothstep(.008,.045,abs(p.y+.106+.016*(grain.b-.5)));
  float deposit=smoothstep(.605,.814,.48*age.g+.28*grain.g+.24*grain.b+.109*foot);
  float nearEdge=max(abs(st.x-.5),abs(st.y-.5));
  float rim=smoothstep(.441,.493,nearEdge);
  vec3 maps;
  vec2 slope=vec2(0.);
  rough=.48;
  metal=0.;
  film=0.;
  occlusion=1.;
  if(tiled){
    // Lane ends in masonry.js land exactly on the five-centimetre grid.
    // The glaze is slightly irregular on the shoulder of a cut tile.
    // Each of the 50 bullnose scallops spans two 16 cm tiles.
    // Keep the turn clear of horizontal grout.
    float reach=max(abs(p.x),abs(p.z));
    bool coping=k==1&&p.y<.012&&p.y>-.12&&reach>7.97&&reach<8.33;
    float pitch=mosaic?.05:deck?.30:coping?.16:.15;
    vec2 grid=q+(grain.rb-.5)*(mosaic?.00043:deck?.00127:.00082);
    if(coping&&!flatFace)grid.y+=.135;
    vec3 kiln=bathSeed(floor(grid/pitch));
    float face=1.-smoothstep(.2,.87,pixel/pitch);
    vec2 ray=vec2(dot(tangent,bathEyeDir),dot(crosswise,bathEyeDir))/max(.163,abs(dot(norm,bathEyeDir)));
    float loss=smoothstep(.702,.849,.56*grain.b+.29*grain.r+.15*age.g);
    vec2 bevel;
    float edge;
    float joint=bathJoints(grid,aa,ray,pitch,deck,mosaic,loss,bevel,edge);
    float frequency=deck?.652:mosaic?1.83:1.034;
    vec3 cell=deck?vec3(2.,0.,2.):vec3(0.,0.,2.);
    vec3 pigment=bathSwatch(q*frequency+kiln.xy,dx*frequency,dy*frequency,cell,deck?.468:.20,maps);
    float chip=edge*loss;
    float craze=smoothstep(.34,.75,maps.z)*(deck?.21:1.);
    float browning=deposit*(.29+.51*foot)+.7*line+(mosaic?.235:.54)*craze;
    // A weak blue/ochre firing bias and a tiny independent bedding angle
    // make each tessera catch a different part of a moving reflection.
    albedo*=mix(vec3(1.),pigment,mosaic?.71:1.)*(1.+face*(kiln.z-.5)*(mosaic?.39:.156));
    albedo*=1.+face*(kiln.x-.5)*(mosaic?vec3(.18,.13,-.19):vec3(.052,.0,-.071));
    albedo*=1.-vec3(.127,.196,.28)*browning;
    albedo=mix(albedo,mosaic?vec3(.137,.165,.117):vec3(.408,.274,.149),chip*.78);
    vec3 mortar=albedo*.214+(mosaic?vec3(.009,.027,.022):vec3(.071,.058,.041));
    albedo=mix(albedo,mortar*(.783+.37*grain.g),joint);
    occlusion=1.-.274*joint-.109*chip-.05*edge;
    slope=bevel+maps.xy*(deck?.201:.093)+face*(kiln.xy-.5)*(mosaic?.042:.017);
    slope+=chip*(grain.rg-.5)*.51;
    rough=mix(maps.z+.042*face*(kiln.y-.5)+.095*deposit,.733,max(joint,.6*chip));
    if((deck||k==1||k==25)&&norm.y>.83&&p.y>-.025){
      // Low spots join up before their edges flood. A film can span the
      // grout, flattening the specular lobe above an otherwise visible joint.
      float pool=reach-8.32;
      float splash=smoothstep(-.62,-.27,pool)*(1.-smoothstep(.02,3.55,pool))*(1.-smoothstep(.0,1.68,p.y));
      // Splash marks cluster at the two ladders in furniture.js. On the
      // gallery the only standing water is from the sweating glass.
      vec2 exitPath=vec2(.55*(abs(p.x)-8.46),p.z+sign(p.x)*5.);
      float ladder=1.-smoothstep(.14,.83,length(exitPath)+.18*(age.b-.5));
      vec2 world=bathRoomPoint.xz;
      vec2 sunken=bathDrain(world);
      vec3 low=textureGrad(bathWeather,sunken,dFdx(sunken),dFdy(sunken)).rgb;
      float runoff=.37*age.r+.077*age.b+.434*low.r+.084*grain.r+.035*grain.b;
      float level=runoff+.151*splash+.076*ladder*foot+.069*joint-.044*(kiln.y-.5)*face;
      level+=.015-.093*smoothstep(2.1,5.61,p.y);
      // Repeated foot traffic brings water up the landing. The two
      // sheltered strips beside the handrail dry last. Work in hall
      // metres so the patches cross the joints between castings.
      vec2 entry=abs(world-vec2(0.,10.29));
      float stair=(1.-smoothstep(3.12,3.54,entry.x))*(1.-smoothstep(1.43,2.77,entry.y));
      level+=stair*(.052+.059*smoothstep(1.34,2.96,entry.x));
      float prints=0.;
      if(foot>.5){
        vec2 west=world-vec2(-15.76,3.55);
        vec2 lift=vec2(abs(world.x)-4.96,world.y-15.09);
        vec2 spout=world-vec2(-1.931,17.92);
        float drains=min(length(west*vec2(.81,.48)),length(lift*vec2(.784,.543)));
        drains=min(drains,length(spout*vec2(.78,1.58)));
        level+=.265*(1.-smoothstep(.09,1.48,drains));
        vec2 trail=world-vec2(-15.92,1.18);
        prints=bathPrint(vec2(trail.x-.122*trail.y,trail.y),pixel,grain.b);
        if(world.x< -6.8&&world.y>4.8){
          vec2 b=world-vec2(-8.51,5.42);
          prints=max(prints,bathPrint(vec2(b.x+.44*sin(b.y*.94),b.y),pixel,grain.b));
        }
        if(world.y>11.8&&world.x<0.){
          vec2 b=world-vec2(-7.74,12.21);
          prints=max(prints,bathPrint(vec2(.841*b.x-.54*b.y,.54*b.x+.841*b.y),pixel,grain.b));
        }
        if(abs(world.x)<12.&&world.y<0.){
          vec2 c=world-vec2(8.43,-5.14);
          prints=max(prints,bathPrint(vec2(c.x-.3*sin(c.y*.41),c.y),pixel,grain.b));
        }
      }
      if(k==59)level+=.058;
      float water=smoothstep(.584,.638,level);
      prints*=1.-water;
      water=max(water,prints);
      float damp=max(smoothstep(.361,.597,level),prints);
      float meniscus=4.*water*(1.-water);
      film=.049+.256*damp+.695*water;
      albedo*=1.-(deck?.241:.109)*damp-.17*water-.19*prints;
      rough=mix(rough,.154,.78*damp);
      rough=mix(rough,.048+.047*grain.r,water);
      slope=mix(slope,.015*(grain.rg-.5)+.019*(low.gb-.5),water*.969);
      slope+=meniscus*(grain.bg-.5)*.041;
      bathBeads(q,pixel,.28+.61*splash+.28*ladder*foot,slope,albedo,rough,film);
    }else{
      float wet=p.y<-.107?1.:clamp(.05+.41*foot+.27*deposit+.42*line,0.,1.);
      rough=mix(rough,.116,wet*(1.-.77*joint));
      film=wet;
      slope*=1.-.23*wet;
      albedo*=1.-.092*wet;
    }
  }else if(foundry||bare){
    float scale=bare?2.151:.729;
    vec3 cell=bare?vec3(2.,2.,1.):vec3(0.,2.,2.);
    vec3 dye=bathSwatch(q*scale,dx*scale,dy*scale,cell,bare?.157:.367,maps);
    float scuff=smoothstep(.194,.51,maps.z-(bare?.103:.291));
    float rubbed=smoothstep(.55,.78,.47*grain.r+.29*age.r+.24*grain.b+.12*rim);
    if(bare){
      // Moisture turns brass brown first. Verdigris survives in the
      // deepest pits and ferrules, away from the band rubbed by hands.
      float chrome=k==5?1.:0.;
      float tarnish=smoothstep(.498,.795,.43*grain.b+.29*age.b+.28*age.g+.17*foot+.12*line);
      tarnish*=1.-.67*rubbed;
      float green=clamp(.63*scuff+.58*deposit+.62*tarnish+.47*line-.31,0.,1.)*(1.-.88*chrome);
      albedo*=dye*(1.025+.11*rubbed);
      albedo*=1.-vec3(.361,.415,.524)*tarnish;
      albedo=mix(albedo,vec3(.056,.123,.093),green*.816);
      metal=.945-.672*green-.234*scuff;
      rough=maps.b+.137*tarnish+.223*green-.045*rubbed-.029*chrome;
      slope=maps.xy*(.111+.241*green);
      film=clamp(.12+.46*foot+.14*line+.183*deposit,0.,1.);
      if(p.y>-.114)bathBeads(q,pixel,.62+.38*foot,slope,albedo,rough,film);
    }else{
      // The blue-green oil paint is dielectric. The iron is exposed only
      // at a few raised flakes and along the fastenings.
      float worn=clamp(.88*scuff+.61*deposit+.21*rim-.208,0.,1.);
      float rust=smoothstep(.586,.89,dye.r-dye.b+.18*grain.g+.26*age.r);
      albedo*=mix(vec3(1.),dye,.734)*(.913+.17*age.g);
      albedo=mix(albedo,vec3(.077,.147,.13),worn*.46);
      albedo=mix(albedo,vec3(.143,.056,.021),rust*worn*.85);
      metal=(k==3?.612:.083)+.329*worn;
      rough=maps.z+.127*worn-.058*rubbed;
      slope=maps.xy*(.237+.162*worn);
      film=.047+.24*deposit+.289*foot;
      occlusion=1.-.19*worn;
    }
  }else if(k==4){
    vec2 grainScale=vec2(.927,2.88);
    vec3 tint=bathSwatch(q*grainScale,dx*grainScale,dy*grainScale,vec3(3.,2.,1.),.266,maps);
    float wear=smoothstep(.548,.832,.52*grain.r+.28*age.r+.2*grain.b+.141*rim);
    film=smoothstep(.441,.759,.5*grain.b+.33*age.b+.17*grain.r+.076*foot)*.697;
    albedo*=tint*(1.-.183*film);
    albedo=mix(albedo,albedo*vec3(.831,.938,1.05)+vec3(.125,.093,.069),wear*.65);
    rough=maps.z+.216*wear-.13*film;
    slope=maps.xy*(.186+.19*wear);
  }else if(k==7){
    // Fine-grained vulcanized rubber on the sandals, gaskets and treads.
    vec3 crumb=bathSwatch(q*6.37,dx*6.37,dy*6.37,vec3(3.,3.,1.),.49,maps);
    float burnish=smoothstep(.454,.799,.51*grain.b+.27*age.r+.22*grain.r+.134*rim);
    albedo*=mix(vec3(1.),crumb,.289)*(.96+.136*burnish);
    rough=.648+.164*maps.z-.182*burnish;
    film=.288*foot+.226*deposit;
    slope=maps.xy*.167;
  }else if(fabric){
    bool hide=k==26;
    float scale=hide?5.84:3.71;
    vec3 weave=bathSwatch(q*scale,dx*scale,dy*scale,hide?vec3(3.,3.,1.):vec3(2.,3.,1.),hide?.49:.85,maps);
    float wear=smoothstep(.546,.838,.54*grain.r+.32*age.b+.14*grain.b+.169*rim);
    if(hide){
      vec3 pebble=textureGrad(bathWeather,q*8.46,dx*8.46,dy*8.46).rgb;
      float crease=1.-smoothstep(.009,.051,abs(pebble.b+.17*grain.r-.518));
      crease*=1.-smoothstep(.00054,.0031,pixel);
      albedo*=mix(vec3(1.),weave,.47)*(1.-.172*crease);
      albedo+=vec3(.045,.018,.006)*wear;
      rough=.326+.269*maps.z+.16*wear+.113*crease;
      slope=maps.xy*.269+.086*(grain.rg-.5)+.19*crease*(pebble.rg-.5);
    }else{
      albedo*=weave*(.973+.116*wear-.109*deposit);
      rough=maps.z;
      slope=maps.xy*.401;
      if(k==21){
        float lay=42.*q.x-68.*q.y+st.y*3.;
        float cord=sin(6.283185*lay)*(1.-smoothstep(.13,.53,fwidth(lay)));
        albedo*=.934+.219*cord;
        slope+=vec2(.087,-.121)*cord;
      }
    }
  }else if(k==59||k==41||k==42){
    float scale=k==59?1.523:.711;
    vec3 mineral=bathSwatch(q*scale,dx*scale,dy*scale,k==59?vec3(3.,3.,1.):vec3(2.,0.,2.),.488,maps);
    float salt=smoothstep(.559,.798,.43*age.g+.31*grain.b+.26*grain.r+.18*foot);
    film=k==42?.047:.59*salt;
    albedo*=mix(vec3(1.),mineral,k==42?.38:.931)*(1.-.15*salt);
    rough=(k==42?.807:k==41?.276:maps.z)-.187*film;
    slope=maps.xy*(k==41?.087:.31);
    if(k==41){
      float vein=abs(age.r+.183*grain.b-.511);
      albedo*=1.-vec3(.269,.219,.164)*(1.-smoothstep(.006,.039,vein));
    }
    if(k==59&&norm.y>.92){
      // Years of traffic have polished the middle of the treads. The
      // aggregate remains visible below the wet film near the foot.
      float polish=1.-smoothstep(.231,.501,nearEdge);
      float wet=smoothstep(.463,.715,.67*age.r+.33*grain.b+.092*foot);
      film=mix(film,.877,wet);
      albedo*=1.-.139*wet;
      rough=mix(rough-.134*polish,.093,wet);
      slope*=1.-.772*wet;
    }
  }else{
    // Ungrouted relief includes the scallop friezes and clock enamel.
    bool cork=k==9&&p.y<3.1&&albedo.r>albedo.g+.217;
    vec3 tint=bathSwatch(q*1.38,dx*1.38,dy*1.38,cork?vec3(0.,2.,2.):vec3(0.,0.,2.),.201,maps);
    bool pane=k==14||k==23||k==28;
    float scale=smoothstep(.622,.871,.45*grain.b+.36*age.g+.19*age.r+.11*rim);
    albedo*=mix(vec3(1.),tint,pane?.135:.561)*(1.-.132*scale);
    rough=pane?.069:k==9?maps.z:.537;
    rough+=scale*.159;
    film=.041+.364*foot+.127*scale+.276*line;
    slope=maps.xy*(pane?.057:.118);
    if(cork){
      // Small scuffs run between the modelled flakes of scarlet lacquer.
      float scrape=smoothstep(.618,.814,maps.z+.121*(grain.b-.5));
      albedo=mix(albedo,vec3(.451,.339,.188),scrape*.736);
      rough-=.081*(1.-scrape);
    }
  }
  vec3 bump=tangent*slope.x+crosswise*slope.y;
  detail=normalize(norm+bump-dot(norm,bump)*norm);
  rough=clamp(rough,.061,.975);
  albedo=clamp(albedo,0.,1.);
}
`,qa=`uniform sampler2D bathField;
uniform float bathSpan;

// Evaluate the area of a small bundle of rays at the receiver. In the
// plane of incidence the bundle stretches more than across it. The two
// components of B give the travel per unit slope along those axes.
vec3 bathBundle(vec2 source,vec2 axis,vec2 B,float seconds,float footprint){
  const mat2 turn=mat2(.8,.6,-.6,.8);
  vec2 uv=source/bathSpan;
  // A port and especially its reflection in the mosaic subtend an
  // appreciable angle. Average the slopes over their footprint *before*
  // computing curvature. This also filters the fastest capillary waves.
  float lod=max(.0,log2(footprint*float(textureSize(bathField,0).x)/bathSpan));
  // Back up to the moving interface using the two bands of water.vert.
  // Damp this first inverse step through a fold where several rays meet.
  vec2 crossUV=turn*uv*1.493+vec2(.31,.402)+vec2(.0053,-.0046)*seconds;
  vec2 slope=textureLod(bathField,uv,lod+1.14).xy;
  slope+=.4748*(transpose(turn)*textureLod(bathField,crossUV,lod+.67).xy);
  float stretch=B.x-B.y;
  uv-=.43*(slope*B.y+axis*(dot(axis,slope)*stretch))/bathSpan;

  // A triangle centred on the ray estimates the height Hessian from
  // three filtered slope samples. Include the turned band's RMS power
  // (sqrt(1 + (.4748 * 1.493)^2)) in the curvature estimate.
  float r=max(.025,footprint*.87);
  vec2 a=textureLod(bathField,uv+vec2(1.,0.)*(r/bathSpan),lod).xy;
  vec2 b=textureLod(bathField,uv+vec2(-.5,.8660254)*(r/bathSpan),lod).xy;
  vec2 c=textureLod(bathField,uv+vec2(-.5,-.8660254)*(r/bathSpan),lod).xy;
  vec2 x=(2.*a-b-c)*(1.226/(3.*r)),z=(b-c)*(.5773503*1.226/r);
  float xz=.5*(x.y+z.x);
  float along=dot(axis,mat2(x.x,xz,xz,z.y)*axis);
  // det(I + B H). A finite light and the projected pixel both broaden
  // the singularity. Dispersion separates just the edges of a crest.
  float area=1.+B.y*(x.x+z.y)+stretch*along+B.x*B.y*(x.x*z.y-xz*xz);
  vec2 pixel=vec2(dFdx(area),dFdy(area));
  float aperture=min(.85,footprint*6.4);
  float spread=aperture*aperture+dot(pixel,pixel)/12.;
  vec3 band=area+vec3(-.011,0.,.014);
  return sqrt(1.+aperture*aperture)*inversesqrt(band*band+spread)-1.;
}

// In the tank, rays from the recessed lamps reflect internally off the
// sheet. Unfold the path to the lamp image 89 cm above the mean level.
vec3 bathReturn(vec2 port,vec3 p,vec3 local,vec3 n,float depth,float seconds){
  vec2 offset=port-local.xz;
  vec3 ray=frameX*offset.x+frameZ*offset.y+frameY*(.89+depth);
  float r2=max(.01,dot(ray,ray));
  ray*=inversesqrt(r2);
  float facing=max(.0,dot(n,ray));
  if(facing<=.0)return vec3(.0);
  float cosine=abs(dot(ray,normalize(frameY)));
  float reflection=1.-.976*smoothstep(.625,.789,cosine);
  float emission=.32+.68*abs(dot(ray,normalize(frameX)));
  float weight=reflection*facing*emission/(1.+.025*r2);
  if(weight<.003)return vec3(.0);
  float along=depth/(depth+.89);
  vec2 at=local.xz+offset*along;
  vec2 world=p.xz+frameY.xz*depth+(frameX.xz*offset.x+frameZ.xz*offset.y)*along;
  vec2 axis=offset*inversesqrt(max(.001,dot(offset,offset)));
  float b=1.78*along;
  vec2 B=vec2(min(3.43,b/max(.01,cosine*cosine)),b);
  vec3 path=vec3(.86,1.,.96)*exp(-vec3(.206,.112,.128)*sqrt(r2));
  vec3 focus=bathBundle(mix(at,world,.147),axis,B,seconds,.027+.009*along);
  return path*min(.109,.86*weight)*max(vec3(.0),focus);
}

// The bright part of the mosaic reflects the lamps up through the
// surface. Approximate the extended return by its luminous centroid,
// at the depth of a port reflected in the floor (2 * 2.29 - .89 m).
vec3 bathProjection(vec3 p,vec3 n,float height,float seconds,bool inverted){
  const float h=3.69,index=1.333,eta=1./index,k=1.-eta*eta;
  // A bridge, its spandrels and the piers all share one projection.
  // Fold the thirteen walkable bays into one octant. The bisectors
  // between cells 0, 4 and 14 in tiling.js select the nearer tank.
  bool swapAxes=!inverted&&abs(p.x)<abs(p.z);
  vec2 folded=abs(swapAxes?p.zx:p.xz);
  float first=folded.x-13.333191;
  float next=dot(folded,vec2(.3909412,.9204157))-22.55739;
  bool diagonal=!inverted&&next>.0;
  vec2 foldedCenter=vec2(.0);
  float separation=-first;
  if(inverted){
    // Nothing competes with the light from the single inverted tank.
    // Its footprint extends across the divider onto both galleries.
    foldedCenter=vec2(26.666382,.0);
    separation=1.;
  }else if(first>.0){
    if(next<.0&&swapAxes&&p.z>.0)return vec3(.0); // dry lift court
    foldedCenter=diagonal?vec2(36.152497,22.333713):vec2(26.666382,.0);
    separation=min(min(first,abs(next)),.707107*(folded.x-folded.y));
  }
  vec2 flip=2.*step(vec2(.0),p.xz)-1.;
  vec2 center=flip*(swapAxes?foldedCenter.yx:foldedCenter);
  vec2 bay=p.xz-center;
  float edge=smoothstep(.0,.57,separation)*(1.-smoothstep(20.,26.,length(bay)));
  if(inverted)edge*=1.-smoothstep(10.8,14.,abs(p.z));
  if(edge<.01)return vec3(.0);
  vec2 source=.29*bay,toward=bay-source;
  float distanceXZ=length(toward);
  vec2 axis=toward/max(.001,distanceXZ);
  // Invert the horizontal travel through the two media in tan(theta_air).
  float t=max(distanceXZ/(height+eta*h),(distanceXZ-eta*h/sqrt(k))/height);
  for(int j=0;j<2;j++){
    float q=inversesqrt(1.+k*t*t);
    t+=(distanceXZ-t*(height+eta*h*q))/(height+eta*h*q*q*q);
  }
  float air=inversesqrt(1.+t*t),water=sqrt(k+eta*eta*air*air);
  float facing=max(.0,-air*((inverted?-n.y:n.y)+t*dot(n.xz,axis)));
  float reach=height/air;
  float gate=edge*facing*smoothstep(.06,.36,height)*smoothstep(.0,.32,air);
  if(gate<.01)return vec3(.0);
  vec2 at=source+axis*(eta*h*t*air/water);
  // Parallel/perpendicular curvature of the free optical path. Both
  // legs contribute, so high arches keep finite, widening light bands.
  float wet=index*water/h,dry=air/height;
  vec2 B=(index*water-air)/vec2(wet*water*water+dry*air*air,wet+dry);
  B.x=min(B.x,3.8);
  // Invert the projected pool chart at the crossing. In the centre
  // frame a = local + delta * local.x * local.y. Solve the quadratic
  // for that product using the root continuous at zero curvature.
  vec2 local=at;
  if(inverted||first>.0){
    vec2 a=flip*at,d=flip*axis;
    if(swapAxes){a=a.yx;d=d.yx;}
    mat2 inv=mat2(.8181977,.0,.0,1.103076);
    vec2 skew=vec2(.0,-.007787);
    if(diagonal){
      inv=mat2(.8898942,.150973,-.7369365,.9225503);
      skew=vec2(-.0193818,-.0057087);
    }
    a=inv*a;d=inv*d;
    vec2 delta=inv*skew;
    float v=1.+dot(delta,a.yx),m=a.x*a.y;
    a-=delta*(2.*m/(v+sqrt(max(.001,v*v-4.*m*delta.x*delta.y))));
    d-=delta*(dot(d,a.yx)/(1.+dot(delta,a.yx)));
    local=flip*(swapAxes?a.yx:a);
    axis=flip*(swapAxes?d.yx:d)*inversesqrt(max(.001,dot(d,d)));
    if(inverted){local.x=-local.x;axis.x=-axis.x;}
  }
  gate*=1.-smoothstep(7.5,8.,max(abs(local.x),abs(local.y)));
  if(gate<.01||reach>=17.)return vec3(.0);
  // A diffuse patch of mosaic becomes a softer source with distance.
  // Return a modulation of the measured pool irradiance. A diverging
  // bundle redistributes some of that light away from this receiver.
  vec3 focus=bathBundle(mix(local,at+center,.147),axis,B,seconds,.03+.0034*reach);
  float contrast=gate*(1.-smoothstep(9.,17.,reach))/(1.+.015*reach*reach);
  return contrast*(max(focus,vec3(-.53))+2.6*max(focus,vec3(.0)));
}

// Project a ray from a submerged receiver back to the moving surface.
// In the roll the receiver and the sheet are concentric cylinders.
// The chart advances 24 m over the half-turn, independent of radius.
vec2 bathCrossing(vec3 up,vec3 incoming,float water,float depth,out float path){
  path=depth/water;
  vec2 shift;
  if(up.y>-.999&&up.y<.992){
    float span=depth*(14.46+depth),along=(7.23+depth)*water;
    float det=along*along-span*dot(incoming.xy,incoming.xy);
    path=span/(along+sqrt(max(.0001,det)));
    float across=dot(incoming.xy,vec2(up.y,-up.x))*path;
    shift=vec2(7.639437*atan(across,7.23+depth-water*path),incoming.z*path/frameZ.z);
  }else{
    vec3 x=cross(frameY,frameZ),z=cross(frameX,frameY);
    shift=vec2(dot(incoming,x),dot(incoming,z))*(path/max(.01,dot(frameX,x)));
  }
  return shift;
}
float bathAperture(vec2 at){
  return 1.-smoothstep(7.94,8.025,max(abs(at.x),abs(at.y)));
}
vec3 bathBeam(vec3 point,vec3 localPos,vec3 up,vec3 incoming,float water,float bend,
              float depth,float seconds,out float path){
  vec2 shift=bathCrossing(up,incoming,water,depth,path);
  vec2 at=localPos.xz+shift;
  float rim=bathAperture(at);
  if(rim<=.0)return vec3(.0);
  vec2 world=point.xz+path*incoming.xz;
  vec2 axis=shift*inversesqrt(max(.00001,dot(shift,shift)));
  float b=bend*path;
  return rim*max(vec3(.0),bathBundle(mix(at,world,.147),axis,vec2(b/(water*water),b),seconds,.022));
}

// Irradiance change divided by pi, before the receiver's albedo. Above
// the rim the signed variation is limited by the diffuse pool return.
// Below it the direct and internally reflected paths are independent.
vec3 bathFocus(vec3 point,vec3 localPos,vec3 N,vec3 sunDir,float night,float solarVisibility,float timeSeconds,vec3 poolLight){
  const float index=1.333;
  float depth=-.11-localPos.y;
  float extent=dot(point.xz,point.xz);
  if(extent>5776.)return vec3(.0);
  float distanceFade=1.-smoothstep(4096.,5776.,extent);
  if(depth<=.0){
    if(point.y<-.109||point.y>17.||poolLight.g<.00003)return vec3(.0);
    vec3 glow=vec3(.0);
    if(N.y<.64&&point.y>.012)glow=bathProjection(point,N,point.y+.11,timeSeconds,false);
    // At the end of the east turn the bath is inverted, 2 * 7.12 m
    // above the deck. Its light reaches the top of the same bridge.
    if(N.y>-.64&&abs(point.x-26.666382)<26.&&abs(point.z)<14.&&point.y<14.34){
      glow+=bathProjection(point,N,14.35-point.y,timeSeconds,true);
    }
    return distanceFade*poolLight*max(glow,vec3(-.68));
  }
  if(depth>2.42||max(abs(localPos.x),abs(localPos.z))>8.04)return vec3(.0);
  vec3 light=vec3(.0);
  vec3 up=normalize(frameY);
  float air=dot(sunDir,up);
  if(solarVisibility*(1.-night)>.005&&air>.03){
    vec3 incoming=-refract(-sunDir,up,1./index);
    float water=dot(incoming,up);
    float gate=solarVisibility*max(.0,dot(N,incoming))*air/water;
    if(gate>.001){
      float path;
      vec3 focus=bathBeam(point,localPos,up,incoming,water,water-air/index,depth,timeSeconds,path);
      vec3 sun=sunRadiance*exp(-vec3(.421,.123,.179)*path);
      light=focus*sun*(.95*gate/3.14159265);
    }
  }
  // The return of daylight from the pool below continues round the
  // curl. Hand over gradually to direct sun as each facet turns into it.
  if(up.y<.992&&night<.999){
    float bounce=(1.-night)*(1.-solarVisibility*smoothstep(.03,.25,air));
    if(bounce>.005){
      vec3 lower=normalize(vec3(26.666382,-.11,.0)-point-depth*up);
      vec3 incoming=-refract(-lower,up,1./index);
      float water=dot(incoming,up),gate=bounce*max(.0,dot(N,incoming));
      if(gate>.003){
        float path;
        vec3 focus=bathBeam(point,localPos,up,incoming,water,water-dot(lower,up)/index,depth,timeSeconds,path);
        vec3 flux=vec3(1.19,1.,.73);
        light+=focus*flux*(.46*gate/(1.+.037*path));
      }
    }
  }
  // Fade the port caustic continuously across the edge of a sun patch.
  float spill=.56*(1.-(1.-night)*smoothstep(.0,.68,solarVisibility));
  if(spill>.003){
    // Trace the nearer pair of ports on the two long walls. Cross-fade
    // their returns where both pairs are visible around the centreline.
    float row=smoothstep(-1.6,1.6,localPos.z);
    for(int i=0;i<4;i++){
      float weight=i<2?row:1.-row;
      if(weight<.001)continue;
      vec2 port=vec2(i%2==0?-7.98:7.98,i<2?4.:-4.);
      light+=(spill*weight)*bathReturn(port,point,localPos,N,depth,timeSeconds);
    }
  }
  return distanceFade*light;
}
`,Sa=`precision highp float;
precision highp int;
uniform sampler2D depthTex,bathField;
uniform vec4 poolBasis,poolCenter;
uniform float bathSpan;
uniform mat4 viewProjectionInverse;
uniform vec3 eye,haze,sunDir,sunRadiance;
uniform float time,night,submerged,air,occlusion,frame;
in vec2 uv;
layout(location=0) out vec4 result;
layout(location=1) out vec4 chroma;
#include <visibility>
#include <steam>
#include <contactReturn>

vec3 roomPosition(vec2 coord){
  vec4 h=viewProjectionInverse*vec4(2.*vec3(coord,textureLod(depthTex,coord,0.).r)-1.,1.);
  return h.xyz/h.w;
}

// Local occlusion and return from the same blockers on top of the
// static survey. Sample near the camera first to keep the feet attached.
float bathContact(vec3 p,float d,float seed,out vec3 local){
  local=vec3(0.);
  if(occlusion<.01||d>52.)return 1.;
  vec3 n=normalize(cross(dFdx(p),dFdy(p)));
  if(dot(n,eye-p)<.0)n=-n;
  float angle=6.283185*seed;
  vec2 size=vec2(textureSize(depthTex,0));
  vec2 axis=vec2(cos(angle),sin(angle));
  vec2 radius=vec2(1.,size.x/size.y)*clamp(.243/d,.003,.137);
  float shadow=.0,nearWeight=.0;
  vec3 inner=vec3(0.),outer=vec3(0.);
  for(int j=0;j<10;j++){
    float t=(float(j)+.57)/10.;
    vec2 sampleUV=uv+axis*radius*t*t;
    vec3 other=roomPosition(sampleUV)-p;
    float depth=length(other);
    float weight=max(.0,dot(n,other)/max(.0001,depth)-.108)*(1.-smoothstep(.013,.48,depth));
    shadow+=weight;
    if(j<5){
      nearWeight+=weight;
      if(weight>inner.z)inner=vec3(sampleUV,weight);
    }else if(weight>outer.z)outer=vec3(sampleUV,weight);
    axis=mat2(-.73737,.67549,-.67549,-.73737)*axis;
  }
  float vis=1.-min(.82,.265*shadow);
  local=contactReturn(uv,inner,outer,nearWeight/max(shadow,1.e-6),vis,d);
  return vis;
}
// Invert the submerged room's bilinear chart at the surface. Two
// corrections suffice for the skew at the furthest lamp, even in a
// trapezoidal pool. Do this at the ends of the ray and at its midpoint.
vec2 atSheet(vec2 world){
  vec2 q=vec2(0.),a=poolBasis.xy,b=poolBasis.zw,c=poolCenter.zw;
  vec2 d=world-poolCenter.xy;
  for(int i=0;i<3;i++){
    vec2 u=a+c*q.y,v=b+c*q.x;
    vec2 h=d-a*q.x-b*q.y-c*q.x*q.y;
    q+=vec2(v.y*h.x-v.x*h.y,u.x*h.y-u.y*h.x)/max(.01,u.x*v.y-u.y*v.x);
  }
  return q;
}

// Integrate the four recessed ports along the visible segment, clipping
// their scattering at the first silhouette. The light spreads more
// quickly behind a lens than along its axis, even very close to a jet.
vec3 poolGlow(vec3 ray,float distanceInWater){
  vec3 radiance=vec3(0.);
  for(int i=0;i<4;i++){
    vec2 port=vec2(i<2?-7.98:7.98,i%2==0?4.:-4.);
    vec2 a=port.x*poolBasis.xy+port.y*poolBasis.zw;
    vec2 world=poolCenter.xy+a+poolCenter.zw*port.x*port.y;
    vec3 lamp=vec3(world.x,-1.,world.y)-eye;
    float t=dot(lamp,ray);
    float r2=max(.0144,dot(lamp,lamp)-t*t);
    float inv=inversesqrt(r2);
    float len=clamp(t,.0,distanceInWater);
    float angle=atan((distanceInWater-t)*inv)+atan(t*inv);
    float density=inv*max(.0,angle)*exp(-.51*sqrt(r2)-.18*len);
    radiance+=vec3(.002,.021,.015)*density;
  }
  return radiance;
}
vec3 poolSun(vec3 ray,float span,float seed){
  // The straight path to the sun bends at the surface. Trace through
  // the roof depth map from that crossing, following the same projected
  // slope field as the refracted light on the ceramic walls.
  vec3 incoming=-refract(-sunDir,vec3(0.,1.,0.),1./1.333);
  vec2 ratio=incoming.xz/incoming.y;
  vec2 a=eye.xz+ratio*(-.11-eye.y);
  vec2 delta=(ray.xz-ray.y*ratio)*span;
  vec2 q0=atSheet(a),q1=atSheet(a+delta);
  vec2 bow=4.*(atSheet(a+.5*delta)-.5*(q0+q1));
  vec3 first=.5+.5*(brassVP*vec4(a.x,-.11,a.y,1.)).xyz;
  vec3 stepUV=.5*(brassVP*vec4(delta.x,0.,delta.y,0.)).xyz;
  float total=.0;
  const int count=22;
  for(int i=0;i<count;i++){
    float s=(float(i)+seed)/float(count);
    vec3 sun=first+s*stepUV;
    float lit=step(sun.z,textureLod(brassDepth,sun.xy,.0).r);
    vec2 local=mix(q0,q1,s)+s*(1.-s)*bow;
    float visible=lit*(1.-smoothstep(7.87,8.01,max(abs(local.x),abs(local.y))));
    if(visible<=.0)continue;
    vec2 surface=mix(local,a+s*delta,.147)/bathSpan;
    vec2 slope=textureLod(bathField,surface,1.43).xy;
    vec2 grad=textureLod(bathField,surface+vec2(.029,.031)/bathSpan,1.43).xy-slope;
    float depth=max(.0,-.11-eye.y-ray.y*s*span);
    float energy=1./(.48+abs(1.+depth*dot(grad,vec2(12.,11.))));
    total+=visible*energy*bathVerriere(sun.xy)*exp(-.207*s*span-.177*depth);
  }
  float forward=max(.0,dot(ray,incoming));
  return sunRadiance*vec3(.18,.98,.91)*(.016+.13*pow(forward,8.))*total*span/float(count);
}

// Clip a shallow vapour layer against the water, the observer and the
// first visible surface. Only the pools feed this layer. In particular
// the glass court behind the lift and the aisles stay clear at night.
void bathVapour(vec3 ray,float distanceToSurface,inout vec3 inscatter,inout vec3 transmission){
  float span=min(44.,distanceToSurface);
  float low=eye.y+min(.0,ray.y*span);
  if(low>.68||eye.y<-.12)return;
  float inv=1./(abs(ray.y)<.00001?.00001:ray.y);
  vec2 hit=(vec2(-.11,.68)-eye.y)*inv;
  float start=max(.0,min(hit.x,hit.y)),end=min(span,max(hit.x,hit.y));
  if(end<=start)return;

  // Integrate in a few stable world-space slices. The large eddies
  // travel across the surface. The narrow wisps rise in their lee.
  // Long grazing rays used to put the samples whole pools apart. Hold
  // the sample spacing at the scale of the eddies and let the hall's
  // existing distance haze take over beyond the near pool.
  float stepLength=min(4.,(end-start)/3.);
  vec3 scatter=vec3(0.);
  float optical=0.;
  float facing=max(.0,dot(ray,sunDir));
  float forward=facing*facing;
  for(int i=0;i<3;i++){
    float along=start+stepLength*(float(i)+.5);
    vec3 q=eye+ray*along;
    vec2 center=clamp(floor(q.xz/26.66638+.5),vec2(-1.),vec2(1.));
    if((center.x==0.&&center.y>0.)||abs(center.x*center.y)>.5)continue;
    vec2 offset=abs(q.xz-26.66638*center);
    float rim=max(offset.x,offset.y);
    if(rim>=8.56)continue;
    vec2 drift=q.xz*vec2(.55,.79)+vec2(-.081,.047)*time;
    float eddy=bathSteamNoise(drift);
    float curl=bathSteamNoise(drift*2.96+.93*eddy+q.y*vec2(-1.28,1.4)-time*vec2(.019,.15));
    float lid=.18+.49*eddy+.22*(curl-.5);
    float veil=1.-smoothstep(-.11,lid,q.y);
    float density=veil*(.075+1.49*eddy*curl)*(1.-smoothstep(6.7,8.56,rim));
    density*=stepLength*(.024+.036*night)*(1.-smoothstep(17.,40.,along));
    float lamp=length(offset-vec2(7.98,4.));
    vec3 pool=vec3(.009,.042,.044)+vec3(.026,.135,.092)/(1.+lamp*lamp);
    vec3 lit=mix(vec3(.24,.291,.274),pool,night);
    if(night<.999){
      vec3 toSun=.5+.5*(brassVP*vec4(q,1.)).xyz;
      float openSky=step(toSun.z,textureLod(brassDepth,toSun.xy,0.).x)*bathVerriere(toSun.xy);
      lit+=sunRadiance*openSky*(.116+.373*forward*forward);
    }
    scatter+=lit*density;
    optical+=density;
  }
  float fade=exp(-optical);
  inscatter=inscatter*fade+scatter*((1.-fade)/max(.00001,optical));
  transmission*=fade;
}

void main(){
  vec3 p=roomPosition(uv);
  vec3 toPoint=p-eye;
  float d=length(toPoint);
  vec3 ray=toPoint/max(.001,d);
  float l=min(144.,d);
  float jitter=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))+.0315*mod(frame,16.)));
  vec3 local;
  float ao=bathContact(p,d,jitter,local);
  // Humidity collects in the lower two metres and at the far vanishing
  // point. Keep the nearer iron and the underside of the balconies clear.
  float content=l*(.176+.377*smoothstep(31.,113.,l)+.125*exp(-.37*max(0.,(eye.y+p.y)*.5)));
  vec3 tr=exp(-vec3(.011,.0114,.0124)*content);
  vec3 fog=haze*(1.-tr);
  if(submerged>.5){
    tr=exp(-vec3(.421,.123,.179)*l);
    float h=max(.0,-.11-eye.y);
    vec3 fill=mix(vec3(.009,.094,.084),vec3(.001,.012,.014),night);
    fog=fill*(1.-tr)*exp(-.19*h);
    fog+=poolGlow(ray,l);
    if(air>.5&&night<.999)fog+=poolSun(ray,min(24.,l),jitter);
  }else if(air>.5&&night<.999){
    float span=min(62.,d);
    vec3 start=.5+.5*(brassVP*vec4(eye,1.)).xyz;
    vec3 delta=.5*(brassVP*vec4(ray*span,0.)).xyz;
    float light=0.;
    const int steps=40;
    for(int i=0;i<steps;i++){
      float stepT=(float(i)+jitter)/float(steps);
      vec3 q=start+delta*stepT;
      float visible=step(q.z,textureLod(brassDepth,q.xy,0.).r);
      float y=eye.y+ray.y*(span*stepT);
      float density=(.59+.83*smoothstep(.3,8.,y))*bathVerriere(q.xy);
      float edge=max(abs(q.x-.5),abs(q.y-.5));
      light+=visible*density*(1.-smoothstep(.441,.5,edge))*exp(-stepT*span*.036);
    }
    float c=max(0.,dot(ray,sunDir));
    float phase=.00091+.0057*pow(c,4.3)+.011*pow(c,48.);
    fog+=sunRadiance*phase*(span*light/float(steps))*vec3(1.,.86,.614);
  }
  fog+=local*tr;
  tr*=ao;
  if(submerged<.5&&air>.5)bathVapour(ray,d,fog,tr);
  bathSteam(eye,ray,d,time,night,fog,tr);
  result=vec4(tr*vec3(-1.,1.,1.),d);
  chroma=vec4(fog,1.);
}
`,Pa=`// Centre and shared tangent of a pair of arches. The second vector is
// the deck elevation, distance fade, supply pressure and lens coverage.
uniform vec4 bathSteamFrame,bathSteamFlow;

float bathSteamNoise(vec2 p){
  vec2 i=floor(p),f=fract(p);
  f=f*f*(3.-2.*f);
  vec4 a=fract((i.x+vec4(0.,1.,0.,1.))*.1031);
  vec4 b=fract((i.y+vec4(0.,0.,1.,1.))*.11369);
  vec4 h=(a+b)*(a*b+19.19);
  h=fract(h*(h+3.173));
  return mix(mix(h.x,h.y,f.x),mix(h.z,h.w,f.x),f.y);
}

// Cold spray falls from the five roses while the warmer cloud rises
// from the sill. Advect both through the same low-frequency eddies.
vec2 bathSteamCurls(vec3 p,float t){
  vec2 q=vec2(p.x+.63*p.z,p.y-.41*p.z);
  float eddy=bathSteamNoise(vec2(1.71*q.x-.54*q.y,.37*q.x+1.35*q.y)-t*vec2(.13,.493));
  float curl=bathSteamNoise(4.23*q+vec2(.81,-.59)*eddy-t*vec2(-.231,1.643));
  return vec2(eddy,curl)-.5;
}

void bathSteam(vec3 origin,vec3 ray,float distanceToSurface,float timeSeconds,
  float darkness,inout vec3 inscatter,inout vec3 transmission){
  if(bathSteamFlow.y<=0.)return;
  vec2 delta=origin.xz-bathSteamFrame.xy;
  vec2 axis=bathSteamFrame.zw,normal=vec2(-axis.y,axis.x);
  vec3 p=vec3(dot(delta,axis),origin.y-bathSteamFlow.x,dot(delta,normal));
  vec3 v=vec3(dot(ray.xz,axis),ray.y,dot(ray.xz,normal));
  float veil=bathSteamFlow.w;

  // Clip the volume to this ray's first hit, including nearby brass,
  // the balustrade and the deck. A parallel ray needs no special case.
  vec3 inv=(2.*step(vec3(0.),v)-1.)/max(vec3(.00001),abs(v));
  vec3 a=(vec3(-2.16,-.014,-.57)-p)*inv,b=(vec3(2.16,3.52,.57)-p)*inv;
  vec3 lo=min(a,b),hi=max(a,b);
  float front=max(0.,max(lo.x,max(lo.y,lo.z)));
  float back=min(distanceToSurface,min(hi.x,min(hi.y,hi.z)));
  if(back<=front&&veil<=0.)return;

  // Cream light from the vault gives way to blue-green pool light.
  float forward=max(0.,dot(ray,vec3(-.788,.578,-.21)));
  forward*=forward;
  forward*=forward;
  vec3 sun=vec3(.50,.541,.534)*(.94+.16*ray.y)+vec3(.47,.31,.16)*forward*forward;
  vec3 pool=vec3(.006,.026,.031)*(1.-.44*ray.y);
  vec3 light=mix(sun,pool,darkness);
  if(back>front&&veil<1.){
    // Integrate a parabolic density across the thickness of the curtain.
    // Its first moment places the sample even on a ray starting inside.
    vec2 ends=(p.z+v.z*vec2(front,back))/.57;
    vec2 sq=ends*ends;
    float weight=max(0.,1.-(sq.x+sq.y+ends.x*ends.y)/3.);
    float centre=.5+(sq.x-sq.y)/max(.0001,12.*weight);
    vec3 q=p+v*mix(front,back,centre);
    float path=(back-front)*weight;
    vec2 curls=bathSteamCurls(q,timeSeconds);
    float thread=bathSteamNoise(q.xy*vec2(16.7,3.83)+timeSeconds*vec2(.38,2.29)+1.61*curls);
    float lift=.64*curls.x+.37*curls.y;
    float x=abs(q.x+.12*lift+.034*(thread-.5));
    float edge=1.-smoothstep(1.59,2.15,x);
    float foot=exp2(-1.72*max(0.,q.y+.32*lift));
    float crown=1.-smoothstep(2.69,3.49,q.y+.24*x*x-.25*lift);

    // The projected width of a grazing ray blends neighbouring jets.
    vec3 drop=vec3(3.30,3.17,2.81)-q.y;
    vec3 radius=.045+.132*max(vec3(0.),drop);
    vec3 wide=radius+.19*abs(v.x)*path;
    vec3 d=(x-vec3(0.,.836,1.444))/wide;
    vec3 cones=exp2(-1.57*d*d)*(radius/wide)*smoothstep(vec3(-.04),vec3(.16),drop);
    float spray=dot(cones,vec3(1.))*(.47+.93*thread);
    float jet=bathSteamFlow.z;
    float steam=(.051+.26*foot+.81*jet)*crown*(1.+1.47*lift);
    float mass=edge*(steam+(.245+.53*jet)*spray);
    float alpha=1.-exp2(-bathSteamFlow.y*path*mass);
    inscatter=mix(inscatter,light*(1.+.27*lift+.087*spray),alpha);
    transmission*=1.-alpha;
  }

  // At the step itself the lens is enveloped. Sample moving vapour in
  // front of the eye independently of either hall's discontinuous depth.
  if(veil>0.){
    vec3 nearMist=p+.76*v;
    vec2 swirl=bathSteamCurls(nearMist,timeSeconds);
    vec2 drift=nearMist.xy+vec2(-.59,.72)*nearMist.z;
    float fine=bathSteamNoise(drift*vec2(8.43,6.51)+timeSeconds*vec2(.13,-2.3)+2.86*swirl.yx)-.5;
    vec3 cloud=light*(.947+.479*swirl.x+.328*swirl.y+.173*fine);
    inscatter=mix(inscatter,cloud,veil);
    transmission*=1.-veil;
  }
}
`,Fa=`precision highp float;
uniform sampler2D opaqueColor,opaqueDepth;
out vec4 result;
void main(){
  ivec2 cell=ivec2(gl_FragCoord.xy);
  result=texelFetch(opaqueColor,cell,0);
  gl_FragDepth=texelFetch(opaqueDepth,cell,0).r;
}`,Ta=`precision highp float;
out vec4 result;
void main(){result=vec4(0.);}`;function La(a,l){const t=a?2048:4096,e=new ze,n=new Ct(t,t,{format:Dt,depthTexture:new Vt(t,t,At)});n.discardColor=!0;const s=new Bt(-55,55,47,-47,.1,185),r=new J(...Kt).normalize(),c=new J(0,5,0);s.position.copy(c).addScaledVector(r,90),s.lookAt(c),s.updateMatrixWorld();const w=new Se().multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),y=te(`#define SUN
`+l,Ta,{},{side:se,colorWrite:!1});return y.name="Les Bains · verrière",{scene:e,map:n,camera:s,dir:r,vp:w,material:y}}async function Ga(a,l,t){const{renderer:e,main:n,colored:s,compact:r}=a,[c,w]=await Promise.all([vt(r,t,e.device),$t(r,t,e.device)]),y=wa.replace("#include <placement>",je).replace("#include <refraction>",pa),B=za.replace("#include <finish>",ka).replace("#include <indirect>",Ge).replace("#include <visibility>",ve).replace("#include <caustic>",qa).replace("#include <visitor>",it).replace("#include <lampGrid>",Ze),C=new ze,q=new ze,T=new ze,u=La(r,y),d=Ce(1,1,!0),p=Ce(1,1,!0);p.texture.generateMipmaps=!0,p.texture.minFilter=Je,p.mipLevels=6;const g=new He(l.lamps,Ie*dt,Ie*ht,Lt,jt);g.name="Les Bains · lampes",g.needsUpdate=!0;const v=xa(),h=pt(l.batches),o={...a.uniforms,...c.uniforms,...w.uniforms,...v.uniforms,sunDir:f(u.dir),eye:f(new J),sunRadiance:f(new J),haze:f(new J),poolBasis:f(new he),poolCenter:f(new he),lampFrom:f(new he),lampTo:f(new he),lightGrid:f(g),time:f(0),night:f(0),submerged:f(0),reflected:f(0),mirrorEnabled:f(0),occlusion:f(1),brassVP:f(u.vp),brassDepth:f(u.map.depthTexture),mirrorVP:f(new Se),viewProjectionInverse:f(new Se),pointViewport:f(new Mt),opaqueColor:f(d.texture),opaqueDepth:f(d.depthTexture),depthTex:f(n.depthTexture),mirrorColor:f(p.texture),mirrorDepth:f(p.depthTexture)};a.presence.prepareBains?.(ve,Ge),a.splash?.prepareBains?.(ve);const b=fa(o,r,{placement:je,visibility:ve});o.bathSpan=b.material.uniforms.bathSpan,o.bathField=b.material.uniforms.bathField,o.boueePose=b.material.uniforms.boueePose;const i=ga.replace("#include <visibility>",ve),m=te(Ye,i,o,{side:se}),L=te(Ye,i,{...o,reflected:f(1)},{side:se});m.name="Les Bains · coursives",L.name="Les Bains · coursives réfléchies";const S=te(ba.replace("#include <placement>",je),ya,o,{side:se});S.name="Les Bains · Les cinq chemins";const M=te(y,B,o,{side:se}),j=te(y,B,{...o,mirrorColor:o.bathPigment,reflected:f(1)},{side:se});M.name="Les Bains · faïences",j.name="Les Bains · reflet";const V=Ve(Fa,o);V.material.depthWrite=V.material.depthTest=!0;const G=Ve(Sa.replace("#include <visibility>",ve).replace("#include <steam>",Pa).replace("#include <contactReturn>",rt),o),I=Ne(),R=Ne();for(const k of l.batches){let N=function(W,fe){const D=K(fe,W===u.scene?null:W===q?R:I);D.name=k.tag+" "+k.lod,W.add(D)};const K=ft(k);k.tag==="abyss"?N(T,S):k.tag==="water"?N(T,b.material):k.tag==="horizon"||k.tag==="perspective"?(N(C,m),N(q,L)):(N(C,M),N(q,j),k.lod<3&&k.tag!=="bouee"&&N(u.scene,u.material))}T.add(ua(l.halos,o));async function Q(k){const K=ct(e,k),N=[...a.presence.passes(a,"bains"),b.pass,[u.map,u.scene.children],[d,C.children],[p,q.children],[n,[V.mesh,...T.children,b.drops]],[s,[G.mesh]]];await Promise.all([...Object.values({...c.uniforms,...w.uniforms}).map(W=>K(W.value)),e.preparePasses(N,k,1)])}function pe(){const k=e.getRenderTarget(),K=e.autoClear,N=e.autoClearDepth;try{e.autoClear=e.autoClearDepth=!0,e.setRenderTarget(u.map),e.render(u.scene,u.camera)}finally{e.autoClear=K,e.autoClearDepth=N,e.setRenderTarget(k)}return!0}const x=new Pe,P=new Pe,A=new Pe,Y=new J,z=new J(0,1,0),F=new J(0,-1,0),E=new J(.007,.017,.024),U=new J(.115,.156,.184);function ne(k){return P.copy(x,!1),P.position.y=2*H-x.position.y,x.getWorldDirection(Y).reflect(z).add(P.position),P.up.set(0,1,0).applyQuaternion(x.quaternion).reflect(z),P.lookAt(Y),P.updateMatrixWorld(),k?Be(P,F,H+.009):Be(P,z,-.012)}const oe={};function ce(k,K,N,W,fe){const D=a.motion?.bainsTime??K,Z=Ot(D);x.copy(k,!1),x.position.x-=ge,x.position.z-=be,x.updateMatrixWorld(),o.time.value=D,o.night.value=Z,h(D,o.lampFrom.value,o.lampTo.value),o.haze.value.lerpVectors(U,E,Z),o.sunRadiance.value.set(9.16,5.46,2.77).multiplyScalar(1-Z),o.viewProjectionInverse.value.multiplyMatrices(x.matrixWorld,x.projectionMatrixInverse),o.pointViewport.value.set(n.width,n.height),o.occlusion.value=W.ao?1:0;const $=x.position.y-H;if(o.submerged.value=$<0?1:0,$<0){const ye=Yt(x.position.x,x.position.z,oe),re=Gt[ye?.index??0];o.poolBasis.value.set(re.bx,re.bz,re.cx,re.cz),o.poolCenter.value.set(re.x,re.z,re.dx,re.dz)}v.update(x.position,a.motion?.bainsSeam);const at=e.autoClear,nt=e.autoClearDepth;try{e.autoClear=e.autoClearDepth=!0,d.setSize(n.width,n.height);const ye=Math.min(r?.48:.76,(r?806:1832)/Math.max(n.width,n.height));p.setSize(Math.ceil(n.width*ye),Math.ceil(n.height*ye)),b.update(e,D,N,a.motion),o.mirrorEnabled.value=0,W.reflections&&Math.abs($)>.02&&ne($<0)&&(o.eye.value.copy(P.position),o.mirrorVP.value.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),R.select(P,W.uncull),e.setRenderTarget(p),lt(e,q,P,H,ge,be,$<0?-1:1),A.copy(P,!1),A.position.x+=ge,A.position.z+=be,A.updateMatrixWorld(),a.drawLift(A,K,Z,null),o.mirrorEnabled.value=1),o.eye.value.copy(x.position),e.autoClear=!0,I.select(x,W.uncull),e.setRenderTarget(d),e.render(C,x),a.drawLift(k,K,Z,null),V.render(e,n),e.autoClear=!1,e.render(T,x),b.drops.visible&&e.render(b.drops,x),W.xr||a.presence.draw(k,a.motion,a,K),a.drawBathSpray(k,K,W),e.autoClear=!0,G.render(e,s)}finally{e.autoClear=at,e.autoClearDepth=nt}}function _(){st(C,u.scene,q,T),g.dispose(),b.dispose(!1),c.dispose(),w.dispose();for(const k of[u.map,d,p,V.material,G.material])k.dispose()}const de=()=>({time:a.motion?.bainsTime,night:o.night.value,cells:l.count});return{warm:Q,prepare:pe,draw:ce,dispose:_,scene:C,u:o,step:b.step,bodyEvent:b.bodyEvent,seek:b.seek,status:de}}export{Ga as createBains};
