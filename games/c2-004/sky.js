// Paisaje por capas en una cuadrícula de píxeles, también en formato vertical.
export function landscape(canvas) {
  const aspect=innerWidth/innerHeight
  const H=canvas.height=Math.round(Math.max(248,Math.min(380,innerHeight/2.5)))
  const W=canvas.width=Math.round(H*aspect)
  const ctx=canvas.getContext('2d'), horizon=Math.round(.69*H)
  const mobile=aspect<.92
  let seed=12340
  const rand=()=> (seed=seed*16807%2147483647)/2147483647
  const pick=a=>a[Math.floor(rand()*a.length)]
  const box=(x,y,w,h,c)=>{ctx.fillStyle=c;ctx.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))}
  function line(x,y,u,v,c,size=1){
    const n=Math.ceil(Math.max(Math.abs(u-x),Math.abs(v-y)))||1
    for(let i=0;i<=n;i++) box(x+(u-x)*i/n,y+(v-y)*i/n,size,size,c)
  }
  function oval(x,y,w,h,c) {
    for(let j=-Math.floor(h);j<=h;j++){
      const d=Math.round(w*Math.sqrt(1-(j/h)**2))
      box(x-d,y+j,2*d+1,1,c)
    }
  }
  const sky=ctx.createLinearGradient(0,0,0,horizon)
  ;['#100d39','#23175a','#42227d','#763899','#cb5199','#ff716f','#ffb650'].forEach((c,i)=>sky.addColorStop(i/6,c))
  box(0,0,W,H,sky)
  for(let i=0;i<W*.42;i++){
    const x=rand()*W,y=rand()*horizon*.73,c=pick(['#ffffff88','#fcb8d1','#9980df','#ffffff44'])
    box(x,y,1,1,c)
    if(i%17===0){line(x-1,y,x+1,y,c);line(x,y-1,x,y+1,c);box(x,y,1,1,'white')}
  }
  const sx=W*(mobile?.13:.212),sy=horizon-H*.117,rad=H*(mobile?.062:.083)
  const glow=ctx.createRadialGradient(sx,sy,rad*.4,sx,sy,rad*3.7)
  glow.addColorStop(0,'#ffc958ac');glow.addColorStop(1,'#ff665000')
  box(0,0,W,H,glow)
  for(let i=-Math.floor(rad);i<=rad;i++){
    const d=Math.round(Math.sqrt(rad*rad-i*i))
    if(i>0 && i%5===0)continue
    box(sx-d,sy+i,d*2,1,i<0?'#fff6a5':'#ffdd73')
  }
  function cloud(x,y,w,h,base,edge) {
    const heights=Array.from({length:Math.floor(w)},()=>0)
    for(let i=0;i<18;i++){
      const cx=rand()*w,r=(.06+rand()*.24)*w,ry=h*rand()*Math.sin(Math.PI*cx/w)
      heights.forEach((v,j)=>{if(Math.abs(cx-j)<r) heights[j]=Math.max(v,Math.floor(ry*Math.sqrt(1-((cx-j)/r)**2)))})
    }
    heights.forEach((v,j)=>{
      box(x+j,y-v,1,v+1,edge)
      if(v>1)box(x+j,y-v,1,v-1,base)
    })
    for(let i=0;i<9;i++)box(x+w*rand()-w*.13,y+rand()*4,w*rand()*.3,1,edge)
  }
  for(let i=0;i<22;i++){
    const y=H*(.28+rand()*.34)
    const x=rand()*W-W*.1,w=W*(.05+rand()*.22)
    cloud(x,(y>sy-rad && y<sy+rad && x<sx+rad && x+w>sx-rad)?sy+rad*.7:y,w,rand()*H*.048,y<H*.45?'#8c45ad':'#e55791',y<H*.45?'#cd61ba':'#ff957f')
  }
  cloud(-W*.05,H*.411,W*.29,H*.08,'#a346a5','#ef6bb0')
  cloud(W*.76,H*.33,W*.31,H*.083,'#723b9f','#c359b5')
  const ink='#100d2c',dark='#221447'
  for(const [dy,scale,color] of [[-5,11,'#c25177'],[0,8,'#8e3776'],[3,4,'#562460'],[6,2,dark]]){
    let noise=0
    for(let x=0;x<W;x++){
      noise=noise*.94+(rand()-.5)*scale*.16
      const y=horizon+dy+scale*(Math.sin(x/32+dy)+.45*Math.cos(x/14)+.2*Math.sin(x/6))+noise
      box(x,y,1,H-y,color)
      if(scale===4 && rand()<.24)oval(x,y,rand()*3,1+rand()*3,color)
    }
  }
  // Reflejos del último sol sobre el pastizal.
  for(let i=0;i<W*2;i++){
    const x=rand()*W, d=rand()**2*H*.16
    box(x,horizon+8+d,rand()*14,1,Math.abs(x-sx)<rand()*W*.23 && d<12?pick(['#ed6369','#a13a67','#fb9665']):pick(['#482055','#31174f','#69295d']))
  }
  function mill(x,y,s){
    function l(a,b,d,e,w=1){line(x+a*s,y+b*s,x+d*s,y+e*s,ink,w)}
    for(let k of [-1,1]){
      l(2*k,0,9*k,63,2)
      l(0,0,k*2,61)
      for(let j=10;j<=50;j+=10)l(k*(2+j*.1),j,-k*(3+j*.1),j+10)
    }
    l(-5,15,6,15,2);l(0,1,-29,5);l(0,0,-29,-3)
    for(let i=0;i<10;i++)l(-30+i,-4+i*.3,-30+i,6-i*.2)
    const blades=mobile?10:16
    for(let i=0;i<blades;i++){
      const a=i*2*Math.PI/blades
      const ray=(r,t)=>[Math.cos(t)*r,Math.sin(t)*r]
      if(i%2===0)l(0,0,...ray(19,a))
      for(let r=8;r<=20;r+=.48)l(...ray(r,a),...ray(r,a+.21))
      l(...ray(17,a),...ray(17,a+2*Math.PI/blades))
    }
    oval(x,y,3,3,ink)
  }
  mill(W*(mobile?.072:.102),horizon-H*(mobile?.128:.19),H/(mobile?444:290))
  function tree(x,y,s) {
    for(let i=0;i<10*s;i++){
      line(x+i,y,x+i-4*s,y-23*s,ink,2)
      line(x+i-4*s,y-22*s,x+i+rand()*40*s-20*s,y-37*s,ink,2)
    }
    for(let i=0;i<22;i++){
      const a=i*.71,d=rand()*30*s,xx=x+Math.cos(a)*d*1.35,yy=y-43*s+Math.sin(a)*d*.56
      for(let k=0;k<37;k++){
        const u=xx+(rand()-.5)*28*s,v=yy+(rand()-.5)*14*s
        oval(u,v,rand()*7*s,1+rand()*5*s,k<6?'#5a245d':k<13?'#32164d':ink)
      }
    }
  }
  tree(W*.78,horizon+6,H/1080)
  tree(W*(mobile?1:.907),horizon+11,H/(mobile?480:292))
  for(let i=0;i<6;i++){
    const x=W*(.72+i*.021),y=H*(.48+rand()*.053)
    line(x-2,y-1,x,y+1,dark);line(x,y+1,x+2,y-1,dark)
  }
  for(const side of [-1,1]){
    const edge=side===1?0:W
    const pos=t=>[edge+t*side*W*.37,H*(.692+t*.118)]
    for(let j=0;j<2;j++){
      const [x,y]=pos(0),[u,v]=pos(1)
      line(x,y+j*H*.067,u,v+j*H*.022,ink,3)
      line(x,y+j*H*.067-1,u,v+j*H*.022-1,'#a13c65')
    }
    for(let j=0;j<6;j++){
      const t=1-(1-j/6)**1.6,[x,y]=pos(t+.035),w=H*(.03-t*.02)
      box(x,y-w,w,H,ink);box(x,y-w,w,1,'#e4596e')
      box(x+(side===1?w-1:0),y-w,1,w*2,'#632459')
    }
  }
  for(let x=0;x<W;x++){
    const y=H*(.857-.075*Math.cos(x/W*2*Math.PI)+.009*Math.sin(x/15))
    box(x,y,1,H,ink)
    for(let j=0;j<3;j++)line(x,y,x+rand()*9-4,y-rand()**3*H*.065,ink)
  }
  for(let i=0;i<W*.15;i++){
    const x=rand()*W,y=H*(.78+rand()*.17)
    if(Math.abs(x-W/2)<W*.25)continue
    box(x,y,1,1,pick(['#ffae4b','#ec6873','#ec687366']))
  }
}
