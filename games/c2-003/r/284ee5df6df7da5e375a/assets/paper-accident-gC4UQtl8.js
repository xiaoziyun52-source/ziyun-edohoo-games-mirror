const h="#1c3743",c="#274873",f="#923d2d",V="#fff1cc",k="Courier New,Courier,monospace",g="Ormes,Georgia,serif",y="Aurore,cursive",b="Caveat,cursive",m=(e,t)=>Array.from({length:e},(r,a)=>t(a)).join(""),n=(e,t,r,a,o=h,i=k,s="")=>`<text x="${e}" y="${t}" font-family="${i}" font-size="${r}" fill="${o}" ${s}>${a}</text>`,j='text-anchor="middle"',l=(e,t,r,a,o,i,s="")=>n(e,t,r,a,o,i,j+" "+s),$=(e,t,r='x2="1" y2=".24"')=>`<linearGradient id="pa-${e}" ${r}>${t.split(" ").map(a=>{const[o,i]=a.split(":");return`<stop offset="${o}" stop-color="#${i}"/>`}).join("")}</linearGradient>`,D=`
  ${$("stock","0:c6a677 .044:e7d1aa .17:f9edd2 .54:fcf4e3 .66:f4eacf .96:ecd6ad 1:cead7c")}
  ${$("pale","0:b0a782 .035:ddd9b7 .19:efedd2 .4:fbf8de .68:f4f3d9 .95:e1e0c2 1:c8bf98")}
  ${$("brass","0:453720 .07:856031 .18:dec180 .28:fff3bc .35:cc974c .69:9c7234 .89:f8ca77 .96:a57539 1:362312",'x2=".16" y2=".98"')}
  ${$("fold","0:56381200 .36:8e6e2d17 .47:66451b55 .49:44220666 .52:fffae5e8 .6:fff9df5c 1:fffdef00",'x2="1" y2="0"')}
  <filter id="pa-soft" x="-35%" y="-50%" width="180%" height="220%"><feGaussianBlur stdDeviation="6"/></filter>
  <filter id="pa-close" x="-40%" y="-40%" width="180%" height="190%"><feGaussianBlur stdDeviation="1.8"/></filter>
  <filter id="pa-dust" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB">
    <feTurbulence type="fractalNoise" baseFrequency=".67 .52" seed="94" numOctaves="3" stitchTiles="stitch"/>
    <feColorMatrix type="saturate" values="0"/>
  </filter>
  <pattern id="pa-fibre" width="149" height="149" patternUnits="userSpaceOnUse">
    <rect width="149" height="149" filter="url(#pa-dust)" opacity=".34"/>
    <path d="M92 101h3m8-47l2-1M78 77l3-1M27 107l1 2M42 11h3M132 28l-5 2" stroke="#74390c" opacity=".23"/>
    <path d="M44 62l6-1M67 124h4M7 51l2-1M138 102l-3 1M105 78l-3-1" stroke="#fffde6" opacity=".54"/>
    <circle cx="23" cy="33" r=".95" fill="#51331e" opacity=".41"/>
  </pattern>
  <radialGradient id="pa-rust">
    <stop stop-color="#995822" stop-opacity=".04"/><stop offset=".76" stop-color="#bc6b16" stop-opacity=".12"/>
    <stop offset=".92" stop-color="#92400a" stop-opacity=".38"/><stop offset="1" stop-color="#a76116" stop-opacity="0"/>
  </radialGradient>
  <g id="pa-wound">
    <circle r="11" fill="url(#pa-rust)"/><circle r="5" fill="#6d4e2f" opacity=".49" filter="url(#pa-close)"/>
    <path d="M-5-3-2-2 0-5 1-3 3-4 3-1 6 2 3 2 1 5-2 2-6 2-3-1Z" fill="#fff2c9"/>
    <path d="M-4-1-2-1 0-4 1-2 3-2 2 0 4 2 1 2-1 3-3 1Z" fill="#735736"/>
    <circle r="2.2" fill="#1e1a15"/>
  </g>`,p=(e,t,r,a,o=.6)=>`<rect x="${e}" y="${t}" width="${r}" height="${a}" fill="url(#pa-fibre)" opacity="${o}"/>`,L=(e,t,r,a)=>`<rect x="${e-r/2}" y="${t}" width="${r}" height="${a}" fill="url(#pa-fold)"/>`;function S(e,t,r,a,o){if(o?.width>0&&o.height>0){const i=o.width/o.height,s=Math.min(r,a*i),d=Math.min(a,r/i);e+=(r-s)/2,t+=(a-d)/2,r=s,a=d}return[e,t,r,a]}function H(e,t,r,a,o,i){if(!e)return"";const[s,d,M,w]=S(t,r,a,o,i);return`<image href="${e.replaceAll("&","&amp;").replaceAll('"',"&quot;").replaceAll("<","&lt;")}" x="${s}" y="${d}" width="${M}" height="${w}" preserveAspectRatio="xMidYMid meet"/>`}function R(e,t,r,a,o,i){const[s,d,M,w]=S(t,r,a,o,i),Q=`M${s-14} ${d-13}h${M+28}v${w+38}h-${M+28}Z`;return`${u(Q)}
    <path d="${Q}" fill="url(#pa-stock)" stroke="#fff4d8"/>
    ${H(e,s,d,M,w)}`}function u(e,t=7){return`<path d="${e}" fill="#24150a" transform="translate(4 ${t})" filter="url(#pa-soft)" opacity=".64"/>
    <path d="${e}" fill="#442a10" transform="translate(1 2.4)" opacity=".75"/>`}function G(e,t,r,a){return`<g transform="translate(${e} ${t}) scale(${r})" stroke="${a}" stroke-linecap="round" stroke-linejoin="round" fill="none">
    <path stroke-width="3.6" d="M15-21C23-8 66-60 46-55C24-48 21 21 0 9C-10 2 12-6 33 0Q41 2 47-3
      M52-24C38 13 59-4 70-26C59 0 69 3 77-11M96-23C92-34 75-17 76-5C77 6 91-1 102-17
      M106-26C91-2 99 5 113-7C131-19 130-32 119-22C104-5 111 8 139-9M112-38l.8-2"/>
    <path d="M39-50C27-33 21 4 5 10M13 6Q53 18 98 9T154 8" stroke-width="1.3"/>
  </g>`}const T="M101 132 165 130 244 132 332 131 347 134 352 131 671 131 681 138 681 401 663 429 551 428 463 430 449 428 247 430 215 428 100 429Z";function U(e){return`<g transform="rotate(-3 390 260)">
    ${u(T,11)}
    <path d="${T}" fill="url(#pa-stock)" stroke="#fff1ce"/>
    ${p(102,132,576,292,.47)}
    <path d="${m(8,t=>`M101 ${154+t*34}h${t===7?577:580}`)}" stroke="#688196" opacity=".58" stroke-width="1.3"/>
    <path d="M167 130V429M171 130V429" stroke="#ab4b34" opacity=".74"/>
    ${[220,339].map(t=>`<circle cx="128" cy="${t+1}" r="8" fill="#ffffea"/><circle cx="128" cy="${t-1}" r="8" fill="#8d7a5a"/><circle cx="128" cy="${t+1}" r="6" fill="#d4d0b1"/>`).join("")}
    <g transform="rotate(-1.5 370 270)">
      ${n(204,214,44,e("Don’t forget","Ne pas oublier"),c,y)}
      ${n(202,284,44,e("the changing room","les serviettes"),c,y)}
      ${n(199,348,44,e("towels.","du vestiaire."),c,y)}
    </g>
    ${G(463,389,1.14,f)}
    <path d="M639 429L664 401 681 397 668 423Z" fill="#6c4823" filter="url(#pa-close)" opacity=".55"/>
    <path d="M635 429 681 399 663 429Z" fill="#c6a26a"/>
    <path d="M643 426 681 399 647 398Z" fill="url(#pa-stock)" stroke="#fff5c3"/>
    <circle cx="620" cy="170" r="13" fill="url(#pa-rust)"/><circle cx="604" cy="177" r="4" fill="url(#pa-rust)"/>
  </g>`}const v="M53 39 397 38 480 40 732 38 748 52 748 144 746 153 749 160 746 460 739 476 574 475 217 477 51 475 52 278 56 274 51 263Z";function F({open:e,t}){const r=t(["Shallow end. Fell backwards.","Reception notified."],["Petit bain. Chute en arrière.","Prévenu l’accueil."]);return{art:`
    <path d="${v}" transform="rotate(-2 399 239) translate(2 10)" fill="#28405c" stroke="#799097" stroke-width="2"/>
    <path d="${v}" transform="rotate(1.7 399 239) translate(-9 2)" fill="#c6ad7a" stroke="#fae8c1" stroke-width="2"/>
    ${u(v,5)}
    <path d="${v}" fill="url(#pa-pale)" stroke="#fff5d5" stroke-width="1.6"/>
    <path d="M78 40V475M725 40V474" stroke="#857552" stroke-width=".92" stroke-dasharray="2.5 3.5"/>
    ${m(16,o=>`<path d="M65 ${53+27*o}h.3M737 ${53+27*o}h.3" stroke="#8e825e" stroke-width="9" stroke-linecap="round"/>
      <path d="M65 ${54+27*o}h.3M737 ${54+27*o}h.3" stroke="#4b4c42" stroke-width="7" stroke-linecap="round"/>`)}
    <use href="#ormes" x="95" y="51" width="57" height="48" color="#25495a"/>
    ${n(158,71,13,"VILLE DES ORMES",h,k,'font-weight="bold" letter-spacing="2.4"')}
    ${n(158,91,13,"SERVICE DES SPORTS")}
    ${n(701,95,37,"Main courante",h,g,'text-anchor="end" font-weight="600"')}
    <path d="M99 111H704M99 115H704M99 163H704M99 196H704V410H99V196M99 230H704M241 196V410" stroke="#384c4e" stroke-width="1.7" fill="none"/>
    <path d="M99 288H704M99 346H704M99 386H704" stroke="#396074" stroke-width="1.25" opacity=".63"/>
    ${n(111,151,17,"LES MARÉES   ·   POSTE 04",h,k,'font-weight="bold"')}
    ${n(485,151,15,"Date")}
    ${l(171,219,16,t("TIME","HEURE"))}${l(468,219,16,t("INCIDENT REPORT","OBSERVATIONS"))}
    ${n(104,451,14,t("CARBON COPY","DOUBLE CARBONE"),h,k,'letter-spacing="1.5"')}
    ${n(695,451,15,"Nº  0836",f,k,'letter-spacing="1.2" text-anchor="end"')}
    ${L(374,40,55,435)}
    ${p(54,41,691,433)}
    ${e?`<g class="reel-carbon" transform="rotate(-1 406 264)">
      <g id="pa-transfer" font-weight="500">
        ${n(539,155,32,t("5 Aug 1998","5 août 1998"),c,b)}
        ${n(110,279,39,"17 h 47",c,b)}
        ${n(253,279,37,r[0],c,b,'textLength="431" lengthAdjust="spacingAndGlyphs"')}
        ${n(263,338,39,r[1],c,b)}
      </g>
      <use href="#pa-transfer" opacity=".39" transform="translate(1.1 .7)" filter="url(#pa-close)"/>
      <path d="M111 287Q165 281 219 285M128 291l85-5" fill="none" stroke="#845548" stroke-width="1.7"/>
    </g>`:""}
    <g class="${e?"reel-lift":""}">${U(t)}</g>
    <g transform="translate(321 27) rotate(-1)">
      <path d="M0 10Q79-8 155 10L160 46H-5Z" fill="#1e2522" filter="url(#pa-close)" opacity=".68"/>
      <path d="M0 5Q79-10 155 5L159 39H-4Z" fill="url(#pa-brass)" stroke="#5b451e" stroke-width="2"/>
      <rect x="-7" y="32" width="168" height="12" rx="3" fill="url(#pa-brass)" stroke="#6b4b28"/>
      <path d="M22 30l-1-12h114l-1 13M34 14l5-3 12 1m57 13h31" stroke="#794c23" fill="none"/>
      <circle cx="78" cy="13" r="7" fill="#42301c" stroke="#ffe0a6" stroke-width="2"/>
    </g>`,thought:e?t("“Get their father from the projection booth.” “Which one?”","« Allez chercher leur père à la régie. » « Laquelle ? »"):t("Her L always crossed the line below.","Son L traversait toujours la ligne du dessous."),description:e?t("Duty log, 5 August 1998, 17:47. Shallow end. Fell backwards. Reception notified.","Main courante, 5 août 1998, 17 h 47. Petit bain. Chute en arrière. Prévenu l’accueil."):t("Les Marées, station 04. Don’t forget the changing room towels. Signed Lucie.","Les Marées, poste 04. Ne pas oublier les serviettes du vestiaire. Signé Lucie.")}}const I=`<path d="M92 31 45 38 91 26Q103 14 114 21C134 27 91 50 120 51 142 47 154 60 171 74L187 80 165 78Q100 88 95 65C88 51 119 23 98 29Z
  M94 29Q111 22 114 31C116 40 95 51 104 66M96 60Q91 75 119 78M108 74Q123 48 158 70L171 75Q146 58 122 67M116 69Q143 61 159 75L143 71 150 76 129 72 133 75 117 74
  M115 23Q127 23 135 35L114 25M112 23Q127 22 133 30M94 28 57 35M121 81 117 96 118 114 106 115M122 82 119 97 120 114 127 113M130 81 140 94 118 105M141 94 133 82M140 96 115 108 108 108
  M59 115h45m-8 7h66M82 109h71M104 24h1" fill="none" stroke="#264567" stroke-width="2.9" stroke-linecap="round" stroke-linejoin="round"/>`;function C(e,t,r,a,o){return`<g transform="translate(${e} ${t}) rotate(${r}) scale(${a})" fill="${o}">
    <path d="M0 0Q34-154-2-326Q51-182 5 0Z"/>
    ${m(13,i=>{const s=i/13;return`<path transform="translate(${(8+9*Math.sin(s*3.1)).toFixed(1)} ${-26-i*22}) rotate(${(-18+s*62).toFixed(1)}) scale(${(.43+.53*Math.sin(s*3+.4)).toFixed(2)})" d="M4 3Q-68-1-131 61Q-71-34 4-14Z M0 7Q69 15 122 67Q83-6 0-12Z"/>`})}
  </g>`}const N=`<g transform="translate(231 26) scale(.7)">
  <clipPath id="pa-cover"><path d="M0 0H480V664L389 667 212 666 207 659 205 668 0 664Z"/></clipPath>
  <g clip-path="url(#pa-cover)">
    <rect width="480" height="668" fill="#953627"/>
    <path d="M0 0H480V668H0Z" fill="none" stroke="#c47b42" stroke-width="6"/>
    <circle cx="240" cy="321" r="183" fill="#e2a543"/>
    ${C(123,536,17,1.15,"#163836")}${C(440,527,-16,.96,"#23695e")}
    ${l(241,89,61,"Les Naïades",V,g,'font-weight="600"')}
    ${l(240,577,29,"BALLET NAUTIQUE",V,"Georgia,serif",'font-weight="bold" letter-spacing="2.4"')}
    <path d="M136 616H344M155 622H325" stroke="#edad6d" stroke-width="2"/>
    <circle cx="424" cy="139" r="133" fill="none" stroke="#5c2416" stroke-dasharray="112 14 239 14 52 4" stroke-width="8" opacity=".27"/>
    ${L(23,0,45,668)}${p(0,0,480,668,.88)}
    <path d="M32 517 26 664M6 48 17 311M34 644l12 6 21 5M391 7l28 3M424 8l47 2M0 45l39-43M3 51 50-2M468 570l-5 53M107 435l42-4" stroke="#ffebba" stroke-width="1.8" opacity=".52" fill="none"/>
    <path d="M-1 48 43-1H-1Z M472 669H401L481 613Z" fill="#f3d9a1" opacity=".33"/>
  </g>
  <path d="M472 669 424 661 481 613Z" fill="#432b18" filter="url(#pa-soft)" opacity=".55"/>
  <path d="M411 666 480 616 435 629Z" fill="url(#pa-stock)" stroke="#fff1cd" stroke-width="2"/>
</g>`;function W(e){const t="M0 0H265V40q-16 9 0 19v51H0V75q9-7 0-15Z";return`<g transform="translate(99 338) rotate(-5)">
    ${u(t)}
    <path d="${t}" fill="#f7e1b5" stroke="#fffbe5"/>
    <path d="M6 6H254V103H6ZM9 36H206M74 36V103M138 36V103" fill="none" stroke="${f}" stroke-width="1.5"/>
    <path d="M211 1V109" stroke="${f}" stroke-dasharray="4 3"/>
    ${l(109,28,17,"LES NAÏADES",f,"Georgia,serif",'letter-spacing="1.4" font-weight="bold"')}
    ${l(41,54,13,e("ROW","RANG"),f)}
    ${l(105,54,13,e("SEAT","PLACE"),f)}
    ${l(172,54,13,e("FARE","TARIF"),f)}
    ${l(41,87,32,"G",h,"Georgia,serif")}
    ${l(105,87,30,"23",h,"Georgia,serif")}
    ${l(172,87,21,"25 F",h,"Georgia,serif")}
    ${l(0,0,15,"Nº 094623",f,k,'transform="translate(239 55) rotate(-90)"')}
    <path d="M52 59C-5 46 8 103 43 97C78 91 68 51 34 56" stroke="${c}" stroke-width="2.4" fill="none"/>
    ${p(2,2,258,104)}
  </g>`}function B(e){const t=e(["Prelude of the Springs","Song of the Shells","Moonlight on Water","Waltz of the Deep","The Waters Return"],["Prélude des sources","Le chant des coquillages","Reflets de lune","Valse des abysses","Le retour des eaux"]);return`<g class="reel-page">
    <path d="M72 32 399 27 400 491 69 496 64 485 67 239 70 217 65 212 66 44Z" fill="url(#pa-stock)" stroke="#f8eaca" stroke-width="2"/>
    <path d="M81 49 389 46 388 476 81 478Z M85 53 385 50 384 472 85 474Z" stroke="${f}" stroke-width="1.25" fill="none"/>
    <use href="#ormes" x="202" y="58" width="68" height="55" color="${f}"/>
    ${l(236,135,13,e("THE WATER THEATRE","LE THÉÂTRE D’EAU"),f,k,'letter-spacing="2" font-weight="bold"')}
    ${l(235,184,43,"Les Naïades",h,g,'font-weight="600"')}
    ${l(232,222,21,e("Saturday","Samedi"),h,g,'font-style="italic"')}
    ${l(235,257,35,e("18 June 1994","18 juin 1994"),f,"Georgia,serif")}
    ${l(235,292,23,"20 h 30",f,k,'letter-spacing="1.6" font-weight="bold"')}
    ${p(68,34,331,453)}
    ${W(e)}
    <g transform="translate(293 254) rotate(6) scale(.49)">${I}</g>
    ${L(395,30,70,460)}
  </g>
  <g class="reel-agenda">
    <path d="M400 27 733 32 737 463 715 495 400 491Z" fill="url(#pa-stock)" stroke="#fff9df" stroke-width="2"/>
    <path d="M410 46 720 50V475L411 477Z M414 50 716 54V471L415 473Z" stroke="#29615d" stroke-width="1.25" fill="none"/>
    ${l(564,99,16,"PROGRAMME",f,k,'font-weight="bold" letter-spacing="3.5"')}
    ${t.map((r,a)=>`
      ${l(564,a===4?397:124+a*60,13,"— "+(a+1)+" —",f)}
      ${l(564,a===4?423:150+a*60,25,r,h,g,'font-weight="600"')}`).join("")}
    ${l(564,361,23,e("Five-metre dive","Plongeon de 5 m"),h,g,'font-style="italic"')}
    <path d="M572 341C415 336 441 385 574 373C731 359 694 322 539 337Q500 342 474 350" fill="none" stroke="${c}" stroke-width="3.3"/>
    <path d="M477 362Q555 401 680 350M610 337Q540 330 466 345M459 359l-19 8 16-2" stroke="${c}" fill="none" stroke-width="1.5"/>
    <path d="M495 444q9-6 18 0t18 0 18 0 18 0 18 0 18 0 18 0 18 0" fill="none" stroke="${f}" stroke-width="2"/>
    <circle cx="676" cy="90" r="23" fill="url(#pa-rust)" opacity=".56"/>
    <use href="#pa-wound" transform="translate(669 86) scale(.5)"/><use href="#pa-wound" transform="translate(682 94) scale(.45)"/>
    <path d="M696 479 717 445 736 459Z" fill="#694521" opacity=".54" filter="url(#pa-close)"/>
    <path d="M715 495 736 459 705 466Z" fill="url(#pa-stock)" stroke="#fcfadd"/>
    ${p(400,34,330,452)}${L(401,29,77,461)}
  </g>`}function J({open:e,t,images:r,sizes:a}){let o="";return!e&&r.gala&&(o=`<g transform="rotate(8 405 260)">
      ${R(r.gala,285,122,460,296,a.gala)}
    </g>`),{art:e?B(t):`${o}<g transform="rotate(-4 400 260)">${u("M231 26H567V491H231Z")}${N}</g>`,thought:e?t("We had dinner afterwards.","On avait dîné après."):t("There’s a ticket in the fold.","Il y a un billet dans le pli."),description:e?t("Les Naïades. Saturday 18 June 1994, 20:30. The five-metre dive is circled. A heron marks row G, seat 23.","Les Naïades. Samedi 18 juin 1994, 20 h 30. Le plongeon de 5 m est entouré. Un héron marque le rang G, place 23."):t("The folded red programme for Les Naïades, with a gold sun behind two palms.","Le programme rouge des Naïades, plié. Un soleil doré derrière deux palmes.")}}const E="./investigation/";function Z(e,t,r,a=!1){return`<g transform="translate(${e} ${t}) scale(${r})" fill="${a?"none":"#234953"}" stroke-linejoin="round" stroke="${a?c:"#b3c9b0"}" stroke-width="3">
    <path d="M1 1H268L271 8 280 10 278 16 293 24 294 31 306 29 311 36 323 34V151H1Z"/>
    <path d="M262 3 268 10 276 12 274 18 287 27 290 35 304 34 312 40 320 37" stroke="${a?c:"#c98c5d"}" fill="none" stroke-width="5"/>
    <g fill="${a?"none":V}" stroke="${a?c:"none"}" transform="translate(161 75) scale(1 -1)">
      <path transform="translate(-121 -69)" d="M10 10H80L96 26V69L81 84H34V104H96V125H11V63H71V32H10Z"/>
      <path transform="translate(13 -58)" d="M0 0H19V63L46 18 70 63V0H92V100H71L46 56 22 100H0Z"/>
    </g>
    ${[20,302].map(o=>`<circle cx="${o}" cy="74" r="7" fill="${a?"none":"url(#pa-brass)"}"/><path d="M${o-4} 77l8-6"/>`).join("")}
  </g>`}function X({images:e,sizes:t,t:r}){const a="M32 84H354V410L347 418H32Z",o="M460 44H751L760 49V408L754 412H460Z",i=r("18 June 1994","18 juin 1994"),s=`<g transform="translate(609 199)" stroke="#d7bb8d" fill="none">
    <circle r="120" stroke-width="7"/><circle r="110" stroke-width="3"/><circle r="27" stroke-width="5"/>
    ${m(6,d=>`<g transform="rotate(${60*d})"><circle cx="69" r="30" stroke-width="5"/>
      <path d="M46 9A24 24 0 0 0 91 5" stroke-width="2"/></g>`)}
    <circle r="7"/><path d="M3-7v-8h-6v8"/>
  </g>`;return{art:`<g class="reel-left"><g transform="rotate(-5 195 251)">
      ${u(a)}<path d="${a}" fill="url(#pa-stock)" stroke="#fff9e6"/>
      ${H(e.gala,46,99,294,245,t.gala)||`<g transform="translate(-6 93) scale(.5)">${N}</g>`}
      ${l(193,386,27,"Les Naïades",f,g,'font-weight="600" letter-spacing="1.1"')}
      <g transform="rotate(6 244 416)">
        <path d="M65 403H356V462L332 469H65Z" fill="#332218" filter="url(#pa-soft)" opacity=".55"/>
        <path d="M65 398H350L347 402 357 404 355 433 349 438 353 444 345 452 348 460H65Z" fill="#eed8ac" stroke="#fff0d0"/>
        <path d="M69 404H350M69 454H346" stroke="${f}" stroke-width="2"/>
        ${l(210,441,30,i,f,"Georgia,serif")}
        ${p(67,398,282,62)}
      </g>
    </g></g>
    <g class="reel-right"><g transform="rotate(4 607 240)">
      ${u(o)}<path d="${o}" fill="url(#pa-stock)" stroke="#fff8d8"/>
      ${H(e.spools,474,57,272,283,t.spools)||`<rect x="474" y="58" width="271" height="282" fill="#25252b"/>${s}`}
      ${l(611,378,27,"La Régie",h,g,'font-style="italic" font-weight="600"')}
      <g transform="translate(430 408) rotate(-8)">
        <path d="M0 0H319V89H0Z" fill="#3b221d" stroke="#daa969" stroke-width="1.3"/>
        ${m(4,d=>`<rect x="${10+77*d}" y="15" width="67" height="51" fill="#723b1d" stroke="#1b1010"/>
          <path d="M${14+77*d} 6h9M${14+77*d} 81h9" stroke="#fff1cd" stroke-width="6"/>`)}
        <path d="M74 8 157 74M73 80 165 4M68 79 157 8" stroke="#f4e3b2" opacity=".8" fill="none" stroke-width="3"/>
        ${p(0,0,319,87)}
        ${n(232,62,20,"16 mm",V,k,'transform="rotate(-7 232 62)"')}
      </g>
    </g></g>`,thought:r("Papa’s film.","Le film de Papa."),description:r(`Les Naïades, ${i}. The programme beside the film viewer.`,`Les Naïades, ${i}. Le programme à côté de la visionneuse.`)}}const Y=`
  ${$("wash","0:253939 .18:4e7169 .32:3a736c .55:60988f .63:467366 .87:83ae98 1:376d68",'x2=".08" y2="1"')}
  ${$("light","0:9cbcb1 .24:f0e8c1 .57:ffffd4 .85:c1c6a9 1:7c8b7c")}
  ${$("pool","0:173232 .43:609588 .6:8fb1a0 .91:c5bda0 1:564b38",'x2=".86" y2=".41"')}
  ${$("foam","0:fdf9d8 .32:fffde8 .63:bde1d6 .88:e4eed5 1:86ab9c",'x2=".11" y2="1"')}
  ${$("suit","0:351f1d .52:86332a .72:a85536 .95:b67542 1:ce9f60")}
  ${$("shade","0:1c2928 .54:513526 .86:995430 .95:d89455 1:ffd985")}
  <radialGradient id="pa-gate">
    <stop stop-color="#fadc9e" stop-opacity=".1"/><stop offset=".74" stop-color="#f8eabd" stop-opacity="0"/>
    <stop offset=".93" stop-color="#240c11" stop-opacity=".28"/><stop offset="1" stop-color="#29160e" stop-opacity=".44"/>
  </radialGradient>
  <g id="pa-cap">
    <path d="M-75 31Q-81-13-52-43C-22-70 31-63 54-41Q80-16 74 31Q41 44-19 38L-54 41Z" fill="url(#pa-light)"/>
    <path d="M-72 26Q-11 37 74 24M-69 31Q0 41 72 29" stroke="#48737a" stroke-width="3" fill="none"/>
    <path d="M-49 26Q-56-35-16-56M-44 27Q-49-33-10-56M53 28Q66-19 23-53M46 26Q57-27 21-51M-19-2Q-8 5-6 17M-12-1l6 8M18 18l11-23" stroke="#837451" stroke-width="2.1" fill="none"/>
    <path d="M-62-4Q-49-47-19-47L-43-24ZM-2-37Q11-50 30-32L4-35Z" fill="#ffffdf"/>
  </g>`,z=`<rect width="218" height="162" fill="url(#pa-pool)"/>
  <path d="M0 0H218V21L0 51ZM0 132H187V151H0Z" fill="#294549"/>
  <path d="M12 128V111C12 16 103 20 103 97V114M115 113V99C115 9 204 2 204 83V123" fill="none" stroke="#d3ba83" stroke-width="6" opacity=".7"/>
  <path d="M6 4V162M26 0V162M61 0V162M172 0V162M199 0V162M210 0V162M0 51 218 18M0 70 218 48M0 110 218 102" stroke="#39514c" stroke-width="4" opacity=".83" fill="none"/>
  <path d="M0 34 218 4M29 0V93M176 0V96M214 0V130" stroke="#fddaa0" stroke-width="2" opacity=".74" fill="none"/>
  <path d="M43 149L51 111Q54 95 73 93Q90 90 91 80Q86 75 84 60C81 23 132 22 130 51Q129 69 119 78L121 85Q122 90 140 94Q153 96 157 107L168 150Z" fill="url(#pa-shade)"/>
  <path d="M92 74 98 75 103 89 98 83ZM123 68Q113 87 133 92M82 61Q86 76 90 76" fill="#a06d44" opacity=".8"/>
  <path d="M58 148Q69 123 61 98L71 95Q79 127 104 126Q127 123 136 94L145 98Q137 121 150 148Z" fill="url(#pa-suit)"/>
  <path d="M143 97Q137 110 144 129M73 94Q81 128 107 127" stroke="#e0a25d" stroke-width="1.3" opacity=".8" fill="none"/>
  <use href="#pa-cap" transform="translate(107 49) rotate(8) scale(.355)"/>
  <path d="M0 130H218V162H0Z" fill="#3c5954"/>
  <path d="M0 123H218V131H0Z" fill="url(#pa-brass)"/>
  <path d="M14 162V106C18 84 53 89 53 111V162M158 162V106C159 84 195 89 197 109V162" stroke="#4f402a" stroke-width="10" fill="none"/>
  <path d="M15 162V106C18 84 54 89 54 111V162M159 162V106C159 84 195 89 198 109V162" stroke="url(#pa-brass)" stroke-width="8" fill="none"/>
  <path d="M18 162V108M56 133V162M161 128V162M201 121V162" stroke="#fffacc" stroke-width="1.9" opacity=".74"/>
  ${Z(77,129,.2)}`,_=`<rect width="218" height="162" fill="url(#pa-wash)"/>
  <path d="M0 10Q42 3 109 10T218 8V13Q179 22 158 18T0 17ZM0 32Q97 31 208 22L112 32 195 34 64 37 95 34Z" fill="#c6a568" opacity=".56"/>
  <path d="M0 121Q33 135 107 127T218 116V144L143 150 177 144 139 142 154 136Q111 130 0 142Z" fill="#4a8f88"/>
  <path d="M0 87Q42 93 98 88T218 85V137L0 160Z" fill="#6baaa0" opacity=".4"/>
  <path d="M0 98q16 4 38-1T86 98M61 133l43-3M124 53q39-8 65 1M9 34h36M146 126l41 2M0 152l81-6M174 114l35-2" stroke="#c1d1b3" stroke-width="2.5" opacity=".62" fill="none"/>
  <path d="M1 22Q43 28 93 24T215 20M105 155Q117 157 164 152T214 154M10 144 45 138 37 142 64 141M8 52l11 1 36-2M189 63l29 2" stroke="#224547" stroke-width="1.5" fill="none"/>
  <path d="M2 57h35M24 64 57 62M21 25l23-1M158 15h18M173 49h12M13 20l22 2M158 148h21M128 151l7-1" stroke="#f5ebc3" opacity=".74" stroke-width="1.9"/>`,K=`<ellipse cx="106" cy="106" rx="96" ry="22" fill="#7fac9f"/>
  <path d="M6 102Q52 110 77 100T175 91L214 103 151 121Q44 130 6 102Z" fill="#bad5c4"/>
  <path d="M5 104Q73 105 13 61Q43 63 55 82Q58 62 49 48Q71 56 70 89Q86 77 54 26Q85 38 86 66
    Q87 44 71 26Q99 42 100 74Q112 48 110 18Q118 40 112 56Q130 51 136 19Q140 43 118 68Q135 64 157 48Q147 63 148 76
    Q169 49 188 52Q151 74 159 88Q165 75 189 76Q173 81 173 87Q189 81 206 90Q175 86 180 104Q164 131 5 104Z" fill="url(#pa-foam)" opacity=".84"/>
  <path d="M38 107Q76 105 67 85Q80 98 87 90L72 67Q89 75 90 87L101 77 104 87Q133 58 122 90
    Q151 72 148 81L139 96Q162 90 173 94L157 99 180 105Q112 117 38 107Z" fill="#fffadc"/>
  <path d="M22 116Q74 131 105 124T202 115M10 105 29 107M73 114l42 3M131 114l18-1M33 126Q58 136 116 131M117 136q19 1 45-6M52 93Q42 75 21 73M95 50Q89 35 82 32M141 48Q145 37 144 28M163 72Q176 61 192 61" stroke="#f0f3db" stroke-width="2" fill="none"/>
  <path d="${m(83,e=>`M${e*31%210+4} ${e*e*17%98+9}l${e%3-1} ${e%4+1}`)}" stroke="#fff7d9" stroke-linecap="round" stroke-width="1.7" opacity=".87"/>`,ee=`<path d="M19 97Q113 57 202 96Q133 130 19 97" fill="#77b8a2"/>
  <use href="#pa-cap" transform="translate(111 80) rotate(2) scale(.48)"/>
  <path d="M11 94Q53 85 81 88T149 86Q169 93 209 87L196 103Q170 106 133 101T12 98Z" fill="#5c8c84"/>
  <path d="M35 88Q87 98 128 89T205 88M9 96Q46 108 86 99T179 97M53 109Q131 116 143 106" stroke="#dadfc2" stroke-width="3" fill="none"/>
  <path d="M28 105 42 106M130 102Q171 95 201 99M39 106 53 105M18 95Q23 88 34 92M150 76l12 2M72 85 65 82M86 89l19 2" fill="none" stroke="#f9f8d7" stroke-width="2"/>
  <path d="M27 89q14-17 43-7M164 76Q184 75 205 87M22 112Q55 126 88 122M96 124Q144 126 179 110" stroke="#335e5e" stroke-width="2.8" opacity=".8" fill="none"/>
  <path d="M114 57q4 6 3 13m19 4 1 6" fill="none" stroke="#ffffea" stroke-width="2"/>`;function te(e){return`<g transform="translate(${50+241*e} 119)">
    ${e===0?z:_+(e===1?K:ee)}
    <rect width="218" height="162" fill="url(#pa-gate)"/>
    ${p(0,0,218,162,1)}
    <path d="M0 0H218V162H0Z" stroke="#271b15" stroke-width="6" fill="none"/>
    <path d="M13 1L12 160M162 1 161 162" stroke="#ffefdb" opacity=".25"/>
  </g>`}function O(e){const t="M51 361 103 330H316L367 359V488H51Z";return`<g class="reel-left reel-join">
        ${u(t)}
        <path d="${t}" fill="#bf8949" stroke="#eac388"/>
        <path d="M51 362 211 443 367 359V486H51Z" fill="#d5aa72" stroke="#fae2b4"/>
        <path d="M51 488 174 403 249 404 366 488Z" fill="#deba81" stroke="#f9dda5"/>
        <path d="M51 361 134 335H279L363 361 240 424H175Z" fill="#9e6132" opacity=".61" filter="url(#pa-close)"/>
        <path d="M51 361 104 330H316L366 359 241 417H175Z" fill="#e2be86" stroke="#fbdfab"/>
        ${n(73,452,43,e("Offcuts","Chutes"),h,y,'transform="rotate(-8 73 452)"')}
        ${p(52,360,315,127)}
        ${Z(222,372,.53)}
      </g>
      <g class="reel-right reel-join">
        <path d="M414 345H743V486H414Z" fill="url(#pa-pale)" stroke="#f8ebca" opacity=".8"/>
        <path d="M419 351H738M419 477H742" stroke="#c8964f" stroke-width="1.5"/>
        ${Z(432,372,.53,!0)}
        ${n(622,429,22,e("Enamel","Émail"),c,b)}
        <path d="M688 403Q684 369 603 380l12-6m-12 6 13 3" fill="none" stroke="${c}" stroke-width="2.1"/>
        ${p(415,346,327,138)}
      </g>`}function ae({t:e}){return{art:`<defs>${Y}</defs>
      <path d="M63 27H742V135H63Z" fill="url(#pa-pale)" stroke="#faf3c6"/>
      ${l(193,74,30,e("18 June 1994","18 juin 1994"),c,b,'font-weight="600"')}
      ${n(353,75,31,e("Edited by","Montage ·"),c,y)}
      ${G(511,73,.65,c)}${n(616,76,34,"Vignal",c,y)}
      ${p(64,29,675,82)}
      <g class="reel-frames">
        <path d="M27 89H776V311H27Z" fill="#271b15" stroke="#af8456" stroke-width="2"/>
        ${m(3,te)}
        ${m(3,t=>`<path d="M${38+241*t} 104h24M${38+241*t} 296h24" stroke="#ecd5ae" stroke-width="12"/>
          ${n(237+241*t,301,14,String(91+t),"#ddab73")}`)}
        <path d="M277 90 291 90 276 309H261Z" fill="#bba75f" stroke="#f3edc7" opacity=".45"/>
        <path d="M287 106Q262 172 270 301M286 98l-7 11 2 4" stroke="#f1edc5" fill="none" opacity=".74"/>
      </g>
      ${O(e)}`,thought:e("“Marie, wait.” Four years before the fall.","« Marie, attends. » Quatre ans avant la chute."),description:e("18 June 1994. Edited by Lucie Vignal. A white cap at the top, a splash, the cap coming up. Under the splash, “Marie, wait.” The offcuts envelope bears a chipped 5 m plate.","18 juin 1994. Montage · Lucie Vignal. Un bonnet blanc tout en haut, une gerbe d’eau, le bonnet qui refait surface. Sous le plongeon, « Marie, attends. » Sur l’enveloppe des chutes, la plaque ébréchée de 5 m.")}}function re({t:e,images:t,sizes:r,called:a}){const o=t["haut-plongeoir"],i=o?e("My photograph","Ma photo"):e("Wide proof","Épreuve d’ensemble"),s=e("[We both laugh. One of us gets the hiccups.]","[Nos deux rires. L’une de nous a le hoquet.]"),d=a?"":e(" [The phone rings again.]"," [Le téléphone sonne à nouveau.]");return{art:`<g class="reel-pair">${O(e)}</g>
    <g class="reel-frames">
      <path d="M19 30H780V350H19Z" fill="#221b17" stroke="#b48557" stroke-width="2"/>
      ${m(2,M=>`<g transform="translate(${35+376*M} 57)">
        ${H(E+"dive-"+(M+1)+".webp",0,0,352,264)}
        <rect width="352" height="264" rx="6" stroke="#281e17" stroke-width="4" fill="none"/>
        <path d="M3-13h29M3 279h29" stroke="#f8eaca" stroke-width="14"/>
        ${n(325,284,15,"0"+(M+1),"#ddb784")}
      </g>`)}
      <path d="M404 31 419 31 401 349H387Z" fill="#e4d7a8" stroke="#fff9db" opacity=".38"/>
    </g>
    <g class="reel-proof">
      <g transform="translate(200 343) rotate(-3)">
        ${u("M0 0H410V167H0Z")}
        <rect width="410" height="167" fill="url(#pa-stock)" stroke="#fff1cb"/>
        ${o?"":`<rect x="6" y="6" width="398" height="155" fill="none" stroke="${f}" stroke-width="2" stroke-dasharray="7 3"/>`}
        ${H(o||E+"height.webp",13,14,207,138,r["haut-plongeoir"])}
        ${Z(267,26,.36)}
        ${l(313,122,22,i,o?h:f,b,'font-weight="600"')}
        ${p(220,7,174,151)}
      </g>
    </g>`,thought:e("We traded caps. Lucie dived. I climbed down.","On a échangé nos bonnets. Lucie a plongé. Je suis redescendue."),soundCaption:s+d,description:`${i}. `+e("The chip in the blue 5 m plate lines up. We traded caps. My bare feet are still on the ladder as Lucie dives. She left me the whole splash.","L’éclat de l’émail bleu des 5 m coïncide. On a échangé nos bonnets. Mes pieds nus sont encore sur l’échelle quand Lucie plonge. Elle m’a laissé toute la gerbe d’eau.")}}function oe(e){return e.back?re(e):e.open?ae(e):X(e)}const x="M53 39 378 40 738 39 747 44 747 479 711 480 586 479 526 481 55 479Z",A=`<use href="#pa-wound" transform="translate(397 72) scale(.93)"/>
  <use href="#pa-wound" transform="translate(402 264) rotate(-21) scale(.78)"/>`;function le({open:e,t,images:r,sizes:a}){if(!e){const s="M38 31H762V488H38Z",d=`<path d="M58 53H742V460H58Z" fill="#576965"/>
      <path d="M58 113H742M58 409H742M276 53V460M546 53V460" stroke="#1b2926" stroke-width="2"/>
      <path d="M58 115H742M58 411H742M278 53V460M548 53V460" stroke="#8c9c8b" stroke-width="2"/>
      <g transform="translate(120 71) scale(.7)" opacity=".96">
        <path d="${x}" fill="#91a591" opacity=".54" filter="url(#pa-close)"/>
        ${A}
      </g>${p(58,53,684,407)}`;return{art:`<g transform="rotate(-1.6 400 260)">${r.card?R(r.card,54,49,692,412,a.card):`${u(s)}<path d="${s}" fill="url(#pa-stock)" stroke="#fff4d8"/>${d}`}</g>`,thought:t("Two pinholes.","Deux trous de punaise."),description:t("A patch beside the telephone has kept its colour. A pinhole near the top, another in the middle.","Près du téléphone, un rectangle a gardé sa couleur. Un trou de punaise en haut, un autre au milieu.")}}const o=t(["Her father and her sister Lucie thank the staff","of the Piscine des Ormes and everyone","who shared in their grief."],["Son père et sa sœur Lucie remercient","le personnel de la piscine des Ormes et tous ceux","qui ont pris part à leur peine."]),i=t("In memory of","À la mémoire de");return{art:`<g transform="rotate(-.47 400 260)">
      ${u(x)}
      <path d="${x}" fill="url(#pa-stock)" stroke="#fff8e4"/>
      <path d="M54 43H745V477H54Z" fill="#fffbf0" opacity=".52"/>
      <path d="M66 51H733V468H66Z M72 57H727V462H72Z" fill="none" stroke="#302e28" stroke-width="1.3"/>
      <path d="M65 52H734" stroke="#302e28" stroke-width="5.6"/>
      <g class="reel-ink">
        ${l(400,131,32,i,"#272621",g,'font-style="italic" font-weight="500"')}
        ${l(400,199,67,"Marie Vignal","#201f1e",g,'font-weight="600" letter-spacing="1.4"')}
        ${l(400,238,25,"1979 – 1998","#302e28","Georgia,serif",'letter-spacing="1.7"')}
        ${o.map((s,d)=>l(400,322+d*37,30,s,"#22211f",g,'font-weight="500"')).join("")}
      </g>
      <g fill="#b68e4e" opacity=".41" filter="url(#pa-close)">
        <path d="M55 349l12 9 7 28-5 15-14 19Z M727 116l19 9v64l-12-6-3-31Z M596 462l37-2 15 13-38 6Z"/>
      </g>
      <g fill="none" stroke-linecap="round">
        <path d="M55 365q7-4 6 6t-3 17q-7 6-2 11l-2 10M57 373l-8 12 7-2 2 7M54 389q-4 12 7 13" stroke="#aa7037" stroke-width="1.8" opacity=".82"/>
        <path d="M54 380l3-6 2 11-2 15 5-6 M735 134l5 8-1 20 5-3 M610 473l23-1 6-4" stroke="#fff9d8" stroke-width="2.1"/>
        <path d="M730 126l1 7 4 3 1 36 7 14 M600 466l11 6 16-2 9 6m-15-9 13-4" stroke="#89522a" opacity=".66"/>
        <path d="M737 130l1 4M732 147l2 5M634 465l-6-1M622 477h4" stroke="#797652" stroke-width="2" opacity=".58"/>
      </g>
      ${p(54,41,691,438,.45)}${A}
    </g>`,thought:"",description:`${i} Marie Vignal, 1979 – 1998. ${o.join(" ")} `+t("A second tack hole in the middle. Three traces of glue along the edges.","Un deuxième trou de punaise au milieu. Trois traces de colle sur les bords.")}}const ie=`<style>
  .reel-pair,.reel-lift{visibility:hidden}
  .reel-lift{transform-origin:390px 117px}
  .reel-page,.reel-agenda{transform-origin:400px 260px}
  @media (prefers-reduced-motion:no-preference){
    .reel-left,.reel-right{transition:transform .12s ease-out}
    .reel-join{--distance:105px}
    .reel-pair .reel-join{transition:none}
    .reel-left{--side:1}
    .reel-right{--side:-1}
    .reel-left,.reel-right{transform:translateX(calc(var(--side) * var(--distance,52px) * var(--pull,0)))}
    .revealing .reel-left,.revealing .reel-right{transform:none}
    .revealing .reel-lift{animation:reel-lift .48s ease-in both}
    .concealing .reel-lift{animation:reel-lift .37s ease-out reverse both}
    .revealing .reel-carbon{animation:reel-develop .62s .09s ease-out both}
    .concealing .reel-carbon{animation:reel-develop .29s ease-in reverse both}
    .revealing .reel-page{animation:reel-open .56s ease-out both}
    .concealing .reel-page{animation:reel-open .39s ease-in reverse both}
    .revealing .reel-agenda{animation:reel-open .48s .08s ease-out both}
    .concealing .reel-agenda{animation:reel-open .35s ease-in reverse both}
    .revealing .reel-frames{animation:reel-splice .51s ease-out both}
    .concealing .reel-frames{animation:reel-splice .33s ease-in reverse both}
    .revealing .reel-pair .reel-join{animation:reel-register .63s ease-in-out both}
    .concealing .reel-pair .reel-join{animation:reel-register .46s ease-in-out reverse both}
    .revealing .reel-proof{animation:reel-splice .39s .42s ease-out both}
    .concealing .reel-proof{animation:reel-splice .29s ease-in reverse both}
    .revealing .reel-ink{animation:reel-develop 1.05s .07s ease-out both}
    .concealing .reel-ink{animation:reel-develop .51s ease-in reverse both}
  }
  @keyframes reel-open{
    from{transform:scaleX(.06) skewY(-6deg);opacity:.2}
    to{transform:none;opacity:1}
  }
  @keyframes reel-lift{
    from{visibility:visible;transform:none}
    98%{visibility:visible;transform:scaleY(.04) skewX(5deg)}
    to{visibility:hidden;transform:scaleY(.01)}
  }
  @keyframes reel-splice{
    from{opacity:0;transform:translateY(25px)}
    to{opacity:1;transform:none}
  }
  @keyframes reel-register{
    from{visibility:visible;transform:translateX(calc(var(--side) * var(--distance) * var(--pull,0)))}
    55%,71%{visibility:visible;opacity:1;transform:translateX(calc(var(--side) * var(--distance)))}
    to{visibility:hidden;opacity:0;transform:translateX(calc(var(--side) * var(--distance)))}
  }
  @keyframes reel-develop{from{opacity:0}to{opacity:1}}
</style>`;let se=0;function fe({subject:e,index:t=0,open:r=t>0,back:a=t===2,french:o=!1,called:i=!1,images:s={},sizes:d={}}){const M=(q,P)=>o?P:q,{art:w,...Q}={log:F,gala:J,spools:oe,card:le}[e]({open:r,back:a,t:M,images:s,sizes:d,called:i});return{svg:`<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" viewBox="0 0 800 520" width="100%" height="100%"
      style="font-family:Helvetica Neue,Arial,sans-serif;font-weight:400;text-shadow:none;text-transform:none;letter-spacing:normal">
      <defs>${D}</defs>${ie}${w}
    </svg>`.replace(/(id="|#)pa-/g,`$1pa${++se}-`),...Q}}export{fe as renderPaper,G as signature};
