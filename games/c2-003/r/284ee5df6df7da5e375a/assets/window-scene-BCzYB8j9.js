import"./engine-DFsdP8Y5.js";import{g as _,c5 as X,ac as e,i as Y,c6 as q,c7 as G,U as $,c8 as j,c9 as R,ae as J}from"./index-D0yAR6NI.js";import{a9 as Q,a2 as K,g as L,u as ee,e as F,r as oe,a4 as I,a5 as te,a7 as re,o as ie,t as H}from"./geometry-CZJYVQ7R.js";import"./pool-ZTXhR53_.js";import"./site-shared-DwFQKxTe.js";import"./textiles-C-hr_vtY.js";import"./acoustics-CyDpeWb4.js";import"./teaching-Cpmkl0eW.js";import"./cloth-streams-fkESUnsf.js";import"./span-transfer-BzAndOBH.js";import"./iris-DgaEgb03.js";import"./load-B2_HSQfE.js";import"./batch-FMbbXnBS.js";import"./lobby-kit-B05dLGNK.js";const{PI:U,sin:A,cos:T}=Math,v=[-1,1],x=8868644,g=13013065,V=16107383,w=1973017,W=1459006,O=15984578,u=1448735,k=12827556,B=2368807;function Z(a,n){const t=J(!0);t.scope({actor:1},()=>n(t));const[{geometry:l}]=t.build().batches;return l.scale(.001,.001,.001).rotateY(-U/2).translate(...a),l}const ne={0:["103041463717060110"],1:["052720","0040"],2:["0617374645010040"],3:["06173746453414","344341301001"],4:["033730","0343"],C:["4637170601103041"],8:["103041433414030110","143445463717060514"],".":["2021"],m:["00044440","2420"],A:["002740","1333"],F:["000747","0333"],R:["00073746453404","2440"],E:["47070040","0333"],T:["0747","2720"],O:["103041463717060110"],U:["070110304147"],N:["00074047"],É:["47070040","0333","1839"],I:["0747","2720","0040"],D:["00073746413000"],V:["072047"]};function M(a,n,t,l,m,b,o,i){for(const[f,r]of[...n].entries()){const s=t+b*((f-(n.length-1)/2)*6.55-2);for(const c of ne[r])for(let p=2;p<c.length;p+=2){const d=Number(c[p-2]),h=Number(c[p-1]),y=Number(c[p])-d,N=Number(c[p+1])-h,D=1.02/Math.hypot(y,N);a.patch(i,o,1,1,(S,C)=>{const z=S+D*.71*(S-.5),P=D*(C-.5);return[s+b*(d+y*z-N*P),l+b*(h+N*z+y*P),m]})}}}function E({rod:a,box:n},t,l,m,b){a(e.iron,w,[t,l-1,m],[t,l+.9,m],6.1,21),a(e.brass,V,[t,l+.9,m],[t,l+1.6,m],5.4,21,4.7),n(e.iron,w,t,l+1.65,m,8.5,.4,1.4,0,[0,b])}function se(a){const{box:n,rod:t,patch:l,line:m}=a;a.group(-105,461,-305,[0,0,.106],()=>{n(e.enamel,3564119,0,0,1.3,467,127,3,1);for(const o of v){n(e.chalk,O,0,53*o,3,426,2,1),n(e.chalk,O,209*o,0,3,2,106,1);for(const i of v)t(e.iron,x,[224*i,52*o,2],[224*i,52*o,5],7,16),t(e.brass,g,[224*i,52*o,5],[224*i,52*o,6],5,12),n(e.iron,w,224*i,52*o,6.1,7,1.6,.6,0,[0,0,.92*i])}M(a,"OUVERT",0,-30,3.8,8.6,16116682,e.chalk);for(let o=0;o<41;o++){const i=218*A(53*o),f=o%2?60:-60,r=3+9*A(74*o)**2,s=1+6*T(24*o)**4;l(e.iron,o%3?7753268:w,3,1,(c,p)=>{const d=s*(.72+.28*A(23*o+c*5))*A(U*(.03+.94*c));return[i+r*c-p,f+(p-o%2)*d,4.1]})}}),n(e.iron,w,0,-29,14,396,19,316,5),n(e.brass,x,0,-18,14,395,6,317,3);for(const o of v){const i=186*o;n(e.brass,x,i,-57,144,26,43,33,3),n(e.brass,g,i,-76,144,32,5,45,2),n(e.iron,w,i,-3,8,33,25,309,4),n(e.brass,g,i,6,8,32,13,310,4),n(e.brass,V,i+9*o,12.4,9,2,1.2,296),n(e.iron,w,i,12.7,-8,5,1.5,202);for(const f of[-85,-51])n(e.iron,w,i,12.9,f,22,1.7,5),n(e.brass,V,i,12.95,f+3.4,21,.84,1.2),t(e.brass,x,[o*165,2,f],[o*181,2,f],4.3);E(a,i,12.6,132,o*.704),E(a,i,12.6,-126,o*1.193),n(e.brass,x,i,19,-130,34,48,42,6);for(let f=0;f<3;f++)n(e.brass,g,i+(f-1)*7,23,-108,2,36,3,1)}n(e.rubber,w,0,24,-145,373,44,10,3),n(e.brass,g,0,39,-120,401,13,61,6),n(e.enamel,W,0,39,-90,329,10,8,3),n(e.light,16767900,0,31,-92,273,5,8,2);for(const o of v)E(a,155*o,45.55,-119,o*2.08);n(e.brass,g,0,-7,34,337,14,226,6),n(e.brass,V,0,-2,34,334,6,225,2),n(e.brass,x,0,.7,34,318,3,207,1),n(e.rubber,2114370,0,1.9,34,305,2.4,193,1);const b=(o,i)=>t(e.brass,V,o,i,.94,7);for(const o of v)for(const i of v){const f=76*o,r=34+51*i;b([f-o*15,3.35,r],[f,3.35,r]),b([f,3.35,r],[f,3.35,r-i*15])}for(const o of v)m(e.brass,g,[[163*o,5,-70],[163*o,7,-24],[163*o,7,128],[153*o,6,139],[59*o,6,139]],4.8,24);for(let o=0;o<29;o++){const i=133-3*o+13*A(1.6*o),f=121+6*T(3*o);l(e.rubber,o%5?3560778:10325090,1,1,(r,s)=>[i+8*r,3.18,f-s*.75+A(o)*r*2])}n(e.brass,x,0,-6,161,334,28,34,6),n(e.brass,V,0,-6,176,302,23,6,3),n(e.enamel,W,0,-6,179,290,19,4,2),M(a,"RETOUR",0,-12.3,181.6,1.84,O,e.paper);for(const o of v)t(e.brass,g,[o*119,-13,181],[o*119,-13,202],6),t(e.brass,g,[o*119,-13,202],[o*82,-13,202],8);t(e.brass,g,[-86,-13,202],[86,-13,202],10,24);for(let o=-16;o<=16;o++)t(e.brass,o%2?V:x,[5*o,-13,202],[5*o+2,-13,202],10.6,24)}function ae(a){const{patch:n,box:t,rod:l,ring:m}=a;n(e.window,O,1,1,(i,f)=>[696*(i-.5),391.5*(f-.5),0]);const b=(j[2]-R[2])*1e3,o=(j[1]-R[1])*1e3;a.group(b,o,(R[0]-j[0])*1e3,0,()=>{const i=(r,s,c,p,d,h,y,N=28)=>l(r,s,[c,p,d],[c,p,h],y,N),f=(r,s)=>{i(e.brass,k,r,s,-9,-6,3,14),t(e.iron,u,r,s,-5.7,4.6,.89,.7,0,[0,0,.7])};t(e.rubber,2961712,11,16,-32,282,164,43,12),t(e.iron,4342851,11,78,-30,286,42,45,8),t(e.brass,g,11,57,-11,284,3,4,1),t(e.iron,u,11,58,-32,283,3.8,46,1),t(e.iron,u,11,-61,-32,282,9,47,3),t(e.brass,x,11,-57,-8,272,1.9,2.1);for(const r of v){const s=11+r*134;t(e.rubber,B,s,-1,-27,34,112,39,9),t(e.iron,6116936,s+r*18,54,-32,14,24,12,4),t(e.iron,w,s+r*18,54,-25,7,16,5,2);for(let c=0;c<11;c++)t(e.rubber,4736834,s,43-c*9,-6,26,4,7,2);f(11+r*105,-52),f(11+r*111,50)}for(const[r,s,c]of[[-79,28,21],[84,21,17],[128,11,8]]){const p=r===128;if(l(e.brass,k,[r,98,-29],[r,103,-29],s,36),l(e.iron,p?15554590:5722956,[r,103,-29],[r,103+c,-29],s-1,36),!p){for(let d=0;d<36;d++){const h=d*U/18;t(e.iron,9538423,r+(s-1)*A(h),103+c/2,-29+(s-1)*T(h),1.6,c-1,1.6)}l(e.brass,k,[r,102+c,-29],[r,104+c,-29],s-1,36),l(e.iron,u,[r,104+c,-29],[r,105+c,-29],s-4,36)}}t(e.iron,u,11,97,-29,88,57,51,10),t(e.brass,x,11,95,-1,76,45,8,4),t(e.rubber,B,11,94,5,73,43,18,8),t(e.iron,u,11,94,14,54,30,6,3),t(e.enamel,2115673,11,94,17,45,23,2,1),n(e.litWindow,u,1,1,(r,s)=>[11+42*(r-.5),94+21*(s-.5),18.1]),t(e.iron,k,11,127,-29,52,5,38,2);for(const r of v)t(e.iron,6185563,11+20*r,131,-29,11,4,37,2);t(e.brass,x,-56,80,-7,56,19,5,2),t(e.iron,w,-56,80,-4,53,16,3,1),M(a,"NÉRÉIDE",-56,76,-2,1.07,O,e.paper);for(let r=0;r<4;r++){const s=26-16*r;if(i(e.iron,k,-97,s,-12,-7,7.3),i(e.rubber,u,-97,s,-7,-3,6.1),r===0)i(e.brass,g,-97,s,-3,-2,2.5);else for(let c=0;c<r;c++)t(e.paper,O,-97+(c-(r-1)/2)*2.5,s,-2.5,1.1,5,1)}i(e.iron,u,97,5,-12,1,25,48),m(e.brass,x,97,5,1,23,2.1,[],48),i(e.iron,6512469,97,5,1,5.5,20,48);for(let r=0;r<32;r++){const s=r*U/16;t(e.brass,k,97+19*A(s),5+19*T(s),5,1.15,4,1.8,0,[0,0,-s])}i(e.rubber,u,97,5,5.5,7,16,32),i(e.iron,k,97,5,7,8,8,24),i(e.iron,u,97,5,8,10,6,24),i(e.iron,u,92,76,-9,-5,7),i(e.light,11927456,92,76,-5,-4,4.2),t(e.iron,u,99,-36,-4,42,16,14,6),t(e.iron,14502946,95,-36,3,23,7,3),t(e.rubber,B,104,-36,8,13,13,11,3),t(e.rubber,u,0,0,-6,151,105,10,5),t(e.iron,k,0,0,-2.2,146,101,2.6,1),t(e.rubber,u,0,0,-1.2,143,98,1.7),n(e.optic,O,1,1,(r,s)=>[136.8*(r-.5),91.2*(s-.5),0]),M(a,"001",46,33.5,.6,1.5,16120812,e.light),M(a,"AF",-54,33.5,.6,1.5,16763760,e.light),M(a,"NC",-31,34,.6,1.16,13885657,e.light),M(a,"400",-10,34,.6,1.16,13885657,e.light),M(a,"F2.8",-47,-42.3,.6,1.08,16763760,e.light),M(a,"32mm",43,-42.3,.6,1.08,15397119,e.light);for(const r of v)for(const s of v)t(e.light,6745236,11*r,8*s,.35,5,.95,.6),t(e.light,6745236,13*r,6*s,.35,.95,5,.6)})}const ce=`
  precision highp float;
  uniform mat4 projectionMatrix,viewMatrix;
  in vec3 position,normal;
  in vec2 uv;
  in vec4 dye;
  out vec3 world,n,tint;
  out vec2 st;
  flat out float finish;
  void main(){
    st=uv;world=position;n=normal;
    tint=pow(dye.rgb,vec3(2.2));
    finish=floor(dye.w*255.+.5);
    gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
  }`,le=`
  precision highp float;
  uniform vec3 cameraPosition;
  uniform float seconds,developed;
  uniform vec4 crop;
  uniform sampler2D firstView,noiseMap;
  in vec3 world,n,tint;
  in vec2 st;
  flat in float finish;
  out vec4 result;
  ${X}
  void main(){
    vec3 V=normalize(cameraPosition-world);
    vec3 N=normalize(n);
    float edge=1.-clamp(dot(N,V),0.,1.);
    vec2 px=fwidth(st);
    // Two faint reflections inside the ocular. The field stop shifts
    // under the front element as the clerk leans towards the grille.
    if(finish==${e.litWindow}.){
      vec2 p=2.*st-1.,offset=V.zy;
      float stop=1.-smoothstep(.72,.86,length(p-.62*offset));
      vec2 at=.5+.24*vec2(-p.x,p.y)+.08*offset;
      vec3 roof=textureLod(firstView,at,2.).rgb;
      float front=1.-smoothstep(.0,.45,length((p+vec2(.51,-.42)+offset)*vec2(.53,1.)));
      float back=1.-smoothstep(.0,.63,length(p+vec2(-.37,.43)-offset));
      vec3 glass=vec3(.014,.025,.038)*(1.-.75*stop)+.104*roof*stop;
      result=vec4(glass+vec3(.061,.144,.139)*front+vec3(.08,.053,.107)*back,1.);
      return;
    }
    bool lcd=finish==${e.optic}.;
    if(finish==${e.window}.||lcd){
      vec2 f=st-.5;
      float wave=sin(21.*f.y+seconds)+.42*sin(54.*f.y-1.6*seconds);
      float swell=sin(13.*f.x+seconds*.74)+.33*sin(51.*f.x+seconds*1.4);
      vec2 ripple=.0036*vec2(wave,swell);
      vec2 cut=abs(f+ripple)-.489;
      float inset=-max(cut.x,cut.y);
      if(!lcd&&inset<0.)discard;
      // A few centimetres of parallax at the glass. The recorded field
      // extends past the visible opening on all four sides.
      float bend=exp(-43.*max(0.,inset));
      vec2 aim=clamp(-V.zy*vec2(.078,.054),vec2(-.049),vec2(.049));
      vec2 uv=lcd?crop.xy+f*crop.zw:.5+f*.88+aim+(.28+3.1*bend)*ripple;
      vec3 plate=texture(firstView,uv).rgb;
      vec3 shot=lcd?plate:contrechamp(plate,firstView,f,uv,px,.88,1.,0.);
      // Let the daylight gather along the edge during the first decode.
      vec3 fog=vec3(.078,.134,.166)*(.74+f.y+.4*f.x);
      vec3 light=mix(fog,shot,developed);
      if(lcd){
        float band=smoothstep(.351,.37,abs(f.y));
        light=mix(.018+1.12*light,vec3(.005,.012,.014),band);
        light+=vec3(.041,.062,.071)*smoothstep(.245,.263,dot(f,vec2(.37,1.))+.18*V.z);
      }else{
        light=(.011+light*.83)*vec3(.92,1.,1.02);
        float rim=exp(-156.*inset);
        light+=bend*vec3(.023,.055,.076)+rim*vec3(.35,.25,.13);
        light+=vec3(.021,.048,.057)*edge*edge;
      }
      result=vec4(light,1.);
      return;
    }
    // A cold glint on the command wheel, warm grazing light on the
    // shutter shoulder. Keep the centre of the case nearly black.
    vec3 local=(world-vec3(${j.join(",")})).zyx;
    vec3 grain=texture(noiseMap,7.3*local.xy+local.z*vec2(4.,-5.)).rgb;
    vec3 key=normalize(vec3(.26,.64,-.71)),H=normalize(V+key);
    float shell=finish==${e.rubber}.?.14:1.;
    float spec=pow(max(0.,dot(H,N)),48.)*shell*(.46+grain.g);
    vec3 colour=tint*(.159+.49*max(0.,dot(N,key))+.13*max(0.,N.z));
    colour+=vec3(.224,.169,.119)*spec+vec3(.048,.095,.13)*pow(edge,3.)*shell;
    // Contact shadows at the foot of the command ring, cup and bezel.
    float dial=length(local.xy-vec2(.097,.005))-.025;
    float cup=length((local.xy-vec2(.011,.094))*vec2(.6,1.))-.022;
    float bezel=length(max(abs(local.xy)-vec2(.07,.048),vec2(0.)))-.004;
    float occlusion=(1.-smoothstep(.0,.008,min(min(dial,cup),bezel)))*smoothstep(.004,.012,local.z);
    colour*=mix(.71+.56*grain.g,.96,step(.5,shell))*(1.-.68*occlusion);
    if(finish==${e.light}.)colour=tint*1.33;
    if(finish==${e.paper}.)colour=tint*.49;
    result=vec4(colour,1.);
  }`;function fe(a){const n=Z(G,se),{dye:t,position:l}=n.attributes,m=new ee,b=[],o=[],i=[];for(let c=0;c<l.count;c++){const p=4*c,d=t.array;m.setRGB(d[p]/255,d[p+1]/255,d[p+2]/255,K).toArray(b,3*c),o.push(l.getZ(c)*2.7,(l.getX(c)-l.getY(c))*2.7),i.push(-1.16,d[p+3]===e.rubber?-1.35:.31,0)}n.setAttribute("color",new F(b,3)),n.setAttribute("uv",new F(o,2)),n.setAttribute("lightData",new F(i,3)),a.material.defines.EDGE_FINISH&&n.setAttribute("margins",new oe(new Uint16Array(l.count*4),4,!0));const f=new L(n,a.material);f.name="Retour · Le plateau",f.renderOrder=a.renderOrder;const r=_(`
    precision highp float;
    uniform mat4 projectionMatrix,viewMatrix;
    in vec3 position,normal,color;
    in vec4 dye;
    out vec3 world,n,tint;
    flat out float finish;
    void main(){
      world=position;n=normal;tint=color;
      finish=floor(dye.w*255.+.5);
      gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
    }`,`
    precision highp float;
    uniform vec3 cameraPosition;
    uniform sampler2D noiseMap;
    in vec3 world,n,tint;
    flat in float finish;
    out vec4 light;
    void main(){
      vec3 p=world-vec3(${G.join(",")});
      vec3 V=normalize(cameraPosition-world);
      vec3 N=normalize(n);
      vec3 grain=texture(noiseMap,vec2(p.z,p.y-p.x)*vec2(.88,2.1)).rgb;
      vec3 P=vec3(.092,.031,clamp(p.z,-.136,.136))-p;
      float power=.0016/(.006+dot(P,P));
      float grazing=max(0.,dot(normalize(P),N));
      vec3 sky=normalize(vec3(.76,.64,clamp(-p.z,-.13,.13)));
      float gleam=pow(max(0.,dot(N,normalize(sky+V))),38.);
      float brass=finish==${e.brass}.?1.:.09;
      float AO=smoothstep(-.046,-.007,p.y);
      vec3 striae=vec3(.48+.91*grain.g);
      vec3 bounce=tint*vec3(.127,.12,.099)*(.27+.73*max(0.,dot(N,sky)));
      vec3 glow=tint*vec3(1.,.61,.297)*power*(.35+.65*grazing);
      vec3 reflection=vec3(.17,.14,.101)*gleam*brass;
      vec3 fill=(bounce+glow+reflection)*(.15+.85*AO)*striae;
      if(finish==${e.light}.)fill=vec3(.62,.346,.137);
      if(finish==${e.paper}.)fill=vec3(.18,.139,.081);
      if(p.y>.26)fill=tint*vec3(.107,.118,.123)*(.38+.81*grain.g);
      light=vec4(fill,0.);
    }`,{noiseMap:a.material.uniforms?.noiseMap},{transparent:!0,side:ie,forceSinglePass:!0,depthWrite:!1,blending:re,blendSrc:I,blendDst:I,blendSrcAlpha:te,blendDstAlpha:I}),s=new L(n,r);return s.name=r.name="Retour · Opaline",s.renderOrder=-1,{pan:f,lamp:s}}function pe({pipeline:a,progress:n},t){const l=t.children.find(({material:p})=>p?.name==="metal"&&p.defines?.INDOOR);if(!l)return;const{pan:m,lamp:b}=fe(l),o=new Q;o.name="Depuis le sac",o.flipY=!1,o.colorSpace=K;const i=new AbortController,f=globalThis.matchMedia?.("(prefers-reduced-motion: reduce)"),r={firstView:$(o),noiseMap:l.material.uniforms?.noiseMap,seconds:$(0),developed:$(0),crop:$(new H),paperSlip:$(new H(1,.74,1.52,0))},s=new L(Z(R,ae),_(ce,le,r));s.name=s.material.name="Le contrechamp · 001",Y(m.geometry),Y(s.geometry),t.add(m,b,s),a.set.invalidateMirrors?.();async function c(){const p=await fetch("/investigation/bag.webp",{signal:i.signal});if(!p.ok)return;const d=await createImageBitmap(await p.blob(),{imageOrientation:"flipY"});if(i.signal.aborted||t!==a.set?.scene||!n.story?.window){d.close();return}const{width:h,height:y}=d;o.image=d,o.onUpdate=()=>{d.close(),o.image={width:h,height:y},o.onUpdate=null},o.needsUpdate=!0,r.developed.value=1,a.set.invalidateMirrors?.()}return typeof createImageBitmap=="function"&&c().catch(()=>{}),{update(p,d){const h=a.settings?.guidance,y=!!f?.matches||h==="still"||h==="off";y||(r.seconds.value+=p);const{x:N,y:D,dx:S,dy:C,span:z}=q,P=1-d;r.crop.value.set(z/2+(1-z)*(N+S*P),1-z/2-(1-z)*(D+C*P),z,z*32/27),r.paperSlip.value.set(1,.74*P,1.52,y?1:0)},dispose(){i.abort(),o.onUpdate?.(),o.dispose(),t.remove(m,b,s),b.material.dispose(),m.geometry.dispose(),s.geometry.dispose(),s.material.dispose(),t===a.set?.scene&&a.set.invalidateMirrors?.()}}}function Ne(a){let n,t,l=0;function m(){t?.dispose(),t=n=void 0,l=0}function b(o=0){const i=a.progress?.story?.window===!0?a.pipeline.set?.scene:void 0;i!==n&&(t?.dispose(),t=void 0,n=i,i||(l=0)),n&&(t??=pe(a,n),t?.update(o,l))}return{update:b,dispose:m,setTravel(o){l=Math.min(1,Math.max(0,o))}}}export{Ne as create};
