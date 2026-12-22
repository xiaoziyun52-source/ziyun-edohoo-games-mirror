import{ca as vt,cb as St,cc as qt}from"./index-D0yAR6NI.js";import{swordfish as Qt}from"./paper-sisters-C220CDqY.js";import{signature as Zt}from"./paper-accident-gC4UQtl8.js";import"./pool-ZTXhR53_.js";import"./engine-DFsdP8Y5.js";import"./geometry-CZJYVQ7R.js";import"./site-shared-DwFQKxTe.js";import"./textiles-C-hr_vtY.js";import"./acoustics-CyDpeWb4.js";import"./teaching-Cpmkl0eW.js";import"./cloth-streams-fkESUnsf.js";import"./span-transfer-BzAndOBH.js";import"./iris-DgaEgb03.js";import"./load-B2_HSQfE.js";import"./batch-FMbbXnBS.js";import"./lobby-kit-B05dLGNK.js";const jt={ink:"#253741",paper:"#eee2c3",line:"#a04b35",manuscript:"Caveat,cursive"},kt="M15-21C23-8 66-60 46-55C24-48 21 21 0 9C-10 2 12-6 33 0Q41 2 47-3";function Ct(r){return`<defs>
    <linearGradient id="${r("stock")}" x2=".95" y2=".64">
      <stop stop-color="#eadabb"/><stop offset=".04" stop-color="#fff5da"/>
      <stop offset=".34" stop-color="#f9f0dd"/><stop offset=".8" stop-color="#e7d8ba"/>
      <stop offset=".97" stop-color="#f5ecd9"/><stop offset="1" stop-color="#d5c098"/>
    </linearGradient>
    <linearGradient id="${r("gloss")}" x2=".95" y2=".31">
      <stop stop-color="#fff1d2" stop-opacity=".12"/><stop offset=".26" stop-color="#fff1d2" stop-opacity="0"/>
      <stop offset=".75" stop-color="#ffebba" stop-opacity="0"/><stop offset=".83" stop-color="#fff6e3" stop-opacity=".06"/>
      <stop offset=".84" stop-color="#fff2d6" stop-opacity=".035"/><stop offset="1" stop-color="#ebdfc6" stop-opacity="0"/>
    </linearGradient>
    <filter id="${r("tooth")}" x="0" y="0" width="1" height="1" color-interpolation-filters="sRGB">
      <feTurbulence type="fractalNoise" baseFrequency=".61" numOctaves="2" seed="41" stitchTiles="stitch"/>
      <feColorMatrix type="saturate" values="0"/>
    </filter>
    <pattern id="${r("grain")}" width="113" height="113" patternUnits="userSpaceOnUse">
      <rect width="113" height="113" filter="url(#${r("tooth")})"/>
    </pattern>
    <filter id="${r("contact")}" x="-.1" y="-.15" width="1.2" height="1.35"><feGaussianBlur stdDeviation="3.5"/></filter>
  </defs>`}function Mt({subject:r,entry:e,sizes:t},a,o,s=r){const l=t[s]??(s===r?e:null),i=l?.width/l?.height;if(!(i>0&&Number.isFinite(i)))return{width:a,height:o};const n=Math.min(a,o*i);return{width:n,height:n/i}}function Ut(r){const{subject:e,images:t,id:a,t:o}=r;return function(l,i,n,c,{subject:f=e,fit:d="meet",frame:h=10,angle:p=0,opacity:g=1,clear:u=!1}={}){const b=t[f];if(!b)return`<g transform="rotate(${p} ${l+n/2} ${i+c/2})" opacity="${g}">
        <rect x="${l}" y="${i}" width="${n}" height="${c}" fill="#ded4bb"/>
        <rect x="${l+4}" y="${i+4}" width="${n-8}" height="${c-8}" stroke-dasharray="6 4" stroke="#755f40" fill="none"/>
        <text x="${l+n/2}" y="${i+c/2}" fill="#64432d" font-family="monospace" text-anchor="middle" font-size="${Math.min(n/14,c/6,23)}">${o("Missing print","Tirage absent")}</text>
      </g>`;h=Math.max(0,Math.min(h,n/4,c/4));const y=n-2*h,k=c-2*h;if(d==="meet"&&h){const{width:E,height:F}=Mt(r,y,k,f);l+=(y-E)/2,i+=(k-F)/2,n=E+2*h,c=F+2*h}const H=`width="${n}" height="${c}"`,V=`x="${h}" y="${h}" width="${n-2*h}" height="${c-2*h}"`,S=b.replaceAll("&","&amp;").replaceAll('"',"&quot;").replaceAll("<","&lt;");return`<g transform="translate(${l} ${i}) rotate(${p} ${n/2} ${c/2})" opacity="${g}">
      ${h?`<rect ${H} x="2" y="6" fill="#190c02" opacity=".54" filter="url(#${a("contact")})"/>
        <rect ${H} y="1.6" fill="#977a53"/>
        <rect ${H} fill="url(#${a("stock")})"/>
        <rect ${H} fill="url(#${a("grain")})" opacity=".16"/>
        <path d="M.6 ${c-1}V.6H${n-1}" stroke="#fff9e0" opacity=".71" fill="none"/>`:""}
      <image ${V} href="${S}" preserveAspectRatio="xMidYMid ${d}"/>
      ${h&&!u?`<rect ${V} fill="url(#${a("gloss")})" stroke="#442f238c" stroke-width=".7"/>`:""}
    </g>`}}function Rt(r,e){const{subject:t,french:a=!1,index:o=r.open?1:0,images:s={},sizes:l={},entry:i={}}=r,n=u=>`detail-${t}-${o}-${u}`,c=(u,b)=>a?b:u,f={...jt,...r,subject:t,french:a,images:s,sizes:l,entry:i,index:o,open:o>0,back:o===2,id:n,t:c},d=u=>n("print-"+u);f.photo=Ut({...f,id:d});const{art:h,...p}=e(f),g=`<svg xmlns="http://www.w3.org/2000/svg" class="detail-art detail-${t}" viewBox="0 0 800 520" aria-hidden="true">
    ${Ct(d)}${h}
  </svg>`;return{...p,svg:g}}const x=(r,e)=>Array.from({length:r},(t,a)=>e(a)).join(""),W="Courier New,monospace",P="Arial,Helvetica,sans-serif",Et="Caveat,cursive",Q="#253f58",I="#9b382e",v=(r,e,t,a,o=Q,s=Et,l="")=>`<text x="${r}" y="${e}" fill="${o}" font-family="${s}" font-size="${t}" text-anchor="middle" ${l}>${a}</text>`,m=(r,e,t="")=>`<path d="${r}" fill="${e}" ${t}/>`,$=(r,e=Q,t=2,a="")=>m(r,"none",`stroke="${e}" stroke-width="${t}" ${a}`),M=(r,e,t="")=>`<g transform="${r}" ${t}>${e}</g>`,T=(r,e=0)=>`<g class="hall-show" style="--hall-delay:${e}s">${r}</g>`,_=(r,e,t,a=0)=>$(r,e,t,`pathLength="1" class="hall-write" style="--hall-delay:${a}s"`),j='font-weight="bold" letter-spacing="2"',w=(r,e,t,a,o="")=>`<circle cx="${r}" cy="${e}" r="${t}" fill="${a}" ${o}/>`,Gt=`<style>
@media (prefers-reduced-motion:no-preference){
  .paper-face.revealing .hall-show{animation:hall-bloom .34s var(--hall-delay,0s) ease-out both}
  .paper-face.concealing .hall-show{animation:hall-bloom .22s ease-in reverse both}
  .paper-face.revealing .hall-slip{animation:hall-slip .57s cubic-bezier(.15,.65,.25,1) both}
  .paper-face.concealing .hall-slip{animation:hall-slip .33s ease-in reverse both}
  .paper-face.revealing .hall-write{stroke-dasharray:1;animation:hall-pen .55s var(--hall-delay,0s) ease-out both}
  .paper-face.concealing .hall-write{stroke-dasharray:1;animation:hall-pen .28s ease-in reverse both}
  @keyframes hall-bloom{from{opacity:0}to{opacity:1}}
  @keyframes hall-slip{from{transform:translate(var(--hx,0px),var(--hy,74px));opacity:.15}to{transform:none;opacity:1}}
  @keyframes hall-pen{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}
}
</style>`;function Pt(r){const{id:e,photo:t}=r,a=[],o=k=>`url(#${e(k)})`;function s(k,H,V='x2=".92" y2=".38"'){const S=H.split(" ");return a.push(`<linearGradient id="${e(k)}" ${V}>${S.map((E,F)=>`<stop offset="${F/(S.length-1)}" stop-color="#${E}"/>`).join("")}</linearGradient>`),o(k)}function l(k,H,V){return a.push(`<clipPath id="${e(k)}">${m(H,"#fff")}</clipPath>`),`<g clip-path="${o(k)}">${V}</g>`}const i=o("print-stock"),n=o("print-grain"),c=(k,H=.19)=>m(k,n,`opacity="${H}"`),f=k=>m(k,"#170d05",`opacity=".58" transform="translate(2 6)" filter="${o("print-contact")}"`),d=(k,H=i)=>f(k)+m(k,H,'stroke="#876844" stroke-width="1.5"')+$(k,"#fffbe0",1,'opacity=".66" transform="translate(0 -1)"'),h=r.sizes?.[r.subject]??r.entry??{},p=h.width<h.height,g=p&&!r.open?{ring:0,heron:85,"haut-plongeoir":0}[r.subject]??-86:0;return{...r,ref:o,tint:s,clip:l,cover:c,shadow:f,ivory:i,sheet:d,mount:()=>t(47-g*.3,30,706,456,{angle:-2.2,frame:13}),small:()=>t(40,40,528,362,{angle:-5,frame:11}),finish:k=>`${Gt}<defs>${a.join("")}</defs>
    <g stroke-linecap="round" stroke-linejoin="round" transform="translate(${g} 0)">${k}</g>`,tall:p}}function K(r,e,t,a){return M(`translate(${r} ${e}) rotate(${a}) scale(${t/8})`,w(0,1,9,"#171510")+w(0,0,8,"#a28c65")+$("M-7 0A7 7 0 0 1 7 0","#efe3bc",1.7)+$("M-6 1H6","#f5e1b4",2)+$("M-6 0H6","#47382c",2.2))}const Jt="M90 62 101 76 74 89 67 89";function $t(r,e=!1){return M(r,$(vt,Q,1.9)+w(60,6,1.6,Q)+$("M9 17 51 9M62 36Q59 50 69 52M83 47 119 52M23 95Q44 91 66 94M32 99H57M85 104h47",Q,.85)+(e?_(Jt,I,2.7,.17)+_("M92 63 102 75 75 90",I,.8,.34):""))}const yt="M0 4 11 1 122 2 137 0 302 2 331 0 513 3 511 17 514 39 511 72 513 89Q490 102 512 113L511 186 513 206 509 216 484 218 293 215 167 217 0 215 1 118Q21 105 0 94L2 52Z";function lt(r,e,t){const{sheet:a,cover:o,t:s,tint:l}=r,i=l(e?"stub":"locker",e?"c49643 ead38e f4df9b d2b367 f4df9b e8c783":"799e7e b9d6ad a5c597 c6d7ab 90b487"),n=e?"#4c4026":"#244938";return a(yt,i)+$("M23 17H397V199H21V121Q38 105 23 89ZM27 20H394M25 195H394",n,2)+$("M416 1V216",n,2.3,'stroke-dasharray="2 7" opacity=".8"')+$("M251 3L255 89 250 155 252 214","#604d22",2,'opacity=".23"')+$("M253 2 257 90 252 154 254 215","#fffee0",2,'opacity=".46"')+v(209,48,20,"PISCINE DES ORMES",n,P,j)+$("M39 59H380",n,2)+v(209,106,e?37:41,e?s("1 CHILD","1 ENFANT"):"VESTIAIRE",n,P,j)+v(140,142,18,e?s("REDUCED FARE","TARIF RÉDUIT"):"BAINS MUNICIPAUX",n,W)+v(139,174,23,e?"Nº 027719":"Nº 012885",I,W,j)+$t("translate(266 118) rotate(-5) scale(.74)")+M("translate(474 109) rotate(-90)",v(0,0,39,e?"6 F":"Nº 27",n,P,j))+(t?`<g transform="translate(150 218) rotate(-5)">
      ${m("M0 0Q91 5 293 0L295 58 113 56 98 60 0 56Z","#f3e5b9",'stroke="#967748"')}
      ${T(v(147,42,45,s("Wait for me.","Attends-moi."),I),.25)}
    </g>`:"")+o(yt)}function Ot(r){const{open:e,t,images:a,photo:o,mount:s,small:l}=r,i=!!a.heron;return{art:e?(i?o(49,37,335,220,{angle:-5})+o(409,30,334,220,{subject:"heron",angle:5}):l())+M("translate(292 149) rotate(6) scale(.88)",lt(r,!1,!1))+`<g class="hall-slip" style="--hx:106px;--hy:-70px">${M("translate(69 195) rotate(-4 256 108) scale(1.09)",lt(r,!0,i))}</g>`:s()+M("translate(301 240) rotate(6) scale(.9)",m("M7 4 516 2 519 235 12 229Z","#e7c780")+lt(r,!1,!1)),forward:t("Separate the stubs","Décoller les billets"),reverse:t("Tuck it back","Le reglisser"),thought:e?i?t("That’s my writing.","C’est mon écriture."):t("We squeezed through together.","On se serrait pour passer."):t("Two thicknesses under my thumb.","Deux épaisseurs sous mon pouce."),description:e?i?t("The six-franc child’s stub and the shower print bear the same bird. Underneath, “Wait for me.”","Le même héron sur le billet enfant à six francs et la photo des douches. Dessous, « Attends-moi. »"):t("A six-franc stub for one child under the locker ticket. A bird signs the corner.","Sous le billet du vestiaire, un ticket enfant à six francs. Un oiseau signe le coin."):t("A yellow edge sticks out under the green locker ticket for number 27.","Un liseré jaune dépasse sous le billet vert du vestiaire 27.")}}function Dt(r){const{open:e,t,mount:a,images:o,photo:s,sheet:l,cover:i}=r,n=!!o.ticket,c="M1 0 367 3 376 2 381 20 378 308 363 305 358 312 196 309 30 314 1 306Z",f=l(c)+x(9,h=>$(`M3 ${32+h*31}h373`,"#7796a1",1,'opacity=".42"'))+$("M43 3V305","#b57468",1.5,'opacity=".61"')+$t("translate(61 18) scale(1.91)",!0)+_("M240 138C293 156 264 201 219 193Q195 171 230 139",I,2.4,.33)+i(c);return{art:e?s(41,49,414,316,{angle:-5})+(n?M("translate(65 331) rotate(-4) scale(.58)",lt(r,!1,!1))+s(260,315,200,162,{subject:"ticket",angle:4,frame:6}):"")+`<g class="hall-slip" style="--hx:82px;--hy:24px">${M("translate(391 110) rotate(4 184 154)",f)}</g>`+(n?T(M("translate(449 399) rotate(-5)",v(129,0,40,t("Wait for me.","Attends-moi."),I)),.46):""):a()+M("translate(91 370) rotate(-7) scale(.86)",m("M0 0H306V139L3 133Z","#fff0ce",'fill-opacity=".84"')+$t("translate(60 6) scale(1.16)")),forward:t("Trace the knee","Décalquer le genou"),reverse:t("Lift the tracing","Ôter le calque"),thought:e?n?t("I signed the green ticket too.","J’ai signé le billet vert aussi."):t("I always draw that knee twice.","Je repasse toujours sur ce genou."):t("My pencil always caught there.","Mon crayon accrochait toujours là."),description:e?n?t("The crooked knee matches the bird on the green ticket. “Wait for me.”","Le même genou à l’envers sur le héron du billet vert. « Attends-moi. »"):t("The heron’s knee bends backwards on the tracing.","Sur le calque, le genou du héron se plie à l’envers."):t("A pencil bird rests over the photograph of the shower mosaic.","Un héron au crayon repose sur la photo de la mosaïque des douches.")}}function ht(r){return $(r,"#251307",12,'opacity=".51" transform="translate(2 4)"')+$(r,"#674321",11)+$(r,"#c7924a",8)+$(r,"#f1dfae",7,'stroke-dasharray="1 5"')+$(r,"#9f622e",3,'stroke-dasharray="1 4" transform="translate(1 1)"')}function bt(r,e){const t=r.tint("whistle","6e634e a89979 fff6d9 b6ac8a 757062 e1dbc7 817562",'x2=".07" y2="1"'),a="M12 52C6 22 31 1 61 2H212L235 14 238 41 226 48H137L108 68Q97 107 56 105 13 103 12 52Z";return M(e,r.shadow(a)+w(-2,54,19,"none",`stroke="${t}" stroke-width="6"`)+m(a,t,'stroke="#4a4131" stroke-width="2"')+m("M76 4H129L121 23H98Z","#252b28")+$("M103 25H226M134 6H214M143 43H233","#fffbe4",2.4)+m("M134 35H231V43H132Z","#463e37",'opacity=".34"')+w(62,55,47,t,'stroke="#5c513b" stroke-width="2"')+w(61,56,38,"none",'stroke="#5a5241" stroke-width="3"')+w(60,55,38,"none",'stroke="#f4ead3" stroke-width="1.5"')+$("M39 54Q46 48 53 54T67 54T81 54M39 62Q46 56 53 62T67 62T81 62","#504233",2)+v(61,43,11,"ORMES","#554e3e",P,j)+$("M23 45Q28 21 55 15M113 46H141M19 54l2 10","#fffbe1",2.5)+r.cover(a,.23))}const rt="M3 2 203 4 222 1 248 3 478 0 655 3 671 0 699 4 702 144 698 187 700 294 531 298 497 294 410 296 401 292 21 297 0 292 3 189 0 51Z";function pt(r,e,t,a,o){return M(`translate(${r} ${e}) scale(${t} ${Math.abs(t)})`,T(w(0,0,6,o)+x(3,s=>$(`M${(s+1)*9} -${12+s*7}q${16+s*7} ${12+s*7} 0 ${24+s*14}`,o,4-s)),a))}function wt(r){const{subject:e,open:t,t:a,mount:o,sheet:s,photo:l,images:i,cover:n}=r,c=e==="chair",f=c?"ring":"chair",d=!!i[f],h=d?l(42,33,344,222,{angle:-4})+l(393,26,366,232,{subject:f,angle:5}):l(75,27,646,314,{angle:-3}),p=t?"":c?ht("M270 448C110 399 236 300 290 383S514 437 501 376Q459 346 483 333")+bt(r,"translate(495 350) rotate(7) scale(1.02)"):ht("M74 445C103 317 189 480 292 426S489 317 432 414 612 508 732 346");let g;if(!t)g=o()+p;else{const b=s(rt)+m("M33 33H665V255H33Z","#8db8b1",'fill-opacity=".41" stroke="#315959" stroke-width="2"')+x(6,y=>$(`M41 ${50+y*36}H658`,"#325b60",1,'opacity=".39"'))+x(17,y=>$(`M${54+36*y} 35V253`,"#325b60",1,'opacity=".22"'))+$("M40 43H656V244H40Z","#42696d",1.2)+$("M349 1L344 101 349 170 345 295","#7e512f",2,'opacity=".26"')+$("M351 1L346 101 351 170 347 295","#fffcd7",2,'opacity=".75"');if(c){const y=x(3,k=>$(`M127 ${94+51*k}H564`,"#275e66",2,'stroke-dasharray="13 4"')+$(`M145 ${83+51*k}v22m401 0v-22`,"#275e66",3))+pt(82,103,1,.04,Q)+pt(615,183,-1,.29,Q)+T(v(108,186,38,a("One","Un"),Q),.08)+T(v(601,112,38,a("Two","Deux"),Q),.33)+bt(r,"translate(263 79) rotate(9) scale(.83)")+(d?T(M("translate(363 250) rotate(-5)",m("M-150-35H163V22L120 24-149 21Z","#f1e4c5")+v(0,7,34,a("Just one.","Un seul."),I)),.54):"");g=h+M("translate(49 190) rotate(2 348 151)",b+y+n(rt))}else{const y="M202 169C233 125 311 101 338 149S383 222 424 190 388 138 435 125 550 145 576 118Q611 100 635 64",k=x(5,S=>M(`translate(${400+49*S} 0)`,m("M1 43H49V243H1Z","#ebe6cf",`opacity="${.21+.12*S}"`)+$("M0 43V244","#43696e",2)+$("M4 44V243","#fffef0",2))),H=w(150,145,73,"none",'stroke="#72371f" stroke-width="37"')+w(150,144,72,"none",'stroke="#bd4c33" stroke-width="32"')+w(150,144,72,"none",'stroke="#fff4d5" stroke-width="32" stroke-linecap="butt" stroke-dasharray="29 84.1" transform="rotate(32 150 144)"')+$("M83 146C83 51 228 49 221 147M96 197Q153 253 206 194","#fff8dc",2,'opacity=".64"'),V=d?pt(280,87,.9,.49,I)+T(v(312,63,29,a("One.","Un."),I),.48):"";g=h+M("translate(54 194) rotate(-2 348 151)",b+k+ht(y)+H+_(y,"#fff6b8",3)+V+n(rt))}}return{art:g,forward:c?a("Read the signals","Lire les signaux"):a("Follow the rope","Suivre la corde"),reverse:c?a("Fold the chart","Replier le plan"):a("Coil the rope","Enrouler la corde"),thought:t?d?c?a("I’m waiting for the second.","J’attends le deuxième."):a("I gripped the rope.","J’ai serré la corde."):c?a("I went in on the second.","Au deuxième, je me mettais à l’eau."):a("It goes up the shallow steps.","Elle remonte les marches du petit bain."):c?a("The metal was cold against my teeth.","Le métal était froid contre mes dents."):a("My palm is wet.","J’ai la main mouillée."),description:t?(c?a("Two soft whistles, one at each end of the pool.","Deux sifflements doux, un à chaque bout du bassin."):a("The wet rope leads from the red ring up the steps.","La corde mouillée de la bouée rouge remonte les marches."))+(d?a(" When the prints touch, one sharp blast."," Les photos se touchent. Un seul coup sec."):""):c?a("A metal whistle hangs across the chair print.","Un sifflet en métal pend sur la photo de la vigie."):a("A coil of rope lies across the photograph of the ring.","Une corde enroulée sur la photo de la bouée.")}}const xt="M268 0L271 8 280 10 278 16 293 24 294 31 306 29 311 36 323 34",zt="M10 10H80L96 26V69L81 84H34V104H96V125H11V63H71V32H10Z",Ft="M0 0H19V63L46 18 70 63V0H92V100H71L46 56 22 100H0Z";function Nt(r){const{open:e,t,small:a,mount:o,tint:s,shadow:l,cover:i}=r,n=s("blue","1c424b 285961 416e71 265258 1e424a"),c=s("cast","af9a74 e9dcbf fff7dc b2a081 f2e7cb"),f="M0 0H323V151H0Z",d=(u,b)=>M(u,$(b,"#09242d",5,'transform="translate(1 -3)"')+m(b,c,'stroke="#694d34"')+$(b,"#fff8df",1,'opacity=".68"')),h=l(f)+m(f,n,'stroke="#6d6150" stroke-width="2"')+$("M1 151H323V0","#11282a",3)+$("M0 149V0H268","#b8c5a5",1.8)+m(xt+"V0Z",c,'stroke="#583f28" stroke-width="1.5"')+$(xt,"#e89e58",2.4,'stroke-dasharray="7 2" opacity=".8"')+m("M268 12l-6 10 4 2 5-7ZM302 39l-6 12 9-5ZM314 43l3 2 3-4Z","#b57544")+d("translate(40.5 144.5) scale(1 -1)",zt)+d("translate(174.5 133.5) scale(1 -1)",Ft)+K(20.5,75.5,6,36)+K(302.5,75.5,6,-31)+$("M18 82 22 101 21 112M304 83 301 104 302 125M95 125l11-3 3-5","#b6794c",1.6,'opacity=".76"')+$("M3 9 10 8M283 94l-13 22M79 55l-7 6M74 58l-6 6M42 136l28-11M8 143l33-6","#fff0ca",.8,'opacity=".65"')+i(f,.29),p="M0 28V0H36M172 0H207V28M0 68V96H36M172 96H207V68";return{art:e?a()+M("translate(107 208) rotate(-5 294 132) scale(1.82)",T(h)+_("M265-7C289-19 334-2 334 17S313 53 292 44 247 8 268-7Q282-14 297-12",I,2,.26)):o()+M("translate(296.5 210) rotate(-2.2 103.5 48)",$(p,"#1c130d",6,'opacity=".51"')+$(p,"#f8eab9",3)),forward:t("Enlarge the plate","Agrandir la plaque"),reverse:t("See the board","Revoir le plongeoir"),thought:e?t("My nail caught on that edge.","Mon ongle accrochait ce bord."):t("The last rung was cold.","Le dernier barreau était froid."),description:e?t("Raised letters read 5 M. A chip of blue enamel is missing from the upper right corner.","Plaque en relief, 5 M. Il manque un éclat d’émail bleu en haut à droite."):t("Four crop marks over my photograph of the high board.","Quatre repères de recadrage sur ma photo du haut plongeoir.")}}function Bt(r){const{open:e,t,tint:a,sheet:o,mount:s,cover:l,ref:i}=r,n=a("shell","15181d 514b45 302f2c 161817 383733"),c="M6 0H564Q573 0 573 10V340Q573 351 563 351H10Q0 351 0 338V10Q0 0 6 0Z",f=(u,b)=>M(`translate(${u} 187)`,w(0,0,45,"#131512")+w(0,0,41,"#968268")+x(b,y=>w(0,0,40-y*1.6,"none",`stroke="${y%2?"#4b3027":"#795343"}" stroke-width="1.75"`))+w(0,0,26,"#d7cdb5")+w(0,0,19,"#10100f")+x(6,y=>m("M-3-21V-13H3V-21Z","#d4cbb2",`transform="rotate(${60*y})"`))),d=o(c,n)+x(17,u=>$(`M12 ${46+u*12}H28m516 0h17`,"#0c1012",5))+`<rect x="34" y="23" width="505" height="246" rx="14" fill="${i("print-stock")}"/>`+$("M49 85H523M49 114H523","#b59e79",1.5)+m("M35 128H538V247H35Z","#a7422d")+$("M36 139H535M36 237H535","#ebad63",3)+m("M153 139H422A48 48 0 1 1 422 235H153A48 48 0 1 1 153 139Z","#37322b",'stroke="#d9c6a9" stroke-width="2"')+f(157,e?9:4)+f(417,e?4:9)+m("M218 163H355V212H218Z","#120f0e",'stroke="#746d58" stroke-width="3"')+m("M241 164H331V210H241Z","#978b75")+x(15,u=>$(`M${244+6*u} 165v${u%7===0?19:8}`,"#ead7ad",1.5))+v(70,77,43,e?"B":"A",Q,P,j)+v(286,75,e?37:43,e?t("Gala rehearsal","Répétition du gala"):"Gala",Q)+v(494,76,22,"C60",I,P,j)+$("M93 346 111 284H459L477 346Z","#888472",2.5)+x(4,u=>w([160,208,364,412][u],315,u===0||u===3?14:7,"#141518",'stroke="#77715e" stroke-width="3"'))+x(4,u=>K(u%2?555:18,u<2?17:333,8,17+41*u))+K(286,281,6,-12)+l(c,.14),h="M0 3H654L652 97 0 94Z",p=u=>M(`translate(${u} 25)`,x(4,b=>$(`M0 ${12*b}h169`,"#928366",1))+x(6,b=>M(`translate(${12+26*b} ${[30,25,11,7,19,25][b]})`,m("M-7 0Q-4-7 6-4Q10 1-3 5Q-10 5-7 0",Q)+$("M6-1V-27l9 6",Q,2)))),g=o(h)+p(21)+p(461)+T(v(266,66,43,t("hic!","hic !"),I),.36)+T(v(383,69,42,t("hic!","hic !"),I),.56)+l(h);return{art:e?M("translate(110 32) rotate(2 287 175)",d)+M("translate(74 389) rotate(-2 327 50)",g):s()+M("translate(392 268) rotate(-5 188 110) scale(.63)",d),forward:t("Turn the tape over","Retourner la cassette"),reverse:t("Back to side A","Revoir la face A"),motion:"turn",thought:e?t("That little hiccup. Mine.","Ce petit hoquet. Le mien."):t("I know the tune on this side.","Je connais l’air de cette face."),description:e?t("Side B. The gala rehearsal stops for two baby hiccups, then the tune starts again.","Face B. La répétition du gala s’interrompt. Deux hoquets de bébé et la musique reprend."):t("Side A of a cassette marked “Gala” on the photograph of the tape player.","Sur la photo du magnétophone, la face A d’une cassette marquée « Gala ».")}}function Yt(r){const{open:e,t,tint:a,photo:o,mount:s,clip:l,shadow:i}=r,n=a("rim","42311c ffedbf d0a865 5b4223 dfbf87 efddc3 705037",'x2=".6" y2=".88"'),c=a("glass","798b7d 334e54 0a1620 1b2634 454853",'x2=".4" y2=".9"'),f=u=>`M-${u} 0a${u} ${u} 0 1 1 ${2*u} 0a${u} ${u} 0 1 1 -${2*u} 0`,d=i(f(227))+w(0,0,226,n)+w(0,0,222,"#191a1b")+x(100,u=>$("M0-220V-212",u<30?"#867c6a":"#5f5545",6,`transform="rotate(${3.6*u})"`))+w(0,0,208,n)+w(0,0,204,"#141619")+x(40,u=>$(`M0-199V-${u%5?195:189}`,"#bbaa87",u%5?1:2,`transform="rotate(${u*9})"`))+x(6,u=>M(`rotate(${-70+28*u})`,v(0,-161,22,["2","2.8","4","5.6","8","11"][u],"#e7d6b3",W,j)))+x(2,u=>K(u?173:-173,23,6,30+u*20))+v(0,183,20,"50 mm","#e7d6b3",W,j)+w(0,0,152,n)+w(0,0,148,"#091117");function h(u,b){const y=a(u+"-blades",b?"cbbaa0 627b75 203b4a":"373739 15232d 516167",'x2=".24" y2=".92"'),k=e?55:112,H=(k*.7071).toFixed(2),V=`M0 -${k}L${H} -${H}Q122 -72 155 -184A241 241 0 0 0 -20 -240Q35 -137 0 -${k}Z`,S=x(8,E=>M(`rotate(${E*45})`,m(V,y,'stroke="#111a24" stroke-width="1.5"')+$(`M0 -${k}L${H} -${H}`,b?"#feeaa9":"#a7c3b9",1.8)));return l(u,f(144),w(0,0,145,c)+(b?"":o(-152,-152,304,304,{frame:0,fit:"slice",opacity:.43}))+`<g class="hall-iris" style="--hall-beat:${b?.06:.32}s">${S}</g>`)}const p=d+h("iris",!1)+(e?M("translate(67 -63) scale(.355) rotate(17)",w(0,0,148,n)+h("echo",!0),'opacity=".82"'):"")+m("M-137-4Q-129-121-9-137L-32-109Q-106-92-118-6Z","#fff8cd",'opacity=".21"')+m("M-114-2Q-103-69-41-100L-60-66-103 10Z","#f0f9f2",'opacity=".3"')+$("M-91 102Q16 198 127 48","#8299bc",3,'opacity=".59"')+$("M-67 97Q14 153 94 78","#c5b7bc",1.4,'opacity=".6"')+w(48,27,6,"#efedbf",'opacity=".63"');return{art:e?`<style>@media (prefers-reduced-motion:no-preference){
    .paper-face.revealing .hall-iris{animation:hall-shutter .27s var(--hall-beat) ease-out both}
    @keyframes hall-shutter{0%{transform:scale(2.04)}57%{transform:scale(.88)}100%{transform:none}}
  }</style>`+o(42,71,r.tall?349:602,389,{angle:-5})+M("translate(538 262) rotate(-8)",p):s()+M("translate(630 365) scale(.55) rotate(8)",p),forward:t("Stop down","Fermer le diaphragme"),reverse:t("Open the iris","Rouvrir"),thought:e?t("I hadn’t even pressed the button.","Je n’avais même pas appuyé."):t("I could see my own lens.","Je voyais mon objectif dedans."),description:e?t("A second, smaller aperture reflected high in the glass closes a beat before mine.","En haut de la lentille, le reflet d’un second diaphragme se ferme juste avant le mien."):t("An open lens in front of my photograph of the tripod.","Un objectif grand ouvert devant ma photo du trépied.")}}function Xt(r){const{t:e}=r,t="#294e53",a="#eee0bf",o="#55817f",s="M0 0H620V345H0Z",i=m("M0 202V69A69 69 0 0 1 138 69V202Z",a,'stroke="#204049" stroke-width="8"')+x(6,d=>$(`M69 68L${69+64*Math.cos(Math.PI*d/5)} ${68-64*Math.sin(Math.PI*d/5)}`,t,2))+$("M6 67H132M40 68A29 29 0 0 1 98 68M27 67V198M55 67V198M83 67V198M111 67V198",t,3.8)+x(4,d=>$(`M0 ${88+d*28}H138`,t,2))+$("M-6 202V69A75 75 0 0 1 144 69V202M-12 202V69A81 81 0 0 1 150 69V202",a,2)+m("M7 179V157L22 165 61 95 92 141 130 106V180Z",t,'opacity=".36"')+x(10,d=>$(`M3 ${140+5*d}l125 -24`,o,1.3,'opacity=".6"')),n=m("M0 0H31L27 17H23V200L31 218H0L8 199V17H4Z",a,'stroke="#274446" stroke-width="2"')+$("M2 5H29M7 18H27M10 19V200H23V18M2 212H29M16 20V196",t,2.1)+x(24,d=>$(`M2 ${32+d*7}l7 5`,a,1)),c=x(15,d=>M(`translate(${d*40+10} 202)`,$("M0 0V47H40V0L20 18 0 0M0 21 20 41 40 21M20 20V39",t,3.5)+w(20,21,10,"none",`stroke="${t}" stroke-width="3"`)))+$("M5 196H615M6 252H615",t,8)+$("M6 195H614M4 250H616",a,2),f=m(s,t)+x(82,d=>$(`M2 ${d*4.1+3}H618`,o,1.4))+x(3,d=>M(`translate(${51+d*190} 24)`,i))+m("M4 179H616V255H4Z",a)+m("M6 224H614V253H6Z",o,'opacity=".73"')+x(4,d=>M(`translate(${9+d*190} 37)`,n))+c+x(22,d=>$(`M${12+d*11} 257l-10 15M${376+d*11} 257l-10 15`,a,2))+$("M14 277H606M17 284H603M16 333H604",a,2)+m("M167 266H453L465 278V314L452 328H167L155 315V277Z",t,`stroke="${a}" stroke-width="4"`)+v(310,312,43,e("GALLERY","GALERIE"),a,P,'font-weight="bold" letter-spacing="7"')+x(2,d=>M(`translate(${d?489:26} 292)`,$("M0 5q9-8 18 0t18 0 18 0 18 0 18 0 18 0M0 20q9-8 18 0t18 0 18 0 18 0 18 0 18 0",a,3)))+$("M2 2H618V343H2Z",t,4)+$("M6 6H614V339H6Z",a,2);return M("translate(654 36) scale(-1 1)",f)}function Wt(r){const{open:e,t,tint:a,mount:o,sheet:s,cover:l}=r,i=a("fold","9b865e fef3ce e7d1a3 a8996f 785e42",'x2=".42" y2="1"'),n="M1 1 70 3 81 1 389 2 401 1 678 4 687 1 688 223 686 242 690 310 686 349 640 410 491 412 0 409 3 277Z",c=s(n)+$("M30 33H657V385H30Z","#ad9463",3)+$("M31 33H657V386H31Z","#fffbe1",2)+Xt(r)+m("M597 398Q628 371 633 331L688 349Q672 387 640 410Z","#0a1e22",'opacity=".34"')+m("M633 410Q666 398 687 349Q665 354 628 344Q652 376 633 410Z",i)+l(n,.42),f="M0 0Q96 33 372 0L376 105 373 129 4 133Z",d=s(f)+m("M0 0Q112-22 372 0L361 63Q166 88 0 60Z",i)+m("M15 57Q31 3 130 14L353 11Q367 17 355 24L130 29Q54 28 15 57","#293d42",'opacity=".77"')+$("M15 87Q71 96 352 80","#8a633e",2)+x(4,h=>$(`M${257+h*14} ${108-h}l19 -7`,"#264449",h+1,'opacity=".59"'))+l(f,.24);return{art:e?M("translate(55 55) rotate(-3 344 206)",c):o()+M("translate(370 318) rotate(4 184 65)",d),forward:t("Roll the proof over","Retourner l’épreuve"),reverse:t("Roll it back","Enrouler l’épreuve"),motion:"turn",thought:e?t("I can read it in a mirror.","Dans une glace, j’arrive à lire."):t("It still sticks to my fingers.","Ça me colle encore aux doigts."),description:e?t("Arched windows and the gallery balustrade in a fresh ink impression. Even “GALLERY” reads backwards.","Verrières en plein cintre et balustrade sur l’épreuve fraîche. Même « GALERIE » se lit à l’envers."):t("A damp proof curls over the bottom of my press photograph.","Une épreuve humide s’enroule au bas de ma photo de la presse.")}}function _t(r){const{open:e,t,sheet:a,tint:o,cover:s,mount:l,small:i}=r,n=o("carbon","162436 26314c 4b5278 121d38 3f496e 191e3a"),c="#333f74",f="#864f27",d="M0 0H624L632 31 626 67 630 86 623 280 587 305 31 307 0 299Z",h=a(d,n)+$("M109 14 67 291M112 11 71 291M391 274 601 219M470 272 608 229","#7985ab",2,'opacity=".35"')+m("M589 304 579 261 620 280Z","#666580")+s(d,.34),p="M1 3 141 1 144 3 170 0 195 3 621 1V300L581 302 578 299 0 302Z",g=(y,k,H)=>M(`translate(78 ${y}) rotate(${k})`,T($("M0 0H267V63H0ZM6 6H261V57H6Z",c,2.7,'stroke-dasharray="71 1 23 .5"')+v(134,44,34,t("ADMITTED","ENTRÉE"),c,P,j)+v(136,46,34,t("ADMITTED","ENTRÉE"),c,P,j+' opacity=".32"'),H)),u=M("translate(461 177) rotate(23)",T(w(0,0,66,"none",`stroke="${f}" stroke-width="13" opacity=".23"`)+w(0,0,67,"none",`stroke="${f}" stroke-width="4" stroke-dasharray="83 6 59 12 3 3" opacity=".6"`)+w(0,0,60,"none",'stroke="#974a22" stroke-width="6.5" stroke-dasharray="2 5" opacity=".44"')+$("M-62-21A66 66 0 0 1 41-53M-58 31Q-25 80 38 53",f,2)+m("M-19 60Q3 67 20 64L9 68Q22 73 13 76L7 71-21 73-36 60Z",f,'opacity=".4"')+x(5,y=>w(y*9-19,74+y%2*6,1+y%3,f,'opacity=".62"')),.53)),b=a(p,"#f3e5be")+x(2,y=>M(`translate(${y?604:17} 0)`,$(`M${y?-15:15} 0V300`,"#947b5a",1.5,'stroke-dasharray="5 6"')+x(10,k=>w(0,16+30*k,6.3,n,'stroke="#b19d75" stroke-width="1.5"'))))+v(177,44,23,t("TILL   /   COPY","CAISSE   /   DOUBLE"),c,W,j)+v(467,44,21,"Nº 012885",I,W,j)+$("M42 62H579M42 66H579M42 267H580M42 274H580M372 65V267","#6f868f",2)+x(4,y=>$(`M42 ${102+43*y}H579`,"#908e76",1,'opacity=".57"'))+g(94,-3,.02)+g(175,3,.26)+u+s(p,.32);return{art:e?i()+M("translate(99 163) rotate(4 313 151)",h)+`<g class="hall-slip">${M("translate(65 153) rotate(-4 306 153)",b)}</g>`:l()+M("translate(310 272) rotate(4 215 107) scale(.67)",m("M15 0H645V323H14Z","#e7dcb7")+h),forward:t("Peel off the carbon","Soulever le carbone"),reverse:t("Cover the copy","Recouvrir le double"),thought:e?t("I can feel the coin in my palm.","Je sens la pièce dans ma paume."):t("I used to get blue fingers.","J’avais les doigts tout bleus."),description:e?t("Two admission stamps show through on the till copy beside a single ring left by a coin.","Sur le double de la caisse, deux tampons « Entrée » et la trace ronde d’une seule pièce."):t("A dark sheet of carbon paper lies over the accounts.","Une feuille de carbone bleu nuit recouvre les comptes.")}}function Kt(r){const e=r.tint("door","365255 55716b 406064 28494c"),t=r.tint("wood","d2a668 b67843 884b28 d6b772 854721",'x2=".83" y2=".75"'),a=r.tint("linen","b78d5a f4dfb1 fff6dc e8d3a9 fff8de c29869"),o=m("M0 0H480V460H0Z","#e7d6b3")+x(11,c=>$(`M0 ${28+c*43}H480M${33+c*43} 30V460`,"#968365",1.8))+$("M0 136H480","#477174",16)+$("M0 154H480","#477174",4)+m("M0 0H480V25H0Z","#684e3b")+$("M0 26H480","#aa8a5a",9),s=x(2,c=>M(`translate(${35+c*287} 79)`,m("M2 0H112V289H2Z",e,'stroke="#1d3635" stroke-width="4"')+$("M5 285V4H107","#aeae86",2)+x(6,f=>$(`M28 ${24+f*7}h60`,"#182f30",3)+$(`M28 ${26+f*7}h60`,"#88a08a",1))+m("M32 80H84V108H32Z","#d4c19b",'stroke="#112d2b" stroke-width="1.5"')+M("translate(58 100) scale(-1 1)",v(0,0,20,String(42+c),Q,W,j))+w(89,162,9,"#162f2e")+w(88,160,6,"#d5bb78")+$("M26 267H89M26 259H89","#1e3738",4))),l=m("M0 384L108 330H436L473 422 158 439Z","#2e352a",'opacity=".6"')+m("M106 330H126V412H106ZM356 330H376V412H356Z","#432e22")+m("M32 340L68 302H396L444 340V360H32Z",t,'stroke="#603d20" stroke-width="3"')+$("M35 340H440M61 313H406M48 326H420","#57321d",3)+$("M38 344H438M55 317H409M44 330H427","#ffe5a7",1)+$("M92 349H163M255 352H406M73 322H254M188 336H346","#78472c",1.6)+m("M60 338 133 301H332L287 337Z","#4a2816",'opacity=".48"'),i="M8 0Q41-3 93 1L153-1Q170 0 170 12T153 25L91 24 11 26Q-1 24 0 11T8 0Z",n=x(12,c=>{const f=["#4a7c7c","#b6553c","#4f7b76","#cca14f"][c%4];return M(`translate(${143+[0,8,-9,3,14][c%5]} ${301-24.65*c}) rotate(${[-1,1,-1.7,.4,1][c%5]} 84 12)`,m(i,c===3||c===9?"#83aca3":a,'stroke="#796247" stroke-width="1"')+$("M7 4Q110 9 156 4","#fffcde",2.4,'opacity=".74"')+$("M52 22 161 20M14 20Q-2 17 10 12H91","#8d744d",2,'opacity=".7"')+$("M31 2L29 21M136 2L134 21",f,6)+$("M39 2L37 21M144 2L142 21",f,2))});return o+s+l+n}function te(r){const{open:e,t,mount:a,photo:o,clip:s,tint:l,shadow:i,cover:n}=r,c=l("silver","b5d1c5 677874 cde4dd 7ca3a0 e6e6cb 6e8480"),f="M4 98 82 26 275 0 285 8 372 0 471 117 431 326 297 455 96 397 42 356 50 320 0 276Z",d=e?Kt(r):M("translate(480 0) scale(-1 1)",o(0,0,480,460,{fit:"slice",frame:0,opacity:.68})),h=i(f)+m(f,c,'stroke="#2a3a39" stroke-width="13"')+s("shard",f,d+m("M28 0H141L0 420ZM245 0H278L22 460H-7ZM372 0H493L220 456H170Z","#dbf3e8",'opacity=".15"')+$("M339 86 256 178M187 266l38-48M74 371 100 339M311 346l-11 19 6-4 3 2 41-53","#fff9da",1.9,'opacity=".72"'))+$(f,c,7)+$("M0 277 6 101 84 29 275 3M371 5 467 118 428 325 297 451","#fffce8",3)+m("M96 397 122 389 158 414M433 326 417 329 399 357M276 3 264 21 293 7","#ccdfcd")+n(f);return{art:e?o(42,53,r.tall?343:533,389,{angle:-4})+`<g class="hall-slip" style="--hx:120px;--hy:180px">${M("translate(293 34) rotate(3 235 220)",h)}</g>`:a()+M("translate(505 276) rotate(4 96 111) scale(.46)",h),forward:t("Tilt the shard","Incliner l’éclat"),reverse:t("Lay it flat","Le reposer"),thought:e?t("I always looked under the bench first.","Je regardais d’abord sous le banc."):t("I used to stare at this mirror.","Je passais mon temps devant cette glace."),description:e?t("In the shard the changing room is intact. Folded towels rise from a wooden bench to the ceiling.","Dans l’éclat, le vestiaire intact. Des serviettes pliées s’empilent du banc en bois jusqu’au plafond."):t("A loose mirror shard reflects the abandoned changing room.","Un morceau de miroir reflète le vestiaire abandonné.")}}function Lt(r){const{shadow:e,tint:t,cover:a}=r,o=t("lacquer","53140f 90281b c63c26 e96036 b12519 841609 52180e",'x2=".1" y2=".77"'),s=t("cap","842315 d74c2a 912014 6e1d15 54160f",'x2=".75" y2="1"'),l="M12 95Q25 37 121 29C233 7 367 8 475 28Q564 39 582 93L596 137Q597 172 565 184L476 203Q433 210 418 145L408 113Q400 96 369 96H233Q184 95 180 117L171 158Q154 215 117 205L37 182Q-7 171 3 133Z",i=(n,c)=>M(`translate(${n} 131) rotate(${c})`,w(0,0,85,s,'stroke="#5c190f" stroke-width="3"')+w(0,2,75,s,'stroke="#db6335" stroke-width="2.5"')+w(0,1,63,s,'stroke="#52140c" stroke-width="3"')+$("M-65 3Q-62-57 2-65M-70 23Q-42 91 44 59","#ffac76",2.5,'opacity=".81"')+w(0,0,4.6,"#350c08")+x(3,f=>x((f+1)*6,d=>M(`rotate(${d*60/(f+1)})`,w(0,-14*(f+1)+1.4,4.8,"#da592e")+w(0,-14*(f+1),4.6,"#300d0a")))));return e(l)+m(l,o,'stroke="#581813" stroke-width="4"')+$("M142 34Q299 7 461 35M196 37Q246 30 314 31","#ff9761",4,'opacity=".83"')+$("M152 105Q195 74 280 84L444 89","#5c170e",3.3)+i(90,-11)+i(509,12)+a(l,.14)}function ee(r){const{called:e,open:t,t:a,mount:o,sheet:s,cover:l}=r,i="M0 2 86 3 102 1 159 3 188 2 596 0 598 225 583 230 553 227 440 232 0 229Z",n=$("M646 126Q762 131 743 185L692 302","#601309",13)+x(14,p=>M(`translate(${694-p*7} ${276+14*p}) rotate(20)`,$("M-15-9C-26-16-31 13-9 13Q36 14 21-4L-3-7","#430e0c",9)+$("M-19-3C-24 13-9 13 13 9","#b94429",4)+$("M-14 8l17 1","#f77b4c",1.6))),c=_("M92 115Q139 112 151 110C164 107 173 121 179 115S187 91 194 114 207 159 213 108 224 54 232 109 245 126 253 110 263 124 274 116Q302 109 335 114L539 114",Q,3.8,.08)+T(v(312,192,37,a("One breath. Then nothing.","Un souffle. Puis rien."),Q),.4),f=T(v(274,63,39,a("“Les Hommes?”","« Les Hommes ? »"),Q),.05)+T(v(319,125,43,"Les Ormes.   O R M E S.",I),.25)+T(v(327,188,39,a("Shallow end. Hurry.","Le petit bain. Vite."),I),.53),d=s(i)+x(3,p=>$(`M8 ${70+61*p}H588`,"#688893",1.4,'opacity=".53"'))+$("M42 3V228M47 3V228","#ad5340",1,'opacity=".65"')+(e?f:c)+l(i,.21);return{art:t?n+M("translate(89 43) rotate(-5 296 118)",Lt(r))+M("translate(44 253) rotate(2 300 113)",d):o()+M("translate(368 315) scale(.48 .36)",n)+M("translate(317 321) rotate(-6 196 80) scale(.66)",Lt(r)),forward:a("Lift the receiver","Décrocher"),reverse:a("Hang up","Raccrocher"),thought:t?e?a("I know the voice now.","Je reconnais la voix, maintenant."):a("I hold my breath to hear hers.","Je retiens mon souffle pour entendre le sien."):a("My fingers know the number.","Mes doigts connaissent le numéro."),description:t?e?a("Reception call. “Les Hommes?” “Les Ormes. O R M E S. Shallow end. Hurry.”","Appel de l’accueil. « Les Hommes ? » « Les Ormes. O R M E S. Le petit bain. Vite. »"):a("A single breath on the line. Then silence.","Un seul souffle au bout du fil. Puis le silence."):a("The red receiver lies over the photograph of reception.","Le combiné rouge repose sur la photo de l’accueil.")}}function at(r,e,t,a,o,s="whole"){const l=m("M-16 29Q-17 18-11 13C-4 9 10 17 14 29 18 42 13 53 0 54Q-15 55-16 29Z",o),i=m("M13 24C9 10 5 7-5 5Q-19 2-23-14C-29-39-5-38 11-27Q23-18 17-2L14 17Z",o)+w(-17,-46,9.3,o)+w(-1,-45,6,o)+w(10,-41,5,o)+w(18,-35,4,o)+w(24,-28,3.8,o);return M(`translate(${r} ${e}) rotate(${t}) scale(${a} ${Math.abs(a)})`,(s==="pad"?"":l)+(s==="heel"?"":i),'opacity=".87"')}function re(r){const e=r.tint("gauge","604725 b67d34 e5d194 977140 573716 f1c687 60462a",'x2=".6" y2=".76"');return w(4,8,105,"#111a12",'opacity=".6"')+w(0,0,105,e)+w(0,0,93,"#493522")+w(0,0,88,r.ivory)+x(31,t=>M(`rotate(${-120+t*8})`,$(`M0-82v${t%5?7:13}`,Q,t%5?2:3)+(t%5?"":v(0,-50,17,t/5,Q,P))))+v(0,48,18,"bar",Q,W)+$("M-18 19 52-55",I,4)+w(0,0,9,e)+$("M-77-25Q-61-75-3-80","#fffeef",7,'opacity=".72"')}function ae(r){const{open:e,t,mount:a,photo:o,sheet:s,cover:l,tint:i}=r,n=i("tank","4a7773 98b2a1 ced8bc 86aba2 38696b"),c=i("enamel","204849 356c69 255453"),f="M-50 37V-35Q-50-67-18-70H23Q49-67 50-37V37Q49 59 0 59T-50 37Z",d=(u,b)=>M(`translate(${u} ${b})`,m("M-44 46H43L49 66H-51Z",Q)+m(f,n,`stroke="${Q}" stroke-width="2.7"`)+x(3,y=>$(`M-49 ${y*35-35}q49 12 98 0`,Q,3)+$(`M-49 ${y*35-31}q49 12 98 0`,"#eddbad",2.5,'stroke-dasharray="1 9"'))+$("M-19-67Q-40-59-40-36M-42-21V-4M-42 7V32","#fffde3",2,'opacity=".8"')+m("M-19-18H11V-6H-19Z","#34595d")+$("M-13-15H7M-13-10H0","#dfd1a9",1)+w(-4,20,19,Q)+w(-4,20,15,n,'stroke="#ebdeb4" stroke-width="2" stroke-dasharray="1 6"')+w(-4,20,12,"#2d5556")+$("M22-12H38V51M16 17H41",Q,3)+w(31,-35,12,r.ivory,`stroke="${Q}" stroke-width="2"`)+$("M31-34l-6-4",I,2)),h=M("translate(339 32) rotate(-2)",s("M0 0H319V73H0Z",c)+$("M6 6H313V67H6Z","#e7debc",1.7)+v(138,48,30,"BASSIN Nº 2","#f7e9c6",P,j)+m("M270 55V31L257 44 250 35 276 10 302 35 294 44 282 31V55Z","#ffcb63")+K(15,35,5,23)+K(305,35,4,-21)),p="M437 179V135H558V179M380 235H331V258H59",g=s(rt)+x(13,u=>$(`M10 ${19+u*21}H690`,"#51848a",1,'opacity=".2"'))+x(31,u=>$(`M${32+21*u} 12V280`,"#468d93",1,'opacity=".18"'))+$(p,Q,15)+$(p,"#6d9c97",9)+$(p,"#eee2b3",1.6)+d(437,209)+d(558,209)+h+T(at(72,113,-9,1,"#315a5e","heel")+v(68,221,31,t("Heel","Talon")),.05)+T(at(167,125,5,-.88,"#315a5e","pad")+v(161,221,31,t("Slap","Clac")),.27)+T(at(271,72,5,.65,"#315a5e","heel")+v(273,221,31,t("Scrape","Racle")),.5)+x(6,u=>_(`M${262+u*3} 100l${u*2-4} ${54+u%3*9}`,"#315a5e",1.9,.54))+$("M338 5 340 145 336 291","#5d5539",2,'opacity=".28"')+l(rt);return{art:e?o(54,22,524,278,{angle:-4})+M("translate(51 189) rotate(-1 350 147)",g):a()+M("translate(626 361) rotate(-6)",re(r)),forward:t("Follow the pipe","Suivre le tuyau"),reverse:t("Go back to the gauge","Revoir le cadran"),thought:e?t("I stopped. The pipe kept walking.","Je m’arrête. Le tuyau continue."):t("I hear my steps in the pipe.","J’entends mes pas dans le tuyau."),description:e?t("Heel, slap, scrape. The sequence repeats in the pipe. A blue enamel arrow points past both tanks toward Basin 2.","Talon, claque, frottement. Le tuyau répète mes pas. Une flèche émaillée indique le bassin 2 au-delà des deux réservoirs."):t("A pressure gauge lies on my print of the pump plate.","Un manomètre posé sur ma photo de la plaque de la pompe.")}}function oe(r){const{open:e,t,mount:a,photo:o,sheet:s,cover:l,tint:i}=r,n=i("paving","d9c89e e8dab7 f9e9c8 e2d7b6 c8b991"),c=i("trough","244b50 34696c 659b94 8bb4a0 52908b 437775",'x2=".06" y2="1"'),f="M0 0H664V433H0Z",d="#285c61",h=k=>M(`translate(0 ${k})`,m("M0 0H664V27H0Z","#3c5149")+x(55,H=>$(`M${H*12+7} 1v23`,"#d9d4b8",8))+$("M0 0H664M0 26H664","#ece0c0",3)),p=s(f,n)+x(13,k=>$(`M${51*k} 1V431`,"#878974",1.9))+x(8,k=>$(`M1 ${54*k}H663`,"#858877",1.8))+m("M0 146H664V286H0Z",c,'opacity=".93"')+x(7,k=>$(`M8 ${154+20*k}q23 -13 45 0${"t45 0".repeat(13)}`,"#c7e4c4",2.8,'opacity=".14"'))+h(119)+h(286),g=(k,H,V,S,E)=>T(at(k-V*38,H+3,-8,-V,S)+at(k+V*38,H-4,9,V,S),E),u=T(x(12,k=>M(`translate(488 216) rotate(${k*30+6})`,m("M0 -63Q-8-72 0-84Q6-67 0-63Z","#eef4d9")+w(5,-91,3,"#e1efd5")))+$("M416 195Q463 133 524 158M556 243Q525 287 459 272M533 282Q568 266 575 222M410 256 394 268","#eef6da",3),.66),b=_("M114 349C26 269 52 117 115 74M94 75 119 68 113 90",I,3.4,.04),y=p+g(172,370,.89,d,0)+g(488,368,.7,d,0)+b+g(172,59,.9,d,.38)+g(488,217,.71,"#143c40",.58)+u+x(13,k=>w(k%2?124+k*10:457+k*8,315+k*17%47,1.4+k%3,d,'opacity=".65"'))+l(f,.31);return{art:e?o(48,38,680,434,{angle:-4})+M("translate(72 46) rotate(2 332 216)",y):a()+M("translate(443 337) rotate(-5)",s("M0 0 287 1 294 137 174 139 144 135 0 140Z")+g(89,72,.88,d,0)+g(221,69,.65,d,0)),forward:t("Follow the wet prints","Suivre les traces"),reverse:t("Back to the edge","Revenir au bord"),thought:e?t("I thought I could make it too.","Je croyais pouvoir sauter aussi loin."):t("It stung between my toes.","Ça me piquait entre les orteils."),description:e?t("The larger footprints jump clear of the disinfectant channel. The smaller pair splashes down in it.","Les grands pieds franchissent le pédiluve d’un bond. Les petits atterrissent en plein dedans."):t("Two pairs of wet footprints at the edge of the footbath.","Deux paires de traces mouillées au bord du pédiluve.")}}const se={ticket:Ot,heron:Dt,ring:wt,chair:wt,"haut-plongeoir":Nt,bande:Bt,trepied:Yt,press:Wt,carbon:_t,shards:te,appel:ee,valve:ae,footbath:oe};function le(r){const e=Pt(r),{art:t,...a}=se[r.subject](e);return{...a,art:e.finish(t)}}const q=(r,e)=>Array.from({length:r},(t,a)=>e(a)).join(""),it="Helvetica,Arial,sans-serif",ut="#244e68",ie="#fff6d8";function A(r,e,t=.86,a=.45,o="ease-in-out"){return`<style>@media (prefers-reduced-motion:no-preference){
    .paper-face.revealing .s2-${r}{animation:s2-${r} ${t}s ${o} both}
    .paper-face.concealing .s2-${r}{animation:s2-${r} ${a}s ${o} reverse both}
    @keyframes s2-${r}{${e}}
  }</style>`}function U(r,e,t='x2=".83" y2=".71"'){const a=e.split(" ");return`<linearGradient id="${r}" ${t}>${a.map((o,s)=>`<stop offset="${s/(a.length-1)}" stop-color="#${o}"/>`).join("")}</linearGradient>`}function ne({id:r}){return`<defs>
    ${U(r("stock"),"d9b786 fdf1cf fff7e2 f3e5c4 e3c796")}
    ${U(r("nickel"),"364446 9ca9a6 fcf8e5 88a5a9 314854 788076 d4ded5 344449")}
    ${U(r("gold"),"6e391c d08c40 ffe8a6 b87934 65371b eac67a ac6a34")}
    ${U(r("glass"),"17384a 497c83 8dc2bd 588988 225969 173243")}
    <pattern id="${r("fibre")}" width="73" height="67" patternUnits="userSpaceOnUse">
      <path d="M1 22l1 1m16 13 3 2m4-22 2 1m27 14 2 1M63 7l4 2M42 54l2 2M9 49l2 1M26 61l2-1M38 5l1 1" stroke="#48301c" opacity=".19"/>
      <path d="M8 16l2 1M37 24l2 2M55 46l5-3M1 62l7-1M16 57l3-1M55 52l4 1M44 8l2-1" stroke="#fff9cd" opacity=".45"/>
    </pattern>
    <g id="${r("tape")}">
      <path d="M0 0H142l-3 6 3 3-3 5 2 2-1 6 3 3-2 5H1l2-5-3-4 3-5-3-6 2-3Z" fill="#d2a254" fill-opacity=".51" stroke="#9e7034" stroke-opacity=".44"/>
      <path d="M4 1H140M12 28l8-26m15 17 2 10m64-28 4 9 2 19M74 14l9-13" fill="none" stroke="#fffbce" opacity=".72"/>
      <path d="M4 29H140M21 2l-8 26m87-26 4 11" fill="none" stroke="#734925" opacity=".34"/>
    </g>
    <g id="${r("drop")}">
      <ellipse cx="1" cy="3" rx="8" ry="10" fill="#072534" opacity=".58"/>
      <ellipse rx="8" ry="10" fill="#71b1ba" fill-opacity=".53" stroke="#bce8e7"/>
      <path d="M-5-2Q-4-7 0-7M3 7l2-2" stroke="#fffdeb" stroke-linecap="round" stroke-width="2.6" fill="none"/>
      <path d="M-5 5Q-1 11 5 4" stroke="#c4fcff" stroke-width="1.5" fill="none"/>
    </g>
  </defs>`}function J({paint:r},e,t,a,o,s,l=0){return`<g transform="translate(${e} ${t}) rotate(${l} ${a/2} ${o/2})">
    <rect x="3" y="6" width="${a}" height="${o}" fill="#190c06" opacity=".46" rx="2"/>
    <rect width="${a}" height="${o}" fill="${r("stock")}" stroke="#c09e71" rx="1"/>
    <path d="M1 ${o-1}V1H${a-1}M${a-45} 1l44 46M2 ${o-31}l29 30" fill="none" stroke="#fffbe7" opacity=".82"/>
    ${s}
    <rect width="${a}" height="${o}" fill="${r("print-grain")}" opacity=".13"/>
    <rect width="${a}" height="${o}" fill="${r("fibre")}" opacity=".72"/>
  </g>`}function st({photo:r,paint:e,sizes:t,entry:a,subject:o},s,l,i,n=!1){const c=t?.[o]??a,f=c?.width/c?.height,d=n&&f>0?Math.min(l,i*f):l;return`<rect x="${s}" y="${s}" width="${l}" height="${i}" fill="#183039"/>
    ${r(s,s,d,i,{frame:0})}
    <rect x="${s}" y="${s}" width="${l}" height="${i}" fill="${e("print-gloss")}"/>`}function ce(r){const{open:e,photo:t,t:a,id:o}=r,s=[[86,89]];function l(h,p,g){const u=s.at(-1);for(let b=1;b<=16;b++){const y=b/16,k=1-y;s.push(u.map((H,V)=>Math.round(k**3*H+3*k*k*y*h[V]+3*k*y*y*p[V]+y**3*g[V])))}}l([194,80],[349,87],[380,167]),l([411,244],[342,310],[208,297]),l([56,282],[47,143],[242,222]),l([284,239],[321,281],[363,345]);const i=(h,p)=>`M${s.slice(h,p).map(g=>g.join(" ")).join("L")}`,[n,c]=e?s.at(-1):s[0],f=s.map(([h,p],g)=>{const u=g/64;return`${(70*Math.sqrt(u)+22*u+8*u**7).toFixed(2)}%{transform:translate(${h-363}px,${p-345}px) rotate(${(g-64)*6}deg)}`}).join(""),d=(h,p)=>`<g fill="none" stroke-linecap="round" stroke-linejoin="round">
    ${["#805125","#f3ac29","#ffe383","#ca811b","#f7b937","#99d4ce"].map((g,u)=>`<path d="${i(h,p)}" stroke="${g}" stroke-width="${[61,57,51,43,35,16][u]}"/>`).join("")}
    <path d="${i(h,p)}" stroke="#fffde0" stroke-dasharray="21 8 5 6" stroke-width="3"/>
  </g>`;return{forward:a("Let go","Lâcher le bouchon"),reverse:a("Back to the top","Remonter"),thought:e?a("I waited for it to bob up.","J’attendais qu’il remonte."):a("I could see the bottom from here.","D’ici, je voyais l’arrivée."),description:e?a("A single cork has travelled round the yellow slide. It floats in the runout.","Un bouchon a fait tout le tour du toboggan jaune. Il flotte à l’arrivée."):a("The view from the far stairs. A cork waits at the mouth of a spiral slide.","Vue de l’escalier du fond. Un bouchon attend à l’entrée du toboggan en spirale."),art:t(23,51,443,394,{angle:-6})+J(r,304,35,454,451,`
      <path d="M21 29H435V428H21Z" stroke="#9c7e4c" stroke-dasharray="4 4" fill="none"/>
      <g stroke="#537385" fill="none" opacity=".7">
        <path d="M33 140V55H107M35 135h71M39 59L40 135M102 57v74M198 115v188m-6-195v196m-25-103h62" stroke-width="2"/>
        ${q(6,h=>`<path d="M41 ${66+h*12}h62"/>`)}
        <path d="M49 159Q60 197 82 195M74 188l9 7-11 5M211 222v103M159 324h88M22 378h239" stroke-width="2"/>
      </g>
      <path d="M260 328Q286 302 341 302H433V428H246Q221 377 260 328" fill="#84c7c0"/>
      <path d="M245 358h185M240 388h190M280 325v102m70-120v119m56-119v119" fill="none" stroke="#418489" opacity=".7"/>
      ${d(32,65)}
      ${d(0,33)}
      ${[5,10,15,20,25,30,36,41,46,51,60].map(h=>{const[p,g]=s[h],u=s[h-1],b=s[h+1],y=Math.atan2(b[1]-u[1],b[0]-u[0])*180/Math.PI;return`<g transform="translate(${p} ${g}) rotate(${y})" fill="#5a472d">
          <path d="M0-29V29" stroke="#995c09" stroke-opacity=".67" stroke-width="2"/>
          <circle cy="-26" r="2.5"/><circle cy="26" r="2.5"/></g>`}).join("")}
      <g fill="none" stroke="#fffae8" stroke-width="3">
        <path d="M280 390q36 5 57-1m24 13h33m-14-36h39M258 371h57"/>
        ${e?`<g class="s2-splash"><ellipse cx="363" cy="350" rx="44" ry="17"/>
          <path d="M371 374q31-3 47-20M388 326l7-13m8 20 9-7m-87 30-10 5"/></g>`:""}
      </g>
      <g transform="translate(${n} ${c})"><g class="s2-cork">
        <ellipse rx="25" ry="12" cy="7" fill="#562b05" opacity=".52"/>
        <g transform="rotate(-24)" stroke="#4c2416" stroke-width="2">
          <path d="M-19-14H17C28-11 28 11 17 14H-19Z" fill="#c47a37"/>
          <path d="M-15-9H20" stroke="#ffc37a" stroke-width="5"/><path d="M-15 9H19" stroke="#884322" stroke-width="5"/>
          <path d="M-4-14Q4 1-4 14H3Q11 2 3-14" fill="#a9381e" stroke="none"/>
          <ellipse cx="-18" rx="9" ry="14" fill="#f3b564"/>
          <path d="M-19-6h1m-4 5h2m1 6h1M14 4h3m-7-8h2" stroke-linecap="round" stroke-width="2.5"/>
        </g>
      </g></g>
      <path d="M54 365l67-2-9-8m8 8-12 11M52 377l31-1" fill="none" stroke="${ut}" stroke-width="2.6"/>
      <use href="#${o("tape")}" transform="translate(145 -10) rotate(-3)"/>
    `,4)+(e?A("cork",f,1.52,.83,"linear")+A("splash","0%,85%{opacity:0}",1.58,.85):"")}}function fe(r){const{open:e,t,id:a,paint:o}=r,s=[78,130,91,165,104,144,92].map((l,i)=>{const n=332-l;return`<g transform="translate(${51+i*60} 0)">
      <ellipse cx="0" cy="334" rx="22" ry="7" fill="#75cecd"/>
      <ellipse cx="0" cy="334" rx="17" ry="4" fill="#0c454f" stroke="#dcf3d9"/>
      <g class="s2-jet" style="--s2-i:${i}">
        <path d="M-5 333Q-19 ${n-13} 7 ${n}Q17 ${n+2} 18 ${n+21}Q-7 ${n-27} 4 333Z" fill="#87e0dc"/>
        <path d="M0 333Q-16 ${n+13} 5 ${n+4}M-6 329Q-31 ${n+21} -8 ${n+13}M10 320q9-36 3-46" fill="none" stroke="#faffde" stroke-width="2.7"/>
        ${[[10,-12,4],[-14,-3,3],[19,31,3],[-25,27,2],[-16,19,4],[12,-22,2]].map(([f,d,h])=>`<circle cx="${f}" cy="${n+d}" r="${h}" fill="#f3fff0"/>`).join("")}
        <text y="385" text-anchor="middle" fill="${ie}" font-size="44">${i+1}</text>
      </g>
    </g>`}).join("");return{forward:t("Trip the shutter","Déclencher"),reverse:t("Count again","Recompter"),thought:e?t("My shutter made eight.","Avec mon déclic, ça faisait huit."):t("I always lost count here.","Ici, je perdais toujours le compte."),description:e?t("The shutter makes eight after seven jets. The last spray beads along the lens rim.","Après sept jets, le déclic fait huit. Le dernier jet mouille le bord de l’objectif."):t("Seven jets in the paddling pool. The lens rim is dry.","Sept jets dans la pataugeoire. Le bord de l’objectif est sec."),art:J(r,28,40,744,438,`
      ${st(r,10,724,418)}
      <path d="M10 139Q123 124 240 115T476 107L505 412H10Z" fill="#06313e" opacity=".8"/>
      <path d="M10 139Q123 124 240 115T476 107" fill="none" stroke="#d3fbef" stroke-width="2"/>
      ${s}
      <g transform="translate(590 253) rotate(9)">
        <circle cy="6" r="152" fill="#190d07" opacity=".6"/>
        <circle r="150" fill="${o("nickel")}" stroke="#0a1a1f" stroke-width="4"/>
        <circle r="140" fill="#141d20"/>
        <circle r="136" stroke="#918777" stroke-width="6" stroke-dasharray="1 5" fill="#1e2827"/>
        <circle r="123" stroke="#cdc89e" stroke-width="1.5" fill="#0b1c20"/>
        <g fill="#e1d3b5" font-family="${it}" font-size="16" text-anchor="middle">
          ${["2.8","4","5.6","8","11","16","22"].map((l,i)=>`<text y="-103" transform="rotate(${(i-3)*26})">${l}</text>`).join("")}
        </g>
        <circle r="96" fill="${o("glass")}" stroke="#415657" stroke-width="4"/>
        <g class="s2-shutter">
          ${q(6,l=>`<path transform="rotate(${60*l})" d="M0-94A94 94 0 0 1 81.4-47L11 39-34 25Q-65-33 0-94Z" fill="#344952" stroke="#93a095" stroke-width="1.2"/>`)}
          <path d="M0-43L37-21L37 21L0 43-37 21-37-21Z" fill="#081e27"/>
          <path d="M-50-47Q-13-83 45-52L6-23Q-18-36-50-22Z" fill="#b9fdff" opacity=".24"/>
        </g>
        ${e?`<circle class="s2-iris" r="95" fill="#06191e" opacity="0"/>
          <g class="s2-eighth">
          <text y="21" font-size="68" text-anchor="middle" fill="#fff3cd">8</text>
          <path d="M-197-84Q-142-157-104-99M-201-64Q-132-141-86-92" fill="none" stroke="#ccfff0" stroke-dasharray="3 8" stroke-linecap="round" stroke-width="3"/>
          ${[[-138,-78,.57],[-111,-91,1.42],[-92,-101,.82],[-128,-47,.63],[-117,-66,.47],[-87,-77,.48],[-145,-27,1.21],[-113,-14,.85],[-141,2,.61]].map(([l,i,n])=>`<use href="#${a("drop")}" transform="translate(${l} ${i}) scale(${n})"/>`).join("")}
        </g>`:""}
      </g>
    `,-2)+(e?A("jet","0%{opacity:.08;transform:translateY(12px)}100%{opacity:1}",.25,.25)+`<style>@media (prefers-reduced-motion:no-preference){
        .paper-face.revealing .s2-jet{animation-delay:calc(.12s * var(--s2-i))}
      }</style>`+A("shutter","0%,74%{transform:rotate(-30deg)}85%{transform:rotate(12deg)}100%{transform:rotate(0)}",1.18)+A("iris","0%,74%,100%{opacity:0;transform:scale(.04)}85%{opacity:1;transform:scale(1)}",1.18)+A("eighth","0%,82%{opacity:0}100%{opacity:1}",1.27):"")}}function de(r){const{open:e,t,id:a,paint:o}=r,s="M470 67q-20-19-24 2c-4 29 44 14 29-8-15-17-24 17-11 38 14 24 11 44 4 65-10 29 12 33-1 53m1-8 7 11m-6-4-6 10";return{forward:t("Line up the slats","Aligner les lattes"),reverse:t("Slide apart","Décaler le reflet"),thought:e?t("I can’t see what it’s tied to.","Je ne vois pas à quoi il tient."):t("I never sat this close to the glass.","Je ne m’asseyais jamais si près de la vitre."),description:e?t("The bench and its reflection line up. A loop of white thread hangs in empty air just to the right.","Le banc et son reflet coïncident. Juste à droite, une boucle de fil blanc pend dans le vide."):t("The reflection is offset from the five wooden slats of the bench.","Le reflet du banc est décalé par rapport aux cinq lattes en bois."),art:J(r,43,33,714,454,`
      <defs>
        <g id="${a("seat")}">
          ${[-1,1].map(l=>`<g transform="scale(${l} 1)">
            <path d="M129-109V-34M178-81V-3" stroke="#142d39" stroke-width="14" fill="none"/>
            <path d="M129-109V-34M178-81V-3" stroke="${o("nickel")}" stroke-width="10" fill="none"/>
            <path d="M127-109V-34M176-81V-3" stroke="#bee1d9" stroke-width="3" fill="none"/>
            <path d="M117-34H141M166-3H190" stroke="#112734" stroke-width="6"/>
          </g>`).join("")}
          ${q(5,l=>{const i=148+l*18;return`<g transform="translate(0 ${-147+l*14})">
              <path d="M-${i} 0H${i}l16 9v5H-${i+16}V9Z" fill="#7e4126" stroke="#352818"/>
              <path d="M-${i} 0H${i}l16 9H-${i+16}Z" fill="#db9755" stroke="#ffe0a2" stroke-width="1"/>
              <path d="M-${i-37} 4q49 3 98-1M45 6q28-3 72-1" fill="none" stroke="#914422"/>
              ${[-1,1].map(c=>`<ellipse cx="${c*(i-22)}" cy="5" rx="3" ry="1.8" fill="#4a3529"/>`).join("")}
            </g>`})}
        </g>
      </defs>
      ${st(r,12,690,430)}
      <path d="M12 12H702V442H12Z" fill="#0c3944" opacity=".42"/>
      <path d="M28 34H687V421H28Z" fill="#286566" fill-opacity=".29" stroke="#c5e8d6" stroke-width="2"/>
      <path d="M524 34H604L352 419H272ZM617 34H638L386 419H365Z" fill="#e9fff0" opacity=".14"/>
      <path d="M28 265H687M28 269H687M62 36V419M650 36V419" stroke="#bce3d5" stroke-width="2" fill="none"/>
      <g transform="translate(340 265)">
        <use href="#${a("seat")}"/>
        <g transform="translate(${e?0:85} 0)">
          <g class="s2-align">
            <use href="#${a("seat")}" transform="scale(1 -.94)" opacity=".74"/>
          </g>
        </g>
      </g>
      <path d="M68 336h131m26 5h37m100-16h186m-426 62q142-3 273 1M514 393h122" opacity=".61" stroke="#bce6d6" stroke-width="2" fill="none"/>
      ${e?`<g transform="translate(134 0)"><g class="s2-thread" fill="none" stroke-linejoin="round" stroke-linecap="round">
        <path d="${s}" stroke="#06272e" stroke-width="8" opacity=".69"/>
        <path d="${s}" stroke="#fffef0" stroke-width="4"/>
      </g></g>`:""}
      <use href="#${a("tape")}" transform="translate(62 -9) rotate(5)"/>
      <use href="#${a("tape")}" transform="translate(501 441) rotate(-6)"/>
    `,1)+(e?A("align","from{transform:translateX(85px)}to{transform:translateX(0)}")+A("thread","0%,60%{opacity:0;transform:translateY(-13px)}100%{opacity:1}",1.13):"")}}function he(r){const{open:e,t,photo:a,id:o,paint:s}=r;return{forward:t("Spin the drum","Faire un tour"),reverse:t("Turn it back","Tourner à l’envers"),thought:e?t("I knew mine by the seam.","Je reconnaissais le mien à la couture."):t("I can see one of our caps.","Je vois un de nos bonnets."),description:e?t("At the top of the turn, one white swimming cap has become two behind the round glass.","En haut du tour, un bonnet de bain blanc s’est dédoublé derrière le hublot."):t("One white swimming cap in the round door of a washing machine.","Un bonnet de bain blanc dans le hublot du lave-linge."),art:a(346,55,425,390,{angle:7})+J(r,43,38,421,448,`
      <defs>
        <clipPath id="${o("door")}"><circle r="150"/></clipPath>
        ${U(o("rubber"),"bfcbc5 fffffb fffef2 efeadc 96abae")}
        <g id="${o("cap")}" stroke="#948771" stroke-linejoin="round">
          <path d="M-75 31Q-81-13-52-43C-22-70 31-63 54-41Q80-16 74 31Q41 44-19 38L-54 41Z" fill="${s("rubber")}" stroke-width="2.2"/>
          <path d="M-72 26Q-11 37 74 24M-69 31Q0 41 72 29" stroke="#48737a" stroke-width="3" fill="none"/>
          <path d="M-49 26Q-56-35-16-56M-44 27Q-49-33-10-56M53 28Q66-19 23-53M46 26Q57-27 21-51M-19-2Q-8 5-6 17M-12-1l6 8M18 18l11-23" stroke-width="1.8" fill="none"/>
          <path d="M-62-4Q-49-47-19-47L-43-24ZM-2-37Q11-50 30-32L4-35Z" fill="#fffdf3" stroke="none"/>
        </g>
      </defs>
      <text x="29" y="46" font-family="${it}" font-size="26" font-weight="700" letter-spacing="3.2" fill="#324852">CLAIRVAL</text>
      <text x="390" y="46" text-anchor="end" font-family="${it}" font-size="24" fill="#2f5461">BLANC · 90°</text>
      <path d="M20 61H400" stroke="#997857" stroke-width="1.6"/>
      <g transform="translate(211 251)">
        <circle r="181" cy="4" fill="#513b29"/>
        <circle r="181" fill="${s("nickel")}" stroke="#20616a" stroke-width="2"/>
        <circle r="168" fill="#253331" stroke="#f6f7dd" stroke-width="3"/>
        <circle r="157" fill="${s("glass")}" stroke="#121b21" stroke-width="8"/>
        <g clip-path="url(#${o("door")})">
          <g class="s2-drum">
            ${q(28,l=>`<g transform="rotate(${360*l/28})" fill="#102c3b" opacity=".72">
              <circle cy="-138" r="4"/><circle cy="-126" cx="7" r="2.8"/></g>`)}
            <path d="M-141 0A141 141 0 0 1 92-107M95 105A141 141 0 0 1-130 55" stroke="#b2d8d1" stroke-width="3" fill="none"/>
            ${e?`<g class="s2-double"><use href="#${o("cap")}" transform="translate(49 -72) rotate(26) scale(.93)"/></g>`:""}
            <g transform="translate(${e?-47:0} -66)"><g class="s2-single"><g transform="rotate(-17)">
              <use href="#${o("cap")}"/>
              <path d="M-45 21Q-51-25-20-52" stroke="#246181" stroke-width="3" stroke-dasharray="3 5" fill="none"/>
            </g></g></g>
          </g>
          <path d="M-167 29Q-97-15 0 27T167 17V163H-167Z" fill="#2a555f"/>
          <path d="M-163 37Q-98-7-2 30T168 20M-156 74Q-87 30-20 58T155 60" fill="none" stroke="#a3d8c8" stroke-width="3"/>
          ${q(41,l=>`<circle cx="${l*7-142}" cy="${29+14*Math.sin(l*.155-2.8)+13*Math.cos(l*5.2)}" r="${3+l%6*1.3}" fill="#d5efdc" fill-opacity=".44" stroke="#e0fff6"/>`)}
          <path d="M-133-10Q-128-109-24-135L-89 16ZM141-17Q154 42 94 97L112-31Z" fill="#fffdfa" opacity=".19"/>
        </g>
        <rect x="155" y="-35" width="32" height="72" rx="9" fill="${s("stock")}" stroke="#413932" stroke-width="2"/>
        <rect x="155" y="-27" width="8" height="57" rx="4" fill="#b5ac91"/>
      </g>`,-4)+(e?A("drum","0%{transform:rotate(-360deg)}100%{transform:rotate(0)}",1.32,.93)+A("double","0%,72%{opacity:0;transform:translateX(-48px)}100%{opacity:1;transform:translateX(0)}",1.32,.93)+A("single","0%,72%{transform:translateX(47px)}100%{transform:translateX(0)}",1.32,.93):"")}}function pe(r){const{t:e,photo:t,open:a,id:o,paint:s,manuscript:l}=r,i=r.knowsLucie?"Lucie":e("she","elle"),n=["je plongerai","tu plongeras","elle plongera","nous plongerons","vous plongerez","elles plongeront"];return{forward:e("Unfold the page","Déplier la page"),reverse:e("Fold it up","Replier la page"),thought:a?e("I’d only asked her for the first line.","Je lui avais demandé juste la première ligne."):e("I wrote as small as I could.","J’écrivais tout petit."),description:a?e(`Under my small present tense, ${i} has written the future of “to dive” in a much bigger hand. I will dive, you will dive, she will dive, we will dive, you will dive, they will dive.`,`Sous mon présent en petites lettres, ${i} a écrit le futur en grand. Je plongerai, tu plongeras, elle plongera, nous plongerons, vous plongerez, elles plongeront.`):e("An exercise book folded just after the present tense of “to dive”.","Un cahier d’écolière plié juste après le présent du verbe plonger."),art:t(27,65,412,385,{angle:-7})+J(r,281,26,459,469,`
      <defs>
        <pattern id="${o("seyes")}" width="43" height="43" patternUnits="userSpaceOnUse" y="12">
          <path d="M.6 43V1H43" fill="none" stroke="#7195ae" stroke-width="1.1"/>
          <path d="M0 11H43M0 22H43M0 33H43" stroke="#a9bbcc" stroke-width=".8"/>
        </pattern>
      </defs>
      <rect x="1" y="1" width="457" height="467" fill="${s("seyes")}" opacity=".79"/>
      <path d="M58 0V469" stroke="#bd605c" stroke-width="2"/>
      ${[51,176,302,423].map(c=>`<circle cx="20" cy="${c+1}" r="8" fill="#ffffec"/><circle cx="20" cy="${c}" r="7" fill="#6a614d"/><circle cx="21" cy="${c+2}" r="6" fill="#263337"/>`).join("")}
      <g font-family="Aurore,cursive" fill="#213f71" font-size="25">
        <text x="79" y="53" font-size="31" transform="rotate(-1 79 53)">Conjugaison</text>
        <path d="M76 59l194-4" stroke="#b53f38" stroke-width="2.4"/>
        <text x="79" y="95">je plonge</text><text x="251" y="93">tu plonges</text>
        <text x="77" y="138">nous plongeons</text><text x="295" y="137">ils plongent</text>
      </g>
      ${a?`<g class="s2-futur" font-family="${l}" font-size="41" fill="#164a86" font-weight="500">
        <text x="76" y="181" fill="#ab3932" font-size="36">Futur</text>
        <path d="M74 185q37 1 98-3" stroke="#ac392d" stroke-width="2" fill="none"/>
        ${n.map((c,f)=>`<text x="${72+[1,5,0,6,3,-2][f]}" y="${225+f*43}" transform="rotate(${[-1.8,.4,-.9,-1.1,.55,-1.5][f]} 72 ${225+f*43})">${c}</text>`).join("")}
        <path d="${kt}"
          transform="translate(358 229) rotate(8)" stroke="#274873" stroke-width="3.6" fill="none"/>
      </g>
      `:`<g>
        <path d="M1 168L455 158V467H1Z" fill="#6f4324" opacity=".36"/>
        <path d="M1 155L459 166V468H0Z" fill="${s("stock")}"/>
        <path d="M1 155L459 166" stroke="#fff9ee" stroke-width="2"/>
        <path d="M0 271H459V468H1Z" fill="${s("seyes")}" opacity=".21"/>
        <path d="M395 467l61-61-4 60Z" fill="#9d723c" opacity=".54"/>
        <path d="M397 466l61-60-53 6Z" fill="#fff5da" stroke="#ac895f"/>
        <g transform="translate(214 283) rotate(-8)" fill="${ut}" opacity=".72">
          <path d="M-78-7q13-19 31 1T-10-7T26-7T61-7T97-7M-78 10q13-19 31 1T-10 10T26 10T61 10T97 10" fill="none" stroke="${ut}" stroke-width="3"/>
          <path d="M-28-14q-4-55 54-49l23 5 19 24q-53-24-96 20ZM-16-29l8-40 21 5ZM45-35l25 8-8-10Z"/>
          <circle cx="34" cy="-49" r="2" fill="#f3deb7"/>
        </g>
      </g>`}
      <path d="M0 157L459 166" stroke="#9e744f" opacity=".43"/>
    `,3)+(a?A("futur","from{clip-path:inset(0 0 100% 0)}to{clip-path:inset(0)}"):"")}}function $e(r){const{open:e,t,photo:a,paint:o,id:s}=r,l="M-81-18H102L124-4 109 10H97L89 0 78 13 65 6 54 18 39 5 29 13H-77L-86 26C-116 56-161 28-153-10-148-44-99-55-81-18ZM-139-3A12 12 0 1 0-115-3A12 12 0 1 0-139-3";return{forward:t("Tip the soap","Incliner le savon"),reverse:t("Lay it flat","Reposer le savon"),thought:e?t("I could feel every tooth.","Je sentais chaque dent sous mon doigt."):t("I could still smell it on my hands.","Mes mains sentaient encore le savon."),description:e?t("A room key has left its impression in the soap. The paper label reads “Room, Brest”.","La clé d’une chambre a laissé son empreinte dans le savon. Sur le papier, « Chambre, Brest »."):t("An oval bar of soap in a ridged porcelain dish on the bathroom sill.","Sur le rebord de la fenêtre, un savon ovale dans une coupelle en porcelaine striée."),art:a(38,28,528,406,{angle:-4})+`
      <defs>
        ${U(s("ceramic"),"ddc8aa fffcf0 f9f4e0 9b997f 626e67")}
        ${U(s("honey"),"f1c270 ffe4a9 e6a55a d89047 b6682b")}
        ${U(s("hollow"),"713615 814523 c3833c e1a966 9f5520")}
      </defs>
      <g transform="translate(506 307) rotate(9)">
        <rect x="-240" y="-126" width="493" height="292" rx="100" fill="#180c08" opacity=".55"/>
        <rect x="-246" y="-147" width="492" height="294" rx="100" fill="${o("ceramic")}" stroke="#fef8de" stroke-width="3"/>
        <rect x="-222" y="-123" width="444" height="246" rx="79" fill="${o("ceramic")}" stroke="#865e34" stroke-width="1.5" transform="rotate(180)"/>
        <rect x="-210" y="-113" width="420" height="226" rx="75" fill="#e1d6b8" stroke="#fffaf4" stroke-width="2"/>
        ${q(7,i=>`<rect x="${i*49-152}" y="-98" width="13" height="186" rx="6" fill="${o("ceramic")}"/>`)}
        <g transform="rotate(-16)">
          <g class="s2-soap">
            <ellipse rx="182" ry="97" cx="8" cy="12" fill="#6a3d20" opacity=".51"/>
            <rect x="-179" y="-94" width="359" height="192" rx="92" fill="#ad612c"/>
            <rect x="-182" y="-105" width="360" height="191" rx="91" fill="${o("honey")}" stroke="#e9ac60" stroke-width="2"/>
            <path d="M-157-43Q-145-95-71-95L47-91C-43-82-132-100-157-43M45 73Q130 63 154 33Q133 73 45 73" fill="#ffeac1"/>
            <path d="M-159-12Q-155-78-69-79M-131 38Q-112 60-68 59" stroke="#ffdfa1" stroke-width="4" fill="none"/>
            ${e?`<g class="s2-impression" transform="translate(13 -8)">
              <path d="${l}" fill-rule="evenodd" fill="#ffefbb" stroke="#ffde99" stroke-width="6" transform="translate(0 5)"/>
              <path d="${l}" fill-rule="evenodd" fill="${o("hollow")}" stroke="#834722" stroke-width="3"/>
              <path d="M-78-12H97L106-7-77-5ZM-82 14l-2-26 9 1-3 25Z" fill="#f2bc6e"/>
              <path d="M-103-22l-5 41M-95-19l-5 37M-64-4H86" stroke="#6b3315" stroke-width="2" fill="none"/>
            </g>`:'<ellipse rx="102" ry="45" cy="-5" fill="#fee2a6" opacity=".32"/>'}
            <rect x="-179" y="-104" width="356" height="188" rx="90" fill="${o("fibre")}"/>
          </g>
        </g>
        ${[[-211,9,.61],[-188,67,.85],[-176,81,.32],[-167,78,.56],[191,-53,.71],[204,-44,.49],[186,-73,.31],[111,102,.6]].map(([i,n,c])=>`<use href="#${s("drop")}" transform="translate(${i} ${n}) scale(${c})"/>`).join("")}
      </g>
      ${e?`<g class="s2-impression">${J(r,88,339,243,114,`
        <text x="121" y="46" font-size="32" fill="#865435" text-anchor="middle" font-family="${r.manuscript}">${t("Room","Chambre")}</text>
        <text x="122" y="88" font-family="Georgia,serif" text-anchor="middle" font-size="39" font-weight="bold" letter-spacing="3" fill="${r.ink}">BREST</text>
        <path d="M15 54H228" stroke="#926744"/>
      `,-8)}</g>`:""}`+(e?A("soap","0%,100%{transform:scaleY(1)}45%{transform:scaleY(.75) translateY(-13px)}")+A("impression","0%,36%{opacity:0}100%{opacity:1}"):"")}}function tt(r,e,t,a=1){return`<g transform="translate(${r} ${e}) rotate(${t}) scale(${a})" stroke="#33271d" stroke-width="1.4">
    <path d="M-19-4H11L30 0 12 5H-19Z" fill="#ae9160"/>
    <path d="M-13-3L16-2" stroke="#fff3ba" stroke-width="2"/>
    ${q(6,o=>`<path d="M${o*5-15}-5l5 10" fill="none"/>`)}
    <ellipse cx="-18" rx="7" ry="10" fill="#dec089"/>
    <path d="M-20 8l4-16" stroke-width="2.5"/>
  </g>`}function ue(r){const{open:e,photo:t,t:a,id:o,paint:s}=r;return{motion:"turn",forward:a("Turn the set round","Retourner le décor"),reverse:a("Face the kitchen","Côté cuisine"),thought:e?a("I stepped on the last one.","J’ai marché sur la dernière."):a("I knew where to put my feet.","Je savais où poser les pieds."),description:e?a("On the other side of the kitchen set, Papa’s coat hangs on a nail. A saucer of screws sits on the floor. One lies outside it.","Au dos du décor de cuisine, le manteau de Papa pend à un clou. Sur le plancher, une soucoupe pleine de vis. Une autre vis est tombée à côté."):a("The kitchen set seen from the catwalk. A screw is taped to the lower left of the print.","Le décor de cuisine vu de la coursive. Une vis est scotchée en bas à gauche du tirage."),art:e?J(r,43,32,714,452,`
        <defs>
          ${U(o("coat"),"102331 34566a 243b45 152632 1d393d")}
          ${U(o("planks"),"bc8a50 9e693c 96623e 704528 523522")}
        </defs>
        <rect x="13" y="13" width="688" height="426" fill="#584734"/>
        <rect x="25" y="25" width="663" height="303" fill="#bf9c73"/>
        <g transform="translate(389 34) scale(-1 1)">
          ${t(0,0,350,291,{frame:0,fit:"slice",opacity:.74})}
        </g>
        <path d="M23 23H687V333H23Z M36 32H384V323H36Z" fill="#3c2615" opacity=".35" fill-rule="evenodd"/>
        <g stroke="#402e1f" fill="${s("planks")}" stroke-width="2">
          ${[24,375,664].map(l=>`<rect x="${l}" y="14" width="24" height="323"/>
            <path d="M${l+6} 37l5 281" fill="none" stroke="#ddac75" opacity=".7"/>`).join("")}
          <path d="M24 305L368 18H398L44 326H24ZM410 320L671 23h21v22L445 326Z"/>
          <rect x="20" y="18" width="674" height="18"/>
          <rect x="13" y="324" width="688" height="115"/>
          <path d="M14 349H701M14 385H701M13 436H701M116 324l-18 25M362 351l2 35M640 386l55 50M263 387l-9 49" fill="none"/>
        </g>
        <g fill="#40291c" stroke="#e2bb8a">
          ${[34,386,677].map(l=>`<circle cx="${l}" cy="27" r="4"/><circle cx="${l}" cy="310" r="3"/>`).join("")}
        </g>
        <g transform="translate(528 57)" stroke-linejoin="round">
          <path d="M-8 15Q-7-23 4-11L9 16" stroke="#582e18" stroke-width="7" fill="none"/>
          <circle cy="-12" r="5" fill="#dee2c7" stroke="#45351d"/>
          <path d="M-35 3L-79 24Q-90 31-97 65L-112 200-70 210-66 251Q7 276 78 246L77 210 119 197 94 44Q91 24 74 29L31 1Z" fill="#291b16" opacity=".51" transform="translate(7 5)"/>
          <path d="M-32 0L-78 22Q-91 29-94 65L-107 194-72 201-61 111-72 249Q-3 265 70 245L59 102 73 199 106 192 90 44Q87 26 70 22L30 0Z" fill="${s("coat")}" stroke="#13202a" stroke-width="3"/>
          <path d="M-28 1L0 77 25 1Z" fill="#142129"/>
          <path d="M-30-1L-51 26-31 31-43 43 2 96 41 43 30 33 49 24 31 0 21 0 0 74-23 1Z" fill="#476474" stroke="#142932" stroke-width="2"/>
          <path d="M-80 32Q-64 61-61 119M74 32Q53 77 60 128M1 79l-6 170M-65 140l43 5-3 52-41-6M18 146l43-8 5 52-45 8ZM11 77l39-5-2 33-36 4ZM-105 180l33 4m147-2 29-5" fill="none" stroke="#94a19b" stroke-width="1.8"/>
          <path d="M-77 35Q-97 76-86 154L-76 101M46 111l-17 26 23-8M-5 97L-32 113-7 108M39 201l11 18-21 27" fill="#192b39"/>
          <path d="M29 77l-3-21" stroke="#c96d39" stroke-width="6"/>
          ${q(4,l=>`<circle cx="4" cy="${99+l*39}" r="5" fill="#aa8d61" stroke="#132731"/>`)}
        </g>
        <ellipse cx="326" cy="383" rx="131" ry="46" fill="#3b2411" opacity=".64"/>
        <ellipse cx="314" cy="374" rx="126" ry="44" fill="#ccb190"/>
        <ellipse cx="313" cy="368" rx="127" ry="42" fill="${s("stock")}" stroke="#faeac9" stroke-width="4"/>
        <ellipse cx="313" cy="368" rx="115" ry="36" stroke="#396966" stroke-width="4" fill="none"/>
        <ellipse cx="313" cy="370" rx="85" ry="23" stroke="#986e49" fill="#dcc5a4"/>
        ${tt(270,371,-24)}${tt(349,378,171)}${tt(309,361,38,.85)}${tt(340,355,-6,.8)}
        ${tt(491,404,-21,1.18)}
      `,2):J(r,43,32,714,452,`
      ${st(r,13,688,426)}
      <use href="#${o("tape")}" transform="translate(5 360) rotate(-14)"/>
      ${tt(76,356,-11,1.3)}`,2)}}function ge(r){const{open:e,t,photo:a,paint:o,manuscript:s}=r,l=i=>`<g transform="translate(0 ${125*i})">
    <g class="s2-stub${i}">
      <path d="M1 0H330V51q-23 13 0 25V125H1V76q23-13 0-25Z" fill="#341a0e" opacity=".47" transform="translate(4 7)"/>
      <path d="M1 0H330V51q-23 13 0 25V125H1V76q23-13 0-25Z" fill="${i===1?"#c5dfca":"#e0e6c6"}" stroke="#7f8e71"/>
      <path d="M22 8H310V117H22ZM224 9V115" fill="none" stroke="#53786b" stroke-width="1.6"/>
      <path d="M21 2H310" stroke="#3b3723" stroke-width="2.3" stroke-dasharray="4 5"/>
      <g text-anchor="middle" fill="#2b5b54">
        <text x="129" y="38" font-family="${it}" font-size="17" font-weight="700" letter-spacing="2">LES MARÉES</text>
        <text x="129" y="76" font-family="Georgia,serif" font-size="29" font-weight="bold">${t("ONE CHILD","UN ENFANT")}</text>
        <path d="M55 96H96M157 96H197M104 101q12-19 20-6t19 0l6-5" fill="none" stroke="#547b69" stroke-width="2"/>
      </g>
      <g transform="rotate(${[-6,3,-4][i]} 269 65)" fill="#223f70" font-family="${s}" text-anchor="middle">
        <text x="268" y="75" font-size="75" font-weight="500">${7+i}</text>
        <text x="267" y="104" font-size="27">${t("yrs","ans")}</text>
      </g>
      <path d="M36 8L10 125H119L155 0Z" fill="#fffdf3" opacity=".14"/>
      <path d="M3 0H329V125H3Z" fill="${o("print-grain")}" opacity=".21"/>
    </g>
  </g>`;return{forward:t("Pull the tickets","Tirer les billets"),reverse:t("Fold the tickets","Replier les billets"),thought:e?t("I loved her cashier voice.","J’adorais sa voix de caissière."):t("I had to stand on tiptoe.","Je me hissais sur la pointe des pieds."),description:e?t("“How old?” Seven, eight, nine. Three answers for one child. She plays both the child and the cashier.","« Quel âge ? » Sept, huit, neuf ans. Trois réponses pour une seule enfant. Elle fait la voix de la petite et celle de la caissière."):t("A voice behind the brass grille asks “How old?” A single child’s ticket says seven.","Une voix derrière la grille en laiton demande « Quel âge ? » Sur un ticket enfant, sept ans."),art:a(34,40,520,384,{angle:-6})+`
      <g transform="translate(217 352) rotate(-8)">
        <circle cy="6" r="141" fill="#251205" opacity=".66"/>
        <circle r="141" fill="${o("gold")}" stroke="#b18648" stroke-width="2"/>
        <circle r="132" stroke="#693912" stroke-width="3" fill="none"/>
        <circle r="108" stroke="#f8d89d" stroke-width="3" fill="#98632c"/>
        <circle r="102" fill="${o("gold")}" stroke="#512e17" stroke-width="3"/>
        ${q(4,i=>`<g transform="rotate(${i*90+45}) translate(0 -121)">
          <circle r="7" stroke="#4b2d17" fill="#cf9850"/>
          <path d="M-5-3L5 3" stroke="#482719" stroke-width="2.5"/></g>`)}
        ${[1,6,12,18,24].map((i,n)=>q(i,c=>{const f=c*Math.PI*2/i+.12*n,d=(Math.cos(f)*n*22).toFixed(2),h=(Math.sin(f)*n*22).toFixed(2);return`<circle cx="${d}" cy="${h}" r="6.8" fill="#231919" stroke="#e0b566" stroke-width="1.5"/>`})).join("")}
        <circle r="140" fill="${o("fibre")}"/>
      </g>
      <g transform="translate(429 109) rotate(3)">
        ${e?l(2)+l(1):""}
        ${l(0)}
        ${J(r,-24,-71,341,87,`
          <text x="169" y="60" font-family="${s}" font-size="48" transform="rotate(-3 169 60)" text-anchor="middle" fill="#223f70">${t("How old?","Quel âge ?")}</text>
          <path d="M30 33l-4 18m10-16-5 16m270-22-5 18m12-16-5 16" stroke="#223f70" stroke-width="3.1" fill="none"/>`,-3)}
        <path d="M-9 16H333" stroke="#31251a" stroke-width="3" opacity=".33"/>
      </g>`+(e?A("stub1","from{transform:translateY(-125px)}to{transform:none}",.55)+A("stub2","0%{transform:translateY(-250px)}65%{transform:translateY(-125px)}100%{transform:none}",.86):"")}}function ke(r){const{open:e,t,id:a,paint:o,manuscript:s}=r,l=(i,n)=>`<g transform="translate(0 ${n})">
    <text x="308" font-size="40">${i}</text>
    <text x="598" font-size="47" text-anchor="end" transform="rotate(-3 530 0)">72 F</text>
    <path d="M465-11l37-1" stroke-dasharray="5 6" fill="none" stroke-width="2"/>
  </g>`;return{forward:t("Move the sugar","Écarter le sucrier"),reverse:t("Put it back","Remettre le sucrier"),thought:e?t("I scratched in the fare home.","J’ai gravé le prix du retour."):t("I used the tip of a spoon.","Je me suis servie du bout d’une cuillère."),description:e?t("The red light goes out. Scratched under the sugar dispenser, a train and two fares. Seventy-two francs out and seventy-two back, 144 francs.","L’enseigne rouge s’éteint. Sous le sucrier, un train et deux prix gravés. Soixante-douze francs à l’aller, autant au retour. Cent quarante-quatre francs."):t("The red sign reflects in a glass sugar dispenser at the last booth.","À la table du fond, l’enseigne rouge se reflète dans le sucrier en verre."),art:J(r,33,33,732,454,`
      <defs>
        ${U(a("table"),"7d4138 714337 4c2b21 683426 41241f")}
        ${U(a("sugar"),"cb9e65 ffe8b7 fff7d9 f1d399 b58d59",'x2="1" y2=".06"')}
        <radialGradient id="${a("neon")}"><stop stop-color="#ff4223" stop-opacity=".85"/>
          <stop offset="1" stop-color="#ff2611" stop-opacity="0"/></radialGradient>
      </defs>
      ${st(r,11,710,432)}
      <path d="M11 211L721 172V443H11Z" fill="${o("table")}"/>
      <path d="M11 211L721 172" stroke="${o("nickel")}" stroke-width="8"/>
      ${q(16,i=>`<path d="M13 ${227+13*i}q168-22 323-17t382-16" stroke="${i%2?"#e4b298":"#371b14"}" stroke-width="${1+i%3}" opacity=".16" fill="none"/>`)}
      <g fill="none" stroke="#edc997" stroke-width="2.3" opacity=".53" transform="rotate(-4 430 301)">
        <ellipse cx="432" cy="312" rx="111" ry="81" stroke-dasharray="180 6 50 9 23 14"/>
        <ellipse cx="429" cy="311" rx="107" ry="77" stroke-dasharray="177 27 39 15 73 152"/>
      </g>
      ${e?`<g class="s2-fares" transform="rotate(-4 452 325)" font-family="${s}" fill="#fff6d2" stroke="#f9edce" stroke-width=".58">
        <g transform="translate(261 298)" fill="none" stroke-width="3.2">
          <rect x="-25" y="-35" width="50" height="57" rx="10"/><path d="M-17 22l-16 21m49-21 17 21m-58-9h49m-22-77h-17m-3 15v23h36v-23Z"/>
          <circle cx="-13" cy="10" r="3"/><circle cx="13" cy="10" r="3"/>
        </g>
        ${l(t("Out","Aller"),259)}
        ${l(t("Back","Retour"),318)}
        <path d="M309 344L611 337M335 348L596 342" fill="none" stroke-width="2.2"/>
        <text x="593" y="396" font-size="56" text-anchor="end">144 F</text>
      </g>`:""}
      <g class="${e?"s2-neon":""}" opacity="${e?0:1}">
        <ellipse cx="436" cy="234" rx="319" ry="236" fill="${o("neon")}"/>
        <path d="M207 282l-43-155 52-14 40 122M558 232l41-152h36l-31 184" stroke="#f52e14" stroke-width="21" opacity=".64" fill="none"/>
        <path d="M207 282l-43-155 52-14 40 122M558 232l41-152h36l-31 184" stroke="#ffa471" stroke-width="5" opacity=".92" fill="none"/>
      </g>
      <g transform="translate(${e?123:424} 370)"><g class="s2-jar">
        <ellipse rx="87" ry="25" fill="#190c09" opacity=".66"/>
        <path d="M-66-211Q-99-76-77-20C-65 6 57 9 74-15Q98-67 65-211Z" fill="#abdfdd" fill-opacity=".29" stroke="#f8e3c2" stroke-width="4"/>
        <path d="M-73-111Q10-147 78-110L77-41Q74-15 58-14Q-41-1-64-20Q-78-30-73-111Z" fill="${o("sugar")}"/>
        <ellipse cy="-111" rx="76" ry="18" fill="#ffecc9"/>
        <path d="M-68-206Q-89-116-69-27M-56-184L-66-82M55-183Q76-85 58-34" stroke="#fffcef" stroke-width="5" fill="none" opacity=".7"/>
        <path d="M-72-226Q-71-248-10-256V-309H10V-255Q71-244 71-225V-192Q0-175-72-192Z" fill="${o("nickel")}" stroke="#f8dfaf" stroke-width="2.3"/>
        <ellipse cy="-308" rx="10" ry="4" fill="#1e2526" stroke="#f4efdc"/>
        ${q(3,i=>`<path d="M-72 ${i*12-223}q69 15 144 0" fill="none" stroke="#fff9de" stroke-width="3"/>`)}
        <path d="M-68-17q76 18 134 0" stroke="#fff9de" stroke-width="5" fill="none"/>
        <path d="M-76-79L-68-212H68L78-84 70-19-67-18Z" fill="${o("print-grain")}" opacity=".17"/>
        ${e?"":'<path d="M-27-244L-54-41m34-43 12-90" stroke="#ff6741" opacity=".62" stroke-width="7"/>'}
      </g></g>
      ${q(25,i=>`<circle cx="${421+104*Math.sin(i*1.7)+i*1.9}" cy="${314+82*Math.cos(i*1.7)}" r="${i%3+1}" fill="#fff5bf" opacity=".68"/>`)}
    `,-1)+(e?A("jar","from{transform:translateX(301px)}to{transform:none}")+A("neon","0%,34%{opacity:1}47%{opacity:.07}55%{opacity:.8}100%{opacity:0}",.96)+A("fares","0%,20%{opacity:0}100%{opacity:1}",1.1):"")}}function Me(r){const{open:e,id:t,t:a,paint:o}=r;return{forward:a("Light the seat","Éclairer le siège"),reverse:a("Lower the light","Baisser la lampe"),thought:e?a("I was sure I’d won.","J’étais sûre d’avoir gagné."):a("I could just make out the red.","Je distinguais à peine le rouge."),description:e?a("The beam catches wet chalk on the submerged red seat. Five strokes each under M and L. The game is tied.","Dans le faisceau, de la craie mouillée sur la chaise rouge immergée. Cinq traits sous le M et cinq sous le L. Égalité."):a("Below the diving tower, the red slats of a chair are barely visible through the water.","Sous le plongeoir, on distingue à peine les lattes rouges d’une chaise sous l’eau."),art:J(r,35,34,730,452,`
      <defs>
        ${U(t("seat"),"93271e d66140 92281d 521c19",'x2=".05" y2="1"')}
        <radialGradient id="${t("lamp")}"><stop stop-color="#fff5c3" stop-opacity=".28"/><stop offset=".84" stop-color="#d7ffe8" stop-opacity=".21"/>
          <stop offset=".88" stop-color="#ffefb5" stop-opacity=".41"/><stop offset="1" stop-color="#bbebe8" stop-opacity="0"/></radialGradient>
        <clipPath id="${t("field")}"><rect x="11" y="11" width="708" height="430"/></clipPath>
        <g id="${t("bars")}">
          ${q(5,s=>`<g transform="translate(0 ${s*48})">
            <rect x="-184" width="368" height="43" rx="5" fill="${o("seat")}" stroke="#3a1c17" stroke-width="2"/>
            <path d="M-178 5Q-39 9 179 4M-93 7l60-1M72 36l42-3" stroke="#ffbb86" stroke-opacity=".63" stroke-width="2" fill="none"/>
            <path d="M-166 12l18 13m-8 9 12-2M99 35l17-5M155 8l13 17" stroke="#eddbb9" opacity=".7"/>
            ${[-1,1].map(l=>`<circle cx="${l*171}" cy="22" r="6" fill="${o("nickel")}" stroke="#523329" stroke-width="2"/>`).join("")}
          </g>`)}
        </g>
      </defs>
      ${st(r,11,708,430,!0)}
      <g clip-path="url(#${t("field")})">
        <path d="M11 11H719V441H11Z" fill="#002635" opacity=".41"/>
        <g transform="translate(469 250) rotate(-13)" opacity="${e?.94:.38}">
          <g stroke="${o("nickel")}" stroke-width="17" fill="none" stroke-linejoin="round">
            <path d="M-203 175V-212Q-206-245-170-246H169Q194-246 194-216V176M-160 223V95H165V223"/>
            <path d="M-199-91L-213 74-203 187M193-100L219 37 191 181"/>
          </g>
          <use href="#${t("bars")}" transform="translate(0 -219) scale(.93 .5)"/>
          <use href="#${t("bars")}" transform="translate(0 -86)"/>
          ${e?`<g class="s2-score" stroke="#fffada" fill="none" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round">
            <path d="M-116-46l4-34 25 24 24-23-1 35M71-79l-6 33 37-1"/>
            ${[-1,1].map(s=>`<g transform="translate(${s*89} 25) rotate(${s*4})">
              <path d="M-43-45l-6 82M-20-45l-3 78M7-41L4 43M31-41l-4 80M-63 25L50-28"/>
              <path d="M-45 8l-1 49M-23-5l-3 51M5 10 2 65M27 8l1 46M-59 31L51-21" opacity=".43" stroke-width="3"/>
            </g>`).join("")}
            <path d="M0-78l-3 178" stroke-width="3"/>
            <path d="M-136 17l-3 53m3 14-1 4M94 51l-3 51m-3 9-2 3" stroke-width="3" opacity=".58"/>
          </g>`:""}
          <path d="M-226 123q39-28 11-71t-13-77m5 129q-8-44-44-45m45 17q-3-63-36-80M202 89q13-34 38-42" fill="none" stroke="#508777" stroke-width="5"/>
        </g>
        <g fill="none" stroke="#b4e8d8" stroke-width="2" opacity=".38">
          ${q(5,s=>`<path d="M10 ${42+83*s}q55 23 103 2t114-2 142-5 110 0 143 7 125-4"/>`)}
        </g>
        ${e?`<g class="s2-beam">
          <path d="M0 0H57L589 97Q737 298 345 400Z" fill="#d0ffe1" opacity=".09"/>
          <ellipse cx="464" cy="261" rx="234" ry="169" transform="rotate(-14 464 261)" fill="${o("lamp")}"/>
        </g>`:""}
        ${q(46,s=>`<circle cx="${(s*143+61)%693+12}" cy="${(s*79+196)%414+15}" r="${.7+s%4*.59}" opacity=".47" fill="#ceffea"/>`)}
      </g>
    `,2)+(e?A("beam","from{transform:translate(-370px,-183px);opacity:.2}to{transform:none;opacity:1}",.75)+A("score","0%,37%{opacity:0}100%{opacity:1}",.84):"")}}const me={slide:ce,jets:fe,slats:de,wash:he,verb:pe,sill:$e,saucer:ue,intercom:ge,fare:ke,"chair-red":Me};function ye(r){const e=o=>`url(#${r.id(o)})`,{art:t,...a}=me[r.subject]({...r,paint:e});return{...a,art:ne(r)+`<g font-family="${r.manuscript}" fill="${r.ink}" stroke-linecap="round" stroke-linejoin="round">${t}</g>`}}const Z=(r,e)=>Array.from({length:r},(t,a)=>e(a)).join(""),mt="#9c6935",nt="#245484",ct="#ba3324",Y="Menlo,Consolas,monospace",N="Georgia,serif",Vt="Helvetica,Arial,sans-serif";function L(r,e,t,a,o,s=Vt,l=600,i="middle"){return`<text x="${r}" y="${e}" fill="${o}" font-family="${s}" font-size="${t}"
    font-weight="${l}" text-anchor="${i}">${a}</text>`}function O(r,e,t='x2=".86" y2=".51"'){return`<linearGradient id="${r}" ${t}>${e.map((a,o)=>`<stop offset="${o/(e.length-1)}" stop-color="#${a}"/>`).join("")}</linearGradient>`}function C(r,e,t=800){return`<style>@media (prefers-reduced-motion:no-preference){
    @keyframes ormes-${r}{${e}}
    .paper-face.revealing .ormes-${r}{animation:ormes-${r} ${t}ms ease-in-out both}
    .paper-face.concealing .ormes-${r}{animation:ormes-${r} ${Math.round(t*.64)}ms ease-in-out reverse both}
  }</style>`}function be({id:r}){const e=s=>`url(#${r(s)})`,t=e("print-grain"),a=e("print-stock");return{paint:e,grain:t,stock:a,cut:(s,l=a,i=.19)=>`
    <path d="${s}" transform="translate(3 6)" fill="#190c02" opacity=".54" filter="${e("print-contact")}"/>
    <path d="${s}" transform="translate(0 1.8)" fill="#876146"/>
    <path d="${s}" fill="${l}"/><path d="${s}" fill="${t}" opacity="${i}"/>`}}function we({photo:r,open:e,t,ink:a,paper:o,cut:s,manuscript:l}){const i=`M12 82Q25 57 16 31Q25 42 31 37C44 30 55 42 72 36L83 11 94 13
    101 0 101 7 97 9 103 13 123 31 117 39 96 31 94 43 112 57 101 73 94 70
    99 59 83 55 76 63 83 88 71 88 62 60 41 59 31 88 20 88 28 59Q27 71 12 82Z`,n=(f,d,h)=>`<g transform="translate(${f} ${d})">
    <path d="M-21 94H149M-21 99H149" stroke="#847056" stroke-width="2"/>
    <path d="${i}" fill="#f3e7c7" stroke="#6c685a" stroke-dasharray="4 3" stroke-width="1.8"/>
    ${e?"":`<path d="${i}" fill="#8a493b"/>
      <path d="M48 38L52 52 73 53 77 36M87 18L101 33M13 78Q28 62 19 39" stroke="#ffdda0" stroke-width="4" fill="none"/>
      <circle cx="102" cy="21" r="2" fill="#fff3c9"/>
      <path d="M92 13L99 3 98 8 103 13 99 16Z" fill="#ffefbe"/>`}
    <path d="M104-5C88-12 73 18 98 20Q116 18 112 4L109 1" stroke="#ae4634" stroke-width="1.8" fill="none"/>
    ${L(-12,23,19,h,a,l)}
  </g>`;return{art:`${r(38,42,586,424,{angle:-4})}
      <g transform="translate(483 26) rotate(5)">
        ${s("M0 5L229 0 227 144 232 305 1 314 3 154Z","#c8c0a3")}
        <path d="M1 154L226 145" stroke="#6c5a45" stroke-width="5" opacity=".34"/>
        <path d="M1 157L227 148" stroke="${o}" stroke-width="3"/>
        ${n(54,34,"1")}${n(54,181,"2")}
        <path fill="none" stroke="${nt}" opacity=".57" d="M168 92C241 109 217 162 178 195M176 179L175 199 194 196" stroke-width="2.4"/>
      </g>
      <path d="M485 313C430 313 436 355 483 387Q504 405 481 364L465 316" fill="none" stroke="#a27e58" stroke-width="4"/>
      <path d="M485 312C430 312 436 354 483 386" fill="none" stroke="#f8e6bf" stroke-width="2"/>
      <g transform="translate(448 335) rotate(6)">
        ${s("M0 25L30 0H224V113H28L0 87Z",e?"#fff1b4":"#ebbc89")}
        <circle cx="28" cy="56" r="13" fill="#af7242"/><circle cx="28" cy="56" r="7" fill="#412c20"/>
        ${e?`<path stroke="${ct}" stroke-width="3" d="M42 8H222M42 105H222"/>
          <g transform="translate(47 15) scale(.5)">${Qt}</g>
          ${L(170,41,17,t("CLAIM","RETRAIT"),nt)}
          ${L(130,87,35,"Nº 6381",ct,Y)}`:`${L(131,34,19,"LA TRAVERSE",a,N)}
         ${L(131,89,58,"20 F",a,l)}`}
      </g>
      <path d="M471 394Q449 336 459 313" stroke="#815f36" stroke-width="4" fill="none"/>
      <path d="M471 394Q452 336 459 313" stroke="#ffe0a2" stroke-width="2.1" fill="none"/>`,thought:e?t("I’ve got the number. Where’s my horse?","J’ai le numéro. Il est où, mon cheval ?"):t("I know that chipped ear.","Je reconnais cette oreille ébréchée."),description:e?t("Both shelves have the same empty outline. The price tag now reads Claim Nº 6381, with a blue swordfish.","Le même vide sur les deux étagères. Sur l’étiquette, un espadon bleu et « Retrait nº 6381 »."):t("A horse with a broken ear at both turns of the counter. Twenty francs.","Aux deux tournants du comptoir, un cheval à l’oreille cassée. Vingt francs."),forward:t("Turn the tag","Retourner l’étiquette"),reverse:t("Check the price","Revoir le prix"),motion:"turn"}}function xe({photo:r,open:e,t,id:a,paint:o,cut:s,ink:l}){return{art:`${r(52,37,628,435,{angle:-3})}
      <defs>${O(a("rim"),["142e2c","be9049","f0d7a2","754a26","c99c5c","51422c"])}</defs>
      <g transform="translate(577 209) rotate(6)">
        <circle cy="7" r="166" fill="#140f09" opacity=".48" filter="${o("print-contact")}"/>
        <circle r="160" fill="${o("rim")}" stroke="#19504e" stroke-width="10"/>
        <circle r="146" fill="${o("print-stock")}" stroke="#312d24" stroke-width="4"/>
        ${Z(60,i=>`<path transform="rotate(${i*6})" stroke="${l}" stroke-width="${i%5?1.5:5}" d="M0-139v${i%5?7:13}"/>`)}
        ${Z(12,i=>L(110*Math.sin(i*Math.PI/6),9-110*Math.cos(i*Math.PI/6),26,i||12,l))}
        ${L(0,-54,13,"O R M E S","#32665e")}
        <path fill="${l}" d="M-8 9L46-62 57-53 4 14ZM6 1L-56 105 -61 101 -4-6Z"/>
        <path stroke="#b53a2d" stroke-width="3" d="M0-28V123"/><circle cy="124" r="8" fill="#b53a2d"/>
        <circle r="10" stroke="#ab3b2b" stroke-width="4" fill="#dfb259"/>
        <circle r="143" fill="${o("print-grain")}" opacity=".17"/>
      </g>
      ${e?`${C("lab-label","from{opacity:0;transform:translate(66px,-18px) rotate(5deg)}")}
        <g transform="translate(311 340) rotate(-5)">
          <g class="ormes-lab-label">
            ${s("M0 0H428V126L403 140H0Z","#fff1b4")}
            <path d="M0 6H428M0 133H413" stroke="${ct}" stroke-width="7"/>
            <g transform="translate(7 42) scale(.71)">${Qt}</g>
            ${L(205,61,32,"PHOTOS",nt)}
            ${L(209,99,21,t("PRINTS IN","TIRAGES EN"),nt)}
            ${L(354,98,78,"1 h",ct,N)}
            <path d="M403 140V126H428Z" fill="#cfa568"/>
          </g>
        </g>`:`<g transform="translate(431 311) rotate(-6)" fill="#f3b550" opacity=".27">
          <path d="M0 0H224V17L180 20 173 10 101 12 70 17 2 14ZM6 20L65 23 74 28 17 34Z"/>
          <path d="M8 3H190M15 29L46 28" stroke="#985010" stroke-width="2.1" stroke-dasharray="16 4 9 2"/>
        </g>`}`,thought:e?t("I kept asking if they were ready.","Je demandais sans arrêt si c’était prêt."):t("I can see the glue.","Je vois encore la colle."),description:e?t("A blue swordfish on the atrium clock promises prints in one hour.","Sur l’horloge de la verrière, une étiquette à l’espadon promet des tirages en une heure."):t("The brass-rimmed clock under the skylight.","L’horloge cerclée de laiton sous la verrière."),forward:t("Develop the label","Révéler l’étiquette"),reverse:t("Lift the label","Décoller l’étiquette")}}function Le({photo:r,open:e,t,id:a,paint:o,grain:s,cut:l,manuscript:i,ink:n}){const c="M0 0"+Z(25,()=>"l6 5 6-5")+"L293 75 304 133 294 286 281 292 69 289 4 293 7 232-1 75Z",f="M-81 25Q-94-6-69-27Q-56-51-23-50C27-63 81-40 83-6Q90 26 58 38Q24 54-41 47Q-71 46-81 25Z",d=p=>`<g transform="translate(${p*20} 0) rotate(${p*10})">
    <g clip-path="${o(p<0?"first":"last")}">
      <path d="M-89 33C-91 101 60 136 92 44L101-13H-98Z" fill="${o("crust")}"/>
      <path d="${f}" fill="#fbe4af" stroke="#ad561b" stroke-width="12"/>
      <path d="${f}" fill="${s}" opacity=".28" stroke="#dc983a" stroke-width="5"/>
      ${Z(44,g=>{const u=g*2.4,b=Math.sqrt(g/45);return`<ellipse cx="${b*74*Math.cos(u)}" cy="${b*41*Math.sin(u)-3}" rx="${1+g%6}" ry="${1+g%4}" fill="#99602b" opacity=".58" stroke="#ffffdb" stroke-width="1.1"/>`})}
      <path d="M-77 42Q-62 67-19 70M38 61Q60 57 77 41" fill="none" stroke="#ffe3ad" stroke-width="3" opacity=".65"/>
    </g>
  </g>`,h="M0-75L-5-26 7-14-1 0 3 12-6 28 1 32-2 56 5 83 0 120";return{art:`<defs>
        ${O(a("bag"),["b97b45","e4bc81","edd09a","c38c4a","f6d69d","bb874f"],'x2="1" y2=".11"')}
        ${O(a("crust"),["843817","e4a449","c96e1f","7a3d14"])}
        <clipPath id="${a("first")}"><path d="${h}H-125V-75Z"/></clipPath>
        <clipPath id="${a("last")}"><path d="${h}H125V-75Z"/></clipPath>
      </defs>
      ${r(35,42,554,419,{angle:3})}
      <g transform="translate(437 208) rotate(-6)">
        ${l("M4 13L15-28 97-25 225-27 279-35 297 14 287 98H15Z","#a37036")}
        ${e?`${C("bread","from{transform:translateY(124px)}")}
          <g transform="translate(150 -50)"><g class="ormes-bread">${d(-1)}${d(1)}</g></g>`:""}
        ${l(c,o("bag"))}
        <path d="M26 13L20 208 8 233 45 260 40 278M272 9L285 224 250 259M23 207L40 224 56 188" stroke="#774018" stroke-width="2" opacity=".31" fill="none"/>
        <path d="M7 231L50 251 261 253 299 228 253 264 51 262Z" fill="#74471e" opacity=".22"/>
        <g fill="#70371d">
          ${Z(2,p=>`<g transform="translate(${p?166:131} 104) rotate(${p?22:-18})">
            ${Z(5,g=>`<path d="M0 ${-g*11}q-15-3-13-19Q0 ${-g*11-13} 0 ${-g*11}M1 ${-g*11}q14-3 13-19Q0 ${-g*11-13} 1 ${-g*11}"/>`)}
            <path d="M-1-18V31H2V-18L-1-64Q-7-70 0-84Q7-74 0-64Z"/></g>`)}
        </g>
        ${L(150,181,41,"L’Épi doré","#733921",N)}
        ${L(151,213,14,"B O U L A N G E R I E","#72381e")}
        ${e?"":`<path d="M0 2L8-32 119-44 285-41 300 1 285 42 17 51Z" fill="${o("bag")}"/>
          <path d="M18 51L285 42M0 2L281-7" stroke="#765321" stroke-width="3" opacity=".52"/>`}
      </g>
      ${e?`<g transform="translate(74 356) rotate(4)">
        ${l("M0 0H366V96L18 100 2 94Z")}
        <path d="M8 28H36M13 18L32 28 13 38Z" stroke="${n}" fill="none" stroke-width="2.5"/>
        ${L(48,38,34,t("“You want the end?”","« Tu veux le bout ? »"),n,i,500,"start")}
        ${L(212,80,40,t("“Half each.”","« Moitié-moitié. »"),"#953826",i,500)}
      </g>`:""}`,thought:e?t("I’d forgotten how the tape ends.","J’avais oublié la fin de la cassette."):t("I wanted the crust. So did she.","On voulait toutes les deux le croûton."),description:e?t("One baguette end split in two inside the bag. The tape ends with “You want the end?” “Half each.”","Le croûton de la baguette, partagé en deux dans le sac. Fin de la cassette. « Tu veux le bout ? » « Moitié-moitié. »"):t("A little paper bag from L’Épi doré, folded shut.","Un petit sac de L’Épi doré, replié sur lui-même."),forward:t("Open the bag","Ouvrir le sac"),reverse:t("Fold it shut","Replier le sac")}}function He({photo:r,open:e,t,id:a,paint:o,cut:s,manuscript:l,ink:i,narrow:n}){return{art:`${r(41,34,n?353:616,406,{angle:3})}
      <defs>${O(a("metal"),["655d51","bfbba6","ebe2be","81786b","d9d4bf","776c5c"])}</defs>
      <g transform="translate(271 277) rotate(-4 210 105)">
        <rect width="464" height="196" y="6" rx="33" fill="#101312"/>
        <rect width="464" height="191" rx="31" fill="${o("metal")}" stroke="#726853" stroke-width="5"/>
        <rect x="17" y="17" width="430" height="150" rx="21" fill="#242625" stroke="#494139" stroke-width="6"/>
        <path d="M24 148L73 91H381L438 148Z" fill="#565445"/>
        <path d="M20 17L439 17 412 39H44Z" fill="#151917"/>
        <g transform="translate(72 116) rotate(-15) scale(1 .67)">
          <circle r="39" fill="${o("metal")}" stroke="#534737" stroke-width="4"/>
          <circle r="33" fill="none" stroke="${i}" stroke-width="2" stroke-dasharray="1 3"/>
          ${L(0,10,31,"1 F","#5d5644",N)}
        </g>
        ${e?`${C("cinema","from{opacity:0;transform:translateY(153px)}40%{opacity:1}")}
          <g transform="translate(48 -118) rotate(3 194 108)">
            <g class="ormes-cinema">
              ${s("M0 0H388V95a12 12 0 0 0 0 24V218H0V119a12 12 0 0 0 0-24Z","#efbf9f")}
              <path d="M15 12H373V204H15ZM19 16H369V200H19Z" stroke="#67332d" fill="none" stroke-width="1.4"/>
              <path d="M316 0V218" stroke="#693834" stroke-dasharray="4 4"/>
              ${L(168,50,18,"C I N É M A",i)}
              ${L(166,99,35,"Le Sémaphore","#7b2e2f",N)}
              ${L(169,127,19,"B R E S T",i)}
              <g transform="translate(167 183) rotate(-6)">
                ${L(0,0,58,"02 98","#344555",l,500)}
                <path d="M-64 4Q-7-1 78 7M-68 7Q0 3 38 6" stroke="#344555" stroke-width="2" fill="none"/>
              </g>
              <g transform="translate(339 109) rotate(90)">${L(0,0,20,"SALLE  1",i,Y)}</g>
            </g>
          </g>`:`<path d="M152 137L179 94 368 106 426 157H150Z" fill="#efbf9f"/>
          <path d="M161 145L186 105 373 117" stroke="#79392c" stroke-width="2.6" fill="none"/>`}
        <path d="M12 125Q232 156 452 124V156Q452 182 424 182H41Q12 182 12 156Z" fill="${o("metal")}" stroke="#645a49" stroke-width="2"/>
        <path d="M16 130Q238 159 448 129" stroke="#fff9dd" stroke-width="2.5" fill="none"/>
        ${L(232,169,16,"M O N N A I E","#4c463e")}
      </g>`,thought:e?t("I only wrote down the first four.","Je n’ai noté que les quatre premiers."):t("I used to check every phone.","Je faisais toutes les cabines."),description:e?t("A cinema ticket from Le Sémaphore in Brest. Someone pencilled the prefix 02 98 under the name.","Un ticket du cinéma Le Sémaphore à Brest. Sous le nom, l’indicatif 02 98 au crayon."):t("A pink corner in the payphone’s coin return.","Un coin de papier rose dans le monnayeur du téléphone."),forward:t("Pull out the ticket","Tirer le billet"),reverse:t("Slip it back","Le reglisser")}}function ve({photo:r,open:e,t,id:a,ink:o,paint:s,cut:l}){const i="M0 0"+Z(31,()=>"l5 4 5-4")+`L308 82 313 139 310 295 305 431 265 429
    232 435 207 428 164 434 124 429 95 433 87 430 28 435-1 429 3 314-2 176 4 93Z`,n=(f,d,h=23)=>L(155,f,h,d,o,Y,500),c=(f,d,h)=>L(33,f,23,d,o,Y,500,"start")+L(277,f,23,h,o,Y,500,"end");return{art:`${r(38,41,590,440,{angle:-4})}
      <defs>${O(a("wet"),["88b7b2","e7efe1","c3d9d2","f7f3dd","c3ded5"],'x2=".26" y2="1"')}</defs>
      <g transform="translate(424 24) rotate(5)">
        ${l(i,s("wet"))}
        ${n(54,"LES HALLES",33)}
        ${n(87,t("TILL 02","CAISSE 02"))}
        <path d="M21 109H284M23 230H285M21 361H285" stroke="${o}" stroke-width="2" stroke-dasharray="6 4"/>
        ${e?`${C("till","from{opacity:0}30%{opacity:.23}")}
          <g class="ormes-till">
            ${c(155,t("1 FILM ROLL","1 PELLICULE"),"24,50")}${c(199,"1 ORANGE","1,50")}
            ${c(270,"TOTAL","26,00 F")}${c(306,t("PAID","REÇU"),"30,00 F")}${c(341,t("CHANGE","RENDU"),"4,00 F")}
          </g>`:Z(5,f=>`<path d="M33 ${[147,191,262,298,333][f]}l106 1m61-2l76 1" stroke="#58706c" opacity=".36" stroke-width="17" stroke-dasharray="4 4 11 3 3 1"/>`)}
        ${Z(42,f=>`<rect x="${52+f*5}" y="378" width="${1+f*f%5}" height="${f%7?28:32}" fill="${o}" opacity=".79"/>`)}
        <path d="M17 0Q40 77 17 136T27 235T21 435M282 31Q263 67 292 192T280 382" stroke="#e8fbeb" opacity=".55" fill="none" stroke-width="3"/>
        ${Z(19,f=>`<g transform="translate(${f%2?282+f%17:7+f%14} ${34+f*79%363}) scale(${.54+f%3*.36})">
          <ellipse rx="9" ry="11" fill="#4a878d" fill-opacity=".29" stroke="#82aeaf"/>
          <path d="M-6-1Q-7-7 0-8" stroke="#fff" fill="none" stroke-width="2.6"/></g>`)}
        <path d="M0 387L32 433 1 431Z" fill="#65938d" opacity=".7"/><path d="M0 387L32 433 29 394Z" fill="#fffce7"/>
      </g>`,thought:e?t("I had four francs left for the bus.","Il me restait quatre francs pour le bus."):t("The ink’s still there.","L’encre a tenu."),description:e?t("Till 02. One roll of film, 24 francs 50. One orange, 1 franc 50. Total 26 francs, paid 30, change 4.","Caisse 02. Une pellicule à 24 francs 50. Une orange à 1 franc 50. Total 26 francs, reçu 30, rendu 4."):t("An underwater receipt from till 02 at Les Halles. The sums have run.","Un ticket sous l’eau, caisse 02 des Halles. Les chiffres ont bavé."),forward:t("Blot the receipt","Éponger le ticket"),reverse:t("Wet it again","Remouiller le ticket")}}function Qe({photo:r,open:e,t,id:a,ink:o,manuscript:s,cut:l,paint:i,grain:n}){const c="M0 3L97 0Q91 86 97 202T93 402L58 397 21 403-2 398Q8 307 2 202T0 3Z",f="M-10 6Q-29-24-49-12T-23 13L9 4Q33-29 48-15T26 11L-3 5Q-19 33-15 58M3 9Q14 39 25 46",d=`<path d="${f}" fill="none" stroke="#483019" stroke-width="16" opacity=".58" transform="translate(2 3)"/>
    <path d="${f}" fill="none" stroke="${i("cord")}" stroke-width="14"/>
    <path d="${f}" fill="none" stroke="#765627" stroke-width="13" stroke-dasharray="1 4" opacity=".49"/>
    <path d="M-14-6Q-6-16 14-9L11 14Q0 22-12 15Z" fill="${i("cord")}" stroke="#8f6e45"/>
    <path d="M-8 17Q-5-5 5-12M-4 18Q0 0 11-11" stroke="#835929" opacity=".66" fill="none"/>
    <path d="M-17 58L-21 73M-13 57L-11 71M21 45L26 59M26 41L36 51" stroke="#f8dfa7" stroke-width="2"/>`;return{art:`${r(27,46,502,422,{angle:3})}
      <defs>${O(a("cord"),["a37745","ead1a0","fff2ce","a17447","f8eab9"])}</defs>
      <g transform="translate(350 35) rotate(2)">
      ${[3,11,22].map((h,p)=>{const g=285-75*p;return`<g transform="translate(${134*p} ${[24,0,9][p]}) rotate(${[-4,1,4][p]} 50 155)">
          ${l(c,"#e1d3ac")}
          ${Z(3,u=>`<path d="M${15+u*32} 3q-6 86 0 177t-3 217" stroke="#356061" stroke-width="16" fill="none" opacity=".87"/>`)}
          <path d="${c}" fill="${n}" opacity=".28"/>
          <path d="M5 10H91M4 391H90" stroke="#765839" stroke-width="2" stroke-dasharray="3 4"/>
          <rect x="14" y="23" width="69" height="48" rx="4" fill="#ecddbc" stroke="${o}" stroke-width="3"/>
          ${L(48,58,32,String(h).padStart(2,"0"),o,N)}
          ${e||!p?`<g transform="translate(49 ${g})">
            ${p?C("knot-"+p,`0%,${p*25}%{opacity:0;transform:translateY(${p*75}px)}`,1160):""}
            <g class="ormes-knot-${p}">${d}
              <g transform="translate(-59 -57) rotate(-5)">
                ${l("M0 0H107V34L3 36Z")}
                ${L(54,26,28,t("Aug.","août")+" 8"+(p+7),o,s,500)}
              </g>
            </g>
          </g>`:""}
        </g>`}).join("")}
      </g>`,thought:e?t("By the third summer, up to my shoulder.","Le troisième été, à hauteur d’épaule."):t("I could just reach the first one.","J’atteignais tout juste le premier."),description:e?t("Cabins 3, 11 and 22. In the summers of 1987, 1988 and 1989, the ties climb from child height to shoulder height.","Cabines 3, 11 et 22. Au fil des étés 1987, 1988 et 1989, les nœuds montent de la taille d’une enfant jusqu’à ses épaules."):t("Three striped canvas curtains. One low knot at cabin 3, August 1987.","Trois rideaux de toile rayée. Un nœud tout en bas de la cabine 3, août 1987."),forward:t("Line up the summers","Aligner les étés"),reverse:t("First summer","Premier été")}}function Ze({photo:r,open:e,t,ink:a,cut:o,manuscript:s}){const l="M-17 92C-69 45-83-67-35-81Q8-91 19-30C27 3 48 48 25 86Z",i="M4 0Q53 12 116 1L110 42C103 119 148 161 108 195Q88 218 46 209C-26 201-98 234-121 194C-136 167-108 148-57 145Q-7 144-3 115Z",n="M-17 69C-53 34-56-33-36-57Q-15-72-6-29Q-4 6 14 66",c=`<rect width="91" height="42" rx="2" fill="#fff5df" stroke="#a27e57"/>
    <rect x="4" y="4" width="83" height="34" stroke="#99643f" stroke-dasharray="3 3" fill="none"/>
    ${L(45,30,26,"LÉA","#994138",N)}`;return{art:`${r(41,36,602,412,{angle:-4})}
      <g transform="translate(571 156) rotate(8)">
        <g transform="rotate(30) translate(70 -60)">
          ${o(l,"#dfac74")}<path d="${n}" fill="#db8376" stroke="#905a3a" stroke-dasharray="4 4"/>
        </g>
        <g transform="translate(-43 -12) rotate(-19)">
          ${o(l,"#e6b781")}
          <path d="${n}" fill="#d88f7e" stroke="#86553c" stroke-dasharray="5 7" stroke-width="4"/>
          <path d="M-37-4l22-8M-34 7l22-7M-32 19l23-7M-30 30l22-5" fill="none" stroke="${a}" stroke-width="4"/>
        </g>
        ${o("M-97 127C-93 74-44 44 14 51C78 56 113 99 104 163C99 222 10 238-57 207Q-114 182-97 127Z","#e7ba84")}
        <path d="M-82 92Q-102 146-81 173T-14 208M60 74Q112 109 83 180" fill="none" stroke="#815338" stroke-dasharray="6 6" stroke-width="2"/>
        <ellipse rx="47" ry="33" cy="170" fill="#f3d09f"/>
        <path d="M-17 157Q0 146 17 157L2 170Z" fill="#bd6458"/>
        <path d="M1 168V181Q15 190 24 179M0 181Q-12 187-20 177M-60 116L-37 137M-57 136L-37 115" stroke="#50352b" stroke-width="5" fill="none" stroke-linecap="round"/>
        <circle cx="50" cy="125" r="13" fill="#3c372b"/><circle cx="46" cy="121" r="4" fill="#b5a68e"/>
        <path d="M-79 196Q13 235 85 191L99 229Q46 251-82 236ZM51 219L104 281 124 237 90 215Z" fill="#226463"/>
        <path d="M-74 211Q9 243 85 207M74 225L110 252" fill="none" stroke="#58918a" stroke-width="3"/>
        <g transform="translate(-62 203) rotate(3)">${e?c:""}</g>
      </g>
      ${e?`${C("sock","0%,28%{opacity:0;transform:translate(59px,-22px)}",1080)}
        ${C("stitches","from{stroke-dashoffset:1}to{stroke-dashoffset:0}",700)}
        <path class="ormes-stitches" d="M508 171Q449 143 457 196C488 279 373 354 499 360"
          fill="none" stroke="#ae402c" pathLength="1" stroke-dasharray="1" stroke-width="3.5"/>
        <g transform="translate(240 221) rotate(-12)">
          <g class="ormes-sock">
            ${o(i,"#f5edcd")}
            <path d="M3 9Q64 21 114 10M1 28Q63 43 112 27" stroke="#246361" stroke-width="10" fill="none"/>
            <path d="M-78 147Q-124 149-124 182Q-119 210-76 209Q-52 179-78 147M110 126Q54 163 87 209Q135 192 110 126Z" fill="#337474"/>
            <path d="M-75 146Q-48 175-72 210M110 129Q61 164 83 208" stroke="#734734" fill="none" stroke-dasharray="4 4" stroke-width="2"/>
            <g transform="translate(10 53) rotate(4)">${c}</g>
          </g>
        </g>
        <g transform="translate(380 405) rotate(4)">
          ${o("M0 0H260L257 55H2Z")}
          ${L(130,38,31,t("Laundry · 3rd time","Lingerie · 3ᵉ fois"),a,s,500)}
        </g>`:""}`,thought:e?t("Her sock came back on its own.","Sa chaussette est revenue toute seule."):t("I’d know those stitches anywhere.","Je reconnaîtrais ces points entre mille."),description:e?t("The repaired ear leads to a laundry label marked Léa. A single striped sock returns from the washroom with the same mark.","L’oreille recousue mène à une étiquette au nom de Léa. La lingerie rend une seule chaussette rayée, marquée du même nom."):t("A rabbit with one crossed eye, a green scarf and a mended ear.","Un lapin avec un œil en croix, une écharpe verte et une oreille reprisée."),forward:t("Follow the stitches","Suivre les points"),reverse:t("Tuck the label in","Rentrer l’étiquette")}}function Ve({photo:r,open:e,t,id:a,ink:o,paint:s,cut:l,manuscript:i,narrow:n}){const c="M0 20Q47-6 96 17T196 19Q257 47 328 13T423 6V109H0Z",f="M290 93V-49Q290-100 327-97T364-45V94M290-20H364M290 16H364M290 52H364";return{art:`${r(43,42,n?337:606,425,{angle:2})}
      <defs>${O(a("tide"),["469996","214653","0d363f"],'x2="0" y2="1"')}</defs>
      <g transform="translate(296 367) rotate(-4)">
        ${l("M-14-129H439V126H-14Z","#b7d3c9")}
        <path d="M0-58H423M0-22H423M0 14H423M0 50H423" stroke="#4e706b" stroke-dasharray="4 7" opacity=".55"/>
        <path d="${f}" stroke="#364f58" stroke-width="11" fill="none"/>
        <path d="${f}" stroke="#e1cf9f" stroke-width="5" fill="none"/>
        ${e?C("surge","0%,58%{transform:translateY(56px) scaleY(.5)}",1460):""}
        <g class="ormes-surge" ${e?"":'transform="translate(0 56) scale(1 .5)"'}>
          <path d="${c}" fill="${s("tide")}" opacity=".9"/>
          <path d="M0 20Q47-6 96 17T196 19Q257 47 328 13T423 6" stroke="#fff3cd" stroke-width="6" fill="none"/>
          <path d="M31 46q43-11 85 3t72-2M189 75q64 10 128-7M260 44q35 4 82-10" fill="none" stroke="#7ab6ac" stroke-width="3"/>
        </g>
        ${e?C("float","from{transform:translate(-155px,35px)}43%{transform:translate(4px,35px)}54%{transform:translate(-5px,35px)}",1460):""}
        <g transform="translate(${e?"231 0":"76 35"})">
          <g class="ormes-float">
            <ellipse rx="46" ry="32" fill="none" stroke="#fcf1d4" stroke-width="19"/>
            <ellipse rx="46" ry="32" fill="none" stroke="#b84229" stroke-width="19" stroke-dasharray="12.5 12.5" pathLength="100" stroke-dashoffset="6.25"/>
          </g>
        </g>
        ${e?`<path d="M271-29L257-49M289-33L294-57M301-30L316-43" stroke="${o}" stroke-width="4" fill="none"/>
          ${L(106,-43,31,t("knock","toc"),o,i,500)}`:""}
      </g>
      <g transform="${n?"translate(440 154) scale(.85)":"translate(232 219)"} rotate(-6)">
        <circle r="141" fill="#21545a" stroke="#80522f" stroke-width="6"/>
        <circle r="120" fill="${s("print-stock")}" stroke="#e0b574" stroke-width="7"/>
        ${Z(41,d=>`<path d="M0-111V-${d%5?103:94}" stroke="${o}" stroke-width="${d%5?1.5:3.5}" transform="rotate(${d*6-120})"/>`)}
        ${L(0,69,21,"MARÉES",o,N)}
        ${e?C("needle","from{transform:rotate(157deg)}",1150):""}
        <g transform="rotate(${e?-76:81})">
          <g class="ormes-needle"><path d="M0-105L8 28H-8Z" fill="#ab3224"/></g>
        </g>
        <circle r="12" fill="${mt}" stroke="#53321a" stroke-width="2"/>
      </g>`,thought:e?t("I heard it hit before the water rose.","J’ai entendu le choc avant la vague."):t("I kept my eyes on the ring.","Je ne quittais pas la bouée des yeux."),description:e?t("The needle runs backwards. A red and white ring knocks against the ladder. Then the water rises.","L’aiguille repart en arrière. La bouée rouge et blanche cogne contre l’échelle. Puis l’eau monte."):t("A wave gauge and a ring floating clear of the ladder at low water.","Un cadran et une bouée loin de l’échelle. L’eau est basse."),forward:t("Wind it back","Remonter le temps"),reverse:t("Reset the dial","Régler le cadran")}}function Te({photo:r,open:e,t,id:a,ink:o,line:s,paint:l,manuscript:i,cut:n,narrow:c}){const f="M-39 97C-43 45-22 26 6 14",d=Z(119,h=>{const p=Math.min(Math.abs(h-32),Math.abs(h-82)),g=(.57+.43*Math.cos(h*13.8))*(2+37*Math.exp(-p*p/55));return`M${h*3} ${-g}v${2*g}`});return{art:`${r(38,34,c?301:632,422,{angle:3})}
      <defs>${O(a("roller"),["676354","fff8da","a5a890","cdbea0","595342"],'x2="0" y2="1"')}</defs>
      <g transform="translate(216 194) rotate(-5)">
        ${n("M0 0H531V296H3Z","#eae1c2")}
        ${Z(6,h=>`<rect x="14" y="${16+43*h}" width="500" height="42" rx="8" fill="${l("roller")}" stroke="#524b3e" stroke-width="1.5"/>`)}
        ${[181,331].map(h=>`<g transform="translate(${h} 117)">
          <path d="M-33 0Q-16 20 0-5T33 3M-34-4Q-7-27 4-2T33-8" stroke="#674a35" stroke-width="5" fill="none"/>
          <path d="M-21-19L-36-42M2-23L3-55M20-18L37-41" stroke="${o}" stroke-width="5" stroke-linecap="round"/>
        </g>`).join("")}
        ${e?`${C("test-slip","from{opacity:0;transform:translateY(-42px)}",680)}
          <g class="ormes-test-slip">
            ${n("M-3 10H528V278H12L-3 266Z")}
            ${Z(6,h=>`<path d="M0 ${51+h*40}H527" stroke="#6b8793" opacity=".39"/>`)}
            <path d="M146 11V276" stroke="${s}" stroke-width="1" opacity=".65"/>
            <g transform="translate(82 126)">
              <path d="${f}" fill="none" stroke="#4e433b" stroke-width="13"/>
              <path d="${f}" fill="none" stroke="#c3a36a" stroke-dasharray="2 2" stroke-width="11"/>
              <path d="M-58 85H-21L-9 101V114H-69V102Z" fill="${o}"/>
              <g transform="rotate(-32)">
                <path d="M-25 34Q-51-17-12-47Q9-58 39-41L43 31Q5 54-25 34Z" fill="${l("roller")}" stroke="${o}" stroke-width="3"/>
                <ellipse cx="32" cy="-7" rx="28" ry="43" fill="${o}" stroke="${mt}" stroke-width="5"/>
                ${Z(9,h=>`<path d="M${10+Math.abs(h-4)**2} ${h*8-39}H${54-Math.abs(h-4)**2}" stroke="#d3bd85" stroke-width="3"/>`)}
              </g>
            </g>
            ${L(329,76,23,t("MIC TEST","ESSAI MICRO"),s,Y)}
            ${C("test-taps","from{clip-path:inset(-50px 100% -50px -5px) fill-box}to{clip-path:inset(-50px -5px) fill-box}",1330)}
            <g transform="translate(157 128)"><path class="ormes-test-taps" d="${d}" stroke="${o}" stroke-width="2.4" fill="none"/></g>
            ${L(330,224,53,t("“One, two.”","« Un, deux. »"),o,i,500)}
          </g>`:""}
      </g>`,thought:e?t("Papa always tapped the mic twice.","Papa tapotait toujours le micro deux fois."):t("I know those two knocks.","Je connais ces deux coups."),description:e?t("The two knocks on the cover become two taps on Papa’s microphone. “One, two.”","Les deux coups du volet deviennent les deux petits coups de Papa sur le micro. « Un, deux. »"):t("Two impacts side by side in the jammed pool cover.","Deux impacts côte à côte dans le volet bloqué du bassin."),forward:t("Trace the knocks","Suivre les coups"),reverse:t("Roll it back","Rembobiner")}}function Ae({photo:r,open:e,t,id:a,ink:o,paint:s,manuscript:l,grain:i,identified:n}){const c=Z(48,h=>{const p=2*Math.PI*h/48,g=h%2?66:76;return`${h?"L":"M"}${g*Math.sin(p)} ${g*Math.cos(p)}`})+"Z",f="M202 277L178 245 105 232 85 168 41 140 21 65M178 245L186 190 139 137 145 116M105 232L74 245 22 230M202 277L234 225 220 205 261 161 282 166M202 277L225 338M202 277L166 291 131 339",d=`<g transform="translate(182 400) rotate(4)">
    <rect x="-81" y="-35" width="162" height="71" rx="28" fill="${s("frame")}" stroke="#3b2411" stroke-width="4"/>
    ${L(0,14,44,"G 23","#472b19",N)}
    <circle cx="-65" r="5" fill="#604229"/><circle cx="65" r="5" fill="#604229"/>
  </g>`;return{art:`<defs>${O(a("frame"),["473222","f6d794","ab733b","dec486","74522d","e7c179","8e5a29"])}</defs>
      ${r(37,44,e?472:700,409,{angle:-2})}${d}
      ${e?`<g transform="translate(405 51) rotate(6 151 184) scale(1.09)">
        <rect x="2" y="6" width="303" height="361" fill="#140e0c" opacity=".64" filter="${s("print-contact")}"/>
        <rect width="303" height="361" fill="${s("frame")}" stroke="${mt}" stroke-width="2"/>
        <rect x="6" y="6" width="291" height="349" fill="none" stroke="#fff4b1" stroke-width="3" opacity=".69"/>
        <rect x="17" y="17" width="269" height="327" fill="${s("print-stock")}" stroke="#744828" stroke-width="9"/>
        <path d="M0 0L21 21M303 0L282 21M303 361L282 340M0 361L21 340" stroke="#715230" stroke-width="2"/>
        ${L(145,80,40,"Pour Papa","#3c5a88",l,500)}
        <g fill="none" stroke-linecap="round" stroke-width="4.3" opacity=".8">
          ${Z(2,h=>`<g transform="translate(${91+h*84} ${174-h*19}) scale(${1+h*.21})" stroke="${h?"#963a2d":"#315b95"}">
            <path d="M-21 0Q-23-27 0-29Q23-28 20-5Q19 11 0 12Q-21 12-21-4M0 12L4 57-10 87M4 57L21 84M-30 9L1 32 41 20"/>
            <path d="M-15-20L-26-4M-11-25L-26 13M-4-27L-20-10M-7-4Q0 3 7-5M-6-12v1M6-12v1"/>
          </g>`)}
          ${Z(5,h=>`<path d="M33 ${224+h*12}q21-21 42 0t45 0t43 1t55-3t49 4" stroke="${h%2?"#62778f":"#327495"}"/>`)}
        </g>
        ${L(78,321,28,n?"Marie":"M.",o,l,500)}
        <g transform="translate(203 277) rotate(-15) scale(.8)">
          <path d="${c}" fill="#b68e49" stroke="#683c22" stroke-width="3"/>
          <circle r="61" fill="#fadb70" stroke="#fef4bd" stroke-width="6"/>
          <circle r="54" fill="none" stroke="#864925" stroke-width="1.6"/>
          <path d="M-19 0Q-42-10-24-31T20-29Q39-15 19-1Q1 8-19 0" fill="#e69f18" stroke="#af691b" stroke-width="2"/>
          <path d="M10-30Q22-57 43-32Q27-24 10-30" fill="#577145"/>
          ${L(0,25,17,"LIMONADE","#83411e",Vt,800)}
        </g>
        <rect x="22" y="22" width="259" height="317" fill="${i}" opacity=".21"/>
        <path d="M22 22H125L43 339H22ZM175 22L228 22 114 339H102Z" fill="#fffdf3" opacity=".19"/>
        <path d="${f}" stroke="#655d4a" opacity=".65" stroke-width="1.7" fill="none"/>
        <path d="${f}" transform="translate(-1 1)" stroke="#fffdea" opacity=".86" stroke-width="1.4" fill="none"/>
      </g>`:""}`,thought:e?t("I opened my lemonade on the frame.","J’ai décapsulé ma limonade sur le cadre."):t("I sat facing the booth.","Je m’asseyais face à la régie."),description:e?t("In the projection booth, a brass frame holds a child’s drawing for Papa. A lemonade cap is trapped under the cracked glass.","À la régie, un dessin d’enfant pour Papa dans un cadre en laiton. Sous le verre fendu, une capsule de limonade."):t("Seat G23, turned away from the pool.","Le fauteuil G23, dos au bassin."),forward:t("Look back","Se retourner"),reverse:t("Face the pool","Revoir le bassin"),motion:"turn"}}function Ie({photo:r,open:e,t,cut:a,id:o,paint:s,grain:l,sizes:i,entry:n}){const c="M0 0Q-25-37-15-65T6-109Q31-73 22-48Q19-24 0 0",f=`<path d="M1 0Q-11 110-73 260M-23 134L29 69M-32 157L-86 146" stroke="#715b31" stroke-width="7" fill="none"/>
    ${Z(2,p=>`<g transform="translate(${p?-26:-34} ${p?139:153}) rotate(${p?46:-57})">
      <path d="${c}" fill="#595939" stroke="#363c23" stroke-width="2"/>
      <path d="M0 0L6-105M2-47L-16-67M3-34L22-63M2-62L-10-84M3-72L17-90" stroke="#b09a5a" fill="none" stroke-width="1.6"/>
    </g>`)}
    <g transform="translate(-69 255)">
      ${Z(23,p=>`<g transform="rotate(${p*137}) scale(${1-p*.038})">
        <path d="M0 18C-22 16-52-30-45-50Q-40-71-25-66L-8-73Q-2-68 20-69C51-54 42-15 26-2Z"
          fill="${["#7c3125","#95372a","#b54e33","#652a24","#913c2a"][p%5]}" stroke="#672516" stroke-width="2"/>
        <path d="M-44-44Q-44-69-27-64L-13-70Q-3-63 7-67L19-66Q33-63 35-53Q19-59 8-55Q-11-61-27-53Z" fill="#dd8453" opacity=".75"/>
        <path d="M1 0Q-18-22-21-49M4-4L11-50M-1 0Q-33-23-33-43" stroke="#4b1b19" fill="none" opacity=".53"/>
      </g>`)}
      <circle r="68" fill="${l}" opacity=".14"/>
    </g>
    <path d="M-77-34L6 15 18 23 48 32" stroke="#623a23" stroke-width="5"/>
    <path d="M-77-35L6 14 18 22 48 31" stroke="#ecd29b" stroke-width="1.8"/>
    <circle cx="-77" cy="-34" r="10" fill="${s("pearl")}"/>
    <path d="M-14 11L7 16M-14 16L7 20M-15 23L6 21" stroke="#cead74" stroke-width="4" fill="none"/>`,d=i?.corsage??n,h=Math.min(403,20+535*(d?.height/d?.width||1));return{art:`<defs>${O(o("pearl"),["bc864c","fff9c9","d7b87d","633b1b"])}</defs>
      ${r(38,51,555,403,{angle:-3})}
      <g transform="translate(188 ${239-h/2}) rotate(-8)">
        <path d="M0 0H170L167 8 173 18 168 26 171 36H0L3 24-1 19 2 9Z" fill="#f2cb77" opacity=".69"/>
        <path d="M1 4L168 2M0 31H167" stroke="#fff3bc" opacity=".48"/>
      </g>
      <g transform="translate(434 61) rotate(5 143 193)">
        ${a("M0 0H294V399L274 411H1Z","#953627")}
        <path d="M6 6H288V405H6Z" fill="none" stroke="#c47b42" stroke-width="2"/>
        ${L(147,60,40,"Les Naïades","#ffedc5","Ormes,Georgia,serif")}
        <circle cx="147" cy="202" r="112" fill="#e2a543"/>
        ${Z(2,p=>`<g transform="translate(${p?247:66} 328) rotate(${p?-17:16}) scale(${p?-.79:1} ${p?.79:1})" fill="${p?"#23695e":"#163836"}">
          <path d="M0 0Q28-95 0-185Q38-112 8 0Z"/>
          ${Z(8,g=>`<g transform="translate(${Math.sin(g*.39)*13} ${-20-g*21}) rotate(${g*5-17}) scale(${.54+.52*Math.sin(g*.4)})">
            <path d="M0 0Q-52-29-86 25Q-64-36 2-7M0 4Q51-31 81 21Q63-43 1-7"/></g>`)}
        </g>`)}
        ${L(147,356,19,"BALLET NAUTIQUE","#fff1cc",N)}
        <path d="M72 377H222M90 381H202" stroke="#edad6d" stroke-width="1.6"/>
        <rect width="294" height="399" fill="${l}" opacity=".21"/>
        ${Z(2,p=>`<g transform="translate(${238+12*p} ${77+8*p})">
          <path d="M-7-3L-2-10 5-9 13-1 8 9 1 11-11 5Z" fill="#92400a" stroke="#e88649" stroke-width="2"/>
          <path d="M-8-1L-3-5 0-1 4-4 6 2 4 5-2 2-6 4Z" fill="#321b0e" stroke="#e9be87" stroke-width="2"/>
        </g>`)}
        ${e?C("pin","from{transform:translate(327px,-48px) rotate(-10deg)}",900):""}
        <g transform="${e?"translate(-95 111)":"translate(232 63)"}">
          <g class="ormes-pin"><g transform="rotate(${e?10:0}) scale(.93)">${f}</g></g>
        </g>
      </g>`,thought:e?t("I can still feel the point.","Je sens encore la pointe."):t("I pressed it in the programme.","Je l’ai fait sécher dans le programme."),description:e?t("The dried rose lifts away from the taped print. Its pin has left two rust marks through the programme.","Sous la rose séchée près de la photo scotchée, deux trous de rouille traversent le programme."):t("A dried rose pinned beside the print on the foyer mirror.","Une rose séchée épinglée à côté du tirage sur le miroir du foyer."),forward:t("Lift the rose","Soulever la rose"),reverse:t("Pin it back","La réépingler")}}function Se({photo:r,open:e,t,paint:a,id:o,ink:s,grain:l,narrow:i,knowsLucie:n}){const c="#274873",f=`<path transform="translate(279 108) scale(1.25)" stroke="${c}" stroke-width="4" d="${kt}" fill="none"/>`;return{art:`${r(40,52,i?353:471,390,{angle:-5})}
      <defs>${O(o("splicer"),["3a5756","849588","b0aa83","496964","365151"])}</defs>
      <g transform="translate(147 240) rotate(3 332 90)">
        <rect x="154" y="-68" width="413" height="299" rx="17" fill="#14231f"/>
        <rect x="154" y="-73" width="413" height="297" rx="17" fill="${a("splicer")}" stroke="#293e3b" stroke-width="4"/>
        <rect x="162" y="-61" width="397" height="271" rx="12" fill="${l}" opacity=".43"/>
        ${Z(4,d=>`<g transform="translate(${d%2?537:184} ${d<2?-43:195}) rotate(${d*41})">
          <circle r="12" fill="${a("print-stock")}" stroke="#344136" stroke-width="4"/>
          <path d="M-9 0H9" stroke="#272421" stroke-width="3"/></g>`)}
        <path d="M157-11H561V171H157Z" fill="#293d38" stroke="#e1cf9f" stroke-width="3"/>
        <rect x="164" width="392" height="160" fill="${a("print-stock")}"/>
        ${Z(39,d=>`<path d="M${170+d*10} 0v${d%5?7:16}M${170+d*10} 160v-${d%5?7:16}" stroke="#45351d" stroke-width="1.4"/>`)}
        <path d="M339-74V220M341-74V220" stroke="#6d5535" stroke-width="1.5" opacity=".82"/>
        <path d="M156 114L348 115M156 118L347 116" stroke="${c}" stroke-width="2"/>
        ${f}
        <path d="M307-48L337-29 367-48 373-66H302Z" fill="${s}" stroke="#6c8a83" stroke-width="3"/>
        <path d="M337-31V-9" stroke="#fad063" stroke-width="3"/>
        ${e?C("leader","from{transform:translate(-65px,-154px) rotate(-4deg)}",880):""}
        <g transform="${e?"":"translate(-65 -154) rotate(-4)"}">
          <g class="ormes-leader">
            <path d="M218 8H621V150H218L221 119 218 70Z" fill="#f5e1b4" fill-opacity=".92" stroke="#b89961"/>
            <rect x="220" y="9" width="399" height="141" fill="${l}" opacity=".21"/>
            ${Z(14,d=>`<path d="M${228+d*28.5} 14h12v13h-12ZM${228+d*28.5} 130h12v13h-12Z" fill="#2f291e" opacity=".88"/>`)}
            <path d="M218 34H621M218 123H621" stroke="#906b46" stroke-width="1"/>
            ${n?Zt(279,108,1.25,c):f}
            ${L(535,90,25,t("EDITING","MONTAGE"),s,Y,500)}
          </g>
        </g>
        ${L(356,202,18,"SALLE DES FILMS","#fff2c2",Y)}
        <g transform="translate(-36 177) rotate(-21)">
          <path d="M-1 0L175 0 202 11 175 22H0Z" fill="#c69a62" stroke="#473832"/>
          <path d="M0 0H175L168 12 175 22H0Z" fill="${c}"/>
          <path d="M2 5H172" stroke="#7186ac" stroke-width="5"/>
          <path d="M191 7L203 11 191 16Z" fill="${c}"/>
        </g>
      </g>`,thought:e?t("Her L always went through the line.","Son L traversait toujours la ligne."):t("I thought it was a scratch.","J’ai cru à une rayure."),description:e?n?t("On the splicer, the blue pencil stroke matches the long L at the start of Lucie’s signature.","Sur la colleuse, le trait de crayon bleu épouse le grand L de la signature de Lucie."):t("The long L on the leader fits the blue pencil stroke on the splicer.","Le grand L de l’amorce épouse le trait de crayon bleu sur la colleuse."):t("A strip of film leader beside a loop of blue pencil on the splicer.","Un morceau d’amorce et une boucle au crayon bleu sur la colleuse."),forward:t("Slide the leader","Glisser l’amorce"),reverse:t("Separate the lines","Écarter l’amorce")}}const qe={prize:we,atrium:xe,heel:Le,brest:He,till:ve,knots:Qe,rabbit:Ze,reverse:Ve,roller:Te,"row-g":Ae,corsage:Ie,leader:Se};function je(r){const e=r.sizes?.[r.subject]??r.entry,t=e?.width<e?.height;return qe[r.subject]({...r,...be(r),narrow:t})}const D=(r,e)=>Array.from({length:r},(t,a)=>e(a)).join(""),z=r=>[-1,1].map(r).join(""),Ce={rail:Re,shoal:Ee,bus:Ge,shower:Pe,bowls:Je,mirror:Oe,scope:De,boat:ze,queen:Fe,"sill-red":Ne,bridge:Be,deckchair:Ye};function Ue(r){const{id:e,open:t,t:a,ink:o,manuscript:s}=r,l=F=>`url(#${e(F)})`,i=[];function n(F,dt,et=780){if(!t)return"";const B="ormes-return-"+F;return i.push(`.paper-face.revealing .${B}{animation:${B} ${et}ms ease-in-out both}
      .paper-face.concealing .${B}{animation:${B} ${Math.round(et*.66)}ms ease-in-out reverse both}
      @keyframes ${B}{${dt}}`),`class="${B}"`}const c=l("print-contact"),f=l("print-grain"),d=l("print-stock"),h=l("brass"),p=l("gold"),g=r.sizes?.[r.subject]??r.entry??{},u=g.width<g.height,b=(F,dt,et,B,It=0)=>r.photo(F,dt,u?Math.min(et,B*.77):et,B,{angle:It}),{art:y,thought:k,description:H,forward:V,reverse:S}=Ce[r.subject]({...r,move:n,paint:l,shade:c,grain:f,stock:d,brass:h,gold:p,mount:b,tall:u}),E=`<stop stop-color="#58321b"/><stop offset=".13" stop-color="#c88f4a"/>
    <stop offset=".28" stop-color="#f8d58c"/><stop offset=".34" stop-color="#fff5c3"/>
    <stop offset=".43" stop-color="#e4b466"/><stop offset=".68" stop-color="#9f632c"/>
    <stop offset=".87" stop-color="#684023"/><stop offset="1" stop-color="#c7833d"/>`;return{art:`<defs>
      <linearGradient id="${e("brass")}" x2="0" y2="1">${E}</linearGradient>
      <linearGradient id="${e("gold")}">${E}</linearGradient>
    </defs>
    ${i.length?`<style>@media (prefers-reduced-motion:no-preference){${i.join(`
`)}}</style>`:""}
    <g fill="${o}" font-family="${s}" stroke-linejoin="round" stroke-linecap="round">${y}</g>`,thought:a(...k),description:a(...H),forward:a(...V),reverse:a(...S)}}function Re({open:r,mount:e,tall:t,move:a,brass:o,gold:s,shade:l,grain:i,ink:n,id:c,paint:f}){const d="M211 83L493 85 499 81 523 83 686 81 689 284 685 291 687 299 688 421 658 449 226 451 218 402Z",h=r?`<g ${a("plan","0%{opacity:0;transform:translate(24px,59px) rotate(4deg)}")}>
    <defs><pattern id="${c("squares")}" width="20" height="20" patternUnits="userSpaceOnUse" x="270" y="130">
      <path d="M0 20V0H20" fill="none" stroke="#528395" opacity=".58" stroke-width="1.25"/></pattern></defs>
    <path d="${d}" transform="translate(4 6)" opacity=".55" fill="#190c02" filter="${l}"/>
    <path d="${d}" fill="#f3edcf" fill-opacity=".92" stroke="#fff4d8"/>
    <path d="${d}" fill="${f("squares")}"/>
    <path d="${d}" fill="${i}" opacity=".28"/>
    <path d="M657 449L658 421 688 420" fill="#ddd1ad" stroke="#ac9b77"/>
    <g fill="none" stroke="${n}">
      <path d="M387 130H270V410H548M630 411V130H515" stroke-width="6"/>
      <path d="M274 136L273 407 544 405M377 132L522 132 523 125H380Z M451 125V134M632 414L626 133 518 134" stroke-width="1.4"/>
      <path d="M629 410L627 328M547 408A81 81 0 0 1 627 328" stroke-width="2"/>
      <path d="M311 149L451 151 450 349 310 350Z M309 206Q401 202 453 207L454 219 313 220Z M312 220L334 241 346 221" stroke-width="2.5"/>
      ${D(2,p=>`<path d="M${315+68*p} 156q28 4 60 0l-2 42q-27-4-55 1Z"/>`)}
      <path d="M569 155L627 151V271L571 272ZM571 152L627 271M570 272L627 151M565 153H544M565 271H544M553 149L553 275M548 157l9-10m-9 129 10-10"/>
      <path d="M270 114V96M630 116V96M263 106H362M508 106H638M264 111l11-12m348 13 12-13M257 132H235M257 410H235M245 125V218M245 330V418M240 136l11-11m-11 290 11-11" stroke-width="1.7"/>
    </g>
    <g font-size="29" text-anchor="middle" fill="#254e70">
      <text x="439" y="115">3,60 m</text><text transform="translate(255 275) rotate(-90)">2,80 m</text>
      <text transform="translate(541 209) rotate(-90)">1,20</text>
    </g>
    <g transform="rotate(-6 405 300)">
      <path d="M388 203q2 31 14 67l-10-12m10 12 3-16" transform="rotate(180 397 237)" stroke="#a0432f" fill="none" stroke-width="2.5"/>
      <text x="358" y="311" font-size="38" fill="#96372e">Brest</text>
    </g>
  </g>`:"";return{thought:r?["My heels sank into the mattress.","Mes talons s’enfonçaient dans le matelas."]:["I could just reach the rings.","J’atteignais à peine les anneaux."],forward:["Trace the roof","Calquer le toit"],reverse:["Lift the plan","Soulever le plan"],description:r?["The roof becomes a plan of the room in Brest, 3.60 by 2.80 metres. The bed faces the curtain rail. The wardrobe is 1.20 m wide.","Le toit devient le plan de la chambre à Brest, 3,60 m sur 2,80 m. Le lit fait face à la tringle. L’armoire mesure 1,20 m de large."]:["A brass curtain rail crosses the view from the tower.","Du haut du plongeoir, une tringle en laiton barre la vue."],art:`${e(46,45,708,429)}<g transform="translate(${t?76:0})">${h}</g>
      <g transform="rotate(-2 399 65)">
        <rect x="68" y="66" width="671" height="17" fill="#28190c" opacity=".72" filter="${l}"/>
        <rect x="61" y="56" width="679" height="16" rx="6" fill="${o}" stroke="#6c3e1e"/>
        ${z(p=>`<g transform="translate(${400+p*334} 64) scale(${p} 1)">
          <path d="M-5-13H5L10-8Q30-19 42 0Q30 19 10 8L5 13H-5Z" fill="${o}" stroke="#754a28"/>
          <path d="M0-12V12M7-9V9M13-7V7" stroke="#724623"/>
          ${[24,50,73,91,177].map((g,u)=>`<g transform="translate(${-g} 3) rotate(${u*6-18})">
            <ellipse rx="9" ry="20" fill="none" stroke="#462f20" stroke-width="6"/>
            <ellipse rx="9" ry="20" fill="none" stroke="${s}" stroke-width="4.3"/>
            <rect x="-4" y="21" width="8" height="10" rx="1" fill="${s}"/></g>`).join("")}
        </g>`)}
      </g>`}}const ot="M-207 -23L-84 6 0 25 86 5 207-23 125 64-122 64Z",X="M-100 7L-4-123 99 5 0 26Z",gt="M-4-122L0 25 125 64M0 25L-122 64";function Ee({open:r,photo:e,move:t,shade:a,id:o,paint:s}){const l=n=>{const c=t(`fish-${n<0?"up":"down"}`,"from{transform:translateY(var(--return-rise))}to{transform:none}",1070);return D(10,f=>{const d=67+71*f,h=(d-(n<0?387:455))/357,p=n*Math.round(112-89*h*h);return`<g transform="translate(${d} ${260+(r?p:0)})"><g ${c} style="--return-rise:${-p}px">
        ${D(4,g=>{const u=g%2*33+Math.round(7*Math.cos(f*3+g*11)),b=n*(16+g*25)+7*Math.sin(f*1.6+g*17),y=11*Math.cos(f*1.6+g)*n,k=.62+.17*Math.sin(f*3.4+g)+.12*(3-g);return`<use href="#${o("fish")}" transform="translate(${u} ${b.toFixed(1)}) rotate(${y.toFixed(1)}) scale(${k.toFixed(2)})" opacity="${1-g*.16}"/>`})}
      </g></g>`})},i=r?`<g transform="translate(400 274) rotate(10)">
    <g ${t("wake","0%,31%{opacity:0;transform:translate(-23px,-10px) rotate(-8deg)}",1280)}>
      <path d="${ot}${X}" fill="#bff6ee" fill-opacity=".09" stroke="#052739" stroke-width="9" filter="${a}"/>
      <path d="${ot}${X}" fill="#c6ffef" fill-opacity=".08" stroke="#fffadd" stroke-width="3.3"/>
      <path d="${gt}" stroke="#c6fff7" stroke-width="2.1" fill="none"/>
      <path d="M-145 60L-184 13M-211-27L-65 6M-4-119L96 9M-73 68H91" stroke="#c6ffe9" stroke-width="1.3" fill="none"/>
    </g></g>`:"";return{thought:r?["I folded one side too far.","J’avais trop plié d’un côté."]:["They all turn at once.","Ils virent tous ensemble."],forward:["Part the shoal","Écarter le banc"],reverse:["Let them pass","Les laisser passer"],description:r?["The shoal parts around a paper boat traced in light. It leans to the right.","Le banc s’ouvre sur le contour lumineux d’un bateau en papier. Il penche à droite."]:["Silver fish swim between the two surfaces.","Des poissons argentés nagent entre deux surfaces."],art:`${e(38,39,724,442,{fit:"slice"})}
      <defs>
        <clipPath id="${o("water")}"><rect x="48" y="49" width="704" height="422"/></clipPath>
        <linearGradient id="${o("scales")}" x2="0" y2="1">
          <stop stop-color="#104252"/><stop offset=".37" stop-color="#79b5b2"/><stop offset=".48" stop-color="#ffeeba"/>
          <stop offset=".74" stop-color="#60989b"/><stop offset="1" stop-color="#153747"/>
        </linearGradient>
        <radialGradient id="${o("deep")}"><stop stop-color="#063248" stop-opacity=".68"/>
          <stop offset=".68" stop-color="#04445b" stop-opacity=".31"/><stop offset="1" stop-color="#92e2d4" stop-opacity=".24"/></radialGradient>
        <g id="${o("fish")}">
          <path d="M-17 0L-29-8-26 0-30 8-17 2Q3 13 25 0Q15-9 4-8L-5-11-3-7Z" stroke="#1b4959" stroke-width=".75" fill="${s("scales")}"/>
          <path d="M-14 .5Q2-2 17 0" fill="none" stroke="#f1ffe2"/>
          <circle cx="17" cy="-1" r="1.8" fill="#183443" stroke="#ffeeca" stroke-width=".6"/>
        </g>
      </defs>
      <g clip-path="${s("water")}">
        <rect x="48" y="49" width="704" height="422" fill="${s("deep")}"/>
        <path d="M88 49H137L465 470H343ZM152 49H160L481 470H472ZM317 49H452L537 470H464Z" fill="#d2fff5" opacity=".09"/>
        ${z(l)}${i}
      </g>`}}function Ge({open:r,photo:e,move:t,id:a,paint:o,grain:s,shade:l,ink:i,manuscript:n,t:c,knowsLucie:f}){const d=(p,g)=>`<linearGradient id="${a(p)}" x2="0" y2="1">
    ${g.map((u,b)=>`<stop offset="${[0,.21,.36,.78,1][b]}" stop-color="${u}"/>`).join("")}</linearGradient>`,h=`<g transform="rotate(-7 400 346)">
    <rect x="34" y="350" width="732" height="21" opacity=".48" fill="#221711" filter="${l}"/>
    <path d="M34 346H766" stroke="#776244" stroke-width="13"/>
    <path d="M34 344H766" stroke="#e6c496" stroke-width="7" stroke-dasharray="3 5"/>
    ${D(7,p=>`<g transform="translate(${p*104+88} 346)">
      <rect x="-45" y="-25" width="94" height="69" rx="18" fill="#1e1108" opacity=".58" filter="${l}"/>
      <rect x="-45" y="-34" width="90" height="68" rx="17" fill="${o(p%2?"red":"white")}" stroke="#653729"/>
      <rect x="-7" y="-36" width="14" height="72" rx="3" fill="${o(p%2?"red":"white")}" stroke="#452921" stroke-opacity=".58"/>
      <path d="M-34-21L-14-23M15-23L31-22M-6-29V11" stroke="#fff9ce" stroke-width="2" opacity=".52"/>
      <path d="M37-26Q48-2 35 28" stroke="#33180c" fill="none" opacity=".66"/>
    </g>`)}
  </g>`;return{thought:r?[(f?"Lucie":"She")+" did the driver’s voice.",(f?"Lucie":"Elle")+" imitait la voix du chauffeur."]:["I held on to her shoulders.","Je m’accrochais à ses épaules."],forward:["Unroll the stripe","Dérouler la bande"],reverse:["Wind it back","La rembobiner"],description:r?f?["A child’s bus ticket unrolls from the red stripe. Lucie signed it and called the last stop, the deep end.","Un ticket de bus au tarif enfant, signé Lucie, se déroule de la bande rouge. Elle annonce le terminus, le grand bain."]:["A child’s bus ticket unrolls from the red stripe. A long L marks the last stop, the deep end.","Un ticket de bus au tarif enfant se déroule de la bande rouge. Un grand L marque le terminus, le grand bain."]:["A strip of paper wraps around a red float on the lane rope.","Une bande de papier entoure un flotteur rouge de la ligne d’eau."],art:`${e(45,46,710,428,{angle:1})}
      <defs>${d("red",["#7e2214","#ef7856","#c84426","#972c19","#57190d"])}
        ${d("white",["#b09a76","#fff5d5","#e6d5aa","#c3a778","#876741"])}
      </defs>${h}
      <g transform="translate(400 346) rotate(-7)">
        <path d="M-23-33H23V33H-23Z" fill="${o("red")}" stroke="#772019"/>
        <path d="M-20-32V32M19-32V32" stroke="#f7be76" stroke-dasharray="4 3"/>
        <path d="M-16-18H14M-16-14H14M-16 0H14" stroke="#682017" stroke-width="1.5"/>
        ${r?`<g ${t("stripe","from{opacity:.12;transform:scale(.078,.27) translateY(122px)}65%{transform:scale(1.02,1.04)}",940)}>
          <rect x="-268" y="-193" width="551" height="221" rx="3" fill="#1a1109" opacity=".67" filter="${l}"/>
          <path d="M-276-203H276V17H-276Z" stroke="#fba66f" fill="#e99c71"/>
          ${z(p=>`<path d="M${p*276}-202V16" stroke="#583127" stroke-width="6" stroke-dasharray="1 9"/>`)}
          <rect x="-260" y="-187" width="520" height="188" fill="none" stroke="#873323" stroke-width="2"/>
          <g font-family="monospace" fill="${i}">
            <path d="M-163-201V15M178-201V15" stroke="#8c3324" stroke-width="2.7" stroke-dasharray="3 7"/>
            <text x="0" y="-152" text-anchor="middle" font-size="24" letter-spacing="3">BUS · ${c("CHILD","ENFANT")}</text>
            <text x="0" y="-77" text-anchor="middle" font-family="${n}" font-size="56" fill="#1b344c">${c("Deep End","Grand Bain")}</text>
            <text x="-57" y="-18" text-anchor="middle" font-size="23" letter-spacing="2">TERMINUS</text>
            ${f?Zt(66,-16,.54,"#24466c"):`<path d="${kt}" transform="translate(72 -16) scale(.54)" fill="none" stroke="#24466c" stroke-width="3.6"/>`}
            <text transform="translate(229 -94) rotate(-90)" text-anchor="middle" font-size="25">Nº 057143</text>
            <g transform="translate(-211 -115)">
              <rect x="-31" y="-44" width="62" height="70" rx="9" fill="${i}"/>
              <path d="M-25-30H25V1H-25ZM-17-40H17V-35H-17Z" fill="#efa875"/>
              ${z(p=>`<circle cx="${p*20}" cy="14" r="6" fill="#efa875"/><rect x="${p*20-6}" y="22" width="12" height="14" rx="3"/>`)}
              <circle cy="70" r="15" fill="#392f23" stroke="#ffe0a6" stroke-width="2"/>
            </g>
          </g>
          <path d="M-142-134H154M-142-54H154" stroke="#873323" stroke-width="2"/>
          <path d="M-276-203H276V17H-276Z" fill="${s}" opacity=".28"/>
        </g>`:""}
      </g>`}}function Tt({id:r,paint:e,grain:t,open:a,move:o},s,l=!1){const n=o(l?"silver":"route",l?"0%,19%{stroke-dashoffset:1;opacity:0}50%{stroke-dashoffset:.48;opacity:.62}100%{stroke-dashoffset:0;opacity:1}":"from{stroke-dashoffset:1}to{stroke-dashoffset:0}",l?810:1280);return`<defs>
    <linearGradient id="${r("haze")}" x2=".28" y2="1">
      <stop stop-color="#ecf1dc" stop-opacity=".91"/><stop offset=".68" stop-color="#c1d9d3" stop-opacity=".69"/>
      <stop offset="1" stop-color="#a1c9c1" stop-opacity=".27"/>
    </linearGradient>
    ${a?`<mask id="${r("clear")}" maskUnits="userSpaceOnUse" x="0" y="0" width="800" height="520">
      <rect width="800" height="520" fill="white"/>
      <path d="${s}" fill="none" stroke="black" stroke-width="${l?57:19}" pathLength="1" stroke-dasharray="1" ${n}/>
    </mask>`:""}
    <pattern id="${r("drops")}" patternUnits="userSpaceOnUse" width="143" height="129">
      ${D(19,c=>`<g transform="translate(${(17+61*c)%139} ${(43*c*c+7*c)%129}) scale(${[.75,.28,.46,.88,.22,.52][c%6]})">
        <path d="M0-9Q6 1 4 4Q1 8-4 4Q-7-1 0-9Z" fill="#699999" fill-opacity=".51" stroke="#607e7d"/>
        <path d="M-2-2L-2 0M-1 4L2 3" stroke="#fcffeb" stroke-width="2"/></g>`)}
    </pattern>
  </defs>
  <g ${a?`mask="${e("clear")}"`:""}>
    <rect width="800" height="520" fill="${e("haze")}"/>
    <rect width="800" height="520" fill="${t}" opacity=".21"/>
    <rect width="800" height="520" fill="${e("drops")}" opacity=".62"/>
    <path d="M168 0L45 520H105L249 0ZM299 0L151 520H164L316 0Z" fill="#ffffea" opacity=".17"/>
  </g>`}function Pe(r){const{open:e,id:t,photo:a,move:o,paint:s,brass:l,gold:i}=r,n="M246 335Q293 354 347 303L346 239Q346 210 373 216L476 223Q498 224 501 196L500 130Q502 107 525 108L608 113Q633 112 631 134L623 259Q620 270 638 270L682 271",c="M248 252L293 288 282 287 280 332 207 326 207 284 194 287ZM230 329L231 305 249 305 250 331 M638 307q22 15 38 1q14 15 36 2m-74 17q22 15 38 1q14 15 36 2M678 299Q678 273 689 284M658 300Q658 274 670 282M659 291H677M659 299H677",f=`<g transform="translate(144 123)">
    ${D(11,h=>`<path d="M${h*8-40} 0q${(h-5)*10} 148 ${(h-5)*16} 321"
      stroke="${h%2?"#effded":"#88bec5"}" stroke-width="${1+h%3}" stroke-dasharray="${[11,32,14,47][h%4]} 8 21 3" fill="none" opacity=".85"/>`)}
    <path d="M-9-66H9V-35H-9Z" fill="${i}"/>
    <path d="M-52 0Q-48-26-12-30V-38H12V-30Q48-26 52 0Z" stroke="#614321" fill="${i}"/>
    <rect x="-57" y="-6" width="114" height="12" rx="5" fill="${l}" stroke="#734725"/>
    <ellipse rx="53" ry="5" cy="6" fill="#463722" stroke="#e9b65b"/>
    <path d="M-44 7H44" stroke="#eed699" stroke-width="3" stroke-dasharray="1 7"/>
  </g>`,d=e?`<g fill="none">
    <path d="${n}" stroke="#285258" opacity=".73" stroke-width="9" pathLength="1" stroke-dasharray="1"
      ${o("bus-line","from{stroke-dashoffset:1}to{stroke-dashoffset:0}",1280)}/>
    <g ${o("bus-stops","0%,56%{opacity:0}",1420)}>
      <path d="${c}" stroke-width="8" stroke="#f8fff3" opacity=".69"/>
      <path d="${c}" stroke-width="5.6" stroke="#335e5e"/>
      ${[[247,336],[345,268],[500,190],[628,186],[684,271]].map(([h,p])=>`<circle cx="${h}" cy="${p}" r="11" stroke="#2b5354" fill="#e1f4dd" stroke-width="5"/>`).join("")}
      <g transform="translate(425 208) rotate(4)" stroke="#264e52" stroke-width="5">
        <path d="M-50-13L-52-54-43-64 21-60Q41-58 45-36L48-14Z" fill="#c6dfd8"/>
        <path d="M-50-30L42-29M-29-58L-27-30M-3-60V-31M19-55V-32"/>
        <circle cx="-29" cy="-12" r="10" fill="#e3efe3"/><circle cx="27" cy="-12" r="11" fill="#dceae0"/>
      </g>
    </g>
  </g>`:"";return{thought:e?["I always rang the bell too soon.","Je sonnais toujours trop tôt."]:["My finger remembers the turns.","Mon doigt connaît les virages."],forward:["Follow the trail","Suivre la trace"],reverse:["Mist the glass","Embuer la vitre"],description:e?["A child traced a bus route on the wet glass. Five stops from the house to the pool.","Un enfant a tracé un trajet de bus sur la vitre mouillée. Cinq arrêts de la maison à la piscine."]:["One shower runs behind a pane of steamed glass.","Une douche coule derrière une vitre couverte de buée."],art:`${a(45,43,710,434,{fit:"slice"})}
      <defs><clipPath id="${t("pane")}"><rect x="55" y="53" width="690" height="414"/></clipPath></defs>
      <g clip-path="${s("pane")}">
        <rect x="55" y="53" width="690" height="414" fill="#022d34" opacity=".35"/>
        ${f}
        <g opacity=".87">${Tt(r,n)}</g>
        <g opacity=".48">${f}</g>
        ${d}
        <path d="M56 52H743V465" stroke="#e9ffef" opacity=".77" stroke-width="3" fill="none"/>
      </g>`}}function Je({open:r,move:e,id:t,paint:a,photo:o,gold:s,brass:l,shade:i}){const n=`<g id="${t("basin")}">
    <ellipse cy="76" rx="91" ry="15" fill="#190c02" opacity=".69" filter="${i}"/>
    <rect x="-68" y="58" width="136" height="23" rx="8" stroke="#5d2f16" fill="${l}"/>
    <path d="M-106 0C-104 112 104 112 106 0" fill="${s}" stroke="#56270e" stroke-width="2"/>
    ${D(13,d=>`<path d="M${15*(d-6)} 9Q${14*(d-6)} 56 ${9*(d-6)} 71" stroke="${d%2?"#763316":"#ffce87"}"
      stroke-width="3" opacity=".54" fill="none"/>`)}
    <ellipse rx="109" ry="34" fill="${l}" stroke="#f8cd85" stroke-width="2"/>
    <ellipse rx="99" ry="29" fill="#613514" stroke="#864925" stroke-width="2"/>
    <ellipse cy="4" rx="96" ry="23" fill="${a("jade")}" stroke="#bce8c9" stroke-width="1.5"/>
    <path d="M-83 8Q-84-5-51-9M19 20Q62 17 75 13M79 9L86 6M-32-12L-11-12" fill="none" stroke="#f4fbd9" stroke-width="3"/>
    <path d="M-88 22Q0 49 88 22" stroke="#ffffd2" fill="none" stroke-width="2"/>
  </g>`,c=r?`<g ${e("drop","0%,75%{opacity:0;transform:translateY(-28px)}",1370)}>
    <path d="M581 317Q559 350 581 352Q601 350 581 317" fill="${a("jade")}" stroke="#c7ffff" stroke-width="2"/>
    <path d="M577 336L575 342" stroke="#ffffda" stroke-width="3"/>
    <ellipse cx="581" cy="364" rx="37" ry="7" stroke="#e2ffdd" fill="none" stroke-width="2"/>
  </g>`:"",f=e("spoon","0%{transform:translateX(-362px)}42%{transform:translate(-208px,-86px) rotate(-5deg)}80%{transform:translate(1px,-13px)}",1280);return{thought:r?["How are they both still full?","Encore pleins, tous les deux ?"]:["I filled them to the brim.","Je les ai remplis à ras bord."],forward:["Pass the spoon","Passer la cuillère"],reverse:["Bring it back","La rapporter"],description:r?["A spoonful has crossed from left to right. Both rows of copper bowls are still full to the brim.","Une cuillerée est passée de gauche à droite. Les deux rangées de bols en cuivre restent pleines à ras bord."]:["A spoon dips above a copper bowl. The water reaches the rim.","Une cuillère se penche au-dessus d’un bol en cuivre. L’eau arrive au bord."],art:`${o(51,42,698,437)}
      <defs>
        <linearGradient id="${t("jade")}" x2=".18" y2="1">
          <stop stop-color="#103c46"/><stop offset=".47" stop-color="#227575"/><stop offset="1" stop-color="#9adac6"/>
        </linearGradient>${n}
      </defs>
      ${z(d=>[[85,107,.41],[128,152,.54],[181,212,.73],[210,364,1]].map(([h,p,g])=>`<use href="#${t("basin")}" transform="translate(${400+d*h} ${p}) scale(${g})"/>`).join(""))}
      ${c}
      <g transform="translate(${r?581:219} 287)"><g ${f}>
        <path d="M-47-10Q-74-11-93-24L-178-77Q-195-84-186-95Q-177-106-161-92L-83-33Q-54-16-43-18Z"
          stroke="#733f21" fill="${s}" stroke-width="2"/>
        <path d="M-175-89L-85-27" stroke="#f7d58d" stroke-width="3.5"/>
        <path d="M-55-11Q-39 41 37 15Q52 10 54-8" stroke="#603719" stroke-width="2" fill="${l}"/>
        <ellipse rx="56" ry="15" cy="-10" fill="${s}" stroke="#ffe0a6" stroke-width="2"/>
        <ellipse rx="49" ry="12" cy="-10" fill="${a("jade")}" stroke="#fffadb"/>
        <path d="M-40-8Q-31-16-16-16M27-4L38-7" stroke-width="2.8" stroke="#ffffef" fill="none"/>
      </g></g>`}}function Oe(r){const{open:e,move:t,photo:a,id:o,paint:s,grain:l,gold:i,brass:n}=r,c="M211 50H589L650 111V409L589 470H211L150 409V111Z",f="M407 125C257 156 272 360 425 393",d=e?`<g ${t("nick","0%,26%{opacity:0}65%{opacity:1}",1050)}>
    <path d="M413 115C346 122 281 186 293 278C302 346 358 397 434 403C386 387 349 349 335 292L320 280L334 270C323 197 370 135 413 115Z"
      fill="#0e303e" fill-opacity=".72"/>
    <path d="M408 118Q294 151 294 253M296 284Q314 392 429 400" stroke-width="3" stroke="#fdfadc" fill="none"/>
    <path d="M385 136Q318 195 334 270L320 280L335 292Q348 348 415 393" stroke="#f5c27e" stroke-width="4" fill="none"/>
    <path d="M293 268L317 280 296 292Z" fill="#cee0d5"/>
    <path d="M428 392Q410 424 428 424Q443 423 428 392Z" fill="#b9e8e4" stroke="#497b85" stroke-width="1.5"/>
    <path d="M425 409l-1 6" stroke="#fcffdf" stroke-width="3"/>
  </g>`:"";return{thought:e?["You waited for the click.","Tu as attendu le déclic."]:["I keep my finger still.","Je ne bouge pas le doigt."],forward:["Press the shutter","Déclencher"],reverse:["Let go","Relâcher"],description:e?["With the press of the shutter, a crescent clears in the mist. A nick breaks its amber edge.","Au déclenchement, un croissant se dessine dans la buée. Une encoche interrompt le trait ambré."]:["A cloud of steam lies still on the cabin mirror.","La buée reste immobile sur le miroir de la cabine."],art:`${a(49,44,702,432,{angle:-2,fit:"slice"})}
      <defs>
        <clipPath id="${o("glass")}"><path d="${c}"/></clipPath>
        <linearGradient id="${o("opal")}">
          <stop stop-color="#b58a54"/><stop offset=".28" stop-color="#fff5ca"/>
          <stop offset=".73" stop-color="#ffffdf"/><stop offset="1" stop-color="#a3794c"/>
        </linearGradient>
      </defs>
      <g clip-path="${s("glass")}">
        <path d="${c}" fill="#28494e" opacity=".48"/>
        ${Tt(r,f,!0)}${d}
      </g>
      <g fill="none">
        <path d="${c}" stroke="#3b241b" stroke-width="39"/>
        <path d="${c}" stroke="${n}" stroke-width="27"/>
        <path d="${c}" stroke="#572d17" stroke-width="18"/>
        <path d="${c}" stroke="${i}" stroke-width="8"/>
        <path d="${c}" stroke="${l}" stroke-width="35" opacity=".34"/>
        <path d="M222 79H578L622 123V397L578 441H222L178 397V123Z" stroke="#885522" stroke-width="1.5"/>
      </g>
      ${z(h=>`<g transform="translate(${400+h*283} 260)">
        <rect x="-20" y="-141" width="40" height="282" rx="8" fill="${i}" stroke="#442817" stroke-width="3"/>
        <rect x="-17" y="-115" width="34" height="230" rx="7" fill="${s("opal")}"/>
        ${z(p=>`<rect x="-23" y="${p*118-6}" width="46" height="12" rx="4" fill="${n}" stroke="#57351b"/>`)}
      </g>`)}`}}const ft=`<g stroke="#224f83" fill="none">
  <path d="M-65-43Q-20-45 60-40" stroke-width="3.5"/>
  <path d="M-60-45Q-23-44 61-42M-46-39L-31-40M19-40L41-38" stroke-width="1.25" opacity=".73"/>
  <path d="M20-52L17-35M27-49L24-37" stroke-width="2.6"/>
</g>`;function De({open:r,move:e,photo:t,mount:a,id:o,paint:s,stock:l,grain:i,shade:n,brass:c}){const f=r?`<g ${e("sail","from{opacity:0;transform:translate(56px,106px) rotate(29deg)}",990)}>
    <path d="${X}" fill="#1d1610" opacity=".65" transform="translate(2 5)" filter="${n}"/>
    <path d="${X}" fill="${l}" stroke="#fcfadd" stroke-width="2"/>
    <path d="M-4-123L0 25 99 5Z" fill="#997b43" opacity=".25"/>
    <path d="${X}" fill="${i}" opacity=".28"/>
    <path d="M-4-121L0 25" stroke="#fffce1" stroke-width="2"/>
    ${ft}
  </g>`:"";return{thought:r?["You marked the fold for me.","Tu m’avais marqué le pli."]:["Two little strokes across it.","Deux petites barres en travers."],forward:["Fit the sail","Ajuster la voile"],reverse:["Lift the sail","Retirer la voile"],description:r?["A folded paper sail fits the pencil line exactly, including two short strokes across it.","Le trait de crayon épouse la voile en papier, jusqu’aux deux petites barres qui le traversent."]:["A blue pencil line crosses the curved horizon in the eyepiece.","Dans l’oculaire, un trait de crayon bleu suit la courbe de l’horizon."],art:`${a(46,45,696,427,2.5)}
      <defs>
        <clipPath id="${o("lens")}"><circle r="176"/></clipPath>
        <radialGradient id="${o("cast")}"><stop stop-color="#f8f2d6" stop-opacity=".85"/>
          <stop offset=".68" stop-color="#d1eeef" stop-opacity=".5"/><stop offset="1" stop-color="#0b3346" stop-opacity=".82"/></radialGradient>
      </defs>
      <g transform="translate(517 260)">
        <circle cy="6" r="235" fill="#14100b" opacity=".77" filter="${n}"/>
        <circle r="232" fill="${c}" stroke="#85542e" stroke-width="3"/>
        <circle r="220" fill="none" stroke="#73492c" stroke-width="8" stroke-dasharray="2 3"/>
        <circle r="213" fill="#102835" stroke="#422b1c" stroke-width="5"/>
        <circle r="204" fill="none" stroke="#c5a571" opacity=".8"/>
        ${D(72,d=>`<path d="M0-202V${d%6?-193:-185}" transform="rotate(${d*5})" stroke="#f4d492" stroke-width="${d%6?1:3.2}"/>`)}
        <circle r="179" fill="#bfe2dd" stroke="${c}" stroke-width="7"/>
        <g clip-path="${s("lens")}">
          ${t(-176,-176,352,352,{fit:"slice",frame:0})}
          <circle r="176" fill="${s("cast")}"/>
          <g transform="translate(0 40) scale(1.37)">
            <path d="M-181-22Q-29-62 181-24V131H-181Z" fill="#22596b" fill-opacity=".63" stroke="#fff4cc" stroke-width="6"/>
            <path d="M-73-41Q-17-44 66-40" fill="none" stroke="#e9f8ed" stroke-width="10"/>
            ${ft}${f}
          </g>
          <path d="M-177 0h46M131 0h46M0-177v36M0 141v36" stroke="#152832" stroke-width="3"/>
          <path d="M-143-70A159 159 0 0 1-44-153" stroke="#fffce3" stroke-width="6" opacity=".59" fill="none"/>
          <path d="M-150-67A164 164 0 0 1-87-139" stroke="#fffce3" opacity=".77" fill="none"/>
        </g>
      </g>`}}function ze({open:r,mount:e,tall:t,move:a,stock:o,grain:s,shade:l,id:i,paint:n}){const c="M-301-168L-37-171 1-166 300-169 301 161 284 169 4 168-4 171-299 169Z",f=`<pattern id="${i("ruled")}" x="0" y="0" width="14" height="29" patternUnits="userSpaceOnUse">
    <path d="M0 1H14" stroke="#295685" opacity=".31"/></pattern>`,d=r?`<g transform="translate(405 302) rotate(-5)">
    <g ${a("keel",`0%,29%{opacity:0;transform:translateY(12px) scale(.93,.02)}
        41%{opacity:1;transform:translateY(5px) scale(.94,.065)}
        77%{transform:scale(1,.94) skewX(-2deg)}`,1160)}>
      <path d="${c}" fill="#2f2111" opacity=".68" filter="${l}" transform="translate(3 5)"/>
      <path d="${c}" fill="${o}" stroke="#f8eaca" stroke-width="2"/>
      <path d="M-301-168L2 0 0-167ZM-2 0L301 161V0ZM-299 1L-299 168 1 1Z" fill="#b7a277" opacity=".29"/>
      <path d="${c}" fill="${n("ruled")}"/>
      <path d="M-239-167V169" stroke="#b65c51" opacity=".64"/>
      <path d="M0-166V167M-295-166L293 165M-298 166L298-167M-297 2L298 0" fill="none" stroke="#967651" opacity=".69" stroke-width="2"/>
      <path d="M3-164V165M-296-164L290 168M-292 166L295-166M-297 5L298 3" fill="none" stroke="#fffde7" stroke-width="2.5"/>
      <g font-size="46" fill="#24466c" text-anchor="middle" transform="rotate(-1)">
        <text y="-15">Cinéma Le Sémaphore</text>
        <text y="53" font-size="37">8, rue des Goélands</text>
        <text x="89" y="112" font-size="47">29200 Brest</text>
      </g>
      <g transform="translate(-59 -85) rotate(-29)">${ft}</g>
      <path d="${c}" fill="${s}" opacity=".22"/>
    </g>
  </g>`:"",h=`<g transform="translate(401 363) rotate(-6) scale(1.31)">
    <g opacity="${r?0:1}" ${a("hull",`0%,18%{opacity:1;transform:none}
      37%{opacity:.98;transform:translateY(-45px) scale(1.03,.12)}
      43%,100%{opacity:0;transform:translateY(-45px) scale(1.03,.02)}`,1160)}>
      <path d="M-152 63L135 55 210 66 64 79-172 70Z" fill="#211109" opacity=".75" filter="${l}"/>
      <path d="M-207-23L-41-14 207-23 0 25Z" fill="#927a5b"/>
      <path d="${X}" fill="${o}" stroke="#f6e5c4" stroke-width="1.25"/>
      <path d="M-4-123L99 5 0 26Z" fill="#baa57a" opacity=".41"/>
      <path d="${X}" fill="${n("ruled")}"/>
      ${ft}
      <path d="${ot}" fill="${o}" stroke="#f7eac8" stroke-width="1.3"/>
      <path d="M-122 64L0 25 125 64Z" fill="#846541" opacity=".31"/>
      <path d="${ot}" fill="${n("ruled")}"/>
      <path d="${X}${ot}" fill="${s}" opacity=".24"/>
      <path d="${gt}" stroke="#bb9e7a" fill="none"/>
      <path d="${gt}" transform="translate(-1 -1)" stroke="#fff8d8" fill="none"/>
    </g>
  </g>`;return{thought:r?["We forgot the stamp.","On avait oublié le timbre."]:["I tore that page out in class.","J’ai arraché cette page en classe."],forward:["Unfold the boat","Déplier le bateau"],reverse:["Fold the boat","Replier le bateau"],description:r?["On the crease of the keel, the address of the cinema. Le Sémaphore, 8 rue des Goélands, 29200 Brest.","Le long du pli de la quille, l’adresse du cinéma Le Sémaphore, 8 rue des Goélands, 29200 Brest."]:["A paper boat on the desk. A blue pencil line crosses the sail.","Sur le bureau, un bateau en papier. Un trait de crayon bleu traverse sa voile."],art:`${e(48,40,704,430,2)}<defs>${f}</defs>
      <g transform="${t?"translate(146 34) scale(.86)":"translate(0)"}">${d}${h}</g>`}}function Fe({open:r,move:e,id:t,paint:a,grain:o,stock:s,mount:l,t:i,shade:n,ink:c,identified:f}){const h=`<path id="${t("name")}" d="${f?St:"M2 57C-3 72 16 70 23 48L35 11C40-1 48 6 46 20L40 58 70 11C79-2 84 7 79 19L65 56Q61 75 82 57M93 60l2-3"}" stroke="#25486c" stroke-width="4.3" fill="none"/>
    <clipPath id="${t("first-name")}"><rect x="-8" y="-6" width="211" height="113"/></clipPath>`,p=`<pattern id="${t("board")}" width="88" height="88" patternUnits="userSpaceOnUse">
    <path d="M0 0H88V88H0" fill="#e1cba0"/><path d="M44 0H88V44H0V88H44Z" fill="#70432c"/>
  </pattern>`,g=`<g transform="translate(${r?173:298} 386)">
    <g ${e("queen","0%{transform:translateX(125px)}50%{transform:translate(59px,-62px) rotate(7deg)}",990)}>
      <ellipse cx="9" cy="5" rx="76" ry="14" opacity=".65" fill="#170e06" filter="${n}"/>
      <g fill="${a("ivory")}" stroke="#6b4c32" stroke-width="1.8">
        <path d="M-63-7Q-66-21-46-27Q-47-42-34-47Q-13-83-19-144H19Q13-83 34-47Q47-42 46-27Q66-21 63-7Q43 10 0 7Q-41 10-63-7Z"/>
        <ellipse rx="39" ry="11" cy="-146"/>
        <path d="M-22-149L-45-215-18-188 0-232 18-188 45-215 22-149Z"/>
        <circle cy="-232" r="13"/>
        ${z(y=>`<circle cx="${y*45}" cy="-216" r="8"/>`)}
        ${[[-171,33],[-158,30],[-132,29],[-49,39],[-32,51],[-10,67]].map(([y,k])=>`<rect x="${-k}" y="${y}" width="${2*k}" height="9" rx="4.5"/>`).join("")}
      </g>
      <path d="M-15-124Q-13-80-25-57M-28-190L-21-174M-56-15L-47-22" fill="none" stroke="#fff9d8" stroke-width="4"/>
    </g>
  </g>`,u="M271 220L715 224 716 447 270 448Z",b=r?`<g ${e("letter","0%,31%{opacity:0;transform:translate(19px,113px) rotate(3deg)}",1070)}>
    <g transform="rotate(5 533 218)">
      <path d="M321 76L715 72 713 309 324 308Z" fill="#100b04" opacity=".65" filter="${n}"/>
      <path d="M317 69L710 66 711 296 319 300Z" fill="${s}"/>
      <path d="M335 136H687M335 184H687M335 232H687" stroke="#8fa9ae" stroke-width="1.5" opacity=".59"/>
      <text x="346" y="130" font-size="37" fill="#25486c">${i("Save me a seat.","Garde-moi une place.")}</text>
      <path d="${vt}" transform="translate(411 148) rotate(-5) scale(.59)" stroke="#335878" stroke-width="3.1" fill="none"/>
      <g transform="translate(530 144) scale(.74)" clip-path="${a("first-name")}"><use href="#${t("name")}"/></g>
      <path d="M518 202Q644 200 686 185" stroke="#59768e" stroke-width="1.7" fill="none"/>
      <path d="M317 69L710 66 711 296 319 300Z" fill="${o}" opacity=".21"/>
    </g>
  </g>`:"";return{thought:r?["That loop in the M is mine.","Cette boucle du M, c’est la mienne."]:["She took my queen.","Elle m’a pris ma reine."],forward:["Lift the queen","Soulever la reine"],reverse:["Put her back","La reposer"],description:r?f?["The envelope is addressed to Marie Vignal. Inside, “Save me a seat.” Marie’s signature has the same looping M beside her heron.","L’enveloppe est adressée à Marie Vignal. À l’intérieur, « Garde-moi une place. » Près du héron, le M de sa signature a la même boucle."]:["The same looping M on the envelope and beside the heron. Inside, “Save me a seat.”","Le même M bouclé sur l’enveloppe et près du héron. À l’intérieur, « Garde-moi une place. »"]:["An ivory queen off the chessboard holds down the corner of an envelope.","Une reine en ivoire, hors de l’échiquier, retient le coin d’une enveloppe."],art:`<defs>${p}${r?h:""}
      <linearGradient id="${t("ivory")}"><stop stop-color="#a3835a"/><stop offset=".22" stop-color="#fff5d5"/>
        <stop offset=".56" stop-color="#ebd9b1"/><stop offset=".86" stop-color="#ae926c"/><stop offset="1" stop-color="#e4cca4"/></linearGradient>
      </defs>
      ${l(54,44,679,427,2)}
      <g transform="rotate(-6 196 326)">
        <rect x="57" y="272" width="216" height="183" fill="${a("board")}" stroke="#523524" stroke-width="14"/>
        <rect x="57" y="272" width="216" height="183" fill="${o}" opacity=".23"/>
      </g>${b}
      <g transform="rotate(-4 520 331)">
        <g style="transform-origin:495px 334px" ${e("flip","0%,21%{transform:none}46%{transform:scaleY(.03) rotate(-3deg)}76%,100%{transform:none}",1070)}>
          <path d="${u}" fill="#190c02" opacity=".63" transform="translate(4 7)" filter="${n}"/>
          <path d="${u}" fill="${s}" stroke="#bfab82" stroke-width="1.5"/>
          ${r?`<g ${e("letter-ink","0%,45%{opacity:0}46%,100%{opacity:1}",1070)}>
            <path d="M281 233L698 236M700 240L701 427M694 433L283 432M281 423L281 241" stroke="#9e543e" stroke-dasharray="14 14" stroke-width="5"/>
            <path d="M280 233L697 236M700 240L701 427M694 433L283 432M281 423L281 241" stroke="${c}" stroke-dasharray="10 18" stroke-dashoffset="12" stroke-width="4"/>
            <use href="#${t("name")}" transform="translate(${f?322:444} 287) scale(.85)"/>
            <path d="M338 378Q488 384 658 372" stroke="#506886" fill="none" stroke-width="1.9"/>
          </g>`:""}
          <g opacity="${r?0:1}" ${e("flap","0%,45%{opacity:1}46%,100%{opacity:0}",1070)}>
            <path d="M272 448L500 291 715 447M271 220L486 353Q497 361 513 350L715 224" fill="none" stroke="#ae966b" stroke-width="2.4"/>
            <path d="M271 220L486 353Q497 361 513 350L715 224Z" fill="#ebdcb9" stroke="#fff9db" stroke-width="2"/>
          </g>
          <path d="${u}" fill="${o}" opacity=".25"/>
        </g>
      </g>${g}`}}function Ne({open:r,move:e,mount:t,id:a,paint:o,brass:s,gold:l,grain:i,shade:n}){const c="M-19 139L23 148M-25 154L2 160",f=(h,p)=>`<g transform="translate(${h} ${p})"><circle r="4" fill="${s}" stroke="#382213"/><path d="M-2 2L2-2" stroke="#413124" stroke-width="1.6"/></g>`,d=`<g id="${a("pull")}">
    <rect x="-115" y="-183" width="220" height="376" fill="#190c02" opacity=".74" filter="${n}"/>
    <rect x="-119" y="-192" width="220" height="377" fill="${o("print-stock")}"/>
    <rect x="-111" y="-184" width="204" height="361" fill="${o("enamel")}"/>
    <path d="M79-184V176M-110-184H91" stroke="#5d1512" stroke-width="6"/>
    <path d="M-107-180H74V170M82-180V166" fill="none" stroke="#ef8065" stroke-width="2.6"/>
    <rect x="-30" y="-149" width="60" height="275" rx="3" fill="#1e251f"/>
    <rect x="-28" y="-147" width="56" height="271" rx="3" fill="${o("satin")}"/>
    <path d="M-25-143H24M-25-141V120" fill="none" stroke="#fff5cc"/>
    <rect x="33" y="-47" width="27" height="72" rx="2" fill="${l}" stroke="#45251c"/>
    <circle cx="46" cy="-11" r="11" fill="${s}" stroke="#65523b" stroke-width="2"/>
    <path d="M46-16V-6L48-10" stroke="#1b1512" stroke-width="2"/>
    ${f(46,-40)}${f(46,17)}
    ${z(h=>`<circle cy="${h*92-11}" r="18" fill="${s}" stroke="#474032" stroke-width="3"/>
      <circle cy="${h*92-11}" r="13" fill="${l}" stroke="#292526"/>
      ${z(p=>f(p*18,h*124-11))}`)}
    <rect x="4" y="-99" width="22" height="205" rx="10" transform="rotate(-3)" fill="#1a150f" opacity=".67" filter="${n}"/>
    <path d="M0-103Q-18-103-18-86V64Q-18 81 0 81" stroke="#43372d" stroke-width="19" fill="none"/>
    <path d="M0-103Q-18-103-18-86V64Q-18 81 0 81" stroke="${o("satin")}" stroke-width="16" fill="none"/>
    <path d="M0-107Q-22-107-22-86V64Q-22 75-13 81" fill="none" stroke="#fffae5" stroke-width="2"/>
    <path d="${c}" stroke="#501b15" stroke-width="5.6" fill="none"/>
    <path d="${c}" stroke="#f8d898" stroke-width="3.6" transform="translate(0 2)" fill="none"/>
    <path d="M-18 141L13 148M-23 156L0 161" stroke="#fffde1" fill="none"/>
    <rect x="-119" y="-192" width="220" height="377" fill="${i}" opacity=".23"/>
  </g>`;return{thought:r?["The short one’s still underneath.","La petite est encore en dessous."]:["I can feel the longer one.","Je sens la plus longue."],forward:["Compare the doors","Comparer les portes"],reverse:["Set one aside","En écarter une"],description:r?["The two handles match. The same two scratches cut the red paint below each one.","Les deux poignées sont identiques. Sous chacune, les deux mêmes rayures dans la peinture rouge."]:["Two scratches below the handle of a red door.","Deux rayures sous la poignée d’une porte rouge."],art:`<defs>
      <linearGradient id="${a("satin")}">
        <stop stop-color="#4f493d"/><stop offset=".16" stop-color="#ddd4bc"/><stop offset=".30" stop-color="#fff3cd"/>
        <stop offset=".54" stop-color="#a89878"/><stop offset=".85" stop-color="#695f4a"/><stop offset="1" stop-color="#cac0a3"/>
      </linearGradient>
      <linearGradient id="${a("enamel")}" x2=".64" y2="1">
        <stop stop-color="#a32f22"/><stop offset=".37" stop-color="#c64c31"/><stop offset=".66" stop-color="#962a20"/>
        <stop offset="1" stop-color="#7c211c"/>
      </linearGradient>${d}
    </defs>${t(41,49,709,420,-2)}
    <use href="#${a("pull")}" transform="translate(621 253) rotate(4)"/>
    ${r?`<g ${e("sill","from{transform:translate(261px,0);opacity:0}",880)}>
      <use href="#${a("pull")}" transform="translate(360 258) rotate(-3)"/>
    </g>`:""}`}}function Be({open:r,move:e,photo:t,id:a,paint:o,grain:s,brass:l,gold:i,shade:n}){const c=e("pan",`0%{transform:translateX(-212px)}
    52%,65%{transform:translateX(-38px)}72%,85%{transform:translateX(-19px)}
    94%{transform:translateX(2px)}100%{transform:none}`,940),f="M-161 51Q0-80 161 51",d=(p,g)=>`<g transform="translate(${p} 244)">
    <path d="${f}V83Q0-55-161 83Z" fill="#274344" stroke="#fdd592" stroke-width="2.2"/>
    <path d="${f}" stroke="${l}" stroke-width="11" fill="none"/>
    <path d="M-161 80Q0-59 161 80M-161 68Q0-68 161 68" stroke="#fde2a9" stroke-width="1.6" fill="none"/>
    <g transform="translate(0 -8)">
      ${D(17,u=>{const b=(u-8)/8;return`<rect x="${b*159-(u%4?1.5:3)}" y="${-51+65*b*b}" width="${u%4?3:6}" height="37" fill="${i}"/>`})}
      <path d="M-161 15Q0-117 161 15" fill="none" stroke="#412912" stroke-width="8"/>
      <path d="M-161 15Q0-117 161 15" fill="none" stroke="${l}" stroke-width="5"/>
    </g>
    <path d="M-163 117Q-17 1 159 116" stroke="#f8f6df" fill="none" opacity=".39" stroke-width="4" stroke-dasharray="13 8 19 14"/>
    <path d="M-134 181H135" stroke="#0f1919" stroke-width="14"/>
    <path d="M-134 178H135" stroke="#cf9957" stroke-width="2"/>
    ${D(25,u=>`<path d="M${(u-12)*11} 164v${u%4?4:9}" stroke="#422d1f" stroke-width="${u%4?1:2.1}"/>`)}
    <path d="M68 165v-9M87 165v-9" stroke="#792e1c" stroke-width="4"/>
    <g transform="translate(${r?106:-106})">
      <g ${c} ${g?'style="animation-delay:1s"':""}>
        <rect x="-7" y="-148" width="14" height="300" fill="#fce8a4" opacity=".33" filter="${n}"/>
        <path d="M0-148V152" stroke="#ffe8b1" stroke-width="1.4"/>
        <path d="M-25 135L0 152 25 135V-151H-25Z" fill="#fffbbf" opacity=".11"/>
        <path d="M-23 200V168L0 144 23 168V200Z" fill="${i}" stroke="#38241b" stroke-width="2"/>
        <path d="M0 153V164" stroke="#8f3828" stroke-width="3"/>
        <rect x="-28" y="170" width="56" height="24" rx="4" fill="${l}" stroke="#573422" stroke-width="2"/>
        <path d="M-20 174V190M-14 174V190M-8 174V190M-2 174V190M4 174V190M10 174V190M16 174V190" stroke="#67431e" stroke-width="2"/>
      </g>
    </g>
  </g>`,h="M38 61H762V463H38ZM67 88H386V387H67ZM414 88H733V387H414Z";return{thought:r?["She stopped where I did.","Elle s’est arrêtée au même endroit que moi."]:["I felt it catch against my cheek.","J’ai senti un accroc contre ma joue."],forward:["Pan across","Balayer du regard"],reverse:["Pan back","Revenir en arrière"],description:r?["Two brass slides have crossed the bridges. The second stopped at the same two marks, one second later.","Deux glissières en laiton ont traversé les ponts. La seconde a buté sur les deux mêmes repères, une seconde après."]:["Two neighbouring arches. A brass slide at the left of each bay.","Deux arches voisines. À gauche de chaque travée, une glissière en laiton."],art:`${t(38,60,724,402,{fit:"slice"})}
      <rect x="49" y="76" width="700" height="362" fill="#123836" opacity=".19"/>
      <path d="${h}" fill-rule="evenodd" fill="#243435" stroke="${l}" stroke-width="6"/>
      <path d="${h}" fill-rule="evenodd" fill="${s}" opacity=".21"/>
      <rect x="53" y="394" width="694" height="56" fill="${l}" stroke="#170e06" stroke-width="3" rx="3"/>
      ${z(p=>`<circle cx="${400+p*330}" cy="423" r="8" fill="${i}" stroke="#6b3f22"/>
        <path d="M${396+p*330} 419l8 8" stroke="#4d3423" stroke-width="2"/>`)}
      ${d(226,!1)}${d(574,!0)}
      <path d="M400 76V449" stroke="#dbb678" stroke-width="2"/>
      <path d="M395 389H405M395 448H405" stroke="#e4bd70" stroke-width="5"/>`}}function Ye({open:r,move:e,mount:t,shade:a,stock:o,grain:s,brass:l,gold:i,ink:n,id:c,paint:f,t:d}){const h=["#942e27","#efdeb8","#a7382d","#b79a71","#f2e7cb","#bb3d2c"];let p=-226;const g=[14,17,56,5,56,156,56,5,56,17,14].map((H,V)=>{const S=p;return p+=H,`<rect x="${S}" y="-249" width="${H+.3}" height="498" fill="${h[Math.min(V,10-V)]}"/>`}).join(""),u="M-133-45Q-134-76-97-78H-75L-61-96H45L66-78H107Q135-77 135-45V51Q135 75 110 75H-104Q-134 75-134 45Z",b="M-137-33C-206-95-165-181-18-186C127-192 226-149 137-34",y="M0 0H316L317 238 297 235 285 239 274 234 260 238 234 233 207 239 177 234 155 240 147 236 93 237 57 234 0 237Z",k=r?`<g transform="translate(44 219) rotate(-4) scale(.94)">
    <g ${e("receipt","from{transform:translate(236px,103px) rotate(-4deg) scale(.64)}",890)}>
      <path d="${y}" fill="#190c02" transform="translate(5 8)" opacity=".75" filter="${a}"/>
      <path d="${y}" fill="${o}" stroke="#e4d7b6" stroke-width="2"/>
      <g text-anchor="middle" fill="${n}">
        <text x="158" y="38" font-family="Georgia,serif" font-size="26" letter-spacing="2">MAROQUINERIE</text>
        <path d="M12 47H305M12 51H305M13 86H301M12 146H305" stroke="${n}"/>
        <text x="157" y="76" font-family="monospace" font-size="20" letter-spacing="3">${d("REPAIR","RÉPARATION")} · 578</text>
        <text x="154" y="127" font-size="39" fill="#2c4c6c">${d("Strap buckle","Boucle de sangle")}</text>
        <g transform="translate(121 188) rotate(-4)" fill="#9d392e">
          <rect x="-96" y="-25" width="192" height="54" rx="3" stroke="#a5422c" fill="none" stroke-width="3"/>
          <text y="11" font-family="monospace" font-size="26" font-weight="600">${d("14 JUN 1996","14 JUIN 96")}</text>
        </g>
        <text x="266" y="198" font-size="34" fill="#2c4c6c">34 F</text>
      </g>
      <path d="${y}" fill="${s}" opacity=".28"/>
    </g>
  </g>`:"";return{thought:r?["Thirty-four francs for that?","Trente-quatre francs pour ça ?"]:["I’d left the case in the sun.","J’avais laissé l’étui au soleil."],forward:["Pull out the receipt","Tirer le reçu"],reverse:["Tuck it away","Glisser le reçu"],description:r?["Beside the dent from the camera case, a leatherworker’s receipt for the strap buckle. Repaired on 14 June 1996 for 34 francs.","Près du creux laissé par l’étui, un reçu de maroquinerie. Réparation de la boucle de sangle le 14 juin 1996 pour 34 francs."]:["The camera case has left a dent in the striped canvas. A corner of paper peeks out.","L’étui de l’appareil a laissé un creux dans la toile rayée. Un coin de papier dépasse."],art:`${t(44,40,663,448,-2)}
      <defs>
        <pattern id="${c("weave")}" width="5" height="5" patternUnits="userSpaceOnUse">
          <path d="M2 0V5" stroke="#fff5c3" opacity=".52"/><path d="M0 4H5" stroke="#25170b" opacity=".53"/>
        </pattern>
        <linearGradient id="${c("fold")}" x2=".16" y2="1">
          <stop stop-color="#341802" stop-opacity=".46"/><stop offset=".14" stop-color="#ffcd84" stop-opacity=".14"/>
          <stop offset=".71" stop-color="#260b00" stop-opacity=".29"/><stop offset=".9" stop-color="#ffe8a2" stop-opacity=".3"/>
          <stop offset="1" stop-color="#321612" stop-opacity=".54"/>
        </linearGradient>
      </defs>
      ${k||`<path d="M273 300L462 273 482 414 293 441Z" fill="${o}"/>
        <path d="M284 337L317 332M285 341L312 337" stroke="#975f42"/>`}
      <g transform="translate(550 260) rotate(7) scale(.83)">
        <rect x="-226" y="-249" width="457" height="507" fill="#201408" opacity=".77" filter="${a}"/>
        ${g}
        <rect x="-226" y="-249" width="452" height="498" fill="${f("weave")}" opacity=".56"/>
        <rect x="-226" y="-249" width="452" height="498" fill="${f("fold")}"/>
        <path d="M-221-238V236H219V-237ZM-217-231H215M-216 230H217" fill="none" stroke="#ffe6aa" stroke-dasharray="4 5" stroke-width="2.6"/>
        <g transform="rotate(-9)">
          <g fill="none" stroke-width="9" filter="${a}">
            <path d="${b}${u}" stroke="#ffe5a0" transform="translate(0 6)" opacity=".92"/>
            <path d="${b}${u}" stroke="#301300" opacity=".74"/>
          </g>
          <path d="${u}" fill="#391703" opacity=".16"/>
          <path d="${u}" transform="scale(.95 .91)" stroke="#fff4c9" stroke-width="2" opacity=".72" stroke-dasharray="4 7" fill="none"/>
          <path d="M-136-44Q-97-4-21-9V20H21V-9Q88-5 135-44M-13 12H13" stroke="#472911" stroke-width="4" fill="none" opacity=".48"/>
        </g>
        <g transform="translate(78 169) rotate(-12)">
          <path d="M-134-21H125V27H-134Z" fill="#422317" stroke="#27170f" stroke-width="3"/>
          <path d="M-130-15H122M-130 21H122" stroke="#d3a26d" stroke-width="2" stroke-dasharray="4 6"/>
          <rect x="-47" y="-33" width="96" height="72" rx="14" fill="none" stroke="#4e2f17" stroke-width="15"/>
          <rect x="-47" y="-35" width="96" height="72" rx="14" fill="none" stroke="${l}" stroke-width="12"/>
          <rect x="-24" y="-33" width="10" height="68" rx="3" fill="${i}"/>
          <path d="M-20 1Q18-5 54 0" fill="none" stroke="${l}" stroke-width="9"/>
          ${D(3,H=>`<circle cx="${67+21*H}" cy="2" r="4" fill="#170c08" stroke="#905a30"/>`)}
        </g>
        <rect x="-226" y="-249" width="452" height="498" fill="${s}" opacity=".22"/>
      </g>`}}const At=(r,e)=>Array.from({length:r},(t,a)=>e(a)).join("");function G(r,e,t,a='x2=".83" y2=".51"'){const o=t.split(" ");return`<linearGradient id="${r(e)}" ${a}>${o.map((s,l)=>`<stop offset="${l/(o.length-1)}" stop-color="#${s}"/>`).join("")}</linearGradient>`}function R(r,e,t=.86,a=.54){return`<style>@media (prefers-reduced-motion:no-preference){
    .paper-face.revealing .detail-art .aft-${r}{animation:aft-${r} ${t}s cubic-bezier(.27,.53,.27,1) both}
    .paper-face.concealing .detail-art .aft-${r}{animation:aft-${r} ${a}s ease-in-out reverse both}
    @keyframes aft-${r}{${e}}
  }</style>`}function Xe({id:r}){return`<defs>
    ${G(r,"brass","553523 aa7737 fce4a0 bd8d48 765023 a77a3b ffe2a1 734d22")}
    ${G(r,"cotton","aa8452 cfad78 e8cca1 e0c298 d0ab72 e8cf9f")}
    <pattern id="${r("canvas")}" width="5" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(-8)">
      <path d="M1 0v6M4 0v6M0 1h5M0 4h5" stroke="#18110c" stroke-opacity=".39" stroke-width=".8"/>
      <path d="M1 1h3M3 4H1M1 1v2m3 1v2" stroke="#f8dfa7" stroke-opacity=".26" stroke-width="1.1"/>
    </pattern>
    <g id="${r("stud")}">
      <circle r="8" cy="1" fill="#291a0d" opacity=".8"/>
      <circle r="7" stroke="#ffd99e" stroke-width=".6" fill="url(#${r("brass")})"/>
      <circle r="3" fill="#322617" stroke="#b48b56"/>
      <path d="M-5-3q2-3 6-3" stroke="#fff4c2" stroke-width="1.3" fill="none"/>
    </g>
    <g id="${r("bead")}">
      <ellipse cx="1" cy="1.6" rx="5" ry="5.6" fill="#341900" opacity=".46"/>
      <ellipse rx="5" ry="5.7" fill="#fff3c1" fill-opacity=".29" stroke="#fff4cd" stroke-width=".7" stroke-opacity=".76"/>
      <path d="M-3-1q.3-3 3-3M1 4l1-.4" fill="none" stroke="#fffde1" stroke-width="1.9" stroke-linecap="round"/>
    </g>
  </defs>`}function We(r){const e=(s,l)=>{const i=12.4*s-.54+.034*l*Math.cos(21*s),n=Math.max(0,1-Math.abs(s-.76)*92),c=14+6*Math.sin(17*s)**2-9*Math.exp(-((s-.55)**2)*900)-8*n-6*s**26,f=16+141*s+l*c+4.8*Math.cos(23*s)+2.4*Math.sin(42*s)+1.4*Math.sin(541*s+l*.8);return[Math.round(f*Math.cos(i)),Math.round(f*Math.sin(i)*.95+5*Math.sin(s*18))]},t=s=>Array.from({length:143},(l,i)=>e(i/142,s).join(" ")),a=t(1),o=t(-1);return`<defs>
    <path id="${r("curl")}" d="M${a.join(" ")}L${o.reverse().join(" ")}Z"/>
    <path id="${r("pith")}" d="M${o.join(" ")}" fill="none"/>
    ${G(r,"wet","b5420f f59209 ffba33 f7800b bc3704 ff9011 feac17 d24905",'x2=".38" y2="1"')}
    ${G(r,"dry","612611 993e09 c8651e 733715 562413 b45c1b 803d19",'x2=".67" y2=".73"')}
    <pattern id="${r("pits")}" patternUnits="userSpaceOnUse" width="31" height="29">
      ${At(26,s=>{const l=15+14.5*Math.sin(s*37.31),i=Math.round(14+13*Math.cos(s*13.72));return`<g transform="translate(${l.toFixed(1)} ${i})"><ellipse rx="${s%3*.27+.49}" ry=".81" fill="#6d290b" opacity=".6"/><path d="M-1 .9H.55" stroke="#fff0b0" stroke-opacity=".68" stroke-width=".64"/></g>`})}
    </pattern>
    <pattern id="${r("shrivel")}" patternUnits="userSpaceOnUse" width="26" height="37" patternTransform="rotate(18)">
      <path d="M3 8l5 8-2 2 3 6m5 3 4-5m3-18-4 3 2 4-5 5M1 30l5-3M17 33l2-5" fill="none" stroke="#5c1f06" opacity=".57" stroke-width="1.8"/>
      <path d="M2 8l4 7m9 12 4-5M20 5l-3 1" stroke="#ffd392" opacity=".56"/>
    </pattern>
  </defs>`}function Ht({id:r},e){const t=`#${r("curl")}`,a=`#${r("pith")}`;return`<g stroke-linejoin="round">
    <use href="${t}" transform="translate(4 9)" fill="#2f1704" opacity=".54" filter="url(#${r("print-contact")})"/>
    <use href="${t}" y="5" fill="${e?"#dc903c":"#512614"}" stroke="#4a2309" stroke-width="1.8"/>
    <use href="${t}" y="3" fill="${e?"#ffe9b2":"#c88442"}"/>
    <use href="${t}" fill="url(#${r(e?"wet":"dry")})" stroke="${e?"#ffcd57":"#ef9e4e"}" stroke-width="1.7"/>
    <use href="${a}" stroke="${e?"#ffecb6":"#c38345"}" stroke-width="4" stroke-dasharray="82 14 29 4 141 23"/>
    <use href="${t}" fill="url(#${r("pits")})"/>
    <use href="${t}" fill="url(#${r("print-grain")})" opacity=".23"/>
    <path d="M-126-14l6 9-1 6 3 6M81-109l4-7 11 2M77 18l7 6 1 4M-40 7q16 4 20 17"
      stroke="${e?"#ffebae":"#cc853f"}" stroke-width="1.7" fill="none" stroke-opacity=".86"/>
    ${e?`<g class="aft-oil">${[[46,-89,1],[-69,69,1.3],[-57,78,.53],[24,96,.9],[-40,-31,.65],[80,40,1.1],[-92,-84,.95],[-118,-76,.57],[-125,-62,.33],[107,-98,.84]].map(([o,s,l])=>`<use href="#${r("bead")}" transform="translate(${o} ${s}) scale(${l})"/>`).join("")}</g>`:`<use href="${t}" fill="url(#${r("shrivel")})"/>`}
  </g>`}function _e(r){const{open:e,t,id:a,photo:o}=r,s="M5 5H341V400H5Z";return{forward:t("Slide the peel aside","Écarter la pelure"),reverse:t("Put it back","La remettre"),thought:e?t("I peeled it in one go. I always could.","Je l’ai pelée d’un seul coup. Comme toujours."):t("I can smell it on my fingers.","J’ai l’odeur sur les doigts."),description:e?t("The curl in the bag is dry and stiff. The same two nicks line up on the fresh peel and the dried one.","Dans le sac, la pelure a durci. Les deux mêmes entailles marquent la spirale fraîche et la spirale sèche."):t("A single spiral of fresh orange peel. Tiny beads of oil have gone through the paper.","Une seule spirale de peau d’orange fraîche. De petites gouttes d’essence ont traversé le papier."),art:`${We(a)}
      ${o(30,49,549,414,{angle:-4,frame:13})}
      <g transform="translate(405 55) rotate(4 174 200)">
        <path d="${s}" fill="#5b4130" stroke="#281b15" stroke-width="9"/>
        <path d="${s}" fill="url(#${a("canvas")})" stroke="#ae8d65" stroke-width="3" stroke-dasharray="6 4"/>
        <path d="M7 32Q102 51 346 28" stroke="#241810" fill="none" stroke-width="29"/>
        <path d="M7 30Q102 49 346 26" stroke="url(#${a("brass")})" fill="none" stroke-dasharray="4.3 2.7" stroke-width="10"/>
        <path d="M7 14Q102 33 346 10M6 48Q103 67 346 44" stroke="#c2a277" fill="none" stroke-dasharray="7 3" stroke-width="1.7"/>
        <path d="M270 25q-4 1-3 7l1 10 18-1-2-17Z M273 43l-23 23 9 10 24-33-4-4Z" fill="url(#${a("brass")})" stroke="#392113" stroke-width="2"/>
        <use href="#${a("stud")}" x="316" y="376"/>
        ${e?`<g transform="translate(180 221) rotate(7) scale(.8 .76)">${Ht(r,!1)}</g>`:""}
      </g>
      <g transform="translate(${e?224:584} 260) rotate(${e?-6:-2})">
        <g class="aft-slip">
          <path d="M-172-202L168-201 174-103 170-95 174 138 144 202-174 200-177 121-174 110Z" fill="url(#${a("print-stock")})" fill-opacity=".88" stroke="#ebdac0" stroke-width="1.7"/>
          <path d="M-172-202L168-201 174 138 144 202-174 200Z" fill="url(#${a("print-grain")})" opacity=".43"/>
          <path d="M174 138l-28 37-2 27M-4-198L-1 201M-174 34L172 27" fill="none" stroke="#ac8b5a" opacity=".51" stroke-width="2.1"/>
          <path d="M-3-198L1 201M-174 35L172 29" fill="none" stroke="#fff9e1" opacity=".87" stroke-width="1.5"/>
          <path d="M171 141l-42 28 15 33Z" fill="#ffefca" stroke="#d7bb8d"/>
          <use href="#${a("curl")}" fill="#c6842a" transform="translate(9 -6)" stroke="#d89c57" stroke-width="12" opacity=".31" filter="url(#${a("print-contact")})"/>
          ${Ht(r,!0)}
        </g>
      </g>
      ${e?R("slip","from{transform:translate(359px,38px) rotate(4deg)}54%{transform:translate(157px,-9px) rotate(-5deg)}",.92)+R("oil","0%,48%{opacity:.13}70%{opacity:1;transform:translateY(-2px)}",1.25):""}`}}function Ke(r){const e=`M2 1C-30 1-47 26-51 64S-52 113-44 133Q-25 168-33 189
    C-44 215-43 242-26 258Q-19 268 1 268Q41 268 42 220
    C40 151 52 133 52 90S44 1 2 1Z`,t=(a,o)=>{const s=a?21:19;return`<g transform="translate(0 ${a?270:0}) scale(${o} ${a?-1:1})">
      ${At(a?4:8,l=>{const i=l*s+4+(o>0?1:0),n=a?[16,23,22,22][l]:[14,22,27,30,33,32,28,21][l],c=n+(l%2?0:3),f=s-5,d=`M${c} ${i}h20q2 0 2 2v${f-2}h-21q-2 0-2-2v-${f-4}Z`;return`${!a&&l===3&&o>0?"":`<path d="${d}"/>`}
          <g transform="translate(${l%2?1:3} ${i+2}) skewY(24)">
            <rect width="${n-5}" height="${f}" rx="1.75"/>
            <g stroke="#2b322e" fill="none" stroke-linecap="round" stroke-opacity=".81" stroke-width="1.2">
              <path d="M${l%2?5:0} ${f/2}h${n-12}"/>
            </g>
          </g>`})}
    </g>`};return`<defs>
    ${G(r,"rubber","121817 37413a 101512 303632 141510")}
    ${G(r,"raised","5f655c 343e3b 444944 2b322e 55594e 2d322d",'x2=".68" y2=".84"')}
    ${G(r,"puddle","538380 203e47 3e665e 8c9f8c 405f61 294440",'x2=".31" y2="1"')}
    ${G(r,"ceramic","bdd6be f5f3d9 e6ecd8 b2cbbe ced6c0 f2ecd7 a0bbab")}
    <path d="${e}" id="${r("shoe")}"/>
    <clipPath id="${r("perimeter")}"><use href="#${r("shoe")}"/></clipPath>
    <clipPath id="${r("pressure")}"><path d="M-58 0h116v141l-82 14h-34ZM-52 199l96-13v87h-96Z"/></clipPath>
    <g id="${r("blocks")}" clip-path="url(#${r("perimeter")})">
      <g clip-path="url(#${r("pressure")})">
        ${t(!1,1)}${t(!1,-1)}${t(!0,1)}${t(!0,-1)}
      </g>
      <path d="M30 154l13-3-1 14-13 3ZM28 176l15-3-1 10-15 2Z"/>
    </g>
  </defs>`}function tr({open:r,t:e,id:t,photo:a}){const o=`#${t("shoe")}`,s=`#${t("blocks")}`,l="M-113-207H105L114-196V197L102 208H-113Z",i=[[41,63,1],[29,82,.48],[31,149,.61],[-21,194,.59],[-49,84,.37],[-20,19,.32],[4,101,.38],[41,174,.27],[43,132,.34]],n=`<g transform="translate(663 68) scale(-1.43 1.43)">
    <g class="aft-heel" stroke-linejoin="round">
      <use href="${o}" x="-3" y="6" stroke="#181710" stroke-width="21" opacity=".92" filter="url(#${t("print-contact")})"/>
      <use href="${o}" fill="#151613" stroke="#373631" stroke-width="19"/>
      <use href="${o}" fill="url(#${t("rubber")})" stroke="#b65637" stroke-width="14"/>
      <use href="${o}" fill="url(#${t("rubber")})" stroke="#211f1b" stroke-width="11"/>
      <use href="${o}" fill="none" stroke="#a48d6a" stroke-width="1.7" stroke-dasharray="3.3 2.2" stroke-opacity=".73"/>
      <use href="${o}" fill="none" stroke="#b8aa8a" stroke-width=".79" stroke-dasharray="62 50 46 109 66 8" opacity=".63" transform="translate(0 -2)"/>
      <use href="${s}" x="-1" y="2.4" fill="#060d0a" stroke="#050a08" stroke-width="1.6"/>
      <use href="${s}" y="-.9" fill="#afada0"/>
      <use href="${s}" fill="url(#${t("raised")})" stroke="#747c6d" stroke-width=".54"/>
      <use href="${o}" fill="url(#${t("print-grain")})" opacity=".47"/>
      <path d="M30 61l18 1-2 4-6-2-2 2-4-1-2 11-2 1Z" fill="#a08366" opacity=".64"/>
      <path d="M-23 160l14 29M-12 159l13 27m-5-27 13 27m-6-30 14 26M11 154l10 23m-2-26 6 13"
        fill="none" stroke="#0c1412" stroke-width="3.6" opacity=".78"/>
      <path d="M-17 163l5 8M-5 161l8 17m3-13 3 6m5-5 3 6m2-13 3 6" stroke="#c6c7ae" opacity=".43"/>
    </g>
  </g>`;return{forward:e("Lift my shoe","Soulever ma chaussure"),reverse:e("Lower it","La reposer"),thought:"",description:r?e("The fourth square from the toe, along the outside edge, is missing from both the wet footprint and the sole of my shoe.","Le quatrième carré en partant de la pointe, côté extérieur, manque sur l’empreinte et sous ma chaussure."):e("A wet footprint crosses a loose tile. A little square is dry near the outer edge.","Une empreinte mouillée traverse un carreau descellé. Un petit carré est sec près du bord extérieur."),art:`${Ke(t)}
      ${a(30,48,548,408,{angle:-4,frame:13})}
      <g transform="translate(${r?418:556} 255) rotate(${r?0:3.5})">
        <g class="aft-tile">
          <path d="${l}" transform="translate(4 9)" fill="#211e15" filter="url(#${t("print-contact")})"/>
          <path d="${l}" transform="translate(0 5)" fill="#807457" stroke="#514435" stroke-width="2"/>
          <path d="${l}" fill="url(#${t("ceramic")})" stroke="#fbf8dc" stroke-width="2"/>
          <path d="${l}" fill="url(#${t("print-grain")})" opacity=".57"/>
          <path d="M-111 172l29-21 9-27 21-4 19-17m-49 48 24 4 25-2M70-206l-2 23 16 8-7 11 36 41M110 196l-12-9 12-29"
            stroke="#796e53" opacity=".56" fill="none" stroke-width="1.47"/>
          <path d="M-108-204H104M-108-199V27M-109 52V200" stroke="#fcfdef" stroke-width="3.2" opacity=".85" fill="none"/>
          <g transform="translate(0 -187) scale(1.43)">
            <use href="${s}" fill="#35655f" opacity=".56" filter="url(#${t("print-contact")})"/>
            <use href="${s}" fill="url(#${t("puddle")})" opacity=".91"/>
            <use href="${s}" fill="url(#${t("print-grain")})" opacity=".67"/>
            ${i.map(([c,f,d])=>`<use href="#${t("bead")}" transform="translate(${c} ${f}) scale(${d})"/>`).join("")}
            <path d="M-41 65q3-4 14-3M-44 81h9M-34 119h7M29 65v8M40 77h7M-19 193l3-1M-29 218h7"
              fill="none" stroke="#fffacc" stroke-width="1.55" stroke-linecap="round" opacity=".83"/>
          </g>
        </g>
      </g>
      ${r?n+R("tile","from{transform:translateX(138px) rotate(3.5deg)}",.65)+R("heel","0%,15%{opacity:0;transform:translate(-29px,132px) skewX(6deg) scaleY(.66)}65%{opacity:1;transform:translate(1px,-7px) skewX(-1deg)}",1.09):""}`}}function er(r){const{id:e,t,open:a,photo:o,knowsLucie:s}=r,{width:l,height:i}=Mt(r,714,432),n=Math.max(l+54,300),c=Math.max(i+54,284),f=n/2,d=400-f,h=260-c/2,p=c*.36,g=c*.62,u=H=>`<g transform="translate(${f} ${H})">
    <circle cy="3" r="26" fill="#362113" opacity=".8" filter="url(#${e("print-contact")})"/>
    <circle cy="1.7" r="23" fill="#59341c"/>
    <circle r="23" fill="url(#${e("washer")})" stroke="#572c1e"/>
    <circle r="20.5" stroke="#fdd292" stroke-opacity=".48" fill="none" stroke-dasharray="77 21 9 2"/>
    <circle r="22.4" fill="url(#${e("print-grain")})" opacity=".47"/>
    <path d="M-19 9Q-9 24 9 18M12-16l3 2" stroke="#f6ad7d" opacity=".5" fill="none"/>
    <use href="#${e("stud")}"/>
  </g>`,b=`M${f-21} ${p+6}a22 22 0 1 1 42 0L${f-22} ${g+3}
    a22 22 0 1 0 43 2L${f-23} ${p+1}a23 23 0 1 1 46 1
    Q${f-11} ${g+28} ${f-46} ${g+39}t-51 9q-22-16-30-6`,y=`M0 1L${n} 0v${c-16}l-17 16H2Z`,k=`M1 0H${n}L${n-22} ${p-16}Q${n-23} ${p+2} ${n-45} ${p+6}
    L${f+41} ${p+35}H${f-37}L44 ${p+7}Q21 ${p+6} 19 ${p-13}Z`;return{forward:t("Untie the string","Dénouer le fil"),reverse:t("Put it away","Ranger la photo"),thought:"",description:a?s?t("My portrait of Lucie, right to the edges of the frame I chose.","Mon portrait de Lucie, exactement comme je l’ai cadré."):t("Her portrait, just as I framed it.","Son portrait, exactement comme je l’ai cadré."):t("A string winds between two red discs on a closed paper sleeve.","Un fil relie deux pastilles rouges sur une pochette fermée."),art:`<defs>
        ${G(e,"washer","762b19 ae4430 9b3320 69251b")}
        ${G(e,"flap","f5dfb6 dcc295 f4deb9 dfc394 f3e5c4")}
        <path id="${e("twine")}" d="${b}" pathLength="1"/>
      </defs>
      <g transform="translate(${d} ${h})">
        <path d="${y}" transform="translate(2 3)" fill="#76573b"/>
        <path d="${y}" fill="url(#${e("cotton")})"/>
        <path d="M0 8L${f} ${c*.64} ${n} 7M1 ${c}L${f-35} ${p+34}M${n-16} ${c}L${f+35} ${p+34}"
          stroke="#58402d" stroke-width="2.8" opacity=".39" fill="none"/>
        <path d="M2 ${c-2}L${f-35} ${p+35}H${f+35}L${n-2} ${c-15}l-16 15Z"
          fill="url(#${e("flap")})" stroke="#ffeabe"/>
        <path d="${y}" fill="url(#${e("print-grain")})" opacity=".36"/>
        <path d="M${n-16} ${c}l-5-21 21 5M8 3L6 ${c-10}" fill="none" stroke="#fff4cc" stroke-width="2" opacity=".71"/>
        <g transform="translate(${f} ${c-49}) scale(.74)" opacity=".59">
          <path d="M-19 5a19 19 0 1 1 38 0m-34 0a15 15 0 1 1 30 0M-28 6h56M0-14v12M-11-9l6 8M11-9L5-1M-15-2l9 4m21-4L6 2M-26 12q6-5 13 0t13 0 13 0 13 0M-21 18q5-4 10 0t11 0 10 0 11 0"
            stroke="#906b46" stroke-width="1.8" fill="none"/>
        </g>
        <g class="aft-flap">
          <path d="${k}" fill="#774824" opacity=".54" transform="translate(0 6)" filter="url(#${e("print-contact")})"/>
          <path d="${k}" fill="url(#${e("flap")})" stroke="#aa865b"/>
          <path d="${k}" fill="url(#${e("print-grain")})" opacity=".33"/>
          <path d="M3 2H${n-5}M39 10H${f}M${n-16} 9l-16 ${p-33}" stroke="#fff1d2" stroke-width="1.7" opacity=".6" fill="none"/>
          ${u(p)}
        </g>
        ${u(g)}
        <g class="aft-cord" fill="none" stroke-linecap="round" ${a?'opacity="0"':""}>
          <use href="#${e("twine")}" y="2" stroke="#643a1e" stroke-width="5.6" opacity=".62"/>
          <use href="#${e("twine")}" stroke="#d7bb8a" stroke-width="4.3"/>
          <use href="#${e("twine")}" stroke="#fff9cd" stroke-width="2"/>
        </g>
      </g>
      ${a?`<g class="aft-portrait">${o(400-l/2-14,260-i/2-14,l+28,i+28,{frame:14,clear:!0})}</g>
        ${R("cord","from{stroke-dasharray:1;stroke-dashoffset:0;opacity:1}32%{opacity:1}41%,to{stroke-dasharray:1;stroke-dashoffset:1;opacity:0}",1.16)}
        ${R("flap","0%,31%,100%{transform:none}48%,82%{transform:scaleY(.07)}",1.16)}
        ${R("portrait","0%,41%{opacity:0;transform:translateY(12px)}62%{opacity:1;transform:translateY(-13px) rotate(1deg)}",1.16)}`:""}`}}function rr({id:r,photo:e,images:t}){const a="M-165-111Q-165-121-154-121H169Q181-121 181-105V111L168 121H-152Q-165 121-165 108Z",o=(l,i)=>`<g transform="translate(${l} ${i})">
    <circle r="5.6" fill="#121918" stroke="#978767"/>
    <path d="M-3 3l6-6" stroke="#b6a780" stroke-width="2.7"/>
  </g>`,s="M-26-10v-9h9M-26 10v9h9M26-10v-9h-9M26 10v9h-9";return`<g transform="translate(568 343) rotate(3.2)">
    <g class="aft-lcd">
      <path d="${a}" transform="translate(0 11)" fill="#160d05" stroke="#180e05" stroke-width="10" opacity=".8" filter="url(#${r("print-contact")})"/>
      <path d="${a}" transform="translate(0 5)" fill="#090908"/>
      <path d="${a}" fill="url(#${r("enamel")})" stroke="#ac9a71" stroke-width="1.7"/>
      <path d="${a}" fill="url(#${r("print-grain")})" opacity=".38"/>
      <path d="M-160-65v105m8 74h104m12 0h8M158 116l16-15V51" stroke="#cca576" opacity=".84" fill="none" stroke-width="1.4"/>
      <rect x="-140" y="-94" width="270" height="180" rx="1" stroke="#0a1012" stroke-width="12" fill="#050e14"/>
      <g class="aft-view">
        ${t.dolphins?e(-140,-94,270,180,{subject:"dolphins",frame:0}):""}
        <path d="M-140-94H130V86H-140Z" fill="#80dfdb" opacity=".11"/>
        <path d="M-140-94H130V-66H-140ZM-140 66H130V86H-140Z" fill="#050d10" opacity=".86"/>
        <text x="-128" y="-73" font-family="monospace" font-size="21" font-weight="700" fill="#ffce79">AF</text>
        <text x="117" y="-72" text-anchor="end" font-family="monospace" font-size="23" font-weight="700" fill="#f3fffe">001</text>
        <path d="${s}" stroke="#0a1814" stroke-width="4" fill="none"/>
        <path d="${s}" stroke="#58f193" stroke-width="2" fill="none"/>
        <path d="M-140-94H130V86H-140Z" fill="url(#${r("raster")})"/>
        <path d="M-140 15L99-94H130V-57L-140 54Z" fill="#e2ece2" opacity=".11"/>
      </g>
      <text x="-5" y="111" text-anchor="middle" font-family="serif" font-size="15" font-weight="600" letter-spacing="3.3" fill="#c7b99b">NÉRÉIDE</text>
      ${o(-153,-108)}${o(168,-109)}${o(-153,107)}
      <g transform="translate(157 2)">
        <circle cy="-79" r="5.1" fill="#33412d" stroke="#8c784f"/>
        <circle class="aft-light" cy="-79" r="3.2" fill="#baf48a"/>
        <circle cy="-45" r="12" fill="#141817" stroke="#958d71"/>
        <path d="M-3-50l7 5-7 5Z" fill="none" stroke="#cdbd9a" stroke-width="1.6"/>
        <rect x="-12" y="-11" width="24" height="48" rx="12" stroke="#887251" fill="#161715"/>
        <path d="M-6 2H6M0-4V8M-5 25H5" stroke="#dfcfac" stroke-width="2"/>
      </g>
    </g>
  </g>`}function ar(r){const{id:e,photo:t,open:a,t:o,images:s}=r,{width:l,height:i}=Mt(r,695,397),n=l/2-14,c="M-13 10H13V442H-13Z";return{forward:o("Line up the glass","Aligner les vitres"),reverse:o("Part the panes","Décaler les vitres"),thought:a?o("I was lying beside that bag.","J’étais allongée à côté de ce sac."):o("I know that patch of light.","Je connais cette tache de lumière."),description:a?s.dolphins?o("The panes align. My earlier photograph of the dolphins fills the little screen. Its counter reads 001.","Les vitres coïncident. Ma photo des dauphins apparaît sur le petit écran. Le compteur affiche 001."):o("The panes align. A little screen on the back of the camera reads 001.","Les vitres coïncident. Le petit écran au dos de l’appareil affiche 001."):o("A wavering strip of light divides the window in the photograph. The two sides are out of line.","Un rai de lumière tremble sur la fenêtre du tirage. Les deux côtés sont décalés."),art:`<defs>
        ${G(e,"enamel","0b0e0a 373b31 182023 353631 10110c 262e2e")}
        <pattern id="${e("raster")}" width="3" height="3" patternUnits="userSpaceOnUse">
          <path d="M0 0H3" stroke="#0d1315" stroke-opacity=".22"/>
        </pattern>
        <clipPath id="${e("field")}"><path d="M397 11H770V486H397Z"/></clipPath>
        <clipPath id="${e("left")}"><path d="M15 22H401V506H15Z"/></clipPath>
        <g id="${e("counter")}">${t(36,47,725,427,{frame:15})}</g>
      </defs>
      <g transform="rotate(-2.8 400 260)">
        <g clip-path="url(#${e("left")})"><use href="#${e("counter")}"/></g>
        <g clip-path="url(#${e("field")})">
          <g transform="translate(0 ${a?0:-23})">
            <g class="aft-pane">
              <use href="#${e("counter")}"/>
              <path d="M398 ${260+i*.13}L${398+l*.43} ${260-i/2}h${l*.07}v${i*.08}L398 ${260+i*.31}Z" fill="#cbd6c2" opacity=".13"/>
            </g>
          </g>
        </g>
        <g transform="translate(${a?397-n:397} 32)">
          <g class="aft-bar">
            <path d="${c}" transform="translate(4 5)" fill="#1e0f0b" opacity=".8" filter="url(#${e("print-contact")})"/>
            <path d="${c}" fill="url(#${e("brass")})" stroke="#48321e" stroke-width="1.8"/>
            <path d="M-8 9V417M3 9V417M10 9V417" fill="none" stroke="#ffedbc" stroke-width="1.36" opacity=".78"/>
            <path d="M-11 0h22l8 5v27h-38V5ZM-19 402H18V443L9 449H-11l-8-7Z" stroke="#3b2411" stroke-width="2" fill="url(#${e("brass")})"/>
            <path d="M-13 408H13M-13 413H13M-13 418H13" stroke="#4b341f" stroke-width="1.95"/>
            <use href="#${e("stud")}" y="15"/><use href="#${e("stud")}" y="432"/>
            <path d="M5 29Q15 92 8 189T16 391L25 232 17 89Z" fill="#f9f8c3" opacity=".89"/>
            <path d="M8 40L23 389 34 162 25 61Z" fill="#ffeda4" opacity=".65" filter="url(#${e("print-contact")})"/>
          </g>
        </g>
      </g>
      ${a?rr(r)+R("pane","0%,15%{transform:translateY(-23px)}32%,42%{transform:translateY(-13px)}54%,61%{transform:translateY(4px)}",1.14)+R("bar",`from{transform:translateX(${n}px)}24%,34%{transform:translateX(${n*.74}px)}51%,57%{transform:translateX(${n*.39}px)}`,1.07)+R("lcd","0%,51%{transform:translate(7px,108px) rotate(2deg);opacity:0}",1.13)+R("view","0%,74%{opacity:0}87%{opacity:1}91%{opacity:.83}",1.25)+R("light","0%,64%{opacity:0}72%{opacity:1}",1.25):""}`}}const or={orange:_e,tread:tr,portrait:er,window:ar};function sr(r){const e=or[r.subject](r);return{...e,art:Xe(r)+e.art}}const lr={hall:le,sisters:ye,accident:je,returns:Ue,afternoon:sr},ir=new Map(Object.entries(qt).flatMap(([r,e])=>e.map(t=>[t,lr[r]])));function Lr(r){return Rt(r,ir.get(r.subject))}export{Lr as renderPaper};
