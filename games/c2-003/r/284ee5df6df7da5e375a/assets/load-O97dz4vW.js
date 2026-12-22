const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./layout-Dg_9qE3e.js","./engine-DFsdP8Y5.js","./geometry-CZJYVQ7R.js","./index-D0yAR6NI.js","./pool-ZTXhR53_.js","./site-shared-DwFQKxTe.js","./textiles-C-hr_vtY.js","./acoustics-CyDpeWb4.js","./teaching-Cpmkl0eW.js","./cloth-streams-fkESUnsf.js","./span-transfer-BzAndOBH.js","./iris-DgaEgb03.js","./load-B2_HSQfE.js","./batch-FMbbXnBS.js","./lobby-kit-B05dLGNK.js","./index-Bu_tOMwn.css","./repas-Ary415gR.js","./surfaces-vkh-UNcs.js","./desktop-model-plXrdeAy.js","./mirror-spans--mhrXxsH.js","./television-Bp_00w9P.js","./layout-CPy7Xpv8.js","./upholstery-DD_pdc1w.js","./cells-C9Fy3ksj.js","./keepsakes-zSqcdD0s.js"])))=>i.map(i=>d[i]);
import{S as L2,V as Ro,_ as U1,r as T2,am as S2,p as $i,e as il,aq as P2,al as R2,ah as I2,ao as j2,an as hs,ak as or,ap as A2,ai as Df}from"./pool-ZTXhR53_.js";import{_ as $f,a as Ff,b as Of,c as Bf}from"./surfaces-vkh-UNcs.js";import"./engine-DFsdP8Y5.js";import{Q as _f,O as Vf,R as Nf,j as Ef,i as Uf,k as Gf,S as Wf}from"./span-transfer-BzAndOBH.js";import{restore as C2}from"./desktop-model-plXrdeAy.js";import{r as yc,c as M1,ab as D2,aa as Yf,L as f1,a9 as wc,ar as Kf,a2 as Hf,a8 as zc,aw as yr,d as kc,a3 as $2,o as Oa,g as $n,V as re,C as F2,l as Zf,m as qc,R as Xf,ag as Qf,Q as Fi,Y as ds,H as Oi,ac as cl,aB as Mc,aD as Jf,Z as eh,u as O2,aH as th,a4 as Bi,a7 as B2,a5 as nh,ax as oh,ay as ah,aK as rh,e as ll,aL as li,s as fl,b as P0,a as Z0,t as wr,aP as sh,K as ih,w as _2,k as _i,n as Vi,aF as ms,F as zr,z as ps,aE as V2,aV as ch}from"./geometry-CZJYVQ7R.js";import{J as g,K as z,L as xo,M as h0,g as Vn,U as I,N as hl,O as q,f as Wr,P as lh,i as Ns,Q as fh,R as hh,t as Ni,S as N2,T as kr,V as E2,W as G1,X as Za,Y as dh,k as Es,n as U2,o as us,z as G2,Z as Ei,s as mh,_ as W2,$ as Ba,a0 as Yr,a1 as Ui,a2 as Y2,G as Us,a3 as ph,a4 as uh,a5 as vh,a6 as bh,a7 as dl,a8 as xh,a9 as gh}from"./index-D0yAR6NI.js";import{aB as K2,aD as Gn,c3 as Kr,c4 as Hr,c5 as yh,c6 as ml,c7 as wh,c8 as Gi,c9 as Wi,ca as H2,cb as zh,cc as kh,cd as qh,l as Mh,ce as Lh,o as P1,k as R1,a$ as Th,cf as Sh,cg as Z2,al as qr,ax as Lc,Z as p0,ch as fi,ci as Ph,K as Rh,cj as Ih}from"./acoustics-CyDpeWb4.js";import{m as jh}from"./mirror-spans--mhrXxsH.js";import{s as Ah}from"./television-Bp_00w9P.js";const Ch=""+new URL("channel-DB2nW5R6.webp",import.meta.url).href,Dh=""+new URL("jardin-s-LMlPkri8.webp",import.meta.url).href,$h=""+new URL("jardin-B2547Sr3.webp",import.meta.url).href,Fh=""+new URL("print-s-CElS2Cow.webp",import.meta.url).href,Oh=""+new URL("print-BRCFVDdh.webp",import.meta.url).href,Bh=""+new URL("transport-B-HprK4V.webp",import.meta.url).href,_h=""+new URL("veines-s-DTvy14p2.webp",import.meta.url).href,Vh=""+new URL("veines-lGEQdfIM.webp",import.meta.url).href,Nh=""+new URL("corners-s-DLUazLHw.bin",import.meta.url).href,Eh=""+new URL("corners-DqelJMV1.bin",import.meta.url).href;function Uh(e){return(e.pass==="solid"||e.pass==="garden"||e.pass==="cut")&&(e.actor===0||e.actor===3)&&e.part!=="backdrop"&&e.part!=="rig"}function X2(e,t){if(!t)return e;const n=e.batches.filter(Uh),s=new Uint8Array(t),r=new DataView(t);let a=n.length*4;if(!(s.byteLength>=a&&n.every(({geometry:i},c)=>{const l=i.attributes.normal.count;return a+=l,l===r.getUint32(4*c,!0)}))||a!==s.byteLength)return e;a=n.length*4;for(const{geometry:i}of n){const{count:c,array:l}=i.attributes.normal,f=new Int8Array(c*4);for(let h=0,d=0,m=0;h<c;h++)f[d++]=l[m++],f[d++]=l[m++],f[d++]=l[m++],f[d++]=s[a++];i.setAttribute("normal",new yc(f,4,!0))}return e}const Gh="9f09066773d096bb",Wh=[180,216,104],Yh=[3584,3072],Yi={version:Gh,volume:Wh,deck:Yh},Kh="./orbit/lighting/",Ki=(e,t)=>Vf("?v="+Yi.version,e,Kh,t);async function Hh(e,t){return Ki(e?"corners-s":"corners",t)}function pl(e,t){return t.name="Apesanteur "+e,t.minFilter=t.magFilter=f1,t.generateMipmaps=!1,t.unpackAlignment=1,t.needsUpdate=!0,t.onUpdate=()=>{const{width:n,height:s,depth:r}=t.image;t.image={width:n,height:s,depth:r},t.onUpdate=null},{value:t}}async function Zh(e){const[t,n]=await Promise.all([Ki("ambient",e),Ki("deck",e)]),s=_f(t),r=new Uint8Array(n),[a,o,i]=Yi.volume,[c,l]=Yi.deck;if(s.length!==4*a*o*i||r.length!==c*l)throw Error("Incorrect orbital light field size");return{orbitBaked:{value:!0},orbitField:pl("irradiance",new Yf(s,a,o,i)),orbitDeck:pl("occlusion",new M1(r,c,l,D2))}}async function Xh(e=!1,t){const n=e?new URL(""+new URL("earth-s-BrfPGJCD.webp",import.meta.url).href,import.meta.url):new URL(""+new URL("earth-C3hoiVm0.webp",import.meta.url).href,import.meta.url),s=await fetch(n.href,{signal:t});if(!s.ok)throw Error("Missing orbital weather field");const r=await createImageBitmap(await s.blob(),{colorSpaceConversion:"none",premultiplyAlpha:"none"}),a=new wc(r);return a.name="L’Apesanteur · Terre",a.flipY=!1,a.wrapS=a.wrapT=Kf,a.anisotropy=e?2:4,a.needsUpdate=!0,a.onUpdate=()=>{a.image={width:r.width,height:r.height},r.close(),a.onUpdate=null},{earthMap:{value:a}}}const Q2="/second/plates.webp";async function Qh(e,t){const n=Hh(e,t);if(n.catch(()=>{}),typeof Worker=="function")try{return C2(await L2(()=>new Worker(new URL(""+new URL("hall.worker-CtfyUGkT.js",import.meta.url).href,import.meta.url),{type:"module"}),{compact:e},t,n))}catch(a){Ro(t),console.info("Building L’Apesanteur on the main thread",a.message)}const{buildOrbit:s}=await U1(async()=>{const{buildOrbit:a}=await import("./layout-Dg_9qE3e.js");return{buildOrbit:a}},__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20]),import.meta.url),r=await n;return Ro(t),X2(s(e),r)}async function Jh(e,t){const{signal:n}=t,s=Q2,r=e?.pack?.url(s)??"."+s;let a;if(e?.bundles)await e.bundles.read([r],c=>c,(c,l)=>{a=l},()=>n.aborted,t);else{const c=await fetch(r,{signal:n});if(!c.ok)throw Error("Missing Galerie vitrée print");a=await c.blob()}Ro(n);const o=await createImageBitmap(a,{imageOrientation:"flipY",colorSpaceConversion:"none"});try{e?.pack?.valid(s,o.width,o.height,r)}catch(c){throw o.close(),c}const i=new wc(o);return i.colorSpace=Hf,i.flipY=!1,i.anisotropy=4,i.needsUpdate=!0,i.onUpdate=()=>{i.image={width:o.width,height:o.height},o.close(),i.onUpdate=null},{plates:{value:i}}}async function e4(e,t){const n=e?1024:2048,s=n/2,r=e?"impressions-s":"impressions",a=new Uint8Array(await Nf("?v=1",r,"./orbit/",t));if(a.length!==n*s)throw Error("Invalid orbital print sheet");const o=new M1(a,n,s,D2);return o.name="L’Apesanteur · impressions",o.minFilter=zc,o.magFilter=f1,o.anisotropy=4,o.generateMipmaps=!0,o.needsUpdate=!0,o.onUpdate=()=>{o.image={width:n,height:s},o.onUpdate=null},{orbitInk:{value:o}}}async function t4(e,t,n,s){const{signal:r}=t,a=async d=>{const m=await d;for(const[p,{value:u}]of Object.entries(m))u?.isTexture&&(r.aborted?(u.onUpdate?.(),u.dispose()):n.set("orbit/"+p,u));return Ro(r),m},o=s?.streamed===!1&&s.textures.get(Q2),[i,c,l,f,h]=await Promise.all([Qh(e,r),a(Zh(r)),a(Xh(e,r)),o?{plates:{value:o}}:a(Jh(s,t)),a(e4(e,r))]);return{model:i,uniforms:{...c,...l,...f,...h}}}const n4={left:[0,0,600,784],right:[600,0,600,784],land:[1200,0,492,399],flower:[1200,404,492,95],soap:[1700,0,337,499],washer:[1200,516,836,171],dial:[1220,692,99,99],mark:[1334,704,281,65],brand:[1630,705,395,64],tv:[0,800,506,680],jardin:[512,800,507,680],vu:[1032,800,493,298],deck:[1032,1108,493,376],cereal:[1536,798,506,685],diary:[0,1492,528,549],drawing:[534,1492,541,549],vhs:[1088,1494,78,545],film:[1170,1494,78,545],book:[1252,1494,78,545],board:[1340,1494,700,213],box:[1340,1712,489,324],clock:[1835,1730,201,201]};function Tc(e){const[t,n,s,r]=n4[e];return[(t+2)/2048,(n+2)/2048,(s-4)/2048,(r-4)/2048]}function J2(e,t,n,s,r,a,o,i=16777215,c={}){e.plane("ink",i,n,s,r,a,o,{rect:Tc(t),...c})}const e3=[[28.83,4.846,8.85],[38.716,5.21,1.31],[38.245,4.37,2.664],[20.75,4.673,8.85]],_a=1382425,Zr=2369321,Xr=9209463,o4=8414285,hi=.589,di=.46,ul=[4277314,3487800,4145981,4540222,3290421];function a4(e,t,n){const s=n?16:9,r=n?12:7;function a(o,i){return[.219*o*(1-.052*i**6),.164*i*(1-.078*o**6),-.019*o*o-.014*i*i]}e.patch("screen",1054485,s,r,(o,i)=>a(2*o-1,2*i-1),{fx:112+t});for(const o of g)for(const i of[!1,!0])e.patch("rubber",_a,i?r:s,n?3:1,(c,l)=>{const f=i?o:2*c-1,h=i?2*c-1:o,[d,m,p]=a(f,h),u=n?Math.max(0,1.5*l-.5):l;return[d+(.236*f-d)*l,m+(.18*h-m)*l,p+.0017+(-.022-p)*u]},{u:.4,v:.024})}function r4(e,t,n){e.box("paint",4539972,0,.026,-.058,.544,.38,.034);for(const a of g)e.box("rubber",Zr,a*.252,.026,-.035,.034,.378,.037),e.box("rubber",Zr,0,.026+.184*a,-.035,.47,.011,.036);e.box("rubber",1908767,0,-.19,-.053,.541,.052,.025);const s=t%7!==0;if(e.plane("lamp",s?10284176:15822387,.226,-.186,-.039,.014,.006,{glow:1.55}),e.box("paint",6645857,.247,-.19,-.037,.015,.025,.014),J2(e,"mark",-.205,-.189,-.039,.075,.016,14866356),!n){e.box("metal",Xr,-.045,-.192,-.035,.153,.008,.01);return}for(const a of g){e.box("zinc",7960693,.277*a,0,-.049,.016,.432,.018),e.box("zinc",xo,.28*a,0,-.039,.003,.417,.004);for(const i of g){const c=a*.277,l=i*.178;e.rod("satin",Xr,[c,l,-.041],[c,l,-.036],.005,7),e.at(c,l,-.0357,0,0,i*t).plane("rubber",_a,0,0,0,.008,.0016)}const o=a*.252;for(const i of[-.079,.112])e.rod("metal",5461589,[o,i,-.024],[o,i,.009],.006,7);e.rod("metal",7631725,[o,-.085,.009],[o,.118,.009],.006,7)}for(let a=0;a<5;a++){const o=-.122+a*.032;e.rod("paint",7829611,[o,-.192,-.041],[o,-.192,-.037],.013,10),e.rod("rubber",2499874,[o,-.192,-.037],[o,-.192,-.02],.011,9),e.at(o,-.192,-.0196,0,0,Math.sin(a+t)*1.3).plane("paint",13090476,0,.006,0,.0016,.009),e.plane("paint",12433317,o,-.173,-.039,.013,.002)}for(let a=0;a<3;a++)e.box("enamel",a===1?8601128:9604729,.054+.019*a,-.192,-.035,.013,.011,.014);const r=e.at(.155,-.186,-.038,0,0,.047*Math.sin(t*27));r.plane("sand",t%3?13944223:10654838,0,0,0,.087,.032);for(let a=0;a<=t%4;a++)r.at((a-t%4*.5)*.009,0,7e-4,0,0,-.139-.081*Math.cos(t+a)).plane("rubber",Zr,0,0,0,.002,.018);for(let a=0;a<6;a++)e.plane("rubber",_a,-.251,.146-.009*a,-.0158,.019,.004)}function t3(e,t,n,s=!1){const r=s?t%2?8878944:5390387:ul[t%ul.length];if(e.box("paint",r,0,0,-.178,.558,.432,.229,n?.009:0,{rough:.461}),e.box("paint",Zr,0,.005,-.352,.434,.337,.139,n?.012:0),s)for(const a of g){e.box("varnish",9724218,a*.281,0,-.196,.012,.43,.305,.004);for(let o=0;o<10;o++)e.at(a*.2873,.153-o*.011,-.21,a*z).plane("rubber",_a,0,0,0,.11,.005)}a4(e.at(0,.026),t,n),r4(e,t,n);for(const a of g)for(const o of[-.26,-.1])e.box("rubber",_a,.208*a,-.222,o,.044,.012,.034)}function s4(e,t,n,s,r){const a=!e.compact&&r!==16,o=hi*t,i=s+di*n,c=h0(1947+r);for(const l of g){const f=e.at(l*(o*.5+.019));for(const h of[-.068,-.47])f.box("zinc",6577746,0,i*.5,h,.037,i,.043),f.box("rust",o4,0,.02,h,.09,.04,.113),f.box("satin",Xr,.017*l,i*.5,h+.022,.006,i,.006);for(const h of[.13,s-.042,i-.02])f.box("rust",7562834,0,h,-.27,.036,.034,.449);f.rod("zinc",7826266,[.021*l,.058,-.068],[.021*l,s-.042,-.47],.013,5);for(let h=0;h<n;h++){const d=s+.218+di*h,m=l*(.038+.043*c());f.tube("rubber",h===0?7488046:_a,[[-l*.16,d,-.419],[m,d-.061,-.546],[m,d-.175,-.36],[m*1.04,d-.445,-.097],[m,.128,-.179],[0,.057,-.271]],.0078,e.compact?7:14,5)}}e.box("paint",3290674,0,s*.5,-.294,o-.009,s-.042,.31);for(let l=0;l<t;l++){const f=e.at(hi*(l-(t-1)/2));f.box("paint",3883330,0,s*.5,-.122,.561,s-.063,.047),f.box("groove",Zr,0,s*.56,-.094,.471,s*.49,.013),f.box("satin",Xr,0,s*.164,-.094,.532,.033,.016);for(let h=0;h<4;h++)f.plane("lamp",h===l?14911555:3904346,.024*h-.206,s*.164,-.084,.014,.006,{glow:.796});a&&J2(f,"deck",.114,s*.169,-.083,.076,.026)}for(let l=0;l<=n;l++){const f=s+di*l;if(e.box("metal",4933957,0,f-.012,-.267,o,.024,.512),e.box("zinc",Xr,0,f-.013,-.009,o,.009,.006),l===n)break;for(let h=0;h<t;h++){const d=r+h+l*t;t3(e.at(hi*(h-(t-1)/2),f+.228,-.013*c()),d,a)}}}function zu(e){const t=e.zone("cases"),n=e.zone("stage"),s=(a,o,i,c,l,f)=>{const[h,,d]=e3[o];s4(a.at(h,o===1?3.109:3.242,d,o===1?0:Math.PI),i,c,l,f)};s(t,0,3,4,.637,0),s(t,3,2,2,.924,12),s(n,1,4,5,.794,16);const r=n.at(38.309,3.109,2.402,-.187);for(const a of g){const o=r.at(a*.603,1.026,0,a*.091).at(0,0,0,-.238);t3(o.at(0,.228,.189),a>0?36:37,!e.compact,!0),o.tube("rubber",_a,[[.114,.176,-.229],[.151,.06,-.39],[.226,-.239,-.48],[.351,-.907,-.452],[.409,-1.017,-.637]],.008,13,5)}}const vl=[.474,.237,.093],mi=[.099,.126,.132],pi=[.084,.117,.106],bl=[.517,.594,.578],xl=[.452,.319,.181],J0=(e,t,n,s)=>[...e,t,...n,s],I1=(e,t,n,s)=>J0(e3[e],t,n,s),Sc=[[J0([-.866,1.766,6.49],.135,vl,4.42),J0([.868,1.766,10.58],.135,[.212,.139,.073],3.46),J0([-.866,1.766,14.3],.135,vl,3.96),J0([.868,1.766,18.98],.135,mi,4.14),J0([-.866,1.766,22.2],.135,pi,3.41),J0([.866,1.766,25.55],.135,[.116,.155,.147],3.47),J0([-.866,1.766,29.96],.135,[.072,.101,.11],3.54),...[8.825,12.2,17.81,22.53,27.2,31.84].map((e,t)=>J0([.02,1.94,e],.127,t===3?xl:t===0?[.621,.478,.284]:t===1?[.154,.185,.172]:bl,3.63))],[...[3.58,10.69,17.8,24.91].map((e,t)=>J0([e,1.858,12.555],.138,t===2?pi:mi,4.54)),...[1.626,8.23,15.34,22.45,29.56].map((e,t)=>J0([e,1.858,14.148],.139,t%2?pi:mi,4.19)),...Array.from({length:6},(e,t)=>J0([3.21+5.21*t,2.152,13.35],.134,t===2||t===5?xl:t===1?[.093,.139,.122]:bl,3.89))],[J0([35.006,4.466,3.196],.091,[1.478,.801,.29],2.11),I1(1,.762,[.204,1.209,.886],5.69),I1(2,.412,[.081,.403,.39],3.61)],[I1(0,.764,[.212,1.197,.795],-4.91),I1(3,.41,[.147,.633,.548],-3.76)]],vs=Sc.flat(),i4=new Float32Array(vs.flatMap(e=>e.slice(0,4))),c4=new Float32Array(vs.flatMap(e=>e.slice(4)));let ui=0;const l4=Sc.map(e=>{const t=ui;return ui+=e.length,"ivec2("+t+","+ui+")"}),f4=`
#ifndef HOUSE_AIR
uniform vec4 diffuser[${vs.length}],fixturePower[${vs.length}];
const ivec2 wiring[4]=ivec2[4](${l4.join(",")});
#endif
`,Ca={x:-.813,z:-4.61,height:2.58,width:4.37,swing:1.548},Hi={x:-3.526,z:-1.765,y:.864,height:1.598,width:2.375},n3={x:-1.745,z:3.647,y:.995,height:1.42,width:2.358,swing:.271},h4=(e,t)=>e==="bath"?K2.swing:e==="kitchen"&&t>0?n3.swing:0;function Gs(e,t,n,s=!1){const{x:r,z:a,y:o,width:i,height:c}=e,l=n!=="bath"&&!s,f=s?(i-.12)/4:(i-.115)/2,h=f-(s?.042:.014),d=s?Ca.swing:h4(n,t),m=Math.cos(d),p=Math.sin(d),u=t*(f-(s?.031:0)-m*h*.5-p*.036),b=(s?.104:n==="bath"?.088:.055)+p*h*.5-m*.036;return{x:r+(l?b:u),z:a+(l?-u:b),y:s?.419:o+.109+(l?0:Gn),nx:l?m:t*p,nz:l?-t*p:m,w:h-.13,h:c-(s?.541:.229)}}const Zi=(Ca.width-.12)/4,o3={x:Ca.x,z:Ca.z+.016,y:.418,nx:0,nz:1,w:4*Zi-.142,h:Ca.height-.539},d4=[0,2,3].map(e=>({...o3,x:Ca.x+(e-1.5)*Zi,w:Zi-.142})),a3=[-1,1].map(e=>Gs(K2,e,"bath")),r3=[-1,1].map(e=>Gs(Hi,e,"dining")),s3=[-1,1].map(e=>Gs(n3,e,"kitchen")),i3=Gs(Ca,-1,"living",!0),m4=[o3,{...r3[0],z:Hi.z,w:Hi.width-.245},i3],vi=({x:e,z:t,y:n,nx:s,nz:r,w:a,h:o})=>[e,t,s,r,n,n+o,a*.5],W1={salon:[...d4,i3,...r3].map(vi),kitchen:s3.map(vi),bath:a3.map(vi)};function bi(e,t,n,s,r,a,o){const i=s==="z"?"x":"z",c=r-e[s];if(c*(t[s]-r)<0||c*(n[s]-r)<0||Math.abs(c)<.08)return!0;const l=e[i]+c*(t[i]-e[i])/(t[s]-e[s]),f=e[i]+c*(n[i]-e[i])/(n[s]-e[s]);return Math.min(l,f)<o+.065&&Math.max(l,f)>a-.065}function gl({x:e,z:t,nx:n,nz:s,w:r}){const a={x:e-s*r*.5,z:t+n*r*.5},o={x:e+s*r*.5,z:t-n*r*.5};return i=>bi(i,a,o,"z",5.643,-.873,.691)&&bi(i,a,o,"z",1.978,-.69,.69)&&bi(i,a,o,"x",4.83,.909,1.987)}const Pc=1536,c3=[["home",[-3.46,.077,-4.505],[.154,.178,.151],[64,36,68]],["stage",[-.62,.07,5.768],[.269,.291,.266],[128,30,28]],["sets",[6.413,3.289,-.571],[.201,.194,.202],[128,16,32]],["garden",[-7.17,.036,-11.84],[.229,.311,.231],[64,20,32]],["store",[32.05,1.856,-.376],[.274,.254,.255],[32,24,28]],["trunk",[-.913,.077,5.766],[.166,.156,.179],[12,14,156]],["return",[1.142,.091,12.659],[.244,.194,.156],[128,12,10]],["street",[-29.76,.036,-31.92],[.49,.363,.475],[128,18,48]],["yard",[-11.73,.045,-5.25],[.17,.292,.286],[64,23,48]]];let F0=0;for(const e of c3){const[t,n,s]=e[3],r=Math.floor(Pc/(6*t));e.push(r,F0),F0+=Math.ceil(n/r)*s}const l3=Math.ceil((F0+1178)/16)*16,p4=[["lower",[-3.5,0,-4.59],[9.88,10.26],[0,F0,564,596]],["upper",[-3.5,3.244,-4.59],[9.88,10.26],[566,F0,564,596]],["table",[-1.52,.776,-1.104],[1.514,1.514],[1132,F0,402,402]],["counter",[-1.69,.886,2.08],[.71,3.481],[1132,F0+404,396,102]],["cupboard",[1.058,.888,2.068],[.69,2.69],[1132,F0+508,396,88]],["grate",[2.428,3.24,6.636],[29.53,2.07],[0,F0+598,1535,107]],["copies",[6.43,3.24,-.65],[25.58,6.561],[0,F0+707,1160,254]],["entryFloor",[-.998,0,5.734],[1.996,27.716],[0,F0+963,1535,108]],["returnFloor",[1.005,0,12.422],[31.11,1.858],[0,F0+1073,1535,102]],["bench",[32.927,4.011,2.504],[3.47,1.943],[1164,F0+831,370,129]],["terrace",[-3.32,0,-6.25],[5.04,1.64],[1162,F0+707,372,122]]],Mr=[[[-.405,.247,-1],[9.44,6.038,3.098]],[[-1,.461,-.414],[5.86,3.746,1.968]],[[-.665,.83,.442],[2.863,2.144,1.31]]],yl=[[1.526,1.881,2.533],[.407,.43,.474],[1.184,1.312,1.668]],u4=[.911,.965,.943];Object.values(W1).flat();function B0(e){return"vec"+e.length+"("+e.map(t=>Number(t).toFixed(6)).join(",")+")"}function v4([e,t,n,s,r,a,o],i){const[c,l,f]=i.map(b=>b/Math.hypot(...i)),h=c*n+f*s;if(Math.abs(h)<1e-4)return"";const d=.042+.958*Math.pow(1-Math.abs(h),5),m=u4.map(b=>b*(1-d)/(1+d)),p=B0([e,t,n*Math.sign(h),s*Math.sign(h)]),u=B0([c,l,f].map(b=>b/Math.abs(h)));return`if(crossesGlass(p,${p},${B0([r,a,o])},${u}))power*=${B0(m)};`}function wl(e){const t=e?1:0,n=e?"westSun":"filmSun",s=r=>r.map(a=>v4(a,Mr[t][0])).join(`
`);return`vec3 ${e?"sidePower":"gardenPower"}(vec3 p){
    vec3 power=${n};
    if(p.y<3.04&&p.z>=-4.61&&p.z<1.98&&p.x>=-3.53&&p.x<4.86){
      power*=${B0(yl[t])};
      ${s(W1.salon)}
    }else if(p.y<3.04&&p.z>=1.98&&p.z<5.72&&p.x>=-1.75&&p.x<1.89){
      ${s(W1.kitchen)}
    }else if(p.y>=3.24&&p.z>=-4.62&&p.z<-.74&&p.x>=-2.34&&p.x<=2.42){
      ${e?"":"power*="+B0(yl[2])+";"}
      ${s(W1.bath)}
    }
    return power;
  }`}const f3=`
${f4}
uniform sampler2D transport;
uniform bool developed;
const vec2 plate=vec2(${Pc}.,${l3}.);
const vec3 filmSun=${B0(Mr[0][1])},westSun=${B0(Mr[1][1])};
// Frame normals point along the incident half-ray. Sharing this test
// keeps twenty expanded plane intersections out of each shader.
bool crossesGlass(vec3 p,vec4 pane,vec3 span,vec3 rate){
  vec2 a=pane.xy-p.xz;
  float t=dot(a,pane.zw);
  vec3 b=rate*t;
  float y=p.y+b.y;
  return t>.001&&y>span.x&&y<span.y&&abs(dot(b.xz-a,vec2(pane.w,-pane.z)))<span.z;
}
${wl(!1)}
${wl(!0)}
vec3 fieldAxis(vec2 a,vec2 b,float lobe,float t){
  vec2 offset=vec2(lobe,0.);
  vec3 u=textureLod(transport,(a+offset)/plate,0.).rgb;
  vec3 v=textureLod(transport,(b+offset)/plate,0.).rgb;
  return mix(u*u,v*v,t);
}
vec3 field(vec3 p,vec3 n,vec3 base,vec3 pitch,vec3 size,float count,float row){
  vec3 q=clamp((p+.54*pitch*n-base)/pitch,vec3(0.),size-1.0001);
  float i=floor(q.y);
  vec3 lobes=256.*(vec3(0.,2.,4.)+step(n,vec3(0.)));
  vec2 st=q.xz+vec2(.5,.5+row);
  vec2 a=st+vec2(mod(i,count),floor(i/count))*size.xz;
  vec2 b=st+vec2(mod(i+1.,count),floor((i+1.)/count))*size.xz;
  // Skip both slices of grazing lobes. Subtract the cut-off before
  // normalising so a rotating highlight never steps at the boundary.
  vec3 w=max(n*n-.000256,vec3(0.)),light=vec3(0.);
  float t=fract(q.y);
  if(w.x>0.)light+=w.x*fieldAxis(a,b,lobes.x,t);
  if(w.y>0.)light+=w.y*fieldAxis(a,b,lobes.y,t);
  if(w.z>0.)light+=w.z*fieldAxis(a,b,lobes.z,t);
  return light*(2.85/max(.001,w.x+w.y+w.z));
}
${c3.map(([e,t,n,s,r,a])=>"vec3 "+e+"Field(vec3 p,vec3 n){return field(p,n,"+[B0(t),B0(n),B0(s),r+".",a+"."].join(",")+");}").join(`
`)}
float card(vec2 uv,vec4 box){
  vec2 p=(box.xy+.5+clamp(uv,0.,1.)*(box.zw-1.))/plate;
  return textureLod(transport,p,0.).r;
}
float footPrint(vec3 h,vec3 n){
  if(n.y<.962)return 1.;
  ${p4.map(([e,t,n,s])=>{const r="((h.xz-"+B0([t[0],t[2]])+")/"+B0(n)+")"+(e==="counter"||e==="cupboard"||e==="entryFloor"?".yx":"");return"if(abs(h.y-"+t[1].toFixed(4)+")<.0049&&all(lessThan(abs("+r+"-.5),vec2(.5))))return card("+r+","+B0(s)+");"}).join(`
  `)}
  return 1.;
}
`,h3=`// Local return coordinates. The west light crosses the threshold and
// continues down the old tile wall. The second cut is a dim stairwell.
uniform float portalDay;
// The last bank of tired tubes is on a separate circuit. Keep the
// junction at the far stair and the workshop above it at full output.
float returnCircuit(vec3 h){
  return smoothstep(9.8,20.8,h.x)*(1.-smoothstep(30.7,32.3,h.x))
    *(1.-smoothstep(.99,1.14,abs(h.z-13.36)))*(1.-smoothstep(2.48,2.94,h.y));
}
float portalFan(vec3 h){
  float d=14.276-h.z;
  float s=h.x-28.5-1.362*d;
  float top=1.72-.76*d-.36*s;
  float w=.009+.014*d;
  float left=-.527+.253*d;
  float open=smoothstep(left-w,left+w,s)*(1.-smoothstep(.528-w,.528+w,s));
  float penumbra=1.-smoothstep(top-w,top+w,h.y);
  float rib=1.-.94*(1.-smoothstep(.042,.046+w,abs(s-.285)));
  return open*penumbra*rib*smoothstep(-.05,.01,d);
}
float portalFocus(vec2 uv,float t){
  // Narrow folds across the plaster, stretched down the puddle with
  // the shadow of the jamb. Integrate the bright core over a pixel.
  vec2 q=uv*vec2(15.3,17.7);
  q+=.69*cos(q.yx*1.19+vec2(t,-.7*t))+.49*sin(q*.81+1.52*t);
  q+=.154*sin(q.yx*2.7+vec2(.47,-.62)*t);
  float d=sin(q.x+.39*sin(q.y))+.82*sin(q.y+.31*cos(q.x+t))+.27*cos(2.18*q.x-q.y);
  float w=.038+.47*fwidth(d);
  float focus=.057/(.062+abs(d))+1.16*min(1.,.065/w)/(1.+d*d/(w*w));
  return focus*(.6+.43*pow(1.-abs(cos(q.y-.38*q.x)),2.));
}
`,H=7.74,d3=10.9,Xt=4.9,b4=[-.646,.092,-.762],x4=[7.1,4.92,3.15],m3=`
const float orbitEave=${H.toFixed(3)};
const float orbitSpring=${(H-Xt).toFixed(3)};
const vec2 orbitVaultRadii=vec2(10.,${(d3-H-.06).toFixed(3)});
`;function g4(e,{scene:t,key:n,opaque:s,copy:r,mist:a,water:o,spray:i,flux:c,fluid:l,lamp:f,motion:h,backing:d,sample:m}){const{main:p,mirror:u,colored:b,compact:v,splash:x}=e,{sheet:y,body:k,free:L,reflection:M,underside:w,back:P}=o.warm,{field:D,atlas:T,record:S,scene:R,lens:C}=c.warm,F=u[2],N=(J,Y)=>({geometry:J,material:Y,matrixWorld:t.matrixWorld,warmUniforms:{...Y.uniforms,orbitMirrorDepth:{value:F.depthTexture}}}),_=[[p,t.children],[n.target,n.scene.children],[s,t.children],[d,[m.mesh]],[b,[a.mesh]],[p,[r.mesh,N(l.surface,y)]],[D,[N(l.surface,S.material)]],[T,R.children],[p,[N(l.mass,k),...L?[N(l.mass,L)]:[]]],[F,[N(l.mass,M)]],[P,[N(l.mass,w)]],[C.interfaces,[N(l.mass,C.mesh.material)]],[C.packets,[C.transport.mesh]],[p,[...i.meshes,x.mesh]],[F,f.children.filter(J=>J.name==="orbit")]];return v||_.push([F,[i.meshes[0]]]),e.settings.advanced&&_.push([e.vectors.field,h().actors.children]),_}function y4(e,t){const{renderer:n}=e,s=new AbortController,{signal:r}=s;let a;function o(){if(!(r.aborted||n.lost||!n.preparePasses))return a||(n.hints?.staging(128,r),a=n.preparePasses(g4(e,t),r).then(()=>{n.hints?.mounted(128,r)}).catch(i=>{!r.aborted&&!n.lost&&console.warn("Orbital pool preparation",i),s.abort()}),a)}return{start:o,dispose(){s.abort()}}}const w4=`
precision highp float;
invariant gl_Position;
uniform mat4 projectionMatrix,viewMatrix;
uniform bool basin;
uniform float poolLevel;
in vec3 position,priorPosition;
out vec3 displacement;
void main(){
  displacement=priorPosition-position;
  // The pool uses a radial grid around the opening. When it contracts,
  // vertices on the flat part slide without carrying water sideways.
  if(basin)displacement.xz*=smoothstep(.03,.41,position.y-poolLevel);
  gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
}`,zl={side:Oa,depthTest:!1,depthWrite:!1};function z4(e,t,n,s,r){const a=new yr,o=[],i=[],{data:c,width:l,height:f}=s.orbitLine.value.image,h=new M1(new Float32Array(c.length),l,f,s.orbitLine.value.format,s.orbitLine.value.type);h.name="Ligne d’eau précédente";const d={depthTex:I(r),priorLine:I(h),priorEye:I(new re),priorClock:I(0),priorTime:I(0),priorImpact:I(0),priorLift:I(0)};for(const b of[n.surface,n.mass]){const v=new kc,{position:x}=b.attributes,y=new yc(new Float32Array(x.array.length),3).setUsage($2);v.setAttribute("position",x),v.setAttribute("priorPosition",y),v.setIndex(b.index),v.boundingSphere=b.boundingSphere;const k=b===n.surface,L=Vn(w4,hl,{basin:I(k),poolLevel:s.poolLevel,depthTex:d.depthTex,reactive:I(k?.42:.57)},zl),M=new $n(v,L);a.add(M),i.push({source:b,mesh:M,prior:y,live:!1})}for(const b of e.children){const{actor:v}=b.material.uniforms;if(!v.value)continue;const x=Vn(t,hl,{...s,...d,actor:v,reactive:I(b.material.transparent?.64:.12)},{...zl,defines:{ACTOR_MOTION:1}}),y=new $n(b.geometry,x);y.frustumCulled=!1,a.add(y),o.push({mesh:y,source:b})}let m=!1;function p(b,v,x,y,k=!0){const L=s.clockTime.value-d.priorClock.value;if(m&&x&&L>=0&&L<.25){d.depthTex.value=y;for(const{source:M,mesh:w}of o)w.visible=M.visible;for(const{source:M,mesh:w,live:P}of i)w.visible=k&&P&&M.drawRange.count>0;b.render(a,v)}for(const M of i){const{source:w,prior:P}=M;M.live=k&&w.drawRange.count>0,M.live&&(P.array.set(w.attributes.position.array),P.needsUpdate=!0)}h.image.data.set(c),h.needsUpdate=!0,d.priorEye.value.copy(s.orbitEye.value),d.priorClock.value=s.clockTime.value,d.priorTime.value=s.orbitTime.value,d.priorImpact.value=s.impact.value,d.priorLift.value=s.lift.value,m=!0}function u(){for(const{mesh:b}of i)b.geometry.dispose();for(const b of a.children)b.material.dispose();h.dispose()}return{actors:a,draw:p,dispose:u,reset(){m=!1}}}const Qr=.044,Jr=-.13,en=176,ar=25-2*Qr,Xi=ar/en,{sin:Xa,exp:kl,min:Y1,max:Sn,sqrt:ql}=Math,bs=e=>Y1(1,Sn(0,e)),Zt=e=>bs(e)**2*(3-2*bs(e)),Rc=e=>e<=5||e>=171||(e+2)%24<5||e>141&&e<165&&e%2===1,p3=e=>Rc(e)?.067:.06;function k4(e){const t=e?[[.14,-1],[.64,-.97],[.93,-.65],[1,-.28],[1,.32],[.93,.65],[.64,.97],[.14,1],[.14,-1]]:[[.15,-.93],[.24,-.996],[.59,-1],[.76,-.93],[.91,-.76],[.986,-.52],[1,-.066],[1.018,-.034],[1.018,.034],[1,.066],[.986,.52],[.91,.76],[.76,.93],[.59,1],[.24,.996],[.15,.93],[.15,-.93]];return new Zf(t.map(n=>new qc(...n)),e?10:16)}function ku(e){const t=e.motion(30),n=h0(91747),s=k4(e.compact),r=e.compact?6:9,a=new F2(.008,.008,ar,r,en,!0);for(let c=0;c<=r;c++)a.attributes.position.setY(c,ar*.5-.026),a.attributes.position.setY((r+1)*en+c,-ar*.5+.026);t.at(0,Jr,-12.5,0,-z).mesh("linen",10388821,a,0,0,0,1,1,1,{rough:.33,u:q*.008,v:ar,size:.079});const o=[12788504,13117722,11082259,13840927],i=[15194805,14010788,15589830,14865071];for(let c=1;c<en;c++){const l=Rc(c)?o:i,f=l[Math.floor(n()*l.length)],h=p3(c)*(.987+.026*n()),d=.0605-.003*n();t.at(0,Jr,-Qr-Xi*c,0,-z).mesh("enamel",f,s,0,0,0,h,d,h,{size:1,u:q,v:3.55,ox:n(),oy:n(),rough:.124+n()*.086,metal:.006,fx:126})}for(const c of[-1,1]){const l=c<0?-Qr:Qr-25,f=t.at(0,Jr,l);if(c<0)f.at(0,0,0,z).torus("chrome",12762268,0,0,0,.017,.0042,20,6);else{const h=[];for(let d=0;d<=12;d++){const m=-.4+4.63*d/12;h.push([0,.02*Xa(m),-.02*Math.cos(m)])}f.tube("chrome",12762268,h,.0047,22,6);for(const d of[0,12])f.ball("chrome",13747622,...h[d],.0048,.0048,.0048,8)}f.rod("metal",9863517,[0,0,c*.017],[0,0,c*.061],.011,12,.009);for(const h of[.021,.048,.056])f.torus("satin",8877384,0,0,c*h,.0105,.0018,14,5)}}function q4(e){const t=en+1,n=t*4,s=new Float32Array(2*n),r=new Float32Array(n),a=new M1(s,t,2,Xf,Qf);a.name="Ligne d’eau",e.orbitLine={value:a};const o=new re,i=new re,c=new Fi,l=new Fi,f=[0,0],h=new Float32Array(n),d=new Float32Array(n),m=new Float32Array(n);let p=-1,u=-1;function b(x,y,k,L){const M=x-p;if(p=x,M<0||M>.32){d.fill(0),m.fill(0),u=-1;return}if(x>u)return;L||h.fill(0);const w=Math.ceil(M*90),P=M/Sn(1,w),D=((3.4+2*k)/Xi)**2;for(let T=0;T<w;T++){for(let S=4;S<n;S+=4){const R=h[S+2];for(let C=S;C<=S+1;C++){const F=d[C],N=m[C],_=C+4<n?d[C+4]:F*y,J=D*(d[C-4]+_-2*F),Y=R*(580*(h[C]-F)-24*N);m[C]+=P*(J+Y-30*F-3.55*N)}}for(let S=4;S<n;S+=4)for(let R=S;R<=S+1;R++)d[R]+=P*m[R]}for(let T=4;T<n;T+=4){const S=T===n-4?y:1;r[T]+=S*d[T],r[T+1]+=S*d[T+1]}}function v(x,y,k){const{clockTime:L,orbitTime:M,lift:w,impact:P,night:D=0}=x,T=M-15,S=1-kl(-4.4*Sn(0,T)),R=w*S,C=R*R,{center:F,radii:N}=k,_=k.profile.level+.012,J=k.column(F.x+.6,F.z-.58*N.z,f),ue=(J?.55*F.y+.45*J[1]:F.y+.54*N.y)-_,Ge=(1-.12*D)*Zt((w-.79)/.18),le=Ge>0&&k.column(.9*(F.x-.16),F.z+1.65,f),We=le?(le[0]+.37-_)/ue:0,ut=Ge*Y1(1.38,Sn(.22,4*(We-.264))),ot=Zt((P+1.25)/1.8),at=Zt((w-.02)/.69)*S;for(let we=0;we<=en;we++){const $e=we*4,Se=Qr+Xi*we,ht=Zt(we/6)*(1-(1-S)*Zt((we-en+6)/6)),vt=Zt((Se-12)/7),xa=Zt((Se-17.4)/7),hn=Zt((Se-21.25)/4.47),fo=Zt((Se-22.9)/2.2),dn=-Se+C*(.05*vt+.92*xa+3.51*hn+(F.z+19)*vt),Zo=.017*Xa(.63*Se-.86*L)+.011*Xa(1.2*Se+.59*L),ho=T-(25-Se)/10.3,ga=ho>0?.075*kl(-2.65*ho)*Xa(22*ho):0,Xo=ht*(Zo+ga+R*((F.x-.16)*vt-.36*xa+2.92*hn-.54*fo)+ot*vt*(.81*Xa(.56*Se-.6)+.22*Xa(.9*Se+.28*L))),ya=k.height(Xo,dn)+.012,wa=bs((Se-11.65)/12.1),mo=(wa-5*Sn(0,wa-.9)**2)/.95,O=_+ue*(mo*(.055+.945*mo+ut*(1-mo))-.184*fo),U=(1-S)*w*1.64*vt*Zt((25-Se)/4.8),V=ya+Sn(0,_+U-ya)*Zt(U/.076);let G=Jr+ht*(V-Jr);if(G+=(O-G)*at*Zt((Se-11.2)/4)+.44*ga*ht,y?.swimming){const fe=Xo-y.x,ie=G-y.y+.16,Ze=dn-y.z,ae=ht*Zt(1-(fe*fe*3.1+ie*ie*1.72+Ze*Ze*.85)),Ne=Zt((ie-.03)/.18);h[$e]=ae*(fe/ql(fe*fe+.034)*.33+.83*Ne*(1-Ne)),h[$e+1]=ae*(.52*Ne-.35),h[$e+2]=ae,ae>0&&(u=M+5)}r[$e]=Xo,r[$e+1]=G,r[$e+2]=dn}const Ve=Zt((M-11)/1.6)*(1-Zt((M-16.7)/1.6));if(Ve>0||P>0&&P<1.8){const we=1-Zt((P-.79)/1.01);for(let $e=4;$e<n;$e+=4){let Se=0;for(let vt=-6;vt<=6;vt++)Se+=(7-Math.abs(vt))*r[Sn(0,Y1(n-4,$e+vt*4))+1];const ht=Se/49;r[$e+3]=Ve?ht:ht-.36*Sn(0,ht-_)}for(let $e=1;$e<=en;$e++){const Se=$e*4,ht=Ve?Ve*Zt(($e-84)/10)*Zt((en-$e)/12):we;r[Se+1]+=ht*(r[Se+3]-r[Se+1])}}b(M,S,ut,y?.swimming);let St=0;for(let we=4;we<n;we+=4){const $e=r[we]-r[we-4],Se=r[we+1]-r[we-3],ht=r[we+2]-r[we-2];St+=ql($e*$e+Se*Se+ht*ht),r[we+3]=St}const Ho=(St-S*Sn(0,St-ar))/en;let Vt=4;for(let we=0;we<=en;we++){const $e=we*Ho,Se=we*4;for(;Vt<n-4&&r[Vt+3]<$e;)Vt+=4;const ht=bs(($e-r[Vt-1])/Sn(1e-7,r[Vt+3]-r[Vt-1]));for(let vt=0;vt<3;vt++)s[Se+vt]=r[Vt-4+vt]*(1-ht)+r[Vt+vt]*ht;s[Se+3]=we===0||we===en?.008:p3(we)*(Rc(we)?1:-1)}i.set(0,0,1),c.identity();for(let we=0;we<=en;we++){const $e=we*4,Se=Sn($e-4,0),ht=Y1($e+4,n-4);o.set(s[Se]-s[ht],s[Se+1]-s[ht+1],s[Se+2]-s[ht+2]).normalize(),c.premultiply(l.setFromUnitVectors(i,o)),c.toArray(s,n+$e),i.copy(o)}a.needsUpdate=!0}return{update:v,dispose(){a.dispose()}}}const M4=`precision highp float;
precision highp int;
uniform vec3 waterCenter,sunDir;
uniform float clockTime,night,lift,poolLevel;
uniform vec2 fluxPixels;
uniform sampler2D interfaces,freeSurface;
in vec2 uv;
layout(location=0) out vec4 transmitted;
layout(location=1) out vec4 reflected;
#ifdef FOCUSED
layout(location=2) out vec4 ellipses;
#endif
#define ORBIT_CAST
#include <receivers>
#include <slopes>
#include <landing>

// The sign of the power selects wall/deck (+) or vault (-).
vec4 receiver(vec3 p,vec3 ray,float power){
  if(ray.y<-.065&&p.y>poolLevel){
    // A third Snell event when a ray from the lens meets the pool.
    float t=(poolLevel-p.y)/ray.y;
    vec2 a=p.xz+t*ray.xz;
    vec2 uv=(a-orbitPoolMid)/vec2(10.,25.)+.5;
    // A grazing ray can pass over water at the nominal waterline but
    // hit the dry rim first, especially once the basin has drained.
    vec2 rim=p.xz+ray.xz*max(.0,p.y)/(-ray.y);
    if(all(lessThan(abs(uv-.5),vec2(.5)))&&all(lessThan(abs(rim-orbitPoolMid),vec2(5.,12.5)))){
      vec4 wave=textureLod(freeSurface,uv,0.);
      if(wave.y<.55)return vec4(0.);
      t=max(.0,(wave.w-p.y)/ray.y);
      a=p.xz+t*ray.xz;
      vec3 n=poolDetail(vec3(a.x,wave.w,a.y),normalize(wave.xyz),clockTime,.135);
      float c=-dot(n,ray);
      if(c<.02)return vec4(0.);
      vec3 wet=refract(ray,n,1./orbitIOR);
      float d=(2.8+wave.w)/max(.1,-wet.y);
      vec2 bed=a+d*wet.xz;
      if(any(greaterThan(abs(bed-orbitPoolMid),vec2(5.,12.5))))return vec4(0.);
      float f=(1.-orbitFresnel(c))*exp(-.097*d);
      return vec4(bed+orbitReturnOffset,t+d,power*f);
    }
  }
  if(ray.y>.17){
    vec3 crown=orbitCrown(p,ray);
    if(crown.z>.0&&all(lessThan(abs(crown.xy),orbitVaultSpan*.5)))
      return vec4(crown,-power);
  }
  // Continue around the other two sides of the deck, then up the
  // clock wall. Each chart's scale compensates for its packing density.
  float wall=(p.z+28.5)/max(.0001,-ray.z);
  float deck=ray.y<-.001&&p.y>0.?-p.y/ray.y:1e4;
  float t=min(wall,deck);
  vec3 q=p+t*ray;
  if(t<26.&&q.x>=-7.5&&q.x<=(q.y<3.45?9.1:12.5)){
    if(q.z<=-25.&&q.y<=10.9)return vec4(orbitEnd(q),t,power*orbitEndScale);
    if(q.x<=-5.&&q.z<=0.&&t==deck)return vec4(orbitWest(q),t,power*orbitWestScale);
  }
  return vec4(orbitBank(p,ray),power);
}

// A finite pencil of rays, in metres on the receiver. The integrated
// density of the truncated Gaussian is .174 times its diameter squared.
vec4 packet(vec4 hit,out vec2 axis){
  axis=vec2(0.);
  vec2 du=dFdx(hit.xy),dv=dFdy(hit.xy);
  bool high=hit.w<0.;
  float power=abs(hit.w);
  vec2 span=high?orbitVaultSpan:orbitBankSpan;
  vec2 coord=2.*hit.xy/span;
  if(power<.0001||hit.z<=0.||any(greaterThan(abs(coord),vec2(1.))))return vec4(0.);
  vec2 pixels=vec2(textureSize(interfaces,0))*vec2(.5,1.);
  float cell=orbitBeamSpan.x*orbitBeamSpan.y/(pixels.x*pixels.y);
  vec2 density=fluxPixels/span;
  float scale=density.x*density.y;
#ifdef FOCUSED
  // Propagate the beam covariance in receiver pixels. At a fold one
  // direction compresses while the other stretches along the filament.
  // The two diameters and the principal direction specify that ellipse.
  vec2 a=du*density,b=dv*density;
  vec2 blur=(.47*sqrt(cell)+.0026*hit.z)*density;
  vec2 diag=blur*blur+.191*(a*a+b*b);
  float crossTerm=.191*(a.x*a.y+b.x*b.y);
  float gap=length(vec2(diag.x-diag.y,2.*crossTerm));
  float major=.5*(diag.x+diag.y+gap);
  float minor=max(major/256.,major-gap);
  vec2 direction=diag.x>diag.y?vec2(major-diag.y,crossTerm):vec2(crossTerm,major-diag.x);
  float x=max(4.,6.*sqrt(major)),y=max(3.5,6.*sqrt(minor));
  float exposure=power*cell*scale/(.174*x*y);
  if(exposure<.0002)return vec4(0.);
  // Limit overdraw to less than the original 32x32 square. Attenuate
  // using the *full* area, so clipping the wings of a diffuse beam
  // can never promote it to a bright dot.
  x=min(x,74.);
  y=min(y,26.);
  float crop=min(1.,sqrt(980./(x*y)));
  axis=(gap>.00001?normalize(direction):vec2(1.,0.))*(x*crop);
  float size=y*crop;
#else
  float spread=max(length(du),length(dv));
  float stepArea=abs(du.x*dv.y-du.y*dv.x);
  float sigma=.72*sqrt(cell)+.003*hit.z;
  float diameter=6.*sqrt(scale*(sigma*sigma+.217*spread*spread));
  float size=clamp(diameter,4.,32.);
  power*=1.-smoothstep(cell*12.,cell*32.,stepArea);
  power*=1.-smoothstep(size,2.*size,diameter);
  float exposure=power*cell*scale/(.174*size*size);
#endif
  return vec4(coord,size,high?-exposure:exposure);
}

void traceLens(out vec4 through,out vec4 bounce){
  through=vec4(0.);
  bounce=vec4(0.);
  mat3 frame=orbitBeamFrame(sunDir,night);
  vec4 entry=textureLod(interfaces,uv*vec2(.5,1.),0.);
  if(dot(entry.xyz,entry.xyz)<.25)return;
  vec3 local=vec3((uv-.5)*orbitBeamSpan,entry.w);
  vec3 p=waterCenter+frame*local;
  vec3 n=lensDetail(p,normalize(entry.xyz),clockTime,.102);
  bool dark=night>.39;
  vec3 incident=-sunDir;
  float power=smoothstep(.09,.63,lift);
  if(dark){
    // Undo the bend at the pool to find the footprint of the closest
    // projector. Refract through the actual swimmer-disturbed sheet.
    vec2 lamp=orbitLamp(p.xz),source=orbitProjector(lamp);
    vec2 foot=orbitLampFoot(p,source,poolLevel);
    vec4 wave=textureLod(freeSurface,(foot-orbitPoolMid)/vec2(10.,25.)+.5,0.);
    float covered=smoothstep(.25,.88,wave.y)*(1.-smoothstep(.047,.19,length(wave.xz)));
    vec3 base=normalize(mix(orbitZenith,wave.xyz,covered));
    vec3 top=vec3(foot.x,mix(poolLevel,wave.w,covered),foot.y);
    vec3 beam=normalize(vec3(foot.x-source.x,9.+top.y,foot.y-source.y));
    float group=orbitLampGroup(p.xz,lamp);
    vec3 air=refract(beam,-poolDetail(top,base,clockTime,.14),orbitIOR);
    incident=normalize(mix(orbitZenith,air,group));
    power*=smoothstep(.42,.94,night)*(.13+.87*orbitLampWeight(foot-lamp)*group);
  }else{
    power*=orbitAperture(p,sunDir)*(1.-smoothstep(.01,.35,night));
  }
  float c=-dot(n,incident);
  if(c<=.01)return;
  if(power<.005)return;
  float f=orbitFresnel(c);
  bounce=receiver(p,reflect(incident,n),power*f*(dark?1.6:4.));
  vec3 wet=refract(incident,n,1./orbitIOR);
  vec3 d=transpose(frame)*wet;
  float t=0.;
  vec4 exitPoint;
  // Back-surface depth is parameterized along the incident direction.
  // Iterate against its actual tangent planes after the first bend.
  for(int i=0;i<4;i++){
    vec3 q=local+t*d;
    vec2 st=q.xy/orbitBeamSpan+.5;
    if(any(greaterThan(abs(st-.5),vec2(.499))))return;
    exitPoint=textureLod(interfaces,vec2(.5+.5*st.x,st.y),0.);
    float facing=dot(exitPoint.xyz,frame[2]);
    float along=dot(exitPoint.xyz,wet);
    if(facing<=.01||along<=.02)return;
    float coverage=length(exitPoint.xyz);
    float correction=(exitPoint.w/coverage-q.z)*facing/max(.21,along);
    t=clamp(t+correction,.0,11.);
    if(i==3)power*=smoothstep(.24,.88,coverage)*(1.-smoothstep(.025,.19,abs(correction)));
  }
  if(t<.025)return;
  vec3 end=p+t*wet;
  vec3 normal=lensDetail(end,normalize(exitPoint.xyz),clockTime,.105);
  vec3 air=refract(wet,-normal,orbitIOR);
  float cosine=dot(air,normal);
  if(cosine<=.01)return;
  float throughput=(1.-f)*(1.-orbitFresnel(cosine))*exp(-.158*t);
  through=receiver(end,air,power*throughput*(dark?.62:.91));
}

void main(){
  vec4 through,bounce;
  traceLens(through,bounce);
  // Resolve differentials together across each quad, including rays
  // that left the volume early or met total internal reflection.
  vec2 a,b;
  transmitted=packet(through,a);
  reflected=packet(bounce,b);
#ifdef FOCUSED
  ellipses=vec4(a,b);
#endif
}
`,L4=`
precision highp float;
precision highp int;
in vec3 position,normal;
uniform vec3 waterCenter,sunDir;
uniform float night;
out vec4 samplePoint;
#define ORBIT_CAST
#include <receivers>
void main(){
  // Fill both halves of the atlas from the same closed surface. Reversing
  // depth on the right keeps the last interface instead of the first.
  vec3 p=transpose(orbitBeamFrame(sunDir,night))*(position-waterCenter);
  float signZ=gl_InstanceID==0?1.:-1.;
  samplePoint=vec4(normal,p.z);
  gl_Position=vec4(p.xy*vec2(1.,2.)/orbitBeamSpan-vec2(.5*signZ,0.),p.z*signZ/8.,1.);
}`,T4=`
precision highp float;
precision highp int;
uniform sampler2D transmitted,reflected;
flat out vec2 energy;
#ifdef FOCUSED
uniform sampler2D ellipses;
uniform vec2 fluxPixels;
out vec2 ellipseUV;
#endif
void main(){
#ifdef FOCUSED
  // The GPU renderer submits one four-vertex strip per photon.
  // Orient that strip along the beam, so a stretched caustic still
  // has a small raster footprint and keeps its thin transverse axis.
  int id=gl_InstanceID;
#else
  int id=gl_VertexID;
#endif
  ivec2 size=textureSize(transmitted,0);
  int i=id/2;
  ivec2 q=ivec2(i%size.x,i/size.x);
  vec4 hit=id%2==0?texelFetch(transmitted,q,0):texelFetch(reflected,q,0);
  gl_Position=hit.z>0.?vec4(hit.xy,0.,1.):vec4(-3.,-3.,0.,1.);
  energy=max(vec2(-hit.w,hit.w),0.);
#ifdef FOCUSED
  if(hit.z<=0.)return;
  vec4 axes=texelFetch(ellipses,q,0);
  vec2 major=id%2==0?axes.xy:axes.zw;
  vec2 minor=normalize(vec2(-major.y,major.x))*hit.z;
  ellipseUV=vec2(gl_VertexID&1,gl_VertexID>>1)-.5;
  gl_Position.xy+=2.*(major*ellipseUV.x+minor*ellipseUV.y)/fluxPixels;
#else
  gl_PointSize=hit.z;
#endif
}`,S4=`
precision highp float;
flat in vec2 energy;
#ifdef FOCUSED
in vec2 ellipseUV;
#endif
out vec4 result;
void main(){
#ifdef FOCUSED
  vec2 d=ellipseUV;
#else
  vec2 d=gl_PointCoord-.5;
#endif
  result=vec4(0.,0.,energy*max(.0,exp(-17.65*dot(d,d))-.004));
}`;function P4(e,t,n,s,r){const a=t?112:208,o=t?"":`#define FOCUSED
`,i=new ds(a*2,a,{type:Oi,depthBuffer:!0}),c=new ds(a,a,{type:Oi,depthBuffer:!1,count:t?2:3,minFilter:cl,magFilter:cl});i.texture.name="Apesanteur • interfaces",c.textures[0].name="Apesanteur • transmitted rays",c.textures[1].name="Apesanteur • reflected rays",t||(c.textures[2].name="Apesanteur • lens footprints");const l=new Mc;l.instanceCount=2;const f=new $n(l,Vn(r(L4),s,e,{side:Oa}));f.frustumCulled=!1;const h=Wr(o+r(M4),{...e,interfaces:I(i.texture)}),d=new Jf(new kc,Vn(o+T4,o+S4,{transmitted:I(c.textures[0]),reflected:I(c.textures[1]),...t?{}:{ellipses:I(c.textures[2]),fluxPixels:e.fluxPixels}},n));d.frustumCulled=!1,d.geometry.setDrawRange(0,a*a*2);function m(u,b,v,x){l.index||(l.setIndex(v.mass.index),l.setAttribute("position",v.mass.attributes.position),l.setAttribute("normal",v.mass.attributes.normal)),l.setDrawRange(0,v.mainCount),e.waterCenter.value=v.center,d.visible=x.lift>.09,d.visible&&(u.setRenderTarget(i),u.render(f,b),h.render(u,c))}function p(){for(const u of[l,f.material,h.material,d.geometry,d.material,i,c])u.dispose()}return{photons:d,update:m,dispose:p,interfaces:i.texture,warm:{interfaces:i,packets:c,mesh:f,transport:h}}}const R4=`// Solve the positive root on the upper half of the ceramic barrel.
vec3 orbitCrown(vec3 start,vec3 ray){
  vec2 org=(start.xy-vec2(2.5,orbitEave))/orbitVaultRadii;
  vec2 dir=ray.xy/orbitVaultRadii;
  float a=max(.0001,dot(dir,dir)),b=dot(org,dir);
  float c=dot(org,org)-1.;
  float disc=b*b-a*c;
  float t=clamp((sqrt(max(.0,disc))-b)/a,0.,20.);
  vec3 hit=start+t*ray;
  if(hit.z>5.){
    // The arch stops this beam before it reaches the ceramic barrel.
    t=(5.-start.z)/max(.001,ray.z);
    hit=start+t*ray;
    bool upper=hit.y>orbitEave-.35&&abs(hit.x-2.5)<orbitVaultRadii.x;
    return vec3(orbitEntryArch(hit),upper?t:0.);
  }
  bool valid=hit.y>orbitEave&&disc>0.&&t<20.;
  return vec3(hit.xz-orbitVaultMid,valid?t:0.);
}

// Unfold both banks around their shared vertical. Where the weightless
// lens bends a ray below horizontal, continue the image onto terrazzo.
vec3 orbitBank(vec3 start,vec3 ray){
  vec2 times=(vec2(9.1,5.)-start.xz)/max(ray.xz,vec2(.001));
  float t=min(28.,min(times.x,times.y));
  if(ray.y<-.001)t=min(t,max(.0,start.y)/(-ray.y));
  vec3 hit=start+t*ray;
  // A second wall sits 3.4 m behind the changing stalls, above the
  // promenade. Only light that cleared its brass rail reaches it.
  if(hit.x>=9.099&&hit.y>3.45){
    float t2=(12.5-start.x)/max(.001,ray.x);
    float lip=start.y+(7.55-start.x)*ray.y/max(.001,ray.x);
    vec3 high=start+t2*ray;
    bool lit=lip>3.45&&t2<min(28.,times.y)&&high.y>3.45&&high.y<orbitEave;
    return vec3(vec2(9.1+high.y,high.z)-orbitBankMid,lit?t2:0.);
  }
  bool east=hit.x-9.1>hit.z-5.;
  vec2 unfolded=east?vec2(hit.x+hit.y,hit.z):vec2(hit.z+4.1+hit.y,14.1-hit.x);
  return vec3(unfolded-orbitBankMid,t<28.&&hit.y>=-.01&&hit.y<orbitEave?t:0.);
}
`,u3=`// Short-wave slope spectrum shared with the photons. The mesh carries
// the swell, swimmer and impact. Fade each band as soon as it becomes
// too small for the receiver's footprint (metres per pixel or photon).
vec3 poolDetail(vec3 p,vec3 n,float t,float footprint){
  // Displace wave phase by the long recirculating currents. The two
  // reflected wave trains arrive at different angles and frequencies.
  vec2 q=p.xz;
  t*=.69;
  q+=.28*sin(q.yx*vec2(.93,1.41)+vec2(.63,-.76)*t)
    +.155*cos(mat2(.71,-1.53,1.92,.81)*q+vec2(-.41,.82)*t);
  vec4 band=1.-smoothstep(vec4(.103,.071,.032,.012),vec4(.36,.215,.119,.053),vec4(footprint));
  vec4 a=cos(q.x*vec4(5.1,-7.6,1.31,11.4)+q.y*vec4(-3.4,-2.19,9.3,1.48)
    -t*vec4(7.75,8.82,9.63,10.62)+vec4(0.,.37,4.5,3.1))*
      vec4(.011,.011,.009,.011)*band.x;
  vec4 b=cos(q.x*vec4(7.5,-11.3,-8.7,-13.5)+q.y*vec4(10.36,9.24,-14.1,-12.63)
    -t*vec4(11.22,12.02,12.74,13.49)+vec4(1.2,3.2,.7,4.7))*
      vec4(.0115,.012,.010,.009)*band.y;
  vec4 c=cos(q.x*vec4(21.6,-2.6,-24.1,18.33)+q.y*vec4(-.65,-23.4,12.53,-24.)
    -t*vec4(14.61,15.23,16.4,17.38)+vec4(.3,2.,4.,1.35))*
      vec4(.008,.008,.007,.006)*band.z;
  vec4 d=cos(q.x*vec4(-33.,11.1,33.05,-60.1)+q.y*vec4(-16.,40.7,-43.2,35.2)
    -t*vec4(19.18,20.5,23.32,26.55)+vec4(0.,.89,3.5,5.45))*
      vec4(.004,.004,.0035,.003)*band.w;
  vec2 slope=vec2(
      dot(a,vec4(.832,-.961,.14,.992))+dot(b,vec4(.587,-.774,-.525,-.73))
     +dot(c,vec4(.999,-.11,-.888,.607))+dot(d,vec4(-.90,.263,.608,-.863)),
      dot(a,vec4(-.555,-.277,.99,.129))+dot(b,vec4(.810,.633,-.851,-.683))
     +dot(c,vec4(-.03,-.994,.461,-.795))+dot(d,vec4(-.436,.965,-.794,.505)));
  // Capillary rise along the four tiled edges.
  vec2 nearWall=vec2(5.,12.5)-abs(p.xz+vec2(0.,12.5));
  slope+=.23*sign(p.xz+vec2(0.,12.5))*exp(-168.*max(nearWall,vec2(0.)));
  return normalize(n-vec3(slope.x,0.,slope.y));
}

// Project the gradient of a 3D travelling field into the tangent plane.
// No longitude seam or poles when the neck twists and turns inside out.
vec3 lensDetail(vec3 p,vec3 n,float t,float footprint){
  vec3 q=p+.074*sin(p.yzx*1.73+vec3(.4,-.85,.695)*t);
  vec4 a=cos(q.x*vec4(4.8,-9.7,12.4,21.)+q.y*vec4(-8.6,7.5,21.,-42.)
    +q.z*vec4(3.8,12.9,-22.5,-15.)-t*vec4(1.02,1.88,3.23,5.36));
  a*=vec4(.008,.0055,.004,.0025)*(1.-smoothstep(vec4(.1,.06,.035,.018),
      vec4(.33,.2,.09,.056),vec4(footprint)));
  vec3 slope=vec3(dot(a,vec4(.455,-.545,.37,.426)),dot(a,vec4(-.814,.42,.632,-.853)),
    dot(a,vec4(.36,.724,-.678,-.305)));

  // A second, crossing train carried by the slow recirculation.
  // Fade fully at the coarser photon spacing to conserve its flux.
  vec3 q2=q+.092*sin(q.zxy*3.23+vec3(.71,-.25,.34)*t);
  vec4 b=cos(q2.x*vec4(9.4,-9.4,26.1,-34.4)+q2.y*vec4(4.4,17.8,-16.7,37.8)
       +q2.z*vec4(-6.8,-7.9,-6.2,-21.6)+t*vec4(.84,1.29,-2.94,4.52));
  b*=vec4(.009,.007,.0045,.003)*(1.-smoothstep(vec4(.035,.026,.018,.011),vec4(.101,.087,.071,.043),vec4(footprint)));
  slope+=vec3(dot(b,vec4(.756,-.435,.826,-.618)),dot(b,vec4(.354,.823,-.529,.68)),
            dot(b,vec4(-.547,-.365,-.196,-.389)));
  return normalize(n-slope+n*dot(n,slope));
}
`,Ic=`// R and G are two planes normal to the pool's vertical, recentered along
// the refracted ray. B wraps the vault and the arch above the green door.
// A unwraps the changing-room
// side of the deck, continuing up the wall and around the near corner.
// The right half of A receives light that traversed the detached mass.
// The strip above the bed holds the clock wall and the remaining deck.
const vec2 orbitPoolSpan=vec2(10.65,25.65);
const vec2 orbitBeamSpan=vec2(11.8,11.);
const vec2 orbitVaultSpan=vec2(20.,37.5);
const vec2 orbitBankSpan=vec2(23.5,51.2);
const vec2 orbitBankMid=vec2(15.75,-2.9);
const vec2 orbitReturnOffset=vec2(22.,0.)-orbitBankMid;
const vec2 orbitPoolMid=vec2(0.,-12.5);
const vec2 orbitVaultMid=vec2(2.5,-9.75);
const vec3 orbitZenith=vec3(0.,1.,0.);
const float orbitIOR=1.3333;
const float orbitShallow=1.02;

// Continue the vault chart down the end wall. A top-down lookup on
// this vertical surface would repeat one row for its entire height.
vec2 orbitEntryArch(vec3 p){
  float x=(p.x-2.5)/orbitVaultRadii.x;
  float arch=orbitEave+orbitVaultRadii.y*sqrt(max(0.,1.-x*x));
  return vec2(p.x,5.+max(.0,arch-p.y))-orbitVaultMid;
}

// Continue the deep end of the deck around the corner and up behind
// the clock. Leave room for the long strip beneath the bronze arches.
const float orbitEndScale=.47;
vec2 orbitEnd(vec3 p){
  return vec2(20.31+orbitEndScale*(p.y-25.-p.z),p.x+8.73)-orbitBankMid;
}
const float orbitWestScale=.8;
vec2 orbitWest(vec3 p){
  return vec2(24.7+p.x,21.23+orbitWestScale*p.z)-orbitBankMid;
}

// First the sun, then the submerged projectors. The silhouette of the
// rolled shoulder must stay inside both half-images as the axis changes.
mat3 orbitBeamFrame(vec3 sun,float state){
  vec3 forward=state>.39?vec3(0.,1.,0.):-sun;
  vec3 right=normalize(vec3(-sun.z,0.,sun.x));
  return mat3(right,cross(forward,right),forward);
}

// Eight recessed lamps. Continue their optical axes to the virtual
// sources at y=-9, then undo the angular magnification at the pool
// surface to find where each ray left the pool.
vec2 orbitLamp(vec2 xz){
  return vec2(xz.x<0.?-2.5:2.5,-5.*clamp(round(-xz.y*.2),1.,4.));
}
vec2 orbitProjector(vec2 lamp){
  return lamp-vec2(.147*lamp.x,.066*(lamp.y+12.5));
}
vec2 orbitLampFoot(vec3 p,vec2 source,float level){
  float run=orbitIOR*max(0.,p.y-level);
  return mix(p.xz,source,run/(run+9.+level));
}
float orbitLampWeight(vec2 offset){
  return 1.-smoothstep(.8,2.43,length(offset));
}
float orbitLampGroup(vec2 xz,vec2 lamp){
  // Adjacent pencils overlap in their penumbra. Blend back to the
  // vertical at a shared edge, without adding seams past the last lamp.
  float dz=abs(clamp(xz.y,-20.,-5.)-lamp.y);
  return smoothstep(.0,.53,min(abs(xz.x),2.5-dz));
}

// Radius and centre measured on the clear side of the bronze putty bead.
// The railing sits a third of a metre in front of the arch. Keep its
// parallax and finite penumbra even for the near-horizontal solar rays.
float orbitAperture(vec3 p,vec3 dir,float footprint){
  bool deep=(28.5+p.z)*(-dir.x)<(7.5+p.x)*(-dir.z);
  vec2 d=deep?dir.yx/max(-dir.z,.01):dir.yz/max(-dir.x,.01);
  float range=deep?28.5+p.z:7.5+p.x;
  vec2 yz=(deep?p.yx:p.yz)+range*d;
  float blur=.012+.006*range+footprint;
  vec2 corner=max(yz-vec2(orbitSpring,deep?-1.73:.1),0.);
  float opening=min(yz.x-.426,4.675-length(corner));
  float bay=deep?5.3:33.5/6.;
  float base=deep?7.5:28.5;
  float jamb=abs(mod(yz.y+base+.5*bay,bay)-.5*bay)-.14;
  float cover=smoothstep(-blur,blur,min(jamb,opening));
  vec2 rail=yz-.327*d;
  float post=abs(mod(rail.y+base+.125*bay,.25*bay)-.125*bay);
  float bar=1.-smoothstep(.0,.023+blur,abs(rail.x-.986));
  float baluster=1.-smoothstep(.0,.012+blur,post);
  return cover*(1.-bar*min(1.,.037/blur))*
    (1.-baluster*min(1.,.015/blur)*(1.-smoothstep(.955,1.01,rail.x)));
}
float orbitAperture(vec3 p,vec3 dir){
  return orbitAperture(p,dir,0.);
}

float orbitFresnel(float c){
  float t=sqrt(1.-(1.-c*c)/(orbitIOR*orbitIOR));
  vec2 r=(vec2(c,t)-orbitIOR*vec2(t,c))/(vec2(c,t)+orbitIOR*vec2(t,c));
  return .5*dot(r,r);
}

#ifndef ORBIT_CAST
uniform sampler2D orbitFlux,orbitInterfaces;
uniform vec3 orbitLensCenter;

// The interface atlas also tells us which solar rays were redirected
// before reaching the wall or the sheet. Test both depths so the pool
// does not lose sunlight when the mass floats clear of the beam.
float orbitLensVisibility(vec3 p){
  if(p.x>12.5)return 1.;
  if(lift<=.09||night>=.38)return 1.;
  vec3 d=transpose(orbitBeamFrame(sunDir,night))*(p-orbitLensCenter);
  vec2 uv=d.xy/orbitBeamSpan+.5;
  if(any(greaterThan(abs(uv-.5),vec2(.495))))return 1.;
  vec4 a=textureLod(orbitInterfaces,uv*vec2(.5,1.),0.);
  vec4 b=textureLod(orbitInterfaces,uv*vec2(.5,1.)+vec2(.5,0.),0.);
  float wet=max(.0,min(d.z,b.w)-a.w);
  float coverage=smoothstep(.07,.96,dot(a.xyz,a.xyz))*smoothstep(.09,.63,lift);
  float redirected=1.-exp(-2.3*wet);
  return 1.-.91*redirected*coverage*(1.-smoothstep(.24,.38,night));
}

float orbitFold(vec2 flux,float depth){
  float w=smoothstep(orbitShallow,2.8+poolLevel,depth);
  return mix(1.,mix(flux.g,flux.r,w),smoothstep(.0,.92,depth));
}

vec3 orbitPoolLight(vec3 p,vec3 n,float pitch,float width,out vec3 directed){
  float depth=poolLevel-p.y;
  vec3 wet=-refract(-sunDir,orbitZenith,1./orbitIOR);
  float distanceToAir=depth/wet.y;
  vec2 entry=p.xz+distanceToAir*wet.xz;
  vec2 uv=(entry-orbitPoolMid)/orbitPoolSpan+.5;
  float lod=log2(max(1.,max(.76*pitch,.006+.0023*depth)*width/orbitPoolSpan.x));
  vec3 absorb=exp(-vec3(.133,.077,.068)*distanceToAir);
  vec3 light=vec3(0.);
  float nl=max(0.,dot(wet,n));
  if(night<.999&&nl>.001&&all(lessThan(abs(uv-.5),vec2(.5)))){
    // Integrate the changing angular size of the solar disc and split
    // the spectrum slightly after a long run through clear water.
    vec3 top=vec3(entry.x,poolLevel,entry.y);
    float beam=orbitAperture(top,sunDir)*orbitLensVisibility(top);
    vec2 f=textureLod(orbitFlux,uv,lod).rg;
    vec3 focus=vec3(orbitFold(f,depth));
    if(beam>.015&&depth>.47&&lod<2.15){
      // Refraction compresses the solar disc in the plane of incidence.
      // Resolve that ellipse only where a texel is smaller than the disc.
      if(width>=600.){
        vec2 along=normalize(wet.xz);
        float r=max(.43*orbitPoolSpan.x/width,distanceToAir*.0013);
        float t=max(.65*orbitPoolSpan.x/width,distanceToAir*.0027);
        vec2 a=r*along/orbitPoolSpan,b=t*vec2(along.y,-along.x)/orbitPoolSpan;
        float f0=orbitFold(textureLod(orbitFlux,uv+a,lod).rg,depth);
        float f1=orbitFold(textureLod(orbitFlux,uv-a,lod).rg,depth);
        float f2=orbitFold(textureLod(orbitFlux,uv+b,lod).rg,depth);
        float f3=orbitFold(textureLod(orbitFlux,uv-b,lod).rg,depth);
        float mean=.15*(f0+f1+f2+f3)+.4*focus.g;
        float prism=(f0-f1)*distanceToAir*.00041/r;
        // At close range reject the broad wash around a fold while
        // preserving the energy gradient across its thin leading edge.
        float local=orbitFold(textureLod(orbitFlux,uv,lod+1.85).rg,depth);
        vec3 filtered=max(vec3(0.),mean+.52*(mean-local)+vec3(prism,0.,-prism));
        focus=mix(filtered,focus,smoothstep(.67,2.15,lod));
      }else{
        vec2 delta=wet.xz*(.0014*distanceToAir)/orbitPoolSpan;
        focus.r=orbitFold(textureLod(orbitFlux,uv+delta,lod).rg,depth);
        focus.b=orbitFold(textureLod(orbitFlux,uv-delta,lod).rg,depth);
      }
    }
    float incident=sunDir.y*(1.-orbitFresnel(sunDir.y));
    // The brightest narrow folds are smaller than a photon cell.
    // Restore their peak radiance with a shoulder on integrated energy.
    focus=min(focus,vec3(8.));
    vec3 cusp=max(vec3(.0),focus-1.66);
    focus=.048*focus+cusp*(.611+.249*cusp);
    light=sunPower*vec3(1.94,1.,.748)*absorb*(nl*incident*beam/wet.y)*focus;
  }
  if(lift>.09&&p.y< -1.93&&n.y>.01){
    vec2 spot=(p.xz+orbitReturnOffset)/orbitBankSpan+.5;
    float sharp=textureLod(orbitFlux,spot,max(.0,lod-.64)).a;
    float visible=(1.-smoothstep(-2.78,-1.93,p.y))*max(.0,n.y);
    vec3 source=sunPower*vec3(.87,.83,.77)+vec3(.052,1.1,1.33)*night;
    light+=source*(visible*min(sharp,3.));
  }
  // Retain the focused part for the swimmer shadow. The broad return
  // below still reaches a receiver when the swimmer crosses the beam.
  directed=light;
  // Light from the bright planet reaches the water behind the narrow
  // shadows of the ribs. The same moving folds break up the cyan return
  // from the submerged lenses when the sun disappears.
  vec2 top=(p.xz-orbitPoolMid)/orbitPoolSpan+.5;
  vec2 field=textureLod(orbitFlux,top,max(.92,lod+.21)).rg;
  float broad=orbitFold(field,depth);
  broad=.18*broad+1.45*max(.0,broad-mix(1.69,1.38,night));
  vec3 fill=mix(vec3(.018,.041,.047),vec3(.002,.023,.032),night);
  float facing=.49+.51*max(0.,n.y);
  return light+fill*facing*(.12+.94*min(broad,11.));
}

// A local diffuse return, measured from the current transport maps.
// The coarse levels integrate patches of roughly a metre on the vault
// and bed. Weight their light by the apparent area of the lifted water
// and the cosine seen by the receiving surface, including moving props.
vec3 orbitLensBounce(vec3 p,vec3 n,float width){
  if(lift<=.09||bounce<=0.)return vec3(0.);
  vec3 v=orbitLensCenter-p;
  float d2=dot(v,v);
  float cosine=clamp((dot(v,n)+.92)*inversesqrt(d2+1.),0.,1.);
  if(d2>182.||cosine<=0.)return vec3(0.);
  vec2 q=mix(orbitLensCenter.xz,p.xz,.4);
  vec2 uv=(q-orbitVaultMid)/orbitVaultSpan+.5;
  float dome=textureLod(orbitFlux,uv,log2(width*.96/orbitVaultSpan.x)).b;
  float bed=0.;
  if(width>=600.){
    vec2 floorPoint=clamp(q,vec2(-3.65,-23.65),vec2(3.65,-1.35));
    vec2 spot=(floorPoint+orbitReturnOffset)/orbitBankSpan+.5;
    bed=textureLod(orbitFlux,spot,log2(width*.72/orbitBankSpan.x)).a;
  }
  float flux=.5+min(2.35,3.6*dome+2.1*bed);
  float solid=8.2/(8.2+d2);
  float shelter=smoothstep(7.16,9.26,p.x)*(1.-smoothstep(3.07,4.45,p.y));
  float gain=cosine*solid*(1.-.85*shelter)*(1.-smoothstep(118.,182.,d2));
  vec3 color=sunPower*vec3(.026,.122,.136)+vec3(.012,.205,.235)*night;
  return color*(gain*flux*bounce*smoothstep(.09,.78,lift));
}

vec3 orbitBankLight(vec2 hit,float visible,float pixelWidth,float width){
  if(visible<=0.)return vec3(0.);
  vec2 uv=hit/orbitBankSpan+.5;
  float lod=log2(max(1.,max(pixelWidth,.032)*width/orbitBankSpan.x));
  float fine=textureLod(orbitFlux,uv,lod).a;
  float wide=textureLod(orbitFlux,uv,lod+2.05).a;
  float focus=.13*fine+1.56*max(.0,fine-.98*wide);
  return (sunPower+vec3(.24,2.63,2.92)*night)*(visible*min(2.67,focus));
}

vec3 orbitCaustics(vec3 p,vec3 n,out vec3 directed){
  directed=vec3(0.);
  if(p.x>12.5||p.x< -7.62||p.z< -28.65||p.z>5.58)return vec3(0.);
  float pitch=max(length(dFdx(p)),length(dFdy(p)));
  float width=float(textureSize(orbitFlux,0).x);
  if(p.y<poolLevel){
    if(abs(p.x)>5.035||abs(p.z+12.5)>12.535||p.y< -2.83)return vec3(0.);
    return orbitPoolLight(p,n,pitch,width,directed);
  }
  vec3 spill=orbitLensBounce(p,n,width);
  bool back=p.z< -27.85&&n.z>max(.15,abs(n.y));
  bool endDeck=p.z< -25.&&p.x<9.1&&p.y<.15;
  if(back||endDeck){
    vec3 end=back?vec3(p.xy,-28.5):vec3(p.x,.0,p.z);
    float face=back?n.z:n.y;
    directed=orbitBankLight(orbitEnd(end),face*smoothstep(.09,.23,lift),pitch,width);
    return spill+directed;
  }
  if(p.x< -5.&&p.z<=.0&&p.y<.15){
    directed=orbitBankLight(orbitWest(p),n.y*smoothstep(.09,.23,lift),pitch,width);
    return spill+directed;
  }
  if(p.y>orbitEave-.35){
    // The renderer uses the same ellipse as the crown projection. At
    // the sides of the room its normal is almost horizontal.
    bool entry=p.z>4.58&&-n.z>max(.15,abs(n.y));
    vec2 chart=entry?orbitEntryArch(p):p.xz-orbitVaultMid;
    vec2 uv=chart/orbitVaultSpan+.5;
    float footprint=mix(.08,width>=600.?.046:.064,night);
    float lod=log2(max(1.,max(pitch,footprint)*width/orbitVaultSpan.x));
    float sharp=textureLod(orbitFlux,uv,lod).b;
    // Keep the surrounding patch broad as the focused core narrows.
    float wide=textureLod(orbitFlux,uv,lod+2.42+.44*night).b;
    float fold=max(.0,sharp-.98*wide);
    // The small projector apertures preserve a much tighter core than
    // the broad sky. Keep the penumbra dark between crossing folds.
    float crest=night*smoothstep(.038,.182,fold);
    float focus=(.28-.17*night)*sharp+(1.12+1.52*crest)*fold+.48*max(.0,fold-.43);
    vec2 lamps=clamp(p.xz,vec2(-2.5,-20.),vec2(2.5,-5.));
    vec3 projected=vec3(lamps.x-p.x,-p.y,lamps.y-p.z);
    vec3 light=mix(vec3(-.045*p.x,-1.,-.15),projected/p.y,night);
    float weight=max(0.,dot(n,normalize(light)));
    vec3 tint=mix(vec3(1.,.608,.357),vec3(.016,.99,1.13),night);
    directed=tint*(weight*smoothstep(orbitEave-.35,orbitEave+.43,p.y)*min(7.5,focus));
    return spill+directed;
  }
  bool upper=p.x>11.77&&p.y>3.45;
  if((p.x<4.&&p.z<-.1)||(p.x>9.68&&!upper))return spill;
  // The same corner bisector as orbitBank, including the open floor
  // between the coping and the threshold of the service door.
  bool front=p.z-5.>p.x-9.1;
  vec2 q=front?vec2(p.z+4.1,14.1-p.x):p.xz;
  float wall=smoothstep(7.95,9.1,q.x)*max(abs(front?n.z:n.x),smoothstep(.025,.28,p.y));
  float bank=mix(q.x,9.1,wall)+p.y;
  float horizon=front?-n.z:-n.x;
  float visible=mix(max(0.,n.y),max(0.,horizon),wall);
  visible*=upper?smoothstep(3.45,3.7,p.y)*(1.-smoothstep(orbitEave-.68,orbitEave-.35,p.y))
    :smoothstep(4.,5.,q.x)*(1.-smoothstep(3.15,3.63,p.y));
  directed=orbitBankLight(vec2(bank,q.y)-orbitBankMid,visible,pitch,width);
  return spill+directed;
}
vec3 orbitCaustics(vec3 p,vec3 n){
  vec3 unused;
  return orbitCaustics(p,n,unused);
}
#endif
`,I4=`precision highp float;
precision highp int;
uniform float clockTime,night,lift,poolLevel;
uniform vec2 fluxPixels;
#ifdef BED
uniform float depthBand;
#endif
uniform vec3 sunDir;
uniform sampler2D freeSurface;
#ifndef LAMPS
uniform sampler2D orbitLine;
#endif
in vec3 position;
out vec3 sourcePoint;
out vec4 incidentFlux;
#define ORBIT_CAST
#include <receivers>
#include <slopes>

#ifndef BED
uniform sampler2D beamInterfaces;
uniform vec3 waterCenter;
// Remove the light that the two-interface pass redirects. The sun has
// a parallel beam. Projector rays fan out, so refine the intersection
// once on the lower surface after crossing the lens's centre plane.
float freeBeam(vec3 p,vec3 ray){
  if(lift<=.09)return 1.;
#ifdef LAMPS
  if(night<=.42||ray.y<.1)return 1.;
  float activeBeam=smoothstep(.42,.94,night);
  const float offset=0.;
#else
  if(night>=.38)return 1.;
  float activeBeam=1.-smoothstep(.24,.38,night);
  const float offset=.5;
#endif
  mat3 view=transpose(orbitBeamFrame(sunDir,night));
  vec3 local=view*(p-waterCenter);
  vec3 d=view*ray;
  vec2 slope=d.xy/d.z;
  vec2 st=(local.xy-local.z*slope)/orbitBeamSpan+.5;
  if(any(greaterThan(abs(st-.5),vec2(.495))))return 1.;
  vec4 hit=textureLod(beamInterfaces,vec2(.5*st.x+offset,st.y),0.);
#ifdef LAMPS
  st+=hit.w*slope/orbitBeamSpan;
  if(any(greaterThan(abs(st-.5),vec2(.495))))return 1.;
  vec4 corrected=textureLod(beamInterfaces,vec2(.5*st.x,st.y),0.);
  hit=mix(hit,corrected,.71);
#endif
  float coverage=smoothstep(.06,.94,dot(hit.xyz,hit.xyz));
  float ahead=smoothstep(-.12,.12,(hit.w-local.z)/d.z);
  return 1.-.9*coverage*ahead*activeBeam*smoothstep(.09,.63,lift);
}
#endif

#ifndef LAMPS
// The first row of the rope atlas holds actual centers and signed
// radii. One correction in sun space follows the strand as the swimmer
// pushes it aside or the hook at the deep end pulls away.
float orbitBeadVisibility(vec3 p){
  if(p.x<-.55)return 1.;
  float pitch=24.912/176.;
  float i=round((-p.z+p.x*sunDir.z/sunDir.x-.044)/pitch);
  if(i<0.||i>176.)return 1.;
  vec4 bead=texelFetch(orbitLine,ivec2(int(i),0),0);
  float dz=dot(bead.xz-p.xz,vec2(-sunDir.z,sunDir.x))/sunDir.x;
  i=clamp(i+round(dz/pitch),0.,176.);
  bead=texelFetch(orbitLine,ivec2(int(i),0),0);
  vec3 path=bead.xyz-p;
  float run=max(0.,dot(path,sunDir));
  float penumbra=.023+.007*run;
  float edge=length(path-run*sunDir)-abs(bead.w);
  return .12+.88*smoothstep(-penumbra,penumbra,edge);
}
#endif

void land(vec3 p,vec2 uv,vec2 span,vec4 energy){
  incidentFlux=energy;
  gl_Position=vec4(2.*uv/span,0.,1.);
  // Source measured in receiver pixels. Isotropic scaling for surface
  // area even if the image of that surface is highly anisotropic.
  vec2 density=fluxPixels/span;
  sourcePoint=p*sqrt(density.x*density.y);
}

#include <landing>
void main(){
  int i=gl_InstanceID;
  vec2 q=position.xy+orbitPoolMid;
#ifdef LAMPS
  vec2 lamp=vec2(i<4?-2.5:2.5,-5.*float(1+i%4));
  q=position.xy+lamp;
#endif
  vec4 wave=textureLod(freeSurface,(q-orbitPoolMid)/vec2(10.,25.)+.5,0.);
  // When the neck is still joined, its footprint has no free surface.
  // Interpolate the nominal waterline across partial coverage instead
  // of turning the hole into a spurious step at the edge of the lens.
  float coverage=smoothstep(.66,.995,length(wave.xyz))*smoothstep(.25,.83,wave.y);
  // Steep, pinching faces are resolved by the two-interface pass. At
  // their join, bound the support of the single-sheet approximation by
  // a ray cell to avoid extruding a thin triangle across the entire tank.
  float slope=length(wave.xz);
  float blend=coverage*(1.-smoothstep(.047,.19,slope));
  float height=clamp(wave.w-poolLevel,-.17,.17);
  vec3 p=vec3(q.x,poolLevel+height*blend,q.y);
  vec3 base=normalize(mix(orbitZenith,wave.xyz,blend));
#ifdef BED
  float depth=depthBand==0.?2.8+poolLevel:orbitShallow;
  // The deep grid resolves the shorter capillaries. Preserve the
  // broader pencil on the half-resolution slice and small screens.
  float footprint=fluxPixels.x>=600.?.047:.065;
  vec3 n=poolDetail(p,base,clockTime,mix(footprint,.09,depthBand));
  vec3 ray=refract(-sunDir,n,1./orbitIOR);
  vec3 flatRay=refract(-sunDir,orbitZenith,1./orbitIOR);
  vec2 hit=p.xz+ray.xz*max(.0,depth-poolLevel+p.y)/max(.28,-ray.y)
    -flatRay.xz*depth/(-flatRay.y);
  float cosine=max(0.,dot(n,sunDir));
  // Normalize by the transmission of calm water, reintroduced along
  // with the Beer term and the window mask in the receiver shader.
  float mean=sunDir.y*(1.-orbitFresnel(sunDir.y));
  float gain=cosine*(1.-orbitFresnel(cosine))/max(.004,mean);
  vec4 layer=vec4(1.-depthBand,depthBand,0.,0.);
  land(p,hit-orbitPoolMid,orbitPoolSpan,min(3.6,gain)*layer*mix(.34,1.,coverage)*orbitBeadVisibility(p));
#endif
#ifdef BANKS
  if(i==0){
    vec3 n=poolDetail(p,base,clockTime,.13);
    vec3 ray=reflect(-sunDir,n);
    float c=max(0.,dot(n,sunDir));
    float f=c*orbitFresnel(c)*orbitAperture(p,sunDir)*coverage*orbitBeadVisibility(p);
    f*=freeBeam(p,sunDir);
    // Rays below the coping hit the tiles, never the timber above.
    vec2 rim=(vec2(5.,0.)-q)/max(vec2(.001),ray.xz);
    float h=p.y+ray.y*min(rim.x,rim.y);
    f*=smoothstep(-.01,.09,h)*(1.-smoothstep(.23,.63,night));
    vec3 hit=orbitBank(p,ray);
    f*=smoothstep(.008,.053,ray.y)*smoothstep(.0,1.,hit.z);
    land(p,hit.xy,orbitBankSpan,vec4(0.,0.,0.,f));
  }else{
    // The sun skims the window almost horizontally. The higher,
    // broader lobe of sky light reflected by the pool reaches the
    // crown. Integrate the capillaries over its larger angular width.
    vec3 n=poolDetail(p,mix(orbitZenith,base,.237),clockTime,.183);
    n=normalize(mix(orbitZenith,n,1.06));
    vec2 cone=vec2(.257,.14)+vec2(.109,.056)*(q-orbitPoolMid);
    vec3 ray=reflect(normalize(vec3(cone.x,-1.,cone.y)),n);
    float edge=min(5.-abs(q.x),12.5-abs(q.y+12.5));
    // The bright cap above the limb occupies more of the sky near
    // the end glazing, where both banks of arched windows meet.
    float endRange=q.y+28.5;
    float sky=.59+1.08/(1.+.012*endRange*endRange);
    float lobe=sky*(.59+.41*orbitAperture(p,sunDir))*mix(.46,1.,coverage);
    vec3 hit=orbitCrown(p,ray);
    float f=(1.-night)*.53*lobe*smoothstep(.0,1.96,edge)*smoothstep(.0,2.,hit.z);
    land(p,hit.xy,orbitVaultSpan,vec4(0.,0.,f,0.));
  }
#endif
#ifdef LAMPS
  // Each recessed lens throws a slightly diverging pencil of light.
  // The virtual source is behind the glass, on the lamp's optical axis.
  vec3 n=poolDetail(p,base,clockTime,.071);
  vec2 source=orbitProjector(lamp);
  vec3 incident=normalize(vec3(q.x-source.x,9.+p.y,q.y-source.y));
  vec3 ray=refract(incident,-n,orbitIOR);
  float rolloff=orbitLampWeight(position.xy)*freeBeam(p,ray);
  vec3 hit=orbitCrown(p,ray);
  float f=night*.39*rolloff*coverage*smoothstep(.0,2.,hit.z);
  land(p,hit.xy,orbitVaultSpan,vec4(0.,0.,f,0.));
#endif
}
`,j4=`precision highp float;
in vec3 sourcePoint;
in vec4 incidentFlux;
out vec4 result;
void main(){
  // The Jacobian is the area of the source per unit area of receiver.
  // A cusp can have several images with either winding. They add, rather
  // than cancel. Limit the energy in a singular sub-pixel fold.
  float density=length(cross(dFdx(sourcePoint),dFdy(sourcePoint)));
  result=incidentFlux*min(18.,density);
}
`,A4=`
precision highp float;
in vec3 position,normal;
out vec4 samplePoint;
void main(){
  samplePoint=vec4(normal,position.y);
  gl_Position=vec4(position.x*.2,1.+position.z*.08,0.,1.);
}`,Ml=`
precision highp float;
in vec4 samplePoint;
out vec4 field;
void main(){field=samplePoint;}`;function Ll(e,t){const n=new $n(e,t);return n.frustumCulled=!1,n}function j1(e,t,n,s,r){const a=lh(e,t,n,s),o=new Mc;return o.setIndex(a.index),o.setAttribute("position",a.attributes.position),o.instanceCount=r,Ns(o),o}const v3={depthTest:!1,depthWrite:!1,side:Oa},Tl={...v3,blending:B2,blendSrc:Bi,blendDst:Bi,blendEquation:th};function C4(e,t){const n=new eh,s=new yr,r=t?144:256,a={type:Oi,depthBuffer:!1},o=new ds(r,r*2.5,a),i=new ds(1,1,{...a,generateMipmaps:!0,minFilter:zc,magFilter:f1});o.texture.name="Apesanteur • free surface slopes",i.texture.name="Apesanteur • transmitted and reflected flux",e.orbitFlux=I(i.texture),e.orbitInterfaces=I(null);const c=Ll(void 0,Vn(A4,Ml,{},v3)),l={fluxPixels:I(new qc),beamInterfaces:e.orbitInterfaces,freeSurface:I(o.texture),clockTime:e.clockTime,orbitLine:e.orbitLine,poolLevel:e.poolLevel,sunDir:e.sunDir,night:e.night,lift:e.lift,waterCenter:I(new re)},f=w=>w.replace("#include <landing>",R4).replace("#include <slopes>",u3).replace("#include <receivers>",m3+Ic),h=f(I4);function d(w,P,D=0){const T=P==="BED"?{...l,depthBand:I(D)}:l,S=Ll(w,Vn("#define "+P+`
`+h,j4,T,Tl));return S.material.name="Apesanteur • "+P,s.add(S),S}const m=t?128:224,p=m*1.25,u=d(j1(10,25,p,p*2.5,1),"BED"),b=d(j1(10,25,p*.5,p*1.25,1),"BED",1),v=d(j1(10,25,m*.5,m*1.25,2),"BANKS"),x=d(j1(4.95,4.95,m*.375,m*.375,8),"LAMPS"),y=P4(l,t,Tl,Ml,f);e.orbitLensCenter=l.waterCenter,s.add(y.photons);const k=new O2;function L(w,P,D,T){const S=T?.quality,R=t||S==="low"?352:S==="ultra"?800:608;i.width!==R&&(i.setSize(R,R*2.375),l.fluxPixels.value.set(i.width,i.height)),c.geometry=P.surface,x.visible=D.night>.001,v.visible=D.night<.999;const C=w.getRenderTarget(),F=w.autoClear,N=w.autoClearDepth,_=w.getClearAlpha();w.getClearColor(k);try{w.autoClear=w.autoClearDepth=!0,w.setClearColor(0,0),w.setRenderTarget(o),w.render(c,n),y.update(w,n,P,D),e.orbitInterfaces.value=y.photons.visible?y.interfaces:null,w.setRenderTarget(i),w.render(s,n)}finally{w.setRenderTarget(C),w.setClearColor(k,_),w.autoClearDepth=N,w.autoClear=F}}function M(){for(const w of[u,b,v,x])w.material.dispose(),w.geometry.dispose();y.dispose(),c.material.dispose(),o.dispose(),i.dispose()}return{update:L,dispose:M,warm:{field:o,atlas:i,record:c,scene:s,lens:y.warm}}}const jc=`uniform sampler3D orbitField;
uniform sampler2D orbitDeck;
uniform bool orbitBaked;

// The square root packs the dark parts of the eclipse more finely.
// Its reversible shoulder retains daylight irradiance up to 6.0 in
// exactly the same 8-bit channels, including the existing alpha mask.
vec3 orbitDecode(vec3 encoded){
  vec3 q=encoded*encoded;
  return .75*q/(1.-.875*q);
}

// Each texel stores incident irradiance / pi for one cardinal hemisphere.
// Decode before combining lobes and before mixing the two exposures.
vec3 orbitLobes(vec3 p,vec3 n,float state,vec2 energy){
  vec3 side=.5*step(n,vec3(0.));
  vec4 a=textureLod(orbitField,p+vec3(side.x,state,0.),0.);
  vec4 b=textureLod(orbitField,p+vec3(side.y,state+1./6.,0.),0.);
  vec4 c=textureLod(orbitField,p+vec3(side.z,state+2./6.,0.),0.);
  vec3 w=n*n*mix(energy.xxx,energy.yyy,vec3(a.a,b.a,c.a));
  return w.x*orbitDecode(a.rgb)+w.y*orbitDecode(b.rgb)+w.z*orbitDecode(c.rgb);
}

// Inverse of the six local grids in the tracer. The height coordinate
// follows the vault, so an outward-facing glass rib never samples the
// cold side of the roof. Keep columns 62 and 63 apart at closed walls.
float orbitArchHeight(float u){
  return sqrt(max(0.,1.-u*u));
}
vec3 orbitSuiteGrid(vec3 q,vec3 hall){
  bool upper=q.y>=3.32;
  bool steam=!upper&&q.z>=-19.52&&q.z< -8.06;
  bool room=q.x>=(steam?14.84:12.59)&&q.y>-.25&&q.z<(upper?4.85:1.25);
  bool opening=upper?
    (abs(q.z+10.2)<.69&&q.y<6.01)||
    (abs(q.z+19.305)<1.34&&q.y<6.13)||
    (abs(q.z+24.355)<2.2&&q.y>4.36&&q.y<6.43)||
    (abs(q.z-3.16)<.93&&q.y<6.28):
    (abs(q.z+26.525)<.71&&q.y>-.13&&q.y<2.5)||
    (abs(q.z+1.39)<.74&&q.y>-.13&&q.y<2.44);
  if(!room&&!opening)return vec3(62.,hall.yz);
  vec3 g;
  g.x=clamp(63.+(q.x-12.9)/.298,steam?70.:63.,88.);
  float x=12.9+(g.x-63.)*.298;
  if(!upper){
    float h=2.95;
    if(steam){
      g.z=clamp(28.+(q.z+19.22)/.32,28.,62.);
      h=1.938+1.02*orbitArchHeight((x-17.77)/2.93);
    }else if(q.z< -19.52)g.z=clamp(27.*(q.z+28.236)/8.401,0.,27.);
    else g.z=clamp(63.+29.*(q.z+7.78)/8.836,63.,92.);
    // The two hammam passages are deeper than a probe spacing.
    // Interpolate between the actual first samples in each room.
    if(abs(q.x-18.04)<.66&&q.y<2.4){
      if(q.z> -19.835&&q.z< -19.22)g.z=27.+(q.z+19.835)/.615;
      if(q.z> -8.34&&q.z< -7.78)g.z=62.+(q.z+8.34)/.56;
    }
    g.y=9.+9.*clamp((q.y-.08)/h,0.,1.);
  }else{
    float rows;
    if(q.z>=-8.405){
      g.z=clamp(62.+41.*(q.z+8.10)/12.61,62.,103.);
      rows=16./(4.03+2.8*orbitArchHeight((x-16.69)/4.01));
    }else{
      bool arch=abs(q.x-16.73)<1.&&q.y<6.03&&q.z> -17.677&&q.z< -17.085;
      bool garden=q.z< -17.41;
      float a=11./(4.02+.944*orbitArchHeight((x-16.69)/3.85));
      vec2 d=vec2(x,q.z)-vec2(16.93,-13.);
      float b=9./(3.697+.289*(1.-smoothstep(2.35,3.7,dot(d,d))));
      if(arch){
        float u=(q.z+17.677)/.592;
        g.z=34.+u;
        rows=mix(a,b,u);
      }else{
        g.z=garden?clamp(34.*(q.z+28.125)/10.448,0.,34.):clamp(hall.z,35.,61.);
        rows=garden?a:b;
      }
    }
    float last=q.z>=-8.405?35.:q.z< -17.41?30.:28.;
    g.y=clamp(19.+rows*(q.y-3.53),19.,last);
  }
  if(opening&&q.x<12.9){
    float u=(q.x-12.418)/.482;
    g=vec3(62.+u,mix(hall.yz,g.yz,u));
  }
  return g;
}

vec3 orbitGI(vec3 p,vec3 n){
  if(!orbitBaked)return mix(vec3(.257,.165,.101),vec3(.008,.028,.035),night);
  // Three vertical bands. No probe crosses the gallery slab or deck
  // when sampling their upper and lower faces. Offset along the actual
  // shaded normal to keep closed wall cavities out of the lookup.
  vec3 q=p+n*vec3(.185,.193,.184);
  // The rising mass drains roughly 30 cm from the basin. Follow that
  // free boundary on the exposed side tiles, keeping the lowest probe
  // and the coping fixed. The dry observation gallery stays independent.
  bool basin=q.y<.08&&abs(q.x)<5.&&abs(q.z+12.5)<12.5;
  if(basin){
    float h=q.y-poolLevel;
    q.y=-.13+h*(h<0.?2.584/(poolLevel+2.714):.21/(.08-poolLevel));
  }
  float y=q.y<-.13?clamp((q.y+2.714)/.304,0.,8.):
    q.y<3.32?9.+clamp((q.y-.08)/.342,0.,9.):
    19.+clamp((q.y-3.53)/.455,0.,16.);
  // Through the open well there is no slab to divide these bands.
  if(basin&&q.y>-.282)y=8.+(q.y+.282)/.362;
  if(q.x<7.&&q.y>3.158&&q.y<3.53)y=18.+(q.y-3.158)/.372;
  vec3 grid=vec3((q.x+7.36)/.319,y,(q.z+28.355)/.322);
  if(grid.x>62.)grid=orbitSuiteGrid(q,grid);
  vec3 uv=(clamp(grid,vec3(0.),vec3(89.,35.,103.))+.5)/vec3(180.,216.,104.);
  // Each state contributes one group of three directional samples.
  // The two groups overlap only while the solar disc is crossing.
  float shadow=smoothstep(.05,.95,night);
  vec3 light=vec3(0.);
  if(night<1.){
    // Deep daylight loses its warm return on the long path to the bed.
    // Apply this only to scattered daylight. The live focused beams and
    // the blue pool lamps retain their full contrast through the eclipse.
    vec3 transmission=vec3(1.);
    if(p.y< -2.58&&abs(p.x)<5.01&&abs(p.z+12.5)<12.51){
      float bed=(1.-smoothstep(-2.797,-2.58,p.y))*smoothstep(.28,.92,n.y);
      transmission=mix(vec3(1.),vec3(.112,.207,.279),bed);
    }
    // Alpha separates direct solar bounce from the broader Earth light.
    vec2 day=night<=0.?vec2(1.):vec2(clamp(sunPower.r/7.1,0.,1.),1.-shadow);
    light=transmission*orbitLobes(uv,n,0.,day);
  }
  if(night>0.)light+=orbitLobes(uv,n,.5,vec2(night,shadow));
  return light;
}

float orbitChart(vec2 q,vec4 frame,vec4 card){
  vec2 uv=clamp((q-frame.xy)/frame.zw,0.,1.);
  return textureLod(orbitDeck,(card.xy+.5+uv*(card.zw-1.))/vec2(3584.,3072.),0.).r;
}

// The tightly framed patch resolves the thin shadow of the goggle strap.
// Other plates cover the broad wet surfaces, independently of camera
// visibility. Handrail feet and chair legs still read in reflections.
float orbitContact(vec3 p,vec3 n){
  if(!orbitBaked||n.y<.925)return 1.;
  vec2 q=p.xz;
  if(q.x>=12.5){
    if(abs(p.y-3.45)<.006){
      if(q.y<=-8.5)return orbitChart(q,vec4(12.5,-28.5,8.2,20.),vec4(1536.,0.,640.,2128.));
      return orbitChart(q,vec4(12.5,-8.5,8.2,13.25),vec4(2560.,0.,768.,1200.));
    }
    if(abs(p.y)<.007){
      if(q.y<=-19.6)return orbitChart(q,vec4(12.5,-28.5,8.2,8.9),vec4(1536.,2128.,640.,944.));
      if(q.y>=-7.98&&q.y<=1.25)return orbitChart(q,vec4(12.5,-7.98,8.2,9.23),vec4(2560.,2224.,768.,848.));
      if(q.x>=14.84&&q.y< -7.98)return orbitChart(q,vec4(14.84,-19.6,5.86,11.62),vec4(2560.,1200.,528.,1024.));
    }
    if(abs(p.y-4.002)<.001&&max(abs(q.x-16.63),abs(q.y+24.07))<.85)
      return orbitChart(q,vec4(15.78,-24.92,1.7,1.7),vec4(2176.,0.,384.,384.));
    if(abs(p.y-4.032)<.0006&&max(abs(q.x-16.6),abs(q.y+24.12))<.395)
      return orbitChart(q,vec4(16.205,-24.515,.79,.79),vec4(2176.,384.,384.,384.));
    if(abs(p.y-4.262)<.0027&&q.x<13.5&&abs(q.y+13.275)<1.44)
      return orbitChart(q,vec4(12.68,-14.715,.82,2.88),vec4(2176.,768.,312.,1096.));
    if(abs(p.y-4.014)<.0008&&max(abs(q.x-14.467),abs(q.y+9.357))<.387)
      return orbitChart(q,vec4(14.08,-9.744,.774,.774),vec4(2176.,1864.,340.,340.));
    if(abs(p.y-.455)<.001&&abs(q.x-16.21)<1.35&&abs(q.y+19.867)<.241)
      return orbitChart(q,vec4(14.86,-20.108,2.70,.482),vec4(2176.,2396.,384.,80.));
    if(abs(p.y-4.098)<.0016&&max(abs(q.x-16.56),abs(q.y+4.8))<.39)
      return orbitChart(q,vec4(16.17,-5.19,.78,.78),vec4(2176.,2496.,384.,384.));
    if(abs(p.y-4.234)<.0016&&q.x>12.8&&q.x<13.44&&abs(q.y+2.8)<1.3)
      return orbitChart(q,vec4(12.8,-4.1,.64,2.6),vec4(3328.,1440.,224.,912.));
    if(abs(p.y-.821)<.0016&&q.x>19.74&&q.x<20.46){
      if(abs(q.y+6.05)<1.)return orbitChart(q,vec4(19.74,-7.05,.72,2.),vec4(3328.,0.,256.,720.));
      if(abs(q.y+.68)<1.)return orbitChart(q,vec4(19.74,-1.68,.72,2.),vec4(3328.,720.,256.,720.));
    }
    if(abs(p.y-.444)<.0016&&abs(q.y+13.79)<5.65){
      if(abs(q.x-15.128)<.288)return orbitChart(q,vec4(14.84,-19.44,.576,11.3),vec4(3088.,1200.,120.,1024.));
      if(abs(q.x-20.412)<.288)return orbitChart(q,vec4(20.124,-19.44,.576,11.3),vec4(3208.,1200.,120.,1024.));
    }
  }
  if(abs(p.y-.505)<.0008){
    if(distance(q,vec2(7.152,-.618))<.2)
      return orbitChart(q,vec4(6.952,-.818,.4,.4),vec4(2176.,2204.,192.,192.));
    if(distance(q,vec2(-6.834,-14.136))<.2)
      return orbitChart(q,vec4(-7.034,-14.336,.4,.4),vec4(2368.,2204.,192.,192.));
  }
  if(abs(p.y)<.007){
    if(q.x>=5.)return orbitChart(q,vec4(5.,-28.5,7.75,33.5),vec4(0.,0.,720.,3072.));
    if(q.x<=-5.)return orbitChart(q,vec4(-7.5,-28.5,2.5,33.5),vec4(720.,0.,160.,2150.));
    if(q.y<=-25.)return orbitChart(q,vec4(-5.,-28.5,10.,3.5),vec4(720.,2304.,816.,288.));
    if(q.y>=0.)return orbitChart(q,vec4(-5.,0.,10.,5.),vec4(720.,2592.,816.,408.));
  }
  if(abs(p.y-3.45)<.004&&q.x>7.)
    return orbitChart(q,vec4(7.,-28.5,5.5,33.5),vec4(880.,0.,368.,2304.));
  if(abs(p.y+2.8)<.003){
    if(max(abs(q.x-1.76),abs(q.y+5.98))<.38)
      return orbitChart(q,vec4(1.38,-6.36,.76,.76),vec4(1248.,2016.,288.,288.));
    return orbitChart(q,vec4(-5.,-25.,10.,25.),vec4(1248.,0.,288.,720.));
  }
  if(abs(p.y+2.69)<.005&&q.x>5.)
    return orbitChart(q,vec4(5.,-25.25,4.1,20.5),vec4(1248.,720.,288.,1296.));
  return 1.;
}
`,D4=`precision highp float;
in vec3 position;
in vec4 launch,path,grain;
uniform float time,clockTime,orbitTime,impact,lift,night,poolLevel,bounce,clipSide,clipY;
uniform vec3 sun,sunPower,cameraPosition,siteOrigin;
uniform mat4 projectionMatrix,viewMatrix,shadowVP;
uniform sampler2DShadow shade;
uniform sampler2D fluxMap;
uniform vec2 pointViewport;
out vec2 sampleXY;
out vec4 waterLight;
flat out vec4 profile;
flat out vec3 halfVector;
out vec4 bead;
flat out vec3 beadRight;

#include <gi>
#include <sprayLight>
#include <airMotion>

// A release is a short row of parcels on the moving crown. At first
// the bottom row follows the lip while the top rows are already in
// free flight. All rows then separate under drag and gravity.
void sprayFilm(float t){
  if(t<=0.||t>=.694)return;
  vec3 p=launch.xyz;
  vec2 away=normalize(p.xz+vec2(0.,19.));
  vec2 side=vec2(-away.y,away.x);
  float u=position.x,k=.5-.5*position.y;
  float phase=6.283*grain.z;
  float lag=k*min(t,.17),age=t-lag,f=lag/.17;
  float corrugation=sin(3.7*u+phase+2.4*k);
  p.xz+=away*(2.74*lag+.042*corrugation)+side*grain.x*u;
  p.y+=path.z*f+.48*f*(1.-f)-.067*u*u;
  vec2 radial=away*(path.x-.96*f+.29*corrugation);
  vec2 dx=radial+side*(.73*u+.51*(grain.w-.5)+.29*corrugation);
  vec3 v=vec3(dx.x,path.y-1.79*f-.64*u*u+.35*corrugation,dx.y);
  vec3 fall=vec3(.086,-9.81/.52,.032);
  p+=fall*age+(v-fall)*((1.-exp(-.52*age))/.52);
  gl_Position=projectionMatrix*(viewMatrix*vec4(p,1.));
  sampleXY=position.xy;
  bead=vec4(p,age);
  profile=vec4(8.,phase,grain.w,clipSide);
  // The entire splash happens in eclipse. Its bright backing is a
  // submerged projector, interrupted by the rolling surface above.
  vec3 axis=vec3(p.x<0.?-2.5:2.5,-2.785,-20.)-p;
  float glow=1./(1.+.031*dot(axis,axis));
  vec3 diffuse=orbitGI(p,normalize(axis));
  vec3 scatter=vec3(.016,.076,.089)+vec3(.178,.624,.702)*glow;
  waterLight=vec4(scatter+bounce*min(.94*diffuse,vec3(.48)),
    grain.y*smoothstep(.0,.073,t)*(1.-smoothstep(.29,.694,t)));
  halfVector=vec3(0.);
  beadRight=vec3(0.);
}

// These quads lie on the actual east-facing or south-facing window
// surface. A drop can stick, drain or leave a short capillary trail.
// It must foreshorten at grazing angles, including when passing a post.
void onGlass(float t){
  if(t<=0.||t>=path.z)return;
  vec3 p=launch.xyz;
  vec3 right=p.x< -7.49?vec3(0.,0.,-1.):vec3(1.,0.,0.);
  float mobility=smoothstep(.002,.007,grain.x);
  float moving=max(0.,t-path.y*(1.-.97*mobility));
  // Capillary pinning intermittently slows the advancing contact line.
  // Integrate a positive speed so a bead can pause but never climb.
  float phase=17.*grain.z,cadence=2.38+4.19*grain.w;
  float slide=moving-.25*(1.-exp(-4.*moving));
  slide+=.87*(sin(cadence*slide+phase)-sin(phase))/cadence;
  float travel=path.x*mobility*slide;
  float run=min(p.y-.432,travel);
  p.y-=run;
  vec3 centre=(viewMatrix*vec4(p,1.)).xyz;
  float d=-centre.z;
  if(d<=.016||d>=21.)return;
  float pixel=2.*d/(pointViewport.y*projectionMatrix[1][1]);
  float r=max(grain.x,pixel*.71);
  float trail=min(run,.008+.153*mobility*grain.w*grain.w);
  float pin=(1.-smoothstep(.65,1.,t/path.z))*(1.-smoothstep(.0,.24,travel-run));
  vec2 scale=vec2(projectionMatrix[0][0],projectionMatrix[1][1]);
  float margin=trail+2.*r;
  if(pin<.0001||any(greaterThan((abs(centre.xy)-margin)*scale,vec2(d+margin))))return;
  sampleXY=position.xy;
  sampleXY.y+=.5*(1.+position.y)*trail/r;
  vec3 corner=p+right*(r*position.x)+vec3(0.,r*sampleXY.y,0.);
  gl_Position=projectionMatrix*(viewMatrix*vec4(corner,1.));
  // Sample the baked room on the indoor side of the glazing. No
  // additional probes for the thin strand left by this same head.
  vec3 back=cross(right,vec3(0.,1.,0.));
  vec3 diffuse=orbitGI(p,back);
  vec3 light=mix(vec3(.46,.64,.69),vec3(.35,.76,.92),night);
  waterLight=vec4(light+bounce*min(.83*diffuse,vec3(.63)),pin*grain.y*
    grain.x/r*smoothstep(.0,.034,t)*(1.-smoothstep(11.,21.,d)));
  bead=vec4(p,r);
  profile=vec4(9.,phase,trail/r,mobility);
  halfVector=vec3(0.);
  beadRight=right;
}

void main(){
  gl_Position=vec4(3.,3.,1.,1.);
  vec3 p=launch.xyz,v=path.xyz;
  float kind=launch.w;
  float r=grain.x,opacity=grain.y;
  float a=grain.z,b=grain.w,t=impact-path.w;
  if(kind==8.){sprayFilm(t);return;}
  if(kind==9.){onGlass(t);return;}
  float aspect=1.,shutter=.0;
  bool air=kind==6.;
  bool bubble=(kind>=3.&&kind<=5.)||kind==11.;
  bool fog=kind==2.||kind==7.||kind==11.;
  // A rough terrazzo or moving water reflection integrates many tiny
  // beads. Keep a stable subset and broaden its footprint below.
  bool mirror=clipSide>0.;
  if(mirror&&kind<2.&&fract(13.7*b+3.1*a)>.35)return;

  if(kind<2.){
    if(t<=0.)return;
    if(opacity<0.){
      if(t>=-opacity)return;
      opacity=.92;
    }
    // Integrate linear drag and gravity along each exposure. A sheet
    // fragment travels farther than the atomised beads it sheds.
    float drag=kind==1.?.52:1.91-1.43*smoothstep(.001,.0067,r);
    vec3 terminal=vec3(.086,-9.81/drag,.032);
    float decay=exp(-drag*t);
    p+=terminal*t+(v-terminal)*((1.-decay)/drag);
    v=terminal+(v-terminal)*decay;
    bool deck=abs(p.x)>5.||p.z< -25.;
    if(p.y<(deck?0.:-.16)||p.x< -7.497||p.z< -28.497)return;
    opacity*=smoothstep(0.,.038,t);
    if(kind==1.){
      aspect=(2.72+1.14*a)*(1.-.39*smoothstep(.0,.43,t));
      opacity*=1.-smoothstep(.091,.39+.21*a,t);
      r*=.49+1.48*t;
    }
    shutter=.0128;
  }else if(kind==10.){
    if(t<=0.)return;
    float flight=max(0.,t-v.y);
    if(flight>.367)return;
    float gather=smoothstep(.0,.137,t);
    r*=.67+.33*gather;
    p.y-=.47*r+4.905*flight*flight;
    if(p.y<.319)return;
    v=vec3(0.,-9.81*flight,0.);
    aspect=1.+.52*gather+.79*smoothstep(.0,.13,t-path.y+.13);
    aspect-=1.17*smoothstep(.0,.071,flight);
    shutter=.0102;
    opacity*=gather;
  }else if(kind==2.){
    if(t<=0.||t>3.73)return;
    float travel=1.-exp(-t*1.8);
    p+=v*(travel*.724)+vec3(.236*t,.09*t+.084*sin(t*2.7+7.*a),0.);
    r+=.276*t;
    opacity*=smoothstep(.0,.21,t)*(1.-smoothstep(.51,3.73,t))*grain.x/r;
    aspect=1.21;
  }else if(bubble){
    if(kind==3.||kind==11.){
      if(t<=0.)return;
      // In the wake of the impact, buoyancy wins over the descending
      // current after about half a second. Expand on the way back up.
      float travel=(1.-exp(-2.34*t))/2.34;
      p+=v*travel;
      vec2 swirl=normalize(vec2(v.z,-v.x));
      p.xz+=swirl*(.56*travel+.21*sin(3.71*travel+2.9*path.w)*t*exp(-.52*t));
      if(kind==11.){
        p.y+=.18*(t-travel);
        r+=.25*travel+.055*t;
        opacity*=smoothstep(.0,.17,t)*(1.-smoothstep(.78,3.2,t));
      }else{
        p.y+=(.084+15.6*r)*(t-travel);
        opacity*=smoothstep(.0,.13,t)*(1.-smoothstep(12.,21.,t));
      }
    }else{
      float duration=(-.13-p.y)/v.y;
      t=kind==4.?fract(clockTime/(duration+7.*b)+path.w)*(duration+7.*b):orbitTime-path.w;
      if(t<=0.||t>duration)return;
      p+=v*t;
      if(kind==4.)p.x+=v.x*1.91*(1.-exp(-4.7*t));
      opacity*=smoothstep(.0,.11,t);
    }
    p.xz+=vec2(.028*sin(t*6.4+12.*a),.039*cos(t*4.74+18.*b))*(1.-exp(-t*3.));
    // Roll a strand of bubbles aside as the swimmer passes. The wake
    // stays over the travelled path when the player turns around.
    float spin;
    p+=.74*airWake(p+siteOrigin,37.*a,spin);
    if(p.y>poolLevel||p.y< -2.77||abs(p.x)>4.98||p.z< -24.98)return;
    opacity*=1.-smoothstep(poolLevel-.09,poolLevel,p.y);
    r*=1.+.067*p.y;
    v=vec3(0.,1.,0.);
    aspect=.98-.31*smoothstep(.002,.016,r)+.066*sin(21.*t+b*7.+spin);
  }else if(air){
    if(night>=1.)return;
    p+=.169*sin(path.xyz*clockTime+path.www);
    p.y+=lift*.41;
    float tumble;
    p+=airWake(p+siteOrigin,53.*b,tumble);
    opacity*=(1.-night)*(.068+.92*pow(abs(cos(7.8*a+1.27*clockTime+2.7*tumble)),12.));
  }else{
    if(night<=0.)return;
    p.y+=poolLevel+.13;
    p+=sin(path.xyz*clockTime+path.www)*vec3(.46,.065,.41);
    v=vec3(0.,1.,0.);
    aspect=.172+.184*a;
    opacity*=night*(1.-smoothstep(.4,3.5,abs(cameraPosition.y-poolLevel)));
  }
  if(opacity<.0001||(mirror&&p.y<clipY))return;
  if(mirror&&!fog)r*=1.61;
  vec4 centre=viewMatrix*vec4(p,1.);
  float d=-centre.z;
  if(d<.056||d>36.)return;
  float pixel=2.*d/(pointViewport.y*projectionMatrix[1][1]);
  vec3 speed=mat3(viewMatrix)*v;
  vec2 motion=speed.xy+centre.xy*speed.z/d;
  vec2 along=length(motion)>.0001?normalize(motion):vec2(0.,1.);
  vec2 across=vec2(along.y,-along.x);
  float width=max(r,pixel*(kind<1.?.76:1.07));
  // The nearest fine drops blur into the lens. Keep their integrated
  // brightness down as the footprint grows in screen space.
  if(!fog)width+=.0031*(1.-smoothstep(.1,.49,d));
  float height=width*aspect+.5*shutter*length(motion);
  opacity*=min(1.,r/width)*smoothstep(.058,fog?2.*r:.311,d);
  if(air)opacity*=1.-smoothstep(5.1,10.4,d);
  if(kind==7.)opacity*=smoothstep(.61,2.52,d);
  // Skip the irradiance and shadow gathers for whole offscreen quads.
  vec2 scale=vec2(projectionMatrix[0][0],projectionMatrix[1][1]);
  if(opacity<.0001||any(greaterThan((abs(centre.xy)-width-height)*scale,vec2(d*1.02))))return;
  centre.xy+=across*(position.x*width)+along*(position.y*height);
  gl_Position=projectionMatrix*centre;

  // Return a pin image of the aperture by day and the nearest submerged
  // projector at night. The half-vector follows the elongated footprint.
  vec3 lamp=vec3(p.x<0.?-2.5:2.5,-2.785,clamp(round(p.z/5.),-4.,-1.)*5.);
  vec3 axis=lamp-p;
  float glow=1./(1.+.126*dot(axis,axis));
  vec3 eyeRay=normalize(cameraPosition-p);
  vec3 source=bubble?-refract(-sun,vec3(0.,1.,0.),1./1.3333):sun;
  vec3 h=normalize(eyeRay+mix(source,normalize(axis),night));
  h=mat3(viewMatrix)*h;
  halfVector=vec3(dot(h.xy,across),dot(h.xy,along),h.z);
  vec3 fill=mix(vec3(.19,.315,.356),vec3(.024,.109,.144)+glow*vec3(.18,.77,.78),night);
  // A curved water film reflects a broad patch of room. Sample on the
  // side visible to the eye, with a bias towards the water it mirrors.
  vec3 indirect=orbitGI(p,normalize(eyeRay+vec3(0.,-.51,0.)));
  fill=fill*mix(.56,.72,night)+bounce*indirect*mix(.81,1.76,night);
  vec3 aperture=beamAt(p,source,bubble,poolLevel,night);
  vec3 pin=sunPower*(bubble?.137:.096)*aperture;
  if(kind<2.||kind==10.){
    // The sconce row gives the occasional warm glint against the blue
    // projectors. Its contribution grows towards the changing rooms.
    float phase=kind==10.?0.:clockTime*(4.+11.*b);
    float flash=pow(.5+.5*sin(29.*a+13.*b+phase),28.);
    float warm=smoothstep(-4.7,7.6,p.x)*pow(a,6.);
    fill=mix(fill,vec3(.52,.188,.061),warm);
    fill*=.71+.61*a;
    pin+=flash*(.19+.74*glow)*mix(vec3(.35,.72,.81),vec3(1.,.67,.28),warm);
    if(kind==10.)fill+=vec3(.074,.193,.204)+.149*vec3(1.,.51,.27)*b;
  }
  if(air){fill*=.13;opacity*=aperture.x;}
  if(fog)fill*=.85;
  if(bubble)fill+=vec3(.053,.084,.107);
  sampleXY=position.xy;
  bead=vec4(p,mirror?0.:r/pixel);
  beadRight=vec3(across,0.)*mat3(viewMatrix);
  waterLight=vec4(fill+pin,opacity);
  profile=vec4(kind,a+17.*b+(fog?.19*clockTime:0.),min(1.,r/pixel),b);
}
`,$4=`precision highp float;
in vec2 sampleXY;
in vec4 waterLight;
flat in vec4 profile;
flat in vec3 halfVector;
in vec4 bead;
flat in vec3 beadRight;
uniform sampler2D orbitOpaque,orbitDepth;
uniform mat4 viewMatrix,projectionMatrix;
uniform vec3 cameraPosition;
uniform float night,poolLevel;
out vec4 result;

float fleck(vec2 p){
  vec3 v=fract(vec3(p.xyx)*vec3(.1831,.1037,.1879));
  v+=dot(v,v.yzx+17.91);
  return fract((v.x+v.z)*v.y);
}
float wisp(vec2 q){
  vec2 a=floor(q),f=fract(q);
  f=f*f*(3.-2.*f);
  return mix(mix(fleck(a),fleck(a+vec2(1.,0.)),f.x),
             mix(fleck(a+vec2(0.,1.)),fleck(a+1.),f.x),f.y);
}

// Resolve both interfaces on a nearby bead. The second normal follows
// from the chord through a unit sphere. A pocket of air minifies the
// tiles, while an airborne drop inverts the window behind it.
vec4 throughBead(vec3 sphere,bool bubble){
  vec3 p=bead.xyz,eye=normalize(cameraPosition-p);
  vec3 up=normalize(cross(eye,beadRight));
  vec3 n=cross(up,eye)*sphere.x+up*sphere.y+eye*sphere.z;
  float eta=bubble?1.3333:1./1.3333;
  vec3 chord=refract(-eye,n,eta);
  if(dot(chord,chord)<.5)return vec4(0.);
  vec3 back=2.*dot(n,chord)*chord-n;
  vec3 ray=refract(chord,back,1./eta);
  vec3 lo=bubble?vec3(-5.,-2.8,-25.):vec3(-7.5,.0,-28.5);
  vec3 hi=bubble?vec3(5.,poolLevel,.0):vec3(12.5,9.,5.);
  vec3 edge=mix(lo,hi,step(vec3(.0),ray));
  vec3 span=abs(p-edge)/max(abs(ray),vec3(.00001));
  float t=min(span.x,min(span.y,span.z));
  vec3 hit=p+t*ray;
  // Skip a second crossing of the free surface. The source contains
  // only the opaque shell and dry gallery.
  if(bubble?hit.y>=poolLevel-.002:hit.y<.002)return vec4(0.);
  vec4 clip=projectionMatrix*(viewMatrix*vec4(hit,1.));
  if(clip.w<.038)return vec4(0.);
  vec2 uv=.5+.5*clip.xy/clip.w;
  float weight=1.-smoothstep(.41,.5,max(abs(uv.x-.5),abs(uv.y-.5)));
  if(weight<=.0)return vec4(0.);
  float z=textureLod(orbitDepth,uv,0.).x*2.-1.;
  float visible=projectionMatrix[3][2]/(z+projectionMatrix[2][2]);
  bool pane=bubble&&hit.x>4.997&&abs(hit.z+9.5)<3.&&abs(hit.y+1.375)<.915;
  float gap=pane?max(.0,clip.w-visible):abs(clip.w-visible);
  weight*=1.-smoothstep(.097,.37,gap);
  vec3 light=textureLod(orbitOpaque,uv,0.).rgb;
  if(bubble){
    // The later water volume pass already absorbs light along the
    // original ray. Correct only the extra path due to refraction.
    vec3 tint=mix(vec3(.009,.097,.128),vec3(.001,.037,.048),night);
    vec3 boundary=mix(lo,hi,step(vec3(.0),-eye));
    vec3 straight=abs(p-boundary)/max(abs(eye),vec3(.00001));
    float extra=max(0.,t-min(straight.x,min(straight.y,straight.z)));
    light=mix(tint,light,exp(-extra*vec3(.302,.069,.049)));
  }
  return vec4(light,weight);
}

// The stretched films narrow and perforate as they leave the crest.
// Resolve the turning face in world space. A cyan backing in one facet
// catches the amber benches in the neighbouring fold.
vec4 sheetLight(vec2 q){
  vec3 p=bead.xyz;
  vec3 face=cross(dFdx(p),dFdy(p));
  vec3 n=face*inversesqrt(max(dot(face,face),1e-18));
  vec3 eye=normalize(cameraPosition-p);
  if(dot(n,eye)<0.)n=-n;
  float age=bead.w;
  vec2 uv=vec2(q.x,q.y*1.56)+vec2(profile.y,-profile.z);
  float ripple=wisp(uv*3.4);
  float holes=wisp(uv*8.8+.86*ripple);
  float edge=abs(q.x)+.27*q.y*q.y+.32*ripple;
  float skin=1.-smoothstep(.86,1.14,edge);
  skin*=1.-smoothstep(.45,1.,abs(q.y)+.19*ripple);
  float tear=.53*ripple+.47*holes+.79*age+.052*q.y;
  float membrane=1.-smoothstep(.69,.84,tear);
  float rim=1.-smoothstep(.0,.099,abs(tear-.718));
  float alpha=waterLight.a*skin*smoothstep(.024,.171,p.y);
  alpha*=smoothstep(.17,.71,distance(cameraPosition,p));
  if(alpha<.001)discard;
  n=normalize(n+.113*vec3(holes-.5,ripple-.5,ripple-holes));
  vec3 ray=reflect(-eye,n);
  float f=pow(1.-clamp(dot(n,eye),0.,1.),4.);
  float streak=.32+.68*abs(ray.y);
  vec3 wet=waterLight.rgb;
  vec3 light=wet*(.33+.86*rim+.68*f+.37*holes);
  if(profile.w==0.){
    vec2 at=gl_FragCoord.xy/vec2(textureSize(orbitOpaque,0));
    vec2 bow=(mat3(viewMatrix)*n).xy;
    vec3 background=textureLod(orbitOpaque,at+.029*bow,0.).rgb;
    light=mix(light,min(vec3(3.),background),.53*membrane*(1.-f));
  }
  float lamp=pow(max(0.,-ray.y),13.);
  float brass=pow(max(0.,ray.x),12.);
  light+=vec3(.28,1.49,1.56)*lamp+vec3(1.44,.61,.14)*brass;
  return vec4(light,alpha*(membrane*(.48+.52*streak)+.21*rim));
}

// A rounded head leaves a thinner, intermittently broken streak.
// The curl is pinned to the height on the glass, so it stays put as
// the drop drains. Deflect the cities and window lights through it.
vec4 runLight(vec2 q){
  float h=bead.y+bead.w*q.y;
  q.x+=.13*sin(83.*h+profile.y)+.082*sin(191.*h-2.*profile.y);
  float slip=profile.w*smoothstep(.12,1.88,profile.z);
  float width=1.-slip*(.11+.37*smoothstep(.03,1.26,q.y));
  vec2 head=vec2(q.x/width,q.y/(1.+.66*slip*step(.0,q.y)));
  float d=dot(head,head);
  float diameter=max(.026,fwidth(q.x));
  float bloom=sin(223.*h+profile.y)*sin(87.*h-2.*profile.y);
  float strand=.097+.055*bloom;
  float thread=1.-smoothstep(max(.0,strand-.5*diameter),strand+.5*diameter,abs(q.x));
  thread*=min(1.,2.*strand/diameter)*smoothstep(.51,1.,q.y)*
    (1.-smoothstep(profile.z-.87,profile.z+.73,q.y));
  float taper=1.-smoothstep(.25,1.25,q.y/max(1.,profile.z));
  thread*=smoothstep(-.34,.51,bloom+.36*taper)*(.31+.69*taper);
  float lens=1.-smoothstep(.77,1.,d);
  if(lens+.7*thread<.01)discard;
  vec3 wall=cross(beadRight,vec3(0.,1.,0.));
  vec3 eye=normalize(cameraPosition-bead.xyz);
  vec3 slope=beadRight*head.x+vec3(0.,clamp(head.y,-1.,1.),0.);
  vec3 n=normalize(slope+wall*sqrt(max(.0,1.-d)));
  vec2 at=gl_FragCoord.xy/vec2(textureSize(orbitOpaque,0));
  vec2 shift=(mat3(viewMatrix)*slope).xy;
  vec3 through=textureLod(orbitOpaque,at-(.003+.028*lens)*shift,0.).rgb;
  vec3 back=normalize(vec3(0.,-.13,-19.)-bead.xyz);
  float lamp=pow(max(0.,dot(n,normalize(eye+back))),49.);
  float rim=1.-smoothstep(.0,.21,abs(d-.64));
  float crescent=1.-smoothstep(-.74,.42,head.y);
  vec3 glint=waterLight.rgb*(.014+(.046+.29*crescent)*rim+1.31*lamp);
  vec3 sconce=normalize(vec3(9.02,2.075,-17.43)-bead.xyz);
  glint+=vec3(1.48,.66,.21)*pow(max(.0,dot(n,normalize(eye+sconce))),63.);
  vec3 glass=.81*min(through,vec3(5.))+glint;
  vec3 line=.56*min(through,vec3(.63))+waterLight.rgb*(.081+.24*strand);
  return vec4(mix(line,glass,lens),waterLight.a*max(.43*thread,.82*lens));
}

void main(){
  vec2 q=sampleXY;
  float kind=profile.x;
  if(kind==8.){result=sheetLight(q);return;}
  if(kind==9.){result=runLight(q);return;}
  float d=dot(q,q);
  if(d>=1.)discard;
  vec3 light=waterLight.rgb;
  float alpha=waterLight.a;
  if(kind==1.||kind==2.||kind==7.||kind==11.){
    // Turning films puncture and tear into groups. A finer cloud
    // expands around each group and catches the blue lamps below.
    vec2 st=q*vec2(2.95,3.41)+profile.y*vec2(1.51,-.97);
    float a=wisp(st);
    float b=wisp(3.2*st+2.11*a);
    float grain=.63*a+.37*b;
    if(kind==1.){
      float skin=smoothstep(.26,.71,grain-.24*d-.11*abs(q.x));
      float flecks=smoothstep(.54,.98,fleck(floor(9.*st)));
      alpha*=(1.-smoothstep(.36,1.,d))*(.52*skin+.48*flecks*grain);
      light*=.43+1.12*b+2.91*flecks;
    }else if(kind==11.){
      // A submerged packet contains points of silver and open holes
      // amongst the unresolved air. Filter these out as it recedes.
      float scale=fwidth(st.x)+fwidth(st.y);
      float fizz=wisp(11.7*st+3.2*a-1.1*b);
      fizz=mix(fizz,.51,smoothstep(.058,.21,scale));
      float edge=1.-smoothstep(.011,1.,d);
      alpha*=edge*edge*smoothstep(.18,.89,grain)*(.44+1.18*fizz);
      light*=.53+.49*fizz+1.26*smoothstep(.59,.89,fizz);
    }else{
      float edge=1.-smoothstep(.011,1.,d);
      alpha*=edge*edge*smoothstep(.11,.83,grain);
    }
  }else if(kind==6.){
    alpha*=1.-smoothstep(.04,.91,d);
  }else{
    vec3 sphere=vec3(q,sqrt(max(0.,1.-d)));
    float spec=pow(max(0.,dot(sphere,halfVector)),126.);
    float gleam=pow(max(0.,dot(sphere,vec3(-.83*halfVector.xy,.54))),44.);
    float arc=pow(max(0.,dot(q,halfVector.xy)),3.);
    float rim=smoothstep(.24,.74,d)*(1.-smoothstep(.87,1.,d));
    float weight=1.-smoothstep(.02,1.,d);
    float flash=pow(profile.w,8.);
    bool bubble=kind>=3.&&kind<=5.;
    if(bubble){
      // Water to air has a critical angle of 48.6 degrees. The bright
      // annulus around the clear centre is internal reflection.
      float silver=smoothstep(.52,.59,d);
      float chord=1.-smoothstep(.0,.066,abs(d-.565));
      float shine=.138+silver*(.36+.93*arc)+.32*chord+7.5*spec+3.2*gleam;
      light*=mix(.89+flash,shine,profile.z);
      alpha*=mix(.61*weight,.049+.59*rim+.29*chord+.68*spec+.58*gleam,profile.z);
    }else{
      light*=mix(.68+3.14*flash,.49+6.13*spec+3.27*gleam+.6*rim,profile.z);
      alpha*=mix(weight,.19+.44*rim+.36*spec,profile.z);
    }
    if(bead.w>2.7){
      vec4 lens=throughBead(sphere,bubble);
      float amount=lens.a*smoothstep(2.7,6.,bead.w)*(1.-smoothstep(.036,.31,spec));
      amount*=bubble?1.-smoothstep(.36,.56,d):1.-smoothstep(.53,.87,d);
      light=mix(light,lens.rgb,.92*amount);
      alpha=mix(alpha,.94*waterLight.a,amount);
    }
    alpha*=1.-smoothstep(.84,1.,d);
  }
  result=vec4(min(light,vec3(20.)),min(1.,alpha));
}
`,{sin:$t,cos:Nt,PI:An,sqrt:Qi,hypot:b3}=Math,Qa=0,A1=1,Sl=2,F4=3,O4=4,B4=5,_4=6,V4=7,N4=8,E4=9,U4=10,G4=11,Ac=e=>e?31:64,Cc=e=>e?8:17;function x3(e,t,n){const s=T2(8162),r=Ac(t),a=Cc(t);for(let o=0;o<r;o++){const i=o%4===1,c=i?-4.43+6.65*s():-19+(s()+s()-1)*8.2,l=i?c*.68:-19+(c+19)*.73,f=.72+1.52*s()**1.65,h=.084+.361*s(),d=.016+.173*s();for(let m=0;m<a;m++){const p=m%6===0,u=l+.16*(s()-.5),b=i?u:-4.97,v=i?-24.97:u,x=c+h*(s()+s()-1),y=i?x:p?-7.173:-7.497,k=i?p?-28.173:-28.497:x,L=p?.986:Math.max(.498,f+.97*(s()-.5)),M=b3(b,v+19)/4.4+d+.072*s(),w=.406+.12*s()+(i?.163:0),P=.0013+.0052*s()**2,D=.021+.127*s(),T=.11+12.7*s()**3,S=16+76*s();if(n)e(p?U4:E4,y,p?.963:L,k,D,T,S,M+w,P*(p?1.23:1.45),p?.95:.86);else{const R=Math.min(1,Math.max(0,(P-.001)/.0057)),C=1.91-1.43*R*R*(3-2*R),F=-9.81/C,N=(1-Math.exp(-C*w))/C;e(Qa,b,.014,v,.086+(y-b-.086*w)/N,F+(L-.014-F*w)/N,.032+(k-v-.032*w)/N,M,P,-w)}}}}function g3(e,t,n){const s=n?28:68,r=e(s),a={t:0,impact:0};function o(i,c){const l=Hr(i,c);return a.impact=c,Kr(Nt(i)*l,$t(i)*l-19,a)-.17}for(let i=0;i<s;i++){const c=(i+t())*2*An/s,l=.078+.257*t(),f=o(c,l),h=o(c,l+.17),d=Hr(c,l);if(h<.38||h<f-.21)continue;const m=(o(c,l+.044)-f)/.044,p=Math.min(6.64,1.62+.67*m+1.13*t());r(N4,d*Nt(c),f,d*$t(c)-19,2.45+2.32*t(),p,h-f,l,.08+.236*t(),.49+.28*t())}}function W4(e,t,n){x3(e(Ac(n)*Cc(n)),n,!0)}function Y4(e,t,n){const s=n?79:167,r=n?39:77,a=n?8:16,o=n?18:36,i=n?850:2840,c=n?41:84,l=n?24:54,f=n?15:25,h=e(s*r+2*a*o+i+c*13+Ac(n)*Cc(n)+l*f),d={t:0,impact:0};function m(p,u){const b=Hr(p,u);return d.impact=u,Kr(Nt(p)*b,$t(p)*b-19,d)}for(let p=0;p<s;p++){const u=(p+t())*2*An/s,b=.035+.42*t()**1.31,v=1.23+t()*2.7+.95*Nt(u)**2,x=.038+.113*t(),y=2.1*t()-.22+.42*$t(5*u),k=.53*$t(9*u-.31),L=m(u,b),M=m(u,b+.044),w=m(u,b+.088),P=(w-L)/.088;for(let D=0;D<r;D++){const T=u+(t()-.5)*x,S=t()-.5,R=b+.044+.088*S,C=M+.088*P*S+2*(L-2*M+w)*S*S,F=Hr(T,R)+.07*(t()-.5),N=v+(t()-.38)*1.76,_=.82*(P-1.85*S)+y+1.99*(t()-.47),J=t()**2,Y=D%8===0;h(Y?A1:Qa,Nt(T)*F,C-.13,$t(T)*F-19,N*Nt(T)-k*$t(T),_,N*$t(T)+k*Nt(T),R,Y?.013+.053*J:83e-5+.0051*J+.0062*J**9,Y?.43:.92)}}for(const[p,u]of[[-.35,.58],[.24,-.57]])for(let b=0;b<a;b++){const v=2*An*t(),x=.42+.37*t(),y=.178*Qi(t()),k=.24+t(),L=1.36*t(),M=p*x+y*Nt(v),w=u*x-19+y*$t(v);d.impact=x;const P=Kr(M,w,d);d.impact=x+.037;const D=(Kr(M+.037*p,w+.037*u,d)-P)/.037;for(let T=0;T<o;T++){const S=v+.46*(t()-.5),R=.051*(t()-.5),C=T%9===0,F=k+.57*t();h(C?A1:Qa,M+p*R,P+D*R-.17,w+u*R,p+F*Nt(S),.86*D+L+1.76*t(),u+F*$t(S),x+R,C?.011+.032*t():.0012+.004*t()**2,C?.31:.74)}}for(let p=0;p<i;p++){const u=p%3===0,b=p%2?1:-1,v=u?(t()-.5)*9.96:b*4.973,x=u?-24.977:-19+(t()-.5)*11.7,y=b3(v,x+19)/4.4+.28*t(),k=.51-2.23*t(),L=t()-.5;h(Qa,v,.014,x,u?L:b*k,1.03+2.51*t(),u?-k:L,y,.001+.0033*t(),.81)}for(let p=0;p<c;p++){const u=(p+t())*2*An/c,b=.47+.36*t(),v=m(u,b);if(v<.35)continue;const x=.26*v+.39+.7*t();for(let y=0;y<13;y++){const k=u+.071*(t()-.5),L=Hr(k,b),M=1.69+2.76*t(),w=y%5===0;h(w?A1:Qa,L*Nt(k),v-.188,L*$t(k)-19,M*Nt(k),x+1.09*t(),M*$t(k),b+.036*t(),w?.018+.038*t():.0012+.0043*t(),w?.33:.81)}}x3(h,n,!1);for(let p=0;p<l;p++){const u=2*An*(p+t())/l,b=-.263+.182*t(),v=1.84+2.54*t(),x=2.38+2.46*t();for(let y=0;y<f;y++){const k=u+.146*(t()-.5),L=b+.043*t(),M=y%6===0,w=yh(k,L),P=Math.min(1,Math.max(0,(-.064-L)*5.8)),D=w+.31*P+.052*(t()-.5),T=x+1.14*(t()-.5),S=.204-.183*P+.098*(t()-.5);h(M?A1:Qa,Nt(k)*D,S,$t(k)*D/.738-19,T*Nt(k),v+1.19*(t()-.5),T*$t(k),L,M?.014+.028*t():.001+.0047*t()**2,M?.32:.83)}}}function K4(e,t,n){const s=n?126:327,r=n?21:61,a=e(s+r);for(let o=0;o<s;o++){const i=t()*2*An,c=1.6*t()+1.1,l=1+2.9*t();a(Sl,c*Nt(i),.11+t()**2*1.13,c*$t(i)-19,l*Nt(i),1.41*t(),l*$t(i),.12+.69*t(),.13+.35*t(),n?.073:.042)}for(let o=0;o<r;o++){const i=(o+t())*2*An/r,c=2.48+.39*t(),l=1.43+1.4*t();a(Sl,c*Nt(i),.04+.185*t(),c*$t(i)/.738-19,l*Nt(i),.81*t(),l*$t(i),-.248+.178*t(),.118+.231*t(),n?.059:.037)}}function H4(e,t,n){const s=n?31:76,r=n?46:62,a=e(s*r);for(let o=0;o<s;o++){const i=t()*2*An,c=2.64*Qi(t()),l=.077*c+.12*t()-(o%4===0?.263:0),f=.47+1.36*t(),h=1.48+3.66*t(),d=.074+.294*t();for(let m=0;m<r;m++){const p=t(),u=t()*2*An,b=d*Qi(t()),v=i+.41*p+.26*(t()-.5),x=c*Nt(i)+b*Nt(u),y=c*$t(i)-19+b*$t(u),k=f+.57*(t()-.5),L=m%16===0;a(L?G4:F4,x,-.265,y,k*Nt(v),-h*(.61+.48*p),k*$t(v),l+.38*p,L?.122+.091*t():9e-4+.016*t()**3,L?.183:.83)}}}function Z4(e,t,n){const s=n?13:27,r=e(6*s+22);for(const a of[-1,1])for(const o of[-5.85,-13.15,-21.2])for(let i=0;i<s;i++)r(O4,4.968*a,-1.94,o+(t()-.5)*.13,-a*(.04+.09*t()),.15+.21*t(),.063*(t()-.5),t(),.0012+.0067*t()**3,.72);for(let a=0;a<22;a++)r(B4,1.76+(a%2?.038:-.038),-2.753,-5.98+(a%2?.01:-.01),-.112-.083*t(),.21+.21*t(),-.065*t(),3.67+t()**2*12.4,.0017+.0081*t()**3,.81)}function X4(e,t,n){const s=n?1142:2824,r=e(s);for(let a=0;a<s;a++)r(_4,-7.23+14.35*t(),.21+6.64*t(),-28.1+32.74*t(),.15+.36*t(),.15+.41*t(),.23+.19*t(),t()*2*An,7e-4+.0018*t(),.43)}function Q4(e,t,n){const s=n?95:245,r=e(s);for(let a=0;a<s;a++)r(V4,(t()-.5)*8.92,.056+.13*t(),-24.4+23.8*t(),.05+.05*t(),.13+.19*t(),.054+.07*t(),t()*2*An,.59+.74*t(),n?.025:.012)}function J4(e,t,n,s,r){const a=T2(n);let o,i=0;function c(d){return o=new Float32Array(d*12),(m,p,u,b,v,x,y,k,L,M)=>{o[i++]=p,o[i++]=u,o[i++]=b,o[i++]=m,o[i++]=v,o[i++]=x,o[i++]=y,o[i++]=k,o[i++]=L,o[i++]=M,o[i++]=a(),o[i++]=a()}}t(c,a,s);const l=new rh(o.subarray(0,i),12),f=new Mc;if(t===g3){const d=s?4:7,m=s?4:7,p=[],u=[];for(let b=0;b<=m;b++)for(let v=0;v<=d;v++){const x=p.length/3,y=x+d+1;p.push(v*2/d-1,b*2/m-1,0),v<d&&b<m&&u.push(x,x+1,y,y,x+1,y+1,y,x+1,x,y+1,x+1,y)}f.setAttribute("position",new ll(p,3)),f.setIndex(u)}else f.setAttribute("position",new ll([-1,-1,0,1,-1,0,-1,1,0,1,1,0],3)),f.setIndex([0,1,2,2,1,3]);f.setAttribute("launch",new li(l,4,0)),f.setAttribute("path",new li(l,4,4)),f.setAttribute("grain",new li(l,4,8)),f.instanceCount=l.count,Ns(f);const h=new $n(f,e);return h.frustumCulled=!!r,r&&(f.boundingSphere.center.fromArray(r),f.boundingSphere.radius=r[3]),h}function ed(e,t){const n=new yr,s=D4.replace("#include <gi>",jc).replace("#include <sprayLight>",fh).replace("#include <airMotion>",hh),r={...e,sun:e.sunDir,shadowVP:e.orbitSunVP,shade:e.orbitSunDepth,fluxMap:e.orbitFlux},a=Vn(s,$4,r,{transparent:!0,depthWrite:!1,blending:B2,blendSrc:ah,blendDst:oh,blendSrcAlpha:nh,blendDstAlpha:Bi});a.name="L’Apesanteur · embruns";const o=(k,L,M)=>J4(a,k,L,t,M),i=o(X4,13428),c=o(Q4,8012),l=o(Z4,163),f=o(K4,47805,[0,1.2,-19,9.3]),h=o(H4,16141,[0,-1.45,-19,6.2]),d=o(Y4,934,[0,1.2,-19,13.4]),m=o(g3,412,[0,1.2,-19,7.25]),p=o(W4,295,[-2.41,1.2,-20.22,11.65]);p.renderOrder=-2,m.renderOrder=-1,n.add(i,c,l,f,h,d,m,p);function u(k,L,M){const w=k.autoClear;try{k.autoClear=!1,k.setRenderTarget(M),k.render(n,L)}finally{k.autoClear=w}}function b(k,L,M,w){t||w.impact<=-.27||w.impact>=2.7||(i.visible=c.visible=l.visible=h.visible=p.visible=!1,f.visible=d.visible=!0,m.visible=w.impact>0&&w.impact<1.05,u(k,L,M))}function v(k,L,M){const w=k.position.y-(e.poolLevel?.value??-.13),P=e.liquidDepth?.value??-w;return i.visible=M?.dust!==!1&&L.night<1&&P<.25,c.visible=L.night>0&&w>-.24&&w<3.5&&M?.air!==0,l.visible=w<.3||P>0,f.visible=P<.34&&L.impact>-.27&&L.impact<4.55,h.visible=l.visible&&L.impact>-.27&&L.impact<22,d.visible=P<.34&&L.impact>-.27&&L.impact<2.91,m.visible=d.visible&&L.impact>0&&L.impact<1.05,p.visible=P<.23&&L.impact>1.54&&L.impact<96,l.visible||f.visible||h.visible||d.visible||p.visible}function x(k,L,M,w,P,D){w&&v(L,w,D),!(!i.visible&&!c.visible&&!l.visible&&!f.visible&&!h.visible&&!d.visible&&!p.visible)&&u(k,L,M)}function y(){for(const k of n.children)k.geometry.dispose();a.dispose(),n.clear()}return{prepare:v,draw:x,drawMirror:b,dispose:y,meshes:n.children}}const{sin:bt,cos:Pn,sqrt:oa,min:wo,max:Fn,PI:Io,floor:C1}=Math,ir=e=>wo(1,Fn(0,e)),_0=e=>ir(e)**2*(3-2*ir(e));function td(){const n=.022222222222222223;let s=new Float32Array(5929),r=s.slice(),a=-1,o=!1,i=-1,c=-1,l=0,f=0;function h(m,p,u){(m<a||m-a>.32||i>=0&&m>i)&&(s.fill(0),r.fill(0),a=m,o=!1,c=-1,i=-1);const v=(p?.swimming?1-_0((p.y-u-.2)/.36):0)*(1-_0(((p?.depth??0)-.16)*1.12));if(v&&(i=m+5),m>i){a=m,o=!1;return}for(;m-a>=n;){a+=n;for(let y=1;y<120;y++)for(let k=1;k<48;k++){const L=y*49+k,M=s[L-1]+s[L+1]+s[L-49]+s[L+49]-4*s[L];r[L]=s[L]+.966*(s[L]-r[L])+.084*M}if(v){const y=o&&c>=0&&m>c?ir((m-a)/(m-c)):0,k=(p.x+5+(l-p.x)*y)*4.8,L=(p.z+25+(f-p.z)*y)*4.8,M=p.speed??0,w=bt(3.7*a),P=p.vx??0,D=p.vz??0,T=1/Fn(.45,oa(P*P+D*D)),S=v*wo(1,M),R=S*(.43+.57*w*w),C=1.32*w,F=.89*Pn(7.4*a);for(let N=Fn(1,C1(L)-5);N<=wo(119,L+6);N++)for(let _=Fn(1,C1(k)-5);_<=wo(47,k+6);_++){const J=_-k,Y=N-L,ue=N*49+_,Ge=J*J+Y*Y,le=(J*P+Y*D)*T,We=(J*D-Y*P)*T,ut=Ge-2*(le*F+We*C)+F*F+C*C,ot=.24*Ge+.36*le*le-1.68*le+1.176,at=o?R*.00182*Math.exp(-.49*ut)+S*94e-5*Math.exp(-ot):.0322*v*Math.exp(-.44*Ge);r[ue]+=4*at,r[_>1?ue-1:ue]-=at,r[_<47?ue+1:ue]-=at,r[N>1?ue-49:ue]-=at,r[N<119?ue+49:ue]-=at}}for(let y=0;y<49;y++)r[y]=r[y+49],r[y+5880]=r[y+5831];for(let y=0;y<121;y++)r[y*49]=r[y*49+1],r[y*49+49-1]=r[y*49+49-2];o=!!v;const x=s;s=r,r=x}v?(c=m,l=p.x,f=p.z):c=-1}function d(m,p){if(a>i)return 0;const u=ir((m+5)/10)*48,b=ir((p+25)/25)*120,v=wo(47,C1(u)),x=wo(119,C1(b)),y=x*49+v,k=u-v,L=b-x;return(s[y]*(1-k)+s[y+1]*k)*(1-L)+(s[y+49]*(1-k)+s[y+49+1]*k)*L}return{update:h,value:d}}function y3(e,t,n){const s=new kc,r=(l,f)=>{const h=new yc(new Float32Array(e*f),f).setUsage($2);return s.setAttribute(l,h),h.array},a=r("position",3),o=r("normal",3),i=r("foam",1),c=n?r("droplet",1):null;return s.setIndex(t),s.boundingSphere=n?new fl(new re(0,3,-19),9):new fl(new re(0,0,-12.5),14),{g:s,p:a,n:o,foam:i,drops:c}}function Ji(e,t,n,s){for(let r=0;r<s;r++)for(let a=0;a<n;a++){const o=t+r*n+a,i=a===n-1?o+1-n:o+1;e.push(o,i,o+n,o+n,i,i+n)}}function nd(e,t){const n=e*4,s=[],r=[],a=[];Ji(s,0,n,t);const o=n*t;for(let l=0;l<n;l++){const f=10*(l%e)/e;r.push(l<e?f-5:l<2*e?5:l<3*e?5-f:-5),a.push(l<e?-24:l<2*e?f-24:l<3*e?-14:-14-f)}function i(l,f,h,d){let m=[];for(let p=0;p<=e;p++)m.push(d?o+3*e-p:o+p);for(let p=1;p<=h;p++){const u=[];for(let b=0;b<=e;b++){const v=o+r.length;if(u.push(v),r.push(10*b/e-5),a.push(l+(f-l)*p/h),b){const x=m[b-1],y=m[b];d?s.push(x,v-1,y,y,v-1,v):s.push(x,y,v-1,y,v,v-1)}}m=u}}i(-24,-25,Math.ceil(e/10),!1),i(-14,0,Math.ceil(1.4*e),!0);const c=y3(o+r.length,s,!1);for(let l=0;l<r.length;l++)c.p[3*(o+l)]=r[l],c.p[3*(o+l)+2]=a[l];return c}function od(e,t,n){const s=[],r=[];Ji(s,0,e,t);const a=s.length;let o=e*(t+1);const i=new Map;for(let c=0;c<(n?32:66);c++){const l=c<8,f=c<11,h=f?n?12:18:n?6:9,d=l?n?6:9:f?n?7:11:5;if(!i.has(h)){const v=new Float64Array(2*h);for(let x=0;x<h;x++)v[2*x]=Pn(2*Io*x/h),v[2*x+1]=bt(2*Io*x/h);i.set(h,v)}const m=c===0?-1.64:c===1?-2.18:c*2.399963,p=f?.092+.086*(.5+.5*bt(c*9.22)):.012+.036*(.5+.5*bt(43*c)),u=l?.413*(.135/p)**1.5:0,b=(d+1)*(l?2:1);r.push({sides:h,rows:d,count:b,offset:o,phase:m,radius:p,rate:u,pair:l,seed:c,ring:i.get(h),section:new Float64Array(3*b),joined:!1});for(let v=0;v<b;v+=d+1)Ji(s,o+v*h,h,d);o+=h*b}return{...y3(o,s,!0),mainCount:a,dropsList:r}}function ad(e,t,n){const{section:s,rows:r,sides:a,phase:o}=e,i=Fn(0,n),c=Fn(0,-n),l=1+n*Math.abs(n),f=oa(1+l),h=.195*bt(o+2)*_0(l),d=_0(c/.51);e.joined=n<0;let m=0,p=0;for(let v=0;v<=r;v++){const x=v===r?0:Pn(.5*Io*v/r),y=i+(f-i)*x*(d+(1-d)*x),k=v===0?0:v===r?c:oa(Fn(0,oa(1+4*l*y*y)-y*y-l)),L=h*(c>0?_0(y/c):1);for(let M=0;M<2;M++){const w=M?-1:1,P=3*(v+M*(r+1)),D=1+w*L,T=w*(i+(y-i)*D),S=k*D;if(s[P]=T,s[P+1]=S,s[P+2]=t*D*(1-.206*_0(1+n)),v===0)continue;const R=s[P-3],C=s[P-2],F=w*(R-T);m+=F*(C*C+C*S+S*S),p+=F*((3*R+T)*C*C+2*(R+T)*C*S+(R+3*T)*S*S)}}const u=.25*p/m,b=t*Math.cbrt(8*Io/(a*bt(2*Io/a)*m));for(let v=0;v<s.length;v+=3)s[v]=(s[v]-u)*b,s[v+1]*=b}function rd(e,t){const n=t.t,s=e.p;for(const r of e.dropsList){const{sides:a,rows:o,count:i,offset:c,phase:l,radius:f,rate:h,pair:d,seed:m,ring:p,section:u}=r,b=d?-.63-Io*m/4+.043*(n-18)+.215*bt(.22*n+l)+.092*bt(.61*n+l):l+.115*bt(.53*n+l)+.053*n,v=_0((t.k-.19-.18*bt(l*1.8))/.61);let x=.84+.18*bt(2.52*l+.16*n);m<2&&(x+=(1.045-x)*(1-_0((n-24)/8)));let y=4.1*x*Pn(b),k=-19+5.2*x*bt(b),L=t.level+v*(3.65+2.26*bt(l+.131*n)+.55*Pn(1.8*l-.29*n)),M=f*_0(6*v);const w=l+.71*n,P=.13*n+2*l;let D=.95*bt(w)+.7*bt(.21*n+l);const T=l+h*n+.39*bt(.72*n+l);let S=-.216+.865*bt(T);if(m<2&&n<24){const J=n-16.28-.63*m,Y=_0(J/1.15),ue=_0((J-1.21)/3.3),Ge=-.724-.304*m,le=.966*Pn(Ge),We=.966*bt(Ge),ut=H2(t,le,We,.966,0,!1);M*=Y;const ot=_0((J-1.25)/.8),at=1+.111*ot,Ve=.52+.82*Y+.48*_0((J-.93)/.65)+1.65*ot;y+=(Gi(t,We)+le*Wi(t,We)*at-y)*(1-ue),L+=(ut-M*Ve-L)*(1-ue),k+=(t.cz+We*t.rz*at-k)*(1-ue),D*=ue,S+=(-.92+1.59*_0((J-.52)/1.69)-S)*(1-ue)}const R=Pn(D),C=bt(D),F=Pn(P),N=bt(P),_=d?1+.097*bt(3.6*T+l):1;if(d)ad(r,M,Fn(-1,S));else{const J=1+.19*bt(2*w)+.085*Pn(3.4*w);for(let Y=0;Y<=o;Y++){const ue=Io*Y/o,Ge=Pn(ue);u[3*Y]=M*(Ge*J+.091*bt(w)*Ge*Ge),u[3*Y+1]=Y===o?0:M*bt(ue)/oa(J),u[3*Y+2]=M}}for(let J=0;J<i;J++){const Y=3*(J<=o?J:o+i-J),ue=u[Y],Ge=u[Y+1];for(let le=0;le<a;le++){const We=c+J*a+le,ut=3*We,ot=Ge*_*p[2*le],at=Ge/_*p[2*le+1],Ve=R*ot+C*ue;s[ut]=y+F*Ve-N*at,s[ut+1]=L+R*ue-C*ot,s[ut+2]=k+N*Ve+F*at,e.drops[We]=u[Y+2]}}}}function Pl({g:e,p:t,n}){const s=e.index.array;n.fill(0);for(let r=0;r<s.length;r+=3){const a=3*s[r],o=3*s[r+1],i=3*s[r+2],c=t[o]-t[a],l=t[o+1]-t[a+1],f=t[o+2]-t[a+2],h=t[i]-t[a],d=t[i+1]-t[a+1],m=t[i+2]-t[a+2],p=l*m-f*d,u=f*h-c*m,b=c*d-l*h,v=1/oa(p*p+u*u+b*b+1e-18),x=v*p,y=v*u,k=v*b;n[a]+=x,n[a+1]+=y,n[a+2]+=k,n[o]+=x,n[o+1]+=y,n[o+2]+=k,n[i]+=x,n[i+1]+=y,n[i+2]+=k}}function ka(e,t,n){const s=3*t,r=s+n*3;let a=0,o=0,i=0;for(let c=s;c<r;c+=3)a+=e[c],o+=e[c+1],i+=e[c+2];for(let c=s;c<r;c+=3)e[c]=a,e[c+1]=o,e[c+2]=i}function Rl({g:e,n:t,p:n}){let s=1/0,r=1/0,a=1/0,o=-1/0,i=-1/0,c=-1/0;for(let f=0;f<t.length;f+=3){s=wo(s,n[f]),o=Fn(o,n[f]),r=wo(r,n[f+1]),i=Fn(i,n[f+1]),a=wo(a,n[f+2]),c=Fn(c,n[f+2]);const h=t[f],d=t[f+1],m=t[f+2],p=1/oa(h*h+d*d+m*m||1);t[f]=h*p,t[f+1]=d*p,t[f+2]=m*p}const l=e.boundingBox??=new P0;l.min.set(s,r,a),l.max.set(o,i,c);for(const f of Object.values(e.attributes))f.needsUpdate=!0}function sd(e=!1){const t=e?96:160,n=e?25:38,s=e?15:22,r=nd(t/4,n),a=od(t,s*2,e),{p:o,n:i}=r,c=3*t*n,l=3*t*s*2,f=new re,h=new re,d=ml({orbitTime:0,lift:0,fall:0,impact:-1}),m=td(),p=[0],u=new Float64Array(n);for(let M=0;M<n;M++)u[M]=(M/n)**1.21;const b=new Float64Array(s*2+1);for(let M=0;M<=s;M++)b[M]=bt(.5*Io*M/s);function v(M,w){return kh(M,w,d)+m.value(M,w)}function x(M,w,P=[0,0]){return zh(M,w,d,P)}let y=-1;function k(M,w){if(y===M.orbitTime&&d.k===M.lift&&d.impact===M.impact)return;y=M.orbitTime,ml(M,d),m.update(d.t,w,d.level),f.set(d.cx,d.line,d.cz),h.set(d.rx,d.ry,d.rz);const P=d.k>0;a.g.setDrawRange(0,P?a.g.index.count:0);const D=d.join===0;if(!D)for(let T=s+1;T<=2*s;T++){const S=.5*Io*(T-s)/s,R=Pn(S);b[T]=T===s*2?0:R*(1-d.join+d.join*R)}for(let T=c;T<o.length;T+=3)o[T+1]=v(o[T],o[T+2]);for(let T=0;T<t;T++){const S=c+3*T,R=(o[S+2]-d.cz)/d.rz,C=(o[S]-d.cx-d.lean*R)/d.rx,F=oa(C*C+R*R),N=C/F,_=R/F,J=.67*N-.7424*_,Y=wh(d,J),ue=Gi(d,Y*_)+Y*N*Wi(d,Y*_),Ge=d.cz+d.rz*Y*_;for(let le=0;le<n;le++){const We=3*(le*t+T),ut=u[le],ot=ue+ut*(o[S]-ue),at=Ge+ut*(o[S+2]-Ge),Ve=v(ot,at);o[We]=ot,o[We+1]=Ve,o[We+2]=at,r.foam[We/3]=d.impact>0?ir((Ve-d.level-.15)*.237):0}if(P){for(let le=0;le<=(D?s:s*2);le++){const We=le<=s?b[le]:Y+(1-Y)*b[le],ut=3*(le*t+T),ot=We*_,at=We*N,Ve=Gi(d,ot)+at*Wi(d,ot),St=d.cz+d.rz*ot,Ho=d.join>0?d.join*(Kr(Ve,St,d)+m.value(Ve,St)*(1-d.k)):0;if(a.p[ut]=Ve,a.p[ut+1]=H2(d,at,ot,We,Ho,le<=s,D?p:null),a.p[ut+2]=St,D&&le<s){const Vt=3*((s*2-le)*t+T);a.p[Vt]=Ve,a.p[Vt+1]=p[0],a.p[Vt+2]=St}}d.neck>0&&(a.p[l+T*3+1]=o[3*T+1])}}if(Pl(r),P){rd(a,d),Pl(a),ka(a.n,0,t);for(const T of a.dropsList)if(ka(a.n,T.offset,T.sides),ka(a.n,T.offset+(T.count-1)*T.sides,T.sides),T.pair){const S=T.offset+T.rows*T.sides,R=S+T.sides;if(T.joined)for(let C=0;C<3*T.sides;C++)a.n[3*S+C]=a.n[3*R+C]=a.n[3*S+C]+a.n[3*R+C];else ka(a.n,S,T.sides),ka(a.n,R,T.sides)}if(d.neck>0)for(let T=0;T<3*t;T++)a.n[l+T]=i[T]=a.n[l+T]+i[T];else ka(a.n,l/3,t);Rl(a)}d.neck===0&&ka(i,0,t),Rl(r)}function L(){r.g.dispose(),a.g.dispose()}return{surface:r.g,mass:a.g,profile:d,mainCount:a.mainCount,center:f,radii:h,height:v,column:x,update:k,dispose:L}}const Br=`precision highp float;
invariant gl_Position;
uniform mat4 projectionMatrix,viewMatrix;
in vec3 position,normal;
in float foam;
out vec3 wetPoint,wetNormal;
out float wetFoam;
#ifdef VOLUME
in float droplet;
out float dropRadius;
#endif
void main(){
  wetPoint=position;
  wetNormal=normal;
  wetFoam=foam;
  gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
#ifdef VOLUME
  dropRadius=droplet;
  #ifdef EXIT
    if(droplet>0.)gl_Position=vec4(2.,2.,2.,1.);
  #endif
#endif
}
`,id=`precision highp float;
precision highp int;
precision highp sampler2D;
uniform vec3 cameraPosition,sunDir,sunPower;
uniform float clockTime,orbitTime,lift,impact,fall,night,poolLevel;
in vec3 wetPoint,wetNormal;
in float wetFoam;
out vec4 result;

#include <earth>
#include <ripples>
#ifndef SECONDARY
uniform float bounce;
uniform sampler2D orbitOpaque,orbitDepth;
uniform mat4 wetVP,wetInv;
uniform vec3 siteOrigin;
uniform vec4 visitorSource;
float sat(float x){return clamp(x,0.,1.);}
#include <visitor>
#include <gi>
#include <caustics>
#endif

const vec3 wetIndex=vec3(1.331,1.333,1.337);
const vec3 wetCritical=sqrt(1.-1./(wetIndex*wetIndex));
const float waterIOR=wetIndex.g;
const vec3 waterUp=vec3(0.,1.,0.);

// Both polarizations. In particular the silver boundary of Snell's
// window must close completely when seen from within the water.
float wetFresnel(float c,float eta){
  c=clamp(c,0.,1.);
  float q=1.-eta*eta*(1.-c*c);
  if(q<=0.)return 1.;
  float t=sqrt(q);
  vec2 a=vec2(eta*c-t,c-eta*t)/max(vec2(.00001),vec2(eta*c+t,c+eta*t));
  return .5*dot(a,a);
}

// Red reaches the boundary with a slightly larger cone of escape
// than blue. Resolve both polarizations near the critical angle. The
// geometric ray and depth test always follow the green wavelength.
vec3 wetSilver(float c,float reflection){
#if !defined(SMALL) && !defined(SECONDARY)
  if(c>wetCritical.g&&c<.78){
    float red=wetFresnel(c,wetIndex.r),blue=wetFresnel(c,wetIndex.b);
    // The geometric continuation vanishes before the last red ray.
    // Converge smoothly onto the reflected branch as that happens.
    float transmitted=smoothstep(wetCritical.g,wetCritical.b,c);
    return mix(vec3(reflection),vec3(red,reflection,blue),.68*transmitted);
  }
#endif
  return vec3(reflection);
}

// Radiance transported from the far side of a segment, with an
// independent extinction length for each channel. The camera's own
// submerged segment is integrated later by the immersion pass.
vec3 wetPath(vec3 color,float metres,vec3 scatter){
  vec3 tint=mix(vec3(.009,.097,.128),vec3(.001,.037,.048),night);
  vec3 tr=exp(-vec3(.302,.069,.049)*max(metres,0.));
  return mix(tint+scatter,color,tr);
}
vec3 wetPath(vec3 color,float metres){
  return wetPath(color,metres,vec3(0.));
}

#if !defined(VOLUME) && !defined(SMALL) && !defined(SECONDARY)
// Single scattering on the submerged leg seen from above. Project both
// ends back through the water along the refracted sun. Integrate the
// broad shaft at the extinction-weighted centre of that interval, with
// the same sill, arch, handrail and posts as the focused light on tiles.
vec3 wetDaylight(vec3 p,vec3 ray,float path){
  if(sunPower.r<=0.||ray.y>=0.)return vec3(0.);
  vec3 beam=-refract(-sunDir,waterUp,1./orbitIOR);
  vec2 slope=beam.xz/beam.y;
  vec2 span=path*(ray.xz-ray.y*slope);
  vec2 entry=p.xz+(poolLevel-p.y)*slope+.44*span;
  vec2 margin=vec2(5.,12.5)-abs(entry-orbitPoolMid);
  float width=.036+.22*length(span);
  float open=smoothstep(-width,width,min(margin.x,margin.y));
  vec3 top=vec3(entry.x,poolLevel,entry.y);
  open*=orbitAperture(top,sunDir,.48*width);
  float incident=sunDir.y*(1.-orbitFresnel(sunDir.y))/beam.y;
  float c=dot(ray,beam);
  // Single-scattering albedo. Absorption dominates in the red band.
  // The path integral (1 - transmittance) is already in wetPath.
  return sunPower*vec3(.007,.38,.99)*(incident*open*.75*(1.+c*c));
}
#endif

vec2 wetUV(vec4 h){return .5+.5*h.xy/max(.00001,h.w);}
float wetFrame(vec2 uv){
  vec2 edge=min(uv,1.-uv);
  return smoothstep(.001,.029,min(edge.x,edge.y));
}
#ifndef SECONDARY
float axialDepth(vec2 uv){
  float z=textureLod(orbitDepth,uv,0.).x;
  return 1./max(.00001,(wetInv*vec4(2.*vec3(uv,z)-1.,1.)).w);
}

// The water's own alpha identifies the interface for the final resolve.
// Use the opaque hit's position and light share here, before absorption,
// internal reflections, foam and surface glints are added.
vec3 wetReceiver(vec4 capture,vec3 hit){
  if(visitorKey.x<=0.||capture.a<1.)return capture.rgb;
  float pixelSize=1./float(textureSize(orbitOpaque,0).y);
  return capture.rgb*visitorVisibility(hit+siteOrigin,distance(cameraPosition,hit),capture.a,pixelSize);
}

// A curved interface can compress a whole sunlit railing into a few
// pixels. Integrate along the long axis of that footprint, bounded
// at folds and disocclusions. The source is the unmipped HDR buffer.
vec4 wetScreen(vec2 uv){
  vec4 c=textureLod(orbitOpaque,uv,0.);
#if defined(VOLUME) && !defined(SMALL)
  vec2 dims=vec2(textureSize(orbitOpaque,0));
  vec2 x=dFdx(uv)*dims,y=dFdy(uv)*dims;
  vec2 axis=dot(x,x)>dot(y,y)?x:y;
  float extent=length(axis);
  if(extent>1.1){
    vec2 stepUV=(.32*min(1.,10./extent))*axis/dims;
    vec4 pair=textureLod(orbitOpaque,uv+stepUV,0.)+
              textureLod(orbitOpaque,uv-stepUV,0.);
    c=mix(c,.5*pair,.64*smoothstep(1.1,3.,extent));
  }
#endif
  return c;
}

#ifdef VOLUME
// The real cord is in front of the back interface when swimming
// inside the lens. Its opaque depth rejects the wall behind it. Cross
// the narrow occluder at its measured diameter to avoid a second,
// displaced silhouette on the wall.
vec4 wetOccluded(vec2 uv,float distance,float wall){
  vec2 sx=vec2(length(vec3(wetVP[0].x,wetVP[1].x,wetVP[2].x)),0.);
  vec2 sy=vec2(0.,length(vec3(wetVP[0].y,wetVP[1].y,wetVP[2].y)));
  float scale=.06/max(.034,distance);
  vec3 color=vec3(0.);
  float weight=.0;
  for(int i=0;i<4;i++){
    vec2 st=uv+scale*(i==0?sx:i==1?-sx:i==2?sy:-sy);
    float z=axialDepth(st)/wall;
    float w=wetFrame(st)*smoothstep(.71,.91,z)*(1.-smoothstep(1.04,1.28,z));
    color+=textureLod(orbitOpaque,st,0.).rgb*w;
    weight+=w;
  }
  return vec4(color/max(.001,weight),min(1.,weight));
}
#endif
#endif

// In metres along a bent ray. The floor behind the near coping is
// normally hidden in the dry camera. Use the actual three-dimensional
// intersection rather than dragging the coping across the pool.
float wetLimit(vec3 p,vec3 r){
  vec3 edge=mix(vec3(-5.,-2.80,-25.),vec3(5.,1.e4,0.),step(vec3(0.),r));
  vec3 t=abs(edge-p)/max(abs(r),vec3(.00001));
  return max(.001,min(t.x,min(t.y,t.z)));
}

// Same ceramic layout, indigo targets, projector positions, light field
// and moving caustic irradiance as the submerged parts of pool.js.
vec4 wetCeramic(vec3 p){
  bool bed=p.y< -2.799;
  bool end=!bed&&(p.z< -24.998||p.z>-.002);
  vec3 n=bed?waterUp:end?vec3(0.,0.,p.z< -12.?1.:-1.):vec3(-sign(p.x),0.,0.);
  vec2 q=bed?p.xz:end?p.xy:p.zy;
  if(bed||end)q.x+=.05;
#ifdef SMALL
  vec2 seam=abs(fract(q*10.)-.5);
  float grout=smoothstep(.465,.5,max(seam.x,seam.y));
#else
  // The off-camera continuation is visible across the near coping
  // and inside the lens. Integrate the 2.2 mm joint over the same
  // footprint as the glazed tiles of the real tank.
  vec2 pitch=max(fwidth(q),vec2(.0002));
  vec2 low=10.*q+.011-5.*pitch,high=low+10.*pitch;
  vec2 seam=.022*(floor(high)-floor(low))+min(fract(high),.022)-min(fract(low),.022);
  vec2 tile=1.-clamp(seam/(10.*pitch),0.,1.);
  float grout=1.-tile.x*tile.y;
#endif
  float lane=abs(fract(p.x*.4)-.5)*2.5;
  float dz=min(-p.z,25.+p.z);
  float stroke=max(lane-.1,bed?1.4-dz:p.y+.3);
  float crossbar=max(lane-.5,abs(bed?dz-1.5:p.y+.6)-.1);
  float stripe=bed||end?min(stroke,crossbar):abs(abs(p.y+1.4)-1.05)-.05;
  float penumbra=clamp(.49*fwidth(stripe),.001,.12);
  vec3 glaze=bed?vec3(.59,.79,.74):vec3(.42,.68,.64);
  vec3 base=mix(vec3(.006,.024,.078),glaze,smoothstep(-penumbra,penumbra,stripe));
  base=mix(base,vec3(.088,.107,.102),grout);
  float d=length(vec2(abs(p.x)-2.5,p.z+clamp(round(-p.z*.2),1.,4.)*5.));
  if(!bed&&p.x< -4.998){
    float row=clamp(round((-p.z-5.)/7.5),.0,2.);
    d=length(vec2(p.y+1.35,p.z+5.+7.5*row));
  }
  vec3 lamp=vec3(.13,1.,.95)*(.19+.81*night);
#ifdef SECONDARY
  vec3 light=mix(vec3(.14,.31,.35),vec3(.002,.021,.028),night);
#else
  vec3 focused;
  vec3 light=orbitGI(p,n)*bounce+orbitCaustics(p,n,focused);
#endif
  vec3 local=lamp*.27/(1.+2.1*d*d);
  light+=local;
  float disc=1.-smoothstep(.106,.14,d);
#if !defined(SMALL) && !defined(SECONDARY)
  if(d<.27){
    // The three concentric pressings and the steel bezel continue
    // around the three projectors on the west wall.
    float aa=clamp(.41*length(pitch),.0017,.104);
    vec3 rings=abs(d-vec3(.065,.103,.126));
    float nearest=min(rings.x,min(rings.y,rings.z));
    float rib=(.0017/aa)*(1.-smoothstep(.0,aa,nearest));
    disc=(1.-smoothstep(.13-aa,.13+aa,d))*(1.-.74*rib);
    float bezel=(1.-smoothstep(.16-aa,.16+aa,d))*(1.-disc);
    base=mix(base,vec3(.186,.277,.266),bezel);
  }
#endif
  vec3 color=base*light+lamp*(8.*disc+.105/(.08+8.*d*d));
  float direct=0.;
#ifndef SECONDARY
  // Only the focused beam or the local pool of light can be blocked.
  // Keep the diffuser itself luminous in the off-screen continuation.
  const vec3 luma=vec3(.2126,.7152,.0722);
  direct=dot(base*mix(focused,local,visitorSource.w),luma)/max(.01,dot(color,luma));
#endif
  return vec4(color,1.+clamp(direct,0.,1.));
}

vec3 wetBed(vec3 p,vec3 ray,bool primary){
  float path=wetLimit(p,ray);
  vec3 hit=p+ray*path;
#ifndef SECONDARY
  vec4 clip=wetVP*vec4(hit,1.);
  vec2 uv=wetUV(clip);
  float available=wetFrame(uv)*step(.01,clip.w);
  vec4 capture=vec4(0.);
  vec3 receiver=hit;
  if(available>0.){
    float delta=axialDepth(uv)-clip.w;
    // At the observation window the first object is in the dry room.
    bool gallery=hit.x>4.998&&abs(hit.z+9.5)<3.&&abs(hit.y+1.375)<.915;
    float gap=gallery?max(0.,-delta):abs(delta);
    if(gallery&&delta>.0)receiver=hit+(hit-cameraPosition)*(delta/clip.w);
    // Keep a submerged fitting if present. A deck post or the deck
    // itself may be aligned with the same texel from the dry camera.
    if(delta<-.035){
      vec3 first=hit+(hit-cameraPosition)*(delta/max(.01,clip.w));
      if(first.y<poolLevel-.013&&abs(first.x)<5.03&&abs(first.z+12.5)<12.53){
        receiver=first;
        path=min(path,length(first-p));
        gap=0.;
      }
    }
    available*=1.-smoothstep(.042,.22,gap);
    if(available>0.)capture=textureLod(orbitOpaque,uv,0.);
  }
  if(available<.999)capture=mix(wetCeramic(hit),capture,available);
  // Resolve once across the boundary between the captured and analytic
  // bed. Skip the extra paths taken for the lens's internal reflections.
  vec3 bed=primary?wetReceiver(capture,receiver):capture.rgb;
#if !defined(VOLUME) && !defined(SMALL)
  return wetPath(bed,path,wetDaylight(p,ray,path));
#else
  return wetPath(bed,path);
#endif
#else
  return wetPath(wetCeramic(hit).rgb,path);
#endif
}
vec3 wetBed(vec3 p,vec3 ray){return wetBed(p,ray,true);}

// The six bays are clipped by the quarter circles of the fluted vault.
// Keep the mullions and handrail in the reflected and inverted planet
// even when the ray points outside both camera images.
float wetPane(vec2 yz,float jamb){
  vec2 corner=max(yz-vec2(orbitSpring,jamb),vec2(0.));
  float edge=min(yz.x-.426,4.675-length(corner));
  return smoothstep(-.016,.018,edge);
}
float brassDistance(float z){
  return abs(fract((z+28.5)*(6./33.5)+.5)-.5)*(33.5/6.);
}
float wetSunlit(vec3 p){
  float tx=(-7.5-p.x)/sunDir.x,tz=(-28.5-p.z)/sunDir.z;
  vec3 q=p+min(tx,tz)*sunDir;
  float opening=tx<tz?wetPane(q.yz,.1):wetPane(q.yx,-1.73);
  float bar=tx<tz?brassDistance(q.z):min(abs(q.x+2.2),q.x+7.36);
  return opening*smoothstep(.071,.176,bar);
}

// Specular microfacets. Integrate the solar disc against the variance
// of a pixel's slopes rather than showing sub-pixel white noise.
vec3 wetSun(vec3 p,vec3 n,vec3 v,float variance){
  float nl=dot(n,sunDir);
  if(nl<=0.||night>.999)return vec3(0.);
  vec3 halfRay=normalize(v+sunDir);
  float nv=max(.018,dot(n,v)),nh=clamp(dot(n,halfRay),0.,1.);
  float g=.000024+clamp(variance*.34,.0,.006);
  float d=1.-nh*nh*(1.-g);
  float vis=nl*sqrt(nv*nv+g)+nv*sqrt(nl*nl+g);
  float power=nl*g*.5/max(1.e-9,d*d*vis);
#ifdef VOLUME
  // The fine capillary tips riding the stretched skin catch a little
  // sunlight either side of the unresolved geometric solar image.
  float crest=g+.00125;
  float rim=1.-nh*nh*(1.-crest);
  float spread=nl*sqrt(nv*nv+crest)+nv*sqrt(nl*nl+crest);
  power=mix(power,nl*crest*.5/max(1.e-9,rim*rim*spread),.016);
#endif
  power*=wetFresnel(dot(v,halfRay),1./waterIOR);
  return sunPower*(wetSunlit(p)*min(27.,power));
}

// The image in the curved water can cover several centimetres on the
// bed per pixel. Filter the diffuser at its real radius before focusing
// its light onto the moving skin. This works outside the camera as well.
#if defined(VOLUME) && !defined(SMALL) && !defined(SECONDARY)
vec3 wetProjector(vec3 hit,vec3 down){
  vec2 bed=hit.xz+down.xz*((2.785+poolLevel)/max(.01,-down.y));
  vec2 delta=bed-orbitLamp(bed);
  float d2=dot(delta,delta);
  float spread=.33*(dot(dFdx(bed),dFdx(bed))+dot(dFdy(bed),dFdy(bed)));
  float width=.012+spread;
  float spot=exp(-d2/width)*(.012/width);
  float scatter=.006/(.077+d2+spread);
  return vec3(.16,1.1,1.32)*(night*(5.6*spot+scatter));
}
#endif

// Look up opaque room detail if the ray survives reprojection. A second
// continuation against the room's envelope covers rays behind the eye
// including the folded highlights around the edge of the lens.
vec3 wetRoom(vec3 p,vec3 r,bool sharp,vec3 prism){
  vec3 wall=mix(vec3(-7.5,0.,-28.5),vec3(12.5,10.85,5.),step(vec3(0.),r));
  vec3 reach=abs(wall-p)/max(vec3(.00001),abs(r));
  if(r.x>.0&&p.y+reach.x*r.y<3.45)reach.x=max(.0,9.1-p.x)/max(.00001,r.x);
  if(r.y<0.)reach.y=max(0.,p.y-poolLevel)/max(.00001,-r.y);
  // Keep the same half-ellipse as the caustic map in reflections
  // of the ceramic vault beyond the camera frustum.
  if(r.y>.001&&p.y+min(reach.x,reach.z)*r.y>orbitEave){
    vec2 q=(p.xy-vec2(2.5,orbitEave))/orbitVaultRadii;
    vec2 d=r.xy/orbitVaultRadii;
    float a=max(dot(d,d),.000001),b=dot(q,d);
    reach.y=(sqrt(max(.0,b*b+a*(1.-dot(q,q))))-b)/a;
  }
  float path=min(reach.x,min(reach.y,reach.z));
  vec3 hit=p+r*path;
  if(path==reach.y&&r.y<0.&&abs(hit.x)<5.&&abs(hit.z+12.5)<12.5){
    vec3 down=refract(r,waterUp,1./waterIOR);
    vec3 under=wetBed(hit,down,sharp);
    float skin=wetFresnel(-r.y,1./waterIOR);
    vec3 up=reflect(r,waterUp);
    vec3 world=orbitalEnv(up);
    vec3 shade=mix(vec3(.76,.68,.64),vec3(.54,.27,.39),night);
#if defined(VOLUME) && !defined(SMALL) && !defined(SECONDARY)
    if(night>.01)under+=wetProjector(hit,down);
#endif
    return mix(under*shade,world*.89,skin);
  }
  float bar=brassDistance(hit.z);
  bool farGlass=hit.z< -28.495;
  if(hit.x< -7.495||farGlass){
    float opening=farGlass?wetPane(hit.yx,-1.73):wetPane(hit.yz,.1);
    if(opening>.002){
      if(farGlass)bar=min(abs(hit.x+2.20),hit.x+7.36);
      // A whole handrail can fall between two rays in the inverted
      // view. Broaden the coverage there while preserving its energy.
#if defined(VOLUME) && !defined(SMALL) && !defined(SECONDARY)
      float web=clamp(.46*fwidth(bar),.021,.34);
      float cap=clamp(.46*fwidth(hit.y),.012,.25);
#else
      const float web=.021,cap=.012;
#endif
      float mullion=1.-min(1.,.123/web)*(1.-smoothstep(.123-web,.123+web,bar));
      float rail=1.-min(1.,.034/cap)*(1.-smoothstep(.034-cap,.034+cap,abs(hit.y-.986)));
      float gilding=(.021/web)*(1.-smoothstep(.0,web,abs(bar-.096)));
      vec3 bronze=mix(vec3(.044,.021,.009),vec3(.001,.002,.003),night);
      bronze+=vec3(1.,.64,.29)*gilding*(1.44-1.27*night);
      vec3 sky;
#ifdef SMALL
      sky=orbitalEnv(r);
#else
      if(sharp)sky=orbitalSky(r);
      else sky=orbitalEnv(r);
#endif
#ifdef VOLUME
      if(sharp&&gl_FrontFacing){
        // The two bends compress the limb and the bright cloud tops
        // into a narrow band. Retain its contrast across the exit.
        vec3 axis=earthAxis();
        float h=dot(r,axis)-limbCos;
#if !defined(SMALL) && !defined(SECONDARY)
        // Differential Snell ray. Resolve only the high frequency
        // atmospheric band in three colours, keeping the full cloud
        // and city sample shared by all three.
        float aa=min(.02,fwidth(h));
        float dw=clamp(dot(prism,axis),-.0035,.0035);
        if(abs(h)<.032&&abs(dw)>.00003){
          vec3 shifted=vec3(earthAir(h-.5*dw,aa).r,0.,earthAir(h+dw,aa).b);
          vec3 central=earthAir(h,aa)*vec3(1.,0.,1.);
          sky=max(vec3(.0),sky+.61*(shifted-central));
        }
#endif
        sky*=1.+(.56-.29*night)*(1.-smoothstep(.01,.21,abs(h)));
      }
#endif
      return mix(bronze,sky*.944,opening*mullion*rail);
    }
  }
  vec3 image=vec3(.0);
  float coverage=.0;
#ifndef SECONDARY
  vec4 clip=wetVP*vec4(hit,1.);
  vec2 uv=wetUV(clip);
  if(clip.w>.05&&wetFrame(uv)>.0){
    float z=axialDepth(uv)/clip.w;
    coverage=wetFrame(uv)*smoothstep(.72,.95,z)*(1.-smoothstep(1.04,1.28,z));
    if(coverage>.0){
      vec4 capture=wetScreen(uv);
      image=sharp?wetReceiver(capture,mix(cameraPosition,hit,z)):capture.rgb;
    }
#ifdef VOLUME
    if((sharp||!gl_FrontFacing)&&z<.72){
      vec3 first=mix(cameraPosition,hit,z);
      if(abs(first.x)<2.36&&first.y>poolLevel-.12&&abs(first.z+18.)<7.1){
        vec4 other=wetOccluded(uv,clip.w*z,clip.w);
        image=other.rgb;
        coverage=wetFrame(uv)*other.a;
      }
    }
#endif
    if(coverage>.999)return image;
  }
#endif
  bool east=hit.x>9.09;
  bool ceiling=hit.y>orbitEave-.02;
  vec3 fill=mix(vec3(.162,.097,.051),vec3(.002,.010,.015),night);
  if(east&&!ceiling){
    // Walnut booths and repeated amber sconces along the gallery.
    float dz=abs(fract((hit.z-1.31)/3.75+.5)-.5)*3.75;
    vec2 q=max(vec2(0.),vec2(dz-.059,abs(hit.y-2.075)-.183));
    vec3 candle=vec3(1.,.47,.12);
    fill=.19*fill+candle*(.021/(.011+dot(q,q))+7.*exp(-1375.*dot(q,q)));
    return mix(fill,image,coverage);
  }
  float rib=smoothstep(.043,.12,bar);
#ifndef SECONDARY
  if(ceiling){
    vec3 n=normalize(vec3((2.5-hit.x)*.043,-1.,.0));
    fill+=.29*orbitCaustics(hit,n);
  }
#endif
  vec3 tint=fill*(.5+.5*rib)*(.89+.11*cos(hit.z*27.));
  return mix(tint,image,coverage);
}

vec3 wetRoom(vec3 p,vec3 r,bool sharp){
  return wetRoom(p,r,sharp,vec3(.0));
}
`,Il=`uniform sampler2D orbitMirror,orbitMirrorDepth;
uniform bool orbitReflect;
uniform mat4 orbitMirrorVP,reflectedInv;

// Reproject at the reflected hit's own depth. A ladder stays pinned
// where it enters the water while the window behind it travels metres.
float reflectedPath(vec2 uv,vec3 p){
  float z=textureLod(orbitMirrorDepth,uv,0.).x;
  vec4 q=reflectedInv*vec4(uv*2.-1.,2.*z-1.,1.);
  return z<.999999?clamp(length(q.xyz/max(.00001,q.w)-p),.012,38.):38.;
}

vec3 wetMirror(vec3 p,vec3 ray,bool below){
  if(!orbitReflect)return below?wetBed(p,ray):wetRoom(p,ray,false);
  vec2 base=wetUV(orbitMirrorVP*vec4(p.x,poolLevel,p.z,1.));
  float path=reflectedPath(base,p);
  vec4 h=orbitMirrorVP*vec4(p,1.);
  vec4 stepRay=orbitMirrorVP*vec4(ray,0.);
  vec2 uv=wetUV(h+stepRay*path);
  float next=reflectedPath(uv,p);
  if(wetFrame(uv)>.01){
    path=mix(path,next,.74);
    uv=wetUV(h+stepRay*path);
  }
  vec2 delta=uv-base;
  vec2 room=mix(base,1.-base,step(vec2(0.),delta));
  // Compress only the outer few percent of the footprint.
  vec2 span=abs(delta)/max(vec2(.001),room);
  vec2 more=max(vec2(0.),span-.84);
  uv=base+sign(delta)*room*(min(span,.84)+more/(1.+more/.16));
  vec2 dims=vec2(textureSize(orbitMirror,0));
  vec2 dx=dFdx(uv)*dims,dy=dFdy(uv)*dims;
  float lod=clamp(.5*log2(max(.01,max(dot(dx,dx),dot(dy,dy))))-.7,0.,1.83);
  vec3 color=textureLod(orbitMirror,uv,lod).rgb;
  return below?wetPath(color,min(path,wetLimit(p,ray))):color;
}
`,cd=`uniform sampler2D orbitLine;

// Rolled shoulders at the crown of a float pull up a narrow ring of
// water. The curvature follows the horizontal and vertical displacement
// of each knot as a stroke pushes the cord to one side.
float floatContact(vec3 p,inout vec3 n){
  if(abs(p.x)>1.46||(p.z< -15.&&lift>.7))return 1.;
  // Knots distributed by arc length slide along Z by as much as a
  // metre when a swimmer pushes the released end near the surface.
  const float pitch=24.912/176.;
  int i=clamp(int(round((-p.z-.044)/pitch)),1,175);
  vec4 knot=texelFetch(orbitLine,ivec2(i,0),0);
  for(int stepIndex=0;stepIndex<2;stepIndex++){
    int next=clamp(i+int(round((knot.z-p.z)/pitch)),1,175);
    if(i==next)break;
    i=next;
    knot=texelFetch(orbitLine,ivec2(i,0),0);
  }
  vec3 d=p-knot.xyz;
  if(abs(d.x)>.24||abs(d.y)>.104)return 1.;
  float r=abs(knot.w);
  float z=max(.0,abs(d.z)-.039);
  float gap=length(vec3(d.xy,z))-r;
  float contact=1.-smoothstep(.049,.104,abs(d.y));
  float meniscus=exp(-max(.0,gap)*74.)*contact;
  vec3 radial=vec3(d.x,0.,sign(d.z)*z);
  n=normalize(n+.27*meniscus*radial/max(.018,length(radial)));
  return 1.-.51*exp(-max(.0,gap)*24.)*contact;
}

// At the silver edge of Snell's window the low orbital horizon spills
// through. Fold only this band of the view back toward the glass,
// keeping the real window positions, ribs, moving sun and cloud field.
vec3 wetHorizon(vec3 p,vec3 n,vec3 v,vec3 silver){
  float cosine=mix(-v.y,dot(n,v),.76);
  float edge=smoothstep(.33,.49,cosine)*(1.-smoothstep(.69,.823,cosine));
  // A breaking sheet over the swimmer can face sideways. Keep the
  // horizon on the upper interface as the crest overturns.
  edge*=smoothstep(.04,.32,-v.y)*(1.-smoothstep(.14,.74,abs(p.y-poolLevel)));
  if(edge<.001)return silver;
  vec2 bearing=normalize(-v.xz+.73*n.xz-vec2(.264,0.));
  vec2 reach=(p.xz+vec2(7.5,28.5))/max(vec2(.001),-bearing);
  vec3 r=vec3(bearing.x,.19+.55*(cosine-.51),bearing.y);
  bool end=reach.y<reach.x;
  vec3 hit=p+r*min(reach.x,reach.y);
  float opening=end?wetPane(hit.yx,-1.73):wetPane(hit.yz,.1);
  float bar=end?min(abs(hit.x+2.2),hit.x+7.36):brassDistance(hit.z);
  float spread=clamp(.44*fwidth(bar),.012,.125);
  float clear=smoothstep(.164-spread,.164+spread,bar);
  float trim=exp(-abs(bar-.124)/spread)*(.019/spread);
  float edgeLight=clamp(.72+6.2*dot(n.xz,sunDir.xz),.41,1.);
  vec3 mullion=mix(vec3(.021,.009,.005),vec3(.002,.005,.009),night)
    +vec3(2.96,1.13,.37)*trim*edgeLight*(1.-.94*night);
  // The rib samples a single fold. The much more distant horizon is
  // resolved over a wider footprint. Preserve the broad displacement
  // of the mesh while averaging the last few capillary bands.
  vec3 fold=mix(-normalize(wetNormal),n,.26);
  float height=mix(-v.y,dot(fold,v),.55);
  vec2 distant=normalize(-v.xz+.57*fold.xz-vec2(.325,0.));
  r=normalize(vec3(distant.x,.89*(height-.776),distant.y));
#ifdef SMALL
  vec3 sky=orbitalEnv(r);
  vec3 glass=vec3(1.08,1.17,1.68);
#else
  vec3 sky=orbitalSky(r);
  float sea=smoothstep(.011,.087,dot(r,earthAxis())-limbCos)*(1.-night);
  vec3 glass=mix(vec3(1.32,1.18,1.58),vec3(.73,1.15,1.85),sea);
#endif
  vec3 window=mix(mullion,sky*glass,clear);
  return mix(silver,window,.967*edge*opening);
}

void main(){
  vec3 p=wetPoint,v=normalize(cameraPosition-p);
  float width=max(length(dFdx(p)),length(dFdy(p)));
  bool below=!gl_FrontFacing;
  vec3 n=poolDetail(p,normalize(wetNormal),clockTime,width);
  float surge=smoothstep(-.32,-.02,impact)*(1.-smoothstep(1.65,3.,impact));
  float crest=surge*smoothstep(.055,.53,abs(p.y-poolLevel));
  if(crest>.001)n=wetCrest(p,n,crest,width);
  float contact=floatContact(p,n);
  if(below)n=-n;
  n=normalize(n+v*max(.0,.012-dot(n,v)));
  float variance=dot(dFdx(n),dFdx(n))+dot(dFdy(n),dFdy(n));
  float eta=below?waterIOR:1./waterIOR;
  float f=wetFresnel(dot(v,n),eta);
  vec3 r=reflect(-v,n);
  vec3 color=wetMirror(p,r,below);
  // Tall breaking sheets can see the lamps and the pool at once,
  // well outside the coverage of the horizontal reflection camera.
  if(!below&&crest>.001)color=mix(color,wetRoom(p,r,false),crest);
  if(f<.99999){
    vec3 ray=refract(-v,n,eta);
    vec3 through=below?wetRoom(p,ray,true):wetBed(p,ray);
    // The near side of a partly submerged float occludes the pool
    // within centimetres of entry. Keep it joined at the waterline.
    if(abs(p.x)<1.4||abs(p.x)>4.47){
      vec4 clip=wetVP*vec4(p,1.);
      vec2 uv=wetUV(clip);
      float gap=axialDepth(uv)-clip.w;
      float close=1.-smoothstep(.028,.128,gap);
      if(close>0.)through=mix(through,textureLod(orbitOpaque,uv,0.).rgb,close);
    }
    // In a grazing view the short ripples expose a greater projected
    // area of the window than the smooth tangent plane would.
    if(!below){
      float grazing=1.-clamp(dot(v,n),0.,1.);
      f+=.19*grazing*grazing*(1.-f);
      float across=crest*smoothstep(-.39,.06,ray.y);
      if(across>.001)through=mix(through,wetPath(wetRoom(p+.36*ray,ray,false),.48),across);
      through*=mix(vec3(.93,.78,.70),vec3(.62,.46,.54),night);
    }
    color=mix(through*contact,color,below?wetSilver(dot(v,n),f):vec3(f));
  }
  if(below)color=wetHorizon(p,n,v,color);
  else color+=wetSun(p,n,v,variance);
  vec4 foam=breakerFroth(p,wetFoam);
  color=mix(color,foam.rgb,foam.a);
  result=vec4(clamp(color,vec3(0.),vec3(2048.)),.24);
}
`,xi=`uniform vec3 wetRadii;
uniform vec4 wetWarp;
in float dropRadius;
#ifndef SECONDARY
uniform sampler2D wetExit,orbitLine;
uniform vec4 wetThroat;
uniform float wetTilt;

// The far side of a folded lip can be hidden from the camera, or a
// reflected ray can turn right around inside the drop. The caustic
// pass has a second view of both faces. Ease it out at grazing angles
// and while the atlas turns towards the lamps during the eclipse.
float wetFoldVisibility(vec3 ray){
  float aligned=abs(dot(ray,night>.39?waterUp:sunDir));
  float steady=1.-smoothstep(.29,.39,night)+smoothstep(.39,.51,night);
  return smoothstep(.09,.15,lift)*steady*smoothstep(.025,.21,aligned);
}

vec4 wetFold(vec3 p,vec3 ray,float path,out float weight){
  mat3 frame=orbitBeamFrame(sunDir,night);
  vec3 start=transpose(frame)*(p-orbitLensCenter),d=transpose(frame)*ray;
  float face=step(.0,d.z);
  float t=.105*path;
  vec4 surface=vec4(0.);
  weight=.0;
  for(int i=0;i<4;i++){
    vec3 q=start+d*t;
    vec2 st=q.xy/orbitBeamSpan+.5;
    if(wetFrame(st)<.001)break;
    vec4 hit=textureLod(orbitInterfaces,vec2(.5*(st.x+face),st.y),0.);
    float coverage=length(hit.xyz);
    if(coverage<.19)break;
    vec3 n=hit.xyz/coverage;
    float side=dot(ray,n);
    float dt=(hit.w/coverage-q.z)*dot(n,frame[2])/max(.15,side);
    t=clamp(t+clamp(dt,-path*.56,path*.73),.002,10.6);
    float w=wetFrame(st)*smoothstep(.16,.73,coverage)*smoothstep(.01,.43,side);
    if(i>0&&w>.001){
      surface=vec4(n,t);
      weight=w*(1.-smoothstep(.047,.61,abs(dt)));
    }
  }
  return surface;
}
#endif

// A local continuation of a fold must match its entry tangent and
// the skew of the principal axes. Inverse shear takes the ray into the
// current ellipsoid, inverse transpose carries the gradient back.
vec4 wetTangent(vec3 n,vec3 ray){
  if(dropRadius>0.){
    float diameter=-2.*dot(ray,n);
    return vec4(normalize(n+diameter*ray),dropRadius*diameter);
  }
  vec3 radii=max(wetRadii,vec3(.025));
  float shear=wetWarp.x/radii.z;
  vec3 support=radii*n;
  support.z+=wetWarp.x*n.x;
  vec3 start=n/length(support);
  vec3 d=vec3(ray.x-shear*ray.z,ray.yz)/(radii*radii);
  d.z-=shear*d.x;
  float span=clamp(-2.*dot(start,ray)/max(.0001,dot(d,ray)),.001,10.6);
  return vec4(normalize(start+d*span),span);
}

// Trace from the front face through the moving body. Reproject the
// refracted ray into its far-side normal/depth map, then intersect its
// tangent plane. The refinement follows the actual folds on the far side
// even as the body comes off the pool.
vec4 wetChord(vec3 p,vec3 n,vec3 ray){
  vec4 estimate=wetTangent(n,ray);
  vec3 exitN=estimate.xyz;
  float path=estimate.w;
#ifndef SECONDARY
  if(dropRadius<=0.){
    vec4 start=wetVP*vec4(p,1.),delta=wetVP*vec4(ray,0.);
    float t=path*.26;
    vec4 remote=estimate;
    float confidence=0.;
    #ifdef SMALL
      const int steps=3;
    #else
      const int steps=4;
    #endif
    for(int i=0;i<steps;i++){
      vec4 clip=start+delta*t;
      vec2 uv=wetUV(clip);
      vec4 sampleBack=textureLod(wetExit,uv,0.);
      float coverage=length(sampleBack.xyz);
      if(coverage<.19||clip.w<.003)break;
      vec3 normal=sampleBack.xyz/coverage;
      float side=dot(ray,normal);
      // Back pixels are premultiplied by their geometric coverage.
      // Unproject along the ray to *this* texel, not the entry texel.
      float shift=sampleBack.w/(coverage*clip.w)-1.;
      vec3 residual=(p+ray*t-cameraPosition)*shift;
      float dt=dot(normal,residual)/max(.15,side);
      t=clamp(t+clamp(dt,-path*.56,path*.73),.002,10.6);
      float w=wetFrame(uv)*smoothstep(.16,.73,coverage)*smoothstep(.01,.43,side);
      if(i>0&&w>.001){
        // Keep distance and tangent from the same iteration when a
        // subsequent sample disappears past the edge of the image.
        remote=vec4(normal,t);
        confidence=w*(1.-smoothstep(.15,1.86,abs(dt)));
      }
    }
#ifndef SMALL
    float visible=wetFoldVisibility(ray);
    if(confidence<.9&&visible>.001){
      float weight;
      vec4 fold=wetFold(p,ray,path,weight);
      float fade=visible*(1.-smoothstep(.58,.9,confidence));
      float extra=max(.0,weight-confidence)*fade;
      confidence+=extra;
      remote=mix(remote,fold,extra/max(.0001,confidence));
    }
#endif
    path=mix(path,remote.w,confidence);
    exitN=normalize(mix(exitN,remote.xyz,confidence));
  }
#endif
  return vec4(exitN,path);
}

#ifndef SECONDARY
// A narrow rope is missed by coarse screen-space ray steps. Project
// broad chords of the live centreline into the plane normal to the ray,
// then test the nearest individual float, including its rolled shoulder.
vec4 wetKnot(int index){
  return texelFetch(orbitLine,ivec2(index,0),0);
}
vec4 wetStrand(vec3 p,vec3 r,float path,float width){
  vec3 end=p+r*path;
  if(min(p.x,end.x)>2.81||max(p.x,end.x)< -1.45||min(p.z,end.z)> -10.)return vec4(0.);
  float best=.42*.42;
  int id=0,previous=72;
  vec3 a=wetKnot(72).xyz-p;
  // The released end curls back over less than half a metre. Tighten
  // the chord spacing there so the floating eye stays visibly joined
  // to the rope even when viewed end-on through a magnifying fold.
  for(int segment=0;segment<22;segment++){
    int i=previous+(previous<144?8:previous<156?4:2);
    vec3 b=wetKnot(i).xyz-p;
    vec3 d=b-a,ortho=d-r*dot(d,r);
    float u=clamp(-dot(a,ortho)/max(.00001,dot(ortho,ortho)),0.,1.);
    vec3 v=a+u*d;
    float along=dot(v,r);
    if(along<0.||along>path){
      vec3 endPoint=r*clamp(along,0.,path);
      u=clamp(dot(endPoint-a,d)/max(.00001,dot(d,d)),0.,1.);
      v=a+u*d;
    }
    v-=r*clamp(dot(v,r),0.,path);
    float error=dot(v,v);
    if(error<best){
      best=error;
      id=previous+int(round(float(i-previous)*u));
    }
    previous=i;
    a=b;
  }
  if(id==0)return vec4(0.);
  id=clamp(id,1,175);
  vec4 bead=wetKnot(id);
  vec3 axis=normalize(wetKnot(id+1).xyz-wetKnot(id-1).xyz);
  vec3 offset=bead.xyz-p;
  float t=clamp(dot(offset,r),0.,path);
  vec3 delta=t*r-offset;
  float radius=abs(bead.w),along=dot(delta,axis);
  vec3 radial=delta-along*axis;
  float gap=length(radial);
  float bevel=max(0.,abs(along)-.033);
  float axisCos=dot(axis,r);
  float run=clamp(along/max(.001,1.-axisCos*axisCos),-.081,.081);
  vec3 filament=delta-axis*run;
  filament-=r*clamp(dot(filament,r),t-path,t);
  float cord=length(filament)-.008;
  float dist=min(length(vec2(max(.0,gap-radius+.027),bevel))-.027,cord);
  float aa=clamp(.43*width,.001,.023);
  float cover=1.-smoothstep(-aa,aa,dist);
  if(cover<=0.)return vec4(0.);
  // Reconstruct the moulded shell at the near intersection. The central
  // part is almost cylindrical. Its raised seam and rolled ends pick up
  // separate highlights as each buoy turns on the tightening cord.
  bool wire=cord<dist+.001;
#ifdef SMALL
  vec3 shell=delta-r*sqrt(max(.000001,radius*radius-dot(delta,delta)));
#else
  // Start on a bounding sphere and close the last few millimetres to
  // the rounded cylinder. A spherical normal alone leaves a flat halo
  // across both shoulders. Only pixels on a float enter this loop.
  float nearSide=sqrt(max(.0,.079*.079-dot(delta,delta)));
  for(int j=0;j<4;j++){
    vec3 q=delta-r*nearSide;
    float depth=dot(axis,q);
    vec2 profile=vec2(length(q-depth*axis)-radius+.027,abs(depth)-.033);
    nearSide=max(.0,nearSide+.027-length(max(profile,vec2(0.))));
  }
  vec3 shell=delta-r*nearSide;
#endif
  float axial=dot(axis,shell);
  float roll=smoothstep(.027,.057,abs(axial));
  float seam=1.-smoothstep(.001,.003+aa,abs(abs(axial)-.0028));
#ifdef SMALL
  vec3 n=normalize(shell+axis*(axial*(1.27*roll-.79)+.00086*seam*axial/(aa+.002)));
#else
  vec3 side=shell-axis*axial;
  float coat=max(0.,1.-(radius-.027)/max(.001,length(side)));
  float cap=sign(axial)*max(.0,abs(axial)-.033);
  float crown=.043*axial+.00092*seam*axial/(aa+.002);
  vec3 n=normalize(side*coat+axis*(cap+crown)-.00013*r);
#endif
  if(wire)n=normalize(filament-.003*r);
  vec3 mirror=reflect(r,n);
  vec3 c=bead.w>0.?vec3(.588,.018,.009):vec3(.826,.681,.409);
  c*=.86+.18*fract(float(id)*.382);
  if(wire)c=vec3(.337,.202,.078);
  vec3 power=mix(vec3(.24,.224,.214),vec3(.025,.026,.034),night);
  power+=.173*sunPower*max(0.,dot(n,sunDir));
  vec3 spec=sunPower*.63*pow(max(0.,dot(mirror,sunDir)),153.);
#ifndef SMALL
  // Continue the west-wall light and wet-film reflection seen on the
  // exposed floats. Only the two deep fixtures reach this span.
  vec3 wall=vec3(-4.985,-1.35,-20.)-bead.xyz;
  vec3 west=normalize(wall);
  float wrap=clamp(.44+.56*dot(n,west),0.,1.);
  float western=max(dot(mirror,west),dot(mirror,normalize(wall+vec3(0.,0.,7.5))));
  vec3 incident=-refract(-sunDir,waterUp,1./waterIOR);
  power+=vec3(.016,.054,.058)*(night*wrap);
  spec+=sunPower*(.17*pow(max(0.,dot(mirror,incident)),218.));
  spec+=vec3(.067,.39,.44)*(night*pow(max(.0,western),146.));
#endif
  if(night>.001){
    // Never swap the source on the centreline. Both banks of lamps
    // light the raised span, with a broad enamel lobe under the pin.
#ifdef SMALL
    const int count=2;
#else
    const int count=4;
#endif
    for(int k=0;k<count;k++){
      float z=count==2?clamp(bead.z,-20.,-15.):k<2?-20.:-15.;
      vec3 d=vec3(k%2==0?-2.5:2.5,-2.785,z)-bead.xyz;
      vec3 incoming=normalize(d);
      float alignment=max(0.,dot(mirror,incoming));
      vec3 flux=vec3(.089,.263,.302)*(night*16./(12.+dot(d,d)));
      power+=flux*max(.0,dot(n,incoming));
      spec+=flux*(.17*pow(alignment,18.)+4.8*pow(alignment,197.));
    }
  }
  float facing=clamp(-dot(r,n),0.,1.);
  c*=power*(.37+.63*facing)*(1.-.31*roll);
  c+=spec*(wire?.06:1.-.45*roll);
  c+=vec3(.34,.75,.84)*pow(1.-facing,5.)*(.036+.011*night);
  return vec4(wetPath(c,.24*t),cover);
}

// Entrained gas is advected in the local frame of the moving volume.
// Resolve the bright rim of a pocket close up. At distance conserve
// its projected area as it and the smaller trailing beads disappear.
float wetPocket(vec3 radial,float radius,float pixel){
  float d=length(radial);
  float cover=1.-smoothstep(max(0.,radius-pixel),radius+pixel,d);
  float area=radius/max(radius,pixel);
  float rim=smoothstep(.24,.91,d/radius);
  return cover*area*area*(1.+area*(rim-.57));
}
float wetInclusions(vec3 p,vec3 ray,float travel,float width,float scale){
  vec3 body=p-orbitLensCenter+ray*travel;
  vec3 swirl=sin(body.yzx*1.31+vec3(.28,-.42,.17)*clockTime);
  vec3 drift=.145*swirl-vec3(0.,.033*clockTime,0.);
  vec3 q=(body+drift)*scale;
  vec3 h=fract(floor(q)*vec3(.1031,.11369,.13787));
  h+=dot(h,h.yzx+19.19);
  vec3 seed=fract((h.xxy+h.yzz)*h.zyx);
  vec3 d=.24+.52*seed-fract(q);
  float z=dot(d,ray);
  vec3 radial=d-z*ray;
  float pixel=clamp(.53*scale*width,.004,.35);
  float radius=.01+.027*seed.z*seed.z;
  float focus=1.-smoothstep(.082,.221,abs(z));
  float current=smoothstep(-.75,.71,swirl.x+.65*swirl.y);
  float light=wetPocket(radial,radius,pixel);
#ifndef SMALL
  if(dot(radial,radial)<.071&&focus>.001){
    vec3 flow=normalize(vec3(.12+.37*swirl.z,.46+.25*swirl.x,.41*swirl.y));
    vec3 trail=(flow-ray*dot(flow,ray))*(.056+.047*seed.x);
    light+=.79*wetPocket(radial-trail,.54*radius,pixel);
    light+=.59*wetPocket(radial-trail*(1.25+.53*seed.y),.38*radius,pixel);
  }
#endif
  return light*current*focus*smoothstep(.14,.53,seed.x);
}

// While the throat remains open the ray may still arrive at the tiled
// bed without passing a second interface. Invert sliceX and sliceWidth
// from fluid-field.js at the moving cross-section of the neck.
float wetConnection(vec3 p,vec3 ray){
  if(dropRadius>0.||wetThroat.w<=0.||ray.y>=-.0001)return 0.;
  float tilt=.0,radius=.0;
  for(int i=0;i<2;i++){
    float level=wetThroat.y+wetTilt*tilt;
    vec2 q=p.xz-wetThroat.xz+ray.xz*max(.0,(level-p.y)/ray.y);
    float z=q.y/wetRadii.z;
    float x=(q.x-z*(wetWarp.x+z*wetWarp.y))/(wetRadii.x*(1.+wetWarp.z*(z*z-.28)));
    radius=length(vec2(x,z));
    tilt=dot(vec2(.67,-.7424),vec2(x,z))/max(.001,radius);
  }
  float d=wetThroat.w-wetWarp.w*tilt-radius;
  return max(smoothstep(-.028,.028,d),1.-smoothstep(.0,.066,lift));
}

// Use the same light-space interface as the hall caustics. At a
// sample within the fluid, compare the area of a narrow pencil of
// incident rays to the area after refraction at the illuminated skin.
// The projector axes, refraction and envelope follow caustic-lens.frag.
float wetBeam(vec3 p,vec3 ray){
  mat3 frame=orbitBeamFrame(sunDir,night);
  vec3 q=transpose(frame)*(p-orbitLensCenter);
  vec2 uv=q.xy/orbitBeamSpan+.5;
  vec4 hit=textureLod(orbitInterfaces,uv*vec2(.5,1.),0.);
  float seen=smoothstep(.32,.86,dot(hit.xyz,hit.xyz))*wetFrame(uv);
  vec3 n=normalize(mix(-frame[2],hit.xyz,seen));
  vec3 entry=p+frame[2]*(hit.w-q.z);
  vec3 incident=-sunDir;
  float beam;
#ifndef SMALL
  if(night>.39){
    vec2 lamp=orbitLamp(entry.xz),source=orbitProjector(lamp);
    vec2 foot=orbitLampFoot(entry,source,poolLevel);
    vec3 axis=normalize(vec3(foot.x-source.x,9.+poolLevel,foot.y-source.y));
    float group=orbitLampGroup(entry.xz,lamp);
    incident=normalize(mix(waterUp,refract(axis,-waterUp,orbitIOR),group));
    beam=.13+.87*orbitLampWeight(foot-lamp)*group;
  }else
#endif
  beam=orbitAperture(entry,sunDir);
  vec3 bent=refract(incident,n,1./waterIOR);
  vec3 d=transpose(frame)*bent;
  float path=max(.0,q.z-hit.w)/max(.1,d.z);
  vec2 bend=q.xy+path*d.xy;
  float before=abs(determinant(mat2(dFdx(q.xy),dFdy(q.xy))));
  float after=abs(determinant(mat2(dFdx(bend),dFdy(bend))));
  float focus=clamp(before/max(.000001,after),.15,6.);
  float c=dot(-bent,ray);
  float phase=.28+.074*pow(max(.09,1.36-1.2*c),-1.5);
  return beam*phase*seen*focus*smoothstep(.0,.2,path);
}

// The strand and its bubble wake remain visible through the throat
// before the last sheet parts. Sample sunlight along the submerged
// path so a mullion casts through it as the mass slides past the bay.
vec3 wetInterior(vec3 color,vec3 p,vec3 ray,float path,float width){
  vec4 bead=wetStrand(p,ray,path,width);
  color=mix(color,bead.rgb,bead.a);
  float depth=path;
  if(ray.y<-.001)depth=min(path,max(.0,(p.y-poolLevel)/-ray.y));
  if(depth<.01)return color;
  float air=wetInclusions(p,ray,min(.46,.19*depth),width,5.2);
#ifndef SMALL
  air+=.78*wetInclusions(p,ray,min(1.72,.56*depth),width,9.9);
#endif
  air*=smoothstep(.01,.52,depth)*(1.-.61*bead.a);
  color+=mix(vec3(8.19,5.12,2.77),vec3(.54,1.65,1.93),night)*air;
  if(lift>.09){
    vec3 trans=1.-exp(-vec3(.056,.121,.175)*depth);
    float fade=smoothstep(.09,.46,lift)*(1.-.84*bead.a);
    if(night<.39){
      float exposure=wetBeam(p+.35*depth*ray,ray);
#ifndef SMALL
      exposure=.5*(exposure+wetBeam(p+.72*depth*ray,ray));
#endif
      float beam=min(2.8,exposure+.73*max(.0,exposure-.74));
      color+=sunPower*trans*(.0040*fade*beam*(1.-smoothstep(.2,.39,night)));
    }
#ifndef SMALL
    else if(night>.42){
      float exposure=wetBeam(p+.42*depth*ray,ray);
      color+=vec3(.0018,.028,.031)*trans*(exposure*fade*smoothstep(.42,.94,night));
    }
#endif
  }
  return color;
}
#endif

// A reflected ray is still in the water. Continue to the next exit
// before looking up the room. Rays trapped a second time graze that
// exit. Limit the travel at the last tangent of a thinning fold.
vec3 wetRelease(vec3 ray,vec4 next,out float travel){
  float cosine=dot(ray,next.xyz);
  float weight=smoothstep(.08,.25,cosine);
  vec3 tangent=waterIOR*(ray-cosine*next.xyz);
  vec3 direction=tangent+next.xyz*sqrt(max(.0001,1.-dot(tangent,tangent)));
  travel=next.w*weight;
  return normalize(mix(ray,direction,weight));
}

vec3 wetAttenuate(vec3 light,float travel){
  vec3 sigma=mix(vec3(.254,.101,.069),vec3(.225,.111,.091),night);
  vec3 ambient=mix(vec3(.0009,.006,.0074),vec3(.00032,.0027,.0038),night);
  return mix(ambient,light,exp(-sigma*travel));
}

vec3 wetLens(vec3 p,vec3 n,vec3 v,float width,float landing){
  vec3 ray=refract(-v,n,1./waterIOR);
#if !defined(SECONDARY) && !defined(DETACHED)
  float connection=wetConnection(p,ray);
  // Both ends of the pinch use the same refracted hit. Keep its
  // receiver and shadow together as the two optical paths merge.
  vec3 lower=vec3(0.);
  if(connection>.001||landing>.001)lower=wetBed(p,ray);
  vec3 landed=lower*mix(vec3(.93,.78,.70),vec3(.62,.46,.54),night);
  if(landing>=1.)return landed;
  if(connection>.999)return mix(wetInterior(lower,p,ray,wetLimit(p,ray),width),landed,landing);
#endif
  vec4 chord=wetChord(p,n,ray);
  vec3 exitPoint=p+ray*chord.w;
  vec3 exitN=lensDetail(exitPoint,chord.xyz,clockTime,width);
#if !defined(SMALL) && !defined(SECONDARY)
  // Waves on the far side of the lens span a larger pixel footprint.
  // Keep the silhouette sharp where that face is seen edge-on.
  float cone=smoothstep(.68,.98,dot(ray,chord.xyz))*smoothstep(.37,2.1,chord.w);
  exitN=normalize(mix(exitN,chord.xyz,.48*cone));
#endif
  float internal=wetFresnel(dot(ray,exitN),waterIOR);
  vec3 bounced=reflect(ray,exitN);

  float extra=.0;
  vec3 reflectedAt=exitPoint;
  if(internal>.08&&dropRadius<=0.){
    vec4 next=wetTangent(exitN,bounced);
#if !defined(SECONDARY) && !defined(SMALL)
    float visible=wetFoldVisibility(bounced)*smoothstep(.09,.42,internal);
    if(visible>.001){
      float confidence;
      vec4 actual=wetFold(exitPoint,bounced,max(.32,next.w),confidence);
      confidence*=visible*(1.-.54*smoothstep(.031,.107,width));
      next=mix(next,actual,confidence);
      next.xyz=normalize(next.xyz);
    }
#endif
    vec3 released=wetRelease(bounced,next,extra);
    reflectedAt+=extra*bounced;
    bounced=released;
  }
  vec3 outRay=internal>=.99999?bounced:refract(ray,-exitN,waterIOR);
  vec3 prism=vec3(0.);
#if !defined(SMALL) && !defined(SECONDARY)
  // Trace the blue end of the spectrum through the same pair of
  // tangent planes. Near internal reflection the critical cone below
  // handles its loss, with no invented second image of the planet.
  if(dropRadius<=0.&&internal<.28){
    vec3 blue=refract(-v,n,1./wetIndex.b);
    vec3 outBlue=refract(blue,-exitN,wetIndex.b);
    if(dot(outBlue,outBlue)>.8)prism=outBlue-outRay;
  }
#endif
  vec3 light=wetRoom(internal>=.99999?reflectedAt:exitPoint,outRay,dropRadius<=0.,prism);
  if(internal>.08&&internal<.99999){
    float branch=smoothstep(.08,.13,internal);
    vec3 weight=wetSilver(dot(ray,exitN),internal)*branch;
    light=mix(light,wetRoom(reflectedAt,bounced,false),weight);
    extra*=branch;
  }
  vec3 color=wetAttenuate(light,chord.w+internal*extra);
#ifndef SECONDARY
  if(dropRadius<=0.){
    // Short, unresolved paths along the rear wall of the water have
    // lower angular deviation. Sample behind the exit, excluding the
    // foreground rope. This lets the real jambs remain legible through
    // the body even when its central image is completely inverted.
    vec4 h=wetVP*vec4(exitPoint,1.);
    vec2 uv=wetUV(h);
    float live=wetFrame(uv)*smoothstep(.1,.52,axialDepth(uv)-h.w);
    float fringe=1.-smoothstep(.08,.89,abs(dot(ray,exitN)));
    vec3 behind=wetScreen(uv).rgb;
    float partial=mix(.021+.062*internal+.116*fringe,.043+.068*internal+.072*fringe,night);
    // A direct view of the sun in the background is a different path
    // from the transmitted disc. Keep that second exposure out of it.
    float attenuate=min(1.,.142/max(.001,max(behind.r,max(behind.g,behind.b))));
    color=mix(color,wetAttenuate(behind,.32*chord.w),live*partial*attenuate);
    // A submerged projector or the window makes the critical angle
    // visible as a fine, bright fold just inside the contour.
    float angle=dot(ray,exitN);
    vec3 cusp=abs(angle-wetCritical);
    float spread=.003+clamp(.55*fwidth(angle),.001,.095);
    vec3 line=.0038*exp(-cusp/spread)/spread;
    // The fold concentrates the light reaching it. The indigo vault
    // leaves most of it dark, with glints only on the lamp images.
    vec3 incident=mix(vec3(.69,.49,.28),vec3(.0007,.005,.007),night);
    color+=(incident+min(.39*light,vec3(.154)))*line;
    // A pencil of sunlight can reach the eye through both moving
    // surfaces without reflecting off the near face. Broaden the
    // transmitted solar image by the unresolved rear-face slopes.
    if(sunPower.r>.0&&dot(exitN,sunDir)>.0){
      vec3 source=-refract(-sunDir,exitN,1./waterIOR);
      float offset=max(0.,1.-dot(source,ray));
      float blur=.000082+min(.001,.36*fwidth(offset));
      float glint=.000133*exp(-offset/blur)/blur+.0022*exp(-180.*offset);
      color+=sunPower*(glint*wetSunlit(exitPoint)*(1.-internal));
    }

    // The interior skin facing the pool catches the moving return
    // on the tile bed. Retain the high-frequency ridges nearest the
    // water and integrate the footprint as the suspended mass lifts.
    vec3 samplePos=mix(p,exitPoint,.62);
    float height=max(.0,samplePos.y-poolLevel);
    vec2 foot=samplePos.xz+1.37*exitN.xz;
    float px=float(textureSize(orbitFlux,0).x)/orbitPoolSpan.x;
    float scale=log2(max(1.,px*(.022+height*.014+1.31*width)));
    vec2 bed=(foot-orbitPoolMid)/orbitPoolSpan+.5;
    float source=textureLod(orbitFlux,bed,scale).x;
    float caustic=.19+.48*source+1.35*max(.0,source-1.1);
    float aperture=smoothstep(.08,.43,height)/(1.+.45*height*height);
    vec3 tint=mix(vec3(.041,.112,.108),vec3(.002,.027,.038),night);
    color+=tint*(.18+.82*fringe)*aperture*min(3.,caustic);
#ifndef SMALL
    // The inner face looking down into each projector has a narrow
    // cyan return. Break up its footprint with the live caustic map.
    if(night>.42&&n.y<.0){
      vec2 lamp=orbitLamp(p.xz);
      vec2 base=orbitLampFoot(p,orbitProjector(lamp),poolLevel);
      float weight=orbitLampGroup(p.xz,lamp)*orbitLampWeight(base-lamp);
      float low=-n.y/(1.+.35*max(.0,p.y-poolLevel));
      float fine=textureLod(orbitFlux,bed,max(.0,scale-1.31)).x;
      float fold=.15*max(.0,caustic-.82)+1.21*max(.0,fine-1.08*source);
      color+=vec3(.0013,.041,.053)*(smoothstep(.42,.94,night)*low*weight*min(3.,fold));
    }
#endif
#ifndef DETACHED
    if(connection>.001){
      color=mix(color,lower,connection);
      chord.w=mix(chord.w,wetLimit(p,ray),connection);
    }
#endif
    color=wetInterior(color,p,ray,chord.w,width);
#ifndef DETACHED
    if(landing>.001)color=mix(color,landed,landing);
#endif
  }
#endif
  return color;
}

void main(){
  vec3 p=wetPoint,v=normalize(cameraPosition-p);
  float width=max(length(dFdx(p)),length(dFdy(p)));
#ifdef DETACHED
  const bool inside=false;
#else
  bool inside=!gl_FrontFacing;
#endif
  vec3 normal=normalize(wetNormal);
  vec3 n=lensDetail(p,normal,clockTime,width);
#if !defined(SECONDARY) && !defined(DETACHED)
  // The last pockets close onto water, not onto a second air interface.
  // Blend towards the pool's optical path as pressure builds on the lip.
  float landing=dropRadius>0.?0.:smoothstep(-.312,-.076,impact);
  float continuity=dropRadius>0.?0.:max(landing,1.-smoothstep(.016,.39,abs(p.y-poolLevel)));
  if(continuity>.001)n=normalize(mix(n,poolDetail(p,normal,clockTime,width),continuity));
  if(landing>.001)n=wetCrest(p,n,landing*smoothstep(.055,.53,abs(p.y-poolLevel)),width);
#else
  const float landing=0.;
#endif
  if(inside)n=-n;
  n=normalize(n+v*max(.0,.012-dot(n,v)));
  float variance=dot(dFdx(n),dFdx(n))+dot(dFdy(n),dFdy(n));
  float f=wetFresnel(dot(v,n),inside?waterIOR:1./waterIOR);
  vec3 r=reflect(-v,n);
  vec3 reflected;
#if !defined(SMALL) && !defined(SECONDARY) && !defined(DETACHED)
  if(inside&&dropRadius<=0.&&continuity<.999){
    // Looking out from a suspended lobe, the bright silver fringe
    // sees the opposite side of that same lobe. Trace it through the
    // live back face, including the rope caught between the two.
    float travel;
    vec3 outRay=wetRelease(r,wetChord(p,-n,r),travel);
    reflected=wetAttenuate(wetRoom(p+r*travel,outRay,false),travel);
    float lower=wetConnection(p,r);
    if(lower>.001){
      reflected=mix(reflected,wetBed(p,r,false),lower);
      travel=mix(travel,wetLimit(p,r),lower);
    }
    if(f>.08){
      vec3 nearSide=wetInterior(reflected,p,r,travel,width);
      reflected=mix(reflected,nearSide,smoothstep(.08,.23,f));
    }
  }else
#endif
  reflected=wetRoom(p,r,false);
#if !defined(SECONDARY) && !defined(DETACHED)
  if(continuity>.001)reflected=mix(reflected,wetMirror(p,r,inside),continuity);
#endif
  vec3 color=reflected;
  if(f<.99999){
    vec3 through=inside?wetRoom(p,refract(-v,n,waterIOR),true):wetLens(p,n,v,width,landing);
#if !defined(SECONDARY) && !defined(DETACHED)
    if(landing>.001&&!inside){
      float grazing=1.-clamp(dot(v,n),0.,1.);
      f+=landing*.19*grazing*grazing*(1.-f);
    }
#endif
    color=mix(through,reflected,inside?wetSilver(dot(v,n),f):vec3(f));
  }
  if(!inside){
    color+=wetSun(p,n,v,variance);
    // Only the grazing, sun-facing corrugations catch a strong rim.
    // Fade the edge of the sheet into the undisturbed water below.
    float nv=clamp(dot(v,n),0.,1.);
    float arc=.092+.62*sqrt(min(.13,variance));
    float rim=.083/arc*exp(-max(.0,nv-.027)/arc)*smoothstep(.022,.42,abs(p.y-poolLevel));
    float field=.4+.6*pow(max(.0,dot(-sunDir,v)),3.);
    float caught=exp(-6.*abs(dot(n,sunDir)));
    float imprint=abs(dot(n-normal,sunDir));
    float crests=.41+.59*smoothstep(.001,.012,imprint)*(1.-smoothstep(.018,.104,width));
    vec3 beam=sunPower*wetSunlit(p)*(.012+.27*caught)*field*crests;
    vec3 blue=vec3(.004,.115,.156)*(night+.43)*crests;
    color+=rim*(beam+blue);
  }
  color=mix(color,mix(vec3(.68,.86,.88),vec3(.061,.258,.28),night),.65*clamp(wetFoam,0.,1.));
#if !defined(SECONDARY) && !defined(DETACHED)
  if(landing>.001){
    vec4 foam=breakerFroth(p,wetFoam);
    color=mix(color,foam.rgb,foam.a*landing);
  }
#endif
  result=vec4(clamp(color,vec3(0.),vec3(2048.)),.24);
}
`,jl=`// Bubbles arrive on the same front as the displacement wave, but move
// with the water parcels afterwards. The dark holes are gaps in the
// froth, so they still show the refracted pool.
// Evaluate the four corners of one horizontal cut together. Carry the
// third coordinate through the hash so vertical films keep the same
// grain size as the low wake and never stretch into streaks.
vec4 foamPlane(vec3 p){
  vec4 x=fract((p.x+vec4(0.,1.,0.,1.))*.1031);
  vec4 y=fract((p.y+vec4(0.,0.,1.,1.))*.11369);
  float z=fract(p.z*.13787);
  vec4 h=x*(y+19.19)+y*(z+19.19)+z*(x+19.19);
  return fract((x+y+2.*h)*(z+h));
}

float sprayNoise(vec3 v){
  vec3 a=floor(v),f=fract(v);
  f=f*f*(3.-2.*f);
  vec4 cell=mix(foamPlane(a),foamPlane(a+vec3(0.,0.,1.)),f.z);
  vec2 pair=mix(cell.xy,cell.zw,f.y);
  return mix(pair.x,pair.y,f.x);
}

// Once the rim has drained, thin islands of bubbles drift into the
// eddies under the coping. Their coordinates travel with the current,
// so fading them out does not dissolve stationary noise on the pool.
float foamPatch(vec2 uv){
  vec4 corners=foamPlane(vec3(floor(uv),.71));
  vec2 f=fract(uv);
  f=f*f*(3.-2.*f);
  vec2 pair=mix(corners.xy,corners.zw,f.y);
  return mix(pair.x,pair.y,f.x);
}

// Resolve the rounded cells near the swimmer. Average them back into
// their parent patches in the distance, especially at grazing angles.
float bubbleRims(vec2 uv,float pixel){
  if(pixel>=.013)return 0.;
  // Stagger the cells and give small bubbles more room to move. Hold
  // the rims inside their cells to keep the optical crescents intact.
  vec2 q=mat2(.8,.6,-.6,.8)*uv*37.;
  q.x+=fract(.618*floor(q.y));
  vec4 seed=foamPlane(vec3(floor(q),4.8));
  float radius=.068+.276*seed.x*seed.x;
  vec2 delta=fract(q)-.5-(.73-1.72*radius)*(seed.yz-.5);
  float d=length(delta);
  float w=.021+15.*pixel;
  float rim=(1.-smoothstep(.0,w+.017,abs(d-radius)))*
    (.65+.35*clamp(dot(delta,vec2(-.61,.79))/radius,-1.,1.));
  float lens=1.-smoothstep(radius-w,radius+w,d);
  float raft=smoothstep(.18,.58,seed.w)*(1.-smoothstep(.004,.013,pixel));
  return (rim*.061/w-.44*lens)*raft;
}

vec4 breakerFroth(vec3 p,float aeration){
  if(impact<=-.37||impact>=108.)return vec4(0.);
  vec2 q=p.xz+vec2(0.,19.);
  float d=length(q);
  float edge=min(5.-abs(p.x),min(p.z+25.,-p.z));
  if(impact>=12.&&(d>10.3||(edge>.35&&impact>37.)))return vec4(0.);
  float pixel=max(length(dFdx(p)),length(dFdy(p)));
  float t=impact-d/4.4;
  if(t<-.58&&d>=4.95)return vec4(0.);
  float wake=max(0.,t);
  float cling=1.-smoothstep(.0,.79,edge);
  vec2 flow=q/max(.01,d);
  // The first returning wave breaks up the outer lip. Its timing
  // matches the nearest two image sources of the free surface.
  float echo=impact-min(length(vec2(10.-abs(q.x),q.y)),length(vec2(q.x,q.y+12.)))/4.4;
  vec2 st=p.xz-.35*flow*(1.-exp(-2.1*wake));
  st+=flow*(.25*smoothstep(-.11,1.42,echo))*(1.-smoothstep(4.2,7.6,d));
  float travel=6.*(1.-exp(-wake*.22))+.079*wake;
  st+=vec2(.157,-.212)*sin(st.yx*vec2(1.74,1.3)+vec2(.43,-.52)*travel);
  st+=.047*sin(3.8*st.yx+.69*travel)+.023*sin(6.91*st+vec2(.56,-.24)*travel);
  float skim=0.;
  if(wake>.11&&d<10.3){
    // Broad streaks on the returning wave last a few seconds, finer
    // rafts outlive them in the lee of the overflow lip.
    float film=exp(-.086*wake)*(1.-smoothstep(21.,34.,wake));
    float trapped=(1.-smoothstep(23.,104.,wake))*exp(-.013*wake);
    float band=1.-smoothstep(.09,1.35,abs(length(st+vec2(0.,19.))-3.58));
    float waterline=1.-smoothstep(.016,.34+.51*film,edge);
    float bank=(.32+.36*cling)*waterline*trapped+(.17+.42*band)*film;
    if(bank>.009){
      float patchiness=foamPatch(st*1.91);
      float ridges=foamPatch(6.27*st+2.1*patchiness);
      float vein=foamPatch(23.2*st+2.7*ridges);
      float islands=.5*patchiness+.33*ridges+.17*vein;
      float life=smoothstep(.11,1.6,wake)*(1.-smoothstep(6.65,10.3,d));
      float density=smoothstep(.58-.19*bank,.81-.23*bank,islands);
      skim=life*bank*density*(.34+.81*vein);
    }
  }
  if(impact>=12.&&skim<.001)return vec4(0.);
  float cells=bubbleRims(st,pixel);
  skim=min(.77,skim*max(0.,1.+cells));
  vec2 lamp=vec2(abs(p.x)-2.5,p.z+clamp(round(-p.z/5.),1.,4.)*5.);
  float lit=1./(1.+.43*dot(lamp,lamp));
  vec3 scatter=vec3(.042,.114,.137)+vec3(.161,.278,.289)*lit;
  if(night<1.){
    // Only the last islands see the sun return. The low opening casts a
    // sharp shadow across the western edge while the ceramic stays bright.
    vec3 day=vec3(.48,.59,.63);
    day+=sunPower*wetSunlit(p)*(.068+.081*max(.0,cells));
#ifndef SMALL
    if(skim>.006){
      vec3 indirect=orbitGI(p,waterUp);
      day+=.64*bounce*min(indirect,vec3(.84))*smoothstep(.006,.046,skim);
    }
#endif
    scatter=mix(day,scatter,night);
  }
  if(impact>=12.)return vec4(scatter*(.88+.24*cells),skim);

  // Carry a second material velocity up the crest and into the
  // descending stream. Keep the foam sparse in the hollows.
  float face=1.-smoothstep(.05,.57,abs(t));
  float reflected=1.-smoothstep(.0,.48,abs(echo));
  float crest=smoothstep(-.1,.27,p.y);
  float crown=(1.-smoothstep(2.4,3.95,d))*smoothstep(.0,.22,impact);
  float contact=smoothstep(-.36,-.12,impact)*(1.-smoothstep(.046,.29,impact));
  float foot=0.;
  if(contact>.001){
    // The outside of the elliptical skirt is rolling sideways rather
    // than up. The air sheared off there spreads even in shallow water.
    float rim=length(q*vec2(1.,.738))-2.83-2.88*impact;
    float skirt=1.-smoothstep(.16,.72,abs(rim));
    float ink=smoothstep(.025,.53,p.y-.27*max(0.,-impact));
    foot=contact*(1.-smoothstep(4.13,4.94,d))*max(.84*ink,skirt*(.52+.49*ink));
    st-=flow*skirt*contact*1.95*impact;
  }
  float cap=(face+.54*reflected)*(.17+.63*crest)+crown*(.31+.52*crest)+foot;
  float spume=smoothstep(-.19,.15,t)*(1.-smoothstep(1.9,7.6,wake));
  float strength=(cap+.65*spume+.47*cling*spume)*exp(-.109*d-.27*wake);
  float alive=smoothstep(-.346,-.066,impact)*(1.-smoothstep(8.2,12.,impact));
  if(strength+.42*aeration<.009)return vec4(scatter*(.88+.24*cells),skim);
  float height=max(0.,p.y+.13);
  float strand=height-1.92*impact*max(0.,1.-abs(impact));
  vec3 parcel=vec3(st,strand);
  float coarse=sprayNoise(parcel*5.18);
  float churn=sprayNoise(parcel*17.73+.86*coarse);
  float grit=sprayNoise(parcel*42.7+vec3(.51,-.32,.13)*churn);
  grit=mix(grit,.5,.89*smoothstep(.024,.076,pixel));
  float density=.46*coarse+.35*churn+.19*grit;
  float cover=smoothstep(.57-.17*strength,.8-.14*strength,density);
  float air=smoothstep(.21,.8,.58*grit+.42*churn);
  float milk=crest*(.103+.33*aeration+.26*foot)*air;
  float foam=alive*(strength+.42*aeration)*(.033+milk+cover*(.18+.59*air));
  float glitter=crest*smoothstep(.64,.91,.8*grit+.2*churn);
  vec3 white=scatter*(.57+.79*air)+glitter*vec3(.238,.43,.457);
  float mixin=alive*smoothstep(.0,.25,strength);
  vec3 color=mix(scatter*(.88+.24*cells),white,mixin);
  return vec4(color,min(.93,foam*(1.+.44*cells)+skim));
}

// Corrugations carried up the walls of the falling splash. Sample in
// three dimensions so even near-vertical sheets keep fine structure.
vec3 wetCrest(vec3 p,vec3 n,float strength,float width){
  p.y-=.86*impact;
  vec3 q=p+.04*sin(p.yzx*14.+impact*6.5);
  vec3 a=sin(q.zxy*vec3(31.,51.,29.)+q.yzx*vec3(22.,13.,39.));
  vec3 b=cos(q.yzx*vec3(-17.,18.,31.)+q*vec3(12.,-36.,-15.));
  float breakup=sprayNoise(q*11.7);
  vec3 slope=(.098*a+.073*b)*strength*(.46+1.08*breakup)*(1.-smoothstep(.033,.125,width));
  return normalize(n+slope-n*dot(n,slope));
}
`,ld=`
precision highp float;
in vec3 wetNormal;
out vec4 result;
void main(){
  result=vec4(normalize(wetNormal),1./gl_FragCoord.w);
}`;function fd(e,t,n,s){const r=Ni(1,1,!0);r.texture.name="L’Apesanteur · interface arrière";const a={wetVP:{value:new Z0},wetInv:{value:new Z0},reflectedInv:{value:new Z0}},o={poolLevel:{value:-.13},orbitReflect:{value:!0},...e,...a,wetExit:{value:r.texture},wetThroat:{value:new wr},wetWarp:{value:new wr},wetTilt:{value:0},wetRadii:{value:s?.radii??new re(2.55,2.05,3.85)}},i=id.replace("#include <earth>",n.earth).replace("#include <visitor>",N2).replace("#include <gi>",n.gi).replace("#include <caustics>",n.caustics).replace("#include <ripples>",u3),c=t?`#define SMALL
`:"",l=`#define VOLUME
`;function f(S,R,C,F=Oa){const N=Vn(R,c+C,o,{side:F});return N.name="L’Apesanteur · "+S,N}const h=f("surface",Br,i+Il+jl+cd),d=f("suspension",l+Br,l+i+Il+jl+xi),m=t?null:f("suspension libre",l+Br,`#define DETACHED
`+l+i+xi,ih),p=f("contrechamp",l+Br,`#define SECONDARY
`+l+i+xi),u=f("sortie",`#define EXIT
`+l+Br,ld,sh),b=new O2;let v,x;function y(S){v||(v=new $n(S.surface,h),x=new $n(S.mass,d));const R=S.profile;return R&&(o.wetThroat.value.set(R.cx,R.level+R.lip,R.cz,R.neck),o.wetWarp.value.set(R.lean,R.bow,R.pinch,R.shift??0),o.wetTilt.value=R.lip*R.steer),S.radii&&(o.wetRadii.value=S.radii),S.mass.drawRange.count>0}function k(S,R){const C=S.profile,F=S.mass.boundingSphere;if(!m||!F||!C||C.neck>0||C.join>0||C.impact>=-.37)return!1;const N=S.mass.boundingBox?.min.y;if(!(N>=C.level+.391))return!1;const _=R.projectionMatrix.elements,J=R.near*Math.hypot(1,(1+Math.abs(_[8]))/_[0],(1+Math.abs(_[9]))/_[5]);return R.position.y+J<N||R.position.distanceTo(F.center)>F.radius+J}function L(S,R,C){const F=S.boundingBox;return S.drawRange.count>0&&(!F||!S2(R.planes,F)&&(!C||C.throughOpenings(F)))}const M={};function w(S,R,C){return M.sheet=L(s.surface,R,C),M.mass=L(s.mass,R,C),M.detached=M.mass&&k(s,S),M.mirror=M.sheet||M.mass&&!M.detached,M}function P(S,R,C,F=s,N=null){if(!y(F)||N&&!L(F.mass,N))return;const _=S.autoClear;try{S.autoClear=!1,S.setRenderTarget(C),x.material=p,S.render(x,R)}finally{S.autoClear=_}}function D(S,R,C,F=s,N=null,_=null){const J=y(F)&&(!_||_.mass)&&(!N||N.intersectsSphere(F.mass.boundingSphere)),Y=S.autoClear,ue=S.autoClearDepth;if(J){const le=Math.min(1,(t?512:1024)/Math.max(C.width,C.height));r.setSize(Math.ceil(C.width*le),Math.ceil(C.height*le));const We=S.getClearAlpha();S.getClearColor(b);try{S.setClearColor(0,0),S.autoClear=S.autoClearDepth=!0,x.material=u,S.setRenderTarget(r),S.render(x,R)}finally{S.setClearColor(b,We),S.autoClearDepth=ue,S.autoClear=Y}}const Ge=a.wetVP.value;Ge.multiplyMatrices(R.projectionMatrix,R.matrixWorldInverse),a.wetInv.value.copy(Ge).invert(),o.orbitReflect.value&&a.reflectedInv.value.copy(e.orbitMirrorVP.value).invert();try{S.autoClear=!1,S.setRenderTarget(C),(!_||_.sheet)&&S.render(v,R),J&&(x.material=(_?_.detached:k(F,R))?m:d,S.render(x,R))}finally{S.autoClear=Y}}function T(){for(const S of[r,h,d,p,u])S.dispose();m?.dispose()}return{select:w,draw:D,drawMirror:P,dispose:T,warm:{sheet:h,body:d,free:m,reflection:p,underside:u,back:r}}}const qu=15129802,Dc=16511970,hd=15726323,Al=16775151,Mu=16773084,ec=15717035,gi=12095854,Cl=11041353,K1=4602160;function Dl(e,t,n,s,r,a){const o=e.pose.elements[12]*2.37+e.pose.elements[14]*.77+e.pose.elements[13]*1.51,i=t*.5,c=n*.5,l=a?0:Math.min(.036,.109*t),f=a?Math.min(n/.196,1):1,h=s?.045:.071,d=e.compact?[[0,-.021],[0,-.003],[.004,0],[.026,0],[.033,.005],[.043,-.009]]:[[0,-.022],[0,-.003],[.002,-6e-4],[.004,0],[.024,0],[.027,.001],[.03,.0045],[.033,.005],[.036,.0033],[.039,-.003],[.043,-.009]];s?d.push([h,-.011]):d.push([.049,-.009],[.068,-.001],[h,-5e-4]);const m=(v,x)=>c-x*f-l*Math.min(x/.03,1)*(.5+.435*Math.cos(q*v)+.065*Math.cos(2*q*v)),p=a?1:e.compact?9:21,u=r?15002600:hd;for(let v=0;v<4;v++){const x=v%2===0;e.patch("merisier",u,v===2?p:1,d.length-1,(y,k)=>{const[L,M]=d[Math.round(k*(d.length-1))],w=-c+L*f,P=m(0,L),D=i-L,T=x?(v===0?2*y-1:1-2*y)*D:v===1?D:-D,S=x?v===0?w:m(1-y,L):w+(P-w)*(v===1?y:1-y);return[T,S,M,T,S]},{fx:x?78:0,ox:o+v*.751,oy:o*.441+v*.239})}const b=s?"window":r?"paint":"merisier";if(e.patch(b,s?11322559:r?16180428:15986658,p,1,(v,x)=>{const y=(2*v-1)*(i-h),k=x?m(v,h):-c+h*f;return[y,k,s?-.011:-5e-4,y,k]},{ox:.47+o*.541,oy:.203+o*.591,rough:s?.141:r?.346:.31,alpha:.056}),s)for(const v of[-c*.369,c*.238])e.box("merisier",ec,0,v,-.004,t-.083,.016,.019,e.compact?0:.0016,{fx:78,oy:o*.543})}function $l(e){const t=e.compact?6:10;for(const n of g){e.at(0,n*.058,0,0,z).lathe("metal",Cl,0,0,0,e.compact?[[.014,-.002],[.014,.004],[.006,.008],[.005,.019]]:[[.0145,-.002],[.0145,.002],[.013,.004],[.009,.005],[.008,.008],[.006,.01],[.005,.019]],t);const r=e.at(0,n*.058,.016);r.tube("metal",kr,[[0,0,0],[0,0,.011],[0,-n*.003,.018],[0,-n*.011,.021],[0,-n*.023,.021]],.0055,e.compact?5:10,6),r.at(0,0,.021,0,0,n<0?Math.PI:0).lathe("metal",Cl,0,0,0,[[.008,-.022],[.009,-.021],[.005,-.016]],t),e.compact||r.at(0,-n*.025,.021,0,0,n<0?Math.PI:0).lathe("metal",kr,0,0,0,[[.008,0],[.0099,.001],[.0099,.003],[.008,.004]],t)}e.lathe("pottery",16773071,0,0,.037,e.compact?[[.008,-.036],[.01,0],[.008,.036]]:[[.007,-.036],[.0082,-.03],[.0096,-.019],[.0101,0],[.0096,.019],[.0082,.03],[.007,.036]],t)}function dd(e,t){e.lathe("metal",kr,0,t,0,e.compact?[[0,-.03],[.004,-.03],[.004,.03],[0,.03]]:[[0,-.03],[.0047,-.03],[.0047,-.019],[.0038,-.018],[.0038,.018],[.0047,.019],[.0047,.03],[0,.03]],e.compact?6:8)}function Lu(e,t,n,{doors:s=2,glass:r=!1,pale:a=!1,drawers:o=0,upper:i=!1,depth:c=.55,well:l=!1,hand:f=1}={}){const h=n-(l?.203:0);if(r){e.box("merisier",gi,0,n*.5,-c+.008,t,n,.016);for(const p of g)e.box("merisier",ec,p*(t/2-.01),n*.5,-c*.5-.015,.02,n,c-.031);for(const p of[.012,n*.315,n*.618,n-.012])e.box("merisier",ec,0,p,-c*.5-.021,t-.04,.022,c-.054,0,{fx:78,oy:p})}else e.box("merisier",gi,0,h/2,-(c+.024)/2,t,h,c-.024),l&&e.box("merisier",gi,0,(h+n)/2,-.032,t,n-h,.014);const d=o&&s?.144:n/Math.max(o,1),m=n-o*d;for(let p=0;p<s;p++){const u=t/s,b=(p-(s-1)/2)*u,v=e.at(b,m*.5),x=s===1?f:p%2?-1:1;Dl(v,u-.0045,m-.005,r,a,!1),$l(v.at(x*(u/2-.022),i?-.289*m:.249*m));for(const y of g)dd(v.at(-x*(u/2-.003)),y*m*.347)}for(let p=0;p<o;p++){const u=e.at(0,n-(p+.5)*d);Dl(u,t-.0045,d-.005,!1,a,!0),$l(u.at(0,0,-5e-4,0,0,z))}}function Tu(e,t,n,s,r,a=!0){const o=a?[[r-.019,-.038],[r-.01,-.037],[r-.004,-.034],[r,-.027],[r,-.013],[r-.002,-.006],[r-.006,-.002],[r-.013,0]]:[[r,-.038],[r,0]],i=[[s,-.038],...o,[s,0]];e.patch("granite",Al,1,i.length-1,(c,l)=>{const[f,h]=i[Math.round(l*(i.length-1))],d=t+c*(n-t);return[d,h,f,d,-f+h]});for(const c of[t,n])e.patch("granite",Al,1,o.length-1,(l,f)=>{const[h,d]=o[Math.round(f*(o.length-1))];return[c,d,s+l*(h-s),l*(h-s),d]})}function Ws(e,t=.374,n=.497,s=15388084,r="terry",a=45){const o=e.at(0,0,.022),i=n+.006,c=(d,m)=>{const p=d-.5,u=1-m,b=u*(.81+.196*Math.sin(3.461*u)),v=p*u,x=15.19*d+.013*a-.712*m+1.211*Math.sin(p*11.43+m*.73),y=.025*Math.sin(8.25*p+a)+.007*Math.sin(18.15*p);return[t*p*(b+.043)+.045*u*Math.sin(a*.4+d*3.19)+.029*Math.sin(m*4.79)*u,-u*(i+y-.043*Math.abs(v))+.026*Math.sin(u*5.6)*Math.cos(x)*u,.032*u*(1+Math.sin(x))+.019*u*Math.sin(32.1*d-m*1.81)+.033*u*u,d*t*1.19,m*i*1.21]},l=e.compact&&e.part==="pantry",f=l?24:39,h=l?14:24;o.patch(r,s,f,h,c);for(const d of[.026,.124])o.patch("linen",s,f,l?1:3,(m,p)=>{const u=c(m,d+p*.021);return u[2]+=.003,u});for(const d of g)o.patch("linen",s,2,h,(m,p)=>{const u=c(d>0?1-.012*m:.012*m,p);return u[2]+=.0014,u});o.rod("metal",kr,[0,0,-.031],[0,.019,.026],.007,10),o.ball("metal",kr,0,.02,.026,.014,.013,.01)}function md(e){const t=[[.296,1.453,-.537,-.022,.027,-.003],[.295,1.454,-.538,-.021,.028,.005],[.298,1.451,-.535,-.024,.029,.011],[.303,1.446,-.53,-.029,.03,.013],[.311,1.438,-.522,-.037,.032,.013],[.323,1.426,-.51,-.049,.03,.007],[.801,1.378,-.452,-.055,.063,.007],[.819,1.36,-.44,-.071,.061,.004],[.827,1.352,-.433,-.078,.06,-.002],[.834,1.345,-.426,-.085,.057,-.017],[.842,1.337,-.415,-.096,.055,-.124],[.848,1.331,-.41,-.101,.054,-.138],[.865,1.314,-.393,-.118,.053,-.148],[.884,1.295,-.374,-.137,.05,-.152],[1.055,1.136,-.326,-.245,.04,-.158],[1.059,1.132,-.322,-.249,.036,-.161]],n=e.compact?4:8;e.patch("enamel",16774883,4*(n+1),t.length-1,(a,o)=>{const[i,c,l,f,h,d]=t[Math.round(o*(t.length-1))],m=Math.round(a*4*(n+1)),p=Math.floor(m/(n+1))%4,u=(p+m%(n+1)/n)*z,b=(p===1||p===2?i+h:c-h)+Math.cos(u)*h,v=(p<2?f-h:l+h)+Math.sin(u)*h;return[b,d,v,b,-v]},{rough:.162});for(let a=0;a<9;a++){const o=.361+a*.052;e.patch("enamel",16774883,e.compact?4:8,e.compact?6:10,(i,c)=>{const l=-.081-.384*c;return[o+(i-.5)*.042,.0069+.008*Math.sin(Math.PI*i)**2*Math.sin(Math.PI*c)**.47,l,o+.042*i,-l]},{rough:.14})}const s=e.at(1.0955,-.16,-.2855);s.lathe("chrome",xo,0,0,0,[[.044,-.005],[.045,.001],[.043,.004],[.037,.006],[.031,.003],[.028,0],[.028,-.012]],e.compact?18:32),s.rod("rubber",K1,[0,-.016,0],[0,-.01,0],.03,15);for(let a=0;a<8;a++)s.at(0,0,0,a*z*.5).box("chrome",xo,0,-.002,.018,.0045,.004,.022);s.rod("satin",xo,[0,-.007,0],[0,.001,0],.011,12),s.box("metal",K1,0,.001,.001,.014,.001,.0016);const r=e.at(1.039,-.048,-.422,0,.092);r.rod("chrome",xo,[0,0,-.006],[0,0,.005],.019,16),r.rod("rubber",K1,[0,0,.005],[0,0,.0056],.014,16);for(const a of[-.006,.006])r.box("chrome",xo,a,0,.006,.003,.026,.002);if(!e.compact){const a=[[1.04,-.06,-.416],[1.04,-.123,-.401],[1.013,-.147,-.362],[.957,-.149,-.321],[.937,-.149,-.283],[.972,-.15,-.239],[.996,-.127,-.214]];e.tube("metal",11050117,a,.0014,22,4);for(let o=1;o<a.length;o++){const i=a[o-1],c=a[o],l=Math.ceil(Math.hypot(...i.map((f,h)=>c[h]-f))/.009);for(let f=0;f<l;f++){const[h,d,m]=i.map((p,u)=>p+(c[u]-p)*f/l);e.ball("chrome",xo,h,d,m,.0025,.0025,.0025,5)}}e.rod("rubber",4278601,[.996,-.153,-.214],[.996,-.138,-.214],.021,15,.026),e.torus("metal",kr,.996,-.132,-.214,.007,.0018,12,4)}pd(e.at(.988,.007,-.484))}function pd(e){const t=e.compact?12:20;for(const s of[-1,0,1]){const r=e.at(s*.088);if(r.rod("rubber",K1,[0,-.002,0],[0,.002,0],.031,t),r.lathe("chrome",14736589,0,0,0,[[.031,.002],[.031,.006],[.028,.008],[.019,.011],[.016,.021],[.016,.053],[.021,.057],[.021,.066],[.012,.07]],t),!!s){r.rod("metal",11447964,[0,.064,0],[0,.082,0],.011,t),r.ball("chrome",15327949,0,.083,0,.017,.016,.017,t),r.rod("enamel",s>0?2779288:12273200,[0,.096,0],[0,.101,0],.008,t);for(let a=0;a<4;a++){const o=r.at(0,.083,0,a*z+s*.261);o.rod("chrome",xo,[0,0,.009],[0,0,.037],.0068,8,.0045),o.ball("chrome",13947079,0,0,.036,.007,.007,.008,7)}}}const n=e.at(0,0,0,.282);if(n.tube("chrome",14473160,[[0,.065,0],[0,.162,0],[0,.219,.009],[0,.244,.038],[0,.25,.114],[0,.248,.16],[0,.238,.19],[0,.218,.201],[0,.193,.201]],.012,e.compact?19:31,e.compact?8:16),n.lathe("chrome",15657178,0,0,.201,[[.013,.166],[.016,.168],[.016,.18],[.017,.18],[.017,.194],[.011,.199]],t),n.rod("metal",4275255,[0,.166,.201],[0,.169,.201],.013,t),!e.compact)for(let s=0;s<23;s++)n.at(0,.174,.201,q*s/23).rod("satin",xo,[0,-.006,.0158],[0,.005,.0158],83e-5,4)}function ud(e,t=Dc,n=!1,s=!1){const r=e.compact?12:22;e.lathe("pottery",t,0,0,0,e.compact?[[0,.001],[.03,0],[.037,.018],[.039,.034],[.04,.09],[.037,.093],[.035,.029],[.029,.012],[0,.01]]:[[.002,.005],[.023,.004],[.024,0],[.03,0],[.031,.004],[.031,.01],[.036,.016],[.039,.034],[.04,.089],[.039,.092],[.037,.093],[.036,.09],[.035,.031],[.03,.012],[0,.01]],r),e.tube("pottery",t,[[.034,.017,0],[.055,.029,0],[.064,.049,0],[.059,.071,0],[.038,.075,0]],.0067,e.compact?8:14,6),n&&e.patch("ink",16774366,r,1,(a,o)=>{const i=(a-.5)*q,c=.03938+75e-5*o;return[c*Math.sin(i),.036+.035*o,c*Math.cos(i)]},{rect:Tc("flower"),rough:.211}),e.at(0,.086,0,0,z).torus("pottery",11500352,0,0,0,.0396,.0012,r,4),s&&(e.rod("enamel",4268562,[0,.053,0],[0,.054,0],.0359,r,.036,{rough:.094}),e.at(0,.054,0,0,z).torus("pottery",9394480,0,0,0,.0346,.0012,r,4))}function vd(e,t=Dc,n=.114,s=!1){const r=e.compact?15:s?20:27,a=s?[[0,0],[n*.61,.005],[n*.85,.016],[n,.024],[n,.027],[n*.86,.023],[n*.62,.01],[0,.01]]:e.compact?[[0,.004],[n*.51,0],[n*.68,.007],[n,.024],[n,.027],[n*.857,.023],[n*.625,.01],[0,.01]]:[[0,.005],[n*.47,.004],[n*.48,0],[n*.55,0],[n*.57,.005],[n*.68,.007],[n*.85,.016],[n,.024],[n,.027],[n*.978,.028],[n*.857,.023],[n*.684,.012],[n*.599,.01],[0,.01]];e.lathe("pottery",t,0,0,0,a,r),s||e.at(0,.0261,0,0,z).torus("pottery",11635542,0,0,0,n*.94,.0014,r,4)}function Su(e,t=Dc,n=.088,s=!1){const r=e.compact?14:24;e.lathe("pottery",t,0,0,0,e.compact?[[0,.003],[n*.49,0],[n*.74,.019],[n*.876,.039],[n,.079],[n*.934,.081],[n*.832,.042],[n*.55,.012],[0,.008]]:[[0,.005],[n*.45,.003],[n*.47,0],[n*.55,0],[n*.55,.006],[n*.74,.019],[n*.876,.039],[n,.075],[n,.082],[n*.967,.083],[n*.934,.08],[n*.832,.042],[n*.669,.023],[n*.461,.011],[0,.008]],r),s&&e.patch("ink",16774110,r,3,(a,o)=>{const i=(a-.5)*q,c=n*(.878+.119*o)+5e-4;return[c*Math.sin(i),.039+.035*o,c*Math.cos(i)]},{rect:Tc("flower"),rough:.19}),e.at(0,.08,0,0,z).torus("pottery",9798494,0,0,0,n,.0015,r,4)}const tt=15062976,i0=16116436,io=3167569,h1=14207152,Re=12420937,Xe=14923374,ct=8673592,$c=4533532,Va=7356709,Ys=9590834,A0=5385499,tc=2169880,Nr=[1.31,-2.43,-6.18,-9.93,-13.68,-17.43,-21.18,-24.93,-28.12],w3=[1.31,-6.18,-13.68,-21.18,-27.16],bd=[...Nr.map(e=>[9.02,2.075,e]),...w3.map(e=>[12.31,5.43,e]),[10.45,1.9,-19.3],[11.14,2.075,-.374],[12.31,2.075,-23.055]];function Fr(e){const t=e.compact?10:20;e.box("metal",ct,0,0,.018,.167,.555,.036,e.compact?0:.009),e.box("metal",Re,0,0,.037,.112,.61,.012),e.box("metal",$c,0,0,.046,.079,.638,.009),e.rod("lamp",16762235,[0,-.19,.19],[0,.19,.19],.08,t,.08,{glow:11});for(const n of g){e.box("metal",ct,0,.203*n,.111,.044,.031,.16),e.at(0,0,.19,0,n<0?Math.PI:0).lathe("metal",Re,0,0,0,e.compact?[[.085,.184],[.085,.208],[.071,.222],[.001,.222]]:[[.084,.181],[.086,.185],[.086,.19],[.083,.194],[.083,.21],[.069,.21],[.065,.22],[.053,.222],[.053,.231],[.021,.238],[.001,.238]],t),e.compact||(e.rod("metal",Xe,[0,n*.275,.047],[0,n*.275,.056],.008,8),e.rod("metal",Xe,[0,n*.166,.19],[0,n*.17,.19],.082,t));for(const r of[n*.61,n*1.77]){const a=.081*Math.sin(r),o=.19+.081*Math.cos(r);e.rod("metal",ct,[a,-.186,o],[a,.186,o],.0047,5)}}}function D1(e){const t=Math.max(0,Math.min(1,e/1.2));return t*t*(3-2*t)}function Wa(e){return 7.64-.42*(D1(e+27.5)*D1(-20.5-e)+D1(e+8.5)*D1(-2.5-e))}function xd(e){const t=[-28.5],n=e.compact?5:12;for(const o of[-27.5,-21.7,-8.5,-3.7])for(let i=0;i<=n;i++)t.push(o+1.2*i/n);t.push(5);const s=t.length-1,r=o=>t[Math.round(s*o)],a=(o,i,c,l,f,h,d)=>{e.patch(o,i,s,1,(m,p)=>{const u=r(m);return[Wa(u)+(p?f:c),p?h:l,u,u,.13+Math.hypot(f-c,h-l)*p]},{rough:d})};for(const o of[!1,!0])e.patch(o?"granite":"faience",o?h1:tt,s,1,(i,c)=>{const l=r(i),f=o===!!c?9.6:Wa(l)-.067;return[f,o?3.45:3.23,l,l,f]},{rough:o?.21:.245});a("faience",tt,.043,3.23,.043,3.15),a("enamel",tt,.043,3.15,-.072,3.15),a("enamel",tt,-.072,3.15,-.09,3.168),a("faience",tt,-.09,3.168,-.09,3.233),a("metal",Re,-.091,3.233,-.091,3.246),a("faience",i0,-.09,3.246,-.09,3.391),a("metal",Xe,-.091,3.391,-.091,3.399),a("enamel",tt,-.09,3.399,-.09,3.427),a("enamel",i0,-.09,3.427,-.067,3.45),a("metal",Re,.224,3.451,.239,3.451),a("metal",Xe,.266,3.451,.271,3.451);for(const[o,i]of[[3.58,.014],[3.92,.0125],[4.26,.014],[4.49,.035]])e.patch("metal",i>.03?Xe:Re,e.compact?7:i>.03?16:10,s,(c,l)=>{const f=r(l);return[Wa(f)+i*Math.cos(q*c),o+.93*i*Math.sin(q*c),f,i*q*c,f]},{rough:i>.03?.19:.246});for(let o=0;o<=26;o++){const i=4.5-o*1.25;nc(e.at(Wa(i),3.45,i))}for(let o=1;o<=s;o++){const i=t[o-1],c=t[o],l=Wa(i),f=Wa(c)-l;e.at(l+f/2,0,(i+c)/2,Math.atan2(f,c-i)).block(0,0,.068,Math.hypot(f,c-i),2.89,5.1)}}function nc(e){const t=e.compact?7:12;if(e.rod("metal",Re,[0,0,0],[0,1.041,0],.018,t),e.lathe("metal",ct,0,0,0,e.compact?[[.055,0],[.054,.02],[.024,.029],[.024,.082],[.018,.088]]:[[.063,0],[.063,.008],[.058,.015],[.056,.019],[.037,.021],[.028,.031],[.028,.068],[.031,.072],[.028,.078],[.018,.081]],t),!e.compact){for(const n of[.13,.47,.81,1])e.rod("metal",Xe,[0,n-.016,0],[0,n+.016,0],.022,t);for(const n of g)e.rod("metal",Re,[.045*n,.016,0],[.045*n,.023,0],.006,6)}}function gd(e){const t=(r,a,o=9.6,i=2.2)=>{e.box("faience",tt,o+i/2,3.335,(r+a)/2,i,.21,a-r),e.box("granite",h1,o+i/2,3.445,(r+a)/2,i,.01,a-r)};t(-28.5,-17.4),t(-11,-9.4),t(-3,5),t(-28.5,5,11.8,.7);const n=(r,a,o,i)=>{e.box("faience",tt,12.59,o+i/2,(r+a)/2,.18,i,a-r),(o!==3.23||i>.221)&&e.block(12.59,(r+a)/2,.18,a-r,o-.1,o+i)};n(-28.5,-27.275,0,3.23),n(-27.275,-25.775,2.52,.71),n(-25.775,-18.78,0,3.23),n(-17.46,-2.17,0,3.23),n(-2.17,-.61,2.46,.77),n(-.61,1.65,0,3.23),n(-18.78,-17.46,2.23,1);const s=[[-28.5,-26.61],[-22.1,-20.68],[-17.93,-10.93],[-9.47,2.19],[4.13,5]];for(const[r,a]of s)n(r,a,3.23,H-3.23);for(const[r,a,o,i]of[[-26.61,-22.1,4.36,6.43],[-20.68,-17.93,3.45,6.15],[-10.93,-9.47,3.45,6.03],[2.19,4.13,3.45,6.3]])n(r,a,3.23,o-3.23),n(r,a,i,H-i);for(const r of w3){Fr(e.at(12.5,5.43,r,-z));for(const a of g){const o=e.at(12.5,3.45,r+a*.228,-z),i=H-3.58;o.box("faience",i0,0,i/2,.021,.198,i,.042);for(let c=-1;c<=1;c++)o.rod("enamel",tt,[.058*c,.065,.041],[.058*c,i-.01,.041],.028,e.compact?6:10);for(const c of[.17,i-.15])o.box("metal",Re,0,c,.041,.21,.021,.08)}}for(const[r,a,o,i,c]of[[3.536,.172,12.464,io,"faience"],[3.63,.018,12.455,Xe,"metal"],[4.375,.012,12.472,Re,"metal"],[4.406,.032,12.467,tt,"enamel"],[H-.41,.022,12.467,Re,"metal"]])for(const[l,f]of r>6.44?[[-28.5,5]]:r<4.35?[[-28.5,-20.68],...s.slice(2)]:s)e.box(c,i,o,r,(l+f)*.5,.071,a,f-l)}const yd=3.45/20,$1=6.4/20;function Fl(e,t,n){const s=n>0?0:3.45,r=t-6.4,a=(t+r)/2;for(let c=0;c<20;c++){const l=s+n*(c+1)*yd,f=t-(c+.5)*$1;if(l<.01)continue;const h=e.at(10.7,l,f,n>0?0:Math.PI);if(h.box("faience",tt,0,-.5*(l+.032),0,2.2,l-.032,$1),h.box("granite",h1,0,-.0175,.007,2.2,.035,$1+.014,e.compact?0:.004),h.box("metal",Re,0,-.018,.175,2.2,.024,.004),h.box("groove",io,0,.0015,.105,2.058,.004,.069),!e.compact){for(const d of g)h.box("metal",Xe,d*1.04,.0015,0,.017,.003,$1),h.rod("metal",ct,[d*.997,.003,.102],[d*.997,.006,.102],.008,7);h.box("metal",ct,0,.003,.056,2.058,.002,.005)}}const o=(n>0?t:r)+.035*n;for(const c of g){const l=10.7+c*1.1;e.block(l,a,.152,6.4,-.2,5.2),e.box("enamel",i0,l+c*.026,3.452,a,.132,.044,c<0?6.6:6.4);const f=l-.119*c,h=s+.965,d=h+n*3.45,m=t+.08,p=r-.08;e.rod("metal",Xe,[f,h,m],[f,d,p],.031,e.compact?8:16);for(const[u,b,v,x]of[["faience",io,.17,.164],["metal",Re,.334,.024]])e.patch(u,b,1,1,(y,k)=>{const L=v+k*x,w=(c*n>0?1-y:y)*(1-L/3.45);return[l-c*.002,L+w*3.45,(n>0?t:r)-n*w*6.4,y*6.4,L]});for(let u=0;u<=5;u++){const b=u===0?m:u===5?p:t-1.28*u,v=h+(d-h)*(m-b)/(m-p);if(u===0||u===5)e.rod("metal",Re,[f,v,b],[f,v-.946,b],.019,10),e.rod("metal",ct,[f,v-.966,b],[f,v-.93,b],.047,10),e.rod("metal",Xe,[f,v-.93,b],[f,v-.922,b],.035,10,.023),e.ball("metal",Xe,f,v,b,.033,.033,.033,10);else{const x=v-.086>3.45?l+c*.019:l;e.rod("metal",Re,[x,v-.086,b],[f,v-.086,b],.012,8),e.rod("metal",ct,[f,v-.086,b],[f,v,b],.012,8),e.rod("metal",Re,[x,v-.086,b],[l-c*.028,v-.086,b],.044,10)}}if(c<0){const u=n>0?o:t,b=n>0?r:o;for(let v=0;v<=5;v++)nc(e.at(l-.023,3.474,v===0?u:v===5?b:t-1.28*v));for(const[v,x]of[[3.59,.014],[3.93,.012],[4.27,.014],[4.5,.033]])e.rod("metal",Xe,[l-.023,v,u],[l-.023,v,b],x,e.compact?7:12)}}e.block(10.7,o,2.28,.075,2.95,5.2);for(const[c,l]of[[3.59,.014],[3.93,.012],[4.27,.014],[4.5,.033]])e.rod("metal",Xe,[9.577,c,o],[11.86,c,o],l,e.compact?7:12);for(const c of[10.7,11.83])nc(e.at(c,3.45,o));const i=e.at(11.81,3.45,a,-z);i.box("faience",tt,0,.442,-.316,6.47,.884,.63),i.box("granite",i0,0,.902,-.303,6.49,.044,.661,.01),i.box("metal",ct,0,.876,.014,6.49,.015,.033),i.block(0,-.31,6.47,.64,-.2,1.5);for(let c=-1;c<=1;c++){const l=i.at(2.077*c,.429,0);l.box("metal",Re,0,0,.009,1.96,.639,.019),l.box("grate",$c,0,0,.019,1.923,.605,.007);for(let f=-4;f<=4;f++)l.at(0,.062*f,.029,0,-.4).box("metal",ct,0,0,0,1.917,.036,.021);for(const f of g)l.box("metal",Re,f*.813,0,.039,.029,.627,.016)}}function wd(e){e.box("faience",tt,9.524,1.72,-10.2,.152,3.44,14.4),e.box("faience",tt,12.15,1.615,-10.2,.7,3.23,14.4),e.block(12.17,-10.2,.7,14.4,-.2,3.34),e.box("faience",tt,10.7,1.615,-10.2,2.2,3.23,1.6),e.block(10.7,-10.2,2.2,1.58,-.2,2.45),Fl(e,-3,1),Fl(e,-11,-1);const t=e.at(10.7,0,-19.5);t.box("metro",io,.35,.621,-.049,2.9,1.242,.1),t.box("faience",tt,.35,2.238,-.049,2.9,1.996,.1),t.box("metal",Re,.35,1.246,.004,2.9,.023,.026),t.block(.35,-.049,2.9,.1,-.2,2.9),Fr(t.at(-.25,1.9,.01))}function zd(e){const t=(n,s,r,a,o)=>{const c=.084+o,l=e.compact?4:8;e.patch(n,s,2*l+1,1,(f,h)=>{const d=Math.round(f*(2*l+1)),m=d<=l,p=m?(d/l-1)*z:(d-l-1)*z/l,u=.28+(m?-.193:.193)+.085*p;return[(m?-.193:.193)+c*Math.sin(p),r+h*a,-.084+c*Math.cos(p),u,r+h*a]},{size:1.45})};e.box("oak",A0,0,1.615,-.213,.547,3.23,.258),e.box("varnish",Va,0,1.615,-.05,.38,3.23,.086),e.block(0,-.171,.55,.342,-.2,2.86),t("varnish",Va,0,3.23,0),t("metal",ct,.015,.104,.006),t("metal",Xe,.119,.011,.008),t("metal",Re,2.708,.026,.006),t("varnish",A0,3.155,.075,.01);for(const n of g)e.box("metal",Re,n*.163,1.414,.001,.008,2.582,.003),e.compact||e.box("varnish",Ys,n*.136,1.414,.002,.014,2.582,.005);Fr(e.at(0,2.075,0))}function kd(e){const t=e.compact?8:14;if(e.box("metal",ct,0,-.026,.006,.069,.194,.012,e.compact?0:.009),e.rod("metal",Xe,[0,0,.01],[0,0,.027],.032,t),e.rod("metal",ct,[0,0,.024],[0,0,.074],.018,t),e.ball("metal",Xe,0,0,.076,.035,.035,.031,t),e.rod("metal",Re,[0,-.078,.012],[0,-.078,.023],.019,t),e.rod("rubber",tc,[0,-.073,.023],[0,-.073,.024],.006,t),e.box("rubber",tc,0,-.082,.024,.007,.016,.002),!e.compact)for(const n of[-.107,.052])e.rod("metal",Xe,[0,n,.012],[0,n,.016],.004,7),e.at(0,n,.016,0,0,96*n).plane("metal",$c,0,0,0,.006,.0012)}function qd(e,t,n,s){const r=e.at(0,0,0,s?z+.032:n?1.4:0),a=.518+s,o=.169+s*.4;r.box("varnish",t,a,1.235,0,1.035+2*s,2.328,.067,e.compact?0:.006,{size:1.31});for(const i of n?g:[1]){const c=r.at(a,0,.034*i,i>0?0:Math.PI);for(let l=-2;l<=2;l++){const f=c.at(o*l,1.235,0);f.box("varnish",l===0?t:Va,0,0,.0035,o-.003,2.093,.007,0,{ox:Math.cos(l)*.71,oy:.15*l,size:1.62}),e.compact||f.box("metal",ct,o*.5,0,.005,.002,2.091,.002)}for(const l of g)c.box("varnish",A0,l*(.431+s),1.235,.009,.017,2.12,.016),c.box("metal",Re,l*(.441+s),1.235,.005,.005,2.115,.009),c.box("varnish",t,0,1.235+l*1.052,.008,.854+2*s,.018,.016,0,{fx:122});kd(c.at(i*(.429+s),1.065,.014)),c.box("metal",ct,0,.127,.003,1.02+2*s,.087,.006)}n&&r.block(a,0,1.035+2*s,.067,-.25,2);for(const i of[.27,1.18,2.226])e.rod("metal",Re,[0,i-.068,.025],[0,i+.068,.025],.013,9),e.rod("metal",Xe,[0,i-.014,.025],[0,i+.014,.025],.014,9)}function yi(e,t,n,s=!1){const r=[8012837,8735530,6567456,7485982][n%4],a=s&&n===7?.115:0,o=.533+a,i=t/2-o;for(const c of g){if(e.box("varnish",r,c*(o+i/2),1.235,-.14,i,2.47,.137,0,{size:1.42,ox:.127*n}),e.box("varnish",A0,c*(o+.037),1.231,-.063,.075,2.462,.092),e.box("metal",Re,c*(o+.003),1.227,-.024,.012,2.454,.017),e.box("metal",ct,c*(o+i/2),.067,-.066,i,.129,.022),i>.22)for(let l=1;l<=3;l++)e.box("varnish",l===2?A0:Ys,c*(o+l*i/4),1.292,-.071,.012,2.307,.009);s&&e.block(c*(o+i/2),-.125,i,.25,-.2,2.3)}e.box("varnish",r,0,2.83,-.156,t,.8,.185,0,{size:1.55,oy:n*.31}),e.box("varnish",A0,0,2.431,-.072,1.21+2*a,.057,.117,0,{fx:122}),e.box("metal",Re,0,2.715,-.06,t,.023,.026),e.box("metal",ct,0,3.198,-.073,t,.061,.057),s||e.box("oak",tc,0,1.213,-.209,1.08,2.426,.056),qd(e.at(-.517-a,0,-.101),r,s,a)}function H1(e,t){e.block(0,.264,t,.425,-.15,.58);for(let n=-2;n<=2;n++)e.box("enamel",n===-2?tt:i0,0,.431,.264+.086*n,t,.043,.079,e.compact?0:.009);e.box("metal",Re,0,.397,.426,t-.028,.026,.026),e.box("metal",ct,0,.368,.119,t-.141,.063,.026);for(const n of g){const s=n*(t/2-.106);e.box("metal",ct,s,.389,.264,.049,.042,.403);for(const r of[.11,.418])e.rod("metal",Re,[s,0,r],[s,.38,r],.017,9),e.rod("metal",ct,[s,0,r],[s,.023,r],.038,10,.029),e.compact||(e.rod("metal",Xe,[s,.359,r],[s,.374,r],.022,10),e.rod("metal",ct,[s,.452,r],[s,.454,r],.009,8));e.rod("metal",Re,[s,.154,.11],[s,.154,.418],.009,8)}}function xs(e,t){e.box("varnish",Va,0,0,.027,.37*t,.135,.043,e.compact?0:.008,{fx:122});for(let n=0;n<t;n++){const s=e.at(.37*(n-(t-1)/2),0,.047);s.rod("metal",ct,[0,0,0],[0,0,.015],.044,12),s.tube("metal",Re,[[0,0,.012],[0,-.015,.078],[0,-.015,.093],[0,.01,.105]],.012,e.compact?4:8,6),s.ball("metal",Xe,0,.013,.105,.016,.016,.016,8)}}function wi(e,t,n,s){const r=e.compact?9:16;e.lathe("pottery",t,0,0,0,[[.91*n,0],[n,.006],[n,s*.75],[.94*n,s*.81],[.46*n,s*.87],[.44*n,s*.95]],r),e.rod("metal",ct,[0,s*.9,0],[0,s,0],.57*n,r),e.rod("metal",Xe,[0,s*.88,0],[0,s*.91,0],.59*n,r),e.rod("paper",tt,[0,s*.26,0],[0,s*.61,0],n+7e-4,r),e.rod("paint",io,[0,s*.33,0],[0,s*.357,0],n+.001,r)}function Md(e){const t=e.at(0,0,-3.29),n=3.18;for(const a of g)t.box("faience",tt,1.67*a,1.615,n/2,.14,3.23,n),t.block(1.67*a,n/2,.14,n,-.2,2.68),t.box("metro",io,1.59*a,.605,n/2,.023,1.21,n),t.box("metal",Re,1.583*a,1.224,n/2,.042,.027,n);t.box("metro",io,0,.605,.012,3.2,1.21,.028),t.box("metal",Re,0,1.224,.022,3.2,.027,.044),t.box("faience",i0,0,2.589,.012,3.2,.045,.044),Fr(t.at(0,2.075,0)),xs(t.at(0,1.62,0),6),Ws(t.at(-.185,1.627,.113),.489,.881,10795447,"terry",51),H1(t.at(0,0,.036),2.54),wi(t.at(.935,.453,.35),6961191,.028,.148),wi(t.at(.852,.453,.286),11582386,.041,.105);const s=t.at(1.575,0,1.558,-z);s.block(0,.32,1.312,.64,-.2,1.1),s.box("varnish",Va,0,.368,.291,1.284,.65,.57,0,{fx:122}),s.box("metal",ct,0,.057,.261,1.217,.114,.52);for(const a of g)s.box("varnish",Va,.621*a,.745,.291,.044,.158,.57),s.box("granite",tt,.619*a,.849,.313,.109,.067,.626),s.box("granite",tt,0,.849,.313+a*.276,1.13,.067,.074),s.box("varnish",Ys,.316*a,.447,.583,.619,.717,.022),s.rod("metal",Re,[.066*a,.726,.59],[.066*a,.726,.633],.018,9);md(s.at(-.874,.889,.579)),wi(s.at(-.377,.904,.173),7750946,.035,.182),s.at(-.367,.914,.361,.23).box("enamel",15186817,0,0,0,.108,.034,.064,.016),xs(s.at(0,1.533,0),3);const r=t.at(.064,.005,1.223,-.049);r.box("rubber",8936498,0,0,0,1.19,.01,.73);for(let a=-14;a<=14;a++)r.box("timber",a%3===0?11302467:12025931,a*.041,.017,0,.034,.024,.745)}function Ld(e){const{sin:t,cos:n,pow:s}=Math,r=2111820,a=10502445,o=14994341,i=e.compact?16:32,c=(d,m,p=0)=>{const u=m*2-1,b=.011*t(6*d+m*16)*t(m*Math.PI)+.008*n(d*3-m*9),v=.132+p+b-.012*s(u,6)-.013*n(8*m)*t(d),x=.032*(1-u*u)*s(.5+.5*n(d),3);return[.246*u+.009*t(2*d)*u,Math.max(4e-4,.113+v*n(d)-x),v*t(d),d*.14,m*.49]};e.patch("linen",r,i,e.compact?11:20,(d,m)=>c(d*q,m));for(const d of g){const m=d>0?1:0;e.patch("linen",r,i,2,(v,x)=>{const[y,k,L]=c(d*v*q,m);return[(1-x)*y+x*.255*d,.112*x+(1-x)*k,L*(1-x),k,L]});const p=Array.from({length:i},(v,x)=>c(x*q/i,m).slice(0,3));e.tube("linen",o,p,.0039,i,5,!0);for(const v of[.266,.734])for(const x of[-1,0,1])e.patch("linen",x?o:a,i/2,1,(y,k)=>{const L=d*(.54+y*2.25);return c(L,v+(k-.5+x)*d*.023,.005)});const u=c(.61*d,.266,.004),b=c(.61*d,.734,.004);e.tube("linen",o,[u,[-.124,.246,d*.039],[-.094,.28,d*.022],[.055,.285,d*.019],[.119,.253,d*.038],b],.012,i,6)}e.patch("metal",ct,1,i,(d,m)=>c((d-.5)*.11,m,.005));const[l,f,h]=c(0,.81,.004);e.box("metal",Xe,l,f,h,.023,.009,.013),e.at(l,f+.004,h,0,z).torus("metal",Xe,.013,0,0,.011,.002,10,5)}function Td(e){e.box("paper",tt,0,.016,0,.144,.023,.219);for(const s of[.002,.03])e.box("linen",8665899,0,s,0,.151,.004,.225,.0018);e.box("linen",8665899,-.074,.016,0,.007,.031,.225,.003),e.box("metal",Re,0,.0321,0,.087,4e-4,.046),e.box("linen",8665899,0,.0325,0,.085,4e-4,.044),e.tube("linen",Xe,[[.021,.012,.104],[.025,.012,.117],[.029,.003,.137],[.039,.002,.152]],.002,8,4);const n=e.at(.008,.049,.011,.31,.16);for(const s of g){const r=n.at(.032*s,0,0,0,z);r.torus("varnish",A0,0,0,0,.026,.0027,e.compact?16:30,5),r.rod("glass",11060158,[0,0,-.001],[0,0,.001],.025,16,.025,{alpha:.17}),n.tube("varnish",A0,[[.056*s,0,0],[.063*s,-.003,0],[.057*s,-.01,.008],[-.048*s,-.013,.012*s],[-.063*s,-.008,.019*s]],.0026,10,5),n.box("metal",Xe,.061*s,0,0,.008,.004,.007)}n.tube("metal",Xe,[[-.009,0,0],[-.005,0,.006],[.005,0,.006],[.009,0,0]],.0016,8,5)}function Sd(e){const{sin:t,cos:n}=Math,s=3633546,r=e.compact?12:28;e.tube("linen",i0,[[-.037,-.065,0],[-.023,-.023,.005],[0,.002,.006],[.022,-.019,.004],[.027,-.068,.001]],.006,11,5);const a=(i,c)=>{const l=i-.5,f=.085+.411*c**.61,h=q*(3.32*i+.108*t(c*5+i*3)+.047*n(i*14+c)),d=.018*t(11*i-3*c)+.011*t(31*i+c),m=f*l+.059*t(4.5*c)*c+.024*c*t(i*6.4),p=-.054-.903*c+.138*c*l*l+.052*c*l+c*d,u=(.039*t(h)+.013*n(53*i+2.5*c))*(.24+.76*c)+.036*c+.131*l*c;return[m,p,u,.51*i,c]};let o=0;for(const[i,c,l]of[[.791,s,e.compact?8:16],[.838,i0,1],[.856,s,1],[.879,i0,1],[.971,s,3],[1,2577514,1]])e.patch("terry",c,r,l,(f,h)=>a(f,i+(o-i)*h)),o=i;if(!e.compact)for(let i=0;i<33;i++){const[c,l,f]=a((i+.53)/33,1);e.rod("linen",s,[c,l+.001,f],[c+.005*t(i),l-.012-.005*n(i*3),f+.003],.0018,4)}}function Pd(e){const{cos:t,sin:n}=Math,s=e.compact?16:34,r=(a,o)=>{const i=q*a,c=.88+.19*n(o*4.35)-.289*o**4+.097*t(7*i+.6*o)+.044*n(11*i-1.7*o);return[.164*c*n(i)-.026*o,-.623+.341*o+.013*n(3*i)*o,.095*c*t(i)+.044-.039*o,a*.81,o*.36]};for(const[a,o,i,c]of[[0,.16,A0,2],[.16,.73,13084535,e.compact?4:9],[.73,.808,8992812,1],[.808,.95,13084535,2],[.95,1,Va,1]])e.patch(a===0?"varnish":"linen",i,s,c,(l,f)=>r(l,a+(o-a)*f));e.patch("linen",A0,s,1,(a,o)=>{const i=r(a,0);return[i[0]*o,i[1]-.019*(1-o),.044+o*(i[2]-.044)]});for(const a of g){const[o,i,c]=r(.25*a,.952);e.tube("linen",h1,[[o,i,c],[o*1.04,i+.034,c],[.028*a,-.031,.015],[0,.003,.003],[-.009*a,-.008,-.009]],.006,e.compact?8:14,5),e.at(o,i,c,a*z).torus("metal",ct,0,0,0,.012,.003,10,4)}if(!e.compact)for(let a=0;a<16;a++){const o=r(a/16,.947),i=r((a+1)/16,.948);e.rod("linen",h1,o.slice(0,3),i.slice(0,3),.0035,5)}}function Rd(e){const n=e.compact?12:24;e.patch("varnish",6368026,n,5,(a,o)=>{const i=q*a,c=[0,.91,1,1,.93,0][Math.round(o*5)];return[.056*c*Math.sin(i),.019*o,.034*c*Math.cos(i),a*.271,.019*o]},{rough:.176});const s=e.at(.046,.009,0,0,0,-z);s.lathe("varnish",6368026,0,0,0,[[.011,0],[.008,.023],[.008,.057],[.009,.084],[.008,.093],[.004,.097],[.001,.098]],e.compact?7:12),s.rod("metal",Xe,[0,.017,0],[0,.023,0],.0098,10),e.ball("rubber",4469810,0,.019,0,.05,.006,.029,n);const r=e.compact?23:58;for(let a=0;a<r;a++){const o=Math.sqrt(a/r),i=o*Math.sin(a*2.4),c=o*Math.cos(a*2.4);a===12||a===27||e.rod("linen",a%3?4795420:10384451,[.047*i,.021,.026*c],[.051*i,.048-.005*o+.002*Math.sin(a*3.7),.029*c],.0027,4,.0014)}if(!e.compact)for(const[a,o,i]of[[.017,.059,.3],[-.058,.071,-.3],[.037,.064,.8]])e.at(a,5e-4,o,i).rod("linen",A0,[0,0,0],[.021,0,.001],62e-5,4,29e-5)}function Id(e){const t=e.compact?11:20;e.lathe("pottery",14926724,0,0,0,[[.026,0],[.031,.006],[.031,.097],[.028,.107],[.014,.114],[.014,.128],[.011,.128],[.011,.109]],t),e.rod("enamel",i0,[0,.115,0],[0,.12,0],.011,t),e.rod("paper",i0,[0,.027,0],[0,.08,0],.0315,t);for(const r of[.031,.074])e.rod("metal",Re,[0,r,0],[0,r+.0016,0],.032,t);for(const r of g)e.at(.005*r,.053,.032,0,0,r*.54).ball("paint",r>0?io:Re,0,0,0,.004,.012,.001,6);e.at(0,.12,0,0,z).torus("pottery",tt,0,0,0,.014,.0015,t,4);const s=e.at(.061,0,.01);s.lathe("metal",Re,0,0,0,[[0,0],[.017,0],[.017,.018],[.015,.018],[.015,.003],[0,.003]],t),s.rod("enamel",tt,[0,.003,0],[0,.004,0],.014,t),e.ball("enamel",16113579,.088,.001,.003,.009,.004,.006,9),e.ball("enamel",i0,.098,6e-4,.002,.005,.0016,.003,7)}function jd(e){const{sin:t,cos:n}=Math;e.box("varnish",A0,.077,.006,-.012,.147,.004,.012,e.compact?0:.002);for(let a=0;a<16;a++){const o=.077+a*.0047;e.rod("varnish",a%4?A0:Ys,[o,.006,-.009],[o,.006,.02],.00159,4,79e-5)}const s=(a,o,i)=>{const c=a*2-1,l=o*2-1,f=.0011*t(23*a+7*o)+7e-4*t(14*o-9*a)+.0017*n(9*a),h=(1-l**4)*Math.min(1,5*a);return[.065*c+.0017*n(o*13),.006+f+(i?.006:-.003)*h,.032*l+.002*t(a*6)]},r=e.compact?5:12;e.patch("paper",14531978,r,r,(a,o)=>s(a,o,!1),{rough:.399});for(const[a,o,i]of[[0,.092,tt],[.092,.166,io],[.166,.902,15784625],[.902,1,io]])e.patch("paper",i,r,o-a>.4?r:1,(c,l)=>s(c,o+(a-o)*l,!0),{rough:.389})}function Ad(e){const{sin:t,cos:n}=Math,s=[[-.143,0],[.125,0],[.14,.004],[.147,.016],[.144,.03],[.136,.034],[.103,.036],[.132,.039],[.144,.046],[.146,.061],[.139,.071],[.123,.075],[-.135,.075],[-.151,.07],[-.159,.056],[-.159,.021],[-.154,.006],[-.143,0]];function r(c,l){const[f,h]=s[l];return[c+.056*h+.002*t(32*f),h*(.92+.088*t(c*29)+.052*n(61*c+8*f)),f+.006*t(c*19)+.003*n(c*57+11*h),c,.023*l]}const a=s.length-1,o=10768703;let i=-.19;for(const[c,l,f]of[[-.158,i0,1],[-.143,o,1],[-.134,i0,1],[-.128,o,1],[.128,i0,e.compact?4:13],[.134,o,1],[.143,i0,1],[.158,o,1],[.19,i0,1]])e.patch("terry",l,f,a,(h,d)=>r(i+(c-i)*h,Math.round(d*a))),i=c;for(const c of g)e.patch("terry",tt,a,1,(l,f)=>{const[h,d,m]=r(c*.19,Math.round((c>0?1-l:l)*a));return[h,d*(1-f)+.035*f,m*(1-f),m,d]})}function Cd(e){const{sin:t,cos:n,exp:s,PI:r}=Math,a=e.compact?18:44;function o(c,l){const f=q*c,h=r*l/2,d=.092*t(f*6+.86*l)+.031*n(f*11-2*l),m=n(h)*(1+d+.089*t(3*f+l)),p=.133*m*t(f)-.024*l,u=.102*m*n(f)+.014*l,v=.002+(.069-.052*s(-940*(p+.32*u+.018)**2))*t(h)+n(h)*(.006+.006*t(4*f)+l*.017*n(3*f+l));return[p,v,u,.73*c,l*.159]}e.patch("rubber",12069668,a,e.compact?8:16,o,{rough:.354});const i=Array.from({length:a},(c,l)=>o(l/a,0).slice(0,3));e.tube("rubber",15849133,i,.003,a,5,!0),e.patch("rubber",15387046,a,1,(c,l)=>{const[f,h,d]=o(c,.111+.029*l);return[f*1.01,h+9e-4,d*1.01]})}function Dd(e){for(const[t,n,s]of[[0,0,Re],[.047,.012,ct],[.016,.073,Xe]]){const r=e.at(t,0,n,87*t);if(r.lathe("metal",s,0,0,0,[[.015,0],[.015,.0021],[.014,.0026],[.013,.0026],[.012,.002],[.003,.002],[.003,0]],e.compact?10:19),!e.compact)for(const a of g)r.tube("metal",Xe,[[-.007,.002,.006*a],[-.003,.002,.008*a],[.004,.002,.006*a],[.007,.002,.007*a]],54e-5,5,4)}}function $d(e){const t=(o,i=9.21)=>e.at(i,0,o,-z);for(const o of Nr)zd(t(o));e.box("varnish",A0,10.99,1.615,.728,3.02,3.23,1.824),e.block(10.89,.728,3.22,1.824,-.2,2.7),yi(t(.433),1.209,3),e.box("faience",tt,9.524,1.615,-2.709,.152,3.23,.582),e.box("faience",tt,9.524,1.615,-18.45,.152,3.23,2.1),e.block(9.436,-10.97,.272,17.08,-.2,2.9);for(let o=1;o<Nr.length-1;o++){const i=Nr[o],c=Nr[o+1],l=i-c-.537,f=(i+c)/2,h=t(f);if(o===6||o===7){yi(h,l,o,!0),o===6&&Md(h);continue}const d=l/2;for(const m of g)yi(h.at(m*d/2),d,o+(m>0?1:0));o>4&&e.block(9.39,f,.289,l,-.25,2.8)}e.box("varnish",A0,9.395,1.615,-28.444,.38,3.23,.114),e.block(9.395,-28.444,.38,.114,-.25,2.8);const n=e.at(11.14,0,-.184,Math.PI);Fr(n.at(0,2.075)),xs(n.at(0,1.579),4),Ws(n.at(.555,1.58,.113),.317,.738,15260091,"terry",68),H1(n.at(0,0,0),1.85);for(const o of[-4.3,-11.805,-19.305])H1(t(o,9.19),1.92);for(const[o,i]of[[-1.17,2.2],[-24.11,3.52]])H1(e.at(12.4,3.45,o,-z),i);Ld(t(-4.3,9.19).at(.33,.453,.261,-.122)),Td(e.at(12.14,3.903,-23.28,-z+.219));const s=e.at(12.5,5.071,-1.17,-z);xs(s,5),Sd(s.at(.37,0,.12)),Pd(s.at(-.74,0,.119));const r=e.at(12.136,3.903,-24.11,-z);Rd(r.at(-.37,0,.013,.31)),Id(r.at(-.083,0,-.086)),jd(r.at(.065,0,.065,.12)),Ad(e.at(12.136,3.903,-1.702,-z-.051));const a=e.at(8.926,.453,-11.805,-z);Cd(a.at(.246,0,-.015,.35)),Dd(a.at(-.11,0,.009))}function Pu(e){const t=e.zone("changing");xd(t),gd(t),wd(t),$d(t)}const{cos:wt,sin:mt,PI:Ut}=Math,Ma=-7.5,oc=12.5,aa=-28.5,Fc=5,Jo=Fc-aa,Er=Jo/6,Ja=(aa+Fc)/2,Q0=H-Xt,e1=3.17,an=15656142,C0=14602939,Bo=16117213,fa=3232594,Le=9265721,rn=4797478,kt=14989423,ne=12684625,In=3156261,gs=4678235,z3=[[3.56,1.88,-27.96],[5.16,1.88,-27.96],[-6.15,1.88,4.46],[5.16,1.88,4.46]];function Wt(e,t,n,s,r,a,o,i,c,l,f){e.patch(t,n,l,c.length-1,(h,d)=>{const m=a+(o-a)*h,[p,u]=c[Math.round(d*(c.length-1))];return[s+(i+p)*mt(m),r+(i+p)*wt(m),u,i*h*(o-a),p+u]},f)}function Fd(e){const t=e.compact?16:20,n=e.compact?24:46,s=[an,15392713,15787473,15655630,15919058];function r(a,o){const i=Ut*a,c=wt(i),l=mt(i),f=o-.887*c**4*mt(q*o)/q,h=.5+.5*wt(q*o),d=(.103+.256*c**4)*h**3,m=(1-.64*c**6)*(.031-.029*wt(q*o*t)),p=d+m;return[2.5-(10-p)*c,H+(d3-H-p)*l,f*Er]}for(let a=0;a<6;a++){const o=e.at(0,0,aa+Er*a);for(let i=0;i<t;i++){let c=function(l,f,h,d,m){o.patch("enamel",d,n,h,(p,u)=>{const b=(i+l+(f-l)*u)/t,[v,x,y]=r(p,b);return[v,x,y,p*23,b*Er]},{rough:m})};c(0,.091,1,13352103,.41),c(.091,.909,e.compact?2:4,s[(a*7+i*3)%s.length],.233),c(.909,1,1,13352103,.41)}}for(let a=0;a<=6;a++){let i=function(c,l,f){o.patch(c,l,n,f.length-1,(h,d)=>{const[m,p]=r(h,0),[u,b]=f[Math.round(d*(f.length-1))];return[m+b*wt(Ut*h),p-b*mt(Ut*h),u,h*23,u]})};const o=e.at(0,0,aa+a*Er);i("enamel",Bo,[[-.086,-.225],[-.086,.004],[-.078,.029],[-.056,.044],[.056,.044],[.078,.029],[.086,.004],[.086,-.225]]),i("metal",ne,[[-.026,.042],[-.02,.056],[.02,.056],[.026,.042]])}for(const a of g){const o=a<0?Ma:oc;e.box("enamel",C0,o-a*.119,H+.02,Ja,.636,.104,Jo),e.box("enamel",Bo,o-a*.118,H-.045,Ja,.535,.071,Jo,.018),e.box("metal",kt,o-a*.357,H-.079,Ja,.03,.019,Jo,.005),a>0&&(e.box("enamel",an,o-.089,H-.103,Ja,.283,.108,Jo,.022),e.box("metal",Le,o-.16,H-.149,Ja,.094,.025,Jo,.009))}}function ac(e,t,n){const s=t*(n+.116),r=H-.219-n,a=t<0?0:-z,o=e.compact?10:18;if(e.patch("enamel",C0,o,3,(i,c)=>{const l=a+z*i,f=(n+.123)/Math.max(wt(l),Math.abs(mt(l))),h=n+.074+c*(f-n-.074);return[s+mt(l)*h,r+wt(l)*h,.223+.11*c,wt(l)*h,mt(l)*h]},{rough:.23}),Wt(e,"metal",Le,s,r,a,a+z,n,[[-.048,-.011],[-.048,.112],[-.036,.211],[-.012,.256],[.02,.271],[.053,.26],[.066,.239],[.104,.238],[.119,.193],[.123,.091]],o,{rough:.204,metal:.73}),Wt(e,"chrome",kt,s,r,a,a+z,n,[[-.022,.23],[-.013,.268],[.002,.277],[.014,.267]],o,{metal:.68}),!(n<.66)){Wt(e,"metal",ne,s,r,a,a+z,n,[[.075,.232],[.083,.257],[.101,.261],[.11,.232]],o);for(let i=0;i<3;i++){const c=a+z*(.23+.27*i),l=n+.06,f=s+mt(c)*l,h=r+wt(c)*l;e.rod("metal",kt,[f,h,.235],[f,h,.269],.013,6,.01)}}}function Od(e,t){const n=h0(t);for(let s=0;s<18;s++){const r=(n()-.5)*.094,a=[.855,1.522,2.277][s%3]-.062*n(),o=.0011+.0042*n(),i=.021+.087*n();e.patch("paint",s%3===0?5732710:6441262,1,4,(c,l)=>{const f=o*(.61+.46*n())*(.13+.87*l);return[r+(c-.5)*f,a-i*(1-l),.18824,o*c,l*i]},{rough:.59})}for(const s of g)for(let r=0;r<8;r++){const a=.91+1.32*n(),o=.002+.005*n(),i=.01+.041*n();e.at(s*.077,a,.20864,0,0,n()*.25-.125).plane("satin",r%3?13278296:gs,0,0,0,o,i,{rough:.48})}}function Ol(e,t){const s=H-.046,r=(H+.26)/2,a=[[-.104,.037],[-.11,.162],[-.098,.195],[-.085,.206],[-.066,.205],[-.057,.188],[.057,.188],[.066,.205],[.085,.206],[.098,.195],[.11,.162],[.104,.037]];e.box("rubber",In,0,(.307+s)/2,.008,.279,s-.307,.052),e.box("metal",rn,0,(.307+s)/2,.059,.239,s-.307,.144),e.patch("metal",Le,a.length-1,1,(i,c)=>{const[l,f]=a[Math.round(i*(a.length-1))];return[l,.307+c*(s-.307),f,l,c*(s-.307)]},{rough:.217});for(const i of g){e.box("metal",ne,i*.117,r,.074,.019,H-.36,.031),e.box("chrome",kt,i*.077,r,.205,.019,H-.36,.007,0,{metal:.69}),e.box("metal",gs,i*.048,r,.189,.004,H-.36,.003);const c=t===-2&&i<0?.539:t===3&&i>0?.34:1.26;ac(e,i,c)}e.box("metal",Le,0,H-.655,.231,.135,1.173,.089,.023,{metal:.7}),e.box("chrome",kt,0,H-.583,.274,.027,.995,.017),e.box("metal",ne,0,H-1.219,.142,.247,.066,.178,.009),e.box("metal",rn,0,.504,.128,.297,.381,.254,.019),e.box("metal",kt,0,.677,.145,.281,.024,.264,.008),e.box("metal",Le,0,.742,.117,.248,.11,.228,.014),e.box("metal",Le,0,1.131,.194,.117,.338,.033,.013),e.box("metal",ne,0,1.132,.211,.084,.226,.014,.005),e.box("metal",rn,0,1.132,.219,.052,.195,.007);for(const i of g){e.box("metal",kt,i*.036,.819,.208,.017,.067,.008);for(const c of[.404,.606])e.rod("chrome",ne,[i*.094,c,.251],[i*.094,c,.27],.019,6),e.rod("metal",Le,[i*.094,c,.27],[i*.094,c,.277],.012,8)}const o=e.compact?[1.004,1.26]:[.865,1.004,1.26,1.53,2.419,3.308,4.197,5.086,5.975,6.864];for(const i of o){const c=i>1&&i<1.3?.211:.189;e.rod("metal",kt,[0,i,c-.004],[0,i,c+.009],.011,8,.008),i<2&&e.at(0,i,c+.009,0,0,i*28).box("rubber",In,0,0,0,.012,.0018,.001)}e.compact||Od(e,1855+t*345)}function Bd(e,t,n){const s=e.compact?24:48,r=n<0?-z:0,a=n*(t/2-Xt);e.patch("enamel",an,s,2,(l,f)=>{const h=r+z*l,d=wt(h),m=mt(h),p=Xt-.064+f*(Xt/Math.max(d,Math.abs(m))-Xt+.101);return[a+m*p,Q0+d*p,.146+.035*f,p*h,p]},{rough:.317}),Wt(e,"metal",rn,a,Q0,r,r+z,Xt,[[-.225,-.08],[-.225,.025],[-.194,.051],[-.12,.144],[.017,.141],[.024,.087]],s),Wt(e,"metal",Le,a,Q0,r,r+z,Xt,[[-.193,.063],[-.19,.112],[-.168,.188],[-.142,.211],[-.121,.217],[-.093,.211],[-.082,.197],[.019,.197],[.03,.179],[.03,.111]],s);for(const l of[-.201,-.036]){const f=l<-.1?.086:.198;Wt(e,"chrome",kt,a,Q0,r,r+z,Xt+l,[[-.012,f-.028],[-.008,f+.005],[.007,f+.007],[.018,f-.01]],s)}if(Wt(e,"enamel",Bo,a,Q0,r,r+z,Xt,[[.039,.101],[.047,.184],[.075,.218],[.128,.211],[.188,.153],[.207,.093]],s),!e.compact)for(let l=0;l<19;l++){const f=r+z*(l+.5)/19,h=Xt-.065,d=a+mt(f)*h,m=Q0+wt(f)*h;e.rod("metal",ne,[d,m,.192],[d,m,.205],.012,8,.009)}const o=n*t*.5;e.box("metal",rn,o-n*.106,Q0/2,.05,.236,Q0,.221),e.box("metal",Le,o-n*.092,Q0/2,.137,.19,Q0,.152,.022),e.box("chrome",kt,o-n*.202,Q0/2,.082,.018,Q0,.019,.004),e.box("enamel",C0,o-n*.032,Q0+Xt*.5,.054,.133,Xt,.174);const i=t-Xt,c=-n*Xt/2;e.box("metal",rn,c,H-.103,.039,i,.238,.206),e.box("metal",Le,c,H-.086,.126,i,.206,.151,.021),e.box("chrome",kt,c,H-.201,.088,i,.017,.019,.004),e.box("chrome",kt,c,H-.036,.202,i,.016,.009),e.box("metal",rn,c,H-.098,.237,i,.183,.105,.021),e.box("metal",ne,c,H-.161,.259,i,.058,.129,.018,{metal:.65}),e.box("chrome",kt,c,H-.188,.298,i,.014,.039,.006),e.box("enamel",C0,c,H-.032,.307,i,.142,.161,.028),e.box("metal",Le,c,H-.068,.388,i,.04,.017,.006)}function _d(e,t,n,s){const r=t/n;e.box("tile",C0,0,.149,.103,t,.305,.401),e.box("granite",an,0,.285,.131,t,.07,.444,.012),e.box("enamel",fa,0,.036,.197,t,.087,.261,.008),e.box("metal",Le,0,.093,.302,t,.017,.018),e.box("metal",rn,0,.351,.011,t,.093,.267),e.box("metal",Le,0,.388,.074,t,.048,.154,.011),e.box("chrome",ne,0,.411,.135,t,.008,.021),e.box("rubber",In,0,.414,.022,t,.025,.051);const a=t/2-.029,o=t/2-.51;e.rod("metal",ne,[-(s>0?o:a),.986,.327],[s>0?a:o,.986,.327],.023,e.compact?10:16);for(let i=-2*n;i<=2*n;i++){if(i===-s*2*n)continue;const c=e.at(i*r/4-(i===s*2*n?s*.095:0),0,.327);if(i%4===0)c.rod("metal",Le,[0,.986,-.174],[0,.986,0],.018,9),c.rod("metal",kt,[-.031,.986,0],[.031,.986,0],.03,10);else if(c.box("metal",Le,0,.644,0,.019,.653,.031),c.box("chrome",ne,0,.667,.016,.009,.593,.003),c.box("metal",rn,0,.325,-.015,.073,.013,.078),c.rod("metal",kt,[0,.334,0],[0,.362,0],.027,8,.021),c.rod("metal",ne,[0,.941,0],[0,.97,0],.015,8,.023),!e.compact)for(const l of g)c.rod("chrome",ne,[l*.026,.33,-.037],[l*.026,.338,-.037],.007,6)}if(!e.compact)for(let i=-n/2;i<n/2;i++)for(const c of g){const l=e.at((i+.5)*r+c*.794,.197,.308);l.box("metal",Le,0,0,0,.527,.081,.015,.006),l.box("rubber",In,0,0,.008,.487,.053,.005);for(let f=-1;f<=1;f++)l.box("metal",ne,0,f*.015,.012,.486,.006,.006)}}function Vd(e){const t=e.at(Ma,0,Ja,z),n=e1-Ma,s=(Ma+e1)*.5,r=e.at(s,0,aa);for(const[i,c,l,f]of[[t,Jo,6,-1],[r,n,2,1]])i.plane("window",15988725,0,(H+.32)*.5,0,c,H-.32,{alpha:.053}),i.block(0,.145,c,.42,-.35,H),_d(i,c,l,f),Bd(i,c,f);for(let i=-2;i<=2;i++)Ol(t.at(i*Er),i);Ol(e.at(-2.2,0,aa),3),ac(t.at(Jo/2-.14),-1,1.57),ac(r.at(-n/2+.14),1,1.57);const a=e.at(Ma,0,aa);a.box("metal",rn,.073,H/2,.073,.367,H,.367,.031);for(const i of[0,z]){const c=a.at(.105,0,.105,i);c.box("metal",Le,0,(H+.312)/2,.144,.306,H-.316,.051,.011),c.box("chrome",kt,i===0?.113:-.113,(H+.312)/2,.172,.021,H-.316,.01,.004)}a.rod("metal",ne,[.25,.317,.25],[.25,H-.007,.25],.052,e.compact?10:18);for(const i of[.352,.692,.986,H-.338,H-.158])a.rod("metal",kt,[.25,i-.026,.25],[.25,i+.026,.25],.071,e.compact?10:18);const o=Array.from({length:9},(i,c)=>{const l=c*z/8;return[.51-.183*wt(l),.986,.51-.183*mt(l)]});a.tube("metal",ne,o,.023,e.compact?8:14,e.compact?7:12),a.rod("metal",Le,[.25,.986,.25],o[4],.019,10),r.box("enamel",C0,-Xt/2,H+.042,.11,n-Xt,.127,.475,.029),r.box("chrome",kt,-Xt/2,H-.017,.295,n-Xt,.024,.031,.008)}function Nd(e,t){e.box("enamel",C0,0,t/2,.131,.674,t,.282,.027),e.patch("enamel",Bo,e.compact?24:48,1,(n,s)=>{const r=.297+.022*wt(n*q*6);return[(n-.5)*.592,s*t,r,n*.592,s*t]},{rough:.237});for(const n of g)e.box("metal",ne,n*.305,t*.5,.276,.024,t,.026),e.box("enamel",an,n*.291,t*.5,.272,.023,t,.086,.007);e.box("enamel",an,0,.192,.164,.793,.384,.385,.036),e.box("metal",ne,0,.391,.17,.78,.028,.366,.008),e.box("enamel",fa,0,.064,.174,.815,.137,.392,.019),e.box("enamel",C0,0,1.88,.311,.238,.72,.078,.017),e.block(0,.163,.79,.394,-.3,t),e.block(0,.495,.189,.23,-.3,2.117),Fr(e.at(0,1.88,.35))}function Ed(e){const s=e.compact?10:18;e.block(0,.158,.91,.232,-.49,.56),e.box("satin",Le,0,.275,.073,.153,.209,.032,.014);for(const i of[-.05,.05])for(const c of[.211,.34])e.rod("metal",ne,[i,c,.089],[i,c,.102],.009,8);e.tube("chrome",ne,[[0,.235,.084],[0,.226,.174],[0,.229,.24],[0,.258,.256]],.017,12,7);const r=e.at(0,0,.171,0,.041,.077);function a(i,c,l,f,h){r.patch("linen",l,h,s,(d,m)=>{const p=i+(c-i)*d,u=-q*m,b=.0018*mt(23*p+mt(8*u))+.001*wt(42*p-2*u),v=.323+(.084+f+b)*wt(u);return[v*mt(p),v*wt(p),(.067+f+b)*mt(u),.323*p,-.074*u]},{rough:.46})}a(0,q,15392700,0,e.compact?44:80);for(const i of g)r.torus("linen",12100988,0,0,0,.323+i*.084,.0027,e.compact?40:72,5);for(let i=0;i<4;i++){const c=i*z+.22;if(a(c-.206,c+.206,13121570,.004,e.compact?5:10),!e.compact)for(const f of g){const h=c+f*.193;a(h-.005,h+.005,15058847,.0055,1)}const l=r.at(0,0,0,0,0,-c);l.box("varnish",8733223,0,.414,0,.037,.053,.041,.006);for(const f of g)l.rod("metal",ne,[f*.018,.428,0],[f*.026,.428,0],.014,10)}const o=[];for(let i=0;i<40;i++){const c=Ut*i/20+.22,l=mt(2*c-.44)**2,f=.428+.061*l;o.push([f*mt(c),f*wt(c)-.038*l,.013*mt(4*c)])}r.tube("linen",12952694,o,.011,e.compact?48:100,e.compact?5:8,!0)}function Ud(e){e.box("satin",Le,0,0,.07,1.46,.32,.036,.016),e.box("rubber",In,0,0,.092,1.389,.265,.015);for(let t=-3;t<=3;t++)e.at(0,t*.035,.103,0,-.42).box("satin",t===3?ne:rn,0,0,0,1.385,.026,.022);for(const t of g){e.box("metal",ne,t*.473,0,.12,.014,.29,.023,.004);for(const n of[-.128,.128])e.rod("metal",ne,[t*.703,n,.088],[t*.703,n,.097],.009,7)}}function Gd(e){const t=e.compact?36:72,n=11370576,s=1521218,r=2777700,a={fx:148,rough:.239};function o(i,c,l,f=.006){Wt(e,"metro",l,0,0,-z,z,i,[[0,f],[c-i,f]],t,a)}for(let i=-10;i<=10;i++){const c=i*Ut/22,l=c-Ut/44,f=c+Ut/44,h=.978,d=(i%2?2.87:3.69)+.29*wt(c*4),m=d*mt(c),p=d*wt(c);for(const b of g){const v=b>0?f:l;e.patch("metro",b>0?r:s,3,1,(x,y)=>{const k=b>0?x:1-x,L=c+k*(v-c),M=h*mt(L),w=h*wt(L),P=m-k*.53*mt(v),D=p-k*.53*wt(v);return[M+y*(P-M),w+y*(D-w),.005,x*.17,y*(d-h)]},a)}const u=d-h;e.at(0,0,0,0,0,-c).box("satin",i%2?Le:ne,0,h+u/2,.009,.018,u,.012),!(i%2)&&e.at(m,p,.01,0,0,-c+Ut/4).box("metal",ne,0,0,0,.079,.079,.017,.004)}o(.014,.468,12355152),o(.468,.498,14728832),o(.498,.613,s),o(.613,.649,n),o(.649,.77,r),o(.77,.892,s),o(.892,.985,6853252);for(const i of[.019,.506,.781,.986])Wt(e,"metal",ne,0,0,-z,z,i,[[-.012,.005],[-.008,.022],[.004,.026],[.012,.006]],t);for(const i of g){for(let c=0;c<5;c++){const l=c*.55,f=4.28-l;e.box("metal",c===0?ne:Le,i*(.044+f*.5),-.028-.092*c,.012,f,.029,.024,.004),e.box("metro",c%2?r:s,i*(.044+f*.5),-.073-.092*c,.007,f,.061,.005,0,a)}for(const c of[.91,3.63]){const l=i*c;e.box("satin",Le,l,-1.492,.013,.026,2.108,.024);for(let f=0;f<3;f++)e.at(l,-.79-.146*f,.019,0,0,Ut/4).box("metal",f===0?ne:Le,0,0,0,.092,.092,.024,.007)}}}function Wd(e,t){const s=e.compact?36:72,r=e.at(0,0,.028);Wt(r,"enamel",C0,0,2.48,-z,z,t,[[-.34,.002],[-.34,.173],[-.318,.241],[-.29,.258],[.296,.258],[.332,.214],[.34,.025]],s);const a=e.compact?24:48,o=Array.from({length:a+1},(f,h)=>[(h/a-.5)*.592,.269+.022*wt(q*6*h/a)]);Wt(r,"enamel",Bo,0,2.48,-z,z,t,o,s);for(const f of g)Wt(r,"metal",kt,0,2.48,-z,z,t+f*.3,[[-.016,.24],[-.011,.276],[.006,.285],[.017,.271],[.024,.241]],s);const i=t-.271,c=(f,h)=>[f,h,.0255,f+t,h],l=2.48-.006;r.patch("metro",2443594,s,1,(f,h)=>{const d=Ut*(f-.5);return c(i*mt(d),l+(.006+i*wt(d))*h)},{rough:.231});for(const[f,h]of[[-i,-.495-.636],[-.495+.675,i]])r.patch("metro",2443594,1,1,(d,m)=>c(f+(h-f)*d,m*l),{rough:.231});Gd(r.at(-.495,3.06,.0255)),Wt(r,"metal",Le,0,2.48,-z,z,t,[[-.381,.027],[-.381,.067],[-.373,.074],[-.312,.074],[-.3,.025]],s),Wt(r,"chrome",ne,0,2.48,-z,z,t,[[-.376,.073],[-.37,.081],[-.359,.073]],s);for(const f of g)r.box("metal",Le,f*(t-.349),2.48/2,.052,.064,2.48,.048,.008)}function Yd(e){e.box("metro",9090728,0,1.283,-1.181,1.64,2.65,.11),e.box("metro",13095879,0,1.992,-1.114,1.593,1.47,.042),e.box("enamel",fa,0,1.258,-1.084,1.6,.057,.034),e.box("satin",10856090,0,1.222,-1.067,1.6,.013,.038);for(const t of g)e.box("metro",9022371,t*.811,1.306,-.548,.115,2.612,1.31),e.box("paint",2441529,t*.701,1.301,-.006,.121,2.548,.262);e.box("tile",6126967,0,.027,-.525,1.681,.08,1.409),e.box("paint",5795947,0,2.496,-.515,1.682,.102,1.374),e.box("satin",8555648,.089,2.325,-.317,.924,.111,.219,.009);for(const t of[-.276,-.352]){e.rod("lamp",14876668,[-.315,2.237,t],[.486,2.237,t],.023,9,.023,{glow:2.93});for(const n of g)e.box("enamel",an,.085+n*.41,2.25,t,.028,.066,.059)}for(const t of[-.564,-.444]){e.rod("zinc",6453366,[t,.046,-.981],[t,2.49,-.981],.031,8);for(const n of[.466,1.364,2.181])e.box("paint",fa,t,n,-1.046,.049,.058,.112),e.rod("metal",Le,[t,n-.02,-.981],[t,n+.02,-.981],.038,8)}e.box("paint",8427921,.59,.985,-.982,.346,.602,.189,.012),e.box("metal",rn,.489,1.08,-.876,.042,.154,.041),e.box("paint",3427398,.495,1.08,-.848,.018,.118,.024)}function Kd(e){e.block(0,.107,1.58,.261,-.25,2.55),Yd(e);for(const o of g)e.box("enamel",fa,o*.765,1.26,.119,.165,2.529,.134,.015),e.box("rubber",In,o*.669,1.208,.188,.029,2.416,.017),e.box("paint",1984828,o*.727,1.234,.18,.096,2.468,.112,.008),e.box("metal",ne,o*.707,1.229,.236,.014,2.448,.006),e.box("satin",Le,o*.722,.068,.234,.119,.131,.009);e.box("enamel",fa,0,2.503,.118,1.692,.113,.126,.017),e.box("paint",1984828,0,2.465,.18,1.547,.119,.113,.009),e.box("metal",ne,0,2.418,.237,1.473,.015,.006),e.box("metal",ne,0,.013,.148,1.384,.024,.184,.004);const s=e.at(0,0,.18),r=(o,i,c,l)=>s.box("paint",3303765,o,i,0,c,l,.054,.005,{rough:.289});r(-.536,1.207,.249,2.37),r(.633,1.207,.077,2.37),r(.092,.233,1.017,.445),r(.092,2.363,1.017,.078),s.box("satin",9274990,0,.066,.029,1.312,.075,.009,.004),s.box("metal",ne,0,.109,.033,1.305,.008,.011);for(const o of[.22,1.185,2.18]){s.box("metal",Le,-.665,o,.031,.064,.145,.013,.003);for(let i=-1;i<=1;i++){const c=o+i*.046;s.rod("metal",i?ne:Le,[-.669,c-.022,.049],[-.669,c+.022,.049],.013,9)}}s.box("metal",Le,.09,.264,.029,.824,.231,.011,.004),s.box("rubber",In,.09,.264,.036,.771,.199,.005);for(let o=0;o<7;o++)s.at(.09,.185+.027*o,.038,0,.44).box("paint",3303765,0,0,0,.759,.028,.008);const a=s.at(.093,1.391);for(const o of g)a.box("metal",ne,o*.511,0,.029,.041,1.928,.019,.006),a.box("rubber",In,o*.487,0,.021,.015,1.866,.024),a.box("metal",ne,0,o*.941,.029,1.035,.041,.019,.006),a.box("rubber",In,0,o*.916,.021,.961,.018,.024);if(a.plane("glass",9815226,0,0,.02,.969,1.832,{rough:.139,alpha:.103}),s.box("metal",ne,.635,1.066,.032,.047,.194,.013,.005),s.rod("satin",Le,[.635,1.066,.036],[.635,1.066,.055],.019,10),s.box("rubber",In,.635,1.066,.056,.017,.003,.004),s.rod("metal",ne,[.635,1.119,.045],[.635,1.119,.114],.014,10),s.rod("metal",ne,[.635,1.119,.114],[.478,1.119,.114],.013,12,.017),s.rod("satin",Le,[.498,1.119,.114],[.573,1.119,.114],.017,12),!e.compact){for(let o=-5;o<=5;o++)a.box("metal",gs,o*.084,0,.012,.0019,1.825,.001);for(let o=-10;o<=10;o++)a.box("metal",gs,0,o*.084,.012,.966,.0019,.001);for(const o of g)for(const i of[.064,.353,.64,1.22,1.68,2.29])e.rod("metal",kt,[o*.736,i,.235],[o*.736,i,.241],.0055,7)}}function Hd(e){e.block(0,.273,.93,.531,-.31,.475),e.box("enamel",C0,0,.207,.227,.94,.42,.416,.018),e.box("metal",Le,0,.249,.428,.809,.276,.035,.012),e.box("rubber",In,0,.249,.448,.765,.233,.009);for(let t=0;t<9;t++)e.at(0,.154+t*.024,.451,0,.631).box("metal",ne,0,0,0,.756,.018,.023);for(const t of g)e.box("metal",rn,t*.243,.427,.279,.038,.033,.514),e.box("metal",ne,t*.382,.249,.45,.016,.25,.018);for(let t=0;t<6;t++){const n=.081+.084*t;if(e.box("varnish",t%3?9921338:9066803,0,.456,n,.911,.032,.074,.006,{rough:.272}),!e.compact)for(const s of g)e.rod("metal",kt,[s*.243,.469,n],[s*.243,.473,n],.006,8)}e.box("enamel",an,.8,3.353,.176,.762,.12,.365,.022),e.box("metal",kt,.8,3.401,.184,.789,.021,.382,.006),e.box("enamel",C0,.8,3.46,.127,.611,.114,.281,.018),e.box("enamel",Bo,.8,3.543,.085,.457,.081,.204,.012)}function Zd(e){const t=e.compact?54:94;Wt(e,"enamel",C0,0,0,-Ut,Ut,1,[[.041,.007],[.041,.053],[.081,.086],[.149,.08],[.17,.046],[.17,.011]],t),Wt(e,"metal",ne,0,0,-Ut,Ut,1,[[.054,.055],[.058,.09],[.074,.094],[.088,.074]],t),Wt(e,"enamel",fa,0,0,-Ut,Ut,1,[[.126,.081],[.128,.09],[.155,.091],[.164,.057]],t);const n=15;for(let s=0;s<n;s++){const r=(s-7)*.179,a=s%2===0?.486:.687,o=e.at(0,0,0,0,0,-r);o.patch("enamel",s%2===0?C0:Bo,6,5,(i,c)=>{const l=1.148+c*a,f=(i-.5)*.154,h=.002+.103*mt(Ut*c)**.5*mt(Ut*i);return[mt(f)*l,wt(f)*l,h,f*l,l]},{rough:.216}),o.patch("metal",s%2===0?Le:kt,4,5,(i,c)=>{const l=1.148+c*a,f=.003+.122*mt(Ut*c)**.5;return[(i-.5)*(.024+.042*c),l,f-.121*Math.abs(2*i-1)**4,i*.032,c*a]},{metal:.63})}for(const s of g){for(let r=0;r<3;r++){const a=1.06-.18*r,o=s*(1.157+a/2),i=.062-.123*r;e.box("enamel",r===1?C0:an,o,i,.043,a,.114,.071,.011),e.box("metal",r===1?ne:Le,o,i,.081,a-.021,.028,.015,.006),e.box("chrome",kt,o+s*(a/2-.038),i,.084,.032,.078,.014)}e.box("metal",Le,s*.182,-1.32,.047,.041,.376,.059,.01),e.box("metal",ne,s*.244,-1.266,.041,.03,.279,.043,.01)}}function Bl(e,t){const n=t?1:-1,s=e.at(0,0,t?aa:Fc,t?0:Ut);function r(a,o,i){const c=11.05-i;s.box("enamel",an,(a+o)/2,i+c/2,-.101,o-a,c,.202,0,{rough:.33});const l=Math.round((o-a)*4);s.patch("enamel",an,l*(e.compact?4:6),1,(f,h)=>{const d=a+(o-a)*f,m=i+c*h;return[d,m,.013-.012*wt(q*l*f),d,m]},{rough:.276})}t?(r(Ma,e1,H),r(e1,oc,-.072)):(r(-oc,-.72,-.072),r(.72,-Ma,-.072),r(-.72,.72,2.46),Wd(s.at(.495),5.655)),s.block(n*2.5,-.103,20.14,.221,-.34,11.1);for(const[a,,o]of z3)o<0===t&&Nd(s.at(a*n),a===3.56?4.93:a===5.16&&t?3.36:2.48);if(t){Zd(s.at(6.4,5.45)),Wt(s,"enamel",Bo,6.4,4.93,-z,z,2.84,[[-.33,.002],[-.33,.122],[-.278,.213],[-.233,.28],[.211,.28],[.292,.188],[.324,.022]],e.compact?32:56);for(let o=-2;o<=2;o++)Wt(s,"enamel",o%2?C0:Bo,6.4,4.93,-z,z,2.84+o*.088,[[-.041,.27],[-.035,.299],[0,.316],[.035,.299],[.041,.27]],e.compact?32:56);Wt(s,"metal",ne,6.4,4.93,-z,z,2.84,[[-.243,.269],[-.216,.291],[-.199,.291],[-.185,.275]],e.compact?32:56),s.box("enamel",an,9.24,4.18,.148,.615,1.5,.275,.03),s.block(9.24,.132,.615,.322,3.31,5.8),Hd(s.at(4.36))}else{Kd(s),Ed(s.at(-2.275,1.599));for(const a of g)Ud(s.at(a*2.275,.764))}for(const[a,o]of t?[[e1,7.5]]:[[-7.5,-.763],[.763,7.5]]){const i=o-a,c=(a+o)/2;s.box("enamel",fa,c,.104,.063,i,.209,.057,.013),s.box("chrome",ne,c,.213,.066,i,.014,.048,.004),s.box("enamel",an,c,.33,.057,i,.223,.047,.008),s.box("metal",Le,c,.454,.069,i,.031,.034,.009),s.box("chrome",ne,c,.46,.087,i,.007,.006)}}function Ru(e){Fd(e.zone("canopy")),Vd(e.zone("panorama")),Bl(e.zone("clockWall"),!0),Bl(e.zone("entryWall"),!1)}const Xd=[$i(8,4,il),$i(16,4,il)];function _l(e,t,n,s){const r=e.compact?14:26;e.lathe("metal",5851701,0,0,0,[[.83*n,-.19*n],[1.07*n,-.046*n],[1.035*n,.027*n],[0,.027*n]],r,{rough:.48}),e.lathe("metal",t,0,0,0,[[1.024*n,-.029*n],[1.034*n,.097*n],[.986*n,.21*n],[.953*n,.208*n]],r,{rough:.31});for(const a of[s,s+q/2])e.at(0,0,0,a).mesh("metal",t,Xd[e.compact?0:1],0,0,0,n,n,n,{size:0,rough:.295})}const k3=2249029,Na=1456434,cr=2708817,qo=15062976,yt=12420937,eo=14989161,Lt=8871994,q3=9588015,Yn=2301207,La=8549989,ra=5327163,Z1=6765863,Qd=[[10.07,2.12,1.94],[10.07,2.12,4.8]];function Jd(e){e.box("rust",Na,0,2.215,-.083,1.499,.108,.242),e.box("zinc",ra,0,2.17,-.023,1.298,.046,.066),e.box("metal",Lt,0,2.188,.046,1.356,.018,.017),e.box("rubber",Yn,0,2.15,-.058,1.208,.019,.031),e.box("metal",Lt,0,.004,-.046,1.241,.012,.358,.003);for(let n=0;n<8;n++){const s=n*.041-.19;e.box("satin",n%3===0?yt:La,0,.011,s,1.219,.004,.018),e.box("rubber",Yn,0,.011,s-.013,1.219,.004,.006)}for(const n of g){e.box("rust",k3,n*.671,1.09,-.098,.128,2.18,.238),e.box("rust",ra,n*.671,1.122,-.277,.128,2.244,.156),e.box("zinc",La,n*.687,1.115,-.356,.032,2.229,.008),e.box("paint",Na,n*.638,1.106,.031,.091,2.212,.036,.004),e.box("metal",Lt,n*.695,1.112,.015,.023,2.224,.038),e.box("rubber",Yn,n*.592,1.078,-.058,.024,2.156,.028),e.box("metal",ra,n*.605,1.078,-.014,.026,2.156,.027),e.box("zinc",La,n*.657,.089,-.038,.145,.179,.197),e.block(n*.662,-.112,.156,.392);for(const[s,r]of[[.27,.05],[.436,.06],[1.41,.037],[2.179,.046]]){const a=e.at(n*.731,s,-.282,n*z),o=e.compact?9:15;if(a.rod("rubber",Yn,[0,0,-.003],[0,0,.013],1.48*r,o),a.rod("rust",q3,[0,0,.011],[0,0,.042],1.42*r,o),a.rod("satin",La,[0,0,.041],[0,0,.067],1.16*r,o,1.09*r),!e.compact)for(let i=0;i<4;i++){const c=.77+i*z,l=Math.cos(c)*1.261*r,f=Math.sin(c)*1.261*r;a.rod("metal",yt,[l,f,.04],[l,f,.052],.0059,6)}}if(!e.compact)for(const s of[.074,.222,.672,1.06,1.655,2.103])e.rod("metal",yt,[n*.687,s,-.359],[n*.687,s,-.364],.0067,6),e.rod("metal",Lt,[n*.675,s,.047],[n*.675,s,.051],.0049,8)}const t=e.at(.593,1.018,.018,-z);t.box("metal",yt,0,-.037,.002,.046,.202,.006);for(const n of[0,-.084])t.box("rubber",Yn,0,n,.0055,.017,.033,.002)}function em(e,t){const n=e.compact?9:18;e.box("rubber",Yn,0,-.034,0,.057,.229,.004),e.box("metal",yt,0,-.034,.004,.054,.226,.008,.0037),e.at(0,0,0,0,z).lathe("metal",yt,0,0,0,[[.023,.007],[.024,.01],[.021,.014],[.016,.015],[.014,.021],[.012,.024],[.012,.049],[.014,.056],[.014,.061]],n),e.rod("satin",Lt,[0,-.082,.006],[0,-.082,.012],.013,n),e.rod("rubber",Yn,[0,-.08,.012],[0,-.08,.0135],.0045,n),e.box("rubber",Yn,0,-.087,.0127,.005,.012,.0016);for(const r of[.061,-.13])e.rod("metal",Lt,[0,r,.008],[0,r,.0097],.004,9),e.at(0,r,.01,0,0,.729+r*14).box("rubber",Yn,0,0,0,.0062,.0011,5e-4);e.ball("metal",eo,0,0,.061,.0139,.0138,.014,n);const s=e.at(0,0,.061,0,0,t*(z+.025));if(s.lathe("metal",eo,0,0,0,[[.011,0],[.012,.016],[.01,.025],[.01,.046],[.012,.105],[.012,.131],[.01,.136],[.005,.14],[3e-4,.141]],n,{rough:.148}),!e.compact)for(const r of[.111,.115,.128])s.rod("metal",yt,[0,r,0],[0,r+.0014,0],.0123,n)}function tm(e,t,n){const s=h0(t);for(let r=0;r<(e.compact?12:39);r++){const a=r%3!==0,o=n*((a?.566:-.566)+(s()-.5)*.023),i=.087+Math.pow(s(),2)*1.94,c=.003+s()*.008,l=.007+s()*.058;e.patch("rust",r%2?q3:ra,1,5,(f,h)=>[o+c*(f-.5)*(.185+s()),i+l*h,.0246,f*c,l*h])}if(!e.compact)for(let r=0;r<5;r++){const a=.056+s()*.018;e.patch("satin",r%2?6648415:ra,8,1,(o,i)=>{const c=o*.82-.41+r*.05,l=a+i*92e-5;return[n*.499+l*Math.sin(c),.936-l*Math.cos(c),.0245,o*.08,i*.001]})}}function nm(e,t){const n=e.compact?16:32;for(const s of[.28,1.2,1.948]){const r=e.at(-.59,s,.064),a=t.at(0,s,0);r.box("metal",Lt,-.04,0,-.012,.052,.124,.006,.0014),a.box("metal",Lt,.04,0,-.016,.052,.124,.006,.0014);for(const o of g){const i=r.at(0,0,0,0,o<0?Math.PI:0);i.box("metal",Lt,-.011,.042,-o*.011,.016,.038,.007,.001),i.lathe("metal",yt,0,0,0,[[.008,.0215],[.013,.0215],[.014,.0226],[.014,.0603],[.0131,.061],[.009,.061]],n,{rough:.338}),i.lathe("metal",eo,0,0,0,[[.009,.061],[.0145,.061],[.015,.0622],[.0148,.063],[.0126,.065],[.009,.0664],[0,.0669]],n,{rough:.264}),i.lathe("metal",Yn,0,0,0,[[.0126,.0195],[.013,.0216]],n),_l(r.at(-.043,o*.037,-.0086,0,z),La,.0054,s*5.7+o),_l(a.at(.043,o*.037,-.0126,0,z),yt,.0054,s*3.1-o*.9)}a.box("metal",Lt,.012,0,-.012,.015,.039,.011,.001),a.lathe("metal",Lt,0,0,0,[[.009,-.02],[.0131,-.02],[.014,-.019],[.014,.019],[.0131,.02],[.009,.02]],n),r.rod("metal",ra,[0,-.055,0],[0,.055,0],.009,n)}}function Vl(e,t){Jd(e);const n=e.at(-.59,0,.064,t?-1.499:-1.473);nm(e,n);const s=n.at(0,0,-.043);s.box("paint",t?2444354:k3,.59,1.082,0,1.172,2.122,.048,.006,{rough:.263}),s.block(.59,0,1.175,.073);for(const a of g){const o=s.at(.59,0,0,a<0?Math.PI:0);if(em(o.at(a*.499,1.018,.024),a),tm(o,(t?76:120)+a,a),o.box("rust",ra,0,.048,.025,1.16,.048,.003),o.box("satin",La,0,.075,.026,1.16,.005,.004),!e.compact)for(let i=0;i<6;i++)o.rod("metal",La,[i*.221-.552,.049,.026],[i*.221-.552,.049,.029],.004,7)}const r=s.at(1.176,1.018,0,z);r.box("metal",Lt,0,-.037,.002,.036,.207,.004),r.box("metal",eo,0,0,.008,.014,.029,.014,.003),r.box("zinc",ra,0,-.083,.005,.013,.028,.004)}function om(e){const t=(s,r,a,o,i=o)=>{e.ball("glass",13889510,s,r,a,o,i,o,e.compact?10:18,{fx:112})};for(const[s,r,a,o]of[[.002,.085,-.002,.006],[.01,.207,.007,.016],[-.011,.374,.014,.023],[-.076,.495,.031,.008],[-.084,.602,.067,.015],[-.021,.699,.042,.019],[-.1,.828,.139,.009]])t(s,r,a,o,o*(1+.066*Math.sin(23*r)));e.lathe("glass",13889510,0,0,0,[[.036,0],[.017,.002],[.009,.008],[.005,.023],[.003,.044],[.006,.053],[.005,.058],[1e-4,.061]],e.compact?10:16,{fx:112});const n=h0(414);for(let s=0;s<(e.compact?5:13);s++){const r=q*n(),a=.018+.056*n();t(Math.sin(r)*a,.002+n()*.021,Math.cos(r)*a,.0016+n()*.0031)}}function am(e){e.box("faience",cr,1.6,1.61,0,1.161,3.22,.174),e.block(1.6,0,1.161,.174),e.box("metro",cr,-1.089,1.61,0,.151,3.22,.193),e.block(-1.089,0,.151,.193),e.box("faience",qo,.507,3.123,0,3.346,.22,.184),e.box("metal",Lt,.507,3.018,0,3.345,.035,.193),e.box("metal",Lt,0,2.481,0,2.048,.145,.179),e.box("lamp",11920606,0,2.776,0,2.034,.487,.037,0,{glow:.85});for(const n of g){const s=e.at(0,2.533,.021*n,n<0?Math.PI:0);for(let r=-4;r<=4;r++){const a=r*.305,o=Math.sin(a),i=Math.cos(a),c=Math.min(.48/i,1.012/Math.max(.001,Math.abs(o)));s.rod("metal",Lt,[0,0,.006],[o*c,i*c,.006],.008,6)}for(const r of[.157,.336]){const a=e.compact?17:28;s.patch("metal",yt,a,4,(o,i)=>{const c=Math.PI*o,l=q*i,f=r+.009*Math.sin(l);return[f*Math.cos(c),f*Math.sin(c),.022+.009*Math.cos(l),o*r*Math.PI,.056*i]})}s.rod("metal",yt,[0,0,0],[0,0,.033],.103,20),e.box("enamel",cr,0,2.478,.09*n,2.012,.089,.015),e.box("metal",eo,0,2.418,.092*n,2.012,.012,.019),e.box("enamel",Na,1.605,.104,.088*n,1.127,.207,.042);for(const r of[.209,.927,1.431])e.box("metal",yt,1.605,r,.092*n,1.127,.014,.026);for(let r=-1;r<=1;r++)e.box("enamel",Na,1.582+.09*r,2.218,.087*n,.027,1.53,.028)}for(const n of g){e.box("metal",Lt,n*1.015,1.506,0,.047,3.005,.211,.006);for(const s of g)e.box("metal",eo,n*1.015,1.504,.107*s,.012,3.009,.006),e.box("metal",Lt,n*1.016,.108,.101*s,.087,.211,.033)}const t=e.at(1.505,.963,.092);t.tube("metal",eo,[[-.367,0,0],[-.367,0,.088],[-.32,0,.129],[0,0,.129],[.32,0,.129],[.367,0,.088],[.367,0,0]],.022,e.compact?11:22,10);for(const n of g)t.rod("metal",yt,[n*.367,0,0],[n*.367,0,.028],.051,14)}function Nl(e){e.box("metro",cr,0,.72,-.03,4.91,1.44,.06),e.box("faience",qo,0,2.335,-.03,4.91,1.79,.06),e.box("enamel",Na,0,.073,.004,4.91,.144,.018),e.box("metal",Lt,0,.148,.016,4.91,.01,.009),e.box("metal",eo,0,1.413,.008,4.91,.018,.017),e.box("enamel",Na,0,1.451,.006,4.91,.047,.023),e.box("enamel",qo,0,2.992,.022,4.91,.092,.048),e.box("metal",yt,0,2.937,.027,4.91,.013,.058),e.box("faience",qo,0,3.119,.062,4.91,.218,.136);for(const t of g){const n=e.at(1.427*t,0,0);for(let s=-1;s<=1;s++)n.rod("enamel",qo,[.079*s,1.472,0],[.079*s,2.945,0],.037,e.compact?7:13);for(const s of[1.497,2.914])n.box("metal",yt,0,s,.022,.253,.027,.049)}}function El(e){e.box("metal",Lt,0,0,.021,.14,.573,.042,.003),e.rod("lamp",16764303,[0,-.176,.15],[0,.176,.15],.065,16,.065,{glow:3.1});for(const t of g){e.box("metal",yt,0,t*.187,.096,.046,.025,.127),e.rod("metal",yt,[0,t*.174,.15],[0,t*.208,.15],.076,16,.071),e.rod("metal",Lt,[0,t*.206,.15],[0,t*.217,.15],.058,16,.036);for(const n of[.647,1.641]){const s=Math.sin(n)*t*.065,r=.15+.065*Math.cos(n);e.rod("metal",yt,[s,-.175,r],[s,.175,r],.004,6)}}}function rm(e){e.box("varnish",Z1,0,.864,.044,1.49,1.452,.067),e.block(0,.226,1.496,.419);for(const n of[-.734,-.244,.244,.734])e.box("varnish",Z1,n,.858,.23,.038,1.442,.402),e.box("metal",yt,n,.861,.434,.009,1.416,.009),e.rod("metal",Lt,[n,.006,.341],[n,.172,.341],.021,8),e.rod("metal",yt,[n,0,.341],[n,.055,.341],.033,10);for(const n of[.165,.623,1.081,1.539])e.box("oak",8145192,0,n,.221,1.494,.034,.428),e.box("varnish",Z1,0,n,.439,1.501,.044,.029,.005);e.box("granite",qo,0,1.599,.233,1.547,.054,.45,.012);const t=h0(4281);for(let n=0;n<9;n++){const s=[3,0,2,4,3,1,2,1,3][n],r=n%3===2?10859175:15194557;for(let a=0;a<s;a++){const o=(n%3-1)*.49+.04*(t()-.5),i=.185+Math.floor(n/3)*.458+.092*a,c=e.at(o,i,.266+t()*.037,(t()-.5)*.113);c.box("terry",r,0,.045,0,.387,.093,.28,.029);for(const l of g)c.box("linen",n%3===2?14999245:12565417,l*.134,.043,.141,.017,.066,.005),c.rod("terry",r,[-.171,.045+l*.021,.131],[.171,.045+l*.021,.131],.018,e.compact?6:10)}}Ws(e.at(-.136,1.615,.432,.063),.321,.672,15196626,"terry",83)}function sm(e){const t=e.at(12.5,0,3.38,-z);for(const[a,o]of[[-1.73,-.66],[.66,1.62]])t.box("metro",cr,(a+o)/2,1.115,-.052,o-a,2.23,.104),t.block((a+o)/2,-.052,o-a,.104);t.box("tile",qo,-.055,2.73,-.052,3.35,1,.104),e.box("metro",cr,10.025,1.615,1.698,4.95,3.23,.095);const n=e.at(8.385,0,1.651,Math.PI);n.box("enamel",Na,0,.089,.008,1.654,.178,.026),n.box("metal",yt,0,.18,.013,1.657,.011,.028),n.box("faience",qo,0,2.34,.014,1.649,1.733,.032),n.box("metal",eo,0,1.431,.014,1.657,.013,.026),n.box("metal",yt,0,1.467,.02,1.657,.025,.038);for(const a of g){n.box("metal",yt,.783*a,1.573,.029,.018,3.146,.016);for(let o=-1;o<=1;o++){const i=.655*a+.043*o;n.rod("enamel",qo,[i,1.474,.03],[i,3.168,.03],.02,e.compact?6:11)}}const s=n.at(.783,0,.03);s.rod("metal",Lt,[0,.006,0],[0,3.172,0],.041,e.compact?16:28);for(const a of[.093,1.444,3.026])s.rod("metal",yt,[0,a-.055,0],[0,a+.055,0],.049,e.compact?16:28);e.block(10.025,1.72,4.95,.167),Nl(e.at(10.045,0,1.8)),Nl(e.at(10.045,0,4.95,Math.PI)),El(e.at(10.07,2.12,1.8)),El(e.at(10.07,2.12,4.95,Math.PI));const r=e.at(8.74,1.52,1.836);r.box("varnish",Z1,0,0,0,1.28,.102,.024,.007);for(const a of[-2,-1,0,1,2]){const o=r.at(.251*a);o.rod("metal",Lt,[0,0,.011],[0,0,.019],.026,12),o.rod("metal",yt,[0,0,.019],[0,.016,.094],.009,10),o.ball("metal",eo,0,.019,.094,.013,.013,.013,10)}Ws(r.at(.251,.012,.041),.48,.892,13470501,"terry",97),rm(e.at(10.07,0,4.95,Math.PI)),am(e.at(7.68,0,2.81,-z))}function Iu(e){const t=e.zone("threshold");sm(t),Vl(t.at(12.5,0,3.38,-z),!1),Vl(t.at(12.5,0,-18.12,-z),!0),om(t.at(13.42,.003,3.48))}const{cos:qn,sin:_o,abs:zi,max:im}=Math,t1=16.19,bo=-24.04,on=12.68,Rn=20.7,y0=18.88,E0=-28.5,U0=-19.6,O0=3.23,z0=15918542,ea=16445656,cm=14269314,On=15580786,e0=12091463,Ot=14197845,Ta=7623734,X1=1976359,Ks=5150608,Lr=1662057,ys=1588295,lm=8895920,sn={size:1,fx:148,rough:.18},M3={size:1,fx:102,rough:.17},L3=[14.39,17.99].flatMap(e=>[-26.7,-21.38].map(t=>[e,2.87,t]));function un(e,t,n,s,r,a={}){const o=r.length-1,i=[0];for(let c=1;c<=o;c++){const[l,f]=r[c],[h,d]=r[c-1];i.push(i[c-1]+Math.hypot(l-h,f-d))}e.patch(t,n,s,o,(c,l)=>{const f=Math.round(l*o),[h,d]=r[f],m=q*c;return[h*qn(m),d,h*_o(m),r[0][0]*m,i[f]]},a)}function fm(e,t,n,s){for(const[r,a,o,i]of s)e.patch(r,a,t,1,(c,l)=>{const f=q*c,h=l?o:n,d=typeof h=="number"?h:h(f),m=d*qn(f),p=d*_o(f);return[m,0,p,t1+m,-bo-p]},i),n=o}function hm(e,t){e.at(0,-.06,0,0,-z).mesh("window",15136749,new _2(1.74,t),0,0,0,1,1,1,{fx:150,size:0}),un(e,"rubber",X1,t,[[1.697,-.061],[1.697,-.048],[1.737,-.048],[1.743,-.029]]),un(e,"chrome",On,t,[[1.704,-.049],[1.705,-.043],[1.715,-.04],[1.719,-.048]]),un(e,"metal",e0,t,[[1.729,-.048],[1.729,-.028],[1.746,-.021],[1.764,-.02],[1.771,-.014],[1.847,-.014],[1.858,-.009],[1.868,-.009]]),un(e,"chrome",Ot,t,[[1.868,-.009],[1.874,-.002],[1.892,-.002],[1.896,-.031]]);for(let o=0;o<32;o++){const i=e.at(0,0,0,o*q/32);i.box("metal",Ta,1.693,-.047,0,.084,.012,.061),i.box("metal",Ot,1.694,-.039,0,.072,.007,.045),i.rod("metal",Ta,[1.806,-.015,0],[1.806,-.01,0],.023,e.compact?8:14),i.rod("metal",On,[1.806,-.01,0],[1.806,-.004,0],.019,8,.016),e.compact||(i.at(1.806,-.004,0,o*2.3).box("rubber",X1,0,0,0,.022,.001,.004),i.rod("satin",e0,[1.671,-.036,0],[1.671,-.033,0],.009,8))}un(e,"rubber",X1,t,[[1.895,-.029],[1.896,-.05],[2.014,-.05],[2.015,-.005]]);for(const o of[1.936,1.974])un(e,"metal",Ta,t,[[o,-.021],[o,-.008],[o+.006,-.008]]);const n=e.compact?192:352;for(let o=0;o<n;o++){const i=q*o/n,c=o%(n/16)===0?.022:.012,l=e.at(0,0,0,i);e.compact?l.patch("satin",e0,1,3,(f,h)=>[1.894+.122*f,h===0||h===1?-.029:-.005,h<.5?.82*c:-.82*c,.122*f,h*.064]):l.patch("metal",o%11?e0:Ot,1,4,(f,h)=>{const d=zi(h-.5),m=h===.5?0:Math.sign(.5-h)*c/2;return[1.894+.122*f,d>.4?-.03:d>.1?-.005:-.003,m,.122*f,h*.04]})}un(e,"metal",Ot,t,[[2.009,-.035],[2.009,-.006],[2.014,0],[2.039,0]]);const s=o=>(.5-.5*qn(16*o))**1.85,r=o=>.052*(.5-.5*qn(48*o)),a=o=>2.142+.175*s(o)+r(o);fm(e,t,2.039,[["tile",ys,2.07,sn],["metal",On,2.082],["tile",Ks,o=>2.104+.079*s(o)+.38*r(o),sn],["tile",Lr,a,sn],["metal",Ot,o=>a(o)+.012],["granite",z0,2.4],["tile",ys,2.432,sn],["metal",Ot,2.445],["granite",14272429,o=>2.52/im(zi(qn(o)),zi(_o(o))),M3]])}function dm(e){const t=e.compact?96:288;hm(e.at(t1,0,bo),t);function n(s,r,a,o){e.at((s+r)/2,0,(a+o)/2,0,-z).plane("granite",14272429,0,0,0,r-s,o-a,{...M3,ox:s,oy:-o})}n(on,y0,E0,bo-2.52),n(on,y0,bo+2.52,U0),n(on,t1-2.52,bo-2.52,bo+2.52),n(t1+2.52,y0,bo-2.52,bo+2.52),e.box("tile",Ks,(y0+Rn)/2,-.071,(E0+U0)/2,Rn-y0,.1,U0-E0,0,sn),e.box("metal",e0,y0+.004,-.016,(E0+U0)/2,.008,.032,U0-E0);for(const s of g){const r=s<0?E0:U0;for(const[a,o,i]of[[.19,.012,Ot],[.244,.088,Lr],[.299,.007,e0]])e.box(i===Lr?"tile":"metal",i,(y0+on)/2,0,r-s*a,y0-on,.002,o,0,sn)}}function mm(e){const t=e.compact?16:36;e.lathe("metal",e0,0,0,0,[[.065,.131],[.097,.167],[.098,.224],[.182,.254],[.193,.262],[.197,.299],[.262,.318],[.264,.368]],t);for(const[n,s]of[[.273,.34],[.108,.193],[.191,.269]])e.lathe("chrome",On,0,0,0,[[n-.018,s-.01],[n,s],[n,s+.013]],t);e.lathe("lamp",16767648,0,0,0,[[.049,-.154],[.167,-.131],[.228,-.094],[.247,-.071],[.255,-.045],[.256,-.014]],t,{glow:3.35}),e.lathe("lamp",16769983,0,0,0,[[.253,-.019],[.267,-.004],[.267,.055],[.254,.07],[.242,.078],[.231,.1],[.215,.116],[.088,.157]],t,{glow:6.72}),e.lathe("metal",e0,0,0,0,[[.003,-.194],[.043,-.19],[.045,-.161],[.116,-.153],[.122,-.142],[.119,-.132]],t);for(const[n,s]of[[-.016,.268],[.058,.272]])e.lathe("metal",Ot,0,0,0,[[s-.025,n-.013],[s,n-.007],[s,n+.004],[s-.02,n+.009]],t);for(let n=0;n<4;n++){const s=e.at(0,0,0,n*z+z*.5);s.tube("metal",e0,[[.04,-.176,0],[.151,-.153,0],[.241,-.111,0],[.273,-.045,0],[.273,.041,0],[.214,.146,0],[.095,.2,0]],.007,e.compact?9:19,5),e.compact||s.rod("metal",On,[.265,.021,0],[.284,.021,0],.013,8)}}function pm(e){const t=O0-.006;e.box("enamel",z0,(on+Rn)/2,t+.042,(E0+U0)/2,Rn-on,.084,U0-E0);const n=e.at(t1,t,bo,0,Math.PI),s=n.compact?96:192;un(n,"enamel",ea,s,[[.46,.139],[.486,.156],[.531,.157],[.583,.112],[.91,.082],[1.36,.049],[1.617,.041],[1.665,.071],[1.68,.08]]),un(n,"metal",Ot,s,[[1.676,.076],[1.69,.088],[1.713,.079],[1.73,.064]]),n.patch("enamel",z0,s,4,(r,a)=>{const o=q*r,i=1.717+.482*a,c=.065+.047*a-.046*(1-.94*a)*(1-qn(32*o))*.5;return[i*qn(o),c,i*_o(o),o*1.9,a*.48]},{rough:.22}),un(n,"enamel",ea,s,[[2.17,.097],[2.177,.116],[2.206,.129],[2.254,.131],[2.269,.124],[2.279,.085],[2.348,.073],[2.4,.036],[2.421,0]]),un(n,"metal",Ot,s,[[2.267,.127],[2.28,.124],[2.284,.098],[2.29,.083]]),un(n,"metal",e0,s,[[.233,.156],[.338,.177],[.451,.172],[.48,.151]]),n.rod("enamel",Ks,[0,.141,0],[0,.183,0],.337,s/3,.33),n.lathe("metal",Ot,0,0,0,[[.333,.161],[.34,.177],[.332,.193],[.316,.196],[.301,.179]],s/2),n.lathe("enamel",ea,0,0,0,[[.166,.18],[.162,.228],[.135,.25],[.054,.277]],s/2),n.rod("metal",e0,[0,.269,0],[0,.293,0],.07,16,.051);for(let r=0;r<16;r++){const a=n.at(0,0,0,r*q/16);a.patch("enamel",ea,4,5,(o,i)=>{const[c,l]=[[.498,.151],[.583,.112],[.91,.082],[1.36,.049],[1.617,.041],[1.68,.08]][Math.round(i*5)];return[c,l-.012+_o(o*Math.PI)*(.034+.027*i),c*(o-.5)*.16,c,.16*o*c]}),n.compact||a.tube("metal",On,[[.523,.175,0],[.602,.139,0],[.915,.115,0],[1.36,.087,0],[1.615,.084,0],[1.678,.129,0]],.005,14,4)}for(const[r,a,o]of L3)mm(e.at(r,a,o))}function um(e,t,n){const s=t/(n*2),r=e.compact?8:16;e.box("tile",ys,t/2,1.35,.003,t,.19,.012,0,sn);for(let a=0;a<n;a++){const o=e.at(s*(2*a+1),1.274,.01);let i=()=>.007;for(const[c,l,f]of[["enamel",cm,()=>.21],["tile",Ks,h=>.53+.125*qn(h*8)],["metal",Ot,h=>.594+.125*qn(h*8)],["tile",Lr,()=>.881],["metal",On,()=>.924]])o.patch(c,l,r,1,(h,d)=>{const m=Math.PI*(1-h),p=s*(d?f:i)(m),u=p*qn(m),b=p*_o(m);return[u,b,.001*_o(m),u,b]},sn),i=f}}function vm(e){const s=1.3699999999999999;e.plane("window",14808811,(.36+5.84)*.5,2.52,-.04,5.84-.36,.74),e.box("granite",z0,3.1,2.119,.046,5.74,.062,.296,.012),e.box("chrome",Ot,3.1,2.111,.191,5.66,.013,.012);for(const r of g){const a=2.52+r*.366;e.box("metal",Ta,3.1,a,-.016,5.565,.056,.149),e.box("metal",e0,3.1,a,.053,5.6,.081,.028),e.box("metal",On,3.1,a-.031*r,.069,5.58,.013,.01)}for(let r=0;r<=4;r++){const a=e.at(.36+r*s,2.52);a.box("metal",Ta,0,0,-.018,.066,.73,.139),a.box("metal",e0,0,0,.045,.094,.699,.062),a.box("metal",Ot,0,0,.075,.047,.655,.019);for(const o of g)a.box("metal",On,0,o*.291,.073,.117,.03,.034),a.rod("metal",Ta,[0,o*.254,.082],[0,o*.254,.099],.012,6)}for(let r=0;r<4;r++){const a=e.at(.36+s*(r+.5),2.52);for(const o of g){a.box("rubber",X1,0,o*.311,-.02,s-.06,.02,.047),a.box("metal",Ot,0,o*.302,.011,s-.056,.016,.037),a.box("metal",e0,o*(s/2-.045),0,.022,.018,.615,.045);for(const i of g)a.at(o*(s/2-.18),i*.169,.032).patch("metal",On,e.compact?6:12,1,(l,f)=>{const h=z*(o===i?1-l:l),d=.127+.012*f;return[o*d*qn(h),i*d*_o(h),0,h*.13,d]});if(!e.compact){a.box("metal",e0,o*.446,-.322,.083,.133,.072,.025),a.rod("chrome",Ot,[o*.446-.082,-.323,.103],[o*.446+.082,-.323,.103],.017,10);for(const i of[-1,0,1])a.rod("metal",Ta,[o*.446+i*.05-.003,-.323,.103],[o*.446+i*.05+.003,-.323,.103],.019,9)}}a.box("metal",e0,0,.312,.072,.193,.053,.028),a.rod("chrome",Ot,[0,.311,.08],[0,.286,.206],.017,10),a.torus("metal",Ot,0,.25,.206,.043,.007,e.compact?9:18,5)}}function Ul(e){const t=e.compact?4:8;e.box("enamel",z0,0,1.605,.034,.223,3.21,.106),e.box("tile",Lr,0,.125,.058,.273,.25,.128,0,sn);for(let n=-2;n<=2;n++)e.patch("enamel",ea,t,1,(s,r)=>{const a=(s-.5)*Math.PI;return[n*.04+.02*_o(a),.237+r*2.707,.087+.021*qn(a),a*.02,r*2.707]},{rough:.256});for(const[n,s,r,a]of[[.261,.244,e0,"metal"],[.304,.226,z0,"enamel"],[2.92,.228,Ot,"metal"],[2.97,.265,z0,"enamel"],[3.02,.312,ea,"enamel"]])e.box(a,r,0,n,.067,s,.049,s*.49)}function Gl(e,t){const n=y0-on,s=(a,o,i,c,l,f)=>{e.box("tile",l,(a+o)/2,(i+c)/2,-.071,o-a,c-i,.142,0,{...f,ox:a,oy:i})},r=t?0:y0-17.34;s(r,n,0,.145,ys,sn),s(r,n,.145,1.269,lm,sn),s(r,n,1.269,t?2.15:O0,z0,{size:1,rough:.2}),t||(s(0,y0-18.74,0,O0,z0,sn),s(y0-18.74,r,2.42,O0,z0)),t&&(s(0,.36,2.15,2.89,z0),s(n-.36,n,2.15,2.89,z0),s(0,n,2.89,O0,z0),vm(e)),um(e.at(r),n-r,t?20:15);for(const[a,o,i,c]of[[.151,.015,e0,"metal"],[1.231,.066,Lr,"tile"],[1.26,.014,Ot,"metal"],[1.442,.012,On,"metal"],[1.478,.059,ea,"enamel"]])e.box(c,i,(n+r)/2,a,i===Ot?.011:.009,n-r,o,.025,0,sn);t&&Ul(e.at(.157)),Ul(e.at(n-.157)),e.box("enamel",z0,n/2,3.13,.047,n,.186,.108),e.box("metal",e0,n/2,3.076,.104,n,.022,.021),e.box("enamel",ea,n/2,3.183,.087,n,.073,.146)}function ju(e){const t=e.zone("baths");dm(t),pm(t),Gl(t.at(on,0,E0),!0),Gl(t.at(y0,0,U0,Math.PI),!1);for(const n of g){const s=(n<0?E0:U0)+n*.071;if(t.box("tile",z0,(Rn+y0)/2,O0/2,s,Rn-y0,O0,.142),n<0)t.block((on+Rn)/2,s,Rn-on,.142,-.25,O0),t.block(y0-.157,s-n*.139,.254,.142,-.25,O0);else for(const[r,a,o]of[[on,17.34,0],[18.74,Rn,0],[17.34,18.74,2.42]])t.block((r+a)/2,s,a-r,.16,o-.08,O0);t.block(on+.157,s-n*.139,.254,.142,-.25,O0)}t.box("tile",z0,Rn+.071,O0/2,(E0+U0)/2,.142,O0,U0-E0),t.block(Rn+.071,(E0+U0)/2,.142,U0-E0,-.25,O0)}const{sin:q0,cos:k0,PI:lr}=Math,Hn=15787209,Tr=16774366,Hs=3500390,d1=5869184,Cn=1456448,xe=12750929,m1=8675648,Oc=15582338,u0=14013898,fr=9735809,Da=3157545,ki=11887172,jo={fx:148,size:.8,rough:.174},T3=[-27,-25,-23,-21],bm=T3.map(e=>[20.31,2.935,e]);function xm(e){e.box("tile",10993328,19.79,-.0085,-23.995,1.82,.025,8.31,0,{...jo,rough:.096}),e.box("metal",xe,18.9015,.002,-23.995,.045,.009,8.31),e.box("tile",Cn,18.98,.004,-23.995,.112,.003,8.31,0,jo),e.box("enamel",Hn,19.012,.005,-23.995,.013,.003,8.31),e.box("faience",Hn,20.666,1.615,-23.995,.068,3.23,8.31),e.box("tile",Hs,20.603,.095,-23.995,.06,.19,8.31,0,jo),e.box("enamel",Cn,20.587,.192,-23.995,.095,.031,8.31),e.block(20.64,-23.995,.12,8.31,0,3.23);for(const[s,r,a,o]of[[2.942,.082,.046,d1],[2.977,.11,.024,Cn],[3.022,.154,.066,Hn],[3.11,.203,.11,Tr],[3.197,.272,.066,Hn]])e.box("enamel",o,20.686-r*.5,s,-23.995,r,a,8.31);e.box("metal",xe,20.482,3.153,-23.995,.026,.013,8.31)}function gm(e,t){e.box("tile",Hs,20.63,1.089,0,.038,1.778,1.48,0,{...jo,oy:t*.137});function s(o,i,c,l,f,h,d,m,p=f){e.patch(h,d,m,1,(u,b)=>{const v=o+(i-o)*u,x=c+(l-c)*b;return[f+b*(p-f),1.978+x*k0(v),x*q0(v),v*l,x]},h==="tile"?jo:{})}for(let o=0;o<13;o++){const i=lr*(o/13-.5),c=i+lr/13;s(i,c,.043,.738,20.611,"tile",o%2?3762532:o===6?7709844:d1,e.compact?2:4),o&&s(i-.01,i+.01,.105,.742,20.608,"metal",Oc,1)}let r=20.611;for(const[o,i,c,l,f]of[[.738,.028,20.605,"enamel",Cn],[.766,.063,20.603,"tile",Hn],[.829,.017,20.601,"metal",xe],[.846,.056,20.611,"tile",d1],[.902,.022,20.632,"enamel",Cn]]){s(-z,z,o,o+i,r,l,f,e.compact?26:52,c),r=c;for(const h of g)e.box(l,f,Math.min(c,20.608)+.016,1.089,h*(o+i*.5),.032,1.778,i,0,l==="tile"?jo:{})}const a=e.at(20.61,1.978,0);a.rod("metal",xe,[.01,0,0],[-.025,0,0],.128,e.compact?18:36,.12),a.rod("enamel",Cn,[-.025,0,0],[-.034,0,0],.103,e.compact?18:36);for(const o of g){const i=o*.766;e.rod("metal",xe,[20.59,.201,i],[20.59,1.978,i],.011,e.compact?5:9),e.box("enamel",Cn,20.59,.272,o*.822,.059,.128,.206),e.box("metal",xe,20.581,.339,o*.822,.072,.015,.213),e.box("enamel",Hn,20.59,1.978-.03,o*.822,.06,.067,.208),e.box("metal",xe,20.577,1.978-.072,o*.822,.079,.016,.222)}if(!e.compact){const o=Array.from({length:27},(i,c)=>{const l=lr*(c/26-.5);return[20.59,1.978+.766*k0(l),.766*q0(l)]});e.tube("metal",xe,o,.011,52,6)}e.box("metal",m1,20.414,3.054,0,.376,.039,1.043),e.box("enamel",Tr,20.325,3.03,0,.193,.016,.982),e.rod("lamp",16770232,[20.31,2.935,-.416],[20.31,2.935,.416],.053,12,.053,{glow:2.76});for(const o of g)e.box("metal",xe,20.31,2.984,.429*o,.056,.101,.027),e.rod("metal",xe,[20.31,2.935,.415*o],[20.31,2.935,.455*o],.064,12,.06),e.rod("satin",m1,[20.31,2.935,.454*o],[20.31,2.935,.467*o],.049,10,.032)}function ym(e){const t=e.compact?14:42;e.rod("rubber",1515035,[0,.003,0],[0,.0055,0],.135,t),e.lathe("satin",xe,0,0,0,[[.143,.004],[.137,.009],[.111,.009],[.109,.005]],t),e.rod("metal",fr,[0,.005,0],[0,.009,0],.032,t);for(const n of[.064,.096])e.lathe("satin",fr,0,0,0,[[n+.006,.005],[n+.006,.009],[n,.009],[n,.005]],t);for(let n=0;n<16;n++){const s=e.at(0,0,0,n*q/16);s.box("satin",u0,0,.007,.071,.007,.0037,.083),!(e.compact||n%4!==0)&&(s.rod("satin",fr,[0,.009,.123],[0,.01,.123],.006,7),s.box("rubber",Da,0,.0103,.123,.008,7e-4,.0013))}for(let n=0;n<4;n++){const s=e.at(0,0,0,n*z);for(const r of g){const a=s.at(0,.0044,.534,r*z*.5);a.box("tile",Hs,.09*r,0,0,.216,7e-4,.056,0,jo),a.box("tile",Cn,.076*r,6e-4,-.062,.164,7e-4,.044,0,jo)}}}function wm(e){const t=e.compact?17:36;if(e.lathe("chrome",u0,0,0,0,[[.141,.001],[.154,0],[.159,.004],[.161,.014],[.156,.027],[.138,.038],[.094,.052],[.053,.073],[.04,.084],[.035,.105],[.02,.11]],t),e.rod("metal",xe,[0,.019,0],[0,.027,0],.159,t,.158),e.rod("satin",fr,[0,0,0],[0,.009,0],.149,t),e.rod("metal",xe,[0,.102,0],[0,.135,0],.031,8),e.rod("metal",u0,[0,-.006,0],[0,.001,0],.015,10),e.box("rubber",Da,0,-.006,0,.018,.001,.003),!e.compact)for(const n of[.026,.138])e.lathe("chrome",u0,0,0,0,[[n,.001],[n+.002,-.002],[n+.005,0]],36);for(const[n,s]of[[.036,8],[.064,14],[.094,20],[.124,26]])for(let r=0;r<s;r++){const a=q*(r+.5)/s,o=n*k0(a),i=n*q0(a);e.compact?e.at(o,-.005,i,0,z).plane("rubber",Da,0,0,0,.007,.007):e.rod("rubber",Da,[o,5e-4,i],[o,-.005,i],.005,6,.0032)}}function zm(e){const t=e.compact?13:24,n=[[20.492,1.104,0],[20.492,2.219,0]];for(let s=0;s<=6;s++){const r=z*s/6;n.push([20.322+.17*k0(r),2.391+.17*q0(r),0])}for(let s=0;s<=6;s++){const r=z*(1+s/6);n.push([20.04+.14*k0(r),2.421+.14*q0(r),0])}n.push([19.9,2.309,0]),e.tube("chrome",u0,n,.023,e.compact?22:47,t),e.rod("metal",xe,[20.588,1.978,0],[20.498,1.978,0],.036,t,.021);for(const s of[1.204,1.978,2.339])if(e.rod("metal",xe,[20.492,s-.025,0],[20.492,s+.025,0],.031,t),!e.compact)for(const r of g)e.rod("chrome",u0,[20.492,s+r*.019,0],[20.492,s+r*.022,0],.033,t),e.rod("metal",m1,[20.492,s,r*.029],[20.492,s,r*.035],.009,6);wm(e.at(19.9,2.191,0))}function km(e,t,n){const s=e.compact?14:28;e.rod("metal",xe,[.075,0,0],[.023,0,0],.042,s,.032),e.rod("chrome",u0,[.029,0,0],[-.014,0,0],.025,s),e.rod("metal",fr,[.022,0,0],[.002,0,0],.029,6);const r=e.at(-.017,0,0,0,n);for(let a=0;a<4;a++){const o=r.at(0,0,0,0,a*z);o.rod("chrome",u0,[0,.012,0],[0,.054,0],.012,s,.008),o.lathe("enamel",Tr,0,0,0,[[.008,.048],[.011,.05],[.0128,.069],[.0125,.074],[.01,.079],[.006,.082],[0,.083]],e.compact?10:18)}r.rod("metal",xe,[.018,0,0],[-.019,0,0],.027,s),r.rod("enamel",Tr,[-.018,0,0],[-.023,0,0],.021,s),r.at(0,0,0,0,0,z).lathe("enamel",t<0?9976874:2249335,0,0,0,[[.012,.022],[.012,.024],[.011,.025],[.008,.026],[0,.0265]],s,{rough:.22})}function qm(e,t){const n=e.compact?13:24;e.rod("chrome",u0,[20.492,1.086,-.189],[20.492,1.086,.189],.033,n),e.rod("metal",xe,[20.492,1.044,0],[20.492,1.156,0],.047,n,.035),e.rod("chrome",u0,[20.492,1.152,0],[20.492,1.182,0],.037,n);for(const s of g){const r=.181*s;e.rod("metal",u0,[20.492,.025,r],[20.492,1.073,r],.017,n),e.rod("enamel",Hn,[20.492,.004,r],[20.492,.044,r],.061,n,.031),e.rod("metal",xe,[20.492,.042,r],[20.492,.058,r],.031,n);for(const a of[.333,.968])e.rod("metal",xe,[20.492,a-.035,r],[20.492,a+.035,r],.024,n),e.rod("metal",u0,[20.492,a-.015,r],[20.492,a+.015,r],.029,6);for(const[a,o]of[[.333,.036],[1.086,.058]])e.rod("satin",fr,[20.614,a,r],[20.578,a,r],o,n,o*.8),e.rod("metal",u0,[20.581,a,r],[20.483,a,r],o*.53,n);e.rod("metal",xe,[20.492,1.086,r-.036],[20.492,1.086,r+.036],.045,n),km(e.at(20.411,1.086,r),s,t===1?.47+s*.28:.09*s+.037*t)}e.block(20.488,0,.264,.538,-.05,1.18),zm(e)}function Q1(e,t){return 1.876+.202*Math.sqrt(Math.max(0,1-(1-e/t)**8))+.075*e/t}function Mm(e,t,n){const s=e.compact?9:20,r=20.635-t,a=t+.5*r;e.block(a-.039,0,r+.078,.156,0,2.17),e.box("tile",Hn,a,.558,0,r,1.108,.132,0,jo),e.rod("enamel",Hn,[t,.005,0],[t,1.112,0],.068,s);for(const[f,h,d,m]of[[.069,.13,.152,Cn],[.148,.028,.15,d1],[.17,.016,.142,xe],[.984,.032,.14,d1],[1.018,.036,.14,Hs],[1.049,.016,.14,xe],[1.11,.077,.152,Cn]]){const p=m===xe?"metal":"enamel";e.box(p,m,a,f,0,r,h,d),e.rod(p,m,[t,f-h*.5,0],[t,f+h*.5,0],d*.5+.001,s)}const o=e.at(t,0,0);o.box("metal",xe,r*.5,1.162,0,r,.027,.054),o.box("rubber",Da,r*.5,1.176,0,r,.009,.031);const i=Math.round(r/.043),c=e.compact?3:6;o.patch("glass",10869199,i*c,e.compact?1:2,(f,h)=>{const d=r*f;return[d,1.17+(Q1(d,r)-1.17)*h,.0042*k0(q*i*f),d,h]},{alpha:.8,rough:.163});const l=Array.from({length:25},(f,h)=>{const d=r*(h/24)**2;return[d,Q1(d,r),0]});o.tube("metal",xe,l,.022,e.compact?15:37,e.compact?6:11);for(const f of[0,r-.031]){const h=Q1(f,r);o.rod("metal",xe,[f,1.17,0],[f,h,0],.027,s);for(const d of g)o.rod("chrome",u0,[f,1.203,.026*d],[f,h-.034,.026*d],.005,5);for(const d of[1.197,h-.035])o.rod("metal",m1,[f,d-.02,0],[f,d+.02,0],.034,s)}o.lathe("metal",xe,0,1.124,0,[[.06,0],[.06,.029],[.053,.04],[.035,.047],[.028,.108]],s),o.ball("enamel",Tr,0,1.89,0,.041,.049,.041,s),o.rod("metal",Oc,[0,1.865,0],[0,1.878,0],.043,s),n===2&&Lm(o,r)}function Lm(e,t){const n=e.compact?15:31;function s(r,a,o){const i=.155+.442*r+.034*a*q0(6*r+1.5*a)+.022*o*a,c=Q1(i,t),l=2*r-1,f=a*(o>0?.638:.953)+a**4*(.061*l-.013*q0(r*11)),h=.5+.5*Math.tanh(11*(a-.82)),d=.032*q0(17*r+2*a+.53*k0(4*r+a))+.014*k0(33*r+a*3)+.008*q0(54*r+a*2),m=.026+.027*a+.094*h+(1-Math.exp(-a*4.5))*d+.012*l**6;return[i,c-f,o*m,r*.512,a]}e.patch("terry",15325886,n,e.compact?4:8,(r,a)=>{const[o,i,c,l]=s(r,0,1);return[o,i+c*q0(lr*a),c*k0(lr*a),l,-a*.124]},{size:.311});for(const r of g){const a=[[0,.722,14],[.722,.748,1,ki],[.748,.763,1],[.763,.819,2,ki],[.819,.849,1],[.849,.861,1,ki],[.861,.981,5],[.981,1,1,12430736]];for(const[i,c,l,f]of a)e.patch(f?"linen":"terry",f??15325886,n,e.compact?Math.ceil(l*.5):l,(h,d)=>s(r>0?1-h:h,i+d*(c-i),r),{size:.311});const o=Array.from({length:n+1},(i,c)=>s(c/n,1,r).slice(0,3));e.tube("linen",12234132,o,.0038,n,5)}}function qi(e,t,n){const s=e.compact?8:16,r=n?.155:.114;if(e.lathe("enamel",t,0,0,0,[[.001,0],[.033,0],[.039,.005],[.04,.02],[.04,r-.026],[.038,r-.017],[.021,r-.006],[.02,r+.007]],s,{rough:.109}),e.rod("paper",15783335,[0,.031,0],[0,r-.04,0],.0408,s),!e.compact){for(const a of[.037,r-.047])e.rod("metal",xe,[0,a,0],[0,a+.002,0],.0412,s);e.rod("enamel",t,[-.037,r*.46,0],[-.042,r*.46,0],.014,12),e.rod("metal",Oc,[-.042,r*.46,0],[-.043,r*.46,0],.008,10)}e.rod("metal",xe,[0,r,0],[0,r+.017,0],.025,s),n?(e.rod("enamel",Da,[0,r+.017,0],[0,r+.043,0],.009,s),e.rod("metal",xe,[0,r+.042,0],[0,r+.061,0],.016,s),e.tube("metal",xe,[[0,r+.052,0],[-.042,r+.052,0],[-.055,r+.05,0],[-.061,r+.042,0]],.006,e.compact?4:9,e.compact?5:8)):e.rod("enamel",Cn,[0,r+.017,0],[0,r+.026,0],.024,s,.02)}function Tm(e){e.rod("metal",xe,[.108,.211,0],[.084,.211,0],.034,12),e.tube("chrome",u0,[[.089,.211,0],[0,.2,0],[-.027,.207,0],[-.037,.237,0]],.009,8,7),e.tube("linen",Hn,[[.002,.051,-.033],[-.009,.165,-.015],[-.011,.217,0],[-.008,.167,.021],[.001,.046,.033]],.0034,e.compact?9:18,5);const t=h0(137),n=Array.from({length:26},()=>[3.4*t()-1.7,t()*2.22-1.11,.09+.11*t()]);function s(r,a){const o=.094*q0(7*r+4*a)*k0(11*a)+.043*k0(21*r-a)*q0(28*a)+.063*q0(19*a+3*r);let i=1+k0(a)*o;for(const[c,l,f]of n){const h=((c-r)**2+(l-a)**2)/(f*f);h<1&&(i-=.125*(1-h)**2)}return[-.065*k0(r)*k0(a)*i,.094*q0(a)*i,.087*q0(r)*k0(a)*i,r*.086,a*.091]}if(e.patch("sand",15315278,e.compact?16:42,e.compact?10:26,(r,a)=>s(q*(r-.5),(lr-.005)*(a-.5)),{size:.108}),!e.compact)for(const[r,a,o]of n)e.patch("sand",10446119,5,2,(i,c)=>{const l=o*(.05+.38*c),[f,h,d,m,p]=s(r+l*k0(i*q),a+l*q0(i*q));return[f-.0044,h,d,m,p]},{size:.112})}function Sm(e,t){const n=[-.516,.54,.522,-.526][t],s=e.at(20.5,1.073,n);e.block(20.5,n,.18,.323,-.05,1.307);for(const r of[.004,.068]){const a=[[-.07,-.151],[-.082,-.138],[-.082,-.079],[-.082,.079],[-.082,.138],[-.07,.151],[.057,.151],[.073,.138],[.073,.06],[.073,-.06],[.073,-.138],[.057,-.151]];s.tube("metal",xe,a.map(([o,i])=>[o,r,i]),.0055,e.compact?12:28,e.compact?4:7,!0)}for(const r of g)s.rod("metal",m1,[.114,.068,.11*r],[.099,.068,.11*r],.026,e.compact?7:12),s.rod("metal",xe,[.103,.068,.11*r],[.072,.068,.11*r],.009,6),s.rod("metal",xe,[-.082,.003,.101*r],[-.082,.068,.101*r],.004,6),s.rod("metal",xe,[.073,.003,.11*r],[.073,.068,.11*r],.005,6);for(let r=-5;r<=5;r++)e.compact?s.box("metal",xe,-.004,.004,r*.026,.152,.006,.006):s.rod("metal",xe,[-.081,.004,r*.026],[.073,.004,r*.026],.0035,6);if(t===1&&(qi(s.at(-.011,.007,-.085,.35),10440990,!0),qi(s.at(.014,.007,.015,-.37),4749162,!1),Tm(e.at(20.505,1.13,-.505)),e.block(20.525,-.505,.185,.177,-.05,1.377)),t===3&&(Pm(e.at(20.517,1.527,.528)),e.block(20.535,.53,.16,.134,-.05,1.56)),t===0&&qi(s.at(.002,.007,.08,-.56),2441811,!1),t!==2){const r=s.at(-.02,.021,t===1?.1:-.066,.25);r.ball("pottery",t===0?8497046:15914429,0,0,0,.046,.016,.03,e.compact?9:18,{rough:.28}),r.ball("pottery",t===0?7050883:15184280,0,.015,0,.018,.0019,.009,8)}if(t===1){const r=e.at(19.347,.007,.452,.33);r.box("enamel",7220251,0,0,0,.184,.005,.015,e.compact?0:.0023);for(let a=0;a<28;a++){if(a===9||a===10)continue;const o=a===0||a===27?.0043:.0025;r.box("enamel",a%4===2?11559729:8535073,a*.00652-.088,0,.02,o,.004,.029)}}}function Pm(e){e.rod("metal",xe,[.096,0,0],[.078,0,0],.037,12),e.tube("chrome",u0,[[.085,0,0],[0,-.017,0],[-.026,-.012,0],[-.035,.022,0]],.009,8,7),e.tube("linen",13151882,[[-.02,-.117,0],[-.029,-.074,0],[-.009,0,0],[.012,-.068,0],[.011,-.117,0]],.0024,12,5);const t=e.at(0,-.104,0,.246,-.061);t.box("oak",12683598,0,-.156,0,.019,.323,.043,.009),t.rod("rubber",Da,[-.01,-.014,0],[.01,-.014,0],.006,8),t.ball("oak",11892288,0,-.32,0,.019,.079,.049,e.compact?10:18);for(let n=-4;n<=4;n++)for(let s=-2;s<=2;s++){const r=n*n*.046+s*s*.155;if(r>1)continue;const a=n*.014-.32,o=(s+.25*(n%2))*.014;t.rod("linen",r>.62?12816723:14925443,[-.008,a,o],[-.046+.008*r,a,o],.006,e.compact?4:7,.0074)}}function Rm(e){const t=e.compact?8:12,n=[[-.32,0,.073],[-.32,0,.154],[-.302,0,.184],[-.268,0,.192],[.268,0,.192],[.302,0,.184],[.32,0,.154],[.32,0,.073]];e.tube("chrome",u0,n,.021,e.compact?14:29,t);for(const s of g)e.rod("metal",xe,[.32*s,0,.066],[.32*s,0,.089],.057,t,.049),e.rod("enamel",Tr,[.32*s,0,.089],[.32*s,0,.109],.034,t,.027)}function Au(e){xm(e),[19.16,19.04,18.975,19.04,19.16].forEach((n,s)=>Mm(e.at(0,0,-28+s*2),n,s));for(const n of[-28,-22])Rm(e.at(19.84,.882,n)),e.block(19.84,n+.143,.725,.138,-.05,.939);T3.forEach((n,s)=>{const r=e.at(0,0,n);gm(r,s),ym(r.at(19.9,0,0)),qm(r,s),Sm(r,s)})}const{PI:go,cos:c0,sin:v0}=Math,Zn=3.45,Bc=12.68,Zs=20.7,Sa=-28.5,p1=-17.5,sa=Zs-Bc,tn=p1-Sa,yo=(Bc+Zs)/2,n1=(Sa+p1)/2,Pa=sa/2,er=1.08,F1=tn/4,u1=16768929,Xn=15985107,v1=14338992,ws=12817222,Rt=2708045,zo=4683115,Vo=8955795,Mo=2241587,rc=2366743,jn=5849132,Yt=9857085,be=13341776,Bt=15384952,Ce={rough:.179,metal:.73},Ae={rough:.294,metal:.72},J1={fx:148,size:.754,rough:.214},S3=[[14.5,6.62,-25.53],[18.88,6.62,-25.53],[14.5,6.62,-20.47],[18.88,6.62,-20.47]];function Ao(e,t,n,s,r,a,o,i,c,l){const f=i.length-1;e.patch(t,n,c,f,(h,d)=>{const[m,p]=i[Math.round(f*d)],u=a+h*(o-a);return[s+m*v0(u),r+m*c0(u),p,m*u,m+p]},l)}function Im(e){const t=e.at(yo,Zn,n1,0,-z);t.box("granite",11708049,0,0,-.072,sa,tn,.14);const n=[16050642,15656139,16183003,15721418,15984590],s=sa/8,r=tn/11;for(let h=0;h<8;h++)for(let d=0;d<11;d++)t.at((h-3.5)*s,(d-5)*r,0,0,0,h%2*go).plane("granite",n[(h*3+d*7)%5],0,0,0,s-.0032,r-.0032,{rough:.181+d%3*.007,size:1.21,ox:.39*d,oy:-.92*h});function a(h,d,m,p,u,b){function v(x,y){const k=Pa-y,L=tn*.5-y,M=.816-.586*y;return[[k-M,L],[k,L-M],[k,M-L],[k-M,-L],[M-k,-L],[-k,M-L],[-k,L-M],[M-k,L]][x%8]}t.patch(h,d,8,1,(x,y)=>{const[k,L]=v(Math.round(x*8),y?m:p);return[k,L,u,k,L]},b)}a("metal",be,.267,.284,.001,Ae),a("granite",Mo,.328,.354,.001),a("tile",Rt,.354,.565,.001,J1),a("metal",Bt,.396,.407,.002,Ce),a("metal",Bt,.512,.523,.002,Ce),a("granite",Mo,.565,.591,.001),a("metal",be,.634,.65,.001,Ae);for(let h=0;h<2;h++)for(const d of g){const m=t.at(0,0,0,0,0,h*z+(d<0?go:0)),p=h?14:9,u=(h?tn:sa)-2.06,b=(h?Pa:tn*.5)-.46;for(let v=0;v<p;v++){const x=u*((v+.5)/p-.5);m.patch("granite",v%2?v1:Vo,1,1,(y,k)=>[x+.157*(y+k-1),b+.044*(k-y),.0025,y*.16,k*.044]);for(const y of g)m.plane("metal",be,x+y*.222,b,.0023,.015,.101,Ce)}}const o=e.at(16.63,Zn,-24.07,0,-z),i=32,c=q/i,l=e.compact?96:192;function f(h,d,m,p,u,b){Ao(o,h,d,0,0,0,q,[[m,u],[p,u]],l,b)}f("tile",Rt,1.995,2.296,.001,J1),f("granite",Mo,1.954,1.995,.001),f("granite",Mo,2.296,2.337,.001),f("metal",be,1.925,1.939,.0015,Ae),f("metal",Bt,2.022,2.036,.002,Ce),f("metal",Bt,2.255,2.269,.002,Ce),f("metal",be,2.353,2.367,.0015,Ae),f("metal",be,1.271,1.284,.0015,Ae),f("granite",zo,1.244,1.263,.0015);for(let h=0;h<i;h++){const d=c*h;for(const m of g)o.patch("tile",m<0?Vo:14208162,e.compact?3:6,1,(p,u)=>{const b=d+c*((m>0?p:p-1)*.461),v=m>0?p:1-p,y=2.053+.068*v+u*(.185-.181*v*v-.068*v*(1-v));return[y*v0(b),y*c0(b),.0027,2.14*b,y]},J1);if(Ao(o,"metal",Bt,0,0,d-.0032,d+.0032,[[2.057,.0034],[2.236,.0034]],1,Ce),h%4===0){const m=o.at(0,0,0,0,0,-d);for(const p of g)m.patch("granite",p<0?Rt:ws,1,1,(u,b)=>{const v=(u-.5)*(.132-.129*b)+p*(.067-.0645*b);return[v,1.296+.616*b,.0018,v,b*.616]})}}}function Wl(e,t){const s=-t*.7110000000000001,r=4.036-.646,a=t===1?0:-z,o=e.compact?7:14,i=c=>(.646+.1)/Math.max(c0(c),Math.abs(v0(c)));e.patch("metal",jn,o,1,(c,l)=>{const f=a+c*z,h=.646+.033+l*(i(f)-.646-.033);return[s+v0(f)*h,r+c0(f)*h,.063,v0(f)*h,c0(f)*h]},Ae),Ao(e,"metal",Yt,s,r,a,a+z,[[.646-.027,.001],[.646-.027,.078],[.646-.01,.119],[.646+.024,.119],[.646+.043,.093],[.646+.055,.058]],o,Ae),Ao(e,"metal",Bt,s,r,a,a+z,[[.646-.019,.108],[.646-.009,.132],[.646+.005,.134],[.646+.016,.113]],o,Ce);for(let c=0;c<7;c++){const l=a+z*(.112+c*.111);e.patch("enamel",[zo,Vo,Rt,Xn,Rt,Vo,zo][c],2,2,(f,h)=>{const d=l+z*.099*f,m=1-Math.abs(2*f-1),p=.646+.058+h*(i(d)-.646-.099+.011*m);return[s+v0(d)*p,r+c0(d)*p,.073+.032*m+.012*h,f*.095,p]})}}function jm(e){e.box("rubber",rc,0,2.195,.028,.146,3.66,.053),e.box("metal",jn,0,2.19,.059,.111,3.676,.112,0,Ae);const t=[[-.059,.092],[-.059,.126],[-.041,.146],[-.027,.146],[-.018,.133],[.018,.133],[.027,.146],[.041,.146],[.059,.126],[.059,.092]];e.patch("metal",Yt,t.length-1,1,(n,s)=>{const[r,a]=t[Math.round(n*(t.length-1))];return[r,.401+3.591*s,a,r+a,s*3.591]},Ae),e.box("metal",Bt,0,2.185,.136,.011,3.534,.014,0,Ce);for(const n of g)e.plane("metal",be,n*.034,2.19,.147,.013,3.524,Ce),e.compact||e.rod("metal",be,[n*.057,.43,.108],[n*.057,3.416,.108],.008,7,.008,Ce);for(const[n,s,r,a,o]of[[.478,.121,.176,.168,jn],[.551,.022,.152,.174,be],[.587,.047,.134,.153,Yt],[.617,.009,.13,.16,Bt],[3.317,.021,.151,.161,be],[3.375,.09,.169,.164,jn],[3.438,.04,.172,.171,be],[3.508,.084,.122,.155,Yt]])e.box("metal",o,0,n,a/2+.004,r,s,a,0,Ae);for(const n of[.48,1.42,2.43,3.375]){const s=n<.61?.173:n>3?.169:.152;n>.61&&n<3&&e.box("metal",Yt,0,n,s-.006,.086,.084,.012,0,Ae);for(const r of g){if(e.compact&&n>2)continue;const a=r*.026;e.rod("metal",be,[a,n,s-.002],[a,n,s+.006],.008,e.compact?5:8,.0063,Ce),e.compact||e.at(a,n,s+.0063,0,0,r*n).plane("rubber",rc,0,0,0,.002,.009)}}}function Yl(e,t=!1){const n=e.compact?7:12;e.lathe("metal",Yt,0,0,.261,[[.049,.39],[.049,.426],[.041,.434],[.024,.451],[.018,.476],[.014,.803],[.021,.817],[.021,.852],[.028,.866],[.028,.889]],n,Ae);for(const s of[.44,.823]){const r=s<.7?.039:.023;e.rod("metal",Bt,[0,s-.004,.261],[0,s+.006,.261],r,n,r,Ce)}if(!e.compact){t||e.at(0,.888,.261,0,0,-z).lathe("metal",Yt,0,0,0,[[.027,-.041],[.034,-.035],[.034,-.023],[.031,-.018],[.031,.018],[.034,.023],[.034,.035],[.027,.041]],14,Ae);for(const s of g)e.rod("metal",be,[s*.042,.422,.261],[s*.042,.434,.261],.005,6,.004,Ce),e.rod("metal",be,[0,.697,.261],[s*.105,.873,.261],.008,7,.008,Ce),e.rod("metal",Yt,[s*.105,.863,.261],[s*.105,.904,.261],.015,7,.015,Ae)}}function Kl(e,t,n,s){const r=t/2;function a(l){return[-r+(s<0?l:0),r-(s>0?l:0)]}function o(l,f,h,d){const m=h.length-1;e.patch(l,f,1,m,(p,u)=>{const[b,v]=h[Math.round(u*m)];return[a(v)[p],b,v,p*t,b-v]},d)}e.block(0,.157,t,.314,-.07,H-Zn),e.plane("window",15988725,0,2.213,0,t,3.714,{alpha:.053}),o("granite",Rt,[[-.04,.203],[.065,.203],[.076,.182],[.246,.182],[.274,.203],[.322,.203]]),o("metal",Yt,[[.017,.202],[.023,.214],[.059,.214],[.066,.202]],Ae),o("metal",Bt,[[.273,.198],[.277,.212],[.29,.212],[.296,.203]],Ce),o("granite",Xn,[[.306,.194],[.313,.292],[.329,.31],[.385,.31],[.41,.282],[.41,0]],{rough:.165}),o("metal",be,[[.34,.308],[.345,.314],[.357,.314],[.363,.308]],Ce),o("metal",jn,[[.4,.07],[.444,.07],[.467,.041],[.467,0]],Ae);const i=e.compact?8:16;for(const[l,f,h]of[[.888,.029,be],[.784,.009,Yt]]){const d=[];for(let m=0;m<=i;m++)d.push([l+f*v0(m*q/i),.261+f*c0(m*q/i)]);o("metal",h,d,Ce)}o("metal",jn,[[4.011,0],[4.011,.084],[4.036,.117],[4.143,.117],[4.178,.183]],Ae),o("metal",Bt,[[4.018,.088],[4.026,.128],[4.038,.131],[4.052,.094]],Ce),o("metal",be,[[4.106,.107],[4.119,.153],[4.147,.153],[4.15,.103]],Ae);for(const l of g)l!==s&&(e.box("metal",jn,l*(r-.034),2.232,.053,.068,3.68,.105,0,Ae),e.box("metal",be,l*(r-.029),2.232,.107,.018,3.666,.026,0,Ce));const c=Array.from({length:n+1},(l,f)=>t*(f/n-.5)+(f===0?.092:f===n?-.092:0));for(const[l,f]of c.entries()){const h=e.at(f);jm(h),l>0&&Wl(h,1),l<n&&Wl(h,-1);const d=l===n&&s>0,m=d?r-.261:l===0?.154-r:l===n?r-.154:f;if(l===0&&s<0||Yl(e.at(m),d),l===n)continue;const p=c[l+1]-f,u=e.at(f+p*.5);Yl(u);const b=p-.396;u.box("metal",jn,0,.171,.187,b,.153,.019,0,Ae),u.plane("rubber",rc,0,.168,.198,b-.056,.116);for(let v=-2;v<=2;v++)u.at(0,.17+v*.022,.201,0,-.32).box("metal",v===2?be:Yt,0,0,0,b-.061,.009,.022,0,Ae);for(const v of g)u.box("metal",be,v*(b/2-.018),.17,.203,.015,.143,.024,0,Ae),u.box("metal",jn,v*b*.191,.17,.206,.012,.139,.016)}}function P3(e,t,n){const s=[Xn,Vo,zo,Rt,Vo,ws],r=.238;for(let i=-5;i<=5;i++){const c=i*r,l=Math.abs(i),f=1-l*.064;if(e.patch(n?"lamp":"enamel",s[l],2,3,(h,d)=>{const m=1-Math.abs(2*h-1),p=c+r*.93*(h-.5),u=t*(.094+d*(f-.094+.063*m*d**4));return[u*v0(p),u*c0(p),.014+.043*m+.017*d,h*.159,d*.96]},n?{glow:l===0?.94:.63}:{rough:.206}),!e.compact||!n){const h=c+r*.5;e.rod("metal",Bt,[.092*t*v0(h),.092*t*c0(h),.033],[t*f*v0(h),t*f*c0(h),.034],.012,6,.006,Ce)}}const a=.101*t,o=e.compact?10:18;Ao(e,"metal",be,0,0,-z,z,[[a,.027],[a,.081],[a+.037,.081],[a+.047,.02]],o,Ce),n||e.rod("metal",u1,[0,0,.009],[0,0,.073],a,o,a,Ae)}function O1(e,t,n){function s(r,a,o,i){const c=o.length-1;e.patch(r,a,1,c,(l,f)=>{const[h,d]=o[Math.round(f*c)];return[(l-.5)*(t-2*d),h,d,l*t,h-d]},i)}n&&(s("enamel",Xn,[[3.826,0],[3.848,.072],[3.934,.072],[3.987,.097],[4.04,.102],[4.116,.148],[4.171,.171]]),s("metal",be,[[3.88,.068],[3.892,.081],[3.91,.081],[3.918,.068]],Ce),s("enamel",Rt,[[3.98,.091],[3.987,.13],[4.052,.13],[4.09,.11]])),s("enamel",Rt,[[4.134,.104],[4.143,.184],[4.175,.203],[4.226,.212],[4.246,.196],[4.319,.136],[4.319,0]]),s("metal",Bt,[[4.146,.17],[4.156,.205],[4.168,.213],[4.176,.197]],Ce),s("lamp",u1,[[4.227,.218],[4.244,.228],[4.274,.228],[4.286,.206]],{glow:1.1}),s("enamel",v1,[[4.279,.209],[4.285,.277],[4.306,.295],[4.336,.295],[4.357,.26],[4.357,0]]),s("metal",Yt,[[4.293,.269],[4.303,.31],[4.322,.31],[4.334,.29]],Ae)}function Am(e){const t=e.compact?16:32,n=e.compact?7:9,s=[Xn,16117724,15786956,15261386];for(let a=0;a<4;a++){const o=e.at(yo,H,Sa+a*F1);for(let i=0;i<n;i++){const c=s[(i+3*a)%4];o.patch("enamel",c,t,e.compact?3:6,(l,f)=>{const h=(l-.5)*go,d=(i+f)/n*F1,m=.032*(1-c0(q*f));return[(Pa-m)*v0(h),(er-m)*c0(h),d,9*l,d]},{rough:.225})}}for(let a=0;a<=4;a++){let i=function(c,l,f,h){const d=f.length-1;e.patch(c,l,t,d,(m,p)=>{const u=(m-.5)*go,[b,v]=f[Math.round(d*p)];return[yo+(Pa-v)*v0(u),H+(er-v)*c0(u),o+b,9*m,b+v]},h)};const o=Sa+a*F1+(a===0?.101:a===4?-.101:0);if(i("enamel",Rt,[[-.094,0],[-.094,.09],[-.073,.124],[.073,.124],[.094,.09],[.094,0]]),i("metal",be,[[-.04,.119],[-.029,.145],[.029,.145],[.04,.119]],Ce),!e.compact)for(const c of g){const l=.071*c;i("metal",Bt,[[l-.009,.112],[l,.133],[l+.009,.112]],Ce)}}for(const a of g){const o=e.at(yo,H,a<0?Sa:p1,a<0?0:go);o.patch("enamel",14075812,t,1,(i,c)=>{const l=(i-.5)*go;return[Pa*v0(l),c*(er*c0(l)+.027)-.017,0,i*sa,c*er]});for(let i=-9;i<=9;i++){const c=i*.145,l=(Pa-.069)*v0(c),f=(er-.014)*c0(c);o.patch("metal",i%2?Yt:be,1,1,(h,d)=>[(l+(h-.5)*.046)*(.43+.57*d),.061+d*(f-.061),.012,h*.046,d],Ae)}}const r=e.at(yo,8.643,n1,0,z);r.box("enamel",Mo,0,0,-.054,1.372,tn,.107);for(const a of g)r.box("metal",be,.669*a,0,.012,.044,tn,.042,0,Ae),r.box("enamel",Vo,.603*a,0,.003,.076,tn,.016),r.box("metal",Bt,.557*a,0,.012,.015,tn,.014,0,Ce);for(let a=0;a<4;a++){const o=r.at(0,(a-1.5)*F1);o.rod("lamp",u1,[0,0,.009],[0,0,.073],.084,e.compact?10:18,.084,{glow:1.57});for(const i of g)P3(o.at(0,0,0,0,0,i<0?go:0),.824,!0),o.box("metal",Yt,0,i*1.315,.017,1.334,.072,.034,0,Ae),o.box("lamp",u1,0,i*1.208,.017,1.074,.034,.017,0,{glow:.78})}O1(e.at(yo,Zn,Sa),sa,!1),O1(e.at(Zs,Zn,n1,-z),tn,!1),O1(e.at(yo,Zn,p1,go),sa,!0),O1(e.at(Bc,Zn,n1,z),tn,!0)}function Cm(e,t,n,s){const r=e.at(t,n,s),a=e.compact?12:24,o=H+er*Math.sqrt(1-((t-yo)/Pa)**2)-n;r.rod("metal",Yt,[0,.111,0],[0,o,0],.012,a,.012,Ae),r.lathe("metal",jn,0,o,0,[[.018,-.186],[.041,-.157],[.053,-.109],[.087,-.086],[.12,-.079],[.126,.008]],a,Ae),r.rod("metal",Bt,[0,o-.086,0],[0,o-.077,0],.123,a,.123,Ce),r.lathe("metal",be,0,0,0,[[.088,.068],[.088,.084],[.068,.093],[.062,.117],[.037,.127],[.026,.164],[.024,.205],[.012,.218]],a,Ce),r.lathe("lamp",u1,0,0,0,[[.014,-.112],[.057,-.096],[.058,-.083],[.081,-.081],[.09,-.069],[.091,-.049],[.107,-.046],[.116,-.029],[.116,.036],[.11,.05],[.09,.058],[.088,.071]],a,{glow:5.8}),r.rod("metal",be,[0,-.117,0],[0,-.105,0],.01,a,.032,Ce);for(const[i,c,l]of[[.059,.065,.092],[-.037,-.032,.116]])r.rod("metal",Yt,[0,i,0],[0,c,0],l,a,l,Ae);for(let i=0;i<(e.compact?4:8);i++){const c=r.at(0,0,0,i*q/(e.compact?4:8));c.rod("metal",be,[0,.071,.087],[0,.037,.118],.0035,6,.0035,Ce),c.rod("metal",be,[0,.037,.118],[0,-.035,.118],.0035,6,.0035,Ce),e.compact||c.rod("metal",be,[0,-.035,.118],[0,-.081,.078],.0035,6,.0035,Ce)}}function Dm(e,t,n){const s=-t;function r(o,i,c){const l=c.length-1;e.patch("enamel",o,l,e.compact?1:2,(f,h)=>{const d=Math.round(l*f),[m,p,u]=c[d],b=c[Math.max(0,d-1)],v=c[Math.min(l,d+1)],x=s*(v[0]-b[0]),y=v[1]-b[1],k=u*(h-.5)/Math.hypot(x,y);return[s*m-k*y,p+k*x,.061+(i-.06)*.147+(h===.5?Math.min(2e-4,u*.012):0),f,h*u]},{rough:.26})}const a=n===0;if(a){const o=e.compact?14:28;e.rod("metal",ws,[-s*.044,2.691,.057],[-s*.044,2.691,.0616],.207,o,.207,Ae),Ao(e,"metal",be,-s*.044,2.691,0,q,[[.228,.0614],[.236,.0614]],o,Ce),r(Rt,.074,[[-.108,2.103,.022],[-.077,1.78,.014],[-.162,1.426,.01]]),r(Rt,.075,[[.033,2.026,.024],[.062,1.771,.017],[.053,1.405,.009]]),r(zo,.076,[[-.303,1.871,.004],[-.128,2.056,.194],[.046,2.115,.268],[.154,2.19,.124],[.167,2.259,.004]]),r(zo,.077,[[.182,2.201,.017],[.176,2.271,.111],[.138,2.345,.1],[-.003,2.436,.081],[-.111,2.531,.072],[-.141,2.616,.067],[-.125,2.696,.062],[-.061,2.747,.078],[.01,2.761,.005]]),r(Xn,.082,[[-.282,1.907,.004],[-.121,2.061,.162],[.042,2.115,.237],[.15,2.198,.125],[.175,2.271,.087],[.138,2.345,.077],[-.003,2.436,.06],[-.111,2.531,.053],[-.141,2.616,.047],[-.125,2.696,.042],[-.06,2.746,.063],[.001,2.749,.079],[.064,2.74,.009]]),r(Rt,.089,[[-.21,2.669,.003],[-.083,2.761,.029],[.001,2.784,.026],[.048,2.761,.006]]),r(Yt,.091,[[.013,2.739,.034],[.285,2.673,.002]]),e.rod("metal",Mo,[0,2.754,.064],[0,2.754,.068],.011,8);for(let i=0;i<5;i++){const c=i*.029;r(i%2?v1:15392449,.098+.002*i,[[-.276+.014*i,1.89+c,.003],[-.122,2.024+c,.031],[.044,2.074+c*.79,.043],[.109,2.157+c*.33,.004]])}}else for(let o=0;o<2;o++){const i=n*(o?.092:-.065),c=2.84+o*.218-n*.065;r(o?zo:Rt,.066,[[i-.17,c+.063,.003],[i-.06,c+.018,.026],[i,c-.036,.031],[i+.056,c+.048,.027],[i+.162,c+.126,.002]])}for(let o=0;o<6;o++){const i=(o-2.5)*.104,c=1.21+.04*(o%3),l=a?1.565+.33*(o%2):2.523-.421*c0(o*2.43+n),f=i+.041*v0(4*o);r(o%3===0?Rt:zo,.107+o*.002,[[i,c,.024],[.975*i,(l+c)*.5,.027],[f,l,.004]]);const h=(o%2?1:-1)*(.135+.052*c0(o*.82-n)),d=(l-c)*(.55+.12*v0(3*o+n));if(r(o%2?Vo:7901828,.122+o*.005,[[i,c,.003],[i-h*.19,c+d*.47,.045],[i-h*.502,c+.815*d,.031],[i-h,c+d,.002]]),!e.compact){const m=.104*c0(2.415*o-n);r(11975572,.124+o*.005,[[i,c,.004],[i+.008,c+.63*d,.041],[i+m*.32,c+.95*d,.03],[i+.64*m,c+1.19*d,.021],[i+m,c+1.34*d,.002]])}!a&&o%2===0&&r(ws,.078,[[f,l-.103,.014],[f,l,.04],[f+.009,l+.074,.018]])}for(let o=0;o<4;o++){const i=1.178+.079*o,c=.094*v0(o+n);r(o%2?zo:Rt,.159+o*.001,[[c-.224,i,.004],[c,i+.017,.02],[c+.224,i,.004]])}}function $m(e){for(const s of g){const r=e.at(s*1.239);r.block(0,.099,.374,.198,-.04,2.82),r.box("granite",Rt,s*.004,1.369,.058,.364,2.738,.115),r.box("metal",jn,-s*.159,1.308,.071,.054,2.616,.132,0,Ae),r.box("metal",Bt,-s*.176,1.308,.136,.015,2.616,.018,0,Ce),r.box("enamel",v1,0,1.474,.119,.237,2.316,.036);for(let c=-3;c<=3;c++){const l=.032*c;r.rod("enamel",Xn,[l,.344,.135],[l,2.57,.135],.0151,e.compact?6:12)}for(const[c,l,f,h,d,m]of[[.121,.366,.195,.242,"granite",Mo],[.253,.365,.199,.025,"metal",be],[.293,.324,.172,.059,"granite",Rt],[.338,.292,.179,.036,"metal",Bt],[.376,.274,.161,.041,"enamel",Xn],[2.466,.253,.151,.021,"metal",be],[2.513,.263,.164,.048,"enamel",Rt],[2.572,.313,.183,.074,"metal",Yt],[2.618,.371,.193,.023,"metal",Bt]])r.box(d,m,0,c,f/2+.001,l,h,f,e.compact?0:.004);const a=s<0?3.97:4.05,o=a-1.43,i=e.at(s*(1.43+o/2));i.box("granite",Mo,0,.083,.046,o,.166,.09),i.box("metal",be,0,.171,.048,o,.019,.093),i.box("tile",Rt,0,.544,.027,o,.716,.052,0,J1),i.box("granite",Xn,0,.937,.049,o,.074,.096,0,{rough:.168}),i.box("metal",be,0,.986,.042,o,.019,.081),i.box("enamel",v1,0,2.399,.016,o,2.818,.029);for(let c=0;c<3;c++){const l=o/3,f=i.at((c-1)*l);f.box("enamel",Vo,0,2.296,.032,l-.094,2.412,.029,0,{rough:.263}),Dm(f,s,c-1),f.box("enamel",14606537,0,2.296,.045,l-.152,2.336,.029,0,{rough:.302});for(const h of g)f.plane("metal",be,h*(l/2-.062),2.296,.049,.013,2.39,Ae),f.plane("metal",be,0,2.296+h*1.191,.049,l-.131,.013,Ae)}i.box("enamel",Rt,0,3.697,.035,o,.268,.069);for(const c of[3.572,3.799])i.box("metal",be,0,c,.051,o,.019,.053,0,Ae)}e.box("enamel",Rt,0,3.22,.045,2.868,1.217,.089);for(const[s,r,a,o,i,c]of[[2.626,.047,2.893,.21,"metal",be],[2.693,.096,2.921,.198,"granite",Xn],[2.752,.023,2.798,.18,"metal",Yt],[2.787,.045,2.697,.17,"metal",Bt]])e.box(i,c,0,s,o/2+.001,a,r,o,e.compact?0:.005);const t=e.at(0,2.808,.104),n=e.compact?18:36;Ao(t,"granite",Mo,0,0,-z,z,[[.052,0],[.973,0]],n),Ao(t,"metal",be,0,0,-z,z,[[.94,0],[.947,.065],[.97,.076],[.993,.067],[1,.003]],n,Ce),Ao(t,"metal",Bt,0,0,-z,z,[[.88,0],[.891,.024],[.902,.001]],n,Ce),P3(t,.821,!1);for(const s of g)for(let r=0;r<4;r++){const a=.121+r*.169,o=Math.sqrt(1-a*a),i=1.385-.05*r-o;t.box("metal",r%2?be:Yt,s*(o+i/2),a,.012,i,.052,.039,0,Ae)}}function Cu(e){const t=e.zone("orangery");Im(t),Kl(t.at(yo,Zn,Sa),sa,3,1),Kl(t.at(Zs,Zn,n1,-z),tn,4,-1),Am(t),$m(t.at(16.73,Zn,p1,go));for(const n of S3)Cm(t,...n)}const{sin:pe,cos:Ue,PI:Kt,atan2:Fm,hypot:R3}=Math,I3=3.45,sc=4.29,j3=16.93,A3=-13,n0=9196336,Qe=3679257,to=12022853,No=8994347,Q=13934165,Te=15318904,ye=11433795,o0=7557169,x0=2181445,zs=3368281,Om=1322030,ks=1516843,co=14729877,hr=16772041,Jt=15390904,G0={fx:122},ic=14.27,Bm=19.15,qs=.93,C3=ic+.46*qs,D3=1.99+.19*qs,_m=[[19.49,4.97,-9.24],[13.32,4.87,-13.66],[20.03,5.36,-13.3],[C3,I3+D3,-17.04]];function Vm(e){const t=h0(3481),n=14,s=44,r=7.28/n,a=8.08/s,o=[10709566,9589032,10773819,9853746,11694661,9853489],i=e.at(16.69,0,-12.91);i.box("granite",x0,0,-.092,0,8.02,.18,8.82,0,{rough:.192});for(let f=0;f<n;f++)for(let h=-1;h<s;h++){const d=f%2?-1:1;i.patch("varnish",o[Math.floor(t()*o.length)],1,1,(m,p)=>{const u=d>0?m:1-m,b=(f+m-n*.5)*r+.0016*(.5-m),v=(h+1-p+u-s*.5)*a+.0022*(p-.5);return[b,0,v,m*r,(p-.5)*a]},{...G0,ox:t(),oy:t(),size:.932,rough:.27+t()*.094})}for(const f of g){i.box("varnish",Qe,0,-.008,f*4.222,7.28,.018,.364,0,G0);for(const h of[0,.065,.287])i.box("metal",h?ye:Te,f*(3.64+h),0,0,.014,.004,8.08+2*h),i.box("metal",h?ye:Te,0,0,f*(4.04+h),7.28+2*h,.004,.014)}const c=e.at(j3,0,A3),l=e.compact?48:128;c.rod("granite",Om,[0,0,0],[0,.0015,0],1.4,l);for(const[f,h,d]of[[1.16,1.193,Te],[1.213,1.223,ye],[1.385,1.414,Q]])c.lathe("metal",d,0,0,0,[[h,.0026],[f,.0026]],l);for(let f=0;f<64;f++){const h=c.at(0,0,0,f*q/64),d=f%4===0,m=d?.128:f%2?.042:.076;if(h.box("metal",d?Te:ye,0,.00235,1.378-m/2,d?.016:.008,.0014,m),d)for(const p of g){const u=f%8===0?2.07:1.73;h.patch(p>0?"varnish":"metal",p>0?Qe:Q,1,1,(b,v)=>[p*(1-b)*(.138*(1-v)+.001),.0023,1.41+(u-1.41)*v,.13*b,.61*v]),h.patch("granite",p>0?Jt:zs,1,1,(b,v)=>[p*b*(.146*(1-v)+.001),.0026,.707+.45*v,.16*b,.43*v])}}}function Nm(e){const t=e.at(j3,sc,A3),n=e.compact?48:160,s=[[3.77,4.5],[3.77,-4.32],[-4.25,-4.32],[-4.25,4.5]];for(let o=0;o<4;o++){const[i,c]=s[o],[l,f]=s[(o+1)%4];t.patch("plaster",Jt,n/4,1,(h,d)=>{const m=i+h*(l-i),p=c+h*(f-c),u=d?1:3.06/R3(m,p);return[u*m,-.331,u*p,u*m,u*p]})}t.patch("window",14148861,n,1,(o,i)=>[1.978*pe(q*o)*i,0,1.978*Ue(q*o)*i]),t.lathe("metal",o0,0,0,0,[[1.98,.004],[1.939,-.024],[1.939,-.131],[1.971,-.167],[2.109,-.167],[2.126,-.136],[2.186,-.136],[2.211,-.104]],n),t.lathe("metal",Te,0,0,0,[[1.943,-.107],[1.914,-.12],[1.914,-.154],[1.94,-.18],[1.976,-.18],[1.981,-.166]],n),t.lathe("enamel",x0,0,0,0,[[2.19,-.106],[2.308,-.165],[2.424,-.165],[2.54,-.227],[2.69,-.299],[2.845,-.349],[3.08,-.378],[3.124,-.33]],n),t.lathe("metal",ye,0,0,0,[[2.928,-.36],[2.946,-.386],[3.04,-.386],[3.064,-.371],[3.09,-.37]],n),t.lathe("lamp",16767634,0,0,0,[[2.103,-.158],[2.164,-.158]],n,{glow:.76});const r=e.compact?64:96,a=e.compact?3:6;t.patch("enamel",Jt,r*a,e.compact?3:6,(o,i)=>{const c=o*q+.035*i,l=2.201+.73*i,f=-.137-.229*Math.sqrt(i)+.023*Ue(r*q*o);return[l*pe(c),f,l*Ue(c),15*o,i*.79]},{rough:.33}),t.lathe("metal",o0,0,0,0,[[1.35,-.018],[1.35,-.059],[1.386,-.059],[1.386,-.018]],n);for(let o=0;o<48;o++){const i=t.at(0,0,0,o*q/48);o%4===0?(i.box("metal",ye,0,-.037,1.66,.033,.053,.61),i.box("metal",Te,0,-.065,1.66,.009,.008,.627),i.box("metal",ye,0,-.138,2.04,.092,.083,.171),i.box("metal",Q,0,-.183,2.02,.036,.01,.084)):i.box("metal",Q,0,-.025,1.882,.013,.028,.12),(!e.compact||o%2===0)&&(i.rod("metal",Te,[0,-.191,2.039],[0,-.166,2.039],.018,6),i.rod("metal",ye,[0,-.391,2.99],[0,-.383,2.99],.012,6))}}function Mi(e,t){for(const[s,r,a,o,i]of[[3.177,.17,.067,"varnish",Qe],[3.223,.192,.023,"metal",Q],[3.441,.132,.42,"varnish",n0],[3.657,.179,.034,"metal",ye],[3.731,.224,.122,"enamel",x0],[3.812,.267,.049,"metal",Q],[3.897,.362,.123,"enamel",Jt]])e.box(o,i,0,s,r*.5,t,a,r,0,G0);const n=Math.ceil(t/.104);e.patch("varnish",to,n*(e.compact?3:5),1,(s,r)=>{const a=.145+.011*Ue(q*s*n);return[t*(s-.5),3.253+r*.38,a,t*s,.38*r]})}function Em(e){const t=e.at(20.7,0,-12.91,-z),n=e.at(16.69,0,-8.5,Kt),s=e.at(16.69,0,-17.32);for(const[a,o]of[[t,8.82],[n,8.02]])a.box("varnish",n0,0,2,-.095,o,4,.19),a.block(0,-.095,o,.19,-.2,4.31),Mi(a,o);Mi(e.at(12.68,0,-12.91,z),8.82),Mi(s,8.02);for(const[a,o]of[[12.68,15.68],[17.78,20.7]]){const i=e.at((a+o)*.5,0,-17.32),c=a<16?-1:1;i.box("varnish",n0,c*.004,sc/2,-.09,o-a-.008,sc,.18),i.block(0,-.09,o-a,.18,-.2,4.31),i.box("varnish",Qe,c*.022,.126,.041,o-a-.044,.252,.082),i.box("metal",Q,c*.022,.262,.048,o-a-.044,.026,.103),i.box("enamel",x0,0,1.979,.012,o-a-.212,2.179,.036);for(const l of g)i.box("varnish",to,l*((o-a)/2-.124),1.732,.041,.143,2.87,.081),i.box("metal",Q,l*((o-a)/2-.124),1.732,.086,.014,2.87,.012);i.box("varnish",Qe,c*.022,.853,.034,o-a-.044,.115,.108,0,G0),i.box("metal",ye,c*.022,.917,.067,o-a-.044,.017,.054)}const r=e.at(16.73,0,-17.32);r.box("varnish",Qe,0,3.445,-.09,2.116,1.69,.18),r.box("granite",x0,0,-.062,-.09,2.1,.124,.18);for(const a of g){r.box("metal",Q,0,.001,-.09+a*.059,2.095,.002,.012);const o=r.at(a*1.05);for(const[i,c,l,f,h]of[[.018,.036,.11,"metal",Q],[.112,.153,.143,"varnish",Qe],[.215,.053,.096,"metal",ye],[.281,.076,.069,"varnish",to]])o.box(f,h,a*i,1.4,l/2,c,2.8,l);for(let i=-1;i<=1;i++)o.rod("metal",o0,[a*.114+.039*i,.14,.14],[a*.114+.039*i,2.723,.14],.016,e.compact?6:10);o.box("metal",Te,a*.004,1.3,-.09,.008,2.6,.18),o.box("varnish",Qe,a*.185,.147,.091,.371,.294,.183)}for(const[a,o,i,c,l,f]of[[2.621,2.6,.042,.15,"metal",Q],[2.717,2.79,.161,.16,"varnish",Qe],[2.847,2.48,.095,.117,"metal",o0],[2.956,2.127,.133,.093,"varnish",to],[3.046,1.862,.036,.096,"metal",Q]])r.box(l,f,0,a,c/2,o,i,c,0,G0)}const rr=[10373424,6435878,2312011,11762502,7483434,4283206,8668982,11965801,2638937];function Um(e,t,n,s,r){const a=r%5===1?Te:Q,o=r%3===1,i=(h,d,m)=>{const p=5*h,u=Math.min(4,Math.floor(p)),b=t(u/5,n*d),v=t((u+1)/5,n*d);return[(h-.5)*s,d*n,b[2]+(v[2]-b[2])*(p-u)+m,h*s,d*n]},c=(h,d,m,p,u,b,v,x)=>e.patch(h,d,m,1,(y,k)=>i(p+(u-p)*y,k?v:b,x)),l=[Qe,No,3165252,5584163][r%4];c("linen",l,5,0,1,.554,.715,73e-5);for(const h of[.567,.694])c("metal",a,5,0,1,h,h+.006,99e-5);const f=3+r%4;e.patch("metal",a,f*5,1,(h,d)=>{const m=q*h,p=.72+.28*Ue(f*m),u=d?.025:.127*p;return i(.5+u*pe(m),.629+s/n*u*Ue(m),.0013)});for(let h=0;h<1+r%4;h++){const d=.5+(h-.5*(r%4))*.092;c("metal",a,1,d-.016,d+.016,.666,.684,.00144)}if(o)for(const h of g){const d=h<0?.08:.92;for(const m of[.046,.952])e.patch("metal",o0,1,1,(p,u)=>i(d+h*(.08-.15*p)*(.055+.945*u),m+(m>.5?1:-1)*(.042-.044*u),.00147))}}function Li(e,t,n,s,r,a,o){const i=.016+a()*.008,c=!e.compact&&!o,l=c?5:2,f=a(),h=Math.floor(f*8371),d=(p,u,b=0)=>[(p-.5)*t,u,s-i*(2*p-1)**2+b,p*t,u],m=f>.77?3:rr.indexOf(r)%3;if(e.patch("linen",r,l,1,(p,u)=>{const[b,v,x]=d(p,u*n);return[b,v,x,p-4,u+2*m+8*(1+h%16)]},{rough:.52,size:0}),e.compact){e.at(0,n-.003,(s-i)/2,0,-z).plane("paper",co,0,0,0,t-.004,s-i);for(const p of g)e.at(p*(t-.004)*.5,n/2,(s-i)*.5,p*z).plane("linen",r,0,0,0,s-i,n)}else e.box("paper",[co,Jt,13610361,12621925][h%4],0,n/2,(s-i)*.5,t-.004,n-.006,s-i);if(c)for(const p of g)e.box("linen",r,p*(t-.002)*.5,n/2,(s-i)*.5,.002,n,s-i+.002);if(f<.73){const p=c?[.092,.14,.73,.88,.918]:[.146,.862];for(const u of p)e.patch("metal",f>.52?o0:Q,l,1,(b,v)=>d(b,n*u+.0032*v,9e-4))}if(c&&f<.58&&Um(e,d,n,t,h),c&&h%11===4){const p=.011*pe(13*h);e.patch("linen",h%2?9906721:x0,1,9,(u,b)=>{const v=Math.max(0,2*b-1),x=Math.min(1,2*b);return[p+.007*(u-.5)-.022*v*p/t,n-.002+.007*Math.sin(.73*Kt*x)-.063*v+.005*u*v,s-.073+.077*x+.004*pe(Kt*v),.007*u,.14*b]})}}function $3(e,t,n){const s=h0(5603+n);e.block(0,.252,t,.504,-.2,3.14),e.box("varnish",Qe,0,1.581,.042,t,3.162,.085),e.box("varnish",Qe,0,.417,.25,t,.835,.5),e.box("metal",Q,0,.143,.502,t,.017,.015),e.box("varnish",to,0,.836,.258,t,.06,.516,0,G0),e.box("metal",o0,0,.832,.52,t,.012,.012);for(const a of g){const o=e.at(a*(t*.5-.042));o.box("varnish",n0,0,1.616,.249,.083,3.111,.498),o.box("metal",Q,0,2.009,.502,.009,2.269,.009),o.box("varnish",Qe,0,3.077,.502,.081,.168,.042);const i=e.at(a*(t*.25-.019),.485,.497);i.box("varnish",n0,0,0,.016,t*.5-.063,.563,.034),i.box("varnish",to,0,0,.033,t*.5-.143,.472,.012),i.box("varnish",n0,0,0,.041,t*.5-.168,.447,.006);const c=-a*(t*.25-.094);i.rod("metal",o0,[c,0,.039],[c,0,.069],.021,8,.011),i.ball("metal",Te,c,0,.074,.019,.019,.016,7);for(let l=-1;l<=1;l++)i.box("varnish",Qe,0,.151+l*.024,.045,t*.25,.01,.004)}const r=t-.177;for(let a=0;a<5;a++){const o=e.at(0,.867+a*.454,.103);o.box("varnish",n0,0,.434,.165,t-.144,.038,.346,0,G0),o.box("metal",ye,0,.44,.341,t-.157,.009,.009);const i=a===3||a===0?4:0;let c=-r*.5+.009;if(i&&n%2===0){let l=0;for(let f=0;f<i;f++){const h=.047+s()*.042;Li(o.at(c+.274,l+h*.5,.032+.014*s(),0,0,z),h,.26+.015*s(),.265,rr[Math.floor(s()*rr.length)],s,a>2),l+=h+.002}c+=.33}for(;c<r/2-.062;){const l=.237+s()*.142,f=.035+s()*.043,h=.198+s()*.081,d=1+Math.floor(s()*5),m=rr[Math.floor(s()*rr.length)];for(let p=0;p<d&&!(c+f>r*.5-.004);p++)Li(o.at(c+f/2,0,.019+.019*s()),f,l+.006*s(),h,m,s,a>2),c+=f+.003;if(c+f>r*.5-.004)break;if(s()<.33&&c<r*.5-.25){const p=.15+s()*.261;Li(o.at(c+.037,.036*pe(p),.025,0,0,-p),.058,.279,h,m,s,a>2),c+=.112+.28*pe(p)}}}}function Gm(e){const t=e.at(20.7,0,-13.3,-z);for(const[s,r,a]of[[1,-4.014,-2.378],[2,-2.378,-.832],[3,.832,2.165],[4,2.165,3.462],[5,3.462,4.795]])$3(t.at((r+a)/2),a-r,s);const n=t.at(0,0,.03);n.block(0,.246,1.664,.492,-.2,3.18),n.box("enamel",x0,0,1.567,.048,1.661,3.134,.104),n.box("varnish",Qe,0,.43,.245,1.661,.86,.49),n.box("granite",x0,0,.876,.252,1.666,.059,.507),n.box("metal",ye,0,.858,.501,1.668,.027,.017),n.box("grate",o0,0,.462,.491,1.506,.594,.036);for(let s=-10;s<=10;s++){const r=s*.071;n.box("metal",ye,r,.46,.52,.017,.596,.022);const a=1.477+.565*Math.sqrt(1-(r/.754)**2);n.rod("varnish",s%2?n0:to,[r,.903,.178],[r,.903+a,.178],.033,e.compact?6:10)}for(const s of g)n.box("metal",Te,0,.46+s*.311,.52,1.536,.026,.021),n.box("varnish",n0,s*.791,1.986,.294,.076,2.169,.383);n.tube("metal",ye,[[0,2.781,.17],[0,2.736,.417],[0,2.655,.579],[0,2.502,.64],[0,2.167,.64]],.022,e.compact?9:18,8),F3(n.at(0,1.91,.64),.184),s5(n.at(0,.906,.357))}function F3(e,t){const n=e.compact?20:42;e.ball("lamp",16766103,0,0,0,t,t*1.16,t,n,{glow:5.3});for(const s of g)e.at(0,0,0,0,s>0?0:Kt).lathe("metal",ye,0,0,0,[[.553*t,.978*t],[.55*t,1.067*t],[.341*t,1.119*t],[.26*t,1.217*t],[.139*t,1.229*t],[.12*t,1.419*t],[0,1.419*t]],n);if(e.rod("metal",o0,[0,-.006,0],[0,.006,0],t+.004,n),!e.compact)for(let s=0;s<4;s++){const r=e.at(0,0,0,s*z+.41),a=Array.from({length:14},(o,i)=>{const c=(i/13-.5)*2.11;return[0,1.16*t*pe(c),t*Ue(c)+.003]});r.tube("metal",Q,a,.003,13,4)}}function Wm(e){const t=e.at(0,1.083,.043);t.box("velvet",x0,0,.484,-.015,5.82,3.118,.032);const n=(s,r,a)=>{const o=Kt*(s-.5);return[r*pe(o),r*Ue(o),a,r*pe(o),r*Ue(o)]};for(let s=0;s<32;s++){const r=s/32,a=(s+1)/32;t.patch("varnish",s%2?n0:to,2,1,(o,i)=>[...n(r+(a-r)*o,.286+i*1.578,.007).slice(0,3),o*(.03+i*.36)+.23*s,i*1.617],{size:1.69}),t.patch("metal",Q,1,1,(o,i)=>n(r+o*.0015,.289+i*1.574,.011)),!e.compact&&s%2===0&&t.patch("metal",ye,1,1,(o,i)=>n(r+(.5+(o-.5)*i)*.03125,1.68-i*.882,.012))}for(const[s,r,a,o]of[[.253,.104,.013,Te],[1.833,.051,.008,Q],[1.885,.046,.012,Qe],[1.921,.014,.016,ye],[1.956,.011,.013,o0]])t.patch(o===Qe?"varnish":"metal",o,e.compact?44:92,1,(i,c)=>n(i,s+r*c,a));t.rod("metal",Te,[0,0,-.001],[0,0,.037],.264,e.compact?24:56);for(const s of g){const r=e.at(s*2.637,0,0),a=(i,c)=>{const l=Math.exp(-((c-.416)**2)*23),f=(1.313-.805*l)*(i-.5)+s*l*.187,h=38*i+1.18*pe(6*i+2*c)-1.14*l+.29*s*c,d=.207+.096*Ue(h)+.021*pe(h*2+4.48*c)-.038*l+.036*pe(c*9.74);return[f,.054+3.048*c+.018*pe(32*i)*(1-c),d,1.641*i,3.11*c]};r.patch("linen",15517840,e.compact?22:61,e.compact?10:25,a);for(const i of[0,.966])r.at(0,0,.004).patch("linen",13212504,e.compact?22:61,1,(c,l)=>a(c,i+.034*l));const o=s*.187;if(r.tube("metal",ye,[[o-.289,1.369,.149],[o-.23,1.29,.307],[o+.028,1.225,.339],[o+.196,1.3,.311],[o+.291,1.368,.134]],.017,e.compact?14:28,e.compact?9:16),r.rod("linen",Q,[o,1.23,.339],[o,.973,.367],.009,e.compact?8:12),r.lathe("linen",Q,o,0,.367,[[.057,.822],[.032,.952],[.018,.959],[.032,.988],[.009,1.012]],e.compact?14:28),!e.compact)for(let i=0;i<10;i++){const c=(i-4.5)*.126;r.at(c,3.139,.217,z).torus("metal",Q,0,0,0,.06,.006,12,5)}r.rod("metal",o0,[-.705,3.18,.217],[.705,3.18,.217],.028,9)}}function Ym(e){const t=e.compact?22:56,n=(a,o,i)=>[(2.113-i*.132)*a,o,i+.194+.519*a*a],s=(a,o,i,c)=>{e.patch(a,o,t,i.length-1,(l,f)=>{const[h,d]=i[Math.round(f*(i.length-1))];return[...n(2*l-1,h,d),4.5*l,h-d]},c)};s("varnish",n0,[[.069,.103],[.069,.947],[.089,.96],[.146,.96],[.167,.924],[.263,.924],[.281,.898],[.282,.031],[1.165,.013],[1.193,.038],[1.196,.116],[1.164,.146],[.246,.179]],G0),s("metal",Te,[[.091,.962],[.117,.962]]),s("metal",Q,[[1.168,.145],[1.179,.142]]),s("velvet",2711636,[[.237,.297],[.241,.922],[.265,.972],[.348,.993],[.413,.984],[.453,.953],[.469,.867],[.466,.41],[.481,.286]],{rough:.71});for(const a of[.287,.424]){const o=Array.from({length:t+1},(i,c)=>n(c/t*2-1,a,a>.3?.982:.986));e.tube("linen",11834716,o,.005,t,5)}const r=28;e.patch("velvet",zs,(e.compact?3:7)*r,e.compact?4:10,(a,o)=>{const i=.021*(1-Ue(q*r*a)),c=.08*pe(o*Kt)**.65+.161*(1-o)+.014*Ue(2*Kt*o);return[...n(a*2-1,.431+.736*o,.138+c+i),4.4*a,.762*o]});for(const a of g){const o=e.at(2.066*a,0,.676,-.132*a);o.box("varnish",n0,0,.422,.452,.233,.717,1.051,.099,{segments:e.compact?1:3}),o.box("metal",o0,0,.78,.454,.235,.024,1.047,.009),o.box("velvet",zs,0,.823,.45,.238,.109,1.038,.05,{segments:e.compact?1:3}),o.box("varnish",n0,0,.988,.064,.219,.416,.26,.075);const i=e.at(a*1.493,.706,.903+(a>0?.056:0),.44*a,-.3,.196*a);if(i.box("velvet",a>0?11429183:15116890,0,0,0,.525,.505,.222,.106,{segments:e.compact?1:4}),i.ball("velvet",a>0?No:n0,0,0,.111,.027,.027,.01,8),!e.compact){const c=[];for(let l=0;l<4;l++){const f=l===0||l===3?.1565:-.1565,h=l<2?.1465:-.1465;for(let d=0;d<=7;d++){const m=(l+d/7)*z;c.push([f+.108*Ue(m),h+.108*pe(m),0])}for(let d=1;d<8;d++){const m=1-d/4;c.push(l%2?[f+Math.sign(f)*.108,h*m,0]:[f*m,h+Math.sign(h)*.108,0])}}i.tube("linen",Te,c,.0046,68,5,!0)}}for(let a=-2;a<=2;a++){const o=a*.4,i=.519*o*o;e.block(2.131*o,.688+i,.894,1.074,-.12,1.29),e.rod("metal",o0,[2.118*o,0,.975+i],[2.118*o,.073,.975+i],.055,e.compact?16:28,.076),e.rod("varnish",Qe,[2.113*o,0,.496+i],[2.113*o,.076,.496+i],.061,e.compact?16:28)}}function Km(e){const t=e.compact?14:24;e.block(0,0,.415,.415,-.15,1.86),e.lathe("metal",ye,0,0,0,[[.189,0],[.204,.017],[.187,.051],[.121,.059],[.056,.098],[.033,.148],[.021,.193],[.021,1.306],[.045,1.333],[.045,1.447]],t),e.ball("lamp",16764036,0,1.52,0,.093,.138,.093,t,{glow:7.8}),e.rod("metal",o0,[0,1.594,0],[0,1.847,0],.012,t),e.ball("metal",Te,0,1.847,0,.026,.032,.026,9);const n=e.compact?36:60,s=(r,a)=>{const o=r*q,i=.334-.111*a+.009*Ue(o*n);return[pe(o)*i,1.322+.418*a,Ue(o)*i,1.72*r,.42*a]};e.patch("lamp",16766366,n*2,1,s,{glow:1.65});for(const r of[0,1])if(e.at(0,1.322+.418*r,0,0,z).torus("metal",ye,0,0,0,r?.221:.334,.009,t*2,5),!r&&!e.compact)for(let a=0;a<n;a++){const o=a/n;e.rod("linen",co,s(o,0),s(o,1),.0017,4)}for(let r=0;r<3;r++)e.at(0,1.793,0,q*r/3).rod("metal",o0,[0,0,0],[0,-.053,.222],.004,6);e.rod("metal",Q,[0,1.449,0],[.071,1.431,.021],.008,6),e.rod("metal",Te,[.071,1.431,.021],[.071,1.079,.021],.002,6),e.ball("metal",Te,.071,1.081,.021,.016,.031,.016,8)}function Hm(e){const t=e.compact?15:34;e.block(0,0,.664,.664,-.2,.804),e.lathe("metal",o0,0,0,0,[[.223,0],[.227,.026],[.174,.052],[.082,.064],[.043,.093],[.038,.395],[.094,.452],[.273,.514],[.373,.517],[.373,.537]],t),e.rod("granite",hr,[0,.525,0],[0,.564,0],.371,t),e.at(0,.562,0,0,z).torus("metal",Q,0,0,0,.372,.007,t*2,5);const n=e.at(.095,.565,.084,-.05);vd(n,hr,.088),ud(n.at(.007,.01,-.004),hr,!1,!0);const s=e.at(-.046,.57,.097,.301);s.rod("satin",Te,[0,0,-.052],[0,0,.064],.004,6,.006),s.ball("metal",ye,0,0,-.076,.014,.005,.025,9);const r=e.at(-.129,.566,-.095,-.148);for(let a=0;a<3;a++){const o=r.at(.005*a,.005*a,0,.097*a);o.box("paper",Jt,0,.002,0,.148,.004,.198),o.box("linen",[Qe,No,x0][a],0,.004,0,.149,.001,.197),o.box("paper",co,0,.0048,0,.116,5e-4,.168)}for(let a=0;a<8;a++)r.at(.01,.015,.011,.194).box("paint",x0,.018,8e-4,(a-3.5)*.016,.055,8e-4,.003)}function Zm(e){const t=e.at(17,0,-8.5,Kt);Wm(t),Ym(t),i5(t),Km(e.at(19.49,0,-9.24,Kt)),Hm(e.at(14.467,0,-9.357,Kt))}function Xm(e){const t=h0(6173),n=e.compact?18:60;e.box("varnish",Qe,0,0,.031,2.479,1.493,.066),e.box("metal",ye,0,0,.059,2.416,1.439,.019),e.box("varnish",to,0,0,.068,2.384,1.407,.025),e.box("paper",co,0,0,.082,2.293,1.316,.011),e.box("paper",ks,0,0,.087,2.173,1.194,.005);for(const s of g){const r=e.at(.531*s,0,.09);for(const[i,c]of[[.503,.008],[.481,.003],[.199,.0025]])r.patch("metal",Q,n*2,1,(l,f)=>[(i+c*f)*pe(q*l),(i+c*f)*Ue(q*l),.001]);for(let i=0;i<48;i++)r.at(0,0,0,0,0,q*i/48).plane("metal",Te,0,.493,.002,.003,i%4?.009:.021);for(let i=-3;i<=3;i++){const c=i*Kt/8;r.plane("paint",9214333,0,.48*pe(c),.001,.957*Ue(c),.002),r.patch("paint",10661520,n,1,(l,f)=>[.48*pe(c)*pe(Kt*l)+.002*f,.48*Ue(Kt*l),.0014])}for(let i=0;i<(e.compact?55:206);i++){const c=t()*q,l=.468*Math.sqrt(t()),f=.002+.016*t()**4,h=r.at(l*pe(c),l*Ue(c),.0021,0,0,.785);h.plane("paint",Jt,0,0,0,f,f),f>.015&&h.at(0,0,4e-4,0,0,-.785).plane("metal",Q,0,0,0,.003,f*2.1)}const a=[[-.37,.07],[-.287,.138],[-.131,.105],[-.036,.226],[.027,.087],[.16,.014],[.279,-.211]];let o;for(const[i,c]of a){const l=s*c+.037;if(r.at(i,l,.003,0,0,Kt*.25).plane("metal",Te,0,0,0,.024,.024),o){const[f,h]=o;r.at((f+i)/2,(h+l)/2,.0024,0,0,Fm(l-h,i-f)).plane("paint",Jt,0,0,0,R3(i-f,l-h),.003)}o=[i,l]}}}function Qm(e){const t=e.compact?12:26;e.lathe("metal",ye,0,0,0,[[.134,0],[.136,.015],[.119,.025],[.11,.029],[.107,.047],[.061,.057],[.035,.091],[.023,.112],[.017,.118],[.017,.379],[.031,.389],[.023,.414],[0,.415]],t),e.rod("enamel",x0,[0,.14,0],[0,.342,0],.018,t);const n=e.at(0,.571,.11,0,-.169);for(const r of g)e.tube("metal",Te,[[.013*r,.393,0],[r*.179,.408,.004],[r*.217,.464,.029],[r*.217,.56,.094],[r*.217,.571,.11]],.009,t,6),n.rod("metal",o0,[.188*r,0,0],[r*.239,0,0],.021,t),n.ball("metal",Te,r*.238,0,0,.014,.022,.022,8);const s=(r,a,o)=>{const i=(r-.5)*3.45;return[o,a*Ue(i),a*pe(i),.39*r,o]};n.patch("enamel",2846803,t,1,(r,a)=>s(r,.116,(a-.5)*.38),{rough:.12}),n.patch("lamp",16771517,t,1,(r,a)=>s(r,.113,(a-.5)*.38),{glow:2.7});for(const r of g)n.patch("enamel",x0,t,1,(a,o)=>s(a,.116*o,r*.19)),n.rod("metal",Q,[-.19,-.018,r*.114],[.19,-.018,r*.114],.004,7);n.ball("lamp",16768425,0,.025,0,.147,.043,.043,t,{glow:6.5}),e.rod("metal",Q,[.132,.6,.147],[.132,.387,.147],.002,6),e.ball("metal",ye,.132,.382,.147,.009,.015,.009,7),e.compact||e.tube("rubber",Qe,[[.05,.018,-.108],[.13,.004,-.186],[.375,.004,-.252],[.453,.004,-.32],[.571,.005,-.439],[.749,.004,-.52],[.849,.002,-.619],[.849,-.102,-.62]],.004,23,6)}function Jm(e){const t=e.compact?6:16;e.box("linen",No,0,.004,0,.414,.008,.284,.003),e.box("linen",7675419,-.041,.013,.158,.017,.001,.091);for(const s of g){e.box("paper",co,.102*s,.019,0,.194,.025,.271);const r=e.compact?1:4;for(let a=0;a<r;a++)e.patch("paper",a===3?hr:Jt,t,e.compact?3:8,(o,i)=>{const c=.011*pe(Kt*o)**.73+.009*o**5*i**4*a,l=s*(.002+o*(.197-.002*a)),f=.27*(i-.5)+6e-4*a;return[l,.032+.0012*a+c,f,a===r-1?l-2:.19*o,a===r-1?f:.27*i]},a===r-1?{size:0}:{})}if(!e.compact){const s=e.at(0,.036);for(let r=0;r<10;r++){const a=-.085+r*.017;s.patch("paint",9214344,t,1,(o,i)=>{const c=.138+.736*o;return[-.197*c,.011*pe(Kt*c)**.73+4e-4,a+6e-4*i]})}for(const r of[.029,.068])s.patch("paint",x0,44,1,(a,o)=>{const i=.103+(r+9e-4*o)*Ue(q*a);return[i,.011*pe(Kt*i/.197)**.73+6e-4,.011+(r+9e-4*o)*pe(q*a)]})}const n=[.067,.069,-.078];for(const s of g){const r=[.11+.049*s,.053,.073-.018*s];e.rod("metal",ye,n,r,.0052,7,.0034),e.rod("chrome",Jt,r,[r[0]+.004*s,.047,r[2]+.015],.0033,6,5e-4)}e.rod("metal",Te,[.067,.061,-.078],[.067,.077,-.078],.012,12),e.rod("varnish",Qe,n,[.056,.07,-.104],.0058,7)}function e5(e){const t=e.compact?20:42;function n(s,r,a,o,i){s.patch("metal",Q,t,1,(c,l)=>{const f=q*c;return[(r+l*i)*pe(f),(a+l*i)*Ue(f),o,.31*c,.001*l]},{rough:.38,metal:.78})}for(const s of g){for(const a of[0,1]){const o=.134-.004*a,i=.086-.004*a;e.plane("metal",a?ye:Q,0,s*i,0,o*2,a?62e-5:.00117),e.plane("metal",a?ye:Q,s*o,0,0,a?62e-5:.00117,i*2)}const r=e.at(.056*s,0,0);if(n(r,.049,.049,4e-5,.0016),n(r,.046,.046,6e-5,68e-5),n(r,.025,.046,13e-5,87e-5),n(r,.046,.015,17e-5,69e-5),r.plane("metal",Te,0,0,19e-5,.0013,.095),r.plane("metal",Te,0,0,22e-5,.095,.001),!e.compact){r.at(0,0,25e-5,0,0,.374).plane("metal",ye,0,0,0,.001,.113);for(let a=0;a<41;a++){const o=a*2.39996,i=.044*Math.sqrt((a+.68)/41),c=.00107+63e-5*(1+Ue(2.17*a));r.at(i*pe(o),s*i*Ue(o),29e-5,0,0,Kt/4).plane("metal",Te,0,0,0,c,c)}for(const a of g){const o=e.at(s*.119,a*.067,18e-5,0,0,.785);o.plane("metal",Te,0,0,0,.007,.007),o.plane("metal",Q,0,0,13e-5,.018,.0012),o.plane("metal",Q,0,0,15e-5,.0012,.018)}}}}function t5(e){Jm(e.at(-.147,.005,.042,.124));const t=e.at(-.519,.005,-.093);t.box("enamel",ks,0,.036,0,.089,.068,.093,.017),t.lathe("metal",Q,0,0,0,[[.037,.069],[.038,.079],[.035,.083],[.029,.083],[.028,.067]],12),t.rod("enamel",1053472,[0,.07,0],[0,.074,0],.029,12),t.rod("metal",ye,[-.069,0,.065],[-.069,.017,.065],.037,12);const n=e.at(-.446,.013,.093,-.587);n.rod("enamel",ks,[0,0,-.071],[0,0,.068],.007,8,.009),n.rod("metal",Te,[0,0,.024],[0,0,.032],.0097,9),n.rod("metal",Te,[0,0,-.071],[0,0,-.086],.0044,7,8e-4),n.rod("metal",Te,[0,.008,.033],[0,.009,.065],.0017,6);for(let s=0;s<3;s++){const r=e.at(.873-s*.041,.004*s,.079-s*.016,-.117+s*.163);r.box("paper",s===2?hr:co,0,.002,0,.238,.004,.131);for(const o of g)r.rod("paper",13019778,[o*.119,.004,-.065],[0,.0045,.014],.001,4);if(s!==2)continue;const a=r.at(0,.004,.014,.23);if(a.patch("enamel",11350301,e.compact?16:37,3,(o,i)=>{const c=q*o,f=[.0167,.0161,.0122,8e-5][Math.round(i*3)]*(1+(.072*Ue(5*c)+.031*pe(9*c))*(1-i)),h=i===0?0:i<.5?.0032+5e-4*pe(3*c):.003;return[f*pe(c),h,f*Ue(c),.114*o,.025*i]},{rough:.41}),a.at(0,.0035,0,0,z).torus("enamel",8396313,0,0,0,.011,.0015,e.compact?13:27,5),!e.compact)for(let o=-2;o<=2;o++){const i=.419*o,c=.008-64e-5*Math.abs(o);a.rod("enamel",14046255,[0,.00345,.005],[c*pe(i),.00366,-c*Ue(i)],58e-5,5,.0011)}}for(let s=0;s<3;s++){const r=e.at(-.94+s*.019,s*.044,-.026,.043-.117*s),a=s===2?2115659:rr[3*s+1],o={size:0,ox:-4,oy:6};r.box("paper",co,0,.022,0,.298,.04,.213);for(const i of g)r.box("linen",a,0,.022+.02*i,0,.307,.004,.224,.001,o);r.box("linen",a,0,.022,.11,.308,.044,.008,.003,o);for(const i of g)r.box("metal",Q,.117*i,.024,.114,.004,.042,.002);s===2&&e5(r.at(0,.04432,0,0,-z))}}function n5(e){e.block(0,.403,2.854,.806,-.16,.844),e.box("varnish",Qe,0,.742,.399,2.854,.085,.79,0,G0),e.box("metal",ye,0,.784,.403,2.854+.006,.014,.796),e.box("varnish",n0,0,.799,.405,2.854+.013,.022,.799,.009,G0);const n=e.at(0,.81,.465);n.box("velvet",x0,0,.002,0,1.243,.004,.564);for(const a of g){n.box("metal",Q,0,.004,a*.264,1.209,8e-4,.003),n.box("metal",Q,a*.605,.004,0,.003,8e-4,.532);const o=e.at(a*.998,0,.024);o.box("varnish",Qe,0,.352,.338,.747,.704,.676),o.box("metal",Q,0,.066,.339,.751,.011,.681);for(let i=0;i<3;i++){const c=o.at(0,.193+.199*i,.682);c.box("varnish",n0,0,0,0,.717,.186,.044,0,G0),c.box("varnish",to,0,0,.022,.636,.121,.011,0,G0),c.box("varnish",n0,0,0,.028,.61,.098,.009,0,G0),c.box("metal",ye,0,0,.043,.107,.032,.021,e.compact?0:.007),c.rod("metal",Te,[-.081,0,.058],[.081,0,.058],.011,8)}}const s=e.at(-.23,0,1.05,.17),r=e.compact?14:32;s.block(0,0,.514,.514,-.14,.59),s.lathe("varnish",Qe,0,0,0,[[.241,0],[.241,.028],[.225,.047],[.126,.064],[.071,.107],[.053,.321],[.088,.36],[.24,.37],[.249,.401]],r),s.rod("metal",Q,[0,.388,0],[0,.411,0],.252,r),s.lathe("velvet",No,0,0,0,[[.21,.41],[.25,.421],[.258,.461],[.244,.505],[.212,.514],[0,.522]],r),s.at(0,.436,0,0,z).torus("linen",Q,0,0,0,.257,.004,r,5),Qm(e.at(.385,.81,.53,-.134)),t5(n)}function o5(e){const t=e.at(12.68,0,-13.275,z);t.box("varnish",n0,.017,1.566,.013,4.345,3.132,.026),t.box("enamel",x0,0,1.971,.036,3.376,2.287,.048);for(const n of g){t.box("varnish",Qe,n*1.733,1.56,.038,.128,3.12,.072),t.box("metal",Q,n*1.733,1.56,.076,.016,3.12,.015);for(let s=-2;s<=2;s++)t.box("metal",ye,n*1.461+s*.041,1.935,.066,.009,1.965-.135*Math.abs(s),.015)}t.box("varnish",Qe,0,.123,.04,4.21,.246,.08),t.box("metal",ye,0,.259,.042,4.24,.026,.09),Xm(t.at(0,1.98,.062)),$3(t.at(2.902),2.149,9),n5(t)}function a5(e,t){const n=e.compact?16:46,s=e.at(t?.46:-.426,.19,.002);for(const i of g)e.plane("metal",Q,i,0,0,.013,1.963),e.plane("metal",Q,0,.988*i,0,2.013,.013),e.at(.913*i,.885,.001,0,0,Kt*.25).plane("metal",Q,0,0,0,.075,.075);t||(s.patch("metal",Te,n*2,1,(i,c)=>[.191*c*Ue(q*i),.191*c*pe(q*i),.001]),s.patch("enamel",x0,n*2,1,(i,c)=>[.16*c*Ue(q*i)+.03,.16*c*pe(q*i)+.019,.002]));for(const[i,c]of[[.254,.018],[.32,.004],[.343,.005]])s.patch("metal",Q,n*2,1,(l,f)=>[(i+c*f)*Ue(q*l),(i+c*f)*pe(q*l),.003]);const r=(i,c)=>-.385-.079*c+(.021+.005*c)*pe(7.5*i+c*.872)+.046*pe(2.73*i-.62*c),a=[3696737,4948855,2775388,2441803,4424570,2179912,4420452];for(let i=0;i<7;i++){const c=.003+.002*i;e.patch("varnish",a[i],n,1,(l,f)=>[1.984*(l-.5),f?r(l,i):-.98,c,1.984*l,f*.51],G0),e.patch("metal",i%2?ye:Q,n,1,(l,f)=>[1.984*(l-.5),r(l,i)+.009*f,c+.001])}const o=e.at(t?-.366:.364,-.487,.023);o.patch("varnish",Qe,6,1,(i,c)=>[.728*(i-.5)*(.741+.259*c),.128*c+.157*(i-.5)**2,0]),o.patch("metal",Q,6,1,(i,c)=>[.728*(i-.5),.121+.157*(i-.5)**2+.012*c,.001]),o.plane("metal",Te,-.058,.587,-.0015,.014,.999);for(const i of g){const c=i<0?.812:1.016;o.patch("enamel",i<0?co:hr,n,1,(l,f)=>{const h=i*(i<0?.314:.402)*(1-l)*(f+.425*l);return[-.058+i*.015+h,.179+.032*f+(c-.179)*l,.001,.37*f,l]}),e.compact||o.patch("metal",Q,n,1,(l,f)=>{const h=i*(i<0?.314:.402)*(1-l)*(.841+.018*f+.425*l);return[-.058+i*.015+h,.206+(c-.179)*l,.002]})}o.patch("enamel",No,1,1,(i,c)=>[-.06-.17*i,1.036+.077*(c-.5)*(1-i),.002]);for(const[i,c,l]of[[.55,.719,.236],[.165,.58,-.075],[.32,.786,-.231]]){const f=e.at(t?-i:i,c,.006,0,0,l);for(const h of g)f.patch("enamel",Jt,e.compact?5:12,1,(d,m)=>[h*.148*d,.066*pe(d*2.59)+.032*d-.022*m*(1-d),0])}if(!e.compact){const i=h0(t?77:457);for(let c=0;c<49;c++){const l=1.846*(i()-.5),f=.616+i()*.318,h=.003+.014*i();e.at(l,f,.003,0,0,Kt/4).plane("metal",Te,0,0,0,h,h)}for(let c=0;c<32;c++){const l=1.667*(i()-.5),f=-.523-i()*.427;(f<-.575||Math.abs(l)>.612)&&e.plane("metal",Te,l,f,.021,.018+i()*.138,.003)}}}function r5(e){for(const n of[ic,Bm]){const s=e.at(n,1.99,-17.286);s.pose.scale({x:qs,y:qs,z:1}),a5(s,n===ic)}const t=e.at(C3,D3,-17.04);t.rod("metal",ye,[0,-.279,-.26],[0,-.279,-.202],.079,e.compact?18:40,.067),t.rod("metal",Q,[0,-.279,-.216],[0,-.279,-.207],.073,e.compact?18:40,.071),t.tube("metal",o0,[[0,-.279,-.204],[0,-.283,-.086],[0,-.264,-.014],[0,-.193,0]],.021,e.compact?9:18,e.compact?9:16),F3(t,.146)}function s5(e){const t=e.compact?14:32,n=e.at(-.179,.042,.011,-.248,-z);for(const o of g){const i=n.at(o*.045);if(i.lathe("enamel",Jt,0,0,0,[[.029,-.066],[.036,-.064],[.036,-.049],[.031,-.044],[.024,.017],[.021,.028],[.021,.048],[.017,.051]],t),i.rod("metal",ye,[0,-.071,0],[0,-.056,0],.038,t),i.rod("metal",Te,[0,.043,0],[0,.051,0],.023,t),i.rod("enamel",ks,[0,.051,0],[0,.056,0],.021,t),i.rod("enamel",1187893,[0,-.071,0],[0,-.072,0],.032,t),!e.compact){i.ball("enamel",1323065,0,-.071,0,.029,.006,.029,t,{rough:.062,metal:.49});for(const c of[-.04,-.034,.018])i.at(0,c,0,0,z).torus("metal",Q,0,0,0,c>0?.024:.031,.0018,t,5)}}if(n.rod("metal",ye,[-.03,-.029,0],[.03,-.029,0],.009,8),n.rod("metal",Q,[0,-.047,0],[0,.041,0],.006,8),n.rod("metal",ye,[0,-.002,0],[0,.019,0],.014,t),!e.compact)for(let o=0;o<22;o++)n.at(0,.008,0,q*o/22).box("metal",Q,0,0,.014,.002,.021,.002);const s=e.at(.139,0,-.013,.114),r=e.compact?0:.018;s.box("linen",No,0,.034,0,.211,.068,.152,r),s.box("metal",ye,0,.064,0,.214,.008,.151),s.box("velvet",Qe,0,.069,0,.195,.007,.136),s.box("metal",Te,0,.051,.075,.035,.019,.013);const a=s.at(0,.064,-.072,0,-.212);if(a.box("linen",No,0,.068,0,.208,.139,.025,r),a.box("metal",Q,0,.068,.013,.191,.126,.003),a.box("velvet",9062200,0,.068,.017,.18,.116,.007,r),!e.compact){const o=[[-.096,.033,.011],[-.062,.005,.058],[-.021,.005,.092],[.037,.018,.083],[.055,.081,.031],[.154,.086,-.015],[.239,.08,-.031],[.289,.021,.017],[.335,.005,.061],[.412,.005,.026],[.349,.005,-.035],[.251,.022,-.052]];e.tube("linen",n0,o,.004,65,6)}}function i5(e){const t=[[.494,.497],[.495,.695],[.489,.852],[.461,.961],[.411,1.002],[.332,1.014],[.252,1.023],[.184,1.032],[.163,1.033],[.131,1.036],[.102,1.04]],n=(r,a)=>{const[o,i]=t[a],c=a/(t.length-1),l=-.831+(r-.5)*.637+.043*pe(5*c)+.03*r,f=.012*Ue(19*r+c)+.009*pe(32*r-3*c);return[l,o+.014+f*(1-c)+.014*r*c,.194+i+.519*(l/(2.113-i*.132))**2+c*f,.65*r,.87*c]},s=[Jt,Jt,Jt,Jt,14992006,Jt,No,Jt,zs,Jt];for(let r=0;r<s.length;r++)e.patch("linen",s[r],e.compact?14:46,1,(a,o)=>n(a,r+o));if(!e.compact)for(let r=0;r<40;r++){const[a,o,i]=n((r+.5)/40,10);e.rod("linen",co,[a,o,i],[a+.015*pe(r),o-.057-.012*Ue(3*r),i+.013],.003,5)}}function Du(e){const t=e.zone("study").at(0,I3);Vm(t),Em(t),Nm(t),Gm(t),Zm(t),o5(t),r5(t)}const{sin:jt,cos:W0,PI:lt}=Math,c5=3.45,Ra=1.55,dr=.675,Hl=.234,o1=23.44*lt/180,O3=.324,_c=.108,Vc=O3+_c,ce=15183453,qe=16767624,xt=10379309,Mn=6570790,xn=1661270,Xs=1125175,Sr=9451048,B3=16114104,es=7684899,l5=11102264,Nc=3874324,Nn={rough:.152,metal:.81},Qs={rough:.239,metal:.74},Ms=[16.93,5,-13],f5=`
mat2 instrumentTurn(float a){
  float c=cos(a),s=sin(a);
  return mat2(c,s,-s,c);
}
void orbitInstrument(int id,inout vec3 p,inout vec3 n,float t){
  if(id<50||id>54||id==53)return;
  const vec3 sunAt=vec3(${Ms.map(e=>e.toFixed(3)).join(",")});
  const vec3 globe=vec3(0.,0.,${dr});
  float year=.05235987756*t;
  p-=sunAt;
  if(id==54){
    vec2 arbor=vec2(sign(p.x)*${Vc},0.);
    mat2 gear=instrumentTurn(-3.*year);
    p.xz=arbor+gear*(p.xz-arbor);
    n.xz=gear*n.xz;
  }else{
    if(id==51||id==52){
      p-=globe;
      if(id==51){
        mat2 align=instrumentTurn(${o1});
        p.xy=align*p.xy;
        n.xy=align*n.xy;
      }
      mat2 spin=instrumentTurn((id==51?6.:5.)*year);
      p.xz=spin*p.xz;
      n.xz=spin*n.xz;
      if(id==51){
        mat2 polar=instrumentTurn(-${o1});
        p.xy=polar*p.xy;
        n.xy=polar*n.xy;
      }
      p+=globe;
    }
    mat2 annual=instrumentTurn(year);
    p.xz=annual*p.xz;
    n.xz=annual*n.xz;
  }
  p+=sunAt;
}`;function b0(e,t,n){for(let s=0;s<t;s++)n(e.at(0,0,0,s*q/t),s)}function nt(e,t,n,s,r=ce,a=.009,o=e.compact?32:64,i="metal"){const c=Math.min(s*.22,a*.25,.002),l=e.compact?[[t,n],[t,n+s]]:[[t-c,n],[t,n+c],[t,n+s-c],[t-c,n+s]];e.lathe(i,r,0,0,0,[[t-a,n],...l,[t-a,n+s],[t-a,n]],o,Qs)}function ee(e,t,n,s,r,a=e.compact?10:18,o="metal"){e.rod(o,t,[0,s,0],[0,r,0],n,a,n,o==="metal"?Nn:{rough:.219})}function f0(e,t,n=qe){ee(e,n,t,-.0018,.0022,e.compact?6:10),e.compact||e.box("enamel",Mn,0,.00232,0,t*.26,45e-5,t*1.59)}function Qn(e,t,n,s,r,a,o,i=0){e.patch(t,n,1,1,(c,l)=>{const f=(c-.5)*(l?i:o),h=l?a:r;return[f,s,h,f,h]},t==="metal"?Nn:{})}function h5(e){const t=e.compact?40:80;e.lathe("granite",2700081,0,0,0,[[0,2e-4],[.579,2e-4],[.588,.009],[.588,.045],[.576,.055],[.545,.055],[.545,.068],[0,.068]],t,{rough:.196}),nt(e,.586,.014,.009,qe,.006,t),e.lathe("varnish",Nc,0,0,0,e.compact?[[.54,.064],[.54,.112],[.469,.144],[.434,.157],[.434,.579],[.513,.634],[.513,.663]]:[[.54,.064],[.54,.102],[.536,.111],[.512,.117],[.506,.13],[.479,.138],[.462,.155],[.434,.157],[.434,.586],[.478,.601],[.489,.622],[.512,.627],[.513,.663]],t);for(const n of[.069,.133,.57,.621])nt(e,n<.1?.546:n<.2?.497:n<.6?.451:.504,n,.011,ce,.019,t);b0(e,12,(n,s)=>{n.patch("varnish",s%2?es:l5,e.compact?3:7,3,(c,l)=>{const f=(c-.5)*.492,h=.158+l*.408,d=.436+.007*jt(c*lt)+.002*jt(l*lt);return[d*jt(f),h,d*W0(f),f*.436+.216*s,h]},{rough:.27});const a=n.at(0,0,0,lt/12);a.box("varnish",es,0,.364,.434,.061,.42,.041);for(const c of g)a.box("metal",xt,c*.025,.362,.454,.008,.412,.014),e.compact||a.box("metal",qe,c*.019,.37,.457,.0033,.393,.006);a.box("enamel",xn,0,.357,.456,.029,.368,.006);for(const c of[.186,.539])a.at(0,c,.46,0,0,lt*.25).box("metal",ce,0,0,0,.019,.019,.004);const o=e.compact?2:4;for(let c=-o;c<=o;c++){const l=c/o;n.patch("metal",Math.abs(c)%2?ce:qe,1,2,(f,h)=>{const d=l*(.024+.174*h)+(f-.5)*(.006+.018*h),m=.217+.001*c+(.309-.075*l*l)*h,p=.436+.007*jt((.5+d/.492)*lt)+.0032;return[p*jt(d),m,p*W0(d),d*.436,m]},Qs)}const i=n.at(0,.214,.445,0,z);ee(i,ce,.022,-.004,.002,12),ee(i,Sr,.015,.002,.004,10,"enamel")}),e.lathe("varnish",es,0,0,0,e.compact?[[.48,.64],[.594,.661],[.664,.699],[.742,.713],[.768,.73],[.768,.807],[.752,.819],[0,.819]]:[[.48,.64],[.568,.654],[.599,.663],[.633,.692],[.661,.696],[.672,.708],[.721,.708],[.74,.712],[.752,.725],[.762,.727],[.768,.734],[.768,.796],[.757,.81],[.749,.819],[0,.819]],t),nt(e,.772,.74,.013,xt,.011,t),nt(e,.771,.785,.009,qe,.011,t),nt(e,.771,.754,.028,xn,.006,t,"enamel"),b0(e,e.compact?12:36,(n,s)=>{const r=n.at(0,.768,.772,0,z);s%3===0?f0(r,.008):r.at(0,0,0,lt*.25).box("metal",ce,0,3e-4,0,.009,.002,.009)})}function d5(e){const t=e.compact?44:88;nt(e,.751,.812,.014,ce,.189,t),nt(e,.742,.825,.004,Xs,.055,t,"enamel"),nt(e,.674,.825,.013,qe,.023,t),nt(e,.633,.825,.004,xn,.059,t,"enamel");const n=e.compact?120:360;b0(e,n,(s,r)=>{const a=r%(n/12)===0,o=r%(n/60)===0;Qn(s,"metal",a?qe:ce,.82965,.739,a?.692:o?.706:.724,a?.008:o?.004:.0017,a?.003:.0013)}),b0(e,8,(s,r)=>{const a=s.at(0,.8297,.603);b0(a,8,(o,i)=>{const c=i%2===0;Qn(o,"metal",c?qe:ce,0,0,c?.026:.016,c?.011:.007)}),ee(a,r%2?B3:Sr,.0055,0,.0019,8,"enamel")}),b0(e,48,(s,r)=>{r%6&&Qn(s,"metal",ce,.8298,.627,.607,.011,.002),r%2===0&&Qn(s,"metal",xt,.8201,.556,.514,.006,.002)})}function m5(e){const t=e.compact?14:28;for(const n of[.366,.543])nt(e,n,.818,.002,ce,.004,t*3);b0(e.at(0,0,0,lt/8),8,(n,s)=>{const r=n.at(0,.8205,.453),a=t/2;ee(r,ce,.068,-.003,0,t);const o=(i,c,l,f)=>{const h=W0(f),d=f>lt?-1:1;r.patch("enamel",i,1,a,(m,p)=>{const u=lt*p;return[l*jt(u)*d*(m?h:1),c,l*W0(u),m*.12,p*.12]})};if(o(Xs,4e-4,.063,lt),s&&o(B3,9e-4,.051,s*lt/4),!e.compact)for(const i of g)f0(r.at(0,0,i*.0595,s+i),.002),Qn(n,"metal",qe,.8197,.453+i*.071,.453+i*.085,.007,7e-4)}),b0(e,48,(n,s)=>{s%6!==0&&Qn(n,"metal",ce,.8195,.342,.36,.003,4e-4)})}function p5(e){const t=e.at(Vc,0,0),n=e.compact?10:18;ee(t,Mn,.039,.818,.857,n),ee(t,ce,.022,.856,.879,n);const s=t.motion(54);Ec(s.at(0,.885,0,lt/24),_c,24,5),ee(s,Mn,.012,.897,.987,n);const r=s.at(0,.955,0);nt(r,.093,-.006,.012,ce,.009,n*2),b0(r,3,o=>{o.rod("metal",ce,[0,0,0],[0,0,.096],.006,n);const i=o.at(0,0,.088);ee(i,xt,.016,-.022,.023,n),ee(i,Sr,.017,-.011,.011,n,"enamel"),f0(i.at(0,.023),.006)}),f0(s.at(0,.987),.01);const a=t.at(0,0,.137);ee(a,Mn,.011,.819,.911,n),Qn(a,"metal",qe,.911,.005,-.048,.021,5e-4),f0(a.at(0,.911),.0052)}function Ec(e,t,n,s){const r=e.compact?4:7;e.patch("metal",ce,n*4,r,(i,c)=>{const l=Math.round(i*n*4),f=l%4,h=(Math.floor(l/4)+[-.301,-.155,.155,.301][f])*q/n,d=f===0||f===3?t-.0104:t+.009,[m,p]=(e.compact?[[t*.8,-.012],[d,-.012],[d,.012],[t*.8,.012],[t*.8,-.012]]:[[t*.8,-.012],[d,-.012],[d,.0099],[d-.0017,.012],[t*.81,.012],[t*.8,.0103],[t*.8,-.01],[t*.8,-.012]])[Math.round(c*r)];return[jt(h)*m,p,W0(h)*m,h*t,m+c*.054]},Qs);const a=[[-1,-1],[1,-1],[1,1],[-1,1],[-1,-1]];b0(e,s,(i,c)=>{i.patch("metal",xt,e.compact?3:8,4,(l,f)=>{const h=.115*jt(l*lt),[d,m]=a[Math.round(4*f)],p=t*(.17+.66*l);return[p*jt(h)+d*t*(.067-.033*l),.008*m,p*W0(h),p,t*f*.23]},Nn),!e.compact&&t>.2&&(i.patch("metal",qe,8,1,(l,f)=>{const h=t*(.225+.586*l),d=.115*jt((h/t-.17)/.66*lt);return[h*jt(d)+.0037*(f-.5),.0083,h*W0(d),h,f*.004]}),f0(i.at(0,.0121,t*.874,c*.638),.0064))});const o=e.compact?16:32;ee(e,xt,t*.226,-.012,.012,o),nt(e,t*.217,.01,.011,qe,t*.074,o),e.compact||nt(e,t*.848,.0115,.0021,qe,.003,o*2)}function u5(e){const t=e.at(-Vc,0,0),n=e.compact?12:20;ee(t,Mn,.055,.819,.85,n),ee(t,ce,.028,.847,.871,n);for(const o of g){const i=t.at(0,.82,o*.068);i.box("metal",xt,0,.008,-o*.015,.047,.014,.052),f0(i,.007)}const s=t.motion(54);Ec(s.at(0,.885,0,lt/24),_c,24,5),ee(s,Xs,.018,.856,.991,n,"enamel");for(const o of[.921,.97])nt(s,.026,o,.012,ce,.011,n);const r=s.at(0,.98,0);nt(r,.153,-.01,.02,ce,.023,e.compact?28:52),nt(r,.154,-.005,.009,Nc,.005,e.compact?24:52,"varnish"),e.compact||nt(r,.148,.009,.0026,qe,.004,48),b0(r,6,(o,i)=>{o.rod("metal",ce,[0,.001,.016],[0,0,.135],.009,e.compact?5:9,.0067),i&&!e.compact&&f0(o.at(0,.0101,.138,i),.0048)}),ee(r,qe,.021,.01,.019,n),f0(r.at(0,.019,0,.672),.009,Mn);const a=r.at(0,0,.142);ee(a,qe,.012,.01,.028,n),a.lathe("varnish",es,0,0,0,[[.01,.022],[.019,.026],[.019,.033],[.016,.045],[.015,.061],[.019,.073],[.018,.079],[.011,.082]],n),ee(a,ce,.012,.081,.085,n),f0(a.at(0,.085,0),.006)}function v5(e){const t=e.compact?18:36;e.lathe("metal",xt,0,0,0,[[.117,.818],[.117,.834],[.092,.839],[.086,.855],[.055,.859],[.055,.871]],t),ee(e,Mn,.039,.855,1.222,t);for(const s of[.858,1.202])nt(e,.069,s,.012,ce,.031,t);e.lathe("metal",ce,0,0,0,[[.052,1.211],[.052,1.232],[.038,1.238],[.031,1.269],[.03,1.334],[.043,1.346],[.044,1.36],[.067,1.375],[.068,1.397],[.057,1.403]],t,Nn),nt(e,.07,1.38,.009,xt,.007,t);const n=e.motion(50);Ec(n.at(0,.885,0),O3,72,8),ee(n,xt,.054,.901,1.132,t),ee(n,xn,.056,.947,1.064,t,"enamel");for(const s of[.917,.941,1.064,1.107])nt(n,.065,s,.012,qe,.012,t);ee(n,ce,.083,1.114,1.194,t),nt(n,.086,1.149,.018,Mn,.007,t),b0(n,8,(s,r)=>f0(s.at(0,1.194,.069,r+1),.0066))}function b5(e){const t=e.motion(50),n=e.compact?12:22;for(const i of g){const c=t.at(0,1.153,0,i<0?lt:0),l=i<0?.436:dr;for(const f of g){const h=[[-1,-1],[1,-1],[1,1],[-1,1],[-1,-1]];c.patch("metal",ce,e.compact?6:14,4,(d,m)=>{const[p,u]=h[Math.round(4*m)],b=f*(.023+.019*jt(d*lt)+.006*jt(3*lt*d)),v=.014+.014*(1-d)**2+.009*d**4;return[b+p*.007,u*v,.05+d*(l-.05),d*l,m*.078]},Nn),e.compact||c.patch("enamel",xn,18,1,(d,m)=>[f*(.0305+.019*jt(d*lt)+.006*jt(3*lt*d)),.007*(m-.5),.05+d*(l-.05),d*l,m*.007])}for(const f of[.33,.73]){const h=.05+f*(l-.05);if(c.rod("metal",xt,[-.046,0,h],[.046,0,h],.009,8),!e.compact)for(const d of g)f0(c.at(d*.046,0,h,.43,0,-d*z),.006)}}const s=t.at(0,.865,.662,0,z);ee(s,xt,.027,-.013,.013,n),ee(s,qe,.017,-.016,.016,n),ee(s,Mn,.009,-.027,.034,n),t.rod("metal",qe,[-.049,1.148,.568],[.049,1.148,.568],.009,n);for(const i of g)t.rod("metal",ce,[0,.866,.662+i*.022],[0,1.115,dr+i*.017],.008,n,.013),t.rod("metal",xt,[0,.977,.662+i*.022],[0,1.148,.568],.007,n,.009);const r=t.at(0,0,dr);ee(r,xt,.042,1.102,1.201,n),ee(r,Mn,.015,1.198,1.391,n);for(const i of[1.1,1.181])nt(r,.046,i,.012,ce,.012,n);const a=t.at(0,1.153,-.347,0,-z);a.lathe("varnish",Nc,0,0,0,[[.032,0],[.061,.003],[.073,.021],[.075,.037],[.075,.099],[.072,.117],[.054,.13],[.029,.132],[.014,.134]],n),ee(a,xt,.046,-.004,.009,n);for(const i of[.022,.093])nt(a,.078,i,.014,ce,.009,n);ee(a,qe,.015,.13,.169,n),ee(a,xt,.024,.167,.18,n),f0(a.at(0,.18),.009);const o=t.at(0,.851,.719);ee(o.at(0,0,-.03),xt,.007,0,.016,n),o.box("metal",ce,0,0,0,.014,.006,.082),Qn(o,"enamel",Sr,.0034,.001,.045,.022,.001),f0(o.at(0,.0033,-.03),.0041)}function x5(e){for(const t of g){const n=e.at(0,0,0,t<0?lt:0),s=e.compact?12:22;for(const o of g){const i=[[.173,.615,.421],[.169,.675,.581],[.145,.701,.759],[.108,.786,.888],[.052,.913,.943],[.026,1.057,.974],[.012,1.143,.976]];n.tube("metal",ce,i.map(([l,f,h])=>[l*o,f,h]),.022,e.compact?10:19,e.compact?5:9,!1,Qs),e.compact||n.tube("metal",qe,i.map(([l,f,h])=>[l*o,f+.013,h+.014]),.004,17,5);const c=n.at(.145*o,.734,.76,0,z);ee(c,xt,.034,-.016,.02,s),f0(c.at(0,.021),.012)}const r=n.at(0,0,.978);r.lathe("metal",xt,0,0,0,[[.008,1.032],[.029,1.051],[.034,1.079],[.033,1.148],[.026,1.167],[.02,1.18],[.02,1.462],[.027,1.47],[.03,1.497],[.024,1.521]],s,Nn),ee(r,xn,.022,1.199,1.438,s,"enamel");for(const o of[1.099,1.161,1.195,1.436,1.473])nt(r,o<1.18?.036:.029,o,.011,qe,.012,s);e.compact||b0(r,8,o=>o.rod("metal",ce,[0,1.195,.022],[0,1.444,.022],.0029,5));const a=n.at(0,Ra,.981,0,z);ee(a,xt,.043,-.021,.028,s),ee(a,qe,.034,.028,.031,s),ee(a,xn,.028,.031,.032,s,"enamel"),f0(a.at(0,.032,0,1.3),.014)}}function g5(e){const t=e.compact?56:104,n=.986,s=.866,r=e.at(0,Ra,0,0,0,-.336);if(nt(r,1.005,-.017,.034,ce,.034,t*2),r.patch("enamel",Xs,t*2,1,(f,h)=>[1.0057*jt(q*f),(h-.5)*.021,1.0057*W0(q*f),q*f,h*.021]),!e.compact)for(const f of g)r.patch("enamel",xn,t*2,1,(h,d)=>{const m=.977+.021*d;return[m*jt(h*q),f*.0175,m*W0(h*q),h*q,m]});const a=e.compact?120:360;b0(r,a,(f,h)=>{const d=h%(a/12)===0,m=h%(a/60)===0;if(d){const p=f.at(0,0,1.006,0,0,lt/4);p.box("metal",qe,0,0,0,.021,.021,.006),p.box("enamel",h%2?xn:Sr,0,0,.003,.013,.013,.002)}else f.plane("metal",qe,0,m?0:-.004,1.0062,m?.004:.002,m?.018:.009);if(!e.compact)for(const p of g)Qn(f,"metal",m?qe:ce,p*.018,.996,m?.977:.986,.0029,.0017)}),r.patch("enamel",xn,t*2,1,(f,h)=>[.9702*jt(q*f),(h-.5)*.019,.9702*W0(q*f),q*f,h*.019]),b0(r,e.compact?60:180,(f,h)=>{const d=h%(e.compact?5:15)===0;f.plane("metal",qe,0,0,.9697,d?.006:.002,d?.018:.01)});const o=e.compact?[[-.012,-.021],[-.012,.021],[.012,.021],[.012,-.021],[-.012,-.021]]:[[-.01,-.021],[-.012,-.019],[-.012,.019],[-.01,.021],[.01,.021],[.012,.019],[.012,-.019],[.01,-.021],[-.01,-.021]],i=(f,h,d)=>[f,Ra+(s+h)*jt(d),(n+h)*W0(d),d,h];e.patch("metal",ce,t,o.length-1,(f,h)=>{const[d,m]=o[Math.round(h*(o.length-1))];return i(d,m,f*lt)},Nn);for(const f of g){e.patch("enamel",xn,t,1,(d,m)=>i(f*.0124,(m-.5)*.027,d*lt));const h=e.compact?60:180;for(let d=1;d<h;d++){const m=lt*d/h;if(d%(h/6)===0){const p=e.at(f*.0124,Ra+s*jt(m),n*W0(m),0,0,-f*z);ee(p,qe,.016,-.001,.0025,12),ee(p,Sr,.011,.0025,.005,10,"enamel"),f0(p.at(0,.005),.005)}else{const p=d%(h/30)===0;e.patch("metal",qe,1,1,(u,b)=>i(.0129*f,.012-(p?.024:.014)*b,m+(u-.5)*(p?.0045:.0019)))}}}const c=e.at(0,Ra+s,0),l=e.compact?12:22;ee(c,xt,.031,.011,.03,l),ee(c,qe,.025,.03,.037,l),c.ball("enamel",xn,0,.053,0,.019,.02,.019,l),ee(c,qe,.011,.068,.077,l)}function y5(e){const t=e.at(0,Ra,0),n=.167;t.motion(53).ball("lamp",16766360,0,0,0,n,n,n,e.compact?26:48,{fx:153,glow:3.6,size:0});const s=e.compact?18:34;t.lathe("metal",ce,0,0,0,[[.049,.159],[.048,.165],[.031,.17],[.03,.178],[.013,.183],[.008,.214],[.002,.224]],s,Nn);const r=t.at(0,0,0,z);r.torus("metal",qe,0,0,0,.215,.0048,e.compact?40:76,e.compact?5:8,Nn),e.compact||r.torus("metal",xt,0,0,0,.227,.0022,76,5);const a=r.at(0,0,0,0,z);b0(a,32,(o,i)=>{if(i%16===0)return;const c=i%4===0?.261:i%2===0?.244:.23;for(const l of g)Qn(o,"metal",i%2?ce:qe,l*.001,.214,c,i%4===0?.015:.009,5e-4)})}function w5(e){const t=e.motion(50).at(0,Ra,dr),n=.144,s=t.at(0,0,0,0,0,-o1),r=s.motion(51),a=e.compact?26:48;r.ball("enamel",2386079,0,0,0,n,n,n,a,{fx:151,rough:.165,size:0});for(const o of e.compact?[0]:[-o1,0,o1])r.patch("metal",qe,a,1,(i,c)=>{const l=o+(c-.5)*(o?.008:.014),f=(n+42e-5)*W0(l);return[f*jt(q*i),(n+42e-5)*jt(l),f*W0(q*i),i,c*.002]},Nn);s.torus("metal",ce,0,0,0,.172,.0051,e.compact?32:60,e.compact?5:8,Nn),e.compact||(s.torus("metal",xt,0,0,0,.181,.0029,60,6),b0(s.at(0,0,0,0,z),48,(o,i)=>{o.box("metal",qe,0,0,.176,i%4===0?.0045:.002,.003,.011)}));for(const o of g){const i=s.at(0,0,0,0,o<0?lt:0),c=e.compact?10:18;ee(i,ce,.024,.141,.147,c),ee(i,xt,.006,.147,.188,c),ee(i,qe,.012,.166,.18,c),f0(i.at(0,.188,0),.008)}ee(t,qe,.02,-.193,-.166,e.compact?10:18)}function z5(e){const t=e.motion(52).at(0,1.265,dr),n=e.compact?10:18;ee(t,xt,.028,-.038,.029,n),nt(t,.035,-.028,.011,ce,.009,n),nt(t,.032,.009,.01,qe,.006,n);for(const o of g)t.rod("metal",ce,[.013*o,0,-.085],[.008*o,0,Hl],.0056,n,.0044);const s=t.at(0,0,-.086);ee(s,Mn,.023,-.027,.027,n),nt(s,.026,-.011,.022,ce,.006,n);const r=t.at(0,0,Hl);ee(r,ce,.019,-.015,.015,n),ee(r,Mn,.0051,.015,.282,n),ee(r,ce,.0095,.248,.275,n);const a=r.at(0,.318,0);if(a.ball("enamel",15916203,0,0,0,.048,.048,.048,e.compact?14:24,{fx:152,size:0,rough:.294}),ee(a,ce,.009,.046,.056,n),!e.compact)for(const[o,i,c]of[[-1.3,.16,.009],[-1.03,.29,.004],[-.34,-.6,.0048],[1.67,0,.0063],[.07,.36,.006],[.47,-.43,.0036],[2.51,.51,.009],[2.25,.7,.0035],[-2.06,-.47,.0071]])a.at(0,0,0,o,i).torus("enamel",12823419,0,0,Math.sqrt(.048**2-c*c),c,81e-5,10,4)}function $u(e){const t=e.zone("tellurium").at(Ms[0],c5,Ms[2]);h5(t),d5(t),m5(t),p5(t),x5(t),g5(t),u5(t),v5(t),b5(t),y5(t),w5(t),z5(t),t.block(0,0,1.48,1.48,0,2.485);for(const n of g)t.block(0,n*.886,.292,.248,-.05,2.03)}const{sin:Ee,cos:It,PI:b1,abs:Ti,sqrt:k5}=Math,no=15852994,cc=16182490,Pr=2057833,Uc=8557699,Ls=10041644,j0=14459992,lc=13596995,fc=14860158,q5=11056042,Rr=13544798,Gc=8338718,Zl=4926235,hc=2250105,Xl=5334339,M5=2760216,L5=9455395,Y0={fx:169,size:1,rough:.153,metal:.744},a1={rough:.281,fx:122},Oe=(e,t,n)=>e.compact?t:n;function T5(e,t,n){const s=e.at(0,1.192,.146),r=(t-.36)/2;s.rod("metal",j0,[-r,0,0],[r,0,0],.018,Oe(s,10,20),.018,Y0);const a=Oe(s,12,24);for(const o of g){const i=s.at(r*o,0,0,0,z);i.lathe("metal",j0,0,0,0,[[.057,-.127],[.057,-.117],[.044,-.11],[.042,-.104],[.022,-.094],[.014,-.067],[.015,-.031],[.022,-.025],[.022,.007],[.016,.02]],a,Y0),i.rod("enamel",Pr,[0,.018,0],[0,.026,0],.016,a,.011),s.rod("metal",fc,[(r-.046)*o,0,0],[(r-.026)*o,0,0],.021,a,.021,Y0)}(n===0||n===3)&&S5(s.at(n?.098:-.126),n?.413:.492,n?.547:.693,n?Uc:cc,n?no:Pr,n),n===2&&P5(s.at(-.188,0,0))}function S5(e,t,n,s,r,a){const o=Oe(e,14,32),i=Oe(e,5,11),c=f=>.61*It(23*f+a)+.32*Ee(39*f)+.26*Ee(17*f+1),l=f=>.027+.004*c(f);e.patch("terry",s,o,Oe(e,4,8),(f,h)=>{const d=z*(2*h-1),m=l(f);return[(.5-f)*t,m*It(d),m*Ee(d),f*t,.085*h]});for(const f of g){const h=n*(f<0?.737:1),d=(p,u,b=0)=>{const v=f>0?p:1-p,x=.825*c(v+.023*u)+.175*It(51*v+u*5),y=(.5-v)*t+.024*u*Ee(7.55*v+a+.83*u),k=-h*u+.022*u*u*Ee(9*v+a)+.005*u*x,L=l(v)+.017*u*x+.013*u*u+.014*Ee(u*b1+.11*a)*u;return[y,k,f*(L+b),v*t,h*u]};if(e.patch("terry",s,o,i,(p,u)=>d(p,u)),f<0)continue;for(const[p,u]of[[.018,.023],[.029,.038],[.046,.079],[.086,.095],[.101,.106]])e.patch("linen",r,o,1,(b,v)=>d(b,1-(u+v*(p-u))/n,.0019));const m=Oe(e,15,33);for(let p=0;p<m;p++){const[u,b,v]=d((p+.5)/m,1);e.rod("linen",s,[u,b+.003,v],[u+.004*Ee(p),b-.027-.005*It(p),v+.004],.003,Oe(e,3,5),.001)}}}function P5(e){e.tube("linen",Rr,[[-.004,-.126,.008],[-.015,-.093,-.015],[-.009,0,-.025],[0,.022,.001],[.01,0,.024],[.016,-.106,.018],[.004,-.126,.008]],.0032,Oe(e,15,26),Oe(e,4,6));const t=e.at(0,-.139,0,-.247,0,-.128);t.box("varnish",11495744,0,-.106,0,.038,.272,.018,.008,a1),t.torus("metal",j0,0,.012,.009,.007,.002,Oe(e,7,15),4,Y0),t.ball("varnish",Gc,0,-.271,.003,.067,.093,.022,Oe(e,10,18),a1);const n=Oe(e,2,4);for(let s=-n;s<=n;s++)for(let r=-n;r<=n;r++){if(s*s+r*r>n*n)continue;const a=.056*s/n,o=.078*r/n;t.rod("terry",(s+r)%2?Rr:no,[a,o-.271,.01],[1.06*a,1.06*o-.271,.046+.002*Ee(s+r)],.036/n,Oe(e,4,7),.042/n)}}function R5(e){const t=Oe(e,17,34);e.lathe("metal",lc,0,0,0,[[.048,0],[.051,.005],[.044,.014],[.037,.02],[.073,.045],[.083,.079],[.086,.112],[.081,.139],[.059,.17],[.029,.194],[.023,.229],[.028,.251],[.04,.259],[.042,.27],[.034,.275]],t,Y0),e.lathe("metal",j0,0,0,0,[[.039,.261],[.046,.267],[.046,.273],[.041,.277],[.031,.283],[.019,.294],[.011,.311],[.004,.313]],t,Y0),e.ball("enamel",Pr,0,.313,0,.014,.016,.014,Oe(e,7,12));for(const[r,a,o]of[[.08,.071,.014],[.087,.109,.008],[.068,.161,.007],[.029,.223,.012]])e.lathe("metal",j0,0,0,0,[[r-.004,a-o],[r,a-.5*o],[r,a+.5*o],[r-.004,a+o]],t);const n=[[.076,.096,0],[.112,.081,0],[.147,.114,0],[.142,.176,0],[.092,.214,0],[.063,.241,0],[.025,.236,0]];e.tube("metal",j0,n,.007,Oe(e,13,29),Oe(e,5,9),!1,Y0),e.ball("metal",j0,-.078,.109,0,.018,.029,.024,Oe(e,7,12));const s=[[.079,.106,.018,.18],[.111,.123,.016,.56],[.132,.151,.012,1.04],[.153,.193,.009,1.17],[.166,.228,.008,.92],[.181,.242,.01,.56],[.196,.24,.013,.028],[.201,.243,.015,.082],[.202,.243,.011,.082],[.193,.241,.008,.11],[.176,.229,.005,.62]];e.patch("metal",lc,Oe(e,8,14),s.length-1,(r,a)=>{const[o,i,c,l]=s[Math.round(a*(s.length-1))];return[-o+c*It(q*r)*Ee(l),i+c*It(q*r)*It(l),c*Ee(q*r),.082*r,.24*a]},Y0),e.rod("rubber",M5,[-.182,.234,0],[-.188,.236,0],.006,8);for(let r=0;r<12;r++)e.at(0,.132,0,q*r/12).patch("enamel",Pr,1,1,(o,i)=>[.009*(o-i),.014*(o+i-1),.084-.005*(o+i-1)])}function Ql(e){const t=Oe(e,14,26);e.lathe("metal",lc,0,0,0,[[.034,0],[.037,.006],[.064,.019],[.079,.042],[.081,.071],[.076,.076]],t),e.lathe("satin",q5,0,0,0,[[.075,.076],[.074,.051],[.066,.032],[.049,.017],[.002,.012]],t),e.lathe("metal",j0,0,0,0,[[.082,.067],[.085,.075],[.08,.081],[.073,.079],[.073,.073]],t,Y0);const n=e.at(.078,.055,0,0,0,-1.33);n.lathe("metal",j0,0,0,0,[[.014,-.006],[.017,.009],[.007,.034],[.008,.083]],9,Y0),n.lathe("varnish",Gc,0,0,0,[[.008,.064],[.012,.072],[.009,.129],[.014,.165],[.013,.173],[.001,.18]],t),n.rod("metal",j0,[0,.15,0],[0,.154,0],.013,10)}function I5(e){const t=Oe(e,20,40),n=e.at(0,.001);n.patch("enamel",no,t,2,(f,h)=>{const[d,m]=[[.003,.001],[.909,.001],[1,.029]][Math.round(2*h)];return[.223*d*Ee(q*f),m,.158*d*It(q*f),.97*f,.04*h]}),n.patch("metal",j0,t,1,(f,h)=>{const d=1-.026*h;return[.223*d*Ee(q*f),.029+.004*h,.158*d*It(q*f),.89*f,.007*h]},Y0),n.patch("enamel",no,t,2,(f,h)=>{const[d,m]=[[.974,.033],[.902,.005],[.003,.005]][Math.round(2*h)];return[.223*d*Ee(q*f),m,.158*d*It(q*f),.97*f,.04*h]});const s=n.at(.081,.005,.011);s.lathe("enamel",hc,0,0,0,[[.051,0],[.066,.014],[.067,.071],[.059,.083],[.059,.096],[.051,.096],[.05,.079]],t),s.lathe("metal",fc,0,0,0,[[.0675,.051],[.0675,.054],[.068,.055],[.068,.056]],t,Y0),s.patch("enamel",6047009,t,4,(f,h)=>{const d=.001+.052*h;return[d*It(f*q),.081+.004*Ee(2*q*f)*h-.011*(1-h),d*Ee(q*f),.24*f,.09*h]},{rough:.153});const r=e.at(.302,0,.074,.16);r.lathe("metal",j0,0,0,0,[[.059,0],[.063,.004],[.063,.018],[.057,.021],[.037,.022],[.031,.026],[.001,.025]],t,Y0),r.lathe("enamel",hc,0,0,0,[[.033,.026],[.029,.027],[.001,.027]],t);for(let f=0;f<7;f++)r.at(0,.027,0,f*q/7).patch("metal",fc,1,1,(d,m)=>[.006*(d-m),.001,.016+.009*(d+m-1)]);const a=n.at(-.037,.005,-.053);a.lathe("enamel",L5,0,0,0,[[.024,0],[.031,.005],[.031,.088],[.027,.096],[.015,.107],[.013,.123],[.017,.127],[.017,.134],[.011,.137]],t,{rough:.086}),a.rod("metal",j0,[0,.124,0],[0,.133,0],.018,t),a.rod("cork",Rr,[0,.134,0],[0,.148,0],.011,t,.013),a.lathe("linen",no,0,0,0,[[.0316,.019],[.0316,.072]],t);for(const f of[.023,.067])a.lathe("enamel",Ls,0,0,0,[[.032,f],[.032,f+.002]],t);const o=n.at(-.114,.044,.016,-.47);o.ball("terry",Rr,0,0,0,.067,.041,.048,Oe(e,14,24));const i=h0(517);for(let f=0;f<Oe(e,6,23);f++){const h=q*i(),d=.014+.012*i(),m=.02*i();o.ball("terry",f%3?13872738:14728575,.044*It(h),m,.034*Ee(h),d,d*.82,d,Oe(e,8,13))}const c=n.at(-.033,.023,.069,.122);c.box("enamel",Uc,0,0,0,.083,.034,.063,.014,{rough:.331,segments:Oe(e,1,2)});const l=c.at(0,.0174,0,0,-z);l.patch("enamel",Xl,t,1,(f,h)=>[.022*It(q*f)*(1+.095*h),.014*Ee(q*f)*(1+.147*h),0]);for(let f=-2;f<3;f++)l.at(0,0,0,0,0,f*.45).plane("enamel",Xl,0,.007,1e-4,.0016,.008)}function Jl(e,t,n,s,r,a){const o=Oe(e,16,36),i=Oe(e,7,14),c=(h,d,m)=>{const p=h-.5,u=t*p,b=11.78*h+a+1.11*d+1.22*Ee(15.4*h+3.45*d),v=.69*Ee(b)+.37*It(23.4*h+a+d)+.29*Ee(39.5*h-.483+3.78*d),x=Math.min(z,Math.max(0,(d-.364)/.036)),y=Math.max(0,d-.364-.036*z),k=y/n,L=.046+.009*v+m,M=Math.min(.364,d)+L*Ee(x)+.041*k*(.71+v),w=-.022+L*It(x)-y+.012*k*Ee(13.72*h+a);return[u+.052*k*Ee(6.1*p+a)+.015*Ee(4.71*d+a),w,M,h*t,d]},l=.364+.036*z+n;for(const[h,d,m]of[[0,.364,i],[.364,.364+.036*z,6],[.364+.036*z,l,i]])e.patch("terry",s,o,m,(p,u)=>c(p,h+(d-h)*u,0));for(const[h,d]of[[.015,.025],[.035,.061],[.07,.076],[.084,.091]])e.patch("linen",r,o,1,(m,p)=>c(m,l-d+(d-h)*p,.002));const f=Oe(e,17,34);for(let h=0;h<f;h++){const[d,m,p]=c((h+.5)/f,l,4e-4),u=.007*Ee(3.92*h);e.rod("linen",s,[d,m+.004,p],[d+u,m-.037-.006*It(h),p+.005],.0028,Oe(e,4,6),.0013)}}function Si(e,t,n){const s=Oe(e,14,28);e.at(0,0,0,0,z).lathe("terry",t,0,0,0,[[.079,-.14],[.087,-.129],[.089,-.07],[.087,.103],[.083,.13],[.078,.137]],s);for(const[r,a]of[[.051,.017],[.079,.009],[-.11,.017]])e.at(0,0,0,0,z).lathe("linen",n,0,0,0,[[.089,r],[.089,r+a]],s);for(const r of g)e.rod("terry",t,[0,0,r*.13],[0,0,r*.136],.082,s);e.patch("terry",t,Oe(e,43,92),3,(r,a)=>{const o=q*3.1*r,i=.008+.069*r+.008*a;return[i*Ee(o),i*It(o),.137+.003*Ee(a*b1),r*.75,.012*a]})}function j5(e,t){const n=Oe(e,20,36);function s(o){const i=It(o);return[Ee(o)*(.058+.017*i+.024*i*i)+.007*t*i,.139*i]}const r=[[.94,.045],[1,.048],[1,.063],[.96,.068],[.005,.068]];e.patch("varnish",Gc,n,4,(o,i)=>{const[c,l]=r[Math.round(i*4)],[f,h]=s(o*q);return[f*c,l,h*c,f*c,-h*c]},a1),e.patch("varnish",Zl,n,1,(o,i)=>{const[c,l]=s(q*o),f=i?.94:.01;return[c*f,.045,l*f,c*f,l*f]},a1);for(const o of[-.094,.063])e.box("varnish",Zl,0,.024,o,.084,.046,.026,e.compact?0:.003,a1),e.box("metal",j0,0,.009,o,.0846,.005,.0266);for(const o of g)e.patch("metal",j0,n,1,(i,c)=>{const[l,f]=s(i*q),h=.799+.102*o+.031*c;return[l*h,.0686,f*h,l*h,f*h]},Y0);function a(o,i,c){const l=b1*(o-.5);return[(.061+.002*i+c)*Ee(l),.057+(.068+c)*It(l),.025+.053*i+.005*It(l),o*.2,i*.053]}e.patch("velvet",Ls,n,2,(o,i)=>a(o,i,0));for(const o of[.035,.89])e.patch("linen",Rr,n,1,(i,c)=>a(i,o+.077*c,.0013));for(let o=-3;o<=3;o++){const i=o*.274;e.at(.062*Ee(i),.057+.069*It(i),.051+.005*It(i),0,0,-i).patch("enamel",no,1,1,(l,f)=>[.006*(l-f),.001,.012*(l+f-1)])}}function A5(e){const t=h0(1563);for(let n=-2;n<=2;n++){if(e.compact&&Ti(n)===2)continue;const s=e.at(0,.012,0,.15*n,0,.094+.046*Ti(n)),r=.374+.09*t();s.rod("timber",7291941,[0,0,0],[r,0,0],.0036,5,.0013);for(let a=0;a<7;a++){const o=.085+a*(r-.091)/6,i=(a*.561+.163*n+.12*t())*b1;for(const c of g){const l=s.at(o,0,0,.355*c,c*(.22+.51*Ee(.82*i))),f=[7704954,6520672,9215349,10466718][(a+n+2)%4],h=.016+.007*t(),d=c*(.036+.029*t()),m=l.pose.elements,p=e.pose.elements[13];l.patch("leaf",f,2,Oe(e,3,7),(u,b)=>{const v=h*(2*u-1)*(.076+.924*k5(1-(1-2*b)**2)),x=.009*Ee(b*b1)-.006*Ti(2*u-1),y=d*b,k=m[1]*v+m[5]*x+m[9]*y+m[13]-p,L=Math.max(0,.001+.003*b**4-k);return[v,x+L/m[5],y,u,b]},{rough:.413})}}}for(let n=0;n<3;n++)e.at(.048+n*.004,.021,0,z).torus("linen",no,0,0,0,.022,.0025,Oe(e,8,14),4)}function C5(e,t){const n=t.at(-2.825,.444);Jl(n.at(-.22,0,.158),.684,.283,no,Ls,1.81),R5(n.at(.358,0,.217,-.228)),Ql(n.at(.569,0,.35,-.265));const s=e.at(-2.825,.444);for(const a of g)Si(s.at(.393+a*.088,.089,.228,-.049),a>0?Pr:cc,a>0?no:Uc);Si(s.at(.392,.241,.243,.073),no,Ls);for(const a of g)j5(e.at(-2.82+.088*a,0,.859+a*.053,.068*a+.173),a);const r=e.at(.832,.444,.29,.026);I5(r),A5(e.at(-.482,.444,.354,.16)),Jl(t.at(.675,.444,.156),.547,.195,12173218,Pr,2.11),Ql(e.at(-4.69,.444,.307,.411));for(const a of[-1,0,1])Si(t.at(4.85+a*.18,.533,.278,.034*a),cc,a===1?hc:Rr)}const{PI:Mt,sin:qt,cos:t0,sqrt:Ts,abs:V0,hypot:x1}=Math,ts=17.77,ns=-13.79,dc=5.86,d0=11.3,Dn=dc/2,Wc=d0/2,Ss=2.16,os=1.02,K0=15787469,Eo=13226432,g1=6787971,lo=2454377,mc=1275767,mr=1462634,ha=1130826,H0=1058865,At=9593649,ge=14133862,Fe=15387273,D5=4797218,pc=16768414,y1=8512991,Ua={fx:160,size:1,rough:.163},De={fx:161,size:1,rough:.172},Z={fx:169,size:1,rough:.18,metal:.82},_3={fx:170,size:0,rough:.186},Yc={fx:148,size:1,rough:.183},as=[];for(const e of g){for(const t of g)as.push([[ts+e*2.628,1.71,ns+t*1.74,.205],[.298,.155,.063,4.21]]);as.push([[ts,2.72,ns+e*3.654,.24],[.731,.404,.156,5.67]]),as.push([[ts,.402,ns+e*.745,.211],[.095,.591,.537,4.42]])}function M0(e,t,n,s,r,a,o=0,i=q){const c=s.length-1;e.patch(t,n,r,c,(l,f)=>{const[h,d]=s[Math.round(c*f)],m=o+(i-o)*l;return[h*qt(m),h*t0(m),d,m*h,h+d]},a)}function $5(e){const t=e.at(0,0,0,0,-z);t.box("granite",H0,0,0,-.068,dc,d0,.131);const n=[10791841,10265756,11449256,11318698,11055273,10530215],s=dc/8,r=d0/16;for(let o=0;o<8;o++)for(let i=0;i<16;i++)t.at(s*(o-3.5),r*(i-7.5),0,0,0,o%2*Mt).plane("granite",n[(o*3+i*7)%6],0,0,0,s-.003,r-.003,De);for(const o of g){const i=t.at(0,0,0,0,0,o>0?0:Mt),c=Dn-.691;i.plane("granite",H0,c,0,9e-4,.218,d0-.82,De);for(const f of[-.12,.12])i.plane("metal",ge,c+f,0,.001,.013,d0-.82);i.plane("tile",g1,c,0,.0015,.18,d0-.86,Yc),i.plane("rubber",H0,c,0,.002,.111,d0-.89);for(const f of[-.059,.059])i.plane("metal",ge,c+f,0,.0028,.011,d0-.89);const l=e.compact?216:380;for(let f=0;f<l;f++)i.plane("metal",f%7?At:ge,c,(d0-.89)*((f+.5)/l-.5),.0036,.111,.57*(d0-.89)/l,Z)}const a=e.compact?64:160;for(const[o,i,c,l,f]of[["granite",ha,.86,1.888,De],["metal",ge,1.888,1.9],["tile",lo,1.9,2.003,Ua],["granite",H0,2.003,2.034,De],["metal",Fe,2.034,2.047]])M0(t,o,i,[[c,.001],[l,.001]],a,f);for(let o=0;o<16;o++){const i=t.at(0,0,.0021,0,0,o*q/16),c=o%2?1.646:1.865;for(const l of g)i.patch("granite",l<0?o%2?lo:Eo:o%2?ge:g1,1,2,(f,h)=>{const d=Math.round(2*h),m=d===1?.196:.003,p=d===0?1.05:d===1?1.414:c;return[l*(l<0?1-f:f)*m,p,0,f*m,p]},De),i.patch("metal",Fe,1,1,(f,h)=>[l*((l<0?1-f:f)*.012+.203*(1-h)),1.414+h*(c-1.406),3e-4,f*.012,h*.47],Z);o%2&&i.at(0,1.764,2e-4,0,0,z/2).plane("metal",ge,0,0,0,.047,.047,Z)}}function F5(e){const t=e.compact?24:72,n=[0];for(let o=0;o<t;o++){const i=Mt*((o+.5)/t-.5);n.push(n[o]+Mt/t*x1(Dn*t0(i),os*qt(i)))}const s=(o,i=0)=>[(Dn-i)*qt(o),Ss+(os-i)*t0(o)];e.patch("tile",1602170,t,1,(o,i)=>[...s((o-.5)*Mt),(i-.5)*d0,n[Math.round(o*t)],i*d0],Ua);const r=(o,i,c,l,f)=>{const h=l.length-1;e.patch(i,c,t,h,(d,m)=>{const[p,u]=l[Math.round(m*h)];return[...s((d-.5)*Mt,u),o+p,n[Math.round(t*d)],p+u]},f)};for(const o of g)for(const i of[1.74,3.91,Wc-.127]){const c=o*i;r(c,"granite",H0,[[-.088,-.006],[-.088,.041],[.088,.041],[.088,-.006]],De),r(c,"granite",K0,e.compact?[[-.061,.04],[-.053,.082],[.053,.082],[.061,.04]]:[[-.061,.04],[-.061,.068],[-.053,.082],[.053,.082],[.061,.068],[.061,.04]],De),r(c,"metal",Fe,[[-.011,.0825],[.011,.0825]],Z);for(const l of[-.112,.112])r(c,"metal",ge,[[l-.009,.01],[l+.009,.01]])}for(const o of g)for(const i of[.178,.91,1.346]){const c=i*o,l=(f,h,d,m,p)=>e.patch(f,h,4,1,(u,b)=>[...s(c+(u-.5)*d,m),d0*(b-.5),u*d*Dn,b*d0],p);l("tile",ha,.059,.008,Yc),l("metal",Fe,.006,.013,Z)}const a=h0(27146);for(let o=-10;o<=10;o++){const i=o*.128;if(V0(o)===7||V0(o)===1)continue;const[c,l]=s(i,.009),f=-Math.atan2(os*qt(i),Dn*t0(i));for(let h=-10;h<=10;h++){const d=(h+.5*(V0(o)%2))*.504;if(V0(V0(d)-1.74)<.217||V0(V0(d)-3.91)<.203||V0(d)>5.32)continue;const m=!(o%3||h%3);if(!m&&a()<(e.compact?.73:.53))continue;const p=e.at(c,l,d,0,0,f).at(0,0,0,0,z),u=(m?.081:.023)*(1+.31*a());if(m){const b=(v,x,y,k,L,M,w)=>{p.patch(v,x,16,1,(P,D)=>{const T=P*q,S=(Math.round(16*P)%2?.46:1)*u*(D?k:y);return[S*qt(T),S*t0(T),D?M:L]},w)};b("metal",ge,.66,1,.004,.011,Z),b("metal",At,1,1,.011,-.016),b("lamp",pc,.006,.66,.008,.004,{glow:4.6})}else{const b=e.compact?5:9;M0(p,"metal",At,[[u*.55,.005],[u,.008],[u,-.014]],b),M0(p,"lamp",o%2?pc:11862015,[[1e-4,.004],[u*.556,.005]],b,{glow:1.6+a()*2.9})}}}}function O5(e){const t=e.compact?8:16,n=e.at(0,1.71,.302);n.box("metal",At,0,0,-.133,.092,.475,.047),n.box("metal",D5,0,0,-.107,.065,.494,.009),n.rod("lamp",pc,[0,-.169,0],[0,.169,0],.066,t,.066,{glow:6.2});for(const s of g){const r=n.at(0,.162*s,0,0,s>0?0:Mt);r.lathe("metal",ge,0,0,0,e.compact?[[.081,-.004],[.078,.023],[.025,.046]]:[[.078,-.006],[.084,0],[.084,.008],[.074,.011],[.074,.026],[.049,.031],[.025,.049],[.018,.049]],t,Z),n.box("metal",At,0,.18*s,-.077,.062,.03,.154),r.rod("metal",Fe,[0,.042,0],[0,.104,0],.026,t,.004)}for(let s=-2;s<=2;s++){const r=s*.874;n.rod("metal",ge,[.07*qt(r),-.166,.07*t0(r)],[.07*qt(r),.166,.07*t0(r)],.004,e.compact?4:7)}}function B5(e){const t=e.compact?16:32;e.lathe("metal",At,0,0,0,[[.022,.217],[.022,.402],[.055,.413],[.062,.432],[.154,.442],[.154,.464]],t),e.lathe("lamp",16768680,0,0,0,[[.019,-.186],[.157,-.147],[.219,-.056],[.219,.051],[.176,.095],[.174,.135],[.065,.191]],t,{glow:4.9}),e.lathe("metal",ge,0,0,0,[[.064,.181],[.082,.191],[.063,.209],[.027,.223],[.018,.223]],t,Z),e.lathe("metal",ge,0,0,0,[[.003,-.257],[.035,-.198],[.095,-.17],[.044,-.176]],t,Z);for(const[n,s]of[[.176,.112],[.225,.043],[.225,-.051],[.161,-.138]])e.lathe("metal",At,0,0,0,[[n-.013,s-.013],[n,s-.008],[n,s+.008],[n-.012,s+.012]],t);for(let n=0;n<12;n++){const s=e.at(0,0,0,q*n/12);if(s.patch("metal",ge,1,6,(r,a)=>{const[o,i]=[[.039,-.19],[.16,-.148],[.223,-.056],[.223,.051],[.18,.095],[.178,.135],[.066,.195]][Math.round(a*6)];return[.011*(r-.5),i,o,r*.011,a*.42]},Z),!e.compact){const r=s.at(0,0,0,Mt/12);r.patch("metal",ge,1,1,(a,o)=>[.049*(a-o),.047*(o+a-1),.224],Z),r.patch("enamel",lo,1,1,(a,o)=>[.032*(a-o),.032*(a+o-1),.225])}}}function _5(e,t){e.box("granite",H0,0,1.073,.048,.232,2.146,.104,0,De),e.box("granite",K0,0,1.131,.095,.188,1.978,.055,0,De);for(let n=-2;n<=2;n++)e.patch("granite",n===0?Eo:K0,e.compact?3:6,1,(s,r)=>{const a=(s-.5)*Mt;return[.035*n+.0175*qt(a),.264+1.674*r,.121+.018*t0(a),.018*a,1.674*r]},De);for(const[n,s,r,a,o,i]of[[.095,.19,.249,.174,ha,"granite"],[.192,.018,.254,.179,ge,"metal"],[.222,.044,.246,.156,K0,"granite"],[.25,.022,.229,.165,At,"metal"],[1.917,.021,.239,.145,ge,"metal"],[1.966,.077,.25,.157,ha,"enamel"],[2.022,.048,.251,.183,K0,"granite"],[2.048,.014,.254,.189,Fe,"metal"]])e.box(i,o,0,n,a/2,r,s,a,0,i==="granite"?De:i==="metal"?Z:{});t&&O5(e)}function Pi(e,t){const n=t>1.25,s=e.compact?18:36,r=t-.103,a=(f,h=0)=>{const d=Mt*(f-.5);return[(r+h)*qt(d),1.342+(.597+h)*t0(d)]};e.patch("tile",lo,s,1,(f,h)=>{const[d,m]=a(f),p=h?m:.382;return[d,p,.014,d,p]},Ua);const o=(f,h,d,m)=>{const p=d.length-1;e.patch(f,h,s,p,(u,b)=>{const[v,x]=d[Math.round(b*p)],y=u*Mt;return[...a(u,v),x,r*y,v+x]},m)};o("granite",H0,[[.051,.001],[.051,.054],[-.066,.054],[-.066,.011]],De),o("granite",Eo,[[-.025,.056],[-.015,.079],[.021,.079],[.037,.056]],De),o("metal",Fe,[[-.054,.047],[-.054,.061],[-.043,.066],[-.031,.063],[-.031,.051]],Z);const i=n?19:13,c=(f,h,d)=>{const[m,p]=a((f+.014+.972*h)/i,-.071),u=.084/x1(m,p-1.342),b=u+(1-u)*d,v=(.008+.033*d+.012*qt(d*Mt))*qt(h*Mt);return[m*b,1.342+b*(p-1.342),.023+v,h,d]};for(let f=0;f<i;f++){const h=f-(i-1)/2;e.patch("enamel",f%2?mc:h%4?mr:g1,e.compact?3:6,e.compact?2:4,(d,m)=>c(f,d,m),_3),!(f===0||!n&&e.compact)&&e.patch("metal",f%2?ge:Fe,e.compact?1:3,1,(d,m)=>{const[p,u]=c(f,-.01440329218106996,m),b=x1(p,u-1.342),v=(d-.5)*(.003+.006*m)/b;return[p+v*(u-1.342),u-v*p,.026+.003*qt(Mt*d),d*.009,m*b]},Z)}const l=e.at(0,1.344,.038);if(M0(l,"metal",ge,[[.004,.056],[.095,.038],[.127,.046],[.133,.011],[.139,-.03]],s,Z),M0(l,"metal",Fe,[[.115,.043],[.117,.05],[.123,.05],[.125,.044]],s,Z),n){for(const f of g)for(let h=0;h<3;h++){const d=f*(r-.095-.047*h);e.box(h===0?"metal":"enamel",h?mr:Fe,d,.915,.028,.025,.859,.033)}M0(l,"enamel",mr,[[.003,.059],[.097,.056],[.102,.034]],s);for(let f=0;f<8;f++)l.at(0,0,.06,0,0,f*cn).patch("metal",Fe,2,2,(d,m)=>{const p=.024-.022*V0(2*m-1);return[(2*d-1)*p,.021+.062*m,.008*(1-V0(2*d-1)),d*.041,m*.062]},Z);l.ball("enamel",mc,0,0,.064,.027,.027,.022,e.compact?7:12)}for(const[f,h,d,m]of[[.091,.143,"granite",H0],[.168,.014,"metal",ge],[1.32,.08,"tile",ha],[1.37,.016,"metal",ge],[1.259,.018,"metal",Fe]])e.box(d,m,0,f,d==="metal"?.04:.038,2*r,h,.051,0,d==="tile"?Yc:d==="granite"?De:Z);for(const f of[1.374,1.263])e.patch("metal",Fe,1,e.compact?2:5,(h,d)=>{const m=Mt*(d-.5);return[(2*h-1)*r,f+.005*qt(m),.063+.006*t0(m),2*h*r,d*.017]},Z)}function Ri(e,t){e.box("tile",mr,0,.198,.233,t-.044,.396,.455,0,Ua),e.box("metal",At,0,.338,.452,t-.027,.038,.059,0,Z),e.box("granite",H0,0,.055,.26,t-.018,.11,.493,0,De),e.box("metal",Fe,0,.11,.262,t-.013,.009,.494,0,Z),e.box("granite",K0,0,.444-.048,.281,t,.096,.522,e.compact?0:.017,De),e.box("metal",ge,0,.379,.542,t-.032,.008,.002,0,Z);const s=[[.443,.123],[.461,.094],[.496,.078],[.584,.059],[.632,.06],[.684,.081],[.711,.063],[.711,.012]];if(e.patch("granite",Eo,1,s.length-1,(r,a)=>{const[o,i]=s[Math.round(a*(s.length-1))];return[(r-.5)*t,o,i,r*t,o-i]},De),e.rod("metal",ge,[-t/2,.683,.08],[t/2,.683,.08],.007,e.compact?5:10,.007,Z),t>3.1){const r=e.at(0,.249,.464);r.box("rubber",H0,0,0,0,1.97,.095,.009);for(const o of g)r.box("metal",At,0,o*.044,.004,2,.017,.023);const a=e.compact?43:79;for(let o=-a;o<=a;o++)r.plane("metal",o%9?At:ge,.982*o/a,0,.012,.315/a,.072)}for(const r of g)e.patch("granite",Eo,1,s.length-2,(a,o)=>{const[i,c]=s[Math.round(o*(s.length-2))];return[r*t/2,i,(r>0?1-a:a)*(c-.014)+.014,c,i]},De),e.box("granite",lo,r*(t/2-.091),.444-.003,.281,.038,.007,.494,0,De);e.block(0,.271,t,.542,-.1,.49)}function V5(e,t){const n=e.at(0,0,t*Wc,t>0?Mt:0),s=-t*.27,r=e.compact?10:22,a=n.at(s,2.255);for(const o of[0,.041])a.patch("metal",o?At:ge,r*2,e.compact?1:3,(i,c)=>{const l=Mt*(i-.5),f=o+.016*c;return[qt(l)*(1.442+f),t0(l)*(.723+f),.024+.009*qt(Mt*c),i*3.49,c*.016]},Z);for(const o of g){const i=s+o*1.046,c=o*(Dn-.455),l=V0(i-c),f=n.at((i+c)/2);f.box("tile",mr,0,1.14,.011,l,2.28,.022,0,Ua);for(const p of g){const u=f.at(p*(l/2-.032));u.box("granite",Eo,0,1.119,.031,.067,2.238,.036,0,De),u.box("metal",Fe,0,1.111,.052,.011,2.228,.009)}for(const[p,u,b,v]of[[.067,.134,"granite",H0],[.147,.027,"metal",ge],[1.404,.063,"granite",K0],[1.45,.011,"metal",Fe],[2.229,.08,"granite",Eo],[2.268,.012,"metal",ge]])f.box(b,v,0,p,b==="metal"?.043:.041,l+(b==="metal"?.043:.04),u,.047,0,b==="granite"?De:Z);const h=f.at(0,1.851,.027),d=l>.99?.32:.268;M0(h,"metal",At,[[d-.037,.023],[d-.032,.049],[d,.057],[d+.018,.011],[d+.021,-.01]],r*2),M0(h,"metal",Fe,[[d-.018,.056],[d-.01,.062],[d-.003,.059]],r*2,Z),M0(h,"rubber",H0,[[1e-4,.004],[d-.029,.004]],r*2);for(let p=-10;p<=10;p++){const u=(d-.039)*p/10,b=Ts((d-.03)**2-u*u);h.at(0,u,.021,0,-.54).plane("metal",At,0,0,0,b*2,.018)}for(const p of g)h.at(p*.077).box("metal",ge,0,0,.032,.014,2*d-.087,.014);M0(h,"metal",ge,[[.002,.052],[.098,.047],[.108,.038],[.108,.03]],r),M0(h,"enamel",lo,[[.002,.059],[.071,.055],[.083,.046]],r),h.at(0,0,.063).patch("metal",Fe,2,2,(p,u)=>[.045*(p-u),.063*(p+u-1),.013*(1-V0(2*p-1))]),T5(f,l,t<0?o<0?0:1:o<0?2:3),f.box("granite",H0,0,.313,.028,l-.211,.179,.012,0,De);for(let p=-3;p<=3;p++){const u=f.at(p*(l-.28)/7,.313,.04,0,0,z*.5);u.plane("metal",ge,0,0,0,.059,.059),u.plane("granite",g1,0,0,.001,.039,.039,De)}}}function N5(e,t){const n=e.at(t*Dn,0,0,-t*z);n.box("tile",ha,0,Ss*.5,-.054,d0,Ss,.108,0,Ua),n.block(0,-.05,d0,.1,-.18,2.22);for(const[s,r,a,o,i]of[[2.092,.057,.096,K0,"granite"],[2.136,.03,.13,ha,"enamel"],[2.155,.017,.145,Fe,"metal"],[2.181,.041,.126,lo,"enamel"],[2.208,.017,.155,At,"metal"]])n.box(i,o,0,s,a*.5,d0,r,a,0,i==="granite"?De:{});for(const s of g){for(const r of[1.74,3.91,Wc-.127])_5(n.at(s*r),r===1.74);Pi(n.at(2.825*s),1.085),Pi(n.at(4.7165*s),.8065),Ri(n.at(4.7165*s),1.37)}Pi(n,1.74),Ri(n,3.235),Ri(n.at(-2.825),1.931)}const Kc={fx:162,size:1,rough:.048},cn=Mt/4,E5=e=>t0((e+cn*8.5)%cn-cn*.5);function U5(e){const t=(s,r,a,o)=>{for(let i=0;i<8;i++){const c=e.at(0,0,0,i*cn),l=a.length-1;c.patch(s,r,1,l,(f,h)=>{const[d,m]=a[Math.round(h*l)],p=(2*f-1)*d*Math.tan(cn*.5);return[p,m,d,p,m-d]},o)}};t("granite",H0,[[1.102,0],[1.102,.065],[1.086,.08],[1.058,.08],[1.058,.152]],De),t("metal",ge,[[1.06,.092],[1.07,.098],[1.07,.109],[1.06,.115]],Z),t("granite",Eo,[[1.046,.133],[1.095,.154],[1.095,.174],[1.079,.19]],De),t("tile",mc,[[1.079,.185],[1.079,.372]],Ua),t("metal",At,[[1.064,.354],[1.114,.365],[1.117,.381],[1.121,.388]],Z),t("granite",K0,[[1.079,.388],[1.128,.388],[1.146,.415],[1.146,.477],[1.14,.487],[1.13,.492],[1.117,.492],[1.032,.492],[1.021,.492],[1.009,.486],[1.004,.475],[1.004,.413],[1.029,.396],[1.032,.332]],De),t("metal",Fe,[[1.145,.422],[1.149,.426],[1.149,.435],[1.145,.439]],Z),t("metal",At,[[1.048,.491],[1.049,.493],[1.058,.493],[1.059,.491]],Z),t("metal",Fe,[[1.066,.493],[1.069,.493]],Z);for(let s=0;s<8;s++){const r=e.at(0,0,0,s*cn);for(const a of g)r.rod("metal",Fe,[.416*a,.188,1.079],[.416*a,.372,1.079],.009,e.compact?5:9,.009,Z);for(let a=-2;a<=2;a++){const o=r.at(a*.15,.274,1.081);if(M0(o,"metal",ge,[[.059,.006],[.065,.011],[.073,.008],[.073,-.003]],4,Z),o.patch("granite",a%2?g1:ha,2,2,(i,c)=>{const l=2*i-1,f=2*c-1;return[(l-f)*.031,(l+f)*.031,.006+.005*(1-V0(l))*(1-V0(f)),l*.042,f*.042]},De),!a){for(let i=0;i<8;i++)o.at(0,0,.011,0,0,i*cn).patch("metal",Fe,2,1,(l,f)=>{const h=.009+.03*f,d=.003+.004*f;return[(2*l-1)*d,h,.002*qt(l*Mt)-.003*f,l*.011,h]},Z);o.ball("metal",Fe,0,0,.012,.012,.012,.007,e.compact?5:8,Z)}}for(const a of g){const o=r.at(a*.38,.4936,1.082,0,-z,z/2);o.plane("metal",Fe,0,0,0,.052,.052,Z),o.plane("granite",lo,0,0,7e-4,.04,.04,De)}r.block(0,.563,.951,1.166,-.19,.49)}e.at(0,.437,0,0,-z).patch("enamel",y1,16,1,(s,r)=>{const a=s*q,o=(r?1.004:.14)/E5(a),i=o*qt(a),c=o*t0(a);return[i,c,0,i,c]},Kc);for(const s of g){const r=e.at(0,.402,.745*s,0,-z);M0(r,"metal",At,[[.063,.011],[.081,.016],[.099,.009],[.099,-.074]],16),M0(r,"lamp",7798776,[[.001,.021],[.063,.011]],16,{glow:6})}}function G5(e){const t=e.compact?24:56;if(e.lathe("granite",K0,0,0,0,[[.261,.418],[.257,.482],[.226,.512],[.185,.525],[.185,.547],[.142,.559],[.132,.623],[.14,.677],[.196,.694]],t,De),e.lathe("metal",Fe,0,0,0,[[.186,.519],[.197,.53],[.197,.544],[.187,.55]],t,Z),e.lathe("metal",ge,0,0,0,[[.144,.667],[.18,.683],[.19,.689],[.19,.707],[.164,.731]],t,Z),!e.compact)for(let r=0;r<18;r++)e.at(0,0,0,q*r/18).patch("granite",K0,4,4,(o,i)=>{const[c,l,f]=[[.146,.555,.011],[.139,.58,.017],[.132,.622,.017],[.14,.67,.018],[.146,.678,.008]][Math.round(4*i)],h=(o-.5)*Mt;return[f*qt(h),l,c+.014*t0(h),.045*o,.122*i]},De);const n=[[.164,.716,0],[.194,.748,.031],[.305,.781,.042],[.379,.836,.026],[.408,.899,.004],[.413,.956,0]];e.patch("granite",Eo,e.compact?48:96,n.length-1,(r,a)=>{const[o,i,c]=n[Math.round(a*(n.length-1))],l=r*q,f=o+c*(1-t0(24*l))*.5;return[f*qt(l),i,f*t0(l),l*.38,i]},De),e.lathe("metal",ge,0,0,0,[[.41,.909],[.423,.917],[.423,.932],[.417,.936],[.408,.938]],t,Z),e.lathe("granite",K0,0,0,0,[[.413,.936],[.427,.946],[.427,.964],[.413,.976],[.396,.976],[.392,.968],[.392,.936]],t,De),e.lathe("metal",ge,0,0,0,[[.426,.948],[.429,.951],[.43,.957],[.429,.963],[.426,.964]],t,Z);const s=e.at(0,.963,0,0,-z);M0(s,"enamel",y1,[[.061,0],[.394,0]],t,Kc),e.lathe("metal",At,0,0,0,[[.106,.952],[.096,.988],[.061,1.017],[.042,1.084],[.057,1.151],[.066,1.17],[.071,1.204],[.06,1.241],[.026,1.263]],t,Z),e.lathe("metal",Fe,0,0,0,[[.063,1.146],[.069,1.154],[.069,1.164],[.061,1.172]],t,Z),e.lathe("metal",Fe,0,0,0,[[.029,1.254],[.04,1.26],[.042,1.27],[.038,1.274]],t,Z),e.ball("enamel",lo,0,1.281,0,.039,.049,.039,e.compact?9:18,{rough:.121}),e.lathe("metal",Fe,0,0,0,[[.018,1.322],[.019,1.33],[.005,1.35],[.001,1.352]],e.compact?8:16,Z);for(let r=0;r<8;r++){const o=e.at(0,.941,0,cn*(r+.5)).at(0,0,0,0,z);if(o.lathe("metal",At,0,0,0,[[.034,.413],[.037,.429],[.029,.439],[.029,.443],[.034,.448],[.034,.457],[.031,.462],[.016,.462],[.016,.437]],e.compact?8:16,Z),o.lathe("metal",Fe,0,0,0,[[.032,.449],[.036,.452],[.036,.455],[.033,.458]],e.compact?8:16,Z),e.compact||o.patch("metal",ge,40,3,(c,l)=>{const[f,h]=[[.044,.399],[.048,.426],[.039,.436],[.029,.438]][Math.round(3*l)],d=q*c,m=f+.003*t0(10*d);return[m*qt(d),h,m*t0(d),.24*c,.041*l]},Z),r%2)continue;e.at(0,1.211,0,cn*r,z).lathe("metal",ge,0,0,0,[[.013,.059],[.015,.074],[.007,.074],[.007,.053]],e.compact?6:11,Z)}}function W5(e){const t=e.at(0,0,.36),n=t.compact?20:40;t.lathe("granite",lo,0,0,0,[[.206,0],[.206,.061],[.183,.081],[.144,.091],[.105,.29],[.149,.387],[.176,.416]],n,De),t.lathe("metal",ge,0,0,0,[[.118,.288],[.129,.3],[.12,.31]],n),t.lathe("granite",K0,0,0,0,[[.149,.388],[.193,.409],[.253,.445],[.295,.51],[.309,.581],[.304,.632],[.333,.644],[.333,.683],[.321,.697],[.285,.697],[.269,.675],[.269,.62]],n,De),t.lathe("metal",Fe,0,0,0,[[.334,.656],[.334,.665]],n,Z),M0(t.at(0,.66,0,0,-z),"enamel",y1,[[5e-4,0],[.271,0]],n,Kc);for(let a=0;a<16;a++)t.at(0,0,0,a*cn/2).patch("enamel",a%2?2720384:mr,t.compact?3:7,6,(i,c)=>{const[l,f,h]=[[.177,.4,.003],[.25,.437,.026],[.299,.511,.05],[.316,.577,.055],[.315,.604,.043],[.31,.625,.023],[.306,.637,.002]][Math.round(6*c)],d=(2*i-1)*h;return[d,f,Ts(l*l-d*d)+.017*qt(i*Mt)*qt(c*Mt),i,c]},_3);t.lathe("metal",ge,0,0,0,[[.21,.414],[.241,.427],[.244,.434],[.229,.435]],n,Z),t.lathe("metal",Fe,0,0,0,[[.299,.618],[.31,.627],[.309,.636],[.301,.639]],n,Z),e.block(0,.36,.667,.664,-.1,.702);const s=e.at(0,1.223),r=e.compact?10:19;s.at(0,0,0,0,z).lathe("metal",At,0,0,0,[[.088,.014],[.088,.071],[.073,.084],[.039,.086],[.029,.131],[.02,.176],[.021,.197]],r,Z),s.tube("metal",ge,[[0,0,.186],[0,0,.249],[0,-.015,.276],[0,-.041,.281]],.018,t.compact?6:12,t.compact?6:10,!1,Z),s.lathe("metal",Fe,0,0,.281,[[.013,-.045],[.023,-.045],[.023,-.031],[.018,-.024]],r,Z),s.lathe("metal",At,0,0,.186,[[.025,-.018],[.031,.018],[.02,.027],[.015,.064],[.009,.071],[.009,.113]],r);for(const a of[0,z]){const o=s.at(0,.107,.186,a+.31);o.rod("metal",ge,[-.052,0,0],[.052,0,0],.006,8);for(const i of g)o.ball("enamel",K0,i*.054,0,0,.012,.012,.012,t.compact?5:9)}s.ball("metal",Fe,0,.112,.186,.018,.012,.018,t.compact?7:11)}function Y5(e){const t=e.motion(71),n=t.compact,s=h0(17),[r,a,o,i]=(n?[[4,3],[6,3],[8,4],[10,6]]:[[5,3],[8,5],[12,7],[16,11]]).map(([f,h])=>new _i(1,f,h).deleteAttribute("uv")),c=(f,h,d,m,p,u,b)=>{const v=(p>=8&&p<12?.62:1)*(.008+.031*u*u),x=p===14?i:b>=3?r:v>.022?i:v>.012?o:a;f.mesh("glass",y1,x,h,d,m,.006,.006,.006,{fx:163,metal:p/255,ox:u,oy:b})};function l(f,h,d,m,p,u,b){const v=n?5:8,x=n?9:16,y=h>=12?.128:0,k=M=>[0,m-M*(y+(u-y)*M),d+p*M];f.patch("glass",y1,v,x,(M,w)=>{const P=q*M,D=y+2*(u-y)*w,T=x1(D,p),S=b*Ts(x1(p,y)/T),[,R,C]=k(w);return[S*t0(P),R+S*qt(P)*p/T,C+S*qt(P)*D/T,M,w]},{fx:163,metal:h/255,size:0});const L=h<8?9:h<12?5:10;for(let M=0;M<L;M++){const w=(M+.28+.44*s())/L,P=s();(!n||M%2===0)&&c(f,...k(w),h,P,2+w)}for(let M=0;M<5;M++){const w=(M+s())/5,P=s();(!n||M%3===0)&&c(f,...k(1),h,P,3+w)}}for(let f=0;f<8;f++)l(t.at(0,0,0,(f+.5)*cn),f,.46,.941,.279,.504,.012),f%2===0&&l(t.at(0,0,0,f*cn),8+f/2,.073,1.211,.149,.248,.0058);for(const f of g)l(t.at(f*2.57,0,f*2.825,-f*z),f<0?12:13,-.079,1.179,.079,.519,.011);for(const{x:f,z:h,seed:d,phase:m}of qh){const p=Ss+os*Ts(1-(f/Dn)**2)-.007;c(t,f,p,h,14,d,4+m)}}const K5=`
void orbitBathJets(inout vec3 p,inout vec3 n,float t,float rise,float age){
  float id=round(finish.z*255.);
  bool stream=uv.y<1.5;
  float seed=stream?fract(.61803399*id):uv.x;
  float phi=6.2831853*seed;
  vec3 axis=vec3(0.,1.,0.);
  float radius=0.,stretch=1.;
  if(id>13.5){
    // The condensate accelerates only during the final fraction of each
    // cycle. When gravity fails the still attached bead lets go.
    p-=n*.006;
    float rate=.114+.046*seed;
    float u=fract(uv.y+t*rate);
    float drop=clamp(1.-(1.-u)/(.748*rate),0.,1.);
    float h=p.y-.437;
    float loose=age> -1.5?1.:smoothstep(.06+.28*seed,.37+.28*seed,rise);
    float release=smoothstep(-.85+.29*seed,.1+.44*seed,age);
    float d=.26+.52*seed+.052*sin(t*.7+phi);
    float restart=.67+.26*seed;
    if(age>restart)loose=0.;
    p.y-=.009+mix(drop*drop*h,mix(d,h,release*release),loose);
    p.xz+=loose*.125*vec2(sin(t*.57+phi),cos(t*.79+2.*phi));
    radius=mix(.011*smoothstep(.02,.82,u),.018+.015*seed,loose);
    radius*=1.-smoothstep(-.06+.44*seed,.1+.44*seed,age)*(1.-smoothstep(restart,restart+.42,age));
    stretch=1.+(1.-loose)*(.41+.79*drop);
  }else{
    bool upper=id>=8.&&id<12.,tap=id>=12.;
    float a=(upper?(id-8.)*2.:id+.5)*.785398163;
    float side=id<13.?-1.:1.;
    vec2 origin=vec2(17.77,-13.79)+(tap?side*vec2(2.57,2.825):vec2(0.));
    vec2 outwards=tap?vec2(-side,0.):vec2(sin(a),cos(a));
    vec2 tangent=vec2(outwards.y,-outwards.x);
    float start=tap?-.079:upper?.073:.46;
    float run=tap?.079:upper?.149:.279;
    float h=tap?1.179:upper?1.211:.941;
    float fall=tap?.519:upper?.248:.504;
    float kick=tap?.128:0.;
    float phase=fract(.61803399*id);
    float begin=tap?(id<13.?.34:.48):.2+.33*phase;
    float loose=smoothstep(begin,begin+.25,rise);
    // Hold off the pressure until the main wave has struck the pool.
    float resume=smoothstep(.26+.54*phase,1.01+.44*phase,age);
    if(age> -1.5)loose=1.;
    float pressure=1.-loose*(1.-resume);
    if(stream){
      if(pressure<=0.){p=vec3(origin.x,h,origin.y);return;}
      float u=uv.y*(age>0.?sqrt(pressure):1.);
      float r=kick+2.*u*(fall-kick),d=length(vec2(r,run));
      float wave=24.*u-t*(17.+3.7*phase)+phi;
      float width=(tap?.011:upper?.0058:.012)*sqrt(length(vec2(run,kick))/d);
      width*=pressure*(1.+.07*sin(wave)+.064*u*cos(wave*2.11));
      vec2 q=vec2(cos(6.2831853*uv.x),sin(6.2831853*uv.x));
      vec2 across=q.x*tangent+q.y*r/d*outwards;
      n=normalize(vec3(across.x,q.y*run/d,across.y));
      p.xz=origin+outwards*(start+u*run)+tangent*(.002*u*sin(wave*.63));
      p.y=h-u*(kick+u*(fall-kick));
      p+=n*width;
      return;
    }
    float b=fract(uv.y);
    if(uv.y<3.){
      // Break each stream into its own parcels. Their outward velocity
      // remains visible through the transition, with a slower thermal drift.
      float release=smoothstep(-1.21+.35*seed,-.11+.35*seed,age);
      float v=loose*(1.-resume);
      float swing=.78*t+phi+3.4*b;
      float breadth=tap?.072:upper?.048:.147;
      vec2 d=outwards*(start+run*b+breadth*v*(.72+.35*sin(swing)));
      p.xz=origin+d+tangent*breadth*v*cos(.673*t+phi);
      float y=h-b*(kick+b*(fall-kick))+v*(.17+.34*seed+.106*sin(swing*.71));
      p.y=mix(y,h-fall,release*release);
      radius=(upper?.62:1.)*(.008+.031*seed*seed)*v*(1.-smoothstep(.88,1.,release));
      axis=normalize(vec3(.38*cos(swing),1.,.34*sin(swing)));
      stretch=1.+.174*sin(2.*swing)+.48*(1.-v);
    }else{
      // Small ballistic crowns, phased by each nozzle's own pressure.
      float high=.012+.043*seed,period=sqrt(.816*high);
      float v=fract(b+t/period);
      p.xz=origin+outwards*(start+run)+vec2(sin(phi),cos(phi))*(.027+.054*b)*v;
      p.y=h-fall+4.*high*v*(1.-v);
      radius=(.0017+.0029*b)*pressure*smoothstep(0.,.11,v)*(1.-smoothstep(.87,1.,v));
      stretch=1.+1.52*abs(1.-2.*v);
    }
  }
  // The detached beads conserve volume as the capillary mode swells
  // across one axis. Apply the inverse stretch to their shading normals.
  vec3 along=axis*dot(axis,n),across=n-along;
  float squeeze=uv.y<3.?inversesqrt(stretch):1.;
  p+=radius*(across*squeeze+along*stretch);
  n=normalize(across/squeeze+along/stretch);
}
`;function Fu(e){const t=e.zone("hammam").at(ts,0,ns);$5(t),F5(t);for(const n of g)N5(t,n),V5(t,n),W5(t.at(n*Dn,0,2.825*n,-n*z)),B5(t.at(0,2.72,n*3.654));U5(t),G5(t),C5(t.at(-Dn,0,0,z),t.at(Dn,0,0,-z)),Y5(t)}const{PI:H5,cos:V3,sin:N3}=Math,L0=9851697,X0=12154440,Tt=5186844,Co=2759707,K=15977091,E=14066264,Be=10050869,_t=16049868,Je=15324857,Uo=12944499,En=8399667,D0=1201744,gt=3372396,g0=1062201,Go=1514011,Wo={fx:161,rough:.176},oo={fx:165,rough:.562},A=(e,t,n)=>e.compact?t:n;function Bn(e,t,n,s,r,a,o){const i=o.length-1,c=(l,f)=>{const h=s/2-l,d=r/2-l,m=Math.max(1e-4,a-(2-Math.SQRT2)*l);return[[-h+m,-d],[h-m,-d],[h,-d+m],[h,d-m],[h-m,d],[-h+m,d],[-h,d-m],[-h,-d+m]][f%8]};for(let l=0;l<8;l++)e.patch(t,n,1,i,(f,h)=>{const[d,m]=o[Math.round(i*h)],[p,u]=c(d,l+f);return[p,u,m,l%4===0?p:u,d]},{ox:l*.374,oy:l*.31,fx:t==="varnish"?122:0})}function Tn(e,t,n,s,r,a=.008){Bn(e,"metal",t,n,s,r,[[0,0],[a,0]])}function Js(e,t,n=5,s=K){const r=1.36/n;for(let o=-n;o<=n;o++){const i=e.at(0,0,0,0,0,o*r),c=t*(1-.041*Math.abs(o)/n-.055*(o%2)**2);i.patch("metal",o%2?E:s,2,1,(l,f)=>{const h=.155*t+f*(c-.155*t);return[(l-.5)*h*r*.71,h-.047*t*f*Math.abs(l-.5),0,l*t,f*t]})}const a=t>.19?12:A(e,6,8);e.rod("metal",Be,[0,0,-.001],[0,0,.003],.205*t,a),e.rod("metal",s,[0,0,.003],[0,0,.006],.154*t,a)}function E3(e){const t=A(e,6,12);for(const n of g)e.rod("metal",Be,[0,.072*n,-.003],[0,.072*n,.019],.018,t,.009),e.rod("metal",K,[0,.072*n,.019],[0,.072*n,.039],.0075,t),e.rod("metal",E,[0,.066*n,.034],[0,.086*n,.034],.0118,t,.009);if(e.rod("metal",E,[0,-.071,.034],[0,.071,.034],.0078,t),e.rod("enamel",g0,[0,-.047,.034],[0,.047,.034],.0092,t),!e.compact)for(const n of[-2,-1,1,2]){const s=Math.sign(n)*(.036+.005*Math.abs(n));e.rod("metal",K,[0,s,.034],[0,s+.0017,.034],.0097,t)}}function Ir(e,t,n,s,r,a,o){const i=$i(s,r,a),c=i.attributes.normal;for(let l=0;l<=r;l++){const f=l*(s+1),h=f+s,d=c.getX(f)+c.getX(h),m=c.getY(f)+c.getY(h),p=c.getZ(f)+c.getZ(h),u=Math.hypot(d,m,p);u>.001&&(c.setXYZ(f,d/u,m/u,p/u),c.setXYZ(h,d/u,m/u,p/u))}e.mesh(t,n,i,0,0,0,1,1,1,o)}function Do(e,t,n,s,r,a,o,i){const c=o.length-1,l=[0];for(let f=1;f<=c;f++)l.push(l[f-1]+Math.hypot(s*(o[f][0]-o[f-1][0]),o[f][1]-o[f-1][1]));Ir(e,t,n,a,c,(f,h)=>{const d=Math.round(c*h),[m,p]=o[d],u=q*f;return[s*m*N3(u),p,r*m*V3(u),u*(s+r)*.5,l[d]]},i)}function w1(e,t,n,s,r,a,o,i){const c=Array.from({length:i},(l,f)=>[s*N3(q*f/i),a,r*V3(q*f/i)]);e.tube(t,n,c,o,i,A(e,4,6),!0)}function Hc(e,t,n,s){const r=A(e,8,16);e.rod("varnish",Tt,[0,0,0],[0,s,0],n,r);for(const a of g){const o=a<0?0:s;e.rod("metal",E,[0,o,0],[0,o-a*.032,0],n+.006,r,n+.002),e.rod("metal",K,[0,o-a*.033,0],[0,o-a*.041,0],n+.003,r)}for(let a=-2;a<=2;a++)e.at(0,0,0,t*a*H5/6).box("metal",a===0?E:Be,0,s/2,n,.006,s-.067,.003)}const{PI:Z5,sin:Wn,cos:vn,pow:X5}=Math,U3=16051674,Q5=7444886,Ii=10966056,J5=7819635,e6=.821;function t6(e,t){e.box("varnish",Tt,0,.428,.499,.488,.685,.735),e.box("varnish",Co,0,.054,.483,.439,.108,.681),e.box("metal",E,0,.102,.489,.499,.022,.738);for(let n=0;n<3;n++){const s=e.at(0,.225+n*.211,.875);s.box("varnish",n===1?L0:X0,0,0,0,.452,.198,.034,.007,{ox:t+n*.73,oy:.138*n}),Tn(s.at(0,0,.018),E,.406,.157,.033,.004),E3(s.at(0,0,.018,0,0,z))}for(const n of g)e.compact||e.box("metal",Be,n*.238,.43,.877,.012,.637,.013);e.block(0,.515,.506,.806,-.09,.781)}function n6(e){e.box("varnish",Tt,0,1.402,.099,2.189,2.698,.198),e.box("enamel",g0,0,1.781,.202,2.018,1.845,.014,0,{rough:.353});const t=e.at(0,1.785,.21);Bn(t,"varnish",X0,2.213,1.906,.175,[[0,-.066],[.02,.021],[.037,.026],[.083,.024],[.1,.004]]),Tn(t.at(0,0,.027),E,2.141,1.836,.165,.023),Tn(t.at(0,0,.007),K,1.921,1.612,.128,.007);const n=t.at(0,-.336,.013),s=25;for(let r=0;r<s;r++){const a=(r+.5-s*.5)*(Z5/s),o=n.at(0,0,0,0,0,a),i=.866+.173*vn(a)**4-.042*(r%2);o.patch("enamel",r%2?D0:gt,4,2,(c,l)=>{const f=c-.5,h=.082+l*(i-.082-.53*f*f);return[h*f*.122,h,.009*l*(1-4*f*f),c,l]},{fx:170,size:0,rough:.186}),o.patch("metal",r%2?Be:K,2,1,(c,l)=>[(.008+.022*(c===.5?1:0))*(l-.5),.092+(i-.147)*c,.011])}for(const[r,a,o,i]of[[.161,.0125,Be,"metal"],[.149,.016,K,"metal"],[.13,.02,Je,"enamel"]])n.rod(i,o,[0,0,a-.006],[0,0,a],r,A(e,16,32));n.ball("enamel",14654304,0,0,.017,.097,.097,.017,A(e,13,24));for(const r of g)e.box("varnish",L0,1.066*r,1.522,.183,.074,1.856,.076),e.box("metal",K,1.066*r,1.528,.224,.013,1.893,.013)}function o6(e){n6(e);for(const t of g)t6(e.at(.719*t),t);e.box("varnish",L0,0,.686,.549,.967,.134,.634,0,{fx:122}),e.box("varnish",X0,0,.702,.884,.941,.102,.043,.006,{fx:122});for(const t of g){const n=e.at(.331*t,.693,.915);n.rod("metal",E,[0,0,-.012],[0,0,.009],.017,8,.007),n.ball("metal",K,0,0,.013,.016,.016,.013,8)}e.box("metal",E,0,.763,.567,1.965,.019,.728,.004),e.box("granite",_t,0,.797,.555,1.98,.048,.77,.01,Wo),e.box("metal",Be,0,.884,.235,2.012,.122,.046),e.box("granite",g0,0,.89,.244,1.979,.107,.044,.005,Wo),e.box("metal",K,0,.936,.259,1.985,.016,.021),e.block(0,.565,1.971,.736,-.06,.858),e.block(0,.089,2.186,.178,-.13,2.719)}function rs(e,t,n,s,r,a=!1){const o=A(e,14,26),i=[[.78,0],[1,.072],[1,.698],[.754,.819],[.365,.871]];for(let l=0;l<o;l++){const f=q*l/o,h=q*(l+1)/o;e.patch("glass",t,1,i.length-1,(d,m)=>{const[p,u]=i[Math.round(m*(i.length-1))];return[r*p*Wn(d?h:f),u*s,r*p*vn(d?h:f),r*q*(l+d)/o,u*s]},{fx:168,alpha:.224,rough:.052})}const c=.43+.183*Wn(313*r+s*5);e.rod("enamel",n,[0,s*.12,0],[0,s*c,0],.86*r,o,.86*r,{rough:.067,metal:.2});for(const l of[.096,.697])e.rod("metal",E,[0,l*s,0],[0,l*s+.002,0],r*1.01,o);if(e.rod("metal",K,[0,.851*s,0],[0,s,0],.44*r,o,.352*r),a){const l=s+.005;e.rod("metal",E,[-.013,l,0],[.023,l,0],.006,o),e.rod("enamel",Go,[-.0135,l,0],[-.012,l,0],.003,6);const f=[[.021,l,0],[.06,l+.016,.008],[.098,l-.026,.06],[.104,.042,.096],[.117,.024,.077]];if(e.tube("linen",9657134,f,.005,A(e,9,17),5),e.ball("velvet",En,.148,.023,.059,.042,.023,.026,A(e,10,16)),e.rod("metal",K,[.179,.023,.047],[.192,.021,.042],.009,9,.007),!e.compact)for(let h=-4;h<=4;h++)e.tube("linen",Uo,[[.191,.022,.043],[.206,.005,.04+h*.001],[.225,.003,.035+h*.002],[.247,.0018,.03+h*.0029]],.0015,6,4)}else e.ball("enamel",n,0,s+.011,0,.029,.024,.016,A(e,12,20),{rough:.088,metal:.24}),e.torus("metal",K,0,s+.011,0,.025,.0019,A(e,13,24),4);e.box("paper",_t,0,.36*s,r,.913*r,.315*s,.002),Tn(e.at(0,.36*s,r+.0014),E,.797*r,.274*s,.003,.0012),e.at(0,.36*s,r+.0018,0,0,.7854).plane("metal",Be,0,0,0,.008,.008)}function a6(e){const t=A(e,16,32);for(const n of g){const s=e.at(.034*n,.027,0,-.042*n,-.096,-n*.217),r=Array.from({length:t},(a,o)=>{const i=o*q/t,c=vn(i),l=Wn(i);return[.029*c*(1+.109*l),.021*l+.009*X5(Math.max(0,c*n),3),0]});s.tube("enamel",4661793,r,.0028,t,5,!0),s.ball("glass",12097919,0,0,0,.027,.021,.0023,A(e,7,12),{alpha:.389,rough:.093}),s.box("metal",K,n*.03,.008,0,.009,.008,.005),e.tube("enamel",3677469,[[.067*n,.032,-.002],[.067*n,.031,-.013],[.041*n,.018,-.083],[.039*n,.009,-.103],[.029*n,.002,-.129]],.002,A(e,8,17),5)}e.tube("metal",K,[[-.008,.032,0],[0,.0365,.001],[.008,.032,0]],.0017,7,4)}function r6(e){const t=A(e,15,28),n=(a,o,i,c,l,f,h)=>a.rod(o,i,[0,c,0],[0,c+l,0],f,t,f,h);n(e,"metal",E,0,.016,.056),n(e,"enamel",Co,.015,.002,.052),n(e,"velvet",14323305,.017,.002,.046),e.box("metal",Be,0,.017,-.056,.038,.009,.01);const s=e.at(0,.017,-.056,0,-1.787).at(0,0,.056);n(s,"metal",E,0,.009,.056),n(s,"chrome",13554643,-.001,.001,.05,{rough:.054}),e.ball("terry",Je,.06,.036,.035,.049,.017,.048,A(e,13,24)),e.box("linen",Uo,.06,.052,.035,.093,.002,.019);const r=e.at(-.094);n(r,"enamel",Co,0,.037,.011),n(r,"metal",K,.036,.017,.011),n(r,"enamel",En,.053,.008,.007),r.patch("enamel",11741493,t,1,(a,o)=>{const i=.007*vn(q*a);return[i,.06+o*(.012-i*.73),.007*Wn(q*a)]}),r.at(0,.072,0,0,0,-.63).ball("enamel",11741493,0,0,0,.0086,.0011,.007,A(e,6,10)),e.rod("enamel",Co,[-.122,.011,.023],[-.14,.011,-.014],.011,t)}function s6(e){e.box("enamel",Ii,0,.004,-.016,.182,.008,.015,.003);for(const n of g)e.box("enamel",Ii,n*.088,.004,.006,.006,.008,.039,.002);const t=A(e,21,42);for(let n=0;n<t;n++){const s=((n+.5)/t-.5)*.167;e.rod("enamel",n%7===1?7815709:Ii,[s,.004,-.009],[s,.003,.023-.002*vn(7*n)],.00154,4,71e-5)}e.box("metal",K,0,.0083,-.017,.091,.001,.002)}function i6(e){const t=e.at(-.504,0,.51,.072);t.box("metal",Be,0,.007,0,.699,.014,.336,.007),t.box("enamel",gt,0,.016,0,.668,.006,.304),t.box("enamel",g0,0,.019,0,.64,.003,.279),rs(t.at(-.116,.0205,-.042,.117),16373135,13201952,.172,.057,!0),rs(t.at(-.236,.0205,.073,-.198),12771284,2391669,.085,.044),rs(t.at(.21,.0205,.026,-.296),14989998,11158086,.127,.053),r6(e.at(.341,0,.742,.062)),a6(e.at(-.054,0,.811,-.123)),s6(e.at(-.474,0,.811,.127));const n=e.at(.776,0,.428);n.lathe("enamel",U3,0,0,0,[[.056,0],[.063,.008],[.067,.073],[.058,.083],[.058,.092],[.053,.092],[.052,.032],[.001,.031]],A(e,12,28)),n.rod("metal",K,[0,.075,0],[0,.082,0],.066,A(e,18,36));for(let a=0;a<5;a++){const o=n.at(.029*Wn(a*1.18),.039,.027*vn(a*1.18),a*.793,a*.139-.244,a*.067-.135),i=.097+a*.017;o.rod("varnish",Tt,[0,0,0],[0,i,0],.0057,8,.009),o.rod("metal",K,[0,i,0],[0,i+.042,0],.009,8,.014),o.ball("velvet",a%2?12687727:7819331,0,i+.055,0,.017,.028,.017,A(e,6,10))}const s=e.at(.683,0,.732).motion(75),r=42;for(let a=0;a<r;a++){const o=q*a/r,i=.093+.018*vn(3*o),c=.0071+9e-4*Wn(o);s.ball("enamel",16180681,i*vn(o),c,.67*i*Wn(o),c,c,c,A(e,5,9),{rough:.156,metal:.19,size:0,ox:a*2+.25})}s.patch("metal",E,r,4,(a,o)=>{const i=Math.round(r*a)%r,c=q*i/r,l=.093+.018*vn(3*c)+.0011*vn(q*o);return[l*vn(c),.0071+9e-4*Wn(c)+.0011*Wn(q*o),.67*l*Wn(c),2*i+.5,o]},{size:0}),s.box("metal",K,.111,.008,0,.013,.013,.026,0,{size:0})}function c6(e){const t=e.at(-.164,0,.611),n=A(e,22,49);Do(t,"enamel",U3,.443,.247,n,[[.819,0],[.894,.011],[.987,.104],[1,.148],[.986,.163],[.94,.164],[.925,.155],[.84,.08],[.612,.037],[.289,.026],[.005,.021]]),w1(t,"metal",K,.436,.243,.144,.005,n),t.rod("chrome",11317673,[0,.02,0],[0,.028,0],.038,A(e,9,17)),t.rod("enamel",Go,[0,.028,0],[0,.029,0],.031,14);for(let o=-2;o<=2;o++){const i=.059*vn(o*.291);t.box("chrome",13817553,o*.01,.029,0,.004,.002,i)}const s=e.at(-.164,0,.321);s.rod("metal",E,[0,0,0],[0,.05,0],.044,14,.028),s.tube("chrome",K,[[0,.03,0],[0,.276,0],[0,.35,.059],[0,.344,.177],[0,.317,.233],[0,.258,.249]],.017,A(e,17,33),A(e,7,12)),s.rod("metal",E,[0,.269,.249],[0,.236,.249],.023,16),s.rod("rubber",Go,[0,.236,.249],[0,.235,.249],.016,10);for(const o of g){const i=s.at(o*.214,0,.021);i.lathe("metal",E,0,0,0,[[.045,0],[.044,.012],[.024,.029],[.014,.031],[.014,.127],[.021,.135],[.022,.152],[.001,.159]],A(e,8,16));for(let c=0;c<4;c++){const l=i.at(0,.14,0,c*z+.153);l.rod("chrome",K,[.007,0,0],[.061,0,0],.007,7,.011),l.ball("enamel",_t,.062,0,0,.012,.012,.012,A(e,5,9))}i.rod("enamel",o<0?Q5:En,[0,.156,0],[0,.16,0],.013,9)}const r=e.at(-.758,0,.65,-.24);Do(r,"enamel",g0,.123,.09,n,[[.84,0],[1,.031],[.916,.034],[.781,.01],[.002,.008]]),r.box("enamel",14861460,0,.031,0,.118,.042,.073,.02,{segments:2}),rs(e.at(.451,0,.412,.345),13951964,J5,.133,.048);const a=e.at(.667,0,.642,-.141);for(let o=0;o<2;o++){const i=a.at(0,o*.062,.001,-o*.076);i.box("terry",o===0?Je:gt,0,.031,0,.372,.062,.241,.021);for(const c of g){const l=.123+.013*c;i.box("linen",o===0?gt:Je,l,.062,0,.012,.001,.214),i.box("linen",o===0?gt:Je,l,.031,.121,.012,.036,.002)}}}function l6(e){const t=A(e,21,41),n=(s,r,a,o)=>e.lathe(s,r,0,0,0,a,t,o);n("varnish",Tt,[[.216,0],[.222,.022],[.202,.04],[.109,.067],[.071,.103],[.061,.201],[.097,.276],[.259,.321],[.26,.358]]),n("metal",K,[[.224,.009],[.224,.018],[.21,.037],[.197,.041]]),n("metal",E,[[.088,.079],[.081,.126],[.068,.142],[.089,.269]]),n("varnish",X0,[[.262,.317],[.268,.328],[.267,.38],[.226,.395]]),n("metal",K,[[.27,.331],[.271,.342]]),n("velvet",En,[[.249,.366],[.264,.382],[.272,.4],[.272,.448],[.256,.476],[.197,.486],[.089,.486],[.023,.467],[.003,.459]],oo),w1(e,"linen",Uo,.27,.27,.453,.004,t),e.ball("velvet",Uo,0,.467,0,.019,.009,.019,8),e.block(0,0,.466,.466,-.01,.511)}function f6(e,t){o6(e);const n=e.at(0,e6);t<0?c6(n):(i6(n),l6(e.at(.089,0,1.341)))}const{sin:_r,cos:e2,abs:G3,sign:h6}=Math;function W3(e,t){e.box("varnish",L0,0,1.439,.031,t,2.878,.061,0,{fx:122}),e.box("granite",g0,0,.087,.071,t,.174,.086,0,Wo),e.box("metal",E,0,.175,.071,t,.016,.093);const n=e.at(0,1.508,.069);Bn(n,"varnish",X0,t-.062,2.514,.174,[[0,-.014],[.016,.014],[.053,.011],[.077,-.011]]),Tn(n.at(0,0,.015),E,t-.117,2.459,.144,.007),Tn(n,Be,t-.281,2.292,.132,.013),Js(n.at(0,.738),.246,6),e.block(0,.047,t,.094,-.097,2.883)}function d6(e){const t=A(e,24,62),n=(r,a,o,i,c,l=c,f)=>e.rod(r,a,[0,0,o],[0,0,o+i],c,t,l,f);n("enamel",gt,-.086,.062,.181,.254),n("metal",K,-.025,.016,.252,.262),n("enamel",D0,-.01,.06,.261,.25),n("metal",E,.048,.011,.251,.237),n("enamel",Je,.058,.004,.224),e.torus("metal",Be,0,0,.06,.227,.008,t,5);for(let r=-28;r<=28;r+=e.compact?2:1){const a=e.at(0,0,.063,0,0,r*.095),o=r%4===0;a.box("enamel",r%8===0?En:Go,0,o?.183:.193,0,o?.004:.002,.018+(o?.022:0),.001),o&&!e.compact&&a.rod("metal",Be,[0,.144,0],[0,.144,.002],.006,6)}e.at(0,0,.067,0,0,-.027).rod("enamel",En,[0,-.053,0],[0,.188,0],.007,5,.002),n("metal",Be,.062,.013,.019),n("enamel",D0,.073,.006,.011,.007),e.rod("glass",13164244,[0,0,.079],[0,0,.083],.223,t,.222,{alpha:.082,rough:.104})}function m6(e){W3(e,1.609);const t=e.at(-.339,0,.484),n=A(e,14,31);t.box("enamel",D0,0,.053,0,.482,.104,.672,.047,{segments:A(e,1,3)}),t.box("metal",E,0,.091,0,.478,.018,.659,.008),t.box("enamel",gt,0,.112,0,.461,.034,.641,.015),t.box("rubber",Go,0,.132,.049,.424,.032,.472,.014);for(let r=-11;r<=11;r++)t.box("rubber",3224366,.017*r,.149,.048,.011,.005,.397-.024*G3(r)/11,e.compact?0:.002);const s=t.at(0,0,-.236);s.lathe("enamel",D0,0,0,0,[[.113,.106],[.126,.134],[.12,.155],[.089,.196],[.079,.263],[.061,.856],[.074,.925],[.107,.971],[.089,1.119]],n);for(const[r,a]of[[.171,.112],[.242,.086],[.861,.069],[.93,.084]])s.rod("metal",K,[0,r,0],[0,r+.014,0],a,n,a-.003);for(let r=-3;r<=3;r++)s.at(0,0,0,r*.277).rod("metal",r?Be:E,[0,.27,.078],[0,.841,.061],.0035,5);d6(s.at(0,1.173,.066,0,-.262)),t.block(0,0,.532,.68,-.066,1.439)}function p6(e){const t=A(e,24,55),n=A(e,7,19),s=12943456,r=o=>h6(o)*G3(o)**.638,a=(o,i)=>{const c=q*o,l=.007*_r(17*c+.849)*i**3+.005*e2(11*c-1.884*i),f=.64+.331*_r(1.072+i*2.087),h=f*(.913+.117*_r(i*9.7));return[(.198*f+l)*r(_r(c)),.218*i+.013*_r(c)*i*(1-i),(.089*h+l)*r(e2(c)),.91*o,i*.214]};e.patch("velvet",En,t,n,a,oo);for(const o of g){const i=e.at(o*.134,.212);i.rod("metal",E,[0,0,-.052],[0,0,.052],.005,7),i.torus("metal",K,0,.014,0,.015,.003,9,4),e.ball("metal",K,o*.009,.232,0,.011,.011,.011,A(e,6,11))}e.box("velvet",Tt,0,.002,0,.333,.014,.147,.006,oo),e.box("metal",E,0,.214,0,.272,.012,.104,.005),e.box("enamel",Co,0,.22,0,.248,.006,.081);for(const[o,i]of[[.013,s],[.936,E]]){const c=Array.from({length:t},(l,f)=>a(f/t,o).slice(0,3));e.tube(o<.5?"velvet":"metal",i,c,.003,t,4,!0)}for(const o of g){const i=[o*.007,.717,.012],c=[o*.133,.239,0];if(e.tube("metal",Be,[c,[o*.064,.487,.011],i,[0,.723,.012]],.0027,12,4),!e.compact)for(let l=0;l<31;l++){const f=l/31;e.at(o*(.133-.126*f),.239+.478*f,.012*f,l%2?1.18:.14,0,o*.259).torus("metal",K,0,0,0,.0089,.0017,8,4)}}}function u6(e){W3(e,1.452);const t=e.at(0,1.792,.079);t.box("varnish",Tt,0,0,0,1.038,.183,.052,.017),t.box("varnish",X0,0,0,.029,.996,.138,.017,.006);for(const n of[-1,0,1]){const s=t.at(n*.378,0,.037);s.rod("metal",Be,[0,0,0],[0,0,.012],.061,A(e,9,17),.046),s.tube("metal",E,[[0,.006,0],[0,-.029,.064],[0,-.024,.109],[0,.025,.134]],.011,A(e,6,13),6),s.ball("enamel",_t,0,.026,.134,.022,.022,.022,A(e,6,13));for(const r of[-.041,.041])s.rod("metal",K,[0,r,.009],[0,r,.017],.006,6)}p6(t.at(0,1.06-1.792,.108,-.079)),t.block(0,.103,1.047,.228,-1.927,.092)}const{PI:da,sin:te,cos:st,exp:Y3,sqrt:K3,max:ma,min:H3,abs:$o}=Math,jr=15050302,z1=15850926,Ur=1453635,r1=6104625,w0=e=>Y3(-e*e),wn=(e,t,n)=>e+n*(t-e),gn=(e=.68)=>({size:.29,rough:e});function zn(e,t,n,s,r,a,o=!1){const i=Array.from({length:o?r:r+1},(c,l)=>s(l/r).slice(0,3));e.tube(t,n,i,a,r,a>=.01?A(e,9,16):A(e,5,8),o)}function Z3(e){const t=A(e,7,13);e.tube("metal",E,[[0,-.105,0],[0,-.063,0],[0,-.046,-.019],[0,-.014,-.029],[0,.022,-.016],[0,.023,.012],[0,.003,.027],[0,-.012,.025]],.0037,t*2,5);for(const n of g){const s=e.at(0,-.086,0,0,0,-n*.277);s.box("varnish",X0,.118*n,0,0,.235,.027,.039,e.compact?0:.009),e.compact||s.rod("metal",K,[n*.17,.009,0],[n*.17,.018,0],.0043,7)}e.rod("varnish",L0,[-.213,-.153,0],[.213,-.153,0],.008,t)}function v6(e){const t=A(e,19,50),n=A(e,10,26);function s(o,i,c=0){const l=q*o,f=w0(i*6.8),h=w0((i-.356)*16),d=.044*h,m=.221+.034*i+.025*f-d,p=(.008+.017*i)*te(11*l+4*i)+.008*st(18*l-5*i)+.007*st(l*6+12*i),u=te(l)*(m+p)+.018*te(3*i),b=ma(0,st(l))**11*ma(0,1-i/.446)**2,v=-.082-.067*$o(te(l))*f-1.151*i+i*(.019*te(l*7)+.017*st(l*3))-.169*b,x=st(l)*(.108+p-.031*h-.067*f+c)+.051*i;return[u,v,x,l*.183,i*1.193]}Ir(e,"terry",Je,t,n,(o,i)=>s(1-o,i),gn()),e.patch("linen",gt,t,1,(o,i)=>s(1-o,.347+.021*i,.008),gn());for(const o of g){const i=(f,h)=>s(o*(.145*Y3(-h*9)+.039*f+(o<0?.014:-.037)),h,.014+.007*te(da*f));e.patch("terry",_t,4,n,(f,h)=>i(f,h),gn()),zn(e,"linen",gt,f=>i(1,f),n,.0046);const c=e.at(o*.221,-.145,0,0,0,.129*o),l=(f,h)=>{const d=q*f,m=w0(h*9),p=.077+.034*h+.011*te(7*d+h*12)-.034*m;return[p*te(d)-.026*o*m,-.605*h+.01*h*st(4*d)-.018*m*o*te(d),.092*h+p*st(d),d*.09,h*.6]};for(const[f,h,d]of[[0,.918,Je],[.918,.942,gt],[.942,1,Je]])Ir(c,"terry",d,A(e,10,28),Math.ceil(n*(h-f)),(m,p)=>l(1-m,wn(f,h,p)),gn());zn(c,"terry",_t,f=>l(f,1),A(e,10,30),.007,!0)}const r=o=>s(o,.356,.019).slice(0,3);zn(e,"terry",gt,r,t,.025,!0);const a=e.at(...r(.048));a.ball("terry",gt,0,0,.013,.058,.041,.028,A(e,7,13));for(const o of g)a.patch("terry",gt,3,n,(i,c)=>[.075*o*te(da*c)+.042*(i-.5),-(.29+o*.066)*c-.038*i,.033+.014*te(12*c)+.048*c,i*.042,c*.32],gn())}function b6(e){const n={fx:165,rough:.372};e.box("velvet",10838071,0,.097,0,.633,.192,.373,.043,{...n,segments:A(e,1,3)}),e.box("varnish",Co,0,.134,0,.635,.009,.375,.004);for(const s of g){const r=e.at(.207*s);r.box("velvet",Tt,0,.097,0,.043,.198,.378,.015,n),r.box("metal",E,0,.114,.194,.064,.075,.011,.004),r.box("metal",K,0,.125,.204,.042,.039,.011),r.rod("rubber",Go,[0,.134,.206],[0,.134,.214],.005,7),e.box("metal",K,.076*s,.111,.187,.026,.025,.014);for(const a of g)for(const o of[.027,.167])e.compact||e.box("metal",Be,s*.293,o,a*.16,.058,.043,.062,.015)}e.tube("velvet",Tt,[[-.076,.111,.19],[-.069,.089,.212],[-.041,.076,.221],[.041,.076,.221],[.069,.089,.212],[.076,.111,.19]],.012,A(e,9,20),6)}function x6(e){const t=e.at(0,2.062,.382);t.rod("metal",E,[-.698,0,0],[.698,0,0],.019,A(e,8,16));for(const[n,s]of[[-.521,1.4],[-.435,1.34],[-.319,1.268],[.07,-.372],[.535,1.289]]){const r=t.at(n,0,0,s);Z3(r),n===.07&&v6(r)}e.box("varnish",X0,0,2.38,.351,1.37,.134,.575),e.box("lamp",16767387,0,2.312,.58,1.16,.019,.09,.006,{glow:3.43}),e.box("metal",Be,0,2.334,.63,1.32,.065,.016),b6(e.at(-.22,.256,.398,.04));for(let n=0;n<3;n++){const s=[gt,Je,Uo][n],r=e.at(.343,.259+.081*n,.37,.052*te(n*2.61));r.box("terry",s,0,.039,0,.391,.081,.434,.022);for(const a of g)r.box("linen",n===1?gt:Je,-.131+a*.014,.039,.218,.014,.047,.002)}}function g6(e){const t=A(e,17,42),n=A(e,12,28);function s(r,a,o,i=0){const c=2*r-1,l=ma(0,(a-.77)/.23),d=(.189+.03*w0((a-.683)*5)-.034*w0((a-.34)*8))*(1-.671*l**1.8)*c-.031*a+.009*te(c*8+a*3),m=o<0?.129:.081,p=-.373+.089*c*c+m*(c*c-1)-a*(.58+.085*c*c-m*(1-c*c)),u=.013*te(c*11+7*a)+.006*st(21*c-3*a)+.004*te(45*c+6*a),b=.024+o*.028*(1-c*c)+u+.066*a*c+.032*te(a*4)-.017*d+i;return[d,p,b,.423*r,.611*a]}for(const r of g){for(const[a,o,i]of[[0,.123,Ur],[.123,.142,_t],[.142,.171,jr],[.171,.199,_t],[.199,.218,jr],[.218,1,Ur]]){const c=ma(1,Math.ceil((o-a)*n));e.patch("linen",i,t,c,(l,f)=>s(r>0?1-l:l,wn(a,o,f),r),gn(.211))}zn(e,"linen",_t,a=>s(a,0,r),t,.004),zn(e,"linen",Ur,a=>s(a,1,r),t,.0034)}for(const r of g){const a=r>0?1:0,o=(i,c)=>{const l=c*da,f=te(l),h=c<.5?1:-1,d=s(r>0?1-.094*i:.094*i,0,h),m=r*(.19-.037*i);return[wn(d[0],m,f),wn(d[1],-.067-.277*$o(m),f),d[2]*(1-f)+.032*te(2*l),i*.037,c*.365]};e.patch("linen",Ur,3,n,o,gn(.197));for(const i of[0,1])zn(e,"linen",_t,c=>o(i,c),n,.0028);zn(e,"linen",_t,i=>s(a,i,1),n,.004)}if(!e.compact){for(let r=0;r<24;r++){const a=.235+.547*$o(te(r*42.77)),o=.331+.662*$o(te(r*21.41)),[i,c,l]=s(a,o,1,.002),f=.002+.0023*st(r*.26)**2;e.ball("glass",10538169,i,c,l,f,f*1.46,f,6,{alpha:.259})}for(let r=0;r<3;r++){const[a,o,i]=s(.338+r*.117,1,1);e.ball("glass",10339771,a,o-.007,i,.005,.011,.0055,8,{alpha:.62})}}}function y6(e){const t=A(e,15,36),n=(s,r)=>{const a=s-.5,o=(r-.47)/.06,i=tr(o),c=da*i,l=$o(r-.5)*2,f=.031*te(22*s+r*4)+.021*st(29*s-7*r)+.01*st(48*s+r),h=.028*te(c)-ma(0,l-.06)*(.935+.127*a+.016*te(s*13))-.064*(1-i)*l;return[a*(.721+.114*l),h,-.036*st(c)+l*(.029+f),s*.766,r*1.914]};for(const[s,r,a,o]of[[0,.47,10,Je],[.47,.53,9,Je],[.53,.908,11,Je],[.908,.916,1,D0],[.916,.934,1,Je],[.934,.96,1,gt],[.96,.969,1,jr],[.969,.98,1,D0],[.98,1,1,Je]])e.patch("terry",o,t,e.compact?Math.ceil(a/2):a,(i,c)=>n(1-i,wn(s,r,c)),gn());zn(e,"linen",Je,s=>n(s,1),t,.0052)}const tr=e=>H3(1,ma(0,e));function w6(e){e.box("granite",g0,0,1.32,.036,2.923,2.635,.069,0,Wo);const t=e.at(0,1.363,.077);t.plane("tile",5540220,0,0,0,2.742,2.372,{fx:148,size:1}),Bn(t,"metal",E,2.867,2.512,.118,[[0,0],[.019,.015],[.034,.02],[.042,.011],[.083,.004]]);for(const r of g){Hc(e.at(1.448*r,.105,.086),r,.072,2.386);for(const a of[.313,1.991]){const o=e.at(r*1.251,a,.081);o.rod("metal",E,[0,0,0],[0,0,.292],.017,A(e,7,12)),o.rod("metal",Be,[0,0,0],[0,0,.033],.049,A(e,9,17),.034)}e.ball("metal",K,r*1.254,1.991,.368,.033,.033,.033,A(e,7,13))}const n=e.at(0,1.991,.368);n.rod("metal",E,[-1.25,0,0],[1.25,0,0],.017,A(e,9,16)),n.rod("metal",E,[-1.25,-1.681,0],[1.25,-1.681,0],.017,9);const s=n.at(-.63,0,0,-.163);Z3(s),g6(s),y6(n.at(.593)),e.box("granite",g0,0,.036,.309,2.789,.072,.592,.021,Wo),e.box("metal",E,0,.072,.326,2.666,.011,.478),e.box("rubber",Go,0,.079,.332,2.571,.009,.411);for(let r=0;r<19;r++)e.box("metal",r%4===1?K:Be,0,.085,.139+r*.021,2.57,.008,.012);for(let r=-4;r<=4;r++)e.box("metal",E,r*.289,.089,.327,.018,.013,.402);for(let r=0;r<10;r++){const a=-.709+.243*te(r*15.3),o=.353+.111*st(r*8.33),i=.008+.004*st(r*.911);e.ball("glass",10472385,a,.092,o,i,.003,.97*i,A(e,5,9),{alpha:.37})}e.box("varnish",Tt,0,2.397,.255,2.947,.179,.538,.021),e.box("metal",E,0,2.325,.266,2.968,.034,.552),e.box("lamp",16773084,0,2.298,.423,1.42,.021,.125,e.compact?0:.007,{glow:4.2}),e.box("metal",E,0,2.286,.489,1.551,.049,.029),e.block(0,.251,2.952,.521,-.096,2.309)}function z6(e,t){x6(e),w6(t)}function k6(e,t,n,s,r){const a=A(e,10,23),o=(c,l,f)=>{const h=c*2-1,d=l*2-1,m=K3(d*d+h*h),p=ma(0,(1-h**4)*(1-d**4))**.46,u=.007*te(12*Math.atan2(d,h)+m*3)*w0((m-.365)*5),b=.013*te(24*h+9*d)*w0(($o(d)-.841)*12),v=.128*p-.059*w0(m*5)+u+b;return[t*h*(.473+.028*d*d),n*d*(.473+.028*h*h),f*v,c*t,l*n]};for(const c of g)e.patch("velvet",s,a,a,(l,f)=>o(c>0?l:1-l,f,c),oo),e.ball("velvet",r,0,0,c*.072,.019,.019,.013,8);const i=[];for(let c=0;c<4;c++)for(let l=0;l<7;l++){const f=l/7;i.push(o([f,1,1-f,0][c],[0,f,1,1-f][c],1).slice(0,3))}e.tube("linen",r,i,.005,A(e,17,43),4,!0)}function q6(e){const n=.08900000000000001,s=(a,o,i=0)=>{const c=(a-12)*n;return[o*te(c),.004+i+a%2*.061*o,-o*st(c),o*c,o]},r=(a,o,i,c,l)=>{e.patch(o,i,1,1,(f,h)=>s(a+f,h?l:c),{rough:o==="metal"?.212:.6})};for(let a=0;a<24;a++)if(r(a,"linen",z1,.122,.143),r(a,"metal",E,.143,.148),r(a,"velvet",a%2?Ur:2180960,.148,.267),r(a,"metal",K,.267,.273),r(a,"linen",z1,.273,.281),!e.compact){const o=1-2*(a%2),i=a+a%2,c=.253-.033*$o((i-12)/12);e.patch("metal",i%4?K:E,1,4,(l,f)=>{const h=.158+(c-.158)*f,d=l*(.008+.614*te(da*f)),[m,p,u]=s(i,h),[b,v,x]=s(i+o,h);return[wn(m,b,d),wn(p,v,d)+8e-4,wn(u,x,d),l*.013,f*.089]})}for(let a=0;a<=24;a+=2){const o=e.at(0,.004,0,(12-a)*n),i=a===0||a===24,c=i?.283:.128;o.box("varnish",i?Co:X0,0,0,-.5*c,i?.014:.009,.006,c),i&&o.box("metal",K,0,.0038,-.146,.004,.001,.257)}if(e.rod("metal",E,[0,-.001,0],[0,.012,0],.014,A(e,7,12),.011),e.ball("enamel",En,0,.011,0,.008,.006,.008,A(e,6,10)),!e.compact){e.tube("linen",Uo,[[0,.003,0],[.024,.003,.019],[.042,.003,.052],[.083,.003,.066],[.106,.003,.041],[.053,.003,.033],[0,.003,0]],.0021,19,4),e.rod("metal",K,[.096,.004,.058],[.114,.004,.058],.006,7);for(let a=-3;a<=3;a++)e.rod("linen",En,[.11,.004,.058],[.159+.006*st(3*a),.003,.06+.004*a],.002,4)}}function M6(e){e.box("varnish",Tt,0,.131,.351,4.34,.258,.632,.027),e.box("varnish",L0,0,.264,.376,4.34+.121,.102,.706,.022,{fx:122});for(const n of[.082,.217,.295])e.box("metal",E,0,n,.723,4.34+.079,.013,.017);for(let n=-2;n<=2;n++){const s=e.at(n*.864);if(s.box("velvet",D0,0,.391,.361,.857,.165,.676,.073,{...oo,segments:A(e,1,3)}),s.box("velvet",gt,0,.572,.111,.857,.422,.193,.076,{...oo,segments:A(e,1,2)}),!e.compact)for(const r of g)s.rod("linen",Je,[-.379,.39+r*.029,.697],[.379,.39+r*.029,.697],.0028,5),s.ball("velvet",g0,.163*r,.622,.209,.016,.016,.006,8);Js(s.at(0,.111,.67),.092)}for(const n of g)e.box("varnish",Tt,n*2.195,.458,.348,.131,.461,.711,.032),e.box("metal",E,n*2.195,.663,.348,.142,.014,.724,.006),e.box("velvet",D0,n*2.195,.721,.348,.162,.106,.724,.046,oo),k6(e.at(1.695*n,.708,.379,-n*.351,-.234,n*.083),.448,.452,n<0?jr:Uo,z1);q6(e.at(-.832,.474,.563,-.264)),e.block(0,.361,4.34+.182,.722,-.12,.789)}function L6(e){const t=A(e,24,48),n=A(e,6,11);function s(a,o){const i=q*a,c=.114+o*(.104+.018*st(i+.521)+.006*te(2*i)),l=o*o*(.034*te(2*i-.337)+.017*st(3*i+1.51)+.033);return[c*te(i),.038+l,.94*c*st(i),a*.988,o*.121]}if(Ir(e,"linen",z1,t,n,(a,o)=>s(1-a,o),gn()),zn(e,"linen",Tt,a=>s(a,1),t,.004,!0),!e.compact)for(let a=1;a<=10;a++)Ir(e,"linen",13411177,t,1,(o,i)=>{const c=s(1-o,(a+.141*i)/11);return c[1]+=86e-5,c},gn());Do(e,"linen",z1,.125,.11,t,[[1,.036],[.97,.134],[.932,.153],[.812,.166],[.491,.175],[.211,.178],[.002,.178]],gn()),Do(e,"velvet",r1,.125,.11,t,[[1.014,.046],[1.01,.088]]);const r=e.at(0,.079,.113,0,.038,.114);for(const a of g){const o=(i,c)=>{const l=da*c,f=i-.5,h=te(l);return[a*(.006+.059*h+.008*f*h),f*(.017+.038*h)+.011*h,.014+.012*st(l)-.01*h*h+.004*h*te(f*8),.049*i,.151*c]};if(r.patch("velvet",En,A(e,3,9),A(e,7,17),o,oo),!e.compact){for(const i of[0,1])zn(r,"linen",Uo,c=>o(i,c),22,.0011);r.patch("velvet",r1,4,11,(i,c)=>{const l=i-.5;return[a*(.07*c+.017*l),-.029*c-.009*$o(l)*c-.013*l,.003+.014*te(da*c)+.004*l,.032*i,.082*c]},oo)}}r.ball("metal",E,0,.002,.023,.014,.014,.009,A(e,6,11)),r.ball("enamel",_t,0,.002,.03,.009,.009,.006,A(e,5,10))}function T6(e){const t=A(e,64,119),n=A(e,4,9),s=.85,r=1.13,a=24;Do(e,"varnish",Tt,s,r,t,[[.871,.001],[.871,.071],[.968,.079],[.968,.113]]),Do(e,"metal",E,s,r,t,[[.86,.011],[.887,.018],[.887,.045],[.858,.056]]),Do(e,"metal",K,s,r,t,[[.932,.074],[.977,.082],[.982,.096],[.961,.104]]);const o=[[.944,.088],[.968,.105],[.979,.147],[.977,.307],[.973,.364],[.992,.387],[1,.416],[.989,.451],[.936,.473],[.816,.487],[.753,.489],[.681,.493],[.598,.495],[.328,.495],[.082,.473],[.002,.462]],i=(f,h)=>{const d=q*f,[m,p]=o[Math.round(h*(o.length-1))],u=a*f,b=.961+.051*$o(te(da*u))**.375,v=tr((.403-p)/.082)*tr((p-.091)/.04),x=m*wn(1,b,v),y=p>.38?.028*w0((m-.681)*15)*st(6*d)**16:0,k=.006*w0((m-.96)*18)*te(11*d+8*m)*st(47*d);return[s*x*te(d),p-y+k,r*x*st(d),d,p>.39?m:p]};Ir(e,"velvet",En,a*n,o.length-1,i,oo);for(const f of[.382,.418])w1(e,"linen",f<.4?Uo:r1,s*.999,r*.999,f,.006,t);for(let f=0;f<12;f++){const h=f*q/12;e.ball("velvet",r1,.681*s*te(h),.467,.681*r*st(h),.021,.012,.021,A(e,5,11))}e.ball("velvet",r1,0,.465,0,.032,.017,.032,A(e,7,12)),L6(e.at(.242,.477,.33,-.437));const c=[[.103,.502],[.39,.504],[.732,.499],[.934,.488],[.993,.469],[1.024,.412],[1.023,.34],[1.024,.25],[1.026,.128],[1.068,.056],[1.136,.026],[1.27,.008]],l=(f,h)=>{const d=H3(c.length-2,Math.floor(h*(c.length-1))),m=h*(c.length-1)-d,[p,u]=c[d],[b,v]=c[d+1],x=f-.5,y=-1.37+.117*h,k=w0(8*h),L=wn(p,b,m)+k*(.069*x+.032*te(9*f+.137)),M=wn(u,v,m),w=.583*x+.053*te(7*h+.344)+.014*te(11*f+h*6)+.036*w0((h-.236)*7),P=f+.023*te(h*7+f*5)+.014*st(11*f-h*6),T=.006+(.036*w0((P-.183-.084*h)*16)+.049*w0((P-.371)*23)+.027*w0((P-.637-.062*te(4*h))*11)+.038*w0((P-.848)*18))*(.529+.4*h+.137*te(3*h+5*f))+.004*te(41*f+h*17)+.007*k*te(13*f)**2,S=tr((M-.019)*7)*tr((L-.94)*15),R=K3(L*L-w*w*tr(2*L-.55))+S*T;return[s*(R*te(y)+w*st(y)),ma(.003,M+(1-S)*T),r*(R*st(y)-w*te(y)),.566*f,h*1.565]};for(const[f,h,d]of[[0,.018,Je],[.018,.022,gt],[.022,.029,Je],[.029,.038,D0],[.038,.042,jr],[.042,.841,Je],[.841,.857,gt],[.857,.889,Je],[.889,.927,D0],[.927,.941,jr],[.941,.957,D0],[.957,1,Je]])e.patch("terry",d,A(e,16,45),Math.ceil((h-f)*A(e,16,38)),(m,p)=>l(m,wn(f,h,p)),gn());if(!e.compact)for(const f of[0,1])zn(e,"linen",Je,h=>l(f,h),40,.004),zn(e,"linen",_t,h=>l(h,f),45,.003);e.block(0,0,1.657,1.463,-.088,.571),e.block(0,0,1.228,2.014,-.088,.571),e.block(0,0,.746,2.218,-.088,.571)}const{sin:ln,cos:yn,PI:Lo}=Math,L1=12.68,ei=20.7,T1=-7.98,Zc=1.25,Ar=.5*(L1+ei),ao=.5*(T1+Zc),Kn=ei-L1,To=Zc-T1,ti=16.085,$a={x:20.48,rect:[.12,-4.585,2.68,-2.145]},S6=[...g.map(e=>[[ti,2.823,ao+e*.895,.484],[.921,.628,.388,7.8]]),...g.map(e=>[[20.201,1.565,ao+e*1.46,.183],[.526,.359,.251,5.4]]),...g.map(e=>[[Ar+e*2.766,1.942,.935,.159],[.455,.224,.096,5.33]]),[[15.418,2.265,-7.557,.201],[.498,.372,.269,5.7]],[[13.26,2.282,-5.08,.174],[.357,.211,.116,4.56]]],P6=`
void orbitCabine(inout vec3 p,inout vec3 n,float t,float rise,float age){
  float a=6.28318530718*floor(.5*uv.x)/42.;
  float r=.093+.018*cos(3.*a);
  vec2 delta=vec2(-.67*r*sin(a),r*cos(a));
  float drop=.18+.043*(1.-cos(a));
  float weight=smoothstep(.157,.785,rise);
  if(age> -1.45)weight=1.-pow(clamp((age+1.45)/(drop+1.45),0.,1.),2.);
  float yaw=weight*(1.06+.57*sin(.284*t)+.173*sin(1.69*t));
  float tilt=weight*(.71+.37*sin(.76*t+.186));
  vec2 shifted=vec2(delta.x,delta.y*cos(tilt));
  shifted=mat2(cos(yaw),sin(yaw),-sin(yaw),cos(yaw))*shifted;
  p.xz+=shifted-delta+weight*vec2(.021*sin(1.36*t),.017*cos(.814*t));
  p.y+=weight*(.31+.036*sin(1.13*t))-delta.y*sin(tilt);
  float bounce=clamp((age-drop)/.11,0.,2.);
  p.y+=abs(sin(3.14159265*bounce))*.016*exp(-1.2*bounce);
}
`;function R6(e){const t=Kn/8,n=To/9;e.box("metal",Be,Ar,-.065,ao,Kn,.127,To);for(let o=0;o<8;o++)for(let i=0;i<9;i++)e.at(L1+(o+.5)*t,0,T1+(i+.5)*n,0,-z).plane("granite",(o+i)%2?14797229:14994096,0,0,0,t-.002,n-.002,{...Wo,rough:.196,ox:o*.739,oy:i*1.199});for(const[o,i,c,l]of[[.41,.024,Be,"metal"],[.479,.075,g0,"granite"],[.522,.011,K,"metal"],[.577,.019,D0,"granite"]]){const f=e.at(Ar,c===K?.002:.001,ao,0,-z);Bn(f,l,c,Kn-2*o,To-2*o,.61,[[0,0],[i,0]])}const s=e.at(ti,.001,ao,0,-z),r=A(s,80,160),a=(o,i,c,l,f=0)=>s.patch(o,i,r,1,(h,d)=>{const m=-h*q,p=d?l:c;return[p*yn(m),1.216*p*ln(m),f,p*yn(m),p*ln(m)]},o==="granite"?Wo:void 0);a("metal",E,1.121,1.142),a("granite",g0,1.142,1.302),a("granite",gt,1.302,1.347),a("metal",E,1.347,1.357),a("granite",D0,1.383,1.401);for(let o=0;o<40;o++){const i=q*o/40,c=s.at(1.225*yn(i),1.225*1.216*ln(i),.001,0,0,i);c.patch("metal",o%2?Be:K,2,1,(l,f)=>[(f-.5)*(l===.5?.105:.006),.154*(l-.5),0]),o%2===0&&c.at(0,0,8e-4,0,0,Lo/4).plane("enamel",_t,0,0,0,.038,.038)}}function Xc(e,t,n,s){const r=n/t;e.patch("varnish",X0,t*A(e,3,6),1,(a,o)=>{const i=(a-.5)*n;return[i,o*s,.009-.232*r*yn(t*q*a),i,o*s]},{fx:122})}function I6(e){e.box("plaster",_t,Ar,3.249,ao,Kn,.098,To);const t=e.at(Ar,3.2,ao,0,z);for(const[h,d,m,p,u]of[[0,Tt,.212,.16,"varnish"],[.12,K,.18,.054,"metal"],[.158,L0,.148,.124,"varnish"],[.259,E,.116,.116,"metal"],[.288,Je,.093,.185,"enamel"],[.439,gt,.079,.043,"enamel"],[.472,_t,.052,.119,"enamel"],[.581,E,.027,.024,"metal"]])Bn(t,u,d,Kn-2*h,To-2*h,.216,[[0,.003],[0,m-.018],[.017,m],[p,m],[p,0]]);const n=e.at(ti,0,ao),s=A(e,44,86),r=1.473,a=2.161,o=(h,d,m,p)=>Do(n,h,d,r,a,s,m,p);o("enamel",Je,[[1.17,3.205],[1.169,3.176],[1.124,3.143],[1.017,3.143],[1,3.114],[.004,3.114]]),o("metal",K,[[1.089,3.147],[1.083,3.137],[1.071,3.137],[1.068,3.145]]),o("varnish",L0,[[.984,3.119],[.952,3.051],[.941,3.04],[.863,3.04],[.854,3.062]]),o("metal",E,[[.958,3.055],[.949,3.031],[.934,3.03],[.93,3.048]]),o("enamel",g0,[[.886,3.091],[.866,3.01],[.737,3.01],[.669,3.066],[.001,3.066]]);for(let h=0;h<60;h++){const d=h*q/60;n.at(r*.8*ln(d),3.008,a*.8*yn(d),Math.atan2(ln(d)*r,yn(d)*a)).box("metal",h%3?Be:K,0,0,0,.014,.007,h%3?.084:.139)}o("metal",Be,[[.699,3.074],[.689,2.978],[.671,2.967],[.656,3.014]]);const i=18,c=i*A(e,2,6),l=[],f=[[.663,3.033,.47],[.661,2.907,.94],[.626,2.838,1.37],[.584,2.816,1.57],[.539,2.811,1.51],[.522,2.794,1.23],[.519,2.769,1.36],[.456,2.755,1.87],[.121,2.737,1.97],[.008,2.734,.89]];for(const[,,h]of f)for(let d=0;d<=c;d++){const m=q*d/c,p=.962-.262*((1+yn(i*m))*.5)**3;l.push(h*p*(1+.064*yn(2*m)-.027*ln(7*m+1.36))/40)}Do(n,"lamp",16768947,r,a,c,f,{weights:l}),w1(n,"metal",E,r*.527,a*.527,2.796,.013,s),w1(n,"metal",E,r*.641,a*.641,2.865,.014,s);for(let h=0;h<i;h++){const d=q*h/i,m=[[.1,2.728],[.469,2.748],[.521,2.761],[.532,2.798],[.605,2.816],[.63,2.837],[.664,2.901],[.666,2.987]];n.tube("metal",Be,m.map(([p,u])=>[r*p*ln(d),u,a*p*yn(d)]),.0095,A(e,9,18),4)}n.lathe("metal",E,0,0,0,[[.282,2.76],[.283,2.736],[.178,2.709],[.16,2.697],[.106,2.684],[.086,2.657],[.004,2.624]],A(e,18,36)),n.ball("enamel",gt,0,2.634,0,.056,.048,.056,A(e,7,16))}function X3(e,t,n){const s=A(e,8,18);e.box("varnish",Tt,0,0,-.171,t*2.37,n+.296,.081),e.box("metal",E,0,0,-.127,t*2.01,n+.244,.01),e.box("enamel",D0,0,0,-.119,t*1.81,n+.187,.011);for(const r of g){const a=e.at(0,r*n/2,0,0,r<0?Lo:0);a.box("metal",Be,0,.018,-.076,.061,.041,.167),a.lathe("metal",K,0,0,0,[[t,-.014],[t+.011,0],[t+.005,.033],[t-.008,.036],[t-.024,.071],[t*.34,.091],[t*.16,.117],[.001,.121]],s),e.compact||a.rod("enamel",Go,[0,.028,0],[0,.033,0],t+.005,s)}e.rod("lamp",16768949,[0,-n*.5,0],[0,n*.5,0],t,s,t,{glow:4.85,fx:153});for(let r=-2;r<=2;r++){const a=r*.611,o=ln(a)*(t+.003),i=yn(a)*(t+.003);e.rod("metal",K,[o,-n*.494,i],[o,n*.494,i],.0036,5)}for(const r of g)e.rod("metal",E,[0,r*n*.377,0],[0,r*(n*.377+.016),0],t+.004,s);e.block(0,-.055,t*2.4,.325,-2.072,n/2+.123)}function j6(e){const t=e.at(0,1.4,ei-$a.x);t.box("varnish",Co,0,0,-.108,3.331,2.8,.207),t.plane("window",15460318,0,0,0,2.44,2.56,{fx:167,size:0});const n=2.642,s=2.762,r=.369;Bn(t,"varnish",L0,n,s,r,[[0,-.019],[0,.037],[.014,.05],[.056,.045],[.078,.014],[.118,.002]]),Bn(t,"metal",K,n,s,r,[[.021,.052],[.023,.055],[.033,.055],[.042,.048]]),Bn(t,"metal",E,n,s,r,[[.071,.027],[.078,.03],[.116,.018],[.117,.004]]),Tn(t.at(0,0,.002),Be,n-.249,s-.249,.296,.005);for(const a of g)for(const o of g)t.at(a*1.221,o*1.281,.003).patch("varnish",L0,1,1,(c,l)=>[-a*.333*c,-o*(.332*(1-c)+.001)*l,0]);for(const a of g)X3(e.at(a*1.46,1.565,.499),.092,1.257),Hc(e.at(a*1.683,.081,.272),a,.067,2.671),Xc(e.at(a*1.477,.156,.214),6,.287,2.514),e.box("metal",Be,a*1.478,.091,.21,.349,.13,.068);e.box("granite",g0,0,.042,.227,2.12,.084,.158,.009,Wo),e.block(0,.17,3.51,.34,-.14,2.856)}function Q3(e){e.box("varnish",Tt,0,1.479,.068,.413,2.958,.136),Xc(e.at(0,.189,.143),7,.339,2.467);for(const[t,n,s,r,a]of[[.08,g0,"granite",.466,.16],[.175,E,"metal",.457,.03],[2.688,E,"metal",.45,.064],[2.807,L0,"varnish",.476,.168],[2.913,K,"metal",.503,.044]])e.box(s,n,0,t,.113,r,a,.118);for(const t of g)e.box("metal",E,t*.195,1.439,.141,.014,2.482,.01)}function A6(e){const t=e.at(ei,0,ao,-z);t.box("varnish",L0,0,1.611,-.068,To,3.222,.136),t.block(0,-.066,To,.132,-.11,3.223),j6(t);for(const n of g)Q3(t.at(n*4.145)),f6(t.at(n*2.695),n);t.box("varnish",Tt,0,2.834,.151,To-.647,.227,.298,0,{fx:122});for(const n of g)t.box("metal",E,0,2.836+n*.092,.306,To-.653,.013,.017);for(let n=-7;n<=7;n++)Js(t.at(.492*n,2.772,.306),.113,4,n%2?Be:K)}function C6(e,t){const n=e.at(t*.029,-.102,.008,0,0,-t*.261),s=(o,i,c,l,f,h)=>{o.at(0,0,h,0,0,l).patch("enamel",f,A(e,6,14),1,(m,p)=>{const u=Math.pow(Math.max(0,ln(m*Lo)),.7);return[-m*i,(p-.5)*c*(.001+u)+.084*ln(Lo*m),0,m*i,p*c]})};for(const o of g){const i=-t*.244,c=.367+.054*o,l=e.at(0,0,.002);l.rod("metal",K,[i,.017,0],[i-t*.077*o,-c,0],.009,A(e,7,12)),l.rod("metal",K,[i-t*.077*o,-c,0],[i-t*.092*o,-.676,0],.007,A(e,7,12))}s(n,.741,.291,t>0?0:Lo,_t,.004);for(let o=0;o<5;o++){const i=t>0?0:Lo;s(n.at(-.058*t,.018+.026*o),.754-o*.063,.084,i+t*(.005+.039*o),[Je,13872244,8368540,_t,14469537][o],.007+.003*o)}const r=t>0?[[-.151,.002,0],[.026,.146,0],[-.044,.437,0],[.067,.589,0],[.189,.6,0]]:[[.106,-.023,0],[-.018,.173,0],[-.135,.292,0],[-.26,.245,0],[-.295,.141,0]];e.tube("enamel",_t,r,.041,A(e,24,44),A(e,12,24));const a=e.at(...r.at(-1)).at(0,0,.016,0,0,t>0?-.044:-1.901);a.ball("enamel",_t,0,0,0,.095,.052,.029,A(e,16,30)),a.rod("metal",E,[.061,0,0],[.354,-.019,0],.024,A(e,12,22),.0014),a.ball("metal",E,.012,.012,.027,.011,.011,.003,A(e,10,20)),a.ball("enamel",Go,.012,.012,.029,.008,.008,.004,A(e,10,18)),a.ball("enamel",_t,.009,.015,.032,.0017,.0017,.001,8)}function D6(e){e.box("varnish",Tt,0,0,.051,5.065,1.933,.093),e.box("enamel",g0,0,0,.104,4.891,1.792,.016,0,{rough:.467});const t=e.at(0,0,.12);Bn(t,"varnish",X0,5.058,1.933,.147,[[0,-.053],[.012,.017],[.025,.025],[.08,.019],[.094,-.004]]);for(const[n,s]of[[.022,.008],[.062,.015],[.131,.005]])Tn(t.at(0,0,.027),K,5.058-2*n,1.933-2*n,.127,s);t.rod("metal",Be,[0,.153,-.004],[0,.153,.002],.597,A(e,36,72)),t.rod("enamel",14725990,[0,.153,.001],[0,.153,.005],.562,A(e,36,72));for(const n of g){C6(t.at(-n*1.198,-.021,.039),n);for(let s=0;s<9;s++){const r=.125+s*.119,a=t.at(n*2.29,-.781,.014+s*.001,0,0,n*r),o=1.45-.629*r+.126*ln(27*r);a.patch("enamel",s%2===0?gt:5410421,1,7,(i,c)=>{const l=.07*(.043+ln(c*Lo));return[n*.314*c*c+l*(i-.5),c*o,0,i*.07,c*o]})}}for(let n=0;n<10;n++){const s=1.823+.493*yn(n*2.41),r=-.782+.037*n;t.patch("metal",n%3?E:Be,38,1,(a,o)=>{const i=(a-.5)*2*s;return[i,r+.041*ln(3.718*i+n*.45)+o*.006,.029,i,o*.006]})}}function $6(e){const t=e.at(Ar,0,Zc,Lo);t.box("varnish",L0,0,1.622,-.074,Kn,3.244,.148),t.block(0,.022,Kn,.34,-.11,3.221),D6(t.at(0,1.801,0));for(const n of g){const s=t.at(n*2.766);X3(s.at(0,1.942,.315),.097,.571),Q3(s);const r=t.at(n*3.413);r.box("varnish",X0,0,1.416,.078,.758,2.774,.145),Tn(r.at(0,1.411,.155),K,.676,2.64,.107),Tn(r.at(0,1.411,.156),Be,.61,2.574,.084,.018),Js(r.at(0,1.28,.161),.291,8)}t.box("varnish",Tt,0,.379,.083,Kn,.758,.117),t.box("metal",K,0,.718,.147,Kn,.013,.009),t.box("granite",g0,0,.06,.114,Kn,.12,.115,0,Wo),M6(t.at(0,0,.154))}function F6(e,t,n){const i=e.at(-t*.326,0,0,n?-.96*t:0).at(t*.326,0,0);i.box("varnish",L0,0,0,-.021,.652,2.207,.042,.003,{fx:122,ox:t*.493}),Bn(i,"varnish",X0,.652-.048,2.207-.048,.078,[[0,0],[.022,.006],[.041,.003],[.053,0]]),Tn(i.at(0,0,.006),E,.652-.099,2.207-.099,.078-.014,.008),Tn(i.at(0,0,.002),K,.652-.207,2.207-.264,.131,.004),i.at(0,.524,.004,0,0,Lo/4).plane("metal",K,0,0,0,.096,.096),E3(i.at(t*.249,-.114,.004)),n&&i.block(0,-.014,.652,.069,-1.49,1.1)}function O6(e){const t=e.at(L1,0,-5.08,z);t.box("varnish",Tt,0,1.338,.047,4.914,2.67,.086),t.box("varnish",L0,0,2.71,.344,5.02,.445,.685,0,{fx:122}),Xc(t.at(0,2.55,.692),86,4.93,.323);for(const n of g)t.box("metal",E,0,2.71+n*.156,.715,4.99,.018,.021);for(const[n,s,r,a,o]of[[.065,.13,g0,"granite",.598],[.137,.018,K,"metal",.652],[.202,.108,Tt,"varnish",.681],[2.484,.068,Tt,"varnish",.692],[2.516,.013,K,"metal",.718]])t.box(a,r,0,n,o/2,4.938,s,o);for(const n of[-2.385,-.787,.787,2.385])t.box("varnish",L0,n,1.366,.337,.237,2.221,.674),Hc(t.at(n,.253,.682),1,.087,2.225);for(const n of g){const s=t.at(n*1.586,1.365,.677);if(n<0)s.box("rubber",Co,0,0,-.095,1.36,2.22,.08);else{for(const r of[-.734,-.279,.177,.622])s.box("varnish",X0,0,r,-.325,1.362,.033,.532);for(let r=0;r<4;r++){const a=s.at(-.303,-.715+r*.456,-.299,.109*yn(4.89*r));for(let o=0;o<=r%3;o++){const i=a.at(.003*o,.052+o*.104,.013*o);i.box("terry",o%2?Je:gt,0,0,0,.456,.103,.391,.022),i.box("linen",o%2?gt:Je,-.156,0,.196,.027,.069,.002)}}}for(const r of g)F6(s.at(-r*.329),r,n===1&&r===1)}t.block(0,.355,4.953,.71,-.147,2.815),z6(t,e.at(15.418,0,T1))}function Ou(e){const t=e.zone("cabine");R6(t),I6(t),A6(t),$6(t),O6(t),u6(t.at(L1,0,.316,z)),m6(t.at(19.727,0,T1)),T6(t.at(ti,0,ao))}const{sin:Un,cos:Yo,PI:pa}=Math,Qc=15327170,B6=16051148,J3=1389897,Cr=2367257,pt=10643767,et=15316329,ni=12763050,Gt=6505517,_6=3301469,ef=462103,m0={rough:.167,metal:.814},l0={rough:.263,metal:.702,fx:169},So=-.419,s1=.43,tf=18.38,Ps=1.125,nf=.56,Rs=Ps-1.31,ss=[-.364,1.112,-.271];function of(e,t,n){return[tf+Yo(So)*e+Un(So)*n,3.45+t,nf-Un(So)*e+Yo(So)*n]}const V6=[[...of(ss[0],ss[1]+Rs,ss[2]),.082],[.127,.048,.017,2.48]];function ze(e,t,n,s,r,a,o=n,i=m0){e.rod("metal",t,[0,s,0],[0,r,0],n,a,o,i)}function oi(e,t,n=0){ze(e,et,t,n-.002,n+.003,e.compact?6:9,.89*t),e.compact||e.box("rubber",Cr,0,n+.0031,0,1.57*t,5e-4,.25*t)}function af(e,t,n,s){for(let r=0;r<s;r++){const a=r%6?r%3?.008:.011:.017,o=e.at(0,0,0,r*q/s);o.box("enamel",Cr,0,n,t-a/2,.0016,4e-4,a),r%6===0&&o.box("enamel",Cr,0,n,t-.022,.004,5e-4,.004)}}function N6(e){const t=e.compact?16:32;e.lathe("metal",pt,0,0,0,[[.414,0],[.414,.021],[.396,.032],[.351,.032],[.344,.039],[.334,.049],[.326,.066],[.229,.113],[.214,.134],[.214,.142],[.187,.159]],t,l0),ze(e,et,.333,.046,.055,t,.329),ze(e,Gt,.218,.128,.151,t,.212);for(let s=0;s<12;s++){const r=e.at(0,0,0,q*s/12);ze(r.at(0,0,.371),Gt,.018,.031,.041,6),oi(r.at(0,0,.371,s*1.322),.013,.04)}const n=s=>s>.5?s+Rs:s;e.lathe("enamel",J3,0,0,0,[[.203,.151],[.207,.182],[.198,.189],[.16,.206],[.156,.221],[.114,.711],[.127,.741],[.14,.762],[.164,.772],[.175,.805]].map(([s,r])=>[s,n(r)]),t,{rough:.211});for(const[s,r,a,o]of[[.152,.166,.211,et],[.18,.194,.202,pt],[.212,.228,.163,et],[.716,.731,.131,et],[.759,.777,.169,pt],[.786,.818,.177,et]])ze(e,o,a,n(s),n(r),t);for(let s=0;s<12;s++){const r=e.at(0,0,0,s*q/12);r.rod("metal",pt,[0,.226,.157],[0,n(.72),.115],.008,e.compact?4:7,.004,l0),s%3===0&&r.patch("metal",et,2,2,(a,o)=>{const i=(2*a-1)*[.034,.026,.001][o*2];return[i,.238+(.398+Rs)*o,.158-.034*o-.015*i*i+.008*Un(pa*a),i,.39*o]},m0)}}function E6(e){const t=e.compact?16:32;e.lathe("metal",Gt,0,0,0,[[.161,.805],[.187,.824],[.213,.832],[.263,.833],[.268,.845],[.266,.883],[.241,.892],[.197,.905]],t,l0),ze(e,et,.269,.838,.846,t),ze(e,ni,.263,.881,.89,t),ze(e,pt,.224,.892,.921,t,.217),af(e,.259,.8903,e.compact?60:120),ze(e,_6,.196,.922,.944,t,.187,l0),ze(e,et,.188,.943,.956,t,.166),e.box("metal",pt,0,.904,.226,.023,.009,.067),e.box("enamel",Qc,0,.909,.236,.003,.002,.041)}function U6(e){const t=e.compact?10:20,n=Math.atan2(.364,.271),s=e.at(...ss,n,-.913);s.ball("lamp",16756086,0,-.012,0,.061,.063,.061,t,{glow:7.65}),s.lathe("metal",pt,0,0,0,[[.064,-.008],[.071,-.003],[.071,.012],[.063,.017],[.057,.039],[.039,.056],[.031,.064],[.031,.089],[.021,.095]],t,l0),ze(s,et,.072,.001,.007,t),ze(s,Gt,.024,.089,.122,t,.018),ze(s,et,.018,.117,.127,t,.017);const r=e.at(0,0,0,n);r.tube("metal",pt,[[0,.685,-.102],[0,.698,-.25],[0,.741,-.401],[0,.882,-.546],[0,1.091,-.607],[0,1.185,-.572],[0,1.183,-.536]],.012,e.compact?12:27,e.compact?6:10,!1,l0);for(const[a,o,i]of[[.693,-.21,.024],[.812,-.49,.022],[1.183,-.55,.021]]){r.rod("metal",Gt,[-.021,a,o],[.021,a,o],i,t,i,l0);for(const c of g)r.rod("metal",et,[c*.02,a,o],[c*.028,a,o],i*.57,t,i*.48,m0)}}function uc(e,t){const n=e.compact?10:16;if(e.lathe("metal",pt,0,0,0,[[t*.5,0],[t,.008],[t,.048],[t*.86,.053],[t*.49,.053]],n,m0),ze(e,Gt,.42*t,.051,.06,n),!e.compact)for(let s=0;s<20;s++){const r=s*q/20;e.rod("metal",et,[t*Un(r),.009,t*Yo(r)],[t*Un(r),.047,t*Yo(r)],.0022,4,.002,m0)}oi(e,.007,.059)}function G6(e){const t=e.compact?12:24;ze(e,Gt,.167,.952,.969,t);for(const s of g){const r=e.at(0,0,0,s<0?pa:0),a=e.compact?8:16;r.patch("metal",pt,8,a,(i,c)=>{const l=(1-c)**3,f=.18-.092*l,h=.056+.063*l+.028*c**7,[d,m]=[[-.031,-h+.007],[-.031,h-.007],[-.021,h],[.028,h],[.039,h-.009],[.039,-h+.009],[.028,-h],[-.021,-h],[-.031,-h+.007]][i*8];return[f+d,.962+.348*c,m,d+m,.348*c]},l0),r.patch("enamel",J3,1,a,(i,c)=>{const l=(1-c)**3;return[.2205-.092*l,.989+.237*c,(i-.5)*(.059+.062*l),i*.09,c*.237]});const o=r.at(0,1.31,0,0,0,-z);ze(o,Gt,.049,.067,.218,t),ze(o,pt,.091,.148,.206,t),ze(o,et,.094,.188,.197,t),ze(o,ni,.089,.202,.216,t,.087),af(o,.084,.2162,e.compact?36:72),ze(o,pt,.059,.214,.225,t),ze(o,Gt,.034,.222,.243,t),uc(o.at(0,.239),.037);for(let i=0;i<4;i++){const c=o.at(0,0,0,pa*.25+i*z);oi(c.at(0,0,.048),.006,.225)}}const n=e.at(-.236,.887,.116,0,.945);n.rod("metal",Gt,[0,-.077,0],[0,.208,0],.009,9,.009,m0),ze(n,pt,.027,-.035,.029,12),ze(n,et,.018,.032,.067,10),uc(n.at(0,.194),.037)}function Is(e,t,n,s,r=0){const a=e.at(0,n,0);a.rod("enamel",529190,[0,-.17*t,0],[0,-.063*t,0],t,s,.992*t,{rough:.112,metal:.39}),a.lathe("enamel",1919054,0,0,0,[[t*.986,-t*.076],[t*.822,-t*.052],[t*.415,-t*.025],[t*.013,-t*.019]],s,{rough:.083,metal:.52});const o={alpha:.55,rough:.049,fx:r};a.patch("glass",5483443,s,e.compact?2:5,(i,c)=>{const l=i*q,f=t*(1-.98*c);return[Un(l)*f,.068*t*(1-f*f/(t*t)),Yo(l)*f,i*q*t,c*t]},o),a.at(0,.068*t*.9996,0,0,-z).mesh("glass",5483443,new _2(.02*t,s,-z),0,0,0,1,1,1,o),a.lathe("rubber",ef,0,0,0,[[t*1.07,-.092*t],[t*1.08,.101*t],[t*.925,.101*t],[t*.929,0]],s)}function W6(e){const t=e.compact?8:16;for(const n of[-.234,.116]){const s=e.at(0,n);if(s.box("metal",pt,0,0,.087,.066,.03,.084,0,l0),ze(s,et,.056,-.014,.014,t),!e.compact)for(let r=0;r<3;r++){const a=s.at(0,0,0,pa+r*q/3).at(0,0,0,0,z);ze(a,Gt,.0045,.047,.065,7),ze(a,et,.008,.063,.071,9)}}e.rod("enamel",Qc,[0,-.313,0],[0,.177,0],.029,t,.037,{rough:.197}),ze(e,pt,.024,-.394,-.308,t,.033),ze(e,Gt,.018,-.426,-.373,t),e.rod("rubber",Cr,[0,-.436,0],[0,-.411,0],.022,t,.018),Is(e.at(0,0,0,0,pa),.017,.438,t),ze(e,et,.044,.166,.199,t,.045),e.lathe("metal",Gt,0,0,0,[[.045,.197],[.045,.254],[.039,.254],[.039,.197]],t,l0),Is(e,.035,.201,t)}function Y6(e){const t=e.compact?18:32;e.lathe("metal",pt,0,0,0,[[.122,.728],[.131,.744],[.139,.766],[.151,.813],[.158,.833],[.153,.852],[.153,1.045],[.16,1.06],[.16,1.079],[.154,1.088],[.142,1.088],[.142,.831]],t,m0);for(const n of[.788,.834,.884,1.061]){const s=n<.8?.152:.161;e.lathe("metal",et,0,0,0,[[s-.011,n],[s,n+.005],[s,n+.014],[s-.011,n+.02]],t,m0)}if(e.lathe("rubber",ef,0,0,0,[[.139,1.083],[.139,.923],[.13,.917],[.13,.889],[.126,.884],[.126,.835]],t),e.lathe("metal",ni,0,0,0,[[.13,.887],[.122,.893],[.116,.873],[.116,.846]],t,l0),Is(e,.117,.861,t),!e.compact)for(let n=0;n<12;n++){const s=e.at(0,0,0,q*n/12);oi(s.at(0,0,.149,n*.174),.0046,1.088)}}function K6(e){const t=e.compact?24:48;e.lathe("rubber",3944747,0,0,0,[[.035,.772],[.04,.78],[.05,.796],[.056,.804],[.056,.808],[.049,.814],[.049,.821],[.054,.826],[.055,.83],[.054,.834],[.05,.837],[.047,.837],[.045,.835],[.044,.831],[.044,.821]],t,{rough:.376}),e.lathe("metal",Gt,0,0,0,[[.0445,.81],[.0455,.833],[.044,.834],[.039,.834],[.0385,.833],[.0385,.821]],t,l0);for(const n of[.039,.044])e.lathe("metal",et,0,0,0,[[n-5e-4,.8337],[n-4e-4,.8344],[n+3e-4,.8344],[n+6e-4,.8337]],t,m0);if(!e.compact)for(let n=0;n<3;n++){const s=e.at(0,0,0,q*n/3+.314).at(0,.834,.0415,.762*n);ze(s,pt,.0014,-3e-4,6e-4,10,.0012),s.box("rubber",Cr,0,6e-4,0,.0023,2e-4,4e-4)}Is(e,.036,.829,t,171)}function H6(e){const t=e.compact?16:32;e.rod("enamel",B6,[0,-.376,0],[0,.74,0],.099,t,.124,{rough:.149}),e.rod("metal",pt,[0,-.508,0],[0,-.37,0],.082,t,.106,l0);for(const n of[-.404,-.371,-.313,.083,.124,.67,.709]){const s=.112+.022*n;ze(e,n===.083?Gt:et,s,n-.009,n+.009,t,s+.002)}for(const n of[-.234,.116]){const s=.116+.022*n;ze(e,pt,s,n-.028,n+.028,t,s,l0);for(const r of g)ze(e,et,s+.005,n+.025*r-.004,n+.025*r+.004,t),e.box("metal",Gt,r*.119,n,0,.041,.069,.071,0,l0)}for(const n of g)e.box("metal",pt,n*.121,-.057,0,.031,.422,.066,0,l0);W6(e.at(0,0,-.211)),Y6(e),ze(e,Gt,.077,-.535,-.501,t),ze(e,ni,.052,-.687,-.527,t),ze(e,pt,.058,-.693,-.638,t),ze(e,Gt,.037,-.773,-.691,t),ze(e,et,.042,-.761,-.748,t),K6(e.at(0,0,0,0,pa)),e.box("metal",pt,0,-.566,.064,.087,.087,.064,0,l0);for(const n of g){const s=e.at(0,-.566,.073,0,0,-z*n);ze(s,Gt,.012,0,.118,9),uc(s.at(0,.094),.043)}if(!e.compact)for(let n=0;n<17;n++){const s=-.621+n*.004;e.box("metal",Gt,0,s,-.052,n%5?.011:.021,.0015,.0015)}}const rf=-.183,js=.858,Z6=of(rf,Ps-js*Un(s1),js*Yo(s1));function X6(e){const t=e.compact?12:26;e.rod("metal",pt,[.038,0,0],[0,0,0],.011,t,.014,m0);const n=e.motion(76);n.torus("metal",et,0,-.011,0,.013,.0029,t,5,m0);const s=n.at(0,-.028,0);for(const o of g)s.tube("velvet",9518897,[[0,.009,0],[.002,-.011,.004*o],[.001,-.049,.006*o],[.002,-.127,.004*o],[0,-.144,0]],.0027,7,5);for(const o of[-.009,-.126])s.rod("metal",et,[0,o,0],[0,o-.009,0],.0085,8,.0085,m0);const r=n.at(0,-.34,0,0,0,z);r.torus("metal",et,.169,0,0,.011,.0029,t,5,m0),r.rod("metal",pt,[0,.011,0],[0,.02,0],.163,t,.16,l0),r.rod("velvet",8668981,[0,.02,0],[0,.024,0],.153,t,.149,{rough:.312,fx:165}),r.lathe("metal",pt,0,0,0,[[.154,.023],[.166,.019],[.166,-.011],[.16,-.011],[.16,.016]],t,m0),r.rod("velvet",Cr,[0,.003,0],[0,.014,0],.163,t);const a=n.at(-.0243,-.34,0,-z);for(const o of[.066,.141])a.torus("metal",et,0,0,0,o,.0019,t,4,m0);for(let o=0;o<8;o++)a.at(0,0,4e-4,0,0,o*pa/4).patch("metal",o%2?pt:et,2,1,(c,l)=>[(c-.5)*(.027-.026*l),.007+l*(o%2?.041:.078),.002*Un(c*pa),c*.031,l*.073],m0);Q6(a,t)}function Q6(e,t){if(e.rod("metal",et,[0,0,-.001],[0,0,.005],.012,t,.009,m0),!e.compact)for(let n=0;n<36;n++)e.at(0,0,0,0,0,n*q/36).plane("linen",Qc,0,.133,5e-4,.009,.0014)}const J6=`
void orbitCap(inout vec3 p,inout vec3 n,float t,float rise,float age){
  if(rise<=.0001&&(age<0.||age>4.))return;
  const vec3 pin=vec3(${Z6.map(e=>e.toFixed(7)).join(",")});
  const mat2 local=mat2(${[Yo(So),Un(So),-Un(So),Yo(So)].map(e=>e.toFixed(7)).join(",")});
  float lift=smoothstep(.037,.914,rise),elapsed=max(0.,age);
  float angle=lift*(1.365+.102*sin(.518*t)+.041*cos(.241*t))
    +.217*exp(-1.736*elapsed)*sin(5.365*elapsed);
  float twist=lift*(.27*sin(.61*t)+.157*cos(.464*t));
  mat2 swing=mat2(cos(angle),-sin(angle),sin(angle),cos(angle));
  mat2 turn=mat2(cos(twist),-sin(twist),sin(twist),cos(twist))*local;
  p-=pin;
  p.xz=turn*p.xz;
  n.xz=turn*n.xz;
  p.xy=swing*p.xy;
  n.xy=swing*n.xy;
  p.xz=transpose(local)*p.xz;
  n.xz=transpose(local)*n.xz;
  p+=pin;
}
`;function ep(e){const t=e.at(tf,0,nf,So);N6(t);const n=t.at(0,Rs);E6(n),G6(n),U6(n),H6(t.at(0,Ps,0,0,s1).at(0,0,0,0,z)),X6(t.at(rf,Ps-js*Un(s1),js*Yo(s1))),t.block(0,0,.686,.686,-.02,1.186),t.block(-.334,-.245,.349,.237,-.02,1.125),t.block(0,.157,.354,1.79,-.02,1.625)}const{PI:sr,cos:Fo,sin:R0,abs:tp}=Math,Jc=15984583,vc=16770221,Ia=14602171,je=11695674,me=15845234,N0=12895421,ai=2242638,t2=2056535,Ln=5715753,kn=8472877,nn=10242351,np=12152898,ua=1908260,s0=5586219,pn=1590108,T0={fx:165,rough:.334,size:.38},ve={rough:.183,metal:.827},I0={rough:.289,metal:.715};function Jn(e,t,n=0){e.rod("metal",me,[0,0,n-.001],[0,0,n+.005],t,e.compact?6:10,t*.83,ve),e.compact||e.box("enamel",Ln,0,0,n+.005,t*1.12,.0029,7e-4)}function n2(e,t){const n=new Vi([[.994,.256],[.912,.284],[.553,.413],[.371,.443],[.181,.393],[-.149,.332],[-.311,.346],[-.423,.497],[-.628,.812],[-.941,1.175],[-1.06,1.246]].map(([h,d])=>new re(0,d,h))),s=e.compact?22:44,r=e.compact?3:7,a=Array.from({length:s+1},(h,d)=>{const m=d/s,p=n.getPointAt(m),u=n.getTangentAt(m);return[p.y,p.z,-u.z,u.y]});function o(h,d,m){const[p,u,b,v]=a[Math.round(d*s)];return[h,p+b*m,u+v*m]}function i(h,d,m,p){const u=m.length-1;e.patch(h,d,u,s,(b,v)=>{const[x,y]=m[Math.round(b*u)];return[...o(x,v,y),x+y,v*2.3]},p)}i("velvet",t,[[.364,.099],[.379,.085],[.379,.015],[.356,0],[-.356,0],[-.379,.015],[-.379,.085],[-.364,.099]],T0);for(let h=0;h<7;h++){const d=m=>.728*((h+m)/7-.5);e.patch("velvet",t,r,s,(m,p)=>{const u=d(m),b=Math.min(p,1-p),v=.099+.021*Math.pow(Math.max(0,R0(sr*m)),.48)+.012*R0(sr*p)*Fo(u*sr)-.019*Math.exp(-91*b)+.002*R0(68*p+h)*Math.exp(-8*b);return[...o(u,p,v),u,2.3*p]},{...T0,fx:172})}for(const h of g){const[d,m,p,u]=a[h>0?0:s],b=e.at(0,d,m,0,Math.atan2(u,p));b.box("velvet",t,0,.047,0,.756,.096,.051,e.compact?0:.022,T0),b.rod("linen",Ia,[-.368,.081,.02*h],[.368,.081,.02*h],.0036,6);const v=(w,P,D,T)=>i(w,P,D.map(([S,R])=>[S*h,R]),T);v("varnish",kn,[[.356,.014],[.382,.017],[.397,.006],[.397,-.062],[.389,-.073],[.357,-.073],[.349,-.065],[.349,.004],[.356,.014]],{fx:122}),v("metal",je,[[.3975,-.031],[.3975,-.018]],ve),v("metal",me,[[.354,-.074],[.362,-.075]],ve);const x=a.map((w,P)=>o(h*.364,P/s,.099));e.tube("linen",Ia,x,.0042,s,e.compact?4:7);const y=e.at(h*.412,0,0,h*z),L=[[-.543,.398],[-.597,.28],[-.647,.176],[-.646,.098],[-.584,.061],[-.32,.055],[.305,.055],[.604,.061],[.676,.123],[.576,.294],[.43,.467],[.373,.641],[.317,.69],[.136,.705],[-.385,.705],[-.544,.684],[-.59,.603],[-.551,.44]].map(([w,P])=>[-w*h,P,0]);y.tube("metal",je,L,.024,e.compact?32:72,e.compact?6:11,!0,ve);for(const w of[-.54,.532])y.box("rubber",ua,w,.02,0,.136,.04,.057,e.compact?0:.009),y.box("metal",s0,w,.053,0,.103,.053,.062,e.compact?0:.012,I0);if(y.box("varnish",kn,h*.123,.716,.002,.751,.059,.098,.022,{fx:122}),y.box("velvet",t,h*.123,.756,.002,.674,.055,.087,.022,T0),!e.compact)for(let w=0;w<26;w++)y.box("linen",Ia,h*(.414-.023*w),.759,.0454,.014,.0012,.0014);const M=y.at(.446*h,.299,0,0,0,-h*.123);M.box("metal",s0,0,0,-.019,.319,.035,.018,0,I0),M.box("metal",me,0,0,-.009,.303,.013,.003,0,ve);for(const[w,P]of[[-.6,.28],[-.292,.318],[.475,.406],[-.555,.675]]){const D=y.at(-h*w,P);D.rod("metal",je,[0,0,-.036],[0,0,.024],.038,e.compact?7:14,.036,I0),D.rod("metal",N0,[0,0,.022],[0,0,.033],.028,e.compact?7:12,.024,ve),Jn(D.at(0,0,0,0,0,h*w*3),.011,.031)}if(!e.compact){const w=y.at(.292*h,.318,0,0,0,-.286*h);w.box("metal",s0,0,.146,-.027,.033,.304,.016,.004,I0);for(let P=0;P<6;P++)w.rod("enamel",ua,[0,.057*P,-.021],[0,.057*P,-.018],.006,7)}}const c=e.at(0,1.216,-.686,0,0,-z),l=e.compact?10:20,f=new Vi([[1.337,-.65],[1.341,-.687],[1.344,-.821],[1.347,-.994],[1.343,-1.035],[1.312,-1.061],[1.258,-1.092],[1.231,-1.065],[1.208,-1.008],[1.162,-.931]].map(([h,d])=>new re(0,h,d)));c.rod("velvet",t,[0,-.327,0],[0,.327,0],.123,l,.123,T0);for(const h of g){const d=c.at(0,h*.327,0,0,h>0?0:sr);d.lathe("velvet",t,0,0,0,[[.123,-.009],[.122,.003],[.112,.018],[.087,.023],[.026,.022],[.006,.004]],l,T0),d.rod("linen",Ia,[0,-.019,0],[0,-.011,0],.124,l),d.rod("velvet",Ln,[0,.004,0],[0,.023,0],.017,8,.012,T0),d.rod("velvet",Ln,[0,-.263,0],[0,-.229,0],.124,l,.125,T0);const m=e.at(h*.081);m.patch("velvet",Ln,4,l,(p,u)=>{const b=f.getPoint(u),v=f.getTangent(u),x=p===0||p>=.75?-.017:.017,y=p>.25&&p<1?-.003:.003;return[x,b.y-v.z*y,b.z+v.y*y,x,u*.51]},T0),Jn(m.at(0,1.164,-.933,0,2.298),.008,0)}e.block(0,.33,.865,1.379,-.05,.785),e.block(0,-.687,.8,.774,-.05,1.369)}function op(e){const t=new Vi([[.296,.583],[.351,.579],[.473,.57],[.656,.523],[.858,.45],[.988,.402],[1.059,.363],[1.076,.241],[1.073,.098]].map(([a,o])=>new re(0,o,a))),n=e.compact?14:34,s=(a,o,i=0)=>{const c=t.getPoint(o),l=t.getTangent(o),f=q*(a+.059*o),h=.009*Fo(f*4.8+.56*o)+.005*R0(8*f-o),d=Math.min(1,Math.max(0,(o-.715)*4.3)),m=Math.max(-.038*d,.022*(1-d)+.024*Fo(f*1.8+.37*o)+h+.018*(.5-a))+i;return[-.043+(a-.5)*(.578+.02*R0(13*o))+.066*o,c.y+l.z*m+.037*o**4*R0(f),c.z-l.y*m+.021*R0(f+.38)*o**2,a*.69,o]};e.patch("terry",15783586,n,e.compact?14:28,(a,o)=>s(a,o));for(const[a,o,i]of[[.676,.705,nn],[.72,.864,ai],[.877,.899,nn],[.954,.988,Ln]])e.patch("linen",i,n,o-a>.07?6:2,(c,l)=>s(c,a+(o-a)*l,.0037));const r=e.compact?16:48;for(let a=0;a<r;a++){const o=s((a+.5)/r,1).slice(0,3),i=[o[0]+.007*R0(a),o[1]-.043-.01*Fo(a*2.615),o[2]-.003];e.rod("linen",Jc,o,i,e.compact?.0045:.003,4,.0013)}}function ap(e){const t=e.compact?15:32;e.block(0,0,.645,.644,-.02,.82),e.lathe("metal",je,0,0,0,[[.269,0],[.267,.039],[.253,.048],[.193,.061],[.107,.084],[.062,.154],[.046,.44],[.064,.49],[.143,.532],[.161,.54]],t,I0);for(const[s,r,a,o]of[[.029,.039,.27,me],[.163,.171,.065,N0],[.43,.448,.059,me],[.537,.594,.338,s0],[.579,.6,.371,je],[.598,.609,.376,me],[.639,.647,.372,me]])e.rod("metal",o,[0,s,0],[0,r,0],a,t,a,ve);e.rod("varnish",kn,[0,.603,0],[0,.64,0],.372,t),e.rod("granite",Jc,[0,.64,0],[0,.648,0],.352,t,.35,{rough:.192});const n=e.at(0,.648);n.lathe("metal",je,0,0,0,[[.118,0],[.118,.021],[.104,.03],[.077,.033],[.058,.051],[.047,.059],[.038,.079],[.019,.114],[.015,.293],[.041,.304],[.047,.322]],t,ve),n.lathe("enamel",ai,0,0,0,[[.035,.083],[.032,.106],[.028,.245],[.035,.265]],t),n.lathe("lamp",16767901,0,0,0,[[.004,.284],[.143,.303],[.18,.322],[.188,.354],[.179,.394],[.146,.451],[.097,.48],[.045,.499],[.004,.505]],t,{glow:5.92});for(const[s,r,a]of[[.324,.187,me],[.337,.191,je],[.494,.059,me]])n.rod("metal",a,[0,s,0],[0,s+.008,0],r,t,r,ve);n.ball("metal",me,0,.512,0,.023,.023,.023,e.compact?7:13,ve),n.rod("metal",je,[-.106,.307,0],[-.106,.141,0],.0018,5),n.ball("metal",s0,-.106,.127,0,.008,.016,.008,7),n.tube("linen",Ln,[[-.073,.009,-.045],[-.171,.005,-.091],[-.198,.006,-.215],[-.144,.004,-.331],[-.141,-.065,-.366],[-.068,-.19,-.287],[-.034,-.272,-.039],[-.023,-.515,-.103],[.036,-.644,-.279]],.0046,e.compact?14:26,5),rp(n.at(.039,0,.232,-.325))}function rp(e){const t=e.compact?10:20,n=e.at(0,.008,0);n.box("velvet",ua,0,.039,0,.147,.065,.039,.009,T0);for(const a of[.007,.068])n.box("metal",N0,0,a,0,.148,.013,.041,.005,ve);for(const a of[-.053,.058]){const o=n.at(a);o.rod("metal",N0,[0,.072,0],[0,.083,0],.014,t,.014,ve),o.rod("metal",s0,[0,.081,0],[0,.084,0],.008,t,.009,I0);for(const i of g)e.compact||o.box("metal",N0,i*.014,.079,0,.002,.007,.004)}n.rod("metal",N0,[.03,.072,0],[.03,.078,0],.007,t),n.box("enamel",nn,.039,.046,.02,.006,.006,.002);const s=n.at(-.005,.034,0,0,z);for(const[a,o,i,c,l]of[[.03,.019,.005,N0,"metal"],[.024,.024,.019,ua,"rubber"],[.025,.028,.006,N0,"metal"],[.021,.043,.012,s0,"metal"],[.022,.045,.002,me,"metal"],[.019,.055,.003,je,"metal"],[.016,.058,.0017,pn,"enamel"]])s.rod(l,c,[0,o,0],[0,o+i,0],a,t,a,ve);s.ball("glass",3499171,0,.059,0,.015,.004,.015,t,{alpha:.57}),n.box("metal",N0,-.018,.077,0,.056,.017,.034,.003,I0),n.box("enamel",ai,-.04,.078,.017,.009,.009,.002),n.box("enamel",pn,-.023,.078,.017,.016,.008,.002);const r=[[-.071,.049,0],[-.092,.025,-.002],[-.127,.004,-.003],[-.159,.004,-.033],[-.185,.004,.014],[-.172,.004,.054],[-.067,.004,.051],[.074,.004,.072],[.13,.007,.014],[.127,.004,-.059],[.089,.02,-.028],[.072,.049,0]];e.tube("velvet",Ln,r,.0045,e.compact?22:47,5,!1,T0)}function sp(e){const t=e.compact?16:32;e.block(0,.39,2.53,.74,-.065,.807),e.box("varnish",Ln,0,.421,.422,2.456,.593,.517,0,{fx:122}),e.box("varnish",kn,0,.142,.421,2.483,.093,.557,e.compact?0:.009,{fx:122}),e.box("metal",me,0,.114,.421,2.497,.012,.559,0,ve);for(const n of[-1.151,-.406,.406,1.151]){for(const a of[.244,.623])e.rod("varnish",Ln,[n,.022,a],[n,.111,a],.066,t,.106),e.rod("metal",je,[n,0,a],[n,.025,a],.069,t,.067,ve);const s=e.at(n,.447,.7),r=tp(n)>1?.153:.078;s.box("varnish",kn,0,0,-.014,r,.537,.066);for(let a=-1;a<=1;a++)s.rod("metal",a?s0:je,[r*.24*a,-.249,.021],[r*.24*a,.248,.021],.007,t)}e.box("varnish",kn,0,.716,.441,2.531,.072,.571,0,{fx:122}),e.box("metal",je,0,.742,.444,2.537,.014,.589,0,ve),e.box("granite",4020308,0,.766,.445,2.54,.036,.59,.009,{rough:.157});for(const n of[-.757,0,.757])for(const s of[-1,0,1]){const r=e.at(n,.434+.163*s,.694),a=n?.601:.712;r.box("varnish",s?kn:9852984,0,0,0,a,.146,.055,e.compact?0:.006,{fx:122,ox:n+.07*s});for(const o of g)r.box("metal",me,0,.059*o,.028,a-.035,.004,.003,0,I0),r.box("metal",me,o*(a/2-.019),0,.028,.004,.115,.003,0,I0);r.box("metal",je,0,.014,.033,.113,.035,.014,0,ve),r.box("enamel",ua,0,.016,.042,.008,.014,.003);for(const o of g)Jn(r.at(.044*o,.016,0,0,0,n-s),.007,.042);r.tube("metal",me,[[-.044,.017,.038],[-.047,.004,.053],[-.031,-.025,.063],[0,-.035,.064],[.031,-.025,.063],[.047,.004,.053],[.044,.017,.038]],.0047,e.compact?7:14,t,!1,ve)}}function ip(e){const t=e.compact?7:14,n=e.at(0,.014);n.box("varnish",kn,0,0,0,.492,.028,.388,e.compact?0:.005);for(const d of g){if(n.box("varnish",kn,d*.239,.041,0,.014,.082,.389),n.box("varnish",kn,0,.041,d*.186,.467,.082,.014),n.box("metal",me,d*.239,.082,0,.006,.003,.389),n.box("metal",me,0,.082,d*.186,.473,.003,.006),n.box("metal",je,.18*d,.057,.195,.048,.057,.005,e.compact?0:.002),n.box("metal",s0,.18*d,.061,.203,.023,.021,.014),n.box("metal",me,.18*d,.068,.21,.016,.027,.003,0,ve),n.rod("metal",me,[.18*d-.014,.058,.214],[.18*d+.014,.058,.214],.003,t),!e.compact)for(const m of g)Jn(n.at(.18*d+.019*m,.042),.0024,.196);n.rod("metal",je,[.178*d-.031,.081,-.187],[.178*d+.031,.081,-.187],.012,t)}n.box("velvet",2375744,0,.023,0,.462,.019,.359,0,{rough:.744}),n.tube("velvet",Ln,[[-.071,.056,.189],[-.062,.07,.228],[.057,.07,.228],[.071,.056,.189]],.008,9,t,!1,T0);const s=n.at(0,.081,-.188,0,-.192);s.box("varnish",kn,0,.192,-.009,.492,.384,.03,e.compact?0:.004),s.box("velvet",t2,0,.192,.005,.454,.348,.015,0,{rough:.783});for(const d of g)s.box("metal",je,d*.178,.358,.02,.036,.046,.013),s.box("metal",s0,d*.178,.356,.028,.015,.008,.004),s.box("metal",me,d*.212,.192,.013,.004,.318,.003),s.box("metal",me,0,.156*d+.192,.013,.422,.004,.003),n.rod("metal",je,[.223*d,.069,-.031],[.223*d,.206,-.203],.004,6),n.rod("metal",me,[.223*d,.164,-.146],[.223*d,.299,-.219],.002,5);const r=s.at(0,.184,.014);for(const d of[.089,.094])r.torus("metal",me,0,0,0,d,.0019,e.compact?18:36,4,ve);for(let d=0;d<8;d++)r.at(0,0,7e-4,0,0,d*sr/4).patch("metal",d%2?je:me,2,1,(p,u)=>[(p-.5)*(.034-.033*u),.008+u*(d%2?.048:.098),.002*R0(p*sr),p*.03,u*.11],ve);r.rod("metal",me,[0,0,0],[0,0,.004],.011,t);const a=n.at(.004,.034,-.116,0,-z),o=(d,m,p,u,b)=>a.patch(d,m,e.compact?16:32,1,(v,x)=>{const y=(v-.5)*1.35,k=p+(u-p)*x;return[k*R0(y),-k*Fo(y),b,y*k,k]},ve);o("metal",s0,.217,.258,.014),o("metal",N0,.226,.256,.015);for(const d of g){const m=a.at(0,0,.011,0,0,d*.664);m.box("metal",je,0,-.125,0,.014,.247,.021,0,ve),m.box("metal",me,0,-.125,.012,.005,.243,.004,0,ve),a.rod("metal",je,[0,-.211,.011],[d*.098,-.127,.011],.007,t),a.rod("metal",je,[d*.098,-.127,.011],[0,-.062,.011],.007,t)}const i=e.compact?30:60;for(let d=0;d<=i;d++)a.at(0,0,0,0,0,(d/i-.5)*1.314).plane("enamel",s0,0,-.249,.016,9e-4,d%5?.007:.013);const c=a.at(0,0,.03,0,0,.285);c.box("metal",me,0,-.127,0,.013,.261,.011,0,ve),c.box("metal",je,0,-.236,.002,.054,.025,.024,0,ve),c.rod("metal",N0,[-.024,-.255,0],[.044,-.255,0],.008,t),c.rod("metal",s0,[.03,-.255,0],[.053,-.255,0],.012,t),Jn(c.at(0,-.236),.007,.013),a.rod("metal",je,[0,0,0],[0,0,.044],.027,t);const l=a.at(0,0,.059,0,0,.285);l.box("metal",je,0,0,0,.008,.054,.033),l.box("mirror",N0,-.004,0,0,.002,.047,.029);const f=a.at(0,-.117,.049,0,0,.024);f.box("metal",je,-.091,0,-.025,.018,.021,.04),f.rod("metal",s0,[-.1,0,0],[-.083,0,0],.019,t),f.rod("metal",je,[-.153,0,0],[.091,0,0],.013,t,.019,ve),f.rod("rubber",ua,[-.178,0,0],[-.14,0,0],.016,t),f.rod("metal",me,[.059,0,0],[.098,0,0],.022,t),f.rod("enamel",pn,[.098,0,0],[.099,0,0],.016,t,.016,{rough:.069,metal:.39});for(const d of[-.127,-.115,-.083,.053,.09]){const m=d>.08?.023:d>0?.02:.016;f.rod("metal",d>.08?s0:me,[d,0,0],[d+.004,0,0],m,t,m,ve)}a.rod("metal",je,[.091,-.118,.012],[.163,-.115,.011],.009,t),a.rod("metal",s0,[.133,-.115,.011],[.133,-.115,.051],.009,t);const h=a.at(.133,-.115,.051,0,0,-.369).at(0,0,0,z);h.torus("metal",je,0,0,0,.027,.004,t,6,I0),h.rod("mirror",N0,[0,0,-.003],[0,0,.003],.024,t),a.rod("metal",me,[.145,-.115,.014],[.178,-.115,.014],.007,t);for(const d of g){const m=a.at(.162+.006*d,-.115,.014,z,d>0?-.54:.144);m.box("metal",s0,-.011,0,0,.023,.009,.005),m.torus("metal",me,-.037,0,0,.021,.0028,t,5,ve),m.rod("enamel",d<0?t2:nn,[-.037,0,-.001],[-.037,0,.001],.02,t,.02,{rough:.071,metal:.37})}if(!e.compact)for(let d=0;d<13;d++){const m=.029+d*.002;c.rod("metal",me,[m,-.255,0],[m+8e-4,-.255,0],.0125,9,.0125,ve)}}function cp(e){const t=e.compact?22:48;e.box("varnish",Ln,0,.011,0,.257,.022,.257,e.compact?0:.004),e.box("velvet",1591108,0,.026,0,.239,.008,.239);for(let r=0;r<4;r++){const a=e.at(0,0,0,r*z);a.box("varnish",kn,-.008,.07,.121,.242,.112,.016,e.compact?0:.002,{fx:122}),a.box("metal",je,-.008,.126,.121,.241,.006,.015,0,I0);for(const o of[.021,.109]){a.box("metal",me,0,o,.129,.256,.006,.002,0,ve);for(const i of g)a.box("metal",je,.111*i,o,.131,.035,.026,.004,0,ve)}if(a.box("metal",je,-.12,.064,.13,.017,.11,.004,0,ve),a.rod("metal",me,[0,.093,.126],[0,.093,r%2?.096:.076],.008,8),r%2&&a.tube("metal",me,[[-.051,.083,.132],[-.045,.051,.151],[.045,.051,.151],[.051,.083,.132]],.004,8,5),!e.compact)for(const o of g)Jn(a.at(.103*o,.109,.13),.0026)}e.box("metal",je,0,.074,.13,.067,.033,.005,e.compact?0:.003,I0),e.box("enamel",ua,0,.074,.133,.007,.014,.001);for(const r of g)Jn(e.at(.022*r,.074,.132),.003);e.lathe("metal",me,0,0,0,[[.102,.086],[.103,.101],[.102,.103],[.095,.103],[.094,.102],[.094,.086],[.102,.086]],t,ve),e.lathe("metal",je,0,0,0,[[.073,.036],[.079,.043],[.081,.09],[.087,.098],[.087,.117],[.083,.121],[.077,.121],[.075,.117],[.075,.097]],t,I0),e.rod("enamel",ai,[0,.094,0],[0,.102,0],.077,t,.077,{rough:.257});const n=e.at(0,.102,0,0,-z);n.torus("metal",me,0,0,.012,.078,.002,t,4,ve),n.torus("metal",je,0,0,.001,.058,75e-5,t,4,I0);for(let r=0;r<60;r++){const a=n.at(0,0,0,0,0,-r*q/60),o=!(r%5);a.plane("enamel",vc,0,.068,6e-4,o?.0036:.001,o?.011:.004),o&&a.plane("metal",me,0,.053,7e-4,.0035,.008,ve)}for(const r of g){const a=n.at(0,r*.03,.001);a.rod("enamel",Ia,[0,0,0],[0,0,.001],.015,t/2);for(let c=0;c<12;c++)a.at(0,0,0,0,0,c*q/12).plane("enamel",pn,0,.012,.0012,.001,.003);a.at(0,0,0,0,0,r>0?-.648:2.3).plane("enamel",nn,0,.004,.0014,.0017,.015),a.rod("metal",je,[0,0,0],[0,0,.002],.002,7);const o=n.at(0,0,r>0?.006:.004,0,0,r>0?.919:-1.064),i=r>0?.043:.064;o.box("metal",me,0,.5*i-.007,0,.0032,i+.014,.001,0,ve),o.at(0,.717*i,0,0,0,.785).box("enamel",vc,0,0,0,.008,.008,.0013)}Jn(n,.004,.006),e.patch("glass",11855855,t,3,(r,a)=>{const o=.076*(1-.998*a),i=q*r;return[o*R0(i),.116+.006*a*(2-a),o*Fo(i),r*.23,o]},{alpha:.18,rough:.087});const s=e.at(.012,.007,.201,-.31);s.rod("metal",me,[-.041,0,0],[.019,0,0],.005,9,.0045,ve),s.box("metal",je,-.041,0,0,.019,.013,.013,0,I0),s.at(.032,0,0,0,z).torus("metal",me,0,0,0,.014,.003,t/2,5,ve),e.tube("velvet",nn,[[.045,.007,.215],[.072,.004,.242],[.131,.004,.232],[.135,.004,.191],[.087,.005,.173],[.072,.037,.145],[.071,.072,.13]],.0025,e.compact?12:25,5,!1,T0),Jn(e.at(.071,.072,.13),.005)}function lp(e){const t=e.compact?9:16,n=e.at(0,.024,0,0,-z);n.box("velvet",pn,0,0,-.012,.492,.362,.024,.006,T0),n.box("paper",Ia,0,0,.006,.478,.337,.011),n.plane("paper",Jc,0,0,.012,.476,.336);for(const i of g)n.plane("enamel",pn,0,i*.146,.0122,.429,.0013),n.plane("enamel",pn,i*.213,0,.0123,.0014,.291),n.plane("enamel",nn,.204*i,0,.0124,.001,.271);const s=n.at(-.053,0,.0126);for(const i of[.04,.086,.121,.125])s.patch("paper",pn,t*3,1,(c,l)=>[(i+.00135*l)*R0(c*q),(i+.00135*l)*Fo(c*q),0]);for(let i=0;i<12;i++){const c=s.at(0,0,1e-4,0,0,i*q/12);c.plane("paper",pn,0,.079,0,.00145,.085),c.plane("paper",i%3?pn:nn,0,.132,0,.005,.006)}s.patch("paper",nn,t*2,1,(i,c)=>{const l=5.13*i;return[.139*i-.077+.044*Fo(l),.097*R0(l)+.003*c,3e-4]});for(let i=0;i<7;i++){const c=i/6,l=5.13*c;s.at(.139*c-.077+.044*Fo(l),.097*R0(l),4e-4,0,0,z*.5).plane("paper",nn,0,0,0,.006,.006)}for(let i=0;i<16;i++){const c=n.at(.141,.109-.014*i,.0127);if(c.plane("paper",i%5?pn:nn,0,0,0,.088,.0014),!e.compact)for(let l=0;l<6;l++){const f=.008+.004*R0(4*l+i);c.plane("paper",pn,.015*l-.038,.006,0,f,.0025)}}const r=n.at(.093,.052,.021,0,0,-.938);for(const i of g){const c=r.at(0,0,0,0,0,i*.298);c.rod("metal",me,[0,0,0],[0,-.118,0],.005,7,.003,ve),c.rod("metal",N0,[0,-.118,0],[0,-.171,-.006],.0027,6,3e-4)}r.rod("metal",s0,[0,0,-.006],[0,0,.007],.011,t),Jn(r,.007,.006);const a=e.at(-.103,.004,.211,-.24);a.rod("paint",nn,[-.063,0,0],[.068,0,0],.004,6),a.rod("enamel",13015409,[.068,0,0],[.084,0,0],.004,6,9e-4),a.rod("metal",ua,[.082,0,0],[.086,0,0],.001,t,4e-4);const o=e.at(.402,.047,.015,-.216);o.rod("paper",Ia,[0,0,-.222],[0,0,.222],.045,t);for(const i of g)for(const c of[.018,.029,.038])o.torus("paper",vc,0,0,.222*i,c,.0016,t,4);o.rod("velvet",Ln,[0,0,-.031],[0,0,.029],.047,t,.047,T0),o.box("metal",me,0,.047,.003,.029,.005,.034,0,ve)}function fp(e){const t=e.at(15.37,0,-4.72,.235);n2(t,nn),op(t),n2(e.at(17.75,0,-4.72,.379),np),ap(e.at(16.56,0,-4.8));const n=e.at(12.68,0,-2.8,z);sp(n),cp(n.at(-.934,.784,.438,-.129)),ip(n.at(-.393,.784,.481,-.063)),lp(n.at(.409,.784,.442,.054))}const{sin:Ft,cos:Et,PI:S0}=Math,pr=12.68,ja=20.7,Oo=-8.31,Dr=4.75,sf=3.45,dt=7.74-sf,i1=ja-pr,Po=Dr-Oo,mn=i1*.5,vo=2.8,qa=pr+mn,ur=Oo+Po*.5,As=[-8.236,-5.258,-2.28,1.69,4.676],o2=.11,ji=14.8,B1=1.75,ta=1321794,cf=2311268,hp=4286850,k1=2184037,Aa=15524291,Cs=15266545,ke=11171137,fn=6308661,X=15449963,c1=13751242,_1=7356458,Ya=5385505,bc=2563612,Me={rough:.19,metal:.79},it={rough:.28,metal:.73},Ds={fx:164,size:1},is={fx:166,rough:.168,size:1},lf=[-6.55,-2.75,.965],dp=[14.02,19.36],mp=[...lf.map(e=>[[12.968,5.55,e,.159],[.584,.311,.123,5.6]]),...dp.map(e=>[[e,5.5,-8.046,.165],[.612,.332,.146,5.1]]),...As.slice(2,4).map(e=>[[20.435,4.7,e,.127],[.352,.206,.089,4.31]]),[[16.56,4.464,-4.8,.202],[.382,.226,.107,3.55]],V6];function bn(e,t,n,s,r,a=0,o=q,i="metal",c=Me){const l=s.length-1;e.patch(i,t,r,l,(f,h)=>{const[d,m]=s[Math.round(h*l)],p=a+(o-a)*f;return[(n+d)*Ft(p),(n+d)*Et(p),m,n*p,d+m]},c)}function pp(e){const t=e.compact?28:64;e.patch("window",Cs,t,1,(n,s)=>{const r=(n-.5)*S0;return[qa+mn*Ft(r),dt+vo*Et(r),Oo+s*Po,n*10.8,s*Po]},Ds);for(const n of As){const s=(r,a,o,i=it)=>{const c=o.length-1;e.patch(r,a,t,c,(l,f)=>{const[h,d]=o[Math.round(f*c)],m=(l-.5)*S0;return[qa+(mn-d)*Ft(m),dt+(vo-d)*Et(m),n+h,l*10.8,h+d]},i)};if(s("rubber",bc,[[-.069,-.012],[-.069,.033],[.069,.033],[.069,-.012]]),s("metal",fn,[[-.061,.023],[-.061,.079],[-.038,.089],[-.038,.118],[.038,.118],[.038,.089],[.061,.079],[.061,.023]]),s("metal",ke,[[-.048,.111],[-.048,.132],[-.038,.145],[.038,.145],[.048,.132],[.048,.111]]),s("metal",X,[[-.008,.144],[0,.151],[.008,.144]],Me),!e.compact)for(const r of g)s("metal",X,[[.063*r,.046],[.065*r,.059]],Me);for(const r of[-.25,0,.25]){const a=r*S0,o=e.at(qa+(mn-.15)*Ft(a),dt+(vo-.15)*Et(a),n,0,0,-Math.atan2(vo*Ft(a),mn*Et(a)));o.box("metal",ke,0,.023,0,.222,.079,.154,0,it),o.box("enamel",k1,0,-.021,0,.136,.014,.126),o.at(0,-.031,0,z*.5).box("metal",X,0,0,0,.064,.009,.064,0,Me)}}for(const n of[-.25,0,.25]){const s=n*S0,r=e.at(qa+(mn-.023)*Ft(s),dt+(vo-.023)*Et(s),ur,0,0,-Math.atan2(vo*Ft(s),mn*Et(s)));r.box("metal",fn,0,0,0,.044,.063,Po,0,it),r.box("metal",X,0,-.034,0,.014,.008,Po,0,Me)}for(const n of g){const s=e.at(qa,dt,n<0?Oo:Dr,n<0?0:S0);s.patch("window",Cs,t,1,(a,o)=>{const i=(a-.5)*S0,c=mn*Ft(i),l=o*(vo*Et(i)+.005)-.004;return[c,l,0,c,l]},Ds);const r=(a,o,i)=>{const c=e.compact?18:44;s.patch("metal",i,c,1,(l,f)=>{const h=(l-.5)*S0;return[(mn*a+.034*f)*Ft(h),(vo*a+.034*f)*Et(h),o,l*7,f*.034]},Me)};r(.336,.182,X),r(.359,.166,ke);for(let a=-5;a<=5;a++){const o=S0*a/12,i=(mn-.066)*Ft(o),c=(vo-.066)*Et(o),l=Math.hypot(i,c),f=s.at(0,0,.038,0,0,-Math.atan2(i,c));f.box("metal",fn,0,.626*l,.039,.051,.748*l,.054,0,it),f.box("metal",X,0,.626*l,.07,.012,.748*l,.009,0,Me),f.rod("metal",X,[0,.121,.141],[0,.344*l,.141],a%2?.006:.022,6,.005,Me)}for(let a=-9;a<=9;a++){const o=(a-.45)*.158,i=(a+.45)*.158,c=a%2?.46:.77;s.patch("enamel",a%2?Aa:k1,2,1,(l,f)=>{const h=o+(i-o)*l,d=.147+f*c;return[d*Ft(h),d*Et(h),.154+.021*Ft(S0*l),l*.06,d]})}bn(s,X,.163,[[-.053,.141],[-.044,.207],[0,.217],[.046,.173],[.054,.069]],20,-z,z),s.rod("lamp",16765079,[0,0,.168],[0,0,.21],.127,20,.123,{glow:1.55})}}function a2(e,t,n,s){const r=e.compact?7:14,a=dt-o2;e.plane("window",Cs,0,o2+a/2,0,t,a,Ds),e.block(0,.113,t,.226,-.12,4.5);for(const[o,i,c,l,f,h]of[[.128,.144,.072,.048,ta,"enamel"],[.022,.167,.083,.108,X,"metal"],[.018,.135,.068,.13,ke,"metal"],[.127,.126,.064,dt-.043,fn,"metal"],[.03,.146,.073,dt-.094,X,"metal"],[.014,.137,.069,dt-.058,X,"metal"]])e.box(h,f,0,l,c,t,o,i,0,it);for(const o of n){const i=e.at(o);if(i.box("rubber",bc,0,dt*.5,.012,.14,dt,.033),i.box("metal",fn,0,dt*.5,.051,.105,dt,.088,0,it),i.box("metal",ke,0,dt*.5,.104,.076,dt,.049,0,it),i.box("metal",X,0,dt*.5,.129,.014,dt,.008,0,Me),!e.compact)for(const c of g){i.rod("metal",X,[c*.043,.14,.111],[c*.043,dt-.11,.111],.006,6,.006,Me);for(const l of[.387,1.915,3.59])i.rod("metal",ke,[c*.033,l,.128],[c*.033,l,.139],.013,9,.011,Me),i.at(c*.033,l,.14,0,0,2.78*l*c).plane("rubber",bc,0,0,0,.0028,.015)}for(const[c,l,f,h,d]of[[.188,.19,.125,.191,fn],[.262,.198,.023,.208,X],[.326,.147,.108,.143,ke],[.389,.15,.021,.171,X],[dt-.195,.145,.112,.144,ke],[dt-.136,.161,.018,.179,X],[dt-.06,.159,.135,.146,ke]])i.box("metal",d,0,c,l/2,h,f,l,0,it)}for(const[o,i,c]of[[.782,.009,ke],[.894,.027,X]]){const l=t*.5-.194;e.rod("metal",c,[-l,o,.194],[l,o,.194],i,r,i,Me)}for(let o=0;o<n.length-1;o++)for(let i=s&&o===0?1:0;i<(o===n.length-2?3:2);i++){const c=n[o]+.5*i*(n[o+1]-n[o]),l=Math.max(-t*.5+.194,Math.min(t*.5-.194,c)),f=e.at(l,0,.194);if(f.lathe("metal",ke,0,0,0,[[.038,.137],[.043,.167],[.032,.178],[.019,.243],[.014,.261],[.013,.757],[.027,.771],[.022,.849],[.036,.861],[.029,.898]],r,it),f.rod("metal",X,[0,.167,0],[0,.186,0],.035,r,.037,Me),f.rod("metal",fn,[0,.139,-.134],[0,.139,.021],.021,r),!e.compact)for(const h of g)f.rod("metal",ke,[0,.712,0],[h*.071,.885,0],.007,7,.009,it),f.rod("metal",X,[h*.071,.874,0],[h*.071,.899,0],.014,7,.014,Me)}}function r2(e){const t=e.compact?10:18;for(const[n,s,r,a,o]of[[.034,.35,.872,fn,"metal"],[.071,.279,.943,ke,"metal"],[.096,.237,1.019,X,"metal"],[.109,.209,1.05,k1,"enamel"]])e.box(o,a,0,0,n,s,r,.041,0,it);for(const n of g){const s=e.at(0,n*.252,.264,0,n<0?S0:0);s.box("metal",ke,0,.03,-.104,.126,.071,.254,0,it),s.lathe("metal",ke,0,0,0,[[.117,-.018],[.122,.016],[.109,.027],[.095,.034],[.095,.046],[.079,.056],[.061,.058],[.061,.088],[.025,.151]],t,Me),s.rod("metal",X,[0,.017,0],[0,.03,0],.116,t,.116,Me),s.ball("metal",X,0,.147,0,.025,.028,.025,t,Me)}e.rod("lamp",16767635,[0,-.243,.264],[0,.243,.264],.089,t,.089,{glow:13.2});for(let n=-2;n<=2;n++){const s=.099*Ft(.829*n),r=.264+.099*Et(.829*n);e.rod("metal",n?ke:X,[s,-.248,r],[s,.248,r],.0054,e.compact?4:7,.0054,Me)}for(const n of[-.193,.193])e.rod("metal",ke,[0,n-.008,.264],[0,n+.008,.264],.1,t,.1,Me)}function up(e){const t=e.at(pr,0,0,z);t.box("metal",fn,-ur,dt+.015,.061,Po,.156,.122,0,it),t.box("metal",ke,-ur,dt+.018,.127,Po,.096,.026,0,it),t.box("metal",X,-ur,dt+.009,.141,Po,.015,.006,0,Me);for(const[s,r]of[[Oo,2.028],[4.292,Dr]]){const a=t.at(-(s+r)*.5),o=r-s;a.box("varnish",_1,0,dt*.5,.012,o,dt,.024);for(const[c,l,f,h,d]of[[.145,.29,.077,ta,"granite"],[.283,.019,.081,X,"metal"],[.967,.031,.066,ke,"metal"],[1.028,.084,.087,Ya,"varnish"],[1.073,.015,.089,X,"metal"],[3.789,.093,.067,Ya,"varnish"],[3.876,.076,.095,X,"metal"],[4.079,.321,.071,k1,"enamel"]])a.box(d,h,0,c,f*.5,o,l,f,0,{fx:d==="varnish"?122:0});const i=Math.round(o/.417);a.box("timber",3677977,0,.623,.035,o,.645,.025);for(let c=0;c<i;c++){const l=((c+.5)/i-.5)*o;a.box("varnish",c%2?_1:8209192,l,.623,.032,o/i-.008,.648,.035)}if(!(o<1))for(const[c,l]of[[Oo+.087,-6.55],[-6.55,-2.75],[-2.75,.965],[.965,1.947]]){const f=t.at(-(c+l)*.5,2.406,.028),h=(l-c)/2;f.box("enamel",ta,0,0,.006,h*2,2.623,.012);for(const d of g)f.box("metal",ke,d*(h-.123),0,.022,.024,2.491,.027,0,it),f.box("metal",X,d*(h-.153),0,.02,.009,2.424,.018,0,Me),f.box("metal",ke,0,1.235*d,.022,2*h-.229,.024,.027,0,it),f.box("metal",X,0,1.208*d,.02,2*h-.298,.009,.018,0,Me);h>.72&&vp(f,h-.175)}}t.box("varnish",_1,-3.16,3.735,.012,2.264,1.11,.024);for(const s of[3.466,3.834,4.03,4.175])t.box("metal",X,-3.16,s,.03,2.264,.018,.037);for(const s of lf){const r=t.at(-s,2.1);r.box("varnish",Ya,0,0,.052,.224,4.2,.104);for(const a of g)r.rod("metal",ke,[a*.102,-2.1,.108],[a*.102,2.1,.108],.016,r.compact?6:10);r2(r.at(0,0,.024))}const n=e.at(qa,0,Oo);n.block(0,.025,i1,.238,-.06,4.42),n.box("varnish",_1,0,2.145,-.03,i1,4.29,.071);for(const[s,r,a,o,i]of[[.135,.27,.086,ta,"granite"],[.298,.058,.083,X,"metal"],[.923,.094,.163,Ya,"varnish"],[.984,.021,.161,X,"metal"],[3.986,.139,.184,Ya,"varnish"],[4.065,.027,.191,X,"metal"],[4.185,.218,.121,k1,"enamel"]])n.box(i,o,0,s,.5*a,i1,r,a,0,it);for(const s of g){const r=n.at(s*2.67,2.05);r.box("enamel",ta,0,.396,.043,.677,2.893,.086);for(const a of g)for(let o=0;o<3;o++){const i=a*(.367+o*.066);r.rod("metal",o?ke:X,[i,-1.147,.093],[i,1.89,.093],.024,e.compact?5:9,.021,it)}r2(r)}for(let s=-14;s<=14;s++){const r=n.at(.241*s,.612);r.box("varnish",Ya,0,0,.047,.224,.518,.065),r.box("metal",ke,0,0,.086,.012,.492,.014,0,it)}bp(n.at(0,2.434,.024))}function na(e,t,n,s,r,a,o="metal"){e.patch(o,a,16,1,(i,c)=>{const l=Math.round(i*16),f=i*q,h=r*(l%2?.229:l%4?.514:1)*(.021+.979*c);return[t+h*Ft(f),n+h*Et(f),s+r*.121*(1-c),h*Ft(f),h*Et(f)]},o==="lamp"?{glow:1.78}:Me)}function s2(e,t,n,s,r,a,o,i){const c=r[0]-s[0],l=r[1]-s[1],f=Math.hypot(c,l);e.patch(t,n,1,1,(h,d)=>{const m=(d-.5)*o/f;return[s[0]+h*c-m*l,s[1]+h*l+m*c,a,h*f,d*o]},i)}function vp(e,t){const n=e.compact?8:18;for(const r of[-.755,.755]){for(const a of g)e.patch("metal",a<0?ke:X,n,1,(o,i)=>{const c=(2*o-1)*1.077;return[t*.991*Ft(c),r+Math.sign(r)*(.118*a*Et(c)+.008*i),.031,o*2*t,i*.008]},Me),na(e,a*t*.88,r,.039,.059,X);na(e,0,r,.042,.061,c1)}const s=t>1?7:3;for(let r=0;r<s;r++){const a=r/(s-1),o=(a-.5)*2*t*.759,i=e.at(o,.116*Et(a*q),.039),c=.102+.043*Ft(a*S0);if(i.rod("enamel",cf,[0,0,-.021],[0,0,.007],c,n*2,c,is),bn(i,ke,c,[[.026,.007],[.031,.007]],2*n),i.patch("enamel",Aa,1,n,(l,f)=>{const h=(f-.5)*(S0-.007),d=a<.5?l:1-l,m=d-(1-d)*Et((a-.5)*q*.82);return[(a<.5?1:-1)*c*m*Et(h),c*Ft(h),.01,l*.22,f*.22]}),r&&r+1<s)for(const l of g){const f=.159+c;i.plane("metal",X,0,l*(f+.091),.01,.006,.28,Me),na(i,0,l*(f+.245),.012,.034,X)}}}function bp(e){const t=e.compact?52:112;e.box("enamel",ta,0,0,.006,4.17,2.924,.051,0,is);for(const a of g){e.box("metal",ke,0,1.418*a,.038,4.17,.043,.041,0,it),e.box("metal",X,0,1.341*a,.038,4.127,.012,.037,0,Me);for(const o of g)for(let i=0;i<3;i++){const c=1.967-.096*i,l=1.296-.078*i;s2(e,"metal",X,[a*c,o*.633],[a*(c-.625),o*l],.06,.013,Me)}for(const o of[-.47,0,.47])na(e,a*1.782,o,.059,o?.063:.134,c1);for(let o=0;o<4;o++)e.plane("metal",ke,1.516*a,0,.063+o*.001,.137-.034*o,2.047-o*.15,it)}e.rod("enamel",cf,[0,0,.047],[0,0,.097],1.348,t,1.34,is),bn(e,ke,1.341,[[-.047,.084],[-.042,.128],[-.012,.142],[.025,.142],[.032,.119],[.062,.098],[.062,.021]],t,0,q,"metal",it),bn(e,X,1.345,[[0,.143],[.019,.145],[.023,.135]],t),bn(e,fn,1.279,[[0,.098],[.019,.105]],t),bn(e,ta,1.186,[[0,.102],[.097,.102]],t,0,q,"enamel",is);for(let a=0;a<120;a++){const o=a%10===0,i=e.at(0,0,0,0,0,q*a/120);i.plane("metal",o?X:c1,0,1.231,.11,o?.025:.007,o?.093:a%2?.031:.047,Me),o&&(na(i,0,1.122,.113,.038,Aa),i.plane("lamp",16768943,0,1.236,.111,.011,.076,{glow:.46}))}for(const a of[.161,.543,.822,1.046,1.185])bn(e,a>.96?X:hp,a,[[0,.103],[.009,.103]],t),a===1.185&&bn(e,16108425,a,[[.002,.104],[.007,.104]],t,0,q,"lamp",{glow:.16});const n=e.at(0,0,0,0,0,-.455);for(const a of[-.094,.094])n.patch("metal",X,t,1,(o,i)=>{const c=o*q,l=1.106+.011*i;return[l*Ft(c),a+.437*l*Et(c),.116,o*6,i*.011]},Me);const s=[[[-.992,.114],[-.791,.357],[-.576,.287],[-.514,.36],[-.322,.546],[-.21,.879]],[[.421,.922],[.274,.846],[.33,.683],[.406,.48],[.579,.608],[.624,.712],[.421,.922]],[[.406,.48],[.29,.253],[.32,.142]],[[.917,-.303],[.82,-.135],[.664,-.299],[.571,-.146],[.503,-.42],[.241,-.486]],[[-.639,-.678],[-.46,-.396],[-.398,-.484],[-.267,-.318],[-.45,-.148],[-.714,-.281],[-.639,-.678]],[[-.184,-.821],[.024,-.934],[.181,-.75],[.235,-.841]]];for(const a of s)for(let o=0;o<a.length;o++){const[i,c]=a[o];o&&s2(e,"lamp",11388633,a[o-1],a[o],.117,.007,{glow:.32}),!(o===a.length-1&&i===a[0][0])&&na(e,i,c,.122,o%3?.039:.067,16768158,"lamp")}const r=h0(85211);for(let a=0;a<(e.compact?51:122);a++){const o=r()*q,i=.242+.817*Math.sqrt(r()),c=e.at(i*Ft(o),i*Et(o),.112,0,0,z*.5),l=.009+r()*.016;a%4===0?c.plane("lamp",12243176,0,0,0,l,l,{glow:.31}):c.plane("metal",a%3?c1:X,0,0,0,l,l,Me)}na(e,0,0,.143,.328,X),e.rod("metal",ke,[0,0,.134],[0,0,.207],.068,22,.059,Me),e.ball("lamp",16767890,0,0,.216,.044,.044,.027,10,{glow:2.84})}function xp(e){function t(c,l,f,h,d,m){const p=(l-c)/d,u=(h-f)/m;e.box("metal",fn,(c+l)*.5,-.086,(f+h)*.5,l-c,.168,h-f,0,it);const b=[3228756,3689302,3557203,3294291,3622739];for(let v=0;v<d;v++)for(let x=0;x<m;x++){const y=c+p*(v+.5),k=f+u*(x+.5);e.at(y,0,k,0,-z,(v+x)%2*S0).plane("granite",b[(v*3+x)%5],0,0,0,p-.0024,u-.0024,{rough:.186+v%3*.008,ox:y,oy:k,size:1.5})}}t(pr,ja,Oo,B1,8,10),t(pr,ji,B1,Dr,2,3);const n=e.at(0,0,0,0,-z);for(const c of[.285,.364,.547]){const l=pr+c,f=ja-c,h=Oo+c,d=B1-c,m=c===.364?.068:.012,p=c===.364?"granite":"metal";n.plane(p,c===.364?Aa:ke,(l+f)*.5,-h,.001,f-l+m,m),n.plane(p,c===.364?Aa:ke,(l+f)*.5,-d,.001,f-l+m,m);for(const u of[l,f])n.plane(p,c===.364?Aa:ke,u,-(h+d)*.5,.001,m,d-h-m)}const s=n.at(18.38,-.56,.0016),r=e.compact?48:96;bn(s,ta,.464,[[0,0],[.482,0]],r,0,q,"granite",{rough:.145});for(const c of[.462,.548,.869,.936,1.005])bn(s,X,c,[[0,8e-4],[c>.9?.012:.008,8e-4]],r);for(let c=0;c<48;c++){const l=c*q/48,f=s.at(0,0,.001,0,0,-l);if(f.plane("metal",c%2?X:c1,0,.904,0,.009,c%2?.027:.056,Me),!(c%3)){const h=c%6?.191:.291;for(const d of g)f.patch("metal",d>0?ke:X,1,1,(m,p)=>[(d*.042+(m-.5)*.084)*(1-.984*p),.559+h*p,4e-4,.084*m,p*h],Me)}c%12||na(f,0,.973,6e-4,.024,Aa)}const a=ja-ji,o=Dr-B1,i=n.at((ja+ji)*.5,-6.5*.5);i.plane("window",Cs,0,0,-.055,a,o,Ds);for(let c=0;c<4;c++){const l=c%2?a:o,f=c%2?o:a,h=i.at(0,0,0,0,0,c*z).at(0,l*.5),d=[[-.047,-.058],[-.047,-.021],[-.036,-.012],[-.036,-.006],[-.028,-.001],[.036,-.001],[.04,.004],[.069,.004],[.082,-.008],[.135,-.009]];h.patch("metal",ke,1,d.length-1,(u,b)=>{const[v,x]=d[Math.round((d.length-1)*b)];return[(u-.5)*(f+2*v),v,x,u*f,v+x]},it),h.patch("metal",X,1,1,(u,b)=>{const v=.042+b*.019;return[(u-.5)*(f+2*v),v,.005,u*f,v]},Me);const m=Math.round(f/.213);for(let u=0;u<m;u++){const b=(u+.5)*f/m-f*.5;h.rod("metal",fn,[b,0,-.008],[b,0,.0015],.015,e.compact?5:9,.013,it),e.compact||h.at(b,0,.002,0,0,u*.713).plane("metal",X,0,0,0,.018,.003,Me)}const p=h.at(-f*.5,0,-.032,0,0,-z);bn(p,fn,.031,[[0,0],[.32,0]],15,0,z,"metal",it),bn(p,X,.351,[[0,-.011],[.005,.007],[.017,.01],[.026,-.011]],16,0,z);for(let u=0;u<7;u++)p.at(0,0,.003,0,0,-z*(u+.5)/7).patch("metal",u%2?X:ke,2,2,(v,x)=>[(v-.5)*(.017+.042*x),.091+.231*x,.006*Ft(v*S0),v*.043,x*.172],Me)}}function Bu(e){const t=e.zone("belvedere").at(0,sf,0);xp(t),pp(t),a2(t.at(ja,0,ur,-z),Po,As.map(n=>n-ur),!1),a2(t.at(qa,0,Dr,S0),i1,[-mn+.074,0,mn-.074],!0);for(const n of As.slice(2,4)){const s=t.at(ja,1.25,n,-z),r=e.compact?10:16;s.rod("metal",ke,[0,0,.086],[0,0,.231],.036,r,.036,Me),s.rod("metal",ke,[0,-.098,.265],[0,.098,.265],.051,r,.051,it),s.ball("lamp",16768689,0,0,.265,.103,.112,.103,r,{glow:9.6});for(const a of g)s.rod("metal",X,[0,a*.093,.265],[0,a*.115,.265],.064,r,.032,Me)}up(t),ep(t),fp(t)}const Ka=(e,t,n,s,r,a)=>[[...e,t],[n,s,r,a]],cs=[...L3.map(e=>Ka(e,.24,.77,.497,.267,6.45)),...bm.map(e=>Ka(e,.237,.442,.365,.254,3.22)),...S3.map(e=>Ka(e,.243,.82,.418,.154,7.85)),..._m.map((e,t)=>t===2?Ka(e,.168,.61,.293,.119,5.61):Ka(e,.136,.421,.206,.073,4.85)),Ka(Ms,.168,.796,.394,.124,6.85),...as,...S6,...mp];function _u(e){const t=e.zone("baths").at(19.9,0,-25),n=e.compact,s=t.motion(55),r=t.motion(56),a=t.motion(57),o=t.motion(58),i=new F2(1,1,1,n?4:6,n?6:10,!0),c=new _i(1,n?4:5,3),l=new _i(1,n?6:9,n?4:6);for(const h of[i,c,l])h.deleteAttribute("uv");const f=h0(8054115);for(const[h,d]of[[.036,8],[.064,14],[.094,20],[.124,26]])for(let m=0;m<d;m++){let x=function(M,w,P,D){M.mesh("glass",12641257,w,u,P,b,.003,.003,.003,{fx:156,ox:v,oy:D})};const p=q*(m+.5)/d,u=h*Math.cos(p),b=h*Math.sin(p),v=f();s.mesh("glass",12379884,i,u,1.0975,b,.002,2.177,.002,{fx:155,ox:v});for(let M=0;M<5;M++){const w=(M+f())/5;(!n||M%3===0)&&x(r,c,2.186-w*2.177,w)}const y=f(),k=f();x(a,c,.013+y*.08,1+y),n||x(a,c,.013+k*.08,1+k);const L=.045+.925*f();x(o,l,2.186-L*2.177,2+L),m%3===0&&x(o,l,2.181,2)}}const ff=`
float showerFlight(float y,float gravity){
  float d=clamp((2.186-y)/2.177,0.,1.);
  float initial=1.-gravity;
  return 2.*d/(initial+sqrt(initial*initial+4.*gravity*d));
}
`,gp=ff+`
void orbitShower(int id,inout vec3 p,inout vec3 n,float t,float lift){
  float seed=uv.x;
  // Individual feeds lose pressure at different times inside the
  // same envelope as the sound. A final bead stays on the rubber.
  float loose=smoothstep(.14+.42*seed,.45+.42*seed,lift);
  if(id==58?loose==0.:loose==1.){
    p=vec3(19.9,id==57?.011:2.186,-25.);
    return;
  }
  bool strand=id==55;
  vec2 origin=vec2(19.9,-25.);
  vec2 hole=p.xz-origin-n.xz*(strand?.002:.003);
  float radius,stretch=1.;
  float phi=6.2831853*seed;
  float rate=1.93+.235*seed;
  float gravity=9.81/(2.*2.177*rate*rate);
  vec2 across=vec2(-hole.y,hole.x);
  vec2 splay=hole*(1.28+.62*seed)+across*(.22*cos(phi*3.));
  vec3 elongation=vec3(0.,1.,0.);
  float u,emission=t;
  if(id==58){
    // These drops never wrap a particle clock. Arrest a parcel on its
    // own stream, then carry it free on a slow, slightly elliptic drift.
    float d=uv.y-2.;
    u=showerFlight(2.186-2.177*d,gravity);
    float swing=.64*t+phi+2.5*d;
    float drift=loose*4.*d*(1.-d);
    radius=loose*(d==0.?.004+.002*seed:.004+.019*seed*seed);
    stretch=1.+.12*sin(1.63*t+phi)+.6*(1.-loose);
    p.xz=drift*vec2(.106*cos(swing)-.084,.123*sin(.79*t+phi));
    p.y=2.186-2.177*d*(1.-.28*loose)+drift*.071*sin(swing*1.34);
    if(d==0.)p.y-=radius*stretch*.74;
    else{
      elongation=normalize(vec3(.53*cos(swing),1.,.47*sin(phi+.58*t)));
      stretch+=.068*cos(.81*t-8.3*d);
      radius*=inversesqrt(stretch);
    }
  }else{
    p.xz=vec2(0.);
    if(strand){
      p.y=2.186-(2.186-p.y)*(1.-loose);
      u=showerFlight(p.y,gravity);
      // Conserve flux as the jet accelerates.
      radius=(.00162+.00053*seed)*inversesqrt(1.+2.*gravity*u/(1.-gravity))*(1.-loose);
    }else if(id==56){
      u=fract(uv.y+t*rate);
      p.y=2.186-2.177*u*(1.+gravity*(u-1.));
      float birth=smoothstep(.06,.39,u)*(1.-smoothstep(.978,1.,u));
      radius=(.00145+.0021*uv.y)*birth*(1.-loose);
      stretch=2.6+3.1*u;
    }else{
      u=1.;
      // Short ballistic arcs off the drain, pitching out in all directions.
      float h=.024+.104*seed*seed,period=sqrt(.816*h);
      float v=fract(uv.y+t/period);
      emission-=v*period;
      float angle=phi+uv.y*13.7;
      vec2 kick=vec2(cos(angle),sin(angle))*(.067+.125*seed);
      p.xz+=kick*v;
      p.y=.011+4.*h*v*(1.-v);
      radius=(.0016+.0017*seed)*(1.-loose)*smoothstep(0.,.075,v)*(1.-smoothstep(.78,1.,v));
      stretch=1.+1.68*abs(1.-2.*v);
      elongation=normalize(vec3(kick.x,4.*h*(1.-2.*v),kick.y));
    }
  }
  // The same two transverse modes travel down the jet, offset an
  // escaping bead and fix the launch point of its splash at impact.
  float phase=u-rate*emission;
  float a=13.7*phase+phi*4.,b=9.4*phase-phi*2.;
  vec2 bend=.084*across*sin(a)+.058*hole*sin(b);
  p.xz+=origin+hole+u*(splay+u*bend*(id==58?1.-loose:1.));
  // The grate stands 5 mm proud of the mosaic. Carry the outer jets
  // and their splash roots down to the tile beyond its brass lip.
  if(id!=58&&p.y<.128){
    float tile=smoothstep(.139,.146,length(p.xz-origin));
    p.y-=.005*tile*(1.-smoothstep(.012,.128,p.y));
  }
  if(strand||id==56){
    vec2 slope=splay+u*(2.*bend+u*(.084*13.7*across*cos(a)+.058*9.4*hole*cos(b)));
    slope/=2.177*(1.+gravity*(2.*u-1.));
    if(strand){
      p.xz+=radius*n.xz*(1.+.21*u*sin(a-b));
      n=normalize(vec3(n.x,dot(n.xz,slope),n.z));
      return;
    }
    elongation=normalize(vec3(-slope.x,1.,-slope.y));
  }
  vec3 along=dot(n,elongation)*elongation;
  p+=radius*(n+along*(stretch-1.));
  n=normalize(n+along*(1./stretch-1.));
}
`,yp=ff+`
vec4 orbitShowerGlass(int fx,vec3 p,vec3 n,vec3 v,vec2 coords,float t,float lift,float night){
  if(!gl_FrontFacing)discard;
  float seed=coords.x,film=1.,flare=0.;
  if(fx==155){
    float rate=1.93+.235*seed;
    float u=showerFlight(p.y,9.81/(2.*2.177*rate*rate));
    float phase=u-rate*t;
    float pulse=sin(22.5*phase+37.*seed)+.61*sin(36.8*phase-17.*seed)+.23*cos(11.7*phase+19.*seed);
    float broken=smoothstep(.16+.18*seed,.76,u);
    film=mix(1.,smoothstep(-.52,.25,pulse),broken);
    flare=smoothstep(.99,1.71,pulse)*(.24+.76*u);
    float contact=(1.-smoothstep(.01,.042,p.y))*smoothstep(-.67,.95,pulse);
    film=mix(film,1.,contact);
    flare+=.44*contact;
    n=normalize(n+vec3(0.,(.034+.157*u)*pulse,0.));
    film*=1.-smoothstep(.14+.42*seed,.45+.42*seed,lift);
  }
  float f=clamp(abs(dot(n,v)),0.,1.);
  float edge=pow(1.-f,3.);
  vec3 r=reflect(-v,n);
  // The opal tube runs along z, above and behind the rose. Resolve
  // the closest point to the reflected ray for a long warm highlight.
  float z=p.z+r.z*(2.935-p.y)/max(.04,r.y);
  vec3 lamp=normalize(vec3(20.31,2.935,clamp(z,-25.416,-24.584))-p);
  float bar=pow(max(0.,dot(lamp,r)),118.);
  vec3 oculus=normalize(vec3(16.19,0.,-24.04)-p);
  float cool=pow(max(0.,dot(r,oculus)),23.);
  vec3 silver=mix(vec3(.174,.287,.327),vec3(.076,.159,.184),night);
  float alpha=.18+.39*edge+.13*flare;
  if(fx==156){
    // The lit fan of tile turns upside down in the suspended drops.
    vec3 q=refract(-v,n,.7502);
    vec3 exitN=normalize(n-2.*dot(q,n)*q);
    vec3 ray=refract(q,-exitN,1.333);
    float fan=smoothstep(.28,.84,ray.x);
    float top=smoothstep(-.06,.22,ray.y+(p.y-1.978)*.95);
    float milk=pow(max(0.,dot(ray,lamp)),18.);
    silver=mix(silver,mix(vec3(.028,.104,.101),vec3(.372,.353,.252),top),fan);
    alpha=.38+.44*edge+.16*milk;
    // Only the slow suspended lenses are large enough to resolve the
    // thirteen rays of the tiled arch. Follow the transmitted ray back
    // to that wall or out into the room, lit by the local probe field.
    if(coords.y>=2.){
      vec3 through=suiteRay(p,ray,.061);
      vec2 tile=p.zy-vec2(-25.,1.978)+ray.zy*((20.61-p.x)/max(.001,ray.x));
      float radius=length(tile);
      float arch=smoothstep(-.007,.007,tile.y)*(1.-smoothstep(.736,.749,radius));
      float angle=atan(tile.x,max(.001,tile.y));
      float fanlight=.5+.5*cos(angle*13.)*(1.-smoothstep(.04,.26,fwidth(angle)));
      vec3 jade=mix(vec3(.077,.196,.171),vec3(.609,.529,.315),arch*fanlight);
      float frame=1.-smoothstep(.027,.046,abs(length(vec2(tile.x,max(0.,tile.y)))-.79));
      jade=mix(jade,vec3(.936,.819,.563),frame);
      vec3 energy=.32+min(vec3(.72),orbitGI(p,n)*bounce);
      float wall=smoothstep(.014,.13,ray.x)*(1.-smoothstep(.826,.958,abs(tile.x)));
      wall*=smoothstep(-1.984,-1.94,tile.y)*(1.-smoothstep(1.06,1.2,tile.y));
      silver=mix(through,jade*energy,wall);
      alpha+=.24;
    }else if(coords.y>=1.){
      silver+=vec3(.335,.32,.243)*(.55+.45*seed);
      alpha+=.21;
    }
    silver+=vec3(2.35,1.68,.96)*milk;
  }
  vec3 rim=mix(vec3(.189,.396,.455),vec3(.939,.691,.36),smoothstep(-.33,.85,r.y));
  vec3 color=silver+rim*(edge+.73*flare);
  color+=vec3(4.87,3.84,2.24)*bar+vec3(.99,1.83,2.52)*cool*(1.-.72*night);
  if(p.y>1.64&&dot(r,sunDir)>.94&&sunPower.r>.01){
    color+=sunPower*pow(max(0.,dot(r,sunDir)),181.)*shadow(p,n);
  }
  return vec4(color,film*min(.96,alpha+.61*bar+.31*cool));
}
`,{sin:ko,cos:ia,PI:wp,abs:$s,hypot:hf}=Math,Vr=15252850,vr=10975549,zp=6373668,el=16773070,kp=6631198,qp=4793625,Mp=15320720,i2=1649973,Lp=2314071,Tp=4990999,df=e=>e.at(12.68,3.45,-13.275,z).at(0,.81,.465),tl=e=>df(e).at(-.902,.133,-.026,-.191),mf=[16.63,0,-24.07,-.664],pf=[1.176,0,1.046,-2.244],uf=[.023,.455,.078,.313],vf=e=>e.at(0,3.45).at(...mf).at(...pf).at(...uf);function bf(e,t){const n=e(new E2).at(t).pose.elements;return[n[12],n[14],n[0],n[2]].map(s=>s.toFixed(7)).join(",")}const c2=(e,t)=>e(new E2).at(0,t).pose.elements[13].toFixed(7);function l2(e,t){const n=e.compact?16:36,s=(o,i,c=0)=>{const l=o*q,f=h=>Math.sign(h)*$s(h)**.61;return[(i*.095+c)*f(ia(l)),(i*.045+c)*f(ko(l))]};function r(o,i,c,l={}){e.patch(o,i,n,c.length-1,(f,h)=>{const[d,m,p=0]=c[Math.round(h*(c.length-1))],[u,b]=s(f,d,p);return[u,m,b,.464*f,.052*h]},l)}if(r("varnish",kp,[[.02,.001],[.79,.001],[.948,.007],[.997,.014],[1,.017]],{rough:.42}),r("metal",vr,[[1,.017],[1,.02,5e-4],[1,.021,-.003],[1,.015,-.004]]),r("velvet",t?Mp:qp,[[1,.018,-.004],[.93,.01,-.002],[.74,.008],[.002,.008]]),!e.compact){r("linen",12686425,[[.979,.0108],[.979,.0113]]);const o=96;for(let i=0;i<o;i++){const[c,l]=s(i/o,.994),[f,h]=s((i+.6)/o,.994);e.at((c+f)/2,.014,(l+h)/2,Math.atan2(c-f,l-h)).box("linen",12486480,0,0,0,63e-5,54e-5,hf(c-f,l-h))}}if(!t)return;const a=e.at(0,.0085,0,0,-z);for(let o=-4;o<=4;o++)a.at(0,-.011,0,0,0,.275*o).plane("metal",vr,0,.011,0,88e-5,.024-.0013*$s(o));a.rod("enamel",Lp,[0,-.011,0],[0,-.011,.0011],.004,12);for(const o of g)for(const i of[-.008,.008])a.plane("metal",vr,o*.046,i,0,.035,51e-5)}function Sp(e){l2(e,!1),l2(e.at(0,.021,-.045,0,-1.36).at(0,.021,.045,0,wp),!0);for(const r of g){const a=e.at(.054*r,.021,-.044);a.rod("metal",vr,[-.015,0,0],[.015,0,0],.0037,8);for(const o of g)a.rod("metal",Vr,[o*.006,0,0],[o*.008,0,0],.0041,8)}e.box("metal",vr,0,.014,.046,.031,.012,.004,.002),e.rod("metal",Vr,[0,.014,.047],[0,.014,.05],.004,10);const t=e.compact?14:36,n=e.compact?4:7,s=e.at(-.004,.019,0,.073);for(const r of g){const a=s.at(.033*r,0,0,0,0,-.044*r),o=.0261,i=.0197;a.patch("metal",Vr,t,n,(l,f)=>{const h=q*l,d=.00115*ia(q*f);return[(o+d)*ia(h),.00114*ko(q*f),(i+d)*ko(h),l*.144,f*.007]},{rough:.178}),a.patch("glass",13755870,t,e.compact?3:6,(l,f)=>{const h=q*l,d=1-.994*f;return[o*d*ia(h),.0032*(1-d*d),i*d*ko(h),l*.144,f*.022]},{alpha:.27,rough:.051}),a.tube("metal",Vr,[[r*o,0,0],[.034*r,0,0],[.034*r,-.002,-.004]],.0014,5,5),a.rod("metal",zp,[r*.034,-.005,-.004],[r*.034,.001,-.004],.00183,6),a.ball("pottery",el,-r*.028,-.004,.005,.0027,.004,.004,7);const c=-.006-.0016*r;s.tube("metal",vr,[[.067*r,-.004,-.004],[.059*r,c,-.001],[.018*r,c,.004*r],[-.029*r,c,.008*r]],99e-5,e.compact?5:12,5),s.tube("varnish",Tp,[[-.028*r,c,.008*r],[-.049*r,c,.01*r],[-.059*r,c+7e-4,.014*r]],.00177,7,6)}s.tube("metal",Vr,[[-.009,0,.004],[-.005,.002,.008],[0,.002,.009],[.005,.002,.008],[.009,0,.004]],.0012,e.compact?6:12,6)}function Fs(e,t){const n=Math.min($s(t-.033),$s(t+.033)),s=Math.max(0,(e-.043)/.05)**3;return 34e-5+.00146*Math.exp(-n*99)+71e-5*ia(47*t)*s+8e-4*s+.0012*(t/.095)**6}function Pp(e){const t=h0(43829);((s,r,a,o)=>{let i=0;const c=[];for(let f=0;f<o;f++){const h=t()<.21?1.8:1,d=t()<.17?.6:0,m=.8+t()*.55,p=e.compact?6:9;for(let u=0;u<p;u++){const b=u/p,v=q*b,x=.49*(1-ia(v))*h-d*Math.max(0,ko(v*2));c.push([s+a*(i+m*b+.29*ko(v)+.45*x),r+a*(-x+.11*ko(.87*(i+b))),23e-5+14e-5*(1-ia(v+.2))])}i+=m}const l=c.length-1;e.patch("paper",i2,l,1,(f,h)=>{const d=Math.round(f*l),m=c[Math.max(0,d-1)],p=c[Math.min(l,d+1)],u=p[0]-m[0],b=p[1]-m[1],v=(h-.5)*c[d][2]/Math.max(1e-5,hf(u,b)),x=c[d][0]+v*b,y=c[d][1]-v*u;return[x,Fs(x,y)+49e-5,y,x,y]})})(.017,.067,.0066,7),e.patch("paper",i2,30,1,(s,r)=>{const a=.046+.037*ko(5.7*s),o=.069+.0039*ia(5.7*s)+.004*ko(5.7*s)+57e-5*r;return[a,Fs(a,o)+6e-4,o,a,o]})}function Rp(e){e.patch("paper",el,e.compact?7:15,e.compact?15:30,(t,n)=>{const s=(t-.5)*.186,r=(.5-n)*.193;return[s,Fs(s,r),r,s,r]},{rough:.87,size:0,ox:-10});for(const t of g)e.patch("paper",12490607,6,1,(n,s)=>{const r=(n-.5)*.154,a=t*(.084+7e-4*s);return[r,Fs(r,a)+57e-5,a,r,a]});Pp(e),Ip(e.at(0,0,-.045))}function Ip(e){const t=e.compact?4:8;for(const n of g)for(const s of g){let r=function(o,i,c=0){return[s*o*(.045+.033*i),.00185+.019*i+.008*i*o*o,n*(.014+.011*i-o*(.005+.02*i)+c),o*.089,i*.023]},a=function(o,i,c=0){const l=s*o*(.055*(1-i)+1e-4);return[l,.0034+.059*i,n*(.012*(1-i)*(1-o)+c)+.0023*i,l,i*.06]};if(e.patch("paper",s<0?16443065:15320981,t,2,(o,i)=>r(o,i)),e.patch("paper",9911079,t,1,(o,i)=>r(o,.79+i*.063,36e-5)),e.patch("paper",el,t,1,(o,i)=>{const c=r(o,1);return c[2]*=1-.19*i,c[1]-=.002*i,c}),e.patch("paper",s<0?16773070:15256995,t,5,(o,i)=>a(o,i)),e.patch("paper",2639218,t,1,(o,i)=>a(o,.49+.022*i-.014*o*o,43e-5)),s>0)for(const o of[.009,.015])e.patch("paper",2571367,1,2,(i,c)=>{const l=.416+.16*c;return a((o+.0012*i+.0018*c)/(.055*(1-l)+1e-4),l,53e-5)})}}function Vu(e){const t=e.zone("study");Rp(tl(t).motion(72)),Sp(df(t).at(1.163,-.001,.013,.135))}const jp=bf(tl,.093),Ap=bf(vf,.001),Cp=`
mat2 leafCurl(float a){
  float c=cos(a),s=sin(a);
  return mat2(c,s,-s,c);
}
void orbitPersonal(int actor,inout vec3 p,inout vec3 n,float clockTime,float t,float rise,float age){
  if(actor==72){
    bool loose=p.x<14.5;
    vec4 pivot=loose?vec4(${jp}):vec4(${Ap});
    vec2 u=pivot.zw,v=vec2(-u.y,u.x);
    vec2 q=p.xz-pivot.xy;
    float x=dot(q,u),z=dot(q,v);
    float settle=smoothstep(-.42,1.82,age);
    float bend=smoothstep(loose?.15:.35,.91,rise)*(1.-smoothstep(-1.3,.68,age));
    float angle=bend*(loose?.71+.29*cos(.76*clockTime):2.09+.68*cos(.57*clockTime+2.31));
    angle+=loose?.21*settle:.09*settle;
    if(!loose&&x<-.001){
      // The opposite leaf remains bound along the left of the gutter.
      // Use its own hinge and a much smaller curl than the illustration.
      x+=.002;
      angle=bend*(.235+.107*cos(.68*clockTime+1.66))+.022*settle;
    }
    angle*=1.+.21*sin(.77*clockTime+12.*z)*bend;
    if(angle<.0001)return;
    // Use arc length along the page so the painted plate follows
    // the bound leaf around the fold.
    float k=angle/(loose?.186:.163);
    float height=p.y-(loose?${c2(tl,.001)}:${c2(vf,.023)});
    float radius=1./k-height,theta=k*x;
    vec2 local=vec2(dot(n.xz,u),n.y);
    // Roll all the pigment through the same local angle. Its distance
    // from the neutral sheet survives even a turn through 180 degrees.
    p.xz+=u*(sin(theta)*radius-x);
    float chord=sin(.5*theta);
    p.y+=2.*chord*chord*radius;
    vec2 normal=leafCurl(theta)*local;
    n.xz+=u*(normal.x-local.x);
    n.y=normal.y;
    if(loose){
      float unbound=smoothstep(.28,.97,bend);
      p.y+=unbound*(.213+.019*cos(.88*clockTime));
      p.xz+=unbound*(v*(.064+.028*cos(.48*clockTime))+u*(.047*sin(.73*clockTime)));
      p.xz+=settle*(.019*u-.023*v);
    }
    return;
  }
  if(actor==73){
    // Flexible palm rachises and young fern blades unload from the
    // tips inward. The trunk, root and petioles stay pinned.
    if(rise<=.001)return;
    bool palm=p.y>4.67;
    float side=p.x<16.6?1.:-1.;
    vec2 stem=palm?vec2(side>0.?13.52:19.61,-27.27):
      p.z> -24.?vec2(19.878,-19.584):vec2(side>0.?13.284:19.826,-26.76);
    vec2 arm=p.xz-stem;
    float r=length(arm),s=palm?1.45:.44;
    float f=clamp((r-(palm?.29:.073))/s,0.,1.);
    float release=smoothstep(.08,.97,rise);
    float h=release*(.122+.019*cos(clockTime*.86+side+1.22*arm.y));
    float dy=h*s*f*f;
    n=normalize(n-vec3(arm.x,0.,arm.y)*n.y*(2.*h*f/max(r,.02)));
    p.y+=dy;
    p.xz-=arm*(.118*h*f*f);
    return;
  }
  // Each blossom has a single encoded seed, including the pollen
  // and all five petals. The last flower lands beside the fallen fruit.
  float i=round(finish.w*255.)-180.;
  bool branch=i>8.5,pot=i>4.5;
  float a=i*2.399963+.37;
  vec3 anchor=branch?vec3(18.785,4.572,-19.229):
    pot?vec3(19.425,3.969,-18.813)+.292*vec3(sin(a),0.,cos(a)):
        vec3(18.984,3.452,-19.362)+vec3(.283*sin(a),0.,.222*cos(a));
  float flight=smoothstep(10.+i*.71,15.+i*.71,t)*max(smoothstep(.08,.96,rise),smoothstep(-7.,-5.,age));
  float lag=sin(i*1.7);
  float landed=smoothstep(-.97+lag*.21,2.22+lag*.48,age);
  float air=flight*(1.-landed);
  if(air+landed<.00001)return;
  float phase=clockTime*(.38+.057*lag)+a;
  p-=anchor;
  float unbound=smoothstep(.07,.52,air);
  mat2 turn=leafCurl(air*(1.94*lag+.64*cos(phase))+.5*landed);
  mat2 tilt=leafCurl(unbound*(1.08+.91*sin(phase)));
  p.xz=turn*p.xz;n.xz=turn*n.xz;
  p.xy=tilt*p.xy;n.xy=tilt*n.xy;
  p+=anchor;
  p.y+=air*(.87+.28*lag+.086*sin(phase));
  p.xz+=air*(vec2(-.31,-.206)+.13*vec2(cos(phase),sin(phase)));
  if(branch)p+=landed*vec3(-.194,-1.119,-.054);
  else if(!pot)p.xz+=landed*vec2(-.104+.054*lag,-.118+.063*cos(a));
}
`,{sin:oe,cos:de,abs:$r,sqrt:Dp,max:xf,exp:$p,PI:_n}=Math,Ko=9655866,ri=11629899,ro=4598052,ft=11302723,Ke=15384182,gf=3176047,va=2116945,Fp=9846579,ls=14063954,Ea=15588032,Fa=16446175,fs=1841434,ca=14276294,se=(e,t,n)=>e.compact?t:n,so=e=>$p(-e*e),ba=(e,t,n)=>[e*oe(n),t,-e*de(n)],f2=e=>Math.sign(e)*$r(e)**.52;function yf(e,t,n,s,r,a,o,i=()=>0,c=!1){const l=o.length-1,f=o[0][0],h=(m,p)=>{const u=s+(r-s)*m,[b,v,x=0]=o[p];return[b,v+x*i(m),u]},d=[0];for(let m=0;m<l;m++)d.push(d[m]+Math.hypot(o[m][0]-o[m+1][0],o[m][1]-o[m+1][1]));if(e.patch(t,n,a,l,(m,p)=>{const u=Math.round(l*p),[b,v,x]=h(m,u);return[...ba(b,v,x),x*f,d[u]]}),!!c)for(const m of[0,1]){let p=0,u=0;for(let b=0;b<l;b++){const[v,x]=h(m,b);p+=v/l,u+=x/l}e.patch(t,n,l,1,(b,v)=>{const[x,y,k]=h(m,Math.round(l*(m?1-b:b)));return[...ba(v?p:x,v?u:y,k),v?p:x,v?u:y]})}}function wf(e,t,n,s,r){const a=t?1.85:.493,o=t?1.105:.926,i=t?.362:.305,c=u=>-i*Math.pow($r(2*u-1),t?3.1:2.4),l=se(e,3,6)*s,f=(u,b,v,x=!1)=>yf(e,u,b,-n,n,s*2,v,c,x);f("varnish",Ko,[[a-.065,.142],[a-.065,o-.035,1],[a-.052,o-.009,1],[a-.016,o,1],[a-.002,o-.009,1],[a,o-.036,1],[a,.14],[a-.065,.142]],!0);for(const u of[.044,.067])f("metal",u<.05?Ke:ft,[[a-.001,o-u,1],[a+.004,o-u,1],[a+.004,o-u-.009,1],[a-.001,o-u-.009,1]]);f("varnish",ri,[[a-.024,.223],[a+.003,.218],[a+.003,.153],[a-.032,.145]]),f("metal",Ke,[[a,.187],[a+.005,.185],[a+.005,.173],[a,.171]]);for(let u=1;u<s;u++){const b=u/s,v=n*(2*b-1),x=e.at(0,0,0,-v),y=o+c(b)-.122;x.box("metal",ft,0,(y+.254)*.5,-a,.007,y-.254,.004),e.compact||x.at(0,y,-a,0,0,_n/4).box("metal",Ke,0,0,0,.018,.018,.004)}const h=e.compact?[[-.153,.314,0,.012],[-.169,.421,0,.02],[-.136,o-.076,1,.032],[-.106,o-.034,1,.014],[-.048,o-.033,1,0]]:[[-.115,.309,0,0],[-.163,.388,0,.013],[-.168,.421,0,.025],[-.158,.463,0,.029],[-.152,o*.63,.43,.042],[-.139,o-.104,1,.037],[-.131,o-.066,1,.027],[-.113,o-.04,1,.014],[-.093,o-.027,1,.005],[-.065,o-.028,1,0],[-.045,o-.043,1,0]],d=h.length-1,m=(u,b)=>{const v=(u*2-1)*(n+.002),[x,y,k,L]=h[Math.round(b*d)],M=u*s,w=$r(oe(_n*M))**.56,P=1+.091*oe(M*2.5+b*.6)+.084*de(b*14.4+3*M),D=so((u-.5)*2.4),T=a+x-L*w*P,S=y+c(u)*k+.007*w*k+.002*oe(v*53)*D;return[...ba(T,S,v),v*a,S]};e.patch("velvet",r,l,d,m,{size:.53});for(const u of[0,1])if(e.patch("velvet",r,d,1,(b,v)=>{const x=u?1-b:b,y=m(u,x);return v?[...ba(a-.046,y[1],(u?1:-1)*(n+.002)),.18,y[1]]:y}),!e.compact){const b=h.map((v,x)=>m(u,x/d).slice(0,3));e.tube("velvet",r,b,.0056,13,5)}const p=Array.from({length:l+1},(u,b)=>m(b/l,(d-1)/d).slice(0,3));e.tube("linen",t?13480311:12747339,p,.005,l,4)}function xc(e,t){for(let n=-5;n<=5;n++){const s=e.at(0,0,0,0,0,n*.266),r=n%2?.77:1;s.patch("metal",n%2?ft:Ke,1,1,(a,o)=>{const i=t*(.071+o*(r-.071));return[(a-.5)*i*.122,i,.002,i*a,i]})}e.rod("metal",Ke,[0,0,-.001],[0,0,.005],t*.139,12)}function Op(e){const n=se(e,22,47),s=1.094-.002,r=(o,i,c)=>yf(e,o,i,-s,s,n,c,void 0,o!=="metal");r("varnish",ro,[[1.148,0],[1.148,.083],[1.799,.083],[1.799,0],[1.148,0]]),r("metal",ft,[[1.144,.011],[1.144,.065],[1.802,.065],[1.802,.011],[1.144,.011]]),r("varnish",Ko,[[1.097,.084],[1.076,.105],[1.076,.28],[1.091,.293],[1.827,.293],[1.846,.268],[1.846,.095],[1.097,.084]]),r("metal",Ke,[[1.073,.1],[1.073,.119],[1.082,.119],[1.082,.1],[1.073,.1]]),wf(e,!0,1.094,21,gf);for(let o=0;o<4;o++){const i=-1.03+o*1.03*.5,c=i+(1.094-.064)*.5,l=[3106143,3765096,3371113,3569006][o],f=e.at(0,0,0,-(i+c)*.5),h=(c-i)*.5,d=se(e,8,16),m=[[1.11,.282],[1.075,.293],[1.055,.322],[1.051,.393],[1.074,.431],[1.12,.447],[1.268,.457],[1.466,.457],[1.585,.449],[1.698,.433],[1.733,.391],[1.739,.286],[1.11,.282]],p=m.length-1,u=(v,x)=>{const[y,k]=m[Math.round(x*p)],L=oe(_n*v),M=.019*so((y-1.354)/.153)*L*L*(o===1?1:.43),w=.004*oe(51*v+19*y)*so((y-1.095)/.152),P=k>.39,D=P?k-M-.016*(1-L)**5+w:k,T=(2*v-1)*(h-(P?.002:.001));return[...ba(y,D,T),T*y,y+k]};f.patch("velvet",l,d,p,u);for(const v of[0,1])f.patch("velvet",l,p,1,(x,y)=>{const k=u(v,v?1-x:x);return y?[...ba(1.377,.353,(v?1:-1)*(h-.001)),0,0]:k});const b=Array.from({length:d+1},(v,x)=>u(x/d,4/p).slice(0,3));f.tube("velvet",5674377,b,.006,d,5),xc(f.at(0,.142,-1.065),.108)}for(const o of g){const i=e.at(0,0,0,-o*1.068);i.box("varnish",Ko,0,.447,-1.384,.117,.431,.616,.036),i.box("metal",Ke,0,.632,-1.384,.12,.012,.614,.005),i.box("velvet",va,0,.676,-1.385,.133,.081,.612,.035),i.box("metal",ft,0,.393,-1.075,.016,.314,.005);const c=i.at(.059*o,.354,-1.383,z*o);xc(c,.165);for(const[l,f]of[[-.031,.473],[.197,.229]])c.box("metal",ft,0,l,0,f,.005,.002)}const a=10;for(let o=0;o<a;o++){const i=1.094*(2*(o+.5)/a-1);e.at(0,0,0,-i).block(0,-1.44,.405,.795,-.08,1.19)}}function h2(e,t,n,s,r){const a=se(e,8,22),o=(c,l,f)=>{const h=c*(2*l-1),d=2*f-1,m=xf(0,(1-h**4)*(1-d**4))**.39,p=Dp(h*h+d*d),u=.005*de(Math.atan2(d,h)*13+p*1.23)*so((p-.16)/.21)+.011*oe(34*h+17*d)*so(($r(d)-1)/.193)*h*h,b=.098*m-.041*so(7*p)+m*u;return[n*h*(.477+.031*d*d),s*d*(.465+.038*h*h),c*b,l*n,f*s]};for(const c of g)e.patch("velvet",t,a,a,(l,f)=>o(c,l,f)),e.ball("velvet",r,0,0,c*.063,.016,.016,.008,se(e,6,12));const i=[];for(let c=0;c<4;c++)for(let l=0;l<5;l++){const f=l*.2;i.push(o(1,[f,1,1-f,0][c],[0,f,1,1-f][c]).slice(0,3))}e.tube("linen",r,i,.0053,se(e,20,52),5,!0)}function d2(e,t){const n=se(e,22,42);e.lathe("varnish",ro,0,0,0,[[.408,0],[.409,.077],[.39,.109],[.466,.13],[.471,.15],[.458,.276],[.433,.306],[.002,.306]],n),e.lathe("metal",Ke,0,0,0,[[.408,.029],[.413,.031],[.413,.049],[.408,.051]],n),e.lathe("metal",ft,0,0,0,[[.461,.153],[.47,.155],[.47,.172],[.458,.173]],n),wf(e,!1,2.06,13,t);const s=[[.01,.291],[.86,.291],[.958,.302],[1,.339],[1,.398],[.963,.431],[.86,.449],[.59,.456],[.282,.446],[.091,.437],[.017,.428],[0,.428]],r=s.length-1,a=(o,i)=>{const c=q*o,[l,f]=s[Math.round(i*r)],h=.367*f2(oe(c))*l,d=.086+.376*f2(de(c))*l,m=.0045*oe(13*c+l*7)*so((l-.89)/.229);return[h,f+m,d,h,d]};e.patch("velvet",t,n,r,a),e.patch("velvet",ls,n,se(e,4,6),(o,i)=>{const[c,l,f]=a(o,5/r),h=q*o,d=oe(h)*$r(oe(h))**.48,m=de(h)*$r(de(h))**.48,p=(82e-5+.0045*de(i*q))/Math.hypot(d,m);return[c+p*d,l+.001+.0045*oe(i*q),f+p*m,2.55*o,.028*i]}),e.ball("velvet",t,0,.432,.086,.014,.006,.014,8),xc(e.at(0,.178,.467),.094),e.block(0,0,.658,.919,-.12,1),e.block(0,0,.962,.513,-.12,1)}const zf=3.45,la=.552,kf=mf,qf=[-.053,la,-.023,.089],Mf=[-.423,.0218,.087,.372,0,-z-.063],l1=[-.472,0,-.179,2.46],br=[[.012,-.012,.012],[-.005,.019,.0075],[.019,.012,.005]];function Gr(e,t,n,...s){for(const[r,a,o,i,,c=0]of[...s,kf]){const l=e*de(c)-t*oe(c);t=a+e*oe(c)+t*de(c),e=r+l*de(i)+n*oe(i),n=o+n*de(i)-l*oe(i)}return[e,t+zf,n].map(r=>r.toFixed(7)).join(",")}const V1=e=>Gr(br[e][0],la+.052,br[e][1],l1),Bp=`
mat2 teaTurn(float a){
  float c=cos(a),s=sin(a);
  return mat2(c,s,-s,c);
}

vec2 teaFlight(int actor,float time,float rise,float age){
  bool spoon=actor==61;
  float i=float(actor-62);
  float lead=spoon?10.8:actor==60?13.6:14.5+1.26*i;
  float lag=spoon?1.05:actor==60?.39:.17*i;
  float flight=smoothstep(lead,lead+7.,time)*smoothstep(0.,.86,rise)
    *(1.-smoothstep(-3.84+lag,-.57+.44*lag,age));
  return vec2(flight,(time-lead)*(.36+.033*i)+1.91*i);
}

// Radius, height gained, stretch along the vertical. The two transverse
// axes contract in response, preserving volume through separation.
vec3 teaBead(int actor,vec2 travel){
  float r=actor==62?${br[0][2]}:actor==63?${br[1][2]}:${br[2][2]};
  float neck=smoothstep(0.,.064,travel.x)*(1.-smoothstep(.103,.242,travel.x));
  float stretch=1.+.42*neck+.076*travel.x*sin(5.4*travel.y);
  float h=travel.x*(.249-.067*float(actor-62)+.011*sin(travel.y));
  return vec3(r,h,stretch);
}

void orbitTea(int actor,inout vec3 p,inout vec3 n,float time,float rise,float age){
  // The letter stays on the marble when its paperweight is set free.
  if(actor==60&&int(round(finish.x*255.))==3)return;
  bool spoon=actor==61;
  bool coffeeSurface=spoon&&int(round(finish.x*255.))==28;
  bool escaped=age> -4.&&(actor==64||coffeeSurface);
  if(!escaped&&(rise<=0.||age>=0.))return;
  vec2 travel=teaFlight(actor,time,rise,age);
  float flight=travel.x,phase=travel.y;
  if(flight<=0.&&!escaped)return;
  vec3 cup=vec3(${Gr(0,la,0,l1)});
  if(coffeeSurface){
    // The liquid and the spoon share one draw. Each bead pulls a tiny
    // peak from the surface. Its exposed cap removes an equal volume
    // from the cup, about two millimetres at full suspension.
    vec2 slope=vec2(0.);
    for(int j=0;j<3;j++){
      vec3 origin=j==0?vec3(${V1(0)}):j==1?vec3(${V1(1)}):vec3(${V1(2)});
      vec3 bead=teaBead(62+j,teaFlight(62+j,time,rise,age));
      float r=bead.x,h=r*bead.z;
      float outOfCup=smoothstep(-h,h,bead.y-r-.0007);
      if(j==2)outOfCup=max(outOfCup,smoothstep(-4.,-2.95,age));
      vec2 delta=p.xz-origin.xz;
      float k=.73/(r*r);
      float peak=1.53*r*outOfCup*(1.-outOfCup)*exp(-k*dot(delta,delta));
      p.y+=peak-4.*r*r*r*outOfCup/(3.*.038*.038);
      slope+=delta*(2.*k*peak);
    }
    // A pair of small capillary rings dissipate against the glaze.
    if(age> -1.61&&age<2.1){
      vec2 d=p.xz-cup.xz;
      float radius=length(d);
      float wave=.00142*smoothstep(-1.61,-.99,age)*(1.-smoothstep(-.82,2.1,age));
      float a=radius*292.-age*10.4;
      p.y+=wave*sin(a);
      slope-=wave*292.*cos(a)*d/max(.003,radius);
    }
    n=normalize(n+vec3(slope.x,0.,slope.y));
    return;
  }
  if(actor>=62){
    vec3 bead=teaBead(actor,travel);
    // The smallest bead misses the cup. Spread it along the slope of
    // the saucer after contact, keeping the same volume as it settles.
    bool spilled=actor==64&&escaped;
    float land=spilled?smoothstep(-2.77,-1.81,age):0.;
    bead.z*=1.-.65*smoothstep(.91,1.,land);
    float width=inversesqrt(bead.z),i=float(actor-62);
    vec3 shape=vec3(width,bead.z,width);
    p+=bead.x*n*(shape-1.);
    n=normalize(n/shape);
    vec2 drift=smoothstep(.35,.95,flight)*vec2(.083-.036*i+.014*sin(.76*phase),
      .031+.017*i+.011*cos(phase));
    if(spilled){
      vec3 start=vec3(${V1(2)})-vec3(0.,bead.x+.0007,0.);
      vec3 saucer=vec3(${Gr(-.035,la+.01394,-.051,l1)});
      p.xz+=mix(drift,saucer.xz-start.xz,smoothstep(-4.,-2.95,age));
      vec2 pos=p.xz-cup.xz;
      float gradient=.409*land;
      p.y+=mix(bead.y,saucer.y-start.y,land)+gradient*(length(pos)-length(saucer.xz-cup.xz));
      n.xz-=gradient*n.y*pos/max(.001,length(pos));
      n=normalize(n);
    }else{
      p.y+=bead.y;
      p.xz+=drift;
    }
    return;
  }
  // The bowl must clear the porcelain lip before the handle can turn.
  // Only the captured ivory queen moves. All occupied squares stay put.
  vec3 centre=spoon?vec3(${Gr(-.027,la+.072,-.011,l1)})
                   :vec3(${Gr(0,.034,0,Mf,qf)});
  float freeTurn=smoothstep(spoon?.279:.04,.93,flight);
  mat2 tip=teaTurn(freeTurn*(spoon?.38+.24*sin(phase):.875+.41*cos(.71*phase)));
  mat2 yaw=teaTurn(freeTurn*(spoon?.72+.53*sin(.69*phase):.44*sin(phase)));
  p-=centre;
  p.xy=tip*p.xy;
  n.xy=tip*n.xy;
  p.xz=yaw*p.xz;
  n.xz=yaw*n.xz;
  p+=centre;
  p.y+=flight*(spoon?.283+.018*cos(phase):.21+.024*sin(.93*phase));
  p.xz+=freeTurn*(spoon?vec2(-.079+.014*sin(phase),-.051+.021*cos(phase)):
                       vec2(-.068+.016*cos(phase),-.066+.022*sin(.68*phase)));
}
`,_p=`
vec4 orbitCoffee(vec3 N,vec3 V,vec3 sunDir,float night,vec3 reflected,vec3 color){
  vec3 R=reflect(-V,N);
  float facing=clamp(dot(V,N),0.,1.);
  float edge=pow(1.-facing,3.);
  // Refraction shortens the path at the rim, letting copper light
  // through the espresso there. A small inverted caustic faces the sun.
  vec3 q=refract(-V,N,.75);
  vec3 attenuation=exp(vec3(-2.4,-4.4,-7.7)*abs(dot(q,N)));
  float focus=pow(max(0.,dot(-R,sunDir)),38.)*(1.-night);
  float glint=pow(max(0.,dot(R,sunDir)),107.)*(1.-night);
  vec3 transmitted=attenuation*(.16+.18*(1.-night)+5.7*focus);
  vec3 silver=reflected*(.026+.78*edge)+glint*vec3(3.7,2.3,1.2);
  return vec4(color+transmitted+silver,.92+.07*edge);
}
`;function Vp(e){const t=se(e,29,64),n=(s,r,a,o=.827,i=.608)=>{const c=a.length-1;e.patch(s,r,t,c,(l,f)=>{const[h,d]=a[Math.round(f*c)];return[o*h*oe(q*l),d,i*h*de(q*l),l*_n*(o+i),d]})};n("varnish",ro,[[1,0],[1,.033],[.962,.044],[.923,.068],[.85,.087],[.006,.087]],.657,.415),n("metal",ft,[[1,.017],[1.006,.019],[1.006,.028],[1,.031]],.657,.415);for(const s of g){const r=e.at(.324*s),a=se(e,12,25);r.lathe("varnish",Ko,0,0,0,[[.186,.082],[.186,.111],[.123,.143],[.113,.198],[.099,.354],[.118,.381],[.188,.417],[.22,.46],[.218,.485]],a),r.lathe("metal",Ke,0,0,0,[[.184,.084],[.189,.089],[.189,.103],[.183,.106]],a),r.lathe("metal",ft,0,0,0,[[.119,.143],[.129,.143],[.129,.156],[.116,.162]],a),r.lathe("metal",Ke,0,0,0,[[.106,.365],[.122,.37],[.122,.38],[.119,.382]],a);for(let o=0;o<12;o++)r.at(0,0,0,o*q/12).rod("metal",Ke,[0,.154,.113],[0,.372,.098],.008,5)}n("varnish",ri,[[.001,.445],[.866,.445],[.907,.47],[.972,.48],[.974,.522],[.001,.522]]),n("metal",ft,[[.957,.483],[.99,.491],[1,.515],[1,.532],[.986,.542],[.971,.542]]),n("metal",Ke,[[.983,.487],[.994,.488],[.994,.497],[.991,.5]]),n("granite",Ea,[[.981,.523],[.981,.541],[.967,.552]]),e.patch("granite",Ea,t,1,(s,r)=>{const a=(1-r)*.8*oe(q*s),o=(1-r)*.588*de(q*s);return[a,la,o,a,-o]},{rough:.156,size:.91});for(const[s,r,a]of[[.944,.014,ro],[.93,.006,Ke],[.902,.005,ft]])n(a===ro?"enamel":"metal",a,[[s,.5527],[s-r,.5527]]);e.block(0,0,.663,1.189,-.08,.89),e.block(0,0,1.203,.973,-.08,.89),e.block(0,0,1.508,.643,-.08,.89),e.block(0,0,1.648,.303,-.08,.89)}function Np(e,t){const n=[[.021,0,.013,.013,0],[.031,-.001,.012,.012,0],[.043,-.004,.008,.012,0],[.054,-.006,.008,.012,-.34],[.062,-.004,.009,.011,-.9],[.064,.004,.009,.009,-1.55],[.061,.013,.006,.007,-2.17],[.055,.019,.005,.006,-2.29],[.053,.021,.004,.004,-2.3],[.052,.022,1e-4,.001,-2.3]];e.patch("pottery",t,se(e,6,12),n.length-1,(s,r)=>{const[a,o,i,c,l]=n[Math.round((n.length-1)*r)],f=q*s;return[i*oe(f),a+c*de(f)*oe(l),o+c*de(f)*de(l),s*.073,r*.083]});for(const s of g)e.rod("pottery",t,[s*.004,.067,-.004],[s*.006,.079,-.008],.0035,6,5e-4),e.ball("metal",Ke,s*.0087,.065,.005,.0013,.0015,.0015,5);if(!e.compact)for(let s=0;s<7;s++){const r=.034+.005*s;e.rod("pottery",t,[0,r,-.01],[0,r-.004,-.019-.003*oe(s*.52)],.0035,5,.0013)}}function Ai(e,t,n){const s=n?16245689:3746086,r=t==="P",a=e.compact,o=r?.016:.02,i={K:.074,Q:.067,B:.057,R:.049,P:.033}[t]??.022,c=a?[[.931*o,0],[o,.007],[.684*o,.015]]:[[0,0],[.91*o,0],[o,.002],[o,.007],[.91*o,.009],[.72*o,.012],[.692*o,.015]];a&&t==="Q"&&c.unshift([0,0]);const l=se(e,7,r?12:16),f=t==="N"?[]:[[.356*o,i*.711],[.355*o,i-.007],[.697*o,i-.004],[.71*o,i-.001],[.54*o,i]];if(r)f.push([.008,.034],[.011,.04],[.01,.046],[.006,.05],[0,.051]);else if(t==="B")f.push([.012,.062],[.01,.069],[.0028,.078],[.0036,.081],[0,.084]),e.at(0,.068,.0092,0,0,.58).box("metal",ft,0,0,0,.0014,.014,.002);else if(t==="R"){f.push([.016,.05],[.016,.061],[.01,.061],[.01,.057],[0,.057]);for(let h=0;h<6;h++)e.at(0,0,0,h*q/6).box("pottery",s,0,.064,.012,.007,.007,.006)}else if(t==="K")f.push([.013,.079],[.009,.085],[0,.086]),e.box("pottery",s,0,.095,0,.005,.022,.005),e.box("pottery",s,0,.098,0,.015,.0045,.005);else if(t==="Q"){f.push([.011,.073],[.014,.08],[.011,.08],[0,.076]),e.ball("pottery",s,0,.081,0,.006,.007,.006,8);for(let h=0;h<8;h++)e.at(0,0,0,h*q/8).rod("pottery",s,[0,.079,.012],[0,.085,.014],.0025,5,5e-4)}else f.push([.013,.022]),Np(e,s);e.lathe("pottery",s,0,0,0,[...c,...f],l,{rough:.224}),a||e.rod("metal",ft,[0,.003,0],[0,.0045,0],o+3e-4,l)}function Ep(e){e.box("paper",15255961,0,36e-5,0,.164,72e-5,.098);for(const t of g){e.patch("paper",12290906,1,1,(n,s)=>[t*(.082-.064*n),82e-5,.049-.051*n-9e-4*s]);for(let n=0;n<6;n++)e.patch("paper",n%2?10898486:3428473,1,1,(s,r)=>[t*(.078+.0027*r),87e-5,-.039+.014*n+.006*s+.002*r])}e.patch("paper",16770748,1,1,(t,n)=>[(2*t-1)*(.081-.077*n),83e-5+26e-5*n,-.049+.062*n])}function Up(e){e.box("varnish",Ko,0,.013,0,.529,.026,.529,.006),e.box("varnish",ro,0,.027,0,.491,.005,.491,.002);for(let a=0;a<4;a++){const o=e.at(0,0,0,z*a);o.box("metal",Ke,0,.03,.238,.479,.001,.003),o.box("varnish",ri,0,.028,.25,.513,.004,.009),o.rod("metal",ft,[.252,.025,.252],[.252,.031,.252],.006,8)}const n=["R.BbK..R","PPPP.PPP","..N.....","..B.P...","....N...","..np....","ppp..ppp","r..qkbnr"],s=.058;for(let a=0;a<8;a++)for(let o=0;o<8;o++){const i=(o-3.5)*s,c=(3.5-a)*s,l=(o+a)%2;e.at(i,.03,c,0,-z).plane(l?"pottery":"varnish",l?15059100:7030062,0,0,0,s,s,{rough:.254,ox:i,oy:c});const f=n[a][o];if(f===".")continue;const h=f.toUpperCase(),d=f===h,m=o*53.7+a*178.1,p=(d?_n:0)+.158*de(m);Ai(e.at(i+.003*oe(m),.0301,c+.003*de(m*.71),p),h,d)}const r=e.motion(60);Ep(r.at(-.448,0,.124,.148)),Ai(r.at(...Mf),"Q",!0),Ai(e.at(.091,0,-.328,.133),"P",!1)}function Gp(e){e.box("varnish",Ko,0,.055,0,.2,.108,.058,e.compact?0:.007),e.box("varnish",ro,0,.004,0,.206,.008,.063);for(const t of g){const n=e.at(t*.047,.056,.03),s=se(e,12,23);n.rod("metal",Ke,[0,0,-.002],[0,0,.005],.045,s,.044),n.rod("pottery",Ea,[0,0,.005],[0,0,.006],.039,s);const r=t>0?.006:.015;n.rod("metal",ft,[0,.051,-.03],[0,.052+r,-.03],.005,6),n.rod("metal",Ke,[0,.052+r,-.03],[0,.056+r,-.03],.012,7);for(let a=0;a<12;a++)n.at(0,0,0,0,0,a*q/12).plane("paper",fs,0,.032,.0065,a%3?.0014:.0038,.006);n.at(0,0,0,0,0,t*.921).box("enamel",fs,0,.012,.007,.0018,.037,.001),n.at(0,0,0,0,0,-2.16).box("enamel",fs,0,.009,.008,.003,.026,.001),e.compact||n.rod("metal",ft,[0,0,.007],[0,0,.01],.0032,8)}}function m2(e,t){const n=se(e,12,28),s=t?va:Fa;e.lathe("pottery",Fa,0,0,0,[[.03,0],[.063,.004],[.082,.014],[.082,.018],[.072,.017],[.05,.008],[.033,.007],[0,.007]],n),e.lathe("metal",Ke,0,0,0,[[.081,.014],[.083,.015],[.083,.018],[.081,.019]],n),e.lathe("pottery",va,0,0,0,[[.079,.0187],[.076,.0182],[.075,.0178]],n),e.lathe("pottery",s,0,0,0,[[.022,.007],[.027,.008],[.027,.014],[.036,.02],[.042,.034],[.045,.068],[.045,.077],[.043,.078],[.041,.076],[.04,.069],[.037,.036],[.027,.022],[0,.017]],n),e.lathe("metal",Ke,0,0,0,[[.045,.073],[.0456,.076],[.044,.079],[.041,.079],[.041,.076]],n),e.rod("metal",Ke,[0,.01,0],[0,.013,0],.0275,n),e.lathe("pottery",t?Fa:gf,0,0,0,[[.0444,.054],[.0449,.061]],n),e.tube("pottery",s,[[.04,.067,0],[.061,.066,0],[.068,.06,0],[.064,.045,0],[.037,.026,0]],.0047,se(e,9,17),6);const r=t?.024:.052,a=t?.031:.039,o=t?e:e.motion(61);if(t)e.lathe("pottery",4136979,0,0,0,[[a,r+.002],[a-.002,r],[0,r]],n,{rough:.081});else{const i=se(e,7,15);o.patch("pottery",4136979,n,i,(c,l)=>{const f=l===0?a:(a-.002)*(1-.999*(l*i-1)/(i-1));return[f*oe(q*c),r+(l===0?.002:0),f*de(q*c),c*.241,l*a]},{rough:.081})}if(o.lathe("pottery",12023865,0,0,0,[[a,r+.0024],[a-.0018,r+5e-4]],n,{rough:.259}),t)e.patch("pottery",8734768,n,1,(i,c)=>{const l=1.421+i*3.127,f=.044+.0013*de(l*11)+.002*c;return[...ba(.0369+.091*(f-.036),f,l),i*.139,f]});else{const i=o.at(.006,.031,.003,-.419),c=[[0,-.0048],[.36,-.00393],[.71,-.00132],[.948,.00186],[1,.00285],[.995,.00355],[.928,.0026],[.671,-69e-5],[.323,-.00294],[0,-.00378]];i.at(0,0,0,0,0,-.34).patch("chrome",ca,se(e,10,26),c.length-1,(f,h)=>{const[d,m]=c[Math.round(h*(c.length-1))];return[.018*d*oe(q*f),m,.011*d*de(q*f),f*.093,h*.042]});const l=[[-.013,.004,3e-4],[-.014,.0059,.0024],[-.016,.0086,.0025],[-.021,.014,.0019],[-.033,.03,.0017],[-.061,.07,.002],[-.073,.087,.0027],[-.079,.095,.0044],[-.0837,.1023,.0045],[-.086,.105,.0036],[-.087,.106,1e-4]];i.patch("chrome",ca,se(e,8,14),l.length-1,(f,h)=>{const[d,m,p]=l[Math.round(h*(l.length-1))],u=oe(q*f)*Math.min(.0012,p);return[d+.814*u,m+.581*u,p*de(q*f),f*.021,h*.134]});for(const[f,[h,d,m]]of br.entries())e.motion(62+f).ball("glass",7419925,h,r-m-7e-4,d,m,m,m,se(e,7,17-f*2),{fx:157,rough:.068});if(!e.compact)for(let f=0;f<12;f++){const h=f*.37,d=.035-.004*oe(h*4.3),m=.0021+.0011*oe(3.1*h);o.ball("pottery",12089155,d*de(h),r,d*oe(h),m,m*.361,m,5)}}}function Wp(e){const t=se(e,14,32);e.lathe("chrome",ca,0,0,0,[[.052,0],[.065,.004],[.068,.012],[.064,.023],[.091,.047],[.098,.082],[.092,.134],[.081,.161],[.061,.173],[.061,.186]],t,{rough:.16}),e.lathe("metal",ft,0,0,0,[[.096,.088],[.099,.092],[.095,.117],[.093,.122]],t),e.lathe("pottery",va,0,0,0,[[.099,.095],[.096,.115]],t),e.lathe("chrome",Ke,0,0,0,[[.061,.172],[.065,.174],[.065,.182],[.059,.183]],t),e.lathe("chrome",ca,0,0,0,[[.062,.184],[.066,.188],[.062,.194],[.031,.203],[.013,.204],[.011,.211],[0,.213]],t),e.lathe("varnish",ro,0,0,0,[[.009,.21],[.019,.218],[.017,.23],[0,.233]],t);for(const s of[.051,.151])e.rod("metal",ft,[-.086,s,0],[-.112,s,0],.012,8,.009),e.rod("metal",Ke,[-.111,s,0],[-.118,s,0],.012,8);e.tube("varnish",ro,[[-.115,.151,0],[-.151,.151,0],[-.163,.135,0],[-.16,.096,0],[-.145,.059,0],[-.115,.051,0]],.01,se(e,9,21),8);const n=[[.076,.079,.036,.2],[.109,.089,.029,.407],[.128,.108,.021,.854],[.14,.137,.014,1.13],[.15,.165,.012,1.05],[.163,.181,.013,.576],[.173,.184,.014,.387],[.173,.184,.011,.387],[.161,.177,.009,.632]];e.patch("chrome",ca,t,n.length-1,(s,r)=>{const[a,o,i,c]=n[Math.round(r*(n.length-1))],l=-oe(q*s)*i;return[a-l*oe(c),o+l*de(c),i*de(q*s),s*.117,r*.143]},{rough:.143}),e.rod("rubber",fs,[.158,.176,0],[.162,.178,0],.009,9)}function Yp(e){m2(e.at(...l1),!1),m2(e.at(.392,0,.197,.38),!0),Wp(e.at(.479,0,-.117,-.33));const t=e.at(-.421,0,.276,-.229);for(const s of[0,1])t.at(0,s*.002,0,.042*s).box("linen",Fa,0,.001,0,.211,.002,.132);for(const s of g)t.box("linen",va,s*.086,.0042,0,.003,45e-5,.13);for(const s of[-.035,-.011])t.at(s,.004,.021,s*5).box("pottery",16773068,0,.009,0,.019,.018,.02,.002,{rough:.87});const n=t.at(-.006,.008,-.018,-.143);if(n.rod("chrome",ca,[-.052,0,0],[.069,.002,0],.00193,7,.0028),n.ball("chrome",ca,.069,.002,0,.009,.0027,.0056,9),n.patch("chrome",ca,se(e,10,20),4,(s,r)=>{const a=1-.98*r;return[-.062+.021*oe(q*s)*a,.007*a*a-.003,.013*a*de(q*s),s*.131,r*.031]}),!e.compact)for(let s=0;s<14;s++){const r=.001+5e-4*oe(s*3.77);t.at(.018+.016*oe(s*4),.005,.025+.014*de(s*5),s*1.73).box("pottery",Fa,0,0,0,r,r,r)}}function Kp(e){e.box("linen",1586769,0,.001,0,2*.163+.014,.009,.228+.014,e.compact?0:.002),e.rod("linen",1586769,[0,.003,-.228*.54],[0,.003,.228*.54],.009,9);for(const a of g){const o=(m,p)=>.027-.012*so(m/.13)+.007*oe(m*_n)-.008*m+.002*a*de(27*p)*m,i=(m,p)=>e.compact?0:.0014*oe(m*_n)+.002*m*so((p-.118)/.053),c=(m,p,u=0)=>[a*(.001+m*.163),o(m,p)+u+(u?i(m,p):0),p,m*.163,p];e.patch("paper",16246983,se(e,6,16),6,(m,p)=>c(m,a*.228*(.5-p)));for(const m of g)e.patch("paper",Ea,se(e,5,12),1,(p,u)=>{const[b,v,x]=c(a===m?p:1-p,.228*m*.5);return[b,u?v:.005,x,b,v*u]});if(e.patch("paper",Ea,6,1,(m,p)=>{const[u,b,v]=c(1,a*.228*(.5-m));return[u,p?b:.005,v,v,b*p]}),!e.compact){for(let m=1;m<6;m++){const p=.006+.002*m;e.box("paper",13809552,a*.163,p,0,.003,64e-5,.228-.001)}e.patch("paper",16246983,11,4,(m,p)=>{const u=(.5-p)*a*.228;return c(m*1.009,u,26e-5)})}if(a<0){const m=se(e,14,23);for(let p=0;p<m;p++){const u=p%6===5?.34:.11+.024*de(7*p),b=-.081+.159*p/m;e.patch("paper",9204561,7,1,(v,x)=>c(u+(.87-u)*v,b+.00155*x,.0014))}e.motion(72).patch("paper",16246983,se(e,16,36),se(e,7,14),(p,u)=>c(p*1.007,(u-.5)*.228,.00265),{size:0,ox:-6});continue}const l=e.motion(72),f=se(e,12,30),h=se(e,6,12);l.patch("paper",16246983,f,h,(m,p)=>c(m,(.5-p)*.228,.00136)),l.patch("paper",2181467,f,h,(m,p)=>c(.1+.803*m,.087-.174*p,.0023));const d=15044921;l.patch("paper",d,f,h,(m,p)=>{const u=(m-.5)*(_n-.007);return c(.56+.033*oe(u)/.163,-.026+.03299*(1-2*p)*de(u),.00321)});for(let m=0;m<6;m++)l.patch("paper",m===0?d:12245449,f,1,(p,u)=>{const b=.014+m*.0125+.0042*de(11*p+m)-.0045*u;return c(.138+.726*p,b,.0037)});l.patch("paper",Fa,f,1,(m,p)=>c(.23+m*.165,-.036+.038*m+.038*(1-.99*m)*p,.004)),l.patch("paper",Fa,f,1,(m,p)=>c(.145+m*.068,.002-.029*(.01+.99*m)*p,.004)),l.patch("paper",13918007,f,1,(m,p)=>c(.119+.309*m+.022*p*(1-2*m),.003+.005*p,.004))}e.patch("linen",12535074,2,9,(a,o)=>{const i=xf(0,(o-.414)/.586);return[.011*a-.006-.028*i*i,.022-.015*i,.061+.147*o+.004*a,a*.011,o*.147]})}function Hp(e){const n=se(e,10,24);for(const s of g){const r=e.at(.033*s,.011,0,0,-z);r.torus("varnish",7091225,0,0,0,.026,.0026,n,se(e,4,8)),r.rod("enamel",1453868,[0,0,-.001],[0,0,.001],.025,n,.025,{rough:.085}),r.box("metal",Ke,s*.028,0,0,.006,.004,.005);const a=s*.0015+.004;e.tube("varnish",7091225,[[s*.063,.011,0],[s*.063,a,.01],[s*.038,a,.012],[-s*.04,a,-.006],[-s*.055,a,-.019]],.0019,se(e,5,12),5)}e.tube("metal",Ke,[[-.01,.011,.007],[0,.014,.011],[.01,.011,.007]],.0016,6,5)}function Zp(e){const n=8*se(e,3,7),s=2111808;e.rod("varnish",Ko,[0,.012,0],[0,.821,0],.008,9,.011),e.rod("metal",ft,[0,0,0],[0,.075,0],.004,8,.009),e.rod("metal",Ke,[0,.073,0],[0,.092,0],.014,10);const r=(a,o)=>{const i=.012+.024*o**.41+.016*o*o-.007*so((o-.572)/.124),c=.004*oe(a*8)*o**1.53,l=(1-de(a*8))*.006*o**.51,f=.079+.634*o+.019*de(a*8)*o**6;return[...ba(i+c-l,f,_n-a+o*.746),a*i,f]};e.patch("linen",s,n,se(e,8,17),(a,o)=>r(a*q,o));for(let a=0;a<8;a++){const o=a*q/8,[i,c,l]=r(o,1);if(e.rod("metal",ft,[i,c-.01,l],[i,c+.009,l],.0028,5),!e.compact){const f=Array.from({length:12},(h,d)=>r(o,d/11).slice(0,3));e.tube("linen",va,f,.0017,12,4)}}e.lathe("velvet",ro,0,0,0,[[.034,.429],[.034,.452]],n),e.box("metal",Ke,0,.44,.035,.017,.016,.003),e.rod("metal",ft,[0,.76,0],[0,.794,0],.013,10),e.rod("metal",Ke,[0,.772,0],[0,.78,0],.014,10),e.tube("varnish",ri,[[0,.78,0],[0,.854,0],[-.025,.889,0],[-.067,.891,0],[-.095,.86,0],[-.086,.823,0]],.0126,se(e,10,26),8),e.rod("metal",ft,[-.087,.825,0],[-.084,.816,0],.013,9)}function Xp(e){const s=se(e,20,42),r=[[.15,-.027,1],[.145,-.018,.92],[.121,.009,.48],[.114,.032,.16],[.112,.068,.08],[.103,.102,0],[.082,.125,0],[.045,.138,0],[0,.142,0]],a=(c,l)=>{const f=q*c,[h,d,m]=r[Math.round(l*(r.length-1))],p=d+m*(.012*de(f)-.023*oe(f)+.007*de(3*f));return[.984*h*oe(f),p,1.07*h*de(f),c*.71,l*.214]};e.patch("linen",14989687,s,r.length-1,a,{size:.28});const o=Array.from({length:s},(c,l)=>a(l/s,0).slice(0,3));e.tube("velvet",8662055,o,.0037,s,5,!0),e.patch("velvet",8662055,s,1,(c,l)=>{const f=q*c,h=.117-.002*l;return[.984*h*oe(f),.029+.033*l+.004*de(f),1.07*h*de(f),c*.706,l*.033]});const i=e.at(0,.044,0,.793).at(0,0,.122);for(const c of g)i.at(0,0,0,0,0,.138*c).ball("velvet",8662055,c*.024,0,-.001,.025,.019,.011,se(e,6,15));if(i.ball("metal",Ke,0,0,.009,.01,.012,.006,se(e,7,14)),!e.compact)for(const c of[1,4,6]){const l=Array.from({length:s},(f,h)=>a(h/s,.029*c).slice(0,3));e.tube("linen",12884578,l,.0016,s,4,!0)}}function Qp(e){const n=se(e,12,28),s=(a,o,i)=>{const c=i*.84+a*.75,l=(a-.5)*(.081+.134*oe(1.53*i)),f=.016*oe(19*a+c)+.009*oe(42*a-i*1.44);return[.028*o+i*(o*.041-.045*oe(i*5.47+o)+f+l*oe(i*1.47+o*.52)),1.512+.012*de(q*a)-i*(o>0?.59:.792)-i*i*(.027*(a-.5)+.011*de(7.1*a)),.161+l*de(i*1.67+o*.35)+.039*i+.035*i*oe(5.3*i+o)+f*i,a*.22,i*.86]};e.patch("linen",12992555,n,se(e,4,8),(a,o)=>{const i=_n*(o-.5),[c,l,f]=s(a,1,0);return[c*oe(i),l+.038*de(i),f,a*.22,o*.094]});const r=[[.805,12992555],[.824,ls],[.853,12992555],[.91,Ea],[.945,va],[1,12992555]];for(const a of g){let o=0;for(const[c,l]of r)e.patch("linen",l,n,o?1:se(e,8,17),(f,h)=>s(f,a,o+(c-o)*(a>0?h:1-h))),o=c;const i=se(e,8,19);for(let c=0;c<i;c++){const[l,f,h]=s((c+.5)/i,a,1),d=.038+.012*de(7*c+a),m=[l+.005*oe(2.37*c),f-d,h+.007*de(4*c)],p=c%4===0?ls:12992555;e.compact?e.rod("linen",p,[l,f,h],m,.0027,4,.0016):e.tube("linen",p,[[l,f,h],[l+.002,f-d*.38,h-.002],m],.0021,4,4)}if(!e.compact)for(const c of[0,1]){const l=Array.from({length:25},(f,h)=>s(c,a,h/24).slice(0,3));e.tube("linen",ls,l,.0025,25,4)}}}function Jp(e){const t=se(e,16,36);e.lathe("enamel",2236188,0,0,0,[[.229,0],[.253,.017],[.261,.043],[.254,.061],[.236,.061],[.214,.037],[.105,.037],[.083,.061],[.075,.107]],t),e.lathe("metal",ft,0,0,0,[[.26,.045],[.261,.056],[.252,.065],[.237,.065],[.232,.054]],t),e.lathe("varnish",Ko,0,0,0,[[.082,.059],[.077,.152],[.044,.228],[.034,.397],[.031,1.368],[.056,1.454],[.054,1.556],[.042,1.682],[.024,1.818],[.006,1.862]],t);for(const[n,s,r]of[[.094,.082,.045],[.512,.039,.031],[1.325,.037,.043],[1.452,.06,.024],[1.57,.058,.029],[1.681,.044,.037],[1.784,.032,.028]])e.lathe("metal",ft,0,0,0,[[s*.856,n],[s,n+.006],[s,n+r-.005],[s*.856,n+r]],t),e.compact||e.lathe("metal",Ke,0,0,0,[[s+.001,n+.008],[s+.001,n+.013]],t);e.ball("metal",Ke,0,1.84,0,.037,.039,.037,se(e,8,21)),e.lathe("metal",ft,0,0,0,[[.225,.508],[.232,.513],[.232,.535],[.225,.54],[.225,.508]],t);for(let n=0;n<6;n++){const s=e.at(0,0,0,.076+n*q/6);n%2===0&&s.rod("metal",ft,[0,.525,.031],[0,.525,.229],.007,6),s.tube("varnish",Ko,[[0,1.641,.022],[0,1.55,.086],[0,1.51,.16],[0,1.554,.223],[0,1.674,.251],[0,1.757,.248]],.0163,se(e,9,23),se(e,6,10)),s.rod("metal",ft,[0,1.719,.25],[0,1.758,.248],.0182,8),s.ball("metal",Ke,0,1.769,.248,.024,.025,.024,se(e,6,16)),n===1&&Qp(s),n===5&&Xp(s.at(0,1.677,.207,.029,.548,.079))}Zp(e.at(-.113,.037,.086,-.456,.058,.045)),e.block(0,0,.536,.38,-.05,1.95),e.block(0,0,.38,.536,-.05,1.95)}function Nu(e){const t=e.zone("salon").at(0,zf,0);Jp(t.at(14.16,0,-17.914,_n));const n=t.at(...kf);Op(n),h2(n.at(0,0,0,.801).at(0,.638,-1.514,0,-.245,.14),14456118,.42,.427,16109187),h2(n.at(0,0,0,-.667).at(0,.594,-1.529,.09,-.313,-.083),Ea,.51,.323,va),Vp(n),Up(n.at(...qf)),Gp(n.at(.332,la,-.018,-z+.126)),Yp(n.at(0,la,0)),d2(n.at(-1.26,0,.95,2.27),Fp);const s=n.at(...pf);d2(s,11227966),Kp(s.at(...uf)),Hp(s.at(-.07,.453,.281,-.37))}const Qt=0,Os=1,xr=2,Bs=3,_s=4,gr=5,Vs=6,q1=7;function Lf(e){return e==="baths"?Os:e==="orangery"||e==="salon"||e==="orchard"?xr:e==="study"||e==="tellurium"?Bs:e==="hammam"?_s:e==="cabine"?gr:e==="belvedere"?Vs:Qt}const gc=()=>Array.from({length:8},()=>[]);function e8(e){const t=gc(),n=gc();function s(c,l,f,h,d,m){const p=(v,x)=>c==="x"?new re(l,x,v):new re(v,x,l),u=new P0(p(f,d),p(h,m)).expandByScalar(.07);e!==void 0&&e===0==d<3&&(u.min.y=2*e-u.max.y);const b=c==="x"&&d>3&&e!==3.45;return{axis:c,at:l,box:u,width:c==="x"?"z":"x",slab:b}}function r(c,l,...f){const h=s(...f);t[c].push({gate:h,to:l,sign:1}),t[l].push({gate:h,to:c,sign:-1})}r(Qt,q1,"x",9.29,-27.173,-25.877,.012,2.47),r(q1,Os,"x",12.59,-27.275,-25.775,0,2.52),r(Os,_s,"z",-19.52,17.34,18.74,0,2.42),r(_s,gr,"z",-8.06,17.34,18.74,0,2.42),r(Qt,gr,"x",12.59,-2.17,-.61,0,2.46),r(Qt,xr,"x",12.59,-20.68,-17.93,3.45,6.15),r(Qt,xr,"x",12.59,-26.61,-22.1,4.36,6.43),r(Qt,Bs,"x",12.59,-10.93,-9.47,3.45,6.03),r(xr,Bs,"z",-17.41,15.68,17.78,3.45,6.07),r(Qt,Vs,"x",12.59,2.19,4.13,3.45,6.3);function a(c,l,f,h){for(const d of t[l]){if(h&1<<d.to)continue;const m=[...f,d];n[c].push(m),d.to!==Qt&&a(c,d.to,m,h|1<<d.to)}}for(let c=0;c<t.length;c++)a(c,c,[],1<<c);const o={gate:s("x",9.5,-2.156,-.184,0,3.23),sign:1},i=n[Qt].map(c=>c[0].to===gr?[o,...c]:c);return{paths:n,deck:i}}function p2(e,t,n){if(n===void 0&&e.y!==t.y)return Qt;const s=t.y>3.26;return e.x>20.47&&e.x>t.x?s?e.z<-8.41?xr:Vs:gr:e.x<12.59||t.x<12.59?!s&&e.x>=9.29&&e.z<-24.8&&e.z>-28.32?q1:Qt:s?e.z<-17.41?xr:e.z<-8.41?Bs:Vs:e.z<-19.52?Os:e.z<-8.06?_s:gr}function Tf(e,t,{axis:n,at:s,width:r,box:a}){const o=s-e[n];if(Math.abs(o)<.13)return!0;const i=(t.min[n]-e[n])/o,c=(t.max[n]-e[n])/o,l=Math.max(0,Math.min(i,c)),f=Math.max(i,c);if(f<0)return!1;const h=a.min[r]-e[r],d=a.max[r]-e[r];if(t.max[r]<e[r]+Math.min(h*l,h*f)||t.min[r]>e[r]+Math.max(d*l,d*f))return!1;const m=a.min.y-e.y,p=a.max.y-e.y;return t.max.y>=e.y+Math.min(m*l,m*f)&&t.min.y<=e.y+Math.max(p*l,p*f)}function u2(e,t,n){for(let s=0;s<n.length;s++){const{gate:r,sign:a}=n[s],{axis:o,at:i,box:c}=r;if((i-e[o])*a<-.13||!t.intersectsBox(c)||r.slab&&e.x<7.88&&e.y<3.4&&e.y+(c.max.y-e.y)*(7.88-e.x)/(c.min.x-e.x)<3.4)return!1;for(let l=0;l<s;l++)if(!Tf(e,c,n[l].gate))return!1}return!0}function Ci(e){const{paths:t,deck:n}=e8(e),s=gc();let r,a;function o(f,h,d){const m=f.position,p=p2(m,d,e);if(p===Qt)return!0;for(const u of t[p])if(u[u.length-1].to===Qt&&u2(m,h,u))return!0;return!1}function i(f,h,d,m){r=f.position,a=d?p2(r,m,e):Qt;for(const u of s)u.length=0;if(!d)return!0;const p=a===Qt&&r.x<9.37&&r.y<3.23?n:t[a];for(const u of p)u2(r,h,u)&&s[u[u.length-1].to].push(u);return a===Qt||s[Qt].length>0}function c(f,h=Qt){if(a===h)return!0;e:for(const d of s[h]){if(f){for(const m of d)if(!Tf(r,f,m.gate))continue e}return!0}return!1}function l(f){const{box:h,wing:d=Qt}=f.userData,m=f.name==="changing";return m&&(!h||h.max.x>=12.55)||(m||f.name==="terrazzo")&&(a===q1||s[q1].length)?!0:c(h,d)}return{update:i,visible:l,poolVisible:o,throughOpenings:c}}const t8=`uniform vec3 orbitEye,sunDir;
uniform float clockTime,night,liquidDepth,poolLevel,lift;
uniform bool orbitMotes;
uniform sampler2D orbitFlux;
uniform mat4 orbitSunVP;
uniform sampler2DShadow orbitSunDepth;

// Henyey-Greenstein scattering per steradian. A narrow forward lobe
// sits inside the broad, warm wash from the whole glazed wall.
float lobe(float c,float g){
  float a=max(.001,1.+g*g-2.*g*c);
  return .07957747*(1.-g*g)/(a*sqrt(a));
}

// Path through the cones of the actual underwater projectors. Outside
// their central spots, keep only a soft halo in the surrounding water.
float projectors(vec3 p){
  vec2 lens=vec2(p.x<0.?-2.5:2.5,clamp(5.*round(p.z*.2),-20.,-5.));
  vec2 offset=p.xz-lens;
  float height=p.y+2.785;
  float a=.022+height*height;
  float d2=dot(offset,offset);
  float cone=a/(a+7.*d2);
  float deck=cone*cone/(a+d2);
  vec3 wall=p-vec3(-4.985,-1.35,clamp(7.5*round((p.z+5.)/7.5)-5.,-20.,-5.));
  float side=.023+dot(wall,wall);
  float forward=(.013+wall.x*wall.x)/side;
  return deck+.58*forward*forward*forward/side;
}

// The water shader integrates the second, reflected or transmitted leg.
// Stop this one at the first interface, including the glass in front of
// the dry gallery. In the detached volume its actual back surface wins.
void submerged(vec3 rd,float d,float jitter,float occ,vec3 bounce){
  float suspended=smoothstep(poolLevel+.04,poolLevel+.74,orbitEye.y);
  float path=min(d,27.);
  if(rd.x>.0001)path=min(path,max(0.,(5.035-orbitEye.x)/rd.x));
  // At a breach the skin can briefly be nearer than the 38 mm
  // projection plane. A ray to the vault then has only millimetres
  // of water in front of it. Use the sampled surface under the lens
  // for that missing hit, preserving the real depth on oblique views.
  if(liquidDepth<.09&&orbitEye.y<poolLevel+.09&&rd.y>.12){
    float toSkin=liquidDepth/rd.y;
    float clipped=1.-smoothstep(.032,.09,toSkin);
    path=mix(path,min(path,toSkin),clipped);
  }
  // Clear nearby water should preserve the walnut and the brass behind
  // the glass. The longer the sightline, the more of that red is lost.
  vec3 sigma=vec3(.206,.14,.145)*(1.-.38*suspended);
  vec3 trans=exp(-path*sigma);
  vec3 tint=mix(vec3(.00072,.013,.0184),vec3(.001,.014,.019),night);
  vec3 light=bounce*trans+tint*(1.-trans);

  // Follow the refracted sunlight to the moving caustic field. Its two
  // channels are depth slices, both registered on the plane of entry.
  vec3 wet=-refract(-sunDir,vec3(0.,1.,0.),1./1.3333);
  float c=dot(wet,rd);
  // Narrow the broad lobe at constant peak. Strong shafts still reach
  // the pool floor while the quieter gaps show the folded sky above.
  float phase=.0016+.236*lobe(c,.82)+.39*lobe(c,.668);
  vec3 source=sunPower*vec3(.0275,.0178,.0108)*phase;
  vec2 pitch=-sunDir.y/sunDir.xz;
  // Rays from this eye fan out from one point on the caustic atlas.
  // Fix the daytime sample radii on that plane. Basing them on the
  // distance to a moving wave instead leaves bands across the shaft.
  // As sunlight fades, follow the entire path to the underwater lamps.
  float day=1.-smoothstep(.33,.53,night);
  float projection=max(.28,length(rd.xz-wet.xz*(rd.y/wet.y)));
  float budget=float(min(38,steps));
  float count=mix(clamp(ceil(5.5*path),6.,budget),budget,day);
  // In a long sightline most of the visible gold comes from the first
  // few metres. Space the samples on a quadratic curve. Each step is
  // longer by a constant, so eye-path loss needs just two multiplies.
  float invCount=1./count;
  float span=mix(path,6.4/projection,day);
  float ds=span*invCount;
  float curve=mix(.77*smoothstep(3.,13.,path),.76,day);
  float growth=2.*curve*ds*invCount;
  float stride=ds*(1.-curve)+.5*growth;
  jitter=mix(.5,jitter,1.-.91*day);
  float stepLength=stride+jitter*growth;
  float t=jitter*(ds*(1.-curve)+.5*jitter*growth);
  vec3 energy=exp(-sigma*t),decay=exp(-sigma*stepLength),rate=exp(-sigma*growth);
  // Project the entire step onto the entry plane along the refracted
  // solar ray. Thin caustic shafts stay sharp when viewed end-on, but
  // horizontal views can cross many folds in a single interval.
  float texels=float(textureSize(orbitFlux,0).x)/10.65;
  float bound=0.;
  vec3 integral=vec3(0.);
  if(air>0.||torchPower>0.)for(int i=0;i<38;i++){
    if(float(i)>=count||bound>=path)break;
    vec3 p=orbitEye+min(t,path)*rd;
    vec3 incoming=vec3(0.);
    if(sunPower.r>0.&&air>0.){
      float depth=max(.0,poolLevel-p.y);
      float travel=depth/wet.y;
      vec3 entry=p+wet*travel;
      vec3 q=(orbitSunVP*vec4(entry+sunDir*.025,1.)).xyz;
      float direct=textureLod(orbitSunDepth,q,0.);
      // The solar aureole remains visible through the pressure panes
      // even when the lower edge of the disc slips behind the sill.
      vec2 reach=(entry.xz+vec2(7.5,28.5))*pitch;
      float sill=entry.y+min(reach.x,reach.y)-.426;
      float visible=mix(.52*smoothstep(-.45,.04,sill),1.,direct);
      vec2 extent=vec2(5.,12.5)-abs(entry.xz+vec2(0.,12.5));
      visible*=smoothstep(-.014,.09,min(extent.x,extent.y));
      vec2 uv=(entry.xz+vec2(0.,12.5))/vec2(10.65,25.65)+.5;
      float footprint=projection*stride;
      float lod=clamp(log2(max(1.,.33*footprint*texels)),.45,4.25);
      float contrast=1.-smoothstep(.15,.66,footprint);
      vec2 flux=textureLod(orbitFlux,uv,lod).rg;
      float focus=mix(flux.g,flux.r,smoothstep(1.02,2.8+poolLevel,depth));
      float beamlet=max(0.,1.87*focus-1.41);
      float focused=mix(clamp(focus,.06,3.),clamp(beamlet*beamlet,.04,8.),contrast);
      float fold=mix(.31,focused,smoothstep(.0,.31,depth));
      incoming=source*exp(-sigma*travel)*(visible*fold*air);
    }
    if(night>.001&&air>0.)
      incoming+=vec3(.001,.025,.034)*(night*air*projectors(p));
    if(torchPower>0.){
      vec4 h=torchVP*vec4(eye+(p-orbitEye),1.);
      incoming+=vec3(.0035,.0078,.0096)*energy*beam(h);
    }
    integral+=incoming*energy*min(stride,path-bound);
    bound+=stride;
    t+=stepLength;
    stepLength+=growth;
    stride+=growth;
    energy*=decay;
    decay*=rate;
  }
  // Signed transmission is the same convention as the Bassin n° 2
  // resolve. Preserve each colour's independent extinction length.
  result=vec4(occ*trans*vec3(-1.,1.,1.),d);
  chroma=vec4(light+integral,1.);
}

// A sightline through both doors can contain three different media.
// Preserve entry distance as well as length, including for an eye in
// the next room. The depth buffer stops the ray at the actual surface.
vec2 roomSpan(vec3 inv,float limit,vec3 lo,vec3 hi){
  vec3 a=(lo-orbitEye)*inv,b=(hi-orbitEye)*inv;
  vec3 nearT=min(a,b),farT=max(a,b);
  float t=max(0.,max(nearT.x,max(nearT.y,nearT.z)));
  return vec2(t,max(0.,min(limit,min(farT.x,min(farT.y,farT.z)))-t));
}

// Schlick phase for the lit side of a roll of steam. The opal emitters
// have a finite radius. Fade to diffuse beyond each lamp's own bay,
// before we change which of the mirrored fixtures supplies the light.
float opal(vec3 delta,vec3 rd,float radius2){
  float d2=dot(delta,delta);
  float light=1./(radius2+d2);
  if(steps>19){
    float angle=1.+.53*dot(rd,delta)*sqrt(light);
    float forward=.67+.237/(angle*angle);
    light*=mix(forward,1.,smoothstep(.42,2.95,d2));
  }
  return light;
}

// Front-to-back single scattering from the pool, wall bowls and warm
// opal lamps. The two feeds below the water colour the *same* column
// as the pendants. Dense wisps hide parts of the room behind them.
vec4 steamColumn(vec3 rd,vec2 segment,float jitter){
  float cells=clamp(segment.y*(steps>19?4.7:2.9),4.,float(steps));
  float stride=segment.y/cells;
  vec3 start=orbitEye+segment.x*rd-vec3(17.77,0.,-13.79);
  // Filter at the width of a march interval. A long view through both
  // doors on the compact path must not sparkle as the sample phase turns.
  float lod=clamp(log2(max(.001,39.*stride)),2.25,4.6);
  float phase=mix(.5,jitter,.17);
  vec3 sum=vec3(0.);
  float trans=1.;
  for(int i=0;i<34;i++){
    if(float(i)>=cells)break;
    float fraction=min(1.,cells-float(i));
    vec3 q=start+rd*((float(i)+phase*fraction)*stride);
    // The denser, colder vapour in the return rolls towards the walls.
    // Warm mist above the eight jets moves up faster. Use a second
    // oblique projection to break up the folds when looking down.
    vec2 uv=q.xz*.148+q.y*vec2(.072,-.174)+clockTime*vec2(-.014,.029);
    vec4 roll=textureLod(noiseMap,uv,lod);
    float vapour=roll.g+.54*(roll.r-.5);
    if(steps>19){
      vec2 layer=q.zy*vec2(-.22,.235)+q.x*vec2(.089,.136)
        +.117*(roll.gb-.5)+clockTime*vec2(.004,-.049);
      vec4 grain=textureLod(noiseMap,layer,lod+.23);
      vapour+=.61*(grain.g-.5)+.25*(grain.a-.5);
    }
    float curl=smoothstep(.28,.87,vapour);
    float h=q.y-.437;
    vec2 lateral=(roll.rg-.5)*(.087+.43*max(h,0.));
    vec2 plume=q.xz+lateral;
    vec2 bowl=plume-(q.z<0.?-1.:1.)*vec2(2.57,2.825);
    // In free fall buoyancy disappears. Steam spreads out at the
    // spouts and stops piling up under the barrel vault.
    float height=max(0.,h)+.46*lift;
    float jet=exp(-dot(plume,plume)/(.69+height*.66)-height*1.18)*smoothstep(-.035,.059,h);
    float feed=exp(-dot(bowl,bowl)/(.085+height*.20)-height*1.32)*smoothstep(.14,.29,h);
    float roof=smoothstep(1.92,3.1,q.y)*(1.-.78*lift);
    // Condensation peaks where the warm feed and cooler room air
    // mix. Broaden that interval when marching the coarser field.
    float fold=1.-smoothstep(.016,steps>19?.13:.20,abs(vapour-.646));
    float density=.009+(.007+.030*roof)*(.29+1.99*curl*curl)
      +(.31*jet+.56*feed)*(.1+.95*curl*curl+3.45*fold*fold);
    // Symmetric lamp pairs allow a single distance test per fixture.
    vec3 a=abs(q);
    vec3 side=a-vec3(2.628,1.71,1.74);
    vec3 ceiling=a-vec3(0.,2.72,3.654);
    vec3 blue=a-vec3(0.,.402,.745);
    vec3 ray=sign(q)*rd;
    float warm=.093*opal(side,ray,.081)+.193*opal(ceiling,ray,.135);
    float pool=smoothstep(-.035,.12,h)/(.32+dot(blue,blue));
    vec3 light=vec3(.044,.061,.056)+vec3(1.,.572,.256)*warm+vec3(.021,.163,.185)*pool;
    float path=density*(air*stride*fraction);
    float opacity=1.-exp(-path);
    sum+=trans*opacity*light;
    trans*=1.-opacity;
  }
  return vec4(sum,trans);
}

// Integrate the spray column analytically. Perpendicular distance fixes
// the Gaussian cross-section, the two ends clip it to visible water.
float sprayMist(vec3 rd,vec2 segment){
  vec3 scale=vec3(2.18,.87,2.18);
  vec3 base=orbitEye+rd*segment.x-vec3(19.9,.98,-25.);
  vec3 from=base*scale,dir=rd*scale;
  float speed=length(dir);
  float t=-dot(from,dir)/dot(dir,dir);
  vec3 q=from+dir*t;
  if(dot(q,q)>6.||t< -2.||t>segment.y+2.)return 0.;
  vec3 hit=base+rd*clamp(t,0.,segment.y);
  vec2 eddy=hit.xz*.41+vec2(.23,-.51)*hit.y+clockTime*vec2(-.028,.061);
  vec4 steam=textureLod(noiseMap,eddy,2.);
  vec2 fold=hit.zy*vec2(-.325,.27)+hit.x*vec2(.124,.173)+.16*steam.rg;
  float roll=textureLod(noiseMap,fold-clockTime*vec2(.009,.048),2.).g;
  float curl=.44+.44*steam.r+.77*smoothstep(.36,.77,roll+.61*(steam.g-.5));
  float mist=.098*curl*exp(-dot(q,q))*(tanh(1.12*t*speed)+tanh(1.12*(segment.y-t)*speed))/speed;
  return sat(mist*air*(1.-smoothstep(.32,.98,lift)));
}

// Test each dust cell once on its central plane along the dominant
// ray axis. Drift leaves the mote within .64*.18+.018 = .1332 m of
// its cell centre per axis. At the plane, even a diagonal ray plus
// the widest visible blur stays within .267+.050 < .32 m. Keep the
// original two sample positions for each actual hit, including the
// axial filter. Very short viewports need the old, denser search.
vec3 studyDust(vec3 rd,vec2 segment){
  vec3 drift=vec3(.055*sin(.331*clockTime),.014*clockTime-.263*lift,.019*clockTime);
  vec3 stir=.018*sin(vec3(.47,.31,.39)*clockTime);
  vec3 base=orbitEye+rd*segment.x+drift;
  float grain=0.;
  bool byCell=pixel.y<=1./320.;
  float first=.084,stride=.168;
  if(byCell){
    vec3 v=abs(rd);
    int axis=v.x>v.y?(v.x>v.z?0:2):(v.y>v.z?1:2);
    float plane=(floor(base[axis]/.64)+.5)*.64;
    first=(plane-base[axis])/rd[axis];
    stride=.64/v[axis];
  }
  float last=min(segment.y,5.51-segment.x)+.31;
  float radius=.0016+5.52*pixel.y*1.96;
  for(int i=0;i<34;i++){
    float u=first+float(i)*stride;
    if(u>last)break;
    vec3 p=base+rd*u;
    vec3 cell=floor(p/.64);
    vec3 seed=fract(cell*vec3(.1031,.103,.0973));
    seed+=dot(seed,seed.yxz+33.33);
    seed=fract((seed.xxy+seed.yxx)*seed.zyx);
    vec3 mote=.64*(cell+.32+.36*seed)+stir*(2.*seed.yzx-1.);
    vec3 delta=mote-p;
    float offset=dot(delta,rd);
    vec3 gap=delta-rd*offset;
    if(dot(gap,gap)>radius*radius)continue;
    int index=byCell?int(floor((u+offset)/.168-.5)):i;
    for(int j=index;j<index+(byCell?2:1);j++){
      float tap=(float(j)+.5)*.168;
      float t=segment.x+tap;
      if(j<0||j>=34||tap>segment.y+.168||t>=5.7)continue;
      vec3 d=mote-(base+rd*tap);
      float along=dot(d,rd);
      vec3 side=d-rd*along;
      float z=t+along;
      float blur=.0011+z*pixel.y*1.96;
      float coverage=1.-dot(side,side)/(blur*blur);
      if(coverage<=0.||abs(along)>=.168)continue;
      vec3 at=orbitEye+z*rd;
      vec3 glow=at-vec3(16.93,5.,-13.);
      vec3 desk=at-vec3(13.32,4.87,-13.66);
      float falloff=.17+.69/(.34+dot(glow,glow))+.19/(.36+dot(desk,desk))
        +.39*(1.-night)*smoothstep(4.63,6.5,at.y);
      float tumbling=.62+.38*sin(clockTime*(.73+seed.r)+seed.b*18.);
      float weight=(1.-abs(along)/.168)*smoothstep(0.,.10,min(tap+along,segment.y-tap-along));
      float focus=smoothstep(.31,.93,z)*(1.-smoothstep(3.6,5.51,z));
      grain+=weight*focus*coverage*coverage*falloff*tumbling*(.035+seed.g*seed.g);
    }
  }
  return grain*vec3(.364,.232,.126);
}

void main(){
  vec2 coord=(floor(uv/pixel)+.5)*pixel;
  float jitter=samplePhase(gl_FragCoord.yx+vec2(23.,71.),int(frame));
  vec3 p=position(coord);
  float d=length(p);
  vec3 rd=p/max(.0001,d),bounce;
  float occ=ambient(p,d,coord,jitter,bounce);
  if(liquidDepth>0.){
    submerged(rd,d,jitter,occ,bounce);
    return;
  }
  // Clip the atmosphere explicitly at the glass. A ray that continues
  // to the planetary limb should never integrate a kilometre of mist.
  vec3 inv=mix(vec3(-1.),vec3(1.),step(vec3(0.),rd))/max(abs(rd),vec3(.000001));
  float limit=min(d,40.);
  float len=airSpan(orbitEye,inv,limit,vec3(-7.5,-2.8,-28.5),vec3(12.68,11.,5.));
  vec2 bath=vec2(0.),showers=vec2(0.),study=vec2(0.);
  // The opaque window surfaces write the true depth of the elliptic
  // roof and both walkable glass panels. Split adjoining rooms in the
  // middle of each jamb to avoid holes in the optical path.
  if(max(orbitEye.x,orbitEye.x+limit*rd.x)>12.68){
    float endY=orbitEye.y+limit*rd.y;
    if(max(orbitEye.y,endY)>3.39){
      len+=airSpan(orbitEye,inv,limit,vec3(12.68,3.45,-28.5),vec3(20.7,8.82,-17.41));
      study=roomSpan(inv,limit,vec3(12.68,3.45,-17.41),vec3(20.7,7.74,-8.5));
      len+=study.y+airSpan(orbitEye,inv,limit,vec3(12.68,3.395,-8.31),vec3(20.7,10.54,4.75));
    }
    if(min(orbitEye.y,endY)<3.23){
      showers=roomSpan(inv,limit,vec3(12.68,0.,-28.5),vec3(20.7,3.23,-19.52));
      bath=roomSpan(inv,limit,vec3(14.84,0.,-19.52),vec3(20.7,3.18,-8.06));
      len+=showers.y+bath.y+airSpan(orbitEye,inv,limit,vec3(12.68,0.,-8.06),vec3(20.7,3.23,1.25));
    }
  }
  int count=clamp(int(ceil(len*2.1)),5,min(52,steps));
  float ds=len/float(count);
  vec3 stepRay=rd*ds;
  vec3 start=orbitEye+jitter*stepRay;
  // During totality the lamps only pick up vapour over the pool.
  // Keep the ordinary sample locations, stopping as a rising ray
  // leaves the top of the wisps. Never clip the hand lamp.
  float plumeTop=poolLevel+1.78;
  if(torchPower<=0.){
    // The entirely enclosed bathing vault has its own light integral.
    if(bath.y>0.&&bath.y>=len-.001)count=0;
    else if(sunPower.r<=0.&&stepRay.y>0.)
      count=int(clamp(ceil((plumeTop-start.y)/stepRay.y),0.,float(count)));
  }
  vec3 shadow=(orbitSunVP*vec4(start,1.)).xyz;
  vec3 slide=(orbitSunVP*vec4(stepRay,0.)).xyz;
  float shaft=0.,haze=0.,cones=0.,hand=0.;
  if(air>0.||torchPower>0.)for(int i=0;i<52;i++){
    if(i>=count)break;
    float t=(float(i)+jitter)*ds;
    vec3 a=start+float(i)*stepRay;
    if(sunPower.r>0.&&(t<bath.x||t>bath.x+bath.y)){
      float direct=textureLod(orbitSunDepth,shadow+float(i)*slide,0.);
      shaft+=direct*smoothstep(.08,1.56,t);
    }
    if(night>.001&&a.y<plumeTop&&abs(a.x)<5.68){
      vec2 margin=vec2(5.,12.5)-abs(a.xz+vec2(0.,12.5));
      float edge=smoothstep(-.68,.55,min(margin.x,margin.y));
      float rise=max(.0,a.y-poolLevel);
      // Shear a single octave stack through the waterline. Heat
      // above each submerged lens also catches the rising vapour.
      vec2 eddy=a.xz*.156+vec2(.0086,-.004)*clockTime+vec2(.06,-.194)*rise;
      vec4 pattern=textureLod(noiseMap,eddy,2.);
      float roll=smoothstep(.51,.84,pattern.g+.72*(pattern.r-.5)+.34*(pattern.a-.5));
      float wisp=exp(-rise*(5.3-4.01*roll))*(1.-smoothstep(.9,1.78,rise));
      vec2 lamp=vec2(abs(a.x)-2.5,a.z-clamp(5.*round(a.z*.2),-20.,-5.));
      float r2=dot(lamp,lamp);
      float glow=1./(1.+1.28*r2);
      float cloud=edge*wisp*smoothstep(.72,2.3,t);
      haze+=cloud*(.16+1.88*roll+1.69*glow);
      // Surface waves steer each submerged projector. Preserve the
      // luminous core above the lens without lifting the black ceiling.
      vec2 centre=lamp+(.18+.26*rise)*(pattern.rg-.5);
      float width=.114+.233*rise;
      float cone=width/(width+dot(centre,centre));
      cones+=cloud*cone*cone*(.63+.86*roll);
    }
    if(torchPower>0.)hand+=luminance(beam(torchVP*vec4(eye+t*rd,1.)));
  }
  float c=dot(sunDir,rd);
  float phase=.011+.38*lobe(c,.71)+.015*lobe(c,.9);
  float plume=1.-exp(-.062*haze*ds*night*air);
  float extinction=exp(-.0034*len*air)*(1.-.76*plume);
  vec3 fill=mix(vec3(.026,.034,.039),vec3(.0022,.012,.019),night);
  vec3 color=bounce+fill*(1.-extinction);
  color+=ds*air*sunPower*(.00052*shaft*phase)+vec3(.006,.089,.0965)*plume;
  color+=vec3(.004,.049,.066)*(1.-exp(-cones*ds*air*night));
  color+=ds*hand*vec3(.00116,.00137,.00161);
  if(air>0.){
    if(study.y>0.&&orbitMotes&&steps>19)color+=air*studyDust(rd,study);
    if(bath.y+showers.y>0.){
      // Depth order reverses when the bather looks back towards the
      // shower from the cabin. Steam must then attenuate the spray.
      float mist=showers.y>0.&&lift<.98?sprayMist(rd,showers):0.;
      vec4 steam=bath.y>0.?steamColumn(rd,bath,jitter):vec4(0.,0.,0.,1.);
      float transmission=(1.-mist)*steam.a;
      vec3 spray=vec3(.205,.18,.15)*mist;
      color=color*transmission+(bath.x<showers.x?
        steam.rgb+steam.a*spray:spray+(1.-mist)*steam.rgb);
      extinction*=transmission;
    }
  }
  chroma=vec4(color,1.);
  result=vec4(0.,occ*extinction,0.,d);
}
`,n8=`// Distances in orbital radii. Sweep the attitude of the hall through the
// very narrow arc where the solar disc disappears behind the atmosphere.
// This frame also drives all the reflected and refracted views.
uniform sampler2D earthMap;
const float limbCos=.266;
vec3 earthAxis(){
  vec3 pole=normalize(mix(vec3(-.371,-.925,-.082),vec3(-.603,-.789,.119),night));
  // Transport the whole orbit into the key light's frame. A change of
  // solar elevation leaves the angular gap and contact times invariant.
  vec3 reference=normalize(vec3(-.72,.085,-.68));
  vec3 k=cross(reference,sunDir);
  pole+=cross(k,pole)+cross(k,cross(k,pole))/(1.+dot(reference,sunDir));
  // Roll about the incoming light, keeping the distance between sun and
  // horizon exact as the daylight arc slips below the upper gallery.
  float angle=(.446-.581*smoothstep(12.,42.,orbitTime))*(1.-night);
  vec3 tangent=cross(sunDir,pole);
  return pole+sin(angle)*tangent+(1.-cos(angle))*cross(sunDir,tangent);
}
vec2 earthChart(vec3 rd,vec3 pole){
  // Carry all shells with the same rotation about the centre of the
  // Earth. Project only the visible cap into a periodic chart at nadir.
  vec3 datum=normalize(vec3(-.371,-.925,-.082));
  vec3 k=cross(pole,datum);
  vec3 v=rd+cross(k,rd)+cross(k,cross(k,rd))/(1.+dot(pole,datum));
  float angle=.00029*clockTime;
  vec2 axis=vec2(cos(angle),sin(angle));
  return -3.56*mat2(axis,-axis.y,axis.x)*v.zx;
}
vec2 earthOrigin(){
  return vec2(.47,.25)+vec2(.00051,-.00023)*clockTime;
}
float earthRange(float q,float shell){
  // Stable near root of the ray/sphere quadratic.
  float a=limbCos*limbCos-shell;
  return a/max(.01,q+sqrt(max(0.,q*q-a)));
}
vec3 sunThroughLimb(vec3 rd,vec3 axis,float edge,float pixels){
  float occultation=dot(sunDir,axis)-limbCos;
  if(occultation>.017)return vec3(0.);
  float r=length(rd-sunDir);
  if(r>.89)return vec3(0.);
  float aa=clamp(.62*pixels,.00023,.007);
  float visible=1.-smoothstep(-.009,.006,occultation);
  float disc=(1.-smoothstep(.0048-aa,.0048+aa,r))*
    (1.-smoothstep(-.0014-aa,.0001+aa,edge));
  vec3 rim=mix(vec3(1.,.715,.443),vec3(1.,.358,.112),smoothstep(-.016,.001,edge));
  float halo=11.*exp(-r*r*5100.)+2.4*exp(-r*48.)+.295*exp(-r*11.);
  vec3 radiance=rim*(156.*disc+visible*halo);
  // The last sunlit air is seen edge-on. Keep this narrow arc tied to
  // the actual line of contact so it travels through every reflection.
  if(occultation>-.013&&r<.28){
    float contact=smoothstep(-.013,.001,occultation)*(1.-smoothstep(.004,.017,occultation));
    float along=abs(dot(rd,cross(axis,sunDir)));
    float width=.00065+aa;
    float arc=exp(-abs(edge+.0011)/width-31.*along)*(.001/width);
    float glint=arc*exp(-185.*along);
    float veil=exp(-abs(edge+.0028)/.0052-23.*along);
    radiance+=contact*(vec3(9.1,3.72,.65)*arc+vec3(24.,9.4,3.8)*glint+vec3(1.33,.423,.069)*veil);
  }
  return radiance;
}
vec3 earthAir(float edge,float pixelWidth){
  // Average the narrow blue line over the pixel footprint so its energy
  // survives sub-pixel motion. The scattered halo falls off more slowly.
  float h=abs(edge);
  float falloff=mix(271.,702.,night);
  float halfWidth=max(.00001,.5*pixelWidth);
  vec2 x=(h+vec2(-halfWidth,halfWidth))*falloff;
  vec2 integral=sign(x)*(1.-exp(-abs(x)));
  float thin=(integral.y-integral.x)/(2.*falloff*halfWidth);
  float halo=exp(-h*mix(78.,124.,night));
  return mix(vec3(.64,1.01,1.58),vec3(.065,.238,.422),night)*thin+
         mix(vec3(.072,.172,.415),vec3(.009,.027,.067),night)*halo;
}
// Integer cells remain the same under the small changes in direction
// between a sharp ray, its reflection and the next shutter sample.
vec3 orbitalSeed(vec2 cell,int stream){
  uvec3 h=uvec3(ivec3(ivec2(cell),stream));
  h=h*1664525u+1013904223u;
  h.x+=h.y*h.z;
  h.y+=h.z*h.x;
  h.z+=h.x*h.y;
  h^=h>>16u;
  h.x+=h.y*h.z;
  h.y+=h.z*h.x;
  h.z+=h.x*h.y;
  return vec3(h>>9u)*(1./8388608.);
}
vec3 stellarLight(vec2 p,float pixels,float scale,int stream){
  // Let the continuous band carry the light once even the cell cannot
  // be resolved, e.g. in highly curved areas of the suspended lens.
  float pitch=pixels*scale;
  if(pitch>=.414)return vec3(0.);
  vec2 cell=p*scale;
  vec3 star=orbitalSeed(floor(cell),stream);
  vec2 d=fract(cell)-(.36+.28*star.xy);
  float power=pow(star.z,14.);
  float sigma=scale*(.00034+.00026*power);
  // Integrate the photosite into the point spread and conserve its
  // flux as the viewport shrinks. Taper the far tails before cell edges.
  float width2=sigma*sigma+.45*pitch*pitch;
  // In the Lambert chart, radial and transverse lengths scale by
  // cos(theta/2) and its reciprocal. Recover the angular size of each
  // footprint to keep the lights circular next to the horizon.
  float k2=max(.05,1.-.25*dot(p,p));
  float radial=dot(d,p);
  float r2=k2*dot(d,d)+radial*radial*(.25+.25/k2);
  float density=exp(-r2/width2)*sigma*sigma/width2*(1.-smoothstep(.074,.1296,dot(d,d)));
  density*=1.-smoothstep(.24,.414,pitch);
  vec3 temperature=mix(vec3(.56,.76,1.),vec3(1.,.796,.522),star.y);
  return temperature*(power*(.069+1.14*power*power*power*power))*density;
}
vec3 earthStars(vec3 rd,float pixels){
  // Lambert equal-area chart with its antipode hidden inside the Earth
  // throughout the orbit. No pole or longitude seam lies over the roof.
  vec3 zenith=normalize(vec3(.365,.922,.136));
  vec3 west=normalize(vec3(.922,-.365,0.));
  vec2 map=vec2(dot(rd,west),dot(rd,cross(zenith,west)))*
    inversesqrt(max(.05,.5+.5*dot(rd,zenith)));
  vec3 stars=stellarLight(map,pixels,84.,23);
  vec3 pole=normalize(vec3(.43,-.16,.888));
  float latitude=dot(rd,pole);
  if(abs(latitude)>.48)return stars;
  // A cooler unresolved star field around the bulge, split by two
  // dark dust lanes. The weather atlas supplies the small-scale
  // structure, sampled at fixed celestial coordinates, never Earth UVs.
  vec3 east=normalize(cross(vec3(.7,.69,-.214),pole));
  float core=dot(rd,cross(pole,east));
  float lon=atan(dot(rd,east),core)*.159154943;
  float lod=log2(max(1.,pixels*float(textureSize(earthMap,0).x)));
  vec3 dust=textureLod(earthMap,vec2(2.*lon+.412,.68+latitude*.57),lod).rgb;
  float lane=latitude+.125*(dust.b-.52)+.023*(dust.g-.3);
  vec2 knots=textureLod(earthMap,vec2(5.*lon+.231,1.76*lane+.857),lod+.75).rg;
  float bulge=smoothstep(.26,1.,core);
  float width=mix(21.,11.,bulge);
  float disc=exp(-width*abs(lane));
  float split=lane+.008+.018*knots.g;
  float extinction=1.-(.58+.38*dust.g)*exp(-1800.*split*split);
  float veil=disc*extinction*(.18+.64*dust.r+.73*knots.r);
  float falloff=1.-smoothstep(.28,.48,abs(latitude));
  vec3 cloud=mix(vec3(.014,.02,.034),vec3(.062,.052,.057),bulge);
  vec3 faint=stellarLight(map,pixels,147.,67);
  return stars+falloff*(cloud*veil+faint*(.05+.96*veil));
}
vec3 earthCities(float emission,float cloud,float air){
  float e=max(0.,2.*emission-1.006);
  // Preserve the fine lines between towns when the horizon foreshortens
  // them to a fraction of a pixel. The densest cores approach warm white.
  float radiance=e*(.344+e*e*(.37+2.58*e*e));
  vec3 hue=mix(vec3(1.,.306,.074),vec3(1.,.823,.57),e*e);
  return hue*radiance*(1.-.945*cloud)*air;
}
vec3 stormLight(vec2 low,vec2 storm,vec2 cells,float opacity){
  // One small patch of towering cloud can light up from within.
  // Schedule the return stroke on the same moving cell as the first.
  vec2 front=low*13.7;
  vec3 seed=orbitalSeed(floor(front),31);
  float rate=.042+.04*seed.x;
  float t=(fract(clockTime*rate+seed.z)-.5)/rate;
  vec2 d=fract(front)-(.26+.48*seed.xy);
  d+=vec2(.046,.039)*(cells-vec2(.25,.33));
  float flash=exp(-87.*t*t)+.34*exp(-65.*(t-.259)*(t-.259));
  float spread=exp(-123.*dot(d,d));
  float cloud=opacity*(.11+.43*storm.g+.63*cells.g)*(.24+storm.r);
  return vec3(.17,.246,.421)*cloud*flash*spread;
}
// The terminator crosses the near side of the planet first. Distant
// cloud tops retain their copper light while the coasts have lit up.
vec3 earthTwilight(vec3 day,vec3 dark,float edge,float solarHeight){
  float shade=smoothstep(-.086,.088,.615*night-.236-solarHeight);
  vec3 warm=vec3(1.+.32*shade,1.-.69*shade,1.-.81*shade);
  return mix(day*warm,dark,shade)*smoothstep(0.,.006,edge);
}
vec3 orbitalSky(vec3 rd){
  vec3 axis=earthAxis();
  float q=dot(rd,axis),edge=q-limbCos;
  float footprint=max(length(dFdx(rd)),length(dFdy(rd)));
  vec3 sky=earthAir(edge,min(.02,fwidth(edge)))+sunThroughLimb(rd,axis,edge,footprint);
  if(edge<0.)return sky+vec3(.0016,.0024,.0042)+earthStars(rd,footprint);
  float grazing=exp(-edge*14.);
  float sunAngle=dot(rd,sunDir);
  float light=.26+.74*smoothstep(.6,.999,sunAngle);
  float range=earthRange(q,0.);
  vec2 base=earthOrigin(),chart=earthChart(rd,axis);
  vec2 ground=base+chart*range;
  vec2 wind=vec2(.000017,.000002)*clockTime;
  vec2 low=base+chart*earthRange(q,.0013)+wind;
  vec2 high=base+chart*earthRange(q,.0034)+vec2(.000035,.000008)*clockTime;
  // Subdivide the coastal shelf with smaller islands, using a second
  // scale of the same relief and its matching road and settlement map.
  vec4 relief=texture(earthMap,ground,-.32);
  vec4 islands=texture(earthMap,mat2(1.766,1.432,-1.432,1.766)*ground+vec2(.083,.605),-.48);
  vec2 storm=texture(earthMap,low).rg;
  vec2 leeSide=texture(earthMap,mix(low,ground+wind,.35)).rg;
  vec2 cells=texture(earthMap,low*5.3+vec2(.125,.637),-.38).rg;
  vec2 wisps=texture(earthMap,high*vec2(2.72,5.68)+vec2(.76,.43),-.31).rg;
  float lee=texture(earthMap,ground+wind+vec2(.004,.005)).g;
  float cover=smoothstep(.14,1.,storm.g);
  float cumulus=.95*max(0.,cells.g-.14)*(.46+.54*storm.g);
  float cirrus=.205*wisps.g*wisps.g;
  float flank=(1.-cover)*.54*leeSide.g;
  float opacity=1.-(1.-cover-flank)*(1.-cumulus)*(1.-cirrus);
  float direct=clamp(storm.r+.428*(cells.r-.243),0.,1.);
  direct=mix(cumulus*cells.r,direct,cover)*(1.-cirrus)+cirrus*wisps.r;
  direct+=.31*flank*leeSide.r;
  float shelf=smoothstep(.205,.382,relief.b);
  float land=max(smoothstep(.488,.517,relief.b),shelf*smoothstep(.506,.546,islands.b));
  vec3 ocean=mix(vec3(.014,.034,.065),vec3(.031,.081,.127),smoothstep(.395,.501,relief.b));
  vec3 coast=mix(vec3(.048,.065,.067),vec3(.021,.033,.047),smoothstep(.515,.684,relief.b));
  vec3 daylight=mix(ocean,coast,land);
  daylight*=.88-.61*lee+.26*light;
  // Reflected sunlight from a rough ocean, broken by the wind field and
  // absent on the land. It follows the underlying ocean as it rotates.
  float sunTrack=dot(rd,cross(sunDir,axis));
  float glint=exp(-178.*sunTrack*sunTrack-10.*abs(edge-.086))*smoothstep(.9,.98,sunAngle);
  float glitter=1.61*cells.r*cells.r+.17*wisps.r;
  daylight+=vec3(4.2,2.31,.952)*glint*(1.-land)*(1.-.86*lee)*(.092+glitter);
  daylight+=vec3(.049,.102,.186)*grazing;
  vec3 white=mix(vec3(.77,.85,1.),vec3(1.,.817,.627),light);
  // Blue self-shadow below the warm sun-facing lip. The fine high
  // wisps parallax against a separately advected lower cloud deck.
  vec3 vapour=vec3(.021,.042,.08)*opacity+white*direct*direct*(.55+.45*light+.81*grazing);
  vapour+=white*light*(.21*flank*leeSide.r+.15*cirrus*wisps.r)*(1.-cover);
  daylight=daylight*(1.-opacity)+vapour;
  daylight+=grazing*grazing*vec3(.183,.321,.524);
  daylight+=vec3(.42,.218,.112)*grazing*exp(-28.*(1.-sunAngle));
  vec3 nightside=vec3(.0024,.0036,.0051)+vec3(.018,.022,.024)*direct;
  nightside+=vec3(.003,.005,.009)*grazing;
  nightside+=earthCities(relief.a,opacity,1.-grazing*grazing)*(.31+.83*islands.r);
  nightside+=earthCities(islands.a,opacity,1.-grazing*grazing)*shelf*1.47;
  if(night>.38){
    // The orange, diffuse reflection on a cloud base survives even
    // where the streets themselves disappear behind the denser layer.
    float soft=textureLod(earthMap,ground,log2(.004*float(textureSize(earthMap,0).x))).a;
    vec3 backlight=vec3(.47,.146,.038)*max(0.,soft-.504)*opacity;
    nightside+=smoothstep(.38,.81,night)*(1.-grazing)*(backlight+stormLight(low,storm,cells,opacity));
  }
  return sky+earthTwilight(daylight,nightside,edge,range*sunAngle);
}
// One filtered tap for rough metals, the moving water skin and the many
// smaller drops. Keep silhouettes, coastlines and the sun co-registered.
vec3 orbitalEnv(vec3 rd){
  vec3 axis=earthAxis();
  float q=dot(rd,axis),edge=q-limbCos;
  vec3 sky=earthAir(edge,.0024)+sunThroughLimb(rd,axis,edge,.0024);
  if(edge<0.)return sky+vec3(.0016,.0024,.0042);
  float grazing=exp(-edge*14.);
  float range=earthRange(q,.0013);
  vec4 m=textureLod(earthMap,earthOrigin()+earthChart(rd,axis)*range,.65+2.*grazing);
  vec3 day=vec3(.017,.041,.083)+vec3(.583,.551,.524)*m.r*m.r;
  day+=vec3(.177,.284,.466)*grazing;
  vec3 dark=vec3(.0029,.0047,.008)+vec3(.014,.021,.033)*m.r;
  dark+=earthCities(m.a,m.g,1.-grazing);
  return sky+earthTwilight(day,dark,edge,range*dot(rd,sunDir));
}
`,o8=`uniform sampler2D surfaces,relief,plates,orbitInk;

// Pavillon's 5 x 5 sheet includes a 1/32 wrap border. Keep the derivatives
// of the unwrapped cloth so each turn of a tube uses the same mip.
vec2 finishAtlas(int layer,vec2 uv){
  float row=floor(float(layer)*.2);
  return (vec2(float(layer)-5.*row,4.-row)+.03125+.9375*fract(uv))*.2;
}

vec3 finishGradient(vec3 p,vec3 n,vec2 u,vec2 v,vec2 slope){
  vec3 dx=dFdx(p),dy=dFdy(p);
  vec3 a=cross(dy,n),b=cross(n,dx);
  vec3 t=a*u.x+b*v.x,s=a*u.y+b*v.y;
  float norm=inversesqrt(max(1e-18,max(dot(t,t),dot(s,s))));
  return normalize(n+sign(dot(dx,a))*norm*(slope.x*t+slope.y*s));
}

vec3 finishNormal(vec3 p,vec3 n,vec2 uv,vec2 slope){
  return finishGradient(p,n,dFdx(uv),dFdy(uv),slope);
}

// Integrate both axes of the recessed joint over the projected pixel.
// A distant strip of glazed tiles keeps its colour when the pitch falls
// below a pixel, without the grout swallowing every other reflection.
vec2 jointArea(vec2 p,float gap){
  return floor(p)*gap+min(fract(p),gap);
}
vec2 jointCover(vec2 grid,vec2 span,float gap){
  vec2 a=grid+.5*gap;
  return clamp((jointArea(a+.5*span,gap)-jointArea(a-.5*span,gap))/span,0.,1.);
}

vec4 materialSeed(vec2 cell){
  // The 512² repeating pattern is a power of two, including on compact.
  ivec2 mask=textureSize(noiseMap,0)-ivec2(1);
  return texelFetch(noiseMap,(ivec2(floor(cell))*ivec2(137,273))&mask,0);
}

// The copied observation gallery is translated from Bassin n° 2.
// Tile centres, rust rings and drying patches keep the original phase.
const vec3 galleryOffset=vec3(.25,0.,-63.12);

// Two leaves of a hand-coloured ephemeris on the reading desk. Work
// in millimetres and widen the ink as the page recedes to keep thin
// rulings stable. The asymmetric penumbra follows the green desk lamp.
float penLine(float d,float width,float aa){
  return min(1.,width/aa)*(1.-smoothstep(0.,max(width,aa),abs(d)));
}
float armShade(vec2 p,vec2 end){
  vec2 a=vec2(46.,-82.),v=end-a;
  float t=clamp(dot(p-a,v)/dot(v,v),0.,1.);
  vec2 d=p-a-t*v;
  return (1.-smoothstep(2.,16.-7.*t,length(d)))*(.24+.23*t);
}
vec3 almanac(vec2 q,vec3 base){
  vec2 p=(q+vec2(2.,0.))*1000.;
  float aa=max(.38,.91*length(fwidth(p)));
  vec2 a=vec2(abs(p.x)-99.,p.y);
  vec2 edge=abs(a)-vec2(79.,116.);
  float box=max(edge.x,edge.y);
  float ink=.7*penLine(box,1.25,aa)+.47*penLine(box+3.,.74,aa);
  float red=0.,shade=1.;
  if(p.x<0.){
    // First to last contact, with the middle disc dark. Register the
    // progression above the ten curved rulings and the unfinished trace.
    vec2 phase=vec2(mod(a.x+14.,28.)-14.,p.y+98.);
    float shift=.34*(a.x-phase.x);
    if(abs(a.x)<70.){
      float sun=length(phase),moon=length(phase-vec2(shift,1.8));
      red=1.-smoothstep(9.-aa,9.+aa,sun);
      ink+=.97*red*(1.-smoothstep(8.-aa,8.+aa,moon));
    }
    vec2 g=a+vec2(69.,85.);
    if(abs(a.x)<69.&&abs(p.y+8.5)<77.){
      ink+=.52*penLine(mod(g.y+8.5,17.)-8.5,.99,aa);
      ink+=.32*penLine(mod(g.x+5.75,11.5)-5.75,.71,aa);
      red+=.74*penLine(g.y-76.5,1.1,aa);
      float trace=g.y-76.5+48.*sin(.042*g.x+.51);
      if(g.x<117.)ink+=penLine(trace,2.29,aa);
      float x=round(g.x/11.5)*11.5;
      if(x<117.)ink+=1.-smoothstep(.95,2.15+aa,length(vec2(x-g.x,g.y-76.5+48.*sin(.042*x+.51))));
    }
    vec2 seal=a-vec2(-48.,89.);
    float r=length(seal);
    red+=penLine(r-13.,1.87,aa)+penLine(r-9.,.68,aa);
    red+=penLine(abs(seal.x)+abs(seal.y)-6.,1.25,aa);
  }else{
    vec2 dial=a-vec2(4.,11.);
    float r=length(dial);
    float turn=atan(dial.y,dial.x)/6.2831853;
    float tick=abs(fract(72.*turn+.5)-.5);
    float major=abs(fract(12.*turn+.5)-.5);
    if(r<68.&&r>(major<.064?60.:64.))
      ink+=penLine(tick*5.69,.97,aa);
    ink+=penLine(r-68.,1.31,aa)+penLine(r-29.,1.3,aa);
    ink+=.61*penLine(r-59.,.86,aa);
    if(r<72.)red=.74*penLine(min(abs(dial.x),abs(dial.y)),.93,aa);
    float ellipse=length(vec2(.86*dial.x,.52*dial.x+1.44*dial.y));
    red+=penLine(ellipse-46.,1.64,aa);
    float bead=length(dial-vec2(-25.,37.));
    ink+=1.-smoothstep(5.-aa,5.+aa,bead);
    red+=penLine(bead-8.,.99,aa);
    shade-=armShade(p,vec2(54.,66.))+armShade(p,vec2(153.,50.));
  }
  base=mix(base,vec3(.44,.077,.025),min(.87,red));
  return shade*mix(base,vec3(.014,.044,.056),min(.96,ink));
}

// Gilding on curved morocco spines. Follow the series colour on the
// shelf, leave a few volumes plain and wear the foil at the hinges.
void goldLeaf(vec2 st,vec4 grain,inout vec3 base,inout float rough,inout float metal){
  float band=floor((st.y+.25)/8.);
  st.y-=8.*band;
  int die=int(floor((st.y+.25)*.5));
  vec2 p=vec2((st.x+3.5)*56.,(st.y-2.*float(die))*310.);
  vec2 a=abs(p-vec2(0.,110.));
  float aa=max(.46,.75*length(fwidth(p)));
  float rub=smoothstep(19.,28.,a.x);
  base*=mix(1.12,.59,rub)*(.85+.31*grain.b);
  rough=.53+.14*grain.r;
  if(die==3)return;
  float line=penLine(max(a.x-21.,a.y-59.),1.4,aa);
  line+=penLine(max(a.x-18.,a.y-55.),.83,aa);
  float corner=length(a-vec2(18.,55.));
  if(a.x<18.&&a.y<55.)line+=penLine(corner-8.,1.48,aa);
  vec2 b=vec2(p.x,p.y-110.);
  float dist=length(b);
  if(die==0){
    line+=penLine(dist-13.,1.54,aa);
    line+=penLine(length(b-vec2(3.9,1.4))-9.,1.98,aa);
  }else if(die==1){
    line+=penLine(a.x+.31*a.y-11.,1.48,aa);
    line+=penLine(a.x+.31*a.y-6.,.82,aa);
  }else{
    line+=penLine(dist-14.,.91,aa);
    line+=penLine(dist-8.-3.*cos(6.*atan(b.y,b.x)),1.47,aa);
  }
  line+=penLine(length(a-vec2(0.,42.))-2.,1.68,aa);
  if(band>0.){
    float title=band-1.;
    vec2 tile=vec2(1712.+mod(title,2.)*168.,floor(title*.5)*128.);
    vec2 q=vec2(st.x+4.,(.862-p.y/310.)/.132);
    vec2 at=(tile+clamp(q,.01,.99)*vec2(168.,128.))/vec2(2048.,1024.);
    line+=texture(orbitInk,at).r*1.32*step(abs(q.y-.5),.5);
  }
  float foil=clamp(line,0.,1.)*(.51+.49*grain.a);
  base=mix(base,vec3(.78,.46,.135),foil);
  rough=mix(rough,.286,foil);
  metal=.71*foil;
}

void ceramicFinish(vec3 p,vec3 n,vec2 st,int fx,vec3 glaze,
  inout vec3 base,inout vec2 slope,inout float rough){
  bool basin=fx==100;
  bool observation=p.x>5.11&&p.y<-.24;
  vec2 grid=st*(basin?10.:fx==2?8.:fx==148?20.:4.);
  float gap=basin?.022:fx==2?.024:fx==148?.061:fx==1?.016:.011;
  if(observation){
    vec3 world=p+galleryOffset;
    vec2 face=abs(n.y)>.76?vec2(world.x,-world.z):abs(n.x)>.6?world.zy:world.xy;
    grid=face*(fx==1?40.:5.);
    gap=fx==1?.086:.0176;
  }
  vec2 span=max(fwidth(grid),vec2(.002));
  vec2 seam=jointCover(grid,span,gap);
  float tile=(1.-seam.x)*(1.-seam.y);
  vec2 q=fract(grid)-.5;
  vec2 roll=smoothstep(vec2(.46-.5*gap),vec2(.5-.5*gap),abs(q))*sign(q);
  vec2 visible=1.-smoothstep(vec2(.02),vec2(.24),span);
  vec3 firing=textureLod(noiseMap,(floor(grid)+.5)/83.,0.).rgb-.5;
  firing*=1.-smoothstep(.37,1.55,max(span.x,span.y));
  vec4 flecks=texture(noiseMap,st*1.772)-.5;
  // A slight crown on each biscuit, brighter along the rounded edges.
  // Individual courses lean a fraction of a degree in the mortar bed.
  slope=.19*slope+tile*(.42*roll*visible+.038*q*visible+.023*firing.xy+.028*flecks.xy);
  vec3 enamel=base*glaze*(1.+(observation?.263:.157)*firing.r+.055*flecks.g);
  vec3 joint=basin?vec3(.088,.107,.102):vec3(.285,.256,.202);
  if(fx==148){
    joint*=.24;
    enamel*=.88+.47*firing.r;
    slope+=.073*firing.gb;
  }else if(observation)joint*=.34;
  else if(fx==2)joint*=.59;
  base=mix(joint*(.91+.174*flecks.r),enamel,tile);
  rough=mix(.76,rough+.084*firing.b+.048*flecks.g,tile);
#ifndef ORBIT_SUITE
  if(observation){
    // Dirt lodges in the unglazed edge, with a little more in the
    // corners. Average the shoulders when a joint is narrower than a pixel.
    vec2 shoulder=jointCover(grid,span,fx==1?.18:.106);
    float soil=smoothstep(-.12,.28,.48*flecks.g+.52*flecks.a+.23*firing.r);
    float grit=clamp(.62*(shoulder.x+shoulder.y)+.56*(1.-tile),0.,1.)*soil*(.48+.52*abs(n.y));
    base*=1.-vec3(.48,.68,.78)*grit;
    rough+=.145*grit;
    if(all(bvec2(n.y>.8,p.y< -2.65))){
      // Rust leaches from the four steel shoes of each bench.
      float bay=abs(p.z+9.3+5.91*clamp(round((-p.z-9.3)/5.91),0.,2.));
      float leg=length(vec2(abs(p.x-8.6865)-.1405,bay-.916));
      float spread=1.-smoothstep(.052,.174,leg+.066*flecks.g+.024*flecks.a);
      base*=1.-vec3(.57,.84,.95)*spread;
    }
  }else if(basin){
    // Tiny deposits in the shoulder of the grout remain visible through
    // the water even when the joints themselves are in shadow.
    vec2 bed=jointCover(grid,span,.069);
    float deposit=smoothstep(.062,.284,.54*flecks.a+.37*flecks.g+.21*firing.r);
    base*=1.-vec3(.195,.241,.26)*min(1.,bed.x+bed.y)*deposit;
    if(all(bvec2(p.y>-.68,abs(n.y)<.5))){
      // The old tide line stays on the wall. As the water rises out of
      // the basin, it leaves a draining film on the newly exposed rows.
      float trail=texture(noiseMap,st*vec2(3.81,.116)).a-.5;
      float h=p.y+.13+.021*flecks.r+.006*trail;
      float chalk=(1.-smoothstep(.002,.047,abs(h)))*smoothstep(-.11,.23,trail+.42*flecks.a);
      float drain=smoothstep(-.029,.007,p.y-poolLevel)*(1.-smoothstep(-.068,.014,h-.085*trail));
      base=mix(base,vec3(.52,.57,.542),.29*chalk);
      base*=1.-(.06+.16*(1.-tile))*drain;
      slope*=1.-.346*drain;
      rough=mix(rough+.21*chalk,.074+.045*trail,drain*(.47+.53*tile));
    }
  }
#endif
}

// Localised scale follows the pressed collars, holes in the rain rose
// and floor grates. The origin of each is the stall plumbing centreline.
void showerScale(vec3 p,inout vec3 base,inout float rough,inout float metal,inout vec2 slope){
  float z=abs(p.z+27.-2.*clamp(round((p.z+27.)*.5),0.,3.));
  float d;
  if(p.y<.068){
    float grate=length(vec2(p.x-19.9,z));
    float pipe=length(vec2(p.x-20.492,z-.181));
    d=min(abs(grate-.139),abs(pipe-.061));
  }else if(p.x>20.574){
    float foot=length(vec2(z-.181,p.y-.333));
    float valve=length(vec2(z-.181,p.y-1.086));
    float boss=length(vec2(z,p.y-1.978));
    d=min(min(abs(foot-.036),abs(valve-.058)),abs(boss-.128));
  }else if(abs(p.y-2.191)<.014&&p.x<20.1){
    float r=length(vec2(p.x-19.9,z));
    float row=clamp(round((r-.034)/.03),0.,3.);
    float holes=8.+6.*row;
    float sector=fract(holes*atan(z+.0000001,p.x-19.9)/6.2831853)-.5;
    vec2 centre=vec2(r-(row<.5?.036:.034+.03*row),r*sector*6.2831853/holes);
    d=min(abs(r-.145),abs(length(centre)-.004)*2.);
  }else return;
  vec2 uv=p.zy+vec2(.52,1.14)*p.x;
  vec4 grit=texture(noiseMap,uv*3.2);
  float band=1.-smoothstep(.001,.019,d+.011*(grit.g-.5));
  float crust=band*smoothstep(.39,.725,.58*grit.a+.42*grit.g);
  base=mix(base*(1.-.157*band),vec3(.586,.526,.384),.43*crust);
  slope+=.18*crust*(grit.ag-.5);
  rough+=.224*crust;
  metal*=1.-.57*crust;
}

void deckFinish(vec3 p,vec2 st,bool print,vec3 aggregate,
  inout vec3 base,inout vec2 slope,inout float rough){
  vec4 drift=texture(noiseMap,st*vec2(.071,.063));
  vec4 film=texture(noiseMap,st*vec2(.331,.432)+.144*(drift.rb-.5));
  vec4 bead=texture(noiseMap,st*vec2(1.72,1.41));
  vec2 edge=max(abs(p.xz-vec2(0.,-12.5))-vec2(5.,12.5),vec2(0.));
  float rim=1.-smoothstep(.42,2.2,length(edge));
  // At impact the deep end floods the nearest bays. The thinnest parts
  // of the film break up first and leave pockets of water in the grain.
  float wash=0.;
  if(all(bvec2(impact>-.1,impact<46.))){
    float arrive=impact-.32*max(0.,distance(p.xz,vec2(0.,-19.))-4.);
    wash=smoothstep(-.1,.6,arrive)*(1.-smoothstep(2.,38.,arrive))*
      (1.-smoothstep(4.,12.,abs(p.z+19.)))*rim;
  }
  // A second damp patch feeds out from the hem of the bath sheet.
  float hem=1.-smoothstep(.13,.61,distance(p.xz,vec2(6.64,.977))+.17*(film.g-.5));
  float depth=.55*film.g+.32*film.r+.13*bead.g+.079*(bead.a-.5)+.238*rim+.27*wash+
    .193*hem+.099*(drift.g-.5);
  float feather=max(.03,.5*fwidth(depth));
  float flood=smoothstep(.614-feather,.614+feather,depth);
  float damp=smoothstep(.394,.635,depth);
  float wet=print?1.:flood;
  float quartz=smoothstep(.659,.954,aggregate.g);
  // Fine cleaning marks run across the chips. Chalk outlines the former
  // waterline where evaporation has exposed the polished cement again.
  vec2 sweep=mat2(.8,.6,-.6,.8)*st;
  vec2 marks=sweep*vec2(6.33,.187)+.012*drift.rb;
  vec2 mx=dFdx(marks),my=dFdy(marks);
  float scuff=0.;
  if(all(bvec2(wet<1.,film.a>.44))){
    float scratch=textureGrad(noiseMap,marks,mx,my).a;
    scuff=smoothstep(.638,.894,scratch)*smoothstep(.44,.711,film.a)*(1.-wet);
  }
  float chalk=(1.-smoothstep(.005,.059,abs(depth-.563)))*smoothstep(.43,.74,bead.r)*(1.-wet);
  // The chips in the source sheet are cream. Balance their white point
  // against the cooler cement and let the window supply the ochre cast.
  base*=aggregate*aggregate*vec3(.533,.618,1.081);
  if(print){
    // The sole touches high chips first. The last few steps leave a
    // discontinuous trace as the film drains out between the toes.
    float contact=smoothstep(.29,.633,.56*bead.a+.44*bead.g+.12*quartz+.039*p.z);
    base*=1.36-.51*contact;
    rough+=.128*(1.-contact);
  }else{
    base*=1.-.356*damp+.184*chalk+.16*scuff;
    rough=mix(rough+.134-.103*damp+.068*(bead.g-.5)-.046*quartz,
      .047+.028*bead.g,flood)+.118*chalk+.173*scuff;
  }
  // The thin lip of each island of water bends the reflected mullions.
  // Its interior is much flatter than the chips in the poured stone.
  float lip=print?0.:flood*(1.-flood);
  slope*=mix(.179,.011,wet);
  slope+=(.018-.008*wet)*(film.rb-.5)+(.009+.208*lip)*(bead.gb-.5);
  // Rounded beads between the footprints and the drain. Resolve their
  // meniscus only while several pixels still fit across each drop.
  vec2 cell=st*24.;
  float width=max(fwidth(cell).x,fwidth(cell).y);
  if(all(bvec3(wet<1.,rim>.01,width<.31))){
    vec4 seed=materialSeed(cell);
    vec2 delta=fract(cell)-.5-.51*(seed.xy-.5);
    float r=.034+.161*seed.w*seed.w;
    float drop=(1.-smoothstep(r-.5*width,r+.5*width+.001,length(delta)))*
      smoothstep(.51,.73,seed.z+.14*wash)*rim*(1.-wet)*(1.-smoothstep(.055,.31,width));
    slope+=.63*drop*delta/r;
    rough=mix(rough,.051,drop);
    base*=1.-.237*drop;
  }
}

// Finger oil is a variation in gloss, with only a trace of colour.
// Integrate the ridge pattern down to a soft oval as the view recedes.
float fingerOil(vec2 q,vec4 marks){
  vec2 cells=q*vec2(19.7,23.1);
  float aa=max(fwidth(cells).x,fwidth(cells).y);
  if(aa>.147)return 0.;
  vec4 seed=materialSeed(cells);
  vec2 mm=(fract(cells)-.5-.435*(seed.xy-.5))*vec2(50.76,43.29);
  float tilt=1.23*(seed.g-.5);
  mm=mat2(1.,tilt,-tilt,1.)*mm;
  float tip=1.-smoothstep(.56,1.1,length(mm*vec2(.134,.094)));
  float glaze=smoothstep(.46,.78,seed.a+.37*(marks.g-.5));
  float phase=length(vec2(mm.x+.033*mm.y*mm.y,.78*mm.y+.24*abs(mm.x)))*2.18;
  float ridge=cos(phase*6.2831853)*(1.-smoothstep(.17,.53,fwidth(phase)));
  return tip*glaze*(.67+.33*ridge)*(1.-smoothstep(.048,.145,aa));
}

void metalFinish(vec3 p,vec2 st,vec3 tint,vec3 grain,
  inout vec3 base,inout vec2 slope,inout float rough,inout float metal){
  // The worn edge of a handrail is continuous across splices, whereas
  // machining follows each separate piece of brass or stainless steel.
  vec2 q=vec2(p.z+.847*p.x,p.y-.513*p.x+.17*p.z);
  vec4 touch=texture(noiseMap,q*vec2(.83,1.76));
  vec4 marks=texture(noiseMap,st*vec2(4.67,.31));
  float line=marks.a-.5;
  float brass=smoothstep(.028,.193,tint.r-tint.b);
  float oxidation=.438*touch.g+.34*touch.a+.222*marks.g;
  float bloom=smoothstep(.548,.716,oxidation)*brass;
  float dulled=.151*touch.g+.118*marks.r+.109*line-.126;
  slope*=.041+.226*rough+.421*bloom;
  slope.x+=.034*line;
  slope+=.087*brass*(marks.ga-.5);
  rough+=dulled+.32*bloom;
  base*=grain*(1.11-.29*dulled+.48*brass*(touch.r-.5));
  base=mix(base,vec3(.071,.235,.204),bloom);
  metal*=1.-.81*bloom;
  if(all(bvec3(steps>24,brass>.2,abs(p.y-1.05)<.336||abs(p.y-4.52)<.379))){
    float oil=fingerOil(q,marks)*(1.-bloom);
    base*=1.-.073*oil;
    rough+=.201*oil;
    metal*=1.-.121*oil;
  }
}

// A small satin-stitched sunrise near the hanging corner of the yellow
// bath sheet. The embroidery follows the pleats in the cloth's own UVs.
float towelCrest(vec2 st){
  vec2 mm=(st-vec2(.457,3.163))*vec2(360.,-360.);
  float aa=max(.43,.68*length(fwidth(mm)));
  if(any(greaterThan(abs(mm),vec2(44.)))||aa>12.)return 0.;
  float x=abs(mm.x),h=mm.y,r=length(mm);
  float disk=penLine(r-15.4,2.43,aa)+.7*penLine(r-11.3,1.2,aa);
  float theta=atan(x+.00001,h);
  float ray=penLine(sin(10.*theta)*r*.1,1.6,aa);
  float rim=30.7+3.4*cos(20.*theta);
  float fan=disk+ray*smoothstep(17.,21.,r)*(1.-smoothstep(rim-2.,rim+1.,r));
  float line=penLine(h,1.93,aa)*(1.-smoothstep(34.,38.,x));
  float wake=abs(h+10.5-1.27*cos(x*.319))-3.34;
  line+=penLine(wake,1.81,aa)*(1.-smoothstep(24.,29.,x));
  return sat(line+fan*smoothstep(.1,3.1,h))*(1.-smoothstep(4.5,12.,aa));
}

// As in Bassin n° 2, broaden highlights on a subpixel roll of chrome
// or glaze while keeping a polished flat film sharp.
void filterFinish(vec3 n,inout vec3 base,inout float rough){
  vec3 gx=dFdx(n),gy=dFdy(n);
  float variance=max(dot(gx,gx),dot(gy,gy));
  rough=max(.046,rough);
  rough=min(sqrt(rough*rough+min(.038,.24*variance)),.975);
  base=clamp(base,0.,.978);
}

void orbitCraft(int fx,vec3 p,inout vec3 n,vec2 st,inout vec3 base,inout float rough,inout float metal);

void orbitFinish(vec3 p,inout vec3 n,vec2 st,vec4 mat,vec4 tint,
  inout vec3 base,inout float rough,inout float metal){
  int id=int(mat.x),fx=int(mat.w);
  if(id==18||id==19||id==20||id==21)return;
#ifndef ORBIT_SUITE
  if(id==16&&fx==109){
    base*=texture(plates,st).rgb;
    return;
  }
#endif
  // The hall shares the enamel on the hammam partition (160).
  // The glass variants were handled by the early return above.
  if(fx>=160&&fx<=172){
    orbitCraft(fx,p,n,st,base,rough,metal);
    filterFinish(n,base,rough);
    return;
  }
  bool deck=all(bvec2(id==40,fx==102||fx==121));
  bool carpentry=id==1||id==41;
  bool walnut=all(bvec2(p.x>7.2,p.y>-.01));
  bool crossGrain=all(bvec2(carpentry,fx==122||fx==78));
  // Shared Shop material IDs map to the original baked sheet, even
  // when several finishes use the same underlying porcelain or grain.
  int layer=id;
  if(id>=12){
    layer=id<16?id:10;
    layer=id==40?18:layer;
    layer=deck?16:layer;
    layer=id==23?24:layer;
    layer=id==24||id==12?2:layer;
    layer=id==26?0:layer;
    layer=id==29?6:layer;
    layer=id==25?8:layer;
    layer=id==30||id==35||id==36?11:layer;
  }
  int wood=walnut?17:1;
  layer=carpentry?wood:layer;
  bool leather=all(bvec3(id==6,st.x>=-4.01,st.x<=-2.99));
  vec2 uv=mix(st,st.yx,bvec2(crossGrain));
  uv=mix(uv,st*vec2(.106,.603),bvec2(leather));
  vec2 coord=finishAtlas(layer,uv),dx=dFdx(uv),dy=dFdy(uv);
  vec3 albedo=textureGrad(surfaces,coord,.1875*dx,.1875*dy).rgb;
  vec2 slope=2.*textureGrad(relief,coord,.1875*dx,.1875*dy).rg-1.;
  switch(id){
    case 1: case 41: {
      // Balance the warm atlas to retain the fitted joinery's walnut stain.
      vec3 timber=albedo*(walnut?vec3(.824,1.244,2.269):vec3(1.04,1.42,2.14));
      vec4 oil=texture(noiseMap,uv*(walnut?vec2(3.97,.612):vec2(.612,3.97)));
      float pore=oil.a-.5;
      base*=timber*timber*(.838+.313*oil.g+.207*pore);
      slope*=.07+.27*rough;
      slope+=vec2(.028,.007)*pore;
      rough+=.108*(oil.r-.51)+.129*((walnut?.68:.82)-timber.g);
      if(walnut&&steps>24){
        // Fine open vessels running with the grain. Worn lacquer at
        // hand height leaves glossy islands between the exposed fibres.
        vec2 cut=uv*vec2(10.2,.474)+.024*(oil.rg-.5);
        vec4 vessel=texture(noiseMap,cut);
        float pits=smoothstep(.672,.93,vessel.a+.082*(oil.g-.5));
        float polish=smoothstep(.443,.703,.61*oil.r+.39*vessel.r);
        float height=min(abs(p.y-1.06),abs(p.y-4.51));
        float satin=polish*(1.-smoothstep(.088,.429,height));
        base*=1.-vec3(.143,.207,.238)*pits+.037*satin;
        slope.x+=.021*(vessel.a-.5)+.018*pits;
        rough+=.092*pits-.063*satin;
      }
      break;
    }
    case 2: {
      ceramicFinish(p,n,st,fx,albedo*albedo,base,slope,rough);
      break;
    }
    case 10: {
      metalFinish(p,st,tint.rgb,albedo*albedo,base,slope,rough,metal);
      break;
    }
    case 40: {
      if(deck){
        deckFinish(p,st,fx==121,albedo,base,slope,rough);
      }else{
        vec3 marble=texture(noiseMap,uv*vec2(.364,.743)).rgb;
        float vein=abs(.211*uv.x+.453*uv.y+.32*marble.r+.083*marble.g);
        float line=1.-smoothstep(.0004,.003+fwidth(vein),abs(fract(vein)-.5));
        base*=albedo*vec3(1.,1.048,1.126)*(1.-line*.193*marble.g);
        rough+=.065*(marble.g-.47);
        slope=.19*slope+.017*(marble.rg-.5);
      }
      break;
    }
    case 24: case 27: case 28: {
      if(fx==142){
        // The silicone gasket has a duller grain than the polished eye cup.
        // Fine rub marks run along the circumference of the moulded frame.
        vec4 scuff=texture(noiseMap,st*vec2(1.71,4.86));
        float grit=smoothstep(.69,.94,.71*scuff.a+.29*scuff.r);
        base=mix(base,vec3(.583,.424,.177),.43*grit);
        rough+=.059*(scuff.r-.5)+.122*grit;
        slope=(id==27?.203:.057)*slope+(.017+.096*grit)*(scuff.ga-.5);
      }else if(id==24&&fx==126){
        // Mineral freckles cluster around the scuffed shoulders of the
        // rotating lane floats. Both scales travel with the individual float.
        vec4 stain=texture(noiseMap,st*1.72);
        vec4 pit=texture(noiseMap,st*5.41);
        float mineral=smoothstep(.581,.776,.39*stain.a+.26*stain.g+.35*pit.a);
        base=mix(base*(.947+.116*stain.r),vec3(.043,.053,.024),.72*mineral);
        rough+=.253*mineral+.052*(pit.g-.5);
        slope=.13*slope+(.038+.113*mineral)*(pit.ga-.5);
      }else if(id==24||id==28){
        vec3 glaze=texture(noiseMap,uv*vec2(.76,1.31)).rgb-.5;
        slope=.147*slope+.036*glaze.rg;
        rough+=.047*glaze.g;
        base*=.974+.042*glaze.b+.074*(albedo.g-.73);
        if(fx==147){
          // Polished crests and hairline scratches on the moulded loungers.
          float scratches=texture(noiseMap,st*vec2(7.4,.417)).a;
          float wear=smoothstep(.592,.88,scratches);
          base*=.297+.098*wear+.074*glaze.r;
          rough+=.106+.136*wear;
          slope+=vec2(.049*(scratches-.5),.014*glaze.b);
        }
      }else{
        base*=mix(vec3(1.),albedo*albedo,.22);
        slope*=.22;
      }
      break;
    }
    case 12: {
      // Curved ivy blades already have a folded midrib in the mesh.
      float w=abs(st.x-.5),t=st.y;
      float rib=1.-smoothstep(.001,.017,w);
      float d=fx==114?min(abs(t-.15*w),abs(t-.91*w)):abs(fract(8.*t-3.6*w)-.5)*.21;
      rib+=.55*(1.-smoothstep(.001,.014,d))*(1.-smoothstep(.1,.46,w));
      rib*=1.-smoothstep(.033,.23,fwidth(st.x));
      // Smaller branches of the veins show on the thin, sunlit edge.
      // The same pigments modulate the light transmitted from behind.
      vec4 wax=texture(noiseMap,st*.743+tint.rg*4.16);
      float cut=fract(9.*t-3.4*w+wax.r*.38)-.5;
      float vein=penLine(cut,.053,max(.016,8.*fwidth(t)+2.7*fwidth(w)));
      float yellow=smoothstep(.51,.82,wax.g+.153*(t-.5));
      base*=.78+.24*t+.19*w+.33*(wax.r-.5);
      base+=vec3(.112,.105,.022)*(rib+.29*vein)+vec3(.038,.026,.003)*yellow;
      rough+=.136*(wax.g-.5)-.083*rib-.033*vein;
      slope=.52*slope+.068*(wax.ga-.5);
      break;
    }
    case 6: case 23: case 29: {
#ifdef ORBIT_SUITE
      if(leather){
        vec4 grain=texture(noiseMap,uv*1.79+.117*p.zy);
        goldLeaf(st,grain,base,rough,metal);
        slope=.11*slope+.069*(grain.rb-.5);
      }else
#endif
      {
        // Cloth colour is woven in. Let the yarn texture lift along the nap.
        vec4 pile=texture(noiseMap,st*2.71);
        float tuft=pile.a-.5;
        base*=albedo*albedo*(id==23?1.26:1.14)*(1.+.19*tuft);
        slope*=id==23?1.31:.66;
        rough+=.076*tuft;
        if(steps>24){
          vec2 weave=st*(id==23?193.:319.);
          vec2 yarn=1.-smoothstep(vec2(.137),vec2(.52),fwidth(weave));
          if(max(yarn.x,yarn.y)>0.){
            vec2 phase=6.2831853*(weave+.12*(pile.ga-.5));
            vec2 loop=yarn*cos(phase);
            base*=1.+.063*(loop.x+loop.y)+.081*loop.x*loop.y;
            slope+=.236*yarn*sin(phase)*(.61+.39*loop.yx);
          }
        }
        if((id==23||id==6)&&p.y>0.){
          // Broad clumps of loops cast small shadows between the finer yarns.
          // Filter the two scales separately as the towel recedes.
          float dye=smoothstep(.17,.37,tint.r-tint.b)*(1.-smoothstep(.12,.34,tint.b));
          float loops=texture(noiseMap,st*vec2(.887,.728)).a-.5;
          float dense=.176*(pile.g-.5)+.412*loops+.093*tuft;
          base*=1.-dye*(.42+dense);
          slope+=dye*.42*vec2(loops,tuft);
          if(all(bvec4(p.x>6.32,p.x<7.77,p.z>.23,p.z<1.33))&&all(bvec3(id==23,tint.r>.4,dye>.8))){
            float stitch=towelCrest(st);
            base=mix(base,vec3(.647,.481,.257)*(1.+.67*tuft),.86*stitch);
            rough-=.173*stitch;
            slope*=1.-.61*stitch;
          }
          // The hem touching the wet stone draws water up into the pile.
          float wick=1.-smoothstep(.061,.178,p.y+.036*tuft+.071*(pile.r-.5));
          base*=1.-vec3(.432,.386,.299)*wick;
          slope*=1.-.38*wick;
          rough-=.238*wick;
        }
      }
      break;
    }
    case 26: {
      vec4 streak=texture(noiseMap,uv*vec2(2.31,.367));
      float rub=smoothstep(.45,.92,streak.g*.71+streak.r*.29);
      float chip=1.-smoothstep(.54,.725,albedo.r+.049*(streak.a-.5));
      base=mix(base*(.96+.153*streak.r-.225*rub),vec3(.135,.071,.037),chip);
      rough+=.067*(streak.a-.5)+.14*rub+.26*chip;
      slope*=.173+.43*chip;
      slope+=vec2(.028,.008)*(streak.ga-.5);
      break;
    }
    case 34: {
      // Nine ribs across the narrow anti-slip insert on each stair tread.
      float row=st.y*30.;
      float fade=1.-smoothstep(.13,.67,fwidth(row));
      float crest=fade*cos(6.283185*row);
      slope=.14*slope+vec2(0.,.37*fade*sin(6.283185*row));
      base*=.85+.15*crest;
      rough+=.04-.13*crest;
      break;
    }
    case 25: {
      // A woven wire screen behind the tilted louvers of the stair vents.
      vec2 grid=st*10.;
      vec2 bars=jointCover(grid,max(fwidth(grid),vec2(.002)),.126);
      float wire=1.-(1.-bars.x)*(1.-bars.y);
      base*=.104+1.23*wire;
      metal*=wire;
      rough+=.46*(1.-wire);
      slope*=.42*wire;
      break;
    }
    case 30: {
      vec3 grit=texture(noiseMap,p.xz*3.84).rgb-.5;
      base*=albedo*(1.+.83*grit.g);
      slope+=.38*grit.rb;
      rough+=.16*grit.g;
      break;
    }
    case 7: case 8: {
      base*=mix(vec3(1.),albedo*albedo*1.34,id==7?.72:.45);
      slope*=id==7?.7:.32;
      rough+=.13*(.58-albedo.r);
      break;
    }
    default: {
#ifdef ORBIT_SUITE
      if(id==3&&(abs(st.x+5.92)<.09||abs(st.x+10.)<.1)){
        // Use the flat paper coordinates on the two moving leaves.
        // Texture origins follow the upper left corner of each print.
        bool note=st.x< -9.;
        vec2 q=note?vec2(.5+(st.x+10.)/.186,.5+st.y/.193):
          vec2(1.-(st.x+6.)/.163,.5+st.y/.228);
        q=clamp(q,.005,.995);
        q.x=(note?720.+992.*q.x:720.*q.x)/2048.;
        float ink=clamp(1.16*texture(orbitInk,q).r,0.,1.);
        vec3 paper=note?vec3(.99,.883,.68):vec3(.927,.801,.566);
        base=mix(paper*(.81+.18*albedo),note?vec3(.019,.047,.066):vec3(.017,.033,.031),ink);
        slope*=.12;
        rough+=.035-.16*ink;
      }else if(all(bvec3(id==3,st.x< -1.75,st.x> -2.25))){
        base=almanac(st,base)*(.83+.16*albedo);
        slope*=.133;
      }else
#endif
      {
        float weight=id==35||id==36||id==11?.72:.22;
        base*=mix(vec3(1.),albedo*albedo,weight);
        slope*=weight;
      }
      break;
    }
  }
#ifdef ORBIT_SUITE
  if(all(bvec4(p.x>19.54,p.z< -19.87,p.y<2.21,id==2||id==10||id==24)))
    showerScale(p,base,rough,metal,slope);
#endif
#ifdef ORBIT_SUITE
  if(fx==173){
    // Leaf-sheath scars share a longitudinal grain with the internodes.
    vec3 fibre=texture(noiseMap,st*vec2(4.,.093)).rgb-.5;
    float age=smoothstep(1.3,9.,st.y+.76*fibre.b);
    float h=fract(st.y+.021*fibre.g);
    float cut=smoothstep(.933,.977,h)*(1.-smoothstep(.984,1.,h));
    float lip=smoothstep(.72,.887,h)*(1.-smoothstep(.912,.956,h));
    base*=mix(vec3(1.03,.86,.73),vec3(.577,.937,.643),age);
    base*=1.+.27*fibre.r+.11*fibre.g+.26*lip-.51*cut;
    slope=.14*slope+vec2(.12*fibre.r,.048*fibre.g+.085*lip-.16*cut);
    rough=clamp(.65+.2*fibre.g-.105*lip,.44,.88);
  }
#endif
  vec3 normal=n;
  n=finishGradient(p,n,dx,dy,slope);
#ifndef ORBIT_SUITE
  if(all(bvec3(p.x>5.11,p.y<-.24,id==2||id==7||id==8||id==26))){
    // Reuse the gallery's actual film and oxidation maps. In a puddle
    // the water bridges the glaze and the rough grout becomes visible below.
    vec3 bump=vec3(0.);
    float wet=serviceFinish(p+galleryOffset,normal,id==2,id==7||id==8,id==7,
      base,metal,rough,bump);
    if(all(bvec3(id==2,normal.y>.8,p.y< -2.65))){
      rough*=1.-.253*wet;
      bump*=1.-.347*wet;
    }
    n=normalize(mix(n,normal,.89*wet)+bump-normal*dot(normal,bump));
  }
#endif
  filterFinish(n,base,rough);
}
`,a8=`// The mosaic is set in courses measured along the vault, so the joints
// retain their width even on the steep haunches. The random draw belongs
// to the individual tessera, not the pixel, for stable colour in motion.
void hammamEnamel(vec2 uv,inout vec3 base,inout float rough,out vec2 slope){
  vec2 grid=uv*32.;
  vec2 span=max(vec2(.0005),fwidth(grid));
  vec2 face=1.-jointCover(grid,span,.055);
  vec2 q=fract(grid)-.5;
  vec4 fired=materialSeed(grid);
  vec4 salt=texture(noiseMap,uv*vec2(1.37,1.06));
  float detail=1.-smoothstep(.29,1.31,max(span.x,span.y));
  vec2 relief=1.-smoothstep(vec2(.012),vec2(.19),span);
  // A small number of hard-fired corners have flaked off, exposing
  // the unglazed clay. Lime collects in these chips and in the joints.
  vec2 edge=.5-abs(q);
  float chip=(1.-smoothstep(.056,.102,edge.x+edge.y+.034*(salt.a-.5)))*
    smoothstep(.68,.87,fired.a)*relief.x*relief.y;
  float glaze=face.x*face.y*(1.-chip);
  float chalk=smoothstep(.54,.717,.48*salt.r+.39*salt.a+.13*fired.b);
  vec3 variation=(fired.rgb-.5)*detail;
  base*=1.+.77*variation.r+vec3(.28,.27,-.19)*variation.g+.23*(salt.g-.5);
  vec3 joint=mix(vec3(.016,.026,.024),vec3(.163,.128,.083),chip);
  base=mix(joint+vec3(.09,.084,.071)*chalk,base,glaze);
  float condensate=smoothstep(.28,.67,salt.g+.083*(salt.a-.5));
  rough=mix(.59,.193+.124*variation.b-.081*condensate,glaze);
  vec2 lip=sign(q)*(1.-smoothstep(.034,.102,edge))*relief;
  slope=glaze*(.371*lip+.093*variation.bg+.054*q*relief+.028*(salt.ga-.5));
}

// A cut continues around the bullnose of the slab. Coarse veining,
// narrow calcite fractures and the condensation film use independent
// scales so a polished seat remains legible at grazing incidence.
void cutMarble(vec3 p,vec3 normal,inout vec3 base,inout float rough,out vec2 slope){
  vec2 uv=p.xz+vec2(.61,-.87)*p.y;
  vec4 plume=texture(noiseMap,uv*vec2(.259,.197));
  vec4 crack=texture(noiseMap,uv*vec2(.954,.58)+.121*plume.rg);
  vec4 fine=texture(noiseMap,uv*vec2(4.61,3.18));
  float band=dot(uv,vec2(.983,.646))+.62*plume.g+.153*crack.r+.031*fine.g;
  float aa=max(.0009,.51*fwidth(band));
  float line=fract(band)-.5;
  float branch=fract(band+.133*(crack.b-.51)+.036*fine.g)-.5;
  float vein=(penLine(line,.008,aa)+.58*penLine(branch,.003,aa))*(.19+.69*crack.a);
  vein+=.29*penLine(line,.073,aa)*plume.r;
  float pale=smoothstep(.09,.53,luminance(base));
  base*=.91+.125*plume.g+.117*(crack.a-.27)+.062*(fine.g-.5);
  vec3 mineral=mix(vec3(.279,.252,.182),base*vec3(.57,.53,.49),pale);
  base=mix(base,mineral,min(.78,vein));
  rough+=.047*(crack.g-.5)+.032*vein;
  slope=.022*(fine.ga-.5)+.008*(plume.gb-.5);
  if(p.z< -8.&&p.y<.54&&normal.y>.71){
    float d=distance(p.xz,vec2(17.77,-13.79));
    float bowl=1.-smoothstep(1.32,2.78,d);
    float film=smoothstep(.44,.59,.54*plume.g+.33*crack.r+.13*fine.g+.23*bowl);
    base*=1.-.263*film;
    rough=mix(rough,.055+.038*fine.g,film);
    slope+=.203*film*(1.-film)*(crack.rg-.5);
  }
}

// The outer octagon has two outlets in each quadrant, the upper dish
// has one on each axis. Both ripple fields fold across the centreline.
const vec2 fountainCentre=vec2(17.77,-13.79);
vec2 bowlRipple(vec2 delta,float phase,float t){
  float r=length(delta);
  float aa=1.-smoothstep(.006,.026,fwidth(r));
  float wave=cos(129.*r-22.7*t+phase)+.71*sin(74.8*r-18.4*t-.79*phase);
  return delta*(aa*wave/(max(.016,r)*(1.+6.8*r)));
}

void fountainSkin(vec3 p,inout vec3 n,inout vec3 base,inout float rough){
  vec2 q=p.xz-fountainCentre;
  bool outer=p.y<.55,top=p.y>.83;
  float t=clockTime;
  vec2 crest;
  if(outer||top){
    vec2 j=top?vec2(.222,0.):vec2(.68275,.28280);
    vec2 s=step(vec2(0.),q)*2.-1.;
    vec2 fold=smoothstep(vec2(0.),vec2(top?.074:.164),abs(q));
    // Taper only the normal component across a fold. Tangential
    // wavelets pass through it without forming a cross on the surface.
    vec2 phase=fold*s*vec2(2.17,1.23);
    crest=fold*(bowlRipple(q-s*j,dot(j,phase),t)+bowlRipple(q-s*j.yx,dot(j.yx,phase),t));
  }else{
    vec2 origin=sign(q.x)*vec2(2.57,2.825);
    crest=bowlRipple(q-origin,.6,t);
  }
  // The slow circulation survives the loss of pressure at the nozzle.
  vec2 curl=texture(noiseMap,q*.82+vec2(.031,-.068)*t).ga-.5;
  float flow=impact> -1.5?smoothstep(.62,1.61,impact):1.-smoothstep(.28,.79,lift);
  if(impact>0.&&impact<3.8){
    float ring=length(q);
    float recoil=sin(23.*ring-16.*impact)*smoothstep(0.,.21,impact)*(1.-smoothstep(.36,3.8,impact));
    curl+=.85*recoil*q/max(.2,ring);
  }
  vec2 slope=.081*flow*crest+.062*curl;
  if(!outer){
    vec2 local=top?q:q-sign(q.x)*vec2(2.57,2.825);
    float r=length(local);
    float lip=1.-smoothstep(.001,.017,(top?.392:.269)-r);
    if(top)lip-=1.-smoothstep(.001,.014,r-.105);
    slope-=.192*lip*local/max(.02,r);
  }
  n=normalize(n+vec3(slope.x,0.,slope.y));
  rough=.058+.038*length(crest)*flow;
  base*=vec3(.41,.69,.67);
}

// The shallow depressions of the hammer head follow staggered rows.
// Elongated marks left by polishing cut across them. Keep both on the
// same projected sheet as it rolls around the ends of the moulding.
void planishedBrass(vec3 p,vec3 n,vec2 uv,inout vec3 base,inout float rough,
  inout float metal,out vec2 slope){
  vec4 age=texture(noiseMap,uv*vec2(.467,.819));
  vec4 rub=texture(noiseMap,uv*vec2(.25,9.73)+.062*age.rg);
  vec2 cell=uv*vec2(49.,55.)+.41*age.rg;
  float aa=max(fwidth(cell).x,fwidth(cell).y);
  cell.x+=.5*mod(floor(cell.y),2.);
  vec4 seed=materialSeed(cell);
  vec2 q=fract(cell)-.5+.145*(seed.rg-.5);
  float r=length(q);
  float dent=(1.-smoothstep(.218,.428,r))*(.34+.66*seed.b)*(1.-smoothstep(.08,.49,aa));
  float mark=smoothstep(.638,.894,rub.a)*smoothstep(.279,.71,age.g);
  float curve=length(fwidth(n))/max(.00012,length(fwidth(p)));
  float edge=smoothstep(4.,39.,curve);
  float stain=.37*age.a+.27*age.g+.36*rub.r+.109*edge-.079*max(0.,n.y);
  float patina=smoothstep(.682,.852,stain);
  base*=vec3(1.,.958,.864)*(.963+.278*(age.g-.5)-.053*dent+.112*mark);
  base=mix(base,vec3(.047,.181,.145),.77*patina);
  rough=clamp(rough+.088*(age.g-.5)+.067*(rub.a-.5)+.024*dent-.034*edge,.094,.37);
  rough+=.149*mark+.29*patina;
  metal=mix(max(.867,metal),.26,patina);
  slope=-.528*q*dent+vec2(.014,.065)*(rub.ga-.5)+(.023+.089*patina)*(age.ga-.5);
}

// Each fired leaf has a rim where the glaze has crept up the wire and
// a deep pool of colour at its foot. Tiny bubbles catch the copper tint
// of the backing plate through the thin part of the enamel.
void cloisonne(vec3 p,vec2 st,inout vec3 base,inout float rough,inout float metal,out vec2 slope){
  vec4 flow=texture(noiseMap,vec2(.94,.81)*p.zy+p.x*.721);
  vec4 grain=texture(noiseMap,vec2(.389,.623)*st+.163*flow.rg);
  float w=st.x-.5;
  float width=max(.002,fwidth(w));
  float body=smoothstep(.04,.93,st.y);
  float lip=smoothstep(.374,.491,abs(w))*(1.-smoothstep(.067,.25,width));
  float rim=penLine(abs(w)-.439,.027,max(.005,.54*width));
  float flake=smoothstep(.73,.932,grain.a+.22*(flow.g-.5))*(.21+.79*lip);
  float tone=.687+.414*body+.51*(flow.r-.5)+.37*(grain.r-.5);
  base*=vec3(.974,1.014,1.117)*tone*(1.-.277*lip);
  base+=vec3(.051,.132,.118)*rim+vec3(.244,.155,.062)*flake;
  rough=clamp(.128+.079*(flow.g-.5)+.067*(grain.a-.5)-.045*rim+.086*flake,.067,.23);
  metal=.052+.186*rim+.261*flake;
  slope=.051*(grain.ga-.5)+.035*(flow.ga-.5);
  slope.x+=sign(w)*(.21*lip-.098*rim);
}

// On the chaise, each 104 mm run of leather is saddle-stitched on
// either side of the join. Filter the length and width of the thread
// independently so the seam remains continuous end-on.
void seatSeam(vec2 st,vec4 nap,inout vec3 base,inout float rough,inout vec2 slope){
  vec2 mm=st*380.;
  vec2 pixel=max(fwidth(mm),vec2(.035));
  float x=mod(mm.x+416.,104.)-52.;
  float d=abs(x);
  float seam=penLine(d,2.4,.65*pixel.x);
  float inset=penLine(d-4.65,1.75,.65*pixel.x);
  float width=penLine(d-4.65-.125*(nap.a-.5),.81,.55*pixel.x);
  float thread=jointCover(vec2((mm.y+.19*x)/6.4),vec2((pixel.y+.19*pixel.x)/6.4),.697).x;
  float gather=(1.-smoothstep(2.3,36.,d))*smoothstep(.21,.63,nap.r);
  float wrinkle=1.-smoothstep(.008,.106,abs(nap.g-.47+.002*d));
  float rubbed=(1.-smoothstep(159.,303.,abs(mm.x)))*(1.-smoothstep(177.,526.,abs(mm.y-1174.)));
  base*=1.-.451*seam-.174*inset-.096*wrinkle*gather+.067*rubbed;
  base=mix(base,vec3(.474,.268,.116),.57*width*thread);
  rough+=.079*inset+.075*seam-.053*rubbed;
  slope+=vec2(sign(x)*(.064*inset-.131*seam),.118*gather*(nap.a-.5));
}

void orbitCraft(int fx,vec3 p,inout vec3 n,vec2 st,inout vec3 base,inout float rough,inout float metal){
#ifdef ORBIT_SUITE
  if(fx==162){
    fountainSkin(p,n,base,rough);
    return;
  }
#endif
  vec2 slope,uv=st;
  if(fx==160){
    hammamEnamel(st,base,rough,slope);
#ifdef ORBIT_SUITE
  }else if(fx==161){
    uv=p.xz+vec2(.61,-.87)*p.y;
    cutMarble(p,n,base,rough,slope);
  }else if(fx==169){
    uv=p.zy+vec2(.782,.527)*p.x;
    planishedBrass(p,n,uv,base,rough,metal,slope);
  }else if(fx==170){
    cloisonne(p,st,base,rough,metal,slope);
  }else if(fx==165||fx==172){
    // Soft moquette in the changing room and rubbed hide in the lounge.
    // Large folds and button depressions are already in the mesh.
    bool hide=rough<.48;
    vec4 nap=texture(noiseMap,st*vec2(2.18,.941));
    vec4 grain=texture(noiseMap,st*(hide?6.27:12.44));
    float patina=.47*nap.g+.27*nap.a+.26*grain.r-.5;
    float pores=grain.a-.5;
    base*=1.+.48*patina+(hide?.19:.27)*pores;
    slope=(hide?.063:.14)*(grain.ga-.5)+.047*(nap.ga-.5);
    rough+=.173*patina+.09*pores;
    if(fx==172)seatSeam(st,nap,base,rough,slope);
  }else{
    // Inclusions of pyrite in lapis enamel. Limit their contribution
    // to their footprint instead of flashing a full pixel at distance.
    uv=abs(n.x)>.72?p.zy:p.xy;
    vec4 cobalt=texture(noiseMap,uv*vec2(.614,1.28));
    vec2 cell=uv*57.;
    vec4 seed=materialSeed(cell);
    vec2 delta=fract(cell)-.14-.72*seed.xy;
    float aa=max(.005,.49*length(fwidth(cell)));
    float r=.024+.048*seed.z;
    float dust=smoothstep(.687,.862,seed.a)*min(1.,r*r/(aa*aa))*
      (1.-smoothstep(max(0.,r-aa),r+aa,length(delta)));
    base=base*(.79+.42*cobalt.g)+dust*vec3(.395,.244,.103);
    slope=.036*(cobalt.ga-.5);
    rough+=.079*(cobalt.r-.5)-.061*dust;
#endif
  }
  n=finishNormal(p,n,uv,slope);
}

// Under grazing light the short nap returns a broad lobe, distinct
// from the polished glint on the arms of a chair. Use the same Charlie
// distribution for the solar disc and the integrated skylight.
vec3 orbitPile(int id,int fx,vec3 base,float nv,vec3 n,vec3 view,vec3 indirect,float visibility){
  if(id==6&&st.x>=-4.01&&st.x<=-2.99)return vec3(0.);
  float nl=sat(dot(n,sunDir));
  vec3 h=sunDir+view;
  float nh=sat(dot(n,h)*inversesqrt(max(.00001,dot(h,h))));
  float weight=(fx==165||fx==172)?(mat.y<122.?.063:.42):id==29?.28:id==23?.20:.135;
  vec3 sky=indirect+.043;
  return weight*sqrt(max(base,vec3(0.)))*(pileReturn(nv)*sky+nl*pileHighlight(nh,nv,nl)*visibility*sunPower);
}

// The shell of each float is hollow. The far wall scatters light into
// the near one, with a longer path at the shoulders. Resolve the two
// lamp rows and the western wall louvres through the curved water film.
vec3 orbitFloat(vec3 p,vec3 n,vec3 view,vec3 base,vec3 dye,float rough,vec3 room,vec3 lit){
  vec3 ray=reflect(-view,n);
  float facing=sat(dot(n,view)),edge=1.-facing;
  // The cable keeps a film as it leaves the tank. On the pulled span
  // the film follows the moving lobe and survives outside its skin.
  float reach=length((p-orbitLensCenter)*vec3(.81,1.,.83));
  float carried=smoothstep(.094,.677,lift)*(1.-smoothstep(2.49,4.81,reach));
  float wet=max(carried,1.-smoothstep(-.025,.157,p.y-poolLevel));
  // Track the reflection through the full arc of the lifted cable.
  // Fading the apparent size of each lens keeps distant sources narrow.
  float row=0.,western=0.;
  vec3 wall=vec3(-4.91,-1.35,p.z)-p;
  for(int i=1;i<=4;i++){
    vec3 d=vec3(ray.x<0.?-2.5:2.5,-2.785,-5.*float(i))-p;
    row=max(row,dot(ray,normalize(d))-.00014*dot(d,d));
  }
  for(int i=-1;i<=1;i++){
    vec3 d=vec3(wall.xy,-12.5+7.5*float(i)-p.z);
    western=max(western,dot(ray,normalize(d))-.00011*dot(d,d));
  }
  vec3 sunBeam=-refract(-sunDir,vec3(0.,1.,0.),1./1.333);
  float wrap=sat(.44+.56*dot(n,normalize(wall)));
  float scatter=sat(.39-.61*dot(n,sunBeam));
  float thin=edge*edge;
  float film=smoothstep(.1,.47,rough);
  float gloss=mix(212.,42.,film);
  float lens=pow(sat(row),gloss)+.84*pow(sat(western),gloss*.75);
  float glint=pow(sat(dot(ray,sunBeam)),gloss*1.33);
  vec3 pigment=base*(.47+.53*dye);
  // Turquoise lamp light penetrates the ivory polymer much deeper
  // than the vermilion. The wet underside is lit chiefly from the west.
  vec3 shell=lit*mix(1.,.282+.74*wrap+.119*facing,wet);
  shell+=pigment*sunPower*(.015+.022*wet)*(.21+.56*scatter+.78*thin)*(.38+.62*wrap);
  shell+=pigment*vec3(.019,.063,.057)*night*wet*wrap;
  vec3 light=mix(vec3(.31,.55,.57),vec3(.22,1.14,1.26),night);
  vec3 coat=light*(.68*lens+.079*pow(sat(row),13.))+sunPower*.194*glint;
  coat+=room*(.082*thin+.061*carried);
  return shell+coat*(1.-.73*film)*(.15+.85*wet);
}

// Project the ripple field onto the floor of the octagonal basin.
// A contracting bundle brightens the peacock liner. Its extent comes
// from the change of area between two neighbouring surface samples.
float rippleFocus(vec2 uv,vec2 normal){
  vec2 projected=uv-.095*normal;
  vec2 dx=dFdx(uv),dy=dFdy(uv);
  vec2 a=dFdx(projected),b=dFdy(projected);
  float source=abs(dx.x*dy.y-dx.y*dy.x);
  float area=abs(a.x*b.y-a.y*b.x);
  return clamp(source/max(.000000001,area),.32,2.84);
}

// The stone liner lies 17 cm below the water. Follow the refracted
// ray as far as the octagonal rim, darkening the submerged plinth.
vec3 fountainLiner(vec2 q,vec2 slope,vec3 n,vec3 lit){
  vec2 hit=q+.17*slope;
  vec2 wall=abs(hit);
  float r=max(max(wall.x,wall.y),.70710678*(wall.x+wall.y));
  vec2 cell=hit*27.;
  vec2 span=max(fwidth(cell),vec2(.0001));
  vec2 joint=1.-jointCover(cell,span,.056);
  vec3 seed=(materialSeed(cell).rgb-.5)*(1.-smoothstep(.35,.94,max(span.x,span.y)));
  vec3 glaze=vec3(.31,.85,.87)*(1.+.62*seed.g+vec3(-.18,.08,.32)*seed.r);
  vec3 liner=mix(vec3(.08,.28,.29),glaze,joint.x*joint.y);
  float aa=max(.0008,.53*fwidth(r));
  float brass=penLine(abs(r-.891)-.021,.006,aa);
  liner=mix(liner,vec3(1.38,.94,.38),brass);
  float shade=smoothstep(.225,.337,length(hit))*(1.-.66*smoothstep(.968,1.02,r));
  vec2 lens=vec2(hit.x,abs(hit.y)-.745);
  vec3 scatter=vec3(.016,.195,.174)/(1.+16.*dot(lens,lens));
  float focus=steps>24?rippleFocus(q,n.xz):1.;
  return (lit+.009+scatter)*liner*(.32+.68*shade)*(.57+.43*focus);
}

// Recover the two lamp lenses through the moving surface. Trace to
// the bronze collar and to the convex diffuser just proud of it.
vec3 submergedDisc(vec3 p,vec3 n,vec3 view,vec3 floorLight){
  vec3 ray=refract(-view,n,1./1.333);
  vec2 q=p.xz-fountainCentre;
  vec2 slope=ray.xz/max(.13,-ray.y);
  vec3 liner=fountainLiner(q,slope,n,floorLight);
  vec2 rim=q+(p.y-.413)*slope;
  rim.y-=rim.y<0.?-.745:.745;
  float d=length(rim),aa=max(.0014,.6*fwidth(d));
  float bead=penLine(d-.081,.009,aa);
  vec3 brass=vec3(.183,.115,.044)+bead*vec3(.33,.19,.091);
  float visible=1.-smoothstep(.099-aa,.1+aa,d);
  vec3 bulb=vec3(.63,5.25,4.92);
  float lens=length(rim-.01*slope*(1.-smoothstep(.0,.068,d)));
  float core=1.-smoothstep(.061-aa,.064+aa,lens);
  float frost=.93+.14*texture(noiseMap,rim*8.).a;
  float halo=.127/(1.+255.*d*d);
  return mix(liner,brass,visible)+bulb*(frost*core+halo);
}

// Intersect the ray through the surface with the curved inside of each
// tazza. For a bowl of depth D its depth at radius r is D (1-r²/R²).
// The flutes continue around the rim of the real stonework.
vec3 carvedBowl(vec3 p,vec3 n,vec3 view,vec3 light){
  bool side=p.y<.83;
  vec2 q=p.xz-fountainCentre;
  if(side)q-=sign(q.x)*vec2(2.57,2.825);
  float radius=side?.269:.392,depth=side?.17:.146;
  vec3 ray=refract(-view,n,1./1.333);
  vec2 slope=ray.xz/max(.12,-ray.y);
  float rr=radius*radius;
  float a=depth*dot(slope,slope),b=rr+2.*depth*dot(q,slope);
  float c=depth*max(0.,rr-dot(q,q));
  float travel=2.*c/max(.00001,b+sqrt(b*b+4.*a*c));
  vec2 hit=q+slope*travel;
  float r=length(hit),aa=max(.00065,.56*fwidth(r));
  float flute=(side?16.:24.)*atan(hit.y+.000001,hit.x);
  float grooves=cos(flute)*(1.-smoothstep(.012,.041,aa))*smoothstep(.06,.174,r);
  vec3 glaze=vec3(.817,1.13,1.144)*(1.+.17*grooves);
  float seat=side?.038:.104;
  float brass=penLine(r-seat,.006,aa)+penLine(r-.817*radius,.004,aa);
  vec3 liner=mix(glaze,vec3(1.21,.73,.28),min(1.,brass));
  liner*=.39+.61*smoothstep(seat*.61,seat*1.18,r);
  float focus=steps>24?rippleFocus(q,n.xz):1.;
  vec3 body=liner*(light+vec3(.011,.055,.054))*(.63+.37*focus);
  return body*exp(-travel*vec3(3.82,1.21,.95));
}

// Inversion in the larger beads is sharp enough to pick out the bright
// transverse ribs of the elliptical vault and the two immersed lamps.
vec3 beadView(vec3 p,vec2 q,vec3 ray){
  vec2 o=vec2(q.x,p.y-2.16)/vec2(2.93,1.02);
  vec2 d=ray.xy/vec2(2.93,1.02);
  float a=max(.0001,dot(d,d)),b=dot(o,d);
  float disc=b*b-a*(dot(o,o)-1.);
  float t=clamp((sqrt(max(0.,disc))-b)/a,0.,9.);
  float z=abs(q.y+t*ray.z);
  float roof=step(0.,disc)*smoothstep(2.16,2.34,p.y+t*ray.y)*(1.-smoothstep(5.36,5.65,z));
  float rib=penLine(min(abs(z-1.74),abs(z-3.91)),.107,max(.015,.46*fwidth(z)));
  vec2 bottom=q+ray.xz*max(0.,p.y-.413)/max(.06,-ray.y);
  float lamp=length(vec2(bottom.x,abs(bottom.y)-.745));
  float glow=smoothstep(.0,.24,-ray.y)/(1.+49.*lamp*lamp);
  vec3 room=mix(vec3(.019,.086,.079),vec3(.032,.119,.111),roof);
  return room+vec3(.794,.495,.244)*rib*roof+vec3(.252,1.92,1.84)*glow;
}

vec4 orbitCraftGlass(int fx,vec3 p,vec3 n,vec3 view,vec2 coords,vec4 dye,vec3 reflected,vec3 lit){
  float cosine=sat(dot(n,view)),grazing=pow(1.-cosine,5.);
  vec3 ray=reflect(-view,n);
  if(fx==168){
    // The atomizer has a second, opaque fill behind the cut flacon.
    // Tint the longer oblique path but let the label and meniscus show.
    float f=.042+.958*grazing;
    vec3 filterColor=mix(dye.rgb*dye.rgb,dye.rgb,cosine);
    vec3 film=filterColor*(.057+.26*lit)+lit*.44;
    vec3 glass=mix(film,reflected,f);
    return vec4(glass,clamp(dye.a+.67*f+.18*luminance(lit),.13,.96));
  }
  vec2 q=p.xz-fountainCentre;
  vec3 warm=vec3(1.,.585,.245),cool=vec3(.145,.95,.863);
  float f=.02+.98*grazing;
  if(fx==162){
    vec3 bed=lit*vec3(.41,.78,.74);
    if(p.y<.55)bed=submergedDisc(p,n,view,bed);
    else bed=carvedBowl(p,n,view,bed);
    // The lantern on either end of the vault appears as a broken
    // streak across the surface. Keep both directions in view.
    vec3 a=vec3(-q.x,2.72-p.y,-q.y);
    vec3 lamp=normalize(a+vec3(0.,0.,3.654));
    float spec=max(dot(lamp,ray),dot(normalize(a-vec3(0.,0.,3.654)),ray));
    vec3 light=reflected+warm*(8.4*pow(sat(spec),177.));
    return vec4(mix(bed,light,f)+.19*lit,1.);
  }
  if(dot(view,axis)<0.)discard;
  bool bead=coords.y>=2.;
  float flutter=0.;
  if(!bead){
    float phase=coords.y-.96*clockTime;
    flutter=.61*sin(42.*phase+6.28318*coords.x)+.39*sin(66.*phase-9.14*coords.x);
    n=normalize(n+vec3(.043,.106,-.047)*flutter);
    ray=reflect(-view,n);
  }
  // Trace both sides of a floating bead. As the observer moves the
  // copper lantern slides inverted above the deeper turquoise lamp.
  vec3 toward=vec3(-q.x,2.72-p.y,3.654*sign(ray.z)-q.y);
  vec3 pool=vec3(-q.x,.402-p.y,.745*sign(ray.z)-q.y);
  float opal=pow(sat(dot(ray,normalize(toward))),87.);
  float jade=pow(sat(dot(ray,normalize(pool))),38.);
  vec3 inside=vec3(.074,.186,.174);
  if(bead){
    vec3 t=refract(-view,n,1./1.333);
    vec3 outgoing=refract(t,-normalize(n-2.*dot(t,n)*t),1.333);
    vec3 crown=vec3(-q.x,2.72-p.y,3.654*sign(outgoing.z)-q.y);
    inside=beadView(p,q,outgoing);
    inside+=warm*3.24*pow(sat(dot(outgoing,normalize(crown))),47.);
    inside+=cool*.261*sat(-outgoing.y);
  }
  float tip=bead?0.:max(0.,flutter)*smoothstep(.68,1.,coords.y);
  vec3 color=mix(inside,reflected,f)+.53*lit+warm*(opal*4.9+f*.38)+cool*(jade*2.2+tip*.47);
  float alpha=(bead?.51:.26)+.56*f+.47*(jade+opal)+.18*tip;
  return vec4(color,min(.97,alpha));
}
`,r8=`// Two small sources on the otherwise dry upper level. Drops around the
// gardener's watering can break up in the limestone. Condensation follows
// the cold bronze seam where the belvedere floor changes to glass.
float upperMoisture(vec2 p,vec2 dx,vec2 dy,inout vec3 base,inout float rough,inout vec3 shade){
  bool seam=p.y>0.;
  vec2 d=p-(seam?vec2(14.80,3.42):vec2(18.49,-18.91));
  if(dot(d,d)>(seam?.36:.55))return 0.;
  vec4 grain=textureGrad(noiseMap,.98*p,.98*dx,.98*dy);
  vec4 beads=textureGrad(noiseMap,4.7*p,4.7*dx,4.7*dy);
  vec2 q=d+.15*(grain.rg-.5);
  float reach=seam?length(q*vec2(2.16,.94)):length(q*vec2(1.22,.92));
  float edge=1.-smoothstep(.08,seam?.57:.72,reach);
  float water=smoothstep(.57,.71,.44*grain.g+.28*beads.g+.46*edge);
  float wet=edge*(.16+.7*water);
  base*=1.-.31*wet;
  rough=mix(rough,min(rough,.059),wet);
  shade.xz=mix(shade.xz,.035*(beads.rg-.5),wet);
  shade=normalize(shade);
  return wet;
}

// Use the same pressure and shallow-film pages as the rest of the site.
// Reconstruct the outer face of both laminates: the actual glass mesh
// sits below the walking plane by 55–60 mm. Sampling its raw coordinates
// would slide a footprint under its boot at grazing angles.
float orbitTrace(vec3 p,vec3 G,vec3 view,int fx,
                 inout vec3 base,inout float rough,inout vec3 shade){
  if(siteOrigin.x<100.||p.y<-.08||p.y>3.47||abs(G.y)<.96||shade.y<.8)return 0.;
  if(fx==150||fx==164){
    float top=fx==150?0.:3.45;
    p.xz+=(top-p.y)*view.xz/max(.04,view.y);
    p.y=top;
  }
  vec3 dx=dFdx(p),dy=dFdy(p);
  float spill=0.;
  if(abs(p.y-3.45)<.012&&p.x>14.)spill=upperMoisture(p.xz,dx.xz,dy.xz,base,rough,shade);
  // A deeply polished, already wet patch gets a smaller colour change.
  // The meniscus still bends the reflected sun, room and grazing lights.
  float wet=.7*(1.-smoothstep(.065,.17,rough));
  vec2 coat=contactFilm(p+siteOrigin,G.y<0.?-G:G,dx,dy,wet,base,rough,shade);
  if(fx!=150&&fx!=164)return 0.;
  float rim=min(1.,45.*length(shade.xz));
  float water=max(coat.x,.34*spill);
  return water*(.72+.25*rim)*(1.-.37*water);
}

// Air to water and back through a plane-parallel slab. At the centre
// of each lug the two bends cancel. Its rounded edge shears the clouds
// beneath the print. Retain the unbent ray at total internal reflection.
vec3 throughTrace(vec3 ray,vec3 n,float sole){
  if(sole<=0.)return ray;
  vec3 water=refract(ray,n,1./1.333);
  vec3 bent=refract(water,vec3(0.,1.,0.),1.333);
  return dot(bent,bent)>.5?bent:ray;
}

vec3 orbitGlassTrace(vec3 glaze,vec3 inside,float sole){
  // The glass is transparent. Thin wet ridges break up transmission
  // and pick up the ceiling's light without clipping its HDR highlights.
  return mix(glaze,inside*vec3(.87,.95,.98),sole);
}
`,Sf=`#ifndef CURTAIN_FINISH
uniform vec3 orbitEye;
uniform float lift;

// The outer two strips are parted by the wash of air from the sill.
// A narrow wedge below knee height keeps the mustard cloth in sight.
vec3 vinylPosition(vec3 p,float i,float u,vec3 orbitEye,float clockTime,float lift){
  float down=max(0.,2.394-p.y);
  float hang=clamp(down/2.32,0.,1.);
  float slit=(1.-smoothstep(.37,1.11,p.y));
  float open=slit*(i<.5?-.018:.243*max(0.,1.-(i-1.)*.34));
  float phase=.86*clockTime+.64*i-1.9*hang;
  float wave=.011*sin(phase)+.009*cos(1.47*phase+i*.74);
  float twist=.078*sin(.75*phase)+.024*cos(i*2.33);
  if(i<.5)twist+=1.08*slit;
  float centre=2.81+(i-4.5)*.196;
  float halfStrip=.107;
  float side=i<5.?-1.:1.;
  float profile=2.*u-1.;
  float edge=pow(abs(profile),6.);
  float freeZ=centre+open+.54*wave*hang;
  float freeX=p.x+hang*(wave+.013*sin(2.3*hang+phase*.24)+.034*lift*sin(phase*.52));
  // Part near the shoulders and roll the free edges onto their sides
  // at the jamb. Keep each strip on the same side throughout a crossing,
  // including when the player turns, crouches or backs out halfway.
  float dx=orbitEye.x-7.68;
  float dz=orbitEye.z-2.81;
  float brush=(1.-smoothstep(.32,1.29,abs(dx)))*(1.-smoothstep(1.09,1.63,abs(dz)));
  float low=max(.06,min(.72,2.394-orbitEye.y-.13));
  float bend=brush*smoothstep(0.,low,down);
  float shoulder=.285+.135*exp(-3.*pow(abs(p.y-orbitEye.y+.45),2.));
  float room=clamp(.982-side*clamp(dz,-.751,.751)-shoulder,.065,.982);
  float gathered=min(halfStrip,room*.123);
  float column=i<5.?i:9.-i;
  float target=2.81+side*(.982-gathered-.25*column*(room-2.*gathered));
  float angle=mix(twist,side*acos(min(1.,gathered/halfStrip)),bend);
  float shove=-(.125+.022*sin(i))*dx*inversesqrt(.045+dx*dx);
  float drift=(target-freeZ)*bend;
  float tuck=shove*bend+.015*sin(phase*1.4)*bend;
  p.x=freeX+profile*halfStrip*sin(angle)+tuck;
  p.x+=.0038*edge+.002*sin(18.85*u+.7*hang);
  p.z=freeZ+drift+profile*halfStrip*cos(angle);
  p.y+=min(.186,.39*(drift*drift+tuck*tuck)/max(.1,down))+.013*lift*hang;
  return p;
}

void orbitCurtain(inout vec3 p,inout vec3 n,vec3 eye,float now,float rise){
  float i=floor((uv.x+.1)*.5),u=uv.x-2.*i;
  vec3 q=vinylPosition(p,i,u,eye,now,rise);
  vec3 down=vinylPosition(p-vec3(0.,.007,0.),i,u,eye,now,rise)-q;
  vec3 across=vinylPosition(p,i,u+.004,eye,now,rise)-q;
  n=normalize(cross(across,down));
  p=q;
}
#else
// Thin clear PVC becomes milky in the path of the vapour. Broad changes
// in transmission come from the film, small changes from rolled ribs.
vec4 curtainFinish(vec3 p,vec3 n,vec3 v,vec2 coords){
  float i=floor((coords.x+.1)*.5),u=coords.x-2.*i;
  vec2 uv=vec2((i+u)*.214,coords.y*2.32);
  vec4 mist=texture(noiseMap,uv*vec2(.74,.29));
  vec4 run=texture(noiseMap,uv*vec2(3.78,.27));
  float line=.5-.5*cos(6.2831853*(u*9.+.038*mist.g));
  float rib=pow(line,7.)*(1.-smoothstep(.018,.08,fwidth(u)));
  float roll=1.-smoothstep(.006,.027,min(min(u,1.-u),10.8*(1.-coords.y)));
  // Skew the dew lattice away from the ribs so the bright pinpoints
  // never resolve into rows when the lights come up behind them.
  vec2 cell=uv*vec2(67.,54.);
  cell.y+=cell.x*.292;
  vec2 size=vec2(textureSize(noiseMap,0));
  vec4 germ=texelFetch(noiseMap,ivec2(mod(floor(cell)*vec2(127.,317.),size)),0);
  vec2 a=fract(cell)-.22-.56*fract(germ.xy*13.);
  a.y-=a.x*.292;
  float radius=.089+.111*fract(germ.b*7.);
  float bead=(1.-smoothstep(radius*.47,radius,length(a)))*smoothstep(.56,.75,germ.a);
  bead*=1.-smoothstep(.12,.86,max(fwidth(cell.x),fwidth(cell.y)));
  n=normalize(n+sign(n.x)*vec3(0.,.045*(mist.r-.5)+bead*a.y*2.,
    .091*(run.b-.5)+.183*rib+.23*roll+bead*a.x*2.));
  float face=min(1.,abs(dot(n,v))),edge=pow(1.-face,4.);
  vec3 r=reflect(-v,n);
  float sheen=exp(-23.*abs(r.y-.136))*(.12+.88*abs(r.x));
  float light=1.-night;
  float wet=smoothstep(.235,.813,.47*mist.r+.33*run.g+.2*mist.b);
  float fog=.51+.44*wet;
  vec3 blue=mix(vec3(.055,.116,.118),vec3(.342,.472,.475),fog);
  vec3 amber=vec3(.82,.493,.218)*(.63+.31*mist.a);
  float horizon=smoothstep(.48,1.59,p.y+.09*run.a);
  vec3 glow=mix(amber,blue,horizon)*(.69+.29*run.r);
  vec3 radiance=mix(vec3(.009,.034,.041),glow,light);
  radiance+=vec3(.18,.23,.216)*(.085+.4*wet)*smoothstep(1.67,2.42,p.y);
  radiance+=vec3(.5,.42,.307)*light*(rib*.32+roll*.54+sheen*.49);
  radiance+=vec3(.32,.56,.6)*(edge+bead*(.18+1.62*smoothstep(.06,.17,a.y)));
  radiance*=.74+.26*smoothstep(-.4,.4,v.x);
  float alpha=mix(.39,.935,horizon)+.13*(wet-.54)+.1*edge+.088*roll-.17*bead;
  // Small keeper plates clamping each strip to the fanlight rail.
  if(uv.y<.053){
    vec2 d=vec2(abs(u-.5)*.214-.068,uv.y-.028);
    float stud=1.-smoothstep(.005,.007,length(d));
    radiance=(vec3(.128,.074,.026)+vec3(.54,.31,.16)*stud)*(.27+.73*light);
    alpha=.998;
  }
  return vec4(radiance,clamp(alpha,.2,.986));
}
#endif
`,s8=`// These first metres of flight follow the pressure release in the deep
// end. The loose gear spins about its own centre of mass. On the return
// the rigid bodies land first, then the two leaves flutter down.
mat2 looseTurn(float a){
  return mat2(cos(a),sin(a),-sin(a),cos(a));
}
void orbitLoose(int id,inout vec3 p,inout vec3 n,float orbitTime,float impact){
  if(orbitTime<8.)return;
  float i=float(id-40);
  vec3 anchor=id==40?vec3(-5.134,.0485,-16.94):id==41?vec3(5.13,.008,-17.28):
    id==42?vec3(5.157,.0026,-19.271):vec3(5.138,.0026,-21.509);
  float lead=id==40?11.:id==41?14.:8.+i;
  float release=smoothstep(lead,23.+i,orbitTime);
  float t=max(0.,orbitTime-lead);
  float phase=t*(.32+.067*i)+2.7*i;
  float flutter=id>41?.32*sin(phase*4.1):0.;
  float hit=impact-(id==40?-.06:id==41?-.32:id==42?.54:.91);
  float descent=clamp(1.+hit/(id==40?1.43:id==41?1.05:2.34),0.,1.);
  float rise=release*(1.-descent*descent);
  float drift=release*(1.-smoothstep(-3.2,.0,hit));
  float hang=id==40?2.92:id==41?.96:id==42?2.24:3.6;
  float dx=id==40?1.39:id==41?-.73:id==42?-1.78:-1.26;
  float bounce=0.;
  if(hit>0.&&id<42){
    float u=hit/(id==40?.28:.105);
    float v=clamp(u,0.,1.);
    bounce=v*(1.-v)*(id==40?.385:.044);
    v=clamp((u-1.)/.39,0.,1.);
    bounce+=v*(1.-v)*(id==40?.059:.0067);
  }
  float spin=smoothstep(.012,.42,rise);
  float settle=smoothstep(-1.1,0.,hit);
  // Angular drag lets the two heavy objects complete a single turn.
  // By the time they touch down, only a small pitching motion remains.
  float turn=6.2831853*smoothstep(0.,id==41?28.:34.,t);
  mat2 pitch=looseTurn(spin*(.69*sin(phase)+flutter)+bounce*2.4);
  mat2 yaw=looseTurn(spin*.43*cos(phase)+.072*settle-turn);
  mat2 bank=looseTurn(spin*(.91*sin(.62*phase)+.36+flutter));
  p-=anchor;
  p.yz=pitch*p.yz;
  n.yz=pitch*n.yz;
  p.xz=yaw*p.xz;
  n.xz=yaw*n.xz;
  p.xy=bank*p.xy;
  n.xy=bank*n.xy;
  p+=anchor+vec3(drift*(dx+.159*sin(phase)),rise*(hang+.163*cos(phase)+.33*flutter)+bounce,
    drift*(.26*sin(.61*phase)-.41)+.076*settle);
}
`,i8=`uniform sampler2D orbitLine;
#ifdef ACTOR_MOTION
uniform sampler2D priorLine;
#endif
vec3 cordFrame(vec4 q,vec3 p){
  return p+2.*cross(q.xyz,cross(q.xyz,p)+q.w*p);
}
void orbitRope(inout vec3 pos,inout vec3 n,bool previous){
  const float pitch=24.912/176.;
  int i=int(clamp(round((-pos.z-.044)/pitch),0.,176.));
  vec3 pin=vec3(0.,-.13,-.044-float(i)*pitch);
  vec4 q=texelFetch(orbitLine,ivec2(i,1),0);
  vec3 center=texelFetch(orbitLine,ivec2(i,0),0).xyz;
#ifdef ACTOR_MOTION
  if(previous){
    q=texelFetch(priorLine,ivec2(i,1),0);
    center=texelFetch(priorLine,ivec2(i,0),0).xyz;
  }
#endif
  pos=center+cordFrame(q,pos-pin);
  n=cordFrame(q,n);
}
`,c8=`precision highp float;
invariant gl_Position;
in vec3 position;
in vec4 normal,dye,finish;
in vec2 uv;
uniform mat4 projectionMatrix,viewMatrix,modelMatrix;
uniform int actor;
uniform float clockTime,orbitTime,impact;
#ifdef ACTOR_MOTION
uniform float priorClock,priorTime,priorImpact,priorLift;
uniform vec3 priorEye;
out vec3 displacement;
#endif
out vec3 point,axis;
out vec2 st;
out vec4 tint;
out float openness;
flat out vec4 mat;
#include <rope>
#include <loose>
#include <curtain>
#include <instrument>
vec3 pose(vec3 eye,float clockTime,float t,float age,float rise,bool previous,inout vec3 n){
  vec3 p=position;
  if(actor==30)orbitRope(p,n,previous);
  if(actor==46)orbitCurtain(p,n,eye,clockTime,rise);
  if(actor>=50&&actor<=54)orbitInstrument(actor,p,n,clockTime);
  if(actor>=55&&actor<=58)orbitShower(actor,p,n,clockTime,rise);
  if(actor>=60&&actor<=64)orbitTea(actor,p,n,t,rise,age);
  if(actor==71)orbitBathJets(p,n,clockTime,rise,age);
  if(actor>=72&&actor<=74)orbitPersonal(actor,p,n,clockTime,t,rise,age);
  if(actor==75)orbitCabine(p,n,t,rise,age);
  if(actor==76)orbitCap(p,n,t,rise,age);
  if(actor>=40&&actor<=43)orbitLoose(actor,p,n,t,age);
  if(actor>=20&&actor<=22){
    float angle=-6.2831853*clockTime/(actor==20?60.:actor==21?3600.:43200.);
    mat2 hand=mat2(cos(angle),sin(angle),-sin(angle),cos(angle));
    vec2 center=vec2(6.4,5.45);
    p.xy=center+hand*(p.xy-center);
    n.xy=hand*n.xy;
  }
  return p;
}
void main(){
  vec3 n=normal.xyz;
  vec3 p=pose(orbitEye,clockTime,orbitTime,impact,lift,false,n);
#ifdef ACTOR_MOTION
  vec3 priorNormal=normal.xyz;
  displacement=pose(priorEye,priorClock,priorTime,priorImpact,priorLift,true,priorNormal)-p;
#endif
  point=p;
  axis=n;
  openness=normal.w;
  tint=vec4(pow(dye.rgb,vec3(2.2)),dye.a);
  mat=round(finish*255.);
  st=uv;
  gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(p,1.);
}
`,l8=`precision highp float;
precision highp int;
uniform float clockTime,orbitTime,lift,impact,fall,night,poolLevel;
uniform float bounce,clipSide,clipY,floorY;
uniform vec3 sunDir,cameraPosition;
uniform sampler2DShadow orbitSunDepth;
uniform mat4 orbitSunVP,deckVP,glassVP;
uniform sampler2D deckImage,glassImage;
uniform int glassSide,steps;
uniform float glassWeight;
uniform bool floorLive;
uniform vec3 amber[32];
uniform int lampCount;
uniform vec3 siteOrigin;
uniform vec3 visitorLeft,visitorRight;
uniform vec4 visitorKey,visitorAxes,visitorSource;
in vec3 point,axis;
in vec2 st;
in vec4 tint;
in float openness;
flat in vec4 mat;
out vec4 result;
#include <earth>
#include <gi>
#include <caustics>
#include <finishes>
#include <curtain>

// The main view gets boot contact in the depth resolve. In a vertical
// reflection that depth belongs to the silver rather than to the marble.
float mirrorContact(vec3 d,vec2 toe){
  d.xz-=toe*clamp(dot(toe,d.xz),-.043,.136);
  float r2=dot(d.xz,d.xz)+2.6*d.y*d.y;
  return .51*(1.-smoothstep(.0019,.006,r2))+.32*(1.-smoothstep(.002,.026,r2))
    +.17*(1.-smoothstep(.009,.196,r2));
}

float shadow(vec3 p,vec3 n){
  vec3 q=(orbitSunVP*vec4(p+n*.009,1.)).xyz;
  vec2 texel=1./vec2(textureSize(orbitSunDepth,0));
  q.z-=.000029;
  vec2 d=texel*vec2(.79,.39);
  float contact=.25*(textureLod(orbitSunDepth,q+vec3(d,0.),0.)+
    textureLod(orbitSunDepth,q-vec3(d,0.),0.)+
    textureLod(orbitSunDepth,q+vec3(-d.y,d.x,0.),0.)+
    textureLod(orbitSunDepth,q+vec3(d.y,-d.x,0.),0.));
  if(steps<25)return contact;
  // Split the silhouette of a distant bronze rib from a contact at
  // the feet. The apparent solar half-angle is 4.7 milliradians.
  float reach=min((p.x+7.5)/-sunDir.x,(p.z+28.5)/-sunDir.z);
  float radius=.0047*clamp(reach,0.,20.);
  if(radius<.009)return contact;
  vec3 sampleAt=q-vec3(0.,0.,.52/175.75);
  float clear=textureLod(orbitSunDepth,sampleAt,0.);
  float nearby=max(0.,clear-contact);
  if(nearby>.997)return 0.;
  // Transfer the disk onto the receiver plane. At this shallow angle a
  // centimetre in light space can cover a hand's breadth of terrazzo.
  const vec2 span=vec2(44.6,18.4);
  vec2 slope=(orbitSunVP*vec4(n,0.)).xy*span;
  float facing=dot(n,sunDir);
  slope*=sign(facing)/(175.75*max(.056,abs(facing)));
  // Rotate equal-area annuli to keep long, slanted shadows from
  // resolving into parallel copies on the polished deck.
  float theta=6.283185*fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.067111,.005837))));
  vec2 spoke=vec2(cos(theta),sin(theta))*radius/span;
  vec2 axis=span/span.yx;
  float disk=0.;
  for(int i=0;i<12;i++){
    vec2 at=spoke*sqrt((float(i)+.5)/12.);
    disk+=textureLod(orbitSunDepth,sampleAt+vec3(at,dot(slope,at*span)),0.);
    spoke=-.737369*spoke+.67549*vec2(-spoke.y,spoke.x)*axis.yx;
  }
  return mix(contact,(disk/12.)*(1.-nearby),smoothstep(.009,.024,radius));
}

vec3 diffuse,f0,V,N;
float a2,nv;
vec3 fresnel(vec3 f,float c){return f+(1.-f)*pow(1.-sat(c),5.);}
vec3 lampSpecular(vec3 L,float size,float nl){
  vec3 h=normalize(L+V);
  float nh=sat(dot(N,h));
  float g=min(a2+size,1.);
  float d=1.-(1.-g)*nh*nh;
  float vis=nl*sqrt(nv*nv*(1.-g)+g)+nv*sqrt(nl*nl*(1.-g)+g);
  vec3 spec=fresnel(f0,dot(V,h))*(.5*nl*g/max(.0000001,vis*d*d));
  return min(vec3(28.),spec);
}
vec3 brdf(vec3 L,float size){
  float nl=sat(dot(N,L));
  return diffuse*nl+lampSpecular(L,size,nl);
}
// The caster follows a weighted source, e.g. between two cabin opals.
// Keep the opposite lamp's light in the shadow and carry the share
// through the same attenuation and room cutoffs as its visible radiance.
vec3 visitorRay;
vec4 lamp(vec3 toLight,vec3 energy,float area){
  float dist2=max(.001,dot(toLight,toLight));
  vec3 L=toLight*inversesqrt(dist2);
  vec3 c=energy*brdf(L,area/dist2)/(dist2+area);
  return vec4(c,luminance(c)*sat(2.5*dot(L,visitorRay)-1.45));
}
#include <rooms>

// Trace a ceramic glint through the flat observation pane. The far
// wall and the twin fluorescent tubes are in air, so only rays inside
// Snell's window can reach the dry ceiling.
vec3 galleryReturn(vec3 p,vec3 ray,float rough){
  float run=max(.0,5.035-p.x)/ray.x;
  vec2 hit=p.yz+run*ray.yz;
  vec2 corner=max(abs(hit+vec2(1.56,9.5))-vec2(.96,2.86),0.);
  float spread=rough*rough;
  float stop=.015+.45*spread*run;
  float window=1.-smoothstep(.06-stop,.06+stop,length(corner));
  vec2 tangent=ray.yz*1.333;
  float c2=1.-dot(tangent,tangent);
  if(window<=0.||c2<=0.)return vec3(0.);
  float c=sqrt(c2);
  vec2 wall=hit+3.655*tangent/max(.05,c);
  // The extent of the reflection grows with path length and the
  // angular magnification at the pane. Conserve the flux of the tubes.
  float blur=.025+spread*(.62*run+2.26/max(.12,c2));
  float bay=abs(wall.y+9.3-3.*clamp(round((wall.y+9.3)/3.),-5.,1.));
  float tube=(1.-smoothstep(.972-blur,.972+blur,bay))*.032/blur;
  float strip=1.-smoothstep(0.,blur,abs(wall.x+.493));
  float pale=1.-smoothstep(.0,.46+blur,abs(wall.x+.69));
  vec3 tint=vec3(.62,.92,1.)*(.125*pale+3.6*strip*tube);
  float warm=length(vec2(wall.x+.68,max(0.,abs(wall.y+12.26)-.392)));
  tint+=vec3(2.35,1.47,.57)*(.02/blur)*(1.-smoothstep(0.,blur,warm));
  return tint*exp(-run*vec3(.206,.14,.145))*window*smoothstep(.0,.36,c2);
}

// On the small curved eyepieces the bright breaks at the critical
// angle are large enough to read. The water on the far side of the
// pool is much dimmer than a reflection of the silver surface.
vec3 goggleSky(vec3 p,vec3 r){
  if(r.y<.52)return vec3(0.);
  float path=(poolLevel-p.y)/r.y;
  vec2 hit=p.xz+path*r.xz;
  vec2 edge=vec2(5.,12.5)-abs(hit-orbitPoolMid);
  vec2 wave=textureLod(orbitFlux,(hit-orbitPoolMid)/orbitPoolSpan+.5,1.85).rg;
  vec3 n=normalize(vec3(.067*clamp(wave.r-1.,-1.,1.),1.,.043*clamp(wave.g-1.,-1.,1.)));
  float c=dot(n,r);
  float silver=1.-smoothstep(.003,.027,abs(c-.6614));
  vec3 light=vec3(.66,.89,1.)*silver*mix(.52,.065,night);
  if(c>.6615){
    vec3 sky=refract(r,-n,orbitIOR);
    float glass=smoothstep(.06,.35,max(-sky.x,-sky.z));
    vec3 shell=mix(vec3(.25,.21,.134),vec3(.026,.109,.13),night);
    light+=mix(shell,min(vec3(3.5),orbitalEnv(sky)),glass)*smoothstep(.6615,.705,c);
  }
  return light*exp(-path*vec3(.206,.14,.145))*smoothstep(.0,.33,min(edge.x,edge.y));
}

// Fall back to the actual window directions for chrome edges outside
// the planar targets. Local wall intersections keep brass dark indoors.
vec3 roomRay(vec3 p,vec3 ray,float rough){
  if(inSuite(p))return suiteRay(p,ray,rough);
#ifndef ORBIT_SUITE
  // At grazing angles on the bed the first return is always water or
  // tiled wall. The dry cabins start above the silver surface.
  if(p.y<poolLevel&&abs(p.x)<5.056&&abs(p.z+12.5)<12.57){
    float up=smoothstep(-.13,.84,ray.y);
    vec3 pool=mix(vec3(.028,.112,.132),vec3(.003,.035,.046),night);
    vec3 water=pool*(.31+1.24*up)+up*vec3(.026,.057,.052)*(1.-night);
    if(ray.x>.655&&p.y< -1.54&&rough<.47)
      water+=galleryReturn(p,ray,rough)*(1.-smoothstep(-2.42,-1.54,p.y))*(1.-smoothstep(.26,.47,rough));
    return water;
  }
#endif
  vec3 edge=mix(vec3(-7.5,0.,-28.5),vec3(9.25,9.6,5.),step(vec3(0.),ray));
  vec3 times=abs(edge-p)/max(abs(ray),vec3(.0001));
  vec3 hit=p+ray*min(times.x,min(times.y,times.z));
  bool west=hit.x< -7.49;
  if((west||hit.z< -28.49&&hit.x<3.14)&&hit.y>.39&&hit.y<orbitEave-.08){
    float u=west?(hit.z+28.5)*6./33.5:(hit.x+7.5)/5.3;
    float frame=smoothstep(.011,.025+.07*rough,abs(fract(u+.5)-.5));
    return mix(vec3(.06,.033,.013),min(vec3(3.),orbitalEnv(ray)),frame);
  }
  vec3 shell=mix(vec3(.125,.085,.054),vec3(.008,.048,.056),night);
  if(hit.y<.02&&abs(hit.x)<5.&&abs(hit.z+12.5)<12.5)
    shell=mix(vec3(.043,.183,.203),vec3(.009,.056,.067),night);
  if(hit.x>8.89){
    float l=length(vec2(mod(hit.z+.56,3.75)-1.875,hit.y-2.075));
    vec3 wood=vec3(.029,.012,.006)+vec3(.087,.036,.011)/(.011+l*l);
    shell=mix(shell,wood,smoothstep(8.89,9.24,hit.x));
  }
  return shell;
}

vec3 pane(vec3 p,vec2 warp,vec3 fallback){
  vec4 h=glassVP*vec4(p,1.);
  vec2 at=.5+.5*h.xy/h.w;
  float outer=max(abs(at.x-.5),abs(at.y-.5));
  float valid=1.-smoothstep(.488,.5,outer);
  vec3 sampleGlass=textureLod(glassImage,at+warp,1.12).rgb;
  return mix(fallback,sampleGlass,valid*glassWeight);
}

void main(){
  vec3 p=point;
  int id=int(mat.x),fx=int(mat.w);
  // A vent above the old tiled dado opens onto darkness, never into
  // the second plan. Only rays through the two openings can cross.
  if(siteOrigin.x<100.){
    // The two jambs, drops and folded linen are in the passage itself.
    // Mask the backs of the changing-room walls beyond those jambs.
    if(p.x>=12.695){
      if(fx!=145&&min(abs(p.z-3.38),abs(p.z+18.12))>1.)discard;
    }else if(cameraPosition.x>12.785){
      vec2 sill=mix(p.yz,cameraPosition.yz,(12.695-p.x)/(cameraPosition.x-p.x));
      if(sill.x>2.3||min(abs(sill.y-3.38),abs(sill.y+18.12))>.742)discard;
    }
  }
  if((p.y-clipY)*clipSide<0.)discard;
  if((glassSide==-1&&p.x< -7.49)||(glassSide==-2&&p.x>5.008)||(glassSide==-4&&p.x>20.69))discard;
  if((glassSide==-5&&p.x<12.596)||(glassSide==-6&&p.x>12.584))discard;
  if(glassSide==-7&&p.x>20.478)discard;
  if(glassSide==-8&&p.z< -28.49)discard;
  V=normalize(cameraPosition-p);
  vec3 normal=normalize(axis);
  N=dot(V,normal)<0.?-normal:normal;
  vec3 R=reflect(-V,N);
#ifndef ORBIT_GLAZING
  if(id==18){
    float power=tint.a*40.;
    if(fx==101)power*=.19+.81*night;
#ifdef ORBIT_SUITE
    if(fx==153){
      float facing=sat(dot(N,V));
      // A warm central filament, diffused twice by opaline glass. The
      // thicker rolled edges and polar caps read even at high exposure.
      vec4 grain=texture(noiseMap,st*vec2(2.,1.));
      float swirls=.88+.14*grain.a+.1*grain.g;
      float inside=.022+.155*facing*facing+.89*pow(facing,8.);
      float cap=1.-.67*smoothstep(.76,.96,abs(normal.y));
      vec3 milk=mix(vec3(1.,.43,.095),vec3(1.,.714,.346),facing*facing);
      vec3 edge=vec3(.082,.053,.026)*pow(1.-facing,2.);
      result=vec4(milk*power*swirls*inside*cap+edge,1.);
      return;
    }
    if(p.x>12.7&&p.z> -17.42&&p.y>3.45&&power>4.){
      float facing=sat(dot(N,V));
      result=vec4(tint.rgb*power*(.023+.39*facing*facing*facing),1.);
      return;
    }
#endif
    result=vec4(tint.rgb*power,1.);
    return;
  }
#endif
  vec3 base=tint.rgb;
  float rough=mat.y/255.,metal=mat.z/255.;
#ifdef ORBIT_GLAZING
#ifdef ORBIT_SUITE
  if(fx==155||fx==156){result=orbitShowerGlass(fx,p,N,V,st,clockTime,lift,night);return;}
#else
  if(fx==146){result=curtainFinish(p,N,V,st);return;}
#endif
#elif defined(ORBIT_SUITE)
  if(fx==151||fx==152)instrumentPaint(fx,st,base,rough);
  else orbitFinish(p,N,st,mat,tint,base,rough,metal);
  if(p.x>18.88&&abs(p.z+25.)<.92&&p.y<.018&&N.y>.91)showerPan(p,N,rough);
#else
  orbitFinish(p,N,st,mat,tint,base,rough,metal);
#endif
  float sole=orbitTrace(p,normal,V,fx,base,rough,N);
  bool service=p.x>11.16&&p.x<12.61&&p.z>2.675&&p.z<3.06&&p.y<2.22;
  if(service&&id==26){
    // Paint near the latch has been rubbed smooth by wet palms.
    float hand=1.-smoothstep(.076,.31,length((p.xy-vec2(11.35,1.053))*vec2(1.36,.83)));
    rough+=.18-.19*hand;
    base*=vec3(.81,1.07,1.15);
  }
  R=reflect(-V,N);
  nv=clamp(dot(V,N),.002,1.);
  diffuse=base*(1.-metal);
  f0=mix(vec3(.035),base,metal);
  a2=max(.00002,rough*rough*rough*rough);
  float fc=pow(1.-nv,5.);
#ifdef ORBIT_GLAZING
  if(id==19&&fx!=110){
    vec2 uv=abs(N.y)>.5?p.xz:vec2(p.y,abs(N.x)>.5?p.z:p.x);
    vec4 grime=texture(noiseMap,uv*vec2(.121,.41));
    float film=.009+.031*grime.g+.063*pow(grime.r,4.);
#ifdef ORBIT_SUITE
    if(fx==167){
      // A thin silver backing and a second, much weaker front reflection.
      // Keep the projection sharp at the visitor's own reflected face.
      vec4 h=glassVP*vec4(p,1.);
      vec2 pos=.5+.5*h.xy/max(.0001,h.w);
      vec3 inside;
      if(glassSide==7){
        vec2 warp=.00008*(grime.rg-.5);
        vec3 real=textureLod(glassImage,pos+warp,0.).rgb;
        vec3 ghost=textureLod(glassImage,pos-.0009*V.zy,1.12).rgb;
        inside=mix(real,ghost,.041+.09*fc);
      }else inside=silverReturn(p,R,grime);
      float edge=max(abs(p.y-1.4)/1.28,abs(p.z+3.365)/1.22);
      float bloom=smoothstep(.78,.99,edge)*(.073+.43*pow(grime.a,4.));
      vec3 silver=vec3(.878,.916,.908)*inside;
      silver=vanityBreath(p.zy,silver,grime);
      result=vec4(mix(silver,vec3(.084,.055,.034),bloom)+.018*film,1.);
      return;
    }
#endif
    vec3 outside=orbitalSky(throughTrace(-V,N,sole));
    vec3 inside=roomRay(p,R,.23);
    if((glassSide==1&&p.x< -7.49)||(glassSide==4&&p.x>20.69)||
       (glassSide==8&&p.z< -28.49&&p.x>12.68)){
      vec2 bow=.00037*sin(uv*1.36)+.00031*(grime.rg-.5);
      vec3 secondary=pane(p,bow,inside);
      inside=mix(inside,min(vec3(3.7),secondary),.79);
    }
#ifdef ORBIT_SUITE
    if(fx==150){
      result=vec4(bathGlass(p,inside,outside,grime.rgb,sole),1.);
      return;
    }
    if(fx==164){
      if(p.y<3.43&&floorLive){
        vec4 h=deckVP*vec4(p.x,3.45,p.z,1.);
        vec2 at=.5+.5*h.xy/max(.0001,h.w);
        float fit=1.-smoothstep(.456,.498,max(abs(at.x-.5),abs(at.y-.5)));
        inside=mix(inside,textureLod(deckImage,at+.0003*(grime.rg-.5)+.63*N.xz,.42+3.*sole).rgb,fit);
      }
      vec3 trans=vec3(.884,.959,.957)*(1.-.34*fc);
      result=vec4(mix(outside*trans,inside,.035+.84*fc)*(1.-.29*film),1.);
      result.rgb=orbitGlassTrace(result.rgb,inside,sole);
      return;
    }
#endif
    vec3 glaze=mix(outside*vec3(.95,.976,.99),inside,(.026+.75*fc));
    float scatter=exp(-10.*length(-V-sunDir))*(1.-night);
    result=vec4(glaze*(1.-film)+film*(vec3(.036,.047,.06)*(1.-night)+scatter*vec3(4.5,2.8,1.6)),1.);
#ifdef ORBIT_SUITE
    if(p.y>3.8&&p.x>12.69&&p.z< -17.5&&(p.x>20.69||p.z< -28.49))
      result.rgb=gardenDew(result.rgb,p,inside,max(length(dFdx(p)),length(dFdy(p))));
#endif
    return;
  }
#endif
  bool submerged=p.y<poolLevel&&abs(p.x)<5.056&&abs(p.z+12.5)<12.57;
  bool gallery=p.x>5.056&&p.x<12.5&&p.y<-.255;
  bool suite=inSuite(p);
  // Backlit leaves and terry cloth transmit the disc. Every other
  // back face has zero direct return, including its pile highlight.
  bool transmit=id==12||id==23;
  float visibility=0.;
  vec3 key=vec3(0.);
#ifdef ORBIT_SUITE
  // The static western shell covers the full solar disc here, even at
  // the largest receiver bias. Leave the north jamb on the normal PCF
  // path. The probe field still carries the light through both doors.
  bool enclosed=all(lessThanEqual(abs(p-vec3(17.77,1.55,-13.52)),vec3(3.09,1.71,5.44)));
#else
  const bool enclosed=false;
#endif
  if(!enclosed&&sunPower.r>0.&&!gallery&&!submerged&&(transmit||dot(N,sunDir)>0.)){
    visibility=shadow(p,normal);
    if(!suite){
      // The upper promenade shades the woodwork above the sill.
      float booth=smoothstep(7.59,9.2,p.x)*(1.-smoothstep(3.1,3.47,p.y));
#ifdef ORBIT_SUITE
      visibility*=1.-.79*booth;
#else
      visibility*=(1.-.79*booth)*orbitLensVisibility(p);
#endif
    }
    // The two reflecting faces of the glass match the tracer.
    vec3 incident=sunPower*vec3(.851,.883,.873);
    key=brdf(sunDir,.000036)*incident*visibility;
    if(transmit)key+=base*sunPower*visibility*sat(-dot(N,sunDir))*(id==12?.34:.08);
  }
  float ao=clamp(openness,.06,1.)*orbitContact(p,N);
  vec3 irradiance=orbitGI(p,N)*bounce;
  vec3 indirect=irradiance*ao;
#ifdef ORBIT_SUITE
  // Beyond x=12.5 the pool lens and its caustic return are out of range.
  vec3 color=key+diffuse*indirect;
#else
  // Small objects interrupt the moving light on the bed as well as
  // the diffuse return. The fine contact chart resolves the thin strap.
  float bedShadow=submerged&&p.y< -2.797&&N.y>.925?.09+.91*ao:1.;
  vec3 focused;
  vec3 color=key+diffuse*(indirect+bedShadow*orbitCaustics(p,N,focused));
#endif
  float solar=luminance(key);
  vec3 toLamp=visitorSource.xyz-siteOrigin-p;
  visitorRay=toLamp*inversesqrt(max(.001,dot(toLamp,toLamp)));
  vec4 fixture=vec4(0.);
  vec3 reflected;
#if defined(ORBIT_SUITE) && !defined(ORBIT_GLAZING)
  bool bath=steps>24&&enclosed&&suite;
#else
  const bool bath=false;
#endif
#ifndef ORBIT_SUITE
  if(gallery){
    float z=clamp(round((p.z+9.3)/3.),-5.,1.)*3.-9.3;
    vec3 source=vec3(8.69,-.493,z+clamp(p.z-z,-.93,.93));
    fixture=lamp(source-p,vec3(.462,.618,.633),.095);
    fixture+=lamp(vec3(8.57,-.68,-12.26)-p,vec3(.16,.115,.073),.081);
    float shade=galleryContact(p+galleryOffset);
    color*=shade;
    fixture*=shade;
  }else if(submerged){
    solar+=luminance(diffuse*bedShadow*focused);
    vec3 under=vec3(.043,.47,.49)*(.19+.81*night);
    float z=clamp(round(p.z*.2),-4.,-1.)*5.;
    vec3 lampPoint=vec3(sign(p.x)*2.5,-2.73,z);
    fixture=lamp(lampPoint-p,under,.095);
    fixture+=lamp(vec3(-4.91,-1.35,-12.5+clamp(round((p.z+12.5)/7.5),-1.,1.)*7.5)-p,under,.16);
  }else
#endif
  if(suite){
#if defined(ORBIT_SUITE) && !defined(ORBIT_GLAZING)
    if(bath)fixture=hammamLight(p,ao,R,rough,reflected);
    else
#endif
    fixture=practicals(p,ao,R);
  }else{
#ifndef ORBIT_SUITE
    if(night>.42&&(lift>.09||p.y>orbitEave-.35)){
      // In eclipse the bed projectors illuminate the vault and the
      // suspended water redirects a narrow return back onto the deck.
      vec2 lamps=clamp(p.xz,vec2(-2.5,-20.),vec2(2.5,-5.));
      vec3 ray=p.y>orbitEave-.35?vec3(lamps.x,0.,lamps.y)-p:orbitLensCenter-p;
      float cosine=dot(ray,visitorRay)*inversesqrt(max(.001,dot(ray,ray)));
      fixture.a=luminance(diffuse*focused)*sat(2.5*cosine-1.45);
    }
#endif
    for(int i=0;i<lampCount;i++){
      vec3 delta=amber[i]-p;
      float d=dot(delta,delta);
      if(d<24.&&!(p.x>7.6&&p.y>3.45&&amber[i].y<3.)){
        float shade=(1.-smoothstep(9.,24.,d))*(.5+.5*ao);
        // The end caps of the two opal lights shade the laundry jamb.
        if(p.z>1.83&&amber[i].x>10.)shade*=1.-.88*smoothstep(.5,2.11,p.x-10.07);
        fixture+=shade*lamp(delta,vec3(.59,.235,.065),.030);
      }
    }
  }
#ifndef ORBIT_SUITE
  // Cool light falls out of the near transom onto the tiled reveal.
  if(p.z>1.5&&p.x<2.75){
    vec3 cold=vec3(-.085,2.215,5.314)-p;
    float slit=1.-smoothstep(.42,.92,abs(p.x+.09));
    fixture+=lamp(cold,vec3(.096,.316,.31),.17)*slit;
    color+=diffuse*vec3(.064,.218,.191)/(.39+dot(cold,cold));
  }
  if(fx==145){
    // The laundry trolley stands beyond the jamb, under the last cold
    // batten. Only bounced light from the opening reaches the top folds.
    vec3 lampAt=vec3(13.6,2.15,4.14);
    color=.031*color+diffuse*vec3(.004,.007,.008);
    solar*=.031;
    fixture=.031*fixture+lamp(lampAt-p,vec3(.041,.051,.059),.29)
      +lamp(vec3(12.65,.88,3.32)-p,vec3(.145,.069,.023)*(1.-night),.28);
  }
  if(service){
    // Cold spill from the last batten across the old green leaf.
    vec3 lintel=vec3(13.81,2.27,3.41)-p;
    float shade=mix(1.,.48,smoothstep(11.23,12.47,p.x));
    color*=shade;
    solar*=shade;
    fixture=fixture*shade+lamp(lintel,vec3(.076,.128,.155),.13);
  }
#endif
  color+=fixture.rgb;
  if(torchPower>0.){
    vec3 world=p+siteOrigin;
    vec3 d=torchPosition-world,L=normalize(d);
    color+=brdf(L,.006)*directHandLight(world,N,L,length(d));
    color+=diffuse*secondaryHandLight(world,N)*bounce;
  }
  if(!bath)reflected=roomRay(p,R,rough);
#if defined(ORBIT_SUITE) && !defined(ORBIT_GLAZING)
  // As the reflection broadens it sees the same hemisphere as the
  // diffuse gather. Reuse its incident colour in place of the box
  // approximation. Direct glints and live planar images stay separate.
  if(steps>24&&orbitBaked){
    float spread=smoothstep(.15,.64,rough)*(.22+.68*nv);
    reflected=mix(reflected,irradiance,spread);
  }
#endif
  if(floorLive&&abs(p.y-floorY)<.008&&N.y>.86){
    vec4 h=deckVP*vec4(p,1.);
    vec2 at=.5+.5*h.xy/h.w;
    vec2 warp=N.xz*.18;
    float weight=1.-smoothstep(.43,.499,max(abs(at.x-.5),abs(at.y-.5)));
    vec3 panorama=textureLod(deckImage,at+warp,clamp(rough*9.-.64,0.,5.)).rgb;
    reflected=mix(reflected,panorama,weight);
  }
  vec3 response=fresnel(f0,nv)*(1.-rough*.87)*(.32+.68*ao);
#ifndef ORBIT_SUITE
#ifndef ORBIT_GLAZING
  if(fx==126)color=orbitFloat(p,N,V,base,tint.rgb,rough,reflected,color);
#endif
  // Sunlight passing through the thin amber rims of the goggles.
  // The hard coat reflects a wider patch of the wrinkled free surface.
  if(fx>=142&&fx<=144){
    vec3 beam=-refract(-sunDir,vec3(0.,1.,0.),1./1.333);
    vec2 entry=p.xz+beam.xz*((poolLevel-p.y)/beam.y);
    float focus=textureLod(orbitFlux,(entry-orbitPoolMid)/orbitPoolSpan+.5,.85).r;
    vec3 source=vec3(.013,.012,.006)+sunPower*vec3(.112,.121,.078)*(.46+.46*min(3.,focus));
    float cosine=sat(dot(R,beam));
    float glint=pow(cosine,156.)+3.56*pow(cosine,1350.);
    vec3 lampDir=normalize(vec3(2.5,-2.73,-5.)-p);
    vec3 halo=vec3(.063,.52,.57)*pow(sat(dot(lampDir,R)),87.)*(.19+.81*night);
    vec3 returned=goggleSky(p,R)+halo;
    if(fx==142){
      // Approximate the yellow dye's fluorescence under the cyan lamps.
      // Redistribute near-constant luminance, leaving the pale seal cool.
      float absorbed=max(0.,color.g-.52*color.r)*night*smoothstep(.21,.88,tint.r-tint.b);
      color+=vec3(.81,-.24,0.)*absorbed;
      float edge=pow(1.-nv,3.);
      float path=.014+.104*abs(dot(N,beam))+.33*edge;
      float polished=1.-smoothstep(.115,.30,rough);
      color*=.69+.31*nv;
      color+=source*(tint.rgb*path*(.23+.77*ao)+mix(.47,3.4,polished)*glint);
      color+=returned*(.13+.62*edge)*polished;
    }else{
      float edge=pow(1.-nv,2.);
      float bubble=fx==144?1.:0.;
      vec3 flare=source*(.008+.32*edge+6.*glint+.27*bubble);
      float alpha=.27+.40*edge+.21*bubble;
      result=vec4(.081*color+.22*reflected+(.48+.96*edge+.91*bubble)*returned+flare,alpha);
      return;
    }
  }
#else
  if(fx==162||fx==163||fx==168){
    result=orbitCraftGlass(fx,p,N,V,st,tint,reflected,color);
    return;
  }
#endif
#ifdef ORBIT_GLAZING
  if(id==19||id==20||id==21){
    float alpha=clamp(tint.a*.36+.56*fc,.059,.86);
#ifdef ORBIT_SUITE
    if(fx==171){
      // An inverting astronomical eyepiece. From the exit pupil an
      // eightfold magnified field opens up beyond the coated glass.
      vec3 axis=vec3(-.36981013,-.4168708,.8303368);
      float aligned=smoothstep(.887,.974,dot(-V,axis));
      vec3 pupil=(p-vec3(18.6865726,4.9205859,-.1283492))/.033;
      float aperture=aligned*(1.-smoothstep(.79,.978,length(pupil)));
      vec3 image=eyepieceHorizon(pupil,axis,V);
      vec3 coating=vec3(.087,.23,.19)*(.21+fc)*reflected;
      result=vec4(mix(.047*color,image*.904,aperture)+coating,1.);
      return;
    }
    if(fx==157){
      if(dot(V,normal)<0.)discard;
      result=orbitCoffee(N,V,sunDir,night,reflected,color);
      return;
    }
#else
    if(fx==154){
      vec3 film=texture(noiseMap,p.zy*vec2(.39,.17)).rgb;
      vec3 room=reflected;
      if(glassSide==5||glassSide==6)
        room=pane(p,.0005*(film.rg-.5)+.00025*cos(p.yz*3.4),room);
      float dirt=.083*pow(film.b,4.)+.015*film.g;
      result=vec4(.92*room+vec3(.061,.073,.084)*dirt,.049+.57*fc+dirt);
      return;
    }
    if(fx==110){
      alpha=.079+.42*fc;
      if(glassSide==2&&id==19){
        vec3 echo=pane(p,.00084*N.yz,reflected);
        reflected=mix(vec3(.016,.1,.14),echo,vec3(.154,.54,.61));
      }
    }
    if(fx==112){
      // Invert the batten and the sunlit opening through the back of the
      // suspended bead. Its tiny silhouette holds both warm and cool glints.
      if(dot(V,normal)<0.)discard;
      vec3 Q=refract(-V,N,1./1.333);
      vec3 exitN=normalize(N-2.*dot(Q,N)*Q);
      vec3 ray=refract(Q,-exitN,1.333);
      float glow=smoothstep(.57,.99,dot(ray,normalize(vec3(-1.,.19,-.21))));
      vec3 through=vec3(.012,.021,.026)+vec3(.54,.227,.068)*glow;
      if(glassSide==3){
        vec3 farSide=p+.016*(exitN-N);
        vec4 q=glassVP*vec4(farSide+.58*ray,1.);
        vec2 at=.5+.5*q.xy/max(.005,q.w);
        float ok=1.-smoothstep(.403,.495,max(abs(at.x-.5),abs(at.y-.5)));
        through=mix(through,textureLod(glassImage,at,0.).rgb,ok);
      }
      float filament=pow(sat(dot(R,normalize(vec3(.02,1.,.17)))),53.);
      float sun=pow(sat(dot(R,normalize(vec3(-1.,.31,-.37)))),98.);
      float edge=pow(1.-nv,2.6);
      vec3 rim=mix(vec3(.134,.294,.41),vec3(1.21,.65,.184),smoothstep(-.6,.09,-R.x));
      vec3 shine=rim*(.009+.38*edge)+vec3(4.4,5.9,6.3)*filament+vec3(16.,9.45,4.32)*sun*(1.-night);
      result=vec4(through*(.92-.76*fc)+shine+reflected*(.017+.19*fc)+color*.011,.97);
      return;
    }
#endif
    if(id==21){color+=vec3(.42,.006,.002);alpha=.77;}
    result=vec4(max(color+reflected*(.3+fc),vec3(0.)),alpha);
#ifdef ORBIT_SUITE
    if(id==20&&abs(p.z+26.)<.006&&p.x>19.03&&p.y>1.17&&p.y<2.154)
      result=showerMist(p.xy,result);
#endif
    return;
  }
#endif
  color+=reflected*response;
  if(glassSide==-7&&visitorKey.x>0.&&p.y<.042&&N.y>.78){
    vec3 q=p+siteOrigin;
    color*=1.-.86*max(mirrorContact(q-visitorLeft,visitorAxes.xy),
      mirrorContact(q-visitorRight,visitorAxes.zw));
  }
#ifndef ORBIT_GLAZING
  if(id==6||id==23||id==29||fx==165)color+=orbitPile(id,fx,base,nv,N,V,indirect,visibility);
#endif
  float direct=mix(solar,fixture.a,visitorSource.w);
  if(id==31){color*=.11;direct*=.11;}
  result=vec4(max(color,vec3(0.)),1.+sat(direct/max(.01,luminance(color))));
}
`,f8=`// One array split by room. The opal fittings share coordinates, radius
// and colour with the diffuse tracer. Only test the local bank of lamps.
uniform vec4 localLamps[ROOM_LIGHTS],localRadiance[ROOM_LIGHTS];

bool inSuite(vec3 p){
  return p.x>12.59&&(p.y>3.335||p.z< -19.52||p.z<1.36&&(p.x>14.74||p.z> -8.06));
}

// Project the opal bulb onto the plane of the intervening globe. The
// illuminated area falls off over the penumbra. When the little moon
// crosses the Earth, a bright ring can still clear its silhouette.
float discShadow(vec3 light,vec3 centre,float radius){
  vec3 toBody=light+centre;
  float t=dot(light,toBody)/max(.0001,dot(light,light));
  if(t<=0.||t>=1.||dot(toBody,toBody)<1.02*radius*radius)return 0.;
  float d=length(toBody-t*light);
  float r=max(.0005,.167*t);
  return (1.-smoothstep(abs(radius-r),radius+r,d))*min(1.,radius*radius/(r*r));
}

#ifdef ORBIT_SUITE
// Half-length and radius of the actual opal sleeves. Only the four
// shower lights run horizontally, along the back of their stalls.
vec2 opalSleeve(int i){
  if(i>=4&&i<8)return vec2(.416,.053);
  if(i==17||i==18||i==21||i==22)return vec2(.169,.066);
  if(i==27||i==28)return vec2(.6285,.092);
  if(i==29||i==30)return vec2(.2855,.097);
  if(i>=33&&i<38)return vec2(.243,.089);
  return vec2(0.);
}

vec4 opalLight(vec3 d,vec3 energy,vec3 axis,vec2 sleeve,vec3 ray){
  // Clip the line to the receiver's tangent plane. The sum of the
  // endpoint directions integrates cosine / distance² in closed form.
  // Including the glass radius keeps that integral finite at the cage.
  float h=sleeve.x,r2=sleeve.y*sleeve.y;
  float along=dot(N,axis),facing=dot(N,d);
  if(facing<=-h*abs(along))return vec4(0.);
  float span=.5*(h+clamp(facing/max(.00001,abs(along)),-h,h));
  vec3 middle=d+axis*(sign(along)*(h-span));
  vec3 a=middle-span*axis,b=middle+span*axis;
  float da=sqrt(dot(a,a)+r2),db=sqrt(dot(b,b)+r2);
  vec3 moment=a/da+b/db;
  float flux=max(0.,dot(N,moment))/(da*db+dot(a,b)+r2);

  // A moving reflection picks out a different part of the tube.
  // Spread the same specular energy along its projected length.
  float tilt=dot(ray,axis),side=max(.00001,1.-tilt*tilt);
  float offset=(dot(ray,middle)*tilt-dot(middle,axis))/side;
  vec3 target=middle+axis*clamp(offset,-span,span);
  float d2=max(.0001,dot(target,target));
  vec3 L=target*inversesqrt(d2);
  float width2=r2+a2*d2;
  float share=sqrt(width2/(width2+side*span*span));
  vec3 spec=lampSpecular(L,r2/d2,sat(dot(N,L)))*(share/(d2+r2));
  vec3 c=energy*(span/h)*(diffuse*flux+spec);
  float caster=dot(moment,visitorRay)*inversesqrt(max(.00001,dot(moment,moment)));
  return vec4(c,luminance(c)*sat(2.5*caster-1.45));
}

float fountainBeam(vec3 d,vec2 bulb,float dist2){
  // The brass lip is 90 mm above the submerged source. Project to
  // its octagonal opening, with a penumbra the width of the diffuser.
  float height=-d.y;
  vec2 hit=abs(bulb-d.xz*(.09/max(.09,height)));
  float edge=max(max(hit.x,hit.y),.70710678*(hit.x+hit.y));
  float visible=1.-smoothstep(.941,1.067,edge);
  if(height>.554){
    // The upper dish interrupts each beam at a different angle.
    float t=.554/height;
    float width=.021+.063*(1.-t);
    visible*=smoothstep(.427-width,.427+width,length(bulb-t*d.xz));
  }
  // A horizontal diffuser sends more energy up to the tiled vault.
  // Twice cosine has unit mean over the upper hemisphere. Preserve
  // the near field inside the bath where the liner sees the diffuser.
  float cosine=height*inversesqrt(max(.001,dist2));
  return visible*mix(1.,2.*cosine,smoothstep(.04,.25,height));
}
#endif

vec3 opalReturn(vec3 delta,vec3 ray,float rough,float radius,vec3 intensity,float strength){
  float t=max(dot(ray,delta),0.);
  float size=radius+rough*rough*t;
  vec3 miss=delta-ray*t;
  float distance2=dot(miss,miss);
  if(distance2>1.7*size*size)return vec3(0.);
  float w=sqrt(distance2)/size;
  return intensity*(strength*(1.-smoothstep(.25,1.3,w))/(1.+t*rough));
}

#if defined(ORBIT_SUITE) && !defined(ORBIT_GLAZING)
// Each side has two vertical opals, a pendant and a submerged lens.
// The opals already include their long glints. Resolve the other four
// glints during the direct solve, before any range or normal rejection.
vec4 hammamLight(vec3 p,float ao,vec3 ray,float rough,out vec3 reflected){
  vec4 light=vec4(0.);
  reflected=vec3(.012,.049,.051);
  float shade=.32+.68*ao;
  const vec2 sleeve=vec2(.169,.066);
  for(int bank=17;bank<=21;bank+=4){
    for(int i=bank;i<bank+2;i++){
      vec3 delta=localLamps[i].xyz-p;
      vec4 energy=localRadiance[i];
      float d=dot(delta,delta),radius=energy.w*energy.w;
      if(d<radius){
        float exposure=(1.-smoothstep(.41*radius,radius,d))*shade;
        light+=exposure*opalLight(delta,energy.rgb,vec3(0.,1.,0.),sleeve,ray);
      }
    }
    for(int i=bank+2;i<bank+4;i++){
      vec4 source=localLamps[i],energy=localRadiance[i];
      vec3 delta=source.xyz-p;
      if(rough<.5)reflected+=opalReturn(delta,ray,rough,source.w,energy.rgb,2.8);
      float d=dot(delta,delta),radius=energy.w*energy.w;
      if(d>=radius||dot(N,delta)<=0.)continue;
      float exposure=(1.-smoothstep(.41*radius,radius,d))*shade;
      if(i==bank+3)exposure*=fountainBeam(delta,source.xz-fountainCentre,d);
      if(exposure>0.)light+=exposure*lamp(delta,energy.rgb,source.w*source.w);
    }
  }
  return light;
}
#endif

vec4 practicals(vec3 p,float ao,vec3 ray){
  bool lower=p.y<3.335,garden=p.z< -17.41;
  int first=lower?(p.z< -19.52?0:p.z< -8.06?17:25):(garden?8:p.z< -8.41?12:33);
  int last=first==8?12:first==12?17:first==33?ROOM_LIGHTS:first+8;
  vec4 light=vec4(0.);
  for(int i=first;i<last;i++){
    vec4 source=localLamps[i],energy=localRadiance[i];
    vec3 delta=source.xyz-p;
    if(i>=4&&i<8)delta.z-=clamp(delta.z,-.325,.325);
    float d=dot(delta,delta),radius=energy.w*energy.w;
    if(d>=radius)continue;
    float exposure=(1.-smoothstep(.41*radius,radius,d))*(.32+.68*ao);
    if(i>=4&&i<8&&p.x>18.85&&abs(delta.z)>.7)exposure*=.09;
    // The bronze lip blocks direct rays from a submerged fitting.
    // Mist, wet tesserae and the vault still catch the transmitted fan.
    if(i==20||i==24){
#ifdef ORBIT_SUITE
      if(steps>24)exposure*=fountainBeam(delta,source.xz-fountainCentre,d);
      else
#endif
      {
        float r=length(p.xz-fountainCentre);
        float opening=1.-smoothstep(.61,.93,r/max(.3,(p.y-.402)*4.));
        exposure*=mix(.032,1.,max(opening,1.-smoothstep(.98,1.18,r)));
      }
    }
    if(first==25){
      // The shallow canopy of the vanity throws a warm cut-off against
      // the overhead cupboard. The nearby wall shades its brass edging.
      if(i==27||i==28)exposure*=.23+.77*smoothstep(-.1,.34,delta.x);
      if(i<27)exposure*=.19+.81*smoothstep(.024,.38,delta.y);
    }
    if(i==16){
      // The front of the walnut instrument case interrupts the beam
      // from the opal sun long before it reaches the floor.
      float r=length(delta.xz);
      float h=1.55-delta.y*min(1.,1.014/max(.001,r));
      exposure*=.018+.982*smoothstep(.91,1.125,h);
      float angle=.05235987756*clockTime;
      vec3 earth=vec3(-sin(angle),0.,cos(angle))*.675;
      vec3 moon=earth+vec3(-.234*sin(6.*angle),.033,.234*cos(6.*angle));
      exposure*=(1.-discShadow(delta,earth,.144))*(1.-discShadow(delta,moon,.048));
    }
#ifdef ORBIT_SUITE
    if(steps>24){
      vec2 sleeve=opalSleeve(i);
      if(sleeve.x>0.){
        vec3 axis=i<8?vec3(0.,0.,1.):vec3(0.,1.,0.);
        light+=exposure*opalLight(source.xyz-p,energy.rgb,axis,sleeve,ray);
        continue;
      }
    }
#endif
    light+=exposure*lamp(delta,energy.rgb,source.w*source.w);
  }
  return light;
}

// Box projection gives metalwork a local environment even outside a
// planar reflection. Match the pressure windows to their physical cuts.
vec3 suiteRay(vec3 p,vec3 ray,float rough){
  bool lower=p.y<3.335,garden=p.z< -17.41;
  vec3 base=vec3(12.68,lower?0.:3.45,lower||garden?-28.5:-17.32);
  vec3 top=vec3(20.7,lower?3.23:garden?8.37:7.74,lower?-19.6:garden?-17.5:-8.5);
  bool steam=lower&&p.z>=-19.52&&p.z< -8.06;
  bool cabin=lower&&p.z>=-8.06;
  bool sky=!lower&&p.z>=-8.41;
  if(steam){base.xz=vec2(14.84,-19.44);top.z=-8.14;}
  if(cabin){base.z=-7.98;top.z=1.25;}
  if(sky){base.z=-8.31;top.yz=vec2(10.54,4.75);}
  vec3 wall=mix(base,top,step(vec3(0.),ray));
  vec3 t=abs(wall-p)/max(abs(ray),vec3(.00001));
  vec3 q=p+min(t.x,min(t.y,t.z))*ray;
  vec3 glow=vec3(0.);
  float frame=1.;
  bool outside;
  if(steam||cabin||sky){
    int first=steam?17:cabin?25:33;
    vec3 bounce=steam?vec3(.012,.049,.051):cabin?vec3(.073,.032,.016):vec3(.012,.019,.032);
    if(sky){
      bool pane=q.y>7.73||(q.z>4.74||q.x>20.69)&&q.y>3.56||
        (q.y<3.46&&q.z>1.75&&q.x>14.8);
      if(pane){
        float bay=abs(fract((q.z+8.236)/3.+.5)-.5);
        float rib=smoothstep(.009,.021+.08*rough,bay);
        bounce=mix(bounce,min(vec3(8.),orbitalEnv(ray)),rib);
      }
    }
    if(rough<.5)for(int i=first;i<first+8;i++){
#if defined(ORBIT_SUITE) && !defined(ORBIT_GLAZING)
      // These lights already contribute an integrated highlight.
      if(steps>24&&opalSleeve(i).x>0.)continue;
#endif
      vec4 source=localLamps[i];
      glow+=opalReturn(source.xyz-p,ray,rough,source.w,localRadiance[i].rgb,sky?.42:2.8);
    }
    return bounce+glow;
  }else if(lower){
    outside=(q.y<.012&&distance(q.xz,vec2(16.19,-24.04))<1.725)||
      (q.z< -28.47&&q.y>2.15&&q.y<2.89&&q.x>13.04&&q.x<18.52);
    vec2 offset=abs(q.xz-vec2(16.19,-24.04))-vec2(1.8,2.66);
    float d=length(vec3(offset,q.y-3.23));
    glow=vec3(2.6,1.56,.91)*(1.-smoothstep(.115,.32+rough,d));
  }else if(garden){
    outside=(q.z< -28.47||q.x>20.68)&&q.y>3.88&&q.y<7.43;
    float strip=q.z< -28.47?(q.x-12.68)*3./8.02:(q.z+28.5)*4./11.;
    frame=smoothstep(.025,.043+rough*.11,abs(fract(strip+.5)-.5));
    float limit=q.z< -28.47?3.:4.;
    float opening=min(min(q.y-3.88,7.43-q.y),2.7*min(strip,limit-strip));
    frame*=smoothstep(.045,.19+1.62*rough,opening);
    frame=mix(frame,0.,.43*rough);
  }else{
    outside=q.y>7.725&&distance(q.xz,vec2(16.93,-13.))<1.946;
    vec3 d=vec3(16.93,5.,-13.)-p;
    float s=max(0.,dot(ray,d));
    glow=vec3(3.4,2.15,.82)*(1.-smoothstep(.13,.183+rough*s*.47,length(d-s*ray)));
  }
  vec3 trim=lower?vec3(.112,.133,.126):garden?vec3(.112,.074,.035):vec3(.053,.022,.008);
  vec3 room=trim*(.54+.46*smoothstep(base.y,top.y,q.y))*(1.-.395*night);
  return glow+(outside?mix(room,min(vec3(5.),orbitalEnv(ray)),frame):room);
}

#if defined(ORBIT_SUITE) && defined(ORBIT_GLAZING)
uniform bool vanityPress;

// A finger has passed through the film on the fluted partition. The
// stops are almost gone. Their order is legible on the paper print.
vec4 showerMist(vec2 xy,vec4 pane){
  vec2 q=xy-vec2(19.81,1.577);
  vec2 grain=texture(noiseMap,xy*vec2(.73,.41)).rg;
  float fog=(1.-smoothstep(.2,.62,length(q*vec2(.78,1.42))+.091*(grain.r-.5)));
  q.y-=.081*sin(7.*q.x)+.046*cos(14.5*q.x)+.019*(grain.g-.5);
  float stops=length(vec2(q.x-.213*clamp(round(q.x/.213),-2.,2.),q.y));
  float trace=min(max(abs(q.y)-.008,abs(q.x)-.425),stops-.022);
  float wiped=1.-smoothstep(-.003,.009+fwidth(trace),trace);
  vec4 mist=vec4(vec3(.156,.191,.184)*(.72+.5*grain.g),.64);
  return mix(pane,mist,fog*(.58+.31*grain.r)*(1.-.86*wiped));
}

// Condensation sits on the silvered pane, to one side of the visitor.
// Only the pressure on the shutter can clear it. There is no clock here.
vec3 vanityBreath(vec2 zy,vec3 silver,vec4 grain){
  vec2 q=zy-vec2(-3.048,1.565);
  vec2 dew=texture(noiseMap,q*vec2(.96,.54)).rg;
  float radius=length(q*vec2(1.13,.91))+.11*(dew.y-.5)+.086*(grain.a-.5);
  float fog=(1.-smoothstep(.15,.472,radius))*(.36+.19*dew.x+.08*grain.r);
  vec3 mist=vec3(.195,.229,.226)*(.72+.48*dew.x)+.31*silver;
  if(vanityPress){
    q+=.006*(dew-.5);
    float nick=.017-abs(q.y+.022)-.71*max(0.,q.x+.145);
    float crescent=max(length(q)-.147,.151-length(q-vec2(.048,.003)));
    float rim=max(nick,crescent);
    float aa=max(.0014,fwidth(rim));
    float wet=1.-smoothstep(-aa,aa,rim);
    float glint=1.-smoothstep(.0012,.0038+aa,abs(rim));
    mist=mix(mist,.83*silver,wet)+glint*vec3(.37,.204,.062);
  }
  return mix(silver,mist,fog);
}

// Track the nearest point of the real limb through daylight and eclipse.
// The observer can move the coast behind the two fixed pencil ticks.
vec3 eyepieceHorizon(vec3 pupil,vec3 axis,vec3 eye){
  vec3 right=vec3(-.9135,0.,-.4068),up=vec3(-.1696,.909,.3808);
  vec2 q=vec2(dot(pupil,right),dot(pupil,up));
  vec3 pole=earthAxis();
  vec3 bearing=normalize(axis-pole*dot(axis,pole));
  vec3 horizon=limbCos*pole+sqrt(1.-limbCos*limbCos)*bearing;
  vec3 along=cross(pole,bearing),above=cross(along,horizon);
  vec2 field=q-vec2(0.,.037)+.09*vec2(dot(eye,right),dot(eye,up));
  vec3 image=orbitalSky(normalize(horizon+.125*(field.x*along+field.y*above)));
  q.y+=.052*q.x*q.x-.037;
  float stroke=max(abs(q.x)-.469,abs(q.y)-.012);
  float across=q.x-.157-.21*q.y;
  float ticks=max(abs(q.y)-.073,abs(abs(across)-.028)-.009);
  float d=min(stroke,ticks),aa=max(.002,fwidth(d));
  float wax=1.-smoothstep(-aa,.015+aa,d);
  float blue=1.-smoothstep(-aa,aa,d);
  return mix(mix(image,vec3(.62,.75,.73),.46*wax),vec3(.011,.047,.128),.86*blue);
}
#endif

// Without planar reflections, give the tarnished silver a broad,
// satin return from the ivory floor, walnut presses and opal pendants.
// No extra view or texture allocation on the lowest tier.
vec3 silverReturn(vec3 p,vec3 ray,vec4 grain){
  vec3 wall=mix(vec3(12.68,0.,-7.98),vec3(20.7,3.23,1.25),step(vec3(0.),ray));
  vec3 t=abs(wall-p)/max(abs(ray),vec3(.0001));
  vec3 q=p+ray*min(t.x,min(t.y,t.z));
  float y=q.y+.19*(grain.g-.5);
  float panel=.5+.5*cos(q.z*4.77+.8*grain.b);
  vec3 wood=mix(vec3(.023,.018,.016),vec3(.124,.061,.033),panel);
  float opening=(1.-smoothstep(.14,1.38,abs(q.z+1.39)))*(1.-smoothstep(2.14,2.81,y));
  vec3 room=mix(wood,vec3(.031,.112,.12)*(1.2-.76*night),opening);
  room=mix(room,vec3(.249,.188,.116),smoothstep(2.27,3.38,y));
  room=mix(room,vec3(.417,.307,.226),1.-smoothstep(-.47,.58,y));
  float rug=1.-smoothstep(.59,1.61,distance(q.xz,vec2(16.085,-3.365)));
  room=mix(room,vec3(.164,.023,.018),rug*(1.-smoothstep(.09,.71,y)));
  vec3 toLamp=normalize(vec3(16.085,2.823,-3.365)-p);
  vec3 lobe=(ray-toLamp)*vec3(1.,1.71,.84);
  float d=dot(lobe,lobe);
  room+=vec3(.904,.62,.35)*exp(-6.8*d)+vec3(.23,.125,.046)*exp(-1.61*d);
  return (.86+.2*grain.g)*mix(room,vec3(.095,.122,.136),.29);
}

void instrumentPaint(int fx,vec2 st,inout vec3 base,inout float rough){
  // A printed globe under clear enamel. The graticule is engraved
  // into the map, independent of the raised brass equator and tropics.
  vec4 m=texture(earthMap,st+vec2(.176,.317));
  if(fx==151){
    float land=smoothstep(.492,.504,m.b);
    vec3 coast=mix(vec3(.008,.043,.143),vec3(.024,.266,.502),smoothstep(.2,.495,m.b));
    base=mix(coast,mix(vec3(.562,.384,.172),vec3(.095,.297,.156),m.r),land);
    float ink=1.-smoothstep(.002,.011+fwidth(m.b),abs(m.b-.498));
    base*=1.-.56*ink;
    vec2 grid=st*vec2(24.,12.),aa=max(vec2(.001),fwidth(grid));
    vec2 line=1.-smoothstep(vec2(.003),aa+.008,abs(fract(grid+.5)-.5));
    line*=min(vec2(1.),.049/aa);
    base=mix(base,vec3(.86,.603,.288),max(line.x,line.y)*.53);
    base=mix(base,vec3(.896,.877,.731),.42*smoothstep(.4,.91,m.g));
    rough=.158+.037*m.g+.027*ink;
  }else{
    base=vec3(.84,.69,.465)*(.66+.3*m.r+.14*m.b);
    rough=.28+.26*m.g;
  }
}

// The floor mirror is rendered at the height of the walking surface.
// Intersect the near face there, then return to it after refracting
// through the 60 mm laminate and reflecting from its lower face.
vec3 bathReturn(vec2 q,vec2 ripple,float blur,vec3 fallback){
  vec4 h=deckVP*vec4(q.x,0.,q.y,1.);
  vec2 at=.5+.5*h.xy/max(.0001,h.w);
  float fit=1.-smoothstep(.457,.499,max(abs(at.x-.5),abs(at.y-.5)));
  vec3 reflected=textureLod(deckImage,at+ripple,blur).rgb;
  return mix(fallback,min(vec3(4.2),reflected),fit);
}

vec3 bathGlass(vec3 p,vec3 inside,vec3 outside,vec3 film,float sole){
  vec2 top=p.xz-p.y*V.xz/max(.04,V.y);
  vec3 ray=refract(-V,vec3(0.,1.,0.),1./1.51);
  float lengthInGlass=.06/max(.73,-ray.y);
  vec2 shift=ray.xz*lengthInGlass;
  vec2 centre=vec2(16.19,-24.04);
  float lip=1.697-distance(p.xz,centre);
  float rim=1.-smoothstep(.001,.12,lip);
  float lead=1.-smoothstep(1.68,1.702,distance(top+shift,centre));
  vec3 trans=exp(-lengthInGlass*vec3(.93,.212,.342));
  float f=.032+.968*pow(1.-sat(V.y),5.);
  float ghost=f*(1.-f)*(1.-f)*.23;
  float deposit=rim*(.012+.148*film.b*film.b)+.007*film.g;
  vec3 front=inside,back=inside;
  if(floorLive){
    vec2 bow=.0005*(film.rg-.5);
    front=bathReturn(top,bow+.63*N.xz,.45+.77*rim+3.*sole,inside);
    back=bathReturn(top+2.*shift,bow*2.,1.94+.53*rim,inside);
  }
  vec3 clear=mix(vec3(.006,.013,.012),trans*outside,lead);
  vec3 glazed=front*f+back*trans*trans*ghost+clear*(1.-f-ghost);
  return orbitGlassTrace(mix(glazed,vec3(.093,.116,.138),deposit),front,sole);
}

// On the cold pane over the palms, a bead climbs along the old wet
// track, collects two smaller beads and returns to the sill just before
// impact. Use the hall clock only for the little vibration of the drop.
float rivulet(float y,float side){
  return side*(.142*y+.0039*sin(34.*y)+.0024*sin(66.*y));
}
vec3 gardenDew(vec3 clear,vec3 p,vec3 inside,float pixel){
  bool east=p.x>20.69;
  float side=east?-1.:1.;
  vec2 q=east?vec2(p.z+21.66,p.y-4.82):vec2(p.x-17.018,p.y-4.742);
  vec3 face=east?vec3(-1.,0.,0.):vec3(0.,0.,1.);
  if(dot(V,face)<.07||pixel>.012||abs(q.x)>.72||q.y>.83)return clear;
  float edge=1.-smoothstep(.003,.012,pixel);
  float travel=east?.327:.409;
  float rise=smoothstep(east?.16:.046,.993,lift+fall);
  float peak=travel*rise+.047*(1.-exp(-.076*max(0.,orbitTime-22.)));
  float age=max(0.,impact+(east?.98:1.19));
  float head=peak-.45*age*age;
  float along=q.x-rivulet(q.y,side);
  float path=abs(along);
  float wet=(1.-smoothstep(.11,.75,min(abs(q.y-head),.13*age+.75*abs(q.y-peak))))*
    smoothstep(-.01,.008,q.y-min(0.,head))*(1.-smoothstep(peak-.003,peak+.006,q.y))*
    (1.-smoothstep(.0018,.006+pixel,path))*(1.-smoothstep(2.,19.,age));
  // Tiny, randomly pinned drops leave a clear channel behind the head.
  vec2 bin=q*vec2(31.,37.);
  vec3 seed=orbitalSeed(floor(bin),17);
  vec2 local=(fract(bin)-mix(vec2(.16),vec2(.84),seed.xy))/vec2(31.,37.);
  float moist=1.-smoothstep(.065,.52,length(q*vec2(1.15,.77)-vec2(0.,.14)));
  float r=(.00042+.003*pow(seed.z,4.))*moist*(1.-wet);
  float w=1.-smoothstep(.00026,.0013+pixel,abs(path-.0029));
  clear+=edge*(vec3(.014,.02,.029)*wet*(.136+.46*w)+
    vec3(.003,.004,.005)*moist*(1.-wet));
  // Minimise normalised distance over the travelling and pinned
  // droplets. Collect both pins on the way up, even on a very long visit.
  float size=.0065+.0014*(smoothstep(.29,.34,rise)+smoothstep(.75,.81,rise));
  vec2 drop=q-vec2(rivulet(head,side)+.00074*sin(7.3*clockTime)*lift,head);
  drop.y/=1.17-.17*lift+.53*min(1.,age);
  for(int j=0;j<2;j++){
    float y=travel*(j==0?.314:.782);
    float cap=(j==0?.0034:.0046)*(1.-smoothstep(y-.004,y+.009,peak));
    vec2 offset=q-vec2(rivulet(y,side),y);
    if(cap>0.&&length(offset)-cap<length(drop)-size){drop=offset;size=cap;}
  }
  if(r>0.&&length(local)-r<length(drop)-size){drop=local;size=r;}
  float aa=max(.000039,pixel*.72);
  float amount=edge*(1.-smoothstep(size-aa,size+aa,length(drop)))*smoothstep(.22,1.32,size/aa);
  if(amount<.001)return clear;
  vec2 d=drop/max(size,length(drop));
  vec3 across=east?vec3(0.,0.,1.):vec3(1.,0.,0.);
  vec3 n=face*sqrt(max(0.,1.-.91*dot(d,d)))+.95394*(d.x*across+vec3(0.,d.y,0.));
  vec3 R=reflect(-V,n);
  vec3 under=refract(-V,n,.7502);
  vec3 sky=orbitalEnv(under);
  float rim=pow(1.-sat(dot(n,V)),4.);
  vec3 lamp=localLamps[east?11:9].xyz-p;
  float glint=1.-smoothstep(.066,.13+aa/size,length(normalize(lamp)-R));
  vec3 reflection=mix(inside,vec3(.19,.153,.116),smoothstep(-.1,.52,R.y));
  vec3 dropLight=mix(sky,reflection,.038+.871*rim);
  dropLight+=vec3(5.32,3.47,1.61)*glint+vec3(.18,.14,.112)*smoothstep(.58,1.,-d.y);
  return mix(clear,dropLight,amount);
}

// Decelerate the outgoing capillary waves at the same instant as the
// falling threads, then let the last rings run out beyond the drain.
void showerPan(vec3 p,inout vec3 n,inout float rough){
  vec2 v=p.xz-vec2(19.90,-25.);
  float r=length(v),q=1.-smoothstep(.135,.71,r);
  float run=1.-smoothstep(.14,.87,lift);
  float w=sin(124.*r-23.*clockTime)+.67*sin(91.*r-38.*clockTime+.92*sin(v.y*6.8));
  float bandLimit=1.-smoothstep(.014,.046,fwidth(r));
  vec2 slope=.063*v/max(.01,r)*w*run*q*bandLimit;
  n=normalize(n+vec3(slope.x,0.,slope.y));
  rough=mix(rough,.076,q);
}
`,Di=new re(...b4).normalize(),Pf=m3+n8,v2=[...bd,...z3,...Qd],b2=c8.replace("#include <rope>",i8).replace("#include <loose>",s8).replace("#include <curtain>",Sf).replace("#include <instrument>",f5+gp+Bp+K5+Cp+P6+J6),Rf=Es+`
#define ORBIT_TRACE
`+mh+W2+l8.replace("#include <earth>",Pf).replace("#include <rooms>",f8.replaceAll("ROOM_LIGHTS",String(cs.length))+yp+_p).replace("#include <gi>",jc).replace("#include <caustics>",Ic).replace("#include <finishes>",o8+a8+r8).replace("#include <curtain>",`#define CURTAIN_FINISH
`+Sf+`
#undef CURTAIN_FINISH`),h8=`#define ORBIT_GLAZING
`+Rf,d8=Es+U2+`
#define HOUSE_AIR
`+us.slice(0,us.indexOf("void main()"))+t8,m8=`
precision highp float;
in vec4 tint;
out vec4 result;
void main(){result=vec4(tint.rgb*.66,1./gl_FragCoord.w);}`,p8=`
precision highp float;
uniform sampler2D orbitOpaque,orbitDepth;
out vec4 result;
void main(){
  ivec2 at=ivec2(gl_FragCoord.xy);
  result=texelFetch(orbitOpaque,at,0);
  gl_FragDepth=texelFetch(orbitDepth,at,0).x;
}`,nr=[3.38,-18.12].map(e=>new P0(new re(12.47,0,e-.68),new re(13.03,2.27,e+.68))),u8=nr.map(e=>e.clone().expandByVector(new re(.63,.115,.161))),v8=new P0(new re(4.97,Z2-.04,-12.52),new re(5.09,-.42,-6.48)),[b8,x8,g8,y8]=$a.rect,x2={name:"cabine",userData:{wing:Lf("cabine"),box:new P0(new re($a.x,b8,x8),new re($a.x,g8,y8)).expandByScalar(.025)}},g2=["clockTime","orbitTime","night","lift","fall","impact"],w8=new Z0().set(0,1,0,0,1,0,0,0,0,0,1,0,0,0,0,1),z8=new Z0().set(1,0,0,0,0,0,1,0,0,1,0,0,0,0,0,1),k8=new Fi(0,1,0,0),q8=[.32,-28.5,H,5],M8=[Z2,-12.5,-.46,-6.5],L8=[-7.5,-28.5,12.5,5],T8=[7,-28.5,20.75,5],S8=[12.5,-28.5,20.75,1.25],P8=[3.82,-28.5,7.53,-17.5],R8=[12.68,3.82,20.7,7.53],I8=[3.56,-8.31,7.74,4.75],j8=[4.36,-26.61,6.43,-22.1],A8=[5.08,-25.25,9.15,-4.75];function y2(e,t,n){if(n.max.x>=12.695||e.x<12.79)return!0;const s=(e.x-n.max.x)/(e.x-12.695),r=(e.x-n.min.x)/(e.x-12.695),a=t.min.z-.075-e.z,o=t.max.z+.075-e.z;if(n.max.z<e.z+Math.min(s*a,r*a)||n.min.z>e.z+Math.max(s*o,r*o))return!1;const i=2.31-e.y,c=-.025-e.y;return n.min.y<=e.y+Math.max(s*i,r*i)&&n.max.y>=e.y+Math.min(s*c,r*c)}function C8(e,t,n,s){const{renderer:r,compact:a}=e,o=new yr,i=new ms,c=new ms,l=G1(),f=G1(),h=G1(),d=Ni(1,1,!0);r.profile&&(d.texture.name="L’Apesanteur · refraction");const m=new V2,p=Za(new re(6.6,4,-11.75),Di,44.6,18.4,a?2048:4096,r),u=Ci(),b=Ci(0),v=Ci(3.45),x=new zr,y=new re(P1,0,R1),k=new re(P1-100,-2.69,R1),L=new zr,M=new Z0,w={...e.uniforms,...n.uniforms,surfaces:I(t.textures.get("surfaces")),relief:I(t.textures.get("relief")),orbitSunDepth:I(p.texture),orbitSunVP:I(p.matrix),sunDir:I(Di),sunPower:I(new re),amber:I(v2),lampCount:I(v2.length),siteOrigin:I(y),localLamps:I(cs.map(([O])=>O)),localRadiance:I(cs.map(([,O])=>O)),orbitEye:I(i.position),steps:I(26),ao:I(!0),liquidDepth:I(0),orbitMotes:I(!0),clipY:I(0),clipSide:I(0),poolLevel:I(-.13),bounce:I(1),vanityPress:I(!1),orbitReflect:I(!1),orbitMirror:I(null),orbitMirrorDepth:I(null),orbitMirrorVP:I(l.vp),orbitOpaque:I(d.texture),orbitDepth:I(d.depthTexture),deckVP:I(f.vp),deckImage:I(null),floorLive:I(!1),floorY:I(0),glassVP:I(h.vp),glassImage:I(null),glassSide:I(0),glassWeight:I(1)};for(const O of g2)w[O]=I(0);const P=sd(a),D=q4(w),T=C4(w,a),S=fd(w,a,{earth:Pf,caustics:Ic,gi:jc},P),R=ed(w,a),C=Wr(p8,w),F=Wr(d8,w),N=Ni(a?288:512,a?162:288),_=Wr(dh,{sceneColor:I(e.main.texture),crop:I(new wr(0,0,1,1))});C.material.depthTest=C.material.depthWrite=!0;const J=new Map;let Y,ue;function Ge(O,U,V,G=!1){const fe=O*8+(V?4:(G?2:0)+(U?1:0));if(!J.has(fe)){const ie=Vn(b2,V?m8:U?h8:Rf,{...w,actor:I(O)},{defines:G?{ORBIT_SUITE:1}:{},side:Oa,transparent:U,depthWrite:!U,forceSinglePass:!0});ie.name=V?"Ombre orbitale":`L’Apesanteur · ${G?"suites":"bassin"}${U?" · verre":""}`,J.set(fe,ie)}return J.get(fe)}const le=!a&&jh({minGap:8192,maxDraws:2});for(const{geometry:O,part:U,actor:V,pass:G,drawParts:fe}of n.model.batches){e.streaming&&Ns(O);const ie=G==="glass",Ze=Lf(U),ae=new $n(O,Ge(V,ie,!1,Ze!==0));ae.name=U,le&&!V&&!ie&&le.register(ae,fe),!V&&!ie&&r.geometry?.indirect&&P2(ae),ae.frustumCulled=!1,V===46&&(Y=ae),U==="threshold"&&ie&&(ue=ae);const Ne=ae.userData.box=O.boundingBox.clone();if(ae.userData.wing=Ze,V>=50&&V<=54&&Ne.expandByVector(new re(1.5,.3,1.5)),V>=55&&V<=58&&Ne.expandByVector(new re(.27,2.2,.27)),V===71&&Ne.expandByVector(new re(0,.84,0)),V===74&&Ne.expandByVector(new re(.3,1.2,.3)),V===30&&Ne.set(new re(-1,-2,-25.3),new re(1,7,.1)),V>=40&&V<=43&&Ne.expandByVector(new re(2.4,4.1,1)),V===46&&Ne.expandByScalar(.36),V>=20&&V<=22&&Ne.expandByScalar(.92),o.add(ae),ie||G==="lit")continue;const He=Ge(V,!1,!0);V||p.scene.add(new $n(O,He));const j=new $n(O,He);j.frustumCulled=!V,j.position.copy(y),j.name="orbit",s.add(j)}let We,ut=!0;function ot(){return We??=z4(o,b2,P,w,e.main.depthTexture)}function at(O,U,V){ot().draw(O,i,U,V,ut)}const Ve=y4(e,{scene:o,key:p,opaque:d,copy:C,mist:F,water:S,spray:R,flux:T,fluid:P,lamp:s,motion:ot,backing:N,sample:_});let St=!1,Ho,Vt,we;const $e=new Lh,Se={};function ht(){Vt&&(T.update(r,P,Vt,we),Vt=null)}function vt(O,U=!1){L.setFromProjectionMatrix(M.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse));const V=w.clipSide.value,G=w.clipY.value,fe=w.glassSide.value,ie=fe===-2?5.008:fe===-6?12.584:1/0,Ze=O===f.camera&&w.floorY.value>=0,ae=Ze?w.floorY.value>3?v:b:u,Ne=ae.update(O,Ze?x:L,w.siteOrigin.value===y,i.position);Ne&&ht();for(const He of o.children){const j=He.userData.box;He.visible=!(U&&He===Y)&&!(V>0&&j.max.y<G||V<0&&j.min.y>G)&&j.min.x<=ie&&(fe!==-5||j.max.x>=12.596)&&L.intersectsBox(j)&&ae.visible(He)}return Ne}function xa(O,U,V){const G=e.motion,fe=G?.orbit??$e,ie=V?y:k;i.copy(O,!1),i.position.sub(ie),i.updateMatrixWorld();const{x:Ze,y:ae,z:Ne}=i.position;w.siteOrigin.value=ie;const He=w.night.value!==fe.night;for(const $ of g2)w[$].value=fe[$];return w.poolLevel.value=Th(fe),w.vanityPress.value=!U.still&&!!e.finder?.half,w.orbitReflect.value=U.reflections,w.bounce.value=U.gi,w.ao.value=U.ao,w.orbitMotes.value=U.dust!==!1,w.steps.value=a?15:U.quality==="low"?19:34,w.sunPower.value.fromArray(x4).multiplyScalar(1-ps.smoothstep(fe.night,.16,.52)),Object.assign(Se,{x:Ze,y:ae,z:Ne,vx:G?.vx??0,vz:G?.vz??0,speed:G?.speed??0,swimming:!!G?.swim,depth:G?.waterDepth??0}),(V||fe.started||He||Ho!==fe.orbitTime)&&(P.update(fe,Se),D.update(fe,Se,P),Vt=fe,we=U,Ho=fe.orbitTime),St||(r.autoClear=!0,p.render(r),ht(),St=!0),w.liquidDepth.value=Math.max(0,Sh(Ze,ae,Ne,fe)),fe}function hn(){vt(i);const O=i.position,{x:U,z:V}=O,G=ae=>L.intersectsBox(ae)&&Math.abs(V-ae.min.z-.68)<.79+4.8*Math.max(0,U-12.53),fe=G(nr[0]),ie=G(nr[1]),Ze=u8.some(ae=>L.intersectsBox(ae));for(const ae of o.children){if(!ae.visible||ae.name==="linen"||ae===ue)continue;if(ae.name==="threshold"){ae.visible=Ze||fe||ie;continue}const{box:Ne}=ae.userData;ae.visible=Ne.max.y>=-.24&&(fe&&y2(O,nr[0],Ne)||ie&&y2(O,nr[1],Ne))}}function fo(O,U){hn();const V=ue?.visible&&U.reflections&&U.quality!=="low"&&ue.userData.box.distanceToPoint(i.position)<3.6;V&&(ue.visible=!1),r.setRenderTarget(O),r.autoClear=!1,r.render(o,i),V&&(_.uniforms.sceneColor.value=O.texture,r.autoClear=!0,_.render(r,N),w.glassSide.value=3,w.glassImage.value=N.texture,w.glassVP.value=M,ue.visible=!0,r.autoClear=!1,r.setRenderTarget(O),r.render(ue,i),w.glassVP.value=h.vp,w.glassSide.value=0,w.glassImage.value=null)}let dn=!1;function Zo(O,U,V){const G=()=>U===void 0?r.render(o,O):Us(r,o,O,U,P1,R1,V);dn?le.draw(O,w.clipSide.value>0?w.clipY.value-.01:-1/0,G):G()}function ho(O,U,V,G,fe){if(Ba(U),O.update(i,V,!0,1.084),O===f&&(m.makeEmpty(),Yr(V<0?A8:V>3?T8:L8,V,O.vp,m),V===0&&Yr(S8,V,O.vp,m),m.isEmpty()||(U.floorBudget?.fit(m,.068),Ui(O.camera,U,m,.068),V>=0&&x.setFromProjectionMatrix(M.multiplyMatrices(O.camera.projectionMatrix,O.camera.matrixWorldInverse)),!Y2(O.camera,V+.003))))return!1;w.clipY.value=V+.0025*G,w.clipSide.value=G,r.autoClear=!0,r.setRenderTarget(U);const ie=vt(O.camera);if(O===f&&V<0){for(const Ze of o.children)Ze.name!=="gallery"&&(Ze.visible=!1);Zo(O.camera)}else Zo(O.camera,V,G),ie&&G>0&&V<3&&(S.drawMirror(r,O.camera,U,P,dn?L:null),R.drawMirror(r,O.camera,U,fe));return w.clipSide.value=0,!0}function ga(O,U,V){const{camera:G,vp:fe}=h,ie=i.position,Ze=ie.x>12.59,ae=Ze&&ie.z<-15.3&&ie.y>3.45,Ne=i.matrixWorld.elements,He=ps.smoothstep,j=ae?He(-ie.z,21.8,25.3)*He(Ne[10],.28,.81):0,$=j>.5,B=!U&&ie.y>3.45&&ie.z<-16.4&&ie.x>7.15&&Math.abs(ie.x-12.59)>.1?He(Ne[8]*(Ze?1:-1),-.04,.32):0,_e=B>.5,Ye=Ze&&ie.y>3.45&&ie.z>-8.45,Ie=ae&&!_e||Ye,he=U?2:V?7:$?8:_e?Ze?5:6:Ie?4:1,W=U?5.035:V?$a.x:$?-28.5:_e?12.59:Ie?20.7:-7.5;G.copy(i,!1),$?G.position.z=2*W-ie.z:G.position.x=2*W-ie.x,G.quaternion.y*=-1,G.quaternion.z*=-1,$&&G.quaternion.premultiply(k8),G.updateMatrixWorld(),fe.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),m.makeEmpty();const Pt=U?M8:V?$a.rect:$?R8:_e?j8:Ye?I8:Ie?P8:q8;if(Yr(Pt,W,M.multiplyMatrices(fe,$?z8:w8),m),m.isEmpty())return;Ba(O),Ui(G,O,m,.016),w.glassSide.value=-he,r.autoClear=!0,r.setRenderTarget(O);const Ct=vt(G);Zo(G,-100),Ct&&(he===1||he===6)&&S.drawMirror(r,G,O,P,dn?L:null),w.glassSide.value=he,w.glassWeight.value=$?He(j,.5,.91):(1-He(j,.09,.5))*He(Math.abs(B-.5),0,.44),w.glassImage.value=O.texture}function Xo(O,U,V,G,fe,ie){const Ze=r.autoClear;try{const ae=xa(O,G,fe);if(dn=!a&&G.waterWork!==!1&&Ei(G.reflectionMode)==="adaptive"&&!G.uncull&&!G.uncullOrbit&&!G.still&&!G.xr,w.floorLive.value=!1,w.deckImage.value=null,w.glassSide.value=0,w.glassImage.value=null,!fe){We?.reset(),fo(U,G);return}const Ne=w.poolLevel.value,He=i.position.y>Ne,j=V[2],$=V[0],Pe=i.position;L.setFromProjectionMatrix(M.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse));const B=ut=u.update(i,L,!0,Pe),_e=He&&Pe.x<$a.x&&L.intersectsBox(x2.userData.box)&&u.visible(x2),Ye=B&&dn?S.select(i,L,u):null,Ie=B&&(!Ye||Ye.sheet||Ye.mass),he=G.reflections&&B&&(!Ye||Ye.mirror);w.orbitReflect.value=he,he&&ho(l,j,Ne,He?1:-1,ae),w.orbitMirror.value=he?j.texture:null,w.orbitMirrorDepth.value=he?j.depthTexture:d.depthTexture;const W=w.floorY.value=He?Pe.x>7.3&&Pe.y>3.52?3.45:0:-2.69,Pt=G.reflections&&(He||L.setFromProjectionMatrix(M.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse)).intersectsBox(v8));if(Pt&&i.position.y>W+.06&&ho(f,$,W,1,ae)&&(w.deckImage.value=$.texture,w.floorLive.value=!0),Pt&&(_e||!a&&G.quality!=="low"&&(B||Pe.y>3.45))&&ga(V[1],!He,_e),vt(i,!0),!B){r.autoClear=!0,r.setRenderTarget(U),r.render(o,i);return}const Ct=R.prepare(i,ae,G)||Ie,a0=Ct?d:U;Ct&&d.setSize(U.width,U.height);const Ht=Pe.x<12.59&&Pe.y<3.2&&nr.some(zt=>L.intersectsBox(zt));Ht&&(c.copy(i,!1),c.position.add(k),c.updateMatrixWorld(),ie(c,a0)),r.autoClear=!Ht,r.setRenderTarget(a0),r.render(o,i),Ct&&(r.autoClear=!0,C.render(r,U)),Ie&&S.draw(r,i,U,P,G.waterWork?L:null,Ye),R.draw(r,i,U),Y&&L.intersectsBox(Y.userData.box)&&(Y.visible=!0,r.autoClear=!1,r.setRenderTarget(U),r.render(Y,i))}finally{r.autoClear=Ze}}function ya(){d.width>1&&d.setSize(1,1);const{back:O}=S.warm;O.width>1&&O.setSize(1,1)}function wa(){Ve.dispose(),We?.dispose(),G2(o,p.scene);for(const O of[P,S,R,D,T,p,d,N,_.material,F.material,C.material])O.dispose()}function mo(O,U,V,G){const fe=O.x-P1,ie=O.y+.99,Ze=O.z-R1;if(fe<12.59||Ze<-8.06||Ze>1.25||ie>3.32)return!1;U.set(0,.01,0),V.set(0,0,0);for(let ae=25;ae<33;ae++){const[[Ne,He,j,$],[Pe,B,_e,Ye]]=cs[ae],Ie=Ne-fe,he=He-ie,W=j-Ze,Pt=Ie*Ie+he*he+W*W+$*$,Ct=Math.max(0,1-Pt/(Ye*Ye))**2/Pt,a0=Ct*B/Math.sqrt(Pt);U.x+=Ie*a0,U.y+=he*a0,U.z+=W*a0,V.x+=Pe*Ct,V.y+=B*Ct,V.z+=_e*Ct}return U.normalize(),G.set(.425,.266,.152).addScaledVector(V,.21),!0}return{u:w,draw:Xo,drawMotion:at,warm:Ve,mist:F,dispose:wa,rest:ya,sun:Di,key:p,cabinLight:mo}}function D8(e){const{x:t,y:n,z:s}=e.position;if(Mh(t,s))return 2;const r=s>-54.5&&s<-52.1&&t<40.24&&n<2.67;return t>32.97&&s>-83.1&&s<-51.8&&(r||t<36.53&&n<.41)?1:0}function Eu(e){const t=e.geometry;!e.actor&&e.pass!=="glass"&&(e.drawParts=R2(t,0,t.index.count))}function Uu(e,t,n){if(e.actor)return;const s=[];let r=0;for(const o of t){const i=R2(e.geometry,o.start,o.end);if(i){if(!n){o.parts=i;continue}s.push(i),r+=i.length,o.offset=r}}if(!r)return;e.drawParts=new Float32Array(r);let a=0;for(const o of s)e.drawParts.set(o,a),a+=o.length}function If(e,t){const n=new Float32Array(t.length),{x:s,y:r,z:a}=e.position;for(let o=0;o<t.length;o+=6)n[o]=s-t[o+5],n[o+3]=s-t[o+2],n[o+1]=r+t[o+1],n[o+4]=r+t[o+4],n[o+2]=a+t[o],n[o+5]=a+t[o+3];return n}function $8(e,t){t&&(I2(e,t.length/6,!0),e.userData.cells=If(e,t),e.userData.bytes=e.geometry.index.array.BYTES_PER_ELEMENT)}function F8(e,t){let n=0;const s=t.map(({start:r,end:a,box:o,parts:i})=>(n+=i?i.length/6:1,{start:r,end:a,box:o.clone().applyMatrix4(e.matrixWorld),parts:i&&If(e,i)}));I2(e,n,!0),e.userData.cells={batched:!0,spans:s,bytes:e.geometry.index.array.BYTES_PER_ELEMENT}}function O8(e,{spans:t,bytes:n},s,r,a=!1){const{planes:o}=s,i=a?2*or:5*or,c=a?i:192;let l=0,f=-1,h=i;for(const{start:d,end:m,box:p,parts:u}of t){if(p.max.y<r-.006||!s.intersectsBox(p)){h=c,f>=0&&(m-f>h||!S2(o,p))&&(f=-1);continue}const b=u&&j2(o,p);if(!u||!b&&p.min.y>=r){l=hs(e,l,n,f>=0&&d-f<=h?f:d,m),f=m,h=i;continue}for(let v=0,x=d;v<u.length;v+=6,x+=or){if(u[v+4]<r-.01||A2(o,b,u,v))continue;const y=v+6===u.length?m:x+or;l=hs(e,l,n,f>=0&&x-f<=h?f:x,y),f=y,h=i}}return e._multiDrawCount=l,l>0}function B8(e,t,n){const{cells:s,bytes:r,bounds:a}=e.userData,o=j2(t,a),i=e.geometry.index.count;let c=0;if(!o&&a.min.y>=n)c=hs(e,0,r,0,i);else for(let l=0,f=0;l<s.length;l+=6,f+=or){if(s[l+4]<n-.01||A2(t,o,s,l))continue;const h=l+6===s.length?i:f+or;c=hs(e,c,r,f,h)}return e._multiDrawCount=Df(e,c,r,2048,3),c>0}const _8=""+new URL("vision-XMOGte5r.mp4",import.meta.url).href,V8=typeof document>"u"?{}:Object.assign({"./media/vision.mp4":_8}),w2=V8["./media/vision.mp4"];function N8(e,t){const n=e.channel.value;let s=null,r=null,a=!1,o=!1,i=0,c=-1,l=0;function f(){s?.pause(),i=0}function h(){const b=performance.now()-l;b<600?i=setTimeout(h,630-b):f()}function d(){clearTimeout(i),e.channel.value=n,e.recorded.value=!1;const b=s;s=null,b&&(b.onerror=null,b.pause(),b.removeAttribute("src"),b.load()),r?.dispose(),r=null}function m(){a=!0,d()}function p(){const b=document.createElement("video");if(!b.canPlayType('video/mp4; codecs="avc1.640028"'))return m();b.playsInline=!0,b.muted=!0,b.defaultMuted=!0,b.disableRemotePlayback=!0,b.loop=!0,b.onerror=m,b.src=w2,s=b,r=new ch(s),r.name="Pavillon • régie"}function u(b,v,x){if(t||!w2||a||typeof document>"u")return;if(r&&(r.userData.holdFrame=!!x),x){s?.pause();return}if(!(b.y<3.17?b.z<6.42&&b.x<5.42:b.z>3.91&&b.z<10.3)||document.hidden||(l=performance.now(),i||(i=setTimeout(h,650)),s||p(),!s))return;const k=v?.seconds??-1;if(c<4.94&&k>=4.94&&s.readyState>=1&&(s.currentTime=0),c=k,k>=0&&k<4.94)s.paused||s.pause();else if(s.paused&&!o){o=!0;const L=s;L.play().catch(M=>{L===s&&M.name!=="AbortError"&&m()}).finally(()=>{o=!1})}s.readyState>=2&&s.videoWidth&&s.videoHeight&&(r.update(),e.channel.value=r,e.recorded.value=!0)}return{update:u,dispose:d}}function E8(){const e=new Z0,t=new re,n=new wr,s=new Z0,r=new wr;let a,o,i,c,l,f,h,d;function m(u,b,v,x,y,k){a=u,o=u.reflectionVersion,i=x,c=y,l=k,f=v,h=u.width,d=u.height,e.copy(b.vp),t.copy(b.camera.position),n.copy(u.viewport)}function p(u,b,v,x,y,k,{min:L,max:M}){const w=x-i;if(u!==a||!Number.isFinite(o)||o!==u.reflectionVersion||h!==u.width||d!==u.height||f!==v||l!==k||w!==1||!(y>=c&&y-c<=1/30)||!ph(e,b.vp,b.camera.position,t,w,h,v,d))return!1;s.copy(b.vp).invert().premultiply(e);const P=.121;for(let D=0;D<8;D++){if(r.set(2*(D&1?M.x:L.x)-1,2*(D&2?M.y:L.y)-1,D&4?1:-1,1).applyMatrix4(s),!(r.w>0))return!1;const T=.5+.5*r.x/r.w,S=.5+.5*r.y/r.w;if(!(Math.max(0,T-P)*h>=n.x&&Math.min(1,T+P)*h<=n.x+n.z&&Math.max(0,S-P)*d>=n.y&&Math.min(1,S+P)*d<=n.y+n.w))return!1}return u.viewport.copy(n),u.scissor.copy(n),b.vp.copy(e),!0}return{save:m,reuse:p}}function U8(e){const t=Lc+4.447,n=qr+Gn+1.595,s=p0+1.934,r=.594,a=.862,o=new P0(new re(t-.01,n-a/2,s-r/2),new re(t+.01,n+a/2,s+r/2)),i=new ms,c=new Z0,l=new qc,f=new Z0,h=new zr;i.rotation.set(0,Math.PI/2,0);function d(m,p,u,b,v,x,y=0){const k=u.position,L=t-k.x;if(L<.052||L>5.42||k.y<qr+Gn||(f.multiplyMatrices(u.projectionMatrix,u.matrixWorldInverse),!h.setFromProjectionMatrix(f).intersectsBox(o)))return!1;i.position.set(t+L,k.y,k.z),v.copy(i.position);const M=i.near=L+.004,w=M/L;i.far=44,i.projectionMatrix.makePerspective((k.z-s-r/2)*w,(k.z-s+r/2)*w,(n-k.y+a/2)*w,(n-k.y-a/2)*w,M,i.far),i.projectionMatrixInverse.copy(i.projectionMatrix).invert(),i.updateMatrixWorld(),c.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),Ba(b);const P=1.3*a*u.projectionMatrix.elements[5]*b.height/L,D=Math.min(b.height,e?486:1152,Math.max(192,Math.ceil(P))),T=Math.min(b.width-y,Math.ceil(D*r/a));l.set(T/b.width,D/b.height),b.scissor.set(0,0,T,D),b.viewport.copy(b.scissor),b.scissorTest=!0,m.setRenderTarget(b),x(i);try{Us(m,p,i)}finally{Ba(b)}return!0}return{render:d,vp:c,region:l}}function N1(e,t,n=0,s=1,r=null){const a=e.map(({x:p,z:u,y:b,nx:v,nz:x,h:y,w:k},L)=>{const M=new re(Lc-u,qr+b+y*.5,p0+p),w=new re(.012+Math.abs(v)*k*.5,y*.5,.012+Math.abs(x)*k*.5);return{centre:M,normal:new re(-x,0,v),w:k,h:y,share:t[L],visible:r?.(e[L]),bounds:new P0(M.clone().sub(w),M.clone().add(w)),uv:new Z0().makeScale(0,0,0),last:-1,eye:new re,stride:0,rows:0}}),o=new Z0,i=new zr,c=new ms,l=new re,f=new re,h=new re;function d(){for(const p of a)p.last=-1}function m(p,u,b,v,x,y,k,L,M,w){o.multiplyMatrices(b.projectionMatrix,b.matrixWorldInverse),i.setFromProjectionMatrix(o);const P=Math.floor(n*v.height),D=n&&!r?.0013:32e-6;let T=!1,S=0;for(const R of a){const{h:C,w:F}=R,N=Math.min(Math.floor(v.width*R.share),Math.ceil(820*F/C),1328),_=Math.min(Math.floor(N*C/F),Math.floor(s*v.height),820);S+=N,f.subVectors(b.position,R.centre);const J=f.dot(R.normal),Y=Math.abs(J);if(N<16||_<16||Y<.025||!i.intersectsBox(R.bounds)||R.visible&&!R.visible(w)){R.uv.elements.fill(0),R.last=-1;continue}T=!0;const ue=R.eye.distanceToSquared(b.position);if(R.last>=0&&!L&&!M&&k>=R.last&&k-R.last<.083&&R.stride===v.width&&R.rows===v.height&&ue<D*(1+Y*Y))continue;R.stride=v.width,R.rows=v.height,R.eye.copy(b.position),R.last=k,l.copy(R.normal).multiplyScalar(Math.sign(J)),h.crossVectors(l,c.up);const Ge=v.width-S,le=-f.dot(h),We=-f.y;c.position.copy(b.position).addScaledVector(l,-2*Y),c.lookAt(c.position.x+l.x,c.position.y,c.position.z+l.z);const ut=c.near=Y+.002,ot=ut/Y;c.far=65,c.projectionMatrix.makePerspective((le-F*.5)*ot,(le+F*.5)*ot,(We+C*.5)*ot,(We-C*.5)*ot,ut,c.far),c.projectionMatrixInverse.copy(c.projectionMatrix).invert(),c.updateMatrixWorld(),R.uv.set((N-2)*.5/v.width,0,0,(Ge+N*.5)/v.width,0,(_-2)*.5/v.height,0,(P+_*.5)/v.height,0,0,1,0,0,0,0,1).multiply(c.projectionMatrix).multiply(c.matrixWorldInverse),x.copy(c.position),v.scissor.set(Ge,P,N,_),v.viewport.copy(v.scissor),v.scissorTest=!0,p.setRenderTarget(v),y(c);try{Us(p,u,c)}finally{Ba(v)}}return T?S:0}return{left:a[0].uv,right:a[1].uv,leaf:a[2]?.uv,render:m,invalidate:d}}const E1=`precision highp float;
precision highp int;
invariant gl_Position;
in vec3 position;
in vec4 normal;
out float openness;
in vec2 uv;
in vec4 dye,finish;
uniform mat4 projectionMatrix,viewMatrix,modelMatrix;
uniform float time,wind,reel,hatch,serviceSwing,maintenance,levels;
uniform int motion;
#ifdef ACTOR_MOTION
uniform float prior_time,prior_wind,prior_reel,prior_hatch,prior_serviceSwing,prior_maintenance,prior_levels;
out vec3 displacement;
#endif
out vec3 world,N,house;
out vec2 st;
out vec4 tint;
flat out vec4 mat;
mat2 turn(float a){float c=cos(a),s=sin(a);return mat2(c,s,-s,c);}
// The colour, depth and motion draws all use exactly the same deformation.
vec3 pose(float time,float wind,float reel,float hatch,float serviceSwing,float maintenance,float levels,inout vec3 n){
  vec3 q=position;
  if(motion==1&&mat.w==44.){
    // The child's pennants and swim ribbons are sewn along their top edges.
    float phase=wind*2.71+q.x*4.2-q.z*2.1-dye.a*1.51;
    vec2 crease=vec2(.008*sin(phase+.78),.014*cos(phase)+.0035*sin(phase*2.15));
    q.xz+=dye.a*crease;
    n.y-=dot(n.xz,crease)*4.81;
  }else if(motion==2&&mat.w==45.){
    // Cloth drop measured from each pair of pegs. Approximate the rise
    // of the hem during a gust and carry the normal with the deformation.
    float h=dye.a;
    float a=wind*1.55+1.72*q.x-2.15*h;
    float b=wind*3.92+6.6*q.x-4.9*h;
    float c=wind*1.23+.72*q.x-1.6*h;
    vec2 d=h*vec2(.093*h*sin(c),.13+.14*sin(a)+.045*h*sin(b));
    q.xz+=d;
    q.y+=.34*dot(d,d)/max(.04,1.5*h);
    n.x-=h*(.067*h*cos(c)*n.x+(.241*cos(a)+.297*h*cos(b))*n.z);
    n.y+=(.093*h*(2.*sin(c)-1.6*h*cos(c))*n.x+
      (.13+.14*sin(a)-.301*h*cos(a)+.045*h*(2.*sin(b)-4.9*h*cos(b)))*n.z)/1.50;
  }else if(motion==1||motion==2){
    float t=wind;
    bool side=motion==1&&(mat.w==41.||mat.w==42.);
    vec2 cut=mat.w==41.?(q.y>3.24?vec2(5.820,1.568):vec2(2.562,1.596)):
             mat.w==42.?vec2(2.515,1.32):mat.w==43.?vec2(5.926,1.83):vec2(2.68,2.652);
    float hem=motion==1?clamp((cut.x-q.y)/cut.y,0.,1.):clamp((2.25-q.y)*.74,0.,1.);
    float x=side?q.z+.28*q.x:q.x+.31*q.z;
    float swell=.44+.28*sin(1.12*t+2.6*x)+.13*sin(t*2.47+5.1*x-hem*4.);
    float a=motion==1?.19:.39;
    float bow=a*hem*(swell+.16*sin(t*4.1+hem*6.43+x*9.));
    float sway=.37*a*hem*hem*sin(t*2.15+hem*4.1);
    if(side){q.xz+=vec2(bow,sway);n.z-=.37*a*hem*cos(1.12*t+2.6*x)*n.x;}
    else{q.xz+=vec2(sway,bow);n.x-=.37*a*hem*cos(1.12*t+2.6*x)*n.z;}
  }else if(motion==3){
    q.xz+=smoothstep(.1,1.55,q.y)*vec2(.028,.036)*sin(wind*2.83+dot(q.xz,vec2(1.4,1.1))+q.y*2.41);
  }else if(motion==4){
    mat2 rot=turn(wind*3.7-.94*cos(2.14*wind));
    q.yz=vec2(.448,4.776)+rot*(q.yz-vec2(.448,4.776));
    n.yz=rot*n.yz;
  }else if(motion==5){
    q.z+=hatch*1.51;
  }else if(motion==6||motion==7){
    vec2 hub=vec2(12.78+(motion==6?.168:-.168),4.674);
    mat2 rot=turn(reel*(motion==6?1.:1.187));
    q.xy=hub+rot*(q.xy-hub);n.xy=rot*n.xy;
  }else if(motion==8||motion==9){
    vec2 pivot=vec2(12.78+(motion==8?.086:-.086),4.393);
    q.xy=pivot+turn(mix(-.579,.27*sin(time*16.+float(motion))+.24*sin(time*3.33),levels))*(q.xy-pivot);
  }else if(motion==10){
    float side=sign(q.x);
    vec2 pin=vec2(side*.748,15.82);
    mat2 swing=turn(side*1.497*serviceSwing);
    q.xz=pin+swing*(q.xz-pin);
    n.xz=swing*n.xz;
  }else if(motion==11){
    vec2 hinge=vec2(3.829,5.7565);
    mat2 move=turn(1.395*(1.-maintenance));
    q.xz=hinge+move*(q.xz-hinge);
    n.xz=move*n.xz;
  }
  return q;
}
void main(){
  // Recover the four exact byte codes from a packed unorm8x4 stream.
  mat=round(finish*255.);
  vec3 n=normal.xyz;
  vec3 q=pose(time,wind,reel,hatch,serviceSwing,maintenance,levels,n);
#ifdef ACTOR_MOTION
  vec3 unusedNormal=normal.xyz;
  vec3 old=pose(prior_time,prior_wind,prior_reel,prior_hatch,prior_serviceSwing,prior_maintenance,prior_levels,unusedNormal);
  // Batch transforms are fixed. Subtract in local space to preserve
  // millimetre-scale motion at the far end of the street.
  displacement=mat3(modelMatrix)*(old-q);
#endif
  openness=normal.w;
  world=(modelMatrix*vec4(q,1.)).xyz;
  house=vec3(world.z+84.12,world.y+2.69,48.45-world.x);
  N=mat3(modelMatrix)*n;
  tint=vec4(pow(dye.rgb,vec3(2.2)),dye.a);
  st=uv;
  // Keep the site translation out of the projection. Depth and w must
  // start from the same eye-space z when resolving thin layers of paper.
  vec4 viewPoint=viewMatrix*vec4(world,1.);
  gl_Position=projectionMatrix*viewPoint;
}
`,nl=`in vec3 world,N,house;
in vec2 st;
in vec4 tint;
flat in vec4 mat;
uniform sampler2D fabrics,relief,labels;
// The two sills cut the continuous tiled return, its skirting and the
// pipe runs. Keep the surveyed vertices intact for the contact bake.
bool orbitOpening(vec3 h){
  return h.z>13.97&&h.z<14.55&&h.y>.0004&&h.y<2.23&&
    min(abs(h.x-28.5),abs(h.x-7.))<.66;
}
vec2 atlas(int layer,vec2 p){
  if(layer>=47){
    int n=layer-47;
    vec2 tile=vec2(float(n%3),float(1-n/3));
    return (tile+.03125+.9375*fract(p))/vec2(3.,2.);
  }
  vec2 a=vec2(float(layer%5),float(4-layer/5));
  return (a+.03125+.9375*fract(p))*.2;
}
vec3 fabricSample(sampler2D map,int layer,vec2 p){
  vec2 scale=layer>=47?vec2(.3125,.46875):vec2(.1875);
  // Preserve the cut faces and the outline of the smaller leaves where
  // the relief atlas is minified on a steeply oblique view of the hedge.
  if(layer==52)scale*=.699;
  return textureGrad(map,atlas(layer,p),scale*dFdx(p),scale*dFdy(p)).rgb;
}
vec3 cloth(int layer,vec2 p){return fabricSample(fabrics,layer,p);}
// Integrate a periodic strip over the projected pixel. This remains
// continuous when a single pixel spans several bars at the far end.
vec2 stripIntegral(vec2 p,vec2 width){
  vec2 u=p+width*.5;
  return floor(u)*width+min(fract(u),width);
}
float ironwork(vec2 p,vec2 width,vec2 size){
  vec2 a=stripIntegral(p+size*.5,width)-stripIntegral(p-size*.5,width);
  vec2 v=clamp(a/size,0.,1.);
  return v.x+v.y-v.x*v.y;
}
float cutCoverage(int id,vec2 uv){
  if(id==5)return smoothstep(.125,.66,cloth(5,uv).r);
  if(id==12)return smoothstep(.084,.209,cloth(12,uv).g);
  if(id==49||id==50)return fabricSample(relief,id,uv).b;
  if(id==52&&mat.w==91.){
    float tip=cloth(52,uv).g-(1.-tint.a)*.508;
    return smoothstep(-.04,.08,tip);
  }
  if(id==25){
    vec2 u=uv*vec2(4.,1.);
    return ironwork(u,vec2(.138,.038),max(fwidth(u),vec2(.002)));
  }
  return 1.;
}
`,G8=`out vec4 result;
void main(){
  if(orbitOpening(house))discard;
  int k=int(mat.x);
  if(cutCoverage(k,st)<.33)discard;
  result=vec4(tint.rgb*.68*(1.-.0026*mat.z),1./gl_FragCoord.w);
}
`,W8=`// An air bubble is fused between two pressed half-blocks. The broad
// flutes seen through the front face are shifted by refraction through
// the glass and again by the gap, especially for grazing views.
vec3 pressedGlass(vec3 h,vec3 n,vec3 eyeRay,vec2 uv,float mark){
  vec2 p=uv-.5;
  vec2 cell=h.zy-vec2(-3.278,4.70);
  vec2 q=cell*.207+mark;
  vec3 grit=texture(noiseMap,q+.196*uv).rgb-.5;
  float d=.5-max(abs(p.x),abs(p.y));
  float weld=smoothstep(.012,.075,d);
  float core=smoothstep(.061,.17,d);
  float fold=sin(p.x*13.118+p.y*7.48+mark*5.2)*.052+cos(p.y*18.3-mark)*.012;
  vec2 ribs=p+vec2(fold,.023*sin(17.5*p.x+mark*3.56))+.014*grit.rg;
  vec2 normalWave=vec2(cos(39.81*ribs.x),sin(28.4*ribs.y+3.98*ribs.x));
  vec2 wave=core*(normalWave*vec2(.214,.106)+.071*grit.gb);
  wave+=.18*sin(ribs*11.+ribs.yx*3.56)+(.36-.36*core)*p*1.72;
  vec3 outer=normalize(n+vec3(0.,wave.y,wave.x));
  vec3 through=refract(-eyeRay,outer,.662);
  vec2 second=p+.263*through.zy/max(.29,abs(through.x));
  vec2 rear=sin(31.12*(second.yx+vec2(.063,.032)*sin(second*13.+mark)));
  vec2 apparent=through.zy-.176*rear+.082*normalWave;
  // A deliberately diffuse view through the ridged glass, against a
  // hedge and a cool-white scrim. The lower blocks catch the garden.
  float v=cell.y*.44+apparent.y*2.84+grit.g*.13;
  float outdoors=smoothstep(-.738,.27,v);
  vec3 garden=mix(vec3(.086,.161,.057),vec3(.402,.49,.211),sat(grit.b+mark*.2+.44));
  vec3 sky=mix(vec3(1.84,2.07,1.91),vec3(.744,1.22,1.63),smoothstep(.11,1.25,v));
  vec3 trans=mix(garden,sky,outdoors);
  float sunDistance=dot(apparent-vec2(-.199,.37),apparent-vec2(-.199,.37));
  trans+=vec3(3.61,2.746,1.627)*exp(-sunDistance*14.);
  float l=dot(outer,eyeRay);
  float f=.043+.957*pow(1.-sat(l),5.);
  float wall=smoothstep(.044,.061,d)-smoothstep(.065,.113,d);
  vec3 edge=mix(vec3(.066,.104,.082),vec3(.568,.859,.736),weld);
  float glare=pow(sat(dot(reflect(-eyeRay,outer),normalize(vec3(-1.,.28,-.313)))),124.);
  float trough=dot(rear,normalWave)*.151;
  vec3 ray=trans*mix(edge,vec3(.932,1.,.962),core)*(.913+trough+.058*mark);
  ray*=1.-.673*wall;
  ray+=vec3(.24,.297,.24)*wall*(1.+rear.x);
  return mix(ray,vec3(.203,.155,.111),.84*f)+vec3(1.042,.936,.802)*glare+vec3(.34)*f;
}

// Spread over a few degrees by the paired ribs. The projected joints
// soften as the receiving surface moves away from the glass.
vec3 blockLight(vec3 h){
  float dist=max(0.,6.31-h.x);
  vec2 pos=h.zy-vec2(-3.278,4.7)+vec2(-.34,.746)*dist;
  float w=.015+dist*.093;
  vec2 edge=1.-smoothstep(vec2(1.-w),vec2(1.+w),abs(pos));
  vec2 cells=fract(pos*5.);
  vec2 groove=min(cells,1.-cells);
  float near=1.-smoothstep(.26,2.041,dist);
  float bar=1.-smoothstep(.019,.047+.109*dist,min(groove.x,groove.y));
  float fringe=near*pow(abs(sin(6.2831853*(cells.x+sin(24.11*pos.y)*.026))),8.);
  float extent=edge.x*edge.y*(1.-smoothstep(2.84,3.72,dist));
  return vec3(1.68,1.53,1.207)*extent*((1.-.742*near*bar)+.54*fringe);
}
`,Y8=`uniform vec3 eyePoint,courtyard;
uniform mat4 streetVP;
uniform sampler2DShadow streetLight;
uniform bool mirrored,hasMirror;
uniform float planeY,bounce;
uniform mat4 reflectVP;
uniform sampler2D floorReflection,vanity;
uniform vec2 vanitySize;
uniform mat4 vanityVP;
uniform bool silvered;
uniform int sashSet;
uniform mat4 sashLeft,sashRight,sashLeaf,sinkLeft,sinkRight,westTiles,eastTiles;
uniform bool tileReflection;
uniform bool fromOrbit;
uniform vec4 visitorSource;
#ifdef VISITOR_GRID
uniform vec2 pixel;
#endif
in float openness;
out vec4 result;

vec3 norm,V,spec,albedo,acrossGrain;
bool spun,waxed;
float nv,rough,a2,fibre,metal,coat;
// Several practicals can illuminate the same receiver. Only their
// overlapping angular lobe can be occluded by the one body projection.
vec3 selectedAxis,directPower;
float alignment(vec3 L){
  return smoothstep(.46,.968,dot(selectedAxis,L));
}
vec3 lampBRDF(vec3 L,vec3 power,float w){
  float nl=dot(norm,L);
  if(nl<=0.)return vec3(0.);
  vec3 ht=normalize(V+L);
  float nh=sat(dot(norm,ht)),vh=sat(dot(V,ht)),cl=min(nl,1.);
  float g=min(1.,a2+w);
  float denom=1.+nh*nh*(g-1.);
#ifdef PAVILLON_SOLID
  // A lathe-cut flange spreads the lamp across the tool marks. As the
  // viewer passes the spools the two lobes rotate around the fixed arbor.
  if(spun||waxed){
    float t=dot(ht,acrossGrain);
    float b=dot(ht,cross(norm,acrossGrain));
    float broad=(waxed?1.83*a2:.084)+w,narrow=(waxed?.711*a2:.0027)+w;
    g=sqrt(broad*narrow);
    denom=g*(nh*nh+t*t/broad+b*b/narrow);
  }
#endif
  float vis=cl*sqrt(nv*nv*(1.-g)+g)+nv*sqrt(cl*cl*(1.-g)+g);
  vec3 f=mix(spec,vec3(.97),pow(sat(1.-vh),5.));
  vec3 sheen=fibre*sqrt(albedo)*cl*pileHighlight(nh,nv,cl);
  vec3 lobe=f*(.5*cl*g/max(.0000001,denom*denom*vis));
#ifdef PAVILLON_SOLID
  if(waxed){
    // At low angles only the intact wax reflects the narrow solar
    // disc. The light reaching the grain passes the finish twice.
    float enter=.96*(1.-pow(1.-cl,5.));
    float leave=.96*(1.-pow(1.-sat(nv),5.));
    return power*(albedo*(cl*enter*leave)+min(vec3(15.),lobe)*coat);
  }
#endif
  return power*(albedo*cl+sheen+min(vec3(15.),lobe));
}
vec3 pointSource(vec3 delta,vec3 flux,float r){
  float rr=r*r;
  float l=max(.00001,dot(delta,delta));
  vec3 axis=delta*inversesqrt(l);
  vec3 light=lampBRDF(dir(axis),flux/(l+rr),rr/l);
  directPower+=light*(alignment(axis)*visitorSource.w);
  return light;
}
// The pressure run has staggered lamps and the tee shares both circuits.
// Fade each emitter at its own throw. Choosing one lamp per fragment left
// hard transverse seams in the floor, especially in the specular lobe.
vec3 bankLight(int index,vec3 p,vec3 refl,float gain){
  vec3 total=vec3(0.);
  ivec2 span=wiring[index];
  for(int i=span.x;i<span.y;i++){
    vec4 lamp=diffuser[i],power=fixturePower[i];
    vec3 d=lamp.xyz-p;
    float d2=dot(d,d),reach=power.w,limit=reach*reach;
    if(d2>=limit)continue;
    float mask=1.-smoothstep((index<2?.253:.39)*limit,limit,d2);
    vec3 axis=d*inversesqrt(max(.00001,d2));
    if(index==2&&i==span.x)mask*=smoothstep(.51,.917,dot(-axis,vec3(-.186,-.91,.36)));
    else if(index>=2)mask*=smoothstep(-.01,.54,-d.z*sign(reach))
      *(.94+.043*sin(7.2*sequenceTime+float(i))-.54*tracking);
    vec3 flux=power.rgb*(mask*gain);
    bool strip=(index==0&&i-span.x>=7)||(index==1&&i-span.x>=9);
    if(strip){
      vec3 line=index==0?vec3(1.,0.,0.):vec3(0.,0.,1.);
      vec3 halfBar=line*(index==0?.335:.353);
      flux*=smoothstep(-.043,.21,d.y);
      if(index==0&&i-span.x==10)flux*=ballast(time+2.37);
      // Split the diffuse integral, and use the nearest point of the
      // fluorescent line for the glancing highlight on a cylinder.
      vec3 a=d-halfBar,b=d+halfBar;
      float ax=max(.015,dot(a,a)),bx=max(.015,dot(b,b));
      vec3 local=basis(norm);
      float matte=sat(dot(local,a)*inversesqrt(ax))/(ax+.016)
        +sat(dot(local,b)*inversesqrt(bx))/(bx+.016);
      // Recessed strips: a tight downlight pool and a longer wet
      // reflection. Keep the strong grazing lobe on the pipework.
      float louvre=smoothstep(.02,.389,d.y*d.y/max(.007,d2));
      vec3 beam=flux*albedo*(.197+.198*louvre)*matte;
      directPower+=beam*(alignment(axis)*visitorSource.w);
      total+=beam;
      vec3 pick=tubeRay(d,refl,line,index==0?.584:.612);
      float dist=max(.015,dot(pick,pick));
      vec3 L=dir(pick*inversesqrt(dist));
      vec3 gleam=lampBRDF(L,vec3(1.),.0043/dist)-albedo*sat(dot(norm,L));
      float weight=hasMirror&&local.y>.97&&p.y<.027?.085:.63;
      total+=flux*(weight/(dist+.076))*max(vec3(0.),gleam);
    }else{
      if(index==1||index==0&&i>=span.x+3)flux*=.763;
      total+=pointSource(d,flux,lamp.w);
    }
    if(index<2&&!strip){
      total+=albedo*flux*.067*glowFalloff(d,.47)*bounce;
      total+=spec*flux*pow(sat(dot(refl,axis)),max(2.,1.6/(rough*rough)))*.89;
    }
  }
  return total;
}
vec3 surfaceNormal(vec3 n,vec2 d){
  vec3 x=dFdx(world),y=dFdy(world);
  vec2 a=dFdx(st),b=dFdy(st);
  vec3 i=cross(y,n),j=cross(n,x);
  vec3 tangent=i*a.x+j*b.x,bitangent=i*a.y+j*b.y;
  float scale=inversesqrt(max(1e-18,max(dot(tangent,tangent),dot(bitangent,bitangent))));
  return normalize(n+sign(dot(n,cross(x,y)))*scale*(d.x*tangent+d.y*bitangent));
}
float upperRoom(vec3 h){
  float opening=smoothstep(4.74,4.90,h.x)*(1.-smoothstep(.92,1.3,h.z));
  return mix(smoothstep(3.12,3.24,h.y),smoothstep(1.99,3.67,h.y),opening);
}
vec3 roomAmbient(vec3 pos,vec3 n){
  if(pos.z< -4.61||pos.x< -3.59&&pos.z<5.45)return vec3(.381,.419,.511)*(.78+.36*n.y);
  vec3 key=vec3(-.81,1.53,-4.606);
  bool laundry=pos.z>1.98;
  if(laundry)key=vec3(-1.71,1.715,3.66);
  key+=upperRoom(pos)*vec3(.56,3.42,0.);
  vec3 light=key-pos;
  float solid=1./(1.+dot(light,light)*(laundry?.322:.142));
  float sky=.1+.9*sat(dot(n,normalize(light))+.09);
  vec3 energy=vec3(.031,.016,.011)+solid*vec3(.059,.039,.022);
  energy+=solid*sky*vec3(.263,.261,.243);
  return energy;
}
// Irradiance of an equal-area disc. 'area' is the emitting area / pi
// and facing is the source-facing component of the displacement. Both
// cosines go to zero at grazing angles, including under the window sill.
float openingLight(vec3 d,vec3 n,float facing,float area){
  float rr=dot(d,d);
  return area*max(0.,dot(n,d))*max(0.,facing)/(max(.04,rr)*(rr+area));
}
#ifdef PAVILLON_SOLID
// Project the fittings onto the wallpaper from the finite opal globe.
// The receiver and the fittings share the cabinetmaker's wall frame
// (distance along the wall, height above the upstairs floor).
float mountingShadow(vec2 p,vec2 toLamp,vec2 centre,vec2 halfSize,float depth){
  vec2 q=abs(p+toLamp*depth-centre)-halfSize;
  float blur=.001+.192*depth/1.185;
  return 1.-smoothstep(-blur,blur,max(q.x,q.y));
}
float galleryShadow(vec3 h){
  vec2 p=vec2(-h.z,h.y-3.24);
  vec2 toLamp=(vec2(2.45,2.49)-p)/1.185;
  float cover;
  if(p.x<1.92){
    cover=mountingShadow(p,toLamp,vec2(1.44,1.367),vec2(.217,.223),.028);
    vec2 tray=abs(p+.084*toLamp-vec2(1.44,1.344));
    float edge=max(tray.x-.184,abs(tray.y-.074)-.054);
    cover=max(cover,1.-smoothstep(-.015,.015,edge));
    vec2 tag=abs(p+.057*toLamp-vec2(1.44,1.099));
    edge=max(abs(tag.x-.134)-.016,tag.y-.06);
    cover=max(cover,.78*(1.-smoothstep(-.012,.012,edge)));
    cover=max(cover,mountingShadow(p,toLamp,vec2(.978,1.108),vec2(.045,.053),.019));
  }else if(p.x<2.68){
    cover=1.-smoothstep(.163,.182,length(p+.049*toLamp-vec2(2.224,1.704)));
  }else{
    cover=mountingShadow(p,toLamp,vec2(3.654,1.594),vec2(.319,.2545),.041);
    cover=max(cover,mountingShadow(p,toLamp,vec2(3.036,1.469),vec2(.205,.197),.041));
    cover=max(cover,mountingShadow(p,toLamp,vec2(3.036,1.804),vec2(.202,.0965),.041));
  }
  return 1.-cover;
}
#endif
// Project the red liquid and the clear upper wall along each window key.
// A pressed glass has several narrow folds in its solar image. The red
// footprint ends at the meniscus, but the white rim casts farther.
vec3 glassFocus(vec3 total,vec2 delta,vec3 source,float lit){
  vec2 axis=-normalize(source.xz);
  float along=dot(delta,axis),across=dot(delta,vec2(-axis.y,axis.x));
  float rise=along*source.y/length(source.xz);
  float aa=min(.006,.56*fwidth(across));
  float border=abs(across);
  float width=.032+rise*.092;
  float wall=smoothstep(-.012,.007,rise)*(1.-smoothstep(.11,.126,rise));
  float wet=smoothstep(-.004,.018,rise)*(1.-smoothstep(.056,.078,rise));
  float shadow=wall*lit*(1.-smoothstep(width-aa,width+.002+aa,border));
  float taper=border/max(width,.025);
  float angle=across*(216.+622.*rise)+sin(127.*rise+across*77.)*.462+rise*12.;
  float rib=pow(abs(cos(angle)),8.)*(1.-smoothstep(.0018,.006,aa));
  float focus=border-.016*sin(46.*rise)-.003*sin(angle*.573);
  float seam=1.-smoothstep(.0008,.0041+aa,abs(focus));
  float glint=1.-smoothstep(.0015,.0032+aa,abs(border-width+.002));
  float lip=.115-.011*taper*taper-.002*sin(angle);
  float rim=1.-smoothstep(.0002,.0029+aa,abs(rise-lip));
  float gather=.52+.57*pow(abs(cos(angle*1.24)),2.);
  vec3 flash=vec3(1.564,1.181,.672)*(.46*glint+.63*rim+.36*seam)*gather;
  vec3 ruby=vec3(2.039,.022,.008)*(.136+.73*rib+.64*seam+.172*glint)*(1.17-.53*taper);
  return mix(total,total*mix(vec3(.78),vec3(.396,.082,.084),wet)+mix(flash,ruby,wet),shadow);
}
vec3 windowReturn(vec3 c,vec3 ray){
  bool laundry=c.z>1.928;
  vec3 d=laundry?ray.zyx:ray;
  vec3 p=laundry?c.zyx:c;
  float t=((laundry?-1.69:-4.59)-p.z)/min(d.z,-1e-5);
  vec2 hit=p.xy+t*d.xy;
  float top=upperRoom(c)*3.24;
  vec2 v=hit-vec2(laundry?3.65:top>0.?-.23:-.812,top+(laundry?1.707:top>0.?1.669:1.2));
  vec2 ed=(laundry?vec2(1.21,.697):top>0.?vec2(1.284,.86):vec2(2.18,1.211))-abs(v);
  float w=.016+rough*rough*abs(t);
  float panel=smoothstep(-w,w,min(ed.x,ed.y))*(1.-smoothstep(-.075,.016,d.z));
  float bars=smoothstep(.012,.048+w,abs(fract(v.x*.948)-.5));
  vec3 color=mix(vec3(.36,.44,.213),vec3(2.42,2.11,1.67),smoothstep(-.29,.39,ray.y));
  return panel*color*mix(.7,1.,bars)+vec3(.116,.078,.054)*(.85+.49*ray.y);
}
// The chrome tap and shower head see the sun on the opposite tiles,
// even when that wall is behind the camera. Intersect the reflected
// ray with the bathroom shell, then use the real shadow maps at that
// receiver. The estimate only covers the housing of the room.
vec3 tapReflection(vec3 h,vec3 ray,vec3 sky){
  vec3 face=mix(vec3(-2.261,3.245,-4.534),vec3(2.342,6.28,-.826),step(vec3(0.),ray));
  vec3 t=abs(face-h)/max(abs(ray),vec3(.00001));
  float reach=min(t.x,min(t.y,t.z));
  vec3 hit=h+reach*ray;
  bool horizontal=t.y==reach;
  vec3 axis=horizontal?vec3(0.,1.,0.):t.x==reach?vec3(1.,0.,0.):vec3(0.,0.,1.);
  vec3 inside=-sign(ray)*axis;
  vec3 receiver=world+dir(hit-h+.014*inside);
  float a=noon(receiver,hit,false)*sat(dot(dir(inside),afternoon));
  float b=laundryLight(receiver,hit,false)*sat(dot(dir(inside),sideKey));
  float spread=.024+reach*rough*rough;
  float band=1.-smoothstep(.059,.07+spread,abs(hit.y-4.86));
  vec3 wall=mix(vec3(.196,.087,.048),vec3(.336,.241,.148),band);
  if(horizontal)wall=ray.y>0.?vec3(.288,.219,.156):vec3(.247,.195,.147);
  if(t.z==reach&&ray.z>0.){
    vec2 door=vec2(.54,1.09)-abs(hit.xy-vec2(.275,4.33));
    wall=mix(wall,vec3(.03,.02,.015),smoothstep(-spread,spread,min(door.x,door.y)));
  }
  vec3 room=wall*(vec3(.58,.55,.529)+vec3(6.52,5.66,4.2)*a+vec3(3.91,2.85,1.96)*b);
  if(t.z==reach&&ray.z<0.){
    vec2 e=vec2(1.284,.854)-abs(hit.xy-vec2(-.235,4.909));
    float open=smoothstep(-spread,spread,min(e.x,e.y));
    room=mix(room,sky*vec3(1.187,1.32,1.468),open);
  }
  // At the basin the white tap deck fills the lower hemisphere.
  if(h.x>1.56&&h.z< -3.87&&h.y<4.32){
    vec2 china=h.xz+ray.xz*(4.105-h.y)/min(-.001,ray.y);
    float bowl=1.-smoothstep(.83,1.06,length((china-vec2(1.934,-4.247))/vec2(.35,.28)));
    room=mix(room,vec3(.531,.424,.329),bowl*step(ray.y,-.019)*step(4.105,h.y));
  }
  return room;
}
// Fine drag marks follow the back feet of a chair when it is pulled
// out. Filter the scratches at distance so they cannot turn into sparks.
float chairWear(vec2 p,vec2 back,float chatter,float footprint){
  vec2 q=vec2(dot(p,vec2(back.y,-back.x)),dot(p,back));
  float run=smoothstep(-.35,-.04,q.y)*(1.-smoothstep(.25,.51,q.y));
  float track=abs(abs(q.x+q.y*(.037*q.y-.046))-.185);
  float heel=exp(-132.*track*track);
  float score=1.-smoothstep(.0006,.0036+footprint,abs(track-.018*(.4+chatter)));
  return run*(.52*heel+score*(.0034/(.0034+footprint)));
}
void main(){
  if(orbitOpening(house))discard;
  if(fromOrbit){
    // The backstage passage and the side rooms share a projection, but
    // only the two service openings connect them. A wide view can see a
    // green jamb and the private changing suite at the same time.
    float t=clamp((34.09-eyePoint.x)/max(.0001,world.x-eyePoint.x),0.,1.);
    vec2 jamb=mix(eyePoint.yz,world.yz,t);
    if(jamb.x>-.36||min(abs(jamb.y+55.62),abs(jamb.y+77.12))>.74)discard;
  }
  int k=int(mat.x);
  waxed=k==44&&mat.y<76.;
  coat=1.;
  bool voile=k==5&&mat.w>=40.&&mat.w<=43.;
  bool blade=k==49||k==50;
  bool washing=k==6&&mat.w==45.;
#ifdef OPAQUE_LENS
  float mask=1.;
#else
  if(mirrored&&world.y<planeY+.009)discard;
  float mask=cutCoverage(k,st);
  if(!voile&&k!=25&&mask<.36)discard;
#endif
  vec3 original=normalize(N);
  vec3 h=house,c=roomCoordinates(h);
  V=normalize(eyePoint-world);
  if(dot(original,V)<0.)original=-original;
  vec3 normalLocal=basis(original);
#ifdef PAVILLON_SOLID
  if(k==39){
    result=vec4(pressedGlass(h,normalLocal,basis(V),st,tint.a),1.);
    return;
  }
#endif
  vec3 pigment=tint.rgb;
  rough=mat.y/255.;metal=mat.z/255.;
  int layer=k>=47?k:k==46?19:k==43||k==44?int(mat.w):k==45?19:k>=40&&k<=42?k-24:k<16?k:k==23?24:k==29?6:k==30||k==35||k==36?11:k==25?8:k==26?0:10;
  vec2 uvBase=k==41&&mat.w==78.?st.yx:st;
  vec3 swatch=cloth(layer,uvBase);
  vec3 reliefTex=fabricSample(relief,layer,uvBase);
  vec2 gradient=2.*reliefTex.rg-1.;
  float grain=signalNoise(floor(st*524.));
  float abrasion=0.;
  float waterCover=0.;
#ifdef PAVILLON_LIT
  if(k==14){
    vec3 sky=pow(swatch,vec3(2.2))*vec3(2.21,2.09,2.19);
    if(mat.w==9.)sky*=mix(.53,1.,smoothstep(.01,.258,tint.a))*(.89+.11*sat(dot(normalLocal,normalize(vec3(-.49,.29,1.)))));
    result=vec4(sky,1.);
    return;
  }
  if(k==18){
    float power=tint.a*40.;
    power*=1.-.56*returnCircuit(h);
    if(abs(h.z-22.53)<.055&&abs(h.y-1.94)<.021&&abs(h.x-.02)<.59)power*=ballast(time+2.37);
    result=vec4(pigment*power,1.);
    return;
  }
  if(k==31){result=vec4(pigment*.012,1.);return;}
#endif
#if !defined(OPAQUE_LENS) && !defined(PAVILLON_TRANSPARENT)
  if(k>=47){
    if(blade){
      // Store coverage in the third relief channel and unassociate
      // filtered colour before applying the per-sprig tint.
      swatch=min(vec3(.95),swatch/max(.36,reliefTex.b));
      gradient*=.203;
      reliefTex.b=.5;
      // The curved wax layer reflects the sky more strongly on the
      // leaves at the tips. Inner leaves lose the sky between branches.
      rough+=.096*(.42-swatch.g)-.131*sat(openness*tint.r);
      pigment*=vec3(.94,.886,.975);
    }else if(k==51){
      pigment*=.52+.48*tint.a;
      vec3 verge=texture(noiseMap,h.xz*vec2(.142,.22)+.31).rgb;
      swatch*=mix(vec3(.756,.823,.831),vec3(1.168,1.105,1.046),smoothstep(.217,.768,verge.g));
      swatch=mix(swatch,vec3(.358,.424,.236),.157);
      gradient*=.326;
    }else if(k==52){
      // Recess the backing below the outer sprays of privet. Preserve
      // pockets of dark stems within the soft, filtered foliage texture.
      float canopy=texture(noiseMap,(h.xy+h.zy*vec2(.827,.376))*.535).g;
      float pocket=smoothstep(.26,.566,swatch.g+.257*(canopy-.5));
      pigment*=mix(vec3(.357,.491,.439),vec3(.85,.826,.912),smoothstep(.0,1.56,st.y));
      pigment*=mix(.484,1.16,pocket);
      gradient*=.513;
      rough+=.074*(1.-pocket);
    }else if(k==47){
      // Damp clay between courses and pale mineral dust on the convex
      // tiles. Layer broad discolouration over the small firing defects.
      vec3 chalk=texture(noiseMap,h.xz*vec2(.397,.591)+.35*h.y).rgb;
      float dust=smoothstep(.53,.81,.62*chalk.g+.39*swatch.r);
      swatch=mix(swatch*vec3(.942,.918,.952),vec3(.773,.557,.411),.224*dust);
      swatch*=.805+.287*chalk.r;
      swatch*=vec3(1.029,.936,.913);
      gradient*=.332;
      rough+=.11*dust;
    }else{
      float worn=texture(noiseMap,vec2(h.x+h.z,h.y)*vec2(.742,.117)).g;
      pigment*=.934+.114*worn;
      gradient*=.483;
    }
    pigment*=pow(swatch,vec3(2.2));
  }else
#endif
#ifdef PAVILLON_SOLID
  if(k==16){
    vec3 ink=texture(labels,st).rgb;
    // Keep blue pen strokes legible in the shutter stripes. Their
    // coverage is mixed with the paper in the filtered label atlas.
    if(st.x<.586&&st.y>.617){
      vec3 sheet=vec3(.959,.918,.835);
      vec3 dye=max(vec3(0.),sheet-ink);
      ink=max(vec3(.024,.062,.121),sheet-1.91*dye);
      pigment*=vec3(.812,.902,1.02);
    }
    pigment*=pow(ink,vec3(2.2));
    gradient*=.08;
  }else
#endif
  if(k==5){
    pigment*=mix(.67,1.,swatch.r);
    gradient*=.11;
#ifdef PAVILLON_SOLID
  }else if(k==43||k==44||k==45){
    // The amber varnish is thinner on the ends of the parquet. A
    // polished lane has developed in the middle of the tiled kitchen.
    pigment*=pow(swatch,vec3(2.2))*(.812+.314*tint.a);
    float polish=exp(-1.47*c.x*c.x)*smoothstep(.58,2.64,c.z);
    if(k==43){
      gradient*=.146;
      rough+=.046*(tint.a-.5)-.047*polish+.062*(.62-swatch.g);
    }else if(k==44){
      if(waxed){
        // A clear layer over the pores. Buffing follows the boards,
        // while wear on the way to the garden crosses block boundaries.
        vec4 polishMark=texture(noiseMap,c.xz*vec2(.549,.762));
        vec4 pores=texture(noiseMap,st*vec2(.93,13.31));
        float trail=c.x+.263*c.z+.64*smoothstep(1.28,4.55,-c.z)-.25+.23*(polishMark.b-.5);
        float usePath=exp(-1.04*trail*trail);
        vec2 table=c.xz+vec2(.763,.347);
        float footprint=min(.036,length(fwidth(c.xz)));
        float wear=chairWear(table+vec2(.625,.754),vec2(-.535,-.845),polishMark.g,footprint)
          +chairWear(table+vec2(.936,-.028),vec2(-.985,-.175),polishMark.g,footprint)
          +chairWear(table+vec2(.478,-.841),vec2(-.664,.748),polishMark.g,footprint);
        abrasion=sat(.12+.24*polishMark.g+.38*usePath+.534*wear+.295*(pores.r-.5));
        gradient*=vec2(.053,.121);
        gradient.y+=.023*(pores.r-.5)+.008*(pores.a-.5);
        rough+=.009+.105*abrasion+.049*(tint.a-.52)+.079*(polishMark.r-.52)
             +.054*(.45-swatch.g)+.03*(pores.b-.52);
        coat=.79-.52*abrasion;
        pigment*=vec3(.914,.99,1.068)*(.906+.139*polishMark.r+.074*abrasion);
      }else{
        gradient*=.086;
        rough+=.086*(tint.a-.5)+.082*(.456-swatch.g);
      }
    }else gradient*=.861;
  }else if(k>=40&&k<=42){
    pigment*=pow(swatch,vec3(2.2));
    gradient*=k==41?.129:k==40?.056:.171;
    if(k==41&&mat.w==78.)gradient=gradient.yx;
    if(k==40)rough+=.08*(swatch.r-.79)+.03*(grain-.5);
#endif
  }else if(k<16){
    pigment*=pow(swatch,vec3(2.18));
    if(k==1){
      gradient*=mix(.022,.124,smoothstep(.25,.57,rough));
      pigment=mix(pigment,tint.rgb*.614,.128);
      if(mat.w==128.){
        // Palms polish the crown. The underside retains more of the
        // old amber varnish and a fine deposit in the turned recess.
        float crown=smoothstep(-.25,.78,normalLocal.y);
        float ring=sin(371.*st.y+4.3*swatch.g+1.6*swatch.b);
        pigment*=mix(vec3(.89,.834,.809),vec3(1.11,1.16,1.19),crown)*(1.+.021*ring);
        gradient.y+=.013*ring;
        rough+=.043-.086*crown+.03*(swatch.g-.5);
      }
      if(mat.w==126.){
        // The middle of each tread is burnished. Dirt stays in the
        // open pores along the edges, under the two stair strings.
        vec3 wear=texture(noiseMap,st*vec2(1.63,9.81)).rgb;
        float lane=1.-smoothstep(.07,.578,abs(h.x-5.62+.084*(wear.r-.5)));
        float touch=lane*smoothstep(-.24,.72,normalLocal.y);
        float pore=smoothstep(.38,.86,wear.g)*(1.-swatch.g);
        pigment*=mix(vec3(.886,.84,.794),vec3(1.065,1.09,1.137),touch);
        pigment*=1.-.139*pore;
        gradient+=.042*(wear.gb-.5);
        rough+=.093*(wear.g-.5)+.043*pore-.077*touch;
      }
      if(mat.w==7.){
        // The oak is warm but its lacquer is clear. Smears at place
        // settings broaden the reflection without blurring the grain.
        float touch=texture(noiseMap,c.xz*vec2(.584,.846)).r;
        pigment*=vec3(.61,.693,.72);
        rough+=.036+.069*(touch-.5);
      }
    }
    if(k==3||k==4)gradient*=.303;
    if(k==0){
      pigment=mix(pigment,tint.rgb,.64);
      gradient*=.34;
    }
    if(washing){
      // Optical brightener in the white linen. In the folds the visible
      // face receives cool fill while the warm lamp shines through it.
      pigment*=vec3(.692,.833,1.099);
      gradient*=.091;
    }
    if(k==7)gradient*=.56;
    if(k==10)gradient*=.163;
    if(k==8){pigment*=1.48;gradient*=.324;}
    if(k==12){
      // A thin waxy leaf takes its shape from the bend, with softer
      // texture relief than masonry. Keep the underside cool in shade.
      gradient*=mat.w==0.?.235:.31;
      pigment*=vec3(1.51,1.59,1.55);
      rough+=.062*(1.-swatch.g);
      if(mat.w==103.)gradient*=.418;
    }
  }else{
    pigment*=mix(vec3(1.),pow(swatch,vec3(2.2)),k==23||k==35||k==36?.82:.159);
    gradient*=k==23?1.53:k==26?.39:k==35?.98:k==25?.45:.092;
  }
#ifdef PAVILLON_SOLID
  if(k==35&&mat.w==130.){
    vec3 bark=texture(noiseMap,st*vec2(1.84,.216)).rgb;
    float crease=1.-smoothstep(.286,.45,bark.g+.16*(swatch.g-.56));
    pigment*=vec3(1.103,.99,.818)*(.768+.538*bark.r-.33*crease);
    gradient.x+=.43*(bark.r-.5)-.08*crease;
    rough+=.044*(bark.g-.5);
  }
  if(k==30&&mat.w==131.){
    vec3 loam=texture(noiseMap,st*1.78).rgb;
    pigment*=mix(vec3(.443,.463,.377),vec3(1.083,1.076,.987),smoothstep(.26,.65,loam.g))
      *(.751+.476*grain);
    gradient+=.41*(loam.rb-.5);
  }
  if(k==27&&mat.w==130.){
    // Painted double stripe across the mould parting line on the lawn ball.
    float lat=abs(st.y-.5)*3.14159265,aa=clamp(.65*fwidth(lat),.001,.06);
    float band=1.-smoothstep(.022-aa,.022+aa,abs(lat-.074));
    pigment=mix(pigment,vec3(.87,.675,.314),band)*(.96+.084*grain);
    pigment*=.73+.27*smoothstep(0.,.009+aa,lat);
    rough+=.063*band;
  }
  if(k==27&&mat.w==129.){
    float angle=(st.y-.5)*3.14159265;
    float latitude=abs(angle-.058);
    float aa=clamp(.65*fwidth(angle),.001,.053);
    float band=1.-smoothstep(.058-aa,.058+aa,abs(latitude-.247));
    float seam=1.-smoothstep(.003,.012+aa,abs(angle));
    pigment=mix(pigment,vec3(.864,.78,.62),band)*(.96+.069*grain-.33*seam);
    rough+=.058*band+.118*seam;
  }
  if(k==32&&mat.w==127.){
    // Colour drains towards the papery fringe and concentrates at the
    // fold. Fade the forked veins once the spacing drops below a pixel.
    float fold=abs(2.*st.x-1.),t=st.y;
    float phase=t*5.7-1.05*fold+.18*fold*fold;
    float groove=abs(fract(phase+.5)-.5);
    float width=clamp(fwidth(phase),.01,.5);
    float veins=(1.-smoothstep(.013,.06+width,groove))*(1.-smoothstep(.12,.48,width));
    veins=veins*(1.-fold)*.56+(1.-smoothstep(.02,.105,fold));
    float blush=smoothstep(.04,.79,t);
    float border=smoothstep(.758,.998,max(fold,t));
    pigment*=mix(vec3(.69,.521,.52),vec3(1.09,1.075,1.067),blush);
    pigment+=vec3(.078,.062,.047)*(border+.92*veins+.24*grain)*(.39+.61*blush);
    gradient+=vec2(.064*sign(st.x-.5)*veins,.013*(grain-.5));
    rough+=.079*border;
  }
  if(k==26&&h.z< -3.22&&h.z> -4.83&&h.y>3.899&&h.y<5.976&&abs(h.x+.235)<1.52){
    // The sill has been wiped along its length. Dirt caught against
    // the putty remains as broken grey streaks on the external face.
    vec2 q=abs(normalLocal.y)>.58?h.xz:h.yx+vec2(.083,.41)*h.z;
    vec3 worn=texture(noiseMap,q*vec2(.782,3.76)).rgb;
    float grit=smoothstep(.59,.883,worn.r*.84+.28*grain);
    float ledge=1.-smoothstep(.007,.084,abs(h.y-4.013));
    float weather=sat(.17+.67*ledge+.29*smoothstep(4.20,4.62,-h.z));
    pigment*=vec3(.916,.861,.791)*mix(vec3(1.),vec3(.444,.314,.224),weather*grit);
    rough+=weather*(.19*grit+.17*(worn.g-.46));
    gradient+=.038*(worn.gb-.5);
  }
#endif
  rough=clamp(rough+(reliefTex.b-.51)*.112,.065,.97);
  fibre=k==23?.39:k==4||k==6||k==29?.23:k==22?.33:0.;
#ifdef PAVILLON_SOLID
  if(k==29){
    vec3 nap=texture(noiseMap,st*vec2(1.45,.823)).rgb;
    gradient+=.046*(nap.gb-.5);
    fibre=.26+.107*nap.r;
    pigment*=vec3(1.03,.936,.896)*(.795+.308*nap.g);
  }
  if(k==2&&mat.w>=3.){
    // Moulded edges and joints are geometry on the octagonal tiles.
    // Glaze pools over the lip and shows an irregular reflected image.
    vec3 wave=texture(noiseMap,st*.819).rgb;
    gradient=.089*gradient+.043*(wave.rg-.5);
    float wear=smoothstep(.42,.81,wave.b);
    rough+=.052*(tint.a-.52)+.056*(wear-.42);
    pigment*=vec3(.956,.995,1.035)*(.923+.15*tint.a+.061*(wave.g-.53));
    // Drying patches beside the bath lip and the two edges of the mat.
    // Keep the continuous glaze between the existing separate droplets.
    vec2 tub=(h.xz+vec2(1.178,2.184))*vec2(3.12,1.47);
    vec2 matRim=max(abs(h.xz-vec2(1.562,-3.512))-vec2(.482,.31),vec2(0.))*vec2(5.2,5.4);
    float spray=min(dot(tub,tub),dot(matRim,matRim));
    waterCover=(1.-smoothstep(.10,.99,spray+.573*(wave.g-.5)))*(.33+.47*wave.r);
    gradient*=1.-.44*waterCover;
    rough=mix(rough,.108,waterCover);
    pigment*=1.-.112*waterCover;
  }else if(k==2||k==42){
    vec2 grid=st*4.;
    vec2 p=fract(grid);
    vec2 gap=min(p,1.-p);
    vec2 footprint=max(fwidth(grid),vec2(.002));
    float f=min(.04,.43*max(footprint.x,footprint.y));
    float edge=k==42?.009:mat.w==1.?.0064:.005;
    float tile=1.-ironwork(grid,vec2(2.*(edge+.001)),footprint);
    vec2 roll=(1.-smoothstep(vec2(edge),vec2(.026+f),gap))*sign(p-.5);
    roll*=1.-smoothstep(vec2(.019),vec2(.066),footprint);
    float pick=signalNoise(floor(grid));
    gradient=gradient*.164+(roll*.49+.014*(p-.5))*tile;
    pigment*=mix(vec3(.475,.427,.361),vec3(.947+.101*pick),tile);
    rough=mix(.92,rough*(.965+pick*.11),tile);
    if(k==2&&mat.w==1.){
      vec3 crazing=texture(noiseMap,st*1.98).rgb;
      // A slightly convex meniscus softens and bends the window image
      // on each wall tile. Glaze stops at the creamy recessed grout.
      gradient+=tile*(.034*(p-.5)+.024*(crazing.gb-.5));
      pigment=mix(vec3(.387,.316,.252),pigment*(.89+.096*crazing.r),tile);
      rough+=.047*tile*(crazing.b-.58);
    }
  }else if(k==46){
    vec3 crumb=texture(noiseMap,st*vec2(.87,1.12)).rgb;
    float crust=.58*swatch.r+.29*swatch.g+.16*crumb.g;
    if(mat.w==85.){
      float hole=smoothstep(.28,.466,crust-.188*crumb.b);
      pigment=tint.rgb*vec3(.96,.864,.646)*(.43+.57*hole)*(.69+crumb.r*.53);
      gradient+=.36*(crumb.gb-.5);
    }else{
      float toasted=smoothstep(.343,.868,crust);
      pigment=tint.rgb*mix(vec3(.233,.068,.018),vec3(.911,.533,.172),toasted);
      pigment+=vec3(.315,.284,.219)*smoothstep(.782,.89,swatch.g+.134*crumb.r);
      gradient+=.24*(crumb.gb-.5);
    }
    gradient+=.51*(reliefTex.rg-.5);
  }else if(k==22){
    peachSkin(c,grain,pigment,gradient,rough);
  }
#endif
  // Grating (25) uses the transparent pass but still takes the wet
  // finish from the adjoining pipework and corridor tiles.
  float dampness=0.;
  vec3 pitting=vec3(0.);
#if defined(PAVILLON_SOLID) || defined(PAVILLON_TRANSPARENT)
  bool wetRun=h.z>5.74&&h.y<2.49&&!onStage(h);
  if(wetRun&&(k==35||k==2||k==26||k==7||k==8||k==10||k==24||k==25)){
    bool bare=k==7||k==8||k==10||k==25;
    dampness=serviceFinish(world,original,k==2,bare,k==7,pigment,metal,rough,pitting);
#ifdef PAVILLON_SOLID
    // The spill and damp meshes sit 2.5 and 2.1 mm above the slab.
    // Their own outline defines the waterline. The underlying grit and
    // the recessed grout cannot break up the reflection on that film.
    if(k==2&&mat.w==0.&&mat.y<38.&&original.y>.97&&h.y>.0016&&h.y<.005){
      // Reapply serviceFinish's ground tint at full wetness.
      pigment*=(1.-.208-.185)/(1.-.208-.185*dampness);
      dampness=waterCover=1.;
      rough=mat.y/255.;
      pitting*=.18;
    }
#endif
    gradient*=1.-.86*dampness;
  }
#endif
#ifdef PAVILLON_SOLID
  if(k==10&&mat.w==108.){
    float freq=st.x/.0038+st.y;
    float width=fwidth(freq);
    float groove=sin(freq*6.2831853)*(1.-smoothstep(.14,.56,width));
    gradient.x+=.326*groove;
    pigment*=1.-.132*max(0.,-groove);
    rough+=.083*smoothstep(.12,.54,width);
  }
  if(k==28&&mat.w==105.){
    gradient*=.29;
    rough=clamp(rough+.038*(grain-.5),.108,.198);
  }
#elif defined(PAVILLON_LIT)
  if(k==17){
    gradient*=.023;
    rough=.108;
  }
#endif
  norm=surfaceNormal(original,gradient);
#if defined(PAVILLON_SOLID) || defined(PAVILLON_TRANSPARENT)
  if(wetRun)norm=normalize(norm+pitting-original*dot(original,pitting));
#endif
#ifdef PAVILLON_SOLID
  if(waxed){
    vec3 u=cross(dFdy(world),original)*dFdx(st.x)+cross(original,dFdx(world))*dFdy(st.x);
    acrossGrain=cross(norm,u)*inversesqrt(max(1e-18,dot(u,u)));
  }
  if(waxed||k==2||k==10||k==28){
    // Integrate unresolved slopes in squared GGX width. A moulded edge
    // should lose its pinpoint glint before the body of the tile does.
    vec3 a=dFdx(norm),b=dFdy(norm);
    float variance=min(.062,.092*max(dot(a,a),dot(b,b)));
    float width=rough*rough;
    rough=sqrt(sqrt(min(1.,width*width+variance)));
  }
  spun=k==10&&mat.w==84.;
  if(spun){
    vec2 hub=vec2(12.78+.168*sign(h.x-12.78),4.674);
    vec2 radial=h.xy-hub;
    float spin=length(radial);
    float fine=1.-smoothstep(.000091,.00057,fwidth(spin));
    float grainCut=sin(5942.*spin+sin(spin*471.));
    float tooling=(.029+.033*grainCut)*fine;
    acrossGrain=dir(vec3(normalize(radial),0.));
    norm=normalize(original+acrossGrain*tooling);
    pigment=tint.rgb*(.772+.026*grainCut*fine+.013*(grain-.5));
    rough=.37+.018*grainCut*fine;
  }
#endif
  vec3 localN=basis(norm);
  nv=max(.012,dot(norm,V));
  vec3 R=reflect(-V,norm),r=basis(R);
  bool workshop=onStage(h);
  bool overStreet=h.z< -7.4&&h.y>6.77;
  bool passage=!workshop&&h.z>5.74;
  bool setYard=h.x>6.35&&h.x<31.98&&h.y>3.16&&h.y<6.75&&h.z<-.632;
  bool outdoors=setYard||h.z< -4.634||(h.z<5.67&&(h.x< -3.6||h.z>2.05&&h.x< -1.835&&h.y<3.06));
  vec3 incident=workshop?vec3(.044,.055,.082):passage?vec3(.019,.024,.025):roomAmbient(c,localN);
  if(developed){
    float visibility=footPrint(h,normalLocal);
    if(outdoors){
      // Sky fill only where geometry falls outside the measured fields.
      // Crossfade the overlapping hedges without reading across lobes.
      if(h.y<6.76){
        vec3 sky=vec3(.381,.419,.511)*(.78+.36*localN.y);
        if(h.z< -9.63){
          vec3 edge=min(h-vec3(-29.76,-2.,-31.92),vec3(32.47,6.33,-9.62)-h);
          float covered=smoothstep(0.,.81,min(edge.x,min(edge.y,edge.z)));
          incident=mix(incident,.122*sky+.857*streetField(h,localN),covered);
        }else if(h.z> -5.25&&h.x< -1.08){
          vec3 edge=min(h-vec3(-11.73,-2.,-5.25),vec3(-1.02,6.52,8.19)-h);
          float covered=smoothstep(0.,.54,min(edge.x,min(edge.y,edge.z)));
          incident=mix(incident,.144*sky+.82*yardField(h,localN),covered);
        }
        vec3 inset=min(h-vec3(-7.17,-2.,-11.84),vec3(7.25,5.945,-4.41)-h);
        float gathered=smoothstep(0.,.75,min(inset.x,min(inset.y,inset.z)));
        if(gathered>0.)incident=mix(incident,.174*sky+.81*gardenField(h,localN),gathered);
      }
      incident*=visibility;
    }else{
      vec3 fieldLight;
      float coverage=1.;
      if(storeRoom(h))fieldLight=storeField(h,localN);
      else if(workshop){
        fieldLight=stageField(h,localN);
        vec3 edge=min(h-vec3(-1.24,-1.,5.22),vec3(34.06,9.16,13.93)-h);
        coverage=smoothstep(0.,.59,min(edge.x,min(edge.y,edge.z)));
      }else if(passage&&h.x>1.24&&h.z>12.46)fieldLight=returnField(h,localN);
      else if(passage)fieldLight=trunkField(h,localN);
      else if(h.x>6.35)fieldLight=setsField(h,localN);
      else fieldLight=homeField(h,localN);
      // Partial chromatic adaptation to the daylight falling on cream
      // walls. Deep red light from the terracotta should tint the ceiling
      // without also turning the shade under the sofa into orange velvet.
      if(!workshop&&!passage){
        float energy=luminance(fieldLight);
        if(c.y<3.07&&c.z<1.985&&c.x<4.87){
          fieldLight=.787*(fieldLight*vec3(.748,.791,.846)+energy*vec3(.184,.229,.275));
          // Daylight through the open leaf reaches the side of the
          // settee. The red parquet still supplies the overhead return.
          vec3 leaf=vec3(-1.34,1.43,-4.607)-c;
          fieldLight+=vec3(.093,.134,.185)*openingLight(leaf,localN,-leaf.z,.681)*bounce;
          if(fibre>0.){
            // Woven surfaces pick up the broad reflection of the sky
            // in the wax below the open door, including the side of
            // the pile facing away from the aperture.
            vec3 floorPatch=vec3(.14,.004,-.97)-c;
            float clothReturn=openingLight(floorPatch,localN,-floorPatch.y,1.68);
            fieldLight+=vec3(.629,.509,.408)*clothReturn*bounce;
          }
        }else if(c.y>3.22&&c.z<-.747&&abs(c.x)<2.42){
          // The casement and the sunlit strip beside the vanity face
          // different ways. Let warm tile illuminate the front wall
          // below the sill, where the sky itself cannot reach.
          vec3 sky=vec3(-.235,4.909,-4.612)-c;
          vec3 tile=vec3(2.342,4.15,-3.04)-c;
          vec3 wash=vec3(.267,.309,.349)*openingLight(sky,localN,-sky.z,1.54)
            +vec3(1.69,.706,.274)*openingLight(tile,localN,tile.x,.539);
          float fill=.799+(.199+.138*smoothstep(3.28,3.94,c.y))*bounce;
          fieldLight=fill*(fieldLight*vec3(.738,.862,.921)+energy*vec3(.17,.24,.325))
            +bounce*wash;
        }else{
          fieldLight=fieldLight*vec3(.641,.783,.862)+energy*vec3(.294,.369,.487);
          if(c.y>3.24&&c.x>2.49){
            // Paired ceiling returns by the stair, clear of the rooms
            // on the other side of the partitions.
            vec3 a=vec3(3.69,6.079,-2.45)-c,b=vec3(4.08,6.079,3.36)-c;
            float sky=openingLight(a,localN,a.y,1.99)+openingLight(b,localN,b.y,1.99);
            fieldLight+=vec3(.124,.227,.334)*sky*bounce;
          }
        }
      }
      float base=workshop?.23:passage?.09:.147;
      incident=mix(incident,base*incident+fieldLight*(workshop?.97:passage?.537:1.04),coverage)*visibility;
    }
  }
  if(setYard)incident+=vec3(.27,.32,.37)*(.73+.27*localN.y);
  incident*=openness;
  albedo=pigment*(1.-metal);
#ifdef PAVILLON_TRANSPARENT
  if(k==20&&(mat.w==75.||mat.w==107.)){
    waterCover=1.;
    albedo=vec3(0.);
  }
#endif
  spec=mix(vec3(mix(.042-.017*dampness,.02006,waterCover)),pigment,metal);
  a2=rough*rough;a2*=a2;
  vec3 sum=incident*(albedo+sqrt(albedo)*fibre*pileReturn(nv))*(.156+.844*bounce);
  directPower=vec3(0.);
  vec3 toSource=basis(visitorSource.xyz-world);
  selectedAxis=toSource*inversesqrt(max(.00001,dot(toSource,toSource)));
  float pour=0.,sunlit=0.;
  if(!workshop&&h.z<8.24){
    vec3 bias=original*(.0018+.005*(1.-sat(dot(original,afternoon))));
    // On a thin two-sided fabric a bias towards the eye may run behind
    // the cloth and cause it to shadow its own transmitted light.
    bool thin=washing||blade||k==12;
    vec3 offset=thin?.0028*sign(dot(original,afternoon))*original+.0054*afternoon:bias+.00165*afternoon;
    // Opaque back faces have no direct term. Transmission, curtain
    // coverage and the coloured footprint on the table still need both
    // visibility queries even when the receiver faces away from a key.
    bool transmit=thin||k==5||k==6||k==32||k==23||k==19||k==20||k==21||(k==1&&mat.w==7.);
    float day=transmit||dot(norm,afternoon)>0.?noon(world+offset,h,true):0.;
    float west=transmit||dot(norm,sideKey)>0.?laundryLight(world+bias+.00155*sideKey,h,true):0.;
    vec3 fromGarden=day>0.?gardenPower(c)*day:vec3(0.);
    if(setYard)fromGarden*=.54;
    vec3 fromWest=west>0.?sidePower(c)*west:vec3(0.);
    vec3 garden=day>0.?lampBRDF(afternoon,fromGarden,.00008):vec3(0.);
    vec3 laundry=west>0.?lampBRDF(sideKey,fromWest,.000106):vec3(0.);
    sum+=garden;
    sum+=laundry;
    directPower=mix(garden,laundry*alignment(basis(sideKey)),visitorSource.w);
    pour=west;sunlit=day;
    if(washing){
      float facing=sat(-dot(norm,afternoon));
      float through=.064+.256*facing*facing;
      sum+=pigment*(vec3(.116,.191,.326)*bounce+fromGarden*through);
    }else if(k==5||k==6||k==12||blade||k==32||k==23){
      vec3 dye=blade?vec3(.68,.551,.209):vec3(k==23?.187:1.);
      sum+=pigment*dye*(fromGarden*(.113+.56*sat(-dot(norm,afternoon)))+fromWest*.31);
    }
  }
  // Keep one compiled copy of the full fixture BRDF. Expanding it
  // independently for the four banks can make the Metal compiler fail
  // in the opaque material. The tee can still straddle both corridors.
  int firstBank=0,endBank=0;
  // The tape deck work light straddles the open front of the first
  // television set. Project its disc through the gap between the flats
  // before choosing which room supplies the rest of the fixtures.
  vec3 deck=vec3(12.90,5.48,6.22)-h;
  float deck2=dot(deck,deck);
  if(deck2<4.9*4.9&&h.y>2.83){
    float reach=1.-smoothstep(2.8,4.9,sqrt(deck2));
    if(h.z<5.89){
      float t=(5.89-h.z)/deck.z;
      vec2 edge=vec2(3.375,1.52)-abs(h.xy+t*deck.xy-vec2(10.335,4.76));
      float w=.003+.28*t;
      reach*=smoothstep(-w,w,min(edge.x,edge.y));
      if(h.x>14.83||h.y<3.23||h.y>6.29)reach=0.;
    }
    if(reach>0.)sum+=pointSource(deck,vec3(1.98,1.21,.584)*reach,.28);
  }
  if(underDeck(h)){
    vec3 strip=vec3(4.02+8.05*clamp(round((h.x-4.02)/8.05),0.,3.),2.414,7.39);
    strip.x+=clamp(h.x-strip.x,-.54,.54);
    sum+=pointSource(strip-h,vec3(1.89,1.10,.461)*smoothstep(-.16,.29,strip.y-h.y),.206);
    vec3 tank=vec3(clamp(h.x,16.9,20.04),.38,6.99);
    sum+=pointSource(tank-h,vec3(.019,.191,.232),.32);
  }else if(storeRoom(h)){
    firstBank=2;endBank=3;
    sum+=pointSource(vec3(34.38,6.13,3.34)-h,vec3(4.62,2.47,.911),.21);
    sum+=pointSource(vec3(39.82,5.76,2.19)-h,vec3(1.45,2.16,2.81),.438);
  }else if(overStreet){
    // Working lights above the painted afternoon. Catch the bottom of
    // the truss, the stiffeners on the rear wall and the traveller wire.
    vec3 practical=vec3(3.216,9.165,-18.61);
    vec3 lamp=vec3(7.6+8.55*round((h.x-7.6)/8.55),9.583,-16.);
    sum+=pointSource(practical-h,vec3(2.31,1.34,.604),.286);
    sum+=pointSource(lamp-h,vec3(3.64,2.643,1.78),.35);
    vec3 hem=vec3(h.x,10.61-.961*atan(.071*h.x),-30.63);
    sum+=pointSource(hem-h,vec3(2.276,2.11,1.96),1.435);
    sum+=lampBRDF(dir(normalize(vec3(-.381,-.748,.636))),vec3(.241,.162,.082),.009);
  }else if(workshop){
    if(h.x>16.6&&h.z<13.8){firstBank=3;endBank=4;}
    vec3 L=rigLamp(h)-h;
    // The shallow metal backs of the bulkheads intercept light along
    // the rear wall, preserving the cool return behind the cable shelves.
    vec3 cageRay=stageLamp(h)-h;
    float facing=cageRay.z*inversesqrt(max(.014,dot(cageRay,cageRay)));
    float cageOpen=.29+.71*smoothstep(-.035,.488,facing);
    sum+=pointSource(cageRay,vec3(1.81,1.01,.443)*cageOpen,.117);
    vec3 practical=vec3(5.69+8.55*clamp(round((h.x-5.69)/8.55),0.,3.),5.634,6.294);
    sum+=pointSource(practical-h,vec3(.457,.216,.073),.19);
    sum+=pointSource(L,vec3(18.,18.6,21.4)*coneOfLight(-L),.265);
    if(h.y>5.25&&h.z>7.61){
      float spill=smoothstep(5.25,6.5,h.y)*smoothstep(7.61,9.5,h.z);
      vec3 desk=vec3(8.225+10.008*clamp(round((h.x-8.225)/10.008),0.,2.),7.36,10.12);
      vec3 tube=vec3(6.243+10.008*clamp(round((h.x-6.243)/10.008),0.,2.),8.27,10.56);
      tube.x+=clamp(h.x-tube.x,-.58,.58);
      sum+=pointSource(tube-h,vec3(.427,1.06,1.39)*spill,.287);
      sum+=pointSource(desk-h,vec3(.638,.282,.105)*spill,.158);
    }
    if(h.x<6.24){
      float spill=1.-smoothstep(3.14,6.24,h.x);
      sum+=pointSource(vec3(2.08,5.71,9.14)-h,vec3(1.27,.541,.177)*spill,.147);
      sum+=pointSource(vec3(-.21,6.32,7.72)-h,vec3(.74,1.11,1.39)*spill,.294);
    }
    if(h.x>23.||h.z>12.8){
      vec3 hanging=h.z>10.?vec3(23.+6.5*clamp(round((h.x-23.)/6.5),0.,3.),6.83,15.05):vec3(34.06,6.24,6.67);
      sum+=pointSource(hanging-h,vec3(1.82,2.43,3.02),.29);
    }
  }else if(passage||h.z>4.71&&h.y<2.49&&abs(h.x)<1.3){
    firstBank=h.x<2.72?0:1;
    endBank=h.x>.63&&h.z>11.86&&h.z<14.91?2:1;
  }else if(!outdoors){
    vec3 spill=tubeColor(patchBay(assignedChannel(h.x,0.)));
    sum+=pointSource(vec3(3.796,1.119,-.599+(h.x>6.35?1.213:0.))-c,spill*(.085-.046*tracking),.23);
  }
  for(int b=firstBank;b<endBank;b++){
    float gain=1.;
    if(b==0)gain=(1.-smoothstep(1.34,2.72,h.x))*smoothstep(4.71,5.32,h.z);
    if(b==1)gain=smoothstep(.63,1.17,h.x)*(1.-smoothstep(.981,1.492,abs(h.z-13.39)));
    sum+=bankLight(b,h,r,gain);
  }
  if(outdoors&&h.z< -6.3&&h.y<6.7){
    vec3 q=(streetVP*vec4(world+.012*original+.009*courtyard,1.)).xyz;
    float opened=insideMap(q)?pcf(streetLight,q,.831):1.;
    float street=smoothstep(11.36,14.74,-h.z);
    vec3 power=mix(vec3(2.863,2.144,1.31),vec3(2.65,1.914,1.134),street);
    float strength=smoothstep(6.3,7.64,-h.z)*mix(.138,1.,opened);
    if(k==12||blade)strength*=.87;
    if(washing)strength*=.756;
    // Warm kick from the pavement under the eaves. Keep the joining
    // shadow behind the shutter, even when the sun is grazing the wall.
    if(!developed)sum+=albedo*vec3(.298,.174,.076)*street*sat(.38-.43*localN.y+.5*localN.z)*bounce;
    sum+=lampBRDF(courtyard,power*strength,.0025);
    if(k==12||blade){
      // The low sun rims the translucent, waxy part of the leaf.
      float transmission=.391+.493*pow(sat(dot(-V,courtyard)),4.);
      sum+=pigment*power*strength*transmission*sat(-dot(norm,courtyard));
    }
    if(washing)sum+=pigment*power*strength*(.059+.239*sat(-dot(norm,courtyard)));
    if(k==52)sum+=pigment*power*strength*.12*sat(.66+localN.y);
  }else if(!outdoors&&!workshop&&h.y>1.99&&h.z<5.67&&h.x>1.58&&h.x<6.38){
    // The solid bathroom partition and bedroom wall cut the pendant
    // light. Only the open part of the landing sees both globes.
    float glow=upperRoom(h)*smoothstep(1.58,2.27,h.x);
    if(h.z<-.744&&h.x<2.495)glow=0.;
    float shade=1.;
#ifdef PAVILLON_SOLID
    if(k==3&&abs(h.x-2.505)<.0008&&h.z<-.78&&h.y>4.1&&h.y<5.24)
      shade=galleryShadow(h);
#endif
    sum+=pointSource(vec3(3.69,5.73,-2.45)-h,(glow*shade)*vec3(1.07,.62,.254),.192);
    sum+=pointSource(vec3(4.08,5.73,3.36)-h,glow*vec3(.931,.537,.264),.192);
  }
#ifdef PAVILLON_SOLID
  // The two casement lights reach the wax just beyond the bathroom
  // threshold. The left stripe clears the edge of the open door.
  if(k==44&&abs(h.y-3.24)<.003&&abs(h.z)<.86&&abs(h.x-.55)<.91){
    float reach=h.z+.678;
    float penumbra=.027+.031*max(reach,0.);
    float offset=abs(abs(h.x-.4-.155*reach)-.215);
    float light=1.-smoothstep(.119-penumbra,.119+penumbra,offset);
    light*=smoothstep(-.018,.046,reach)*(1.-smoothstep(1.126,1.515,reach));
    sum+=albedo*vec3(.39,.46,.49)*(light*sat(localN.y)*openness);
  }
#endif
  if(h.x>2.50&&h.x<6.31&&h.z<.34&&h.z>-4.61&&h.y>1.51&&h.y<6.295){
    vec3 lamp=vec3(6.31,4.70,-3.278)-h;
    vec3 scattered=vec3(.65,.746,.822)*bounce/(.926+.628*dot(lamp,lamp));
    float flight=smoothstep(1.51,3.05,h.y)*(1.-smoothstep(-1.58,.34,h.z))*max(smoothstep(4.855,4.90,h.x),smoothstep(3.06,3.245,h.y));
    sum+=flight*albedo*scattered*(.39+.722*sat(dot(localN,normalize(lamp))));
    vec3 beam=flight*lampBRDF(dir(normalize(vec3(1.,.746,-.34))),blockLight(h),.016);
    sum+=beam;
    directPower+=beam*(alignment(normalize(lamp))*visitorSource.w);
  }
  // Preserve specular images of the battens in the wet floor, as well
  // as the independent response to the visitor's own light.
  if(passage){
    vec3 dim=mix(vec3(1.),vec3(.179,.222,.218),returnCircuit(h));
    sum*=dim;
    directPower*=dim;
  }
  if(torchPower>0.){
    vec3 l=torchPosition-world;
    vec3 nearest=directHandLight(world,norm,normalize(l),length(l));
    sum+=lampBRDF(normalize(l),nearest,.0016);
    if(bounce>0.)sum+=albedo*secondaryHandLight(world,norm);
  }
#ifdef PAVILLON_SOLID
  if(k==1&&mat.w==7.&&abs(c.y-.776)<.004){
    vec2 delta=c.xz-vec2(-.687,-.186);
    sum=glassFocus(sum,delta,basis(afternoon),sunlit);
    sum=glassFocus(sum,delta,basis(sideKey),pour);
  }
#endif
  vec3 light=incident;
  if(rough<.76||metal>.55){
    if(!workshop&&!passage)light=outdoors?mix(vec3(.15,.12,.056),vec3(.821,.951,1.2),sat(.5+.52*r.y)):windowReturn(c,r);
    else if(overStreet){
      light+=vec3(.112,.088,.06)*(.35+.65*sat(-r.y));
      light+=vec3(.591,.433,.208)*pow(sat(dot(normalize(vec3(3.216,9.165,-18.61)-h),r)),10.);
    }else if(workshop){
      vec3 loc=stageLamp(h);
      light+=vec3(1.147,.715,.32)*pow(sat(dot(normalize(loc-h),r)),max(2.,1.6/(rough*rough)));
    }
#if defined(PAVILLON_SOLID) || defined(PAVILLON_TRANSPARENT)
    if(hasMirror&&wetRun&&(k==35||k==2)&&abs(world.y-planeY)<.025&&original.y>.97){
      light=floorFilm(floorReflection,reflectVP,world,norm,rough,length(world-eyePoint),light);
    }else if(hasMirror&&(k==2||k==43||k==44||k==20&&mat.w==75.)&&abs(world.y-planeY)<.025&&original.y>.97){
      vec4 v=reflectVP*vec4(world,1.);
      vec2 uv=.5+.5*v.xy/v.w;
      uv+=norm.xz*(waxed?.089:.052);
      // The alpha channel records the share of the optical path beyond
      // the reflecting plane. Keep cabinet feet in focus on the bathroom
      // tiles while the distant casement spreads across their glaze.
      float span;
      if(waxed||(k==2&&mat.w>=3.)||(k==20&&mat.w==75.)){
        float travel=textureLod(floorReflection,uv,1.).a;
        span=waxed?.034+.373*travel:.018+.254*travel;
      }else span=length(world-eyePoint)*.009;
      float cone=rough*rough*span*float(textureSize(floorReflection,0).y);
      float lod=log2(max(1.,cone));
      vec3 bounceLight=textureLod(floorReflection,uv,min(6.75,lod)).rgb;
      if(waxed)bounceLight*=vec3(1.,.975,.945)*(1.-.37*abrasion);
      light=mix(light,bounceLight,1.-smoothstep(.44,.505,max(abs(uv.x-.5),abs(uv.y-.5))));
    }
#endif
  }
#ifdef PAVILLON_SOLID
  if(h.y>3.24&&h.z<-.74&&abs(h.x)<2.42&&(k==10||k==28||k==2)){
    // Chrome and vitreous enamel curve the bright window across the
    // seam of the bowl. The opposing wall falls away to a darker band.
    float floorReturn=smoothstep(.08,.59,-r.y);
    float edge=1.-smoothstep(.011,.128,abs(r.y-.016));
    vec3 ambient=mix(vec3(.367,.213,.147),vec3(.152,.199,.256),floorReturn);
    ambient*=.62+.44*sat(r.y+.32)-.43*edge;
    float curve=pow(sat(dot(normalize(vec3(-.19,4.942,-4.594)-h),r)),17.);
    if(k==10){
      if(mat.w==106.||mat.w==108.){
        vec3 image=tapReflection(h,r,light);
        light=.819*image+light*.248+ambient*.194+vec3(1.22,1.16,1.04)*curve;
      }else light+=ambient+vec3(1.27,1.08,.861)*curve;
    }
    if(k==28&&mat.w==105.)light+=ambient+.89*curve*vec3(1.21,1.01,.89);
  }
  if(tileReflection&&k==2&&mat.w==1.&&rough<.62&&abs(normalLocal.x)>.96&&
     abs(h.x-(h.x>0.?2.342:-2.261))<.004){
    vec4 image=(h.x>0.?eastTiles:westTiles)*vec4(world,1.);
    if(image.w>.001){
      vec2 texel=1./vec2(textureSize(vanity,0));
      float span=smoothstep(.0,.084,min(min(h.z+4.532,-.833-h.z),min(h.y-3.24,6.28-h.y)));
      vec2 ripple=vec2(localN.z,localN.y)*(h.x>0.?vec2(1.,1.):vec2(-1.,1.));
      vec2 uv=image.xy/image.w+clamp(ripple,-.12,.12)*vec2(.119,.168)*span;
      vec2 d=texel*clamp(rough*length(world-eyePoint)*4.72,.8,4.6);
      vec3 reflected=textureLod(vanity,uv,0.).rgb*.284;
      for(int i=0;i<4;i++){
        vec2 v=i==0?vec2(.84,.43):i==1?vec2(-.51,.97):i==2?vec2(-.92,-.53):vec2(.46,-.83);
        reflected+=.179*textureLod(vanity,uv+d*v,0.).rgb;
      }
      light=mix(light,reflected*vec3(1.12,1.07,.952),span*.94);
    }
  }
  if(k==38&&silvered&&h.y>3.24&&h.z< -4.40){
    vec4 clip=vanityVP*vec4(world,1.);
    vec2 uv=clamp(.5+.5*clip.xy/clip.w,.004,.996);
    vec3 silver=textureLod(vanity,uv*vanitySize,0.).rgb;
    float haze=.037+.114*smoothstep(.44,.503,max(abs(uv.x-.5),abs(uv.y-.5)));
    float scuff=texture(noiseMap,(uv*vec2(.51,.834)+.124)).g;
    vec3 reflection=silver*vec3(.855,.923,.878);
    sum=mix(reflection,light,haze*(.4+.6*scuff))+sum*.036;
    result=vec4(max(vec3(0.),sum),mirrored?1.:.34);
    return;
  }
  if(k==1&&mat.w==7.&&abs(c.y-.776)<.004&&r.y>.005)
    tableReturn(c.xz,r,rough,light,sum);
#endif
  vec3 ret=ggxReturn(spec,integratedGGX(nv,rough));
  // Where no glossy image replaces it, the surveyed incident lobe has
  // already paid the contact term. Keep sharp reflections at the feet
  // of the furniture while obscuring the broader reflected hemisphere.
  float cover=rough<.76||metal>.55?mix(1.,openness,.39+.53*rough):1.;
  sum+=light*ret*cover;
  float alpha=voile?.113+.858*mask:1.;
#ifndef PAVILLON_OPAQUE
  if(k==25){
    // Looking along the bridge exposes the vertical faces of its bearing
    // strips. At grazing incidence they hide the workshop beneath them.
    vec2 p=st*vec2(4.,1.);
    vec3 v=basis(V);
    vec2 wall=vec2(.011/.028,.009/.112)*vec2(v.x,-v.z)/max(abs(v.y),.035);
    vec2 width=min(vec2(1.),vec2(.138,.038)+abs(wall));
    alpha=ironwork(p-.5*wall,width,max(fwidth(p),vec2(.002)));
#ifndef OPAQUE_LENS
    if(alpha<.008)discard;
#endif
    float top=sat(mask/alpha);
    // At low angles the exposed webs pick up a reflection from the
    // tungsten bulkhead behind the visitor and the cool ceiling truss.
    vec3 behind=stageLamp(h)-h;
    float face=sat(dot(normalize(behind.xz),normalize(v.xz+vec2(.0001))));
    float returnLight=face/(.84+dot(behind,behind));
    vec3 webs=sum*.308+vec3(.016,.021,.031)*bounce+vec3(.469,.29,.108)*returnLight;
    vec3 steel=vec3(1.37,1.279,1.207);
    sum=mix(webs,sum*steel,top);
#ifdef VISITOR_GRID
    // The resolving pixel sees through this grate to the lower level.
    // Shadow only the bearing strips here, before the coverage blend.
    if(!mirrored){
      float direct=sat(luminance(directPower*mix(vec3(.308),steel,top))/max(.00001,luminance(sum)));
      sum*=visitorVisibility(world,length(eyePoint-world),1.+direct,pixel.y);
    }
#endif
  }
#endif
#ifdef PAVILLON_SOLID
  if(k==16&&mat.w==8.)sum=sum*.16+pigment*vec3(1.69,.618,.162);
  if(k==28&&mat.w==56.)sum+=incident*pigment*.21;
#elif defined(PAVILLON_LIT)
  if(k==17){
    vec3 emission=kinescope(st,h.x,mat.w);
    // Curved dark faceplate in front of the phosphor. Catch the window
    // even where the raster is black, and retain a dusty edge on the tube.
    float dust=smoothstep(.73,.99,grain)*smoothstep(.33,.5,max(abs(st.x-.5),abs(st.y-.5)));
    float glass=clamp(.038+.39*pow(1.-sat(nv),3.),.038,.4);
    vec3 sheen=light;
    if(!workshop){
      // Glazing bars and shutter lips reflected in the curved glass.
      vec2 hit=c.xy+r.xy*((-4.61-c.z)/min(-.001,r.z));
      vec2 grill=abs(fract(vec2((hit.x+.807)/1.092,hit.y/.816))-.5);
      vec2 mullion=smoothstep(vec2(.413),vec2(.479),grill);
      float shutter=smoothstep(1.971,2.32,hit.y);
      float trees=textureLod(noiseMap,.089*hit,4.).g;
      float interrupt=max(shutter,max(mullion.x,mullion.y));
      sheen*=mix(.48+.34*trees,.142,interrupt);
    }
    sum=emission*(1.-glass-.102*dust)+.239*sum+sheen*(.494*glass+.032*dust);
  }
#endif
#ifndef PAVILLON_OPAQUE
  if(k==19||k==20||k==21){
    float f=luminance(ret);
    if(k==21){
      grenadineLight(c,localN,basis(V),incident,light,ret,max(pour,.69*sunlit),sum,alpha);
    }else{
      // The glass silhouette carries reflected radiance. Direct diffuse
      // shading on both faces would make the glass read as white enamel.
      vec3 coating=light*ret;
      vec3 highlight=max(vec3(0.),sum-coating-albedo*incident);
      alpha=clamp(tint.a+f*.91,.031,.97);
      float gloss=k==19?.024:.065;
      vec3 flash=min(vec3(.74),highlight*gloss*pow(f,.61));
      sum=(coating*(k==19?.58:.72)+flash+pigment*tint.a*incident)/alpha;
      if(k==19&&mat.w>=94.&&mat.w<=100.){
        // Two air interfaces separated by ordinary 4 mm float glass.
        // Keep a weak second highlight at grazing angles. Grease and
        // fine wiping marks catch the low sun just above the handle.
        int pane=int(mat.w);
        int group=pane<=95?94:96;
        vec3 film=light;
        vec3 weather=texture(noiseMap,st*vec2(.737,.179)).rgb;
        vec2 paneUv=st*.8;
        vec3 wipe=texture(noiseMap,st*vec2(.29,3.75)+.09*weather.r).rgb;
        if(sashSet==group&&h.x<6.35){
          mat4 camera=pane>=99?(pane==99?sinkLeft:sinkRight):
            (pane==group?sashLeft:pane==97?sashLeaf:sashRight);
          vec4 projected=camera*vec4(world,1.);
          if(projected.w>.001){
            vec2 uv=projected.xy/projected.w;
            vec3 room=textureLod(vanity,uv,0.).rgb;
            vec3 tangent=V-original*dot(V,original);
            vec4 ghost=camera*vec4(world-.0067*tangent,1.);
            vec2 offset=ghost.xy/ghost.w-uv;
            float margin=min(min(paneUv.x,paneUv.y),min(.89-paneUv.x,.611-paneUv.y));
            float edge=smoothstep(.001,.018,margin);
            vec2 bleed=edge*(offset+.00034*(weather.rg-.5));
            film=mix(room,textureLod(vanity,uv+bleed,0.).rgb,.378*(1.-f));
          }
        }
        float dual=2.*f/(1.+f);
        float drip=smoothstep(.732,.93,weather.g)*.052;
        float dust=.019*smoothstep(.459,.927,grain)+drip+.024*smoothstep(.61,.84,wipe.r);
        float glare=pow(sat(dot(-V,afternoon)),21.)*sunlit
          +.43*pow(sat(dot(-V,sideKey)),24.)*pour;
        vec3 flare=vec3(1.,.881,.619)*glare*(.028+1.121*dust);
        alpha=clamp(dual+.024+.431*tint.a+dust,.048,.989);
        sum=(film*dual*vec3(.881,.965,.936)+.29*flash+flare+incident*(.021+dust))/alpha;
      }else if(k==19&&h.z< -13.){
        // The straight street is seen from above. The glazing reflects
        // the heads of the hedges and a stripe of sky above the gardens.
        vec2 g=h.xy+r.xy*clamp((-11.57-h.z)/max(.057,r.z),0.,13.);
        vec3 spray=texture(noiseMap,g*.217).rgb;
        float sky=smoothstep(2.03,2.48,g.y+.54*(spray.g-.5));
        vec3 cloud=mix(vec3(.448,.698,.936),vec3(1.77,1.53,1.237),smoothstep(.45,.697,spray.b));
        vec3 hedge=vec3(.138,.204,.074)*(.289+1.477*spray.g);
        float dual=2.*f/(1.+f);
        alpha=clamp(.103+dual,.117,.98);
        sum=(mix(hedge,cloud,sky)*dual+incident*vec3(.025,.037,.041)+.52*flash)/alpha;
      }else if(k==20&&mat.w==107.){
        // The beads on the taps and bath see the actual two keys.
        // Glints disappear behind the folded shutter or shower curtain.
        float bead=pow(sat(dot(R,afternoon)),76.)*sunlit;
        float glint=pow(sat(dot(R,sideKey)),49.)*pour;
        alpha=.121+.731*f+.14*max(bead,glint);
        sum=(coating+vec3(2.4,2.16,1.82)*bead+vec3(.49,.33,.16)*glint+.78*flash)/alpha;
      }else if(k==20&&distance(c.xz,vec2(-.687,-.186))<.060&&abs(c.y-.836)<.061){
        grenadineLight(c,localN,basis(V),incident,light,ret,max(pour,.69*sunlit),sum,alpha);
      }else if(mat.w==75.){
        alpha=.138+.862*f;
        sum=(coating+.43*flash+pigment*incident*.018)/alpha;
      }else if(mat.w==74.){
        // Thin turquoise PVC darkens along the double welded edge.
        float creases=texture(noiseMap,st*vec2(10.32,.89)+.44).g-.5;
        vec3 vinyl=mix(pigment,vec3(.009,.389,.352),.37);
        float film=sat(1.-nv);
        alpha=clamp(tint.a*.86+.136+.58*f,.30,.967);
        sum=(coating+flash*(1.24+.52*creases)+vinyl*(incident+.028+highlight*.16)*
          (1.42-.89*film+.21*creases))/alpha;
      }
    }
  }
#endif
  // In the floor pass the unused alpha of an opaque hit stores the
  // fraction of the optical path beyond the reflecting surface.
  if(mirrored&&alpha==1.&&k!=19&&k!=20&&k!=25&&!voile)
    alpha=sat((world.y-planeY)/max(.001,world.y-eyePoint.y));
  if(h.z>12.39&&h.z<14.38&&h.y<2.31&&h.x>26.5&&h.x<32.1){
    float fan=portalFan(h);
    vec3 q=vec3(h.x-28.6,h.y,14.276-h.z);
    float spill=1./(1.+1.7*dot(q,q));
    float lightPool=exp(-.93*dot(q.xz-.412,q.xz-.412));
    vec3 gold=mix(vec3(.004,.031,.036),vec3(1.,.455,.156),portalDay);
    vec2 uv=vec2(q.x-.32*q.z+.27*q.y,q.z*.8+q.y);
    vec4 filmNoise=texture(noiseMap,uv*.87);
    uv+=.071*(filmNoise.gb-.5);
    float caustic=.72*portalFocus(uv,time*.31)+.28*portalFocus(uv.yx*1.76,-time*.24);
    vec3 L=normalize(vec3(-1.362,.592,1.));
    float incidence=max(0.,dot(L,basis(norm)));
    float rim=pow(sat(dot(normalize(L+basis(V)),basis(norm))),137.);
    // Secondary light from the sloping wet floor climbs the old wall
    // on either side of the frame and catches the copper pipe above.
    float wall=1.-smoothstep(.13,.42,q.z);
    float fanWall=wall*(1.-smoothstep(.085,.72,abs(q.x-.881-.469*q.y)))
      *(1.-smoothstep(.57,1.55,h.y));
    float sparkle=caustic*caustic*(.21+.85*filmNoise.r);
    sum+=gold*(albedo*(.021*spill+.62*sparkle*lightPool)+
      fan*(albedo*incidence*(1.94+1.05*caustic)+.003+.21*sparkle+4.7*rim)
      +fanWall*(.0013+.194*sparkle+albedo*(.041+1.53*sparkle)));
    if(h.y<.008){
      vec2 p=q.xz-vec2(0.,.746);
      vec4 wet=texture(noiseMap,h.xz*.61);
      float border=length(p*vec2(.55,.966))+.21*(wet.r-.5)+.089*(wet.g-.5);
      float pool=1.-smoothstep(.301,.316,border);
      float glint=pow(sat(1.-length(p)*1.59),3.);
      float wave=cos(126.*length(p)+1.86*filmNoise.b-time*.68)*exp(-9.*length(p));
      float bevel=4.*pool*(1.-pool);
      sum=mix(sum,sum*(.485+.19*wet.b)+gold*(.001+glint*(.014+.032*wave+.296*sparkle)
        +.079*sparkle+.016*wet.b*wet.b),pool);
      directPower*=mix(1.,.485+.19*wet.b,pool);
      sum+=gold*bevel*(.009+.093*caustic);
    }
  }
#ifdef PAVILLON_OPAQUE
  // Measure against the finished surface so reflected light, torch
  // and the room's baked bounce survive even a fully occluded key.
  // Without direct light keep conveying reactivity on moving glints.
  if(!mirrored){
    float share=sat(luminance(directPower)/max(.00001,luminance(sum)));
    if(k==17)alpha=.015;
    else if(k==16||k==10)alpha=.56;
    else if(share>.001)alpha=1.+share;
    else if(tileReflection&&k==2)alpha=.56;
    else if(hasMirror&&abs(world.y-planeY)<.025&&original.y>.97)alpha=.71;
  }
#endif
  result=vec4(max(vec3(0.),sum),alpha);
}
`,jf=`uniform sampler2DShadow nearLight,farLight,sideLight,flutter;
uniform mat4 nearVP,farVP,sideVP,clothVP;
uniform vec3 afternoon,sideKey;
uniform float wind,reel,tracking,sequenceTime;
vec3 coords(vec3 p){return vec3(p.z+84.12,p.y+2.69,48.45-p.x);}
vec3 basis(vec3 n){return vec3(n.z,n.y,-n.x);}
vec3 dir(vec3 n){return vec3(-n.z,n.y,n.x);}
bool insideMap(vec3 t){return max(abs(t.x-.5),abs(t.y-.5))<.497;}
float pcf(sampler2DShadow m,vec3 a,float spread){
  vec2 u=vec2(.42,.945)*spread/vec2(textureSize(m,0));
  vec2 w=vec2(-u.y,u.x);
  return .24*texture(m,a)+.19*(texture(m,a+vec3(u,0.))+texture(m,a-vec3(u,0.))+
    texture(m,a+vec3(w,0.))+texture(m,a-vec3(w,0.)));
}
#ifdef PAVILLON_SOLID
// The directionals look through surveyed blinds. Scale a solar disc by
// the distance to the shutter, in metres, independent of atlas density.
// Retest just ahead of the receiver to separate chair feet and shelf
// contacts from the distant slats. Both tests use the same hardware PCF.
float windowShadow(sampler2DShadow m,vec3 a,float radius){
  float centre=texture(m,a);
  a.z-=.32/175.75;
  float distant=texture(m,a);
  float contact=1.-max(0.,distant-centre);
  if(contact<=0.)return 0.;
  vec2 texels=vec2(textureSize(m,0));
  vec2 d=clamp(radius*texels.x,1.38,3.35)/texels;
  vec3 u=vec3(d*vec2(.867,.148),0.),v=vec3(d*vec2(-.148,.867),0.);
  float outer=texture(m,a+u)+texture(m,a-u)+texture(m,a+v)+texture(m,a-v);
  if(outer==4.*distant&&(distant==0.||distant==1.))return contact*distant;
  vec3 s=vec3(d*vec2(.298,.449),0.),t=vec3(d*vec2(-.449,.298),0.);
  float inner=texture(m,a+s)+texture(m,a-s)+texture(m,a+t)+texture(m,a-t);
  return contact*(.12*distant+.12*inner+.10*outer);
}
#endif
float noon(vec3 w,vec3 h,bool soft){
  if(h.z>5.75||h.y>7.55)return 0.;
  vec3 q=(nearVP*vec4(w,1.)).xyz;
  float v;
  if(h.x<6.38&&h.z> -11.6&&insideMap(q)){
#ifdef PAVILLON_SOLID
    float reach=min((h.z+4.61)/afternoon.x,(h.x+3.526)/-afternoon.z);
    if(soft&&reach>1.05&&h.z<2.04)
      v=windowShadow(nearLight,q,reach*(.00465/13.55));
    else
#endif
    v=soft?pcf(nearLight,q,1.14):texture(nearLight,q);
  }else {
    q=(farVP*vec4(w,1.)).xyz;
    if(!insideMap(q))return 0.;
    q.z-=.000067;
    v=soft?pcf(farLight,q,.76):texture(farLight,q);
  }
  if(h.x<5.27&&h.z> -10.42){
    vec3 m=(clothVP*vec4(w,1.)).xyz;
    if(insideMap(m))v*=.18+.82*texture(flutter,m);
  }
  return v;
}
bool sideReach(vec3 h){
  return h.x<=4.822&&h.x>=-3.62&&h.z>=-4.604&&h.z<=8.2&&h.y<=6.35;
}
float laundryLight(vec3 w,vec3 h,bool soft){
  if(!sideReach(h))return 0.;
  vec3 q=(sideVP*vec4(w,1.)).xyz;
  if(!insideMap(q))return 0.;
#ifdef PAVILLON_SOLID
  float jamb=h.z>1.98&&h.y<3.04?1.745:3.526;
  float reach=min((h.z+4.612)/sideKey.x,(h.x+jamb)/-sideKey.z);
  // The grazing studio key is narrower than the sun. Upstairs the
  // shutter is lit at a 60 m throw and fits the base PCF footprint.
  if(soft&&reach>1.05&&h.z<5.68&&h.y<3.12)
    return windowShadow(sideLight,q,reach*(.00225/14.62));
#endif
  return soft?pcf(sideLight,q,1.24):texture(sideLight,q);
}
vec3 roomCoordinates(vec3 h){
  if(h.x<6.35||h.z>5.96)return h;
  float bay=clamp(floor((h.x-6.35)/8.55),0.,2.);
  return h-vec3(10.+bay*8.55,3.24,3.98);
}
float glowFalloff(vec3 d,float w){return 1./(w+dot(d,d));}
vec3 cage(vec3 h){
  if(h.x>1.28&&h.z>11.95){
    float right=clamp(round((h.x-3.58)/7.11),0.,3.)*7.11+3.58;
    float left=max(1.626,29.56-clamp(round((29.56-h.x)/7.11),0.,4.)*7.11);
    return abs(right-h.x)<abs(left-h.x)?vec3(right,1.858,12.555):vec3(left,1.858,14.148);
  }
  float z=h.z;
  return z<8.71?vec3(-.866,1.766,6.49):z<12.5?vec3(.868,1.766,10.58):
    z<16.64?vec3(-.866,1.766,14.3):z<20.59?vec3(.868,1.766,18.98):
    z<23.89?vec3(-.866,1.766,22.2):z<27.7?vec3(.866,1.766,25.55):vec3(-.866,1.766,29.96);
}
bool storeRoom(vec3 h){return h.x>32.011&&h.z<6.48&&h.z>-.35;}
bool underDeck(vec3 h){return h.y<2.83&&h.z>6.45&&h.z<9.74&&h.x>2.41&&h.x<29.77;}
bool onStage(vec3 h){
  bool enclosed=h.x<30.03&&abs(h.z-13.35)<1.04&&h.y<2.49;
  return (h.z>5.74&&h.y>2.34&&!enclosed)||h.y>6.77||storeRoom(h)||underDeck(h);
}
vec3 stageLamp(vec3 h){return vec3(4.25+8.55*clamp(round((h.x-4.25)/8.55),0.,3.),5.37,9.69);}
vec3 rigLamp(vec3 h){return vec3(7.6+8.55*round((h.x-7.6)/8.55),9.45,6.04);}
float coneOfLight(vec3 d){
  vec3 axis=vec3(.087,-.925,.369);
  float x=dot(normalize(d),axis);
  return smoothstep(.927,.974,x);
}
`,K8=`// Above the service cages the stage runs the full width of the hall.
// Inside the grating footprint it also continues down to the workshop.
// Each volume is convex. Leave a centimetre clear of every transition
// in onStage and underDeck for accumulated error in the march.
bool stageSegment(vec3 lo,vec3 hi){
  return lo.z>5.75&&(lo.y>2.50||
    (lo.z>6.46&&hi.z<9.73&&lo.x>2.42&&hi.x<29.76));
}

const vec3 rigTint=vec3(.098,.12,.162),stageTint=vec3(.019,.009,.003);
vec2 stageAir(vec3 h,vec3 ray){
  vec3 v=h-rigLamp(h);
  float d2=dot(v,v),rig=0.;
  // The outer edge of coneOfLight is .927. Round its square down
  // so even the faintest edge of the cone retains the full lobe.
  const vec3 axis=vec3(.087,-.925,.369);
  float facing=dot(v,axis);
  if(facing>0.&&facing*facing>.859*d2){
    vec3 unit=normalize(v);
    float c=smoothstep(.927,.974,dot(unit,axis))/(.18+d2);
    float phase=sat(dot(ray,-unit));
    phase*=phase;
    phase*=phase;
    rig=c*(1.+3.*phase*phase);
  }
  return vec2(rig,glowFalloff(h-stageLamp(h),.11));
}

void main(){
  vec2 coord=(floor(uv/pixel)+.5)*pixel;
  float jitter=samplePhase(gl_FragCoord.yx+vec2(23.,71.),int(frame));
  vec3 p=position(coord);
  float d=length(p);
  vec3 reflected;
  float occ=ambient(p,d,coord,jitter,reflected);
  vec3 rd=p/max(.002,d),h0=coords(eye);
  vec3 end=coords(eye+p);
  float len=min(35.,d);
  // Cut the ray at the grating where the bearing strips hide the space
  // below. At a steep viewing angle the same gaps still show the workshop.
  // Blended grates don't write depth so the regular fog pass sees beyond.
  if(h0.y>3.24&&end.y<3.24){
    float t=(h0.y-3.24)/(h0.y-end.y);
    vec2 at=mix(h0.xz,end.xz,t);
    if(at.x>2.49&&at.x<32.06&&at.y>6.666&&at.y<8.686){
      vec2 reach=abs((end.xz-h0.xz)/(h0.y-end.y))*vec2(.011/.028,.009/.112);
      vec2 closed=min(vec2(1.),vec2(.138,.038)+reach);
      float gap=(1.-closed.x)*(1.-closed.y);
      len=min(len,mix(d*t,d,gap));
    }
  }
  float stride=len/float(steps);
  vec3 delta=rd*stride,a=eye+jitter*delta;
  vec3 beamSun=vec3(0.),beamWest=vec3(0.);
  float back=0.,hand=0.;
  vec3 scatter=vec3(0.);
  // Both ends in the house exclude the stage, rig, service cages and
  // duplicate sets for the entire straight segment. Clip at the garden
  // glass before dividing it into strata. The far haze is integrated
  // separately below and extinction still uses the full sight line.
  vec3 hi=max(h0,end);
  if(air>0.&&torchPower<=0.&&hi.x<6.34&&hi.z<5.66&&hi.y<6.76){
    float enter=0.,leave=len;
    if(h0.z< -5.16)enter=min(len,(-5.16-h0.z)/max(.000001,-rd.x));
    else if(end.z< -5.16)leave=min(len,(h0.z+5.16)/max(.000001,rd.x));
    float path=leave-enter;
    float cells=clamp(9.+8.5*path,9.,float(steps));
    stride=path/cells;
    // Orthographic shadow coordinates are affine along the ray. Reuse
    // the same transforms as the solid walls, including the moving cloth.
    vec3 origin=eye+rd*enter,advance=rd*stride;
    vec3 n0=(nearVP*vec4(origin,1.)).xyz,nd=(nearVP*vec4(advance,0.)).xyz;
    vec3 m0=(clothVP*vec4(origin,1.)).xyz,md=(clothVP*vec4(advance,0.)).xyz;
    vec3 k0=(sideVP*vec4(origin,1.)).xyz,kd=(sideVP*vec4(advance,0.)).xyz;
    for(int j=0;j<steps;j++){
      float weight=min(1.,cells-float(j));
      if(weight<=0.||path<=0.)break;
      float t=float(j)+jitter*weight;
      vec3 w=origin+advance*t,h=coords(w),q=n0+nd*t;
      float lit=0.;
      if(insideMap(q))lit=texture(nearLight,q);
      else{
        q=(farVP*vec4(w,1.)).xyz;
        if(insideMap(q))lit=texture(farLight,q-vec3(0.,0.,.000067));
      }
      vec3 m=m0+md*t;
      if(lit>0.&&h.x<5.27&&insideMap(m))lit*=.18+.82*texture(flutter,m);
      if(lit>0.)beamSun+=weight*lit*gardenPower(h);
      vec3 k=k0+kd*t;
      if(sideReach(h)&&insideMap(k)){
        float west=texture(sideLight,k);
        if(west>0.)beamWest+=weight*west*sidePower(h);
      }
    }
  }else if(air>0.&&torchPower<=0.&&stageSegment(min(h0,end),hi)){
    // Keep the jittered positions and fixture changes along the ray.
    // Within this volume each bank has one colour for the entire path.
    vec3 ray=basis(rd);
    vec2 power=vec2(0.);
    for(int j=0;j<steps;j++,a+=delta){
      power+=stageAir(coords(a),ray);
      back+=.72;
    }
    scatter=rigTint*power.x+stageTint*power.y;
  }else if(air>0.||torchPower>0.)for(int j=0;j<steps;j++,a+=delta){
    vec3 h=coords(a);
    if(h.z>12.39&&h.z<14.4&&h.x>27.7&&h.x<31.4&&h.y<2.3){
      float beam=portalDay*portalFan(h);
      float forward=pow(sat(dot(rd,normalize(vec3(-1.,.592,-1.362)))),6.);
      scatter+=vec3(.0114,.0059,.00219)*beam*(1.+3.1*forward);
    }
    bool cat=onStage(h);
    if(cat&&h.z< -7.4){
      vec3 drop=h-vec3(3.216,9.165,-18.61);
      vec3 rail=h-vec3(7.6+8.55*round((h.x-7.6)/8.55),9.583,-16.);
      scatter+=vec3(.014,.0074,.0033)*glowFalloff(drop,.114)
        +vec3(.011,.0059,.003)*glowFalloff(rail,.287);
      back+=.34;
    }else if(cat){
      vec2 power=stageAir(h,basis(rd));
      scatter+=rigTint*power.x;
      scatter+=stageTint*power.y;
      back+=.72;
    }else if(h.z>5.67){
      vec3 nearLamp=cage(h),q=h-nearLamp;
      float fade=1.-smoothstep(.22,2.04,dot(q,q));
      scatter+=(nearLamp.z<17.52&&nearLamp.x<1.42?vec3(.0096,.0048,.0019):vec3(.0011,.00144,.00166))
        *fade*glowFalloff(q,.17)*(1.-.68*returnCircuit(h));
      back+=.161;
    }else if(h.z> -5.16){
      float lit=noon(a,h,false),west=laundryLight(a,h,false);
      vec3 room=roomCoordinates(h);
      if(lit>0.)beamSun+=lit*gardenPower(room)*(h.x>6.35?(room.z< -4.61?0.:.30):1.);
      if(west>0.)beamWest+=west*sidePower(room);
    }
    if(torchPower>0.)hand+=luminance(beam(torchVP*vec4(a,1.)));
  }
  float extinction=exp(-(.004*len+.017*back*stride)*air);
  float sunPhase=1.+5.*pow(sat(dot(rd,afternoon)),6.);
  float westPhase=1.+3.5*pow(sat(dot(rd,sideKey)),6.);
  vec3 shaft=.00159*(sunPhase*beamSun+westPhase*beamWest);
  // Only the near, sunlit slice of the bathroom contains steam.
  // Looking above the street should leave the unlit rig in clear air.
  float opening=smoothstep(3.04,3.91,h0.y)*(1.-smoothstep(-3.28,-.84,h0.z));
  shaft*=1.-opening*.678*smoothstep(4.86,5.6,-coords(eye+p).z);
  vec3 veil=mix(vec3(.047,.066,.089),vec3(.02,.024,.028),
    smoothstep(5.68,7.74,h0.z)*(1.-smoothstep(2.13,3.12,h0.y)));
  vec3 color=reflected+(scatter+shaft)*stride*air+veil*(1.-extinction);
  // Garden haze only across the sunlit gap between hedge and scenery.
  // Integrate the length of the warm air column below the lighting grid.
  if(end.z< -6.24){
    float across=d*sat((-6.24-end.z)/max(.001,h0.z-end.z));
    float distanceSun=min(across,25.)*(1.-smoothstep(6.58,8.812,end.y));
    float forward=pow(sat(dot(rd,afternoon)),4.);
    color+=vec3(.00238,.00183,.00127)*distanceSun*(.456+.947*forward)*air;
    extinction*=exp(-.0046*distanceSun*air);
  }
  vec3 shell;
  float transmit;
  float service=serviceAir(rd,d,shell,transmit);
  color=mix(color,reflected+shell,service);
  extinction=mix(extinction,transmit,service);
  color+=vec3(.00116,.00137,.00161)*stride*hand;
  chroma=vec4(color,1.);
  result=vec4(0.,occ*extinction,0.,d);
}
`,H8=`// The cleft on each fruit is at U=.5 and the stem at V=1. The blush
// follows that individual meridian. The mottling stays in room metres
// so the pore size is constant across the cheeks and around the stem.
void peachSkin(vec3 c,float grain,inout vec3 pigment,inout vec2 gradient,inout float rough){
  vec4 patchy=texture(noiseMap,9.3*(c.xy+c.z*vec2(.51,-.72)));
  vec4 bloom=texture(noiseMap,25.7*(c.zy+c.x*vec2(-.83,.56)));
  vec4 streak=texture(noiseMap,st*vec2(8.,1.24)+.079*patchy.rg);
  float belt=sin(3.141593*st.y);
  float cheek=sin(6.283185*st.x+.54*(patchy.g-.5))*belt;
  float seam=1.-smoothstep(.0,.046,abs(st.x-.5)*belt);
  float stem=smoothstep(.851,.991,st.y);
  float red=.46+.227*cheek+.17*st.y+.76*(patchy.r-.5)+.46*(bloom.g-.5)
            +.45*belt*(streak.g-.5)+.22*(patchy.a-.5)-.121*seam;
  // The translucent yellow ground shows through the red in streaks.
  // Use two transitions so the deepest reds lose brightness as well.
  vec3 skin=mix(vec3(.498,.264,.063),vec3(.417,.072,.022),smoothstep(.175,.57,red));
  skin=mix(skin,vec3(.219,.016,.012),smoothstep(.497,.794,red));
  float bruise=smoothstep(.666,.859,patchy.b+.24*(bloom.r-.5));
  float lenticel=smoothstep(.72,.878,patchy.a+.33*(bloom.a-.5));
  float fine=1.-smoothstep(.00024,.00086,max(length(dFdx(c)),length(dFdy(c))));
  float down=fine*(grain-.5);
  skin*=.993+.42*(bloom.r-.5)+.48*(patchy.a-.5)+.35*(bloom.a-.5)+.16*down;
  skin=mix(skin,vec3(.54,.273,.096),.44*lenticel);
  skin=mix(skin,vec3(.118,.038,.012),.56*bruise);
  pigment=skin*(.83+.24*tint.rgb)*(1.-.41*stem-.19*seam);
  gradient=.147*(patchy.ag-.5)+.196*(bloom.ag-.5)+.123*vec2(down,streak.a-.5);
  rough=clamp(.718+.16*(bloom.r-.5)-.173*bruise+.068*down,.46,.86);
}

// Project the fluted sides onto the two real openings. Narrow dark
// divisions survive on the rim even when most of the reflection is oak.
float tumblerWindows(vec3 c,vec3 ray){
  vec2 garden=c.xy+ray.xy*((4.61+c.z)/max(.015,-ray.z))-vec2(-.813,1.29);
  vec2 blind=c.zy+ray.zy*((3.526+c.x)/max(.015,-ray.x))-vec2(-1.765,1.663);
  vec2 a=vec2(2.185,1.29)-abs(garden),b=vec2(1.187,.799)-abs(blind);
  float door=smoothstep(-.104,.104,min(a.x,a.y))*smoothstep(.1,.18,-ray.z);
  float side=smoothstep(-.074,.074,min(b.x,b.y))*smoothstep(.1,.18,-ray.x);
  float bars=smoothstep(.018,.069,abs(fract(garden.x/1.092+.5)-.5));
  float slats=smoothstep(.22,.74,fract(blind.y*18.62));
  return door*(.46+.54*bars)+side*(1.-.67*slats*smoothstep(-.27,-.18,blind.y));
}

// Distance to the opposite face of the taper or to the bottom of the
// drink, whichever comes first. The model's dimensions are in metres.
float grenadinePath(vec3 p,vec3 ray){
  float radius=.0284+.099*p.y;
  float slope=.099*ray.y;
  float a=dot(ray.xz,ray.xz)-slope*slope;
  float b=dot(p.xz,ray.xz)-radius*slope;
  float k=radius*radius-dot(p.xz,p.xz);
  float side=(sqrt(max(0.,b*b+a*k))-b)/max(.0001,a);
  float cap=(ray.y<0.?p.y-.012:.070-p.y)/max(.001,abs(ray.y));
  return clamp(a>.0001?min(side,cap):cap,.008,.077);
}

void grenadineLight(vec3 c,vec3 localN,vec3 viewLocal,vec3 incident,vec3 reflected,
                    vec3 fresnel,float daylight,inout vec3 sum,inout float alpha){
  vec3 p=c-vec3(-.687,.776,-.186);
  float radius=length(p.xz);
  vec2 radial=p.xz/max(radius,.0001);
  float nearSide=smoothstep(-.005,.005,dot(viewLocal.xz,p.xz));
  float edge=sat(1.-dot(localN,viewLocal));
  float wet=smoothstep(.010,.015,p.y)*(1.-smoothstep(.069,.0715,p.y));
  float sun=.17+.83*daylight;
  if(int(mat.x)==21){
    // Both sides are submitted to a transparent batch. Integrate the
    // liquid only on entry, including when looking down through the top.
    if(!gl_FrontFacing){sum=vec3(0.);alpha=0.;return;}
    float top=smoothstep(.0686,.06905,p.y)*(1.-smoothstep(.0317,.0349,radius));
    vec3 n=normalize(mix(localN,vec3(0.,1.,0.),top));
    vec3 ray=refract(-viewLocal,n,.746);
    float path=grenadinePath(p,ray);
    vec3 optical=exp(-vec3(30.7,175.,144.)*path);
    vec3 exitPoint=p+ray*path;
    float throughRim=smoothstep(.025,.034,length(exitPoint.xz));
    float fold=dot(radial,localN.zx*vec2(1.,-1.));
    // The wall of the tumbler is cut into twelve facets. Ray exit
    // positions carry the back flutes through the syrup to the observer.
    vec2 exitRadial=exitPoint.xz/max(.0001,length(exitPoint.xz));
    float flank=cos(12.*atan(exitRadial.x,exitRadial.y+.00001));
    float lens=exp(-157.*fold*fold)*throughRim;
    float sparkle=smoothstep(.708,.991,flank)*throughRim;
    float transom=tumblerWindows(c+ray*path,ray);
    vec3 daylightIn=vec3(.341,.141,.077)+.87*incident;
    daylightIn+=sun*vec3(1.356,.396,.178)*(.353+.75*lens+.844*sparkle+.613*transom);
    vec3 syrup=optical*daylightIn*(1.-.36*top)+vec3(.017,.0006,.0017);
    float meniscus=smoothstep(.0684,.0705,p.y)*smoothstep(.032,.035,radius);
    float reflectance=.024+.858*pow(1.-sat(dot(n,viewLocal)),5.);
    vec3 surfaceRay=reflect(-viewLocal,n);
    float reflectedWindow=tumblerWindows(c,surfaceRay);
    vec3 glimmer=reflected*(.142+.39*meniscus)+vec3(1.19,.988,.754)*reflectedWindow;
    sum=mix(syrup,glimmer,reflectance);
    sum+=meniscus*sun*vec3(.524,.082,.029)*(.421+.534*abs(flank));
    alpha=.971;
    return;
  }
  // The existing droplets and the wet ring on the wood are separate
  // glass surfaces. They do not have the wall thickness of the tumbler.
  if(tint.a>.08&&p.y<.080)return;
  vec3 ray=reflect(-viewLocal,localN);
  float window=tumblerWindows(c,ray);
  float roll=smoothstep(.111,.117,p.y);
  float foot=1.-smoothstep(.005,.015,p.y);
  float facet=abs(dot(radial,localN.zx*vec2(1.,-1.)));
  float groove=smoothstep(.084,.226,facet);
  float inner=gl_FrontFacing?1.:.42;
  float f=luminance(fresnel);
  vec3 oldGlint=max(vec3(0.),sum*alpha-.72*reflected*fresnel);
  // Light from the far wall of the glass is attenuated behind the red
  // column. The heel below the liquid still throws a clear pale glint.
  float clear=inner*(1.-.969*wet*(1.-nearSide));
  vec3 scene=mix(vec3(.036,.024,.016),vec3(.138,.089,.052),sat(-ray.y));
  scene+=window*vec3(2.8,2.38,1.91)+.37*reflected;
  float glint=pow(sat(dot(ray,basis(sideKey))),243.)*daylight;
  vec3 shine=scene*fresnel*(.84+1.27*roll+.73*foot+.47*groove)+.53*oldGlint;
  shine+=vec3(2.51,1.88,1.3)*glint;
  shine+=vec3(.563,.018,.005)*wet*sun*groove*(.152+.612*edge);
  alpha=clamp(clear*(.027+f*.78+.13*roll+.104*foot+.231*groove+.208*edge*edge),.002,.95);
  sum=clear*shine/alpha;
}

// The lacquer sees nearby tableware before it sees the distant French
// window. Intersect a reflected cone with the taper from foot to rim.
// All sizes follow the profiles in repas.js and repeat with roomCoordinates.
float turnedReturn(vec2 p,vec3 ray,float a,float b,float h,float fuzz){
  vec2 sweep=ray.xz;
  float slope=(b-a)/h*ray.y;
  float t=clamp((a*slope-dot(p,sweep))/max(.0001,dot(sweep,sweep)-slope*slope),0.,h/max(.015,ray.y));
  vec2 nearest=p+sweep*t;
  float sep=length(nearest)-a-slope*t;
  // For a steeper taper than the sightline the closest point is an end.
  float end=h/max(.015,ray.y);
  sep=min(sep,length(p+end*sweep)-b);
  float penumbra=.0016+min(t,end)*fuzz;
  return 1.-smoothstep(-penumbra,penumbra,sep);
}
void tableReturn(vec2 p,vec3 ray,float finish,inout vec3 glossy,inout vec3 body){
  vec2 dish=p+vec2(.99,.256),glass=p+vec2(.687,.186),coffee=p+vec2(.648,.696);
  float fuzz=.038+1.78*finish*finish;
  float fruit=turnedReturn(dish,ray,.082,.151,.091,fuzz);
  float cup=max(turnedReturn(coffee,ray,.039,.075,.016,fuzz),
                turnedReturn(coffee+.004,ray,.021,.035,.069,fuzz));
  float decanter=turnedReturn(glass,ray,.031,.036,.07,fuzz);
  vec3 ceramic=vec3(.156,.089,.037)+glossy*vec3(.094,.066,.042);
  glossy=mix(glossy,ceramic,max(fruit,cup)*.944);
  glossy=mix(glossy,glossy*vec3(.443,.097,.064)+vec3(.227,.008,.004),.91*decanter);
  // Sub-centimetre contact under the china is finer than the lighting
  // probes. The saucer shades a wider penumbra than the crystal foot.
  float d=length(dish),g=length(glass),c=length(coffee);
  float shadow=.63*(1.-smoothstep(.075,.098,d))+.284*(1.-smoothstep(.085,.183,d));
  shadow=max(shadow,.59*(1.-smoothstep(.038,.073,c))+.26*(1.-smoothstep(.062,.111,c)));
  shadow=max(shadow,.48*(1.-smoothstep(.029,.041,g))+.108*(1.-smoothstep(.035,.061,g)));
  body*=1.-shadow;
  glossy*=1.-.71*shadow;
}
`,r0=(e,t,n)=>new re(Lc-n,qr+t,p0+e),ol=([[e,t,n]])=>new re(-n,t,e).normalize(),Ha=ol(Mr[0]),z2=ol(Mr[1]),k2=ol(Mr[2]),Z8=`precision highp float;
precision highp int;
`+nl+G8,X8="precision highp float; out vec4 result; void main(){result=vec4(0.);}",Q8=`precision highp float;
precision highp int;
`+nl+`
out vec4 result;
void main(){
  if(cutCoverage(int(mat.x),st)<.36)discard;
  result=vec4(0.);
}`,J8=`
#ifdef PAVILLON_TRANSPARENT
#define VISITOR_GRID 1
`+N2+`
#endif
`,eu=Es+xh+nl+f3+jf+Ah+W8+H8+W2+h3+J8+Y8,tu=Es+U2+`
#define HOUSE_AIR
`+us.slice(0,us.indexOf("void main()"))+f3+jf+h3+K8,Af=new Set(["wings","cellar","stage","tape","rig","flats","copies","gantry","cases","backyard"]),Cf=new Set(["salon","stair","landing","upperShell","bath","laundry","bedroom","hall","lounge","pantry","settee","television","table","balcony"]),q2=new Set([...Cf,"service"]),nu=[[41.92,p0-4.12,54.14,p0+6.44],[14.73,p0-1.21,43.27,p0+1.33],[33.96,p0+.58,36.22,p0+32.37]],ou=[[42.45,p0-3.95,54.14,p0+6.48],[42.1,p0+6.32,49.7,p0+32.47]];function au(e,t,n){const s=t.z>12.26&&t.z<14.54&&t.y<3.04;if(e==="elbow")return!n&&t.z>12.9&&t.x<2.7&&t.y<2.78;if(e==="swing")return t.z>-4.62&&t.y<3.18&&t.x<4.77;if(e==="plant")return t.z>12.9&&t.x<(n?Rh+1.1-p0:4.94)&&t.y<2.74;if(e==="service")return!n&&(s||t.z>-4.62&&t.y<3.18&&t.x<4.77&&t.z<17.72);if(n)return!1;if(e==="return")return t.z>8.08||t.z>5.68&&t.x>1.06;if(t.z>17.72||t.z>11.86&&t.y<2&&t.x>2.43&&t.x<28.4)return!1;const r=t.x>4.2&&t.x<6.42&&t.z<2.423,a=t.y>3.046;return e==="side"&&t.z>5.686&&t.y>2.65||e==="cellar"&&t.x>33.4?!1:e==="rig"?a||t.z<6.12||t.x>19.42:e==="landing"||e==="upperShell"||e==="bedroom"||e==="bath"?!a&&!r&&t.z>-4.48?!1:e==="bedroom"||e==="bath"?a&&t.x<6.28&&t.z<6.42:t.x<9.4:e==="salon"||e==="lounge"?t.y<3.25||r:Af.has(e)?t.x>6.25||t.y>2.6&&t.z>-.82||t.z>7.47&&t.x>1.09:t.x>9.4?!1:e==="garden"||e==="neighbours"||e==="outside"||e==="backdrop"?t.z<2.3||t.x<2&&t.z<17.72:e==="laundry"||e==="pantry"?t.y<3.69:!0}function ru(e){const t=new zr,n=new Z0,s=new Set;for(const r of e){n.makeScale(2,2,2).setPosition(-1,-1,-1).multiply(r.matrix),t.setFromProjectionMatrix(n);for(const a of r.scene.children)t.intersectsObject(a)&&s.add(a.geometry)}return Array.from(s,r=>({geometry:r,shadow:!0}))}function su(e,t,n,s,r){const a=iu(e,t,n,s,!!r);return r?Ef(a,r):Uf(a)}function*iu(e,t,n,s,r){const{renderer:a,compact:o,uniforms:i,streaming:c}=e,{textures:l}=n,f=Za(r0(.67,2.72,-1.21),Ha,13.55,11.9,o?2048:4096,a),h=Za(r0(-.44,2.045,1.69),z2,14.62,10.27,o?1536:3584,a),d=Za(r0(10,4.62,-2),Ha,57,25.2,o?1536:3072,a),m=Za(r0(.47,2.71,-17.2),k2,34,27,o?832:2048,a),p=Za(r0(-.73,2.61,-4),Ha,10.82,8.32,o?640:1536,a),u=U8(o),b=E8(),v=N1(a3,[.29,.29],0,.584),x=N1([-2.261,2.342].map(j=>({x:j,y:Gn,z:-2.677,nx:-Math.sign(j),nz:0,w:3.72,h:3.04})),[.29,.29],.584,.416),y=.548,k=N1(m4,[.562,.294,.144],0,y,gl),L=N1(s3,[.5,.5],y,1-y,gl),M=new yr,w=new yr,P=G1();t.lamp=w;const D={...i,portalDay:I(1),fromOrbit:I(!1),nearVP:I(f.matrix),farVP:I(d.matrix),sideVP:I(h.matrix),clothVP:I(p.matrix),nearLight:I(f.texture),farLight:I(d.texture),sideLight:I(h.texture),flutter:I(p.texture),afternoon:I(Ha),sideKey:I(z2),wind:I(0),reel:I(0),hatch:I(0),serviceSwing:I(0),maintenance:I(0),levels:I(1),tracking:I(0),sequenceTime:I(0)},T={...D,diffuser:I(i4),fixturePower:I(c4),streetVP:I(m.matrix),streetLight:I(m.texture),courtyard:I(k2),transport:I(l.get("transport")??null),developed:I(l.has("transport")),fabrics:I(l.get("surfaces")),relief:I(l.get("relief")),labels:I(l.get("print")),channel:I(l.get("channel")),recorded:I(!1),mirrored:I(!1),planeY:I(0),floorReflection:I(null),reflectVP:I(P.vp),sashLeft:I(v.left),sashRight:I(v.right),sashLeaf:I(k.leaf),sashSet:I(0),sinkLeft:I(L.left),sinkRight:I(L.right),westTiles:I(x.left),eastTiles:I(x.right),tileReflection:I(!1),vanityVP:I(u.vp),vanitySize:I(u.region),vanity:I(null),silvered:I(!1),hasMirror:I(!1),bounce:I(1),eyePoint:I(new re)},S=N8(T,o),R=Wr(tu,{...D,steps:I(o?19:38),ao:I(!0)}),C={...T,fabrics:I(l.get("jardin")),relief:I(l.get("veines"))},F=new Map,N=new V2,_=new zr,J=new Z0;function Y(j,$,Pe,B=!1){const{geometry:_e,part:Ye,actor:Ie,pass:he}=$,W=he==="glass"||he==="grid"||he==="voile",Pt=he==="garden",Ct=j===M&&$.drawSpans,a0=!B&&(he==="solid"||he==="lit"),Ht=!B&&he==="lit",zt=B?2:W?1:Ht?3:0,Qo=Ie*32+(a0?16:0)+(Ct?8:0)+(Pt?4:0)+zt;if(!F.has(Qo)){const po=B?{}:W?{PAVILLON_TRANSPARENT:1}:{PAVILLON_OPAQUE:1};a0&&(po.OPAQUE_LENS=1,po[Ht?"PAVILLON_LIT":"PAVILLON_SOLID"]=1);const S1=Vn(E1,B?Z8:eu,{...Pt?C:T,motion:I(Ie)},{defines:po,side:Oa,transparent:W&&!B,depthWrite:B||!W,forceSinglePass:!0});S1.name="Le Pavillon · "+he+(B?" · ombre":""),F.set(Qo,S1)}const rt=new $n(_e,F.get(Qo));if(j===M&&!W&&!o&&Ye!=="return"){const po=Qo+4096;F.has(po)||F.set(po,Vn(E1,a0?X8:Q8,rt.material.uniforms,{colorWrite:!1,side:Oa})),rt.userData.prefill=F.get(po)}rt.name=Ye,rt.position.copy(r0(...Pe)),rt.rotation.y=-Math.PI/2,rt.updateMatrixWorld(),rt.matrixAutoUpdate=!1,j===M&&(!Ie&&!W&&P2(rt),(Ie||he==="glass")&&(rt.userData.trackMotion=!0),rt.userData.bounds=_e.boundingBox.clone().applyMatrix4(rt.matrixWorld),rt.frustumCulled=!1,Ct?.length>1?F8(rt,Ct):Ie||$8(rt,$.drawParts)),rt.renderOrder=he==="voile"?4:he==="grid"?2:W?3:he==="cut"||Pt?1:0,j.add(rt)}for(const j of t.batches){yield;const{part:$,actor:Pe,pass:B}=j;c&&Ns(j.geometry);for(const _e of j.offsets??[[0,0,0]])Y(M,j,_e),!(B==="glass"||B==="lit")&&(Y(w,j,_e,!0),($==="neighbours"||$==="garden")&&Y(m.scene,j,_e,!0),!(Pe===11||$==="side"||$==="backyard"||$==="plant"||$==="swing"||$==="elbow")&&($==="backdrop"||$==="rig"||$==="outside"||$==="gantry"||(!j.offsets&&(Pe===1||Pe===2||Pe===3)?(Y(p.scene,j,_e,!0),q2.has($)&&$!=="side"&&Y(h.scene,j,_e,!0)):((Cf.has($)||$==="service"||$==="garden")&&Y(f.scene,j,_e,!0),q2.has($)&&Y(h.scene,j,_e,!0),$!=="return"&&$!=="service"&&Y(d.scene,j,_e,!0)))))}const ue=new P0(r0(2.73,3.16,5.79),r0(3.96,5.52,5.5)),Ge=new P0(r0(-3.48,.01,-4.48),r0(1.48,6.12,-4.72)),le=new P0(r0(-.97,.005,5.76),r0(.81,2.32,5.53)),We=new P0(r0(-1.04,-.07,33.7),r0(1.04,2.3,33.07)),ut=new P0(r0(29.76,.001,10.55),r0(32.26,5.94,8.32)),ot=new P0(r0(29.76,3.47,14.44),r0(32.26,4.34,10.47));function at(j,$,Pe,B=null,_e=!1,Ye=!1){B&&_.setFromProjectionMatrix(J.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse));const Ie=B&&$.x<6.31&&$.z<5.498&&!_.intersectsBox(ue),he=B&&$.z>-4.464&&!_.intersectsBox(Ge),W=B&&($.z<5.45&&!_.intersectsBox(le)||Pe&&$.x>=4.94&&!_.intersectsBox(We)),Pt=$.z<15.1&&Ph($.x+p0,1.1),Ct=B&&$.y<2.37&&$.z>12.26&&($.z<14.44||Pt)&&$.x>2.4&&($.x<29.97||!_.intersectsBox(ut)&&!_.intersectsBox(ot)),a0=B&&$.z>6.12&&$.z<16.86&&$.x<1.14&&$.y<2.48&&!_.intersectsBox(le);for(const Ht of j.children){const zt=Ht.name,{bounds:Qo,cells:rt}=Ht.userData;Ht.visible=(!Ct||zt==="return"||zt==="service")&&au(zt,$,Pe)&&(!B||_.intersectsBox(Qo))&&!(a0&&zt!=="service"&&zt!=="plant"&&zt!=="swing"&&zt!=="elbow"&&zt!=="return")&&!(Ie&&Af.has(zt)&&zt!=="rig")&&!(he&&(zt==="neighbours"||zt==="backdrop"||zt==="garden")&&$.x>-3.43&&$.z>-4.43)&&!(W&&(zt==="service"||zt==="plant"||zt==="swing"))&&(!rt||(rt.batched?_e?O8(Ht,rt,_,T.mirrored.value?T.planeY.value:-1/0,Ye):vh(Ht,rt,_,null,T.mirrored.value?1:0,T.planeY.value,null):B8(Ht,_.planes,T.mirrored.value?T.planeY.value:-1/0)))}}let Ve;w.userData.prepare=j=>{at(w,fi(j.position),j.position.x<21.6);for(const $ of w.children)$.name==="orbit"&&($.visible=j.position.x>100)};const St=new P0,Ho=new P0;function Vt(j){return Ho.copy(j.geometry.boundingBox).applyMatrix4(j.matrixWorld).applyMatrix4(m.matrix)}for(const j of m.scene.children)j.material.uniforms.motion.value&&St.union(Vt(j));const{width:we,height:$e}=m.target;St.expandByVector(new re(3/we,3/$e,0));const Se=Math.max(0,Math.floor(we*St.min.x)),ht=Math.max(0,Math.floor($e*St.min.y)),vt=new wr(Se,ht,Math.min(we,Math.ceil(we*St.max.x))-Se,Math.min($e,Math.ceil($e*St.max.y))-ht);St.min.z=-1/0,St.max.z=1/0;const xa=m.scene.children.filter(j=>!St.intersectsBox(Vt(j))),hn=[f,h,d,m,p];let fo=0,dn=-100,Zo=-100,ho=1,ga,Xo,ya,wa;function mo(j){const $=a.getRenderTarget(),Pe=a.autoClear,B=a.getActiveCubeFace(),_e=a.getActiveMipmapLevel();try{a.autoClear=!0,j.render(a)}finally{a.setRenderTarget($,B,_e),a.autoClear=Pe}}function O(){return fo<hn.length&&(mo(hn[fo]),fo++),fo>=hn.length}const U=o?null:gh(a,M);function V(j,$){at(M,fi(j.position),!1,j);for(const Pe of M.children)Pe.name!=="return"&&(Pe.visible=!1);T.eyePoint.value.copy(j.position),T.hasMirror.value=T.tileReflection.value=T.silvered.value=!1,T.sashSet.value=0,a.autoClear=!0,a.setRenderTarget($),T.fromOrbit.value=!0;try{a.render(M,j)}finally{T.fromOrbit.value=!1}}function G(j,$,Pe,B,_e,Ye,Ie){const he=t.orbit?D8(j):0,{x:W,z:Pt}=j.position;T.portalDay.value=1-ps.smoothstep(e.motion?.orbit?.night??0,.16,.52);const Ct=j.position.y<.41&&W>30.8&&W<39&&Math.abs(Pt-p0)<1.19;t.orbit&&(he||Ct||W>33&&W<44&&Pt>p0+1&&Pt<-50)&&(Ve??=He.orbit=C8(e,n,t.orbit,w),Ve.warm.start()),He.mist=he===2?Ve.mist:R,He.sun=he===2?Ve.sun:Ha,he===2?(T.bounce.value=B.gi,e.set.prepareTorch(j,B,i.time.value,_e,Ye),Ve.draw(j,$,Pe,B,!0,V)):(Ve&&(!he||W>34.45)&&Ve.rest(),fe(j,$,Pe,B,_e,Ye,Ie),he===1&&Ve.draw(j,$,Pe,B,!1,V))}function fe(j,$,Pe,B,_e,Ye,Ie){const he=i.time.value,W=fi(j.position),Pt=B.reflectionMode!=="reference",Ct=!o&&!B.still&&!B.xr&&!B.uncull&&Ei(B.reflectionMode)==="adaptive",a0=e.motion?.pavillon,Ht=a0?.active?a0:null;S.update(W,Ht,B.still),T.maintenance.value=Ih(W.x,W.y,W.z),T.wind.value=T.sequenceTime.value=Ht?.time??he,T.tracking.value=Ht?.rewind||0,T.levels.value=1-(Ht?.stop||0),T.reel.value=Ht?.reel??he*3.016,T.hatch.value=e.motion?.hatch||0;const zt=W.z-15.82;if(Math.abs(zt)>1.46&&(ho=Math.sign(zt)),T.serviceSwing.value=ho*(1-ps.smoothstep(Math.abs(zt),.934,1.46)),a0&&(a0.hatch=T.hatch.value,a0.serviceSwing=T.serviceSwing.value),T.bounce.value=B.gi,R.uniforms.ao.value=B.ao,R.uniforms.steps.value=o?18:B.quality==="low"?24:44,Ie||e.set.prepareTorch(j,B,he,_e,Ye),W.x<7.2&&W.z<9.1&&(Ye||Math.abs(he-dn)>1/(o?20:42))&&(mo(p),dn=he),vt.z>0&&vt.w>0&&!Ie&&W.z<2.08&&W.x<4.84&&(Ye||Math.abs(T.wind.value-Zo)>1/(o?12:24))&&(_.setFromProjectionMatrix(J.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse)),W.z<-4.46||_.intersectsBox(Ge))){const Dt=m.target;Dt.scissor.copy(vt),Dt.scissorTest=!0;for(const $0 of xa)$0.visible=!1;try{mo(m)}finally{for(const $0 of xa)$0.visible=!0;Ba(Dt)}Zo=T.wind.value}const Qo=a.autoClear;a.autoClear=!0,T.vanity.value=null,T.silvered.value=!1,T.sashSet.value=0,T.tileReflection.value=!1,T.hasMirror.value=!1,T.floorReflection.value=null;const rt=B.reflections&&!Ie&&W.y>Gn&&W.z<.31&&W.x>-2.4&&W.x<2.51,po=W.y<2.7&&W.z>5.35&&(W.x<1.62||Math.abs(W.z-13.35)<1.43),S1=!Ie&&W.x<5.2&&W.z<10.35&&W.z>-5.1&&(W.y<3.04||W.y>Gn+.025);if(B.reflections&&W.y>.09&&(po||S1)){const Dt=Pe[0];Ba(Dt);const $0=W.y>Gn?qr+Gn+.005:qr;P.update(j,$0,!0,1.069),N.makeEmpty();for(const uo of W.y>Gn?ou:nu)Yr(uo,$0-.026,P.vp,N),Yr(uo,$0+.026,P.vp,N);if(!N.isEmpty()){const uo=!rt&&Ei(B.reflectionMode)==="adaptive"&&!B.still&&!B.torch&&!Ie&&!T.hatch.value&&(Ht?.seconds??-1)<0,za=uo?.125:.121;rt?Dt.floorBudget?.begin(0):Dt.floorBudget?.fit(N,za),Ui(P.camera,Dt,N,za),Y2(P.camera,$0+.008)&&(T.planeY.value=$0,(!uo||Ye||!b.reuse(Dt,P,$0,e.frame,he,B.gi,N))&&(T.eyePoint.value.copy(P.camera.position),T.mirrored.value=!0,a.setRenderTarget(Dt),at(M,W,Ie,P.camera,Pt,Ct),U?.(P.camera,Dt),Us(a,M,P.camera,$0),a.autoClear=!0,T.mirrored.value=!1,uo&&b.save(Dt,P,$0,e.frame,he,B.gi)),T.floorReflection.value=Dt.texture,T.hasMirror.value=!0)}}const al=B.reflections&&!Ie&&!o&&B.quality!=="low",si=al&&W.y<Gn&&W.x<6.36&&W.z<17.72,Or=al&&rt&&W.z<-.76,rl=Or&&W.z<-.83&&W.x>-2.245&&W.x<2.33;if(rl||x.invalidate(),Or||v.invalidate(),si||(k.invalidate(),L.invalidate()),rt||si){const Dt=Pe[2],$0=Ye||Pt&&(ga!==Dt||Xo!==Dt.reflectionVersion||wa||ya!==B.gi),uo=Ga=>at(M,W,Ie,Ga,Pt,Ct),za=Ga=>Ga.render(a,M,j,Dt,T.eyePoint.value,uo,he,$0,B.torch,W),ii=Or?za(v):si?Math.max(za(k),za(L)):0,ci=rl?za(x):0,sl=rt&&u.render(a,M,j,Dt,T.eyePoint.value,uo,Math.max(ii,ci));if(ga=Dt,Xo=Dt.reflectionVersion,wa=B.torch,ya=B.gi,(ii||sl||ci)&&(T.vanity.value=Dt.texture),T.tileReflection.value=ci>0,T.silvered.value=sl,ii){const Ga=Or?v:k;T.sashSet.value=Or?94:96,T.sashLeft.value=Ga.left,T.sashRight.value=Ga.right}}at(M,W,Ie,j),a.setRenderTarget($),a.autoClear=!Ie,T.eyePoint.value.copy(j.position),U?.(j,$),a.render(M,j),a.autoClear=Qo}let ie;function Ze(j,$,Pe,B){if($.position.x>100)return Ve?.drawMotion(j,Pe,B);ie??=dl(M,E1,T),ie.draw(j,$,Pe)}function ae(){ie?.dispose(),Ve?.dispose(),S.dispose(),G2(M,w,...hn.map(j=>j.scene));for(const[j,$]of F)j>=4096&&$.dispose();F.clear();for(const j of hn)j.dispose();R.material.dispose(),t.lamp=null}function Ne({main:j,mirror:$,colored:Pe,settings:B}){const _e=U?[...M.children,...bh(M)]:M.children,Ye=[...hn.map(Ie=>[Ie.target,Ie.scene.children]),[j,_e],[Pe,[R.mesh]]];return B.reflections&&Ye.push([$[0],_e]),B.torch&&Ye.push([$[0],w.children.filter(Ie=>Ie.name!=="orbit")]),B.advanced&&(ie??=dl(M,E1,T),Ye.push(ie.passes(e.vectors.field))),Ye}const He={orbit:Ve,sun:Ha,near:f,side:h,far:d,u:T,practicals:Sc,mist:R,prepare:O,draw:G,drawMotion:Ze,dispose:ae,passes:Ne};try{if(s)!o&&!r&&(He.prepare=uh(a,ru(hn),O,8*1024*1024));else for(;!O(););}catch(j){throw ae(),j}return He}const M2=Object.assign({"./media/channel.webp":Ch,"./media/jardin-s.webp":Dh,"./media/jardin.webp":$h,"./media/print-s.webp":Fh,"./media/print.webp":Oh,"./media/relief-s.webp":Bf,"./media/relief.webp":Of,"./media/surfaces-s.webp":Ff,"./media/surfaces.webp":$f,"./media/transport.webp":Bh,"./media/veines-s.webp":_h,"./media/veines.webp":Vh}),cu=Object.assign({"./media/corners-s.bin":Nh,"./media/corners.bin":Eh});async function lu(e,t){const n=await fetch(e,{signal:t});if(!n.ok)throw Error("Missing Pavillon contact data");const s=n.body.pipeThrough(new DecompressionStream("gzip"));return new Response(s).arrayBuffer()}async function fu(e,t){const n=cu[e?"./media/corners-s.bin":"./media/corners.bin"],s=n&&typeof DecompressionStream<"u"?lu(n,t):null;s?.catch(()=>{});let r;if(typeof Worker<"u")try{return C2(await L2(()=>new Worker(new URL(""+new URL("pavillon.worker-DapbUpQF.js",import.meta.url).href,import.meta.url),{type:"module"}),{compact:e,waitForContact:!!s},t,s))}catch(f){Ro(t),r=f}const a=await s;Ro(t),r&&console.info("Assembling Le Pavillon in this thread",r.message);const[{buildPavillon:o},{partition:i},{keepsakes:c}]=await Promise.all([U1(()=>import("./layout-CPy7Xpv8.js"),__vite__mapDeps([21,3,4,1,2,5,6,7,8,9,10,11,12,13,14,15,16,22,17,18,19,20]),import.meta.url),U1(()=>import("./cells-C9Fy3ksj.js"),__vite__mapDeps([23,4,1,2,5,6,10,7,8,17,18,3,9,11,12,13,14,15,19,20]),import.meta.url),U1(()=>import("./keepsakes-zSqcdD0s.js"),__vite__mapDeps([24,3,4,1,2,5,6,7,8,9,10,11,12,13,14,15,22,17,18,19,20]),import.meta.url)]);Ro(t);const l=i(X2(o(e),a));return l.batches.push(...c(e)),l}async function hu(e,t,n,s=()=>{},r=null,a=!1){const{signal:o}=n,i=new Map,c=Gf(e,o),l=t&&!a?null:Wf(o,{parallel:!1}),f=fu(t,o),h=t4(t,n,i,r);h.catch(d=>n.abort(d)),f.catch(d=>n.abort(d));try{const d=["surfaces","relief","print","channel","jardin","veines"];M2["./media/transport.webp"]&&d.push("transport");const m=d.map(u=>fetch(M2["./media/"+u+(t&&u!=="channel"&&u!=="transport"?"-s":"")+".webp"],{signal:o}).then(b=>{if(!b.ok)throw Error("Missing Le Pavillon surface "+u);return b.blob()}));for(const u of m)u.catch(()=>{});for(const[u,b]of d.entries()){const v=await m[u];Ro(o);const x=l&&b!=="channel"?await l.decode(v,!0):null;Ro(o);const y=x??await createImageBitmap(v,{imageOrientation:"flipY",colorSpaceConversion:"none",premultiplyAlpha:"none"});if(b==="transport"&&(y.width!==Pc||y.height!==l3))throw y.close?.(),Error("Incorrect Pavillon transport dimensions");const k=x?new M1(x.data,x.width,x.height):new wc(y);k.minFilter=b==="transport"?f1:zc,k.magFilter=f1,k.generateMipmaps=b!=="transport",k.flipY=!1,k.needsUpdate=!0,k.name="Pavillon "+b,k.anisotropy=b==="transport"?1:t?3:8,k.onUpdate=()=>{k.image={width:y.width,height:y.height},y.close?.(),k.onUpdate=null},i.set(b,k),await c(k),s(.18+.62*(u+1)/d.length)}const p=await f;return p.orbit=await h,p.blockers.push(...p.orbit.model.blockers),p.create=su,s(.84),{model:p,assets:{textures:i}}}catch(d){n.abort(d);for(const m of i.values())m.onUpdate?.(),m.dispose();throw o.reason??d}finally{l?.close()}}const Gu=Object.freeze(Object.defineProperty({__proto__:null,loadMaison:hu},Symbol.toStringTag,{value:"Module"}));export{Nu as A,Du as B,$u as C,Fu as D,Ou as E,Bu as F,Vu as G,ku as H,Iu as I,Pu as J,Ru as K,Gu as L,Tu as a,Mu as b,Dc as c,md as d,ud as e,Ca as f,hd as g,Lu as h,qu as i,vd as j,Su as k,Hi as l,n3 as m,zu as n,Uu as o,J2 as p,Eu as q,Tc as r,h4 as s,Ws as t,Wa as u,_l as v,ju as w,Au as x,_u as y,Cu as z};
