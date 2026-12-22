import{aq as Le,U as We,V as Q}from"./pool-ZTXhR53_.js";import{O as Ce,P as Ie,d as he,c as Ue}from"./span-transfer-BzAndOBH.js";import{m as Y,d as qe,r as ne,t as Be,f as Oe,U as d,e as Xe,c as Ee,l as Ke,p as He,a as Ze,b as _e,g as ae,w as oe,h as Je,i as Qe,j as Ye,k as ge,n as $e,o as re,q as et,s as tt,u as nt,v as at,x as ot,y as rt,z as it,A as st,B as ct,C as lt,D as me,E as pt,F as ut,G as dt,H as ft,I as ht}from"./index-D0yAR6NI.js";import"./engine-DFsdP8Y5.js";import{m as gt}from"./mirror-spans--mhrXxsH.js";import{a as q,F as $,b as ve,K as mt,aw as _,aF as vt,V as we,g as ie,o as wt,u as yt}from"./geometry-CZJYVQ7R.js";import{bJ as se,bg as xt}from"./acoustics-CyDpeWb4.js";import{e as ye,d as xe,f as K,b as H}from"./site-shared-DwFQKxTe.js";import{s as bt}from"./strip-DJrvQJmI.js";import"./textiles-C-hr_vtY.js";import"./teaching-Cpmkl0eW.js";import"./cloth-streams-fkESUnsf.js";import"./iris-DgaEgb03.js";import"./load-B2_HSQfE.js";import"./batch-FMbbXnBS.js";import"./lobby-kit-B05dLGNK.js";const ce=.24;function Pt(e,a,n){const r=gt({site:e,motion:ce}),w=new q,v=new $,l=new ve,f={floor:!1,pane:null,weight:0};function m(o,i){const c=o.geometry;if(c.boundingBox.min.y<.005){const h=c.boundingBox.clone();h.max.y=Math.min(.005,h.max.y),l.union(h.expandByScalar(ce).translate(e))}r.register(o,i)}function x(o,i,c){(i||!c)&&v.setFromProjectionMatrix(w.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse)),f.floor=!i||!l.isEmpty()&&v.intersectsBox(l);const h=c?0:a.prepare(o.position,v),y=c?0:n.prepare(o.position,v);return f.weight=Math.max(h,y),f.pane=f.weight?h>=y?a:n:null,f}function b(o,i,c){r.draw(o,i?.005:-1/0,c)}return{register:m,prepare:x,draw:b}}const zt=`// x is the hinge axis on both signs and on the pressure gauges.
// Each column carries the hinge centre and its 2D rotor.
uniform mat4 serviceRig;
vec3 servicePosition(vec3 p,inout vec3 n){
  if(flags.x==0.)return p;
  if(flags.x>.017||abs(finish.b*255.-10.5)<.6)return clothPosition(p,n);
  vec4 rig=serviceRig[int(flags.x*255.+.5)-1];
  mat2 rotate=mat2(rig.z,rig.w,-rig.w,rig.z);
  p.yz=rig.xy+rotate*(p.yz-rig.xy);
  n.yz=rotate*n.yz;
  return p;
}
`,{abs:B,sin:R,cos:be,exp:Pe,sqrt:kt,max:Ft}=Math;function Gt({geometry:e}){const a=e.attributes.flags;if(!a?.array)return!1;for(let n=0;n<a.count;n++)if(a.getX(n)!==0)return!1;return!0}function Mt(e,a,n,r){if(e+=12.75,n+=48.8,e<-.092||e>.261||a<1.23||a>1.546||n<-.138||n>-.081)return!1;if(a<1.395&&n>-.124)return!0;if(r)for(const w of[-1,1]){const v=.084+w*.15,l=(a-(1.363-.009*w))/(1.542-1.363+.009*w);if(l>-.03&&B(n+.104+l*.03)<.0037&&B(e-v*(1-.651*l))<.0055)return!0}return!1}function Rt(e){const{geometry:a,part:n,map:r,transparent:w}=e,v=n==="till"&&(!r||r==="/surface/iron.webp"||r==="/passage/till-papiers.webp"),l=n==="relic"&&(!r||r==="/passage/relic-atelier.webp");if(w||!v&&!l&&!(n==="pump"&&r==="/surface/paint.webp"))return;const{position:m,tint:x,flags:b}=a.attributes;if(!b||!x)return;let o=0;for(let i=0;i<m.count;i++){const c=m.getX(i),h=m.getY(i),y=m.getZ(i);let g=0;if(v)Mt(c,h,y,!r)&&(g=3);else if(l)B(c+9.75)<.023&&h<1.853&&h>1.536&&B(y+51.894)<.048&&(g=4);else if(x.getX(i)<.21)for(let k=0;k<Y.length;k++){const[G,N,M,P]=Y[k];B(c-G-.038*P)<.026*P&&(h-N)**2+(y-M)**2<.64*P*P&&(g=k+1)}g&&(b.array[i*b.itemSize]=g,o=g===4?.082:g===3?.042:.008)}o&&(a.boundingSphere||a.computeBoundingSphere(),a.boundingSphere.radius+=o)}function le(e,a,n,r,w){const v=9.81/n,l=kt(v-r*r);let f=0,m=0;return(x,b,o,i)=>{if(x<0||x>.2)f=m=0;else if(x>0){const c=Ft(0,1-((o-e)**2+(i-a)**2)/1.44),h=w*b*c*c,y=f-h,g=Pe(-r*x),k=be(l*x),G=R(l*x)/l;f=h+g*(y*k+(m+y*r)*G),m=g*(m*k-(y*v+m*r)*G)}return f}}function J(e,a,n){return e<=0||e>5?0:R(e*a)*Pe(-e*n)}function St(e){const a=new q,n=a.elements,r=le(-12.666,-48.905,.229,1.31,.048),w=le(-9.75,-51.894,.254,.92,.107);let v,l,f;function m(o,i,c,h){n[o]=i,n[o+1]=c,n[o+2]=be(h),n[o+3]=R(h)}function x(o,i,c){const h=i.x-e.x,y=i.z-e.z,g=o-(v??o),k=h-l,G=y-f,N=k*k+G*G,M=g>0&&g<=.2&&N<36*g*g&&N>.09*g*g?-Math.tanh(.53*G/g):0;v=o,l=h,f=y;const P=Number.isFinite(c)?Math.floor(c/se):-1,T=P<0||P%3===2?-1:c-P*se,W=J(T-.048,37,5.3)-.77*J(T-6.218,39,6.1),C=R(21.3*o)+.72*R(16.1*o);for(let A=0;A<2;A++){const[,p,O]=Y[A],X=.0043*R(o*1.71+O)+.0023*C;m(A*4,p,O,(A?-.59:1)*(.024*W+X))}m(8,1.542,-48.934,.0037*R(o*2.56)+.049*J(T-3.84,6.42,1.31)+r(g,M,h,y)),m(12,1.84,-51.894,.0099*R(o*2.18)-.0047*R(o*5.26)+w(g,M,h,y))}function b(o){if(o.part==="pump"&&o.transparent&&!o.map){o.side=mt;const{tint:i}=o.geometry.attributes;for(let c=0;c<i.count;c++)i.array[4*c+3]=4}Rt(o)}return x(0,e,null),v=void 0,{uniforms:{serviceRig:{value:a}},bind:b,update:x}}const ze=[[-17.08,1.21,-37.32],[-17.08,1.22,-40.32],[-17.08,1.32,-43.87],[-17.08,1.2,-47.35],[-12.72,1.23,-47.35],[-8.35,1.32,-47.35],[-8.35,1.25,-50.82],[-8.35,1.31,-54.54],[-8.35,1.33,-58.63],[-13.53,1.27,-43.82]],Nt=`in vec3 where,rest,original;
in vec2 st,travel;
in vec4 dye,keyLight,rebounds;
flat in vec4 details,spec;
uniform bool mapped,hasNormal,survey,clearSheet,reflections;
uniform float neon,cut,gi,windowWeight;
uniform sampler2D plates,art,normalMap,weathering,floorPlate,windowPlate;
uniform vec3 cameraPosition;
uniform mat4 reflectionVP,windowUV;
uniform int pass,portal,pane;
uniform bool floorActive;
out vec4 outputLight;
const vec3 coral=vec3(1.,.017,.067);
const vec3 site=vec3(29.,0.,-178.);
#include <surface>
#include <probe>
#include <strip>
#include <fixtures>

// The 62 mm tubes occupy only a few texels in a survey. Intersect
// their plane in the receiver's own leg. Never extend the probe through
// the pump wall, the cashier window or a change in ceiling height.
vec3 serviceReturn(vec3 p,vec3 ray,float rough,vec3 recorded){
  if(ray.y<.03||p.y>3.095)return recorded;
  // The six raised opal letters occupy about 40% of their bounding
  // rectangle. They face the service cabinets across the short leg.
  if(ray.z<0.&&p.z> -46.25&&p.z< -45.89&&abs(p.x+12.75)<2.5){
    float fill=stripCoverage(ray,vec3(-12.75,2.799,-48.706)-p,vec3(.765,0.,0.),.116,rough);
    recorded=max(recorded,vec3(5.7,.266,.111)*(.4*fill));
  }
  if(rough>=.42)return recorded;
  float height=p.z> -42.?2.485:p.z< -56.?2.605:3.095;
  vec2 hit=p.xz+ray.xz*((height-p.y)/ray.y);
  int id;
  if(p.z> -42.)id=hit.y> -39.006?0:1;
  else if(p.z< -56.)id=8;
  else if(p.z> -45.9){
    if(p.x> -15.55)return recorded;
    id=hit.y> -45.757?2:3;
  }else if(p.z< -48.8){
    if(p.x< -9.85)return recorded;
    id=hit.y> -48.99?5:hit.y> -52.03?6:7;
  }else id=hit.x< -14.84?3:hit.x< -10.68?4:5;
  vec4 tube=housing[id],power=lampPower[id];
  vec3 axis=vec3(max(0.,tube.w),0.,min(0.,tube.w));
  float image=stripCoverage(ray,tube.xyz-p,axis,.031,rough);
  float fade=smoothstep(.03,.13,ray.y)*(1.-smoothstep(.26,.42,rough));
  // The measured probe already includes this source. Resolve only
  // power lost to its angular footprint, before mixing any live mirror.
  return max(recorded,(power.rgb+coral*(neon*power.a))*(image*fade));
}

// Follow the same continuous coordinate as a walker. Correct each probe
// against the room envelope rather than projecting the lights at infinity.
vec3 studioReturn(vec3 p,vec3 D,float r){
  vec3 low,high;
  float t;
  if(p.x< -15.54&&p.z>=-45.93){
    bool first=p.z> -42.;
    low=first?vec3(-18.02,0.,-42.):vec3(-18.65,0.,-48.8);
    high=first?vec3(-16.14,2.64,-36.):vec3(-15.55,3.25,-42.);
    t=sat((-p.z-37.32)/3.)+sat((-p.z-40.32)/3.55)+sat((-p.z-43.87)/3.48);
  }else if(p.z> -45.93){
    low=vec3(-15.57,0.,-45.6);high=vec3(-11.98,3.25,-42.32);t=9.;
  }else if(p.z> -48.81||p.x< -9.86){
    low=vec3(-18.65,0.,-48.8);high=vec3(-6.85,3.25,-45.9);
    t=3.+2.*sat((p.x+17.08)/8.73);
  }else{
    low=vec3(-9.85,0.,-60.7);high=vec3(-6.85,3.25,-45.87);
    t=5.+sat((-p.z-47.35)/3.47)+sat((-p.z-50.82)/3.72)+sat((-p.z-54.54)/4.09);
  }
  vec3 bound=mix(low,high,step(vec3(.0),D));
  vec3 d=abs(bound-clamp(p,low,high))/max(abs(D),vec3(.0001));
  vec3 target=mix(clamp(p,low,high),p,.17)+D*max(.14,min(d.x,min(d.y,d.z)));
  float level=sat((r-.05)/.07)+sat((r-.12)/.085)+sat((r-.205)/.112)+sat((r-.317)/.123)+sat((r-.44)/.24);
  int lo=min(4,int(level)),id=int(t);
  float q=level-float(lo);
  float b=smoothstep(.04,.96,fract(t));
  if(b>=1.){id=min(9,id+1);b=0.;}
  vec4 a=readProbe(target,id,lo,q);
  if(b>.001)a=mix(a,readProbe(target,min(9,id+1),lo,q),b);
  return serviceReturn(p,D,r,min(probeColor(a),vec3(21.)));
}

// On the spherical drop, the 32 mm mural tubes are much narrower than
// a pixel in reflected space. Integrate the projected diameter over the
// ray footprint. The bounds match the actual fixtures in the locker bay.
float tubeImage(vec3 R,vec3 centre,vec3 axis,float extent,float radius,float spread){
  float c=dot(axis,R);
  float along=dot(centre,c*R-axis)/max(.00001,1.-c*c);
  vec3 hit=centre+axis*clamp(along,-extent,extent);
  float t=dot(R,hit);
  if(t<=0.)return 0.;
  float miss=length(hit-R*t),w=t*spread;
  return smoothstep(-w,w,radius-miss)-smoothstep(-w,w,-radius-miss);
}
vec3 lockerImage(vec3 P,vec3 R,float spread){
  vec3 along=vec3(0.,0.,1.),across=vec3(1.,0.,0.);
  float cold=tubeImage(R,vec3(-6.955,2.586,-50.939)-P,along,1.28,.016,spread);
  float red=tubeImage(R,vec3(-6.955,2.586,-53.599)-P,along,1.28,.016,spread);
  float cage=tubeImage(R,vec3(-8.373,3.095,-53.94)-P,across,.563,.031,spread);
  return vec3(.01,1.,.97)*(8.2*cold)+coral*neon*(10.4*red+6.12*cage);
}

void main(){
  vec3 P=rest,G=normalize(original)*(gl_FrontFacing?1.:-1.);
  vec3 ray=cameraPosition-where;
  float d=max(.0001,length(ray));
  vec3 V=ray/d,dx=dFdx(P),dy=dFdy(P);
  vec2 du=dFdx(st),dv=dFdy(st);
  float variance=dot(dFdx(G),dFdx(G))+dot(dFdy(G),dFdy(G));
  if(pass==1&&P.y<.0061)discard;
  if(portal!=0&&pass==0){
    vec3 eye=cameraPosition-site;
    bool front=portal==1;
    float plane=front?-36.:-60.7;
    vec2 h=mix(eye.xy,P.xy,clamp((plane-eye.z)/(P.z-eye.z),0.,1.));
    if(abs(h.x+(front?17.08:8.35))>(front?.951:1.21)||h.y<-.02||h.y>(front?2.65:2.77))discard;
  }
  int kind=int(spec.b+.5);
  vec4 pigment=mapped?textureGrad(art,st,du,dv):vec4(1.);
  if(pigment.a<cut)discard;
  vec3 color=dye.rgb*dye.rgb*pigment.rgb;
  if(kind==18||kind==32||kind==33){
    vec3 gas=(kind==32?coral*neon:kind==33?vec3(.01,1.,.97):color);
    outputLight=vec4(color*.013+gas*details.z,1.);
    return;
  }
  float alpha=clearSheet?dye.a*pigment.a:1.;
  float rough=spec.r,metal=spec.g;
  vec3 N=G;
  WornSurface wear=surface(color,rough,metal,N,G,kind,spec.a,dx,dy,st,du,dv,d);
  if(kind==10||kind==11||kind==5||(kind==2&&metal<.08))
    softSurface(color,rough,N,wear,G,kind,dx,dy,du,dv,d);
  if(!clearSheet&&(kind==10||kind==11))rough*=mix(.68,1.,dye.a);
  float wet=0.;
  bool floorTile=kind==4&&G.y>.94&&P.y<.003;
  if(floorTile){
    vec4 filmNoise=textureGrad(noiseMap,P.xz*.145,dx.xz*.145,dy.xz*.145);
    float walk=textureGrad(noiseMap,P.xz*vec2(.397,.236),dx.xz*vec2(.397,.236),dy.xz*vec2(.397,.236)).g;
    float damp=smoothstep(.29,.689,filmNoise.r*.64+filmNoise.g*.22+.28*walk+.115*smoothstep(-44.,-36.,P.z));
    if(mapped&&hasNormal&&spec.a<.001){
      // Ten pressed courses share the 1.8 m photographed sheet. The
      // mortar is already printed in the colour, but its porosity was
      // lost when the separate metric tile grid was disabled.
      vec2 edge=.5-abs(fract(st*10.)-.5);
      vec2 joint=jointCoverage(edge,.0125,1.,max(vec2(.0002),10.*(abs(du)+abs(dv))));
      float grout=joint.x+joint.y-joint.x*joint.y;
      float chip=smoothstep(.0012,.021,dot(N-G,N-G));
      wear.grout=grout;
      wear.cavity=max(wear.cavity,.47*grout);
      wear.porosity=max(wear.porosity,.96*grout);
      wear.glaze*=(1.-grout)*(1.-.52*chip);
      rough=mix(.211+.076*(filmNoise.g-.5)+.103*chip,.728,grout);
      N=normalize(mix(G,N,.43+.54*chip));
    }
    wet=wetGlaze(color,rough,N,G,wear,damp);
    wet=max(wet,contactFilm(where,G,dx,dy,wet,color,rough,N).x);
  }else if(kind==3&&mapped&&hasNormal&&abs(G.y)<.06&&P.y<.33){
    // Splash wicks up only the foot of the ceramic dado. The mineral
    // joints carry water, while the exposed faces support a clear film.
    float wick=(1.-smoothstep(.03,.33,P.y))*(.2+.62*wear.glaze);
    wet=wetGlaze(color,rough,N,G,wear,wick);
  }
  rough=clamp(sqrt(rough*rough+min(.16,variance*.43)),.069,.986);
  float nv=clamp(dot(N,V),.002,1.);
  bool glass=clearSheet&&(kind==7||kind==8||kind==20);
  bool bead=clearSheet&&kind==7&&spec.a>.2549;
  vec3 F=bead?vec3(.0204):finishF0(color,kind,metal,wet);
  vec3 diffuse=bodyColor(color,F,kind,metal,nv,wear);
  if(glass){
    alpha=sheetAlpha(alpha,nv,F.r);
    // At the rim Fresnel raises the reflected share, not the amount
    // of suspended pigment in clear water.
    diffuse*=bead&&reflections?dye.a:alpha;
  }
  vec3 localKey;
  vec3 illumination=nightRadiance(N,G,localKey);
  float mask=.095+.905*smoothstep(.00017,.014,luminance(illumination));
  vec3 light=diffuse*illumination;
  if(clearSheet){
    // Scratches in the wired glass scatter incident light. The transmission
    // remains untinted at a clean centre and falls at a glancing angle.
    mask=1.;
    light+=diffuse*(.044+.064*pigment.a);
  }
  if(torchPower>0.){
    vec3 toLamp=torchPosition-where;
    float dist=length(toLamp);
    vec3 L=toLamp/max(.0001,dist);
    light+=directHandLight(where,G,L,dist)*(diffuse*sat(dot(N,L))+directLobe(N,V,L,rough,F,.016))/pi;
    if(gi>.0)light+=gi*diffuse*secondaryHandLight(where,G);
  }
  if(reflections&&rough<.79){
    vec3 R=reflect(-V,N);
    float weight=0.;
    if(bead)R=dropRay(V,G,st,alpha,weight);
    vec3 env=studioReturn(bead?P+.10*R:P,R,rough)*(.66+.34*mask);
    light+=weight*env;
    if(floorActive&&floorTile&&pass==0){
      vec4 clip=reflectionVP*vec4(where,1.);
      vec2 uv=clip.xy/max(.001,clip.w)*.5+.5+N.xz*(.018+.056*wet);
      float keep=1.-smoothstep(.415,.499,max(abs(uv.x-.5),abs(uv.y-.5)));
      vec4 mirror=textureLod(floorPlate,uv,clamp(rough*rough*25.+.22*d*rough,.7,6.8));
      env=mix(env,mirror.rgb,keep*smoothstep(.03,.85,mirror.a)*(.48*wear.glaze+.48*wet));
    }
    if(pass==0&&clearSheet&&windowWeight>0.&&((pane==1&&abs(P.z+48.955)<.03)||(pane==2&&abs(P.x+15.55)<.12))){
      vec2 uv=(windowUV*vec4(where,1.)).xy+(pane==1?N.xy:N.zy)*.009;
      float edge=max(abs(uv.x-.5),abs(uv.y-.5));
      vec3 mirror=textureLod(windowPlate,uv,0.).rgb;
      env=mix(env,mirror,windowWeight*(1.-smoothstep(.48,.5,edge)));
    }
    vec2 dfg=integratedGGX(nv,rough);
    if(bead&&dot(st,st)<.01){
      // Use the outer interface for the light sources and the bent ray
      // through both interfaces for the transmitted room.
      float spread=max(.012,.8*sqrt(variance)+rough*rough);
      env=lockerImage(P,reflect(-V,G),spread);
    }
    vec3 reflected=env*finishSpecular(dfg,F,nv,wear);
    // The booth sits beyond the corridor probes. Resolve the 218 mm
    // luminous disc on the enamel, brass and coins under the shade,
    // using its projected solid angle. Diffuse is already on the plate.
    if(P.z< -48.65&&P.x< -10.51&&P.x> -14.99&&P.y>=1.03&&P.y<1.566){
      vec3 toDisc=vec3(-13.41,1.566,-49.428)-P;
      float d2=max(.00001,dot(toDisc,toDisc));
      vec3 L=toDisc*inversesqrt(d2);
      float cone=.109*inversesqrt(d2+.109*.109);
      vec3 source=vec3(8.60,4.59,1.16)*(mask*cone*cone*L.y);
      reflected+=source*directLobe(N,V,L,rough,F,.5*cone);
    }
    if(clearSheet&&!glass){
      alpha=clamp(alpha+fresnel(F,nv).r*.52,.034,.94);
      reflected/=alpha;
    }
    light+=reflected;
  }
  if(glass)light/=alpha;
  // The visitor interrupts the fluorescent housings, leaving the wall
  // bounce, the hand light and the wet floor's reflected view intact.
  if(pass==0&&!clearSheet)alpha=1.+sat(luminance(diffuse*localKey)/max(.000001,luminance(light)));
  outputLight=vec4(max(light,vec3(0.)),alpha);
}
`,F=new we(ye,0,xe),ke=e=>e.replace("clothPosition(","servicePosition(").replace("#include <drapery>",ut+`
`+zt),pe=ke(ft.replace("#include <poolFields>","")),ue=ke(ht),jt=`#define INDOOR
`+ct+`
`+lt;function Fe(e,a){const n=a.map(r=>"vec4("+r.map(w=>w.toFixed(6)).join(",")+")");return"const vec4 "+e+"["+a.length+"]=vec4["+a.length+"]("+n.join(",")+");"}const Vt=Fe("housing",me.map(([e,a,n,r,,,,w])=>[e,n-pt,a,(w?-1:1)*.5*r])),Dt=Fe("lampPower",me.map(([,,,,e,a,n])=>n===32?[0,0,0,a]:[...new yt(e).multiplyScalar(a).toArray(),0])),de=[ge,tt,nt,at,"#define PROBES "+ze.length,Nt.replace("#include <probe>",ot).replace("#include <surface>",jt).replace("#include <strip>",bt).replace("#include <fixtures>",Vt+`
`+Dt)].join(`
`),Tt=ge+$e+re.slice(0,re.indexOf("void main()"))+et+`
layout(location=1) out vec4 luminous;
void main(){
  vec2 q=(floor(uv/pixel)+.5)*pixel;
  vec3 p=position(q);
  float d=length(p);
  float j=samplePhase(gl_FragCoord.xy,int(frame));
  vec3 reflected;
  float occ=ambient(p,d,q,j,reflected);
  vec4 path=galleryAir(eye,p+eye,d,j,air);
  result=vec4(0.,occ*path.a,0.,d);
  luminous=vec4(air*path.rgb+reflected*path.a,1.);
}`,fe=rt.replaceAll("tint","albedo"),S=(...e)=>new we(...e);function Ge({x:e,z:a,width:n,height:r}){return new ve(S(e-n/2-.06,-.05,a-.15),S(e+n/2+.06,r+.05,a+.15))}const At=Ge(K),Lt=Ge(H);function Wt(e,a,n,r,w,v){const l=new _,f=new _,m=new _,x=new $,b=new q,o=t=>n.textures.get(t)??null,i=new vt,c=S(),h=qe(),y=new $,g=[],k=ne(1,S(-12.75,1.8,-48.955).add(F),S(-1,0,0),S(0,1,0),3.81,1.53,6.35),G=ne(2,S(-15.55,1.642,-43.925).add(F),S(0,0,-1),S(0,1,0),3.05,1.675,5.5),N=Pt(F,k,G),M=Be(1,1,!0);M.texture.name="Passage glass";const P=Oe(Tt,{...w,ao:d(!0)}),T=Xe(r.shared,ye,xe),W=Ee("passage",F),C=St(F),A=Ke(a.batches,"passage",F.x,F.z),p={...r.shared,...W.uniforms,...C.uniforms,gi:d(1),portal:d(0),pass:d(0),neon:d(1),reflections:d(!0),noiseMap:d(n.noise),weathering:d(o("/marees/weathering.webp")),...He(o,"passage"),studio:d(o("/passage/lighting/mirrors.webp")),centers:d(new Float32Array(ze.flat())),floorPlate:d(null),floorActive:d(!1),reflectionVP:d(new q),windowPlate:d(null),windowUV:d(new q),pane:d(0),windowWeight:d(0)},O=Ze("passage",F,a.batches,l,m,pe,de,p,{scene:f,vs:ue,fs:fe},a.hardware);for(const t of a.batches){if(t.part==="aperture")continue;a.hardware||(W.bind(t),C.bind(t));const s={...p,art:d(o(t.map)),normalMap:d(o(t.normalMap)),mapped:d(!!t.map),hasNormal:d(!!t.normalMap),survey:d(_e(t.normalMap)),cut:d(t.cut),clearSheet:d(t.transparent)},z=ae(pe,de,s,{side:t.side,transparent:t.transparent,depthWrite:!t.transparent,forceSinglePass:!0});oe(t,z),z.defaultAttributeValues.atlasUV=[0,0],Je(t.geometry,"localLight","localBounce");const u=new ie(t.geometry,z);if(u.position.copy(F),u.name=t.part,(t.transparent?m:l).add(u),e.geometry?.indirect&&!t.paper&&!t.dynamic&&!t.transparent&&(t.rigid??Gt(t))&&Le(u),N.register(u,t.reflection),t.shadow){const j=new ie(t.geometry,ae(ue,fe,{...W.uniforms,...C.uniforms,mapped:s.mapped,surface:s.art,alphaCut:s.cut,diffuse:d(.76)},{side:wt}));oe(t,j.material),j.position.copy(F),f.add(j)}Qe(t.geometry),g.push({part:u,box:t.geometry.boundingBox.clone().expandByScalar(.24).translate(F)}),v&&!a.hardware&&Ye(t)}function X(t,s,z){const u=()=>dt(e,l,t,s?0:-100);z?N.draw(t,s,u):u()}function Me(t,s,z){i.position.copy(t.position),i.position.y=-t.position.y,t.getWorldDirection(c),c.y=-c.y,i.up.set(0,1,0).applyQuaternion(t.quaternion),i.up.y=-i.up.y,i.lookAt(c.add(i.position)),i.projectionMatrix.copy(t.projectionMatrix),i.updateMatrixWorld(),p.reflectionVP.value.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),p.pass.value=1,e.setRenderTarget(s),e.clear(),X(i,!0,z),p.floorPlate.value=s.texture,p.floorActive.value=!0}function Re(t,s,z){const u=v?352:848;M.setSize(u,Math.round(u*t.height/t.width)),p.pass.value=2,e.setRenderTarget(M),e.clear(),X(t.panel,!1,z),p.windowUV.value.copy(t.project),p.windowPlate.value=M.texture,p.windowWeight.value=s,p.pane.value=t.id}function ee(t,s){return x.setFromProjectionMatrix(b.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse)),x.intersectsBox(s?Lt:At)}function Se(t,s,z,u,j,U,E){const{position:L}=t,V=L.z>=K.z?1:L.z<=H.z?2:0;if(V&&!E&&!ee(t,V===2))return;A.update(p.time.value,L,r.shared),W.update(I.clock,L,r.shared.wetAt?.value),C.update(I.clock,L,I.sea),O?.(I.clock,L),p.portal.value=V;const Ve=p.neon.value;p.neon.value=xt(I.clock).red,p.gi.value=Number(u.gi),p.reflections.value=!!u.reflections,P.uniforms.ao.value=!!u.ao,E&&r.prepareTorch(t,u,p.time.value,j,U);const De=e.autoClear;try{if(e.autoClear=!1,p.floorPlate.value=null,p.floorActive.value=!1,p.windowPlate.value=null,p.windowWeight.value=0,u.reflections&&(!V||Math.abs(L.z-(V===1?K:H).z)<2.9)){const D=u.reflectionMode!=="reference"&&!u.uncullPassage&&!u.uncull,{floor:Te,pane:te,weight:Ae}=N.prepare(t,D,V);Te&&Me(t,z[0],D),te&&Re(te,Ae,D)}p.pass.value=0;const Z=V&&!E&&!u.uncullPassage&&!s.scissorTest&&h(t,V===1?K:H,s.width,s.height,.24);if(Z){s.scissor.copy(Z),s.scissorTest=!0,b.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),y.setFromProjectionMatrix(st(b,s));for(const D of g)D.part.visible=y.intersectsBox(D.box)}try{e.setRenderTarget(s),E&&e.clear(),e.render(l,t),e.render(m,t)}finally{if(Z){for(const D of g)D.part.visible=!0;s.scissor.set(0,0,s.width,s.height),s.scissorTest=!1,e.setRenderTarget(s)}}T.draw(e,t,s,u)}finally{e.autoClear=De}return Math.abs(Ve-p.neon.value)>.35}function Ne(){T.dispose(),it(l,m,f),M.dispose(),P.material.dispose()}function je({main:t,mirror:s,colored:z,settings:u}){const j=[...l.children,...m.children],U=[[t,[...j,T.mesh]],[z,[P.mesh]]];return u.reflections&&U.push([s[0],j]),u.torch&&U.push([s[0],f.children]),U}const I={draw:Se,seesDoor:ee,mist:P,lamp:f,dispose:Ne,passes:je,blockers:a.blockers,lighting:a.lighting,moments:p.moments,clock:0};return I}function Ct(e,a){for(const{geometry:n}of e){const r=n.getAttribute("compactUV");r&&a&&n.setAttribute("atlasUV",r),r&&n.deleteAttribute("compactUV")}}async function It(e,a=!1){const n=await We("passage",{signal:e,prepare:e&&{compact:a}});Q(e);const r=n.galleryDetail??await Ce("?v="+n.lighting.version,"detail","./passage/lighting/",e);return Q(e),n.galleryDetail?delete n.galleryDetail:Ct(n.batches,a),Ie(n,new Uint8Array(r)),n}function Ut(e,a,n){return Wt(e.renderer,a,n,e.set,e.uniforms,e.compact)}async function an(e,a,n){const{signal:r}=n,w=await It(r,e.compact),v=!!e.world.resident||!!e.traverse?.crossing,l=await Ue({gallery:w},e.renderer,{},null,a,n,v);try{Q(r);const f=Ut(e,w,l);return Object.assign(f,{assets:l})}catch(f){throw he(l),f}}function on(e){e.dispose(),he(e.assets)}export{Ut as attachGallery,on as closeGallery,an as openGallery,It as readGallery};
