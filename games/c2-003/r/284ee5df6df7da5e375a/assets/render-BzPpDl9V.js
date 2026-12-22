const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./patina-maps-CgMo1iBn.js","./index-D0yAR6NI.js","./pool-ZTXhR53_.js","./engine-DFsdP8Y5.js","./geometry-CZJYVQ7R.js","./site-shared-DwFQKxTe.js","./textiles-C-hr_vtY.js","./acoustics-CyDpeWb4.js","./teaching-Cpmkl0eW.js","./cloth-streams-fkESUnsf.js","./span-transfer-BzAndOBH.js","./iris-DgaEgb03.js","./load-B2_HSQfE.js","./batch-FMbbXnBS.js","./lobby-kit-B05dLGNK.js","./index-Bu_tOMwn.css"])))=>i.map(i=>d[i]);
import{t as He,U,as as On,g as ot,aq as Fa,cs as La,f as Fn,cl as ha,i as Ma,n as qa,z as Ra}from"./index-D0yAR6NI.js";import{S as Ca,Q as $n,a2 as Hn,k as Sa}from"./span-transfer-BzAndOBH.js";import{dn as At,x as rn,u as yt,dj as wt,dq as ja,dp as Ln,dk as Jt,dr as Pa,m as pt,ds as Pt,di as en,dl as Xn,dt as Mn,du as Ct,dv as Da,O as Dt,dw as Ta,P as Zn,p as Yn,dx as ua,Q as Aa,dy as Va,q as Ia,dz as Ua,dA as Ba}from"./acoustics-CyDpeWb4.js";import{w as Wa,s as Ea,c as Na,a as _a,d as Ga,e as Oa,g as $a,m as Ha,i as Xa}from"./floats-CT-3C6zm.js";import"./engine-DFsdP8Y5.js";import{g as et,aB as Un,V as Le,I as Za,a3 as dn,s as fn,b as qn,a as rt,F as Bn,z as Kn,d as Ya,r as Qn,u as va,o as bt,G as Ka,aP as Rn,e as Qa,aK as Ja,aL as eo,a4 as to,a5 as no,ax as ao,ay as oo,a7 as ro,aF as Vt,P as io,m as so,t as Je,a8 as pn,Y as Cn,ab as sn,_ as Sn,$ as jn,c as Wn,au as lo,L as ln,a2 as co,ar as fo,aa as po,aw as tn,aA as ho}from"./geometry-CZJYVQ7R.js";import{ah as uo,V as it,_ as vo,S as mo}from"./pool-ZTXhR53_.js";import{c as go}from"./flux-C1SkkMku.js";import"./site-shared-DwFQKxTe.js";import"./cloth-streams-fkESUnsf.js";import"./iris-DgaEgb03.js";import"./teaching-Cpmkl0eW.js";import"./load-B2_HSQfE.js";import"./batch-FMbbXnBS.js";import"./lobby-kit-B05dLGNK.js";import"./textiles-C-hr_vtY.js";function xo(e,a,n){const t=a?[[-.045,.012,-1,0],[-.042,.018,-.57,.82],[-.019,.044,-.9,-.44],[-.05,.061,-.4,-.93],[-.058,.078,-.84,.57],[-.049,.083,-.12,.99]]:[[-.029,.007,-.96,-.27],[-.034,.021,-.85,.51],[-.042,.035,-.9,-.29],[-.048,.047,-.96,.28],[-.046,.052,-.36,.935]],f=a?[0,3,4,5]:[0,4],c=n?t.map((r,g)=>g):f,l=c.map(r=>t[r]),i=[...l,...l.slice().reverse().map(([r,g,k,P])=>[-r,g,-k,P])],o=a?e?8:11:e?5:7,d=n?a?3:4:1,p=o*d,u=Ea(p,i,a?.083:.052),m=new Un;m.setIndex(u.index);for(const[r,g]of Object.entries(u.attributes))m.setAttribute(r,g);const v=t.map(([r])=>-r);for(let r=t.length-2;r>=0;r--)v[r]=v[r+1]+Math.hypot(t[r][0]-t[r+1][0],t[r][1]-t[r+1][1]);for(let r=0;r<c.length;r++)for(let g=0;g<=p;g++)m.attributes.uv.setX(r*(p+1)+g,-v[c[r]]),m.attributes.uv.setX((i.length-1-r)*(p+1)+g,v[c[r]]);const{position:z,normal:w}=u.attributes,s=z.clone(),x=w.clone();if(n){const r=new Le,g=new Le,k=new Le,P=new Le,j=(S,q,b,y)=>y.fromBufferAttribute(S,q*(p+1)+b);for(let S=0;S<i.length;S++){const q=S>=c.length,b=q?i.length-1-S:S,y=f.findIndex(H=>H>=b),F=f[Math.max(0,y-1)],D=f[y],W=q?i.length-1-F:F,L=q?i.length-1-D:D,E=D===F?0:(t[b][1]-t[F][1])/(t[D][1]-t[F][1]);for(let H=0;H<p;H++){const B=H-H%d,I=B+d,V=(H-B)/d,K=S*(p+1)+H;for(const[te,J]of[[z,s],[w,x]])j(te,W,B,r).lerp(j(te,W,I,g),V),j(te,L,B,k).lerp(j(te,L,I,P),V),r.lerp(k,E),J.setXYZ(K,r.x,r.y,r.z),H||J.setXYZ(K+p,r.x,r.y,r.z)}}}return m.setAttribute("chord",s),m.setAttribute("slope",x),m}function yo(e,a){const n=new Un;n.setIndex(e.index);for(const[t,f]of Object.entries(e.attributes))n.setAttribute(t,f);for(const t of["seat","fit","paint"]){const f=t==="paint"?new Uint8Array(a*4):new Float32Array(a*4);n.setAttribute(t,new Za(f,4,t==="paint").setUsage(dn))}return n.instanceCount=0,n.boundingSphere=new fn,n.boundingBox=new qn,n}function wo(e,a){const n=[],t=[],f=new Le,c=[!1,!0].map(o=>[!1,!0].map(d=>xo(e,o,d))),l=e?2.45:3.85;for(let o=0;o<6;o++){const d=Wa(e,o);for(const p of[!1,!0]){const h=d.filter(w=>w.loose===p),[u,m]=c[Number(p)].map((w,s)=>{const x=new et(yo(w,h.length),a);return x.name="La Renverse · "+o+(p?" · bouées":" · flotteurs")+(s?" · proche":""),x.matrixAutoUpdate=!1,x.visible=!1,n.push(x),x}),v=d.length/7,z=Array.from(new Set(h.map(w=>Math.floor(w.slot/v))));t.push({face:o,placements:h,far:u,near:m,rows:z})}}function i(o,d,p){const{data:h,width:u}=d.image,m=u/2;for(const{face:v,placements:z,far:w,near:s,rows:x}of t){const r=w.geometry,g=s.geometry;if(r.boundingBox.makeEmpty(),g.boundingBox.makeEmpty(),r.instanceCount===z.length){for(const b of x)r.boundingBox.union(p[b]);if(r.boundingBox.distanceToPoint(o)>=l){r.boundingBox.getBoundingSphere(r.boundingSphere);continue}r.boundingBox.makeEmpty()}At(v,o.x,o.y,o.z,f),r.instanceCount=g.instanceCount=0;let k=-1,P=-1,j=!1,S=!1,q=!1;for(const b of z){const{slot:y,shift:F,axial:D,radius:W,width:L,color:E,rough:H,loose:B}=b,I=y*8,V=h[I]-f.x,K=h[I+1]-f.y,te=h[I+2]-f.z,J=V*V+K*K+te*te,he=J<l*l,N=he?g:r,O=N.instanceCount++,ae=Math.floor(y/m);(he?P!==ae:k!==ae)&&(N.boundingBox.union(p[ae]),he?P=ae:k=ae);const{seat:ue,fit:Fe,paint:R}=N.attributes,T=he?Math.min(1,2*(1-Math.sqrt(J)/l)):0;ue.array[4*O]!==y+1?(ue.setXYZW(O,y+1,F,D,W),R.setXYZW(O,(E>>16&255)/255,(E>>8&255)/255,(E&255)/255,H),he?S=!0:j=!0,Fe.setXYZW(O,L,T*T*(3-2*T),B?91:93,0)):he&&Fe.getY(O)!==Math.fround(T*T*(3-2*T))&&(Fe.setY(O,T*T*(3-2*T)),q=!0)}for(const b of[s,w]){const{seat:y,paint:F,fit:D}=b.geometry.attributes;(b===s?S:j)?y.needsUpdate=F.needsUpdate=D.needsUpdate=!0:b===s&&q&&(D.needsUpdate=!0),b.visible=b.geometry.instanceCount>0,b.visible&&b.geometry.boundingBox.getBoundingSphere(b.geometry.boundingSphere)}}}return{meshes:n,update:i}}function bo(e){return Kn.smoothstep(e,.035,.195)*(1-Kn.smoothstep(e,.82,.97))}function zo(e,a){const n=new qn(new Le(-12.6,-2.61,-8.1),new Le(12.6,.18,8.1)).applyMatrix4(rn(a)),t=new qn;let f=-1;return c=>{if(!c.intersectsSphere(e.boundingSphere))return!1;if(c.intersectsBox(n))return!0;const l=e.attributes.position;if(l.version!==f){const{array:i,updateRanges:o}=l,d=o[0]?.count??i.length;t.setFromArray(d===i.length?i:i.subarray(0,d)).expandByScalar(.002),f=l.version}return c.intersectsBox(t)}}function ko(e,a){const{attributes:{position:n},index:t}=e.geometry,f=t.array.BYTES_PER_ELEMENT,c=[],l=a>0&&a<5,i=p=>{const h=t.array[3*p],u=l?18-n.getY(h):n.getZ(h);return Math.round(u*.5)+3},o=t.count/3;if(i(0)!==0||i(o-1)!==6)return null;let d=0;for(let p=1;p<=6;p++){let h=o;for(;d<h;){const u=d+h>>>1;i(u)<p?d=u+1:h=u}if(i(d)!==p)return null;c.push(d*3)}return c.push(t.count),uo(e,7,!0),e._multiDrawCounts[0]=t.count,e._multiDrawCount=1,{mesh:e,ends:c,bytes:f,face:a}}function Fo(){const e=[],a=[],n=new rt,t=new Bn;function f(l,i){if(i||e.push(l),i>=10&&i<16){const o=ko(l,i-10);o&&a.push(o)}}function c(l,i){i&&t.setFromProjectionMatrix(n.multiplyMatrices(l.projectionMatrix,l.matrixWorldInverse));for(const o of e){const d=o.geometry;o.visible=d.instanceCount!==0&&(!i||t.intersectsBox(d.boundingBox))}for(const{mesh:o,face:d,bytes:p,ends:h}of a){let u=0,m=0,v=-1;for(let z=0;z<7;z++){const w=h[z];(!i||t.intersectsBox(i[d*7+z]))&&(m===v?o._multiDrawCounts[u-1]+=w-m:(o._multiDrawStarts[u]=m*p,o._multiDrawCounts[u++]=w-m),v=w),m=w}o._multiDrawCount=u,o.visible=u>0}}return{add:f,select:c}}const{abs:vn,cos:vt,floor:Pn,max:St,min:jt,PI:nn,sin:Ce,sqrt:gt}=Math,Et=2*nn,Xt=e=>e-Pn(e);function ct(e){return e=jt(1,St(0,e)),e*e*(3-2*e)}function mn(e,a,n,t,f){const c=1/gt(n*n+t*t+f*f||1);e[a]=n*c,e[a+1]=t*c,e[a+2]=f*c}function Lo(e){const a=[],n=new Float64Array(300);let t=0,f=0;function c(o,d,p,h){const u=w=>Et*w/h+(o===1?.16:.41)*Ce(2*Et*w/h),m=Float64Array.from({length:h},(w,s)=>vt(u(s))),v=Float64Array.from({length:h},(w,s)=>Ce(u(s))),z=v.map(w=>.72+1.8*w**4);for(let w=0;w<d;w++){const s=7.38*o+3.81*w,x=Xt(27.93*Ce(7.07*s+1.6)),r=o===2,g=o===1,k=r||w%3!==0,P=r?.157+.031*vt(s):g?.045+.071*x:.121+.096*x,j=r?.064+.872*Xt(w*.381966+.13):.15+.5*(w%2)+.072*Ce(s*4.73),S=(g?.073:r?.39:.55)*(1.05+.61*vt(s*1.22)),q=(g?.031:r?.096:.126)*(.9+.32*Ce(s*.83)),b=(g?.74:r?1.94:1.12)*(1+.43*vt(s*2.35));a.push({steps:p,sides:h,c:m,s:v,edgeWeight:z,seed:s,random:x,fan:r,fine:g,free:k,length:P,phi:j,breadth:S,radius:q,reach:b,offset:t,phase:Xt(w*.618034+o*.27+.053*x)}),t+=h*(p-1)+2,f+=6*h*(p-1)}}c(0,e?6:12,e?14:24,e?12:16),c(1,e?16:39,e?10:15,8),c(2,e?6:13,e?12:18,e?12:16);function l(o,d,p){for(const{offset:h,sides:u,steps:m}of a){const v=p+h,z=v+1+(m-1)*u;for(let w=0;w<m;w++)for(let s=0;s<u;s++){const x=v+1+(w-1)*u+s,r=s===u-1?x-u+1:x+1;w&&(o[d++]=x,o[d++]=w===m-1?z:x+u,o[d++]=r),w!==m-1&&(o[d++]=w?r:v,o[d++]=x+u,o[d++]=r+u)}}return d}function i(o,d){const{time:p,reach:h,turn:u,force:m,current:v,travel:z,impact:w}=d,{e:s,l:x}=d.path,r=ct((h-.115)/.41),g=(1-d.open)*ct((h-.3)/.52),k=u-1+.47*m,P=-u-.47*m,j=k*s[0]+P*x[0],S=k*s[1]+P*x[1],q=k*s[2]+P*x[2],{p:b,n:y,uv:F,foam:D,m:W,rows:L,start:E,frames:H}=o,B=W+1,I=(L+E+1)*B;for(const V of a){const{offset:K,steps:te,sides:J,c:he,s:N,edgeWeight:O,free:ae,seed:ue,phase:Fe,random:R,fine:T,fan:A,length:Z,phi:oe}=V,G=Xt(Fe+z*(1.07+R*.095)),de=.5+.5*Ce(6.14*p+ue+1.38*Ce(2.16*p-ue)),ne=r*(A?jt(1,.21+.54*g+w)*(.57+.43*de):ct(G*9)*ct((1-G)*8)),fe=A?.94-Z-.064*de:.046+(.91-Z)*G,se=oe+.021*Ce(9*G+ue)+.014*m,me=.017*jt(1,h*Z/.072),le=St(3.5,vn(v)*39),Q=jt(.54,h*Z*34/le),X=ne*4.905*Q*Q,pe=A?g*h*(1.23+4.56*R)*ct((1-h)/.086):0,be=ne*V.reach*(.78+.23*de+.34*vn(m)),re=(.34+.19*vt(ue+p))*Ce(2.12*ue);for(let C=0,M=0;C<=te;C++,M+=12){const _=C/te,Y=se+me*Ce(ue+_*4.63+3*G),ee=(fe+Z*_)*L,ie=Pn(ee),ce=ee-ie,ze=Y*W,ye=Pn(ze),je=ze-ye,Ae=3*((E+ie)*B+ye),nt=Ae+3,Ve=Ae+3*B,Ee=Ve+3,Ie=St(0,1-ce-je),Pe=St(0,ce+je-1),Ue=je-Pe,Be=ce-Pe,ge=H[ie],Re=H[ie+1],Ze=vt(Et*Y),st=Ce(Et*Y),Ye=ge.rx+(Re.rx-ge.rx)*ce,_e=ge.ry+(Re.ry-ge.ry)*ce,Ge=ge.rz+(Re.rz-ge.rz)*ce,Oe=ge.ux+(Re.ux-ge.ux)*ce,$e=ge.uy+(Re.uy-ge.uy)*ce,Qe=ge.uz+(Re.uz-ge.uz)*ce,De=ge.tx+(Re.tx-ge.tx)*ce,Ke=ge.ty+(Re.ty-ge.ty)*ce,ht=ge.tz+(Re.tz-ge.tz)*ce,zt=Ze*Ye+st*Oe,kt=Ze*_e+st*$e,Ft=Ze*Ge+st*Qe,Ut=Ce((ae?.67:1)*nn*_),ut=10.2*_+ue-11*G,at=be*Ut*(.95+.105*Ce(ut))-.105,lt=Ie*b[Ae]+Ue*b[nt]+Be*b[Ve]+Pe*b[Ee],Bt=Ie*b[Ae+1]+Ue*b[nt+1]+Be*b[Ve+1]+Pe*b[Ee+1],Lt=Ie*b[Ae+2]+Ue*b[nt+2]+Be*b[Ve+2]+Pe*b[Ee+2],Wt=De*(lt-ge.x-(Re.x-ge.x)*ce)+Ke*(Bt-ge.y-(Re.y-ge.y)*ce)+ht*(Lt-ge.z-(Re.z-ge.z)*ce),Ht=X*_*_*(ae?1:1-_),un=pe*_*_-Ht*(j*De+S*Ke+q*ht)-(ae?ct(_*2.5)*jt(0,Wt):0);n[M]=lt+at*zt+Ht*j+un*De,n[M+1]=Bt+at*kt+Ht*S+un*Ke,n[M+2]=Lt+at*Ft+Ht*q+un*ht,n[M+3]=zt,n[M+4]=kt,n[M+5]=Ft,n[M+6]=Ze*Oe-st*Ye,n[M+7]=Ze*$e-st*_e,n[M+8]=Ze*Qe-st*Ge,n[M+9]=ge.t+(Re.t-ge.t)*ce,n[M+10]=Y,n[M+11]=1/(Et*St(1,ge.width))}let $=I+K;for(let C=0,M=0;C<=te;C++,M+=12){const _=C/te,Y=10.2*_+ue-11*G,ee=.72+.48*Ce(nn*_)+.19*vt(Y)+.53*_*Number(A),ie=13*(_-.74-.058*Ce(Y)),ze=gt(ct(_/.16))*(ae?gt(1-_)*(1-.93*de/(1+ie*ie)):gt(ct((1-_)/.16))*(1-.29*Ce(nn*_))),ye=(.0024+V.breadth*ne*ee)*ze,je=(.0012+V.radius*ne/ee)*ze,Ae=re+.16*Ce(Y+ue),nt=(T?.07:.31)*Ce(Y*.46+ue);let Ve=n[M+3],Ee=n[M+4],Ie=n[M+5],Pe=n[M+6],Ue=n[M+7],Be=n[M+8],ge=n[M],Re=n[M+1],Ze=n[M+2];if(C&&C<te&&(ge+=.21*(n[M-12]+n[M+12]-2*ge),Re+=.21*(n[M-11]+n[M+13]-2*Re),Ze+=.21*(n[M-10]+n[M+14]-2*Ze)),T){const Ye=C?M-12:M,_e=C<te?M+12:M,Ge=n[_e]-n[Ye],Oe=n[_e+1]-n[Ye+1],$e=n[_e+2]-n[Ye+2],Qe=.46/gt(Ge*Ge+Oe*Oe+$e*$e||1),De=Ue*Ie-Be*Ee,Ke=Be*Ve-Pe*Ie,ht=Pe*Ee-Ue*Ve,zt=De+Qe*Ge,kt=Ke+Qe*Oe,Ft=ht+Qe*$e,Ut=1/gt(zt*zt+kt*kt+Ft*Ft),ut=De+zt*Ut,at=Ke+kt*Ut,lt=ht+Ft*Ut,Bt=1/(ut*De+at*Ke+lt*ht),Lt=(Ve*ut+Ee*at+Ie*lt)*Bt,Wt=(Pe*ut+Ue*at+Be*lt)*Bt;Ve-=Lt*ut,Ee-=Lt*at,Ie-=Lt*lt,Pe-=Wt*ut,Ue-=Wt*at,Be-=Wt*lt}const st=C===0||C===te?1:J;for(let Ye=0;Ye<st;Ye++,$++){const _e=3*$,Ge=N[Ye],Oe=he[Ye],$e=ye*Ge,Qe=je*Oe+$e*(Ae+nt*Ge);if(b[_e]=ge+Ve*Qe+Pe*$e,b[_e+1]=Re+Ee*Qe+Ue*$e,b[_e+2]=Ze+Ie*Qe+Be*$e,ye){const De=je/ye*Ge-(Ae+2*nt*Ge)*Oe;mn(y,_e,Oe*Ve+De*Pe,Oe*Ee+De*Ue,Oe*Ie+De*Be)}else{const De=C?M-12:M+12,Ke=C?M-24:M+24;mn(y,_e,.79*ge-.58*n[De]-.21*n[Ke],.79*Re-.58*n[De+1]-.21*n[Ke+1],.79*Ze-.58*n[De+2]-.21*n[Ke+2])}F[2*$]=n[M+9],F[2*$+1]=n[M+10]+$e*n[M+11],D[2*$]=jt(1,.36+.22*vn(Ge)+.32*_+(A?.12:0)),D[2*$+1]=-St(.001,je)}}const ve=I+K,xe=ve+1+(te-1)*J;for(let C=1,M=ve+1;C<te;C++)for(let _=0;_<J;_++,M++){const Y=3*M,ee=3*(C===1?ve:M-J),ie=3*(C===te-1?xe:M+J),ce=3*(_?M-1:M+J-1),ze=3*(_===J-1?M-J+1:M+1),ye=b[ie]-b[ee],je=b[ie+1]-b[ee+1],Ae=b[ie+2]-b[ee+2],nt=b[ze]-b[ce],Ve=b[ze+1]-b[ce+1],Ee=b[ze+2]-b[ce+2],Ie=je*Ee-Ae*Ve,Pe=Ae*nt-ye*Ee,Ue=ye*Ve-je*nt,Be=O[_]*gt(Ie*Ie+Pe*Pe+Ue*Ue||1);mn(y,Y,Ie+Be*y[Y],Pe+Be*y[Y+1],Ue+Be*y[Y+2])}}}return{vertices:t,indices:f,index:l,update:i}}const{abs:Xe,cos:ma,exp:gn,floor:Ne,max:ke,min:we,PI:En,round:xt,sin:We,sqrt:It}=Math,tt=e=>we(1,ke(0,e));function qe(e){return e=tt(e),e*e*(3-2*e)}function ga(e,a,n){const t=new Ya;t.boundingSphere=n;function f(d,p){const h=new Qn(new Float32Array(e*p),p).setUsage(dn);return t.setAttribute(d,h),h.array}const c=f("position",3),l=f("normal",3),i=f("uv",2),o=f("churn",2);return t.setIndex(new Qn(new Uint16Array(a),1)),{g:t,p:c,n:l,uv:i,foam:o,xyzRange:{},uvRange:{},foamRange:{}}}function Jn({g:e,xyzRange:a,foamRange:n,uvRange:t},f,c,l,i){const{position:o,normal:d,churn:p,uv:h}=e.attributes;a.start=3*f,a.count=3*(c-f),o.updateRanges[0]=d.updateRanges[0]=a,o.needsUpdate=!0,d.needsUpdate=!0,i&&(n.start=2*f,n.count=2*(c-f),p.updateRanges[0]=n,p.needsUpdate=!0),l<c&&(t.start=2*l,t.count=2*(c-l),h.updateRanges[0]=t,h.needsUpdate=!0)}function hn(e,a,n,t,f){const c=1/It(n*n+t*t+f*f||1);e[a]=n*c,e[a+1]=t*c,e[a+2]=f*c}function Nn(e,a,n,t,f,c,l){const i=e[f]-e[t],o=e[f+1]-e[t+1],d=e[f+2]-e[t+2],p=e[l]-e[c],h=e[l+1]-e[c+1],u=e[l+2]-e[c+2];hn(a,n,o*u-d*h,d*p-i*u,i*h-o*p)}function _t(e,a,n,t,f,c){return e[a]=n,e[a+1]=t,e[a+2]=f,e[a+3]=f,e[a+4]=t,e[a+5]=c,a+6}function _n({nx:e,nz:a,h:n,ix:t,iz:f},c,l){const i=we(e-1,ke(0,(c+12.5)*t)),o=we(a-1,ke(0,(l+8)*f)),d=we(e-2,Ne(i)),p=we(a-2,Ne(o)),h=p*e+d,u=n[h]+(n[h+1]-n[h])*(i-d),m=n[h+e]+(n[h+e+1]-n[h+e])*(i-d);return u+(m-u)*(o-p)}function Mo(e,a,n,t){const f=e*a,c=1/60,l={};let i=new Float32Array(f),o=i.slice(),d=0,p=-1,h=!1,u=-1,m=0,v=0,z=0;function w(s,x,r,g){const k=u<0||x<u||x-u>.3||r>.3;k&&(d&&(i.fill(0),o.fill(0)),d=0,h=!1,p=x);let P=0;if(g&&s.face===g.face){const{x:B,y:I,z:V}=At(s.face,g.x,g.y,g.z,l);if(Xe(B)<12.56&&Xe(V)<8.06){const K=I-_n(s,B,V);P=qe((.63-K)/.32)*qe((K+1.05)/.84)*qe((s.level-Ln)/.45)}}if(P&&(d=6),!d)return u=p=x,!1;k&&(h=!0,m=l.x,v=l.z,z=l.y);const j=ke(.15,we(1,s.level-Ln)),S=(n*c)**2*6.25*j,q=(t*c)**2*6.25*j,b=ke(1e-4,x-u),y=h?l.x-m:0,F=h?l.z-v:0,D=It(y*y+F*F),W=y/ke(D,1e-4),L=F/ke(D,1e-4),E=we(1,(g?.speed??D/b)*.58),H=h?we(1,Xe(l.y-z)/b*.38):1;for(;x-p>=c-1e-8;){d=ke(0,d-c),p+=c;for(let I=0,V=0;I<a;I++){const K=I?e:0,te=I<a-1?e:0;for(let J=0;J<e;J++,V++){const he=i[V],N=i[J?V-1:V]+i[J<e-1?V+1:V]-2*he,O=i[V-K]+i[V+te]-2*he;o[V]=he+.978*(he-o[V])+S*N+q*O}}if(P){const I=tt((x-p)/b),V=(l.x+12.5-I*y)*n,K=(l.z+8-I*F)*t,te=We(p*4.45),J=.24*ma(p*8.9),he=.43*te,N=P*E*(.45+.55*te*te),O=P*(h?.0017*H:.018);for(let ae=ke(0,Ne(K)-6);ae<=we(a-1,K+6);ae++)for(let ue=ke(0,Ne(V)-6);ue<=we(e-1,V+6);ue++){const Fe=(ue-V)/n,R=(ae-K)/t,T=ae*e+ue,A=Fe-W*J+L*he,Z=R-L*J-W*he,oe=Fe-W*.32,G=R-L*.32,de=n*t/16*(N*(.0013*gn(-10*(A*A+Z*Z))+72e-5*gn(-5*(oe*oe+G*G)))-O*gn(-6.5*(Fe*Fe+R*R)));o[T]+=4*de,o[ue?T-1:T]-=de,o[ue<e-1?T+1:T]-=de,o[ae?T-e:T]-=de,o[ae<a-1?T+e:T]-=de}}h=!!P;const B=i;i=o,o=B}if(P&&(m=l.x,v=l.z,z=l.y),u=x,!d)return i.fill(0),o.fill(0),!1;for(let B=0;B<f;B++)s.h[B]+=i[B],s.foam[2*B+1]=tt(10*Xe(i[B])+55*Xe(i[B]-o[B]));return!0}return w}function qo(e,a,n,t,f){const c=a*n,l=(a-1)/25,i=(n-1)/16,o=a>80?5:3,d=2*(a+n-4)*o,p=c+d,h=ga(p+t*f,6*((a-1)*(n-1)+t*f+d),new fn(yt(e,0,-.7,0,new Le),17)),{g:u,uv:m}=h;u.index.setUsage(dn);for(let x=0,r=0;x<n;x++)for(let g=0;g<a;g++,r++)m[2*r]=g/l-12.5,m[2*r+1]=x/i-8;const v=[];let z=c;function w(x,r,g,k,P,j){v.push({first:x,along:r,out:g,length:k,dx:P,dz:j,offset:z});for(let S=1;S<=o;S++)for(let q=0;q<k;q++,z++){const b=x+q*r,y=b+g,F=S/(o+1);m[2*z]=m[2*b]+(m[2*y]-m[2*b])*F,m[2*z+1]=m[2*b+1]+(m[2*y+1]-m[2*b+1])*F}}w((n-2)*a+1,1,a,a-2,0,1),w(2*a-2,-1,-a,a-2,0,-1),w((n-1)*a-2,-a,1,n-2,1,0),w(a+1,a,-1,n-2,-1,0);const s={...h,nx:a,nz:n,ix:l,iz:i,count:p,grid:c,edges:v,steps:o,spill:!1,face:e,h:new Float32Array(c),M:rn(e).elements,level:0,wake:Mo(a,n,l,i),awake:!1,aerated:!1,join:null,layers:f,m:t};return cn(s,null),s}function cn(e,a){const{g:n,nx:t,nz:f,count:c,m:l,layers:i,steps:o,spill:d}=e,p=n.index.array;let h=0;const u=d?1:0;for(let m=u;m<f-1-u;m++)for(let v=u;v<t-1-u;v++){if(a&&v>=a.left&&v<a.right&&m>=a.top&&m<a.bottom)continue;const z=m*t+v;h=_t(p,h,z,z+t,z+1,z+t+1)}if(d)for(const{first:m,along:v,out:z,offset:w,length:s}of e.edges)for(let x=0;x<=o;x++)for(let r=0;r<s;r++){const g=m+r*v,k=x?w+(x-1)*s+r:g,P=x===o?g+z:w+x*s+r;r<s-1&&(h=_t(p,h,k,P,k+(x?1:v),P+(x===o?v:1))),r||(p[h++]=k,p[h++]=g+z-v,p[h++]=P),r===s-1&&(p[h++]=k,p[h++]=P,p[h++]=g+z+v)}if(a)for(let m=0;m<i;m++)for(let v=0;v<l;v++){const z=(v+1)%l,w=c+m*l+v,s=c+m*l+z,x=m?w-l:a.outer[v],r=m?s-l:a.outer[z];h=a.source?_t(p,h,x,w,r,s):_t(p,h,x,r,w,s)}n.setDrawRange(0,h),n.index.needsUpdate=!0,e.join=a}function Ro(e,a){const{p:n,n:t,uv:f,h:c,foam:l,M:i,steps:o,edges:d}=e,p=a.time*4.2;for(const{first:h,along:u,out:m,offset:v,length:z,dx:w,dz:s}of d){const x=w?e.ix:e.iz,r=s?1/e.ix:1/e.iz;for(let g=0;g<z;g++){const k=h+g*u,P=k+m,j=qe(we(g,z-1-g)*r*.96),S=c[P]+(c[k]-c[P])*(.25*x),q=c[k]+(c[k-m]-c[k])*(.5*x-1),b=x<3?c[k]+(c[k-m]-c[k])*(.75*x-1):c[k-2*m],y=ke(S,.36*S+.64*q,.34*S+.66*b),F=ke(0,y)*j,D=qe(F/.125),W=(g+1)*r,L=We(4.96*W-p+w+3*s)+.45*We(10.6*W-.71*p),E=we(1.52,ke(0,F-.13)*(1.76+.23*L)),H=we(.8,F)*D*(.49+.078*L),B=c[P]+(-.001-c[P])*D;for(let I=1;I<=o+1;I++){const V=I/(o+1),K=1-V,te=I>o?P:v+(I-1)*z+g,J=E*V*V,he=f[2*te]+w*J,N=f[2*te+1]+s*J;let O=c[k]*K+B*V+16*H*V*V*K*K;const ae=3*te;if(E>0&&I<=o){const ue=J-K*(Xe(w)/e.ix+Xe(s)/e.iz);O+=qe(1+ue/.11)*ke(0,.024*K-O)}n[ae]=i[0]*he+i[4]*O+i[8]*N+i[12],n[ae+1]=i[1]*he+i[5]*O+i[9]*N+i[13],n[ae+2]=i[2]*he+i[6]*O+i[10]*N+i[14],l[2*te]=tt(l[2*k]*K+l[2*P]*V+D*(.36+.12*L+1.43*V*K)),l[2*te+1]=l[2*k+1]*K+l[2*P+1]*V}}for(let g=1;g<=o+1;g++)for(let k=0;k<z;k++){const P=h+k*u,j=P+m,S=g>o?j:v+(g-1)*z+k,q=g>o?u:1;if(Nn(n,t,3*S,3*(g===1?P:v+(g-2)*z+k),3*(g>=o?j:S+z),3*(k?S-q:S),3*(k<z-1?S+q:S)),g===1){const b=3*P,y=3*S;hn(t,b,t[b]+t[y]+.24*i[4],t[b+1]+t[y+1]+.24*i[5],t[b+2]+t[y+2]+.24*i[6])}}}}function Co(e,a){const n=a.phase*30-21.25;if(n<=0||n>=4.8)return;const{foam:t,nx:f,nz:c,ix:l,iz:i,uv:o,face:d}=e,p=a.path.drift[d],h=a.targetX,u=a.targetZ,m=.37*n,v=1/(3.67+.52*n),z=1/(2.13+.48*n),w=qe(n/.31)*qe((4.8-n)/3.98),s=ke(0,Ne(u*i)),x=we(c,(u+16)*i),r=ke(0,Ne((h+12.5-8)*l)),g=we(f,(h+12.5+8)*l);for(let k=s;k<x;k++)for(let P=r;P<g;P++){const j=2*(k*f+P),S=o[j]-h,q=o[j+1]-u,b=(S*p.x+q*p.z-m)*v,y=(q*p.x-S*p.z)*z;if(b*b+y*y>=2.35)continue;const F=We(5.1*y+2.35*b-3.4*n+.92*We(6.4*b+2*n)),D=We(7.21*b+5.24*y+1.7*n+.8*F),W=b*b+y*y+.19*F+.12*D,L=w*qe((1.84-W)*.78)*(.83+.26*F+.15*D);t[j]=tt(t[j]+L)}}function So(e,a,n,t){const{face:f,nx:c,nz:l,ix:i,iz:o,h:d,p,n:h,uv:u,foam:m,M:v}=e;e.level=a.levels[f],ja(a,f,c,l,d);const z=e.wake(e,a.time,n,t);!z&&e.awake&&m.fill(0),e.awake=z;for(let w=0,s=0;w<l;w++)for(let x=0;x<c;x++,s++)(x===0||w===0||x===c-1||w===l-1)&&(d[s]=we(-.006,d[s]+.009)),d[s]=ke(Ln+.003,d[s]);for(let w=0,s=0;w<l;w++){const x=w?c:0,r=w<l-1?c:0,g=x&&r?.5*o:o;for(let k=0;k<c;k++,s++){const P=u[2*s],j=u[2*s+1],S=d[s],q=3*s;p[q]=v[0]*P+v[4]*S+v[8]*j+v[12],p[q+1]=v[1]*P+v[5]*S+v[9]*j+v[13],p[q+2]=v[2]*P+v[6]*S+v[10]*j+v[14];const b=d[k?s-1:s],y=d[k<c-1?s+1:s],F=d[s-x],D=d[s+r],W=(b-y)*(k&&k<c-1?.5*i:i),L=(F-D)*g;hn(h,q,v[0]*W+v[4]+v[8]*L,v[1]*W+v[5]+v[9]*L,v[2]*W+v[6]+v[10]*L);const E=ke(0,4*S-b-y-F-D)*i;m[2*s]=tt(.52*m[2*s+1]+ke(0,1.2*E+.26*(S-e.level)-.13))}}f===a.to&&Co(e,a)}function ea(e,a){return{source:e,outer:new Uint16Array(a),shift:new Float64Array(a),cycle:-1}}function ta(e,a,n,t,f,c,l){const{p:i,n:o,foam:d,uv:p,nx:h,nz:u,layers:m,count:v,m:z,face:w,M:s,ix:x,iz:r}=e,{outer:g,source:k,shift:P}=a;if(e.join!==a||a.cycle!==n.cycle){const y=z===160?23:14,F=z/4-y,D=xt(t.rx*s[0]+t.ry*s[1]+t.rz*s[2]),W=xt(t.rx*s[8]+t.ry*s[9]+t.rz*s[10]),L=xt(t.ux*s[0]+t.uy*s[1]+t.uz*s[2]),E=xt(t.ux*s[8]+t.uy*s[9]+t.uz*s[10]),H=D+h*W,B=L+h*E,I=Xe(D)*y+Xe(L)*F,V=Xe(W)*y+Xe(E)*F,K=k?n.sourceX:n.targetX,te=k?n.sourceZ:n.targetZ,J=we(h-I-2,ke(I+1,xt((K+12.5)*x))),he=we(u-V-2,ke(V+1,xt((te+8)*r)));a.cycle=n.cycle,a.left=J-I,a.right=J+I,a.top=he-V,a.bottom=he+V;let N=he*h+J+H*y;for(let O=0;O<z;O++)g[O]=N,N+=O<F?B:O<F+2*y?-H:O<3*F+2*y?-B:O<3*F+4*y?H:B;cn(e,a)}const j=we(.21,.13*t.height)*qe(n.reach/.05),S=k?.27*n.strength:n.impact*qe(n.open/.32),q=k?-1.8:3.2;let b=0;for(let y=0;y<z;y++){Jt(t,c[y],l[y],f);const{x:F,y:D,z:W}=At(w,f.x,f.y,f.z,f),L=g[y],E=p[2*L]-F,H=p[2*L+1]-W,B=2*En*y/z,I=We(3*B+q*n.time),V=We(8*B-1.27*q*n.time+.74*I),K=S*we(1,t.height)*(.34+.25*I+.16*V),te=we(1,(k?.25:.57*n.impact)*we(1,t.height)+.81*K);for(let J=1,he=v+y;J<=m;J++,he+=z){const N=J/m,O=1-N,ae=F+E*O,ue=W+H*O,Fe=_n(e,ae,ue)+N*N*(j*N*N+K*(1.42-.42*N));J===m&&(P[y]=Fe-D,b+=Fe-D);const R=3*he;i[R]=s[0]*ae+s[4]*Fe+s[8]*ue+s[12],i[R+1]=s[1]*ae+s[5]*Fe+s[9]*ue+s[13],i[R+2]=s[2]*ae+s[6]*Fe+s[10]*ue+s[14],p[2*he]=ae,p[2*he+1]=ue,d[2*he]=tt(d[2*L]*O+te*N*N+K*1.63*N*O),d[2*he+1]=d[2*L+1]*O}}a.average=b/z;for(let y=0,F=v;y<m;y++)for(let D=0;D<z;D++,F++){const W=3*(y?F-z:g[D]),L=3*(y===m-1?F:F+z);Nn(i,o,3*F,k?W:L,k?L:W,3*(D?F-1:F+z-1),3*(D<z-1?F+1:F-z+1))}}function na(e,a,n){const{m:t,count:f,layers:c,n:l}=e,i=a.n,o=3*(f+(c-1)*t),d=3*(n+a.start)*(t+1);for(let p=0;p<3*t;p+=3)hn(l,o+p,l[o+p]+i[d+p],l[o+p+1]+i[d+p+1],l[o+p+2]+i[d+p+2]),i[d+p]=l[o+p],i[d+p+1]=l[o+p+1],i[d+p+2]=l[o+p+2];i[d+3*t]=i[d],i[d+3*t+1]=i[d+1],i[d+3*t+2]=i[d+2]}const Mt=Float32Array.from({length:4096},(e,a)=>{const n=We(3.981+a*7.135)*7153.9;return 2*(n-Ne(n))-1});function Nt(e,a,n){const t=Ne(e),f=Ne(a),c=t&63,l=t+1&63,i=(f&n)*64,o=(f+1&n)*64,d=e-t,p=a-f,h=d*d*(3-2*d),u=Mt[c+i]+h*(Mt[l+i]-Mt[c+i]);return u+p*p*(3-2*p)*(Mt[c+o]+h*(Mt[l+o]-Mt[c+o])-u)}function jo(e,a,n){const t=new Float32Array(1024*(e+1)*2),f=new Uint8Array(1024),c=new Float32Array(e),l=new Float32Array(e),i=new Float64Array(e),o=new Float64Array(e);let d=0;for(let h=0;h<e;h++)c[h]=.68+.215*qe((.918*a[h]-.396*n[h]-.69)/.25),d+=1-c[h];function p(h){const u=h*(e+1)*2;if(f[h])return u;const m=h*.25;for(let v=0,z=u;v<e;v++,z+=2){const w=v/e,s=Nt(.25*m,4*w,3),x=Nt(.5*m+.43*s,8*w+.47*s,7),r=Nt(.75*m+.36*x,16*w+.82*s+.56*x,15),g=Nt(1.5*m+.29*r,32*w+1.2*x+.4*r,31),k=Nt(1.25*m+.59*r,64*w+1.4*x+r,63),P=.62*a[v]+.785*n[v],j=ke(.02,.28+.83*P*P+.4*s+.34*x+.21*r+.135*g+.071*k);t[z]=.04+j*j,t[z+1]=.56*ke(0,.9*r+.48*g+.38*x-.48)+.15*g+.11*k+.13*x}return t[u+2*e]=t[u],t[u+2*e+1]=t[u+1],f[h]=1,u}return{data:t,row:p,x:i,y:o,reserve:c,mass:l,budget:d}}function Po(e,a,n,t,f,c,l){const{m:i,p:o,foam:d,uv:p,c:h,s:u,texture:m}=e,v=e.frames[n],z=e.frames[n-1],w=e.frames[we(e.rows,n+1)],{data:s,reserve:x,mass:r,budget:g,x:k,y:P}=m,{time:j,travel:S,force:q,turn:b}=a,y=v.t-S,F=148*y+.87*We(15*y+.82*j)+1.25*q*We(5.7*v.t),D=.026*We(21*y+.64*j)+.018*q+.008*We(3.7*j+9*v.t),W=Ne(F),L=Ne(D*i),E=F-W,H=D*i-L,B=m.row(W&1023),I=m.row(W+1&1023),V=(1-E)*(1-H),K=(1-E)*H,te=E*(1-H),J=E*H,he=.038+.39*c+.145*l;let N=L<0?L+i:L,O=0;for(let $=0,ve=2*t;$<i;$++,ve+=2){const xe=B+2*N,C=I+2*N;++N===i&&(N=0),p[ve]=v.t,p[ve+1]=$/i,r[$]=V*s[xe]+K*s[xe+2]+te*s[C]+J*s[C+2],O+=r[$],d[ve]=he+V*s[xe+1]+K*s[xe+3]+te*s[C+1]+J*s[C+3]}const ae=we(v.height,v.width),ue=g/O,Fe=we(1,.71+.18*b+.14*Xe(q)+.16*c),R=.31*a.open*qe((v.t-.72)/.17),T=Fe*(1-R)*qe(v.t/.071)*qe(f/.034)*we(1,ae*1.7),A=i<128?.225:.134,Z=1/((w.t-z.t)*v.speed),oe=(w.tx-z.tx)*Z,G=(w.ty-z.ty)*Z,de=(w.tz-z.tz)*Z,ne=(oe*v.rx+G*v.ry+de*v.rz)*v.width,fe=(oe*v.ux+G*v.uy+de*v.uz)*v.height;for(let $=0,ve=2*t;$<i;$++,ve+=2){const xe=r[$]+A*(r[$?$-1:i-1]+r[$<i-1?$+1:0]-2*r[$]),C=x[$]+ue*xe-1,M=ke(0,C-.87),_=C-M*M/(M+.28),Y=qe((ne*h[$]+fe*u[$]-.265)/.28),ee=It(1+T*_*(1-.61*Y));k[$]=h[$]*ee,P[$]=u[$]*ee;const ie=tt((ee-1)*2.73);d[ve]=tt(d[ve]+.48*ie),d[ve+1]=ae*(1-.76*ie)}if(Pa(v,k,P,o,t),!T)return 1;const se=3*(t+i-1);let me=o[se]-v.x,le=o[se+1]-v.y,Q=o[se+2]-v.z,X=0,pe=0,be=0;for(let $=0,ve=3*t;$<i;$++,ve+=3){const xe=o[ve]-v.x,C=o[ve+1]-v.y,M=o[ve+2]-v.z;X+=Q*C-le*M,pe+=me*M-Q*xe,be+=le*xe-me*C,me=xe,le=C,Q=M}const re=X*v.tx+pe*v.ty+be*v.tz;return It(2*En*v.width*v.height/ke(re,1e-9))}function Do({p:e,foam:a,uv:n},t,f){const c=3*t,l=3*(t+f);e[l]=e[c],e[l+1]=e[c+1],e[l+2]=e[c+2],a[2*(t+f)]=a[2*t],a[2*(t+f)+1]=a[2*t+1],n[2*(t+f)]=n[2*t],n[2*(t+f)+1]=1}function To({p:e,n:a,foam:n,g:t,m:f,start:c,rows:l,frames:i},o,d,p={}){if(!t.drawRange.count)return null;let h=0,u=l;for(;u-h>1;){const E=h+u>>1;i[E].t<o?h=E:u=E}let m=tt((o-i[h].t)/(i[u].t-i[h].t));const v=(d-Ne(d))*f,z=we(f-1,Ne(v));let w=v-z;const s=f+1,x=(h+c)*s+z;let r=x;m+w>1&&(r=x+s+1,m=1-m,w=1-w);const g=1-m-w,k=x+s,P=x+1,j=r===x?m:w,S=r===x?w:m;p.foam=g*n[2*r]+j*n[2*k]+S*n[2*P];const q=3*r,b=3*k,y=3*P;p.x=g*e[q]+j*e[b]+S*e[y],p.y=g*e[q+1]+j*e[b+1]+S*e[y+1],p.z=g*e[q+2]+j*e[b+2]+S*e[y+2];const F=g*a[q]+j*a[b]+S*a[y],D=g*a[q+1]+j*a[b+1]+S*a[y+1],W=g*a[q+2]+j*a[b+2]+S*a[y+2],L=1/It(F*F+D*D+W*W||1);return p.nx=F*L,p.ny=D*L,p.nz=W*L,p}function Ao({p:e,n:a,m:n,rows:t,frames:f,start:c},l){const i=(n+1)*3;for(let o=0;o<=t;o++){const d=(c+o)*i,p=o?i:0,h=o<t?i:0;if(o===t&&l){const u=f[o];for(let m=d;m<d+i;m+=3)a[m]=u.tx,a[m+1]=u.ty,a[m+2]=u.tz;continue}for(let u=0,m=d;u<n;u++,m+=3)Nn(e,a,m,m-p,m+h,u?m-3:m+i-6,m+3);a[d+i-3]=a[d],a[d+i-2]=a[d+1],a[d+i-1]=a[d+2]}}function Vo(e){const n=1.1904761904761905;return e>=1?0:e<.16?1-.5*n*e*e/.16:e>1-.16?.5*n*(1-e)*(1-e)/.16:n*(1-.5*.16-e)}function Io(e,a,n,t){const{m:f,rows:c,frames:l,p:i,uv:o,foam:d,start:p}=e,{reach:h,impact:u}=a,m=n.M,v=t.M,z=n.join,w=t.join;for(let s=0;s<=c;s++){const x=l[s],r=x.t,g=h-r,k=1-qe(r/.13),P=w?Vo(g/.184):0,j=s===0?n:s===c&&w?t:null,S=u*qe((r-.62)/.31)+.72*(1-qe(g/.11))*(1-a.open),q=(s+p)*(f+1);if(j)for(let b=0,y=q;b<f;b++,y++){const F=j.count+(j.layers-1)*f+b;i[3*y]=j.p[3*F],i[3*y+1]=j.p[3*F+1],i[3*y+2]=j.p[3*F+2],o[2*y]=r,o[2*y+1]=b/f,d[2*y]=j.foam[2*F],d[2*y+1]=we(x.height,x.width)}else{const b=Po(e,a,s,q,g,S,k),y=w?0:1-qe(g/we(.07,h*.65));for(let F=0,D=3*q;F<f;F++,D+=3){const W=k*(z.shift[F]*(1-y)+y*z.average),L=w?P*w.shift[F]:0;i[D]=x.x+(i[D]-x.x)*b+m[4]*W+v[4]*L,i[D+1]=x.y+(i[D+1]-x.y)*b+m[5]*W+v[5]*L,i[D+2]=x.z+(i[D+2]-x.z)*b+m[6]*W+v[6]*L}}Do(e,q,f)}Ao(e,!w),na(n,e,0),w&&na(t,e,c)}function Uo(e,a){const n=a?104:176,t=Lo(a),f=(n+1)*(e+1)+t.vertices,c=6*e*n+t.indices,l=ga(f,c,new fn(new Le(0,18,0),29)),i=l.g.index.array;let o=0;for(let z=0;z<n-1;z++)for(let w=0;w<e;w++){const s=z*(e+1)+w;o=_t(i,o,s,s+e+1,s+1,s+e+2)}const d=(n-1)*(e+1);for(let z=0;z<e;z++){const w=d+z;i[o++]=w,i[o++]=w+e+1,i[o++]=w+1}const p=o;o=t.index(i,o,(e+1)*(n+1));const h=o;for(let z=0;z<e;z++){const w=d+z;i[o++]=w+1,i[o++]=w+e+1,i[o++]=w+e+2}const u=(z,w)=>Float64Array.from({length:z},(s,x)=>w(x*2*En/z)),m=u(e,ma),v=u(e,We);return l.g.setDrawRange(0,0),{...l,m:e,rows:n,start:0,main:p,closed:h,films:t,point:{},frames:Array.from({length:n+1},()=>({})),c:m,s:v,texture:jo(e,m,v)}}function Bo({g:e,frames:a,rows:n,p:t},f,c){const l=a[0],i=a[n],o=(l.x+i.x)*.5,d=(l.y+i.y)*.5,p=(l.z+i.z)*.5;let h=0;for(let u=f*3;u<c*3;u+=3){const m=t[u]-o,v=t[u+1]-d,z=t[u+2]-p;h=ke(h,m*m+v*v+z*z)}e.boundingSphere.center.set(o,d,p),e.boundingSphere.radius=It(h)+.001}function Wo(e=!1){const a=e?65:101,n=e?41:65,t=e?96:160,f=e?9:14,c=Array.from({length:6},(s,x)=>qo(x,a,n,t,f)),l=Uo(t,e),{g:i,frames:o,rows:d,c:p,s:h,point:u}=l,m=ea(!0,t),v=ea(!1,t);function z(s,x,r){const{reach:g,from:k,to:P}=s,j=c[k],S=c[P],q=g>0&&wt(s,0,o[0]).height>.003,b=l.rows=ke(12,xt(d*g)),y=we(g*.3,.1);if(l.start=d-b,q)for(let L=0;L<=b;L++){const E=g*L/b,H=g-E,B=ke(0,1-H/y),I=L===b?g:E+H*B*B*(1-s.open);L&&wt(s,I,o[L]),o[L].t=I}const F=q&&o[b].height>.003;q&&!F&&(o[b].width=o[b].height=0);for(const L of c){So(L,s,x,r);const E=s.surge>.001;L.spill!==E&&(L.spill=E,cn(L,L.join)),E&&Ro(L,s),q&&L===j?ta(L,m,s,o[0],u,p,h):F&&L===S?ta(L,v,s,o[b],u,p,h):L.join&&cn(L,null);const H=L.join?L.p.length/3:E?L.count:L.grid,B=L.awake||!!s.surge||!!L.join;Jn(L,0,H,L.count,B||L.aerated),L.aerated=B}if(q){Io(l,s,j,S),g>.13&&l.films.update(l,s);const L=l.start*(t+1),E=g>.13?l.p.length/3:(d+1)*(t+1);Bo(l,L,E),Jn(l,L,E,L,!0)}const D=l.start*t*6,W=F?i.index.count:g>.13?l.closed:l.main;i.setDrawRange(D,q?W-D:0)}function w(){for(const s of c)s.g.dispose();i.dispose()}return{basins:c.map(s=>s.g),bridge:i,height:(s,x,r)=>_n(c[s],x,r),sampleSkin:(s,x,r)=>To(l,s,x,r),update:z,dispose:w}}const aa=`precision highp float;
invariant gl_Position;
uniform mat4 cubeVP;
#ifdef BRIDGE
uniform float escapeReady;
#endif
in vec3 position,normal;
in vec2 uv,churn;
out vec3 waterPoint,waterNormal;
out vec2 waterUV,waterChurn;
void main(){
  waterPoint=position;
  waterNormal=normal;
  waterUV=uv;
  waterChurn=churn;
  gl_Position=cubeVP*vec4(position,1.);
#ifdef BRIDGE
  // The thin jets have separate vertices with a negative optical radius.
  // Inside, their roots lie in the same water. Clip each jet as a whole
  // so the main volume can still benefit from early depth rejection.
  if(escapeReady>0.&&churn.y<0.)gl_Position=vec4(0.,0.,2.,1.);
#endif
#ifdef COVER
  // The prepass depth is sampled and written into the main D24S8
  // attachment. Leave a few representable values for that round trip.
  gl_Position.z+=.0000008*gl_Position.w;
#endif
}
`,Eo=`precision highp float;
precision highp int;
uniform vec3 eye,sunDir,sunPower,clerestory;
uniform float time,levels[6];
uniform vec4 wave,inertia;
uniform float travel;
uniform float bankPower[6];
uniform mat4 cubeVP,cubeInv,cubeSunVP,windowVP;
uniform sampler2D cubeColor,cubeDepth,cubeSun,noiseMap,windowDepth;
in vec3 waterPoint,waterNormal;
in vec2 waterUV,waterChurn;
out vec4 result;

#include <envelope>
#include <projector>
const float ior=1.333;
vec2 projectUV(vec4 h){return .5+.5*h.xy/max(.0001,h.w);}
float inFrame(vec2 uv){
  vec2 gap=min(uv,1.-uv);
  return smoothstep(.001,.038,min(gap.x,gap.y));
}
vec3 worldHit(mat4 inv,vec2 uv,float z){
  vec4 h=inv*vec4(2.*vec3(uv,z)-1.,1.);
  return h.xyz/max(.00001,h.w);
}
vec3 opaqueHit(vec2 uv){
  return worldHit(cubeInv,uv,textureLod(cubeDepth,uv,0.).r);
}

// A photographic surface occupies only part of the camera's footprint
// when pinched by a crest. Integrate on the long axis of that footprint.
vec3 photograph(vec2 uv){
  vec3 light=textureLod(cubeColor,uv,0.).rgb;
#ifndef SMALL
  vec2 x=dFdx(uv),y=dFdy(uv);
  vec2 axis=dot(x,x)>dot(y,y)?x:y;
  float extent=length(axis*vec2(textureSize(cubeColor,0)));
  if(extent>1.33){
    vec2 d=axis*(.34*min(1.,8./extent));
    vec3 pair=textureLod(cubeColor,uv+d,0.).rgb+textureLod(cubeColor,uv-d,0.).rgb;
    light=mix(light,.5*pair,.63*smoothstep(1.33,3.,extent));
  }
#endif
  return light;
}

// Use the green ray for geometry. Blue closes first near the critical
// angle. All channels are completely reflective outside Snell's window.
vec3 reflectance(float cosine,bool wet){
  float f=poolFresnel(cosine,wet?ior:1./ior);
#ifndef SMALL
  if(wet&&cosine>.6612&&cosine<.78){
    vec3 rgb=vec3(poolFresnel(cosine,1.331),f,poolFresnel(cosine,1.337));
    return mix(vec3(f),rgb,.76*smoothstep(.6612,.664,cosine));
  }
#endif
  return vec3(f);
}
const vec3 deepWater=vec3(.001,.031,.038);
vec3 column(vec3 light,float metres){
  vec3 tr=exp(-vec3(.367,.076,.072)*max(.0,metres));
  return mix(deepWater,light,tr);
}

// Four wave trains per band, dispersed by gravity. Keep their transverse
// phase periodic on the 20 m unwrapped circumference of the flying sheet.
vec2 capillary(vec2 q,float pixel,float energy){
  float t=time*.81;
  q+=.105*sin(q.yx*vec2(1.884956,2.24)+vec2(.97,-.68)*t);
  q+=.15*(texture(noiseMap,q*vec2(.121,.15)+vec2(.013,-.016)*t).rg-.5);
  vec3 band=1.-smoothstep(vec3(.068,.034,.016),vec3(.203,.12,.058),vec3(pixel));
  vec4 a=cos(q.x*vec4(10.7,-6.1,3.4,-13.)+q.y*vec4(-4.,26.,-33.,-23.)*.31415927
    -t*vec4(10.28,10.01,10.34,12.08))*band.x;
  vec4 b=cos(q.x*vec4(17.3,4.9,-14.8,-19.)+q.y*vec4(34.,-63.,51.,-66.)*.31415927
    -t*vec4(14.14,14.13,14.61,16.62))*band.y;
  vec2 s=vec2(dot(a,vec4(.99,-.599,.312,-.874)),dot(a,vec4(-.117,.802,-.95,-.486)))*.013
    +vec2(dot(b,vec4(.85,.24,-.679,-.676)),dot(b,vec4(.525,-.971,.735,-.737)))*.009;
#ifndef SMALL
  vec4 c=cos(q.x*vec4(21.,-13.,33.,-47.)+q.y*vec4(94.,133.,-115.,-68.)*.31415927
    -t*vec4(18.85,20.72,21.91,22.49))*band.z;
  s+=vec2(dot(c,vec4(.58,-.297,.674,-.91)),dot(c,vec4(.815,.955,-.738,-.414)))*.005;
#endif
  return s*energy;
}

// The slot faces north. Its two piers and nine glazing bars interrupt
// both the direct sun and the reflected strip on the back of a wave.
float panes(vec2 xy,float blur){
  vec2 a=abs(xy-vec2(10.5,34.605))-vec2(5.905,.38);
  float pier=abs(abs(xy.x-10.5)-2.)-.165;
  float bar=abs(fract(xy.x)-.5)-.065;
  float slat=abs(xy.y-34.39)-.018;
  float gating=min(pier,min(bar,slat));
  float glazing=smoothstep(-blur,blur,-max(a.x,a.y));
  return glazing*mix(smoothstep(-blur,blur,gating),.82,smoothstep(.04,.41,blur));
}
// Visibility of the broad sky source from the light's own depth
// buffer. The solar disc uses the separate collimated shadow map.
float slotVisibility(vec3 p){
  vec4 h=windowVP*vec4(p,1.);
  if(h.w<1.)return .53;
  vec3 s=.5+.5*h.xyz/h.w;
  float z=textureLod(windowDepth,s.xy,0.).r;
  float light=smoothstep(-.0027,.0003,(z-s.z)*h.w);
  return mix(.53,light,inFrame(s.xy));
}

// Analytic overlap of a rectangular source and a projected pixel.
// Preserve the integral of the two 38 mm fluorescent tubes even as the
// image of a crest sweeps over a fitting between adjacent samples.
float diffuser(vec2 offset,vec2 size,vec2 blur){
  vec2 a=clamp(size+blur-abs(offset),vec2(.0),2.*min(size,blur));
  return .25*a.x*a.y/(blur.x*blur.y);
}
vec3 fittings(vec3 p,vec3 ray,float variance,float limit){
  vec3 center=p-vec3(.0,18.,.0);
  vec3 t=(18.-sign(ray)*center)/max(vec3(.00001),abs(ray));
  float distanceToWall=min(t.x,min(t.y,t.z));
  if(distanceToWall<.04||distanceToWall>limit+.67)return vec3(.0);
  float visible=smoothstep(-.67,-.27,limit-distanceToWall);
  vec3 q=center+ray*distanceToWall;
  bool side=distanceToWall==t.x,deck=distanceToWall==t.y;
  int face=deck?(ray.y<.0?0:5):side?(ray.x<.0?1:3):(ray.z<.0?2:4);
  vec2 st=deck?q.xz:side?vec2(sign(ray.x)*q.z,q.y):vec2(-sign(ray.z)*q.x,q.y);
  vec3 d=deck?ray.xzy:side?ray.zyx:ray;
  float width=distanceToWall*sqrt(.000005+.197*min(.04,variance));
  vec2 blur=clamp(width*sqrt(1.+d.xy*d.xy/max(.045,d.z*d.z)),vec2(.014),vec2(1.9));
  vec2 delta=abs(st)-vec2(abs(st.x)>6.4?9.6:3.2,10.45);
  float band=diffuser(delta,vec2(.755,.113),blur);
  if(band>.0){
    float pair=diffuser(delta+vec2(0.,.059),vec2(.68,.019),blur)
      +diffuser(delta-vec2(0.,.059),vec2(.68,.019),blur);
    float mask=smoothstep(.08,.46,abs(d.z));
    return vec3(.361,.364,.301)*bankPower[face]*(3.9*band+45.*mask*pair)*visible;
  }
  // Warm bulkheads flank each clock wall. Their glass projects
  // 20 cm in front of the concrete. The service lamp sits lower.
  if(deck||abs(st.x)<11.)return vec3(.0);
  vec2 slope=vec2(side?sign(ray.x)*ray.z:-sign(ray.z)*ray.x,ray.y)/max(.04,abs(d.z));
  vec2 glass=st-.197*slope-vec2(st.x<.0?-15.28:15.28,st.x<.0?-2.5:.55);
  vec3 warm=vec3(7.6,2.67,.505)*diffuser(glass,vec2(.125,.222),blur);
  if(face==2){
    vec2 lamp=st-.227*slope-vec2(-14.21,2.43-18.);
    warm+=vec3(8.75,3.01,.55)*diffuser(lamp,vec2(.138),blur);
  }
  return warm*visible;
}
float lit(vec3 p){
  vec2 xy=p.xy+sunDir.xy*((p.z+18.)/max(.001,-sunDir.z));
  float aperture=panes(xy,.075);
  if(aperture<.001)return 0.;
  vec4 h=cubeSunVP*vec4(p,1.);
  vec3 uvz=.5+.5*h.xyz/max(.001,h.w);
  float z=textureLod(cubeSun,uvz.xy,0.).r;
  return aperture*smoothstep(-.00047,.00012,z-uvz.z+.00036);
}
vec3 specular(vec3 n,vec3 v,float sun,float variance){
  float nl=dot(n,sunDir);
  if(nl<=0.||sun<.001)return vec3(0.);
  vec3 h=normalize(v+sunDir);
  float nv=max(.01,dot(v,n)),nh=clamp(dot(n,h),0.,1.);
  float a=.000029+min(.009,.31*variance),d=1.-nh*nh*(1.-a);
  float smith=nl*sqrt(nv*nv+a)+nv*sqrt(nl*nl+a);
  float peak=.5*nl*a/max(1.e-9,d*d*smith);
  return sunPower*(sun*min(24.,peak*poolFresnel(dot(v,h),1./ior)));
}

#ifdef BRIDGE
uniform sampler2D escapeColor;
uniform mat4 escapeVP;
uniform float escapeReady;
#endif

// Continue the live screen view on the six captured wall faces.
vec3 room(vec3 p,vec3 ray){
  vec3 center=vec3(0.,18.,0.);
  vec3 wall=mix(vec3(-18.),vec3(18.),step(vec3(0.),ray));
  vec3 reach=abs(wall+center-p)/max(vec3(.00001),abs(ray));
  float path=min(reach.x,min(reach.y,reach.z));
  vec3 hit=p+ray*path;
#ifdef BRIDGE
  // Internally reflected rays looking out past the other fold also
  // need the wider photograph. The close depth mask of the sheet is
  // not an opaque wall and must never appear in those reflections.
  float wide=0.;
  vec3 distant=vec3(.0);
  if(escapeReady>.0){
    vec4 view=escapeVP*vec4(hit,1.);
    vec2 st=projectUV(view);
    float edge=inFrame(st)*smoothstep(2.9,3.28,view.w);
    if(edge>.0)distant=textureLod(escapeColor,st,.0).rgb;
    if(edge<.999)distant=mix(envelope(p,ray,.074),distant,edge);
    wide=escapeReady;
    if(wide>.998)return distant;
  }
#endif
  vec4 h=cubeVP*vec4(hit,1.);
  vec2 uv=projectUV(h);
  float w=inFrame(uv)*step(.05,h.w);
  vec3 rgb=vec3(0.);
  if(w>.0){
    // Reject the near side of a ladder or lane rope if it would leave
    // a second, displaced silhouette on the opposite wall.
    vec3 real=opaqueHit(uv);
    float scale=max(.85,path*.135);
    // A view into a recessed pool can legitimately end 2.6 m beyond
    // the deck, and further still along the camera's oblique ray.
    vec3 outside=abs(real-center)-18.;
    float recess=max(outside.x,max(outside.y,outside.z));
    if(recess<.0)w*=1.-smoothstep(scale,2.6*scale,length(real-hit));
    if(w>.0)rgb=photograph(uv);
  }
  if(w<.999)rgb=mix(envelope(p,ray,.074),rgb,w);
#ifdef BRIDGE
  return mix(rgb,distant,wide);
#else
  return rgb;
#endif
}

// Veins of entrained air stretch with the current. At close range the
// edges of individual bubbles are bright and their interiors stay clear.
vec3 whitewater(vec3 color,vec2 q,vec2 detail,float amount,float pixel,vec3 light){
  if(amount<.006)return color;
  float lod=log2(max(.25,pixel*256.));
  vec4 cloud=textureLod(noiseMap,q*vec2(.29,.5),lod);
  vec4 lace=textureLod(noiseMap,detail*vec2(1.09,1.8)+.16*cloud.rg,lod+1.73);
  vec4 grit=textureLod(noiseMap,detail*vec2(3.01,4.5)+.12*lace.gr,lod+3.);
  float gas=clamp(amount,0.,1.);
  float film=.43*cloud.r+.22*cloud.g+.24*lace.r+.11*grit.g;
  float vein=1.-smoothstep(.0,.085,abs(.69*lace.g+.31*grit.r-.51));
  float edge=1.-smoothstep(.0,.04,abs(film+.14*gas-.71));
  float foam=smoothstep(.545,.73,film+.046*vein+.15*(gas-.58));
  float scatter=.91+1.29*(lace.g-.5)+1.5*(cloud.a-.5)+.36*vein+.48*edge;
  float cover=.014+.64*foam+.19*vein+.22*edge+.5*(cloud.a-.5);
#ifndef SMALL
  if(pixel<.009){
    // The surface carries rafts of many tiny bubbles. Two independent
    // scales keep holes in the froth from lining up like a stamped grid.
    vec2 warp=detail+cloud.gr*.035+lace.rg*.018;
    float close=1.-smoothstep(.002,.009,pixel);
    for(int i=0;i<2;i++){
      vec2 cell=(i==0?warp:mat2(.841,.54,-.54,.841)*warp)*(i==0?43.:84.);
      vec3 seed=textureLod(noiseMap,(floor(cell)+.5)*.318359375,0.).rgb;
      float radius=.046+.28*seed.x*seed.x,blur=.037+(i==0?16.:32.)*pixel;
      float d=length(fract(cell)-.5-(seed.yz-.5)*(.94-2.*radius));
      float rim=(1.-smoothstep(.0,blur,abs(d-radius)))*.038/blur;
      float lens=1.-smoothstep(radius-blur,radius+blur,d);
      float pick=close*smoothstep(.22,.56,film+.19*(seed.x-.52))*smoothstep(.17,.72,seed.z);
      cover+=pick*(rim-.23*lens);
      scatter+=pick*(rim-.19*lens);
    }
  }
#endif
  return mix(color,light*max(.11,scatter),clamp(gas*cover,.0,.935));
}
`,No=`uniform int waterFace,mirrorFace;
uniform mat4 waterFrame,mirrorVP;
uniform sampler2D mirrorColor;
#ifdef MIRROR_DEPTH
uniform mat4 waterMirrorInv;
uniform sampler2D mirrorDepth;
#endif
#ifdef LANES
uniform sampler2D laneFrames;

// Use the live centres and longitudinal pitch of the seven lines.
// The collar separates from a wheel as it slips into the current.
float wheel(vec3 local,inout vec2 slope){
  int row=int(floor(local.z*.5+3.5));
  float offset=local.z-float(2*row-6);
  if(row<0||row>6||abs(offset)>.55)return 1.;
  int count=textureSize(laneFrames,0).x/2;
  int i=clamp(int((local.x+12.448)*float(count)/24.896),0,count-1);
  vec4 bead=texelFetch(laneFrames,ivec2(2*i,7*waterFace+row),0);
  vec3 d=local-bead.xyz;
  bool hero=row==(waterFace<2?2:4);
  float radius=hero?.083:.052;
  d.x=sign(d.x)*max(.0,abs(d.x)-(hero?.058:.046));
  float gap=max(.0,length(d)-radius);
  float contact=1.-smoothstep(.45*radius,radius+.028,abs(d.y));
  slope-=d.xz*(.24*exp(-72.*gap)*contact/max(.018,length(d.xz)));
  return 1.-.41*exp(-27.*gap)*contact;
}
#endif

// Continue the geometry of bassin.js behind the coping. The bed is
// frequently completely hidden when a standing swimmer looks across it.
vec3 ceramic(vec3 p,float depth){
  bool bottom=p.y< -2.599;
  bool end=!bottom&&abs(p.x)>12.498;
  vec2 q=bottom?p.zx:end?p.zy:p.xy;
  float lane=2.*abs(fract(.5*p.z)-.5);
  float bar=bottom?abs(p.x)-10.5:p.y+.725;
  float stripe=min(max(lane-.125,bottom?bar:-1.),max(lane-.5,abs(bar)-.125));
  float aa=clamp(.48*fwidth(stripe),.002,.16);
  float paint=bottom||end?1.-smoothstep(-aa,aa,stripe):0.;
  // Integrate millimetre joints over the footprint on the 125 mm grid.
  vec2 pixel=max(vec2(.001),8.*fwidth(q)),a=8.*q+.009-.5*pixel,b=a+pixel;
  vec2 seam=(.018*(floor(b)-floor(a))+min(fract(b),.018)-min(fract(a),.018))/pixel;
  float grout=clamp(seam.x+seam.y,.0,1.);
  vec3 base=mix(vec3(.66,.76,.69),vec3(.002,.012,.027),paint);
  if(!bottom&&!end){
    float line=abs(abs(p.y+1.35)-1.0625)-.0625;
    base=mix(vec3(.062,.197,.28),base,smoothstep(-aa,aa,line));
  }
  base=mix(base,vec3(.074,.088,.081),grout);
  // Follow the hall's light paths when the tile is hidden. The sun
  // enters through the moving waterline, the lamp rows through glass.
  vec3 n=bottom?vec3(0.,1.,0.):end?vec3(-sign(p.x),0.,0.):vec3(0.,0.,-sign(p.z));
  vec3 world=(waterFrame*vec4(p,1.)).xyz;
  vec3 normal=mat3(waterFrame)*n,up=waterFrame[1].xyz;
  vec3 toLamp=projectorOrigin-world;
  vec3 theatre=projectedLight(world+.019*normal);
  vec3 daylight=vec3(.0);
  float key=.0;
  if(dot(sunDir,up)>.02){
    vec3 solar=-refract(-sunDir,up,1./ior);
    vec3 lateral=solar*(depth/dot(solar,up));
    vec2 border=abs(p.xz+(lateral*mat3(waterFrame)).xz)-vec2(12.5,8.);
    key=lit(world+lateral+.023*up)*smoothstep(.02,.35,dot(sunDir,up))
      *(1.-smoothstep(-.04,.008,max(border.x,border.y)));
    daylight=sunPower*key*max(.0,dot(solar,normal));
  }
  vec3 sky=clerestory-world;
  float dist2=dot(sky,sky);
  sky=normalize(sky);
  float aperture=357.*max(.04,-sky.z)/(dist2+13.)*slotVisibility(world+.027*normal);
  aperture*=max(.0,dot(sky,normal));
  daylight+=vec3(1.84,1.17,.65)*aperture;
  vec3 ambient=vec3(.037,.039,.037)+vec3(.012,.014,.012)*bankPower[waterFace];
  float beamFacing=max(.0,dot(normal,normalize(toLamp)));
  vec3 dry=base*(ambient+.31831*(daylight+theatre*beamFacing));
  dry+=sheetReturn(world,normal,vec3(.0),base,vec3(.0),1.);
  float wet=smoothstep(.02,.42,depth);
  vec2 st=p.xz*(1.-.24*(1.-wet))+vec2(float(waterFace)*2.13,1.9);
  vec3 flux=renverseFocus(st,mix(3.14,depth,wet));
  float directed=aperture+beamFacing*dot(theatre,vec3(.61,.46,.075))+.95*key;
  vec3 foldedTile=focusedBed(dry,base,flux,depth,bankPower[waterFace],directed);
  float row=5.*clamp(round(.2*p.x),-2.,2.);
  for(int i=0;i<2;i++){
    float side=i==0?-1.:1.;
    vec3 l=vec3(row-p.x,-1.1-p.y,side*7.966-p.z);
    float r2=max(.001,dot(l,l));
    float incidence=max(.0,dot(n,l))*max(.0,side*l.z)/r2;
    vec3 attenuation=exp(-vec3(.61,.173,.153)*sqrt(r2));
    foldedTile+=vec3(1.2,7.,6.2)*base*.31831*incidence*attenuation/(r2+.066);
  }
  vec3 color=mix(dry,foldedTile,wet);
  if(!bottom&&!end){
    float d=length(vec2(5.*fract(.2*p.x+.5)-2.5,p.y+1.10));
    color+=vec3(.29,.91,.79)*(2.*(1.-smoothstep(.11,.136,d))+.02/(.039+d*d));
  }
  return color;
}

// Integrate the light from the four closest underwater bull's-eyes
// along the submerged segment. For a flat diffuser the inverse-square
// law and the cosine of the source angle give z(t)/r(t)^3. Its two
// antiderivatives only need the distances to the ends of the ray.
vec3 poolLamps(vec3 p,vec3 ray,float path,float level){
  if(level< -1.23||path<.002)return vec3(.0);
  vec3 mid=p+.5*path*ray;
  float row=5.*clamp(floor(.2*mid.x),-2.,1.);
  vec2 x=vec2(row,row+5.)-p.x;
  vec2 weight=1.-smoothstep(vec2(2.65),vec2(4.96),abs(x-.5*path*ray.x));
  float y=-1.10-p.y;
  vec2 total=vec2(.0);
  for(int i=0;i<2;i++){
    float side=i==0?-1.:1.;
    float z=side*7.979-p.z;
    vec2 along=x*ray.x+y*ray.y+z*ray.z;
    vec2 r2=x*x+y*y+z*z+.028;
    vec2 perp=max(vec2(.028),r2-along*along);
    vec2 nearInv=inversesqrt(r2),farInv=inversesqrt(perp+(path-along)*(path-along));
    vec2 projected=((path-along)*farInv+along*nearInv)/perp;
    vec2 solid=side*((z-along*ray.z)*projected+ray.z*(farInv-nearInv));
    vec2 forward=max(vec2(.0),along*nearInv);
    vec2 phase=.31+.69*forward*forward*forward;
    total+=max(vec2(.0),solid)*phase*exp(-.176*sqrt(r2));
  }
  return vec3(.0145,.126,.097)*dot(weight,total)*smoothstep(-1.23,-.87,level);
}

// Clip a sightline through the water against the refracted shaft from
// the clerestory. The skin and bottom are metres apart in projection.
// Only the illuminated interval between them contributes haze.
vec3 sunColumn(vec3 p,vec3 ray,float path,float freeboard){
  vec3 up=waterFrame[1].xyz;
  float incidence=dot(up,sunDir);
  if(incidence<=.02)return vec3(.0);
  vec3 light=-refract(-sunDir,up,1./ior);
  float h=dot(light,up),rise=dot(ray,up);
  vec3 entry=p-light*(freeboard/h);
  vec3 stepEntry=ray-light*(rise/h);
  vec2 slope=sunDir.xy/(-sunDir.z);
  vec2 start=entry.xy+(entry.z+18.)*slope-vec2(10.5,34.605);
  vec2 rate=stepEntry.xy+stepEntry.z*slope;
  vec2 extent=vec2(6.,.38);
  vec2 signRate=mix(vec2(-1.),vec2(1.),step(vec2(.0),rate));
  vec2 inv=signRate/max(abs(rate),vec2(.00001));
  vec2 a=(-start-signRate*extent)*inv,b=(-start+signRate*extent)*inv;
  float lo=max(.0,max(a.x,a.y)),hi=min(path,min(b.x,b.y));
  if(hi<=lo)return vec3(.0);
  float mid=.5*(hi+lo);
  vec3 point=entry+mid*stepEntry;
  vec2 border=abs(((point-waterFrame[3].xyz)*mat3(waterFrame)).xz)-vec2(12.5,8.);
  float through=(1.-smoothstep(-.04,.008,max(border.x,border.y)))*smoothstep(.02,.35,incidence);
  float visible=lit(point+.023*up)*through;
  float metres=mid+max(.0,-freeboard-mid*rise)/h;
  vec3 attenuation=exp(-vec3(.367,.076,.072)*metres);
  // Henyey-Greenstein phase function, g = .58.
  float phase=.05281*pow(max(.1764,1.3364-1.16*dot(ray,light)),-1.5);
  return sunPower*attenuation*vec3(.012,.018,.026)*(phase*visible*(hi-lo));
}

vec3 bed(vec3 p,vec3 ray,vec3 local,float level,vec3 incoming){
  vec3 d=ray*mat3(waterFrame);
  vec2 rim=abs(local.xz)-vec2(12.5,8.);
  if(max(rim.x,rim.y)>=-.002&&local.y>-.008){
    // A bore curls past the edge. Its refracted ray now travels a few
    // centimetres to the tiled apron, no longer metres to the lane bed.
    float dist=min(1.84,max(.0001,local.y)/max(.06,-d.y));
    vec3 point=p+ray*dist;
    vec2 screen=projectUV(cubeVP*vec4(point,1.));
    vec3 hit=opaqueHit(screen);
    vec2 home=projectUV(cubeVP*vec4(p,1.));
    float valid=inFrame(screen)*(1.-smoothstep(.02,.21,length(point-hit)));
    return column(photograph(mix(home,screen,valid)),dist);
  }
  vec2 wall=mix(vec2(-12.5,-8.),vec2(12.5,8.),step(vec2(0.),d.xz));
  vec2 gap=abs(wall-local.xz)/max(vec2(.0001),abs(d.xz));
  float path=min(min(gap.x,gap.y),max(.001,local.y+2.6)/max(.0001,-d.y));
  vec3 hit=p+ray*path;
  vec4 h=cubeVP*vec4(hit,1.);
  vec2 uv=projectUV(h);
  float w=inFrame(uv)*step(.001,h.w);
  vec3 c=vec3(0.);
  float segment=path;
  if(w>.0){
    vec3 first=opaqueHit(uv);
    float error=length(first-hit);
    // A step can cut the ray before it reaches the tile. A rail above
    // water, in contrast, cannot be an underwater image of that step.
    float y=dot(first-waterFrame[3].xyz,waterFrame[1].xyz);
    if(error>.07&&y<level-.012){
      float travel=clamp(dot(first-p,ray),.0,path);
      vec3 point=p+travel*ray;
#ifndef SMALL
      vec4 h2=cubeVP*vec4(point,1.);
      uv=projectUV(h2);
      w*=inFrame(uv)*step(.001,h2.w);
      first=opaqueHit(uv);
#endif
      error=length(first-point);
      segment=travel;
    }
    w*=1.-smoothstep(.073,.32,error);
    if(w>.0)c=photograph(uv);
  }
  // The hall pass has already integrated extinction along the receiver's
  // normal. Only the oblique part of the submerged path remains here.
  vec3 q=local+d*path;
  float depth=max(.0,level-q.y);
  if(w<.999)c=mix(ceramic(q,depth),c,w);
  float lengthInWater=mix(path,segment,w);
  float normalDepth=max(.0,level-local.y-d.y*lengthInWater);
  vec3 through=column(c,max(.0,lengthInWater-normalDepth));
  // The short, low-angle path to a tiled wall can remain nearly
  // colourless. A deep lane sees a much larger scattering volume.
  vec3 beam=incoming*vec3(.0012,.014,.018)*(1.-exp(-.56*lengthInWater));
  return through+beam+poolLamps(local,d,lengthInWater,level)
    +sunColumn(p,ray,lengthInWater,local.y-level);
}

vec3 mirror(vec3 p,vec3 ray,vec3 anchor,out float limit){
  limit=64.;
  if(mirrorFace!=waterFace)return room(p,ray);
  vec4 h=mirrorVP*vec4(p,1.),stepRay=mirrorVP*vec4(ray,0.);
#ifdef MIRROR_DEPTH
  vec2 base=projectUV(mirrorVP*vec4(anchor,1.));
  vec3 first=worldHit(waterMirrorInv,base,textureLod(mirrorDepth,base,0.).r);
  float path=clamp(length(first-anchor),.015,64.);
#ifndef SMALL
  // Reproject a second time as the ripple reveals the far wall behind
  // the nearby ladder. The reflection stays pinned at the waterline.
  vec2 shifted=projectUV(h+path*stepRay);
  vec3 next=worldHit(waterMirrorInv,shifted,textureLod(mirrorDepth,shifted,0.).r);
  path=mix(path,clamp(dot(next-p,ray),.015,64.),.81*inFrame(shifted));
#endif
#else
  vec3 wall=vec3(0.,18.,0.)+18.*sign(ray);
  vec3 reach=abs(wall-p)/max(vec3(.0001),abs(ray));
  float path=min(reach.x,min(reach.y,reach.z));
#endif
  vec4 clip=h+path*stepRay;
  vec2 uv=projectUV(clip);
  float w=inFrame(uv)*smoothstep(.0,.15,clip.w);
  // A real handrail, float or starting block can occlude a small
  // emitter whose image we integrate separately from the mirror.
  limit=mix(limit,path,w);
  vec2 size=vec2(textureSize(mirrorColor,0));
  vec2 dx=dFdx(uv)*size,dy=dFdy(uv)*size;
  float lod=clamp(.5*log2(max(.01,max(dot(dx,dx),dot(dy,dy))))-.84,.0,1.87);
  vec3 c=textureLod(mirrorColor,uv,lod).rgb;
  if(w<.999)c=mix(room(p,ray),c,w);
  return c;
}

void main(){
  vec3 p=waterPoint,v=normalize(eye-p);
  vec3 up=waterFrame[1].xyz;
  vec3 local=(p-waterFrame[3].xyz)*mat3(waterFrame);
  float level=levels[waterFace];
  vec3 dx=dFdx(p),dy=dFdy(p);
  float footprint=sqrt(max(.00000001,length(cross(dx,dy))));
  float pixel=min(1.69*footprint,max(length(dx),length(dy)));
  float deep=smoothstep(.025,1.15,local.y+2.6);
  vec2 run=local.xz-waterUV;
  vec2 q=waterUV+vec2(3.63,-1.65)*float(waterFace);
  // The troughs shelter small waves. Let crests break the image of
  // a lamp into ribbons, with patches of calmer water in between.
  vec2 shelter=texture(noiseMap,q*vec2(.062,.115)+time*vec2(-.024,.009)).gr;
  float lift=smoothstep(-.052,.17,local.y-level);
  float shear=.48+.65*shelter.x+.29*shelter.y+.43*lift;
  float energy=(.42+.72*deep)*shear*(1.+.63*wave.y)+.86*waterChurn.y+.5*waterChurn.x;
  vec2 slope=capillary(q+.73*run,pixel,energy);
  // Meniscus along the tile and on either side of a segmented rope.
  vec2 rim=vec2(12.5,8.)-abs(local.xz);
  float margin=min(rim.x,rim.y);
  float over=1.-smoothstep(-.02,.035,margin);
  slope+=.26*sign(local.xz)*exp(-147.*abs(rim))*(1.-smoothstep(-.02,.11,local.y));
  float shade=1.;
#ifdef LANES
  shade=wheel(local,slope);
#endif
  vec3 n=normalize(waterNormal-mat3(waterFrame)*vec3(slope.x,0.,slope.y));
  bool wet=!gl_FrontFacing;
  if(wet)n=-n;
  n=normalize(n+v*max(.0,.012-dot(n,v)));
  float variance=dot(dFdx(n),dFdx(n))+dot(dFdy(n),dFdy(n));
  vec3 f=reflectance(dot(n,v),wet);
  vec3 reflected=reflect(-v,n);
  vec3 color;
  float sun=lit(p+.027*up);
  vec3 delta=projectorOrigin-p;
  vec3 rayToLamp=normalize(delta);
  vec3 light=projectedLight(p+rayToLamp*.065);
  vec3 sky=clerestory-p;
  float range2=dot(sky,sky);
  vec3 slot=normalize(sky);
  float vis=slotVisibility(p+.024*up);
  float beam=vis*357.*max(.04,-slot.z)*max(.0,dot(slot,up))/(range2+13.);
  vec3 incoming=light*max(.0,dot(up,rayToLamp))+vec3(1.84,1.17,.65)*beam;
  if(wet){
    color=bed(p,reflected,local,level,incoming);
    if(f.g<.99999){
      vec3 outgoing=refract(-v,n,ior);
      vec3 hall=max(room(p,outgoing),fittings(p,outgoing,variance,64.));
      color=mix(hall,color,f);
    }
  }else{
    vec3 ray=refract(-v,n,1./ior);
    vec3 through=bed(p,ray,local,level,incoming);
    vec2 uv=projectUV(cubeVP*vec4(p,1.));
    float distanceToProp=length(opaqueHit(uv)-p);
    float contact=1.-smoothstep(.024,.14,distanceToProp);
    if(contact>.001)through=mix(through,textureLod(cubeColor,uv,0.).rgb,contact);
    float limit;
    vec3 silver=mirror(p,reflected,p+up*(mix(level,0.,over)-local.y),limit);
    silver=max(silver,fittings(p,reflected,variance,limit));
    // Reflection of the real slot and the motorised lamp. The broad
    // receiver lobe is filtered by the local slope variance, so glints
    // survive subpixel ripples without turning the sheet white.
    float outside=18.+p.z;
    float slotDistance=outside/max(.001,-reflected.z);
    vec2 hit=p.xy+reflected.xy*slotDistance;
    float blur=clamp(.021+outside*(.006+.54*sqrt(variance)),.021,1.8);
    float window=panes(hit,blur)*step(.001,-reflected.z)*step(.0,outside)*.38/(.38+blur);
    silver=max(silver,window*vec3(22.,12.8,5.62)*vis*smoothstep(-.56,-.12,limit-slotDistance));
    float skirt=mix(.49+.51*smoothstep(.01,1.37,margin),1.,over);
    vec3 halfway=normalize(rayToLamp+v);
    float nh=clamp(dot(n,halfway),.0,1.),nl=max(.0,dot(n,rayToLamp));
    float a=.000042+.055/max(1.,dot(delta,delta))+min(.013,.135*variance);
    float denom=1.-nh*nh*(1.-a);
    float spec=poolFresnel(dot(v,halfway),1./ior)*a/(12.56637*max(.064,dot(n,v))*denom*denom);
    vec3 key=light*min(17.,spec)*smoothstep(.0,.1,nl);
    // The caustic image is on the receiver. Superposing a second
    // image at the interface would wash out the deep lane markings.
    color=mix(through*shade*skirt,silver,f);
    color+=specular(n,v,sun,variance)+key;
    if(margin<.0){
      float contact=1.-smoothstep(.0,.038,local.y);
      color=mix(color,textureLod(cubeColor,uv,0.).rgb,.73*contact);
    }
  }
  // The last 25 cm of a swell can stretch over a metre past the
  // coping. Let large rafts follow the water but measure individual
  // bubbles on the extended skin, including the fall of its front.
  vec2 flow=q+vec2(-.23,.052)*time+.057*(n*mat3(waterFrame)).xz;
  vec2 edgeAxis=rim.x<rim.y?vec2(sign(local.x),0.):vec2(0.,sign(local.z));
  float falling=smoothstep(.006,.235,length(run));
  vec2 detail=flow+.89*run-edgeAxis*falling*.61*max(.0,local.y);
  float foam=waterChurn.x+.38*waterChurn.y;
  foam+=over*.32*(1.-smoothstep(.008,.10,local.y));
  vec3 direct=sunPower*sun*max(.0,dot(sunDir,wet?-n:n));
  vec3 bubbleLight=vec3(.22,.31,.326)*(.5+.5*bankPower[waterFace])+.24*(incoming+direct);
  color=whitewater(color,flow+.27*run,detail,foam,pixel,bubbleLight);
  if(wet)color=column(color,length(eye-p));
  result=vec4(clamp(color,vec3(.0),vec3(2048.)),.24);
}
`,_o=`uniform sampler2D waterBack;
uniform vec3 escapeNormal;
uniform int sourceFace,targetFace;
const vec3 slotCentre=vec3(10.5,34.605,-18.);

vec3 deckNormal(int face){
  if(face==0||face==5)return vec3(0.,face==0?1.:-1.,0.);
  if(face==1||face==3)return vec3(face==1?1.:-1.,0.,0.);
  return vec3(0.,0.,face==2?1.:-1.);
}

// Project the actual eight recessed fluorescent diffusers into solid
// angle at the bubble cloud. The specular image is supplied by room().
float stripLight(vec3 p,vec3 n,vec3 v,int face){
  vec3 up=deckNormal(face);
  vec3 u=face==1||face==3?vec3(0.,0.,-up.x):vec3(face>=4?-1.:1.,0.,0.);
  vec3 w=cross(u,up);
  vec3 d=p-vec3(0.,18.,0.);
  float h=max(.02,17.98+dot(d,up)),x=dot(d,u);
  vec4 delta=vec4(-9.6,-3.2,3.2,9.6)-x;
  float light=0.;
  for(int i=0;i<2;i++){
    float z=(i==0?-10.45:10.45)-dot(d,w);
    vec4 inv=inversesqrt(delta*delta+h*h+z*z+.22);
    vec4 omega=h*inv*inv*inv;
    vec3 axis=normalize(w*z-up*h+u*(dot(omega,delta)/max(.000001,dot(omega,vec4(1.)))));
    float forward=max(.0,dot(-v,axis));
    light+=dot(omega,vec4(1.))*(.24+.76*max(.0,dot(n,axis))+1.6*forward*forward*forward);
  }
  return light*(1.576*.26);
}

// Reflection of the moving Fresnel lantern. Keep its angular size in
// the microfacet footprint even when a crest is smoother than a pixel.
float projectorGlint(vec3 n,vec3 v,vec3 l,vec3 tangent,float variance,float distance2){
  float nl=dot(n,l);
  if(nl<=.0)return 0.;
  vec3 h=normalize(l+v);
  float nh=clamp(dot(n,h),.0,1.),nv=max(.01,dot(n,v));
  float a=.000044+.055/max(1.,distance2)+min(.008,.073*variance);
  // Stronger slope changes across the current than along it. Stretch
  // the two axes reciprocally to conserve integrated specular energy.
  vec3 t=tangent-n*dot(n,tangent);
  float ht=dot(h,t)*inversesqrt(max(.001,dot(t,t)));
  float d=a*nh*nh+1.94*ht*ht+max(.0,1.-nh*nh-ht*ht)/1.94;
  float smith=nl*sqrt(nv*nv+a)+nv*sqrt(nl*nl+a);
  float peak=.159155*nl*a/max(1.e-10,d*d*smith);
  return min(32.,peak*poolFresnel(dot(h,v),1./ior));
}

// Evaluate the angular width of the north slot on a rough facet. A
// grazing reflection crosses the twelve panes in quick succession.
float glazing(vec3 p,vec3 r,float variance){
  if(r.z>=0.)return 0.;
  vec3 offset=slotCentre-p;
  float x=clamp((r.x*dot(offset,r)-offset.x)/max(.001,1.-r.x*r.x),-6.,6.);
  vec3 slot=offset+vec3(x,0.,0.);
  float d=max(.0,1.-dot(normalize(slot),r));
  float width=.010+.42*abs(r.z)*inversesqrt(max(.01,dot(slot,slot)));
  float s=width*width+min(.003,.066*variance);
  float pier=smoothstep(.084,.143,abs(abs(x)-2.));
  float bar=smoothstep(.012,.048,abs(fract(x+.5)-.5));
  return exp(-d/s)*(.18+.82*bar*pier)*width*inversesqrt(s);
}

// The same material coordinates as freeRing() in fluid.js. Pressure
// waves accelerate, brake and reverse with the mesh, including the
// twist around each section. One turn wraps at exactly twenty metres.
vec2 parcel(){
  float t=waterUV.x,m=t-travel;
  float x=37.*m+.2175*sin(15.*m+.82*time)+.3125*inertia.y*sin(5.7*t);
  float twist=.026*sin(21.*m+.64*time)+.018*inertia.y+.008*sin(3.7*time+9.*t);
  return vec2(x,20.*(waterUV.y+twist));
}

// Shear pulls short waves into long streamwise furrows. Four crossing
// gravity waves carry the smaller capillaries. Their wavenumbers around
// the sheet are integral multiples of 2 pi / circumference.
vec2 furrows(vec2 q,float pixel,float strength){
  vec4 k=vec4(1.53,-2.54,3.27,-4.47);
  vec4 l=.314159265*vec4(13.,21.,-31.,-47.);
  vec4 wavelet=cos(q.x*k+q.y*l-time*vec4(6.54,8.33,10.03,12.30));
  vec4 a=wavelet*(1.-smoothstep(vec4(.19,.14,.09,.055),vec4(.46,.32,.21,.14),vec4(pixel)));
  return strength*vec2(dot(a,vec4(.012,-.011,.0081,-.0057)),dot(a,vec4(.032,.029,-.024,-.019)));
}

// The long axis of the elliptical sheet turns from the donor's
// inward normal to the receiver's outward one. Use the same varying
// aspect ratio as sampleBridge(). Average the short waves towards the
// clear centre of a fold and retain their full slope at its torn lip.
// This normal drives both Fresnel and Snell, including the TIR test.
vec3 windowNormal(vec3 n,vec3 v,float pressure,out vec4 ellipse){
  float t=waterUV.x,phi=6.28318530718*waterUV.y;
  vec3 along=mix(deckNormal(sourceFace),-deckNormal(targetFace),t);
  vec3 across=normalize(cross(along,escapeNormal));
  float m=t-travel,phase=19.7*m+.32*sin(8.1*m);
  float roll=sin(33.8*m+.7+.36*cos(10.7*m));
  float fan=wave.z*smoothstep(.52,.84,t);
  float freeArea=smoothstep(.035,.18,min(t,1.-t));
  float width=4.05+freeArea*(.235*sin(phase)+.134*roll-.31+.25*fan);
  float height=2.31+freeArea*(.215*cos(phase-.4)+.10*roll+.12-.12*fan);
  ellipse=vec4(across,height/width);
  vec3 mean=normalize(-width*sin(phi)*escapeNormal-height*cos(phi)*across);
  float aligned=smoothstep(.12,.59,dot(mean,n));
  float clear=smoothstep(.54,.80,dot(v,mean));
  float amount=escapeReady*aligned*freeArea*(.48+.49*clear-.073*pressure);
  return normalize(mix(n,mean,amount));
}

// Ray origin is the exit point on the skin, metres away from the eye.
// Intersect the outgoing ray with the hall and project that point into
// the wide, dry capture. Falling back to the wall atlas keeps the
// refraction continuous when the ray passes behind the swimmer.
vec3 windowLight(vec3 p,vec3 ray,float cosine){
  if(escapeReady<.001)return room(p,ray);
  vec3 center=vec3(.0,18.,.0);
  vec3 t=(18.-sign(ray)*(p-center))/max(vec3(.00001),abs(ray));
  float path=min(t.x,min(t.y,t.z));
  if(path<.0)return room(p,ray);
  vec3 hit=p+ray*path;
  vec3 q=hit-center;
  vec2 st=path==t.x?q.zy:path==t.y?q.xz:q.xy;
  if(abs(st.x)<12.5&&abs(st.y)<8.){
    int face=path==t.x?(ray.x<.0?1:3):path==t.y?(ray.y<.0?0:5):(ray.z<.0?2:4);
    float extra=-levels[face]/max(.001,-dot(ray,deckNormal(face)));
    vec2 rate=path==t.x?ray.zy:path==t.y?ray.xz:ray.xy;
    vec2 wall=(vec2(12.5,8.)-sign(rate)*st)/max(vec2(.00001),abs(rate));
    hit+=ray*min(extra,min(wall.x,wall.y));
  }
  vec4 h=escapeVP*vec4(hit,1.);
  vec2 uv=projectUV(h);
  float useView=escapeReady*inFrame(uv)*smoothstep(2.9,3.28,h.w);
  if(useView<.001)return room(p,ray);
  vec3 sky=textureLod(escapeColor,uv,0.).rgb;
#ifndef SMALL
  // Restore line contrast lost to magnification of the wide capture.
  if(cosine>.73){
    vec2 texel=1./vec2(textureSize(escapeColor,0));
    vec2 x=vec2(texel.x,0.),y=vec2(0.,texel.y);
    vec3 pair=textureLod(escapeColor,uv-x,0.).rgb+textureLod(escapeColor,uv+x,0.).rgb
      +textureLod(escapeColor,uv-y,0.).rgb+textureLod(escapeColor,uv+y,0.).rgb;
    vec3 contrast=clamp(sky-.25*pair,-.44*sky,.49*sky);
    sky+=.82*smoothstep(.73,.85,cosine)*contrast;
  }
#endif
  if(useView<.999)sky=mix(room(p,ray),sky,useView);
  return sky;
}

// Continue locally as a curved section of the sheet when the far fold
// leaves the image. Only the component across the current bends the
// cross-section. Longitudinal rays therefore stay in the water longer.
vec4 section(vec3 n,vec3 tangent,vec3 ray,float radius){
  vec3 d=ray-tangent*dot(ray,tangent);
  float span=max(.001,-2.*dot(n,d))/max(.001,dot(d,d));
  vec3 next=normalize(n+span*d);
  return vec4(next,clamp(radius*span,.002,12.));
}

// An internal reflection off a circular cylinder has the same angle
// at every bounce. The carried sheet has a broad face and a tight lip.
// Solve the chord in its unit disc, then turn the remote normal with
// the bend in the stream and sample the capillaries at that exit point.
vec4 innerFold(vec3 n,vec3 tangent,vec3 r,float radius,vec4 ellipse,vec2 q,float pixel){
  vec4 hit=section(-n,tangent,r,radius);
  if(escapeReady<.001)return hit;
  vec3 right=ellipse.xyz,up=escapeNormal,along=cross(up,right);
  float phi=6.28318530718*waterUV.y;
  vec2 start=vec2(cos(phi),sin(phi));
  vec2 d=vec2(dot(r,right)*ellipse.w,dot(r,up));
  float inward=-dot(start,d);
  float w=escapeReady*smoothstep(.025,.19,inward);
  if(w<.001)return hit;
  float span=2.*inward/max(.00001,dot(d,d));
  float dist=min(12.,radius*span);
  vec2 end=start+span*d;
  float longitudinal=dot(r,along)*dist;
  vec3 normal=normalize(ellipse.w*end.x*right+end.y*up);
  // The tangent of the quadratic transfer turns at 2/37 radians
  // per metre near the crown and half that at the two mouths.
  float t=waterUV.x;
  float turn=longitudinal/(37.*(t*t+(1.-t)*(1.-t)));
  normal+=along*(turn*dot(normal,right));
  float delta=atan(start.x*end.y-start.y*end.x,dot(start,end));
  vec2 farParcel=q+vec2(longitudinal,3.18309886*delta);
  vec2 slope=furrows(farParcel,pixel,1.32);
#ifndef SMALL
  float lod=log2(max(.3,pixel*256.));
  vec2 ripple=textureLod(noiseMap,farParcel*vec2(1.03,3.15),lod+1.2).rg;
  slope+=(ripple-.5)*vec2(.069,.15);
#endif
  normal=normalize(normal-along*slope.x-cross(normal,along)*slope.y);
  w*=smoothstep(.0,.22,dot(normal,r));
  vec3 axis=mix(hit.xyz,normal,w);
  return vec4(axis*inversesqrt(max(.00001,dot(axis,axis))),mix(hit.w,dist,w));
}

// Yellow light contributes to both red and green. Carry their common
// amber band with one extinction coefficient. Deep red from the lane
// divider attenuates more quickly than the warm panes and bulkheads.
vec3 swimmerPath(vec3 light,float metres){
  float overlap=max(.0,min(light.r-.48*light.b,1.64*light.g-.61*light.b));
  vec3 amber=overlap*vec3(1.,.609756,.0);
  vec3 tr=exp(-vec3(.288,.079,.057)*metres);
  return mix(deepWater,light-amber,tr)+amber*exp(-.093*metres);
}

// Intersect the refracted ray with tangent planes of the actual far
// surface. Retain the last reliable hit across subpixel tears in a lip.
vec4 chord(vec3 p,vec3 ray,vec4 estimate,bool film){
  vec4 h=cubeVP*vec4(p,1.),stepRay=cubeVP*vec4(ray,0.);
  float t=.31*estimate.w;
  vec4 hit=estimate;
#ifdef SMALL
  const int steps=2;
#else
  const int steps=3;
#endif
  for(int i=0;i<steps;i++){
    vec4 clip=h+t*stepRay;
    vec2 uv=projectUV(clip);
    vec4 back=textureLod(waterBack,uv,0.);
    float coverage=length(back.xyz);
    if(coverage<.16||clip.w<.001)break;
    vec3 n=back.xyz/coverage;
    float side=dot(n,ray);
    vec3 delta=(p+ray*t-eye)*(back.w/(coverage*clip.w)-1.);
    float correction=dot(delta,n)/max(.13,side);
    float stepLength=clamp(correction,-.54*estimate.w,.94*estimate.w);
    t=clamp(t+stepLength,.002,film?min(2.*estimate.w,2.):12.);
    float confidence=smoothstep(.19,.73,coverage)*smoothstep(.01,.32,side)*inFrame(uv);
    // A torn film occasionally covers a deeper part of the main
    // current. Never borrow that unrelated far wall for the film.
    float reach=film?min(.48,1.23*estimate.w):1.43;
    confidence*=1.-smoothstep(.06*reach,reach,abs(correction));
    if(confidence>.001)hit=mix(hit,vec4(n,t),confidence);
  }
  return vec4(hit.xyz*inversesqrt(max(.000001,dot(hit.xyz,hit.xyz))),hit.w);
}

// A ray beyond the critical angle remains in the sheet. Integrate the
// extra submerged path towards its next encounter with the curved skin.
// Repeated grazing bounces approach the diffuse colour of deep water.
vec3 escape(vec3 p,vec3 tangent,vec3 ray,vec4 farSide,float radius,float variance,bool immersed){
  vec3 n=farSide.xyz,hit=p+ray*farSide.w;
  float f=poolFresnel(dot(ray,n),ior);
  vec3 light=vec3(.0);
  if(f<.99999){
    vec3 outgoing=refract(ray,-n,ior);
    light=room(hit,outgoing);
    if(immersed){
      // The reflected ray leaves the far fold and can now see the
      // actual glazing. Integrate its angular footprint where the
      // critical angle stretches a pane into short flashes.
      float width=variance+.00067;
      float slot=glazing(hit,outgoing,width);
      if(slot>.0001){
        vec3 bands=vec3(slot);
#ifndef SMALL
        // The blue image closes at a smaller angle than the red.
        // Resolve the colour fringe only on the bright narrow source.
        float red=glazing(hit,refract(ray,-n,1.331),width);
        float blue=glazing(hit,refract(ray,-n,1.337),width);
        bands=mix(bands,vec3(red,slot,blue),.78);
#endif
        light=max(light,sunPower*bands*slotVisibility(hit));
      }
#ifndef SMALL
      light=max(light,fittings(hit,outgoing,variance,64.));
#endif
    }
    // The direct sun is a much smaller emitter than the whole slot.
    // Integrate its angular size over the unresolved far-side ripples.
    float d=max(.0,1.-dot(outgoing,sunDir));
    float blur=.00019+min(.004,.074*variance);
    if(d<9.*blur)light+=sunPower*lit(hit)*(.0011/blur)*exp(-d/blur);
  }
  // A second encounter has its own critical angle. If that ray is
  // trapped too, repeated bounces converge on the column's diffuse
  // radiance. There is no outgoing air ray to sample in that case.
  vec3 interior=deepWater;
  if(f>.032){
    vec3 r=reflect(ray,n);
    vec4 second=section(n,tangent,r,radius);
    float c=dot(second.xyz,r);
    float escapeFraction=1.-poolFresnel(c,ior);
    if(escapeFraction>.00001){
      vec3 outgoing=refract(r,-second.xyz,ior);
      vec3 back=room(hit+r*second.w,outgoing);
      vec3 transmitted=immersed?swimmerPath(back*(ior*ior),second.w):column(back,second.w);
      interior=mix(interior,transmitted,escapeFraction*smoothstep(.032,.071,f));
    }
  }
  // An immersed camera has a single air-to-water crossing. Apply
  // the radiance ratio only to rays which entered from the air.
  if(immersed)return mix(light*(ior*ior),interior,f);
  return column(mix(light,interior,f),farSide.w);
}

// The rescue line lies inside the moving volume. Its opaque geometry
// gives the entry-to-object distance before the second interface. A
// limited bend preserves continuity of the small articulated floats.
vec3 contents(vec3 color,vec3 p,vec3 v,vec3 ray,float radius,float path){
  vec3 probe=p+min(.19*path,.75*radius)*mix(-v,ray,.096);
  vec4 h=cubeVP*vec4(probe,1.);
  vec2 uv=projectUV(h);
  vec3 first=opaqueHit(uv);
  float d=dot(first-p,-v);
  float w=smoothstep(.0,.014,d)*(1.-smoothstep(.9*path,1.13*path,d))*inFrame(uv);
  if(w<.001)return color;
  vec3 bead=textureLod(cubeColor,uv,0.).rgb;
  return mix(color,column(bead,.22*d),w);
}

// Directional single scattering. A sun-facing fold transmits a beam
// into the interior at the water angle. Integrate along the measured
// refracted chord so the dark centre remains distinct from the torn lip.
vec3 backlit(vec3 light,vec4 farSide,vec3 p,vec3 ray,float focus,vec3 lamps){
  vec3 hit=p+ray*farSide.w;
  vec3 slot=slotCentre-hit;
  vec3 source=normalize(slot);
  float sky=slotVisibility(hit)*(.26+.82*min(1.,330.*max(.0,-source.z)/max(.01,dot(slot,slot))));
  float incidence=max(.0,dot(farSide.xyz,source));
  vec3 beam=refract(-source,farSide.xyz,1./ior);
  float axial=pow(clamp(dot(-ray,beam),.0,1.),5.);
  float strength=incidence*(.17+.83*axial);
  vec3 path=exp(-vec3(.33,.048,.023)*farSide.w);
  float depth=1.-exp(-.6*farSide.w);
  vec3 daylight=sunPower*vec3(.00064,.031,.061)*strength*(sky+.82*lit(hit));
  vec3 l=normalize(projectorOrigin-hit);
  float incidenceLamp=dot(farSide.xyz,l);
  if(incidenceLamp>.0){
    vec3 beamLamp=refract(-l,farSide.xyz,1./ior);
    float forward=pow(clamp(dot(-ray,beamLamp),.0,1.),5.);
    vec3 key=projectedLight(hit+.12*l);
    daylight+=key*vec3(.003,.118,.19)*incidenceLamp*(.22+.78*forward);
  }
  vec3 bounce=lamps*vec3(.039,.44,.56);
  return light*path+(daylight+bounce)*depth*(.27+focus);
}

// Air trapped just below a crest is carried along faster than the
// bubbles deeper in the wake. Sample both layers along the refracted
// path, not at the surface intersection. The changing separation on
// oblique rays keeps the foam from looking painted on the wave.
vec3 entrained(vec3 light,vec3 incident,vec2 q,vec2 drift,vec2 buoyancy,float depth,float foam,
               float pressure,float filament,float pixel,bool film){
  float gas=min(1.,foam+.24*pressure+float(film)*.17+.14*filament);
  if(gas<.03||depth<.003)return light;
  float lod=log2(max(.3,256.*pixel));
  vec2 shallow=q+.052*drift;
  vec2 deeper=q+min(.45,.41*depth)*drift;
  // A two per cent velocity deficit in the wake. The gravity term
  // changes direction as the support rotates beneath each parcel.
  deeper.x+=.74*travel+.07*sin(2.43*q.x+1.256637*q.y+1.5*time)+.22*inertia.y;
  deeper-=buoyancy*min(.34,.43*depth);
  vec4 body=textureLod(noiseMap,deeper*vec2(.115,.4),lod-.37);
  vec4 skin=textureLod(noiseMap,shallow*vec2(.37,1.1)+.14*body.gr,lod+.6);
  vec4 fine=textureLod(noiseMap,shallow*vec2(1.46,3.3)+.33*skin.gr,lod+1.56);
  float plume=.44*body.r+.26*skin.g+.18*fine.r+.12*skin.r;
  float fringe=abs(.65*skin.r+.35*fine.g-.55);
  float eddy=1.-smoothstep(.007,.055,fringe);
  float froth=smoothstep(.53,.76,plume+.18*(gas-.43)+.054*eddy);
  float pocket=.079+.93*froth+.28*eddy+.25*filament;
  float spark=.63+.86*skin.a+.38*fine.r;
#ifndef SMALL
  // Resolve individual entrained bubbles up close. Each has a dark
  // centre and a broken specular arc, with analytic edge filtering.
  if(pixel<.013){
    // Rotate the packing and entrain it in the two measured flow
    // scales. Scatter the positions independently of the filtered
    // foam map, whose narrow range would pin bubbles to a grid.
    vec2 cell=mat2(31.,-19.,21.,33.)*shallow+3.1*skin.rg+1.67*body.gr;
    vec3 h=fract(floor(cell).xyx*vec3(.1231,.1377,.1413));
    h+=dot(h,h.yzx+19.19);
    vec3 seed=fract((h.xxy+h.yzz)*h.zyx);
    float radius=.045+.279*seed.x*seed.x;
    vec2 centre=fract(cell)-.5-(seed.yz-.5)*(.96-1.92*radius);
    float d=length(centre),blur=.019+15.*pixel;
    float arc=(1.-smoothstep(.0,blur,abs(d-radius)))*min(1.,.069/blur);
    float cover=1.-smoothstep(radius-blur,radius+blur,d);
    float close=(1.-smoothstep(.004,.013,pixel))*smoothstep(.36,.61,plume+.17*(seed.x-.5));
    pocket+=close*(arc-.25*cover);
    spark+=close*arc*(1.25+4.1*smoothstep(.0,.12,centre.y));
  }
#endif
  float strand=1.-smoothstep(.0,.064,abs(body.g+.18*(skin.r-.5)-.53));
  float wake=smoothstep(.39,.72,body.r)*(.14+.86*strand)*min(1.,depth);
  float amount=max(.0,pocket)*gas*gas*(.56+.78*pressure)+.24*wake*gas;
  // On deceleration the fine air travels farther into the sheet
  // than the bright surface foam. Filter out its individual glints.
  float haze=(.035+.27*pressure)*gas*smoothstep(.25,.77,plume);
  float fog=1.-exp(-haze*min(depth,2.4));
  light=mix(light,incident*vec3(.56,.83,.95),fog);
  float density=1.-exp(-amount*(1.-exp(-15.*depth)));
  return mix(light,incident*spark,density);
}

void main(){
  vec3 p=waterPoint,v=normalize(eye-p),g=normalize(waterNormal);
  vec3 dx=dFdx(p),dy=dFdy(p);
  float pixel=sqrt(max(1.e-12,length(cross(dx,dy))));
  vec2 u=dFdx(waterUV),w=dFdy(waterUV);
  vec3 axis=(dx*w.y-dy*u.y)*sign(u.x*w.y-w.x*u.y);
  axis-=g*dot(g,axis);
  vec3 tangent=axis*inversesqrt(max(1.e-23,dot(axis,axis)));
  vec3 across=cross(g,tangent);
  bool film=waterChurn.y<.0,wet=!gl_FrontFacing;
  float radius=max(.001,abs(waterChurn.y)),foam=waterChurn.x;
  vec3 donor=deckNormal(sourceFace),receiver=deckNormal(targetFace);
  vec3 gravity=-normalize(mix(donor,receiver,inertia.x+.47*inertia.y));
  float load=dot(gravity,g);
  float front=1.-smoothstep(.0,.115,wave.x-waterUV.x);
  float landing=wave.z*smoothstep(.57,.97,waterUV.x);
  float drive=abs(inertia.y)*(.46+.35*load);
  float pressure=clamp(.43*front+.63*landing+drive,.0,1.);

  vec2 q=parcel();
  q.y+=.143*sin(1.66*q.x+1.256637*q.y)+.094*cos(2.71*q.x-.6283185*q.y);
  vec4 eddy=texture(noiseMap,q*vec2(.23,.8));
  vec4 grain=texture(noiseMap,q*vec2(1.13,3.45)+.13*eddy.rg);
  vec2 st=q*vec2(.073,.4)+.061*(eddy.gr-.5);
  st.y+=.052*sin(.97*q.x+1.256637*q.y);
  vec2 flute=texture(noiseMap,st).rg;
  float ridge=dot(flute,vec2(.58,.42))+.12*(eddy.g-.5)-.553;
  float width=.034+min(.052,.43*pixel);
  float filament=(1.-smoothstep(.0,width,abs(ridge)))*.034/width;
  float gleam=smoothstep(.44,.71,.49*eddy.a+.26*grain.a+.25*grain.g);
  float tension=.69+.61*foam+.76*pressure;
  vec2 roll=furrows(q+.18*flute,pixel,tension);
  vec2 slope=capillary(q*vec2(.57,1.),pixel,1.24+.87*tension);
  vec2 tilt=roll+slope*vec2(.61,1.);
  vec3 n=normalize(g-tilt.x*tangent-tilt.y*across);
  vec4 ellipse=vec4(.0);
  if(wet){
    n=-n;
    if(escapeReady>.001)n=windowNormal(n,v,pressure,ellipse);
  }
  n=normalize(n+v*max(.0,.012-dot(n,v)));
  float variance=dot(dFdx(n),dFdx(n))+dot(dFdy(n),dFdy(n));

  float sun=lit(p);
  vec3 slot=slotCentre-p;
  vec3 source=normalize(slot);
  float visible=slotVisibility(p);
  float sky=visible*min(1.,330.*max(.0,-source.z)/max(.01,dot(slot,slot)));
  float forward=pow(max(.0,dot(source,-v)),5.);
  vec3 delta=projectorOrigin-p;
  vec3 l=normalize(delta);
  vec3 key=projectedLight(p+.12*l);
  vec3 lamps=vec3(5.376,5.46,4.416)*.31831*
    (inertia.z*stripLight(p,g,v,sourceFace)+inertia.w*stripLight(p,g,v,targetFace));
  vec3 f=reflectance(dot(n,v),wet);
  vec3 r=reflect(-v,n);
  float focus=.76*flute.r*flute.r+1.7*filament+.41*foam;
  vec3 color;
  vec3 ray;
  vec3 bubbleTr=vec3(1.);
  float depth;
  if(wet){
    // The swimmer sees the other side of the current via internal
    // reflection. At normal incidence the nearer hall is also visible.
    vec4 other=innerFold(n,tangent,r,radius,ellipse,q,pixel);
    depth=length(eye-p);
    bubbleTr=exp(-vec3(.288,.079,.057)*depth);
    vec3 remote=escape(p,tangent,r,other,radius,variance,true);
    color=swimmerPath(remote,depth+other.w);
    if(f.g>.055){
      vec3 haze=backlit(vec3(.0),other,p,r,focus,lamps);
      color+=haze*bubbleTr*smoothstep(.055,.14,f.g);
    }
    ray=v;
  }else{
    ray=refract(-v,n,1./ior);
    // A peeled lamella initially has two almost parallel skins. The
    // round chord estimate applies only to the thick turbulent core.
    vec4 estimate=film?vec4(-g,2.*radius/max(.33,-dot(g,ray))):section(g,tangent,ray,radius);
    vec4 farSide=chord(p,ray,estimate,film);
    depth=farSide.w;
    vec3 through=escape(p,tangent,ray,farSide,radius,variance,false);
    through=backlit(through,farSide,p,ray,focus,lamps);
    through=contents(through,p,v,ray,radius,depth);
    vec3 silver=max(room(p,r),fittings(p,r,variance,64.));
    color=mix(through,silver,f)+specular(n,v,sun,variance)
      +key*projectorGlint(n,v,l,tangent,variance,dot(delta,delta));
  }

  vec2 drift=vec2(dot(ray,tangent),dot(ray,across));
  vec2 buoyancy=-vec2(dot(gravity,tangent),dot(gravity,across));
  float facing=max(.0,dot(g,source));
  float scatter=.35+.65*facing+1.14*forward;
  vec3 incident=vec3(.023,.065,.084)+lamps
    +vec3(.34,.55,.69)*sky*(.32+pressure+.71*foam)
    +sunPower*(.197*sun+.037*sky)*scatter
    +key*(.047+.19*max(.0,dot(g,l))+.33*pow(max(.0,dot(-v,l)),4.));
  // Pressure sorts the bubbles into streaks along the outside of
  // each accelerating fold. Air-rich streaks also scatter light on
  // the underside, where directly reflected skylight disappears.
  float lanes=smoothstep(.36,.71,flute.g+.17*(eddy.r-.5));
  float churn=foam+(.18+.34*pressure)*lanes*(.32+.68*filament+.43*gleam);
  color=entrained(color,incident*bubbleTr,q,drift,buoyancy,depth,churn,pressure,filament,pixel,film);

  // The aerated wake belongs to the internally reflected ray. Looking
  // out through Snell's window, only the near water column separates
  // the eye from the sharp image of the other basin.
  if(wet&&f.g<.99999){
    vec3 outgoing=refract(-v,n,ior);
    float d=max(.0,1.-dot(outgoing,l));
    float blur=.00033+min(.004,.094*variance);
    vec3 hot=key*(.006/blur)*exp(-d/blur);
    vec3 hall=windowLight(p,outgoing,dot(n,v));
    color=mix(swimmerPath((hall+hot)*(ior*ior),depth),color,f);
  }

  // Very small facets outrun the broad fold. Their moving image of
  // the clerestory is a fine hot edge, distinct from the diffuse air.
  if(!wet){
    vec3 micro=normalize(n-.62*(tangent*slope.x+across*slope.y));
    vec3 flash=reflect(-v,micro);
    float glint=visible*glazing(p,flash,variance);
    float edge=pow(1.-clamp(dot(v,n),.0,1.),3.);
    float pin=(.04+.87*gleam+.33*filament)*(.37+.63*edge);
    vec3 hot=sunPower*glint*pin;
    float skim=filament*smoothstep(-.34,.76,dot(g,source))*(.37+1.6*edge);
    color+=hot+incident*(skim*(.39+1.14*gleam)+edge*gleam);
  }
  result=vec4(clamp(color,vec3(.0),vec3(2048.)),.24);
}
`,Gn=`// A long-throw tungsten Fresnel on the opposite mechanical corner.
// Shadow coordinates remain stable as the motor pans the beam within
// a wider fixed lens. The free sheet casts a second, coloured shadow.
uniform sampler2D projectorDepth,curtainMap;
uniform mat4 projectorVP;
uniform vec3 projectorAxis;
uniform float projectorPower,hasCurtain;
const vec3 projectorOrigin=vec3(14.55,33.20,17.10);
const vec3 tungsten=vec3(1.,.579,.254);

float coneRadii(vec3 d){
  float cosAngle=dot(projectorAxis,d);
  return smoothstep(.918,.972,cosAngle)*(.35+.65*smoothstep(.958,.998,cosAngle));
}
vec3 curtain(vec3 uvz,float range){
  if(hasCurtain<.5)return vec3(1.);
  // Average only covered texels. A close receiver stays sharp while
  // a distant wall sees the finite diameter of the Fresnel lamp.
  vec4 field=textureLod(curtainMap,uvz.xy,smoothstep(12.,44.,range)*1.75);
  if(field.a<.001)return vec3(1.);
  vec3 path=field.rgb/field.a;
  float distanceBehind=range-path.x;
  float cut=field.a*smoothstep(.02,.43,distanceBehind);
  float lengthWet=clamp(distanceBehind,0.,path.y);
  vec3 transmitted=exp(-vec3(.385,.117,.086)*lengthWet)*path.z;
  return mix(vec3(1.),transmitted,cut);
}
vec3 projectedLight(vec3 p){
  vec3 delta=p-projectorOrigin;
  float d2=max(.02,dot(delta,delta));
  float invRange=inversesqrt(d2);
  float cone=coneRadii(delta*invRange);
  if(cone<.0001)return vec3(0.);
  vec4 q=projectorVP*vec4(p,1.);
  vec3 st=q.xyz/max(q.w,.001)*.5+.5;
  float stepSize=1./float(textureSize(projectorDepth,0).x);
  vec2 a=vec2(.33,.82)*stepSize,b=vec2(a.y,-a.x);
  vec4 z=vec4(textureLod(projectorDepth,st.xy+a,0.).r,textureLod(projectorDepth,st.xy-a,0.).r,
    textureLod(projectorDepth,st.xy+b,0.).r,textureLod(projectorDepth,st.xy-b,0.).r);
  float bias=.032/max(q.w*q.w,1.)+.000064;
  float light=dot(smoothstep(vec4(st.z-bias*1.75),vec4(st.z-bias*.43),z),vec4(.25));
  return tungsten*curtain(st,d2*invRange)*(light*projectorPower*cone/(d2+1.));
}
`,xa=`// Six 90° photographs taken at the hall centre. Project the ray onto
// the room, then sample that wall. Reflections stay on the pool coping
// when the viewer walks past a ladder or rounds a corner.
uniform sampler2D hallAtlas;
uniform float atlasReady;
vec3 envelope(vec3 from,vec3 ray,float rough){
  vec3 room=from-vec3(0.,18.,0.);
  vec3 start=clamp(room,vec3(-17.998),vec3(17.998));
  vec3 t=(18.-sign(ray)*start)/max(vec3(.00001),abs(ray));
  float d=min(t.x,min(t.y,t.z));
  vec3 hit=start+ray*d;
  float col;
  vec2 plane;
  if(d==t.x){col=0.;plane=vec2(sign(ray.x)*hit.z,hit.y);}
  else if(d==t.y){col=1.;plane=vec2(hit.x,sign(ray.y)*hit.z);}
  else{col=2.;plane=vec2(-sign(ray.z)*hit.x,hit.y);}
  float side=d==t.x?ray.x:d==t.y?ray.y:ray.z;
  vec2 rect=vec2(col,step(.0,side));
  float dim=float(textureSize(hallAtlas,0).x)/3.;
  float lod=clamp(log2(max(1.,rough*rough*dim*.48)),.0,4.65);
  float margin=exp2(lod)*.85/max(1.,dim);
  // The probe contains the mosaic and the real lamp rows, seen from
  // the centre. Bend the sample within the *current* water footprint,
  // including the exposed band of wall as the donor empties.
  int face=d==t.x?(side<0.?1:3):d==t.y?(side<0.?0:5):(side<0.?2:4);
  float drop=-levels[face];
  vec2 slope=d==t.x?vec2(sign(side)*ray.z,ray.y):d==t.y?
    vec2(ray.x,sign(side)*ray.z):vec2(-sign(side)*ray.x,ray.y);
  vec2 surface=plane+slope*(drop/max(.025,abs(side)));
  vec2 roomEdge=vec2(12.5,8.)-max(abs(surface),abs(plane));
  float c=smoothstep(.01,.12+1.44*rough,min(roomEdge.x,roomEdge.y));
  float ripple=.0;
  if(c>.001){
    vec2 q=surface+vec2(float(face)*2.14,1.54);
    vec2 bend=sin(4.2*q+vec2(-1.73,2.24)*time+sin(q.yx*2.8+time))
      +.35*sin(10.54*q.yx+vec2(3.44,-3.54)*time);
    float h=clamp(2.6-drop,.0,2.6);
    ripple=c*min(1.,1.37*h)*(1.-rough);
    plane+=bend*(.052+.118*wave.y)*h*ripple;
    lod=min(4.65,lod+.55*ripple);
  }
  vec2 uv=(rect+clamp(plane/36.+.5,margin,1.-margin))/vec2(3.,2.);
  vec3 radiance=textureLod(hallAtlas,uv,lod).rgb;
  float glancing=pow(max(.0,1.-abs(side)),5.);
  radiance=mix(radiance,radiance*vec3(.48,.91,.95)+vec3(.001,.013,.017)
    +glancing*vec3(.05,.036,.019),ripple);
  if(c<.99){
    vec2 delta=abs(abs(plane)-vec2(3.2,10.45))-vec2(.74,.14);
    delta.x=abs(min(abs(plane.x)-3.2,9.6-abs(plane.x)))-.74;
    float w=.08+rough*rough*3.;
    float tube=1.-smoothstep(-w,w,max(delta.x,delta.y));
    radiance*=max(.0,1.+tube*(bankPower[face]-1.));
  }
  if(hit.z< -17.96){
    float w=.089+rough*rough*6.;
    vec2 border=abs(hit.xy-vec2(10.5,16.605))-vec2(6.,.44);
    float line=1.-smoothstep(-w,w,max(border.x,border.y));
    radiance+=vec3(21.,12.5,5.26)*line/(1.+3.6*w);
  }
  return radiance;
}
`,ya=`uniform sampler2D poolFlux;
uniform vec4 sheetStart,sheetEnd;
uniform vec3 sheetFirst,sheetLast;
uniform float gi;

// Each half of the suspended stream subtends a finite solid angle.
// Spread its reflection by the GGX slope variance as the tiles dry.
// The off-screen continuation of the ceramic bed only needs diffuse.
vec3 sheetSource(vec4 center,vec3 flux,vec3 p,vec3 n,vec3 r,vec3 diffuse,vec3 spec,float variance){
  vec3 d=center.xyz-p;
  float d2=dot(d,d),radius2=max(.04,center.w);
  float inv=inversesqrt(max(.01,d2));
  float height=dot(n,d);
  float cosine=clamp(height*inv,.0,1.);
  float axial=max(.0,dot(r,d));
  float width=radius2+variance*d2;
  float blur=width+max(.0,d2-axial*axial);
  float visible=clamp(.5+.5*height*inversesqrt(radius2),.0,1.);
  return flux*(diffuse*(cosine/(d2+radius2))+spec*(visible*axial*inv*width/(blur*blur)));
}
vec3 sheetReturn(vec3 p,vec3 n,vec3 r,vec3 diffuse,vec3 spec,float rough){
  if(gi<.001||hasCurtain<.5)return vec3(0.);
  float variance=rough*rough;
  variance*=variance;
  return gi*(sheetSource(sheetStart,sheetFirst,p,n,r,diffuse,spec,variance)
            +sheetSource(sheetEnd,sheetLast,p,n,r,diffuse,spec,variance));
}

// The two recessed rows stay on during a relay change. The light
// returned by the moving surface also sees the switched tube bank,
// the slot and the moving projector. Count only the concentrated part
// of that return above the broad field already present in the bake.
vec3 focusedBed(vec3 dry,vec3 diffuse,vec3 flux,float depth,float bank,float directed){
  vec3 tr=exp(-vec3(.69,.17,.148)*depth);
  vec3 fold=clamp(flux-.74,.0,5.25);
  float drive=.56+.25*bank+.46*clamp(directed,.0,1.);
  vec3 light=vec3(.003,.028,.034)+vec3(.060,.208,.22)*fold;
  // Submerged enamel loses most of its dry lobe. The lane ink absorbs
  // the same focused light as the tiles, leaving the water column alone.
  return (.30*dry+diffuse*light*drive)*tr+vec3(.001,.009,.013)*(1.-tr);
}

// st is in metres on the receiver. The ray pass follows the nominal beam
// to a 2.5 m deep bed. Reintroduce the unfocused light on shallow tiles.
// Two long, area-preserving shears break up repeats over the 36 m span.
vec3 renverseFocus(vec2 st,float distance){
  float depth=max(0.,distance);
  float tide=.34+.16*wave.y;
  st.x+=tide*sin(.65*st.y+.17*time);
  st.y+=tide*sin(.54*st.x-.14*time);
  vec2 dx=dFdx(st),dy=dFdy(st);
  float footprint=max(dot(dx,dx),dot(dy,dy));
  float disc=.0045*depth;
  float texels=float(textureSize(poolFlux,0).x)/7.5;
  float lod=.5*log2(max(1.,max(footprint,disc*disc)*texels*texels));
  vec3 gain=textureLod(poolFlux,st/7.5,min(5.,lod)).rgb;
  float resolved=1.-smoothstep(4.,6.,lod);
  return mix(vec3(1.),gain,resolved*smoothstep(.02,2.32,depth));
}
`,oa=`
precision highp float;
in vec3 waterNormal;
out vec4 result;
void main(){
  result=vec4(normalize(waterNormal),1./gl_FragCoord.w);
}`;function Go(e,a,n){const t=He(1,1,!0);t.texture.name="La Renverse · dos de la vague";const f=new Bn,c=new va,l={...e,waterFace:U(0),waterFrame:U(rn(0)),waterBack:U(t.texture),waterMirrorInv:U(new rt)},i=a?`#define SMALL
`:"";function o(q,b,y=bt,F=aa){const D=ot(F,i+b,l,{side:y});return D.name="La Renverse · "+q,D}const d=Fa+`
`+Eo.replace("#include <envelope>",xa).replace("#include <projector>",Gn),p=e.mirrorDepth?`#define MIRROR_DEPTH
`:"",h=e.laneFrames?`#define LANES
`:"",u=o("six bassins",p+h+d+ya+No),m=`#define BRIDGE
`+aa,v=o("la traversée",`#define BRIDGE
`+d+_o,bt,m),z=o("interface arrière",oa,Rn),w=o("volume immergé",oa,Rn,`#define COVER
`+m);w.colorWrite=!1;const s=[u,v,z,w],x=new Ka,r=a?null:n.basins.map(zo);n.basins.forEach((q,b)=>{const y=new et(q,u),F=rn(b);y.onBeforeRender=()=>{l.waterFace.value=b,l.waterFrame.value=F},x.add(y)});const g=new et(n.bridge,v);function k(q,b){if(e.escapeReady.value<.999||e.below.value<1||!n.bridge.drawRange.count)return!1;g.material=w;try{q.render(g,b)}finally{g.material=v}return!0}function P(q,b,y,F,D){const W=q.autoClear,L=q.autoClearDepth;f.setFromProjectionMatrix(e.cubeVP.value);const E=F?.reach!==0&&n.bridge.drawRange.count>0&&f.intersectsObject(g);if(r)for(let H=0;H<r.length;H++)x.children[H].visible=!D||r[H](f);try{if(E){const B=Math.min(1,(a?512:1152)/Math.max(y.width,y.height));t.setSize(Math.ceil(y.width*B),Math.ceil(y.height*B));const I=q.getClearAlpha();q.getClearColor(c);try{q.setClearColor(0,0),q.autoClear=q.autoClearDepth=!0,g.material=z,q.setRenderTarget(t),q.render(g,b)}finally{g.material=v,q.setClearColor(c,I)}}e.mirrorDepth&&e.mirrorFace.value>=0&&l.waterMirrorInv.value.copy(e.mirrorVP.value).invert(),q.autoClear=!1,q.setRenderTarget(y);const H=E&&e.escapeReady.value>0;H&&q.render(g,b),q.render(x,b),E&&!H&&q.render(g,b)}finally{q.autoClear=W,q.autoClearDepth=L}}function j(){t.dispose();for(const q of s)q.dispose()}return{draw:P,dispose:j,warm:s,passes:q=>[[t,[On(g,z)]],[q,[...x.children,g]]],cover:k,coverage:On(g,w)}}const Oo=`precision highp float;
precision highp int;
in vec3 position;
in vec4 launch,axis,outward,release;
uniform mat4 projectionMatrix,viewMatrix,cubeSunVP;
uniform vec3 sunDir,sunPower,sprayGravity;
uniform float time,below,sprayDensity;
uniform float bankPower[6];
uniform vec4 inertia;
uniform int sourceFace,targetFace;
uniform sampler2D cubeColor,cubeSun;
out vec2 uv;
flat out vec4 shape,flux;
flat out vec3 glint;

vec3 random3(vec3 p){
  p=fract(p*vec3(.1031,.1030,.0973));
  p+=dot(p,p.yxz+33.33);
  return fract((p.xxy+p.yxx)*p.zyx);
}

// Position of the closest fluorescent fitting, crossing to the next
// bank at the midpoint of a bay. Used for the small silver reflections.
vec3 nearestTube(int face,vec3 p){
  p.y-=18.;
  bool horizontal=face==0||face==5;
  bool side=face==1||face==3;
  float u=side?p.z:p.x,w=horizontal?p.z:p.y;
  u=6.4*clamp(floor(u/6.4)+.5,-1.5,1.5);
  w=w<0.?-10.45:10.45;
  float plane=face<=2?-17.96:17.96;
  vec3 lamp=horizontal?vec3(u,plane,w):side?vec3(plane,w,u):vec3(u,w,plane);
  return lamp+vec3(0.,18.,0.);
}

void main(){
  gl_Position=vec4(3.,3.,1.,1.);
  float mode=launch.w;
  bool dust=mode==0.,mist=mode==1.||mode==9.,burst=mode==2.,peel=mode==3.;
  bool swash=mode==5.,collar=mode==6.,drain=mode==7.,deck=mode==8.,wake=mode==10.;
  bool air=mode==4.||collar||wake,shed=mode==11.;
  float id=axis.w,i=position.z;
  if(mist&&i>=10.)return;
  vec3 seed=random3(vec3(id,i,.269));
  vec3 frame=random3(vec3(id,1.37,6.78));
  vec3 p=launch.xyz,n=axis.xyz,d=outward.xyz;
  float power=release.y;
  float alpha=outward.w*(air?below:1.-below);
  vec3 crosswise=normalize(cross(n,d));
  float radius=.0038+.015*seed.x*seed.x;
  float age=0.;
  vec3 motion=vec3(0.);
  bool froth=false,hiss=shed&&seed.x<.082;
  if(dust){
    // Suspended lint in the narrow band of the north clerestory.
    p=vec3(4.57+11.83*seed.x,34.6+.64*(seed.y-.5),-17.99)
       -sunDir*(1.31+40.*seed.z);
    p+=vec3(.081,.097,.133)*sin(time*vec3(.32,.61,.39)+i+frame*6.28);
    alpha*=.29;
    radius=.0017+.004*frame.z;
  }else if(air){
    // Buoyancy opposed to the instantaneous vector of gravity as the
    // tumble progresses. Bubbles in a wall bath rise towards that face's
    // free surface. Air entrained in the bridge rolls around its axis.
    float cycle=time*(.42+.23*frame.x+(wake?.08:.21))+frame.y+.79*seed.z;
    age=fract(cycle);
    float phase=seed.y*6.283185+age*(1.96+frame.x*2.3);
    float wobble=sin(phase*3.+.7*id);
    vec3 radial=d*cos(phase)+crosswise*sin(phase);
    if(wake){
      float debt=(1.-age)*(1.-age*.4)*release.w;
      p+=-n*debt+d*((seed.z-.5)*1.33+age*(.15+.74*power))+
          crosswise*((seed.y-.5)*1.26+(.043+power*.13)*wobble);
      radius=.00123+(.0042+.0053*power)*seed.x*seed.x*seed.x;
      alpha*=.81+.19*wobble;
    }else if(collar){
      p+=n*((seed.z-.5)*.69)+radial*(.086+(.048+.15*seed.x)*age)
         -sprayGravity*(age*age*(.12+.29*seed.z));
      radius=.00145+.0054*seed.x*seed.x*seed.x;
      alpha*=1.13;
    }else{
      float spread=.23+.82*age*age;
      p+=n*((seed.z-.5)*2.48+.25*age)+
         spread*(d*(seed.y-.5)+crosswise*(seed.x-.5))-
         sprayGravity*(age*age*(.21+.83*seed.z));
      p+=.036*sin(vec3(6.2,5.3,4.7)*age+seed.z*4.3+id);
      radius=.00131+.0084*seed.x*seed.x*seed.x;
    }
    alpha*=smoothstep(.0,.16,age)*(1.-smoothstep(.76,1.,age));
  }else{
    vec3 force,vel;
    float life;
    vec3 split=random3(vec3(id,i,6.87))-.5;
    if(shed){
      // Thin strings detach from successive folds of the belly.
      // Aerated water atomizes immediately, while the heavy beads
      // retain the sideways momentum and separate along the parabola.
      age=time-release.x-.046*seed.z;
      life=age/(hiss?.49:.51+.76*seed.x);
      if(age<=0.||life>=1.)return;
      float width=.083+.71*(1.-seed.x);
      p+=width*(split.y*n*1.44+split.z*crosswise);
      vel=n*(release.w*(.93+width*split.x*.33))+
        d*(.82+1.94*power+width*split.y*2.6)+crosswise*(width*split.z*4.93+.91*(frame.z-.5));
      force=9.81*sprayGravity;
      radius=.00138+.008*seed.x*seed.x+.014*smoothstep(.963,1.,seed.x);
      alpha*=.83;
    }else if(peel){
      // Advect tangentially with the mesh. Keep only the difference in
      // velocity here, then restore the full velocity for the shutter.
      float period=.56+.31*frame.x;
      float cycle=time/period+frame.y+seed.z*.84;
      float t=fract(cycle);
      vec3 pulse=random3(vec3(id,floor(cycle),.684));
      age=t*period;life=t;
      froth=seed.y<.11*power;
      p+=1.54*split.x*n+.36*split.y*crosswise+.128*split.z*d;
      vel=d*(.56+1.21*power+.93*pulse.x+.63*seed.z)+crosswise*(pulse.y-.5+split.z)
          -n*(.071+.13*seed.x)*release.w;
      force=3.67*sprayGravity-1.98*d;
      alpha*=froth?.35:.69;
    }else{
      // At launch the spray splits into a heavy reflux and a fine fan
      // which retains most of the tangential momentum. The release point
      // is fixed in space even if the water below it has already fallen.
      float edge=deck||swash||mode==9.?1.:0.;
      age=time-release.x-.044*seed.z;
      float duration=mist?(mode==9.?1.12:1.66):swash?.57:deck?.83:drain?1.14:1.48;
      life=age/(duration*(.73+.27*seed.x));
      if(age<=0.||life>=1.)return;
      froth=!mist&&seed.y<(edge>.5?.063:.15);
      float pressure=power*(.58+.73*frame.x);
      float recoil,travel;
      if(edge>.5){
        // Tile impact. The underside strikes the gutter and rebounds
        // away from it while the crest sails past towards the deck.
        recoil=.83+2.72*pressure+.51*min(1.85,release.w);
        travel=.34+1.47*power+.58*release.w;
        p+=crosswise*(split.x*1.59)+d*(split.z*.39);
        if(seed.x<.16)travel*=-.73;
        alpha*=swash?.57:.73;
      }else{
        float shock=release.w;
        float hi=max(.0,dot(d,normalize(vec3(10.5,34.6,-18.)-launch.xyz)));
        float fan=power*power*(.27+.73*hi);
        recoil=(drain?3.6:4.64)+2.8*frame.z+3.04*shock;
        travel=(1.71+5.34*frame.y+4.74*shock)*(.44+.64*pressure)
              +(6.3+11.8*shock)*fan*(.27+.81*frame.y);
        // During intake the fast skin turns towards the moving sheet.
        // Its base entrains water and peels a smaller fan back out.
        if(release.z==0.)travel*=mix(-.41,.72,smoothstep(.12,.79,frame.z));
        p+=crosswise*(split.x*.93)+d*(split.z*.31);
        alpha*=.56+.39*frame.y;
      }
      float gain=(.49+.53*seed.z+.39*split.x)*(froth?.71:1.);
      float curl=.68*sin(dot(launch.xyz,vec3(1.08,1.67,-1.28))+2.63*release.x);
      vel=n*(recoil*gain)+d*(travel*(gain+.36*split.z))+
          crosswise*(frame.z-.5+split.y*1.33+curl)*mix(5.2,2.4,edge);
      if(mist){
        // The finest suspension slows and curls upwards, hanging over
        // the wet deck after its much denser parent wave has departed.
        force=n*.37+crosswise*(frame.y-.5)*2.4+d*.63;
        vel*=mode==9.?.44:.67;
      }else{
        force=-9.81*n;
        // A drop free of the donor lip curves into the receiving field.
        if(drain)force=mix(force,9.81*sprayGravity,.41*inertia.x);
      }
    }
    alpha*=smoothstep(.0,.048,life)*(1.-smoothstep(.64,1.,life));
    float k=mist||hiss?3.25:.31+1.38*(1.-seed.x);
    vec3 terminal=force/k;
    float drag=exp(-age*k);
    p+=terminal*age+(vel-terminal)*((1.-drag)/k);
    motion=terminal+(vel-terminal)*drag;
    if(peel)motion+=release.w*n;
    else if(!mist&&!shed)alpha*=smoothstep(-.082,.069,dot(p-launch.xyz,n));
    if(mist){
      p+=(.23+.38*age)*sin(1.51*time+p.zxy*.96+seed*6.28+id);
      radius=(.13+.34*seed.y+.42*age)*(mode==9.?.63:1.);
      alpha*=mode==9.?.018:.079;
    }else if(hiss){
      radius=.074+.101*seed.y+.47*age;
      alpha*=.042;
    }else if(froth){
      radius=(.029+.071*seed.x+.056*age)*(peel?.42:deck||swash?.41:1.);
      alpha*=1.-smoothstep(.26,.84,life);
    }
    if(swash||deck)radius*=.48;
  }
  vec3 center=(viewMatrix*vec4(p,1.)).xyz;
  if(center.z>-.045||alpha<.0008)return;
  float dist=length(center);
  float pixel=-2.*center.z/(projectionMatrix[1][1]*float(textureSize(cubeColor,0).y));
  float w=max(radius,pixel*(dust?.67:air?1.04:shed||swash||deck?.88:.84));
  float coverage=radius/w;
  float near=mist||hiss?smoothstep(1.6,6.4,dist):
    air?smoothstep(.073,.31,dist):smoothstep(.19,froth?4.63:1.18,dist);
  alpha*=near*min(1.35,sprayDensity*(dust?coverage:sqrt(coverage)));
  if(air)alpha*=(.74+.25*seed.y)*exp(-.078*dist);
  if(alpha<.0008)return;
  vec3 v=-center/dist;
  vec3 light=mat3(viewMatrix)*sunDir;
  vec3 slot=normalize((viewMatrix*vec4(10.5,34.6,-18.,1.)).xyz-center);
  vec2 projected=p.xy+sunDir.xy*((p.z+18.)/max(.001,-sunDir.z));
  vec2 apertureEdge=abs(projected-vec2(10.5,34.605))-vec2(5.98,.395);
  float shaft=1.-smoothstep(-.07,.07,max(apertureEdge.x,apertureEdge.y));
  if(shaft>.001){
    // Use the same occluding piers and recessed mullions as the wet
    // tiles. Most of the room never needs a shadow lookup.
    vec3 uvz=(cubeSunVP*vec4(p,1.)).xyz*.5+.5;
    float blocker=textureLod(cubeSun,uvz.xy,0.).r;
    shaft*=smoothstep(-.00047,.00012,blocker-uvz.z+.00036);
  }
  float facing=max(.0,dot(-v,slot));
  float rim=facing*facing*facing;
  float upLight=clamp(dot(d,normalize(vec3(10.5,34.6,-18.)-p))+.21,0.,1.);
  float lift=smoothstep(.67,5.6,dot(d,p-launch.xyz));
  float bounce=(burst||mist)?(.14+(.57+2.72*lift)*upLight*upLight):.17;
  float sun=shaft*1.62+bounce*(.41+1.53*rim);
  vec3 warm=vec3(1.,.67,.32)+min(vec3(1.8),sunPower*.083);
  vec3 rgb=vec3(.28,.51,.58)+sun*warm;
  // Let the running light on the two live walls appear in each lens.
  float bank=release.z;
  int face=bank<0.?int(-bank-1.):bank<.5?sourceFace:targetFace;
  vec3 deltaLamp=nearestTube(face,p)-p;
  float lamp=(bank<0.?bankPower[face]:mix(inertia.z,inertia.w,bank))/
             (1.+.0058*dot(deltaLamp,deltaLamp));
  vec3 fluorescent=vec3(.68,1.,1.28)*lamp;
  vec3 lampRay=mat3(viewMatrix)*normalize(deltaLamp+vec3(.0001));
  rgb+=fluorescent*(.72+2.78*max(.0,dot(-v,lampRay)));
  if(peel)rgb+=vec3(.14,.21,.26)+.59*warm*upLight;
  if(shed)rgb+=vec3(.13,.31,.39)+(.17+.28*seed.x)*warm;
  if(dust)rgb=warm*(.19+shaft*1.38);
  if(air)rgb=vec3(.37,.81,.88)+warm*(.22+.43*seed.y+.75*shaft)+1.82*fluorescent;
  if(mist){
    vec3 aperture=normalize((viewMatrix*vec4(10.5,34.6,-18.,1.)).xyz);
    float angle=length(v+aperture);
    vec3 arc=(vec3(angle)-vec3(.304,.278,.255))*40.;
    rgb+=3.18*upLight*exp(-arc*arc)*vec3(.97,.92,1.46);
  }
  vec3 velocity=mat3(viewMatrix)*motion;
  vec2 delta=velocity.xy-center.xy*(velocity.z/center.z);
  float speed=length(delta);
  vec2 along=speed>.0001?delta/speed:vec2(0.,1.);
  vec2 across=vec2(along.y,-along.x);
  float h=w;
  if(mist||hiss)h*=1.17;
  else if(froth)h=w+min(.0061*speed,w*.81);
  else if(air)h*=1.-.18*seed.x;
  else h+=min((shed?.004:.0056)*speed,w*(shed?1.68:2.1));
  if(!air)alpha*=mix(w/h,sqrt(w/h),.55);
  center.xy+=position.x*w*across+position.y*h*along;
  gl_Position=projectionMatrix*vec4(center,1.);
  vec3 spec=normalize(v+mix(mix(slot,light,.46),lampRay,smoothstep(.11,.68,lamp)*(1.-shaft)));
  glint=vec3(dot(across,spec.xy),dot(along,spec.xy),spec.z);
  flux=vec4(rgb,alpha);
  shape=vec4(dust?0.:mist||hiss?1.:froth?2.:air?3.:4.,seed.z,age,coverage);
  uv=position.xy;
}
`,$o=`precision highp float;
in vec2 uv;
flat in vec4 shape,flux;
flat in vec3 glint;
uniform sampler2D noiseMap,cubeColor;
out vec4 result;

void main(){
  float r2=dot(uv,uv);
  if(r2>=1.)discard;
  vec3 rgb=flux.rgb;
  float alpha=flux.a,kind=shape.x,seed=shape.y,age=shape.z;
  if(kind==0.){
    alpha*=(1.-r2)*(1.-r2);
  }else if(kind<=2.){
    // Pin the small eddies to the travelling parcel. As a breaking lip
    // stretches, a warped finer band opens holes in the outer skin.
    vec2 st=seed*vec2(7.4,5.39)+uv*vec2(.29,.24)-age*vec2(.034,.097);
    vec4 a=texture(noiseMap,st);
    vec4 b=texture(noiseMap,st*1.87+.068*a.gr+.037*age);
    float foam=.31*a.g+.28*b.g+.22*b.a+.19*a.r;
    float feather=1.-smoothstep(.06,1.,r2);
    if(kind==1.){
      alpha*=feather*feather*smoothstep(.16,.77,foam-.21*r2);
      rgb*=.37+.58*a.r;
    }else{
      float bead=smoothstep(.51,.91,a.a+.23*(b.r-.5));
      float strip=abs(uv.x+.73*(a.r-.5)+.37*(b.g-.5));
      float wall=1.-smoothstep(.03,.61,strip*(1.-.36*uv.y));
      float split=smoothstep(.29,.71,foam+.19*wall-.18*r2);
      // Stretch the collapsing membrane along the direction of throw.
      // The rolled edge remains bright after the central film tears.
      float rib=1.-smoothstep(.025,.154,abs(strip-.19-.14*uv.y));
      alpha*=feather*(.055+.46*bead+.76*split+.31*rib);
      rgb*=.31+.54*wall+1.27*bead+.51*rib+2.73*smoothstep(.58,.87,foam);
    }
  }else{
    // A resolved air-water boundary has a dark inner lens, a strongly
    // reflecting outer annulus and a sharp solar image on the wet skin.
    // Integrate these into one point of light for subpixel beads.
    vec3 n=vec3(uv,sqrt(1.-r2));
    float shine=pow(max(0.,dot(n,glint)),91.);
    float pin=pow(seed,12.);
    float visible=shape.w*smoothstep(.06,.25,.097/max(.0001,fwidth(uv.x)));
    vec3 wet=rgb;
    float cover=1.;
    if(kind==3.){
      float critical=smoothstep(.515,.603,r2);
      float silver=1.-smoothstep(.0,.088,abs(r2-.65));
      float pinhole=pow(max(0.,dot(n,normalize(vec3(-glint.xy,.82)))),81.);
      // Only a short arc catches the skylight. Let the rest transmit
      // the surrounding pool, especially against the bright surface.
      float arc=dot(n.xy,normalize(glint.xy+vec2(.0001)));
      float gleam=smoothstep(.02,.87,arc+.42*(seed-.5));
      float crescent=silver*gleam;
      wet*=.042+critical*(.065+.19*gleam)+silver*.096+1.24*crescent;
      wet+=vec3(1.,.9,.69)*(8.1*shine+2.18*pinhole);
      cover=.12+.22*critical+.11*silver+.24*gleam+.84*shine+.41*pinhole;
      rgb*=.69+3.52*pin;
    }else{
      float rim=1.-smoothstep(.0,.212,abs(r2-.69));
      float arc=smoothstep(-.16,.72,dot(n.xy,normalize(glint.xy+vec2(.0001))));
      float reflection=rim*(.17+.83*arc);
      wet*=.096+.79*reflection+6.1*shine;
      if(visible>.48){
        vec2 st=gl_FragCoord.xy/vec2(textureSize(cubeColor,0));
        vec3 lens=textureLod(cubeColor,st-.006*n.xy,0.).rgb;
        wet=mix(wet,min(lens,vec3(4.)),.62*(1.-reflection)*(1.-shine));
      }
      cover=.13+.38*reflection+.83*shine;
      rgb*=.49+3.94*pin;
    }
    rgb=mix(rgb,wet,visible);
    alpha*=mix(1.-r2,cover,visible)*(1.-smoothstep(.77,1.,r2));
  }
  result=vec4(min(rgb,vec3(32.)),min(alpha,1.));
}
`,{sin:Se,cos:dt,PI:an,floor:Dn,min:ra,sqrt:xn,abs:Zt}=Math,Yt=an*2,Te=e=>e-Dn(e),Me=e=>e<=0?0:e>=1?1:e*e*(3-2*e),Ho=1,Xo=2,Zo=3,Yo=4,ia=5,Ko=6,sa=7,la=8,ca=9,Qo=10,Jo=11,da=24,qt=42,Rt=16;function er(e,a=!1,n){const t=new Un,f=[],c=[],l=a?24:40;for(let R=0;R<l;R++){const T=R*4;f.push(-1,-1,R,1,-1,R,-1,1,R,1,1,R),c.push(T,T+1,T+2,T+2,T+1,T+3)}t.setIndex(c),t.setAttribute("position",new Qa(f,3));const i=16,o=a?13:25,d=a?6:11,p=a?6:12,h=a?181:378,u=a?34:68,m=a?333:748,v=a?83:156,z=a?4:8,w=o+d+6*p+z,s=i+w*qt+h+u+m+v*6,x=new Float32Array(Rt*s),r=new Ja(x,Rt).setUsage(dn);for(const[R,T]of["launch","axis","outward","release"].entries())t.setAttribute(T,new eo(r,4,R*4));const g=new Le,k=new fn,P=new Bn,j=new rt,S=ot(Oo,$o,{...e,sprayGravity:U(g),sprayDensity:U(a?1.53:1)},{transparent:!0,depthWrite:!1,depthTest:!0,side:bt,forceSinglePass:!0,blending:ro,blendSrc:oo,blendDst:ao,blendSrcAlpha:no,blendDstAlpha:to});S.name="La Renverse · embruns";const q=new et(t,S);q.frustumCulled=!1;const b={},y={},F={},D={},W={},L={},E={},H={reach:1,open:1};let B=0,I=x;function V(R,T,A,Z,oe,G,de,ne,fe,se,me,le,Q=0,X=0,pe=-1,be=0){let re=B;I[re++]=Z,I[re++]=oe,I[re++]=G,I[re++]=R,I[re++]=de,I[re++]=ne,I[re++]=fe,I[re++]=T,I[re++]=se,I[re++]=me,I[re++]=le,I[re++]=A,I[re++]=Q,I[re++]=X,I[re++]=pe,I[re++]=be,B=re}function K(R,T,A){const Z=T?R.from:R.to,oe=pt[Z],G=R.phase*30,de=T?R.strength*Me(R.reach/.048):R.impact;if(de<.004)return;const ne=Me(T?(G-21.2)*.83:(G-21.2)*3.1),fe=T?1-Me((G-9.37)/2.3)+ne*Me((G-24.65)*.63):1-Me((G-14)/.92)+.42*ne,se=T?0:Me((G-21.25)/.54);Object.assign(H,R),H.reach=H.open=1,wt(H,T?0:1,b);const me=T?d:o;for(let le=0;le<me;le++){const Q=A+le,X=le%4===0?an*Te(Q*.63321):Yt*Te(Q*.381966),pe=dt(X),be=Se(X),re=5*X+2.45*R.time+.83*dt(7*X-2.8*R.time),$=.5+.5*Se(re),ve=Me(.48*be+.21*pe+.96*$-.16),xe=se*(le%5===0?.08:.36+.63*Te(7.917154*Q)),C=(.968+.31*Te(9.37*Q)+.32*($-.23)+.11*Se(3*X+1.63*R.time))*(1-xe);Jt(b,C*pe,C*be,y),At(Z,y.x,y.y,y.z,F);const M=R.levels[Z]+en(R,Z,F.x,F.z)+.046;yt(Z,F.x,M,F.z,y);const _=X+.185*dt(re)+.169*Se(2*X)+.12*Se(Q*4.76)+xe*(an+.95*Se(Q*1.361)),Y=dt(_),ee=Se(_),ie=b.rx*Y+b.ux*ee,ce=b.rz*Y+b.uz*ee,ze=b.ry*Y+b.uy*ee,ye=(.12+.34*$+.54*ve)*(1-.29*xe),je=le%9===0?Ho:T?sa:Xo;V(je,Q,de*(.16+.84*ye*ye),y.x,y.y,y.z,oe[0],oe[1],oe[2],ie,ze,ce,R.time,ye,T?0:1,fe)}}function te(R,T){for(let A=0;A<6;A++){const Z=pt[A],oe=A===R.from?0:A===R.to?1:-1,G=R.path.drift[A],de=R.levels[A];if(!(de<-.95))for(let ne=0;ne<p;ne++){const fe=T+ne+A*p,se=Te(fe*.754877+.96)-.5,me=Te(fe*.56984+.12)-.5,le=ne%3!==2,Q=ne%3===0,X=Q?Math.sign(se)*(11.56+.39*Zt(se)):24.1*se,pe=le&&!Q?Math.sign(me)*(7.06+.39*Zt(me)):14.89*me,be=en(R,A,X,pe),re=Me(le?(be+de-.062)/.46:(be-.154)/.28);if(re<.012)continue;Xn(R,A,X,pe,L);const $=L.x+(le?Q?Math.sign(X)*1.29:0:G.x*.42),ve=L.z+(le?Q?0:Math.sign(pe)*1.29:G.z*.42),xe=xn($*$+ve*ve);if(xe<.01)continue;yt(A,$/xe,18,ve/xe,D),yt(A,X,be+de,pe,y);const C=le?fe%7===0?ca:la:ia;V(C,fe,re,y.x,y.y,y.z,Z[0],Z[1],Z[2],D.x,D.y-18,D.z,R.time,ra(1,be),oe<0?-A-1:oe,xe)}}}function J(R,T){if(!(R.reach<.094))for(let A=0;A<z;A++){const Z=A%4===0?.16:1,oe=Z*(Te(.64582371*(T+A))-.5),G=Te(R.travel+.618034*A+.137+.219*oe),de=Me((G-.038)/.12)*Me((R.reach-G-.021)/.081);if(!de)continue;const ne=3.16*R.time+7.817*A+1.73*oe,fe=Me(.5+.51*Se(ne+.87*Se(ne*1.65))),se=Z*(Te(.417331*(T+5*A))-.5),me=-an*.5+.53*Se(4.1*A+1.57*G)+.21*dt(ne*.37)+se,le=dt(me),Q=Se(me),X=wt(R,G,b);Jt(X,1.018*le,1.018*Q,y);const pe=X.rx*le+X.ux*Q,be=X.ry*le+X.uy*Q,re=X.rz*le+X.uz*Q;V(Jo,T+A,R.strength*de*(.076+.61*fe),y.x,y.y,y.z,X.tx,X.ty,X.tz,pe,be,re,R.time,fe,G,X.speed*R.current*(.91+.22*oe))}}const he=Array.from({length:qt},()=>({tick:NaN,records:new Float32Array(w*Rt)})),N=[0,1.71,1.53,0,0,.62,0,1.19,.88,1.17,0,1.33];function O(R,T){const A=Dn(R.time*da),Z=T.projectionMatrix&&T.matrixWorldInverse;Z&&P.setFromProjectionMatrix(j.multiplyMatrices(T.projectionMatrix,T.matrixWorldInverse));for(let oe=0;oe<qt;oe++){const G=A-oe,de=(G%qt+qt)%qt,ne=G/da,fe=ne-30*Dn(ne/30);if(fe<=8||fe>=29)continue;const se=he[de];if(se.tick!==G){const Q=B;if(B=0,I=se.records,Pt(ne,W),W.surge>.001){const X=601+(G%721+721)%721*w;K(W,!1,X),K(W,!0,X+o),te(W,X+o+d),J(W,X+w-z)}se.tick=G,se.length=B,I=x,B=Q}const me=se.records,le=R.time-ne;for(let Q=0;Q<se.length;Q+=Rt){const X=me[Q+3];if(!(le>=N[X])&&!(Z&&(k.center.fromArray(me,Q),k.radius=X===ia||X===la||X===ca?1.6+8.8*le:1.15+le*(X===sa?17:23+15*me[Q+15]),!P.intersectsSphere(k))))for(let pe=Q;pe<Q+Rt;pe++)x[B++]=me[pe]}}}function ae(R,T){const A=b,Z=T?m:h,oe=T||R.open>=1?0:u;for(let G=0;G<Z+oe;G++){const de=G>=Z,ne=Te(R.travel+(T?(G+.35*Se(G*8.232))/Z:G*.618033989)),fe=de?R.reach-.009-.05*ne:ne;if(fe<.014||fe>=R.reach)continue;let se=R.strength*Me((fe-.014)/.071);if(de?se*=Me(ne*9)*Me((1-ne)*8)*(1-R.open):se*=Me((R.reach-fe)*14),se<.001)continue;if(T&&G%4===2){if(se*=Me((R.reach-.25)*7)*Me((R.reach*(.94+R.open*.048)-fe)*16),se<.001)continue;Na(R,fe,y,A),V(Ko,1201+G,se,y.x,y.y,y.z,A.tx,A.ty,A.tz,A.ux,A.uy,A.uz,0,.78,fe);continue}const me=Yt*Te(G*.381966+Se(G*4.11)*.28)+.18*Se(9.3*fe-1.1*R.time+G),le=T&&G%4===0?-1.56+.67*Se(me):me,Q=dt(le),X=Se(le),pe=Te(G*.754877+.36);wt(R,fe,A);let be=A.rx*Q+A.ux*X,re=A.ry*Q+A.uy*X,$=A.rz*Q+A.uz*X,ve=.47;if(!T&&n?.sampleSkin(fe,le/Yt,E)){y.x=E.x,y.y=E.y,y.z=E.z,be+=.72*E.nx,re+=.72*E.ny,$+=.72*E.nz;const xe=1/xn(be*be+re*re+$*$);be*=xe,re*=xe,$*=xe,ve=de?.9:.15+.85*Me(E.foam*1.43),se*=.38+.62*ve}else{const xe=T?.052+.83*pe:1.019+.045*pe;Jt(A,Q*xe,X*xe,y)}V(T?Yo:Zo,1201+G,se,y.x,y.y,y.z,A.tx,A.ty,A.tz,be,re,$,0,ve,fe,R.current*A.speed)}}function ue(R,T){for(let A=0;A<6;A++){if(At(A,T.x,T.y,T.z,F),F.y>8||Zt(F.x)>17.5||Zt(F.z)>13)continue;const Z=pt[A],oe=A===R.from?0:A===R.to?1:-1,G=oe===0?R.strength:oe===1?R.impact:0,de=R.levels[A]+2.6;for(let ne=0;ne<v;ne++){const fe=3201+ne+v*A,se=ne%3===0&&oe>=0;if(se&&G<.003)continue;const me=Yt*Te(.56611*fe),le=se?(oe?R.targetX:R.sourceX)+3.88*dt(me):23.64*(Te(.754877*fe)-.5),Q=se?(oe?R.targetZ:R.sourceZ)+2.46*Se(me):15.1*(Te(.56984*fe)-.5),X=(le-F.x)**2+(Q-F.z)**2+F.y**2;if(X>154)continue;const pe=en(R,A,le,Q),be=de+pe,re=se?G:Me((pe-.09)*2.8),$=(se?re:.24+.76*re)*Me((154-X)/110)*Me(be*3);if($<.001)continue;Xn(R,A,le,Q,L);const ve=xn(L.x*L.x+L.z*L.z);yt(A,ve>.001?L.x/ve:1,18,ve>.001?L.z/ve:0,D),yt(A,le,R.levels[A]+pe,Q,y),V(Qo,fe,$,y.x,y.y,y.z,Z[0],Z[1],Z[2],D.x,D.y-18,D.z,0,re,oe<0?-A-1:oe,ra(.94*be,1.11+re))}}}function Fe(R,T,A,Z){B=0;const oe=e.below.value,G=pt[Z.from],de=pt[Z.to],ne=Z.turn;if(g.set(-G[0]*(1-ne)-de[0]*ne,-G[1]*(1-ne)-de[1]*ne,-G[2]*(1-ne)-de[2]*ne).normalize(),oe<1){for(let me=0;me<i;me++)V(0,me+1,1,0,0,0,0,1,0,1,0,0);(Z.phase*30>8||Z.phase*30<.75)&&O(Z,T),Z.reach>.014&&ae(Z,!1)}if(oe>0&&(Z.reach>.014&&ae(Z,!0),ue(Z,T.position)),!B)return;t.instanceCount=B/Rt,r.clearUpdateRanges(),r.addUpdateRange(0,B),r.needsUpdate=!0;const fe=R.autoClear,se=R.autoClearDepth;try{R.autoClear=R.autoClearDepth=!1,R.setRenderTarget(A),R.render(q,T)}finally{R.autoClear=fe,R.autoClearDepth=se}}return{mesh:q,warm:[S],draw:Fe,dispose(){S.dispose(),t.dispose()}}}const tr=`
precision highp float;
uniform mat4 projectionMatrix,modelViewMatrix;
in vec3 position;
in vec2 uv;
out vec2 st;
void main(){
  st=uv;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
}`,nr=`
precision highp float;
uniform sampler2D galleryView,storedGallery;
uniform vec3 fromDoor;
${La}
uniform vec4 galleryCrop;
uniform vec2 galleryScale;
uniform float clarity;
in vec2 st;
out vec4 result;
void main(){
  vec3 light=vec3(0.);
  if(clarity<1.){
    vec3 start=vec3((st-.5)*vec2(${Mn},${Ct}),${ua-Dt-.012});
    vec2 q=doorwayUV(start,start-fromDoor,vec3(11.,1.275,4.27));
    light=doorwayLight(textureLod(storedGallery,q,0.).rgb);
  }
  if(clarity>0.){
    vec2 uv=(st-galleryCrop.xy)/galleryCrop.zw;
    vec2 border=.5/vec2(textureSize(galleryView,0));
    vec2 pos=clamp(uv*galleryScale,border,galleryScale-border);
    light=mix(light,textureLod(galleryView,pos,0.).rgb,clarity);
  }
  result=vec4(light,1.);
}`,ar=`
precision highp float;
uniform sampler2D cubeColor,cubeDepth,outerColor,outerDepth;
uniform mat4 cubeInv,outerToCube;
uniform float clipped;
in vec2 uv;
out vec4 result;
float onGallerySide(float depth){
  vec4 p=cubeInv*vec4(uv*2.-1.,depth*2.-1.,1.);
  return p.z-${Dt+.001}*p.w;
}
void main(){
  float a=textureLod(cubeDepth,uv,0.).r;
  float b=textureLod(outerDepth,uv,0.).r;
  bool useGallery=onGallerySide(a)>0.||(clipped<.5&&onGallerySide(b)>0.);
  if(clipped>.5){
    vec4 p=outerToCube*vec4(uv*2.-1.,b*2.-1.,1.);
    b=p.w>0.?clamp(p.z/p.w*.5+.5,0.,1.):1.;
  }
  result=useGallery?textureLod(outerColor,uv,0.):textureLod(cubeColor,uv,0.);
  gl_FragDepth=useGallery?b:a;
}`;function or(e,a,n){const{renderer:t,compact:f,uniforms:c}=e,l=new Vt,i=new Je(0,0,1,1),o=new so(1,1),d=U(0),p=U(new Le),h=U(a),u=He(1,1,!0);u.stencilBuffer=e.main.stencilBuffer,u.depthTexture.format=e.main.depthTexture.format,u.depthTexture.type=e.main.depthTexture.type,u.texture.name="La Renverse · Galerie vitrée";const m=new et(new io(Mn+.002,Ct+.002),ot(tr,nr,{galleryView:h,storedGallery:U(a),fromDoor:p,galleryCrop:U(i),galleryScale:U(o),clarity:d},{name:"La Renverse · retour"})),v=U(new rt),z=U(0),w=new Le(-1,0,0),s=Fn(ar,{cubeColor:n.cubeColor,cubeDepth:n.cubeDepth,cubeInv:n.cubeInv,outerToCube:v,clipped:z,outerColor:U(u.texture),outerDepth:U(u.depthTexture)});s.material.name="La Renverse · feuillure",s.material.depthTest=s.material.depthWrite=!0;const x=new Le,r=new Le(Zn,0,Aa);let g=!1,k=!1,P=-1/0,j=!1;return{mesh:m,join:s,get atHinge(){return j},prepare(S,q,b){if(g=j=!1,!q)return;const y=S.position.z,F=S.position.y>18,D=!!(e.extension&&e.world.resident&2),W=D?Dt+.02:ua,L=y<=Dt-.036;if((L||!D)&&!Da(S,l,F,i,W))return;if(D&&y>Dt-1.4){if(Ta(S,l,F),z.value=L?1:0,L){if(!ha(l,w,Zn-.001))return;l.projectionMatrixInverse.copy(l.projectionMatrix).invert(),v.value.multiplyMatrices(S.projectionMatrix,l.projectionMatrixInverse)}j=!0}else m.rotation.set(0,Math.PI,F?Math.PI:0),m.position.set(Yn,F?36-Ct/2:Ct/2,W),g=!0;if(p.value.set((Yn-S.position.x)*(F?-1:1),(F?36-S.position.y:S.position.y)-Ct/2,y-Dt-.012),!D){k=!0,d.value=0,h.value=a;return}const E=c.time.value;k&&(P=E,k=!1),d.value=E<P?1:Math.min(1,(E-P)*6),h.value=u.texture,u.setSize(f?720:Math.min(1920,e.main.width),f?652:Math.min(1440,e.main.height));const H=j?1/0:Math.max(1,e.main.height*Math.abs(S.projectionMatrix.elements[5])*.69/(W-y)),B=j?u.width:Math.min(u.width,Math.max(224,Math.ceil(H*i.z*Mn))),I=j?u.height:Math.min(u.height,Math.max(240,Math.ceil(H*i.w*Ct)));u.viewport.set(0,0,B,I),o.set(B/u.width,I/u.height);const V=t.autoClear,K=t.autoClearDepth;x.copy(c.eye.value);try{c.eye.value.copy(l.position),t.autoClear=t.autoClearDepth=!0,r.y=l.position.y,e.extension.draw(l,u,e.mirror,b,0,!0,2,r),e.redDoor?.draw(t,l,u,{time:c.time.value,open:1,returned:!0,reverse:!0,completed:F||e.motion?.renverseCompleted})}finally{c.eye.value.copy(x),t.autoClear=V,t.autoClearDepth=K}},draw(S,q){if(!g)return;const b=t.autoClear;try{t.autoClear=!1,t.setRenderTarget(q),t.render(m,S)}finally{t.autoClear=b}},dispose(){s.material.dispose(),u.dispose(),m.geometry.dispose(),m.material.dispose()}}}const{PI:Kt,exp:Qt,max:Tn,min:rr,sqrt:Gt}=Math,ir=pt.map((e,a)=>Array.from({length:8},(n,t)=>yt(a,6.4*(t%4-1.5),.03,t<4?-10.45:10.45)));function yn(e,a,n){const t=rr(1,Tn(0,(n-e)/(a-e)));return t*t*(3-2*t)}function sr(e,a){let n=0;for(let t=0;t<6;t++){const f=pt[t],c=17.97+e.x*f[0]+(e.y-18)*f[1]+e.z*f[2];if(c<=0)continue;let l=0;for(let i=0;i<8;i++){const o=ir[t][i],d=e.x-o.x,p=e.y-o.y,h=e.z-o.z,u=d*d+p*p+h*h+.19;l+=c/(u*Gt(u))}n+=a[t]*l}return n}function lr(e,a){const n=new Je,t=new Je,f=new Le,c=new Le,l={};function i(d,p,h,u,m,v,z){h.set(0,0,0,0),u.set(0,0,0);const w=d.reach/8;if(!(w<=0)){for(let s=0;s<4;s++){wt(d,(s+p+.5)*w,l);const x=Gt(l.width*l.height),r=yn(-x,.7*x+.001,18-Tn(Math.abs(l.x),Math.abs(l.y-18),Math.abs(l.z))),g=w*l.speed*r,k=.5*Kt*x*g;if(k<=0)continue;h.x+=l.x*k,h.y+=l.y*k,h.z+=l.z*k,h.w+=k;const P=l.x-e.x,j=l.y-e.y,S=l.z-e.z,q=P*P+j*j+S*S,b=1/Gt(q),y=(P*m.x+j*m.y+S*m.z)*b,F=yn(.918,.972,y)*(.35+.65*yn(.958,.998,y)),D=l.width*(P*l.ux+j*l.uy+S*l.uz),W=l.height*(P*l.rx+j*l.ry+S*l.rz),L=v*F*2*g*Gt(D*D+W*W)*b/(q+1),E=l.x-a.x,H=l.y-a.y,B=l.z-a.z,I=E*E+H*H+B*B,V=k*357*Tn(0,B)/(Gt(I)*(I+13)),K=k*sr(l,z),te=(1-Qt(-.08*x))/(4*Kt*Kt);u.x+=(L+1.84*V+5.376*K)*te*Qt(-.385*x),u.y+=(.579*L+1.17*V+5.46*K)*te*Qt(-.117*x),u.z+=(.254*L+.65*V+4.416*K)*te*Qt(-.086*x)}if(h.w>0){const s=h.w;h.multiplyScalar(1/s),h.w=s/Kt}}}function o(d,p,h,u){i(d,0,n,f,p,h,u),i(d,4,t,c,p,h,u)}return{start:n,end:t,first:f,last:c,update:o}}const mt=new Le(14.55,33.2,17.1),wn=new Le(-.66,-.53,-.57).normalize(),cr=new Le(0,1,0);function fa(e,a){const n=new Cn(e,e,{depthTexture:new Sn(e,e,jn),format:sn});return n.discardColor=!0,n.texture.name=a,n}const dr=`
precision highp float;
in vec3 position,normal;
in vec2 churn;
uniform mat4 projectionMatrix,viewMatrix;
out vec3 spotPoint,spotNormal;
out vec2 aeration;
void main(){
  gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
  spotPoint=position;
  spotNormal=normal;
  aeration=churn;
}`,fr=`
precision highp float;
uniform sampler2D exitMap;
uniform vec3 lamp;
in vec3 spotPoint,spotNormal;
in vec2 aeration;
out vec4 result;
void main(){
  float depth=1./gl_FragCoord.w;
  vec3 delta=spotPoint-lamp;
  float range=length(delta);
  vec3 incoming=delta/range;
  vec3 n=normalize(spotNormal);
  vec3 transmitted=refract(incoming,n,1./1.333);
  vec3 a=spotPoint+incoming*1.4,b=spotPoint+transmitted*1.4;
  float spread=length(cross(dFdx(b),dFdy(b)));
  float gain=sqrt(length(cross(dFdx(a),dFdy(a)))/max(.000001,spread));
  float z=texelFetch(exitMap,ivec2(gl_FragCoord.xy),0).x;
  float last=1./mix(1./1.01,1./78.,z);
  float path=max(.0,last-depth)*range/depth;
  // At the open collars the far interface can be inside the receiving
  // pool. Bound missing exits with the local diameter of the sheet.
  float cap=abs(aeration.y)*(aeration.y<0.?3.:3.8);
  float distanceInWater=min(cap,path);
  float cosA=clamp(-dot(n,incoming),.0,1.);
  float t=.96*(1.-pow(1.-cosA,5.))*(1.-.46*aeration.x);
  float focused=mix(1.,clamp(gain,.41,1.82),.73*smoothstep(.03,.53,distanceInWater));
  // Both entry and chord are distances along this ray. An axial entry
  // compared to a radial chord overextends the shadow at the cone rim.
  result=vec4(range,distanceInWater,t*focused,1.);
}`;function pr(e,a,n,t,f){const c=new Vt(94,1,1.01,78);c.position.copy(mt),c.lookAt(wn.clone().add(mt)),c.updateMatrixWorld();const l=fa(n?1152:2432,"La Renverse · Fresnel"),i=n?384:768,o=new va,d=fa(i,"La Renverse · sortie du faisceau"),p=He(i,i,!0);p.texture.name="La Renverse · ombre portée de la vague",p.texture.generateMipmaps=!0,p.texture.minFilter=pn,p.mipLevels=3;const h=new rt().multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse),u=new et(a.bridge,ot(t,f,{},{name:"La Renverse · sortie",side:Rn,colorWrite:!1})),m=new et(a.bridge,ot(dr,fr,{exitMap:U(d.depthTexture),lamp:U(mt)},{name:"La Renverse · transmission"}));u.frustumCulled=m.frustumCulled=!1;const v=lr(mt,e.clerestory.value);Object.assign(e,{projectorVP:U(h),projectorDepth:U(l.depthTexture),curtainMap:U(p.texture),sheetStart:U(v.start),sheetEnd:U(v.end),sheetFirst:U(v.first),sheetLast:U(v.last),projectorAxis:U(wn.clone()),projectorPower:U(0),hasCurtain:U(0)});const z=new rt().makeTranslation(mt.x,mt.y,mt.z),w=z.clone().invert(),s=new rt;function x(g,k,P){const j=k.turn??0,S=k.force??0,q=-.11+.248*j-.015*S;for(const y of P)y.matrix.copy(z).multiply(s.makeRotationY(q)).multiply(w),y.matrixWorldNeedsUpdate=!0;e.projectorAxis.value.copy(wn).applyAxisAngle(cr,q),e.projectorPower.value=3800+950*j;const b=k.reach>.001&&a.bridge.drawRange.count>0;if(e.hasCurtain.value=+b,v.update(k,e.projectorAxis.value,e.projectorPower.value,e.bankPower.value),b||!r){const y=g.autoClear,F=g.autoClearDepth,D=g.getClearAlpha();g.getClearColor(o);try{g.autoClear=g.autoClearDepth=!0,g.setClearColor(0,0),b&&(g.setRenderTarget(d),g.render(u,c)),g.setRenderTarget(p),b?g.render(m,c):g.clear(),r=!0}finally{g.setClearColor(o,D),g.autoClear=y,g.autoClearDepth=F}}}let r=!1;return{map:l,camera:c,update:x,warm:[[d,[u]],[p,[m]]],dispose(){l.dispose(),d.dispose(),p.dispose(),u.material.dispose(),m.material.dispose()}}}function hr(e,a){const n=a?288:640,t=He(n*3,n*2,!0);t.texture.name="La Renverse · six reflets",t.texture.minFilter=pn,t.texture.generateMipmaps=!0,t.mipLevels=5,e.hallAtlas=U(null),e.atlasReady=U(0);function f(c,l){const i=new Vt(90,1,.22,70);i.position.set(0,18,0),e.eye.value.copy(i.position);const o=new Le;c.setRenderTarget(t),c.clear(),c.autoClear=!1;for(let d=0;d<2;d++)for(let p=0;p<3;p++){const h=2*d-1;o.set(0,0,0).setComponent(p,h).add(i.position),i.up.set(0,p===1?0:1,p===1?h:0),i.lookAt(o),i.updateMatrixWorld(),t.viewport.set(p*n,d*n,n,n),c.render(l,i)}c.autoClear=!0,e.hallAtlas.value=t.texture,e.atlasReady.value=1}return{capture:f,dispose:()=>t.dispose()}}const{abs:Tt,floor:wa,max:on,min:An,round:Vn}=Math,ba=3,Ot=4,bn=ba*Ot;function In(e){const a=on(0,An(1,e));return a*a*(3-2*a)}function ur(e,a){const n=[];for(let t=0;t<e.count;t++){const f=e.getX(t),c=e.getY(t),l=Tt(f)===12.5;if(l?Tt(c)>=8:Tt(c)!==8)continue;const i=l?c:f,o=l?8:12.5,d=(l?2:0)+((l?f:c)<0?1:0),p=l?wa((a-1)*16/25):a-1,h=d*a+Vn((.5+.5*i/o)*p),u=l?f<0?-11.8:11.8:f,m=l?c:c<0?-7.3:7.3,v=In(o-Tt(i)-.25);n.push({slot:h,index:3*t,x:u,z:m,cap:v,end:l})}return n}function vr(e){const a=e?65:101,n=24*a,t=new Uint8Array(2*n),f=new Float32Array(n),c=new Wn(t,a,24,lo);c.name="La Renverse · ressac",c.magFilter=c.minFilter=ln,c.needsUpdate=!0;const l=Array.from({length:bn},()=>({tick:NaN,film:new Float32Array(n)})),i={},o={};let d,p=!0;function h(m){const v=l[m%bn];if(v.tick!==m&&(v.tick=m,Pt(m/Ot,i),v.active=i.surge>.001,v.active))for(let z=0;z<6;z++){const w=z*4*a;for(const{slot:s,x,z:r,cap:g}of d){const k=i.levels[z]+en(i,z,x,r);v.film[w+s]=An(1.52,on(0,k*.69-.13)*1.8*g)}}return v}function u(m,v){d??=ur(v.basins[0].attributes.uv,a),f.fill(0);const z=wa(m.time*Ot);let w=m.surge>.001;for(let s=z;s>=0&&s>z-bn;s--){const x=h(s);if(!x.active)continue;w=!0;const r=m.time-s/Ot,g=(1-In(r/ba))*In(r*Ot*2);for(let k=0;k<n;k++)f[k]=on(f[k],x.film[k]*g)}if(!w){p||(t.fill(0),c.needsUpdate=!0,p=!0);return}p=!1;for(let s=0;s<6;s++){const x=v.basins[s].attributes.position.array,r=s*4*a;for(const{slot:g,index:k,end:P}of d){const j=r+g;At(s,x[k],x[k+1],x[k+2],o);const S=on(0,P?Tt(o.x)-12.5:Tt(o.z)-8);t[2*j]=An(255,Vn(S*(255/1.6))),t[2*j+1]=Vn(f[j]*(255/1.6))}}c.needsUpdate=!0}return{texture:c,update:u}}async function mr(e,a){const n=e?[new URL(""+new URL("patina-color-small-CY1qNfRs.webp",import.meta.url).href,import.meta.url),new URL(""+new URL("patina-relief-small-B0c0NtsV.webp",import.meta.url).href,import.meta.url)]:[new URL(""+new URL("patina-color-DAxRRFAm.webp",import.meta.url).href,import.meta.url),new URL(""+new URL("patina-relief-CBfmn9oo.webp",import.meta.url).href,import.meta.url)];n.push(new URL(""+new URL("threshold-gallery-LAAEnx4x.webp",import.meta.url).href,import.meta.url));const t=e?512:1024,f=Ca(a,{parallel:!e});if(!f)throw Error("Missing La Renverse material decoder");try{return await Promise.all(n.map(async(c,l)=>{const i=await fetch(c,{signal:a});if(!i.ok)throw Error("Missing La Renverse material plate");const o=await i.blob();it(a);const d=await f.decode(o,!1,!0);it(a);const[p,h]=l===2?[1024,1024]:[3*t,2*t];if(d?.width!==p||d.height!==h||d.data.length!==4*p*h)throw Error("Incorrect La Renverse material plate");return d}))}finally{f.close()}}async function gr(e,a,n,t){if(it(n),!t){const{patinaMaps:u}=await vo(async()=>{const{patinaMaps:m}=await import("./patina-maps-CgMo1iBn.js");return{patinaMaps:m}},__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15]),import.meta.url);it(n),t=u(a)}const[f,c,l]=await mr(a,n);it(n);const i=a?256:512;function o(u,m,v=i,z=i,w=!1){const s=new Wn(m,v,z);return s.name="La Renverse · "+u,w&&(s.colorSpace=co),s.wrapS=s.wrapT=fo,s.magFilter=ln,s.minFilter=pn,s.generateMipmaps=!0,s.anisotropy=a?2:8,s.onUpdate=x=>{const{width:r,height:g}=x.image;x.image={width:r,height:g},x.onUpdate=null},s.needsUpdate=!0,{value:s}}const d=vr(a),p={fabricationMap:o("matières",f.data,f.width,f.height,!0),reliefMap:o("relief et rugosité",c.data,c.width,c.height),firingMap:o("émail et ruissellement",t.firing),beadMap:o("gouttelettes",t.beads),runupMap:{value:d.texture}};Object.assign(e,p);const h=o("galerie",l.data,l.width,l.height).value;return h.generateMipmaps=!1,h.minFilter=ln,{probe:h,update:d.update,dispose(){h.dispose();for(const u of Object.values(p))u.value.dispose()}}}function xr(e){if(e.byteLength<96)throw Error("Incomplete La Renverse light index");const t=new DataView(e.buffer,e.byteOffset,e.byteLength),f=t.getUint32(12,!0),c=t.getUint32(16,!0);if(t.getUint32(0,!0)!==843663186||t.getUint32(4,!0)!==83||t.getUint32(8,!0)!==1152||f!==96||c<=f||c+6*1152*1152!==e.byteLength)throw Error("Incorrect La Renverse light index");const l=e.subarray(f,c);if(l.length!==24*83**3)throw Error("Incorrect La Renverse light volume");return{n:83,plate:1152,rgb:l,contact:e.subarray(c)}}async function yr(e){const a=new URL(""+new URL("indirect-HygiiG_H.bin",import.meta.url).href,import.meta.url),n=await fetch(a,{signal:e});if(!n.ok)throw Error("Missing La Renverse light field");if(e&&typeof Worker<"u"){const t=await n.blob();it(e);let f;try{f=await mo(()=>new Worker(new URL(""+new URL("fields.worker-KVivpV5C.js",import.meta.url).href,import.meta.url),{type:"module"}),{file:"ambient",blob:t},e)}catch{return it(e),$n(await Hn(new Response(t),"renverse"))}if(f.error)throw Error(f.error);return f.data}return $n(await Hn(n,"renverse"))}function pa(e,a){return e.name="La Renverse · "+a,e.minFilter=e.magFilter=ln,e.unpackAlignment=1,e.generateMipmaps=!1,e.onUpdate=n=>{const{width:t,height:f,depth:c}=n.image;n.image={width:t,height:f,depth:c},n.onUpdate=null},e.needsUpdate=!0,{value:e}}async function wr(e,a,n){it(n);const t=await yr(n);it(n);const{n:f,plate:c,rgb:l,contact:i}=xr(t),o=new po(l,2*f,3*f,f),d=new Wn(i,3*c,2*c,sn);return e.renverseIrradiance=pa(o,"irradiance"),e.renverseContact=pa(d,"plages"),{dispose(){o.dispose(),d.dispose()}}}const br=`precision highp float;
precision highp int;
invariant gl_Position;
in vec3 position,normal;
#ifdef WHEEL
in vec3 chord,slope;
in vec4 seat,fit,paint;
in float coverage;
#else
in vec4 dye,finish;
#endif
in vec2 uv;
uniform mat4 projectionMatrix,viewMatrix,modelMatrix;
uniform int member;
uniform float time;
uniform vec4 inertia;
out vec3 worldPoint,worldNormal;
out vec4 tint,finishCode;
out vec2 metric;
#include <clocks>
#include <lanes>
#include <belongings>
void main(){
#ifdef WHEEL
  int slot=int(seat.x)-1,count=textureSize(laneFrames,0).x/2;
  int row=slot/count,i=slot-row*count;
  mat3 basis=laneBasis(row/7);
  vec4 a=texelFetch(laneFrames,ivec2(i*2,row),0);
  vec4 q=texelFetch(laneFrames,ivec2(i*2+1,row),0);
  vec3 size=vec3(seat.zw,fit.x);
  vec3 v=mix(chord,position,fit.y)*size;
  v.x+=seat.y;
  vec3 origin=vec3(0.,18.,0.)-18.*basis[1];
  vec3 p=origin+basis*(a.xyz+laneRotate(q,v));
  worldNormal=basis*laneRotate(q,normalize(mix(slope,normal,fit.y)/size));
  tint=vec4(paint.rgb,coverage);
  finishCode=vec4(24.,255.*paint.a,6.,fit.z)/255.;
  metric=uv+vec2(0.,.54*float(i));
#else
  vec3 p=(modelMatrix*vec4(position,1.)).xyz;
  vec3 n=mat3(modelMatrix)*normal;
  renverseClock(member,time,p,n);
  renverseFloats(member,time,p,n);
  if(member>=70)renverseBelonging(member,time,p,n);
  worldNormal=n;
  tint=dye;
  finishCode=finish;
  metric=uv;
#endif
  worldPoint=p;
  gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
}
`,zr=`precision highp float;
precision highp int;
in vec3 worldPoint,worldNormal;
in vec4 tint,finishCode;
in vec2 metric;
out vec4 result;
uniform sampler2D noiseMap,cubeSun;
uniform mat4 cubeSunVP;
uniform vec3 eye,sunDir,sunPower;
uniform float time,levels[6],below;
uniform int sourceFace,targetFace;
uniform vec4 wave,beam,inertia;
uniform vec4 kitPatches[4];
uniform float bankPower[6];
#include <projector>
uniform vec3 swimmerFoot,swimmerHead;
uniform float body,reflecting;
uniform int member;
uniform vec3 clerestory;
uniform mat4 windowVP;
uniform sampler2D windowDepth;
#include <envelope>
uniform mat4 mirrorVP;
uniform vec4 floorPlane;
uniform sampler2D reflectedDeck;
#include <material>
#include <irradiance>
#include <focus>

// A finite solar disc through the twelve panes. The plane is recessed
// behind the concrete reveals. Individual uprights are in the shadow map.
float incidentSun(vec3 p,vec3 n){
  vec2 xy=p.xy+sunDir.xy*((p.z+18.)/-sunDir.z);
  vec2 slot=vec2(6.,.38)-abs(xy-vec2(10.5,34.605));
  float edge=min(slot.x,slot.y);
  if(edge<-.18)return 0.;
  vec3 h=(cubeSunVP*vec4(p+n*.023,1.)).xyz*.5+.5;
  vec2 pixel=1./vec2(textureSize(cubeSun,0));
  vec2 a=pixel*vec2(.41,.89),b=vec2(-a.y,a.x);
  vec4 z=vec4(textureLod(cubeSun,h.xy+a,0.).x,textureLod(cubeSun,h.xy-a,0.).x,
    textureLod(cubeSun,h.xy+b,0.).x,textureLod(cubeSun,h.xy-b,0.).x);
  return smoothstep(-.13,.085,edge)*dot(smoothstep(vec4(h.z-.00031),vec4(h.z-.00008),z),vec4(.25));
}

// Semi-infinite line from a shaded point to a light, with the visitor
// approximated by a pair of capsules in the current gravity frame.
float occlude(vec3 p,vec3 l,vec3 a,vec3 b,float r){
  vec3 axis=b-a,origin=p-a;
  float uv=dot(l,axis),u=dot(l,origin);
  float t=clamp((dot(axis,origin)-uv*u)/max(.0001,dot(axis,axis)-uv*uv),0.,1.);
  float d=max(.0,t*uv-u);
  vec3 link=origin+d*l-t*axis;
  float penumbra=.021+d*.043;
  return 1.-smoothstep(r-penumbra,r+penumbra,length(link));
}
float visitor(vec3 p,vec3 l){
  if(body<.001||distance(p,swimmerFoot)>10.)return 1.;
  vec3 spine=swimmerHead-swimmerFoot;
  float torso=occlude(p,l,swimmerFoot+.46*spine,swimmerHead-.145*spine,.215);
  float head=occlude(p,l,swimmerHead-.06*spine,swimmerHead+.009*spine,.139);
  float legs=occlude(p,l,swimmerFoot+.042*spine,swimmerFoot+.54*spine,.123);
  return 1.-body*max(legs,max(head,torso));
}

// Loose gear is absent from both static shadow cameras. Trace three
// short segments across its footprint, from the broad banks, the slot
// and the projector. A wide source softens as it clears the wet deck.
vec3 kitShadow(vec3 p,vec4 pose,float halfLength,float radius,float height){
  vec2 q=p.xz-pose.xy;
  float cover=dot(pose.zw,pose.zw);
  vec2 axis=pose.zw*inversesqrt(max(.001,cover));
  vec2 window=(clerestory.xz-p.xz)*(height/clerestory.y);
  vec2 beamOffset=(projectorOrigin.xz-p.xz)*(height/projectorOrigin.y);
  vec3 x=q.x+vec3(.0,window.x,beamOffset.x);
  vec3 z=q.y+vec3(.0,window.y,beamOffset.y);
  vec3 t=clamp(x*axis.x+z*axis.y,-halfLength,halfLength);
  x-=axis.x*t;
  z-=axis.y*t;
  vec3 blur=.003+height*vec3(.87,.24,.086);
  return cover*(1.-smoothstep(radius-blur,radius+blur,sqrt(x*x+z*z)));
}
vec3 kitVisibility(vec3 p,vec3 n){
  if(member!=0||abs(p.y)>.006||n.y<.85||p.x<4.2||p.x>12.2||p.z<7.99||p.z>9.75)return vec3(1.);
  if(p.x<6.9)return (1.-.86*kitShadow(p,kitPatches[2],.139,.081,.029))
                    *(1.-.86*kitShadow(p,kitPatches[3],.139,.081,.029));
  if(p.z>9.)return 1.-.43*kitShadow(p,kitPatches[1],.073,.035,.037);
  return 1.-.68*kitShadow(p,kitPatches[0],.045,.023,.028);
}

vec3 fresnel(vec3 f,float v){
  float a=1.-clamp(v,.0,1.);
  return f+(1.-f)*a*a*a*a*a;
}
vec3 direct(vec3 v,vec3 n,vec3 l,float rough,vec3 diffuse,vec3 f0,float spread){
  float nl=max(.0,dot(n,l)),nv=max(.025,dot(n,v));
  vec3 h=normalize(v+l);
  float nh=clamp(dot(n,h),.0,1.);
  float a=rough*rough,a2=max(.00013,a*a+spread);
  float t=1.-nh*nh*(1.-a2);
  float g=nv*sqrt(a2+nl*nl*(1.-a2))+nl*sqrt(a2+nv*nv*(1.-a2));
  float spec=.5*a2/max(.00000001,t*t*g);
  return (.31831*nl)*(diffuse+fresnel(f0,dot(v,h))*min(370.,spec));
}
vec3 practical(vec3 d,vec3 n,vec3 v,float rough,vec3 diffuse,vec3 f0){
  float d2=dot(d,d);
  vec3 l=d*inversesqrt(max(.00001,d2));
  return direct(v,n,l,rough,diffuse,f0,.016/(d2+.12))*(1.-smoothstep(3.,20.,d2))/(.12+d2);
}

// The broad sky lobe admitted by the bright glazing. Project it from
// inside the reveal, independently of the narrow solar ray. Bias scales
// with the projected footprint, down to a few mm on nearby equipment.
float paneVisibility(vec3 p,vec3 n){
  vec4 h=windowVP*vec4(p,1.);
  vec4 plane=windowVP*vec4(p+n*clamp(.0014*h.w,.002,.066),1.);
  vec3 v=.5+.5*plane.xyz/max(.00001,plane.w);
  vec2 border=min(v.xy,1.-v.xy);
  if(min(border.x,border.y)<0.||h.w<1.)return .53;
  float px=1./float(textureSize(windowDepth,0).x);
  vec2 a=vec2(.46,.91)*px,b=vec2(-a.y,a.x);
  vec4 z=vec4(textureLod(windowDepth,v.xy+a,0.).r,textureLod(windowDepth,v.xy+b,0.).r,
    textureLod(windowDepth,v.xy-a,0.).r,textureLod(windowDepth,v.xy-b,0.).r);
  float bias=.00135/plane.w;
  float vis=dot(vec4(.25),smoothstep(vec4(v.z-2.*bias),vec4(v.z-bias),z));
  return mix(.53,vis,smoothstep(.0,.12,min(border.x,border.y)));
}

// A chrome ladder reflects the lit window, red railings, lamps and
// surrounding pools even on the side facing back behind the player.
vec3 environment(vec3 p,vec3 r,float rough){
  if(atlasReady>.5)return envelope(p,r,rough);
  vec3 d=p-vec3(0.,18.,0.);
  vec3 t=(18.*sign(r)-d)*sign(r)/max(vec3(.0001),abs(r));
  float q=min(min(t.x,t.y),t.z);
  vec3 at=d+max(0.,q)*r;
  vec2 st=q==t.y?at.xz:q==t.z?at.xy:at.zy;
  float w=.025+rough*rough*5.8;
  vec2 edge=abs(st)-vec2(12.5,8.);
  float pool=1.-smoothstep(-w,w,max(edge.x,edge.y));
  vec3 c=mix(vec3(.135,.09,.06),vec3(.032,.235,.219),pool);
  float lane=abs(fract(.5*st.y+.5)-.5);
  c=mix(c,vec3(.35,.086,.044),.7*pool*(1.-smoothstep(.014,.037+.11*w,lane))*exp(-w*2.));
  if(at.z< -17.9){
    vec2 delta=abs(st-vec2(10.5,16.605))-vec2(6.,.38);
    c+=vec3(20.,13.5,6.6)*(1.-smoothstep(-w,w,max(delta.x,delta.y)))/(1.+3.*w);
  }
  float glow=length(vec2(abs(st.x)-15.28,st.y-.55));
  return c+vec3(.35,.158,.039)/(.024+w+glow*glow);
}
// Nearest line highlight plus the integrated eight-fittings row. Inverting
// the in-plane permutation is implicit since d and L are both local here.
// Evaluate diffuse irradiance for every unobscured unit in the two rows.
// Only one strip can cross a narrow specular peak on a given plane.
vec3 bankRow(vec3 q,vec3 n,vec3 v,float rough,vec3 albedo,vec3 f0,int face){
  // The local z axis points into the hall. The tubes are recessed, so
  // the emission is clipped at grazing incidence by the bezel.
  float h=q.z-.03;
  if(h<.002)return vec3(.0);
  vec3 r=reflect(-v,n);
  vec2 target=q.xy+r.xy*h/max(.012,-r.z);
  float irradiance=.0;
  for(int j=0;j<2;j++){
    float across=mix(-10.45,10.45,float(j))-q.y;
    vec4 steps=vec4(-9.6,-3.2,3.2,9.6)-q.x;
    vec4 dist2=steps*steps+across*across+h*h+.19;
    vec4 nl=max(vec4(.0),steps*n.x+across*n.y-h*n.z);
    irradiance+=dot(nl,h/(dist2*dist2));
  }
  vec3 spec=vec3(.0);
  if(r.z<.08&&rough<.74){
    vec2 at=vec2(clamp(3.2+6.4*floor(target.x/6.4),-9.6,9.6),target.y>0.?10.45:-10.45);
    vec2 off=clamp(target-at,vec2(-.704,-.09),vec2(.704,.09));
    vec3 d=vec3(at+off-q.xy,-h);
    float dist2=.032+dot(d,d);
    float bias=.008/dist2;
    float alpha=rough*rough;
    float widthRatio=sqrt((alpha*alpha+bias)/(alpha*alpha+.137/dist2));
    spec=direct(v,n,normalize(d),rough,vec3(.0),f0,bias)*widthRatio*h/(dist2*sqrt(dist2));
  }
  return (irradiance*.31831*albedo+spec)*vec3(5.376,5.46,4.416)*bankPower[face];
}
vec3 banks(vec3 q,vec3 original,vec3 n,vec3 v,float rough,vec3 albedo,vec3 f0){
  vec3 sum=vec3(.0);
  vec3 first,last;
  bankVisibility(q,original,first,last);
  // The six sides use the same metric installation.
  for(int i=0;i<2;i++){
    float a=1.-2.*float(i);
    vec3 flip=vec3(1.,1.,a);
    sum+=(i==0?first.x:last.z)*bankRow(vec3(q.xz,18.+a*q.y),n.xzy*flip,v.xzy*flip,rough,albedo,f0,5*i);
    sum+=(i==0?first.y:last.x)*bankRow(vec3(q.zy,18.+a*q.x),n.zyx*flip,v.zyx*flip,rough,albedo,f0,1+2*i);
    sum+=(i==0?first.z:last.y)*bankRow(vec3(q.xy,18.+a*q.z),n*flip,v*flip,rough,albedo,f0,2+2*i);
  }
  return sum;
}

// Rows of recessed water projectors at 1.10 m. Red extinction and
// refraction through the surface are applied once, in separate paths.
vec3 underwaterLights(vec2 st,float h,vec3 n,vec3 v,float rough,vec3 albedo,vec3 f0){
  vec3 lamp=vec3(.0);
  float stepX=clamp(round(st.x/5.),-2.,2.)*5.;
  for(int i=0;i<2;i++){
    float s=1.-2.*float(i);
    vec3 d=vec3(stepX-st.x,s*7.966-st.y,-1.1-h);
    float r2=dot(d,d);
    float cosine=max(.0,d.y*s)/sqrt(max(.001,r2));
    vec3 attenuation=exp(-vec3(.61,.173,.153)*sqrt(r2));
    lamp+=direct(v,n,normalize(d),rough,albedo,f0,.014/(r2+.1))*cosine*attenuation/(r2+.066);
  }
  return vec3(1.2,7.,6.2)*lamp;
}

// Reflect the projector in its three facing sheets. Unfold each path
// about the instantaneous waterline. Reject rays which miss the pool,
// or would cross the tiling to get there. The footprint of the ripple
// normals grows with the second leg of the path.
float lampBounce(vec3 room,vec3 n,vec3 axis,int face){
  vec3 lamp=projectorOrigin-vec3(0.,18.,0.);
  float plane=18.-levels[face];
  float nearLeg=dot(room,axis)+plane;
  if(nearLeg<.06)return .0;
  vec3 v=lamp-room-2.*(plane+dot(lamp,axis))*axis;
  float size2=dot(v,v);
  float f=-nearLeg/dot(v,axis);
  vec3 at=room+v*f;
  vec2 q=face==1?at.zy:face==0?at.xz:at.xy;
  vec2 aperture=vec2(12.5,8.)-abs(q);
  float length2=sqrt(size2);
  float blur=.26+.097*f*length2;
  vec3 ray=v/length2;
  float gain=max(.0,dot(n,ray))*coneRadii(-reflect(ray,axis));
  gain*=smoothstep(-blur,blur,min(aperture.x,aperture.y));
  float grazing=clamp(1.+dot(ray,axis),.0,1.);
  return gain*(.032+.968*grazing*grazing*grazing*grazing*grazing)*projectorPower/size2;
}

void main(){
  vec3 p=worldPoint;
  vec3 v=normalize(eye-p);
  vec3 original=normalize(worldNormal);
  if(dot(original,v)<0.)original=-original;
  vec3 n=original;
  vec4 mat=floor(255.*finishCode+.5);
  int id=int(mat.x);
  vec3 pigment=pow(tint.rgb,vec3(2.2));
  float rough=finishCode.y,metal=finishCode.z;
  vec3 room=p-vec3(0.,18.,0.);
  vec3 edge=abs(room);
  float wall=max(edge.x,max(edge.y,edge.z));
  bool passage=p.z>17.75&&edge.y>15.17&&abs(p.x-10.8)<1.57;
  int face=wall==edge.y?(room.y<0.?0:5):wall==edge.x?(p.x<0.?1:3):(p.z<0.?2:4);
  if(id==18||id==31){
    float power=mat.w==71.?4.5*bankPower[face]:mat.w==72.?2.35:1.;
    vec3 filterRGB=mat.w==71.?vec3(.42,.364,.32):mat.w==72.?vec3(2.11,1.92,1.63):vec3(1.);
    result=vec4(pigment*filterRGB*(tint.a*40.*power),1.);
    return;
  }
  patina(p,metric,mat,n,pigment,rough,metal);
  rough=clamp(rough,.057,1.);
  vec2 st=wall==edge.y?room.xz:wall==edge.x?room.zy:room.xy;
  vec2 rim=abs(st)-vec2(12.5,8.);
  float bath=passage?0.:1.-smoothstep(.005,.071,max(rim.x,rim.y));
  float depth=max(.0,wall-18.+levels[face])*bath;
  float wet=smoothstep(.02,.42,depth);
  float dry=1.-wet;
  vec3 f0=mix(vec3(.034),pigment,metal);
  vec3 diffuse=pigment*(1.-metal);
  vec3 r=reflect(-v,n);
  vec3 brdf=fresnel(f0,max(.0,dot(n,v)))*(1.-.68*rough);
  float contact;
  vec3 indirect=mix(vec3(.010,.012,.014),indirectLight(p,original,contact),gi);
  vec3 env=environment(p,r,rough);
  float mirrorDist=dot(floorPlane,vec4(p,1.));
  if(mirrorDist<.22&&mirrorDist>-.16&&dot(original,floorPlane.xyz)>.7&&rough<.48){
    vec4 m=mirrorVP*vec4(p-floorPlane.xyz*mirrorDist,1.);
    vec2 uv=.5+.5*m.xy/max(.00001,m.w);
    vec3 slope=n-original;
    uv+=.14*vec2(slope.x+slope.y,slope.z-.45*slope.y);
    vec2 border=min(uv,1.-uv);
    float w=smoothstep(.0,.028,min(border.x,border.y))*step(.0,m.w);
    env=mix(env,textureLod(reflectedDeck,uv,min(4.,11.*rough)).rgb,w);
  }
  vec3 col=diffuse*indirect+env*brdf*(.79+.38*metal);
  vec3 sky=normalize(clerestory-p);
  float litSky=.0;
  float key=.0;
  float aperture=.0,beamFacing=.0;
  vec3 gear=vec3(1.);
  vec3 theatre=vec3(.0);
  if(!passage){
    // Both the static field and moving return see the same rails and
    // stands. The carried water also sees the live shadows on the apron.
    gear=kitVisibility(p,original);
    col+=contact*gear.x*sheetReturn(p,n,r,diffuse,brdf,rough);
    litSky=gear.y*paneVisibility(p,original)*visitor(p,sky);
    vec3 toWindow=clerestory-p;
    float d2=dot(toWindow,toWindow);
    float windowFalloff=357.*max(.04,-sky.z)/(d2+13.);
    aperture=litSky*windowFalloff*max(.0,dot(original,sky));
    col+=direct(v,n,sky,rough,diffuse,f0,.27/(d2+8.))*vec3(1.84,1.17,.65)*litSky*windowFalloff;
    // Integrate the warm stripe on the basin bed from the actual point
    // at which each ray entered the water. It bends toward the normal
    // on its way down and no longer passes through the concrete rim.
    vec3 up=wall==edge.y?vec3(0.,-sign(room.y),0.):wall==edge.x?
      vec3(-sign(room.x),0.,0.):vec3(.0,.0,-sign(room.z));
    vec3 light=sunDir,entry=p;
    float through=1.;
    if(depth>.0){
      float cosA=dot(sunDir,up);
      light=-refract(-sunDir,up,1./1.333);
      entry=p+light*(depth/max(.01,dot(light,up)));
      vec3 a=abs(entry-vec3(0.,18.,0.));
      vec2 border=(wall==edge.y?a.xz:wall==edge.x?a.zy:a.xy)-vec2(12.5,8.);
      through=smoothstep(.02,.35,cosA)*(1.-smoothstep(-.04,.008,max(border.x,border.y)));
    }
    key=through*incidentSun(entry,depth>.0?up:original)*visitor(entry,sunDir);
    col+=direct(v,n,light,rough,diffuse,f0,.00014)*sunPower*key;
    vec3 toLamp=projectorOrigin-p;
    float lampRange=max(dot(toLamp,toLamp),.001);
    vec3 beamDir=toLamp*inversesqrt(lampRange);
    beamFacing=max(.0,dot(original,beamDir));
    theatre=gear.z*projectedLight(p+original*.019)*visitor(p,beamDir);
    col+=direct(v,n,beamDir,rough,diffuse,f0,.036/(lampRange+.2))*theatre;
    col+=gear.x*banks(room,original,n,v,rough,diffuse,f0);
    if(mat.w==73.)col+=pigment*vec3(.18,.17,.145);
  }
  if(passage){
    // Follow the inverted jamb on the return. Both passages deliberately
    // retain a cold pool-blue tail behind the warm caged wall lamp.
    float h=p.y<18.?1.:-1.;
    vec3 k=vec3(p.x-10.8,18.-edge.y,p.z);
    vec3 an=n*vec3(1.,h,1.),av=v*vec3(1.,h,1.);
    vec3 led=vec3(-.19,2.425,k.z>22.62?24.06:21.18);
    led.z+=clamp(k.z-led.z,-.55,.55);
    vec3 bulb=k.z>22.62?vec3(.965,1.82,25.72):k.z<18.65?vec3(-1.315,1.82,17.86):vec3(-.965,1.82,19.56);
    vec2 shadow=galleryVisibility(room,original);
    col=col*.87+.008*diffuse+shadow.x*practical(led-k,an,av,rough,diffuse,f0)*vec3(.47,.84,1.05)
        +shadow.y*practical(bulb-k,an,av,rough,diffuse,f0)*vec3(3.3,1.28,.33);
    col+=vec3(.012,.08,.117)*smoothstep(24.3,27.8,p.z)*diffuse;
  }else{
    if(p.x< -9.8&&p.z< -13.3&&p.y<6.8)
      col+=practical(vec3(-14.21,2.43,-17.70)-p,n,v,rough,diffuse,f0)*vec3(8.75,3.01,.55);
    if(edge.y<6.4&&max(edge.x,edge.z)>15.1){
      vec3 center=wall==edge.x?vec3(sign(room.x)*17.73,18.,0.):vec3(0.,18.,sign(room.z)*17.73);
      float u=wall==edge.x?sign(room.x)*p.z:-sign(room.z)*p.x;
      vec3 across=wall==edge.x?vec3(.0,.0,sign(room.x)):vec3(-sign(room.z),.0,.0);
      vec3 bulb=center+across*sign(u)*15.28+vec3(.0,u<0.?-2.5:.55,.0);
      col+=practical(bulb-p,n,v,rough,diffuse,f0)*vec3(7.6,2.67,.505);
    }
    // The bright reflected fan leaves the floor along the reflected
    // sun vector. Broaden it with the distance travelled from the pool,
    // and break the return up on the same optical map as the pool bed.
    vec2 fluxST=st*vec2(face==1||face==4||face==5?-1.:1.,face>=1&&face<=4?-1.:1.);
    vec3 flicker=renverseFocus(fluxST*(1.-.24*dry)+vec2(float(face)*2.13,1.9),mix(3.14,depth,wet));
    vec3 reflected=reflect(-sunDir,vec3(0.,1.,0.));
    vec3 bounce=p-reflected*max(.0,(p.y-levels[0])/reflected.y);
    vec2 focus=bounce.xy+(bounce.z+18.)*sunDir.xy/-sunDir.z-vec2(10.5,34.605);
    vec2 cone=focus/vec2(6.3+.179*p.y,1.8+.53*p.y);
    // A reflected path must actually land in the lower basin. The
    // further the wall, the larger the spread of the reflected beam.
    vec2 gap=vec2(12.5,8.)-abs(bounce.xz);
    float spread=.72+.14*max(.0,p.y);
    float basin=smoothstep(-spread,spread,min(gap.x,gap.y));
    float strike=basin*exp(-dot(cone,cone))*smoothstep(-.14,.27,dot(original,-reflected));
    float fill=clamp((2.6+levels[face])/2.495,.0,1.);
    float poolEdge=fill*exp(-.44*max(.0,max(rim.x,rim.y)));
    float folded=.0;
    if(dry>.001&&wall>13.){
      folded=lampBounce(room,original,vec3(0.,1.,0.),0)
         +lampBounce(room,original,vec3(1.,0.,0.),1)
         +lampBounce(room,original,vec3(0.,0.,1.),2);
    }
    // The projected fans on the concrete share the live lamp aperture
    // and the rails' contact mask. The tubes nearest the coping leave a
    // broader, cooler return which fades with distance from that basin.
    vec3 sheen=vec3(.028,.081,.086)*poolEdge*bankPower[face]+.29*theatre*beamFacing+
      tungsten*(2.08*strike+.19*key+18.*folded+.58*aperture);
    // Two incoherent returns, one from the nearby pool and one from
    // the floor. Preserve broken, moving highlights on the wet steps.
    vec3 floorFlux=renverseFocus(bounce.xz*.57+vec2(3.,1.9),3.15+.26*max(.0,p.y));
    vec3 fold=max(vec3(.0),flicker-1.21);
    vec3 caustic=fold*(.41+.39*floorFlux)+.29*max(vec3(.0),floorFlux-1.18);
    col+=diffuse*sheen*(dry*contact*gear.x)*(min(vec3(3.1),caustic)+.16);
    if((member>=10&&member<=15&&(mat.w==91.||mat.w==92.))||member==70){
      // Thin blown plastic transmits across its sunward side. The broken
      // lens of the moving sheet also throws a second glint onto the wet
      // return side, where an opaque enamel BRDF alone would go black.
      float airGap=smoothstep(.12,1.2,18.-wall);
      vec3 acrossLight=normalize(projectorOrigin-p);
      float thin=1.-smoothstep(.16,.82,dot(n,acrossLight));
      vec3 crest=min(vec3(3.),renverseFocus(p.zy+vec2(.06,-.18)*time,1.94));
      vec3 glow=vec3(.102,.153,.14)*litSky+.104*theatre;
      float lip=pow(1.-max(.0,dot(n,v)),4.);
      col+=airGap*glow*(.30+.70*crest)*(diffuse*(.53+.69*thin)+lip*.57);
    }
    if(depth>.0){
      vec3 flip=vec3(1.,1.,wall==edge.y?-sign(room.y):wall==edge.x?-sign(room.x):-sign(room.z));
      vec3 sn=wall==edge.y?n.xzy:wall==edge.x?n.zyx:n;
      vec3 sv=wall==edge.y?v.xzy:wall==edge.x?v.zyx:v;
      vec3 wetLamp=underwaterLights(st,18.-wall,sn*flip,sv*flip,rough,diffuse,f0);
      // The direct path from a submerged fitting never crosses the
      // surface. Only the return from above carries the ripple image.
      float directed=aperture+beamFacing*dot(theatre,vec3(.61,.46,.075))+.95*key;
      vec3 tile=focusedBed(col,diffuse*contact,flicker,depth,bankPower[face],directed);
      col=mix(col,tile+wetLamp,wet);
    }
    if(reflecting>.5&&bath>.2&&depth>.0)col=mix(col,vec3(.003,.061,.058),.32*wet);
  }
  if(beam.w>.0){
    vec3 dir=eye-p;
    float spot=dot(-v,beam.xyz);
    vec3 cone=vec3(1.,.91,.71)*smoothstep(.772,.943,spot)*(.57+.43*smoothstep(.94,.97,spot));
    col+=beam.w*cone*(27./(.6+dot(dir,dir)))*direct(v,n,v,rough,diffuse,f0,.008);
  }
  if(id==20||id==19||id==21){
    vec3 shine=env*(.14+.86*brdf)+col*.52;
    result=vec4(shine,clamp(tint.a+.85*brdf.x,.056,.92));
  }else result=vec4(max(col,vec3(.0)),1.);
}
`,kr=`uniform sampler2D firingMap,beadMap,runupMap,fabricationMap,reliefMap;

// The two plates share coordinates. Wrapped borders and the unbroken
// metric derivatives preserve both sides of a joint at glancing angles.
// A shift selects a fired tile, independent of the tile next to it.
const vec2 plateSize=vec2(1./3.,.5);
vec2 plateCoord(vec2 cell,float span,vec2 q){
  return (cell+span*(.03125+.9375*fract(q)))*plateSize;
}
vec3 coating(vec2 cell,float span,vec2 q,vec2 shift,out vec3 colour){
  vec2 dx=dFdx(q),dy=dFdy(q),uv=plateCoord(cell,span,q+shift);
  float wide=max(dot(dx,dx),dot(dy,dy));
  float strength=1.-smoothstep(.0025,.026,wide);
  vec2 gain=plateSize*(.9375*span*min(1.,.063*inversesqrt(max(1.e-12,wide))));
  vec3 paint=textureGrad(fabricationMap,uv,dx*gain,dy*gain).rgb;
  vec3 relief=textureGrad(reliefMap,uv,dx*gain,dy*gain).rgb;
  colour=mix(vec3(1.),paint*(1./.36),strength);
  return vec3((2.*relief.xy-1.)*strength,relief.z);
}

// One cell holds the mineral runoff, structural fractures and damp patches.
// Its counterpart contains the lifted lips and hollows of fine abrasions.
vec3 deposits(vec2 q){
  vec2 uv=plateCoord(vec2(2.,1.),1.,q);
  vec2 dx=clamp(dFdx(q),-.051,.051),dy=clamp(dFdy(q),-.051,.051);
  return textureGrad(fabricationMap,uv,dx*plateSize*.9375,dy*plateSize*.9375).rgb;
}
vec3 abrasion(vec2 q){
  vec2 uv=plateCoord(vec2(2.,1.),1.,q);
  vec2 dx=dFdx(q),dy=dFdy(q);
  vec3 marks=textureGrad(reliefMap,uv,dx*plateSize*.9375,dy*plateSize*.9375).rgb-.5;
  return marks*(1.-smoothstep(.0004,.004,max(dot(dx,dx),dot(dy,dy))));
}

void patina(vec3 p,vec2 st,vec4 mat,inout vec3 n,inout vec3 albedo,inout float rough,inout float metal){
  int k=int(mat.x);
  if(k>=16&&k<=18||k==31||mat.w==144.||mat.w==146.)return;
  // Shop's rod wraps U around the circumference and V over the 8 mm
  // thickness. Recover the circular face of the two-metre clock dial.
  if(mat.w==73.)st=2.*st-1.;
  vec3 x=dFdx(p),y=dFdy(p);
  vec2 a=dFdx(st),b=dFdy(st);
  vec3 edge=abs(p-vec3(0.,18.,0.));
  float radial=max(edge.x,max(edge.y,edge.z));
  // Both entrance galleries retain their own floor beyond the south wall.
  bool gallery=p.z>=17.95&&edge.y>15.25&&abs(p.x-10.8)<1.24;
  if(gallery)radial=edge.y;
  float depth=radial-18.;
  bool small=mat.w==93.,wheel=small||mat.w==91.,braid=mat.w==92.;
  // The angular coordinate of both lane wheels is .08 m per radian.
  // Two repeats on the smaller shell cover the same area as three on
  // the larger. Vary the spacing over one turn without opening the join.
  vec2 capUV=vec2(st.x*9.44,st.y*1.989437);
  if(wheel)capUV=st*vec2(6.18,small?3.978874:5.96831)+.327*floor((st.y+.017)/.54)+.078*cos(12.5*st.y+vec2(0.,1.571));
  vec4 climate=texture(noiseMap,wheel||braid?capUV:st*.341)-.5;
  vec4 dust=texture(noiseMap,wheel||braid?capUV*2.:st*2.23)-.5;
  if(!wheel&&!braid)capUV=st*(k==2?2.62:k==10?2.81:1.26)+climate.rg*.004;
  vec4 caps=texture(beadMap,capUV);
  vec2 profile=caps.rg-.50196;
  vec2 slope=.061*dust.ga;
  vec3 pigment,detail;
  float spray=0.;
  switch(braid?6:k){
    case 2: {
      // A press roll sets the joint width, shoulder and crown. One of a
      // hundred actual glaze samples supplies local crazing, the chipped
      // biscuit and mottled mortar. The lime wash spans adjacent tiles.
      vec2 grid=st*vec2(mat.w==2.?4.:8.,8.);
      vec4 face=texture(firingMap,grid*.25);
      vec3 seed=fract(11.*textureLod(noiseMap,mat2(.661,.297,-.283,.475)*floor(grid)+.37,0.).rga);
      vec2 phase=(floor(seed.xy*10.)-floor(grid))*.1;
      vec3 lime;
      vec3 scale=coating(vec2(0.,1.),1.,st*.783,vec2(0.),lime);
      detail=coating(vec2(2.,0.),1.,grid*.1,phase,pigment);
      float tile=1.-smoothstep(.28,1.,length(fwidth(grid)));
      float joint=1.-face.b;
      float chalk=smoothstep(.095,.49,1.-lime.g+.23*climate.r+.16*dust.g);
      float chip=smoothstep(.39,.84,1.-pigment.g)*tile;
      // The shell nearest the tile owns its level, including the deep
      // coves. The apron always follows the long axis of this basin.
      int basin=radial==edge.y?(p.y<18.?0:5):radial==edge.x?(p.x<0.?1:3):(p.z<0.?2:4);
      vec2 local=(radial==edge.y?edge.xz:radial==edge.x?edge.zy:edge.xy)-vec2(12.5,8.);
      float dry=smoothstep(.25,2.28,max(local.x,local.y));
      float exposed=smoothstep(-.062,.032,-levels[basin]-depth);
      float pooled=1.-smoothstep(.074,.121,rough);
      float waterline=1.-smoothstep(.025,.184,abs(depth-.105+.064*climate.g));
      // The grips darken in separate patches on the lip and the passage
      // holds an irregular wet band beside the floor drains.
      float load=gallery?.107+.17*(1.-smoothstep(.0,.42,-depth)):.224-.36*dry;
      float wet=smoothstep(-.054,.091,climate.r+.59*climate.g+.57*(1.-lime.g)+.17*dust.g+load);
      // Each side of the six decks receives the actual overrun. The
      // receding water leaves a longer print in porous grout and chips.
      float rim=max(local.x,local.y),wash=0.;
      if(!gallery&&rim>-.08&&rim<1.91&&abs(depth)<.058){
        vec2 deck=radial==edge.y?p.xz:radial==edge.x?vec2(p.z,p.y-18.):vec2(p.x,p.y-18.);
        deck*=vec2(basin==1||basin==4||basin==5?-1.:1.,basin>0&&basin<5?-1.:1.);
        bool end=local.x>local.y;
        float along=end?deck.y/16.:deck.x/25.;
        float side=end?(deck.x<0.?3.:2.):(deck.y<0.?1.:0.);
        float count=float(textureSize(runupMap,0).x);
        float steps=end?floor((count-1.)*16./25.):count-1.;
        float u=(.5+(.5+along)*steps)/count;
        vec2 tide=1.6*textureLod(runupMap,vec2(u,(float(basin)*4.+side+.5)/24.),0.).rg;
        float front=max(tide.x,tide.y);
        float fringe=front+.19*climate.g+.12*(1.-lime.g)+.084*dust.a+.047*joint;
        wash=smoothstep(.012,.14,front)*(1.-smoothstep(-.04,.115,rim-fringe));
        wet=max(wet,wash);
      }
      wet=max(wet,1.-exposed);
      float dirt=clamp(.79*chalk+.33*waterline+.19*climate.g+.18,0.,1.);
      albedo*=mix(vec3(1.),pigment,.51+.17*chip)*mix(vec3(1.),lime,.58);
      albedo*=1.+.145*(seed.b-.5)*tile-.127*wet-.18*caps.a;
      albedo=mix(albedo,vec3(.446,.366,.248),.19*chalk+.089*chip);
      vec3 cement=vec3(.17,.148,.114)*(.58+.47*lime.g+.48*dust.a-.33*wet-.33*dirt);
      albedo=mix(albedo,cement,joint);
      rough=clamp(rough+.74*(detail.z-.15)+.54*(scale.z-.16),.12,.68);
      rough=mix(rough,.077+.069*scale.z+.056*dust.g,.91*wet)+.104*dirt+.12*caps.a;
      rough=mix(rough,.732-.26*wet,joint);
      slope=(face.rg-.50196)*.785+.031*tile*(seed.yz-.5);
      slope+=(.31*detail.xy+.53*scale.xy)*(1.-.63*wet)+.19*dust.ga*joint;
      spray=(1.-joint)*smoothstep(-.41,.062,climate.g+dust.r)*exposed;
      albedo*=1.-.173*wash;
      spray=max(spray,.74*wash*(1.-joint));
      rough=mix(rough,.068,.79*wash);
      slope*=1.-.60*wash;
      rough=mix(rough,.067,pooled);
      slope*=1.-.88*pooled;
      spray*=1.-pooled;
      // The leading beads travel faster than the film they pull down a
      // newly exposed wall. The shoulder bends the reflected light. Both
      // effects disappear under the advancing meniscus during the refill.
      bool drain=basin==sourceFace&&depth>.1&&depth<2.48&&!gallery;
      if(drain||gallery&&abs(n.y)<.3){
        float speed=drain?.24:.015;
        vec2 path=vec2(st.x*1.82+climate.g*.013,st.y*.86+time*speed);
        float run=texture(firingMap,path).a;
        float border=texture(firingMap,path+vec2(.002,0.)).a-run;
        vec4 drop=texture(beadMap,vec2(path.x,st.y*1.76+time*speed*2.94));
        float flow=drain?wave.y*exposed*smoothstep(.1,.22,depth):.53;
        float film=flow*run;
        rough=mix(rough,.059,max(film,flow*drop.b));
        albedo*=1.-.194*film;
        slope+=flow*((drop.rg-.50196)+vec2(-1.17*border,.021*run));
      }
      break;
    }
    case 11: case 0: case 35: case 36: case 40: {
      // The timber imprint and the fine aggregate run through the cast
      // panels. Horizontal treads and repairs reveal more exposed stone.
      vec3 aggregate;
      vec3 pores=coating(vec2(1.,0.),1.,st*1.316,vec2(0.),aggregate);
      detail=coating(vec2(0.),1.,st*.642,vec2(0.),pigment);
      float stone=k==11?.24+.13*smoothstep(.08,.79,abs(n.y)):.76;
      vec3 mineral=mix(pigment,aggregate,stone);
      vec2 wall=abs(n.y)>.7?p.xz:vec2(abs(n.x)>.7?p.z:p.x,p.y);
      vec3 climateWall=texture(noiseMap,wall*vec2(.071,.049)+n.xz*.27).rgb-.5;
      float rain=0.,split=0.;
      if(k==11&&abs(depth)<.041&&abs(n.y)<.3&&!gallery){
        // The head of each stain is fixed to an actual horizontal pour
        // joint. A change in panel UVs must never interrupt a long drip.
        float top=p.y<2.55?2.55:p.y<5.5?5.5:p.y<7.05?7.05:p.y<28.95?
          7.05+3.65*ceil((p.y-7.05)/3.65):p.y<30.5?30.5:p.y<33.45?33.45:36.;
        // The station lines coincide with the edges of the poured panels.
        // Choose the extent and orientation once per stain, not per board.
        float span=abs(wall.x);
        float bay=sign(wall.x)*(span<4.5?1.:span<8.5?2.:span<12.5?3.:span<14.49?4.:5.);
        vec3 seed=fract(9.67*textureLod(noiseMap,vec2(bay*.327,top*.153)+n.xz*vec2(.363,-.441),0.).rgb);
        float run=(top-p.y)*(.254+.133*seed.b+.15*climateWall.r);
        float stretch=(.144+.147*seed.r)*(seed.g>.5?1.:-1.);
        vec2 leak=vec2(wall.x*stretch+seed.b,1.-clamp(run,.008,.988));
        vec3 marks=deposits(leak);
        float fault=smoothstep(-.12,.25,.79*climateWall.g+.41*climateWall.b+.29*seed.g-.082+.16*smoothstep(29.,35.,p.y));
        rain=smoothstep(.015,.63,marks.r+.29*marks.b-.16+.18*dust.g)*
          (1.-smoothstep(.72,.99,run))*(.105+.895*fault);
        float wick=1.-smoothstep(.02,.37+.224*climate.g+.19*dust.a,18.-edge.y);
        rain=max(rain,wick*(.37+.34*climate.r+.135*marks.b));
        split=min(1.,marks.g*1.54)*smoothstep(.06,.38,climateWall.r+.133*climate.g);
      }
      float pit=caps.b*(.32+.49*climate.r);
      albedo*=clamp(mineral*(.985+.39*climateWall.r+.17*climate.g-.64*pit),vec3(.135),vec3(1.72));
      albedo*=mix(vec3(1.),vec3(.37,.343,.293),rain)*(1.-.72*split);
      slope=mix(detail.xy,pores.xy,stone)*.79+pores.xy*.201-profile*.49;
      rough+=mix(detail.z-.729,pores.z-.65,stone)+.117*pit-.246*rain;
      break;
    }
    case 1: case 45: {
      detail=coating(vec2(1.5,1.5),.5,st*vec2(.84,1.32),vec2(0.),pigment);
      albedo*=mix(vec3(1.),pigment,.67);
      rough+=.73*(detail.z-.49)+.17*caps.a;
      slope=detail.xy*.48;
      spray=.36;
      break;
    }
    case 3: {
      // The scoreboard paper has absorbed moisture through the fibres.
      // Keep the separately printed score marks sharp.
      detail=coating(vec2(0.,1.),1.,st*.74,vec2(0.),pigment);
      float damp=smoothstep(.11,.38,1.-pigment.g+.33*climate.g);
      albedo*=mix(vec3(1.),pigment,.54)*(1.-.22*damp);
      slope=.39*detail.xy+.056*dust.ga;
      rough-=.28*damp;
      break;
    }
    case 20: {
      // Fog lies just inside the gasket of the dished lenses. Keep the
      // optical centres clear. Individual beads have their own geometry.
      bool lens=mat.w==143.;
      vec3 scratch=abrasion(lens?st*vec2(.236,.168):st*1.74);
      float mist=lens?smoothstep(.276,.41,length(st-.5)+.05*climate.g):0.;
      float wear=smoothstep(.052,.408,abs(scratch.b));
      rough+=.16*wear+.138*mist;
      slope=.088*scratch.xy+(.008+.024*mist)*dust.ga;
      spray=lens?.16:mat.w==145.?.48:0.;
      break;
    }
    case 10: case 8: case 7: {
      // Brushed stainless, coarse zinc and oxidised fixings. Hard water
      // dries on the shoe and leaves a ring just above the tide mark.
      vec3 scratch=abrasion(st*1.75);
      detail=coating(vec2(1.5,1.),.5,st*.917,vec2(0.),pigment);
      vec4 line=texture(noiseMap,st*vec2(6.8,.31))-.5;
      float salt=1.-smoothstep(.004,.035,abs(depth-.105+.036*climate.g+.014*dust.r));
      float shoe=1.-smoothstep(.024,.089,abs(depth));
      float lime=max(salt,shoe*.81)*(.68+.54*climate.g);
      float wear=smoothstep(.041,.38,abs(scratch.z));
      float oxide=smoothstep(.056,.426,pigment.r-pigment.b)*(k==10?.19:.87);
      float satin=k==10?.203:.59;
      metal*=1.-max(.72*lime,.84*oxide);
      rough+=.173*lime+.124*wear+.117*line.a+satin*(detail.z-.33)+.169*oxide;
      albedo*=mix(vec3(1.),pigment,satin)*(1.+.137*line.r-.24*wear);
      albedo*=mix(vec3(1.),vec3(.59,.48,.326),lime);
      slope=vec2(line.a,.22*dust.a)*(.039+.34*rough)+.42*scratch.xy+satin*detail.xy;
      spray=k==10?.88:.27;
      break;
    }
    case 23: case 6: {
      // Real pile and individual threads. The cable turns three strands
      // around its axis. Water sticks fibres together at the wet hems.
      vec2 cloth=braid?vec2(st.x*6.74,st.y*1.989437):st*1.23;
      detail=coating(vec2(1.,1.5),.5,cloth,vec2(0.),pigment);
      vec2 phase=braid?vec2(379.*st.x-37.5*st.y,817.*st.x+62.5*st.y):st*vec2(1098.,1424.);
      vec2 loop=sin(phase+.28*dust.ga)*(1.-smoothstep(vec2(.88),vec2(3.42),fwidth(phase)));
      float wet=braid?1.:smoothstep(.082,.43,climate.r+.3*climate.g+.263*detail.z-.21);
      float nap=k==23?1.:.79;
      albedo*=mix(vec3(1.),pigment,.48)*(.992-.32*wet+(braid?.32:.138)*loop.x+.08*loop.y);
      slope=nap*(1.15*detail.xy+.31*loop)*(1.-.19*wet);
      float edgeLight=1.-clamp(dot(normalize(eye-p),n),0.,1.);
      albedo*=1.+.31*nap*edgeLight*edgeLight;
      rough+=.7*(detail.z-.83)-.174*wet+.069*dust.g;
      spray=braid?.74:0.;
      break;
    }
    case 24: case 26: case 27: case 28: {
      // The goggle cups, retaining ring and elastic have translucent
      // amber edges and a smooth finish, including the soft seals.
      if(mat.w==142.){
        vec3 scuff=abrasion(st*2.57);
        float rim=1.-clamp(dot(n,normalize(eye-p)),.0,1.);
        albedo*=1.+vec3(.028,.154,.27)*rim*rim+.053*dust.g;
        slope=.144*scuff.xy+.013*dust.ga;
        rough=min(.283,rough)+.131*abs(scuff.b);
        spray=.46;
        break;
      }
      // Moulded plastic, stepped rubber and older vitreous enamel pick
      // up different amounts of the same wear. The iron shows through
      // only at the deepest chips in a painted or enamelled object.
      bool seat=!wheel&&k==24&&albedo.r>.62&&albedo.g>.29&&albedo.b<.07;
      vec2 coatUV=wheel?capUV*(small?.5:1./3.):st*.942;
      detail=coating(vec2(1.),.5,coatUV,vec2(0.),pigment);
      vec3 scratch=abrasion(wheel?capUV:st*1.76);
      float wear=smoothstep(.049,.362,abs(scratch.z)+.57*caps.a);
      float fleck=smoothstep(.539,.756,detail.z);
      float rust=wheel||seat||k==27||k==28?0.:fleck;
      float polish=seat?smoothstep(.008,.264,climate.r+.1*dust.g):0.;
      albedo*=mix(vec3(1.),pigment,k==27?.28:.72)*(1.+.107*climate.r-.138*wear-.126*polish);
      albedo=mix(albedo,vec3(.515,.448,.346),(.086+.17*max(scratch.z,0.))*wear);
      albedo=mix(albedo,vec3(.18,.082,.038),.79*rust);
      metal=mix(metal,.24,rust);
      rough+=.66*(detail.z-.40)+.174*wear+.091*rust-.087*polish;
      slope=(.28*detail.xy+.354*scratch.xy)*(k==27?1.64:.91);
      spray=wheel?1.:k==27?.16:seat?.12:.36;
      if(mat.w==73.){
        // Dry vitreous enamel behind the crystal. The ageing gasket
        // stains the outer track without obscuring the minute marks.
        float seal=smoothstep(.84,1.,length(st)+.054*dust.g)*(.73+.54*climate.r);
        albedo*=mix(vec3(1.),vec3(.805,.659,.398),seal);
        rough+=.107*seal;
        spray=0.;
      }else if(wheel){
        // The moulded dishes meet the nylon rope in a dark recess.
        float outer=smoothstep(.146,.98,tint.a);
        float speck=smoothstep(.163,.348,.54*dust.a-.76*scratch.z+.65*caps.a+.19*fleck);
        albedo*=(.354+.646*outer)*(1.-.76*speck);
        rough=mix(rough,.087+.072*dust.g,.83*outer)+.11*speck;
        float end=small?.046:.059296;
        float seam=abs(st.x)-step(.5*end,abs(st.x))*end;
        float width=max(.0002,fwidth(st.x));
        float lip=(1.-smoothstep(.0005,.0015+width,abs(seam)))*.002/(.002+width);
        albedo*=1.-.25*lip;
        slope.x+=sign(st.x*seam)*lip*.17;
      }else if(k==27&&albedo.r>.32&&albedo.b>.24){
        vec2 skew=vec2(st.x+st.y,st.x-st.y)*28.;
        float grip=1.-smoothstep(.31,.92,length(fwidth(skew)));
        vec2 tread=cos(6.2831853*skew);
        albedo*=1.+.093*grip*(tread.x+tread.y);
        slope+=.166*grip*vec2(tread.x+tread.y,tread.x-tread.y);
      }
      break;
    }
  }
  // A cap casts a dark crescent opposite the light it gathers. Reflections
  // come from the actual hall via its perturbed normal and low roughness.
  float ring=smoothstep(.006,.111,dot(profile,profile))*spray;
  float lens=ring*smoothstep(-.061,.262,profile.y-.48*profile.x);
  albedo=mix(albedo*(1.-.53*ring),vec3(.93,.976,1.),lens*(wheel?.88:.59));
  // Keep light porcelain and pale ivories inside the reflectance range,
  // retaining variations in the highlight side of the calibrated scans.
  vec3 high=max(vec3(0.),albedo-.76);
  albedo=max(vec3(0.),albedo-high+high/(1.+4.2*high));
  rough=clamp(mix(rough,.065,spray*caps.b),.057,.978);
  // Recover both grain directions from the deformed surface itself.
  // The brush marks follow a bent rail and the floats keep their own
  // abrasions and water beads when the moving current rolls them over.
  slope+=profile*spray*1.7;
  vec3 i=cross(y,n),j=cross(n,x);
  vec3 t=i*a.x+j*b.x,s=i*a.y+j*b.y;
  float gain=inversesqrt(max(1.e-22,max(dot(t,t),dot(s,s))));
  n=normalize(n+sign(dot(x,i))*gain*(t*slope.x+s*slope.y));
}
`,Fr=`uniform highp sampler3D renverseIrradiance;
uniform sampler2D renverseContact;

// The passage walls, floor and soffit occupy the unused pool cutouts.
// Their three plates carry sky occlusion, fluorescent and cage shadows.
bool galleryReceiver(vec3 p,vec3 n,out vec2 coord){
  float x=p.x-10.8,y=18.-abs(p.y);
  if(p.z<18.||p.z>27.7||abs(x)>1.108||y<-.008||y>2.558)return false;
  float t;
  if(n.y*sign(p.y)<-.85&&abs(y)<.008)t=1.5*x-5.85;
  else if(n.y*sign(p.y)>.85&&abs(y-2.55)<.008)t=1.5*x-1.95;
  else if(n.x>.85&&abs(x+1.1)<.008)t=1.5*(y-1.275)+1.95;
  else if(n.x<-.85&&abs(x-1.1)<.008)t=1.5*(y-1.275)+5.85;
  else return false;
  coord=vec2(.5,.5+step(0.,p.y))+vec2(1.5*(p.z-22.85),t)/36.;
  return true;
}

float contactSample(vec2 uv,float col){
  return textureLod(renverseContact,(uv+vec2(col,0.))/vec2(3.,2.),0.).r;
}

vec2 galleryVisibility(vec3 room,vec3 n){
  vec2 uv;
  if(!galleryReceiver(room,n,uv))return vec2(1.);
  vec2 light=vec2(contactSample(uv,0.),contactSample(uv,2.));
  return light*mix(.69,1.,contactSample(uv,1.));
}

// st uses the two remaining world axes in X,Y,Z order. Each walking
// surface replaces the texels of the hidden deck immediately beneath it.
bool deckReceiver(vec3 p,vec3 n,out vec2 st,out float col,out float row,out float h){
  float side;
  if(abs(n.x)>.85){st=p.yz;col=0.;side=n.x;h=p.x;}
  else if(abs(n.y)>.85){st=p.xz;col=1.;side=n.y;h=p.y;}
  else if(abs(n.z)>.85){st=p.xy;col=2.;side=n.z;h=p.z;}
  else return false;
  if(max(abs(st.x),abs(st.y))>18.)return false;
  vec2 local=abs(col==0.?st.yx:st);
  if(local.x<12.48&&local.y<7.98)return false;
  row=step(side,0.);
  h=18.+h*sign(side);
  if(abs(h)<.008)return true;
  if(abs(h-.142)<.008&&local.x<12.5&&local.y>11.1&&local.y<13.2&&
     (col!=1.||(row==1.&&p.z<0.)))return true;
  if(col==1.&&row==0.&&p.x> -14.81&&p.x< -14.22&&abs(h-.43)<.008)return true;
  if(max(local.x,local.y)>17.2&&
     min(abs(h-.652),min(abs(h-.75),abs(h-.602)))<.004)return true;
  if(col!=1.){
    if(local.x>15.75&&local.x<17.2&&abs(h-.062)<.004)return true;
    if(p.y< -12.9&&p.y> -17.18&&
       min(abs(h-.028),min(abs(h-.052),abs(h-.057)))<.003)return true;
  }
  return col==1.&&local.x<12.5&&(row==0.||p.z>0.)&&local.y>11.94&&local.y<14.71&&
    h>.145&&h<1.25&&abs(h-.155*round(h/.155))<.008;
}

// Front returns, risers and the rear face of the stands have their own
// charts. Test both orientation and position to avoid dimming handrails.
bool standReceiver(vec3 p,vec3 n,out vec2 st,out float col,out float row){
  // Shallow wall stands run along Z on the west and east faces.
  if(abs(n.y)>.9&&abs(p.y)>11.1&&abs(p.y)<13.2){
    bool westEast=abs(p.x)>17.85;
    float wall=westEast?p.x:p.z,along=westEast?p.z:p.x;
    float level=18.-abs(wall);
    if(level<-.003||level>.145||abs(along)>12.5)return false;
    bool front=n.y*p.y<0.;
    col=westEast?0.:2.;
    row=step(0.,wall);
    st=westEast?vec2(.61*along,sign(p.y)*((front?8.1:8.5)+level)):
      vec2(sign(p.y)*((front?11.65:12.)+level),.61*along);
    return true;
  }
  float h=18.-abs(p.y);
  if(h<-.004||h>1.25)return false;
  col=1.;
  row=step(0.,p.y);
  if(abs(n.z)>.9&&abs(p.x)<12.5){
    float z=abs(p.z),d=z-12.04;
    if(row==1.&&h<.145&&p.z< -11.1&&p.z> -13.2){
      st=vec2(-(n.z>0.?11.65:12.)-h,.61*p.x);
      return true;
    }
    float edge=d-.325*round(d/.325);
    bool front=p.z*n.z<0.&&d>-.044&&d<2.29&&edge>-.044&&edge<.009;
    bool rear=p.z*n.z>0.&&abs(z-14.64)<.008;
    if(front||rear){
      st=vec2(sign(p.z)*((front?7.45:9.1)+h),.61*p.x);
      return true;
    }
  }
  if(row==0.&&h<.434&&abs(n.x)>.90&&abs(p.z)<12.){
    bool front=n.x>0.&&p.x> -14.306&&p.x< -14.254;
    bool rear=n.x<0.&&abs(p.x+14.788)<.008;
    if(front||rear){
      st=vec2(sign(n.x)*(11.+h),.61*p.z);
      return true;
    }
  }
  return false;
}

float deckContact(vec3 room,vec3 n){
  vec2 st;
  float col,row,h;
  if(room.z>18.)return galleryReceiver(room,n,st)?contactSample(st,1.):1.;
  if(!deckReceiver(room,n,st,col,row,h)&&!standReceiver(room,n,st,col,row))return 1.;
  vec2 uv=clamp(.5+st/36.,vec2(.5/1152.),vec2(1.-.5/1152.));
  return contactSample(uv+vec2(.0,row),col);
}

// Each bank casts through its own eight finite apertures. Two source
// triplets use the free end caps of the 3D field. Share one row between
// adjacent strips so hardware interpolation is continuous across joins.
void bankVisibility(vec3 room,vec3 n,out vec3 first,out vec3 last){
  vec2 st;
  float col,row,h;
  float contact=deckContact(room,n);
  first=vec3(contact);
  last=vec3(contact);
  if(!deckReceiver(room,n,st,col,row,h))return;
  vec2 t=clamp(.5+st/36.,0.,1.)*vec2(165.,150.);
  float band=min(4.,floor(t.y/30.));
  vec3 at=vec3(t.x,t.y-30.*band+83.*col+52.*row,band)+.5;
  vec4 a=textureLod(renverseIrradiance,at/vec3(166.,249.,83.),0.);
  vec4 b=textureLod(renverseIrradiance,(at+vec3(0.,0.,78.))/vec3(166.,249.,83.),0.);
  // Reject a different elevation near a raised tread. Restore subpixel
  // contacts with the ratio of local visibility to its broad footprint.
  float support=1.-smoothstep(2.,10.,abs(a.a*255.-16.-128.*h));
  float fine=min(1.,(.06+contact)/(.16+.90*b.a));
  first=mix(first,(1.-a.rgb)*fine,support);
  last=mix(last,(1.-b.rgb)*fine,support);
}

// Decode each cosine integral before mixing its angular contribution.
// The square root of a bounded rational curve retains dark differences
// under the stands and the high return near a sunlit tile in one byte.
vec4 renverseDiffuse(vec3 uvw){
  vec4 sampleValue=textureLod(renverseIrradiance,uvw,0.);
  vec3 v=sampleValue.rgb*sampleValue.rgb;
  return vec4(.45*v/(1.-v),sampleValue.a);
}

// Concentric sample intervals preserve the first 5 cm at every wall.
// The pitch opens up in mid-air and tightens again around the stands.
// The last five layers belong to the recesses behind the coping.
vec3 indirectLight(vec3 p,vec3 n,out float contact){
  vec3 room=p-vec3(0.,18.,0.);
  vec3 q=room+n*.135;
  vec3 a=abs(q);
  vec3 reach=vec3(17.95)+2.6*vec3(
    a.y<8.01&&a.z<12.51?1.:0.,
    a.x<12.51&&a.z<8.01?1.:0.,
    a.x<12.51&&a.y<8.01?1.:0.);
  a=min(a,reach);
  vec3 steps=min(a,vec3(8.))+2.5*clamp(a-8.,0.,8.)
             +(8./1.95)*clamp(a-16.,0.,1.95)+max(a-17.95,vec3(0.))/.52;
  vec3 base=(41.5+sign(q)*steps)/vec3(166.,249.,83.);
  // The two gallery strips reuse the unused corners of the wet layers.
  bool gallery=room.z>18.&&abs(room.x-10.8)<1.4&&abs(room.y)>15.1;
  if(gallery){
    vec3 passage=vec3((q.x-9.8)*2.,(17.92-abs(q.y))*5.,(q.z-17.95)*5.);
    vec3 corner=vec3(room.y>0.?78.:0.,6.,17.);
    base=(corner+clamp(passage,vec3(0.),vec3(4.,12.,48.))+.5)/vec3(166.,249.,83.);
  }
  vec3 side=.5*step(n,vec3(0.));
  vec4 x=renverseDiffuse(base+vec3(side.x,0.,0.));
  vec4 y=renverseDiffuse(base+vec3(side.y,1./3.,0.));
  vec4 z=renverseDiffuse(base+vec3(side.z,2./3.,0.));
  vec3 w=n*n;
  vec3 indirect=w.x*x.rgb+w.y*y.rgb+w.z*z.rgb;
  // Alpha is a fraction of the returned light from one circuit. During
  // a relay change, fetch the three opposite lobes for the other shares.
  // Sun, underwater lamps, service lights and cages remain independent.
  if(inertia.x+abs(inertia.z-1.)+abs(inertia.w-1.)>.001){
    vec3 fixedSide=vec3(x.a,y.a,z.a);
    vec3 opposite=vec3(
      textureLod(renverseIrradiance,base+vec3(.5-side.x,0.,0.),0.).a,
      textureLod(renverseIrradiance,base+vec3(.5-side.y,1./3.,0.),0.).a,
      textureLod(renverseIrradiance,base+vec3(.5-side.z,2./3.,0.),0.).a);
    vec3 even=mix(fixedSide,opposite,2.*side);
    vec3 odd=mix(opposite,fixedSide,2.*side);
    float delta=dot(even,vec3(bankPower[0],bankPower[2],bankPower[4])-1.)
      +dot(odd,vec3(bankPower[1],bankPower[3],bankPower[5])-1.);
    vec3 response=vec3(1.+delta);
    float pan=inertia.x*(gallery?1.-smoothstep(18.,20.,room.z):1.);
    if(pan>.001){
      // Each column of the six-lobe atlas includes five shared slices
      // of the projected beam's indirect RGB change at the second stop.
      vec3 t=clamp(room+18.,vec3(0.),vec3(36.))*vec3(2./3.,.5,1.);
      float block=min(floor(t.x*.25),5.);
      vec3 at=vec3(t.x-4.*block,64.+t.y,23.+t.z);
      at+=vec3(mod(block,2.),floor(block*.5),0.)*83.;
      vec3 shift=textureLod(renverseIrradiance,(at+.5)/vec3(166.,249.,83.),0.).rgb;
      response+=(shift*255.-128.)*(pan/96.);
    }
    indirect*=max(vec3(.0),response);
  }
  contact=deckContact(room,n);
  return contact*indirect;
}
`,Lr=`precision highp float;
precision highp int;
in vec2 uv;
layout(location=0) out vec4 result;
layout(location=1) out vec4 chroma;
uniform mat4 cubeInv;
uniform sampler2D depthTex,noiseMap;
uniform vec3 eye,sunDir;
uniform float frame,air,occlusion,time,below;
uniform vec4 beam,inertia;
uniform mat4 cubeSunVP;
uniform sampler2D cubeSun;
#include <projector>

#include <contactReturn>

vec3 pointAt(vec2 st){
  vec4 h=cubeInv*vec4(2.*vec3(st,textureLod(depthTex,st,0.).r)-1.,1.);
  return h.xyz/max(.00001,h.w);
}

// Integrate only the part of the view ray inside the light prism.
// At a grazing angle a fixed-step march used to miss entire mullions.
float shafts(vec3 d,float lengthToWall,float hash){
  vec2 slope=sunDir.xy/-sunDir.z;
  vec2 start=eye.xy+(eye.z+18.)*slope-vec2(10.5,34.605);
  vec2 rate=d.xy+d.z*slope;
  vec2 div=1./(rate+vec2(.0000001));
  vec2 a=(-vec2(6.16,.525)-start)*div,b=(vec2(6.16,.525)-start)*div;
  float first=max(.0,max(min(a.x,b.x),min(a.y,b.y)));
  float last=min(lengthToWall,min(max(a.x,b.x),max(a.y,b.y)));
  if(first>=last)return 0.;
  float energy=.0;
#ifdef SMALL
  const int N=5;
#else
  const int N=12;
#endif
  float stride=(last-first)/float(N);
  for(int i=0;i<N;i++){
    float t=first+(float(i)+hash)*stride;
    vec2 xy=start+rate*t;
    vec3 p=eye+d*t;
    float height=max(.0,18.+p.z);
    float width=.006+.0048*height;
    vec2 edge=vec2(5.905,.38)-abs(xy);
    float head=smoothstep(-width,width,min(edge.x,edge.y));
    // 12 lights, two deep piers, a single tilted bronze louvre.
    float pier=abs(abs(xy.x)-2.)-.165;
    float upright=abs(fract(xy.x+.5)-.5)-.065;
    float slat=abs(xy.y+.215)-.018;
    float w=smoothstep(-width,width,min(pier,upright))*smoothstep(-width,width,slat);
    vec3 shadow=.5+.5*(cubeSunVP*vec4(p,1.)).xyz;
    float z=textureLod(cubeSun,shadow.xy,0.).x;
    w*=smoothstep(-.00018,.00012,z-shadow.z+.00025);
    vec2 advect=vec2(.011,-.015)*time+vec2(.21,-.18)*inertia.x;
    vec3 motes=textureLod(noiseMap,p.xy*.065+p.zy*.048+advect,1.).rgb;
    float density=.33+.55*motes.x+.6*motes.y;
    energy+=head*w*density*exp(-.051*height);
  }
  float mu=max(.0,dot(d,sunDir));
  return energy*stride*(.48+1.15*pow(mu,4.)+3.5*pow(mu,16.));
}

// Intersect the viewing ray with the actual swept Fresnel cone before
// integrating. Sampling only that segment keeps the shafts stable close
// to the lamp and avoids fog spilling behind its housing or the walls.
vec3 volume(vec3 d,float len,float hash){
  vec3 offset=eye-projectorOrigin;
  float fd=dot(projectorAxis,d),fo=dot(projectorAxis,offset);
  float a=fd*fd-.842724,b=fo*fd-.842724*dot(offset,d),c=fo*fo-.842724*dot(offset,offset);
  float det=b*b-a*c;
  if(det<=0.||max(fo,fo+len*fd)<.45)return vec3(.0);
  float root=sqrt(det);
  float invA=1./(abs(a)<1.e-6?1.e-6:a);
  float u=(-b-root)*invA,v=(-b+root)*invA;
  float start=.0,end=len;
  if(a<.0){start=max(.0,min(u,v));end=min(len,max(u,v));}
  else if(fd>.0)start=max(.0,max(u,v));
  else end=min(len,min(u,v));
  if(start>=end)return vec3(.0);
  vec3 sum=vec3(0.);
#ifdef SMALL
  const int taps=6;
#else
  const int taps=12;
#endif
  float stride=(end-start)/float(taps);
  for(int i=0;i<taps;i++){
    float t=start+(float(i)+hash)*stride;
    vec3 delta=offset+t*d;
    float d2=dot(delta,delta);
    float invRange=inversesqrt(max(.001,d2));
    vec3 dir=delta*invRange;
    vec3 q=eye+t*d;
    vec4 cp=projectorVP*vec4(q,1.);
    vec3 st=.5+.5*cp.xyz/max(.0001,cp.w);
    float z=textureLod(projectorDepth,st.xy,0.).x;
    float mask=smoothstep(-.0002,.00032,z-st.z+.00018);
    float haze=textureLod(noiseMap,.085*q.xz+.061*q.xy+time*vec2(.009,.016),1.6).g;
    float scatter=.51+.64*haze;
    float phase=.64+4.4*pow(max(.0,dot(-dir,d)),7.);
    vec3 transmission=curtain(st,d2*invRange);
    sum+=transmission*(phase*scatter*mask*coneRadii(dir)*smoothstep(.46,1.7,cp.w)/(1.7+d2));
  }
  return sum*tungsten*(.00021*stride*projectorPower);
}

float contact(vec3 p,float range,vec2 sampleUV,float hash,out vec3 local){
  local=vec3(0.);
  if(occlusion<.001)return 1.;
  vec3 a=dFdx(p),b=dFdy(p);
  vec3 normal=normalize(cross(a,b));
  if(dot(normal,p-eye)>0.)normal=-normal;
  float angle=6.2831853*hash;
  vec2 axis=vec2(cos(angle),sin(angle));
  vec2 pitch=vec2(1.,float(textureSize(depthTex,0).x)/float(textureSize(depthTex,0).y));
  float radius=clamp(.22/range,.0036,.124);
  float amount=0.,nearWeight=0.;
  vec3 inner=vec3(0.),outer=vec3(0.);
#ifdef SMALL
  const int N=4;
#else
  const int N=9;
#endif
  for(int k=0;k<N;k++){
    float r=(.38+float(k))/float(N);
    vec2 tap=sampleUV+axis*pitch*radius*r*r;
    vec3 q=pointAt(tap)-p;
    float len=length(q);
    float weight=max(0.,dot(normal,q)/max(.0001,len)-.098)*(1.-smoothstep(.02,.39,len));
    amount+=weight;
    if(k<N/2){
      nearWeight+=weight;
      if(weight>inner.z)inner=vec3(tap,weight);
    }else if(weight>outer.z)outer=vec3(tap,weight);
    axis=mat2(-.7373689,.6754903,-.6754903,-.7373689)*axis;
  }
  float vis=1.-occlusion*min(.69,amount*(2.11/float(N)));
  local=contactReturn(sampleUV,inner,outer,nearWeight/max(amount,1.e-6),vis,range);
  return vis;
}
void main(){
  vec2 size=vec2(textureSize(depthTex,0));
  vec2 st=(floor(uv*size)+.5)/size;
  vec3 p=pointAt(st),delta=p-eye;
  float d=max(.0001,length(delta));
  vec3 ray=delta/d;
  float hash=fract(52.982*fract(dot(gl_FragCoord.xy+frame*.7548,vec2(.06711056,.00583715))));
  vec3 local;
  float ao=contact(p,d,st,hash,local);
  vec3 opacity=exp(-vec3(.00365,.00345,.0031)*d);
  vec3 color=(1.-opacity)*vec3(.041,.046,.052);
  if(air>.001&&below<1.)
    color+=air*(vec3(.102,.053,.0165)*shafts(ray,d,hash)+volume(ray,d,fract(.341+hash)));
  float scatter=beam.w*smoothstep(.879,.98,dot(ray,beam.xyz));
  color+=vec3(.007,.006,.005)*scatter*min(d,5.);
  if(below>.0){
    // The two optical interfaces already include attenuation up to the
    // eye. Only add a water column to objects seen without an interface.
    float k=textureLod(incidentScene,st,0.).a;
    float path=(abs(k-.24)<.005||abs(k-.18)<.005)?.0:d;
    vec3 wet=exp(-vec3(.288,.079,.057)*path);
    color=mix(color,vec3(.003,.088,.104)*(1.-wet),below);
    opacity=mix(opacity,wet,below);
  }
  result=vec4(ao*opacity*vec3(-1.,1.,1.),d);
  chroma=vec4(color+local*opacity,1.);
}
`,zn=br.replace("#include <clocks>",Ga).replace("#include <lanes>",Oa).replace("#include <belongings>",$a),kn=zr.replace("#include <projector>",Gn).replace("#include <material>",kr).replace("#include <envelope>",xa).replace("#include <irradiance>",Fr).replace("#include <focus>",ya),za=`
precision highp float;
uniform mat4 projectionMatrix,viewMatrix;
in vec3 position;
void main(){gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`,ka=`precision highp float;
out vec4 result;
void main(){result=vec4(1.);}`,Mr=`
precision highp float;
uniform sampler2D cubeColor,cubeDepth;
out vec4 result;
void main(){
  ivec2 cell=ivec2(gl_FragCoord.xy);
  result=texelFetch(cubeColor,cell,0);
  gl_FragDepth=texelFetch(cubeDepth,cell,0).r;
}`;function qr(e,a){const n=new tn,t=e?1280:3072,f=new Sn(t,t,jn),c=new Cn(t,t,{depthTexture:f,format:sn});c.discardColor=!0,c.texture.name="La Renverse · lumière rasante";const l=new ho(-27,27,27,-27,.1,94),i=new Le(0,18,0);l.position.copy(i).addScaledVector(a,47),l.lookAt(i),l.updateMatrixWorld();const o=new rt().multiplyMatrices(l.projectionMatrix,l.matrixWorldInverse),d=ot(za,ka,{},{side:bt,colorWrite:!1});d.name="La Renverse · ombres des verrières";const p=e?1536:3328,h=new Le(11.3,34.41,-17.5),u=new Vt(112,1,1,84);u.position.copy(h),u.lookAt(0,13,-.5),u.updateMatrixWorld();const m=$t().multiplyMatrices(u.projectionMatrix,u.matrixWorldInverse),v=new Cn(p,p,{format:sn,depthTexture:new Sn(p,p,jn)});return v.discardColor=!0,v.texture.name="La Renverse · contre-jour",{map:c,scene:n,texture:f,matrix:o,camera:l,material:d,field:v,source:h,window:u,lens:m}}const ft=()=>new Le,$t=()=>new rt;async function Gr(e,a,n){const{renderer:t,compact:f,main:c,colored:l}=e,i=new Le(.145,.95,-.616).normalize(),o=qr(f,i),d=He(1,1,!0),p=He(1,1,!0),h=He(1,1,!0),u=He(1,1,!0),m=He(1,1,!0),v=He(1,1,!0),z=He(1,1,!0),w=He(1,1,!0);z.texture.name="La Renverse · fenêtre de Snell",d.texture.name="La Renverse · céramique",p.texture.name="La Renverse · reflet",p.texture.generateMipmaps=!0,p.texture.minFilter=pn,p.mipLevels=5,h.texture.name="La Renverse · contre-pente";const s=new tn,x=[],r={...e.uniforms,eye:U(ft()),time:U(0),member:U(0),reflecting:U(0),cubeVP:U($t()),cubeInv:U($t()),cubeColor:U(d.texture),cubeDepth:U(d.depthTexture),clerestory:U(o.source),windowVP:U(o.lens),windowDepth:U(o.field.depthTexture),cubeSun:U(o.texture),cubeSunVP:U(o.matrix),sunDir:U(i),sunPower:U(new Le(36.2,20.3,8.52)),mirrorColor:U(p.texture),mirrorDepth:U(p.depthTexture),mirrorVP:U($t()),mirrorFace:U(-1),escapeColor:U(z.texture),escapeNormal:U(ft()),escapeVP:U($t()),escapeReady:U(0),reflectedDeck:U(null),floorPlane:U(new Je(0,0,0,80)),travel:U(0),inertia:U(new Je),bankPower:U(new Float32Array(6)),kitPatches:U(Array.from({length:4},()=>new Je(0,0,0,0))),levels:U(new Float32Array(6)),sourceFace:U(1),targetFace:U(2),wave:U(new Je),below:U(0),swimmerFoot:U(ft()),swimmerHead:U(ft()),body:U(0),beam:U(new Je(0,0,0,0)),gi:U(1),occlusion:U(1)},g=await gr(r,f,n,a.maps).catch(C=>{throw o.map.dispose(),o.field.dispose(),o.material.dispose(),C}),k=or(e,g.probe,r);delete a.maps;const P=await wr(r,f,n).catch(C=>{throw g.dispose(),o.map.dispose(),o.field.dispose(),o.material.dispose(),C}),j=Wo(f),S=_a(r,f,j),q=go(r,f),b=Fo(),y=hr(r,f),F=pr(r,j,f,za,ka),D=[],W=[new tn,new tn],L=Go(r,f,j),E=er(r,f,j),H=ot(zn,kn,r,{side:bt}),B=ot(zn,kn,r,{side:bt,transparent:!0,forceSinglePass:!0,depthWrite:!1});H.name="La Renverse · béton et faïence",B.name="La Renverse · verre et gouttelettes";const I=wo(f,ot(`#define WHEEL 1
`+zn,kn,r,{side:bt}));for(const C of I.meshes)C.onBeforeRender=()=>{r.member.value=10},f||b.add(C,0),s.add(C);for(const C of a.batches){const{geometry:M,actor:_,pass:Y}=C;Ma(M);const ee=new et(M,Y==="glass"?B:H);if(ee.onBeforeRender=()=>{r.member.value=_},ee.frustumCulled=!_,ee.matrixAutoUpdate=!1,f||b.add(ee,_),s.add(ee),!_&&(C.face===0||C.face===5)&&M.boundingBox.max.z>17.55){const ie=new et(M,ee.material);ie.onBeforeRender=ee.onBeforeRender,ie.matrixAutoUpdate=!1,W[+(C.face===5)].add(ie)}_===69&&D.push(ee),_>=70&&x.push({mesh:ee,actor:_}),!_&&Y==="solid"&&o.scene.add(new et(M,o.material))}const V=Fn(Mr,r),K=Fn((f?`#define SMALL
`:"")+Lr.replace("#include <projector>",Gn).replace("#include <contactReturn>",qa),r);V.material.depthTest=V.material.depthWrite=!0,V.material.name="La Renverse · transfert",K.material.name="La Renverse · poussière et contre-jour";async function te(C){const M=Sa(t,C),_=[r.renverseIrradiance,r.renverseContact,r.firingMap,r.beadMap,r.fabricationMap,r.reliefMap,r.runupMap].filter(Boolean).map(ee=>M(ee.value)),Y=[[o.map,o.scene.children],...F.warm,...q.passes,[d,[...s.children,k.mesh,L.coverage]],[c,[V.mesh,k.join.mesh]],...L.passes(c),[c,[E.mesh]],[l,[K.mesh]],...L.passes(h),[h,[V.mesh]]];f||Y.push([c,[k.mesh,...W[0].children,...W[1].children]]),_.push(M(g.probe),t.preparePasses(Y,C,e.extension?1:void 0)),await Promise.all(_)}let J=0;function he(){if(J===4)return!0;const C=t.getRenderTarget(),M=t.autoClear,_=t.autoClearDepth;try{t.autoClear=t.autoClearDepth=!0,J?J===1?(t.setRenderTarget(o.field),t.render(o.scene,o.window)):J===2?(t.setRenderTarget(F.map),t.render(o.scene,F.camera)):(de(R,null,e.settings),y.capture(t,s)):(t.setRenderTarget(o.map),t.render(o.scene,o.camera)),J++}finally{t.autoClear=M,t.autoClearDepth=_,t.setRenderTarget(C)}return J===4}const N=new Vt,O=new Vt,ae=ft(),ue=ft(),Fe=ft(),R=Pt(0),T={x:0,y:0,z:0,face:0,speed:0};let A=-1,Z,oe=!1;function G(C){b.select(C,oe?S.bounds:null),t.render(s,C)}function de(C,M,_){const Y=C.time-A;r.time.value=C.time,r.below.value=M?.below??0,r.gi.value=Number(_.gi),r.occlusion.value=Number(_.ao),Ua(C,r.bankPower.value,r.inertia.value),r.travel.value=C.travel??0,r.levels.value.set(C.levels),r.sourceFace.value=C.from,r.targetFace.value=C.to,r.wave.value.set(C.reach,C.strength,C.impact,C.phase);const ee=!r.eye.value.equals(N.position);if(r.eye.value.copy(N.position),N.getWorldDirection(Fe),r.beam.value.set(Fe.x,Fe.y,Fe.z,_.torch?1:0),r.body.value=M&&M.eye.distanceTo(N.position)<.55?1:0,M&&(r.swimmerFoot.value.copy(M.feet),r.swimmerHead.value.copy(M.eye),T.x=M.eye.x,T.y=M.eye.y,T.z=M.eye.z,T.face=M.face,T.speed=M.speed),Y===0&&M===Z){ee&&I.update(N.position,r.laneFrames.value,S.bounds);return}const ie=M===Z&&Y>0&&Y<.21?Y:0;Z=M,A=C.time,j.update(C,ie,M?T:null),g.update(C,j),S.update(C),I.update(N.position,r.laneFrames.value,S.bounds);for(const{mesh:ce,actor:ze}of x)Ha(ze,C,ce.matrix),Xa(ze,ce.matrix,r.kitPatches.value),ce.matrixWorldNeedsUpdate=!0;F.update(t,C,D),q.draw(t,C)}function ne(C,M,_,Y){if(r.mirrorFace.value=-1,r.reflectedDeck.value=null,r.floorPlane.value.set(0,0,0,80),!Y.reflections||r.below.value>.03||C?.ride||N.position.z>18.15)return;const ee=C?.face??0,ie=M.levels[ee];ae.fromArray(pt[ee]);const ce=18-ie-18*ae.y,ze=N.position.dot(ae)+ce;if(ze<.045||ze>9)return;const ye=Math.min(f?.49:.76,(f?720:1888)/Math.max(_.width,_.height));if(p.setSize(Math.ceil(_.width*ye),Math.ceil(_.height*ye)),O.copy(N,!1),O.position.addScaledVector(ae,-2*ze),ue.copy(Fe).reflect(ae).add(O.position),O.up.set(0,1,0).applyQuaternion(N.quaternion).reflect(ae),O.lookAt(ue),O.updateMatrixWorld(),!!ha(O,ae,ce+.024)){r.mirrorVP.value.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),r.eye.value.copy(O.position),r.reflecting.value=1;try{t.setRenderTarget(p),G(O)}finally{r.reflecting.value=0,r.eye.value.copy(N.position)}r.mirrorFace.value=ee,r.reflectedDeck.value=p.texture,r.floorPlane.value.set(ae.x,ae.y,ae.z,ce)}}const fe={},se={reach:0};function me(C,M,_){const Y=C?.ride;if(r.escapeReady.value=0,!Y)return;const ee=bo(Y.t),ie=wt(M,Y.t,fe);if(r.escapeNormal.value.set(ie.ux,ie.uy,ie.uz),oe&&!ee)return;const ce=f?774:Math.round(Math.min(2464,Math.max(1254,c.width*1.48))),ze=Math.round(ce/1.65);z.setSize(ce,ze),w.setSize(ce,ze),O.copy(N,!1),O.fov=104,O.aspect=ce/ze,O.near=2.9,O.updateProjectionMatrix(),O.updateMatrixWorld(),r.escapeVP.value.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),r.cubeVP.value.copy(r.escapeVP.value),r.cubeInv.value.copy(r.cubeVP.value).invert();try{for(const{mesh:ye}of x)ye.visible=!1;r.cubeColor.value=w.texture,r.cubeDepth.value=w.depthTexture,t.setRenderTarget(w),G(O),V.render(t,z),L.draw(t,O,z,se,oe),r.escapeReady.value=ee}finally{for(const{mesh:ye}of x)ye.visible=!0;r.cubeColor.value=d.texture,r.cubeDepth.value=d.depthTexture}}function le(C,M,_,Y,ee,ie=d){const ce=t.autoClear,ze=t.autoClearDepth;try{t.autoClear=t.autoClearDepth=!0,N.updateMatrixWorld(),oe=!f&&Y.waterWork!==!1&&!Y.uncull&&!Y.still&&Y.reflectionMode!=="reference",de(M,_,Y),k.prepare(N,_,Y);const ye=Ba(N);ne(_,M,C,Y),me(_,M,Y),r.cubeVP.value.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),r.cubeInv.value.copy(r.cubeVP.value).invert();const je=oe&&!ye&&!k.atHinge;je||(ie.setSize(C.width,C.height),r.cubeColor.value=ie.texture,r.cubeDepth.value=ie.depthTexture);const Ae=je?C:ie;t.setRenderTarget(Ae),ye&&L.cover(t,N)&&(t.autoClear=!1),ye?G(N):t.render(W[+(N.position.y>18)],N),k.draw(N,Ae),t.autoClear=!0,k.atHinge?k.join.render(t,C):je||V.render(t,C),t.autoClear=!1,ye&&(L.draw(t,N,C,M,oe),ee||E.draw(t,N,C,M)),ee||(t.autoClear=!0,K.render(t,l))}finally{r.cubeColor.value=d.texture,r.cubeDepth.value=d.depthTexture,t.autoClear=ce,t.autoClearDepth=ze}}function Q(C,M,_,Y,ee){const ie=e.motion?.renverse;N.copy(C,!1),N.position.x-=Ia,le(c,ie?.state??Pt(M,R),ie,Y,!1)}const X={texture:h.texture,crop:new Je},pe=new Je,be=ft(),re=Pt(0);let $=null;function ve(C,M){const _=e.motion,Y=_?.renverseEntranceFace===5,ee=_?.renverseEntranceTime??0;if(!Va(C,N,pe,Y))return null;const ie=X.crop;if($&&be.distanceToSquared(N.position)<1e-9&&$.ceiling===Y&&$.time===ee&&$.gi===M.gi&&$.ao===M.ao&&$.torch===M.torch&&$.width===c.width&&$.height===c.height&&pe.x>=ie.x&&pe.y>=ie.y&&pe.x+pe.z<=ie.x+ie.z&&pe.y+pe.w<=ie.y+ie.w)return X;ee!==re.time&&Pt(ee,re);const ce=c.height*Math.abs(C.projectionMatrix.elements[5])*.6/N.near,ze=ce*pe.w*2.17<(f?390:768)&&ce*pe.z*1.52<(f?320:608),ye=ze?m:h;return ze?ye.setSize(f?368:640,f?464:832):ye.setSize(f?768:Math.min(2048,Math.max(1024,c.width)),f?832:Math.min(1920,Math.max(1024,c.height))),X.texture=ye.texture,ie.copy(pe),be.copy(N.position),$={time:ee,ceiling:Y,gi:M.gi,ao:M.ao,torch:M.torch,width:c.width,height:c.height},le(ye,re,null,M,!0,ze?v:u),X}function xe(){Ra(s,o.scene);for(const C of[o.map,o.field,F,k,y,L,S,j,E,q,g,P,d,p,h,u,m,v,z,w,V.material,K.material])C.dispose()}return{u:r,scene:s,tunnel:W,solid:H,draw:Q,viewFromGallery:ve,dispose:xe,warm:te,prepare:he}}export{Gr as createRenverse};
