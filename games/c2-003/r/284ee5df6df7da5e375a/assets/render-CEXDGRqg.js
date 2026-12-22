const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./audio.worker-BcK5cFm8.js","./acoustics-CyDpeWb4.js","./site-shared-DwFQKxTe.js","./engine-DFsdP8Y5.js","./geometry-CZJYVQ7R.js","./pool-ZTXhR53_.js","./textiles-C-hr_vtY.js","./teaching-Cpmkl0eW.js"])))=>i.map(i=>d[i]);
import{Z as Pe,a3 as Ue,W as De,aH as Re,t as Ce,f as Ve,U,k as Ee,n as Ie,o as ge,g as Ge,S as Ae}from"./index-D0yAR6NI.js";import{restore as Oe}from"./desktop-model-plXrdeAy.js";import{_ as We,S as Ne,V as xe}from"./pool-ZTXhR53_.js";import{Q as _e,k as Qe}from"./span-transfer-BzAndOBH.js";import{m as $e}from"./mirror-spans--mhrXxsH.js";import{az as X,ad as He,b as de,aA as O,$ as Xe,h as Y,cs as Ze,X as J,_ as we,f as Ke,bQ as Ye}from"./acoustics-CyDpeWb4.js";import"./engine-DFsdP8Y5.js";import{m as te,a as Je,F as et,V as K,b as tt,z as Be,aa as nt,c as ot,au as at,L as rt,aF as it,a9 as st,a2 as ct,aw as lt,o as ft,g as dt,Q as pt}from"./geometry-CZJYVQ7R.js";import{s as ut}from"./strip-DJrvQJmI.js";import"./site-shared-DwFQKxTe.js";import"./cloth-streams-fkESUnsf.js";import"./iris-DgaEgb03.js";import"./teaching-Cpmkl0eW.js";import"./load-B2_HSQfE.js";import"./batch-FMbbXnBS.js";import"./lobby-kit-B05dLGNK.js";import"./textiles-C-hr_vtY.js";const be=[[0,-2.42,"z",16767685,6.9],[0,-5.5,"x",16375742,5.3],[4.4,-5.5,"x",14742764,7.7],[8.8,-5.5,"x",16770735,4.8],[13.2,-5.5,"x",13628909,6.8],[17.6,-5.5,"x",13232109,5.6],[17.6,-8.58,"z",13756666,7.3]].map(([e,o,n,i,a],f)=>({x:e,y:2.665,z:o,axis:n,color:i,glow:a,fx:31+f})),{min:pe,max:ee,abs:ne,sin:le,cos:ye,hypot:A,floor:ze}=Math,fe=e=>ee(0,pe(1,e));function Q(e,o,n){const i=fe((n-e)/(o-e));return i*i*(3-2*i)}const H=(e,o,n,i=.044)=>e.setTargetAtTime(o,n,i),ae=[{key:"nightDoor",x:0,z:0,rate:.93},{key:"mallDoor",x:X,z:-O,rate:1.04}],re=Y,ie=X-Y,se=-de+Y,oe=-de-Y,ht=[[3,8.917,0,.107],[3,8.917,0,.35],[1,13.71,4.19,.075]];function ke(e,o,n,i,a){return o>0&&n>0?Q(0,.79,(o*n-e*i)/a):i>0&&e>0?Q(0,.79,(i*e-n*o)/a):0}function Te(e,o,n,i){const{x:a,y:f,z:k,yaw:d}=o,x=e.y-f,w=e.x-a,L=e.z-k,T=ee(.01,A(w,L)),p=ke(a-re,k-se,e.x-re,e.z-se,T),u=ke(ie-a,oe-k,ie-e.x,oe-e.z,T),h=ee(p,u),M=u&&(!p||k<oe),q=(M?ie:re)-a,P=(M?oe:se)-k,_=h?A(q,P)+A(w-q,L-P):T,D=A(T+(_-T)*h,x),R=w+(q-w)*h,S=L+(P-L)*h,C=ee(.48,A(R,S,x)),b=ee(0,(R*le(d)+S*ye(d))/C),W=.9*(R*ye(d)-S*le(d))/C,I=e.door?0:Q(0,.48,k)*(1-o.nightDoor)+Q(-O,-O-.48,k)*(1-o.mallDoor),N=e.level*(1-.59*p)*(1-.59*u)*(1-.83*I)/A(1,D/e.reach),t=e.hz*(1-.47*b)/(1+4.3*h+2.8*pe(p,u)+7*I);return i?(e.stereo.pan.value=W,e.filter.frequency.value=t,e.gain.gain.value=N):(H(e.stereo.pan,W,n,.024),H(e.filter.frequency,t,n),H(e.gain.gain,N,n,e.door?.019:.042)),D}function mt(){let e,o,n,i,a=!0,f=!1,k,d,x=.61,w=0,L=0,T=-1/0;const p=new Map,u=new Set,h=new Map,M=[0,0];function q(){if(!f){clearTimeout(k);try{if(!e){const t=globalThis.AudioContext||globalThis.webkitAudioContext;if(!t)return;e=new t({latencyHint:"interactive"});const l=e.createBiquadFilter();l.type="highpass",l.frequency.value=41,o=e.createGain(),o.gain.value=0,o.connect(l).connect(e.destination);const r=e.createBiquadFilter();r.frequency.value=4130,l.connect(r);for(const[c,m,y]of[[.0067,-.68,.164],[.0114,.71,.143],[.043,-.18,.082]]){const v=e.createDelay(.05),s=e.createStereoPanner(),F=e.createGain();v.delayTime.value=c,s.pan.value=m,F.gain.value=y,r.connect(v).connect(s).connect(F).connect(e.destination)}}a=!1,e.state!=="running"&&e.resume().catch(()=>{})}catch{N()}}}function P({name:t,pcm:l}){if(!e||p.has(t))return;const r=e.createBuffer(1,l.length,Xe);r.copyToChannel(l,0),p.set(t,r)}function _(){if(n||(n=new He(()=>new Worker(new URL(""+new URL("audio.worker-ChNEUHuf.js",import.meta.url).href,import.meta.url),{type:"module"})),n.send({},P)),!!n.failed){if(!i)i=!0,We(async()=>{const{traverseTakes:t}=await import("./audio.worker-BcK5cFm8.js");return{traverseTakes:t}},__vite__mapDeps([0,1,2,3,4,5,6,7]),import.meta.url).then(({traverseTakes:t})=>{e&&(i=t())}).catch(()=>{});else if(i!==!0){const t=i.next();t.done?i=!0:t.value&&P({name:t.value[0],pcm:t.value[1]})}}}function D(t,l,r,c,m,y,v,s,F,j=!1,z=!1){const g=p.get(l);if(!g)return;const B=e.createBufferSource(),E=e.createGain(),G=e.createStereoPanner(),V={src:B,gain:E,stereo:G,x:r,y:c,z:m,level:y,reach:s,hz:F,door:j};B.buffer=g,B.loop=z,B.playbackRate.value=v;const Z=e.currentTime;r==null?(E.gain.value=y,G.pan.value=c,B.connect(E)):(V.filter=e.createBiquadFilter(),V.filter.Q.value=-1,B.connect(V.filter).connect(E)),E.connect(G).connect(o);const $=V.filter?Te(V,t,Z,!0)/343:0;B.onended=()=>{B.disconnect(),V.filter?.disconnect(),E.disconnect(),G.disconnect(),u.delete(V)},u.add(V);const qe=z?((t.time*v+.073*ne(r-m))%g.duration+g.duration)%g.duration:0;return B.start(Z+(z?0:$),qe),V}function R(t,l,r,c,m,y,v,s,F,j,z=!1){const g=h.get(l);if(v<35e-5)g&&(H(g.gain.gain,0,e.currentTime,.022),g.retired=!0,g.src.stop(e.currentTime+.15),h.delete(l));else if(g)g.level=v,g.hz=j,g.x=c,z&&H(g.src.playbackRate,s,e.currentTime,.031);else{const B=D(t,r,c,m,y,v,s,F,j,z,!0);B&&h.set(l,B)}}function S(t,l,r){const{key:c,x:m,z:y,rate:v}=ae[l],s=t[c],F=d[c],j=s-F,z=Math.sign(j);z&&z!==M[l]&&D(t,"catch",m+.36,2.31,y,.129,z>0?v:v*.86,3.1,4760,!0),z&&(!s||s===1)&&(D(t,s?"open":"close",m+s*.66,s?2.18:1.22,y,s?.226:.314,v,3.3,6230,!0),A(t.x-m,t.z-y)<6.6&&D(t,"slat",m-s*.67,2.26,y,.084,1.16*v,2.1,4710,!0)),M[l]=s===1||s===0?0:z;const g=fe(ne(j)*.8/r);R(t,c,"rail",m+.42*s,2.25,y,.163*Math.sqrt(g),v*(.58+.49*g),2.8,4870,!0)}function C(t){const{x:l,z:r,nightDoor:c,mallDoor:m,time:y}=t;for(const[s,F]of be.entries()){const j=A(l-F.x,r-F.z),z=s===3?y%8.917:(y+4.19)%13.71,g=s===3?z<.107||z>.186&&z<.35:s===1&&z<.075,E=.049*(s===3?1.68:s===1?1.24:.84)*Q(7.42,3.8,j)*(g?.085:1);R(t,s,"tube",F.x,F.y,F.z,E,1,1.89,s===3?6330:3620)}R(t,"counter","fan",8.53,.84,-6.59,.065*Q(9,4,ne(l-8.53)),.74,2.17,1390),R(t,"night","fan",0,1.9,.7,(.041+.064*c)*Q(8.6,1.4,A(l,r)),.95,3.67,820+1390*c);const v=Q(10.84,2.7,A(l-X,r+O));R(t,"roof","rain",X,2.17,-O-.47,v*(.094+.135*m),.91,4,1510+5570*m);for(const s of u)s.filter&&!s.retired&&Te(s,t,e.currentTime,!1)}function b(t,l){const{time:r,speed:c,walk:m,x:y,z:v,y:s}=t;S(t,0,l),S(t,1,l);for(const[E,G,V,Z]of ht){if(ze((r+V-Z)/G)===ze((d.time+V-Z)/G))continue;const $=be[E];A(y-$.x,v-$.z)<7&&D(t,"starter",$.x,$.y,$.z,Z===.107?.137:.214,E===3?.94:1.17,2.45,7300)}if(y<4.05!=d.x<4.05&&ne(v+de)<1.6&&r-T>24&&(T=r,D(t,"token",4.05,.723,-4.61,.287,1.02,2.21,6650)),c<.11||s>1.82||v>0||v<-O){x=.6;return}const F=m-d.walk;if(!(F>0&&F<=c*l+.48)||(x+=F/(.48+.17*c),x<1))return;x%=1;const j=w++%4+(c>2.48?4:0),z=j%2?1:-1,g=p.has("sole"+j)?"sole"+j:"sole"+j%2,B=(.53+.112*pe(4.2,c))*(.72+.28*Q(.98,1.54,s));D(t,g,null,z*.155,null,B,.97+.058*le(4.7*r))}function W(t){if(f)return;if(!t.enabled||!(t.weight>0)){I();return}if(a&&q(),!e)return;_();const l=e.currentTime,r=t.time-d?.time;if(t.weight!==d?.weight&&H(o.gain,1.72*fe(t.weight),l,.033),r>0&&r<.48)b(t,r);else if(r!==0){M.fill(0),t.time<T&&(T=-1/0),x=.61;for(const c of u)(!c.src.loop||c.door)&&c.src.stop();for(const{key:c}of ae)h.delete(c)}l>=L&&(C(t),L=l+1/36),d={time:t.time,weight:t.weight,x:t.x,walk:t.walk,nightDoor:t.nightDoor,mallDoor:t.mallDoor}}function I(){if(!(a||!e)){a=!0,d=null,H(o.gain,0,e.currentTime,.015);for(const t of u)(!t.src.loop||t.door)&&t.src.stop(e.currentTime+.109);for(const{key:t}of ae)h.delete(t);k=setTimeout(()=>{a&&e?.suspend().catch(()=>{})},195)}}function N(){f=!0,clearTimeout(k),n?.dispose();for(const t of u)t.src.stop();u.clear(),h.clear(),p.clear(),e?.close().catch(()=>{}),e=n=o=i=d=null}return{start:q,pause:I,update:W,dispose:N}}function vt(e){const o=new tt,n=new K;for(const{pass:i,geometry:a}of e){if(i!=="lit")continue;const{position:f,finish:k}=a.attributes;for(let d=0;d<f.count;d++)k.array[d*4+3]===46&&o.expandByPoint(n.fromBufferAttribute(f,d))}return o.expandByScalar(.04)}function gt(e,o,n){const i=e%8.917,a=(e+4.19)%13.71,{smoothstep:f}=Be,k=Math.max(1-f(i,.086,.121),f(i,.165,.186)*(1-f(i,.287,.352)));return n.set(1-.77*o*(1-f(a,.042,.082)),1-.93*o*k,.77+.18*o*Math.sin(4.1*e))}function xt(e){const o=e%8.917,n=(e+4.19)%13.71;return e>=0&&e<86400&&o>.4&&o<8.88&&n>.13&&n<13.67}function wt(e,o,n,i,a=new te){const f=vt(e),k=new et,d=new Je,x=new K,w=new te,L=new te;let T,p,u,h,M,q,P,_,D,R;return function(C,b,W,I,N){const t=T;T=void 0;const l=!b.xr&&!b.uncull&&!b.uncullPassage&&Pe(b.reflectionMode)==="adaptive",r=l&&!C.cut&&!b.still&&!b.torch&&xt(I)&&!k.setFromProjectionMatrix(n.vp).intersectsBox(f);if(r&&Number.isFinite(t)&&t===o.reflectionVersion&&p===o.width&&u===o.height&&q===W&&w.equals(i)&&L.equals(a)&&P===b.quality&&_===b.gi&&D===b.environment&&R===b.hdr&&I>=M&&I-M<=1/30&&Ue(d,n.vp,n.camera.position,x,C.frame-h,p,0,u)){n.vp.copy(d);return}N(l),r&&(T=o.reflectionVersion,p=o.width,u=o.height,h=C.frame,M=I,q=W,P=b.quality,_=b.gi,D=b.environment,R=b.hdr,d.copy(n.vp),x.copy(n.camera.position),w.copy(i),L.copy(a))}}const bt="452760279123fea4",yt={version:bt},zt={bounds:[-Y,0,-O,X+Y,2.84,0],probes:[112,14,60],floor:[2016,1100]},{bounds:Le,probes:[ue,he,me],floor:[Me,Se]}=zt,ce=ue*he*me*6*4;function kt(e){const o=n=>"./deluge/traverse-gi/"+n+".bin.gz?v="+yt.version;return{traverseContacts:o(e?"corners-s":"corners"),traverseField:o("light")}}function Fe(e,o){return e.name="La Traverse · "+o,e.minFilter=e.magFilter=rt,e.generateMipmaps=!1,e.unpackAlignment=1,e.onUpdate=n=>{const{width:i,height:a,depth:f}=n.image;n.image={width:i,height:a,depth:f},n.onUpdate=null},e.needsUpdate=!0,e}function Tt(e){const o={traverseBaked:{value:!1},traverseBounce:{value:null},traverseFloor:{value:null}};if(!e)return o;const n=_e(e);if(n.length!==ce+2*Me*Se)throw Error("Incorrect Traverse lighting field size");const i=new nt(n.subarray(0,ce),2*ue,3*he,me),a=new ot(n.subarray(ce),Me,Se);return a.format=at,o.traverseBounce.value=Fe(i,"diffuse irradiance"),o.traverseFloor.value=Fe(a,"terrazzo contact"),o.traverseBaked.value=!0,o}const Lt=`
uniform bool traverseBaked;
uniform highp sampler3D traverseBounce;
uniform sampler2D traverseFloor;
const vec3 passageMin=vec3(${Le.slice(0,3).join(",")});
const vec3 passageSize=vec3(${Le.slice(3).join(",")})-passageMin;
const vec3 passageStep=vec3(1.)/vec3(${ue},${he},${me});

// The bake stores sqrt(irradiance / pi). A half-texel inset keeps the
// interpolator inside each lobe even on the two outside corners.
vec3 traverseSurfaceGI(vec3 p,vec3 n,out float shadow){
  shadow=1.;
  if(!traverseBaked)return mix(vec3(.044,.035,.027),vec3(.027,.039,.046),smoothstep(2.,16.,p.x));
  vec3 uvw=clamp((p-passageMin)/passageSize+n*.46*passageStep,.5*passageStep,1.-.5*passageStep);
  vec3 q=uvw*vec3(.5,1./3.,1.);
  vec3 signShift=step(vec3(0.),-n)*.5;
  vec4 x=textureLod(traverseBounce,q+vec3(signShift.x,0.,0.),0.);
  vec4 y=textureLod(traverseBounce,q+vec3(signShift.y,1./3.,0.),0.);
  vec4 z=textureLod(traverseBounce,q+vec3(signShift.z,2./3.,0.),0.);
  vec3 w=n*n;
  shadow=dot(w,vec3(x.a,y.a,z.a));
  return w.x*x.rgb*x.rgb+w.y*y.rgb*y.rgb+w.z*z.rgb*z.rgb;
}

vec3 traverseGI(vec3 p,vec3 n){
  float unused;
  return traverseSurfaceGI(p,n,unused);
}

// One RG fetch replaces the broad volume penumbra with the 1 cm floor
// solve. Its other channel carries only the short-range ambient contact.
float traverseContact(vec3 p,vec3 n,inout float shadow){
  if(!traverseBaked||p.y>.004||p.y<-.004||n.y<.65)return 1.;
  vec2 tile=textureLod(traverseFloor,(p.xz-passageMin.xz)/passageSize.xz,0.).rg;
  shadow=tile.g;
  return tile.r;
}
`,Mt=`precision highp float;
precision highp int;
in vec3 position;
in vec4 normal,dye,finish;
in vec2 uv;
uniform mat4 projectionMatrix,viewMatrix;
uniform vec2 openings;
uniform int actor;
out vec3 point,axis;
out vec4 tint;
out vec2 st;
out float shade;
flat out vec4 surface;
void main(){
  vec3 p=position;
  if(actor>0){
    float travel=actor<3?openings.x:-openings.y;
    p.x+=(actor==1||actor==3?-.805:.805)*travel;
  }
  point=p;
  shade=normal.w;
  axis=normal.xyz;
  st=uv;
  tint=vec4(pow(dye.rgb,vec3(2.2)),dye.a);
  surface=round(finish*255.);
  gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
}
`,St=`precision highp float;
precision highp int;
uniform vec3 cameraPosition,aim;
uniform vec3 mallOffset;
uniform float beam,lightScale,indirectLight;
uniform vec3 circuit;
uniform vec2 openings,roomLight;
uniform int actor;
uniform sampler2D noiseMap,plates;
#ifndef REFLECT
uniform sampler2D reflectionMap;
uniform mat4 reflectedVP;
uniform float reflectFloor;
#endif
in vec3 point,axis;
in vec4 tint;
in vec2 st;
in float shade;
flat in vec4 surface;
out vec4 result;
#include <indirect>

float sat(float f){return clamp(f,0.,1.);}
#include <visitor>
#include <strip>
float sq(float f){return f*f;}
float ignition(int id){
  return id==32?circuit.x:id==34?circuit.y:id==46?circuit.z:1.;
}

// The diffuse throw is shared with the offline transport solve. A
// 1.14 m batten has a much longer specular reach on glazed ceramic.
// The visible diffusers emit 4.8–7.7 units at full supply for 1.54–2.63
// units of diffuse power. Fade out before the three-light set changes.
vec3 lineLight(vec3 ray,vec3 n,float rough,vec3 diff,vec3 spec,
               vec3 pos,vec3 strip,vec3 energy){
  vec3 v=pos-point;
  float r2=dot(v,v);
  if(r2>43.5||v.y<-.055)return vec3(0.);
  float inv=inversesqrt(r2+.003);
  float face=max(0.,dot(n,v)*inv);
  if(face<.001)return vec3(0.);
  float falloff=sq(sat(1.-r2/35.))*(.32+.68*sat(v.y*inv))/(r2+.27);
  float image=stripCoverage(ray,v,strip,.096,rough);
  float visibility=smoothstep(.001,.12,face)*(1.-smoothstep(25.,43.5,r2));
  return energy*(diff*(face*falloff)+spec*(2.94*image*visibility));
}

// Reciprocal of the Déluge sill. The 805 mm stroke first unseals
// two overlapping brushes, then the jamb stops limit the clear span.
// Integrate the four oriented edges on the unit sphere. A point at
// the centre would lose the throw onto the floor next to the opening.
float doorReturn(float opening,float depth,float side,float height,vec3 normal){
  float w=clamp(.805*opening-.002,0.,.738);
  vec4 edge=vec4(-side-w,-side+w,-height,2.16-height);
  vec4 d2=edge*edge+depth*depth;
  vec4 d=sqrt(d2);
  vec4 span=vec4(2.16,2.16,2.*w,2.*w);
  vec4 along=vec4(vec2(edge.z*edge.w),vec2(edge.x*edge.y));
  vec4 angle=atan(span*d,d2+along)/d;
  vec3 integral=vec3(depth*(angle.x-angle.y),depth*(angle.z-angle.w),
    dot(edge*angle,vec4(-1.,1.,-1.,1.)));
  return sat(dot(normal,integral)*.15915494);
}

// Project a line across the inside jamb of either 2.56 m dogleg.
// The projected half length sets the width of the partial shadow.
float elbow(float across,float along,float station){
  float t=sat(1.28/max(1.28,across));
  float centre=mix(station,along,t);
  float spread=.57*(1.-t)+.015;
  return 1.-smoothstep(1.28-spread,1.28+spread,centre);
}

void main(){
#ifdef REFLECT
  if(point.y<.018)discard;
#endif
#if defined(SLIDING) || defined(REFLECT)
  if(actor!=0&&abs(point.x-(actor>2?17.6:0.))>.769)discard;
#endif
  int id=int(surface.x);
  int fx=int(surface.w);
  vec3 v=normalize(cameraPosition-point),n=normalize(axis);
  if(dot(v,n)<0.)n=-n;
  vec2 plan=abs(n.y)>.64?point.xz:abs(n.x)>.64?point.zy:point.xy;
  vec2 gradU=dFdx(plan),gradV=dFdy(plan);
  vec4 stain=textureGrad(noiseMap,plan*.315,gradU*.315,gradV*.315);
  vec4 pore=textureGrad(noiseMap,plan*2.78,gradU*2.78,gradV*2.78);
  float speck=.58*pore.a+.42*pore.b;
  float rough=surface.y/255.,metal=surface.z/255.;
  float nv=sat(dot(n,v)),glow=0.;
  float dielectric=.041;
  vec3 c=tint.rgb;
  float alpha=1.;
  vec2 relief=(pore.rg-.5)*.024;
  if(id==16){
    vec3 paper=texture(plates,st).rgb;
    c*=paper*(.92+.14*stain.g);
    glow=40.*tint.a*ignition(fx);
    rough=.33+.17*stain.g;
  }else if(id==18||id==17){
    float light=ignition(fx);
    if(fx==51||fx==52){
      float gap=fx==51?openings.x:openings.y;
      if(gap>.001&&gap<.95)c=vec3(1.,.28,.015);
    }
    result=vec4(lightScale*c*(.054+40.*tint.a*light)*(.895+.188*speck),1.);
    return;
  }else if(id==19||id==20){
    float grime=stain.r*stain.a;
    c*=.23+.71*grime;
    rough=.078+.172*grime;
    relief+=.027*(stain.ga-.5);
    // Thin glass scatters at deposits. Keep the clean area transparent
    // and reserve the grazing part of its coverage for the reflection.
    float reflection=.043+.957*pow(1.-nv,5.);
    alpha=mix(tint.a*.65+.081*grime,1.,reflection);
    dielectric=.043;
  }else if(id==2){
    vec2 cell=plan/.15;
    vec2 side=fract(cell)-.5;
    vec2 w=max((abs(gradU)+abs(gradV))/.15,vec2(.0002));
    vec2 edge=.5-abs(side);
    // Integrate the 2.4 mm joints separately across each footprint.
    // A grazing view can still resolve the horizontal courses.
    vec2 seam=clamp(min(.016/w,.5+(.008-edge)/w),0.,1.);
    seam=mix(seam,vec2(.016),smoothstep(.32,.84,w));
    float grout=seam.x+seam.y-seam.x*seam.y;
    vec3 kiln=textureLod(noiseMap,(floor(cell)+.5)/512.,0.).rgb;
    // Pool water and detergent accumulate along the cove. The bottom
    // courses retain gloss while the porous mortar darkens and stains.
    vec4 wash=textureGrad(noiseMap,plan*vec2(1.91,.16),gradU*vec2(1.91,.16),gradV*vec2(1.91,.16));
    float foot=1.-smoothstep(.031,.495,point.y+(.44-stain.g)*.29);
    float tide=foot*smoothstep(.18,.74,.59*wash.a+.41*stain.a);
    float oxide=tide*smoothstep(.38,.69,wash.g+.34*(pore.a-.5));
    c*=.72+.34*kiln.g+.16*stain.r;
    c=mix(c,c*vec3(.79,.655,.51),oxide);
    c=mix(c,vec3(.078,.063,.048)*(1.-.65*tide),grout);
    vec2 roll=(1.-smoothstep(vec2(0.),.045+w*.45,edge))*min(vec2(1.),.045/w);
    relief+=.21*roll*sign(side)+.058*(kiln.rb-.5)+.018*(stain.ga-.5);
    relief+=.019*tide*(wash.ag-.5)+.068*side*(kiln.b-.5);
    // The enamel levels the shallow peel while preserving the arris.
    // Film replaces the air/glaze interface. Mortar stays porous.
    relief*=mix(.39-.23*tide,.94-.16*tide,smoothstep(.0012,.021,dot(relief,relief)));
    float dry=clamp(rough+.09*(kiln.r-.5)+.105*(pore.a-.54),.15,.445);
    rough=mix(mix(.86*dry,.11,tide),.71,grout);
    dielectric=mix(mix(.043,.024,tide),.032,grout);
  }else if(id==40||id==36||id==39){
    // Fine aggregate and irregular shoe-polish wear, broken by damp
    // patches picked up between the two drains. No screen-space scrolling.
    vec2 stone=plan*112.;
    vec2 chunk=floor(stone);
    vec4 chip=textureLod(noiseMap,(chunk+.5)/512.,0.);
    float flakes=(1.-smoothstep(.16,.39,length(fract(stone)-.5+.33*(chip.xy-.5))))*
      (1.-smoothstep(.35,1.1,length(fwidth(stone))));
    c*=.7+.38*speck+.21*stain.g+flakes*(chip.b-.44)*1.19;
    float damp=smoothstep(.43,.74,.66*stain.g+.34*textureGrad(noiseMap,plan*.117,gradU*.117,gradV*.117).a);
    c*=1.-.28*damp;
    relief+=.019*(stain.ga-.5)+.011*flakes*(chip.gb-.5);
    if(id==40&&abs(point.y)<.004&&n.y>.84){
      // The centre runners, border aggregate and radial slabs were
      // polished separately. Preserve their surveyed dry roughness.
      rough=mix(clamp(rough+.067*(speck-.56)+.028*flakes,.151,.287),.114,damp);
      relief*=.64-.38*damp;
      dielectric=mix(.046,.028,damp);
    }else rough=mix(.35,.129,damp)+.126*(speck-.56);
  }else if(id==7||metal>.41){
    vec2 brush=vec2(.24,7.5);
    vec4 lines=textureGrad(noiseMap,plan*brush,gradU*brush,gradV*brush);
    float rust=smoothstep(id==7?.39:.66,.86,.58*stain.a+.42*speck);
    c=mix(c*(.81+.21*lines.a+.19*pore.g),vec3(.125,.044,.015),rust);
    rough+=.146*(lines.a-.5)+.23*rust;
    metal*=1.-.89*rust;
    relief+=vec2(.019,.067)*(lines.br-.5)+rust*.23*(pore.rg-.5);
  }else if(id==6||id==23||id==29){
    vec2 weave=st*123.;
    vec2 phase=sin(weave*6.283)*(1.-smoothstep(.15,.74,fwidth(weave)));
    relief+=phase*.11+.083*(pore.gr-.5);
    c*=(.67+.47*speck+.21*stain.g)*(1.+.33*pow(1.-nv,3.));
  }else{
    c*=.71+.28*stain.r+.27*speck;
    if(id==11||id==0)relief+=.124*(pore.gb-.5);
    rough+=.166*(speck-.5);
  }
  if(fx==60){
    // Two pigments curl around each moulded ball. Attenuate the
    // folded streak at the poles and when the whole ball is subpixel.
    float lat=3.141593*st.y;
    float fold=cos(6.283185*st.x+2.6*cos(2.*lat));
    float swirl=st.y-.5+.253*sin(lat)*fold;
    float band=(1.-smoothstep(.007,.079,abs(swirl)))*(1.-smoothstep(.058,.209,fwidth(st.y)));
    float fleck=smoothstep(.64,.77,pore.b+.15*(pore.r-.5));
    c=mix(c,vec3(.959,.813,.548),.163*band+.431*fleck);
    rough+=.096*(pore.g-.5)+.028*band;
    relief*=.21;
  }else if(fx==62||fx==63){
    // Worn enamel at the thumb pad, rubbed nickel along the coin guide.
    float grain=texture(noiseMap,point.xy*vec2(1.87,8.35)).r;
    float edge=1.-abs(n.z);
    float wear=smoothstep(.58,.866,.432*grain+.39*pore.g+.46*edge);
    if(fx==62){
      c=mix(c,vec3(.516,.362,.192),.74*wear);
      metal=mix(metal,.72,wear);
      rough=.211+.19*grain-.075*wear;
    }else{
      c*=.81+.25*grain+.247*wear;
      rough=.244+.17*grain-.107*wear;
    }
  }else if(fx==61){
    relief*=.16;
    rough=.082+.012*stain.g;
    alpha=.043+.49*pow(1.-nv,4.);
  }else if(fx==54){
    vec2 wire=35.*vec2(plan.x+plan.y,plan.x-plan.y);
    float line=min(abs(fract(wire.x)-.5),abs(fract(wire.y)-.5));
    c*=.59+.79*stain.b-.48*(1.-smoothstep(.007,.047,line));
    relief+=.09*(stain.ba-.5);
  }
  vec3 tx=normalize(abs(n.x)>.64?vec3(0.,0.,1.):vec3(1.,0.,0.));
  vec3 ty=abs(n.y)>.64?vec3(0.,0.,1.):vec3(0.,1.,0.);
  n=normalize(n+tx*relief.x+ty*relief.y);
  nv=sat(dot(n,v));
  rough=clamp(rough,.063,.98);
  vec3 ray=reflect(-v,n);
  vec3 diff=c*(1.-metal),f0=mix(vec3(dielectric),c,metal);
  vec3 f=f0+(1.-f0)*pow(1.-nv,5.);
  if((id==19||id==20)&&fx!=61)f/=max(.043,alpha);
  float mirrorWeight=0.;
#ifndef REFLECT
  vec2 mirrorUV=vec2(0.);
  if(point.y<.008&&n.y>.84&&reflectFloor>0.){
    vec4 clip=reflectedVP*vec4(point,1.);
    mirrorUV=.5+.5*clip.xy/max(.0001,clip.w);
    mirrorUV+=relief*(.034+.11*rough)+.003*(stain.rb-.5);
    vec2 crop=min(mirrorUV,1.-mirrorUV);
    mirrorWeight=reflectFloor*(1.-smoothstep(.06,.52,rough))*smoothstep(.0,.071,min(crop.x,crop.y));
  }
#endif
  // The planar image already contains all visible batten faces. Keep
  // the analytic lobe only for the fraction outside that image.
  vec3 spec=f*(1.-mirrorWeight);
  float shadow;
  vec3 bounce=traverseSurfaceGI(point,n,shadow);
  float ao=clamp(shade,.085,1.)*traverseContact(point,n,shadow);
  vec3 color=(bounce*indirectLight+.005)*diff*ao;
  vec3 direct=vec3(0.);
#ifndef SLIDING
  // The two signs and umbrella stand are outside the passage light volume.
  // Respect the arcade circuit on the far side of the shutter as well.
  if(point.z< -11.4){
    vec3 board=vec3(17.833,2.388,-15.13);
    float glowPanel=exp(-.74*length(point-board));
    color+=diff*(vec3(.071,.059,.078)+vec3(.1,.147,.122)*glowPanel);
    direct+=lineLight(ray,n,rough,diff,spec,board,vec3(.45,0.,0.),vec3(.08,.22,.24));
    direct+=lineLight(ray,n,rough,diff,spec,vec3(17.464,1.49,-14.96),vec3(0.,.5,0.),vec3(.37,.26,.14));
    direct+=lineLight(ray,n,rough,diff,spec,vec3(16.82,2.45,-15.5),vec3(0.,0.,.3),vec3(.52,.012,.03));
  }
#endif
  // Cull the other leg at both solid re-entrant corners.
  bool east=point.x>8.8;
  float across=east?17.6-point.x:point.x;
  float along=(east?-1.:1.)*(point.z+5.5);
  float door=5.5-along-.116;
  float gap=east?openings.y:openings.x;
  float outside=1.-smoothstep(-.026,.026,door);
  float indoor=mix(1.,gap,outside);
  float band=clamp(round(point.x/4.4),0.,4.);
  for(int i=-1;i<=1;i++){
    float j=band+float(i);
    if(j<0.||j>4.)continue;
    int lamp=int(j)+32;
    vec3 chroma=j<.5?vec3(1.,.746,.533):j<1.5?vec3(.756,1.,.899):
      j<2.5?vec3(1.,.77,.428):j<3.5?vec3(.65,1.,.907):vec3(.593,.81,.888);
    float volts=j==1.||j==3.?2.63:1.54;
    float visible=along>1.281?indoor*elbow(along,across,(east?4.-j:j)*4.4):1.;
    if(visible<=0.)continue;
    direct+=lineLight(ray,n,rough,diff,spec,vec3(j*4.4,2.665,-5.5),
      vec3(.57,0.,0.),chroma*(volts*ignition(lamp)*visible));
  }
  if(across<4.25){
    float visible=across>1.281?elbow(across,along,3.08):1.;
    // The short fitting is behind the opaque brush seals when viewed
    // from the arcade. Openings affect its throw onto the outer sill.
    visible*=indoor;
    visible*=1.-smoothstep(3.75,4.25,across);
    vec3 pos=east?vec3(17.6,2.665,-8.58):vec3(0.,2.665,-2.42);
    if(visible>0.)direct+=lineLight(ray,n,rough,diff,spec,pos,vec3(0.,0.,.57),
      (east?vec3(.604,.784,1.):vec3(1.,.69,.523))*(2.35*visible));
    if(across<2.7){
      // The room-facing lower lip of the sign clears the recess and
      // stays fixed as the two enamelled panels slide underneath it.
      vec3 cap=vec3(east?17.6:0.,2.344,east?-11.:0.);
      cap.z+=(east?-1.:1.)*mix(-.303,.075,outside);
      float reach=(1.-smoothstep(2.19,2.7,across))*(1.-smoothstep(.6,1.4,-door));
      direct+=lineLight(ray,n,rough,diff,spec,cap,vec3(.534,0.,0.),
        mix(east?vec3(.023,.102,.127):vec3(.079,.047,.124),
            east?vec3(.095,.056,.146):vec3(.027,.121,.15),outside)*reach);
      // Neither room is part of the four-bounce link bake. The field
      // on the Déluge side is the mean -Z lobe at the last arcade row,
      // with the same indoor weight as hall.frag. The other end sees
      // the +X hemisphere of Nocturne probe 10 including its red feed.
      if(indirectLight>0.&&door<4.49&&reach>0.){
        vec3 mall=mix(vec3(.00882,.00584,.00382),vec3(.0068,.0049,.00337),roomLight.y);
        vec3 hall=vec3(.00297,.0082,.00701)+vec3(1.,.017,.067)*(.02683*roomLight.x);
        vec3 spill=east?mall*vec3(.69,.74,.81):hall;
        vec3 local=east?vec3(-n.x,n.y,-n.z):n;
        float amount=outside*sat(local.z);
        if(gap>.0025&&door>.001&&actor==0){
          float flux=doorReturn(gap,door,across,point.y,local);
          amount+=flux*smoothstep(.0,.08,door)*(1.-smoothstep(3.21,4.49,door));
        }
        color+=diff*spill*(amount*reach*ao*indirectLight);
      }
    }
  }
#ifndef SLIDING
  // Neither door leaf can be in a showcase bay after the aperture clip.
  if(point.x>1.2&&point.x<16.5){
    // Let neighbouring cases share the boundary. Snapping to the
    // closer bulb gives the blue and amber showcases a moving seam.
    float bay=clamp((point.x-3.53)/2.5,0.,4.);
    float reach=smoothstep(1.2,1.95,point.x)*(1.-smoothstep(15.75,16.5,point.x));
    float blend=smoothstep(.35,.65,fract(bay));
    float tilt=mix(.37,1.16,smoothstep(5.96,6.36,-point.z));
    for(int i=0;i<2;i++){
      float share=i==0?1.-blend:blend;
      if(share<=0.)continue;
      float j=floor(bay)+float(i);
      vec3 lamp=(j==0.||j==4.?vec3(.444,.791,1.):vec3(1.,.616,.298));
      direct+=lineLight(ray,n,rough,diff,spec,vec3(3.53+2.5*j,2.057,-6.37),vec3(.64,0.,0.),
        lamp*(reach*share*tilt));
    }
    // The opposing tournament panels have a wider throw. The actual
    // print below supplies their image on the glass showcase fronts.
    bool right=point.x>7.915;
    float xLamp=right?13.35:2.48;
    vec3 tintLamp=right?vec3(.731,.226,.054):vec3(.072,.51,.62);
    float weight=1.-smoothstep(4.5,5.43,abs(point.x-xLamp));
    direct+=lineLight(ray,n,rough,diff,id==19?vec3(0.):spec,vec3(xLamp,1.88,-4.55),vec3(.29,0.,0.),
      tintLamp*(reach*.72*weight));
  }
#endif
  direct*=shadow*sqrt(ao);
  color+=direct;
  if(beam>.01){
    float cone=smoothstep(.83,.993,dot(aim,-v));
    vec3 d=point-cameraPosition;
    color+=diff*vec3(1.,.867,.694)*nv*beam*cone*4.3/(.33+dot(d,d));
  }
  vec3 reflected=traverseGI(point,ray)*(.58+.26*stain.a);
  // The two glass cylinders reflect the lit showcase across the aisle.
  if(fx==61&&ray.z<-.06){
    vec2 hit=point.xy+ray.xy*((-6.33-point.z)/ray.z);
    float stripe=abs(fract((hit.x-3.53)/2.5+.5)-.5);
    float rim=(1.-smoothstep(.42,.45,stripe))*(1.-smoothstep(.046,.085,abs(hit.y-2.14)));
    reflected+=vec3(1.,.72,.41)*(4.+29.*rim);
  }
  // Shallow prize cabinets. Locate the opposite lightboxes along the
  // reflected ray so their images stay put when the visitor moves.
  if(id==19&&point.z< -6.29&&point.z> -6.38&&ray.z>.06){
    vec2 hit=point.xy+ray.xy*((-4.32-point.z)/ray.z);
    bool east=hit.x>7.;
    vec2 poster=(hit-vec2(east?13.35:2.48,1.49))/vec2(-.728,-1.092)+.5;
    float edge=max(abs(poster.x-.5),abs(poster.y-.5));
    if(edge<.56){
      vec2 uv=(vec2(east?684.:4.,680.)+clamp(poster,0.,1.)*vec2(332.,504.))/2048.;
      vec3 image=textureLod(plates,vec2(uv.x,1.-uv.y),2.1+rough*6.).rgb;
      float response=1.-smoothstep(.463,.55,edge);
      reflected+=image*response*3.3;
      alpha+=response*.048;
    }
  }
#ifndef REFLECT
  if(mirrorWeight>0.){
    vec2 uv=mirrorUV;
    vec2 delta=vec2(.005,.014)*rough;
    vec3 image=.36*textureLod(reflectionMap,uv,0.).rgb;
    image+=.16*(textureLod(reflectionMap,uv+delta,0.).rgb+textureLod(reflectionMap,uv-delta,0.).rgb+
      textureLod(reflectionMap,uv+delta.yx,0.).rgb+textureLod(reflectionMap,uv-delta.yx,0.).rgb);
    reflected=mix(reflected,image,mirrorWeight);
  }
#endif
  color+=reflected*f*ao;
  color+=c*glow;
#ifndef REFLECT
  // From the pool side the temporal resolve handles this passage in
  // world coordinates. The mall sees the same geometry in local metres.
  if(alpha>=1.){
    vec3 luma=vec3(.2126,.7152,.0722);
    float share=sat(dot(direct,luma)/max(.00001,dot(color,luma)));
    if(mallOffset.y>0.){
      vec3 local=point+vec3(mallOffset.x,0.,mallOffset.z);
      color*=visitorVisibility(local,distance(cameraPosition,point),1.+share,mallOffset.y);
    }else alpha=1.+share;
  }
#endif
  float fog=1.-exp(-.024*distance(cameraPosition,point));
  color=mix(color,vec3(.022,.038,.041),fog);
  result=vec4(color*lightScale,alpha);
}
`,ve=St.replace("#include <indirect>",Lt).replace("#include <visitor>",Ae).replace("#include <strip>",ut),Ft=`#define SLIDING
`+ve,jt=`#define REFLECT
`+ve,Bt=new K(0,1,0),qt=new pt().setFromAxisAngle(Bt,-Ye),Pt=Ee+Ie+ge.slice(0,ge.indexOf("void main()"))+`
layout(location=1) out vec4 luminous;
void main(){
  vec2 q=(floor(uv/pixel)+.5)*pixel;
  vec3 p=position(q),reflected;
  float d=length(p);
  float occ=ambient(p,d,q,samplePhase(gl_FragCoord.xy,int(frame)),reflected);
  result=vec4(0.,occ,0.,d);
  luminous=vec4(reflected,1.);
}`;function je(e,o,n){const i=new lt,a=new Map,f=[],k=n&&$e({minGap:8192,maxDraws:2});for(const{geometry:x,actor:w,pass:L,part:T,reflection:p}of e.batches){const u=L==="glass";if(n&&u)continue;const h=w*2+Number(u);if(!a.has(h)){const P=Ge(Mt,n?jt:w?Ft:ve,{...o,actor:U(w)},{side:ft,transparent:u,depthWrite:!u,forceSinglePass:!0});P.name=n?"La Traverse · sol":"La Traverse · portique",a.set(h,P)}const M=new dt(x,a.get(h));M.name="La Traverse · "+T;const q=T==="nightBlade"?1:T==="mallNotice"?2:T==="doors"?7:4;f.push([M,q]),M.userData.fixed=!w,w?M.frustumCulled=!1:k&&k.register(M,p),i.add(M)}let d=0;return{scene:i,spans:k,show(x){if(d!==x){for(const[w,L]of f)w.visible=!!(L&x);d=x}},dispose(){for(const x of a.values())x.dispose()}}}async function Ut(e,o){const n=await fetch("./deluge/traverse.webp",{signal:o});if(!n.ok)throw Error("Unable to load arcade signage");const i={imageOrientation:"flipY",premultiplyAlpha:"none",colorSpaceConversion:"none"};e&&Object.assign(i,{resizeWidth:1024,resizeHeight:1024,resizeQuality:"high"});const a=await createImageBitmap(await n.blob(),i),f=new st(a);return f.name="La Traverse · signalétique",f.flipY=!1,f.colorSpace=ct,f.anisotropy=e?2:6,f.needsUpdate=!0,f.onUpdate=()=>{f.image={width:a.width,height:a.height},f.onUpdate=null,a.close()},f}async function Kt(e,o,n){const{compact:i,renderer:a}=e,f=Object.fromEntries(Object.entries(kt(i)).map(([r,c])=>[r,new URL(c,document.baseURI).href])),k=Ne(()=>new Worker(new URL(""+new URL("traverse.worker-BK77Qezc.js",import.meta.url).href,import.meta.url),{type:"module"}),{compact:i,lights:f},n),d=Ut(i,n);let x,w;try{[x,w]=await Promise.all([k,d])}catch(r){throw d.then(c=>{c.image.close(),c.dispose()},()=>{}),r}if(x.error||n.aborted)throw w.image.close(),w.dispose(),xe(n),Error(x.error);const L=Oe(x),T=Tt(L.light),p=new it,u=De(),h=Re(Ce(1,1,!0)),M=Ve(Pt,{...e.uniforms,ao:U(!0)}),q=new te,P=new te,_=mt(),D=wt(L.batches,h,u,q,P),R=matchMedia("(prefers-reduced-motion: reduce)").matches?.04:1,S={...T,...e.presence.projector.uniforms,mallOffset:U(new K(J.x-X,0,J.z+O)),plates:U(w),noiseMap:U(o.noise),clockTime:U(0),beam:U(0),lightScale:U(1),indirectLight:U(1),circuit:U(new K),openings:U(q),roomLight:U(P),aim:U(new K),reflectFloor:U(0),reflectionMap:U(h.texture),reflectedVP:U(u.vp)},C=je(L,S,!1),b=je(L,S,!0),W=()=>a.render(b.scene,u.camera);function I(r){a.setRenderTarget(h),a.autoClear=!0,r?b.spans.draw(u.camera,.017,W):W()}const N=[w,T.traverseBounce.value,T.traverseFloor.value].filter(Boolean);function t(){C.dispose(),b.dispose(),_.dispose(),M.material.dispose(),h.dispose(),w.image.close?.();for(const r of N)r.dispose();for(const r of L.batches)r.geometry.dispose()}try{if(a.preparePasses){const r=Qe(a,n),c=[[e.main,C.scene.children],[h,b.scene.children],[e.colored,[M.mesh]]];e.main.stencilBuffer&&c.push([h,C.scene.children]),await Promise.all([a.preparePasses(c,n),a.textures.mipmaps.prepareSurface("rgba16float"),(async()=>{for(const m of N)await r(m)})()])}xe(n)}catch(r){throw t(),r}function l(r,c,m,y=!1,v=!1){const s=r.position,F=y?s.z>13.8&&Math.abs(s.x-J.x)<9:s.x<we.x+6.5&&Math.abs(s.z-we.z)<5.4,j=v?4:(y?2:1)|(F?4:0);if(C.show(j),p.copy(r,!1),S.mallOffset.value.y=y?1/c.height:0,y)p.position.x+=X-J.x,p.position.z-=O+J.z;else{const{x:G,z:V}=Ke(s.x,s.z);p.position.set(G,s.y,V),p.quaternion.premultiply(qt)}p.updateMatrixWorld(),p.getWorldDirection(S.aim.value),S.beam.value=m.torch?1:0,S.lightScale.value=1,S.indirectLight.value=m.gi,gt(S.clockTime.value,R,S.circuit.value);const{z}=p.position;P.set(m.gi&&(q.x>0||z>-.18)?e.nocturne?.voltage?.red??0:0,m.gi&&(q.y>0||z<.18-O)?e.deluge?.state?.storm??0:0);const g=Math.min(-z,z+O),B=g>-.99&&m.reflections,E=a.autoClear;S.reflectFloor.value=B?Be.smoothstep(g,-.99,.88):0;try{if(B){b.show(j);const G=Math.min(i?420:850,Math.ceil(c.width*.46));h.setSize(G,Math.max(1,Math.round(G*c.height/c.width))),u.update(p,0,!0,1.095),D(e,m,j|(y?8:0),S.clockTime.value,I)}a.autoClear=v,a.setRenderTarget(c),a.render(C.scene,p)}finally{a.autoClear=E}}return{draw:l,doors:q,clock:S.clockTime,audio:_,mist:M,props:L.blockers,rails:Ze(L.blockers),dispose:t}}export{Kt as openTraverse};
