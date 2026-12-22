'use strict';
const $=s=>document.getElementById(s);
const D=document.documentElement, body=document.body, canvas=$('air'), g=canvas.getContext('2d');
const tau=Math.PI*2, clamp=(x,a,b)=>Math.max(a,Math.min(x,b));
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
let heard=0;
try{heard=Number(localStorage.getItem('moth-radio-seen-v1'))&63}catch(e){}
const count=()=>heard.toString(2).split('1').length-1;
const ready=()=> (heard&31)===31;
const allowed=i=>i!==5||ready();
const full=()=>ready()?6:5;
const range=[876,1080],marks=stations.map(s=>Math.round(Number(s.freq)*10)), pct=n=>(n-876)/204*100+'%';
const nearest=n=>clamp(Math.round((n-888)/36),0,5);
let chosen=0,displayed=-1,position=888,playing=false,drag=false,detune=0,volume=.7,prevVol=.7,lastSlide=0,burst=0;
let engine=null,amp,analyser,crackle,noiseGain,hum,sweep,active,epoch,spinTimer,loadTicket=0,markTimer,messageTimer;
let spectrum=new Uint8Array(512),power=0;
let cache=new Map(),preloaded=new Map();
const L=72;
function print(i){
 const s=stations[i], [x,y,w,h]=s.crop, p=document.createElement('span');
 p.className='print';p.style.aspectRatio=w+'/'+h;
 p.style.backgroundSize=1254/w*100+'% '+1254/h*100+'%';
 p.style.backgroundPosition=x/(1254-w)*100+'% '+y/(1254-h)*100+'%';
 p.setAttribute('role','img');p.setAttribute('aria-label',s.moth);
 return p;
}
function request(i){
 if(preloaded.has(i))return preloaded.get(i);
 const load=window.songs?fetch(window.songs[i]):fetch('audio/'+i+'.mp3');
 const data=load.then(res=>{if(!res.ok)throw Error('Missing recording');return res.arrayBuffer()});
 preloaded.set(i,data);data.catch(()=>preloaded.delete(i));return data;
}
function getSound(i){
 if(cache.has(i))return cache.get(i);
 const p=request(i).then(x=>engine.decodeAudioData(x.slice(0)));
 cache.set(i,p);p.catch(()=>cache.delete(i));
 if(cache.size>3)for(const j of cache.keys())if(j!==i&&j!==active?.id){cache.delete(j);break}
 return p;
}
function init(){
 if(engine)return;
 engine=new (window.AudioContext||window.webkitAudioContext)();
 epoch=engine.currentTime+.035;
 amp=engine.createGain();amp.gain.value=0;
 analyser=engine.createAnalyser();analyser.fftSize=1024;analyser.smoothingTimeConstant=.8;
 analyser.connect(amp);amp.connect(engine.destination);
 const data=engine.createBuffer(1,engine.sampleRate*3,engine.sampleRate);
 const z=data.getChannelData(0);let rumble=0;
 for(let j=0;j<z.length;j++){let v=Math.random()*2-1;rumble=rumble*.92+.08*v;z[j]=v*.4+rumble*.6}
 crackle=engine.createBufferSource();crackle.buffer=data;crackle.loop=true;
 noiseGain=engine.createGain();noiseGain.gain.value=0;
 sweep=engine.createBiquadFilter();sweep.type='bandpass';sweep.frequency.value=1700;sweep.Q.value=.55;
 crackle.connect(sweep).connect(noiseGain).connect(analyser);crackle.start();
 const beep=engine.createOscillator();beep.type='sine';beep.frequency.value=660;hum=beep;
 let atten=engine.createGain();atten.gain.value=.032;beep.connect(atten).connect(noiseGain);beep.start();
}
function fade(node,v,t=.025){if(node&&engine)node.gain.setTargetAtTime(v,engine.currentTime,t)}
function foley(){
 if(!engine||!playing)return;
 const t=engine.currentTime;
 const tick=engine.createOscillator(),v=engine.createGain();
 tick.frequency.setValueAtTime(930,t);tick.frequency.exponentialRampToValueAtTime(98,t+.043);
 v.gain.setValueAtTime(.043,t);v.gain.exponentialRampToValueAtTime(.00001,t+.048);
 tick.connect(v).connect(amp);tick.start(t);tick.stop(t+.06);
}
function changeLevel(){
 if(!engine)return;
 const v=allowed(chosen)?Math.cos(detune*Math.PI/2):0;
 fade(active?.level,active?.id===chosen?v:0,.033);
 fade(noiseGain,(1-v)*.28,.032);
 sweep.frequency.setTargetAtTime(960+2100*detune,engine.currentTime,.028);
 hum.frequency.setTargetAtTime(460+850*detune,engine.currentTime,.021);
}
function resetMark(){
 clearTimeout(markTimer);
 if(!playing||detune>.15||drag||active?.id!==chosen||!allowed(chosen)||(heard>>chosen&1))return;
 let id=chosen;
 markTimer=setTimeout(()=>{
   if(!playing||chosen!==id||drag||detune>.15||!allowed(id)||active?.id!==id)return;
   let before=ready();heard|=(1<<id);
   try{localStorage.setItem('moth-radio-seen-v1',String(heard))}catch(e){}
   if(!before&&ready()){
     burst=performance.now();
     flash('All five heard. Tune to 106.8 MHz.',7600);
     request(5);
   }else if(id===5){
     burst=performance.now();flash('All six heard. The last dispatch is in the field guide.',7400);
   }else{hint()}
   paintLamps();guidePages();
 },950);
}
function cut(track){
 if(!track)return;
 fade(track.level,0,.032);
 const now=engine.currentTime;track.node.stop(now+.23);
 track.node.onended=()=>{track.node.disconnect();track.level.disconnect()};
}
async function transmit(){
 const id=chosen, ticket=++loadTicket;
 if(!playing)return;
 if(!allowed(id)){
  body.classList.remove('loading');cut(active);active=null;changeLevel();return;
 }
 if(active?.id===id){body.classList.remove('loading');changeLevel();resetMark();return}
 body.classList.add('loading');changeLevel();
 try{
   const buf=await getSound(id);
   if(ticket!==loadTicket||id!==chosen||!playing)return;
   let node=engine.createBufferSource(), level=engine.createGain();
   const t=engine.currentTime+.013;
   if(!active&&epoch===null)epoch=t;
   const extra=buf.duration-L;
   const trim=extra>.02?Math.min(extra,1105/44100):0;
   node.buffer=buf;node.loop=true;node.loopStart=trim;node.loopEnd=Math.min(trim+L,buf.duration);
   node.connect(level).connect(analyser);level.gain.value=0;
   if(epoch===null||epoch>t)epoch=t;
   node.start(t,trim+(t-epoch)%L);
   cut(active);active={node,level,id};
   changeLevel();body.classList.remove('loading');resetMark();
   hint();
 }catch(e){
   if(ticket===loadTicket){
     body.classList.remove('loading');pause();flash('Reception failed. Press play to try again.',5500)
   }
 }
}
function controls(){
 body.classList.toggle('on',playing);
 $('power').setAttribute('aria-label',playing?'Pause radio':'Play radio');
 $('power').title=(playing?'Pause':'Play')+' (Space)';
 $('wing').setAttribute('aria-label',!allowed(chosen)?'Open field guide':(playing?'Pause ':'Play ')+stations[chosen].name);
}
function start(){
 if(!allowed(chosen)){flash('Hear all five signals first.');return}
 if(playing&&engine?.state==='running')return;
 try{
  const fresh=!engine;init();if(fresh)epoch=null;
  clearTimeout(spinTimer);
  engine.resume().catch(()=>{pause();flash('Press play to wake the receiver.')});
  playing=true;controls();fade(amp,volume,.023);foley();
  transmit();hint();
  if(fresh){setTimeout(()=>{if(playing&&!(navigator.connection?.saveData))for(let i=0;i<5;i++)request(i)},1300)}
 }catch(e){pause();flash('Use a browser with Web Audio to listen.',5200)}
}
function pause(){
 clearTimeout(messageTimer);messageTimer=null;playing=false;controls();++loadTicket;clearTimeout(markTimer);body.classList.remove('loading');
 fade(amp,0,.016);clearTimeout(spinTimer);
 if(engine)spinTimer=setTimeout(()=>{if(!playing)engine.suspend().catch(()=>{})},105);
 hint();
}
function toggle(){if(playing){pause();return}if(!allowed(chosen)){book();return}start()}
function setVolume(value){
 volume=clamp(value,0,1);if(volume>.01)prevVol=volume;
 $('volume').value=Math.round(volume*100);
 $('volume').style.setProperty('--vol',volume*100+'%');
 $('mute').classList.toggle('muted',!volume);
 $('mute').setAttribute('aria-label',volume?'Mute':'Unmute');
 $('mute').title=(volume?'Mute':'Unmute')+' (M)';
 fade(amp,playing?volume:0)
}
function hint(){
 if(messageTimer)return;
 let msg='Press play or drag the needle to tune';
 if(!allowed(chosen))msg='Listen to all five stations to unlock this frequency';
 else if(playing){
   if(ready()&&!(heard&32))msg='A signal has appeared at 106.8 MHz';
   else if(heard&32)msg='Six stations heard  ·  Open the field guide for the story';
   else msg=(count()||0)+' of 5 heard   ·   Drag the needle to tune';
 }else if(engine)msg='Press play to resume the broadcast';
 $('hint').textContent=msg;
}
function flash(s,time=3600){
 clearTimeout(messageTimer);$('hint').textContent=s;
 messageTimer=setTimeout(()=>{messageTimer=null;hint()},time)
}
function drawScale(){
 const bars=document.createDocumentFragment();
 for(let i=0;i<=204;i+=2){
   const item=document.createElement('i');item.style.left=pct(i+876);
   item.className=((i+24)%36===0?'long':(i%6===0?'mid':''));
   bars.append(item)
 }
 $('ruler').replaceChildren(bars);
 for(const [i,s] of stations.entries()){
   const lamp=document.createElement('div');lamp.style.left=pct(marks[i]);
   lamp.style.setProperty('--dot',s.color);lamp.append(document.createElement('b'));$('lamps').append(lamp);
 }
 paintLamps();
}
function paintLamps(){
 Array.from($('lamps').children).forEach((el,i)=>{
  el.className=[i===chosen?'selected':'',allowed(i)?'':'locked',(heard>>i)&1?'heard':''].join(' ');
  el.firstChild.textContent=allowed(i)?stations[i].freq:'···';
 })
}
function show(i){
 if(i===displayed)return;
 const s=stations[i];displayed=i;paintLamps();
 D.style.setProperty('--signal',allowed(i)?s.color:'#c2beac');
 $('title').textContent=allowed(i)?s.name:'Off Air';
 const art=print(i);if(!allowed(i))art.style.filter='brightness(.19) grayscale(1)';
 $('specimen').replaceChildren(art);
 if(!reduce.matches){
    art.animate([{opacity:.06},{opacity:1}],{duration:270,easing:'ease-out'});
    $('title').animate([{opacity:0},{opacity:1}],{duration:220})
 }
 if(i!==5||!allowed(5)){clearTimeout(messageTimer);messageTimer=null}
 hint();controls();
}
function setPosition(n,stopped=false){
 position=clamp(Math.round(n),...range);
 const j=nearest(position);const moved=j!==chosen;
 chosen=j;detune=clamp((Math.abs(position-marks[chosen])-1)/16,0,1);
 $('needle').style.left=pct(position);
 $('dial').style.setProperty('--turn',((position-978)/102*142)+'deg');
 $('number').textContent=(position/10).toFixed(1)+' MHz';
 $('specimen').style.opacity=String(1-.8*detune);
 if(moved){lastSlide=performance.now();clearTimeout(markTimer);foley()}
 show(j);
 for(const s of ['scale','dial']){
   $(s).setAttribute('aria-valuenow',(position/10).toFixed(1));
   $(s).setAttribute('aria-valuetext',(position/10).toFixed(1)+' megahertz, '+(allowed(chosen)?stations[chosen].name:'locked'))
 }
 if(playing){
   if(moved)transmit();
   changeLevel();
 }
 if(stopped){
   resetMark();$('announce').textContent=$('title').textContent+', '+$('number').textContent;
   if(!allowed(j)){flash('Hear '+(5-count())+' more '+(count()===4?'station':'stations')+' to unlock this signal.')}
 }
}
function select(i){
 const target=(i+full())%full();setPosition(marks[target],true);
 if(!playing)start();
}
function step(n){select(chosen===5&&!ready()?(n===1?0:4):chosen+n)}
function knob(el,direct){
 let startX,startY,initPos,down=false;
 function move(e){
   if(!down)return;
   if(direct){
    const box=el.getBoundingClientRect();
    setPosition(876+(e.clientX-box.left)/box.width*204)
   }else{
    setPosition(initPos+(e.clientX-startX+startY-e.clientY)*.84)
   }
 }
 el.addEventListener('pointerdown',e=>{
   if(e.button!==0||drag)return;e.preventDefault();el.focus({preventScroll:true});
   startX=e.clientX;startY=e.clientY;initPos=position;down=drag=true;
   el.setPointerCapture(e.pointerId);clearTimeout(markTimer);clearTimeout(messageTimer);messageTimer=null;move(e);
   if(!playing&&allowed(chosen))start();
 });
 el.addEventListener('pointermove',move);
 function finish(e){
   if(!down)return;drag=down=false;
   if(el.hasPointerCapture(e.pointerId))el.releasePointerCapture(e.pointerId);
   setPosition(marks[nearest(position)],true);
   if(!playing&&allowed(chosen))start();
   hint();
 }
 el.addEventListener('pointerup',finish);el.addEventListener('pointercancel',finish);el.addEventListener('lostpointercapture',finish);
 let last=0;
 el.addEventListener('wheel',e=>{
   e.preventDefault();if(performance.now()-last<325)return;
   step(Math.sign(Math.abs(e.deltaY)>Math.abs(e.deltaX)?e.deltaY:e.deltaX));last=performance.now()
 },{passive:false});
}
$('volume').oninput=e=>setVolume(e.target.value/100);
$('mute').onclick=()=>setVolume(volume?0:prevVol);
$('power').onclick=toggle;$('wing').onclick=()=>allowed(chosen)?toggle():book();
$('prev').onclick=()=>step(-1);$('next').onclick=()=>step(1);
window.addEventListener('keydown',e=>{
 if(e.ctrlKey||e.altKey||e.metaKey||$('guide').open||e.target===$('volume'))return;
 if(['ArrowRight','ArrowUp','ArrowDown','ArrowLeft'].includes(e.key)){
    e.preventDefault();step(e.key==='ArrowRight'||e.key==='ArrowUp'?1:-1)
 }else if(e.code==='Space'){if(e.target instanceof HTMLButtonElement&&e.target.matches(':focus-visible')&&e.target!==$('power')&&e.target!==$('wing'))return;e.preventDefault();if(!e.repeat)toggle()}
 else if(e.key==='m'||e.key==='M')$('mute').click();
 else if(e.key==='g'||e.key==='G')book();
 else if(/^[1-6]$/.test(e.key)){const i=+e.key-1;if(allowed(i))select(i);else setPosition(marks[5],true)}
 else if(['dial','scale'].includes(e.target.id)){
   if(e.key==='Home')select(0);else if(e.key==='End')select(full()-1);else if(e.key==='Enter')toggle()
 }
});
function guidePages(){
 const a=$('plates'),frag=document.createDocumentFragment();
 $('log').textContent='Overnight dispatches';
 $('count').textContent=count()+' / 6 heard';
 for(const [i,s] of stations.entries()){
   const seen=(heard>>i)&1;
   let row=document.createElement('button');row.className='entry';row.disabled=!allowed(i);
   row.style.setProperty('--dot',allowed(i)?s.color:'#c8c0ab');
   row.onclick=()=>{$('guide').close();select(i)};
   let txt=document.createElement('div'), label=document.createElement('strong'),meta=document.createElement('small'), p=document.createElement('p');
   label.textContent=allowed(i)?s.freq+'  '+s.name:'···   Unidentified';
   meta.textContent=allowed(i)?(seen?s.time+'  ·  ':'')+s.instrument:'';
   p.textContent=seen?s.desc:allowed(i)?s.moth+'  ·  Tune in to read the dispatch.':'Listen to the other five stations to reveal this moth.';
   txt.append(label,meta,p);row.append(print(i),txt);frag.append(row)
 }
 a.replaceChildren(frag);
 $('guideHelp').textContent=(heard&32)?'The last broadcast brings all five parts together.':'Select a moth to tune in. Each one carries a piece of the story.';
}
function book(){guidePages();$('guide').showModal();$('guide').scrollTop=0}
$('guide').onclick=e=>{if(e.target===$('guide'))$('guide').close()};
$('openGuide').onclick=book;$('close').onclick=()=>$('guide').close();
drawScale();knob($('scale'),true);knob($('dial'),false);setPosition(888);request(0);

// Plotted sky and stereo oscilloscope
let W,H,cx,cy,w,h,pixel,base,glints=[],motes=[],trackColour='';
let seed=12345678;
const rng=()=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return (seed>>>0)/4294967296};
function grain(){
 const a=document.createElement('canvas');a.width=a.height=174;let b=a.getContext('2d'),d=b.createImageData(174,174);
 for(let i=0;i<d.data.length;i+=4){let n=255*rng();d.data[i]=d.data[i+1]=d.data[i+2]=n;d.data[i+3]=185}
 b.putImageData(d,0,0);D.style.setProperty('--grain','url('+a.toDataURL()+')');
}
function star(ctx,x,y,r,o,color='#ffe6b3',a=0){
 ctx.fillStyle=color;ctx.globalAlpha=o;ctx.save();ctx.translate(x,y);ctx.rotate(a);
 ctx.beginPath();ctx.moveTo(0,-r*1.28);
 for(let j=0;j<4;j++){const v=j%2===0?r*.78:r*1.28;ctx.quadraticCurveTo(v*.112,-v*.11,v,0);ctx.rotate(Math.PI/2)}
 ctx.fill();ctx.restore();ctx.globalAlpha=1;
}
function build(){
 const rect=$('wing').getBoundingClientRect();
 W=innerWidth;H=innerHeight;cx=W/2;cy=rect.top+rect.height*.5;w=rect.width;h=rect.height;
 pixel=Math.min(2,window.devicePixelRatio||1);canvas.width=W*pixel;canvas.height=H*pixel;
 g.setTransform(pixel,0,0,pixel,0,0);seed=1703;
 base=document.createElement('canvas');base.width=canvas.width;base.height=canvas.height;
 const a=base.getContext('2d');a.setTransform(pixel,0,0,pixel,0,0);
 glints=[];motes=[];
 const u=Math.min(W/1000,1.35), gold='#e6ca8e';
 const r=Math.min(w*.99,W*.451),s=h*.61;
 a.strokeStyle=gold;a.lineWidth=.85;
 for(let i=0;i<4;i++){
   a.beginPath();a.setLineDash(i===2?[1,6]:i===3?[2,9]:[]);
   a.globalAlpha=[.3,.14,.4,.32][i];
   a.ellipse(cx,cy,r*[.99,1.012,.96,.78][i],s*[.98,1.02,.91,1.08][i],W>690?[-.078,-.077,-.078,.19][i]:-.12,0,tau);
   a.stroke();
 }
 a.setLineDash([]);
 for(let i=0;i<342;i++){
    let t=i/342*tau;
    let z=r*(i%9?1.037:1.05),f=s*(i%9?1.065:1.088);
    let x=z*Math.cos(t),y=f*Math.sin(t);
    a.fillStyle=gold;a.globalAlpha=i%9?.28:.49;
    a.beginPath();a.arc(cx+x*.997+y*.078,cy-x*.078+y*.997,i%9?.57:1.24,0,tau);a.fill()
 }
 a.globalAlpha=1;a.globalCompositeOperation='destination-out';
 let rad=a.createRadialGradient(cx,cy,0,cx,cy,w*.63);rad.addColorStop(.38,'black');rad.addColorStop(.62,'#0009');rad.addColorStop(1,'#0000');
 a.fillStyle=rad;a.fillRect(0,0,W,H);a.globalCompositeOperation='source-over';
 for(let i=0;i<(W*H*.00058);i++){
   const x=rng()*W,y=rng()*H,d=Math.hypot((x-cx)/(w*.5),(y-cy)/(h*.49));
   if(d<1.09||y<70||y>cy+1.23*h)continue;
   const o=.12+rng()*.57;
   a.globalAlpha=o;a.fillStyle=['#a38c64','#f6ddad','#ddceab'][i%3];
   a.beginPath();a.arc(x,y,.37+rng()**4*1.12,0,tau);a.fill();
   if(i%11===0)glints.push([x,y,rng()*2.2+1.3,1+rng()*2,rng()*6])
 }
 a.globalAlpha=1;
 const bright=[[-.78,-.31,9],[-.41,-.52,4.7],[.67,-.38,4.5],[1.045,-.13,8],[-1.11,.12,3],[-.62,.45,6.8],[.87,.36,9],[.74,.47,3],[-.72,-.34,2.4],[.37,-.565,3],[-.94,.325,3]];
 for(let j=0;j<bright.length;j++){
    let [x,y,size]=bright[j];
    if(W<660){x*=.93;y*=1.24}
    glints.push([cx+x*r,cy+y*h,size*clamp(u,.65,1.35),.71+rng(),rng()*6])
 }
 for(let i=0;i<116;i++){
    motes.push({angle:rng()*tau,rad:.48+rng()*.69,t:rng()*6.28,size:rng()*1.34+.3,speed:.025+rng()*.058})
 }
}
function draw(t){
 if(!W)return;
 const sec=t*.001, motion=reduce.matches?0:sec;
 const chr=allowed(chosen)?stations[chosen].color:'#a9a396';
 g.clearRect(0,0,W,H);
 const field=g.createRadialGradient(cx,cy,w*.12,cx,cy,w*.78);
 field.addColorStop(0,chr+'12');field.addColorStop(.56,chr+'06');field.addColorStop(1,chr+'00');
 g.fillStyle=field;g.fillRect(0,0,W,H);
 g.drawImage(base,0,0,W,H);
 let val=0;
 if(playing&&analyser&&!reduce.matches){analyser.getByteFrequencyData(spectrum);for(let i=0;i<18;i++)val+=spectrum[i];val/=18*255}
 else spectrum.fill(0);
 power+=(val-power)*.18;
 for(const [x,y,r,f,ph] of glints){
   const k=Math.cos(motion*f+ph);
   star(g,x,y,r*(.87+.12*k+.16*power),.72+.21*k,r<4?'#d8c398':'#ffeba9');
 }
 const step=playing?motion:motion*.24;
 for(const p of motes){
   const a=p.angle+step*p.speed, r=p.rad+p.speed*Math.sin(p.t+step*.6), x=cx+Math.cos(a)*w*r,y=cy+h*.63*Math.sin(a)*r;
   if(Math.hypot((x-cx)/w,(y-cy)/h)<.49||y<70)continue;
   g.fillStyle=p.t<2?chr:'#eedaaa';g.globalAlpha=(.42+.32*Math.sin(p.t+motion*.85))*(.48+power);
   g.beginPath();g.arc(x,y,p.size,0,tau);g.fill();
 }
 g.globalAlpha=1;
 if(W>700){
   let gap=w*.54, span=Math.min(W*.209,W*.473-gap);
   for(let side of [-1,1]){
     g.save();g.translate(cx+gap*side,cy+3);g.scale(side,1);
     let gradient=g.createLinearGradient(0,0,span,0);
     gradient.addColorStop(0,chr+'00');gradient.addColorStop(.32,chr+'e6');gradient.addColorStop(.65,chr+'b0');gradient.addColorStop(1,chr+'00');
     g.strokeStyle=gradient;
     for(let k=0;k<3;k++){
      g.lineWidth=k===0?1.35:.85;g.globalAlpha=k===0?.85:.5;
      g.beginPath();
      for(let x=0;x<=span;x+=1.3){
       let u=x/span,r=u*Math.PI;
       let amp=(.29+power*1.13), v=spectrum[Math.floor(2+u*u*60)]/255;
       let beat=motion*(playing?2.36:.66);
       let y=(Math.sin(r*(6+k*2)+beat+.37*k)*.75+Math.sin(r*12-beat*1.71+k)*.34+Math.sin(24*r+beat*2.7)*v*.5)*Math.sin(r)**1.85*(amp+v*.63)*Math.min(39,span*.16);
       g.lineTo(x,y)
      }g.stroke();
     }
     g.restore();
   }
 }
 const elapsed=(t-burst)/2200;
 if(burst&&elapsed>=0&&elapsed<1&&!reduce.matches){
    for(let i=0;i<80;i++){
      const p=motes[i], a=p.angle, r=(.32+.92*(1-(1-elapsed)**3))*w*p.rad;
      star(g,cx+r*Math.cos(a),cy+r*.62*Math.sin(a),p.size*4,(1-elapsed)**2,chr,elapsed*3)
    }
 }
}
let then=0;
function frame(t){
 if(!document.hidden&&t-then>(reduce.matches?240:30)){then=t;draw(t)}
 requestAnimationFrame(frame)
}
grain();build();requestAnimationFrame(frame);
let waitResize;
window.addEventListener('resize',()=>{clearTimeout(waitResize);waitResize=setTimeout(build,65)});
document.fonts.ready.then(build);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)build()});

