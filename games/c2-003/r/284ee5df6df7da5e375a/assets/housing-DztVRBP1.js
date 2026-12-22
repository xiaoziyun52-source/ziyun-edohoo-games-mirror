const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./housing-model-W2CJWNIE.js","./engine-DFsdP8Y5.js","./geometry-CZJYVQ7R.js"])))=>i.map(i=>d[i]);
import{S as xe,_ as ge}from"./pool-ZTXhR53_.js";import"./engine-DFsdP8Y5.js";import{U as y,bW as ye,am as we,bX as be,t as Me,g as ke}from"./index-D0yAR6NI.js";import{a1 as ze,a2 as Se,a as U,V as P,t as Be,z as qe,D as Pe,u as De,o as Fe,g as Te,d as Ce,r as ae,m as Ve,E as Re}from"./geometry-CZJYVQ7R.js";import{m as Ae,u as Ie}from"./acoustics-CyDpeWb4.js";import"./site-shared-DwFQKxTe.js";import"./textiles-C-hr_vtY.js";import"./cloth-streams-fkESUnsf.js";import"./span-transfer-BzAndOBH.js";import"./teaching-Cpmkl0eW.js";import"./iris-DgaEgb03.js";import"./load-B2_HSQfE.js";import"./batch-FMbbXnBS.js";import"./lobby-kit-B05dLGNK.js";const R=512,se={5:[16,16,407,99,11],6:[438,16,64,264,8],7:[16,146,390,48,10],8:[111,427,169,73,13],11:[16,220,168,168,8],12:[20,427,72,72,12],13:[209,211,200,200,8]},Le=`
bool engraved(float mat){
  return (mat>4.5&&mat<8.5)||(mat>10.5&&mat<13.5);
}
vec3 engravedPaint(float mat,vec2 st){
  vec2 dx=dFdx(st),dy=dFdy(st);
  if(!engraved(mat))return vec3(0.);
  vec4 window=vec4(0.);
  ${Object.entries(se).map(([l,[e,t,d,c]])=>`if(mat<${l}.5)window=vec4(${e}.,${R-t-c}.,${d}.,${c}.);`).join("else ")}
  window/=${R}.;
  return textureGrad(lettering,window.xy+st*window.zw,dx*window.zw,dy*window.zw).rgb;
}`;function je(){const l=document.createElement("canvas");l.width=l.height=R;const e=l.getContext("2d",{alpha:!1}),t=new ze(l);t.name="Néréide · engraved brass and dial markings",t.colorSpace=Se,t.generateMipmaps=!0,t.anisotropy=4;const d="#e3dece",c="#d5b16a",a="#e2633f",x="#1e201f";e.fillStyle=x,e.fillRect(0,0,R,R);function p(o,r,n=x){const[s,m,g,M,S]=se[o];e.save(),e.translate(s,m),e.scale(S,S),e.fillStyle=n,e.fillRect(0,0,g/S,M/S),r(),e.restore()}function i(o,r=0,n=d){r?(e.lineWidth=r,e.strokeStyle=n,e.stroke(new Path2D(o))):(e.fillStyle=n,e.fill(new Path2D(o)))}function v(o,r,n,s,m=d,g="Arial,sans-serif"){e.save(),e.translate(r,n),e.font="bold 100px "+g,e.textAlign="center";const{actualBoundingBoxAscent:M,actualBoundingBoxDescent:S}=e.measureText(o),w=s/(M+S);e.scale(w,w),e.fillStyle=m,e.fillText(o,0,(M-S)/2),e.restore()}p(5,()=>{i("M4.6 1.24a3.26 3.26 0 1 1 0 6.52a3.26 3.26 0 1 1 0-6.52",.24,c),i("M2.8 4.12a1.8 1.8 0 0 1 3.6 0Z",0,c);for(let o=0;o<3;o++)e.save(),e.translate(0,o*.73),i("M2.49 4.86q.95-.52 2.11-.12t2.11-.12",.35,c),e.restore();e.translate(10,2.88),e.scale(.93,1),i("M0 4V0h.27L3 4H3.2V0 M7.44 0H4.9V4h2.54 M4.9 1.93H7.2 M5.7-.81l1.18-.98 M9.07 4V0h1.57c1.94 0 1.94 2.25 0 2.25H9.07 M10.65 2.25l1.38 1.91 M16.29 0h-2.54V4h2.54 M13.75 1.93h2.3 M14.55-.81l1.18-.98 M18.1 0V4 M19.91 0h1.28c2.73 0 2.73 4 0 4h-1.28Z M27.48 0h-2.54V4h2.54 M24.94 1.93h2.3",.66)}),p(6,()=>{i("M2.45 2.47l3.51 2.03L2.45 6.53Z"),i("M5.28 12a1.67 1.67 0 1 1-3.34 0a1.67 1.67 0 1 1 3.34 0 M4.77 13.18l1.46 1.46 M2.65 12h1.92 M3.61 11.04v1.92",.39),i("M1.63 18.9h4.74v3.2H1.63Z M3 23h2 M2.39 21.3h1.31",.39),v("MENU",4,28.5,1.52)}),p(7,()=>{v("N° 043258",10.7,2.4,2.12,d,"ui-monospace,Menlo,monospace"),i("M21 .78v3.24 M23.51 2.1q1.04-.7 2.08 0t2.08 0 M23.51 3.2q1.04-.7 2.08 0t2.08 0",.29,c),v("30 m",33,2.4,2.2)}),p(11,()=>{e.translate(10.5,10.5);for(let o=0;o<4;o++)i("M-.85-8.67L0-9.83l.85 1.16Z",0,c),e.rotate(Math.PI/2);i("M-1.44-8.13h2.88v2.88h-2.88Z M-1.44-5.25l2.88-2.88 M-.82-7.35h.89 M-.38-7.8v.89 M.11-6.01h.95",.26),i("M6.68-1.78h1.33L6.9-.22h1.29L5.98 1.92l.57-1.43H5.4Z"),i("M-1.44 5.96h2.88v2.22h-2.88Z M-.76 7.07H.76 M0 6.38v1.38 M-6.65-1.54a1.43 1.43 0 1 1 0 2.86a1.43 1.43 0 1 1 0-2.86 M-6.65-1.1v1l.85 .44",.33)}),p(12,()=>v("SET",3,3,1.59));function b(o){const r=[100,200,400,800,1600,3200,6400,"A"],n=o==="NOIR 800"?3:o==="OR 200"?1:2;e.translate(12.5,12.5),v("ISO",0,0,2.31,c);for(let s=0;s<r.length;s++){e.save(),e.rotate((s-n)*Math.PI/4);const m=r[s]==="A"?a:d;v(r[s],0,8.52,1.74,m),i("M0 10.1V12",.48,m);for(let g=0;g<2;g++)e.rotate(Math.PI/12),i("M0 10.93V12",.25);e.restore()}}let u,h;function f(o,r){u===o&&h===r||(u!==o&&p(13,()=>b(o)),h!==r&&p(8,()=>{const n=String(r).padStart(3,"0").slice(-3);for(let s=0;s<3;s++){const m=2.51+3.99*s;e.fillStyle="#242627",e.fillRect(m-1.82,.33,3.64,4.94),v(n[s],m,2.8,3.44,s===2?c:d,"ui-monospace,Menlo,monospace")}},"#080a0b"),u=o,h=r,t.needsUpdate=!0)}return f("NC 400",1),{texture:t,refresh:f}}const We=new U().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),{smoothstep:_,clamp:oe}=qe,{fromHalfFloat:j}=Pe;function Ee(l,e){const{data:t,width:d,height:c}=l.lightGrid.value.image,a=l.eye.value,x=c/2,p=l.time.value%144,i=oe(Math.floor(a.x*.4+.5*x),0,x-1),v=oe(Math.floor(a.z*.4+.5*x),0,x-1)+(a.y>=6.38?x:0);let b=0;if(!t||a.y<-.11||a.y>=15)return b;for(let u=0,h=4*(d*v+i*6);u<6;u++,h+=4){const f=j(t[h+3]),o=Math.abs(f);if(!f)break;const r=1-(1-_(p,122,136))*_(p,o-.05,o+.07),n=j(t[h+1]),s=j(t[h])-a.x,m=n-a.y,g=j(t[h+2])-a.z,M=s*s+m*m+g*g,S=f<-144?1.48:f<0?1.18:n<4?4.92:9.75,w=r*S*(1-_(M,13,52))/(Math.PI*(.14+M)),z=w/Math.sqrt(.01+M);e.x+=s*z,e.y+=m*z,e.z+=g*z,b+=w}return b}const re=Ae.map((l,e)=>{const t=[];for(const d of[-9.6,-3.2,3.2,9.6])for(const c of[-10.45,10.45])t.push(Ie(e,d,.03,c,new P));return{lamps:t,inward:new P(...l)}});function $e(l,e,t){let d=0;for(let c=0;c<re.length;c++){const{lamps:a,inward:x}=re[c];for(const p of a){t.subVectors(p,l.eye.value);const i=t.lengthSq()+.19,v=l.bankPower.value[c]*Math.max(0,-t.dot(x))/(Math.PI*i*i);e.addScaledVector(t,v),d+=v*Math.sqrt(i)}}return d}function He(l){const e=new P,t=new P,d=new P,c=new P,a=new P,x=new P,p=new Be,i=new U,v={keyDir:y(e),keyColor:y(t),sky:y(d),caseFill:y(c),caseAxis:y(a),caseSlot:y(p),caseVP:y(i),caseDepth:y(l.main.depthTexture),caseBias:y(0)};function b(u,h,f){a.setScalar(0),c.setScalar(0),p.setScalar(0);let o,r=9e-5;if(f){e.copy(f.sun.value),t.copy(f.sunPower.value);const n=f.flash.value;d.set(.126+.39*n,.157+.48*n,.21+.67*n),o=f.shadowMap.value,i.multiplyMatrices(f.sunMatrix.value,h.matrixWorld),r=75e-6}else if(u.localView===256){const n=u.renverse.u,s=n.eye.value,m=n.below.value;e.copy(n.sunDir.value),t.copy(n.sunPower.value).multiplyScalar((1-.83*m)/Math.PI),d.set(.146-.107*m,.176+.024*m,.184+.025*m),c.set(5.376,5.46,4.416).multiplyScalar($e(n,a,x));const g=-e.x/e.z,M=-e.y/e.z;p.set(s.x+g*(s.z+18)-10.5,s.y+M*(s.z+18)-34.605,g,M),o=n.cubeSun.value,i.copy(h.matrixWorld).setPosition(s).premultiply(n.cubeSunVP.value).premultiply(We),r=2e-4}else{const{incident:n,uniforms:s}=u.presence;e.copy(n.direction),t.copy(n.sunlight),d.copy(n.ambient);const m=s.visitorKey.value.z;if(m>0&&(i.multiplyMatrices(s.visitorLight.value,h.matrixWorld),o=m>=2?s.visitorNight.value:s.visitorDay.value,m===3&&(r=3e-4),u.localView===1024&&!u.sealed)){const g=u.bains.u;c.set(.842,.425,.17).multiplyScalar(Ee(g,a))}}e.transformDirection(h.matrixWorldInverse),a.transformDirection(h.matrixWorldInverse),v.caseBias.value=o?.isDepthTexture?r:0,v.caseDepth.value=o?.isDepthTexture?o:u.main.depthTexture}return{uniforms:v,update:b}}const Ge=`
// Integrate a narrow band over the pixel so fine stitching fades to
// its area average on a turn.
float gloveBand(float d,float radius,float pixel){
  float halfWidth=.5*pixel;
  return max(0.,min(radius,d+halfWidth)-max(-radius,d-halfWidth))/pixel;
}

// A compressed valley with a shallower fork on the inside of a bend.
// The two creases converge on one side and taper before the seam.
float gloveGather(float along,float side){
  float arc=along+.021*side*side-.12*side;
  vec2 d=vec2(arc,1.35*(arc-2.67-.19*side));
  vec2 valley=exp2(-1.6*d*d);
  return valley.x*(1.-smoothstep(5.,11.5,abs(side)))+
    .57*valley.y*(1.-smoothstep(1.8,8.4,abs(side+1.8)));
}

float gloveFlexion(vec3 p){
  // Follow each knuckle in the camera's local frame. Both folds lie on
  // the compressed side of the joint and blend away over the fingertip.
  vec3 thumb=p-vec3(75.4,11.5,48.5);
  float thumbIP=gloveGather(dot(thumb,vec3(.83,-.47,.29)),
    dot(thumb.xy,vec2(.49,.87)))*smoothstep(.5,8.,thumb.z);
  vec3 finger=p-vec3(72.,55.,-20.);
  float indexDIP=gloveGather(dot(finger,vec3(.99,.1,.09)),finger.y)
    *smoothstep(-2.,6.,finger.z);
  return mix(indexDIP*.76,thumbIP,smoothstep(4.,28.,p.z));
}

void gloveMaterial(inout vec3 pigment,inout vec3 n,inout float water,vec4 cloth){
  float stain=cloth.b-.5,abrasion=1.-cloth.a;
  vec3 dx=1000.*dFdx(eye),dy=1000.*dFdy(eye);
  // Raised knuckles burnish, compressed material darkens in the folds.
  float curve=(dot(dx,dFdx(n))+dot(dy,dFdy(n)))/max(.0001,dot(dx,dx)+dot(dy,dy));
  float bend=smoothstep(.035,.18,curve),fold=smoothstep(.02,.17,-curve);
  vec2 pixel=max(fwidth(st),vec2(.12));
  float edge=st.x+.10*stain;
  float pad=1.-smoothstep(-.17-.5*pixel.x,.17+.5*pixel.x,edge);
  float hem=gloveBand(edge-.17,.25,pixel.x);
  float welt=gloveBand(edge+.22,.31,pixel.x);
  float across=edge+1.16;
  float phase=abs(fract(st.y/2.52)-.5);
  float lengthPx=pixel.y/2.52;
  float tips=mix(gloveBand(phase,.33,lengthPx),.66,smoothstep(.16,.53,lengthPx));
  float channel=gloveBand(across,.34,pixel.x);
  float thread=gloveBand(across,.17,pixel.x)*tips;
  float flex=gloveFlexion(local);
  float joint=smoothstep(.43,2.1,abs(st.x))*(1.-smoothstep(1.,2.8,max(length(dx),length(dy))));

  // A fine diagonal knit on the fabric, sealed rubber on the thumb pad.
  // Retire the individual yarns before they become subpixel.
  vec2 swatch=local.xy+local.z*vec2(.31,-.42);
  vec2 bias=vec2(swatch.x*1.02+swatch.y*.64,swatch.y*1.12-swatch.x*.83)+.21*stain;
  vec2 yarn=sin(6.283185*bias)*(1.-smoothstep(vec2(.13),vec2(.49),fwidth(bias)));
  yarn*=1.-.73*pad;
  water=clamp(soaked*(.78+.48*smoothstep(-.16,.04,stain)+.12*pad
    -.46*abrasion-.31*thread),0.,1.);
  // Charcoal lining, with a tighter, less porous dipped surface at the tips.
  pigment=dye.rgb*mix(vec3(1.10,.96,.89),vec3(1.),smoothstep(.03,.055,dye.g));
  pigment*=1.-.19*pad;
  pigment*=1.+.65*stain+.07*(yarn.x+yarn.y)+.16*bend;
  pigment=mix(pigment,vec3(.14,.133,.119),abrasion*(.12+.17*bend));
  pigment*=(1.-.37*hem-.15*channel-.21*fold)*(1.-.32*joint*flex);
  pigment=mix(pigment,vec3(.079,.081,.076)*(1.+.50*stain),thread);
  pigment*=1.-.25*water;

  // Transport both swatch slopes and the rolled lip across the actual
  // curved surface. Bound the slope at silhouettes and at seam poles.
  vec2 slope=(cloth.rg-.5)*mix(1.11,.84,pad)+.05*yarn;
  vec2 delta=vec2(dot(dFdx(swatch),slope),dot(dFdy(swatch),slope));
  float join=.22*welt-.19*hem+1.28*across*thread;
  delta+=join*vec2(dFdx(st.x),dFdy(st.x))*(1.-smoothstep(.64,2.,pixel.x));
  delta+=.31*joint*vec2(dFdx(flex),dFdy(flex));
  vec3 du=cross(dy,n),dv=cross(n,dx);
  float det=dot(dx,du);
  vec3 bump=du*delta.x+dv*delta.y;
  n=normalize(n+bump*sign(det)*inversesqrt(max(1.e-9,det*det+3.*dot(bump,bump))));
}
`,ne=`
uniform vec3 thumbTurn;
mat2 thumbRotation(){
  return mat2(thumbTurn.x,thumbTurn.y,-thumbTurn.y,thumbTurn.x);
}
vec3 reach(vec3 p){
  vec2 pivot=vec2(89.,-9.);
  return vec3(pivot+thumbRotation()*(p.xy-pivot),p.z+thumbTurn.z);
}
`,Oe=`
precision highp float;
in vec3 local,nrm,eye;
in vec4 dye;
in vec2 st;
uniform mat4 hold,viewMatrix;
uniform vec3 keyDir,keyColor,sky;
uniform sampler2D caseDepth;
uniform mat4 caseVP;
uniform vec3 caseFill,caseAxis;
uniform vec4 caseSlot;
uniform float caseBias;
uniform sampler2D lettering,laminate;
uniform bool loaded;
uniform float soaked;
out vec4 color;

float cell(vec3 p){
  vec3 q=fract(p*vec3(.11369,.13787,.10987));
  q+=dot(q,q.yzx+19.19);
  return fract((q.x+q.y)*q.z);
}
${Le}
${ne}
${Ge}
${ye}

// Read the room's existing orthographic depth at the held surface. Raw
// texel loads work with both comparison maps and ordinary depth textures
// without attaching the wrong sampler when crossing a doorway.
float caseVisibility(vec3 n){
  if(caseBias==0.)return 1.;
  float gate=1.;
  if(caseSlot.w>0.){
    vec3 dp=eye*mat3(viewMatrix);
    vec2 gap=vec2(6.,.38)-abs(caseSlot.xy+dp.xy+caseSlot.zw*dp.z);
    gate=smoothstep(-.13,.085,min(gap.x,gap.y));
    if(gate==0.)return 0.;
  }
  vec3 q=(caseVP*vec4(eye+.009*n,1.)).xyz;
  ivec2 size=textureSize(caseDepth,0);
  vec2 p=q.xy*vec2(size)-.5;
  ivec2 a=ivec2(floor(p));
  if(any(lessThan(a,ivec2(0)))||any(greaterThanEqual(a+1,size)))return gate;
  vec4 d=vec4(texelFetch(caseDepth,a,0).x,texelFetch(caseDepth,a+ivec2(1,0),0).x,
              texelFetch(caseDepth,a+ivec2(0,1),0).x,texelFetch(caseDepth,a+1,0).x);
  vec4 lit=smoothstep(vec4(q.z-1.6*caseBias),vec4(q.z-.4*caseBias),d);
  vec2 w=fract(p);
  vec2 row=mix(lit.xz,lit.yw,w.x);
  return gate*mix(row.x,row.y,w.y);
}

float caseBand(float x,float width){
  return 1.-smoothstep(0.,width,max(x,0.));
}
float caseBox(vec3 d,vec3 halfSize,float radius){
  return length(max(abs(d)-halfSize+radius,vec3(0.)))-radius;
}

// Light falls away first where the pad meets the shutter. Project the
// three closest finger segments along the actual light in the room.
vec2 casePad(vec3 delta,float radius,vec3 lamp){
  float t=max(dot(lamp,delta),0.);
  float gap=length(delta)-radius;
  float shadow=length(delta-lamp*t)-radius;
  float width=1.6+.17*t;
  return vec2(caseBand(gap,13.),(1.-smoothstep(-width,width,shadow))*caseBand(t,69.));
}
vec2 caseContacts(vec3 p,vec3 lamp,bool glove){
  if(glove){
    p=((eye-hold[3].xyz)*mat3(hold))*1000.;
    float body=caseBox(p,vec3(74.,45.,25.5),6.);
    float grip=caseBox(p-vec3(73.,-4.,0.),vec3(11.5,39.,28.),7.);
    float thumb=caseBox(p-vec3(64.,16.,28.),vec3(11.,10.,3.),3.);
    float release=max(length(p.xz-vec2(61.,-21.))-6.,abs(p.y-45.5)-1.);
    float barrel=max(length(p.xy)-36.,abs(p.z+50.)-21.);
    float wheel=max(length(p.xy-vec2(46.,-7.))-12.,abs(p.z-33.)-4.);
    float gap=min(min(body,grip),min(min(thumb,wheel),min(release,barrel)));
    return vec2(caseBand(gap,10.),caseBand(gap,4.));
  }
  vec2 hit=casePad(reach(vec3(59.,19.,41.))-p,10.4,lamp);
  hit=max(hit,casePad(reach(vec3(75.4,11.5,48.5))-p,11.,lamp));
  hit=max(hit,casePad(vec3(93.,-16.,50.)-p,18.,lamp));
  hit=max(hit,casePad(vec3(61.,54.4,-21.)-p,8.5,lamp));
  hit=max(hit,casePad(vec3(73.,54.3,-20.)-p,9.,lamp));
  hit=max(hit,casePad(vec3(-34.,-64.,7.)-p,18.,lamp));
  // The wheel and eyecup stand proud of the rear casting. A wider, softer
  // shadow sits under the rubber eyecup than under the machined bezel.
  float cup=length((p.xy-vec2(0.,36.))*vec2(.73,1.))-16.2;
  float dial=length(p.xy-vec2(46.,-7.))-11.5;
  float bezel=length(max(abs(p.xy-vec2(-6.,-9.))-vec2(37.,25.),vec2(0.)))-2.5;
  float occlusion=max(caseBand(cup,8.)*caseBand(p.z-32.,12.),
    max(caseBand(dial,5.)*caseBand(p.z-31.,6.),caseBand(bezel,3.)*caseBand(p.z-31.,5.)));
  hit.x=max(hit.x,smoothstep(23.,30.,p.z)*occlusion);
  return hit;
}

// Coated ocular glass. The far stop moves in parallax under the front
// element, which catches a broad reflection and a weaker second image.
vec3 caseOcular(vec3 v,vec3 lamp,vec3 key){
  vec2 p=st*2.-1.;
  vec2 offset=(v*mat3(hold)).xy;
  vec2 stop=p-.47*offset;
  float aperture=1.-smoothstep(.68,.77,length(stop));
  vec2 ray=p+.76*offset-lamp.xy*.53;
  float front=caseBand(length((ray+vec2(.47,-.42))*vec2(.46,1.)),.42);
  float rear=caseBand(length((ray-vec2(.51,-.39))*vec2(.76,1.)),.54);
  float lip=caseBand(abs(length(stop)-.72),.062);
  vec3 room=sky+.052*(key+caseFill);
  vec3 lens=mix(vec3(.026,.034,.045),vec3(.008,.015,.022),aperture);
  lens+=vec3(.043,.062,.054)*lip+vec3(.084,.21,.23)*front+vec3(.062,.04,.109)*rear;
  // The tiny glass picks up the pool and windows, attenuated by the stop.
  // Filter their reflection over the ocular pixel to quiet moving caustics.
  vec2 q=.5+.32*vec2(-p.x,p.y)+.08*offset;
  vec2 dx=.31*dFdx(q),dy=.31*dFdy(q);
  vec3 view=.25*(textureLod(screenScene,q-dx-dy,0.).rgb+textureLod(screenScene,q+dx-dy,0.).rgb+
                 textureLod(screenScene,q-dx+dy,0.).rgb+textureLod(screenScene,q+dx+dy,0.).rgb);
  return (room*lens+aperture*.042*view/(1.+view))*caseBand(length(p)-.83,.24);
}

// The LCD is a recessed 72 x 48 mm area emitter. As a receiver rises
// above the lip, shift the representative point away from the nearest
// edge and into the panel. Only surfaces facing the glass catch the spill.
vec3 lcdReturn(vec3 n,vec3 reflection,vec3 body,vec3 f0,vec3 key){
  float height=local.z-35.;
  if(height<=0.)return vec3(0.);
  float room=dot(sky+.06*key+.22*caseFill,vec3(.22,.69,.09));
  float dark=1.-smoothstep(.016,.117,room);
  if(dark<=0.)return vec3(0.);
  vec2 panel=local.xy-vec2(-6.,-9.);
  vec2 extent=vec2(36.,24.)-clamp(1.6+.7*height,1.6,14.);
  vec3 d=vec3(clamp(panel,-extent,extent)-panel,-height);
  float d2=dot(d,d);
  vec3 l=mat3(hold)*d*inversesqrt(d2);
  float incidence=max(0.,dot(n,l));
  float spread=smoothstep(.0,1.2,height)*height*inversesqrt(d2)/(1.+d2/1460.);
  vec4 meter=texelFetch(screenMeter,ivec2(0),0);
  float outputEV=max(.11,(meter.x+meter.w/1024.)*exp2(screenState.z));
  vec3 source=vec3(.55,.82,1.)*(.22*dark*exp2(.24*screenState.x)/outputEV);
  float glint=.26+.74*pow(max(0.,dot(l,reflection)),5.);
  return source*spread*incidence*(body+min(f0,vec3(.15))*glint);
}

void main(){
  float mat=floor(dye.w+.5);
  vec3 ink=engravedPaint(mat,st);
  vec4 cloth=texture(laminate,(local.xy+local.z*vec2(.31,-.42))/136.);
  if(!loaded)cloth=vec4(.5,.5,.5,1.);
  vec3 v=normalize(-eye),n=normalize(nrm);
  if(dot(n,v)<0.)n=-n;
  vec3 light=keyDir*inversesqrt(max(.00001,dot(keyDir,keyDir)));
  vec3 lamp=light*mat3(hold);
  if(mat==10.){
    color=vec4(liveDisplay(st),1.);
    return;
  }
  vec3 key=keyColor*caseVisibility(n);
  if(mat==4.){
    color=vec4(caseOcular(v,lamp,key),1.);
    return;
  }

  bool suit=mat==3.,strap=mat==9.,grip=mat==1.;
  float metal=mat==2.?1.:0.,water=0.;
  vec3 pigment=dye.rgb;
  float rough=.39,reflectance=.037;
  float stain=cloth.b-.5;
  if(suit){
    gloveMaterial(pigment,n,water,cloth);
    float pad=1.-smoothstep(-.45,.45,st.x);
    rough=mix(.63,.37,water)+.09*stain-.08*pad;
    reflectance=mix(.023,.037,water);
  }else if(strap){
    // Warp and weft recede into an even tone as the webbing turns away.
    vec2 weave=vec2(18.*st.x,396.*st.y);
    vec2 thread=sin(6.283185*weave)*(1.-smoothstep(vec2(.12),vec2(.53),fwidth(weave)));
    float hem=abs(abs(st.x-.5)-.38);
    float px=max(.006,fwidth(st.x));
    float seam=(1.-smoothstep(.003,.019+px,hem))*min(1.,.026/px);
    float stitch=.65+.35*sin(st.y*417.)*(1.-smoothstep(.004,.01,fwidth(st.y)));
    pigment=mix(pigment*(.93+.26*thread.x+.15*thread.y+.3*stain),vec3(.23,.132,.047),seam*stitch);
    rough=.78;
    reflectance=.014;
  }else if(engraved(mat)){
    pigment=ink;
    rough=mat==8.?.28:mat==5.||mat==7.||mat==13.?.46:.60;
    reflectance=mat==8.?.035:.017;
  }else{
    // Only the worn arrises reveal the brass under black enamel. Vary
    // polish at a larger scale than the fine pebbled rubber and tool marks.
    vec3 axis=abs(n*mat3(hold));
    float edge=1.-max(axis.x,max(axis.y,axis.z));
    float footprint=max(length(dFdx(local)),length(dFdy(local)));
    float grain=(cell(floor(local*2.35))-.5)*caseBand(footprint-.12,.46);
    float rub=clamp(.35+1.6*stain+.46*grain,0.,1.);
    bool enamel=mat==0.&&pigment.r>.018&&pigment.r<.09;
    float wear=enamel?smoothstep(.044,.27,edge)*smoothstep(.42,.88,rub):0.;
    vec2 brush=vec2(local.y+.17*local.z,local.x+.12*local.z)*3.2;
    vec2 cut=sin(6.283185*brush)*(1.-smoothstep(vec2(.14),vec2(.52),fwidth(brush)));
    float lathe=metal*mix(cut.x,cut.y,axis.y);
    pigment=mix(pigment,vec3(.38,.246,.112),wear);
    pigment*=1.+stain*(grip?.59:.22)+.081*lathe+.11*grain;
    metal=max(metal,wear);
    rough=(grip?.62:mix(.41,.309,metal))+.084*(.6-rub)+.036*lathe;
    reflectance=grip?.028:.038;
    vec3 slope=vec3(cloth.rg-.5,grain*.17)*(grip?1.18:.25);
    n=normalize(n+mat3(hold)*slope);
  }

  vec2 cover=caseContacts(local,lamp,suit);
  float ao=1.-.56*cover.x;
  float nv=clamp(dot(n,v),.025,1.),nl=clamp(dot(n,light),0.,1.);
  vec3 h=(light+v)*inversesqrt(max(.0001,dot(light+v,light+v)));
  float nh=clamp(dot(n,h),0.,1.),vh=clamp(dot(v,h),0.,1.);
  // GGX with an extra variance term for a turning dial's fine knurling.
  vec3 nx=dFdx(n),ny=dFdy(n);
  float a2=rough*rough*rough*rough+min(.095,.12*(dot(nx,nx)+dot(ny,ny)));
  float den=1.+nh*nh*(a2-1.);
  float D=a2/(den*den);
  float visibility=.5/max(.001,nl*sqrt(nv*nv*(1.-a2)+a2)+nv*sqrt(nl*nl*(1.-a2)+a2));
  vec3 f0=mix(vec3(reflectance),min(vec3(.88),pigment*1.38+.065),metal);
  vec3 F=f0+(1.-f0)*pow(1.-vh,5.);
  vec3 body=pigment*(1.-.92*metal);
  vec3 direct=key*(.38*nl*(1.-.88*cover.y))*(body+F*D*visibility);

  vec3 r=reflect(-v,n);
  float fres=pow(1.-nv,5.)*(1.-.69*rough);
  vec3 rim=f0+(1.-f0)*fres;
  // Keep the hemisphere fixed in the world as the wearer tips the camera.
  vec3 up=viewMatrix[1].xyz;
  vec3 room=sky+vec3(.008,.008,.007);
  vec3 bounce=room*(.79+.41*dot(n,up));
  bounce+=caseFill*max(0.,dot(n,caseAxis));
  vec3 sheen=room*(.31+.98*smoothstep(-.47,.84,dot(r,up)));
  sheen+=caseFill*pow(max(0.,dot(r,caseAxis)),9.);
  // Broad source reflected in the curved shoulders and edges. Modulate
  // the lobe by the incident light so the metal loses its glint at dusk.
  float broad=pow(max(0.,dot(light,r)),mix(17.,3.,rough));
  sheen+=.16*key*broad*(1.-cover.y);
  vec3 indirect=bounce*body+rim*sheen*(1.-.52*rough);
  indirect+=lcdReturn(n,r,body,f0,key);
  color=vec4(max(vec3(0.),ao*indirect+direct),1.);
}`;async function Ze(){let l;try{l=await xe(()=>new Worker(new URL(""+new URL("housing.worker-DP26bKq6.js",import.meta.url).href,import.meta.url),{type:"module"}))}catch{l=(await ge(async()=>{const{housingModel:t}=await import("./housing-model-W2CJWNIE.js");return{housingModel:t}},__vite__mapDeps([0,1,2]),import.meta.url)).housingModel()}const e=new Ce;for(const[t,d]of[["position",3],["normal",3],["finish",4],["uv",2]])e.setAttribute(t,new ae(l[t],d));return e.setIndex(new ae(l.index,1)),e}const _e=`
precision highp float;
in vec3 position,normal;
in vec4 finish;
in vec2 uv;
uniform mat4 projectionMatrix,hold;
uniform vec2 drape;
uniform float coverage,pressure;
${ne}
out vec3 local,nrm,eye;
out vec4 dye;
out vec2 st;
void main(){
  local=position;
  vec3 p=position,n=normal;
  if(pressure>0.&&p.y>40.&&p.z<0.){
    // The enamel button and the pad travel together. The seal and the
    // nickel rim stay put. Above the pad, curl the finger back slightly
    // as the neoprene compresses, fading out at the second knuckle.
    vec3 travel=vec3(0.,-.78,0.)*pressure;
    if(finish.w==0.&&finish.r>.7&&p.x>50.){
      p+=travel;
    }else if(finish.w==3.){
      vec3 rate=vec3(-1./9.,-1./24.,1./13.);
      vec3 t=clamp((p.xxy-vec3(72.5,92.,46.5))*rate,0.,1.);
      vec3 k=t*t*(3.-2.*t),dk=6.*rate*t*(1.-t);
      vec3 curl=vec3(.39,-1.45,-.12)*pressure;
      p+=mix(k.x*travel,k.y*curl,k.z);
      vec3 x=vec3(1.,0.,0.)+mix(dk.x*travel,dk.y*curl,k.z);
      vec3 y=vec3(0.,1.,0.)+dk.z*(k.y*curl-k.x*travel);
      vec3 z=vec3(0.,0.,1.);
      n=mat3(cross(y,z),cross(z,x),cross(x,y))*n;
    }
  }
  if(thumbTurn.y>0.&&finish.w==3.&&p.x>0.){
    // Keep the web at the side of the grip planted while the tip rolls
    // across the back. The hinge follows the diagonal of the palm.
    vec3 rate=vec3(-1./34.,1./33.,1./17.);
    vec3 offset=p-vec3(103.,-32.,17.);
    offset.z-=.5*(p.x-70.);
    vec3 t=clamp(offset*rate,0.,1.);
    vec3 k=t*t*(3.-2.*t);
    float w=k.x*k.y*k.z;
    if(w>0.){
      vec3 delta=reach(p)-p;
      p+=w*delta;
      // Transport the surface normal with the bending skin. Just rotating
      // it leaves a hard corner where the thumb joins the stationary palm.
      vec3 dw=6.*rate*t*(1.-t)*k.yzx*k.zxy;
      dw.x-=.5*dw.z;
      vec2 axis=mix(vec2(1.,0.),thumbTurn.xy,w);
      vec3 x=vec3(axis,0.)+dw.x*delta;
      vec3 y=vec3(-axis.y,axis.x,0.)+dw.y*delta;
      vec3 z=vec3(0.,0.,1.)+dw.z*delta;
      n=mat3(cross(y,z),cross(z,x),cross(x,y))*n;
    }
  }
  nrm=mat3(hold)*n;
  dye=finish;
  st=uv;
  eye=(hold*vec4(p*.001,1.)).xyz;
  if(finish.w==9.)eye.xy+=drape*sin(uv.y*3.141593);
  vec4 clip=projectionMatrix*vec4(eye,1.);
  // This pass is resolved spatially. Remove the world's subpixel jitter
  // and put the lower part of the view into a shorter colour attachment.
  clip.xy+=projectionMatrix[2].xy*clip.w;
  clip.y=(clip.y+(1.-coverage)*clip.w)/coverage;
  gl_Position=clip;
}`;function N(){let d=0,c=0,a=0;return(x,p)=>{const i=x-d;if(d=x,p===0&&i===0)return c;if(!(p>0&&p<.12)||Math.abs(i)>1)return a=c=0,0;const v=i/p,b=40*v/625,u=c+b,h=a-v,f=Math.exp(-20*p),o=f*Math.cos(15*p),r=f*Math.sin(15*p)/15;return c=o*u+r*(h+20*u)-b,a=v+o*h-r*(20*h+625*u),c}}async function ct(l){const{PI:e,sin:t,cos:d}=Math,c=await Ze(),a=l.renderer,{laminate:x,loaded:p,release:i}=we(a,l.compact),v=je(),b=be(),u=new Re,h=Me(1,1,!0),f=new De;h.texture.name="Néréide · foreground";const o=He(l),r={...b.uniforms,...o.uniforms,coverage:y(1),hold:y(new U),lettering:y(v.texture),laminate:x,loaded:p,soaked:y(0),pressure:y(0),drape:y(new Ve),thumbTurn:y(new P(1,0,0))},n=ke(_e,Oe,r,{side:Fe});n.name="Néréide · waterproof back";const s=new Te(c,n);s.frustumCulled=!1;function m(){i(),s.geometry.dispose(),n.dispose(),h.dispose(),b.dispose(),v.texture.dispose()}try{await a.preparePasses([[h,[s]]],new AbortController().signal)}catch(D){throw m(),D}const g=N(),M=N(),S=N();let w=0,z=0,A=-1,W;function ce(D,I,k){w=D,z=I,W=k;const L=k.pressure??0;r.pressure.value=k.reduced?0:L+.29*w*(1-L);const F=k.reduced?0:k.reach??0,V=.555*F;r.thumbTurn.value.set(d(V),t(V),6.69*F+3.1*t(e*F)),v.refresh(k.name,k.frame)}function le(){h.setSize(1,1),A=-1}function ie(D,I,k,L){b.update(D,I,k,W);const{width:F,height:V}=a.domElement,K=Math.min(l.compact?1:1.45,4096/F,Math.sqrt(55e5/(.64*F*V)));h.setSize(Math.max(1,Math.round(F*K)),Math.max(1,Math.round(V*K*.64)));const X=.64+.36*Math.min(1,w*1.65);I.heldBounds.value.set(0,0,1,X),r.coverage.value=X;const q=l.motion,T=W.reduced?0:q?.amount??0,E=Math.min(1,(q?.speed??0)/3)*T;r.soaked.value=q?.soaked??0;const $=(q?.stride??0)*e,H=A<0||l.cut||!T?-1:k-A;A=k;const B=1-w,J=.278-.192*w*(.47+.53*w),Y=Math.tanh(3*g(q?.yaw??0,H))*T,Q=Math.tanh(3*M(q?.pitch??0,H))*T,C=S(w-z,H)*T*B*(1-z),G=(q?.breathPhase??k*1.39)+.19*t(.93*(q?.time??k))-.32,O=r.pressure.value*T,ee=(T-.73*O)*(1+.25*(q?.exertion??0)),te=.0015*ee*(t(G)+.18*t(2*G+.35)),Z=72e-5*ee*t(G-.78)+E*.006*t($+.33)-Y*.019;r.drape.value.set(1.23*Z,-.021*w+.008*E*d($*2-.45)+.013*C);const de=(-.243+.044*Q+te)*B*B-.21*z+.1*C,he=B*(-.073+2*Z-.003*O)+.26*z+.042*C;u.set(de,(.035+.055*Y)*B*B+.16*z,he,"YXZ"),r.hold.value.makeRotationFromEuler(u);const pe=J*Math.tan(D.fov*e/360),me=te+.008*E*d($*2)+Q*.016-25e-5*O;r.hold.value.setPosition((.038+Z)*B*B+.048*z-.008*C,-pe*(.452*B*B+1.65*z)-.036*w+B*me+.011*C,-J+.01*C),o.update(l,D,L);const ve=a.autoClear,ue=a.autoClearDepth,fe=a.getClearAlpha();a.getClearColor(f);try{return a.autoClear=a.autoClearDepth=!0,a.setClearColor(0,0),a.setRenderTarget(h),a.render(s,D),h.texture}finally{a.autoClear=ve,a.autoClearDepth=ue,a.setClearColor(f,fe)}}return{pose:ce,draw:ie,park:le,dispose:m}}export{ct as createHousing,Oe as gripSurface,_e as gripVertex};
