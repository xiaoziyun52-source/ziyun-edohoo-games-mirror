const b=`<g fill="#245484">
  <path d="M4 23Q15 45 34 48C49 40 56 34 73 29L54 25 83 21Q76 8 51 9Q75-1 104 22L118 23 179 8 125 30
    Q109 50 71 52L59 63 58 54 35 54Q19 65 15 83Q11 69 22 51Q6 41 4 23Z"/>
  <path fill="#fff1b4" d="M30 50C71 45 74 31 121 29Q111 46 72 49L52 51ZM67 9 93 21 84 19Z"/>
  <path d="M100 35Q82 51 57 42L83 37ZM102 29Q95 37 100 41Q91 37 102 29M125 30 110 34 126 32Z"/>
  <circle cx="110" cy="27.5" r="3" fill="#fff1b4"/><circle cx="111" cy="27.5" r="1.5"/>
  <path d="M36 67Q66 72 123 50M74 68Q97 66 138 48M34 59Q45 57 50 58M120 59 140 51" fill="none" stroke="#245484" stroke-width="2.1"/>
</g>`,f=(e,s)=>Array.from({length:e},(t,r)=>s(r)).join("");function i(e,s,t=1,r=0){return`<linearGradient id="sis-${e}" x2="${t}" y2="${r}">${s.split(" ").map(a=>{const[l,o,d=1]=a.split(":");return`<stop offset="${l}" stop-color="#${o}" stop-opacity="${d}"/>`}).join("")}</linearGradient>`}function n(e,s,t,r,a,l=1){return e?`<image href="${e.replaceAll("&","&amp;").replaceAll('"',"&quot;").replaceAll("<","&lt;")}" x="${s}" y="${t}" width="${r}" height="${a}" opacity="${l}" preserveAspectRatio="xMidYMid slice"/>`:""}const x=`
${i("ivory","0:ae8756 .03:e6d9bb .17:fff8df .59:f4ecd6 .79:e5ceab .87:fff0d6 1:c6a37a",.91,.24)}
${i("brass","0:583414 .04:a87535 .18:f4ca76 .27:fff5bc .34:e1b463 .52:957044 .77:e1bf75 .94:ac752d 1:6b381a",.95,.19)}
${i("reel","0:222226:.61 .16:f3ac58:.22 .26:ffe5b9:.31 .32:e8a76a:.09 .67:422835:.04 1:071734:.42",.91,.42)}
${i("glass","0:edf4df:.05 .16:ffd9a1:.12 .166:ffeece:.29 .218:f9e3ca:.13 .22:edffff:0 .66:fff:0 .73:daf2ff:.11 .737:ffe:.02 1:adcadd:.04",.88,.21)}
<radialGradient id="sis-falloff">
  <stop offset=".46" stop-color="#0e151d" stop-opacity="0"/>
  <stop offset="1" stop-color="#090e1b" stop-opacity=".55"/>
</radialGradient>
<filter id="sis-dust" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB">
  <feTurbulence baseFrequency=".72" type="fractalNoise" numOctaves="3" seed="41" stitchTiles="stitch"/>
  <feColorMatrix values="3.3 0 0 0 -1.15 3.3 0 0 0 -1.15 3.3 0 0 0 -1.15 0 0 0 0 1"/>
</filter>
<pattern id="sis-fibre" width="139" height="139" patternUnits="userSpaceOnUse">
  <rect width="139" height="139" filter="url(#sis-dust)"/>
  <path d="M37 1v.2M3 81l1 .7M95 64v.3M33 53l2-1M59 22l1 .1M82 88l1-.3M24 13v.2M132 45h1" stroke="#f8efde" stroke-linecap="round"/>
</pattern>
<filter id="sis-wear" x="-4%" y="-8%" width="110%" height="123%">
  <feTurbulence type="fractalNoise" baseFrequency=".13" numOctaves="2" result="tooth"/>
  <feDisplacementMap in="SourceGraphic" in2="tooth" scale="4" xChannelSelector="R" yChannelSelector="B"/>
</filter>
<filter id="sis-soft" x="-25%" y="-55%" width="160%" height="220%"><feGaussianBlur stdDeviation="7"/></filter>
<filter id="sis-soft-edge" x="-25%" y="-40%" width="160%" height="200%"><feGaussianBlur stdDeviation="1.85"/></filter>`;function c(e,s,t,r){return`<g transform="translate(${e} ${s})">
    <rect width="${t}" height="${r}" fill="url(#sis-reel)" style="mix-blend-mode:soft-light"/>
    <rect width="${t}" height="${r}" fill="url(#sis-fibre)" opacity=".32" style="mix-blend-mode:soft-light"/>
  </g>`}function u(e,s){return`<rect x="5" y="4" width="790" height="512" fill="url(#sis-ivory)" stroke="#b29570" stroke-width="1.6"/>
  <clipPath id="sis-image"><path d="M18 17H782V502H18Z"/></clipPath>
  <g clip-path="url(#sis-image)">
    <rect x="18" y="17" width="764" height="485" fill="url(#sis-${s})"/>
    ${e}
    <rect x="18" y="17" width="764" height="485" fill="url(#sis-glass)"/>
  </g>
  <path d="M18 502V17H782" stroke="#612d13" stroke-opacity=".63" stroke-width="2.1" fill="none"/>
  ${c(5,4,790,512)}`}const h=e=>"M-110 18Q-107 131-61 152L-25 170Q-8 177 15 173L25 170 "+(e?"30 163 39 166 ":"")+"62 151Q107 128 110 18Z",Q=`
${i("felt","0:0a131a .12:20334a .4:20364b .82:111e2a .89:070d14 .9:38261e .92:744e32 1:201716",0,1)}
${i("silver","0:312c2c .025:746758 .058:efdebc .12:fff8de .17:918977 .21:383734 .235:afa18b .27:9a8872 .35:545a59 .362:c1c3ba .45:e2dfd1 .485:edece9 .55:a0a9ad .577:4c5358 .614:282f35 .66:47505a .68:adc1c8 .73:edf8fe .756:868f98 .837:353840 .903:8e9091 .94:e2d6c6 .966:fff1db 1:565253")}
${i("inset","0:201715 .06:6f5c46 .28:dbcbab .42:4e4033 .52:282524 .78:514a46 .97:daceb0 1:7c6a51")}
${i("edge","0:191714 .07:746350 .23:fde6bc .28:fffbea .38:d3ccba .47:37352e .67:403c38 .77:b9bbad .84:f9fcf3 .94:616a69 1:272c2e",0,1)}
${i("shade","0:1f1b1b:.25 .084:050909:.01 .12:fffcc9:.33 .28:fdffff:.17 .54:437185:.04 .73:0d2843:.57 .85:101721:.92 .91:adccdc:.46 .98:fff6d2:.91 1:17171f",0,1)}
${i("wood","0:0e1212 .05:364044 .08:242220 .39:171819 .74:363130 .932:161517 .953:413936 1:18171a")}
<path id="sis-bowl" d="${h(!0)}"/>
<path id="sis-smooth" d="${h(!1)}"/>
<clipPath id="sis-cut"><use href="#sis-bowl"/></clipPath>
<clipPath id="sis-round"><use href="#sis-smooth"/></clipPath>
<path id="sis-handle" d="M98 64C141 14 176 60 146 99Q109 137 70 141"/>
<g id="sis-ear" stroke-linecap="round" fill="none">
  <use href="#sis-handle" stroke="#111922" stroke-width="20"/>
  <use href="#sis-handle" stroke="url(#sis-silver)" stroke-width="17"/>
  <use href="#sis-handle" stroke="url(#sis-edge)" stroke-width="10" opacity=".8"/>
  <use href="#sis-handle" stroke="#fff4d7" stroke-width="2.8" transform="translate(0 -5.3)"/>
  <use href="#sis-handle" stroke="#0f171c" stroke-width="2.1" transform="translate(0 5.3)"/>
  <ellipse cx="149" cy="58" rx="8" ry="12" stroke="url(#sis-brass)" stroke-width="3.7" transform="rotate(-39 149 58)"/>
</g>`,g=`<g transform="translate(-34 83) rotate(-8) scale(.92)" fill="#f2eddd" opacity=".91">
  <path d="M3 54C12 28 38 32 47 24Q46 41 36 42C51 43 57 29 44 14C28-7 54-22 67-8L74-9 85-1 67-2C59-5 52-4 56 6C89 53 34 65 3 54Z"/>
  <path d="M18 51 39 34 33 43 42 39Q32 51 18 51M55 39Q68 28 55 15Q73 36 51 45" fill="#929892"/>
  <path d="M10 58H74M-2 62H37m6 0h32M14 66H53" stroke="#f0ebcd" stroke-width="1.4"/>
  <path d="M68-7 74-8 85-1 67-2Z" fill="#d9a14b"/>
  <circle cx="63" cy="-7" r="1.9" fill="#212829"/>
</g>`;function k(e,s=!0){return`<use href="#sis-ear"/><use href="#sis-ear" transform="scale(-1 1)"/>
  <path d="M-25 166Q-9 190-15 209L-23 222V240L-16 246Q-18 280-59 292L-80 304V316H80V304L59 292Q18 280 16 246L23 240V222L15 209Q9 190 25 166Z" fill="url(#sis-silver)" stroke="#393d44" stroke-width="1.6"/>
  <path d="M-25 221Q0 232 25 221V244Q0 255-25 244Z" fill="url(#sis-brass)"/>
  <path d="M-25 223Q0 234 25 223M-25 239Q0 249 25 239M-56 292Q0 302 56 292" stroke="#fff7d3" fill="none" stroke-width="2.6"/>
  <path d="M-80 303Q0 315 80 303V316Q0 322-80 316Z" fill="url(#sis-edge)"/>
  <use href="#sis-${s?"bowl":"smooth"}" fill="url(#sis-silver)" stroke="#35383e" stroke-width="2.1"/>
  <g clip-path="url(#sis-${s?"cut":"round"})">
    <path d="M-125 68Q22 45 132 58V119Q19 178-126 103Z" fill="#163a48" opacity=".41"/>
    <path d="M-108 80Q-50 74-11 60M-112 85Q-34 75-14 68M42 54Q84 47 114 60M32 58Q84 53 114 65M-116 106Q-20 142 122 90" fill="none" stroke="#ffedc8" stroke-opacity=".67" stroke-width="2"/>
    <path d="M-101 111Q-34 146 18 117T124 94M-108 122Q4 185 128 80" fill="none" stroke="#091f2c" stroke-opacity=".69" stroke-width="9"/>
    <path d="M-110 41Q0 51 110 41V185H-114Z" fill="url(#sis-shade)"/>
    <path d="M-90 52Q-82 132-42 149M-78 62Q-73 118-45 140M94 51Q84 124 55 137M89 104Q79 130 62 139M-52 151Q-10 174 23 157" stroke="#f7e7c2" stroke-width="2.1" fill="none" opacity=".57"/>
    ${e}
    ${s?`<path d="M21 160 32 147 50 153 38 166 22 174Z" fill="#141d28" opacity=".79"/>
    <path d="M17 169 30 158 39 161 51 153 39 166 30 163 25 171Z" fill="#f7e8c1"/>
    <path d="M14 162 25 147 40 144M42 150 54 146M37 147 43 142" stroke="#9e8d7e" fill="none" stroke-width="1.4"/>`:""}
  </g>
  <ellipse cy="17" rx="113" ry="18" fill="url(#sis-edge)" stroke="#292526" stroke-width="1.5"/>
  <ellipse cy="14" rx="106" ry="10" fill="url(#sis-inset)" stroke="#fff7df" stroke-width="2.2"/>
  <path d="M-110 37Q0 63 110 37" stroke="url(#sis-brass)" stroke-width="5.6" fill="none"/>
  <path d="M-111 39Q0 66 111 39" stroke="#ffe2a6" stroke-width="1.3" fill="none"/>`}function p(e,s,t){return`<g>
    <ellipse cy="388" rx="151" ry="14" fill="#05090c" filter="url(#sis-soft)"/>
    <rect x="-139" y="319" width="278" height="69" fill="url(#sis-wood)" rx="4"/>
    <path d="M-143 319L-125 307H125L143 319V325H-143Z" fill="url(#sis-brass)"/>
    <rect x="-141" y="383" width="282" height="7" fill="#773d21"/>
    <rect x="-126" y="330" width="252" height="46" rx="2" fill="url(#sis-brass)" stroke="#a57d54"/>
    <path d="M-122 334H122V372H-122Z" stroke="#412815" fill="#ffdf92" fill-opacity=".41"/>
    <path d="M-116 354h.1M116 354h.1" stroke="#493021" stroke-linecap="round" stroke-width="5.7"/>
    ${t?`<text class="sis-reveal" x="0" y="362" font-family="Georgia,serif" font-size="29" font-weight="bold" text-anchor="middle" fill="#2b180f" textLength="213" lengthAdjust="spacingAndGlyphs">${e}. Vignal · ${s}</text>`:""}
    ${k(t&&e==="L"?`<g class="sis-reveal">${g}</g>`:"",e==="L")}
  </g>`}const $=`<defs>
  <g id="sis-drop">
    <path d="M.8-8Q8 5-.9 6Q-8 4 .8-8" fill="#365460" fill-opacity=".64" stroke="#424c4c" stroke-opacity=".7"/>
    <path d="M-3-.2Q-4 4 1 4M2-4 3-2" stroke="#ffffee" stroke-width="1.5" fill="none"/>
  </g>
</defs>
<g filter="url(#sis-soft)" fill="#ccd6cc" opacity=".72">
  <path d="M0 364Q49 307 109 343T256 356Q322 319 389 374T521 350Q622 302 812 321V493Q684 457 590 486T319 463Q86 493 0 451Z"/>
  <path d="M-20 0H830V92Q718 130 617 92T443 93Q202 2 0 154Z" opacity=".56"/>
</g>
<g opacity=".79">
  <path d="M91 343q-5 24 0 56M109 390l1 48M324 333q-5 46 0 67M586 298q9 31 5 133M632 405l-2 23" stroke="#8baeb4" stroke-width="5.8" stroke-opacity=".73" filter="url(#sis-soft-edge)" fill="none"/>
  <path d="M89 369q-2 14 1 30M110 389v49m214-79v41M591 373v58M630 397v30" stroke="#f8f2d9" stroke-width="2.3" stroke-opacity=".67" fill="none"/>
  <use href="#sis-drop" x="91" y="400"/><use href="#sis-drop" x="110" y="438"/>
  <use href="#sis-drop" x="324" y="401"/><use href="#sis-drop" x="591" y="433"/><use href="#sis-drop" x="630" y="427"/>
  ${f(62,e=>`<use href="#sis-drop" transform="translate(${32+e*73%742} ${e%5?303+e*47%147:47+e*37%83}) scale(.${24+e*11%48})"/>`)}
</g>`;function v(e,s){const t=`
    ${n(s,18,17,764,485,.19)}
    <path d="M394 17V502M407 17V502" stroke="url(#sis-silver)" stroke-width="9" opacity=".54"/>
    <path d="M35 477H785" stroke="#080f18" stroke-width="41" opacity=".72"/>
    <path d="M0 481H800" stroke="url(#sis-brass)" stroke-width="7"/>
    <g transform="translate(221 60) scale(1.06)">${p("L",1986,e)}</g>
    <g transform="translate(583 159) scale(.8)">${p("M",1990,e)}</g>
    <rect x="18" y="17" width="764" height="485" fill="url(#sis-falloff)" opacity=".42"/>
    <rect x="449" y="47" width="290" height="70" rx="3" fill="url(#sis-brass)" stroke="#442f19" stroke-width="3"/>
    <rect x="454" y="52" width="280" height="60" fill="#ffdf92" fill-opacity=".35" stroke="#4f341c"/>
    <g fill="#282421" text-anchor="middle">
      <text x="594" y="73" font-family="Arial,sans-serif" font-weight="bold" font-size="15" letter-spacing="2">C. N. DES ORMES</text>
      <text x="594" y="101" font-family="Georgia,serif" font-weight="bold" font-size="22">25 m · Nage libre</text>
    </g>
    <path d="M462 82h.1M726 82h.1" stroke="#301d14" stroke-width="7" stroke-linecap="round"/>
    <g class="sis-fade">${$}</g>`;return u(t,"felt")}const L=`
${i("stone","0:6a7472 .09:d4cabb .17:fffae5 .31:e7deca .57:bdbeb3 .78:818e90 .93:697679 1:aaa98c",.72,.44)}
${i("bill","0:969484 .18:ece2c9 .37:f8f1db .58:dcd3bc .72:bbb6a9 .83:938f82 1:696e68",.24,.81)}
${i("ice","0:c2e0d9 .18:648b93 .44:30606b .7:183841 1:92bcc0",.18,.87)}
${i("linen","0:989381 .05:f3eed8 .22:e6d9ba .45:fff9dd .53:d7ceae .81:f7edd3 .97:e0d5b9 1:a7977c",1,.05)}
<pattern id="sis-flax" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(-5)">
  <path d="M0 .5H4M0 2.5H4M.5 0V4M2.5 0V4" stroke="#291602" stroke-opacity=".23" stroke-width=".89"/>
  <path d="M0 1.5H2M2 3.5H4" stroke="#fff4dd" stroke-opacity=".73"/>
</pattern>
<path id="sis-neck" d="M475 193C487 158 510 118 554 113C668 94 678 188 623 260C575 323 683 294 721 404L695 439H598C466 323 606 260 563 215C555 205 532 230 502 211Z"/>
<clipPath id="sis-stone-cut"><use href="#sis-neck"/></clipPath>`,V=`<path d="M568 411Q572 268 658 183L725 82Q773 359 686 417Z" fill="url(#sis-stone)"/>
  <path d="M724 98Q694 200 633 239M726 132Q708 233 621 271M731 177Q718 253 620 299M730 210Q719 278 631 312M729 249Q720 318 653 322" fill="none" stroke="#8f8e7e" stroke-width="14" opacity=".57"/>
  <path d="M722 108Q694 207 637 242M726 141Q708 238 625 276M731 185Q718 258 635 302M730 217Q719 283 638 316M729 258Q720 329 653 328" fill="none" stroke="#fff3cd" stroke-width="5.6" opacity=".81"/>
  <g transform="translate(-33 0)">
  <use href="#sis-neck" fill="#141e26" transform="translate(6 6)" opacity=".55" filter="url(#sis-soft)"/>
  <use href="#sis-neck" fill="url(#sis-stone)" stroke="#67685d" stroke-width="1.5"/>
  <g clip-path="url(#sis-stone-cut)">
    <path d="M486 181C548 91 686 129 600 248Q539 334 669 405" fill="none" stroke="#ffffea" stroke-opacity=".62" stroke-width="14" filter="url(#sis-soft)"/>
    <path d="M451 204Q503 233 564 207C599 201 531 334 582 361" fill="none" stroke="#545654" stroke-width="16" stroke-opacity=".57" filter="url(#sis-soft)"/>
    <path d="M518 117 534 153 562 155 585 172 605 162 653 230M522 242 576 266 605 255 616 279 630 283M553 328 580 310 601 329 624 331 681 365M498 187 539 204 553 204" filter="url(#sis-wear)" stroke="#6b736d" stroke-width="1.8" opacity=".45" fill="none"/>
    <path d="M495 158Q519 122 564 119M609 128Q670 176 608 252M550 277Q535 341 569 382" stroke="#fffce0" stroke-width="3.6" stroke-opacity=".74" fill="none"/>
    <path d="M471 190Q493 159 528 170Q506 177 506 211L485 213Z" fill="#7f8173"/>
    <path d="M478 189Q493 160 528 168M503 205Q510 180 527 181" stroke="#fff7d3" stroke-width="4" fill="none"/>
  </g>
  <ellipse cx="527" cy="170" rx="14" ry="11" fill="#575143" transform="rotate(-21 527 170)"/>
  <circle cx="527" cy="170" r="8" fill="#172429"/>
  <circle cx="524" cy="167" r="2.7" fill="#fdf1bc"/>
  <path d="M510 173Q523 151 543 163" fill="none" stroke="#afa58b" stroke-width="4"/>
  <path d="M477 189Q486 175 501 186L506 210Q473 218 441 231L446 202Z" fill="url(#sis-bill)"/>
  </g>`,Z=`<path d="M315 243 323 231.5 337.4 236.3C363 227 378 200 410 196Q426 194 443 181Q453 178 465 205L449 223Q396 254 352 251L338 245 330 249Z" stroke="#777363" stroke-width="1.4" fill="url(#sis-bill)"/>
  <path d="M318 242Q386 246 445 216L461 205Q418 228 342 241Z" fill="#5c5a51"/>
  <path d="M333 245Q381 257 439 228M339 237C363 229 381 201 412 198Q431 194 442 185" stroke="#fff6d8" stroke-width="2.1" fill="none"/>
  <path d="M401 210Q419 195 423 201Q409 212 401 210" fill="#767567"/>
  <path d="M403 211Q413 210 423 202M442 184Q453 191 462 206" stroke="#f8efd5" stroke-width="1.9" fill="none"/>
  <path d="M383 211 388 219 398 222 401 231M408 221 396 224M352 236 361 242M369 227 371 238" fill="none" stroke="#807d6f" stroke-opacity=".46" filter="url(#sis-wear)"/>
  <path d="M315 243 323 231.5 337.4 236.3" stroke="#ffefc7" stroke-width="2.2" fill="none"/>`;function H(e){return`<g transform="translate(424 299) rotate(4 138 51)">
    <path d="M-1 0Q82 5 140 0T292 1V104Q212 110 137 105T0 105Z" fill="#111b21" transform="translate(5 8)" opacity=".72" filter="url(#sis-soft-edge)"/>
    <defs><path id="sis-label" d="M-1 0Q82 5 140 0T292 1L289 13 293 29V87L289 98 292 104Q212 110 137 105T0 105L3 68 1 43Z"/></defs>
    <use href="#sis-label" fill="url(#sis-linen)" stroke="#fcebd1"/>
    <path d="M5 10Q132 14 150 8T285 11M5 96Q132 91 150 97T286 96" stroke="#ad4931" fill="none" stroke-width="2.5"/>
    <path d="M7 6V97M281 9V100" stroke="#95704e" stroke-width="1.5" stroke-dasharray="4.4 1.4"/>
    <g text-anchor="middle" fill="#233946" font-family="Arial,sans-serif" font-weight="bold">
      <text x="146" y="46" font-size="27" textLength="213" lengthAdjust="spacingAndGlyphs" letter-spacing="3">${e("LAUNDRY","BUANDERIE")}</text>
      <text x="166" y="78" font-size="18" letter-spacing="1.2">GALERIE VITRÉE</text>
    </g>
    <path d="M40 56V81L27 68M40 81 53 68" fill="none" stroke="#a3322b" stroke-width="4"/>
    <use href="#sis-label" fill="url(#sis-flax)" opacity=".79"/>
    <path d="M291 49Q310 42 310 51T291 62Q312 68 309 54M293 41l8-6M291 33l11-2M3 32l-9-5M4 23l-8-4" stroke="#f6e8cd" fill="none" stroke-width="1.3"/>
  </g>`}function A(e,s,t){const r=(a,l)=>`<text class="sis-fade" text-anchor="middle" font-family="Aurore,cursive" font-size="29" fill="#213746" x="${a}" y="461">${l}</text>`;return`<g class="sis-left">
    <rect x="50" y="41" width="350" height="445" fill="url(#sis-ivory)"/>
    <clipPath id="sis-left-window"><rect x="62" y="54" width="338" height="371"/></clipPath>
    <g clip-path="url(#sis-left-window)">
      <rect x="62" y="54" width="338" height="371" fill="url(#sis-felt)"/>
      ${n(s.trophies,62,54,338,371,.43)}
      <g transform="translate(275 -29.3) scale(1.6)">${k(g)}</g>
      <rect x="62" y="54" width="338" height="371" fill="url(#sis-glass)"/>
    </g>
    ${c(50,41,350,445)}
    ${r(226,"Bassin n° 2")}
  </g>
  <g class="sis-right">
    <rect x="400" y="41" width="350" height="445" fill="url(#sis-ivory)"/>
    <clipPath id="sis-right-window"><rect x="400" y="54" width="338" height="371"/></clipPath>
    <g clip-path="url(#sis-right-window)">
      <rect x="400" y="54" width="338" height="371" fill="#123d43"/>
      ${n(s.swans,400,54,338,371,.47)}
      <path d="M399 155Q580-79 752 129M399 163Q580-71 752 137" fill="none" stroke="#e8c874" stroke-width="3" opacity=".48"/>
      ${V}
      <path d="M391 332 462 319 533 338 609 346 719 334 767 336V444H392Z" fill="url(#sis-ice)"/>
      ${e?`<g class="sis-reveal">${H(t)}</g>`:""}
      <path d="M395 359 420 340 440 391 484 390 527 422 564 393 659 405 718 386 752 313V430H397Z" fill="url(#sis-ice)" fill-opacity=".72" stroke="#d1efeb" stroke-width="2.4"/>
      <path d="M420 341 421 385 407 408 442 392M420 385 448 419 486 390M707 412 722 390 738 389M478 416 487 400 498 419" stroke="#ebfffc" opacity=".68" stroke-width="1.8" fill="none"/>
      <rect x="400" y="54" width="338" height="371" fill="url(#sis-glass)"/>
    </g>
    ${c(400,41,350,445)}
    ${r(574,"Bassin des Iris")}
    ${Z}
  </g>
  ${e?`<g class="sis-reveal" transform="rotate(-.75 400 455)">
    <text x="400" y="457" text-anchor="middle" fill="#183c58" font-family="Aurore,cursive" font-size="34">${t("“It’s Lucie. We broke something.”","« C’est Lucie. On a cassé un truc. »")}</text>
    <path d="M347 463l39-4m-35 9 31-4" fill="none" stroke="#a1372a" stroke-width="1.7"/>
  </g>`:""}`}const T=`<path id="sis-leaves" d="M16 57Q59 34 47-28M50-18Q34-26 35-33Q48-32 50-18M50-14Q57-29 63-28Q65-19 50-14M50 0Q35-7 35-18Q47-14 50 0M51 0Q60-15 66-12Q64-3 51 0M47 13Q34 7 36-4Q48 3 47 13M48 13Q56 2 65 5Q60 14 48 13M42 25Q32 17 34 8Q44 16 42 25M42 26Q53 16 61 19Q56 26 42 26M34 38Q28 29 30 21Q39 29 34 38M35 37Q48 29 53 33Q50 41 35 37M24 49Q17 41 23 34Q30 42 24 49M24 49Q35 42 44 45Q39 53 24 49"/>
<g id="sis-die" text-anchor="middle" font-family="Georgia,serif" font-weight="bold">
  <use href="#sis-leaves" stroke-width="1.25"/><use href="#sis-leaves" stroke-width="1.25" transform="scale(-1 1)"/>
  <text y="-33" font-size="15" letter-spacing="1">1982</text>
  <text y="14" font-size="62">1</text>
  <text y="35" font-size="15">FRANC</text>
</g>`,C=`
${i("enamel","0:17223e .29:302246 .6:152030 .8:10282c 1:841c18",.84,.84)}
${i("coin","0:61452f .16:c59358 .28:e9d0a1 .39:d0b47f .44:fee3af .61:997951 .74:b4996e .98:fdeaaf 1:aa7d3e",.32,.93)}
${i("rim","0:171212 .02:c29963 .12:76604a .26:d0b48d .4:513f30 .62:281f1b .77:674d3d .93:c2a078 1:593721")}
${i("card","0:9b7a56 .04:d5b987 .34:f2deb0 .48:dec396 .502:9d825e .514:efdbb2 .73:d5bd91 .98:c6a574 1:6f482e",0,1)}
${i("pulp","0:784129 .09:d2ad77 .29:fce5b3 .45:d1a378 .65:c79562 .73:e6bf90 1:673f27",.91,.15)}
${i("claim","0:d9b16c .08:fff1b4 .34:fde6aa .41:e1bd86 .43:fdf1c9 .77:fff1b4 1:e1b879",.98,.08)}
${T}
<g id="sis-franc">
  <ellipse rx="87" ry="81" cx="4" cy="12" fill="#060911" opacity=".8" filter="url(#sis-soft)"/>
  <circle r="79" cy="5" fill="url(#sis-rim)" stroke="#21150f" stroke-width="2.7"/>
  <circle r="79" cy="4" fill="none" stroke="#181218" stroke-width="3" stroke-dasharray="1 3.2"/>
  <circle r="79" fill="url(#sis-coin)" stroke="#eedba0" stroke-width="1.4"/>
  <circle r="76" stroke="url(#sis-rim)" stroke-width="3.3" fill="none"/>
  <circle r="70.6" fill="none" stroke="#7e5630" stroke-width="2.7" stroke-linecap="round" stroke-dasharray=".1 5.2"/>
  <circle r="70.6" cy="-1" fill="none" stroke="#ffedb9" stroke-width="2" stroke-linecap="round" stroke-dasharray=".1 5.2"/>
  <use href="#sis-die" fill="#463427" stroke="#684b2d" stroke-width="1.5" transform="translate(1 1.8)"/>
  <use href="#sis-die" fill="url(#sis-brass)" stroke="#fbe8b6" stroke-width="1.4" transform="translate(-.6 -.7)"/>
  <use href="#sis-die" fill="url(#sis-coin)" stroke="#96754d" stroke-width=".58"/>
  <path d="M-55-39l26 11m29 71 15 13M-7 61l7-1m27-110 6 11M-21-60l29-2m-42 9 23 7M-10 50l17-4M-40 23l24-12M-48-31l13 10M13 1l10-15" stroke="#734725" opacity=".69" stroke-width=".91"/>
  <path d="M-78-9Q-76-39-45-64M27 72Q68 57 77 17" stroke="#ffefbb" stroke-width="2.4" fill="none"/>
</g>
<path id="sis-moon" d="M-20-62A66 66 0 1 0 55 35Q-49 61-20-62Z"/>
<path id="sis-mat" d="M-244-146 202-148 232-145Q253-144 256-121L254 5 256 38 254 120Q253 145 236 146L109 148 87 146-24 149-137 146-227 148Q-254 145-255 121V60L-253-21-256-121Q-253-140-244-146Z"/>
<clipPath id="sis-print-area"><use href="#sis-mat"/></clipPath>`,z=`<g transform="translate(-1 -2)">
  <path d="M-19-40C-59-19-53 34-12 44Q-42 16-19-40Z" fill="#382025" opacity=".84" stroke="#cfb184"/>
  <path d="M-64 23 54-14M-59 35 62-4" stroke="#fff4ca" stroke-width="4.3"/>
  <path d="M-64 21 54-16M-59 33 62-6" stroke="#472b20" stroke-width="3.3"/>
  <path d="M-58 21 21-4M-38 27 44 1" stroke="#140e11" stroke-width="1.2"/>
</g>`,M=`<use href="#sis-mat" fill="#080813" opacity=".86" transform="translate(5 12)" filter="url(#sis-soft)"/>
  <use href="#sis-mat" fill="url(#sis-pulp)" transform="translate(0 5)" stroke="#351d18" stroke-width="2"/>
  <use href="#sis-mat" fill="url(#sis-card)" stroke="#f4d197" stroke-width="2.3"/>`,y=`<g clip-path="url(#sis-print-area)">
  <g filter="url(#sis-wear)" fill="none" opacity=".42">
    <ellipse cx="97" cy="-34" rx="131" ry="117" stroke="#592616" stroke-width="6" stroke-dasharray="79 42 160 15 86 8 33 16"/>
    <ellipse cx="98" cy="-32" rx="125" ry="113" stroke="#683e23" stroke-width="2" stroke-dasharray="172 76 41 27"/>
    <path d="M-260-43Q-240-22-240-7T-222 19Q-245 32-220 44L-268 102ZM88 166Q140 125 168 139T197 110L223 97 253 83 274 176" fill="#8f4a28" stroke="#7b3016" stroke-width="2.5"/>
    <path d="M-253-9Q-172 6-84-5T133-5L245-8M-182 135l86-2m-112-268h91M233-121l6 68M-249 78l6 33M15-28l99-22m90 124 86-27" stroke="#ffe0a2" stroke-width="5.6" stroke-dasharray="28 6 1 2 4 14 56 24"/>
  </g>
  <path d="M-251-3Q-90-5 72-1L253-4" stroke="#4d240d" stroke-width="3.7" opacity=".45"/>
  <path d="M-253 1Q-90-1 72 3L253 0" stroke="#fff3ba" stroke-width="2.4" opacity=".73"/>
</g>`,P=`<g transform="translate(417 289)">${M}
  <rect x="-242" y="-134" width="484" height="268" rx="14" fill="#a22b22" stroke="#77241a" stroke-width="3"/>
  <rect x="-230" y="-122" width="460" height="244" rx="8" fill="#132f46" stroke="#f4d084" stroke-width="2.5"/>
  <path d="M-229 36Q-90-4-7 13T229 28V121H-229Z" fill="#246174"/>
  <path d="${f(6,e=>"M-229 "+(40+e*14)+"q45-10 80-3t77-1 83-2 86 4 82 0 47 0")}" fill="none" stroke="#f5d488" stroke-width="2" opacity=".75"/>
  <g fill="#f3cd6c" transform="translate(-117 -18) rotate(-12)">
    <use href="#sis-moon" transform="scale(1.11)"/>
    ${f(6,e=>`<path d="M-8 0-2-2 0-11 2-2 9 0 2 2 0 10-2 2Z" transform="translate(${[-74,11,45,57,-60,-8][e]} ${[-58,-30,-66,4,50,6][e]})"/>`)}
  </g>
  <g transform="translate(66 -12) rotate(-6)" text-anchor="middle" font-family="Georgia,serif" font-weight="bold">
    <text fill="#efc775" font-size="18" letter-spacing="6" y="-47">BIÈRE</text>
    <text y="31" x="3" font-size="90" font-style="italic" fill="#b83222">Orme</text>
    <text y="26" font-size="90" font-style="italic" fill="#ffe2a1" stroke="#ffecbe">Orme</text>
  </g>
  <path d="M-159 65H165L184 86 165 107H-159L-178 85Z" fill="#993325" stroke="#eac589" stroke-width="3"/>
  <text y="94" x="3" text-anchor="middle" font-family="Arial,sans-serif" font-weight="bold" font-size="23" letter-spacing="6" fill="#fce4a8">LA NOCTURNE</text>
  ${y}
</g>`;function G(e){return`<g transform="translate(417 195)">
    ${M}${y}
    <g transform="rotate(2.4)">
      <defs><path id="sis-stub" d="M-230-111-181-109-115-111-20-109 102-111 137-109 212-111 225-108 227-72 224-47 228-29 226-10Q205 0 226 13L224 54 227 91 218 109 155 108 77 112 18 110-61 112-181 109-223 110-228 98-226 38-228 16Q-203 3-228-10L-226-54Z" fill="url(#sis-claim)" stroke="#96723c"/></defs>
      <path d="M-230-109H224V107H-226Z" fill="#251305" opacity=".46" transform="translate(2 5)" filter="url(#sis-soft-edge)"/>
      <use href="#sis-stub"/>
      <g fill="none" stroke="#ba3324">
        <path d="M-213-96H204V94H-213ZM-207-90H198V89H-207Z"/>
        <path d="M-207 39H198M-39-89V39M75 41V89" stroke-width="2"/>
        <path d="M213-107V104" stroke-dasharray="2 5" stroke-width="3"/>
      </g>
      <g transform="translate(-201 -68) scale(.86)">${b}</g>
      <g font-family="Arial,sans-serif" font-weight="bold" text-anchor="middle">
        <text x="79" y="-29" font-size="42" fill="#ba3324" letter-spacing="1.8">PHOTOS</text>
        <text x="79" y="12" font-size="21" fill="#16436d" textLength="213" lengthAdjust="spacingAndGlyphs">Développement 1 h</text>
        <text x="-119" y="24" font-size="15" letter-spacing="2.2" fill="#245484">ESPADON</text>
        <text x="-69" y="73" font-family="Courier New,monospace" font-size="25" letter-spacing="3.1" fill="#a53127">Nº 6381</text>
        <text x="137" y="71" font-size="15" fill="#263643">24 × 36</text>
      </g>
      <path d="M-214 18Q-205 9-190 47M-206 42l28-28M-14-87l52-10M212 68l-22 23" stroke="#e0a55c" stroke-width="2.1" opacity=".62"/>
      <g transform="translate(-120 0) rotate(-7)">
        <path d="M-77-27 79-31 81 7-77 11Z" fill="#f6e8aa" opacity=".91"/>
        <text x="0" text-anchor="middle" font-family="Aurore,cursive" font-size="28" fill="#202c4c">${e("Second set","2ᵉ jeu")}</text>
      </g>
    </g>
  </g>`}function O(e,s,t){const r=`
    ${n(s,18,17,764,485,.81)}
    <rect x="18" y="17" width="764" height="485" fill="#1e0e17" opacity=".27"/>
    <path d="M-26 296 376-48M14 426 510 0M562 501 835 319" stroke="#45ceca" stroke-width="10" stroke-opacity=".31" filter="url(#sis-soft)"/>
    <path d="M38 61H27V459H779V91M719 0V70H843" stroke="#fc4d41" stroke-width="19" filter="url(#sis-soft)" fill="none" opacity=".68"/>
    <path d="M37 67H29V458H779V91M719 0V70H843" stroke="#ff9d87" stroke-width="3.8" opacity=".69" fill="none"/>
    <rect x="18" y="17" width="764" height="485" fill="url(#sis-falloff)" opacity=".82"/>
    <g transform="rotate(-4 400 260)">
      <g transform="translate(141 377) rotate(-2) scale(.82)">
        <use href="#sis-franc"/>${z}
      </g>
      ${e?f(4,a=>`<g transform="translate(${263+a*107} ${[377,382,373,380][a]}) rotate(${[8,-13,15,-9][a]}) scale(.65)"><use href="#sis-franc"/></g>`):""}
      <g class="sis-front">${P}</g>
      ${e?`<g class="sis-back">${G(t)}</g>`:""}
    </g>`;return u(r,"enamel")}const D=`<style>
  .sis-left{--side:-1;transform-origin:225px 259px}
  .sis-right{--side:1;transform-origin:575px 259px}
  .sis-left,.sis-right{
    --gap:calc(1 - var(--pull,0));
    --apart:translateX(calc(44px * var(--side) * var(--gap))) rotate(calc(4.7deg * var(--side) * var(--gap))) scale(calc(1 - .16 * var(--gap)));
  }
  .sis-closed :is(.sis-left,.sis-right){transform:var(--apart)}
  .sis-trophies{--tilted:perspective(1300px) rotateY(-13deg) rotate(-1.5deg) scale(.89)}
  .sis-trophies .sis-view{transform-origin:400px 260px}
  .sis-trophies.sis-closed .sis-view{transform:var(--tilted)}
  .sis-open :is(.sis-front,.sis-fade){opacity:0}
  @media (prefers-reduced-motion:no-preference){
    .sis-closed :is(.sis-left,.sis-right){transition:transform .11s ease-out}
    .revealing .sis-open{--duration:.88s;--way:normal;--fill:backwards}
    .concealing .sis-open{--duration:.58s;--way:reverse;--fill:both}
    :is(.revealing,.concealing) .sis-open :is(.sis-left,.sis-right,.sis-front,.sis-back,.sis-fade,.sis-reveal),
    :is(.revealing,.concealing) .sis-open.sis-trophies .sis-view{
      animation-duration:var(--duration);animation-direction:var(--way);animation-fill-mode:var(--fill);
      animation-timing-function:cubic-bezier(.36,.1,.3,1)
    }
    :is(.revealing,.concealing) .sis-open :is(.sis-left,.sis-right){animation-name:sis-register}
    :is(.revealing,.concealing) .sis-open.sis-trophies .sis-view{animation-name:sis-tilt}
    :is(.revealing,.concealing) .sis-open .sis-fade{animation-name:sis-clear}
    :is(.revealing,.concealing) .sis-open .sis-reveal{animation-name:sis-ink}
    :is(.revealing,.concealing) .sis-open :is(.sis-front,.sis-back){transform-origin:417px 242px}
    :is(.revealing,.concealing) .sis-open .sis-front{animation-name:sis-mat-front}
    :is(.revealing,.concealing) .sis-open .sis-back{animation-name:sis-mat-back}
  }
  @keyframes sis-register{from{transform:var(--apart)}to{transform:none}}
  @keyframes sis-tilt{from{transform:var(--tilted)}65%{transform:perspective(1300px) rotateY(5deg) rotate(.3deg) scale(.96)}to{transform:none}}
  @keyframes sis-ink{0%,43%{opacity:0}to{opacity:1}}
  @keyframes sis-clear{0%,21%{opacity:1}to{opacity:0}}
  @keyframes sis-mat-front{
    from{transform:perspective(1300px) rotateX(0);opacity:1}
    48%{transform:perspective(1300px) rotateX(89deg);opacity:1}
    49%,to{transform:perspective(1300px) rotateX(90deg);opacity:0}
  }
  @keyframes sis-mat-back{
    0%,48%{transform:perspective(1300px) rotateX(-90deg);opacity:0}
    49%{transform:perspective(1300px) rotateX(-89deg);opacity:1}
    to{transform:perspective(1300px) rotateX(0);opacity:1}
  }
</style>`;function E(e,s,t){return e==="trophies"?s?{thought:t("The same race. Four years apart.","La même course. À quatre ans d’écart."),description:t("25 metres freestyle. L. Vignal, 1986. M. Vignal, 1990. A white swan in the older cup, above a dent by the stem.","25 mètres nage libre. L. Vignal, 1986. M. Vignal, 1990. Dans la coupe la plus ancienne, un cygne blanc au-dessus d’un creux près du pied.")}:{thought:t("The glass has misted over.","Il y a de la buée sur la vitre."),description:t("Two silver cups behind misted glass.","Deux coupes en argent derrière une vitre embuée.")}:e==="swans"?s?{thought:t("“We.” I did it all by myself.","« On. » C’était moi, toute seule."),description:t("The beak fits the dent. “It’s Lucie. We broke something.” A laundry label in the ice points down to Galerie vitrée.","Le bec épouse le creux. « C’est Lucie. On a cassé un truc. » Dans la glace, une étiquette de la buanderie indique de descendre à la Galerie vitrée.")}:{thought:t("A chip, right at the tip.","Un éclat, tout au bout."),description:t("Two prints. The dent in a cup and a chipped marble beak.","Deux tirages. Le creux de la coupe et un bec de marbre ébréché.")}:s?{thought:t("She was slipping the coins back to me, too.","Elle aussi me rendait mes pièces en douce."),description:t("A row of francs. Claim number 6381 for a second set of prints at Photos, one-hour developing. A blue swordfish, Espadon.","Une rangée de francs. Reçu numéro 6381 pour un deuxième jeu de tirages chez Photos, développement 1 h. Un espadon bleu.")}:{thought:t("I kept giving her the same franc.","Je lui rendais toujours le même franc."),description:t("A scratched franc under a folded beer mat marked with a crescent.","Un franc rayé sous un sous-bock plié, marqué d’un croissant de lune.")}}function N({subject:e,index:s=0,open:t=s>0,french:r=!1,images:a={}}){if(!["trophies","swans","pinball"].includes(e))throw new TypeError("Unknown paper subject");const l=(m,w)=>r?w:m,o=e==="trophies"?v(t,a.trophies):e==="swans"?A(t,a,l):O(t,a.pinball,l),d=e==="pinball"?C:Q+(e==="swans"?L:"");return{svg:`<svg xmlns="http://www.w3.org/2000/svg" class="sis-${e} sis-${t?"open":"closed"}" aria-hidden="true" viewBox="0 0 800 520">
    <defs>${x}${d}${D}</defs>
    <g class="sis-view">${o}</g>
  </svg>`,...E(e,t,l)}}export{T as coinDie,z as nick,N as renderPaper,b as swordfish};
