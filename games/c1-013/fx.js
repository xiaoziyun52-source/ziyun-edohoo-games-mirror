'use strict';
const sky=new T.Mesh(new T.SphereGeometry(138,28,18),new T.ShaderMaterial({
 side:T.BackSide,depthWrite:false,uniforms:U,
 vertexShader:`varying vec3 dir;void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
 fragmentShader:`
 varying vec3 dir;${common}
 void main(){
  vec3 v=normalize(dir);vec2 p=v.xz/(max(.0,v.y)+.14)+vec2(.012*clock,0.);
  float f=fb(p*1.41+fb(p*.55)*2.);float a=texture2D(grain,p*.09).r;
  vec3 cloud=mix(vec3(.098,.15,.217),vec3(.66,.758,.82),smoothstep(.22,.81,f*.85+a*.32));
  vec3 col=mix(vec3(.56,.65,.733),cloud,smoothstep(.0,.4,v.y));
  col+=pow(max(.0,dot(sun,v)),8.)*.19;
  col+=flash*vec3(.86,.94,1.21)*(.37+f);
  gl_FragColor=vec4(col,1.);
 }`}));sky.renderOrder=-20;sky.frustumCulled=false;world.add(sky);
const storm={bolt:null,next:4.3,t:10,strength:0};
let fireGroup,smokeMat,precip,embers;
function billboard(p,w,h,material,order=0,parent=world){
 let m=new T.Mesh(geom('plane',()=>new T.PlaneGeometry(1,1)),material);m.position.copy(p);m.scale.set(w,h,1);m.renderOrder=order;m.frustumCulled=false;
 m.onBeforeRender=function(r,sc,c){this.quaternion.copy(c.quaternion);this.updateMatrixWorld()};parent.add(m);return m
}
const faceVert=`varying vec2 st;void main(){st=uv;vec4 p=viewMatrix*modelMatrix*vec4(0.,0.,0.,1.);p.xy+=position.xy*vec2(length(modelMatrix[0].xyz),length(modelMatrix[1].xyz));gl_Position=projectionMatrix*p;}`;
function face(p,w,h,material,order=0,parent=world){
 let m=new T.Mesh(geom('plane',()=>new T.PlaneGeometry(1,1)),material);m.position.copy(p);m.scale.set(w,h,1);m.renderOrder=order;parent.add(m);return m
}
function glowMap(){
 let c=canvas(128),g=c.createRadialGradient(64,64,0,64,64,64);for(let [r,a] of [[0,1],[.04,.83],[.11,.45],[.26,.18],[.51,.064],[.77,.014],[1,0]])g.addColorStop(r,'rgba(255,255,255,'+a+')');c.fillStyle=g;c.fillRect(0,0,128,128);return tex(c,false)
}
const bloomDot=glowMap();
function glow(p,r,c,a,parent=world){
 let material=new T.SpriteMaterial({color:new T.Color(...color(c)),map:bloomDot,transparent:true,blending:T.AdditiveBlending,opacity:a,depthWrite:false});
 let o=new T.Sprite(material);o.position.copy(p);o.scale.set(r,r,1);o.renderOrder=4;parent.add(o);return o
}
function lightFire(f,key){
 let p=vec(f.x,f.y,f.z),s=f.w*.24;
 let glowO=glow(p.clone().add(vec(0,.55,0)),6.3*s,[1,.24,.036],.69);
 const mat=new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{...U,key:u(key)},
 vertexShader:faceVert,fragmentShader:`
 varying vec2 st;uniform float key;
 ${common}
 void main(){
  vec2 p=st;float t=clock*1.17+key;
  float shift=fb(vec2(p.x*3.7,p.y*4.3-t*2.1)+vec2(.6,key));
  p.x+=(.04*sin(p.y*16.-t*3.)+.43*(shift-.54))*p.y;
  p.y*=.92+.22*noise(vec2(key,t*2.));
  float a=fb(vec2(p.x*5.,p.y*2.-t*1.6)+key),b=fb(vec2(p.x*9.+a*1.3,p.y*3.1-t*2.3));
  float x=p.x-.5+(.17*sin(t*3.+p.y*8.+a*4.)+.12*(b-.5))*p.y-.06*p.y;
  float cover=1.-length(vec2(x*(2.56+p.y*1.79),(p.y-.065)*1.12));
  float gr=texture2D(grain,vec2(p.x*.93,p.y*.38-clock*.32+key)).r;
  float lick=fb(vec2(p.x*17.+gr*2.,p.y*5.-t*3.8)+a*4.);
  float k=cover+1.31*(a-.5)+1.07*(b-.5)+.61*(gr-.5)-p.y*.276+.46*(lick-.52);
  k-=smoothstep(.32,.77,p.y)*.16;
  float alpha=smoothstep(.005,.238,k)*smoothstep(.0,.101,p.y)*(1.-smoothstep(.72,1.,st.y))*(.69+.32*lick);
  vec3 c=mix(vec3(.75,.096,.018),vec3(1.26,.368,.036),smoothstep(.095,.47,k));
  c=mix(c,vec3(1.28,.91,.41),smoothstep(.445,1.01,k));c+=vec3(.35,.32,.47)*smoothstep(.75,.98,k);
  gl_FragColor=vec4(c,alpha);
 }`});
 for(let k=0;k<6;k++){
  let h=rr(1.46,3.81)*s*(k%3===1?1.19:.83),w=h*rr(.53,.87),px=p.clone().add(vec((k%3-1)*.57*s,h*.5-.72*s,(floor(k/3)-.5)*.94*s));
  let m=mat.clone();m.uniforms={...U,key:u(key+k*8.73)};face(px,w,h,m,2)
 }
 return glowO
}
function smoke(){
 let m=new T.ShaderMaterial({vertexShader:`
 attribute vec4 source;attribute vec2 phase;uniform float clock;varying float life,offset,nearFade;varying vec2 st;
 void main(){
  life=fract(clock*phase.y+phase.x);offset=phase.x;st=uv;
  float s=source.w;vec3 p=source.xyz+vec3((life*2.7+sin(life*3.4+phase.x*44.)*.32)*life*2.,life*10.,life*1.09)*s;
  float a=life*(phase.x-.5)*4.+phase.x*17.;mat2 turn=mat2(cos(a),sin(a),-sin(a),cos(a));
  vec4 v=viewMatrix*vec4(p,1.);nearFade=smoothstep(.2,2.,-v.z);
  v.xy+=turn*position.xy*(2.4+life*6.)*s;
  gl_Position=projectionMatrix*v;
 }`,fragmentShader:`
 uniform sampler2D puff;uniform float flash;varying float life,offset,nearFade;varying vec2 st;
 void main(){
  float v=texture2D(puff,st).r;
  vec3 c=mix(vec3(.054,.058,.065),vec3(.29,.331,.365),life*.86);
  c+=vec3(.83,.231,.031)*pow(1.-life,10.)*(.47+v*.62);
  c+=flash*.28;gl_FragColor=vec4(c,v*.77*(1.-smoothstep(.48,1.,life))*nearFade);
 }`,depthWrite:false,transparent:true,uniforms:{flash:U.flash,puff:u(null)}});
 let n=256,c=canvas(n),a=c.createImageData(n,n),f=noiseField(n,[[4,.32],[8,.22],[16,.16],[32,.085],[64,.059],[128,.023]]);
 for(let i=0;i<n*n;i++){let r=hypot((i%n)/128-1,floor(i/n)/128-1),h=sat((1-r+f[i]*.86)*1.29)*sat(6*(1-r));a.data[4*i]=h*255;a.data[4*i+3]=255}c.putImageData(a,0,0);m.uniforms.puff.value=tex(c,false);smokeMat=m;
 const geo=new T.InstancedBufferGeometry().copy(new T.PlaneGeometry(1,1)),src=[],phase=[];
 for(let f of [...fires,new T.Vector4(-15.5,15,-13,7.7),new T.Vector4(17,13,-37,6.8),new T.Vector4(-20,15,8,8.7)]){
  for(let j=0;j<17;j++){src.push(f.x+rr(-.54,.54),f.y+.14,f.z+rr(-.48,.48),f.w*.305);phase.push((j+rnd())/17,rr(.093,.17))}
 }
 geo.setAttribute('source',new T.InstancedBufferAttribute(new Float32Array(src),4));geo.setAttribute('phase',new T.InstancedBufferAttribute(new Float32Array(phase),2));geo.instanceCount=phase.length/2;
 let mesh=new T.Mesh(geo,m);mesh.frustumCulled=false;mesh.renderOrder=1;world.add(mesh)
}
function precipitation(){
 const N=7900,g=new T.BufferGeometry(),a=[],uv=[];
 for(let i=0;i<N;i++){let x=rr(-16,16),z=rr(-16,16),y=rr(0,16),l=rr(.091,.46);a.push(x,y,z,x,y,z);uv.push(0,l,1,l)}
 g.setAttribute('position',new T.Float32BufferAttribute(a,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
 const m=new T.ShaderMaterial({uniforms:U,transparent:true,depthWrite:false,blending:T.AdditiveBlending,
 vertexShader:`uniform float clock,flash;uniform vec3 origin;varying float alpha;
 void main(){float t=mod(clock,4096.);vec3 p=position+vec3(t*2.6,-t*(12.7+uv.y*8.),t*.73);
 p.xz=mod(p.xz-origin.xz+16.,32.)-16.+origin.xz;
 p.y=mod(p.y,16.);p+=vec3(-.184,1.,-.063)*uv.x*uv.y;
 vec4 v=viewMatrix*vec4(p,1.);
 alpha=(.023+uv.y*.70)*(.22+.78*uv.x)*smoothstep(.28,1.68,-v.z)*(1.-smoothstep(9.,16.,-v.z))*(1.+flash);
 gl_Position=projectionMatrix*v;}`,
 fragmentShader:`varying float alpha;void main(){gl_FragColor=vec4(.66,.81,.94,alpha);}`});
 precip=new T.LineSegments(g,m);precip.frustumCulled=false;precip.renderOrder=5;world.add(precip);
 const e=new T.BufferGeometry(),ep=[],pr=[];
 for(let f of fires)for(let j=0;j<77;j++){ep.push(f.x+rr(-1,1),f.y-.25,f.z+rr(-.84,.84));pr.push(rr(),rr(.32,1.24))}
 e.setAttribute('position',new T.Float32BufferAttribute(ep,3));e.setAttribute('uv',new T.Float32BufferAttribute(pr,2));
 embers=new T.Points(e,new T.ShaderMaterial({uniforms:U,depthWrite:false,transparent:true,blending:T.AdditiveBlending,
 vertexShader:`uniform float clock;varying float alpha;void main(){
 float t=fract(uv.x+clock*uv.y*.41),j=uv.x*127.;
 vec3 p=position+vec3(.57*sin(t*7.+j)+2.*t*t,5.5*t*uv.y,.48*sin(j+t*9.));
 vec4 v=viewMatrix*vec4(p,1.);gl_Position=projectionMatrix*v;
 gl_PointSize=clamp(44.*uv.y/(-v.z),1.,7.);alpha=(1.-t)*(.76+.24*sin(j+clock*10.));}`,fragmentShader:`varying float alpha;void main(){gl_FragColor=vec4(1.,.37,.046,alpha*max(0.,1.-length(gl_PointCoord-.5)*2.));}`}));
 embers.frustumCulled=false;embers.renderOrder=6;world.add(embers)
}
function lightning(){
 const path=[];
 function branch(v,d,n,r){
  for(let j=0;j<n;j++){let p=v.clone().add(vec(d+rr(-r,r),-rr(.62,2.6),rr(-.82,.82)));path.push(...v,...p);v=p;
   if(r>1.3&&rnd()<.13)branch(v,rr(-1.4,1.4),ri(4,11),.93)}
 }branch(vec(-20,58,-61),.27,33,1.89);
 let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(path,3));storm.bolt=new T.LineSegments(g,new T.LineBasicMaterial({color:0xffffff,transparent:true}));storm.bolt.visible=false;world.add(storm.bolt)
}
function fxInit(){
 smoke();precipitation();lightning();const state=seed;pavementMist();seed=state;
 fires.forEach((f,i)=>lightFire(f,i*6.354));
 for(let a of lights)if(a.w!==0)glow(vec(a.x,a.y-.104,a.z),abs(a.w)*1.03,a.w>0?[1,.62,.27]:[.16,.91,.71],.61);
 for(let y=6;y<10;y+=1.32)glow(vec(9.91,y,-3.78),3.88,[.92,.141,.047],.34);
 for(let k of [-1,1])glow(vec(4.31+k*1.04,.925,5.023+k*.28),2.3,[1,.72,.37],.4);
}
function weather(dt){
 storm.t+=dt;storm.next-=dt;
 if(storm.next<0){
  storm.next=rr(7.4,18.3);storm.t=0;storm.strength=rr(.47,1.);
  storm.bolt.rotation.y=rr(-1.36,1.36);
  if(typeof thunder==='function')thunder(rr(.29,1.54))
 }
 let t=storm.t,l=(exp(-14*t)+.57*exp(-21*abs(t-.118))+.76*exp(-16*abs(t-.33))+.172*exp(-2.92*t))*storm.strength;
 U.flash.value=l*($('reduce').checked?.13:1);storm.bolt.visible=t<.43&&!$('reduce').checked;storm.bolt.material.opacity=sat(l*2.21)
}


const quad=new T.Mesh(new T.PlaneGeometry(2,2)), flatCam=new T.OrthographicCamera(-1,1,1,-1,0,1);
quad.frustumCulled=false;
function pass(fs,uni){return new T.ShaderMaterial({uniforms:{...U,...uni},depthTest:false,depthWrite:false,
 vertexShader:`varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:'varying vec2 st;\n'+fs})}
const rt=()=>new T.WebGLRenderTarget(32,32,{depthBuffer:false}),fogRT=rt(),glowRT=rt(),glowSwap=rt(),mainRT=new T.WebGLRenderTarget(32,32);
const mistPass=pass(`
 ${common}
 uniform sampler2D zMap;uniform mat4 wpos;
 void main(){
  float d=texture2D(zMap,st).r;
  vec4 wp=wpos*vec4(st*2.-1.,2.*d-1.,1.);
  vec3 ray=wp.xyz/wp.w-origin;
  float dist=length(ray);ray/=dist;float span=min(dist,51.);
  float j=hash(gl_FragCoord.xy)*.35+.33;
  vec3 accum=vec3(0.);float cloud=0.;
  for(int i=0;i<14;i++){
   float t=(float(i)+j)/14.;t=t*t*span;
   vec3 s=origin+ray*t;vec3 c=vec3(0.);
   float den=texture2D(grain,s.xz*.029+vec2(0.006*clock,s.y*.04)).a;
   float den2=texture2D(grain,s.xy*.048+vec2(.002*clock,s.z*.013)).r;
   float f=smoothstep(.22,.86,den*.66+den2*.38);float stepSize=(2.*float(i)+1.)*span/196.;
   cloud+=f*stepSize*exp(-max(0.,s.y)*.612)*(.62+.85*den2);
   for(int k=0;k<10;k++){
    vec3 l=lamps[k].xyz-s;
    float h=max(0.,l.y),ds=dot(l,l);float r=.17+.24*h;
    float diff=abs(lamps[k].w)*.016/(.46+ds);
    float cone=smoothstep(0.,1.,1.-dot(l.xz,l.xz)/(r*r))*(1.-smoothstep(3.,7.,h))*step(0.,l.y);
    if(k==8||k==9){
     vec3 beamDir=normalize(vec3(-.267,-.097,.964));
     float travel=dot(-l,beamDir);
     float r2=.103+max(travel,0.)*.195;
     float distBeam=length(l+beamDir*travel);
     c+=vec3(.141,.112,.069)*(1.-smoothstep(.11,.99,distBeam/r2))*step(0.,travel)*(1.-smoothstep(.19,6.,travel));
    }
    c+=mix(vec3(.15,1.,.86),vec3(1.,.648,.313),step(0.,lamps[k].w))*(diff+cone*.077);
   }
   for(int k=0;k<8;k++){
    vec3 l=flames[k].xyz-s;
    c+=vec3(.111,.023,.002)*flames[k].w/(1.+dot(l,l)*1.7);
   }
   accum+=c*stepSize*(.19+.62*f)*exp(-.028*t);
  }
  gl_FragColor=vec4(accum,min(.47,cloud*.039));
 }`,{zMap:u(sceneRT.depthTexture),wpos:u(new T.Matrix4())});
const mixPass=pass(`uniform sampler2D terrain,scatter,zMap;
uniform vec2 screenUV;
float viewZ(vec2 tc){return 8.325/(185.-texture2D(zMap,tc).x*184.955);}
float contact(vec2 uv){
 float z=viewZ(uv);
 float sum=0.;float radius=clamp(.137/z,.0016,.041);vec2 d=vec2(.888,-.459);
 float c=.0;
 for(int i=0;i<7;i++){
  vec2 delta=screenUV*d*radius*(.233+.138*float(i));
  float a=z-viewZ(uv+delta),b=z-viewZ(uv-delta);
  float limit=.36+.076*float(i);float edge=.006+.0016*z;
  float sa=smoothstep(edge,edge+.066,a)*(1.-smoothstep(limit*.46,limit,a));
  float sb=smoothstep(edge,edge+.066,b)*(1.-smoothstep(limit*.46,limit,b));
  sum+=(sa+sb)*smoothstep(-.015,.05,a+b);
  d=mat2(-.737368,.67549,-.67549,-.737368)*d;
 }
 return clamp(1.-sum*.056*(1.-smoothstep(26.,48.,z)),.59,1.);
}
void main(){vec3 v=texture2D(terrain,st).rgb;vec2 blur=screenUV*.0037;vec4 s=texture2D(scatter,st)*.22;
 s+=(texture2D(scatter,st+blur)+texture2D(scatter,st-blur)+texture2D(scatter,st+vec2(blur.x,-blur.y))+texture2D(scatter,st+vec2(-blur.x,blur.y)))*.195;
 gl_FragColor=vec4(mix(v*mix(contact(st),1.,smoothstep(.44,.83,max(v.r,v.g))),vec3(.324,.442,.54),s.a)+s.rgb,1.);}`,{terrain:u(sceneRT.texture),scatter:u(fogRT.texture),zMap:u(sceneRT.depthTexture),screenUV:u(new T.Vector2())});
const blurPass=pass(`uniform sampler2D img;uniform vec2 shift;uniform float extract;
 vec3 fetchAt(vec2 a){vec3 c=texture2D(img,a).rgb;float t=max(c.r,max(c.g,c.b));return c*mix(1.,smoothstep(.52,.995,t),extract);}
 void main(){vec3 s=fetchAt(st)*.227027;
 s+=(fetchAt(st+shift*1.384615)+fetchAt(st-shift*1.384615))*.316216;
 s+=(fetchAt(st+shift*3.230769)+fetchAt(st-shift*3.230769))*.07027;gl_FragColor=vec4(s,1.);}`,
 {img:u(null),shift:u(new T.Vector2()),extract:u(0)});
const finishPass=pass(`
 ${common}
 uniform sampler2D img,halation,depthImage;uniform vec2 px;uniform float pain,lowHP,aperture,focus,shutter;
 vec3 bokeh(vec2 tc,vec3 sharp){
  float z=8.325/(185.-texture2D(depthImage,tc).x*184.955);
  float coc=min(1.,abs(1.-focus/max(.05,z))*.93)*aperture;
  if(coc<.33)return sharp;
  vec2 v=vec2(.86,.51);vec3 c=sharp;float w=1.;
  for(int i=0;i<16;i++){
   float t=(.43+float(i))*.0625;
   v=mat2(-.737368,.67549,-.67549,-.737368)*v;
   vec2 a=tc+v*px*sqrt(t)*coc*vec2(.96,1.16);
   vec3 s=textureLod(img,a,0.).rgb;float b=1.+pow(max(s.r,max(s.g,s.b)),4.)*1.74;
   float dz=8.325/(185.-textureLod(depthImage,a,0.).x*184.955);
   b*=smoothstep(z*.6,z*.95,dz);
   c+=s*b;w+=b;
  }
  return mix(sharp,c/w,smoothstep(.33,1.31,coc));
 }
 vec3 scene(vec2 p){return texture2D(img,p).rgb;}
 void main(){
  vec2 p=st;vec2 o=st-.5;float edge=dot(o,o);
  vec2 c=p*vec2(25.,13.);vec2 id=floor(c);float rnd=hash(id);
  vec2 q=fract(c)-.5+vec2(.18*sin(rnd*613.),.32*sin(clock*(.44+rnd)+rnd*425.));
  q.x+=q.y*.08;q.y*=.77;
  float rain=(1.-smoothstep(.009,.116,length(q)))*step(.905,rnd)*smoothstep(.08,.22,edge)*smoothstep(.1,.64,.5+.5*cos(clock*.43+434.*rnd));
  p+=q*.24*rain;
  vec3 col=scene(p);vec3 alt=scene(p+vec2(px.x,0))+scene(p-vec2(px.x,0))+scene(p+vec2(0,px.y))+scene(p-vec2(0,px.y));
  vec3 diff=col-alt*.25;
  float contrast=dot(abs(diff),vec3(.246,.66,.094));
  col-=diff*smoothstep(.062,.295,contrast)*.56;
  col+=clamp(diff*.18,-.025,.025);
  if(aperture>.1)col=bokeh(p,col);
  vec3 glow=texture2D(halation,st).rgb;
  vec2 lens=vec2(.015,0.);
  vec3 trail=(texture2D(halation,st+lens).rgb+texture2D(halation,st-lens).rgb)*.32;
  trail+=(texture2D(halation,st+lens*2.07).rgb+texture2D(halation,st-lens*2.07).rgb)*.18;
  col+=glow*.282+trail*vec3(.098,.086,.078);
  if(aperture<.1){col.r=mix(col.r,scene(p+o*px*2.4).r,edge*.55);col.b=mix(col.b,scene(p-o*px*2.4).b,edge*.55);}
  col+=rain*(.035+.22*smoothstep(.005,.081,q.y));
  col*=vec3(.87,.977,1.052)+vec3(.13,.043,0.)*smoothstep(.52,.93,col.r); col=max(vec3(0.),(col-.215)*1.16+.171);
  float lum=dot(col,vec3(.25,.657,.093));col=mix(vec3(lum),col,1.010);
  col+=vec3(-.003,.008,.014)*(1.-smoothstep(.03,.38,lum));
  col=mix(vec3(.019,.027,.032),col,.983)+vec3(.013,.006,-.009)*smoothstep(.43,.9,lum);
  col=col/(.934+max(vec3(0.),col-.722)*.445);
  col*=1.024;col+=vec3(.006,.008,.011)*(1.-smoothstep(.02,.18,lum));
  col*=1.-smoothstep(.065,.52,edge)*.42;
  float f=(pain+lowHP*(.52+.17*sin(5.*clock)))*smoothstep(.049,.37,edge)*(texture2D(grain,st*1.7).r+.59);
  col=mix(col,vec3(.608,.017,.004),sat(f)*.89);
  col+=.021*(hash(gl_FragCoord.xy+fract(clock*11.8))-.5);
  gl_FragColor=vec4(col*shutter,1.);
 }`,{depthImage:u(sceneRT.depthTexture),aperture:u(0),focus:u(2),shutter:u(1),img:u(mainRT.texture),halation:u(glowRT.texture),px:u(new T.Vector2()),pain:u(0),lowHP:u(0)});
function drawQuad(s,d){quad.material=s;renderer.setRenderTarget(d);renderer.render(quad,flatCam)}
let viewScale=1,drawN=0,viewDirty=true;
function resize(){
 const w=innerWidth,h=innerHeight,aspect=w/h;let scale=min(devicePixelRatio,1.6,2600/max(w,h))*viewScale;
 let W=round(w*scale),H=round(h*scale);
 renderer.setSize(W,H,false);
 cam.aspect=mirror.aspect=eye.aspect=aspect;
 eye.fov=aspect<1.17?min(78,54*1.16/aspect):54;eye.updateProjectionMatrix();
 cam.updateProjectionMatrix();mirror.updateProjectionMatrix();
 sceneRT.setSize(W,H);mainRT.setSize(W,H);reflRT.setSize(ceil(W*.5),ceil(H*.5));
 fogRT.setSize(ceil(W*.42),ceil(H*.42));glowRT.setSize(ceil(W*.25),ceil(H*.25));glowSwap.setSize(glowRT.width,glowRT.height);
 floorMesh.material.uniforms.screen.value.set(W,H);
 mixPass.uniforms.screenUV.value.set(H/W,1); finishPass.uniforms.px.value.set(1/W,1/H);viewDirty=true
}
function frame(t){
 U.clock.value=t;U.origin.value.copy(cam.position);cam.getWorldDirection(U.forward.value);
 renderer.info.reset();
 if(viewDirty||drawN%(viewScale<.8?4:2)===0){
  let at=vec().copy(cam.position).addScaledVector(U.forward.value,8);
  at.set(round(at.x*2)*.5,3,round(at.z*2)*.5);
  sunCam.position.copy(at).addScaledVector(U.sun.value,62);sunCam.lookAt(at);sunCam.updateMatrixWorld(true);
  sunView.multiplyMatrices(sunCam.projectionMatrix,sunCam.matrixWorldInverse);
  world.overrideMaterial=sunDepth;renderer.setRenderTarget(sunMap);renderer.clear();renderer.render(world,sunCam);world.overrideMaterial=null
 }
 if(viewScale>.65||drawN%2===0||viewDirty){
  mirror.position.copy(cam.position);mirror.position.y*=-1;mirror.rotation.set(-cam.rotation.x,cam.rotation.y,-cam.rotation.z,'YXZ');mirror.fov=cam.fov;mirror.updateProjectionMatrix();
  floorMesh.visible=false;precip.visible=false;sky.position.copy(mirror.position);U.reflected.value=1;
  renderer.setRenderTarget(reflRT);renderer.clear();renderer.render(world,mirror);
  floorMesh.visible=true;precip.visible=true;U.reflected.value=0;viewDirty=false
 }
 sky.position.copy(cam.position);renderer.setRenderTarget(sceneRT);renderer.clear();renderer.render(world,cam);
 mistPass.uniforms.wpos.value.multiplyMatrices(cam.matrixWorld,cam.projectionMatrixInverse);
 drawQuad(mistPass,fogRT);drawQuad(mixPass,mainRT);
 renderer.clearDepth();renderer.render(vm,eye);
 const u=blurPass.uniforms;
 for(let i=0;i<4;i++){
  u.extract.value=+(i===0);u.img.value=i===0?mainRT.texture:i%2?glowSwap.texture:glowRT.texture;
  u.shift.value.set(i%2?0:(i>1?2.38:.81)/glowRT.width,i%2?(i>1?2.38:.81)/glowRT.height:0);
  drawQuad(blurPass,i%2?glowRT:glowSwap)
 }
 drawQuad(finishPass,null);drawN++
}


// Fine spray at pavement level. Motion is evaluated in the vertex stage.
function pavementMist(){
 const count=1180,p=[],seeds=[];
 for(let i=0;i<count;i++){
  let x=rr(-13,13),z=rr(-13,13),a=rr(),h=rr(.55,1.15);
  for(let j=0;j<3;j++){p.push(x,j,z);seeds.push(a,h)}
 }
 let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('uv',new T.Float32BufferAttribute(seeds,2));
 let m=new T.ShaderMaterial({uniforms:U,transparent:true,depthWrite:false,blending:T.AdditiveBlending,
 vertexShader:`
 uniform float clock,flash;uniform vec3 origin;varying float alpha;
 void main(){
  float life=fract(uv.x+clock*uv.y*1.72),k=clamp(life*4.1,0.,1.);
  vec2 xz=mod(position.xz-origin.xz+13.,26.)-13.;
  float dist=length(xz);float dir=position.y*2.094+uv.x*287.;
  float d=.077*k*uv.y;
  vec3 x=vec3(xz.x+origin.x+sin(dir)*d,.023+.067*4.*k*(1.-k)*uv.y,xz.y+origin.z+cos(dir)*d);
  vec4 v=viewMatrix*vec4(x,1.);gl_Position=projectionMatrix*v;
  gl_PointSize=clamp(13.*uv.y/max(.05,-v.z),1.,3.);
  alpha=.41*(1.-k)*(1.-smoothstep(7.,13.,dist))*(1.+flash);
 }`,
 fragmentShader:`varying float alpha;void main(){gl_FragColor=vec4(.65,.778,.87,alpha*max(0.,1.-length(gl_PointCoord-.5)*2.));}`
 });
 let splash=new T.Points(g,m);splash.frustumCulled=false;splash.renderOrder=6;world.add(splash);
 // Loose paper travels along the two street axes under the wind.
 let geo=new T.InstancedBufferGeometry().copy(new T.PlaneGeometry(1,1)),src=[];
 for(let i=0;i<34;i++)src.push(rr(-7,7),rr(-47,22),rnd(),rr(.094,.234));
 geo.setAttribute('phase',new T.InstancedBufferAttribute(new Float32Array(src),4));geo.instanceCount=src.length/4;
 let paper=new T.Mesh(geo,new T.ShaderMaterial({uniforms:U,side:T.DoubleSide,
  vertexShader:`
   attribute vec4 phase;uniform float clock;varying float shade;
   void main(){
    float a=phase.z*321.,t=clock*(.272+phase.z*.26)+a;float gust=smoothstep(-.2,.99,sin(t));
    vec3 p=vec3(phase.x+1.42*sin(t*2.),.056+gust*(.68+.45*sin(t*7.)),phase.y+cos(t)*3.7);
    float tilt=gust*sin(11.*t)*3.;float d=position.y*phase.w;
    vec2 v=vec2(position.x*phase.w*.62,d*cos(tilt));
    p.xz+=mat2(cos(2.*t),-sin(2.*t),sin(2.*t),cos(2.*t))*v;p.y+=d*sin(tilt);
    shade=.178+.23*abs(cos(tilt))+.056*sin(a);
    gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
   }`,
  fragmentShader:`varying float shade;void main(){gl_FragColor=vec4(vec3(shade)*vec3(.99,.937,.86),1.);}`
 }));paper.frustumCulled=false;world.add(paper)
}

