(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function e(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=e(r);fetch(r.href,s)}})();const Be=(n,t=0,e=1)=>Math.max(t,Math.min(e,n)),Mn=(n,t,e)=>n+(t-n)*e;function de(n,t,e){let i=Be((e-n)/(t-n));return i*i*(3-2*i)}function ur(n){let t=n|0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function $h(n){let t=ur(n),e=Float32Array.from({length:65536},()=>t()*2-1);return function(i,r){let s=Math.floor(i),o=Math.floor(r),a=i-s,c=r-o;a*=a*(3-2*a),c*=c*(3-2*c);let l=s&255,d=s+1&255,h=(o&255)*256,f=(o+1&255)*256;return Mn(Mn(e[l+h],e[d+h],a),Mn(e[l+f],e[d+f],a),c)}}function yd(n){const t=ur(n),e=$h(n+123),i=t()*6,r=A=>13.65+4.7*Math.sin(.133*A+.8)-.293*A+1.35*Math.sin(.24*A+i),s=A=>2.65+.55*Math.sin(A*.22+i)+.5*Math.cos(A*.09)+.77*de(10,22,A),o=[9.5,24,-21].map((A,v)=>({x:r(A),z:A,length:s(A)*2+4,width:v?1.6:2.28})),a=t()*.18-.09,c=[];function l(A,v=15.8,M=14.2){let L=A*Math.PI/10+a;return{x:-3.1+Math.sin(L)*v,z:Math.cos(L)*M-1}}for(let A=0;A<20;A++){let{x:v,z:M}=l(A,15.8+t()*.8,14.2+t()*.65);c.push({x:v,z:M,gate:[0,4,10,15].includes(A)})}let d={x:-2.6,z:3.4},h={town:d,gate:c[0],forest:{x:-26,z:8},dam:{x:r(-12),z:-12},ruin:{x:23,z:-6},bridge:o[0],wild:{x:31,z:-21}},f=[];const u=(A,...v)=>{let M=v.map(P=>Array.isArray(P)?{x:P[0],z:P[1]}:P),L=[];for(let P=0;P<M.length-1;P++){let C=M[P-1]||M[P],U=M[P],I=M[P+1],D=M[P+2]||I;for(let X=0;X<10;X++){let G=X/10,nt=k=>U[k]+.5*G*(I[k]-C[k]+G*(2*C[k]-5*U[k]+4*I[k]-D[k]+G*(3*U[k]-3*I[k]-C[k]+D[k])));L.push({x:nt("x"),z:nt("z")})}}L.push(M.at(-1)),f.push({width:A,arr:L})};let[g,_,p]=o;u(1.47,[-43,31],[-27,25],[-15,18],[-7,17],c[0],[-3,8],d,[-4,-1],[-5,-4]),u(1.72,[-44,-7],[-29,-5],c[15],[-12,2],d,[4,4.7],c[4],[g.x-g.length/2,9.5],[g.x+g.length/2,9.5],[26,10],[36,15],[46,14]),u(.91,c[0],[-6,19],[_.x-_.length/2,24],[_.x+_.length/2,24],[15,29],[34,27]),u(1.16,d,[1,-1],[2,-8],c[10],[-3,-21],[p.x-p.length/2,-21],[p.x+p.length/2,-21],[33,-30]),u(.93,c[15],[-12,-5],[-12,-10],[-7,-12],[-2,-12],[5,-9],[8,-4],[7,2],[6,7],[2,10],[-5,10],[-11,8],[-14,4],c[15]),u(.76,[25,10],[24,3],h.ruin,[26,-13],[30,-24]),u(.93,[-26,-4],[-22,6],[-24,11],[-18,20]),u(.8,[-4,8],[-8,6],[-9,2],[-10,-5]),u(.78,[3,5],[4.5,0],[3,-5]);const m=[],S="榛果 云雀 赤铜 溪畔 铁杉 蔷薇 新月 渡鸦 橡木 黑松 白桦 荆棘 鹿角 蜂蜜 石楠 暮钟 月牙 琥珀 风铃 苜蓿 蓝鸢 雀舌 林梢 金羽 灰雁 银露 灰岩 雪绒 星辉 绯红 斑鸠 山羊 绣球 青藤 晨雾 海棠 岩兰 花楸 胡桃 云杉 白栎 山茶".split(" "),y={house:["小舍","庭院","石屋","宅邸","阁楼","小筑","人家","木屋","花园"],keep:["王堡"],tower:["瞭望塔"],farm:["庄园"],mill:["风车坊"],market:["集市"],chapel:["礼拜堂"],tavern:["酒馆"],smith:["锻坊"],ruin:["遗迹"]};function x(A,v,M,L,P,C,U){let I=m.length;if(!U)do U=S[Math.floor(t()*S.length)]+y[A][Math.floor(t()*y[A].length)];while(m.some(X=>X.name===U));let D={id:I,seed:Math.floor(t()*1e9),type:A,x:v,z:M,w:L,d:P,rot:C,name:U,hp:100,level:A==="keep"?3:t()>.78?2:1,built:!0};return m.push(D),D}x("keep",-5.5,-5.35,10,8,.11+a,"星冠堡"),x("ruin",h.ruin.x,h.ruin.z,5,4.8,-.33,"失落的星门"),x("chapel",5.24,-3.3,3.35,4.1,-.35,"晨光大教堂"),x("mill",-16,14.6,2.8,2.7,.48,"南野风车坊"),x("market",-.4,2.1,2.4,2,-.38,"石榴集市"),x("smith",8.93,1.13,2.3,2.23,-.4),x("tavern",-6.7,3.8,2.75,2.31,1.25,"跳鹿酒馆"),x("tower",-14,-5.6,2.2,2.2,0),x("farm",-21,10,2.8,2.7,.19),x("mill",21.9,6,2.7,2.6,-.31),x("farm",17,16,3,2.6,-.47);const E=(A,v)=>Math.hypot(A.x-v.x,A.z-v.z),w=A=>{let{x:v,z:M,w:L,d:P}=A;if(Math.abs(v-r(M))<s(M)+2.7||E(A,d)<2.34||c.some(I=>E(A,I)<(I.gate?2.6:1.58)))return!1;let C=1e5,U;for(let I of f)for(let D of I.arr){let X=(v-D.x)**2+(M-D.z)**2;if(X<C&&(C=X,U=D),X<(.41*I.width+Math.min(L,P)*.41)**2)return!1}return C>20?!1:(A.rot=Math.atan2(U.x-v,U.z-M)+(t()-.5)*.32,m.every(I=>{let D=Math.cos(I.rot),X=Math.sin(I.rot),G=I.x-v,nt=I.z-M;return Math.hypot(Math.max(0,Math.abs(G*D-nt*X)-I.w/2),Math.max(0,Math.abs(G*X+nt*D)-I.d/2))>Math.max(L,P)*.49+.12}))};for(let A=0;A<3;A++)for(let v=0;v<4500&&m.length<[57,71,97][A];v++){let M=-3+(t()-.5)*(A?55:29),L=-1+(t()-.5)*(A?43:26),P=Math.hypot((M+3)/15.8,(L+1)/14.4);if(A?P<1.15||P>1.85:P>.89)continue;let C=1.66+t()*.95,U=1.48+t()*.76,I={x:M,z:L,w:C,d:U};w(I)&&(x(v%19===8?"tavern":v%27===2?"smith":"house",M,L,C,U,I.rot).built=A!==2)}let T=[];for(let[A,v,M,L,P]of[[-12,14,4.2,2,.18],[-13,20,6.8,3,-.26],[-17,22,4.6,3,-.24],[-21,15,5,4,-.4],[11,19,5,5,-.18],[16,21,4.6,7,-.18],[21,18,4,7,.08],[26,15,4,6,.1],[-26,5,4,7,.2],[-23,-11,6,6,-.18],[-10,-19,7,4,.2],[2,-17,5,4,.2]])T.push({x:A,z:v,w:M,d:L,a:P,code:t()});return{seed:n,n:e,river:r,span:s,bridges:o,wall:c,paths:f,sites:h,buildings:m,fields:T}}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Zc="180",qh=0,Hu=1,Yh=2,bd=1,Sd=2,zi=3,Vi=0,Sn=1,je=2,ar=0,ms=1,ba=2,Vu=3,Gu=4,jh=5,Pr=100,Zh=101,Kh=102,Jh=103,Qh=104,tp=200,ep=201,np=202,ip=203,kl=204,Hl=205,rp=206,sp=207,op=208,ap=209,lp=210,cp=211,up=212,fp=213,dp=214,Vl=0,Gl=1,Wl=2,Ms=3,Xl=4,$l=5,ql=6,Yl=7,Fa=0,hp=1,pp=2,lr=0,mp=1,gp=2,_p=3,vp=4,xp=5,Mp=6,yp=7,Ed=300,ys=301,bs=302,jl=303,Zl=304,Oa=306,uo=1e3,Fr=1001,Kl=1002,zn=1003,bp=1004,No=1005,yn=1006,Ja=1007,yi=1008,Sp=1008,xi=1009,Td=1010,Ad=1011,fo=1012,Kc=1013,fr=1014,bi=1015,Ps=1016,Jc=1017,Qc=1018,ho=1020,Rd=35902,wd=35899,Cd=1021,Ld=1022,_i=1023,po=1026,mo=1027,tu=1028,eu=1029,Pd=1030,nu=1031,iu=1033,ma=33776,ga=33777,_a=33778,va=33779,Jl=35840,Ql=35841,tc=35842,ec=35843,nc=36196,ic=37492,rc=37496,sc=37808,oc=37809,ac=37810,lc=37811,cc=37812,uc=37813,fc=37814,dc=37815,hc=37816,pc=37817,mc=37818,gc=37819,_c=37820,vc=37821,xc=36492,Mc=36494,yc=36495,bc=36283,Sc=36284,Ec=36285,Tc=36286,Ep=3200,Dd=3201,za=0,Tp=1,rr="",hn="srgb",Ss="srgb-linear",Sa="linear",ye="srgb",qr=7680,Wu=519,Ap=512,Rp=513,wp=514,Id=515,Cp=516,Lp=517,Pp=518,Dp=519,Ac=35044,Es=35048,Xu="300 es",Si=2e3,Ea=2001;class Ds{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const r=i[t];if(r!==void 0){const s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,t);t.target=null}}}const sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let $u=1234567;const io=Math.PI/180,go=180/Math.PI;function ki(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(sn[n&255]+sn[n>>8&255]+sn[n>>16&255]+sn[n>>24&255]+"-"+sn[t&255]+sn[t>>8&255]+"-"+sn[t>>16&15|64]+sn[t>>24&255]+"-"+sn[e&63|128]+sn[e>>8&255]+"-"+sn[e>>16&255]+sn[e>>24&255]+sn[i&255]+sn[i>>8&255]+sn[i>>16&255]+sn[i>>24&255]).toLowerCase()}function oe(n,t,e){return Math.max(t,Math.min(e,n))}function ru(n,t){return(n%t+t)%t}function Ip(n,t,e,i,r){return i+(n-t)*(r-i)/(e-t)}function Up(n,t,e){return n!==t?(e-n)/(t-n):0}function ro(n,t,e){return(1-e)*n+e*t}function Np(n,t,e,i){return ro(n,t,1-Math.exp(-e*i))}function Fp(n,t=1){return t-Math.abs(ru(n,t*2)-t)}function Op(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function zp(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Bp(n,t){return n+Math.floor(Math.random()*(t-n+1))}function kp(n,t){return n+Math.random()*(t-n)}function Hp(n){return n*(.5-Math.random())}function Vp(n){n!==void 0&&($u=n);let t=$u+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Gp(n){return n*io}function Wp(n){return n*go}function Xp(n){return(n&n-1)===0&&n!==0}function $p(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function qp(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Yp(n,t,e,i,r){const s=Math.cos,o=Math.sin,a=s(e/2),c=o(e/2),l=s((t+i)/2),d=o((t+i)/2),h=s((t-i)/2),f=o((t-i)/2),u=s((i-t)/2),g=o((i-t)/2);switch(r){case"XYX":n.set(a*d,c*h,c*f,a*l);break;case"YZY":n.set(c*f,a*d,c*h,a*l);break;case"ZXZ":n.set(c*h,c*f,a*d,a*l);break;case"XZX":n.set(a*d,c*g,c*u,a*l);break;case"YXY":n.set(c*u,a*d,c*g,a*l);break;case"ZYZ":n.set(c*g,c*u,a*d,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function pi(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function _e(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const jp={DEG2RAD:io,RAD2DEG:go,generateUUID:ki,clamp:oe,euclideanModulo:ru,mapLinear:Ip,inverseLerp:Up,lerp:ro,damp:Np,pingpong:Fp,smoothstep:Op,smootherstep:zp,randInt:Bp,randFloat:kp,randFloatSpread:Hp,seededRandom:Vp,degToRad:Gp,radToDeg:Wp,isPowerOfTwo:Xp,ceilPowerOfTwo:$p,floorPowerOfTwo:qp,setQuaternionFromProperEuler:Yp,normalize:_e,denormalize:pi};class Zt{constructor(t=0,e=0){Zt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6],this.y=r[1]*e+r[4]*i+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(oe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(oe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),r=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*i-o*r+t.x,this.y=s*r+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Co{constructor(t=0,e=0,i=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=r}static slerpFlat(t,e,i,r,s,o,a){let c=i[r+0],l=i[r+1],d=i[r+2],h=i[r+3];const f=s[o+0],u=s[o+1],g=s[o+2],_=s[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=d,t[e+3]=h;return}if(a===1){t[e+0]=f,t[e+1]=u,t[e+2]=g,t[e+3]=_;return}if(h!==_||c!==f||l!==u||d!==g){let p=1-a;const m=c*f+l*u+d*g+h*_,S=m>=0?1:-1,y=1-m*m;if(y>Number.EPSILON){const E=Math.sqrt(y),w=Math.atan2(E,m*S);p=Math.sin(p*w)/E,a=Math.sin(a*w)/E}const x=a*S;if(c=c*p+f*x,l=l*p+u*x,d=d*p+g*x,h=h*p+_*x,p===1-a){const E=1/Math.sqrt(c*c+l*l+d*d+h*h);c*=E,l*=E,d*=E,h*=E}}t[e]=c,t[e+1]=l,t[e+2]=d,t[e+3]=h}static multiplyQuaternionsFlat(t,e,i,r,s,o){const a=i[r],c=i[r+1],l=i[r+2],d=i[r+3],h=s[o],f=s[o+1],u=s[o+2],g=s[o+3];return t[e]=a*g+d*h+c*u-l*f,t[e+1]=c*g+d*f+l*h-a*u,t[e+2]=l*g+d*u+a*f-c*h,t[e+3]=d*g-a*h-c*f-l*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,r){return this._x=t,this._y=e,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,r=t._y,s=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),d=a(r/2),h=a(s/2),f=c(i/2),u=c(r/2),g=c(s/2);switch(o){case"XYZ":this._x=f*d*h+l*u*g,this._y=l*u*h-f*d*g,this._z=l*d*g+f*u*h,this._w=l*d*h-f*u*g;break;case"YXZ":this._x=f*d*h+l*u*g,this._y=l*u*h-f*d*g,this._z=l*d*g-f*u*h,this._w=l*d*h+f*u*g;break;case"ZXY":this._x=f*d*h-l*u*g,this._y=l*u*h+f*d*g,this._z=l*d*g+f*u*h,this._w=l*d*h-f*u*g;break;case"ZYX":this._x=f*d*h-l*u*g,this._y=l*u*h+f*d*g,this._z=l*d*g-f*u*h,this._w=l*d*h+f*u*g;break;case"YZX":this._x=f*d*h+l*u*g,this._y=l*u*h+f*d*g,this._z=l*d*g-f*u*h,this._w=l*d*h-f*u*g;break;case"XZY":this._x=f*d*h-l*u*g,this._y=l*u*h-f*d*g,this._z=l*d*g+f*u*h,this._w=l*d*h+f*u*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,r=Math.sin(i);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],r=e[4],s=e[8],o=e[1],a=e[5],c=e[9],l=e[2],d=e[6],h=e[10],f=i+a+h;if(f>0){const u=.5/Math.sqrt(f+1);this._w=.25/u,this._x=(d-c)*u,this._y=(s-l)*u,this._z=(o-r)*u}else if(i>a&&i>h){const u=2*Math.sqrt(1+i-a-h);this._w=(d-c)/u,this._x=.25*u,this._y=(r+o)/u,this._z=(s+l)/u}else if(a>h){const u=2*Math.sqrt(1+a-i-h);this._w=(s-l)/u,this._x=(r+o)/u,this._y=.25*u,this._z=(c+d)/u}else{const u=2*Math.sqrt(1+h-i-a);this._w=(o-r)/u,this._x=(s+l)/u,this._y=(c+d)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(oe(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const r=Math.min(1,e/i);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,r=t._y,s=t._z,o=t._w,a=e._x,c=e._y,l=e._z,d=e._w;return this._x=i*d+o*a+r*l-s*c,this._y=r*d+o*c+s*a-i*l,this._z=s*d+o*l+i*c-r*a,this._w=o*d-i*a-r*c-s*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,r=this._y,s=this._z,o=this._w;let a=o*t._w+i*t._x+r*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;const c=1-a*a;if(c<=Number.EPSILON){const u=1-e;return this._w=u*o+e*this._w,this._x=u*i+e*this._x,this._y=u*r+e*this._y,this._z=u*s+e*this._z,this.normalize(),this}const l=Math.sqrt(c),d=Math.atan2(l,a),h=Math.sin((1-e)*d)/l,f=Math.sin(e*d)/l;return this._w=o*h+this._w*f,this._x=i*h+this._x*f,this._y=r*h+this._y*f,this._z=s*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class it{constructor(t=0,e=0,i=0){it.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(qu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(qu.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*r,this.y=s[1]*e+s[4]*i+s[7]*r,this.z=s[2]*e+s[5]*i+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,r=this.z,s=t.elements,o=1/(s[3]*e+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*e+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*e+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(t){const e=this.x,i=this.y,r=this.z,s=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*r-a*i),d=2*(a*e-s*r),h=2*(s*i-o*e);return this.x=e+c*l+o*h-a*d,this.y=i+c*d+a*l-s*h,this.z=r+c*h+s*d-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*r,this.y=s[1]*e+s[5]*i+s[9]*r,this.z=s[2]*e+s[6]*i+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this.z=oe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this.z=oe(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(oe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,r=t.y,s=t.z,o=e.x,a=e.y,c=e.z;return this.x=r*c-s*a,this.y=s*o-i*c,this.z=i*a-r*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Qa.copy(this).projectOnVector(t),this.sub(Qa)}reflect(t){return this.sub(Qa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(oe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,r=this.z-t.z;return e*e+i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const r=Math.sin(e)*t;return this.x=r*Math.sin(i),this.y=Math.cos(e)*t,this.z=r*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Qa=new it,qu=new Co;class Jt{constructor(t,e,i,r,s,o,a,c,l){Jt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,r,s,o,a,c,l)}set(t,e,i,r,s,o,a,c,l){const d=this.elements;return d[0]=t,d[1]=r,d[2]=a,d[3]=e,d[4]=s,d[5]=c,d[6]=i,d[7]=o,d[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,r=e.elements,s=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],d=i[4],h=i[7],f=i[2],u=i[5],g=i[8],_=r[0],p=r[3],m=r[6],S=r[1],y=r[4],x=r[7],E=r[2],w=r[5],T=r[8];return s[0]=o*_+a*S+c*E,s[3]=o*p+a*y+c*w,s[6]=o*m+a*x+c*T,s[1]=l*_+d*S+h*E,s[4]=l*p+d*y+h*w,s[7]=l*m+d*x+h*T,s[2]=f*_+u*S+g*E,s[5]=f*p+u*y+g*w,s[8]=f*m+u*x+g*T,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],d=t[8];return e*o*d-e*a*l-i*s*d+i*a*c+r*s*l-r*o*c}invert(){const t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],d=t[8],h=d*o-a*l,f=a*c-d*s,u=l*s-o*c,g=e*h+i*f+r*u;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=h*_,t[1]=(r*l-d*i)*_,t[2]=(a*i-r*o)*_,t[3]=f*_,t[4]=(d*e-r*c)*_,t[5]=(r*s-a*e)*_,t[6]=u*_,t[7]=(i*c-l*e)*_,t[8]=(o*e-i*s)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,r,s,o,a){const c=Math.cos(s),l=Math.sin(s);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-r*l,r*c,-r*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(tl.makeScale(t,e)),this}rotate(t){return this.premultiply(tl.makeRotation(-t)),this}translate(t,e){return this.premultiply(tl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let r=0;r<9;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const tl=new Jt;function Ud(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Ta(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Zp(){const n=Ta("canvas");return n.style.display="block",n}const Yu={};function _o(n){n in Yu||(Yu[n]=!0,console.warn(n))}function Kp(n,t,e){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:i()}}setTimeout(s,e)})}const ju=new Jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Zu=new Jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Jp(){const n={enabled:!0,workingColorSpace:Ss,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===ye&&(r.r=Hi(r.r),r.g=Hi(r.g),r.b=Hi(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ye&&(r.r=gs(r.r),r.g=gs(r.g),r.b=gs(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===rr?Sa:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return _o("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return _o("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ss]:{primaries:t,whitePoint:i,transfer:Sa,toXYZ:ju,fromXYZ:Zu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:hn},outputColorSpaceConfig:{drawingBufferColorSpace:hn}},[hn]:{primaries:t,whitePoint:i,transfer:ye,toXYZ:ju,fromXYZ:Zu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:hn}}}),n}const pe=Jp();function Hi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function gs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Yr;class Qp{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Yr===void 0&&(Yr=Ta("canvas")),Yr.width=t.width,Yr.height=t.height;const r=Yr.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),i=Yr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Ta("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const r=i.getImageData(0,0,t.width,t.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Hi(s[o]/255)*255;return i.putImageData(r,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Hi(e[i]/255)*255):e[i]=Hi(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let t0=0;class su{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:t0++}),this.uuid=ki(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(el(r[o].image)):s.push(el(r[o]))}else s=el(r);i.url=s}return e||(t.images[this.uuid]=i),i}}function el(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Qp.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let e0=0;const nl=new it;class ln extends Ds{constructor(t=ln.DEFAULT_IMAGE,e=ln.DEFAULT_MAPPING,i=Fr,r=Fr,s=yn,o=yi,a=_i,c=xi,l=ln.DEFAULT_ANISOTROPY,d=rr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:e0++}),this.uuid=ki(),this.name="",this.source=new su(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Zt(0,0),this.repeat=new Zt(1,1),this.center=new Zt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(nl).x}get height(){return this.source.getSize(nl).y}get depth(){return this.source.getSize(nl).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const r=this[e];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ed)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case uo:t.x=t.x-Math.floor(t.x);break;case Fr:t.x=t.x<0?0:1;break;case Kl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case uo:t.y=t.y-Math.floor(t.y);break;case Fr:t.y=t.y<0?0:1;break;case Kl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}ln.DEFAULT_IMAGE=null;ln.DEFAULT_MAPPING=Ed;ln.DEFAULT_ANISOTROPY=1;class ke{constructor(t=0,e=0,i=0,r=1){ke.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,r){return this.x=t,this.y=e,this.z=i,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,r=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*e+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*e+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*e+o[7]*i+o[11]*r+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,r,s;const c=t.elements,l=c[0],d=c[4],h=c[8],f=c[1],u=c[5],g=c[9],_=c[2],p=c[6],m=c[10];if(Math.abs(d-f)<.01&&Math.abs(h-_)<.01&&Math.abs(g-p)<.01){if(Math.abs(d+f)<.1&&Math.abs(h+_)<.1&&Math.abs(g+p)<.1&&Math.abs(l+u+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(l+1)/2,x=(u+1)/2,E=(m+1)/2,w=(d+f)/4,T=(h+_)/4,A=(g+p)/4;return y>x&&y>E?y<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(y),r=w/i,s=T/i):x>E?x<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(x),i=w/r,s=A/r):E<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(E),i=T/s,r=A/s),this.set(i,r,s,e),this}let S=Math.sqrt((p-g)*(p-g)+(h-_)*(h-_)+(f-d)*(f-d));return Math.abs(S)<.001&&(S=1),this.x=(p-g)/S,this.y=(h-_)/S,this.z=(f-d)/S,this.w=Math.acos((l+u+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this.z=oe(this.z,t.z,e.z),this.w=oe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this.z=oe(this.z,t,e),this.w=oe(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(oe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class n0 extends Ds{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:yn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new ke(0,0,t,e),this.scissorTest=!1,this.viewport=new ke(0,0,t,e);const r={width:t,height:e,depth:i.depth},s=new ln(r);this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){const e={minFilter:yn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const r=Object.assign({},t.textures[e].image);this.textures[e].source=new su(r)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Gi extends n0{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class Nd extends ln{constructor(t=null,e=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=zn,this.minFilter=zn,this.wrapR=Fr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class i0 extends ln{constructor(t=null,e=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=zn,this.minFilter=zn,this.wrapR=Fr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Wi{constructor(t=new it(1/0,1/0,1/0),e=new it(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(oi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(oi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=oi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,oi):oi.fromBufferAttribute(s,o),oi.applyMatrix4(t.matrixWorld),this.expandByPoint(oi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Fo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Fo.copy(i.boundingBox)),Fo.applyMatrix4(t.matrixWorld),this.union(Fo)}const r=t.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,oi),oi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(zs),Oo.subVectors(this.max,zs),jr.subVectors(t.a,zs),Zr.subVectors(t.b,zs),Kr.subVectors(t.c,zs),qi.subVectors(Zr,jr),Yi.subVectors(Kr,Zr),_r.subVectors(jr,Kr);let e=[0,-qi.z,qi.y,0,-Yi.z,Yi.y,0,-_r.z,_r.y,qi.z,0,-qi.x,Yi.z,0,-Yi.x,_r.z,0,-_r.x,-qi.y,qi.x,0,-Yi.y,Yi.x,0,-_r.y,_r.x,0];return!il(e,jr,Zr,Kr,Oo)||(e=[1,0,0,0,1,0,0,0,1],!il(e,jr,Zr,Kr,Oo))?!1:(zo.crossVectors(qi,Yi),e=[zo.x,zo.y,zo.z],il(e,jr,Zr,Kr,Oo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,oi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(oi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ci[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ci[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ci[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ci[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ci[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ci[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ci[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ci[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ci),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Ci=[new it,new it,new it,new it,new it,new it,new it,new it],oi=new it,Fo=new Wi,jr=new it,Zr=new it,Kr=new it,qi=new it,Yi=new it,_r=new it,zs=new it,Oo=new it,zo=new it,vr=new it;function il(n,t,e,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){vr.fromArray(n,s);const a=r.x*Math.abs(vr.x)+r.y*Math.abs(vr.y)+r.z*Math.abs(vr.z),c=t.dot(vr),l=e.dot(vr),d=i.dot(vr);if(Math.max(-Math.max(c,l,d),Math.min(c,l,d))>a)return!1}return!0}const r0=new Wi,Bs=new it,rl=new it;class Xr{constructor(t=new it,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):r0.setFromPoints(t).getCenter(i);let r=0;for(let s=0,o=t.length;s<o;s++)r=Math.max(r,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Bs.subVectors(t,this.center);const e=Bs.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),r=(i-this.radius)*.5;this.center.addScaledVector(Bs,r/i),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(rl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Bs.copy(t.center).add(rl)),this.expandByPoint(Bs.copy(t.center).sub(rl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const Li=new it,sl=new it,Bo=new it,ji=new it,ol=new it,ko=new it,al=new it;class Ba{constructor(t=new it,e=new it(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Li)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Li.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Li.copy(this.origin).addScaledVector(this.direction,e),Li.distanceToSquared(t))}distanceSqToSegment(t,e,i,r){sl.copy(t).add(e).multiplyScalar(.5),Bo.copy(e).sub(t).normalize(),ji.copy(this.origin).sub(sl);const s=t.distanceTo(e)*.5,o=-this.direction.dot(Bo),a=ji.dot(this.direction),c=-ji.dot(Bo),l=ji.lengthSq(),d=Math.abs(1-o*o);let h,f,u,g;if(d>0)if(h=o*c-a,f=o*a-c,g=s*d,h>=0)if(f>=-g)if(f<=g){const _=1/d;h*=_,f*=_,u=h*(h+o*f+2*a)+f*(o*h+f+2*c)+l}else f=s,h=Math.max(0,-(o*f+a)),u=-h*h+f*(f+2*c)+l;else f=-s,h=Math.max(0,-(o*f+a)),u=-h*h+f*(f+2*c)+l;else f<=-g?(h=Math.max(0,-(-o*s+a)),f=h>0?-s:Math.min(Math.max(-s,-c),s),u=-h*h+f*(f+2*c)+l):f<=g?(h=0,f=Math.min(Math.max(-s,-c),s),u=f*(f+2*c)+l):(h=Math.max(0,-(o*s+a)),f=h>0?s:Math.min(Math.max(-s,-c),s),u=-h*h+f*(f+2*c)+l);else f=o>0?-s:s,h=Math.max(0,-(o*f+a)),u=-h*h+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(sl).addScaledVector(Bo,f),u}intersectSphere(t,e){Li.subVectors(t.center,this.origin);const i=Li.dot(this.direction),r=Li.dot(Li)-i*i,s=t.radius*t.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,r,s,o,a,c;const l=1/this.direction.x,d=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(i=(t.min.x-f.x)*l,r=(t.max.x-f.x)*l):(i=(t.max.x-f.x)*l,r=(t.min.x-f.x)*l),d>=0?(s=(t.min.y-f.y)*d,o=(t.max.y-f.y)*d):(s=(t.max.y-f.y)*d,o=(t.min.y-f.y)*d),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),h>=0?(a=(t.min.z-f.z)*h,c=(t.max.z-f.z)*h):(a=(t.max.z-f.z)*h,c=(t.min.z-f.z)*h),i>c||a>r)||((a>i||i!==i)&&(i=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,e)}intersectsBox(t){return this.intersectBox(t,Li)!==null}intersectTriangle(t,e,i,r,s){ol.subVectors(e,t),ko.subVectors(i,t),al.crossVectors(ol,ko);let o=this.direction.dot(al),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ji.subVectors(this.origin,t);const c=a*this.direction.dot(ko.crossVectors(ji,ko));if(c<0)return null;const l=a*this.direction.dot(ol.cross(ji));if(l<0||c+l>o)return null;const d=-a*ji.dot(al);return d<0?null:this.at(d/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Se{constructor(t,e,i,r,s,o,a,c,l,d,h,f,u,g,_,p){Se.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,r,s,o,a,c,l,d,h,f,u,g,_,p)}set(t,e,i,r,s,o,a,c,l,d,h,f,u,g,_,p){const m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=r,m[1]=s,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=d,m[10]=h,m[14]=f,m[3]=u,m[7]=g,m[11]=_,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Se().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,r=1/Jr.setFromMatrixColumn(t,0).length(),s=1/Jr.setFromMatrixColumn(t,1).length(),o=1/Jr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*r,e[1]=i[1]*r,e[2]=i[2]*r,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,r=t.y,s=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(r),l=Math.sin(r),d=Math.cos(s),h=Math.sin(s);if(t.order==="XYZ"){const f=o*d,u=o*h,g=a*d,_=a*h;e[0]=c*d,e[4]=-c*h,e[8]=l,e[1]=u+g*l,e[5]=f-_*l,e[9]=-a*c,e[2]=_-f*l,e[6]=g+u*l,e[10]=o*c}else if(t.order==="YXZ"){const f=c*d,u=c*h,g=l*d,_=l*h;e[0]=f+_*a,e[4]=g*a-u,e[8]=o*l,e[1]=o*h,e[5]=o*d,e[9]=-a,e[2]=u*a-g,e[6]=_+f*a,e[10]=o*c}else if(t.order==="ZXY"){const f=c*d,u=c*h,g=l*d,_=l*h;e[0]=f-_*a,e[4]=-o*h,e[8]=g+u*a,e[1]=u+g*a,e[5]=o*d,e[9]=_-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const f=o*d,u=o*h,g=a*d,_=a*h;e[0]=c*d,e[4]=g*l-u,e[8]=f*l+_,e[1]=c*h,e[5]=_*l+f,e[9]=u*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const f=o*c,u=o*l,g=a*c,_=a*l;e[0]=c*d,e[4]=_-f*h,e[8]=g*h+u,e[1]=h,e[5]=o*d,e[9]=-a*d,e[2]=-l*d,e[6]=u*h+g,e[10]=f-_*h}else if(t.order==="XZY"){const f=o*c,u=o*l,g=a*c,_=a*l;e[0]=c*d,e[4]=-h,e[8]=l*d,e[1]=f*h+_,e[5]=o*d,e[9]=u*h-g,e[2]=g*h-u,e[6]=a*d,e[10]=_*h+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(s0,t,o0)}lookAt(t,e,i){const r=this.elements;return Rn.subVectors(t,e),Rn.lengthSq()===0&&(Rn.z=1),Rn.normalize(),Zi.crossVectors(i,Rn),Zi.lengthSq()===0&&(Math.abs(i.z)===1?Rn.x+=1e-4:Rn.z+=1e-4,Rn.normalize(),Zi.crossVectors(i,Rn)),Zi.normalize(),Ho.crossVectors(Rn,Zi),r[0]=Zi.x,r[4]=Ho.x,r[8]=Rn.x,r[1]=Zi.y,r[5]=Ho.y,r[9]=Rn.y,r[2]=Zi.z,r[6]=Ho.z,r[10]=Rn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,r=e.elements,s=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],d=i[1],h=i[5],f=i[9],u=i[13],g=i[2],_=i[6],p=i[10],m=i[14],S=i[3],y=i[7],x=i[11],E=i[15],w=r[0],T=r[4],A=r[8],v=r[12],M=r[1],L=r[5],P=r[9],C=r[13],U=r[2],I=r[6],D=r[10],X=r[14],G=r[3],nt=r[7],k=r[11],et=r[15];return s[0]=o*w+a*M+c*U+l*G,s[4]=o*T+a*L+c*I+l*nt,s[8]=o*A+a*P+c*D+l*k,s[12]=o*v+a*C+c*X+l*et,s[1]=d*w+h*M+f*U+u*G,s[5]=d*T+h*L+f*I+u*nt,s[9]=d*A+h*P+f*D+u*k,s[13]=d*v+h*C+f*X+u*et,s[2]=g*w+_*M+p*U+m*G,s[6]=g*T+_*L+p*I+m*nt,s[10]=g*A+_*P+p*D+m*k,s[14]=g*v+_*C+p*X+m*et,s[3]=S*w+y*M+x*U+E*G,s[7]=S*T+y*L+x*I+E*nt,s[11]=S*A+y*P+x*D+E*k,s[15]=S*v+y*C+x*X+E*et,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],r=t[8],s=t[12],o=t[1],a=t[5],c=t[9],l=t[13],d=t[2],h=t[6],f=t[10],u=t[14],g=t[3],_=t[7],p=t[11],m=t[15];return g*(+s*c*h-r*l*h-s*a*f+i*l*f+r*a*u-i*c*u)+_*(+e*c*u-e*l*f+s*o*f-r*o*u+r*l*d-s*c*d)+p*(+e*l*h-e*a*u-s*o*h+i*o*u+s*a*d-i*l*d)+m*(-r*a*d-e*c*h+e*a*f+r*o*h-i*o*f+i*c*d)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],d=t[8],h=t[9],f=t[10],u=t[11],g=t[12],_=t[13],p=t[14],m=t[15],S=h*p*l-_*f*l+_*c*u-a*p*u-h*c*m+a*f*m,y=g*f*l-d*p*l-g*c*u+o*p*u+d*c*m-o*f*m,x=d*_*l-g*h*l+g*a*u-o*_*u-d*a*m+o*h*m,E=g*h*c-d*_*c-g*a*f+o*_*f+d*a*p-o*h*p,w=e*S+i*y+r*x+s*E;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/w;return t[0]=S*T,t[1]=(_*f*s-h*p*s-_*r*u+i*p*u+h*r*m-i*f*m)*T,t[2]=(a*p*s-_*c*s+_*r*l-i*p*l-a*r*m+i*c*m)*T,t[3]=(h*c*s-a*f*s-h*r*l+i*f*l+a*r*u-i*c*u)*T,t[4]=y*T,t[5]=(d*p*s-g*f*s+g*r*u-e*p*u-d*r*m+e*f*m)*T,t[6]=(g*c*s-o*p*s-g*r*l+e*p*l+o*r*m-e*c*m)*T,t[7]=(o*f*s-d*c*s+d*r*l-e*f*l-o*r*u+e*c*u)*T,t[8]=x*T,t[9]=(g*h*s-d*_*s-g*i*u+e*_*u+d*i*m-e*h*m)*T,t[10]=(o*_*s-g*a*s+g*i*l-e*_*l-o*i*m+e*a*m)*T,t[11]=(d*a*s-o*h*s-d*i*l+e*h*l+o*i*u-e*a*u)*T,t[12]=E*T,t[13]=(d*_*r-g*h*r+g*i*f-e*_*f-d*i*p+e*h*p)*T,t[14]=(g*a*r-o*_*r-g*i*c+e*_*c+o*i*p-e*a*p)*T,t[15]=(o*h*r-d*a*r+d*i*c-e*h*c-o*i*f+e*a*f)*T,this}scale(t){const e=this.elements,i=t.x,r=t.y,s=t.z;return e[0]*=i,e[4]*=r,e[8]*=s,e[1]*=i,e[5]*=r,e[9]*=s,e[2]*=i,e[6]*=r,e[10]*=s,e[3]*=i,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,r))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),r=Math.sin(e),s=1-i,o=t.x,a=t.y,c=t.z,l=s*o,d=s*a;return this.set(l*o+i,l*a-r*c,l*c+r*a,0,l*a+r*c,d*a+i,d*c-r*o,0,l*c-r*a,d*c+r*o,s*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,r,s,o){return this.set(1,i,s,0,t,1,o,0,e,r,1,0,0,0,0,1),this}compose(t,e,i){const r=this.elements,s=e._x,o=e._y,a=e._z,c=e._w,l=s+s,d=o+o,h=a+a,f=s*l,u=s*d,g=s*h,_=o*d,p=o*h,m=a*h,S=c*l,y=c*d,x=c*h,E=i.x,w=i.y,T=i.z;return r[0]=(1-(_+m))*E,r[1]=(u+x)*E,r[2]=(g-y)*E,r[3]=0,r[4]=(u-x)*w,r[5]=(1-(f+m))*w,r[6]=(p+S)*w,r[7]=0,r[8]=(g+y)*T,r[9]=(p-S)*T,r[10]=(1-(f+_))*T,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,i){const r=this.elements;let s=Jr.set(r[0],r[1],r[2]).length();const o=Jr.set(r[4],r[5],r[6]).length(),a=Jr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),t.x=r[12],t.y=r[13],t.z=r[14],ai.copy(this);const l=1/s,d=1/o,h=1/a;return ai.elements[0]*=l,ai.elements[1]*=l,ai.elements[2]*=l,ai.elements[4]*=d,ai.elements[5]*=d,ai.elements[6]*=d,ai.elements[8]*=h,ai.elements[9]*=h,ai.elements[10]*=h,e.setFromRotationMatrix(ai),i.x=s,i.y=o,i.z=a,this}makePerspective(t,e,i,r,s,o,a=Si,c=!1){const l=this.elements,d=2*s/(e-t),h=2*s/(i-r),f=(e+t)/(e-t),u=(i+r)/(i-r);let g,_;if(c)g=s/(o-s),_=o*s/(o-s);else if(a===Si)g=-(o+s)/(o-s),_=-2*o*s/(o-s);else if(a===Ea)g=-o/(o-s),_=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=d,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,r,s,o,a=Si,c=!1){const l=this.elements,d=2/(e-t),h=2/(i-r),f=-(e+t)/(e-t),u=-(i+r)/(i-r);let g,_;if(c)g=1/(o-s),_=o/(o-s);else if(a===Si)g=-2/(o-s),_=-(o+s)/(o-s);else if(a===Ea)g=-1/(o-s),_=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=d,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=h,l[9]=0,l[13]=u,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let r=0;r<16;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const Jr=new it,ai=new Se,s0=new it(0,0,0),o0=new it(1,1,1),Zi=new it,Ho=new it,Rn=new it,Ku=new Se,Ju=new Co;class ii{constructor(t=0,e=0,i=0,r=ii.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,r=this._order){return this._x=t,this._y=e,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const r=t.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],d=r[9],h=r[2],f=r[6],u=r[10];switch(e){case"XYZ":this._y=Math.asin(oe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-d,u),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-oe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(oe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,u),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-oe(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,u),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(oe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,l),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-oe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-d,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Ku.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ku,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ju.setFromEuler(this),this.setFromQuaternion(Ju,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ii.DEFAULT_ORDER="XYZ";class ou{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let a0=0;const Qu=new it,Qr=new Co,Pi=new Se,Vo=new it,ks=new it,l0=new it,c0=new Co,tf=new it(1,0,0),ef=new it(0,1,0),nf=new it(0,0,1),rf={type:"added"},u0={type:"removed"},ts={type:"childadded",child:null},ll={type:"childremoved",child:null};class Ve extends Ds{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:a0++}),this.uuid=ki(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ve.DEFAULT_UP.clone();const t=new it,e=new ii,i=new Co,r=new it(1,1,1);function s(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Se},normalMatrix:{value:new Jt}}),this.matrix=new Se,this.matrixWorld=new Se,this.matrixAutoUpdate=Ve.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ve.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ou,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Qr.setFromAxisAngle(t,e),this.quaternion.multiply(Qr),this}rotateOnWorldAxis(t,e){return Qr.setFromAxisAngle(t,e),this.quaternion.premultiply(Qr),this}rotateX(t){return this.rotateOnAxis(tf,t)}rotateY(t){return this.rotateOnAxis(ef,t)}rotateZ(t){return this.rotateOnAxis(nf,t)}translateOnAxis(t,e){return Qu.copy(t).applyQuaternion(this.quaternion),this.position.add(Qu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(tf,t)}translateY(t){return this.translateOnAxis(ef,t)}translateZ(t){return this.translateOnAxis(nf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Pi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Vo.copy(t):Vo.set(t,e,i);const r=this.parent;this.updateWorldMatrix(!0,!1),ks.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Pi.lookAt(ks,Vo,this.up):Pi.lookAt(Vo,ks,this.up),this.quaternion.setFromRotationMatrix(Pi),r&&(Pi.extractRotation(r.matrixWorld),Qr.setFromRotationMatrix(Pi),this.quaternion.premultiply(Qr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(rf),ts.child=t,this.dispatchEvent(ts),ts.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(u0),ll.child=t,this.dispatchEvent(ll),ll.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Pi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Pi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Pi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(rf),ts.child=t,this.dispatchEvent(ts),ts.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ks,t,l0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ks,c0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,d=c.length;l<d;l++){const h=c[l];s(t.shapes,h)}else s(t.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(t.materials,this.material[c]));r.material=a}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];r.animations.push(s(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),d=o(t.images),h=o(t.shapes),f=o(t.skeletons),u=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),d.length>0&&(i.images=d),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),u.length>0&&(i.animations=u),g.length>0&&(i.nodes=g)}return i.object=r,i;function o(a){const c=[];for(const l in a){const d=a[l];delete d.metadata,c.push(d)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const r=t.children[i];this.add(r.clone())}return this}}Ve.DEFAULT_UP=new it(0,1,0);Ve.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ve.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const li=new it,Di=new it,cl=new it,Ii=new it,es=new it,ns=new it,sf=new it,ul=new it,fl=new it,dl=new it,hl=new ke,pl=new ke,ml=new ke;class mi{constructor(t=new it,e=new it,i=new it){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,r){r.subVectors(i,e),li.subVectors(t,e),r.cross(li);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,i,r,s){li.subVectors(r,e),Di.subVectors(i,e),cl.subVectors(t,e);const o=li.dot(li),a=li.dot(Di),c=li.dot(cl),l=Di.dot(Di),d=Di.dot(cl),h=o*l-a*a;if(h===0)return s.set(0,0,0),null;const f=1/h,u=(l*c-a*d)*f,g=(o*d-a*c)*f;return s.set(1-u-g,g,u)}static containsPoint(t,e,i,r){return this.getBarycoord(t,e,i,r,Ii)===null?!1:Ii.x>=0&&Ii.y>=0&&Ii.x+Ii.y<=1}static getInterpolation(t,e,i,r,s,o,a,c){return this.getBarycoord(t,e,i,r,Ii)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Ii.x),c.addScaledVector(o,Ii.y),c.addScaledVector(a,Ii.z),c)}static getInterpolatedAttribute(t,e,i,r,s,o){return hl.setScalar(0),pl.setScalar(0),ml.setScalar(0),hl.fromBufferAttribute(t,e),pl.fromBufferAttribute(t,i),ml.fromBufferAttribute(t,r),o.setScalar(0),o.addScaledVector(hl,s.x),o.addScaledVector(pl,s.y),o.addScaledVector(ml,s.z),o}static isFrontFacing(t,e,i,r){return li.subVectors(i,e),Di.subVectors(t,e),li.cross(Di).dot(r)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,r){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,i,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return li.subVectors(this.c,this.b),Di.subVectors(this.a,this.b),li.cross(Di).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return mi.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return mi.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,r,s){return mi.getInterpolation(t,this.a,this.b,this.c,e,i,r,s)}containsPoint(t){return mi.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return mi.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,r=this.b,s=this.c;let o,a;es.subVectors(r,i),ns.subVectors(s,i),ul.subVectors(t,i);const c=es.dot(ul),l=ns.dot(ul);if(c<=0&&l<=0)return e.copy(i);fl.subVectors(t,r);const d=es.dot(fl),h=ns.dot(fl);if(d>=0&&h<=d)return e.copy(r);const f=c*h-d*l;if(f<=0&&c>=0&&d<=0)return o=c/(c-d),e.copy(i).addScaledVector(es,o);dl.subVectors(t,s);const u=es.dot(dl),g=ns.dot(dl);if(g>=0&&u<=g)return e.copy(s);const _=u*l-c*g;if(_<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(i).addScaledVector(ns,a);const p=d*g-u*h;if(p<=0&&h-d>=0&&u-g>=0)return sf.subVectors(s,r),a=(h-d)/(h-d+(u-g)),e.copy(r).addScaledVector(sf,a);const m=1/(p+_+f);return o=_*m,a=f*m,e.copy(i).addScaledVector(es,o).addScaledVector(ns,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Fd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ki={h:0,s:0,l:0},Go={h:0,s:0,l:0};function gl(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class Ft{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=hn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,pe.colorSpaceToWorking(this,e),this}setRGB(t,e,i,r=pe.workingColorSpace){return this.r=t,this.g=e,this.b=i,pe.colorSpaceToWorking(this,r),this}setHSL(t,e,i,r=pe.workingColorSpace){if(t=ru(t,1),e=oe(e,0,1),i=oe(i,0,1),e===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+e):i+e-i*e,o=2*i-s;this.r=gl(o,s,t+1/3),this.g=gl(o,s,t),this.b=gl(o,s,t-1/3)}return pe.colorSpaceToWorking(this,r),this}setStyle(t,e=hn){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=hn){const i=Fd[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Hi(t.r),this.g=Hi(t.g),this.b=Hi(t.b),this}copyLinearToSRGB(t){return this.r=gs(t.r),this.g=gs(t.g),this.b=gs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=hn){return pe.workingToColorSpace(on.copy(this),t),Math.round(oe(on.r*255,0,255))*65536+Math.round(oe(on.g*255,0,255))*256+Math.round(oe(on.b*255,0,255))}getHexString(t=hn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=pe.workingColorSpace){pe.workingToColorSpace(on.copy(this),e);const i=on.r,r=on.g,s=on.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let c,l;const d=(a+o)/2;if(a===o)c=0,l=0;else{const h=o-a;switch(l=d<=.5?h/(o+a):h/(2-o-a),o){case i:c=(r-s)/h+(r<s?6:0);break;case r:c=(s-i)/h+2;break;case s:c=(i-r)/h+4;break}c/=6}return t.h=c,t.s=l,t.l=d,t}getRGB(t,e=pe.workingColorSpace){return pe.workingToColorSpace(on.copy(this),e),t.r=on.r,t.g=on.g,t.b=on.b,t}getStyle(t=hn){pe.workingToColorSpace(on.copy(this),t);const e=on.r,i=on.g,r=on.b;return t!==hn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(t,e,i){return this.getHSL(Ki),this.setHSL(Ki.h+t,Ki.s+e,Ki.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ki),t.getHSL(Go);const i=ro(Ki.h,Go.h,e),r=ro(Ki.s,Go.s,e),s=ro(Ki.l,Go.l,e);return this.setHSL(i,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*r,this.g=s[1]*e+s[4]*i+s[7]*r,this.b=s[2]*e+s[5]*i+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const on=new Ft;Ft.NAMES=Fd;let f0=0;class Xi extends Ds{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:f0++}),this.uuid=ki(),this.name="",this.type="Material",this.blending=ms,this.side=Vi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=kl,this.blendDst=Hl,this.blendEquation=Pr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ft(0,0,0),this.blendAlpha=0,this.depthFunc=Ms,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Wu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=qr,this.stencilZFail=qr,this.stencilZPass=qr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const r=this[e];if(r===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ms&&(i.blending=this.blending),this.side!==Vi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==kl&&(i.blendSrc=this.blendSrc),this.blendDst!==Hl&&(i.blendDst=this.blendDst),this.blendEquation!==Pr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ms&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Wu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==qr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==qr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==qr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const c=s[a];delete c.metadata,o.push(c)}return o}if(e){const s=r(t.textures),o=r(t.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const r=e.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class ka extends Xi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ii,this.combine=Fa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const We=new it,Wo=new Zt;let d0=0;class en{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:d0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Ac,this.updateRanges=[],this.gpuType=bi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[i+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Wo.fromBufferAttribute(this,e),Wo.applyMatrix3(t),this.setXY(e,Wo.x,Wo.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)We.fromBufferAttribute(this,e),We.applyMatrix3(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)We.fromBufferAttribute(this,e),We.applyMatrix4(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)We.fromBufferAttribute(this,e),We.applyNormalMatrix(t),this.setXYZ(e,We.x,We.y,We.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)We.fromBufferAttribute(this,e),We.transformDirection(t),this.setXYZ(e,We.x,We.y,We.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=pi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=_e(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=pi(e,this.array)),e}setX(t,e){return this.normalized&&(e=_e(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=pi(e,this.array)),e}setY(t,e){return this.normalized&&(e=_e(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=pi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=_e(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=pi(e,this.array)),e}setW(t,e){return this.normalized&&(e=_e(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=_e(e,this.array),i=_e(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,r){return t*=this.itemSize,this.normalized&&(e=_e(e,this.array),i=_e(i,this.array),r=_e(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this}setXYZW(t,e,i,r,s){return t*=this.itemSize,this.normalized&&(e=_e(e,this.array),i=_e(i,this.array),r=_e(r,this.array),s=_e(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ac&&(t.usage=this.usage),t}}class Od extends en{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class zd extends en{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class ne extends en{constructor(t,e,i){super(new Float32Array(t),e,i)}}let h0=0;const Xn=new Se,_l=new Ve,is=new it,wn=new Wi,Hs=new Wi,Qe=new it;class Re extends Ds{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:h0++}),this.uuid=ki(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ud(t)?zd:Od)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Jt().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Xn.makeRotationFromQuaternion(t),this.applyMatrix4(Xn),this}rotateX(t){return Xn.makeRotationX(t),this.applyMatrix4(Xn),this}rotateY(t){return Xn.makeRotationY(t),this.applyMatrix4(Xn),this}rotateZ(t){return Xn.makeRotationZ(t),this.applyMatrix4(Xn),this}translate(t,e,i){return Xn.makeTranslation(t,e,i),this.applyMatrix4(Xn),this}scale(t,e,i){return Xn.makeScale(t,e,i),this.applyMatrix4(Xn),this}lookAt(t){return _l.lookAt(t),_l.updateMatrix(),this.applyMatrix4(_l.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(is).negate(),this.translate(is.x,is.y,is.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let r=0,s=t.length;r<s;r++){const o=t[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ne(i,3))}else{const i=Math.min(t.length,e.count);for(let r=0;r<i;r++){const s=t[r];e.setXYZ(r,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Wi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new it(-1/0,-1/0,-1/0),new it(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,r=e.length;i<r;i++){const s=e[i];wn.setFromBufferAttribute(s),this.morphTargetsRelative?(Qe.addVectors(this.boundingBox.min,wn.min),this.boundingBox.expandByPoint(Qe),Qe.addVectors(this.boundingBox.max,wn.max),this.boundingBox.expandByPoint(Qe)):(this.boundingBox.expandByPoint(wn.min),this.boundingBox.expandByPoint(wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new it,1/0);return}if(t){const i=this.boundingSphere.center;if(wn.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){const a=e[s];Hs.setFromBufferAttribute(a),this.morphTargetsRelative?(Qe.addVectors(wn.min,Hs.min),wn.expandByPoint(Qe),Qe.addVectors(wn.max,Hs.max),wn.expandByPoint(Qe)):(wn.expandByPoint(Hs.min),wn.expandByPoint(Hs.max))}wn.getCenter(i);let r=0;for(let s=0,o=t.count;s<o;s++)Qe.fromBufferAttribute(t,s),r=Math.max(r,i.distanceToSquared(Qe));if(e)for(let s=0,o=e.length;s<o;s++){const a=e[s],c=this.morphTargetsRelative;for(let l=0,d=a.count;l<d;l++)Qe.fromBufferAttribute(a,l),c&&(is.fromBufferAttribute(t,l),Qe.add(is)),r=Math.max(r,i.distanceToSquared(Qe))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,r=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new en(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let A=0;A<i.count;A++)a[A]=new it,c[A]=new it;const l=new it,d=new it,h=new it,f=new Zt,u=new Zt,g=new Zt,_=new it,p=new it;function m(A,v,M){l.fromBufferAttribute(i,A),d.fromBufferAttribute(i,v),h.fromBufferAttribute(i,M),f.fromBufferAttribute(s,A),u.fromBufferAttribute(s,v),g.fromBufferAttribute(s,M),d.sub(l),h.sub(l),u.sub(f),g.sub(f);const L=1/(u.x*g.y-g.x*u.y);isFinite(L)&&(_.copy(d).multiplyScalar(g.y).addScaledVector(h,-u.y).multiplyScalar(L),p.copy(h).multiplyScalar(u.x).addScaledVector(d,-g.x).multiplyScalar(L),a[A].add(_),a[v].add(_),a[M].add(_),c[A].add(p),c[v].add(p),c[M].add(p))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let A=0,v=S.length;A<v;++A){const M=S[A],L=M.start,P=M.count;for(let C=L,U=L+P;C<U;C+=3)m(t.getX(C+0),t.getX(C+1),t.getX(C+2))}const y=new it,x=new it,E=new it,w=new it;function T(A){E.fromBufferAttribute(r,A),w.copy(E);const v=a[A];y.copy(v),y.sub(E.multiplyScalar(E.dot(v))).normalize(),x.crossVectors(w,v);const L=x.dot(c[A])<0?-1:1;o.setXYZW(A,y.x,y.y,y.z,L)}for(let A=0,v=S.length;A<v;++A){const M=S[A],L=M.start,P=M.count;for(let C=L,U=L+P;C<U;C+=3)T(t.getX(C+0)),T(t.getX(C+1)),T(t.getX(C+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new en(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,u=i.count;f<u;f++)i.setXYZ(f,0,0,0);const r=new it,s=new it,o=new it,a=new it,c=new it,l=new it,d=new it,h=new it;if(t)for(let f=0,u=t.count;f<u;f+=3){const g=t.getX(f+0),_=t.getX(f+1),p=t.getX(f+2);r.fromBufferAttribute(e,g),s.fromBufferAttribute(e,_),o.fromBufferAttribute(e,p),d.subVectors(o,s),h.subVectors(r,s),d.cross(h),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,_),l.fromBufferAttribute(i,p),a.add(d),c.add(d),l.add(d),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(_,c.x,c.y,c.z),i.setXYZ(p,l.x,l.y,l.z)}else for(let f=0,u=e.count;f<u;f+=3)r.fromBufferAttribute(e,f+0),s.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),d.subVectors(o,s),h.subVectors(r,s),d.cross(h),i.setXYZ(f+0,d.x,d.y,d.z),i.setXYZ(f+1,d.x,d.y,d.z),i.setXYZ(f+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Qe.fromBufferAttribute(t,e),Qe.normalize(),t.setXYZ(e,Qe.x,Qe.y,Qe.z)}toNonIndexed(){function t(a,c){const l=a.array,d=a.itemSize,h=a.normalized,f=new l.constructor(c.length*d);let u=0,g=0;for(let _=0,p=c.length;_<p;_++){a.isInterleavedBufferAttribute?u=c[_]*a.data.stride+a.offset:u=c[_]*d;for(let m=0;m<d;m++)f[g++]=l[u++]}return new en(f,d,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Re,i=this.index.array,r=this.attributes;for(const a in r){const c=r[a],l=t(c,i);e.setAttribute(a,l)}const s=this.morphAttributes;for(const a in s){const c=[],l=s[a];for(let d=0,h=l.length;d<h;d++){const f=l[d],u=t(f,i);c.push(u)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const c in i){const l=i[c];t.data.attributes[c]=l.toJSON(t.data)}const r={};let s=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],d=[];for(let h=0,f=l.length;h<f;h++){const u=l[h];d.push(u.toJSON(t.data))}d.length>0&&(r[c]=d,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const r=t.attributes;for(const l in r){const d=r[l];this.setAttribute(l,d.clone(e))}const s=t.morphAttributes;for(const l in s){const d=[],h=s[l];for(let f=0,u=h.length;f<u;f++)d.push(h[f].clone(e));this.morphAttributes[l]=d}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,d=o.length;l<d;l++){const h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const of=new Se,xr=new Ba,Xo=new Xr,af=new it,$o=new it,qo=new it,Yo=new it,vl=new it,jo=new it,lf=new it,Zo=new it;class He extends Ve{constructor(t=new Re,e=new ka){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const r=e[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(r,t);const a=this.morphTargetInfluences;if(s&&a){jo.set(0,0,0);for(let c=0,l=s.length;c<l;c++){const d=a[c],h=s[c];d!==0&&(vl.fromBufferAttribute(h,t),o?jo.addScaledVector(vl,d):jo.addScaledVector(vl.sub(e),d))}e.add(jo)}return e}raycast(t,e){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Xo.copy(i.boundingSphere),Xo.applyMatrix4(s),xr.copy(t.ray).recast(t.near),!(Xo.containsPoint(xr.origin)===!1&&(xr.intersectSphere(Xo,af)===null||xr.origin.distanceToSquared(af)>(t.far-t.near)**2))&&(of.copy(s).invert(),xr.copy(t.ray).applyMatrix4(of),!(i.boundingBox!==null&&xr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,xr)))}_computeIntersections(t,e,i){let r;const s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,d=s.attributes.uv1,h=s.attributes.normal,f=s.groups,u=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){const p=f[g],m=o[p.materialIndex],S=Math.max(p.start,u.start),y=Math.min(a.count,Math.min(p.start+p.count,u.start+u.count));for(let x=S,E=y;x<E;x+=3){const w=a.getX(x),T=a.getX(x+1),A=a.getX(x+2);r=Ko(this,m,t,i,l,d,h,w,T,A),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=p.materialIndex,e.push(r))}}else{const g=Math.max(0,u.start),_=Math.min(a.count,u.start+u.count);for(let p=g,m=_;p<m;p+=3){const S=a.getX(p),y=a.getX(p+1),x=a.getX(p+2);r=Ko(this,o,t,i,l,d,h,S,y,x),r&&(r.faceIndex=Math.floor(p/3),e.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){const p=f[g],m=o[p.materialIndex],S=Math.max(p.start,u.start),y=Math.min(c.count,Math.min(p.start+p.count,u.start+u.count));for(let x=S,E=y;x<E;x+=3){const w=x,T=x+1,A=x+2;r=Ko(this,m,t,i,l,d,h,w,T,A),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=p.materialIndex,e.push(r))}}else{const g=Math.max(0,u.start),_=Math.min(c.count,u.start+u.count);for(let p=g,m=_;p<m;p+=3){const S=p,y=p+1,x=p+2;r=Ko(this,o,t,i,l,d,h,S,y,x),r&&(r.faceIndex=Math.floor(p/3),e.push(r))}}}}function p0(n,t,e,i,r,s,o,a){let c;if(t.side===Sn?c=i.intersectTriangle(o,s,r,!0,a):c=i.intersectTriangle(r,s,o,t.side===Vi,a),c===null)return null;Zo.copy(a),Zo.applyMatrix4(n.matrixWorld);const l=e.ray.origin.distanceTo(Zo);return l<e.near||l>e.far?null:{distance:l,point:Zo.clone(),object:n}}function Ko(n,t,e,i,r,s,o,a,c,l){n.getVertexPosition(a,$o),n.getVertexPosition(c,qo),n.getVertexPosition(l,Yo);const d=p0(n,t,e,i,$o,qo,Yo,lf);if(d){const h=new it;mi.getBarycoord(lf,$o,qo,Yo,h),r&&(d.uv=mi.getInterpolatedAttribute(r,a,c,l,h,new Zt)),s&&(d.uv1=mi.getInterpolatedAttribute(s,a,c,l,h,new Zt)),o&&(d.normal=mi.getInterpolatedAttribute(o,a,c,l,h,new it),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));const f={a,b:c,c:l,normal:new it,materialIndex:0};mi.getNormal($o,qo,Yo,f.normal),d.face=f,d.barycoord=h}return d}class Is extends Re{constructor(t=1,e=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const c=[],l=[],d=[],h=[];let f=0,u=0;g("z","y","x",-1,-1,i,e,t,o,s,0),g("z","y","x",1,-1,i,e,-t,o,s,1),g("x","z","y",1,1,t,i,e,r,o,2),g("x","z","y",1,-1,t,i,-e,r,o,3),g("x","y","z",1,-1,t,e,i,r,s,4),g("x","y","z",-1,-1,t,e,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new ne(l,3)),this.setAttribute("normal",new ne(d,3)),this.setAttribute("uv",new ne(h,2));function g(_,p,m,S,y,x,E,w,T,A,v){const M=x/T,L=E/A,P=x/2,C=E/2,U=w/2,I=T+1,D=A+1;let X=0,G=0;const nt=new it;for(let k=0;k<D;k++){const et=k*L-C;for(let ft=0;ft<I;ft++){const z=ft*M-P;nt[_]=z*S,nt[p]=et*y,nt[m]=U,l.push(nt.x,nt.y,nt.z),nt[_]=0,nt[p]=0,nt[m]=w>0?1:-1,d.push(nt.x,nt.y,nt.z),h.push(ft/T),h.push(1-k/A),X+=1}}for(let k=0;k<A;k++)for(let et=0;et<T;et++){const ft=f+et+I*k,z=f+et+I*(k+1),rt=f+(et+1)+I*(k+1),J=f+(et+1)+I*k;c.push(ft,z,J),c.push(z,rt,J),G+=6}a.addGroup(u,G,v),u+=G,f+=X}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Is(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Ts(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const r=n[e][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=r.clone():Array.isArray(r)?t[e][i]=r.slice():t[e][i]=r}}return t}function fn(n){const t={};for(let e=0;e<n.length;e++){const i=Ts(n[e]);for(const r in i)t[r]=i[r]}return t}function m0(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Bd(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:pe.workingColorSpace}const g0={clone:Ts,merge:fn};var _0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,v0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class kn extends Xi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=_0,this.fragmentShader=v0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ts(t.uniforms),this.uniformsGroups=m0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?e.uniforms[r]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[r]={type:"m4",value:o.toArray()}:e.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class kd extends Ve{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Se,this.projectionMatrix=new Se,this.projectionMatrixInverse=new Se,this.coordinateSystem=Si,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ji=new it,cf=new Zt,uf=new Zt;class Yn extends kd{constructor(t=50,e=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=go*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(io*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return go*2*Math.atan(Math.tan(io*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Ji.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ji.x,Ji.y).multiplyScalar(-t/Ji.z),Ji.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ji.x,Ji.y).multiplyScalar(-t/Ji.z)}getViewSize(t,e){return this.getViewBounds(t,cf,uf),e.subVectors(uf,cf)}setViewOffset(t,e,i,r,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(io*.5*this.fov)/this.zoom,i=2*e,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,e-=o.offsetY*i/l,r*=o.width/c,i*=o.height/l}const a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const rs=-90,ss=1;class x0 extends Ve{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Yn(rs,ss,t,e);r.layers=this.layers,this.add(r);const s=new Yn(rs,ss,t,e);s.layers=this.layers,this.add(s);const o=new Yn(rs,ss,t,e);o.layers=this.layers,this.add(o);const a=new Yn(rs,ss,t,e);a.layers=this.layers,this.add(a);const c=new Yn(rs,ss,t,e);c.layers=this.layers,this.add(c);const l=new Yn(rs,ss,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,r,s,o,a,c]=e;for(const l of e)this.remove(l);if(t===Si)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Ea)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,c,l,d]=this.children,h=t.getRenderTarget(),f=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,r),t.render(e,s),t.setRenderTarget(i,1,r),t.render(e,o),t.setRenderTarget(i,2,r),t.render(e,a),t.setRenderTarget(i,3,r),t.render(e,c),t.setRenderTarget(i,4,r),t.render(e,l),i.texture.generateMipmaps=_,t.setRenderTarget(i,5,r),t.render(e,d),t.setRenderTarget(h,f,u),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class Hd extends ln{constructor(t=[],e=ys,i,r,s,o,a,c,l,d){super(t,e,i,r,s,o,a,c,l,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class M0 extends Gi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},r=[i,i,i,i,i,i];this.texture=new Hd(r),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new Is(5,5,5),s=new kn({name:"CubemapFromEquirect",uniforms:Ts(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Sn,blending:ar});s.uniforms.tEquirect.value=e;const o=new He(r,s),a=e.minFilter;return e.minFilter===yi&&(e.minFilter=yn),new x0(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,r=!0){const s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,r);t.setRenderTarget(s)}}class Ei extends Ve{constructor(){super(),this.isGroup=!0,this.type="Group"}}const y0={type:"move"};class xl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ei,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ei,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new it,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new it),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ei,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new it,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new it),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let r=null,s=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const _ of t.hand.values()){const p=e.getJointPose(_,i),m=this._getHandJoint(l,_);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const d=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=d.position.distanceTo(h.position),u=.02,g=.005;l.inputState.pinching&&f>u+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=u-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(r=e.getPose(t.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(y0)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new Ei;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}class au{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ft(t),this.density=e}clone(){return new au(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class lu extends Ve{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ii,this.environmentIntensity=1,this.environmentRotation=new ii,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class b0{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Ac,this.updateRanges=[],this.version=0,this.uuid=ki()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let r=0,s=this.stride;r<s;r++)this.array[t+r]=e.array[i+r];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ki()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ki()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const un=new it;class so{constructor(t,e,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)un.fromBufferAttribute(this,e),un.applyMatrix4(t),this.setXYZ(e,un.x,un.y,un.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)un.fromBufferAttribute(this,e),un.applyNormalMatrix(t),this.setXYZ(e,un.x,un.y,un.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)un.fromBufferAttribute(this,e),un.transformDirection(t),this.setXYZ(e,un.x,un.y,un.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=pi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=_e(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=_e(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=_e(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=_e(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=_e(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=pi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=pi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=pi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=pi(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=_e(e,this.array),i=_e(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=_e(e,this.array),i=_e(i,this.array),r=_e(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=r,this}setXYZW(t,e,i,r,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=_e(e,this.array),i=_e(i,this.array),r=_e(r,this.array),s=_e(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=r,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return new en(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new so(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Lo extends ln{constructor(t=null,e=1,i=1,r,s,o,a,c,l=zn,d=zn,h,f){super(null,o,a,c,l,d,r,s,h,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Aa extends en{constructor(t,e,i,r=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const os=new Se,ff=new Se,Jo=[],df=new Wi,S0=new Se,Vs=new He,Gs=new Xr;class Ha extends He{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Aa(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,S0)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Wi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,os),df.copy(t.boundingBox).applyMatrix4(os),this.boundingBox.union(df)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Xr),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,os),Gs.copy(t.boundingSphere).applyMatrix4(os),this.boundingSphere.union(Gs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=t*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(t,e){const i=this.matrixWorld,r=this.count;if(Vs.geometry=this.geometry,Vs.material=this.material,Vs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Gs.copy(this.boundingSphere),Gs.applyMatrix4(i),t.ray.intersectsSphere(Gs)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,os),ff.multiplyMatrices(i,os),Vs.matrixWorld=ff,Vs.raycast(t,Jo);for(let o=0,a=Jo.length;o<a;o++){const c=Jo[o];c.instanceId=s,c.object=this,e.push(c)}Jo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Aa(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const i=e.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Lo(new Float32Array(r*this.count),r,this.count,tu,bi));const s=this.morphTexture.source.data.data;let o=0;for(let l=0;l<i.length;l++)o+=i[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=r*t;s[c]=a,s.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Ml=new it,E0=new it,T0=new Jt;class Rr{constructor(t=new it(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,r){return this.normal.set(t,e,i),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const r=Ml.subVectors(i,e).cross(E0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(Ml),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:e.copy(t.start).addScaledVector(i,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||T0.getNormalMatrix(t),r=this.coplanarPoint(Ml).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Mr=new Xr,A0=new Zt(.5,.5),Qo=new it;class cu{constructor(t=new Rr,e=new Rr,i=new Rr,r=new Rr,s=new Rr,o=new Rr){this.planes=[t,e,i,r,s,o]}set(t,e,i,r,s,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Si,i=!1){const r=this.planes,s=t.elements,o=s[0],a=s[1],c=s[2],l=s[3],d=s[4],h=s[5],f=s[6],u=s[7],g=s[8],_=s[9],p=s[10],m=s[11],S=s[12],y=s[13],x=s[14],E=s[15];if(r[0].setComponents(l-o,u-d,m-g,E-S).normalize(),r[1].setComponents(l+o,u+d,m+g,E+S).normalize(),r[2].setComponents(l+a,u+h,m+_,E+y).normalize(),r[3].setComponents(l-a,u-h,m-_,E-y).normalize(),i)r[4].setComponents(c,f,p,x).normalize(),r[5].setComponents(l-c,u-f,m-p,E-x).normalize();else if(r[4].setComponents(l-c,u-f,m-p,E-x).normalize(),e===Si)r[5].setComponents(l+c,u+f,m+p,E+x).normalize();else if(e===Ea)r[5].setComponents(c,f,p,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Mr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Mr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Mr)}intersectsSprite(t){Mr.center.set(0,0,0);const e=A0.distanceTo(t.center);return Mr.radius=.7071067811865476+e,Mr.applyMatrix4(t.matrixWorld),this.intersectsSphere(Mr)}intersectsSphere(t){const e=this.planes,i=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const r=e[i];if(Qo.x=r.normal.x>0?t.max.x:t.min.x,Qo.y=r.normal.y>0?t.max.y:t.min.y,Qo.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(Qo)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Vd extends Xi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ft(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Ra=new it,wa=new it,hf=new Se,Ws=new Ba,ta=new Xr,yl=new it,pf=new it;class R0 extends Ve{constructor(t=new Re,e=new Vd){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[0];for(let r=1,s=e.count;r<s;r++)Ra.fromBufferAttribute(e,r-1),wa.fromBufferAttribute(e,r),i[r]=i[r-1],i[r]+=Ra.distanceTo(wa);t.setAttribute("lineDistance",new ne(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const i=this.geometry,r=this.matrixWorld,s=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ta.copy(i.boundingSphere),ta.applyMatrix4(r),ta.radius+=s,t.ray.intersectsSphere(ta)===!1)return;hf.copy(r).invert(),Ws.copy(t.ray).applyMatrix4(hf);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,d=i.index,f=i.attributes.position;if(d!==null){const u=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let _=u,p=g-1;_<p;_+=l){const m=d.getX(_),S=d.getX(_+1),y=ea(this,t,Ws,c,m,S,_);y&&e.push(y)}if(this.isLineLoop){const _=d.getX(g-1),p=d.getX(u),m=ea(this,t,Ws,c,_,p,g-1);m&&e.push(m)}}else{const u=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let _=u,p=g-1;_<p;_+=l){const m=ea(this,t,Ws,c,_,_+1,_);m&&e.push(m)}if(this.isLineLoop){const _=ea(this,t,Ws,c,g-1,u,g-1);_&&e.push(_)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const r=e[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function ea(n,t,e,i,r,s,o){const a=n.geometry.attributes.position;if(Ra.fromBufferAttribute(a,r),wa.fromBufferAttribute(a,s),e.distanceSqToSegment(Ra,wa,yl,pf)>i)return;yl.applyMatrix4(n.matrixWorld);const l=t.ray.origin.distanceTo(yl);if(!(l<t.near||l>t.far))return{distance:l,point:pf.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}const mf=new it,gf=new it;class w0 extends R0{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[];for(let r=0,s=e.count;r<s;r+=2)mf.fromBufferAttribute(e,r),gf.fromBufferAttribute(e,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+mf.distanceTo(gf);t.setAttribute("lineDistance",new ne(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Rc extends Xi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ft(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const _f=new Se,wc=new Ba,na=new Xr,ia=new it;class Cc extends Ve{constructor(t=new Re,e=new Rc){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const i=this.geometry,r=this.matrixWorld,s=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),na.copy(i.boundingSphere),na.applyMatrix4(r),na.radius+=s,t.ray.intersectsSphere(na)===!1)return;_f.copy(r).invert(),wc.copy(t.ray).applyMatrix4(_f);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,h=i.attributes.position;if(l!==null){const f=Math.max(0,o.start),u=Math.min(l.count,o.start+o.count);for(let g=f,_=u;g<_;g++){const p=l.getX(g);ia.fromBufferAttribute(h,p),vf(ia,p,c,r,t,e,this)}}else{const f=Math.max(0,o.start),u=Math.min(h.count,o.start+o.count);for(let g=f,_=u;g<_;g++)ia.fromBufferAttribute(h,g),vf(ia,g,c,r,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const r=e[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function vf(n,t,e,i,r,s,o){const a=wc.distanceSqToPoint(n);if(a<e){const c=new it;wc.closestPointToPoint(n,c),c.applyMatrix4(i);const l=r.ray.origin.distanceTo(c);if(l<r.near||l>r.far)return;s.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class uu extends ln{constructor(t,e,i,r,s,o,a,c,l){super(t,e,i,r,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class fu extends ln{constructor(t,e,i=fr,r,s,o,a=zn,c=zn,l,d=po,h=1){if(d!==po&&d!==mo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:t,height:e,depth:h};super(f,r,s,o,a,c,d,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new su(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Gd extends ln{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class du extends Re{constructor(t=1,e=1,i=1,r=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};const l=this;r=Math.floor(r),s=Math.floor(s);const d=[],h=[],f=[],u=[];let g=0;const _=[],p=i/2;let m=0;S(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(d),this.setAttribute("position",new ne(h,3)),this.setAttribute("normal",new ne(f,3)),this.setAttribute("uv",new ne(u,2));function S(){const x=new it,E=new it;let w=0;const T=(e-t)/i;for(let A=0;A<=s;A++){const v=[],M=A/s,L=M*(e-t)+t;for(let P=0;P<=r;P++){const C=P/r,U=C*c+a,I=Math.sin(U),D=Math.cos(U);E.x=L*I,E.y=-M*i+p,E.z=L*D,h.push(E.x,E.y,E.z),x.set(I,T,D).normalize(),f.push(x.x,x.y,x.z),u.push(C,1-M),v.push(g++)}_.push(v)}for(let A=0;A<r;A++)for(let v=0;v<s;v++){const M=_[v][A],L=_[v+1][A],P=_[v+1][A+1],C=_[v][A+1];(t>0||v!==0)&&(d.push(M,L,C),w+=3),(e>0||v!==s-1)&&(d.push(L,P,C),w+=3)}l.addGroup(m,w,0),m+=w}function y(x){const E=g,w=new Zt,T=new it;let A=0;const v=x===!0?t:e,M=x===!0?1:-1;for(let P=1;P<=r;P++)h.push(0,p*M,0),f.push(0,M,0),u.push(.5,.5),g++;const L=g;for(let P=0;P<=r;P++){const U=P/r*c+a,I=Math.cos(U),D=Math.sin(U);T.x=v*D,T.y=p*M,T.z=v*I,h.push(T.x,T.y,T.z),f.push(0,M,0),w.x=I*.5+.5,w.y=D*.5*M+.5,u.push(w.x,w.y),g++}for(let P=0;P<r;P++){const C=E+P,U=L+P;x===!0?d.push(U,U+1,C):d.push(U+1,U,C),A+=3}l.addGroup(m,A,x===!0?1:2),m+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new du(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class hu extends Re{constructor(t=[],e=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:r};const s=[],o=[];a(r),l(i),d(),this.setAttribute("position",new ne(s,3)),this.setAttribute("normal",new ne(s.slice(),3)),this.setAttribute("uv",new ne(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(S){const y=new it,x=new it,E=new it;for(let w=0;w<e.length;w+=3)u(e[w+0],y),u(e[w+1],x),u(e[w+2],E),c(y,x,E,S)}function c(S,y,x,E){const w=E+1,T=[];for(let A=0;A<=w;A++){T[A]=[];const v=S.clone().lerp(x,A/w),M=y.clone().lerp(x,A/w),L=w-A;for(let P=0;P<=L;P++)P===0&&A===w?T[A][P]=v:T[A][P]=v.clone().lerp(M,P/L)}for(let A=0;A<w;A++)for(let v=0;v<2*(w-A)-1;v++){const M=Math.floor(v/2);v%2===0?(f(T[A][M+1]),f(T[A+1][M]),f(T[A][M])):(f(T[A][M+1]),f(T[A+1][M+1]),f(T[A+1][M]))}}function l(S){const y=new it;for(let x=0;x<s.length;x+=3)y.x=s[x+0],y.y=s[x+1],y.z=s[x+2],y.normalize().multiplyScalar(S),s[x+0]=y.x,s[x+1]=y.y,s[x+2]=y.z}function d(){const S=new it;for(let y=0;y<s.length;y+=3){S.x=s[y+0],S.y=s[y+1],S.z=s[y+2];const x=p(S)/2/Math.PI+.5,E=m(S)/Math.PI+.5;o.push(x,1-E)}g(),h()}function h(){for(let S=0;S<o.length;S+=6){const y=o[S+0],x=o[S+2],E=o[S+4],w=Math.max(y,x,E),T=Math.min(y,x,E);w>.9&&T<.1&&(y<.2&&(o[S+0]+=1),x<.2&&(o[S+2]+=1),E<.2&&(o[S+4]+=1))}}function f(S){s.push(S.x,S.y,S.z)}function u(S,y){const x=S*3;y.x=t[x+0],y.y=t[x+1],y.z=t[x+2]}function g(){const S=new it,y=new it,x=new it,E=new it,w=new Zt,T=new Zt,A=new Zt;for(let v=0,M=0;v<s.length;v+=9,M+=6){S.set(s[v+0],s[v+1],s[v+2]),y.set(s[v+3],s[v+4],s[v+5]),x.set(s[v+6],s[v+7],s[v+8]),w.set(o[M+0],o[M+1]),T.set(o[M+2],o[M+3]),A.set(o[M+4],o[M+5]),E.copy(S).add(y).add(x).divideScalar(3);const L=p(E);_(w,M+0,S,L),_(T,M+2,y,L),_(A,M+4,x,L)}}function _(S,y,x,E){E<0&&S.x===1&&(o[y]=S.x-1),x.x===0&&x.z===0&&(o[y]=E/2/Math.PI+.5)}function p(S){return Math.atan2(S.z,-S.x)}function m(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new hu(t.vertices,t.indices,t.radius,t.details)}}class pu extends hu{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,r=1/i,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-i,0,-r,i,0,r,-i,0,r,i,-r,-i,0,-r,i,0,r,-i,0,r,i,0,-i,0,-r,i,0,-r,-i,0,r,i,0,r],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new pu(t.radius,t.detail)}}class mu extends Re{constructor(t=[new Zt(0,-.5),new Zt(.5,0),new Zt(0,.5)],e=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:r},e=Math.floor(e),r=oe(r,0,Math.PI*2);const s=[],o=[],a=[],c=[],l=[],d=1/e,h=new it,f=new Zt,u=new it,g=new it,_=new it;let p=0,m=0;for(let S=0;S<=t.length-1;S++)switch(S){case 0:p=t[S+1].x-t[S].x,m=t[S+1].y-t[S].y,u.x=m*1,u.y=-p,u.z=m*0,_.copy(u),u.normalize(),c.push(u.x,u.y,u.z);break;case t.length-1:c.push(_.x,_.y,_.z);break;default:p=t[S+1].x-t[S].x,m=t[S+1].y-t[S].y,u.x=m*1,u.y=-p,u.z=m*0,g.copy(u),u.x+=_.x,u.y+=_.y,u.z+=_.z,u.normalize(),c.push(u.x,u.y,u.z),_.copy(g)}for(let S=0;S<=e;S++){const y=i+S*d*r,x=Math.sin(y),E=Math.cos(y);for(let w=0;w<=t.length-1;w++){h.x=t[w].x*x,h.y=t[w].y,h.z=t[w].x*E,o.push(h.x,h.y,h.z),f.x=S/e,f.y=w/(t.length-1),a.push(f.x,f.y);const T=c[3*w+0]*x,A=c[3*w+1],v=c[3*w+0]*E;l.push(T,A,v)}}for(let S=0;S<e;S++)for(let y=0;y<t.length-1;y++){const x=y+S*t.length,E=x,w=x+t.length,T=x+t.length+1,A=x+1;s.push(E,w,A),s.push(T,A,w)}this.setIndex(s),this.setAttribute("position",new ne(o,3)),this.setAttribute("uv",new ne(a,2)),this.setAttribute("normal",new ne(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new mu(t.points,t.segments,t.phiStart,t.phiLength)}}class dr extends Re{constructor(t=1,e=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:r};const s=t/2,o=e/2,a=Math.floor(i),c=Math.floor(r),l=a+1,d=c+1,h=t/a,f=e/c,u=[],g=[],_=[],p=[];for(let m=0;m<d;m++){const S=m*f-o;for(let y=0;y<l;y++){const x=y*h-s;g.push(x,-S,0),_.push(0,0,1),p.push(y/a),p.push(1-m/c)}}for(let m=0;m<c;m++)for(let S=0;S<a;S++){const y=S+l*m,x=S+l*(m+1),E=S+1+l*(m+1),w=S+1+l*m;u.push(y,x,w),u.push(x,E,w)}this.setIndex(u),this.setAttribute("position",new ne(g,3)),this.setAttribute("normal",new ne(_,3)),this.setAttribute("uv",new ne(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new dr(t.width,t.height,t.widthSegments,t.heightSegments)}}class gu extends Re{constructor(t=.5,e=1,i=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:o},i=Math.max(3,i),r=Math.max(1,r);const a=[],c=[],l=[],d=[];let h=t;const f=(e-t)/r,u=new it,g=new Zt;for(let _=0;_<=r;_++){for(let p=0;p<=i;p++){const m=s+p/i*o;u.x=h*Math.cos(m),u.y=h*Math.sin(m),c.push(u.x,u.y,u.z),l.push(0,0,1),g.x=(u.x/e+1)/2,g.y=(u.y/e+1)/2,d.push(g.x,g.y)}h+=f}for(let _=0;_<r;_++){const p=_*(i+1);for(let m=0;m<i;m++){const S=m+p,y=S,x=S+i+1,E=S+i+2,w=S+1;a.push(y,x,w),a.push(x,E,w)}}this.setIndex(a),this.setAttribute("position",new ne(c,3)),this.setAttribute("normal",new ne(l,3)),this.setAttribute("uv",new ne(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new gu(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class _u extends Re{constructor(t=1,e=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const c=Math.min(o+a,Math.PI);let l=0;const d=[],h=new it,f=new it,u=[],g=[],_=[],p=[];for(let m=0;m<=i;m++){const S=[],y=m/i;let x=0;m===0&&o===0?x=.5/e:m===i&&c===Math.PI&&(x=-.5/e);for(let E=0;E<=e;E++){const w=E/e;h.x=-t*Math.cos(r+w*s)*Math.sin(o+y*a),h.y=t*Math.cos(o+y*a),h.z=t*Math.sin(r+w*s)*Math.sin(o+y*a),g.push(h.x,h.y,h.z),f.copy(h).normalize(),_.push(f.x,f.y,f.z),p.push(w+x,1-y),S.push(l++)}d.push(S)}for(let m=0;m<i;m++)for(let S=0;S<e;S++){const y=d[m][S+1],x=d[m][S],E=d[m+1][S],w=d[m+1][S+1];(m!==0||o>0)&&u.push(y,x,w),(m!==i-1||c<Math.PI)&&u.push(x,E,w)}this.setIndex(u),this.setAttribute("position",new ne(g,3)),this.setAttribute("normal",new ne(_,3)),this.setAttribute("uv",new ne(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new _u(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class hr extends Xi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ft(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=za,this.normalScale=new Zt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ii,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class C0 extends Xi{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Ft(16777215),this.specular=new Ft(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=za,this.normalScale=new Zt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ii,this.combine=Fa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Wd extends Xi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=za,this.normalScale=new Zt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ii,this.combine=Fa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Xd extends Xi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ep,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class L0 extends Xi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class $d extends Ve{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ft(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class qd extends $d{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ve.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ft(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const bl=new Se,xf=new it,Mf=new it;class P0{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Zt(512,512),this.mapType=xi,this.map=null,this.mapPass=null,this.matrix=new Se,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new cu,this._frameExtents=new Zt(1,1),this._viewportCount=1,this._viewports=[new ke(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;xf.setFromMatrixPosition(t.matrixWorld),e.position.copy(xf),Mf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Mf),e.updateMatrixWorld(),bl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(bl,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(bl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Va extends kd{constructor(t=-1,e=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-t,o=i+t,a=r+e,c=r-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=d*this.view.offsetY,c=a-d*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class D0 extends P0{constructor(){super(new Va(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Lc extends $d{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ve.DEFAULT_UP),this.updateMatrix(),this.target=new Ve,this.shadow=new D0}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Yd extends Re{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}class I0 extends Yn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}class U0 extends b0{constructor(t,e,i=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){const e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){const e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}}const yf=new Se;class N0{constructor(t,e,i=0,r=1/0){this.ray=new Ba(t,e),this.near=i,this.far=r,this.camera=null,this.layers=new ou,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return yf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(yf),this}intersectObject(t,e=!0,i=[]){return Pc(t,this,i,e),i.sort(bf),i}intersectObjects(t,e=!0,i=[]){for(let r=0,s=t.length;r<s;r++)Pc(t[r],this,i,e);return i.sort(bf),i}}function bf(n,t){return n.distance-t.distance}function Pc(n,t,e,i){let r=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(r=!1),r===!0&&i===!0){const s=n.children;for(let o=0,a=s.length;o<a;o++)Pc(s[o],t,e,!0)}}function Sf(n,t,e,i){const r=F0(i);switch(e){case Cd:return n*t;case tu:return n*t/r.components*r.byteLength;case eu:return n*t/r.components*r.byteLength;case Pd:return n*t*2/r.components*r.byteLength;case nu:return n*t*2/r.components*r.byteLength;case Ld:return n*t*3/r.components*r.byteLength;case _i:return n*t*4/r.components*r.byteLength;case iu:return n*t*4/r.components*r.byteLength;case ma:case ga:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case _a:case va:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ql:case ec:return Math.max(n,16)*Math.max(t,8)/4;case Jl:case tc:return Math.max(n,8)*Math.max(t,8)/2;case nc:case ic:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case rc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case sc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case oc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case ac:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case lc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case cc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case uc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case fc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case dc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case hc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case pc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case mc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case gc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case _c:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case vc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case xc:case Mc:case yc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case bc:case Sc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Ec:case Tc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function F0(n){switch(n){case xi:case Td:return{byteLength:1,components:1};case fo:case Ad:case Ps:return{byteLength:2,components:1};case Jc:case Qc:return{byteLength:2,components:4};case fr:case Kc:case bi:return{byteLength:4,components:1};case Rd:case wd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Zc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Zc);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function jd(){let n=null,t=!1,e=null,i=null;function r(s,o){e(s,o),i=n.requestAnimationFrame(r)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(r),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){n=s}}}function O0(n){const t=new WeakMap;function e(a,c){const l=a.array,d=a.usage,h=l.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,l,d),a.onUploadCallback();let u;if(l instanceof Float32Array)u=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)u=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?u=n.HALF_FLOAT:u=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)u=n.SHORT;else if(l instanceof Uint32Array)u=n.UNSIGNED_INT;else if(l instanceof Int32Array)u=n.INT;else if(l instanceof Int8Array)u=n.BYTE;else if(l instanceof Uint8Array)u=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)u=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:u,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,c,l){const d=c.array,h=c.updateRanges;if(n.bindBuffer(l,a),h.length===0)n.bufferSubData(l,0,d);else{h.sort((u,g)=>u.start-g.start);let f=0;for(let u=1;u<h.length;u++){const g=h[f],_=h[u];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++f,h[f]=_)}h.length=f+1;for(let u=0,g=h.length;u<g;u++){const _=h[u];n.bufferSubData(l,_.start*d.BYTES_PER_ELEMENT,d,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(n.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const d=t.get(a);(!d||d.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:r,remove:s,update:o}}var z0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,B0=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,k0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,H0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,V0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,G0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,W0=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,X0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,$0=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,q0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Y0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,j0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Z0=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,K0=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,J0=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Q0=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,tm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,em=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,nm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,im=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,rm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,sm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,om=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,am=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,lm=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,cm=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,um=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,fm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,dm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,hm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,pm="gl_FragColor = linearToOutputTexel( gl_FragColor );",mm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,gm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,_m=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,vm=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,xm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Mm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,ym=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,bm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Sm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Em=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Tm=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Am=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Rm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,wm=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Cm=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Lm=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Pm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Dm=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Im=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Um=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Nm=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Fm=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Om=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,zm=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Bm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,km=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Hm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Wm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Xm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,$m=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,qm=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ym=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,jm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Zm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Km=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Jm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qm=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,t1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,e1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,n1=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,i1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,r1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,s1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,o1=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,a1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,l1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,c1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,u1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,f1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,d1=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,h1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,p1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,m1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,g1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,_1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,v1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,x1=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,M1=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,y1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,b1=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,S1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,E1=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,T1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,A1=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,R1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,w1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,C1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,L1=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,P1=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,D1=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,I1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,U1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,N1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,F1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const O1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,z1=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,B1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,k1=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,H1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,V1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,G1=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,W1=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,X1=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,$1=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,q1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Y1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,j1=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Z1=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,K1=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,J1=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Q1=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,tg=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,eg=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,ng=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ig=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,rg=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,sg=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,og=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ag=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,lg=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,cg=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ug=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,fg=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,dg=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,hg=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,pg=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,mg=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,gg=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,te={alphahash_fragment:z0,alphahash_pars_fragment:B0,alphamap_fragment:k0,alphamap_pars_fragment:H0,alphatest_fragment:V0,alphatest_pars_fragment:G0,aomap_fragment:W0,aomap_pars_fragment:X0,batching_pars_vertex:$0,batching_vertex:q0,begin_vertex:Y0,beginnormal_vertex:j0,bsdfs:Z0,iridescence_fragment:K0,bumpmap_pars_fragment:J0,clipping_planes_fragment:Q0,clipping_planes_pars_fragment:tm,clipping_planes_pars_vertex:em,clipping_planes_vertex:nm,color_fragment:im,color_pars_fragment:rm,color_pars_vertex:sm,color_vertex:om,common:am,cube_uv_reflection_fragment:lm,defaultnormal_vertex:cm,displacementmap_pars_vertex:um,displacementmap_vertex:fm,emissivemap_fragment:dm,emissivemap_pars_fragment:hm,colorspace_fragment:pm,colorspace_pars_fragment:mm,envmap_fragment:gm,envmap_common_pars_fragment:_m,envmap_pars_fragment:vm,envmap_pars_vertex:xm,envmap_physical_pars_fragment:Lm,envmap_vertex:Mm,fog_vertex:ym,fog_pars_vertex:bm,fog_fragment:Sm,fog_pars_fragment:Em,gradientmap_pars_fragment:Tm,lightmap_pars_fragment:Am,lights_lambert_fragment:Rm,lights_lambert_pars_fragment:wm,lights_pars_begin:Cm,lights_toon_fragment:Pm,lights_toon_pars_fragment:Dm,lights_phong_fragment:Im,lights_phong_pars_fragment:Um,lights_physical_fragment:Nm,lights_physical_pars_fragment:Fm,lights_fragment_begin:Om,lights_fragment_maps:zm,lights_fragment_end:Bm,logdepthbuf_fragment:km,logdepthbuf_pars_fragment:Hm,logdepthbuf_pars_vertex:Vm,logdepthbuf_vertex:Gm,map_fragment:Wm,map_pars_fragment:Xm,map_particle_fragment:$m,map_particle_pars_fragment:qm,metalnessmap_fragment:Ym,metalnessmap_pars_fragment:jm,morphinstance_vertex:Zm,morphcolor_vertex:Km,morphnormal_vertex:Jm,morphtarget_pars_vertex:Qm,morphtarget_vertex:t1,normal_fragment_begin:e1,normal_fragment_maps:n1,normal_pars_fragment:i1,normal_pars_vertex:r1,normal_vertex:s1,normalmap_pars_fragment:o1,clearcoat_normal_fragment_begin:a1,clearcoat_normal_fragment_maps:l1,clearcoat_pars_fragment:c1,iridescence_pars_fragment:u1,opaque_fragment:f1,packing:d1,premultiplied_alpha_fragment:h1,project_vertex:p1,dithering_fragment:m1,dithering_pars_fragment:g1,roughnessmap_fragment:_1,roughnessmap_pars_fragment:v1,shadowmap_pars_fragment:x1,shadowmap_pars_vertex:M1,shadowmap_vertex:y1,shadowmask_pars_fragment:b1,skinbase_vertex:S1,skinning_pars_vertex:E1,skinning_vertex:T1,skinnormal_vertex:A1,specularmap_fragment:R1,specularmap_pars_fragment:w1,tonemapping_fragment:C1,tonemapping_pars_fragment:L1,transmission_fragment:P1,transmission_pars_fragment:D1,uv_pars_fragment:I1,uv_pars_vertex:U1,uv_vertex:N1,worldpos_vertex:F1,background_vert:O1,background_frag:z1,backgroundCube_vert:B1,backgroundCube_frag:k1,cube_vert:H1,cube_frag:V1,depth_vert:G1,depth_frag:W1,distanceRGBA_vert:X1,distanceRGBA_frag:$1,equirect_vert:q1,equirect_frag:Y1,linedashed_vert:j1,linedashed_frag:Z1,meshbasic_vert:K1,meshbasic_frag:J1,meshlambert_vert:Q1,meshlambert_frag:tg,meshmatcap_vert:eg,meshmatcap_frag:ng,meshnormal_vert:ig,meshnormal_frag:rg,meshphong_vert:sg,meshphong_frag:og,meshphysical_vert:ag,meshphysical_frag:lg,meshtoon_vert:cg,meshtoon_frag:ug,points_vert:fg,points_frag:dg,shadow_vert:hg,shadow_frag:pg,sprite_vert:mg,sprite_frag:gg},wt={common:{diffuse:{value:new Ft(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Jt}},envmap:{envMap:{value:null},envMapRotation:{value:new Jt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Jt},normalScale:{value:new Zt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ft(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ft(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0},uvTransform:{value:new Jt}},sprite:{diffuse:{value:new Ft(16777215)},opacity:{value:1},center:{value:new Zt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}}},Mi={basic:{uniforms:fn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.fog]),vertexShader:te.meshbasic_vert,fragmentShader:te.meshbasic_frag},lambert:{uniforms:fn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new Ft(0)}}]),vertexShader:te.meshlambert_vert,fragmentShader:te.meshlambert_frag},phong:{uniforms:fn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new Ft(0)},specular:{value:new Ft(1118481)},shininess:{value:30}}]),vertexShader:te.meshphong_vert,fragmentShader:te.meshphong_frag},standard:{uniforms:fn([wt.common,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.roughnessmap,wt.metalnessmap,wt.fog,wt.lights,{emissive:{value:new Ft(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag},toon:{uniforms:fn([wt.common,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.gradientmap,wt.fog,wt.lights,{emissive:{value:new Ft(0)}}]),vertexShader:te.meshtoon_vert,fragmentShader:te.meshtoon_frag},matcap:{uniforms:fn([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,{matcap:{value:null}}]),vertexShader:te.meshmatcap_vert,fragmentShader:te.meshmatcap_frag},points:{uniforms:fn([wt.points,wt.fog]),vertexShader:te.points_vert,fragmentShader:te.points_frag},dashed:{uniforms:fn([wt.common,wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:te.linedashed_vert,fragmentShader:te.linedashed_frag},depth:{uniforms:fn([wt.common,wt.displacementmap]),vertexShader:te.depth_vert,fragmentShader:te.depth_frag},normal:{uniforms:fn([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,{opacity:{value:1}}]),vertexShader:te.meshnormal_vert,fragmentShader:te.meshnormal_frag},sprite:{uniforms:fn([wt.sprite,wt.fog]),vertexShader:te.sprite_vert,fragmentShader:te.sprite_frag},background:{uniforms:{uvTransform:{value:new Jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:te.background_vert,fragmentShader:te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Jt}},vertexShader:te.backgroundCube_vert,fragmentShader:te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:te.cube_vert,fragmentShader:te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:te.equirect_vert,fragmentShader:te.equirect_frag},distanceRGBA:{uniforms:fn([wt.common,wt.displacementmap,{referencePosition:{value:new it},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:te.distanceRGBA_vert,fragmentShader:te.distanceRGBA_frag},shadow:{uniforms:fn([wt.lights,wt.fog,{color:{value:new Ft(0)},opacity:{value:1}}]),vertexShader:te.shadow_vert,fragmentShader:te.shadow_frag}};Mi.physical={uniforms:fn([Mi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Jt},clearcoatNormalScale:{value:new Zt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Jt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Jt},sheen:{value:0},sheenColor:{value:new Ft(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Jt},transmissionSamplerSize:{value:new Zt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Jt},attenuationDistance:{value:0},attenuationColor:{value:new Ft(0)},specularColor:{value:new Ft(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Jt},anisotropyVector:{value:new Zt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Jt}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag};const ra={r:0,b:0,g:0},yr=new ii,_g=new Se;function vg(n,t,e,i,r,s,o){const a=new Ft(0);let c=s===!0?0:1,l,d,h=null,f=0,u=null;function g(y){let x=y.isScene===!0?y.background:null;return x&&x.isTexture&&(x=(y.backgroundBlurriness>0?e:t).get(x)),x}function _(y){let x=!1;const E=g(y);E===null?m(a,c):E&&E.isColor&&(m(E,1),x=!0);const w=n.xr.getEnvironmentBlendMode();w==="additive"?i.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||x)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function p(y,x){const E=g(x);E&&(E.isCubeTexture||E.mapping===Oa)?(d===void 0&&(d=new He(new Is(1,1,1),new kn({name:"BackgroundCubeMaterial",uniforms:Ts(Mi.backgroundCube.uniforms),vertexShader:Mi.backgroundCube.vertexShader,fragmentShader:Mi.backgroundCube.fragmentShader,side:Sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(w,T,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(d)),yr.copy(x.backgroundRotation),yr.x*=-1,yr.y*=-1,yr.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(yr.y*=-1,yr.z*=-1),d.material.uniforms.envMap.value=E,d.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(_g.makeRotationFromEuler(yr)),d.material.toneMapped=pe.getTransfer(E.colorSpace)!==ye,(h!==E||f!==E.version||u!==n.toneMapping)&&(d.material.needsUpdate=!0,h=E,f=E.version,u=n.toneMapping),d.layers.enableAll(),y.unshift(d,d.geometry,d.material,0,0,null)):E&&E.isTexture&&(l===void 0&&(l=new He(new dr(2,2),new kn({name:"BackgroundMaterial",uniforms:Ts(Mi.background.uniforms),vertexShader:Mi.background.vertexShader,fragmentShader:Mi.background.fragmentShader,side:Vi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=E,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=pe.getTransfer(E.colorSpace)!==ye,E.matrixAutoUpdate===!0&&E.updateMatrix(),l.material.uniforms.uvTransform.value.copy(E.matrix),(h!==E||f!==E.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,h=E,f=E.version,u=n.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function m(y,x){y.getRGB(ra,Bd(n)),i.buffers.color.setClear(ra.r,ra.g,ra.b,x,o)}function S(){d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,x=1){a.set(y),c=x,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,m(a,c)},render:_,addToRenderList:p,dispose:S}}function xg(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=f(null);let s=r,o=!1;function a(M,L,P,C,U){let I=!1;const D=h(C,P,L);s!==D&&(s=D,l(s.object)),I=u(M,C,P,U),I&&g(M,C,P,U),U!==null&&t.update(U,n.ELEMENT_ARRAY_BUFFER),(I||o)&&(o=!1,x(M,L,P,C),U!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function c(){return n.createVertexArray()}function l(M){return n.bindVertexArray(M)}function d(M){return n.deleteVertexArray(M)}function h(M,L,P){const C=P.wireframe===!0;let U=i[M.id];U===void 0&&(U={},i[M.id]=U);let I=U[L.id];I===void 0&&(I={},U[L.id]=I);let D=I[C];return D===void 0&&(D=f(c()),I[C]=D),D}function f(M){const L=[],P=[],C=[];for(let U=0;U<e;U++)L[U]=0,P[U]=0,C[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:P,attributeDivisors:C,object:M,attributes:{},index:null}}function u(M,L,P,C){const U=s.attributes,I=L.attributes;let D=0;const X=P.getAttributes();for(const G in X)if(X[G].location>=0){const k=U[G];let et=I[G];if(et===void 0&&(G==="instanceMatrix"&&M.instanceMatrix&&(et=M.instanceMatrix),G==="instanceColor"&&M.instanceColor&&(et=M.instanceColor)),k===void 0||k.attribute!==et||et&&k.data!==et.data)return!0;D++}return s.attributesNum!==D||s.index!==C}function g(M,L,P,C){const U={},I=L.attributes;let D=0;const X=P.getAttributes();for(const G in X)if(X[G].location>=0){let k=I[G];k===void 0&&(G==="instanceMatrix"&&M.instanceMatrix&&(k=M.instanceMatrix),G==="instanceColor"&&M.instanceColor&&(k=M.instanceColor));const et={};et.attribute=k,k&&k.data&&(et.data=k.data),U[G]=et,D++}s.attributes=U,s.attributesNum=D,s.index=C}function _(){const M=s.newAttributes;for(let L=0,P=M.length;L<P;L++)M[L]=0}function p(M){m(M,0)}function m(M,L){const P=s.newAttributes,C=s.enabledAttributes,U=s.attributeDivisors;P[M]=1,C[M]===0&&(n.enableVertexAttribArray(M),C[M]=1),U[M]!==L&&(n.vertexAttribDivisor(M,L),U[M]=L)}function S(){const M=s.newAttributes,L=s.enabledAttributes;for(let P=0,C=L.length;P<C;P++)L[P]!==M[P]&&(n.disableVertexAttribArray(P),L[P]=0)}function y(M,L,P,C,U,I,D){D===!0?n.vertexAttribIPointer(M,L,P,U,I):n.vertexAttribPointer(M,L,P,C,U,I)}function x(M,L,P,C){_();const U=C.attributes,I=P.getAttributes(),D=L.defaultAttributeValues;for(const X in I){const G=I[X];if(G.location>=0){let nt=U[X];if(nt===void 0&&(X==="instanceMatrix"&&M.instanceMatrix&&(nt=M.instanceMatrix),X==="instanceColor"&&M.instanceColor&&(nt=M.instanceColor)),nt!==void 0){const k=nt.normalized,et=nt.itemSize,ft=t.get(nt);if(ft===void 0)continue;const z=ft.buffer,rt=ft.type,J=ft.bytesPerElement,V=rt===n.INT||rt===n.UNSIGNED_INT||nt.gpuType===Kc;if(nt.isInterleavedBufferAttribute){const Q=nt.data,dt=Q.stride,gt=nt.offset;if(Q.isInstancedInterleavedBuffer){for(let Mt=0;Mt<G.locationSize;Mt++)m(G.location+Mt,Q.meshPerAttribute);M.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let Mt=0;Mt<G.locationSize;Mt++)p(G.location+Mt);n.bindBuffer(n.ARRAY_BUFFER,z);for(let Mt=0;Mt<G.locationSize;Mt++)y(G.location+Mt,et/G.locationSize,rt,k,dt*J,(gt+et/G.locationSize*Mt)*J,V)}else{if(nt.isInstancedBufferAttribute){for(let Q=0;Q<G.locationSize;Q++)m(G.location+Q,nt.meshPerAttribute);M.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let Q=0;Q<G.locationSize;Q++)p(G.location+Q);n.bindBuffer(n.ARRAY_BUFFER,z);for(let Q=0;Q<G.locationSize;Q++)y(G.location+Q,et/G.locationSize,rt,k,et*J,et/G.locationSize*Q*J,V)}}else if(D!==void 0){const k=D[X];if(k!==void 0)switch(k.length){case 2:n.vertexAttrib2fv(G.location,k);break;case 3:n.vertexAttrib3fv(G.location,k);break;case 4:n.vertexAttrib4fv(G.location,k);break;default:n.vertexAttrib1fv(G.location,k)}}}}S()}function E(){A();for(const M in i){const L=i[M];for(const P in L){const C=L[P];for(const U in C)d(C[U].object),delete C[U];delete L[P]}delete i[M]}}function w(M){if(i[M.id]===void 0)return;const L=i[M.id];for(const P in L){const C=L[P];for(const U in C)d(C[U].object),delete C[U];delete L[P]}delete i[M.id]}function T(M){for(const L in i){const P=i[L];if(P[M.id]===void 0)continue;const C=P[M.id];for(const U in C)d(C[U].object),delete C[U];delete P[M.id]}}function A(){v(),o=!0,s!==r&&(s=r,l(s.object))}function v(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:A,resetDefaultState:v,dispose:E,releaseStatesOfGeometry:w,releaseStatesOfProgram:T,initAttributes:_,enableAttribute:p,disableUnusedAttributes:S}}function Mg(n,t,e){let i;function r(l){i=l}function s(l,d){n.drawArrays(i,l,d),e.update(d,i,1)}function o(l,d,h){h!==0&&(n.drawArraysInstanced(i,l,d,h),e.update(d,i,h))}function a(l,d,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,d,0,h);let u=0;for(let g=0;g<h;g++)u+=d[g];e.update(u,i,1)}function c(l,d,h,f){if(h===0)return;const u=t.get("WEBGL_multi_draw");if(u===null)for(let g=0;g<l.length;g++)o(l[g],d[g],f[g]);else{u.multiDrawArraysInstancedWEBGL(i,l,0,d,0,f,0,h);let g=0;for(let _=0;_<h;_++)g+=d[_]*f[_];e.update(g,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function yg(n,t,e,i){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){const T=t.get("EXT_texture_filter_anisotropic");r=n.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(T){return!(T!==_i&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){const A=T===Ps&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==xi&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==bi&&!A)}function c(T){if(T==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const d=c(l);d!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",d,"instead."),l=d);const h=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),S=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=g>0,w=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:u,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:S,maxVaryings:y,maxFragmentUniforms:x,vertexTextures:E,maxSamples:w}}function bg(n){const t=this;let e=null,i=0,r=!1,s=!1;const o=new Rr,a=new Jt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const u=h.length!==0||f||i!==0||r;return r=f,i=h.length,u},this.beginShadows=function(){s=!0,d(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,f){e=d(h,f,0)},this.setState=function(h,f,u){const g=h.clippingPlanes,_=h.clipIntersection,p=h.clipShadows,m=n.get(h);if(!r||g===null||g.length===0||s&&!p)s?d(null):l();else{const S=s?0:i,y=S*4;let x=m.clippingState||null;c.value=x,x=d(g,f,y,u);for(let E=0;E!==y;++E)x[E]=e[E];m.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=S}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function d(h,f,u,g){const _=h!==null?h.length:0;let p=null;if(_!==0){if(p=c.value,g!==!0||p===null){const m=u+_*4,S=f.matrixWorldInverse;a.getNormalMatrix(S),(p===null||p.length<m)&&(p=new Float32Array(m));for(let y=0,x=u;y!==_;++y,x+=4)o.copy(h[y]).applyMatrix4(S,a),o.normal.toArray(p,x),p[x+3]=o.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,p}}function Sg(n){let t=new WeakMap;function e(o,a){return a===jl?o.mapping=ys:a===Zl&&(o.mapping=bs),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===jl||a===Zl)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new M0(c.height);return l.fromEquirectangularTexture(n,o),t.set(o,l),o.addEventListener("dispose",r),e(l.texture,o.mapping)}else return null}}return o}function r(o){const a=o.target;a.removeEventListener("dispose",r);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function s(){t=new WeakMap}return{get:i,dispose:s}}const ps=4,Ef=[.125,.215,.35,.446,.526,.582],Dr=20,Sl=new Va,Tf=new Ft;let El=null,Tl=0,Al=0,Rl=!1;const wr=(1+Math.sqrt(5))/2,as=1/wr,Af=[new it(-wr,as,0),new it(wr,as,0),new it(-as,0,wr),new it(as,0,wr),new it(0,wr,-as),new it(0,wr,as),new it(-1,1,-1),new it(1,1,-1),new it(-1,1,1),new it(1,1,1)],Eg=new it;class Rf{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,r=100,s={}){const{size:o=256,position:a=Eg}=s;El=this._renderer.getRenderTarget(),Tl=this._renderer.getActiveCubeFace(),Al=this._renderer.getActiveMipmapLevel(),Rl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,i,r,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Lf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Cf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(El,Tl,Al),this._renderer.xr.enabled=Rl,t.scissorTest=!1,sa(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ys||t.mapping===bs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),El=this._renderer.getRenderTarget(),Tl=this._renderer.getActiveCubeFace(),Al=this._renderer.getActiveMipmapLevel(),Rl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:yn,minFilter:yn,generateMipmaps:!1,type:Ps,format:_i,colorSpace:Ss,depthBuffer:!1},r=wf(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=wf(t,e,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Tg(s)),this._blurMaterial=Ag(s,t,e)}return r}_compileMaterial(t){const e=new He(this._lodPlanes[0],t);this._renderer.compile(e,Sl)}_sceneToCubeUV(t,e,i,r,s){const c=new Yn(90,1,e,i),l=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,u=h.toneMapping;h.getClearColor(Tf),h.toneMapping=lr,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(r),h.clearDepth(),h.setRenderTarget(null));const _=new ka({name:"PMREM.Background",side:Sn,depthWrite:!1,depthTest:!1}),p=new He(new Is,_);let m=!1;const S=t.background;S?S.isColor&&(_.color.copy(S),t.background=null,m=!0):(_.color.copy(Tf),m=!0);for(let y=0;y<6;y++){const x=y%3;x===0?(c.up.set(0,l[y],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+d[y],s.y,s.z)):x===1?(c.up.set(0,0,l[y]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+d[y],s.z)):(c.up.set(0,l[y],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+d[y]));const E=this._cubeSize;sa(r,x*E,y>2?E:0,E,E),h.setRenderTarget(r),m&&h.render(p,c),h.render(t,c)}p.geometry.dispose(),p.material.dispose(),h.toneMapping=u,h.autoClear=f,t.background=S}_textureToCubeUV(t,e){const i=this._renderer,r=t.mapping===ys||t.mapping===bs;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Lf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Cf());const s=r?this._cubemapMaterial:this._equirectMaterial,o=new He(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;const c=this._cubeSize;sa(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(o,Sl)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Af[(r-s-1)%Af.length];this._blur(t,s-1,s,o,a)}e.autoClear=i}_blur(t,e,i,r,s){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,r,"latitudinal",s),this._halfBlur(o,t,i,i,r,"longitudinal",s)}_halfBlur(t,e,i,r,s,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const d=3,h=new He(this._lodPlanes[r],l),f=l.uniforms,u=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*u):2*Math.PI/(2*Dr-1),_=s/g,p=isFinite(s)?1+Math.floor(d*_):Dr;p>Dr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Dr}`);const m=[];let S=0;for(let T=0;T<Dr;++T){const A=T/_,v=Math.exp(-A*A/2);m.push(v),T===0?S+=v:T<p&&(S+=2*v)}for(let T=0;T<m.length;T++)m[T]=m[T]/S;f.envMap.value=t.texture,f.samples.value=p,f.weights.value=m,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:y}=this;f.dTheta.value=g,f.mipInt.value=y-i;const x=this._sizeLods[r],E=3*x*(r>y-ps?r-y+ps:0),w=4*(this._cubeSize-x);sa(e,E,w,3*x,2*x),c.setRenderTarget(e),c.render(h,Sl)}}function Tg(n){const t=[],e=[],i=[];let r=n;const s=n-ps+1+Ef.length;for(let o=0;o<s;o++){const a=Math.pow(2,r);e.push(a);let c=1/a;o>n-ps?c=Ef[o-n+ps-1]:o===0&&(c=0),i.push(c);const l=1/(a-2),d=-l,h=1+l,f=[d,d,h,d,h,h,d,d,h,h,d,h],u=6,g=6,_=3,p=2,m=1,S=new Float32Array(_*g*u),y=new Float32Array(p*g*u),x=new Float32Array(m*g*u);for(let w=0;w<u;w++){const T=w%3*2/3-1,A=w>2?0:-1,v=[T,A,0,T+2/3,A,0,T+2/3,A+1,0,T,A,0,T+2/3,A+1,0,T,A+1,0];S.set(v,_*g*w),y.set(f,p*g*w);const M=[w,w,w,w,w,w];x.set(M,m*g*w)}const E=new Re;E.setAttribute("position",new en(S,_)),E.setAttribute("uv",new en(y,p)),E.setAttribute("faceIndex",new en(x,m)),t.push(E),r>ps&&r--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function wf(n,t,e){const i=new Gi(n,t,e);return i.texture.mapping=Oa,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function sa(n,t,e,i,r){n.viewport.set(t,e,i,r),n.scissor.set(t,e,i,r)}function Ag(n,t,e){const i=new Float32Array(Dr),r=new it(0,1,0);return new kn({name:"SphericalGaussianBlur",defines:{n:Dr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:vu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:ar,depthTest:!1,depthWrite:!1})}function Cf(){return new kn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:vu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:ar,depthTest:!1,depthWrite:!1})}function Lf(){return new kn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:vu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ar,depthTest:!1,depthWrite:!1})}function vu(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Rg(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){const c=a.mapping,l=c===jl||c===Zl,d=c===ys||c===bs;if(l||d){let h=t.get(a);const f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Rf(n)),h=l?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{const u=a.image;return l&&u&&u.height>0||d&&u&&r(u)?(e===null&&(e=new Rf(n)),h=l?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",s),h.texture):null}}}return a}function r(a){let c=0;const l=6;for(let d=0;d<l;d++)a[d]!==void 0&&c++;return c===l}function s(a){const c=a.target;c.removeEventListener("dispose",s);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function wg(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return t[i]=r,r}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const r=e(i);return r===null&&_o("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function Cg(n,t,e,i){const r={},s=new WeakMap;function o(h){const f=h.target;f.index!==null&&t.remove(f.index);for(const g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete r[f.id];const u=s.get(f);u&&(t.remove(u),s.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(h,f){return r[f.id]===!0||(f.addEventListener("dispose",o),r[f.id]=!0,e.memory.geometries++),f}function c(h){const f=h.attributes;for(const u in f)t.update(f[u],n.ARRAY_BUFFER)}function l(h){const f=[],u=h.index,g=h.attributes.position;let _=0;if(u!==null){const S=u.array;_=u.version;for(let y=0,x=S.length;y<x;y+=3){const E=S[y+0],w=S[y+1],T=S[y+2];f.push(E,w,w,T,T,E)}}else if(g!==void 0){const S=g.array;_=g.version;for(let y=0,x=S.length/3-1;y<x;y+=3){const E=y+0,w=y+1,T=y+2;f.push(E,w,w,T,T,E)}}else return;const p=new(Ud(f)?zd:Od)(f,1);p.version=_;const m=s.get(h);m&&t.remove(m),s.set(h,p)}function d(h){const f=s.get(h);if(f){const u=h.index;u!==null&&f.version<u.version&&l(h)}else l(h);return s.get(h)}return{get:a,update:c,getWireframeAttribute:d}}function Lg(n,t,e){let i;function r(f){i=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function c(f,u){n.drawElements(i,u,s,f*o),e.update(u,i,1)}function l(f,u,g){g!==0&&(n.drawElementsInstanced(i,u,s,f*o,g),e.update(u,i,g))}function d(f,u,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,s,f,0,g);let p=0;for(let m=0;m<g;m++)p+=u[m];e.update(p,i,1)}function h(f,u,g,_){if(g===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<f.length;m++)l(f[m]/o,u[m],_[m]);else{p.multiDrawElementsInstancedWEBGL(i,u,0,s,f,0,_,0,g);let m=0;for(let S=0;S<g;S++)m+=u[S]*_[S];e.update(m,i,1)}}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=d,this.renderMultiDrawInstances=h}function Pg(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(s/3);break;case n.LINES:e.lines+=a*(s/2);break;case n.LINE_STRIP:e.lines+=a*(s-1);break;case n.LINE_LOOP:e.lines+=a*s;break;case n.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:i}}function Dg(n,t,e){const i=new WeakMap,r=new ke;function s(o,a,c){const l=o.morphTargetInfluences,d=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=d!==void 0?d.length:0;let f=i.get(a);if(f===void 0||f.count!==h){let M=function(){A.dispose(),i.delete(a),a.removeEventListener("dispose",M)};var u=M;f!==void 0&&f.texture.dispose();const g=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,p=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],S=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let x=0;g===!0&&(x=1),_===!0&&(x=2),p===!0&&(x=3);let E=a.attributes.position.count*x,w=1;E>t.maxTextureSize&&(w=Math.ceil(E/t.maxTextureSize),E=t.maxTextureSize);const T=new Float32Array(E*w*4*h),A=new Nd(T,E,w,h);A.type=bi,A.needsUpdate=!0;const v=x*4;for(let L=0;L<h;L++){const P=m[L],C=S[L],U=y[L],I=E*w*4*L;for(let D=0;D<P.count;D++){const X=D*v;g===!0&&(r.fromBufferAttribute(P,D),T[I+X+0]=r.x,T[I+X+1]=r.y,T[I+X+2]=r.z,T[I+X+3]=0),_===!0&&(r.fromBufferAttribute(C,D),T[I+X+4]=r.x,T[I+X+5]=r.y,T[I+X+6]=r.z,T[I+X+7]=0),p===!0&&(r.fromBufferAttribute(U,D),T[I+X+8]=r.x,T[I+X+9]=r.y,T[I+X+10]=r.z,T[I+X+11]=U.itemSize===4?r.w:1)}}f={count:h,texture:A,size:new Zt(E,w)},i.set(a,f),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let g=0;for(let p=0;p<l.length;p++)g+=l[p];const _=a.morphTargetsRelative?1:1-g;c.getUniforms().setValue(n,"morphTargetBaseInfluence",_),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:s}}function Ig(n,t,e,i){let r=new WeakMap;function s(c){const l=i.render.frame,d=c.geometry,h=t.get(c,d);if(r.get(h)!==l&&(t.update(h),r.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){const f=c.skeleton;r.get(f)!==l&&(f.update(),r.set(f,l))}return h}function o(){r=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:s,dispose:o}}const Zd=new ln,Pf=new fu(1,1),Kd=new Nd,Jd=new i0,Qd=new Hd,Df=[],If=[],Uf=new Float32Array(16),Nf=new Float32Array(9),Ff=new Float32Array(4);function Us(n,t,e){const i=n[0];if(i<=0||i>0)return n;const r=t*e;let s=Df[r];if(s===void 0&&(s=new Float32Array(r),Df[r]=s),t!==0){i.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(s,a)}return s}function Ke(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Je(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Ga(n,t){let e=If[t];e===void 0&&(e=new Int32Array(t),If[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Ug(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Ng(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;n.uniform2fv(this.addr,t),Je(e,t)}}function Fg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ke(e,t))return;n.uniform3fv(this.addr,t),Je(e,t)}}function Og(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;n.uniform4fv(this.addr,t),Je(e,t)}}function zg(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ke(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Je(e,t)}else{if(Ke(e,i))return;Ff.set(i),n.uniformMatrix2fv(this.addr,!1,Ff),Je(e,i)}}function Bg(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ke(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Je(e,t)}else{if(Ke(e,i))return;Nf.set(i),n.uniformMatrix3fv(this.addr,!1,Nf),Je(e,i)}}function kg(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ke(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Je(e,t)}else{if(Ke(e,i))return;Uf.set(i),n.uniformMatrix4fv(this.addr,!1,Uf),Je(e,i)}}function Hg(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Vg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;n.uniform2iv(this.addr,t),Je(e,t)}}function Gg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ke(e,t))return;n.uniform3iv(this.addr,t),Je(e,t)}}function Wg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;n.uniform4iv(this.addr,t),Je(e,t)}}function Xg(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function $g(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;n.uniform2uiv(this.addr,t),Je(e,t)}}function qg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ke(e,t))return;n.uniform3uiv(this.addr,t),Je(e,t)}}function Yg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;n.uniform4uiv(this.addr,t),Je(e,t)}}function jg(n,t,e){const i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(Pf.compareFunction=Id,s=Pf):s=Zd,e.setTexture2D(t||s,r)}function Zg(n,t,e){const i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture3D(t||Jd,r)}function Kg(n,t,e){const i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTextureCube(t||Qd,r)}function Jg(n,t,e){const i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture2DArray(t||Kd,r)}function Qg(n){switch(n){case 5126:return Ug;case 35664:return Ng;case 35665:return Fg;case 35666:return Og;case 35674:return zg;case 35675:return Bg;case 35676:return kg;case 5124:case 35670:return Hg;case 35667:case 35671:return Vg;case 35668:case 35672:return Gg;case 35669:case 35673:return Wg;case 5125:return Xg;case 36294:return $g;case 36295:return qg;case 36296:return Yg;case 35678:case 36198:case 36298:case 36306:case 35682:return jg;case 35679:case 36299:case 36307:return Zg;case 35680:case 36300:case 36308:case 36293:return Kg;case 36289:case 36303:case 36311:case 36292:return Jg}}function t2(n,t){n.uniform1fv(this.addr,t)}function e2(n,t){const e=Us(t,this.size,2);n.uniform2fv(this.addr,e)}function n2(n,t){const e=Us(t,this.size,3);n.uniform3fv(this.addr,e)}function i2(n,t){const e=Us(t,this.size,4);n.uniform4fv(this.addr,e)}function r2(n,t){const e=Us(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function s2(n,t){const e=Us(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function o2(n,t){const e=Us(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function a2(n,t){n.uniform1iv(this.addr,t)}function l2(n,t){n.uniform2iv(this.addr,t)}function c2(n,t){n.uniform3iv(this.addr,t)}function u2(n,t){n.uniform4iv(this.addr,t)}function f2(n,t){n.uniform1uiv(this.addr,t)}function d2(n,t){n.uniform2uiv(this.addr,t)}function h2(n,t){n.uniform3uiv(this.addr,t)}function p2(n,t){n.uniform4uiv(this.addr,t)}function m2(n,t,e){const i=this.cache,r=t.length,s=Ga(e,r);Ke(i,s)||(n.uniform1iv(this.addr,s),Je(i,s));for(let o=0;o!==r;++o)e.setTexture2D(t[o]||Zd,s[o])}function g2(n,t,e){const i=this.cache,r=t.length,s=Ga(e,r);Ke(i,s)||(n.uniform1iv(this.addr,s),Je(i,s));for(let o=0;o!==r;++o)e.setTexture3D(t[o]||Jd,s[o])}function _2(n,t,e){const i=this.cache,r=t.length,s=Ga(e,r);Ke(i,s)||(n.uniform1iv(this.addr,s),Je(i,s));for(let o=0;o!==r;++o)e.setTextureCube(t[o]||Qd,s[o])}function v2(n,t,e){const i=this.cache,r=t.length,s=Ga(e,r);Ke(i,s)||(n.uniform1iv(this.addr,s),Je(i,s));for(let o=0;o!==r;++o)e.setTexture2DArray(t[o]||Kd,s[o])}function x2(n){switch(n){case 5126:return t2;case 35664:return e2;case 35665:return n2;case 35666:return i2;case 35674:return r2;case 35675:return s2;case 35676:return o2;case 5124:case 35670:return a2;case 35667:case 35671:return l2;case 35668:case 35672:return c2;case 35669:case 35673:return u2;case 5125:return f2;case 36294:return d2;case 36295:return h2;case 36296:return p2;case 35678:case 36198:case 36298:case 36306:case 35682:return m2;case 35679:case 36299:case 36307:return g2;case 35680:case 36300:case 36308:case 36293:return _2;case 36289:case 36303:case 36311:case 36292:return v2}}class M2{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Qg(e.type)}}class y2{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=x2(e.type)}}class b2{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(t,e[a.id],i)}}}const wl=/(\w+)(\])?(\[|\.)?/g;function Of(n,t){n.seq.push(t),n.map[t.id]=t}function S2(n,t,e){const i=n.name,r=i.length;for(wl.lastIndex=0;;){const s=wl.exec(i),o=wl.lastIndex;let a=s[1];const c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){Of(e,l===void 0?new M2(a,n,t):new y2(a,n,t));break}else{let h=e.map[a];h===void 0&&(h=new b2(a),Of(e,h)),e=h}}}class xa{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const s=t.getActiveUniform(e,r),o=t.getUniformLocation(e,s.name);S2(s,o,this)}}setValue(t,e,i,r){const s=this.map[e];s!==void 0&&s.setValue(t,i,r)}setOptional(t,e,i){const r=e[i];r!==void 0&&this.setValue(t,i,r)}static upload(t,e,i,r){for(let s=0,o=e.length;s!==o;++s){const a=e[s],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,r)}}static seqWithValue(t,e){const i=[];for(let r=0,s=t.length;r!==s;++r){const o=t[r];o.id in e&&i.push(o)}return i}}function zf(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const E2=37297;let T2=0;function A2(n,t){const e=n.split(`
`),i=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}const Bf=new Jt;function R2(n){pe._getMatrix(Bf,pe.workingColorSpace,n);const t=`mat3( ${Bf.elements.map(e=>e.toFixed(4))} )`;switch(pe.getTransfer(n)){case Sa:return[t,"LinearTransferOETF"];case ye:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function kf(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),s=(n.getShaderInfoLog(t)||"").trim();if(i&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+A2(n.getShaderSource(t),a)}else return s}function w2(n,t){const e=R2(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function C2(n,t){let e;switch(t){case mp:e="Linear";break;case gp:e="Reinhard";break;case _p:e="Cineon";break;case vp:e="ACESFilmic";break;case Mp:e="AgX";break;case yp:e="Neutral";break;case xp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const oa=new it;function L2(){pe.getLuminanceCoefficients(oa);const n=oa.x.toFixed(4),t=oa.y.toFixed(4),e=oa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function P2(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Js).join(`
`)}function D2(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function I2(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(t,r),o=s.name;let a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Js(n){return n!==""}function Hf(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Vf(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const U2=/^[ \t]*#include +<([\w\d./]+)>/gm;function Dc(n){return n.replace(U2,F2)}const N2=new Map;function F2(n,t){let e=te[t];if(e===void 0){const i=N2.get(t);if(i!==void 0)e=te[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Dc(e)}const O2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Gf(n){return n.replace(O2,z2)}function z2(n,t,e,i){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Wf(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function B2(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===bd?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Sd?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===zi&&(t="SHADOWMAP_TYPE_VSM"),t}function k2(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case ys:case bs:t="ENVMAP_TYPE_CUBE";break;case Oa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function H2(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case bs:t="ENVMAP_MODE_REFRACTION";break}return t}function V2(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Fa:t="ENVMAP_BLENDING_MULTIPLY";break;case hp:t="ENVMAP_BLENDING_MIX";break;case pp:t="ENVMAP_BLENDING_ADD";break}return t}function G2(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function W2(n,t,e,i){const r=n.getContext(),s=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=B2(e),l=k2(e),d=H2(e),h=V2(e),f=G2(e),u=P2(e),g=D2(s),_=r.createProgram();let p,m,S=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Js).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Js).join(`
`),m.length>0&&(m+=`
`)):(p=[Wf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Js).join(`
`),m=[Wf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+d:"",e.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==lr?"#define TONE_MAPPING":"",e.toneMapping!==lr?te.tonemapping_pars_fragment:"",e.toneMapping!==lr?C2("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",te.colorspace_pars_fragment,w2("linearToOutputTexel",e.outputColorSpace),L2(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Js).join(`
`)),o=Dc(o),o=Hf(o,e),o=Vf(o,e),a=Dc(a),a=Hf(a,e),a=Vf(a,e),o=Gf(o),a=Gf(a),e.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,p=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",e.glslVersion===Xu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Xu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const y=S+p+o,x=S+m+a,E=zf(r,r.VERTEX_SHADER,y),w=zf(r,r.FRAGMENT_SHADER,x);r.attachShader(_,E),r.attachShader(_,w),e.index0AttributeName!==void 0?r.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&r.bindAttribLocation(_,0,"position"),r.linkProgram(_);function T(L){if(n.debug.checkShaderErrors){const P=r.getProgramInfoLog(_)||"",C=r.getShaderInfoLog(E)||"",U=r.getShaderInfoLog(w)||"",I=P.trim(),D=C.trim(),X=U.trim();let G=!0,nt=!0;if(r.getProgramParameter(_,r.LINK_STATUS)===!1)if(G=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,_,E,w);else{const k=kf(r,E,"vertex"),et=kf(r,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(_,r.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+I+`
`+k+`
`+et)}else I!==""?console.warn("THREE.WebGLProgram: Program Info Log:",I):(D===""||X==="")&&(nt=!1);nt&&(L.diagnostics={runnable:G,programLog:I,vertexShader:{log:D,prefix:p},fragmentShader:{log:X,prefix:m}})}r.deleteShader(E),r.deleteShader(w),A=new xa(r,_),v=I2(r,_)}let A;this.getUniforms=function(){return A===void 0&&T(this),A};let v;this.getAttributes=function(){return v===void 0&&T(this),v};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=r.getProgramParameter(_,E2)),M},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=T2++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=E,this.fragmentShader=w,this}let X2=0;class $2{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,r=this._getShaderStage(e),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new q2(t),e.set(t,i)),i}}class q2{constructor(t){this.id=X2++,this.code=t,this.usedTimes=0}}function Y2(n,t,e,i,r,s,o){const a=new ou,c=new $2,l=new Set,d=[],h=r.logarithmicDepthBuffer,f=r.vertexTextures;let u=r.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(v){return l.add(v),v===0?"uv":`uv${v}`}function p(v,M,L,P,C){const U=P.fog,I=C.geometry,D=v.isMeshStandardMaterial?P.environment:null,X=(v.isMeshStandardMaterial?e:t).get(v.envMap||D),G=X&&X.mapping===Oa?X.image.height:null,nt=g[v.type];v.precision!==null&&(u=r.getMaxPrecision(v.precision),u!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",u,"instead."));const k=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,et=k!==void 0?k.length:0;let ft=0;I.morphAttributes.position!==void 0&&(ft=1),I.morphAttributes.normal!==void 0&&(ft=2),I.morphAttributes.color!==void 0&&(ft=3);let z,rt,J,V;if(nt){const zt=Mi[nt];z=zt.vertexShader,rt=zt.fragmentShader}else z=v.vertexShader,rt=v.fragmentShader,c.update(v),J=c.getVertexShaderID(v),V=c.getFragmentShaderID(v);const Q=n.getRenderTarget(),dt=n.state.buffers.depth.getReversed(),gt=C.isInstancedMesh===!0,Mt=C.isBatchedMesh===!0,Rt=!!v.map,Ut=!!v.matcap,B=!!X,$t=!!v.aoMap,Bt=!!v.lightMap,Ot=!!v.bumpMap,Lt=!!v.normalMap,ge=!!v.displacementMap,Dt=!!v.emissiveMap,$=!!v.metalnessMap,K=!!v.roughnessMap,q=v.anisotropy>0,R=v.clearcoat>0,b=v.dispersion>0,O=v.iridescence>0,W=v.sheen>0,Z=v.transmission>0,H=q&&!!v.anisotropyMap,tt=R&&!!v.clearcoatMap,j=R&&!!v.clearcoatNormalMap,vt=R&&!!v.clearcoatRoughnessMap,bt=O&&!!v.iridescenceMap,ut=O&&!!v.iridescenceThicknessMap,st=W&&!!v.sheenColorMap,Y=W&&!!v.sheenRoughnessMap,lt=!!v.specularMap,ht=!!v.specularColorMap,Tt=!!v.specularIntensityMap,F=Z&&!!v.transmissionMap,at=Z&&!!v.thicknessMap,xt=!!v.gradientMap,St=!!v.alphaMap,yt=v.alphaTest>0,pt=!!v.alphaHash,At=!!v.extensions;let Pt=lr;v.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(Pt=n.toneMapping);const Yt={shaderID:nt,shaderType:v.type,shaderName:v.name,vertexShader:z,fragmentShader:rt,defines:v.defines,customVertexShaderID:J,customFragmentShaderID:V,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:u,batching:Mt,batchingColor:Mt&&C._colorsTexture!==null,instancing:gt,instancingColor:gt&&C.instanceColor!==null,instancingMorph:gt&&C.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Q===null?n.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:Ss,alphaToCoverage:!!v.alphaToCoverage,map:Rt,matcap:Ut,envMap:B,envMapMode:B&&X.mapping,envMapCubeUVHeight:G,aoMap:$t,lightMap:Bt,bumpMap:Ot,normalMap:Lt,displacementMap:f&&ge,emissiveMap:Dt,normalMapObjectSpace:Lt&&v.normalMapType===Tp,normalMapTangentSpace:Lt&&v.normalMapType===za,metalnessMap:$,roughnessMap:K,anisotropy:q,anisotropyMap:H,clearcoat:R,clearcoatMap:tt,clearcoatNormalMap:j,clearcoatRoughnessMap:vt,dispersion:b,iridescence:O,iridescenceMap:bt,iridescenceThicknessMap:ut,sheen:W,sheenColorMap:st,sheenRoughnessMap:Y,specularMap:lt,specularColorMap:ht,specularIntensityMap:Tt,transmission:Z,transmissionMap:F,thicknessMap:at,gradientMap:xt,opaque:v.transparent===!1&&v.blending===ms&&v.alphaToCoverage===!1,alphaMap:St,alphaTest:yt,alphaHash:pt,combine:v.combine,mapUv:Rt&&_(v.map.channel),aoMapUv:$t&&_(v.aoMap.channel),lightMapUv:Bt&&_(v.lightMap.channel),bumpMapUv:Ot&&_(v.bumpMap.channel),normalMapUv:Lt&&_(v.normalMap.channel),displacementMapUv:ge&&_(v.displacementMap.channel),emissiveMapUv:Dt&&_(v.emissiveMap.channel),metalnessMapUv:$&&_(v.metalnessMap.channel),roughnessMapUv:K&&_(v.roughnessMap.channel),anisotropyMapUv:H&&_(v.anisotropyMap.channel),clearcoatMapUv:tt&&_(v.clearcoatMap.channel),clearcoatNormalMapUv:j&&_(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:vt&&_(v.clearcoatRoughnessMap.channel),iridescenceMapUv:bt&&_(v.iridescenceMap.channel),iridescenceThicknessMapUv:ut&&_(v.iridescenceThicknessMap.channel),sheenColorMapUv:st&&_(v.sheenColorMap.channel),sheenRoughnessMapUv:Y&&_(v.sheenRoughnessMap.channel),specularMapUv:lt&&_(v.specularMap.channel),specularColorMapUv:ht&&_(v.specularColorMap.channel),specularIntensityMapUv:Tt&&_(v.specularIntensityMap.channel),transmissionMapUv:F&&_(v.transmissionMap.channel),thicknessMapUv:at&&_(v.thicknessMap.channel),alphaMapUv:St&&_(v.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(Lt||q),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!I.attributes.uv&&(Rt||St),fog:!!U,useFog:v.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:v.flatShading===!0&&v.wireframe===!1,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:dt,skinning:C.isSkinnedMesh===!0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:et,morphTextureStride:ft,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:Pt,decodeVideoTexture:Rt&&v.map.isVideoTexture===!0&&pe.getTransfer(v.map.colorSpace)===ye,decodeVideoTextureEmissive:Dt&&v.emissiveMap.isVideoTexture===!0&&pe.getTransfer(v.emissiveMap.colorSpace)===ye,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===je,flipSided:v.side===Sn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:At&&v.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(At&&v.extensions.multiDraw===!0||Mt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Yt.vertexUv1s=l.has(1),Yt.vertexUv2s=l.has(2),Yt.vertexUv3s=l.has(3),l.clear(),Yt}function m(v){const M=[];if(v.shaderID?M.push(v.shaderID):(M.push(v.customVertexShaderID),M.push(v.customFragmentShaderID)),v.defines!==void 0)for(const L in v.defines)M.push(L),M.push(v.defines[L]);return v.isRawShaderMaterial===!1&&(S(M,v),y(M,v),M.push(n.outputColorSpace)),M.push(v.customProgramCacheKey),M.join()}function S(v,M){v.push(M.precision),v.push(M.outputColorSpace),v.push(M.envMapMode),v.push(M.envMapCubeUVHeight),v.push(M.mapUv),v.push(M.alphaMapUv),v.push(M.lightMapUv),v.push(M.aoMapUv),v.push(M.bumpMapUv),v.push(M.normalMapUv),v.push(M.displacementMapUv),v.push(M.emissiveMapUv),v.push(M.metalnessMapUv),v.push(M.roughnessMapUv),v.push(M.anisotropyMapUv),v.push(M.clearcoatMapUv),v.push(M.clearcoatNormalMapUv),v.push(M.clearcoatRoughnessMapUv),v.push(M.iridescenceMapUv),v.push(M.iridescenceThicknessMapUv),v.push(M.sheenColorMapUv),v.push(M.sheenRoughnessMapUv),v.push(M.specularMapUv),v.push(M.specularColorMapUv),v.push(M.specularIntensityMapUv),v.push(M.transmissionMapUv),v.push(M.thicknessMapUv),v.push(M.combine),v.push(M.fogExp2),v.push(M.sizeAttenuation),v.push(M.morphTargetsCount),v.push(M.morphAttributeCount),v.push(M.numDirLights),v.push(M.numPointLights),v.push(M.numSpotLights),v.push(M.numSpotLightMaps),v.push(M.numHemiLights),v.push(M.numRectAreaLights),v.push(M.numDirLightShadows),v.push(M.numPointLightShadows),v.push(M.numSpotLightShadows),v.push(M.numSpotLightShadowsWithMaps),v.push(M.numLightProbes),v.push(M.shadowMapType),v.push(M.toneMapping),v.push(M.numClippingPlanes),v.push(M.numClipIntersection),v.push(M.depthPacking)}function y(v,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),v.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),v.push(a.mask)}function x(v){const M=g[v.type];let L;if(M){const P=Mi[M];L=g0.clone(P.uniforms)}else L=v.uniforms;return L}function E(v,M){let L;for(let P=0,C=d.length;P<C;P++){const U=d[P];if(U.cacheKey===M){L=U,++L.usedTimes;break}}return L===void 0&&(L=new W2(n,M,v,s),d.push(L)),L}function w(v){if(--v.usedTimes===0){const M=d.indexOf(v);d[M]=d[d.length-1],d.pop(),v.destroy()}}function T(v){c.remove(v)}function A(){c.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:x,acquireProgram:E,releaseProgram:w,releaseShaderCache:T,programs:d,dispose:A}}function j2(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,c){n.get(o)[a]=c}function s(){n=new WeakMap}return{has:t,get:e,remove:i,update:r,dispose:s}}function Z2(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Xf(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function $f(){const n=[];let t=0;const e=[],i=[],r=[];function s(){t=0,e.length=0,i.length=0,r.length=0}function o(h,f,u,g,_,p){let m=n[t];return m===void 0?(m={id:h.id,object:h,geometry:f,material:u,groupOrder:g,renderOrder:h.renderOrder,z:_,group:p},n[t]=m):(m.id=h.id,m.object=h,m.geometry=f,m.material=u,m.groupOrder=g,m.renderOrder=h.renderOrder,m.z=_,m.group=p),t++,m}function a(h,f,u,g,_,p){const m=o(h,f,u,g,_,p);u.transmission>0?i.push(m):u.transparent===!0?r.push(m):e.push(m)}function c(h,f,u,g,_,p){const m=o(h,f,u,g,_,p);u.transmission>0?i.unshift(m):u.transparent===!0?r.unshift(m):e.unshift(m)}function l(h,f){e.length>1&&e.sort(h||Z2),i.length>1&&i.sort(f||Xf),r.length>1&&r.sort(f||Xf)}function d(){for(let h=t,f=n.length;h<f;h++){const u=n[h];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:i,transparent:r,init:s,push:a,unshift:c,finish:d,sort:l}}function K2(){let n=new WeakMap;function t(i,r){const s=n.get(i);let o;return s===void 0?(o=new $f,n.set(i,[o])):r>=s.length?(o=new $f,s.push(o)):o=s[r],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function J2(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new it,color:new Ft};break;case"SpotLight":e={position:new it,direction:new it,color:new Ft,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new it,color:new Ft,distance:0,decay:0};break;case"HemisphereLight":e={direction:new it,skyColor:new Ft,groundColor:new Ft};break;case"RectAreaLight":e={color:new Ft,position:new it,halfWidth:new it,halfHeight:new it};break}return n[t.id]=e,e}}}function Q2(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Zt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Zt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Zt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let t_=0;function e_(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function n_(n){const t=new J2,e=Q2(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new it);const r=new it,s=new Se,o=new Se;function a(l){let d=0,h=0,f=0;for(let v=0;v<9;v++)i.probe[v].set(0,0,0);let u=0,g=0,_=0,p=0,m=0,S=0,y=0,x=0,E=0,w=0,T=0;l.sort(e_);for(let v=0,M=l.length;v<M;v++){const L=l[v],P=L.color,C=L.intensity,U=L.distance,I=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)d+=P.r*C,h+=P.g*C,f+=P.b*C;else if(L.isLightProbe){for(let D=0;D<9;D++)i.probe[D].addScaledVector(L.sh.coefficients[D],C);T++}else if(L.isDirectionalLight){const D=t.get(L);if(D.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const X=L.shadow,G=e.get(L);G.shadowIntensity=X.intensity,G.shadowBias=X.bias,G.shadowNormalBias=X.normalBias,G.shadowRadius=X.radius,G.shadowMapSize=X.mapSize,i.directionalShadow[u]=G,i.directionalShadowMap[u]=I,i.directionalShadowMatrix[u]=L.shadow.matrix,S++}i.directional[u]=D,u++}else if(L.isSpotLight){const D=t.get(L);D.position.setFromMatrixPosition(L.matrixWorld),D.color.copy(P).multiplyScalar(C),D.distance=U,D.coneCos=Math.cos(L.angle),D.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),D.decay=L.decay,i.spot[_]=D;const X=L.shadow;if(L.map&&(i.spotLightMap[E]=L.map,E++,X.updateMatrices(L),L.castShadow&&w++),i.spotLightMatrix[_]=X.matrix,L.castShadow){const G=e.get(L);G.shadowIntensity=X.intensity,G.shadowBias=X.bias,G.shadowNormalBias=X.normalBias,G.shadowRadius=X.radius,G.shadowMapSize=X.mapSize,i.spotShadow[_]=G,i.spotShadowMap[_]=I,x++}_++}else if(L.isRectAreaLight){const D=t.get(L);D.color.copy(P).multiplyScalar(C),D.halfWidth.set(L.width*.5,0,0),D.halfHeight.set(0,L.height*.5,0),i.rectArea[p]=D,p++}else if(L.isPointLight){const D=t.get(L);if(D.color.copy(L.color).multiplyScalar(L.intensity),D.distance=L.distance,D.decay=L.decay,L.castShadow){const X=L.shadow,G=e.get(L);G.shadowIntensity=X.intensity,G.shadowBias=X.bias,G.shadowNormalBias=X.normalBias,G.shadowRadius=X.radius,G.shadowMapSize=X.mapSize,G.shadowCameraNear=X.camera.near,G.shadowCameraFar=X.camera.far,i.pointShadow[g]=G,i.pointShadowMap[g]=I,i.pointShadowMatrix[g]=L.shadow.matrix,y++}i.point[g]=D,g++}else if(L.isHemisphereLight){const D=t.get(L);D.skyColor.copy(L.color).multiplyScalar(C),D.groundColor.copy(L.groundColor).multiplyScalar(C),i.hemi[m]=D,m++}}p>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=wt.LTC_FLOAT_1,i.rectAreaLTC2=wt.LTC_FLOAT_2):(i.rectAreaLTC1=wt.LTC_HALF_1,i.rectAreaLTC2=wt.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=h,i.ambient[2]=f;const A=i.hash;(A.directionalLength!==u||A.pointLength!==g||A.spotLength!==_||A.rectAreaLength!==p||A.hemiLength!==m||A.numDirectionalShadows!==S||A.numPointShadows!==y||A.numSpotShadows!==x||A.numSpotMaps!==E||A.numLightProbes!==T)&&(i.directional.length=u,i.spot.length=_,i.rectArea.length=p,i.point.length=g,i.hemi.length=m,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=S,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=x+E-w,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=T,A.directionalLength=u,A.pointLength=g,A.spotLength=_,A.rectAreaLength=p,A.hemiLength=m,A.numDirectionalShadows=S,A.numPointShadows=y,A.numSpotShadows=x,A.numSpotMaps=E,A.numLightProbes=T,i.version=t_++)}function c(l,d){let h=0,f=0,u=0,g=0,_=0;const p=d.matrixWorldInverse;for(let m=0,S=l.length;m<S;m++){const y=l[m];if(y.isDirectionalLight){const x=i.directional[h];x.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(p),h++}else if(y.isSpotLight){const x=i.spot[u];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(p),x.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(p),u++}else if(y.isRectAreaLight){const x=i.rectArea[g];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(p),o.identity(),s.copy(y.matrixWorld),s.premultiply(p),o.extractRotation(s),x.halfWidth.set(y.width*.5,0,0),x.halfHeight.set(0,y.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){const x=i.point[f];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(p),f++}else if(y.isHemisphereLight){const x=i.hemi[_];x.direction.setFromMatrixPosition(y.matrixWorld),x.direction.transformDirection(p),_++}}}return{setup:a,setupView:c,state:i}}function qf(n){const t=new n_(n),e=[],i=[];function r(d){l.camera=d,e.length=0,i.length=0}function s(d){e.push(d)}function o(d){i.push(d)}function a(){t.setup(e)}function c(d){t.setupView(e,d)}const l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function i_(n){let t=new WeakMap;function e(r,s=0){const o=t.get(r);let a;return o===void 0?(a=new qf(n),t.set(r,[a])):s>=o.length?(a=new qf(n),o.push(a)):a=o[s],a}function i(){t=new WeakMap}return{get:e,dispose:i}}const r_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,s_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function o_(n,t,e){let i=new cu;const r=new Zt,s=new Zt,o=new ke,a=new Xd({depthPacking:Dd}),c=new L0,l={},d=e.maxTextureSize,h={[Vi]:Sn,[Sn]:Vi,[je]:je},f=new kn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Zt},radius:{value:4}},vertexShader:r_,fragmentShader:s_}),u=f.clone();u.defines.HORIZONTAL_PASS=1;const g=new Re;g.setAttribute("position",new en(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new He(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=bd;let m=this.type;this.render=function(w,T,A){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||w.length===0)return;const v=n.getRenderTarget(),M=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),P=n.state;P.setBlending(ar),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);const C=m!==zi&&this.type===zi,U=m===zi&&this.type!==zi;for(let I=0,D=w.length;I<D;I++){const X=w[I],G=X.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",X,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;r.copy(G.mapSize);const nt=G.getFrameExtents();if(r.multiply(nt),s.copy(G.mapSize),(r.x>d||r.y>d)&&(r.x>d&&(s.x=Math.floor(d/nt.x),r.x=s.x*nt.x,G.mapSize.x=s.x),r.y>d&&(s.y=Math.floor(d/nt.y),r.y=s.y*nt.y,G.mapSize.y=s.y)),G.map===null||C===!0||U===!0){const et=this.type!==zi?{minFilter:zn,magFilter:zn}:{};G.map!==null&&G.map.dispose(),G.map=new Gi(r.x,r.y,et),G.map.texture.name=X.name+".shadowMap",G.camera.updateProjectionMatrix()}n.setRenderTarget(G.map),n.clear();const k=G.getViewportCount();for(let et=0;et<k;et++){const ft=G.getViewport(et);o.set(s.x*ft.x,s.y*ft.y,s.x*ft.z,s.y*ft.w),P.viewport(o),G.updateMatrices(X,et),i=G.getFrustum(),x(T,A,G.camera,X,this.type)}G.isPointLightShadow!==!0&&this.type===zi&&S(G,A),G.needsUpdate=!1}m=this.type,p.needsUpdate=!1,n.setRenderTarget(v,M,L)};function S(w,T){const A=t.update(_);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,u.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,u.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Gi(r.x,r.y)),f.uniforms.shadow_pass.value=w.map.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(T,null,A,f,_,null),u.uniforms.shadow_pass.value=w.mapPass.texture,u.uniforms.resolution.value=w.mapSize,u.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(T,null,A,u,_,null)}function y(w,T,A,v){let M=null;const L=A.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(L!==void 0)M=L;else if(M=A.isPointLight===!0?c:a,n.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){const P=M.uuid,C=T.uuid;let U=l[P];U===void 0&&(U={},l[P]=U);let I=U[C];I===void 0&&(I=M.clone(),U[C]=I,T.addEventListener("dispose",E)),M=I}if(M.visible=T.visible,M.wireframe=T.wireframe,v===zi?M.side=T.shadowSide!==null?T.shadowSide:T.side:M.side=T.shadowSide!==null?T.shadowSide:h[T.side],M.alphaMap=T.alphaMap,M.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,M.map=T.map,M.clipShadows=T.clipShadows,M.clippingPlanes=T.clippingPlanes,M.clipIntersection=T.clipIntersection,M.displacementMap=T.displacementMap,M.displacementScale=T.displacementScale,M.displacementBias=T.displacementBias,M.wireframeLinewidth=T.wireframeLinewidth,M.linewidth=T.linewidth,A.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const P=n.properties.get(M);P.light=A}return M}function x(w,T,A,v,M){if(w.visible===!1)return;if(w.layers.test(T.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&M===zi)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,w.matrixWorld);const C=t.update(w),U=w.material;if(Array.isArray(U)){const I=C.groups;for(let D=0,X=I.length;D<X;D++){const G=I[D],nt=U[G.materialIndex];if(nt&&nt.visible){const k=y(w,nt,v,M);w.onBeforeShadow(n,w,T,A,C,k,G),n.renderBufferDirect(A,null,C,k,w,G),w.onAfterShadow(n,w,T,A,C,k,G)}}}else if(U.visible){const I=y(w,U,v,M);w.onBeforeShadow(n,w,T,A,C,I,null),n.renderBufferDirect(A,null,C,I,w,null),w.onAfterShadow(n,w,T,A,C,I,null)}}const P=w.children;for(let C=0,U=P.length;C<U;C++)x(P[C],T,A,v,M)}function E(w){w.target.removeEventListener("dispose",E);for(const A in l){const v=l[A],M=w.target.uuid;M in v&&(v[M].dispose(),delete v[M])}}}const a_={[Vl]:Gl,[Wl]:ql,[Xl]:Yl,[Ms]:$l,[Gl]:Vl,[ql]:Wl,[Yl]:Xl,[$l]:Ms};function l_(n,t){function e(){let F=!1;const at=new ke;let xt=null;const St=new ke(0,0,0,0);return{setMask:function(yt){xt!==yt&&!F&&(n.colorMask(yt,yt,yt,yt),xt=yt)},setLocked:function(yt){F=yt},setClear:function(yt,pt,At,Pt,Yt){Yt===!0&&(yt*=Pt,pt*=Pt,At*=Pt),at.set(yt,pt,At,Pt),St.equals(at)===!1&&(n.clearColor(yt,pt,At,Pt),St.copy(at))},reset:function(){F=!1,xt=null,St.set(-1,0,0,0)}}}function i(){let F=!1,at=!1,xt=null,St=null,yt=null;return{setReversed:function(pt){if(at!==pt){const At=t.get("EXT_clip_control");pt?At.clipControlEXT(At.LOWER_LEFT_EXT,At.ZERO_TO_ONE_EXT):At.clipControlEXT(At.LOWER_LEFT_EXT,At.NEGATIVE_ONE_TO_ONE_EXT),at=pt;const Pt=yt;yt=null,this.setClear(Pt)}},getReversed:function(){return at},setTest:function(pt){pt?Q(n.DEPTH_TEST):dt(n.DEPTH_TEST)},setMask:function(pt){xt!==pt&&!F&&(n.depthMask(pt),xt=pt)},setFunc:function(pt){if(at&&(pt=a_[pt]),St!==pt){switch(pt){case Vl:n.depthFunc(n.NEVER);break;case Gl:n.depthFunc(n.ALWAYS);break;case Wl:n.depthFunc(n.LESS);break;case Ms:n.depthFunc(n.LEQUAL);break;case Xl:n.depthFunc(n.EQUAL);break;case $l:n.depthFunc(n.GEQUAL);break;case ql:n.depthFunc(n.GREATER);break;case Yl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}St=pt}},setLocked:function(pt){F=pt},setClear:function(pt){yt!==pt&&(at&&(pt=1-pt),n.clearDepth(pt),yt=pt)},reset:function(){F=!1,xt=null,St=null,yt=null,at=!1}}}function r(){let F=!1,at=null,xt=null,St=null,yt=null,pt=null,At=null,Pt=null,Yt=null;return{setTest:function(zt){F||(zt?Q(n.STENCIL_TEST):dt(n.STENCIL_TEST))},setMask:function(zt){at!==zt&&!F&&(n.stencilMask(zt),at=zt)},setFunc:function(zt,Ce,Vt){(xt!==zt||St!==Ce||yt!==Vt)&&(n.stencilFunc(zt,Ce,Vt),xt=zt,St=Ce,yt=Vt)},setOp:function(zt,Ce,Vt){(pt!==zt||At!==Ce||Pt!==Vt)&&(n.stencilOp(zt,Ce,Vt),pt=zt,At=Ce,Pt=Vt)},setLocked:function(zt){F=zt},setClear:function(zt){Yt!==zt&&(n.clearStencil(zt),Yt=zt)},reset:function(){F=!1,at=null,xt=null,St=null,yt=null,pt=null,At=null,Pt=null,Yt=null}}}const s=new e,o=new i,a=new r,c=new WeakMap,l=new WeakMap;let d={},h={},f=new WeakMap,u=[],g=null,_=!1,p=null,m=null,S=null,y=null,x=null,E=null,w=null,T=new Ft(0,0,0),A=0,v=!1,M=null,L=null,P=null,C=null,U=null;const I=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let D=!1,X=0;const G=n.getParameter(n.VERSION);G.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(G)[1]),D=X>=1):G.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),D=X>=2);let nt=null,k={};const et=n.getParameter(n.SCISSOR_BOX),ft=n.getParameter(n.VIEWPORT),z=new ke().fromArray(et),rt=new ke().fromArray(ft);function J(F,at,xt,St){const yt=new Uint8Array(4),pt=n.createTexture();n.bindTexture(F,pt),n.texParameteri(F,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(F,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let At=0;At<xt;At++)F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY?n.texImage3D(at,0,n.RGBA,1,1,St,0,n.RGBA,n.UNSIGNED_BYTE,yt):n.texImage2D(at+At,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,yt);return pt}const V={};V[n.TEXTURE_2D]=J(n.TEXTURE_2D,n.TEXTURE_2D,1),V[n.TEXTURE_CUBE_MAP]=J(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),V[n.TEXTURE_2D_ARRAY]=J(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),V[n.TEXTURE_3D]=J(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Q(n.DEPTH_TEST),o.setFunc(Ms),Ot(!1),Lt(Hu),Q(n.CULL_FACE),$t(ar);function Q(F){d[F]!==!0&&(n.enable(F),d[F]=!0)}function dt(F){d[F]!==!1&&(n.disable(F),d[F]=!1)}function gt(F,at){return h[F]!==at?(n.bindFramebuffer(F,at),h[F]=at,F===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=at),F===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=at),!0):!1}function Mt(F,at){let xt=u,St=!1;if(F){xt=f.get(at),xt===void 0&&(xt=[],f.set(at,xt));const yt=F.textures;if(xt.length!==yt.length||xt[0]!==n.COLOR_ATTACHMENT0){for(let pt=0,At=yt.length;pt<At;pt++)xt[pt]=n.COLOR_ATTACHMENT0+pt;xt.length=yt.length,St=!0}}else xt[0]!==n.BACK&&(xt[0]=n.BACK,St=!0);St&&n.drawBuffers(xt)}function Rt(F){return g!==F?(n.useProgram(F),g=F,!0):!1}const Ut={[Pr]:n.FUNC_ADD,[Zh]:n.FUNC_SUBTRACT,[Kh]:n.FUNC_REVERSE_SUBTRACT};Ut[Jh]=n.MIN,Ut[Qh]=n.MAX;const B={[tp]:n.ZERO,[ep]:n.ONE,[np]:n.SRC_COLOR,[kl]:n.SRC_ALPHA,[lp]:n.SRC_ALPHA_SATURATE,[op]:n.DST_COLOR,[rp]:n.DST_ALPHA,[ip]:n.ONE_MINUS_SRC_COLOR,[Hl]:n.ONE_MINUS_SRC_ALPHA,[ap]:n.ONE_MINUS_DST_COLOR,[sp]:n.ONE_MINUS_DST_ALPHA,[cp]:n.CONSTANT_COLOR,[up]:n.ONE_MINUS_CONSTANT_COLOR,[fp]:n.CONSTANT_ALPHA,[dp]:n.ONE_MINUS_CONSTANT_ALPHA};function $t(F,at,xt,St,yt,pt,At,Pt,Yt,zt){if(F===ar){_===!0&&(dt(n.BLEND),_=!1);return}if(_===!1&&(Q(n.BLEND),_=!0),F!==jh){if(F!==p||zt!==v){if((m!==Pr||x!==Pr)&&(n.blendEquation(n.FUNC_ADD),m=Pr,x=Pr),zt)switch(F){case ms:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ba:n.blendFunc(n.ONE,n.ONE);break;case Vu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Gu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case ms:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ba:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Vu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Gu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}S=null,y=null,E=null,w=null,T.set(0,0,0),A=0,p=F,v=zt}return}yt=yt||at,pt=pt||xt,At=At||St,(at!==m||yt!==x)&&(n.blendEquationSeparate(Ut[at],Ut[yt]),m=at,x=yt),(xt!==S||St!==y||pt!==E||At!==w)&&(n.blendFuncSeparate(B[xt],B[St],B[pt],B[At]),S=xt,y=St,E=pt,w=At),(Pt.equals(T)===!1||Yt!==A)&&(n.blendColor(Pt.r,Pt.g,Pt.b,Yt),T.copy(Pt),A=Yt),p=F,v=!1}function Bt(F,at){F.side===je?dt(n.CULL_FACE):Q(n.CULL_FACE);let xt=F.side===Sn;at&&(xt=!xt),Ot(xt),F.blending===ms&&F.transparent===!1?$t(ar):$t(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),s.setMask(F.colorWrite);const St=F.stencilWrite;a.setTest(St),St&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Dt(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?Q(n.SAMPLE_ALPHA_TO_COVERAGE):dt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ot(F){M!==F&&(F?n.frontFace(n.CW):n.frontFace(n.CCW),M=F)}function Lt(F){F!==qh?(Q(n.CULL_FACE),F!==L&&(F===Hu?n.cullFace(n.BACK):F===Yh?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):dt(n.CULL_FACE),L=F}function ge(F){F!==P&&(D&&n.lineWidth(F),P=F)}function Dt(F,at,xt){F?(Q(n.POLYGON_OFFSET_FILL),(C!==at||U!==xt)&&(n.polygonOffset(at,xt),C=at,U=xt)):dt(n.POLYGON_OFFSET_FILL)}function $(F){F?Q(n.SCISSOR_TEST):dt(n.SCISSOR_TEST)}function K(F){F===void 0&&(F=n.TEXTURE0+I-1),nt!==F&&(n.activeTexture(F),nt=F)}function q(F,at,xt){xt===void 0&&(nt===null?xt=n.TEXTURE0+I-1:xt=nt);let St=k[xt];St===void 0&&(St={type:void 0,texture:void 0},k[xt]=St),(St.type!==F||St.texture!==at)&&(nt!==xt&&(n.activeTexture(xt),nt=xt),n.bindTexture(F,at||V[F]),St.type=F,St.texture=at)}function R(){const F=k[nt];F!==void 0&&F.type!==void 0&&(n.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function b(){try{n.compressedTexImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function O(){try{n.compressedTexImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function W(){try{n.texSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Z(){try{n.texSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function H(){try{n.compressedTexSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function tt(){try{n.compressedTexSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function j(){try{n.texStorage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function vt(){try{n.texStorage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function bt(){try{n.texImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ut(){try{n.texImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function st(F){z.equals(F)===!1&&(n.scissor(F.x,F.y,F.z,F.w),z.copy(F))}function Y(F){rt.equals(F)===!1&&(n.viewport(F.x,F.y,F.z,F.w),rt.copy(F))}function lt(F,at){let xt=l.get(at);xt===void 0&&(xt=new WeakMap,l.set(at,xt));let St=xt.get(F);St===void 0&&(St=n.getUniformBlockIndex(at,F.name),xt.set(F,St))}function ht(F,at){const St=l.get(at).get(F);c.get(at)!==St&&(n.uniformBlockBinding(at,St,F.__bindingPointIndex),c.set(at,St))}function Tt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),d={},nt=null,k={},h={},f=new WeakMap,u=[],g=null,_=!1,p=null,m=null,S=null,y=null,x=null,E=null,w=null,T=new Ft(0,0,0),A=0,v=!1,M=null,L=null,P=null,C=null,U=null,z.set(0,0,n.canvas.width,n.canvas.height),rt.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:Q,disable:dt,bindFramebuffer:gt,drawBuffers:Mt,useProgram:Rt,setBlending:$t,setMaterial:Bt,setFlipSided:Ot,setCullFace:Lt,setLineWidth:ge,setPolygonOffset:Dt,setScissorTest:$,activeTexture:K,bindTexture:q,unbindTexture:R,compressedTexImage2D:b,compressedTexImage3D:O,texImage2D:bt,texImage3D:ut,updateUBOMapping:lt,uniformBlockBinding:ht,texStorage2D:j,texStorage3D:vt,texSubImage2D:W,texSubImage3D:Z,compressedTexSubImage2D:H,compressedTexSubImage3D:tt,scissor:st,viewport:Y,reset:Tt}}function c_(n,t,e,i,r,s,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Zt,d=new WeakMap;let h;const f=new WeakMap;let u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,b){return u?new OffscreenCanvas(R,b):Ta("canvas")}function _(R,b,O){let W=1;const Z=q(R);if((Z.width>O||Z.height>O)&&(W=O/Math.max(Z.width,Z.height)),W<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const H=Math.floor(W*Z.width),tt=Math.floor(W*Z.height);h===void 0&&(h=g(H,tt));const j=b?g(H,tt):h;return j.width=H,j.height=tt,j.getContext("2d").drawImage(R,0,0,H,tt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+H+"x"+tt+")."),j}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),R;return R}function p(R){return R.generateMipmaps}function m(R){n.generateMipmap(R)}function S(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(R,b,O,W,Z=!1){if(R!==null){if(n[R]!==void 0)return n[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let H=b;if(b===n.RED&&(O===n.FLOAT&&(H=n.R32F),O===n.HALF_FLOAT&&(H=n.R16F),O===n.UNSIGNED_BYTE&&(H=n.R8)),b===n.RED_INTEGER&&(O===n.UNSIGNED_BYTE&&(H=n.R8UI),O===n.UNSIGNED_SHORT&&(H=n.R16UI),O===n.UNSIGNED_INT&&(H=n.R32UI),O===n.BYTE&&(H=n.R8I),O===n.SHORT&&(H=n.R16I),O===n.INT&&(H=n.R32I)),b===n.RG&&(O===n.FLOAT&&(H=n.RG32F),O===n.HALF_FLOAT&&(H=n.RG16F),O===n.UNSIGNED_BYTE&&(H=n.RG8)),b===n.RG_INTEGER&&(O===n.UNSIGNED_BYTE&&(H=n.RG8UI),O===n.UNSIGNED_SHORT&&(H=n.RG16UI),O===n.UNSIGNED_INT&&(H=n.RG32UI),O===n.BYTE&&(H=n.RG8I),O===n.SHORT&&(H=n.RG16I),O===n.INT&&(H=n.RG32I)),b===n.RGB_INTEGER&&(O===n.UNSIGNED_BYTE&&(H=n.RGB8UI),O===n.UNSIGNED_SHORT&&(H=n.RGB16UI),O===n.UNSIGNED_INT&&(H=n.RGB32UI),O===n.BYTE&&(H=n.RGB8I),O===n.SHORT&&(H=n.RGB16I),O===n.INT&&(H=n.RGB32I)),b===n.RGBA_INTEGER&&(O===n.UNSIGNED_BYTE&&(H=n.RGBA8UI),O===n.UNSIGNED_SHORT&&(H=n.RGBA16UI),O===n.UNSIGNED_INT&&(H=n.RGBA32UI),O===n.BYTE&&(H=n.RGBA8I),O===n.SHORT&&(H=n.RGBA16I),O===n.INT&&(H=n.RGBA32I)),b===n.RGB&&(O===n.UNSIGNED_INT_5_9_9_9_REV&&(H=n.RGB9_E5),O===n.UNSIGNED_INT_10F_11F_11F_REV&&(H=n.R11F_G11F_B10F)),b===n.RGBA){const tt=Z?Sa:pe.getTransfer(W);O===n.FLOAT&&(H=n.RGBA32F),O===n.HALF_FLOAT&&(H=n.RGBA16F),O===n.UNSIGNED_BYTE&&(H=tt===ye?n.SRGB8_ALPHA8:n.RGBA8),O===n.UNSIGNED_SHORT_4_4_4_4&&(H=n.RGBA4),O===n.UNSIGNED_SHORT_5_5_5_1&&(H=n.RGB5_A1)}return(H===n.R16F||H===n.R32F||H===n.RG16F||H===n.RG32F||H===n.RGBA16F||H===n.RGBA32F)&&t.get("EXT_color_buffer_float"),H}function x(R,b){let O;return R?b===null||b===fr||b===ho?O=n.DEPTH24_STENCIL8:b===bi?O=n.DEPTH32F_STENCIL8:b===fo&&(O=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===fr||b===ho?O=n.DEPTH_COMPONENT24:b===bi?O=n.DEPTH_COMPONENT32F:b===fo&&(O=n.DEPTH_COMPONENT16),O}function E(R,b){return p(R)===!0||R.isFramebufferTexture&&R.minFilter!==zn&&R.minFilter!==yn?Math.log2(Math.max(b.width,b.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?b.mipmaps.length:1}function w(R){const b=R.target;b.removeEventListener("dispose",w),A(b),b.isVideoTexture&&d.delete(b)}function T(R){const b=R.target;b.removeEventListener("dispose",T),M(b)}function A(R){const b=i.get(R);if(b.__webglInit===void 0)return;const O=R.source,W=f.get(O);if(W){const Z=W[b.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&v(R),Object.keys(W).length===0&&f.delete(O)}i.remove(R)}function v(R){const b=i.get(R);n.deleteTexture(b.__webglTexture);const O=R.source,W=f.get(O);delete W[b.__cacheKey],o.memory.textures--}function M(R){const b=i.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),i.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let W=0;W<6;W++){if(Array.isArray(b.__webglFramebuffer[W]))for(let Z=0;Z<b.__webglFramebuffer[W].length;Z++)n.deleteFramebuffer(b.__webglFramebuffer[W][Z]);else n.deleteFramebuffer(b.__webglFramebuffer[W]);b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer[W])}else{if(Array.isArray(b.__webglFramebuffer))for(let W=0;W<b.__webglFramebuffer.length;W++)n.deleteFramebuffer(b.__webglFramebuffer[W]);else n.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&n.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let W=0;W<b.__webglColorRenderbuffer.length;W++)b.__webglColorRenderbuffer[W]&&n.deleteRenderbuffer(b.__webglColorRenderbuffer[W]);b.__webglDepthRenderbuffer&&n.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const O=R.textures;for(let W=0,Z=O.length;W<Z;W++){const H=i.get(O[W]);H.__webglTexture&&(n.deleteTexture(H.__webglTexture),o.memory.textures--),i.remove(O[W])}i.remove(R)}let L=0;function P(){L=0}function C(){const R=L;return R>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+r.maxTextures),L+=1,R}function U(R){const b=[];return b.push(R.wrapS),b.push(R.wrapT),b.push(R.wrapR||0),b.push(R.magFilter),b.push(R.minFilter),b.push(R.anisotropy),b.push(R.internalFormat),b.push(R.format),b.push(R.type),b.push(R.generateMipmaps),b.push(R.premultiplyAlpha),b.push(R.flipY),b.push(R.unpackAlignment),b.push(R.colorSpace),b.join()}function I(R,b){const O=i.get(R);if(R.isVideoTexture&&$(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&O.__version!==R.version){const W=R.image;if(W===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(W.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{V(O,R,b);return}}else R.isExternalTexture&&(O.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,O.__webglTexture,n.TEXTURE0+b)}function D(R,b){const O=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&O.__version!==R.version){V(O,R,b);return}e.bindTexture(n.TEXTURE_2D_ARRAY,O.__webglTexture,n.TEXTURE0+b)}function X(R,b){const O=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&O.__version!==R.version){V(O,R,b);return}e.bindTexture(n.TEXTURE_3D,O.__webglTexture,n.TEXTURE0+b)}function G(R,b){const O=i.get(R);if(R.version>0&&O.__version!==R.version){Q(O,R,b);return}e.bindTexture(n.TEXTURE_CUBE_MAP,O.__webglTexture,n.TEXTURE0+b)}const nt={[uo]:n.REPEAT,[Fr]:n.CLAMP_TO_EDGE,[Kl]:n.MIRRORED_REPEAT},k={[zn]:n.NEAREST,[bp]:n.NEAREST_MIPMAP_NEAREST,[No]:n.NEAREST_MIPMAP_LINEAR,[yn]:n.LINEAR,[Ja]:n.LINEAR_MIPMAP_NEAREST,[yi]:n.LINEAR_MIPMAP_LINEAR},et={[Ap]:n.NEVER,[Dp]:n.ALWAYS,[Rp]:n.LESS,[Id]:n.LEQUAL,[wp]:n.EQUAL,[Pp]:n.GEQUAL,[Cp]:n.GREATER,[Lp]:n.NOTEQUAL};function ft(R,b){if(b.type===bi&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===yn||b.magFilter===Ja||b.magFilter===No||b.magFilter===yi||b.minFilter===yn||b.minFilter===Ja||b.minFilter===No||b.minFilter===yi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(R,n.TEXTURE_WRAP_S,nt[b.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,nt[b.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,nt[b.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,k[b.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,k[b.minFilter]),b.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,et[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===zn||b.minFilter!==No&&b.minFilter!==yi||b.type===bi&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){const O=t.get("EXT_texture_filter_anisotropic");n.texParameterf(R,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,r.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function z(R,b){let O=!1;R.__webglInit===void 0&&(R.__webglInit=!0,b.addEventListener("dispose",w));const W=b.source;let Z=f.get(W);Z===void 0&&(Z={},f.set(W,Z));const H=U(b);if(H!==R.__cacheKey){Z[H]===void 0&&(Z[H]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,O=!0),Z[H].usedTimes++;const tt=Z[R.__cacheKey];tt!==void 0&&(Z[R.__cacheKey].usedTimes--,tt.usedTimes===0&&v(b)),R.__cacheKey=H,R.__webglTexture=Z[H].texture}return O}function rt(R,b,O){return Math.floor(Math.floor(R/O)/b)}function J(R,b,O,W){const H=R.updateRanges;if(H.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,b.width,b.height,O,W,b.data);else{H.sort((ut,st)=>ut.start-st.start);let tt=0;for(let ut=1;ut<H.length;ut++){const st=H[tt],Y=H[ut],lt=st.start+st.count,ht=rt(Y.start,b.width,4),Tt=rt(st.start,b.width,4);Y.start<=lt+1&&ht===Tt&&rt(Y.start+Y.count-1,b.width,4)===ht?st.count=Math.max(st.count,Y.start+Y.count-st.start):(++tt,H[tt]=Y)}H.length=tt+1;const j=n.getParameter(n.UNPACK_ROW_LENGTH),vt=n.getParameter(n.UNPACK_SKIP_PIXELS),bt=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,b.width);for(let ut=0,st=H.length;ut<st;ut++){const Y=H[ut],lt=Math.floor(Y.start/4),ht=Math.ceil(Y.count/4),Tt=lt%b.width,F=Math.floor(lt/b.width),at=ht,xt=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Tt),n.pixelStorei(n.UNPACK_SKIP_ROWS,F),e.texSubImage2D(n.TEXTURE_2D,0,Tt,F,at,xt,O,W,b.data)}R.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,j),n.pixelStorei(n.UNPACK_SKIP_PIXELS,vt),n.pixelStorei(n.UNPACK_SKIP_ROWS,bt)}}function V(R,b,O){let W=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(W=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(W=n.TEXTURE_3D);const Z=z(R,b),H=b.source;e.bindTexture(W,R.__webglTexture,n.TEXTURE0+O);const tt=i.get(H);if(H.version!==tt.__version||Z===!0){e.activeTexture(n.TEXTURE0+O);const j=pe.getPrimaries(pe.workingColorSpace),vt=b.colorSpace===rr?null:pe.getPrimaries(b.colorSpace),bt=b.colorSpace===rr||j===vt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,bt);let ut=_(b.image,!1,r.maxTextureSize);ut=K(b,ut);const st=s.convert(b.format,b.colorSpace),Y=s.convert(b.type);let lt=y(b.internalFormat,st,Y,b.colorSpace,b.isVideoTexture);ft(W,b);let ht;const Tt=b.mipmaps,F=b.isVideoTexture!==!0,at=tt.__version===void 0||Z===!0,xt=H.dataReady,St=E(b,ut);if(b.isDepthTexture)lt=x(b.format===mo,b.type),at&&(F?e.texStorage2D(n.TEXTURE_2D,1,lt,ut.width,ut.height):e.texImage2D(n.TEXTURE_2D,0,lt,ut.width,ut.height,0,st,Y,null));else if(b.isDataTexture)if(Tt.length>0){F&&at&&e.texStorage2D(n.TEXTURE_2D,St,lt,Tt[0].width,Tt[0].height);for(let yt=0,pt=Tt.length;yt<pt;yt++)ht=Tt[yt],F?xt&&e.texSubImage2D(n.TEXTURE_2D,yt,0,0,ht.width,ht.height,st,Y,ht.data):e.texImage2D(n.TEXTURE_2D,yt,lt,ht.width,ht.height,0,st,Y,ht.data);b.generateMipmaps=!1}else F?(at&&e.texStorage2D(n.TEXTURE_2D,St,lt,ut.width,ut.height),xt&&J(b,ut,st,Y)):e.texImage2D(n.TEXTURE_2D,0,lt,ut.width,ut.height,0,st,Y,ut.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){F&&at&&e.texStorage3D(n.TEXTURE_2D_ARRAY,St,lt,Tt[0].width,Tt[0].height,ut.depth);for(let yt=0,pt=Tt.length;yt<pt;yt++)if(ht=Tt[yt],b.format!==_i)if(st!==null)if(F){if(xt)if(b.layerUpdates.size>0){const At=Sf(ht.width,ht.height,b.format,b.type);for(const Pt of b.layerUpdates){const Yt=ht.data.subarray(Pt*At/ht.data.BYTES_PER_ELEMENT,(Pt+1)*At/ht.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,yt,0,0,Pt,ht.width,ht.height,1,st,Yt)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,yt,0,0,0,ht.width,ht.height,ut.depth,st,ht.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,yt,lt,ht.width,ht.height,ut.depth,0,ht.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else F?xt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,yt,0,0,0,ht.width,ht.height,ut.depth,st,Y,ht.data):e.texImage3D(n.TEXTURE_2D_ARRAY,yt,lt,ht.width,ht.height,ut.depth,0,st,Y,ht.data)}else{F&&at&&e.texStorage2D(n.TEXTURE_2D,St,lt,Tt[0].width,Tt[0].height);for(let yt=0,pt=Tt.length;yt<pt;yt++)ht=Tt[yt],b.format!==_i?st!==null?F?xt&&e.compressedTexSubImage2D(n.TEXTURE_2D,yt,0,0,ht.width,ht.height,st,ht.data):e.compressedTexImage2D(n.TEXTURE_2D,yt,lt,ht.width,ht.height,0,ht.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):F?xt&&e.texSubImage2D(n.TEXTURE_2D,yt,0,0,ht.width,ht.height,st,Y,ht.data):e.texImage2D(n.TEXTURE_2D,yt,lt,ht.width,ht.height,0,st,Y,ht.data)}else if(b.isDataArrayTexture)if(F){if(at&&e.texStorage3D(n.TEXTURE_2D_ARRAY,St,lt,ut.width,ut.height,ut.depth),xt)if(b.layerUpdates.size>0){const yt=Sf(ut.width,ut.height,b.format,b.type);for(const pt of b.layerUpdates){const At=ut.data.subarray(pt*yt/ut.data.BYTES_PER_ELEMENT,(pt+1)*yt/ut.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,pt,ut.width,ut.height,1,st,Y,At)}b.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ut.width,ut.height,ut.depth,st,Y,ut.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,lt,ut.width,ut.height,ut.depth,0,st,Y,ut.data);else if(b.isData3DTexture)F?(at&&e.texStorage3D(n.TEXTURE_3D,St,lt,ut.width,ut.height,ut.depth),xt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ut.width,ut.height,ut.depth,st,Y,ut.data)):e.texImage3D(n.TEXTURE_3D,0,lt,ut.width,ut.height,ut.depth,0,st,Y,ut.data);else if(b.isFramebufferTexture){if(at)if(F)e.texStorage2D(n.TEXTURE_2D,St,lt,ut.width,ut.height);else{let yt=ut.width,pt=ut.height;for(let At=0;At<St;At++)e.texImage2D(n.TEXTURE_2D,At,lt,yt,pt,0,st,Y,null),yt>>=1,pt>>=1}}else if(Tt.length>0){if(F&&at){const yt=q(Tt[0]);e.texStorage2D(n.TEXTURE_2D,St,lt,yt.width,yt.height)}for(let yt=0,pt=Tt.length;yt<pt;yt++)ht=Tt[yt],F?xt&&e.texSubImage2D(n.TEXTURE_2D,yt,0,0,st,Y,ht):e.texImage2D(n.TEXTURE_2D,yt,lt,st,Y,ht);b.generateMipmaps=!1}else if(F){if(at){const yt=q(ut);e.texStorage2D(n.TEXTURE_2D,St,lt,yt.width,yt.height)}xt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,st,Y,ut)}else e.texImage2D(n.TEXTURE_2D,0,lt,st,Y,ut);p(b)&&m(W),tt.__version=H.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function Q(R,b,O){if(b.image.length!==6)return;const W=z(R,b),Z=b.source;e.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+O);const H=i.get(Z);if(Z.version!==H.__version||W===!0){e.activeTexture(n.TEXTURE0+O);const tt=pe.getPrimaries(pe.workingColorSpace),j=b.colorSpace===rr?null:pe.getPrimaries(b.colorSpace),vt=b.colorSpace===rr||tt===j?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,vt);const bt=b.isCompressedTexture||b.image[0].isCompressedTexture,ut=b.image[0]&&b.image[0].isDataTexture,st=[];for(let pt=0;pt<6;pt++)!bt&&!ut?st[pt]=_(b.image[pt],!0,r.maxCubemapSize):st[pt]=ut?b.image[pt].image:b.image[pt],st[pt]=K(b,st[pt]);const Y=st[0],lt=s.convert(b.format,b.colorSpace),ht=s.convert(b.type),Tt=y(b.internalFormat,lt,ht,b.colorSpace),F=b.isVideoTexture!==!0,at=H.__version===void 0||W===!0,xt=Z.dataReady;let St=E(b,Y);ft(n.TEXTURE_CUBE_MAP,b);let yt;if(bt){F&&at&&e.texStorage2D(n.TEXTURE_CUBE_MAP,St,Tt,Y.width,Y.height);for(let pt=0;pt<6;pt++){yt=st[pt].mipmaps;for(let At=0;At<yt.length;At++){const Pt=yt[At];b.format!==_i?lt!==null?F?xt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,At,0,0,Pt.width,Pt.height,lt,Pt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,At,Tt,Pt.width,Pt.height,0,Pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):F?xt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,At,0,0,Pt.width,Pt.height,lt,ht,Pt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,At,Tt,Pt.width,Pt.height,0,lt,ht,Pt.data)}}}else{if(yt=b.mipmaps,F&&at){yt.length>0&&St++;const pt=q(st[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,St,Tt,pt.width,pt.height)}for(let pt=0;pt<6;pt++)if(ut){F?xt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,0,0,st[pt].width,st[pt].height,lt,ht,st[pt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,Tt,st[pt].width,st[pt].height,0,lt,ht,st[pt].data);for(let At=0;At<yt.length;At++){const Yt=yt[At].image[pt].image;F?xt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,At+1,0,0,Yt.width,Yt.height,lt,ht,Yt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,At+1,Tt,Yt.width,Yt.height,0,lt,ht,Yt.data)}}else{F?xt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,0,0,lt,ht,st[pt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,Tt,lt,ht,st[pt]);for(let At=0;At<yt.length;At++){const Pt=yt[At];F?xt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,At+1,0,0,lt,ht,Pt.image[pt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,At+1,Tt,lt,ht,Pt.image[pt])}}}p(b)&&m(n.TEXTURE_CUBE_MAP),H.__version=Z.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function dt(R,b,O,W,Z,H){const tt=s.convert(O.format,O.colorSpace),j=s.convert(O.type),vt=y(O.internalFormat,tt,j,O.colorSpace),bt=i.get(b),ut=i.get(O);if(ut.__renderTarget=b,!bt.__hasExternalTextures){const st=Math.max(1,b.width>>H),Y=Math.max(1,b.height>>H);Z===n.TEXTURE_3D||Z===n.TEXTURE_2D_ARRAY?e.texImage3D(Z,H,vt,st,Y,b.depth,0,tt,j,null):e.texImage2D(Z,H,vt,st,Y,0,tt,j,null)}e.bindFramebuffer(n.FRAMEBUFFER,R),Dt(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,W,Z,ut.__webglTexture,0,ge(b)):(Z===n.TEXTURE_2D||Z>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,W,Z,ut.__webglTexture,H),e.bindFramebuffer(n.FRAMEBUFFER,null)}function gt(R,b,O){if(n.bindRenderbuffer(n.RENDERBUFFER,R),b.depthBuffer){const W=b.depthTexture,Z=W&&W.isDepthTexture?W.type:null,H=x(b.stencilBuffer,Z),tt=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,j=ge(b);Dt(b)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,j,H,b.width,b.height):O?n.renderbufferStorageMultisample(n.RENDERBUFFER,j,H,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,H,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,tt,n.RENDERBUFFER,R)}else{const W=b.textures;for(let Z=0;Z<W.length;Z++){const H=W[Z],tt=s.convert(H.format,H.colorSpace),j=s.convert(H.type),vt=y(H.internalFormat,tt,j,H.colorSpace),bt=ge(b);O&&Dt(b)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,bt,vt,b.width,b.height):Dt(b)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,bt,vt,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,vt,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Mt(R,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,R),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const W=i.get(b.depthTexture);W.__renderTarget=b,(!W.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),I(b.depthTexture,0);const Z=W.__webglTexture,H=ge(b);if(b.depthTexture.format===po)Dt(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Z,0,H):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Z,0);else if(b.depthTexture.format===mo)Dt(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Z,0,H):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Z,0);else throw new Error("Unknown depthTexture format")}function Rt(R){const b=i.get(R),O=R.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==R.depthTexture){const W=R.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),W){const Z=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,W.removeEventListener("dispose",Z)};W.addEventListener("dispose",Z),b.__depthDisposeCallback=Z}b.__boundDepthTexture=W}if(R.depthTexture&&!b.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");const W=R.texture.mipmaps;W&&W.length>0?Mt(b.__webglFramebuffer[0],R):Mt(b.__webglFramebuffer,R)}else if(O){b.__webglDepthbuffer=[];for(let W=0;W<6;W++)if(e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[W]),b.__webglDepthbuffer[W]===void 0)b.__webglDepthbuffer[W]=n.createRenderbuffer(),gt(b.__webglDepthbuffer[W],R,!1);else{const Z=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,H=b.__webglDepthbuffer[W];n.bindRenderbuffer(n.RENDERBUFFER,H),n.framebufferRenderbuffer(n.FRAMEBUFFER,Z,n.RENDERBUFFER,H)}}else{const W=R.texture.mipmaps;if(W&&W.length>0?e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=n.createRenderbuffer(),gt(b.__webglDepthbuffer,R,!1);else{const Z=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,H=b.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,H),n.framebufferRenderbuffer(n.FRAMEBUFFER,Z,n.RENDERBUFFER,H)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Ut(R,b,O){const W=i.get(R);b!==void 0&&dt(W.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),O!==void 0&&Rt(R)}function B(R){const b=R.texture,O=i.get(R),W=i.get(b);R.addEventListener("dispose",T);const Z=R.textures,H=R.isWebGLCubeRenderTarget===!0,tt=Z.length>1;if(tt||(W.__webglTexture===void 0&&(W.__webglTexture=n.createTexture()),W.__version=b.version,o.memory.textures++),H){O.__webglFramebuffer=[];for(let j=0;j<6;j++)if(b.mipmaps&&b.mipmaps.length>0){O.__webglFramebuffer[j]=[];for(let vt=0;vt<b.mipmaps.length;vt++)O.__webglFramebuffer[j][vt]=n.createFramebuffer()}else O.__webglFramebuffer[j]=n.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){O.__webglFramebuffer=[];for(let j=0;j<b.mipmaps.length;j++)O.__webglFramebuffer[j]=n.createFramebuffer()}else O.__webglFramebuffer=n.createFramebuffer();if(tt)for(let j=0,vt=Z.length;j<vt;j++){const bt=i.get(Z[j]);bt.__webglTexture===void 0&&(bt.__webglTexture=n.createTexture(),o.memory.textures++)}if(R.samples>0&&Dt(R)===!1){O.__webglMultisampledFramebuffer=n.createFramebuffer(),O.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let j=0;j<Z.length;j++){const vt=Z[j];O.__webglColorRenderbuffer[j]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,O.__webglColorRenderbuffer[j]);const bt=s.convert(vt.format,vt.colorSpace),ut=s.convert(vt.type),st=y(vt.internalFormat,bt,ut,vt.colorSpace,R.isXRRenderTarget===!0),Y=ge(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,Y,st,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+j,n.RENDERBUFFER,O.__webglColorRenderbuffer[j])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(O.__webglDepthRenderbuffer=n.createRenderbuffer(),gt(O.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(H){e.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture),ft(n.TEXTURE_CUBE_MAP,b);for(let j=0;j<6;j++)if(b.mipmaps&&b.mipmaps.length>0)for(let vt=0;vt<b.mipmaps.length;vt++)dt(O.__webglFramebuffer[j][vt],R,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+j,vt);else dt(O.__webglFramebuffer[j],R,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);p(b)&&m(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(tt){for(let j=0,vt=Z.length;j<vt;j++){const bt=Z[j],ut=i.get(bt);let st=n.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(st=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(st,ut.__webglTexture),ft(st,bt),dt(O.__webglFramebuffer,R,bt,n.COLOR_ATTACHMENT0+j,st,0),p(bt)&&m(st)}e.unbindTexture()}else{let j=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(j=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(j,W.__webglTexture),ft(j,b),b.mipmaps&&b.mipmaps.length>0)for(let vt=0;vt<b.mipmaps.length;vt++)dt(O.__webglFramebuffer[vt],R,b,n.COLOR_ATTACHMENT0,j,vt);else dt(O.__webglFramebuffer,R,b,n.COLOR_ATTACHMENT0,j,0);p(b)&&m(j),e.unbindTexture()}R.depthBuffer&&Rt(R)}function $t(R){const b=R.textures;for(let O=0,W=b.length;O<W;O++){const Z=b[O];if(p(Z)){const H=S(R),tt=i.get(Z).__webglTexture;e.bindTexture(H,tt),m(H),e.unbindTexture()}}}const Bt=[],Ot=[];function Lt(R){if(R.samples>0){if(Dt(R)===!1){const b=R.textures,O=R.width,W=R.height;let Z=n.COLOR_BUFFER_BIT;const H=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,tt=i.get(R),j=b.length>1;if(j)for(let bt=0;bt<b.length;bt++)e.bindFramebuffer(n.FRAMEBUFFER,tt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+bt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,tt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+bt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,tt.__webglMultisampledFramebuffer);const vt=R.texture.mipmaps;vt&&vt.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,tt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,tt.__webglFramebuffer);for(let bt=0;bt<b.length;bt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(Z|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(Z|=n.STENCIL_BUFFER_BIT)),j){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,tt.__webglColorRenderbuffer[bt]);const ut=i.get(b[bt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ut,0)}n.blitFramebuffer(0,0,O,W,0,0,O,W,Z,n.NEAREST),c===!0&&(Bt.length=0,Ot.length=0,Bt.push(n.COLOR_ATTACHMENT0+bt),R.depthBuffer&&R.resolveDepthBuffer===!1&&(Bt.push(H),Ot.push(H),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Ot)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Bt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),j)for(let bt=0;bt<b.length;bt++){e.bindFramebuffer(n.FRAMEBUFFER,tt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+bt,n.RENDERBUFFER,tt.__webglColorRenderbuffer[bt]);const ut=i.get(b[bt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,tt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+bt,n.TEXTURE_2D,ut,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,tt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&c){const b=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[b])}}}function ge(R){return Math.min(r.maxSamples,R.samples)}function Dt(R){const b=i.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function $(R){const b=o.render.frame;d.get(R)!==b&&(d.set(R,b),R.update())}function K(R,b){const O=R.colorSpace,W=R.format,Z=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||O!==Ss&&O!==rr&&(pe.getTransfer(O)===ye?(W!==_i||Z!==xi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),b}function q(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=C,this.resetTextureUnits=P,this.setTexture2D=I,this.setTexture2DArray=D,this.setTexture3D=X,this.setTextureCube=G,this.rebindTextures=Ut,this.setupRenderTarget=B,this.updateRenderTargetMipmap=$t,this.updateMultisampleRenderTarget=Lt,this.setupDepthRenderbuffer=Rt,this.setupFrameBufferTexture=dt,this.useMultisampledRTT=Dt}function u_(n,t){function e(i,r=rr){let s;const o=pe.getTransfer(r);if(i===xi)return n.UNSIGNED_BYTE;if(i===Jc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Qc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Rd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===wd)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Td)return n.BYTE;if(i===Ad)return n.SHORT;if(i===fo)return n.UNSIGNED_SHORT;if(i===Kc)return n.INT;if(i===fr)return n.UNSIGNED_INT;if(i===bi)return n.FLOAT;if(i===Ps)return n.HALF_FLOAT;if(i===Cd)return n.ALPHA;if(i===Ld)return n.RGB;if(i===_i)return n.RGBA;if(i===po)return n.DEPTH_COMPONENT;if(i===mo)return n.DEPTH_STENCIL;if(i===tu)return n.RED;if(i===eu)return n.RED_INTEGER;if(i===Pd)return n.RG;if(i===nu)return n.RG_INTEGER;if(i===iu)return n.RGBA_INTEGER;if(i===ma||i===ga||i===_a||i===va)if(o===ye)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===ma)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ga)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===_a)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===va)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===ma)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ga)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===_a)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===va)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Jl||i===Ql||i===tc||i===ec)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Jl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ql)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===tc)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ec)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===nc||i===ic||i===rc)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===nc||i===ic)return o===ye?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===rc)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===sc||i===oc||i===ac||i===lc||i===cc||i===uc||i===fc||i===dc||i===hc||i===pc||i===mc||i===gc||i===_c||i===vc)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===sc)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===oc)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ac)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===lc)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===cc)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===uc)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===fc)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===dc)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===hc)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===pc)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===mc)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===gc)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===_c)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===vc)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===xc||i===Mc||i===yc)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===xc)return o===ye?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Mc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===yc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===bc||i===Sc||i===Ec||i===Tc)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===bc)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Sc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ec)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Tc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ho?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}const f_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,d_=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class h_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const i=new Gd(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new kn({vertexShader:f_,fragmentShader:d_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new He(new dr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class p_ extends Ds{constructor(t,e){super();const i=this;let r=null,s=1,o=null,a="local-floor",c=1,l=null,d=null,h=null,f=null,u=null,g=null;const _=typeof XRWebGLBinding<"u",p=new h_,m={},S=e.getContextAttributes();let y=null,x=null;const E=[],w=[],T=new Zt;let A=null;const v=new Yn;v.viewport=new ke;const M=new Yn;M.viewport=new ke;const L=[v,M],P=new I0;let C=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let Q=E[V];return Q===void 0&&(Q=new xl,E[V]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(V){let Q=E[V];return Q===void 0&&(Q=new xl,E[V]=Q),Q.getGripSpace()},this.getHand=function(V){let Q=E[V];return Q===void 0&&(Q=new xl,E[V]=Q),Q.getHandSpace()};function I(V){const Q=w.indexOf(V.inputSource);if(Q===-1)return;const dt=E[Q];dt!==void 0&&(dt.update(V.inputSource,V.frame,l||o),dt.dispatchEvent({type:V.type,data:V.inputSource}))}function D(){r.removeEventListener("select",I),r.removeEventListener("selectstart",I),r.removeEventListener("selectend",I),r.removeEventListener("squeeze",I),r.removeEventListener("squeezestart",I),r.removeEventListener("squeezeend",I),r.removeEventListener("end",D),r.removeEventListener("inputsourceschange",X);for(let V=0;V<E.length;V++){const Q=w[V];Q!==null&&(w[V]=null,E[V].disconnect(Q))}C=null,U=null,p.reset();for(const V in m)delete m[V];t.setRenderTarget(y),u=null,f=null,h=null,r=null,x=null,J.stop(),i.isPresenting=!1,t.setPixelRatio(A),t.setSize(T.width,T.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){s=V,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){a=V,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(V){l=V},this.getBaseLayer=function(){return f!==null?f:u},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(r,e)),h},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(V){if(r=V,r!==null){if(y=t.getRenderTarget(),r.addEventListener("select",I),r.addEventListener("selectstart",I),r.addEventListener("selectend",I),r.addEventListener("squeeze",I),r.addEventListener("squeezestart",I),r.addEventListener("squeezeend",I),r.addEventListener("end",D),r.addEventListener("inputsourceschange",X),S.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(T),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let dt=null,gt=null,Mt=null;S.depth&&(Mt=S.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,dt=S.stencil?mo:po,gt=S.stencil?ho:fr);const Rt={colorFormat:e.RGBA8,depthFormat:Mt,scaleFactor:s};h=this.getBinding(),f=h.createProjectionLayer(Rt),r.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),x=new Gi(f.textureWidth,f.textureHeight,{format:_i,type:xi,depthTexture:new fu(f.textureWidth,f.textureHeight,gt,void 0,void 0,void 0,void 0,void 0,void 0,dt),stencilBuffer:S.stencil,colorSpace:t.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const dt={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:s};u=new XRWebGLLayer(r,e,dt),r.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),x=new Gi(u.framebufferWidth,u.framebufferHeight,{format:_i,type:xi,colorSpace:t.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),J.setContext(r),J.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function X(V){for(let Q=0;Q<V.removed.length;Q++){const dt=V.removed[Q],gt=w.indexOf(dt);gt>=0&&(w[gt]=null,E[gt].disconnect(dt))}for(let Q=0;Q<V.added.length;Q++){const dt=V.added[Q];let gt=w.indexOf(dt);if(gt===-1){for(let Rt=0;Rt<E.length;Rt++)if(Rt>=w.length){w.push(dt),gt=Rt;break}else if(w[Rt]===null){w[Rt]=dt,gt=Rt;break}if(gt===-1)break}const Mt=E[gt];Mt&&Mt.connect(dt)}}const G=new it,nt=new it;function k(V,Q,dt){G.setFromMatrixPosition(Q.matrixWorld),nt.setFromMatrixPosition(dt.matrixWorld);const gt=G.distanceTo(nt),Mt=Q.projectionMatrix.elements,Rt=dt.projectionMatrix.elements,Ut=Mt[14]/(Mt[10]-1),B=Mt[14]/(Mt[10]+1),$t=(Mt[9]+1)/Mt[5],Bt=(Mt[9]-1)/Mt[5],Ot=(Mt[8]-1)/Mt[0],Lt=(Rt[8]+1)/Rt[0],ge=Ut*Ot,Dt=Ut*Lt,$=gt/(-Ot+Lt),K=$*-Ot;if(Q.matrixWorld.decompose(V.position,V.quaternion,V.scale),V.translateX(K),V.translateZ($),V.matrixWorld.compose(V.position,V.quaternion,V.scale),V.matrixWorldInverse.copy(V.matrixWorld).invert(),Mt[10]===-1)V.projectionMatrix.copy(Q.projectionMatrix),V.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{const q=Ut+$,R=B+$,b=ge-K,O=Dt+(gt-K),W=$t*B/R*q,Z=Bt*B/R*q;V.projectionMatrix.makePerspective(b,O,W,Z,q,R),V.projectionMatrixInverse.copy(V.projectionMatrix).invert()}}function et(V,Q){Q===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(Q.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(r===null)return;let Q=V.near,dt=V.far;p.texture!==null&&(p.depthNear>0&&(Q=p.depthNear),p.depthFar>0&&(dt=p.depthFar)),P.near=M.near=v.near=Q,P.far=M.far=v.far=dt,(C!==P.near||U!==P.far)&&(r.updateRenderState({depthNear:P.near,depthFar:P.far}),C=P.near,U=P.far),P.layers.mask=V.layers.mask|6,v.layers.mask=P.layers.mask&3,M.layers.mask=P.layers.mask&5;const gt=V.parent,Mt=P.cameras;et(P,gt);for(let Rt=0;Rt<Mt.length;Rt++)et(Mt[Rt],gt);Mt.length===2?k(P,v,M):P.projectionMatrix.copy(v.projectionMatrix),ft(V,P,gt)};function ft(V,Q,dt){dt===null?V.matrix.copy(Q.matrixWorld):(V.matrix.copy(dt.matrixWorld),V.matrix.invert(),V.matrix.multiply(Q.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(Q.projectionMatrix),V.projectionMatrixInverse.copy(Q.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=go*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(f===null&&u===null))return c},this.setFoveation=function(V){c=V,f!==null&&(f.fixedFoveation=V),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=V)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(P)},this.getCameraTexture=function(V){return m[V]};let z=null;function rt(V,Q){if(d=Q.getViewerPose(l||o),g=Q,d!==null){const dt=d.views;u!==null&&(t.setRenderTargetFramebuffer(x,u.framebuffer),t.setRenderTarget(x));let gt=!1;dt.length!==P.cameras.length&&(P.cameras.length=0,gt=!0);for(let B=0;B<dt.length;B++){const $t=dt[B];let Bt=null;if(u!==null)Bt=u.getViewport($t);else{const Lt=h.getViewSubImage(f,$t);Bt=Lt.viewport,B===0&&(t.setRenderTargetTextures(x,Lt.colorTexture,Lt.depthStencilTexture),t.setRenderTarget(x))}let Ot=L[B];Ot===void 0&&(Ot=new Yn,Ot.layers.enable(B),Ot.viewport=new ke,L[B]=Ot),Ot.matrix.fromArray($t.transform.matrix),Ot.matrix.decompose(Ot.position,Ot.quaternion,Ot.scale),Ot.projectionMatrix.fromArray($t.projectionMatrix),Ot.projectionMatrixInverse.copy(Ot.projectionMatrix).invert(),Ot.viewport.set(Bt.x,Bt.y,Bt.width,Bt.height),B===0&&(P.matrix.copy(Ot.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),gt===!0&&P.cameras.push(Ot)}const Mt=r.enabledFeatures;if(Mt&&Mt.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&_){h=i.getBinding();const B=h.getDepthInformation(dt[0]);B&&B.isValid&&B.texture&&p.init(B,r.renderState)}if(Mt&&Mt.includes("camera-access")&&_){t.state.unbindTexture(),h=i.getBinding();for(let B=0;B<dt.length;B++){const $t=dt[B].camera;if($t){let Bt=m[$t];Bt||(Bt=new Gd,m[$t]=Bt);const Ot=h.getCameraImage($t);Bt.sourceTexture=Ot}}}}for(let dt=0;dt<E.length;dt++){const gt=w[dt],Mt=E[dt];gt!==null&&Mt!==void 0&&Mt.update(gt,Q,l||o)}z&&z(V,Q),Q.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Q}),g=null}const J=new jd;J.setAnimationLoop(rt),this.setAnimationLoop=function(V){z=V},this.dispose=function(){}}}const br=new ii,m_=new Se;function g_(n,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function i(p,m){m.color.getRGB(p.fogColor.value,Bd(n)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function r(p,m,S,y,x){m.isMeshBasicMaterial||m.isMeshLambertMaterial?s(p,m):m.isMeshToonMaterial?(s(p,m),h(p,m)):m.isMeshPhongMaterial?(s(p,m),d(p,m)):m.isMeshStandardMaterial?(s(p,m),f(p,m),m.isMeshPhysicalMaterial&&u(p,m,x)):m.isMeshMatcapMaterial?(s(p,m),g(p,m)):m.isMeshDepthMaterial?s(p,m):m.isMeshDistanceMaterial?(s(p,m),_(p,m)):m.isMeshNormalMaterial?s(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?c(p,m,S,y):m.isSpriteMaterial?l(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Sn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Sn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const S=t.get(m),y=S.envMap,x=S.envMapRotation;y&&(p.envMap.value=y,br.copy(x),br.x*=-1,br.y*=-1,br.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(br.y*=-1,br.z*=-1),p.envMapRotation.value.setFromMatrix4(m_.makeRotationFromEuler(br)),p.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,S,y){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*S,p.scale.value=y*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function l(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function d(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function h(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function f(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function u(p,m,S){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Sn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=S.texture,p.transmissionSamplerSize.value.set(S.width,S.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function _(p,m){const S=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(S.matrixWorld),p.nearDistance.value=S.shadow.camera.near,p.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function __(n,t,e,i){let r={},s={},o=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(S,y){const x=y.program;i.uniformBlockBinding(S,x)}function l(S,y){let x=r[S.id];x===void 0&&(g(S),x=d(S),r[S.id]=x,S.addEventListener("dispose",p));const E=y.program;i.updateUBOMapping(S,E);const w=t.render.frame;s[S.id]!==w&&(f(S),s[S.id]=w)}function d(S){const y=h();S.__bindingPointIndex=y;const x=n.createBuffer(),E=S.__size,w=S.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,E,w),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,x),x}function h(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(S){const y=r[S.id],x=S.uniforms,E=S.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let w=0,T=x.length;w<T;w++){const A=Array.isArray(x[w])?x[w]:[x[w]];for(let v=0,M=A.length;v<M;v++){const L=A[v];if(u(L,w,v,E)===!0){const P=L.__offset,C=Array.isArray(L.value)?L.value:[L.value];let U=0;for(let I=0;I<C.length;I++){const D=C[I],X=_(D);typeof D=="number"||typeof D=="boolean"?(L.__data[0]=D,n.bufferSubData(n.UNIFORM_BUFFER,P+U,L.__data)):D.isMatrix3?(L.__data[0]=D.elements[0],L.__data[1]=D.elements[1],L.__data[2]=D.elements[2],L.__data[3]=0,L.__data[4]=D.elements[3],L.__data[5]=D.elements[4],L.__data[6]=D.elements[5],L.__data[7]=0,L.__data[8]=D.elements[6],L.__data[9]=D.elements[7],L.__data[10]=D.elements[8],L.__data[11]=0):(D.toArray(L.__data,U),U+=X.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,P,L.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(S,y,x,E){const w=S.value,T=y+"_"+x;if(E[T]===void 0)return typeof w=="number"||typeof w=="boolean"?E[T]=w:E[T]=w.clone(),!0;{const A=E[T];if(typeof w=="number"||typeof w=="boolean"){if(A!==w)return E[T]=w,!0}else if(A.equals(w)===!1)return A.copy(w),!0}return!1}function g(S){const y=S.uniforms;let x=0;const E=16;for(let T=0,A=y.length;T<A;T++){const v=Array.isArray(y[T])?y[T]:[y[T]];for(let M=0,L=v.length;M<L;M++){const P=v[M],C=Array.isArray(P.value)?P.value:[P.value];for(let U=0,I=C.length;U<I;U++){const D=C[U],X=_(D),G=x%E,nt=G%X.boundary,k=G+nt;x+=nt,k!==0&&E-k<X.storage&&(x+=E-k),P.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=x,x+=X.storage}}}const w=x%E;return w>0&&(x+=E-w),S.__size=x,S.__cache={},this}function _(S){const y={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(y.boundary=4,y.storage=4):S.isVector2?(y.boundary=8,y.storage=8):S.isVector3||S.isColor?(y.boundary=16,y.storage=12):S.isVector4?(y.boundary=16,y.storage=16):S.isMatrix3?(y.boundary=48,y.storage=48):S.isMatrix4?(y.boundary=64,y.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),y}function p(S){const y=S.target;y.removeEventListener("dispose",p);const x=o.indexOf(y.__bindingPointIndex);o.splice(x,1),n.deleteBuffer(r[y.id]),delete r[y.id],delete s[y.id]}function m(){for(const S in r)n.deleteBuffer(r[S]);o=[],r={},s={}}return{bind:c,update:l,dispose:m}}class th{constructor(t={}){const{canvas:e=Zp(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let u;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=i.getContextAttributes().alpha}else u=o;const g=new Uint32Array(4),_=new Int32Array(4);let p=null,m=null;const S=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=lr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const x=this;let E=!1;this._outputColorSpace=hn;let w=0,T=0,A=null,v=-1,M=null;const L=new ke,P=new ke;let C=null;const U=new Ft(0);let I=0,D=e.width,X=e.height,G=1,nt=null,k=null;const et=new ke(0,0,D,X),ft=new ke(0,0,D,X);let z=!1;const rt=new cu;let J=!1,V=!1;const Q=new Se,dt=new it,gt=new ke,Mt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Rt=!1;function Ut(){return A===null?G:1}let B=i;function $t(N,ot){return e.getContext(N,ot)}try{const N={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:d,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Zc}`),e.addEventListener("webglcontextlost",xt,!1),e.addEventListener("webglcontextrestored",St,!1),e.addEventListener("webglcontextcreationerror",yt,!1),B===null){const ot="webgl2";if(B=$t(ot,N),B===null)throw $t(ot)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(N){throw console.error("THREE.WebGLRenderer: "+N.message),N}let Bt,Ot,Lt,ge,Dt,$,K,q,R,b,O,W,Z,H,tt,j,vt,bt,ut,st,Y,lt,ht,Tt;function F(){Bt=new wg(B),Bt.init(),lt=new u_(B,Bt),Ot=new yg(B,Bt,t,lt),Lt=new l_(B,Bt),Ot.reversedDepthBuffer&&f&&Lt.buffers.depth.setReversed(!0),ge=new Pg(B),Dt=new j2,$=new c_(B,Bt,Lt,Dt,Ot,lt,ge),K=new Sg(x),q=new Rg(x),R=new O0(B),ht=new xg(B,R),b=new Cg(B,R,ge,ht),O=new Ig(B,b,R,ge),ut=new Dg(B,Ot,$),j=new bg(Dt),W=new Y2(x,K,q,Bt,Ot,ht,j),Z=new g_(x,Dt),H=new K2,tt=new i_(Bt),bt=new vg(x,K,q,Lt,O,u,c),vt=new o_(x,O,Ot),Tt=new __(B,ge,Ot,Lt),st=new Mg(B,Bt,ge),Y=new Lg(B,Bt,ge),ge.programs=W.programs,x.capabilities=Ot,x.extensions=Bt,x.properties=Dt,x.renderLists=H,x.shadowMap=vt,x.state=Lt,x.info=ge}F();const at=new p_(x,B);this.xr=at,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){const N=Bt.get("WEBGL_lose_context");N&&N.loseContext()},this.forceContextRestore=function(){const N=Bt.get("WEBGL_lose_context");N&&N.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(N){N!==void 0&&(G=N,this.setSize(D,X,!1))},this.getSize=function(N){return N.set(D,X)},this.setSize=function(N,ot,mt=!0){if(at.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}D=N,X=ot,e.width=Math.floor(N*G),e.height=Math.floor(ot*G),mt===!0&&(e.style.width=N+"px",e.style.height=ot+"px"),this.setViewport(0,0,N,ot)},this.getDrawingBufferSize=function(N){return N.set(D*G,X*G).floor()},this.setDrawingBufferSize=function(N,ot,mt){D=N,X=ot,G=mt,e.width=Math.floor(N*mt),e.height=Math.floor(ot*mt),this.setViewport(0,0,N,ot)},this.getCurrentViewport=function(N){return N.copy(L)},this.getViewport=function(N){return N.copy(et)},this.setViewport=function(N,ot,mt,_t){N.isVector4?et.set(N.x,N.y,N.z,N.w):et.set(N,ot,mt,_t),Lt.viewport(L.copy(et).multiplyScalar(G).round())},this.getScissor=function(N){return N.copy(ft)},this.setScissor=function(N,ot,mt,_t){N.isVector4?ft.set(N.x,N.y,N.z,N.w):ft.set(N,ot,mt,_t),Lt.scissor(P.copy(ft).multiplyScalar(G).round())},this.getScissorTest=function(){return z},this.setScissorTest=function(N){Lt.setScissorTest(z=N)},this.setOpaqueSort=function(N){nt=N},this.setTransparentSort=function(N){k=N},this.getClearColor=function(N){return N.copy(bt.getClearColor())},this.setClearColor=function(){bt.setClearColor(...arguments)},this.getClearAlpha=function(){return bt.getClearAlpha()},this.setClearAlpha=function(){bt.setClearAlpha(...arguments)},this.clear=function(N=!0,ot=!0,mt=!0){let _t=0;if(N){let ct=!1;if(A!==null){const Et=A.texture.format;ct=Et===iu||Et===nu||Et===eu}if(ct){const Et=A.texture.type,Ct=Et===xi||Et===fr||Et===fo||Et===ho||Et===Jc||Et===Qc,Nt=bt.getClearColor(),It=bt.getClearAlpha(),qt=Nt.r,jt=Nt.g,kt=Nt.b;Ct?(g[0]=qt,g[1]=jt,g[2]=kt,g[3]=It,B.clearBufferuiv(B.COLOR,0,g)):(_[0]=qt,_[1]=jt,_[2]=kt,_[3]=It,B.clearBufferiv(B.COLOR,0,_))}else _t|=B.COLOR_BUFFER_BIT}ot&&(_t|=B.DEPTH_BUFFER_BIT),mt&&(_t|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear(_t)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",xt,!1),e.removeEventListener("webglcontextrestored",St,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),bt.dispose(),H.dispose(),tt.dispose(),Dt.dispose(),K.dispose(),q.dispose(),O.dispose(),ht.dispose(),Tt.dispose(),W.dispose(),at.dispose(),at.removeEventListener("sessionstart",Vt),at.removeEventListener("sessionend",Ge),Te.stop()};function xt(N){N.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function St(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;const N=ge.autoReset,ot=vt.enabled,mt=vt.autoUpdate,_t=vt.needsUpdate,ct=vt.type;F(),ge.autoReset=N,vt.enabled=ot,vt.autoUpdate=mt,vt.needsUpdate=_t,vt.type=ct}function yt(N){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",N.statusMessage)}function pt(N){const ot=N.target;ot.removeEventListener("dispose",pt),At(ot)}function At(N){Pt(N),Dt.remove(N)}function Pt(N){const ot=Dt.get(N).programs;ot!==void 0&&(ot.forEach(function(mt){W.releaseProgram(mt)}),N.isShaderMaterial&&W.releaseShaderCache(N))}this.renderBufferDirect=function(N,ot,mt,_t,ct,Et){ot===null&&(ot=Mt);const Ct=ct.isMesh&&ct.matrixWorld.determinant()<0,Nt=mr(N,ot,mt,_t,ct);Lt.setMaterial(_t,Ct);let It=mt.index,qt=1;if(_t.wireframe===!0){if(It=b.getWireframeAttribute(mt),It===void 0)return;qt=2}const jt=mt.drawRange,kt=mt.attributes.position;let le=jt.start*qt,xe=(jt.start+jt.count)*qt;Et!==null&&(le=Math.max(le,Et.start*qt),xe=Math.min(xe,(Et.start+Et.count)*qt)),It!==null?(le=Math.max(le,0),xe=Math.min(xe,It.count)):kt!=null&&(le=Math.max(le,0),xe=Math.min(xe,kt.count));const Ne=xe-le;if(Ne<0||Ne===1/0)return;ht.setup(ct,_t,Nt,mt,It);let we,Ee=st;if(It!==null&&(we=R.get(It),Ee=Y,Ee.setIndex(we)),ct.isMesh)_t.wireframe===!0?(Lt.setLineWidth(_t.wireframeLinewidth*Ut()),Ee.setMode(B.LINES)):Ee.setMode(B.TRIANGLES);else if(ct.isLine){let Wt=_t.linewidth;Wt===void 0&&(Wt=1),Lt.setLineWidth(Wt*Ut()),ct.isLineSegments?Ee.setMode(B.LINES):ct.isLineLoop?Ee.setMode(B.LINE_LOOP):Ee.setMode(B.LINE_STRIP)}else ct.isPoints?Ee.setMode(B.POINTS):ct.isSprite&&Ee.setMode(B.TRIANGLES);if(ct.isBatchedMesh)if(ct._multiDrawInstances!==null)_o("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ee.renderMultiDrawInstances(ct._multiDrawStarts,ct._multiDrawCounts,ct._multiDrawCount,ct._multiDrawInstances);else if(Bt.get("WEBGL_multi_draw"))Ee.renderMultiDraw(ct._multiDrawStarts,ct._multiDrawCounts,ct._multiDrawCount);else{const Wt=ct._multiDrawStarts,Pe=ct._multiDrawCounts,fe=ct._multiDrawCount,Tn=It?R.get(It).bytesPerElement:1,$r=Dt.get(_t).currentProgram.getUniforms();for(let An=0;An<fe;An++)$r.setValue(B,"_gl_DrawID",An),Ee.render(Wt[An]/Tn,Pe[An])}else if(ct.isInstancedMesh)Ee.renderInstances(le,Ne,ct.count);else if(mt.isInstancedBufferGeometry){const Wt=mt._maxInstanceCount!==void 0?mt._maxInstanceCount:1/0,Pe=Math.min(mt.instanceCount,Wt);Ee.renderInstances(le,Ne,Pe)}else Ee.render(le,Ne)};function Yt(N,ot,mt){N.transparent===!0&&N.side===je&&N.forceSinglePass===!1?(N.side=Sn,N.needsUpdate=!0,Ue(N,ot,mt),N.side=Vi,N.needsUpdate=!0,Ue(N,ot,mt),N.side=je):Ue(N,ot,mt)}this.compile=function(N,ot,mt=null){mt===null&&(mt=N),m=tt.get(mt),m.init(ot),y.push(m),mt.traverseVisible(function(ct){ct.isLight&&ct.layers.test(ot.layers)&&(m.pushLight(ct),ct.castShadow&&m.pushShadow(ct))}),N!==mt&&N.traverseVisible(function(ct){ct.isLight&&ct.layers.test(ot.layers)&&(m.pushLight(ct),ct.castShadow&&m.pushShadow(ct))}),m.setupLights();const _t=new Set;return N.traverse(function(ct){if(!(ct.isMesh||ct.isPoints||ct.isLine||ct.isSprite))return;const Et=ct.material;if(Et)if(Array.isArray(Et))for(let Ct=0;Ct<Et.length;Ct++){const Nt=Et[Ct];Yt(Nt,mt,ct),_t.add(Nt)}else Yt(Et,mt,ct),_t.add(Et)}),m=y.pop(),_t},this.compileAsync=function(N,ot,mt=null){const _t=this.compile(N,ot,mt);return new Promise(ct=>{function Et(){if(_t.forEach(function(Ct){Dt.get(Ct).currentProgram.isReady()&&_t.delete(Ct)}),_t.size===0){ct(N);return}setTimeout(Et,10)}Bt.get("KHR_parallel_shader_compile")!==null?Et():setTimeout(Et,10)})};let zt=null;function Ce(N){zt&&zt(N)}function Vt(){Te.stop()}function Ge(){Te.start()}const Te=new jd;Te.setAnimationLoop(Ce),typeof self<"u"&&Te.setContext(self),this.setAnimationLoop=function(N){zt=N,at.setAnimationLoop(N),N===null?Te.stop():Te.start()},at.addEventListener("sessionstart",Vt),at.addEventListener("sessionend",Ge),this.render=function(N,ot){if(ot!==void 0&&ot.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),ot.parent===null&&ot.matrixWorldAutoUpdate===!0&&ot.updateMatrixWorld(),at.enabled===!0&&at.isPresenting===!0&&(at.cameraAutoUpdate===!0&&at.updateCamera(ot),ot=at.getCamera()),N.isScene===!0&&N.onBeforeRender(x,N,ot,A),m=tt.get(N,y.length),m.init(ot),y.push(m),Q.multiplyMatrices(ot.projectionMatrix,ot.matrixWorldInverse),rt.setFromProjectionMatrix(Q,Si,ot.reversedDepth),V=this.localClippingEnabled,J=j.init(this.clippingPlanes,V),p=H.get(N,S.length),p.init(),S.push(p),at.enabled===!0&&at.isPresenting===!0){const Et=x.xr.getDepthSensingMesh();Et!==null&&wi(Et,ot,-1/0,x.sortObjects)}wi(N,ot,0,x.sortObjects),p.finish(),x.sortObjects===!0&&p.sort(nt,k),Rt=at.enabled===!1||at.isPresenting===!1||at.hasDepthSensing()===!1,Rt&&bt.addToRenderList(p,N),this.info.render.frame++,J===!0&&j.beginShadows();const mt=m.state.shadowsArray;vt.render(mt,N,ot),J===!0&&j.endShadows(),this.info.autoReset===!0&&this.info.reset();const _t=p.opaque,ct=p.transmissive;if(m.setupLights(),ot.isArrayCamera){const Et=ot.cameras;if(ct.length>0)for(let Ct=0,Nt=Et.length;Ct<Nt;Ct++){const It=Et[Ct];gn(_t,ct,N,It)}Rt&&bt.render(N);for(let Ct=0,Nt=Et.length;Ct<Nt;Ct++){const It=Et[Ct];$i(p,N,It,It.viewport)}}else ct.length>0&&gn(_t,ct,N,ot),Rt&&bt.render(N),$i(p,N,ot);A!==null&&T===0&&($.updateMultisampleRenderTarget(A),$.updateRenderTargetMipmap(A)),N.isScene===!0&&N.onAfterRender(x,N,ot),ht.resetDefaultState(),v=-1,M=null,y.pop(),y.length>0?(m=y[y.length-1],J===!0&&j.setGlobalState(x.clippingPlanes,m.state.camera)):m=null,S.pop(),S.length>0?p=S[S.length-1]:p=null};function wi(N,ot,mt,_t){if(N.visible===!1)return;if(N.layers.test(ot.layers)){if(N.isGroup)mt=N.renderOrder;else if(N.isLOD)N.autoUpdate===!0&&N.update(ot);else if(N.isLight)m.pushLight(N),N.castShadow&&m.pushShadow(N);else if(N.isSprite){if(!N.frustumCulled||rt.intersectsSprite(N)){_t&&gt.setFromMatrixPosition(N.matrixWorld).applyMatrix4(Q);const Ct=O.update(N),Nt=N.material;Nt.visible&&p.push(N,Ct,Nt,mt,gt.z,null)}}else if((N.isMesh||N.isLine||N.isPoints)&&(!N.frustumCulled||rt.intersectsObject(N))){const Ct=O.update(N),Nt=N.material;if(_t&&(N.boundingSphere!==void 0?(N.boundingSphere===null&&N.computeBoundingSphere(),gt.copy(N.boundingSphere.center)):(Ct.boundingSphere===null&&Ct.computeBoundingSphere(),gt.copy(Ct.boundingSphere.center)),gt.applyMatrix4(N.matrixWorld).applyMatrix4(Q)),Array.isArray(Nt)){const It=Ct.groups;for(let qt=0,jt=It.length;qt<jt;qt++){const kt=It[qt],le=Nt[kt.materialIndex];le&&le.visible&&p.push(N,Ct,le,mt,gt.z,kt)}}else Nt.visible&&p.push(N,Ct,Nt,mt,gt.z,null)}}const Et=N.children;for(let Ct=0,Nt=Et.length;Ct<Nt;Ct++)wi(Et[Ct],ot,mt,_t)}function $i(N,ot,mt,_t){const ct=N.opaque,Et=N.transmissive,Ct=N.transparent;m.setupLightsView(mt),J===!0&&j.setGlobalState(x.clippingPlanes,mt),_t&&Lt.viewport(L.copy(_t)),ct.length>0&&ri(ct,ot,mt),Et.length>0&&ri(Et,ot,mt),Ct.length>0&&ri(Ct,ot,mt),Lt.buffers.depth.setTest(!0),Lt.buffers.depth.setMask(!0),Lt.buffers.color.setMask(!0),Lt.setPolygonOffset(!1)}function gn(N,ot,mt,_t){if((mt.isScene===!0?mt.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[_t.id]===void 0&&(m.state.transmissionRenderTarget[_t.id]=new Gi(1,1,{generateMipmaps:!0,type:Bt.has("EXT_color_buffer_half_float")||Bt.has("EXT_color_buffer_float")?Ps:xi,minFilter:yi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:pe.workingColorSpace}));const Et=m.state.transmissionRenderTarget[_t.id],Ct=_t.viewport||L;Et.setSize(Ct.z*x.transmissionResolutionScale,Ct.w*x.transmissionResolutionScale);const Nt=x.getRenderTarget(),It=x.getActiveCubeFace(),qt=x.getActiveMipmapLevel();x.setRenderTarget(Et),x.getClearColor(U),I=x.getClearAlpha(),I<1&&x.setClearColor(16777215,.5),x.clear(),Rt&&bt.render(mt);const jt=x.toneMapping;x.toneMapping=lr;const kt=_t.viewport;if(_t.viewport!==void 0&&(_t.viewport=void 0),m.setupLightsView(_t),J===!0&&j.setGlobalState(x.clippingPlanes,_t),ri(N,mt,_t),$.updateMultisampleRenderTarget(Et),$.updateRenderTargetMipmap(Et),Bt.has("WEBGL_multisampled_render_to_texture")===!1){let le=!1;for(let xe=0,Ne=ot.length;xe<Ne;xe++){const we=ot[xe],Ee=we.object,Wt=we.geometry,Pe=we.material,fe=we.group;if(Pe.side===je&&Ee.layers.test(_t.layers)){const Tn=Pe.side;Pe.side=Sn,Pe.needsUpdate=!0,Ns(Ee,mt,_t,Wt,Pe,fe),Pe.side=Tn,Pe.needsUpdate=!0,le=!0}}le===!0&&($.updateMultisampleRenderTarget(Et),$.updateRenderTargetMipmap(Et))}x.setRenderTarget(Nt,It,qt),x.setClearColor(U,I),kt!==void 0&&(_t.viewport=kt),x.toneMapping=jt}function ri(N,ot,mt){const _t=ot.isScene===!0?ot.overrideMaterial:null;for(let ct=0,Et=N.length;ct<Et;ct++){const Ct=N[ct],Nt=Ct.object,It=Ct.geometry,qt=Ct.group;let jt=Ct.material;jt.allowOverride===!0&&_t!==null&&(jt=_t),Nt.layers.test(mt.layers)&&Ns(Nt,ot,mt,It,jt,qt)}}function Ns(N,ot,mt,_t,ct,Et){N.onBeforeRender(x,ot,mt,_t,ct,Et),N.modelViewMatrix.multiplyMatrices(mt.matrixWorldInverse,N.matrixWorld),N.normalMatrix.getNormalMatrix(N.modelViewMatrix),ct.onBeforeRender(x,ot,mt,_t,N,Et),ct.transparent===!0&&ct.side===je&&ct.forceSinglePass===!1?(ct.side=Sn,ct.needsUpdate=!0,x.renderBufferDirect(mt,ot,_t,ct,N,Et),ct.side=Vi,ct.needsUpdate=!0,x.renderBufferDirect(mt,ot,_t,ct,N,Et),ct.side=je):x.renderBufferDirect(mt,ot,_t,ct,N,Et),N.onAfterRender(x,ot,mt,_t,ct,Et)}function Ue(N,ot,mt){ot.isScene!==!0&&(ot=Mt);const _t=Dt.get(N),ct=m.state.lights,Et=m.state.shadowsArray,Ct=ct.state.version,Nt=W.getParameters(N,ct.state,Et,ot,mt),It=W.getProgramCacheKey(Nt);let qt=_t.programs;_t.environment=N.isMeshStandardMaterial?ot.environment:null,_t.fog=ot.fog,_t.envMap=(N.isMeshStandardMaterial?q:K).get(N.envMap||_t.environment),_t.envMapRotation=_t.environment!==null&&N.envMap===null?ot.environmentRotation:N.envMapRotation,qt===void 0&&(N.addEventListener("dispose",pt),qt=new Map,_t.programs=qt);let jt=qt.get(It);if(jt!==void 0){if(_t.currentProgram===jt&&_t.lightsStateVersion===Ct)return si(N,Nt),jt}else Nt.uniforms=W.getUniforms(N),N.onBeforeCompile(Nt,x),jt=W.acquireProgram(Nt,It),qt.set(It,jt),_t.uniforms=Nt.uniforms;const kt=_t.uniforms;return(!N.isShaderMaterial&&!N.isRawShaderMaterial||N.clipping===!0)&&(kt.clippingPlanes=j.uniform),si(N,Nt),_t.needsLights=Vn(N),_t.lightsStateVersion=Ct,_t.needsLights&&(kt.ambientLightColor.value=ct.state.ambient,kt.lightProbe.value=ct.state.probe,kt.directionalLights.value=ct.state.directional,kt.directionalLightShadows.value=ct.state.directionalShadow,kt.spotLights.value=ct.state.spot,kt.spotLightShadows.value=ct.state.spotShadow,kt.rectAreaLights.value=ct.state.rectArea,kt.ltc_1.value=ct.state.rectAreaLTC1,kt.ltc_2.value=ct.state.rectAreaLTC2,kt.pointLights.value=ct.state.point,kt.pointLightShadows.value=ct.state.pointShadow,kt.hemisphereLights.value=ct.state.hemi,kt.directionalShadowMap.value=ct.state.directionalShadowMap,kt.directionalShadowMatrix.value=ct.state.directionalShadowMatrix,kt.spotShadowMap.value=ct.state.spotShadowMap,kt.spotLightMatrix.value=ct.state.spotLightMatrix,kt.spotLightMap.value=ct.state.spotLightMap,kt.pointShadowMap.value=ct.state.pointShadowMap,kt.pointShadowMatrix.value=ct.state.pointShadowMatrix),_t.currentProgram=jt,_t.uniformsList=null,jt}function pr(N){if(N.uniformsList===null){const ot=N.currentProgram.getUniforms();N.uniformsList=xa.seqWithValue(ot.seq,N.uniforms)}return N.uniformsList}function si(N,ot){const mt=Dt.get(N);mt.outputColorSpace=ot.outputColorSpace,mt.batching=ot.batching,mt.batchingColor=ot.batchingColor,mt.instancing=ot.instancing,mt.instancingColor=ot.instancingColor,mt.instancingMorph=ot.instancingMorph,mt.skinning=ot.skinning,mt.morphTargets=ot.morphTargets,mt.morphNormals=ot.morphNormals,mt.morphColors=ot.morphColors,mt.morphTargetsCount=ot.morphTargetsCount,mt.numClippingPlanes=ot.numClippingPlanes,mt.numIntersection=ot.numClipIntersection,mt.vertexAlphas=ot.vertexAlphas,mt.vertexTangents=ot.vertexTangents,mt.toneMapping=ot.toneMapping}function mr(N,ot,mt,_t,ct){ot.isScene!==!0&&(ot=Mt),$.resetTextureUnits();const Et=ot.fog,Ct=_t.isMeshStandardMaterial?ot.environment:null,Nt=A===null?x.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Ss,It=(_t.isMeshStandardMaterial?q:K).get(_t.envMap||Ct),qt=_t.vertexColors===!0&&!!mt.attributes.color&&mt.attributes.color.itemSize===4,jt=!!mt.attributes.tangent&&(!!_t.normalMap||_t.anisotropy>0),kt=!!mt.morphAttributes.position,le=!!mt.morphAttributes.normal,xe=!!mt.morphAttributes.color;let Ne=lr;_t.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Ne=x.toneMapping);const we=mt.morphAttributes.position||mt.morphAttributes.normal||mt.morphAttributes.color,Ee=we!==void 0?we.length:0,Wt=Dt.get(_t),Pe=m.state.lights;if(J===!0&&(V===!0||N!==M)){const cn=N===M&&_t.id===v;j.setState(_t,N,cn)}let fe=!1;_t.version===Wt.__version?(Wt.needsLights&&Wt.lightsStateVersion!==Pe.state.version||Wt.outputColorSpace!==Nt||ct.isBatchedMesh&&Wt.batching===!1||!ct.isBatchedMesh&&Wt.batching===!0||ct.isBatchedMesh&&Wt.batchingColor===!0&&ct.colorTexture===null||ct.isBatchedMesh&&Wt.batchingColor===!1&&ct.colorTexture!==null||ct.isInstancedMesh&&Wt.instancing===!1||!ct.isInstancedMesh&&Wt.instancing===!0||ct.isSkinnedMesh&&Wt.skinning===!1||!ct.isSkinnedMesh&&Wt.skinning===!0||ct.isInstancedMesh&&Wt.instancingColor===!0&&ct.instanceColor===null||ct.isInstancedMesh&&Wt.instancingColor===!1&&ct.instanceColor!==null||ct.isInstancedMesh&&Wt.instancingMorph===!0&&ct.morphTexture===null||ct.isInstancedMesh&&Wt.instancingMorph===!1&&ct.morphTexture!==null||Wt.envMap!==It||_t.fog===!0&&Wt.fog!==Et||Wt.numClippingPlanes!==void 0&&(Wt.numClippingPlanes!==j.numPlanes||Wt.numIntersection!==j.numIntersection)||Wt.vertexAlphas!==qt||Wt.vertexTangents!==jt||Wt.morphTargets!==kt||Wt.morphNormals!==le||Wt.morphColors!==xe||Wt.toneMapping!==Ne||Wt.morphTargetsCount!==Ee)&&(fe=!0):(fe=!0,Wt.__version=_t.version);let Tn=Wt.currentProgram;fe===!0&&(Tn=Ue(_t,ot,ct));let $r=!1,An=!1,Os=!1;const De=Tn.getUniforms(),Gn=Wt.uniforms;if(Lt.useProgram(Tn.program)&&($r=!0,An=!0,Os=!0),_t.id!==v&&(v=_t.id,An=!0),$r||M!==N){Lt.buffers.depth.getReversed()&&N.reversedDepth!==!0&&(N._reversedDepth=!0,N.updateProjectionMatrix()),De.setValue(B,"projectionMatrix",N.projectionMatrix),De.setValue(B,"viewMatrix",N.matrixWorldInverse);const _n=De.map.cameraPosition;_n!==void 0&&_n.setValue(B,dt.setFromMatrixPosition(N.matrixWorld)),Ot.logarithmicDepthBuffer&&De.setValue(B,"logDepthBufFC",2/(Math.log(N.far+1)/Math.LN2)),(_t.isMeshPhongMaterial||_t.isMeshToonMaterial||_t.isMeshLambertMaterial||_t.isMeshBasicMaterial||_t.isMeshStandardMaterial||_t.isShaderMaterial)&&De.setValue(B,"isOrthographic",N.isOrthographicCamera===!0),M!==N&&(M=N,An=!0,Os=!0)}if(ct.isSkinnedMesh){De.setOptional(B,ct,"bindMatrix"),De.setOptional(B,ct,"bindMatrixInverse");const cn=ct.skeleton;cn&&(cn.boneTexture===null&&cn.computeBoneTexture(),De.setValue(B,"boneTexture",cn.boneTexture,$))}ct.isBatchedMesh&&(De.setOptional(B,ct,"batchingTexture"),De.setValue(B,"batchingTexture",ct._matricesTexture,$),De.setOptional(B,ct,"batchingIdTexture"),De.setValue(B,"batchingIdTexture",ct._indirectTexture,$),De.setOptional(B,ct,"batchingColorTexture"),ct._colorsTexture!==null&&De.setValue(B,"batchingColorTexture",ct._colorsTexture,$));const Wn=mt.morphAttributes;if((Wn.position!==void 0||Wn.normal!==void 0||Wn.color!==void 0)&&ut.update(ct,mt,Tn),(An||Wt.receiveShadow!==ct.receiveShadow)&&(Wt.receiveShadow=ct.receiveShadow,De.setValue(B,"receiveShadow",ct.receiveShadow)),_t.isMeshGouraudMaterial&&_t.envMap!==null&&(Gn.envMap.value=It,Gn.flipEnvMap.value=It.isCubeTexture&&It.isRenderTargetTexture===!1?-1:1),_t.isMeshStandardMaterial&&_t.envMap===null&&ot.environment!==null&&(Gn.envMapIntensity.value=ot.environmentIntensity),An&&(De.setValue(B,"toneMappingExposure",x.toneMappingExposure),Wt.needsLights&&Za(Gn,Os),Et&&_t.fog===!0&&Z.refreshFogUniforms(Gn,Et),Z.refreshMaterialUniforms(Gn,_t,G,X,m.state.transmissionRenderTarget[N.id]),xa.upload(B,pr(Wt),Gn,$)),_t.isShaderMaterial&&_t.uniformsNeedUpdate===!0&&(xa.upload(B,pr(Wt),Gn,$),_t.uniformsNeedUpdate=!1),_t.isSpriteMaterial&&De.setValue(B,"center",ct.center),De.setValue(B,"modelViewMatrix",ct.modelViewMatrix),De.setValue(B,"normalMatrix",ct.normalMatrix),De.setValue(B,"modelMatrix",ct.matrixWorld),_t.isShaderMaterial||_t.isRawShaderMaterial){const cn=_t.uniformsGroups;for(let _n=0,Ka=cn.length;_n<Ka;_n++){const gr=cn[_n];Tt.update(gr,Tn),Tt.bind(gr,Tn)}}return Tn}function Za(N,ot){N.ambientLightColor.needsUpdate=ot,N.lightProbe.needsUpdate=ot,N.directionalLights.needsUpdate=ot,N.directionalLightShadows.needsUpdate=ot,N.pointLights.needsUpdate=ot,N.pointLightShadows.needsUpdate=ot,N.spotLights.needsUpdate=ot,N.spotLightShadows.needsUpdate=ot,N.rectAreaLights.needsUpdate=ot,N.hemisphereLights.needsUpdate=ot}function Vn(N){return N.isMeshLambertMaterial||N.isMeshToonMaterial||N.isMeshPhongMaterial||N.isMeshStandardMaterial||N.isShadowMaterial||N.isShaderMaterial&&N.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(N,ot,mt){const _t=Dt.get(N);_t.__autoAllocateDepthBuffer=N.resolveDepthBuffer===!1,_t.__autoAllocateDepthBuffer===!1&&(_t.__useRenderToTexture=!1),Dt.get(N.texture).__webglTexture=ot,Dt.get(N.depthTexture).__webglTexture=_t.__autoAllocateDepthBuffer?void 0:mt,_t.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(N,ot){const mt=Dt.get(N);mt.__webglFramebuffer=ot,mt.__useDefaultFramebuffer=ot===void 0};const Fs=B.createFramebuffer();this.setRenderTarget=function(N,ot=0,mt=0){A=N,w=ot,T=mt;let _t=!0,ct=null,Et=!1,Ct=!1;if(N){const It=Dt.get(N);if(It.__useDefaultFramebuffer!==void 0)Lt.bindFramebuffer(B.FRAMEBUFFER,null),_t=!1;else if(It.__webglFramebuffer===void 0)$.setupRenderTarget(N);else if(It.__hasExternalTextures)$.rebindTextures(N,Dt.get(N.texture).__webglTexture,Dt.get(N.depthTexture).__webglTexture);else if(N.depthBuffer){const kt=N.depthTexture;if(It.__boundDepthTexture!==kt){if(kt!==null&&Dt.has(kt)&&(N.width!==kt.image.width||N.height!==kt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");$.setupDepthRenderbuffer(N)}}const qt=N.texture;(qt.isData3DTexture||qt.isDataArrayTexture||qt.isCompressedArrayTexture)&&(Ct=!0);const jt=Dt.get(N).__webglFramebuffer;N.isWebGLCubeRenderTarget?(Array.isArray(jt[ot])?ct=jt[ot][mt]:ct=jt[ot],Et=!0):N.samples>0&&$.useMultisampledRTT(N)===!1?ct=Dt.get(N).__webglMultisampledFramebuffer:Array.isArray(jt)?ct=jt[mt]:ct=jt,L.copy(N.viewport),P.copy(N.scissor),C=N.scissorTest}else L.copy(et).multiplyScalar(G).floor(),P.copy(ft).multiplyScalar(G).floor(),C=z;if(mt!==0&&(ct=Fs),Lt.bindFramebuffer(B.FRAMEBUFFER,ct)&&_t&&Lt.drawBuffers(N,ct),Lt.viewport(L),Lt.scissor(P),Lt.setScissorTest(C),Et){const It=Dt.get(N.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+ot,It.__webglTexture,mt)}else if(Ct){const It=ot;for(let qt=0;qt<N.textures.length;qt++){const jt=Dt.get(N.textures[qt]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+qt,jt.__webglTexture,mt,It)}}else if(N!==null&&mt!==0){const It=Dt.get(N.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,It.__webglTexture,mt)}v=-1},this.readRenderTargetPixels=function(N,ot,mt,_t,ct,Et,Ct,Nt=0){if(!(N&&N.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let It=Dt.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&Ct!==void 0&&(It=It[Ct]),It){Lt.bindFramebuffer(B.FRAMEBUFFER,It);try{const qt=N.textures[Nt],jt=qt.format,kt=qt.type;if(!Ot.textureFormatReadable(jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ot.textureTypeReadable(kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ot>=0&&ot<=N.width-_t&&mt>=0&&mt<=N.height-ct&&(N.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Nt),B.readPixels(ot,mt,_t,ct,lt.convert(jt),lt.convert(kt),Et))}finally{const qt=A!==null?Dt.get(A).__webglFramebuffer:null;Lt.bindFramebuffer(B.FRAMEBUFFER,qt)}}},this.readRenderTargetPixelsAsync=async function(N,ot,mt,_t,ct,Et,Ct,Nt=0){if(!(N&&N.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let It=Dt.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&Ct!==void 0&&(It=It[Ct]),It)if(ot>=0&&ot<=N.width-_t&&mt>=0&&mt<=N.height-ct){Lt.bindFramebuffer(B.FRAMEBUFFER,It);const qt=N.textures[Nt],jt=qt.format,kt=qt.type;if(!Ot.textureFormatReadable(jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ot.textureTypeReadable(kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const le=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,le),B.bufferData(B.PIXEL_PACK_BUFFER,Et.byteLength,B.STREAM_READ),N.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Nt),B.readPixels(ot,mt,_t,ct,lt.convert(jt),lt.convert(kt),0);const xe=A!==null?Dt.get(A).__webglFramebuffer:null;Lt.bindFramebuffer(B.FRAMEBUFFER,xe);const Ne=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Kp(B,Ne,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,le),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,Et),B.deleteBuffer(le),B.deleteSync(Ne),Et}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(N,ot=null,mt=0){const _t=Math.pow(2,-mt),ct=Math.floor(N.image.width*_t),Et=Math.floor(N.image.height*_t),Ct=ot!==null?ot.x:0,Nt=ot!==null?ot.y:0;$.setTexture2D(N,0),B.copyTexSubImage2D(B.TEXTURE_2D,mt,0,0,Ct,Nt,ct,Et),Lt.unbindTexture()};const Uo=B.createFramebuffer(),Xh=B.createFramebuffer();this.copyTextureToTexture=function(N,ot,mt=null,_t=null,ct=0,Et=null){Et===null&&(ct!==0?(_o("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Et=ct,ct=0):Et=0);let Ct,Nt,It,qt,jt,kt,le,xe,Ne;const we=N.isCompressedTexture?N.mipmaps[Et]:N.image;if(mt!==null)Ct=mt.max.x-mt.min.x,Nt=mt.max.y-mt.min.y,It=mt.isBox3?mt.max.z-mt.min.z:1,qt=mt.min.x,jt=mt.min.y,kt=mt.isBox3?mt.min.z:0;else{const Wn=Math.pow(2,-ct);Ct=Math.floor(we.width*Wn),Nt=Math.floor(we.height*Wn),N.isDataArrayTexture?It=we.depth:N.isData3DTexture?It=Math.floor(we.depth*Wn):It=1,qt=0,jt=0,kt=0}_t!==null?(le=_t.x,xe=_t.y,Ne=_t.z):(le=0,xe=0,Ne=0);const Ee=lt.convert(ot.format),Wt=lt.convert(ot.type);let Pe;ot.isData3DTexture?($.setTexture3D(ot,0),Pe=B.TEXTURE_3D):ot.isDataArrayTexture||ot.isCompressedArrayTexture?($.setTexture2DArray(ot,0),Pe=B.TEXTURE_2D_ARRAY):($.setTexture2D(ot,0),Pe=B.TEXTURE_2D),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,ot.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ot.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,ot.unpackAlignment);const fe=B.getParameter(B.UNPACK_ROW_LENGTH),Tn=B.getParameter(B.UNPACK_IMAGE_HEIGHT),$r=B.getParameter(B.UNPACK_SKIP_PIXELS),An=B.getParameter(B.UNPACK_SKIP_ROWS),Os=B.getParameter(B.UNPACK_SKIP_IMAGES);B.pixelStorei(B.UNPACK_ROW_LENGTH,we.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,we.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,qt),B.pixelStorei(B.UNPACK_SKIP_ROWS,jt),B.pixelStorei(B.UNPACK_SKIP_IMAGES,kt);const De=N.isDataArrayTexture||N.isData3DTexture,Gn=ot.isDataArrayTexture||ot.isData3DTexture;if(N.isDepthTexture){const Wn=Dt.get(N),cn=Dt.get(ot),_n=Dt.get(Wn.__renderTarget),Ka=Dt.get(cn.__renderTarget);Lt.bindFramebuffer(B.READ_FRAMEBUFFER,_n.__webglFramebuffer),Lt.bindFramebuffer(B.DRAW_FRAMEBUFFER,Ka.__webglFramebuffer);for(let gr=0;gr<It;gr++)De&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Dt.get(N).__webglTexture,ct,kt+gr),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Dt.get(ot).__webglTexture,Et,Ne+gr)),B.blitFramebuffer(qt,jt,Ct,Nt,le,xe,Ct,Nt,B.DEPTH_BUFFER_BIT,B.NEAREST);Lt.bindFramebuffer(B.READ_FRAMEBUFFER,null),Lt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(ct!==0||N.isRenderTargetTexture||Dt.has(N)){const Wn=Dt.get(N),cn=Dt.get(ot);Lt.bindFramebuffer(B.READ_FRAMEBUFFER,Uo),Lt.bindFramebuffer(B.DRAW_FRAMEBUFFER,Xh);for(let _n=0;_n<It;_n++)De?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Wn.__webglTexture,ct,kt+_n):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Wn.__webglTexture,ct),Gn?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,cn.__webglTexture,Et,Ne+_n):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,cn.__webglTexture,Et),ct!==0?B.blitFramebuffer(qt,jt,Ct,Nt,le,xe,Ct,Nt,B.COLOR_BUFFER_BIT,B.NEAREST):Gn?B.copyTexSubImage3D(Pe,Et,le,xe,Ne+_n,qt,jt,Ct,Nt):B.copyTexSubImage2D(Pe,Et,le,xe,qt,jt,Ct,Nt);Lt.bindFramebuffer(B.READ_FRAMEBUFFER,null),Lt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Gn?N.isDataTexture||N.isData3DTexture?B.texSubImage3D(Pe,Et,le,xe,Ne,Ct,Nt,It,Ee,Wt,we.data):ot.isCompressedArrayTexture?B.compressedTexSubImage3D(Pe,Et,le,xe,Ne,Ct,Nt,It,Ee,we.data):B.texSubImage3D(Pe,Et,le,xe,Ne,Ct,Nt,It,Ee,Wt,we):N.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,Et,le,xe,Ct,Nt,Ee,Wt,we.data):N.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,Et,le,xe,we.width,we.height,Ee,we.data):B.texSubImage2D(B.TEXTURE_2D,Et,le,xe,Ct,Nt,Ee,Wt,we);B.pixelStorei(B.UNPACK_ROW_LENGTH,fe),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Tn),B.pixelStorei(B.UNPACK_SKIP_PIXELS,$r),B.pixelStorei(B.UNPACK_SKIP_ROWS,An),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Os),Et===0&&ot.generateMipmaps&&B.generateMipmap(Pe),Lt.unbindTexture()},this.initRenderTarget=function(N){Dt.get(N).__webglFramebuffer===void 0&&$.setupRenderTarget(N)},this.initTexture=function(N){N.isCubeTexture?$.setTextureCube(N,0):N.isData3DTexture?$.setTexture3D(N,0):N.isDataArrayTexture||N.isCompressedArrayTexture?$.setTexture2DArray(N,0):$.setTexture2D(N,0),Lt.unbindTexture()},this.resetState=function(){w=0,T=0,A=null,Lt.reset(),ht.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Si}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=pe._getDrawingBufferColorSpace(t),e.unpackColorSpace=pe._getUnpackColorSpace()}}const Or=Math.PI*2,Xs=(n=0,t=0,e=0)=>new it(n,t,e),v_=n=>Math.max(0,Math.min(n,1)),$s=(n,t,e)=>jp.smoothstep(e,n,t);function aa(n){let t=2166136261;for(const e of String(n))t=Math.imul(t^e.charCodeAt(0),16777619);return t>>>0}function xu(n){let t=n>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,t|1);return e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function x_(n){const t=document.createElement("canvas");t.width=t.height=1024;const e=t.getContext("2d"),i=xu(n),r=f=>{const u=Math.min(255,Math.floor(f));return"rgb("+u+","+u+","+u+")"};function s(f,u,g,_,p,m){e.beginPath(),e.strokeStyle=m,e.lineWidth=p,e.moveTo(f,u),e.lineTo(g,_),e.stroke()}function o(f,u,g,_,p,m){e.beginPath(),e.fillStyle=m,e.ellipse(f,u,g,_,p,0,Or),e.fill()}function a(f){const u=[],g=f===2,_=g?40:56;for(let p=0;p<_;p++){const m=p*2.4,S=Math.sqrt(i())*104;u.push([128+Math.cos(m)*S*(g?.79:1),130+Math.sin(m)*S,1-S/104+i()*.76])}u.sort((p,m)=>p[2]-m[2]);for(const[p,m,S]of u){const y=(f===1?12:15)+i()*12,x=146+S*59-(m-128)*.35;for(let E=0;E<32;E++){const w=i()*Or,T=Math.sqrt(i())*y,A=T*Math.cos(w),v=T*Math.sin(w)*(g?1.4:1),M=r(x-v*1.34+i()*109-35);o(p+A,m+v,2+i()*6,1.1+i()*3,g?1.1+i()*.96:w,M)}}}function c(f){s(128,250,128,14,3,r(171));for(const u of[-1,1])for(let g=0;g<14;g++){const _=246-15*g-i()*11,p=u*(.6+.4*i())*(15+100*Math.sin(.35+_*.0086))*(.26+.74*_/220),m=-(_*.23+i()*19);s(128,_,128+p,_+m,f?1.7:3.2,r(183));const S=i()*107+146;for(let y=0;y<10;y++){const x=y/10,E=128+p*x,w=_+m*x,T=u*(6+i()*10),A=-i()*(1-x)*35-6;if(f){y%3===0&&s(E,w,E+T,w+A,1.1,r(210));continue}s(E,w,E+T,w+A,3.1,r(S-30+x*48));for(let v=0;v<7;v++){const M=v/7,L=E+T*M,P=w+A*M;s(L,P,L+u*(i()*20-8),P-i()*14,1+i()*1.7,r(S+M*34+i()*54-21))}}}}function l(f,u,g,_,p,m){const S=f+Math.cos(g)*_,y=u+Math.sin(g)*_;if(s(f,u,S,y,p,r(168+i()*85)),m>0)for(const x of[-1,1])l(S,y,g+x*(.16+i()*.78),_*(.62+i()*.21),p*.81,m-1)}function d(f){e.fillStyle=r(196),e.fillRect(0,0,256,256);for(let u=0;u<950;u++){const g=i()*256,_=i()*256;s(g,_,g+i()*9-4.5,_+i()*64,i()*7+.32,r(128+i()*122))}if(f)for(let u=0;u<95;u++){const g=i()*256,_=i()*256;s(g,_,g+i()*48,_+i()*5-2,i()*4+.5,r(32+i()*99))}}e.lineCap="round";for(let f=0;f<16;f++)e.save(),e.translate(f%4*256,Math.floor(f/4)*256),e.beginPath(),e.rect(3,3,250,250),e.clip(),f===6||f===7?d(f===7):f%8===3||f%8===4?c(f>7):f>7?(l(128,251,-1.55,65,6.4,6),l(128,209,-2.23,44,4.7,5),l(128,198,-.93,43,3.9,5)):a(f),e.restore();const h=new uu(t);return h.anisotropy=2,h.colorSpace=hn,h}function M_(n,t){const e=xu(t),i=n==="pine",r=n==="birch",s=n==="apple",o=n==="bush",a=[],c=[],l=[],d=[],h=[],f=[],u=E=>Xs(Math.cos(E),0,Math.sin(E)),g=new Ft(r?14868422:i?7755580:8808265);function _(E,w,T,A,v,M,L){a.push(E.x,E.y,E.z),c.push(w.x,w.y,w.z),l.push(T.r,T.g,T.b);const P=L<0?.042:.013;d.push((A%4+P+v*(1-P*2))/4,1-(Math.floor(A/4)+1-P-M*(1-P*2))/4),h.push(L)}function p(E,w,T,A,v){const M=a.length/3,L=w.clone().sub(E).normalize(),P=Xs(1,0,0).cross(L).normalize(),C=L.clone().cross(P);for(let U=0;U<=v;U++){const I=P.clone().multiplyScalar(Math.cos(U*Or/v)).addScaledVector(C,Math.sin(U*Or/v));if(_(E.clone().addScaledVector(I,T),I,g,r?7:6,U/v,0,-1),_(w.clone().addScaledVector(I,A),I,g,r?7:6,U/v,1,-1),U<v){const D=M+U*2;f.push(D,D+2,D+1,D+2,D+3,D+1)}}}function m(E,w,T,A,v,M,L=e()){const P=a.length/3;for(const[C,U]of[[0,0],[1,0],[1,1],[0,1]]){const I=w.clone().multiplyScalar(C-.5).addScaledVector(T,U-.5),D=E.clone().addScaledVector(w,C-.5).addScaledVector(T,U),X=M.clone().addScaledVector(I.normalize(),.68).normalize(),G=v*(U?1.21:.61);_(D,X,new Ft(G,G,G),A,C,U,L)}f.push(P,P+1,P+2,P,P+2,P+3)}const S=u(e()*Or).multiplyScalar(i?.025:.075),y=E=>Xs(0,E,0).addScaledVector(S,E);if(!o){const E=i?.022:r?.017:.037;p(y(-.068),y(.105),E*1.66,E,5),p(y(.105),y(.49),E,E*.63,5),p(y(.49),y(i?.97:.86),E*.63,.003,4)}if(i){const E=.19+e()*.077,w=.13+e()*.13;for(let T=0;T<52;T++){const A=T/52,v=T*2.39996+e()*.41,M=w+A*(.945-w),L=E*(1.17-A)*(.76+e()*.46),P=u(v).multiplyScalar(L);P.y=(A*.76-.75+e()*.77)*.18;const C=u(v+Math.PI*.5).multiplyScalar(L*1.27+.072);C.y=(e()-.5)*.31*(1.3-A);const U=u(v).setY(.52+A*.81).normalize();m(y(M),C,P,e()<.5?3:4,.8+e()*.35+A*.39,U)}for(let T=0;T<13;T++){const A=(T+.5)/13,v=T*2.4,M=u(v).multiplyScalar((1-A)*E*.81).setY(.16);m(y(w+(.77-w)*A),u(v+1.571).multiplyScalar(.24-.11*A),M,4,.89,u(v).setY(.67).normalize())}for(let T=0;T<3;T++)m(y(.805),u(T*1.047).multiplyScalar(.119),Xs(0,.2,0),4,1.08,Xs(0,1,0))}else{const E=o?5:r?8:10,w=o?.56:r?.133:s?.3:.269;for(let T=0;T<E;T++){const A=T/(E-1),v=T*2.4+e()*.62,M=w*(.8+e()*.41)*Math.sqrt(1-A*A),L=(o?.37:r?.415:.49)+A*(o?.29:r?.456:.32),P=y(L).addScaledVector(u(v),M),C=(o?.37:r?.155:s?.246:.217)*(.85+.31*e()),U=P.clone().addScaledVector(u(v),-M*.23);U.y-=C*.48,o||p(y(L-.21),U,(r?.009:.016)*(1-A*.6),.004,3);const I=u(v).setY(A*1.7+.11).normalize(),D=o?3:4;for(let X=0;X<D;X++){const G=v+X*Or/D+e()*.52,nt=P.clone().addScaledVector(u(G),C*(.42+e()*.49));nt.y+=C*(X===0?1:.11+e()*.77);const k=u(G+1.571).multiplyScalar(C*(1.42+e()*.57));k.y=(e()-.5)*C*1.4;const et=U.clone().addScaledVector(u(G),-C*.27);et.y-=C*.29;const ft=I.clone().addScaledVector(u(G),.56).normalize();m(et,k,nt.clone().sub(et),r?2:Math.floor(e()*2),.67+e()*.31+A*.31,ft)}}}const x=new Re;for(const[E,w,T]of[["position",a,3],["normal",c,3],["uv",d,2],["color",l,3],["rank",h,1]])x.setAttribute(E,new ne(w,T));return x.setIndex(f),x.computeBoundingSphere(),x}function y_(n){n.vertexShader=`attribute float rank; attribute vec3 phenology;
`+n.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
    bool dormant = rank>=0. && rank<phenology.x;
    if (dormant) vMapUv.y-=0.5;`).replace("#include <color_vertex>",`#include <color_vertex>
    if (rank<0.) vColor.rgb = color.rgb;
    else {
      if (dormant) vColor.rgb = vec3(.205,.137,.091);
      else if (rank>.15) vColor.rgb = mix(vColor.rgb, vec3(1.,.72,.62)*color.rgb,phenology.z);
      float snow = phenology.y * smoothstep(-.32,.76,normal.y);
      vColor.rgb = mix(vColor.rgb,vec3(.83,.906,.98)*color.rgb,snow);
    }`),n.fragmentShader=n.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
    #ifdef DOUBLE_SIDED
      normal *= faceDirection;
    #endif`)}const Ic={pine:[8296030,5406037,6647625,4218196],oak:[10203980,6915392,14383405,7815714],birch:[11716953,9021510,16037434,9527861],apple:[9808469,7836728,12223022,8079402],bush:[10399309,7440953,12149798,7033137]};for(const n of Object.values(Ic))for(let t=0;t<n.length;t++)n[t]=new Ft(n[t]);const b_=new Ft(8676150);function S_(n,t){const e=aa(t),i=x_(e),r={map:i,alphaTest:.35,side:je},s=new Wd({...r,vertexColors:!0}),o=new Xd({...r,depthPacking:Dd});s.onBeforeCompile=o.onBeforeCompile=y_;const a={},c=new Ve,l=new Ft;for(const[_,p]of Object.entries({pine:3,oak:3,birch:2,apple:1,bush:1}))a[_]=Array.from({length:p},(m,S)=>({geometry:M_(_,e^aa(_+S)),capacity:0,trees:[],mesh:null}));const d=Object.values(a).flat();function h(_){_.mesh&&(n.remove(_.mesh),_.mesh.dispose(),_.mesh=null)}function f(_){h(_),_.capacity=Math.ceil(_.trees.length*1.4)+8,_.geometry.setAttribute("phenology",new Aa(new Float32Array(_.capacity*3),3));const p=_.mesh=new Ha(_.geometry,s,_.capacity);p.name="林木",p.castShadow=p.receiveShadow=!0,p.customDepthMaterial=o,p.raycast=()=>{},n.add(p)}function u(_,p=0,m=0){for(const S of d)S.trees.length=0;for(const S of _){if(S.size<=0)continue;const y=a[S.kind]||a.oak;y[aa(S.id)%y.length].trees.push(S)}for(const S of d){const y=S.trees.length;y>S.capacity&&f(S);const x=S.mesh;if(!x||(x.visible=y>0,x.count=y,!y))continue;const E=S.geometry.getAttribute("phenology");for(let w=0;w<y;w++){const T=S.trees[w],A=xu(aa(T.id)^e),v=T.kind,M=v==="pine",L=v_(T.health??1),P=T.size*(.84+A()*.37);c.position.set(T.x,T.y,T.z),c.rotation.set((A()-.5)*.081,A()*Or,(A()-.5)*.085),c.scale.set(P,T.size,P*(.84+A()*.27)),c.updateMatrix(),x.setMatrixAt(w,c.matrix);const C=(p+4+(A()-.5)*.29)%4,U=Ic[v]||Ic.oak,I=Math.floor(C);l.copy(U[I]).lerp(U[(I+1)%4],$s(.36,.94,C-I)),l.offsetHSL((A()-.5)*(M?.055:.076),A()*.13-.065,A()*.093-.04),l.lerp(b_,1-L),x.setColorAt(w,l);const D=M?0:$s(2.3,2.97,C)*(1-$s(3.59,3.86,C)),X=Math.max(D,1-$s(.14,.74,L)),G=v==="apple"?(1-$s(.18,.61,Math.min(C,4-C)))*L:0;E.setXYZ(w,X,m*(.81+.19*A()),G)}x.instanceMatrix.needsUpdate=x.instanceColor.needsUpdate=E.needsUpdate=!0,x.computeBoundingSphere()}}function g(){for(const _ of d)h(_),_.geometry.dispose();i.dispose(),s.dispose(),o.dispose()}return{update:u,dispose:g}}const{PI:kr,cos:zr,sin:jn,floor:vi,hypot:eh,atan2:Uc,max:Ca,min:As,sqrt:E_}=Math,La=2*kr,Nn=[-1,1],he=0,Nc=1,fs=2,Xe=3,Yf=4,In=13745825,gi=14930869,Fn=11576463,Fc=8944745,sr=3946547,nr=7882284,vo=15053147,Pa=16767878,Oc=11673140,T_=16762215,zc=2235675,nh=(n,t,e)=>n+(t-n)*e;function ih(n){let t=21377;for(const e of String(n))t=Math.imul(t,33)^e.charCodeAt();return()=>(t^=t<<13,t^=t>>>17,t^=t<<5,(t>>>0)/4294967296)}let Ma,Bc;function A_(){if(Ma)return;const n=512,t=n*2,e=new Uint8Array(t*t*4),i=ih("quarry"),r=(a,c,l)=>{if(a<0||a>=t||c<0||c>=t)return;const d=4*(a+c*t);e[d]=e[d+1]=e[d+2]=As(255,Ca(0,l)),e[d+3]=255};for(const a of[he,Nc])for(let c=0;c<64;c++){let l=-vi(i()*20);for(;l<n;){const d=a?8:10+vi(i()*17),h=216+34*i();for(let f=0;f<d;f++)if(!(l+f<0||l+f>=n))for(let u=0;u<8;u++){const g=f===0||u===0,_=u===7||f===1?16:f===d-1||u===1?-10:0,p=a?8-u*4:_;r(a*n+l+f,c*8+u,h+29*i()-14+(g?-54:p))}l+=d}}const s=Float32Array.from({length:n},()=>i()*46-23);for(let a=0;a<n;a++){const c=vi(jn(a*.08)+1.5*jn(a*.02));for(let l=0;l<n;l++){const d=i()*32-16;r(l,a+n,224+d+s[(l+c+n)%n]-(l%15===0?56:0)),r(l+n,a+n,244+d)}}const o=new Lo(e,t,t);o.minFilter=yi,o.magFilter=yn,o.generateMipmaps=!0,o.anisotropy=4,o.colorSpace=hn,o.needsUpdate=!0,Ma=new hr({map:o,vertexColors:!0,side:je,roughness:.91}),Bc=new ka({vertexColors:!0,side:je}),Ma.userData.shared=Bc.userData.shared=!0}function jf(){return{pos:[],colors:[],uv:[],indices:[]}}function Mu(n){A_();const t=jf(),e=jf(),i=new Ft,r=ih(n),s=T=>T[vi(r()*T.length)],o=(T,A)=>nh(T,A,r());let a=0,c=0,l=0,d=1,h=0;function f(T,A,v,M,L){const P=a,C=c,U=l,I=d,D=h;a+=T*d-v*h,c+=A,l+=T*h+v*d,d=I*zr(M)-D*jn(M),h=D*zr(M)+I*jn(M),L(),a=P,c=C,l=U,d=I,h=D}const u=(T,A)=>eh(A[0]-T[0],A[1]-T[1],A[2]-T[2]);function g(T,A,v,M,L,P=Xe,C=1,U=C){const I=P===Yf?e:t,D=I.pos.length/3,X=.018+P%2*.5,G=.018+(P>=2?.5:0),nt=As(.46,u(T,A)*.06),k=As(.46,u(T,M||v)*.06);i.setHex(L);function et(ft,z,rt,J){I.pos.push(a+d*ft[0]-h*ft[2],c+ft[1],l+h*ft[0]+d*ft[2]),I.colors.push(i.r*J,i.g*J,i.b*J),I.uv.push(z+X,rt+G)}et(T,0,0,C),et(A,nt,0,C),et(v,M?nt:nt/2,k,U),I.indices.push(D,D+1,D+2),M&&(et(M,0,k,U),I.indices.push(D,D+2,D+3))}function _(T,A,v,M,L,P,C,U,I=he,D=1,X=D,G=P,nt=!1){const k=[T,v,L+P/2],et=[A,M,L+P/2],ft=[T,v,L-P/2],z=[A,M,L-P/2],rt=[T,v+C,L+G/2],J=[A,M+C,L+G/2],V=[T,v+C,L-G/2],Q=[A,M+C,L-G/2];g(k,et,J,rt,U,I,D,X),g(z,ft,V,Q,U,I,D,X),g(ft,k,rt,V,U,I,D,X),g(et,z,Q,J,U,I,D,X),g(rt,J,Q,V,U,I,X),nt&&g(ft,z,et,k,U,I,D)}function p(T,A,v,M,L,P,C,U=Xe,I=1,D=I){_(T-M/2,T+M/2,A,A,v,P,L,C,U,I,D)}function m(T,A,v,M,L,P,C=he,U=1,I=U,D=!1){const X=(G,nt,k)=>[jn(La*(G-.5)/L)*nt,k,zr(La*(G-.5)/L)*nt];for(let G=0;G<L;G++){const nt=X(G,v,T),k=X(G+1,v,T),et=X(G+1,M,T+A),ft=X(G,M,T+A);g(nt,k,et,M?ft:null,P,C,U,I),D&&M&&g(ft,et,[0,T+A,0],null,P,C,I)}}function S(T,A,v,M=1){const L=M*o(.9,1.4),P=o(-.6,.6);p(T,A,v,.035*M,.96*M,.035*M,nr),p(T,A+.92*M,v,.07*M,.09*M,.07*M,Pa),f(T,A,v,-Uc(h,d)+.22,()=>{function C(U,I){const D=U/10,X=jn(D*7+P)-jn(P),G=(.37-.18*D)*M,nt=U===10&&I===.5?-.21*M:0;return[D*L+nt,.89*M-.06*D*M+.06*X*M-I*G,.11*X*M]}for(let U=0;U<10;U++)for(let I=0;I<2;I++){const D=I*.5;g(C(U,D+.5),C(U+1,D+.5),C(U+1,D),C(U,D),U===2?Pa:Oc,Xe,.83,1.09)}})}function y(T,A,v,M=1){f(T,A,v,0,()=>{p(0,0,0,.07*M,.58*M,.07*M,sr),m(.53*M,.08*M,.065*M,.15*M,6,vo,Xe),m(.61*M,.24*M,.115*M,.135*M,6,T_,Yf,1.26,1.65),m(.85*M,.13*M,.18*M,.018*M,6,sr,Xe),p(0,.955*M,0,.04*M,.063*M,.04*M,vo)})}function x(T,A,v,M,L,P,C,U){const I=G=>kr*(1-G/C),D=(G,nt,k)=>[T+(A+nt)*zr(G),v+(M+nt)*jn(G),k],X=L/2;for(let G=0;G<C;G++){const nt=I(G),k=I(G+1),et=G===vi(C/2),ft=U*(et?1.34:1),z=et?gi:s([gi,In,13220779,13747376]);g(D(nt,0,-X),D(k,0,-X),D(k,0,X),D(nt,0,X),Fn,he,.51);for(const rt of Nn){const J=rt*X,V=J+rt*(et?.078:.049),Q=D(nt,0,J),dt=D(k,0,J);g(Q,dt,[dt[0],P(dt[0]),J],[Q[0],P(Q[0]),J],In,he,.82,1);const gt=nt-.006,Mt=k+.006;g(D(gt,0,V),D(Mt,0,V),D(Mt,ft,V),D(gt,ft,V),z,Xe,.89,1.07),g(D(gt,ft,V),D(Mt,ft,V),D(Mt,ft,J),D(gt,ft,J),z,Xe,1.03),g(D(gt,0,J),D(Mt,0,J),D(Mt,0,V),D(gt,0,V),Fn,Xe,.63)}}}function E(T,A,v,M,L){const P=s([7634995,5662515,6384937,4677936]);let C=T;for(let U=0;U<L;U++){const I=A-U*.085,D=1-U/L;C+=o(-.068,.068);for(const X of Nn){const G=X*o(.04,.18)*(.35+D),nt=v+M*o(.005,.035);g([C,I,nt],[C+G,I-.02,nt+M*.032],[C+G*.9,I-.15,nt],[C,I-.08,nt],P,Xe,1.08,.6)}}}function w(T){const A=new Ei;A.name=T;for(const v of[t,e]){if(!v.indices.length)continue;const M=new Re;M.setAttribute("position",new ne(v.pos,3)),M.setAttribute("color",new ne(v.colors,3)),M.setAttribute("uv",new ne(v.uv,2)),M.setIndex(v.indices),v===t&&M.computeVertexNormals();const L=new He(M,v===t?Ma:Bc);L.castShadow=L.receiveShadow=v===t,A.add(L)}return A}return{rng:r,pick:s,range:o,frame:f,quad:g,course:_,box:p,drum:m,flag:S,lantern:y,arch:x,ivy:E,finish:w,main:t}}function R_(n,t,e){const{rng:i,pick:r,range:s,frame:o,quad:a,course:c,box:l,drum:d,flag:h,lantern:f,arch:u,ivy:g,finish:_}=Mu("ramparts"+e);function p(E,w){const A=E?.61:s(.59,.76),v=E?2.61:s(2.05,2.6),M=r([In,12761512,13418926]),L=r([3360093,4281962,4675171,3886688]);d(-.86,1.34,A+.24,A+.038,10,Fc,he,.42,.86),d(.38,.13,A+.105,A+.105,10,Fn,he),d(.51,v-.51,A,A,10,M,he,.79,.97),d(v-.25,.09,A+.01,A+.075,10,Fn,he,.78,.96),d(v-.16,.12,A+.075,A+.12,10,In,he,.77,1.08),d(v-.04,.1,A+.12,A+.12,10,M,he,.8,1.05,!0);for(let P=0;P<10;P++)o(0,0,0,La*P/10,()=>{const C=A*zr(kr/10);l(0,v-.32,C+.04,.105,.21,.115,Fn,Xe,.61,.82),(!(P%2)||E)&&(l(0,v-.91,C,.12,.44,.028,Fn,he),l(0,v-.885,C+.016,.052,.37,.016,zc),l(0,v-.68,C+.017,.116,.046,.018,zc)),w||(l(0,v+.055,A-.025,.25,.286,.22,M,he,.85,1),l(0,v+.34,A-.025,.27,.054,.24,gi))});if(w){const P=E?1.65:s(1.15,1.56);d(v+.044,.09,A+.15,A+.18,10,sr,fs,.63,.72),d(v+.134,.25,A+.21,A-.046,10,L,Nc,.8,1),d(v+.383,P-.383,A-.046,.038,10,L,Nc,.8,1.23),d(v+P-.16,.23,.093,.018,10,vo,Xe),(E||i()<.55)&&h(0,v+P,0,E?.84:.69)}else i()<.67&&h(0,v+.06,0,.89)}function m(){u(0,1.2,1.05,.77,1.1,()=>2.37,15,.18);for(const w of Nn){l(w*1.365,-.67,0,.33,3.04,1.1,In,he,.56,.98),l(w*1.29,.99,0,.255,.107,1.1+.11,gi),o(w*1.749,0,0,0,()=>p(!0,!0));for(const T of Nn)f(1.31*w,1.07,T*.582,.62)}l(0,2.31,0,3.14,.135,1.1+.17,gi,he,.82,1.1);for(const w of Nn){for(let A=-2;A<=2;A++)l(A*.505,2.437,w*.44,.285,.29,.29,In,he);const T=w*.66;a([-.154,2.27,T],[.154,2.27,T],[.128,2.048,T],[-.128,2.048,T],Oc),a([-.128,2.048,T],[.128,2.048,T],[0,1.96,T],null,Oc),l(0,2.04,T+w*.006,.03,.201,.019,Pa),l(0,2.143,T+w*.009,.16,.032,.017,Pa)}for(let w=-6;w<=6;w++){const T=w*.156,A=1.05+.77*E_(1-(T/1.2)**2);l(T,A-.16,.26,.043,.22,.055,sr)}}function S(E,w){const T=Uc(w.z-E.z,w.x-E.x),A=eh(w.x-E.x,w.z-E.z),v=E.gate?1.41:-.061,M=A-(w.gate?1.41:-.061);if(M<=v)return;const L=U=>t(E.x+zr(T)*U,E.z+jn(T)*U),P=Ca(1,Math.round((M-v)/.595)),C=(M-v)/P;o(E.x,0,E.z,T,()=>{const U=r([In,12892063,13484462,12497820]);for(let I=0;I<P;I+=2){const D=v+I*C,X=As(M,D+2*C),G=L(D),nt=L(X);if(c(D,X,G-.62,nt-.62,0,.85,.94,Fc,he,.4,.83,.58),c(D,X,G+.296,nt+.296,0,.59,.99,U,he,.69,1,.52),c(D,X,G+1.26,nt+1.26,0,.59,.102,gi,he,.78,1.08,.622),i()<.31){const k=r(Nn);g((D+X)/2,(G+nt)*.5+1.262,.299*k,k,6+vi(i()*10))}}for(let I=0;I<P;I++){const D=v+(I+.5)*C,X=L(D)+1.344,G=C*s(.46,.61);i()<.03||(l(D,X,0,G,.242,.536,U,he,.84,1),l(D,X+.24,0,G+.022,.046,.568,gi))}})}const y=n.length;let x=1+vi(i()*3);for(let E=0;E<y;E++){const w=n[(E+y-1)%y],T=n[E],A=n[(E+1)%y];S(T,A);const v=Uc(A.z-w.z,A.x-w.x);o(T.x,t(T.x,T.z),T.z,v,()=>{T.gate?m():E>=x&&!(w.gate||A.gate)?(p(!1,i()<.68),x=E+2+vi(i()*3)):(c(-.212,.212,-.45,-.45,0,1.055,1.65,Fn,he,.46,.97,.76),l(0,1.193,0,.46,.162,.78,In,he))})}return _("旧城墙")}function w_(n,t,e){const{rng:i,frame:r,course:s,box:o,drum:a,flag:c,lantern:l,arch:d,ivy:h,finish:f}=Mu("crossing"+e),u=n<6?1:n<13?3:5,g=n/2,_=t*.5,p=T=>1.15+.65*zr(kr*T/n),m=T=>p(T)-.17,S=.61,y=.45,x=(n-2*y-(u-1)*S)/(u===1?1:u+.285);let E=-g+y;for(const T of Nn){const A=T*(g-y/2);s(A-y/2,A+y/2,-1.2,-1.2,0,t,p(g)+1.2-.15,Fn,he,.44,1)}for(let T=0;T<u;T++){const A=T===vi(u/2),v=x*(A&&u>1?1.285:1),M=E+v,L=E+v/2,P=As(v*.42,p(L)-.63);if(d(L,v/2,p(L)-.39-P,P,t,m,A?17:13,.164),T<u-1){const C=M+S/2;s(M,M+S,-1.2,-1.2,0,t,m(C)+1.2,Fn,he,.46,.96);for(const U of Nn)r(C,0,U*(_-.041),kr/4,()=>{const I=p(C)-.325;o(0,-1.2,0,.546,I+1.2,.546,Fn,he,.38,.89),o(0,I,0,.591,.096,.591,gi),r(0,I+.095,0,kr/4,()=>a(0,.238,.432,.013,4,In))}),o(C,p(C)+.024,U*(_-.068),.352,.465,.276,In,he),o(C,p(C)+.485,U*(_-.068),.392,.086,.32,gi),(u===3||T%2===0)&&l(C,p(C)+.571,U*(_-.068),.665)}E=M+S}const w=Math.ceil(n/.47);for(let T=0;T<w;T++){const A=nh(-g,g,T/w),v=A+n/w,M=p(A),L=p(v);s(A,v,M-.202,L-.202,0,t+.146,.13,In,he,.81,1.03),s(A,v,M-.078,L-.078,0,t,.078,Fn,he,.72,.96);for(const P of Nn){const C=P*(_-.075);s(A,v,M-.016,L-.016,C,.19,.285,In,he,.76,1),s(A,v,M+.269,L+.269,C,.228,.069,gi,Xe,.87,1.076),i()<.091&&h(A,M-.217,P*(_+.045),P,5+vi(i()*5))}}for(const T of Nn)for(const A of Nn){const v=T*(g-.151),M=A*(_-.054);o(v,1.1,M,.334,.631,.358,In,he),o(v,1.72,M,.384,.094,.402,gi),A===T?c(v,1.809,M,.724):l(v,1.812,M,.811)}return f("灯火石桥")}function C_(n,t,e){const{rng:i,range:r,frame:s,box:o,course:a,drum:c,quad:l,finish:d,main:h}=Mu("dam"+e),f=Ca(6,Math.round(n/.63)),u=n/f,g=Ca(0,As(1,t))*.8,_=vi(f*.4),p=[],m=[];function S(x,E){const w=u*.76;o(x,E-.435,.295,w,.391,.071,zc);for(const T of Nn)o(x+T*w*.535,E-.58,.339,.066,1.12,.085,nr,fs),o(x+T*w*.535,E+.38,.343,.077,.073,.096,sr),o(x+T*w*.296,E-.172,.377,.031,.611,.02,sr),o(x+T*w*.296,E-.115,.386,.041,.045,.02,vo);o(x,E+.52,.341,w+.28,.086,.117,nr,Xe),o(x,E+.388,.349,w+.195,.068,.075,vo,Xe),o(x,E-.199,.332,w,.49,.059,8870708,fs),o(x,E-.207,.346,w+.023,.044,.079,sr);for(let T=0;T<11;T++){const A=x+w*(T/11-.5),v=w/11,M=.88+r(-.046,.046),L=r(.72,1.04),P=(U,I)=>[x+(A+I*v-x)*(1+.36*U*U),E-.231-U*U*E,.318+(.562+.016*jn((T+I)*3.46))*U],C=i()*La;for(let U=0;U<6;U++){const I=U/6,D=(U+1)/6;p.push({i:h.colors.length,phase:C-U*1.29}),l(P(I,0),P(I,1),P(D,1),P(D,0),U>3?14413799:9747386,Xe,L*.72,L*1.1)}s(A,.041,M,r(-.42,.42),()=>{const U=r(.082,.142),I=h.pos.length+1;c(-.114,.168,U*1.38,.027,6,13953499,Xe,.81,1.22,!0),m.push({start:I,end:h.pos.length,phase:C})})}}for(let x=0;x<=f;x++){const E=-n/2+x*u,w=.14+g+r(-.04,.073);for(const A of Nn)s(E,0,A*.236,0,()=>{c(-.91,w+1.27,.099,.087,7,nr,fs,.44,.96,!0),c(w+.236,.06,.092,.092,7,sr,Xe)});if(x===f)break;a(E,E+u,-.87,-.87,0,1.245,.865+g,Fc,he,.37,.92,.51),o(E+u/2,g-.01,0,u,.124,.432,nr,fs,.63,.95);const T=t>.56&&(x===_||x===f-_-1);for(let A=0;A<3;A++){const v=r(.43,.89),M=r(.116,.315);T||s(E+r(0,u),0,v,i()*kr,()=>{c(-.37,.37+M*.45,M*1.4,M*.92,6,Fn,he,.47,.8),c(M*.45,M*.55,M*.92,.235*M,6,Fn,Xe,.7,1,!0)})}t>.47&&(a(E,E+u,w-.071,w-.071,0,.739,.083,nr,fs),a(E,E+u,w+.286,w+.286,-.236,.052,.058,nr,Xe),T?S(E+.5*u,w):x%2===0&&a(E,E+u,w-.149,.064,.338,.08,.097,nr,Xe))}const y=d("上游木石坝");if(p.length){const{position:x,color:E}=y.children[0].geometry.attributes,w=h.pos,T=h.colors;x.setUsage(Es),E.setUsage(Es),y.userData.animate=A=>{for(const v of p){const M=1+.28*jn(A*8+v.phase);for(let L=v.i;L<v.i+12;L++)E.array[L]=T[L]*M}for(const v of m){const M=.034*jn(A*10+v.phase);for(let L=v.start;L<v.end;L+=3)x.array[L]=w[L]+M}E.needsUpdate=x.needsUpdate=!0}}return y}const Cn=n=>new Ft(n),Pn=Math.hypot,Fe=Math.abs,kc=n=>{n&&(n.removeFromParent(),n.traverse(t=>{if(t.geometry&&!t.geometry.userData.shared&&t.geometry.dispose(),t.material)for(const e of[].concat(t.material))e.userData.shared||e.dispose()}))};function L_(n,t){const i=new Uint8Array(1048576);for(let s=0;s<512*512;s++){let o=s%512/512,a=(s/512|0)/512,c=(h,f)=>n(h,f)*.15+n(3.5*h,3.5*f)*.12+n(15*h,15*f)*.13,l=Be(.785+(t()-.5)*.34+c(o*16,a*16),.44,1),d=s*4;i[d]=i[d+1]=i[d+2]=Math.round(255*l),i[d+3]=255}let r=new Lo(i,512,512);return r.needsUpdate=!0,r.wrapS=r.wrapT=uo,r.generateMipmaps=!0,r.minFilter=Sp,r.magFilter=yn,r.anisotropy=8,r}function P_(n,t,e){let{n:i,seed:r,span:s,river:o,paths:a,sites:c,fields:l,wall:d,bridges:h}=t,f=ur(r+828),u=L_(i,f),g=[],_=[],p=0;function m(Y,lt){let ht=Fe(Y-o(lt))-s(lt),Tt=de(19,59,Pn(Y*.92,lt)),F=de(19,41,Pn(Y,lt)),at=1.3+.36*i(Y*.15,lt*.15)+.33*i(Y*.05,lt*.05)+.09*i(Y*.49,lt*.49),xt=Pn((Y+5.5)*.86,lt+5.35);at+=4.05*(1-de(3.2,9.3,xt))+.82*(1-de(5,16,xt)),at+=F*(2.82+2*i(.105*Y,.105*lt)+i(.173*Y,.173*lt)),at+=Tt*(13+11*i(.061*Y,.061*lt)+6*i(.12*Y,.12*lt)+4*i(.22*Y,.22*lt)+2*i(.496*Y,.496*lt)+i(.99*Y,.99*lt)),at+=3*(1-de(1,8,Pn(Y-23,lt+6))),at=Mn(-1.35+ht*.04,at,de(-1.55,1.82+.14*i(Y,lt)+Tt*4,ht));for(let St of h){let yt=Fe(lt-St.z),pt=Fe(Y-St.x);yt<2.6&&pt<St.length*.5+2.5&&(at=Mn(at,1.13,de(1.8,.68,yt)*de(St.length*.5-1.49,St.length*.5-.58,pt)*de(St.length*.5+2.5,St.length*.5,pt)))}return at}for(let Y of t.buildings)Y.pad=m(Y.x,Y.z),Y.type==="keep"&&(Y.pad=5.96);let S=new Map;for(let Y of t.buildings){let lt={...Y,s:Math.sin(Y.rot),c:Math.cos(Y.rot)};for(let ht=Math.floor((Y.x-Y.w-2)/4);ht<=Math.floor((Y.x+Y.w+2)/4);ht++)for(let Tt=Math.floor((Y.z-Y.d-2)/4);Tt<=Math.floor((Y.z+Y.d+2)/4);Tt++){let F=ht+Tt*100;S.has(F)||S.set(F,[]),S.get(F).push(lt)}}const y=[],x=(Y,lt)=>S.get(Math.floor(Y/4)+Math.floor(lt/4)*100)||y,E=(Y,lt,ht)=>Math.max(Fe(Y.c*(lt-Y.x)-Y.s*(ht-Y.z))-Y.w*.5,Fe(Y.s*(lt-Y.x)+Y.c*(ht-Y.z))-Y.d*.5);function w(Y,lt,ht){var Tt;for(let F of g){if(Fe(Y-F.x)>F.r||Fe(lt-F.z)>F.r)continue;let at=Pn(Y-F.x,lt-F.z)/F.r;at<1&&(ht+=(F.kind==="crater"?-1.24:F.kind==="burn"?-.37:F.kind==="cut"?-.18:F.kind==="bloom"?.13:-.09)*(1-de(.09,1,at))*F.life)}for(let F of x(Y,lt))if((Tt=_[F.id])!=null&&Tt.built){let at=E(F,Y,lt);at<1.28&&(ht=Mn(ht,F.pad,de(F.type==="keep"?1.27:.87,.02,at)))}return ht}const T=(Y,lt)=>w(Y,lt,m(Y,lt));function A(Y,lt){for(let ht of h)if(Fe(lt-ht.z)<ht.width*.55&&Fe(Y-ht.x)<ht.length*.5)return 1.16+.65*Math.cos(Math.PI*(Y-ht.x)/ht.length);return Math.max(.01,T(Y,lt))}const v=e?3.4:5.6,M=e?354:558;let L=new dr(1,1,M,M).rotateX(-Math.PI/2),P=L.attributes.position,C=P.count,U=new Float32Array(C),I=new en(new Float32Array(C*3),3),D=new Float32Array(C*3);L.setAttribute("color",I);const X=Y=>{let lt=Y*M/v;return lt+Math.sign(lt)*Math.pow(Math.max(Fe(lt)-34,0),2)*.156};for(let Y=0;Y<C;Y++){let lt=X(P.getX(Y)),ht=X(P.getZ(Y));U[Y]=m(lt,ht),P.setXYZ(Y,lt,U[Y],ht),D[3*Y]=i(lt*.205,ht*.205)*.34+i(lt*.07,ht*.07)*.38+i(lt*.88,ht*.88)*.14+f()*.11+.43,D[3*Y+1]=Fe(lt-o(ht))-s(ht)+.18*i(lt*1.4,ht*1.4),D[3*Y+2]=.98+i(lt*1.43,ht*1.43)*.085+(f()-.5)*.14}const G=document.createElement("canvas"),nt=e?1536:3072;G.width=G.height=nt;const k=G.getContext("2d",{willReadFrequently:!0}),et=nt/92;k.setTransform(et,0,0,et,nt/2,nt/2);let ft=new uu(G);ft.flipY=!1,ft.anisotropy=8;let z={value:0},rt=new hr({map:u,bumpMap:u,bumpScale:.063,roughness:.96,vertexColors:!0});rt.onBeforeCompile=Y=>{Y.uniforms.art={value:ft},Y.uniforms.frost=z,Y.vertexShader=`varying vec2 vGround;
`+Y.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vGround=position.xz/92.+.5;`),Y.fragmentShader=`uniform sampler2D art; uniform float frost; varying vec2 vGround;
`+Y.fragmentShader.replace("#include <color_fragment>",`
   #include <color_fragment>
   vec4 tile=texture2D(art,vGround);
   vec3 grain=texture2D(map,vMapUv).rgb;
   tile.rgb=mix(tile.rgb,vec3(.83,.87,.87),frost*smoothstep(.22,.79,tile.r)*.77);
   diffuseColor.rgb=mix(diffuseColor.rgb,pow(tile.rgb,vec3(2.15))*grain,tile.a);`)};const J=new He(L,rt);J.receiveShadow=J.castShadow=!0,n.add(J);for(let Y=0;Y<C;Y++)L.attributes.uv.setXY(Y,P.getX(Y)/12,P.getZ(Y)/12);let V=[],Q=S_(n,r),dt={},gt=0;function Mt(Y,lt,ht,Tt){let F=gt++,at=m(Y,lt);at<.44||a.some(xt=>xt.arr.some(St=>(St.x-Y)**2+(St.z-lt)**2<(xt.width*.52+.37)**2))||d.some(xt=>Pn(Y-xt.x,lt-xt.z)<1.8)||l.some(xt=>Fe(Y-xt.x)<xt.w*.6&&Fe(lt-xt.z)<xt.d*.6)||x(Y,lt).some(xt=>xt.built&&E(xt,Y,lt)<.58)||V.push({id:F,x:Y,z:lt,kind:ht,h:Tt,rest:at,age:f()*1.38})}for(let Y=0;Y<3100;Y++){let lt=f()*6.283,ht=14+Math.pow(f(),.92)*40,Tt=-2+ht*Math.sin(lt),F=ht*Math.cos(lt);if(i(Tt*.145,F*.145)+.68*f()<.04||Pn(Tt,F-32)<15&&f()<.6)continue;let at=f()<.5+.31*i(Tt*.099,F*.099)+.17*de(20,42,ht)?"pine":f()<.39?"birch":"oak";Mt(Tt,F,at,(at==="pine"?3.9:3)*(.49+f()*.92)*(.8+.45*de(19,33,ht)))}for(let Y=0;Y<305;Y++){let lt=f()*34-20,ht=f()*28-14;Mt(lt,ht,f()<.33?"apple":f()<.39?"pine":"oak",1.48+f()*1.92)}for(let Y=0;Y<800;Y++){let lt=f()*69-34,ht=f()*62-31;Y<300&&(lt=o(ht)+(s(ht)+f()*1.87+.2)*(f()<.5?-1:1)),Mt(lt,ht,"bush",.34+.78*f())}function Rt(){const Y=ur(r+1);k.clearRect(-46,-46,92,92);function lt(F,at){k.save(),k.translate(F.x,F.z),k.rotate(F.a||-F.rot||0),at(),k.restore()}function ht(F,at,xt){k.beginPath(),F.forEach(St=>k.lineTo(St.x,St.z)),k.strokeStyle=at,k.lineJoin=k.lineCap="round",k.lineWidth=xt,k.stroke()}for(let F of l)lt(F,()=>{k.fillStyle=["#c4994c","#ae7b4a","#abb349","#eac362"][F.code*4|0],k.fillRect(-F.w/2,-F.d/2,F.w,F.d);for(let at=-F.w/2;at<F.w/2;at+=.21){k.fillStyle="rgba(66,39,15,.46)",k.fillRect(at,-F.d/2,.067,F.d);for(let xt=-F.d/2;xt<F.d/2;xt+=.06)k.fillStyle=Y()>.5?"rgba(255,241,130,.55)":"rgba(63,44,15,.23)",k.fillRect(at+.068+Y()*.04,xt,.09,.05)}});for(let F of _)F.built&&lt(F,()=>{let at=F.w,xt=F.d;k.fillStyle="#998567",k.fillRect(-at/2-.25,-xt/2-.25,at+.5,xt+.58);let St=null,yt=100;for(let pt of a)for(let At of pt.arr){let Pt=At.x-F.x,Yt=At.z-F.z,zt=Pt*Pt+Yt*Yt;zt<yt&&(yt=zt,St=At)}if(yt<22&&St&&F.type!=="keep"){let{x:pt,z:At}=St,Pt=Math.cos(F.rot),Yt=Math.sin(F.rot);ht([{x:0,z:0},{x:Pt*(pt-F.x)-Yt*(At-F.z),z:Yt*(pt-F.x)+Pt*(At-F.z)}],"#baa583",.57)}});for(let F of a){const{arr:at,width:xt}=F;ht(at,"rgba(125,102,70,.48)",xt*1.23),ht(at,"#bdab88",xt);for(let St=1;St<at.length;St++){let yt=at[St-1],pt=at[St],At=pt.x-yt.x,Pt=pt.z-yt.z,Yt=Pn(At,Pt);k.save(),k.translate(yt.x,yt.z),k.rotate(Math.atan2(Pt,At));for(let zt=0;zt<Yt;zt+=.14)for(let Ce=-xt*.66;Ce<xt*.62;Ce+=.19){let Vt=Ce+Y()*.1;k.fillStyle=Fe(Vt)>xt*.48?Y()>.5?"#937c57a0":"#c5b695aa":["#d5bf9d","#d0bf9e","#bea780","#bda37b","#cab18e"][Y()*5|0],k.fillRect(zt,Vt,.134,.12+Y()*.09)}k.restore()}}function Tt(F,at,xt,St,yt){k.save(),k.translate(F,at),k.scale(xt,St);const pt=k.createRadialGradient(0,0,0,0,0,1);pt.addColorStop(0,"rgba(22,20,12,"+yt+")"),pt.addColorStop(1,"rgba(25,24,14,0)"),k.fillStyle=pt,k.fillRect(-1,-1,2,2),k.restore()}for(let F of _)F.built&&lt(F,()=>{Tt(0,0,F.w*.93,F.d*.94,.99);for(let at=-F.w*.5;at<=F.w*.5;at+=.38)for(let xt of[-1,1])Tt(at,xt*F.d*.5,.59,.62,.38)});for(let F of V)F.cleared||Tt(F.x,F.z,F.h*.55,F.h*.52,.65);for(let F=0;F<d.length;F++){let at=d[F],xt=d[(F+1)%d.length];for(let St=0;St<1;St+=.087)Tt(Mn(at.x,xt.x,St),Mn(at.z,xt.z,St),.84,.84,.48)}ft.needsUpdate=!0}let Ut,B,$t="";const Bt=["#77a441","#759543","#bf923f","#928065","#91ab4e"].map(Cn),Ot=["#becd6c","#bdc568","#d99245","#cab493","#d3ce75"].map(Cn),Lt=Cn("#89806a"),ge=Cn("#a79a86"),Dt=Cn("#ceba8e"),$=Cn("#eff6fb"),K=Cn("#568788"),q=Cn("#3b5f34"),R=Cn("#765035"),b=Cn("#281c16"),O=Cn("#b8ee65"),W=Cn("#615331"),Z=new Ft,H=new Ft,tt=new Ft,j=D_(n,t,u),vt=I_(n,t,T,u,e);let bt="",ut=-10;function st(Y,lt=!1){_=Y.buildings,g=Y.scars.map(Vt=>({...Vt,life:1-de(.46,1,(Y.day-Vt.day)/Vt.duration)}));let ht=Y.day%120/30,Tt=Math.floor(ht),F=de(.42,.98,ht%1),at=de(2.81,3.18,ht)*de(4,3.69,ht),xt=Y.pollution*.01,St=_.filter(Vt=>Vt.built).map(Vt=>Vt.id).join(","),yt=St+"|"+g.map(Vt=>Vt.day+Vt.kind).join(),pt=bt!==yt||lt,At=Fe(ut-Y.day)>=3;if(j.change(Y,at),z.value=at,!Ut){Ut=R_(d,T,r),n.add(Ut);for(let[Vt,Ge]of h.entries()){let Te=w_(Ge.length,Ge.width,r+Vt);Te.position.set(Ge.x,0,Ge.z),n.add(Te)}}if((Y.dam!==p||lt)&&(kc(B),p=Y.dam,p>0&&(B=C_(s(-12)*2+4,p,r),B.position.set(c.dam.x,0,-12),n.add(B))),!pt&&!At)return;ut=Y.day,bt=yt,Z.copy(Bt[Tt]).lerp(Bt[Tt+1],F),H.copy(Ot[Tt]).lerp(Ot[Tt+1],F);for(let Vt=0;Vt<C;Vt++){let Ge=P.getX(Vt),Te=P.getZ(Vt);(pt||g.length&&Fe(Ge)<53&&Fe(Te)<47)&&P.setY(Vt,w(Ge,Te,U[Vt]))}P.needsUpdate=!0,L.computeVertexNormals();let Pt=L.attributes.normal;for(let Vt=0;Vt<C;Vt++){let Ge=P.getX(Vt),Te=P.getZ(Vt),wi=P.getY(Vt),$i=Pt.getY(Vt),gn=D[3*Vt],ri=D[3*Vt+1],Ns=D[3*Vt+2];if(tt.copy(Z).lerp(H,Be(gn)).lerp(q,Be(.38-gn)*1.45),tt.lerp(Lt,de(.27,.91,1-$i+.2+gn*.17)).lerp(ge,de(5,16,wi)*.82),ri<1.28&&tt.lerp(Dt,de(1.28,.3,ri)).lerp(K,de(.4,-1,ri)).lerp(W,xt*.77),Fe(Ge)<53&&Fe(Te)<48)for(let Ue of g){if(Fe(Ge-Ue.x)>Ue.r||Fe(Te-Ue.z)>Ue.r)continue;let pr=Pn(Ge-Ue.x,Te-Ue.z)/Ue.r;tt.lerp(Ue.kind==="bloom"?O:Ue.kind==="burn"||Ue.kind==="crater"?b:Ue.kind==="blight"?W:R,de(1,.37,pr+(gn-.5)*.22)*Ue.life)}tt.lerp($,Be((at*.96+de(12,24,wi+gn*4))*de(.26,.85,$i))),tt.multiplyScalar(Ns*(.77+.25*Be($i))),I.setXYZ(Vt,tt.r,tt.g,tt.b)}I.needsUpdate=!0;const Yt=[];let zt=0,Ce=0;for(let Vt of V){let{x:Ge,z:Te,id:wi,h:$i,kind:gn,age:ri}=Vt;if(Vt.cleared=x(Ge,Te).some(Vn=>{var Fs;return((Fs=_[Vn.id])==null?void 0:Fs.built)&&E(Vn,Ge,Te)<.53}),Vt.cleared)continue;let Ue=(gn==="bush"?3:gn==="pine"?15:gn==="birch"?9:18)*120,pr=(Y.day+ri*190+(ri>.95?wi%43*.019*Ue:0))%Ue,si=1-de(Ue-36,Ue,pr)*.92,mr=pr/190;Fe(Ge-o(Te))<s(Te)+4&&(si-=xt*.83),Te<-12&&Vt.rest<.81*p&&(si*=.12);for(let Vn of g)if(!(Pn(Ge-Vn.x,Te-Vn.z)/Vn.r>=1))if(Vn.kind==="bloom")mr+=.3,si+=.25;else if(Vn.kind==="blight")si-=.84*Vn.life;else{let Uo=1-Vn.life;mr=Math.min(mr,Uo),si=Math.min(si,.05+Uo)}let Za=$i*(.24+.76*de(-.18,1,mr));gn!=="bush"&&(si<.25?Ce++:mr>=.95&&zt++),Yt.push({x:Ge,y:w(Ge,Te,Vt.rest)-.045,z:Te,kind:gn,size:Za,id:wi,health:Be(si)})}dt={total:Yt.filter(Vt=>Vt.kind!=="bush").length,mature:zt,dead:Ce},Q.update(Yt,ht,at),($t!==St||lt)&&($t=St,Rt()),vt(at,ht)}return{height:T,walk:A,update:st,stats:()=>dt,animate:Y=>{var lt,ht;j.time.value=Y,(ht=B==null?void 0:(lt=B.userData).animate)==null||ht.call(lt,Y)},floor:J}}function D_(n,{span:t,river:e},i){let r={value:0},s={value:0},o={value:0},a={value:0},c=new dr(1,1,16,1024).rotateX(-Math.PI/2),l=c.attributes.position;for(let f=0;f<l.count;f++){let u=l.getZ(f)*172,g=l.getX(f)*2;c.attributes.uv.setXY(f,g,u),l.setXYZ(f,e(u)+g*(t(u)+1.88),.03,u)}const d=new C0({color:16777215,shininess:88,specular:9296368});d.onBeforeCompile=f=>{Object.assign(f.uniforms,{tm:r,ripples:{value:i},poison:s,level:o,ice:a}),f.vertexShader=`varying vec2 course;uniform float level;
`+f.vertexShader.replace("#include <begin_vertex>",`
  #include <begin_vertex>
  course=uv;
  transformed.y+=level*.8*(1.-smoothstep(-12.12,-11.84,uv.y))*smoothstep(-21.,-17.,uv.y);`),f.fragmentShader=`varying vec2 course;uniform sampler2D ripples; uniform float tm,ice,level,poison;
`+f.fragmentShader.replace("#include <color_fragment>",`
    float a=abs(course.x);
    vec2 xy=course*vec2(.33,.142);
    float m=texture2D(ripples,xy-vec2(.01,.033)*tm).r-.75;
    float v=texture2D(ripples,xy*.71+vec2(.005,-.016)*tm).r-.75;
    float t=.14*sin(course.y*.96+course.x*3.+tm*.3)+m*.43+v*.55;
    vec3 deep=mix(vec3(.008,.071,.093),vec3(.105,.094,.044),poison);
    vec3 shallow=mix(vec3(.056,.325,.26),vec3(.34,.343,.11),poison);
    vec3 riverColor=mix(deep,shallow,smoothstep(.03,.87,a+t*.72));
    riverColor+=vec3(.57,.78,.82)*(.039+v*.18+t*.105);
    float foam=smoothstep(.58,.73,a+t*.33)*.32+level*(1.-smoothstep(0.,1.3,abs(course.y+11.5)));
    riverColor=mix(riverColor,vec3(.73,.84,.77),clamp(foam*(.24+m*2.1+v),.0,1.));
    riverColor=mix(riverColor,vec3(.44,.66,.73)+v*.3,ice*.61);
    diffuseColor.rgb=max(vec3(.01),riverColor);
  `).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
     normal=normalize(normal+vec3(v*.19,m*.16,m*.19));`).replace("#include <opaque_fragment>",`
     outgoingLight+=vec3(.019,.068,.08)*(1.+v*2.)+smoothstep(.40,.5,m+v)*vec3(2.7,2.3,1.4);
     #include <opaque_fragment>`)};let h=new He(c,d);return h.receiveShadow=!0,n.add(h),{time:r,change(f,u){s.value=f.pollution/100,o.value=f.dam,a.value=u}}}function I_(n,{seed:t,n:e,river:i,span:r,paths:s,fields:o,wall:a,buildings:c},l,d,h){const f=ur(t+377),u=new Ve,g=new Ft;let _=[];function p(v,M,L,P=1){let C=l(v,M);C<-.48||_.push([v,C,M,L*(.6+.84*f()),L*(.51+.61*f())*P,L*(.48+.87*f()),f()*3,f()])}for(let v=0;v<1500;v++){let M=f()*81-40,L=i(M)+(r(M)+f()**2*1.34)*(f()<.5?-1:1);p(L,M,.049+f()**3*.39)}for(let v=0;v<600;v++){let M=f()*6.283,L=21+f()*29,P=L*Math.sin(M),C=L*Math.cos(M);if(e(.23*P,.23*C)>.02)for(let U=0;U<6;U++)p(P+f()*3,C+2*f(),.14+f()**3*2,1.2)}for(let v=0;v<220;v++){let M=f()*6.283,L=5+f()*1.6,P=-5.5+L*1.04*Math.cos(M),C=-5.35+L*.87*Math.sin(M);c.every(U=>Pn(P-U.x,C-U.z)>Math.min(U.w,U.d)*.56+.5)&&p(P,C,.19+f()*.69,1.55)}let m=new pu(1,0),S=new Ha(m,new hr({roughness:1,map:d}),_.length);_.forEach(([v,M,L,P,C,U,I,D],X)=>{u.position.set(v,M-.18*C,L),u.rotation.set(.45*D,I,I*.17),u.scale.set(P,C,U),u.updateMatrix(),S.setMatrixAt(X,u.matrix),S.setColorAt(X,g.set(D<.19?"#585948":D<.45?"#918974":"#888176").multiplyScalar(.71+f()*.57))}),S.receiveShadow=S.castShadow=!0,n.add(S);let y=[],x=[];function E(v,M,L,P,C,U){let I=Math.sin(U)*P*.21,D=Math.cos(U)*P*.21;y.push(v-I,M,L-D,v+I,M,L+D,v+D,M+P,L-I);for(let X=0;X<3;X++){let G=X===2?1.42:.48;x.push(C.r*G,C.g*G,C.b*G)}}const w=h?9e3:26e3;for(let v of o)for(let M=0;M<v.w/.18;M++)for(let L=0;L<v.d;L+=.12){let P=M*.18-v.w*.5,C=L-v.d*.5,U=v.x+P*Math.cos(v.a)-C*Math.sin(v.a),I=v.z+P*Math.sin(v.a)+C*Math.cos(v.a);if(c.some(X=>X.built&&Pn(X.x-U,X.z-I)<X.w*.78))continue;let D=l(U,I);g.set(["#ecc75e","#b8a55b","#b8bb43","#ffcc58"][v.code*4|0]),E(U,D-.04,I,.22+f()*.3,g,M*.53+L)}for(let v=0;v<w;v++){let M=f()*64-32,L=f()*52-23;if(e(M*.6,L*.6)<-.23||l(M,L)<.23||c.some(C=>C.built&&Pn(C.x-M,C.z-L)<C.w*.76)||s.some(C=>C.arr.some(U=>(U.x-M)**2+(U.z-L)**2<(C.width*.55)**2)))continue;let P=l(M,L);g.set(f()<.035?f()<.5?"#fff4bd":"#ed9754":f()<.42?"#a19839":"#7f972b");for(let C=0;C<3;C++)E(M+f()*.13,P-.04,L+f()*.13,.075+f()*.22,g,C*2.4+v*.15)}const T=new Re;T.setAttribute("position",new ne(y,3)),T.setAttribute("color",new ne(x,3)),T.computeVertexNormals();const A=new He(T,new Wd({vertexColors:!0,side:je}));return A.receiveShadow=!0,n.add(A),(v,M)=>{A.visible=v<.48,A.material.color.set("#ffffff").lerp(Cn("#e89e56"),de(1.53,2.33,M)*(1-v)),S.material.color.setScalar(1+v*.81)}}const Le=Math.PI,ls=Le*2,dn=Math.sin,$n=Math.cos,Kt=0,Sr=1,an=2,Qt=3,Ui=4,nn=4470579,Ni=15972186,Er=16767871,qs=11413044,Tr=1843236,ci=15851450,Zf=4216440,vn=13090217,la=[4347765,3494513,4477026,4019284,5594473],Cl=[11358776,13068102,10698020,11554102,11093548,13332801,9586483,9845803],U_=[15850928,16115151,15131084,16773080,14269061,15124388,14539460],N_=[6503209,4534053,5520178,4862505,7950128],F_=[3494730,4478832,7553072,6634533,5333576,8135970];function rh(n){let t=2166136261;for(const e of String(n))t=Math.imul(t^e.charCodeAt(0),16777619);return()=>(t^=t<<13,t^=t>>>17,t^=t<<5,(t>>>0)/4294967296)}function O_(){const e=rh("kiln"),i=new Uint8Array(2048*2048*4);function r(c,l,d){const h=(l*2048+c)*4;i[h]=i[h+1]=i[h+2]=Math.min(255,Math.max(0,d|0)),i[h+3]=255}for(let c=0;c<2;c++){const l=c?10:13;for(let d=0;d*l<1024;d++){let h=c?d%2*-7:-(e()*21|0);for(;h<1024;){const f=c?14:14+(e()*25|0),u=(c?216:223)+e()*30;for(let g=0;g<l&&d*l+g<1024;g++)for(let _=0;_<f;_++){if(h+_<0||h+_>=1024)continue;let p=0;c?(p=g===0?-60:g===1?23:-g*3,(_===0||g===1&&_===f-1)&&(p-=29)):((g===0||_===0)&&(p-=47),(g===l-1||_===1)&&(p+=16),(g===1||_===f-1)&&(p-=14)),r(h+_+1024*c,d*l+g,u+p+e()*21-10)}h+=f}}}const s=Float32Array.from({length:1040},()=>e()*34-17),o=Float32Array.from({length:1024*1024},()=>e()*29-14);for(let c=0;c<1024;c++){const l=Math.round(5+dn(c*.043)+3*dn(c*.011));for(let d=0;d<1024;d++){let h=o[c*1024+d];const f=o[(c>>3)*1024+(d>>3)]*.39+o[(c>>5)*1024+(d>>5)]*.28;r(d,c+1024,244+h+f),r(d+1024,c+1024,229+h+s[d+l]-(d%17===0?55:0))}}const a=new Lo(i,2048,2048);return a.generateMipmaps=!0,a.minFilter=yi,a.magFilter=yn,a.anisotropy=4,a.colorSpace=hn,a.needsUpdate=!0,a}let or,xo,Qs=0;const sh={value:0};function Ll(n){sh.value=Math.min(1,Math.max(0,n))}function oh(n){Qs=Math.min(1,Math.max(0,n)),xo&&xo.color.setRGB(1.08+3.6*Qs,.86+1.92*Qs,.72+.62*Qs)}function z_(){or||(or=new hr({roughness:.88,map:O_(),vertexColors:!0,side:je}),or.onBeforeCompile=n=>{n.uniforms.snowDepth=sh,n.vertexShader=`varying float snowSlope;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
        float roof = step(0.50, uv.x) * (1.0-step(0.5, uv.y));
        snowSlope = max(roof * abs(normal.y), max(0.0, normal.y-0.68)*2.2);
      `),n.fragmentShader=`uniform float snowDepth; varying float snowSlope;
`+n.fragmentShader.replace("#include <color_fragment>",`
        float tileTint=diffuseColor.r;
        #include <color_fragment>
        float deposit = snowDepth * snowSlope;
        float coat = smoothstep(0.11, 0.60, deposit + 0.42*(tileTint-0.84));
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(0.77,0.846,0.94)*(0.77+0.23*tileTint),coat);
      `)},xo=new ka({vertexColors:!0,side:je}),or.userData.shared=xo.userData.shared=!0,oh(Qs))}function Pl(){return{p:[],c:[],uv:[]}}function Dl(n,t,e){if(!t.p.length)return;const i=new Re;i.setAttribute("position",new ne(t.p,3)),i.setAttribute("color",new ne(t.c,3)),i.setAttribute("uv",new ne(t.uv,2)),e===or&&i.computeVertexNormals();const r=new He(i,e);r.castShadow=r.receiveShadow=e===or,n.add(r)}const Il=new Map;function B_(n){return Il.has(n)||Il.set(n,new Ft(n)),Il.get(n)}function Kf(n,t){return Math.hypot(n[0]-t[0],n[1]-t[1],n[2]-t[2])}function k_(n){z_();const t=new Ei,e=Pl(),i=rh(n.seed+"-"+n.id+"-"+n.type);t.name=n.name||n.type;const r=($,K)=>$+(K-$)*i(),s=$=>$[Math.floor(i()*$.length)],o=$=>i()<$,a=[-1,1],c=n.w||2.4,l=n.d||2.1,d=Math.max(1,Math.min(3,n.level||1)),h=n.hp??100,f=Math.min(1,.28+h*.009),u=s(N_),g=s(U_),_=s(F_),p=s([vn,14340282,13549485,14141615,13023653,12694951]),m=s(o(.67)?Cl:la);let S=Pl(),y=0,x=0,E=0,w=1,T=0;function A($,K,q,R,b){const O=y,W=x,Z=E,H=w,tt=T;y+=$*w+q*T,x+=K,E+=q*w-$*T,w=H*$n(R)-tt*dn(R),T=tt*$n(R)+H*dn(R),b(),y=O,x=W,E=Z,w=H,T=tt}function v($,K,q){for(const R of a)A(0,0,R*K/2,R===1?0:Le,()=>q($,R)),A(R*$/2,0,0,R*Le/2,()=>q(K,R*2))}const M=1/28;function L($,K,q,R,b,O=an,W=1,Z=W){const H=O===Ui?e:S,tt=B_(b),j=.032+O%2*.5,vt=.032+(O>=2?.5:0),bt=M*Math.min(12,Kf($,K)),ut=M*Math.min(12,Kf($,R||q)),st=O===Ui?1:f;function Y(lt,ht,Tt,F){H.p.push(y+lt[0]*w+lt[2]*T,x+lt[1],E+lt[2]*w-lt[0]*T),H.uv.push(j+ht,vt+Tt);const at=F*st;H.c.push(at*tt.r,at*tt.g,at*tt.b)}Y($,0,0,W),Y(K,bt,0,W),Y(q,R?bt:bt/2,ut,Z),R&&(Y($,0,0,W),Y(q,bt,ut,Z),Y(R,0,ut,Z))}function P($,K,q,R,b,O,W=an,Z=1,H=Z){const tt=$-R/2,j=$+R/2;L([tt,K,q],[j,K,q],[j,K+b,q],[tt,K+b,q],O,W,Z,H)}function C($,K,q,R,b,O,W,Z=an,H=1,tt=H,j=!0){const vt=$-R/2,bt=$+R/2,ut=q-O/2,st=q+O/2,Y=K+b,lt=[vt,K,st],ht=[bt,K,st],Tt=[bt,K,ut],F=[vt,K,ut],at=[vt,Y,st],xt=[bt,Y,st],St=[bt,Y,ut],yt=[vt,Y,ut];L(lt,ht,xt,at,W,Z,H,tt),L(ht,Tt,St,xt,W,Z,H,tt),L(Tt,F,yt,St,W,Z,H,tt),L(F,lt,at,yt,W,Z,H,tt),j&&L(at,xt,St,yt,W,Z,tt)}function U($,K,q,R,b,O,W,Z=Qt){const H=Math.atan2(R-K,q-$),tt=-dn(H)*O/2,j=$n(H)*O/2;L([$-tt,K-j,b],[q-tt,R-j,b],[q+tt,R+j,b],[$+tt,K+j,b],W,Z)}function I($,K,q,R,b,O,W=Kt,Z=1,H=Z,tt=!1){const j=ls/b,vt=(bt,ut,st)=>[ut*dn((bt-.5)*j),st,ut*$n((bt-.5)*j)];for(let bt=0;bt<b;bt++){const ut=vt(bt,q,$),st=vt(bt+1,q,$),Y=vt(bt+1,R,$+K),lt=vt(bt,R,$+K);L(ut,st,Y,R?lt:null,O,W,Z,H),tt&&L(lt,Y,[0,$+K,0],null,O,W,H)}}function D($,K,q,R,b,O=16,W=an){const Z=H=>[$+$n(ls*H/O)*R,K+dn(ls*H/O)*R,q];for(let H=0;H<O;H++)L(Z(H),Z(H+1),[$,K,q],null,b,W)}function X($,K,q,R,b=!1,O=!1,W=u,Z=!0){const H=b?Math.min(R*.34,q*.56):0,tt=$-q/2,j=$+q/2,vt=Z&&o(.59)&&h>24?s([16763495,16768411,16164679,15308353]):Tr,bt=vt===Tr?an:Ui,ut=R-H;if(P($,K-.026,.008,q+.09,ut+.062,W,Qt),P($,K,.015,q,ut,vt,bt,1.33,.56),b&&(L([tt-.045,K+ut,.011],[j+.045,K+ut,.011],[$,K+R+.064,.011],null,W),L([tt,K+ut,.016],[j,K+ut,.016],[$,K+R,.016],null,vt,bt,.56,.38)),P($,K,.02,.022,R,W),P($,K+ut*.68,.022,q,.022,W),O)for(const st of a){P($+st*q*.84,K,.019,q*.38,ut,_,Qt,.66,1.06);for(const Y of[.18,.8])P($+st*q*.84,K+ut*Y,.022,q*.38,.017,nn)}if(b&&R>.71)for(const st of a)U($+st*(q*.5+.037),K+ut,$,K+R+.046,.027,.07,vn,Kt),C($+st*(q*.5+.037),K,.018,.051,ut,.055,vn,Kt,.68,1);q>.23&&C($,K-.045,.032,q+.125,.045,.103,W,Qt)}function G($,K,q,R=u){const b=q-K/2;for(let O=0;O<3;O++){const W=K/2+[.095,.035,0][O],Z=[.009,.018,.028][O],H=[R,Tr,_][O];P($,0,Z,W*2,b,H,Qt,.54,1);for(let tt=0;tt<9;tt++){const j=vt=>[$+$n(vt*Le/9)*W,b+dn(vt*Le/9)*W,Z];L(j(tt),j(tt+1),[$,b,Z],null,H,an,.63,.99)}}for(const O of[.2,.67])P($,q*O,.041,K,.034,nn);P($,0,.042,.014,b+K/2,nn),P($+K*.23,q*.48,.045,.036,.048,Ni),C($,.006,.092,K+.19,.073,.28,vn,Kt,.65)}function nt($,K,q,R,b,O=g,W=.15,Z=0,H=0){const tt=$/2+W,j=K/2+W,vt=q+R,bt=j*(1-H),ut=q-.045;for(const st of a){const Y=st*j;L([st*tt,ut,Y],[st*tt,ut,-Y],[Z,vt,-st*bt],[Z,vt,st*bt],b,Sr,.93,1.08),C(st*(tt-.023),ut-.082,0,.08,.087,j*2,u,Qt,.6,.84),A(0,0,Y,st===1?0:Le,()=>{if(H)L([-tt,ut,0],[tt,ut,0],[Z*st,vt,bt-j],null,b,Sr,.9,1.05);else{L([-$/2,q-.075,-W],[$/2,q-.075,-W],[Z*st,vt,-W],null,O,an,.93,.62);for(const lt of a)L([lt*tt,ut-.028,0],[Z*st,vt-.028,0],[Z*st,vt-.028,-W],[lt*tt,ut-.028,-W],u,Qt,.65),U(lt*tt,ut-.027,Z*st,vt,.003,Math.min(.09,$*.055),u)}})}C(Z,vt-.036,0,.09,.087,2*bt+.056,b,Qt,1.03,1.16)}function k($,K,q,R,b,O=!1){const W=O?nn:s([p,11958363,10906957]);C($,K,q,b,R,b,W,Kt,.54,1),C($,K+R-.092,q,b*1.21,.085,b*1.21,W,Kt,.68,.85),C($,K+R,q,b*.73,.012,b*.73,Tr);const Z=o(.48)&&!O;Z&&(C($,K+R,q,b*.55,.12,b*.55,7882032,Kt),C($,K+R+.12,q,b*.41,.004,b*.41,Tr));const H=new it(y+$*w+q*T,x+K+R+(Z?.123:.01),E+q*w-$*T);(!t.userData.chimney||H.y>t.userData.chimney.y)&&(t.userData.chimney=H)}function et($,K,q,R,b){for(let O=0;O<8;O++){const W=$+r(-R*.5,R*.5),Z=b*r(.15,1),H=[W,K,q+O*.002],tt=r(.04,.095),j=s([5662515,8094508,5068834,4414508]);L([W-tt,K,q],[W+tt,K,q],[W+.03,K-Z,q+r(0,.06)],null,j,an,.68,.97),o(.6)&&L(H,[W-.036,K+.038,q+.04],[W+.043,K+.019,q+.035],null,s([ci,15622976,15642151]))}}function ft($,K,q,R,b,O,W,Z){A($,K,q,R,()=>{C(0,0,-W*.5,b,O*.58,W,g,an,.6,.81,!1),X(0,.065,b*.52,O*.38),A(0,0,-W*.5,0,()=>nt(b,W,.56*O,.46*O,Z,g,.045))})}function z($,K,q,R,b){for(const O of a)A(0,q,O*K/2,O===1?0:Le,()=>{P(0,-.078,.027,$+.05,.099,u,Qt),P(b*O,0,.018,.077,R*.91,u,Qt),P(0,.49*R,.015,$*.5,.063,u,Qt);for(const W of a){const Z=W*$*.235;U(Z,0,b*O,R*.46,.014,.065,u),P(Z,0,.012,.056,R*.46,u,Qt)}$>1.2&&R>.69&&X(b*O*.5,.058,$*.142,Math.min(.45*R,.41),!0)})}function rt($,K,q,R,b=!0){const O=b?7:1;for(let W=0;W<O;W++){const Z=-$/2+W*$/O,H=Z+$/O,tt=W%2?ci:R;L([Z,K-.27,q],[H,K-.27,q],[H,K,0],[Z,K,0],tt,an,1,.67),P((Z+H)/2,K-.373,q,$/O,.104,tt),L([Z,K-.37,q],[H,K-.37,q],[(Z+H)/2,K-.44,q],null,tt)}for(const W of a)C(W*$*.47,-.05,q-.055,.055,K-.195,.055,u,Qt)}function J($,K,q){A($,0,K,0,()=>{I(0,q*1.16,q*.87,q,8,10449219,Qt,.61,.93),I(q*1.16,q*1.06,q,q*.89,8,10056772,Qt,.93,.76,!0);for(const R of[.41,1.71])I(R*q,.16*q,.98*q,.98*q,8,nn)})}function V($,K){C($,K,.131,.028,.038,.262,nn),C($,K-.071,.202,.027,.078,.027,nn),A($,K-.263,.202,0,()=>{I(0,.034,.044,.071,5,nn),I(.034,.137,.066,.069,5,16759623,Ui,1.94,1.31),I(.171,.068,.104,.017,5,5586998,Qt)})}function Q($,K){C(0,K,.176,$,.085,.366,u,Qt,.48,.93),C(0,K+.366,.346,$,.046,.049,u,Qt);const q=Math.ceil($/.131);for(let R=0;R<=q;R++){const b=$*(R/q-.5);P(b,K+.083,.347,.038,.286,u,Qt,.75,1)}for(const R of a)C($*.493*R,K,.341,.061,.418,.061,u,Qt,.61,.94),C($*.498*R,K+.365,.18,.045,.048,.352,u,Qt),A(R*$*.391,K,0,Le/2,()=>{U(0,-.261,-.311,.003,0,.082,u)});et(0,K+.401,.382,.507,.39)}function dt($,K,q){const R=q==="farm",b=q==="smith",O=q==="tavern",W=Math.min(3,(R?1:O?2:b?1:o(.48)?2:1)+d-1),Z=r(.88,1.09),H=W*Z+.15,tt=R||o(.37),j=O||o(.76),vt=r(.42,.71)*(tt?K:$),bt=!O&&o(.22)?r(.41,.77):0,ut=r(-.088,.088),st=j?u:p,Y=R?s(Cl):b?s(la):m;C(0,-.69,0,$+.031,.91,K+.031,p,Kt,.27,.82),C(0,.19,0,$,H-.19,K,g,j?an:Kt,.55,.96,!1),v($,K,(F,at)=>{const xt=at===1,St=Math.max(1,Math.floor(F/.75)),yt=F/St;if(j)for(let pt=0;pt<St;pt++){const At=F*.5-pt*yt;pt===0?C(At,.19,0,.088,H-.19,.09,u,Qt,.7,.96):W>1&&P(At,Z,.012,.06,H-Z,u,Qt)}P(0,H-.155,.024,F,.164,st,Qt,.82,.42);for(let pt=0;pt<W;pt++){const At=pt*Z;if(pt&&(C(0,At,.024,F+.064,.084,.086,st,Qt,.66,.83),j))for(const Pt of a)U(Pt*F*.483,At+.025,Pt*(F*.5-yt*.289),At+Z*.99,.007,.067,st);for(let Pt=0;Pt<St;Pt++){const Yt=yt*(Pt+.5)-F/2;if(xt&&pt===0&&Pt===Math.floor(St/2))G(Yt,Math.min(yt*.59,.49),Z*.87,st);else if(pt||xt||o(.56)){const zt=r(.29,.39)*yt;X(Yt,At+.314,zt,Z*.446,!j,o(.47),u),(xt||at===2)&&pt&&o(.25)&&(C(Yt,At+.192,.095,zt+.17,.108,.148,u,Qt),et(Yt,At+.31,.178,zt+.13,.19))}}}});const lt=tt?Le/2:0,ht=tt?K:$,Tt=tt?$:K;A(0,0,0,lt,()=>{if(nt(ht,Tt,H,vt,Y,j?g:p,r(.118,.194),ut,bt),bt||z(ht,Tt,H,vt,ut),!bt&&(O||o(.44))){const xt=Tt>2.6?2:1;for(let St=0;St<xt;St++){const yt=(St-(xt-1)/2)*Tt*.38,pt=tt?-1:s(a);ft(pt*ht*.431,H+.153,yt,pt*Le/2,.48,Math.min(vt*.66,.78),ht*.32,Y)}}const F=ht*r(.138,.31)*(tt?1:s(a)),at=-Tt*r(.11,.31);(!R||o(.48))&&k(F,H-.17,at,vt*r(.91,1.27)+.2,b?.394:r(.19,.26),b)}),A(0,0,K/2,0,()=>{O||b||R||o(.12)?(rt($*.83,Z+.197,.49,O?qs:b?6637879:R?13086585:_,O||R),J(-$*.25,.231,.129)):W>1&&o(.282)&&Q($*r(.553,.868),Z),O&&(C(-$*.46,Z+.54,.264,.058,.066,.58,nn),C(-$*.46,Z+.17,.54,.067,.346,.315,u,Qt),D(-$*.46,Z+.36,.702,.089,Ni,8)),b&&k($*.34,-.092,.075,H+.62,.42,!0),R&&J($*.28,.23,.15),(O||!b&&o(.42))&&V($*.46,.889)}),o(.453)&&A($*.458,0,K*.5,0,()=>{const F=Math.ceil(H*2.36);for(let at=0;at<F;at++)et(-.016,.399+at*.367,.072,r(.138,.342),.579)})}function gt($,K){const q=1.42+.29*d;C(0,-.58,0,$,.724,K,p,Kt,.38,.94),C(0,.14,0,$*.934,.484,K*.91,u,Qt);for(const b of a)for(let O=-1;O<=1;O++)C($*O*.437,.13,b*K*.437,.096,q-.095,.096,u,Qt);C(0,q-.16,0,$,.17,K,u,Qt,.41,.84);const R=s(Cl);A(0,0,0,Le/2,()=>nt(K,$,q,K*.401,R,u,.156,0,.55)),I(q+K*.354,.427,.061,.044,7,Ni);for(const b of a)A(0,0,b*K*.46,b===1?0:Le,()=>{rt($*.96,q-.08,.61,b===1?qs:_);for(let O=-2;O<=2;O++){C($*O*.171,.61,.005,$*.161,.109,.338,11700576,Qt);const W=s([13649958,8489773,15115559,12288567,11627047]);for(let Z=0;Z<8;Z++)A($*O*.171+r(-.134,.134),.702,r(-.099,.082),i(),()=>{const H=r(.05,.088);I(0,H,.073,.043,5,W,an,.52,1.13),I(H,.034,.043,0,5,W,an,.93,1.35)})}});J(.52*$,.133,.136)}function Mt($,K){const q=.38*Math.min($,K),R=Math.max(2.18,2.97*q)+.18*d;I(-.632,.853,q*1.22,q*1.22,12,p,Kt,.39,.81,!0),I(.22,R-.22,q*1.145,q*.717,12,g,Kt,.65,1,!0),I(R-.23,.187,q*.85,q*.88,12,u,Qt),I(R-.047,.193,q*.88,q*.88,12,8081718,Qt),I(R+.144,q*1.037,q*1.09,.074,12,m,Sr,.81,1,!0),A(0,0,q*1.066,0,()=>G(0,.43,.87));const b=R*.842;for(let H=1;H<6;H++){const tt=H*Le/3;A(q*.914*dn(tt),R*.447,q*.914*$n(tt),tt,()=>X(0,0,.164,.41))}const O=new Ei,W=S;C(0,R-.134,.861*q,.188,.186,1.11*q,u,Qt),S=Pl();for(let H=0;H<4;H++){let vt=function(ut,st,Y,lt,ht,Tt,F){L(j(ut,st,ht),j(ut+Y,st,ht),j(ut+Y,st+lt,ht),j(ut,st+lt,ht),Tt,F)};var Z=vt;const tt=H*Le/2,j=(ut,st,Y)=>[$n(tt)*ut-dn(tt)*st,dn(tt)*ut+$n(tt)*st,Y],bt=b*.198;vt(-.038,0,.076,b,.031,u,Qt),vt(-bt,b*.291,bt,b*.67,0,ci,an),vt(-bt,b*.28,.033,b*.699,.021,u,Qt);for(let ut=0;ut<=9;ut++)vt(-bt-.031,b*(.28+.076*ut),bt+.11,.026,.016,u,Qt)}D(0,0,.047,.106,Ni,10),Dl(O,S,or),S=W,O.position.set(0,R-.041,q*1.337),O.rotation.z=i()*Le,t.add(O),t.userData.sails=O}function Rt($,K=1,q=qs){I($,.97*K,.025*K,.016*K,6,Ni,Qt),I($+.97*K,.101*K,.043*K,0,6,Er),A(0,$,0,-.29,()=>{const R=(b,O)=>[b*.199*K,K*(.904+.051*dn(b*1.6)-.013*b-O*(.337-.042*b)),.093*K*dn(b*1.38)];for(let b=0;b<6;b++)L(R(b,1),R(b+1,1),R(b+1,0),R(b,0),q,an,.8,1.19),L(R(b,.985),R(b+1,.985),R(b+1,.88),R(b,.88),Er)})}function Ut($,K,q,R,b=0,O=16){I($-.11,.106,K*.87,K,O,nn,Qt,.58,.8),I($-.016,.039,K,K*1.012,O,Ni,an,.75,1.03),I($+.023,.123*q,K,.77*K,O,R,Sr,.93,1.09),I($+.123*q,.232*q,.784*K,.544*K,O,R,Sr,.78,1),I($+.355*q,.025,.555*K,.555*K,O,Ni),I($+.355*q+.022,.616*q,.55*K,.043*K,O,R,Sr,.84,1.23);for(let Z=0;Z<8;Z++){const H=Le*Z/4-Le/O;A(0,0,0,H,()=>{L([-.014,$+q*.359,.556*K],[.014,$+q*.359,.556*K],[0,$+q*.97,.047*K],null,8950178,Qt)})}const W=Math.max(.052,.089*K);I($+q*.966,.092,W*.41,W,8,Ni),I($+q*.966+.092,.087,W,.013,8,Er),b?Rt($+q*.966+.151,b):I($+q*.966+.124,.272,.028,0,6,Er)}function B($,K,q,R,b,O,W=0,Z=0){A($,Z,K,0,()=>{const H=q>=.54?16:12,tt=s([15984075,15260866,14537144]);I(-.7,.962,q*1.148,q*1.091,H,p,Kt,.25,.83,!0),I(.259,R-.264,q,q,H,tt,Kt,.66,.97),I(R*.61,.071,q*1.037,q*1.059,H,vn,Kt),I(R-.342,.177,q,q*1.141,H,vn,Kt,.49,.86),I(R-.165,.176,q*1.141,q*1.141,H,tt,Kt,.91,.73,!0);const j=q<.54?4:8;for(let vt=0;vt<j;vt++){const bt=ls*vt/j;A(0,0,0,bt,()=>{const ut=q*$n(Le/H);A(0,0,ut,0,()=>{if(X(0,R-.436-Math.min(q,.98),Math.min(.274,q*.339),Math.min(q,.98),!0,!1,nn),vt%2===0&&R>3&&(X(0,R*.403,.133,.452,!0,!1,nn,!1),q>.735&&o(.39))){const st=R*.607,Y=Math.min(1.14,R*.237);P(0,st-Y,.049,.336,Y,qs),L([-.17,st-Y,.049],[0,st-Y-.197,.049],[.17,st-Y,.049],null,qs),P(0,st-Y*.66,.056,.074,.337,Er),P(0,st-Y*.47,.056,.217,.063,Er)}C(0,R-.391,.038,.118,.205,.134,vn,Kt,.44,.77)})})}if(b>0)Ut(R+.042,q*1.29,b,O,W,H);else{for(let vt=0;vt<H/2;vt++)A(0,0,0,ls*vt/(H/2),()=>{C(0,R,q*.979,q*.358,.252,.196,p,Kt)});W&&Rt(R,W)}})}function $t($,K,q){D($,K,.043,q*1.159,p,24,Kt),D($,K,.052,q,nn,24),D($,K,.061,q*.9,16760175,20,Ui),D($,K,.068,q*.578,8630210,12,Ui);for(let R=0;R<10;R++){const b=ls*R/10;U($,K,$+q*$n(b),K+q*dn(b),.073,q*.064,nn)}D($,K,.079,q*.244,Ni,9,Ui)}function Bt($,K,q,R,b,O=!1){C(0,-.581,0,$+.28,.888,K+.28,p,Kt,.26,.77),C(0,.302,0,$,q-.303,K,ci,Kt,.72,1.03,!1),C(0,q-.27,0,$+.17,.226,K+.17,p,Kt,.74,.49,!1),v($,K,(W,Z)=>{const H=Math.max(3,Math.floor(W/.777)|1),tt=W/H;for(let j=0;j<=H;j++){const vt=-W/2+j*tt;if(C(vt,.166,.031,.163,q-.303,.231,p,Kt,.69,1),C(vt,.133,.087,.207,q*.352,.262,vn,Kt,.61,.83),j===H)continue;const bt=vt+tt/2;Z===1&&j===(H-1)/2?G(bt,.64,1.385,p):X(bt,.632,Math.min(.346,tt*.448),Math.min(1.249,q*.46),!0,!1,nn),q>3.84&&X(bt,q-1.669,Math.min(.277,tt*.393),1.122,!0,!1,nn)}}),nt($,K,q,R,b,ci,.177),A(0,0,K/2,0,()=>$t(0,q+R*.274,Math.min(.479,$*.173)));for(const W of a){const Z=K>3.3?3:2;for(let H=0;H<Z;H++)ft(W*$*.434,q+.111,(H-(Z-1)/2)*K*.259,W*Le/2,.449,.833,$*.224,b);A(0,0,W*K*.501,0,()=>I(q+R-.03,.332,.053,.009,7,Er))}O&&A(0,0,-K*.5,0,()=>{I(-.52,q*.893+.52,$*.379,$*.379,10,ci,Kt,.45,1),I(q*.89,q*.275,$*.404,0,10,b,Sr)})}function Ot(){const $=s([3427177,3495541,3755621,4413558]),K=s(la),q=c*.831,R=l*.769;C(0,-1.423,0,q+.203,1.674,R+.203,p,Kt,.19,.78),C(0,.181,0,q+.311,.159,R+.311,ci,Kt,.63,.93),v(q,R,(b,O)=>{const W=Math.ceil(b/.52);C(0,.223,0,b,1.505,.338,p,Kt,.66,1),C(0,1.584,0,b,.161,.479,ci,Kt,.56,.98);for(let Z=0;Z<W;Z++){let H=((Z+.5)/W-.5)*b;C(H,1.742,0,.281,.249,.372,ci,Kt,.83,1),Z%2?C(H,.031,.142,.166,1.5,.244,p,Kt,.5,.86):P(H,.917,.181,.061,.302,Tr)}}),A(-.061*q,0,-.051*R,0,()=>Bt(q*.466,R*.562,5.44,2.761,$)),A(.024*q,0,-.267*R,Le/2,()=>Bt(R*.321,q*.653,4.073,1.62,K)),B(-q*.161,-R*.16,1.129,8.225+d*.21,4.1+r(-.18,.33),$,1.437),B(q*.238,-R*.221,.84,6.746,3.32,K,1.04),B(-q*.285,R*.141,.677,5.137,2.91,$),B(q*.171,R*.158,.611,5.753,2.98,$),B(-q*.363,-R*.244,.59,6.44,2.691,K);for(const b of a)B(q*.494*b,-R*.478,.748,r(3.41,4.45),r(2.35,3.02),$),B(q*.494*b,R*.478,.752,r(2.69,3.35),r(2.14,2.59),K,.692);A(0,0,R/2,0,()=>{C(0,-.39,.017,1.753,3.231,1.198,ci,Kt,.63,1),A(0,0,.623,0,()=>{G(0,.931,1.62,vn);for(let b=-2;b<=2;b++)P(b*.155,.125,.05,.031,1.24,nn);$t(0,2.182,.271)}),nt(1.753,1.19,2.84,1.14,K,ci,.105);for(const b of a)B(b*.918,.115,.427,3.556,2.033,$)})}function Lt($,K){Bt($*.784,K*.821,2.61+.21*d,$*.71,Zf,!0),B(-$*.319,K*.304,$*.195,3.714+d*.31,2.637,Zf,.661)}function ge($,K){C(0,-.722,0,$*.913,.876,K*.83,9671805,Kt,.44,.81),C(0,.152,0,$*.847,.149,K*.792,vn,Kt,.64,.82);const R=5;for(const b of a)for(let O=0;O<R;O++){const W=b===1&&O<2?2.691:r(.211,2.43);A(b*$*.312,.302,(O-2)*K*.161,0,()=>{C(0,0,0,.58,.238,.58,vn,Kt),I(.238,W,.233,.18,8,9671805,Kt,.55,1),C(0,W+.238,0,.483,.173,.483,vn,Kt),O%2===1&&et(0,W+.41,.273,.47,.73)})}A(0,.3,-K*.289,0,()=>{const b=$*.19;for(const O of a)C(O*(b+.161),0,0,.357,2.33,.59,p,Kt,.63,.94);for(let O=0;O<13;O++){const W=O*Le/13,Z=(O+1)*Le/13,H=(j,vt,bt)=>[vt*$n(j),2.311+vt*dn(j),bt],tt=s([9671805,vn,p]);for(const j of a)L(H(W,b,j*.271),H(W,b+.33,j*.271),H(Z,b+.33,j*.271),H(Z,b,j*.271),tt,Kt);for(const j of[b,b+.33])L(H(W,j,-.271),H(W,j,.271),H(Z,j,.271),H(Z,j,-.271),tt,Kt)}});for(let b=0;b<24;b++)A(r(-$*.43,$*.43),.21,r(-K*.35,K*.39),r(0,Le),()=>{C(0,0,0,r(.24,.49),r(.11,.274),r(.157,.316),s([p,9671805]),Kt)});I(.31,.254,.664,.64,8,vn,Kt,.66,.86,!0),I(.562,.638,.166,.417,6,5610683,Ui,.21,.98),I(1.2,.83,.417,0,6,8182503,Ui,.88,1.12)}function Dt(){C(0,-.672,0,c,.866,l,p,Kt),v(c,l,$=>{for(let K=0;K<8;K++)C((K/8-.431)*$,.154,0,$*.124,r(.169,.811),.14,p,Kt)}),k(-c*.264,.177,-l*.257,1.649,.258,!0);for(let $=0;$<26;$++)A(r(-.42,.42)*c,.177,r(-.4,.4)*l,i()*Le,()=>{C(0,0,0,.28,r(.12,.26),r(.17,.59),s([p,u,m,Tr]),Kt)})}if(h<=20&&n.type!=="ruin"&&n.type!=="keep")Dt();else switch(n.type){case"keep":Ot();break;case"ruin":ge(c,l);break;case"tower":B(0,0,Math.min(c,l)*.369,3.197+d*.623,r(1.86,2.79),s(la),.86);break;case"market":gt(c,l);break;case"chapel":Lt(c,l);break;case"mill":Mt(c,l);break;default:dt(c,l,n.type)}return Dl(t,S,or),Dl(t,e,xo),t}const{PI:Un,sin:ce,cos:En,max:Bn,min:Vr,abs:_s}=Math,Kn=2*Un,Da=n=>Vr(1,Bn(0,n)),oo=(n,t,e)=>n+(t-n)*e,Rs=(n,t,e)=>[oo(n[0],t[0],e),oo(n[1],t[1],e),oo(n[2],t[2],e)],Mo=n=>n instanceof Ft?n:new Ft(n),Ai=(n,t,e)=>Mo(n).clone().lerp(Mo(t),e),ao=(n,t)=>Mo(n).clone().multiplyScalar(t),hi=14660711,Ye=10051634,ze=15851443,Cr=2104354,$e=5386786,Fi=8689306,Ia=n=>{let t=2166136261;for(const e of n)t=Math.imul(t^e.codePointAt(0),16777619);return()=>(t=Math.imul(t^t>>>15,739982445)+2654435769|0,((t^t>>>16)>>>0)/4294967296)},Ir=(n,t)=>t[Math.floor(n()*t.length)],Jf=n=>new it(n[0],n[1],n[2]);function H_(){const n=Ia("burnished pewter"),t=new Uint8Array(16384*4);for(let i=0;i<16384;i++){const r=i%128*Kn/128,s=(i>>7)*Kn/128,o=En(19*r+7*s+2*ce(r*7-s*6)),a=ce(7*r+8*s+ce(9*s-r)*2)*ce(5*r-4*s),c=Vr(255,192+(n()-.45)*54+23*a+14*o+27*ce(5*r+2.6*ce(7*s)));t.set([c,c,Vr(255,c+3),255],i*4)}const e=new Lo(t,128,128);return e.wrapS=e.wrapT=uo,e.generateMipmaps=!0,e.magFilter=yn,e.minFilter=yi,e.needsUpdate=!0,e}const V_=H_();class ah{constructor(){this.positions=[],this.uvs=[],this.colors=[],this.indices=[],this.targets=[[],[]],this.pose=null}point(t,e,i,r,s=1){const o=Mo(r);s*=1.23+.105*ce(t*193+e*117+i*73),this.uvs.push(t+.66*i,e-.82*i+.079*t),this.colors.push(o.r*s,o.g*s,o.b*s);for(let a=0;a<2;a++)this.pose?this.targets[a].push(...this.pose(t,e,i,a?1:-1)):this.targets[a].push(t,e,i);return this.positions.push(t,e,i)/3-1}loft(t,e,i=7,r=[1,0,0],s=null){const o=this.positions.length/3,a=t.map(Jf);let c=Jf(r);for(let d=0;d<t.length;d++){const h=t[d],f=a[d],u=a[Vr(d+1,t.length-1)].clone().sub(a[Bn(d-1,0)]).normalize();c.addScaledVector(u,-c.dot(u)),c.lengthSq()<1e-4&&(c=new it(0,0,1).cross(u)),c.lengthSq()<1e-4&&(c=new it(0,1,0).cross(u)),c.normalize();const g=u.clone().cross(c),_=h[5]??e;for(let p=0;p<i;p++){const m=p*Kn/i,S=c.y*En(m)+g.y*ce(m),y=s&&S<-.28?Ai(_,s,Da((-S-.28)*1.4)):_,x=f.clone().addScaledVector(c,En(m)*h[3]).addScaledVector(g,ce(m)*(h[4]??h[3])),E=this.point(x.x,x.y,x.z,y,1+.18*S);if(d>0){const w=E+1-(p+1===i?i:0);this.indices.push(E-i,w-i,E,E,w-i,w)}}}const l=o+i*(t.length-1);for(let d=1;d<i-1;d++)this.indices.push(o,o+d+1,o+d,l,l+d,l+d+1)}blob(t,e,i,r,s,o,a,c=7){this.loft([-.94,-.52,.38,.94].map(l=>{const d=Math.sqrt(1-l*l);return[t,e+s*l,i,r*d,o*d]}),a,c)}rod(t,e,i,r,s=i,o=5){this.loft([[...t,i],[...e,s]],r,o)}fabric(t,e,i){for(let r=0;r<=t;r++)for(let s=0;s<=e;s++){const o=this.point(...i(r/t,s/e)),a=e+1;r&&s&&this.indices.push(o-a-1,o-a,o,o-a-1,o,o-1)}}finish(t,e,i,r=0){const s=new Re;s.setIndex(this.indices),s.setAttribute("color",new ne(this.colors,3)),s.setAttribute("uv",new ne(this.uvs,2));const o=[],a=[];for(const h of[...this.targets,this.positions])s.setAttribute("position",new ne(h,3)),s.deleteAttribute("normal"),s.computeVertexNormals(),o.push(s.attributes.position),a.push(s.attributes.normal);s.morphAttributes.position=o.slice(0,2),s.morphAttributes.normal=a.slice(0,2),s.computeBoundingSphere();const c=new He(s,new hr({vertexColors:!0,roughness:.72,metalness:.085,side:je,map:V_}));c.castShadow=c.receiveShadow=!0;const l=new Ei;l.name=c.name=e,l.add(c),l.scale.setScalar(t);const d=r||6.6+i*.48;return l.userData.animate=(h,f=!1)=>{const u=d*h+i,g=r?.66+.34*ce(u*.29):f?1:.036,_=ce(r?u+.16*ce(u):u)*g;c.morphTargetInfluences[0]=Bn(0,-_),c.morphTargetInfluences[1]=Bn(0,_),c.position.y=r?-_*.085:.021*(1-_*_)*g,c.rotation.z=r?.072*ce(u*.37):_*.017,c.rotation.x=r?.046*En(u*.55):0,c.scale.y=1+.004*ce(2.3*h+i)},l}}function yo(n,t,e,i,r=.1){return(s,o,a,c)=>{const l=c*n*i,d=o-t,h=a-e,f=Bn(0,c*n)*Bn(0,-d-t*.43);return[s,t+d*En(l)-h*ce(l)+f*r,e+d*ce(l)+h*En(l)-f*r]}}const G_={星火术:16741168,霜环术:8580351,风语术:10480841,藤蔓术:9760323,雷鸣术:13079807,回春术:4718485,萤灯术:16373069,驭潮术:4894719};function yu(n){const t=Ia(n.id+"|"+n.name),e=new ah,i=n.role||"",r=!!n.hero,s=/骑士|守卫|巡夜/.test(i),o=/法师|术师/.test(i),a=o||/修士|抄写员|药师/.test(i),c=/游侠|守林|驯兽/.test(i),l=/铁匠|石匠|矿工|木匠/.test(i),d=/农夫|牧人|磨坊|渔夫/.test(i),h=/诗人/.test(i),f=r||o||s||c,u=Ir(t,[10038566,1857896,9325362,3233344,5849451,12093239,7554364,3496564]),g=o?Ir(t,[3420768,5189739,1786200]):c?3691319:s?9645349:u,_=Ai(g,Cr,.6),p=f||i==="商人"?hi:ze,m=Ir(t,[$e,3422267,4469047,6180670]),S=Ir(t,[15580046,12815205,14262900,11236687,14920832,9395520]),y=n.age>58?13288108:Ir(t,[4597788,3351846,7813151,13077826,3286300,7686189]),x=ao(G_[n.magic]||6410239,3.4),E=.9+t()*.21+(l?.09:0),w=a||!r&&!s&&!l&&t()<.28,T=w?.25:.735+.07*t(),A=s?Fi:l?13284757:g,v=.184*E;for(const P of[-1,1]){const C=P*.102;e.pose=yo(P,.88,0,w?.21:.36),e.loft([[C,.17,0,.059],[C,.34,-.016,.078],[C,.49,.022,.071],[C,.72,0,.102],[C,.9,0,.093]],m),e.loft([[C,.045,.04,.075,.1],[C,.16,0,.065],[C,.315,-.012,.081],[C,.342,-.011,.091,.09,Ye]],$e),e.blob(C,.068,.079,.08,.069,.14,3745053),e.rod([C,.05,-.052],[C,.049,.18],.054,Cr,.045)}e.pose=null;const M=w?.305:.24;if(e.loft([[0,T,-.025,M,.86*M,_],[0,T+.035,-.021,M,.86*M,p],[0,T+.061,-.02,M*.985,.84*M],[0,1.048,0,v,.133]],g,10),e.loft([[0,.986,0,v,.14],[0,1.17,0,v*1.02,.149],[0,1.37,0,v*1.22,.16],[0,1.46,-.012,v*1.07,.128],[0,1.49,0,.095,.086]],A,10),e.rod([0,1.44,0],[0,1.59,0],.083,S),(l||/酿酒|织工/.test(i))&&e.fabric(3,4,(P,C)=>{const U=(C*2-1)*(.115+P*.063);return[U,1.36-P*.68,.179+.03*P-U*U*2,l?6305831:ze]}),(c||r||/商人|药师/.test(i))&&e.rod([-.165,1.425,.097],[.164,1.01,.122],.033,$e),e.loft([[0,1.004,.011,v+.021,.174],[0,1.081,.011,v+.02,.169]],$e,10),e.blob(0,1.045,.186,.055,.045,.016,p,5),e.blob(-v,.95,.067,.078,.095,.076,Ye),e.blob(-v,.986,.092,.082,.046,.069,$e),i==="磨坊主"||i==="渔夫"){const P=i==="磨坊主";e.loft([[0,.865,-.211,.127,.11],[0,.938,-.214,.226,.168],[0,1.244,-.209,.213,.169],[0,1.356,-.203,P?.067:.188,.121,$e],[0,1.409,-.202,P?.127:.189,.117]],P?12296820:Ye,10);for(const C of[-1,1])e.loft([[C*.134,1.206,-.281,.029],[C*.143,1.483,0,.029],[C*.131,1.37,.118,.027],[C*.151,1.032,.113,.025]],$e);if(!P)for(let C=0;C<3;C++)e.loft([[-.211,1.368,-.212,.019],[-.097+C*.092,1.402,-.229,.043],[-.126+C*.083,1.511,-.217,.007]],Fi)}if(i==="药师"||i==="商人")for(let P=0;P<3;P++){const C=.057+P*.058;e.loft([[C,.893,.167,.019],[C,.923,.169,.031],[C,.994,.17,.032],[C,1.006,.17,.016,.016,Ye],[C,1.031,.17,.016,.016,$e]],[4622202,11953203,6186900][P],6)}if(i==="铁匠"||i==="木匠"||i==="石匠"){for(let P=-1;P<2;P++)e.rod([.091+P*.038,.917,.174],[.095+P*.043,1.159,.178],.014,Ye,.019);e.rod([.024,.996,.172],[.154,.996,.172],.032,$e)}if(f||a||h){const P=s?10100764:h?10766122:Ai(g,Cr,.23);e.pose=(U,I,D,X)=>[U+X*.042*(1.46-I),I,D+X*U*.19*(1.46-I)];const C=(U,I,D=0)=>{const X=I*2-1;return[X*(.206+U*.187),1.449-U*(r?1.206:.984)+.1*U*X*X,-.191-U*.113-U*U*.105+X*X*.121+ce(24*I)*(.015+.029*U)-D]};if(e.fabric(8,12,(U,I)=>[...C(U,I),P,.88+.18*En(I*24)]),r||o){for(const U of[.897,.974])e.loft(Array.from({length:13},(I,D)=>[...C(U,D/12,.009),U>.924?.012:.006]),p,4);for(const U of[-1,1])e.loft(Array.from({length:9},(I,D)=>[...C(D/8,.5+U*.482,.007),.008]),p,4),e.loft([[...C(.176,.5,.017),.008],[...C(.362,.5+U*.219,.019),.014],[...C(.587,.5,.019),.009]],p,5),e.rod(C(.376,.5,.018),C(.238,.5+U*.227,.028),.019,p,.004);e.blob(...C(.363,.5,.027),.038,.063,.027,n.magic?x:p)}e.pose=null,e.loft([[0,1.395,-.023,.242,.164],[0,1.444,0,.22,.154],[0,1.492,0,.13,.105]],P,10),e.blob(.103,1.449,.103,.042,.04,.025,n.magic?x:hi)}e.loft([[0,1.504,.051,.053,.06],[0,1.563,.032,.098,.102],[0,1.666,.015,.119,.118],[0,1.732,0,.103,.104],[0,1.774,0,.054]],S,10),e.rod([0,1.646,.111],[0,1.591,.146],.016,S,.023);for(const P of[-1,1])e.blob(P*.111,1.599,.012,.023,.036,.022,S,5),e.blob(P*.044,1.631,.122,.017,.01,.008,Cr,5);e.blob(0,1.693,-.007,.137,.127,.145,y);for(const P of[-1,1])e.loft([[P*.066,1.784,.042,.052],[P*.113,1.676,.043,.038],[P*.097,1.591,.057,.006]],y,5),e.rod([P*.019,1.653,.12],[P*.073,1.657,.107],.009,y,.005);if(t()<.38&&n.age>22&&!s?e.loft([[0,1.571,.081,.101,.059],[0,1.513,.093,.079,.064],[0,1.446-t()*.082,.132,.023,.019]],y):t()<.5&&e.loft([[0,1.699,-.114,.093],[0,1.513,-.142,.067],[.047,1.29,-.187,.022]],y),s)e.loft([[0,1.637,.004,.155,.162,Ye],[0,1.681,0,.15,.159],[0,1.765,0,.127,.134],[0,1.836,-.012,.018]],Fi,10),e.rod([0,1.737,.14],[0,1.577,.154],.014,p),r&&e.loft([[0,1.787,0,.04],[0,1.927,-.09,.072,.085],[.025,1.887,-.238,.049],[.031,1.764,-.3,.002]],g);else if(o||d){const P=d?13938538:g;e.loft([[0,1.701,0,.265,.247,p],[0,1.731,0,.219,.207],[0,1.746,0,.139,.14],[0,1.803,0,.13,.13,_],o?[.044,1.981,-.032,.064]:[0,1.867,0,.112],o?[.146,1.993,-.128,.003]:[0,1.883,0,.082]],P,10)}else c||i==="修士"?e.loft([[0,1.45,-.077,.164,.132],[0,1.63,-.062,.156,.14],[0,1.738,-.031,.148,.156],[0,1.842,-.076,.059],[0,1.84,-.192,.004]],g,9):(h||i==="商人"||t()<.32)&&(e.loft([[0,1.7,0,.146,.15,p],[.021,1.747,0,.186,.156],[.046,1.797,-.022,.129,.127],[.046,1.818,0,.076]],g,9),h&&e.loft([[.108,1.758,0,.009],[.195,1.875,-.043,.024,.046],[.213,2.003,-.089,.002]],ze));const L=/抄写员|修士|商人|矿工|药师|织工|酿酒师/.test(i);for(const P of[-1,1]){const C=P*(v+.043),U=P===1?o||c||l||s||d||h||n.magic:s||h||L,I=[P*(h?.118:.285),U?1.063:.931,U?.253:.113];if(e.pose=yo(-P,1.36,0,U?.079:.32,.02),e.loft([[C*.87,1.422,0,.073],[C,1.346,0,.097],[C*1.17,1.159,.012,.077],[...Rs([C*1.17,1.159,.012],I,.79),.064,.064,s?$e:p]],A),(r||s)&&e.loft([[C,1.311,.004,.119,.126,hi],[C,1.397,0,.124,.139],[C*.977,1.478,0,.085,.088]],s?Fi:_),e.blob(...I,.054,.068,.054,s?$e:S),P<0&&(i==="巡夜人"||i==="矿工")){e.loft([[-.285,.719,.253,.079,.079,$e],[-.285,.764,.253,.098,.098,Ye],[-.285,.797,.253,.078,.078,ao(16755788,2.85)],[-.285,.899,.253,.078,.078,ao(16762717,3.34)],[-.285,.92,.253,.102,.102,Ye],[-.285,.975,.253,.01,.01,$e]],Ye,6),e.rod([-.285,.972,.253],I,.013,Ye);for(let D=0;D<6;D++){const X=-.285+.079*En(Kn*D/6),G=.253+.079*ce(Kn*D/6);e.rod([X,.765,G],[X,.925,G],.007,$e,.007,4)}}else if(P<0&&s)e.fabric(6,8,(D,X)=>{const G=X*2-1;return[-.306+G*.23*(1-D*D*.76),1.38-.604*D+.045*G*G*D,.285-.146*G*G,_s(G)===1||D===0||D===1?hi:g]}),e.rod([-.306,1.338,.29],[-.306,.85,.29],.016,ze),e.rod([-.454,1.183,.242],[-.306,1.183,.291],.017,ze),e.rod([-.158,1.183,.242],[-.306,1.183,.291],.017,ze),e.blob(-.306,1.18,.31,.061,.061,.028,hi);else if(P<0&&/抄写员|修士|商人/.test(i)){for(let D=0;D<2;D++)e.loft([[-.24,1.106+D*.079,.271,.151,.101,$e],[-.24,1.12+D*.079,.271,.141,.094,ze],[-.24,1.154+D*.079,.271,.141,.094,ze],[-.24,1.169+D*.079,.271,.151,.101,$e]],ze,8);e.rod([-.24,1.111,.367],[-.24,1.249,.367],.014,Ye),i==="抄写员"&&e.loft([[-.339,1.172,.28,.007],[-.432,1.366,.246,.026,.055],[-.46,1.55,.228,.002]],ze)}else if(P<0&&i==="药师")for(let D=-2;D<3;D++){const X=[-.287+D*.061,1.417-.043*_s(D),.259+.046*En(D*2)];e.rod([-.291,.976,.259],X,.009,3626803,.006),e.blob(...X,.045,.047,.042,D%2===0?11635148:ze,6)}else if(P<0&&i==="织工"){e.rod([-.285,.949,.253],[-.285,1.406,.253],.022,Ye);for(let D=0;D<6;D++)e.blob(-.285,1.135+D*.036,.253,.086,.035,.085,D%2?11884870:ze,8)}else P<0&&i==="酿酒师"&&e.loft([[-.284,1.126,.242,.114,.114,Cr],[-.284,1.152,.242,.126,.126,Fi],[-.284,1.19,.242,.138],[-.284,1.324,.242,.131],[-.284,1.346,.242,.127,.127,Fi],[-.284,1.36,.242,.114]],Ye,10);if(!(P<0)){if(h)e.blob(-.068,1.085,.26,.173,.18,.083,Ye,10),e.blob(-.068,1.085,.34,.052,.052,.008,Cr),e.rod([-.031,1.102,.288],[.366,1.553,.285],.035,$e),e.rod([-.163,.973,.342],[.366,1.553,.323],.009,ze);else if(c){e.loft([[.284,.524,.135,.009],[.317,.783,.305,.019],[.294,1.076,.268,.024],[.327,1.361,.302,.018],[.283,1.623,.116,.008]],Ye),e.rod([.284,.524,.135],[.283,1.623,.116],.004,ze);for(let D=0;D<3;D++)e.rod([.059,.896,-.211],[.188+D*.047,1.681,-.227],.014,$e,.023)}else if(o||n.magic||d||s||l){const D=o||n.magic?1.842:s?1.998:l?1.346:1.596,X=[.311,D,.281];if(e.rod([.248,l?.812:.162,.218],X,.019,$e,.024),o||n.magic){for(const G of[-1,1])e.loft([[...X,.035],[.311+G*.075,D+.098,.285,.026],[.311+G*.05,D+.175,.277,.004]],hi);e.loft([[.311,D+.028,.281,.003],[.311,D+.116,.281,.054],[.311,D+.238,.281,.003]],x,5)}else if(l)e.rod([.306,D,.176],[.306,D,.41],.082,Fi,i==="矿工"?.006:.069,4);else if(s)e.loft([[...X,.012],[.31,D+.071,.282,.057,.021],[.32,D+.275,.29,.002]],Fi,4);else if(i==="渔夫")e.loft([[...X,.018],[.357,1.884,.413,.013],[.368,1.975,.624,.009],[.409,1.988,.798,.003]],Ye),e.rod([.409,1.988,.798],[.409,.731,.798],.003,ze),e.blob(.409,.727,.798,.019,.038,.019,g);else if(i==="农夫"){e.rod([.219,D,.28],[.406,D,.28],.016,Ye);for(let G=-1;G<2;G++)e.rod([.31+G*.086,D,.28],[.31+G*.086,D+.226,.288],.013,Fi,.005)}else e.loft([[...X,.024],[.329,D+.081,.267,.025],[.409,D+.086,.238,.02],[.439,D+.038,.229,.011]],Ye)}}}return e.finish((r?.445:.36)*(.96+.07*t())*(n.age<16?.83:1),n.name,t()*Kn)}function lh(n,t,e,i){return(r,s,o,a)=>{const c=Bn(0,n*r-t),l=s-e,d=Da(c/i),h=a*(.33+.43*d)*Da(11*d);return[n*(t+c*En(h)-l*ce(h)),e+l*En(h)+c*ce(h)-.11*o*d*a,o+.056*a*d]}}function W_(n,t,e){const{dark:i,body:r,light:s,edge:o,gem:a,variety:c,sweep:l,pattern:d}=e;n.pose=lh(t,.31,1.18,4.45);const h=[.32*t,1.155,.37],f=[1.255*t,1.646,.507],u=[t*2.077,1.92,1.16+.4*c],g=[[4.718*t,1.648,-.042],[4.347*t,1.353,-1.133],[3.647*t,1.184,-1.813],[2.775*t,1.177,-2.186],[1.766*t,1.105,-2.233],[.853*t,1.161,-1.911],[.236*t,1.017,-1.482],[.333*t,1.093,-.512],h,f];for(let p=0;p<6;p++){const m=1-p/6;g[p][2]+=(l-.5)*m*1.45,g[p][1]+=(c-.5)*m*.68,g[p][0]+=t*.132*ce(p*Un/5)*(l-.5)}const _=(p,m)=>{const S=Rs(u,g[p],m),y=ce(Un*m);return S[0]+=t*y*(p<5?.155:-.047),S[1]+=y*(p<6?.231:.1),S[2]+=y*(p<4?.323-p*.066:.027),S};for(let p=0;p<g.length-1;p++){const m=(S,y)=>{const x=p<6?.122+.034*c:0,E=(.005+.995*S)*(1-x*ce(Un*y)*S*S),w=Rs(_(p,E),_(p+1,E),y);return w[1]+=ce(Un*y)*E*(.128-.192*S*S),w};if(n.fabric(12,8,(S,y)=>{const x=ce(Un*y),E=S===1?i:S>.904?o:Ai(i,s,.044+S*x*.744);return[...m(S,y),E,.88+.23*En(12*Un*y+S*4)]}),p<6){for(let S=1;S<4;S++){const y=S/4;n.loft([.125,.25,.375,.5,.625,.75,.875,.984].map(x=>{const[E,w,T]=m(x,y*(.62+.38*x));return[E,w+.011,T,.006+x*.002]}),Ai(i,o,.17),3)}if(d===0||p%2!==d%2){const S=[a,s,i,i,o,i];n.fabric(5,12,(y,x)=>{const E=[.014,.184,.371,.683,.844,1][Math.round(y*5)],[w,T,A]=m(.73-.059*ce(p*1.273)+(.108+d*.027)*E*En(Kn*x),.5+(.177-d*.024)*E*ce(Kn*x));return[w,T+.021+.018*(1-y),A,S[Math.round(y*5)]]})}}if(n.loft(Array.from({length:9},(S,y)=>{const x=y/8;return[..._(p,x),(.052-.039*x)*(p===0?1.66:1),void 0,y===8?o:p===0?i:r]}),i,6),p<6){const[S,y,x]=g[p];n.loft([[S,y,x,.027],[S+.066*t,y-.016,x-.061,.021],[S+.079*t,y+.021,x-.15,.002]],o,5)}}n.loft([[...h,.165],[.678*t,1.314,.395,.138],[...f,.107],[1.723*t,1.754,.921,.097],[...u,.109]],r,9,[0,1,0],s),n.blob(...u,.139,.119,.142,i);for(let p=0;p<3;p++){const[m,S,y]=u;n.loft([[m+p*.042*t,S,y,.069-p*.012],[m+(.046+p*.09)*t,S+.144,y+.134,.039],[m+(.04+p*.122)*t,S+.177,y+.294-p*.031,.001]],o)}for(let p=0;p<8;p++){const[m,S,y]=_(0,.078+p*.081);n.rod([m,S+.029,y],[m+.09*t,S+.092,y+.088],.036,o,.001)}n.pose=null}function X_(n,t){const{body:e,dark:i,light:r,edge:s,gem:o,rng:a,variety:c,crest:l}=t,d=(a()>.5?1:-1)*(.46+.43*a()),h=(u,g,_,p)=>{const m=Da((-_-1.275)/2.57);return[u+p*.584*m*m,g+p*.243*ce(Un*m),_]};n.pose=h;const f=[[d*.92,1.647,-3.873,.022],[d*1.17,1.352,-3.511,.063],[d*1.09,1.128,-3.225,.087],[d*.826,1.025,-2.855,.114],[d*.43,.998,-2.45,.134],[d*.095,.948,-2.092,.167],[-d*.124,.934,-1.652,.195],[-d*.146,.918,-1.306,.251,.229],[-d*.105,.906,-.95,.343,.302],[0,.888,-.582,.407,.364],[0,.883,-.2,.449,.425],[0,.95,.243,.478,.49],[0,1.017,.529,.387,.422],[0,1.16,.802,.292,.329],[.007,1.342,1.074,.246,.267],[.02,1.47,1.391,.208,.223],[.01,1.502,1.675,.177,.192],[0,1.479,1.91,.175,.183]];if(n.loft(f,e,16,[1,0,0],Ai(r,ze,.42)),n.loft([[d*1.09,1.513,-3.668,.024],[d*.948,1.682,-3.905,.142,.061],[d*.573,1.842,-4.188,.001]],s),l>.5)for(const u of[-1,1])n.loft([[d*1.012,1.499,-3.721,.036],[d*.911+u*.179,1.677,-3.807,.089,.101],[d*.891+u*.269,1.873,-4.038,.002]],r);for(let u=0;u<f.length-1;u++)for(let g=0;g<1;g+=.5){const _=f[u],p=f[u+1],[m,S,y]=Rs(_,p,g),x=oo(_[3],p[3],g),E=oo(_[4]??_[3],p[4]??p[3],g),w=(.094+.134*ce((u+g)/17*Un)+(u>12?.161:0))*(g===0?1:.66)*(.727+.618*l);n.loft([[m,S+E*.819,y,.033+.097*x,.058+.143*x],[m,S+E+.47*w,y-.077,.034,.072],[m,S+E+w,y-w*.86,.001]],g===0?s:i,6);for(const T of[-1,1])n.loft([[m+T*.411*x,S+.679*E,y,.027,.079],[m+T*.576*x,S+.826*E,y-.079,.057,.081],[m+T*.722*x,S+.77*E,y-.183,.001]],g===0?r:e,5)}for(const u of[-1,1])for(const g of[!1,!0]){const _=g?-.783:.502,p=(g?.273:.346)*u,m=[u*(g?.499:.544),g?.263:.311,g?-1.473:.286],S=[p*1.685,g?.482:.62,_+(g?.162:-.257)],y=[p*1.726,g?.387:.397,_+(g?-.362:-.143)];n.loft([[p,.946,_,.214],[p*1.339,.748,_,.182],[...S,.135],[...y,.087],[...m,.076]],e,9,[1,0,0],r),n.blob(...m,.144,.085,.118,i);for(let x=-1;x<2;x++){const[E,w,T]=m,A=g?-1:1;n.loft([[E+x*.062,w,T,.051],[E+x*.098,w-.021,T+.127*A,.036],[E+x*.12,w-.094,T+.149*A,.023],[E+x*.109,w-.138,T+.113*A,.002]],s,5)}}n.pose=null,n.loft([[0,1.512,1.747,.159,.151],[0,1.509,1.977,.267,.216],[0,1.49,2.157,.223,.183],[0,1.445,2.289,.173,.137],[0,1.415,2.519,.144,.1],[0,1.421,2.626,.117,.067]],e,12,[1,0,0],r),n.loft([[0,1.352,1.907,.199,.112],[0,1.311,2.179,.176,.085],[0,1.224,2.418,.14,.057],[0,1.213,2.558,.092,.039]],r,9,[1,0,0],ze);for(const u of[-1,1]){n.blob(u*.211,1.539,2.167,.072,.053,.087,i),n.blob(u*.246,1.554,2.194,.042,.032,.072,o),n.loft([[u*.108,1.593,2.309,.024],[u*.226,1.629,2.142,.052],[u*.306,1.686,1.967,.009]],s),n.blob(.093*u,1.476,2.548,.029,.017,.044,Cr);for(let _=0;_<4;_++){const p=2.282+_*.078;n.rod([u*(.142-_*.008),1.364,p],[u*(.149-_*.008),1.304-(_===3?.068:0),p-.024],.021,ze,.001)}const g=.4+1.22*c;n.loft([[u*.127,1.659,2.066,.102],[u*.237,1.793,1.881,.092],[u*.336,1.851,1.69,.068],[u*.395,1.88,1.474,.042],[u*.42,1.866+.181*g,1.268,.001]],s,9);for(let _=0;_<3+Math.floor(l*3);_++){const p=1.614-_*.076;n.loft([[.183*u,p,2.028,.064],[.314*u,p+.036,1.875,.059],[u*(.503-_*.037),p+.186-_*.106,1.577,.001]],_%2===0?r:i,6)}W_(n,u,t)}n.rod([0,1.613,2.294],[0,1.817,2.222],.064,s,.001)}function $_(n,t){const{body:e,light:i,dark:r,edge:s,gem:o,rng:a,variety:c}=t,l=(h,f,u,g)=>{const[_,p,m]=Rs(h,f,.59),S=[h[2]-f[2],0,f[0]-h[0]];n.loft([[...h,u*.247,.016],[_,p+.057,m,u,.028],[...Rs(h,f,.901),u*.747,.017,i],[...f,.007,.005,s]],g,6,S),n.rod(h,[_,p+.083,m],.009,r,.003,3)};n.loft([[0,.572,-.695,.084,.09],[0,.503,-.408,.186,.17],[0,.534,.012,.269,.236],[0,.581,.295,.233,.261],[0,.62,.53,.135,.142]],e,14,[1,0,0],ze),n.blob(0,.701,.558,.186,.186,.228,i,10),n.loft([[0,.685,.666,.118,.089],[0,.653,.833,.084,.078],[0,.598,.916,.045,.053],[0,.523,.89,.002]],hi,8);const d=.347+.154*c;n.pose=(h,f,u,g)=>[h,f+.122*g*(-u-.445),u];for(let h=-4;h<5;h++){const f=t.longTail?.856*Bn(0,1-_s(h)*.33):.21*t.sweep;l([.019*h,.557,-.475],[d*h*.25,.548+.03*_s(h),-1.608+_s(h)*.094-f],.098,e)}for(const h of[-1,1]){n.pose=null,n.blob(h*.132,.731,.667,.053,.039,.067,r),n.blob(h*.159,.735,.685,.034,.023,.045,o),n.rod([h*.113,.792,.736],[h*.221,.779,.464],.033,s,.009);for(let u=0;u<2+Math.floor(t.crest*4);u++)l([.052*h,.834,.523],[h*(.092+u*.056),1.012-u*.062,.136-u*.084],.054,i);n.rod([.109*h,.381,-.036],[.128*h,.213,-.379],.038,hi,.024);for(let u=-1;u<=1;u++)n.loft([[.128*h,.214,-.369,.022],[h*.135+.034*u,.148,-.371,.016],[h*.138+.044*u,.139,-.322,.006]],hi,5);n.pose=lh(h,.164,.611,2.04);const f=[1.184*h,.843,.363];n.fabric(6,12,(u,g)=>[h*(.143+1.12*g),.574+.24*g+.142*ce(Un*u),.269+.08*g-.778*u,u<.334?e:r,.91+.12*En(Un*12*g)]);for(let u=0;u<10;u++){const g=u/9;l([h*(.265+g*.934),.592+g*.188,.045],[h*(.413+g*1.24),.568+g*.124,-.812-.045*ce(Un*g)],.126,r)}for(let u=0;u<9;u++){const g=u/8;l([h*(.927+.237*g),.757+.078*g,.024+.276*g],[h*(1.614+(.612+.39*t.sweep)*ce(g*1.412)),.654+g*.221,-.798+g*.902],.144,u%2?e:r)}n.loft([[.129*h,.601,.139,.161,.158],[.604*h,.741,.109,.102,.177],[...f,.081,.128],[h*1.996,.876,.146,.008]],i,9,[0,1,0]);for(let u=0;u<16;u++){const g=u/15;l([h*(.154+1.07*g),.712+.221*g,.199+.154*g],[h*(.292+g*1.58),.674+g*.229,-.422+g*g*.182],.114,u%2?e:r),l([h*(.158+1.004*g),.766+.182*g,.27+.114*g],[h*(.226+g*1.436),.759+g*.215,-.077+g*g*.138],.093,u%2?i:e)}}for(let h=0;h<4;h++)n.pose=null,l([0,.665,.397],[a()*.084,.819-.025*h,-.017-h*.085],.081,s)}function q_(n,t,e){const{body:i,dark:r,light:s,edge:o,gem:a,rng:c,variety:l}=t,d=e?1.021:.76;n.loft([[0,d,-.729,.073,.112],[0,d,-.578,.228,.236],[0,d,-.363,.227,.237],[0,d,-.056,.192,.228],[0,d-.018,.214,.244,.294],[0,d+.01,.452,.262,.32],[0,d+.065,.624,.164,.217]],i,12,[1,0,0],s);for(const u of[-1,1]){for(const _ of[!1,!0]){const p=_?-.516:.405,m=(_?.144:.156)*u;n.pose=yo(u*(_?-1:1),d*.847,p,e?.287:.413,.134),n.loft([[m,d+.128,p,.087],[m,d-.013,p,.129,.188],[m,d*.797,p+.023,.106,.123],[m,d*.585,p+(_?.138:-.045),.063,.073],[m,d*.367,p-(_?.119:.023),.045],[m,.162,p-(_?.114:.02),.032,.046,r],[m,.089,p-(_?.092:0),.037]],i,8);const S=p-(_?.061:-.048);if(e)n.loft([[m,.117,S-.024,.047],[m,.052,S,.062,.077],[m,.004,S+.016,.058,.082]],r),n.rod([m,.174,S-.049],[m,.137,S-.072],.023,o,.013);else{n.blob(m,.076,S,.088,.077,.124,r);for(let y=-1;y<2;y++)n.blob(m+y*.048,.04,S+.08,.032,.039,.059,s,5)}}n.pose=null;const g=e?19:9;for(let _=0;_<g;_++){const p=c()*.713-.556,m=c()*.156+.024,y=(.211-p*.05-(p>-.258?.018:0))*Math.sqrt(1-m*m/.065);n.blob(u*y,d+m,p,.019,.018,.029,_%3===0?o:s,5)}}const h=e?1.546:1.079,f=e?.797:.849;n.loft([[0,d-.065,.364,.212,.226],[0,d+.11,.516,.229,.233],[0,h-.144,f-.184,e?.113:.195,.162],[0,h-.054,f-.019,.126]],i,10,[1,0,0],s),n.loft([[0,h,f-.192,.087],[0,h,f-.086,.157,.161],[0,h,f+.078,.154,.143],[0,h-.061,f+.178,.097,.094],[0,h-.108,f+.339,.064,.058]],i,10,[1,0,0],s),n.blob(0,h-.094,f+.339,.068,.052,.053,r),n.loft([[0,h-.132,f+.043,.077],[0,h-.153,f+.193,.072,.028],[0,h-.172,f+.307,.056,.01]],s);for(const u of[-1,1])if(n.blob(.124*u,h+.009,f+.129,.044,.032,.04,r),n.blob(.15*u,h+.011,f+.148,.026,.02,.023,a),n.rod([u*.079,h+.057,f+.166],[u*.164,h+.063,f+.055],.023,o,.016),n.loft([[u*.103,h+.066,f-.096,.044],[u*(e?.227:.146),h+.149,f-.105,.071,.038],[u*(e?.344:.189),h+(e?.218:.296),f-.143,.006]],i),n.loft([[u*.113,h+.087,f-.066,.028],[u*(e?.223:.146),h+.149,f-.072,.042,.015],[u*(e?.314:.179),h+(e?.206:.259),f-.113,.003]],s,5),e){const g=.4+.16*l,_=.58+.263*l,p=y=>[u*(.089+g*ce(y*2.119)),h+.089+_*(.687*y+.313*y*y*y),f-.063-.261*ce(Un*y)],m=Array.from({length:10},(y,x)=>[...p(x/9),.048-.046*x/9,void 0,x<3?Ye:o]);n.loft(m,o,8);const S=3+Math.floor(3*t.crest);for(let y=0;y<S;y++){const x=.172+.716*y/S,[E,w,T]=p(x),A=y%2?1:-1;if(n.loft([[E,w,T,.033],[E+.074*A*u,w+.112,T+.127,.024],[E+.194*A*u,w+.223,T+.171,.016],[E+.176*A*u,w+.336+.048*l,T+.147,.001]],o),y%2===0&&(n.rod([E,w,T],[E,w-.088,T],.005,hi),n.loft([[E,w-.068,T,.003],[E,w-.133,T,.037],[E,w-.205,T,.002]],a,5)),t.pattern===1)for(const v of[-1,1])n.loft([[E+.069*A*u,w+.112,T+.124,.007],[E+.086*A*u+.049*v,w+.135,T+.158,.029,.017],[E+.11*A*u+.113*v,w+.183,T+.151,.001]],7968851,5)}}else{for(let g=0;g<8;g++){const _=g/7,p=(.15+_*.097)*u,m=h+.064-_*.396,S=f-.093-_*.122;n.loft([[.091*u,m,S+.064,.054],[p,m,S-.058,.086],[p+u*.083,m-.143,S-.29,.001]],g%3===0?s:r)}n.rod([.075*u,h-.104,f+.231],[.061*u,h-.213,f+.219],.018,ze,.001)}if(!e){const u=7+Math.floor(t.crest*8);for(let g=0;g<u;g++){const _=g/(u-1),p=.591-1.14*_,m=d+.226+.17*(1-_)**3;n.loft([[0,m-.073,p,.102,.123],[0,m+.028,p-.057,.059,.103],[0,m+.093+.203*(1-_)*l,p-.129-.113*t.sweep,.003]],g%3===0?o:r)}}n.pose=(u,g,_,p)=>[u-p*.317*Bn(0,-_-.61),g-p*.122*Bn(0,-_-.61),_],e?n.loft([[0,d+.057,-.641,.056],[0,d+.105,-.761,.102],[0,d+.217,-.845,.003]],s):n.loft([[0,d+.061,-.647,.093],[.063,d+.014,-.82,.122],[.154,d-.207,-1.024,.146],[.201,d-.31,-1.256,.137],[.191,d-.248,-1.453,.089,.094,s],[.116,d-.127,-1.592,.001]],i,10,[1,0,0],s)}function Y_(n,t){const{body:e,dark:i,light:r,edge:s,gem:o,rng:a,variety:c}=t,l=(f,u,g,_,p,m,S)=>{const y=.78+a()*.27,x=.82+a()*.248;n.loft([[f,u-p,g,_*.717,m*.698,i],[f,u-.647*p,g,_*y,m*x],[f+_*.081,u+.423*p,g-.051*m,_*x,m*y],[f-.062*_,u+p,g-.089*m,_*.647,m*.763,Ai(S,r,.344)]],S,6,[.86,0,-.5])},d=Ai(e,7173946,.751);l(0,.943,0,.393,.216,.315,i),l(0,1.203,0,.348,.154,.292,e),l(0,1.383,0,.417,.163,.379,e),l(0,1.587,0,.576,.223,.384,e),l(0,1.827,.186,.24,.244,.243,i),l(0,2.024,.083,.306,.142,.263,e);for(const f of[-1,1]){n.rod([.036*f,1.902,.392],[f*.168,1.953,.349],.023,o,.028),n.rod([0,1.281,.329],[f*.177,1.516,.347],.028,s),n.rod([0,1.746,.337],[f*.177,1.516,.347],.028,s);for(let u=0;u<3;u++){const g=f*(.307+.115*u),_=1.608+.062*u,p=.272-.033*u;n.rod([g,_,p],[g+f*.031,_-.214,p-.04],.021,o,.009)}n.pose=yo(f,.936,0,.274),l(f*.233,.787,.028,.189,.273,.214,e),l(f*.256,.569,.012,.158,.128,.149,i),l(f*.256,.385,0,.218,.227,.252,e),l(f*.288,.116,.074,.253,.127,.331,i);for(let u=-1;u<2;u++)l(f*.293+.104*u,.092,.317,.087,.081,.073,e);n.pose=yo(-f,1.579,0,.33),l(f*.61,1.613,0,.302,.298,.329,e),l(f*.697,1.313,-.016,.202,.221,.213,i),l(f*.786,1.04,.048,.247,.264,.249,e),l(f*.824,.74,.163,.198,.211,.219,i);for(let u=-1;u<2;u++)l(f*.837+u*.097,.609,.258,.079,.127,.091,e);for(let u=0;u<14;u++){const g=(.461+a()*.314)*f,_=1.846+a()*.047,p=(a()-.5)*.312;l(g,_,p,.071,.054,.09,d),u%3===0&&n.loft([[g,_,p,.037],[g+.063*f,_+.141,p-.026,.061],[g+.103*f,_+.222+a()*.289,p-.065,.001]],u===0?o:s,5)}for(let u=0;u<3;u++){const g=(.528+.069*u)*f;n.loft([[g,1.865,.127,.02],[g+.04*f,1.792,.207,.016],[g+.057*f,1.611,.299,.013],[g+.042*f,1.29+a()*.332,.257,.007]],d,4)}}n.pose=null,n.loft([[0,1.298,.358,.004],[0,1.529,.381,.098,.08],[0,1.709,.344,.003]],o,6);const h=Math.floor(t.crest*3)+1;for(let f=-h;f<=h;f++){const u=f/h;n.loft([[u*.134,2.079,.074,.043],[u*.169,2.197,.038,.069],[u*.23,2.29+.128*c-_s(u)*.118,.009,.001]],s,5)}}function ch(n){const t=Ia(n.id+"|"+n.name),e=Ia(n.species+"/"+n.kind),i=new ah,r=Mo(n.color||4291207).getHSL({}),s=new Ft().setHSL(r.h+(t()-.5)*.026,Vr(.83,r.s+.084),Vr(.632,Bn(.299,r.l*(.917+.157*t())))),o={body:s,dark:ao(s,.32),light:Ai(s,ze,.337),edge:Ai(s,Ir(e,[hi,ze,15191736,11460325]),.845),gem:ao(Ir(e,[16700522,9043967,12251391,16746565]),3.23),rng:t,variety:e(),sweep:e(),crest:e(),pattern:Math.floor(e()*3),longTail:/长尾/.test(n.species)},a=n.size||1;switch(n.kind){case"dragon":return X_(i,o),i.finish(.652+.31*a,n.name,t()*Kn,2.67);case"bird":return $_(i,o),i.finish(.551+.415*a,n.name,t()*Kn,4.21);case"golem":return Y_(i,o),i.finish(a,n.name,t()*Kn);default:return q_(i,o,n.kind==="stag"),i.finish(.222+.687*a,n.name,t()*Kn)}}let Ys;function j_(){const n=new th({alpha:!0,antialias:!0,preserveDrawingBuffer:!0}),t=new lu,e=new Va(-1,1,1,-1,.1,80);t.add(new qd(16773091,13030639,1.25));const i=new Lc(16769453,2.52),r=new Lc(12513023,2.63);i.position.set(-5,6,4),r.position.set(4,3,-6),t.add(i,r);let s,o,a,c,l,d,h,f=!0;function u(){if(h=null,!s||!o)return;const S=Math.round(s.clientWidth*2),y=Math.round(s.clientHeight*2);if(!(!S||!y)){if((S!==n.domElement.width||y!==n.domElement.height)&&(n.setSize(S,y,!1),f=!0),f){o.rotation.set(l,c,0);const x=new Wi().setFromObject(o,!0),E=x.getSize(new it),w=.554*Bn(E.y,E.x*y/S);x.getCenter(e.position),e.position.z+=25,e.top=w,e.bottom=-w,e.left=-w*S/y,e.right=w*S/y,e.updateProjectionMatrix(),n.render(t,e),f=!1}s.width=S,s.height=y,s.getContext("2d").drawImage(n.domElement,0,0)}}function g(){f=!0,h||(h=requestAnimationFrame(u))}function _(S){!d||d.id!==S.pointerId||(c=d.startYaw+(S.clientX-d.x)*.019,l=Bn(-.32,Vr(1.32,d.startPitch+(S.clientY-d.y)*.012)),g())}function p(){d=null,window.removeEventListener("pointermove",_),window.removeEventListener("pointerup",p),window.removeEventListener("pointercancel",p)}const m=new ResizeObserver(()=>{s&&(s.clientWidth*2!==s.width||s.clientHeight*2!==s.height)&&g()});return(S,y)=>{const x=S&&y&&[y.id,y.name,y.role,y.species,y.color,y.magic,y.age>58].join("|");x!==a&&(p(),o&&(t.remove(o),o.children[0].geometry.dispose(),o.children[0].material.dispose(),o=null),a=x,x&&(o=y.species?ch(y):yu(y),c=y.species?-.79:-.49,l={dragon:.746,bird:.65}[y.kind]||.157,t.add(o),f=!0)),!(s===S&&!f)&&(s&&(s.onpointerdown=s.onkeydown=null),m.disconnect(),s=S,!(!s||!y)&&(s.tabIndex=0,s.setAttribute("aria-label",y.name+"的微缩模型，拖动或按左右方向键旋转"),s.onpointerdown=E=>{E.button!==0||d||(d={id:E.pointerId,x:E.clientX,y:E.clientY,startYaw:c,startPitch:l},window.addEventListener("pointermove",_),window.addEventListener("pointerup",p),window.addEventListener("pointercancel",p))},s.onkeydown=E=>{(E.key==="ArrowLeft"||E.key==="ArrowRight")&&(E.preventDefault(),c+=E.key==="ArrowLeft"?-.295:.295,g())},m.observe(s),u()))}}function Qf(n,t){if(!(!n&&!Ys)){if(!Ys)try{Ys=j_()}catch{Ys=e=>{e&&(e.hidden=!0)}}Ys(n,t)}}const{PI:Lr,sin:Oe,cos:ui,max:uh,sqrt:td,pow:ed,exp:fh}=Math,ca=2*Lr,Hc=n=>Math.min(1,uh(0,n)),Qi=n=>(n=Hc(n),n*n*(3-2*n)),ua=n=>n-Math.floor(n),nd=n=>fh(-n*n),id={ward:[16,8.8,"#47bfff","#ffe295"],harvest:[14,8.2,"#b5ed70","#ffbf49"],magic:[4,6.7,"#54eaff","#b098ff"],attack:[3,6.3,"#ff4412","#ffb536"],ruin:[2,1/0,"#9760ff","#eaa3ff"]},bu=`
uniform vec3 primary, secondary;
uniform float fade, age;
void shine(float energy, float tint, float whiteness, float density) {
  float v = max(0.,energy * fade);
  vec3 c = mix(mix(primary,secondary,tint),vec3(1.),clamp(whiteness,0.,1.));
  gl_FragColor = vec4(c, min(1.,v)*density);
  #include <colorspace_fragment>
  gl_FragColor.rgb *= min(v,1.7);
}
`,rd=`
varying vec3 local;
varying float facing;
void main() {
  local = position;
  vec4 v = modelViewMatrix*vec4(position,1.);
  vec3 view = isOrthographic ? vec3(0.,0.,1.) : normalize(-v.xyz);
  facing = abs(dot(view, normalize(normalMatrix * normal)));
  gl_Position = projectionMatrix * v;
}
`,Z_=bu+`
varying vec3 local;
uniform float pattern;
uniform float tint;
void main() {
  float r = length(local.xy);
  float width = max(.0019,.5*fwidth(r));
  float edge = abs(r-.95);
  float lines = min(edge, abs(r-.925));
  if(pattern < 3.5){
    float a = atan(local.y,local.x);
    float count = pattern < .5 ? 12. : pattern < 1.5 ? 16. : pattern < 2.5 ? 7. : 8.;
    float sector = 6.2831853/count;
    float t = mod(a+sector*.5,sector)-sector*.5;
    vec2 p = vec2(t*.85, r-.85);
    float petal = abs(abs(p.y)+abs(p.x)*.18*count*.16-.076);
    float star = abs(abs(p.y)*.60+abs(p.x)-.034);
    float meridian = max(abs(p.x),abs(p.y)-.104);
    float ticks = max(abs(fract(a*22.91831+.5)-.5)*.04,abs(r-.970)-.009);
    float bead = length(vec2(abs(p.x)-.112,p.y))-.009;
    float filigree = min(min(star,petal),min(meridian,bead));
    if(pattern>.5 && pattern<1.5) {
      // A sheaf of grain at each bearing.
      float ear = abs(abs(p.y)+1.35*p.x*p.x*3.-.073);
      float barbs = abs(fract((p.y-.67*abs(p.x))/.031)-.5)*.031;
      filigree = min(min(meridian,ear),max(barbs,max(abs(p.x)-.044,abs(p.y)-.056)));
    } else if(pattern>1.5 && pattern<2.5) {
      float moon = abs(length(p)-.056);
      float crescent = abs(length(p-vec2(.022,.006))-.044);
      float rays = max(abs(p.y),.083-abs(p.x));
      filigree = min(min(moon,crescent),min(rays,bead));
    }
    lines = min(lines,min(min(abs(r-.775),ticks),filigree));
  }
  float glow = exp(-edge*32.);
  float fine = 1.-smoothstep(.0,width*1.7,lines);
  float v = (.245*glow + .81*fine) * min(1.,.006/width);
  shine(v, tint, fine*.24, .73);
}
`,K_=bu+`
varying vec3 local;
varying float facing;
void main() {
  float edge = pow(1.-min(facing,1.),3.);
  float rise = fract(local.y*.72-age*.24);
  float wave = exp(-abs(rise-.5)*55.);
  float flutter = sin(local.x*13.+age)*sin(8.*local.z-age*.6);
  float stripe = fract(atan(local.z,local.x)*1.9098593+.5+age*.019);
  float arc = exp(-abs(stripe-.5)*170.);
  float e = .021 + edge*(.5+.06*flutter) + wave*(.082+.13*edge)
    + .125*arc*(1.-local.y) + .18*exp(-local.y*17.);
  shine(e,.0,edge*.54,.63);
}
`,J_=`
attribute vec4 source;
attribute vec4 target;
attribute vec3 ink;
varying vec2 uvPoint;
varying vec3 light;
void main() {
  vec4 v = modelViewMatrix * vec4(source.xyz,1.);
  vec2 p = position.xy;
  float s = length(modelViewMatrix[0].xyz)*source.w;
  if(target.w < .0) {
    vec4 w = modelViewMatrix * vec4(target.xyz,1.);
    vec2 dir = w.xy - v.xy;
    if(!isOrthographic) dir = w.xy*v.z - v.xy*w.z;
    vec2 crossAxis = vec2(dir.y,-dir.x)/max(length(dir),.0000001);
    v = mix(v,w,p.y*.5+.5);
    v.xy += s*crossAxis*p.x;
  } else {
    v.xy += s*p*vec2(1.,ink.z);
  }
  uvPoint = p;
  light = vec3(ink.xy,target.w);
  gl_Position = projectionMatrix*v;
}
`,Q_=bu+`
varying vec2 uvPoint;
varying vec3 light;
void main() {
  vec2 p = abs(uvPoint);
  float d = dot(p,p);
  float v = 0.;
  float hot = 0.;
  if(light.z < .0){
    float g = max(.1,.68*fwidth(uvPoint.x));
    hot = exp(-p.x*p.x/(g*g)) * min(1.,.15/g);
    v = .85*hot + .29*exp(-p.x*p.x*5.);
  } else if(light.z < .5){
    v = exp(-5.5*d);
  } else {
    hot = exp(-d*112.);
    float flare = exp(-min(p.x,p.y)*35.) * pow(max(0.,1.-max(p.x,p.y)),3.);
    v = hot + .42*exp(-d*12.) + light.z * flare;
  }
  shine(light.x*v,light.y,hot*.85, .78);
}
`;function tv(){const n=new Yd;n.setIndex([0,1,2,0,2,3]),n.setAttribute("position",new ne([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3));const t=850,e=new U0(new Float32Array(11*t),11);e.setUsage(Es),n.setAttribute("source",new so(e,4,0)),n.setAttribute("target",new so(e,4,4)),n.setAttribute("ink",new so(e,3,8));let i=0;const r=e.array;function s(c,l,d,h,f,u,g=1,_=1,p=0,m=0,S=0){f<.004||i>=r.length||(r[i++]=c,r[i++]=l,r[i++]=d,r[i++]=h,r[i++]=p,r[i++]=m,r[i++]=S,r[i++]=_,r[i++]=f,r[i++]=u,r[i++]=g)}function o(c,l,d,h,f){s(c[0],c[1],c[2],d,h,f,1,-1,l[0],l[1],l[2])}function a(){n.instanceCount=i/11,e.clearUpdateRanges(),e.addUpdateRange(0,i),e.needsUpdate=!0,i=0}return{geo:n,dot:s,trail:o,finish:a}}function sd(n,t){const e=new gu(.73,1,128),i=new _u(1,64,32,0,ca,0,Lr/2),r=[];let s=0;function o(d){const[{root:h,spray:f}]=r.splice(d,1);n.remove(h),h.children.forEach(u=>u.material.dispose()),f.geo.dispose()}function a(d,h,f,u="magic",g){const[_,p,m,S]=id[u]||id.magic,y=u==="ruin",x=u==="attack",E=u==="harvest",w=u==="ward";if(y){const k=r.find(et=>et.ruin);if(k){k.root.position.set(d,h,f),k.root.scale.setScalar(g||_);return}}r.length>=8&&o(r.findIndex(k=>!k.ruin));const T=new Ei;T.name="fx-"+u,T.position.set(d,h,f),T.scale.setScalar(g||_);const A={primary:{value:new Ft(m)},secondary:{value:new Ft(S)},fade:{value:1},age:{value:0}},v=(k,et,ft=rd,z={})=>{const rt=new kn({vertexShader:ft,fragmentShader:et,uniforms:{...A,...z},transparent:!0,depthWrite:!1,premultipliedAlpha:!0,side:k===i?Vi:je,toneMapped:!1});rt.forceSinglePass=!0;const J=new He(k,rt);return J.frustumCulled=!1,J.renderOrder=18+T.children.length,J.raycast=()=>{},T.add(J),J},M=w?v(i,K_):null,L=v(e,Z_,rd,{pattern:{value:w?0:E?1:y?2:x?4:3},tint:{value:y?.1:w?.03:.8}});L.rotation.x=-Lr/2,x&&(L.material.uniforms.fade={value:0});const P=tv(),{dot:C,trail:U}=P;v(P.geo,Q_,J_);let I=((t|0)^Math.imul(y?313:++s,2654435769))>>>0;const D=()=>(I=Math.imul(I,1664525)+1013904223>>>0)/4294967296,X=Array.from({length:y?56:E?290:160},()=>[ca*D(),D(),D(),D(),D()]),G=D()*ca;function nt(k){A.age.value=k,A.fade.value=y?.81+.12*Oe(k*1.65):Qi((k+.08)/.54)*Qi((p-k)/1.8);const et=Qi((k-.12)/1.6),ft=1-ed(1-Hc(k/1.4),3);if(L.rotation.z=G+k*(y?.12:.18),M&&M.scale.set(ft,.04+et*1.22,ft),y){L.position.y=.6+.079*Oe(k*1.42),L.scale.setScalar(.91),C(0,1.06,0,.42,.31,.14,4.2,0),C(0,1.04,0,.066,.53,.58,25,0),C(0,.63,0,.45,.7,.7,1.2);for(const[z,rt,J,V,Q]of X){const dt=ua(rt+k*(.095+.112*V)),gt=(.043+.63*Q)*(1-dt*.85);C(ui(z+2*dt)*gt,.19+dt*2.31,Oe(z+2*dt)*gt,.04+J*.065,Oe(dt*Lr)*(.6+Q),J,1.29)}}else if(x){const z=k-1.44,rt=Q=>[2.3*Q*ui(G),.19+3.25*Q+1.9*Q*Q,2.3*Q*Oe(G)],J=uh(0,-z/1.44),V=1-Qi(z/.26);if(L.visible=z>0&&z<1.25,L.position.y=.14,L.scale.setScalar(.19+1.41*(1-ed(1-Hc(z/1.32),3))),L.material.uniforms.fade.value=1-Qi((z-.2)/.93),V>0){let Q=rt(J);C(...Q,.53,V,.18,1,0),C(...Q,.94,V*1.9,1,1.33,1.52);for(let dt=1;dt<=40;dt++){const gt=dt/40,Mt=rt(J+.46*gt);U(Q,Mt,.28*(1-gt)+.018,V*(1-gt)*1.3,1-gt),Q=Mt}}if(z>0){const Q=fh(-z*2.96);C(0,.28,0,1.5,Q*1.54,.3,1,0),C(0,.25,0,2,Q*2.4,1,.47,1.2)}for(const[Q,dt,gt,Mt,Rt]of X){if(z<.13){const B=ua(dt+k*1.48),$t=.018+.35*gt*B,[Bt,Ot,Lt]=rt(J+B*.52);C(Bt+ui(Q)*$t,Ot,Lt+Oe(Q)*$t,.027+.093*Rt,(1-B)*V,Mt)}if(z<0)continue;const Ut=z*(.52+Mt*1.52)-z*z*1.04;if(Ut>0){const B=(.22+dt)*z;C(ui(Q)*B,Ut+.21,Oe(Q)*B,.042+.13*gt,1.37*Qi(Ut*5),gt,1.55)}if(Rt<.51){const B=ua(dt+z*(.28+gt*.5)),$t=(.18+Mt*.72)*(1-B*.55);C(ui(Q)*$t,.07+B*1.3,Oe(Q)*$t,.075+.31*Mt,Oe(B*Lr)*(1-Qi(z/5)),gt,1.23,Rt<.15?0:.62)}}}else{const z=w||E?1:1.85;L.scale.setScalar(ft),L.position.y=.025+.056*et+(E?.06*et:0);const rt=E?17:w?6:3;for(let V=0;V<rt;V++){const Q=G+ca*V/rt;if(E){const Ut=.5+.5*Oe(2.4*k+3.83*V),B=(.7+.22*Oe(13.5*V))*ft;C(ui(Q)*B,.23*et,Oe(Q)*B,.075,.25*et*(.25+Ut),.88,3+4*Ut,0),C(ui(Q)*B,.13*et,Oe(Q)*B,.103,.98*Ut,.79,1.8);continue}const dt=Ut=>{if(w){const Ot=1.51*Oe(k*.83+V*.91-Ut),Lt=Q+k*.21-Ut*.25;return[Oe(Ot)*ui(Lt)*ft,.07+1.24*ui(Ot)*et,Oe(Ot)*Oe(Lt)*ft]}const B=.5+.485*Oe(k*1.64-Ut),$t=Q+k*2.4-Ut*1.57,Bt=(.23+.38*Oe(Lr*B))*ft;return[Bt*ui($t),.1+1.62*B*et,Bt*Oe($t)]};let gt=dt(0);const Mt=V%2,Rt=Qi(k/.6);gt[1]>0&&C(...gt,.122*z,1.35*Rt,Mt,1.4);for(let Ut=1;Ut<=56;Ut++){const B=Ut/56,$t=dt(B*1.9);U(gt,$t,.017*z,Rt*(1-B)*.86,Mt),gt=$t}}const J=nd((k-1.64)*2);E||(C(0,et*(w?1.28:1.7),0,.4*z,J,1,1,0),C(0,et*(w?1.28:1.7),0,.61*z,J*1.6,1,.72,1.4));for(const[V,Q,dt,gt,Mt]of X){const Rt=ua(Q+k*(.138+.33*gt)),Ut=(w?td(1-Rt*Rt)*(.94+.105*dt):td(dt)*(.91+.12*Rt))*ft,B=V+Rt*(E?.22:1.35),$t=(.43+.83*nd((Rt-.6)*10))*Oe(Rt*Lr)*ft,Bt=.048+Rt*et*(w?1.24:E?.23+.49*Mt:1.6);C(ui(B)*Ut,Bt,Oe(B)*Ut,(.017+.044*gt)*z,$t,E?Mt*.81+.19:Mt,1+.84*Mt)}}P.finish()}n.add(T),r.push({root:T,ruin:y,draw:nt,spray:P,duration:p,t:0}),nt(0)}function c(d,h){if(h>0)for(let f=r.length-1;f>=0;f--){const u=r[f];u.t+=h,u.t>=u.duration?o(f):u.draw(u.t)}}function l(){for(;r.length;)o(r.length-1);e.dispose(),i.dispose()}return{cast:a,update:c,dispose:l}}const{abs:xn,min:fi,max:Ln,round:lo,floor:ir,hypot:fa,sin:ev,cos:nv}=Math,Zn=4,bo=51*Zn,So=44*Zn,se=2*bo+1,Ur=2*So+1,tr=se*Ur,to=n=>(n%se-bo)/Zn,eo=n=>(ir(n/se)-So)/Zn,da=n=>({x:to(n),z:eo(n)}),Ul=(n,t)=>fi(se-2,Ln(1,lo(n*Zn)+bo))+fi(Ur-2,Ln(1,lo(t*Zn)+So))*se,od=[1,-1,se,-se,1+se,-1+se,1-se,-1-se];function iv(n){const{river:t,span:e,bridges:i,wall:r,paths:s}=n,o=new Uint8Array(tr),a=o.slice();for(let L=1;L<Ur-1;L++){const P=eo(L*se),C=t(P),U=e(P)+(P>=-20&&P<=-12?1.17:.69);for(let I=1;I<se-1;I++){const D=xn(to(I)-C)-U;D>0&&(o[I+se*L]=D<.45?28:21)}}function c(L,P,C,U,I){const D=Ln(1,ir(L*Zn)+bo),X=fi(se-2,Math.ceil(C*Zn)+bo),G=Ln(1,ir(P*Zn)+So),nt=fi(Ur-2,Math.ceil(U*Zn)+So);for(let k=G;k<=nt;k++)for(let et=D;et<=X;et++)I(et+se*k,to(et),eo(k*se))}function l(L,P,C,U){const I=P.x-L.x,D=P.z-L.z,X=I*I+D*D||1;c(fi(L.x,P.x)-C,fi(L.z,P.z)-C,Ln(L.x,P.x)+C,Ln(L.z,P.z)+C,(G,nt,k)=>{const et=Ln(0,fi(1,((nt-L.x)*I+(k-L.z)*D)/X)),ft=((nt-L.x-I*et)**2+(k-L.z-D*et)**2)/(C*C);ft<=1&&(o[G]=U?fi(o[G],10+lo(ft*9)):0)})}for(const{arr:L,width:P}of s)for(let C=1;C<L.length;C++)l(L[C-1],L[C],P*.57+.12,!0);for(const{x:L,z:P,width:C,length:U}of i)c(L-U/2,P-C/2-.2,L+U/2,P+C/2+.2,(I,D,X)=>{xn(D-L)>U/2||(xn(X-P)<C/2-.25?o[I]=10:xn(X-P)<C/2+.16&&(o[I]=0))});for(let L=0;L<r.length;L++){const P=r[L],C=r[(L+1)%r.length],U=fa(C.x-P.x,C.z-P.z)||1,I=D=>({x:P.x+(C.x-P.x)*D/U,z:P.z+(C.z-P.z)*D/U});if(l(P.gate?I(1.47):P,C.gate?I(U-1.47):C,.56,!1),P.gate){const D=r[(L+r.length-1)%r.length],X=fa(C.x-D.x,C.z-D.z)||1;for(const G of[-1,1]){const nt={x:P.x+G*1.75*(C.x-D.x)/X,z:P.z+G*1.75*(C.z-D.z)/X};l(nt,nt,.86,!1)}}else l(P,P,.93,!1)}const d=new Int32Array(tr),h=new Int32Array(tr),f=new Int32Array(tr),u=new Int32Array(tr),g=new Float32Array(tr),_=new Float32Array(tr),p=new Uint8Array(n.buildings.length);let m=!1,S=0,y=0;function x(L,P){const C=Ul(L,P);if(a[C])return C;const U=C%se,I=ir(C/se);let D=-1,X=1/0;const G=nt=>{if(!a[nt])return;const k=(to(nt)-L)**2+(eo(nt)-P)**2;k<X&&(X=k,D=nt)};for(let nt=1;nt<Ln(se,Ur);nt++){const k=Ln(1,U-nt),et=fi(se-2,U+nt);for(let ft=k;ft<=et;ft++)I>=nt+1&&G(ft+se*(I-nt)),I+nt<Ur-1&&G(ft+se*(I+nt));for(let ft=Ln(1,I-nt+1);ft<=fi(Ur-2,I+nt-1);ft++)U>=nt+1&&G(U-nt+se*ft),U+nt<se-1&&G(U+nt+se*ft);if(D>=0&&(nt+.5)**2>X*Zn*Zn)break}return D}function E(L){let P=!m;for(const D of L.buildings){const X=D.built?1:0;p[D.id]!==X&&(P=!0,p[D.id]=X)}if(!P)return!1;a.set(o);for(const D of L.buildings)if(D.built){const X=nv(D.rot),G=ev(D.rot),nt=fa(D.w,D.d)/2+.62;c(D.x-nt,D.z-nt,D.x+nt,D.z+nt,(k,et,ft)=>{const z=et-D.x,rt=ft-D.z,J=Ln(xn(z*X-rt*G)-D.w/2,xn(z*G+rt*X)-D.d/2);J<.235?a[k]=0:J<.405&&a[k]&&(a[k]+=5)})}const{x:C,z:U}=n.sites.town,I=x(C,U);if(I>=0){let D=1;d[0]=I,a[I]|=128;for(let X=0;X<D;X++){const G=d[X];for(let nt=0;nt<4;nt++){const k=G+od[nt],et=a[k];et&&et<128&&(a[k]=et|128,d[D++]=k)}}for(let X=0;X<tr;X++)a[X]=a[X]&128?a[X]&127:0}return m=!0,!0}function w(L,P){const C=Ul(L,P);if(a[C]&&xn(L-to(C))<=.125&&xn(P-eo(C))<=.125)return{x:L,z:P};const U=x(L,P);return U===-1?n.sites.town:da(U)}function T(L,P){for(;P>0;){const C=P-1>>1,U=d[C];if(g[U]<=g[L])break;d[P]=U,h[U]=P,P=C}d[P]=L,h[L]=P}function A(){const L=d[0],P=d[--y];let C=0;for(;2*C+1<y;){let U=2*C+1;U+1<y&&g[d[U+1]]<g[d[U]]&&U++;const I=d[U];if(g[P]<=g[I])break;d[C]=I,h[I]=C,C=U}return d[C]=P,h[P]=C,f[L]=-S,L}function v(L,P){const C=L%se,U=ir(L/se),I=P%se-C,D=ir(P/se)-U,X=2*Ln(xn(I),xn(D));let G=L,nt=0;for(let k=1;k<=X;k++){const et=lo(C+I*k/X)+se*lo(U+D*k/X);if(!a[et])return!1;if(xn(G-et)>1&&xn(G-et)!==se){const ft=et%se-G%se;if(!a[G+ft]||!a[et-ft])return!1}nt+=a[et],G=et}return nt*fa(I,D)<=1.13*(_[P]-_[L])*X}function M(L,P,C,U){const I=x(L,P),D=x(C,U);if(I<0||D<0)return[];const X=w(C,U);if(I===D)return[X];const G=D%se,nt=ir(D/se);for(++S>=2147483647&&(f.fill(0),S=1),y=0,f[I]=S,g[I]=_[I]=0,T(I,y++);y;){const ft=A();if(ft===D)break;for(let z=0;z<8;z++){const rt=ft+od[z];if(!a[rt]||f[rt]===-S)continue;if(z>=4){const gt=z%2?-1:1;if(!a[ft+gt]||!a[rt-gt])continue}const J=_[ft]+(a[ft]+a[rt])*(z>=4?.707107:.5),V=f[rt]===S;if(V&&J>=_[rt])continue;const Q=xn(rt%se-G),dt=xn(ir(rt/se)-nt);g[rt]=J+18.5*(Ln(Q,dt)+.414214*fi(Q,dt)),u[rt]=ft,f[rt]=S,_[rt]=J,T(rt,V?h[rt]:y++)}}if(f[D]!==-S)return[da(I)];const k=[D],et=[];for(let ft=D;ft!==I;)ft=u[ft],k.push(ft);a[Ul(L,P)]||et.push(da(I));for(let ft=k.length-1;ft>0;){let z=ft-1;for(;z>0&&ft-z<42&&v(k[ft],k[z-1]);)z--;et.push(z===0?X:da(k[z])),ft=z}return et}return E(n),{update:E,path:M,snap:w}}const{sin:rn,cos:Gr,PI:Ua,atan2:rv,hypot:ad,max:Eo,min:Vc}=Math;function sv(n,t){const e=n.sites.gate,i=n.paths[0].arr,r=i.findIndex(c=>ad(c.x-e.x,c.z-e.z)<.01),s=i.slice(0,r+1).reverse();let o=0;const a=s.map(({x:c,z:l},d)=>(d&&(o+=ad(c-s[d-1].x,l-s[d-1].z)),{x:c,z:l,s:o}));return(c,l=0)=>{let d=1;for(;d<a.length-1&&a[d].s<c;)d++;const h=a[d-1],f=a[d],u=Be((c-h.s)/(f.s-h.s)),g=rv(h.x-f.x,h.z-f.z),_=Mn(h.x,f.x,u)+Gr(g)*l,p=Mn(h.z,f.z,u)-rn(g)*l;return{x:_,z:p,y:Eo(.01,t(_,p)),ang:g}}}function ld(n,t,e,i){const s=yu({id:e?"guard":"rival",name:e?"南门卫队":"南岭军团",role:"巡夜人",age:32}).children[0],o=s.geometry.attributes.color;for(let f=0;f<o.count;f++){const u=o.getX(f),g=o.getY(f),_=o.getZ(f);u>g*5&&u>_*6&&(e?o.setXYZ(f,u*.125,u*.525,u*1.51):o.setXYZ(f,u*1.77,g*.61,_*.62))}const a=new Ha(s.geometry,s.material,t);a.castShadow=a.receiveShadow=!0,a.frustumCulled=!1,a.instanceMatrix.setUsage(Es);const c=new Ve,l=[];for(let f=0;f<t;f++)l.push(.377+i()*.033),a.setColorAt(f,new Ft().setScalar(.74+i()*.42)),a.setMorphAt(f,s);n.add(a);function d(f,u,g,_,p){const m=rn(_*7.9+.38*f)*p;c.rotation.set(0,g,m*.019),c.scale.setScalar(l[f]),c.position.set(u.x,u.y+.008*m*m,u.z),c.updateMatrix(),a.setMatrixAt(f,c.matrix),s.morphTargetInfluences[0]=Eo(0,-m),s.morphTargetInfluences[1]=Eo(0,m),a.setMorphAt(f,s)}function h(){a.instanceMatrix.needsUpdate=!0,a.morphTexture.needsUpdate=!0}return{place:d,finish:h}}function ov(n){const t=[],e=[],i=[],s=new Ft;function o(h,f,u,g,_,p){s.set(_),t.push(f,u,g),e.push(s.r,s.g,s.b),i.push({i:h,x:f,y:u,z:g,wave:p})}function a(h,f,u,g,_,p=!1){o(h,...f,_,p),o(h,...u,_,p),o(h,...g,_,p)}for(let h=0;h<4;h++){const f=h===0?1.93:h===3?1.64:1.54;for(let p=0;p<6;p++){const m=(S,y,x)=>[y*rn(Ua*S/3),x,y*Gr(Ua*S/3)];for(const[S,y,x,E,w]of[[0,f,.022,.014,6438949],[f,f+.057,.023,.051,16762977],[f+.057,f+.14,.051,0,16762977]]){const T=m(p,x,S),A=m(p+1,x,S),v=m(p,E,y),M=m(p+1,E,y);a(h,T,A,M,w),E&&a(h,T,M,v,w)}}const u=14,g=14,_=(p,m)=>{const S=p/u,y=m/g,x=Eo(0,S-.739)*(1-Math.abs(2*y-1));return[(S-x)*f*.631,f*(.974-y*.373-.033*S),0]};for(let p=0;p<g;p++)for(let m=0;m<u;m++){const S=Math.abs(m-5.5)+Math.abs(p-6.5),y=p===0||p===g-1||m===0||m===u-1,x=h===3?1458816:11668768,E=y||S===4||S<2?16762977:m>8?h===3?2110550:6033697:x,w=_(m,p),T=_(m+1,p),A=_(m,p+1),v=_(m+1,p+1);a(h,w,A,v,E,!0),a(h,w,v,T,E,!0)}}const c=new Re,l=new ne(t,3);c.setAttribute("position",l.setUsage(Es)),c.setAttribute("color",new ne(e,3));const d=new He(c,new hr({vertexColors:!0,side:je,roughness:.76}));return d.frustumCulled=!1,n.add(d),(h,f)=>{for(let u=0;u<i.length;u++){const{i:g,x:_,y:p,z:m,wave:S}=i[u],y=h[g],x=f*4.23+g*.96-_*6.27+p*.84,E=S?Vc(1,_*2):0;l.setXYZ(u,y.x+_,y.y+p+E*.043*rn(x*.81),y.z+m-.32*_+E*(.13*rn(x)+.036*Gr(x*2.13)))}l.needsUpdate=!0,c.computeVertexNormals()}}function av(n,t){const e=new Ha(new mu([[.14,0],[.14,.049],[.09,.078],[.083,.18],[.155,.218],[.249,.398],[.252,.433],[.17,.371],[0,.346]].map(u=>new Zt(...u)),12),new hr({color:7358772,metalness:.36,roughness:.69,side:je}),3);e.castShadow=!0,e.frustumCulled=!1,n.add(e);const i=new dr(1,1),r=new Yd;r.index=i.index,r.setAttribute("position",i.attributes.position),r.setAttribute("uv",i.attributes.uv);const s=210,o=u=>{const g=new Aa(new Float32Array(s*4),4);return r.setAttribute(u,g.setUsage(Es)),g},a=o("particle"),c=o("pigment"),l=new kn({transparent:!0,depthWrite:!1,vertexShader:`
      attribute vec4 particle;
      attribute vec4 pigment;
      varying vec4 paint;
      varying vec2 local;
      void main() {
        local=uv*2.-1.;
        paint=pigment;
        vec4 p=modelViewMatrix*vec4(particle.xyz,1.);
        p.xy+=position.xy*particle.w;
        gl_Position=projectionMatrix*p;
      }`,fragmentShader:`
      varying vec4 paint;
      varying vec2 local;
      void main() {
        float f=max(0.,1.-dot(local,local));
        gl_FragColor=vec4(paint.rgb,paint.a*f*f);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),d=new He(r,l);d.frustumCulled=!1,n.add(d);const h=new Se,f=Array.from({length:s},()=>t());return(u,g,_,p)=>{let m=0;function S(y,x,E,w,T,A,v,M){a.setXYZW(m,y,x,E,w),c.setXYZW(m++,T,A,v,M)}for(let y=0;y<3;y++){const{x,y:E,z:w}=u[y];e.setMatrixAt(y,h.makeTranslation(x,E,w));for(let T=0;T<24;T++){const A=f[m],v=(_*.34+A)%1,M=.09+.26*v;S(x+v*v*1.33+M*Gr(A*75)+.2*v*rn(12*v-_*3),E+.64+v*(2.86+.62*A),w+M*rn(A*41),.34+v*1.51,.065,.048,.038,.21*rn(v*Ua)*p)}S(x,E+.56,w,1.74+.165*rn(_*11+y),2.7,.32,.029,.26);for(let T=0;T<23;T++){const A=f[m],v=(_*1.73+A)%1,M=(1-v)*.18;S(x+v*.116+M*rn(A*51)+.066*v*rn(_*9+y),E+.394+v*(.684+rn(_*10+y)*.08),w+M*Gr(A*41),.36-.217*v,4.7,1.09-.98*v,.046,.92-v*.53)}for(let T=0;T<9;T++){const A=f[m],v=(A+_*.72)%1;S(x+v*(.35+.25*rn(52*A)),E+.59+v*1.72,w+.224*rn(21*A),.069,4,1.22,.17,(1-v)*.95)}}for(let y=0;y<35;y++){const x=g[y%g.length],E=(f[m]+_*.47)%1;S(x.x+.38*E,x.y+.082+E*.51,x.z+.2*rn(y*4.6),.56+.73*E,.56,.398,.21,.167*(1-E)*p)}r.instanceCount=m,e.instanceMatrix.needsUpdate=!0,a.needsUpdate=c.needsUpdate=!0}}function lv(n,t,e){const i=new Ei;i.visible=!1,i.name="南岭烽火",n.add(i);const r=ur(t.seed+29171),s=t.sites.gate,o=sv(t,e),a=Array.from({length:15},()=>r()*.086-.043);let c,l,d,h,f,u=-1,g=0,_=0,p=0,m=-1,S=[];function y(E){if(f??(f=e(s.x,s.z)),!E.war){i.visible=!1;return}c||(c=ld(i,15,!1,r),l=ld(i,4,!0,r),d=ov(i),h=av(i,r)),p=Be(E.war/100);const w=Be(E.day-(E.siegeDay??E.day),0,20);_=Eo(2.13,5.74-3.28*p-Vc(1.26,w*.25)),(!i.visible||E.day<m||E.day>m+2)&&(g=_+(w===0?1.92:0)),m=E.day,S=[{x:s.x,y:f+2.446,z:s.z},o(2.83,-1.041),o(5.29,1.053)],i.visible=!0,u=-1,x(0,0)}function x(E,w){if(!i.visible||E===u&&w===0)return;u=E;const T=Be((_-g)*1.39,-.88,.88);g+=T*Vc(.22,w);const A=[],v=[];for(let M=0;M<15;M++){const L=Math.floor(M/3),P=M%3-1,C=o(g+L*.646+a[M]+.052*rn(E+M),P*.476+.027*Gr(E+L));c.place(M,C,C.ang+a[M]*2.36,E,.08+Math.abs(T)),(M===1||M===6||M===14)&&A.push({...C,x:C.x+.151}),v.push(C)}for(let M=0;M<4;M++){const L=o(.876+.072*Gr(E*.82+M),(M-1.5)*.48);l.place(M,L,L.ang+Ua+.125*rn(E+M),E,.097),M===0&&A.push({...L,x:L.x+.161})}c.finish(),l.finish(),d(A,E),h(S,v,E,.51+.71*p)}return{update:y,animate:x}}function cv(n,t=!1){const e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},o={},a=n[0].morphTargetsRelative,c=new Re;let l=0;for(let d=0;d<n.length;++d){const h=n[d];let f=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const u in h.attributes){if(!i.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+'. All geometries must have compatible attributes; make sure "'+u+'" attribute exists among all geometries, or in none of them.'),null;s[u]===void 0&&(s[u]=[]),s[u].push(h.attributes[u]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const u in h.morphAttributes){if(!r.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+".  .morphAttributes must be consistent throughout all geometries."),null;o[u]===void 0&&(o[u]=[]),o[u].push(h.morphAttributes[u])}if(t){let u;if(e)u=h.index.count;else if(h.attributes.position!==void 0)u=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,u,d),l+=u}}if(e){let d=0;const h=[];for(let f=0;f<n.length;++f){const u=n[f].index;for(let g=0;g<u.count;++g)h.push(u.getX(g)+d);d+=n[f].attributes.position.count}c.setIndex(h)}for(const d in s){const h=cd(s[d]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" attribute."),null;c.setAttribute(d,h)}for(const d in o){const h=o[d][0].length;if(h===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[d]=[];for(let f=0;f<h;++f){const u=[];for(let _=0;_<o[d].length;++_)u.push(o[d][_][f]);const g=cd(u);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" morphAttribute."),null;c.morphAttributes[d].push(g)}}return c}function cd(n){let t,e,i,r=-1,s=0;for(let l=0;l<n.length;++l){const d=n[l];if(t===void 0&&(t=d.array.constructor),t!==d.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=d.itemSize),e!==d.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=d.normalized),i!==d.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=d.gpuType),r!==d.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=d.count*e}const o=new t(s),a=new en(o,e,i);let c=0;for(let l=0;l<n.length;++l){const d=n[l];if(d.isInterleavedBufferAttribute){const h=c/e;for(let f=0,u=d.count;f<u;f++)for(let g=0;g<e;g++){const _=d.getComponent(f,g);a.setComponent(f+h,g,_)}}else o.set(d.array,c);c+=d.count*e}return r!==void 0&&(a.gpuType=r),a}function uv(n,t,e){const i=[],r=[],s=ur(t.seed+91);function o(_,p,m,S,y,x=0){_.rotateY(x),_.translate(m,S,y);let E=new Ft(p).multiplyScalar(.8+s()*.28);const w=new en(new Float32Array(_.attributes.position.count*3),3);for(let T=0;T<w.count;T++)w.setXYZ(T,E.r,E.g,E.b);_.setAttribute("color",w),i.push(_.index?_.toNonIndexed():_)}function a(_,p,m,...S){o(new Is(_,p,m),...S)}function c(_,p,m,...S){o(new du(_,p,m,7),...S)}function l(){const _=new He(cv(i),new hr({vertexColors:!0,roughness:.76}));return _.castShadow=_.receiveShadow=!0,n.add(_),i.length=0,_}const d=[];for(let _=0;_<3;_++){const p=2.14+s()*.64,m=.27+.08*s();for(let S=0;S<17;S++){let y=(S-8)/8,x=p*y*.5,E=m*(1-.97*y*y);a(2*E,.17,p/16,5846307,0,.04,x);for(let w of[-1,1])a(.045,.23+.16*y**4,p/16+.02,4925468,E*w,.174,x,-.37*y*w),a(.05,.04,p/16+.02,14792566,E*w,.29+.08*y**4,x,-.37*y*w)}for(let S=0;S<3;S++)a(.49,.052,.14,11565640,0,.25,(S-1)*.44),c(.112,.116,.244,[10709556,9654323,11371600][S],.02,.297,(S-1)*.31),c(.119,.119,.026,5128758,.02,.36,(S-1)*.31);c(.024,.025,.69,6374703,0,.48,-.63),a(.023,.152,.26,[9318437,3109488,13077031][_],0,.74,-.75),d.push(l())}for(const{arr:_,width:p}of t.paths){let m=_[0];for(let S of _){if(Math.hypot(m.x-S.x,m.z-S.z)<4.5)continue;let y=Math.atan2(S.x-m.x,S.z-m.z),x=s()<.5?-1:1;m=S;let E=S.x+Math.cos(y)*x*p*.48,w=S.z-Math.sin(y)*x*p*.48,T=e.height(E,w);T<.9||T>5.1||Math.abs(w)>28||Math.abs(E)>35||t.buildings.some(A=>Math.hypot(E-A.x,w-A.z)<Math.min(A.w,A.d)*.58)||(c(.037,.058,1.05,3484704,E,T+.48,w),c(.085,.135,.23,5787716,E,T+.11,w),c(.133,.083,.085,10518340,E,T+.98,w),c(.105,.079,.23,16765058,E,T+1.11,w),c(.01,.158,.187,4340786,E,T+1.298,w),r.push(E,T+1.11,w))}}i.length&&l();const h=new Re;h.setAttribute("position",new ne(r,3));const f=new kn({uniforms:{intensity:{value:0},scale:{value:1200}},vertexShader:`uniform float scale;
   void main(){vec4 p=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*p;
    gl_PointSize=clamp(2.48*scale/-p.z,2.,160.);gl_Position.z-=.195/max(5.,-p.z);}`,fragmentShader:`uniform float intensity;
    void main(){float d=distance(gl_PointCoord,vec2(.5))*2.;
    float g=exp(-d*4.7)+.91*exp(-d*13.6)+3.1*(1.-smoothstep(.035,.1,d));
    gl_FragColor=vec4(vec3(1.,.455,.096)*g*intensity,1.);}`,transparent:!0,depthWrite:!1,blending:ba}),u=new Cc(h,f);n.add(u);let g=0;return(_,p,m,S)=>{g+=_*(m.war?.13:.58),f.uniforms.intensity.value=.09+.95*p,f.uniforms.scale.value=S,d.forEach((y,x)=>{let E=(g+23.33*x+3.18)%70,w=E<35?E-9:61-E,T=t.river(w);y.position.set(T+Math.sin(E/35*Math.PI)*.68,.073+.023*Math.sin(E*6),w),y.rotation.y=Math.atan2(t.river(w+.25)-t.river(w-.25),.5)+(E<35?0:Math.PI),y.rotation.z=.043*Math.sin(E*5)})}}function fv(n,t,e,i){const r=new Gi(1,1,{type:n.extensions.has("EXT_color_buffer_float")?Ps:xi,depthTexture:new fu(1,1,fr),samples:i?0:2}),s=new lu,o=new Va(-1,1,1,-1,0,1),a=new Gi(1,1,{depthBuffer:!1}),c=a.clone(),l={glow:{value:a.texture},picture:{value:r.texture},depth:{value:r.depthTexture},pixel:{value:new Zt},range:{value:new Zt(e.near,e.far)},focal:{value:55},aperture:{value:1},exposure:{value:1}},d=new kn({depthTest:!1,depthWrite:!1,uniforms:l,vertexShader:`
 varying vec2 screen;
 void main(){screen=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`
 varying vec2 screen;
 uniform sampler2D picture,depth,glow;
 uniform vec2 pixel,range;
 uniform float focal,aperture,exposure;
 float distanceAt(vec2 uv){
  float v=texture2D(depth,uv).x;
  return range.x*range.y/(range.y-v*(range.y-range.x));
 }
 vec3 tone(vec3 x){
  x*=.85;
  return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);
 }
 void main(){
  vec2 uv=screen;
  float d=distanceAt(uv);
  float blur=aperture*smoothstep(.089,.55,abs(d-focal)/max(d,6.))*.0056;
  vec2 xy=vec2(pixel.x/pixel.y,1.);
  vec2 v=vec2(.78,-.62);
  float occlusion=0.;
  vec3 color=texture2D(picture,uv).rgb;
  float apertureR=blur+.31*pixel.y;
  for(int i=0;i<12;i++){
   v=mat2(-.73737,.67549,-.67549,-.73737)*v;
   float r=(float(i)+.6)/12.;
   vec2 delta=v*xy;
   vec3 sampleC=texture2D(picture,uv+delta*sqrt(r)*apertureR).rgb;
   color+=sampleC;
   float zd=distanceAt(uv+delta*(.002+(.011*r*r)));
   float diff=(d-zd)*50./max(d,14.);
   occlusion+=smoothstep(.045,.26,diff)*(1.-smoothstep(.55,1.73,diff));
  }
  color/=13.;
  color*=1.-.043*occlusion;
  color+=texture2D(glow,uv).rgb*.56;
  color*=1.06-.93*dot(uv-.5,uv-.5);
  color=pow(tone(color*exposure),vec3(.455));
  color=mix(color,vec3(.21,.32,.38),max(0.,.31-dot(color,vec3(.22,.68,.1)))*.33);
  float grain=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
  gl_FragColor=vec4(color+(grain-.5)*.014,1.);
 }`}),h=new He(new dr(2,2),d);s.add(h);const f=new kn({uniforms:{src:{value:r.texture},px:{value:new Zt},filtering:{value:!1}},depthWrite:!1,depthTest:!1,vertexShader:d.vertexShader,fragmentShader:`
    varying vec2 screen;
    uniform sampler2D src;
    uniform vec2 px;
    uniform bool filtering;
    void main(){
     vec3 col=vec3(0.);
     if(filtering){
      for(int i=-2;i<2;i++)for(int j=-2;j<2;j++){
       vec3 v=texture2D(src,screen+(vec2(i,j)+.5)*px).rgb;
       col+=min(vec3(3.),v*smoothstep(.6,1.45,max(v.r,max(v.g,v.b))))*.0625;
      }
     }else{
      col=texture2D(src,screen).rgb*.23;
      for(int i=1;i<=4;i++){
       vec2 d=px*float(i);
       float f=float(i);
       col+=(texture2D(src,screen-d).rgb+texture2D(src,screen+d).rgb)*(.207-.044*f);
      }
     }
     gl_FragColor=vec4(col,1.);
    }
  `});function u(g,_,p,m,S=!1){f.uniforms.src.value=g.texture,f.uniforms.px.value.set(p,m),f.uniforms.filtering.value=S,n.setRenderTarget(_),n.render(s,o)}return{resize(g,_){r.setSize(g,_),a.setSize(g>>2,_>>2),c.setSize(g>>2,_>>2),l.pixel.value.set(1/g,1/_)},render(g,_,p){l.focal.value=g,l.aperture.value=_,l.exposure.value=p,n.setRenderTarget(r),n.render(t,e),h.material=f,u(r,a,1/r.width,1/r.height,!0),u(a,c,1.18/a.width,0),u(c,a,0,1.18/a.height),h.material=d,n.setRenderTarget(null),n.render(s,o)}}}const{cos:di,sin:tn,atan2:ha,hypot:cs,abs:no,PI:js}=Math,ud=(...n)=>new it(...n),Oi=n=>new Ft(n);function dv(n,t,e){const i=localStorage.getItem("glade-quality")==="eco"||!localStorage.getItem("glade-quality")&&innerWidth<700,r=new th({canvas:n,antialias:!1,powerPreference:"high-performance",alpha:!1});r.shadowMap.enabled=!0,r.shadowMap.type=Sd,r.shadowMap.autoUpdate=!1;const s=new lu,o=new Yn(34,1,.3,228),a=fv(r,s,o,i);s.background=Oi("#e9d5ad"),s.fog=new au("#ebd7ab",.009);const c=new qd(15595263,11245451,1.36),l=new Lc(16769196,3.1);l.position.set(-46,37,21),l.castShadow=!0,l.target.position.set(0,0,0),l.shadow.mapSize.setScalar(i?2048:4096),Object.assign(l.shadow.camera,{left:-38,right:38,top:38,bottom:-38,near:1,far:140}),l.shadow.normalBias=.025,l.shadow.bias=-25e-5,l.shadow.camera.updateProjectionMatrix(),s.add(c,l,l.target);const d=P_(s,t,i);let h;const f=iv(t),u=lv(s,t,d.height),g=new Map,_=new Map;let p=sd(s,t.seed),m=0,S=-1,y=0,x=0,E=0,w=!0,T,A=null,v,M=0;const L=ur(t.seed+808),P=hv(s,L,g),C=()=>Math.max(59,Math.min(80,92/(innerWidth/innerHeight))),U=()=>({x:.83,y:7.46,z:.32,dist:C(),yaw:.376,pitch:.613});let I=U(),D={...I};const X=()=>{let R=D.dist*di(D.pitch);o.position.set(D.x+R*tn(D.yaw),D.y+D.dist*tn(D.pitch),D.z+R*di(D.yaw));const{x:b,y:O,z:W}=o.position;o.position.y=Math.max(O,d.height(b,W)+1.35),o.lookAt(D.x,D.y,D.z),o.updateMatrixWorld()};function G(){let R=innerWidth,b=innerHeight,O=Math.min(i?1:1.7,devicePixelRatio,Math.sqrt((i?1.36:3.65)*1e6/(R*b)));r.setPixelRatio(O),r.setSize(R,b,!1),a.resize(Math.floor(R*O),Math.floor(b*O)),o.aspect=R/b,o.fov=R<b?45:37,o.updateProjectionMatrix()}addEventListener("resize",G),G();function nt(){var R;v&&(v=null,(R=e.endFollow)==null||R.call(e)),A=null}function k(){nt(),I=U(),I.yaw+=Math.round((D.yaw-I.yaw)/(2*js))*2*js}function et(R,b,O=19,W){nt(),I.x=R,I.z=b,I.dist=O,I.y=W??d.walk(R,b)+1.32,I.pitch=W!=null?.44:O<25?.73:.54,A=ud(R,I.y,b)}const ft=new N0,z=new Zt,rt=ud();function J(R,b){z.set(2*R/innerWidth-1,1-2*b/innerHeight),ft.setFromCamera(z,o);let O=null,W=1/0;for(let H of _.values()){let tt=rt.copy(H.obj.position);tt.y+=H.fly?.32:H.data.kind?.47:.35;let j=o.position.distanceTo(tt),vt=ft.ray.distanceToPoint(tt);if(H.fly&&vt<6&&ft.intersectObject(H.obj,!0).length)return H;vt<(H.data.kind==="dragon"?1.68:Math.max(H.data.kind?.62:.32,j*.009))&&vt<W&&(O=H,W=vt)}if(O&&O.fly)return O;W=1/0;let Z;for(let H of g.values()){let tt=ft.ray.intersectBox(H.box,rt);tt&&o.position.distanceTo(tt)<W&&(W=o.position.distanceTo(tt),Z=H)}if(Z){let H=ft.intersectObject(Z.obj,!0)[0];if(H&&(!O||H.distance<o.position.distanceTo(O.obj.position)-.46))return Z}return O||null}const V=new Map;let Q,dt=0;n.addEventListener("contextmenu",R=>R.preventDefault()),n.addEventListener("pointerdown",R=>{n.setPointerCapture(R.pointerId),V.set(R.pointerId,[R.clientX,R.clientY]),Q={x:R.clientX,y:R.clientY,move:V.size>1,orbit:R.button===2||R.shiftKey}});const gt=(R,b)=>{nt(),I.x=Be(I.x-(R*di(I.yaw)+b*tn(I.yaw)/Math.max(.36,tn(I.pitch)))*I.dist*.011/Math.min(10,innerHeight/65),-42,42),I.z=Be(I.z+(R*tn(I.yaw)-b*di(I.yaw)/Math.max(.36,tn(I.pitch)))*I.dist*.011/Math.min(10,innerHeight/65),-38,38),I.y=d.walk(I.x,I.z)+1.3+de(20,48,I.dist)*1.4};function Mt(R){I.dist=Be(I.dist*R,5.8,90)}n.addEventListener("pointermove",R=>{const b=R.clientX,O=R.clientY;if(!V.has(R.pointerId)){if(performance.now()-dt>60){dt=performance.now();const j=J(b,O);e.hover(j,b,O),n.style.cursor=j?"pointer":"grab"}return}let[W,Z]=V.get(R.pointerId),H=b-W,tt=O-Z;if(V.size>1){let j=[...V].find(([st])=>st!==R.pointerId)[1],[vt,bt]=j;Mt(cs(W-vt,Z-bt)/Math.max(4,cs(b-vt,O-bt)));let ut=ha(O-bt,b-vt)-ha(Z-bt,W-vt);no(ut)<.3&&(I.yaw+=ut),Q.move=!0}else(Q.move||cs(b-Q.x,O-Q.y)>4)&&(Q.move=!0,e.hover(null),n.style.cursor="grabbing",Q.orbit?(I.yaw-=H*.006,I.pitch=Be(I.pitch+tt*.004,.24,1.37)):gt(H,tt));V.set(R.pointerId,[b,O])}),n.addEventListener("pointerup",R=>{var b;if(V.delete(R.pointerId),!(Q!=null&&Q.move)&&R.button===0){let O=J(R.clientX,R.clientY);e.hover(null),O?e.select(O.type,O.data.id):(b=e.empty)==null||b.call(e)}n.style.cursor="grab"}),n.addEventListener("pointercancel",R=>{V.delete(R.pointerId)}),n.addEventListener("pointerleave",()=>e.hover(null)),n.addEventListener("wheel",R=>{R.preventDefault(),Mt(Math.exp(Be(R.deltaY,-240,240)*.0012))},{passive:!1});function Rt(R,b=!1,O=!1){T=R,O&&(p.update(m,13),m+=2.6),d.update(T,b),u.update(T),h||(h=uv(s,t,d));const W=f.update(T);for(let tt of T.buildings){let j=g.get(tt.id),vt=tt.level+"-"+tt.hp;if(j&&(vt!==j.key||!tt.built)&&(kc(j.obj),g.delete(tt.id),j=null),!!tt.built)if(j)j.data=tt;else{const bt=k_(tt);bt.position.set(tt.x,d.height(tt.x,tt.z),tt.z),bt.rotation.y=tt.rot,s.add(bt);let ut=new Wi().setFromObject(bt);g.set(tt.id,{obj:bt,box:ut,data:tt,key:vt,type:"building"})}}const Z=[...T.people,...T.monsters];for(let[tt,j]of _)Z.some(vt=>vt.id===tt)||(kc(j.obj),_.delete(tt));for(let tt of Z){let j=_.get(tt.id);if(!j){let ut=tt.kind?ch(tt):yu(tt),st=["dragon","bird"].includes(tt.kind);s.add(ut),j={obj:ut,data:tt,type:tt.kind?"monster":"person",fly:st,phase:L()*6.28,x:tt.x,z:tt.z},_.set(tt.id,j)}j.data=tt;let vt=j.tx,bt=j.tz;if(b&&(j.x=tt.x,j.z=tt.z),tt.kind)j.tx=tt.x,j.tz=tt.z;else{let ut=T.buildings.find(st=>st.built&&no(st.x-tt.x)<st.w*.55&&no(st.z-tt.z)<st.d*.55);ut?(j.tx=ut.x+tn(ut.rot)*(ut.d*.5+.3)+.61*tn(j.phase),j.tz=ut.z+di(ut.rot)*(ut.d*.5+.32)+.51*di(j.phase)):(j.tx=tt.x,j.tz=tt.z)}if(tt.kind)(b||w||O)&&(j.x=j.tx,j.z=j.tz);else if(b||w||O||vt==null){const ut=f.snap(j.tx,j.tz);j.x=ut.x,j.z=ut.z,j.path=[]}else if(W||j.tx!==vt||j.tz!==bt){j.path=f.path(j.x,j.z,j.tx,j.tz);let ut=j.x,st=j.z,Y=0;for(let lt of j.path)Y+=cs(lt.x-ut,lt.z-st),ut=lt.x,st=lt.z;j.speed=Be(Y/6,1.06,4.4)}}if(b||w){w||(p.dispose(),p=sd(s,t.seed));let{x:tt,z:j}=t.sites.ruin;p.cast(tt,d.height(tt,j),j,"ruin",1.87)}r.shadowMap.needsUpdate=!0;let H=T.day%120/30;Ll==null||Ll(de(2.81,3.18,H)*de(4,3.69,H)),w=!1}const Ut=Oi("#ffa34e"),B=Oi("#ce8069"),$t=Oi("#263960"),Bt=Oi("#97b5ff"),Ot=Oi("#fff9ea"),Lt=Oi("#96b5c5"),ge=Oi("#a9b9be"),Dt=Oi("#ffdeaf");function $(R,b,O){var bt,ut;m+=b;const W=m;let Z=O.night;y=Mn(y,Z,1-Math.exp(-R*2)),x=Mn(x,["雷雨","雨","雪"].includes(T.weather)?1:0,1-Math.exp(-R*.9)),E=Mn(E,T.weather==="雾"?1:0,1-Math.exp(-R*.8));const H=T.day%120>89;s.fog.color.copy(Lt).lerp(ge,Be(x*.67+E*.64+(H?.34:0))).lerp($t,y),s.background.copy(s.fog.color),s.fog.density=(.005+E*.008+x*.0018)*Be(56/I.dist,.72,1.3);let tt=tn(y*js);s.fog.color.lerp(B,tt*.72),l.color.copy(Dt).lerp(Ut,tt*.94).lerp(Ot,x*.7).lerp(Bt,y),l.position.y=37-11*tt,l.intensity=(4.16-x*1.65-E*.88)*(1-.74*y),c.intensity=(1.01+x*.43)*(1-.67*y),c.color.set(12772351).lerp(Bt,y),oh(.16+.83*y),d.animate(W),h(b,y,T,n.height),p.update(W,b),u.animate(W,b);for(let{obj:st}of g.values())st.userData.sails&&(st.userData.sails.rotation.z=-W*.71);let j=null;for(let st of _.values()){let{obj:Y,data:lt,phase:ht}=st,Tt=st.tx-st.x,F=st.tz-st.z,at=cs(Tt,F),xt=Math.min(1,b*(.71+at*.44)/Math.max(at,.001));if(lt.kind)st.x+=Tt*xt,st.z+=F*xt;else{let zt=b*st.speed;for(;st.path.length&&zt>0;){let Ce=st.path[0];Tt=Ce.x-st.x,F=Ce.z-st.z,at=cs(Tt,F),at<=zt?(zt-=at,st.x=Ce.x,st.z=Ce.z,st.path.shift()):(st.x+=Tt*zt/at,st.z+=F*zt/at,zt=0),st.heading=ha(Tt,F)}at=st.path.length?1:0}let St=at>.081,yt=ht+W*(lt.kind?.44:.63),pt=st.x,At=st.z,Pt=St?ha(Tt,F):yt+js*.5,Yt;if(st.fly){let zt=lt.kind==="dragon",Ce=zt?4.18:3.15;yt=W*(zt?.414:.72)+(zt?.17:ht),pt+=tn(yt)*Ce,At+=di(yt)*Ce*.72,Pt=yt+js*.5,Yt=Math.max(d.walk(pt,At)+3.62,(zt?10.65:6.1)+tn(yt*1.65)*.73),Y.rotation.z=.19+.11*di(yt)}else{let zt=(lt.kind?.59:.074)*de(1,0,at);pt+=zt*tn(yt),At+=zt*di(yt),Yt=d.walk(pt,At),lt.kind||(Pt=st.heading??ht),St=St||zt>.1}Y.position.set(pt,Yt,At),Y.rotation.y=Pt,(ut=(bt=Y.userData).animate)==null||ut.call(bt,W,St),v===lt.id&&(j=st)}if(j){let{x:st,y:Y,z:lt}=j.obj.position;I.x=st,I.y=Y+.46,I.z=lt}else v&&nt();let vt=1-Math.exp(-R*5.86);for(let st in I)D[st]=Mn(D[st],I[st],vt);if(O.rotate&&!V.size&&!v&&(I.yaw+=R*.063),X(),P(W,D,T,y),(W-S>.29||W<S||no(M-l.position.y)>.5)&&(r.shadowMap.needsUpdate=!0,S=W,M=l.position.y),a.render(D.dist,O.dof?1:0,.96),j||A){const st=j?rt.copy(j.obj.position):rt.copy(A);st.y+=(j==null?void 0:j.data.kind)==="dragon"?1.53:.33,st.project(o),e.mark((st.x*.5+.5)*innerWidth,(.5-st.y*.5)*innerHeight,j==null?void 0:j.data.name)}else e.mark()}function K(R,b,O=!1){let{x:W,z:Z}=R,H=b||((R.kind==="war"||R.kind==="monster")&&T.scars.some(tt=>tt.day===R.day&&["crater","burn"].includes(tt.kind))?"attack":R.kind==="magic"?"magic":null);H&&(p.cast(W,d.height(W,Z),Z,H,H==="ward"?16:H==="harvest"?14:H==="attack"?3:4.2),O&&p.update(1.83,1.83))}function q(R){let b=_.get(R);if(b)return v=R,A=null,I.dist=b.data.kind==="dragon"?19.9:b.data.kind?10:6.7,I.pitch=b.fly?.31:.79,b.data}return{draw:$,update:Rt,focus:et,reset:k,follow:q,cast:K,zoom:Mt,turn:R=>I.yaw+=R,stats:d.stats,pan:gt,unsubscribe:nt}}function hv(n,t,e){const i=new Re,r=new Float32Array(510*3),s=new Float32Array(r.length);for(let S=0;S<s.length;S++)s[S]=t();i.setAttribute("position",new en(r,3));const o=new Rc({size:.076,transparent:!0,opacity:.9,depthWrite:!1,blending:ba}),a=new Cc(i,o);a.frustumCulled=!1,n.add(a);let c=new Re,l=new Float32Array(620*6);c.setAttribute("position",new en(l,3));const d=new w0(c,new Vd({color:"#c0dfed",transparent:!0,opacity:.28,depthWrite:!1}));d.frustumCulled=!1,n.add(d);const h=document.createElement("canvas");h.width=h.height=64;let f=h.getContext("2d"),u=f.createRadialGradient(32,32,0,32,32,32);u.addColorStop(0,"#ffffffa6"),u.addColorStop(.5,"#ffffff47"),u.addColorStop(1,"#ffffff00"),f.fillStyle=u,f.fillRect(0,0,64,64);let g=new uu(h);const _=new Re,p=new Float32Array(486);_.setAttribute("position",new en(p,3));const m=new Cc(_,new Rc({map:g,size:1.15,opacity:.145,transparent:!0,depthWrite:!1,color:"#f0e6ce"}));return m.frustumCulled=!1,n.add(m),(S,y,x,E)=>{var A;const w=x.weather==="雪";d.visible=["雨","雷雨"].includes(x.weather),o.size=w?.083:.057,o.color.set(w?"#ffffff":"#ffe88a"),o.opacity=w?.91:.24+.64*E,i.setDrawRange(0,w?510:230);for(let v=0;v<r.length;v+=3)r[v]=y.x+(s[v]-.5)*47+tn(S*.4+v)*.71,r[v+1]=w?(500+s[v+1]*32-S*1.61%32)%32:1+s[v+1]*8+tn(S*.55+v),r[v+2]=y.z+(s[v+2]-.5)*42+.77*di(S*.43+v);if(i.attributes.position.needsUpdate=!0,d.visible){for(let v=0;v<l.length;v+=6){let M=y.x+tn(v*87)*23,L=(40+no(tn(25*v))*40-S*17%40)%40,P=y.z+di(v*37)*24;l[v]=M,l[v+1]=L,l[v+2]=P,l[v+3]=M-.114,l[v+4]=L+.61,l[v+5]=P}c.attributes.position.needsUpdate=!0}let T=0;for(let v of x.buildings){if(!v.built||v.hp<22||v.type!=="smith"&&v.type!=="tavern"||T>=p.length)continue;let M=e.get(v.id).obj,L=(A=M.userData.chimney)==null?void 0:A.clone().applyEuler(M.rotation).add(M.position);if(L)for(let P=0;P<18;P++){let C=(P/18+S*.137)%1;p[T++]=L.x+C*C*1.87+.14*tn(5*C+v.id),p[T++]=L.y+C*5.21,p[T++]=L.z+.2*tn(v.id+C*6)}}_.setDrawRange(0,T/3),_.attributes.position.needsUpdate=!0}}const ie=(n,t=0,e=100)=>Math.min(e,Math.max(t,n)),qn=Math.round;function To(n){let t=n.rng=n.rng+1831565813>>>0;return t=Math.imul(t^t>>>15,1|t),t^=t+Math.imul(t^t>>>7,61|t),((t^t>>>14)>>>0)/4294967296}const Gt=(n,t,e)=>t+Math.floor(To(n)*(e-t+1)),Ht=(n,t)=>t[Math.floor(To(n)*t.length)],Ao=(n,t)=>{const e=t.filter(i=>!n.events.slice(0,20).some(r=>r.title===(Array.isArray(i)?i[0]:i)));return Ht(n,e.length?e:t)},Ze=(n,t)=>To(n)<t,Wr=(n,t)=>Math.hypot(n.x-t.x,n.z-t.z),mn=(n,t,e)=>({x:ie(t.x+(To(n)*2-1)*e,-48,48),z:ie(t.z+(To(n)*2-1)*e,-41,41)}),dh=n=>({x:n.x,z:n.z}),pv=n=>n.built&&n.type!=="ruin"&&n.hp>20,bn=(n,t)=>n.buildings.filter(e=>pv(e)&&(!t||t===e.type)),Su=(n,t)=>n.buildings.find(e=>e.id===t),ei=(n,t)=>Ht(n,n.people.filter(e=>e.role===t))||Ht(n,n.people),Wa=n=>n.people.filter(t=>t.hero),mv=n=>n.people.filter(t=>!t.hero),Ri=(n,t)=>n.species.find(e=>e.name===t.species),gv=["food","wood","ore","gold"],hh=[["晴","晴","晴","薄云","雨","雨","雾"],["晴","晴","晴","晴","薄云","雨","雷雨"],["晴","晴","薄云","薄云","雾","雨","雷雨"],["晴","薄云","雪","雪","雪","雾"]],Hn=n=>({year:Math.floor(n/120)+1,season:Math.floor(n/30)%4,day:n%30+1});function re(n,t,e,i,r,s=[],o=!1,a){const c={id:++n.serial,day:n.day,title:e,text:i,kind:t,major:o,x:r.x,z:r.z,actors:[...new Set(s.filter(Boolean).map(l=>l.id))]};return a&&n.events.some(l=>l.id===a)&&(c.cause=a),n.events.unshift(c),n.events.length>360&&n.events.pop(),c.id}function pn(n,t,e,i=3,r=48){const s=n.scars.find(o=>o.kind===e&&Wr(o,t)<1);s?Object.assign(s,{day:n.day,r:Math.max(i,s.r),duration:r}):n.scars.push({...dh(t),kind:e,r:i,day:n.day,duration:r})}function me(n,t,e,i,r=2){Object.assign(t,{...dh(e),action:i,busy:n.day+r})}function be(n,t,e){const i=ie((n.bonds[t.id]||0)+e,-100,100);return n.bonds[t.id]=t.bonds[n.id]=i,i}const _v="艾琳 洛恩 塞拉 米罗 卡洛 纳尔 伊薇 苇恩 塔莎 梅芙 西蒙 芙蕾 艾登 莉安 茜拉 奥兰 亚伦 尤娜 维拉 希尔 艾妲 弥尔 赫尔 索菲 伊凡 罗文 蕾雅 温莎 艾珀 卡娅 诺雅 雅各 芬恩 菲娅 洛薇 维恩 阿黛尔 弥夏 莉丝 莱昂 雪莉 埃利奥 凯恩 玛尔 达兰 雨果 薇尔 波恩 诺拉 雅恩 卢卡 伊莲 黛芙 安德烈 芙洛 黑泽 凯尔 朵琳 维克 雷昂 伊莎".split(" "),vv="河谷 榛木 白橡 牧歌 山雀 北风 霜枝 灰羽 银穗 琥珀 锡杯 赤松 暮钟 南溪 长弓 青苔 远帆 星野 灯芯 铁杉 苦艾 夏至".split(" "),xv="寡言 好奇 爱冒险 记仇 乐善好施 怕黑 坚韧 温厚 倔强 多疑 嗜书 迷信 浪漫 急性子 孤僻 念旧".split(" "),ya=["为家人赎回祖屋","见一次冬至的极光","攒钱买下一架水车","在林中种满白橡","寻找失踪的兄长","写成一部山野兽谱","修好旧桥下的风琴","在遗迹找到王室印章","攒够环游列国的路费","让所有孩子都有面包","给钟楼换上银色的钟","让河水恢复清澈"],Mv="星火术 霜环术 风语术 藤蔓术 雷鸣术 回春术 萤灯术 驭潮术".split(" "),Eu={农夫:["farm","照料田垄"],磨坊主:["mill","磨制新麦"],酿酒师:["tavern","翻转酒桶"],牧人:["farm","清点羊群"],木匠:["mill","刨制木板"],铁匠:["smith","锻打马蹄铁"],商人:["market","招徕客商"],药师:["chapel","配制药剂"],守林人:["forest","巡护树林"],钟楼守卫:["tower","眺望山口"],抄写员:["keep","誊录旧地图"],矿工:["gate","押送矿车"],渔夫:["bridge","河畔垂钓"],石匠:["keep","修补石墙"],织工:["market","晾晒染布"],修士:["chapel","敲响铜钟"],巡夜人:["gate","沿城墙巡逻"],驯兽师:["forest","追踪足迹"],法师:["tower","校准星盘"],骑士:["gate","检阅卫队"],游侠:["forest","侦察密林"],星术师:["tower","推演星轨"],吟游诗人:["tavern","传唱远征诗"]},Gc=Object.keys(Eu).slice(0,19),ph=Object.keys(Eu).slice(19);function mh(n,t,e){const i=ph.includes(t),r=_v.concat("加文 茉莉 赛恩 泽菲 兰斯 彼得 奥莉薇 娜塔 芬妮 尤恩 贝尔 唐恩 菲利普 杜克 安娜 琳达 乔恩 米娜 伊诺 伊文".split(" ")),s=new Set(n.people.map(c=>c.name.split("·")[0])),o=r.filter(c=>!s.has(c));let a;do a=Ht(n,o.length?o:r)+"·"+Ht(n,vv);while(n.people.some(c=>c.name===a));return{id:"p"+ ++n.pid,name:a,role:t,hero:i,home:e.id,...mn(n,e,1.2),age:Gt(n,18,i?34:53),trait:Ht(n,xv),hp:100,action:"出门散步",bonds:{},wealth:Gt(n,8,t==="商人"?140:55),goal:Ht(n,ya),squad:i?n.party.name:"",birthday:Gt(n,0,119),magic:t==="法师"||t==="星术师"||Ze(n,.13)?Ht(n,Mv):""}}const yv={dragon:[["翼龙","飞龙","棘龙"],["#b75d38","#487874","#79669a","#a15747"],["焰息","落雷","冰雹"],["山羊","铁矿","河鱼"],"wild"],stag:[["灵鹿","枝鹿","角鹿"],["#cdb789","#8caa96","#b17b48","#acc1ca"],["生花","净泉","返青"],["浆果","水草","苔藓"],"forest"],wolf:[["鬃狼","影狼","霜狼"],["#646578","#a97963","#b6b8c5","#746055"],["夜嚎","疾步","寒爪"],["山羊","野兔","河鱼"],"forest"],bird:[["翼隼","火鸢","长尾鸦"],["#497986","#ab5536","#d0a04c","#695683"],["引雨","飞羽","惊雷"],["河鱼","麦粒","浆果"],"dam"],golem:[["石灵","岩傀","石像鬼"],["#797770","#9a8360","#567e7d","#767487"],["筑坝","震地","化晶"],["铁矿","苔藓","河泥"],"ruin"]},bv={wild:"远山",forest:"密林",dam:"河湾",ruin:"古遗迹",town:"镇心",gate:"城门",bridge:"石桥"},Sv={flood:"衔石拦河，蓄水筑巢",bloom:"用角尖松土，在空地播种",foul:"分泌腐蚀性的黑色汁液",hunter:"饥饿时会沿着炊烟追踪猎物",clean:"沿水岸巡游，滤去河中浊物",pyre:"用吐息烧净巢边的草木",mine:"吞下矿石，在巢中结出晶簇"};function gh(n,t,e){const[i,r,s,o,a]=yv[t];let c;do c=Ht(n,"赤铜 霜纹 银鬃 石英 月蚀 暮光 金瞳 墨晶 琥珀 雷羽 白桦 苍苔 斑金 雾隐 钴蓝 星斑 珍珠 苔绿 斑岩 灰烬".split(" "))+Ht(n,i);while(n.species.some(h=>h.name===c));const l=Ht(n,["温顺","警觉","好斗","亲人","孤高","护巢"]),d=e==="flood"||e==="clean"?"dam":a;return{name:c,kind:t,temper:l,site:d,habitat:bv[d],diet:e==="mine"?"铁矿":Ht(n,o),color:Ht(n,r),power:e==="flood"?"筑坝":Ht(n,s),mode:e,habit:Sv[e]}}function _h(n,t,e){let i;do i=Ht(n,"灰 雪 潮 月 雾 露 流 逐 眠 碎 长 赤 残 曙 听 暮 燃 星 隐 沙 寂 晨 金 苍".split(" "))+Ht(n,"尾 牙 珀 影 星 歌 蹄 焰 钟 羽 爪 灰 翼 岩 云 雷 霜 雨 烬 弦".split(" "));while(n.monsters.some(s=>s.name===i)||i[0]===i[1]);const r=mn(n,e,3);return{id:"m"+ ++n.mid,name:i,species:t.name,kind:t.kind,color:t.color,trait:Ht(n,["贪吃","嗜睡","护短","胆小","恋巢","记仇","好奇","黏人"]),...r,nest:r,size:Gt(n,80,150)/100,hp:100,hunger:Gt(n,18,54),bonds:{},action:"探查领地",arrived:n.day,busy:0}}function Wc(n,t,e){const i=mh(n,t,e);return n.people.push(i),i.hero&&n.party.ids.push(i.id),i}function cr(n,t,e){return n.sites[e]||Ht(n,bn(n,e))||Su(n,t.home)||n.sites.town}function vh(n){const t=n.weather==="雷雨";for(const e of n.people){if(e.busy>n.day)continue;const[i,r]=Eu[e.role],s=e.hp<55,[o,a]=s?["chapel","疗养伤口"]:n.war>=50&&(e.hero||e.role==="巡夜人")?["gate","守卫城门"]:t?[null,"在家避雨"]:Ze(n,.52)?[i,r]:Ht(n,[["tavern","听吟游诗人唱歌"],["market","采购晚餐"],["town","在广场散步"],[null,"回家休息"]]);me(n,e,mn(n,cr(n,e,o),1.1),a,Gt(n,2,4))}for(const e of n.monsters){if(e.busy>n.day)continue;const i=Ri(n,e),r=e.hunger>66,s=e.hp<36||e.trait==="嗜睡"&&Ze(n,.3),o=r?i.diet==="河鱼"?"bridge":i.diet==="铁矿"?"ruin":"gate":i.site,a=s?e.nest:Ze(n,.35)||r?n.sites[o]:e.nest;me(n,e,mn(n,a,s?1:6),s?"在巢中休养":r?"寻找"+i.diet:e.kind==="dragon"?"乘风盘旋":e.kind==="bird"?"低空掠行":Ht(n,["巡视领地","追逐萤火","溪边饮水","向同族低鸣"]),Gt(n,2,5))}}function xh(n,t,e){const i={seed:n,rng:n>>>0,day:0,serial:0,pid:0,mid:0,gold:436,food:302,wood:145,ore:68,mana:60,pollution:9,prosperity:66,population:0,dam:0,war:0,ward:0,harvest:0,weather:"晴",rain:0,pressure:0,buildings:t.map(u=>({...u})),sites:e,people:[],monsters:[],species:[],events:[],history:[],scars:[],prices:{food:1.1,wood:2,ore:3.4},balance:{food:0,wood:0,ore:0,gold:0},party:{name:"",ids:[],status:"在酒馆休整",renown:8,quests:0},rival:"",due:{weather:6,bond:1,encounter:3,build:5,quest:7,dam:9,caravan:12,war:24,move:16,ecology:4,wish:18}};i.party.name=Ht(i,["银烛","晨星","黑橡","落日","渡鸦","霜月"])+Ht(i,["旅团","之誓","小队","守望者"]),i.rival=Ht(i,["铜冠","狮心","北崖","赤楔","鸦岭","铁蔷薇"])+Ht(i,["侯国","公国","领"]);const r=bn(i,"house");r.length||r.push(...bn(i)),r.length||r.push({id:-1,...i.sites.town}),i.population=Math.max(75,bn(i).length*3+Gt(i,3,12));for(let u=0;u<41;u++)Wc(i,Gc[u%Gc.length],r[u%r.length]);const s=bn(i,"tavern")[0]||r[0];for(const u of ph)Wc(i,u,s);for(const[u,g]of[["dragon","pyre"],["stag","bloom"],["wolf","hunter"],["bird","clean"],["golem","flood"],["wolf","foul"],["golem","mine"]])i.species.push(gh(i,u,g));for(const u of[0,1,2,3,4,2,1]){const g=i.species[u],_=_h(i,g,i.sites[g.site]);i.monsters.push(_)}for(const u of i.people){const g=i.people.filter(_=>_!==u);for(let _=0;_<2;_++)be(u,Ht(i,g),Ze(i,.79)?Gt(i,12,63):-Gt(i,14,52));Ze(i,.62)&&be(u,Ht(i,i.monsters),Ze(i,.48)?Gt(i,14,57):-Gt(i,21,73))}const[o,a]=i.monsters,c=ei(i,"法师"),l=ei(i,"守林人"),d=Wa(i);for(const u of d)for(const g of d)u!==g&&be(u,g,21);be(l,a,66),be(c,o,75),be(d[0],o,-73),vh(i),me(i,o,{x:8,z:-3},"俯瞰城镇",8),me(i,l,i.sites.forest,"给幼鹿换药",3),me(i,c,i.sites.town,"以"+c.magic+"回应龙吟",3);const h=re(i,"nature","林间有一串银蹄印",l.name+"从旧猎网中救出了"+a.species+"「"+a.name+"」。蹄印落处，一路开出白花。",i.sites.forest,[l,a]);pn(i,i.sites.forest,"bloom",4);const f=re(i,"magic","石门上的星图亮了",c.name+"沿着白花小径找到一扇石门。"+c.magic+"照亮了门缝，门后传来三声叩响。",i.sites.ruin,[c,l],!0,h);return i.party.story=re(i,"hero",i.party.name+"抵达城门",d[0].name+"把残缺的星图摊在酒桌上，邀同伴一同探访遗迹。地图上恰好少了石门所在的一角。",s,d,!0,f),o.story=re(i,"monster","龙影滑过钟楼",o.species+"「"+o.name+"」在塔尖上方盘旋。"+c.name+"听懂了它的呼唤，骑士"+d[0].name+"却认出了曾烧毁故乡的翅纹。",o,[c,o,d[0]],!0,f),o.speaker=c.id,i.prices=Au(i),Mh(i),i}const Tu=n=>Math.round(n*100)/100;function Au(n){const t=(e,i,r)=>Tu(e*ie((r+50)/(i+50),.58,2.9)*(1+n.war*.003));return{food:t(1.1,n.food,n.population*1.45),wood:t(2,n.wood,140),ore:t(3.4,n.ore,65)}}function Mh(n){for(const u of gv){const g=n.history[n.history.length-1];g&&(n.balance[u]=n[u]-g[u])}const{day:t,gold:e,food:i,wood:r,ore:s,population:o,pollution:a,prosperity:c,prices:l,war:d,dam:h,mana:f}=n;n.history.push({day:t,gold:e,food:i,wood:r,ore:s,population:o,pollution:a,prosperity:c,prices:{...l},war:d,dam:h,mana:f}),n.history.length>120&&n.history.shift()}function Ev(n,t){const e=bn(n),i=e.length*4+20,r=y=>e.reduce((x,E)=>x+(E.type===y?(.85+.15*E.level)*E.hp/100:0),0),s=y=>n.people.reduce((x,E)=>x+(E.role===y&&E.hp>=60?1:0),0),o=n.weather==="雨"||n.weather==="雷雨",a=t.season===3,c=Math.min(4,r("smith")),l=s("矿工")*.4+.9,d=1+n.dam*.18,h=o?1.09:n.weather==="雾"?.96:1,f=1-.0029*n.pollution-.0011*n.war,u=[1.02,1.14,1.5,.28][t.season],g=7+Math.min(5,r("farm"))*.72+.24*r("mill")+.75*s("农夫")+s("牧人")*.6+n.population*.0105,_=qn(g*u*h*f*d*(n.harvest>0?1.36:1)+Gt(n,-1,2)),p=qn(n.population*.061+n.food*.006+n.war*.013);if(n.food=Math.max(0,n.food+_-p),n.wood+=qn((3.7+.5*s("木匠"))*(1-n.pollution*.004)-n.wood*.009-(a?2:0)-n.war*.013+Gt(n,-2,2)),n.ore+=qn(l+Gt(n,0,2)-c*.26-n.ore*.012-n.war*.014),n.gold+=qn(5+.017*n.population+Math.min(r("market"),4)+c*.7+Gt(n,-3,4)-n.gold*.012-n.war*.125),n.wood=Math.max(0,n.wood),n.ore=Math.max(0,n.ore),n.gold=Math.max(0,n.gold),(n.day%2===0||n.day%7===0)&&(n.mana=ie(n.mana+1)),n.day%2===0){const y=n.monsters.reduce((T,A)=>T+({clean:-.6,foul:.95,bloom:-.24}[Ri(n,A).mode]||0),0),x=n.pollution>65?.7:1,E=.7+c*.46*x+y+n.dam*.86+n.war*.012,w=n.pollution*.059+(o?1.2:0)+(n.harvest?3:0);n.pollution=ie(n.pollution+qn(E-w+Gt(n,-1,1)))}const m=n.war===0,S=ie(48+Math.min(19,n.gold/28)+Math.min(28,n.food*16/n.population)-n.pollution*.39-n.war*.44-(n.food<60?24:0));n.prosperity=ie(n.prosperity+Math.sign(S-n.prosperity)*Math.min(2,qn(Math.abs(S-n.prosperity)))),n.day%4===0&&(n.food<20||n.war>60||n.population>i||n.pollution>80?n.population=Math.max(n.people.length+25,n.population-Gt(n,1,3)):m&&n.food>n.population*.65&&n.population<i&&n.prosperity>49&&(n.population+=Gt(n,1,3)));for(const y of n.people)y.hp=ie(y.hp+(n.food>25?Gt(n,1,3):-Gt(n,0,2)),12),n.day%6===0&&(y.wealth=ie(y.wealth+Gt(n,-3,3)+(n.prosperity>65?1:0),0,999)),n.day%120===y.birthday&&!(y.hero&&t.year%3)&&y.age++;for(const y of n.monsters){const x=Ri(n,y);y.hp=ie(y.hp+(y.hunger>=88?0:2));const E=x.mode==="hunter"||x.mode==="pyre";y.hunger=ie(y.hunger+Gt(n,2,5)+(a?2:0)+(n.pollution>=50?2:0)-(E?0:2)),y.trait==="贪吃"&&(y.hunger=ie(y.hunger+1)),!E&&y.hunger>=67&&Ze(n,.34)&&(y.hunger=15)}}function Tv(n){const t=ei(n,"商人"),e=cr(n,t,"market");me(n,t,e,"与行商议价");const i=n.food<n.population*.9,r=i?"food":n.ore>90?"ore":n.wood>120?"wood":"food",s={food:"粮食",wood:"木料",ore:"矿石"}[r];if(i){const c=Tu(n.prices.food*(n.war>.1?1.08:.78)),l=Math.min(90,Math.floor(n.gold/c),qn(n.population*.5));if(l>12){const d=qn(l*c);n.food+=l,n.gold-=d,t.wealth+=3,re(n,"trade",Ao(n,["粮船连夜渡河","又一批麦子入仓","河湾的临时买卖"]),t.name+"在河湾拦下南行的粮船，花了 "+d+" 金币买回 "+l+" 袋粮食。",e,[t])}else n.food+=48,n.debt=(n.debt||0)+54,re(n,"trade","以明秋的麦穗为抵",t.name+"在空钱袋上按下手印。行会赊给镇民 48 袋口粮，约定从下一笔税收里扣回 54 金币。",e,[t],!0);return}const o=Math.max(1,Math.min(Gt(n,18,33),Math.floor(n[r]*.17))),a=qn(o*n.prices[r]);n[r]-=o,n.gold+=a,t.wealth+=qn(a*.04),re(n,"trade",Ao(n,["商队在石桥换马","远方的驼铃到了","河港的第一笔生意","一支船队扬帆北上"]),t.name+"为商队装上 "+o+" 份"+s+"。行会向金库缴入 "+a+" 金币。",e,[t])}function Av(n){const t=ei(n,"石匠"),e=n.buildings.filter(o=>o.built&&o.hp<100).sort((o,a)=>o.hp-a.hp);if(e.length&&n.wood>=14){const o=e[0];n.wood-=14,o.hp=100,me(n,t,o,"重砌石墙",3);const a=["从断墙下找回一只铜门环，把它安在新门上","和邻居一起修好了破损的木梁","找来旧瓦，补好了屋顶最后一处漏洞","把旧梁上的名字重新刻在门框上"][o.id%4];re(n,"town",o.name+"重燃灯火",t.name+a+"。修缮用去了 14 份木材。",o,[t],!1,o.story);return}if(n.gold<46||n.wood<26||n.ore<6||n.prosperity<36||n.war>55)return;const i=n.buildings.filter(o=>!o.built),r=i.length>0&&(n.day<10||Ze(n,.73)),s=r?Ht(n,i):Ht(n,bn(n).filter(o=>o.level<3));if(s)if(n.gold-=46,n.wood-=26,n.ore-=6,me(n,t,s,"收拾脚手架",2),r){s.built=!0,s.hp=100;const o=Gt(n,2,5);n.population+=o;const a=Wc(n,Ht(n,Gc),s);be(t,a,32),pn(n,s,"cut",Math.max(s.w,s.d)*.86,100),s.story=re(n,"town",s.name+"落成",a.role+a.name+"一家 "+o+" 口迁来。"+t.name+"在门楣上刻下了落成的年份。",s,[a,t],!0)}else{s.level++;const o=n.people.find(a=>a.home===s.id);s.story=re(n,"town",s.name+"添了新檐",t.name+"把风向标安上了屋脊。"+s.name+"已扩建到 "+s.level+" 级。",s,[t,o])}}function Rv(n){const t=mv(n).filter(d=>!(d.busy>n.day+2));if(t.length<2)return;const e=Ht(n,t),i=t.filter(d=>d.id!==e.id&&e.bonds[d.id]),r=i.length&&Ze(n,.68)?Ht(n,i):Ht(n,t.filter(d=>d!==e)),s=Ht(n,[cr(n,e,"tavern"),cr(n,e,"market"),n.sites.bridge,n.sites.town]),o=e.bonds[r.id]||0,a=n.events.find(d=>d.actors.includes(e.id)&&d.actors.includes(r.id)),c=a==null?void 0:a.id;me(n,e,s,"与"+r.name+"相会"),me(n,r,mn(n,s,.55),"与"+e.name+"相会");const l=e.trait==="急性子"||e.trait==="记仇"||r.trait==="多疑";if(o>=57&&!e.partner&&!r.partner){e.partner=r.id,r.partner=e.id,be(e,r,36);const d=cr(n,e,"chapel");me(n,e,d,"交换誓言",3),me(n,r,mn(n,d,.5),"交换誓言",3),r.home=e.home,n.population+=1,pn(n,d,"bloom",2.7,15),re(n,"love","两盏灯搬到一扇窗下",e.name+"与"+r.name+"交换了誓言。婚礼散场时，邻人用野花铺满了他们回家的路。",d,[e,r],!0,c)}else if(o<0&&Ze(n,.45)&&e.trait!=="记仇"){const d=be(e,r,Math.abs(o)+14);re(n,"love","隔夜的面包与和解",e.name+"把最后半条面包推给了"+r.name+"。两人在桌边坐到天亮，旧怨终于化开。",s,[e,r],d>0,c)}else if((n.food<96||l||o<0)&&Ze(n,.53)){const d=be(e,r,-Gt(n,17,34)),h=n.food<96?"最后一袋面粉":Ht(n,["一只摔碎的陶杯","一张失窃的地图","一笔拖欠的工钱","河滩的界碑"]);re(n,"love",d<0?Ao(n,["从此分坐两桌","老友背道而行","一笔心结"]):"一句话伤了和气",e.name+"与"+r.name+"为"+h+"争到日落。围观的街坊谁也劝不动。",s,[e,r],!1,c)}else if(e.magic&&!r.magic&&o>22)r.magic=e.magic,be(e,r,16),n.mana=ie(n.mana+4),re(n,"magic","手心的第一缕星芒",e.name+"教会了"+r.name+"施展"+e.magic+"。镇里的魔力泉上涨了 4 格。",s,[e,r],!0,c);else if(n.food<65&&e.wealth>6){const d=Math.min(16,e.wealth);e.wealth-=d,n.food+=d,be(e,r,27),re(n,"love","灶火一直烧到天亮",e.name+"拿出 "+d+" 枚私房钱，和"+r.name+"一起支起了粥棚。",s,[e,r],!1,c)}else{const[d,h]=Ao(n,[["雨棚下的小秘密","在伞下交换了彼此的心愿"],["一段合奏","用旧木笛和酒杯奏完一首民谣"],["石阶上的一壶酒","在石阶上分完一壶陈年蜂蜜酒"],["行囊里的地图","对照两张羊皮图，标出了山间的捷径"],["一枚木雕护符","用废木雕了一对护符，约好来年再见"],["寄给远山的信","合写了一封寄往远方的家书"]]),f=be(e,r,Gt(n,12,23));re(n,"love",d,e.name+"与"+r.name+h+"。"+(f>55?"两人已是至交。":e.name+"说，自己最想"+e.goal+"。"),s,[e,r],!1,c)}}function wv(n,t){const e=p=>p.busy>n.day+2||p.hp<56||p.hero&&n.party.out?!1:[p.wealth>=48,t.season===3,p.wealth>=32&&bn(n,"mill").length>0,n.pollution>=22,n.party.quests>0,n.monsters.filter(m=>Math.abs(p.bonds[m.id]||0)>10).length>=2,n.wood>18,n.party.relic==="白银王印",p.wealth>=55&&n.war===0,n.food<160&&p.wealth>=12,n.ore>24&&p.wealth>=20,n.pollution>38][ya.indexOf(p.goal)],i=n.people.filter(e);if(!i.length)return;const r=i.filter(p=>!(n.lastWishes||[]).includes(p.goal)),s=Ht(n,r.length?r:i);n.lastWishes=[s.goal,...n.lastWishes||[]].slice(0,4);const o=Ht(n,n.people.filter(p=>s.bonds[p.id]>=26&&(!p.hero||!n.party.out))),a=Su(n,s.home)||n.sites.town,c=n.events.find(p=>p.actors.includes(s.id));let l=c==null?void 0:c.id;const d=ya.indexOf(s.goal);let h="love",f=a,u,g;switch(d){case 0:s.wealth-=48,n.gold+=12,u="一把生锈的黄铜钥匙",g="终于赎回了祖屋。门楣上还有儿时量身高的划痕，正好齐到今天的腰间。";break;case 1:h="magic",f=n.sites.bridge,n.mana=ie(n.mana+6),u="长夜尽头的绿光",g="守在桥头等到了极光。光带垂到冰面，河底的晶石为镇里添了 6 点魔力。";break;case 2:h="trade",f=Ht(n,bn(n,"mill")),s.wealth-=32,n.gold+=19,n.food+=12,u="一架转动的水车",g="在"+f.name+"旁买下了第一架水车。磨坊连夜送来 12 袋新面粉。";break;case 3:h="nature",f=n.sites.forest,pn(n,mn(n,f,3),"bloom",5,120),n.pollution=ie(n.pollution-9),u="一片白橡的约定",g="把攒下的橡果分给孩子们，沿林缘种了整整一排。荒地里又冒出了绿芽。";break;case 4:f=n.sites.gate,l=n.party.story,n.population+=1,u="旧信上的地址",g="循着"+n.party.name+"带回的旧信找到了兄长。今天，城门外响起了熟悉的口哨。";break;case 5:h="monster",f=n.sites.forest;for(const p of n.monsters)s.bonds[p.id]&&be(s,p,9);u="一部手写的山野兽谱",g="画完了最后一页兽谱，把野兽示警的姿势贴在了林间路口。";break;case 6:h="magic",f=n.sites.bridge,n.wood-=18,n.mana=ie(n.mana+4),u="风琴又唱起了歌",g="用 18 份木料补齐了桥下的风琴管。顺流而来的风奏出古老的和弦。";break;case 7:h="hero",f=n.sites.ruin,l=n.party.story,n.party.renown+=12,u="印章背面的王徽",g="擦去白银王印上的铜绿，认出了失落王室的徽记。远征队的声望上升了 12 点。";break;case 8:h="trade",f=n.sites.gate,s.wealth-=55,n.gold+=24,u="山外的路费攒齐了",g="换好一袋各国的零钱，订下春天去往南方的车票。";break;case 9:h="trade",f=cr(n,s,"market"),s.wealth-=12,n.food+=24,u="热面包没有标价",g="从存钱罐里倒出 12 枚银币，买下整炉面包。孩子们排着队上前领取。";break;case 10:h="town",f=cr(n,s,"tower"),s.wealth-=20,n.ore-=12,u="第一声银钟",g="捐出积蓄，合着镇里的 12 份矿石铸成了一口银钟。山谷里回响了好久。";break;case 11:h="nature",f=n.sites.dam,l=n.smoke||n.damStory,n.pollution=ie(n.pollution-17),n.scars=n.scars.filter(p=>p.kind!=="blight"||Wr(f,p)>8),u="溪水重新映出人影",g="从坝边捞出了许多陈年矿渣。清澈的水流过河床，污染下降了 17 点。";break}const _=s.goal;s.goal=Ht(n,ya.filter(p=>p!==_)),me(n,s,f,"实现心愿 · "+_,3),o&&(me(n,o,mn(n,f,.66),"陪伴"+s.name),be(s,o,16),g+=o.name+"也在场。"),s.story=re(n,h,u,s.name+g,f,[s,o],!0,l)}function Cv(n){const t=n.party,e=Wa(n),i=n.sites.ruin;if(!t.out){if(n.war>45||n.food<24)return t.status=n.war>45?"支援卫队":"等待补给",4;t.out=!0,n.food-=12;const l=Gt(n,5,10),d=Ht(n,["无底钟井","长夜回廊","缄默墓室","沉星书库","倒悬花园","琥珀祭坛","龙骨密道","回声阶梯"].filter(h=>h!==t.target));t.target=d,t.status="探访"+d;for(const h of e)me(n,h,mn(n,i,1.8),t.status,l);return t.story=re(n,"hero",t.quests?"向"+d+"进发":"提灯穿过古石门",t.name+"带上十二袋口粮，穿过地图上没有标记的暗门，进入"+d+"。",i,e,!1,t.story),l}const r=e.find(l=>l.magic)||e[0],s=Ht(n,e.filter(l=>l!==r)),o=Ht(n,["无针罗盘","白银王印","潮汐宝珠","夜光树种","月相沙漏","蓝晶龙鳞","凤凰翎","七弦玉琴"]),a=Ze(n,.65+Math.min(.22,(r.bonds[s.id]||0)*.002)+(n.ward?.14:0));t.out=!1,t.quests++,t.status="在酒馆休整";const c=cr(n,r,"tavern");for(const l of e)me(n,l,mn(n,c,1.2),t.status,4);if(a){t.renown+=Gt(n,6,12),t.relic=o;const l=Gt(n,25,79);n.gold+=l,n.mana=ie(n.mana+7),be(r,s,11),pn(n,i,"bloom",4,24),t.story=re(n,"magic",o+"重现人间",r.name+"以"+r.magic+"解开"+t.target+"的封印。"+t.name+"带回 "+l+" 枚金币与 7 点魔力。",i,e,!0,t.story)}else s.hp=ie(s.hp-41,10),r.hp=ie(r.hp-17,10),be(r,s,28),pn(n,i,"crater",3.3,52),t.story=re(n,"hero",t.target+"坍塌",r.name+"放下宝匣，背起受伤的"+s.name+"。大门在他们身后合拢。",i,e,!0,t.story);return Gt(n,15,25)}function Ru(n,t,e,i="burn"){t.hp=ie(t.hp-e,5),pn(n,t,i,Math.min(3.8,(t.w+t.d)*.65),40),n.pollution=ie(n.pollution+4),n.prosperity=ie(n.prosperity-4);for(const r of n.people)r.home===t.id&&(!r.hero||!n.party.out)&&(r.hp=ie(r.hp-18,12))}function Lv(n){const t=n.day<=4,e=n.monsters.filter(x=>["hunter","pyre"].includes(Ri(n,x).mode)&&x.hp>28),i=t?n.monsters[0]:e.length&&Ze(n,.65)?e.sort((x,E)=>E.hunger-x.hunger)[0]:Ht(n,n.monsters),r=Ri(n,i),s=n.people.filter(x=>x.bonds[i.id]>16&&x.hp>40&&!(x.hero&&n.party.out)).sort((x,E)=>E.bonds[i.id]-x.bonds[i.id]),o=n.people.filter(x=>x.hp>40&&!(x.hero&&n.party.out)).sort((x,E)=>(x.bonds[i.id]||0)-(E.bonds[i.id]||0))[0],a=s[0],c=t?Wa(n)[0]:o||ei(n,"巡夜人"),l=t?n.people.find(x=>x.id===i.speaker)||ei(n,"法师"):a||ei(n,"驯兽师"),d=["pyre","hunter"].includes(r.mode),h=i.hunger>=60||r.temper==="好斗"||n.pollution>58,f=d&&h&&i.hp>28,u=bn(n).filter(x=>x.type!=="keep"),g=Ht(n,u)||bn(n)[0];if(!g)return;const _=t?n.sites.town:f?g:i.nest,p=i.story,m=r.name+"「"+i.name+"」";me(n,i,_,f?"逼近屋檐":"回应呼唤",3),me(n,l,mn(n,_,.7),"安抚"+i.name,3);const S=l.bonds[i.id]||0,y=(c.bonds[i.id]||0)<-32;if(t||f&&S>34&&Ze(n,.28+S*.003)){const x=Math.min(n.food,8);n.food-=x,i.hunger=8,be(l,i,11),be(c,i,21),be(c,l,10),me(n,c,mn(n,_,1.4),"守在"+l.name+"身后");const E=l.magic?l.name+"用"+l.magic+"唤出"+m+"的真名。":l.name+"哼起了"+m+"熟悉的摇篮曲。",w=y?c.name+"迟疑了一下，终于退开一步。":c.name+"悄悄把围观的人群带开。",[T,A]=t?["龙与骑士的休战",E+w]:Ao(n,[["一声低吟平息兽怒",E+w],["檐下的一顿晚餐",m+"在"+g.name+"前停下脚步。"+l.name+"认出老友的脚印，给它留了一份晚餐。"],["熟悉的声音穿过长街",l.name+"站在窗前吹了一声长哨。「"+i.name+"」听见哨声，绕开人群，踏上回家的路。"]]);i.story=re(n,l.magic?"magic":"monster",T,A,_,[l,c,i],!0,p)}else if(f&&n.ward)i.hunger=28,me(n,i,i.nest,"被结界送回巢穴",4),i.story=re(n,"magic","银色结界挡住突袭",m+"扑向"+g.name+"，却在半空被一圈银光托起，毫发无伤地回到了巢里。",g,[i],!0,n.wardStory);else if(f){const x=r.mode==="pyre",E=Math.min(g.hp-5,Gt(n,24,x?72:58));Ru(n,g,E,x?"burn":"crater");const w=Math.min(n.food,Gt(n,8,24));n.food-=w;const T=n.people.find(A=>A.home===g.id&&(!A.hero||!n.party.out))||c;be(T,i,T.trait==="记仇"?-77:-46),i.hp=ie(i.hp-(y?30:12),12),T.hp=ie(T.hp-17,12),i.hunger=9,me(n,T,g,"清点袭击损失",3),me(n,i,g,x?"喷吐烈焰":"搜刮粮仓",3),g.story=i.story=re(n,"monster",(x?"火光吞没":"兽群闯入")+g.name,m+"闯入街巷，"+g.name+"损失 "+E+" 点耐久和 "+w+" 份口粮。"+T.name+"把它的名字刻上了门框。",g,[T,i],!0,p),n.due.build=Math.min(n.due.build,n.day+6)}else if(y&&Ze(n,.45)&&l!==c){const x=(l.bonds[i.id]||0)>33;be(c,i,x?14:-17),be(c,l,x?-23:9),me(n,c,_,"追寻"+i.name+"的踪迹"),x||(i.hp=ie(i.hp-18,16)),i.story=re(n,"monster",x?"有人站在兽与人之间":"林间的旧怨未了",c.name+"追着"+m+"走进密林。"+l.name+(x?"挡在它身前，两位旧识不欢而散。":"帮忙追到溪边。受惊的异兽从树根下逃走了。"),_,[c,l,i],!0,p)}else{const x=be(l,i,Gt(n,13,25));i.hp=ie(i.hp+23),i.hunger=8;const E=x>=55,w=i.trait==="贪吃"?"从手心叼走了最后一颗榛子":i.trait==="胆小"?"终于从树后探出脑袋":Ht(n,["俯下身来，让人摸了摸它的额头","在地上画了一道圆弧，转身回了巢","把珍藏的石子推到人类脚边","靠着老树睡着了"]);E&&(n.mana=ie(n.mana+2)),i.story=re(n,"monster",E?"荒野里也有挚友":"试探着伸出的手",l.name+"替"+m+"清理了身上的荆棘。它"+w+"。"+(E?"这份信任留下了 2 点魔力。":""),_,[l,i],!1,p)}}function Pv(n){const t=n.monsters.filter(o=>!["flood","hunter","pyre"].includes(Ri(n,o).mode));if(!t.length)return;const e=Ht(n,t),i=Ri(n,e),r=mn(n,e.nest,3),s=i.mode;s==="bloom"&&(pn(n,r,"bloom",3.6,54),n.pollution=ie(n.pollution-3),me(n,e,r,"散播花种",4)),s==="mine"&&(n.ore+=11,pn(n,r,"crater",2.4,36),me(n,e,r,"掘出晶簇",3)),s==="foul"&&(n.pollution=ie(n.pollution+7),pn(n,r,"blight",4.5,60),me(n,e,r,"留下腐液",3)),s==="clean"&&(n.pollution=ie(n.pollution-4),n.scars=n.scars.filter(o=>o.kind!=="blight"||Wr(o,r)>6),me(n,e,r,"清理河泥",3)),n.pollution>50?(pn(n,mn(n,n.sites.bridge,4),"blight",3.8,36),n.smoke||(n.smoke=re(n,"nature","石桥下漂来一层黑沫","炉火和淤泥让鱼群逃离河湾。药师提醒镇民，田地正被污水浸透。",n.sites.bridge,[ei(n,"药师")],!0))):n.smoke&&n.pollution<25&&(re(n,"nature","鱼群回到了桥下","渔夫再次看清了河床上的鹅卵石，岸边的麦苗也抽出了新叶。",n.sites.bridge,[ei(n,"渔夫")],!0,n.smoke),n.smoke=0)}function Dv(n){const t=n.monsters.filter(u=>!["dragon"].includes(u.kind)&&Ri(n,u).mode!=="flood"&&n.day-u.arrived>=12);if(!t.length)return;const e=Ht(n,t),i=Ri(n,e),r=Hn(n.day).season,s=n.pollution>45?["clean","bloom","clean","foul"]:r===3?["mine","hunter","foul"]:["mine","bloom","clean","hunter","foul"],o=n.mid===7?"foul":Ht(n,s);let a=Ht(n,n.species.filter(u=>u.mode===o&&u!==i));if(!a||n.species.length<16&&Ze(n,.45)){const u={foul:"wolf",bloom:"stag",mine:"golem",clean:"bird",hunter:"wolf"}[o];n.species.length>=16?a=Ht(n,n.species.filter(g=>g.mode===o)):(a=gh(n,u,o),n.species.push(a))}const c=_h(n,a,n.sites[a.site]),l=n.people.filter(u=>u.bonds[e.id]>28).sort((u,g)=>g.bonds[e.id]-u.bonds[e.id])[0],d=ei(n,"守林人");n.monsters[n.monsters.indexOf(e)]=c;for(const u of n.people)delete u.bonds[e.id];be(d,c,a.temper==="好斗"?-32:18);const h={foul:"blight",bloom:"bloom",mine:"crater",clean:"bloom",hunter:"cut"}[o];pn(n,c,h,3.8,50);const f=l?l.name+"在路边送别了老友「"+e.name+"」。":"「"+e.name+"」随同族离开了山谷。";c.story=re(n,"nature",a.name+"迁入"+a.habitat,f+"新来的「"+c.name+"」在"+a.habitat+"安下了家。"+d.name+"发现它会"+a.habit+"。",c,[c,d,l],!0,e.story)}function Iv(n){const t=n.monsters.find(a=>Ri(n,a).mode==="flood");if(!t)return;const e=n.sites.dam,i=n.damStory,r=n.rain>4||n.weather==="雷雨";if(n.dam>=.9||n.dam>.5&&r){if(r||n.pressure>=4||Ze(n,.29)){n.dam=.1,n.pollution=ie(n.pollution+8),n.pressure=0;const a=bn(n,"mill").sort((c,l)=>Wr(e,c)-Wr(e,l))[0];a&&Ru(n,a,31,"blight"),pn(n,n.sites.bridge,"blight",3.8,38),n.damStory=re(n,"nature","洪峰冲开了石坝","积水从石缝决口。"+(a?a.name+"的地窖进了泥浆，":"")+"下游河岸被淹没了。",e,[t],!0,i)}else{n.dam=.27,n.pollution=ie(n.pollution-6);const a=ei(n,"石匠");be(a,t,14),me(n,a,e,"疏导水流"),n.damStory=re(n,"nature","水闸缓缓开启",a.name+"照着「"+t.name+"」衔石的规律移开几块河岩。蓄水流进了麦田。",e,[a,t],!1,i)}return}const o=n.dam===0;n.dam=Math.min(1,Tu(n.dam+Gt(n,28,43)/100)),me(n,t,e,"垒石筑坝",4),(o||n.dam>=.9)&&(n.damStory=re(n,"nature",o?"河心多了一道石脊":"水面漫到坝顶",o?t.species+"「"+t.name+"」搬来第一批卵石。上游水面开始升高，田间多了灌溉的沟渠。":"「"+t.name+"」封上了最后一处缺口。水流渐缓，下一场暴雨或许会冲毁堤岸。",e,[t],!0,i))}function Uv(n){const t=n.sites.gate,e=n.party.out?ei(n,"巡夜人"):Wa(n)[0],i=n.warStory;if(!n.war){n.war=Gt(n,39,58),n.siegeDay=n.day;const l=n.dam>.5&&Ze(n,.65),d=l?"抗议上游截断河水，":n.gold>550?"听闻金库充盈，":"对旧日边界提出异议，";return n.warStory=re(n,"war","烽火从南岭传来",n.rival+d+"派兵封锁商道。"+e.name+"点燃了城门上的烽火盆。",t,[e],!0,l?n.damStory:void 0),5}const r=n.party.out?0:Math.min(19,Math.floor(n.party.renown/5)),s=n.ward?26:0,o=Ht(n,n.monsters.filter(l=>l.hp>50&&(l.bonds[e.id]||0)>-48&&Object.values(l.bonds).some(d=>d>=55))),a=Math.min(n.ore,9);n.ore-=a;const c=a+r+s+(n.food>80?9:0)+(o?6:0)+Gt(n,0,42);if(me(n,e,t,"守住城门",4),n.day-n.siegeDay>17||c>=53&&n.day-n.siegeDay>=8){const l=c>=36,d=l?74:Math.min(68,n.gold);return n.gold+=l?d:-d,n.war=0,l&&!n.party.out&&(n.party.renown+=8),n.warStory=re(n,"war",l?"城门外升起白旗":"用黄金换来停战",l?n.rival+"签下和约，留下 "+d+" 枚金币补偿受损的商铺。":e.name+"交出 "+d+" 枚金币换来撤军。商队在黎明时重新上路。",t,[e],!0,i),Gt(n,67,110)}if(c>=41){n.war=ie(n.war-Gt(n,9,20),12),o&&(me(n,o,t,"协助守城",4),be(e,o,23));const l=n.ward?"银光从城墙外升起，守护结界抵住了第一轮进攻。":"石墙后的守军顶住了进攻。";n.warStory=re(n,n.ward?"magic":"war",o?"荒野送来了援军":"城门仍然屹立",l+(o?"「"+o.name+"」循着熟悉的声音赶来，留在"+e.name+"身旁。":"敌军退到了石桥另一端。"),t,[e,o],!0,i)}else{n.war=ie(n.war+Gt(n,12,21));const l=Ht(n,bn(n).filter(d=>d.type!=="keep").sort((d,h)=>Wr(d,t)-Wr(h,t)).slice(0,7));l&&(Ru(n,l,s?13:Gt(n,23,54)),pn(n,mn(n,t,4),"crater",3.3,56),e.hp=ie(e.hp-14,12),l.story=n.warStory=re(n,"war","南街传来警钟",l.name+"的屋顶起了火。"+e.name+"带人疏散了住户，自己也在烟里受了伤。",l,[e],!0,i))}return Gt(n,4,7)}function Nv(n,t){const e=n.sites.town;n.weather=Ht(n,hh[t.season]);const i=["檐下的冰凌开始滴水","仲夏篝火燃起","谷仓飘来麦香","冬日的第一声钟响"],r=["村民把最后几捆柴搬回仓库。河水渐暖，田垄又能播种了。","昼长夜短，河岸的木架上晾满了新割的香草。","镰刀碰响晨露。丰收季开始了，镇民忙着储备冬粮。","守夜人沿街分发木炭。田地休耕，粮仓将撑过三十天寒意。"];if(re(n,"nature",i[t.season],r[t.season],e,[],!0),t.season===0)for(const s of[...n.people]){if(s.age<76)continue;const o=Su(n,s.home)||n.sites.town,a=mh(n,s.role,o);a.age=Gt(n,18,25),s.magic&&(a.magic=s.magic),a.wealth+=Math.floor(s.wealth*.4);for(const c of[...n.people,...n.monsters])c.partner===s.id&&delete c.partner,s.id in c.bonds&&(be(c,a,qn(c.bonds[s.id]*.36)),delete c.bonds[s.id]);n.people[n.people.indexOf(s)]=a,n.party.ids=n.party.ids.map(c=>c===s.id?a.id:c),re(n,"town","一门手艺有了传人",s.role+s.name+"告别街坊，把多年的笔记留给学徒"+a.name+"。",o,[a])}}function wu(n,t){if(!["harvest","ward"].includes(t))return{ok:!1,message:"无法辨认这道祈愿。"};if(n[t]>0)return{ok:!1,message:"祝福还会持续 "+n[t]+" 天。"};if(n.mana<30)return{ok:!1,message:"还需要 "+(30-n.mana)+" 点魔力。"};if(n.mana-=30,n[t]=12,t==="ward")n.wardStory=re(n,"magic","银光为城墙加冕","一道透明的光幕越过塔尖。接下来的 12 天里，异兽无法突袭，守军也将得到庇护。",n.sites.town,[],!0);else{const i=bn(n,"farm");for(const r of i)pn(n,r,"bloom",5,22);n.pollution=ie(n.pollution-8),n.food+=18,n.harvestStory=re(n,"magic","金色的雨落在麦田","粮仓添了 18 份新麦。未来 12 天，作物加速生长，受污染的泥土也将慢慢复苏。",i[0]||n.sites.town,[],!0)}const e=n.history.at(-1);return n.prices=Au(n),e&&(n.balance.food+=n.food-e.food,Object.assign(e,{food:n.food,pollution:n.pollution,mana:n.mana,prices:{...n.prices}})),{ok:!0,message:t==="ward"?"守护结界已升起，将持续 12 天。":"丰收祝福降临，将持续 12 天。"}}function Cu(n){n.day++;const t=Hn(n.day);n.scars=n.scars.filter(r=>n.day-r.day<r.duration),t.day===1&&Nv(n,t);const e=n.due;if(e.weather<=n.day&&(n.weather=Ht(n,hh[t.season]),e.weather=n.day+Gt(n,2,6)),n.rain=n.weather==="雨"||n.weather==="雷雨"?n.rain+1:0,n.dam>.6&&n.rain&&n.pressure++,Ev(n,t),n.debt>0&&n.gold>2){const r=Math.min(n.debt,n.gold,5);n.gold-=r,n.debt-=r}vh(n),e.ecology<=n.day&&(Pv(n),e.ecology=n.day+Gt(n,6,11)),n.food<46&&e.caravan>n.day+3&&(e.caravan=n.day+1),n.dam>.6&&n.rain>3&&(e.dam=n.day),e.wish||(e.wish=n.day+18);const i=["war","quest","dam","encounter","caravan","build","move","bond","wish"].filter(r=>e[r]<=n.day).sort((r,s)=>e[r]-e[s])[0];if(i&&n.events[0].day<n.day){let r;switch(i){case"war":r=Uv(n);break;case"quest":r=Cv(n);break;case"dam":Iv(n),r=Gt(n,10,16);break;case"encounter":Lv(n),r=Gt(n,5,10);break;case"caravan":Tv(n),r=Gt(n,10,16);break;case"build":Av(n),r=Gt(n,8,13);break;case"move":Dv(n),r=Gt(n,23,41);break;case"bond":Rv(n),r=Gt(n,4,8);break;case"wish":wv(n,t),r=Gt(n,13,21);break}e[i]=n.day+r}return n.ward=Math.max(0,n.ward-1),n.harvest=Math.max(0,n.harvest-1),n.prices=Au(n),Mh(n),n}const Fv=[[38,45,54,64],[35,42,50,57],[33,45,52,59],[31,38,47,57],[40,47,55,62],[38,45,52,62]],Ov=[[3,1,2,4],[3,4,2],[5,0,1],[2,0,4],[3,2,5],[1,3,0]],zv=[[0,1,3,2],[2,1,3],[0,2,1,3,1],[2,3,1],[0,1,2,3,2]],fd={select:[[76],.017,.1,.55],moment:[[62,69,76],.038,.16,2.1],ward:[[50,57,64,69,76,81],.057,.29,4.8],harvest:[[55,62,67,71,76,79,83],.046,.24,3.9],magic:[[59,66,73,78,83],.037,.124,2.9]},{sin:Bv,exp:Xc,random:Jn,PI:kv}=Math,Ie=(n,t)=>n+(t-n)*Jn(),Zs=n=>n[Math.floor(Jn()*n.length)],dd=n=>440*2**((n-69)/12);function Hv(n,t,e){const r=Math.floor(e*18e3),s=n.createBuffer(2,r,18e3);for(let o=0;o<2;o++){const a=s.getChannelData(o);let c=0,l=0,d=0;for(let f=0;f<r;f++){const u=Jn()*2-1;c=.69*c+.31*u,l=.946*l+.054*c,a[f]=t==="wind"?l:t==="rain"?.7*c+.3*u:.31*c+.4*l}if(t!=="wind"){const f=t==="water";for(let u=0;u<e*(f?51:135);u++){const g=!f&&Jn()<.12,_=Math.floor(r*Jn()),p=f?Ie(380,1520):g?Ie(670,1690):Ie(1810,4120),m=Math.floor(18e3*(f?Ie(.014,.049):g?Ie(.012,.027):Ie(.003,.012))),S=Jn()**3*(f?.24:g?1.36:1.3);for(let y=0;y<m;y++){const x=y/m;a[(_+y)%r]+=S*Bv(2*kv*p*y/18e3*(1+x*.08))*Xc(-5*x)}}}for(let f=0;f<r;f++)d+=a[f]*a[f];const h=.135/Math.sqrt(d/r);for(let f=0;f<r;f++)a[f]*=h*Math.min(1,f/96,(r-f-1)/96)}return s}function Vv(n){const t=n.sampleRate,e=n.createBuffer(2,Math.floor(t*2.85),t);for(let i=0;i<2;i++){const r=e.getChannelData(i);let s=0;for(let o=0;o<r.length;o++){const a=o/t;s=.77*s+.23*(2*Jn()-1),r[o]=s*Xc(-a*2.36)*Math.min(1,Math.max(0,(a-.024)*21))*.039*Math.sqrt(48e3/t)}for(let o=0;o<6;o++)r[Math.floor(t*(.028+.022*o+Jn()*.015))]+=.15*Xc(-o/4)}return e}function Gv(){let n,t,e,i,r,s,o,a=!1,c="晴",l=0,d=0,h="",f=0,u,g,_=0,p=0,m=0;const S={},y={};function x(k,et=1){const ft=n.createGain();return ft.gain.value=et,ft.connect(k),ft}function E(k,et,ft="lowpass"){const z=n.createBiquadFilter();return z.type=ft,z.frequency.value=et,z.Q.value=.49,z.connect(k),z}function w(k,et){const ft=n.createStereoPanner();return ft.pan.value=et,ft.connect(k),ft}function T(k,et,ft,z,rt,J=0){const V=x(k,0);return V.gain.setValueAtTime(0,et),V.gain.linearRampToValueAtTime(z,et+rt),V.gain.linearRampToValueAtTime(z*.87,et+rt+J),V.gain.exponentialRampToValueAtTime(1e-5,et+ft),V.gain.linearRampToValueAtTime(0,et+ft+.018),V}function A(k,et,ft,z,rt=z,J=null){const V=n.createOscillator();return J&&V.setPeriodicWave(J),V.frequency.setValueAtTime(z,et),V.frequency.exponentialRampToValueAtTime(rt,et+ft),V.connect(k),V.start(et),V.stop(et+ft+.025),V}function v(){const k=window.AudioContext||window.webkitAudioContext;if(!k)return!1;n=new k({latencyHint:"interactive"}),t=x(n.destination,0);const et=n.createDynamicsCompressor();et.threshold.value=-16,et.knee.value=10,et.attack.value=.006,et.release.value=.36,et.ratio.value=4,et.connect(t);const ft=E(E(et,44,"highpass"),6700);e=x(ft),i=x(ft),r=n.createConvolver(),r.normalize=!1,r.buffer=Vv(n),r.connect(ft),e.connect(x(r,.98)),i.connect(x(r,.24)),s=n.createPeriodicWave(new Float32Array(9),new Float32Array([0,1,.34,.29,.18,.1,.065,.03,.017]));for(const[z,rt,J,V,Q]of[["wind",11.9,95,880,.067],["water",9.2,210,2400,.145],["rain",7.37,570,4450,.19]]){const dt=n.createBufferSource();dt.buffer=Hv(n,z,rt),z==="wind"&&(o=dt.buffer),dt.loop=!0;const gt=x(i,0),Mt=E(gt,V),Rt=x(E(Mt,J,"highpass"),.83),Ut=n.createOscillator();Ut.frequency.value=Q,Ut.connect(x(Rt.gain,z==="wind"?.24:.073)),Ut.start(),dt.connect(Rt),dt.start(),S[z]={level:gt.gain,color:Mt.frequency}}return _=n.currentTime+.36,p=_+1.67,document.addEventListener("visibilitychange",D),!0}function M(k,et,ft,z,rt){const J=w(e,rt),V=dd(k);for(const[Q,dt,gt]of[[1,1,1],[2.001,.32,.61],[3.003,.155,.39],[4.011,.063,.21],[5.018,.032,.125]]){const Mt=z*gt*1.32,Rt=V*Q;if(Rt>4700)break;A(T(J,et,Mt,ft*dt,.011),et,Mt,Rt*1.001,Rt)}}function L(k){const et=Fv[f],ft=Ie(8.2,11.4)+l*2,z=d===3,rt=E(e,850-l*255-(z?160:0));for(let J=0;J<et.length;J++){const V=k+Ie(0,.41),Q=T(w(rt,Ie(-.52,.52)),V,ft+4.5,J>1?.012:.015,2.94,ft-4.22);for(const dt of[-.0025,.0024]){const gt=dd(et[J])*(1+dt);A(Q,V,ft+4.5,gt,gt*Ie(.998,1.002),s)}}if(Jn()>.18+l*.16){const J=Zs(zv),V=Ie(.67,1.14);let Q=k+Ie(.52,2.03);J.forEach((dt,gt)=>{const Mt=et[dt]+(dt===3?0:12);(gt<3||!z)&&M(Mt,Q,Ie(.019,.033),Ie(2.6,4.1),Ie(-.33,.33)),Q+=V*Zs([.52,1,1,1.5])})}f=(l>.65||z)&&Jn()<.35?Zs([1,4]):Zs(Ov[f]),_=k+ft}function P(k){const et=w(i,Ie(-.78,.78)),ft=l>.55,z=ft?Ie(404,518):Ie(1530,2270),rt=ft?[[0,.24,1,1.07],[.47,.58,1.12,.89]]:Zs([[[0,.19,.84,1.15],[.22,.11,1.21,1.04],[.48,.23,.96,1.22]],[[0,.16,1.2,.84],[.18,.09,.9,1.26],[.31,.09,.88,1.22],[.45,.1,.82,1.18]],[[0,.29,.93,1.21],[.41,.24,1.14,.76]]]);for(const[J,V,Q,dt]of rt){const gt=k+J,Mt=ft?.021:Ie(.008,.015),Rt=T(et,gt,V,Mt,V*.23,V*.38),Ut=A(Rt,gt,V,z*Q,z*dt);ft||Ut.frequency.exponentialRampToValueAtTime(z*Q*.93,gt+V*.32)}if(d===1&&ft)for(let J=0;J<6;J++){const V=k+2.2+.116*J;A(T(et,V,.088,.0027,.012,.025),V,.087,3170,3290)}}function C(k,et){const ft=n.createBufferSource();ft.buffer=o,ft.playbackRate.value=et?.62:.44;const z=et?2.65:5.3,rt=E(T(i,k,z,et?.88:.54,et?.049:.53,.2),et?970:183);rt.frequency.setValueAtTime(et?970:183,k),rt.frequency.exponentialRampToValueAtTime(83,k+1.12),ft.connect(rt),ft.start(k,Jn()*.79),ft.stop(k+z+.1),et&&A(T(i,k,1.46,.13,.037),k,1.46,117,36)}function U(){const k=n.currentTime;_<k+.94&&L(Math.max(k+.045,_)),p<k+.59&&(!c.includes("雨")&&c!=="雪"&&(d!==3||Jn()<.17)&&P(k+.6),p=k+Ie(5.2,12.9)+l*5),c==="雷雨"&&m<k&&(C(k+Ie(.61,1.4),!1),m=k+Ie(14,28))}function I(k="晴",et=0,ft=0){c=k,l=Math.round(et*32)/32,d=Math.floor(ft)%4;const z=c+"/"+l+"/"+d;if(!a||!n||h===z)return;h=z;const rt=c.includes("雨"),J=d===3||c==="雪",V=n.currentTime;S.wind.level.setTargetAtTime((J?.237:.167)+l*.028,V,.92),S.wind.color.setTargetAtTime(J?454:c==="雾"?566:1010-l*235,V,1.13),S.water.level.setTargetAtTime((J?.059:.117)-l*.021,V,.9),S.water.color.setTargetAtTime(J?1020:2470-l*518,V,1.15),S.rain.level.setTargetAtTime(rt?c==="雷雨"?.217:.153:0,V,.86)}function D(){clearInterval(u),clearTimeout(g),n&&(a&&!document.hidden?(n.resume().catch(()=>{}),t.gain.setTargetAtTime(.39,n.currentTime,.28),I(c,l,d),U(),u=setInterval(U,520)):(t.gain.setTargetAtTime(0,n.currentTime,.055),g=setTimeout(()=>n==null?void 0:n.suspend().catch(()=>{}),430)))}function X(k){return k&&!n&&!v()?!1:(a=!!k,D(),a)}function G(k){if(!a||!n||document.hidden)return;const et=n.currentTime+.02;if(!(et-(y[k]??-2)<(k==="select"?.14:.93))){if(y[k]=et,k==="attack")A(T(i,et,1.79,.036,1.34),et,1.79,492,87),C(et+1.42,!0);else if(fd[k]){const[ft,z,rt,J]=fd[k];ft.forEach((V,Q)=>M(V,et+Q*rt,z*.943**Q,J,Ie(-.32,.32)))}}}function nt(){a=!1,clearInterval(u),clearTimeout(g),n&&(document.removeEventListener("visibilitychange",D),n.close().catch(()=>{}),n=null)}return{toggle:X,update:I,chime:G,dispose:nt}}/**
 * @license lucide v0.540.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wv=[["path",{d:"m12 19-7-7 7-7"}],["path",{d:"M19 12H5"}]];/**
 * @license lucide v0.540.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hd=[["path",{d:"M5 12h14"}],["path",{d:"m12 5 7 7-7 7"}]];/**
 * @license lucide v0.540.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xv=[["path",{d:"M12 7v14"}],["path",{d:"M16 12h2"}],["path",{d:"M16 8h2"}],["path",{d:"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"}],["path",{d:"M6 12h2"}],["path",{d:"M6 8h2"}]];/**
 * @license lucide v0.540.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pd=[["path",{d:"M12 7v14"}],["path",{d:"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"}]];/**
 * @license lucide v0.540.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xa=[["path",{d:"M10 5V3"}],["path",{d:"M14 5V3"}],["path",{d:"M15 21v-3a3 3 0 0 0-6 0v3"}],["path",{d:"M18 3v8"}],["path",{d:"M18 5H6"}],["path",{d:"M22 11H2"}],["path",{d:"M22 9v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9"}],["path",{d:"M6 3v8"}]];/**
 * @license lucide v0.540.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vs=[["path",{d:"m9 18 6-6-6-6"}]];/**
 * @license lucide v0.540.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $v=[["path",{d:"M10 9h4"}],["path",{d:"M12 7v5"}],["path",{d:"M14 22v-4a2 2 0 0 0-4 0v4"}],["path",{d:"M18 22V5.618a1 1 0 0 0-.553-.894l-4.553-2.277a2 2 0 0 0-1.788 0L6.553 4.724A1 1 0 0 0 6 5.618V22"}],["path",{d:"m18 7 3.447 1.724a1 1 0 0 1 .553.894V20a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9.618a1 1 0 0 1 .553-.894L6 7"}]];/**
 * @license lucide v0.540.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const md=[["path",{d:"M9 9.003a1 1 0 0 1 1.517-.859l4.997 2.997a1 1 0 0 1 0 1.718l-4.997 2.997A1 1 0 0 1 9 14.996z"}],["circle",{cx:"12",cy:"12",r:"10"}]];/**
 * @license lucide v0.540.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qv=[["path",{d:"M12 6v6h4"}],["circle",{cx:"12",cy:"12",r:"10"}]];/**
 * @license lucide v0.540.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Yv=[["path",{d:"M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"}],["path",{d:"M16 17H7"}],["path",{d:"M17 21H9"}]];/**
 * @license lucide v0.540.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jv=[["path",{d:"M6 16.326A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 .5 8.973"}],["path",{d:"m13 12-3 5h4l-3 5"}]];/**
 * @license lucide v0.540.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zv=[["path",{d:"M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"}],["path",{d:"M16 14v6"}],["path",{d:"M8 14v6"}],["path",{d:"M12 16v6"}]];/**
 * @license lucide v0.540.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Kv=[["path",{d:"M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"}],["path",{d:"M8 15h.01"}],["path",{d:"M8 19h.01"}],["path",{d:"M12 17h.01"}],["path",{d:"M12 21h.01"}],["path",{d:"M16 15h.01"}],["path",{d:"M16 19h.01"}]];/**
 * @license lucide v0.540.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jv=[["path",{d:"M12 2v2"}],["path",{d:"m4.93 4.93 1.41 1.41"}],["path",{d:"M20 12h2"}],["path",{d:"m19.07 4.93-1.41 1.41"}],["path",{d:"M15.947 12.65a4 4 0 0 0-5.925-4.128"}],["path",{d:"M13 22H7a5 5 0 1 1 4.9-6H13a3 3 0 0 1 0 6Z"}]];/**
 * @license lucide v0.540.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Po=[["circle",{cx:"8",cy:"8",r:"6"}],["path",{d:"M18.09 10.37A6 6 0 1 1 10.34 18"}],["path",{d:"M7 6h1v4"}],["path",{d:"m16.71 13.88.7.71-2.82 2.82"}]];/**
 * @license lucide v0.540.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yh=[["path",{d:"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z"}],["circle",{cx:"12",cy:"12",r:"10"}]];/**
 * @license lucide v0.540.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qv=[["rect",{width:"12",height:"12",x:"2",y:"10",rx:"2",ry:"2"}],["path",{d:"m17.92 14 3.5-3.5a2.24 2.24 0 0 0 0-3l-5-4.92a2.24 2.24 0 0 0-3 0L10 6"}],["path",{d:"M6 18h.01"}],["path",{d:"M10 14h.01"}],["path",{d:"M15 6h.01"}],["path",{d:"M18 9h.01"}]];/**
 * @license lucide v0.540.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tx=[["path",{d:"M12 15V3"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}],["path",{d:"m7 10 5 5 5-5"}]];/**
 * @license lucide v0.540.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bh=[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"}],["circle",{cx:"12",cy:"12",r:"3"}]];/**
 * @license lucide v0.540.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ex=[["path",{d:"M12.67 19a2 2 0 0 0 1.416-.588l6.154-6.172a6 6 0 0 0-8.49-8.49L5.586 9.914A2 2 0 0 0 5 11.328V18a1 1 0 0 0 1 1z"}],["path",{d:"M16 8 2 22"}],["path",{d:"M17.5 15H9"}]];/**
 * @license lucide v0.540.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sh=[["path",{d:"M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0Z"}],["path",{d:"M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0Z"}],["path",{d:"M16 17h4"}],["path",{d:"M4 13h4"}]];/**
 * @license lucide v0.540.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Lu=[["path",{d:"M10.5 3 8 9l4 13 4-13-2.5-6"}],["path",{d:"M17 3a2 2 0 0 1 1.6.8l3 4a2 2 0 0 1 .013 2.382l-7.99 10.986a2 2 0 0 1-3.247 0l-7.99-10.986A2 2 0 0 1 2.4 7.8l2.998-3.997A2 2 0 0 1 7 3z"}],["path",{d:"M2 9h20"}]];/**
 * @license lucide v0.540.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nx=[["path",{d:"m15 12-9.373 9.373a1 1 0 0 1-3.001-3L12 9"}],["path",{d:"m18 15 4-4"}],["path",{d:"m21.5 11.5-1.914-1.914A2 2 0 0 1 19 8.172v-.344a2 2 0 0 0-.586-1.414l-1.657-1.657A6 6 0 0 0 12.516 3H9l1.243 1.243A6 6 0 0 1 12 8.485V10l2 2h1.172a2 2 0 0 1 1.414.586L18.5 14.5"}]];/**
 * @license lucide v0.540.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Eh=[["path",{d:"M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5"}]];/**
 * @license lucide v0.540.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ix=[["path",{d:"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"}]];/**
 * @license lucide v0.540.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rx=[["path",{d:"M10 18v-7"}],["path",{d:"M11.12 2.198a2 2 0 0 1 1.76.006l7.866 3.847c.476.233.31.949-.22.949H3.474c-.53 0-.695-.716-.22-.949z"}],["path",{d:"M14 18v-7"}],["path",{d:"M18 18v-7"}],["path",{d:"M3 22h18"}],["path",{d:"M6 18v-7"}]];/**
 * @license lucide v0.540.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $a=[["path",{d:"M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"}],["path",{d:"M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"}]];/**
 * @license lucide v0.540.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Th=[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"}],["circle",{cx:"12",cy:"10",r:"3"}]];/**
 * @license lucide v0.540.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ah=[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3"}]];/**
 * @license lucide v0.540.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sx=[["path",{d:"M8 3v3a2 2 0 0 1-2 2H3"}],["path",{d:"M21 8h-3a2 2 0 0 1-2-2V3"}],["path",{d:"M3 16h3a2 2 0 0 1 2 2v3"}],["path",{d:"M16 21v-3a2 2 0 0 1 2-2h3"}]];/**
 * @license lucide v0.540.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ox=[["path",{d:"M5 12h14"}]];/**
 * @license lucide v0.540.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Rh=[["path",{d:"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"}]];/**
 * @license lucide v0.540.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ax=[["path",{d:"M18 8L22 12L18 16"}],["path",{d:"M2 12H22"}]];/**
 * @license lucide v0.540.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lx=[["path",{d:"M20.341 6.484A10 10 0 0 1 10.266 21.85"}],["path",{d:"M3.659 17.516A10 10 0 0 1 13.74 2.152"}],["circle",{cx:"12",cy:"12",r:"3"}],["circle",{cx:"19",cy:"5",r:"2"}],["circle",{cx:"5",cy:"19",r:"2"}]];/**
 * @license lucide v0.540.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cx=[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1"}]];/**
 * @license lucide v0.540.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ro=[["circle",{cx:"11",cy:"4",r:"2"}],["circle",{cx:"18",cy:"8",r:"2"}],["circle",{cx:"20",cy:"16",r:"2"}],["path",{d:"M9 10a5 5 0 0 1 5 5v3.5a3.5 3.5 0 0 1-6.84 1.045Q6.52 17.48 4.46 16.84A3.5 3.5 0 0 1 5.5 10Z"}]];/**
 * @license lucide v0.540.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ux=[["path",{d:"m14 13-8.381 8.38a1 1 0 0 1-3.001-3L11 9.999"}],["path",{d:"M15.973 4.027A13 13 0 0 0 5.902 2.373c-1.398.342-1.092 2.158.277 2.601a19.9 19.9 0 0 1 5.822 3.024"}],["path",{d:"M16.001 11.999a19.9 19.9 0 0 1 3.024 5.824c.444 1.369 2.26 1.676 2.603.278A13 13 0 0 0 20 8.069"}],["path",{d:"M18.352 3.352a1.205 1.205 0 0 0-1.704 0l-5.296 5.296a1.205 1.205 0 0 0 0 1.704l2.296 2.296a1.205 1.205 0 0 0 1.704 0l5.296-5.296a1.205 1.205 0 0 0 0-1.704z"}]];/**
 * @license lucide v0.540.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fx=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"}]];/**
 * @license lucide v0.540.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dx=[["path",{d:"M5 12h14"}],["path",{d:"M12 5v14"}]];/**
 * @license lucide v0.540.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hx=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}]];/**
 * @license lucide v0.540.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const px=[["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}],["circle",{cx:"12",cy:"12",r:"1"}],["path",{d:"M18.944 12.33a1 1 0 0 0 0-.66 7.5 7.5 0 0 0-13.888 0 1 1 0 0 0 0 .66 7.5 7.5 0 0 0 13.888 0"}]];/**
 * @license lucide v0.540.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gd=[["path",{d:"m21 21-4.34-4.34"}],["circle",{cx:"11",cy:"11",r:"8"}]];/**
 * @license lucide v0.540.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wh=[["path",{d:"M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915"}],["circle",{cx:"12",cy:"12",r:"3"}]];/**
 * @license lucide v0.540.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ch=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"}],["path",{d:"m9 12 2 2 4-4"}]];/**
 * @license lucide v0.540.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Do=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"}]];/**
 * @license lucide v0.540.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mx=[["path",{d:"m18 14 4 4-4 4"}],["path",{d:"m18 2 4 4-4 4"}],["path",{d:"M2 18h1.973a4 4 0 0 0 3.3-1.7l5.454-8.6a4 4 0 0 1 3.3-1.7H22"}],["path",{d:"M2 6h1.972a4 4 0 0 1 3.6 2.2"}],["path",{d:"M22 18h-6.041a4 4 0 0 1-3.3-1.8l-.359-.45"}]];/**
 * @license lucide v0.540.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qa=[["path",{d:"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z"}],["path",{d:"M20 2v4"}],["path",{d:"M22 4h-4"}],["circle",{cx:"4",cy:"20",r:"2"}]];/**
 * @license lucide v0.540.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gx=[["path",{d:"M10.029 4.285A2 2 0 0 0 7 6v12a2 2 0 0 0 3.029 1.715l9.997-5.998a2 2 0 0 0 .003-3.432z"}],["path",{d:"M3 4v16"}]];/**
 * @license lucide v0.540.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _x=[["path",{d:"M15 21v-5a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v5"}],["path",{d:"M17.774 10.31a1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.451 0 1.12 1.12 0 0 0-1.548 0 2.5 2.5 0 0 1-3.452 0 1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.77-3.248l2.889-4.184A2 2 0 0 1 7 2h10a2 2 0 0 1 1.653.873l2.895 4.192a2.5 2.5 0 0 1-3.774 3.244"}],["path",{d:"M4 10.95V19a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8.05"}]];/**
 * @license lucide v0.540.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Pu=[["circle",{cx:"12",cy:"12",r:"4"}],["path",{d:"M12 2v2"}],["path",{d:"M12 20v2"}],["path",{d:"m4.93 4.93 1.41 1.41"}],["path",{d:"m17.66 17.66 1.41 1.41"}],["path",{d:"M2 12h2"}],["path",{d:"M20 12h2"}],["path",{d:"m6.34 17.66-1.41 1.41"}],["path",{d:"m19.07 4.93-1.41 1.41"}]];/**
 * @license lucide v0.540.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Du=[["polyline",{points:"14.5 17.5 3 6 3 3 6 3 17.5 14.5"}],["line",{x1:"13",x2:"19",y1:"19",y2:"13"}],["line",{x1:"16",x2:"20",y1:"16",y2:"20"}],["line",{x1:"19",x2:"21",y1:"21",y2:"19"}],["polyline",{points:"14.5 6.5 18 3 21 3 21 6 17.5 9.5"}],["line",{x1:"5",x2:"9",y1:"14",y2:"18"}],["line",{x1:"7",x2:"4",y1:"17",y2:"20"}],["line",{x1:"3",x2:"5",y1:"19",y2:"21"}]];/**
 * @license lucide v0.540.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Lh=[["path",{d:"M10 10v.2A3 3 0 0 1 8.9 16H5a3 3 0 0 1-1-5.8V10a3 3 0 0 1 6 0Z"}],["path",{d:"M7 16v6"}],["path",{d:"M13 19v3"}],["path",{d:"M12 19h8.3a1 1 0 0 0 .7-1.7L18 14h.3a1 1 0 0 0 .7-1.7L16 9h.2a1 1 0 0 0 .8-1.7L13 3l-1.4 1.5"}]];/**
 * @license lucide v0.540.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vx=[["path",{d:"M12 3v12"}],["path",{d:"m17 8-5-5-5 5"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}]];/**
 * @license lucide v0.540.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Na=[["path",{d:"M18 21a8 8 0 0 0-16 0"}],["circle",{cx:"10",cy:"8",r:"5"}],["path",{d:"M22 20c0-3.37-2-6.5-4-8a5 5 0 0 0-.45-8.3"}]];/**
 * @license lucide v0.540.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xx=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["path",{d:"M16 9a5 5 0 0 1 0 6"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728"}]];/**
 * @license lucide v0.540.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ph=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["line",{x1:"22",x2:"16",y1:"9",y2:"15"}],["line",{x1:"16",x2:"22",y1:"9",y2:"15"}]];/**
 * @license lucide v0.540.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Io=[["path",{d:"M2 22 16 8"}],["path",{d:"M3.47 12.53 5 11l1.53 1.53a3.5 3.5 0 0 1 0 4.94L5 19l-1.53-1.53a3.5 3.5 0 0 1 0-4.94Z"}],["path",{d:"M7.47 8.53 9 7l1.53 1.53a3.5 3.5 0 0 1 0 4.94L9 15l-1.53-1.53a3.5 3.5 0 0 1 0-4.94Z"}],["path",{d:"M11.47 4.53 13 3l1.53 1.53a3.5 3.5 0 0 1 0 4.94L13 11l-1.53-1.53a3.5 3.5 0 0 1 0-4.94Z"}],["path",{d:"M20 2h2v2a4 4 0 0 1-4 4h-2V6a4 4 0 0 1 4-4Z"}],["path",{d:"M11.47 17.47 13 19l-1.53 1.53a3.5 3.5 0 0 1-4.94 0L5 19l1.53-1.53a3.5 3.5 0 0 1 4.94 0Z"}],["path",{d:"M15.47 13.47 17 15l-1.53 1.53a3.5 3.5 0 0 1-4.94 0L9 15l1.53-1.53a3.5 3.5 0 0 1 4.94 0Z"}],["path",{d:"M19.47 9.47 21 11l-1.53 1.53a3.5 3.5 0 0 1-4.94 0L13 11l1.53-1.53a3.5 3.5 0 0 1 4.94 0Z"}]];/**
 * @license lucide v0.540.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Mx=[["path",{d:"M12.8 19.6A2 2 0 1 0 14 16H2"}],["path",{d:"M17.5 8a2.5 2.5 0 1 1 2 4H2"}],["path",{d:"M9.8 4.4A2 2 0 1 1 11 8H2"}]];/**
 * @license lucide v0.540.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yx=[["path",{d:"M8 22h8"}],["path",{d:"M7 10h10"}],["path",{d:"M12 15v7"}],["path",{d:"M12 15a5 5 0 0 0 5-5c0-2-.5-4-2-8H9c-1.5 4-2 6-2 8a5 5 0 0 0 5 5Z"}]];/**
 * @license lucide v0.540.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Iu=[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]],Uu=["春","夏","秋","冬"],bx={moments:["有趣时刻",pd],people:["人物志",Na],bestiary:["异兽图鉴",Ro],economy:["城镇经济",Po],nature:["自然与生态",$a],person:["人物档案",Na],monster:["异兽档案",Ro],event:["事件始末",pd],building:["建筑档案",Xa]},Nl={magic:["魔法",qa,"#bcb8ec"],love:["情谊",Eh,"#efa99d"],monster:["异兽",Ro,"#e5a780"],war:["战事",Du,"#ec9980"],town:["城建",Xa,"#d8bd83"],nature:["自然",$a,"#9bcbb2"],trade:["商贸",Po,"#e6c98b"],hero:["远征",Do,"#a7c7df"]},Dh={house:["民居",ix],tavern:["酒馆",yx],smith:["铁匠铺",nx],mill:["风车磨坊",Mx],chapel:["礼拜堂",$v],market:["市集",_x],farm:["农庄",Io],tower:["哨塔",Do],keep:["城堡",Xa],ruin:["遗迹",yh]},_d={dragon:"龙",stag:"鹿",wolf:"狼",golem:"巨像",bird:"巨鸟"},Sx={food:["粮食",Io],wood:["木材",Lh],ore:["矿石",ux],gold:["金币",Po]},Ex={gold:"金库",food:"粮食",wood:"木材",ore:"矿石",population:"人口",prosperity:"繁荣",pollution:"污染",dam:"筑坝",war:"战事",mana:"魔力"},ee=n=>String(n??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;"),Dn=n=>Math.round(n||0).toLocaleString("zh-CN"),$c=n=>(n>0?"+":"")+Number(n||0).toLocaleString("zh-CN",{maximumFractionDigits:2}),Ih=(n,t)=>n==="dam"?100*t:t,qc=(n,t)=>Dn(Ih(n,t))+(["dam","war","pollution","prosperity"].includes(n)?"%":"");function Nr(n,t=!0){const e=Hn(n);return(t?"第"+e.year+"年 · ":"")+Uu[e.season]+" "+e.day+"日"}const Fl=new Map;function Me(n){return Fl.has(n)||Fl.set(n,'<svg class="ar-ic" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">'+n.map(([t,e])=>"<"+t+" "+Object.entries(e).map(([i,r])=>i+'="'+r+'"').join(" ")+"/>").join("")+"</svg>"),Fl.get(n)}function Uh(n){let t=187;for(const e of String(n))t=(Math.imul(t,16777619)^e.codePointAt(0))>>>0;return t}const Tx={stag:"M16 53Q34 41 29 29L23 30L14 21L26 23L15 12L13 5L19 13L18 3L22 13L28 19L25 10L30 16L32 24L36 23L35 17L30 10L36 13L39 5L40 15L38 23L44 18L45 22L41 26L45 32L53 36L50 40L38 37Q34 43 46 57L25 53L15 60Z",wolf:"M9 45L17 29L13 31L24 18L21 7L33 17L39 9L40 20L47 22L48 26L57 29L55 35L46 34L52 38L40 39L47 53L32 47L35 57L22 51L16 57L17 44Z",dragon:"M9 52L17 39L10 41L19 30L13 30L25 21L15 17L9 8L21 14L29 14L25 7L35 15L45 14L41 19L48 22L48 26L57 26L56 34L43 31L39 34L51 37L53 41L34 38L31 33Q22 41 46 54L28 53L18 60L18 49Z",bird:"M12 50L18 37L9 42L21 27L12 31L23 19L16 17L33 14Q41 13 48 22Q58 23 55 33L51 29L43 31Q33 40 46 54L36 49L34 57L25 49L20 56L22 44Z",golem:"M8 42L14 33L25 29L21 17L31 9L42 13L45 24L41 35L36 33L49 36L55 50L41 56L31 48L19 54Z"};function co(n){const t=Uh(n.id+n.name),e=["#b88664","#9b9e86","#d4a97c","#c39c7d","#c8a666","#96aaaa"][t%6],i=n.species&&/^#[0-9a-f]{6}$/i.test(n.color)?n.color:e;let r;if(n.species)r='<path d="'+Tx[n.kind]+'"/><g fill="#192123"><path d="M37 24l6 -1 -4 3zM21 35l-3 8 8-12zM26 41l6 7-10-4zM25 25l7-5-3 4z"/></g><path fill="#fff5bc" d="M38 24h3l-2 1z"/>';else{const s=["M41 20Q26 16 27 33L23 44L17 48L18 39L10 48Q16 42 17 27Q15 11 31 10Q40 10 44 16Z","M40 20L30 22L28 32L23 36L15 30L19 28L13 24L18 23L15 19L23 16L18 11L30 12L32 7L37 12L45 13L44 21Z","M44 23Q22 22 17 31L10 27L17 22Q21 8 30 10Q40 9 42 19L51 22Z","M42 21Q27 15 25 36L20 39L20 32Q8 34 14 23L20 22Q20 9 30 10Q43 10 42 21Z"][t>>3&3],o={骑士:"M42 26L29 24L26 40L17 35L16 23L11 17L18 18Q20 9 30 10Q40 9 43 19L47 20L42 22ZM28 11Q22 -1 7 14Q16 7 23 13Z",星术师:"M42 21L31 18L24 26L20 44L7 48L15 28L12 21L23 17L25 6L40 17L49 20Z",法师:"M42 21L29 18L23 36L19 43L10 45L15 34L15 20L25 8L35 11Z",游侠:"M44 22Q27 18 31 27L26 25L21 41L8 46L14 30L16 18Q29 -5 44 22Z",吟游诗人:"M44 22Q22 22 17 31L9 29L20 22Q17 15 24 14Q13 14 11 5Q22 4 27 13Q39 12 42 19L51 21Z"}[n.role]||s;r='<path d="M10 51Q12 45 25 41L25 34Q18 30 20 20Q24 10 36 15Q43 18 42 26L'+(45+t%3)+' 31L42 32L42 34L39 35L42 36Q43 41 35 40L35 43L47 48L53 54L30 61L19 58Z"/><path fill="#1c2523" d="M35 25L41 25L39 27ZM30 37L36 40L34 43L31 42ZM16 47L25 41L43 51L47 58L31 61L19 57Z"/><path d="'+o+'" stroke="#172321" stroke-width="1.4"/><path d="M23 45L38 55L25 49L33 56L20 49ZM19 23L26 16L21 22L33 15L25 22Z" fill="'+i+'"/>'}return'<span class="ar-seal" style="--tint:'+i+'"><svg viewBox="0 0 64 64" fill="currentColor" aria-hidden="true">'+r+"</svg></span>"}function Ax(n){return'<svg class="ar-engraving" viewBox="0 0 180 100" aria-hidden="true" fill="none" stroke="currentColor" stroke-width=".7"><circle cx="118" cy="44" r="31" opacity=".45"/><circle cx="118" cy="44" r="27" fill="currentColor" stroke="none" opacity=".24"/><path d="M43 51l45-19 20 15 12-5 13 3 17-11 38 22 M40 46h61M72 52h39M107 22h53M126 25h26M79 16h34M70 18h26M55 24l3-1 3 1 4-3M64 32l3-1 3 1 4-3M76 26l3-1 3 1 3-2"/><path fill="#23302d" d="M14 83l48-22 21 3 24-15 27 7 32-15 28 11v52H14Z"/><path fill="#1d2928" d="M34 87L89 67V50l5-16 4 16v7l7-6V35l5-22 5 22v16l5 5v-12l4-17 6 17v15h5v-8l3-11 4 11v20l38 16v20H34Z"/><path d="M88 50h11M104 35h12M119 44h12M110 14v-8l10 3-10 1M108 40v5M112 40v5M109 55v5M95 53v6M126 48v6M139 56v4M36 83l76-20 51 15M52 81l59-15M68 80l36-9"/><g fill="#192322">'+Array.from({length:26},(e,i)=>{const r=Uh(i+"-"+n),s=6+r%18,o=i*7,a=84+Math.round(6*Math.cos(.1*o))+r%7;return'<path d="M'+o+" "+a+"l5 -"+s+" 5 "+s+' -4 -2v5h-2v-5Z"/>'}).join("")+"</g></svg>"}function qe(n,t="",e=""){return`<h3>${n}${t!==""?`<small>${t}</small>`:""}${e}</h3>`}const Ar=n=>`<p class="ar-empty">${n}</p>`,Ol=n=>`<dl>${n.map(([t,e])=>`<div><dt>${t}</dt><dd>${e}</dd></div>`).join("")}</dl>`,xs=(n,t)=>`data-go="${n}" data-id="${ee(t)}"`,us=(n,t="前往此处")=>`<button class="ar-btn" data-x="${n.x}" data-z="${n.z}">${Me(Th)}${t}</button>`,Rx=n=>`<button class="ar-btn" data-follow="${ee(n.id)}">${Me(bh)}跟随观察</button>`,Nu=n=>n.species?"monster":"person",wx=n=>`<button class="ar-actor" ${xs(Nu(n),n.id)}>${co(n)}<span>${ee(n.name)}</span></button>`;function pa(n,t=""){return`<button class="ar-row" ${xs(Nu(n),n.id)} data-key="r${ee(n.id)}">
    ${co(n)}<span class="ar-fill"><b>${ee(n.name)}</b><small>${ee(n.species||n.role)} · ${ee(n.action||n.trait)}</small></span>
    ${t||(n.hero?Me(Do):n.magic?Me(qa):"")}${Me(vs)}</button>`}function zl(n){const[t,e]=Dh[n.type];return`<button class="ar-row" ${xs("building",n.id)} data-key="b${n.id}">
    <span class="ar-building">${Me(e)}</span><span class="ar-fill"><b>${ee(n.name)}</b><small>${t} · ${n.level} 级</small></span>
    ${n.hp<100?`<small class="ar-loss">耐久 ${Dn(n.hp)}%</small>`:""}${Me(vs)}</button>`}function Ks(n,t,e){return`<div class="ar-meter"><span>${n}</span><span class="ar-bar"><i style="width:${Math.max(0,Math.min(t,100))}%;background:${e}"></i></span><b>${Dn(t)}%</b></div>`}function Cx(n){const t=Hn(n);return`<div class="ar-era"><svg viewBox="0 0 88 88" fill="none" aria-hidden="true">
    ${["#b4ce98","#dac57f","#cb8759","#9ebfce"].map((i,r)=>`<circle cx="44" cy="44" r="38" stroke="${i}" stroke-width="3" stroke-dasharray="56 183" transform="rotate(${90*r-87} 44 44)"/>`).join("")}<circle cx="44" cy="44" r="32" stroke="currentColor" stroke-width="3" stroke-dasharray="0.7 2.65"/>
    <circle cx="82" cy="44" r="4" stroke="#fff4c8" stroke-width="1.5" fill="#1d2726" transform="rotate(${(t.season*30+t.day-.5)*3-90} 44 44)"/></svg>
    <b>${Uu[t.season]}</b></div>`}function Nh(n){return`<span class="${n>0?"ar-gain":n<0?"ar-loss":""}">${$c(n)}</span>`}function vd(n,t,e,i=!1){const r=e||t[0],s=Object.hasOwn(n.prices,r),o=s&&i,a=x=>o?Number(x).toFixed(2):qc(r,x),c=n.history.slice(-30),l=c.at(-1);(l==null?void 0:l.day)!==n.day&&c.push(n);const d=c.slice(-30),h=d.map(x=>Number(o?x.prices[r]:x[r])||0),f=Math.min(...h),u=Math.max(...h),g=h.at(-1),_=h[0],p=h.length,m=h.map((x,E)=>`${p===1?300:(E*296/(p-1)).toFixed(1)},${(f===u?48:84-74*(x-f)/(u-f)).toFixed(1)}`),S=m.length<2?"0,48 300,48":m.join(" "),y=d.map((x,E)=>({date:Nr(x.day),value:a(h[E]),point:m[E]}));return`<div class="ar-chart">
    <div class="ar-pills">${t.map(x=>`<button data-metric="${x}" aria-pressed="${x===r}">${Ex[x]}</button>`).join("")}</div>
    <div class="ar-amount"><b>${a(g)}</b> ${p>1?Nh(Ih(r,g-_)):""}
      ${s?`<span class="ar-switch"><button data-price="0" aria-pressed="${!o}">库存</button><button data-price="1" aria-pressed="${!!o}">单价</button></span>`:""}
      <small>${p>1?"近 "+p+" 日":"首日"}</small></div>
    <div class="ar-plot" data-trace="${ee(JSON.stringify(y))}">
      <svg viewBox="0 0 300 94" preserveAspectRatio="none" aria-hidden="true">
        <defs><linearGradient id="ar-wash" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#d7bc80" stop-opacity=".34"/><stop offset="100%" stop-color="#d7bc80" stop-opacity=".01"/></linearGradient></defs>
        <path d="M0 10H300M0 47H300M0 84H300" stroke="currentColor" opacity=".28" stroke-dasharray="2 4"/>
        <polygon points="0,94 ${S} 296,94" fill="url(#ar-wash)"/>
        <polyline points="${S}" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-width="1.65"/>
        <circle cx="${m.at(-1).split(",")[0]}" cy="${m.at(-1).split(",")[1]}" r="3.3" fill="currentColor"/>
      </svg><div class="ar-point"></div><div class="ar-tip"></div>
    </div>
    <div class="ar-scale"><small>${Nr(d[0].day,!1)}</small><small>${f===u?"":`低 ${a(f)}　高 ${a(u)}`}</small><small>今日</small></div>
  </div>`}function Lx(n,t){const e=[];let i,r,s,o,a,c;const l=z=>new Map(z.map(rt=>[String(rt.id),rt])),d=z=>s.get(String(z));n.classList.add("archives"),n.hidden=!0,n.setAttribute("role","region"),n.setAttribute("aria-label","城镇档案");function h(z=[]){return z.map(d).filter(Boolean)}function f(z){const rt=h(z);return rt.length?`<div class="ar-participants">${rt.map(wx).join("")}</div>`:""}function u(){const[z,rt]=bx[i.page],J=["moments","people","bestiary"].includes(i.page);return`<header>
      ${e.length?`<button data-back aria-label="返回">${Me(Wv)}</button>`:`<span class="ar-rune">${Me(rt)}</span>`}
      <h2>${z}</h2>
      ${J?`<button data-search aria-label="搜索" aria-expanded="${i.search}">${Me(gd)}</button>`:""}
      <button data-close aria-label="关闭档案">${Me(Iu)}</button>
    </header>${i.search?`<div class="ar-search">${Me(gd)}<input type="search" placeholder="搜索${z}" aria-label="搜索${z}" value="${ee(i.query)}" maxlength="40"/></div>`:""}`}function g(z){return`<div class="ar-pills">${z.map((rt,J)=>`<button data-filter="${J}" aria-pressed="${i.filter===J}">${rt}</button>`).join("")}</div>`}function _(...z){return!i.query.trim()||z.join(" ").includes(i.query.trim())}function p(z,rt,J="没有找到符合条件的记录"){return z.length?z.slice(0,i.limit).map(V=>rt(V)).join("")+(z.length>i.limit?`<button class="ar-more" data-more>再看 ${Math.min(20,z.length-i.limit)} 条${Me(hd)}</button>`:""):Ar(J)}function m(z){return t.canReplay(z.id)?`<button class="ar-btn ar-primary" data-replay="${z.id}">${Me(md)}回放时刻</button>`:""}function S(z){const[rt,J,V]=Nl[z.kind];return`<div class="ar-stamp" style="--ink:${V}">${Me(J)}<b>${rt}</b> <span>${Nr(z.day)}</span></div>`}function y(z,rt=!1){return`<section class="ar-feature" data-key="f${z.id}">
      ${Ax(r.seed+z.id)}${S(z)}
      ${rt?`<h4>${ee(z.title)}</h4>`:`<button class="ar-title" ${xs("event",z.id)}>${ee(z.title)}${Me(vs)}</button>`}
      <p>${ee(z.text)}</p>
      ${rt?f(z.actors):""}
      <div class="ar-actions">${m(z)}${us(z,"查看现场")}</div>
    </section>`}function x(z){const[rt,J,V]=Nl[z.kind];return`<button class="ar-record" data-key="e${z.id}" style="--ink:${V}" ${xs("event",z.id)}>
      <span class="ar-mark">${Me(J)}</span><span class="ar-fill">
      <small><span>${rt}</span>${Nr(z.day)}${z.cause&&o.has(String(z.cause))?"<i>有前因</i>":""}</small>
      <b>${ee(z.title)}</b><span class="ar-brief">${ee(z.text)}</span></span>${Me(vs)}</button>`}function E(){const z=[null,null,["love","hero"],["monster","magic"],["war"],["town","trade","nature"]],rt=r.events.filter(gt=>(i.filter===0?gt.major:!z[i.filter]||z[i.filter].includes(gt.kind))&&_(gt.title,gt.text,Nl[gt.kind][0],...h(gt.actors).map(Mt=>Mt.name))),J=rt.filter(gt=>t.canReplay(gt.id)),[V,...Q]=i.replays?J:rt,dt=`<div class="ar-options">
      <button data-available aria-pressed="${!!i.replays}">${Me(md)}可回放 · ${J.length}</button>
      ${Q.length?`<button data-random="${Q.map(gt=>gt.id).join(",")}">${Me(mx)}随机翻阅</button>`:""}
    </div>`;return g(["精选","全部","人物","奇幻","战事","风物"])+dt+(V?y(V)+(Q.length?qe("更早的故事",Q.length)+p(Q,x):""):Ar("此页尚无记录，可切换至「全部」查看。"))}function w(z){const rt=r.events.filter(J=>J.actors.includes(z));return rt.length?qe("亲历的时刻",rt.length)+p(rt,x):""}function T(){const z=o.get(String(i.id));if(!z)return Ar("这则记事已从编年史中淡去。");const rt=o.get(String(z.cause)),J=r.events.filter(dt=>dt.cause===z.id),V=r.events.filter(dt=>dt!==z&&dt!==rt&&dt.cause!==z.id&&dt.actors.some(gt=>z.actors.includes(gt))),Q=r.buildings.filter(dt=>dt.built&&Math.hypot(z.x-dt.x,z.z-dt.z)<4).sort((dt,gt)=>Math.hypot(z.x-dt.x,z.z-dt.z)-Math.hypot(z.x-gt.x,z.z-gt.z));return y(z,!0)+(rt?qe("事情的起因")+x(rt):"")+(J.length?qe("后来的影响",J.length)+J.map(x).join(""):"")+(Q.length?qe("事发地附近")+zl(Q[0]):"")+(V.length?qe("他们的其他故事",V.length)+p(V,x):"")}function A(){const z=r.party,rt=z.ids.length?`<section class="ar-party">
      <div class="ar-stamp">${Me(Do)}英雄小队<span>声望 ${Dn(z.renown)}　远征 ${Dn(z.quests)} 次</span></div>
      <h4>${ee(z.name)}</h4><p>${ee(z.status)}</p>
      ${z.relic?`<p class="ar-relic">${Me(Lu)}带回的宝物 · ${ee(z.relic)}</p>`:""}
      ${f(z.ids)}</section>`:"",J=r.people.filter(V=>(i.filter===0||[!1,V.hero,!!V.magic,!V.hero][i.filter])&&_(V.name,V.role,V.trait,V.magic,V.action,V.squad));return(i.query?"":rt)+qe("名册",J.length)+g(["全部","英雄","施法者","镇民"])+p(J,pa)}function v(){const z=Object.keys(_d),rt=r.species.map(J=>[J,r.monsters.filter(V=>V.species===J.name&&(i.filter===0||V.kind===z[i.filter-1])&&_(V.name,V.trait,V.species,V.action,J.habit,J.temper,J.power,J.habitat))]).filter(([,J])=>J.length);return g(["全部",...Object.values(_d)])+(rt.length?rt.map(([J,V])=>`<section class="ar-species"><div class="ar-stamp"><span class="ar-gem" style="background:${ee(J.color)}"></span>${ee(J.name)}<span>${ee(J.habitat)} · ${ee(J.temper)}</span></div><p>${ee(J.habit)}</p>${V.map(Q=>pa(Q)).join("")}</section>`).join(""):Ar("此地暂无匹配的个体。"))}function M(z){const rt=Object.entries(z.bonds||{}).map(([gt,Mt])=>[d(gt),Mt]).filter(([gt])=>gt).sort(([,gt],[,Mt])=>Math.abs(Mt)-Math.abs(gt));if(!rt.length)return qe("关系")+Ar("尚未结识其他人或异兽。");const J=(gt,Mt)=>gt.id===z.partner?"伴侣":Mt>=70?"挚友":Mt>=40?"亲密":Mt>=15?"友善":Mt>0?"相识":Mt<=-65?"仇恨":Mt<=-30?"敌对":Mt<0?"不睦":"平淡",V=([gt,Mt],Rt)=>{const Ut=Rt%2===0?4:96,B=rt.length>4?16+34*Math.floor(Rt/2):25+50*Math.floor(Rt/2);return`<path d="M50 50C${Ut} 50,50 ${B},${Ut} ${B}" fill="none" stroke="${Mt>=0?"#bfad7e":"#d77966"}" stroke-width="${.6+Math.abs(Mt)/50}" stroke-dasharray="${Mt<0?"3 4":"none"}" vector-effect="non-scaling-stroke"/>`},Q=([gt,Mt],Rt)=>`<button class="ar-tie ${Rt%2?"ar-right":""}" ${xs(Nu(gt),gt.id)}>
      ${co(gt)}<span class="ar-fill"><b>${ee(gt.name.split("·")[0])}</b><small class="${Mt>=0?"ar-gain":"ar-loss"}">${J(gt,Mt)} ${$c(Mt)}</small></span></button>`,dt=rt.length>=3?`<div class="ar-graph"><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${rt.slice(0,6).map(V).join("")}</svg>
      <span class="ar-center">${co(z)}</span>${rt.slice(0,6).map(Q).join("")}</div>`:"";return qe("关系",rt.length)+dt+rt.slice(dt?6:0,i.limit).map(([gt,Mt])=>pa(gt,`<small class="${Mt>=0?"ar-gain":"ar-loss"}">${J(gt,Mt)} ${$c(Mt)}</small>`)).join("")+(rt.length>i.limit?`<button class="ar-more" data-more>更多关系${Me(hd)}</button>`:"")}function L(){const z=d(i.id);if(!z)return Ar("这位旅人已离开此地。");const rt=r.species.find(Q=>Q.name===z.species),J=r.buildings.find(Q=>Q.id===z.home),V=rt?[["物种性情",ee(rt.temper)],["食物",ee(rt.diet)],["栖息地",ee(rt.habitat)],["天赋",ee(rt.power)],["到来之日",Nr(z.arrived)],["习性",ee(rt.habit)]]:[["年龄",Dn(z.age)+" 岁"],["积蓄",Dn(z.wealth)+" 金币"],["魔法",ee(z.magic||"无")],...z.squad?[["所属小队",ee(z.squad)]]:[],["心愿",ee(z.goal)]];return`<section class="ar-intro"><div class="ar-identity">${co(z)}
      <div><small>${ee(rt?z.species:z.role)} · ${ee(z.trait)}</small><h4>${ee(z.name)}</h4><p>${Me(Sh)}${ee(z.action)}</p></div>
      </div><div class="ar-case">
        <canvas class="ar-model"></canvas>
        <span aria-hidden="true">拖动旋转</span>
      </div>${Ks("生命",z.hp,"#a8c59e")}${rt?Ks("饥饿",z.hunger,"#d8aa77"):""}
      <div class="ar-actions">${Rx(z)}${us(z,"定位")}</div>
    </section>${Ol(V)}${M(z)}${J?qe("住所")+zl(J):rt?qe("巢穴")+us(z.nest,"前往巢穴"):""}${w(z.id)}`}function P(){const z=r.buildings.find(dt=>String(dt.id)===String(i.id));if(!z||!z.built)return Ar("此处还没有建筑。");const[rt,J]=Dh[z.type],V=r.people.filter(dt=>dt.home===z.id),Q=r.events.filter(dt=>Math.hypot(dt.x-z.x,dt.z-z.z)<Math.max(3,z.w*.65));return`<section class="ar-intro">
      <div class="ar-identity"><span class="ar-building">${Me(J)}</span><div><small>${rt} · ${z.level} 级</small>
      <h4>${ee(z.name)}</h4><p>${z.type==="ruin"?"古代遗址":z.hp<21?"严重受损":z.hp<100?"部分受损":"完好"}</p></div></div>
      ${Ks("耐久",z.hp,"#d9b878")}<div class="ar-actions">${us(z,"查看建筑")}</div>
      </section>${V.length?qe("住户",V.length)+V.map(dt=>pa(dt)).join(""):""}
      ${qe("附近发生的事",Q.length)}${p(Q,x,"附近还没有留下记事。")}`}function C(){const z=r.buildings.filter(J=>J.built&&["farm","mill","smith","market","tavern"].includes(J.type)),rt=Object.entries(Sx).map(([J,[V,Q]])=>`<tr><th>${Me(Q)}${V}</th><td>${Dn(r[J])}</td><td>${Nh(r.balance[J])}</td><td>${r.prices[J]===void 0?"—":Number(r.prices[J]).toFixed(2)}</td></tr>`).join("");return`${vd(r,["gold","food","wood","ore","population","prosperity"],i.metric,i.priced)}
      ${qe("今日市况","","<small>单价以金币计</small>")}
      <table><thead><tr><th>物资</th><th>库存</th><th>净增</th><th>单价</th></tr></thead><tbody>${rt}</tbody></table>
      ${qe("城镇近况")}${Ol([["常住人口",Dn(r.population)+" 人"],["繁荣度",qc("prosperity",r.prosperity)],["与"+ee(r.rival)+"的战事",qc("war",r.war)],...r.debt>0?[["未偿借款",Dn(r.debt)+" 金币"]]:[]])}
      ${qe("商铺与生产",z.length)}${p(z,zl)}`}function U(){var Q;const z=(Q=t.forestStats)==null?void 0:Q.call(t),rt={burn:"焦土",bloom:"花田",blight:"腐化",crater:"陨坑",cut:"伐木迹地"},J=r.scars.slice().sort((dt,gt)=>gt.day-dt.day),V=[...z?[["林木",Dn(z.total)+" 株"],["成熟林木",Dn(z.mature)+" 株"],["枯木",Dn(z.dead)+" 株"]]:[],["栖居异兽",`${new Set(r.monsters.map(dt=>dt.species)).size} 种 · ${r.monsters.length} 只`],...r.ward>0?[["守护祝福",`剩余 ${r.ward} 天`]]:[],...r.harvest>0?[["丰收祝福",`剩余 ${r.harvest} 天`]]:[]];return`<div class="ar-identity">${Cx(r.day)}<div><small>物候历</small><h4>${Nr(r.day)}</h4><p>${ee(r.weather)} · 距${Uu[(Hn(r.day).season+1)%4]}季还有 ${31-Hn(r.day).day} 天</p></div></div>
      ${Ks("污染",r.pollution,"#d09870")}${Ks("筑坝",r.dam*100,"#94c1c5")}
      ${qe("环境变化")}${vd(r,["pollution","dam","war","mana"],i.metric)}
      ${qe("林地与河流")}${Ol(V)}
      <div class="ar-actions">${us(r.sites.forest,"查看林地")}${us(r.sites.dam,"查看河湾")}</div>
      ${qe("大地上的痕迹",J.length)}${p(J,dt=>`<button class="ar-row" data-x="${dt.x}" data-z="${dt.z}">
      ${Me(Th)}<b>${rt[dt.kind]||ee(dt.kind)}</b><small class="ar-fill">${Nr(dt.day)}</small>
      <small>已持续 ${r.day-dt.day+1} 天</small>${Me(vs)}</button>`,"尚无可见的地貌变化。")}`}const I={moments:E,people:A,bestiary:v,person:L,monster:L,building:P,event:T,economy:C,nature:U};function D(){return r=t.world(),s=l([...r.people,...r.monsters]),o=l(r.events),I[i.page]()}function X(){const z=a.querySelector(".ar-model"),rt=z&&document.activeElement===z;a.innerHTML=D();const J=a.querySelector(".ar-model");z&&J&&J.replaceWith(z),Qf(J?z||J:null,J?d(i.id):void 0),rt&&J&&z.focus({preventScroll:!0})}function G(){n.innerHTML=u()+'<div class="ar-scroll" tabindex="-1"></div>',a=n.querySelector(".ar-scroll"),X(),a.scrollTop=i.top,a.focus({preventScroll:!0})}function nt(z,rt,J=!1){I[z]&&(n.hidden?c=document.activeElement:J&&(e.push({...i,top:a.scrollTop}),e.length>32&&e.shift()),J||(e.length=0),i={page:z,id:rt,top:0,query:"",search:!1,filter:0,metric:null,limit:20},n.hidden=!1,G())}function k(){var z;n.hidden||(Qf(null),n.hidden=!0,n.replaceChildren(),(z=c==null?void 0:c.focus)==null||z.call(c,{preventScroll:!0}),t.onClose())}function et(z=!1){if(n.hidden)return;const rt=z?0:a.scrollTop,J=a.querySelectorAll("[data-key]"),V=rt>20&&Array.from(J).find(Ut=>Ut.offsetTop+Ut.offsetHeight>rt),Q=V==null?void 0:V.offsetTop,dt=document.activeElement,gt=a.querySelectorAll("button"),Mt=Array.prototype.indexOf.call(gt,dt);X();const Rt=V&&a.querySelector('[data-key="'+V.dataset.key+'"]');if(a.scrollTop=Rt?rt+Rt.offsetTop-Q:rt,Mt>=0&&!z){const Ut=a.querySelectorAll("button"),B=dt.dataset.id?Array.from(Ut).find($t=>$t.dataset.id===dt.dataset.id&&$t.dataset.go===dt.dataset.go):Ut[Mt];B==null||B.focus({preventScroll:!0})}}function ft(){if(!e.length)return k();i=e.pop(),G()}return n.addEventListener("click",z=>{var V;const rt=z.target.closest("button");if(!rt)return;const J=rt.dataset;if("close"in J)k();else if("back"in J)ft();else if("go"in J)nt(J.go,J.id,!0);else if("search"in J)i.search=!i.search,i.query="",i.top=0,G(),(V=n.querySelector("input"))==null||V.focus();else if("x"in J)k(),t.focus(+J.x,+J.z);else if("follow"in J)k(),t.follow(J.follow);else if("replay"in J)k(),t.replay(+J.replay);else if("available"in J)i.replays=!i.replays,et(!0);else if("random"in J){const Q=J.random.split(",");nt("event",Q[Math.floor(Math.random()*Q.length)],!0)}else"more"in J?(i.limit+=20,et()):"filter"in J?(i.filter=+J.filter,i.limit=20,et(!0)):"metric"in J?(i.metric=J.metric,et()):"price"in J&&(i.priced=J.price==="1",et())}),n.addEventListener("input",z=>{z.target.tagName==="INPUT"&&(i.query=z.target.value,i.limit=20,et(!0))}),n.addEventListener("keydown",z=>{z.stopPropagation(),z.key==="Escape"&&(z.preventDefault(),i.search?n.querySelector("[data-search]").click():ft())}),n.addEventListener("pointermove",z=>{const rt=z.target.closest(".ar-plot");if(!rt)return;const{left:J,width:V}=rt.getBoundingClientRect(),Q=JSON.parse(rt.dataset.trace),dt=Q[Math.round(Math.max(0,Math.min(1,(z.clientX-J)/V))*(Q.length-1))],[gt,Mt]=dt.point.split(",").map(Number),Rt=rt.querySelector(".ar-point"),Ut=rt.querySelector(".ar-tip");Rt.style.left=gt/3+"%",Rt.style.top=Mt/94*100+"%",Ut.style.left="clamp(78px,"+gt/3+"%,100% - 78px)",Ut.style.bottom=Mt>47?"60%":"3%",Ut.textContent=dt.date+"　"+dt.value}),{open:(z,rt)=>nt(z,rt),close:k,isOpen:()=>!n.hidden,refresh:()=>et()}}const ae=n=>document.querySelector(n),ve=(n,t=20)=>'<svg width="'+t+'" height="'+t+'" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round">'+n.map(([e,i])=>"<"+e+" "+Object.entries(i).map(([r,s])=>r+'="'+s+'"').join(" ")+"/>").join("")+"</svg>",Fu=`<svg class="herald" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 86" fill="none" stroke="currentColor" stroke-width="1.2">
 <path d="M40 4Q52 14 71 15L68 45Q64 64 40 79Q15 64 12 45L9 15Q27 14 40 4Z" fill="#0c2625" fill-opacity=".89"/>
 <path d="M40 9Q52 18 67 18L64 43Q61 61 40 74Q19 61 16 43L13 18Q29 17 40 9Z" stroke-width=".7"/>
 <path d="M40 15L41.6 21L47 22L41.6 23.4L40 29L38.4 23.4L33 22L38.4 21Z" fill="currentColor" stroke="none"/>
 <path d="M21 50H59M25 54H55M33 58H47M39 62H41"/>
 <path fill="currentColor" stroke="none" fill-rule="evenodd" d="M22 49V38L20 36L26 24L32 36L30 38V43H34V34L40 28L46 34V43H50V38L48 36L54 24L60 36L58 38V49H43V44Q40 39 37 44V49ZM25 40V44H27V40ZM53 40V44H55V40ZM39 34V37H41V34Z"/>
 <path d="M4 30Q0 58 25 71M76 30Q80 58 55 71M6 36L1 27M74 36L79 27M9 47L2 42M71 47L78 42M14 58L6 54M66 58L74 54M21 67L13 65M59 67L67 65"/>
 <path fill="#fbdb93" d="M40 75L43 79L40 84L37 79ZM40 1L42 4L40 7L38 4Z"/>
</svg>`,Px='<svg width="86" height="86" viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="1"><circle cx="50" cy="50" r="46"/><circle cx="50" cy="50" r="42" stroke-dasharray=".75 3.24"/><circle cx="50" cy="50" r="38"/><path d="M50 13L54 30L75 25L70 46L87 50L70 54L75 75L54 70L50 87L46 70L25 75L30 54L13 50L30 46L25 25L46 30Z" opacity=".55"/><path d="M50 21Q52 48 78 50Q52 52 50 79Q48 52 22 50Q48 48 50 21Z" fill="#fff7c8"/><path fill="currentColor" d="M50 0L54 5L50 10L46 5ZM50 90L54 95L50 100L46 95ZM0 50L5 46L10 50L5 54ZM90 50L95 46L100 50L95 54Z"/><circle cx="50" cy="50" r="4" fill="#63ccb9"/></svg>',Dx=[["moments",Xv,"有趣时刻"],["people",Na,"人物志"],["bestiary",Ro,"异兽图鉴"],["economy",rx,"经济"],["nature",$a,"生态"]],Fh=[["population",Na,"人口","people"],["food",Io,"粮食","economy"],["wood",Lh,"木材","economy"],["gold",Po,"金币","economy"],["mana",Lu,"魔力","prayer"]],Ix={hero:Do,monster:Ro,magic:qa,love:Eh,town:Xa,nature:$a,war:Du,trade:Po},Ux={晴:Pu,薄云:Jv,雪:Kv,雾:Yv,雨:Zv,雷雨:jv},Oh="春夏秋冬",er=(n,t,e,i=19)=>'<button class="circle" data-act="'+n+'" title="'+e+'" aria-label="'+e+'">'+ve(t,i)+"</button>",zh=n=>{let t=Hn(n);return Oh[t.season]+" "+t.day+" 日"};function Nx(){ae("#app").innerHTML=`
 <div id="veil"></div>
 <button class="brand" data-act="settings" aria-label="世界与设置">${Fu}<div>雾冠镇<span>MISTCROWN</span></div></button>
 <div class="resources plate">${Fh.map(([n,t,e,i])=>'<button data-act="'+i+'" title="'+e+'" aria-label="'+e+'">'+ve(t,21)+'<span id="res-'+n+'"></span></button>').join("")}</div>
 <div class="tools">${er("sound",Ph,"开关音景")}${er("night",Rh,"切换昼夜")}${er("full",Ah,"全屏")}${er("settings",wh,"世界与设置")}</div>
 <div class="nav">${Dx.map(([n,t,e])=>'<button data-act="'+n+'"><span>'+ve(t,23)+"</span>"+e+"</button>").join("")}</div>
 <div class="corner">
  <section class="log plate">
    <header>${ve(ex,17)}<b>城镇纪事</b><span></span><button data-act="moments">全部时刻${ve(vs,14)}</button></header>
    <div id="recent"></div>
  </section>
 </div>
 <div class="clock plate">
  <button id="date" data-act="nature"></button>
  <button id="play" data-act="play" title="暂停或继续 · 空格"></button>
  ${[1,3,10].map(n=>'<button class="rate" data-act="s'+n+'">'+n+"<small>×</small></button>").join("")}
  <button class="step" data-act="step" title="推进一天" aria-label="推进一天">${ve(gx,17)}</button>
  <i id="progress"></i>
 </div>
 <button class="wish" data-act="prayer" title="施放祝福">${Px}<b>祈愿</b></button>
 <div class="cam">${er("home",yh,"回到全景 · H",22)}${er("auto",lx,"环绕观赏",19)}${er("plus",dx,"拉近")}${er("minus",ox,"拉远")}</div>
 <div id="buffs"></div>
 <div id="marker" hidden></div>
 <button id="following" data-act="home" hidden></button>
 <div id="panel" hidden class="plate"></div>
 <div id="replay" hidden class="plate"></div>
 <div id="tag" hidden></div>
 <div id="toast" hidden></div>
 <button id="show" data-act="clean" title="显示界面" hidden>${ve(bh)}</button>
 `}function Fx(n,t){const e=Hn(n.day);for(let[r]of Fh)ae("#res-"+r).textContent=Math.round(n[r]).toLocaleString("zh-CN");ae("#date").innerHTML=ve(Ux[n.weather]||Pu,24)+"<span>第 "+e.year+" 年　"+Oh[e.season]+" "+e.day+" 日</span><small>"+n.weather+"</small>";let i=n.events.slice(0,3);ae("#recent").dataset.top!==String(i[0].id)&&(ae("#recent").dataset.top=i[0].id,ae("#recent").innerHTML=i.map(r=>'<button data-act="event" data-id="'+r.id+'" class="'+r.kind+'">'+ve(Ix[r.kind],16)+"<span>"+r.title+"</span><time>"+zh(r.day)+"</time></button>").join("")),ae("#buffs").innerHTML=(n.ward?'<button data-act="prayer">'+ve(Ch,15)+"守护 "+n.ward+" 天</button>":"")+(n.harvest?'<button data-act="prayer">'+ve(Io,15)+"丰收 "+n.harvest+" 天</button>":"")+(n.war?'<button data-act="nature">'+ve(Du,15)+"战事 "+Math.round(n.war)+"%</button>":""),Ya(t)}function Ya(n){ae("#play").innerHTML=ve(n.paused?fx:cx,19),ae("#play").setAttribute("aria-label",n.paused?"继续":"暂停"),document.querySelectorAll(".rate").forEach(t=>t.classList.toggle("lit",t.dataset.act==="s"+n.speed)),ae('#app [data-act="auto"]').classList.toggle("lit",n.rotate),ae('#app [data-act="night"]').innerHTML=ve(n.night>.5?Pu:Rh,19),ae('#app [data-act="sound"]').innerHTML=ve(n.audio?xx:Ph,19),ae('#app [data-act="full"]').innerHTML=ve(document.fullscreenElement?sx:Ah,19)}function Ou(n,t,e){let i=ae("#panel");i.className="plate "+n,i.hidden=!1;let r=n==="prayer";i.innerHTML="<header><b>"+ve(r?qa:wh)+" "+(r?"向雾冠镇祈愿":"世界与设置")+'</b><button data-act="close" aria-label="关闭">'+ve(Iu)+"</button></header>"+(r?`<p>每次祈愿消耗 30 点魔力，持续 12 天。<br>当前魔力 <strong>${Math.floor(t.mana)}</strong> / 100</p>
 ${[["harvest",Io,"丰收祝福","立即添粮，净化土壤，促进生长。"],["ward",Ch,"守护结界","阻挡异兽突袭，减少战时损失。"]].map(([s,o,a,c])=>'<button class="spell" data-act="'+s+'" '+(t[s]>0||t.mana<30?"disabled":"")+">"+ve(o,30)+"<div><b>"+a+"</b><small>"+c+"</small></div><span>"+(t[s]?"剩 "+t[s]+" 天":ve(Lu,14)+" 30")+"</span></button>").join("")}`:`<div class="world-title">${Fu}<div><b>雾冠镇</b><small>世界种子　${t.seed}</small></div></div>
 <p>拖动平移，滚轮缩放，右键拖动旋转视角。在触屏上用双指缩放或旋转。点选人物、异兽或建筑，查看它们的故事。</p>
 <div class="options">${[["dof","微距景深",e.dof],["rotate","环绕观赏",e.rotate],["cycle","自动晨昏",e.cycle],["eco","节能画质",e.eco]].map(([s,o,a])=>'<button data-act="'+s+'"><span>'+o+(s==="eco"?"<small>切换后重新载入</small>":"")+'</span><i class="toggle '+(a?"on":"")+'"></i></button>').join("")}</div>
 <button class="wide" data-act="clean">${ve(px,17)}隐藏界面 <small>U</small></button>
 <div class="transfer"><button class="wide" data-act="export">${ve(tx,16)}导出进度</button><button class="wide" data-act="import">${ve(vx,16)}导入进度</button><input id="savefile" type="file" accept=".json" hidden></div>
 <p class="small">进度按种子自动保存在当前浏览器。可用存档文件把这座城镇带到另一台设备。</p>
 <form id="newWorld"><input type="number" min="1" max="999999999" aria-label="世界种子" placeholder="新世界种子" required value="${t.seed}"><button type="button" data-act="roll" title="随机种子">${ve(Qv)}</button><button type="submit">进入世界</button></form>
 <button class="wide" data-act="restart">${ve(hx,15)}从第一天重新开始</button>`)}function Ox(n){let t=Hn(n.day),e=ae("#replay");e.hidden=!1,e.innerHTML="<header>"+ve(qv,16)+" 时刻回放　·　第 "+t.year+" 年　"+zh(n.day)+'<button data-act="return">回到现在 '+ve(ax,16)+"</button></header><b>"+n.title+"</b><p>"+n.text+'</p><div id="strip"></div>'}const wo="mistcrown-v2-",Ti=ae("#app");let On=Number(new URL(location).searchParams.get("seed")||localStorage.getItem("glade-seed")||2047);(!Number.isSafeInteger(On)||On<1||On>999999999)&&(On=2047);const Yc=yd(On),Bh=()=>xh(On,Yc.buildings,Yc.sites);let Hr;try{Hr=JSON.parse(localStorage.getItem(wo+On))}catch{}const ue=(Hr==null?void 0:Hr.w)||Bh(),Bi=(Hr==null?void 0:Hr.choices)||[],Xt={speed:1,paused:!1,night:0,cycle:localStorage.getItem("glade-cycle")==="on",rotate:!1,dof:localStorage.getItem("glade-dof")!=="off",audio:!1,eco:localStorage.getItem("glade-quality")==="eco"||!localStorage.getItem("glade-quality")&&innerWidth<700};let jc,ds=0,ni=Gv(),ws="",Qn,Ae,ti,xd,Md=!1,Br=!1;const zx=5.25;function Cs(n){const t=ae("#toast");t.textContent=n,t.hidden=!1,clearTimeout(xd),xd=setTimeout(()=>t.hidden=!0,2600)}function zu(){try{localStorage.setItem(wo+On,JSON.stringify({w:ue,choices:Bi})),localStorage.setItem("glade-seed",String(On))}catch{Md||(Md=!0,Cs("浏览器存储空间不足，进度暂时只留在本页。"))}}function Bx(n){zu();let t=new URL(location);t.searchParams.set("seed",String(n)),location.assign(t)}function Ls(){ws="",ae("#panel").hidden=!0,Ti.classList.remove("popup")}function kx(n){Qn.close(),ws=n,Ti.classList.add("popup"),Ou(ws,ue,Xt)}function kh(n,t){ti||Br||(Ls(),Hh(null),Ti.classList.add("open"),Qn.open(n,t),ni.chime("select"))}function Hh(n,t,e){const i=ae("#tag");if(!n||ti||Qn!=null&&Qn.isOpen()||ws||Br){i.hidden=!0;return}let r=n.data;i.innerHTML=r.name+"<small>"+(r.species||r.role||"等级 "+r.level)+"</small>",i.hidden=!1,i.style.left=Math.min(innerWidth-i.offsetWidth-9,t+16)+"px",i.style.top=Math.max(8,e-i.offsetHeight-9)+"px"}function Hx(n,t,e){let i=ae("#marker");i.hidden=n==null||!!ti,n!=null&&(i.style.left=n+"px",i.style.top=t+"px")}function Vx(n){let t=Ae.follow(n);t&&(ae("#following").innerHTML=ve(Sh,16)+"正在跟随　"+t.name+"　"+ve(Iu,15),ae("#following").hidden=!1)}function ja(){Fx(ue,Xt),ni.update(ue.weather,Xt.night,Hn(ue.day).season),ws==="prayer"&&Ou("prayer",ue,Xt),Qn.isOpen()&&Qn.refresh(),zu()}function Vh(){let n=ue.serial;Cu(ue),Ae.update(ue,!1,Xt.paused);for(let t of ue.events){if(t.id<=n)break;Ae.cast(t,null,Xt.paused),t.kind==="war"&&ue.war?ni.chime("attack"):t.kind==="magic"?ni.chime("magic"):t.major&&ni.chime("moment")}ja()}const hs=new Map;function Bu(){ue.day%60===0&&!hs.has(ue.day)&&(hs.set(ue.day,structuredClone(ue)),hs.size>14&&hs.delete(hs.keys().next().value))}function Gx(n){var r;let t;for(let[s,o]of hs)s<=n.day&&o.serial<=n.id&&(t=o);let e=t?structuredClone(t):Bh(),i=0;for(;i<Bi.length&&Bi[i].id<=e.serial;i++);for(;e.day<=n.day;){for(;((r=Bi[i])==null?void 0:r.day)===e.day&&Bi[i].id<=n.id;)wu(e,Bi[i++].kind);if(e.day===n.day)break;Cu(e)}return e}function Wx(n){var s;let t=ue.events.find(o=>o.id===n);if(!t)return;let e=Gx(t);ti={e:t,past:e,elapsed:0},Ti.classList.add("playback"),Ox(t),Ae.update(e,!0);let i=(s=Bi.find(o=>o.id===n))==null?void 0:s.kind,r=e.monsters.find(o=>t.actors.includes(o.id)&&o.kind==="dragon"&&Math.hypot(o.x-t.x,o.z-t.z)<7);i==="ward"?Ae.reset():r&&t.kind==="monster"?Ae.focus(r.x,r.z,26,8.6):Ae.focus(t.x,t.z,i?35:t.kind==="war"?28:20),Ae.cast(t,i),ni.update(e.weather,Xt.night,Hn(e.day).season),ni.chime(i||"moment")}function ku(){ti&&(ti=null,Ti.classList.remove("playback"),ae("#replay").hidden=!0,Ae.update(ue,!0),Ae.reset(),ja())}function Xx(n){let t=wu(ue,n);if(t.ok){Bi.push({id:ue.events[0].id,day:ue.day,kind:n}),Ls(),Ae.update(ue);let e=ue.events[0];n==="ward"?Ae.reset():Ae.focus(e.x,e.z,37),Ae.cast(e,n,Xt.paused),ni.chime(n),ja()}Cs(t.message)}function Gh(){Qn.close(),Ls(),Br=!Br,Ti.classList.toggle("clean",Br),ae("#show").hidden=!Br}function $x(){const n={version:"mistcrown-2",seed:On,day:ue.day,choices:Bi.map(i=>[i.day,i.kind])},t=URL.createObjectURL(new Blob([JSON.stringify(n)],{type:"application/json"})),e=document.createElement("a");e.download="雾冠镇-"+On+"-第"+(ue.day+1)+"天.json",e.href=t,e.click(),setTimeout(()=>URL.revokeObjectURL(t),6e3)}async function qx(n){var e;if(!n)return;let t=Xt.paused;Xt.paused=!0;try{if(n.size>2e6)throw Error();const{version:i,seed:r,day:s,choices:o}=JSON.parse(await n.text());if(i!=="mistcrown-2"||!Number.isInteger(r)||r<1||r>999999999||!Number.isInteger(s)||s<0||s>2e5||!Array.isArray(o)||o.length>s*2+2)throw Error();if(localStorage.getItem(wo+r)&&!confirm("此浏览器已有种子 "+r+" 的存档。用导入的第 "+(s+1)+" 天替换原进度？"))return;const a=yd(r),c=xh(r,a.buildings,a.sites),l=[];for(let h=0;h<=s;h++){for(h&&Cu(c);((e=o[l.length])==null?void 0:e[0])===h;){let f=o[l.length][1];if(!wu(c,f).ok)throw Error();l.push({id:c.serial,day:h,kind:f})}h%1200===1199&&(Cs("正在重建第 "+(h+1)+" 天…"),await new Promise(requestAnimationFrame))}if(l.length!==o.length)throw Error();localStorage.setItem(wo+r,JSON.stringify({w:c,choices:l}));const d=new URL(location);d.searchParams.set("seed",r),String(d)===location.href?location.reload():location.assign(d)}catch{Cs("无法导入，请检查存档版本和浏览器存储空间。")}finally{Xt.paused=t,Ya(Xt)}}function Bl(n,t){var e,i;if(ti){n==="return"&&ku();return}if(["moments","people","bestiary","economy","nature","event"].includes(n))return kh(n,t);if(n==="prayer"||n==="settings")return kx(n);if(n==="close")return Ls();if(n==="ward"||n==="harvest")return Xx(n);n==="sound"&&(Xt.audio=ni.toggle(!Xt.audio),Xt.audio&&ni.chime("select")),n==="export"&&$x(),n==="import"&&ae("#savefile").click(),n==="cycle"&&(Xt.cycle=!Xt.cycle,Xt.cycle||(Xt.night=Math.round(Xt.night)),localStorage.setItem("glade-cycle",Xt.cycle?"on":"off")),n==="night"&&(Xt.cycle=!1,localStorage.setItem("glade-cycle","off"),Xt.night=+(Xt.night<.5),ni.update(ue.weather,Xt.night,Hn(ue.day).season)),n==="full"&&(document.fullscreenElement?document.exitFullscreen():(i=(e=document.documentElement).requestFullscreen)==null||i.call(e).catch(()=>Cs("当前浏览器未能进入全屏"))),n==="play"&&(Xt.paused=!Xt.paused),n==="step"&&(Xt.paused=!0,ds=0,Vh(),Bu()),/^s\d+$/.test(n)&&(Xt.speed=Number(n.slice(1)),Xt.paused=!1),n==="home"&&(Xt.rotate=!1,Ae.reset()),(n==="auto"||n==="rotate")&&(Xt.rotate=!Xt.rotate),(n==="plus"||n==="minus")&&Ae.zoom(n==="plus"?.79:1.26),n==="clean"&&Gh(),n==="roll"&&(ae("#newWorld input").value=1+Math.floor(Math.random()*999999998)),n==="eco"&&(localStorage.setItem("glade-quality",Xt.eco?"fine":"eco"),zu(),location.reload()),n==="dof"&&(Xt.dof=!Xt.dof,localStorage.setItem("glade-dof",Xt.dof?"on":"off")),["dof","rotate","cycle"].includes(n)&&Ou("settings",ue,Xt),n==="restart"&&confirm("清除种子 "+On+" 的当前进度，回到第 1 年春天？")&&(localStorage.removeItem(wo+On),location.reload()),Ya(Xt)}function Wh(n){const t=Be((n-(jc??n))/1e3,0,.24);if(jc=n,!document.hidden)if(ti)ti.elapsed+=t,ae("#strip").style.transform="scaleX("+Be(ti.elapsed/13)+")",Ae.draw(t,t,{...Xt,rotate:!0}),ti.elapsed>13&&ku();else{if(Xt.paused||(ds+=t*Xt.speed/zx,ds>=1&&(ds-=1,Vh(),Bu())),Xt.cycle){let e=Be((-Math.cos((ue.day+ds)*Math.PI/12)-.32)*1.65);Math.abs(e-Xt.night)>.015&&(Xt.night=e,ni.update(ue.weather,e,Hn(ue.day).season))}ae("#progress").style.transform="scaleX("+ds+")",Ae.draw(t,Xt.paused?0:t*Math.sqrt(Xt.speed),Xt)}requestAnimationFrame(Wh)}function Yx(){Nx(),Ae=dv(ae("#world"),Yc,{hover:Hh,select:kh,empty:()=>{Qn.close(),Ls(),Ae.unsubscribe()},mark:Hx,endFollow:()=>ae("#following").hidden=!0}),Qn=Lx(ae("#archives"),{world:()=>ue,focus:(n,t)=>Ae.focus(n,t),follow:Vx,replay:Wx,canReplay:n=>ue.events.some(t=>t.id===Number(n)),forestStats:Ae.stats,onClose:()=>Ti.classList.remove("open")}),Ae.update(ue,!0),ja(),Bu(),Ae.draw(.1,0,Xt),Ti.addEventListener("click",n=>{let t=n.target.closest("[data-act]");t&&Bl(t.dataset.act,t.dataset.id?Number(t.dataset.id):void 0)}),Ti.addEventListener("change",n=>{n.target.id==="savefile"&&(qx(n.target.files[0]),n.target.value="")}),Ti.addEventListener("submit",n=>{n.preventDefault(),Bx(Number(ae("#newWorld input").value))}),addEventListener("keydown",n=>{if(n.target.tagName==="INPUT")return;let t=n.key.toLowerCase();if(t==="escape")return ti?ku():Br?Gh():Qn.isOpen()?Qn.close():ws?Ls():Bl("home");if(n.target.tagName==="BUTTON"&&t==="enter")return;const e={" ":"play",h:"home",m:"moments",u:"clean","+":"plus","=":"plus","-":"minus",1:"s1",2:"s3",3:"s10",n:"night"}[t];e&&(n.preventDefault(),Bl(e)),(t==="q"||t==="e")&&Ae.turn(t==="q"?-.14:.14),t.startsWith("arrow")&&Ae.pan(t==="arrowleft"?40:t==="arrowright"?-40:0,t==="arrowup"?40:t==="arrowdown"?-40:0)}),document.addEventListener("fullscreenchange",()=>Ya(Xt)),document.addEventListener("visibilitychange",()=>{jc=void 0}),ae("#world").addEventListener("webglcontextlost",n=>{n.preventDefault(),Cs("图形设备中断，恢复后将重新载入进度。")}),ae("#world").addEventListener("webglcontextrestored",()=>location.reload()),ae("#loading").classList.add("done"),setTimeout(()=>{var n;return(n=ae("#loading"))==null?void 0:n.remove()},550),window.ready=!0,requestAnimationFrame(Wh)}try{Yx()}catch(n){console.error(n),ae("#loading").innerHTML=Fu+"<span>世界载入失败，请启用浏览器硬件加速并重试。</span>"}
