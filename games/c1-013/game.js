'use strict';
let mode='intro',score=0,P,simTime=0,clock=1.14,wave=1,kills=0,remain=0,pending=0,nextWave=0,waveTime=0,spawnTime=0,announce=0,plusTime=0,hitTime=0,aliveTime=0,currentBest=0;
let horde=[],loot=[],sparks=[],splats=[],pressed=new Set(),mouse={down:false,right:false,queued:0,x:0,y:0},joy={x:0,y:0};
const screenRay=vec(),vtmp=vec(),WALK=.34,relTime=1.82,healTime=1.34;
function status(text,t=2){$('message').textContent=text;announce=t}
const limit=(x,a,b)=>min(b,max(a,x)),two=n=>('0'+n).slice(-2);
const yawDelta=(x,y)=>atan2(sin(y-x),cos(y-x));
function resetPlayer(){
 P={x:0,z:11,y:0,vx:0,vz:0,vy:0,yaw:0,pitch:.029,aim:0,run:0,crouch:0,phase:0,pace:0,swayX:0,swayY:0,fire:0,load:0,time:0,hit:0,jump:0,kickV:0,heal:0,light:true,
  step:0,energy:100,staminaLock:false,loadT:0,healT:0,kickT:0,recover:0,invuln:0,health:100,mag:30,reserve:150,kits:2,cool:0,recoil:0,bloom:0,stun:0}
}
// Navigation raster follows the exact same street barriers as player collision.
const gw=125,gh=117,cell=.686,gx=-42.5,gz=-51.2,blocked=new Uint8Array(gw*gh),distances=new Int16Array(gw*gh),queue=new Int32Array(gw*gh);
function overlap(x,z,r){
 for(const b of rects)if(abs(b.x-x)<b.w+r&&abs(b.z-z)<b.d+r)return true;
 return false
}
function walkable(x,z){
 return abs(x)<40.54&&z>-48.36&&z<25.44&&(abs(x)<10.36||abs(z+20)<7.48)
}
function buildNav(){
 for(let i=0;i<blocked.length;i++){
  let x=gx+cell*(i%gw),z=gz+cell*floor(i/gw);
  blocked[i]=(!walkable(x,z)||overlap(x,z,.346))?1:0
 }
}
function gridIndex(x,z){return round((x-gx)/cell)+gw*round((z-gz)/cell)}
const dir4=[-1,1,-gw,gw],dir8=[...dir4,-gw-1,-gw+1,gw-1,gw+1];let lastTile=-1;
function flow(){
 let k=gridIndex(P.x,P.z);if(k===lastTile)return;lastTile=k;
 distances.fill(32760);let first=0,last=0;
 distances[k]=0;queue[last++]=k;
 for(let n of dir8)if(!blocked[k+n]){distances[k+n]=1;queue[last++]=k+n}
 while(first<last){let l=queue[first++],d=distances[l]+1;
  for(let n of dir4){let j=l+n;if(!blocked[j]&&distances[j]>d){distances[j]=d;queue[last++]=j}}
 }
}
function move(o,dx,dz,r){
 let x=o.x+dx,z=o.z+dz;
 for(let i=0;i<2;i++)for(let b of rects){
  if(abs(x-b.x)>=r+b.w||abs(z-b.z)>=r+b.d)continue;
  let px=x-limit(x,b.x-b.w,b.x+b.w),pz=z-limit(z,b.z-b.d,b.z+b.d),d=px*px+pz*pz;
  if(d>1e-10){if(d<r*r){let k=r/sqrt(d)-1;x+=px*k;z+=pz*k}}
  else if(b.w-abs(x-b.x)<b.d-abs(z-b.z))x=b.x+(x>b.x?1:-1)*(b.w+r);
  else z=b.z+(z>b.z?1:-1)*(b.d+r)
 }
 o.x=limit(x,-40.53,40.53);o.z=limit(z,-48.45,25.42);
 if(abs(o.x)>10.45&&abs(o.z+20)>7.57){
  if(abs(o.x)-10.45<abs(o.z+20)-7.57)o.x=Math.sign(o.x)*10.45;
  else o.z=o.z>-20?-12.43:-27.57
 }
}
function barrierRay(x,y,z,dx,dy,dz,len,pad=0){
 const ix=1/(dx||1e-8),iz=1/(dz||1e-8);
 for(const b of rects){
  let X=b.x-x,Z=b.z-z,x0=(X-b.w-pad)*ix,x1=(X+b.w+pad)*ix,z0=(Z-b.d-pad)*iz,z1=(Z+b.d+pad)*iz;
  let t=max(min(x0,x1),min(z0,z1),.001),end=min(max(x0,x1),max(z0,z1));
  if(end<t||t>len)continue;
  if(y+dy*t<b.y||y+dy*end<b.y)len=t
 }
 return len
}
function steer(a,dx,dz,d){
 if(d<1.24||barrierRay(a.x,.3,a.z,dx/d,0,dz/d,d,.31)>=d)return atan2(dx,dz);
 const k=gridIndex(a.x,a.z);let best=1e6,X=dx,Z=dz;
 for(let n of dir8){
  let l=k+n;if(blocked[l])continue;
  let wx=gx+(l%gw)*cell-a.x,wz=gz+floor(l/gw)*cell-a.z;
  let cost=distances[l]+hypot(wx,wz)*.31-(wx*dx+wz*dz)*.12/d;
  if(abs(n)>gw-2&&abs(n)!==gw){const v=n>0?gw:-gw;if(blocked[k+v]||blocked[k+n-v])cost+=6}
  if(cost<best){X=wx;Z=wz;best=cost}
 }
 return atan2(X,Z)
}
const openings=[[-1.17,6.32],[1.62,2.94],[-1.56,-1.8],[.13,-3.07],[2.6,-6.3],[-4.42,-3.63],[-.8,-12],[-2.1,-19],[6.2,-16],[-14.2,-20],[.3,-33.5],[17,-23.7]];
function spawn(x,z,i,instant=false){
 let a=newInfected(i,x,z,wave>1&&rnd()<min(.48,.115*wave));
 a.dir=atan2(P.x-x,P.z-z);a.speed*=min(1.8,1+(wave-1)*.076);a.hp+=min(54,(wave-1)*6);
 a.aggro=instant||wave>1&&rnd()<.65?1:0;
 if(i===0){a.hand=1;a.lean=-.161;a.offset=1.5;a.phase=1.64}
 horde.push(a);animateEnemy(a,0,0,.6,.75);return a
}
function randomSpawn(){
 for(let j=0;j<110;j++){
  let x=rr(-9.93,9.93),z=rr(-47,24);
  if(j%4===0){x=rr(-39,39);z=rr(-27,-13)}
  let d=hypot(x-P.x,z-P.z),q=gridIndex(x,z);
  if(d<13||d>38&&j<65||blocked[q]||distances[q]>=32760||overlap(x,z,.52))continue;
  if(horde.some(a=>!a.dead&&hypot(x-a.x,z-a.z)<1.17))continue;
  spawn(x,z,ri(1,80),true);return true
 }
 return false
}
function beginWave(){
 waveTime=0;nextWave=0;remain=12+4*(wave-1);pending=remain;spawnTime=0;
 if(wave===1){openings.forEach(([x,z],i)=>spawn(x,z,i));pending=0}
 else{
  for(let i=0;i<min(remain,13+wave);i++)if(randomSpawn())pending--;
  status('Wave '+two(wave),2.2);sound('sine',149,43,.307,1.82);
 }
}
function removeEnemies(){
 for(const a of horde)retire(a);horde.length=0
}
function enemyStep(dt){
 flow();waveTime+=dt;
 if(pending>0&&(spawnTime-=dt)<=0&&horde.filter(a=>!a.dead).length<min(wave+15,25)){
  if(randomSpawn())pending--;spawnTime=1.08
 }
 if(nextWave>0){
  nextWave-=dt;
  if(nextWave<=0){wave++;removeEnemies();beginWave()}
  else if(nextWave<4.8)status('Next wave in '+ceil(nextWave),.9)
 }
 for(let i=horde.length-1;i>=0;i--){
  const a=horde[i];a.hit=max(0,a.hit-dt*5.71);
  if(a.dead){
   a.corpse+=dt;
   if(a.corpse>10){retire(a);horde.splice(i,1);continue}
   if(a.corpse<1.32)animateEnemy(a,dt,simTime,0,0);
   else if(a.corpse>8.35)a.root.position.y-=dt*.5;
   continue
  }
  let dx=P.x-a.x,dz=P.z-a.z,d=max(.01,hypot(dx,dz)),ang=atan2(dx,dz);
  a.stun=max(0,a.stun-dt);a.cool-=dt;a.rage-=dt;
  if(!a.aggro&&(remain<=4||d<13||waveTime>10+a.offset*3.15||P.fire>.38&&d<28))a.aggro=1;
  if(a.rage<=0&&d<10&&a.aggro){a.rage=rr(3,8);howl(a,d)}
  let target=ang,v=a.speed;
  if(a.aggro){
   target=steer(a,dx,dz,d);v*=.864+.174*sin(a.phase*2);if(remain<=3&&d>9)v*=1.67;
   v*=smooth(sat((waveTime-.31)*.6))*.76+.24;
   if(d<1.02)v*=sat((d-.68)*2.88)
  }else{
   a.turn-=dt;if(a.turn<0){a.wander=rr(0,TAU);a.turn=rr(1.4,4.1)}
   target=a.wander;v=.338
  }
  const diff=yawDelta(a.dir,target);a.dir+=diff*min(1,dt*(a.aggro?6.44:1.67));v*=max(.16,cos(diff));
  if(d<1.53&&a.cool<0&&a.attack===0&&a.stun<=0&&abs(yawDelta(a.dir,ang))<.82&&barrierRay(a.x,.52,a.z,dx/d,0,dz/d,d)>=d){
   a.attack=1;a.cool=rr(1.28,1.76);a.hurt=false
  }
  if(a.attack>0){
   a.attack=max(0,a.attack-dt*1.76);v*=.33;
   if(!a.hurt&&a.attack<.54){
    a.hurt=true;if(d<1.74&&P.y<.69&&a.stun<=0&&P.invuln<=0&&barrierRay(a.x,.52,a.z,dx/d,0,dz/d,d)>=d)damage(a.fast?14:18)
   }
  }
  if(a.stun>0)v=0;
  let ax=sin(a.dir)*v,az=cos(a.dir)*v;
  for(const b of horde){
   if(a===b||b.dead)continue;
   let fx=a.x-b.x,fz=a.z-b.z;if(abs(fx)>.88||abs(fz)>.88)continue;let dist=max(.02,hypot(fx,fz)),push=max(0,.69-dist)*4.5/dist;
   ax+=fx*push;az+=fz*push
  }
  if(d<.76){ax-=dx/d*(.76-d)*15;az-=dz/d*(.76-d)*15}
  move(a,ax*dt,az*dt,.293);
  if(a.aggro){
   if(!a.prev||simTime-a.prev>2.1){
    if(a.prev&&d>2&&hypot(a.px-a.x,a.pz-a.z)<.28){
     if(d>9&&abs(yawDelta(P.yaw,atan2(dx,dz)))>1.21&&randomSpawn()){retire(a);horde.splice(i,1);continue}
     a.dir=target+rr(-.6,.6);move(a,sin(target)*.205,cos(target)*.205,.284)
    }
    a.prev=simTime;a.px=a.x;a.pz=a.z
   }
  }
  animateEnemy(a,dt,simTime,v,a.aggro?1:.18)
 }
}
function supply(x,z,medical=false){
 let g=group(world,x,.026,z),bar=medical?[1.2,.078,.036]:[.43,1.24,.64];
 cast(medical?'Medicine':'Supplies',g,0,0,0,rr(-.24,.24));
 const o=glow(vec(0,.49,0),1.39,bar,.71,g);
 loot.push({g,x,z,medical,o})
}
function takeLoot(){
 for(let i=loot.length-1;i>=0;i--){
  let a=loot[i];a.o.material.opacity=.45+.23*sin(simTime*3.52);
  if(hypot(P.x-a.x,P.z-a.z)<1.47&&(a.medical?P.kits<4:P.reserve<270)){
   if(a.medical)P.kits++;else P.reserve=min(270,P.reserve+45);
   status(a.medical?'+1 medkit':'+45 ammo',1.11);clickSfx();a.o.material.dispose();world.remove(a.g);loot.splice(i,1)
  }
 }
}
function damage(n){
 P.health=max(0,P.health-n);P.hit=1;P.invuln=.535;P.stun=.16;P.recoil+=.026;
 acoustics.wound();
 if(P.health===0)endGame()
}
function kill(a,critical){
 a.dead=true;a.attack=0;a.stun=0;kills++;remain--;score+=critical?150:100;
 if(rnd()<.27&&loot.length<12)supply(a.x,a.z,rnd()<.26);
 if(remain<=0){
  nextWave=7;status('Wave clear   /   +60 ammo',2.22);P.reserve=min(270,P.reserve+60);P.kits=min(4,P.kits+1);
  sound('sine',174,112,.23,1.41);sound('sine',315,231,.18,1.31,.27)
 }
}


const dotGeo=new T.IcosahedronGeometry(.5,0),hitMaterials=[0x771309,0x480e09,0xffb349,0xffecaf,0x6b645a].map(c=>new T.MeshBasicMaterial({color:c})),floorMark=new T.MeshBasicMaterial({color:0x3d0908,transparent:true,opacity:.73,depthWrite:false,map:bloomDot});
function spray(pos,flesh,head=false){
 let n=flesh?(head?24:13):9;
 for(let i=0;i<n;i++){
  let g=new T.Mesh(dotGeo,hitMaterials[flesh?ri(0,1):ri(2,4)]),s=rr(.012,flesh?.057:.029);
  g.scale.set(s,s*rr(.6,2.87),s);g.position.copy(pos);world.add(g);
  sparks.push({g,v:vec(rr(-1.9,1.9),rr(.26,2.68),rr(-1.8,1.8)),t:rr(.126,.55)})
 }
 if(flesh){
  let g=new T.Mesh(geom('plane',()=>new T.PlaneGeometry(1,1)),floorMark);g.rotation.x=-PI/2;g.scale.set(rr(.78,1.37),rr(.9,1.66),1);add(world,g,pos.x,.019,pos.z);splats.push(g);
  if(splats.length>38)world.remove(splats.shift())
 }
}
function particles(dt){
 for(let i=sparks.length-1;i>=0;i--){
  let s=sparks[i];s.t-=dt;s.v.y-=9.66*dt;s.g.position.addScaledVector(s.v,dt);s.g.rotation.z+=.24;
  if(s.t<=0||s.g.position.y<0){world.remove(s.g);sparks.splice(i,1)}
 }
}
const ray=new T.Ray(),pt=vec(),sph=new T.Sphere();
function impact(a,crit,point,power){
 a.hp-=power;a.hit=1;a.aggro=1;
 if(crit||a.hp<=0||rnd()<.53){a.stun=.173;a.attack=0}
 spray(point,true,crit);
 let fatal=a.hp<=0;
 if(fatal)kill(a,crit);
 hitTime=.151;$('hit').style.color=fatal?'#ff4425':'white';
 if(fatal){$('feed').innerHTML=crit?'<em>Headshot</em> &nbsp; +150':'+100';plusTime=.78}
 acoustics.hit(a,fatal)
}
function shoot(){
 if(P.mag<=0){reload();return}
 P.mag--;P.fire=1;P.cool=max(0,P.cool)+.105;P.recoil=min(.065,P.recoil+rr(.005,.012));P.bloom=min(.009,P.bloom+.00168);
 report();cam.getWorldDirection(screenRay);
 let spread=(.0019+P.bloom*.54+P.pace*.008+P.run*.017)*(1-.851*P.aim);
 screenRay.x+=rr(-spread,spread);screenRay.y+=rr(-spread,spread);screenRay.z+=rr(-spread,spread);screenRay.normalize();ray.set(cam.position,screenRay);
 let hitD=barrierRay(...cam.position,...screenRay,91),victim=null,critical=false,amount=0;
 if(screenRay.y<0)hitD=min(hitD,-cam.position.y/screenRay.y);
 function zone(a,pos,r,pow,head=false){
  sph.set(pos,r*a.s);if(!ray.intersectSphere(sph,pt))return;
  let d=cam.position.distanceTo(pt);
  if(d<hitD){hitD=d;victim=a;critical=head;amount=pow}
 }
 for(let a of horde)if(!a.dead){
  zone(a,a.head,.17,224,true);
  zone(a,a.chest,.248,45);zone(a,vtmp.copy(a.chest).lerp(a.head,.41),.224,48);
  zone(a,vtmp.set(a.x,a.s*1.077,a.z),.214,41);
  for(let s of [-1,1]){
   zone(a,vtmp.set(0,-.32,0).applyMatrix4(a.b['thigh'+s].matrixWorld),.145,32);
   zone(a,vtmp.set(0,-.191,.015).applyMatrix4(a.b['knee'+s].matrixWorld),.148,29);
   zone(a,vtmp.set(0,-.085,0).applyMatrix4(a.b['shoulder'+s].matrixWorld),.112,35)
  }
 }
 ray.at(hitD,pt);
 if(victim)impact(victim,critical,pt,amount);
 else if(hitD<65){spray(pt,false);acoustics.strike(pt.x,pt.y,pt.z)}
}
function reload(){
 if(P.mag>=30||P.reserve<=0||P.loadT>0||P.healT>0||P.kickT>0)return;
 P.loadT=relTime;clickSfx(0,.63);P.run=0
}
function heal(){
 if(P.health>=100||P.kits<1||P.healT>0||P.kickT>0)return;
 P.loadT=0;P.healT=healTime;sound('noise',2340,540,.173,.961,.08);sound('bandpass',5210,1370,.29,.31,.116)
}
function shove(){
 if(P.kickT>0||P.healT>0||P.recover>0)return;P.kickT=.413;P.recover=.752;
 sound('noise',1650,212,.32,.34);let any=false;
 for(let a of horde)if(!a.dead){
  const x=a.x-P.x,z=a.z-P.z,d=hypot(x,z);
  if(d<2.22&&(-x*sin(P.yaw)-z*cos(P.yaw))/d>.34&&barrierRay(P.x,.74,P.z,x/d,0,z/d,d)>=d){
   any=true;impact(a,false,a.chest,44);a.stun=.936;a.attack=0;
   for(let i=0;i<8;i++)move(a,x/d*.18,z/d*.18,.31)
  }
 }
 if(any)sound('triangle',144,31,.659,.253,.067)
}
function weaponStep(dt){
 const a=P;a.cool=max(0,a.cool-dt);a.fire=max(0,a.fire-dt*11.4);a.recoil=damp(a.recoil,0,11,dt);
 a.hit=max(0,a.hit-dt*1.63);a.bloom=max(0,a.bloom-dt*.017);a.stun=max(0,a.stun-dt);a.invuln=max(0,a.invuln-dt);
 a.kickT=max(0,a.kickT-dt);a.kickV=a.kickT/.413;a.recover=max(0,a.recover-dt);
 if(a.loadT>0){
  let before=a.loadT;a.loadT=max(0,a.loadT-dt);
  if(before>1.29&&a.loadT<=1.29)clickSfx(0,.84);if(before>.456&&a.loadT<=.456)clickSfx(0,1.28);
  if(a.loadT===0){let n=min(a.reserve,30-a.mag);a.reserve-=n;a.mag+=n;clickSfx()}
 }
 if(a.healT>0){
  a.healT=max(0,a.healT-dt);
  if(a.healT===0){a.health=min(100,a.health+55);a.kits--;sound('sine',316,557,.103,.353);status('Treated',.9)}
 }
 a.load=a.loadT>0?1-a.loadT/relTime:0;a.heal=a.healT>0?1-a.healT/healTime:0;
 if((mouse.down||mouse.queued>0)&&a.cool<=0&&!a.loadT&&!a.healT&&!a.kickT&&a.run<.57){shoot();mouse.queued=0}
 mouse.queued=max(0,mouse.queued-dt);
 if(!a.mag&&a.cool<=0&&a.reserve>0)reload();
 a.aim=damp(a.aim,mouse.right&&!a.loadT&&!a.healT&&!a.kickT?1:0,17,dt);
 U.bang.value=a.fire*a.fire;
 U.torch.value=a.light?.702:0;
}
const key=k=>pressed.has(k);
function playerStep(dt){
 let x=+key('KeyD')-key('KeyA')+joy.x,f=+key('KeyW')-key('KeyS')-joy.y,len=max(1,hypot(x,f));x/=len;f/=len;
 let crouch=key('KeyC')||key('ControlLeft');
 let sprint=(key('ShiftLeft')||key('ShiftRight')||joy.y<-.88)&&f>.11&&!crouch&&!P.staminaLock&&!mouse.down&&!mouse.right&&!P.loadT&&!P.healT;
 if(sprint){P.energy=max(0,P.energy-dt*15.5);if(P.energy<=0)P.staminaLock=true}
 else{P.energy=min(100,P.energy+dt*12.4);if(P.energy>25)P.staminaLock=false}
 if(key('ArrowLeft')||key('ArrowRight'))P.yaw+=(key('ArrowLeft')-key('ArrowRight'))*dt*1.98;
 if(key('ArrowUp')||key('ArrowDown'))P.pitch=limit(P.pitch+(key('ArrowUp')-key('ArrowDown'))*dt*1.3,-1.33,1.33);
 P.run=damp(P.run,+sprint,11,dt);P.crouch=damp(P.crouch,+crouch,13,dt);
 let mult=(3.63+2.88*P.run)*(1-.51*P.crouch)*(1-.382*P.aim)*(P.healT?.544:1),a=cos(P.yaw),b=sin(P.yaw);
 P.vx=damp(P.vx,(x*a-f*b)*mult,14,dt);P.vz=damp(P.vz,(-x*b-f*a)*mult,14,dt);
 move(P,P.vx*dt,P.vz*dt,WALK);
 for(let e of horde){
  if(e.dead)continue;let q=P.x-e.x,w=P.z-e.z,d=max(.001,hypot(q,w));
  if(d<.656)move(P,q/d*(.656-d),w/d*(.656-d),WALK)
 }
 P.vy-=15.8*dt;P.y+=P.vy*dt;
 if(P.y<=0){if(P.vy<-2.84){P.jump=1;bootStep(.74)}P.vy=0;P.y=0}
 P.jump=damp(P.jump,0,8,dt);let speed=hypot(P.vx,P.vz);
 P.pace=damp(P.pace,P.y>0?0:sat(speed*.268),10,dt);
 P.phase+=dt*speed*2.14;
 if(P.y===0&&floor(P.phase/PI)!==P.step&&P.pace>.33){P.step=floor(P.phase/PI);bootStep(.371+.147*P.run)}
 takeLoot();P.time=simTime;
}
function view(dt,updateRig=true){
 let hip=1-P.aim,ang=P.phase,dead=mode==='dead';
 let drop=dead?.91:0;
 cam.position.set(P.x,1.657+P.y-.538*P.crouch-.055*P.jump+.007*sin(clock*1.6)+.033*P.pace*sin(2*ang)*hip-drop,P.z);
 let yaw=P.yaw+sin(ang)*P.pace*.0029*hip,roll=-P.swayX*.011+P.pace*.009*sin(ang)*hip+P.hit*.035;
 cam.rotation.set(P.pitch+P.recoil+P.fire*.012+.0016*sin(clock*2.61)+.005*P.pace*sin(2*ang)*hip,yaw,dead?.34:roll,'YXZ');
 cam.fov=64.5-P.aim*17.72+P.run*5.1;cam.updateProjectionMatrix();
 if(!updateRig)return;P.swayX=damp(P.swayX,0,10,dt);P.swayY=damp(P.swayY,0,10,dt);
 poseGun(dt,P);fp.gun.visible=!dead;finishPass.uniforms.pain.value=P.hit;finishPass.uniforms.lowHP.value=sat(1-P.health/47);
}


function graphics(){
 const l=$('logo').getContext('2d'),w=640,h=150;
 l.save();l.translate(6,4);l.transform(1,0,-.069,1,7,0);l.font='1000 147px Impact,Arial Black,Arial,sans-serif';l.textBaseline='middle';
 function label(str,x,width,c){l.save();l.translate(x,73);l.scale(width/l.measureText(str).width,1.09);l.fillStyle=c;l.fillText(str,0,0);l.restore()}
 label('BLACK',1,339,'#f4f2e9');label('RAIN',354,259,'#f34b32');l.restore();
 l.globalCompositeOperation='destination-out';
 for(let i=0;i<6200;i++){let a=rr(0,w),b=rr(0,h);l.fillStyle='rgba(0,0,0,'+rr(.09,.76)+')';l.fillRect(a,b,rr(.1,3.4),rr(.4,2.6))}
 for(let i=0;i<74;i++){l.fillStyle='#0007';l.fillRect(rr(0,640),rr(0,150),rr(8,62),rr(.8,2.1))}
 let n=canvas(168);for(let i=0;i<14800;i++){n.fillStyle=pick(['#000b','#fffb','#2229']);n.fillRect(ri(0,167),ri(0,167),rr(.4,2.5),rr(.6,1.9))}
 document.documentElement.style.setProperty('--grit','url('+n.canvas.toDataURL()+')')
}
let lastBearing=NaN;
function drawCompass(){
 let deg=(-P.yaw*180/PI%360+360)%360;if(abs(lastBearing-deg)<.085&&(mode!=='playing'||drawN%8!==0))return;lastBearing=deg;
 const c=$('bearing').getContext('2d'),tick=5.17;c.clearRect(0,0,860,110);c.textAlign='center';
 for(let d=floor((deg-85)/5)*5;d<=deg+85;d+=5){
  let q=(d-deg)*tick,x=430+q,major=d%45===0;c.globalAlpha=sat((423-abs(q))/138)*.98;c.fillStyle='#f7f6f1';
  c.fillRect(x,60,major?3:2,major?17:d%15===0?12:6);
  if(major){c.font='bold 27px Arial';c.fillText(['N','NE','E','SE','S','SW','W','NW'][(d/45+8)%8],x,42)}
  else if(d%15===0){c.fillStyle='#d7dedf';c.font='500 19px monospace';c.fillText((d+360)%360,x,42)}
 }
 c.globalAlpha=1;c.fillStyle='#ff5534';c.beginPath();c.moveTo(430,75);c.lineTo(420,91);c.lineTo(440,91);c.fill();
 if(mode==='playing')for(const a of horde){
  let d=hypot(a.x-P.x,a.z-P.z);
  if(a.dead||remain>3&&d>7.5)continue;
  let bearing=-yawDelta(P.yaw,atan2(P.x-a.x,P.z-a.z))*180/PI;
  let x=430+limit(bearing,-77,77)*tick;
  c.fillStyle='#ff6044';c.beginPath();c.moveTo(x,3);c.lineTo(x+6,10);c.lineTo(x,17);c.lineTo(x-6,10);c.fill()
 }
}
function textAt(id,v){let a=$(id),s=String(v);if(a.textContent!==s)a.textContent=s}
function hud(dt){
 drawCompass();textAt('waveN','WAVE '+two(wave));textAt('remaining',remain+' INFECTED');
 textAt('mag',two(P.mag));textAt('hp',P.health);textAt('kits',P.kits);textAt('reserve',P.reserve);
 $('mag').style.color=P.mag<7?'var(--red)':'';$('hp').style.color=P.health<=30?'var(--red)':'';
 $('vital').firstChild.style.width=P.health+'%';$('vital').firstChild.style.background=P.health<=30?'var(--red)':'';
 $('energy').firstChild.style.width=P.energy+'%';$('energy').firstChild.style.background=P.staminaLock?'#f49338':'';
 $('ret').style.setProperty('--gap',(9+P.pace*4+P.bloom*1300+P.fire*3)+'px');$('ret').style.opacity=(1-P.aim)*(P.loadT||P.healT||P.run>.7?0:1);
 if(mode==='playing'){
  announce-=dt;hitTime-=dt;plusTime-=dt;
  $('hit').style.opacity=sat(hitTime*11);$('feed').style.opacity=sat(plusTime*3.5);$('message').style.opacity=sat(announce*3.5);
  let p=P.healT?'Treating wound':P.loadT?'Reloading':P.mag===0&&!P.reserve?'V   Shove  /  Find ammo':P.health<=42&&P.kits?'[Q]   Heal':P.mag<8?'[R]   Reload':'';
  textAt('prompt',p);
  if(fallback&&aliveTime<4&&p==='')textAt('prompt','Drag to look   /   Space to shoot')
 }
}
function fresh(){
 resetPlayer();removeEnemies();
 for(let o of loot){world.remove(o.g);o.o.material.dispose()}loot=[];
 for(let a of sparks)world.remove(a.g);sparks=[];for(let a of splats)world.remove(a);splats=[];
 lastTile=-1;simTime=0;aliveTime=0;wave=1;score=0;kills=0;hitTime=0;plusTime=0;announce=0;nextWave=0;U.bang.value=0;U.torch.value=.702;
 for(let p of [[-6.14,12],[7,-8.43],[-1,-25,true],[17,-24],[-22,-23,true],[2,16,true],[-4,-42],[7.5,22]])supply(...p);
 flow();beginWave();view(0);hud(0);viewDirty=true;
}
function release(){
 mouse.down=false;mouse.queued=0;mouse.right=false;pressed.clear();joy.x=joy.y=0;$('stick').firstChild.style.transform='';
 if(document.pointerLockElement)document.exitPointerLock()
}
let fallback=false,preMode='intro',hiddenBefore=false;
const touch=matchMedia('(pointer:coarse)').matches;
function menu(type){
 preMode=mode;mode=type;release();
 $('pause').hidden=false;hiddenBefore=document.body.classList.contains('hide');document.body.classList.remove('hide');$('hud').hidden=true;$('mobile').hidden=true;
 const ended=type==='dead';
 $('pauseTitle').textContent=ended?'Overrun':preMode==='intro'?'Settings':'Paused';
 $('stats').textContent=ended?'Wave '+two(wave)+'   /   '+kills+' eliminated   /   Best '+currentBest:preMode==='intro'?'Survival mode   /   Old Quarter':'Wave '+two(wave)+'   /   '+kills+' eliminated   /   '+floor(aliveTime/60)+':'+two(floor(aliveTime)%60);
 $('restart').hidden=ended||preMode==='intro';$('resume').textContent=ended?'TRY AGAIN':preMode==='intro'?'BACK':'RESUME';
 $('stats').textContent+='   /   '+score+' pts';if(ended)$('stats').textContent+='   /   '+floor(aliveTime)+' s';
 setVolume()
}
function endGame(){
 currentBest=max(currentBest,kills);try{localStorage.setItem('blackRainBest',String(currentBest))}catch{}
 menu('dead')
}
function pause(){if(mode==='playing'||mode==='intro')menu('paused')}
function lock(){
 if(touch)return;
 try{if(!display.requestPointerLock){fallback=true;return}let p=display.requestPointerLock();if(p?.catch)p.catch(()=>fallback=true)}catch{fallback=true}
}
function play(reset=false){
 if(reset||mode==='dead')fresh();
 mode='playing';document.body.classList.remove('intro');$('pause').hidden=true;$('hud').hidden=false;$('mobile').hidden=false;
 document.body.classList.toggle('hide',hiddenBefore);$('optIcon').setAttribute('href','#s-pause');
 initAudio();setVolume();lock();last=performance.now();viewDirty=true
}
function resumeMatch(){
 if(mode==='paused'&&preMode==='intro'){$('pause').hidden=true;$('hud').hidden=false;mode='intro';return}
 play()
}
function toggleSound(){initAudio();snd.muted=!snd.muted;setVolume()}
function turn(dx,dy){
 let amt=.00204*(+$('sens').value/90)*(1-P.aim*.42);
 P.yaw-=dx*amt;P.pitch=limit(P.pitch-dy*amt,-1.36,1.36);
 P.swayX=limit(P.swayX+dx*.012,-1,1);P.swayY=limit(P.swayY+dy*.012,-1,1)
}
function jump(){if(P.y===0&&P.energy>10&&P.crouch<.58){P.vy=4.61;P.energy-=9}}
function inputs(){
 $('film').onclick=toggleFilm;
 if(touch){$('hint').textContent='Use the stick to move and drag the right side to look. Walk over marked cases for supplies.';$('controls').hidden=true}
 $('deploy').onclick=()=>play();$('resume').onclick=resumeMatch;$('restart').onclick=()=>play(true);$('audio').onclick=toggleSound;$('options').onclick=pause;
 $('full').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{status('Fullscreen unavailable',2);$('message').style.opacity='1';setTimeout(()=>$('message').style.opacity='0',2000)}};
 $('quality').onchange=()=>{viewScale=$('quality').value==='auto'?1:+$('quality').value;resize()};
 $('volume').oninput=()=>{initAudio();snd.vol=+$('volume').value/100;snd.muted=false;setVolume()};
 document.addEventListener('contextmenu',e=>e.preventDefault());
 document.addEventListener('pointerlockchange',()=>{
  if(document.pointerLockElement===display){fallback=false;return}
  if(mode==='playing'&&!fallback)pause()
 });
 document.addEventListener('pointerlockerror',()=>fallback=true);
 window.addEventListener('keydown',e=>{
  if(e.ctrlKey&&e.code!=='ControlLeft'||e.altKey||e.metaKey)return;
  if(e.code==='KeyM'&&!e.repeat){toggleSound();return}
  if(mode==='intro'&&!e.repeat){
   if(e.code==='KeyB'){e.preventDefault();toggleFilm();return}
   if(film.active){
    e.preventDefault();
    if(e.code==='Enter'){toggleFilm();play()}
    else if(['Escape','Space','KeyH'].includes(e.code))toggleFilm();
    return
   }
  }
  if(mode!=='playing'){
   if(e.code==='KeyH'&&mode==='intro'&&!e.repeat){hiddenBefore=!document.body.classList.contains('hide');document.body.classList.toggle('hide',hiddenBefore);return}
   if(e.repeat||['INPUT','SELECT'].includes(e.target.tagName))return;
   if(e.code==='Enter'||e.code==='Space'&&mode==='intro'){e.preventDefault();if(mode==='intro')play();else resumeMatch()}
   if(e.code==='Escape'&&mode==='paused')resumeMatch();
   return
  }
  pressed.add(e.code);if(e.code==='Space'||e.code.startsWith('Arrow'))e.preventDefault();if(e.repeat)return;
  switch(e.code){
   case 'KeyP':case 'Escape':pause();break;
   case 'KeyF':P.light=!P.light;clickSfx(0,.48);break;
   case 'KeyQ':heal();break;
   case 'KeyR':reload();break;
   case 'KeyV':shove();break;
   case 'KeyH':document.body.classList.toggle('hide');break;
   case 'Space':if(fallback){mouse.down=true;mouse.queued=.121}else jump();break
  }
 });
 window.addEventListener('keyup',e=>{pressed.delete(e.code);if(fallback&&e.code==='Space')mouse.down=false});
 window.addEventListener('blur',()=>{if(mode==='playing')pause()});
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&mode==='playing')pause()});
 let activeTouch=null,dragged=false,started=0;
 display.addEventListener('pointerdown',e=>{
  if(mode==='intro'){if(film.active)toggleFilm();else play();return}
  if(mode!=='playing')return;
  if(e.pointerType==='touch'||fallback){
   if(activeTouch!==null)return;
   activeTouch=e.pointerId;mouse.x=e.clientX;mouse.y=e.clientY;dragged=false;started=performance.now();display.setPointerCapture(e.pointerId);
   if(e.button===2)mouse.right=true;return
  }
  if(e.button===0){mouse.down=true;mouse.queued=.121}if(e.button===2)mouse.right=true;
 });
 // Pointer events report the first button of a chord. Mouse events also report the second.
 document.addEventListener('mousedown',e=>{
  if(document.pointerLockElement===display&&mode==='playing'){
   if(e.button===0){mouse.down=true;mouse.queued=.121}if(e.button===2)mouse.right=true
  }
 });
 document.addEventListener('mouseup',e=>{
  if(document.pointerLockElement===display){if(e.button===0)mouse.down=false;if(e.button===2)mouse.right=false}
 });
 document.addEventListener('mousemove',e=>{
  if(mode==='playing'&&document.pointerLockElement===display)turn(e.movementX,e.movementY)
 });
 display.addEventListener('pointermove',e=>{
  if(mode!=='playing'||activeTouch!==e.pointerId)return;
  const dx=e.clientX-mouse.x,dy=e.clientY-mouse.y;mouse.x=e.clientX;mouse.y=e.clientY;
  if(dx*dx+dy*dy>1)dragged=true;turn(dx*(touch?2.41:1.4),dy*(touch?2.41:1.4))
 });
 function up(e){
  if(e.pointerType==='touch'&&e.pointerId!==activeTouch)return;
  if(e.pointerId===activeTouch){
   if(!dragged&&e.button===0&&performance.now()-started<470&&mode==='playing'&&P.cool<=0&&!P.loadT&&!P.healT)shoot();
   activeTouch=null
  }
  if(e.button===0)mouse.down=false;if(e.button===2)mouse.right=false
 }
 document.addEventListener('pointerup',up);document.addEventListener('pointercancel',up);
 function hold(id,down,up){
  let o=$(id);o.onpointerdown=e=>{e.preventDefault();o.setPointerCapture(e.pointerId);down(e)};o.onlostpointercapture=()=>up()
 }
 hold('fireTouch',()=>{mouse.down=true;mouse.queued=.121},()=>mouse.down=false);
 hold('aimTouch',()=>mouse.right=true,()=>mouse.right=false);hold('reloadTouch',reload,()=>{});hold('healTouch',heal,()=>{});
 let stick=$('stick');function drag(e){if(!stick.hasPointerCapture(e.pointerId))return;let r=stick.getBoundingClientRect(),x=e.clientX-r.x-r.width/2,y=e.clientY-r.y-r.height/2,d=max(31,hypot(x,y));joy.x=x/d;joy.y=y/d;stick.firstChild.style.transform='translate('+joy.x*31+'px,'+joy.y*31+'px)'}
 hold('stick',drag,()=>{joy.x=0;joy.y=0;stick.firstChild.style.transform=''});stick.onpointermove=drag;
 window.addEventListener('resize',resize)
}
let last=performance.now(),avgFrame=16,checkTime=0;
function tick(now){
 if(startup.failed)return;
 let span=(now-last)*.001,dt=min(.074,max(.001,span));last=now;
 if(mode==='paused'||mode==='dead'){if(viewDirty){view(0);frame(clock)}requestAnimationFrame(tick);return}
 clock+=dt;weather(dt);
 if(mode==='playing'){
  aliveTime+=dt;simTime+=dt;
  playerStep(dt);view(dt,false);weaponStep(dt);particles(dt);enemyStep(dt);
 }else{
  P.time=clock;
  if(!film.active)horde.forEach((a,i)=>animateEnemy(a,dt*.15,clock*.43,.73,i===0?1:i<3?.76:.34))
 }
 if(film.active)projectFilm(dt);else{view(dt);hud(dt)}
 updateSound();frame(clock);
 if(span<.12&&drawN>11){
  avgFrame=avgFrame*.96+span*40;checkTime+=dt;
  if(checkTime>2.68&&$('quality').value==='auto'){
   let prior=viewScale;checkTime=0;
   if(avgFrame>21)viewScale=max(.54,viewScale-.12);else if(avgFrame<14.9)viewScale=min(1,viewScale+.072);
   if(prior!==viewScale)resize()
  }
 }
 requestAnimationFrame(tick)
}
async function boot(){
 if(startup.failed)return;
 const step=async(n,br,en)=>{
  startup.progress(n,br,en);
  await new Promise(ok=>requestAnimationFrame(()=>setTimeout(ok,0)));
  if(startup.failed)throw Error('Boot interrupted');
 };
 try{
  await step(9,'Carregando modelos','Loading models');
  await loadVault();
  try{currentBest=Number(localStorage.getItem('blackRainBest')||0)}catch{}
  await step(66,'Montando o bairro antigo','Assembling the old quarter');
  district();fxInit();
  await step(76,'Calculando luz e reflexos','Preparing light and reflections');
  captureDistrict();hands();buildNav();
  await step(91,'Preparando a primeira onda','Preparing the first wave');
  graphics();fresh();inputs();resize();view(0);frame(clock);
  if(!startup.finish())return;
  last=performance.now();requestAnimationFrame(tick)
 }catch(error){startup.fail(error);console.error(error)}
}
requestAnimationFrame(()=>setTimeout(boot,12))

