import{nick as z,swordfish as Q,coinDie as C}from"./paper-sisters-C220CDqY.js";const H="./investigation/",f="#1c416b",o="#245484",d="#ba3324",Z='font-family="Aurore,cursive"',h='font-family="Caveat,cursive" font-weight="500"',y='font-family="Courier New,monospace" font-weight="bold"';function i(t,e,r=""){return`<linearGradient id="pp-${t}" ${r}>${e.split(" ").map(a=>{const[p,s]=a.split(":");return`<stop offset="${p}" stop-color="#${s}"/>`}).join("")}</linearGradient>`}const m='x2=".88" y2=".79"',u='x2="0" y2="1"',P=`
  ${i("print","0:f3dbb3 .04:fff7e2 .24:fffdf0 .72:faf4e5 .96:e8d7bb 1:d8c29e",m)}
  ${i("paper","0:cf995e .09:f2d7a4 .39:fff3ce .56:f7e3bb .86:edcda0 1:c58a52",m)}
  ${i("gloss","0:fdd59239 .16:fff2ba08 .34:fff7db33 .43:fff9e50c .72:442d2300 .92:f9f1d617 .95:fffdf533 1:eabb7d05",'x2=".65" y2=".23"')}
  ${i("adhesive","0:b77b27aa .04:fee6a985 .17:f9e1a3b9 .89:dbaf5f86 .94:fff4cfba 1:ae7b2087",u)}
  ${i("ridge","0:86522a00 .39:87552b29 .48:6a381357 .51:fffdf9cb .56:fffcdfa8 .7:fff4ca10 1:fff1c600",u)}
  ${i("fold","0:7b604446 .52:a9895977 .55:fff9e8 .79:f5d8a5 1:a27848",u)}
  <filter id="pp-fibres" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB">
    <feTurbulence type="fractalNoise" baseFrequency=".57 .71" numOctaves="3" seed="91" stitchTiles="stitch"/>
    <feColorMatrix type="matrix" values="0 0 0 0 .24 0 0 0 0 .086 0 0 0 0 .01 3.2 0 0 0 -1.53"/>
  </filter>
  <pattern id="pp-grain" width="149" height="149" patternUnits="userSpaceOnUse">
    <rect width="149" height="149" filter="url(#pp-fibres)" opacity=".20"/>
    <path d="M37 33l2-1M17 136l5 2M91 68l-3 2M125 42l-2-2M16 93l3-1M128 13h2" stroke="#fff9df" opacity=".8"/>
    <path d="M55 92h1M56 94l3-1M103 122h4M139 67l3 2M117 28h1M13 57l4-2M16 41h1" stroke="#734319" opacity=".28"/>
  </pattern>
  <filter id="pp-soft" x="-35%" y="-35%" width="180%" height="180%"><feGaussianBlur stdDeviation="3.5"/></filter>
  <path id="pp-tape" d="M2 0H90L88 2 91 5 88 8 90 10 87 12 89 14 88 16 90 19H0L2 17 0 14 3 12 0 9 2 7 0 5 3 3Z"/>
  <g id="pp-patch" transform="translate(-45 -9)">
    <use href="#pp-tape" fill="url(#pp-adhesive)" stroke="#b2854e" stroke-width=".6" stroke-opacity=".52"/>
    <use href="#pp-tape" fill="url(#pp-grain)" opacity=".7"/>
    <path d="M8 3H73L22 4M20 6 46 7H13M33 14H83V15H54" fill="#ffffec" opacity=".38"/>
    <path d="M61 1 58 8 61 19M76 11 80 13 74 14" stroke="#864918" opacity=".37" stroke-width=".6" fill="none"/>
  </g>`;function c(t,e,r="print"){return`<g>
    <rect width="${t}" height="${e}" x="3" y="6" fill="#180904" opacity=".56" filter="url(#pp-soft)"/>
    <rect width="${t}" height="${e}" x="1" y="2.2" fill="#8f6e4a"/>
    <rect width="${t}" height="${e}" fill="url(#pp-${r})" stroke="#fff7df" stroke-width=".8"/>
    <rect width="${t}" height="${e}" fill="url(#pp-grain)"/>
    <path d="M1 31Q4 19 13 19L13 14Q23 6 32 1H1Z" fill="#bc8844" opacity=".17"/>
    <path d="M1 39Q8 11 41 1M9 29 25 7M4 35l3 2" stroke="#995822" opacity=".17" fill="none"/>
  </g>`}function k(t,e,r){return`<image href="${t.replaceAll("&","&amp;").replaceAll('"',"&quot;").replaceAll("<","&lt;")}" width="${e}" height="${r}" preserveAspectRatio="xMidYMid meet"/>
    <rect width="${e}" height="${r}" fill="url(#pp-gloss)" stroke="#371b0c" stroke-opacity=".36" stroke-width=".75"/>`}function b(t){return`${k(H+"booth-"+t+".webp",88,110)}
    <g fill="none" stroke="#fff4d6" stroke-width=".56" opacity=".64">
      <path d="M4 110Q11 86 5 55T7 5M8 99 0 88M79 1 86 7M83 11v9"/>
      <path d="M74 107q-8-3-7 0t9-1M69 4l4 2M14 9l2-2M54 103h2"/>
    </g>`}const w=`<g transform="translate(0 345)">
  <path d="M2 0 103 -1 103 10 98 11 92 14 75 13 55 15 38 14 27 16 5 14Z" fill="#ad8c68"/>
  <path d="M0 -4 102 -4 102 9 90 11 87 9 83 11 73 10 70 12 48 11 43 9 40 11 29 11 27 9 24 11 3 10Z" fill="url(#pp-fold)"/>
  <path d="M1 6 23 5 27 7 36 4 54 6 62 4 80 6 93 4 101 5" fill="none" stroke="#75553a" stroke-dasharray="17 2 1 1 5 3" opacity=".74"/>
  <path d="M2 8 23 6 35 8 43 6 60 8 72 6 86 8 100 7" fill="none" stroke="#fffae5" stroke-width="2.2" stroke-dasharray="1 1 2 1 4"/>
</g>`;function $(t=!1){return`${c(102,t?469:354)}
    ${[1,2,3].map(e=>`<g transform="translate(7 ${8+(e-1)*115})">${b(e)}</g>`).join("")}
    <path d="M0 15H4M0 130H4M0 245H4" stroke="#b47539" stroke-width="2"/>
    ${t?`<g transform="translate(7 353)"><g id="pp-joke">${b(4)}</g></g><g class="pp-lip">${w}</g>`:w}`}function x(t,e,r,a,p){return`<g transform="translate(${r} ${a}) rotate(${p} 89 120)">
    ${c(179,257)}
    <g transform="translate(7 7)">${k(H+"lucie-"+t+".webp",165,220)}</g>
    <text x="89" y="248" text-anchor="middle" fill="${f}" ${h} font-size="24" transform="rotate(-2 89 244)">${e}</text>
    <use href="#pp-patch" transform="translate(${[0,51,95,132][t]} 3) rotate(${[0,-11,5,14][t]}) scale(.79 .85)"/>
  </g>`}function V({subject:t,images:e={},sizes:r={},french:a},p,s){const g=e[t],M=r[t],v=M?.width/M?.height||1.6,l=Math.min(p,v*s),n=l/v,A=t==="broadcast"?`<g transform="translate(-140 -91)">
    <path d="M2 5 271 0 274 166 4 169ZM21 20Q100 11 210 19Q224 69 214 149Q85 159 21 148Q12 78 21 20Z"/>
    <path d="M12 167v14h31v-13m186-1v12h31v-14M234 103h26m-26 7h26m-26 7h26m-26 7h26"/>
    <circle cx="247" cy="37" r="13"/><circle cx="247" cy="73" r="12"/>
    <path d="M239 46l16-18M237 66l20 14M20 115 207 43M21 139 214 78" stroke-dasharray="4 7" stroke-width="5"/>
    <path d="M28 119 207 50M33 140 210 84M42 84h22m42-32h32M53 133h17m50-12h25"/>
  </g>`:`<g transform="translate(-93 -75)">
    <path d="M0 49 180 44 185 152 6 157ZM9 56Q72 64 169 51L174 83 11 88Z"/>
    <path d="M47 108H139L141 146H47ZM18 47 16 21 46 20V4L140 1V18L167 19 168 43"/>
    <path d="M39 62H67V82H39ZM79 61H108V80H79ZM120 60H150V78H120Z"/>
    <path d="M17 60 163 55M18 86 165 80" stroke-dasharray="2 5" stroke-width="2.6"/>
    <circle cx="23" cy="112" r="5"/>
  </g>`;return{svg:`<g transform="translate(${-(l/2+12)} ${-(n/2+18)})">
    ${c(l+24,n+36)}
    <g transform="translate(12 12)">
      ${g?k(g,l,n):`<g transform="translate(${l/2} ${n/2}) scale(${Math.min(l/340,n/256)})">
        <g fill="none" stroke="${f}" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round">${A}</g>
        <text y="120" text-anchor="middle" fill="${f}" ${h} font-size="24">${a?"Épreuve":"Proof"}</text>
      </g>`}
    </g>
    <path d="M12 ${n+20}h25m-19 2h30" fill="none" stroke="#996533" opacity=".17"/>
  </g>`,w:l,h:n}}const L=`<g fill="none" stroke-linecap="round">
  <path d="M0 0V50C0 68 23 68 23 50V-13C23-27 6-27 6-13V43C6 52 17 52 17 43V7" stroke="#482913" stroke-width="4"/>
  <path d="M-1 0V50C-1 65 21 68 22 51V-13C22-26 5-27 5-13V43C5 51 16 52 16 43V7" stroke="#d6b176" stroke-width="1.8"/>
  <path d="M-1 28V46M8-21q9-6 14 6M22 10V33M5 11V2" stroke="#fff7c0"/>
</g>`;function T(t){const{w:e,h:r,svg:a}=V(t,634,413);return`<g transform="translate(${323+e/2} 59) rotate(6 55 170)">
    ${c(114,390,"paper")}
    <path d="M13 18H101M13 135H101M13 249H101" stroke="#ab8b59" opacity=".4"/>
    <text transform="translate(81 186) rotate(90)" font-size="12" letter-spacing="3.1" ${y} fill="#886f49" opacity=".58">PAPIER PHOTO</text>
    <path d="M2 368H114V389L0 390Z" fill="url(#pp-fold)"/>
    <path d="M112 368 110 385 97 387Z" fill="#ffffec"/>
  </g>
  <g transform="translate(361 260) rotate(-1)">
    ${a}
    <g transform="translate(${51-e/2} ${-r/2-9}) rotate(-10)">${L}</g>
  </g>
  <use href="#pp-patch" transform="translate(${367+e/2} 226) rotate(-14) scale(1.17 1.4)"/>`}const O=`
  <g transform="translate(51 395) scale(.49)">
    <circle r="77" fill="#9d682e" opacity=".17" filter="url(#pp-soft)"/>
    <defs>
      ${C.replaceAll("sis-","pp-")}
      <g id="pp-imprint">
        <circle r="79" fill="none" stroke="currentColor" stroke-width="2.75"/>
        <circle r="72" fill="none" stroke="currentColor" stroke-width="2.45" stroke-dasharray="2 3.6"/>
        <use href="#pp-die" fill="currentColor" stroke="currentColor" stroke-width="1.2"/>
      </g>
    </defs>
    <use href="#pp-imprint" y="2.8" x="1.3" color="#fffae7"/>
    <use href="#pp-imprint" color="#75644c" opacity=".69"/>
    ${z}
  </g>`;function G(t){return`<g transform="translate(91 36)">
    ${c(672,438,"paper")}
    <rect x="3" y="256" width="666" height="46" fill="url(#pp-ridge)" opacity=".68"/>
    <path d="M671 390 654 406 660 415 623 437H672Z" fill="#ab621f" opacity=".14"/>
    <path d="M670 407 641 435 650 409Z" fill="#a16f34" opacity=".45" filter="url(#pp-soft)"/>
    <path d="M672 413 643 438 649 411Z" fill="url(#pp-print)"/>
    <text ${Z} font-size="41" fill="${f}" transform="translate(118 57) rotate(-1)">${t?"Lucie et moi. Brest.":"Lucie and me. Brest."}</text>
    <path d="M386 56q43-4 86-4l-38 4" stroke="${f}" opacity=".79" fill="none"/>
    <g transform="translate(76 405) rotate(.6)" fill="${f}" ${h} font-size="32">
      <text>${t?"Pour la 4ᵉ… « Fais une tête que je connais pas. »":"For the fourth… “Make a face I’ve never seen.”"}</text>
    </g>
  </g>
  ${x(1,t?"au jardin":"the garden",170,120,-4)}
  ${x(2,t?"la jetée":"the pier",361,112,1)}
  ${x(3,t?"le cinéma":"the cinema",556,125,4)}
  <g transform="translate(37 25) rotate(-2.2 51 235)">
    ${c(102,469)}
    ${$()}
    <g class="pp-rubbing">${O}</g>
    <text x="51" y="458" text-anchor="middle" transform="rotate(-5 51 445)" fill="${f}" ${h} font-size="${t?32:25}">${t?"À toi.":"Your turn."}</text>
  </g>
  <use href="#pp-patch" transform="translate(129 166) rotate(33) scale(.8)"/>
  <g transform="translate(668 38) rotate(10)">${L}</g>`}function j(t,e){return`<g class="pp-envelope">
    <path d="M1 22 3-3 355-4 401-2 404 24Z" fill="#aa7138" stroke="#f8d5a5" stroke-width="1.25"/>
    <path d="M12 5 12-10 36-8 39-12 236-15 236 9Z" fill="url(#pp-print)" stroke="#ae8856"/>
    <g transform="translate(137 -19) rotate(1.7)">
      <path d="M0 0H212V29H0Z" fill="#3a1911" stroke="#1b110d"/>
      <path d="M2 5H210" stroke="#d69664" stroke-width="4" stroke-dasharray="6 4"/>
      <path d="M7 10H67V28H7ZM73 10H133V28H73ZM139 10H199V28H139Z" fill="#180b09"/>
      <path d="M29 0 52 0 41 22H18ZM202 0H208L194 22H188Z" fill="#ffeecc" opacity=".16"/>
    </g>
    ${c(404,435,"paper")}
    <path d="M1 1H403V111Q403 117 390 117H14Q1 117 1 109Z" fill="#fff1b4"/>
    <path d="M0 4H404M0 112H404" stroke="${d}" stroke-width="8"/>
    <path d="M0 11H404M0 104H404M22 18V96M382 18V96" fill="none" stroke="${o}" stroke-width="1.5"/>
    <g transform="translate(27 18) scale(.73)">${Q}</g>
    <g font-family="Helvetica,Arial,sans-serif" font-weight="bold">
      <text x="89" y="92" fill="${o}" font-size="14" letter-spacing="2.2" text-anchor="middle">ESPADON</text>
      <text x="160" y="62" fill="${d}" font-size="43" letter-spacing="1.8">PHOTOS</text>
      <text x="165" y="88" fill="${o}" font-size="20" letter-spacing=".35">Développement 1 h</text>
    </g>
    <path d="M0 117H404L399 128 300 119 189 122 163 120 0 124Z" fill="#713910" opacity=".23"/>
    <path d="M1 119H403M8 124 98 123" stroke="#fff9dc" stroke-width="1.7"/>
    <g transform="translate(15 125)">
      <path d="M0 0H373V284H0ZM0 66H373M0 267H373" fill="none" stroke="${o}" stroke-width="1.6" opacity=".69"/>
      <path d="M0 22H105M105 0V66M373 23H105" fill="none" stroke="${o}" stroke-width="1" opacity=".69"/>
      <text x="8" y="16" font-family="Arial,sans-serif" font-size="12" font-weight="bold" letter-spacing="2" fill="${o}">Nº D’ORDRE</text>
      <text x="10" y="54" font-size="29" ${y} letter-spacing="3.2" fill="${d}">6381</text>
      <text x="114" y="16" font-family="Arial,sans-serif" font-size="12" font-weight="bold" letter-spacing="2" fill="${o}">DÉPOSÉ LE</text>
      <path d="M9 112H364M9 160H364M9 206H364M9 252H364" stroke="${o}" stroke-dasharray="1 3" opacity=".61"/>
      <text x="186" y="280" text-anchor="middle" font-family="Arial,sans-serif" font-size="10" letter-spacing="1.6" font-weight="bold" fill="${o}">POUR TOUT RETIRAGE, JOINDRE LE NÉGATIF</text>
      ${e?`<g class="pp-order">
        <g transform="translate(136 28) rotate(-2.2 110 17)" fill="${d}" opacity=".94" filter="url(#pp-dry)">
          <path d="M1 0H219V35H1Z" stroke="${d}" stroke-width="2.2" fill="none"/>
          <text x="110" y="26" text-anchor="middle" ${y} font-size="25" letter-spacing="1.2">${t?"04 AOÛT 1998":"04 AUG 1998"}</text>
        </g>
        <g fill="#313943" ${h}>
          <text x="25" y="109" ${Z} font-size="34" transform="rotate(-2.1 79 101)">${t?"5 août":"5 August"}</text>
          <path d="M22 114Q85 106 164 112L76 113 27 117Z" opacity=".8"/>
          <text x="25" y="156" font-size="29" transform="rotate(-1 31 155)">${t?"Une dernière photo sous l’horloge.":"One last photo under the clock."}</text>
          <text x="21" y="200" font-size="28" transform="rotate(.7 21 200)">${t?"Appeler la vigie des Marées.":"Call the lookout at Les Marées."}</text>
          <text x="220" y="244" font-size="36" transform="rotate(-5 234 234)">${t?"poste 04":"ext. 04"}</text>
          <path d="M284 214C327 186 372 234 325 247C285 259 262 223 288 216L296 213" transform="translate(${t?8:-11} -1)" fill="none" stroke="#4a4640" stroke-width="1.5"/>
        </g>
      </g>`:""}
    </g>
    <path d="M0 420H404" stroke="#945a20" stroke-opacity=".62" stroke-dasharray="6 3.5"/>
    <path d="M2 423H403" stroke="#fff8d8" stroke-opacity=".74"/>
    <path d="M396 1 398 89 395 236 397 427 403 402V0Z" fill="#764922" opacity=".19"/>
    <path d="M395 1 397 89 394 236 396 427" stroke="#fffbe0" opacity=".58" fill="none"/>
    <path d="M0 413 25 422 81 435H0Z" fill="#a56a2c" opacity=".16"/>
    <path d="M370 431 392 392 404 384 404 435H352Z" fill="#bc7f38" opacity=".19"/>
    <path d="M384 434 403 401 383 404Z" fill="#8a481c" opacity=".55" filter="url(#pp-soft)"/>
    <path d="M384 435 404 406 386 409Z" fill="url(#pp-print)"/>
    <rect x="1" y="252" width="402" height="46" fill="url(#pp-ridge)" opacity=".55"/>
    <path d="M0 279 17 273 39 276 94 273M402 276 354 274 304 276" stroke="#ad8055" stroke-dasharray="8 2 3" fill="none" opacity=".33"/>
    <rect width="403" height="433" fill="url(#pp-grain)" opacity=".55"/>
  </g>`}const q=`
  ${i("rim","0:372312 .045:fce9b8 .12:a6722e .23:ffefbe .34:c98e43 .43:f5d68a .53:896535 .79:493019 .86:ffdfa6 .96:8c5422 1:241a12",m)}
  ${i("handle","0:1c1310 .19:51362a .31:93674a .38:6f4330 .56:533023 .92:201715 1:190f0c",u)}
  ${i("lens","0:b4e0ff66 .08:ecfcff44 .18:ffffef11 .195:ffffff4b .23:f2eed60a .3:fff9de00 .7:dcefff00 .91:cee8ff36 1:31557276",m)}
  <radialGradient id="pp-edge">
    <stop offset=".73" stop-color="#213037" stop-opacity="0"/>
    <stop offset=".96" stop-color="#332c25" stop-opacity=".18"/>
    <stop offset="1" stop-color="#080c12" stop-opacity=".67"/>
  </radialGradient>
  <clipPath id="pp-window"><circle r="91"/></clipPath>
  <filter id="pp-dry" color-interpolation-filters="sRGB">
    <feTurbulence type="fractalNoise" baseFrequency=".41" numOctaves="2" seed="12" result="tooth"/>
    <feDisplacementMap in="SourceGraphic" in2="tooth" scale="3.2" xChannelSelector="R" yChannelSelector="G"/>
  </filter>`;function I(){return`<g transform="translate(255 400)">
    <g class="pp-loupe">
      <g transform="rotate(-18)">
        <path d="M-241-12H-96V19H-241Z" fill="#070605" filter="url(#pp-soft)" opacity=".89"/>
        <path d="M-240-16Q-221-23-200-17T-140-14V14Q-183 13-208 18T-240 16Q-249 2-240-16Z" fill="url(#pp-handle)" stroke="#23120dfa"/>
        <path d="M-236-10Q-224-14-213-12M-205-10  -162-7" fill="none" stroke="#fdd295" stroke-linecap="round" opacity=".55"/>
        <path d="M-115-9H-97V9H-115Z" fill="#6c421e"/>
        <path d="M-155-14H-128L-116-9H-108V9H-116L-128 14H-155Z" fill="url(#pp-rim)" stroke="#271e14"/>
        <path d="M-150-14V14M-146-14V14M-128-14V14M-120-11V11" stroke="#40240b" stroke-width="2"/>
      </g>
      <circle r="103" cx="4" cy="8" fill="#110904" opacity=".69" filter="url(#pp-soft)"/>
      <circle r="102" fill="url(#pp-rim)" stroke="#120f0a" stroke-width="2.3"/>
      <circle r="99" fill="none" stroke="#ffe0a6" stroke-width=".92"/>
      <circle r="95" fill="#251914" stroke="#231713" stroke-width="1.3"/>
      <circle r="93" fill="none" stroke="url(#pp-rim)" stroke-width="3"/>
      <g clip-path="url(#pp-window)">
        <rect x="-94" y="-94" width="188" height="188" fill="url(#pp-print)"/>
        <use href="#pp-joke" transform="scale(1.84) translate(-39 -68)"/>
        <circle r="91" fill="url(#pp-edge)"/>
        <circle r="91" fill="url(#pp-lens)"/>
        <path d="M-82-24A85 85 0 0 1-29-81Q-64-69-82-24M43 74Q68 62 77 39" stroke="#fffdec" fill="none" opacity=".77" stroke-linecap="round" stroke-width="2.4"/>
        <path d="M-83-24Q-81-32-76-39M-76-44Q-61-69-43-74" stroke="#fffdeb" stroke-linecap="round" stroke-width="3.7" fill="none" opacity=".55"/>
      </g>
    </g>
  </g>`}const R=`
  .pp-pair{
    --p:var(--pull,0);
    --left:translate(calc(49px + 235px * var(--p)),calc(81px - 34px * var(--p))) rotate(calc(-6deg + 6deg * var(--p)));
    --right:translate(calc(643px - 236px * var(--p)),calc(63px - 16px * var(--p))) rotate(calc(7deg - 7deg * var(--p)));
    --cover:translate(192px,28px) rotate(2deg);
    --print:translate(403px,312px) rotate(-3deg)
  }
  .pp-pair .pp-first{transform:var(--left)}
  .pp-pair .pp-second{transform:var(--right)}
  .pp-pair .pp-envelope{transform:var(--cover)}
  .pp-pair .pp-photo{transform:var(--print)}
  .poses-matched .pp-first{transform:translate(99px,5px) scale(.97)}
  .poses-matched .pp-second{transform:translate(205px,5px) scale(.97)}
  .poses-matched .pp-envelope{transform:translate(371px,37px) rotate(2deg)}
  .poses-matched .pp-photo{transform:translate(184px,189px) rotate(-7deg) scale(.66)}
  .poses-matched .pp-lip{opacity:0}
  @media (prefers-reduced-motion:no-preference){
    .pp-pair:not(.poses-matched) :is(.pp-first,.pp-second){transition:transform .11s ease-out}
    .turning .pp-rubbing{animation:pp-graphite .42s .42s ease-in-out both}
    .revealing .poses-matched{--timing:1.04s cubic-bezier(.27,.12,.19,.99) both}
    .concealing .poses-matched{--timing:.76s cubic-bezier(.68,.02,.71,.88) reverse both}
    :is(.revealing,.concealing) .pp-envelope{animation:pp-slide var(--timing)}
    :is(.revealing,.concealing) .pp-order{animation:pp-date var(--timing)}
    :is(.revealing,.concealing) .pp-photo{animation:pp-tuck var(--timing)}
    :is(.revealing,.concealing) .pp-first{animation:pp-left var(--timing)}
    :is(.revealing,.concealing) .pp-second{animation:pp-right var(--timing)}
    :is(.revealing,.concealing) .pp-lip{animation:pp-unfold var(--timing)}
    :is(.revealing,.concealing) .pp-loupe{animation:pp-lens var(--timing)}
  }
  @keyframes pp-graphite{
    from{clip-path:polygon(0 345px,0 345px,-100px 450px,0 450px) view-box}
    to{clip-path:polygon(0 345px,220px 345px,120px 450px,0 450px) view-box}
  }
  @keyframes pp-slide{from{transform:var(--cover)}}
  @keyframes pp-date{0%,21%{opacity:0}46%{opacity:1}}
  @keyframes pp-tuck{from{transform:var(--print)}}
  @keyframes pp-left{
    from{transform:var(--left)}
    52%{transform:translate(137px,26px) rotate(-1deg)}
  }
  @keyframes pp-right{
    from{transform:var(--right)}
    52%{transform:translate(250px,26px) rotate(-1deg)}
    0%,48%{clip-path:polygon(-20px -20px,125px -20px,125px 361px,-20px 361px) view-box}
    76%,100%{clip-path:polygon(-20px -20px,125px -20px,125px 486px,-20px 486px) view-box}
  }
  @keyframes pp-unfold{
    0%,48%{opacity:1;transform:translateY(0)}
    76%,100%{opacity:0;transform:translateY(121px)}
  }
  @keyframes pp-lens{
    0%,67%{opacity:0;transform:scale(1.09)}
    to{opacity:1;transform:scale(1)}
  }`;function B(t){const{french:e,open:r}=t;return`<g class="pp-pair${r?" poses-matched":""}">
    ${j(e,r)}
    <g class="pp-photo">${V(t,434,293).svg}</g>
    <g class="pp-first">${$()}</g>
    <g class="pp-second">${$(r)}</g>
    ${r?I():""}
  </g>`}function D(t,e,r){return!t&&!e?{thought:r?"Le papier a presque cédé au pli.":"The fold’s nearly worn through.",description:r?"Une bande repliée dépasse du tirage du téléviseur.":"A folded strip sticks out from behind the television print."}:t?e?{thought:r?"« Alors, celle-là ? »":"“How about that one?”",description:r?"Sur le double, la quatrième pose. Lucie a retroussé sa lèvre sur ses dents. Je sors du cadre en riant. Pochette du 4 août 1998. Au crayon, « 5 août. Une dernière photo sous l’horloge. Appeler la vigie des Marées, poste 04. »":"The fourth pose on the second strip. Lucie has tucked her top lip up over her teeth. I’m laughing my way out of the frame. The envelope is dated 4 August 1998. In pencil, “5 August. One last photo under the clock. Call the lookout at Les Marées, ext. 04.”"}:{thought:r?"Même la rayure est au même endroit.":"Even the scratch is in the same place.",description:r?"La photo de la tireuse entre deux bandes prises à Brest. Les trois mêmes poses. Un espadon bleu sur la pochette Photos.":"A photograph of the contact printer between two booth strips from Brest. The same three poses. A blue swordfish on the Photos envelope."}:{thought:r?"Papa disait de laisser un peu de place au-dessus de la tête.":"Papa said to leave a little room above her head.",description:r?"Lucie et moi. Brest. Sérieuses, places échangées, puis le nez en l’air. Pour la quatrième, « Fais une tête que je connais pas. » Au jardin, sur la jetée et devant le cinéma, j’ai coupé les pieds de Lucie. Dans le pli, l’empreinte d’un croissant rayé deux fois. « À toi. »":"Lucie and me. Brest. Serious, swap places, then look up. For the fourth, “Make a face I’ve never seen.” In the garden, on the pier and outside the cinema, I cut off Lucie’s feet. In the fold, the impression of a crescent scratched twice. “Your turn.”"}}let S=0;function N(t){const{subject:e,index:r=0,open:a=r>0,french:p=!1}=t,s=e==="strip",g=s?B({...t,open:a}):a?G(p):T(t);return{svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 520" width="100%" height="100%" aria-hidden="true" style="text-shadow:none;letter-spacing:normal">
    <defs>${P}${s&&a?q:""}<style>${R}</style></defs>
    ${g}
  </svg>`.replaceAll(/([#.": ])pp-/g,`$1poses${++S}-`),...D(s,a,p)}}export{N as renderPaper};
