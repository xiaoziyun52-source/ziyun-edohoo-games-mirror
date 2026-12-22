function surface(w,h) {
  const el=document.createElement('canvas')
  el.width=w; el.height=h
  const ctx=el.getContext('2d')
  function rect(x,y,a,b,c){ctx.fillStyle=c;ctx.fillRect(x,y,a,b)}
  function sprite(x,y,rows,palette){
    rows.forEach((row,j)=>[...row].forEach((v,i)=>{
      if(palette[v])rect(i+x,j+y,1,1,palette[v])
    }))
  }
  return {el,rect,sprite,ctx}
}

export function logo(){
  const {el,rect}=surface(120,34)
  const letters=[
    ['1111111111','1111111111','1111111111','...1111...','...1111...','...1111...','...1111...','...1111...','...1111...','...1111...','...1111...'],
    ['111111111.','1111111111','111....111','111....111','111....111','111111111.','11111111..','111..1111.','111...1111','111....111','111....111'],
    ['111....111','111....111','111....111','111....111','111....111','111....111','111....111','111....111','111....111','.11111111.','..111111..'],
    ['..1111111.','.111111111','111....111','111....111','111.......','111.......','111.......','111....111','111....111','.111111111','..1111111.'],
    ['..111111..','.11111111.','111....111','111....111','111....111','111....111','111....111','111....111','111....111','.11111111.','..111111..']
  ]
  const pixels=[]
  letters.forEach((letter,k)=>letter.forEach((row,j)=>[...row].forEach((v,i)=>{
    if(v==='1')pixels.push([6+k*22+2*i,4+2*j])
  })))
  const layer=(dy,pad,c)=>pixels.forEach(([x,y])=>rect(x-pad,y+dy-pad,2+pad*2,2+pad*2,c))
  layer(4,3,'#100d31');layer(0,3,'#100d31');layer(0,2,'#ff9572')
  layer(3,1,'#170d30');layer(1,1,'#170d30');layer(0,1,'#170d30');layer(3,0,'#af2441');layer(2,0,'#ed422c');layer(1,0,'#ff6927')
  const shades=['#fffab2','#fff172','#ffe358','#ffdc42','#ffcd33','#ffbf24','#ffab19','#ff9921','#ff8d21','#ff8023','#ff702b']
  for(const [x,y] of pixels){
    rect(x,y,2,2,shades[(y-4)/2])
    if(!pixels.some(([a,b])=>a===x&&b===y-2))rect(x,y,2,1,'#fffaba')
    if(!pixels.some(([a,b])=>a===x-2&&b===y))rect(x,y,1,2,'#ffea72')
  }
  el.setAttribute('aria-label','Truco')
  return el
}

const digits=[
 ['01110','11011','11011','11011','11011','11011','01110'],
 ['00110','01110','00110','00110','00110','00110','01111'],
 ['11110','00011','00011','01110','11000','11000','11111'],
 ['11110','00011','00011','01110','00011','00011','11110'],
 ['11011','11011','11011','11111','00011','00011','00011'],
 ['11111','11000','11000','11110','00011','00011','11110'],
 ['01110','11000','11000','11110','11011','11011','01110'],
 ['11111','00011','00110','00110','01100','01100','01100'],
 ['01110','11011','11011','01110','11011','11011','01110'],
 ['01110','11011','11011','01111','00011','00011','01110']
]
const symbols={
  oro:['....kkkkk....','..kkkyyykkk..','.kkyyyyyyykk.','.kyyrrrrryok.','kyyrrooorrook','kyyroyyyorook','kyyroywyorook','kyyroyyyorook','koyrrooorrook','.koyrrrrryok.','.kkoyyyyyokk.','..kkkoookkk..','....kkkkk....'],
  basto:['..kkk..','.kgmgk.','kgmggdk','kmgggdk','kmgggdk','.kggdk.','kgmgddk','kmgggdk','.kggdk.','..kdk..','..kok..','..kyk..','..kkk..'],
  espada:['...k...','..kwk..','..kwbk.','..kwbk.','..kwbk.','..kwbk.','..kwbk.','..kwbk.','k.kkk.k','kyyyyyk','.kkrkk.','..krk..','..kyk..'],
  copa:['kkkkkkkkk','kyywyyook','kyyyyyyok','.kyyyyok.','.koyyyok.','..krrrk..','...kyk...','..koyok..','...kyk...','..kyyok..','.kyyyyok.','kkkkkkkkk']
}
const pal={k:'#26193b',m:'#a5ed59',g:'#39ad57',d:'#087061',y:'#ffce29',o:'#ed8023',w:'#fffef4',b:'#5391cc',r:'#db3532',s:'#a5dcf0',p:'#772d65'}
function sword(draw){
  const rows=['..........k..........','.........kwk.........','.........kwk.........','........kwwbk........','........kwsbk........','.......kwwsbbk.......',
    ...Array(28).fill('.......kwssbbk.......'),
    '.......kwwsbbk.......','.......kwwsbbk.......','kk.....kwwsbbk.....kk','kyk....kkkkkkk....kyk','kyykkkkkyyyyykkkkkyyk','koyyyyyyorrroyyyyyyok','.kooooyyrwywryyooook.','..kkkkoyorrrorokkkk..','......kkoyyyokk......','........kkkkk........','........krrpk........','........kyyok........','........krrpk........','........krrpk........','........kyyok........','........krrpk........','........krrpk........','........kyyok........','........krrpk........','........kkkkk........','.......kyyyyok.......','.......kywyyok.......','.......koyyyok.......','........kkkkk........']
  draw(0,0,rows,pal)
}
function club(draw){
  draw(0,0,['....kkkkkk....','...kmmggggk...','..kmmgggggdk..','.kmmggddgggdk.','kmmgggggggggdk','kmgggggmggggdk','kmggggmmgggddk','kmgggggggggddk','.kgggggdggddk.','.kmmggggggddk.','..kmgggggddk..','..kgggdggddk..','.kgggdgggggdk.','.kmgggggggddk.','..kmgggggddk..','..kmmggggddk..','...kmgggddk...','...kmgggddk...','....kggddk....','....kggddk....','....kggddk....','....kyyyok....','....krrrpk....','....kyyyok....','....kkkkkk....'],pal)
}
export function card(c) {
  const {el,rect,sprite,ctx}=surface(60,92)
  const ink=pal.k,cream='#fff3cc'
  function frame(p,col){
    rect(p+2,p,56-2*p,92-2*p,col);rect(p,p+2,60-2*p,88-2*p,col)
    rect(p+1,p+1,58-2*p,90-2*p,col)
  }
  frame(0,'#110d2e');frame(2,'#ca8761');rect(2,4,56,83,cream);rect(4,2,52,87,cream)
  frame(5,c?'#bd7843':'#3959ab');frame(6,c?cream:'#182655')
  if(!c){
    for(let x=9;x<=50;x++)for(let y=9;y<=82;y++)
      if((x+y)%8===0||(x-y)%8===0)rect(x,y,1,1,'#697ed2')
    sprite(24,39,symbols.oro,pal)
    return el
  }
  const {n,suit}=c
  const color={oro:'#c24218',espada:'#1b3980',basto:'#12683b',copa:'#b12339'}[suit]
  function corner(){
    rect(4,4,n>9?12:9,13,cream)
    const nums=String(n)
    for(let j=0;j<nums.length;j++)sprite(5+j*6,6,digits[nums[j]],{1:color})
    rect(5,14,5,1,color)
  }
  corner()
  ctx.save();ctx.translate(60,92);ctx.rotate(Math.PI);corner();ctx.restore()
  function stamp(x,y,w,h,draw,angle=0){
    ctx.save()
    ctx.translate(x,y);ctx.rotate(angle)
    ctx.scale(w,h)
    draw()
    ctx.restore()
  }
  function pip(x,y,scale=1,rotation=0) {
    const data=symbols[suit]
    stamp(x,y,scale,scale,()=>sprite(-Math.floor(data[0].length/2),-6,data,pal),rotation)
  }
  if(n===1 && suit==='espada') {
    stamp(16,10,1.35,1.25,()=>sword(sprite))
  } else if(n<=3 && suit==='basto'){
    const positions=n===3?[15,30,45]:n===2?[20,40]:[30]
    positions.forEach((x,i)=>stamp(x,i%2?50:43,n===1?1.8:1,2,()=>club((a,b,rows,p)=>sprite(a-7,b-12,rows,p)),i%2?Math.PI:0))
  } else if(n>9) {
    const face=[
      n===12?'kyk..kyk..kyk':n===11?'....kkk......':'...kkkkkk....',
      n===12?'kyykkkykkkyyk':n===11?'...krrrkk....':'..krrrrrrkk..',
      n===12?'kyyyryyyryyyk':n===11?'..ksssssbk...':'.krrrrrrrppk.',
      '.kkkkkkkkkkk.','.kookyyyyokk.','.kookkkokkkk.','.kooywkyywk..','..koyyyyyyyk.','..koyyyoyyk..','..kkoyrrryk..','...kkoyyyk...','..kbbkkkkbbk.','.kbbbyyybbbbk','krrbbbybbbrpk','krrbbbybbbrpk','krpbbbybbbrpk','kykbbbybbbkok','kokyyyyyyykok','kkkbbbybbbkkk']
    stamp(17,21,2,2,()=>sprite(0,0,face,pal))
    pip(30,70)
    pip(44,15,.94)
  } else if(n===1) pip(30,46,2.6)
  else if(n<=3) {
    for(let j=0;j<n;j++)pip(30,46+(j-(n-1)/2)*23,1.5)
  } else {
    const pairs=Math.floor(n/2)
    for(let j=0;j<pairs;j++)for(const x of [15,45])pip(x,21+j*50/(pairs-1),1.07,j>pairs/2?Math.PI:0)
    if(n%2)pip(30,46,1.03)
  }
  el.setAttribute('aria-label',n+' de '+suit)
  return el
}

export const icons={
  sound:['................','.......w........','......ww...w....','.....www....w...','....wwww..w..w..','.wwwwwww...w.w..','.wwwwwww...w..w.','.wwwwwww...w..w.','.wwwwwww...w..w.','.wwwwwww...w..w.','.wwwwwww..w..w..','....wwww.....w..','.....www....w...','......ww...w....','.......w........'],
  mute:['................','.......w........','......ww........','.....www........','....wwww........','.wwwwwww..w...w.','.wwwwwww...w.w..','.wwwwwww....w...','.wwwwwww...w.w..','.wwwwwww..w...w.','.wwwwwww........','....wwww........','.....www........','......ww........','.......w........'],
  settings:['......wwww......','......wwww......','..ww.wwwwww.ww..','.wwwwwwwwwwwwww.','..wwwwwwwwwwww..','..wwww....wwww..','wwwww......wwwww','wwwww......wwwww','wwwww......wwwww','wwwww......wwwww','..wwww....wwww..','..wwwwwwwwwwww..','.wwwwwwwwwwwwww.','..ww.wwwwww.ww..','......wwww......','......wwww......'],
  book:['................','................','.wwwww....wwwww.','ww...ww..ww...ww','w.....wwww.....w','w.....wwww.....w','w.....wwww.....w','w.....wwww.....w','w.....wwww.....w','w.....wwww.....w','w.....wwww.....w','wwww..wwww..wwww','...wwwwwwwwww...','......wwww......'],
  joystick:['......rrrr......','.....rwwrrr.....','.....rwrrrr.....','.....rrrrrp.....','.....rrrrrp.....','......pppp......','.......ss.......','.......ss.......','..yy...ss.......','..yy...ss.......','.bbbbbbbbbbbbbb.','bssssssssssssssb','bbbbbbbbbbbbbbbb','bbbbbbbbbbbbbbbb','pppppppppppppppp','..pp........pp..'],
  back:['................','......ww........','.....ww.........','....ww..........','...ww...........','..ww............','.wwwwwwwwwwwwww.','.wwwwwwwwwwwwww.','..ww............','...ww...........','....ww..........','.....ww.........','......ww........']
}
export function icon(type){
  const {el,sprite}=surface(16,16)
  sprite(0,0,icons[type],{...pal,r:'#ff6655',b:'#7460dc',p:'#b33270',s:'#89e8ff'})
  el.setAttribute('aria-hidden','true')
  return el
}
