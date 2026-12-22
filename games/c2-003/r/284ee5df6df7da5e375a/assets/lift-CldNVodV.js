import"./engine-DFsdP8Y5.js";import{K as p,J as d,O as k0,V as I0,aI as W0,z as L0,g as N0,U as Z,i as D0}from"./index-D0yAR6NI.js";import{V as r0,S as _0}from"./pool-ZTXhR53_.js";import{restore as U0}from"./desktop-model-plXrdeAy.js";import{M as Q0,N as E0,B as X0}from"./acoustics-CyDpeWb4.js";import{i as x0}from"./iris-DgaEgb03.js";import{w as D,a_ as Y0,S as p0,j as y0,V as q0,y as R0,aB as K0,Q as H0,E as J0,I as T0,aw as Z0,a as ee,o as te,g as ne,F as oe,t as ae}from"./geometry-CZJYVQ7R.js";import{p as se}from"./patina-B5XSxNkt.js";import"./site-shared-DwFQKxTe.js";import"./cloth-streams-fkESUnsf.js";import"./span-transfer-BzAndOBH.js";import"./teaching-Cpmkl0eW.js";import"./load-B2_HSQfE.js";import"./batch-FMbbXnBS.js";import"./lobby-kit-B05dLGNK.js";import"./textiles-C-hr_vtY.js";const{sin:l0,cos:G0,PI:c0}=Math,w0=2694680,F=3286815,re=7885112,P0=5453609,B=12095069,a0=11836013,A0=7889222,i0={rough:.315};function _(e,s,t,n,o=P0,a="varnish"){const r=n.length-1;for(let l=0;l<4;l++){const c=l%2?t:s,f=l%2?s:t;e.at(0,0,0,0,0,l*p).patch(a,o,1,r,(h,b)=>{const[u,x]=n[Math.round(r*b)],w=(h-.5)*(c-2*u);return[w,u-f*.5,x,u+.16,w+c*.5]},i0)}}function M0(e,s,t,n=0,o=re){const a=.297*n+.062,r=.5*s-.049,l=t-.098,c=e.compact?[[0,0],[.008,.012],[.024,.001],[.048,.013]]:[[0,0],[.002,.007],[.005,.011],[.009,.012],[.013,.009],[.016,.002],[.021,-.004],[.024,-.004],[.027,-.001],[.041,.011],[.048,.013]];_(e,s,t,c,P0),e.compact||(_(e,s,t,[[.018,.001],[.021,-.003],[.024,-.003],[.026,.001]],w0),_(e,s,t,[[.042,.012],[.045,.0135]],B)),e.plane("varnish",w0,0,0,.009,2*r+.004,l+.004,i0);for(const f of d)e.patch("varnish",o,1,1,(i,h)=>{const b=(f<0?1-i:i)*r;return[f*b,(h-.5)*l,.013,a+b,h*l+.117*n]},i0)}function k(e,s,t,n,o,a,r,l,c,f="varnish"){const i=n-s,h=o-t,b=Math.hypot(i,h);e.patch(f,c,e.compact?5:10,e.compact?1:2,(u,x)=>{const w=l0(c0*u),j=(a*w+(2*x-1)*r*(.035+w*(.68+.62*u)))/b;return[s+u*i-h*j,t+u*h+i*j,l+.0019*w*l0(c0*x),r*x*2,u*b]},i0)}function le(e,s,t){for(const o of d)k(e,0,-.6955,.094*o,-.6955+.327,-o*.008,.012,t,F),k(e,.004*o,-.6955,.092*o,-.6955+.328,-o*.018,.003,t+8e-4,B),k(e,0,-.6955+.031,.058*o,-.6955+.166,o*.009,.019,t+6e-4,9858370),k(e,0,.6955-.005,.073*o,.6955-.172,-o*.007,.014,t,F),k(e,0,.6955,.079*o,.6955-.147,o*.015,.004,t+7e-4,B);k(e,0,-.6955,0,-.6955+.24,0,.015,t+.001,B),e.mesh("metal",A0,new D(.012,10),0,-.6955+.026,t+.003)}function z0(e,s,t,n,o,a){const r=new p0;s.forEach(([i,h],b)=>b?r.lineTo(i,h):r.moveTo(i,h));const l=new y0(r),{position:c,uv:f}=l.attributes;for(let i=0;i<c.count;i++){const h=c.getX(i),b=c.getY(i);f.setXY(i,h*G0(t)-b*l0(t)+n,b*G0(t)+h*l0(t)+n*.41)}e.mesh("varnish",o,l,0,0,a,1,1,1,{fx:6,rough:.36})}function ce(e){const o=[8805440,7688250,7950908,9200713,8477507,9529676,7819577],a=.254/(e.compact?1:2);for(let r=0;r<8;r++){const l=r%2?-1:1,c=(r-4)*.254;for(let f=-.254/a;f<2*1.016/a;f++){const i=f*a-1.016;let h=[[85e-5,85e-5],[.254-85e-5,85e-5],[.254-85e-5,a-85e-5],[85e-5,a-85e-5]].map(([b,u])=>[c+(l>0?b:.254-b),i+b+u]);for(const b of d){const u=[];for(let x=0;x<h.length;x++){const[w,j]=h[x],[b0,H]=h[(x+1)%h.length],W=1.016-b*j,J=1.016-b*H;W>=0&&u.push([w,j]),W*J<0&&u.push([w+W/(W-J)*(b0-w),b*1.016])}h=u}h.length>=3&&z0(e,h,l*c0/4,r*.177+f*.328,o[(61+3*r+f*f+f)%7],.0018)}}}function ie(e){e.box("varnish",w0,0,-.024,0,2.614,.049,2.657);const s=e.at(0,7e-4,0,0,-p);ce(s);for(let o=0;o<4;o++){const a=s.at(0,0,0,0,0,o*p);for(const[r,l,c]of[[1.016,1.027,F],[1.027,1.032,B],[1.032,1.05,P0],[1.05,1.056,B],[1.056,1.146,6636593],[1.146,1.233,F]])z0(a,[[-r,r],[r,r],[l,l],[-l,l]],p,o*.221,c,.0018);if(!e.compact)for(const r of d){const l=a.at(r*1.097,1.097,.0023,0,0,-r*p);k(l,0,0,0,-.153,.008,.009,0,B)}}const t=e.compact?50:100,n=s.at(0,0,.0022);n.mesh("varnish",5650725,new D(.416,t),0,0,0,1,1,1,{fx:6,u:.832,v:.832});for(const[o,a,r]of[[.405,.417,F],[.399,.404,B],[.371,.387,F],[.364,.37,a0],[.091,.103,F]])n.mesh(r===a0?"metal":"varnish",r,new Y0(o,a,t),0,0,6e-4);for(let o=0;o<5;o++){const a=n.at(0,0,0,0,0,o*k0/5);for(const l of d)z0(a,[[0,.353],[0,.06],[.088*l,.126]],0,o*.21,l>0?B:9003330,9e-4),k(a,0,.134,l*.127,.218,l*.015,.009,.001,F);const r=a.at(0,0,9e-4,0,0,c0/5);k(r,0,.137,0,.31,0,.022,0,9727303),r.mesh("metal",a0,new D(.009,8),0,.333,0)}n.mesh("metal",A0,new D(.074,32),0,0,.0016),n.mesh("metal",a0,new D(.061,32),0,0,.0022),n.mesh("varnish",F,new D(.049,32),0,0,.0027)}const{cos:S,sin:P,PI:g}=Math,U=2105374,f0=3490877,Y=2306350,e0=7879729,F0=14602162,y=12164461,m=8940361,M=4799018,o0=15392712,Q=6899252,q=4796710,fe=2629144,$=4341302,n0={rough:.34},E={rough:.32},m0=new D(1,8),C0={fx:3},L={fx:7},g0={fx:8};function t0(e,s,t,n=U,o=0,a=0,r=0){if(s==="6 PERSONNES"){const l=new p0;l.moveTo(60,102).bezierCurveTo(22,99,1,69,1,37),l.bezierCurveTo(1,-13,64,-13,64,33).bezierCurveTo(64,58,43,69,19,55),l.bezierCurveTo(22,75,38,92,60,95).closePath();const c=new R0;c.moveTo(18,46).bezierCurveTo(36,61,48,48,48,30),c.bezierCurveTo(48,-4,12,1,18,46).closePath(),l.holes.push(c);const f=new p0,i=new R0;f.moveTo(38,0),i.moveTo(21,0);for(let u=1;u<24;u++){const x=u*k0/24;f.lineTo(38*S(x),51*P(x)),i.lineTo(21*S(x),-43*P(x))}f.closePath(),i.closePath(),f.holes.push(i);const h=e.at(o,a,r),b=t*.01;h.mesh("enamel",n,new y0(l,7).translate(-33,-50,0),-396*b,0,0,b,b,1,L),h.mesh("enamel",n,x0("PERS",t),-173*b,0,0,1,1,1,L),h.mesh("enamel",n,new y0(f,12),28*b,0,0,b,b,1,L),h.mesh("enamel",n,x0("NNES",t),236*b,0,0,1,1,1,L);return}if(!/[0-9]/.test(s))return e.mesh("enamel",n,x0(s,t),o,a,r,1,1,1,L);W0(s,o,a,t,(l,c,f,i,h)=>e.at(l,c,r,0,0,f).plane("enamel",n,0,0,0,i,h,L))}function R(e,s,t,n,o=.007){e.mesh("metal",M,m0,s,t,n,o*1.14,o*1.14),e.mesh("metal",y,m0,s,t,n+8e-4,o,o),e.compact||e.at(s,t,n+.0011,0,0,1.37+3.1*s-5.3*t).plane("paint",M,0,0,0,o*1.35,o*.26)}function B0(e,s,t,n,o){e.box("metal",m,0,0,.006,s,t,.014,.006),e.box("metal",y,0,0,.014,s-.009,t-.009,.005,.002),e.box("enamel",Y,0,0,.017,s-.019,t-.019,.005,.002),t0(e,n,o,o0,0,0,.0201);for(const a of d)R(e,a*(s*.5-.021),0,.0201,.005)}function me(e){const s=e.compact?32:64;e.at(0,0,0,0,p).lathe("metal",m,0,0,0,[[.228,0],[.24,.014],[.239,.026],[.226,.036],[.222,.064],[.212,.079],[.201,.083],[.192,.076],[.19,.04]],s),e.torus("metal",y,0,0,.079,.208,.006,s,5),e.torus("enamel",e0,0,0,.051,.192,.005,s,5),e.rod("enamel",o0,[0,0,.032],[0,0,.049],.196,s,.196,{fx:5});for(let o=-12;o<=12;o++){const a=1.16*o/12,r=o%3?.009:.019;e.at(0,0,.05,0,0,a).plane("paint",o%12?U:e0,0,.176-r*.5,0,o%3?.002:.0045,r,L)}t0(e,"IRIS",.022,U,-.108,.039,.0506),t0(e,"BAINS",.022,U,.107,.039,.0506),t0(e,"1905",.022,e0,0,-.093,.0506);for(const o of d)e.rod("metal",m,[o*.088,-.079,.054],[o*.128,-.079,.054],.0018,5),R(e,o*.162,-.04,.05,.005);const n={fx:11};e.rod("enamel",e0,[0,-.034,.058],[0,.163,.058],.008,6,.0014,n),e.torus("metal",m,0,-.041,.058,.015,.004,12,5,n),e.rod("metal",y,[0,0,.052],[0,0,.073],.013,10),e.rod("metal",M,[0,0,.073],[0,0,.076],.006,6)}function de(e,s=!0){s&&e.box("varnish",q,0,0,-.03,.208,.454,.042,.005,E),e.box("varnish",q,0,0,0,.209,.458,.032,.009,E),e.box("satin",M,0,0,.016,.195,.44,.011,.004),_(e,.193,.438,[[0,.021],[.005,.028],[.009,.029],[.014,.026],[.016,.031]],m,"metal"),e.box("enamel",2239529,0,0,.027,.161,.406,.009,.003);for(const t of d)for(const n of d)R(e,.07*t,.19*n,.032,.0048);for(const t of d){const n=e.at(0,t*.089,.033);t0(n,t>0?"IRIS":"BAINS",.022,F0,0,.056,.001);const o=n.at(0,-.014,0,0,p),a=e.compact?14:24;if(o.lathe("metal",m,0,0,0,[[.041,-.002],[.042,.002],[.04,.005],[.036,.007],[.035,.014],[.031,.018],[.027,.018],[.026,.009]],a,n0),n.rod("enamel",U,[0,-.014,.006],[0,-.014,.017],.027,a),n.torus("metal",y,0,-.014,.017,.031,.0018,a,4),n.ball("faience",o0,0,-.014,.018,.023,.023,.01,e.compact?9:14,{fx:t>0?12:13}),n.rod("metal",m,[.057,-.014,-.002],[.057,-.014,.004],.01,12,.008),n.ball("enamel",e0,.057,-.014,.004,.0064,.0064,.004,9,{fx:t>0?14:15}),s){const r=e.at(-.098,.124*t,.011);r.rod("metal",m,[0,-.037,0],[0,.037,0],.0075,9);for(const l of d)r.rod("metal",y,[0,.02*l,0],[0,.031*l,0],.008,9)}}for(const t of d)e.plane("metal",m,t*.036,0,.0325,.046,.0017);e.at(0,0,.0324,0,0,.785).plane("metal",y,0,0,0,.009,.009),s&&(e.box("varnish",Q,.007,-.322,-.026,.218,.079,.053,.005,E),B0(e.at(.007,-.322,0),.217,.082,"6 PERSONNES",.0175))}function he(e){e.box("metal",M,0,-.006,.112,2.59,.024,.224),e.box("metal",m,0,.002,.111,2.56,.014,.214,.004);for(const s of[.022,.038,.054,.108,.138,.168,.194,.207])e.box("metal",s>.1&&s<.18?U:M,0,.009,s,2.54,.002,s===.138?.015:.005);for(let s=-4;s<=4;s++)R(e.at(s*.285,.009,.08,0,-p),0,0,0,.006)}function be(e){const s=e.compact?7:12;for(const t of d){const n=e.at(t*.612,0,.135);for(const o of d){const a=o*.575;n.box("enamel",Y,a,1.295,0,.068,2.54,.063,.006),n.box("satin",M,a+o*.029,1.295,0,.011,2.54,.075,.003);for(const r of d)if(n.box("metal",m,a-o*.018,1.28,r*.032,.004,2.48,.004),n.box("metal",m,a+o*.013,1.28,r*.032,.003,2.48,.004),!e.compact)for(const l of[.367,.702,1.581,2.057,2.323])R(n.at(a,l,r*.032,r<0?g:0),0,0,0,.0048);for(const r of[.123,.767,2.106,2.445]){n.box("satin",$,a,r,0,.073,.049,.071,.004);for(const l of d)R(n.at(a,r,.036*l,l<0?g:0),0,0,0,.007)}}for(const[o,a]of[[.072,.09],[.267,.046],[.765,.037],[2.12,.025],[2.509,.093]]){n.box("enamel",f0,0,o,0,1.129,a,.042,.004);for(const r of d)n.rod("metal",m,[-.544,o,r*.023],[.544,o,r*.023],.0035,s)}n.box("enamel",Y,0,.177,0,1.122,.158,.031);for(const o of d){const a=n.at(0,.177,o*.017,o<0?g:0);for(const r of d){a.box("metal",m,0,.048*r,0,1.063,.008,.004);for(let l=-3;l<=3;l++)R(a,l*.16,.048*r,.002,.005)}for(const r of d)k(a,0,0,r*.188,.027,r*.015,.009,.004,m,"metal"),k(a,0,0,r*.139,-.03,-r*.006,.006,.004,m,"metal");a.mesh("metal",y,m0,0,0,.008,.013,.013)}for(let o=-3;o<=3;o++){const a=o*.137;n.rod("satin",7493694,[a,.285,0],[a,2.479,0],.009,s);for(const r of[.727,.8,2.083,2.162]){const l=r===.8||r===2.162?1:-1;n.at(a,r,0,0,0,l<0?g:0).lathe("metal",m,0,0,0,[[.009,-.023],[.017,-.022],[.016,-.016],[.012,.006],[.009,.013]],s,n0)}n.rod("metal",y,[a,2.056,0],[a,2.06,0],.013,s),n.rod("metal",m,[a,.821,0],[a,.834,0],.012,s,.009)}for(let o=-4;o<4;o++){const a=o*.137,r=a+.137,l=(a+r)/2;for(const c of d){n.rod("satin",$,[c>0?a:r,.27,.005*c],[c>0?r:a,.757,.005*c],.0058,6);const f=[[a,2.16,0],[a+.016,2.307,0],[l,2.4,0],[r-.016,2.307,0],[r,2.16,0]];c>0&&n.tube("metal",m,f,.007,e.compact?5:10,5)}n.rod("metal",m,[l,.514,-.014],[l,.514,.014],.012,8),n.rod("satin",$,[l,2.399,0],[l,2.467,0],.006,6),n.ball("metal",m,l,2.418,0,.013,.021,.013,7)}for(const o of d){const a=n.at(-t*.514,1.106,o*.034,o<0?g:0);a.box("enamel",f0,-t*o*.026,0,-.032,.073,.288,.053,.005),a.box("satin",M,0,0,0,.069,.302,.012,.005),_(a,.067,.297,[[0,.005],[.003,.009],[.006,.009],[.007,.0065]],m,"metal"),a.plane("enamel",Y,0,0,.0064,.054,.285);for(const r of d)a.at(0,.103*r,0,0,p).lathe("metal",m,0,0,0,[[.024,.006],[.024,.012],[.019,.015],[.012,.024],[.012,.034],[.015,.043],[.013,.051],[.004,.056]],s,n0),R(a,0,.133*r,.007,.0044),a.rod("metal",m,[0,.079*r,.046],[0,.105*r,.046],.019,s,.014),a.rod("metal",y,[0,.081*r,.046],[0,.085*r,.046],.019,s);a.lathe("varnish",q,0,0,.046,[[.016,-.086],[.017,-.077],[.015,-.063],[.014,-.032],[.014,.032],[.015,.063],[.017,.077],[.016,.086]],s)}}}function ue(e){for(const s of d){const t=1.243*s;e.box("enamel",f0,t,1.705,.127,.121,3.41,.254,.006),e.box("metal",m,t,1.682,.024,.14,3.364,.042,.004),e.box("metal",y,t-s*.043,1.708,.001,.012,3.4,.01,.004),e.box("metal",y,t-s*.043,1.709,.255,.014,3.397,.011,.004);for(let n=.12;n<3.36;n+=.42)R(e.at(t,n,.002,g),0,0,0,.011)}e.box("enamel",Y,0,2.99,.138,2.582,.841,.235);for(const s of d){const t=e.at(0,2.923,.138+s*.115,s>0?0:g);for(const o of[-.336,.316])t.box("metal",m,0,o,.003,2.436,.052,.04,.008),t.box("metal",y,0,o,.025,2.398,.009,.012,.004);for(const o of d){const a=t.at(.721*o,s>0?-.045:0,.008);s>0&&a.pose.scale(new q0(1,.863,1)),a.box("metal",M,0,0,0,.909,.531,.017),a.box("enamel",11974824,0,0,.011,.875,.497,.008,0,g0);const r=a.at(0,-.213,.017),l=11;for(let c=0;c<l;c++){const f=g*c/l,i=[11835762,8558218,13877922,7704715][c%4];r.patch("enamel",i,4,2,(h,b)=>{const u=f+g*h/l,x=.076+b*(.251+.07*P(g*h));return[x*S(u),x*P(u),.005+.008*P(g*h)*P(g*b)]},g0),c&&r.rod("metal",$,[.074*S(f),.074*P(f),.007],[.331*S(f),.331*P(f),.007],.0045,5)}for(const[c,f]of[[.078,.005],[.408,.005]])r.patch("metal",m,24,2,(i,h)=>[(c+f*(2*h-1))*S(g*i),(c+f*(2*h-1))*P(g*i),.005+.007*P(g*h)]);r.patch("enamel",13741680,16,2,(c,f)=>[(.002+.076*f)*S(g*c),(.002+.076*f)*P(g*c),.009],g0);for(const c of d)a.rod("metal",m,[-.44,.214*c,.024],[.44,.214*c,.024],.008,6),a.rod("metal",m,[.394*c,-.248,.021],[.394*c,.248,.021],.006,6)}const n=t.at(0,0,.009);s>0&&n.pose.scale(new q0(.775,.775,1)),me(n)}}function O(e,s,t,n,o,a,r,l=0){e.at(0,t,o,0,0,-p).box("varnish",r,0,0,0,n,s,a,l,E)}function ve(e){const s=e.compact?8:14,t={rough:.235};e.rod("metal",y,[-1.057,.96,.092],[1.057,.96,.092],.023,s,.023,t);for(const n of d){const o=[[1.044,.96,.092],[1.083,.96,.091],[1.112,.96,.077],[1.123,.96,.034]];e.tube("metal",m,o.map(([a,r,l])=>[n*a,r,l]),.023,7,s),e.rod("metal",M,[n*1.12,.96,.018],[n*1.12,.96,.044],.037,s,.027),e.rod("metal",m,[1.026*n,.96,.092],[1.05*n,.96,.092],.027,s)}for(const n of[-.795,0,.795]){const o=e.at(n,.916,.02);o.rod("metal",M,[0,0,-.01],[0,0,.007],.042,s,.039),o.rod("metal",m,[0,0,.007],[0,0,.019],.036,s,.024),o.tube("metal",m,[[0,0,.016],[0,0,.052],[0,.008,.066],[0,.043,.072]],.013,5,s),o.rod("metal",m,[-.021,.044,.072],[.021,.044,.072],.028,s);for(const a of d)R(o,.029*a,0,.014,.004),e.compact||o.rod("metal",y,[.013*a,.044,.072],[.017*a,.044,.072],.029,s)}}function xe(e,s){e.box("varnish",fe,0,.545,-.049,s,1.094,.078),e.box("satin",7430220,0,.092,-.002,s,.163,.032,.002);for(const[t,n,o]of[[.021,.019,M],[.16,.007,m],[.17,.004,y]])e.box("metal",o,0,t,.014,s,n,.004);for(let t=-5;t<=5;t++)for(const n of[.042,.14])R(e,t*.209,n,.0145,.0044);O(e,s,.208,.078,.004,.034,q,.003),O(e,s,.933,.108,.004,.034,q,.003);for(let t=-2;t<=2;t++){const n=e.at(.45*t,.563,.021);if(M0(n,.388,.632,t+2,[7622198,7951419,7950391,7622973,7819836][t+2]),!e.compact)for(const o of d){const a=n.at(0,o*.225,.0137,0,0,o<0?g:0);for(const r of d)k(a,.138*r,-.053,.104*r,.036,.012*r,.004,0,4797222)}if(t<2&&e.box("varnish",Q,.45*t+.225,.563,.004,.062,.632,.034,0,E),Math.abs(t)===2){const o=s*.5-1.094;e.box("varnish",Q,Math.sign(t)*(1.094+o*.5),.563,.004,o,.632,.034)}}O(e,s,1.022,.071,.003,.045,Q,.005),O(e,s,1.068,.022,.006,.064,q,.005),O(e,s,1.092,.027,.001,.083,Q,.007);for(const t of[.226,.978,1.028])e.box("metal",m,0,t,t>1?.026:.022,s,.0035,.003);ve(e)}function ge(e){const s=e.compact?10:18;for(const t of d){const n=t*1.023,o=e.at(n,1.928);o.box("varnish",q,0,0,-.028,.413,1.741,.058,.004),M0(o.at(0,0,.001),.34,1.577,9+t,Q);const a=e.at(n,2.035,.023);a.box("satin",M,0,0,-.014,.158,.659,.021,.009),a.box("enamel",Y,0,0,-.005,.143,.638,.009,.004);for(const r of d){a.rod("metal",m,[0,r*.239,-.011],[0,r*.239,.069],.038,s,.023),a.rod("metal",y,[0,r*.24,-.003],[0,r*.24,.012],.049,s,.038),R(a,0,r*.301,.001,.005);const l=a.at(0,0,.069,0,0,r<0?g:0);l.lathe("metal",m,0,0,0,[[.061,.177],[.073,.177],[.075,.184],[.072,.19],[.068,.194],[.064,.222],[.053,.233],[.024,.246],[.019,.263],[.004,.27]],s,n0),l.rod("metal",y,[0,.186,0],[0,.19,0],.075,s),l.rod("metal",y,[0,.244,0],[0,.249,0],.033,s,.029)}a.lathe("enamel",o0,0,0,.069,[[.059,-.189],[.065,-.17],[.067,-.138],[.067,.138],[.065,.17],[.059,.189]],e.compact?16:32,C0);for(let r=-2;r<=2;r++){const l=.071*P(r*.713),c=.069+.071*S(r*.713);a.rod("metal",m,[l,-.184,c],[l,.184,c],r%2?.0023:.003,6)}}}function S0(e,s){xe(e,2.49),s&&ge(e);for(const t of d){const n=.819*t;if(e.box("varnish",q,n,1.95,-.015,.083,1.744,.078,.006,E),e.box("varnish",Q,n,1.926,.025,.05,1.648,.012,.003,E),e.rod("metal",m,[n-t*.02,1.122,.031],[n-t*.02,2.771,.031],.0045,7),!s){const o=e.at(1.048*t,1.934,-.021);o.box("varnish",q,0,0,0,.39,1.713,.059,0,E);const a=o.at(-t*.022,0,.0295);M0(a,.318,1.597,3+t,7622712),le(a,1.499,.0136)}}O(e,2.51,2.963,.396,-.01,.076,q,.006),O(e,2.456,2.883,.196,.006,.054,Q,.007),O(e,2.45,3.012,.063,.029,.041,q,.008),e.rod("metal",m,[-1.222,2.786,.035],[1.222,2.786,.035],.012,8);for(const t of[2.814,2.954])e.box("metal",m,0,t,.034,2.425,.004,.003);for(const t of[0,.061]){const n=Array.from({length:17},(o,a)=>{const r=a*g/16;return[(.832-t)*S(r),2.245+(.515-t)*P(r),-.021]});e.tube("metal",t?m:$,n,t?.008:.017,e.compact?18:32,7)}for(const t of d)e.tube("metal",m,[[t*.786,2.38,-.019],[t*.769,2.632,-.018],[t*.691,2.74,-.018],[t*.576,2.721,-.018],[t*.551,2.644,-.018],[t*.61,2.603,-.018],[t*.648,2.644,-.018],[t*.629,2.666,-.018]],.009,e.compact?16:28,6),e.tube("metal",$,[[t*.549,2.665,-.019],[t*.449,2.754,-.019],[t*.298,2.756,-.019]],.009,7,5),k(e,t*.771,2.729,t*.647,2.635,-t*.032,.017,-.008,m,"metal");for(const t of[-2,-1,1,2]){const n=t*.278;e.rod("metal",$,[n,1.083,-.018],[n,2.239+.49*Math.sqrt(1-(n/.82)**2),-.018],.008,7);for(const o of[1.188,2.267])e.rod("metal",m,[n,o-.021,-.018],[n,o+.021,-.018],.014,8,.011)}e.rod("metal",m,[-.814,1.194,-.02],[.814,1.194,-.02],.013,8),s&&B0(e.at(0,2.881,.037),1.109,.162,"LES BAINS INFINIS",.084)}function pe(e){e.box("varnish",q,0,3.213,0,2.606,.151,2.625,0,E);const s=e.at(0,3.137,0,0,p);_(s,2.369,2.369,[[0,0],[.01,.023],[.026,.025],[.052,.008],[.075,.008],[.088,.022],[.101,.022],[.112,.004]],Q),_(s,2.264,2.264,[[0,.01],[.004,.01]],y,"metal");for(let l=0;l<4;l++){const c=e.at(0,0,0,l*p);O(c.at(0,0,1.19),2.462,l===2?3.128:3.111,l===2?.023:.1,0,.152,q,.006),c.box("metal",m,0,l===2?3.122:3.067,1.128,2.438,.009,.028,.002);const f=s.at(0,0,.002,0,0,l*p);for(const i of d)k(f,.706,.706,.785+.185*i,.785-.185*i,i*.04,.043,0,7885623),k(f,.806,.806,.651+.24*i,.651-.24*i,i*.066,.017,3e-4,10188885);k(f,.691,.691,.983,.983,0,.042,7e-4,3745564),k(f,.737,.737,.938,.938,0,.015,.0012,11241054)}const t=e.compact?40:72,n=.589,o=l=>[.052+(n-.052)*l,2.877+.132*l*l+.036*l**6];e.lathe("varnish",Q,0,0,0,[[.714,3.136],[.734,3.105],[.772,3.091],[.822,3.093],[.866,3.114],[.887,3.11],[.904,3.125],[.911,3.138]],t,E),e.lathe("satin",m,0,0,0,[[.566,3.024],[.577,3.012],[.591,3.012],[.604,3.023],[.608,3.045],[.629,3.052],[.647,3.071],[.656,3.088],[.74,3.09],[.757,3.109],[.757,3.139]],t),e.lathe("enamel",o0,0,0,0,Array.from({length:13},(l,c)=>o(c/12)),t,C0);for(const[l,c,f]of[[.594,3.015,.005],[.652,3.079,.006],[.782,3.093,.004],[.881,3.111,.007]])e.at(0,c,0,0,p).torus("metal",y,0,0,0,l,f,t,5);const[a,r]=o(.57);e.at(0,r-.006,0,0,p).torus("metal",m,0,0,0,a,.006,t,5);for(let l=0;l<12;l++){const c=e.at(0,0,0,k0*l/12);c.patch("metal",m,12,4,(f,i)=>{const[h,b]=o(f);return[h,b-.002-.008*P(g*i),(.011+.014*f)*(i-.5)]}),c.rod("metal",M,[.699,3.094,0],[.699,3.083,0],.02,10,.014),R(c.at(.699,3.082,0,0,p),0,0,0,.009)}e.lathe("metal",m,0,2.88,0,[[.002,-.079],[.018,-.068],[.021,-.054],[.015,-.043],[.033,-.027],[.058,-.024],[.073,-.015],[.076,-.004],[.073,.003]],20),e.rod("metal",y,[0,2.838,0],[0,2.844,0],.024,14)}function ye(e){he(e),ue(e),pe(e.at(0,0,1.46)),ie(e.at(0,0,1.46)),S0(e.at(0,0,2.711,g),!0);for(const s of d){const t=e.at(1.23*s,0,1.46,-p*s);S0(t,!1),s===1&&de(t.at(-1.008,1.56,.04));for(const n of d){const o=s*1.195,a=1.46+n*1.198;e.rod("varnish",q,[o,.012,a],[o,3.12,a],.085,e.compact?12:24);for(const r of[.122,1.084,2.776,3.052])e.lathe("satin",m,o,r,a,[[.084,-.021],[.09,-.019],[.093,-.012],[.089,.012],[.089,.018],[.084,.022]],e.compact?12:20,n0);for(let r=-1;r<=1;r++){const l=.785+r*.45;e.rod("metal",m,[o-.085*s*S(l),1.086,a-.085*n*P(l)],[o-.085*s*S(l),2.782,a-.085*n*P(l)],.0026,6)}}}}function we(e){e.box("paint",U,0,1.31,.029,2.577,2.688,.022);const s=[[0,.041],[.006,.049],[.013,.05],[.02,.044],[.168,.044],[.18,.047],[.186,.041]],t=[2502959,2700079,2502956,2371631];for(let n=0;n<=13;n++){const o=.19*n-.02;e.patch("paint",t[n%4],1,s.length-1,(a,r)=>{const[l,c]=s[Math.round(r*(s.length-1))];return[(a-.5)*2.575,o+l,c]},{rough:.48,metal:.17});for(const a of d){const r=1.077*a;e.box("satin",$,r,o+.095,.052,.04,.176,.009);for(const l of d)e.mesh("satin",M,m0,r,o+.095+.059*l,.057,.006,.006)}}for(const n of[.038,2.597])e.box("satin",$,0,n,.055,2.568,.049,.016)}function ze(e){for(const s of[0,-1,1]){const t=e.at(0,0,1.46,s*p).at(0,0,1.348,g);t.box("enamel",f0,0,1.612,0,2.8,3.338,.037),t.plane("enamel",F0,0,1.92,.025,2.037,2.021,{fx:4,size:0});for(const n of d)t.box("metal",m,.904*n,1.921,.029,.021,1.938,.023);for(const n of[.147,.942,2.958])t.box("metal",m,0,n,.024,2.668,.056,.029)}}function O0(e=!1){const s=new I0(e);return ye(s.zone("car")),be(s.zone("grilles")),we(s.zone("guard")),ze(s.zone("mural")),s.finish().batches}const{cos:K,sin:X,PI:N}=Math,v=1325623,C=728094,G=2387557,z=14131795,T=15390383,j0=9212293,d0=10054716,h0=16773068,V=9.6,I=18.8;function V0(e,s){const t=e.compact?24:40;for(const o of d)e.rod("metal",v,[o*.137,.259,-.037],[o*.137,s,-.037],.014,6);e.rod("enamel",8987933,[0,0,-.076],[0,0,.026],.38,t),e.torus("metal",z,0,0,.027,.338,.013,t,5),e.rod("enamel",T,[0,0,.025],[0,0,.032],.333,t,.333,{fx:22});for(let o=0;o<60;o++){const a=o%5===0;e.at(0,0,.034,0,0,o*N/30).plane("paint",C,0,a?.272:.294,0,a?.014:.004,a?.076:.029)}const{elements:n}=e.pose;for(const[o,a,r,l]of[[(7+35/60)*N/6,.184,.023,23],[35*N/30,.278,.016,24],[0,.32,.007,25]])e.at(0,0,.042+.002*(l-23),0,0,-o).patch("enamel",l===25?11412501:C,1,1,(c,f)=>[r*(c-.5),a*(f-.118),0,n[12],n[13]],{fx:l,size:0});e.ball("metal",z,0,0,.053,.025,.025,.011,7)}function ke(e){e.torus("enamel",14563362,0,0,0,.337,.078,32,8),e.torus("metal",T,0,0,-.014,.442,.011,30,5);for(let s=0;s<4;s++){const t=e.at(0,0,0,0,0,s*p+.53);t.rod("enamel",T,[.334,-.057,0],[.334,.057,0],.082,9),t.rod("metal",z,[.393,0,-.012],[.455,0,-.012],.012,5)}for(const s of d)e.rod("metal",v,[.15*s,.23,-.064],[.15*s,.48,-.076],.014,6)}function Pe(e,s){e.box("tile",T,0,0,0,21.04,.179,1.49),e.box("metal",v,0,-.196,-.672,21.04,.234,.176);for(const t of[.358,1.096])e.box("metal",z,0,t,-.696,21.04,.039,.037);for(let t=-16;t<=16;t++)e.box("metal",v,t*.647,.573,-.692,.029,1.08,.031);for(const t of d)for(const n of[4.78,10.36]){e.box("tile",T,n*t,-13.21,0,.524,8.44,.52);const o=-I-s;e.box("tile",11839367,n*t,o+.113,0,.839,.272,.833),e.box("metal",v,n*t,o+.279,0,.746,.102,.744),e.box("metal",G,n*t,o+.387,0,.632,.124,.63),e.box("metal",G,n*t,-9.173,0,.578,.253,.581),e.box("metal",z,n*t,-9.356,0,.555,.057,.56),e.rod("metal",v,[n*t,-9.134,0],[n*t,.072,0],.168,7),e.box("metal",G,n*t,-2.631,0,.429,.229,.431)}for(const[t,n]of[[-7.57,2.79],[0,4.78],[7.57,2.79]]){const o=n*.488,a=Array.from({length:13},(r,l)=>[t+n*K(l*N/12),-.398-o+o*X(l*N/12),-.27]);e.tube("metal",v,a,.121,14,6),e.tube("metal",z,a.map(([r,l,c])=>[r,l-.146,c]),.021,14,4);for(const r of d){e.torus("metal",v,t+r*n*.789,-.334-.23*o,-.27,.211*o,.051,9,4);const l=t+n*.547*r;e.rod("metal",z,[l,-1.742,-.27],[l,-.386,-.27],.018,5),e.ball("enamel",h0,l,-1.842,-.27,.132,.132,.132,7,{fx:3})}}}function Me(e){e.box("tile",T,0,-5.994,0,.68,12.044,.68);for(const t of[.19,-.37,-2.671,-11.015])e.box("metal",G,0,t,0,.806,.156,.806);for(const t of[-.395,-2.63,-11.127])e.box("metal",z,0,t,0,.816,.041,.812);e.rod("metal",v,[0,.04,0],[0,1.542,0],.255,10,.177),e.rod("metal",v,[0,2.122,0],[0,10.48,0],.211,10,.166);const s=e.at(-.015,1.835,-.015,N*.25);for(const t of d){s.box("metal",v,0,t*.276,0,.437,.079,.418),s.box("metal",z,0,t*.229,0,.403,.022,.394);for(const n of d)s.box("metal",d0,t*.166,0,n*.159,.034,.46,.033)}}function s0(e,s,t,n){e.compact||e.rod("metal",C,[s,t,n+.004],[s,t,n-.004],.031,8),e.rod("metal",d0,[s,t,n],[s,t,n-.017],.022,6,.019)}function Ne(e){const s=-I-3;e.box("tile",10128241,0,-I-.402,0,71,.56,71,0,{fx:8});for(const t of d)for(const n of d){const o=1.656*t,a=1.656*n;e.box("metal",v,o,-9,a,.093,27,.119),e.box("metal",C,o+.058*t,-9,a,.032,27,.206),e.box("chrome",j0,o-.05*t,-9,a,.023,27,.035),e.rod("metal",j0,[o-.16*t,s,a],[o-.16*t,5,a],.024,7,.024,{fx:7,size:0}),e.rod("metal",d0,[o-.214*t,s,a+.059*n],[o-.214*t,5,a+.059*n],.014,6,.014,{fx:7,size:0});for(let r=0;r<8;r++){const l=3.882-r*3.393;e.box("metal",v,o-.082*t,l,a,.275,.104,.171),e.box("metal",z,o-.076*t,l,a-.084*n,.142,.024,.017),e.rod("metal",C,[o-.16*t,l-.083,a],[o-.16*t,l+.083,a],.038,6)}}for(let t=0;t<4;t++){const n=e.at(0,0,0,t*p);n.box("tile",13745043,19.9,-I-.071,19.9,30.2,.124,30.2,0,{fx:8});const o=-1.877-t%3*.65;Pe(n.at(.51*X(t*3),o,11.286,(t-1.5)*.076),o);for(let r=0;r<=4;r++){const l=3.22-r*I*.25;n.box("metal",v,0,l,1.744,3.456,.172,.103),n.box("metal",C,0,l+.078,1.744,3.487,.032,.162),n.box("metal",z,0,l-.078,1.744,3.487,.021,.162);for(const i of d)n.rod("metal",v,[i*1.656,l-.763,1.745],[i*.824,l,1.745],.043,6),n.patch("metal",G,1,1,(h,b)=>[i*(.747+h*.36+b*.214),l+.056-b*.258,1.679]),n.box("metal",v,i*1.578,l-.638,1.676,.227,.221,.042),s0(n,i*.823,l,1.678),s0(n,i*1.026,l-.132,1.678),s0(n,i*1.579,l-.68,1.654);const c=(r%2===0?1:-1)*1.232,f=-.294*Math.sign(c);n.box("metal",v,f,l,1.682,.372,.128,.024);for(const i of d)s0(n,f+i*.117,l,1.669);n.box("metal",C,c,l-.102,1.817,.088,.077,.212),n.rod("metal",C,[c,l-.561,1.885],[c,l,1.885],.026,7),n.ball("enamel",h0,c,l-.512,1.885,.103,.179,.103,9,{fx:3});for(const i of d)n.rod("metal",z,[c,l-.512+i*.134,1.885],[c,l-.512+i*.184,1.885],.093,8,.066),n.rod("metal",d0,[c+i*.093,l-.652,1.885],[c+i*.093,l-.372,1.885],.009,5)}n.patch("tile",T,1,1,(r,l)=>{const c=1.714+l*3.142;return[(1-2*r)*c,-I-.008,c]}),n.box("metal",v,0,-I-.246,1.696,3.392,.468,.088);const a=n.at(0,-6.83,4.892);t===0&&V0(a.at(-1.22,2.139,-.358,N),3.939),t===2&&V0(a.at(1.37,-2.729,-.367,N),2.531),(t===1||t===2)&&ke(a.at(1.047,.642,-.852,N)),a.box("tile",T,0,0,0,9.73,.143,1.733),a.box("metal",v,0,-.093,-.772,9.704,.225,.113);for(let r=-13;r<=13;r++){const l=r*.353;a.rod("metal",r%3?v:z,[l,0,-.763],[l,1.103,-.763],r%3?.016:.024,5)}for(const r of[.22,.89,1.104])a.rod("metal",z,[-4.832,r,-.763],[4.832,r,-.763],.025,7);Me(a.at(4.836,0,-.056));for(const r of d)a.ball("enamel",h0,4.78*r,1.835,-.03,.054,.226,.054,8,{fx:3});for(const r of[-4.6,3.45]){const l=Array.from({length:15},(c,f)=>[4.78*K(f*N/14),2.321*X(f*N/14)+r,-.301]);a.tube("metal",v,l,.134,18,6,!1,{fx:6}),a.tube("metal",z,l.map(([c,f,i])=>[c,f-.137,i-.052]),.019,18,5)}}e.box("enamel",C,0,-9,0,72,56,72,0,{fx:20})}function qe(e){const s=V*.5;e.box("tile",T,0,-.226,s,V,.272,V),e.at(0,-.071,s,0,-p).plane("enamel",G,0,0,0,7.99,7.99,{fx:21,size:7.99});for(const n of d){const o=e.at(0,0,s);o.box("tile",T,n*4.388,-.047,0,.824,.098,V),o.box("tile",T,0,-.047,n*4.388,7.96,.098,.824),o.box("metal",G,n*4.06,.006,0,.055,.011,7.996),o.box("metal",G,0,.006,n*4.06,8.17,.011,.055);const a=n*4.705;e.box("tile",T,a,1.272,.052,.372,2.573,.42),e.box("enamel",G,a,2.414,.052,.444,.244,.443),e.box("metal",z,a,2.289,.052,.457,.047,.449),e.box("metal",v,a,2.588,.052,.51,.126,.516),e.rod("metal",v,[a,2.58,.052],[a,6.818,.052],.148,7);for(const r of[2.77,3.887,6.684])e.box("metal",G,a,r,.052,.382,.154,.363);e.rod("metal",z,[n*3.302,6.752,.06],[n*3.302,3.863,.06],.014,5),e.ball("enamel",h0,n*3.302,3.76,.06,.153,.153,.153,7,{fx:3}),e.torus("metal",v,n*3.695,6.251,.051,.365,.045,10,4)}const t=Array.from({length:15},(n,o)=>[4.727*K(o*N/14),3.832+2.727*X(o*N/14),.052]);e.tube("metal",v,t,.137,18,6),e.tube("metal",G,t.map(([n,o,a])=>[n,o-.265,a]),.047,18,5),e.box("metal",v,0,6.778,.052,V,.18,.229);for(const n of d){const o=-2.023+n*.266;e.tube("metal",z,[[o,0,.458],[o,.618,.495],[o,.727,.852],[o,.569,1.042],[o,-.143,1.106]],.031,8,5)}for(let n=-6;n<=6;n++){const o=n*.732;for(const a of d)e.at(o,.479,.194,a*N*.25).plane("metal",v,0,0,0,.038,.964)}for(const n of[.287,.918])e.box("metal",z,0,n,.194,V,.037,.039)}function Re(e,s){const t=new K0;t.index=e.index;for(const[a,r]of Object.entries(e.attributes))t.setAttribute(a,r);const n=[],o=[];for(const[a,r,l,c,f]of s){const i=new H0().setFromEuler(new J0(f,c,0,"YXZ"));o.push(i.x,i.y,i.z,i.w),n.push(a,r,l)}return t.setAttribute("bayOffset",new T0(new Float32Array(n),3)),t.setAttribute("bayRotation",new T0(new Float32Array(o),4)),t.instanceCount=s.length,t}function $0(e=!1){const s=new I0(e),t=[];Ne(s.zone("well")),qe(s.zone("baths"));for(let n=0;n<4;n++){const o=p*n;let a=-I,r=4.856;for(const[l,c]of[[0,0],[-.47,1],[-1.056,2],[-1.592,2],[-2.104,1],[-2.715,1]]){for(let f=-c;f<=c;f++)t.push([V*f*K(o)+r*X(o),a,r*K(o)-V*f*X(o),o,l]);a-=V*X(l),r+=V*K(l)}}return s.finish().batches.map(({geometry:n,part:o})=>({part:o,geometry:n,poses:o==="well"?[[0,0,0,0,0]]:t}))}const Te=`precision highp float;
uniform mat4 projectionMatrix,modelViewMatrix,modelMatrix;
uniform vec3 cameraPosition;
uniform vec4 travel;
uniform int assembly;
in vec3 position,normal;
in vec4 dye,finish;
in vec2 uv;
out vec3 p,n,eye,paint;
out vec2 st;
flat out vec4 surface;

void main(){
  surface=vec4(floor(finish.x*255.+.5),finish.yz,floor(finish.w*255.+.5));
  paint=dye.rgb*dye.rgb;
  n=normal;
  st=uv;
  eye=(cameraPosition-modelMatrix[3].xyz)*mat3(modelMatrix);
  p=position;
  if(assembly==1){
    // Pocket doors disappear inside the jamb, including their handles.
    p.x=clamp(p.x+sign(p.x)*1.17*travel.x,-1.25,1.25);
  }else if(assembly==2){
    p.y=clamp(p.y+travel.z,-.032,2.638);
    p.z-=.044;
  }else if(assembly==3){
    p.y+=travel.w;
  }
  if(surface.w==11.){
    float angle=(.5-travel.y)*2.12*sign(position.z-.138);
    vec2 pivot=vec2(0.,2.923);
    mat2 swing=mat2(cos(angle),sin(angle),-sin(angle),cos(angle));
    p.xy=swing*(p.xy-pivot)+pivot;
    n.xy=swing*n.xy;
  }
  gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
}
`,Ge=`precision highp float;
uniform mat4 modelMatrix,torchVP;
uniform sampler2D noiseMap,cabWood,cabSun,cabIris,cabTransport,cabReflection;
uniform vec4 travel,visitorSource;
uniform float seconds,torchPower,night;
uniform int assembly;
in vec3 p,n,eye,paint;
in vec2 st;
flat in vec4 surface;
out vec4 result;

const vec3 bulb=vec3(1.,.693,.419);
const vec3 boxCentre=vec3(0.,1.565,1.46);
const vec3 halfSize=vec3(1.23,1.565,1.25);
const vec3 pendant=vec3(0.,2.973,1.46);
const float pi=3.14159265;
float sat(float v){return clamp(v,0.,1.);}
float sq(float v){return v*v;}
float seam(float x){return abs(fract(x+.5)-.5);}

// Same six orthographic charts as the lighting solver. Each has a
// three-texel guard band. Keep the coarser specular mips on their face.
vec2 chart(vec3 box,float radius){
  vec3 a=abs(box);
  vec2 cell,uv;
  if(a.x>max(a.y,a.z)){
    cell=vec2(step(0.,box.x),0.);
    uv=box.zy;
  }else if(a.y>a.z){
    cell=vec2(step(0.,box.y),1.);
    uv=box.xz;
  }else{
    cell=vec2(2.,step(box.z,0.));
    uv=box.xy;
  }
  return (cell+.5+clamp(.4921875*uv,vec2(-.5+radius),vec2(.5-radius)))/vec2(3.,2.);
}
// Parallax correction inside the car, with independent response for
// reflected station glass, fixed fittings and the opening onto the hall.
vec3 reflection(vec3 pos,vec3 ray,float rough,vec3 portal,float exposure,float power){
  vec3 q=clamp(pos-boxCentre,-halfSize+.002,halfSize-.002);
  vec3 side=2.*step(vec3(0.),ray)-1.;
  vec3 plane=(halfSize-q*side)/max(abs(ray),vec3(.0001));
  float t=min(plane.x,min(plane.y,plane.z));
  vec3 hit=(q+ray*t)/halfSize;
  float mip=clamp(log2(1.+rough*rough*max(.06,t)*39.),0.,4.7);
  vec4 sampleLight=textureLod(cabReflection,chart(hit,.003+.0029*exp2(mip)),mip);
  float glass=sat(1.-2.*sampleLight.a);
  float open=sat(2.*sampleLight.a-1.);
  vec3 surroundings=sampleLight.rgb*4.*mix(power,exposure,glass);
  float beam=1.-smoothstep(.0,.14,abs(hit.x+.38+.42*hit.y));
  vec3 sky=portal*(.24+.63*smoothstep(-1.,1.,hit.y)+.38*beam);
  return mix(surroundings,sky,open);
}
float lobe(vec3 R,vec3 d,float radius,float blur){
  float inv=inversesqrt(max(.0001,dot(d,d)));
  float w=radius*inv;
  vec3 delta=d*inv-R;
  return sq(w/(w+blur))*sq(1./(1.+dot(delta,delta)/sq(w+blur)));
}
float incident(vec3 N,vec3 d,float area){
  float l=dot(d,d);
  return max(0.,dot(N,d))*inversesqrt(.005+l)/(area+l);
}
vec3 glassPanel(vec3 G,vec3 V,vec4 cloud,vec4 grain,vec3 portal,float glassGain,float power){
  // The travelling blind leaves the lining behind. Keep the texture
  // attached to the lead cames even while their frame moves past us.
  vec2 uv=vec2(.5)+vec2(1.171,-1.154)*(st-.5);
  vec2 slope=.023*(cloud.gb-.5)+.013*(grain.ar-.5);
  vec3 N=normalize(G+vec3(slope.x,slope.y,slope.x));
  float f=sat(dot(V,N));
  vec2 view=abs(G.z)>.5?V.xy:V.zy;
  uv+=.0018*view*vec2(-1.,1.)/max(.34,f)+.025*slope;
  uv=clamp(uv,vec2(.003),vec2(.997));
  vec3 sheet=abs(G.z)>.5?texture(cabSun,uv).rgb:texture(cabIris,uv).rgb;
  float brightness=dot(sheet,vec3(.213,.715,.072));
  float lead=1.-smoothstep(.019,.084,brightness);
  vec2 reach=abs(uv-.5);
  float border=1.-smoothstep(.319,.508,max(reach.x,reach.y));
  float falloff=.69+.31*border;
  float pupil=1.-smoothstep(.08,.51,length(uv-vec2(.49,.39)));
  float glow=glassGain*(.71+.52*pupil+.11*cloud.r+.083*grain.b);
  vec3 light=sheet*glow*falloff*mix(vec3(1.,.966,.865),vec3(.51,.68,.81),night*travel.y);
  vec3 reflected=reflection(p-G*.002,reflect(-V,N),.217+lead*.25,portal,glassGain,power);
  float fresnel=.043+.62*pow(1.-f,4.);
  vec3 brass=vec3(.027,.024,.021)*(.51+grain.g*.83);
  return mix(light,brass,.77*lead)+reflected*(fresnel+.073*lead);
}

void main(){
  vec3 V=normalize(eye-p),G=normalize(n);
  if(dot(V,G)<0.)G=-G;
  vec2 uv=p.xy;
  if(abs(G.x)>.75)uv=p.zy;
  if(abs(G.y)>.75)uv=p.xz;
  vec4 grain=texture(noiseMap,uv*2.39);
  vec4 cloud=texture(noiseMap,uv*.64);
  float rough=surface.y,metal=surface.z;
  float kind=surface.x,fx=surface.w;
  float facing=sat(dot(G,V));
  float transit=smoothstep(.0,.118,min(travel.y,1.-travel.y));
  float lamps=1.-.24*transit;
  float late=night*travel.y;
  // Actual four-level spacing of the lamps in the well, in car space.
  float h=p.y-18.8*travel.y-2.708;
  float dy=h-4.7*floor(h/4.7+.5);
  float edge=min(1.23-abs(p.x),2.71-p.z);
  float pass=.128/(.14+sq(dy)+.65*sq(edge+.04));
  float glassGain=mix(1.32-.8*late,.116+pass,transit);
  vec3 hall=mix(vec3(.497,.578,.535),mix(vec3(.98,.803,.502),vec3(.026,.073,.085),night),travel.y);
  vec3 shaft=mix(vec3(.099,.242,.232),vec3(.029,.073,.085),late)+bulb*pass;
  vec3 portal=mix(mix(vec3(.047,.033,.019),shaft,transit),hall,travel.x);
  if(fx==4.){
    result=vec4(glassPanel(G,V,cloud,grain,portal,glassGain,lamps),travel.w==0.?1.:.15);
    return;
  }
  if(fx==3.||fx==8.||fx==5.){
    // Moulded opal glass. It is dimmer near the metal collars and at
    // grazing incidence, retaining a warm shoulder in the HDR resolve.
    float opal=fx==3.?(p.y<2.8?3.92:2.86):fx==5.?.57:.84;
    float rib=.973+.027*cos(62.*atan(G.z,G.x+.0001));
    float diff=p.y>2.8?length(p.xz-vec2(0.,1.46))/.589:abs(p.y-2.035)/.187;
    float rim=fx==3.?1.-.57*smoothstep(.47,1.03,diff):1.;
    vec3 glass=paint*vec3(1.,.909,.739);
    float glow=opal*(.46+.54*facing)*(.816+.167*grain.r+.217*cloud.b)*rib*rim;
    result=vec4(glass*glow*lamps,1.);
    return;
  }
  if(fx>=12.&&fx<=15.){
    float on=fx==12.||fx==14.?1.-travel.y:travel.y;
    vec3 glass=fx<14.?bulb:vec3(1.,.086,.014);
    vec3 R=reflect(-V,G);
    float rim=.72+.32*facing;
    result=vec4(glass*(.088+1.23*sq(on))*rim+.21*reflection(p,R,.2,portal,glassGain,lamps),1.);
    return;
  }
  vec3 color=paint;
  vec4 fine=texture(noiseMap,uv*17.73);
  vec2 bump=.011*(grain.rg-.5)+.009*(fine.ag-.5);
  vec3 detail=vec3(0.);
  float foot=1.-smoothstep(.015,.343,p.y+.052*cloud.g);
  float film=0.;
  if(kind==1.){
    // The local grain reverses across a veneer pair and follows each
    // chevron below. Its screen derivatives give the correct relief even
    // where the stave and the rail above run at different angles.
    vec2 board=vec2(st.x,-st.y);
    vec3 veneer=texture(cabWood,board).rgb;
    float value=dot(veneer,vec3(.213,.715,.072));
    vec3 fibers=clamp(veneer/vec3(.246,.088,.029),vec3(.22),vec3(2.74));
    color*=mix(vec3(1.),fibers,.77)*vec3(.92,.992,1.006);
    float pore=1.-smoothstep(.052,.134,value);
    vec3 dx=dFdx(p),dyv=dFdy(p);
    vec3 a=cross(dyv,G),b=cross(G,dx);
    float area=dot(a,dx);
    vec3 slope=sign(area)*(dFdx(value)*a+dFdy(value)*b)/max(1.e-10,abs(area));
    detail=-clamp(.0012*slope,vec3(-.072),vec3(.072));
    rough=rough*.77+.111+.086*pore+.078*(grain.b-.5);
    // Worn clear coat in the footpath and isolated water from bathers.
    float path=1.-smoothstep(.22,1.,abs(p.x+.07*sin(p.z*3.)));
    float drops=smoothstep(.54,.617,.51*cloud.b+.31*grain.a+.18*fine.g);
    film=foot*max(0.,G.y)*path*(.18+drops*.75);
    color*=1.-.185*film;
    rough-=.177*film;
    bump+=.011*(fine.ag-.5);
  }else if(metal>.24){
    vec4 brush=texture(noiseMap,uv*vec2(2.9,.45));
    float dirt=smoothstep(.59,.757,cloud.r*.39+grain.b*.243+brush.a*.22+fine.g*.147+.071*foot);
    float worn=1.-smoothstep(.014,.059,abs(p.y-.96));
    dirt*=1.-.76*worn;
    color*=.69+.38*grain.r+.153*cloud.g;
    color=mix(color,vec3(.034,.051,.041),dirt*.79);
    rough+=.129*(grain.b-.43)+dirt*.268-.061*worn;
    metal*=1.-dirt*.72;
    bump+=.032*(brush.rb-.5)+.074*dirt*(fine.ba-.5);
  }else{
    color*=.83+.181*grain.g+.143*cloud.r;
    rough+=.089*(grain.a-.31);
  }
  rough=clamp(rough,.099,.875);
  vec3 tangent=normalize(cross(abs(G.y)<.8?vec3(0.,1.,0.):vec3(1.,0.,0.),G));
  vec3 N=normalize(G+detail+tangent*bump.x+cross(G,tangent)*bump.y);
  vec3 R=reflect(-V,N);
  // The channels store visibility of the dish, the nearest wall lamp,
  // sqrt(projected opening), and contact plus first-bounce return.
  vec3 box=(p-boxCentre)/halfSize;
  vec4 transfer=texture(cabTransport,chart(box,.008));
  float shell=assembly==0?smoothstep(.887,.968,max(abs(box.x),max(abs(box.y),abs(box.z)))):0.;
  float opening=mix(.28,sq(transfer.b),shell);
  float occlusion=mix(1.,transfer.a,shell);
  float keyMask=mix(1.,.049+.951*transfer.r,shell);
  float sideMask=mix(1.,.103+.897*transfer.g,shell);
  float anchor=1.-smoothstep(.012,.103,abs(p.y-.96));
  float ao=(.24+.76*occlusion)*(1.-.33*anchor*sat(1.-edge*15.));
  float mirror=p.x<0.?-1.:1.;
  vec3 d=pendant-p;
  vec3 a=vec3(mirror*1.023,2.035,2.619)-p;
  vec3 b=vec3(-mirror*1.023,2.035,2.619)-p;
  vec3 s=vec3(mirror*1.55,2.62,-.56)-p;
  float centre=incident(N,d,.52)*keyMask;
  float pair=incident(N,a,.09)*sideMask+incident(N,b,.09);
  float spread=.017+.87*rough*rough;
  float glint=lobe(R,d,.49,spread)*1.31*keyMask;
  glint+=lobe(R,a,.124,spread)*3.58*sideMask+lobe(R,b,.124,spread)*3.58;
  glint+=lobe(R,s,.146,spread)*2.14*travel.x;
  vec3 direct=bulb*2.235*centre*lamps;
  vec3 key=direct+bulb*(.193*pair*lamps+.253*incident(N,s,.21)*travel.x);
  // A cool broad fill comes from the actual opening. The passages of
  // guide lamps over the well are seen on the wood as well as the metal.
  float view=sat(.49-.48*N.z);
  vec3 ambient=vec3(.066,.049,.036)*lamps;
  ambient+=portal*(.033+.86*opening)*(.34+.81*view);
  ambient+=mix(vec3(.077,.085,.064)*glassGain,shaft*(.17+.28*sat(N.y)),transit);
  float cone=1.-smoothstep(.07,.28,length(p.yz-vec2(1.55,.452)));
  key+=vec3(.052,.026,.008)*cone*smoothstep(1.06,1.19,p.x);

  // The well uses the same slot pitch and the same oblique aperture.
  // The shadow contracts in shutter space and stops at both landings.
  float sun=sq(sat(1.-abs(h+.39*p.x+.437*p.z+9.316)*.529));
  float u=p.x-.352*(p.z-.135);
  float width=clamp(.015+.029*p.z,.012,.26);
  float pickets=smoothstep(.045-width,.09+width,seam((u-.612)/.137));
  vec3 beamDir=normalize(vec3(-.352,.57428,-1.));
  key+=vec3(3.12,1.784,.822)*sun*(1.-.924*night)*(.196+.804*pickets)*sat(dot(N,beamDir));
  if(torchPower>0.){
    vec4 hTorch=torchVP*modelMatrix*vec4(p,1.);
    vec2 spot=hTorch.xy/max(hTorch.w,.03)-.5;
    float beam=(1.-smoothstep(.014,.22,dot(spot,spot)))*step(.065,hTorch.w);
    key+=vec3(.94,.947,.917)*(.264*torchPower*beam*facing/(.68+hTorch.w*hTorch.w));
  }
  vec3 F=mix(vec3(.036-.013*film),color,metal);
  F+=(1.-F)*pow(1.-sat(dot(V,N)),5.);
  vec3 bounce=reflection(p,R,rough,portal,glassGain,lamps);
  vec3 spec=bounce+bulb*glint*lamps;
  vec3 diffuse=color*(1.-.903*metal);
  vec3 rgb=diffuse*(ambient*ao+key)+F*spec*(1.-.696*rough);
  if(fx==7.)rgb+=.056*paint;
  // Only the part lit by the ceiling bowl follows the player's shadow.
  vec3 source=(visitorSource.xyz-modelMatrix[3].xyz)*mat3(modelMatrix);
  float selected=1.-smoothstep(.12,1.93,distance(source,vec3(0.,3.04,1.46)));
  const vec3 luma=vec3(.213,.715,.072);
  float share=sat(dot(diffuse*direct,luma)*visitorSource.w*selected/max(.00001,dot(rgb,luma)));
  bool sliding=(assembly==1&&travel.x>0.)||(assembly==2&&travel.z!=0.)||(assembly==3&&travel.w!=0.);
  result=vec4(rgb*ao,sliding?.15:1.+share);
}
`,Se=`precision highp float;
uniform mat4 projectionMatrix,modelViewMatrix,modelMatrix;
uniform vec3 cameraPosition;
uniform float height,seconds;
in vec3 position,normal,bayOffset;
in vec4 dye,finish,bayRotation;
in vec2 uv;
out vec3 p,n,paint,room,faceN;
out vec2 st;
flat out vec3 eye;
flat out vec4 surface,roomEye;
vec3 rotated(vec3 v){
  return v+2.*cross(bayRotation.xyz,cross(bayRotation.xyz,v)+bayRotation.w*v);
}
void main(){
  float fx=floor(finish.w*255.+.5);
  surface=vec4(floor(finish.x*255.+.5),finish.yz,fx);
  paint=dye.rgb*dye.rgb;
  n=rotated(normal);
  st=uv;
  eye=(cameraPosition-modelMatrix[3].xyz)*mat3(modelMatrix);
  room=position;
  faceN=normal;
  if(fx>=23.){
    float period=fx==23.?43200.:fx==24.?3600.:60.;
    float a=-6.283185307*normal.z*fract(seconds/period);
    room.xy=mat2(cos(a),sin(a),-sin(a),cos(a))*(room.xy-uv)+uv;
  }
  // Use the car frame for exposure and the stationary well for all
  // surface detail. A bank's lamps and water rotate together with it.
  vec3 shift=bayOffset+vec3(0.,height,1.46);
  vec3 v=eye-shift;
  roomEye.xyz=v+2.*cross(bayRotation.xyz,cross(bayRotation.xyz,v)-bayRotation.w*v);
  roomEye.w=step(1.,dot(bayOffset,bayOffset))*(1.+fract(dot(bayOffset,vec3(.193,.255,.074))));
  p=rotated(room)+shift;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
}
`,je=`precision highp float;
uniform sampler2D noiseMap;
uniform float height,seconds,night;
in vec3 p,n,paint,room,faceN;
in vec2 st;
flat in vec3 eye;
flat in vec4 surface,roomEye;
out vec4 result;

float sat(float v){return clamp(v,0.,1.);}
float sq(float v){return v*v;}
float band(float x,float w,float blur){return 1.-smoothstep(w,w+blur,abs(x));}
float seam(float x){return abs(fract(x+.5)-.5);}
const vec3 jade=vec3(.074,.41,.359);
const vec3 tungsten=vec3(1.,.597,.266);
const vec3 vertical=vec3(.0,1.,.0);

// Solid angle of an opal through a rough specular lobe. The first
// channel returns incident diffuse light, the second the reflected disc.
vec2 opal(vec3 d,vec3 N,vec3 R,float radius,float blur){
  float r2=dot(d,d),inv=inversesqrt(max(.0001,r2));
  float cone=radius*inv;
  vec3 delta=d*inv-R;
  float shine=sq(cone/(cone+blur))*sq(1./(1.+dot(delta,delta)/sq(cone+blur)));
  float light=(.032+sat((dot(d,N)+.42*radius)*inv))/(r2+sq(radius));
  return vec2(light,shine);
}

// Small, staggered glazed blocks. All the exposed edges have the same
// physical mortar width, even on the last banks overhead.
float mortar(vec2 uv,float width){
  vec2 d=abs(fract(uv+.5)-.5);
  float a=max(.002,width);
  return min(1.,.023/a)*band(min(d.x,d.y),.011,a)*(1.-smoothstep(.19,.62,a));
}
float kiln(vec2 uv){
  vec3 s=fract(floor(uv).xyx*vec3(.1031,.103,.0973));
  s+=dot(s,s.yzx+33.33);
  return fract((s.x+s.y)*s.z)-.5;
}

// Refraction and reflection stay in the local frame as the floor bends
// into the wall. Each lamp in the water is below a real hanging globe.
vec3 pool(vec3 V,float sun){
  vec2 q=room.xz-vec2(.0,4.8);
  vec2 uv=q*.186+vec2(.91,2.77)*roomEye.w;
  vec4 a=texture(noiseMap,uv+seconds*vec2(.028,-.016));
  vec4 b=texture(noiseMap,mat2(.8,.6,-.6,.8)*uv*2.17-seconds*vec2(.033,.022));
  vec2 slope=.123*(a.rg-.5)+.086*(b.ga-.5);
  vec3 N=normalize(vec3(slope.x,1.,slope.y));
  vec3 T=refract(-V,N,.75019),R=reflect(-V,N);
  vec2 toWall=(3.995-sign(T.xz)*q)/max(abs(T.xz),vec2(.0001));
  float depth=1.65/max(.38,-T.y);
  float t=clamp(min(toWall.x,toWall.y),.0,depth);
  vec2 hit=q+T.xz*t;
  float wall=smoothstep(.0,.13,depth-t);
  float px=clamp(length(fwidth(q)),.008,.32);
  float side=max(abs(hit.x),abs(hit.y));
  float lane=abs(abs(hit.x)-1.81);
  float stripe=max(band(lane,.046,px)*band(hit.y,3.064,px),
    band(lane,.34,px)*band(abs(hit.y)-3.023,.039,px));
  float web=sq(1.-smoothstep(.0,.091,abs(a.g+.73*b.r-.87)));
  float border=band(side-3.63,.042,px);
  float glaze=1.-.44*mortar(hit*5.2,px*2.6);
  float open=smoothstep(.07,.53,.73-.144*length(hit)+.054*b.r);
  vec3 lining=mix(vec3(.014,.073,.064),vec3(.041,.183,.126),open);
  lining*=glaze*(1.-.64*max(stripe,border)*(1.-wall))*(.75+.42*fract(roomEye.w));
  lining*=1.-.63*wall-.17*smoothstep(3.1,3.995,side);
  vec2 port=abs(hit)-vec2(3.94,1.66);
  lining+=vec3(.071,.451,.328)*exp2(-1.68*dot(port,port))*(.72+.73*web);
  lining+=vec3(.307,.278,.047)*web*(.11+.28*open+sun)*(.98-.79*night);
  vec3 jadeLight=mix(vec3(.002,.047,.048),lining,exp(-vec3(.37,.131,.148)*t));

  // Return from the iron arch and its two chains. Filter the glints
  // along the reflected ray so a low view produces a broken gold trail.
  vec2 direction=R.xz/max(.083,R.y);
  vec2 arch=abs(mod(q+direction*6.66+4.8,9.6)-4.8);
  float pane=(1.-smoothstep(3.85,4.66,max(arch.x,arch.y)))*smoothstep(.072,.38,abs(arch.x-arch.y));
  float rib=mortar(arch*1.35,.055+px);
  vec3 sky=mix(vec3(.009,.022,.023),vec3(.277,.364,.396),pane*(1.-.84*rib));
  float fresnel=.059+.76*pow(1.-sat(dot(V,N)),4.);
  vec3 bulb=vec3(3.302,3.76,.06);
  vec2 flash=opal(bulb-room,N,R,.153,.044+.23*px);
  flash+=opal(bulb*vec3(-1.,1.,1.)-room,N,R,.153,.044+.23*px);
  vec3 water=mix(jadeLight,sky,fresnel)*(.91-.68*night);
  water*=.71+.29*pane;
  return water+tungsten*(flash.y*5.31+sun*sq(sat(1.-abs(R.x+.294)*13.))*(.47+1.53*b.r));
}

// Frame of the closest side of the square well, with t running along
// its crosshead. The alternating guides are spaced 4.7 metres apart.
vec3 tangentAt(vec3 P){
  if(abs(P.z)>abs(P.x))return vec3(sign(P.z),.0,.0);
  return vec3(.0,.0,-sign(P.x));
}
vec3 guide(vec3 u,vec3 w,float row){
  float side=1.-2.*mod(row,2.);
  return u*(side*1.232)+vertical*(2.708-4.7*row)+w*1.885;
}
// Two horizontal directions and the origin of the pendant row. The
// bases of the gallery piers and the hanging globes share this frame.
mat3 galleryFrame(vec3 u,vec3 w){
  float j=w.z>.5?.0:w.x>.5?1.:w.z<-.5?2.:3.;
  float angle=(j-1.5)*.076;
  vec3 tx=u*cos(angle)-w*sin(angle),tz=w*cos(angle)+u*sin(angle);
  vec3 base=.51*sin(j*3.)*u-(3.719+mod(j,3.)*.65)*vertical+11.286*w;
  return mat3(tx,tz,base);
}
float footShadow(vec3 P,vec3 u,vec3 w){
  mat3 frame=galleryFrame(u,w);
  vec3 d=P-frame[2];
  float x=abs(dot(d,frame[0])),z=abs(dot(d,frame[1]));
  vec2 edge=vec2(min(abs(x-4.78),abs(x-10.36)),z)-.414;
  return 1.-smoothstep(.0,.436,length(max(edge,vec2(.0))));
}
vec2 fittings(vec3 P,vec3 Q,vec3 u,vec3 w,vec3 N,vec3 R,float blur){
  vec2 light=vec2(.0);
  if(Q.z<3.86){
    // Both levels overlap. Their contributions reach zero before the
    // next pair takes over. Include the other face at the corner joint.
    float lower=clamp(floor((2.708-P.y)/4.7),.0,3.);
    float side=sign(Q.x);
    for(int i=0;i<2;i++){
      float row=lower+float(i);
      vec3 d=guide(u,w,row)-P;
      float cut=1.-smoothstep(3.06,4.68,abs(d.y));
      light+=cut*opal(d,N,R,.118,blur);
      vec3 e=guide(-w*side,u*side,row)-P;
      light+=cut*smoothstep(.44,1.44,abs(Q.x))*opal(e,N,R,.118,blur);
    }
    // Warm bounce from the car roof tracks the passing ironwork.
    vec3 canopy=vec3(.0,3.017,1.46)-p;
    light+=1.36*opal(canopy,N,R,.48,.12+blur);
    // Clip the rear opal tubes to the side windows. The moving pool
    // of light on a guide disappears behind the sill and pilasters.
    if(abs(p.x)>1.23){
      vec3 tube=vec3(1.023*sign(p.x),2.035,2.622);
      vec2 glass=mix(tube.yz,p.yz,.207/(abs(p.x)-1.023));
      float pass=band(glass.x-1.928,.731,.087)*band(glass.y-1.46,.93,.115);
      light+=.61*pass*opal(tube-p,N,R,.137,blur);
    }
    light*=vec2(.215,4.37);
  }else if(Q.z<8.){
    vec3 lamp=4.78*sign(Q.x)*u-4.995*vertical+4.862*w;
    light=vec2(.188,4.56)*opal(lamp-P,N,R,.126,blur);
  }else{
    // Match gallery()'s small yaw and vertical staggering. The closest
    // of the six pendants is at the same abscissa as the eye in its arc.
    mat3 frame=galleryFrame(u,w);
    float x=dot(P-frame[2],frame[0]);
    float dx=abs(x)<4.33?2.61466:abs(x)<7.57?6.04387:9.09613;
    vec3 lamp=frame[2]+frame[0]*(x<.0?-dx:dx)-frame[1]*.27;
    light=vec2(.292,5.16)*opal(lamp-P,N,R,.132,blur);
  }
  return light;
}

// The same oblique aperture illuminates the inside of the car. Project
// the web of the nearest guide onto receivers farther down the hall.
float altitude(vec3 P){return P.y+.39*P.x+.437*P.z+7.24602;}
// Antiderivative of the squared profile of the opening, measured in
// metres normal to the slot. Near-parallel rays use the local profile.
float lightIntegral(float h){
  float x=sat(abs(h)*.529);
  return sign(h)*x*(1.-x+x*x/3.)/.529;
}
float aperture(vec3 P){
  float h=altitude(P);
  float u=P.x-.352*(P.z+1.325);
  float penumbra=min(.43,.025+.018*abs(P.z+1.325));
  float bars=smoothstep(.045-penumbra,.09+penumbra,seam((u-.612)/.137));
  float dz=P.z+1.744;
  float post=band(abs(P.x-.352*dz)-1.656,.074,.042+.032*abs(dz));
  float tie=band(4.7*seam((P.y+.57428*dz-3.22)/4.7),.087,.036+.032*abs(dz));
  float shadow=1.-.89*max(post,tie)*smoothstep(.06,.27,dz);
  float shaft=sq(sat(1.-.529*abs(h)))*(.283+.717*bars)*shadow;
  // The farther walk also catches light through the high glass vaults.
  // Trace to the clerestory to keep the pools and piers in one shadow.
  vec2 skylight=P.xz-vec2(.352,1.)*((8.3-P.y)/.57428);
  vec2 window=abs(fract(skylight/9.6)-.5);
  float glazing=1.-smoothstep(.123,.36,max(window.x,window.y));
  float rib=smoothstep(.011,.041,abs(window.x-window.y));
  float skylightPool=glazing*(.29+.71*rib)*smoothstep(3.79,7.36,max(abs(P.x),abs(P.z)));
  return (shaft+.693*skylightPool)*(1.-.94*night);
}

// A small forward-scattering corona around a guide lamp. Intersect
// the sightline with its actual plane, stopping at nearer ironwork.
float corona(vec3 E,vec3 ray,float distanceToEye){
  vec2 exits=(1.885-sign(ray.xz)*E.xz)/max(abs(ray.xz),vec2(.0001));
  float t=min(exits.x,exits.y);
  vec3 hit=E+t*ray;
  vec3 u=tangentAt(hit);
  float row=clamp(floor((2.708-hit.y)/4.7+.5),.0,4.);
  vec3 bulb=guide(u,cross(u,vertical),row)-E;
  float along=dot(bulb,ray);
  vec3 off=bulb-ray*along;
  float miss=dot(off,off);
  return (.141*exp2(-miss*21.)+.037*exp2(-miss*5.))*smoothstep(-.075,.093,distanceToEye-along);
}

// Pools of contact shade stay on the joints between castings, under
// coping stones, and at the lower end of each run of masonry.
float occlusion(vec3 Q,bool bank){
  if(bank){
    float edge=max(abs(room.x),abs(room.z-4.8));
    float lip=band(edge-4.06,.029,.138);
    float seat=band(room.y-2.37,.132,.156)*band(abs(room.x)-4.705,.32,.13);
    return 1.-.52*max(lip*band(room.y,.066,.132),seat);
  }
  if(Q.z<2.66){
    float x=abs(Q.x);
    float tie=4.7*seam((Q.y-3.22)/4.7);
    float shoe=3.393*seam((Q.y-3.882)/3.393);
    float fitting=band(x-1.566,.08,.23);
    float angle=band(x-.936,.202,.098)*band(tie,.169,.188);
    float web=band(tie-.072,.009,.038);
    return 1.-.59*max(max(angle,web),fitting*max(band(shoe,.064,.125),band(tie,.094,.36)));
  }
  float pier=band(abs(Q.x)-4.836,.45,.32)*band(Q.z-4.836,.45,.32);
  float ledge=band(Q.y+6.83,.085,.59)*band(Q.z-4.89,.94,.18);
  float courses=max(band(Q.y+9.501,.097,.192),band(Q.y+17.845,.087,.433));
  return 1.-.58*max(pier*max(courses,ledge),band(Q.y+18.8,.038,.323));
}

// Behind the last real arch is a frosted clerestory. Its broad ribs
// continue behind the descending bank instead of opening onto blue sky.
vec3 lantern(vec3 Q,vec3 air,float beam){
  vec2 pane=abs(Q.y+9.)>27.9?Q.xz:Q.xy;
  vec2 cell=abs(fract((pane+vec2(.0,18.8))/vec2(9.6,8.35))-.5);
  float arch=.16+.32*sqrt(max(.0,1.-4.*cell.x*cell.x));
  float rib=band(cell.y-arch,.012,.018);
  float light=(1.-smoothstep(.41,.5,cell.x))*(1.-smoothstep(.38,.492,cell.y));
  float bar=mortar(cell*8.,.046);
  float window=light*(1.-.73*rib)*(1.-.56*bar)*smoothstep(-24.,.0,Q.y);
  return .69*air+(.081*vec3(.445,.567,.54)+tungsten*beam*.311)*window*(1.-.85*night);
}

void main(){
  vec3 P=p-vec3(.0,height,1.46);
  vec3 E=eye-vec3(.0,height,1.46);
  vec3 V=normalize(eye-p),G=normalize(n);
  if(dot(G,V)<.0)G=-G;
  vec3 u=tangentAt(P),w=cross(u,vertical);
  vec3 Q=vec3(dot(P,u),P.y,dot(P,w));
  float d=distance(eye,p),kind=surface.x,fx=surface.w;
  bool bank=roomEye.w>.5;
  float sun=aperture(P);
  vec3 source=normalize(vec3(-.352,.57428,-1.));
  float beam=pow(sat(dot(-V,source)),10.);
  float horizon=sq(1.-smoothstep(.0,.56,abs(V.y+.085)));
  vec3 air=(vec3(.019,.044,.058)+vec3(.026,.041,.045)*horizon)*(1.-.87*night);
  air+=tungsten*beam*.125*(1.-.92*night);
  vec3 color;
  if(fx==20.){
    color=lantern(Q,air,beam);
  }else if(fx==3.){
    // Compression at the poles of blown opal glass, with a warmer edge.
    float facing=sat(dot(G,V));
    float edge=1.-facing;
    float cap=1.-.48*smoothstep(.57,.98,abs(faceN.y));
    float swirl=texture(noiseMap,st*4.5).g;
    float glow=(.84+.16*swirl)*cap*(.48+.52*facing);
    color=mix(vec3(3.06,2.01,.935),vec3(1.307,.697,.19),edge)*glow;
  }else if(fx==22.){
    color=paint*vec3(.533,.422,.258)*(.77+.24*sat(dot(G,V)));
  }else if(fx==21.){
    color=pool(normalize(roomEye.xyz-room),sun);
  }else{
    // Physical metres in the face of the material, including the
    // inverted courses. Mineral runs descend in the local gravity frame.
    vec3 localN=normalize(faceN);
    vec2 uv=room.xy+room.z*vec2(.71,.34);
    if(abs(localN.x)>.75)uv=room.zy;
    if(abs(localN.y)>.75)uv=room.xz;
    float px=max(.0001,max(length(dFdx(uv)),length(dFdy(uv))));
    vec4 dust=texture(noiseMap,uv*2.39);
    vec4 cloud=texture(noiseMap,uv*.27);
    vec4 run=texture(noiseMap,uv*vec2(3.617,.215)+.031*cloud.rg);
    float ao=occlusion(Q,bank);
    if(abs(P.y+18.8)<.122&&Q.z>9.&&Q.z<13.5){
      // The galleries overlap at their outboard piers. Include the
      // return at right angles when shading the diagonal paving.
      float contact=footShadow(P,u,w);
      if(abs(Q.x)>8.)contact=max(contact,footShadow(P,-w*sign(Q.x),u*sign(Q.x)));
      ao*=1.-.73*contact*band(P.y+18.8,.025,.097);
    }
    float grit=.41*cloud.r+.27*run.g+.32*dust.a;
    float stain=smoothstep(.552,.817,grit+.18*(1.-ao));
    float rough=surface.y,metal=surface.z;
    vec3 albedo=paint;
    vec2 bump=.023*(dust.ga-.5);
    float wet=smoothstep(.53,.754,.42*cloud.g+.58*run.r);
    if(kind==2.){
      // Warm limestone, a darker capillary front at the base, and
      // staggered open seams with a worn arris on the lit edge.
      vec2 blocks=uv/vec2(.362,.181);
      if(fx==8.){
        // Diagonal paving across the wet returns between the four
        // low pools, edged with a double line of verde antico.
        blocks=vec2(uv.x+uv.y,uv.x-uv.y)*2.21;
        float frame=min(abs(uv.x),abs(uv.y))-4.8;
        float trim=max(band(frame-.39,.052,px),band(frame-.582,.018,px));
        float check=mod(dot(floor(blocks),vec2(1.)),2.);
        albedo=mix(albedo,vec3(.029,.121,.092),max(trim,.36*check));
        ao*=.53+.47*smoothstep(.0,.57,frame);
      }else blocks.x+=.5*mod(floor(blocks.y),2.);
      float width=px*2.76;
      float joint=mortar(blocks,width);
      float fired=kiln(blocks)*(1.-smoothstep(.135,.526,width));
      vec2 groove=fract(blocks+.5)-.5;
      float tide=bank?abs(room.y):abs(P.y+18.8);
      float damp=max(wet*.61,1.-smoothstep(.09,.84,tide+.163*run.g));
      float bloom=smoothstep(.44,.8,.67*cloud.b+.33*run.r);
      albedo*=vec3(.93,.979,.997)*(.848+.218*cloud.r+.07*dust.g+.21*fired);
      albedo*=1.-.51*joint-.235*damp;
      albedo=mix(albedo,vec3(.162,.233,.158),.46*stain+.2*damp*bloom);
      bump+=.068*sign(groove)*(1.-smoothstep(vec2(.013),vec2(.062),abs(groove)))*(1.-smoothstep(.1,.45,width));
      rough+=.18*joint+.18*stain-.149*damp;
    }else if(metal>.24){
      // Rolling marks stay on the guides as the car descends. Green
      // copper salts collect at the fixings and in the wet recesses.
      float gilt=smoothstep(.062,.295,paint.r-paint.b);
      float wear=smoothstep(.57,.86,.27*cloud.g+.42*run.a+.31*dust.b);
      float oxide=sat(stain+.39*(1.-ao));
      vec3 brassOxide=mix(vec3(.078,.039,.017),vec3(.038,.106,.081),.23+.72*gilt);
      albedo=mix(albedo*(.75+.39*dust.r+.157*wear),brassOxide,.78*oxide);
      rough+=.138*(run.g-.42)+.268*oxide-.132*wear;
      metal*=1.-.71*oxide;
      bump+=.066*(run.ra-.5)+.113*oxide*(dust.bg-.5);
      if(fx==6.){
        // The long arc is assembled from cast voussoirs. Its tube UV
        // measures true arc length, including the turns at the haunch.
        float s=1.47*seam(st.x*(.38/1.47));
        float flange=band(s,.063,.019);
        float gold=band(s-.047,.009,.009);
        albedo=mix(albedo,vec3(.016,.083,.061),.89*flange);
        albedo=mix(albedo,vec3(.64,.354,.092),gold);
        ao*=1.-.57*band(s,.009,.008);
        bump.x+=.12*band(s-.062,.01,.017);
      }
      if(fx==7.){
        // Helically laid hoist ropes. Integrate the strands away before
        // their pitch drops below a single pixel during the fast pass.
        float phase=st.x*6.*6.283185+room.y*103.;
        float strength=1.-smoothstep(.7,3.8,fwidth(phase));
        float wire=.5+.5*cos(phase);
        albedo*=.26+.4*strength*wire;
        bump.x+=.27*strength*sin(phase);
      }
    }else{
      albedo*=.87+.226*dust.r-.19*stain;
      rough+=.133*stain;
    }
    rough=clamp(rough,.092,.811);
    vec3 tangent=normalize(cross(abs(G.y)<.8?vertical:vec3(1.,.0,.0),G));
    vec3 N=normalize(G+tangent*bump.x+cross(G,tangent)*bump.y);
    vec3 R=reflect(-V,N);
    float blur=.023+.77*rough*rough;
    vec2 lamps;
    if(bank){
      vec3 v=normalize(roomEye.xyz-room);
      if(dot(localN,v)<.0)localN=-localN;
      vec3 delta=vec3(3.302*sign(room.x),3.76,.06)-room;
      lamps=vec2(.368,5.63)*opal(delta,localN,reflect(-v,localN),.153,blur);
    }else lamps=fittings(P,Q,u,w,N,R,blur);

    // Reflected strip of roof glass and the cool return from the tanks.
    // The soffit catches the broken light while the upper flange stays dry.
    vec4 ripple=texture(noiseMap,uv*.23+seconds*vec2(-.024,.018));
    float web=sq(1.-smoothstep(.0,.141,abs(ripple.g+.63*ripple.r-.827)));
    float sky=sat(.49+.51*N.y);
    float day=1.-.85*night;
    vec3 ambient=vec3(.047,.064,.059)+sky*vec3(.138,.127,.106);
    ambient+=jade*(.091+.173*web)*sat(.317-.86*N.y);
    float incidence=sat(dot(N,source));
    vec3 direct=tungsten*((.088*day+sun*2.31)*incidence+lamps.x);
    float glint=pow(sat(dot(R,source)),1./(.004+.163*rough*rough));
    float strip=band(R.y-.46,.073,blur+.116);
    vec3 mirror=mix(vec3(.017,.039,.036),vec3(.188,.191,.144),sat(R.y+.21));
    mirror+=vec3(.206,.168,.113)*strip*sat(.5-.5*R.z);
    mirror+=jade*.087*sat(.17-R.y);
    vec3 F=mix(vec3(.037),albedo,metal);
    F+=(1.-F)*pow(1.-sat(dot(V,N)),5.);
    vec3 sheen=mirror*day+tungsten*(lamps.y+glint*(.27+sun*4.21));
    // The varnished sill returns a narrow amber highlight on the
    // passing fishplates and the polished heads of the fasteners.
    float sill=band(p.y-1.024,.173,.914)*band(Q.z-1.708,.17,.492);
    sheen+=tungsten*(.056+.327*sill)*metal*(1.-smoothstep(2.1,3.8,Q.z));
    vec3 diffuse=albedo*(1.-.78*metal);
    color=ao*(diffuse*(ambient*day+direct)+F*sheen*(1.-.64*rough));
  }

  // Integrate an oblique sunlit interval only up to the visible object.
  // A girder on the near side of the slit stays dark against the steam.
  float a=altitude(E),b=altitude(P);
  float lit=abs(a-b)<.003?sq(sat(1.-.2645*abs(a+b))):
    abs(lightIntegral(a)-lightIntegral(b))/max(.003,abs(a-b));
  float dust=(1.-exp2(-.212*d*lit))*(1.-.92*night);
  float fog=.69*(1.-exp2(-.034*max(.0,d-1.42)));
  color=mix(color,air,fog)+tungsten*((.041+.113*beam)*dust+corona(E,-V,d));
  result=vec4(color,.15);
}
`,Ve={car:0,grilles:1,guard:2,mural:3},Ie=e=>Math.max(0,Math.min(1,e)),Qe=e=>e*e*(3-2*e);function Ee(e,s){if(!e.isPerspectiveCamera)return!1;const t=e.matrixWorld.elements,n=e.projectionMatrixInverse.elements,o=s?2:0;return t[12+o]>(s?Q0.z:E0.x)-.42?!1:t[o]*n[12]+t[o+4]*n[13]+t[o+8]*n[14]+Math.abs(t[o]*n[0])+Math.abs(t[o+4]*n[5])<-.001}function Ae(e,s){const t=e?.phase==="moving",n=t?e.side==="bains":X0(s.x,s.z),o=t?e.descent:+n,a=o*I,r=a-(n?I:0),l=e?.open??1,c=Qe(Ie((e?.aperture??l)*3.36)),f=t?r:c*2.74*(n?1:-1);return{moving:t,lower:n,descent:o,height:a,open:l,liner:r,shutter:f}}async function nt(e,s,t,n){const[o,a]=await Promise.allSettled([Fe(e,t),se(e,t,n)]);if(a.status==="rejected")throw a.reason;const r=a.value;try{if(r0(t),o.status==="rejected")throw o.reason;const l=Ce(e,{...s,...r.uniforms},o.value),c=l.dispose;return l.dispose=()=>{c(),r.dispose()},l}catch(l){throw r.dispose(),l}}async function Fe(e,s){if(r0(s),typeof Worker=="function")try{const t=await _0(()=>new Worker(new URL(""+new URL("lift.worker-BcXnY66r.js",import.meta.url).href,import.meta.url),{type:"module"}),{compact:e},s);return r0(s),U0(t).batches}catch(t){r0(s),console.info("Building lift on the main thread",t.message)}return[...O0(e),...$0(e)]}function Ce(e=!1,s={},t=[...O0(e),...$0(e)]){const n=new Z0;n.name="Ascenseur des bains";const o={...s,seconds:Z(0),night:Z(0),height:Z(0),travel:Z(new ae)},a=new Map,r=new oe,l=new ee;function c({part:i,geometry:h,poses:b}){const u=!!b;u&&(h=Re(h,b));let x=a.get(i);if(!x){const j={name:"Ascenseur · "+i,side:te};x=u?N0(Se,je,o,j):N0(Te,Ge,{...o,assembly:Z(Ve[i])},j),a.set(i,x)}D0(h);const w=new ne(h,x);w.name=i,w.matrixAutoUpdate=!1,u&&(w.frustumCulled=!1,w.renderOrder=i==="well"?2:3),n.add(w)}for(const i of t)c(i);function f(i,h,b,u=0){const{moving:x,lower:w,descent:j,height:b0,open:H,liner:W,shutter:J}=Ae(i,b.position),u0=w?Q0:E0;n.position.set(u0.x,u0.y,u0.z),n.rotation.y=w?0:Math.PI*.5,o.seconds.value=h,o.height.value=b0,o.night.value=u,o.travel.value.set(H,j,J,W);const v0=H===1&&b.isCamera;if(n.visible=!v0||!Ee(b,w),!!n.visible){v0&&(n.updateMatrix(),r.setFromProjectionMatrix(l.multiplyMatrices(b.projectionMatrix,b.matrixWorldInverse).multiply(n.matrix)));for(const A of n.children){switch(A.name){case"car":A.visible=!0;break;case"grilles":A.visible=H<1;break;case"guard":A.visible=Math.abs(J)<2.64;break;case"mural":A.visible=Math.abs(W)<3.32;break;case"well":case"baths":A.visible=x;break}v0&&A.visible&&(A.visible=r.intersectsBox(A.geometry.boundingBox))}}}return{scene:n,meshes:n.children,update:f,dispose:()=>L0(n)}}export{Ce as createLift,nt as createLiftAsync,Ae as liftPose};
