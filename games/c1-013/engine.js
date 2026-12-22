'use strict';
const T=THREE, V=T.Vector3, O=T.Group, $=id=>document.getElementById(id),PI=Math.PI,TAU=PI*2,
 {sin,cos,atan2,random,sqrt,hypot,abs,pow,min,max,floor,ceil,exp,round}=Math;
let seed=319005195;
function rnd(){seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296}
const rr=(a=0,b=1)=>a+rnd()*(b-a),ri=(a,b)=>floor(rr(a,b+1)),pick=a=>a[floor(rnd()*a.length)],
 sat=t=>min(1,max(t,0)),lerp=(a,b,t)=>a+(b-a)*t,damp=(a,b,r,dt)=>lerp(a,b,1-exp(-r*dt)),
 smooth=t=>t*t*(3-2*t),color=c=>typeof c==='number'?[(c>>16)/255,((c>>8)&255)/255,(c&255)/255]:c,
 shade=(c,s)=>color(c).map(n=>n*s),vec=(...a)=>new V(...a),add=(parent,object,x=0,y=0,z=0)=>{parent.add(object);object.position.set(x,y,z);return object},
 group=(parent,...p)=>add(parent,new O(),...p),u=value=>({value});
const display=$('game'), renderer=new T.WebGLRenderer({canvas:display,context:startup.gl,antialias:false,powerPreference:'high-performance',alpha:false});
renderer.autoClear=false;renderer.info.autoReset=false;
const world=new T.Scene(), cam=new T.PerspectiveCamera(65,1,.045,185),vm=new T.Scene(),eye=new T.PerspectiveCamera(54,1,.013,12), mirror=cam.clone();
cam.rotation.order=mirror.rotation.order='YXZ';
function canvas(w,h=w){const c=document.createElement('canvas');c.width=w;c.height=h;return c.getContext('2d',{willReadFrequently:true})}
function tex(c,repeat=true){let t=new T.CanvasTexture(c.canvas);if(repeat)t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=4;return t}
function noiseField(n,scales){
 const a=new Float32Array(n*n);
 for(let [f,g] of scales){
  const b=Float32Array.from({length:f*f},()=>rr(-g,g));
  for(let j=0,l=0;j<n;j++){
   const y=j*f/n,k=floor(y),v=smooth(y-k),r=k*f,q=(k+1)%f*f;
   for(let i=0;i<n;i++){
    let x=i*f/n,m=floor(x),s=smooth(x-m),t=(m+1)%f;
    a[l++]+=lerp(lerp(b[r+m],b[r+t],s),lerp(b[q+m],b[q+t],s),v)
   }
  }
 }
 return a
}
function stoneMap(){
 let n=1024,c=canvas(n),a=noiseField(n,[[4,.18],[8,.13],[16,.09],[32,.08],[64,.06],[128,.05],[256,.06],[512,.04],[1024,.07]]),b=noiseField(n,[[3,.35],[6,.21],[12,.11],[25,.083],[50,.034],[160,.024],[512,.012]]),d=c.createImageData(n,n);
 for(let i=0;i<n*n;i++){
  let k=i*4,h=a[i],v=b[i];d.data[k]=128+260*h;d.data[k+1]=128+770*(h-a[(i+1)%(n*n)]);d.data[k+2]=128+770*(h-a[(i+n)%(n*n)]);d.data[k+3]=128+240*v
 }
 c.putImageData(d,0,0);
 let t=new T.DataTexture(new Uint8Array(d.data.buffer),n,n);t.wrapT=t.wrapS=T.RepeatWrapping;t.generateMipmaps=true;t.minFilter=T.LinearMipMapLinearFilter;t.magFilter=T.LinearFilter;t.needsUpdate=true;t.anisotropy=4;return t
}
function lines(c,count,w,h){
 for(let i=0;i<count;i++){let a=rr(0,w),b=rr(0,h),s=rr(.4,4),l=rr(5,140);c.fillStyle=rnd()<.65?'#08040315':'#efefe611';c.fillRect(a,b,s,l)}
}
function crack(c,x,y,r,len,w,depth=2){
 c.lineWidth=w;c.beginPath();c.moveTo(x,y);let branch=[];
 for(let i=0;i<len;i++){r+=rr(-.64,.64);let z=rr(2,9);x+=cos(r)*z;y+=sin(r)*z;c.lineTo(x,y);if(depth&&rnd()<.09)branch.push([x,y,r+rr(-1.8,1.8),ceil(len*.45),w*.56,depth-1])}
 c.stroke();for(const q of branch)crack(c,...q)
}
function masonry(){
 let c=canvas(1024);c.fillStyle='#494741';c.fillRect(0,0,1024,1024);
 for(let y=0;y<32;y++)for(let x=-1;x<10;x++){
  let k=x*128+64*(y%2),j=y*32;let m=ri(78,157);
  c.fillStyle='rgb('+m+','+floor(m*.63)+','+floor(m*.47)+')';c.fillRect(k+1,j+1,125,29);
  c.fillStyle='#eed2ad60';c.fillRect(k+1,j+1,124,2);c.fillStyle='#150f0c55';c.fillRect(k+2,j+28,125,2)
 }
 lines(c,1800,1024,1024);return tex(c)
}
// Stabilize the overcast key light in world space. Layer 2 holds the mesh casters.
const sunCam=new T.OrthographicCamera(-27,27,27,-27,.08,116),sunView=new T.Matrix4(),sunDepth=new T.MeshDepthMaterial({side:T.DoubleSide});
const sunMap=new T.WebGLRenderTarget(2048,2048,{minFilter:T.NearestFilter,magFilter:T.NearestFilter});
sunMap.depthTexture=new T.DepthTexture(2048,2048,T.UnsignedIntType);sunCam.layers.set(2);
const U={southGlass:u(null),northGlass:u(null),probeReady:u(0),castMap:u(sunMap.depthTexture),sunView:u(sunView),clock:u(0),grain:u(stoneMap()),brick:u(masonry()),flash:u(0),bang:u(0),torch:u(.85),forward:u(vec(0,0,-1)),origin:u(vec()),lamps:u([]),flames:u([]), reflected:u(0), mist:u(.022),eyeMatrix:u(new T.Matrix4()),sun:u(vec(-.28,.56,-.81).normalize())};
const lights=[],fires=[];
function lamp(x,y,z,r){if(lights.length<12)lights.push(new T.Vector4(x,y,z,r))}
function blaze(x,y,z,r){fires.push(new T.Vector4(x,y,z,r))}
const common=`
uniform float clock,flash,bang,torch,reflected,mist;
uniform vec3 forward,origin,sun;
uniform vec4 lamps[12],flames[8];
uniform sampler2D grain,brick;
uniform sampler2D castMap;uniform mat4 sunView;
float sunlight(vec3 p,vec3 n){
 vec3 q=(sunView*vec4(p+n*.027,1.)).xyz*.5+.5;
 float farFade=smoothstep(.42,.498,max(abs(q.x-.5),abs(q.y-.5)));
 if(farFade>=1.)return 1.;
 float vis=0.;float z=q.z-.00038-.00019*(1.-max(dot(n,sun),0.));
 for(int j=-1;j<=1;j++)for(int k=-1;k<=1;k++){
  vis+=step(z,textureLod(castMap,q.xy+vec2(float(j),float(k))*.00069,0.).r);
 }
 return mix(vis/9.,1.,farFade);
}
float sat(float x){return clamp(x,0.,1.);}
float hash(vec2 p){vec3 p3=fract(vec3(p.xyx)*.1031);p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
float fb(vec2 p){return noise(p)*.54+noise(p*2.21+11.)*.26+noise(p*4.66+8.)*.13+noise(p*10.2)*.07;}
float flick(float key){return .94+.078*sin(clock*9.1+key)+.07*sin(clock*17.4-key*9.)+.036*sin(clock*32.+key);}
vec3 lightAt(vec3 p,vec3 n){
 vec3 col=vec3(0.);
 for(int i=0;i<8;i++){
  vec3 l=flames[i].xyz-p;float d=dot(l,l);float k=flames[i].w*flames[i].w/(d+2.);
  col+=vec3(1.,.323,.062)*k*(.13+.87*max(0.,dot(n,l)*inversesqrt(.02+d)))*flick(flames[i].x);
 }
 for(int i=0;i<12;i++){
  vec3 l=lamps[i].xyz-p;float d=dot(l,l);l*=inversesqrt(.01+d);
  float k=lamps[i].w*lamps[i].w/(d+.25);
  col+=mix(vec3(.37,.98,.89),vec3(1.,.68,.35),step(0.,lamps[i].w))*k*(.12+.88*max(0.,dot(n,l)))*(.28+.72*smoothstep(.63,.97,l.y));
 }
 return col;
}
vec3 beam(vec3 p,vec3 n){
 vec3 l=origin-p;float d=length(l);l/=max(d,.01);float co=dot(forward,-l);
 float fall=smoothstep(.86,.991,co)*(.62+.38*smoothstep(.975,.998,co));
 return (vec3(.84,.92,1.)*torch*fall*1.3+vec3(1.,.55,.22)*bang*2.5)*(.13+.87*sat(dot(l,n)))/(1.+d*d*.009);
}
vec3 haze(vec3 col,vec3 p){
 float d=length(p-cameraPosition);float low=exp(-max(0.,p.y)*.20);
 float f=1.-exp(-d*mist*(.56+.48*low));vec3 c=mix(vec3(.242,.342,.412),vec3(.52,.65,.75),smoothstep(-2.,29.,p.y));
 c+=vec3(.52,.63,.81)*flash;
 return mix(col,c,f);
}
`;
const vert=`
#include <skinning_pars_vertex>
attribute vec3 tint;
attribute float kind;
varying vec3 pos,nrm,albedo,lit,localP,localN;varying float mat;varying vec2 st;
${common}
void main(){
 vec3 transformed=position,objectNormal=normal;
 #include <skinbase_vertex>
 #include <skinning_vertex>
 #include <skinnormal_vertex>
 vec4 w=modelMatrix*vec4(transformed,1.);pos=w.xyz;localP=position;localN=normal;nrm=normalize(mat3(modelMatrix)*objectNormal);st=uv;mat=kind;albedo=tint;
 #ifdef HAND
 lit=lightAt(origin+forward*.3,vec3(0,1,0))*.36;
 #else
 lit=lightAt(pos,nrm);
 #endif
 gl_Position=projectionMatrix*viewMatrix*w;
}`;
const frag=`
varying vec3 pos,nrm,albedo,lit,localP,localN;varying float mat;varying vec2 st;
uniform sampler2D picture;
uniform samplerCube southGlass,northGlass;uniform float probeReady;
vec3 environment(vec3 pos,vec3 dir,float level){
 vec3 center=vec3(0.,2.18,mix(6.1,-20.,smoothstep(7.,16.,-pos.z)));
 vec3 halfBox=vec3(10.9,11.,24.);
 vec3 safeD=dir+vec3(.00002);
 vec3 d=(center-pos+halfBox*sign(safeD))/safeD;
 float t=clamp(min(d.x,min(d.y,d.z)),.2,41.);
 vec3 r=mix(dir,normalize(pos-center+t*dir),1.-smoothstep(8.,17.,length(pos-center)));
 vec3 a=textureLod(southGlass,r,level).rgb,b=textureLod(northGlass,r,level).rgb;
 return mix(a,b,smoothstep(7.,16.,-pos.z));
}
${common}
void main(){
 vec3 n=normalize(nrm),v=normalize(cameraPosition-pos);if(dot(n,v)<0.)n=-n;
 vec3 base=albedo;vec2 uv=abs(n.y)>.68?pos.xz:vec2(abs(n.x)>.68?pos.z:pos.x,pos.y);
 float metallic=0.,wet=.11,ao=1.;vec3 emission=vec3(0.);
 #ifdef HAND
 uv=abs(localN.y)>.68?localP.xz:vec2(abs(localN.x)>.68?localP.z:localP.x,localP.y);
 vec4 a=texture2D(grain,uv*5.9);vec4 micro=texture2D(grain,uv*16.);
 float nick=texture2D(grain,vec2(4.7*uv.x,uv.y*53.)+uv.y*14.).r;
 float etch=texture2D(grain,uv*vec2(57.,10.)+uv.x*19.2).r;
 float sc=smoothstep(.64,.83,texture2D(grain,uv*vec2(.69,35.)).r);
 n=normalize(n+(vec3(a.gb,micro.g)-.5)*.065);metallic=(1.-step(3.,mat))*.79;wet=.124+metallic*.40;
 if(mat>3.5){
  float stitch=cos(1370.*uv.x+sin(890.*uv.y))*sin(1250.*uv.y);
  base*=.96+.117*stitch;wet=mat>11.? .23 : .08;
 }
 base=base*(.78+a.r*.34+micro.r*.145)+max(sc-.36,0.)*.24*metallic;
 vec3 h=normalize(vec3(-.45,.9,-.38)+v);
 float edge=pow(1.-sat(dot(n,v)),3.);
 vec3 col=base*(vec3(.28,.33,.375)+max(0.,dot(n,normalize(vec3(-.38,.91,-.24))))*vec3(.57,.65,.72)+vec3(.62,.78,1.)*flash+lit+bang*vec3(1.,.63,.35));
 col+=vec3(.56,.71,.81)*wet*(pow(sat(dot(n,h)),24.)*.55+pow(sat(dot(n,h)),125.)*.65+edge*.38)*(a.r+.56);
 col+=vec3(1.,.39,.081)*max(0.,-n.x)*(.059+.128*metallic)*(.27+a.r)*(.7+edge);
 float buff=smoothstep(.53,.66,a.r+.12*(micro.a-.5));
 float scratch=smoothstep(.635,.79,max(nick,etch)*.81+micro.r*.19);
 float oil=clamp((micro.r-.46)*1.56+(a.a-.5)*.86,-.48,.52);
 col=col*(1.+oil*.295)+(scratch*.078+buff*.026)*metallic+vec3(.044,.052,.06)*smoothstep(.13,.69,n.z)*(.62+.28*oil);
 col+=vec3(.075,.094,.112)*smoothstep(.7,.79,micro.r)*(.25+sat(n.y))*metallic;
 col+=vec3(.074,.056,.028)*smoothstep(.58,.78,micro.a)*max(0.,-n.x);
 col+=vec3(.058,.072,.076)*max(0.,n.y)*(.25+buff)*metallic;
 // Beads cling to the surfaces exposed to the rain.
 vec2 grid=uv*vec2(58.,55.);vec2 id=floor(grid),r=fract(grid)-.5;
 r+=vec2(hash(id+7.),hash(id*1.2))*.52-.26;
 r.y*=.86;
 float drop=(1.-smoothstep(.047,.14,length(r)))*step(.72,hash(id));
 col+=vec3(.48,.62,.75)*drop*metallic*(.028+.63*smoothstep(.02,.072,r.y)+.24*smoothstep(.069,.12,length(r)));
 if(mat>5.5&&mat<6.5)col=albedo;
 if(mat>13.5)col+=albedo*.21;
 gl_FragColor=vec4(col,1.);return;
 #else
 if(mat>3.5)uv=abs(localN.y)>.67?localP.xz:vec2(abs(localN.x)>.68?localP.z:localP.x,localP.y);
 vec4 a=texture2D(grain,uv*.195),b=texture2D(grain,uv*.91),g=texture2D(grain,uv*.045);
 float wear=(a.r-.5)*.72+(b.r-.5)*.68;
 if(mat<1.5){
  float grime=texture2D(grain,uv*vec2(.15,.021)).r;
  base*=.76+wear+grime*.37;
  if(mat>.5){
   float peel=smoothstep(.442,.515,g.a*.38+a.a*.47+.15*grime+wear*.19);
   vec3 bricks=texture2D(brick,uv*vec2(.36,.36)).rgb*(.69+wear*.65);
   base=mix(base,bricks,peel*.87);base*=.58+.67*g.r;
   float charred=1.-smoothstep(.12,.34,g.r*.7+a.r*.3);base*=1.-charred*.83;
  }
  n=normalize(n+vec3(a.g-.5,b.g-.5,a.b-.5)*.23);
 }else if(mat<2.5){
  vec4 dirt=texture2D(grain,uv*2.37);
  float chip=smoothstep(.551,.686,dirt.r*.65+b.a*.35+wear*.19);
  float streak=texture2D(grain,vec2(uv.x*.55,uv.y*.068)).r;
  base*=.78+wear*.95+(streak-.48)*.72;
  base=mix(base,vec3(.20,.125,.087),chip*.57);base+=smoothstep(.64,.88,dirt.r)*.105;
  n=normalize(n+vec3(dirt.gb-.5,dirt.g-.5)*.092);metallic=.74;wet=.32;
 }else if(mat<3.5){
  vec3 rf=reflect(-v,n);base*=.54+wear*.35;
  base+=vec3(.084,.128,.156)*smoothstep(-.48,.58,rf.y)*(.63+a.r*.42);wet=.55;
  vec2 windowUV=uv*vec2(1.21,.27);
  float rivulet=texture2D(grain,windowUV+vec2(0.,.033*clock)).a;
  float drops=smoothstep(.702,.782,texture2D(grain,uv*2.21).r+rivulet*.11);
  n=normalize(n+vec3(a.g-.5,b.g-.5,b.b-.5)*(.03+.27*drops));
  base*=1.14-.44*rivulet;
 }else if(mat<4.5){
  vec4 fibers=texture2D(grain,uv*4.31);
  float tear=texture2D(grain,uv*vec2(1.68,.42)).a;
  base*=.84+wear*.46+(fibers.r-.48)*.63;ao=.87;wet=.116;
  float warp=sin(1520.*uv.x)*sin(1430.*uv.y);
  base*=1.+.071*warp*(1.-smoothstep(1.,3.4,length(pos-origin)));
  base=mix(base,vec3(.142,.049,.034),smoothstep(.55,.68,.74*tear+.3*fibers.r)*.84);
  n=normalize(n+vec3(fibers.gb-.5,fibers.g-.5)*.15);
 }else if(mat<5.5){
  vec4 pore=texture2D(grain,uv*5.9);
  vec4 veins=texture2D(grain,uv*1.37+vec2(.13,.62));
  float flushed=smoothstep(.41,.72,veins.a*.69+pore.r*.31);
  base*=vec3(.859,.862,.826)*(.877+wear*.22+.39*(pore.r-.5));
  base*=mix(vec3(.919,.99,1.),vec3(1.012,.913,.878),flushed);
  base=mix(base,vec3(.232,.116,.082),.35*smoothstep(.698,.831,pore.r+.13*(veins.r-.5)));
  wet=.097+.12*smoothstep(.59,.85,pore.a);n=normalize(n+.094*(pore.gbr-.5));
 }else if(mat<6.5){
  emission=albedo;base=vec3(0.);wet=0.;
 }else if(mat<7.5){
  vec4 t=texture2D(picture,st);if(t.a<.4)discard;base*=t.rgb*(.95+wear*.33);emission=base*max(0.,albedo.r-1.);
 }else if(mat>8.5){
  vec4 corr=texture2D(grain,uv*1.912);
  if(mat<9.5){base*=.82+wear*.61;wet=.085;}
  else if(mat<10.5){
   float scar=smoothstep(.604,.746,.61*corr.r+.29*b.a+.10*a.r+wear*.22);
   base*=.87+.55*wear+.18*(corr.r-.42);
   base=mix(base,vec3(.209,.115,.056),scar*.9);wet=.286;metallic=.69;
  }
  else if(mat<11.5){base*=.72+wear*.81+.27*texture2D(grain,uv*vec2(1.5,.074)).r;wet=.118;}
  else if(mat<12.5){base*=.793+wear*.94;wet=.068;}
  else if(mat<13.5){base*=.74+wear*.69;wet=.177;}
  else if(mat<14.5){base*=1.+.41*wear;emission=base*.296;wet=.23;}
  else if(mat<15.5){base*=.73+wear*.55;wet=.44;}
  else if(mat<16.5){float row=fract(uv.y*4.46);base*=(.75+wear*.53)*(.65+smoothstep(0.,.34,row)*.35);wet=.245;}
  else if(mat<17.5){base*=.91+wear*.64;wet=.26;}
  else if(mat<18.5){base*=.71+wear*1.04;wet=.094;}
  else{base*=.79+wear*.65;wet=.13;}
  n=normalize(n+vec3(corr.gb-.5,corr.b-.5)*(.09+.11*step(17.5,mat)));
 }else{
  vec4 skin=texture2D(grain,uv*3.1);base*=.72+(skin.r-.49)*1.11;wet=.098;
  base*=mix(vec3(.88,.68,.6),vec3(1.,1.,1.),smoothstep(.27,.61,skin.a));
  n=normalize(n+vec3(skin.gb-.5,skin.b-.5)*.23);
  base=mix(base,vec3(.26,.036,.024),smoothstep(.527,.64,skin.a+(skin.r-.45)*.32)*.76);
 }
 float hemi=n.y*.5+.5;float vis=sunlight(pos,n);float nl=sat(dot(n,sun))*vis;
 vec3 env=mix(vec3(.104,.134,.16),vec3(.51,.63,.748),hemi)+vec3(.31,.365,.43)*nl;env*=.79+.21*vis;
 env+=flash*vec3(.62,.72,.93)*(.35+nl);
 float fres=pow(1.-sat(dot(n,v)),4.);
 float lobe=pow(sat(dot(normalize(sun+v),n)),42.);
 vec3 spec=vec3(.62,.77,.88)*wet*(lobe*.82*vis+fres*.39)*(a.r+.47);
 vec3 local=lit+beam(pos,n);
 ao*=mix(.60,1.,smoothstep(.0,1.7,pos.y));
 vec3 col=base*(env+local)*ao+spec+emission;
 float sky=pow(max(0.,reflect(-v,n).y),2.);
 col+=wet*(.046+.37*fres)*vec3(.57,.74,.84)*sky;
 if(probeReady>.5&&(abs(mat-3.)<.49||abs(mat-10.)<.49||abs(mat-2.)<.49)){
  float glass=1.-step(.46,abs(mat-3.));
  vec3 reflectedScene=environment(pos,reflect(-v,n),mix(3.42+1.76*a.r,.28+b.r,glass));
  col+=reflectedScene*mix(.089+.21*fres,.422+.414*fres,glass)*(.57+.71*a.r);
  col+=reflectedScene*vec3(.6,.72,.91)*flash*.45;
 }
 col+=local*wet*(.043+.54*fres); if(abs(mat-8.)<.4||abs(mat-5.)<.4) {
  vec3 side=mix(vec3(.63,.452,.327),vec3(.39,.493,.532),smoothstep(-.4,.4,n.x));
  float soft=pow(1.-sat(dot(n,v)),2.7);
  col+=base*side*(.105+.54*soft);col*=.922;
  vec4 detail=texture2D(grain,uv*2.74+vec2(.1,.62));
  float scar=smoothstep(.155,.43,albedo.r-albedo.g+.059*(detail.r-.5));
  col+=vec3(.15,.036,.022)*scar*smoothstep(.45,.73,detail.r);
  col*=1.-.42*smoothstep(.645,.768,detail.a*.51+detail.r*.49);
  col+=vec3(.12,.142,.149)*smoothstep(.587,.72,detail.r)*wet*(.25+.76*soft);
  col+=max(vec3(0.),reflect(-v,n).y*lit)*(.047+.21*soft);
 }
 if(mat>18.55&&mat<19.5){
  float strand=texture2D(grain,vec2(uv.x*5.7,uv.y*.39)).r;
  col*=.63+.75*strand;col+=vec3(.086,.105,.118)*pow(sat(dot(v,n)),4.)*strand*.39;
 }
 gl_FragColor=vec4(haze(col,pos),1.);
 #endif
}`;
function surface(map,hand=false){return new T.ShaderMaterial({uniforms:{...U,picture:u(map||null)},vertexShader:vert,fragmentShader:frag,side:T.DoubleSide,defines:hand?{HAND:1}:{}})}
const solid=surface(),handMat=surface(null,true);
// Local reflection cubemaps, generated in-game before the horde spawns.
function captureDistrict(){
 const maps=[];
 U.torch.value=0;U.probeReady.value=0;precip.visible=false;
 for(const z of [6.1,-20]){
  const rt=new T.WebGLCubeRenderTarget(256,{generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter});
  const eye=new T.CubeCamera(.06,179,rt);eye.position.set(0,2.18,z);
  sky.position.copy(eye.position);U.origin.value.copy(eye.position);
  eye.update(renderer,world);maps.push(rt.texture)
 }
 U.southGlass.value=maps[0];U.northGlass.value=maps[1];precip.visible=true;U.probeReady.value=1;
}
const shapes=new Map();
function geom(id,fn){if(!shapes.has(id))shapes.set(id,fn());return shapes.get(id)}
function plaque(parent,c,x,y,z,w,h,brightness=1,yaw=0){
 const plane=new T.PlaneGeometry(w,h);
 plane.setAttribute('tint',new T.Float32BufferAttribute(new Float32Array(12).fill(brightness),3));
 plane.setAttribute('kind',new T.Float32BufferAttribute([7,7,7,7],1));
 const o=add(parent,new T.Mesh(plane,surface(tex(c,false))),x,y,z);o.rotation.y=yaw;return o
}
const groundInk=canvas(2048),aoMap=canvas(1024),rects=[],decalScale=2048/128;
for(let [c,s] of [[groundInk,16],[aoMap,8]]){c.setTransform(s,0,0,s,64*s,78*s);c.fillStyle=c===aoMap?'white':'#787978';c.fillRect(-64,-78,128,128)}
function shadowAt(x,z,w,d,opacity=.83,yaw=0){
 let c=aoMap;c.save();c.translate(x,z);c.rotate(-yaw);c.scale(w,d);let g=c.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,'rgba(0,0,0,'+opacity+')');g.addColorStop(.46,'rgba(0,0,0,'+opacity*.8+')');g.addColorStop(1,'#0000');c.fillStyle=g;c.fillRect(-1,-1,2,2);c.restore()
}
function block(x,z,w,d,y=2,yaw=0,foot=true){
 let a=abs(cos(yaw)),b=abs(sin(yaw));rects.push({x,z,w:(w*a+d*b)*.5,d:(d*a+w*b)*.5,y});
 if(foot)shadowAt(x,z,w*.96+.46,d*.91+.46,.91,yaw)
}
const reflRT=new T.WebGLRenderTarget(640,360),sceneRT=new T.WebGLRenderTarget(1280,720);
sceneRT.depthTexture=new T.DepthTexture(1280,720,T.UnsignedIntType);
let floorMesh;
function buildRoad(){
 const d=groundInk,g=d.getImageData(0,0,2048,2048);for(let i=0;i<g.data.length;i+=4){let f=rr(-16,16);g.data[i]+=f;g.data[i+1]+=f;g.data[i+2]+=f}d.putImageData(g,0,0);
 const ink=tex(groundInk,false),occlusion=tex(aoMap,false);
 const mat=new T.ShaderMaterial({uniforms:{...U,reflection:u(reflRT.texture),ink:u(ink),occ:u(occlusion),screen:u(new T.Vector2())},
 vertexShader:`varying vec3 pos;void main(){pos=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);}`,
 fragmentShader:`
 ${common}
 varying vec3 pos;uniform sampler2D reflection,ink,occ;uniform vec2 screen;
 void main(){
 vec2 p=pos.xz;vec2 uv=(p+vec2(64,78))/128.;uv.y=1.-uv.y;
 vec3 mask=texture2D(ink,uv).rgb;float oc=texture2D(occ,uv).r;
 vec3 v=cameraPosition-pos;float dist=length(v);v/=dist;
 vec4 asphalt=texture2D(grain,p*.133),fine=texture2D(grain,p*.38),wide=texture2D(grain,p*.045);
 float wet=smoothstep(.381,.568,wide.a*.72+asphalt.a*.34+asphalt.r*.145-.047);
 float rough=mix(1.,.09,wet);
 vec2 r=(asphalt.gb-.5)*.42+(fine.gb-.5)*.54;
 vec2 cell=p*2.1,local=fract(cell)-.5;float rnd=hash(floor(cell));local+=.39*vec2(rnd-.5,fract(rnd*37.)-.5);
 float t=fract(clock*1.6+rnd*15.);float rad=length(local);
 float ring=sin(104.*(rad-t*.32))*max(0.,1.-abs(rad-t*.32)*14.)*(1.-t);
 vec2 bump=r*rough+(wide.gb-.5)*.14+ring*normalize(local+.001)*.104*wet;
 vec3 n=normalize(vec3(bump.x,1.,bump.y));
 vec2 clip=gl_FragCoord.xy/screen;vec2 uvR=vec2(clip.x,1.-clip.y);
 vec2 delta=(bump*vec2(.046,.14)+vec2(.0,(asphalt.r-.5)*.025))*min(1.,13./dist);
 vec2 tc=clamp(uvR+delta,vec2(.001),vec2(.999));
 vec3 mirror=texture2D(reflection,tc).rgb*.42;
 vec2 blur=vec2(.0019,.011)*(.12+rough);
 mirror+=(texture2D(reflection,tc+blur).rgb+texture2D(reflection,tc-blur).rgb)*.19;
 mirror+=(texture2D(reflection,tc+vec2(0,blur.y*2.)).rgb+texture2D(reflection,tc-vec2(0,blur.y*2.)).rgb)*.10;
 float grit=clamp(.92+(asphalt.r-.5)*1.5+(fine.r-.5)*1.16,.25,1.62);
 float facing=1.-max(0.,dot(v,n));
 vec3 gravel=mask*vec3(.38,.398,.425)*grit;
 float vis=sunlight(pos,vec3(0.,1.,0.));
 vec3 diff=(vec3(.43,.535,.64)+flash*vec3(.5,.65,.74))*(.44+.56*vis)+beam(pos,n)*.56;
 vec3 hot=vec3(0.);
 for(int i=0;i<8;i++){
  vec3 l=flames[i].xyz-pos;float fall=flames[i].w*flames[i].w/(4.+dot(l,l));l=normalize(l);
  vec3 col=vec3(1.,.282,.044)*flick(float(i)*1.73);
  float spec=pow(sat(dot(n,normalize(l+v))),mix(14.,95.,wet));
  diff+=col*fall*(.22+.74*sat(dot(l,n)));hot+=col*(spec*.76+.04)*fall;
 }
 for(int i=0;i<12;i++){
  vec3 l=lamps[i].xyz-pos;float fall=pow(abs(lamps[i].w),2.)/(1.+dot(l,l));l=normalize(l);
  vec3 col=mix(vec3(.18,.9,.8),vec3(1.,.65,.29),step(0.,lamps[i].w));
  diff+=col*fall*sat(l.y);hot+=col*pow(sat(dot(n,normalize(l+v))),mix(16.,140.,wet))*fall*.65;
 }
 vec3 col=haze(gravel*diff*(1.-.46*wet)+hot,pos);
 float reflectivity=(.135+.49*wet+.325*pow(facing,3.))*.96;
 col=mix(col,mirror,reflectivity)+hot*.48;
 col*=mix(.16,1.,oc)*(.89+.13*grit)*(.89+.11*vis);
 gl_FragColor=vec4(col,1.);
 }`});
 floorMesh=new T.Mesh(new T.PlaneGeometry(128,128),mat);floorMesh.rotation.x=-PI/2;floorMesh.position.z=-14;world.add(floorMesh);
}

