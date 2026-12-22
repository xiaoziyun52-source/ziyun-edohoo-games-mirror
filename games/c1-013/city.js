'use strict';
// Local coordinates follow the outside face of each row of tenements.
function sign(text,fg,bg,h=112,w=768,vertical=false){
 const c=canvas(w,h);c.fillStyle=bg;c.fillRect(0,0,w,h);c.strokeStyle=fg;c.globalAlpha=.65;c.lineWidth=3;c.strokeRect(7,7,w-14,h-14);c.globalAlpha=1;c.textAlign='center';c.textBaseline='middle';c.fillStyle=fg;
 if(vertical){let s=h/(text.length+.4);c.font='bold '+floor(min(w*.88,s*.88))+'px Arial';[...text].forEach((l,i)=>c.fillText(l,w/2,(i+.74)*s))}
 else{c.font='bold '+floor(h*.61)+'px Georgia';c.fillText(text,w/2,h*.52,w*.91)}
 lines(c,130,w,h);return c
}
const storeNames=['LÉKÁRNA','KAVÁRNA','STARÁ POŠTA','POTRAVINY','PENSION','PEKÁRNA','HOTEL VLTAVA','BANKA','KNIHY','RESTAURACE','DROGERIE'];
let quarterNo=0;
function building(x,z,width,yaw,levels,ruin,name='',detail=true){
 const sequence=[0,4,1,5,2,3,4,2,0,5,2,4,0,1,2,5,3,4,1,3,5,1,0,2,4,1,2,3,5,0,1,2,4];
 let style=sequence[quarterNo++%sequence.length],g=placed('Quarter.'+style,x,0,z,yaw,[width/12,1,1]);
 if(name)plaque(g,sign(name,'#eadcb7',['#252f2a','#312f2d','#332623','#252c30'][quarterNo%4]),0,3.58,.37,6.95,.668,1.26);
 const depth=10.53;block(x-sin(yaw)*depth*.5,z-cos(yaw)*depth*.5,width,depth+.58,[5,4,4,5,3,5][style]*3.34+4.18,yaw,false)
}
function clockTower(x,z){
 placed('Staromestsky.Orloj',x,0,z,.02);block(x,z,22,8,30)
}
function streetLamp(x,z,side,lit,tilt=0){
 const g=placed(lit?'Lamp.warm':'Lamp.broken',x,.13,z,side>0?0:PI,1,0,tilt*side);
 block(x,z,.27,.27,5);
 if(lit){let v=g.localToWorld(vec(1.68,5.754,0));lamp(...v,5.74)}
}
function streetTree(x,z,s){placed('Plane.tree',x,.12,z,rr(0,TAU),s);block(x,z,.37,.37,2)}
function roadFurniture(){
 let d=groundInk;d.strokeStyle='#4a4945';
 for(let i=0;i<840;i++){
  let x=rr(-44,44),z=rr(-52,26);d.save();d.translate(x,z);d.scale(.046,.046);d.strokeStyle=pick(['#242323a0','#25252399','#252322bf']);crack(d,0,0,rr(0,TAU),ri(6,32),rr(1.2,3.5),2);d.restore()
 }
 for(let s of [-1,1]){
  let x=s*9.3;
  for(let [a,l] of [[-52,24],[-12,39]]){
   d.fillStyle='#c4bba699';d.fillRect(s*6.61,a,.109,l);
   for(let j=0;j<l;j+=3.4){shadowAt(s*7.6,a+j,1.1,3.8,.59);shadowAt(s*10.32,a+j,3,3.8,.78)}
  }
 }
 d.fillStyle='#cfcab8ba';
 for(let i=-48;i<27;i+=5.6)if(i<-30||i>-10)d.fillRect(-.083,i,.168,2.68);
 for(let z of [-10.55,-31.8,17.2]){for(let j=-6;j<=6;j++)d.fillRect(j-.255,z,.52,2.5);d.fillRect(-6,z+3.22,12,.19)}
 for(let x of [-15,12])for(let j=-5;j<=5;j++)d.fillRect(x,j-20.24,2.57,.54);
 for(let i=0;i<4200;i++){
  d.fillStyle=pick(['#5658579e','#56585778','#34383899','#737572c0']);d.fillRect(rr(-7,7),rr(-46,24),rr(.025,.17),rr(.051,.45))
 }
 for(let j=0;j<36;j++){let x=pick([-1,1])*rr(1.9,5.7),z=rr(-51,22);
  d.fillStyle='#36353670';d.fillRect(x,z,.22,rr(2,9))
 }
 for(let [x,z] of [[-1.85,6.75],[2.4,-6.2],[3,-20],[1,24],[-4,-37]]){
  placed('Sewer',x,-.006,z,.15,[.85,.46,.85])
 }
 placed('Verge',0,0,0);placed('WindLines',0,0,0);placed('Debris',0,0,0);
 for(let [x,z,s,t,a] of [[-7.93,2,1,1,-.055],[7.91,-6,-1,1,.04],[7.86,13,-1,0,.34],[-7.9,-10,1,0,-.69],[-7.96,-29,1,1,0],[7.97,-32,-1,1,.13],[-7.88,19,1,1,0],[7.88,-46,-1,0,0],[17,-12,1,1,0],[-18,-28,1,1,0]])streetLamp(x,z,s,t,a);
 for(let [x,z,s] of [[-8.9,-6,1.4],[8.8,-9,1.34],[9,10,1.45],[-9.5,21,1.27],[-8.74,-38,1.3],[8.5,-34,1.3],[19,-29,1.55],[-26,-11,1.32]])streetTree(x,z,s);
 const hotel=placed('HotelSign',9.86,8,-4,.011);
 plaque(hotel,sign('HOTEL','#ff7043','#411c18',768,140,true),0,0,.193,1.073,6,1.61);
 placed('Pharmacy',-9.4,4.95,-9.41);lamp(-9.4,4.84,-9.18,-3.8);
 for(let [x,z,r] of [[-7.76,-6,.28],[8.17,5,-.16],[-7.84,-30,-.14],[8,-37,.38],[12,-11,1.41]]){
  placed('StreetSigns',x,0,z,r)
 }
}


// Vehicles are assemblies of weathered panels, tires and painted glass.
function vehicle(x,z,angle,kind=0,burn=false){
 let model=['Cinder.wreck','Recovery.8x8','Evac.van'][kind];
 let o=placed(model,x,0,z,angle);
 const w=[1.96,2.74,2.18][kind],d=[4.54,6.43,5.26][kind];
 block(x,z,w,d,[1.59,2.36,2.51][kind],angle);
 if(kind===1){
  let id=sign('07   ✚','#e8e1cc','#393b31',136,410);
  plaque(o,id,0,.835,3.251,.548,.173,1.28);
  for(let s of [-1,1])plaque(o,id,s*1.341,1.641,.564,.862,.238,1.32,s*PI/2);
 }else if(kind===2){
  for(let s of [-1,1])plaque(o,sign('EVAKUACE   +','#cccabb','#4b312a',124,708),s*1.112,1.312,-.983,2.28,.3,1.11,s*PI/2);
 }
}
function barrier(x,z,angle=0,len=3.1){
 placed('Quarantine',x,0,z,angle,[len/3.1,1,1]);block(x,z,len,.69,.98,angle)
}
function barricade(x,z,angle=0,len=10){
 for(let i of [-1,1])placed('Perimeter',x+cos(angle)*len*.25*i,0,z-sin(angle)*len*.25*i,angle,[len/20.9,1,1]);
 block(x,z,len,.74,1.97,angle)
}
let heap=0;
function rubble(x,z,r,count,h=1){
 placed('Collapse.'+heap++%3,x,.0,z,rr(-1,1),[r*.37,h,.372*r]);
 shadowAt(x,z,r*1.28,r*1.21,.86)
}
function district(){
 let N=0;for(let side of [-1,1]){
  for(let [a,l] of [[-53,12.5],[-40.5,12.5],[-12,14],[2,12],[14,14]]){
   building(side*11,a+l/2,l,-side*PI/2,ri(3,5),[0,2,4,6,8].includes(N),storeNames[N++])
  }
  for(let z of [-28,-12])for(let i=0;i<3;i++)building(side*(17+i*12),z,12,z===-28?0:PI,ri(2,5),i%2===0,pick(storeNames),i<2)
  building(side*18,-53,15,0,5,true,'',false);building(side*7.5,29,15,PI,5,side===1,pick(storeNames))
  building(side*44,-20,16,-side*PI/2,5,true,'',false);
 }
 clockTower(.74,-56.8);roadFurniture();
 vehicle(-4.65,1.33,.446,0,true);blaze(-4.22,1.56,2.47,4.04);
 vehicle(5.23,1.72,-.27,1);lamp(3.27,.924,4.701,1.24);lamp(5.359,.924,5.293,1.34);
 vehicle(-5.62,-16.74,2.12,2);vehicle(3.69,-24.3,-.71,0,true);blaze(3.31,1.44,-23.75,4.67);
 vehicle(-3.77,-38,.46,1);vehicle(3.59,20.67,-1.18,2,true);blaze(3.3,1.93,21.08,3.72);
 vehicle(-20.82,-17,-1.68,1);vehicle(23,-22,1.36,2,true);blaze(23.78,1.68,-21.92,4.24);vehicle(37.1,-15.44,.95,0);vehicle(-33,-24,.5,0,true);blaze(-32,1.17,-23,4.84);
 blaze(-10.6,9.63,-5.4,3.44);blaze(9.7,1.25,-33,3.89);blaze(-5.86,.72,17.8,2.4);
 for(let v of [[-5.5,6.43,-.38,3.57],[6.61,7.72,.72,2.58],[-5.85,-8.22,.36],[2.86,-12.97,.78],[.41,-30,-.26],[7.36,-38,.31],[-4.52,15.78,-.6],[-8.84,10,.46],[14,-22,2],[-14,-24,1.13],[31,-17,.55],[-27,-18,.15]])barrier(...v);
 for(let v of [[0,26,0,21],[0,-49,0,21],[-41,-20,PI/2,15.9],[41,-20,PI/2,15.9]])barricade(...v);
 for(let v of [[-8.2,2.1,3.5,86,1.52],[8.12,-1,3.4,84,1.34],[-5.1,7.35,2.2,42,.75],[6.4,8.1,2,57,.69],[-9.4,-7.74,3,97,1.3],[7.6,-31.78,3.5,88,1.51],[-4,-16,2.27,29],[2.3,-24,2,40],[-7.4,18,3.38,69],[17,-26,3.1,54],[-17.3,-13.76,3,75],[3,-46,4.5,126,1.4]])rubble(...v);
 for(let [x,z] of [[-6,4.4],[6.6,-6.3],[-6,-7.03],[9.42,3.8],[-8,-32.4],[1.8,21.5],[15,-14.9],[-19,-25.4]]){
  placed('Drum',x,0,z,rr(-3,3));block(x,z,.6,.6,1)
 }
 weatheredQuarter();buildRoad();
 while(fires.length<8)blaze(0,-20,0,0);while(lights.length<12)lamp(0,-20,0,0);
 U.lamps.value=lights;U.flames.value=fires.slice(0,8);
}


function weatheredQuarter(){
 const old=seed;seed=18092001;
 function propaganda(kind){
  let c=canvas(384,512),red='#862e1a';c.fillStyle=pick(['#aaa188','#b1a88f','#b9a783','#836959']);c.fillRect(0,0,384,512);
  c.lineWidth=11;c.strokeStyle='#2c2d26';c.strokeRect(7,7,371,499);
  c.fillStyle=red;c.fillRect(18,18,348,84);c.fillStyle='#dcc99d';c.textAlign='center';c.font='bold 47px Arial';c.fillText(kind?'KARANTÉNA':'POZOR',192,77,315);
  c.strokeStyle='#37332b';c.lineWidth=15;c.beginPath();c.moveTo(192,136);c.lineTo(78,304);c.lineTo(307,304);c.closePath();c.stroke();
  c.fillStyle='#37332b';c.font='bold 128px Arial';c.fillText('!',192,287);
  c.font='bold 34px Arial';c.fillText('ZÁKAZ VSTUPU',192,368,311);
  for(let j=0;j<8;j++){c.fillRect(38,399+j*10,rr(143,305),ri(3,6))}
  lines(c,437,384,512);c.globalCompositeOperation='destination-out';
  for(let i=0;i<93;i++)c.fillRect(rr(0,395),rr(0,515),rr(1,19),rr(1,12));
  return c
 }
 for(let [x,z,ry] of [[-10.22,6,1.57],[-10.23,-6,1.57],[10.26,-1.6,-1.57],[10.21,-8,-1.57],[10.28,13.45,-1.57],[-10.2,15.59,1.57],[10.17,-35,-1.57],[-10.25,-40,1.57],[16,-27.3,0],[-27,-27.29,0],[-33,-12.69,PI],[23.7,-12.7,PI]]){
  let g=placed('Notice',x,0,z,ry);plaque(g,propaganda(rnd()<.56),0,1.71,-.037,.697,1.074,1.14)
 }
 for(let [x,z] of [[-7.1,-8.55],[8.73,7.3],[8.74,-36.65],[-6.81,-42.3],[-31,-25.65],[28,-15.42]]){
  placed('Sandbags',x,0,z)
  block(x,z,.575,3.94,.8)
 }
 const d=groundInk;
 for(let j=0;j<157;j++){
  let x=rr(-8.2,8.2),z=rr(-50,24);
  if(j%4===0){x=rr(-39,39);z=rr(-27,-13)}
  d.save();d.translate(x,z);d.rotate(rr(0,6));d.scale(rr(.023,.076),rr(.02,.068));
  d.strokeStyle='#211f1de1';crack(d,0,0,0,ri(7,23),rr(.91,2.29),2);d.restore()
 }
 for(let [x,z] of [[-1.57,4.7],[2.21,8.4],[3.62,-3.18],[-.71,-9.34],[-3.38,-25],[2.2,17.45],[11,-19.41]]){
  for(let k=0;k<68;k++){
   let t=rr(0,TAU),r=rr(0,1);let w=rr(.01,.28)*(1-r);
   d.beginPath();d.fillStyle=pick(['#492019c3','#380e0bb0','#311610a1']);d.ellipse(x+cos(t)*r*.64,z+sin(t)*r*1.11,w,w*.73,t,0,TAU);d.fill()
  }
 }
 seed=old
}

