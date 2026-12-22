// 0 = vos, 1 = rival. Una baza parda se representa con -1.
export const suits = ['espada', 'basto', 'oro', 'copa']
export const deck = suits.flatMap(suit => [1,2,3,4,5,6,7,10,11,12].map(n => {
  const special = { '1espada':14, '1basto':13, '7espada':12, '7oro':11 }
  return { n, suit, rank: special[n+suit] || [0,8,9,10,1,2,3,4,0,0,5,6,7][n] }
}))

export function envido(hand) {
  const value = c => c.n < 10 ? c.n : 0
  let best = Math.max(...hand.map(value))
  for (const a of hand) for (const b of hand)
    if (a !== b && a.suit === b.suit) best = Math.max(best, 20+value(a)+value(b))
  return best
}

export function winner(results, mano) {
  const [a,b,c] = results
  if (b == null) return null
  if (a === b && a !== -1) return a
  if (a !== b && (a === -1 || b === -1)) return Math.max(a,b)
  if (c == null) return null
  return c !== -1 ? c : a !== -1 ? a : mano
}

export const truco = ['', '', 'Truco', 'Retruco', 'Vale cuatro']
export const env = ['Envido', 'Real envido', 'Falta envido']
export function deal(target=15, previous=null, rng=Math.random) {
  const pack = [...deck]
  for (let i=39;i>0;i--) {
    const j = Math.floor(rng()*(i+1))
    ;[pack[i],pack[j]] = [pack[j],pack[i]]
  }
  const mano = previous ? 1-previous.mano : 0
  return {
    target, score:previous ? [...previous.score] : [0,0], number:(previous?.number||0)+1,
    mano, turn:mano, hands:[pack.slice(0,3),pack.slice(3,6)], played:[[],[]],
    results:[], stake:1, raiseBy:null, pending:null, bids:[], envDone:false,
    end:false, over:false, log:[], notice:''
  }
}
export function actor(g) { return g.pending?.to ?? g.turn }
export function envPoints(g,bids=g.bids) {
  if (bids.includes(env[2])) {
    const top = Math.max(...g.score)
    return (top<15 ? 15 : g.target)-top
  }
  return bids.reduce((sum,b) => sum + (b===env[0]?2:3),0)
}
export function actions(g) {
  if (g.end) return []
  const p = actor(g), a = [], bet = g.pending
  if (bet) a.push('Quiero','No quiero')
  if (bet?.kind === 'env') {
    if (g.bids.includes(env[2])) return a
    if (g.bids.includes(env[1])) return [...a,env[2]]
    return a.concat(env.slice(g.bids.length === 1 ? 0 : 1))
  }
  if (!g.envDone && g.stake===1 && !g.played[p].length) a.push(...env)
  const next = g.stake + (bet?2:1)
  if (next<=4 && (bet || g.raiseBy===null || g.raiseBy===p)) a.push(truco[next])
  if (!bet) {
    a.push('Mazo')
    g.hands[p].forEach((_,i)=>{ if (!g.played[p].includes(i)) a.push(i) })
  }
  return a
}
function award(g,p,points,reason,finish=true) {
  g.score[p] = Math.min(g.target,g.score[p]+points)
  g.over = g.score[p]===g.target
  g.end = finish || g.over
  g.notice = reason+' · '+(p?'CPU':'Vos')+' +'+points
  g.log.push(g.notice)
}

export function play(g,action) {
  if (!actions(g).includes(action)) throw Error('Acción inválida')
  const p=actor(g), other=1-p, bet=g.pending
  const card=g.hands[p][action]
  g.notice=''
  g.log.push((p?'CPU':'Vos')+' · '+(card?card.n+' de '+card.suit:action))
  if (card) {
    g.played[p].push(action)
    g.turn=other
    if (g.played[0].length!==g.played[1].length) return
    const [a,b]=g.hands.map((h,i)=>h[g.played[i].at(-1)].rank)
    const win=a===b?-1:a>b?0:1
    g.results.push(win)
    if (win!==-1) g.turn=win
    const result=winner(g.results,g.mano)
    g.notice=win===-1?'Parda':win?'Baza para la CPU':'Ganaste la baza'
    g.log.push(g.notice)
    if (result!==null) award(g,result,g.stake,'Mano')
  } else if (env.includes(action)) {
    g.bids.push(action)
    g.pending={kind:'env',to:other,resume:bet?.kind==='env'?bet.resume:bet}
  } else if (truco.includes(action)) {
    if (bet) g.stake++
    g.pending={kind:'truco',to:other}
  } else if (action==='Mazo') {
    const extra = !g.envDone && g.stake===1 && !g.played[p].length ? 1 : 0
    award(g,other,g.stake+extra,'Al mazo')
  } else if (bet.kind==='env') {
    g.envDone=true
    g.pending=bet.resume
    if (action==='Quiero') {
      const [a,b]=g.hands.map(envido)
      award(g,a===b?g.mano:a>b?0:1,envPoints(g),'Envido '+a+' a '+b,false)
    } else award(g,other,envPoints(g,g.bids.slice(0,-1))||1,'Envido rechazado',false)
  } else {
    g.pending=null
    if (action==='Quiero') {
      g.stake++
      g.raiseBy=p
    } else award(g,other,g.stake,'No quiso')
  }
}

// El rival usa su mano y las cartas que ya se vieron.
export function bot(g,random=Math.random) {
  const options=actions(g), has=a=>options.includes(a)
  const p=actor(g), hand=g.hands[p], points=envido(hand)
  const left=hand.map((c,i)=>({...c,i})).filter(c=>!g.played[p].includes(c.i)).sort((a,b)=>a.rank-b.rank)
  const high=left.at(-1)?.rank ?? hand[g.played[p].at(-1)].rank
  const confidence=high+(left.at(-2)?.rank||0)*.55+(g.results.includes(p)?4:0)
  const r=random()
  if (g.pending?.kind==='env') {
    if (points>=31 && has(env[2]) && r<.38) return env[2]
    if (points>=28 && has(env[1]) && r<.62) return env[1]
    if (points>=26 && has(env[0]) && r<.45) return env[0]
    return points+r*6 >= (g.bids.includes(env[2])?31:26) ? 'Quiero':'No quiero'
  }
  if (has(env[0]) && (points>=27 || r<.12)) return points>30 && r<.4?env[1]:env[0]
  const raise=truco.find(t=>has(t))
  if (g.pending) {
    if (raise && confidence>16 && r<.48) return raise
    return confidence+r*6>=8+g.stake*2?'Quiero':'No quiero'
  }
  if (raise && (r<.045 || (confidence>=14 && r<.46))) return raise
  const incoming=g.played[1-p][g.results.length]
  if (incoming!=null) {
    const rank=g.hands[1-p][incoming].rank
    return (left.find(c=>c.rank>rank)||left.find(c=>c.rank===rank)||left[0]).i
  }
  return (left.length===3 && r<.65?left[1]:left.at(-1)).i
}
