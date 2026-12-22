'use strict';
// Camera negative space, from/to targets, vertical field of view and focus marks in metres.
const frames=[
 [7.5,[4.55,14,-15.2],[-.76,8.98,-22.8],[.45,25.94,-55],[1.7,19.5,-52],39,54,37,31,2.84],
 [6.5,[-1.64,.236,9.4],[.83,.93,9.3],[-1.37,.78,4.7],[-1.1,1.23,6.14],48,47,5.6,3.05,4.65],
 [6,[-.72,.74,.022],[-1.35,1.366,3.912],[4.31,1.28,2.49],[2.31,1.366,3.36],51,41,4.65,2.59,5.71],
 [6.5,[-2.61,1.66,8.48],[-.95,1.708,7.86],[-1.18,1.54,6.18],[-1.1,1.635,6.61],36,32,2.83,1.20,8.66],
 [7,[8.38,1.321,-19.28],[.77,1.214,-17.16],[-4.89,1.56,-17.03],[-3.9,2.16,-12],53,49,11.4,5.3,3.41],
 [7.5,[.36,1.46,8.03],[-.42,1.756,13.41],[-.23,1.53,-4.5],[.23,4.42,-14.5],59,61,5.7,13,1.75]
];
// An independent performance for the six takes. The simulation remains untouched between shows.
function perform(a,i,time){
 let shot=0,sec=time;while(shot<frames.length-1&&sec>=frames[shot][0])sec-=frames[shot++][0];
 let k=sec/frames[shot][0],origin=openings[i],speed=.53+.096*(i%4),yaw=atan2(-origin[0],11-origin[1]),u=sec-frames[shot][0]*.51;
 if(i===0){
  if(shot===1){origin=[-1.15,6.41];u=sec-6.5;speed=.46}
  if(shot===3){origin=[-1.181,6.127];u=sec-3.25;speed=.053;yaw=-.812+1.077*smooth(k)}
  if(shot===5){origin=[-1.14,6.92];u=sec-7.5;speed=.437;yaw=.083}
 }else if(i===1&&shot===2){origin=[1.814,3.08];speed=.294;u=sec-2.8;yaw=-.54-.97*smooth(k)}
 else if(i===7&&shot===4){origin=[-2.1,-18.7];yaw=1.11;speed=.87}
 else if(i===8&&shot===4){origin=[-1.27,-14.7];yaw=-.97;speed=.71}
 if(i===5||i===6)speed*=.48;
 a.directed=true;
 let x=origin[0]+sin(yaw)*speed*u,z=origin[1]+cos(yaw)*speed*u;
 a.x=x;a.z=z;a.dir=yaw;
 let rate=sat(speed*.92),cycle=(.287+.218*rate)*(a.style===2?.93:1);
 a.phase=(6.28*9+i*1.84+u*TAU*speed*.614/(a.s*cycle))%TAU;
 animateEnemy(a,0,time*.89+1,speed,i===0?.92:i<3?.67:.38)
}
const film={active:false,t:0,cut:-1,music:null,duration:frames.reduce((a,s)=>a+s[0],0)};
function toggleFilm(){
 if(mode!=='intro')return;
 const on=film.active=!film.active;document.body.classList.toggle('film',on);
 film.t=0;film.cut=-1;viewDirty=true;fp.gun.visible=!on;
 let u=finishPass.uniforms;u.shutter.value=1;u.aperture.value=0;
 if(on){
  initAudio();$('film').blur();U.torch.value=.225;
  for(const a of horde)a.savedPose=[a.x,a.z,a.dir,a.phase];
  $('exitFilm').textContent=touch?'TAP TO RETURN':'CLICK OR PRESS B TO RETURN';
  if(snd.ctx){film.music=snd.ctx.createGain();film.music.gain.value=.54;film.music.connect(snd.out)}
 }else{
  U.torch.value=.702;
  for(const a of horde){
   [a.x,a.z,a.dir,a.phase]=a.savedPose;a.lastX=a.x;a.lastZ=a.z;a.directed=false;
  }
  if(film.music){let bus=film.music;film.music=null;bus.gain.setTargetAtTime(.0001,snd.ctx.currentTime,.065);setTimeout(()=>bus.disconnect(),620)}
  view(0)
 }
 setVolume()
}
function scoreCue(index,length,delaySeconds=0){
 let ctx=snd.ctx;if(!ctx||!film.music)return;
 let time=ctx.currentTime+delaySeconds,tonic=[36.71,34.65,27.5,29.14,32.703,36.71][index];
 for(let [hz,level,sweep,delay] of [[tonic,.213,1,0],[tonic*2.006,.119,.998,.1],[tonic*3,.047,1.003,.41],[tonic*4.003,.045,.99,.58],[tonic*6.025,.022,.994,1.06],[tonic*8,.016,.999,1.87]]){
  let osc=ctx.createOscillator(),g=ctx.createGain(),start=time+delay;
  osc.type='sine';osc.frequency.setValueAtTime(hz,start);osc.frequency.exponentialRampToValueAtTime(hz*sweep,start+length);
  g.gain.setValueAtTime(0,start);g.gain.linearRampToValueAtTime(level,start+length*.32);g.gain.exponentialRampToValueAtTime(.00001,start+length+1.5);
  osc.connect(g);g.connect(film.music);osc.start(start);osc.stop(start+length+1.68)
 }
}
function projectFilm(dt){
 film.t=(film.t+dt)%film.duration;
 let t=film.t,i=0;
 while(i<frames.length-1&&t>=frames[i][0])t-=frames[i++][0];
 horde.forEach((a,n)=>perform(a,n,film.t));
 const [len,a,b,lookA,lookB,f0,f1,d0,d1,blur]=frames[i];
 if(i!==film.cut){film.cut=i;scoreCue(i,len);viewDirty=true}
 const k=t/len,s=lerp(k,smooth(k),.31),u=finishPass.uniforms;
 cam.position.lerpVectors(vec(...a),vec(...b),s);
 cam.position.y+=.009*sin(clock*1.28);
 cam.lookAt(vec(...lookA).lerp(vec(...lookB),s));
 cam.rotateZ(.004*sin(clock*.46));cam.fov=lerp(f0,f1,s)+max(0,.99-cam.aspect)*17;cam.updateProjectionMatrix();
 U.torch.value=i===3?.43:.236;
 u.focus.value=lerp(d0,d1,s);u.aperture.value=blur*sceneRT.height/1080;
 u.shutter.value=smooth(sat(min(t,len-t)*3.4));
}

