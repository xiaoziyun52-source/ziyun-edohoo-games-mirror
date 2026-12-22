import{c0 as zt,ac as En,cm as On,cn as _n,co as Nn,cp as ot,t as re,U as b,i as Qe,g as X,bY as Mt,f as we,S as Hn,cq as Zn,aq as $n,n as Kn,z as Xn,cl as gt,aC as Ht,G as Yn}from"./index-D0yAR6NI.js";import{l as Zt,m as nt,aB as Me,V as O,I as Se,a3 as qt,s as mn,a8 as Ve,d as vn,r as at,aH as un,a4 as ge,a7 as Ie,o as Y,g as K,Z as gn,u as Tt,a as Te,F as xn,b as qe,a5 as At,ax as Ct,e as Be,w as Jn,aK as Qn,aL as ea,ay as yn,c as it,R as ta,ag as na,au as aa,L as st,aa as oa,a2 as ia,aY as sa,ar as bn,aw as Pt,M as ra,P as la,aF as $t,Y as wn,_ as ca,ab as pa,$ as da,aA as Lt,t as kn,z as ha}from"./geometry-CZJYVQ7R.js";import{v as fa,a as Kt,w as Xt}from"./water-work-B-CctCXH.js";import"./engine-DFsdP8Y5.js";import{v as ma,d9 as Dt,da as va,db as ua,dc as Re,j as Le,dd as ga,aq as xt,ar as Pe,ap as xa,g as yt,de as ya,df as ba,dg as wa,dh as ka}from"./acoustics-CyDpeWb4.js";import{a2 as jt,S as za,k as qa}from"./span-transfer-BzAndOBH.js";import{c as La}from"./flux-C1SkkMku.js";import{V as rt}from"./pool-ZTXhR53_.js";import"./site-shared-DwFQKxTe.js";import"./cloth-streams-fkESUnsf.js";import"./iris-DgaEgb03.js";import"./teaching-Cpmkl0eW.js";import"./load-B2_HSQfE.js";import"./batch-FMbbXnBS.js";import"./lobby-kit-B05dLGNK.js";import"./textiles-C-hr_vtY.js";function Fa(t,a){return[2.5*t+.039*Math.sin(a*.314+t*.83)*(1-(a/24.52)**2),-.095,a]}function Yt(t,a,r){const e=[[.014,-.121],[.065,-.082],[.065,.082],[.014,.121]],n=[[.012,-.072],[.063,-.061],[.066,-.042],[.034,0],[.066,.042],[.063,.061],[.012,.072]],i=t?a?n.map(([k,x])=>[k,x*.121/.072]):e:n,o=t?6:8,f=a?4:1,c=new Zt(i.map(k=>new nt(...k)),o*f).rotateX(zt);c.normalizeNormals();const s=new Me;s.setIndex(c.index);for(const[k,x]of Object.entries(c.attributes))s.setAttribute(k,x);const m=s.attributes.position,h=m.clone(),p=new O,g=new O,v=a?new Zt((t?e:n).map(k=>new nt(...k)),o).rotateX(zt).attributes.position:m,u=t&&a?2:1,w=t?e.length:i.length,z=new O;function q(k,x,L){const P=x*w+Math.floor(L/u);return k.fromBufferAttribute(v,P),L%u&&k.lerp(z.fromBufferAttribute(v,P+1),.5),k}for(let k=0;k<o*f;k++)for(let x=0;x<i.length;x++){const L=Math.floor(k/f);q(p,L,x).lerp(q(g,L+1,x),k%f/f),h.setXYZ(k*i.length+x,p.x,p.y,p.z)}return s.setAttribute("chord",h),s.setAttribute("lanePose",new Se(new Float32Array(4*r),4).setUsage(qt)),s.setAttribute("dye",new Se(new Uint8Array(4*r),4,!0).setUsage(qt)),s.boundingSphere=new mn(new O,26),s.instanceCount=0,s}function Sa(t){const a=t?196:320,r=49/a,e=ot(722),n=[];for(let p=-3;p<=3;p++)for(let g=0;g<a;g++){const v=(g+.5)*r-24.5,u=Math.abs(v),w=e()<.13,z=u<r*2||Math.abs(u-10)<r*1.6,q=u>20||Math.floor((v+24.5)/.613)%2===0,k=z?On:q?w?11880497:_n:w?13022867:Nn;n.push({x:Fa(p,v)[0],z:v,angle:e()*.31,color:k})}const i=Yt(t,!0,n.length),o=Yt(t,!1,n.length),f=t?3.5:5;let c,s,m;function h(p,g){const v=p.y-g;if(!(p.x===c&&p.z===m&&s===v)){c=p.x,s=v,m=p.z,i.instanceCount=o.instanceCount=0;for(const{x:u,z:w,angle:z,color:q}of n){const k=(u-p.x)**2+v*v+(w-p.z)**2,x=k<f*f?i:o,L=x.instanceCount++,P=x===i?Math.min(1,(f-Math.sqrt(k))/1.6):0;x.attributes.lanePose.setXYZW(L,u,w,z,P*P*(3-2*P));const R=x.attributes.dye.array;R[4*L]=q>>16,R[4*L+1]=q>>8,R[4*L+2]=q,R[4*L+3]=En.lanes}for(const u of[i,o])if(u.instanceCount)for(const w of[u.attributes.lanePose,u.attributes.dye])w.clearUpdateRanges(),w.addUpdateRange(0,4*u.instanceCount),w.needsUpdate=!0}}return{near:i,far:o,update:h}}const Ma=`precision highp float;
in vec3 position;
out vec2 origin;
out vec3 flux;
out vec2 atlas;
flat out float density;
uniform float photonPitch;
#include <ocean>
#include <lane>

void main(){
  if(position.z>=3.){
    float index=position.z-3.;
    origin=position.xy;
    vec4 spray=impactAt(origin);
    vec4 swimmer=swimmerField(origin,time);
    vec4 surface=textureLod(poolField,origin/5.75,2.);
    vec2 g=surface.xy+.89*(spray.xy+swimmer.xy);
    vec3 n=normalize(vec3(-g.x,1.,-g.y));
    vec3 incoming=normalize(vec3(.39,-1.,1.16));
    vec3 ray=refract(incoming,n,.75019);
    float path=1.48+index*3.02+tide.x+surface.z+spray.z+swimmer.z;
    vec2 receiver=origin+ray.xz*(path/max(.15,-ray.y));
    atlas=receiver/vec2(20.,50.)+.5;
    vec2 sampleAt=origin-vec2(.39,1.16)*(tide.y-tide.x);
    vec4 surfaceWake=washAt(sampleAt,2.1);
    float openSea=clamp(1.+surfaceWake.w,.23,1.);
    float direct=max(.0,-dot(incoming,n))*1.581*(1.-.44*clamp(spray.w,0.,1.));
    float foam=clamp(.83*length(spray.xy)+length(swimmer.xy)+spray.w,.0,1.);
    flux=vec3(direct,foam,direct*min(1.,abs(surfaceWake.z)*2.1+length(surfaceWake.xy)))*openSea;
    density=4.;
    vec2 uv=vec2(56.+40.*atlas.x,100.*(index+atlas.y))/vec2(96.,240.);
    gl_Position=vec4(uv*2.-1.,0.,1.);
    return;
  }
  float y=position.z*5.;
  float altitude=max(.0,tide.y-y);
  vec2 gradient=vec2(.39,1.16);
  vec2 q=position.xy-gradient*altitude;
  origin=q;
  vec4 wake=washAt(q,photonPitch>5.?1.54:1.75);
  vec4 wave=textureLod(oceanField,q/18.,photonPitch>5.?4.4:3.58);
  vec2 slope=.61*swellSlope(q)+.73*wave.xy+.643*wake.xy;
  vec3 n=normalize(vec3(-slope.x,1.,-slope.y));
  // Reverse Snell through an undisturbed patch to get the direction
  // inside water, then refract through the moving normal into air.
  vec3 water=refract(normalize(vec3(gradient.x,-1.,gradient.y)),vec3(0.,1.,0.),1./1.333);
  vec3 beam=refract(water,n,1.333);
  float through=smoothstep(.04,.31,-beam.y);
  vec2 deflection=clamp(beam.xz/max(.36,-beam.y)-gradient,vec2(-.83),vec2(.83));
  vec2 q2=q+(gradient+deflection*through)*(altitude+wave.z+wake.z+.61*swell(q));
  vec2 uv=q2/vec2(56.,80.)+.5;
  float hull=clamp(1.+wake.w,0.,1.);
  float power=max(.0,-dot(water,n))*1.285*through*hull;
  float breakup=smoothstep(.0,.73,length(wake.xy)+abs(wake.z)+max(.0,wake.w));
  // Irradiance, sun image, and turbulent fringe. Aerated water
  // scatters the direct component and backlights the denser foam.
  flux=vec3(power*(1.-.56*clamp(wake.w,.0,1.)),power*glintGate(q),breakup*power);
  density=1.;
  atlas=uv;
  uv.x*=56./96.;
  uv.y=(uv.y+position.z)/3.;
  gl_Position=vec4(uv*2.-1.,0.,1.);
}
`,Ta=`precision highp float;
in vec2 origin;
in vec3 flux;
in vec2 atlas;
flat in float density;
uniform float photonPitch;
out vec4 light;
void main(){
  // Inverse Jacobian in square metres per pixel. The finite area of
  // the source limits the intensity of a single grazing triangle.
  vec2 dx=dFdx(origin),dy=dFdy(origin);
  float area=abs(dx.x*dy.y-dy.x*dx.y)*photonPitch*photonPitch;
  if(any(lessThan(atlas,vec2(.0)))||any(greaterThanEqual(atlas,vec2(1.))))discard;
  light=vec4(flux*min(area*density,9.),1.);
}
`;function Aa(t,a,r){const e=a?4:8,n=re(96*e,80*e*3);n.texture.name="Le Grand Large · lumière réfractée",n.texture.generateMipmaps=!0,n.texture.minFilter=Ve,n.mipLevels=5,t.causticVolume=b(n.texture);const i=a?.5:1,o=[192,272,68,94],f=[o,o,o,[192,480,20,50],[248,620,20,50]];let c=0,s=0;for(const[M,U]of f)c+=(M*i+1)*(U*i+1),s+=2*M*U*i*i;const m=new Float32Array(3*c),h=new(c<65536?Uint16Array:Uint32Array)(3*s);let p=0,g=0,v=0;for(let M=0;M<f.length;M++){M===3&&(v=g);const[U,N,E,J]=f[M],I=U*i,Q=N*i;for(let ee=0;ee<=Q;ee++)for(let d=0;d<=I;d++){const le=p/3,Ae=le+I+1;m[p++]=(d/I-.5)*E,m[p++]=(ee/Q-.5)*J,m[p++]=M,!(d===I||ee===Q)&&(h[g++]=le,h[g++]=Ae,h[g++]=le+1,h[g++]=le+1,h[g++]=Ae,h[g++]=Ae+1)}}const u=new vn;u.setAttribute("position",new at(m,3)),u.setIndex(new at(h,1)),Qe(u);const w=X(r(Ma),Ta,{...t,photonPitch:b(e)},{side:Y,transparent:!0,depthTest:!1,depthWrite:!1,forceSinglePass:!0,blending:Ie,blendSrc:ge,blendDst:ge,blendEquation:un});w.name="Le Grand Large · lentille de houle";const z=new K(u,w),q=new gn,k=new Tt;z.frustumCulled=!1;const x=new qe(new O(-24.1,-1e4,-33.1),new O(22.1,0,33.1)),L=new qe(new O(-10.4,-1e4,-25.3),new O(10.4,0,25.3)),P=new xn,R=new Te;function _(M,U,N,E){let J=!0,I=!0;if(U){const d=t.air.value>.01&&t.below.value<1&&t.eclipse.value<=.9981;if(I=t.gi.value>.5,J=t.night.value<=.9951&&(I||d),E){P.setFromProjectionMatrix(R.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse));const le=fa(N)>0;x.max.y=t.tide.value.y+.02,J=J&&(!le||N.position.y<=x.max.y)&&P.intersectsBox(x),I=I&&!le&&P.intersectsBox(L)}}if(!J&&!I)return;const Q=J?0:v;u.setDrawRange(Q,(I?u.index.count:v)-Q),n.mipLevels=J?5:4;const ee=M.getClearAlpha();M.getClearColor(k);try{M.setClearColor(0,0),M.setRenderTarget(n),M.render(z,q)}finally{M.setClearColor(k,ee)}}return{draw:_,pass:[n,[z]],dispose(){n.dispose(),u.dispose(),w.dispose()}}}const Ca=`
precision highp float;
in vec3 position,normal;
in vec4 dye;
uniform vec3 plate;
uniform mat4 projectionMatrix,viewMatrix;
out vec2 q;
out vec3 n;
out vec4 tint;
void main(){
  q=(position.xy-plate.xy)/.231;
  n=normal;
  tint=vec4(pow(dye.rgb,vec3(2.2)),floor(dye.a*255.+.5));
  gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
}`,Pa=`
precision highp float;
in vec2 q;
in vec3 n;
in vec4 tint;
uniform vec3 plate,eye,sunDir;
uniform float time,night,lamps,weather,eclipse;
uniform vec4 lanternCycle;
out vec4 result;
void main(){
  // The axis is the one used by the Fresnel carriage in ocean.glsl,
  // measured from the periscope's bearing. No second colour or depth pass.
  if(dot(q,q)>1.)discard;
  float sweep=dot(lanternCycle.xy,vec2(.894,-.449));
  float bull=lanternCycle.z;
  vec2 lamp=q-vec2(.0,.551);
  float spot=dot(lamp,lamp);
  float sun=(1.-night)*(1.-.94*eclipse);
  vec3 mist=vec3(.034,.083,.132)+vec3(.28,.413,.493)*sun;
  vec3 rgb;
  int k=int(tint.a);
  if(k==36){
    float grain=sin(q.x*13.+time*.13+sin(23.*q.y+q.x*5.))*.009;
    rgb=mist*(1.09-.36*q.y+grain);
    float dx=lamp.x*sign(sweep);
    float beam=abs(lamp.y+.139*dx/max(.13,abs(sweep)));
    float spread=.024+.143*abs(dx);
    float scatter=smoothstep(.0,.137,dx)*(1.-smoothstep(spread*.17,spread,beam));
    rgb+=vec3(.79,.681,.426)*lamps*scatter*(.33+.67*weather)*abs(sweep);
  }else{
    vec3 normal=normalize(n);
    float direct=max(.0,dot(normal,sunDir));
    float haze=.09+.16*weather;
    rgb=mix(tint.rgb*(vec3(.137,.236,.297)*(.87+normal.y*.38)+
            sun*(vec3(.39)+direct*vec3(1.86,1.08,.44))),mist,haze);
    if(k==45||k==12)rgb+=tint.rgb*(.55+lamps*2.7);
    // The keeper's sash in plate coordinates. Leave the transom over
    // the door and the gallery lamps steady between revolutions.
    if(k==45&&abs(q.x-.453)<.062&&abs(q.y+.614)<.082)
      rgb+=tint.rgb*(.44+lamps*4.)*bull;
    if(k==30||k==47)rgb+=tint.rgb*(k==30?4.7:1.04)*(.71+lamps*(.85+23.*bull));
  }
  rgb+=vec3(1.,.945,.799)*lamps*(.002+.025*bull)/(.007+spot);
  // Moving highlights belong to the ground glass. The optical image
  // itself stays fixed when the swimmer leans sideways to frame it.
  vec3 view=normalize(eye-plate);
  vec2 sheen=q+view.xy*1.35-vec2(-.32,.62);
  rgb+=vec3(.101,.173,.212)*exp(-dot(sheen,sheen)*12.)*(.44+sun);
  rgb*=1.-.63*smoothstep(.64,1.,dot(q,q));
  result=vec4(rgb,1.);
}`;function Da(t){const a=X(Ca,Pa,{...t,plate:b(new O(...ma))},{side:Y});return a.name="Le Grand Large · verre dépoli",a}const ja=`uniform sampler2D causticVolume;
// Shift between planes along the mean refracted ray. Vertical walls
// then catch continuous diagonals instead of a stack of flat bands.
vec3 poolShaft(vec3 p,float level){
  vec3 at=vec3(p.xz,clamp(p.y*.2,.0,1.9999));
  float layer=floor(at.z);
  vec2 axis=vec2(.39,1.16);
  vec2 q=at.xy+(p.y-5.*layer)*axis;
  vec2 a=q/vec2(56.,80.)+.5;
  vec2 b=a-5.*axis/vec2(56.,80.);
  a=clamp(a,.025,.975);
  b=clamp(b,.025,.975);
  a.x*=56./96.;
  b.x*=56./96.;
  a.y=(a.y+layer)/3.;
  b.y=(b.y+layer+1.)/3.;
  vec3 lower=textureLod(causticVolume,a,level).rgb;
  vec3 higher=textureLod(causticVolume,b,level).rgb;
  return mix(lower,higher,fract(at.z));
}

// The same ray bends again when it enters the lower pool. Read the
// shallow and deep footprints at their respective positions on the ray.
vec3 poolBed(vec3 p,float level){
  vec2 gradient=vec2(.39,1.16);
  vec2 slope=.75019*gradient*inversesqrt(1.+.437215*dot(gradient,gradient));
  vec2 a=(p.xz+(p.y+1.48)*slope)/vec2(20.,50.)+.5;
  vec2 b=a+3.02*slope/vec2(20.,50.);
  vec2 chart=vec2(40.,100.)/vec2(96.,240.);
  vec2 shallow=vec2(56./96.,.0)+clamp(a,.016,.984)*chart;
  vec2 deep=vec2(56./96.,100./240.)+clamp(b,.016,.984)*chart;
  return mix(textureLod(causticVolume,shallow,level).xyz,
    textureLod(causticVolume,deep,level).xyz,smoothstep(1.48,4.5,-p.y));
}
`,Ra=`precision highp float;
in vec3 position;
in vec4 parcel;
uniform mat4 viewMatrix,largeVP;
uniform vec3 eye;
uniform vec4 visitor,tide,fleet[4];
uniform vec2 mediumSize;
uniform float time;
out vec3 local,normal,point;
out vec4 pigment;

vec3 strand(float a,float s,float pulse,float r){
  float delayed=pulse-2.27*s;
  float sway=a+.38*s*sin(delayed+.57*a);
  float span=r*(1.-.18*cos(delayed))*(1.-.39*s);
  return vec3(cos(sway)*span,-.23-1.6*s+.084*cos(delayed),sin(sway)*span)+
    vec3(.34*sin(.77*pulse+3.1*s),.0,.243*sin(delayed+2.7*s))*s;
}
void main(){
  local=position;
  vec3 p;
  if(position.z>=3.){
    // A wrapping slab of world-space particles. The two sides of each
    // wrap sit outside the range feather, so no grain follows the eye.
    vec3 cell=vec3(19.2,tide.z-tide.y-.26,19.2);
    vec3 origin=vec3(eye.x,tide.y+.13,eye.z);
    vec3 drift=vec3(.11,-.023,-.071)*time;
    vec3 seed=parcel.xyz*cell;
    drift+=.18*sin(seed.zxy*1.35+time*(.34+.16*parcel.w));
    vec3 gap=mod(seed+drift-origin+vec3(9.6,.0,9.6),cell)-vec3(9.6,.0,9.6);
    p=origin+gap;
    vec3 delta=p-eye;
    float d=length(delta);
    float radiance=smoothstep(.988,1.,parcel.w);
    float alpha=(1.-smoothstep(5.1,9.52,d))*smoothstep(.21,.89,d);
    float pulse=sin(time*(.529+.37*parcel.y)+seed.y);
    float power=clamp(.05+.73*pulse+.247*parcel.z,.0,1.);
    float spark=power*radiance+.61*exp(-d)*visitor.w;
    float size=.0027+.0126*parcel.x*parcel.x+.026*spark;
    float span=max(1.38*d/mediumSize.y,size);
    pigment=vec4(parcel.w,alpha*size/span,spark,parcel.x);
    normal=vec3(0.,1.,0.);
    p+=transpose(mat3(viewMatrix))*vec3(span*position.xy*vec2(.65+.25*parcel.z,1.),.0);
    if(alpha<=.0){
      gl_Position=vec4(3.,3.,1.,1.);
      point=p;
      return;
    }
  }else{
    float id=fract(dot(parcel.xyz,vec3(.57,2.184,.948)));
    float beat=6.283185*id+(.92+.26*id)*time;
    float a=position.x*6.283185;
    float v=position.y;
    float phase=fract(position.z)*6.283185;
    float pulse=cos(beat);
    vec3 center=parcel.xyz+vec3(1.46*sin(.194*time+id*3.),.67*sin(.33*beat)-.152*sin(beat),1.25*cos(.146*time+id*4.));
    // Drift gently over the passing launches. The ball of the bell
    // and all its filaments are carried by the same parcel of water.
    for(int i=1;i<4;i++){
      vec2 off=center.xz-fleet[i].xy;
      float clearance=i==1?16.:i==2?9.:6.;
      float sheltered=1.-smoothstep(1.,1.61,length(off/vec2(clearance,.45*clearance)));
      // These hulls ride the lower face of the ocean.
      center.y=mix(center.y,max(center.y,i==1?24.2:i==2?22.:18.6),sheltered);
    }
    vec3 away=center-eye;
    float dist=length(away);
    center+=visitor.w*(1.-smoothstep(.2,1.8,dist))*.57*away/max(.01,dist);
    float alpha=smoothstep(.09,.69,dist)*(1.-smoothstep(14.,21.,dist));
    if(alpha<=.0){gl_Position=vec4(3.,3.,1.,1.);return;}
    float contraction=cos(beat-.69*v);
    float skirt=smoothstep(.61,1.,v);
    float radius=sin(1.812*v)*(1.-.18*contraction);
    float height=(.69+.14*pulse)*cos(1.812*v)-.09;
    float scallop=cos(16.*a);
    radius*=1.+skirt*(.046*scallop-.072*cos(8.*a));
    float flex=(.044+.061*id)*skirt*sin(8.*a-.44*pulse);
    p=vec3(radius*cos(a),height+flex,radius*sin(a));
    normal=normalize(vec3(cos(a)*sin(v*1.812),cos(v*1.812)*1.4,sin(a)*sin(v*1.812)));
    if(position.z>=1.){
      float arm=position.x*2.-1.;
      if(position.z<2.){
        float reach=v*(.66+.23*sin(phase*9.73+id)+.12*sin(beat-v));
        vec3 orig=strand(phase,reach,beat,.252);
        float twist=phase+v*5.7;
        p=orig+.16*arm*(.83-.53*v)*vec3(cos(twist),.47*cos(21.*v+beat),sin(twist));
        p+=vec3(.053*sin(22.*v+beat+phase),.041*cos(19.*v),.051*sin(27.*v+phase))*arm*arm;
        normal=vec3(sin(twist),.15,-cos(twist));
      }else{
        float reach=v*(.38+.96*fract(14.86*phase+id));
        float r=.973*(1.-.18*cos(beat-.69));
        vec3 orig=strand(phase,reach,beat,.98);
        float rim=(.044+.061*id)*sin(8.*phase-.44*pulse);
        float rad=r*(1.+.046*cos(16.*phase)-.072*cos(8.*phase));
        vec3 root=vec3(cos(phase)*rad,(.69+.14*pulse)*cos(1.812)-.09+rim,sin(phase)*rad);
        p=root+orig-strand(phase,.0,beat,.98);
        // Camera-facing filament. Widen a subpixel thread to one
        // sample and reduce its opacity to preserve integrated light.
        float radius=.016-.011*v;
        float width=max(radius,dist/(parcel.w*mediumSize.y)*.87);
        alpha*=radius/width;
        p+=normalize(vec3(-away.z,.0,away.x+.0001))*arm*width;
      }
    }
    p.y*=.736+.52*id;
    float tilt=.44*sin(2.4*id+beat*.31)+.444*(id-.5);
    mat2 roll=mat2(cos(tilt),sin(tilt),-sin(tilt),cos(tilt));
    p.xy=roll*p.xy;
    normal.xy=roll*normal.xy;
    p=center+parcel.w*p;
    pigment=vec4(id,alpha,.5+.5*pulse,parcel.w);
  }
  point=p;
  gl_Position=largeVP*vec4(p,1.);
}
`,Wa=`precision highp float;
precision highp int;
in vec3 local,normal,point;
in vec4 pigment;
uniform vec2 mediumSize;
uniform vec4 beam;
uniform sampler2D depthTex;
layout(location=0) out vec4 extinction;
layout(location=1) out vec4 scatter;
#include <ocean>
#include <brine>

float ridge(float d,float width,float pixel){
  return 1.-smoothstep(width,width+max(.0001,pixel),abs(d));
}
void main(){
  vec2 screen=gl_FragCoord.xy/mediumSize;
  float front=textureLod(depthTex,screen,.0).x;
  if(front<=gl_FragCoord.z)discard;
  vec3 ray=point-eye;
  float path=max(.01,length(ray));
  ray/=path;
  vec3 energy=exp(-path*seaExtinction());
  vec3 light=sunInWater();
  float direct=max(.0,dot(ray,light));
  float lamp=beam.w*smoothstep(.79,.966,dot(ray,beam.xyz))*min(2.4,9./(.42+path*path));
  vec3 glow;
  float cover;
  if(local.z>2.99){
    float r=dot(local.xy,local.xy);
    if(r>1.)discard;
    float edge=(1.-r)*(1.-r)*pigment.y;
    float mote=pow(pigment.x,3.)+.24;
    float sun=(.152+1.93*pow(direct,9.))*blackout();
    vec3 fill=vec3(.143,.304,.317)*(sun+.27+.54*lamp);
    glow=edge*(mote*fill+vec3(.013,.43,.48)*pigment.z);
    cover=.036*edge;
  }else{
    float pulse=pigment.z;
    vec3 aqua=mix(vec3(.33,.965,.917),vec3(.654,.623,.942),smoothstep(.41,.92,pigment.x));
    float irradiance=keelShade(point.xz+light.xz*(tide.z-point.y)/light.y);
    float caustic=textureLod(oceanField,point.xz/18.,1.62).w;
    float strength=mix(.036+.32*blackout(),.071,night)+lamp;
    float shimmer=irradiance*(.26+.54*caustic+1.14*pow(direct,7.));
    float inner=(.09+.18*pulse+.26*lamp)*(.55+.6*pigment.x);
    float v=local.y,u=local.x;
    float glint;
    if(local.z<.99){
      float a=u*6.283185;
      float rim=pow(max(.0,1.-abs(dot(normalize(normal),ray))),3.);
      float aa=max(.002,fwidth(v));
      float rib=pow(max(.0,cos(16.*a+.22*sin(8.*a+v*6.))),19.)*smoothstep(.05,.46,v);
      float forks=pow(max(.0,cos(48.*a+.47*cos(6.*v))),12.)*smoothstep(.62,.95,v);
      float lip=ridge(v-.98,.008,aa);
      // The four horseshoes show through the nearly clear canopy.
      float turn=mod(a+.785398,1.570796)-.785398;
      vec2 uv=vec2(cos(turn),sin(turn))*v-vec2(.237,.0);
      float organ=ridge(length(uv)-.112,.016,aa)*smoothstep(-.099,-.016,uv.x);
      float fringe=.22*ridge(v-.922,.003,aa)+.69*lip;
      float transmission=max(.0,dot(light,normal));
      cover=.052+.31*rim+.14*rib+.067*forks+.27*organ+.16*fringe;
      glint=.016+.106*max(rib,forks)+.55*rim+.69*organ+.43*fringe;
      glow=aqua*(glint*inner+cover*strength*(.32+.85*transmission)*shimmer);
      glow+=vec3(.28,.155,.05)*organ*(.22+.43*lamp);
    }else{
      float w=sin(u*3.141593);
      float strand=.5+.5*w;
      float knot=cos(36.*v+18.*u+3.1*pulse);
      cover=local.z<2.?(.13+.076*knot)*strand:.32*strand;
      cover*=1.-smoothstep(.77,1.,v);
      glow=cover*aqua*(.13+.147*shimmer+.16*pulse+.41*lamp);
    }
    glow*=pigment.y;
    cover*=pigment.y;
  }
  extinction=vec4(vec3(.0),cover);
  scatter=vec4(glow*energy,cover*exp(-.117*path));
}
`,Va=[[2.4,19.5,9.1,7],[-8.9,22.4,1.8,5],[11.3,17.4,10.4,3],[-3.6,17.9,-12,5],[-18.7,19.1,-24.4,7],[-6.3,21.4,-32.3,4],[-25.9,20.2,-46.5,8],[-34.6,21,-54.4,10],[4.4,19.8,-47.6,4]];function Ia(t){const a=new Me,r=[],e=[],n=[],i=ot(271828);function o(c,s,m,h){const p=r.length/3;for(let g=0;g<=s;g++)for(let v=0;v<=c;v++){if(r.push(v/c,g/s,m+h),g===s||v===c)continue;const u=p+g*(c+1)+v;e.push(u,u+1,u+c+1,u+1,u+c+2,u+c+1)}}o(t?32:64,t?8:13,0,0);for(let c=0;c<4;c++)o(t?2:4,t?10:17,1,c/4);const f=t?6:15;for(let c=0;c<f;c++)o(1,t?5:11,2,c/f);for(const[c,s,m,h]of Va)for(let p=0;p<h;p++){const g=i()*Mt,v=p?Math.sqrt(i())*4.85:0,u=p?.042+.16*i()**2:.259,w=[c+v*Math.cos(g),s+(p?4.8*i()-2.4:0),m+v*Math.sin(g),u];(!t||p%3!==2)&&n.push(...w)}return a.setIndex(e),a.setAttribute("position",new Be(r,3)),a.setAttribute("parcel",new Se(new Float32Array(n),4)),a.instanceCount=n.length/4,a}function Ua(t){const a=new Me,r=t?1350:3550,e=ot(61538),n=new Float32Array(r*4);for(let i=0;i<n.length;i++)n[i]=e();return a.setIndex([0,1,2,2,1,3]),a.setAttribute("position",new Be([-1,-1,3,1,-1,3,-1,1,3,1,1,3],3)),a.setAttribute("parcel",new Se(n,4)),a.instanceCount=r,a}function Ba(t,a,r){return[Ia(a),Ua(a)].map((e,n)=>{const i=X(r(Ra),r(Wa),t,{transparent:!0,depthTest:!1,depthWrite:!1,forceSinglePass:!0,side:Y,blending:Ie,blendSrc:ge,blendDst:Ct,blendSrcAlpha:At,blendDstAlpha:ge});i.name="Le Grand Large · "+(n?"plancton":"aurélies");const o=new K(e,i);return o.matrixAutoUpdate=!1,o.frustumCulled=!1,o})}const zn=18.16,qn=[[0,1.5,9.76],[0,.71,4.96],[0,.295,3.355]],Ln=new Jn(1,7);Ln.attributes.position.setZ(0,.63);Ln.computeVertexNormals();const Ga=`precision highp float;
precision highp int;
in vec3 position;
in vec4 emitter,shaft,boat,parcel;
uniform mat4 largeVP,projectionMatrix;
uniform vec2 pointViewport;
uniform float below;
out vec2 chart;
flat out vec2 bend;
flat out vec3 viewRay,across;
flat out vec4 shape,light;
#include <ocean>

const float tau=6.28318530718;
vec3 random3(vec3 q){
  q=fract(q*vec3(.1031,.103,.0973));
  q+=dot(q,q.yzx+33.33);
  return fract((q.xxy+q.yzz)*q.zyx);
}
mat2 turn(float a){
  float c=cos(a),s=sin(a);
  return mat2(c,s,-s,c);
}

// Evaluate the casting at the instant a filament breaks loose. The
// vortex winds more slowly than the screw and opens up as it decays.
vec3 jet(int i,float age,vec3 grain,vec3 burst){
  float t=time-age,j=float(i-1);
  float pull=1.-exp(-1.29*age);
  float twist=(.32+.17*burst.y)*pull;
  float angle=shaft.w+t*boat.w+twist;
  float radius=shaft.z*(1.-(.13+.24*parcel.w)*pull);
  vec3 p=vec3(radius*vec2(sin(angle),cos(angle)),shaft.y);
  if(i==0){
    p.xy=turn(.009*sin(t*.307))*p.xy;
    p.y+=shaft.x+.093*sin(t*.412);
  }else{
    p.y+=shaft.x;
    p.yz=turn(.023*sin(.56*t)-.03*j)*p.yz;
    p.xy=turn(.021*cos(.91*t+j)+.05*j*sin(.48*t+.47*j))*p.xy;
    p.y+=tide.y+(i==1?.69:i==2?.55:.323)+.091*sin(t*(.67+j*.17));
  }
  // Carry away the shaft's momentum. Rapid turbulent diffusion breaks
  // the helix into small pockets. The larger bubbles rise more quickly.
  float pitch=pull*(2.44+.61*shaft.z+1.23*burst.x);
  float spread=pull*(.16+.123*shaft.z)+age*(.13+.39*parcel.z);
  vec3 swirl=sin(age*vec3(3.43,4.2,2.1)+tau*burst);
  p+=spread*(.64*swirl+1.8*(grain-.5));
  p.y+=age*(.057+.297*grain.y);
  p.z+=pitch;
  return p;
}

// Coordinates in the boat frame, +Z aft. The V arms follow the crest
// of the pressure field. A wider rolling band feeds the turbulent core.
vec2 breaker(int i,float kind,float age,vec3 grain,vec3 burst){
  float beam=boat.x,span=boat.y,side=parcel.x<.5?-1.:1.;
  float end=i==0?.0:span*.5;
  bool air=kind==3.,bow=kind>1.&&parcel.w<.38;
  float run=(boat.z+1.31)*age+2.42*(1.-exp(-age*1.3))*burst.x;
  if(air)run+=burst.y*burst.y*(.72*beam+2.84*boat.z+2.3);
  float z=end+run;
  float phase=age*2.73/(1.+.24*beam)+tau*burst.z;
  float spread=.14+.08*run+.022*beam;
  float x;
  if(bow){
    z-=span;
    float width=beam*pow(smoothstep(-.017,.19,run/span),.456);
    x=side*(.29*run+.3*width);
  }else if(kind==1.||(air&&parcel.w>.76)){
    x=(.34*beam+.078*run)*(.67*sin(phase)+1.62*(burst.z-.5));
  }else{
    x=side*(.72*beam+.352*run);
  }
  vec2 mixdown=vec2(sin(phase),cos(1.7*phase+burst.x));
  return vec2(x,z)+spread*(.37*mixdown+.61*(burst.xy-.5)+.73*(grain.xy-.5));
}

void main(){
  gl_Position=vec4(3.,3.,1.,1.);
  int i=int(emitter.x);
  float kind=emitter.y;
  bool screw=kind==.0,air=kind==3.;
  if(time>228.||(below>.5&&(eye.y<tide.x||air)))return;
  vec4 body=fleet[i];
  if(abs(body.x)>(i==0?223.:139.))return;
  float life=screw?(i==0?3.47:i==1?2.59:i==2?1.82:1.41):air?.823:4.84+min(5.,boat.x*.61);
  life*=.76+.47*parcel.y;
  float cycle=time/life+emitter.z;
  vec3 key=vec3(emitter.w*411.,floor(cycle),parcel.z*319.);
  vec3 burst=random3(key);
  vec3 grain=random3(key+vec3(15.1,position.z*7.7,.53));
  float age=fract(cycle)*life-grain.z*min(.079,.067*life);
  if(age<.0)return;
  float duration=air?.209+.228*grain.y:life*.93;
  if(age>duration)return;
  float f=age/duration;
  float alpha=smoothstep(.0,air?.095:.041,f)*(1.-smoothstep(air?.46:.49,1.,f));
  alpha*=1.-smoothstep(217.,i==0?228.:224.,time);
  if(i!=0)alpha*=1.-smoothstep(103.,120.,abs(body.x));
  vec3 local;
  if(screw){
    body=departure(body,i,age,boat.z);
    local=jet(i,age,grain,burst);
    float pulse=sin(boat.w*(time-age)+shaft.w+burst.x);
    alpha*=.42+.58*pulse*pulse;
  }else{
    vec2 lane=breaker(i,kind,age,grain,burst);
    local=vec3(lane.x,.0,lane.y);
  }
  vec2 aft=normalize(body.zw),right=vec2(aft.y,-aft.x);
  vec2 q=body.xy+right*local.x+aft*local.z;
  float reach=max(abs(q.x),abs(q.y));
  if(reach>76.||alpha<.001)return;
  alpha*=1.-smoothstep(59.,76.,reach);
  vec4 wake=washAt(q,.0);
  vec4 sea=textureLod(oceanField,q/18.,.0);
  float ceiling=tide.y+.61*swell(q)+sea.z+wake.z;
  float froth=smoothstep(.037,.82,wake.w+.14*length(wake.xy));
  float y=local.y;
  float r=.005+.013*grain.x+.031*grain.x*grain.x*grain.x;
  vec3 velocity=vec3(aft.x,.14,aft.y);
  if(screw){
    float water=smoothstep(-.015,.14,y-ceiling);
    alpha*=water*(.81+.16*froth);
    r*=i==0?1.17:.81;
    velocity*=1.83;
  }else if(air){
    // A ridge sheds water down into the air gap. Keep the fine spray
    // close to the break, leaving the long free falls to spray.vert.
    float impulse=.28+1.16*burst.x+.124*boat.z;
    y=ceiling-.021-age*(impulse+4.905*age);
    velocity.y=-impulse-9.81*age;
    velocity.xz+=right*(grain.z-.5)*2.1;
    alpha*=.84*froth*(.41+.59*burst.z);
    r*=.59;
  }else{
    float swellUp=.5+.5*sin(age*2.81+6.28*burst.y+grain.x);
    float depth=.041+(.09+.26*grain.z+.71*burst.x)*(.29+.71*swellUp);
    y=ceiling+depth;
    velocity.y+=.32*cos(age*2.81+6.28*burst.y+grain.x);
    alpha*=(.07+.81*froth)*(.48+.52*burst.z);
    r*=.93;
  }
  vec3 p=vec3(q.x,y,q.y);
  vec4 centre=largeVP*vec4(p,1.);
  if(centre.w<.115||any(greaterThan(abs(centre.xy),vec2(centre.w*1.13))))return;
  float pixel=2.*centre.w/(pointViewport.y*projectionMatrix[1][1]);
  // At distance the microfoam is smaller than the pixel. Spread the
  // integrated glint over the reconstruction footprint to avoid strobing.
  float width=max(r,1.26*pixel);
  alpha*=smoothstep(.115,.47,centre.w)*pow(r/width,.93);
  if(alpha<.001)return;
  viewRay=normalize(eye-p);
  bend=vec2(0.);
  if(!air&&below<.5){
    // Invert the small UV offset of the lower interface at the ray's
    // crossing. Use a filtered footprint to keep the plume continuous.
    float distanceInWater=max(.0,y-ceiling)/max(.093,-viewRay.y);
    vec2 crossing=q+viewRay.xz*distanceInWater;
    vec2 slope=.61*swellSlope(crossing)+.74*washAt(crossing,1.37).xy;
    slope+=textureLod(oceanField,crossing/18.,2.2).xy;
    vec2 shift=(largeVP*vec4(slope.x,.0,slope.y,.0)).xy;
    bend=-shift/max(.72,length(shift))*vec2(.00984,.01763)*min(1.,.481*distanceInWater);
    alpha*=exp(-.073*distanceInWater);
  }
  vec3 motion=velocity-viewRay*dot(velocity,viewRay);
  float speed=length(motion);
  vec3 tangent=speed>.001?motion/speed:(abs(viewRay.y)<.9?vec3(0.,1.,0.):vec3(1.,0.,0.));
  across=normalize(cross(tangent,viewRay));
  vec3 along=cross(viewRay,across);
  float flatten=air?.0:smoothstep(.011,.043,r)*(.134+.087*sin(age*12.+tau*grain.y));
  float height=width*(1.-flatten)+min(width*1.77,speed*(air?.0039:.0017));
  chart=position.xy;
  gl_Position=largeVP*vec4(p+width*chart.x*across+height*chart.y*along,1.);
  gl_Position.xy-=2.*bend*gl_Position.w;
  shape=vec4(air?1.:0.,r/pixel,width/height,alpha);
  float direct=blockade(p)*blackout();
  float diffuse=(.96-.74*eclipse)*(1.-.84*night);
  light=vec4(direct,diffuse,clamp(.65+.37*sea.w,.61,1.41),grain.y);
}
`,Ea=`precision highp float;
precision highp int;
in vec2 chart;
flat in vec2 bend;
flat in vec3 viewRay,across;
flat in vec4 shape,light;
uniform sampler2D opaqueDepth;
uniform vec3 sunDir;
out vec4 result;

void main(){
  float radius2=dot(chart,chart);
  if(radius2>=1.)discard;
  // Keep the tower and gallery in front of the wake. Also test the
  // deflected ray against the keel, propeller, fish and rudder.
  ivec2 cell=ivec2(gl_FragCoord.xy);
  float front=texelFetch(opaqueDepth,cell,0).x;
  vec2 uv=gl_FragCoord.xy/vec2(textureSize(opaqueDepth,0));
  float rear=textureLod(opaqueDepth,uv+bend,0.).x;
  if(min(front,rear)<gl_FragCoord.z)discard;

  bool air=shape.x>.5;
  float resolved=smoothstep(.57,2.38,shape.y);
  float edge=1.-smoothstep(mix(.014,.83,resolved),1.,radius2);
  float z=sqrt(max(.0,1.-radius2));
  vec3 n=normalize(across*chart.x+cross(viewRay,across)*chart.y*shape.z+viewRay*z);
  vec3 reflected=reflect(-viewRay,n);
  float direct=light.x,sky=light.y;
  float flicker=light.z*(.68+.46*light.w);
  float flash=pow(max(.0,dot(reflected,sunDir)),97.);
  float scatter=pow(max(.0,dot(-viewRay,sunDir)),12.);
  vec3 gold=vec3(1.,.693,.354)*direct;
  vec3 blue=vec3(.21,.57,.67)*sky;
  vec3 silver=vec3(.68,.864,.861)*sky;
  vec3 pin=mix(blue,silver,.57)*(.91+.24*scatter)+gold*(.147+.43*scatter);
  float coverage;
  vec3 color;
  if(air){
    float rim=pow(1.-z,2.37);
    vec3 refracted=refract(-viewRay,n,.75019);
    float horizon=1.-smoothstep(.0,.32,abs(refracted.y));
    color=blue*(.29+rim*.81)+gold*(.31*horizon+flash*1.53)+silver*.07;
    coverage=.41+.32*rim+.16*flash;
  }else{
    // At a water-to-air interface the critical cone subtends
    // sin(theta)^2 = (1/1.333)^2. Resolve a silver annulus around
    // the transparent centre as individual bubbles come into focus.
    float rim=smoothstep(.522,.598,radius2);
    float arc=1.-smoothstep(.0,.109,abs(radius2-.563));
    float turn=.5+.5*reflected.y;
    color=blue*(.37+.49*rim)+silver*(.11+.43*arc+.61*rim*turn);
    color+=gold*(flash*.77+rim*.143*scatter);
    coverage=.068+.43*rim+.29*arc+.21*flash;
  }
  color=mix(pin,color,resolved)*flicker;
  float alpha=mix(.73,coverage,resolved)*shape.w*edge;
  result=vec4(min(color,vec3(1.71,1.53,1.39)),alpha);
}
`,Oa=[[12.8,143,1.12,1.366],[4.47,25.69,2.68,4.17],[2.16,12.92,4.69,6.72],[1.21,6.84,8.19,9.27]],_a=[[156,68,82,52],[72,42,76,45],[43,35,46,37],[36,45,58,43]];function Na(t,a,r){const e=new Me,n=[],i=[],o=[],f=ot(809193);for(let h=0;h<(a?4:8);h++){const p=h*4;for(const g of[-1,1])for(const v of[-1,1])n.push(v,g,h);i.push(p,p+1,p+2,p+2,p+1,p+3)}for(const[h,p]of _a.entries()){const[,g,v]=h?qn[h-1]:[0,zn,0],u=[4.526,1.152,.504,.194][h],w=[4,5,3,3][h],z=h?[.115,.34,.68][h-1]+.289:1.9/u-.044,q=h?[.037,.096,.219][h-1]*u:.37;for(const[k,x]of p.entries())for(let L=0;L<x;L++){const P=-z-Mt*(L%w)/w;o.push(h,k,f(),f(),g,v+q,u,P,...Oa[h],f(),f(),f(),f())}}const c=new Qn(new Float32Array(o),16);for(const[h,p]of["emitter","shaft","boat","parcel"].entries())e.setAttribute(p,new ea(c,4,h*4));e.setAttribute("position",new Be(n,3)),e.setIndex(i),e.instanceCount=c.count;const s=X(r(Ga),r(Ea),t,{transparent:!0,depthTest:!1,depthWrite:!1,forceSinglePass:!0,side:Y,blending:Ie,blendSrc:yn,blendDst:Ct,blendSrcAlpha:At,blendDstAlpha:ge});s.name="Le Grand Large · cavitation";const m=new K(e,s);return m.frustumCulled=!1,m}const Ha=[[-10.743,23.078,1.681,-.82],[-11.103,22.991,1.756,.86],[-11.588,23.323,2.013,-.72],[-12.089,23.505,2.228,.78],[-12.298,24.164,2.705,-.63],[-12.47,24.631,2.983,.66],[-12.296,25.172,-2.899,-.56],[-12.339,25.683,-2.799,.46],[-11.922,26.079,-2.473,-.42],[-11.711,26.525,-2.281,.33],[10.735,19.079,-1.689,.342],[11.146,19.018,-1.806,-.393],[11.639,19.394,-2.131,.308],[12.271,19.497,-2.009,-.224],[12.713,19.984,-2.339,.163]],bt=t=>t<=0?0:t>=1?1:t*t*(3-2*t);function Za(t,a=[]){const r=new Float32Array(64),e=new Float32Array(4);t.tileDrops={value:r},t.tileBounds={value:e},t.tileCount={value:0};function n(p){let g=0,v=a.length;for(;g<v;){const x=g+v>>1;a[x].time<=p?g=x+1:v=x}let u=0,w=1/0,z=1/0,q=-1/0,k=-1/0;for(let x=g-1;x>=0&&u<16;x--){const L=a[x],P=p-L.time;if(P>=8)break;const R=L.x,_=L.z;w=Math.min(w,R),z=Math.min(z,_),q=Math.max(q,R),k=Math.max(k,_);const M=4*u++;r[M]=R,r[M+1]=_,r[M+2]=P,r[M+3]=L.force}u&&(e[0]=w-.72,e[1]=z-.72,e[2]=q+.72,e[3]=k+.72),t.tileCount.value=u}const i=24,o=new Float32Array(4*i),f=new Float32Array(i),c=new Float32Array(i);t.traceMarks={value:o},t.traceLoads={value:f},t.traceBoxes={value:c},t.traceCount={value:0},t.bootCount={value:0};let s,m;function h(p,g,v,u,w){const z=(m.x-p)**2+(m.z-g)**2+m.y**2;if(z>=81||s>=i)return;const q=u*(1-bt((z-25)/56));if(Math.abs(q)<.003)return;const k=s*4,x=s&-4;o[k]=p,o[k+1]=g,o[k+2]=Math.cos(v)/w,o[k+3]=-Math.sin(v)/w,f[s]=q,x===s?(c[x]=p-.17,c[x+1]=g-.17,c[x+2]=p+.17,c[x+3]=g+.17):(c[x]=Math.min(c[x],p-.17),c[x+1]=Math.min(c[x+1],g-.17),c[x+2]=Math.max(c[x+2],p+.17),c[x+3]=Math.max(c[x+3],g+.17)),s++}return(p,g,v)=>{if(n(p.time),s=0,m=v,t.bootCount.value=0,Math.abs(m.y)<9){const u=g?.wetSteps;if(u)for(let w=u.length-1;w>=0;w--){const{x:z,z:q,a:k,side:x,start:L,carried:P}=u[w],R=p.time-L;if(R<0||R>=26)continue;const _=P*(.64+.36*bt(R/.12))*(1-bt((R-1)/25));h(z,q,k,x*_,1)}t.bootCount.value=s;for(const[w,z,q,k]of Ha)h(w,z,q,k,w<0?.957:1.034)}t.traceCount.value=s}}const $a=`uniform sampler2D ink;
uniform int traceCount,bootCount;
uniform vec4 traceMarks[24],traceLoads[6],traceBoxes[6];

uniform int tileCount;
uniform vec4 tileBounds,tileDrops[16];

// A drop spreads on the mosaic until it reaches the textured shoulders
// of the grout. In deeper patches its front continues as a capillary
// wave. All three lobes bend the same reflected image as the puddle.
float tileSpray(vec2 p,float pixel,float joint,vec4 dust,out vec2 ripple){
  ripple=vec2(0.);
  if(tileCount==0||any(lessThan(p,tileBounds.xy))||any(greaterThan(p,tileBounds.zw)))return .0;
  float coat=.0;
  float tooth=noise2(p*41.)-.5;
  float early=1.-smoothstep(.007,.028,pixel);
  for(int i=0;i<16;i++){
    if(i>=tileCount)break;
    vec4 drop=tileDrops[i];
    vec2 d=p-drop.xy;
    float t=drop.z,k=drop.w;
    float r2=dot(d,d);
    if(r2>.5184)continue;
    float r=sqrt(r2);
    vec2 dir=d/max(.0001,r);
    // Detached fingers of the spreading sheet leave fine satellite beads.
    float ringAge=clamp(t/(.083+.072*k),.0,1.);
    float reach=.026*k+t*(.74+.61*k)*(1.-.39*ringAge);
    float v=.58+.42*k;
    float sheet=min(reach,.176*v+min(t*.013,.072)*v);
    float breakup=noise2(5.1*dir+4.1*r+17.*drop.xy);
    float margin=sheet-r+.081*(breakup-.5)+.028*tooth+.008*dust.x;
    float onset=smoothstep(.0,.043,t);
    float decay=1.-smoothstep(2.5+.632*tooth,8.,t);
    float finger=smoothstep(-.037,.044,margin+.014*joint);
    coat+=onset*decay*finger*(.229+.103*k);
    if(t>1.47||early<=.0)continue;
    float front=.016+v*t*(.622-.136*t);
    float x=r-front+.004*tooth+.002*dust.y;
    if(x>.077||x<-.29)continue;
    float width=.012+.007*t+.35*pixel;
    vec3 a=(x+vec3(0.,.052+.034*t,.114+.057*t))/width;
    vec3 wave=a*exp(-.5*a*a);
    float ring=dot(wave,vec3(1.,-.678,.328));
    float amplitude=.261*k*onset*(1.-smoothstep(.09,1.47,t))/(1.+1.72*t);
    ripple+=dir*ring*amplitude*early*(.012/width);
  }
  return min(coat,.429);
}

// Approximate signed distance in millimetres near the edge of a pad.
float solePad(vec2 p,vec2 origin,vec2 radii){
  vec2 q=(p-origin)/radii;
  return (1.-dot(q,q))*.5*min(radii.x,radii.y);
}
float soleJoin(float a,float b){
  float band=max(0.,6.-abs(a-b));
  return max(a,b)+band*band/24.;
}
float plantarContact(vec2 p){
  // +Y faces forward, +X towards the outside of either foot. Load
  // rolls from the heel along the narrow lateral arch to the ball.
  float heel=solePad(p,vec2(-1.,-91.),vec2(32.,40.));
  float curve=.00205*(p.y+13.)*(p.y+13.);
  float edge=solePad(vec2(p.x-.163*p.y+curve,p.y),vec2(23.,-16.),vec2(16.5,73.));
  vec2 q=vec2(p.x,p.y+.196*p.x);
  float ball=solePad(q,vec2(-2.,45.),vec2(49.,31.));
  float first=solePad(q,vec2(-25.,47.),vec2(24.,31.));
  float sole=soleJoin(soleJoin(heel,edge),soleJoin(ball,first));
  if(p.y<55.)return sole;
  // The toe pads contact separately, on a descending arc. Leave the
  // flexion crease dry even where the great toe bears the most weight.
  float toe=solePad(p,vec2(-33.,110.),vec2(13.7,17.1));
  toe=max(toe,solePad(p,vec2(-8.,108.),vec2(8.9,12.2)));
  toe=max(toe,solePad(p,vec2(11.,102.),vec2(8.1,10.8)));
  toe=max(toe,solePad(p,vec2(27.5,91.5),vec2(7.1,9.5)));
  toe=max(toe,solePad(p,vec2(41.,78.5),vec2(6.1,8.2)));
  return max(sole,toe);
}

// Wet equipment leaves a different pattern from wind-driven spray.
// Use the axes and caster spacing of the instructor's trolley in cart.js.
// The drying tracks turn away from the back pair into the arcade.
float equipmentWater(vec2 p,float pixel,float cloud,vec4 dust,inout vec3 rgb){
  if(p.x> -9.93||p.y<20.5)return 0.;
  vec2 d=p-vec2(-14.1,24.7);
  vec2 track=mat2(.63482,.77266,-.77266,.63482)*d;
  vec2 hub=vec2(track.x+.59,track.y-4.1);
  float tread=abs(abs(length(hub)-4.1)-.274);
  float aa=clamp(pixel*.39,.0006,.03);
  float press=(1.-smoothstep(.013-aa,.017+aa,tread))*(.63+.37*smoothstep(.002-aa,.007+aa,tread));
  press*=smoothstep(-2.87,-.93,hub.x)*(1.-smoothstep(.0,.018,hub.x))*(1.-smoothstep(.022,.071,pixel));
  press*=(.73+.26*dust.y+.37*dust.z);
  rgb*=1.-press*vec3(.373,.331,.277);
  vec2 hose=(p-vec2(-14.233,23.348))*vec2(1.43,1.97);
  vec2 rack=track*vec2(.929,1.84);
  vec2 towel=(p-vec2(-10.52,27.54))*vec2(1.74,2.38);
  vec2 stepOff=(p-vec2(-11.13,23.12))*vec2(.966,1.26);
  float radius=min(min(dot(hose,hose),dot(rack,rack)),min(dot(towel,towel),dot(stepOff,stepOff)));
  float leak=1.-smoothstep(.0,1.54,radius+.78*(cloud-.5)+.113*dust.z);
  return .247*leak+.103*press;
}

void deckTraces(vec2 p,float pixel,vec4 dust,float joint,
                inout vec3 rgb,inout float rough,inout float wet,inout vec2 slope){
  if(traceCount==0||pixel>=.034)return;
  float water=0.;
  for(int group=0;group<6;group++){
    if(group*4>=traceCount)break;
    vec4 box=traceBoxes[group];
    if(any(lessThan(p,box.xy))||any(greaterThan(p,box.zw)))continue;
    for(int lane=0;lane<4;lane++){
      int i=group*4+lane;
      if(i>=traceCount)break;
      vec4 mark=traceMarks[i];
      vec2 d=p-mark.xy;
      if(dot(d,d)>.0289)continue;
      float weight=traceLoads[group][lane];
      vec2 q=1000.*vec2(sign(weight)*dot(d,mark.zw),dot(d,vec2(mark.w,-mark.z)));
      if(abs(q.x)>69.||abs(q.y)>151.)continue;
      if(i<bootCount){
        // Sole coordinates in mm, matching boot-tread.js at 1.25 mm/texel.
        vec2 at=(vec2(64.,128.)+.8*q)/vec2(textureSize(ink,0));
        float mip=clamp(log2(max(.001,pixel)*570.),0.,3.);
        float tread=textureLod(ink,at,mip).a;
        float load=abs(weight);
        water=max(water,load*clamp(tread*(1.56+.31*(1.-load))-.28*(1.-load),0.,1.));
        continue;
      }
      // The mosaic pores pin the water in world space. As the film
      // thins, small islands break away on the lightly loaded arch.
      float grain=dust.w+.72*(noise2(p*186.)-.5)*(1.-smoothstep(.002,.008,pixel));
      float film=abs(weight);
      float pad=plantarContact(q)+4.2*grain-1.6*(1.-film);
      float aa=clamp(pixel*410.,.72,12.);
      float press=smoothstep(-aa,aa,pad)*(.68+.32*smoothstep(-1.,7.,pad));
      float arch=max(0.,1.-abs(q.y+23.)*.022);
      press*=1.-.33*arch*arch;
      float pores=smoothstep(-.55,.12,grain+.53*film+.14*dust.x);
      water=max(water,film*press*mix(.28,1.,pores));
    }
  }
  if(water<=0.)return;
  water*=(1.-smoothstep(.013,.034,pixel))*(1.-.73*joint);
  // The glaze loses its specular film first. A darker, cooler contact
  // survives underneath it without flattening the tile pigment or grout.
  float gleam=water*smoothstep(.03,.52,water);
  // Capillary water saturates the rough biscuit below each print.
  // Leave the glazing and the specular response of any puddle intact.
  rgb*=1.-vec3(.73,.65,.57)*min(1.,water*(1.71-.72*water));
  rough=mix(rough,min(rough,.064+.018*dust.w),gleam);
  wet+=(1.-wet)*gleam;
  slope=mix(slope,.16*slope+.009*dust.yw,gleam);
}
`,{cos:Jt,sin:$e,PI:Ka}=Math,Xa=[[16.258,1.228,-2.62,.45,-.91],[18.86,1.036,-3.39,0,1.34],[-7.321,1.036,-3.39,Ka,-.72]];function Ya(t,a,r,e){const[n,i,o,f,c]=Xa[a-82],s=r*(1.231+.117*(a-82))+n,m=Math.tanh(7*($e(s)+.36*Jt(s*1.63)-.587)),h=c-(1+m)*.57*c+.065*$e(s*2);t.makeRotationY(f-zt+h).multiply(e.makeRotationX(.058+.054*$e(s*1.822)+.127*(1+m))).setPosition(17.44-o-.136*Jt(f),3.452+i+.122,n-.6+.136*$e(f))}const{cos:Qt,sin:Ke,abs:en}=Math,ke=new Te;function Ja(t,a,r,e){const{time:n,ceiling:i}=r;if(a===71)return t.makeRotationX(.005*Ke(n*.4)).multiply(ke.makeRotationZ(.0026*Qt(n*.27))),t.setPosition(r.ferry,-1.52+.087*Ke(n*.377),Dt),en(r.ferry)<316;const o=a-72>>1,f=4*o+4,c=e[f],s=e[f+1];if(en(c)>209||n>va)return!1;const m=ua(o,n);if(t.makeRotationY(Math.atan2(e[f+2],e[f+3])).multiply(ke.makeRotationZ(.021*Qt(.91*n+o)+.05*o*Ke(.48*n+.47*o))).multiply(ke.makeRotationX(.023*Ke(.56*n)-.03*o)),t.setPosition(c,i+m,s),a%2){const[h,p,g]=qn[o];t.multiply(ke.makeTranslation(h,p,g)).multiply(ke.makeRotationZ(-n*(4.17+2.55*o))).multiply(ke.makeTranslation(-h,-p,-g))}return!0}const{abs:We,atan2:tn,cos:et,exp:Xe,max:Fn,min:Qa,sin:tt}=Math;function ve(t,a,r){const e=Fn(0,Qa(1,(r-t)/(a-t)));return e*e*(3-2*e)}function De(t,a,r,e=Re(r)){const n=62-(t-e),i=We(a-Dt);if(n<=-6||n>=266||i>96)return 0;const o=ve(-6,2,n)*(1-ve(149,266,n)),f=7.6*ve(-2,32,n)*(1-ve(108,132,n)),c=.28*tt(.851*i+.213*n+.412*r)+.148*tt(.493*n-.55*r),s=i-.345*n+c,m=i-6-.354*(n-121)+.68*c,h=i-f+.46*c,p=.319*Xe(-We(s)*.161),g=.247*Xe(-We(m)*.24)*ve(115,132,n),v=.224*Xe(-We(h)*.471)*(1-ve(115,141,n)),u=Xe(-i*.081)*ve(119,137,n)*(1-ve(156,246,n));return o*(p*et(1.23*s)+g*et(1.47*m)+v*et(h*1.23+n*.13)+.148*u*tt(n*.98-.035*i*i))}const wt=[1,5,10,10,5,1].map(t=>t/32);function Sn({x:t,z:a,length:r=1,beam:e=1},n,i,o){const{time:f,ferry:c=Re(f)}=i,s=.27*r,m=.33*e,h=Fn(s,m);if(o.heave=o.pitch=o.roll=0,We(a-Dt)>96+h||62-(t-c)<-6-h)return;const p=.026+.015*r,g=c-Re(f),v=Re(f-(wt.length-1)*p)+g;if(62-(t-v)>266+h)return;const u=tt(n),w=et(n);let z=0,q=0,k=0;for(let x=0;x<wt.length;x++){const L=f-x*p,P=Re(L)+g,R=wt[x],_=De(t,a,L,P),M=De(t+u*s,a+w*s,L,P),U=De(t-u*s,a-w*s,L,P),N=De(t+w*m,a-u*m,L,P),E=De(t-w*m,a+u*m,L,P);z+=R*(2*_+M+U+N+E),q+=R*(U-M),k+=R*(N-E)}o.heave=z/6,o.pitch=.74*tn(q,2*s),o.roll=.68*tn(k,2*m)}const{cos:eo,sin:nn,hypot:an}=Math,Rt={x:22.3,z:-73.7,yaw:-1.84,beam:3.13,length:9.55,draft:1.55},Wt={x:28.84,z:-71.09,yaw:-2.185,beam:1.23,length:2.81,draft:.38},Mn={x:14.18,z:-76.27,yaw:.52,beam:.78,length:.78,draft:.48},Tn={x:59.82,z:-3.24,yaw:-.322,beam:2.48,length:5.21,draft:.46},to=[{x:11.92,z:-78.28,yaw:.38,beam:.56,length:.56,draft:.54},{x:10.79,z:-79.07,yaw:.57,beam:.41,length:.56,draft:.31},{x:61.51,z:12.67,yaw:.39,beam:1.25,length:1.25,draft:.91}],no=[Rt,Wt,Mn,Tn,...to],ao=[Rt,Wt,Tn].map(t=>[t.x,t.z,.47*t.beam,.475*t.length,t.yaw]),oo=[.083,1.311,4.633],io=[.433,1.053,-4.752],so=[0,.554,0],ro=[0,.47,1.399],lo=[{from:oo,to:so,boat:Mn,span:3.92,drop:.44},{from:io,to:ro,boat:Wt,span:1.013,drop:.237}],on=new Te,sn=new Te,je=new O,de=new O,Ye={};function Ft(t,a,r){const{x:e,z:n,yaw:i,length:o,beam:f}=a,{time:c}=r,s=i+(.023+.019/o)*nn(.29*c+e),m=f*.382,h=o*.304,p=eo(s),g=nn(s),v=Le(e+g*h,n+p*h,c),u=Le(e-g*h,n-p*h,c),w=Le(e+p*m,n-g*m,c),z=Le(e-p*m,n+g*m,c);Sn(a,s,r,Ye);const q=-1.52+.63*(v+u+w+z)/4+Ye.heave;t.makeRotationY(s).multiply(on.makeRotationX(.241*(u-v)/h+Ye.pitch)).multiply(on.makeRotationZ(.235*(w-z)/m+Ye.roll)).setPosition(e,q,n)}function co(t,a,r){Ft(t,Rt,r),Ft(sn,a.boat,r),je.fromArray(a.from).applyMatrix4(t),de.fromArray(a.to).applyMatrix4(sn).sub(je);const e=an(de.x,de.z),n=a.span,i=(n-de.length())*.83/a.drop,o=i<0?.76:.71,f=1+i/an(1,i/o);t.set(de.z/e,0,de.x/n,je.x,0,f,de.y/n,je.y,-de.x/e,0,de.z/n,je.z,0,0,0,1)}function po(t,a,r){a>=67?co(t,lo[a-67],r):Ft(t,no[a-60],r)}const{sin:kt,cos:rn}=Math,ho=15162660,St=[{x:-62,z:21,yaw:.33,length:15.8,beam:5.05,deck:1.28,color:1924742,trim:15115566,rig:"trawl"},{x:-65.6,z:-13.2,yaw:-2.874,length:12.4,beam:4.16,deck:1.01,color:1602409,trim:13193249,rig:"pots"},{x:-64,z:51,yaw:-2.76,length:10.76,beam:3.57,deck:.84,color:10763565,trim:15055225,rig:"gaff"},{x:-16,z:-117,yaw:1.86,length:11.2,beam:3.89,deck:.93,color:3693682,trim:12816694,rig:"pots"},{x:63,z:-16,yaw:-.31,length:9.83,beam:3.21,deck:.79,color:2180944,trim:12943927,rig:"gaff"},{x:-103,z:-5,yaw:.48,length:10.46,beam:3.65,deck:.92,color:9910056,trim:2775911,rig:"pots"}],fo=St.map(({x:t,z:a,beam:r,length:e,yaw:n})=>[t,a,.48*r,.465*e,n]),mo=[{x:-57.8,z:32.7,color:ho},{x:-67.9,z:-23.51,color:15119661},{x:-68,z:42.7,color:13978908}],ln=new Te,Je={};function vo(t,a,r){const e=a-40,n=St[e]??mo[e-St.length];if(!n)return;const{x:i,z:o,yaw:f=0,length:c=1,beam:s=1}=n,m=r.time,h=f+.026*kt(.34*m+e*2.7),p=.308*c,g=.39*s,v=(P,R)=>.63*Le(i+P*rn(h)+R*kt(h),o+R*rn(h)-P*kt(h),m),u=v(0,p),w=v(0,-p),z=v(g,0),q=v(-g,0);Sn(n,h,r,Je);const k=(z+q+u+w)*.25+Je.heave,x=(w-u)*.38/p+Je.pitch,L=(z-q)*.31/g+Je.roll;t.makeRotationY(h).multiply(ln.makeRotationX(x)).multiply(ln.makeRotationZ(L)).setPosition(i,-1.52+k,o)}const uo=`precision highp float;
invariant gl_Position;
in vec3 position,normal;
in vec4 dye;
in vec2 uv;
uniform mat4 projectionMatrix,viewMatrix;
uniform float time,weather;
out vec3 worldPoint,worldNormal;
out vec4 tint;
out vec2 st;
#include <breeze>
void main(){
  vec3 p=position,n=normal;
  float tip=clamp(16.*uv.y,.0,1.);
  coastalBreeze(p,n,tip*tip,time,weather);
  worldPoint=p;worldNormal=n;
  tint=vec4(pow(dye.rgb,vec3(2.2)),1.);
  st=uv;
  gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
}
`,go=`precision highp float;
precision highp int;
in vec3 worldPoint,worldNormal;
in vec4 tint;
in vec2 st;
out vec4 result;
uniform sampler2D ink;
uniform float gi;
#include <ocean>
#define COAST
#include <sun>
#include <irradiance>
void main(){
  vec2 dx=clamp(dFdx(st),-.006,.006),dy=clamp(dFdy(st),-.006,.006);
  vec3 leaf=textureGrad(ink,st,dx,dy).rgb;
  if(leaf.r<.26)discard;
  vec3 p=worldPoint,n=normalize(worldNormal);
  float mask=leaf.g/leaf.r;
  float flower=smoothstep(.04,.77,leaf.b/leaf.r);
  vec3 blossom=st.x>.9375?vec3(.69,.24,.31):vec3(.83,.467,.029);
  vec3 albedo=mix(tint.rgb*(.411+1.48*mask),blossom,flower);
  float key=coastSun(p,n)*blockade(p)*(1.-.78*eclipse);
  float face=dot(n,sunDir);
  vec3 light=sunRadiance()*(.019+.163*max(.0,face)+.048*max(.0,-face))*key;
  vec3 indirect=bounce(p,n);
  float depth=.51+.49*mask;
  vec3 col=albedo*(indirect*depth+light+vec3(.029,.059,.089)*night);
  result=vec4(col,1.+key*.64);
}
`,xo=`// Distances on the paint are in ship coordinates. A moving salt line
// follows the waves, but the oxide, plating and the old tide mark stay put.
void marineFinish(vec3 p,vec3 world,vec2 uv,inout vec3 n,inout vec3 rgb,out float rough,out float metal,out float wet){
  bool ship=member==2,liner=member==71;
  bool steel=ship||liner;
  vec3 local=transpose(mat3(modelMatrix))*n;
  vec3 axis=abs(local);
  bool top=axis.y>max(axis.x,axis.z);
  vec3 along=top||axis.z>axis.x?vec3(1.,0.,0.):vec3(0.,0.,1.);
  vec3 up=top?vec3(0.,0.,1.):vec3(0.,1.,0.);
  vec2 q=vec2(dot(p,along),dot(p,up));
  vec2 field=q*(steel?.32:.89);
  float level=ship?14.11:0.;
  float y=p.y-level;
  vec4 dust=texture(noiseMap,field*1.72)-.5;
  float cloud=noise2(.59*field)+.41*noise2(field*2.39)+.164*dust.w;
  vec3 maps;
  vec3 enamel=swatch(vec2(1.,1.),.5,field*1.28,maps);
  vec2 stain=field*vec2(4.44,.52)+vec2(cloud*.063,.027*dust.r);
  vec3 rust=texture(oxide,field*.462).rgb;
  vec3 raised=texture(roughOxide,field*.462).rgb;
  float streak=.69*noise2(stain)+.31*noise2(stain*vec2(3.13,1.34));
  float scratch=noise2(field*vec2(1.37,16.3)+.049*cloud);
  // Overpainted steel plates on a large ship, clinker strakes on launches.
  float course=steel?1.77:member==60?.169:.218;
  float row=(q.y+(ship?.819:0.)+.016*(cloud-.57))/course;
  float seam=seamLine(row,steel?.005:.014);
  float gap=steel?seamLine(field.x*.411+.356*floor(row),.0027):0.;
  float bead=seamLine(row+.019,steel?.007:.014);
  float lap=top?0.:max(seam,gap);
  if(ship){
    // Weathered red antifouling stops just above the loaded waterline.
    float topside=smoothstep(.183,.236,y+.069*cloud+.093*dust.w);
    vec3 coal=vec3(.014,.029,.037)*(.63+rgb.r*2.68);
    rgb=mix(rgb,coal,topside);
    if(y>2.42&&top)rgb=vec3(.053,.081,.068);
  }
  float leak=noise2(vec2(.73*field.x,.164*field.y));
  float drip=smoothstep(.496,.923,streak+.159*rust.r+.053*lap)*smoothstep(.21,.72,leak+.019*scratch);
  vec2 edges=abs(uv-.5);
  float border=smoothstep(.462,.51,max(edges.x,edges.y));
  float chip=smoothstep(.75,.966,.54*rust.r+.218*scratch+.191*streak+.16*cloud+.174*border+.173*lap+.161*dust.w);
  float damage=clamp(.067*drip+.163*drip*drip+.78*chip,.0,.889);
  float algae=1.-smoothstep(.0,steel?.5:.294,y+.129*cloud+.086*dust.y+.043*scratch);
  float tideMark=exp(-abs(y-(steel?.201:.094)+.022*dust.g+.058*cloud)*(steel?8.:19.));
  float waveY=world.y-(ship?tide.z:-1.52);
  wet=(1.-smoothstep(-.046,steel?.817:.506,waveY+.08*dust.g-.26*streak))*(.74+.26*drip);
  rgb*=mix(vec3(1.),enamel,.326)*(.77+.174*cloud+.13*scratch-.21*lap);
  rgb=mix(rgb,vec3(.227,.077,.028)*(.65+.86*rust.r),damage);
  rgb=mix(rgb,vec3(.04,.056,.031),algae*(.31+.46*streak));
  rgb+=vec3(.117,.109,.081)*(.034*drip+.12*cloud*tideMark+.276*chip);
  rgb*=1.-.281*wet;
  rough=clamp(.354+.163*maps.b+.193*damage+.104*lap-.22*wet,.209,.763);
  metal=.082+.196*chip;
  vec2 slope=.215*maps.xy+damage*.22*(raised.rg-.5)+dust.xy*.042;
  if(!top)slope.y+=.125*(bead-seam);
  vec3 relief=along*slope.x+up*slope.y;
  n=normalize(n+mat3(modelMatrix)*(relief-local*dot(local,relief)));
}
`,yo=`// Exposed, salt-weathered construction. Course dimensions are in metres,
// independent of the batch size and the dimensions of each window reveal.
void masonry(int k,vec3 p,vec2 uv,inout vec3 n,inout vec3 rgb,out float rough,out float metal,out float wet){
  vec3 axis=abs(n);
  bool top=axis.y>max(axis.x,axis.z);
  vec3 t=top||axis.z>axis.x?vec3(1.,0.,0.):vec3(0.,0.,1.);
  vec3 b=top?vec3(.0,.0,1.):vec3(.0,1.,.0);
  vec2 q=vec2(dot(t,p),dot(b,p));
  vec2 tower=p.xz-lighthouse.xz;
  float reach=length(tower);
  if(reach<2.66&&!top){
    t=normalize(vec3(tower.y,.0,-tower.x)+vec3(.00001));
    q.x=atan(tower.x,tower.y)*1.84;
  }
  if(k==43){
    // Down-slope metre distance remains correct on either pitch.
    t=normalize(vec3(n.z,.00001,-n.x));
    b=normalize(cross(n,t));
    q=vec2(dot(p,t),dot(p,b));
  }

  vec4 dust=texture(noiseMap,q*1.633)-.5;
  float cloud=.61*noise2(q*.65)+.39*noise2(q*3.83);
  float run=noise2(q*vec2(4.66,.48)+.09*cloud)*.67+.33*noise2(q*vec2(28.,1.24));
  vec2 slope=vec2(.0);
  metal=.0;wet=.0;rough=.71;
  if(k==41||k==42||k==43){
    bool slate=k==43,lime=k==42;
    vec4 stonework=texture(stone,q*(lime?.73:slate?.487:.293));
    vec3 grain=texture(stoneN,q*(lime?.73:slate?.487:.293)).rgb;
    float pit=1.-smoothstep(.17,.57,grain.z);
    vec2 grid=q*(slate?vec2(4.32,6.42):lime?vec2(1.71,3.98):vec2(1.37,2.844));
    grid.y+=(cloud-.5)*(slate?.039:.096)+dust.x*.02;
    float row=floor(grid.y);
    grid.x+=mod(row,2.)*.5+(hash21(vec2(row,14.61))-.5)*(slate?.086:.59);
    grid.x+=slate?.0:.097*(grain.z-.5);
    float piece=hash21(floor(grid));
    vec2 edge=fract(grid)-.5;
    float resolved=1.-smoothstep(.36,1.42,length(fwidth(grid)));
    float seam=max(seamLine(grid.x,slate?.011:.014),seamLine(grid.y,slate?.036:.023));
    vec2 bevel=smoothstep(vec2(.38),vec2(.494),abs(edge))*sign(edge)*resolved;
    float patina=smoothstep(.48,.83,.47*run+cloud*.31+.21*pit+.19*dust.y);
    if(lime){
      // Peeling whitewash exposes the masonry, with rust leached down
      // from anchors. Keep the intact wall porous and diffuse.
      float stain=smoothstep(.49,.81,.69*run+.28*cloud+.095*pit);
      float flake=smoothstep(.61,.76,.32*pit+.22*cloud+.31*run+.11*dust.w);
      rgb*=mix(vec3(1.),vec3(.717,.641,.519),stain*(.43+.58*cloud));
      rgb*=.97+.16*(cloud-.5)+dust.y*.116-.19*patina;
      rgb=mix(rgb,stonework.rgb*vec3(.854,.76,.657),flake*.77);
      slope=(grain.xy-.5)*(.17+.49*flake)+dust.xy*.092;
      rgb*=1.-seam*.51*flake;
      rough=.738+.14*pit;
    }else{
      float lichen=smoothstep(.39,.89,.41*pit+.59*cloud+.186*dust.y+.167*run);
      rgb*=mix(vec3(1.),stonework.rgb/.32,slate?.37:.64);
      rgb*=1.+(.53*piece-.265)*resolved-.19*patina;
      if(slate){
        float lap=1.-smoothstep(.0,.216,edge.y+.5);
        rgb*=1.-.41*lap*resolved-.69*seam;
        slope=vec2((piece-.5)*.084,.097)*resolved+bevel*.112+.23*(grain.xy-.5);
        rough=.403+.18*cloud+.16*pit;
      }else{
        rgb=mix(rgb,vec3(.116,.115,.092),seam*.56);
        rgb*=1.-.31*seam;
        slope=.452*(grain.xy-.5)+bevel*.143+dust.xy*.071;
        float tideLine=p.y>tide.y?tide.z:-1.52;
        float salt=p.y-tideLine+.53*(cloud-.5)+.22*dust.x;
        wet=1.-smoothstep(.01,.96,salt);
        rgb*=mix(vec3(1.),vec3(.292,.376,.307),wet);
        rough=mix(.723+.17*pit,.263+.16*pit,wet);
      }
      rgb=mix(rgb,vec3(.129,.128,.053),lichen*(.163+.15*pit));
    }
  }else if(k==44||k==45){
    vec2 edge=abs(uv-.5);
    float grime=smoothstep(.35,.52,max(edge.x,edge.y))*(.32+.68*run);
    float drape=cos(q.x*51.+noise2(q*2.)*1.7);
    // Seen past a real reveal, use the local coordinates of that sash.
    vec2 side=abs(uv-.5);
    float hem=.32+.042*sin(q.y*4.)+.037*noise2(floor(p.xz)*3.71);
    float linen=smoothstep(hem-.032,hem+.037,side.x)*(.68+.24*drape);
    float valance=smoothstep(.767,.856,uv.y);
    float recess=1.-.633*smoothstep(.28,.531,max(side.x,side.y));
    float warm=k==45?.213:.053;
    rgb=mix(rgb,vec3(.713,.536,.338)*warm,linen*.73);
    rgb*=recess*(.92+.137*cloud+.089*drape-.5*grime)*(1.-.65*valance);
    slope=dust.xy*.012+(run-.5)*vec2(.047,.014);
    rough=.081+.16*grime;
  }else if(k==46){
    float wash=smoothstep(.17,.61,.29*run+.42*cloud+.16*dust.r+.22*noise2(q*12.1));
    rgb=mix(vec3(.169,.071,.032),rgb*(.62+cloud),wash);
    slope=dust.xy*.124;
    metal=.89-.52*wash;
    rough=.31+.32*wash;
  }else{
    metal=.31;rough=.153;
  }
  vec3 bump=slope.x*t+slope.y*b;
  n=normalize(n+bump-n*dot(n,bump));
}

// Short grass, the exposed earth between grazing strips, and the dense
// evergreen centres beneath the fine silhouette of the coastal trees.
void pasture(int k,vec3 p,inout vec3 n,inout vec3 rgb,out float rough,out float metal,out float wet){
  vec2 q=p.xz+vec2(.34,-.65)*p.y;
  float slope=1.-abs(n.y);
  float heath=noise2(q*.31)+.35*noise2(q*.87);
  vec2 bent=q+heath*vec2(.27,.29);
  float patches=noise2(bent*.067);
  vec4 dust=texture(noiseMap,bent*.587);
  vec3 moss=texture(stone,bent*.163).rgb;
  float moisture=clamp(.341*heath+.31*patches+.31*dust.y+.172*moss.g,.0,1.);
  if(k==48){
    vec3 grass=mix(vec3(.79,.613,.369),vec3(.39,.55,.42),moisture);
    float track=smoothstep(.72,.93,patches)*smoothstep(.48,.797,heath);
    vec3 topsoil=vec3(.143,.086,.038)*(.47+heath);
    rgb=mix(rgb*grass*1.91,topsoil,clamp(track+slope*.86,.0,.93));
    rgb*=.52+.47*heath+.4*moss.r+.12*dust.g;
    // Dark hollows along the cliff edge and under hanging roots.
    rgb*=.73+.27*smoothstep(-1.,1.16,p.y);
  }else{
    rgb*=.34+.42*moisture+.41*heath+.36*moss.g;
    rgb*=mix(vec3(.72,.77,.81),vec3(1.,1.,.92),smoothstep(.0,.79,n.y));
  }
  vec3 mottled=vec3(dust.x-.5,.0,dust.z-.5)*.51+vec3(moss.r-.3,.0,moss.b-.3)*.41;
  n=normalize(n+mottled-n*dot(n,mottled));
  metal=.0;wet=.0;rough=.93;
}

// Sanded bitumen laid in overlapping rolls, with merging pools of
// rainwater on the low spots. Work in the axes of each roof.
void roofFinish(int k,vec3 p,inout vec3 n,inout vec3 rgb,out float rough,out float metal,out float wet){
  bool east=p.z<26.;
  vec3 t=east?vec3(.0,.0,1.):vec3(1.,.0,.0);
  vec3 b=cross(t,vec3(.0,1.,.0));
  vec2 q=vec2(dot(t,p),dot(b,p));
  vec4 grain=texture(noiseMap,q*1.713)-.5;
  float oxideCloud=noise2(q*.71)+.37*noise2(q*3.48)+.22*grain.g;
  if(k==53){
    float lane=floor(q.y/.886),variation=hash21(vec2(lane,3.1));
    float lap=seamLine(q.y/.886,.017);
    float crossLap=seamLine(q.x*.196+variation,.0036);
    float joins=max(lap,crossLap);
    float crust=smoothstep(.71,.96,oxideCloud);
    float grade=.29*noise2(q*vec2(.34,1.31))+.31*noise2(q*vec2(1.33,2.4));
    float irregular=.047*noise2(q*vec2(4.32,9.12)+.307*grain.rb)+.026*grain.r;
    wet=(1.-joins)*smoothstep(.418,.54,grade+.084*oxideCloud+irregular);
    float run=seamLine(q.y/.886-.041,.009);
    vec3 asphalt=rgb*(.62+variation*.184+grain.g*.38+.31*oxideCloud);
    rgb=mix(asphalt,vec3(.195,.183,.118),crust*.41);
    rgb*=1.-.52*wet-.49*joins+.31*run;
    rough=mix(.87-.15*oxideCloud,.224,wet);
    metal=.026;
    n=normalize(n+(t*grain.r+b*grain.b)*(.124-.112*wet)+b*(run-joins)*.132);
  }else if(k==54){
    float aged=smoothstep(.671,1.018,oxideCloud);
    vec2 uv=vec2(q.x+.73*p.y,q.y+p.y*.41);
    vec3 iron=texture(oxide,uv*.631).rgb;
    rgb*=.86+grain.r*.23+.28*iron;
    rgb=mix(rgb,vec3(.126,.143,.111),.46*aged);
    wet=.24;
    rough=.381+aged*.295+.151*grain.b;
    metal=.53-.31*aged;
    n=normalize(n+.044*(t*grain.g+b*grain.r));
  }else{
    // Fine diamond wire caught in the wired glass, old putty at the ends.
    float wire=max(seamLine((q.x-q.y)*16.,.019),seamLine((q.x+q.y)*16.,.019));
    float haze=smoothstep(.49,.77,oxideCloud+.084*grain.b);
    float bar=seamLine(.31*q.x+.017*grain.b,.111);
    rgb*=.43-.27*wire+.31*haze+.134*oxideCloud-.117*bar;
    metal=.119;
    rough=.232+.178*haze+wire*.05;
    wet=.84;
    n=normalize(n+t*(.012*grain.r+.014*sin(19.*q.x)));
  }
}

// Two opal tubes hang behind the rough wired glass. Project into the
// light well so the soft bars and the shadow of its rib shift behind
// the stationary putty and wire as the eye goes up the stairs.
vec3 roofTransmission(vec3 p,vec3 v,vec2 uv){
  bool east=p.z<26.;
  vec2 q=east?vec2(p.z,p.x-20.12):vec2(p.x,p.z-29.887);
  vec2 dir=east?v.zx:v.xz;
  float drop=p.y-(east?3.452:3.3145);
  vec2 ray=q-dir*max(.04,drop-.198)/max(.37,v.y+.067);
  float moisture=noise2(q*vec2(13.71,2.38))-.5;
  float scum=noise2(q*7.31+.041*moisture);
  float rib=abs(fract(ray.x*.827+.041)-.5);
  float ballast=smoothstep(.018,.105,rib);
  float d=abs(abs(ray.y+.041*moisture)-.277);
  float fall=1./(1.+d*d*22.2);
  float aperture=exp(-6.*max(.0,abs(ray.y)-.56));
  float strip=aperture*fall*(.34+.66*ballast);
  vec2 edge=abs(uv-.5);
  float putty=1.-smoothstep(.392,.478,max(edge.x,edge.y)+.043*moisture);
  float grime=smoothstep(.53,.86,scum+.34*moisture);
  // Keep the wire fixed in the same world coordinates as the unlit panes.
  float mesh=max(seamLine((p.x-p.z)*16.,.036),seamLine((p.x+p.z)*16.,.036));
  float shade=(.23+.77*putty)*(1.-.49*mesh-.26*grime);
  vec3 tube=vec3(.331,.151,.046)*strip;
  vec3 bounce=vec3(.096,.037,.012)*(.38+.55*noise2(q*1.467)+.12*scum+.13*moisture);
  return (bounce+tube)*shade;
}
`,bo=`uniform sampler2D stone,stoneN;

// Project the same continuous fracture field onto all three faces. Blend
// the slopes in the rock's frame, favouring the inside of a fissure where
// two projections meet. A flat normal map leaves the mesh normal intact.
vec4 graniteLayer(vec3 p,vec3 n,out vec3 slope,out float height){
  vec2 x=p.zy+vec2(.29,.61),y=p.xz+vec2(.74,.13),z=p.xy;
  vec3 a=texture(stoneN,x).rgb,b=texture(stoneN,y).rgb,c=texture(stoneN,z).rgb;
  vec3 level=vec3(a.b,b.b,c.b);
  vec3 w=n*n;
  w=w*w*w*(1.46-level);
  w/=dot(w,vec3(1.));
  height=dot(level,w);
  vec2 u=(a.rg*2.-1.)*w.x,v=(b.rg*2.-1.)*w.y,t=(c.rg*2.-1.)*w.z;
  slope=vec3(v.x+t.x,u.y+t.y,u.x+v.y);
  return texture(stone,x)*w.x+texture(stone,y)*w.y+texture(stone,z)*w.z;
}

void graniteSurface(vec3 p,vec2 st,inout vec3 n,inout vec3 rgb,out float rough,out float metal,out float wet){
  // Warm feldspar and cooler, mica-rich rock, cut by a second set of
  // deeper fractures. Bend both sets through the outcrop in world space.
  float vein=noise2(p.xz*.137+p.y*vec2(.076,-.155))-.5;
  float bed=noise2(p.xy*vec2(.269,.516)+p.z*vec2(-.221,.129))-.5;
  float drift=noise2(p.xz*vec2(.073,.071)+p.y*vec2(-.164,.075))-.5;
  vec3 q=p+vec3(2.35*vein+.46*bed-.68*drift,1.79*drift-.51*bed,1.8*vein+.41*bed+.85*drift);
  mat2 rotate=mat2(.8,.6,-.6,.8);
  vec3 g=vec3(rotate*q.xz,1.21*q.y).xzy,face=vec3(rotate*n.xz,n.y).xzy;
  // An oblique frame keeps the finer grain off the main fracture planes.
  mat3 tilt=mat3(.96785,-.20303,-.14849, .18614,.97516,-.12008, .16918,.08858,.9816);
  vec3 fracture,grain;
  float crest,crystal;
  vec3 body=graniteLayer(g/11.38,face,fracture,crest).rgb;
  fracture.xz=fracture.xz*rotate;
  vec4 fine=graniteLayer(tilt*q/2.64,tilt*n,grain,crystal);
  grain=grain*tilt;
  float eroded=smoothstep(-.28,.32,drift-.36*bed+.68*(crest-.5));
  float pit=1.-smoothstep(.17,.54,.56*crest+.44*crystal);
  float cleft=1.-smoothstep(.08,.32,min(crest,crystal));
  float iron=smoothstep(.03,.46,vein+.31*bed+body.r-body.b);
  rgb*=mix(vec3(.86,.95,1.046),vec3(1.123,.932,.759),iron);
  rgb*=mix(vec3(1.),body/.32,.55+.23*eroded)*mix(vec3(1.),fine.rgb/.32,.74-.41*eroded);

  // Algae and encrusting shells stay attached to the low foreshore.
  // Only the fresh wet film follows the swell on both seas.
  float shore=p.y+1.52;
  float fringe=shore+.6*bed+.41*(crystal-.52)-.28*pit;
  float splash=1.-smoothstep(.39,1.43,fringe);
  // High-water spray is fresh. Low-water wrack and shells mark the
  // permanent intertidal zone on the lee side of the stacks.
  float upper=p.y-tide.z+.44*bed+.183*(crystal-.47)-.129*pit;
  float salt=(1.-smoothstep(.113,1.55,upper))*(1.-smoothstep(.61,1.74,-upper));
  float algae=splash*smoothstep(-.23,.31,bed+.43*pit+.26*vein);
  float wave=swell(p.xz);
  float wash=1.-smoothstep(.06,.68,fringe-.73*wave);
  float flood=smoothstep(-.34,.08,p.y-tide.y-.61*wave)
    *(1.-smoothstep(.08,.65,p.y-tide.z-wave));
  wet=max(max(flood,.79*salt),max(wash,.61*splash+.27*pit));
  float quartz=1.-smoothstep(.0,.15,abs(.43*bed+vein+.35*(crest-.5)+.39*drift+.024));
  float layers=p.y-.237*p.x+.188*p.z+.63*drift+.21*vein+.093*pit;
  float line=abs(fract(.716*layers)-.5);
  float small=1.-smoothstep(.12,.79,fwidth(layers));
  float flake=smoothstep(.327,.51,line)*small;
  float band=1.-smoothstep(.006,.027+fwidth(layers)*.497,line);
  rgb*=1.-.19*flake-.14*pit-.08*eroded;
  rgb=mix(rgb,vec3(.54,.497,.424),(.37*band+.17*quartz)*small*(.31+.69*iron));
  rgb*=mix(vec3(1.),vec3(.29,.41,.26),algae)*(1.-wet*.42);
  float crust=max(splash*smoothstep(-.72,-.16,fringe),salt*.39);
  float shell=(fine.a-128./255.)*2.*crust;
  rgb=mix(rgb,vec3(.58,.483,.337),max(.0,shell))*(1.+.81*min(.0,shell));

  // Lichen gathers on exposed shoulders above the high spray line.
  float growth=.56*bed-.41*vein+.67*(crystal-.5)+.57*(crest-.5)+.19*n.y;
  float lichen=smoothstep(.303,.452,growth)*(1.-splash);
  rgb=mix(rgb,vec3(.293,.228,.076)*(.47+1.67*fine.g),.64*lichen);
  float moss=smoothstep(.279,.53,growth+.27*n.y-.19*iron)*smoothstep(1.47,3.8,shore);
  rgb=mix(rgb,vec3(.164,.159,.059)*(.48+1.79*fine.g),moss*.62);
  rgb=mix(rgb,vec3(.031,.039,.025),.57*algae*smoothstep(.28,.61,crystal));
  rgb=min(vec3(.85),rgb)*st.x*(1.-.38*cleft);
  vec3 bump=.72*fracture+(.77-.35*eroded-.2*wet)*grain;
  n=normalize(n+bump-n*dot(n,bump));
  metal=0.;
  rough=mix(.744+.13*pit+.041*lichen,.236+.19*pit+.108*algae,wet)+.056*cleft;
}
`,wo=`uniform sampler2D contactField;

// Pixel-space charts in tools/large/contacts.cpp. Use the geometric normal
// so the finish of a surface cannot move its shadow across a chart edge.
vec4 contactTexel(vec2 px){
  return textureLod(contactField,px/vec2(2048.,1600.),0.);
}

// RGB are visibility for indirect light, sun and local lamp. W marks the
// tables and west bench with full static sun coverage.
// The ship and visitor always cast their moving shadows at runtime.
vec4 contactWeights(vec3 p,vec3 n){
  vec4 neutral=vec4(1.,1.,1.,0.);
  if(n.y>.72){
    if(abs(p.y+.001)<.0017&&p.x> -18.&&p.x<21.2&&p.z> -29.2&&p.z<35.2){
      // The unoccupied west deck channels below the pool hold the bench.
      if(abs(p.x)<10.&&abs(p.z)<25.)return neutral;
      bool east=p.x>=2.;
      vec2 px=vec2(p.z+30.,p.x+(east?-2.:18.48))*31.25;
      px.y=clamp(px.y,.5,639.5);
      vec4 pair=contactTexel(px);
      return vec4(east?pair.ba:pair.rg,1.,0.);
    }
    if(member==0&&abs(p.y-.4915)<.00075){
      vec2 d=p.xz-vec2(-10.368,28.178);
      vec2 axis=vec2(-.364600443,.931164065);
      vec2 seat=vec2(dot(d,axis),dot(d,vec2(-axis.y,axis.x)));
      if(abs(seat.x)<1.093&&abs(seat.y+.002)<.245)
        return vec4(contactTexel(vec2(940.,448.)+625.*seat).rg,1.,1.);
    }
    if(p.z>31.12&&p.z<32.24){
      bool desk=p.x> -9.32&&p.x< -6.95;
      bool bar=p.x>.12&&p.x<9.24&&abs(p.z-31.61)<.44;
      float rise=p.y-(desk?.8085:1.147);
      if((desk||bar)&&rise>-.0008&&rise<.048){
        vec2 px=(p.xz-vec2(0.,31.11))*288.;
        if(desk)px=(p.xz-vec2(-8.136,31.681))*vec2(1408./2.4,672./1.14)+vec2(704.,976.);
        else px+=px.x<2046.?vec2(0.,1312.):vec2(-636.,640.);
        vec4 sheet=contactTexel(px);
        // The alpha plane stores measured page heights in 0.2 mm steps.
        // Reject unrelated surfaces hovering over the same horizontal point.
        if(abs(sheet.a*.051-rise)<.0019)return vec4(sheet.rgb,1.);
      }
    }
  }
  if(n.x>.92){
    vec2 wall=p.zy;
    if(abs(p.x+9.3135)<.0008&&abs(p.z-31.832)<.28&&abs(p.y-1.515)<.336)
      return vec4(contactTexel((wall-vec2(31.532,1.155))*vec2(256./.6,384./.72)+vec2(1408.,928.)).rgb,0.);
    if(abs(p.x+9.2805)<.0008&&abs(p.z-33.237)<.811&&abs(p.y-1.556)<.507)
      return vec4(contactTexel((wall-vec2(32.389,1.))*vec2(384./1.696,384./1.112)+vec2(1664.,928.)).rgb,0.);
  }
  return neutral;
}
vec3 contacts(vec3 p,vec3 n){return contactWeights(p,n).rgb;}
bool contactTable(vec3 p,vec3 n){return contactWeights(p,n).w>.5;}
`,Fe=[{from:[-18.2,-4.55,-29.4],to:[21.3,12.4,35.35],slices:104,radius:.311,margin:1.6,blend:1.88},{from:[5.39,1.49,9.43],to:[16.11,11.38,17.42],slices:56,radius:.121,margin:.16,blend:.39},{from:[15.6,3.33,-27.5],to:[21.7,5.2,26.5],slices:136,radius:.087,margin:.16,blend:.26},{from:[-18.2,3.17,27.5],to:[18.5,5.65,35.6],slices:36,radius:.123,margin:.16,blend:.26},{from:[-13.25,.025,27.56],to:[10.24,3.2,35.06],slices:48,radius:.127,margin:.092,blend:.254},{from:[-9.374,.58,30.96],to:[-6.46,2.77,33.23],slices:32,radius:.038,margin:.016,blend:.159}],Ue=[{from:[-168,-3.6,-154],to:[187,45.4,181],slices:72,radius:1.61,blend:6.7},{from:[-144,-2.61,-45],to:[-93,14.18,78],slices:136,radius:.389,blend:2.46},{from:[-74,-2.31,26],to:[-55,7.23,45],slices:40,radius:.201,blend:1.55},{from:[-103,17.6,-58],to:[-65,35.34,-34],slices:32,radius:.389,blend:2.16},{from:[87,16.9,-81],to:[119,35.26,-44],slices:40,radius:.41,blend:2.63},{from:[-56,15.74,-91],to:[-15,44.02,-60],slices:48,radius:.39,blend:2.14},{from:[-40,26.43,-81.4],to:[-24,35.9,-65.91],slices:52,radius:.161,blend:.74},{from:[-39.6,36.55,-78.7],to:[-31.6,44.27,-70.7],slices:28,radius:.093,blend:.56},{from:[111,-2.68,-36],to:[169,12.7,74],slices:80,radius:.463,blend:2.08},{from:[58,-2.51,-44],to:[78,14.5,-25],slices:24,radius:.324,blend:1.5}],Vt=[{id:40,from:[-2.93,-.42,-8.32],to:[2.93,6.45,8.35],slices:28,radius:.163},{id:41,from:[-2.5,-.4,-6.61],to:[2.5,5.26,6.64],slices:26,radius:.147},{id:42,from:[-2.12,-.32,-5.84],to:[2.12,4.62,5.81],slices:22,radius:.129},{id:43,from:[-2.31,-.34,-5.95],to:[2.31,4.99,5.97],slices:24,radius:.131},{id:44,from:[-1.91,-.28,-5.14],to:[1.91,4.37,5.2],slices:22,radius:.117},{id:45,from:[-2.19,-.31,-5.56],to:[2.19,4.86,5.6],slices:24,radius:.131},{id:60,from:[-1.81,-.37,-5.24],to:[1.81,4.43,5.35],slices:24,radius:.117},{id:61,from:[-.733,-.14,-1.54],to:[.733,.86,1.56],slices:24,radius:.035},{id:63,from:[-1.57,-.27,-2.86],to:[1.57,2.13,2.86],slices:26,radius:.061},{id:71,from:[-67,-2.1,-8.76],to:[67,22,8.76],slices:30,radius:.55},{id:2,from:[-13.89,13.43,-144.52],to:[13.89,33.23,8.54],slices:32,radius:.61}],fe=t=>t.reduce((a,r)=>a+r.slices,0),cn=[64,72,fe(Fe)+fe(Ue)+fe(Vt)];function ko(t){let a=fe(Fe)+fe(Ue);for(const r of Vt){if(r.id===t)return{min:[...r.from,a],max:[...r.to,r.slices],bias:r.radius};a+=r.slices}return{min:[0,0,0,0],max:[0,0,0,0],bias:0}}function zo(t){const a=i=>Number.isInteger(i)?i+".":String(i),r=i=>"vec3("+i.map(a).join(",")+")";let e=0;function n(i){return i.map(({from:o,to:f,slices:c,radius:s,margin:m=0,blend:h})=>{const p=e;return e+=c,`{
        vec3 a=${r(o)},b=${r(f)};
        float f=insideSet(p,a-${a(m)},b+${a(m)},${a(h)});
        if(f>.0)d=mix(d,probeSet(p,n,a,b,${a(p)},${a(c)},${a(s)}),f);
      }`}).join(`
`)}return t.replace("/* lido */",n(Fe)).replace("/* coast */",n(Ue))}const qo=`uniform highp sampler3D indirectField;
// Three radiance bases at one position. On vessels replace the fore-aft
// moment by soft key visibility. The other moments stay in model space.
vec3 lightAt(vec3 at,vec3 n,float base,float count,float filament,bool moving,out float visibility){
  vec3 v=(at*vec3(63.,23.,count-1.)+vec3(.5,.5,base+.5))/vec3(textureSize(indirectField,0));
  vec4 sky=textureLod(indirectField,v,0.);
  vec4 solar=textureLod(indirectField,v+vec3(0.,1./3.,0.),0.);
  vec4 bulbs=textureLod(indirectField,v+vec3(0.,2./3.,0.),0.);
  vec3 incoming=2.*vec3(sky.a,solar.a,moving?.5:bulbs.a)-1.;
  visibility=bulbs.a;
  float lobe=clamp(1.+1.45*dot(n,incoming),.18,1.9);
  vec3 skylight=sky.rgb*sky.rgb*vec3(1.02,1.22,1.26);
  vec3 daylight=solar.rgb*solar.rgb*(1.-.979*eclipse)+skylight*(1.-.892*eclipse);
  vec3 blue=vec3(.069,.122,.161);
  vec3 nightlight=skylight*blue;
  return 2.*lobe*(mix(daylight,nightlight,night)+filament*bulbs.rgb*bulbs.rgb);
}
vec3 probeSet(vec3 p,vec3 n,vec3 a,vec3 b,float base,float count,float radius){
  vec3 at=clamp((p+n*radius-a)/(b-a),0.,1.);
  float filament=p.z>30.8&&p.z<35.5&&p.x<0.&&p.x> -14.?.81:lamps;
  float unused;
  return lightAt(at,n,base,count,filament,false,unused);
}
float insideSet(vec3 p,vec3 a,vec3 b,float band){
  vec3 margin=min(p-a,b-p);
  return smoothstep(.0,band,min(margin.x,min(margin.y,margin.z)));
}
vec3 openSky(vec3 n){
  return mix(vec3(.061,.053,.041),vec3(.168,.233,.251),.5+.5*n.y)*(1.-night*.89)*(1.-.904*eclipse);
}
#ifdef VESSELS
uniform vec4 vesselMin,vesselMax;
uniform float vesselBias;
vec3 vesselBounce(vec3 p,vec3 n,vec3 normal,inout float key){
  vec3 a=vesselMin.xyz,b=vesselMax.xyz;
  float blend=insideSet(p,a,b,1.87*vesselBias);
  vec3 at=clamp((p+n*vesselBias-a)/(b-a),0.,1.);
  float direct;
  vec3 light=lightAt(member==71?at:at.zyx,n,vesselMin.w,vesselMax.w,lamps,true,direct);
  key*=mix(1.,.092+.908*smoothstep(.04,.81,direct),blend);
  return gi<.5?vec3(.015,.021,.026):mix(openSky(normal),light,blend);
}
#endif
vec3 bounce(vec3 p,vec3 n){
  if(gi<.5)return vec3(.015,.021,.026);
  vec3 d=openSky(n);
  if(p.x< -18.2||p.x>21.3||p.z< -29.4||p.z>35.35){
    /* coast */
  }
  if(p.x> -19.8&&p.x<22.9&&p.z> -31.&&p.z<36.95){
    /* lido */
  }
  return d;
}
`;function Lo({source:t,count:a,period:r,rows:e,data:n}){const i=t.slice();for(let s=0;s<a;s++)i[s*4+2]=3*s;let o=a,f=a;function c(s,m){let h=0,p=0,g=!1;for(let v=0;v<a;v++){const u=v*4,w=s-t[u]+1.68,z=Math.floor(w/r),q=w-z*r,k=z+1;if(m&&k>=0&&k<e&&q>.001&&q<r-.001){const L=12*(k*a+v);if(!n[L+3])continue;const P=q-1.68-n[L+7],R=P-n[L+8];if(n[L+3]>0&&R>=-.037&&R<=1.241&&p++,P<-1.261||P>2.911||R>1.241)continue}else p++;const x=h++*4;i[x+2]!==3*v&&(i[x]=t[u],i[x+1]=t[u+1],i[x+2]=3*v,i[x+3]=t[u+3],g=!0)}return o=h,f=p,g}return{slots:i,select:c,get length(){return o},get impacts(){return f}}}const Fo=`precision highp float;
precision highp int;
in vec3 position;
in vec4 source;
out vec2 delta;
flat out vec4 arrival;
flat out vec4 detail;
uniform sampler2D departures;
uniform float cycleSeconds,poolSegments;
#include <ocean>
#include <landing>

// A signed height field covers the actual 20 x 50 m basin. Every impact
// contributes only over its expanding footprint, independent of the camera.
void main(){
  gl_Position=vec4(3.,3.,1.,1.);
  if(tide.y-tide.x<.067)return;
  float clock=time-source.x+1.68;
  ivec2 cell=ivec2(3*gl_InstanceID,int(floor(clock/cycleSeconds))+1);
  vec4 birth=texelFetch(departures,cell,0);
  if(birth.w<=0.||onPromenade(birth))return;
  vec4 flow=texelFetch(departures,cell+ivec2(1,0),0);
  vec4 contact=texelFetch(departures,cell+ivec2(2,0),0);
  float age=mod(clock,cycleSeconds)-1.68-flow.w;
  float offset=age-contact.x;
  if(offset<-.036||offset>1.24)return;
  float speed=flow.z+9.81*contact.x;
  float duration=hitTime(birth,flow,contact,offset,speed);
  float t=age-duration;
  if(t<=0.)return;
  float force=impulse(speed,birth.w);
  vec2 foot=birth.xz+flow.xy*duration;
  float front=.5*birth.w+t*(1.39-.225*t)*(.65+.35*force);
  delta=position.xy*(front+.28);
  arrival=vec4(foot,t,force);
  detail=vec4(front,source.w,flow.xy);
  gl_Position=vec4((foot+delta)/vec2(10.02,25.02),.0,1.);
}
`,So=`precision highp float;
in vec2 delta;
flat in vec4 arrival;
flat in vec4 detail;
out vec4 result;
#include <ocean>

// Superpose a broad gravity pulse and its shorter, decaying capillary
// return. Store dh/dx, dh/dz, h and aeration. Both the reflected image
// and the tiles seen through the surface then bend around the same crests.
void main(){
  float t=arrival.z,force=arrival.w;
  vec2 p=arrival.xy+delta;
  float scale=.65+.35*force;
  float r=length(delta);
  vec2 dir=delta/max(.0001,r);
  float x=(r-detail.x)/scale;
  if(x>.236||x<-.65)discard;
  vec4 water=textureLod(poolField,p/5.75,.0);
  float wobble=sin(dot(p,vec2(7.31,9.24))+detail.y*6.28);
  x+=.031*dot(dir,water.xy)+.48*water.z+.007*wobble;
  float envelope=smoothstep(.0,.034,t)*(1.-smoothstep(.41,1.24,t));
  envelope*=smoothstep(.067,.49,tide.y-tide.x);
  float width=.037+.014*t;
  vec3 rates=vec3(1.,1.16,1.37);
  vec3 phases=(x+vec3(.0,.133+.062*t,.247+.128*t))*rates/width;
  vec3 pulse=exp(-.5*phases*phases)*vec3(1.,-.66,.33);
  float h=(.003+.013*force)*envelope/(1.+1.81*t);
  float height=h*dot(pulse,vec3(1.));
  float slope=-h*dot(pulse,phases*rates)/(scale*width);
  // A short-lived crater closing beneath the drop, then a soft collar
  // of entrained air. The capillaries are broken up by the lane ropes.
  float crater=exp(-r*r/(.007+.012*t))*envelope*(1.-smoothstep(.04,.19,t));
  height-=.034*force*crater;
  slope+=.068*force*r*crater/(.007+.012*t);
  float lane=clamp(floor(arrival.x*.4),-4.,3.);
  float side=step(2.5*(lane+.5),p.x),index=lane+side;
  float edge=2.5*index;
  if(abs(index)<3.5)edge+=.039*sin(p.y*.314+index*.83)*max(.0,1.-p.y*p.y/601.);
  float gap=(p.x-edge)*(1.-2.*side);
  float absorb=mix(.22,1.,smoothstep(-.075,.125,gap));
  float foam=0.;
  if(t<.74&&r<.6){
    float gapFront=(r/scale-.057-.392*t)/(.043+.164*t);
    vec2 drift=p-.24*t*dir-.1*t*detail.zw;
    float patches=noise2(drift*27.3+detail.y*317.);
    float beads=noise2(drift*74.);
    foam=exp(-gapFront*gapFront)*smoothstep(.31,.78,.67*patches+.33*beads+.051*water.w);
    foam*=envelope*(1.-smoothstep(.091,.74,t))*.74;
  }
  result=vec4(dir*slope,height,foam)*absorb;
}
`,Mo=`precision highp float;
precision highp int;
in vec4 position,source;
uniform sampler2D departures,impacts;
uniform mat4 largeVP,projectionMatrix;
uniform vec2 pointViewport;
uniform float cycleSeconds,below,poolSegments;
out vec3 point,axis;
out vec2 chart;
flat out vec4 profile;
#include <ocean>

const float gravity=9.81;
const float tau=6.28318530718;
#include <landing>
// Stay on the near side of the wave-breaking floats in racingLines().
// The two outside lanes terminate at the coping instead.
float clearance(vec2 p,float landingX){
  float lane=clamp(floor(landingX*.4),-4.,3.);
  float side=step(2.5*(lane+.5),p.x),index=lane+side;
  float edge=2.5*index,z=p.y/24.52;
  if(abs(index)<3.5)edge+=.039*sin(p.y*.314+index*.83)*max(.0,1.-z*z);
  return min(24.99-abs(p.y),(p.x-edge)*(1.-2.*side));
}
vec3 scatter(float index){
  vec3 h=fract(vec3(index,source.w*129.,source.x)*vec3(.1031,.103,.0973));
  h+=dot(h,h.yzx+33.33);
  return fract((h.xxy+h.yzz)*h.zyx);
}
float pixelWidth(float depth){
  return 2.*max(.006,depth)/(pointViewport.y*projectionMatrix[1][1]);
}
// The cavity first throws out a shallow curved sheet. A few fingers
// survive its collapse. The top curls as silhouette and normal turn.
float rimLife(float force,bool deck){
  return deck?.083+.072*force:.195+.082*force;
}
vec4 crown(float a,float t,float r,float force,bool deck){
  float phase=tau*source.w;
  float theta=7.*a+phase+.57*sin(3.*a+phase)+.29*sin(5.*a-phase);
  float tooth=.5+.5*cos(theta);
  float life=rimLife(force,deck);
  float age=clamp(t/life,.0,1.);
  float pulse=sin(3.141593*pow(age,.79));
  float lobe=.75+.21*sin(3.*a+phase*2.)+.15*cos(2.*a-phase);
  float high=tooth*tooth*lobe*smoothstep(.03,.44,age);
  float height=(.016+.091*force)*pulse*(.81+.24*lobe+high*.83);
  float width=(.013+.043*pulse)*sqrt(force)*(.87+.16*lobe);
  float wave=.007*cos(4.*a+phase+.4);
  if(deck){
    // The thin film cannot form a deep crater. Momentum feeds a much
    // quicker radial sheet which breaks up first between the fingers.
    float spread=t*(.74+.61*force)*(1.-.39*age);
    return vec4(.47*r+spread*(.88+.15*lobe)+.57*wave,width*1.14,
      height*(.29+.32*tooth*tooth),tooth);
  }
  return vec4(.74*r+(.26+.21*force)*t+wave,width,height,tooth);
}
// Collapse of the crater drives a short central jet. Its tapered surface
// reuses the revolved neck after the overhead end has retracted.
void rebound(vec2 landing,vec2 flow,float t,float force,float alpha){
  float u=position.z,root=1.-u;
  float phase=(t-.052)/(.226+.133*force);
  if(phase<=.0||phase>=1.)return;
  float weight=4.*phase*(1.-phase);
  float h=(.032+.188*force)*weight;
  float spread=(.044+.061*force)*(.72+.47*phase);
  // Surface tension gathers the rising tip into a bulb. The neck
  // draws in just before it breaks off and drops back into the crater.
  float top=max(.0,(u-.605)/.395);
  float lip=sqrt(max(.0,4.*top*(1.-top)));
  float bulb=.226*smoothstep(.02,.278,phase)*(1.-smoothstep(.59,.98,phase));
  float width=spread*(root*root+.134*(1.-u*u)+bulb*lip*top);
  float dr=spread*(-2.*root-.268*u+bulb*(lip+2.*top*(1.-2.*top)/max(.04,lip))/.395);
  vec2 shift=flow*.074*weight;
  vec2 q=landing+position.xy*width+shift*u;
  point=vec3(q.x,poolFacet(landing)-.011+h*u,q.y);
  axis=normalize(vec3(position.x*h,-dr-dot(shift,position.xy),position.y*h));
  chart=vec2(u,source.w);
  gl_Position=largeVP*vec4(point,1.);
  profile=vec4(.0,alpha*weight,spread*.53/pixelWidth(gl_Position.w),source.w);
}

// Orient the shutter interval in the tangent plane of the actual ray.
// In particular, a falling bead seen from directly below stays circular.
void bead(vec3 p,vec3 velocity,float radius,float alpha,bool air){
  vec4 centre=largeVP*vec4(p,1.);
  if(centre.w<.06||alpha<.001)return;
  vec3 v=normalize(eye-p);
  vec3 motion=velocity-v*dot(v,velocity);
  float speed=length(motion);
  vec3 along=speed>.0001?motion/speed:(abs(v.y)<.96?vec3(0.,1.,0.):vec3(1.,0.,0.));
  axis=normalize(cross(along,v));
  along=cross(v,axis);
  float pixel=pixelWidth(centre.w);
  float width=max(radius,1.04*pixel);
  float height=width+min(3.46*width,speed*.0038);
  float coverage=min(1.,radius/width);
  alpha*=smoothstep(.074,.21,centre.w)*coverage*sqrt(coverage);
  if(alpha<.001)return;
  chart=position.xy;
  point=p;
  profile=vec4(air?5.:4.,alpha,radius/pixel,width/height);
  gl_Position=largeVP*vec4(p+axis*chart.x*width+along*chart.y*height,1.);
}

// Most of a bead stays in the grout. The rest skips once and settles.
// Bleed off the lateral motion during the final few centimetres.
void skip(vec2 at,vec2 v,float speed,float t,float size,float level,float alpha,vec3 h){
  if(t<.0||size<.0027)return;
  float kick=min(.68+.35*h.y,speed*(.24+.17*h.x));
  float arc=2.*kick/gravity;
  if(t>arc+.17)return;
  float a=min(t,arc),slide=max(.0,t-arc);
  v*=.38+.18*h.y;
  vec2 q=at+v*(a+.031*(1.-exp(-32.*slide)));
  float y=level+size+a*(kick-4.905*a);
  float vy=t<arc?kick-gravity*a:.0;
  alpha*=.84*(1.-smoothstep(.0,.17,slide));
  v*=exp(-32.*slide);
  bead(vec3(q.x,y,q.y),vec3(v.x,vy,v.y),size,alpha,false);
}

void tileFan(vec2 landing,vec2 flow,float level,float impact,float r,float force,float alpha,vec3 h){
  float split=.008+.041*h.z,t=impact-split;
  if(t<.0||t>.94)return;
  float phase=tau*source.w;
  float a=(tau*floor(7.*h.y)-phase)/7.;
  a-=(.57*sin(3.*a+phase)+.29*sin(5.*a-phase))/7.;
  a+=.226*(h.x-.5);
  vec2 dir=vec2(cos(a),sin(a));
  vec4 lip=crown(a,split,r,force,true);
  float grain=fract(7.*h.y);
  float size=r*(.068+.153*grain*grain);
  float kick=(.61+1.93*h.x*h.x)*sqrt(force);
  float top=max(.0,lip.z-size*.61);
  float flight=(kick+sqrt(kick*kick+19.62*top))/gravity;
  // Fast, shallow ejections travel further than the large rising beads.
  float range=(.077+.338*h.z)*(.83+.17*force);
  vec2 v=dir*range/max(.14,flight)+.36*flow+vec2(-dir.y,dir.x)*.264*(grain-.5);
  vec2 edge=landing+dir*(lip.x+lip.y);
  if(t>=flight){
    skip(edge+v*flight,v,gravity*flight-kick,t-flight,.81*size,level,alpha,h);
    return;
  }
  vec2 q=edge+v*t;
  float y=level+size+top+t*(kick-4.905*t);
  bead(vec3(q.x,y,q.y),vec3(v.x,kick-gravity*t,v.y),size,alpha*smoothstep(.0,.012,t),false);
}

// On re-entry a resolved bead can reuse its four vertices for a much
// smaller wave. The corners now lie on the water in world space.
void returnWave(vec2 centre,float lane,float age,float size,float alpha){
  if(age<.0||age>.323||size<.005||clearance(centre,lane)<.076+size)return;
  float depth=(largeVP*vec4(centre.x,tide.x,centre.y,1.)).w;
  float coverage=smoothstep(.19,.89,size/pixelWidth(depth));
  if(depth<.06||coverage<.01)return;
  float front=.53*size+age*(.609-.137*age);
  vec2 delta=position.xy*(front+.058),q=centre+delta;
  point=vec3(q.x,poolFacet(q)+.008,q.y);
  axis=vec3(delta.x,clearance(q,lane),delta.y);
  chart=vec2(front,age);
  alpha*=.63*coverage*smoothstep(.0,.023,age)*(1.-smoothstep(.064,.323,age));
  profile=vec4(6.,alpha,.42,source.w);
  gl_Position=largeVP*vec4(point,1.);
}

void main(){
  gl_Position=vec4(3.,3.,1.,1.);
  float kind=position.w;
  if(below>.5&&(kind!=4.||eye.y>tide.x))return;
  float clock=time-source.x+1.68;
  int row=int(floor(clock/cycleSeconds))+1;
  ivec2 cell=ivec2(int(source.z),row);
  vec4 birth=texelFetch(departures,cell,0);
  if(birth.w==0.)return;
  bool deck=onPromenade(birth);
  if(deck&&below>.5)return;
  vec4 flow=texelFetch(departures,cell+ivec2(1,0),0);
  float age=mod(clock,cycleSeconds)-1.68-flow.w;
  if(age<= -1.26||age>2.91||(age<.0&&kind>=2.))return;
  vec4 contact=texelFetch(departures,cell+ivec2(2,0),0);
  float speed=flow.z,r=abs(birth.w),seed=source.w;
  float alpha=smoothstep(.067,.49,tide.y-tide.x);
  float lengthAtBreak=2.67+1.98*seed;
  float duration=contact.x,approach=age-duration;
  if((kind==2.||below>.5)&&approach<-.036)return;
  if((kind==0.&&age>.29&&approach<.05)||(kind==1.&&approach>.056))return;
  if(approach>1.24)return;
  float entry=speed+gravity*duration;
  duration=hitTime(birth,flow,contact,approach,entry);
  float impact=age-duration;
  vec2 landing=birth.xz+flow.xy*duration;
  // The cavity length scales as the fourth root of the impact energy.
  float force=impulse(entry,r);
  if(kind==0.&&impact>.0){
    if(!deck)rebound(landing,flow.xy,impact,force,alpha);
    return;
  }
  // Keep the entire hanging neck in contact with the same distorted
  // ceiling as water.vert. After separation follow the emitting crest
  // briefly, then let the ballistic trajectory dominate.
  float roof=birth.y;
  float release=min(.44,.86*duration);
  if(age<release&&(kind<2.||(kind==4.&&mod(position.z,3.)==0.))){
    if(age<.0||kind==0.)roof=tide.y+.61*swell(birth.xz);
    float lock=kind==0.?1.:1.-smoothstep(.0,release,age);
    vec2 origin=birth.xz+contact.zw*(kind==0.?.0:max(.0,age));
    roof+=lock*(washAt(origin,.0).z+textureLod(oceanField,birth.xz/18.,.0).z);
  }
  float start=roof-r*(lengthAtBreak+3.15);
  vec2 radial=position.xy;
  float u=position.z;
  if(kind==4.){
    if(below<.5&&mod(u,3.)!=.0&&impact<(deck?.008:.024))return;
    vec3 h=scatter(deck?u+float(row)*29.:u);
    if(deck&&mod(u,3.)!=.0){
      tileFan(landing,flow.xy,contact.y,impact,r,force,alpha,h);
      return;
    }
    vec2 dir=vec2(cos(tau*h.y),sin(tau*h.y));
    if(below>.5){
      // The plunging jet takes a pocket of air under the pool skin.
      if(impact<.0||impact>1.17)return;
      float depth=(.12+.32*h.z)*sqrt(force)*(1.-exp(-18.*impact))-.275*impact;
      vec2 q=landing+dir*(.017+.19*impact*h.y);
      q+=flow.xy*(.27*impact)+.016*sin(vec2(17.,21.)*impact+tau*h.yz);
      float fade=alpha*(1.-smoothstep(.59,1.17,impact))*smoothstep(.0,.055,depth);
      bead(vec3(q.x,poolHeight(q)-depth,q.y),vec3(.0,.275,.0),r*(.026+.137*h.x*h.x),fade,true);
    }else if(mod(u,3.)==0.){
      // Start on the moving tail, then integrate linear drag. Fine
      // droplets decelerate faster and lag behind the larger ones.
      float split=.17*h.x*h.x,t=age-split;
      if(t<.0||split>=duration||t>duration+.57)return;
      float drag=.59-.46*h.z;
      float travel=(1.-exp(-drag*t))/drag;
      vec2 v=flow.xy+dir*(.035+(deck?.218:.36)*h.z);
      vec2 q=birth.xz+flow.xy*split+v*travel;
      float vy=speed+gravity*split-.51*h.y;
      float y0=start-(speed+4.905*split)*split+r;
      float y=y0-vy*travel-gravity*(t-travel)/drag;
      float decay=1.-drag*travel;
      float velocity=vy*decay+gravity*travel;
      float size=r*(.09+.251*h.z*h.z);
      float fade=alpha*smoothstep(.0,.057,t);
      if(y<(deck?contact.y:tide.x)+.15){
        float level=deck?contact.y+size:poolFacet(q);
        if(y<=level){
          if(!deck&&h.z<.71)return;
          // Rewind with the local acceleration, then correct the drag
          // trajectory against the water at this satellite's own footprint.
          float depth=level-y;
          float speedAtEntry=sqrt(max(.0,velocity*velocity-2.*depth*(gravity-drag*velocity)));
          float a=max(.0,t-2.*depth/max(.31,velocity+speedAtEntry));
          float run=(1.-exp(-drag*a))/drag;
          vec2 hit=birth.xz+flow.xy*split+v*run;
          float error=y0-vy*run-gravity*(a-run)/drag-(deck?level:poolFacet(hit));
          float dt=error/max(.31,vy*(1.-drag*run)+gravity*run);
          hit+=v*(1.-drag*run)*dt;
          if(deck)skip(hit,v*(1.-drag*run),speedAtEntry,t-a-dt,size*.64,contact.y,alpha,h);
          else returnWave(hit,hit.x,t-a-dt,size,alpha);
          return;
        }
        if(!deck)fade*=smoothstep(.0,.053,y-level)*smoothstep(.076,.127,clearance(q,q.x)-size);
      }
      bead(vec3(q.x,y,q.y),vec3(v.x*decay,-velocity,v.y*decay),size,fade,false);
    }else if(u==2.){
      // The tip pinches off just before the central jet reaches its apex.
      float t=impact-(.052+.41*(.226+.133*force));
      if(t<.0||t>.76)return;
      float kick=(.61+.82*h.y)*sqrt(force);
      float top=.965*(.032+.188*force)-.011;
      float y=top+t*(kick-4.905*t);
      vec2 v=.234*flow.xy+.22*dir;
      vec2 tip=landing+.071*flow.xy;
      if(y<=.0){
        float flight=(kick+sqrt(kick*kick+19.62*top))/gravity;
        returnWave(tip+flight*v,landing.x,t-flight,.276*r,alpha);
        return;
      }
      vec2 q=tip+t*v;
      float fade=alpha*smoothstep(.0,.045,t)*smoothstep(.0,.024,y);
      fade*=smoothstep(.03,.143,tide.y-tide.x-y)*smoothstep(.071,.151,clearance(q,landing.x)-.276*r);
      bead(vec3(q.x,poolFacet(landing)+y,q.y),vec3(v.x,kick-gravity*t,v.y),.276*r,fade,false);
    }else{
      // The teeth of the crown release divergent, ballistic splinters.
      float split=.024+.076*h.z,t=impact-split;
      if(t<.0||t>1.08)return;
      float a=tau*(floor(7.*h.y)-seed)/7.;
      a+=.19*(h.x-.5)-.061*sin(3.*a);
      vec4 lip=crown(a,split,r,force,false);
      dir=vec2(cos(a),sin(a));
      float kick=(.88+1.95*h.x)*sqrt(force);
      float y=lip.z-.012+t*(kick-4.905*t);
      float grain=fract(7.*h.y);
      vec2 v=dir*(.57+1.64*h.z)*sqrt(force)+flow.xy+vec2(-dir.y,dir.x)*.54*(grain-.5);
      vec2 edge=landing+dir*(lip.x+lip.y);
      float size=r*(.062+.151*grain*grain);
      if(y<.0){
        if(grain<.81)return;
        float flight=(kick+sqrt(max(.0,kick*kick+19.62*(lip.z-.012))))/gravity;
        returnWave(edge+v*flight,landing.x,t-flight,size,alpha);
        return;
      }
      vec2 q=edge+v*t;
      float fade=alpha*smoothstep(.0,.016,t)*smoothstep(.0,.026,y);
      fade*=smoothstep(.0,.1,tide.y-tide.x-y)*smoothstep(.071,.151,clearance(q,landing.x)-size);
      bead(vec3(q.x,poolFacet(q)+y,q.y),vec3(v.x,kick-gravity*t,v.y),size,fade,false);
    }
    return;
  }
  if(kind<2.){
    if(impact>(deck?.021:.008)||(kind==0.&&age>.29))return;
    float grown=smoothstep(-1.26,-.27,age),strain=smoothstep(-.46,.0,age);
    float throat=(.354+.144*seed)*(1.-smoothstep(-.29,.0,age));
    float neck=mix(.93,lengthAtBreak,strain);
    float a=r*grown;
    float width,dr,down,y;
    vec2 centre=birth.xz;
    if(kind==0.){
      float retreat=1.-smoothstep(.0,min(.29,.84*duration),age);
      float root=1.-u;
      width=a*(throat+2.64*root*root)*retreat;
      y=roof+.071*root*root-a*neck*u*retreat;
      dr=-5.28*root*a*retreat;
      down=.142*root+a*neck*retreat;
      alpha*=retreat;
    }else{
      float flight=max(.0,age),hang=1.-smoothstep(.0,.214,age);
      float wobble=sin(flight*32.)*.119*exp(-2.41*flight);
      float height=1.+.29*strain*hang+wobble;
      float tip=(.67+1.19*strain)*hang;
      float c=cos(3.141593*u),s=max(.0,sin(3.141593*u)),top=max(c,.0);
      float taper=.54*hang;
      width=a*(s*(1.-taper*top*top-.46*wobble)+throat*top*top*top);
      dr=c*(1.-taper*top*top-.46*wobble)+2.*s*s*top*taper-3.*throat*s*top*top;
      down=s*(height+4.*tip*top*top*top);
      float offset=neck+1.67+1.48*strain;
      y=roof-a*offset-flight*(speed+4.905*flight)+a*(height*c+tip*top*top*top*top);
      centre+=flow.xy*flight;
      if(deck&&impact>.0){
        // Flatten the incoming bead against the hard mosaic as the
        // swelling rim takes up its volume. The lower pole stays fixed.
        float press=1.-exp(-entry*impact/(1.74*r));
        float stretch=1.+1.06*press;
        width*=stretch;dr*=stretch;
        down*=1.-.953*press;
        y=contact.y+a*height*(1.-.953*press)*(1.+c);
        alpha*=1.-smoothstep(.0,.021,impact);
      }
    }
    vec2 q=centre+width*radial;
    point=vec3(q.x,y,q.y);
    axis=normalize(vec3(radial.x*down,dr-.000001,radial.y*down));
    alpha*=smoothstep(.0,.32,grown);
    chart=vec2(u,seed);
  }else{
    if(impact<.0||impact>1.24)return;
    float t=impact;
    float life=rimLife(force,deck);
    if(t>life)return;
    float a=atan(radial.y,radial.x);
    vec4 lip=crown(a,t,r,force,deck);
    float s=u*(2.-u);
    float shape=u*u*(1.72-.72*u);
    float radius=lip.x+lip.y*shape;
    vec2 q=landing+radial*radius;
    float foot=contact.y-.0008,head=contact.y+lip.z;
    if(!deck){
      foot=poolFacet(q)+textureLod(impacts,.5+q/vec2(20.04,50.04),.0).z-.008;
      head=poolFacet(landing)+lip.z;
    }
    float y=mix(foot,head,s);
    point=vec3(q.x,y,q.y);
    // Evaluate the derivatives around the rim, including its sideways
    // motion. A flat radial normal would make each finger a triangular fin.
    vec4 flank=crown(a+.018,t,r,force,deck)-crown(a-.018,t,r,force,deck);
    float dr=lip.y*u*(3.44-2.16*u);
    float dy=max(.00001,2.*(1.-u)*(lip.z+(deck?.0008:.008)));
    float twist=(s*flank.z*dr-(flank.x+shape*flank.y)*dy)/max(.0001,.036*radius);
    vec2 n=radial*dy+vec2(-radial.y,radial.x)*twist;
    axis=normalize(vec3(n.x,-dr,n.y));
    alpha*=smoothstep(.0,.018,t)*(1.-smoothstep(.38*life,life,t));
    if(deck)alpha*=1.-smoothstep(.35,.91,t/life)*(1.-lip.w*lip.w);
    else alpha*=smoothstep(.055,.105,clearance(q,landing.x));
    chart=vec2(u,lip.w);
  }
  gl_Position=largeVP*vec4(point,1.);
  profile=vec4(kind,alpha,r/pixelWidth(gl_Position.w),seed);
}
`,To=`precision highp float;
precision highp int;
in vec3 point,axis;
in vec2 chart;
flat in vec4 profile;
out vec4 result;
uniform sampler2D opaqueColor,opaqueDepth,planar;
uniform mat4 largeVP,largeInv,reflectionVP;
uniform float hasMirror;
uniform vec4 beam;
#include <ocean>
#include <sun>

vec3 horizon(vec3 ray){
  vec3 water=seaDye()*mix(1.46,.74,smoothstep(-.1,.19,ray.y));
  float band=1.-smoothstep(.007,.29,abs(ray.y));
  return mix(water,skyColor(ray)*(.63-.39*eclipse),band);
}

// Trace the two interfaces of a bead. Use the opaque pass for the little
// inverted image of the bath and the analytic sea for off-screen rays.
vec3 throughDrop(vec3 p,vec3 v,vec3 n){
  vec3 chord=refract(-v,n,.75019);
  vec3 exitNormal=2.*dot(n,chord)*chord-n;
  vec3 ray=refract(chord,exitNormal,1.333);
  vec3 tint=horizon(ray);
  float floorY=p.x< -10.3?-.002:tide.x;
  vec3 bounds=mix(vec3(-17.8,floorY,-29.),vec3(17.3,tide.y,28.6),step(vec3(.0),ray));
  vec3 travel=abs(bounds-p)/max(abs(ray),vec3(.0001));
  float reach=min(travel.x,min(travel.y,travel.z));
  vec4 projected=largeVP*vec4(p+ray*reach,1.);
  if(projected.w<=.01)return tint;
  vec2 q=.5+.5*projected.xy/projected.w;
  float edge=max(abs(q.x-.5),abs(q.y-.5));
  if(edge>=.5)return tint;
  float depth=textureLod(opaqueDepth,q,0.).x;
  vec4 hit=largeInv*vec4(q*2.-1.,depth*2.-1.,1.);
  vec3 wall=hit.xyz/max(.000001,hit.w);
  float along=dot(wall-p,ray);
  if(along<.0||depth>=.999999||wall.y>tide.y+.12)return tint;
  if(p.x< -10.3&&wall.y<floorY-.001)return tint;
  float distanceToRay=length(wall-p-ray*along);
  float visibility=(1.-smoothstep(.413,.5,edge))*(1.-smoothstep(.43,2.31,distanceToRay));
  vec3 image=min(vec3(6.),textureLod(opaqueColor,q,0.).rgb);
  return mix(tint,image,visibility*exp(-.51*max(.0,tide.x-wall.y)));
}

// The main waves live in the basin solver. Only very small daughter
// droplets draw individual capillary crests below the field spacing.
vec4 returnWave(vec3 v,float alpha){
  float len=length(axis.xz);
  vec2 dir=axis.xz/max(.0001,len);
  float x=len-chart.x;
  float width=.009+.012*chart.y+.33*fwidth(x);
  float q=x/width;
  float crest=q*exp(-.5*q*q);
  alpha*=smoothstep(.067,.119,axis.y)*abs(crest)*(.009/width);
  if(alpha<.006)discard;
  vec2 slope=textureLod(poolField,point.xz/5.75,.0).xy-.22*crest*dir;
  vec3 n=normalize(vec3(-slope.x,1.,-slope.y));
  vec3 ray=reflect(-v,n);
  float shine=max(.0,dot(ray,sunDir));
  vec3 color=horizon(ray)+sunRadiance()*sunlight(point,n)*pow(shine,700.);
  return vec4(color,alpha);
}

void main(){
  float kind=profile.x,alpha=profile.y,pixels=profile.z;
  vec3 v=normalize(eye-point);
  alpha*=smoothstep(.08,.27,length(eye-point));
  if(kind==6.){
    result=returnWave(v,alpha);
    return;
  }
  bool fine=kind>=4.,bubble=kind==5.;
  vec3 n=axis;
  float radial=0.;
  if(fine){
    radial=dot(chart,chart);
    if(radial>=1.)discard;
    float z=sqrt(max(.0,1.-radial));
    n=axis*chart.x+cross(v,axis)*(chart.y*profile.w)+v*z;
    alpha*=1.-smoothstep(mix(.08,.87,smoothstep(.6,3.,pixels)),1.,radial);
  }else if(kind==2.){
    if(dot(n,v)<.0)n=-n;
    n+=.092*vec3(sin(122.*point.z+time*8.),cos(94.*(point.x+point.y)),cos(111.*point.x-time*7.));
    alpha*=smoothstep(.0,.189,chart.x);
  }else{
    if(dot(n,v)<.0)discard;
    if(kind==0.)alpha*=smoothstep(.0,.46,chart.x);
  }
  if(alpha<.001)discard;
  n=normalize(n);
  float nv=clamp(dot(n,v),.0,1.);
  float rim=pow(1.-nv,2.86);
  vec3 ray=reflect(-v,n);
  float key=sunlight(point,n);
  vec3 sun=sunRadiance()*key;
  float spec=pow(max(.0,dot(ray,sunDir)),193.);
  float moon=pow(max(.0,dot(ray,normalize(vec3(-.72,.274,-.607)))),92.);
  vec3 silver=vec3(.49,.81,.94);
  vec3 sparkle=sun*(1.71*spec+.036*rim)+silver*moon*(.39+2.7*night);
  // The pool projectors reflect in the lower arc, warm changing-room
  // lamps in the opposite quadrant. Retain their shape on close drops.
  vec3 lamp=vec3(point.x<0.?-10.:10.,-1.27,clamp(round((point.z+22.)/6.28),.0,7.)*6.28-22.)-point;
  vec3 wall=vec3(16.99,2.426,1.017+4.*round((point.z-1.017)*.25))-point;
  float cyan=pow(max(.0,dot(ray,normalize(lamp))),39.)*57./(7.+dot(lamp,lamp));
  float amber=pow(max(.0,dot(ray,normalize(wall))),64.)*109./(13.+dot(wall,wall));
  sparkle+=vec3(.39,.97,1.)*cyan+vec3(1.,.51,.17)*lamps*amber;
  float torch=beam.w*smoothstep(.764,.955,dot(-v,beam.xyz));
  sparkle+=vec3(11.,9.7,7.6)*torch*pow(nv,73.)/(.25+dot(eye-point,eye-point));
  float resolved=smoothstep(.59,2.84,pixels);
  vec3 pin=vec3(.23,.44,.47)*(1.-.51*night)+sun*(.048+.073*rim)+silver*.061*torch;
  vec3 color;
  if(bubble){
    // At the critical angle the clear centre turns into a silver ring.
    float softness=clamp(.65/max(1.,pixels),.034,.23);
    float critical=smoothstep(.563-softness,.563+softness,radial);
    float edge=1.-smoothstep(.0,softness,abs(radial-.563));
    float high=smoothstep(-.4,.74,ray.y);
    float window=pow(max(.0,dot(ray,normalize(vec3(-.2,.92,-.42)))),15.);
    vec3 floorLight=seaDye()*vec3(.11,.29,.43);
    vec3 skyLight=seaDye()*1.41+silver*(.29+1.67*window);
    color=mix(floorLight,skyLight,high)+silver*.24*edge+sparkle;
    alpha*=mix(.39,.096+.62*critical+.17*edge,resolved);
    pin+=silver*(.10+.24*high);
  }else{
    vec3 inside=seaDye();
    if(point.x< -10.3&&point.y<.46){
      // The hard glaze terminates transmission. Retain the local colour of
      // the mosaic in the thin film, with a silver edge where it tears.
      vec2 uv=gl_FragCoord.xy/vec2(textureSize(opaqueColor,0));
      vec3 tile=min(vec3(3.),textureLod(opaqueColor,uv,.0).rgb);
      inside=mix(tile,inside,.17);
      pin+=silver*(.081+.187*rim)*(1.-.77*night);
    }else if(pixels>1.87)inside=mix(inside,throughDrop(point,v,n),smoothstep(1.87,3.8,pixels));
    color=mix(inside,horizon(ray),.048+.85*rim)+sparkle;
    color+=silver*.183*rim;
    alpha*=.63+.32*rim;
    if(kind==2.){
      float lip=smoothstep(.8,1.,chart.x);
      float streak=.5+.5*sin(point.y*133.+time*14.+point.x*33.-point.z*21.);
      vec3 cold=vec3(.69,.85,.904)*(1.-night*.89)*(1.-.81*eclipse);
      color=mix(color,cold*(.31+.69*key),.12*streak+.31*lip);
      alpha*=.32+.41*lip+.26*rim+.14*streak;
    }
  }
  result=vec4(clamp(mix(pin,color,resolved),vec3(.0),vec3(26.)),alpha);
}
`;function Ao(t){const a=new Me,r=[],e=[];function n(c,s,m){for(let h=0;h<=m;h++)for(let p=0;p<s;p++){const g=p*Mt/s,v=r.length/4,u=v+(p===s-1?1-s:1);r.push(Math.cos(g),Math.sin(g),h/m,c),h<m&&e.push(v,u,v+s,v+s,u,u+s)}}const i=t?8:13;n(0,i,t?7:12),n(1,i,t?7:11),n(2,t?32:72,t?4:6);const o=t?13:27,f=e.length;for(let c=0;c<o;c++){const s=r.length/4;for(const m of[-1,1])for(const h of[-1,1])r.push(h,m,c,4);e.push(s,s+1,s+2,s+2,s+1,s+3)}return a.setIndex(e),a.setAttribute("position",new Be(r,4)),{geometry:a,beads:f}}function Co(t,a,r,e){const{source:n,count:i,data:o,rows:f,period:c}=e,{geometry:s,beads:m}=Ao(a),h=Lo(e),p=new Se(h.slots,4);a||p.setUsage(qt),s.setAttribute("source",p),s.instanceCount=i;const g=new it(o,3*i,f,ta,na);g.name="Le Grand Large · gouttes",g.needsUpdate=!0;const v={...t,departures:b(g),cycleSeconds:b(c),poolSegments:b(a?72:164)},u=a?16:32,w=re(20*u,50*u);w.texture.name="Le Grand Large · ondes de choc";const z=new Me;z.setAttribute("position",new Be([-1,-1,0,1,-1,0,-1,1,0,1,1,0],3)),z.setAttribute("source",new Se(n,4)),z.instanceCount=s.instanceCount,z.setIndex([0,1,2,2,1,3]);const q=X(r(Fo),r(So),v,{side:Y,transparent:!0,depthTest:!1,depthWrite:!1,forceSinglePass:!0,blending:Ie,blendSrc:ge,blendDst:ge,blendEquation:un});q.name="Le Grand Large · sillons dans le bassin";const k=new K(z,q),x=new gn,L=new Tt;k.frustumCulled=!1,t.impacts=b(w.texture);function P(M,U){if(!a){h.select(t.time.value,U)&&(p.needsUpdate=!0),s.instanceCount=h.length;const E=U&&t.below.value>.5;s.setDrawRange(E?m:0,E?s.index.count-m:1/0)}const N=M.getClearAlpha();M.getClearColor(L);try{M.setClearColor(0,0),M.setRenderTarget(w),M.render(k,x)}finally{M.setClearColor(L,N)}return h.impacts}const R=X(r(Mo),r(To),{...v,impacts:t.impacts},{transparent:!0,depthWrite:!1,forceSinglePass:!0,side:Y,blending:Ie,blendSrc:yn,blendDst:Ct,blendSrcAlpha:At,blendDstAlpha:ge});R.name="Le Grand Large · pluie inversée",R.addEventListener("dispose",()=>g.dispose());const _=new K(s,R);return _.frustumCulled=!1,{mesh:_,draw:P,pass:[w,[k]],dispose(){w.dispose(),z.dispose(),q.dispose()}}}const Po=`#ifndef FISH_FRAGMENT
uniform vec4 ship,visitor;
uniform float stern;
uniform vec4 fleet[4];
uniform sampler2D streamField;

// Each school follows a banked turn. Its front and tail arrive at the bend
// at different times, so the turn travels down the length of the school.
void swimSchool(inout vec3 p,inout vec3 n,int member,float time,vec4 tide){
  vec3 slot=floor(p+.5);
  p=(p-slot)*1.25;
  vec3 id=fract(slot*vec3(.1437,.0571,.6123)+slot.yzx*vec3(.731,.276,.387));
  slot/=108.;
  // Channel coordinates and turning radii, phase at the diving platform,
  // turn rate, height above the lower interface in calm and rough weather.
  vec4 path,swim;
  if(member==20){path=vec4(-1.,-23.4,10.4,6.1);swim=vec4(1.49,.157,3.36,6.79);}
  else if(member==21){path=vec4(-25.8,-28.3,7.8,5.8);swim=vec4(-.86,-.173,4.6,7.09);}
  else if(member==22){path=vec4(-4.,23.4,7.6,6.4);swim=vec4(-1.41,.198,3.8,6.71);}
  else if(member==23){path=vec4(-19.5,1.3,6.1,5.1);swim=vec4(2.94,-.204,7.2,6.99);}
  else if(member==24){path=vec4(-6.9,-42.5,7.9,6.1);swim=vec4(-1.6,.161,3.94,6.58);}
  else if(member==25){path=vec4(-36.4,4.4,7.5,5.7);swim=vec4(2.37,-.154,3.16,6.54);}
  else{path=vec4(10.98,-10.66,6.2,5.96);swim=vec4(2.4,-.166,6.45,4.94);}
  vec2 drift=vec2(0.);
  if(member==26){
    // Ride the current alongside the rudder, then peel off at the bridge.
    // Even the innermost arc stays aft of the screw and below the counter.
    float r=stern+48.,d=max(0.,4.-abs(r));
    path.x+=max(-48.,stern)+d*d*.0625;
    // The wake supplies most of the forward motion.
    drift.x=-.26*clamp(.5+.125*r,0.,1.);
  }else{
    // Sweep the entire school clear before the bow arrives. Return across
    // the channel only once the stern, including its rudder, is past.
    float s=stern-path.x;
    float clear=max(s-146.,-11.-s)-path.z-2.;
    float avoid=sign(path.y)*max(0.,17.4+path.w-abs(path.y));
    float t=clamp(clear/24.,0.,1.);
    path.y+=avoid*(1.-t*t*(3.-2.*t));
    drift.y=.28*sign(s)*avoid*t*(1.-t);
  }
  float phase=6.283185*id.x;
  float beat=phase+time*(1.12+.41*id.y);
  float pulse=.32*time+swim.x+slot.x*.88;
  float a=swim.x+swim.y*(time-155.)+slot.x*1.24+.16*sin(pulse)+.011*sin(beat);
  vec2 radial=vec2(cos(a),sin(a));
  float wave=.62*time+swim.x-1.57*slot.x;
  vec2 radii=path.zw+1.58*slot.z+.214*sin(wave)+.066*cos(beat);
  vec2 q=path.xy+radii*radial;
  vec2 speed=radii*vec2(-radial.y,radial.x)*(swim.y+.0512*cos(pulse));
  speed+=radial*(.133*cos(wave)-.089*sin(beat));
  // The flow carries them too. Limit the yaw induced by a countercurrent
  // so a near cancellation cannot flip an entire fish end over end.
  speed+=drift*min(1.,.61*length(speed)/max(.001,length(drift)));
  float climb=.414*time+swim.x+slot.x*2.7;
  float height=mix(swim.z,swim.w,weather)+1.16*slot.y+.42*sin(climb)+.057*sin(beat);
  float dy=.174*cos(climb)+.074*cos(beat);
  mat2 channel=mat2(ship.zw,vec2(-ship.w,ship.z));
  vec2 xz=ship.xy+channel*q;
  vec2 velocity=channel*speed;
  // Read the same Kelvin arms and aerated propeller race as the underside
  // of the sea. Sample at the fish's centre, keeping its entire body together.
  vec4 swell=textureLod(streamField,xz/156.+.5,1.7);
  float wash=clamp(.65*abs(swell.z)+.49*max(.0,swell.w),.0,1.);
  float lift=.0,pitch=.0,flare=.0;
  vec2 veer=vec2(0.),slip=vec2(0.);
  if(time<224.)for(int i=1;i<4;i++){
    // Tug, launch, speedboat. Local +Z points into the wake. Each hull
    // includes its heel, rudder, pitching clearance and swimmer deflection.
    vec4 boat=fleet[i];
    vec2 sideAxis=vec2(boat.w,-boat.z);
    vec2 delta=xz-boat.xy;
    float along=dot(delta,boat.zw),across=dot(delta,sideAxis);
    vec4 hull=i==1?vec4(14.8,6.1,9.7,9.76):i==2?vec4(8.6,3.92,7.95,4.96):vec4(5.5,2.91,4.94,3.355);
    float lead=i==1?16.:i==2?19.:24.;
    if(abs(along)>hull.x+lead+9.||abs(across)>hull.y+8.)continue;
    float approach=smoothstep(-hull.x-lead,-hull.x,along);
    float release=smoothstep(hull.x,hull.x+lead,along);
    float shield=approach-release;
    float bow=4.*approach*(1.-approach),tail=4.*release*(1.-release);
    float side=across*inversesqrt(across*across+5.);
    float flank=1.-smoothstep(hull.y,hull.y+7.,abs(across));
    float climbOver=1.-smoothstep(hull.y,hull.y+6.6,abs(across));
    // The middle of the school rises over the vessel. Its two skirts
    // sweep along the gunwales and curl back in behind the propeller.
    lift=max(lift,shield*climbOver*max(.0,hull.z-.68*(height-.89*slot.y)));
    pitch+=climbOver*(bow-.84*tail);
    slip+=sideAxis*side*flank*shield*1.79;
    veer+=sideAxis*side*flank*(bow-.93*tail);
    float prop=along-hull.w;
    float race=smoothstep(-2.,2.,prop)*(1.-smoothstep(4.,lead+8.,prop));
    wash=max(wash,race*(1.-smoothstep(1.2,hull.y+3.1,abs(across))));
    flare=max(flare,flank*bow);
  }
  float surge=max(flare,wash);
  float swirl=sin(3.21*time+slot.x*2.7+slot.z*1.72+.57*phase);
  xz+=slip;
  float y=tide.y+height+lift+.18*wash*swirl+.12*clamp(swell.z,-1.,1.);
  dy+=clamp(pitch,-1.,1.)*.91+.31*wash*swirl;
  // A diver parts the shoal. Use the actual swimmer for mirror views too.
  vec2 away=xz-visitor.xz;
  float d=length(vec3(away,max(0.,abs(y-visitor.y-.9)-.65)));
  float startle=visitor.w*(1.-smoothstep(.24,2.52,d));
  vec2 escape=away/max(.12,length(away));
  xz+=1.17*startle*escape;
  vec2 port=vec2(-velocity.y,velocity.x);
  velocity+=port*dot(normalize(port),1.35*veer+1.6*startle*escape);
  vec3 forward=normalize(vec3(velocity.x,dy,velocity.y));
  vec3 side=normalize(vec3(-forward.z,.0,forward.x));
  float bank=.32*sign(swim.y)+.29*sin(wave)+.147*sin(beat)+.44*startle+.62*surge*swirl;
  vec3 up=normalize(cross(side,forward)+bank*side);
  mat3 frameFish=mat3(forward,up,cross(forward,up));

  // A travelling flexure, stiff at the skull with most of the excursion
  // at the fork. Apply the inverse transpose of the bend to the normals.
  float u=.5-p.x;
  float stroke=time*(9.7+5.33*id.z)+phase-6.64*u+.64*sin(beat)+1.17*surge*swirl;
  float kick=.096+.037*max(surge,startle);
  float flex=kick*u*u*u+.003;
  float slope=6.64*flex*cos(stroke)-3.*kick*u*u*sin(stroke);
  p.y+=max(0.,abs(p.z)-.055)*.29*sin(beat*2.1);
  p.z+=flex*sin(stroke);
  p.x+=.021*u*u*u*u;
  n.x=(n.x-slope*n.z)/(1.-.084*u*u*u);
  float lengthFish=member==20?1.46:member==26?1.35:member==22?1.19:member==21?1.07:member==24?.74:.83;
  float size=lengthFish*(.79+.41*id.y);
  p=vec3(xz.x,y,xz.y)+frameFish*(p*size);
  n=frameFish*normalize(n);
}
// Stretch a spiral into a travelling ribbon, rather than translating a
// rigid school. The analytic path tangent keeps the noses aligned during
// each turn. The three eddies flank the jump, the tug and the light.
void baitFish(inout vec3 p,inout vec3 n,int member,float time,vec4 tide){
  vec3 slot=floor(p+.5);
  p=(p-slot)*1.25;
  vec3 id=fract(slot*vec3(.3629,.5729,.2347)+slot.zxy*vec3(.2374,.7934,.3779));
  vec3 s=vec3(slot.x/53.,slot.y/7.-1.,slot.z/3.5-1.)+(id-.5)*vec3(.009,.109,.126);
  vec2 origin=member==27?vec2(-.37,5.04):member==28?vec2(-12.4,-15.73):vec2(-26.88,-41.24);
  vec2 extent=member==27?vec2(4.31,3.54):member==28?vec2(7.21,3.04):vec2(5.43,4.1);
  float rate=member==27?.321:member==28?-.244:.289;
  float drift=time-272.;
  float phase=drift*rate;
  float a=phase+6.283185*(s.x+.039*id.z)+.471*s.y;
  a+=.54*sin(a-.53*phase+2.7*s.y)+.062*sin(1.71*a-.43*drift);
  float fold=a*2.+.41*phase;
  float radial=1.03+.167*s.z-.29*s.y*s.y+.09*sin(fold+.61*s.y);
  vec2 orbit=vec2(cos(a),sin(a));
  vec2 xz=origin+extent*orbit*radial;
  xz+=vec2(1.91*sin(.58*phase),.83*cos(.73*phase));
  vec2 tangent=rate*radial*extent*vec2(-orbit.y,orbit.x);
  float lift=.0;
  if(time<224.&&member==28){
    vec2 tug=xz-fleet[1].xy;
    lift=(1.-smoothstep(12.,23.,abs(tug.x)))*(1.-smoothstep(3.,7.,abs(tug.y)));
  }
  float depth=member==27?8.23:member==28?9.27:6.62;
  float crest=a+.39*phase+1.6*s.z;
  float y=tide.y+depth+1.896*s.y+.844*sin(crest)+.374*cos(fold)+.178*sin(.818*time+id.y*6.28);
  y=mix(y,max(24.36+.719*s.y,y),lift);
  if(time<224.&&member!=29){
    vec2 launch=xz-fleet[2].xy;
    float height=(1.-smoothstep(8.,17.,abs(launch.x)))*(1.-smoothstep(2.87,6.42,abs(launch.y)));
    y=mix(y,max(21.83+.618*s.y,y),height);
  }
  float rise=rate*(.917*cos(crest)-.624*sin(fold));
  vec3 center=vec3(xz.x,y,xz.y);
  vec3 delta=center-(visitor.xyz+vec3(.0,1.08,.0));
  float reach=length(delta);
  vec3 escape=delta/max(.11,reach);
  float panic=visitor.w*(1.-smoothstep(.26,2.38,reach));
  center+=escape*(1.71*panic);
  vec3 heading=normalize(vec3(tangent.x,rise,tangent.y)+escape*panic*1.12);
  vec3 side=normalize(vec3(-heading.z,.0001,heading.x));
  float roll=.32*sign(rate)+.21*sin(fold)+.247*cos(.79*time+id.z*6.28)+.53*panic;
  vec3 up=normalize(cross(side,heading)+roll*side);
  mat3 basis=mat3(heading,up,cross(heading,up));
  float tail=.5-p.x,beat=time*(15.+4.*id.y)+6.28*id.x-6.1*tail+1.38*panic;
  float kick=.108+.049*panic;
  float flex=.006+kick*tail*tail*tail;
  p.z+=flex*sin(beat);
  n.x-=(6.1*flex*cos(beat)-3.*kick*tail*tail*sin(beat))*n.z;
  float size=(member==27?.326:member==28?.405:.383)*(.78+.46*id.x);
  p=center+basis*(p*size);
  n=normalize(basis*n);
}
#else
// Thin guanine layers reflect the sky in a narrow silver band. The darker
// back, gill cover and lateral stripe remain legible as the fish banks.
vec3 silverFish(vec3 p,vec3 n,vec3 v,vec2 st,vec3 rgb){
  vec2 uv=vec2(st.x,(st.y-.38)/3.);
  float x=uv.x,y=uv.y;
  float aa=clamp(length(fwidth(uv))*.42,.0004,.065);
  float detail=1.-smoothstep(.004,.033,aa);
  float flash=1.;
  float band=.0;
  if(st.y>.74){
    float rays=.5+.5*cos(st.x*84.);
    rgb*=mix(vec3(.084,.155,.16),vec3(.303,.424,.393),rays*detail+.22);
    flash=.12;
  }else{
    float bar=sin(146.*x+1.67*sin(y*120.+x*14.)+.62*sin(x*47.))*smoothstep(.162,.239,x);
    float back=smoothstep(.011-aa,.055+aa,y+.0052*bar*detail);
    float belly=1.-smoothstep(-.074-aa,-.012+aa,y);
    vec3 blue=mix(vec3(.013,.052,.086),vec3(.017,.212,.229),.54+.43*bar*detail);
    rgb*=mix(mix(vec3(.689,.803,.887),vec3(.922,.909,.79),belly),blue,back);
    float flank=smoothstep(.18,.24,x)*(1.-smoothstep(.71,.804,x));
    float stripe=y-.016+.019*x-.007*sin(6.7*x);
    band=(1.-smoothstep(.006,.029+aa*.39,abs(stripe+.011)))*flank;
    float lateral=1.-smoothstep(.001,.004+aa,abs(stripe));
    float bright=1.-smoothstep(.001,.006+aa,abs(stripe+.006));
    rgb*=1.+flank*detail*(bright*.42-lateral*.758);
    // Rows of overlapping scale edges break up the mirror highlight.
    vec2 scale=uv*vec2(61.,78.);
    scale.x+=.5*mod(floor(scale.y),2.);
    float glint=hash21(floor(scale));
    vec2 tile=fract(scale)-.5;
    float rim=smoothstep(.28,.49,length(tile*vec2(.86,1.)));
    float fine=flank*(1.-smoothstep(.001,.01,aa));
    flash*=1.+fine*((glint-.5)*.8-.37*rim);
    rgb*=1.+fine*(.17*glint-.163*rim);
    float gill=abs(x-.207+9.*(y+.013)*(y+.013));
    float jaw=abs(y+.004+.097*x);
    float line=min(gill,max(jaw,x-.095));
    rgb*=1.-.756*detail*(1.-smoothstep(.001,.004+aa,line));
    vec2 iris=uv-vec2(.106,.016);
    float radius=length(iris);
    float eyeMask=(1.-smoothstep(.022-aa,.024+aa,radius))*detail;
    vec3 irisColor=mix(vec3(.994,.801,.517),vec3(.183,.366,.363),smoothstep(-.013,.018,iris.y));
    vec3 eyeColor=mix(vec3(.002,.006,.008),irisColor,
      smoothstep(.01,.014,radius)*(1.-smoothstep(.017,.021,radius)));
    eyeColor+=vec3(2.19)*(1.-smoothstep(.002,.005+aa,length(iris+vec2(.004,-.006))));
    rgb=mix(rgb,eyeColor,eyeMask);
    flash*=1.-eyeMask;
  }
  vec3 r=reflect(-v,n);
  float caustic=textureLod(oceanField,(p.xz+.31*p.y)/18.,1.).w;
  float silver=pow(max(.0,dot(r,normalize(vec3(-.43,.67,-.56)))),28.);
  float gold=pow(max(.0,dot(r,normalize(vec3(-.57,-.39,-.72)))),69.);
  float sheen=pow(max(0.,1.-abs(r.y+.24)),6.);
  // From the deck the ocean is a backlight. Preserve the silhouette of
  // the belly and the fork while a broad stripe reflects the bright horizon.
  float belowSea=1.-smoothstep(-.25,.25,eye.y-tide.y);
  float silhouette=belowSea*smoothstep(.04,.31,-v.y);
  vec3 fill=vec3(.174,.273,.329)+vec3(.189,.278,.26)*max(.0,n.y);
  vec3 gleam=vec3(.731,1.03,1.12)*(3.92*silver+.64*sheen)+vec3(6.6,4.8,2.67)*gold;
  fill*=1.-.84*silhouette;
  gleam*=1.-.64*silhouette;
  gleam+=vec3(.245,.394,.43)*band*(.39+1.6*sheen);
  float daylight=(1.-night)*(.27+.73*blockade(p));
  vec3 light=vec3(.046,.124,.173)+vec3(.98,.94,.819)*daylight;
  vec3 col=(rgb*fill+flash*gleam)*light*(.49+.5*caustic);
  if(member>=27){
    vec3 incoming=sunInWater();
    float shadow=keelShade(p.xz+(tide.z-p.y)*incoming.xz/incoming.y);
    float bright=pow(max(.0,dot(r,incoming)),42.);
    col*=.36+.56*shadow;
    col+=flash*shadow*(.17+.77*caustic)*mix(vec3(1.2,1.77,1.98),vec3(.066,.261,.437),night)
      *(.031+.78*bright+.17*band)*(1.-.81*eclipse);
    col*=.39+.61*smoothstep(-.44,.42,n.y);
  }
  if(beam.w>.5){
    vec3 ray=eye-p;
    float torch=smoothstep(.764,.955,dot(-v,beam.xyz));
    col+=torch*(rgb+.97*flash*pow(max(0.,dot(n,v)),9.))*vec3(3.21,3.4,2.48)/(.41+dot(ray,ray));
  }
  return clamp(col,vec3(.0),vec3(14.));
}
#endif
`,ze=1536;async function Do(t){const a=await fetch(new URL(""+new URL("surf-JxQWML1E.bin",import.meta.url).href,import.meta.url),{signal:t}),r=new Uint8Array(await jt(a,"Le Grand Large foreshore"));if(rt(t),r.length!==2*ze*ze)throw Error("Incorrect foreshore chart size");const e=new it(r,ze,ze,aa);return e.name="Le Grand Large · laisse de mer",e.minFilter=e.magFilter=st,e.onUpdate=n=>{n.image={width:ze,height:ze},n.onUpdate=null},e.needsUpdate=!0,e}async function jo(t){const[a,r,e]=cn,n=a*r*4,i=new Uint8Array(n*e);async function o(c,s,m){const h=await fetch(c,{signal:t}),p=await jt(h,"Le Grand Large irradiance");if(rt(t),p.byteLength!==64+n*fe(s))throw Error("Invalid Le Grand Large light volume");i.set(new Uint8Array(p,64),n*m)}await Promise.all([o(new URL(""+new URL("irradiance-xIqVndrl.bin",import.meta.url).href,import.meta.url),Fe,0),o(new URL(""+new URL("coast-DL_A_87P.bin",import.meta.url).href,import.meta.url),Ue,fe(Fe)),o(new URL(""+new URL("fleet-DTEOVmfI.bin",import.meta.url).href,import.meta.url),Vt,fe(Fe)+fe(Ue))]);const f=new oa(i,...cn);return f.name="Le Grand Large · lumière indirecte",f.magFilter=f.minFilter=st,f.onUpdate=c=>{const{width:s,height:m,depth:h}=c.image;c.image={width:s,height:m,depth:h},c.onUpdate=null},f.needsUpdate=!0,f}async function Ro(t){const a=await fetch(new URL(""+new URL("contacts-D7btoGj4.bin",import.meta.url).href,import.meta.url),{signal:t}),r=new Uint8Array(await jt(a,"Le Grand Large contacts"));rt(t);const e=2048,n=1600;if(r.length!==4*e*n)throw Error("Incorrect Le Grand Large contact atlas size");const i=new it(r,e,n);return i.name="Le Grand Large · ombres de contact",i.minFilter=i.magFilter=st,i.onUpdate=o=>{o.image={width:e,height:n},o.onUpdate=null},i.needsUpdate=!0,i}function pn(t,a,r,e,n,i){const o=new it(t,a,r);return o.name="Le Grand Large · "+e,o.colorSpace=n?ia:sa,o.generateMipmaps=!0,o.minFilter=Ve,o.magFilter=st,o.anisotropy=i?2:8,o.wrapS=o.wrapT=bn,o.onUpdate=f=>{f.image={width:a,height:r},f.onUpdate=null},o.needsUpdate=!0,b(o)}async function Wo(t,a){const{compact:r}=t,e=r?[new URL(""+new URL("lido-color-small-DuR_X0pl.webp",import.meta.url).href,import.meta.url),new URL(""+new URL("lido-relief-small-RrZKmuon.webp",import.meta.url).href,import.meta.url)]:[new URL(""+new URL("lido-color-COU_RJZd.webp",import.meta.url).href,import.meta.url),new URL(""+new URL("lido-relief-Z9-v1hOr.webp",import.meta.url).href,import.meta.url)];e.push("./surface/rust.webp","./surface/rust-n.webp"),e.push(new URL(""+new URL("stone-Bt3Wd-XE.webp",import.meta.url).href,import.meta.url),new URL(""+new URL("stone-n-DCmamxpf.webp",import.meta.url).href,import.meta.url));const n=za(a,{parallel:!r});if(!n)throw Error("Missing Le Grand Large surface decoder");const i={},o=["pigments","relief","oxide","roughOxide","stone","stoneN"];try{await Promise.all([jo(a).then(c=>i.indirectField=b(c)),Do(a).then(c=>i.surfChart=b(c)),Ro(a).then(c=>i.contactField=b(c)),...e.map(async(c,s)=>{const m=await fetch(c,{signal:a});if(!m.ok)throw Error("Missing Le Grand Large surface "+o[s]);const h=await n.decode(await m.blob(),s===2||s===3,!0);rt(a);const{data:p,width:g,height:v}=h;i[o[s]]=pn(p,g,v,o[s],!(s%2),r)})]);const f=r?1536:3072;return i.ink=pn(t.ink,f,f,"imprimés",!0,r),delete t.ink,i}finally{n.close()}}const Vo=`// The same low front reaches the seaward rail first and drifts across the
// tiles at about four metres per second. Evaluate in lido space so the
// direct view, reflections and both eyes all sample the same gust.
void coastalBreeze(inout vec3 p,inout vec3 n,float weight,float t,float weather){
  float airGap=12.74-p.y;
  float dry=max(smoothstep(.35,2.4,airGap),smoothstep(.0,.87,p.y-27.35));
  float arrival=t-dot(p.xz,vec2(.09,.232));
  float gust=.62+.23*sin(.657*arrival)+.15*sin(1.047*arrival+.82);
  float amount=weight*dry*gust*(1.+.33*weather);

  // The sleeve carries the largest excursion. Short valances and wet
  // terrycloth have less free play. Keep vertical movement under 12 mm
  // even at the tip of the sleeve, as the raking sun uses a fixed depth map.
  vec3 roll=vec3(.029,.006,-.012),ripple=vec3(.009,.004,.014);
  vec3 rollK=vec3(-.14,.86,-.36),rippleK=vec3(.82,3.54,-2.16);
  vec2 phase=vec2(1.57*t+dot(rollK,p),3.88*t+dot(rippleK,p));
  vec2 wave=sin(phase),slope=cos(phase);
  p+=amount*(vec3(.016,.001,.019)+wave.x*roll+wave.y*ripple);
  // First-order inverse transpose of the travelling waves. The normal
  // continues to follow the original pleats instead of the camera.
  vec2 bend=amount*slope*vec2(dot(n,roll),dot(n,ripple));
  n=normalize(n-rollK*bend.x-rippleK*bend.y);
}
`,dn=`precision highp float;
invariant gl_Position;
in vec3 position,normal;
in vec4 dye;
#ifdef LANE_FLOAT
in vec4 lanePose;
in vec3 chord;
#endif
in vec2 uv;
in float breeze;
uniform mat4 projectionMatrix,viewMatrix,modelMatrix;
uniform float time,weather,viewThroughPool,deckMirror;
uniform vec3 eye;
uniform vec4 tide;
uniform int member;
uniform sampler2D poolField;
out vec3 localPoint,worldPoint,worldNormal;
out vec4 tint;
out vec2 st;
#include <fish>
#include <breeze>
#include <lane>
// Solve Snell's law on the mean interface. The horizontal span is
// airHeight*tan(i) + depth*tan(r). Newton's derivative is positive,
// including at grazing angles. The unbent world point still receives
// the actual shadow, irradiance, patterns and underwater light.
float apparentDepth(float depth,vec2 span){
  const float eta=.75019,B=1.-eta*eta;
  float height=max(.012,eye.y-tide.x);
  float r=length(span);
  float t=r/(height+eta*depth);
  for(int j=0;j<5;j++){
    float q=inversesqrt(1.+B*t*t);
    float h=eta*depth*q;
    t+=(r-t*(height+h))/(height+h*q*q);
  }
  return depth*eta*inversesqrt(1.+B*t*t);
}
void main(){
  vec3 local=position,axis=normal;
#ifdef LANE_FLOAT
  float roll=lanePose.z;
  mat2 rotateFloat=mat2(cos(roll),sin(roll),-sin(roll),cos(roll));
  local=mix(chord,position,lanePose.w);
  local.xy=rotateFloat*local.xy;
  axis.xy=rotateFloat*axis.xy;
  local+=vec3(lanePose.x,-.095,lanePose.y);
#endif
  if(breeze<0.&&member>=78&&member<=81){
    // Several power strokes followed by a glide. The wrist leads the
    // primaries and the downstroke twists the outboard feathers.
    float span=abs(local.x)-.021;
    float phase=float(member-78)*2.65;
    float flapping=smoothstep(.15,.83,sin(phase+.98*time));
    float cycle=14.26*time+phase-1.42*span;
    float angle=sign(local.x)*(.046+.057*sin(time*1.73+phase)+flapping*.716*sin(cycle));
    float c=cos(angle),s=sin(angle);
    mat2 bend=mat2(c,s,-s,c);
    local.xy=bend*vec2(sign(local.x)*span,local.y)+vec2(sign(local.x)*.021,.0);
    local.y+=flapping*.369*span*local.z*cos(cycle);
    axis.xy=bend*axis.xy;
  }
  vec3 p=(modelMatrix*vec4(local,1.)).xyz;
  vec3 n=mat3(modelMatrix)*axis;
  if(breeze>0.)coastalBreeze(p,n,breeze,time,weather);
  if(dye.w*255.>56.5&&dye.w*255.<57.5){
    float lift=uv.y*uv.y;
    vec2 k=vec2(1.35*time+.31*p.x+.47*p.z-.83*p.y,2.1*time-.63*p.z-1.6*p.y);
    p.xz+=lift*(vec2(.325,.167)+vec2(.39,.17)*sin(k));
    p.y-=.088*lift*(1.+sin(k.x));
    n.y+=dot(n.xz,lift*vec2(.32,.27)*cos(k));
    n=normalize(n);
  }
  if(member==1){
    vec2 cell=p.xz/5.75;
    float h=textureLod(poolField,cell,.0).b;
    p.y+=tide.x+.095+h+.011*sin(3.18*time+2.01*p.z-1.7*p.x);
    p.y+=.74*impactAt(p.xz).z+.88*swimmerField(p.xz,time).z;
  }
  if(member>=20&&member<=26)swimSchool(p,n,member,time,tide);
  if(member>=27&&member<=29)baitFish(p,n,member,time,tide);
  worldPoint=p;worldNormal=n;localPoint=position;
#ifdef LANE_FLOAT
  localPoint=local;
#endif
  tint=vec4(pow(dye.rgb,vec3(2.2)),floor(dye.a*255.+.5));
  st=uv;
  if(viewThroughPool>.0&&p.y<tide.x&&p.y> -4.95&&abs(p.x)<10.36&&abs(p.z)<25.36){
    p.y=mix(p.y,tide.x-apparentDepth(tide.x-p.y,p.xz-eye.xz),viewThroughPool);
  }
  gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
  // The pool mirror sits 9 cm below the terrace. Suppress only the
  // receiving slab. The rolled edge, drains and lane lines stay in it.
  if(deckMirror>.5&&tint.a==2.)gl_Position=vec4(3.,3.,1.,1.);
}
`,Io=`precision highp float;
precision highp int;
in vec3 localPoint,worldPoint,worldNormal;
in vec4 tint;
in vec2 st;
out vec4 result;
uniform float gi,hasMirror,deckMirror;
uniform int member;
uniform vec4 beam,visitor,poolKey;
uniform mat4 reflectionVP,modelMatrix;
uniform sampler2D planar;
#include <ocean>
#include <brine>
#define COAST
#define PRECISE
#include <sun>
#include <wardrobe>
#include <finish>
#include <granite>
#include <shore>
#include <marine>
#define VESSELS
#include <irradiance>
#include <lensField>
#include <contacts>
#define FISH_FRAGMENT
#include <fish>

vec3 lamp(vec3 offset,vec3 power,vec3 v,vec3 n,vec3 f0,vec3 rho,float rough){
  float d2=dot(offset,offset);
  return power*microfacet(v,n,normalize(offset),f0,rho,max(.233,rough))/(d2+.039);
}
// The Brest survey in the notebook is 2.80 by 3.60 m. A narrow sash
// interrupts the pool of light. The port side of the hull catches a
// much softer, water-scattered impression of the same window.
float roomWindow(vec2 q,float blur){
  vec2 edge=abs(q)-vec2(1.4,1.8);
  float frame=1.-smoothstep(-blur,blur,max(edge.x,edge.y));
  float bar=min(abs(q.x),abs(q.y-.686));
  float split=smoothstep(.033-blur,.033+blur,bar);
  return frame*mix(.19,1.,split);
}
// The lido bake has no specular water paths. Redirect part of the
// diffuse fill towards the image of the submerged niche in the surface.
vec3 nicheReturn(vec3 p,vec3 n,vec3 source,vec3 power,vec3 fill,float access){
  vec3 image=source;
  image.y+=2.*(tide.x+1.273);
  float d2=dot(image,image);
  float inv=inversesqrt(d2),c=image.y*inv;
  // Match the underwater Fresnel pair in water.frag. Broaden the
  // critical cone by the .145 m opal face and the ripple slopes.
  // Fit a single smoothstep to the angular mean across that interval.
  float width=.03+.145*inv;
  float ct=sqrt(max(1.4*width,1.-1.776889*(1.-c*c)));
  float s=(1.333*c-ct)/(1.333*c+ct);
  float t=(c-1.333*ct)/(c+1.333*ct);
  float f=mix(1.,.5*(s*s+t*t),smoothstep(.667-1.3*width,.667+1.3*width,c));
  float emission=max(.0,9.892-abs(p.x))*inv;
  float share=.4*emission*f*smoothstep(.0,.08,tide.x-p.y);
  // Opposite components cancel at the bisectors of adjoining lamps.
  // Keep the true path length for both absorption and inverse square.
  image.x*=smoothstep(.0,.8,abs(p.x));
  image.z*=1.-smoothstep(2.62,3.14,abs(source.z));
  vec3 wet=exp(-vec3(.237,.085,.064)*(d2*inv));
  float facing=max(.0,dot(n,image))*inv;
  vec3 reflected=power*wet*(access*facing*.31830989/(d2+.039));
  return mix(fill,reflected,share);
}
vec3 environment(vec3 ray,vec3 p,float rough){
  vec3 air=skyColor(ray);
  vec3 pool=mix(vec3(.141,.094,.069),vec3(.029,.232,.239),
    1.-smoothstep(8.,13.,abs(p.x+ray.x*5.)));
  vec3 above=mix(air,seaDye()*1.66,smoothstep(.02,.38,ray.y));
  vec3 wall=mix(vec3(.113,.079,.053),vec3(.28,.225,.151),smoothstep(.2,.3,ray.x));
  vec3 shade=mix(pool,wall,smoothstep(-.4,.01,ray.y));
  shade*=(1.-night*.88)*(1.-eclipse*.91);
  return mix(shade,above,smoothstep(.017,.086+.2*rough,ray.y));
}
void main(){
  vec3 p=worldPoint,base=normalize(worldNormal),v=normalize(eye-p);
  if(dot(base,v)<0.)base=-base;
  vec3 n=base,rgb=tint.rgb;
  int k=int(tint.a+.5);
  if(member>=20&&member<=29){
    result=vec4(silverFish(p,n,v,st,rgb),1.);
    return;
  }
  if(k==57){
    float u=2.*st.x-1.,rib=exp(-19.*abs(u));
    float vein=sin(st.y*196.+abs(u)*3.2);
    float shimmer=textureLod(oceanField,(p.xz+.52*p.y)/18.,1.43).w;
    vec3 incoming=sunInWater();
    float back=pow(max(.0,dot(-v,incoming)),3.);
    float tilt=abs(dot(n,incoming));
    float irradiance=(.256+.84*blackout()+.66*back)*(.78+.36*tilt)*(.35+shimmer);
    float edge=pow(abs(u),3.);
    vec3 color=rgb*vec3(.347,.714,.992)*(.31+st.y+.081*vein+rib*.52)*irradiance;
    color+=vec3(.024,.043,.022)*(.17+.85*edge)*(.28+shimmer+1.96*back);
    color+=vec3(.038,.183,.193)*pow(1.-abs(dot(n,v)),4.)*irradiance;
    color*=mix(vec3(1.),vec3(.105,.207,.273),night)*(1.-.77*eclipse);
    color+=rgb*beam.w*smoothstep(.81,.939,dot(-v,beam.xyz))*4.3/(.187+dot(eye-p,eye-p));
    result=vec4(clamp(color,vec3(.0),vec3(3.)),1.);
    return;
  }
  float rough,metal,wet;
  if(k==39)graniteSurface(p,st,n,rgb,rough,metal,wet);
  else if(k==51)graniteSurface(p,vec2(.923,1.),n,rgb,rough,metal,wet);
  else if(k==52||(k==11&&member==2&&p.y>tide.z-.18))
    marineFinish(localPoint,p,st,n,rgb,rough,metal,wet);
  else if(k==48||k==49)pasture(k,p,n,rgb,rough,metal,wet);
  else if(k>=53&&k<=55)roofFinish(k,p,n,rgb,rough,metal,wet);
  else if((k==44||k==45)&&vesselMax.w>.5){
    vec2 salt=texture(noiseMap,st*vec2(.6,.81)+floor(localPoint.xz)).rb-.5;
    float deposit=smoothstep(.33,.51,max(abs(st.x-.5),abs(st.y-.5))+.031*salt.r);
    rough=.084+.18*deposit+.039*salt.y;
    wet=.0;metal=.0;
    n=normalize(n+vec3(salt.x,salt.y,salt.y)*(.003+.024*deposit));
    rgb=mix(rgb,vec3(.118,.136,.143),.29*deposit);
  }
  else if(k>=41&&k<=47)masonry(k,localPoint,st,n,rgb,rough,metal,wet);
  else finishSurface(k,localPoint,st,n,rgb,rough,metal,wet);
  vec3 f0=mix(vec3(.038),rgb,metal);
  vec3 rho=rgb*(1.-metal);
  vec3 r=reflect(-v,n);
  float fres=pow(max(.0,1.-dot(v,n)),5.);
  vec3 F=f0+(vec3(1.-rough*.61)-f0)*fres;
  vec3 env=environment(r,p,rough);
  vec3 col;
  if((member==2&&p.y<tide.z-.175)||member==3||(member>=72&&member<=77)){
    // Most of the hull is in the lee of the ship. Only the refracted
    // sun, a thin reflection at the chine and specular folds reach it.
    vec3 incoming=normalize(vec3(-.44,-.67,-.79));
    float flood=focused(p.xz*.56+p.y*vec2(.347,.68)+vec2(.017*time,.0));
    // The underside picks up reflected mosaic light and the pressure
    // front. Where foam traps air its caustic network loses contrast.
    vec4 race=washAt(p.xz,1.94);
    vec4 wave=textureLod(oceanField,(p.xz+.42*race.xy)/18.,2.34);
    float foam=clamp(race.w,.0,1.);
    float caustic=mix(smoothstep(.31,2.33,flood)*.68+.277,.45,foam);
    float ripple=dot(race.xy+wave.xy,vec2(.738,-.574));
    caustic*=clamp(.917+ripple*.64+.166*wave.a,.32,1.83);
    vec3 haze=vec3(.003,.051,.056);
    float openSea=.5+.5*n.y;
    float grazing=pow(max(0.,1.-dot(base,v)),3.);
    vec3 diff=rgb*mix(vec3(.29,.146,.086),vec3(.112,.209,.242),openSea);
    vec3 spec=microfacet(v,n,incoming,f0,rho,rough);
    vec3 rim=microfacet(v,n,normalize(vec3(.68,-.52,.62)),f0,rho,rough);
    col=diff*(.45+.56*caustic)+spec*vec3(3.83,2.57,1.58)*caustic;
    col+=rim*vec3(.51,1.94,2.29)*(.71+.67*openSea);
    col+=F*mix(vec3(.019,.074,.08),vec3(.31,.41,.42),smoothstep(.42,.79,r.y));
    col+=grazing*vec3(.026,.106,.12)*max(0.,r.y);
    col+=F*vec3(4.41,3.98,2.06)*max(0.,flood-1.42)*pow(max(0.,-r.y),4.);
    float keel=pow(max(.0,-n.y),2.);
    float sheen=pow(max(.0,dot(r,normalize(vec3(-.26+ripple,-.45,-1.)))),15.);
    col+=vec3(.118,.192,.191)*sheen*(.51+.65*max(.0,flood-1.))*(.36+keel);
    col+=rho*vec3(.074,.236,.253)*(.24+.72*foam)*keel;
    col=mix(col,haze,1.-exp(-.027*max(.0,p.y-tide.y)));
    col*=(1.-.89*eclipse)*(1.-night*.957);
    if(member==2&&lanternCycle.z>.0&&abs(p.x)<5.&&abs(localPoint.x-7.)<2.){
      float swing=dot(lanternCycle.xy,vec2(.894,-.449));
      vec2 q=vec2(localPoint.x-7.,p.x-11.*swing)+.18*wave.xy;
      float returnLight=roomWindow(q,.19)*lanternCycle.z*(1.-.71*foam);
      col+=(.77*spec+rho*.55)*vec3(2.93,2.46,1.53)*returnLight*(.34+caustic);
    }
    result=vec4(clamp(col,vec3(.0),vec3(18.)),1.);
    return;
  }
  vec4 contact=contactWeights(p,base);
  vec3 entry=p,keyDir=sunDir,sun=sunRadiance();
  // The grazing sun enters the pool separately from the steeper light
  // through the hanging sea. Trace its shadow back from the waterline
  // so the coping and the moving ferry mask the correct patch of tile.
  bool submerged=p.y<tide.x&&abs(p.x)<10.3&&abs(p.z)<25.2;
  if(submerged){
    keyDir=poolKey.xyz;
    float path=(tide.x-p.y)/keyDir.y;
    entry+=keyDir*path;
    float rim=min(10.-abs(entry.x),25.-abs(entry.z));
    // The lens handles the return leg through the same water.
    sun*=exp(-vec3(.237,.085,.064)*path)*(poolKey.w*smoothstep(-.044,.092,rim));
  }
  float key=(member==2?shipSun(p,base):contact.w>.5?blockade(p):sunlight(entry,base))*contact.y;
  if(k==39)key*=st.y;
  // Beyond the lido less of the sky remains in direct sun behind
  // the low cloud, even on the windward side of the passing ferry.
  if(member!=71&&member!=2)key*=1.-.797*eclipse*smoothstep(29.,74.,length(p.xz));
  vec3 indirect;
  if(vesselMax.w>.5)indirect=vesselBounce(localPoint,transpose(mat3(modelMatrix))*base,n,key);
  else indirect=bounce(p,n);
  indirect*=contact.x;
  env*=contact.x;
  float caustic=focused(p.xz+vec2(.72,-.8)*p.y);
  vec3 direct=microfacet(v,n,keyDir,f0,rho,rough);
  vec3 mainLight=direct*sun*key;
  col=indirect*rho+mainLight;
  // Follow the west deck through the picnic and the scattered towels.
  // Project along the incident ray so objects above the tile take the
  // light as it passes. Keep the existing creases and contact shadows.
  if(eclipse>.7&&p.y>-.025&&p.y<2.93&&abs(p.x+12.51)<2.33&&abs(p.z)<27.7){
    vec2 q=p.xz-vec2(-12.51,lanternCycle.w)+p.y*vec2(.24,-.39);
    q+=vec2(.008,-.013)*clamp(caustic-1.,-1.,1.);
    float falloff=(1.-smoothstep(24.,26.5,abs(lanternCycle.w)))*(1.-smoothstep(2.31,2.93,p.y));
    float image=roomWindow(q,.058)*falloff*contact.x;
    if(image>.0){
      vec3 source=normalize(vec3(-.24,1.,.39));
      vec3 light=microfacet(v,n,source,f0,rho,max(.24,rough));
      col+=light*vec3(3.42,2.261,1.17)*image*(.93+.18*lanternCycle.z+.031*caustic);
    }
  }
  float answer=.0;
  if(abs(p.x)>23.||abs(p.z)>36.){
    vec3 local=p-lighthouse;
    // The open ground-floor sash on the eastern headland faces the
    // ten-metre platform. Its stiles and sill catch the same pulse.
    if(lanternCycle.z>.0&&p.x>130.&&p.x<136.){
      vec3 sash=vec3(133.06,4.649,-27.72)-p;
      float d2=dot(sash,sash);
      if(d2<4.){
        if(d2<.68)answer=lanternCycle.z;
        vec3 power=vec3(1.91,.891,.276)*lanternCycle.z*(1.-smoothstep(1.,4.,d2));
        col+=lamp(sash-vec3(.39,.0,.093),power,v,n,f0,rho,rough);
      }
    }
    if(night>.001){
      // Low silver rim from the actual moon. The moving pool of light
      // picks out the windward faces of the outlying rocks.
      col+=microfacet(v,n,moonDir(),f0,rho,rough)*vec3(.23,.372,.58)*night*contact.x;
      float spot=lanternLight(p);
      if(spot>.0001)col+=lamp(-local,lampWhite*spot*3741.,v,n,f0,rho,rough);
    }
    if(abs(local.x)<14.&&abs(local.z)<14.&&local.y> -16.7){
      // Fixtures in station coordinates. The stone lip shields the lower
      // stair, while the doorway and living-room panes wash the upper quay.
      vec3 q=vec3(.949235*local.x-.314567*local.z,local.y+22.7,.314567*local.x+.949235*local.z);
      vec3 normal=vec3(.949235*n.x-.314567*n.z,n.y,.314567*n.x+.949235*n.z);
      vec3 view=vec3(.949235*v.x-.314567*v.z,v.y,.314567*v.x+.949235*v.z);
      vec3 glow=vec3(0.);
      if(q.y>19.38){
        vec3 optic=vec3(.0,22.7,.0)-q;
        glow+=lamp(optic,vec3(1.48,1.35,1.06),view,normal,f0,rho,rough)*smoothstep(20.3,21.,q.y);
      }else if(q.z>.36){
        float front=smoothstep(.71,1.41,q.z);
        vec3 amber=vec3(1.,.423,.128);
        glow+=lamp(vec3(6.561,13.553,1.59)-q,amber*3.1,view,normal,f0,rho,rough)*front;
        vec3 kitchen=vec3(4.022,12.974,1.38)-q;
        if(dot(kitchen,kitchen)<.66)answer=lanternCycle.z;
        glow+=lamp(kitchen+vec3(.0,.0,.38),amber*(1.04+2.7*lanternCycle.z),view,normal,f0,rho,rough)*front;
        glow+=lamp(vec3(.619,14.01,2.966)-q,amber*2.7,view,normal,f0,rho,rough)*front;
        glow+=lamp(vec3(-.386,12.66,3.407)-q,amber*4.77,view,normal,f0,rho,rough)*smoothstep(1.88,2.95,q.z);
        glow+=lamp(vec3(1.644,10.899,6.806)-q,vec3(.34,.77,.82)*1.69,view,normal,f0,rho,rough)*smoothstep(4.25,5.92,q.z);
      }
      col+=glow*lamps;
    }
  }
  float nearWater=(1.-smoothstep(9.4,18.43,abs(p.x)))*(1.-smoothstep(25.1,33.,abs(p.z)))*(1.-smoothstep(tide.y-1.,tide.y,p.y));
  float fold=max(.0,caustic-.965);
  // Evaluate the folded light volume on each receiver in its own
  // orientation. Broad transmission stays dim in the lee of the ship.
  if(!submerged&&nearWater>.0&&night<.995&&gi>.5){
    vec3 caustics=poolShaft(p,clamp(.441+length(p-eye)*.038,.44,2.77));
    float altitude=smoothstep(.04,1.22,tide.y-p.y);
    float tilt=clamp(dot(n,normalize(vec3(-.39,1.,-1.16))),.0,1.);
    float gain=nearWater*blackout()*altitude*contact.x;
    float foldLight=clamp(caustics.x-.813,0.,4.);
    vec3 cold=vec3(.167,.505,.554)*(.096*caustics.x+.281*foldLight+.311*caustics.z);
    vec3 gold=vec3(.881,.553,.239)*caustics.y*.68;
    col+=rho*(cold+gold)*(.12+tilt)*gain;
    col*=1.-.269*gain*max(.0,1.-caustics.x);
  }
  col+=rho*vec3(.94,.684,.298)*min(1.5,fold)*nearWater*(1.-abs(n.y)*.963)*(.28+1.57*key)*blackout()*(.24+.76*smoothstep(-.8,1.9,p.y));
  if(p.y<-.01&&abs(p.x)<10.3&&abs(p.z)<25.2){
    vec3 throughWater=normalize(vec3(-.171,.674,-.644));
    float bed=focused(p.xz+p.y*.361);
    if(gi>.5){
      vec3 wavering=poolBed(p,clamp(.37+.052*length(eye-p),.37,2.99));
      float shape=clamp(wavering.x,.0,4.);
      float shaded=mix(bed,.49*bed+.51*shape,smoothstep(.04,.69,tide.x-p.y));
      bed=shaded+.28*wavering.y+.17*wavering.z;
    }
    vec3 optical=mix(vec3(.125,.393,.417)*(1.-eclipse*.979),vec3(.002,.016,.019),night);
    float nearZ=clamp(floor((p.z+22.)/6.28+.5),.0,7.)*6.28-22.;
    // Choose a real niche even on the centreline where sign(x) is zero.
    vec3 source=vec3(p.x<.0?-9.892:9.892,-1.273,nearZ)-p;
    float scatter=exp(-.172*dot(source,source));
    vec3 power=vec3(.57,3.98,5.17)*lamps;
    col+=lamp(source,power,v,n,f0,rho,rough);
    vec3 fill=vec3(.024,.219,.291)*lamps*scatter;
    if(gi>.5&&p.y<tide.x&&abs(p.x)<9.892)fill=nicheReturn(p,n,source,power,fill,contact.x);
    col+=fill*(.53+.47*bed)*rho;
    col+=rho*optical*(.17+.77*bed+.41*fold)*(1.+max(0.,dot(n,throughWater)));
  }
  if(p.y<3.285&&p.x>11.8&&p.x<22.&&abs(p.z+.6)<27.){
    float z=clamp(floor((p.z-1.017)/4.+.5),-6.,6.)*4.+1.017;
    col+=lamp(vec3(16.99,2.426,z)-p,vec3(5.41,2.177,.39)*lamps,v,n,f0,rho,rough);
  }
  if(p.y<3.285&&p.x>16.9&&p.x<22.&&abs(p.z)<26.){
    float cell=(p.z< -7.?-17.121:p.z<8.88?2.879:14.879);
    col+=lamp(vec3(18.525,3.117,cell)-p,vec3(4.44,2.93,1.67)*lamps,v,n,f0,rho,rough);
  }
  if(p.y<3.17&&p.z>25.4&&p.z<36.6&&abs(p.x)<18.){
    vec3 office=vec3(-8.799,1.363,31.483)-p;
    col+=lamp(office,vec3(1.32,.619,.197)*(.123+.877*smoothstep(-.05,.24,office.y)),v,n,f0,rho,rough)*contact.z;
    col+=lamp(vec3(-4.037,2.452,30.77)-p,vec3(2.16,1.14,.46)*lamps,v,n,f0,rho,rough);
    col+=lamp(vec3(-11.35,2.9,30.34)-p,vec3(.87,.64,.324)*lamps,v,n,f0,rho,rough);
    float bx=clamp(floor((p.x-1.617)/3.03+.5),.0,2.)*3.03+1.617;
    if(p.x> -1.){
      col+=lamp(vec3(bx,2.118,32.076)-p,vec3(3.27,1.71,.746)*lamps,v,n,f0,rho,rough)*contact.z;
      col+=lamp(vec3(clamp(p.x,1.,8.),2.58,33.96)-p,vec3(.956,.612,.33)*lamps,v,n,f0,rho,rough);
      col+=lamp(vec3(clamp(p.x,7.23,8.74),1.68,31.54)-p,vec3(.447,.525,.431)*lamps,v,n,f0,rho,rough);
    }
    col+=lamp(vec3(-11.35,2.41,32.81)-p,vec3(1.113,.662,.312),v,n,f0,rho,rough);
  }
  if(p.x>11.8&&p.x<15.54&&p.z>8.3&&p.z<18.6&&p.y>1.3&&p.y<10.75){
    // The light wells face inward from the half-rails. Restrict each
    // strip to its own landing so it cannot shine through to a lower run.
    float station=clamp(floor(p.y*.4+.51),1.,4.);
    float z=mod(station,2.)<.5?16.28:10.66;
    vec3 delta=vec3(15.374,station*2.5+.477,z+clamp(p.z-z,-.144,.144))-p;
    float band=1.-smoothstep(1.63,2.38,abs(delta.z));
    float shade=band*smoothstep(-.046,.107,delta.x)*smoothstep(-.078,.154,delta.y);
    shade*=smoothstep(-.08,.12,p.y-station*2.5+.115);
    col+=lamp(delta,vec3(1.79,.925,.324)*lamps*shade,v,n,f0,rho,max(.245,rough));
  }
  if(p.x>5.47&&p.x<12.58&&p.y>9.98&&p.y<10.59&&abs(p.z-16.28)<.81){
    // Offset lamps on opposite rails. Only the lower, inboard aperture
    // of each hood is open, keeping the spill on the diving surface.
    for(int i=0;i<2;i++){
      float x=i==0?6.828:10.342;
      vec3 delta=vec3(x+clamp(p.x-x,-.144,.144),10.477,i==0?16.857:15.703)-p;
      float aperture=smoothstep(-.05,.133,delta.y)*smoothstep(-.072,.102,i==0?delta.z:-delta.z);
      aperture*=1.-smoothstep(.68,1.63,abs(delta.x));
      col+=lamp(delta,vec3(.94,.564,.224)*lamps*aperture,v,n,f0,rho,max(.245,rough));
    }
  }
  if(p.y>3.3&&p.y<4.6){
    // Use the nearest point of the actual opal strip. A shield keeps
    // the glare off the board and catches the coping directly below.
    vec3 source=vec3(.0);
    bool warm=false;
    if(p.x>15.88&&p.x<19.63&&p.z<26.&&p.y>3.436){
      float i=clamp(floor((p.z+.472)/8.+.5),-2.,3.);
      if(i!=.0)source=vec3(19.548,3.911,8.*i-.472+clamp(p.z-(8.*i-.472),-.192,.192));
      warm=i!=-1.&&i!=2.;
    }else if(p.z>29.7&&p.z<34.228&&abs(p.x)<18.05){
      float x=p.x< -10.825?-16.41:p.x<.0?-5.24:p.x<10.817?5.104:16.53;
      source=vec3(x+clamp(p.x-x,-.192,.192),3.709,34.162);
      warm=x<.0;
    }
    if(source.y>.0){
      vec3 delta=source-p;
      float falloff=(1.-smoothstep(2.89,4.1,length(delta)))*smoothstep(-.17,.23,delta.y);
      // Two service pipes shield the bitumen from each strip. Project
      // their section onto the receiver and widen the penumbra with
      // distance from the pipe, including on the raised repair patches.
      bool east=source.z<26.;
      float y=east?3.673:3.5355;
      if(p.y<y){
        float t=clamp((source.y-y)/max(.001,delta.y),.01,.999);
        float span=abs(east?source.x-p.x:source.z-p.z);
        float along=abs(east?source.x-19.348:source.z-33.29);
        float side=abs(t*span-along)-.104;
        float halfWidth=.057*sqrt(1.+pow(span/delta.y,2.));
        float blur=.014+.052*(1.-t);
        falloff*=.136+.864*smoothstep(halfWidth-blur,halfWidth+blur,abs(side));
      }
      vec3 power=warm?vec3(1.87,.88,.24):vec3(.51,.96,1.08);
      col+=lamp(delta,lamps*power*falloff,v,n,f0,rho,max(.197,rough));
    }
  }
  if(beam.w>.5){
    vec3 delta=eye-p;
    float focus=smoothstep(.764,.955,dot(-v,beam.xyz));
    col+=lamp(delta,vec3(26.,23.,18.)*focus,v,n,f0,rho,rough);
  }
  if(hasMirror>.5&&k==2&&base.y>.9){
    // Share the water mirror. The deck's virtual eye sits twice the
    // step height above its origin. Reproject its rays using reciprocal
    // range in the existing alpha channel to keep near contacts attached.
    float distanceToFilm=length(eye-p);
    float rise=2.*(p.y-tide.x);
    vec3 direction=mix(reflect(-v,base),r,.63);
    vec3 from=vec3(0.,rise,0.)+distanceToFilm*(reflect(-v,base)-direction);
    vec4 ray=reflectionVP*vec4(direction,0.);
    vec4 delta=reflectionVP*vec4(from,0.);
    vec4 projected=ray+delta/(distanceToFilm+3.2);
    vec2 uv=projected.xy/max(.01,projected.w)*.5+.5;
    float invD=max(.0,textureLod(planar,uv,.46).a-1.)*.125;
    projected=ray+delta*min(invD,1./max(.16,distanceToFilm));
    uv=projected.xy/max(.01,projected.w)*.5+.5;
    float edge=min(min(uv.x,uv.y),min(1.-uv.x,1.-uv.y));
    vec3 mirror=textureLod(planar,uv,clamp(rough*rough*31.+.33,.4,4.)).rgb;
    env=mix(env,mirror,smoothstep(.0,.047,edge));
  }
  if(k==8||k==21||k==27||k==31){
    // Soft grazing backscatter from the fibres of wet towelling.
    float nap=pow(max(.0,1.-dot(base,v)),2.55);
    col+=(indirect+.17*sun*key)*sqrt(rgb)*(.024+.37*nap)*(k==31?1.13:.72);
    F*=.22;
  }
  if(k==26)F*=.49;
  if(k==40){
    // Colour through the oil deepens towards the long axis of the
    // flacon. Light coming from behind it picks out the rounded rim.
    vec2 face=vec2(-.868,-.497);
    float path=1./max(.55,abs(dot(face,v.xz))+.53*abs(dot(vec2(-face.y,face.x),v.xz)));
    float edge=pow(1.-clamp(dot(v,n),0.,1.),1.56);
    vec3 amber=exp(-vec3(.243,1.48,4.14)*path*(1.-.56*edge));
    float glow=.54+.76*edge+.25*smoothstep(.57,.599,p.y);
    vec3 through=(indirect+sun*sunlight(p+sunDir*.09,n)*.036)*amber*glow;
    col=col*.47+through;
  }
  col+=F*env*(.52+.58*max(metal,wet))*mix(.995,.33,rough);
  if((k==39||k==51||k==41||k==10)&&p.y>tide.y-1.42&&p.y<tide.z+1.23){
    // The rock cuts both moving interfaces. Match the displacement of
    // the water mesh, leaving a soft wet fringe as a trough passes.
    float swellY=swell(p.xz);
    float chop=textureLod(oceanField,p.xz/18.,.0).z;
    float rim=p.y-tide.y-.61*swellY-chop-washAt(p.xz,.0).z;
    float depth=max(.0,tide.z+swellY+chop-p.y);
    float cover=smoothstep(-.159,.73,rim)*smoothstep(.0,.56,depth);
    // Wavelength-dependent loss on the way down to the actual cliff.
    // The scattering pass applies the return leg to the eye separately.
    vec3 sky=sunInWater();
    vec2 q=p.xz+depth*sky.xz/sky.y;
    float fold=textureLod(oceanField,q/18.,1.71).w;
    float pattern=focused(q*.89+vec2(.04,-.032)*time);
    float facing=.37+.63*abs(dot(n,sky));
    vec3 trans=exp(-seaExtinction()*depth*1.29);
    vec3 shaft=vec3(.61,.91,.94)*(.37+.54*fold+.32*pattern)*facing;
    vec3 reflected=vec3(.031,.28,.347)*(.18+.82*max(.0,n.z))*(.48+.65*max(.0,-n.y));
    vec3 wash=(shaft*trans+reflected)*mix(sqrt(rgb),rgb,.54);
    wash+=vec3(.008,.037,.046)*trans*fres;
    // Light from the sky fades with the sun. Keep the lamp on the
    // mooring independent, so it remains a local cue during the night.
    wash*=mix(vec3(1.),vec3(.079,.142,.197),night)*(1.-.831*eclipse);
    vec3 incoming=.39*col*trans+wash;
    // The lee-side lantern pools green light around the keeper's
    // mooring, especially on the old submerged iron below the ladder.
    vec3 fall=vec3(-31.898,27.28,-67.692)-p;
    incoming+=lamp(fall,vec3(.39,2.01,2.146)*lamps,v,n,f0,rho,rough);
    col=mix(col,incoming,cover);
  }
  if(k==2)col+=env*wet*wet*(.044+.381*fres);
  if(k==53||k==54||k==55){
    // Cold specular detail from the underside of the ocean. In shadow
    // the tar stays matte except where water pools behind a rolled lap.
    vec2 hit=p.xz+r.xz*(tide.y-p.y)/max(.15,r.y);
    float caustics=textureLod(oceanField,hit/18.,1.4+rough*2.7).w;
    float skyPower=(1.-.842*eclipse)*mix(.82,.09,night);
    vec3 cold=vec3(.153,.297,.381)*(.37+.53*caustics)*skyPower;
    float sky=smoothstep(.04,.44,r.y);
    col+=cold*F*(1.-rough)*sky*(k==53?wet*1.89:1.04);
    if(k==55&&tint.r>tint.b*1.35){
      col+=roofTransmission(p,v,st)*lamps;
    }
  }
  if(k==12)col+=rgb*(1.55+lamps*10.831);
  if(k==29)col+=rgb*(.45+lamps*1.193);
  if(k==30||k==47){
    float facing=dot(lighthouseAxis(),normalize(eye-lighthouse));
    float bull=smoothstep(.981,.9998,facing);
    float ribs=pow(max(.0,dot(n,v)),4.);
    col+=rgb*(k==30?4.7:1.04+ribs*.69)*(.71+lamps*(.85+23.*bull));
  }
  if(k==44||k==45){
    vec3 glass=skyColor(normalize(vec3(r.x,.083+.36*r.y,r.z)));
    float exposed=mix(.32,1.,smoothstep(.0,.68,r.y));
    if(vesselMax.w>.5){
      vec3 sky=member==2?glass:mix(glass,seaDye(),smoothstep(.078,.583,r.y));
      col=col*.29+sky*(.166+.671*fres)*exposed;
      if(k==45)col+=rgb*(.53+1.246*lamps);
      col+=F*sun*key*pow(max(.0,dot(r,sunDir)),171.);
    }else{
      col=col*.38+glass*(.077+fres*.616)*exposed;
      if(k==45)col+=rgb*(.24+.93*lamps+answer*(2.45+5.72*lamps));
    }
  }
  if(k==56){
    float clock=mod(time+(p.x>.0?1.07:.0),4.8);
    float pulse=1.-smoothstep(.068,.211,min(abs(clock-.264),abs(clock-.812)));
    col+=rgb*(.5+lamps*(.76+8.91*pulse));
  }
  if(k==38)col+=rgb*2.554;
  if(k==14||k==23||k==28){
    float opacity=.078+.684*fres+.111*wet;
    vec3 pane=env*.744+col*.296;
    if(hasMirror>.5&&k==14&&abs(p.z-30.91)<.006&&p.x< -4.8&&p.x> -9.405){
      vec4 projection=reflectionVP*vec4(p,1.);
      vec2 uv=projection.xy/max(.01,projection.w)*.5+.5+n.xy*.048;
      vec3 room=textureLod(planar,uv,0.).rgb;
      float edge=min(min(uv.x,uv.y),min(1.-uv.x,1.-uv.y));
      float fresnel=(.065+.877*fres)*(1.-.47*wet);
      pane=mix(pane,.27*col+room*fresnel/opacity,smoothstep(.0,.027,edge));
    }
    result=vec4(pane,min(.9,opacity));
    return;
  }
  vec3 luma=vec3(.2126,.7152,.0722);
  float share=clamp(dot(mainLight,luma)/max(.001,dot(col,luma)),0.,1.);
  if(deckMirror>.5)share=8./max(.2,length(eye-p));
  result=vec4(clamp(col,vec3(.0001),vec3(164.)),1.+share);
}
`,Uo=`uniform float time,night,weather,lamps,stern,eclipse,frame;
uniform vec3 eye,sunDir,ferry;
uniform mat4 linerVP;
uniform sampler2D linerMask,streamField;
vec4 washAt(vec2 xz,float level){
  return textureLod(streamField,clamp(xz/156.+.5,.002,.998),level);
}
uniform vec4 fleet[4];
// X measures progress along each uninterrupted crossing in lanes.js.
// Rewind to the point of emission so an old trail does not turn with
// the speedboat as its bow swings across the next bend.
vec4 departure(vec4 body,int i,float age,float boatSpeed){
  if(i==0)return vec4(body.xy+body.zw*boatSpeed*age,body.zw);
  float speed=i==2?-boatSpeed:boatSpeed;
  float rate=i==1?.043:i==2?.111:.48;
  float now=rate*body.x/speed,then=now-rate*age;
  body.xy+=vec2(-speed*age,(i==1?.67:i==2?1.:3.58)*(sin(then)-sin(now)));
  if(i==3){
    float swing=-.21*cos(then);
    body.zw=vec2(-cos(swing),sin(swing));
  }else body.w=(i==1?-.01075:-.02367)*cos(then);
  return body;
}
// The apparent penumbra grows by one solar diameter per 107 metres.
// The map is a coverage footprint, so its filtered value is visible area.
float transmissionAt(vec3 p){
  if(abs(p.x-ferry.x)>85.||p.z<ferry.z+7.61)return 1.;
  vec3 s=(linerVP*vec4(p,1.)).xyz*.5+.5;
  if(min(s.x,s.y)<.0||max(s.x,s.y)>1.)return 1.;
  float radius=clamp((p.z-ferry.z)*.0117,.14,3.8);
  float level=log2(radius*float(textureSize(linerMask,0).x)/144.);
  return 1.-textureLod(linerMask,s.xy,clamp(level,.0,6.)).x;
}
float blackout(){
  return (1.-.999*eclipse)*(1.-night);
}
uniform vec4 tide,ship;
uniform sampler2D noiseMap,oceanField,poolField,poolFlux;
float hash21(vec2 p){
  vec3 h=fract(p.xyx*vec3(.1031,.103,.0973));
  h+=dot(h,h.yzx+33.33);
  return fract((h.x+h.y)*h.z);
}
float noise2(vec2 p){
  vec2 i=floor(p),f=fract(p);
  f=f*f*(3.-2.*f);
  return mix(mix(hash21(i),hash21(i+vec2(1.,0.)),f.x),
             mix(hash21(i+vec2(0.,1.)),hash21(i+1.),f.x),f.y);
}
// The waves under the hanging tide form a second, steeply refracted
// source. All receivers use the same path back to the moving interface.
vec2 roofAt(vec3 p){
  return p.xz+vec2(-.39,-1.16)*max(.0,tide.y-p.y);
}
float glintGate(vec2 xz){
  vec2 rel=(xz-vec2(-14.86,-4.5))/vec2(7.5,9.3);
  return exp(-dot(rel,rel));
}
// A separate displacement wake for the exposed face of the upper sea.
// Use the cargo hull's actual direction, shoulder, round stern and speed.
// Return height, two slopes in world space and aeration at the contact.
vec4 cargoWave(vec2 p){
  vec2 rel=p-ship.xy;
  vec2 crossAxis=vec2(ship.w,-ship.z);
  float u=stern-dot(rel,ship.zw);
  float side=dot(rel,crossAxis);
  float y=abs(side);
  if(u>153.||u< -104.||y>56.)return vec4(.0);
  float bow=pow(max(.0,(u-102.)/41.),1.86);
  float x=142.06-u;
  float width=12.8*(1.-.992*bow)*(.495+.505*smoothstep(-7.,28.,u));
  float bend=.17*sin(.392*u+.83*time)+.061*sin(1.37*u-.76*time);
  float edge=y-width+bend;
  float slope=.577*pow(max(.0,(u-102.)/41.),.86);
  vec2 outward=sign(side)*crossAxis;
  float band=smoothstep(-8.,-6.,u)*(1.-smoothstep(142.6,145.5,u));
  float shoulder=exp(-abs(x-11.)*.068);
  float bowRise=band*(.076+.229*shoulder)*exp(-abs(edge)*.558);
  float phase=edge*3.13-.27*x+1.782*time;
  float waves=band*exp(-abs(edge)*.154)*(.035+.036*shoulder);
  float h=bowRise+waves*sin(phase);
  vec2 n=(outward-ship.zw*slope)*(-.558*bowRise+3.13*waves*cos(phase));
  float aeration=(.38+.69*shoulder)*band*exp(-max(.0,edge)*.87);
  // Divergent shoulders stream back from the stem. The screw leaves
  // a narrow disturbed centreline between the two trailing arms.
  float arm=y-.319*x-.38*bend;
  float fan=exp(-abs(arm)*.204)*smoothstep(-2.,10.,x)*(1.-smoothstep(51.,168.,x));
  float crest=arm*1.856-x*.084+time*.52;
  h+=.142*fan*cos(crest);
  n-=.264*fan*sin(crest)*(outward-.364*ship.zw);
  float tail=smoothstep(5.,11.,-u)*(1.-smoothstep(12.,102.,-u));
  float jet=tail*exp(-y*y/(27.-.847*u));
  float churn=sin(u*2.35+4.921*time+sin(side*1.561-.79*time));
  h+=jet*(.057*churn-.036);
  n+=jet*vec2(.073,.15)*churn;
  return vec4(h,n,min(1.,aeration+.197*fan*max(.0,cos(crest))+jet*(.749+.192*churn)));
}
// Hull envelope at the harbour waterline. The long displacement bow
// and the screw trail have different wavelengths and decay lengths.
// X is the height, YZ its gradient. W is the breaking crest fraction.
vec4 linerWave(vec2 p){
  vec2 q=vec2(62.-(p.x-ferry.x),p.y-ferry.z);
  if(q.x< -6.||q.x>270.||abs(q.y)>96.)return vec4(.0);
  float x=q.x,y=abs(q.y);
  float start=smoothstep(-6.,2.,x)*(1.-smoothstep(149.,266.,x));
  float width=7.6*smoothstep(-2.,32.,x)*(1.-smoothstep(108.,132.,x));
  float curl=sin(.851*y+.213*x+.412*time)*.28+.148*sin(.493*x-.55*time);
  float band=y-.345*x+curl;
  float drift=y-6.-.354*(x-121.)+.68*curl;
  float side=y-width+curl*.46;
  float wake=exp(-abs(band)*.161)*.319;
  float sternWave=exp(-abs(drift)*.24)*.247*smoothstep(115.,132.,x);
  float surge=.224*exp(-abs(side)*.471)*(1.-smoothstep(115.,141.,x));
  float core=exp(-y*.081)*smoothstep(119.,137.,x)*(1.-smoothstep(156.,246.,x));
  float phase=1.23*band,trim=1.47*drift,rail=side*1.23+x*.13;
  float crossWave=x*.98-.035*y*y;
  float lift=wake*cos(phase)+sternWave*cos(trim)+surge*cos(rail)+.148*core*sin(crossWave);
  float slope=1.23*wake*sin(phase)+1.47*sternWave*sin(trim);
  vec2 dy=vec2(-.35,-sign(q.y))*slope+vec2(.13,-1.23*sign(q.y))*surge*sin(rail);
  float foam=core*.767+wake+3.*surge+1.79*sternWave;
  return vec4(lift,dy,foam)*start;
}
float swell(vec2 p){
  return .166*sin(dot(p,vec2(.53,.28))+1.65*time)+.113*sin(dot(p,vec2(-.24,.65))+1.76*time)
    +.046*sin(dot(p,vec2(1.11,-.91))-2.37*time);
}
vec2 swellSlope(vec2 p){
  return .166*vec2(.53,.28)*cos(dot(p,vec2(.53,.28))+1.65*time)
    +.113*vec2(-.24,.65)*cos(dot(p,vec2(-.24,.65))+1.76*time)
    +.046*vec2(1.11,-.91)*cos(dot(p,vec2(1.11,-.91))-2.37*time);
}
vec3 skyColor(vec3 ray){
  float facing=max(.0,dot(ray,sunDir)),up=max(.0,ray.y);
  vec3 a=mix(vec3(.601,.293,.154),vec3(.056,.179,.257),smoothstep(.0,.48,up));
  vec3 hot=vec3(1.,.452,.132);
  a+=hot*(.37*pow(facing,4.)+.857*pow(facing,58.)+2.357*pow(facing,750.));
  a=mix(a,vec3(.007,.026,.037)+hot*pow(facing,14.)*.117,eclipse);
  a=mix(a,vec3(.0032,.012,.021)+vec3(.024,.043,.057)*exp(-up*9.),night);
  return a;
}
// The harbour shelf and the sky beyond it must converge on the same
// colour as the camera rises past the equipment roofs. This stays
// independent of submerged rocks or the end of the seabed mesh.
vec3 coastalHaze(vec3 color,vec3 dir,float facing){
  if(dir.y<0.){
    float r=eye.y/max(.0001,-dir.y);
    vec2 q=eye.xz+dir.xz*r;
    vec2 waves=textureLod(oceanField,q*.059,2.).xy;
    float flash=pow(clamp(facing+.061*waves.y,0.,1.),171.);
    vec3 swatch=mix(vec3(.079,.158,.162)*(1.-.821*eclipse),vec3(.002,.012,.018),night);
    color=mix(swatch,color,exp(dir.y*16.));
    color+=vec3(1.,.55,.215)*flash*blackout()*2.1;
  }
  // Filaments of mist lie beyond the last stacks. Sample on a distant
  // cylinder so that the bank moves slowly relative to the fishing boats
  // and its waterline agrees in the inverted harbour view.
  if(eye.y<tide.y&&abs(dir.y)<.107){
    vec2 reach=dir.xz+eye.xz/1280.;
    float level=dir.y+(eye.y+1.52)/1280.;
    vec2 wind=reach*11.7+vec2(time*.013,-time*.003);
    float tuft=noise2(wind)+.43*noise2(wind*4.08+level*38.);
    float curl=level+.012*tuft+.006*sin(12.81*reach.x-2.95*reach.y);
    float bank=exp(-abs(curl)*44.)*(.25+.46*tuft);
    float lace=noise2(vec2(7.13*wind.x+4.18*wind.y,curl*185.));
    float veil=(1.-smoothstep(.061,.105,abs(dir.y)))*bank*(.56+.51*lace);
    vec3 pearl=mix(vec3(.363,.286,.232),vec3(.007,.023,.032),eclipse);
    color=mix(color,mix(pearl,vec3(.006,.016,.027),night),veil*.83);
  }
  return color;
}
vec3 sunRadiance(){
  return mix(vec3(18.9,10.05,4.48),vec3(.021,.071,.11),night);
}
float blockade(vec3 p){
  // The passing hull shades both the soft sky and directional component.
  float alt=max(.0,6.88-p.y);
  vec2 hit=p.xz+sunDir.xz*(alt*1.03)-ship.xy;
  float aft=stern-dot(hit,ship.zw);
  float crossTrack=dot(hit,vec2(ship.w,-ship.z));
  float width=12.8*smoothstep(-1.,28.,aft)*(1.-smoothstep(102.,144.,aft));
  float mask=(1.-smoothstep(width+.04,width+3.4,abs(crossTrack)))*smoothstep(0.,7.,aft)*(1.-smoothstep(138.,151.,aft));
  return (1.-mask*.68)*mix(.003,1.,transmissionAt(p));
}
vec3 seaDye(){
  return mix(vec3(.014,.187,.219)*(1.-.964*eclipse),vec3(.0019,.019,.027),night);
}
float focused(vec2 q){
  vec2 uv=q+.27*sin(q.yx*1.163+.16*time);
  float a=texture(poolFlux,uv/7.5).y;
  float b=texture(poolFlux,(uv.yx+.17*q)*.077).y;
  return clamp(.64*a+.36*b,.14,6.);
}
// The rotating bull's-eye, the beam in the fog and the pool of reflected
// light on the water share a single optical axis. Positions in lido space.
const vec3 lighthouse=vec3(-35.6,40.61,-74.7);
const vec3 lampWhite=vec3(1.,.945,.799);
uniform vec4 lanternCycle;
vec3 moonDir(){return normalize(vec3(-.72,.274,-.607));}
vec3 lighthouseAxis(){
  return normalize(vec3(lanternCycle.x,-.137,lanternCycle.y));
}
float lanternLight(vec3 p){
  vec3 delta=p-lighthouse;
  vec3 axis=lighthouseAxis();
  float travel=dot(axis,delta);
  if(travel<=.4)return .0;
  vec3 radial=delta-axis*travel;
  float width=.23+.028*travel;
  float x=dot(radial,radial)/(width*width);
  return night*(exp(-.51*x)+.064*exp(-.104*x))*exp(-travel*.0075);
}
`,Bo=`// Optical quantities in metres, shared by the two interfaces, the water
// column and suspended particles. Trace towards the source from inside
// the water. refraction bends grazing rays towards the surface normal.
vec3 seaExtinction(){
  return mix(vec3(.204,.071,.061),vec3(.243,.087,.067),weather);
}
vec3 skyInWater(vec3 skyDir){
  vec2 h=.75019*skyDir.xz;
  return vec3(h.x,sqrt(max(.0,1.-dot(h,h))),h.y);
}
vec3 sunInWater(){
  return skyInWater(normalize(mix(sunDir,moonDir(),night)));
}
float keelShade(vec2 q){
  vec2 local=q-ship.xy;
  float s=stern-dot(local,ship.zw);
  float span=abs(dot(local,vec2(ship.w,-ship.z)));
  float width=12.8*smoothstep(-7.,21.,s)*(1.-smoothstep(103.,146.,s));
  return 1.-.94*(1.-smoothstep(width-.57,width+.72,span))*smoothstep(-8.,1.,s)*(1.-smoothstep(140.,146.,s));
}
// The lower face looks into the blue light folded back from the sky.
// A ray reflected off the upper face meets much darker water below.
vec3 internalSea(vec3 p,vec3 r,vec4 surf,bool lookingUp){
  float h=(lookingUp?p.y-tide.y:tide.z-p.y)/max(.18,abs(r.y));
  vec2 q=p.xz+r.xz*h;
  vec4 a=textureLod(oceanField,q*.055555,2.1);
  float fold=clamp(.24+.27*surf.a+.26*a.w+.98*dot(a.xy+surf.xy,vec2(-.49,.89)),.05,2.21);
  float sky=clamp(.42+.51*r.y,.0,1.);
  vec3 day=mix(vec3(.0018,.009,.014),vec3(.013,.113,.127),sky*sky);
  vec3 dark=mix(vec3(.00041,.0017,.0042),vec3(.0026,.021,.029),sky*sky);
  vec3 fromAbove=normalize(sunInWater()+vec3(a.x,.0,a.y)*.233);
  float caustic=pow(max(.0,dot(r,fromAbove)),29.);
  vec3 base=mix(day*(1.-.856*eclipse),dark,night);
  return base*(.37+.63*fold)*(1.+2.68*caustic)*keelShade(q);
}
`,Go=`uniform mat4 solarVP;
uniform sampler2D solarDepth;
#ifdef COAST
uniform mat4 coastVP;
uniform sampler2D coastDepth;
float coastSun(vec3 p,vec3 n){
  vec3 q=(coastVP*vec4(p+.114*n,1.)).xyz*.5+.5;
  if(min(q.x,q.y)<0.||max(q.x,q.y)>1.)return 1.;
  vec2 sz=vec2(textureSize(coastDepth,0));
  vec2 pixel=q.xy*sz-.5;
  ivec2 origin=ivec2(floor(pixel));
  vec2 f=fract(pixel);
  vec4 d=vec4(texelFetch(coastDepth,origin,0).x,texelFetch(coastDepth,origin+ivec2(1,0),0).x,
    texelFetch(coastDepth,origin+ivec2(0,1),0).x,texelFetch(coastDepth,origin+ivec2(1,1),0).x);
  d=smoothstep(vec4(q.z-.00073),vec4(q.z-.00008),d);
  return mix(mix(d.x,d.y,f.x),mix(d.z,d.w,f.x),f.y);
}
// A swimmer can get within arm’s reach of the ship as it crosses
// the lighthouse shadow. At this distance a point-sampled silhouette
// reads as a cut in the plating. Sample the apparent disk of the sun
// only for receivers on the exposed upper hull and its decks.
float shipSun(vec3 p,vec3 n){
  vec3 q=(coastVP*vec4(p+.114*n,1.)).xyz*.5+.5;
  if(min(q.x,q.y)<.005||max(q.x,q.y)>.995)return 1.;
  vec2 slope=vec2(1./438.,1./144.)*.00462;
  vec2 size=vec2(textureSize(coastDepth,0));
  float separation=max(.0,(q.z-texelFetch(coastDepth,ivec2(q.xy*size),0).x)*530.);
  float radius=clamp(separation,86.,122.);
  vec2 disk=vec2(.237,.0);
  float mask=.0;
  for(int i=0;i<12;i++){
    vec2 uv=q.xy+disk*slope*radius;
    float depth=texelFetch(coastDepth,ivec2(uv*size),0).x;
    mask+=smoothstep(q.z-.00073,q.z-.00008,depth);
    disk=mat2(-.73737,.67549,-.67549,-.73737)*normalize(disk)*sqrt((float(i)+1.5)/12.);
  }
  return .11+.89*mask/12.;
}
#endif
float sunlight(vec3 p,vec3 n){
#ifdef COAST
  if(abs(p.x)>23.||abs(p.z)>36.)return coastSun(p,n)*blockade(p);
#endif
  vec3 q=(solarVP*vec4(p+.018*n,1.)).xyz*.5+.5;
  if(min(q.x,q.y)<0.||max(q.x,q.y)>1.)return blockade(p);
  vec2 px=1./vec2(textureSize(solarDepth,0));
#ifdef PRECISE
  vec2 tc=q.xy/px-.5;
  ivec2 origin=ivec2(floor(tc));
  vec2 t=fract(tc);
  // Tent-filter comparison results, not raw depths. This preserves the
  // silhouettes of cables and the painted strips across the steps.
  vec3 sx=vec3(1.-t.x,1.,t.x),sy=vec3(1.-t.y,1.,t.y);
  float mask=0.;
  for(int j=0;j<3;j++){
    for(int i=0;i<3;i++){
      float z=texelFetch(solarDepth,origin+ivec2(i-1,j-1),0).x;
      mask+=sx[i]*sy[j]*smoothstep(q.z-.00046,q.z-.00007,z)*.25;
    }
  }
#else
  vec2 offset=vec2(.454,.827)*px,b=vec2(-.827,.454)*px;
  vec4 d=vec4(textureLod(solarDepth,q.xy+offset,0.).x,textureLod(solarDepth,q.xy-offset,0.).x,
    textureLod(solarDepth,q.xy+b,0.).x,textureLod(solarDepth,q.xy-b,0.).x);
  float mask=dot(vec4(.25),smoothstep(vec4(q.z-.00054),vec4(q.z-.00006),d));
#endif
  return mask*blockade(p);
}
vec3 microfacet(vec3 v,vec3 n,vec3 l,vec3 f0,vec3 rho,float rough){
  vec3 h=normalize(v+l);
  float nv=max(.0001,dot(n,v)),nl=max(.0,dot(n,l)),nh=max(.0,dot(n,h));
  float a=rough*rough,a2=max(a*a,.000048),gg=1.+nh*nh*(a2-1.);
  float d=a2/(3.141593*gg*gg);
  float smith=.5/max(.00017,nl*sqrt(a2+(1.-a2)*nv*nv)+nv*sqrt(a2+(1.-a2)*nl*nl));
  vec3 fresnel=f0+(1.-f0)*pow(max(.0,1.-dot(v,h)),5.);
  return nl*(rho*.318309886+fresnel*min(93.,d*smith));
}
`,Eo=`uniform sampler2D pigments,relief,oxide,roughOxide;

vec3 swatch(vec2 cell,float size,vec2 coord,out vec3 maps){
  vec2 stepSize=vec2(1./3.,.5);
  vec2 q=stepSize*(cell+size*(.03125+.9375*fract(coord)));
  vec2 dx=dFdx(coord),dy=dFdy(coord);
  vec2 cellExtent=stepSize*(size*.9375);
  vec2 a=cellExtent*clamp(dx,-.052,.052),b=cellExtent*clamp(dy,-.052,.052);
  maps=textureGrad(relief,q,a,b).rgb;
  float k=1.-smoothstep(.007,.032,max(dot(dx,dx),dot(dy,dy)));
  maps.xy=(maps.xy*2.-1.)*k;
  return mix(vec3(1.),textureGrad(pigments,q,a,b).rgb*(1./.36),k);
}
float seamLine(float x,float width){
  float aa=max(.00001,.52*fwidth(x));
  return (1.-smoothstep(width-aa,width+aa,abs(fract(x+.5)-.5)))*(1.-smoothstep(.14,.41,aa));
}
void finishSurface(int k,vec3 p,vec2 uv,inout vec3 n,inout vec3 rgb,out float rough,out float metal,out float wet){
  vec3 axis=abs(n);
  vec3 tangent=axis.y>max(axis.x,axis.z)?vec3(1.,0.,0.):axis.x>axis.z?vec3(0.,0.,1.):vec3(1.,0.,0.);
  vec3 bi=axis.y>max(axis.x,axis.z)?vec3(0.,0.,1.):vec3(0.,1.,0.);
  vec2 q=vec2(dot(tangent,p),dot(bi,p));
  vec3 maps;
  vec2 slope=vec2(0.);
  vec4 dust=texture(noiseMap,q*1.516)-.5;
  float cloud=noise2(q*.73)*.654+noise2(q*3.1)*.233+noise2(q*14.12)*.113;
  rough=.487;metal=0.;wet=.0;
  if(k==1||k==2||k==16){
    bool deck=k==2;
    vec2 grid=q*(deck?vec2(20.,20.):k==16?vec2(6.6667,13.33333):vec2(5.,5.));
    float face=hash21(floor(grid));
    vec2 seam=fract(grid)-.5;
    float joint=max(seamLine(grid.x,deck?.024:.011),seamLine(grid.y,deck?.024:.021));
    float shoulder=1.-smoothstep(.12,.62,length(fwidth(grid)));
    vec3 paint=swatch(deck?vec2(1.,0.):vec2(2.,0.),1.,q*(deck?.748:.573),maps);
    rgb*=mix(vec3(1.),paint,deck?.42:.253)*(.922+.121*face*shoulder+.085*cloud);
    vec2 bevel=smoothstep(vec2(.411),vec2(.496),abs(seam))*sign(seam);
    slope=.102*bevel*shoulder+(face-.5)*vec2(.023,.011)*shoulder+maps.xy*(deck?.062:.118);
    if(k==16){
      float a=abs(mod(p.x+10.,2.5)-1.25);
      float end=abs(abs(p.z)-23.035);
      float marker=min(max(a-.146,abs(p.z)-23.053),max(end-.136,a-.54));
      if(abs(p.z)>24.95&&axis.z>.5)marker=min(a-.146,max(abs(p.y+1.406)-.116,a-.519));
      if((p.y< -4.43||abs(p.z)>24.95)&&abs(p.x)<10.15)
        rgb=mix(rgb,vec3(.012,.049,.077),1.-smoothstep(-.012,.003,marker));
      if(abs(p.y+.416)<.09)rgb*=vec3(.23,.48,.56);
    }
    // Uneven bedding makes thin connected puddles on the old mosaic.
    // Recessed grout fills first, then the meniscus climbs the tile.
    float drain=max(abs(p.x)-10.,abs(p.z)-25.);
    float splash=deck?exp(-max(.0,drain)*.736):0.;
    vec2 puddle=q+vec2(.31*cloud,.15*noise2(q*4.47));
    float low=cloud*.643+.284*noise2(puddle*1.37+17.1)+.073*noise2(q*29.);
    float level=low+.106*splash+.017*dust.x-.051*(face-.5)*shoulder;
    float pixel=length(fwidth(q));
    bool walking=deck&&n.y>.94&&abs(p.y)<.012;
    vec2 ripple=vec2(0.);
    if(walking){
      level+=equipmentWater(q,pixel,cloud,dust,rgb);
      level+=tileSpray(q,pixel,joint,dust,ripple);
      // The recess fills between adjacent tiles first. Pin small
      // fingers of water to the grout, softened away at distance.
      level+=.032*joint+.026*splash+.021*maps.y*shoulder;
    }
    float film=deck?smoothstep(.554,.612,level):0.;
    wet=deck?.173+.827*smoothstep(.368,.578,level):.6;
    float pore=smoothstep(.55,.75,level+.04);
    rough=mix(.52,.136,wet)+.063*maps.b+.072*(face-.5)*shoulder;
    rgb*=1.-wet*.243-.097*film;
    rgb=mix(rgb,rgb*.33+vec3(.038,.031,.023),joint);
    slope*=1.-.58*wet;
    rough=mix(rough,.636,joint*(1.-.51*pore));
    slope=mix(slope,.0043*dust.xy+.0021*maps.xy,film*.95);
    rough=mix(rough,.066+.042*maps.b,film);
    if(walking){
      // A broken edge catches the light where the film thins. Dampen
      // the high frequencies once a droplet is smaller than a pixel.
      float crisp=1.-smoothstep(.004,.023,pixel);
      float rim=4.*film*(1.-film);
      slope+=rim*(dust.xw*.035+maps.xy*.016);
      if(crisp>.0){
        vec2 lattice=q*25.;
        vec2 id=floor(lattice);
        float seed=hash21(id+4.661);
        vec2 drop=fract(lattice)-.26-.48*vec2(hash21(id),hash21(id+19.2));
        float r=.039+.103*hash21(id+5.33);
        float dr=length(drop);
        float aa=clamp(pixel*10.,.007,.143);
        float beads=(1.-smoothstep(r-aa,r+aa,dr))*crisp*(1.-film);
        beads*=smoothstep(.896,1.04,seed+.137*wet+.16*rim+.123*dust.x);
        rgb*=1.-beads*.19;
        slope-=drop*beads*1.52;
        rough=mix(rough,.084,beads);
        wet=mix(wet,1.,beads);
      }
      deckTraces(q,pixel,dust,joint,rgb,rough,wet,slope);
      slope-=ripple*(film+.18*wet)*(1.-.64*joint);
    }
  }else if(k==58){
    // Fluted recycled rubber. The centre has been polished by wet feet
    // and holds a broken film where the fine transverse grooves meet.
    vec3 grain=swatch(vec2(1.,1.),.5,q*2.35,maps);
    float lane=abs(p.z-(p.y<3.?10.66:16.28));
    float path=1.-smoothstep(.15,.55,lane+.071*cloud);
    float grooves=seamLine(q.x*75.2,.158);
    float fleck=smoothstep(.15,.37,dust.w+.24*(maps.z-.5));
    float wear=path*clamp(.19+.981*cloud+.133*dust.x,0.,1.);
    float film=smoothstep(.42,.72,cloud+.21*path-.158*grooves+.085*dust.w);
    rgb*=mix(vec3(1.),grain,.43)*(.726+.21*wear+.289*fleck-.26*grooves);
    rgb*=1.-.263*film;
    rough=.83-.22*wear-.295*film;
    wet=.49*film;
    slope=maps.xy*.228+dust.xy*.079;
    slope.x+=(seamLine(q.x*75.2-.15,.088)-seamLine(q.x*75.2+.15,.088))*.162;
  }else if(k==59){
    // Cast terrazzo with a fine brass divider between pours. Dark and
    // pale chips from the same granite as the harbour wall.
    vec3 stone=swatch(vec2(.0),1.,q*1.41,maps);
    float v=abs(p.z-(abs(p.y-5.)<.6||p.y>9.?16.28:10.66));
    float joint=seamLine((p.x-12.713)/.825,.0028);
    float chip=smoothstep(.57,.84,.64*maps.z+.33*dust.x+.36*noise2(q*76.));
    float water=smoothstep(.69,.86,.72*cloud+.31*noise2(q*vec2(2.5,4.7))+.073*dust.w);
    rgb*=mix(vec3(1.),stone,.411)*(.812+.32*dust.w-.285*chip+.136*cloud);
    rgb*=1.-.19*water-.26*smoothstep(.617,.79,v);
    rgb=mix(rgb,vec3(.113,.084,.047),joint*.83);
    rough=.61+.17*maps.z-.28*water;
    wet=.068+.67*water;
    slope=maps.xy*(.149-.089*water)+dust.xy*.081;
  }else if(k==3||k==15){
    vec3 concrete=swatch(vec2(0.),1.,q*.444,maps);
    vec3 trace;
    vec3 mask=swatch(vec2(2.,1.),1.,q*vec2(.312,.219)+.329,trace)*.36;
    float seam=max(seamLine(q.x*.754,.0031),seamLine(q.y*.848,.0031));
    float streak=noise2(q*vec2(5.,.341))*.6+noise2(q*vec2(36.,.713))*.4;
    float age=.088+smoothstep(.63,.862,streak)*(.21+.419*cloud)+.366*mask.r;
    float foot=1.-smoothstep(.0,.829,p.y);
    rgb*=mix(vec3(1.),concrete,.731)*(1.-seam*.39);
    rgb*=mix(vec3(1.),vec3(.461,.305,.194),min(.91,age+.54*foot*cloud));
    rgb*=.923+.201*cloud-.53*mask.g;
    rough=.748+.17*maps.b;
    slope=maps.xy*.49+dust.xy*.059;
  }else if(k==11||k==24||k==10||k==0||k==9||k==5||k==6){
    bool ship=k==11;
    bool bare=k==5||k==6||k==24;
    vec2 screenUV=q*(ship?.194:k==24?.469:1.101);
    vec3 scale=texture(oxide,screenUV).rgb;
    vec3 rust=texture(roughOxide,screenUV).rgb;
    vec3 paint=swatch(bare?vec2(1.5,1.):vec2(1.,1.),.5,q*1.73,maps);
    vec2 pitting=uv-.5;
    float wall=max(abs(pitting.x),abs(pitting.y));
    float edge=smoothstep(.431,.51,wall);
    float damage=smoothstep(.479,.614,.47*scale.r+.335*cloud+.112*noise2(q*17.)+.121*edge+.053*dust.w);
    if(ship){
      // Wear is fixed in ship coordinates. Oxide pools at the butt
      // welds and leaves streaks in the direction of the flow.
      vec2 strake=vec2(p.x+.49*p.y,p.z);
      float wash=noise2(strake*vec2(4.41,.226)+.15*cloud);
      float flow=noise2(strake*vec2(18.71,.791)+.09*wash);
      float runoff=smoothstep(.43,.88,.68*wash+.32*flow+.21*edge);
      float growth=smoothstep(.48,.83,.5*cloud+.22*wash+.25*flow+.13*edge);
      damage=clamp(.069+damage*.66+.243*runoff+.21*edge,0.,.86);
      rgb*=.65+.54*cloud+.13*flow-.19*edge;
      rgb=mix(rgb,vec3(.039,.057,.032),.589*growth);
      rgb+=vec3(.038,.03,.019)*smoothstep(.734,.813,flow+.08*cloud)*runoff;
    }
    rgb*=mix(vec3(1.),paint,ship?.293:bare?.375:.51);
    if(bare){
      metal=k==24?.81:.91;
      rough=(k==24?.284:.137)+.144*damage+.104*(maps.b-.3);
      slope=maps.xy*.14;
      if(k==24){
        float polish=smoothstep(1.041,1.36,length(p.xy))*(1.-smoothstep(.008,.066,min(min(uv.x,1.-uv.x),1.-uv.y)));
        rgb=mix(rgb,vec3(.032,.145,.116),smoothstep(.451,.676,cloud)*.81*(1.-polish));
        rgb=mix(rgb,vec3(.784,.494,.132),polish*.67);
        rough*=.94-.32*polish;
      }
    }else{
      metal=k==10?.673:.121;
      rough=(k==9?.235:ship?.538:.351)+.157*maps.b;
      slope=maps.xy*(ship?.21:.313);
    }
    float pocks=clamp(damage*(ship?.93:bare?.19:.8),0.,1.);
    rgb=mix(rgb,scale*vec3(.739,.429,.227),pocks);
    slope+=pocks*(rust.xy-.5)*.51;
    rough=mix(rough,.772,pocks);
    if(ship)rough=.377+.126*cloud+.204*pocks;
    if(bare){
      // A wiped band interrupts oxidation on the stainless rails.
      float score=noise2(q*vec2(1.34,98.))*smoothstep(.32,.68,cloud);
      rough+=.096*score;
      slope.y+=.038*score;
    }
  }else if(k==4){
    // Wavy varnish and bleached edges on slats, with worn islands
    // of gloss around the more heavily handled areas.
    vec2 g=q*vec2(.474,2.103);
    g.y+=.033*noise2(q*vec2(1.73,3.54))+.015*cloud;
    vec3 paint=swatch(vec2(1.5,1.5),.5,g,maps);
    float edge=max(abs(uv.x-.5),abs(uv.y-.5));
    float grey=smoothstep(.595,.82,.59*cloud+.41*maps.z+.17*smoothstep(.446,.496,edge));
    float sheen=smoothstep(.31,.77,.53*cloud+.45*noise2(q*vec2(2.84,16.3)));
    rgb*=mix(vec3(1.),paint,.81)*(.959+.11*sheen);
    rgb=mix(rgb,rgb*vec3(.766,.87,1.06)+vec3(.086,.067,.041),grey*.63);
    slope=maps.xy*(.149+.146*grey);
    rough=.191+.253*maps.z+.094*grey+.076*sheen;wet=.23;
  }else if(k==8||k==21||k==26||k==27||k==31){
    bool hide=k==26;
    vec3 yarn=swatch(vec2(1.,1.5),.5,q*(hide?2.36:3.148)+uv*.12,maps);
    float creases=noise2(q*vec2(74.3,25.9)+cloud*1.35);
    float fade=smoothstep(.491,.816,.59*cloud+.27*creases+.305*maps.z);
    rgb*=mix(vec3(1.),yarn,hide?.41:.87)*(.904+.173*cloud);
    if(hide){
      // Pebbled leather ages towards a lighter, more diffuse finish.
      rgb+=fade*vec3(.011,.009,.006);
      rough=.561+.128*maps.z+.119*fade;
      slope=maps.xy*.247+dust.xy*.072;
    }else{
      rough=k==21?.833:.89+.08*maps.z;
      slope=maps.xy*.432+dust.xy*.089;
      if(k==31)rgb*=.896+.169*creases;
      if(k==27){
        rgb*=.87+.104*cos(q.y*32.);
        if(p.z>34.6&&p.z<34.81)rgb=wardrobeMark(rgb,vec2(-11.35-p.x,p.y),dust.a+.5);
      }
    }
  }else if(k==13||k==38){
    rgb*=texture(ink,uv).rgb*(.956+.088*cloud);
    rough=.48;
  }else if(k==60){
    // Toasted crust, with small blisters that fall away at table distance.
    vec2 flakes=q*334.;
    float detail=1.-smoothstep(.42,1.37,length(fwidth(flakes)));
    float flour=noise2(flakes)-.5;
    float toast=noise2(q*57.)-.5;
    rgb*=1.+vec3(.32,.54,.73)*toast+detail*.36*flour;
    rough=.542+.16*toast+detail*.16*flour;
    slope=dust.xy*.123+detail*.22*vec2(flour,noise2(flakes+24.14)-.5);
  }else if(k==61){
    // Stagger the seeds and fade them as soon as the berry gets small.
    vec2 grid=uv*vec2(14.,8.);
    float aa=length(fwidth(grid));
    grid.x+=.5*mod(floor(grid.y),2.);
    vec2 d=(fract(grid)-.5)*vec2(1.37,1.);
    float visible=(1.-smoothstep(.29,.98,aa))*smoothstep(.05,.21,min(uv.y,1.-uv.y));
    float dent=(1.-smoothstep(.08,.31,length(d)))*visible;
    float seed=(1.-smoothstep(.032,.16,length(d)))*visible;
    rgb*=.99+.25*(noise2(q*114.)-.5)-.28*dent;
    rgb=mix(rgb,vec3(.93,.51,.12),.64*seed);
    rough=.29+.072*dent;
    slope=dust.xy*.059-d*1.76*dent;
  }else if(k==34){
    // Waxy fruit skin. Filter the pores before they fall below a pixel.
    vec2 pore=q*512.;
    float detail=1.-smoothstep(.41,1.47,length(fwidth(pore)));
    float pits=noise2(pore)-.5;
    float blush=noise2(q*52.)-.5;
    rgb*=1.+.21*blush+detail*.29*pits;
    rough=.374+.114*blush+detail*.16*pits;
    slope=dust.xy*.047+detail*.135*vec2(pits,noise2(pore+17.81)-.5);
  }else if(k==40){
    rough=.135;
    slope=dust.xy*.014;
  }else if(k==14||k==23||k==28){
    float salt=smoothstep(.447,.844,.77*cloud+.31*noise2(q*vec2(26.,3.)));
    rough=.053+.126*salt;
    slope=dust.xy*(.009+.013*salt);
    if(k==14&&axis.y<.46){
      // Fine beads and longer salt runs, in metres so the silhouettes
      // do not stretch with the size of the glazing.
      vec2 cell=q*vec2(47.,39.);
      vec2 id=floor(cell);
      float a=hash21(id),b=hash21(id+6.32);
      vec2 bead=fract(cell)-.21-.56*vec2(a,b);
      float width=length(fwidth(cell));
      float m=(1.-smoothstep(.12,.19,length(bead)))*smoothstep(.7,.92,a+salt*.19)*(1.-smoothstep(.19,.62,width));
      slope+=bead*3.8*m;
      wet=.28*salt+.63*m;
    }
  }else{
    vec3 mask=swatch(vec2(1.,1.),.5,q*2.39,maps);
    rgb*=mix(vec3(1.),mask,.217);
    rough=k==7?.77:k==22?.814:k==20?.613:k==19||k==33?.72:.253+.088*cloud;
    if(k==18||k==32){
      rough+=.128*maps.z;
      rgb*=.938+.131*cloud;
    }
    if(k==32){
      // A mould parting line around the flange and a shaded cord bore.
      float v=min(uv.y,1.-uv.y);
      float bead=seamLine(v-.253,.009);
      float wear=smoothstep(.03,.20,v)*(1.-smoothstep(.325,.42,v));
      rgb*=(.66+.34*smoothstep(.0,.13,v))*(1.+.065*wear+.075*bead);
      rough+=.048*wear+.055*dust.x-.062*bead;
    }
    slope=maps.xy*.148;
  }
  vec3 bump=slope.x*tangent+slope.y*bi;
  n=normalize(n+bump-n*dot(n,bump));
  rough=clamp(rough,.058,.978);
}
`,Oo=`precision highp float;
invariant gl_Position;
in vec3 position;
out vec3 waterPoint;
uniform mat4 largeVP;
uniform int sheet;
#include <lane>
#include <ocean>
void main(){
  vec2 p=position.xy;
  float h=tide.x;
  if(sheet==0){
    p*=vec2(10.02,25.02);
    h+=impactAt(p).z+swimmerField(p,time).z;
    h+=textureLod(poolField,p/5.75,0.).z+.011*sin(3.18*time+2.01*p.y-1.7*p.x);
  }else{
    if(sheet!=3)p=eye.xz+p*(22.+p*p*312.);
    float wave=textureLod(oceanField,p/18.,0.).z;
    if(sheet==1)wave+=washAt(p,.0).z;
    if(sheet==2)wave+=swimmerField(p,time).z+cargoWave(p).x;
    if(sheet==3)wave+=linerWave(p).x;
    if(sheet==3)h=-1.52+.63*swell(p)+wave;
    else{
      // The lens rides the resolved swell. Fade out sub-grid chop (and
      // the swimmer's own bow wave) inside the near clip distance.
      float rise=sheet==1?.61:1.;
      float nearLens=smoothstep(.12,1.08,length(p-eye.xz));
      h=(sheet==1?tide.y:tide.z)+rise*swell(p)+nearLens*wave;
    }
  }
  waterPoint=vec3(p.x,h,p.y);
  gl_Position=largeVP*vec4(waterPoint,1.);
}
`,_o=`precision highp float;
precision highp int;
in vec3 waterPoint;
out vec4 result;
uniform int sheet;
#include <lane>
uniform sampler2D opaqueColor,opaqueDepth,planar;
uniform mat4 largeVP,largeInv,reflectionVP;
uniform float hasMirror,viewThroughPool;
#include <ocean>
#include <brine>
#include <boundary>
#define COAST
#include <sun>
uniform mat4 seaVP;
uniform sampler2D seaColor,surfChart;
uniform float hasSea;
uniform vec4 boat[18];
uniform vec2 pixel;
float sat(float r){return clamp(r,0.,1.);}
#include <visitor>
vec3 recover(vec2 uv){
  vec4 h=largeInv*vec4(uv*2.-1.,textureLod(opaqueDepth,uv,0.).x*2.-1.,1.);
  return h.xyz/max(1.e-6,h.w);
}
// Undo the mean-interface projection for absorption and the swimmer's
// shadow. Normals from the travelling waves add their local deflection.
vec3 poolHit(vec3 p){
  if(viewThroughPool>.0&&p.y<tide.x){
    vec3 reach=p-eye;
    float t2=dot(reach.xz,reach.xz)/max(.00001,reach.y*reach.y);
    float k=.75019*inversesqrt(1.+.437215*t2);
    p.y=tide.x-(tide.x-p.y)/mix(1.,k,viewThroughPool);
  }
  return p;
}
// A pixel spans a box of reflected directions. Its mean angular
// variance is the sum of the two squared spans divided by 12 per
// axis, averaged over both axes. Widen only the narrow sun image.
float solarGlint(vec3 ray,float cosine,float power){
  vec3 dx=dFdx(ray),dy=dFdy(ray);
  float variance=min(.002,(dot(dx,dx)+dot(dy,dy))/24.);
  float filtered=power/(1.+power*variance);
  // The hemispherical integral of cos^p is 2 pi / (p + 1).
  return pow(cosine,filtered)*((filtered+1.)/(power+1.));
}
// Foam is tied to the real waterline. The long incoming wave compresses
// the edge. Broken remnants spread downwind with the backwash, so they
// do not stay locked to a depth discontinuity as the camera moves.
float shoreline(vec3 p,float reach,float slap,vec4 surf,float seaLevel){
  if(reach>3.32&&slap<.012)return .0;
  vec2 flow=p.xz+surf.xy*.183;
  vec2 st=mat2(.91,-.414,.414,.91)*flow;
  vec2 advection=st-vec2(.159,.216)*time;
  float speckle=noise2(advection*vec2(4.23,7.27)+surf.xy*.31);
  float patches=noise2(advection*.89+vec2(.103,-.113)*time);
  float breaker=smoothstep(-.086,.171,p.y-seaLevel+.087*surf.z);
  float current=sin(reach*4.86-time*1.961+st.x*.83+patches*2.7);
  float edge=max(.0,reach+.34*(patches-.5)+.19*(speckle-.5)+.096*current);
  float pulse=.31+.41*breaker+.38*patches;
  float front=exp(-edge*(3.25-1.6*breaker));
  float backwash=exp(-edge*1.252)*smoothstep(.21,.89,current)*.38;
  float bubbles=smoothstep(.35,.76,.53*speckle+.37*patches+.19*surf.w-.056*edge);
  return clamp((front*pulse+backwash)*(.093+.817*bubbles)+slap*bubbles*.46,.0,.94);
}
void main(){
  vec3 p=waterPoint,V=normalize(eye-p);
  float d=length(eye-p);
  bool pool=sheet==0,underside=sheet==1;
#ifdef HARBOUR
  const bool harbour=true;
  if(abs(p.x)<17.59&&p.z> -28.81&&p.z<34.83)discard;
#else
  const bool harbour=false;
#endif
  // The lens medium is constant across a frame, including the near
  // face of an oncoming wave whose crest rises above the viewer.
  bool wet=pool?eye.y<tide.x:harbour?eye.y< -1.52:underside?
    eye.y>tide.y+.61*swell(eye.xz):eye.y<tide.z+swell(eye.xz);
  float side=wet!=underside?-1.:1.;
  float hull=100.,slap=0.;
  vec4 impulseWave=vec4(.0);
  vec4 surf,liner=vec4(0.);
  if(pool){
    surf=texture(poolField,p.xz/5.75);
    impulseWave=impactAt(p.xz);
    surf.xy+=clamp(impulseWave.xy,vec2(-.68),vec2(.68));
    surf.xy+=texture(poolField,p.zx*.413+time*.017).yx*.339;
  }else{
    surf=texture(oceanField,p.xz/18.);
    surf.xy+=texture(oceanField,p.zx*.169-time*.022).yx*.393+swellSlope(p.xz)*(underside?.61:harbour?.63:1.);
    if(harbour){
      vec2 chop=texture(oceanField,(p.xz*mat2(.8,.6,-.6,.8))*.284+vec2(-.008,.01)*time).rg;
      // The short fetch inside the mole limits the long swells. Fine
      // capillaries move faster than the blue-green swell underneath.
      liner=linerWave(p.xz);
      vec2 wind=mat2(.917,-.4,.4,.917)*p.xz;
      float breeze=noise2(wind*vec2(.073,.151)-time*vec2(.157,.012));
      vec2 secondary=texture(oceanField,wind*vec2(.191,.611)+time*vec2(-.031,.057)).yx;
      surf.xy=.85*surf.xy+(.39+.43*breeze)*chop+(.146+.354*breeze)*secondary+liner.yz;
      // The moored hulls scatter incident crests into short reflected
      // packets. Work in each boat's rolling waterline frame and use
      // the gap to the incoming wave to drive the small burst of foam.
      for(int i=0;i<9;i++){
        vec4 vessel=boat[2*i],frame=boat[2*i+1];
        vec2 vec=p.xz-vessel.xy;
        if(max(abs(vec.x),abs(vec.y))>vessel.w+5.||frame.z<-.96)continue;
        mat2 basis=mat2(frame.x,frame.y,-frame.y,frame.x);
        vec2 rel=basis*vec;
        float offset=frame.z+frame.w*rel.y-(p.y+1.52);
        float edge=(length(rel/vessel.zw)-1.)*vessel.z;
        hull=min(hull,edge);
        float surfaceWeight=1.-smoothstep(.0,4.7,abs(edge));
        float amp=surfaceWeight*clamp(.17+3.46*abs(offset),.0,1.3);
        float phase=7.51*edge-5.62*time+.34*rel.y+.95*chop.x;
        vec2 dir=rel/(vessel.zw*vessel.zw);
        dir=transpose(basis)*dir/max(.0001,length(dir));
        surf.xy+=dir*(.089*sin(phase)+.045*cos(phase*1.67))*amp;
        slap+=amp*(1.-smoothstep(.15,1.63,abs(edge)))*max(.0,cos(phase));
      }
    }
  }
  float coastDistance=8.;
  if(harbour||sheet==2){
    vec2 sampleAt=p.xz/384.+.5;
    vec2 distances=textureLod(surfChart,sampleAt,.0).rg*8.;
    float fade=smoothstep(183.,191.7,max(abs(p.x),abs(p.z)));
    coastDistance=mix(harbour?distances.r:distances.g,8.,fade);
    if(coastDistance<3.31){
      // Gradient of the contact chart directs a short, reflected train
      // back from the actual rock face, even when it is off-screen.
      vec2 texel=vec2(1./1536.,.0);
      vec2 a=textureLod(surfChart,sampleAt+texel,.0).rg-textureLod(surfChart,sampleAt-texel,.0).rg;
      vec2 b=textureLod(surfChart,sampleAt+texel.yx,.0).rg-textureLod(surfChart,sampleAt-texel.yx,.0).rg;
      vec2 slope=harbour?vec2(a.r,b.r):vec2(a.g,b.g);
      float impact=cos(coastDistance*7.42-3.18*time+dot(p.xz,vec2(.327,.153)));
      surf.xy+=slope*2.18*impact*exp(-coastDistance*.981);
    }
  }
  vec4 wake=vec4(0.);
  if(underside){
    wake=washAt(p.xz,clamp(log2(max(.01,d)*.031),0.,3.));
    // Capillaries advect around, rather than through, the moving ridges.
    vec2 eddy=mat2(.825,-.565,.565,.825)*(p.xz+.182*wake.xy+.25*surf.xy);
    vec4 ripple=texture(oceanField,eddy*.412+vec2(.041,-.028)*time);
    surf.xy+=wake.xy*.89+(.372+max(.0,wake.w)*.75)*ripple.xy;
    surf.w+=.462*abs(wake.z)+.117*(ripple.w-.9);
  }
  if(sheet==2){
    liner=cargoWave(p.xz);
    surf.xy+=liner.yz+.43*liner.w*texture(oceanField,p.xz*.323+time*vec2(.014,.019)).xy;
  }
  float foam=0.;
  if(pool||sheet==2){
    vec4 swimmer=swimmerField(p.xz,time);
    surf.xy+=swimmer.xy;
    foam+=swimmer.w;
  }
  vec3 n=side*normalize(vec3(-surf.x,1.,-surf.y));
  float nv=max(.0,dot(n,V));
  float f=poolFresnel(nv,wet?1.333:.75019);
  if(wet){
    // Soften the critical cone by the angular footprint of the waves.
    float width=pool?.007:clamp(.015+.56*fwidth(nv),.017,.084);
    f=mix(1.,f,smoothstep(.661,.665+width,nv));
  }
  vec3 ray=reflect(-V,n);
  vec2 uv=gl_FragCoord.xy/vec2(textureSize(opaqueColor,0));
  vec3 behind=recover(uv);
  float dist=length(behind-p);
  vec4 normalRay=largeVP*vec4(surf.x,.0,surf.y,.0);
  vec2 slopeView=normalRay.xy/max(.72,length(normalRay.xy));
  vec2 warp=slopeView*min(1.,dist*.481)*vec2(.024,.043)*side*(underside?.46+.57*clamp(wake.w,.0,1.):1.);
  if(pool&&!wet&&viewThroughPool>0.){
    // The undisturbed image is already bent at the mean waterline.
    // Integrate just the residual deflection over the submerged ray.
    vec3 flatRay=refract(-V,vec3(0.,1.,0.),.75019);
    vec3 bentRay=refract(-V,n,.75019);
    vec2 delta=bentRay.xz/max(.15,-bentRay.y)-flatRay.xz/max(.15,-flatRay.y);
    float reach=clamp(tide.x-poolHit(behind).y,.0,4.41);
    vec4 projected=largeVP*vec4(behind+vec3(delta.x,0.,delta.y)*reach,1.);
    vec2 bend=.5+.5*projected.xy/max(.01,projected.w)-uv;
    warp=mix(warp,bend*inversesqrt(1.+156.*dot(bend,bend)),viewThroughPool*.87);
  }else if(wet&&!harbour){
    // The transmitted bundle opens up as it leaves the water.
    vec3 outRay=refract(-V,n,1.333);
    float reach=min(pool?23.:32.,dist);
    vec4 projected=largeVP*vec4(p+outRay*reach,1.);
    vec2 bend=.5+.5*projected.xy/max(.01,projected.w)-uv;
    vec2 dest=uv+bend;
    vec2 edge=min(dest,1.-dest);
    float visible=smoothstep(.00,.09,min(edge.x,edge.y))*smoothstep(.66,.69,nv);
    // Keep silhouettes continuous at the edge of the screen. A finite
    // displacement is preferable to a point from behind the camera.
    if(!pool){
      bend*=inversesqrt(1.+62.*dot(bend,bend));
      visible*=smoothstep(.02,.42,projected.w)*(underside?.36:.74);
    }
    warp=mix(warp,bend,visible);
  }
  vec2 q=clamp(uv+warp,.001,.999);
  vec3 hit=recover(q);
  if(length(hit-eye)<d-.15){
    q=uv;hit=behind;
  }
  if(pool)hit=poolHit(hit);
  vec4 transmitted=textureLod(opaqueColor,q,.0);
  vec3 scene=transmitted.rgb;
  if(pool||sheet==2)scene*=visitorVisibility(hit+vec3(0.,0.,156.),length(hit-eye),transmitted.a,pixel.y);
  vec3 reflection=skyColor(ray);
  if(harbour&&hasSea>.5){
    // Project the reflected direction into the lower harbour camera.
    // Slope is in world XZ, not in the frame of the display.
    float fade=smoothstep(23.,118.,d);
    vec3 nSea=normalize(vec3(-surf.x,1.08+fade*.68,-surf.y));
    vec3 rSea=reflect(-V,nSea);
    vec4 projected=seaVP*vec4(p+rSea*min(38.,d*.39),1.);
    vec2 m=projected.xy/max(.01,projected.w)*.5+.5;
    float edge=min(min(m.x,m.y),min(1.-m.x,1.-m.y));
    vec3 sky=mix(skyColor(ray),seaDye()*.618,smoothstep(.058,.31,ray.y));
    vec3 reflectSea=textureLod(seaColor,m,.42+1.11*fade).rgb;
    reflection=mix(sky,reflectSea,smoothstep(.0,.034,edge));
  }else if(pool&&wet&&hasMirror<-.5){
    vec3 inv=1./max(abs(ray),vec3(.001));
    vec3 wall=(vec3(10.,0.,25.)-sign(ray)*p)*inv;
    float reach=clamp(min(min(wall.x,wall.z),(4.5+p.y)/max(-ray.y,.01)),0.,32.);
    vec4 projected=reflectionVP*vec4(p+ray*min(reach,3.8+d*.31),1.);
    vec2 m=projected.xy/max(.001,projected.w)*.5+.5;
    vec2 edge=min(m,1.-m);
    vec3 reflected=textureLod(planar,m,.39+smoothstep(5.,30.,reach)*.78).rgb;
    vec3 trans=exp(-vec3(.222,.074,.054)*reach);
    float valid=smoothstep(.0,.026,min(edge.x,edge.y))*smoothstep(.022,.086,tide.x-eye.y);
    reflection=mix(seaDye(),reflected,trans*valid);
  }else if(hasMirror>.5&&!underside&&!wet&&!harbour){
    vec4 projected;
    if(pool){
      // The deck mirror stores 1 + 8 / range in alpha. The ratio of
      // eye-to-wave and eye-to-object distances pins the foot of a
      // ladder, while the reflected sky takes the full angular change.
      vec4 origin=reflectionVP*vec4(p,1.);
      vec4 anchor=origin+reflectionVP[1]*(tide.x-p.y);
      vec2 flatUV=anchor.xy/max(.01,anchor.w)*.5+.5;
      float invRange=max(.0,textureLod(planar,flatUV,.5).a-1.)*.125;
      projected=mix(reflectionVP*vec4(ray*d,0.),origin,min(1.,d*invRange));
    }else projected=reflectionVP*vec4(p+ray*min(6.,d*.24),1.);
    vec2 m=projected.xy/max(.001,projected.w)*.5+.5;
    float edge=min(min(m.x,m.y),min(1.-m.x,1.-m.y));
    float level=.33;
    if(pool){
      // Long reflections spread a small ripple over many mirror texels.
      // Filter the projected footprint before the sun reaches bloom.
      vec2 span=fwidth(m)*vec2(textureSize(planar,0));
      level=clamp(.5*log2(max(1.,.36*dot(span,span))),.33,2.24);
    }
    reflection=mix(reflection,textureLod(planar,m,level).rgb,smoothstep(-.006,.032,edge));
  }
  vec3 col;
  float shine=max(.0,dot(ray,sunDir));
  if(harbour){
    // Wind and capillary waves brighten near the quay and the trawlers.
    float gap=max(.0,min(coastDistance,hull));
    float breaker=shoreline(p,coastDistance,slap,surf,-1.52);
    if(hull<1.38){
      // Only a narrow meniscus along a stationary boat. A continuous
      // white wake belongs to a ship under way.
      breaker+=.117*exp(-4.3*abs(hull))*smoothstep(.43,1.36,surf.a);
    }
    if(liner.w>.001){
      float froth=noise2(1.411*p.xz-time*vec2(.61,.049)+surf.xy*.87);
      breaker+=liner.w*smoothstep(.33,1.2,froth+.33*surf.a);
    }
    breaker=clamp(breaker,.0,1.);
    float occlude=1.-.52*exp(-gap*1.62);
    vec3 tideColor=mix(vec3(.012,.098,.101),vec3(.002,.012,.021),night);
    tideColor*=mix(.65,1.28,smoothstep(.386,1.3,surf.a));
    vec3 deep=mix(vec3(.009,.051,.056),vec3(.001,.006,.013),night);
    vec3 body=mix(tideColor,deep,smoothstep(.38,2.5,p.y-hit.y));
    vec3 trans=exp(-vec3(1.11,.66,.55)*max(.0,dist));
    // At grazing incidence the wave crests hide rear-facing facets.
    // The projected normal distribution broadens with distance.
    float fresnel=.022+.978*pow(clamp(1.-max(V.y*.37,nv*.88+V.y*.12)-.013,0.,1.),4.8);
    float vis=coastSun(p,vec3(0.,1.,0.))*blockade(p);
    float crest=smoothstep(-.159,.24,p.y+1.52);
    // Skylight still picks out capillary ridges under the moving shadow.
    // Only the parallel sunlight follows the sharp edge of the liner.
    float flash=vis*(1.-.874*eclipse);
    body*=.342+.467*flash+.147*crest+.149*clamp(surf.w,.27,1.45);
    body+=vec3(.003,.031,.029)*(1.-night)*crest*flash;
    body*=1.-.49*eclipse;
    float ridge=clamp(dot(surf.xy,vec2(-1.064,1.927))+.48,.0,1.38);
    body+=vec3(.002,.012,.014)*ridge*ridge*(.54+.46*flash)*(1.-night*.92);
    col=mix(mix(body,scene,trans),reflection,.031+fresnel*.912);
    vec3 glint=sunRadiance()*(solarGlint(ray,shine,1602.)*5.29+pow(shine,130.)*.091);
    col+=glint*flash;
    col*=occlude;
    vec3 froth=mix(vec3(.169,.267,.277),vec3(.851,.76,.574),vis)*(1.-night*.921);
    col=mix(col,froth,breaker*.81);
    col*=1.-.14*eclipse;
    if(d>124.){
      // Continue the sea into the same bank of mist as the sky. The
      // very last ring resolves into the exact sky, glints and all.
      vec3 horizon=coastalHaze(skyColor(-V),-V,max(.0,dot(-V,sunDir)));
      if(d>276.)horizon=mix(horizon,textureLod(opaqueColor,uv,.0).rgb,smoothstep(276.,342.,d));
      col=mix(col,horizon,smoothstep(124.,274.,d));
    }
  }else if(underside&&!wet){
    float r=length(hit-p);
    float cargo=(1.-smoothstep(29.,41.,hit.y))*(1.-step(.999998,textureLod(opaqueDepth,q,0.).x));
    cargo*=1.-smoothstep(110.,184.,r);
    // Looking from the air gap into the lower face of the sea. The
    // changing slope both reflects the horizon and opens a refracted
    // window to the brighter water above. Retain the darker troughs.
    float sunward=max(.0,dot(-V,sunDir));
    float skyGate=glintGate(p.xz);
    vec3 through=refract(-V,n,.7502);
    vec3 glareDir=normalize(vec3(-.052,-.215,-1.));
    float crown=max(.0,dot(ray,glareDir));
    float solar=pow(crown,825.)*4.86+pow(crown,132.)*.245;
    float shimmer=clamp(surf.w*.49-.21,0.,1.4);
    vec2 gather=p.xz+through.xz*4.2;
    vec4 shortSea=texture(oceanField,gather*.074+.066*surf.xy);
    float ridge=clamp(dot(surf.xy,vec2(-1.65,1.79))+.767,.081,2.);
    float fold=clamp(.24*shortSea.a+.349*surf.w+.25+shimmer*.61,.21,2.52);
    float skyTint=smoothstep(.02,.84,nv);
    vec3 body=mix(vec3(.002,.021,.036),vec3(.008,.123,.16),skyTint);
    float milk=clamp(wake.w,0.,1.);
    float keel=clamp(-wake.w,0.,1.);
    float openWater=1.-keel*.882;
    body*=ridge*fold*(.17+.83*openWater);
    body+=vec3(.021,.164,.148)*pow(max(0.,2.05*shortSea.z+.69*through.y),3.)*openWater;
    vec3 gleam=mix(vec3(.069,.114,.139),vec3(.183,.34,.395),smoothstep(.032,.19,-ray.y));
    gleam*=.28+.72*pow(1.-abs(ray.y),6.);
    // The local sun image on the underside of the swell. A second,
    // weaker lobe comes from the bright far side of the water.
    vec3 imageDir=normalize(vec3(-.055,.712,-.718));
    float sunWindow=max(.0,dot(through,imageDir));
    float facet=pow(sunWindow,1478.)*(.46+shimmer);
    float glitter=pow(max(0.,dot(ray,normalize(vec3(-.49,-.48,-.77)))),183.);
    float silver=pow(max(0.,1.-abs(ray.y)),14.);
    vec3 shineBlue=vec3(.31,.741,.802)*(silver*(.379+shimmer*.6)+glitter*1.72);
    vec3 amber=vec3(1.,.559,.217)*(solar+pow(sunward,117.)*.36+facet*skyGate*skyGate*13.8);
    vec3 sea=mix(body,gleam,.73*f)+shineBlue*(.68+milk);
    vec3 daylight=mix(vec3(1.),vec3(.052,.109,.154),eclipse)*(1.-night*.884);
    sea*=daylight;
    float cool=max(.0,dot(through,normalize(vec3(.357,.821,-.447))));
    sea+=vec3(.132,.747,.764)*(shimmer*.61+.236)*pow(cool,76.)*daylight;
    // A close hull breaks the surface. Distant pinnacles behind it
    // travel through metres of blue water, losing red first. At grazing
    // angles most of the view comes from the moving lower interface.
    float grazing=.31*f*smoothstep(3.63,26.34,r);
    float thickness=.124*r+.274*max(.0,r-24.);
    vec3 trans=exp(-seaExtinction()*thickness);
    col=mix(sea,scene,trans*cargo*(.963-grazing));
    // White bubbles accumulate on the downstream slope. Break out a
    // twisting translucent edge from the quieter, blue aerated core.
    float clots=texture(oceanField,(p.xz+.79*wake.xy)*.317+time*vec2(.031,.076)).a;
    float froth=smoothstep(.34,1.17,milk*(.362+.53*surf.w+.57*clots));
    vec3 brine=vec3(.307,.559,.565)*(.38+.45*clots+.359*ridge)*daylight;
    col=mix(col,brine,sat((froth*.838+.193*milk)*(1.-keel)));
    col+=amber*blackout()*(1.-cargo*.78)*openWater;
    col=mix(col,scene,smoothstep(48.,156.,d)*(1.-cargo));
  }else if(!wet){
    float depth=max(.0,p.y-hit.y);
    float distanceInWater=clamp(length(hit-p),.012,80.);
    vec3 absorb=pool?vec3(.374,.102,.069):vec3(.27,.114,.082);
    vec3 trans=exp(-absorb*distanceInWater);
    vec3 dye=seaDye()*(pool?1.27:.66);
    vec3 refraction=scene*trans+dye*(1.-trans);
    col=mix(refraction,reflection,f);
    // Outside both lobes only the whitewater needs the shadow map.
    // Even the broad tail contributes under 3e-8 here at full sun.
    float visible=.0;
    if(shine>.69||foam!=.0||impulseWave.w>.001||liner.w>.004)visible=sunlight(p,n);
    col+=sunRadiance()*(solarGlint(ray,shine,1481.)*2.9+pow(shine,47.)*.044)*visible;
    col+=foam*vec3(.36,.533,.59)*(.29+.71*visible);
    if(pool&&impulseWave.w>.001){
      float froth=clamp(impulseWave.w*(.53+.47*noise2(p.xz*245.)),.0,.84);
      vec3 air=vec3(.66,.826,.85)*(.27+.67*visible)*(1.-.91*night)*(1.-.7*eclipse);
      col=mix(col,air,froth);
    }
    if(sheet==2&&liner.w>.004){
      vec2 jet=p.xz+.286*time*ship.zw+.58*surf.xy;
      float floc=noise2(jet*.891)+.49*noise2(jet*4.74)+.18*surf.w;
      float air=smoothstep(.285,1.19,liner.w*(floc+.36));
      vec3 foamLight=mix(vec3(.107,.273,.286),vec3(.817,.833,.76),air);
      foamLight*=mix(vec3(1.),vec3(.076,.124,.173),night)*(.57+.43*visible);
      col=mix(col,foamLight,clamp(.27*liner.w+.82*air,.0,.93));
    }
    if(sheet==2&&coastDistance<3.32){
      float wash=shoreline(p,coastDistance,.0,surf,tide.z);
      float exposed=.49+.51*max(.0,dot(n,moonDir()));
      vec3 froth=mix(vec3(.51,.589,.565),vec3(.076,.124,.159)*exposed,night);
      col=mix(col*(1.-.46*exp(-coastDistance*1.96)),froth,wash);
    }
    if(sheet==2&&night>.001){
      // A broken specular path, not a painted white disc on the surface.
      vec3 lampDir=normalize(lighthouse-p);
      float flash=lanternLight(p);
      float sheen=pow(max(.0,dot(ray,lampDir)),106.);
      col+=lampWhite*flash*(.042+sheen*1.63);
      float lunar=max(.0,dot(ray,moonDir()));
      col+=vec3(.42,.674,.91)*night*(pow(lunar,887.)*.73+.047*pow(lunar,47.));
    }
  }else if(pool){
    vec3 internal=hasMirror<-.5?reflection:seaDye()*(.41+.635*surf.w);
    col=mix(scene,internal,f);
    col+=sunRadiance()*pow(shine,423.)*.16;
  }else{
    vec3 internal=internalSea(p,ray,surf,!underside);
    if(sheet==2){
      vec3 outRay=refract(-V,n,1.333);
      // A wave facet can image the moon inside Snell's window. Keep
      // the actual light tower and ship silhouettes in the same window.
      float skyDepth=textureLod(opaqueDepth,q,.0).x;
      float horizon=smoothstep(.001,.08,outRay.y);
      float sunCos=max(.0,dot(outRay,sunDir));
      float moonCos=max(.0,dot(outRay,moonDir()));
      vec3 throughSky=skyColor(outRay);
      throughSky+=vec3(.041,.131,.148)*(1.-.71*night)*horizon;
      throughSky+=vec3(.54,.769,.934)*night*(.23*pow(moonCos,51.)+.87*pow(moonCos,337.)+7.13*pow(moonCos,2124.));
      throughSky+=blackout()*vec3(3.21,1.83,.77)*(pow(sunCos,130.)+4.9*pow(sunCos,1373.));
      throughSky*=.78+.22*clamp(surf.w,.27,2.38);
      scene=mix(scene,throughSky,smoothstep(.999984,.999999,skyDepth));
      scene+=lampWhite*lanternLight(p)*(.083+.43*smoothstep(.83,1.,nv));
    }else{
      // The layer on the other side is the real pool. Its underwater
      // tiles and deck lights are already in the refraction image.
      float veil=clamp(wake.w,.0,1.);
      scene=mix(scene,vec3(.203,.436,.469)*(1.-night*.866),veil*.67);
      internal*=.77+.39*clamp(surf.w,.0,2.04);
    }
    col=mix(scene,internal,f);
  }
  result=vec4(clamp(col,vec3(.0),vec3(58.)),.24);
}
`,No=`precision highp float;
in vec2 uv;
out vec4 result;
uniform mat3 rays;
uniform float harbourMirror;
#include <ocean>

// Wind shears the upper wisps faster than the bases. Sample on a
// cylinder around the observer, with no seam at the back of the bay.
float cumulus(vec3 q){
  vec2 h=q.xz*vec2(1.,.817)+vec2(.124,-.18)*q.y;
  vec2 w=h*.57+vec2(.117,.598)*q.y;
  float mass=.49*noise2(w)+.242*noise2(h*1.49);
  w+=.47*vec2(mass,noise2(h*2.35));
  return mass+.162*noise2(w*4.77)+.069*noise2(h*10.47)+.037*noise2(w*32.);
}
void main(){
  vec3 dir=normalize(rays*vec3(uv,1.));
  float facing=max(.0,dot(dir,sunDir));
  vec3 color=skyColor(dir);
  float horizon=max(dir.y,.001);
  float clouds=.0;
  if(dir.y>-.025&&dir.y<.38){
    float storm=smoothstep(.22,.91,weather);
    vec3 sector=vec3(dir.x*13.7,horizon*54.,dir.z*13.7)+vec3(.014*time,18.,.004*time);
    float h=dir.y+.011*sin(4.1*dir.x)+.008*sin(dir.z*6.8);
    float base=1.-smoothstep(.043+.071*storm,.113+.181*storm,h);
    float shape=cumulus(sector);
    float thick=shape*.64+base*.32+.093*storm;
    float depth=smoothstep(.553,.664,thick)*smoothstep(-.006,.034,h);
    float up=cumulus(sector+vec3(-.06,.269,-.12));
    float fire=smoothstep(.56,.968,facing)*(.4+.6*smoothstep(-.013,.071,h));
    float edge=clamp(.17+3.46*(shape-up),.0,1.2);
    vec3 smoke=mix(vec3(.123,.14,.205),vec3(.422,.217,.117),fire);
    vec3 back=vec3(1.,.476,.169)*(1.23+4.29*pow(facing,42.));
    vec3 curl=smoke+back*edge*fire+vec3(.151,.114,.125)*(1.-shape);
    vec3 cloudLit=mix(curl,vec3(.016,.039,.061)*(.361+edge),eclipse);
    color=mix(color,mix(cloudLit,vec3(.006,.011,.021)*(.392+edge),night),depth);
    clouds=depth*.87;
    float highBand=smoothstep(.052,.15,h)*(1.-smoothstep(.19,.331,h));
    float wisps=noise2(sector.xz*2.8+vec2(sector.y*1.68+time*.012,0.));
    color+=blackout()*highBand*max(0.,shape+.127*wisps-.49)*vec3(.68,.375,.235);
    // Warm sea mist breaks the hard division between water and sky.
    color+=vec3(.194,.089,.041)*exp(-abs(dir.y-.011)*24.)*blackout()*smoothstep(-.025,.002,dir.y);
  }
  float star=hash21(floor(dir.xz/(abs(dir.y)+.378)*641.));
  color+=night*vec3(.62,.85,1.)*pow(star,640.)*smoothstep(.08,.5,dir.y);
  vec3 moon=moonDir();
  float silver=max(0.,dot(dir,moon));
  color+=night*vec3(.33,.51,.73)*(pow(silver,316.)+.14*pow(silver,34.)+34.*smoothstep(.999918,.999941,silver));
  // The grazing disk is also imaged on the underside of the tide.
  float horizonSun=max(0.,dot(dir,sunDir));
  float disk=smoothstep(.999932,.999962,horizonSun);
  color+=vec3(1.567,.579,.112)*pow(horizonSun,197.)*blackout();
  color+=transmissionAt(eye)*(1.-night)*vec3(1.,.63,.346)*(1.-clouds*.85)*(disk*184.+12.*pow(horizonSun,5704.));
  color=coastalHaze(color,dir,facing);
  if(harbourMirror>.5&&dir.y>.036){
    // Visible between the boat silhouettes. Evaluate the far interface
    // directly in the mirror sky so geometry still occludes it at edges.
    float lengthToSea=(tide.y-eye.y)/max(.036,dir.y);
    vec2 p=eye.xz+lengthToSea*dir.xz;
    float level=clamp(log2(lengthToSea*.079),.0,4.42);
    vec4 chop=textureLod(oceanField,p/18.,level);
    vec4 eddy=washAt(p,min(level,3.8));
    vec2 slope=.61*swellSlope(p)+chop.xy+.7*eddy.xy;
    vec3 bounceRay=reflect(dir,normalize(vec3(slope.x,-1.,slope.y)));
    float rim=pow(1.-min(1.,abs(bounceRay.y)),9.);
    float fold=clamp(.613+dot(slope,vec2(1.7,-1.16))+.46*chop.a,.26,2.);
    vec3 ceiling=mix(vec3(.012,.093,.132),vec3(.137,.279,.337),rim);
    ceiling*=mix(vec3(1.),vec3(.081,.152,.213),eclipse)*(1.-.861*night)*fold;
    ceiling+=vec3(.047,.094,.112)*max(.0,eddy.w)*(1.-night*.86);
    ceiling*=1.-.826*clamp(-eddy.w,.0,1.);
    float skyFade=smoothstep(.04,.19,dir.y);
    color=mix(color,ceiling,skyFade);
  }
  result=vec4(max(vec3(.0),color),1.);
}
`,Ho=`precision highp float;
precision highp int;
in vec2 uv;
layout(location=0) out vec4 result;
layout(location=1) out vec4 chroma;
uniform mat4 largeInv;
uniform sampler2D depthTex;
uniform float air,occlusion,below;
#include <ocean>
#include <brine>
#include <sun>
#include <lensField>

#include <contactReturn>

vec3 pointAt(vec2 st){
  vec4 h=largeInv*vec4(2.*vec3(st,textureLod(depthTex,st,0.).r)-1.,1.);
  return h.xyz/max(.000001,h.w);
}
float contact(vec3 p,float distanceToEye,vec2 coord,float seed,out vec3 local){
  local=vec3(0.);
  if(occlusion<.01||distanceToEye>63.)return 1.;
  vec3 n=normalize(cross(dFdx(p),dFdy(p)));
  if(dot(n,eye-p)<.0)n=-n;
  float angle=6.283185*seed;
  vec2 axis=vec2(cos(angle),sin(angle));
  vec2 aspect=vec2(1.,float(textureSize(depthTex,0).x)/float(textureSize(depthTex,0).y));
  float radius=clamp(.243/distanceToEye,.004,.137);
  float shadow=.0,nearWeight=.0;
  vec3 inner=vec3(0.),outer=vec3(0.);
  for(int j=0;j<10;j++){
    float t=(float(j)+.57)/10.;
    vec2 sampleUV=coord+axis*aspect*radius*t*t;
    vec3 other=pointAt(sampleUV)-p;
    float d=length(other);
    float weight=max(.0,dot(n,other)/max(.0001,d)-.108)*(1.-smoothstep(.013,.41,d));
    shadow+=weight;
    if(j<5){
      nearWeight+=weight;
      if(weight>inner.z)inner=vec3(sampleUV,weight);
    }else if(weight>outer.z)outer=vec3(sampleUV,weight);
    axis=mat2(-.73737,.67549,-.67549,-.73737)*axis;
  }
  float vis=1.-min(.77,.229*shadow);
  local=contactReturn(coord,inner,outer,nearWeight/max(shadow,1.e-6),vis,distanceToEye);
  return vis;
}
// Intersect the ray with a vertical slice of the suspended sea. Integrate
// only the lit volume, so that a long sightline cannot undersample a
// narrow beam and spread the interleaved shadow noise into the sky.
vec2 shaftRange(vec3 ray,float path){
  vec3 r=1./(sign(ray+1.e-7)*max(vec3(.00001),abs(ray)));
  vec3 a=(vec3(-24.,.0,-32.)-eye)*r;
  vec3 b=(vec3(22.,tide.y,33.)-eye)*r;
  vec3 lo=min(a,b),hi=max(a,b);
  return vec2(max(.0,max(max(lo.x,lo.y),lo.z)),min(path,min(min(hi.x,hi.y),hi.z)));
}
// Integrate a soft, oblique shaft in projected water coordinates. The
// width along the view is derived from the ray angle, with smooth
// truncation where it meets the deck, the water or an opaque object.
float beam(vec2 offset,vec2 direction,vec2 interval,vec2 focus,vec2 radii){
  vec2 q=(offset-focus)/radii,v=direction/radii;
  float k=1./max(.00008,dot(v,v));
  float t=-dot(q,v)*k;
  vec2 across=q+t*v;
  float invWidth=inversesqrt(k);
  vec2 limits=clamp((interval-t)*invWidth*.764+.5,.0,1.);
  limits=limits*limits*(3.-2.*limits);
  return exp(-dot(across,across))*min(26.,1.43/invWidth)*(limits.y-limits.x);
}
vec2 scatter(vec3 ray,float path){
  vec2 range=shaftRange(ray,path);
  if(range.y<=range.x||eclipse>.998||night>.995||tide.y<.0)return vec2(.0);
  vec2 slope=ray.xz+vec2(.39,1.16)*ray.y;
  vec2 start=eye.xz-vec2(.39,1.16)*(tide.y-eye.y)-vec2(-14.86,-4.5);
  vec4 surge=washAt(vec2(-14.86,-4.5),2.);
  vec2 bend=.24*swellSlope(vec2(-14.86,-4.5))+.86*surge.xy;
  start-=bend;
  float plume=beam(start,slope,range,vec2(-.34,.0),vec2(2.61,4.87));
  plume+=.89*beam(start,slope,range,vec2(3.76,-.8),vec2(.57,2.4));
  plume+=.48*beam(start,slope,range,vec2(-3.87,1.5),vec2(.32,2.76));
  plume+=.67*beam(start,slope,range,vec2(1.09,2.31),vec2(.49,2.13));
#ifdef SMALL
  const int count=6;
#else
  const int count=12;
#endif
  float dt=(range.y-range.x)/float(count);
  float level=clamp(log2(max(.5,length(slope)*dt)*3.2),1.38,3.98);
  vec2 energy=vec2(.0);
  for(int i=0;i<count;i++){
    vec3 q=eye+ray*(range.x+(float(i)+.5)*dt);
    vec3 fx=poolShaft(q,level);
    float gate=glintGate(roofAt(q));
    float edge=smoothstep(.0,1.29,tide.y-q.y)*(1.-smoothstep(17.,22.,abs(q.x)))*(1.-smoothstep(27.,32.,abs(q.z)));
    energy+=vec2(gate*min(fx.y*fx.y,4.),min(fx.z,1.6))*edge;
  }
  energy*=dt;
  energy.x=.58*energy.x+plume*(.55+min(.83,.086*energy.x))*clamp(1.+surge.w,.0,1.);
  return energy;
}
// Analytic integral through the revolving lantern. Integrate the Gaussian
// cross-section at closest approach, clipped against this pixel's depth.
// The forward lobe is bright only while looking back into the optic.
float seaBeam(vec3 dir,float depth){
  vec3 axis=lighthouseAxis(),delta=eye-lighthouse;
  float axial=dot(delta,axis),rate=dot(dir,axis);
  vec3 a=delta-axis*axial,b=dir-axis*rate;
  float parallel=max(1.e-6,dot(b,b));
  float t=-dot(a,b)/parallel;
  float inverse=1./(rate<.0?min(-.00001,rate):max(.00001,rate));
  vec2 bounds=(vec2(.72,191.)-axial)*inverse;
  vec2 limits=vec2(max(.0,min(bounds.x,bounds.y)),min(depth,max(bounds.x,bounds.y)));
  if(limits.x>=limits.y)return .0;
  float transit=clamp(t,limits.x,limits.y);
  float path=axial+rate*transit;
  float radius=.215+.028*path;
  vec3 across=a+b*t;
  float radial=dot(across,across)/(radius*radius);
  if(radial>58.)return .0;
  float lengthScale=radius*inversesqrt(parallel);
  // Approximate erf over both the narrow lens core and the outer haze.
  vec2 x=clamp((limits-t)/lengthScale,-30.,30.);
  vec2 erf=x*inversesqrt(x*x+1.57);
  vec2 skirt=x*inversesqrt(x*x+9.42);
  float core=(erf.y-erf.x)*exp(-.5*radial);
  float haze=(skirt.y-skirt.x)*exp(-.0833*radial);
  float integral=lengthScale*1.253*(core+.125*haze);
  float phase=.8+.24*rate*rate+2.7*pow(max(.0,-rate),14.);
  float loss=exp(-.0107*path-.0063*transit)/(radius*radius+.073);
  vec3 airPoint=eye+dir*transit;
  vec2 drift=airPoint.xz+airPoint.y*vec2(.51,-.39)-time*vec2(.36,.68);
  float veil=.49+.47*noise2(.26*drift)+.24*noise2(.058*drift);
  return min(8.,integral*.068*phase*loss*veil)*night;
}
// Single scattering between the two free surfaces. Trace the refracted
// light column through the live slope field. The transport is integrated
// in the existing reduced resolution pass, only for the suspended swim.
vec3 pelagic(vec3 ray,float distanceToHit,float seed,out vec3 trans){
  float rise=tide.z-eye.y;
  float thickness=tide.z-tide.y;
  float limit=(ray.y>0.?rise:thickness-rise)/max(.001,abs(ray.y));
  float path=min(distanceToHit,max(.0,limit+.391));
  vec3 sigma=seaExtinction();
  trans=exp(-sigma*path);
  vec3 light=sunInWater();
  float angle=max(.0,dot(light,ray));
  float forward=pow(angle,7.);
  float sky=smoothstep(-.79,.94,ray.y);
  float deep=clamp(rise/thickness,.0,1.);
  float sun=blackout();
  vec3 noon=mix(vec3(.0013,.017,.024),vec3(.0046,.071,.089),sky);
  vec3 blue=mix(vec3(.00031,.0017,.0038),vec3(.00081,.015,.022),sky);
  vec3 fog=mix(noon,blue,night)*(1.-.729*eclipse)*(.51+.49*(1.-deep));
  vec3 color=(1.-trans)*fog;
  if(air<.01)return color;
#ifdef SMALL
  const int count=7;
#else
  const int count=13;
#endif
  float dt=min(38.,path)/float(count);
  vec3 sum=vec3(.0);
  vec3 gain=mix(vec3(.085,.295,.242)*sun,vec3(.009,.078,.099),night);
  gain+=vec3(.002,.021,.03)*eclipse;
  gain*=.71+1.67*forward+3.4*pow(angle,23.);
  vec3 k=vec3(.045,.037,.036);
  vec3 toward=light/light.y;
  for(int i=0;i<count;i++){
    float s=dt*(float(i)+.29+.42*seed);
    vec3 v=eye+s*ray;
    float depth=max(.0,tide.z-v.y);
    vec2 sampleXZ=v.xz+depth*toward.xz;
    float blur=clamp(1.42+.18*depth,1.5,4.41);
    vec4 waves=textureLod(oceanField,sampleXZ/18.,blur);
    vec2 drift=sampleXZ+waves.xy*.386+vec2(.078,-.119)*time;
    vec4 cloud=textureLod(noiseMap,drift*.0196,3.83);
    float slope=dot(waves.xy+swellSlope(sampleXZ),vec2(-.583,-.813));
    float lobe=smoothstep(.448,.743,.62*cloud.x+.28*cloud.z+.143*cloud.w+1.92*slope);
    float focusedLight=clamp(.29*waves.w+.47*smoothstep(.13,.36,slope),.04,1.46);
    // A slowly changing cluster of windows between wave fronts. Keep
    // adjacent samples of a shaft coherent from surface to swimmer.
    vec2 guide=sampleXZ+vec2(.091,-.038)*time;
    vec4 envelope=textureLod(noiseMap,guide*vec2(.0079,.016),4.13);
    float gap=smoothstep(.34,.605,.83*envelope.x+.324*envelope.z);
    float lightThrough=(.024+(.14+2.99*gap)*lobe*focusedLight)*keelShade(sampleXZ);
    vec3 incident=gain*lightThrough;
    if(night>.001){
      // Follow the moving patch struck by the real lighthouse beam.
      vec2 entry=v.xz+depth*normalize(lighthouse.xz-v.xz+vec2(.0001))*1.085;
      incident+=lampWhite*vec3(.22,.474,.445)*lanternLight(vec3(entry.x,tide.z,entry.y))*(.21+focusedLight);
    }
    sum+=incident*k*exp(-sigma*(s+1.287*depth));
  }
  return color+air*dt*sum;
}
void main(){
  vec2 size=vec2(textureSize(depthTex,0));
  vec2 st=(floor(uv*size)+.5)/size;
  vec3 p=pointAt(st),delta=p-eye;
  float d=max(.0001,length(delta));
  vec3 ray=delta/d;
  float seed=fract(52.982*fract(dot(gl_FragCoord.xy+frame*.7548,vec2(.06711056,.00583715))));
  vec3 local;
  float ao=contact(p,d,st,seed,local);
  if(below>.5&&eye.y>tide.y-.72){
    vec3 extinction;
    vec3 inScatter=pelagic(ray,d,seed,extinction);
    result=vec4(ao*extinction*vec3(-1.,1.,1.),d);
    chroma=vec4(inScatter+local*extinction,1.);
    return;
  }
  float dist=min(d,81.)+.713*clamp(d-81.,.0,170.);
  float phase=pow(max(.0,dot(ray,sunDir)),9.);
  vec3 transmission=exp(-vec3(.0031,.0036,.0039)*dist);
  vec3 fog=mix(vec3(.202,.249,.27),vec3(.681,.384,.172),phase);
  vec3 color=mix(fog*(1.-eclipse*.943),vec3(.007,.017,.024),night)*(1.-transmission);
  float path=min(d,53.);
  float column=.0,light=.0;
  vec2 volume=vec2(.0);
  if(air>.01){
#ifdef SMALL
    const int steps=8;
#else
    const int steps=17;
#endif
    for(int i=0;i<steps;i++){
      float r=(float(i)+.375+.25*seed)/float(steps);
      vec3 q=eye+ray*(path*r);
      float shadow=sunlight(q,vec3(.0));
      column+=shadow;
    }
    column*=path/float(steps);
    if(night>.001)light=seaBeam(ray,d);
    // In the lower pool the wet path still needs the shadow column
    // and lantern, but replaces the entire air-gap scattering term.
    if(below<1.)volume=scatter(ray,path);
  }
  color+=air*(sunRadiance()*(.000052+.000382*phase)*column*(1.-.937*eclipse)+lampWhite*light);
  color+=air*blackout()*(vec3(.047,.031,.016)*volume.x+vec3(.002,.007,.008)*volume.y);
  if(below>.0){
    vec3 wet=exp(-vec3(.237,.085,.064)*d);
    transmission=mix(transmission,wet,below);
    color=mix(color,(1.-wet)*seaDye()*(.734+.328*phase)+column*vec3(.0006,.0023,.0021)+light*vec3(.014,.036,.047),below);
  }
  transmission*=mix(vec3(1.),vec3(.71,.804,.861),eclipse);
  result=vec4(ao*transmission*vec3(-1.,1.,1.),d);
  chroma=vec4(color+local*transmission,1.);
}
`,Zo=`// Signed water height and gradient in pool metres. The same wave packets
// drive the visible surface, acoustic splash rings, floats and caustics.
uniform vec4 wakes[12];
uniform sampler2D impacts;
vec4 swimmerField(vec2 p,float t){
  vec4 field=vec4(0.);
  for(int i=0;i<12;i++){
    vec4 event=wakes[i];
    float age=t-event.z;
    if(age<=.0||age>=3.2)continue;
    vec2 delta=p-event.xy;
    float r=length(delta);
    float q=r-age*1.52;
    if(abs(q)>1.1)continue;
    float a=event.w*exp(-q*q*7.-1.21*age);
    float h=-.015*cos(q*18.)*a;
    field.xy+=delta/max(.012,r)*(.27*a*sin(q*18.)-14.*q*h);
    field.z+=h;
    field.w+=a*.451;
  }
  return field;
}
vec4 impactAt(vec2 p){
  return textureLod(impacts,.5+p/vec2(20.04,50.04),.0);
}
`,$o=`// The west promenade lies outside the basin grid.
// Its tile plane and the pool water use different contact laws.
bool onPromenade(vec4 birth){return birth.x< -10.3;}
float poolHeight(vec2 p){
  return tide.x+textureLod(poolField,p/5.75,0.).z+.011*sin(3.18*time+2.01*p.y-1.7*p.x);
}
// PlaneGeometry splits each quad along its low-low to high-high diagonal.
// The water vertex stage samples the spectrum only at the grid corners.
float poolFacet(vec2 p){
  vec2 stepSize=vec2(20.04,25.02)/poolSegments;
  vec2 grid=p/stepSize,f=fract(grid),lo=floor(grid)*stepSize;
  vec2 side=lo+stepSize*(f.x>f.y?vec2(1.,0.):vec2(0.,1.));
  return poolHeight(lo)*(1.-max(f.x,f.y))+poolHeight(side)*abs(f.x-f.y)
    +poolHeight(lo+stepSize)*min(f.x,f.y);
}
// One Newton correction as the lower pole meets the moving surface.
// Use the undisturbed level here to avoid feeding the new wave back
// into its own arrival time. The same timing drives spray and ripples.
float hitTime(vec4 birth,vec4 flow,vec4 contact,float offset,float speed){
  float t=contact.x;
  if(onPromenade(birth))return t;
  if(abs(offset)<.15){
    float level=poolFacet(birth.xz+flow.xy*t);
    t+=(contact.y-level)*(1.-smoothstep(.033,.15,abs(offset)))/speed;
  }
  return t;
}
float impulse(float speed,float r){
  return clamp(sqrt(6.56*speed*r*sqrt(r)),.31,1.52);
}
`,Ko=`precision highp float;
precision highp int;
in vec2 uv;
out vec4 result;
#include <ocean>

// World-space pressure field. The bow wave, both diverging Kelvin arms,
// transverse packet and the aerated screw race travel in the same frame
// as their hull. Depth here is signed displacement of the LOWER surface.
// The ridge phase is steady relative to a constant-speed boat, while
// capillary foam and propeller swirls are advected back at different speeds.
float bell(float x){return exp(-x*x);}
vec3 passage(vec2 p,int i,vec3 detail){
  vec4 body=fleet[i];
  vec2 q=p-body.xy;
  float radius=i==0?12.8:i==1?4.47:i==2?2.16:1.21;
  float lengthHull=i==0?143.:i==1?25.69:i==2?12.92:6.84;
  float axis=dot(q,body.zw)+(i==0?.0:-.5*lengthHull);
  float crossLane=dot(q,vec2(body.w,-body.z));
  float reach=i==0?84.:i==1?65.:i==2?53.:68.;
  float behind=axis+lengthHull;
  if(behind< -8.||axis>reach||abs(crossLane)>radius+36.)return vec3(0.);

  float scale=i==0?1.8:i==1?1.38:i==2?.86:.72;
  float speed=i==0?1.12:i==1?2.68:i==2?4.69:8.19;
  // Backtrace the source of each wave packet, so the launch can
  // turn while its old wake keeps following the previous course.
  vec4 origin=departure(body,i,max(.0,axis)/speed,speed);
  if(i!=0){
    vec2 lag=p-origin.xy;
    float share=smoothstep(.0,3.8,axis);
    crossLane=mix(crossLane,dot(lag,vec2(origin.w,-origin.z)),share);
    axis=mix(axis,sign(body.z)*q.x-.5*lengthHull,share);
  }
  float curl=.39*sin(.448*p.x+.28*p.y+.571*time)+.27*sin(dot(p,vec2(-.671,.323))+.842*time);
  float side=abs(crossLane+1.53*detail.z+curl*smoothstep(-1.,18.,axis));
  float stem=smoothstep(-.017,.19,behind/lengthHull);
  float width=radius*pow(stem,.456)*(1.-.33*smoothstep(-radius*1.6,.01,axis));
  float shade=(1.-smoothstep(width-.3,width+1.6,side))*stem*(1.-smoothstep(-2.,.98,axis));
  float entry=smoothstep(-1.62*scale,2.4*scale,behind);
  float edge=(side-.72*radius-.352*max(axis,0.))/scale;
  float bow=(side-.29*behind-.3*width)/scale;
  float tail=smoothstep(-radius,1.9,axis)*(1.-smoothstep(.17*reach,reach,axis));
  float front=entry*(1.-smoothstep(.12*lengthHull,.83*lengthHull+12.,behind));
  float crossPhase=axis/scale+.039*side*side+2.18*detail.z;
  float sailAge=clamp(axis/reach,0.,1.);
  float angle=2.42*edge+crossPhase*.143+.36*curl;
  float v=(cos(angle)+.144*cos(angle*2.37+.214*axis))*exp(-abs(edge)*.454);
  float ridge=cos(2.02*crossPhase-.69*curl)*(.92-.37*cos(.52*axis-1.42*side));
  float primary=cos(2.57*bow+.36*detail.x)*exp(-.395*abs(bow));
  float churn=tail*bell(side/(.53*radius+.071*max(axis,.0)+.46));
  float wash=sin(4.14*side-1.87*crossPhase+1.72*speed*time+detail.y*5.6);
  float pressure=bell((side-width)/(1.31*scale))*entry*(1.-smoothstep(-.83,6.,axis));
  float wake=tail*v+front*primary+.47*churn*(ridge+.41*wash);
  float foam=churn*(.67+.29*wash+.72*detail.x)+.56*front*bell(bow)+.24*pressure;
  foam+=.52*tail*bell(edge*1.41)+.082*abs(wake);
  foam*=clamp(.721+1.5*detail.x-.52*detail.y+.24*curl,.18,1.3)*(1.-sailAge*.57);
  // A departed boat is reassigned only once its trail is out of sight.
  // Feather the last curling crests at the edge of the survey.
  float fade=i==0?1.:1.-smoothstep(103.,120.,abs(body.x));
  return vec3(-.338*scale*(wake+.43*pressure),foam,shade)*fade;
}
void main(){
  vec2 p=(uv-.5)*156.;
  vec3 detail=textureLod(oceanField,p/18.,1.).xyz;
  vec3 track=vec3(0.);
  for(int i=0;i<4;i++)track+=passage(p,i,detail);
  track*=1.-smoothstep(.423,.49,max(abs(uv.x-.5),abs(uv.y-.5)));
  track*=1.-smoothstep(217.,228.,time);
  // Differentiate the integrated pressure instead of displacing a decal.
  vec2 slope=vec2(dFdx(track.r)/dFdx(p.x),dFdy(track.r)/dFdy(p.y));
  result=vec4(clamp(slope,-.81,.81),track.r,clamp(track.g-track.b*1.27,-1.,1.7));
}
`,hn=`precision highp float;
in vec2 uv;
out vec4 result;
uniform float time;
const float tau=6.28318530718;

// A periodic deep-water spectrum. Store the slope, elevation and optical
// convergence of each footprint. The two surfaces share the dispersion law
// but have independent fetch, depth and wind.
void main(){
  vec2 slope=vec2(0.);
  vec3 curve=vec3(0.);
  float z=0.;
#ifdef BASIN
  float width=5.75,scale=.0039;
  const int count=32;
#else
  float width=18.,scale=.0194;
  const int count=46;
#endif
  for(int i=0;i<count;i++){
    float fi=float(i);
    float octave=exp2(.127*fi);
    float angle=sin(fi*1.791)*1.21+fi*.232+.41;
    vec2 k=floor(vec2(cos(angle),sin(angle))*(2.85*octave)+.5)*tau;
    float wave=length(k)/width;
    float phase=dot(uv,k)-time*sqrt(9.81*wave+.000073*wave*wave*wave)+fi*43.37;
    float amplitude=scale*pow(octave,-1.056);
    float h=amplitude*sin(phase);
    k/=width;
    slope+=k*(amplitude*cos(phase));
    z+=h;
    curve-=vec3(k.x*k.x,k.x*k.y,k.y*k.y)*h/(1.+.037*wave*wave);
  }
  vec2 diag=1.-curve.xz*1.37;
  float area=diag.x*diag.y-1.37*1.37*curve.y*curve.y;
  result=vec4(slope,z,min(6.,1./(.123+abs(area))));
}
`,Xo={lane:Zo,landing:$o,breeze:Vo,lensField:ja,fish:Po,ocean:Uo,brine:Bo,boundary:$n,sun:Go,wardrobe:Zn,finish:$a+`
`+Eo,visitor:Hn,contacts:wo,irradiance:zo(qo),granite:bo,shore:yo,marine:xo},H=t=>t.replace(/#include <(\w+)>/g,(a,r)=>Xo[r]??a),Z=()=>new O,he=()=>new Te,ue=()=>new kn,An=`
precision highp float;
uniform mat4 projectionMatrix,viewMatrix;
in vec3 position;
void main(){gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`,Cn=`precision highp float;
out vec4 result;
void main(){result=vec4(1.);}`,Yo=`precision highp float;
uniform mat4 projectionMatrix,viewMatrix;
in vec3 position;
in vec2 uv;
out vec2 st;
void main(){
  st=uv;
  gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
}`,Jo=`precision highp float;
in vec2 st;
uniform sampler2D ink;
out vec4 result;
void main(){
  if(textureLod(ink,st,3.).r<.37)discard;
  result=vec4(1.);
}`,Qo=`precision highp float;
uniform sampler2D opaqueColor,opaqueDepth;
out vec4 result;
void main(){
  ivec2 cell=ivec2(gl_FragCoord.xy);
  result=texelFetch(opaqueColor,cell,0);
  gl_FragDepth=texelFetch(opaqueDepth,cell,0).r;
}`;function fn(t,a=!1){const r=t?1536:4096,e=a?r*3/8:r,n=new Pt,i=new wn(r,e,{format:pa,depthTexture:new ca(r,e,da)});i.discardColor=!0;const o=a?new Lt(-219,219,72,-72,.1,530):new Lt(-29,29,17,-17,.1,142),f=new O(...ga).normalize(),c=new O(0,4.1,3);o.position.copy(c).addScaledVector(f,a?265:71),o.lookAt(c),o.updateMatrixWorld();const s=he().multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse),m=X(An,Cn,{},{side:Y,colorWrite:!1});return m.name="Le Grand Large · soleil rasant",{scene:n,map:i,camera:o,dir:f,vp:s,material:m}}function ei(t){const a=.7501875468867217,r=t.x*a,e=t.z*a,n=Math.sqrt(1-r*r-e*e),i=t.y,o=(a*i-n)/(a*i+n),f=(i-a*n)/(i+a*n);return ue().set(r,n,e,(1-.5*(o*o+f*f))*i/n)}function ti(t,a){const r=new Pt,e=t?768:1536,n=new wn(e,e/3,{depthBuffer:!1});n.texture.generateMipmaps=!0,n.texture.minFilter=Ve,n.mipLevels=7;const i=X(An,Cn,{},{side:Y,depthTest:!1,depthWrite:!1});i.name="Le Grand Large · occultation du Noroît";const o=Z().set(0,13,0),f=new Lt(-72,72,24,-24,.1,128);return f.position.copy(o).addScaledVector(a,64),f.lookAt(o),f.updateMatrixWorld(),{scene:r,map:n,camera:f,material:i}}async function xi(t,a,r){const{renderer:e,main:n,colored:i,compact:o}=t,f=await Wo(a,r),c=new Pt,s=fn(o),m=fn(o,!0),h=[],p=new Map,g=H(Io),v=ti(o,s.dir),u=re(1,1,!0),w=re(1,1,!0),z=re(1,1,!0),q=re(1,1,!0),k=re(1,1,!0),x={reflectionVP:b(he()),planar:b(null),hasMirror:b(0)},L=Z().set(0,0,1),P=new qe(Z().set(-9.57,0,30.88),Z().set(-3,3.26,35.14)),R=new qe(Z().set(-9.401,1.012,30.9),Z().set(-4.825,2.658,30.92)),_=new qe(Z().set(-10.4,-5,-25.5),Z().set(10.4,-.01,25.5)),M={},U=[],N=[],E=new xn;function J(l){E.setFromProjectionMatrix(oe.multiplyMatrices(l.projectionMatrix,l.matrixWorldInverse));for(const y of U)y.visible=E.intersectsBox(y.geometry.boundingBox);for(const y of N)y.mesh.visible=y.active&&E.intersectsBox(y.box)}for(const l of[z,q])l.texture.generateMipmaps=!0,l.texture.minFilter=Ve,l.mipLevels=5;const I=re(o?192:384,o?192:384),Q=re(o?384:768,o?384:768),ee=re(o?384:768,o?384:768);for(const l of[I,Q,ee])l.texture.wrapS=l.texture.wrapT=bn,l.texture.generateMipmaps=!0,l.texture.minFilter=Ve,l.mipLevels=6;const d={...t.uniforms,...f,deckMirror:b(0),harbourMirror:b(0),viewThroughPool:b(0),eye:b(Z()),rays:b(new ra),time:b(0),night:b(0),weather:b(0),ship:b(new kn(...xt,Math.sin(Pe),Math.cos(Pe))),stern:b(0),lamps:b(0),tide:b(ue()),eclipse:b(0),below:b(0),occlusion:b(1),gi:b(1),largeVP:b(he()),largeInv:b(he()),solarVP:b(s.vp),solarDepth:b(s.map.depthTexture),sunDir:b(s.dir),coastVP:b(m.vp),coastDepth:b(m.map.depthTexture),poolKey:b(ei(s.dir)),seaVP:b(he()),seaColor:b(null),hasSea:b(0),streamField:b(ee.texture),oceanField:b(Q.texture),poolField:b(I.texture),beam:b(ue()),visitor:b(ue()),wakes:b(new Float32Array(48)),reflectionVP:b(he()),planar:b(null),hasMirror:b(0),opaqueColor:b(u.texture),opaqueDepth:b(u.depthTexture)};d.wave=b(ue()),d.fleet=b(new Float32Array(16)),d.lanternCycle=b(ue()),d.ferry=b(Z()),d.linerMask=b(v.map.texture),d.linerVP=b(he());const le=he().multiplyMatrices(v.camera.projectionMatrix,v.camera.matrixWorldInverse);d.boat=b(new Float32Array([...fo,...ao].flatMap(([l,y,F,S,C])=>[l,y,F,S,Math.cos(C),Math.sin(C),0,0])));const Ae=Za(d,a.spray.deckImpacts),lt=La(d,o),Ge=Co(d,o,H,a.spray),ct=Ge.mesh;let pt=a.spray.count;const dt=Aa(d,o,H),me=we(Qo,d),ce=we(H(No),d),Ee=we((o?`#define SMALL
`:"")+H(Ho.replace("#include <contactReturn>",Kn)),d),Oe=we(H(Ko),d),_e=we(hn,d),Ne=we(`#define BASIN
`+hn,d);me.material.depthWrite=me.material.depthTest=!0,ce.material.depthTest=!0,ce.mesh.layers.enable(2),ce.mesh.renderOrder=1e4;for(const[l,y]of[[me,"transfert"],[ce,"horizon"],[Ee,"embruns"],[Oe,"sillages"],[_e,"houle"],[Ne,"clapot"]])l.material.name="Le Grand Large · "+y;const It=X(H(uo),H(go),d,{side:Y}),Ut=X(Yo,Jo,{ink:f.ink},{side:Y,colorWrite:!1});It.name="Le Grand Large · pins et ajoncs",Ut.name="Le Grand Large · ombres des pins";for(const l of a.batches){const{actor:y,geometry:F,glass:S}=l,C=y+(S?1e3:0);if(l.tag==="sprigs"){Qe(F);const A=new K(F,It);A.matrixAutoUpdate=!1,A.layers.enable(2),U.push(A),c.add(A),m.scene.add(new K(F,Ut));continue}if(l.tag==="forest"&&(F.boundingBox.expandByScalar(.86),F.boundingSphere.radius+=.86),!p.has(C)){const A=ko(y),te=X(H(dn),g,{...d,...S?x:{},member:b(y),vesselMin:b(ue().fromArray(A.min)),vesselMax:b(ue().fromArray(A.max)),vesselBias:b(A.bias)},{side:Y,transparent:S,forceSinglePass:!0,depthWrite:!S});te.name="Le Grand Large · "+(S?"verre":y?"mécanique":"construction"),p.set(C,te)}Qe(F);const j=new K(F,l.tag==="periscope"?Da(d):p.get(C));if(j.matrixAutoUpdate=!1,y>=20&&y<=26&&(j.frustumCulled=!1),y>=27&&y<=29){const[A,te,pe]=[[-.37,5.04,10.5],[-12.4,-15.73,14],[-26.88,-41.24,12]][y-27];F.boundingSphere=new mn(new O(A,20,te),pe)}if((l.tag==="distance"||y>=40&&y<82||y===2||y===3)&&j.layers.enable(2),(y===1||!y&&!l.tag&&_.intersectsBox(F.boundingBox))&&j.layers.enable(4),c.add(j),y||(U.push(j),!S&&P.intersectsBox(F.boundingBox)&&j.layers.enable(3)),y){const A={mesh:j,actor:y};h.push(A),(y===2||y===3||y>=40&&y<=77)&&(A.box=new qe,N.push(A))}y===71&&v.scene.add(new K(F,v.material)),!y&&!S&&l.tag==="distance"&&m.scene.add(new K(F,m.material)),!y&&!S&&!l.tag&&s.scene.add(new K(F,s.material))}const He=p.has(1)?Sa(o):null;if(He){const l=X(`#define LANE_FLOAT 1
`+H(dn),g,p.get(1).uniforms,{side:Y});l.name="Le Grand Large · flotteurs";for(const y of[He.near,He.far]){const F=new K(y,l);F.layers.enable(4),F.matrixAutoUpdate=!1,c.add(F)}}const Ce=Na(d,o,H);d.mediumSize=b(new nt);const ht=Ba(d,o,H),ne=[];for(let l=0;l<4;l++){const y=l===0?o?72:164:o?112:222,F=l===3?new vn:new la(2,2,y,l===0?y*2:y);l===3&&(F.setAttribute("position",new at(a.harbour.position,3)),F.setIndex(new at(a.harbour.index,1)),Qe(F));const S=X(H(Oo),(l===3?`#define HARBOUR
`:"")+H(_o),{...d,sheet:b(l)},{side:Y});S.name="Le Grand Large · "+["bassin","plafond","haute mer","rade"][l];const C=new K(F,S);C.frustumCulled=!1,ne.push(C)}async function Pn(l){const y=qa(e,l),F=[...t.presence.passes(t,!0),...lt.passes,dt.pass,Ge.pass,[s.map,s.scene.children],[m.map,m.scene.children],[v.map,v.scene.children],[Q,[_e.mesh]],[ee,[Oe.mesh]],[I,[Ne.mesh]],[u,[ce.mesh,...c.children]],[z,[me.mesh,...ne,Ce]],[n,[me.mesh,...ne,Ce,ct]],[i,[Ee.mesh,...ht]]];await Promise.all([...Object.values(f).map(S=>y(S.value)),e.preparePasses(F,l,1)])}function Dn(){const l=e.getRenderTarget(),y=e.autoClear,F=e.autoClearDepth;try{e.autoClear=e.autoClearDepth=!0,e.setRenderTarget(s.map),e.render(s.scene,s.camera),e.setRenderTarget(m.map),e.render(m.scene,m.camera);const S=e.getClearColor(new Tt),C=e.getClearAlpha();try{e.setClearColor(0,0),e.setRenderTarget(v.map),e.render(v.scene,v.camera)}finally{e.setClearColor(S,C)}}finally{e.autoClear=y,e.autoClearDepth=F,e.setRenderTarget(l)}return!0}const W=new $t,T=new $t,xe=Z(),ft=Z().set(0,1,0),jn=Z().set(0,-1,0),Bt=new nt,oe=he(),Rn={},ye=Z().set(17.311,1.897,-4.6);let ae=!1,Gt=!1,Et=NaN;function Wn(l,y,F,S){const C=l.time;d.time.value=C,ya(l,d.lanternCycle.value),Ae(l,y,W.position);for(const V of["night","weather","eclipse","stern","lamps"])d[V].value=l[V];d.tide.value.set(l.pool,l.ceiling,l.surface,0),d.gi.value=Number(F.gi),d.occlusion.value=Number(F.ao),W.getWorldDirection(xe),d.beam.value.set(...xe,Number(F.torch));const j=W.position,A=t.motion?.position,te=A&&Math.hypot(A.x-j.x,A.z-yt-j.z)<.56;d.visitor.value.set(j.x,A?.y??j.y-1.6,j.z,te?1:0),He?.update(j,l.pool);const pe=Math.abs(j.x)<10.01&&Math.abs(j.z)<25.01&&j.y<l.pool;if(d.below.value=Number(pe||S&&j.y<l.surface+mt(j,C)),y)for(const[V,$]of y.ripples.entries()){const D=d.wakes.value;D[V*4]=$.x,D[V*4+1]=$.z,D[V*4+2]=$.start,D[V*4+3]=$.power}const B=.093*Math.sin(C*.412),ie=.009*Math.sin(C*.307);ba(d.fleet.value,l);for(const V of h){const{mesh:$,actor:D}=V,G=$.matrix;if($.visible=!0,D===2||D===3)$.visible=l.stern>-300,G.makeRotationY(Pe).multiply(oe.makeRotationZ(D===3?ie-1.366*C:ie)),G.setPosition(xt[0]+l.stern*Math.sin(Pe),zn+B,xt[1]+l.stern*Math.cos(Pe)),D===2&&G.multiply(oe.makeTranslation(0,-4.92,0));else if(D>=82&&D<=84)Ya(G,D,C,oe);else if(D>=78&&D<78+wa)ka(D-78,C,M),$.visible=M.z>-397,G.makeRotationY(M.yaw).multiply(oe.makeRotationX(M.pitch)).multiply(oe.makeRotationZ(M.roll)).setPosition(M.x,M.y,M.z);else if(D>=71&&D<=77)$.visible=Ja(G,D,l,d.fleet.value),D===71&&(d.ferry.value.setFromMatrixPosition(G),d.linerVP.value.multiplyMatrices(le,oe.copy(G).invert()));else if(D>=60&&D<=68)po(G,D,l);else if(D>=40&&D<=48)vo(G,D,l);else if(D>=4&&D<=6){const be=-(C+68640)*Math.PI*2/[43200,3600,60][D-4];G.makeTranslation(ye.x,ye.y,ye.z).multiply(oe.makeRotationX(-be)).multiply(oe.makeTranslation(-ye.x,-ye.y,-ye.z))}const Nt=D>=40&&D<46?D-40:D===60?6:D===61?7:D===63?8:-1;if(Nt>=0){const be=Nt*8+4,Ze=d.boat.value;Ze[be]=G.elements[10],Ze[be+1]=G.elements[8],Ze[be+2]=G.elements[13]+1.52,Ze[be+3]=G.elements[9]}V.box&&(V.active=$.visible,V.active&&V.box.copy($.geometry.boundingBox).applyMatrix4(G)),$.matrixWorldNeedsUpdate=!0}const se=!ae||Et!==C;se&&_e.render(e,Q),(!ae||!Gt||C<228)&&Oe.render(e,ee),Gt=C>=228,se&&(Ne.render(e,I),Et=C),pt=Ge.draw(e,ae),dt.draw(e,ae,W,S),d.wave.value.set(0,.18+l.weather*.25,.2,0),lt.draw(e,l)}function mt(l,y){return Le(l.x,l.z,y)}function Ot(l,y,F,S){e.autoClear=!0,e.setRenderTarget(y),ae?c.add(ce.mesh):(ce.render(e,y),e.autoClear=!1),J(l);try{F?Yn(e,c,l,S,0,yt):e.render(c,l)}finally{ae&&c.remove(ce.mesh)}}function _t(l,y,F,S,C,j=!1){const A=C&&ae?Xt(l,S,d.wakes.value,pt):ut,te=A.ceiling&&!j,pe=ae&&C&&!te;pe||(y.setSize(F.width,F.height),d.opaqueColor.value=y.texture,d.opaqueDepth.value=y.depthTexture),d.eye.value.copy(l.position),d.largeVP.value.multiplyMatrices(l.projectionMatrix,l.matrixWorldInverse),d.largeInv.value.copy(d.largeVP.value).invert(),Ht(l,d.rays.value,Bt),d.deckMirror.value=C&&!j?1:0;try{Ot(l,pe?F:y,C,j?S.surface:S.pool)}finally{d.deckMirror.value=0}if(pe)return;const B=!C&&l.position.y<S.pool&&Math.abs(l.position.x)<10.01&&Math.abs(l.position.z)<25.01,ie=!C&&j&&d.below.value>.5&&xe.y<.88,se=S.time<228&&(!ae||l.position.y>=S.pool-.001);(B&&(te||se)||ie&&(A.pool||A.harbour))&&(w.setSize(F.width,F.height),e.autoClear=!0,me.render(e,w),e.autoClear=!1,ie?(A.harbour&&e.render(ne[3],l),A.pool&&e.render(ne[0],l)):(te&&e.render(ne[1],l),se&&e.render(Ce,l)),d.opaqueColor.value=w.texture,d.opaqueDepth.value=w.depthTexture),e.autoClear=!0,me.render(e,F),e.autoClear=!1,!C&&!j&&(A.harbour&&e.render(ne[3],l),A.pool&&e.render(ne[0],l)),!B&&A.ceiling&&(!j||ie)&&e.render(ne[1],l),!C&&j&&A.surface&&e.render(ne[2],l),!C&&!B&&S.time<228&&!j&&e.render(Ce,l),!C&&S.time<304&&!j&&e.render(ct,l)}function vt(l,y=!1){return T.copy(W,!1),T.position.y=2*l-W.position.y,W.getWorldDirection(xe).reflect(ft).add(T.position),T.up.set(0,1,0).applyQuaternion(W.quaternion).reflect(ft),T.lookAt(xe),T.updateMatrixWorld(),y?gt(T,jn,l+.009):gt(T,ft,-l+.016)}function Vn(){const l=Math.min(o?.45:.74,(o?686:1420)/Math.max(n.width,n.height));z.setSize(Math.ceil(n.width*l),Math.ceil(n.height*l)),e.autoClear=!0,e.setRenderTarget(z),d.eye.value.copy(T.position),T.layers.set(4),J(T),e.render(c,T),T.layers.mask=W.layers.mask,d.reflectionVP.value.multiplyMatrices(T.projectionMatrix,T.matrixWorldInverse),d.planar.value=z.texture,d.hasMirror.value=-1}function In(){const l=Math.min(o?.31:.49,(o?504:1216)/Math.max(n.width,n.height));q.setSize(Math.ceil(n.width*l),Math.ceil(n.height*l)),d.eye.value.copy(T.position),d.seaVP.value.multiplyMatrices(T.projectionMatrix,T.matrixWorldInverse),Ht(T,d.rays.value,Bt),d.harbourMirror.value=1,T.layers.set(2);try{Ot(T,q,!1)}finally{T.layers.mask=W.layers.mask,d.harbourMirror.value=0}d.seaColor.value=q.texture,d.hasSea.value=1}function Un(){if(W.position.z<=30.91+.014||(E.setFromProjectionMatrix(oe.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse)),!E.intersectsBox(R))||(T.copy(W,!1),T.position.z=2*30.91-W.position.z,W.getWorldDirection(xe).reflect(L).add(T.position),T.up.set(0,1,0).applyQuaternion(W.quaternion).reflect(L),T.lookAt(xe),T.updateMatrixWorld(),!gt(T,L,-30.91-.01)))return;const y=Math.min(o?.235:.443,(o?440:1040)/Math.max(n.width,n.height));k.setSize(Math.ceil(n.width*y),Math.ceil(n.height*y)),e.autoClear=!0,e.setRenderTarget(k),d.eye.value.copy(T.position),T.layers.set(3),J(T),e.render(c,T),T.layers.mask=W.layers.mask,x.reflectionVP.value.multiplyMatrices(T.projectionMatrix,T.matrixWorldInverse),x.planar.value=k.texture,x.hasMirror.value=1}let ut=Kt;function Bn(l,y,F,S,C){const j=t.motion?.large,A=j?.state??xa(y,Rn);W.copy(l,!1),W.position.z-=yt,W.updateMatrixWorld();const te=e.autoClear,pe=e.autoClearDepth;try{e.autoClear=e.autoClearDepth=!0,ae=!o&&S.waterWork!==!1&&!S.uncull&&!S.still&&S.reflectionMode!=="reference";const B=W.position.y>A.ceiling+.61*mt(W.position,A.time);Wn(A,j,S,B),ut=ae?Xt(W,A,d.wakes.value,pt):Kt,d.viewThroughPool.value=0,x.hasMirror.value=0,x.planar.value=d.noiseMap.value,d.hasMirror.value=0,d.planar.value=d.noiseMap.value,d.hasSea.value=0,d.seaColor.value=d.noiseMap.value;const ie=B?A.surface:A.pool,se=W.position.y-ie-(B?mt(W.position,A.time):0);if(S.reflections&&se>.04&&se<14&&d.below.value===0){const V=Math.min(o?.49:.76,(o?806:1832)/Math.max(n.width,n.height));z.setSize(Math.ceil(n.width*V),Math.ceil(n.height*V)),!B&&ut.harbour&&vt(-1.52)&&In(),vt(ie)&&(d.reflectionVP.value.multiplyMatrices(T.projectionMatrix,T.matrixWorldInverse),_t(T,w,z,A,!0,B),d.planar.value=z.texture,d.hasMirror.value=1)}else S.reflections&&!B&&se<-.022&&d.below.value>.5&&Math.abs(W.position.x)<10.01&&Math.abs(W.position.z)<25.01&&vt(ie,!0)&&Vn();if(S.reflections&&!B&&Un(),d.viewThroughPool.value=B?0:ha.smoothstep(se,.016,.093),_t(W,u,n,A,!1,B),S.xr||t.presence.draw(l,t.motion,t,y),e.autoClear=!0,Ee.render(e,i),B&&d.below.value>.5){d.mediumSize.value.set(i.width,i.height),e.autoClear=!1;for(const V of ht)e.render(V,W)}}finally{e.autoClear=te,e.autoClearDepth=pe}}function Gn(){lt.dispose(),dt.dispose(),Ge.dispose(),Xn(c,s.scene,m.scene,v.scene);for(const l of[s.map,m.map,v.map,u,w,z,q,k,Q,I,ee,Oe.material,me.material,Ee.material,ce.material,Ne.material,_e.material])l.dispose();for(const l of[...ne,Ce,ct,...ht])l.geometry.dispose(),l.material.dispose();for(const l of Object.values(f))l.value.dispose()}return{draw:Bn,prepare:Dn,warm:Pn,dispose:Gn,u:d,scene:c}}export{xi as createLarge,ei as poolSun};
