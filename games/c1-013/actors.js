'use strict';
const fp={gun:group(vm),support:null,pack:null,jerk:null,flare:null,reflex:null};
function hands(){
 const root=fp.gun;
 cast('VXR.frame',root,0,0,0,0,1,handMat);cast('Glove.right',root,0,0,0,0,1,handMat);
 fp.jerk=cast('VXR.motion',root,0,0,0,0,1,handMat);
 fp.pack=cast('VXR.carriage',root,0,0,0,0,1,handMat);
 fp.support=cast('Glove.left',root,0,0,0,0,1,handMat);
 const outline=new T.Shape();outline.moveTo(-.041,-.004);outline.lineTo(-.041,.027);
 outline.absellipse(0,.027,.041,.033,Math.PI,0,true);
 outline.lineTo(.041,-.004);outline.closePath();
 const lens=new T.Mesh(new T.ShapeGeometry(outline,24),new T.ShaderMaterial({
  transparent:true,depthWrite:false,uniforms:{...U},
  vertexShader:`varying vec2 q;void main(){q=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:`uniform sampler2D grain;varying vec2 q;uniform float flash;
    void main(){float r=length(q-vec2(0,.021));vec4 p=texture2D(grain,q*4.13);
    float wet=smoothstep(.63,.78,p.r);vec3 c=mix(vec3(.027,.073,.09),vec3(.18,.405,.49),wet*.7+flash);
    gl_FragColor=vec4(c,.115+.3*smoothstep(.023,.046,r)+.23*wet);}`}));
 add(root,lens,0,0,.008);
 fp.reflex=group(root,0,.02,.046);let dot=new T.Mesh(new T.CircleGeometry(.00176,16),new T.MeshBasicMaterial({color:0xff1b0b}));fp.reflex.add(dot);
 glow(vec(0,0,.002),.024,[1,.048,.006],1,fp.reflex);
 const flare=group(root,0,-.11,-.681);fp.flare=flare;
 const g=canvas(256),r=g.createRadialGradient(128,128,0,128,128,121);
 r.addColorStop(0,'#fffff8');r.addColorStop(.17,'#ffedd6');r.addColorStop(.42,'#ffb045ef');r.addColorStop(1,'#f6430900');g.fillStyle=r;
 for(let j=0;j<13;j++){g.translate(128,128);g.rotate(.49);g.translate(-128,-128);g.beginPath();g.moveTo(106,127);g.lineTo(117+rr(0,35),rr(0,99));g.lineTo(152,128);g.fill()}
 const fx=new T.Sprite(new T.SpriteMaterial({map:tex(g,false),transparent:true,blending:T.AdditiveBlending,depthWrite:false}));
 fx.scale.set(.35,.35,1);flare.add(fx);glow(vec(0,0,0),.63,[1,.49,.062],1.34,flare);flare.visible=false
}
function poseGun(dt,state){
 const {aim,run,phase,pace,swayX,swayY,fire,load,time,hit,jump,kickV,heal}=state;
 let turn=sin(load*PI),reach=smooth(sat(load*5))*smooth(sat((1-load)*4)),hurt=sin(heal*PI),jab=sin(PI*kickV);
 let hip=1-aim,march=hip*pace,angle=phase,small=min(1,cam.aspect/1.42);
 let x=(.169+.012*sin(time*1.44)*.23+.017*march*sin(angle))*hip*small;
 let y=lerp(-.112,-.02,aim)+(.0024*sin(time*2.2)-.012*march*abs(cos(angle)))*hip;
 let z=lerp(-.471,-.336,aim)+.052*fire;
 fp.gun.position.set(x-.035*turn-.084*jab+swayX*.012,y-.016*turn-.059*run-.015*fire+.036*jab-.18*hurt-.015*jump+swayY*.012,z+turn*.081-.146*jab);
 fp.gun.rotation.set(.119*hip+fire*.081+.015*march*cos(angle*2)+.287*reach+.13*jab-.25*run-.35*hurt+hit*.12,.163*hip+.34*run+.293*turn-.17*jab+swayX*.033,-.053*hip-.51*reach-.91*jab+.039*march*sin(angle)+swayX*.057+.24*run+hurt*.41,'YXZ');
 fp.jerk.position.z=fire*.063;fp.pack.position.y=-.32*pow(sin(load*PI),5);fp.pack.position.z=-.06*turn;
 fp.support.position.set(-.068+.021*turn,-.151-.069*reach-.178*pow(sin(load*PI),5),-.271+.24*reach);
 fp.support.rotation.z=reach*.65;fp.flare.visible=fire>.56;fp.flare.rotation.z=fire*18;fp.flare.scale.setScalar(.61+fire*.49)
}


const shadowLobe=new T.MeshBasicMaterial({map:(()=>{
 let c=canvas(128),g=c.createRadialGradient(64,64,0,64,64,64);
 for(let [v,a] of [[0,.95],[.23,.73],[.53,.34],[1,0]])g.addColorStop(v,'rgba(0,0,0,'+a+')');c.fillStyle=g;c.fillRect(0,0,128,128);return tex(c,false)
})(),transparent:true,depthWrite:false,opacity:.86});
function newInfected(i,x,z,fast){
 const style=i%4,{root,b:bones,body}=anatomy(style);
 root.position.set(x,0,z);world.add(root);
 let shadeObj=new T.Mesh(geom('plane',()=>new T.PlaneGeometry(1,1)),shadowLobe);
 shadeObj.scale.set(1.05,1.74,1);shadeObj.rotation.x=-PI/2;add(root,shadeObj,0,.024,-.16);shadeObj.renderOrder=0;
 let s=i===0?1.1:rr(.91,1.105);root.scale.set(s*rr(.9,1.11),s,s);
 return {root,body,style,b:bones,x,z,s,phase:rr(0,6.28),offset:rr(0,5),fast,dir:0,speed:(fast?rr(2.65,3.27):rr(.8,1.32)),hp:fast?94:108,mode:0,cool:rr(.1,1.1),aggro:0,stun:0,hit:0,attack:0,corpse:0,dead:false,head:vec(),chest:vec(),wander:rr(0,6.28),turn:rr(.3,3),lean:rr(-.24,.24),fall:pick([-1,1]),hand:pick([-1,1]),rage:0,hurt:0}
}
// Stance advances by distance covered. Legs use a two-link solve with an independent ankle roll.
function animateEnemy(a,dt,t,speed,alert){
 const b=a.b,travel=hypot(a.x-(a.lastX??a.x),a.z-(a.lastZ??a.z))/a.s;
 a.lastX=a.x;a.lastZ=a.z;
 const cinematic=mode==='intro'&&!a.directed,rate=cinematic?.26:sat(speed*.92),sprint=sat((speed-1.45)*.65),style=a.style;
 const planted=.614-sprint*.161,stepLen=(.287+.218*rate+.18*sprint)*(style===2?.93:1);
 if(!a.directed)a.phase+=cinematic?dt*3.12:TAU*min(.25,travel)*planted/stepLen;
 const f=a.phase,w=sin(f),l=sin(t*1.84+a.offset),v=sin(a.attack*PI),recoil=a.hit;
 const fall=smooth(sat((a.corpse-.12)*1.28)),down=smooth(sat((a.corpse-.21)*1.41)),collapse=sin(fall*PI);
 const bob=.021*rate*cos(f*2-.86),limp=a.lean*.055*w;
 const height=.854-bob+.006*l-.023*sprint+limp-.026*rate;
 const sway=.038*rate*sin(f-.32),jolt=pow(.5+.5*sin(3.42*t+1.83*a.offset),11);
 const lean=.241+.037*style+.058*l+.089*rate+.164*sprint+.023*sin(2*f)+.42*v-.374*recoil;
 const look=.107*sin(t*.86+a.offset)+.146*jolt+a.lean*.42,drop=1-down;
 a.root.position.set(a.x,0,a.z);a.root.rotation.y=a.dir;
 b.pelvis.position.y=lerp(height,.166,fall)-.048*collapse;
 b.pelvis.position.z=-.32*fall;
 b.pelvis.rotation.set(-1.38*down+.21*collapse,.096*w*rate+.07*collapse,.93*sway+down*.173*a.fall);
 b.spine.rotation.set(lean*drop-.127*down+.55*collapse,-.198*w*rate+.29*recoil*a.fall+.164*down,-sway+a.lean*.26+.064*sin(f*.74)+fall*.23*a.fall);
 b.neck.rotation.set((.115+.05*l-.087*v)*drop,look*.36,a.lean*.21+.042*l);
 b.skull.rotation.set((-lean*.77-.113-.055*sin(t*2+a.offset)+.117*jolt-.26*recoil)*drop+.22*fall,.143*w*rate+look*.67-.066*v,a.lean*.58+.075*l+.086*jolt+.117*fall);
 b.jaw.rotation.x=(.021+.035*style+.037*(1+sin(t*2.16+f*.11))+.114*alert+.241*v+.077*jolt)*drop+.114*fall;
 for(let s of [-1,1]){
  const ph=(f/TAU+(s>0?.5:0))%1,phase=ph<planted?ph/planted:(ph-planted)/(1-planted);
  const airborne=ph>=planted?sin(phase*PI):0,drag=s===a.hand?.76:1;
  const z=(.5-(ph<planted?phase:1-smooth(phase)))*stepLen*(cinematic?.2:sat(speed*4))-.033;
  const lift=airborne*airborne*(.131+.17*sprint)*rate*drag;
  const h=max(.3,height-.108-lift);
  let knee=Math.acos(limit((h*h+z*z-.439*.439-.36*.36)/(.878*.36),-.98,.997));
  let thigh=atan2(-z,h)-atan2(.36*sin(knee),.439+.36*cos(knee));
  const heel=airborne*(.441+.531*sprint)*rate*(1-phase*1.37);
  if(fall>0){
   // A folding knee absorbs the hit. The heel slides forward as the pelvis comes to rest.
   let rise=max(.01,b.pelvis.position.y-.108-.015*fall);
   let slide=lerp(z,s===a.fall?.696:.794,fall);
   knee=Math.acos(limit((rise*rise+slide*slide-.439*.439-.36*.36)/(.878*.36),-.98,.997));
   thigh=atan2(-slide,rise)-atan2(.36*sin(knee),.439+.36*cos(knee))-b.pelvis.rotation.x
  }
  b['thigh'+s].rotation.set(thigh,s*.069,s*(.067+.073*fall));
  b['knee'+s].rotation.set(knee,0,s*.013);
  b['foot'+s].rotation.set((heel-thigh-knee-.015)*drop+.125*fall,s*.073,s*.054*drop);
  const reach=(s===a.hand?1.208:.415)*alert,cycle=sin(f+s*.25+.4)*s;
  let hanging=.145*sin(t*1.43+a.offset+s*1.45);
  let grab=reach*(.808+.19*sin(t*1.56+s))+.062*style+v*(1.22-reach*.66);
  b['clavicle'+s].rotation.set(-.116*grab,-s*(.26*grab+.074*cycle),s*(.094*grab+.047*l));
  b['shoulder'+s].rotation.set((-.165-grab+cycle*(.094+.321*rate)+hanging)*drop+.56*recoil+.285*fall,s*(.123+.147*cycle),s*(.155+.052*l+.27*recoil+.11*v+.843*fall));
  b['elbow'+s].rotation.set(-.187-.266*reach-.125*cos(f*.81+s)-.231*sprint-.17*v-.328*collapse,-s*.094,s*(.081+.095*l));
  b['wrist'+s].rotation.set(.17+.114*l+.173*reach-.253*v,s*(.14+.21*reach+.15*cycle),s*(.061+.137*sin(t*1.23+s)))
 }
 a.root.updateMatrixWorld();
 if(fall>0){
  const mesh=a.body,g=mesh.geometry;
  let low=1;for(const id of g.userData.support){
   vtmp.fromBufferAttribute(g.attributes.position,id);mesh.applyBoneTransform(id,vtmp);low=min(low,vtmp.y)
  }
  if(low<-.003){b.pelvis.position.y-=low+.003;a.root.updateMatrixWorld()}
 }
 a.head.set(0,.116,.026).applyMatrix4(b.skull.matrixWorld);a.chest.set(0,.324,.046).applyMatrix4(b.spine.matrixWorld)
}
