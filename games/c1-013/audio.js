'use strict';
// BLACK RAIN  /  Old Quarter soundscape. All material is synthesized locally.
// Audio uses its own random stream so muting never changes wave generation.
const snd={ctx:null,muted:false,vol:.60};
function makeAcoustics(renderWorker=false){
 const SR=24000,pi=Math.PI,tau=2*pi,si=Math.sin,co=Math.cos,ex=Math.exp,
       lo=Math.min,hi=Math.max,clamp=(x,a=0,b=1)=>hi(a,lo(b,x)),mix=(a,b,f)=>a+f*(b-a);
 let seedA=0x53d101d5;
 function dice(){seedA=(Math.imul(seedA,1664525)+1013904223)>>>0;return seedA/4294967296}
 const range=(a,b)=>mix(a,b,dice()),white=()=>dice()*2-1;
 const bank=new Map(),emitters=[],active=new Set(),voices=new Map(),actors=new WeakMap();
 let ctx,output,street,atmos,veil,room,send,noiseBuffer,heat,down,up,flash=0;
 let nextUpdate=0,nextDrop=0,nextVoice=0,nextBreath=0,nextHeart=0,nextShuffle=0,nextBark=0;
 let lastStep=-1,lastCut=-1,lastActor=null,lastMode='',duck=0;
 const ear={x:0,y:1.65,z:11,cos:1,sin:0};
 const enabled=()=>ctx&&!snd.muted&&snd.vol>0&&!document.hidden;
 function gain(n,to){const g=ctx.createGain();g.gain.value=n;if(to)g.connect(to);return g}
 function filter(type,freq,Q=.69){
  const node=ctx.createBiquadFilter();node.type=type;node.frequency.value=lo(ctx.sampleRate*.46,freq);node.Q.value=Q;return node
 }
 function target(p,v,s=.045){
  const now=ctx.currentTime;p.cancelScheduledValues(now);p.setTargetAtTime(v,now,s)
 }
 function storeBuffer(seconds,fn,peak=0,sr=SR){
  const n=Math.ceil(sr*seconds),b=renderWorker?null:ctx.createBuffer(1,n,sr),a=b?b.getChannelData(0):new Float32Array(n);
  fn(a,sr);
  let top=.00001,dc=0;
  for(let i=0;i<n;i++){
   dc+=(a[i]-dc)*(.0045*SR/sr);
   a[i]=(a[i]-dc)*lo(1,i/18,(n-i)/160);
   top=hi(top,Math.abs(a[i]))
  }
  if(peak>0){let scale=peak/top;for(let i=0;i<n;i++)a[i]*=scale}
  return b||a
 }
 function cached(name,fn){if(!bank.has(name))bank.set(name,fn());return bank.get(name)}
 // A decaying noise packet through a band resonator. Peak parameter is RMS
 // at full envelope, normalized for filter width and independent of pitch.
 function burst(a,start,hz,bw,vol,decay,rise=.001,sr=SR){
  const r=ex(-pi*bw/sr),k=2*r*co(tau*hz/sr),r2=r*r;
  let norm=vol*Math.sqrt(1.50*(1-r2)),q=0,q2=0,z=0,zz=0;
  const base=Math.round(start*sr),end=lo(a.length,base+Math.ceil(decay*6.8*sr));
  let env=1,attack=1,down=ex(-1/(sr*decay)),up=ex(-1/(sr*rise));
  for(let i=base;i<end;i++){
   const w=white(),x=(w-zz)+k*q-r2*q2;zz=z;z=w;q2=q;q=x;
   a[i]+=x*env*(1-attack)*norm;env*=down;attack*=up
  }
 }
 function ring(a,t,f,end,vol,decay,sweep=.035,sr=SR){
  const i0=Math.floor(t*sr),n=lo(a.length,i0+Math.ceil(6.5*decay*sr));
  let phase=range(-.12,.12),amp=vol,delta=f-end;
  const fall=ex(-1/(sr*decay)),slide=ex(-1/(sr*sweep));
  for(let i=i0;i<n;i++){
   phase+=tau*(end+delta)/sr;delta*=slide;
   a[i]+=amp*si(phase)*lo(1,(i-i0)/12);amp*=fall
  }
 }
 function finish(a,drive){
  for(let i=0;i<a.length;i++){const x=a[i]*drive;a[i]=x/(1+.63*Math.abs(x))}
 }
 // A water impact contains a short bright strike and an upward bubble glide.
 function drop(a,t,amp,freq,wet){
  let b=range(.002,.006),q=range(.18,.42);
  burst(a,t,freq*1.28,range(1400,3400),amp*.73,b,.00018);
  if(wet)ring(a,t+.0007,freq*.67,freq*(1+q),amp*.61,b*1.18,b*1.09);
  else burst(a,t+.001,freq*.41,690,amp*.38,b*1.5,.00032)
 }
 function rainTrack(sec,seed){
  return storeBuffer(sec,(a,sr)=>{
   let bass=0,mid=0,air=0,g=1;
   for(let i=0;i<a.length;i++){
    let w=white();bass+=.026*(w-bass);mid+=.25*(w-mid);air+=.73*(w-air);
    if(!(i%240))g=.84+.12*si(i/sr*tau/sec*2+seed)+.066*si(19.11*i/sr)+.05*white();
    a[i]=((air-mid)*.108+(mid-bass)*.116+bass*.17)*g;
   }
   for(let i=0;i<sec*710;i++){
    const v=dice()**5;
    drop(a,range(0,sec),(.014+.14*v)*range(.54,1.16),range(800,5600),dice()<.46);
   }
   for(let i=0;i<sec*10;i++){
    const t=range(.01,sec),f=range(440,2300);
    burst(a,t,f,650,.042,.008,.0004);
    for(let j=0;j<7;j++)drop(a,t+range(0,.024),range(.01,.121),range(1200,4200),true)
   }
  })
 }
 function windTrack(){
  return storeBuffer(10.731,(a,sr)=>{
   let x=0,y=0,z=0;
   for(let i=0;i<a.length;i++){
    x+=.048*(white()-x);y+=.061*(x-y);z+=.011*(y-z);
    a[i]=(y*.68+z*.38+.069*x)
   }
   for(let i=0;i<13;i++)burst(a,range(0,9.5),range(170,590),range(30,160),range(.013,.041),range(.18,1),.14)
  })
 }
 function fireTrack(){
  return storeBuffer(5.39,(a,sr)=>{
   let x=0,y=0,u=0,g=.5;
   for(let i=0;i<a.length;i++){
    let w=white();x+=.136*(w-x);y+=.051*(x-y);u+=.012*(w-u);
    if(i%680===0)g=range(.31,1.12);
    a[i]=(.56*y+.21*x+.06*w)*(.6+g*.48+u*1.74)
   }
   for(let i=0;i<251;i++){
    const t=dice()*5.37,v=range(.025,.21)*(.16+dice()**4);
    burst(a,t,range(490,3800),range(920,2900),v,.0031,.00007);
    burst(a,t+.001,range(150,490),290,v*1.18,.0125,.00021)
   }
   for(let i=0;i<14;i++){
    let t=dice()*5.14;
    burst(a,t,147,100,.36,.051,.002);
    burst(a,t+.006,1650,1050,.17,.019,.001)
   }
   finish(a,1.7)
  })
 }
 // Irregular reflections from the two rows of buildings, then a diffuse,
 // darker tail. Use a separate channel for each ear, with a fixed energy.
 function buildStreet(){
  const sr=ctx.sampleRate,b=ctx.createBuffer(2,Math.floor(sr*2.45),sr);
  for(let ch=0;ch<2;ch++){
   let a=b.getChannelData(ch),lp=0,dark=0,e=0;
   for(let i=0;i<a.length;i++){
    const t=i/sr;lp+=(white()-lp)*.32;dark+=(lp-dark)*.108;
    a[i]=((lp-dark)*ex(-5.4*t)+dark*1.14*ex(-2.84*t))*clamp((t-.048)*14);
   }
   for(let i=0;i<70;i++){
    let t=.021+range(.004,.39)**1.26;
    if(i<6)t=[.028,.052,.079,.12,.177,.252][i]+range(-.005,.009)+ch*.005;
    burst(a,t,range(440,2440),2200,.25*ex(-6*t),.0025,.0001,sr)
   }
   for(let i=0;i<a.length;i++)e+=a[i]*a[i];
   const s=.87/Math.sqrt(e);for(let i=0;i<a.length;i++)a[i]*=s
  }
  const wet=ctx.createConvolver();wet.normalize=false;wet.buffer=b;
  const hp=filter('highpass',97),lp=filter('lowpass',5850);
  send=gain(1,hp);hp.connect(lp);lp.connect(wet);
  room=gain(.51,output);wet.connect(room)
 }
 function locationOf(x,y,z,obstacles){
  const dx=x-ear.x,dz=z-ear.z,dy=y-ear.y;
  const h=hi(.001,Math.hypot(dx,dz)),dist=hi(.01,Math.hypot(h,dy));
  const front=(-dx*ear.sin-dz*ear.cos)/h;
  const pan=clamp(.82*(dx*ear.cos-dz*ear.sin)/hi(h,.64),-.82,.82);
  const hidden=obstacles&&dist>1.38&&barrierRay(ear.x,ear.y,ear.z,dx/dist,dy/dist,dz/dist,dist)<dist-.36;
  const freq=(hidden?1220:13850/(1+.082*dist))*(front<0?1+.61*front:1);
  return {pan,dist,level:(hidden?.39:1)/(1+.24*dist+.004*dist*dist),freq:hi(690,freq),hidden}
 }
 // Move the far ear back by up to 0.55 ms. The shadow of the head
 // attenuates high frequencies on that side without filtering the room.
 function moveEars(ears,pan,t){
  if(!ears)return;
  for(let i=0;i<2;i++){
   const side=clamp((i?-pan:pan)/.82);
   target(ears[i].delay,side*.00055,t);target(ears[i].shade,15200-11300*side,t)
  }
 }
 function binaural(pan,bus){
  const split=ctx.createChannelSplitter(2),join=ctx.createChannelMerger(2),ears=[];
  pan.connect(split);
  for(let i=0;i<2;i++){
   const delay=ctx.createDelay(.002),shade=filter('lowpass',15200);
   split.connect(delay,i);delay.connect(shade);shade.connect(join,0,i);
   ears.push({delay:delay.delayTime,shade:shade.frequency})
  }
  join.connect(bus);moveEars(ears,pan.pan.value,.002);
  return ears
 }
 function point(route,p,level,rev,t=.038){
  target(route.vol.gain,p.level*level,t);target(route.pan.pan,p.pan,t);
  moveEars(route.ears,p.pan,t);
  target(route.lp.frequency,p.freq,t);target(route.wet.gain,level*rev*lo(.9,.19+p.dist*.045)/(1+.10*p.dist),t)
 }
 function spatial(buf,volume,where,rate,rev,loop=false,delay=0,bus=street){
  const source=ctx.createBufferSource(),lp=filter('lowpass',where.freq);
  source.buffer=buf;source.loop=loop;source.playbackRate.value=rate;
  const pan=ctx.createStereoPanner(),vol=gain(where.level*volume,pan),wet=gain(rev*volume*lo(.9,.19+where.dist*.045)/(1+.1*where.dist),send);
  pan.pan.value=where.pan;
  const ears=loop||buf.duration>.66?binaural(pan,bus):null;
  if(!ears)pan.connect(bus);
  source.connect(lp);lp.connect(vol);lp.connect(wet);
  source.start(ctx.currentTime+delay,loop?dice()*buf.duration:0);
  const v={source,pan,lp,vol,wet,ears};
  if(!loop){
   active.add(source);
   source.onended=()=>{active.delete(source);if(v.owner&&voices.get(v.owner)===v)voices.delete(v.owner)}
  }
  return v
 }
 function local(buf,vol,rate=1,pan=0,delay=0,echo=.16,cut=0,bus=street){
  if(!enabled()||active.size>64)return;
  const s=ctx.createBufferSource();s.buffer=buf;s.playbackRate.value=rate;
  const v=gain(vol),p=ctx.createStereoPanner();p.pan.value=clamp(pan,-1,1);
  if(cut){let lp=filter('lowpass',cut);s.connect(lp);lp.connect(v)}else s.connect(v);
  v.connect(p);p.connect(bus);if(echo>0)p.connect(gain(echo,send));
  s.start(ctx.currentTime+delay);active.add(s);
  s.onended=()=>active.delete(s);return s
 }
 function loop(buf,val,pan,rate=1){
  const s=ctx.createBufferSource(),g=gain(val),p=ctx.createStereoPanner();
  p.pan.value=pan;s.buffer=buf;s.loop=true;s.playbackRate.value=rate;
  s.connect(g);g.connect(p);p.connect(atmos);s.start(ctx.currentTime,dice()*buf.duration);return g.gain
 }

 // Four vocal tract profiles. A pulse train with irregular closure, turbulent
 // air and subharmonic folds excites moving oral and throat resonances.
 function throat(style,bark){
  const [root,F1,F2,F3]=[[78,515,991,2490],[128,691,1580,2760],[58,384,880,2220],[94,627,1330,2530]][style%4];
  const seconds=bark?range(.43,.76):range(1.19,2.02);
  return storeBuffer(seconds,(a,sr)=>{
   const stretch=range(.87,1.09),freq=root*range(.91,1.11)*(bark?1.46:1);
   const strain=range(.07,.28),cycle=range(2.1,4.4),peak=range(.17,.37);
   let phase=.42,drift=1,period=1,flip=1,mouth=0,open=0,growl=0,amp=0,flutter=1;
   let prev=0,breath=0,lp=0,larynx=0,vel=0,f0=freq,inhale=0,bubbles=0,grain=0;
   function cavity(width){
    const r=ex(-pi*width/sr),b=r*r;let k=0,u=0,v=0;
    return {tune(hz){k=2*r*co(tau*hz/sr)},tick(w){const y=(1-r)*w+k*u-b*v;v=u;u=y;return y}}
   }
   const throat=cavity(127),vowel=cavity(150),nose=cavity(183),air=cavity(290),rasp=cavity(780);
   throat.tune(210);rasp.tune(3510);
   for(let i=0;i<a.length;i++){
    const x=i/a.length,t=i/sr;
    if(i%36===0){
     const opening=clamp((x-.049)/(bark?.061:peak)),ending=clamp((1-x)/.59);
     const fold=.49+.51*si(tau*(t*cycle+.18*si(14*t)));
     open=opening*ending;
     mouth=clamp((.31+.68*open)*(.71+.27*fold)+.20*si(x*8+style)-.1*si(x*16.1));
     grain=clamp(.45+.47*si(6.7*x+style+.23)+.22*si(26.8*x));
     growl=clamp((x-(bark?.01:.089))/.12)*clamp((.97-x)/.21)*(.42+.58*grain);
     amp=clamp(x*(bark?29:13))*clamp((1-x)*5.3)*(.25+.75*open)*(.58+.42*fold);
     inhale=clamp(x*18)*clamp((1-x)*7)*(.1+.39*(1-growl));
     drift+=.24*(range(-.24,.24)-drift+1);
     f0=freq*(.92+mouth*.47-.41*x+.066*si(36*t)+.077*si(x*13))*drift;
     vowel.tune(stretch*(F1*(.73+.64*mouth)+22*si(32*t)));
     nose.tune(stretch*F2*(1.1-.23*mouth+.05*si(18*t)));
     air.tune(stretch*F3*(.91+.069*mouth));
    }
    phase+=f0*period/sr;
    if(phase>=1){
     phase--;flip=-flip;period=range(.916,1.095);
     flutter=range(.46,1.12)*(flip===1?1:range(.22,.72));
     if(dice()<.106)flutter*=.09;
    }
    const closure=phase<.42?phase/.42:phase<.57?1-(phase-.42)/.15:0;
    const grit=white();breath+=.36*(grit-breath);
    const w=(closure-prev)*22*flutter*growl;
    prev=closure;
    lp+=.46*(w-lp);
    larynx+=.15*(lp-larynx);
    vel+=.054*(white()-vel);
    bubbles+=.017*(white()-bubbles);
    const gritGate=clamp(.52+5*bubbles+vel+.23*si(123*t));
    const drive=lp*(1+vel*2.5)+breath*(strain+.46*growl+.24*gritGate);
    const steam=grit*(.24+(.5-Math.abs(phase-.5))*.77+gritGate*1.24);
    const tense=throat.tick(lp+.19*drive),muscle=vowel.tick(drive),v=nose.tick(drive+steam*.91),s=air.tick(drive+steam*1.28);
    const voice=tense*.073+muscle*.79+v*1.27+s*.85+larynx*1.3;
    const flutterRasp=rasp.tick(steam*(.47+Math.abs(voice)*.32+growl*.32));
    const snarl=voice/(1+Math.abs(voice)*.66)+flutterRasp*.68+breath*.074;
    a[i]=amp*snarl+inhale*(.34*flutterRasp+.32*v+.31*s)
   }
   for(let j=0;j<29;j++){
    const t=range(.07,.85)*seconds;
    burst(a,t,range(170,680),290,.077,.017,.001);
    burst(a,t,range(950,2600),570,.042,.009,.0008)
   }
  },.94)
 }
 function breathing(inward){
  return cached('breath'+inward,()=>storeBuffer(inward?.63:.8,a=>{
   const n=inward?(.63*SR):(.8*SR);
   burst(a,0,inward?995:573,497,.63,.46,.086);
   burst(a,.08,inward?1960:1180,584,.26,.28,.105);
   burst(a,.02,260,178,.58,.62,.13);
   for(let i=0;i<a.length;i++)a[i]*=Math.pow(si(pi*i/n),.66)*(.91+.12*si(i*.0012))
  },.72))
 }
 const take=(stem,n,make)=>cached(stem+Math.floor(dice()*n),make);
 // Match the two samples of the asphalt shader, including the alpha channel.
 function waterAt(x,z){
  const im=U.grain.value.image,n=im.width,b=im.data;
  const get=(s)=>4*(((Math.floor(z*n*s)&(n-1))*n)+(Math.floor(x*n*s)&(n-1)));
  let a=get(.133),w=get(.045);
  const r=clamp(((.72*b[w+3]+.34*b[a+3]+.145*b[a])/255-.428)/.187);
  return r*r*(3-2*r)
 }
 function boot(heavy=false){
  return take('shoe'+heavy,6,()=>storeBuffer(.43,a=>{
   let f=range(75,110),d=range(.044,.086);
   burst(a,0,f,92,.85,.032,.0017);
   burst(a,.003,range(144,291),196,.42,.029,.002);
   ring(a,.002,f*1.8,f*.69,.42,.032,.015);
   burst(a,.002,930,840,.151,.008,.0003);
   burst(a,d,f*1.34,127,heavy?.66:.41,.022,.002);
   burst(a,d,360,385,.22,.027,.004);
   for(let i=0;i<36;i++){
    let t=range(.018,.18);
    burst(a,t,range(550,4190),980,range(.009,.078)*(1-t*4),range(.002,.013),.0006)
   }
   burst(a,d+.024,927,1150,.038,.062,.014);finish(a,1.63)
  },.91))
 }
 function splash(){
  return take('wet',7,()=>storeBuffer(.48,a=>{
   burst(a,0,703,680,.24,.027,.004);
   burst(a,.074,1357,944,.09,.041,.007);
   for(let j=0;j<90;j++){
    const t=.003+.308*dice()**2;
    drop(a,t,range(.025,.19)*(1.1-t*2.9),range(730,5400),true)
   }
   for(let j=0;j<9;j++)ring(a,range(.033,.201),range(310,630),range(650,1490),range(.014,.10),.009,.008);
   finish(a,2)
  },.86))
 }
 function debris(){
  return take('stone',6,()=>storeBuffer(.62,a=>{
   burst(a,0,range(550,1420),1160,.6,.015,.00039);
   burst(a,.002,253,253,.48,.036,.002);
   for(let i=0;i<17;i++){
    let t=range(.012,.31),f=range(930,5100);
    burst(a,t,f,540,range(.04,.21)*ex(-7*t),range(.003,.011),.0003);
    ring(a,t,f,f*.98,range(.011,.068)*ex(-6*t),.014)
   }
   finish(a,1.55)
  },.88))
 }
 function thump(){
  return take('thump',5,()=>storeBuffer(.39,a=>{
   burst(a,.001,129,170,.93,.028,.001);
   burst(a,.012,302,250,.53,.043,.002);
   ring(a,.001,173,53,.5,.049,.012);
   for(let i=0;i<14;i++){
    let t=range(.004,.076);
    burst(a,t,range(676,2320),610,range(.044,.21),.008,.00028)
   }
   finish(a,1.7)
  },.88))
 }
 function hardware(hard=1){
  return take('hardware'+hard,4,()=>storeBuffer(.315,a=>{
   const root=range(380,595)*(hard?.87:1.17);
   let n=0;
   for(let t of [0,range(.006,.014),range(.037,.061)]){
    const level=[.97,.32,hard?.73:.29][n++];
    burst(a,t,root*.76,336,level*.53,.016,.0003);
    burst(a,t,3260,2700,level*.37,.006,.00012);
    for(let [ratio,amt]of [[1,.23],[1.73,.15],[2.87,.074],[5.3,.049],[9.34,.022]]){
     const f=root*ratio;ring(a,t,f,f,level*amt,range(.009,.028))
    }
   }
   if(hard)burst(a,.02,1463,860,.11,.032,.002);
   finish(a,1.47)
  },.89))
 }
 function reportBuffer(){
  return take('report',7,()=>storeBuffer(.66,a=>{
   const f=range(90,124);
   burst(a,.0001,4130,5290,1.16,.007,.00012);
   burst(a,.0006,1174,1412,.95,.016,.00028);
   burst(a,.0009,351,417,.79,.024,.00028);
   burst(a,.0015,f,147,.91,.037,.0014);
   ring(a,.0006,f*1.76,48,.85,.039,.01);
   burst(a,range(.009,.017),1900,2280,.28,.018,.00075);
   burst(a,.024,299,287,.31,.064,.006);
   burst(a,.032,123,147,.27,.076,.011);
   burst(a,.045,866,976,.103,.071,.015);
   burst(a,.021,3300,2485,.076,.043,.004);
   finish(a,1.71)
  },.99,SR))
 }
 function skyBuffer(near){
  return storeBuffer(near?2.95:5.48,a=>{
   let radius=range(.85,1.16);
   if(near){
    const n=range(.016,.058);
    burst(a,0,1460,2300,.29,.023,.00051);
    burst(a,.002,461,485,.63,.063,.001);
    burst(a,n,187,163,.69,.12,.010);
    burst(a,n,76,68,.98,.30,.025);
    for(let i=0;i<18;i++){
     let t=.33*dice()**2;
     burst(a,t,range(154,1500),range(140,1300),range(.10,.56)*ex(-4.3*t),range(.029,.09),.002)
    }
   }
   for(let i=0;i<(near?19:44);i++){
    const t=i?range(0,near?1.83:4.57):0;
    const f=range(37,154)*radius,v=range(.15,.87)*ex(-t*(near?1.24:.42));
    burst(a,t,f,range(24,71),v,range(.18,.57),range(.029,.21));
    burst(a,t+.013,f*2.61,f*1.27,v*.41,range(.20,.39),.03);
    burst(a,t+.014,f*6.4,f*4.65,v*.117,range(.14,.26),.048)
   }
   for(let i=0;i<a.length;i++)a[i]*=clamp((a.length-i)/(SR*.54));
   finish(a,near?.92:.67)
  },.96)
 }
 function rumble(near){return take('sky'+near,3,()=>skyBuffer(near))}

 // Render longer textures while WebGL is warming up, outside the UI thread.
 // Every recipe also works on demand if workers are restricted or not ready.
 const beds={
  weatherA:()=>rainTrack(6.817,0),weatherB:()=>rainTrack(8.013,1.2),
  wind:windTrack,fire:fireTrack,air:()=>storeBuffer(2.2,a=>{for(let i=0;i<a.length;i++)a[i]=white()})
 };
 if(renderWorker){
  function sendBuffer(name,make){
   const data=make();
   self.postMessage({name,data},[data.buffer])
  }
  for(const name in beds)sendBuffer(name,beds[name]);
  for(let variant=0;variant<4;variant++){
   if(variant<3)for(const near of [true,false]){
    seedA=0x13e37747+variant*1169+(near?314159:0);
    sendBuffer('sky'+near+variant,()=>skyBuffer(near));
   }
   for(let j=0;j<4;j++)for(const bark of [false,true]){
    sendBuffer('voice'+j+(bark?'angry':'idle')+variant,()=>throat(j,bark))
   }
  }
  self.postMessage(null);self.close();return
 }
 function prepare(){
  if(!window.Worker||!window.AudioBuffer||!window.AudioContext)return;
  let blobURL;
  try{
   const src=document.currentScript?.src;
   if(!src||location.protocol==='file:'){
    blobURL=URL.createObjectURL(new Blob(['('+makeAcoustics.toString()+')(true)'],{type:'text/javascript'}))
   }
   const worker=new Worker(blobURL||src);
   function finish(){worker.terminate();if(blobURL)URL.revokeObjectURL(blobURL)}
   worker.onmessage=event=>{
    if(!event.data){finish();return}
    const {name,data}=event.data;
    if(bank.has(name))return;
    try{
     const b=new AudioBuffer({numberOfChannels:1,length:data.length,sampleRate:SR});
     b.getChannelData(0).set(data);bank.set(name,b)
    }catch{finish()}
   };
   worker.onerror=event=>{event.preventDefault();finish()}
  }catch{if(blobURL)URL.revokeObjectURL(blobURL)}
 }
 prepare();
 function listener(){
  const {position:p,rotation:r}=cam;
  ear.x=p.x;ear.z=p.z;ear.y=p.y;ear.cos=co(r.y);ear.sin=si(r.y)
 }
 function setup(){
  if(ctx){if(ctx.state==='suspended'||ctx.state==='interrupted')ctx.resume().catch(()=>{});return}
  if(!window.AudioContext)return;
  try{ctx=new AudioContext({latencyHint:'interactive'})}catch{return}
  snd.ctx=ctx;
  const master=snd.master=gain(0,ctx.destination),low=filter('highpass',24,.6),soft=ctx.createDynamicsCompressor();
  soft.threshold.value=-11.5;soft.knee.value=11;soft.ratio.value=4.5;
  soft.attack.value=.005;soft.release.value=.24;
  const stop=ctx.createWaveShaper(),curve=new Float32Array(4097);
  for(let i=0;i<curve.length;i++){
   const x=(i/2048-1)*2.5,d=Math.abs(x);
   curve[i]=Math.sign(x)*(d<.68?d:.68+.30*Math.tanh((d-.68)/.30))
  }
  stop.curve=curve;stop.oversample='2x';
  output=gain(.92,low);low.connect(soft);soft.connect(gain(.4,stop));stop.connect(master);
  street=gain(1,output);snd.out=street;
  atmos=gain(1,output);
  buildStreet();
  listener();
  noiseBuffer=cached('air',beds.air);
  down=loop(cached('weatherA',beds.weatherA),.263,-.94);
  up=loop(cached('weatherB',beds.weatherB),.263,.94);
  veil=loop(cached('wind',beds.wind),.224,-.1);
  heat=cached('fire',beds.fire);
  const group=gain(1,output);
  snd.fire=group.gain;
  for(const f of fires){
   if(!f.w)continue;
   const v=spatial(heat,0,locationOf(f.x,f.y,f.z,false),range(.83,1.13),0,true,0,group);
   emitters.push([f,v])
  }
  nextUpdate=ctx.currentTime;
  document.addEventListener('visibilitychange',volume);
  ctx.addEventListener('statechange',()=>{if(ctx.state==='running')volume()});
  volume()
 }
 function volume(){
  const muted=snd.muted||!snd.vol;
  if(ctx){
   let level=document.hidden||muted?0:Math.pow(snd.vol,.77)*(mode==='playing'||film.active?1:mode==='intro'?.33:.12);
   target(snd.master.gain,level,level?.037:.006);
   if(mode==='paused'||mode==='dead')lastMode=mode;
  }
  $('audio').classList.toggle('muted',muted);$('audio').querySelector('use').setAttribute('href',muted?'#s-mute':'#s-audio')
 }
 // Retained for short UI tones, fabric rustle and the offline film renderer.
 function cue(type,f,end,vol,dur,delay=0,pan=0,verb=true,attack=.003){
  if(!enabled())return;
  const t=ctx.currentTime+delay,p=ctx.createStereoPanner(),a=gain(.00001,p);
  let s;
  if(['noise','bandpass','highpass'].includes(type)){
   s=ctx.createBufferSource();s.buffer=noiseBuffer;s.loop=true;
   const u=filter(type==='noise'?'lowpass':type,f);
   u.frequency.setValueAtTime(f,t);u.frequency.exponentialRampToValueAtTime(end,t+dur);
   s.connect(u);u.connect(a);s.start(t,range(0,1.97))
  }else{
   s=ctx.createOscillator();s.type=type;s.frequency.setValueAtTime(f,t);s.frequency.exponentialRampToValueAtTime(end,t+dur);s.connect(a);s.start(t)
  }
  a.gain.setValueAtTime(.00001,t);a.gain.linearRampToValueAtTime(vol*.49,t+attack);a.gain.exponentialRampToValueAtTime(.00001,t+dur);
  p.pan.value=clamp(pan,-1,1);p.connect(street);if(verb)p.connect(gain(.36,send));
  s.stop(t+dur+.025)
 }
 function step(vol){
  if(!enabled())return;
  const now=ctx.currentTime,land=vol>.61;
  if(!land&&now-lastStep<.086)return;
  lastStep=now;
  const pan=(P.step%2===0?-.17:.17),pace=range(.90,1.1),level=vol*(1-.35*P.crouch);
  let wet=waterAt(P.x+pan*ear.cos,P.z-pan*ear.sin);
  local(boot(land),level*.67,pace*(land?.83:1),pan,0,.28);
  local(splash(),level*(.205+.52*wet),range(.83,1.19),pan*.9,.011,.21);
  if(P.run>.4||land||dice()<.39)local(hardware(0),level*.095,range(.66,.82),pan*-.91,.074,.11,3620);
  if(land)local(thump(),.28,.78,0,.071,.47)
 }
 function click(delay=0,weight=1){
  if(!enabled())return;
  local(hardware(weight>.62?1:0),weight*.225,range(.88,1.16),range(.06,.32),delay,.27);
  if(weight>.72){
   local(hardware(0),weight*.084,range(.61,.97),-.13,delay+range(.063,.106),.17,5350);
   cue('bandpass',810,1990,.106,.19,delay+.003,.2,false,.039)
  }
 }
 function bang(){
  if(!enabled())return;
  const dry=reportBuffer(),speed=range(.942,1.047);
  local(dry,.97,speed,.038,.0003,.64);
  local(hardware(1),.182,range(.98,1.18),.34,.027,.15);
  const lane=Math.abs(ear.z+20)<7.85&&Math.abs(ear.x)>8.4;
  for(let side of [-1,1]){
   // Image sources on either side of the street. The long return opens
   // out at the intersection and widens when facing along the façades.
   let dx=lane?0:side,dz=lane?side:0;
   const wall=barrierRay(ear.x,2.76,ear.z,dx,0,dz,61);
   const pan=.84*(dx*ear.cos-dz*ear.sin);
   local(dry,.256/(1+.061*wall),range(.88,.962),pan,.009+wall*.00584,.52,range(1680,3240));
   local(dry,range(.046,.086),range(.61,.8),-side*.49,.157+.07*dice(),.56,range(660,1440))
  }
  duck=hi(duck,.42)
 }
 function thunderclap(delay){
  if(!enabled()||mode!=='playing'&&!film.active)return;
  const dir=storm.bolt?.rotation.y||0;
  const p=locationOf(-20*co(dir)-61*si(dir),36,20*si(dir)-61*co(dir),false);
  const weight=.69+.38*storm.strength,near=clamp((1.65-delay)/1.35);
  const atk=rumble(true),tail=rumble(false);
  local(atk,weight*(.32+.27*near),range(.89,1.09),p.pan*.77,delay,.56,1800+near*4800);
  local(tail,.32*weight,range(.77,.97),-.56,delay+.148,.36,1920);
  local(tail,.26*weight,range(.89,1.12),.72,delay+.43,.32,1560);
  local(atk,.14*weight,range(.56,.75),-p.pan*.84,delay+.77,.44,712);
  flash=ctx.currentTime+delay
 }
 function cry(a,d,attack=false){
  if(!enabled()||a.dead||d>16)return;
  const now=ctx.currentTime;
  if(voices.has(a)||voices.size>=(attack?5:3))return;
  if(attack?now<nextBark:now<nextVoice)return;
  const p=locationOf(a.x,1.49*a.s,a.z,true);
  if(attack)nextBark=now+.31;
  else nextVoice=now+range(.46,1.07);
  const key='voice'+a.style+(attack?'angry':'idle');
  const buffer=take(key,4,()=>throat(a.style,attack)),v=attack?.74:.70;
  const actor=spatial(buffer,v,p,range(.902,1.087)/a.s,.52);
  actor.owner=a;actor.level=v;voices.set(a,actor)
 }
 function hit(a,fatal){
  if(!enabled())return;
  const p=locationOf(a.x,1.3,a.z,false);
  spatial(thump(),.67,p,range(.9,1.19),.58,false,.018+p.dist/343);
  if(fatal)spatial(splash(),.23,p,.64,.25,false,.035+p.dist/343);
  else if(!voices.has(a)&&dice()<.62)cry(a,p.dist,true)
 }
 function strike(x,y,z){
  if(!enabled())return;
  const p=locationOf(x,y,z,false);
  if(p.dist>32)return;
  if(y<.15&&waterAt(x,z)>.57)spatial(splash(),.53,p,range(.87,1.29),.46,false,p.dist/343+.012);
  else spatial(debris(),.72,p,range(.76,1.21),.78,false,p.dist/343+.012)
 }
 function wound(){
  if(!enabled())return;
  local(thump(),.71,.82,range(-.23,.23),0,.33);
  local(breathing(false),.31,range(.81,1.1),0,.024,.08);
  duck=.53
 }
 function dropSound(d){
  const t=take('drip',9,()=>storeBuffer(.306,a=>{
   drop(a,.0007,.4,range(540,2240),true);
   for(let i=0;i<7;i++)drop(a,range(.001,.068),range(.012,.079),range(950,4130),true);
   burst(a,.003,range(540,1310),380,.12,.016,.00073)
  },.82));
  local(t,d,range(.77,1.26),range(-.99,.99),0,.29,6320,atmos)
 }

 function update(){
  if(!ctx||!enabled())return;
  const now=ctx.currentTime;
  if(now<nextUpdate)return;
  const delta=clamp(now-nextUpdate+.035,.014,.13);nextUpdate=now+.035;
  listener();
  if(lastActor!==P||lastMode!==mode||lastCut!==film.cut){
   const reset=(lastActor!==P&&lastActor!==null)||lastCut!==film.cut;
   for(const [a,v] of voices){
    if(reset||a.dead){target(v.vol.gain,0,.042);target(v.wet.gain,0,.07);v.source.stop(now+.22);voices.delete(a)}
   }
   nextVoice=now+range(.11,.49);nextHeart=now+.32;nextBreath=now+1.02;
   lastActor=P;lastMode=mode;lastCut=film.cut;
  }
  if(!film.active&&mode!=='playing')return;
  // Independent, slowly changing stereo beds. No game timers or render
  // frame counts determine the length or the pitch of a sound.
  const gust=.54*si(now*.55)+.28*si(now*.233+1.4)+.18*si(now*1.64+.8);
  const approach=clamp((ear.y-.25)/7.0);
  if(flash>0&&now>flash){duck=hi(.21,duck);flash=0}
  duck*=ex(-delta*4.8);
  target(atmos.gain,1-duck,.052);
  target(down,.284+.052*gust+.022*si(now*.78),.33);
  target(up,.284+.062*gust+.022*si(now*.88+.7),.31);
  target(veil,.216+.117*gust+approach*.14,.44);
  const open=clamp(1-Math.abs(ear.z+20)/9)*clamp(1-Math.abs(ear.x)/12);
  target(room.gain,.53-.21*open,.27);
  if(now>=nextDrop){
   nextDrop=now+range(.047,.394);
   dropSound(range(.023,.098)*(1-.6*approach))
  }
  for(const [f,v]of emitters){
   const p=locationOf(f.x,f.y,f.z,true);
   point(v,p,.375*f.w/4,.29,.089)
  }
  for(const [a,v] of voices){
   if(a.dead||!horde.includes(a)){
    target(v.vol.gain,0,.029);target(v.wet.gain,0,.059);v.source.stop(now+.17);voices.delete(a);continue
   }
   point(v,locationOf(a.x,1.45*a.s,a.z,true),v.level,.52,.038)
  }
  let closest=null,near=14;
  for(const a of horde){
   const d=Math.hypot(a.x-ear.x,a.z-ear.z);
   if(d>14)continue;
   const phase=Math.floor(a.phase/pi)&1;
   let data=actors.get(a);
   if(!data){data={phase,atk:false,fallen:false};actors.set(a,data)}
   if(a.dead){
    if(!data.fallen&&a.corpse>.72){
     data.fallen=true;
     if(a.corpse<.98&&d<10){
      const p=locationOf(a.x,.32,a.z,true);
      spatial(thump(),.43,p,.76,.57);
      spatial(boot(true),.29,p,.63,.38,false,.072);
      spatial(splash(),.22,p,.69,.16,false,.092)
     }
    }
    continue
   }
   if(d<near){closest=a;near=d}
   if(a.attack>.62&&!data.atk)cry(a,d,true);
   data.atk=a.attack>0;
   if(data.phase!==phase&&d<8.6&&now>nextShuffle&&active.size<40){
    nextShuffle=now+range(.066,.107);
    const p=locationOf(a.x,.095,a.z,true);
    const v=(a.fast?.315:.227)*(phase?.86:1);
    spatial(boot(),v,p,range(.75,1.04),.41);
    spatial(splash(),v*(.18+.55*waterAt(a.x,a.z)),p,range(.69,.98),.24,false,.029)
   }
   data.phase=phase
  }
  if(film.active){
   if(closest&&near<8&&now>nextVoice){cry(closest,near);nextVoice=now+range(2.39,4.01)}
   return
  }
  const effort=clamp((85-P.energy)/71+P.run*.36),hurt=clamp((47-P.health)/43);
  if(now>nextBreath&&(effort>.12||hurt>.11)){
   const stress=hi(effort,hurt),rate=range(.92,1.04)+.31*stress;
   const level=.045+.096*stress;
   local(breathing(true),level,rate,-.097,0,.022);
   local(breathing(false),level*1.24,rate,.054,.53/rate,.041);
   nextBreath=now+range(1.96,2.42)-stress*.83
  }
  if(hurt>.18&&now>nextHeart){
   const beat=cached('pulse',()=>storeBuffer(.45,a=>{
    ring(a,.004,82,37,.86,.058,.052);burst(a,.018,64,48,.28,.049,.003);
    ring(a,.155,101,49,.5,.038,.027);burst(a,.159,112,73,.16,.042,.005)
   },.92));
   local(beat,.08+.218*hurt,range(.97,1.12),-.035,0,0,218);
   nextHeart=now+.81-.244*hurt+.07*effort+range(-.027,.017)
  }
 }
 return {setup,volume,cue,step,click,bang,thunderclap,cry,update,hit,strike,wound};
}
const acoustics=makeAcoustics(typeof window==='undefined')||{};
const initAudio=acoustics.setup,setVolume=acoustics.volume,sound=acoustics.cue,bootStep=acoustics.step,
 clickSfx=acoustics.click,report=acoustics.bang,thunder=acoustics.thunderclap,howl=acoustics.cry,updateSound=acoustics.update;

