import {actions,actor,bot,deal,envido,env,envPoints,play,truco} from './truco.js'
import {icon,card,logo} from './art.js'
import {landscape} from './sky.js'

const $=id=>document.getElementById(id)
const modal=$('modal')
const read=(key,def)=>{try{return JSON.parse(localStorage.getItem('pampa:'+key))??def}catch{return def}}
function save(key,value){try{localStorage.setItem('pampa:'+key,JSON.stringify(value))}catch{}}
let g=read('game',null), target=read('target',15), sound=read('sound',true), timer, audio
let active=false, announcement=''
let demo=false, paused=false, savedGame
function names(text){
  return demo ? text.replaceAll('CPU','Luna').replaceAll('Vos','Sol').replace('Ganaste la baza','Baza para Sol') : text
}
function beep(notes){
  if(!sound || !window.AudioContext)return
  try{
    audio??=new AudioContext()
    if(audio.state==='suspended')audio.resume()
    notes.forEach((f,i)=>{
      const at=audio.currentTime+i*.09
      const osc=audio.createOscillator(),gain=audio.createGain()
      osc.type='square';osc.frequency.value=f
      gain.gain.setValueAtTime(.036,at)
      gain.gain.exponentialRampToValueAtTime(.001,at+.12)
      osc.connect(gain);gain.connect(audio.destination)
      osc.start(at);osc.stop(at+.125)
    })
  }catch{}
}
function soundButton(){
  $('sound').replaceChildren(icon(sound?'sound':'mute'))
  $('sound').title=sound?'Silenciar':'Activar sonido'
  $('sound').setAttribute('aria-label',$('sound').title)
}
$('sound').onclick=()=>{sound=!sound;save('sound',sound);soundButton();beep([523,784])}
soundButton()
$('brand').prepend(icon('joystick'))
$('leave').append(icon('back'))
$('settings').append(icon('settings'))
$('logo').append(logo())
$('fan').append(card({n:7,suit:'oro'}),card({n:3,suit:'basto'}),card({n:1,suit:'espada'}))
landscape($('sky'))
window.addEventListener('resize',()=>landscape($('sky')))

function button(label,handler,style=''){
  const b=document.createElement('button')
  b.textContent=label;b.onclick=handler;b.className='action '+style
  return b
}
function dialog(title,content){
  modal.querySelector('h2').textContent=title
  $('body').replaceChildren()
  if(typeof content==='string')$('body').innerHTML=content
  else $('body').append(...content)
  if(!modal.open)modal.showModal()
  modal.scrollTop=0
}
modal.addEventListener('close',schedule)
modal.onclick=e=>{if(e.target===modal){
  const r=modal.getBoundingClientRect()
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom) modal.close()
}}
for(const b of document.querySelectorAll('.help')){
  b.prepend(icon('book'))
  b.onclick=()=>{
  dialog('Cómo jugar',`
  <p>Jugás contra la CPU a 15 o 30 puntos, sin flor. Elegí la duración en el engranaje. El que es mano empieza y gana los empates del envido.</p>
  <h3>Jugá una carta</h3>
  <p>Tocá una carta o usá las teclas 1, 2 y 3 de izquierda a derecha. La más fuerte gana la baza y sale en la siguiente. Ganá dos de tres para llevarte la mano.</p>
  <h3>De mayor a menor</h3>
  <div id="ranking" aria-label="Las cuatro más fuertes"></div>
  <p>1 de espada → 1 de basto → 7 de espada → 7 de oro → 3 → 2 → otros anchos (1) → 12 → 11 → 10 → otros 7 → 6 → 5 → 4.</p>
  <p>Si empatan, es parda. Si hay una parda, gana quien se llevó la primera baza no empatada. Con tres pardas gana el mano.</p>
  <h3>Truco</h3>
  <p>La mano vale 1 punto. Si se acepta, el truco la lleva a 2, el retruco a 3 y el vale cuatro a 4. Si decís «No quiero», el rival cobra el valor anterior. Subir implica aceptar la apuesta previa.</p>
  <h3>Envido</h3>
  <p>Antes de jugar tu primera carta podés cantar envido, incluso si te cantaron truco. Sumá las dos más altas del mismo palo y 20. Las figuras valen 0. Con tres palos distintos vale tu carta más alta para el envido.</p>
  <p>Envido suma 2, real envido suma 3. Se puede cantar dos veces envido. La falta envido reemplaza la suma por lo que le falta al puntero para 15 si ambos están en malas, o para 30 si ya están en buenas. Si se rechaza, se cobra lo anterior o 1 si era el primer canto.</p>
  <h3>Irse al mazo</h3>
  <p>Entregás los puntos de la mano. Si todavía no tiraste y no se jugó el envido ni se aceptó el truco, entregás otro punto por el envido.</p>
  <p>La flecha guarda la partida y vuelve al inicio. Desde el engranaje podés empezar otra.</p>`)
  $('ranking').append(...[[1,'espada'],[1,'basto'],[7,'espada'],[7,'oro']].map(([n,suit])=>card({n,suit})))
  }
}
$('settings').onclick=()=>{
  function settings(){
    const p=document.createElement('p')
    p.textContent='Puntos para ganar'+(g?' la próxima partida':'')
    const items=[p,...[15,30].map(n=>button(n+' pts',()=>{target=n;save('target',n);settings()},target===n?'':'alt'))]
    if(g&&!demo){
      const info=document.createElement('p')
      info.textContent='Partida actual a '+g.target+' puntos'
      items.push(info,button('Nueva partida',()=>dialog('¿Empezar de nuevo?',[
        'Se pierde la partida guardada.',document.createElement('br'),
        button('Cancelar',()=>modal.close(),'alt'),button('Empezar',()=>{modal.close();start(true)})
      ]),'gold'))
    }
    if(!active){
      const desc=document.createElement('p')
      desc.textContent='Mirá una partida automática entre Sol y Luna sin perder la tuya.'
      items.push(desc,button('Ver jugar',()=>{
        modal.close()
        savedGame=g
        demo=true
        start(true)
      },'gold'))
    }
    dialog('Configuración',items)
  }
  settings()
}
$('history').onclick=()=>dialog('Mano '+g.number,g.log.map(t=>{
  const p=document.createElement('div');p.textContent=names(t);return p
}).concat(g.log.length?[]:['Todavía no hubo jugadas.']))
function home(){
  active=false;clearTimeout(timer)
  if(demo){g=savedGame;demo=false;paused=false;announcement=''}
  $('brand').hidden=$('home').hidden=false
  $('leave').hidden=$('game').hidden=true
  $('start').lastChild.nodeValue=g&&!g.over?'SEGUIR':'JUGAR'
  document.body.classList.remove('playing')
}
function start(fresh=false){
  if(fresh||!g||g.over){g=deal(target);announcement=''}
  active=true
  $('brand').hidden=$('home').hidden=true
  $('leave').hidden=$('game').hidden=false
  document.body.classList.add('playing')
  beep([330,494,659]);render()
}
$('start').onclick=()=>start()
$('leave').onclick=home
home()
function schedule(){
  clearTimeout(timer)
  if(!active||modal.open||paused||g.over)return
  if(demo){
    timer=setTimeout(()=>g.end?nextHand():move(bot(g)),g.end?3000:1800)
    return
  }
  if(g.end||actor(g)!==1)return
  timer=setTimeout(()=>move(bot(g)),g.notice||announcement?1650:900)
}
function move(a){
  const cpu=actor(g)
  const slot = g.played[cpu].length
  play(g,a)
  announcement=demo?g.log.at(-1):cpu&&typeof a==='string'?'CPU · '+a:''
  beep(g.end?(g.score[0]===g.target?[392,523,659,784,1047]:[523,440,330]):typeof a==='number'?[196,294]:[523,659])
  render()
  if(typeof a==='number') {
    const tile=document.querySelectorAll('.slot')[slot].querySelector(cpu?'.top':'.bottom')
    tile.classList.add('thrown')
  }
}
function nextHand(){
  g=g.over?deal(target):deal(g.target,g)
  announcement='';beep([330,494,659]);render()
}
function render(){
  if(!demo)save('game',g)
  const myTurn=!demo&&!g.end&&!actor(g), bet=g.pending
  $('score').innerHTML=`<span>${demo?'SOL':'VOS'} <strong>${g.score[0]}</strong></span><small>MANO ${g.number}<br>A ${g.target}</small><span><strong>${g.score[1]}</strong> ${demo?'LUNA':'CPU'}</span>`
  $('points').textContent=demo?'DEMO':'Tu envido · '+envido(g.hands[0])
  $('cpu').replaceChildren()
  $('mine').replaceChildren()
  for(let i=0;i<3;i++){
    if(!g.played[1].includes(i))$('cpu').append(card(g.end||demo?g.hands[1][i]:null))
    if(!g.played[0].includes(i)){
      const c=g.hands[0][i],b=document.createElement('button')
      b.append(card(c));b.disabled=!myTurn||!!bet
      b.title=c.n+' de '+c.suit
      b.setAttribute('aria-label','Jugar '+b.title)
      b.onclick=()=>move(i)
      $('mine').append(b)
    }
  }
  $('table').innerHTML=`<span>${names(g.mano?'CPU':'Vos')} de mano</span><span>Vale ${g.stake}</span>`
  for(let i=0;i<3;i++){
    const slot=document.createElement('div')
    slot.className='slot'
    for(const p of [1,0]){
      const index=g.played[p][i]
      if(index!=null){
        const tile=card(g.hands[p][index])
        tile.className=(p?'top':'bottom')+(g.results[i]===1-p?' lost':'')
        slot.append(tile)
      }
    }
    if(g.results[i]!=null){
      const result=document.createElement('b')
      result.textContent=names(['Parda','Vos','CPU'][g.results[i]+1])
      slot.append(result)
    }
    $('table').append(slot)
  }
  let line=g.notice||announcement
  const controls=$('actions')
  controls.replaceChildren()
  if(g.end && !$('mine').children.length){
    const summary=document.createElement('div')
    summary.className='summary'
    summary.textContent=g.over?'FIN DE PARTIDA':'FIN DE MANO'
    const detail=document.createElement('p')
    detail.textContent=names(g.log.filter(msg=>msg.includes(' +')).join('  /  '))
    summary.append(detail)
    $('mine').append(summary)
    if(!g.over)line=names(g.notice.split(' · ')[1] || g.notice)
  }
  if(g.over){
    line=(demo?'Ganó '+(g.score[0]===g.target?'Sol':'Luna'):g.score[0]===g.target?'¡Ganaste!':'Ganó la CPU')+' · '+g.score.join(' a ')
    controls.append(button(demo?'Otra demo':'Revancha',nextHand))
  }else if(demo){
    line=names(line||((actor(g)?'Luna':'Sol')+' de mano'))
    controls.append(button(paused?'Continuar':'Pausa',()=>{paused=!paused;render()}),button('Salir',home,'alt'))
  }else if(g.end){
    controls.append(button('Siguiente mano',nextHand))
  }else if(myTurn){
    if(bet){
      const call=bet.kind==='env'?g.bids.at(-1):truco[g.stake+1]
      line=(g.notice?g.notice+' / ':'')+'CPU · '+call+' ('+(bet.kind==='env'?envPoints(g):g.stake+1)+' pts)'
    }else line=(line?line+' · ':'')+'Tu turno'
    const choices=actions(g)
    // Mantener juntas las tres respuestas al truco antes de ofrecer envido.
    if(bet&&choices.includes('Retruco'))choices.splice(2,0,choices.pop())
    for(const a of choices){
      if(typeof a==='number')continue
      const style=a==='Mazo'||a==='No quiero'?'alt':env.includes(a)?'blue':a==='Quiero'?'':'gold'
      controls.append(button(a,()=>move(a),style))
    }
  }else line=line||(bet?'Cantaste '+(bet.kind==='env'?g.bids.at(-1):truco[g.stake+1]):'CPU pensando…')
  $('status').textContent=line
  schedule()
}
document.addEventListener('keydown',e=>{
  if(modal.open||e.repeat||e.altKey||e.metaKey||e.ctrlKey)return
  if(active&&/^[123]$/.test(e.key))$('mine').children[Number(e.key)-1]?.click()
})
if('serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js')
