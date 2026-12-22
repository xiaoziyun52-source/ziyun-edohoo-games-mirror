const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./audio-takes-BZoFx2lI.js","./acoustics-CyDpeWb4.js","./site-shared-DwFQKxTe.js","./engine-DFsdP8Y5.js","./geometry-CZJYVQ7R.js","./pool-ZTXhR53_.js","./textiles-C-hr_vtY.js","./teaching-Cpmkl0eW.js"])))=>i.map(i=>d[i]);
import{ak as jo,J as Va,K as ut,al as Ia,am as So,U as R,g as ge,an as Fo,ao as Ro,P as Na,O as Jt,M as yt,i as Ke,ap as fa,t as ve,aq as Jn,f as jt,ar as Ea,as as Co,at as Do,au as Bo,av as Vo,aw as Io,ax as No,ay as Eo,k as ha,az as Go,aA as _o,aB as Uo,aC as Oo,X as Wo,W as da,aD as $o,z as Yo,aE as Xo,aF as Ko,S as Ho}from"./index-D0yAR6NI.js";import{X as Re,aF as Zo,aI as Jo,d as vt,cl as Qo,cm as es,cn as ts,co as dn,cp as ns,cq as as,cr as os,$ as ss,ad as rs}from"./acoustics-CyDpeWb4.js";import{p as Ae,d as yn,_ as is,ah as ls,ai as cs}from"./pool-ZTXhR53_.js";import{w as wn,z as $e,C as Ye,B as un,e as Le,d as Ot,k as Qn,V as J,l as Ga,j as ea,S as ta,o as xe,g as ze,t as st,E as ps,s as pt,p as vn,P as _a,u as na,aF as fs,aw as et,a4 as tt,a5 as wt,ax as zt,ay as kt,a7 as ft,aB as He,I as Xe,ar as aa,b as mt,r as gt,a as xt,aH as hs,Z as ds,c as Ua,a8 as In,L as us,G as vs,aM as ms,aL as Oa,aK as gs,_ as xs,av as bs,Y as ys,ab as ws,aA as zs,aC as Wa,Q as ks,M as Ms,m as Nn,aW as Ts,F as qs}from"./geometry-CZJYVQ7R.js";import"./engine-DFsdP8Y5.js";import{a as As}from"./arcade-palette-BYDOzj5a.js";import{s as Ls}from"./television-Bp_00w9P.js";import{prepareKernels as Ps,assemblyBudget as ua,waitForPipeline as js,uploadStreams as Ss,prepareCaptures as Fs}from"./prepare-DBmdfIbL.js";import{R as Rs,k as Cs}from"./span-transfer-BzAndOBH.js";import{v as Ds}from"./water-work-B-CctCXH.js";import"./site-shared-DwFQKxTe.js";import"./cloth-streams-fkESUnsf.js";import"./iris-DgaEgb03.js";import"./teaching-Cpmkl0eW.js";import"./load-B2_HSQfE.js";import"./batch-FMbbXnBS.js";import"./lobby-kit-B05dLGNK.js";import"./textiles-C-hr_vtY.js";Ae(3,1,(e,t)=>[e<.5?-.5:.5,t,e===0||e===1?-.5:.5]);Ae(1,1,(e,t)=>[e-.5,0,.5-t]);Ae(6,1,(e,t)=>{const a=e*Math.PI*2,n=t?.58:1;return[Math.cos(a)*n,Math.sin(a)*n,t,e*.045,t*.006]});Ae(3,1,(e,t)=>{const a=Math.round(e*3);return[a<2?-.5:.5,t,a===0||a===3?-.5:.5]});Ae(1,1,(e,t)=>[e-.5,1,.5-t]);const zn={};function oa(e,t,a){for(const[n,[p,s,f,o]]of Object.entries(a))zn[n]=[e+p,t+s,f,o]}oa(1024,0,{tillBrand:[0,304,512,104],tillScreen:[512,304,512,104],tillMember:[0,408,320,202],tillSerial:[320,408,384,202],tillSticker:[704,408,320,202],tillNote:[0,610,214,222],tillLock:[214,610,214,222],tillScale:[428,610,298,111],tillPrinter:[726,610,298,111],tillScanner:[428,721,277,111],tillDrawer:[705,721,319,111]});for(let e=0;e<52;e++)zn["tillKey"+e]=[1024+e%13*78,Math.floor(e/13)*76,78,76];oa(0,832,{phoneCard:[0,0,302,192],phoneBack:[302,0,302,192],phoneBrand:[604,0,420,100],phoneLCD:[604,100,420,92],phoneLCD2:[604,192,420,92],phoneInstructions:[0,192,360,240],phoneSticker:[360,192,244,240],phoneNote:[604,284,210,212],phoneList:[814,284,210,212],phoneIcon:[0,432,304,208],phoneSerial:[304,432,300,208]});for(let e=0;e<12;e++)zn["phoneKey"+e]=[604+e%6*70,1328+Math.floor(e/6)*72,70,72];oa(1024,832,{audioAmp:[0,0,728,122],audioTape:[0,122,728,122],audioFM:[0,244,728,122],audioVU:[728,0,296,174],audioSpeed:[728,174,296,146],audioPrice0:[0,366,210,140],audioPrice1:[210,366,210,140],audioPrice2:[420,366,210,140],audioBadge:[630,366,246,84],audioVinyl:[876,320,148,148],audioWarranty:[0,506,224,134],audioDemo:[224,506,406,134],audioSerial:[630,468,394,172]});const[Pc,jc]=zn.audioPrice0,{sin:pn,cos:En,PI:Bt}=Math,$a=(e,t,a,n)=>({fx:113,rect:[(e+4)/2048,(t+4)/2048,(a-8)/2048,(n-8)/2048]}),Bs=e=>$a(e%4*256,256*(e>>2),256,256),Vs=e=>$a(e*128,1024,128,256),Is=`
mat2 shopRotation(float a){
  return mat2(cos(a),sin(a),-sin(a),cos(a));
}
float paneRandom(vec2 p){
  vec3 h=fract(p.xyx*vec3(12.717,9.461,14.367));
  h+=dot(h,h.zyx+23.19);
  return fract((h.x+h.y)*h.z);
}
void shopsPose(int kind,inout vec3 p,inout vec3 n,float t,float weather,float age){
  if(kind==70||kind==71||kind==77){
    // One corner of the rolling gate hangs up. Lower laths kink, the
    // wound spring retracts the released end with a diminishing recoil.
    bool east=p.x>15.9&&p.z> -40.,north=p.z< -40.;
    vec2 outward=east?vec2(-1.,0.):vec2(0.,north?1.:-1.);
    // Shop 8 opens on the east, 10 on the north and 34 faces south.
    float z=east?p.z+10.85:north?p.x-14.03:3.66-p.x;
    float u=clamp(z/(east?6.273:north?3.573:6.393)+.5,0.,1.);
    if(north)u=1.-u;
    float arrival=age-(east?1.93:north?10.46:4.77);
    if(kind==77){
      float j=mat.w-213.;
      float seed=paneRandom(vec2(j,east?.41:north?.71:.94));
      float dt=arrival-.077-.23*(.5-(north?-j:j)/7.);
      if(dt<=0.)return;
      float lift=.57+1.01*seed;
      float impactTime=(lift+sqrt(lift*lift+19.62*.74))/9.81;
      float flight=min(dt,impactTime),slide=max(0.,dt-impactTime);
      float progress=flight/impactTime;
      float skip=sin(min(3.141593,slide*13.3));
      float travel=flight+(east?.19:north?.082:.141)*(1.-exp(-5.4*slide));
      vec2 along=vec2(outward.y,-outward.x);
      float dx=z-j*((east?6.273:north?3.573:6.393)-.19)/7.;
      float depth=east?16.5-p.x:north?p.z+46.:15.-p.z;
      // Roll onto the outside of the trim. A short skip and drag leave
      // the heavier sections beneath the water and the leading lip proud.
      mat2 tilt=shopRotation(1.5707963*progress+(seed-.42)*6.9*sin(progress*3.141593)+.24*skip);
      mat2 turn=shopRotation((seed-.5)*4.16*travel);
      vec2 d=tilt*vec2(depth-.248,p.y-.782);
      p.xz-=along*dx+outward*(depth-.248);
      p.xz+=turn*(along*dx+outward*d.x)+outward*travel*(1.22+seed*1.57);
      p.y=.782+d.y+lift*flight-4.905*flight*flight+.081*skip;
      vec2 v=tilt*vec2(dot(n.xz,outward),n.y);
      n.xz=turn*(along*dot(n.xz,along)+outward*v.x);
      n.y=v.y;
      return;
    }
    float dt=max(0.,arrival-.23*(1.-u));
    float low=1.-clamp(p.y/2.974,0.,1.);
    float peel=smoothstep(east?.031:north?.239:.124,east?.724:north?.91:.84,u);
    float stress=.021*weather*sin(21.2*t+.94*z)*sin(.98*p.y)*sin(3.141593*u);
    float recoil=.11*sin(dt*13.)*exp(-dt*1.39)+.013*sin(4.7*t);
    float fold=sin(8.85*p.y+.28*z);
    vec2 along=vec2(outward.y,-outward.x);
    if(kind==70){
      // The bottom section lands as a twisted sheet. Keep the foot
      // of the door on the floor while its torn lip folds outwards.
      float strain=peel*smoothstep(.06,east?.67:.51,dt);
      float kink=.144*sin(14.*u+.49*z)+.084*fold;
      float bend=strain*((east?1.308:north?.964:1.147)+kink+recoil);
      mat2 hinge=shopRotation(-bend);
      float face=east?16.5-p.x:north?p.z+46.:15.-p.z;
      vec2 d=hinge*vec2(face-.21,p.y-.048);
      p.xz+=outward*(stress+.21-face+d.x+.183*strain);
      p.y=max(.003,.048+d.y);
      vec2 axis=hinge*vec2(dot(n.xz,outward),n.y);
      n.xz=along*dot(n.xz,along)+outward*axis.x;
      n.y=axis.y;
    }else{
      // The upper pack bunches against its hood. A jammed guide holds
      // one end down as the slats buckle diagonally out of the channel.
      float strain=peel*smoothstep(.037,east?.59:.48,dt);
      float crease=sin(p.y*9.31+u*6.47+.48*fold);
      p.xz+=outward*(stress+strain*low*(.401+.156*crease+recoil*1.83));
      p.y+=strain*low*((east?1.92:north?.62:.89)+recoil+.082*fold);
      n.y-=strain*low*1.27*cos(p.y*9.31+u*6.47)*dot(n.xz,outward);
      n.xz-=along*strain*low*(1.-u)*.49*n.y*(north?-1.:1.);
    }
    n=normalize(n);
  }else if(kind==72||kind==76){
    // A failed electrical lead whips back to its wall clip. The other
    // corner holds the fascia, until the last fixing fails on the north.
    bool east=p.x>15.8&&p.z<0.,west=p.x< -20.,north=p.z< -40.;
    vec2 outward=east?vec2(-1.,0.):west?vec2(1.,0.):vec2(0.,north?1.:-1.);
    vec2 along=vec2(outward.y,-outward.x);
    vec2 centre=east?vec2(16.5,-4.):west?vec2(-24.5,1.6):
      north?vec2(-11.08,-46.):vec2(11.55,15.);
    float dt=age-(east?4.31:west?10.44:north?18.385:4.81);
    if(dt<=0.)return;
    if(kind==76){
      float pin=clamp((4.261-p.y)/.312,0.,1.);
      float curl=(1.-exp(-dt*22.))*exp(-dt*2.4);
      float whip=curl*sin(17.8*dt-1.56*pin);
      p.xz+=pin*(along*(.19*whip+.019*sin(t*3.77))+
        outward*(.28*curl+.079*sin(4.9*t)*smoothstep(0.,.29,dt)));
      p.y+=pin*(.113*curl+.064*abs(whip));
      return;
    }
    float lengthToPin=north?2.36:2.685;
    float unseat=smoothstep(0.,.19,dt);
    float stopTime=east?.71:west?.51:north?.61:.46;
    float travel=min(1.,max(0.,dt-.092)/(stopTime-.092));
    float catchTime=max(0.,dt-stopTime);
    float rattle=exp(-4.65*catchTime)*sin(13.37*catchTime);
    float swing=east?.354:west?.236:north?.296:.186;
    float angle=-swing*travel*travel-.073*rattle-.006*travel*sin(3.18*t);
    float pull=unseat*((north?.039:.098)+.049*exp(-2.7*dt)*sin(7.*dt));
    float lip=unseat*(.216+.09*sin(9.4*dt)*exp(-2.3*dt)+.014*sin(3.64*t));
    float release=north?max(0.,dt-1.19):0.;
    float flight=min(1.,release/.678);
    float bounce=max(0.,release-.678);
    float rebound=sin(min(3.141593,bounce*14.26));
    // Fold the case down against the foot of the plinth. Impact near
    // the right end twists it level, leaving the bottom rim submerged.
    float yaw=mix(pull,-.004,flight);
    mat2 pitch=shopRotation(mix(angle,-.041,flight*flight)+.032*rebound);
    mat2 sway=shopRotation(yaw);
    mat2 tip=shopRotation(mix(lip,.635,flight)-.097*rebound);
    vec2 d=p.xz-centre-.325*outward;
    vec2 slant=pitch*vec2(dot(d,along),p.y-3.51);
    vec2 swung=sway*vec2(slant.x,dot(d,outward));
    vec2 edge=tip*vec2(swung.y,slant.y);
    vec2 offset=shopRotation(angle)*vec2(lengthToPin,-.47);
    vec2 pivot=shopRotation(pull)*vec2(offset.x,.005);
    vec2 lock=shopRotation(lip)*vec2(pivot.y,offset.y);
    vec2 origin=centre+along*(pivot.x-lengthToPin)+outward*(.32+lock.x+.063*unseat);
    p.xz=mix(origin,centre+outward*.649-along*.16,flight)+along*swung.x+outward*edge.x;
    p.y=mix(3.98+lock.y,.486,flight*flight)+edge.y+.084*rebound;
    vec2 normalSlant=pitch*vec2(dot(n.xz,along),n.y);
    vec2 rotated=sway*vec2(normalSlant.x,dot(n.xz,outward));
    vec2 face=tip*vec2(rotated.y,normalSlant.y);
    n.xz=along*rotated.x+outward*face.x;
    n.y=face.y;
  }else if(kind==73){
    float held=mat.w;
    float elapsed=age-mat.y*.1;
    // All the cells on a torn strip hang from the same bead. Only part
    // of the film lets go on the second tug, several beats after impact.
    float release=held==121.?.73+.038*mod(mat.y,7.):0.;
    mat.w=held==118.||held==120.||elapsed<release?118.:119.;
    if(elapsed<=0.||held==118.)return;
    vec2 outward=n.xz,along=vec2(outward.y,-outward.x);
    float seed=dye.r,spin=paneRandom(dye.rg+finish.y);
    float mass=smoothstep(.04,.57,dye.b);
    float offset=(finish.z-.5)*4.-.8*uv.x;
    vec3 centre=vec3(p.x+along.x*offset,dye.g*3.,p.z+along.y*offset);
    float tilt=0.;
    if(held>=120.){
      float swing=held==121.?min(elapsed,release):elapsed;
      float sway=.194+.098*sin(3.31*swing+mat.y)+.051*sin(5.66*swing);
      tilt=smoothstep(0.,.23,swing)*(sway+.49*exp(-2.58*swing)*sin(8.72*swing));
      vec2 arc=shopRotation(tilt)*vec2(0.,centre.y-2.568);
      centre.xz+=outward*arc.x;
      centre.y=2.568+arc.y;
    }
    float dt=max(0.,elapsed-release-.084*seed-.086*mass);
    float vy=(1.-.7*mass)*(spin*2.17-.69);
    float height=.013+.048*seed*mass;
    float flight=(vy+sqrt(vy*vy+19.62*(centre.y-height)))/9.81;
    float air=min(flight,dt),ground=max(0.,dt-flight),phase=air/flight;
    float water=smoothstep(4.78,7.39,mat.y*.1+release+flight);
    float skip=sin(min(3.141593,ground*16.7))*(1.-.77*water);
    float travel=air+(.182-.11*water)*(1.-exp(-7.3*ground));
    // Heavy plates flip once while chips cartwheel. Every fragment ends
    // horizontal so that it can settle under the advancing sheet of water.
    float pitch=mix(tilt,1.5707963,phase)+(spin-.5)*(9.4-6.93*mass)*sin(phase*3.141593)+.24*skip;
    mat2 yaw=shopRotation((seed-.5)*(22.-13.*mass)*travel);
    mat2 roll=shopRotation(pitch);
    vec2 lift=roll*vec2(0.,p.y-dye.g*3.);
    vec2 normalLift=roll*vec2(1.,0.);
    p.xz=centre.xz+yaw*(outward*lift.x-along*offset);
    n.xz=yaw*outward*normalLift.x;
    n.y=normalLift.y;
    p.xz+=(outward*(1.17+spin*(3.22-1.72*mass))+along*(seed-.48)*2.31)*travel;
    p.y=centre.y+lift.y+vy*air-4.905*air*air+.068*skip;
  }else if(kind==78){
    // Stock from four named displays, using the original models rather
    // than spawning copies. Pivot and delay are constant per rigid item.
    bool ring=p.x<0.,record=p.z< -5.,ball=!ring&&p.z>5.;
    float slot=record?sign(p.z+15.498):ball||ring?0.:round((p.z-1.193)/.113);
    float dt=age-(record?2.012+.097*slot:ring?10.692:ball?10.61:4.946+.093*slot);
    if(dt<=0.)return;
    vec3 centre=record?vec3(16.379,.585,-15.502+.356*slot):
      ring?vec3(-24.727,1.011,12.979):ball?vec3(16.763,1.132,13.006):
      vec3(16.572,.62,1.193+.113*slot);
    float lift=record?2.18:ring?1.48:ball?.99:1.36+.44*slot;
    float rest=record?.019:ring?.115:ball?.212:.052;
    float flight=(lift+sqrt(lift*lift+19.62*(centre.y-rest)))/9.81;
    float air=min(flight,dt),after=max(0.,dt-flight),phase=air/flight;
    // LP sleeves lift out of the flip bin before clearing its front lip.
    float toss=record?max(0.,air-.079)/(flight-.079):phase;
    float drag=flight*toss+.32*(1.-exp(-3.125*after));
    float floatTime=1.-exp(-.48*after);
    float speed=record?1.99-.39*slot:ring?2.71:ball?3.65:2.83+.49*slot;
    vec2 at=centre.xz+vec2(ring?1.:-1.,0.)*drag*speed;
    at.y+=drag*(record?.573*slot:ring?-.882:ball?-.606:-.727+.946*slot);
    float hit=sin(min(3.141593,after*11.46));
    float y=centre.y+lift*air-4.905*air*air+.061*hit;
    if((ball||ring)&&after>0.){
      at+=floatTime*vec2((ring?.57:-.61)+.12*sin(t*1.549),-.92+.146*sin(t*.773));
      vec4 flow=textureLod(waveMap,(at+vec2(24.5,46.))/vec2(41.,66.),0.);
      at+=floatTime*.063*clamp(flow.yz,-1.2,1.2);
      y+=smoothstep(0.,.29,after)*max(0.,poolLevel+flow.x+(ball?.122:.021)-rest);
    }
    // Film canisters roll on their rims. Records land label-side up.
    float angle=record?-1.507*toss+.37*hit:ring?.94*sin(phase*3.141593)+.17*hit:
      ball?3.21*drag+.24*after:4.71239*phase+.114*hit;
    mat2 roll=shopRotation(angle);
    mat2 yaw=shopRotation((slot-.34)*2.8*drag+(ring?.162*after:0.));
    vec3 d=p-centre;
    d.xy=roll*d.xy;n.xy=roll*n.xy;
    p.xz=at+yaw*d.xz;p.y=y+d.y;
    n.xz=yaw*n.xz;
  }else if(kind==74){
    // The two jack arms pivot at their wall cleats. Only the upper
    // ends of those rods follow the free valance.
    if(p.y<2.25)return;
    float dt=max(0.,age-3.67);
    float pull=smoothstep(0.,.72,dt);
    float wind=weather*(.039*sin(5.*t+p.z)+.02*cos(7.8*t));
    mat2 swing=shopRotation(.76*pull+wind+pull*.23*sin(9.*dt)*exp(-1.7*dt));
    vec2 edge=vec2(16.282,3.101);
    p.xy=edge+swing*(p.xy-edge);n.xy=swing*n.xy;
  }else if(kind==75){
    // The unpowered point-of-sale carousel coasts around its vertical pin.
    const vec2 pin=vec2(15.51,-1.14);
    mat2 spin=shopRotation(.061*sin(t)+weather*(.5*sin(t*2.)+.22*cos(3.8*t)));
    p.xz=pin+spin*(p.xz-pin);n.xz=spin*n.xz;
  }
}
`,{sin:Ns,cos:Es}=Math;new wn(1,6);const Gs=[-38,-30,-22,-14,-7,.5,7],_s=[-13,-5,1,6],mn=[];for(const e of Va){for(const t of Gs)mn.push([-4+15*e,t,-e*ut]);for(const t of _s)mn.push([t,-15.5+25*e,e>0?2*ut:0])}const Vt=[0,5].flatMap(e=>mn.map(([t,a,n])=>[t+.65*Ns(n),e+3.15,a+.65*Es(n)]));function Us(){return jo(Vt.slice(0,mn.length).map(([e,,t])=>[e,t,Math.sqrt(66)]),-44,-56,5)}const Gn=Vt.flatMap(([e,t,a],n)=>e>10&&t<4&&(a===-7||a===-22)||n===7||n===5||n===18||n===36||n===23?[n]:[]),va=[16.391,2.333,-15.49825],gn=[16.638,7.269,-11.9485],Os=`
// Use the existing contactor envelope, including its subdued mode.
// The inverter keeps the tube hot while the rest of the bay drops out.
float neonVoltage(vec3 p){
  bool video=p.y>5.;
  vec3 centre=video?vec3(${gn}):vec3(${va});
  return mix(video?.46:.55,1.,branchPower(centre));
}
vec3 neonSpill(){
  if(point.x<10.25||point.x>19.54||point.z< -20.4||point.z> -6.16)return vec3(0.);
  bool video=point.y>4.67;
  vec3 source=video?vec3(${gn}):vec3(${va});
  vec3 p=point-source;
  float h=point.y-(video?5.:0.);
  // Clip the light to the deep window returns on the inside. Outside
  // the glass the lobes can spread out over the wet arcade.
  float glass=video?16.53:16.288;
  float reach=max(.0,glass-point.x);
  float width=(video?2.282:1.085)+1.32*reach;
  float through=(1.-smoothstep(width-.065,width+.19,abs(p.z)));
  through*=smoothstep(-.052,.0,h)*(1.-smoothstep(2.88,3.222,h));
  through*=1.-smoothstep(10.,(video?32.:22.),dot(p,p));
  if(through<.001)return vec3(0.);
  float current=neonVoltage(source)*through;
  vec3 bar=vec3(0.,0.,1.);
  vec3 light=vec3(0.);
  vec3 warm=vec3(1.,.085,.02),cool=vec3(.098,1.,.562);
  if(video){
    // Reflected orange chevrons bracket the pale green letters.
    // Let only the broad return reach below the varnished shelf.
    float inside=smoothstep(16.53,16.68,point.x);
    current*=1.-.71*inside*(1.-smoothstep(1.117,1.218,h));
    light+=displayTube(source,bar,.318,.685*cool);
    light+=displayTube(source+.73*bar,bar,.18,.453*warm);
    light+=displayTube(source-.73*bar,bar,.18,.453*warm);
  }else{
    warm=vec3(1.,.047,.176);
    cool=vec3(1.,.48,.081);
    // The record itself blocks the central note from behind, leaving
    // the rose bars and the honey-coloured bounce off the brass rim.
    float back=smoothstep(.028,.132,p.x);
    float shield=back*(1.-smoothstep(.17,.25+.52*max(.0,p.x),length(p.yz)));
    light+=displayTube(source,bar,.448,.86*warm);
    light+=bulb(source,vec3(.68,.35,.087)*(1.-.8*shield),.088);
    float ring=length(p.yz)-.221;
    light+=albedo*warm*(.0051/(.003+ring*ring+p.x*p.x));
  }
  // Short return from the coloured merchandise and interior walls.
  float bounce=1./(.76+dot(p,p));
  light+=albedo*(.182*warm+.232*cool)*bounce;
#ifndef RETURN
  // The planar pass contains the sharp primary image. This much
  // broader lobe is the secondary image in the shop glass, seen in
  // stereo faceplates, polished stone, metal trim and the threshold.
  // Once the pane goes, only the wet film scatters a residual halo.
  float intact=video?1.:1.-smoothstep(1.8,2.35,breachAge);
  float film=.56*storm*(1.-smoothstep(.0,.062,abs(h)))*smoothstep(.81,.982,N.y);
  float halo=mix(film,1.,intact);
  if(halo>.0&&rough<.56){
    vec3 ray=reflect(-V,N);
    vec3 ghost=-p;
    ghost.x+=intact*(point.x>glass?2.*(glass-source.x):.014);
    float t=dot(ray,ghost);
    if(t>.0){
      vec3 miss=ghost-ray*t;
      float blur=.084+t*(.032+.47*rough*rough);
      float radius=dot(miss,miss);
      vec3 trail;
      if(video){
        vec3 lobe=.73*(bar-ray*ray.z);
        float side=min(dot(miss+lobe,miss+lobe),dot(miss-lobe,miss-lobe));
        trail=cool*exp(-radius/(blur*blur+.033))+warm*exp(-side/(blur*blur+.013));
      }else{
        trail=cool*exp(-radius/(blur*blur+.013))
             +warm*exp(-square(sqrt(radius)-.203)/(blur*blur+.004));
      }
      float strength=halo*(1.-smoothstep(.24,.56,rough))*smoothstep(.0,.34,t);
      light+=schlick(f0,nv)*trail*(strength*.109/(.059+blur*blur));
    }
  }
#endif
  return light*current;
}
`,{abs:_t,max:lt,min:Ya,hypot:Xa}=Math,we=(e,t,a)=>$e.smoothstep(a,e,t),Ws=new Set(Gn),_n=[],Ka=[];for(const e of[-1,1]){for(let t=0;t<12;t++)t%3!==1&&_n.push([-4+17.54*e,-15.5+e*(t-5.5)*3.55,t%6===2]);for(let t=0;t<6;t++)t%3!==1&&_n.push([-4-e*(t-2.5)*(22.6/6),-15.5+27.54*e,t%6===2]);for(const t of[-1,1])for(const[a,n]of[[.368125,.929776],[.707107,.707107],[.929776,.368125]])Ka.push([-4+e*(11.3+6.24*a),-15.5+t*(21.3+6.24*n)])}const $s=[[-9.675,2.379,15.429,.14],[-6.325,2.379,15.429,.14],[-8.055,3.536,17.23,.51],[-5.917,2.45,17.581,.26],[-10.32,2.34,17.17,.68],[-8,3.535,21.15,.6,.366],[-8,2.36,23.677,.21],[-5.16,2.39,23.82,.12],[-4.927,2.388,19.85,.14]],Ys=[16.391,2.333,-15.49825],Xs=[-22,-18,-14,-7,-4],Ks=[-1,1];function Gt(e,t,a){const n=we(-18,-13,a);return t<-4?e.x*(1-n)+e.y*n:e.z*(1-n)+e.w*n}function Ha(e,t,a,n,p){return e.w?lt(0,p+e.w*(1-we(.11,1.4,(e.x-t)**2+(e.y-a)**2+(e.z-n)**2))):p}function rt(e,t,a,n,p,s){const f=(t.x-a)**2+(t.y+.8-n)**2+(t.z-p)**2;if(f>=66||s<=0)return;const o=s*(1-we(30,66,f))/(1.5+f)**2;e.x+=a*o,e.y+=n*o,e.z+=p*o,e.w+=o}function Hs(e){const t=e.lamps.value;for(let a=0;a<t.length;a++){const[n,p,s]=t[a],f=p<4.67?e.lineA.value:e.lineB.value,o=Ws.has(a)?1:Gt(f,n,s);t[a][3]=Ha(e.fault.value,n,p,s,o)}}function ma(e,t,a,n,p){if(!p)return;const s=a.lamps.value,f=n?a.lineB.value:a.lineA.value,o=a.fault.value,i=s.length/2,h=n?i:0;for(let m=h;m<h+i;m++){const[x,z,v,g]=s[m],d=t.x-x,y=t.z-v,w=_t(x+4)>14?Math.sign(x+4)*d:Math.sign(v+15.5)*y,b=w>.22?we(.22,.62,w)*we(.61,.89,w/Xa(d,y)):0;rt(e,t,x,z,v,1.12*p*g*(1-b))}for(const[m,x,z]of _n)rt(e,t,m,n+4.374,x,p*(z?1:.68*Gt(f,m,x)));for(const[m,x]of Ka)rt(e,t,m,n+4.34,x,p*.41*Gt(f,m,x));n||rt(e,t,9.25,3,-40.54,2.26*p*Ha(o,9.25,3,-40.54,1));const[r,c,u]=n?gn:Ys,l=n?.46:.55;rt(e,t,r,c,u,.53*p*(l+(1-l)*Gt(f,r,u)))}function Zs(e,t,a,n,p){for(const o of Ks)for(const i of Xs){const h=o*7.42,r=i===-14||i===-7?1:Gt(a,h,i);rt(e,t,h,-1.15,i,.77*r*(1-n)*p)}const s=t.z+10.5,f=(1-we(2.5,3.8,_t(s)))*(1-we(7.72,9.92,t.x));if(rt(e,t,7.424,-.937,-10.5+Ya(1.68,lt(-1.68,s)),f*p),!!n)for(let o=-1;o<=1;o++)for(let i=-1;i<=1;i++){const h=14.5+4.7*o,r=-10.5+3.9*i,c=Gt(a,h,r);let u=c*(o===0?.88:o===i?.76:.97);!o&&!i&&(u=.81+.19*c),o===1&&i===1&&(u=.49*(.93+.07*c)),o===-1&&!i&&(u=.35+.65*c),o===1&&i===-1&&(u=.23+.77*c);const l=(h-t.x)**2+(r-t.z)**2;rt(e,t,h-(o===1&&i===1?.068:0),-.557,r,n*p*u*(o===0?3.17:2.21)*(1-we(2.85,14.96,l)))}}function ga(e,t,a,n){const p=lt(0,n-a)/lt(.01,t.y),s=lt(0,_t(e.x+4+p*t.x)-11.3),f=lt(0,_t(e.z+15.5+p*t.z)-21.3);return 1-we(2.65,3.75,Xa(s,f))}function Js(e,t,a,n){n.set(0,0,0,0);const{x:p,y:s,z:f}=e,o=1-we(-1.32,-.11,s-(a.poolLevel??0)),i=1-we(2.08,2.38,_t(f+10.5)),h=o?we(6.85,7.96,p)*lt(we(7.48,7.96,p),i):0;if(o&&Zs(n,e,t.lineA.value,h,o*o),o<1){const v=we(2.35,4.57,s),g=(1-v)*we(13.35,16.4,f);if(ma(n,e,t,0,(1-v)*(1-g)*(1-o)),ma(n,e,t,5,v),g)for(const[d,y,w,b,k=0]of $s)rt(n,e,d,y,w,(b-k*a.storm)*g)}const r=n.w;if(r<=1e-10)return n.set(0,0,0,0);n.multiplyScalar(1/r);const c=t.sun.value,u=lt(0,s+.8);let l=ga(e,c,u,9.4);u<4.48&&(l*=ga(e,c,u,4.48)*(1-we(13.72,15.67,f))),o&&(l=lt(o,l)*(1-h));const m=(1-a.storm)**2,x=a.subdued?0:1.54*a.flash,z=Ya(1,1.06*r/(r+83e-6));if(n.w=z*(1-l*we(.006,.29,m+x)),f>Re.z-1.85){const v=n.x,g=n.y,d=n.z,y=n.w,w=we(Re.z-1.85,Re.z,f)*(1-we(.8,1.9,_t(p-Re.x)));Ia(e,n,!0),n.x=v+(n.x-v)*w,n.y=g+(n.y-g)*w,n.z=d+(n.z-d)*w,n.w=y+(n.w-y)*w}return n}function Za(e,t){const a=e===5||e===6,n=new un(1,1,1,t?3:1,t?3:a?2:1,1),{uv:p,position:s,normal:f}=n.attributes,o=Bs(e).rect,i=Vs(e).rect;for(let c=0;c<s.count;c++){const u=f.getZ(c),l=Math.abs(f.getY(c))>.9,[m,x,z,v]=u>.5||l?o:i;p.setXY(c,m+z*p.getX(c),1-x-v*(l?.025+.04*p.getY(c):1-p.getY(c)));const g=s.getX(c),d=s.getY(c)+.5,y=s.getZ(c),w=d**4;if(a){const b=1+d*(1-d)*.19-w*(e===6?.942:.12),k=t?.041*pn(16*g+4*d)*pn(d*Bt):0;s.setXYZ(c,g*(1-.047*d*(1-d)),d-.5-.028*g*w,y*b+.057*g*w+k)}else if(t){const b=(g+.5)**2*d**3,k=Math.max(0,1-Math.abs(d+.38*g-.844)*5);s.setXYZ(c,g-.076*b,d-.5-.077*b,y*(1-.31*b-.14*k*pn(Bt*d)))}}const h=[];for(let c=0;c<n.index.count;c+=3){const u=f.getY(n.index.array[c]);u<-.5||u>.5&&(e<4||t&&!a)||h.push(...n.index.array.subarray(c,c+3))}const r=[...new Set(h)];for(const[c,u]of Object.entries(n.attributes)){const l=u.itemSize,m=new Float32Array(r.length*l);for(let x=0;x<r.length;x++)m.set(u.array.subarray(l*r[x],l*(r[x]+1)),l*x);n.setAttribute(c,new Le(m,l))}return n.clearGroups(),n.setIndex(h.map(c=>r.indexOf(c))),(a||t)&&n.computeVertexNormals(),n}Array.from({length:8},(e,t)=>Za(t,!1));Array.from({length:8},(e,t)=>t>=4&&Za(t,!0));function Qs(){const e=new Ot,t=[],a=[];for(const n of Va){const p=n*.5,s=[p,-.5,p],f=[p,.5,.0335*n],o=[-p,-.5,p],i=[-p,.5,.0335*n],h=[p,-.5,-p],r=[p,.5,-.0335*n],c=[p*.706,-.119,0];for(const u of[o,s,f,o,f,i,s,h,c,h,r,c,r,f,c,f,s,c])t.push(...u),a.push(u[0]+u[2],u[1]+.5)}return e.setAttribute("position",new Le(t,3)),e.setAttribute("uv",new Le(a,2)),e.computeVertexNormals(),e}Qs();new Ye(1,1,1,8,1,!0);new wn(1,8).rotateX(-ut);const At=(e,t)=>new Ga(e.map(([a,n])=>({x:a,y:n})),t);function kn(e,t=!1){return{front:new Ye(1,1,1,e/2,1,!0,-ut,Bt),back:new Ye(1,1,1,e/2,1,!0,ut,Bt),band:new Ye(1,1,1,e,1,!0),disc:new wn(1,e).rotateX(-ut),foot:At(t?[[.89,0],[.975,.15],[1,.52],[1,1]]:[[.89,0],[1,1]],e),rim:At([[1,0],[.92,.62],[.96,.79],[.958,.955],[.91,1],[.812,.971],[.79,.73]],e),plain:At([[1,0],[.926,1]],e),shoulder:At(t?[[1,0],[.991,.15],[.947,.29],[.832,.46],[.806,.53],[.823,.68]]:[[1,0],[.94,.24],[.806,.53],[.823,.68]],e),neck:At([[1,0],[.96,.25],[.443,.68],[.416,.9]],e),lid:At(t?[[.809,.664],[.877,.659],[.892,.695],[.871,.735],[.87,.947],[.838,.996],[.798,1],[.773,.963]]:[[.88,.665],[.87,.966],[.79,1]],e),stopper:At([[.442,.89],[.442,1]],e)}}kn(12);kn(yn(.047,1.65));const er=kn(yn(.047,.72),!0);kn(yn(.047,.72,!0));const Un=new Ye(1,1,1,er.front.parameters.radialSegments,4,!0,-ut,Bt);for(let e=0;e<Un.attributes.position.count;e++){const{position:t,uv:a}=Un.attributes,n=a.getX(e),p=a.getY(e),s=p*p*Math.max(0,.74-n),f=(n-.5)*Bt+s*.443,o=1+.207*s;t.setXYZ(e,pn(f)*o,t.getY(e)-s*.226,En(f)*o)}Un.computeVertexNormals();function Ja(e,t){const a=yn(.037,.45,t),n=a/2,p=new Qn(1,a,n),{position:s,normal:f}=p.attributes;for(let r=0;r<s.count;r++){const c=s.getX(r),u=s.getY(r),l=s.getZ(r),m=Math.max(0,u)**11,x=e===3?1-.16*u-.12*Math.exp(-22*c*c)*Math.max(0,l):e===2?1+.013*En(7*Math.atan2(l,c)):1+.086*u+.033*En(5*Math.atan2(l,c));s.setXYZ(r,x*c,u*.97-(e===2?.08:.199)*m,x*l)}const o=new J,i=new J,h=new J;for(let r=1;r<n;r++)for(let c=0;c<=a;c++){const u=r*(a+1)+c;o.fromBufferAttribute(s,c===a?u-a+1:u+1).sub(h.fromBufferAttribute(s,c===0?u+a-1:u-1)),i.fromBufferAttribute(s,u+a+1).sub(h.fromBufferAttribute(s,u-a-1)),i.cross(o).normalize(),f.setXYZ(u,i.x,i.y,i.z)}return p}const Qa=[[9544761,10729545,12104532,9736762,7574074],[10234152,12925739,12145196,10302501,8856097],[15307030,15116840,15245366,14448661,13005074],[16167495,16031831,15305788,15377484,15843421]];Qa.map((e,t)=>Ja(t,!1));Qa.map((e,t)=>Ja(t,!0));function sa(e,t=!1){const a=p=>new Ye(1,p,1,e/2,1,!0,-ut,Bt),n=p=>new Ga(p.map(([s,f])=>({x:s,y:f})),e);return{wrap:a(1),tub:a(.059/.073),lid:new wn(1,e),shoulder:new Ye(.03/.034,1,1,e,1,!0),rim:n([[.034,.113],[.031,.115],[.0304,.117],[.0314,.118],[.031,.119],[.029,.119],[.028,.1174]]),collar:n(t?[[.042,.16],[.018,.197],[.017,.235]]:[[.042,.16],[.038,.177],[.018,.197],[.015,.23],[.017,.235]]),threaded:n(t?[[.018,.234],[.018,.251]]:[[.018,.234],[.019,.237],[.018,.251]]),bucket:n([[.072,0],[.075,.002],[.074,.01],[.069,.012],[.066,.009]]),simple:new Ye(.074,.075,.012,e,1,!0)}}sa(24);sa(12,!0);sa(16,!0);new ea(new ta().moveTo(-.0052,0).lineTo(-.00415,-.0011).lineTo(.00415,-.0011).lineTo(.0052,0).lineTo(.00415,.0011).lineTo(-.00415,.0011).closePath());const eo=[[-.8,1],[.8,1],[.946,.946],[1,.8],[1,-.8],[.946,-.946],[.8,-1],[-.8,-1],[-.946,-.946],[-1,-.8],[-1,.8],[-.946,.946]];Ae(12,3,(e,t)=>{const[a,n]=eo[Math.round(e*12)%12],[p,s]=[[1,0],[.93,.66],[.859,.92],[.78,1]][Math.round(t*3)];return[a*p,s,n*p]});const to=new ta;for(const[e,[t,a]]of eo.entries())to[e?"lineTo":"moveTo"](t,-a);const tr=new ea(to.closePath()),on=tr.attributes.uv;for(let e=0;e<on.count;e++)on.setXY(e,.5+.5*on.getX(e),.5+.5*on.getY(e));new ea(new ta().moveTo(-.036,0).lineTo(.036,0).lineTo(0,.028).closePath());const{sin:Qt,cos:nr,hypot:ar,max:or,min:sr,ceil:rr}=Math,no=11.85,Ee=32,On=no/(Ee-1);function ir(e){return[-.74+.291*Qt(e*13+.1)+.49*e,.101+.15*Qt(e*Math.PI)+e*e*.97+.048*Qt(e*11),4.94-no*e]}function lr(){const e=Array.from({length:Ee},(f,o)=>{const[i,h,r]=ir(o/(Ee-1)),c=14.5+r;return{x:c,y:h-3.6,z:-10.5-i,bob:$e.smoothstep(c,7.5,8.8)*(1-$e.smoothstep(c,16.7,17.6))}}),t=new Float32Array(4*Ee),a=new Float32Array(2*Ee),n=2.91**2/On**2;let p=-1/0;function s({time:f,breachAge:o,swimming:i,pose:h},r){const c=f-p;if(p=f,c===0)return;const u=c<0||c>.32||!h;u&&(a.fill(0),t.fill(0));for(let z=1;z<Ee;z++){const{x:v,bob:g}=e[z],d=4*z,y=o-1.72-.27*(v-7.5),w=$e.smoothstep(y,0,1.65)*(1-$e.smoothstep(y,1.8,7.6));t[d]=g*(.098*w+.052*Qt(1.73*v-1.1*f)),t[d+1]=g*(.082*Qt(v+.55*f)+w*.097*nr(v*.8-1.7*f))}const l=u?1:rr(c*90),m=u?0:c/l,x=i&&r.y<-1.65&&r.x>6.8&&r.x<20&&Math.abs(r.z+10)<1.72;for(let z=0;z<l;z++){for(let v=1;v<Ee;v++)for(let g=0;g<2;g++){const d=4*v+2+g,y=2*v+g,w=t[d-4]+t[v===Ee-1?d:d+4]-2*t[d];a[y]+=m*(n*w-13*t[d]-4.45*a[y])}for(let v=1;v<Ee;v++){const{x:g,y:d,z:y}=e[v],w=4*v,b=2*v;if(t[w+2]+=a[b]*m,t[w+3]+=a[b+1]*m,x){const T=g-r.x,M=d+t[w]+t[w+2]-r.y,A=y+t[w+1]+t[w+3]-r.z,F=.435;if(T*T+M*M+A*A<F*F){const L=Math.sqrt(F*F-T*T),P=ar(M,A),j=P>1e-4?M/P:0,q=P>1e-4?A/P:1;t[w+2]+=L*j-M,t[w+3]+=L*q-A;const S=sr(0,a[b]*j+a[b+1]*q);a[b]-=S*j,a[b+1]-=S*q}}const k=-3.542-d-t[w];t[w+2]<k&&(t[w+2]=k,a[b]=or(0,a[b]))}}}return{step:s,line:t}}const cr=`
uniform vec4 marketSpools[${Ee}];
void bendLane(inout vec3 p,inout vec3 n){
  float at=clamp((19.44-p.x)*${1/On},.0,${Ee-1}.);
  int i=min(int(at),${Ee-2});
  vec4 l=marketSpools[i],r=marketSpools[i+1];
  vec2 a=l.xy+l.zw,b=r.xy+r.zw;
  p.yz+=mix(a,b,at-float(i));
  n.x+=dot(n.yz,(b-a)*${1/On});
  n=normalize(n);
}`,Tn=[[.193,3.114,1.85,.05],[.954,3.118,-2.05,.047],[-.433,3.108,-1.86,.056],[-.57,2.74,1.373,.057],[.37,3.114,-3.5,.05],[-1.31,1.97,1.68,.048],[-.868,3.114,1.302,.05]],pr=`
${cr}
const vec3 fruitCentre[${Tn.length}]=vec3[](${Tn.map(([e,t,a])=>"vec3("+[14.5+a,t-3.6,-10.5-e].map(n=>n.toFixed(5)).join(",")+")").join(",")});
void grocerPose(int id,inout vec3 p,inout vec3 n,float t){
  // Propagate the additional current from the entrance. The impulsive
  // part arrives before the slower, reversing eddy that follows it.
  float age=breachAge-1.72-.27*(p.x-7.5);
  float wake=smoothstep(0.,1.65,age)*(1.-smoothstep(1.8,7.6,age));
  if(id==100){
    float f=smoothstep(-2.46,-.57,p.y);
    vec3 current=diverPush(p);
    p.xz+=current.xz*f;
    p.y+=min(.0,current.y)*f;
    p.z+=f*(.17*sin(1.48*t+p.y*5.)+.10*cos(1.8*t+p.y*3.));
    p.x+=f*(.11*wake+.19*sin(1.6*t-p.y*4.));
  }else if(id==101){
    bendLane(p,n);
  }else if(id==102){
    // The incoming bore pulls the fruit off the tiles, then the peel's
    // buoyancy wins over the return flow. Keep stalks and leaves attached.
    float k=dye.a*${Tn.length}.;
    vec3 c=fruitCentre[int(k)];
    float hit=breachAge-1.72-.27*(c.x-7.5);
    float pull=smoothstep(.0,1.2,hit)*(1.-smoothstep(1.3,6.2,hit));
    float phase=6.2832*fract(k);
    float room=c.y<-.56?1.:pull;
    float roll=phase+.39*sin(.61*t+phase)+(c.y<-.56?.58*t:.0)+2.37*pull;
    mat2 spin=mat2(cos(roll),sin(roll),-sin(roll),cos(roll));
    p-=c;
    p.xy=spin*p.xy;
    n.xy=spin*n.xy;
    p+=c;
    vec3 current=diverPush(c);
    p+=.64*vec3(current.x,min(current.y,room*.06),current.z);
    p.y-=(.39+.43*fract(k))*pull;
    p.y+=room*(.086*sin(.87*t+phase)-.047);
    p.z+=(.032+.149*room)*cos(.63*t+phase);
    p.x+=(.047+.102*room)*cos(.61*t+phase*2.1)+.42*pull;
  }else if(id==105){
    float f=dye.a*dye.a;
    p+=.51*f*diverPush(p);
    float phase=p.y*6.-1.47*t+p.x*2.6;
    p.x+=f*(.041*sin(phase)+.013*sin(phase*1.7)+.061*wake);
    p.z-=f*(.039*cos(phase)+.043);
    p.y+=f*(.019+.016*sin(.8*t+p.x));
    n.yz=mat2(1.,f*.18*sin(phase),-f*.18*sin(phase),1.)*n.yz;
  }else if(id==106){
    float f=dye.a*dye.a;
    vec3 current=diverPush(p);
    current.y=mix(max(.0,current.y),min(.0,current.y),smoothstep(-3.,-.86,p.y));
    p+=.68*f*current;
    float phase=p.z*2.64+p.x*5.4+p.y*9.5-1.7*t;
    float flutter=sin(phase)+.32*sin(2.23*phase);
    float bend=f*(.21+.08*wake)*cos(phase);
    p.x+=f*(.053*flutter+.024*storm+.088*wake);
    p.z+=f*(.039*sin(2.73*p.y+p.x-1.12*t)+.012*flutter);
    p.y+=f*(.012*flutter+.022*wake);
    n.xy=mat2(1.,bend,-bend,1.)*n.xy;
  }
}
`,fr=`// Les Halles. Each line spans 1.20 m along world Z. A pair of slots in
// the battery rack feeds the till and one surviving tube over the ices.
// The remaining ballasts follow the same contactors as the mall above.
float marketRailPower(vec2 cell){
  float mains=branchPower(vec3(14.5+4.7*cell.x,-.557,-10.5+3.9*cell.y));
  if(cell.x==0.&&cell.y==0.)return .81+.19*mains;
  if(cell.x>0.&&cell.y>0.)return .93+.07*mains;
  if(cell.x<0.&&cell.y==0.)return .35+.65*mains;
  if(cell.x>0.&&cell.y<0.)return .23+.77*mains;
  // Worn ballasts at the ends of the rows have lower output, including
  // the visible phosphor and the direct footprint on stock below.
  float loss=cell.x==0.?.12:cell.x==cell.y?.24:.03;
  return mains*(1.-loss);
}

// The mirror traverses the scanner bed once per short chirp in audio.js.
// Returning to the first diode happens in the dark.
vec2 marketScan(){
  float phase=mod(time+.08,5.84);
  float pulse=smoothstep(.0,.08,phase)*(1.-smoothstep(.174,.20,phase));
  return vec2(pulse,.34*smoothstep(.012,.195,phase)-.17);
}

float marketVoltage(int fx,vec3 p){
  if(fx==160){
    vec2 cell=round((p.xz-vec2(14.5,-10.5))/vec2(4.7,3.9));
    float end=abs(p.z+10.5-3.9*cell.y);
    float age=cell.x>0.&&cell.y>0.?.89:.51;
    return marketRailPower(cell)*(1.-age*smoothstep(.473,.573,end));
  }
  if(fx==163)return .76+.24*lineA.w;
  vec2 sweep=marketScan();
  if(fx==158){
    float spot=(p.z+11.71-sweep.y)*66.;
    return .12+sweep.x*(.64+3.6/(1.+spot*spot));
  }
  if(fx==159)return (.83+.17*lineA.w)*(1.-.18*sweep.x);
  return 1.;
}

// An asymmetric row of caged tubes below the rolling shutter. The gutter
// cuts off the upper beam, the jambs occlude its return on the shop side.
vec3 marketThreshold(){
  vec3 p=point-vec3(7.424,-.937,-10.5);
  if(p.x< -3.7||p.x>2.5||abs(p.z)>3.8)return vec3(0.);
  float aperture=1.-smoothstep(2.13,2.38,abs(p.z));
  float through=1.-smoothstep(.01,.27,p.x)*(1.-aperture*smoothstep(.06,.51,-p.y));
  float s=p.z<0.?-1.:1.;
  vec3 axisZ=vec3(0.,0.,1.);
  vec3 warm=vec3(1.53,.835,.467);
  vec3 c=displayTube(vec3(7.424,-.937,-10.5),axisZ,.825,warm);
  c+=displayTube(vec3(7.426,-.782,-10.5+s*1.68),axisZ,.46,warm*.49)
     *smoothstep(.0,.8,abs(p.z));
  float shade=.064+.936*smoothstep(.0,.38,-p.y);
  float fade=(1.-smoothstep(2.5,3.8,abs(p.z)))*(1.-smoothstep(1.75,3.7,abs(p.x)));
  return c*through*shade*fade*(1.-smoothstep(.3,2.5,p.x));
}

// Use the same 32 displaced nodes as bendLane in lane-line.js. This
// includes the pressure wave and the sideways push from a passing diver.
uniform vec4 marketSpools[32];
float marketLane(vec2 p,vec2 ray){
  float u=sat((4.94-p.x)/11.85);
  float h=.101+.15*sin(u*3.14159)+u*u*.97+.048*sin(u*11.);
  u=(4.94-p.x-h*ray.x)/11.85;
  if(u<-.01||u>1.03)return 1.;
  float at=sat(u)*31.;
  int i=min(int(at),30);
  vec4 bend=mix(marketSpools[i],marketSpools[i+1],at-float(i));
  h=.101+.15*sin(u*3.14159)+u*u*.97+.048*sin(u*11.)+bend.x+bend.z;
  float z=.74-.291*sin(u*13.+.1)-.49*u+bend.y+bend.w;
  float dist=(p.y+h*ray.y-z)/(.045+.133*h);
  float end=smoothstep(-.009,.003,u)*(1.-smoothstep(.96,1.03,u));
  return 1.-end*.046/((.054+.213*h)*square(1.+.56*dist*dist));
}

// A shallow proxy of the trolley's wire basket and the stool seen by
// each strip. Only direct light is occluded. Contact and bounce come
// from the mesh bake, including the little wheels against the floor.
float marketFloor(vec2 p,vec2 ray){
  float shade=1.;
  if(p.y> -1.05&&p.y<2.45&&p.x<5.13)shade=marketLane(p,ray);
  // A grazing ray through the shutter can cast the basket several
  // metres from the casters. Cull in projected space, not at the foot.
  vec2 a=p+ray*.59-vec2(.18,1.56);
  if(abs(a.x)<1.24||abs(p.x+.171*ray.x)<.94){
    vec2 cart=vec2(.984*a.x+.179*a.y,.179*a.x-.984*a.y);
    float rim=max(abs(cart.x)-.424,abs(cart.y)-.202-.052*cart.x);
    shade*=.45+.55*smoothstep(-.093,.119,rim);
    // The empty wire body transmits more light than the steel frame.
    a-=ray*.419;
    vec2 baseRail=vec2(.984*a.x+.179*a.y,.179*a.x-.984*a.y);
    float bar=abs(abs(baseRail.y)-.191-.061*baseRail.x);
    shade*=.62+.38*smoothstep(.006,.051,max(bar,abs(baseRail.x)-.387));
    vec2 seat=p+ray*.572+vec2(.32,.62);
    shade*=.16+.84*smoothstep(.121,.277,length(seat));
  }
  return shade;
}

// Basket-local long and short axes after both checkout rotations.
const mat2 basketFrame=mat2(.155,.988,-.988,.155);
const vec2 basketBase=vec2(.192,.123);
const vec2 basketAt=vec2(.975,-1.21);
const vec2 milkAt=vec2(.574,-1.139);
const mat2 milkFrame=mat2(.997,.079,-.079,.997);

// The same taper and 43 mm rail spacing cast onto the fruit from
// inside and onto the belt from outside. Blend toward the average
// open area once the strip spans a cell.
float basketRibs(vec2 hit,float z,bool end,float pen){
  vec2 width=basketBase+.158*z;
  float along=end?hit.y:hit.x;
  float pitch=end?width.y/3.:width.x/5.;
  float grid=min(abs(mod(z+.0215,.043)-.0215),abs(mod(along+.5*pitch,pitch)-.5*pitch));
  float rib=1.-smoothstep(.002,.005+pen,grid);
  float grille=mix(rib,.39,smoothstep(.005,.027,pen));
  return max(grille,smoothstep(.196-pen,.209+pen,z));
}

float basketOnBelt(vec2 at,vec2 slope){
  vec2 p=basketFrame*at,ray=basketFrame*slope;
  // The high fruit blocks the middle of the basket. Outside this
  // silhouette find where the ray first enters a sloping side wall.
  vec2 core=abs(p+.102*ray)-vec2(.174,.103);
  float fruit=.13+.87*smoothstep(-.036,.052,max(core.x,core.y));
  vec2 travel=(abs(p)-basketBase)/max(vec2(.0001),.158-sign(p)*ray);
  float z=max(.0,max(travel.x,travel.y));
  if(z>.26)return fruit;
  vec2 hit=p+z*ray;
  float pen=.002+.12*z;
  vec2 edge=abs(hit)-(basketBase+.158*z);
  float wall=1.-smoothstep(-pen,pen,max(max(edge.x,edge.y)-pen,z-.219));
  return fruit*(1.-.86*wall*basketRibs(hit,z,travel.x>travel.y,pen));
}

// Occlusion along the scanner belt from the tin, the bottle, the
// register base and the basket of fruit. These loose props sit above
// the height at which the engine stores its floor contact chart.
float marketBelt(vec2 p,vec2 ray){
  vec2 a=p+ray*.045+vec2(.884,1.147);
  vec2 tin=abs(vec2(.979*a.x-.202*a.y,.202*a.x+.979*a.y));
  float shade=.22+.78*smoothstep(-.014,.022,max(tin.x-.052,tin.y-.038));
  vec2 bottle=p+vec2(.871,1.653);
  float t=clamp(-dot(bottle,ray)/(dot(ray,ray)+.003),.012,.197);
  shade*=.22+.78*smoothstep(.022,.058+t*.18,length(bottle+t*ray));
  if(p.x>.29){
    shade*=basketOnBelt(p-basketAt,ray);
    // Follow the silhouette all the way from the tray to the gable
    // tops, so a grazing ray cannot leave a gap behind the cartons.
    vec2 from=milkFrame*(p-milkAt);
    vec2 span=milkFrame*(.204*ray);
    float u=clamp(-dot(from,span)/(dot(span,span)+.0001),0.,1.);
    vec2 milk=abs(from+span*u);
    float pen=.007+.037*u;
    shade*=.09+.91*smoothstep(-pen,pen,max(milk.x-.08,milk.y-.119));
  }
  vec2 jar=p+vec2(-.39,1.019);
  t=clamp(-dot(jar,ray)/(dot(ray,ray)+.003),.009,.087);
  shade*=.21+.79*smoothstep(.028,.055+t*.16,length(jar+t*ray));
  a=p+ray*.116+vec2(.064,1.483);
  vec2 registerBase=abs(vec2(.862*a.x-.508*a.y,.508*a.x+.862*a.y));
  shade*=.17+.83*smoothstep(-.039,.061,max(registerBase.x-.245,registerBase.y-.196));
  return shade;
}

// Horizontal segment against a cabinet footprint. The first two
// separating axes catch the ends of the ray, the third catches corners.
// The projected lamp width determines the penumbra on each side.
float marketBox(vec2 p,vec2 extent,vec2 span,float cone){
  vec2 mid=p+.5*span;
  vec2 axis=abs(mid)-.5*abs(span)-extent;
  float gap=max(axis.x,axis.y);
  if(gap>cone)return 1.;
  vec2 side=vec2(-span.y,span.x);
  float d2=dot(side,side);
  if(d2>.00001){
    float corner=(abs(dot(mid,side))-dot(extent,abs(side)))*inversesqrt(d2);
    gap=max(gap,corner);
  }
  return .078+.922*smoothstep(-cone,cone,gap);
}

// Broad shelf polys have no interior vertices to carry the contact
// bake. Close the remaining gaps at the feet of packs, along the back
// of the tray and beneath the lip above. Leave price rails in the open.
float marketContact(){
  float h=point.y+3.6;
  if(h<.10||h>1.765)return 1.;
  vec2 p=point.xz-vec2(14.5,-10.5);
  vec2 q=abs(p);
  // The short receiving belt is one flat polygon. Its four corner
  // samples cannot resolve the contact of a 75 mm jar or wet paper.
  // Evaluate the actual outlines at the belt, including the toe of
  // the tray, and let the nearby area lamps cast the broader shadows.
  if(h>.9&&h<.955&&p.x>.292&&p.x<1.38&&abs(p.y+1.206)<.317&&N.y>.82){
    vec2 pack=abs(milkFrame*(p-milkAt))-vec2(.079,.118);
    vec2 rim=abs(basketFrame*(p-basketAt))-vec2(.191,.122);
    float seam=min(max(pack.x,pack.y),max(rim.x,rim.y));
    seam=min(seam,length(p-vec2(.39,-1.019))-.037);
    seam=min(seam,max(abs(p.x-1.245-.052*(p.y+1.205))-.016,abs(p.y+1.205)-.26));
    float shadow=.63*(1.-smoothstep(-.002,.013,seam))+.27*(1.-smoothstep(.0,.058,seam));
    return 1.-shadow*(1.-smoothstep(.908,.915,h));
  }
  float shelf=abs(q.y-3.09);
  float start=p.y<0.?2.685:2.075;
  float z,pitch,lip,last;
  bool endcap=false;
  if(shelf<.443&&q.x>start-.351&&q.x<5.512){
    endcap=q.x<start;
    bool produce=endcap&&p.y>0.&&p.x<0.;
    z=endcap?start-q.x:shelf;
    lip=endcap?(produce?.307:.336):.431;
    pitch=endcap?(produce?.331:.318):.328;
    last=produce?3.:4.;
    // The fruit crates tip down toward the aisle by 0.282 radians.
    if(produce)h+=(z-.172)*.29-.014;
  }else{
    if(abs(p.y+5.98)<.443&&min(abs(p.x+4.24),min(abs(p.x+.5),abs(p.x-3.25)))<1.535)
      z=p.y+5.98;
    else if(abs(p.x-6.98)<.443&&min(q.y,abs(q.y-3.1))<1.335)
      z=6.98-p.x;
    else return 1.;
    pitch=.405;
    last=3.;
    lip=.431;
  }
  float level=(h-.159)/pitch;
  float y=h-.159-clamp(round(level),0.,last)*pitch;
  float depth=lip-z-(endcap?.0:.014*clamp(level,.0,last));
  float inset=smoothstep(.005,.065,depth);
  float foot=1.-smoothstep(.002,.052,abs(y));
  float canopy=(1.-smoothstep(.039,.144,abs(y)))*(1.-smoothstep(-.046,-.014,y));
  float back=smoothstep(.082,.288,depth);
  // Keep the bake where small geometry already records strong contact.
  float shade=.36*foot+.223*canopy+.17*back;
  return 1.-inset*shade*mix(.54,1.,smoothstep(.34,.92,contact));
}

// Project a point on a label up to the lip of the next actual tray.
// dz is the light vector along that facing's outward normal. The deep
// recesses still receive indirect illumination from the baked probes.
float marketTray(float height,float z,float dz,float rise,float pitch,float lip,float stepIn,float last){
  float next=floor((height+.031)/pitch)+1.;
  float y=next*pitch-height-.022;
  if(next>last||y>=rise)return 1.;
  float t=max(.0,y/rise);
  float clear=z+dz*t-(lip-next*stepIn);
  float width=.016+.51*t;
  return .105+.895*smoothstep(-width,width,clear);
}

// Project each fluorescent strip through the tapering basket. At the
// near wall the moulded ribs read separately. A longer path through the
// basket spreads their shadows across the fruit below the rim.
float basketShade(vec2 at,vec2 slope,float h){
  vec2 p=basketFrame*at;
  vec2 ray=basketFrame*slope;
  float top=.218-h;
  vec2 span=basketBase+.158*h;
  vec2 side=step(vec2(0.),p+top*ray)*2.-1.;
  vec2 travel=(span-p*side)/max(vec2(.0001),ray*side-.158);
  float t=min(travel.x,travel.y);
  float pen=.005+.16*max(.0,t);
  float wall=1.-smoothstep(top-pen,top+pen,t);
  float z=h+max(.0,t);
  float grille=basketRibs(p+ray*t,z,travel.x<travel.y,pen);
  vec2 cloth=p+max(.0,.243-h)*ray-vec2(-.048,.137);
  float cap=1.-smoothstep(.65,1.18,length(cloth/vec2(.118,.086)));
  return (1.-.8*wall*grille)*(1.-.81*cap);
}

float marketShade(vec2 p,vec3 d){
  float h=point.y+3.6;
  if(h>1.856)return 1.;
  float rise=max(.012,d.y);
  float shade=1.;
  if(h<.04&&N.y>.79)shade=marketFloor(p,d.xz/rise);
  if(h>.894&&h<.955&&N.y>.81&&abs(p.y+1.34)<.48&&abs(p.x)<1.39)
    shade=marketBelt(p,d.xz/rise);
  if((mat.w==235.||mat.w==240.)&&h>.918&&h<1.126&&abs(p.x-.975)<.218&&abs(p.y+1.21)<.26)
    shade*=basketShade(p-basketAt,d.xz/rise,h-.908);

  vec2 q=abs(p);
  float start=p.y<0.?2.685:2.075;
  float shelf=q.y-3.09;
  bool gondola=abs(shelf)<.438&&q.x>start-.339&&q.x<5.511&&h>.091;
  if(gondola){
    if(q.x>=start){
      shade*=marketTray(h-.143,abs(shelf),sign(shelf*p.y)*d.z,rise,.328,.429,.014,4.);
    }else{
      bool produce=p.y>0.&&p.x<0.;
      shade*=marketTray(h-(produce?.173:.145),start-q.x,-sign(p.x)*d.x,
                        rise,produce?.331:.318,produce?.31:.334,.0,produce?3.:4.);
    }
  }else{
    // Include the stocks on both faces and the projecting endcap.
    // Clip at the height of the top row, below the thin aisle placard.
    float t=sat((1.691-h)/rise);
    vec2 span=d.xz*t;
    vec2 mid=p+.5*span;
    if(t>0.&&abs(abs(mid.y)-3.09)<.77+.5*abs(span.y)){
      float nearEnd=mid.y<0.?2.352:1.741;
      vec2 centre=sign(mid)*vec2(.5*(5.505+nearEnd),3.09);
      shade*=marketBox(p-centre,vec2(.5*(5.505-nearEnd),.354),span,.023+.405*t);
    }
    // The wall banks are single-sided and use four deeper shelves.
    if(abs(p.y+5.98)<.439&&h>.091){
      float along=min(abs(p.x+4.24),min(abs(p.x+.5),abs(p.x-3.25)));
      if(along<1.535)shade*=marketTray(h-.143,p.y+5.98,d.z,rise,.405,.429,.014,3.);
    }
    if(abs(p.x-6.98)<.439&&h>.091&&min(q.y,abs(q.y-3.1))<1.335)
      shade*=marketTray(h-.143,6.98-p.x,-d.x,rise,.405,.429,.014,3.);
  }
  if(h<.865&&p.y<1.){
    float t=sat((.865-h)/rise);
    shade*=marketBox(p+vec2(.0,1.34),vec2(1.357,.423),t*d.xz,.018+.366*t);
  }
  return shade;
}

// Two closest lamps per dimension. Each footprint reaches zero before
// leaving this neighbourhood so no fixture switches at the halfway mark.
vec3 marketRails(vec2 p){
  vec2 pitch=vec2(4.7,3.9);
  vec2 first=floor(p/pitch);
  vec3 c=vec3(0.);
  for(int i=0;i<4;i++){
    vec2 cell=first+vec2(float(i%2),float(i/2));
    if(max(abs(cell.x),abs(cell.y))>1.)continue;
    bool single=cell.x>0.&&cell.y>0.;
    vec3 centre=vec3(14.5+4.7*cell.x-(single?.068:0.),-.557,-10.5+3.9*cell.y);
    vec3 d=centre-point;
    float r2=dot(d.xz,d.xz);
    if(r2>15.2)continue;
    // The reflector is narrow across the rail, open along its length.
    // Measure spread from the end caps, not the centre of a point spot.
    float height=max(.0,d.y);
    vec2 slope=max(vec2(.0),abs(d.xz)-vec2(.086,.507))/(.26+height);
    float cone=dot(slope*slope,vec2(1.,.59));
    float throwLight=(1.-.84*smoothstep(.122,1.74,cone))*smoothstep(.0,.275,height);
    float leak=.066*(1.-smoothstep(.04,1.22,r2));
    float aperture=(throwLight+leak)*(1.-smoothstep(2.85,14.96,r2));
    vec3 watts=cell.x<0.?vec3(1.8,2.3,3.13):cell.x>0.?
               vec3(2.17,2.14,2.46):vec3(4.23,2.87,2.22);
    // The warm centreline narrows to a brighter, less diffuse pool at
    // the register. The lone live tube has only half the emitting area.
    if(cell.x==0.&&cell.y==0.)watts*=1.35-.56*smoothstep(.87,5.28,r2);
    if(single)watts*=.49;
    watts/=1.+vec3(.064,.024,.018)*dot(d,d);
    watts*=aperture*marketRailPower(cell)*marketShade(p,d);
    c+=lampTube(centre,vec3(.0,.0,1.),.572,watts*smoothstep(7.49,7.98,point.x));
  }
  return c;
}

// A pair of vertical tubes inside each refrigerated case. The grille
// and the bottom seal confine most of the light to the glass and shelves.
vec3 marketCold(){
  if(point.z< -7.54||point.y> -1.27)return vec3(.0);
  float x=point.x<12.13?10.26:point.x<15.875?14.:17.75;
  float gap=abs(point.x-x);
  if(gap>1.84)return vec3(.0);
  float side=1.-smoothstep(1.43,1.84,gap);
  float hood=1.-smoothstep(-1.84,-1.27,point.y);
  float inside=smoothstep(-5.04,-4.92,point.z);
  float reach=smoothstep(-7.54,-5.21,point.z);
  // The outward side of the bottom seal casts a thin shadow at its
  // foot, but a little light escapes onto the tile beyond the kick.
  float skirt=smoothstep(-3.59,-3.36,point.y);
  float under=.31*smoothstep(.012,.192,-5.005-point.z);
  hood*=mix(under,1.,skirt);
  float seam=fract((point.y+3.363)/.311);
  float shadow=1.-inside*(.43*exp(-14.*seam)+.48*exp(-9.*(1.-seam)));
  vec3 tintCold=x==14.?vec3(1.,.857,.712):vec3(.56,.808,1.);
  vec3 left=vec3(x-.754,-2.6,-4.947),right=vec3(x+.754,-2.6,-4.947);
  vec3 axisY=vec3(.0,1.,.0);
  float live=branchPower(right);
  vec3 c=displayTube(left,axisY,.77,tintCold*.211);
  c+=displayTube(right,axisY,.77,tintCold*(.254*live));
  // Diffuse return from the enameled cabinet behind the freezer door.
  float front=1.-smoothstep(-4.83,-4.39,point.z);
  float cabinet=.12+.138*front*(.37+.63*sat(-N.z));
  float power=mix(1.,live,smoothstep(x-.7,x+.7,point.x));
  c+=albedo*tintCold*(cabinet*inside*power);
  return side*reach*hood*shadow*c;
}

vec3 marketTill(vec2 p){
  float radius=dot(p,p);
  if(radius>=12.25)return vec3(.0);
  vec3 signCentre=vec3(14.9,-1.29,-12.04);
  vec3 d=point-signCentre;
  float face=abs(.887*d.x+.462*d.z);
  float angle=.12+.88*face*inversesqrt(dot(d,d)+.01);
  // The metal bead at the bottom of the 02 panel catches light. Its
  // opaque backing and the belt keep the tiles below out of the red.
  angle*=.17+.83*smoothstep(-2.84,-2.43,point.y);
  vec3 red=vec3(1.22,.049,.025)*marketVoltage(163,signCentre);
  vec3 c=displayTube(signCentre,vec3(-.462,.0,.887),.226,red)*angle;
  if(radius<1.91&&point.y> -2.72){
    float nearBed=(1.-smoothstep(1.25,1.91,radius))*smoothstep(-2.72,-2.66,point.y);
    vec3 vfd=vec3(.006,.019,.006)*marketVoltage(159,point)*nearBed;
    vec3 customer=vec3(14.91,-2.05,-12.112);
    vec3 operatorPanel=vec3(14.427,-2.33,-12.071);
    // A recessed VFD has almost no emission behind its tilted bezel.
    // Keep the green glint on the keys without a hot spot on the belt.
    float outer=smoothstep(.02,.31,customer.z-point.z-.39*abs(point.y-customer.y));
    float inner=smoothstep(.01,.164,dot(point-operatorPanel,vec3(.508,.33,.862)));
    c+=bulb(customer,vfd,.024)*outer;
    c+=bulb(operatorPanel,vfd,.019)*inner;
    vec2 sweep=marketScan();
    vec3 laser=vec3(13.616,-2.649,-11.71+sweep.y);
    float h=point.y-laser.y;
    float spot=(point.z-laser.z)/(.02+.16*max(.0,h));
    vec3 energy=vec3(.091,.002,.0004)*(.012+sweep.x/(1.+spot*spot));
    c+=bulb(laser,energy,.0023)*nearBed*smoothstep(-.015,.04,h);
  }
  // A broad reflection from the warm strip on the tile facing the
  // cash drawer. Keep the recess behind the operator's seat in shade.
  if(point.y< -2.62&&p.y>.37&&abs(p.x)<1.47){
    float faceLight=smoothstep(.37,.43,p.y)*(1.-smoothstep(.5,.86,p.y));
    float hem=smoothstep(-3.55,-3.39,point.y)*(1.-smoothstep(-2.89,-2.62,point.y));
    c+=albedo*vec3(.147,.118,.091)*faceLight*hem*sat(N.z)*(.81+.19*lineA.w);
  }
  return c*(1.-smoothstep(6.,12.25,radius));
}

vec3 marketSpill(){
  vec2 p=point.xz-vec2(14.5,-10.5);
  vec3 spill=marketTill(p+vec2(0.,1.34))+marketCold();
  return marketRails(p)+spill*smoothstep(7.49,7.98,point.x);
}
`,ra=`// The skylight reaches the shop only after scattering in the pool.
// Backtrace a lobe of that blue light through the surviving clear
// opening, narrowing at the shutter and widening into the aisles.
// The top of the shutter is 1.1 m below the datum. Even the ray
// grazing its lip has only 1.55 m to climb from the register, 7 m in.
const vec3 marketAxis=vec3(-1.,.186,-.164);
float shutterEdge(vec2 yz){
  vec2 lip=abs(yz+vec2(2.345,10.5))-vec2(1.24,2.34);
  return max(lip.x,lip.y);
}
vec2 thresholdFluxUV(vec3 p){
  float inside=max(.0,p.x-7.5);
  vec2 gate=p.yz+marketAxis.yz*inside;
  // The door clips the pencil, but the pattern continues along the
  // floor. At grazing incidence a projection onto the jamb alone
  // stretches the folds into long streaks all the way to the till.
  return vec2(.835-.061*inside,.575)+vec2(.089,.046)*(gate+vec2(2.2,10.5));
}
float shutterAperture(vec3 p,vec2 slope){
  float distanceIn=max(.0,p.x-7.5);
  vec2 gate=p.yz+slope*distanceIn;
  float soft=.078+.133*distanceIn;
  float pass=1.-smoothstep(-soft,soft,shutterEdge(gate));
  float lip=1.-smoothstep(.83,1.18,abs(gate.x+2.35));
  return pass*(.78+.22*lip)*exp(-.128*distanceIn);
}
float marketWindow(vec3 p){return shutterAperture(p,marketAxis.yz);}

// The bright end of the tiled bed also throws light up under the
// shutter. Continue this ray through the doorway all the way to the
// pool floor. A ray landing on the dark shop floor has no such return.
const vec3 tileBounce=vec3(-1.,-.331,.086);
float marketBounceMask(vec3 p,out vec2 q){
  float d=(p.y+3.6)/(-tileBounce.y);
  vec2 tile=p.xz+tileBounce.xz*d;
  q=(tile+vec2(7.5,25.))/vec2(15.,25.);
  return shutterAperture(p,tileBounce.yz)*(1.-smoothstep(6.91,7.5,tile.x));
}
`,hr=3.7,dr=8.2,ur=-10.5,xa=-.405,vr=`
void timekeeperPose(int id,inout vec3 p,inout vec3 n,float t,float weather,float age,float level){
  if(id==40||id==41){
    // Find the adjacent cable sections from the undeformed spool centre.
    // Both end eyes stay fixed while the surface rises and the current
    // bows the run sideways. Each moulding rotates as a rigid object.
    float x=round(p.x*.2)*5.;
    float first=x==0.&&p.z < -10.5 ? -12.296 : -.05;
    float last=x==0.&&p.z > -10.5 ? -8.704 : -24.95;
    float pitch=(first-last)/round((first-last)/.139);
    float z=first-round((first-p.z)/pitch)*pitch;
    float freeEnd=smoothstep(0.,.79,min(first-z,z-last));
    vec2 uv=(vec2(x,z)+vec2(24.5,46.))/vec2(41.,66.);
    vec4 field=textureLod(waveMap,uv,0.);
    float phase=z*.83+x*.61-t*1.61;
    float bow=(.013+.071*weather)*sin(phase)+.087*clamp(field.y,-1.6,1.6);
    uv.x+=freeEnd*bow/41.;
    vec2 d=vec2(0.,pitch*.55/66.);
    float a=textureLod(waveMap,uv-d,0.).x;
    float b=textureLod(waveMap,uv+d,0.).x;
    float h=freeEnd*(level+.104+.5*(a+b));
    float tilt=clamp(freeEnd*(b-a)/(1.1*pitch),-.91,.91);
    vec2 dir=normalize(vec2(1.,tilt));
    mat2 rotation=mat2(dir.x,-dir.y,dir.y,dir.x);
    vec2 off=rotation*(p.yz-vec2(-.092,z));
    p=vec3(p.x+freeEnd*bow,off+vec2(-.092+h,z));
    n.yz=rotation*n.yz;
  }else if(id>=42&&id<=45){
    vec3 origin=vec3(${hr},${dr},${ur});
    vec3 arm=p-origin;
    float cut=max(age,0.);
    float east=max(age-4.87,0.);
    float west=max(age-10.58,0.);
    if(id<45){
      // The impulse motor gets one last full step. The loose red paddle
      // rebounds on the stop, then sits dead at 13:34:30 on both faces.
      float tick=min(age,0.);
      float dt=age-floor(tick);
      float second=floor(tick)-1.+smoothstep(0.,.091,dt)
        +.057*exp(-19.*dt)*sin(59.*dt);
      float turns=id==42 ? (5670.+tick)/43200. :
        id==43 ? (2070.+tick)/3600. : (30.+second)/60.;
      float slip=max(cut-.082,0.);
      float recoil=.115*sin(23.8*slip)*exp(-4.9*slip)
        -.037*sin(21.*east)*exp(-5.*east)+.031*sin(21.*west)*exp(-5.*west);
      float angle=-6.28318530718*turns-recoil*(id==44?1.:id==43?.09:.027);
      vec3 axis=vec3(${Math.sin(xa)},0.,${Math.cos(xa)});
      axis*=sign(dot(arm,axis));
      float c=cos(angle),s=sin(angle);
      arm=c*arm+s*cross(axis,arm)+(1.-c)*axis*dot(axis,arm);
      n=c*n+s*cross(axis,n)+(1.-c)*axis*dot(axis,n);
    }
    // Pressure from the three broken bays excites the same damped
    // torsion mode. Neither bearing shifts off the vertical spindle.
    float first=max(age-.33,0.);
    float twist=.050*sin(6.1*first)*exp(-1.39*first)
      -.042*sin(6.1*east)*exp(-1.39*east)+.044*sin(6.1*west)*exp(-1.39*west);
    mat2 pivot=mat2(cos(twist),-sin(twist),sin(twist),cos(twist));
    arm.xz=pivot*arm.xz;
    n.xz=pivot*n.xz;
    p=origin+arm;
  }
}
`,mr=`// The checkerboard runs into an enclosed arcade. This room has a
// different floor build-up and is sheltered by the 5 m gallery above.
if(arcade){
  vec2 room=point.xz+vec2(8.,-15.);
  vec2 p=abs(N.y)>.68?point.xz:abs(N.x)>.69?point.zy:point.xy;
  vec4 dirt=texture(noiseMap,p*.41+vec2(.135,-.027)*point.y);
  vec4 tooth=texture(noiseMap,p*2.17+.017*dirt.gr);
  float kick=1.-smoothstep(.019,.25,point.y+.078*(dirt.g-.5));
  if(fx==116&&id==40){
    // Each slab is a 297.5 mm square in a 300 mm bed, with its own
    // exposed aggregate. Drips darken porous grout ahead of the film.
    vec2 tile=fract((point.xz+vec2(12.5,-15.))/.3)-.5;
    vec2 width=max(vec2(.0001),fwidth(p));
    vec2 joint=(.5-abs(tile))*.30;
    vec2 lip=1.-smoothstep(.0012-.5*width,.0071+.5*width,joint);
    float band=max(lip.x,lip.y);
    vec2 marks=p*mat2(1.02,.13,-.12,.891);
    vec4 scuff=texture(noiseMap,marks*vec2(2.4,.213)+.17*dirt.ra);
    float chip=smoothstep(.62,.86,.55*tooth.a+.45*scuff.g);
    float salt=smoothstep(.57,.81,.53*tooth.r+.47*dirt.a);
    float route=1.-smoothstep(.03,.96,abs(room.x-.32+.44*(dirt.r-.5)));
    float scrub=smoothstep(.37,.82,scuff.a)*route;
    float wear=.5*dirt.g+.32*tooth.a+.18*scuff.a;
    base*=mix(vec3(.67,.64,.57),vec3(1.,1.,.96),wear)*(1.-band*(.181+.25*chip));
    base+=vec3(.054,.048,.034)*salt*(.19+band);
    base*=1.-.27*chip;
    N=normalize(N+vec3(.093*sign(tile.x)*lip.x,0.,.091*sign(tile.y)*lip.y));
    rough=mat.y/255.+.17*band+.15*(wear-.46)-.13*scrub+.22*chip;
    // Grout and old exposed chips draw water before the tile face.
    // The moving reflection belongs to the free surface above it.
    float porous=clamp(.17+.54*band+.29*chip,0.,1.);
    float damp=smoothstep(-.003,.013,localHead+.005*porous)*smoothstep(9.,14.,breachAge);
    base*=1.-damp*(.21+.31*porous);
    rough=mix(rough,.37+.17*porous,damp);
  }else if(id==11){
    // Mineral bloom at the false ceiling seam and a brown ring where
    // water has travelled along the edges of the fibreboard.
    if(point.y>3.56&&N.y<-.71){
      vec2 slot=abs(fract((point.xz+vec2(12.5,-15.))/.6)-.5);
      float seam=max(slot.x,slot.y);
      float centre=length(room-vec2(.34,2.7))+.46*(dirt.a-.5);
      float spot=1.-smoothstep(.31,1.68,centre);
      float line=1.-smoothstep(.013,.128,abs(centre-.984));
      float stains=clamp(.25*spot+.27*line+(.28+.29*spot)*smoothstep(.33,.49,seam+.077*(dirt.r-.5)),0.,1.);
      float cavity=smoothstep(.58,.861,.73*tooth.a+.27*dirt.g);
      base*=vec3(1.)-stains*vec3(.53,.71,.81)-.32*cavity;
      slope+=.19*(tooth.gr-.5);
    }else{
      vec4 drip=texture(noiseMap,p*vec2(1.52,.063)+.014*tooth.gr);
      float edge=max(.0,(point.y-2.)*.68);
      float run=smoothstep(.41,.81,.64*drip.g+.36*dirt.a)*edge;
      base*=.68+.16*dirt.g+.14*tooth.a-.51*run;
      base*=vec3(1.-.17*run,1.-.27*run,1.-.31*run);
      rough+=.12*(drip.g-.5);
    }
  }else if(id==2){
    float chalk=smoothstep(.57,.79,.62*tooth.a+.38*dirt.g);
    float rim=1.-smoothstep(.014,.115,abs(point.y-1.8));
    base*=(.83+.19*dirt.r-.25*kick-.14*rim)*(1.-.36*chalk);
    rough+=.135+.22*chalk+.17*kick;
  }else if(id==6||fx==221){
    // Re-ink the woven check in the blanket. Towels on the line have
    // darker, wet hems and a low sheen only along the pile.
    float wet=smoothstep(.31,.77,dirt.a);
    float hem=1.-smoothstep(1.62,2.14,point.y+.169*(dirt.r-.5));
    if(fx==221)base=tint.rgb*mix(vec3(.062,.126,.214),vec3(.94,.86,.72),al.r);
    base*=.87+.2*tooth.a-.31*wet*hem;
    slope+=.16*(tooth.ag-.5);
  }else if(fx==220){
    // Creases are pale where the old vinyl has stretched. The raised
    // top edge of a bolster is buffed more than the narrow channels.
    float edge=smoothstep(.08,.74,abs(N.z));
    float crack=smoothstep(.67,.85,.76*tooth.a+.24*dirt.r);
    float fade=smoothstep(.42,.8,dirt.g)*edge;
    base*=.71+.24*edge+.14*(dirt.r-.5);
    base+=vec3(.115,.066,.038)*crack*(.15+fade);
    rough+=.125*crack+.11*(tooth.r-.5)-.063*edge;
    slope+=.067*(tooth.ga-.5);
  }else if(id==28&&abs(point.y-.796)<.0002&&N.y>.96){
    // Faded Formica with a tea ring to the side of the mug. The dark
    // oxides at the rolled edge belong beneath the raised chrome rim.
    vec2 table=vec2(17.753-point.z,point.x+6.74);
    float r=length(table);
    float lip=smoothstep(.369,.398,r);
    float mug=length(table-vec2(-.083,-.152));
    float ring=1.-smoothstep(.00025,.0032+fwidth(mug),abs(mug-.034+.0013*(tooth.b-.5)));
    ring*=smoothstep(.22,.68,dirt.b*.63+tooth.g*.37);
    float stain=.31*ring+.15*(1.-smoothstep(.014,.036,mug));
    float d=min(length(table-vec2(.106,-.116))-.112,length(table-vec2(-.236,-.102))-.057);
    d=min(d,min(length(table-vec2(-.134,-.239)),length(table-vec2(.231,.102)))-.034);
    float foot=1.-smoothstep(-.008,.028,d);
    vec2 book=abs(table-vec2(-.131,.075))-vec2(.104,.071);
    foot=max(foot,1.-smoothstep(.0,.024,max(book.x,book.y)));
    vec4 pattern=texture(noiseMap,p*1.793+.033*tooth.rg);
    float fleck=smoothstep(.67,.88,pattern.a);
    base*=vec3(.88,.9,.82)*(.85+.23*dirt.a+.11*tooth.g-.23*fleck-.36*lip)*(1.-.66*foot);
    base*=vec3(1.)-stain*vec3(.66,1.,1.45);
    slope+=.026*(pattern.ag-.5);
    rough=.353+.088*dirt.g+.097*fleck+.08*stain;
  }else if(fx==223){
    float pore=smoothstep(.53,.8,tooth.r);
    base=tint.rgb*(.77+.28*dirt.g+.125*tooth.a-.23*pore);
    base*=vec3(1.,.76+.39*dirt.a,.9);
    slope=.19*(tooth.gr-.5);
    rough=.56+.17*tooth.a;
  }else if(id==8||id==10||id==26||id==24){
    float rust=smoothstep(.49,.81,.58*dirt.a+.42*tooth.r);
    float grime=smoothstep(.61,.8,dirt.g)*(.19+.64*kick);
    float speck=smoothstep(.71,.93,tooth.a);
    base*=.90+.12*tooth.g-.34*speck-.51*grime;
    if(id==8||id==10){
      float patina=rust*(.27+.56*kick)+.22*speck;
      base=mix(base,vec3(.142,.061,.024),patina);
      metal*=1.-.64*patina;
      rough+=.14*patina+.08*grime;
    }
    slope+=.036*(tooth.rg-.5);
  }else if(id==16&&fx==114){
    // The cabinet artwork is screenprinted on a porous laminate.
    float fade=smoothstep(.33,.84,dirt.a)*(.75+.25*tooth.g);
    base*=mix(vec3(.89,.91,.91),vec3(.679,.622,.569),fade);
    rough=.47+.19*fade;
    slope+=.051*(tooth.ag-.5);
  }
}
`,ao=`// The small waves crossing the checkerboard enter at the two jambs,
// with a weaker return off the tiled wall. Return height and slopes
// together so floating props follow the same surface as the water.
vec3 doorwayWaves(vec2 p,float h,vec2 drift){
  vec2 dist=p-vec2(-7.612,15.)+.062*drift;
  float strength=smoothstep(15.,15.64,p.y)*smoothstep(.003,.075,h);
  vec4 k=vec4(14.34,18.6,10.36,20.71);
  vec4 path=vec4(length(dist),length(dist+vec2(.69,.24)),
    length(dist-vec2(.52,.0)),length(dist-vec2(3.69,.32)));
  // Use a common 56 mm propagation depth for the phase. Sampling
  // instantaneous depth here would introduce jumps as the bore rolls.
  vec4 wave=k*path-sqrt(9.81*k*tanh(k*.056))*time;
  vec4 amp=vec4(.011,.0051,.0081,.0043)*strength*(.87+min(.5,1.94*length(drift)));
  vec4 radial=k*amp*cos(wave)/max(path,vec4(.18));
  vec2 gradient=dist*dot(radial,vec4(1.))+vec2(.69,.24)*radial.y
    -vec2(.52,0.)*radial.z-vec2(3.69,.32)*radial.w;
  return vec3(dot(amp,sin(wave)),gradient);
}
`,gr=`// Nine waiting bays on the inside of the gallery (promenade.js). Keep
// the cabinet, planter and shop materials outside this treatment. Seat
// coordinates run along the boards, up, and out towards the aisle.
if(fx==0&&abs(gap-5.145)<.47&&point.y>5.04&&point.y<5.95){
  bool side=margin.x<margin.y;
  bool positive=side?point.x>0.:point.z>0.;
  float run=side?point.z:point.x;
  float centre=side?(positive?(run< -15.?-35.769:3.425):
    run< -25.?-34.018:run< -10.?-17.923:-2.822):
    positive?(run< -5.?-8.457:-1.761):(run< -5.?-9.28:-2.036);
  vec3 seat=vec3((run-centre)*(side==positive?-1.:1.),point.y-5.,(side?5.157:5.134)-gap);
  float endDist=(side&&positive&&run>0.?.965:1.08)-abs(seat.x);
  if(endDist>-.001){
    bool photos=side&&positive&&run< -34.;
    bool arrival=side&&!positive&&run< -32.;
    float bagX=seat.x-(photos?.369:-.202);
    float towelX=seat.x-(photos?-.312:side?.174:.262);
    vec2 footprint=abs(dx)+abs(dy);
    if(id==1){
      // The stock wraps around the eased shoulders, with separate UV
      // islands across each end cut. Break up the varnish along the fibres.
      bool pad=abs(seat.y-.655)<.026&&abs(seat.z-.032)<.159;
      bool endCut=!pad&&abs(side?N.z:N.x)>.71;
      vec2 freq=endCut?vec2(2.1):vec2(.37,4.8);
      vec4 growth=textureGrad(noiseMap,st*freq,dx*freq,dy*freq);
      freq*=vec2(3.3,2.1);
      vec4 fibre=textureGrad(noiseMap,st*freq+.046*growth.rg,dx*freq,dy*freq);
      float visible=1.-smoothstep(.002,.012,max(footprint.x,footprint.y));
      float pores=smoothstep(.604,.821,.64*fibre.g+.36*growth.a);
      float grain=.46*(growth.g-.5)+.24*(fibre.r-.5)-.23*pores;
      if(endCut){
        float rings=length(st-vec2(.28,.43))*591.+3.8*growth.r;
        grain+=visible*(.13*cos(rings)-.19*pores)-.18;
      }
      // Water darkens the screw holes. Hands polish the arm pads and
      // knees rub the leading edge pale. Keep the saw checks local.
      float crossSlat=seat.y>.469?seat.y-.512-.0678*round((seat.y-.512)/.0678):
        seat.z>.26?seat.z-.29:seat.z>.19?seat.z-.232:seat.z<-.158?seat.z+.188:
        seat.z-.014-.07*round((seat.z-.014)/.07);
      float pin=pad?0.:1.-smoothstep(.009,.026,length(vec2(endDist-.186,crossSlat)));
      float worn=pad?.83:smoothstep(.017,.031,abs(crossSlat))*.61+.19*smoothstep(.13,.26,seat.z);
      float endWear=1.-smoothstep(.002,.047+.074*growth.r,endDist);
      float check=visible*endWear*smoothstep(.663,.872,.72*growth.a+.28*fibre.g);
      float bare=smoothstep(.58,.84,.55*growth.r+.45*fibre.g)*(worn+.48*endWear);
      base*=max(.29,.98+grain-.45*pin-.64*check-.18*endWear+.084*worn);
      base=mix(base,vec3(.59,.317,.139),.61*bare);
      rough+=.17*endWear+.19*pores+.13*bare-.12*worn;
      slope+=visible*vec2(.042*(fibre.a-.5),.17*(growth.a-.5)+.14*check);
      // Damp contact extends just past the hem and the canvas bottom.
      if(photos||(!side&&!positive&&run< -5.)||(side&&!positive&&run> -6.)){
        float damp=1.-smoothstep(.178,.259,abs(towelX)+.048*(growth.b-.5));
        base*=1.-.29*damp;
        rough-=.052*damp;
      }
      if((photos||arrival)&&seat.y<.464){
        vec2 d=abs(vec2(bagX,seat.z-(photos?.048:.021)))-vec2(.28,.125);
        base*=.52+.48*smoothstep(-.017,.055,max(d.x,d.y));
      }
    }else if(id==23||(id==6&&(photos||arrival)&&abs(bagX)<.333&&seat.y>.451)){
      // Terry warp follows the drape, including the contrasting bands.
      // Packed canvas panels use a 25 cm repeat, with webbing sewn in.
      bool terry=id==23;
      vec4 rub=textureGrad(noiseMap,st*.47,dx*.47,dy*.47);
      vec2 freq=terry?vec2(1.84,1.46):vec2(2.73,1.4);
      vec4 yarn=textureGrad(noiseMap,st*freq,dx*freq,dy*freq);
      float fibre=1.-smoothstep(.005,.03,max(footprint.x,footprint.y));
      float fade=smoothstep(.54,.823,.63*rub.g+.37*yarn.r);
      float edge=terry?min(.29*st.x,.47-.29*st.x):.0229-abs(abs(.25*st.x-.3015)-.1417);
      float stitch=(1.-smoothstep(.0005,.0026,abs(edge-.0036)))*fibre;
      float damp=terry?1.-smoothstep(.028,.31,.29*st.y+.16*(rub.r-.5)):
        1.-smoothstep(.46,.557,seat.y+.024*(rub.r-.5));
      float nap=.21*(rub.r-.5)+.29*fibre*(yarn.a-.5);
      base*=1.04+nap-.34*damp-.31*stitch;
      base+=sqrt(base)*(.071*fade+.094*square(1.-nv));
      slope+=fibre*(.16*(yarn.ga-.5)+vec2(.09*sign(edge-.0036)*stitch,0.));
      rough-=.09*damp+.048*fade;
      if(!terry&&max(tint.r,max(tint.g,tint.b))<.104){
        // Polished vinyl grips and scuffed dark gussets.
        base+=vec3(.047,.023,.014)*fade;
        rough-=.14+.095*smoothstep(.69,.78,seat.y);
      }
    }else if(photos&&abs(seat.x+.692)<.09&&abs(seat.z-.075)<.068&&abs(seat.y-.48)<.027){
      if(id==24&&mat.y<38.){
        vec2 lens=st*(.38/.008)-.5;
        base=tint.rgb*(1.22-2.*dot(lens,lens));
        slope=lens*.74;
        rough=.14;
      }else if(id==24||id==27||id==26){
        vec4 grip=textureGrad(noiseMap,st*2.43,dx*2.43,dy*2.43);
        float touch=smoothstep(.023,.057,abs(seat.x+.692));
        base*=1.+.14*(grip.g-.5)-.22*touch*grip.r;
        rough-=.095*touch;
        slope+=.064*(grip.ag-.5);
      }
    }
  }
}
`,xr=`// L'Épi doré. Measure from the floor of the bread bins in lease 11.
// Keep the paper and timber response local to this shop. Its exterior
// sign above the cases is the only piece of artwork with a ballast.
if(bakeryBatch){
  vec3 p=point+vec3(19.73,-.653,46.264);
  float side=p.x<.78?-1.:1.;
  float span=3.0995-.78*side;
  float bay=p.x-.78-side*(.987+.5*span);
  float count=side<0.?5.:2.,pitch=(span-.162)/count;
  float slot=clamp(floor(bay/pitch+.5*count),0.,count-1.);
  float yaw=.018*sin(4.*slot);
  vec2 tray=vec2(bay-(slot+.5-.5*count)*pitch,p.z);
  tray+=yaw*vec2(-tray.y,tray.x);
  // 0 baguettes, 1 pâtisseries on the tipped shelf, 2 preserves.
  float goods=side<0.?mod(slot,3.):2.*(1.-slot);
  bool windowCase=abs(bay)<.5*span-.056&&abs(p.z)<.388&&p.y>-.25&&p.y<.855;
  vec2 face=p.xy+vec2(.624,-.719)*p.z;
  vec2 tx=dFdx(face),ty=dFdy(face);
  vec4 grainBox=textureGrad(noiseMap,face*1.57,tx*1.57,ty*1.57);
  float shade=1.;
  bool tinPrint=false;
  if(windowCase){
    // Contact of the cartons and round jar feet with each of the two
    // varnished steps. Mirror the stagger and small yaw of biscuitStand().
    if(goods==2.&&p.y>.035){
      float row=tray.y<-.009?1.:0.;
      float layerHeight=p.y-(.147+.176*row);
      float end=.5*(floor(pitch/.186)-1.);
      float column=clamp(round(tray.x/.169+end),0.,end*2.);
      float item=column+row*(2.*end+1.);
      vec2 foot=tray-vec2((column-end)*.169,.104-.226*row+.018*cos(1.97*item));
      float angle=.213*sin(2.11*item+1.717);
      foot=cos(angle)*foot+sin(angle)*vec2(-foot.y,foot.x);
      bool jam=mod(column+2.*row,3.)==1.;
      bool tin=item==2.||item==9.;
      float edge=jam||tin?length(foot)-.064:max(abs(foot.x)-.071,abs(foot.y)-.047);
      if(id==1&&abs(layerHeight)<.004&&N.y>.8){
        // The louvred tube throws a short shadow away from the outer
        // edge of the case. Broaden it from the feet to the lids.
        vec2 shift=vec2(side*.29*span-bay,.086-tray.y)*.064;
        vec2 top=foot+shift;
        float shadowEdge=jam||tin?length(top)-.064:max(abs(top.x)-.071,abs(top.y)-.047);
        float weight=1.-smoothstep(.067,.0845,abs(tray.x-(column-end)*.169));
        shade*=(.23+.77*smoothstep(-.004,.031,edge))*mix(1.,.52+.48*smoothstep(-.02,.034,shadowEdge),weight);
      }
      if(id!=1&&layerHeight>=-.001&&edge<.011){
        shade*=.43+.57*smoothstep(.0,.039,layerHeight);
        if((jam||tin)&&id==10){
          // The rolled bead catches a narrow line of light. The die
          // leaves fine concentric rings on the recessed top.
          float r=length(foot);
          float rim=smoothstep(.0,.004,r-(tin?.063:.053));
          float stamp=1.-smoothstep(.0005,.002,abs(r-(tin?.047:.038)));
          rough=.423-.189*rim+.093*(grainBox.a-.5);
          base=tint.rgb*(.83+.18*grainBox.g-.16*stamp);
          slope=.039*(grainBox.ar-.5)+.086*stamp*foot/.05;
        }else if(jam&&id==33){
          // Refract through the turned glass profile into a 122 mm
          // column of fruit. Clip its chord against the heel and fill
          // level. The cavity is analytic so the jar can stay in the
          // depth-writing pass even behind the shop's glazing.
          vec3 ray=refract(-V,N,1./1.51);
          vec2 offset=cos(angle)*foot-sin(angle)*vec2(-foot.y,foot.x);
          float a=max(.00001,dot(ray.xz,ray.xz)),b=dot(offset,ray.xz);
          float r=length(offset);
          float disc=b*b-a*(r*r-.061*.061);
          vec2 chord=(-b+vec2(-1.,1.)*sqrt(max(disc,0.)))/a;
          float level=.1135+.0024*smoothstep(.052,.065,r)+.0014*(grainBox.g-.5);
          float dyRay=abs(ray.y)<.00001?.00001:ray.y;
          vec2 caps=(vec2(.008,level)-layerHeight)/dyRay;
          float start=max(0.,max(chord.x,min(caps.x,caps.y)));
          float endRay=min(chord.y,max(caps.x,caps.y));
          float path=max(0.,endRay-start);
          vec3 inner=point+ray*start;
          vec2 seed=inner.xy+inner.z*vec2(.57,.36);
          vec4 berry=textureGrad(noiseMap,seed*6.8,tx*6.8,ty*6.8);
          float pip=smoothstep(.73,.88,berry.a);
          vec3 fruit=vec3(.124,.005,.009)*(.24+.87*berry.r+.51*grainBox.b)+pip*vec3(.142,.047,.016);
          vec3 transmittance=exp(-vec3(24.,76.,94.)*path);
          vec3 backing=mix(vec3(.119,.053,.019),vec3(.028,.038,.033),smoothstep(.002,.021,layerHeight));
          float meniscus=1.-smoothstep(.0006,.0023,abs(layerHeight-level));
          base=mix(fruit,backing,transmittance)*(.89-.56*meniscus);
          rough=.091+.036*grainBox.g;
          slope=.008*(grainBox.ag-.5);
          caseReturn=vec3(.132,.017,.007)*transmittance*(1.-transmittance)*
            (mains+flash)*(.38+.62*berry.g);
        }else if(tin&&id==16){
          // Lithography under a clear coat, unlike the glued paper
          // labels on the neighbouring jars.
          tinPrint=true;
        }else if(jam&&id==15){
          // Cotton gathered under a thread at the neck of the jar.
          shade*=.6+.4*smoothstep(.001,.009,abs(layerHeight-.136));
          slope+=.087*(grainBox.ga-.5);
        }
        // The narrow opening on the gallery side and its two brass
        // returns run up the cylindrical glass and lacquer. Project
        // reflected rays back onto the real window plane so the glints
        // track the viewer, even when crossing from one jar to the next.
        if(id==33||id==10||tinPrint){
          vec3 ray=reflect(-V,N);
          vec2 pane=vec2(bay,point.y)+ray.xy*max(.0,.476-p.z)/max(.04,ray.z);
          float reach=smoothstep(.08,.58,ray.z)*(1.-smoothstep(.45,.5,abs(pane.x)/span));
          float height=smoothstep(.32,.68,pane.y)*(1.-smoothstep(2.42,2.77,pane.y));
          float band=abs(pane.x+.337*span+.018*(grainBox.g-.5));
          float blur=tinPrint?.052:.012;
          float strip=1.-smoothstep(.014,.119+blur,band);
          float glint=1.-smoothstep(.004,.018+blur,abs(band-.053));
          float falloff=smoothstep(.02,.175,layerHeight)*(.59+.48*grainBox.r);
          float day=(1.-storm)*.68+flash*1.6;
          vec3 paneLight=day*vec3(.74,.87,1.)+mains*vec3(.45,.29,.12);
          caseReturn+=paneLight*reach*height*(strip*.218+glint*.232+.018)
            *(id==33?.72:tinPrint?.19:.36)*(.26+square(1.-nv))*(.28+falloff);
        }
      }
    }else if(goods==1.){
      // Coordinates of the inclined linen and the six pastry feet.
      vec2 rack=mat2(.9732,-.22993,.22993,.9732)*vec2(p.y-.139,tray.y);
      float height=rack.x-.024;
      float column=clamp(round(tray.x/.221),-1.,1.);
      vec2 seat=vec2(tray.x-column*.221,rack.y-sign(rack.y)*.118-.009*sin(slot*3.+(column+1.)*5.));
      if(id==15&&abs(height)<.004){
        bool pastry=slot==1.&&rack.y>0.;
        if(pastry)seat.y*=1.35;
        float radius=rack.y<0.?.082:slot==4.?.074:.093;
        vec2 umbra=seat+vec2(-.017,.012);
        shade*=(.24+.76*smoothstep(radius-.018,radius+.016,length(seat)))
          *(.32+.68*smoothstep(radius-.021,radius+.042,length(umbra)));
      }
      if(id==46)shade*=.38+.62*smoothstep(-.001,.043,height);
      if(id==24&&slot==4.&&rack.y>.018&&height>.01&&height<.103){
        // Stagger the achenes on each berry. Their little depressions
        // interrupt the apricot glaze. Filter them out below one pixel.
        vec2 grid=st*.38*vec2(17./.126,9./.071);
        float footprint=max(length(dFdx(grid)),length(dFdy(grid)));
        grid.x+=.5*mod(floor(grid.y),2.);
        vec2 cell=floor(grid)+vec2(17.*column,9.*floor(seat.x*23.));
        vec4 jitter=textureLod(noiseMap,(cell+.5)/512.,0.);
        vec2 at=fract(grid)-.5+.34*(jitter.gr-.5);
        float d=length(at*vec2(1.34,.9));
        float pen=min(.24,.48*footprint);
        float fade=1.-smoothstep(.38,1.08,footprint);
        float pit=fade*(1.-smoothstep(.09,.29+pen,d));
        float pip=fade*(1.-smoothstep(.043,.112+pen,d));
        float root=1.-smoothstep(.032,.068,height+.008*(grainBox.g-.5));
        base=tint.rgb*vec3(1.32,.82,.86)*(.76+.57*grainBox.a-.47*pit);
        base=mix(base,vec3(.86,.235,.06),.4*root);
        base=mix(base,vec3(.74,.37,.11),.92*pip);
        rough=.193+.22*pit+.078*grainBox.g;
        slope=.117*(grainBox.ga-.5)-2.36*pit*at;
      }
    }else if(goods==0.&&(id==46||id==3||(id==16&&fx==111))){
      // The rear rank sits in the shadow of the front rail and loaves.
      float behind=1.-smoothstep(-.012,.082,tray.y+.245*p.y);
      shade*=1.-behind*(.34-.24*smoothstep(.45,.73,p.y));
      shade*=.49+.51*smoothstep(.064,.204,p.y);
      if(id==3){
        vec3 kraft=bakerySurface(vec2(1.),st*.79/.258+1.79*face+1.31*tint.gr,slope,rough);
        float grease=1.-smoothstep(.071,.23,p.y-.154*(kraft.r-.5)-.07*(grainBox.r-.5));
        // Long folds follow the two pinched gussets. The little kraft
        // fibres crossing them stay visible even in a greased patch.
        float fold=st.x*(.79/.343)*2.+.012*kraft.g;
        float pleat=fold*2.+3.7*st.y+.029*grainBox.r+.31*tint.g;
        float bend=fract(pleat)-.5;
        float crinkle=(1.-smoothstep(.006,.122,abs(bend)))*
          (1.-smoothstep(.065,.48,fwidth(pleat)))*smoothstep(.12,.29,st.y);
        float crease=fract(fold)-.5;
        float ridge=1.-smoothstep(.004,.074,abs(crease));
        base=kraft*mix(vec3(.86,.74,.58),vec3(1.37,1.56,1.78),tint.g)
          *(.97+.16*(grainBox.a-.5)-.27*grease-.23*ridge-.14*crinkle);
        rough-=.24*grease;
        slope.x+=.16*ridge*sign(crease)+.175*crinkle*sign(bend);
      }
    }
    if(id==1){
      // Each plank comes from a different part of a flatsawn board.
      float plank=abs(tray.y)>.28&&p.y<.13?floor((p.y+.028)/.05):0.;
      vec2 grain=st*vec2(1.19,3.54)+vec2(.255*slot+.174*plank,.31*plank+.09*bay);
      vec3 oak=bakerySurface(vec2(0.,1.),grain,slope,rough);
      base=mix(oak,vec3(.48,.265,.128),.18)*
        mix(vec3(.33,.31,.29),vec3(.83,.848,.886),smoothstep(.11,.54,tint.r));
      float lip=abs(mod(p.y+.028,.05)-.025);
      float seam=1.-smoothstep(.018,.12,abs(p.y-.047));
      if(abs(abs(tray.y)-.307)<.004&&abs(N.z)>.92)
        shade*=1.-.41*seam*smoothstep(.017,.022,lip);
      // Occlusion from the two ranks of loaves across the tray bottom.
      if(goods==0.&&p.y<.006&&N.y>.8){
        float rank=min(abs(tray.y-.157),abs(tray.y+.095));
        shade*=.13+.63*smoothstep(.015,.117,rank);
      }
      base*=.859+.22*grainBox.a;
      rough+=.044;
    }
    if(id==15){
      float tuck=max(.0,1.-abs(N.z)-abs(N.y));
      vec2 threads=.48*vec2(278.,335.);
      vec2 fade=1.-smoothstep(vec2(.21),vec2(.65),(abs(dx)+abs(dy))*threads);
      vec2 twist=sin(st*threads*6.283185)*fade;
      // Yarn dyed before weaving. A red warp crossing a natural weft
      // reads as half strength. The intersections are deep madder.
      vec2 weave=st*.48/(goods==2.&&p.y>.21?.020:.028);
      vec2 width=fwidth(weave);
      vec2 pen=clamp(width,vec2(.008),vec2(.5));
      vec2 check=1.-smoothstep(.25-.5*pen,.25+.5*pen,abs(fract(weave)-.5));
      check=mix(check,vec2(.5),smoothstep(vec2(.47),vec2(1.),width));
      vec3 dye=mix(vec3(.79,.695,.582),vec3(.27,.042,.032),.5*(check.x+check.y));
      base=dye*(.9-.32*tuck+.19*(grainBox.g-.5)+.087*twist.x*twist.y);
      slope+=.085*twist+.073*(grainBox.gr-.5);
      rough=.922+.045*grainBox.g;
    }
  }

  if(id==46){
    // 238 mm is the physical repeat of mie. The loaves at the rear
    // have normalised patch coordinates, so use the shelf frame there.
    bool rear=p.z< -1.9;
    vec2 metric=rear?face:st*.238;
    float torn=rear?step(.56,tint.g):step(240.,mat.y);
    float ear=1.-smoothstep(.059,.096,tint.g);
    float rim=smoothstep(.206,.343,tint.b);
    float crown=smoothstep(-.35,.69,N.y);
    // The bakery meshes carry metres around and along the loaves, with
    // separate charts for the torn scores. Offset by the loaf's crust
    // colour so the same blister doesn't recur across the front row.
    vec2 crustUV=metric/vec2(.151,.215)+vec2(.86,.43)*face+2.7*tint.rg;
    vec2 crumbUV=metric/vec2(.088,.103)+.78*face;
    vec3 surface=bakerySurface(vec2(torn,0.),mix(crustUV,crumbUV,torn),slope,rough);
    float brown=smoothstep(.094,.269,tint.g);
    vec3 crust=mix(surface,vec3(.474,.189,.068),.25)
      *mix(vec3(.58,.62,.56),vec3(.975,1.23,1.41),brown);
    vec3 cut=surface*mix(vec3(.58,.38,.245),vec3(1.08,.97,.86),smoothstep(.19,.62,tint.g));
    float inner=smoothstep(.19,.46,tint.g)*torn;
    vec3 bread=mix(crust,cut,torn);
    // Dry flour catches on the shoulders. The colour and sheen of the
    // fresh, moist crumb change together towards the scorched lip.
    float dust=smoothstep(.46,.79,.61*grainBox.a+.39*grainBox.g)*
      (.12+.17*crown+.13*rim+.24*brown)*(1.-ear);
    bread=mix(bread,vec3(.75,.565,.363)*(.72+.42*surface.r),dust);
    slope*=.68+.21*torn;
    rough=mix(rough+.067,.91,dust);
    shade*=(1.-.29*ear)*(.75+.25*crown);
    if(rear){
      shade*=.64+.36*smoothstep(.0,.31,.238*st.y+.31*torn);
    }else if(goods==0.){
      shade*=1.-.14*smoothstep(.022,.072,abs(metric.x));
      // Short-path scattering at the thin raised edges. Local power
      // and the baked case visibility also gate this during a blackout.
      float wrap=sat(dot(N,normalize(vec3(.38*side,.88,.25)))+.39);
      caseReturn+=inner*vec3(.084,.039,.013)*sqrt(surface)*wrap*mains*caseLight;
    }else if(goods==1.&&slot==4.&&tray.y>.02){
      // Shortcrust is pale and even where the flutes meet the custard.
      bool filling=tint.g>.5;
      bread=filling?mix(tint.rgb,vec3(.91,.691,.245),.7):
        mix(crust,vec3(.55,.243,.073),.32+.24*smoothstep(.02,.05,metric.y));
      slope*=filling?.12:.66;
      rough=filling?.33:.72;
    }else if(goods==1.&&slot==1.&&tray.y>.02){
      // Lamination of the pastry follows the curved mesh from tip to tip.
      float fold=metric.y*(5./.229)+.098*sin(metric.x*34.)+.059*(grainBox.g-.5);
      float seam=abs(fract(fold+.5)-.5);
      float line=(1.-smoothstep(.018,.108,seam))*(1.-smoothstep(.053,.39,fwidth(fold)));
      float flake=.5+.5*cos(fold*23.+6.*grainBox.g);
      rough=max(.27,rough-.162);
      bread=mix(bread,vec3(.53,.185,.05),.29)*(.94+.132*flake)*(1.-.49*line);
      slope.y+=.21*(flake-.5);
    }
    base=bread;
  }else if(id==16&&(fx==111||fx==187)){
    vec2 px=vec2(st.x,1.-st.y)*2048.;
    bool biscuit=fx==111&&px.x>1026.&&px.y>2306.&&px.y<2558.;
    bool stamp=fx==111&&windowCase&&px.x>1362.&&px.y>338.&&px.y<446.;
    bool ticket=fx==187&&windowCase&&abs(p.y-.052)<.047&&abs(p.z-.311)<.018;
    if(biscuit||stamp||ticket){
      // Cards, sleeves and shelf labels absorb ink. Keep clear-coated
      // tins below the hall shader's matte paper cutoff at .26.
      power=0.;
      float paper=smoothstep(.14,.8,luminance(base));
      rough=tinPrint?.193+.061*grainBox.r:.763+.093*paper+.073*grainBox.g;
      base*=vec3(.784,.738,.676)*(.942+.106*grainBox.a);
      slope=(tinPrint?.018:.069)*(grainBox.ag-.5);
      if(biscuit){
        vec2 uvBox=(mod(px,256.)-4.)/248.;
        vec2 edge=.5-abs(uvBox-.5);
        float border=min(edge.x,edge.y);
        bool poster=abs(p.z+.443)<.014&&p.y>.79;
        if(windowCase&&!tinPrint){
          vec2 fibre;
          float finish;
          vec3 kraft=bakerySurface(vec2(1.),uvBox*vec2(.81,.98)+.82*face,fibre,finish);
          base*=.88+.35*kraft.g;
          slope+=.54*fibre;
          rough=mix(rough,finish,.48);
        }
        shade*=.67+.33*smoothstep(.0,poster?.016:.054,border);
        if(p.z< -1.9){
          // A mix of faded and fresh cartons against the rear wall.
          float fade=smoothstep(.22,.73,.72*grainBox.b+.28*grainBox.r);
          base=mix(base,vec3(luminance(base))*.88,.33*fade);
          shade*=(1.-.24*fade)*(.56+.44*smoothstep(.0,.31,1.-uvBox.y));
        }
        if(poster){
          // The narrow brass surround shades the top and side edges.
          float frame=min(edge.x,uvBox.y);
          shade*=(.85+.15*grainBox.g)*(.81+.19*smoothstep(.0,.052,frame));
          slope+=.046*(grainBox.rb-.5);
        }
      }
    }
  }else if(id==3&&abs(point.z+48.471)<.001&&N.z>.97){
    // The two 123 x 42 mm paper tickets pinned to each rear bread
    // rail share the same franc numerals as the foreground trays.
    float rail=mod(p.x,1.99825)-.999125;
    if(abs(abs(rail)-.53522)<.062){
      vec2 label=.79*st-vec2(.0615,.021);
      float digit=rail<0.?51.:83.;
      vec2 origin=vec2(label.x>0.?128.:digit,70.);
      vec2 uv=vec2(label.x-.012*sign(label.x),-label.y)/vec2(.022,.028)+.5;
      vec2 pixel=origin+vec2(1024.,1198.)+uv*vec2(32.,40.);
      if(all(lessThan(abs(uv-.5),vec2(.5))))
        base=textureGrad(deckPrint,vec2(pixel.x/2048.,1.-pixel.y/1472.),dx*vec2(.56,.76),dy*vec2(.56,.76)).rgb;
      shade*=.63+.12*grainBox.b;
      rough=.89;
    }
  }else if(id==3&&windowCase&&goods==2.){
    vec3 kraft=bakerySurface(vec2(1.),st*3.23+.93*face,slope,rough);
    base=tint.rgb*(.43+.75*kraft);
  }else if(id==6&&point.y>2.435&&abs(bay)<.5*span-.055){
    // Taped vertical seams follow the alternately dyed cotton panels.
    vec2 cloth=.58*st;
    float width=(span-.119)/floor(span/.168);
    float seam=1.-smoothstep(.0007,.004,min(cloth.x,width-cloth.x));
    float roll=smoothstep(.241,.287,cloth.y);
    shade*=(.82+.12*grainBox.a-.21*seam)*(.76+.24*roll);
    slope+=vec2(.059*sign(.5*width-cloth.x)*seam,.078*roll);
    rough=.895;
  }
  base*=shade;
}
`,br=`// Luggage window. UVs follow the actual cut pieces, with the shell
// height fitted to the 234 mm pattern even on the smaller vanity case.
if(fx>=230&&fx<=234){
  vec2 pixel=abs(dx)+abs(dy);
  float scale=max(pixel.x,pixel.y);
  vec4 hide=textureGrad(noiseMap,st*2.37,dx*2.37,dy*2.37);
  if(fx==230||fx==231||(fx==234&&id==27)){
    bool belt=fx==231;
    float across=belt?st.x:st.y;
    float edge=belt?.023-abs(across-.023):fx==230?.117-abs(across-.117):.1;
    float worn=1.-smoothstep(.002,belt?.011:.032,edge);
    vec4 tooth=textureGrad(noiseMap,st*7.3+.016*hide.rg,dx*7.3,dy*7.3);
    float rub=smoothstep(.53,.76,.53*hide.g+.47*tooth.a);
    float pit=smoothstep(.57,.83,.68*tooth.a+.32*hide.a);
    // Dye wears away on the turned corners, wax accumulates in the
    // embossed grain. Preserve the colour difference between the hides.
    base*=.94+.29*(hide.r-.5)+.17*(hide.a-.5)-.29*pit-.14*worn;
    base=mix(base,vec3(.46,.234,.105),.46*worn*rub);
    rough=.56+.17*pit-.079*rub+.12*worn*rub;
    slope+=.17*(tooth.ag-.5)+.063*(hide.ga-.5);
    // Taper the linen lockstitch into dark awl holes. As the pitch
    // becomes unresolved, integrate the flax into a thin, faint line.
    float seam=edge-(belt?.0046:.029);
    float along=belt?st.y:st.x;
    float pitch=fract(along/.0068)-.5;
    float crisp=1.-smoothstep(.001,.0048,scale);
    float width=.0009+.6*(belt?pixel.x:pixel.y);
    float channel=1.-smoothstep(.0007,.0026+width,abs(seam));
    float stitch=(1.-smoothstep(.0,width,abs(seam+.00061*pitch*crisp)))*
      min(1.,.00147/width)*mix(.64,1.-smoothstep(.27,.44,abs(pitch)),crisp);
    float hold=1.-smoothstep(.003,.014,scale);
    base*=1.-.49*channel*hold;
    base=mix(base,vec3(.625,.401,.184),stitch*hold*(belt?.85:.58));
    vec2 crossSeam=belt?vec2(1.,0.):vec2(0.,1.);
    slope+=crossSeam*sign(seam)*(.17*stitch-.09*channel)*hold;
  }else if(fx==233){
    // The stamped parts keep a warmer polished ridge around the
    // hand-worn flats, with dark islands where the lacquer has lifted.
    float oxide=smoothstep(.59,.83,hide.g*.72+hide.a*.28);
    base*=vec3(.93,.855,.77)+.22*(hide.r-.5)-oxide*vec3(.51,.32,.17);
    rough=.305+.18*oxide+.104*(hide.a-.5);
    metal=.79-.42*oxide;
    slope+=.055*(hide.ag-.5);
  }else{
    // Bias-cut satin catches a soft grazing light on the gathers.
    // The insert carries a shallow quilted lozenge, not a printed grid.
    float rim=square(1.-nv);
    float fine=1.-smoothstep(.002,.009,scale);
    if(fx==232){
      vec2 bias=vec2(st.x+st.y,st.x-st.y)/.061;
      vec2 facet=fract(bias+.5)-.5;
      vec2 tuck=1.-smoothstep(vec2(.0),vec2(.106),abs(facet));
      float quilt=(tuck.x+tuck.y)*(.49+.51*fine);
      base*=.96+.14*(hide.g-.5)-.118*quilt;
      base+=sqrt(base)*(.173*rim+.06*hide.a);
      slope+=.12*vec2(facet.x+facet.y,facet.x-facet.y)*fine;
      rough=.59+.09*quilt+.09*(hide.a-.5);
    }else{
      // Two knitted bands follow the turn of the cotton at the fold.
      // Pick up the same cream yarn on the tips of the polo collar.
      float fold=id==23?min(st.y,.644-st.y):st.y;
      float trim=id==23?min(abs(fold-.046)-.005,abs(fold-.061)-.0018):abs(fold-.005)-.0019;
      float aa=.00052+.57*pixel.y;
      float stripe=(1.-smoothstep(-aa,aa,trim))*(1.-smoothstep(.008,.035,scale));
      base=mix(base,vec3(.69,.599,.449),.81*stripe);
      base*=.98+.21*(hide.a-.5)+.14*(hide.b-.5);
      base+=sqrt(base)*.134*rim;
      slope+=.087*(hide.ag-.5);
      rough=.795;
    }
  }
}
`,yr=`// Artwork is shared with the opposite arcade. The cabinet face has the
// original atlas UVs on the curved tube, so no extra mesh or frame upload
// is needed for the running attract loop.
float ressacSignal(){
  return max(band(mod(sequenceTime,17.83)-10.85,1.28,.12),smoothstep(.11,.67,flash));
}
vec3 ressacGlass(vec2 atlasUV,vec3 printColor){
  vec2 uv=(atlasUV-CRT_RECT.xy)/CRT_RECT.zw;
  if(max(abs(uv.x-.5),abs(uv.y-.5))>.501)return printColor;
  vec2 footprint=fwidth(uv);
  float t=floor(sequenceTime*50.)*.02;
  float cycle=mod(t,17.83);
  // The distant rack momentarily bleeds into the cabinet. The first
  // lightning pulse unseats vertical hold on this tube as well.
  float feed=ressacSignal();
  float splice=max(band(abs(cycle-10.85)-1.33,.017,.132),smoothstep(.24,.81,flash));
  float line=floor(240.*uv.y);
  float jitter=signalNoise(vec2(line,mod(floor(t*50.),293.)))-.5;
  float roll=band(fract(uv.y+t*2.)-.5,.048,.087)*splice;
  vec2 q=uv+vec2((.0008+.039*roll)*jitter-.042*roll,0.);
  vec2 pixel=floor(q*vec2(288.,224.))+.5;
  vec2 p=pixel/vec2(288.,224.);
  // The distant coast, a flickering port and paired buoys run at
  // separate parallax speeds. The copper sun is reflected row by row.
  float gap=.465-p.y;
  float radius=length((p-vec2(.5,.469))*vec2(1.22,1.));
  vec3 picture=mix(vec3(.58,.117,.236),vec3(.019,.023,.105),smoothstep(.0,.41,-gap));
  picture+=printColor*mix(.16,.62,smoothstep(.01,.32,-gap));
  picture+=vec3(.64,.074,.025)*exp(-9.*radius);
  if(radius<.143){
    float cut=step(.135+max(0.,gap+.127)*1.73,fract(pixel.y/4.));
    picture=mix(picture,vec3(1.,.353+.523*(-gap),.152),cut);
  }
  float h=p.x+floor(t*3.)/288.;
  float hills=.045+.018*sin(31.*h)+.012*sin(83.*h)+.009*sin(136.*h);
  hills*=smoothstep(.076,.36,abs(p.x-.5));
  if(-gap<hills){
    picture=vec3(.052,.034,.123);
    if(-gap<.026&&fract(pixel.x*.28)<.36&&signalNoise(pixel)>.882)picture+=vec3(1.,.54,.22);
  }
  if(gap>0.){
    float reach=.45/(gap+.014);
    float ripple=signalNoise(vec2(line,floor(t*7.+line*.47)));
    float shear=sin(line*.73+t*2.)*.019+sin(line*.279-t*1.7)*.024;
    float track=(p.x-.5)+gap*.136*sin(.886*t+reach*.62);
    float water=sin(reach*9.+t*5.6+shear*15.)*.5+.5;
    picture=mix(vec3(.009,.058,.138),vec3(.033,.264,.404),water*.64+.35*ripple);
    float path=abs(track+shear*(1.+ripple*2.));
    if(path<.078+.048*ripple)picture+=vec3(.82,.264,.021)*(.39+.65*water);
    if(abs(abs(track)-gap*.853)<gap*.074+.003){
      float buoy=step(.47,fract(reach*1.63+t*2.12));
      picture=mix(vec3(1.,.054,.012),vec3(.68,.96,1.),buoy);
    }
  }
  vec2 title=(p-vec2(.5,.754+.013*sin(2.6*t)))/vec2(.892,.221)+.5;
  if(max(abs(title.x-.5),abs(title.y-.5))<.5){
    vec3 ink=textureLod(storePrint,TITLE_RECT.xy+TITLE_RECT.zw*title,0.).rgb;
    float lit=smoothstep(.072,.49,max(ink.r,max(ink.g,ink.b)));
    picture=mix(picture,ink*vec3(2.39,2.34,2.19),lit);
  }
  vec2 coin=(p-vec2(.5,.174))/vec2(.306,.135)+.5;
  if(max(abs(coin.x-.5),abs(coin.y-.5))<.5){
    vec3 text=textureLod(storePrint,COIN_RECT.xy+COIN_RECT.zw*coin,.25).rgb;
    picture=text*(.78+.37*sin(4.*t));
  }
  if(feed>.001){
    vec3 live=poolFeed(0.,q,dFdx(uv),dFdy(uv),.0021);
    picture=mix(picture,1.33*live*live,feed);
  }
  float noise=signalNoise(pixel+mod(t*50.,251.));
  picture=mix(picture,vec3(noise*noise),roll*.7+splice*.14);
  // Thin slot mask at arm's length, spatially integrated from the door.
  vec2 resolved=1.-smoothstep(vec2(.0009),vec2(.0041),footprint);
  picture*=1.+.234*resolved.y*sin(1507.964*uv.y);
  picture*=1.+.153*resolved.x*cos(uv.x*1809.56+vec3(0.,2.094,4.188));
  float edge=1.-.87*dot(q-.5,q-.5);
  return (.012+picture)*edge*(.62+.025*jitter+.01*noise);
}
`,{sin:oo,cos:so}=Math,Qe=[[-8.291,-.419],[-8.171,-.265],[-8.84,-1.08],[-8.577,-.917]],ro=[-1.234,-1.654],wr=`
void deckPose(int id,inout vec3 p,inout vec3 n,float t,float tempest,float opening,float level){
  if(id==90){
    // The wet trailing end follows the sheet of water round the feet
    // of the ladder. Pin the gathered top well above the moving hem.
    float side=p.z< -1.233?-1.:1.;
    float loose=1.-smoothstep(.045,.64,p.y);
    float bias=t*2.38-6.6*p.y+3.2*p.x;
    float wind=(.08+.92*tempest)*loose;
    float gust=.56*sin(bias)+.32*sin(bias*1.73)+.12*cos(7.2*t-11.3*p.x);
    float pull=0.;
    if(p.y<.28){
      vec4 flow=textureLod(waveMap,(p.xz+vec2(24.5,46.))/vec2(41.,66.),0.);
      pull=smoothstep(-.12,.113,level+flow.x-p.y);
      p.xz+=vec2(-.095,.042)*pull+.039*pull*clamp(flow.yz,-.6,.6);
      p.y+=.011*(1.+gust)*pull;
    }
    p.x-=.039*wind*(.68+.5*gust);
    p.z+=.026*wind*gust;
    // The post and its wider socket part the two ends under a surge.
    // Preserve the original side of the rail, even if a wave would
    // have pulled the vertex all the way through to the opposite side.
    if(p.y<.59){
      float radius=.037+.058*(1.-smoothstep(.009,.048,p.y));
      float envelope=radius*(1.-smoothstep(0.,.12+radius,abs(p.x+8.272)));
      float overlap=envelope-(p.z+1.233)*side;
      p.z+=.5*side*(overlap+sqrt(overlap*overlap+.000016));
    }
    n.y+=.089*wind*cos(bias)*n.z;
    n=normalize(n);
    return;
  }
  if(id<91||id>94)return;
  float f=float(id)-91.;
  vec2 center=id==91?vec2(${Qe[0]}):id==92?vec2(${Qe[1]}):
              id==93?vec2(${Qe[2]}):vec2(${Qe[3]});
  vec2 span=vec2(41.,66.);
  vec2 uv=(center+vec2(24.5,46.))/span;
  vec4 water=textureLod(waveMap,uv,0.);
  float afloat=smoothstep(.01,.104,level+clamp(water.x,-.023,.04));
  float phase=t*2.31+f*2.;
  float angle=afloat*(.226*sin(t*.93+f*2.4)+.24*f-.31);
  mat2 spin=mat2(cos(angle),sin(angle),-sin(angle),cos(angle));
  n.xz=spin*n.xz;
  vec2 drift=id==91?vec2(.22,.167):id==92?vec2(.43,.357):
             id==93?vec2(.117,.256):vec2(.385,.335);
  drift+=.066*clamp(water.yz,-.52,.52)+vec2(.043*cos(t+f),.027*sin(t*.91+f));
  uv+=afloat*drift/span;
  p.xz=spin*(p.xz-center);
  float offset;
  if(id<=92){
    vec2 halfStep=vec2(.098,0.)/span;
    float a=textureLod(waveMap,uv-halfStep,0.).x;
    float b=textureLod(waveMap,uv+halfStep,0.).x;
    float rise=level+.5*(a+b)-.014;
    float pitch=clamp((b-a)*5.,-.36,.36)*smoothstep(0.,.052,rise);
    mat2 tilt=mat2(cos(pitch),sin(pitch),-sin(pitch),cos(pitch));
    p.xy=tilt*p.xy;
    n.xy=tilt*n.xy;
    offset=max(0.,rise);
  }else offset=max(0.,level+textureLod(waveMap,uv,0.).x-.054);
  p.xz+=center+afloat*drift;
  p.y+=offset+.003*afloat*sin(phase);
}
`,zr=`
float gearSilhouette(vec3 p,vec3 l,vec3 radius){
  vec3 v=normalize(l/radius);
  vec3 q=p/radius;
  return length(q-v*max(0.,dot(v,q)));
}
float deckShade(vec3 p,vec3 l){
  if(poolLevel>=.029||abs(p.x+8.48)>.62||abs(p.z+.66)>.83)return 1.;
  float r=2.;
  ${ro.map((e,t)=>`{
    vec2 sole=vec2(${oo(e).toFixed(6)},${so(e).toFixed(6)});
    vec2 lateral=vec2(sole.y,-sole.x);
    vec2 delta=vec2(${Qe[t]})-p.xz;
    vec3 v=vec3(dot(l.xz,lateral),l.y,dot(l.xz,sole));
    vec3 q=vec3(dot(delta,lateral),.015,dot(delta,sole));
    r=min(r,gearSilhouette(q,v,vec3(.055,.015,.141)));
    r=min(r,gearSilhouette(q+vec3(0.,.012,-.047),v,vec3(.058,.054,.051)));
  }`).join("")}
  r=min(r,gearSilhouette(vec3(vec2(${Qe[2]})-p.xz,.043),l.xzy,vec3(.043)));
  r=min(r,gearSilhouette(vec3(vec2(${Qe[3]})-p.xz,.042),l.xzy,vec3(.042)));
  return mix(smoothstep(.9,1.1,r),1.,smoothstep(-.012,.029,poolLevel));
}
`,kr=`
// Loose objects are excluded from the static contact chart. Keep the
// short contact shadow on dry tiles only, before they start to float.
if(concourse&&poolLevel<.028&&abs(point.x+8.48)<.53&&abs(point.z+.81)<.81){
  float gapToFoot=.5;
  ${ro.map((e,t)=>`{
    vec2 delta=point.xz-vec2(${Qe[t]});
    vec2 sole=vec2(${oo(e).toFixed(6)},${so(e).toFixed(6)});
    float along=dot(delta,sole);
    gapToFoot=min(gapToFoot,length(delta-sole*clamp(along,-.074,.08))-.049+.055*along);
  }`).join("")}
  float fruit=min(length(point.xz-vec2(${Qe[2]})),length(point.xz-vec2(${Qe[3]})));
  float cloth=length((point.xz+vec2(8.31,1.381))*vec2(.64,1.));
  float shadow=max(.68*(1.-smoothstep(-.013,.036,gapToFoot)),.81*(1.-smoothstep(.007,.057,fruit)));
  shadow=max(shadow,.64*(1.-smoothstep(.039,.156,cloth)))*(1.-smoothstep(-.018,.028,poolLevel));
  base*=1.-shadow;
  rough+=.24*shadow;
}
if(id==22&&abs(point.x+8.8)<.64&&abs(point.z+1.3)<.65){
  // Pick out the oil glands only when the fruit is close enough.
  // A broad green/gold blush remains visible across the deck.
  vec4 rind=texture(noiseMap,st*.52);
  vec4 pores=texture(noiseMap,st*.194);
  float unripe=smoothstep(.42,.91,.35*rind.g+.65*st.y*1.57);
  float pits=smoothstep(.62,.87,pores.b);
  base=tint.rgb*mix(vec3(.93,.64,.41),vec3(.97,1.13,.69),unripe)*
    (.908+.132*rind.r-.16*pits);
  slope=.117*(pores.ra-.5);
  rough=.497+.161*pits+.116*(rind.g-.5);
}
if(fx==181){
  // Small picks in the header and paired woven borders. Keep the
  // coarse terry loops out of the smoother, compressed header.
  vec2 cloth=.319*st;
  float hem=abs(cloth.y);
  float pixel=max(.0001,fwidth(hem));
  float weave=max(promLine(hem-.871,.011,pixel),promLine(hem-.902,.005,pixel));
  float pick=max(promLine(hem-.849,.002,pixel),promLine(hem-.967,.002,pixel));
  float border=id==23?max(weave,.73*pick):0.;
  vec4 yarn=texture(noiseMap,vec2(.51,.42)*st);
  vec4 cotton=texture(noiseMap,.093*st+.008*yarn.ra);
  vec4 twist=texture(noiseMap,mat2(.93,-.58,.44,.84)*st+.012*yarn.aa);
  float tuft=smoothstep(.303,.69,.68*twist.a+.32*yarn.a);
  float windrow=.64*tuft+.36*yarn.a;
  float soaked=1.-smoothstep(.016,.144,point.y-max(.0,poolLevel)+.108*(cotton.g-.52));
  soaked=max(soaked,.49*storm*smoothstep(.29,.76,cotton.a));
  float pile=id==23?1.-.78*border:.32;
  float fuzz=square(1.-nv)*pile;
  float transmission=pow(max(0.,dot(-sun,V)),4.)*mains;
  vec3 dye=mix(tint.rgb,vec3(.96,.669,.274),border);
  base*=dye/max(vec3(.005),tint.rgb);
  base*=vec3(.96,1.12,1.04)*(1.+(.22+.95*pile)*(windrow-.5));
  base+=dye*vec3(1.,.94,.75)*(.36*fuzz+.091*transmission)*(1.-.67*soaked);
  base*=tint.a*(1.-.46*soaked);
  slope=slope*(.32+.82*pile)+pile*(vec2(yarn.a,twist.a)-.5)*1.04;
  rough=mix(.91,.635,soaked)+.129*(windrow-.5)-.045*border;
}
if(fx==182){
  vec2 face=abs(N.y)>.68?point.xz:abs(N.x)>.68?point.zy:point.xy;
  vec4 sand=texture(noiseMap,face*1.86);
  vec4 chalk=texture(noiseMap,face*.176+.011*sand.ga);
  // The casting traps tiny pockets of air. Scatter larger ones on
  // the struck lip and antialias each against the fragment footprint.
  vec2 casting=face*38.;
  vec4 aggregate=textureLod(noiseMap,mat2(.39,.67,.24,.173)*floor(casting),0.);
  vec2 pore=fract(casting)-.5+.53*(aggregate.ra-.5);
  float radius=.029+.187*aggregate.b;
  float px=max(.001,length(fwidth(casting)));
  float dist=length(pore*vec2(.9,1.16))+.093*(sand.a-.5);
  float pit=(1.-smoothstep(radius-.48*px,radius+.48*px,dist))*min(1.,3.14*square(radius/px));
  pit*=smoothstep(.51,.726,aggregate.g+.12*step(.435,point.y));
  float missing=max(pit,smoothstep(.625,.815,.24*chalk.g+.24*sand.r+.52*sand.a));
  if(id==26){
    // The enamel stencils wear through on the high spots of the casting.
    base=mix(base,vec3(.39,.327,.21),.63*missing);
    rough=.49+.23*missing+.106*(sand.g-.5);
  }else{
    float y=point.y;
    float run=texture(noiseMap,vec2(1.42,.097)*face+.012*chalk.bg).g;
    float tide=1.-smoothstep(.024,.109,y-.053*chalk.g-.018*sand.g);
    float ridge=1.-smoothstep(.002,.014,abs(y-.076-.046*(chalk.r-.52)-.03*sand.a));
    float bleed=smoothstep(.34,.435,y)*(1.-smoothstep(.451,.482,y));
    float grime=clamp(.57*tide+.73*run*bleed+.183*run,0.,1.);
    float slick=smoothstep(.527-.14*storm,.724,.52*run+.48*chalk.r+.064*tide);
    float flint=smoothstep(.58,.814,.38*chalk.a+.62*sand.g);
    vec3 exposed=mix(vec3(.067,.048,.031),vec3(.297,.27,.212),sand.b);
    base=mix(base,exposed,max(missing,.53*flint));
    base*=mix(vec3(1.),vec3(.494,.429,.375),grime);
    base*=tint.a*(1.+.222*ridge-.18*slick+.18*(chalk.g-.5)+.39*(sand.a-.5)-.51*pit);
    slope+=.25*(sand.ra-.5)*(.65+missing)-pore*pit*2.6;
    rough=mix(.59+.135*missing+.16*(sand.g-.5),.207,slick);
    // Separate interrupted trickles from the poolside lip. A bead heads
    // each darker streak, then rolls under the overhang and out of sight.
    if(y>.426&&abs(N.y)<.68&&breachAge>1.72){
      float channel=face.x*47.;
      vec4 seed=textureLod(noiseMap,vec2(.196,.337)*floor(channel),0.);
      float head=.566-.158*fract(seed.b+time*(.59+.92*seed.g));
      float dripX=(fract(channel)-.5+.54*(seed.r-.5))*.02128+.0024*(run-.5);
      float tip=length(vec2(dripX,.46*(y-head)));
      float trace=promLine(dripX,.0013,max(.0001,fwidth(face.x)))*smoothstep(0.,.008,y-head);
      float bead=1.-smoothstep(.001,.0046,tip);
      float reach=smoothstep(1.72,5.9,breachAge)*smoothstep(.27,.69,seed.a);
      base*=1.-.32*trace*reach;
      rough=mix(rough,.111,reach*max(bead,.68*trace));
      slope+=132.*reach*bead*vec2(dripX,.39*(y-head));
    }
  }
}
if(fx==183){
  // Bare feet have burnished a pair of oval patches into the diamond
  // mat. The polished rubber stays visible between individual wet spots.
  vec2 pad=vec2(fract(point.x*.4)*2.5-1.25,point.z-.235);
  vec2 grid=vec2(pad.x-pad.y,pad.x+pad.y)*89.;
  float resolve=1.-smoothstep(.21,.88,length(fwidth(grid)));
  vec2 cell=fract(grid)-.5;
  float d=max(abs(cell.x),abs(cell.y));
  float field=1.-smoothstep(.24,.426,d);
  vec4 abrasive=texture(noiseMap,point.xz*1.65);
  vec4 soil=texture(noiseMap,.25*point.xz+.009*abrasive.rg);
  vec2 pressure=vec2(abs(pad.x)-.107,(pad.y+.064)*.59);
  float wear=1.-smoothstep(.006,.142,length(pressure)+.07*(soil.g-.39));
  float water=smoothstep(.551-.166*storm,.758,.72*soil.a+.28*abrasive.g);
  vec2 crest=abs(cell.x)>abs(cell.y)?vec2(1.,-1.)*sign(cell.x):vec2(1.)*sign(cell.y);
  N=normalize(N+vec3(crest.x,0.,crest.y)*(.27-.135*wear)*resolve*field*(1.-field)*4.);
  slope+=.39*(abrasive.ga-.5)*(1.-.52*wear);
  base*=.56+.88*abrasive.a+.41*(field-.5)*resolve-.137*wear-.18*water;
  rough=.582+.17*(abrasive.b-.5)-.109*wear+.102*(field-.5)*resolve-.242*water;
  // Pinned splash from before the storm. The rain shader takes over
  // when the roof gives way, so the two sets of normals never stack.
  vec2 at=point.xz*39.;
  vec4 seed=textureLod(noiseMap,mat2(.27,.597,.281,.511)*floor(at),0.);
  vec2 p=fract(at)-.5+.54*(seed.rb-.5);
  float r=.061+.179*seed.a;
  float px=max(.001,length(fwidth(at)));
  float bead=(1.-smoothstep(r-.52*px,r+.52*px,length(p)))*smoothstep(.32,.64,seed.g);
  bead*=min(1.,3.14*square(r/px));
  float shape=bead*(1.-smoothstep(1.72,5.2,breachAge));
  N=normalize(N+vec3(p.x,0.,p.y)*shape/r);
  base*=1.-.37*bead;
  rough=mix(rough,.092,bead);
}
if(fx==184){
  // Keep the handrail continuous through the UV seam at its crown.
  vec2 grain=vec2(.55*point.x+.39*point.z,.19*point.y-.16*point.x);
  vec4 salt=texture(noiseMap,grain);
  vec4 beads=texture(noiseMap,point.xz*1.74+.92*point.y+.005*salt.rg);
  float scale=1.-smoothstep(.009,.061,abs(point.y+.075)+.024*(salt.r-.5));
  float shoe=1.-smoothstep(.007,.044,abs(point.y-.039));
  float deposit=max(scale,shoe)*(.64+.36*salt.g);
  float thumb=smoothstep(.5,.803,.73*salt.g+.27*beads.g)*smoothstep(.09,.65,point.y);
  float drop=smoothstep(.662,.851,beads.a+.079*storm);
  base*=mix(vec3(.923,.944,.945),vec3(.56,.487,.38),deposit)*(1.-.092*thumb);
  metal*=1.-.53*deposit;
  rough=mat.y/255.+.126*thumb+.186*deposit+.069*(beads.r-.5)-.044*drop;
  slope=.42*slope+drop*.44*(beads.rg-.5);
}
if(fx==185||fx==186){
  // The footbed is polished in two patches. Fine raised grip bars
  // survive on the insole around the heel and the uncompressed arch.
  vec4 grit=texture(noiseMap,st*2.24);
  vec4 rubber=texture(noiseMap,st*vec2(.31,.62)+.006*grit.ag);
  float scuff=smoothstep(.535,.82,.64*rubber.g+.36*grit.r);
  float damp=smoothstep(.52,.77,.83*rubber.a+.17*grit.g+.179*storm);
  rough=mat.y/255.+.139*(grit.a-.5)+.092*scuff;
  if(fx==186){
    float x=st.x-.044,px=max(.0001,fwidth(x));
    float rib=max(promLine(x,.0052,px),promLine(abs(x)-.0242,.0052,px));
    float seam=promLine(abs(x)-.038,.00068,px);
    float thread=promLine((fract(st.y*195.)-.5)*.00513,.00147,max(.0001,fwidth(st.y)));
    float ink=rib*(1.-.82*scuff);
    base=mix(base,vec3(.652,.634,.512)*(.69+.51*grit.a),ink);
    base*=1.-seam*(.76-1.56*thread);
    rough+=.078*ink;
  }else if(mat.y<153.){
    vec2 footprint=vec2(min(abs(st.x-.067),abs(st.x-.224)),st.y)*vec2(19.,24.);
    float used=1.-smoothstep(.35,.95,length(footprint)+.27*(rubber.g-.5));
    float ribs=165.*(st.x+1.26*st.y*st.y);
    float edge=smoothstep(.022,.049,abs(st.y));
    float crisp=1.-smoothstep(.23,.77,fwidth(ribs));
    float grip=crisp*(1.-edge)*(1.-.68*used);
    slope.x+=.32*sin(6.283185*ribs)*grip;
    base*=(1.-.22*used)*(.97+.114*grip*cos(6.283185*ribs));
    rough+=.08*edge-.072*used;
  }
  base=(base+scuff*vec3(.039,.033,.028))*tint.a*(.89+.22*grit.b-.29*damp);
  slope+=.14*(grit.rb-.5);
  rough=clamp(rough-.217*damp,.24,.88);
}
`,Ue=`uniform highp sampler3D delugeField;
uniform sampler2D delugeDeck;
uniform bool delugeBaked;
uniform sampler2D delugeAtlas;
uniform bool delugeHasReflection;

// Six cosine-weighted lobes. RGB stores irradiance/pi through the reversible
// shoulder in gi.cpp. Alpha tracks just the energy entering through the roof,
// so lightning doesn't turn on any of the electrically isolated fixtures.
vec3 delugeDecode(vec4 s,float pulse){
  vec3 c=s.rgb*s.rgb;
  vec3 radiance=.5*c/(1.-.875*c);
  return radiance+pulse*s.a*s.a*vec3(.49,.68,1.24);
}
vec3 delugeLobes(vec3 uv,vec3 n,float offset,float pulse){
  vec3 side=.5*step(n,vec3(0.));
  vec3 w=n*n;
  // Flat tiles, piers, spray and the water fallback are frequently
  // axis-aligned. Skip two trilinear lookups when their weights vanish.
  if(max(max(w.x,w.y),w.z)>.99999){
    vec3 dominant=step(vec3(.99999),w);
    vec2 shift=vec2(dot(side,dominant),offset+(dominant.y+2.*dominant.z)/6.);
    return delugeDecode(textureLod(delugeField,uv+vec3(shift,.0),.0),pulse);
  }
  vec4 a=textureLod(delugeField,uv+vec3(side.x,offset,0.),0.);
  vec4 b=textureLod(delugeField,uv+vec3(side.y,offset+1./6.,0.),0.);
  vec4 c=textureLod(delugeField,uv+vec3(side.z,offset+2./6.,0.),0.);
  return w.x*delugeDecode(a,pulse)+w.y*delugeDecode(b,pulse)+w.z*delugeDecode(c,pulse);
}
vec3 delugeSampleGrid(vec3 grid,vec3 n,float weather,float pulse){
  vec3 uv=(clamp(grid,vec3(0.),vec3(93.,37.,139.))+.5)/vec3(188.,228.,140.);
  vec3 light=vec3(0.);
  if(weather<1.)light+=(1.-weather)*delugeLobes(uv,n,0.,pulse);
  if(weather>0.)light+=weather*delugeLobes(uv,n,.5,pulse);
  return light;
}
vec3 delugeGI(vec3 p,vec3 n,float weather,float pulse){
  if(!delugeBaked)return mix(vec3(.224,.191,.163),vec3(.023,.033,.051),weather)+pulse*vec3(.13,.19,.36);
  // Don't filter through the deck, through a balcony slab, or across the
  // supermarket's retaining walls. The two floor apertures remain continuous.
  vec3 q=p+n*vec3(.26,.28,.26);
  bool tank=abs(q.x)<7.5&&abs(q.z+12.5)<12.5;
  bool shop=q.x>=7.5&&abs(q.z+10.5)<6.5;
  bool wet=q.y<-.07&&(tank||shop);
  bool hall=abs(q.x+4.)<14.5&&abs(q.z+15.5)<24.5;
  float y;
  if(wet){
    bool port=abs(q.z+10.5)<2.5;
    if(shop){
      q.z=clamp(q.z,-16.75,-4.25);
      q.x=clamp(q.x,port?7.5:7.75,21.75);
    }else{
      q.x=clamp(q.x,-7.25,port?7.5:7.25);
      q.z=clamp(q.z,-24.75,-.25);
    }
    y=clamp((q.y+3.4)*2.,0.,6.);
    if(shop&&q.y>-.9)y=5.+clamp((q.y+.9)/.26,0.,1.);
    if(tank&&q.y>-.4)y=6.+(q.y+.4)/.55;
  }else{
    if(q.y>4.8||q.z<=15.){
      q.x=min(q.x,16.25);
      if(abs(q.x+8.)>1.8||q.y>3.2)q.z=min(14.75,q.z);
    }else{
      q.x=clamp(q.x,-12.25,-3.75);
      if(abs(q.x+8.)>1.8||q.y>3.2)q.z=max(15.25,q.z);
      q.y=min(q.y,3.75);
    }
    y=q.y<4.78?7.+clamp((q.y-.15)/.6,0.,7.):
      q.y<9.78?15.+clamp((q.y-5.15)/.6,0.,7.):23.+clamp((q.y-10.15)/.7,0.,14.);
    if(q.y>10.85){
      // The ceiling over the second gallery is just below the spring
      // line. Keep out-of-room probes out of the trilinear footprint.
      if(!hall)y=24.;
      else q.xz=clamp(q.xz,vec2(-18.25,-39.75),vec2(10.25,8.75));
    }
    if(hall&&q.y>4.35&&q.y<5.15)y=14.+(q.y-4.35)/.8;
    if(hall&&q.y>9.35&&q.y<10.15)y=22.+(q.y-9.35)/.8;
    if(tank&&q.y<.15)y=6.+(q.y+.4)/.55;
  }
  vec3 grid=vec3((q.x+24.25)*2.,y,(q.z+45.75)*2.);
  return delugeSampleGrid(grid,n,weather,pulse);
}

// Inverse of displayPosition in tools/deluge/gi.cpp. Select the wall
// before biasing the receiver so the normal cannot change the lease at
// a corner. Keep the two floors and the south arcade on separate rows.
vec3 delugeShopGI(vec3 p,vec3 n,float weather,float pulse){
  vec2 rel=p.xz+vec2(4.,15.5);
  vec2 inset=abs(rel)-vec2(20.5,30.5);
  float d=max(inset.x,inset.y);
  float storey=step(4.67,p.y);
  float h=p.y-5.*storey;
  vec3 edge=vec3(clamp(p.x,-24.25,16.25),p.y,clamp(p.z,-45.75,14.75));
  if(!delugeBaked)return delugeGI(edge,n,weather,pulse)*(1.-.54*smoothstep(.05,2.93,d));
  float interior=smoothstep(-.25,.13,d)*(1.-smoothstep(2.84,3.04,h));
  if(interior==0.)return delugeGI(edge,n,weather,pulse);
  bool side=inset.x>inset.y;
  float wall=sign(side?rel.x:rel.y);
  vec3 q=p+.16*n;
  float depth=d+.16*wall*(side?n.x:n.z);
  float x=82.+6.*step(0.,wall)+clamp((depth-.065)*2.,0.,5.);
  float y=(side?7.:21.)+7.*storey+clamp((h+.16*n.y-.17)/.42,0.,6.);
  float z=side?clamp((q.z+45.75)*2.,0.,121.):clamp((q.x+24.25)*2.,0.,81.);
  vec3 light=delugeSampleGrid(vec3(x,y,z),n,weather,pulse);
  if(interior<1.)light=mix(delugeGI(edge,n,weather,pulse),light,interior);
  return light;
}

// Three by four radiance captures per floor, two submerged 3 × 3 grids
// and a 2 × 3 arcade. Each has its own GGX chain to the right, with the
// complete reserve-power layout in the lower half of the same atlas.
vec3 delugeRadiance(vec4 value,float pulse){
  vec3 c=value.rgb*value.rgb;
  return 1.6*c/(1.-.9375*c)+pulse*value.a*value.a*vec3(1.07,1.48,2.70);
}
vec3 delugeAtlasLevel(vec2 base,vec2 oct,float size,float weather,float pulse){
  vec2 chart=size>100.?vec2(0.):vec2(112.,112.-2.*size);
  vec2 uv=(base+chart+.5+oct*(size-1.))/vec2(textureSize(delugeAtlas,0));
  vec3 value=vec3(0.);
  if(weather<1.)value=(1.-weather)*delugeRadiance(textureLod(delugeAtlas,uv,0.),pulse);
  if(weather>0.)value+=weather*delugeRadiance(textureLod(delugeAtlas,uv+vec2(0.,.5),0.),pulse);
  return value;
}
vec3 delugeProbe(vec2 cell,float storey,vec3 hit,float lod,float weather,float pulse){
  vec3 center;
  if(storey==2.)center=vec3(-4.5+4.5*cell.x,-2.06,-20.5+8.*cell.y);
  else if(storey==3.)center=vec3(9.8+4.8*cell.x,-2.06,-14.85+4.35*cell.y);
  else if(storey==4.)center=vec3(-8.71+1.4*cell.x,1.43,16.24+2.67*cell.y);
  else center=vec3(-21.25+17.25*cell.x,1.87+5.*storey,-42.5+18.*cell.y);
  vec3 dir=hit-center;
  vec2 oct=dir.xz/max(dot(abs(dir),vec3(1.)),.0001);
  if(dir.y<0.)oct=(1.-abs(oct.yx))*(step(vec2(0.),oct)*2.-1.);
  oct=.5+.5*oct;
  float index=min(2.,storey)*12.+max(.0,storey-2.)*9.+cell.x+3.*cell.y;
  if(storey==4.)index-=cell.y;
  vec2 base=vec2(mod(index,6.),floor(index/6.))*vec2(168.,112.);
  float size=112.*exp2(-floor(lod));
  vec3 light=delugeAtlasLevel(base,oct,size,weather,pulse);
  if(fract(lod)>.001)light=mix(light,delugeAtlasLevel(base,oct,.5*size,weather,pulse),fract(lod));
  return light;
}
vec3 delugeReflection(vec3 p,vec3 ray,float roughness,float weather,float pulse){
  if(!delugeHasReflection)return delugeGI(p,ray,weather,pulse);
  bool arcade=p.z>15.1;
  if(arcade&&(textureSize(delugeAtlas,0).y<1792||p.y>3.78||abs(p.x+8.)>4.52))
    return delugeGI(p,ray,weather,pulse);
  bool below=p.y<-.1,market=below&&p.x>7.5;
  if(below&&textureSize(delugeAtlas,0).y<1568)return delugeGI(p,ray,weather,pulse);
  // Project onto the opposed walls, wet deck or vault. A ray exiting
  // under an overhang stops at its soffit unless it cleared the balcony.
  vec3 lo=vec3(-24.5,0.,-46.),hi=vec3(16.5,19.4,15.);
  if(below){
    lo=market?vec3(7.5,-3.6,-17.):vec3(-7.5,-3.6,-25.);
    hi=market?vec3(22.,-.42,-4.):vec3(7.5,-.092,0.);
  }else if(arcade){
    lo=vec3(-12.5,0.,15.15);
    hi=vec3(-3.5,3.68,24.);
  }
  vec3 origin=clamp(p,lo+.01,hi-.01);
  vec3 positive=step(vec3(0.),ray);
  vec3 inv=1./max(abs(ray),vec3(.0001));
  vec3 limit=abs(mix(lo,hi,positive)-origin)*inv;
  float t=min(limit.x,min(limit.y,limit.z));
  float storey=step(4.85,p.y);
  float slab=5.*storey+4.57*positive.y;
  float crossing=(slab-origin.y)*(2.*positive.y-1.)*inv.y;
  vec2 rim=abs(origin.xz+ray.xz*crossing+vec2(4.,15.5));
  if(!below&&crossing>0.&&(rim.x>14.5||rim.y>24.5))t=min(t,crossing);
  vec3 hit=origin+t*ray;
  if(arcade){
    // The locker hall widens after the step in the wall. Trace the
    // two cheeks and the short return rather than projecting a cabinet
    // onto the backing wall of the lockers three metres beyond it.
    float side=mix(-10.45,-5.764,positive.x);
    float tx=(side-origin.x)/((2.*positive.x-1.)*max(.0001,abs(ray.x)));
    if(tx>.0&&tx<t&&origin.z+ray.z*tx<19.6)hit=origin+ray*tx;
    if(origin.z>=19.6&&hit.z<19.6){
      vec3 edge=origin+ray*((origin.z-19.6)*inv.z);
      if(edge.x< -10.45||edge.x> -5.764)hit=edge;
    }
  }
  float lod=clamp((roughness-.08)*5.,0.,3.);
  // Hold a single view around each capture. Blend in the middle of the
  // span to avoid double columns when passing close to a display window.
  vec2 grid=clamp((origin.xz+vec2(21.25,42.5))/vec2(17.25,18.),vec2(0.),vec2(2.,3.));
  if(arcade){
    storey=4.;
    grid=clamp((origin.xz-vec2(-8.71,16.24))/vec2(1.4,2.67),vec2(0.),vec2(1.,2.));
  }else if(below){
    storey=market?3.:2.;
    grid=market?(origin.xz-vec2(9.8,-14.85))/vec2(4.8,4.35):
      (origin.xz+vec2(4.5,20.5))/vec2(4.5,8.);
    grid=clamp(grid,vec2(0.),vec2(2.));
    // A short ray crossing the open portal should parallax with the
    // far room, not with the otherwise solid slab over the entrance.
    float through=step(abs(hit.x-7.5),.002)*step(abs(hit.z+10.5),2.24)*step(hit.y,-1.1);
    float wall=ray.y>0.?-1.1:-3.6;
    hit+=ray*through*min(4.5,abs(wall-hit.y)/max(.001,abs(ray.y)));
  }
  vec2 cell=floor(grid);
  vec2 w=smoothstep(vec2(.24),vec2(.76),fract(grid));
  if(w.x>=1.){ cell.x+=1.;w.x=0.; }
  if(w.y>=1.){ cell.y+=1.;w.y=0.; }
  vec3 color=delugeProbe(cell,storey,hit,lod,weather,pulse);
  if(w.x>0.)color=mix(color,delugeProbe(cell+vec2(1.,0.),storey,hit,lod,weather,pulse),w.x);
  if(w.y>0.){
    vec3 other=delugeProbe(cell+vec2(0.,1.),storey,hit,lod,weather,pulse);
    if(w.x>0.)other=mix(other,delugeProbe(cell+vec2(1.),storey,hit,lod,weather,pulse),w.x);
    color=mix(color,other,w.y);
  }
  return color;
}

float delugeChart(vec2 px){
  return textureLod(delugeDeck,(px+.5)/vec2(3584.,4096.),0.).r;
}
float delugeContact(vec3 p,vec3 n){
  if(!delugeBaked||n.y<.91)return 1.;
  if(abs(p.y)<.009){
    vec2 hall=clamp((p.xz+vec2(24.5,46.))/vec2(41.,70.),0.,1.);
    float coarse=delugeChart(hall*vec2(2303.,4095.));
    vec2 local=(p.xz+vec2(11.,4.))/vec2(8.,6.8);
    vec2 dist=min(local,1.-local);
    float edge=min(dist.x,dist.y);
    if(edge<=0.)return coarse;
    float fine=delugeChart(vec2(2304.,3008.)+local*vec2(1279.,1087.));
    return mix(coarse,fine,smoothstep(0.,.035,edge));
  }
  if(abs(p.y-5.)<.008){
    vec2 uv=clamp((p.xz+vec2(24.5,46.))/vec2(41.,61.),0.,1.);
    return delugeChart(vec2(2304.,0.)+uv*vec2(1279.,1919.));
  }
  if(abs(p.y+3.6)<.013){
    vec2 uv=clamp((p.xz+vec2(7.5,25.))/vec2(29.5,25.),0.,1.);
    return delugeChart(vec2(2304.,1920.)+uv*vec2(1279.,1087.));
  }
  return 1.;
}
`,Mr=`
precision highp float;
precision highp sampler2DShadow;
precision highp sampler3D;
in vec3 dye,world,axis;
in float finish,wet;
in vec2 cloth;
flat in int kind;
uniform sampler2D laminate,fluxMap;
uniform bool loaded;
uniform vec3 hood,chest,hipL,hipR,cameraPosition,sun,sunPower,aim;
uniform float storm,flash,poolLevel,beam;
uniform sampler2DShadow shadowMap;
uniform mat4 sunMatrix;
out vec4 result;
${Ue}
vec3 N,V,F,base;
float nv,a2;
float sat(float x){return clamp(x,0.,1.);}
float cover(vec3 d,float r2){
  float dd=max(.0001,dot(d,d));
  return sat(dot(d,N)*inversesqrt(dd))*min(1.,r2/dd);
}
vec3 coatLight(vec3 L,float area){
  float nl=sat(dot(N,L));
  vec3 H=normalize(V+L);
  float nh=sat(dot(N,H));
  float g=min(1.,a2+area);
  float d=1.+nh*nh*(g-1.);
  float smith=nl*sqrt(nv*nv*(1.-g)+g)+nv*sqrt(nl*nl*(1.-g)+g);
  vec3 f=mix(F,vec3(1.),pow(1.-sat(dot(V,H)),5.)*smoothstep(.0,.21,finish));
  return base*nl+min(f*(.5*nl*g/max(1.e-7,d*d*smith)),vec3(4.));
}
void main(){
${Fo}
  vec3 light=delugeGI(world,N,storm,flash);
  vec3 gloss=delugeGI(world,ray,storm,flash);
  vec3 rim=mix(F,vec3(.79),pow(1.-nv,5.));
  vec3 color=(light*base+gloss*rim*(.45+.38*water))*ao;
  vec3 q=(sunMatrix*vec4(world+.011*bn,1.)).xyz;
  q.z-=.000075;
  float sky=textureLod(shadowMap,q,0.);
  if(any(greaterThan(abs(q.xy-.5),vec2(.5))))sky=0.;
  color+=coatLight(sun,.00034)*sunPower*sky*ao;
  // Continue the light of La Traverse to the far side of the changeover.
  // The arcade irradiance grid ends at the door, before the first batten.
  if(world.z>23.48){
    vec3 lamp=vec3(-5.16,2.665,26.42)-world;
    vec3 key=vec3(.604,.784,1.)*2.35/(1.05+dot(lamp,lamp));
    vec3 fill=vec3(.102,.134,.141);
    vec3 corridor=ao*(fill*(base+rim*.55)+coatLight(normalize(lamp),.039)*key);
    color=mix(color,corridor,smoothstep(23.48,24.86,world.z));
  }
  if(world.y<poolLevel){
    vec2 uv=(world.xz+vec2(7.5,25.))/vec2(15.,25.);
    if(world.x>7.5)uv=(world.xz+world.y*vec2(.59,.44)-vec2(4.,-24.))/vec2(18.,25.);
    float fold=textureLod(fluxMap,clamp(uv,.01,.99),0.).r;
    float depth=smoothstep(0.,.48,poolLevel-world.y);
    vec3 scattered=mix(vec3(.114,.46,.53),vec3(.061,.123,.157),storm)+flash*vec3(.17,.26,.41);
    color*=mix(vec3(1.),vec3(.56,.84,.92),depth);
    color+=scattered*depth*ao*(.19+.81*fold)*coatLight(normalize(vec3(.21,.82,-.33)),.02);
  }
  if(beam>0.){
    float mask=smoothstep(.89,.988,-dot(V,aim));
    vec3 retro=kind==3?base*2.6*nv:vec3(0.);
    color+=beam*mask*ao*(coatLight(V,.012)+retro)/(.59+dot(cameraPosition-world,cameraPosition-world));
  }
  result=vec4(color,1.);
}`,{sin:ba,cos:Tr,min:ya,max:sn,exp:wa,floor:rn,hypot:qn,PI:An}=Math,qr=[];function Ar(){const e=new Jo,t=new Zo,a=new ps(0,0,0,"YXZ"),n={position:new J,footBlockers:()=>qr,crouch:0,landForce:.5},p=new J,s={pool:[0,0,0,0,0]},f={},o={};let i=-1/0,h=0,r=0;function c(u,l,m,x,z){const{position:v,vx:g,vz:d,stroke:y,phase:w,pull:b,landing:k}=l.pose,T=l.cameraTime??l.time,M=i>T||T-i>.4||p.distanceToSquared(v)>2,A=M?0:ya(.15,sn(m??0,0));if(i=T,a.setFromQuaternion(u.quaternion,"YXZ"),n.yaw=a.y,n.pitch=a.x,n.vx=g,n.vz=d,n.vy=l.pose.vy,n.speed=l.speed,n.landAge=k,n.lensFloor=v.y-1.54,n.position.set(v.x+vt,n.lensFloor,v.z),l.swimming?(s.pool[4]=l.poolLevel,s.bed=l.pose.floor,s.phase=y,s.eye=v.y,s.drive=ya(1,n.speed),n.swim=s):n.swim=null,b){const I=qn(b.dx,b.dz);Object.assign(f,{x:b.x+vt,z:b.z,nx:b.dx/I,nz:b.dz/I,d:I-.63,t:b.t}),n.vault=f}else n.vault=null;!M&&n.flight&&l.grounded&&(e.land(n,o.lead),n.stride=rn(n.stride)+1.08),!l.grounded&&!n.swim&&!b?((!n.flight||M)&&(o.age=0,o.lead=rn(M?w/An:n.stride)%2),o.level=n.lensFloor,o.age+=A,n.position.y=l.pose.floor,o.surface=n.position.y<l.poolLevel-1.38?l.poolLevel:null,n.flight=o):n.flight=null,M&&(e.reset(n),n.stride=w/An,n.phase=w,p.copy(v),h=r=0);const F=Qo(n.position.x,v.z,n.position.y),L=rn(n.stride);F&&l.grounded?n.stride+=qn(v.x-p.x,v.z-p.z)/F.run:n.stride+=sn(0,w-(n.phase??w))/An,n.phase=w;const P=L===rn(n.stride)?0:L%2?1:-1;(A||M)&&e.update(n,A||.001,P,n.position.x+P*Tr(n.yaw)*.104,v.z-P*ba(n.yaw)*.104),p.copy(v),h+=((z?.21:0)-h)*(1-wa(-12*A)),t.pose(e,0,h,ba(i*1.65));for(const I of t.joints)I.elements[12]-=vt;x.hood.value.set(0,.122,.003).applyMatrix4(t.joints[1]),x.chest.value.set(0,.343,0).applyMatrix4(t.joints[0]),x.hipL.value.set(0,-.155,0).applyMatrix4(t.joints[8]),x.hipR.value.set(0,-.155,0).applyMatrix4(t.joints[9]),u.getWorldDirection(x.aim.value),x.beam.value=z?1:0,x.swing.value=e.armSwing,x.grip.value=e.grip;const j=n.swim||l.below>.1,q=l.impact*sn(0,1-qn(v.x+3,v.z+17)*.14);r=sn(r*wa(-.069*A),j?1:q);const S=n.lensFloor<l.poolLevel+.04?1:.15;return x.moisture.value.set(S,S,q,r),n.pitch<.1||n.swim||n.vault}return{pose:c,rig:t,body:e}}function Lr(e,t,a,n){const{pose:p,rig:s,body:f}=Ar(),{geometry:o,loaded:i,laminate:h,release:r}=So(e,a),c=()=>R(new J),u={...t,loaded:i,joints:R(s.joints),laminate:h,moisture:R(new st),carrying:R(!1),hood:c(),chest:c(),hipL:c(),hipR:c(),aim:c(),swing:R(0),grip:R(0),beam:R(0)},l=ge(Ro,Mr,u,{side:xe});l.name="Le Déluge · combinaison";const m=new ze(o,l);m.frustumCulled=!1;let x=!1;const z=new J;function v(d,y,w,b){const k=t.visitorKey.value,T=t.visitorSource.value;if(x=!1,!y.pose||!b.xr&&d.position.distanceToSquared(y.pose.position)>.25){k.x=-1;return}x=p(d,y,w,u,b.torch),z.copy(f.root),z.x-=vt,z.z>Re.z?Ia(z,T,!0):Js(z,t,y,T),k.set(.96,.17,1,y.strike>1?1.52:1),n.cast(s,f,t.sun.value,y.poolLevel,y.cameraTime??y.time,b,0,0,vt)}function g(d,y,w=!1){x&&(u.carrying.value=w,e.setRenderTarget(y),e.render(m,d))}return{mesh:m,update:v,draw:g,dispose(){r(),l.dispose()}}}function Pr(e,t){const a=[];function n(p,s,f,o,i){const[h,r,c]=e(s,t(f)),[u,l]=e(s+1,c),m=p===7,x=(m?t(f+1)-c:u-h)-o-i,z=o+x*.5,v=m?[h+.108,r+.262,c+z]:[h+z,r+.125+(l-r)*z/(u-h),c+.108];a.push({kind:p,at:v,width:x,cross:m,grade:m?0:(l-r)/(u-h)})}return n(0,17,13,.055,.114),n(0,18,13,.112,.051),n(0,19,13,.052,.056),n(7,20,12,.142,.046),n(7,20,13,.046,.052),n(8,17,20,.061,.116),n(8,18,20,.116,.052),a}const jr=11.25,en=14.5,Ln=9,Sr=-40,Kt=[Sr,-34,-28,-22.05,-16.85,-10,-3.5,3,9],Fr=(Kt.length-1)*4;function Fe(e){const t=Math.min(Kt.length-2,Math.floor(e/4));return Kt[t]+(Kt[t+1]-Kt[t])*(e/4-t)}const io=36,za=Math.asin(.8/en),Pn=Math.asin(2.6/en),jn=Math.PI*.5;function Rr(e){return e<17?-jn+(jn-za)*e/17:e<18?za*(e-18):e<20?Pn*(e-18)/2:Pn+(jn-Pn)*(e-20)/16}function lo(e,t=0,a=0){const n=Rr(e),p=Math.sin(n),s=Math.cos(n),f=t/Math.hypot(Ln*p,en*s);return[(en-f*Ln)*p,jr+(Ln-f*en)*s,a]}function ct(e,t){const[a,n]=lo(e);return[a-4,n,t]}const _e=[.2688,4.72,10.4];function Sn(e,t,a,n){return n.flatMap((p,s)=>Array.from(p,(f,o)=>f===" "?null:{cell:t+o,row:a+s,fx:e,offset:Number(f)*18/255,delay:_e[e-89]-_e[0]+Number(f)*18/255}).filter(Boolean))}const Ut=[...Sn(89,17,13,["000","000"]),...Sn(90,20,10,["   687 "," 345567","1234458","012355 "," 2346  "]),...Sn(91,15,20,["  1012  "," 310234 ","63213455"," 6433558","   567  "])],Ht=Pr(ct,Fe);new Map(Ut.map(e=>[e.cell*Fr+e.row,e]));const ka=Array.from({length:io+1},(e,t)=>lo(t));for(let e=1;e<=io;e++){const[t,a]=ka[e],[n,p]=ka[e-1]}function Cr(e){const t=e?64:128,a=Na(1,1,t,4*t,!0);return a.boundingSphere=new pt(new J(13.5,5.08,-15),12.43),a}function Dr(e,t){const{sin:a,cos:n,PI:p}=Math,s=(o,i,h,r,c,u)=>new un(r,c,u).translate(o,i,h),f=(o,i,h)=>[2+(256*(o%8)+4+248*i)/2048,1-(2048+256*(o>>3)+252-248*h)/3584];for(const[o,i,h,r,c]of[[-5.14,8.92,-5.49,-2.42,5.1],[10.33,-22.4,5.58,-18.37,7.4]]){const u=e(4,[o,i],[h,r],5.59,c),l=t?9:16;u(new vn(.301,.092,l,t?36:56).rotateX(-p*.5),16077598);for(let m=0;m<4;m++){const x=m*p*.5;u(new vn(.301,.097,l,6,.314).rotateZ(x-.157).rotateX(-p*.5),16773571),u(Ae(t?10:16,5,(z,v)=>{const g=x+z*p*.5,d=a(z*p),y=.396+.068*d+.009*n(Jt*v);return[y*n(g),.009*a(Jt*v)-.037*d,-y*a(g)]}),16304245)}}for(const[o,i,h,r,c,u]of[[-15.05,-15.54,-6.04,-6.72,2.46,5.81],[10.56,-33.35,9.43,-30.39,7.54,9.9],[-7.94,-34.6,-8.31,-26.21,2.92,8.53]]){const l=e(5,[o,i],[h,r],c,u);l(new Ye(.031,.031,2.12,9).rotateZ(p*.5).translate(0,.058,-.42),11183511);for(let m=0;m<10;m++){const x=m%2?16771509:13578276,z=(v,g)=>{const d=(m+v)*.2-1,y=a(p*g),w=m<7?1:[.86,.57,.79][m-7];return[d+.08*g*g+.017*y*a(3*d),.058+.143*y+.046*y*n(11*d+2*g)+.036*a(g*9.94)+.023*d+.026*g*g*a(8*d+g),-.42+g*(w+.051*a(p*v)),v,g]};l(Ae(4,t?6:10,z),x),l(Ae(4,2,(v,g)=>{const[d,y,w]=z(v,1);return[d,y-.119*g,w+.05*g]}),x)}for(const m of[-1,1])l(s(m*1.019,.064,-.42,.051,.095,.097),3290674),l(s(m*.86,.117,-.305,.029,.042,.276).translate(0,-.117,.305).rotateX(-.403).translate(0,.117,-.305),12365730)}for(const[o,i,h,r,c]of[[10.48,-4.62,1.37,-3.92,5.63],[-18.55,-10.21,-12.87,-7.22,8.56]]){const u=e(6,[o,i],[h,r],5.37,c);for(const l of[-1,1])u(s(.256*l,.063,0,.009,.27,.43),11499584),u(s(0,.036,l*.219,.523,.22,.009),15122041),u(s(0,0,0,.514,.008,.144).rotateX(l*.52).translate(0,.111,l*.283),11835490),u(s(l*.117,.036,l*.225,.063,.22,.002),13872237);for(let l=0;l<7;l++){const m=.156-.053*l;u(new un(.326,.323,.012).rotateX(-.42).translate(-.056,.138,m),l%2?3289401:13404515),u(Ae(2,2,(x,z)=>[(x-.5)*.324-.056,.142+.292*(z-.5),m+.006-.132*(z-.5),...f(8+l%4,x,z)]),16777215)}for(let l=0;l<2;l++)e(7,[o,i],[h+.881*(l+1),r-.72*l-.68],5.36,c+.17*l)(Ae(6,6,(x,z)=>[(x-.5)*.331,.027+.011*a(5*x+z)+.027*z**4,(.5-z)*.331,...f(9+l,x,z)]),16775665)}}function Br(e){const t=yt(1998),{sin:a,cos:n,PI:p}=Math,s={position:[],normal:[],uv:[],route:[],drop:[],finish:[]},f=[];function o(c,u,l,m,x){const z=[...u,...l],v=[m,x,t()*Jt,c];return(g,d)=>{const{position:y,normal:w,uv:b}=g.attributes,k=s.position.length/3,T=new na(d);for(let M=0;M<y.count;M++)s.position.push(y.getX(M),y.getY(M),y.getZ(M)),s.normal.push(w.getX(M),w.getY(M),w.getZ(M)),s.uv.push(b.getX(M),b.getY(M)),s.route.push(...z),s.drop.push(...v),s.finish.push(T.r,T.g,T.b);for(const M of g.index.array)f.push(M+k)}}const i=[[-11.04,-4.03,5.02,-5.95,-3.42],[-11.7,-23.4,8.13,-8.31,-16.1],[1.12,-27.6,9.25,2.6,-20.14],[8.55,5.61,4.13,4.43,1.92],[-15,4.8,6.27,-9.19,3.08]];for(const[c,[u,l,m,x,z]]of i.entries()){if(c<3){const v=o(0,[u,l],[x,z],m,4.72+c*3.39),g=.94+t()*.39,d=y=>[.09*(y*y-.3),.034*a(y*4.72)+.011,(y-.5)*g];v(Ae(4,12,(y,w)=>{const[b,k,T]=d(w),M=.013-.01*w;return[b+M*n(y*Jt),k+M*a(y*Jt),T]}),9730876);for(const y of[-1,1])for(let w=0;w<18;w++){if(t()<.13)continue;const b=.105+.046*w+t()*.023,[k,T,M]=d(b),A=.375*(.86+.23*t())*(1-.64*b**3),F=t()<.18?.61:1;v(Ae(2,e?3:6,(L,P)=>{const j=P*F,q=(L-.5)*(.036+.02*b)*(1-.97*j**3);return[k+y*(A*j*(1-.72*b)-q),T+.055*a(p*j)-.043*j-.57*Math.abs(q),M+A*j*(.33+.69*b)+q,L,j]}),[8030015,5267752,10256443,5401396][Math.floor(4*t())])}}for(let v=0;v<(e?3:5);v++){const g=o(1,[u+.6*t(),l+.54*t()],[x+2.31*(t()-.5),z+2.84*(t()-.5)],m-.62*t(),4.9+17*t()),d=.14+.187*t();g(Ae(2,7,(y,w)=>{const b=(y-.5)*a(p*w)*d;return[.44*b,.028*a(p*w)+.25*Math.abs(b)-.023*w,(w-.5)*d]}),[10525766,8623405,11828006][Math.floor(3*t())])}}for(const[c,u,l,m,x,z]of[[-15.1,-14.88,1.024,-8.71,-6.15,5.1],[-5.24,-31.34,.79,-4.01,-22.43,7.31],[16.19,-5.86,.79,6.52,-3.17,9.12]]){const v=o(2,[c,u],[m,x],l,z);for(let g=0;g<2;g++)v(Ae(e?7:14,e?9:16,(d,y)=>{const w=2*d-1,b=2*y-1;return[.119*w+.003*a(8*b)+.006*g,.008+.006*a(9*w+2*b)+.016*w**4+.033*Math.max(0,b+.3*w)**4+.003*n(9*b)+.0045*g,-.156*b+.003*g*w,.5*(d+g),y]}),g?15656139:12033652)}const h=new Qn(1,e?9:14,e?7:10);for(let c=0;c<6;c++){const u=o(3,[-15.16,-15.62+.165*c],[-9.34+1.07*c,-9.4+.86*c],1.08,6.29+.18*c),l=.042+.012*t();u(h.clone().scale(l,.956*l,l),c%2?16743442:16291356),u(h.clone().scale(.008,.006,.007).translate(0,l*.933,0),5792802)}Dr(o,e);const r=new Ot;for(const[c,u]of Object.entries(s))r.setAttribute(c,new Le(u,c==="uv"?2:c==="route"||c==="drop"?4:3));return r.setIndex(f),r}const Pt=[[14.48,-11.22,.39,.145,5.3,.003,0,.63],[11.69,-9.65,-.36,.104,7.1,.002,0,1],[14.43,-10.04,.26,.082,3.9,.011,.041,0],[11.67,-6.19,.28,.127,6.8,.004,0,.81],[14.86,-23.12,1.17,.206,3.7,.009,0,.23],[11.72,-21.28,-.52,.052,3.2,.016,.049,0],[14.97,-18.45,-1.1,.095,7.5,.002,0,.95]];function Vr(e){const t={position:[],normal:[],uv:[],label:[],home:[],tint:[]},a=[];function n(h,r,c,u){const{position:l,normal:m,uv:x}=r.attributes,z=t.position.length/3,v=new na(u);for(let g=0;g<l.count;g++)t.position.push(l.getX(g),l.getY(g),l.getZ(g)),t.normal.push(m.getX(g),m.getY(g),m.getZ(g)),t.uv.push(x.getX(g),x.getY(g)),t.label.push(h,c,Pt[h][6],Pt[h][7]),t.tint.push(v.r,v.g,v.b),t.home.push(Pt[h][0],Pt[h][1],Pt[h][5]);for(const g of r.index.array)a.push(z+g)}const p=(h,r,c)=>n(h,new _a(r,c).rotateX(-Math.PI/2),0,0);function s(h,r,c,u,l=!1){p(h,r+.08,c+.08);const m=u<0,x=l?2:1;for(let z=0;z<x;z++){const v=u+z;n(h,Ae(e?6:12,e?8:16,(g,d)=>{const y=(z+g)/x-.5,w=.5-d,b=Math.abs(2*y),k=l?.022*Math.sin(Math.PI*b):.017*b**4*(.6+.4*Math.sin(d*7+h)),T=m?.014*Math.abs(Math.sin(d*11+3*g))+.032*d**5:.004*Math.cos(12*d+3*y+h),M=m?[g,d]:[(v%10*204+4+196*g)/2048,1-(1456+296*Math.floor(v/10)+292-288*d)/3584];return[y*r,.007+k+T,w*c,...M]}),m?2:1,m?15722190:16774886)}}s(0,.161,.226,16),s(1,.071,.173,-1),s(3,.141,.2,7),s(4,.322,.222,10,!0),s(6,.064,.154,-1);const f=e?12:24;p(2,.154,.19);const o=h=>h.rotateX(Math.PI*.5);n(2,o(new Ye(.045,.032,.116,f,1,!0)),3,16772558),n(2,o(new Ye(.032,.032,.004,f).translate(0,-.054,0)),4,16047533),n(2,o(new vn(.045,.0024,5,f).rotateX(Math.PI*.5).translate(0,.058,0)),4,16773845),p(5,.18,.18),n(5,new Qn(.049,f,f/2),5,15250496);for(let h=0;h<2;h++)n(5,new vn(.0486,.0011,4,f).rotateY(h*Math.PI*.5),4,3822683);const i=new Ot;for(const[h,r]of Object.entries(t))i.setAttribute(h,new Le(r,h==="uv"?2:h==="label"?4:3));return i.setIndex(a),i.boundingSphere=new pt(new J(13.44,5.12,-15),12.46),i}function Ir(e,t){const a=yt(1337),n=_e.map(()=>[]),p=[],s=new J,f=new J,o=new J,i=new J,h=new J,r=new J,c=[[-3.1,-19.45],[2.25,-21.8],[-2.65,-6]];let u,l;function m(g,d,y){i.copy(g).add(d).add(y).multiplyScalar(1/3),r.set(a()-.5,a()-.5,a()-.5).normalize();const w=2.3+10.8*a(),[b,k]=c[u],T=(i.x-b)*(u?.11:.35)+(a()-.5)*1.64,M=(u?.87:1.47)+(i.z-k)*(u?.14:.66)+(a()-.5)*1.7,A=2.36+a()*2.56,F=.12*a()+.04*Math.abs(i.x-b);n[u].push(...i.toArray(),...h.subVectors(g,i).toArray(),...h.subVectors(d,i).toArray(),...r.toArray(),w,T,A,M,l,F)}function x(g){const d=.81+2.27*a(),y=a()*6.28,w=t?6:12;for(let b=0;b<w;b++){const k=b/w,T=(b+1)/w;for(const M of[[-1,k,1,k,-1,T],[-1,T,1,k,1,T]])p.push(...g.toArray(),...M,0,0,0,-d,y,0,0,l,0)}}for(const g of Ut){if(g.fx<90||a()>.28)continue;const[d,y,w]=ct(g.cell,Fe(g.row));d>-1.32&&d<5&&w>-23.16&&w<-19.48&&Math.abs(w+22.05)>.18||Math.abs(d+2.64)<3.08&&Math.abs(w+5.93)<2.09||(u=g.fx-89,l=_e[u]+g.offset,x(s.set(d,y-.011,w)))}const z=new J,v=new J;for(const{part:g,pass:d,geometry:y}of e){if(g!=="roof"||d!=="glass")continue;const{position:w,finish:b,dye:k}=y.attributes,T=y.index.array;for(let M=0;M<T.length;M+=3)if(u=b.array[T[M]*4+3]-89,!(u<0||u>=n.length)){if(l=_e[u]+(u?k.getW(T[M]):0),s.fromBufferAttribute(w,T[M]),f.fromBufferAttribute(w,T[M+1]),o.fromBufferAttribute(w,T[M+2]),t||u&&a()<.6){m(s,f,o);continue}z.lerpVectors(s,o,.28+.43*a()),v.lerpVectors(f,o,.28+.43*a()),m(s,f,z),m(z,f,v),m(z,v,o)}}return[p,...n].map(g=>new Float32Array(g))}const Nr=`
precision highp float;
in vec3 position,normal,finish;
in vec4 route,drop;
in vec2 uv;
uniform sampler2D waveMap;
uniform mat4 projectionMatrix,viewMatrix;
uniform float time,breachAge,poolLevel;
uniform vec3 eye;
out vec3 p,n;
out vec2 st;
flat out vec4 tint;
mat2 spin(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
void main(){
  float t=breachAge-drop.y;
  if(t<=0.){gl_Position=vec4(3.,3.,3.,1.);return;}
  float seed=drop.z;
  bool orange=drop.w==3.;
  bool large=drop.w>=4.;
  float flight=sqrt(.204*drop.x)*(orange?1.:large?1.16:drop.w<.5?1.24:2.18);
  float air=min(t/flight,1.);
  float drift=max(t-flight,0.);
  float wet=smoothstep(.0,.4,drift);
  // A short wind impulse, then drag and a slow orbit of the settling
  // pocket. There is no modulo clock to teleport debris to its source.
  float reach=min(.66,(orange?.48:large?3.17:2.47)*flight/length(route.zw-route.xy));
  float advance=air*reach+(1.-reach)*(1.-exp(-drift*((large?.29:.117)+.009*seed)));
  vec2 at=mix(route.xy,route.zw,advance);
  float wind=seed+time*.82;
  float snag=large?smoothstep(.69,.98,advance):0.;
  at+=wet*(1.-.84*snag)*vec2(.24*sin(wind)+.49*cos(.31*time+seed),.31*cos(.76*wind)+.21*sin(.47*wind));
  if(large){
    // Displace loose stock as the swimmer shoulders past it. Keep it clear
    // of the camera even when a wave has carried the eye to the waterline.
    float radius=drop.w==5.?1.42:drop.w==7.?.6:.91;
    vec2 away=at-eye.xz;
    float r=length(away);
    float contact=1.-smoothstep(1.63,2.24,abs(eye.y));
    at+=wet*contact*max(0.,radius-r)*away/max(.001,r);
  }
  vec2 span=vec2(41.,66.);
  vec2 chart=(at+vec2(24.5,46.))/span;
  vec4 flow=textureLod(waveMap,chart,0.);
  at+=wet*(1.-.73*snag)*.137*clamp(flow.yz,-1.34,1.34);
  chart=(at+vec2(24.5,46.))/span;
  float spacing=large?.291:drop.w<.5?.203:.087;
  vec2 dx=vec2(spacing/span.x,0.),dz=vec2(0.,spacing/span.y);
  float h=textureLod(waveMap,chart,0.).x+poolLevel;
  vec2 tilt=.5*vec2(textureLod(waveMap,chart+dx,0.).x-textureLod(waveMap,chart-dx,0.).x,
    textureLod(waveMap,chart+dz,0.).x-textureLod(waveMap,chart-dz,0.).x)/spacing;
  vec3 up=normalize(vec3(-tilt.x,1.,-tilt.y));
  vec3 right=normalize(cross(up,vec3(0.,0.,1.)));
  mat3 frame=mat3(right,up,cross(right,up));
  float kick=exp(-drift*3.)*sin(11.*drift);
  float roll=(orange?drift*.78:.096*sin(4.53*wind))+.73*kick+
    (1.-air)*sin(air*7.7+seed)*2.33+.22*clamp(flow.y,-1.,1.);
  float yaw=seed+air*3.4+.28*sin(wind)+.115*drift+.16*flow.z;
  if(large){
    float rest=drop.w==5.?1.23:drop.w==6.?-.33:seed;
    yaw=rest+.099*sin(wind)+.13*flow.z+(1.-snag)*(2.8*air+.24*drift);
    roll*=.67;
  }
  mat2 tumble=spin(roll),turn=spin(yaw);
  p=position*smoothstep(0.,.127,t);n=normal;
  p.xy=tumble*p.xy;n.xy=tumble*n.xy;
  p.xz=turn*p.xz;n.xz=turn*n.xz;
  p=frame*p;n=frame*n;
  float deck=step(7.5,abs(at.x))+step(12.5,abs(at.y+12.5));
  float offset=orange?-.006:drop.w==4.?.037:drop.w==5.?-.018:.011;
  float y=mix(drop.x,h+offset-.104*kick,air*air);
  if(deck>0.)y=max(y,orange?.049:.011);
  p+=vec3(at.x,y,at.y);
  if(drop.w<3.||drop.w==5.||drop.w==7.){
    float local=poolLevel+textureLod(waveMap,(p.xz+vec2(24.5,46.))/span,0.).x;
    p.y+=.68*wet*clamp(local-h-dot(tilt,p.xz-at),-.16,.16);
    p.y+=.015*(1.-wet)*sin(29.*position.z+8.*wind);
  }
  st=uv;tint=vec4(finish,drop.w);
  gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
}`,Er=`
precision highp float;
uniform vec3 eye,aim,sun,sunPower;
uniform float storm,flash,beam;
uniform sampler2D noiseMap,deckPrint,storePrint;
in vec3 p,n;
in vec2 st;
flat in vec4 tint;
out vec4 result;
`+Ue+`
void main(){
  vec3 V=normalize(eye-p),N=normalize(n);
  if(dot(N,V)<0.)N=-N;
  vec4 grain=texture(noiseMap,st*.81);
  vec3 base=tint.rgb;
  if(tint.a<1.5){
    float rib=exp(-85.*abs(st.x-.5));
    base*=.72+.55*grain.r+.32*rib+.07*sin(51.*st.y+17.*abs(st.x-.5));
  }else if(tint.a<2.5){
    base*=texture(deckPrint,vec2(.5*st.x,(13.+10.*st.y)/23.)).rgb*(.62+.36*grain.b);
  }else{
    if(st.x>1.5)base*=texture(storePrint,st-vec2(2.,0.)).rgb;
    base*=.82+.35*grain.g;
    if(tint.a==5.)base*=.91+.09*sin(st.y*171.);
  }
  N=normalize(N+(.038+.045*step(2.5,tint.a))*(grain.xyz-.5));
  vec3 irradiance=delugeGI(p,N,storm,flash)+vec3(.019,.047,.048);
  vec3 sky=delugeReflection(p,reflect(-V,N),.226,storm,flash);
  float shine=pow(max(0.,dot(N,normalize(V+sun))),89.);
  float focus=beam*pow(max(0.,dot(-V,aim)),50.)/(.4+.16*dot(p-eye,p-eye));
  float fresnel=.048+.56*pow(1.-clamp(dot(N,V),0.,1.),5.);
  vec3 light=base*(irradiance+sunPower*max(dot(N,sun),0.)+focus)
    +sky*fresnel+shine*sunPower*.77;
  result=vec4(light,1.);
}`;function Gr(e,t,a=!1,n=Br(a)){Ke(n);const p=ge(Nr,Er,t,{side:xe});p.name="Déluge · laisse de crue";const s=new ze(n,p);return s.frustumCulled=!1,{mesh:s,draw(f,o,i){if(!i&&t.breachAge.value<4.72)return;const h=e.autoClear;e.autoClear=!1,e.setRenderTarget(o),e.render(s,f),e.autoClear=h},dispose(){n.dispose(),p.dispose()}}}const{abs:Me,min:We,max:ot,sin:qe,cos:Et,hypot:Zt,PI:Fn,exp:co}=Math,Se=(e,t,a)=>We(a,ot(t,e)),Wt=(e,t,a,n)=>t+(e-t)*co(-a*n),dt=e=>e<=0?0:e>=1?1:e*e*(3-2*e),ke=.23,Ie=1.54,_r=-3.6,Ur=(e,t)=>Me(e)<7.5&&t>-25&&t<0,ia=(e,t,a=0)=>e>=-7.08-a&&e<=10.5+a&&Me(t+10.5)<=1.77+a,Rn=3.2,Or=(e,t)=>Zt(ot(0,Me(e+4)-(14.5-Rn)),ot(0,Me(t+15.5)-(24.5-Rn)))>=Rn;function Ct({x:e,z:t,width:a,depth:n,rotationY:p=0,minY:s,maxY:f}){const o=a/2,i=n/2,h=Et(p),r=qe(p);return{x:e,z:t,w:o,d:i,c:h,s:r,minY:s,maxY:f,ex:Me(h)*o+Me(r)*i+ke,ez:Me(r)*o+Me(h)*i+ke}}function $t(e,t){const a=e.x-t.x,n=e.z-t.z;if(Me(a)>=t.ex||Me(n)>=t.ez)return!1;const p=t.c*a-t.s*n,s=t.s*a+t.c*n;let f=p-Se(p,-t.w,t.w),o=s-Se(s,-t.d,t.d);const i=f*f+o*o;if(i>=ke*ke-1e-10)return!1;if(i>1e-14){const h=ke/Math.sqrt(i)-1;f*=h,o*=h}else t.w-Me(p)<t.d-Me(s)?f=(p<0?-1:1)*(t.w+ke)-p:o=(s<0?-1:1)*(t.d+ke)-s;return e.x+=t.c*f+t.s*o,e.z+=t.c*o-t.s*f,!0}const Wr=[[-12.14,.26],[-10.5,.58],[-8.86,.26]].map(([e,t])=>Ct({x:1.71,z:e,width:17.58,depth:t})),$r=Ct({x:1.71,z:-10.5,width:17.58,depth:3.54}),Yr=Ct({x:-5.955,z:-10.5,width:2.25,depth:3.54}),Xr=[-6,-15].map(e=>Ct({x:7.5,z:e,width:.04,depth:4}));function Wn(e,t,a){const n=e.y-(a?.43:Ie),p=ke*dt((Ie-e.y)/1.05);for(let s=0;s<6;s++){let f=!1;if(a){e.x=Se(e.x,-7.5+p,22-ke),e.x>7.5&&e.y<=-.69?e.z=Se(e.z,-17+ke,-4-ke):(e.z=Se(e.z,-25+p,-p),(e.y>-.69||e.z<-13||e.z>-8)&&(e.x=We(e.x,7.5-p)));for(const o of Xr)f=$t(e,o)||f}else{e.x=Se(e.x,-24.5+ke,16.5-ke);const o=n<3&&Me(e.x+8)<4.5,i=o&&(e.z>Re.z||Math.abs(e.x-Re.x)<ts);e.z=Se(e.z,-46+ke,(i?31:o?Re.z:15)-ke)}for(const o of t)n>o.maxY&&!(a&&o.minY<-1)||e.y+.12<o.minY||(f=$t(e,o)||f);if(ia(e.x,e.z,ke)){const o=dn(e.x);if(e.y<o-.9)f=$t(e,Yr)||f;else if(e.y<o+.32&&a)f=$t(e,$r)||f;else if(n<o+1.05)for(const i of Wr)f=$t(e,i)||f}if(!f)break}}function Yt(e){if(ia(e.x,e.z)){const t=dn(e.x);if(e.y>t-.52)return t}return e.y>5&&Or(e.x,e.z)?5:Ur(e.x,e.z)||e.y<-.41&&e.x>7.5?_r:0}function Kr(e,t,a){const n=-qe(a),p=-Et(a);let s=1.08,f=0,o=0;function i(c,u,l){c>=0&&c<s&&n*u+p*l>.38&&(s=c,f=u,o=l)}if(i(e.x+7.5,-1,0),i(7.5-e.x,1,0),i(e.z+25,0,-1),i(-e.z,0,1),!f&&!o)return null;const h=s+.63,r={y:Ie};for(let c=0;c<=10;c++){const u=r.x=e.x+f*h*c/10,l=r.z=e.z+o*h*c/10;if(Wn(r,t,!1),Me(u-r.x)+Me(l-r.z)>.02)return null}return{...e,dx:f*h,dz:o*h,t:0}}function Hr(e,t){const a=e.map(Ct),n={x:0,y:0,z:0},p=a.length,s=Ct({x:Re.x,z:Re.z+.126,width:1.54,depth:.066});function f(M){a.length=p,a.push(...es(M).map(Ct),s)}f([]);let o,i,h,r,c,u,l,m,x,z,v,g,d,y,w;function b(M,A,F,L=0,P=0){Object.assign(n,{x:M,y:A,z:F}),o=i=h=r=u=z=g=d=y=0,v=1,x=null,c=!1,m=A<1&&Yt(n)<-1,w=m&&A<-1.1&&M>3&&M<7.5&&Me(F+10.5)<2.4?A:null,l=!m&&n.y<=Yt(n)+Ie+.05,t.position.set(M,A,F),t.rotation.set(P,L,0,"YXZ")}function k(M,A,F){if(u=ot(0,u-M),v+=M,x){const E=x,O=E.t=We(1,E.t+M/1.01),D=.19*dt(O/.34)+.81*dt((O-.29)/.71),_=dt((O-.07)/.82);n.x=E.x+E.dx*D,n.z=E.z+E.dz*D,n.y=E.y+(Ie-E.y)*_+.155*qe(Fn*_),O===1&&(x=null,l=!0,v=0);return}l&&u>0&&(i=3.61,l=!1,u=0);const{yaw:L,x:P=0,z:j=0,sprint:q,dive:S,jump:I}=A,U=Et(L),$=qe(L),G=Zt(P,j),Y=m?(q?2.22:1.43)*(1+.103*qe(2*d)):q?4.75:1.68,Q=m?4.2:l?G?q?7.35:10.4:13:G?2.47:.35,K=Y/ot(1,G);o=Wt(o,(U*P-$*j)*K,Q,M),h=Wt(h,(-$*P-U*j)*K,Q,M);const B=n.x,V=n.z;n.x+=o*M,n.z+=h*M,Wn(n,a,m),o=Se((n.x-B)/M,We(0,o),ot(0,o)),h=Se((n.z-V)/M,We(0,h),ot(0,h)),y=Wt(y,Zt(o,h),13,M),z=Wt(z,Se(-.009*(o*U-h*$),-.026,.026),9.5,M);const C=Yt(n),W=F+.2;if(m){if(d+=M*(1.74+We(1,y)*(q?4.51:2.62)),(I||u>0)&&n.y>F-.12&&(x=Kr(n,a,L))){o=i=h=y=u=0,m=!1;return}const E=C>F-1.38,O=C+.46;let D=n.x>7.5-ke?-.81:1/0;if(Me(n.z+10.5)<2.73&&n.x>6.38&&n.x<8.77&&n.y<-.57){const _=dt((n.x-6.38)/.81)*dt((8.77-n.x)/.81);D=We(D,-.57-.75*_)}if(ia(n.x,n.z,ke)&&n.y<dn(n.x)-.52&&(D=We(D,dn(n.x)-1.02)),g>0)i+=M*(3.5+8.9*dt((W+.61-n.y)/1.09)-.12*i),(i>=0||n.y<=O)&&(g=0);else{const _=I||u>0;(_||S||n.x>=7.5||n.x<3||Me(n.z+10.5)>2.4)&&(w=null);const Z=n.x>7.5&&!_?-2.17:w??W,se=E?C+Ie:S&&!_?O:Z;i=Wt(i,Se((se-n.y)*5,-1.68,_||E?2.32:.81),_?11:8,M)}n.y=Se(n.y+i*M,O,D),(n.y===O||n.y===D)&&(i=0),E&&n.y>=C+Ie-.12&&(m=!1,l=!0,i=0,n.y=C+Ie);return}if(l&&n.y-Ie>C+.16&&(l=!1),!l){if(n.y+=M*(i-4.905*M),i-=9.81*M,C<F-1.38&&n.y-Ie<=F&&i<0){m=!0,g=1,i=ot(-8.18,-3.48+.56*i);return}if(n.y>C+Ie||i>0)return;v=0,l=!0,i=0}if(n.y=C+Ie,C<F-1.38){l=!1,m=!0,g=0;return}r+=Fn*M*y/(.48+.17*y)}function T(M,A,F,L=0){s.minY=A.passageOpen?10:-1,A.jump&&!c&&(u=.16),c=!!A.jump;const P=Se(M,0,.15),j=A.tracking,q=Math.max(Math.ceil(P*120),j?Math.ceil(Zt(j.dx,j.dz)/.04):0);for(let B=0;B<q;B++)j&&(j.dx||j.dz)&&!x&&(n.x+=j.dx/q,n.z+=j.dz/q,Wn(n,a,m)),k(P/q,A,F);const S=l?We(1,y*1.6)*We(1.53,.49+.3*y):0,I=m?We(1,y):0,U=os(F-n.y),$=co(-10*v)*qe(19*v),G=S*.019*qe(r+.36),Y=-S*.023*Et(2*r-.65)-.079*$+(m?.013*qe(L*2.7)+I*ns(d,U):.004*qe(L*1.65)),Q=S*.004*qe(2*r-.21)-.062*$+I*as(d,U)-(x?.142*qe(x.t*Fn):0)+(g?.021*i:0),K=.138*dt((-A.pitch-.32)/.93);return t.position.set(n.x+Et(A.yaw)*G-qe(A.yaw)*K,n.y+Y,n.z-qe(A.yaw)*G-Et(A.yaw)*K),t.rotation.set(Se(A.pitch+Q,-1.55,1.5),A.yaw+S*.005*qe(r-.68),z+S*.011*qe(r-.26)+.023*I*(1-U)*qe(d),"YXZ"),j&&(t.position.set(n.x,ot(Yt(n)+.12,n.y+j.lift),n.z),t.rotation.set(A.pitch,A.yaw,0,"YXZ")),{speed:y,grounded:l,swimming:m,pose:{position:{...n},floor:Yt(n),vx:o,vy:i,vz:h,phase:r,stroke:d,pull:x,landing:v}}}return{reset:b,step:T,connect:f,carry(M){o=M.vx,h=M.vz,i=M.vy??0,y=Zt(o,h),r=M.phase??0,c=M.jumpHeld??!1}}}const Ma=[[-18.35,3.15,.5],[10.35,3.15,-22],[-18.35,8.15,-30],[-13,3.15,8.85],[10.35,3.15,-7],[9.25,3,-40.54]],po=e=>Ma[(e*5+Math.floor(e/4))%Ma.length],$n=e=>.28+.19*Math.sin(e*1.8),fo=e=>(e-1)%3!==0,Zr=[.13,1.24,.53,2.33,2.76,.89,1.91,1.62],Jr=[.036,.24,.014,.085,.28,.017,.097,.018],Yn=(e,t,a)=>$e.smoothstep(a,e,t),at=(e,t,a,n)=>Yn(t,t+n,e)*(1-Yn(t+a,t+a+n,e));function Qr(e,t,a,n){const{time:p,strike:s,subdued:f,afterBolt:o}=e;for(let c=0;c<8;c++){const u=p-24-Zr[c],l=Jr[c],m=Yn(0,f?.88:.12,u);let x=1-m+m*l;if(!f&&p>21.8){const z=.025*(c%3);if(x*=1-.91*at(p,22.45+z,.71,.055),x*=1-.63*at(p,23.39+z,.082,.035),x+=.54*at(u,.21,.075,.042),u>.5){const v=6.1+.517*c,g=(u+3.21*c)%v;x+=.64*at(g,.68,.69,.072)+.24*at(g,.39,.096,.05)}}(c<4?t:a).setComponent(c&3,x)}const i=o-.55,h=i-$n(s);let r=0;s>2&&!f&&i>0&&i<1.8&&(r=-at(i,0,$n(s),.04)+1.05*at(h,0,.32,.044),fo(s)&&(r+=.78*at(h,.41,.46,.052)+2.81*at(h,.98,.042,.061))),n.set(...po(s),r)}const ho=[[.13,.348,-1],[.285,.96,-1],[.43,.44,-1],[.34,1,-.43],[-.16,.367,-1],[.98,.74,-.58],[-.42,.63,1],[.085,.79,-1],[-.76,1,-.4],[.25,.329,-1],[.29,1,.64],[.055,.316,-1]].map(e=>new J(...e).normalize()),uo=ho.length,la=e=>Math.abs(Math.floor(e)-1)%uo,ca=e=>ho[la(e)],It=[[14.2,-10.5,.88,.58],[13.25,-16.8,.68,.66],[13.45,-22.45,2.05,.5],[13.2,-6.2,2.3,.34]],Cn=8.448,bt=It.map(([e,t,a,n],p)=>{const s=[.49,.37,.546,.513][p],f=[.22,.34,.21,.18][p],o=e+f,i=(Cn-5)/s-4.905*s,h=.009+Math.sqrt((.076+.64*n)/(Math.PI*i));return{start:o,z:t,y:Cn,radius:h,x:e,flight:s,open:a-s,pivot:[o+h+.079,Cn-.009],descent:i}}),ei=`
void outletPose(inout vec3 p,inout vec3 n,float breachAge){
  vec2 hinge=vec2(0.);
  float age=-1.;
  ${bt.map(({z:e,pivot:t,open:a})=>`
  if(abs(p.z-(${e.toFixed(4)}))<.47){
    hinge=vec2(${t.map(n=>n.toFixed(6)).join(",")});
    age=breachAge-(${a.toFixed(5)}-.104);
  }`).join("")}
  if(age<=0.)return;
  float swing=smoothstep(.0,.144,age);
  float angle=swing*(1.745+.186*exp(-age*3.9)*sin(24.*age)
                    +.053*sin(7.49*age+hinge.x)+.029*sin(11.6*age));
  float s=sin(angle),c=cos(angle);
  mat2 a=mat2(c,s,-s,c);
  p.xy=hinge+a*(p.xy-hinge);
  n.xy=a*n.xy;
}`,St=[[14.7003,-2.6852,-8.9465],[14.784,-1.244,-11.817],[10.7711,-3.555,-12.0959],[17.0371,-3.537,-8.2726],[11.73,-1.757,-5.013],[7.749,-3.093,-12.783],[15.273,-3.29,-11.395],[19.712,-3.463,-9.789]],fn=6,ti=12,vo=St.length*(fn+1)*ti,ni=`
void placeBubble(vec3 p,float radius,float flatter,float a,float large,float throb);
const vec3 leak[${St.length}]=vec3[](${St.map(e=>"vec3("+e.join(",")+")").join(",")});
void emitAir(vec3 s,vec3 j,float phase){
  int source=gl_InstanceID%${St.length};
  int pulse=(gl_InstanceID/${St.length})%${fn+1};
  vec3 anchor=leak[source];
  vec3 group=hash(vec3(source,pulse,17));
  // The first pressure front comes through the shutter after impact.
  // One extra train vents the dislodged pocket at each leak.
  float pressure=breachAge-1.72-.27*(anchor.x-7.5);
  // Members of a train share their release window but separate as
  // the larger beads overtake the fines. Even the smallest reach the
  // ceiling and slide away before this slot gets reused.
  float period=18.6+float(source)*.38;
  float emission=period*(float(pulse)+.48*group.y)/${fn}.+s.y*(.52+.93*group.z);
  float age=mod(time+float(source)*4.31-emission,period);
  if(pulse==${fn}){
    age=pressure-.12*group.x-.31*s.y;
    if(age<=.0||age>period)return;
  }
  // A larger cap pinches off first, leaving a train of smaller
  // satellites. The hollow post and the belt trap the most air.
  bool pocket=source==5||source==6;
  float size=.00161+.0092*j.z*j.z;
  float lead=1.-smoothstep(.0,.114,s.y);
  size=mix(size,(pocket?.018:.012)*(.81+.19*j.z),lead);
  if(source==2||source==3)size*=.77;
  float swell=.058+.15*j.z;
  float riseTime=max(.0,age-swell);
  float speed=.205+.115*smoothstep(.001,.007,size)+.037*s.z+.033*lead;
  float rise=speed*(riseTime-.16*(1.-exp(-6.25*riseTime)));
  // The sagging acoustic tiles hang 0–7 mm below the ceiling datum.
  const float overhead=-.428;
  float path=overhead-anchor.y;
  float cling=(rise-path)/speed;
  float a=smoothstep(.0,.09,age)*(1.-smoothstep(.23,1.37+.55*j.y,cling));
  if(a<.002)return;
  float h=min(1.,rise/path);
  float attached=smoothstep(-.09,.049,cling);
  float large=smoothstep(.0025,.009,size);
  float throb=sin((10.8+4.3*s.x)*time+phase);
  float flatter=mix(1.-large*(.246+.092*throb+.143*lead),.21,attached);
  // At contact the dome spreads without gaining volume. During flight
  // the pressure drop over three metres adds about 9% to the radius.
  float radius=size*smoothstep(.0,swell,age)*(1.+.029*min(path,rise))/pow(flatter,.333);
  float drift=smoothstep(.0,.19,rise);
  float flow=time-max(.0,cling);
  vec2 curl=vec2(sin(1.52*flow+3.09*h*path+group.x),cos(1.73*flow+4.93*h*path+group.y));
  vec2 wobble=vec2(sin(8.5*flow+phase),cos(7.1*flow+phase));
  vec2 width=(s.xz-.5)*(.044+.221*h)+.062*curl+.019*large*wobble;
  vec3 p=anchor;
  p.xz+=drift*width+vec2(.141,.083)*h*(.59+group.z+.37*storm);
  float wake=smoothstep(.0,.81,pressure)*(1.-smoothstep(.81,4.95,pressure));
  p.xz+=drift*wake*vec2(.103,.037*sin(pressure*2.54));
  float release=smoothstep(.0,.28,age);
  if(source==0)p.xz+=vec2(.008,.018)*release;
  if(source==1)p.xz+=vec2(-.462,.887)*(.007+.065*release);
  if(source==2)p.xz-=vec2(.025,.007)*release;
  if(source==3)p.xz+=vec2(.002,-.019)*release;
  if(source==4){
    // Follow the pivot cap out from under the angled return grille.
    p.x=anchor.x+.022*h-drift*abs(width.x);
    p.z=anchor.z-.092*release-abs(p.z-anchor.z)-drift*.037;
  }
  if(source==5){
    // Deflect into the aisle before reaching the torn shutter cable.
    p.xz+=vec2(.038,.021)*release+vec2(.34,.208)*smoothstep(.0,1.12,rise);
    p.z+=.09*h;
  }
  if(source==6)p.z+=.032*release+.178*smoothstep(.0,.47,rise);
  // The bottle sits below a return vent. Beads over that bay disappear
  // into the grille. On solid tiles the sliding cap stops at the T-bar.
  if(source==3&&p.x>17.15&&p.z< -8.1)a*=1.-smoothstep(-.24,-.08,cling);
  if(cling>.0){
    vec2 pitch=vec2(.6,1.2);
    vec2 tile=fract((p.xz-vec2(14.75,-10.5))/pitch);
    vec2 gap=max(vec2(.0),vec2(1.-tile.x,tile.y)*pitch-.013-radius);
    p.xz+=vec2(1.,-1.)*min(gap,vec2(.089,.041)*cling);
  }
  p.y=min(anchor.y+rise,overhead-flatter*radius);
  p+=diverPush(p)*drift*(1.-attached);
  placeBubble(p,radius,flatter,a,large,throb);
}

// A dry suit traps much more air on a running plunge than on a gentle
// duck-dive. The entrained column follows the entry trajectory briefly,
// slows under drag and rises through the surface. It stays in the pool
// when the player turns, swims away or goes back up.
uniform vec4 diveSite,diveVelocity;
void entryAir(vec3 s,vec3 j,float phase,vec3 scatter){
  float power=diveVelocity.w;
  float t=diveSite.w;
  if(t>3.2||power<.01||j.z>.15+1.24*power)return;
  float delay=s.y*s.y*(.13+.29*power);
  float age=t-delay;
  if(age<.0)return;
  float size=.00087+.0075*j.x*j.x*j.x;
  if(dot(scatter,scatter)>.0)size=min(.0026,size*.31+.00047);
  float large=smoothstep(.002,.008,size);
  float spread=(.152+.428*s.z+.174*power)*(1.+.55*age);
  vec2 radial=vec2(sin(phase),cos(phase));
  // The bow wave rolls ahead of a fast landing. A stationary duck-dive
  // sheds air symmetrically around the shoulders instead.
  float carry=delay+.228*(1.-exp(-4.39*age));
  vec2 bow=diveVelocity.xz/max(2.64,length(diveVelocity.xz));
  vec3 p=diveSite.xyz;
  p.xz+=diveVelocity.xz*carry+radial*spread+bow*(.06+power*(.25+.43*s.x))+
    vec2(sin(age*10.3+phase),cos(age*9.+phase))*(.009+.033*age);
  float drawdown=clamp(-diveVelocity.y,.37,6.4);
  p.y-=.08+drawdown*(.27+.58*s.x)*carry+.14*j.z;
  p.y+=(.177+.16*large+.064*s.z)*age;
  p+=scatter*(.032+.146*age);
  float throb=sin((11.+4.7*s.x)*age+phase);
  float flatter=1.-large*(.23+.12*throb);
  float a=smoothstep(0.,.059,age)*(1.-smoothstep(1.1,2.67,age))*smoothstep(.0,.094,poolLevel-p.y);
  if(a<.001||abs(p.x)>7.5||abs(p.z+12.5)>12.5)return;
  placeBubble(p,size,flatter,a,large,throb);
}

void placeBubble(vec3 p,float radius,float flatter,float a,float large,float throb){
  vec3 centre=(viewMatrix*vec4(p,1.)).xyz;
  if(centre.z>-.11)return;
  float d=length(centre);
  a*=below*smoothstep(.19,.54,d)*(1.-smoothstep(6.2,13.45,d));
  if(a<.002)return;

  // Project the flattened spheroid along gravity even when the swimmer
  // rolls or looks straight up. An air cap viewed from below stays round.
  vec2 up=viewMatrix[1].xy;
  float vertical=sqrt(max(.0,1.+(flatter*flatter-1.)*dot(up,up)));
  up=dot(up,up)>.00001?normalize(up):vec2(0.,1.);
  vec2 right=vec2(up.y,-up.x);
  float px=-2.*centre.z/(projectionMatrix[1][1]*pointViewport.y);
  float footprint=min(radius/px,.021*pointViewport.y);
  vec2 halfSize=max(vec2(1.46),footprint*vec2(1.,vertical))*px;
  vec2 offset=position.xy*halfSize;
  vec3 toEye=(cameraPosition-p)/d;
  vec3 lamp;
  vec3 hue=particleLight(p,toEye,lamp);
  vec3 halfway=normalize(mat3(viewMatrix)*(lamp+toEye)+vec3(.0,.0,.0001));
  vec3 signDelta=p-vec3(14.9,-1.29,-12.04);
  float ruby=1./(1.+3.7*dot(signDelta,signDelta));
  hue+=ruby*vec3(1.46,.112,.069);
  // Keep a sliver of reflected light as the bright edge falls below
  // one pixel. Area coverage alone erases the train after resolve.
  float coverage=min(1.,footprint*(.79+.27*vertical));
  hue=min(vec3(3.4),hue*.88+sqrt(hue)*vec3(.44,.69,.82));
  glow=vec4(hue,a*coverage);
  drop=vec4(footprint,large*throb,up);
  shine=vec3(dot(halfway.xy,right),dot(halfway.xy,up),halfway.z);
  centre.xy+=right*offset.x+up*offset.y;
  gl_Position=projectionMatrix*vec4(centre,1.);
  q=position.xy;
}`,ai=`
vec4 airLens(){
  float px=drop.x;
  float resolved=smoothstep(.95,2.,px);
  vec2 v=q;
  v.y+=resolved*drop.y*(.107*v.x*v.x-.048);
  float rr=dot(v,v);
  if(rr>=1.)discard;
  vec3 n=vec3(v,sqrt(1.-rr));
  float spec=pow(max(.0,dot(n,shine)),mix(24.,115.,smoothstep(1.4,6.,px)));
  // The inside of the lower rim catches a softer image of the tube.
  vec2 echo=v+.93*shine.xy;
  float second=exp(-42.*dot(echo,echo));
  vec3 radiance=glow.rgb*particleGain();
  float pin=1.-smoothstep(.0,1.,rr);
  vec3 spark=radiance*(.88+.89*max(.0,v.y)+.61*spec);
  if(resolved<.001)return vec4(spark,glow.a*pin);
  // The critical sine for the water-to-air interface is 1/1.333.
  // Inside that circle the bubble acts as a negative lens. Across the
  // thin silver caustic the view switches to total internal reflection.
  float aa=min(.16,.64/px);
  float reflection=smoothstep(.5628-aa,.5628+aa,rr);
  float band=1.-smoothstep(.0,.079+aa,abs(rr-.5628));
  vec3 incident=vec3(.0);
  float focus=smoothstep(1.75,4.1,px);
  if(focus>.0){
    vec2 screen=gl_FragCoord.xy/pointViewport;
    vec2 direction=v.x*vec2(drop.w,-drop.z)+v.y*drop.zw;
    float bend=inversesqrt(max(.041,.563-rr));
    float offset=mix(min(53.,px*3.2)*bend,min(71.,px*6.1)*n.z,reflection);
    vec2 uv=clamp(screen+direction*offset/pointViewport,vec2(.001),vec2(.999));
    // Reject foreground taps from fingers, cage bars and the till edge.
    float depth=texelFetch(throughDepth,ivec2(uv*pointViewport),0).x;
    incident=textureLod(throughMap,depth<gl_FragCoord.z?screen:uv,0.).rgb;
  }
  float rim=.074+.83*max(.0,v.y)+.72*band;
  vec3 shell=incident*focus*(1.-.57*reflection);
  shell+=radiance*(rim*reflection+5.7*spec+.94*second+.21*band);
  float opacity=max(focus,.23+.55*reflection+.35*band+.8*spec+.29*second);
  opacity*=1.-smoothstep(1.-aa*1.75,1.,rr);
  return vec4(mix(spark,shell,resolved),glow.a*mix(pin,min(1.,opacity),resolved));
}`,{sin:me,cos:Xn,min:Ne,max:Ge,floor:Oe,hypot:ye,abs:Lt}=Math,Ve=15,oi=-24.5,si=-46,ri=[237,74,136,61,304,119,268,101,96,282,108,327];function ae(e,t,a){const n=Ge(0,Ne(1,(a-e)/(t-e)));return n*n*(3-2*n)}function Ft(e,t,a,n=.042){e.setTargetAtTime(t,a,n)}function Ta(e,t,a,n=!1){const{x:p,y:s,z:f}=t.eye;if(e.track){const{at:g,origin:d,target:y}=e.track,w=ae(g,g+y[0],t.breachAge);e.x=d[2]+(y[1]-d[2])*w,e.y=d[3]+(y[2]-d[3])*w,e.z=d[4]+(y[3]-d[4])*w,w===1&&(e.track=void 0)}let o=e.x-p,i=e.y-s,h=e.z-f,r=ye(o,i,h),c=0;function u(g,d,y,w){const b=g-p,k=d-s,T=y-f,M=ye(b,k,T)+ye(e.x-g,e.y-d,e.z-y);r+=(M-r)*w,o+=(b-o)*w,i+=(k-i)*w,h+=(T-h)*w,c=w}if(e.z<Ve&&f>Ve&&u(-8,1.7,Ve,ae(0,3,f-Ve)),e.z>Ve&&e.y<6&&f<Ve&&u(-8,1.7,Ve,ae(0,4,Ve-f)),!c&&e.y<10&&e.y>=0&&f<9&&f>-40&&(e.y>=5&&e.x>10.5&&s<4.42||s>=5&&p>10.5&&e.y<4.42)){const g=p+(e.x-p)*(4.72-s)/(e.y-s);if(g>10.5){const d=ye(p-10.5,s-4.72),y=ye(e.x-10.5,e.y-4.72);u(10.5,4.72,f+(e.z-f)*d/(d+y),ae(10.5,11.78,g))}}if(e.y>=0&&p>7.5&&s<-.34&&u(7.5,-1.6,-10.5,ae(7.5,10,p)),e.submerged&&e.x>7.5!=p>7.5){const g=(7.5-p)/(e.x-p),d=f+h*g,y=s+i*g,w=Ne(-8,Ge(-13,d)),b=Ne(-.42,y);u(7.5,b,w,ae(0,1.52,ye(d-w,y-b)))}const l=Ge(.5,ye(o,i,h)),m=(o*Xn(t.yaw)-h*me(t.yaw))/l*(e.submerged?.68:1),x=Ge(0,(o*me(t.yaw)+h*Xn(t.yaw))/l),z=e.level*(1-.62*c)/ye(1,r/e.reach)*(e.submerged?t.below:1),v=e.hz*(1-.79*c)*(1-(e.submerged?.23:.58)*x);return n?(e.gain.gain.value=z,e.stereo.pan.value=m*.94,e.filter.frequency.value=v):(Ft(e.gain.gain,z,a),Ft(e.stereo.pan,m*.94,a,.024),Ft(e.filter.frequency,v,a)),r}const tn=[[-19.57,"vault",-3.37,20.59,3,.139,.89],[-14.4,"speaker",5,4,-39.85,.41],[-11.38,"vault",-3.37,20.59,-34,.217,1.09],[-8.2,"strain1",-5,20,-17,.33],[-6.88,"strain0",-1,19.8,-21,.56],[-5.06,"vault",-3.37,20.59,-22.05,.396,.83],[-3.57,"crack0",-3,20,-19.45,.61],[-2.26,"stall",8,5,-10.5,.36],[-2.13,"strain",10.35,3.15,-7,.29],[-1.55,"trip",10.35,3.15,-7,.66,.78],[-1.47,"arc",-18.35,3.15,.5,.44],[-.8,"ignite",10.35,3.15,-7,.52,.9],[-.72,"arc",-13,3.15,8.85,.45,1.06],[-.59,"crack1",-4,20,-17,.76],[0,"crack0",-3.37,20.61,-19.45,.81,.64],[.13,"trip",-18.35,8.15,-30,.47],[.2688,"shatter",-3.5,20.2,-19.45,1.17],[.33,"strain1",2,19.2,-22,.78],[.72,"arc",9.25,3,-40.54,.54,.83],[1.06,"trip",-15.57,.77,-16.6,.48,.78],[1.72,"impact",-3,.1,-17,1.14],[1.8,"crack0",16.288,1.6,-15.498,1.16,1.15],[1.8,"glassFall",14.5,.04,-15.498,.69],[1.93,"shutter",16.15,1.1,-8.19,.71,1,[.56,15.61,.71,-11.14]],[1.99,"crowns",-4.7,.08,-17,.383,1.13,[.52,-1.44,.08,-16.66]],[2.16,"wave0",-7.46,0,-16,.42,1,[.86,-7.46,0,-12.6]],[2.39,"trip",10.35,3.15,-22,.49,1.11],[2.8,"arc",-4.5,2,20,.59,.91],[2.89,"wave1",-2.7,0,-24.98,.65,1,[1.24,2.28,0,-24.98]],[3.33,"rattle",10.12,5.08,-10.5,.24],[3.88,"strain0",3.1,19,-23,.52],[4.31,"crack1",16.18,3.98,-6.72,.85],[4.38,"wave0",-6,0,0,.64,1,[.9,-2.84,0,0]],[4.7,"crack0",16.288,1.38,.583,1.19,.9],[4.7,"glassFall",14.5,.04,.583,.69,1.05],[4.72,"shatter",2.25,19.3,-21.8,1.11,.83],[4.77,"shutter",.97,1.13,14.78,.58,1.08,[.535,3.94,.57,14.1],20],[5.02,"crack1",5.5,18,-24.3,.72,.91],[5.02,"rattle",16.18,3.97,-6.72,.51,1.28],[5.17,"lap",4,0,0,.39],[5.27,"rattle",11.55,3.84,14.61,.34,1.21,null,14],[6.08,"wave1",-7.5,0,-1,.54,1,[1.04,-7.46,0,-5.46]],[6.42,"wave0",-.98,.12,-10.5,.39,1.17],[6.44,"crowns",2.25,.1,-20.72,.34,.87,[.63,4.25,.1,-19.72]],[6.97,"entry",2.21,.1,-20.48,.47,.72],[7.31,"ceramic",-5.24,.79,-31.34,.43,.93],[7.55,"wave1",4,.1,-24.9,.61,1.12],[8.44,"vault",-3.37,20.59,-10,.49,.96],[9.97,"crack0",-5.5,20,-9.2,.69,.91],[10.4,"shatter",-2.65,20,-6,1.13,1.14],[10.46,"shutter",12.53,1.13,-45.76,.53,1.13,[.53,14.16,.51,-45.01],21],[10.71,"strain1",-.1,19.8,-3.1,.56,1.19],[10.95,"rattle",-24.12,3.85,1.6,.39,.73,null,16],[12.12,"crowns",-3.75,.09,-4.68,.42,.95,[.67,-1.43,.09,-3.63]],[12.81,"entry",-4.64,.1,-5.73,.51,.89],[13.27,"wave0",-3.3,0,0,.83,.91],[15.46,"deadLine",-18.55,4,-14,.43],[15.51,"deadLine",10.35,3.15,-7,.195,.988],[18.995,"rattle",-11.08,3.98,-45.64,.42,.83,null,19],[20.253,"rattle",-11.24,.49,-45.36,.58,.65,null,21]];for(const[e,t,a,n,p,s]of[[4.9,16.288,-23.473,-1,0,1.12],[5,-16.803,-45.788,0,1,.93],[10.4,16.288,13.727,-1,0,.85],[10.5,-24.288,13.567,1,0,1.07],[10.7,14.532,14.788,0,-1,1.18],[18.4,-24.288,-25.227,1,0,.88],[18.6,10.882,-45.788,0,1,1.04]])tn.push([e,"crack1",t,1.42,a,.83,s,null,11],[e,"glassFall",t+1.27*n,.04,a+1.27*p,.56,1+.33*(s-1),null,10]);tn.sort((e,t)=>e[0]-t[0]);const ii=[[12.12,-7.79,.01,-1.2,.69,.41],[12.12,-5.59,.02,.35,.41,1.7],[6.44,4.17,0,-25.29,.56,.12],[6.44,7.77,0,-22.6,.72,.84],[2.9,10.69,5,-14.3,.31,.34],[3.9,7.8,0,-16.6,.47,.56]],qa=(e,t,a)=>Oe(e*t+a+.162*me(e*t*3.31+a*7.1)),li=St.map(([e,t,a],n)=>{const p=(n*5+1)%6,s=18.6+n*.38,f=n*.1031%1,o=p*.1137%1,i=17*.0911%1,h=f*(o+17.07)+o*(i+17.07)+i*(f+17.07),r=(f+i+2*h)*(o+h)%1,c=n*4.31-s*(p+.48*r)/6-.17,u=1.72+.27*(e-7.5)+.18,l=n===5||n===6;return{x:e,y:t,z:a,period:s,phase:c,at:u,range:l?5:3.76,pitch:l?.78:n===2||n===3?1.34:1}}),ci=[["link",12.95,-.64,-6.3,16.8,5.8,.19,5],["link",14.84,-2.76,-9.19,10.27,4.2,.23,6],["pocket",7.32,-.52,-8.6,11.31,5.6,.25,6],["pocket",-7.36,-.31,-16.5,7.46,1.7,.26,7],["link",-3.4,-2.98,-10.5,14.1,9.2,.28,8]];function pi(e){const t=Ge(0,10.56-e);return 3.05+.245*t+.518*(1-Math.exp(-.75*t))}function fi(e){if(e<=3.05)return 10.56;if(e>=6.4)return-1;let t=(e-3.05)*3.45;for(let a=0;a<2;a++){const n=Math.exp(-.75*t);t-=(.245*t+.518*(1-n)+3.05-e)/(.245+.3885*n)}return 10.56-t}function hi(e,t,a,n,p){if(p)return n>pi(e);if(t<4)return n>1.72&&a<Ve;if(e<10.5||a<-27||a>-3)return!1;for(const[s,f,o,i]of It){const h=ye((e-s)*(e<s?.63:1.14),a-f);if(n>o+Ge(0,h-i))return!0}return!1}const Xt=(e,t)=>1+.21*me(4.34*e+t.z)+.14*me(9.72*e)+.075*me(22.56*e+t.x*11);function di(){let e,t,a,n,p,s,f,o,i,h,r,c=!1,u=!1,l=0,m=.6,x=0,z=!1,v,g=-10,d,y,w=-1/0;const b=new Map,k=new Set,T=new Map;function M(B,V){if(!e)return;const C=B==="hall",W=e.createBuffer(V.length,V[0].length,C?e.sampleRate:ss);for(let E=0;E<V.length;E++)W.copyToChannel(V[E],E);C?s.buffer=W:T.set(B,W)}function A(B){e=new B({latencyHint:"interactive"}),t=e.createGain(),t.gain.value=0;const V=e.createBiquadFilter(),C=e.createDynamicsCompressor();V.type="highpass",V.frequency.value=29,C.threshold.value=-8,C.knee.value=5,C.ratio.value=9,C.attack.value=.003,C.release.value=.21,t.connect(V).connect(C).connect(e.destination),a=e.createBiquadFilter(),a.frequency.value=14500,a.Q.value=-2,n=e.createGain(),a.connect(n).connect(t),p=e.createGain(),p.gain.value=.25,s=e.createConvolver(),s.normalize=!1,p.connect(s).connect(a),v=globalThis.crypto?.getRandomValues?.(new Uint32Array(1))[0]||81391,f=new rs(()=>new Worker(new URL(""+new URL("audio.worker-DDccS0_7.js",import.meta.url).href,import.meta.url),{type:"module"})),f.send({seed:v,rate:e.sampleRate},({name:W,pcm:E})=>M(W,E))}function F(){if(!u)try{const B=globalThis.AudioContext||globalThis.webkitAudioContext;if(!B)return;e||A(B),clearTimeout(i),e.state!=="running"&&e.resume().catch(()=>{})}catch{K()}}function L(B,V,C,W,E,O,D,_,Z=!1,se=0,H=!1){const re=T.get(B);if(!re||!Z&&k.size>42)return;const ee=e.createBufferSource(),le=e.createGain(),oe=e.createStereoPanner();ee.buffer=re,ee.loop=Z,ee.playbackRate.value=C;const pe={src:ee,stereo:oe,gain:le,x:W,y:E,z:O,reach:D,hz:_,level:V,submerged:H&&W!=null},ie=e.currentTime;let ne=0;W==null?(le.gain.value=V,oe.pan.value=se,ee.connect(le)):(pe.filter=e.createBiquadFilter(),pe.filter.Q.value=-1,ee.connect(pe.filter).connect(le),ne=Ta(pe,h,ie,!0)/(h.below>.5&&E<0?1480:343)),le.connect(oe).connect(H?t:a),H||le.connect(p),ee.onended=()=>{ee.disconnect(),pe.filter?.disconnect(),le.disconnect(),oe.disconnect(),k.delete(pe)},k.add(pe);const de=Z?(h.time*C+.11*Lt(W+O))%re.duration:0;return ee.start(ie+(Z?0:ne),de),pe}function P(B,V,C,W,E,O=1,D=21,_=10800){return L(B,E,O,V,C,W,D,_)}function j(B,V,C,W,E,O,D,_){L(B,E,O,V,C,W,D,_,!1,0,!0)}function q(B,V,C=0,W=1,E=!1){L(B,V,W,null,null,null,0,0,!1,C,E)}function S(B,V,C,W,E,O,D,_,Z=1,se=!1){let H=b.get(B);if(H)if(O<5e-4){if(H.offAt??=e.currentTime+.42,e.currentTime>=H.offAt){H.src.stop(),b.delete(B);return}}else H.offAt=void 0;else{if(O<5e-4||(H=L(V,O,Z,C,W,E,D,_,!0,0,se),!H))return;b.set(B,H)}H.level=O,H.hz=_,H.x=C,H.y=W,H.z=E}function I(B,V,C,W,E,O,D,_,Z,se,H){const re=C-W+E,ee=Ne(1,Ge(0,re/E)),le=.13+(1-ee)*(20.23+4.905*E*E*ee),oe=O+(_-O)*ee,pe=D+(Z-D)*ee,ie=ae(W,W+.41,C),ne=B===17?1.63*V+1.44:1.33*V+4.12,de=.5+.36*me(ne)+.24*me(ne*2.48),ce=.36*ae(0,.41,re)+ie*(.22+.65*ae(.15,.8,de));S(B,"rain",oe,le,pe,se*ce,15,4350+3920*ie,H)}function U(B,V){const{time:C,storm:W,impact:E,breach:O,breachAge:D,below:_,eye:{x:Z,y:se,z:H}}=B,re=ae(-.2,3,H-Ve),ee=ae(7.5,11,Z)*ae(-.2,-1,se),le=ae(1.15,1.64,D)*ae(1.99,1.71,D),oe=1-.32*ae(-.108,.005,V-g)*ae(.81,.09,V-g),pe=(1-.89*le)*oe,ie=E*oe*(.88+.072*me(C*1.97)+.054*me(C*3.12)),ne=(.119+.166*W)*pe,de=ae(1.9888,3.6,D),ce=ae(23.2,23.27,C)*(1-ae(23.56,23.94,C)),he=1-ae(22.45,22.5,C)+.83*ce;S(0,"glass",-15,17,-1,ne*ae(16.25,18.56,C),25,7400,.86),S(1,"glass",7.6,16.6,-18,ne*ae(15.63,17.8,C),28,6030,1.11);const N=.93*me(2.27*C);S(2,"drain",6.5-.21*me(5.34*C-3.63*N),.05,-16.8+N,.28*oe*ae(3.9,5.3,D)*(1+.126*me(6.67*C+N)),12,8110),S(3,"drain",-7.6,.04,-1.22,.19*ae(3.6,6.5,D),3.3,7120,1.31),S(4,"steps",8.9,4,-10.5,.135*ae(-2.16,-2.78,D),8.1,2670),S(5,"sign",9.25,3,-40.54,.095*ae(.76,.72,D),5,6730),S(6,"sign",-4.5,2,Ve+5,.089*ae(2.84,2.8,D),4,6530,1.07);const X=ae(-8.74,-.18,D);S(7,"gasket",-3.5,20,-28+8.55*X,(.063*X+.164*W)*pe*(1-.57*ae(.2688,.89,D)),22,2100+1270*X),S(8,"rain",-3,.1,-17,.232*de,16,9450);const te=Ne(1,Ge(0,(D-.2688)/1.4512)),ue=20.35*(1-te)+4.905*1.4512**2*te*(1-te);S(9,"mist",-3,8+.61*ue,-20.64+2.74*te,.27*O*pe*ae(0,.29,te),20,8e3,1.19);const be=.6*me(4.31*C)+.4*me(6.73*C),fe=Math.exp(-5.1*(D-2.47)**2);S(10,"pressure",-3,.1,-17,.5*ie*(1+.12*be+.15*fe),24,2570,.74),S(11,"mist",-3+1.44*me(2.01*C),.6,-17+.24*me(3.7*C),.32*ie,13,7170,.87);const Ce=Ne(10.56,Ge(fi(D),(Z+.54348*se+.1477)/1.29537)),Pe=Ne(5,Ge(0,(Ce-.5)*.54348));S(12,"comb",Ce,Pe+.09,-10.5,.202*oe*ae(3.05,4.4,D),4.4,7030,.97),S(22,"drain",-1-.16*me(6.37*C),.12,-10.5,.17*oe*ae(6.42,7.75,D),5,4290,.81),I(13,C,D,12.81,1.985,-3.86,-9.892,-4.64,-5.73,.29*oe,.89);const De=ae(.04,2.74,B.poolLevel-se),ht=.226+.087*De+.131*ie+.048*Ne(1,B.speed||0);S(14,"current",Z,se,H,_>0?ht*(1-.6*ee):0,4,665,.76,!0),S(15,"steps",14,-2.7,-4.75,ee*.073,3.6,425,.78,!0),S(16,"glass",-11.5,18.9,-34,ne*.9*ae(15,16.78,C),22,6880,.98),I(17,C,D,6.97,1.94,-1.292,-20.75,2.21,-20.48,.221*oe,1.17),S(18,"steps",-15.57,.77,-16.6,.065*ae(1.23,1.06,D),3.8,1140,.81),S(19,"sign",10.35,3.15,-7,.131*he,11,4800,.997),S(20,"air",-11,5,6,.136*he,18,1740,.93),S(21,"air",8,4,-25,.112*he,21,2360,1.21);for(let Be=0;Be<bt.length;Be++){const je=bt[Be],Ze=D-je.open-je.flight,Te=ae(8.8,3.3,ye(Z-je.x,se-5.2,H-je.z)),Tt=Te>0?Xt(Ze,je):0,nt=.34*It[Be][3]*Te*oe*ae(0,.73,Ze)*Tt;S(23+Be,"spate",je.x,5.2,je.z,nt,3.1,8570,.145/je.radius)}for(const Be of k)Be.filter&&Ta(Be,B,V);Ft(a.frequency,14500*Math.pow(.035,_)*(1-.28*De)*(1-.41*ee),V,.025),Ft(n.gain,1-_*(.28+.15*De+.24*ee),V,.034);const Mt=.321-.049*O-.032*ae(4.72,5.29,D)-.021*ae(10.4,10.99,D);Ft(p.gain,Mt*(1-.7*_)*(1-.51*re),V)}function $(B){const{strike:V,eye:C}=B,W=la(V),E=ri[W],O=ca(V),D=E*O.x,_=E*O.y,Z=E*O.z,se=-4+D,H=6+_,re=-15.5+Z,ee=ae(295,84,E),le=.87+.14*me(2.38*V)+.084*ee;g=e.currentTime+ye(C.x-se,C.y-H,C.z-re)/343;const oe=Ne(6,Ge(-6,-4+O.x*6)),pe=Ne(-1,Ge(-24,-15.5+O.z*8));y={at:B.time+ye(oe-se,H,pe-re)/343,px:oe,pz:pe,near:ee,pitch:le},P("bolt"+(W&1),se,H,re,.84+.32*ee,le,244,1520+6350*ee);const ie=W&1?1:-1;P("bolt"+(1-(W&1)),-4+D+ie*.68*Z,H*1.37,-15.5+Z-ie*.68*D,.39*ee+.18,le*.81,196,1930),P("roll"+(W&1),-4+D-ie*Z,H*1.53,-15.5+Z+ie*D,1.05,le,411,1160+570*ee),B.breachAge>0&&(d={at:B.time+.55,lamp:po(V),retry:$n(V),pitch:.94+.09*Xn(V),chatter:fo(V),fascia:ee>.7&&B.breachAge>5.5?B.time+ye(se-16.18,H-3.98,re+6.72)/343+.085:1/0})}function G(B){const{time:V,eye:{x:C,y:W,z:E}}=B;if(y&&V>=y.at){const{px:D,pz:_,near:Z,pitch:se}=y;if(y=void 0,B.below>.05){const H=C>7.5;j("load",H?12.95:D,H?-.54:-.23,H?-6.3:_,(.13+.27*Z)*(H?.64:1),se,13,H?185:291)}}if(B.below<.05)return;const O=V/5.84;if(Oe(O)>Oe(r.time/5.84)){const D=ae(11.6,5.7,ye(C-13.616,W+2.65,E+11.71));D>0&&j("scan",13.616,-2.65,-11.71,.34*D,1,3.25,2080)}if(!(C>7.5&&Lt(O-Math.round(O))<.085)){if(C>3.6&&V-w>.68)for(const D of li){if(Lt(C-D.x)>D.range||Lt(E-D.z)>D.range)continue;const _=B.breachAge>=D.at&&r.breachAge<D.at;if(!_&&Oe((V+D.phase)/D.period)===Oe((r.time+D.phase)/D.period))continue;const Z=ae(D.range,.44*D.range,ye(C-D.x,W-D.y,E-D.z));if(!(Z<.02)){j("pocket",D.x,D.y,D.z,Z*(_?.216:.154),D.pitch*(.98+.052*me(V+D.z)),2.5,1670),w=V;break}}for(const[D,_,Z,se,H,re,ee,le]of ci){if(Lt(C-_)>le||Lt(E-se)>le)continue;const oe=ye(C-_,W-Z,E-se);if(oe>=le)continue;const pe=Oe((V+re)/H+.16*me(.29*V+re));if(pe===Oe((r.time+re)/H+.16*me(.29*r.time+re)))continue;const ie=.92+.18*me(pe*3.57+re);j(D,_,Z,se,ee*ae(le,le*.56,oe),ie,3,1690)}}}function Y(B,V){const{time:C,breachAge:W,eye:{x:E,y:O,z:D},speed:_=0,swimming:Z,grounded:se,below:H,strike:re}=B;for(const ne of bt){const de=ne.open-.104;if(W>=de&&r.breachAge<de&&P("cap",ne.start,ne.y,ne.z,.47,.145/ne.radius,6.6),W<ne.open+.68||ye(E-ne.x,O-6.6,D-ne.z)>6.5)continue;const ce=1.35,he=W-ne.open,N=r.breachAge-ne.open;Xt(he,ne)>ce&&Xt(N,ne)<=ce&&P("flap",ne.start,ne.y,ne.z,.21,.145/ne.radius,2.4);const X=ne.flight+.31;ne.x>14&&he>X+.68&&Xt(he-X,ne)>ce&&Xt(N-X,ne)<=ce&&P("pane",16.18,5.84,ne.z,.14,1+.08*me(C),2.2)}if(r.breachAge<tn[tn.length-1][0])for(const ne of tn){if(W<ne[0])break;if(r.breachAge>=ne[0])continue;const[de,ce,he,N,X,te,ue=1,be,fe]=ne,Ce=fe?te*ae(fe,fe*.53,ye(he-E,N-O,X-D)):te;if(Ce<1e-4)continue;const Pe=ce==="glassFall"?ae(4.78,7.39,de+.59):0,De=P(ce,he,N,X,Ce*(1-.25*Pe),ue,21,10800-7300*Pe);De&&be&&(De.track={at:de,origin:ne,target:be}),(ce==="shatter"||ce==="impact"||ce==="speaker")&&(P(ce,2*oi-he,N,X,te*.28,ue,24,3290),P(ce,he,N,2*si-X,te*.21,ue,24,2070)),H>.05&&(ce==="impact"||ce==="entry"||de===6.42)&&(E>7.5&&ce==="impact"?j("load",7.48,-1.36,-10.5,.235,.83,6.8,214):j("load",he,-.19,X,.34*te,ue,8,371),j("pocket",he,-.64,X,.35*te,ue*.86,6,1290)),H>.05&&ce==="crowns"&&ye(E-he,D-X)<7.5&&j("crowns",he,-.33,X,.44*te,ue*.72,4.3,1050)}const ee=Oe(Ne(0,W));if(ee>Oe(r.breachAge)&&P("tick"+(ee&1),3.7,8.2,-10.5,.107,.76,7),re>r.strike&&$(B),G(B),d){const{at:ne,lamp:de,retry:ce,pitch:he,chatter:N,fascia:X}=d,te=ue=>r.time<ne+ue&&C>=ne+ue;r.time<X&&C>=X&&P("rattle",16.18,3.98,-6.72,.35,he*.83,10),te(0)&&P("trip",...de,.42,he*.85,14),te(ce)&&P("ignite",...de,.35,he,13),N&&te(ce+.41)&&P("strain",...de,.19,he,10),N&&te(ce+.98)&&P("arc",...de,.56,he,14),C>ne+1.8&&(d=void 0)}const le=B.cameraTime??C;Oe(le/17.83)>Oe(r.clock/17.83)&&P("ball",-11,1,Ve+4,.24,.96,4);for(const[ne,de,ce,he,N,X]of ii){if(W<ne||ye(E-de,O-ce,D-he)>6.8)continue;const te=qa(C,N,X);te>qa(r.time,N,X)&&P("drip"+(te&1),de,ce,he,.123,.96+.23*me(te+X),2.1)}const oe=ae(1.15,6.3,-(B.pose?.vy??(O-r.y)/V));if(Z&&!r.swimming&&q("entry",.762+.193*oe,0,.969-.152*oe),!z&&H>.68?(z=!0,q("splash0",.7+.125*oe,0,.93-.134*oe,!0),oe>.36&&j("pocket",E,B.poolLevel-.36,D,.23*oe,.78,2.2,1250)):z&&H<.32&&(z=!1,q("splash1",.76,0,1.03,!0)),D>Re.z){m=.62;return}const pe=E>-.84&&E<10.56&&Lt(D+10.5)<1.83&&O>(E-.5)*.54348+.67,ie=hi(E,O,D,W,pe)?"step":"dry";if(se&&!r.grounded&&!Z&&!r.swimming&&(q(ie+4,.79,0,.76),m=0),_>.13&&(Z||se)){if(m+=V*(Z?.54+.55*_:_/(.48+.17*_)),m>=1){m%=1,x^=1;const ne=x?1:-1,de=.977+.066*me(le*4.79);if(Z)q("stroke"+x,.57,ne*.43,de),z&&q("sub",.21,-ne*.13,.86*de,!0);else{const ce=x+(pe?2:0)+(_>2.48?4:0);q(ie+ce,.61+.071*Ne(5,_),ne*.17,de);const he=ae(.004,.097,B.poolLevel);O<2.2&&D<Ve&&he>0&&q("lap",.29*he,ne*.25,.97*de)}}}else m=.62}function Q(B){if(!e)return;const V=!B.paused&&B.enabled!==!1,C=e.currentTime;if(c!==V&&(c=V,clearTimeout(i),Ft(t.gain,V?1.6:0,C,V?.09:.019),V?F():i=setTimeout(()=>e?.suspend().catch(()=>{}),150)),!V)return;if(f.failed){if(!o)o=!0,is(async()=>{const{delugeTakes:O}=await import("./audio-takes-BZoFx2lI.js");return{delugeTakes:O}},__vite__mapDeps([0,1,2,3,4,5,6,7]),import.meta.url).then(({delugeTakes:O})=>{e&&(o=O(e.sampleRate,v))});else if(o!==!0){const O=o.next();if(O.done)o=!0;else{const[D,_]=O.value;!T.has(D)&&!(D==="hall"&&s.buffer)&&M(D,Array.isArray(_)?_:[_])}}}h=B,C>=l&&(U(B,C),l=C+1/36);const W=B.cameraTime??B.time,E=W-r?.clock;if(E>0&&E<.7&&B.breachAge>=r.breachAge)Y(B,E);else if(E!==0){for(const O of k)O.src.loop||O.src.stop();z=B.below>.5,g=-10,d=void 0,y=void 0,w=-1/0,m=.62}r={clock:W,time:B.time,strike:B.strike,breachAge:B.breachAge,swimming:B.swimming,grounded:B.grounded,y:B.eye.y}}function K(){u=!0,clearTimeout(i),f?.dispose();for(const B of k)B.src.stop();k.clear(),b.clear(),T.clear(),e?.close().catch(()=>{}),e=null}return{start:F,update:Q,dispose:K}}function ui(e){const t=new fs,a=di(),n=Hr(e,t),p=matchMedia("(prefers-reduced-motion: reduce)").matches;let s=0,f=!1,o=0;function i(r,c,u=null){s=c.seconds??0,o=0,f=!!u&&!s,u||r.clearInput();const l=r.motion;return l.stop(),l.ladder=l.vault=l.flight=l.swim=null,l.yaw=l.targetYaw=c.yaw,l.pitch=l.targetPitch=c.pitch,n.reset(c.x-vt,c.y+1.54,c.z,c.yaw,c.pitch),u&&(l.targetYaw=u.targetYaw,l.targetPitch=u.targetPitch,n.carry(u)),h(r,0,{jump:u?.jumpHeld,tracking:r.xrInput&&{dx:0,dz:0,lift:r.xrInput.lift}})}function h(r,c,u={}){const l=r.motion;t.position.z<15.2&&(f=!1),f?o+=c:s+=c;const m=fa(s,p);m.cameraTime=s+o,c>0&&(l.look((u.turn||0)*1.82*c,(u.tilt||0)*1.34*c),l.yaw=$e.damp(l.yaw,l.targetYaw,65,c),l.pitch=$e.damp(l.pitch,l.targetPitch,65,c));const x=n.step(c,{x:u.right||0,z:u.forward||0,sprint:!!u.quick,dive:!!u.low,jump:!!u.jump||l.jumpBuffer>0,yaw:l.yaw,pitch:l.pitch,passageOpen:r.traverseOpen,tracking:u.tracking},m.poolLevel,m.cameraTime);l.jumpBuffer=0;const z=t.position,v=r.camera;v.position.copy(z),v.position.x+=vt,v.quaternion.copy(t.quaternion);const g=x.pose.position;return Object.assign(l.position,{x:g.x+vt,y:g.y-1.54,z:g.z}),Object.assign(m,x,{below:$e.smoothstep(m.poolLevel-z.y,-.045,.045)}),r.active&&a.update({...m,eye:z,yaw:l.yaw,enabled:r.audio,paused:!1}),m}return{reset:i,connect:n.connect,update:h,start:a.start,pause(){a.update({paused:!0})},seek(r){return f=!1,o=0,s=Math.max(0,r),fa(s,p)},dispose:a.dispose}}function vi(e,t){const a=e?8:12,n=e?64:128;return{bed:mi(a,41*a,66*a),apron:gi(n,4*n,t),vault:xi(4*n,3*n)}}function mi(e,t,a){const s=new Uint8Array(t*a).fill(128),f=r=>Math.round((r+24.5)*e),o=r=>Math.round((r+46)*e);function i(r,c,u,l,m=255){const x=f(r),z=f(c),v=o(l);for(let g=o(u);g<v;g++)s.fill(m,g*t+x,g*t+z)}function h(r,c,u){for(let l=o(c-u);l<o(c+u);l++){const m=(l+.5)/e-46-c,x=Math.sqrt(Math.max(0,u*u-m*m));s.fill(255,l*t+f(r-x),l*t+f(r+x))}}i(-7.5,7.5,-25,0,0),i(-2.45,7.5,-12.3,-8.7,79);for(let r=0;r<6;r++){const c=-6.25+2.5*r;i(c-.22,c+.22,.07,.45)}for(const r of[-19,11])for(const c of[-38,-30,-22,-14,-7,.5,7])h(r,c,.42);for(const r of[-13,-5,1,6])for(const c of[-40.5,9.5])h(r,c,.42);for(const[r,c,u]of[[-11.04,-4.03,1.08],[-11.7,-23.4,1.19],[1.12,-27.6,1.37],[8.55,5.61,.85],[-15,4.8,1.04]])h(r,c,u-.02);i(-17.545,-15.215,-18.036,-13.964),i(-11.62,-4.68,-37.54,-34.63),i(-24.5,16.5,15,20),i(-9.8,-6.2,15,15.64,128),i(-10.45,-5.76,15.63,19.54,128),i(-9.8,-8.28,15.075,15.22),i(-6.95,-6.2,15.075,15.22),i(-8.28,-6.95,15.075,15.22,130);for(let r=0;r<1.33*e;r++){const c=-6.943-.219*r/e;i(c-.069,c+.069,15.225+r/e,15.225+(r+1)/e)}return i(-10.43,-9.62,15.88,17.55),i(-6.57,-5.76,16.25,19.3),s}function gi(e,t,a){const n=new Uint8Array(e*t*4),p=6/e,s=a.filter(f=>f.x>11.5&&f.x<17.1&&f.minY<=5.04&&f.maxY>5.05&&f.z>-28&&f.z<-2).map(f=>({...f,c:Math.cos(f.rotationY),s:Math.sin(f.rotationY)}));for(let f=0,o=0;f<t;f++)for(let i=0;i<e;i++,o+=4){const h=10.5+(i+.5)*p,r=-27+(f+.5)*p;let c=h>16.21;if(h<11.5){for(const m of[-22,-14,-7])(h-11)**2+(r-m)**2<.451**2&&(c=!0);h<10.83&&Math.abs(r+10.5)<1.78&&Math.abs(Math.abs(r+10.5)-.9)>.605&&(c=!0)}else if(h>14.5)for(const m of s){const x=h-m.x,z=r-m.z;Math.abs(x*m.c-z*m.s)<.5*m.width&&Math.abs(x*m.s+z*m.c)<.5*m.depth&&(c=!0)}const u=Math.abs(r+16.8)<1.78,l=u||Math.abs(Math.abs(r+10.5)-.9)<.605||Math.abs(r+21.1)<.61||Math.abs(r+23.5)<.39||Math.abs(r+6.2)<.57;n[o]=+c,n[o+1]=l?u?2:1:0;for(const[m,[x,z,,v]]of It.entries())(h-x)**2+(r-z)**2<(1.78*v)**2&&(n[o+2]=m+1);n[o+3]=Math.round(255*Math.max(0,1-Math.max(0,Math.min(16.21-h,r+27,-3-r))/.47))}return n}const nn=Array.from({length:37},(e,t)=>ct(t,0)),it=[0];for(let e=1;e<nn.length;e++){const[t,a]=nn[e],[n,p]=nn[e-1];it.push(it[e-1]+Math.hypot(t-n,a-p))}const mo=Fe(0),hn=it.at(-1),Kn=Fe(32)-mo;function xi(e,t){const a=new Uint16Array(e*t*4),n=new Uint16Array(1152);for(const{cell:s,row:f,fx:o,offset:i}of Ut)n[32*s+f]=(o-88)*256+Math.round(i*255);const p=[];for(let s=0,f=0;s<e;s++){const o=mo+(s+.5)*Kn/e;for(;o>Fe(f+1);)f++;const i=o-(o-Fe(f)<Fe(f+1)-o?Fe(f):Fe(f+1)),h=Math.max(0,1-Math.abs(i)/.26);p.push({j:f,edge:h,turn:-Math.sign(i)*h,z:o})}for(let s=0,f=0,o=0;s<t;s++){const i=(s+.5)*hn/t;for(;i>it[o+1];)o++;const h=Math.abs(nn[o][1]-nn[o+1][1])/(it[o+1]-it[o]),r=Math.max(0,1-(o<18?i-it[o]:it[o+1]-i)/.17),c=.64*Math.sin(1.47*i)+.48*Math.cos(.61*i);for(let u=0;u<e;u++){const{j:l,edge:m,turn:x,z}=p[u],v=.85*Math.sin(1.108*z+.72*i)+.67*Math.sin(1.65*i-.49*z)+.46*Math.sin(3.17*z+.23*i),g=7.34*z+c+.86*Math.sin(.81*i+z*1.86)+v,d=12.2*z+1.68*c+.62*i+1.57*v,y=.38*x-.32*Math.sin(g)-.23*Math.sin(d),w=.34*m+.31*Math.cos(g)+.23*Math.cos(d);a[f++]=Math.round(65535*h),a[f++]=n[32*o+l],a[f++]=Math.round(32767*(1+y)),a[f++]=Math.round(65535*(.48+.22*r-.33*w))}}return a}function bi(e,t,a=!1,n,p){const{device:s,textures:f}=e,o=a?256:512,i=a?192:384,h=s.createTexture({label:"Déluge · vault glass",size:[o,i],format:"rgba16uint",usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST});s.queue.writeTexture({texture:h},n,{bytesPerRow:8*o},[o,i]);const r=h.createView(),c=[ve(o,i),ve(o,i)],u=ve(o,i),l="Déluge · vault runoff";for(const L of[...c,u])L.texture.userData.storage=!0,L.texture.name=L===u?"Déluge · barrel normals":l;t.vaultFilm.value=u.texture;const m=c.map(L=>f.get(L.texture).view),x=f.get(u.texture).view,z=.96*Math.min(Kn/o,hn/i)/2.62,v=8,g=Math.max(256,s.limits.minUniformBufferOffsetAlignment),d=new Float32Array(g*v/4),y=s.createBuffer({label:l,size:d.byteLength,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST});for(let L=0;L<v;L++)d.set([Kn/o,hn/i,it[18],hn,0,..._e],L*g/4+4);function w(L,P){const j=p[L],q=j.getBindGroupLayout(0),S=m.map((I,U)=>Array.from({length:P?1:v},($,G)=>s.createBindGroup({layout:q,label:l,entries:[{binding:0,resource:{buffer:y,offset:G*g,size:48}},{binding:1,resource:I},{binding:2,resource:P?x:m[1-U]},{binding:3,resource:r}]})));return(I,U,$)=>{I.setPipeline(j),I.setBindGroup(0,S[U][$]),I.dispatchWorkgroups(o/8,i/8)}}const b=w("advance",!1),k=w("publish",!0);let T=0,M,A=!1;function F(L){const P=t.time.value,j=t.storm.value,q=t.breachAge.value;if(!A&&j<=0){M=P;return}const S=M===void 0||P<M||P-M>.35||!(L>0)&&P!==M||!A&&j>.05||j<=0;if(!S&&!(L>0))return;M=P,A=j>0;const I=Math.min(L,v*z),U=S?A?a?4:7:1:Math.min(v,Math.ceil(I/z)),$=S?z:I/U;for(let Y=0;Y<U;Y++){const Q=Y*g/4,K=(U-Y-1)*$;d[Q]=P-K,d[Q+1]=S&&Y===0?0:$,d[Q+2]=j,d[Q+3]=q-K}s.queue.writeBuffer(y,0,d,0,(U-1)*g/4+12);const G=e.encoder().beginComputePass({label:l,timestampWrites:e.profile?.pass(l)});for(let Y=0;Y<U;Y++)b(G,T,Y),T=1-T;k(G,T,0),G.end()}return{step:F,dispose(){t.vaultFilm.value===u.texture&&(t.vaultFilm.value=null),c[0].dispose(),c[1].dispose(),u.dispose(),h.destroy(),y.destroy()}}}function yi(e,t,a,n,p){const{device:s,textures:f}=e,o=a?64:128,i=4*o,h=6/o,r=s.createTexture({label:"Déluge · seuils",size:[o,i],format:"rgba8uint",usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST});s.queue.writeTexture({texture:r},n,{bytesPerRow:o*4},[o,i]);const c=r.createView(),u=h/5.8,l=12,m="Déluge · ruissellement",x=[ve(o,i),ve(o,i)],z=x.map(L=>(L.texture.userData.storage=!0,L.texture.name=m,f.get(L.texture).view));t.galleryFlow.value=x[0].texture;const v=Math.max(256,s.limits.minUniformBufferOffsetAlignment),g=new Float32Array(l*v/4),d=s.createBuffer({label:m,size:g.byteLength,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),y=p.flow,w=y.getBindGroupLayout(0),b=Array.from({length:l},(L,P)=>(g.set(It.flat(),P*v/4+8),s.createBindGroup({label:m,layout:w,entries:[{binding:0,resource:{buffer:d,offset:P*v,size:96}},{binding:1,resource:z[P&1]},{binding:2,resource:z[1-(P&1)]},{binding:3,resource:c}]})));let k,T,M,A=!1;function F(L,P){const j=t.time.value,q=t.breachAge.value;if(!A&&q<.68){k=j;return}const S=k===void 0||j<k||j-k>.31||!A&&q>.94||q<.68;if(!S&&(!(L>0)||k===j))return;A=q>=.68;const I=Math.min(u*l,L),U=S?A?l:2:2*Math.ceil(I/(2*u)),$=S?u:I/U,G=!S&&T!==void 0&&Math.abs(P.y-6.5)<.61&&Math.hypot(P.x-T,P.z-M)<6*L;for(let Q=0;Q<U;Q++){const K=Q*v/4,B=$*(U-1-Q);g[K]=j-B,g[K+1]=q-B,g[K+2]=S&&!Q?0:$,g[K+3]=h,g[K+4]=P.x,g[K+5]=P.z,g[K+6]=G?(P.x-T)/L:0,g[K+7]=G?(P.z-M)/L:0}k=j,T=P.x,M=P.z,s.queue.writeBuffer(d,0,g,0,(U-1)*v/4+24);const Y=e.encoder().beginComputePass({label:m,timestampWrites:e.profile?.pass(m)});Y.setPipeline(y);for(let Q=0;Q<U;Q++)Y.setBindGroup(0,b[Q]),Y.dispatchWorkgroups(o/8,i/8);Y.end()}return{step:F,dispose(){t.galleryFlow.value=null;for(const L of x)L.dispose();r.destroy(),d.destroy()}}}const wi=`precision highp float;
in vec3 position;
uniform sampler2D galleryFlow;
uniform mat4 viewMatrix,projectionMatrix;
out vec3 point;
out vec2 gradient;
out vec2 flowUV;
void main(){
  vec2 size=vec2(textureSize(galleryFlow,0));
  vec2 stepUV=1./size;
  vec2 p=position.xy+.5;
  flowUV=clamp(p,.5*stepUV,1.-.5*stepUV);
  float depth=textureLod(galleryFlow,flowUV,0.).x;
  vec2 across=vec2(stepUV.x,0.);
  vec2 along=vec2(0.,stepUV.y);
  vec2 div=vec2(textureLod(galleryFlow,flowUV-across,0.).x-textureLod(galleryFlow,flowUV+across,0.).x,
                textureLod(galleryFlow,flowUV-along,0.).x-textureLod(galleryFlow,flowUV+along,0.).x);
  gradient=div*size.x/12.;
  point=vec3(10.50+6.*p.x,5.+max(.0006,depth),-27.+24.*p.y);
  gl_Position=projectionMatrix*viewMatrix*vec4(point,1.);
}
`,zi=`precision highp float;
in vec3 point;
in vec2 gradient,flowUV;
uniform mat4 viewMatrix,projectionMatrix,landingVP;
uniform sampler2D galleryFlow,throughMap,throughDepth,landingMap,landingDepth,noiseMap;
uniform vec3 cameraPosition,sun,sunPower,aim;
uniform vec4 lineB;
uniform float time,flash,beam,breachAge;
out vec4 result;
#include <boundary>

// Short Lagrangian cycles keep swirls attached to an accelerating flow.
// Offset two clocks by half a cycle so that neither phase reset is seen.
vec3 eddy(vec2 p,vec2 v,float clock,float cycle){
  float t=fract(clock)-.5;
  vec2 advect=p-v*(t*cycle);
  vec2 dx=dFdx(p),dy=dFdy(p);
  vec4 a=textureGrad(noiseMap,.149*advect,.149*dx,.149*dy)-.5;
  mat2 spin=mat2(.39,-.288,.288,.39);
  vec4 b=textureGrad(noiseMap,spin*advect+.013*a.ra,spin*dx,spin*dy)-.5;
  return vec3(a.ga+.51*b.ra,.55*a.b+.45*b.g);
}

float boundary(vec2 p){
  vec2 a=min(p,1.-p);
  return smoothstep(.0,.038,min(a.x,a.y));
}

vec3 refractedBed(vec3 V,vec3 N,float h){
  // Intersect Snell's ray with the actual terrazzo. If a column or a
  // shoe is nearer than that point shorten the chord at its silhouette.
  vec2 screen=gl_FragCoord.xy/vec2(textureSize(throughMap,0));
  vec3 ray=refract(-V,N,.7502);
  float path=h/max(.26,-ray.y);
  vec4 floorClip=projectionMatrix*viewMatrix*vec4(point+path*ray,1.);
  vec2 q=.5+.5*floorClip.xy/max(.001,floorClip.w);
  vec2 uv=mix(screen,q,boundary(q));
  float d=textureLod(throughDepth,uv,0.).r;
  if(d<gl_FragCoord.z)uv=screen;
  vec3 colour=textureLod(throughMap,uv,0.).rgb;
  return colour*exp(-path*vec3(1.76,.71,.36));
}

// Resolve the closest point on the illuminated part of either comb.
// The marker colours stay separated even in the disturbed surface.
vec3 marker(vec3 R,float z,float scatter,vec3 color){
  vec3 v=vec3(10.262,5.127,z)-point;
  float reach=max(0.,dot(v,R));
  vec3 miss=v-R*reach;
  float haze=.0046+scatter*reach*reach;
  float weight=haze/(haze+dot(miss,miss));
  return color*(weight*weight/(1.+6.4*haze));
}

// The two orange arrows and the lettering subtend only a few texels
// in the reduced planar view. Widen their highlights with the churn.
vec3 neonReturn(vec3 R,float churn){
  if(R.x<.025)return vec3(0.);
  vec3 lamp=VIDEO_CLUB;
  float d=(lamp.x-point.x)/R.x;
  vec2 miss=(point+d*R-lamp).yz;
  float z=abs(miss.y);
  vec2 gap=max(vec2(z,abs(z-.73))-vec2(.318,.18),.0);
  float area=.005+d*d*(.00036+.002*churn);
  vec2 w=area/(area+miss.x*miss.x+gap*gap);
  w=w*w*((.46+.54*lineB.w)/(1.+13.*area));
  return vec3(.36,4.3,2.19)*w.x+vec3(4.18,.318,.067)*w.y;
}

// Estimate the travel after reflection from the depth of the flat
// mirror, then project a point on the reflected ray. Shortening that
// distance near a rail keeps its image anchored to the wet contact.
vec2 reflectionUV(vec2 q,float flatDepth,vec3 R){
  float z=textureLod(landingDepth,q,0.).r;
  float viewDepth=projectionMatrix[3][2]/min(-.0001,2.*z-1.+projectionMatrix[2][2]);
  float travel=clamp((viewDepth-flatDepth)*length(cameraPosition-point)/max(flatDepth,.01),.0,14.);
  vec4 hit=landingVP*vec4(point+travel*R,1.);
  vec2 target=.5+.5*hit.xy/max(.001,hit.w);
  vec2 offset=target-q;
  // Steep rolls can send the reflected sample out of the overscan.
  offset*=inversesqrt(1.+31.*dot(offset,offset));
  return q+offset*boundary(q+offset);
}

void main(){
  vec4 flow=textureLod(galleryFlow,flowUV,0.);
  float h=flow.r;
  if(h<.00016)discard;
  vec2 v=flow.gb;
  float speed=length(v);
  vec3 V=normalize(cameraPosition-point);
  float churn=clamp(flow.a+min(.57,dot(gradient,gradient)*1.3),0.,1.);
  float wet=smoothstep(.00019,.0022,h);
  float rush=wet*min(1.,.59*speed+churn);
  float t=time*1.74+.039*point.z;
  vec3 fold=mix(eddy(point.xz,v,t,.56),eddy(point.xz,v,t+.5,.56),abs(2.*fract(t)-1.));
  vec2 normal=gradient+fold.xy*(.068+.246*rush+.54*churn);
#ifndef COMPACT
  // Concentric gravity waves and short capillary crests from the four
  // impacts. Clip the wave train at the simultaneous moving waterline.
  vec4 z=PORT_Z;
  vec4 x=PORT_X;
  vec4 dx=point.x-x,dz=point.z-z;
  vec4 r=sqrt(dx*dx+dz*dz+.0002);
  vec4 age=breachAge-FIRST_HIT;
  vec4 phase=r*vec4(32.,28.,35.,31.)-age*vec4(19.,16.,19.,21.);
  vec4 envelope=smoothstep(vec4(.0),vec4(.17),age-r/.57);
  envelope*=1.-smoothstep(vec4(1.85),vec4(4.52),fwidth(phase));
  vec4 wave=sin(phase+6.*fold.z)*exp(-1.72*r)*envelope/r;
  normal+=.117*vec2(dot(wave,dx),dot(wave,dz));
#endif
  vec3 N=normalize(vec3(normal.x,1.,normal.y));
  float nv=clamp(dot(V,N),.014,1.);
  vec3 R=reflect(-V,N);
  // Reproject into the upper mirror at the same datum used by the dry
  // floor. The pool return five metres below has the wrong parallax.
  vec4 reflected=landingVP*vec4(point-vec3(0.,2.*h,0.),1.);
  vec2 q=.5+.5*reflected.xy/max(.001,reflected.w);
  vec2 uv=reflectionUV(q,reflected.w,R);
  float lod=clamp(.23+.77*churn+.16*speed,.1,2.);
  vec3 returnLight=textureLod(landingMap,uv,lod).rgb;
  if(abs(point.z+11.95)<6.2)returnLight+=neonReturn(R,churn);
  float scatter=.002+.009*churn;
  if(abs(point.z+10.5)<3.1){
    returnLight+=marker(R,-12.104,scatter,vec3(.26,5.5,2.54));
    returnLight+=marker(R,-10.696,scatter,vec3(.26,5.5,2.54));
    returnLight+=marker(R,-10.304,scatter,vec3(5.9,.51,.032));
    returnLight+=marker(R,-8.896,scatter,vec3(5.9,.51,.032));
  }
  // Daylight entering from the nave is clipped by the soffit. The
  // ceiling still receives the diffuse radiance of each discharge.
  float open=1.-smoothstep(10.,10.84,point.x+sun.x*4.42/max(.05,sun.y));
  returnLight+=sunPower*open*pow(max(.0,dot(R,sun)),164.);
  if(beam>0.){
    float facing=smoothstep(.8,.98,-dot(V,aim));
    returnLight+=vec3(6.1,5.62,4.8)*beam*facing*pow(max(.0,dot(R,V)),93.);
  }
  vec3 bed=refractedBed(V,N,h);
  float fresnel=poolFresnel(nv,.7502);
  float resolve=boundary(q);
  vec3 colour=mix(bed,returnLight,min(.958,resolve*fresnel*1.21));
  // A particle-rich rolling edge scatters the lights surrounding it.
  // Foaming is localized to the entrained-air field and to bores.
  float voids=smoothstep(-.18,.22,fold.z+.21*fold.x+.17*churn);
  float foam=churn*voids;
  float caustic=clamp(1.+rush*(fold.x+.4*fold.y)*.65,.63,1.42);
  vec3 back=vec3(.043,.088,.112)+vec3(.051,.038,.022)*mix(lineB.z,lineB.w,smoothstep(-18.,-13.,point.z));
  vec3 bubble=back+.26*bed+min(returnLight*.137,vec3(.31))+.076*flash*vec3(.73,.94,1.32);
  colour=mix(colour*caustic,bubble,.86*foam);
  result=vec4(colour,wet);
}
`,Dn=e=>"vec4("+It.map(t=>t[e].toFixed(5)).join(",")+")",ki=zi.replace("#include <boundary>",Jn).replace("PORT_X",Dn(0)).replace("PORT_Z",Dn(1)).replace("FIRST_HIT",Dn(2)).replace("VIDEO_CLUB","vec3("+gn+")");function Mi(e,t,a,n=Cr(a)){Ke(n);const p=new et,s=ge(wi,(a?`#define COMPACT
`:"")+ki,t,{transparent:!0,depthWrite:!1,forceSinglePass:!0,side:xe,blending:ft,blendSrc:kt,blendDst:zt,blendSrcAlpha:wt,blendDstAlpha:tt}),f=new ze(n,s);return f.name=s.name="Déluge · seuil noyé",p.add(f),{mesh:f,draw(o,i,h){!h&&(t.breachAge.value<.68||o.position.y<5.01)||(f.frustumCulled=!h,e.setRenderTarget(i),e.render(p,o))},dispose(){s.dispose(),n.dispose(),p.clear()}}}const Ti=`precision highp float;
precision highp int;
in vec3 position,normal,home,tint;
in vec2 uv;
in vec4 label;
uniform sampler2D driftMap,galleryFlow;
uniform mat4 projectionMatrix,viewMatrix;
uniform float time;
out vec3 p,n;
out vec2 st;
flat out vec4 pigment;
out float wet;

vec4 localFlow(vec2 xz){
  return textureLod(galleryFlow,(xz-vec2(10.5,-27.))/vec2(6.,24.),0.);
}

void main(){
  vec4 body=texelFetch(driftMap,ivec2(int(label.x),0),0);
  vec2 centre=home.xy+body.xy;
  float c=cos(body.z),s=sin(body.z);
  mat2 yaw=mat2(c,s,-s,c);
  p=position;n=normal;
  bool shadow=label.y<.5;
  bool rolling=label.z>0.;
  if(rolling&&!shadow){
    float cr=cos(body.w),sr=sin(body.w);
    mat2 roll=mat2(cr,sr,-sr,cr);
    p.xy=roll*p.xy;n.xy=roll*n.xy;
    if(label.x==2.){
      mat2 tilt=mat2(.99351,-.11375,.11375,.99351);
      p.yz=tilt*p.yz;n.yz=tilt*n.yz;
    }
  }
  p.xz=centre+yaw*p.xz;
  n.xz=yaw*n.xz;
  vec4 flow=localFlow(p.xz);
  float height=localFlow(centre).x;
  wet=smoothstep(.0003,.007,flow.x);
  if(shadow){
    p.y=5.0012+flow.x;
  }else if(rolling){
    p.y+=5.+label.z+max(0.,height-home.z);
  }else{
    float lift=max(.0,mix(height,flow.x,.7)-home.z);
    float flex=sin(position.z*44.+time*11.2+label.x)*wet;
    p.y=5.+lift+max(.002,position.y*(1.-.61*wet)+.004*label.w*flex);
    n.z-=.05*label.w*flex;
  }
  st=uv;
  pigment=vec4(tint,label.y);
  gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
}
`,qi=`precision highp float;
precision highp sampler3D;
uniform vec3 eye,sun,sunPower,aim;
uniform float storm,flash,beam;
uniform vec4 lineB;
uniform sampler2D noiseMap,storePrint;
in vec3 p,n;
in vec2 st;
flat in vec4 pigment;
in float wet;
out vec4 result;
#include <gi>
void main(){
  int kind=int(pigment.w);
  vec2 local=st-.5;
  if(kind==0){
    float d=dot(local,local);
    float shade=.38*(1.-smoothstep(.003,.245,d))*(1.-.57*wet);
    if(shade<.01)discard;
    result=vec4(0.,0.,0.,shade);
    return;
  }
  vec3 V=normalize(eye-p),N=normalize(n);
  vec4 grain=texture(noiseMap,st*.61);
  bool back=dot(V,N)<0.;
  if(back)N=-N;
  vec3 base=pigment.rgb;
  if(kind==1)base*=texture(storePrint,st).rgb;
  if(kind==2){
    // Thermal paper, blocky receipt heading and staggered bars of type.
    vec2 line=st*vec2(18.,32.);
    float margin=step(abs(local.x),st.y>.83?.222:.4);
    float ink=step(.5,fract(line.y))*margin*step(.18,fract(line.x));
    ink*=step(.14,fract(sin(dot(floor(line),vec2(13.313,91.73)))*42.37));
    base*=1.-.72*ink*(1.-smoothstep(.012,.051,fwidth(st.y)));
  }
  if(kind==3){
    float band=abs(local.y+.067*sin(st.x*12.566));
    base*=mix(vec3(.694,.074,.031),vec3(1.),smoothstep(.202,.233,band));
    if(back)base=pigment.rgb*.48;
  }
  if(kind==5)base*=1.-.34*step(.77,grain.a);
  base*=.78+.33*grain.g;
  base*=1.-(kind<=2?.31:.115)*wet;
  N=normalize(N+(.05+.04*wet)*(grain.rgb-.5));
  vec3 bounce=delugeGI(p,N,storm,flash);
  float feed=mix(lineB.z,lineB.w,smoothstep(-18.,-13.,p.z));
  vec3 tube=vec3(.241,.197,.161)*feed+vec3(.021,.042,.062);
  float focused=beam*pow(max(.0,-dot(V,aim)),54.)/(.49+.16*dot(p-eye,p-eye));
  vec3 diffuse=bounce+tube*(.33+.67*max(.0,N.y))+focused;
  // Direct sunlight can enter under the overhang only at its inner edge.
  float open=1.-smoothstep(10.08,10.72,p.x+sun.x*4.39/max(.02,sun.y));
  diffuse+=sunPower*open*max(0.,dot(N,sun));
  vec3 light=base*diffuse;
  float rim=1.-clamp(dot(N,V),0.,1.);
  float polish=kind<=2?.08+.89*wet:.75;
  vec3 reflected=delugeGI(p,reflect(-V,N),storm,flash);
  light+=reflected*(.047+.53*pow(rim,5.))*polish;
  result=vec4(light,1.);
}
`;function Ai(e,t,a,n,p,s){const f="Déluge · objets de la coursive",o=e.device,i=new Float32Array(Pt.flatMap(b=>[...b,0,0,0,0,0,0,0,0])),h=[];for(const b of n){if(b.x<10.9||b.x>16.21||b.z<-28||b.z>-2||b.minY>5.17||b.maxY<=5)continue;const k=Math.abs(Math.cos(b.rotationY)),T=Math.abs(Math.sin(b.rotationY));h.push(b.x,b.z,.5*(b.width*k+b.depth*T),.5*(b.width*T+b.depth*k))}function r(b){const k=o.createBuffer({label:f,size:b.byteLength,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST});return o.queue.writeBuffer(k,0,b),k}const c=r(i),u=r(new Float32Array(h.length?h:[0,0,0,0])),l=new Float32Array(4),m=o.createBuffer({label:f,size:16,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),x=ve(Pt.length,1);x.texture.userData.storage=!0,x.texture.name=f;const z=s.advance,v=o.createBindGroup({label:f,layout:z.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:m}},{binding:1,resource:{buffer:c}},{binding:2,resource:{buffer:u}},{binding:3,resource:e.textures.get(t.galleryFlow.value).view},{binding:4,resource:e.textures.get(x.texture).view}]}),g=p??Vr(a);Ke(g);const d=ge(Ti,qi.replace("#include <gi>",Ue),{...t,driftMap:R(x.texture)},{side:xe,transparent:!0,forceSinglePass:!0,depthWrite:!0,blending:ft,blendSrc:kt,blendDst:zt,blendSrcAlpha:wt,blendDstAlpha:tt}),y=new ze(g,d);y.name=d.name=f;let w;return{mesh:y,step(b){const k=t.breachAge.value,T=w===void 0||k<w||k-w>.31,M=k<.68&&w<.68;if(!T&&(M||w===k||b<=0)){w=k;return}w=k,l[0]=k,l[1]=Math.min(.1,b),l[2]=+T,o.queue.writeBuffer(m,0,l);const A=e.encoder().beginComputePass({label:f});A.setPipeline(z),A.setBindGroup(0,v),A.dispatchWorkgroups(1),A.end()},draw(b,k,T){!T&&b.position.y<5.01||(y.frustumCulled=!T,e.setRenderTarget(k),e.render(y,b))},dispose(){d.dispose(),g.dispose(),x.dispose(),c.destroy(),u.destroy(),m.destroy()}}}const Li=`precision highp float;
in vec3 position;
in vec4 eddy,nozzle,travel;
uniform mat4 viewMatrix,projectionMatrix;
uniform vec3 cameraPosition;
uniform vec2 pointViewport;
uniform float time,breachAge;
uniform sampler2D galleryFlow,noiseMap;
out vec3 point,radial;
out vec4 parcel,section;
flat out float kind;

const float tau=6.283185307;
vec3 unit(vec3 v){return v*inversesqrt(max(.0000001,dot(v,v)));}
// Use the same head, initial ramp and three pressure waves as the
// hydraulic field, evaluated at the socket's nominal point of impact.
float pressure(float age){
  float pulse=1.+.21*sin(4.34*age+nozzle.z)+.14*sin(9.72*age)+.075*sin(22.56*age+travel.x*11.);
  return sqrt(pulse*smoothstep(.0,.73,age));
}

// Every parcel inherits the attitude of the broken fitting at release.
// The impact fan samples the same lateral impulse one flight later.
vec3 centre(float t,float launch){
  vec3 p=vec3(mix(nozzle.x,travel.x,t/travel.y),
    nozzle.y-t*(travel.w+4.905*t),nozzle.z);
  vec4 wind=textureLod(noiseMap,vec2(nozzle.z*.43,launch*2.43),3.66)-.5;
  vec2 sway=vec2(.136*sin(9.18*launch+nozzle.z),.121*sin(11.72*launch-nozzle.z));
  p.xz+=t*(sway+.47*wind.rg+.16*wind.gb);
  return p;
}

// Resolve a short shutter along the velocity. The subpixel coverage
// correction is important on mobile and in a long view up the stairs.
void bead(vec3 velocity,float size,float exposure){
  vec3 view=unit(cameraPosition-point);
  vec3 across=unit(cross(velocity,view));
  float minSize=.46*length(cameraPosition-point)*2./(projectionMatrix[1][1]*pointViewport.y);
  float width=max(minSize,size);
  float height=width+exposure*length(cross(velocity,view));
  point+=position.x*width*across+(2.*position.y-1.)*height*cross(view,across);
  section.xy=vec2(position.x,2.*position.y-1.);
  section.z*=min(1.,size/width);
  section.w=eddy.w;
}

void spout(){
  bool cord=kind==1.,drop=kind==5.;
  float f=position.y;
  if(cord)f=mix(.028+.36*eddy.z,1.,f);
  // Droplets torn off along the low side of the gasket have shorter
  // visible lives. They start immediately at the mouth of the pipe.
  bool spatter=drop&&eddy.z<.29;
  float life=spatter?.29+.12*eddy.w:1.;
  if(drop)f=life*fract(time/(travel.y*life)+eddy.y+nozzle.z);
  float t=travel.y*f,launch=time-t;
  float age=breachAge-travel.z-t;
  float opening=smoothstep(.0,.126,age);
  point=centre(t,launch);
  float speed=travel.w+9.81*t;
  float u=cord||drop?eddy.x:position.x;
  float s=smoothstep(.013,.63,f);
  // Periodic across the seam. Coherent pockets alternate with dense
  // bands of water, distorted at two wavelengths as the jet draws out.
  vec2 uv=vec2(u+.073*nozzle.z,launch*4.31);
  vec4 knot=textureLod(noiseMap,uv,2.84)-.5;
  vec4 tear=textureLod(noiseMap,uv*vec2(2.,2.091)+knot.rg*.15,2.22)-.5;
  float phase=launch*14.67+nozzle.z;
  float swivel=.19*sin(phase)+.23*knot.r+.17*tear.g;
  if(cord)swivel=mix(swivel,.128*sin(phase)+.081*knot.r,smoothstep(.0,.27,position.y));
  float angle=tau*u+s*swivel;
  if(spatter)angle=tau*(.251+.498*u);
  float rib=.179*sin(3.*angle+phase)+.108*sin(5.*angle-1.38*phase)
    +.94*knot.g+.56*tear.r+.51*tear.g;
  float amplitude=pressure(age);
  // A(t)*v(t)=constant before the perimeter starts detaching. As it
  // fragments, carry an increasing share of the flow on separate paths.
  float radius=(nozzle.w-.009)*sqrt(travel.w/speed)*mix(min(1.,amplitude),amplitude,s);
  float sheet=radius*clamp(1.+s*rib,.49,1.62);
  radial=vec3(cos(angle),0.,sin(angle));
  section=vec4(position.xy,opening,sheet);
  parcel=vec4(u,launch,f,0.);
  if(drop){
    float kick=spatter?.72+1.12*eddy.w:.26+.94*eddy.w;
    vec3 velocity=vec3((travel.x-nozzle.x)/travel.y,-speed,0.)+radial*kick;
    point+=radial*(radius+t*kick);
    float progress=f/life;
    section.z*=smoothstep(.0,spatter?.069:.43,progress)
      *(1.-smoothstep(spatter?.49:.91,1.,progress));
    float beadWidth=spatter?.002+.003*eddy.y:.00148+.0046*eddy.z*eddy.z;
    bead(velocity,beadWidth,.0016+.0018*eddy.x);
    parcel.w=.5+tear.g;
  }else if(cord){
    float peel=position.y;
    // A filament first swells, then necks and breaks into separate
    // packets. Both its width and its trajectory use the release field.
    float pinch=.39*sin(3.7*phase+eddy.y*37.31)+1.8*tear.g+knot.r+.68*knot.g;
    float packet=smoothstep(-.49,.35,pinch);
    // Detached parcels keep their transverse momentum. Fast surface
    // noise changes the thickness, not the direction of a free filament.
    float side=peel*(.023+.209*eddy.y*eddy.y)*(.92+.23*knot.r);
    float arc=mix(sheet,radius,smoothstep(.0,.31,peel))+side;
    vec3 velocity=vec3((travel.x-nozzle.x)/travel.y,-speed,0.);
    vec3 edge=unit(cross(velocity,cameraPosition-point));
    float width=(.005+.018*eddy.w)*(.14+.86*packet);
    point+=radial*arc+edge*position.x*width;
    section.z*=smoothstep(.0,.074,peel)*(.03+.87*packet);
    section.w=width;
    parcel.x+=.016*position.x;
    parcel.w=packet;
  }else{
    point+=radial*sheet*(1.-.26*s);
    point.y+=.017*(1.-smoothstep(.0,.032,f));
    parcel.w=s*clamp(.5+1.28*tear.g+knot.r,.0,1.);
  }
}

void ricochet(){
  bool drop=kind==3.,mist=kind==4.;
  float dt=breachAge-travel.z-travel.y;
  float duration=drop?.147+.61*eddy.z*eddy.z:mist?.36+.57*eddy.z:.139+.327*eddy.z;
  float period=duration*(1.18+.84*eddy.w);
  float t=drop||mist?fract(time/period+eddy.w+nozzle.z)*period:position.y*duration;
  float launch=time-t-travel.y,wet=pressure(dt-t);
  vec4 shift=textureLod(noiseMap,vec2(eddy.x+.2*nozzle.z,launch*3.46),2.32)-.5;
  float push=wet*clamp(.74+1.21*shift.r+.73*shift.g,.35,1.26);
  float angle=tau*eddy.x+.45*nozzle.z+.21*sin(eddy.y*40.+5.*launch)+.37*shift.g;
  if(!drop&&!mist)angle+=position.x*(.082+.194*eddy.w)*(1.+.91*shift.g);
  radial=vec3(cos(angle),0.,sin(angle));
  float v=(drop?1.27+eddy.y*1.59:mist?.37+.93*eddy.y:.82+1.31*eddy.y)*(.83+.17*push);
  float lift=drop?duration:duration*push;
  vec3 velocity=radial*v+vec3(-.39,0.,0.);
  point=centre(travel.y,launch)+radial*nozzle.w*.38+velocity*t;
  vec2 coord=(point.xz-vec2(10.5,-27.))/vec2(6.,24.);
  vec4 flow=textureLod(galleryFlow,coord,0.);
  float f=t/duration;
  point.y+=max(.003,flow.r-.011);
  section=vec4(position.x,f,wet,.024);
  parcel=vec4(eddy.x+position.x*.043,launch,f,push);
  if(mist){
    // Fine spray loses vertical speed rapidly and follows the surface
    // current. Keep each puff rooted in the local deformed sheet.
    point.xz+=.17*t*flow.gb;
    point.y+=.024+(.18+.35*eddy.y)*(1.-exp(-3.1*f))+.04*shift.x;
    float size=(.095+.17*eddy.z)*(.55+1.42*f);
    vec2 q=vec2(position.x,2.*position.y-1.);
    vec3 right=vec3(viewMatrix[0].x,viewMatrix[1].x,viewMatrix[2].x);
    vec3 up=vec3(viewMatrix[0].y,viewMatrix[1].y,viewMatrix[2].y);
    point+=size*(1.21*q.x*right+q.y*up);
    section.xy=q;
    section.z*=smoothstep(.0,.19,f)*(1.-smoothstep(.24,1.,f))*(.65+.35*flow.a);
    parcel.x=eddy.x;
  }else{
    point.y+=4.905*t*(lift-t);
    if(drop){
      velocity.y=4.905*(duration-2.*t);
      section.z*=smoothstep(0.,.06,f)*(1.-smoothstep(.91,1.,f));
      bead(velocity,.00186+.0069*eddy.w*eddy.w,.0045);
    }else{
      section.z*=smoothstep(.02,.18,push-f)*smoothstep(.0,.12,f);
    }
  }
}

void main(){
  kind=position.z;
  gl_Position=vec4(3.,3.,3.,1.);
  if(breachAge<=travel.z)return;
  if(kind<2.||kind==5.)spout();
  else {
    if(breachAge<=travel.z+travel.y)return;
    ricochet();
  }
  gl_Position=projectionMatrix*viewMatrix*vec4(point,1.);
}
`,Pi=`precision highp float;
in vec3 point,radial;
in vec4 parcel,section;
flat in float kind;
uniform vec3 cameraPosition,aim;
uniform float storm,flash,beam;
uniform vec4 lineB;
uniform bool inMirror;
uniform sampler2D noiseMap,throughMap,throughDepth,galleryFlow;
uniform mat4 projectionMatrix,viewMatrix;
#ifndef COMPACT
#include <gi>
#endif
out vec4 result;

vec3 unit(vec3 v){return v*inversesqrt(max(.0000001,dot(v,v)));}

// Trace a chord across a cylinder and the curved exit interface. Stop
// at the opaque surface behind the jet, rejecting foreground occluders
// and rays leaving the frame. All operations are in linear scene light.
vec3 chord(vec3 V,vec3 N,float radius){
  vec2 screen=gl_FragCoord.xy/vec2(textureSize(throughMap,0));
  float z=textureLod(throughDepth,screen,0.).r;
  float depth=projectionMatrix[3].z/min(-.00001,2.*z-1.+projectionMatrix[2].z);
  float gap=max(.0,depth-1./gl_FragCoord.w);
  vec3 inside=refract(-V,N,.7502);
  vec3 wall=unit(vec3(N.x,0.,N.z));
  float chordLength=-2.*radius*dot(inside,wall)/max(.001,dot(inside.xz,inside.xz));
  float lengthIn=clamp(chordLength,0.,gap);
  vec3 farN=unit(wall+vec3(inside.x,0.,inside.z)*(lengthIn/max(.002,radius)));
  vec3 exitRay=refract(inside,-farN,1.333);
  if(dot(exitRay,exitRay)<.001)exitRay=inside;
  float distanceOut=min(.36,max(.0,gap-lengthIn));
  vec3 beyond=point+inside*lengthIn+exitRay*distanceOut;
  vec4 clip=projectionMatrix*viewMatrix*vec4(beyond,1.);
  vec2 uv=.5+.5*clip.xy/max(.001,clip.w);
  vec2 border=min(uv,1.-uv);
  uv=mix(screen,uv,smoothstep(.001,.054,min(border.x,border.y)));
  if(textureLod(throughDepth,uv,0.).r<gl_FragCoord.z)uv=screen;
  return min(vec3(6.5),textureLod(throughMap,uv,0.).rgb)*exp(-vec3(.85,.253,.148)*lengthIn);
}

// Only normals reflecting out past the edge of the soffit catch the
// broken roof. The opposite edge picks up the upper window light strip.
vec3 highlights(vec3 R,float mains,vec3 sky){
  vec3 roofHit=point+R*(9.39-point.y)/max(.002,R.y);
  float roof=smoothstep(.04,.28,R.y)*(1.-smoothstep(10.26,10.68,roofHit.x));
  float y=point.y+R.y*(16.46-point.x)/max(.001,R.x);
  float row=smoothstep(.09,.32,R.x)*(1.-smoothstep(.091,.35,abs(y-8.31)));
  return sky*roof+vec3(.77,.38,.116)*row*mains;
}

void main(){
  vec3 delta=cameraPosition-point,V=unit(delta);
  float distanceToEye=length(delta);
  float alpha=section.z*smoothstep(.08,.31,distanceToEye);
  if(alpha<.005||point.y<5.)discard;
  // The transparent receiving film does not write depth. Hide the
  // submerged ends at its moving waterline instead of the tile plane.
  if(point.y<5.26){
    vec2 coord=(point.xz-vec2(10.5,-27.))/vec2(6.,24.);
    float surface=5.+textureLod(galleryFlow,coord,0.).x;
    alpha*=smoothstep(-.014,kind==4.?.068:.012,point.y-surface);
    if(alpha<.005)discard;
  }
  float mains=mix(lineB.z,lineB.w,smoothstep(-18.,-13.,point.z));
  vec3 sky=vec3(.082,.117,.158)+flash*vec3(.85,1.23,1.81);
  vec3 spill=vec3(.006,.009,.012)+vec3(.072,.045,.023)*mains+.079*sky;
  vec3 silver=vec3(.185,.219,.233)+vec3(.86,1.13,1.49)*flash;
  // The player's lamp catches the entrained bubbles and reflects back
  // in short streaks where a passing fold turns towards it.
  vec3 lamp=vec3(0.);
  if(beam>0.&&!inMirror){
    float angle=clamp(dot(-V,aim),.0,1.);
    float cone=.83*smoothstep(.81,.97,angle)+2.15*pow(angle,83.);
    lamp=beam*vec3(1.14,1.06,.95)*cone/(.35+.16*dot(delta,delta));
  }

  if(kind==4.){
    vec2 q=section.xy;
    float d=dot(q,q);
    if(d>=1.)discard;
    float age=parcel.z;
    vec2 uv=vec2(2.71*parcel.x+age*.07,.73*parcel.y-age*.19)+q*vec2(.29,.41);
    vec4 a=texture(noiseMap,uv)-.5;
    vec4 b=texture(noiseMap,uv*2.83+a.gr*.16)-.5;
    float edge=1.-smoothstep(.018,1.,d);
    float veil=smoothstep(-.29,.32,a.g+.47*b.r+.74*b.g+.36*a.r-.12*d);
    float sparkle=smoothstep(.18,.43,b.a+.52*b.g+.13*a.g);
    float fleck=1.-smoothstep(.0,.53,abs(q.x+.96*a.r+.71*b.g));
    vec3 light=spill+sky*(.39+.7*veil)+silver*(.38*fleck+1.35*sparkle)+.081*lamp;
    alpha*=edge*edge*(.035+.21*veil+.35*sparkle);
    result=vec4(light,min(.52,alpha));
    return;
  }
  if(kind==3.||kind==5.){
    vec2 at=section.xy;
    float r2=dot(at,at);
    float glint=max(0.,1.-4.7*dot(at+vec2(.31,-.34),at+vec2(.31,-.34)));
    float rim=smoothstep(.23,.8,r2);
    alpha*=1.-smoothstep(.55,1.,r2);
    float catchLight=.15+.85*section.w*section.w;
    vec3 light=spill+(silver+.15*lamp)*(.093+.36*rim+2.76*glint)*catchLight;
    result=vec4(light,min(.87,alpha*(.42+.44*glint)));
    return;
  }

  bool barrel=kind==0.,cord=kind==1.;
  vec3 r=unit(radial);
  // With an eye beneath the spout, the radial normals all face away.
  // Keep a partial view through the far interface up to the gasket.
  float under=smoothstep(.79,.991,-V.y);
  if(barrel&&dot(V,r)<-.01){
    if(under<=.001)discard;
    alpha*=.82*under;
  }
  // Keep every ripple pinned to release time. The vertical stretch
  // increases with speed. Explicit footprints avoid averaging a whole
  // ribbon to one blue value at a grazing angle or behind a fold.
  vec2 uv=parcel.xy;
  float lod=clamp(log2(max(.1,distanceToEye)*.67),.82,4.41);
  vec4 swell=textureLod(noiseMap,uv*vec2(1.,4.31)+.043*point.z,lod+.29)-.5;
  vec4 fold=textureLod(noiseMap,uv*vec2(2.,8.94)+swell.gr*.21,lod+.53)-.5;
  vec4 grain=textureLod(noiseMap,uv*vec2(6.,14.71)+fold.rg*.17,lod+.89)-.5;
  float fall=parcel.z;
  float broken=smoothstep(.047,.92,fall);
  float agitation=1.24*swell.g+.94*fold.r+.92*grain.g+.7*swell.a;
  float seam=1.-smoothstep(.021,.101,abs(fold.g+.56*grain.r-.16));
  float streaklet=smoothstep(.21,.58,agitation+.86*fold.g-.31*grain.r);
  float hole=smoothstep(-.08,.37,-swell.r-.81*fold.g-.48*grain.r);
  vec3 side=vec3(-r.z,0.,r.x);
  vec3 N;
  if(barrel){
    vec3 face=unit(cross(dFdx(point),dFdy(point)));
    if(dot(r,face)<0.)face=-face;
    float warp=.44+.55*broken;
    float pitch=1.17*swell.r+.84*fold.g+.78*grain.r+.47*swell.a;
    N=unit(mix(r,face,.31)+warp*(side*agitation+vec3(0.,pitch,0.)));
    // A contiguous but clear central current splits into ragged packets
    // at its edges. The detached cords and beads carry the remaining water.
    float rim=(1.-smoothstep(.02,.7,dot(r,V)))*(1.-under);
    alpha*=mix(.79,.54+.29*parcel.w,broken)*(1.-hole*(.32+.49*broken));
    alpha*=1.-rim*broken*smoothstep(.21,.75,parcel.w+grain.g+.73*fold.g);
  }else if(cord){
    float lateral=abs(section.x+.57*fold.x+.26*swell.z+.38*grain.r);
    float tear=smoothstep(-.13,.34,.51*parcel.w+.86*fold.g+.51*swell.a+.56*grain.r-.22);
    alpha*=(1.-smoothstep(.14,.87,lateral))*(.064+.91*tear);
    N=unit(V*.53+r*.47+side*(section.x+agitation)+vec3(0.,fold.g+.78*swell.r,0.));
  }else{
    float edge=abs(section.x+.52*fold.y+.52*grain.g);
    float split=smoothstep(-.11,.25,.41*parcel.w-.39*fall+agitation);
    alpha*=split*(1.-smoothstep(.26,.93,edge))*.74;
    N=unit(cross(dFdx(point),dFdy(point))+side*1.e-9);
    if(dot(V,N)<0.)N=-N;
    N=unit(N+.79*agitation*side+.58*swell.x*r);
  }
  if(alpha<.006)discard;
  if(dot(V,N)<0.)N=-N;
  vec3 R=reflect(-V,N);
  float fresnel=.0204+.9796*pow(1.-clamp(dot(V,N),0.,1.),5.);
  vec3 through=spill;
  // The mirror is rendered before the opaque main view. Its diffuse
  // response must not trace into the previous frame or the player's eye.
  if(barrel&&!inMirror)through=chord(V,N,section.w);
  vec3 reflected=spill;
#ifndef COMPACT
  if(barrel)reflected=delugeReflection(point,R,.08,storm,flash);
#endif
  float foam=barrel?.064+.17*broken+.22*parcel.w:cord?.14:.32;
  foam*=smoothstep(-.43,.21,.56*fold.g+.76*swell.r+.87*grain.g+.18*seam);
  float bright=smoothstep(.175,.53,grain.g+.56*fold.g+.66*swell.a);
  float glint=streaklet*(.19+.81*bright)+seam*(.093+.58*bright);
  // Fine aeration right at the contracting throat, seen most strongly
  // when looking back into the pressure head from underneath.
  float lip=(1.-smoothstep(.058,.37,fall))*under;
  if(barrel)glint+=lip*smoothstep(.13,.37,swell.a+.43*grain.g)*(.18+.49*seam);
  vec3 streak=highlights(R,mains,sky);
  vec3 body=mix(through,reflected,fresnel)+streak*(.083+.87*fresnel);
  vec3 scatter=spill+sky*(.42+.73*bright)+lamp*(.081+.074*glint);
  body+=.46*lamp*pow(max(0.,dot(V,R)),83.);
  body=mix(body,scatter,foam)+silver*glint*(barrel?.52:1.28)+sky*.024;
  result=vec4(min(body,vec3(9.)),min(.97,alpha));
}
`;function ji(e){const t=[],a=[],n=[],p=yt(51089);function s(r,c,u,l){for(let m=0;m<=u;m++)for(let x=0;x<=c;x++){const z=t.length/3,v=z-c-1;t.push(r===0?x/c:2*x/c-1,m/u,r),a.push(...l),x&&m&&n.push(v-1,v,z-1,z-1,v,z)}}s(0,e?14:24,e?39:72,[0,0,0,0]);const f=n.length;for(const[r,c,u,l]of[[1,e?13:31,1,e?21:37],[2,e?18:34,e?2:3,e?6:9],[4,e?14:32,1,1],[3,e?100:230,1,1],[5,e?42:125,1,1]])for(let m=0;m<c;m++)s(r,u,l,[(m+p())/c,p(),p(),p()]);const o=new He;o.setAttribute("position",new Le(t,3)),o.setAttribute("eddy",new Le(a,4)),o.setIndex(n),o.userData.mirrorCount=f;const i=bt.flatMap(({start:r,y:c,z:u,radius:l})=>[r,c,u,l]),h=bt.flatMap(({x:r,flight:c,open:u,descent:l})=>[r,c,u,l]);return o.setAttribute("nozzle",new Xe(new Float32Array(i),4)),o.setAttribute("travel",new Xe(new Float32Array(h),4)),o.instanceCount=bt.length,o.boundingSphere=new pt(new J(13.55,6.74,-14.32),10.3),o}function Si(e,t,a){const n=new et,p=ji(a),s=(a?`#define COMPACT
`:"")+Pi.replace("#include <gi>",Ue),f=R(!1),o=ge(Li,s,{...t,inMirror:f},{transparent:!0,depthWrite:!1,forceSinglePass:!0,side:xe,blending:ft,blendSrc:kt,blendDst:zt,blendSrcAlpha:wt,blendDstAlpha:tt}),i=new ze(p,o);i.name=o.name="Le Déluge · trop-pleins",n.add(i);const h=Math.min(...bt.map(r=>r.open));return{mesh:i,draw(r,c,u,l=!1){if(!u&&t.breachAge.value<=h)return;f.value=l,p.setDrawRange(0,l?p.userData.mirrorCount:p.index.count),i.frustumCulled=!u;const m=e.autoClear;e.setRenderTarget(c);try{e.autoClear=!1,e.render(n,r)}finally{e.autoClear=m}},dispose(){p.dispose(),o.dispose(),n.clear()}}}const Fi=`// Gallery terrazzo laid on the diagonal between two cut-stone borders.
// Dimensions are in metres. Integrate narrow joints across the footprint
// so a brass strip or a grout line can never widen to a whole distant pixel.
float promLine(float d,float radius,float footprint){
  return clamp(min(2.*radius/footprint,.5+(radius-abs(d))/footprint),0.,1.);
}

// Inner grout and outer worn lip. At shallow viewing angles the floor
// compresses along one axis first. Average just that course instead of
// fading away both sets of joints or letting the distant rows shimmer.
vec2 floorJoints(vec2 d,vec2 width,float pitch,float grout,float lip){
  vec4 r=vec4(grout,grout,lip,lip);
  vec4 box=clamp(min(2.*r,.5*width.xyxy+r-d.xyxy)*(1./width).xyxy,0.,1.);
  vec2 fade=smoothstep(vec2(.21*pitch),vec2(.91*pitch),width);
  box=mix(box,r*(2./pitch),fade.xyxy);
  return 1.-(1.-box.xz)*(1.-box.yw);
}

// The same piers pass through both floors (galleries.js). Leave the last
// pass of the floor buffer short of the 453 mm skirting. Old wax and dust
// build up in the gap, even on a stone polished smooth further out.
float floorSkirting(vec2 pos,vec2 margins,vec2 width,vec4 grain){
  if(abs(min(margins.x,margins.y)-5.5)>.85)return 0.;
  float z=pos.y< -10.5?8.*clamp(round((pos.y+38.)/8.),0.,3.)-38.:
          pos.y< -3.25?-7.:pos.y<3.75?.5:7.;
  float x=pos.x< -9.?-13.:pos.x< -2.?-5.:pos.x<3.5?1.:6.;
  float r=min(length(vec2(margins.x-5.5,pos.y-z)),length(vec2(pos.x-x,margins.y-5.5)));
  float dust=1.-smoothstep(.451,.69,r+.092*(grain.a-.5));
  float wax=promLine(r-.465,.009,length(width));
  return dust*(.47+.49*grain.g)+.27*wax;
}

// Inlaid compass at the four landings. Fold into an octant and cut each
// point from a light and dark half. The diagonal points are shorter.
void promRose(vec2 p,float f,vec3 jade,vec3 red,vec3 shell,
              inout vec3 stone,inout float brass,out float cover){
  float r=length(p);
  cover=1.-smoothstep(1.075-f,1.075+f,r);
  vec2 q=abs(p);
  vec2 a=vec2(max(q.x,q.y),min(q.x,q.y));
  vec2 b=vec2(a.x+a.y,a.x-a.y)*.70710678;
  float cardinal=a.y+.222*a.x-.196;
  float diagonal=b.y+.254*b.x-.151;
  float point=min(cardinal,diagonal);
  float face=sign(p.x*p.y)*sign(q.x-q.y)*sign(diagonal-cardinal);
  float relief=clamp(.5+.5*face*min(a.y,b.y)/f,0.,1.);
  vec3 ray=mix(jade,red,step(diagonal,cardinal));
  vec3 centre=mix(shell*.85,ray*mix(.91,1.88,relief),1.-smoothstep(-f,f,point));
  centre=mix(centre,jade,smoothstep(.909-f,.909+f,r));
  centre=mix(centre,red,1.-smoothstep(.122-f,.122+f,r));
  // Brass bezel, bezel pins, and a hairline around the eight points.
  float wire=max(promLine(r-.126,.008,f),promLine(r,.051,f));
  wire=max(wire,promLine(point,.0037,f));
  wire=max(wire,max(promLine(r-.907,.007,f),promLine(r-1.063,.009,f)));
  float tick=min(min(a.y,b.y),abs(.9238795*a.y-.3826834*a.x));
  wire=max(wire,promLine(tick,.008,f)*promLine(r-.985,.042,f));
  stone=mix(stone,centre,cover);
  brass=mix(brass,wire,cover);
}

void promenadeFloor(vec3 p,inout vec3 colour,inout float roughness,inout float metalness,out vec2 gradient){
  vec2 pos=p.xz+vec2(4.,15.5);
  vec2 width=max(fwidth(pos),vec2(.0001));
  float f=max(width.x,width.y);
  // Exact gallery radius and tangent points from galleries.rim(). The
  // inner ribbon turns with the railing, the shop ribbon has mitred ends.
  vec2 at=abs(pos);
  vec2 bend=max(at-vec2(11.3,21.3),0.);
  vec2 wall=vec2(20.5,30.5)-at;
  float inner=length(bend)-3.2;
  float outer=min(wall.x,wall.y);
  float edge=min(inner,outer);
  vec2 normal=inner<outer?sign(pos)*bend/max(.001,length(bend)):
    -sign(pos)*(wall.x<wall.y?vec2(1.,0.):vec2(0.,1.));
  float fw=max(.0001,dot(abs(normal),width));

  // One 800 mm square spans the diagonals of four tiles. Reflect the
  // actual aggregate independently per tile. Explicit gradients exclude
  // the cut edges and atlas wraps from the anisotropic footprint.
  const mat2 cut=mat2(.70710678,-.70710678,.70710678,.70710678);
  vec2 run=cut*pos;
  vec2 tile=run/.56568542;
  vec2 local=fract(tile)-.5;
  vec2 span=max(fwidth(run),vec2(.0001));
  vec2 seam=(.5-abs(local))*.56568542;
  vec4 batch=textureLod(noiseMap,mat2(.37,.27,-.19,.31)*floor(tile)+.245,0.);
  vec2 direction=step(vec2(.5),batch.ag)*2.-1.;
  vec2 sampleAt=run*direction*.89+batch.rb;
  vec2 gather=(vec2(1.,1.)+.03125+.9375*fract(sampleAt))*.2;
  vec2 dx=dFdx(run)*direction*.166875,dy=dFdy(run)*direction*.166875;
  vec3 chips=textureGrad(surfaces,gather,dx,dy).rgb;
  vec2 tooth=textureGrad(relief,gather,dx,dy).rg-.5;
  vec4 wash=texture(noiseMap,pos*.196);
  vec4 grain=texture(noiseMap,run*vec2(.86,.49)+.019*wash.ga);
  // A narrow pair of paths opens out from the escalator combs into
  // the main aisle. Exposed marble chips wear differently to the binder.
  float wear=1.-smoothstep(.23,1.67,abs(edge-2.79+.77*(wash.r-.5)));
  if(p.x>10.49&&p.x<14.83){
    float tread=abs(abs(p.z+10.5)-.96+.24*(wash.g-.5));
    float lane=1.-smoothstep(.136,.387+.14*(p.x-10.49),tread);
    wear=max(wear,lane*(1.-smoothstep(12.4,14.83,p.x)));
  }
  float resolve=1.-smoothstep(.057,.32,max(span.x,span.y));
  float pit=smoothstep(.12,.42,.832-chips.g);
  float bruise=smoothstep(.60,.83,grain.a)*smoothstep(.38,.66,wash.a);
  float jointRadius=.00187+.00165*bruise;
  vec2 jointProfile=floorJoints(seam,span,.56568542,jointRadius,.008);
  float groove=jointProfile.x,lip=jointProfile.y;
  vec2 bevel=sign(local)*(1.-smoothstep(vec2(jointRadius),.006+.5*span,seam))*min(vec2(1.),.005/span);
  vec2 roll=(batch.rb-.5)*.032+local*.016;
  gradient=(tooth*direction*.077+bevel*(.103+.072*bruise)+roll*resolve)*cut;
  vec3 stone=chips*(.16+.84*chips)*vec3(.706,.699,.652);
  stone*=.994+.248*(batch.g-.5)*resolve+.166*(wash.r-.5)-(.101+.18*bruise)*lip;
  stone*=1.-.043*wear+.027*(grain.r-.5);
  float toothWear=resolve*.163*(batch.a-.5)+.127*pit+.09*lip;
  float brass=0.;
  float inset=1.-smoothstep(1.135-fw,1.135+fw,edge);
  vec2 landing=at.x>14.5?vec2(at.x-17.5,pos.y-5.):vec2(pos.x,at.y-27.5);
  if(inset>0.||dot(landing,landing)<1.5){
    // Cut-stone joints face across the direction of traffic. Avoid
    // diagonal tile joints bleeding through the continuous metal inlay.
    vec2 along=abs(normal.yx);
    float jointAA=max(.0001,dot(along,width));
    float joint,blockID;
    if(inner<outer&&min(bend.x,bend.y)>0.){
      // Sixteen radial stones per quarter. Both tangent points are
      // joints, so the adjoining straight blocks are cut to meet them.
      float sector=atan(bend.x,bend.y)*10.185916;
      joint=abs(fract(sector+.5)-.5)*.09817477*(inner+3.2);
      blockID=floor(sector);
    }else{
      float pitch=dot(along,vec2(11.3/28.,21.3/53.));
      float course=dot(along,pos)/pitch;
      joint=abs(fract(course+.5)-.5)*pitch;
      blockID=floor(course);
      if(inner>=outer)joint=min(joint,.70710678*abs(wall.x-wall.y));
    }
    // Change the cut at each joint. The large compass is a single slab.
    vec2 offset=dot(landing,landing)<1.5?vec2(.5):fract(blockID*vec2(.618034,.414214)+.1357);
    float tintShift=(offset.x-.5)*(1.-smoothstep(.071,.32,jointAA));
    vec2 slab=pos*vec2(.64,.42);
    vec2 coord=(vec2(3.,1.)+.03125+.9375*fract(slab+offset))*.2;
    vec3 vein=textureGrad(surfaces,coord,dFdx(slab)*.1875,dFdy(slab)*.1875).rgb;
    float quartz=1.-smoothstep(.0,.048,abs(.39*grain.g+.61*wash.a-.472+.094*tintShift));
    vec3 jade=vec3(.036,.103,.094)*(.67+.61*grain.b+.27*wash.r)+.074*quartz*vein;
    vec3 red=vec3(.313,.074,.046)*(.49+.98*grain.r)+.085*quartz*vein;
    vec3 shell=vein*vein*vec3(.819,.855,.878)*(.983+.135*(wash.g-.5));
    float ribbon=promLine(edge-.971,.112,fw);
    float returnBand=promLine(edge-.252,.072,fw);
    float slip=promLine(edge-1.122,.013,fw);
    vec3 strip=mix(shell*.78,jade,max(ribbon,slip));
    strip=mix(strip,red,returnBand);
    stone=mix(stone,strip*(1.+.127*tintShift),inset);
    float line=max(promLine(edge-.853,.006,fw),promLine(edge-1.089,.006,fw));
    brass=max(line,promLine(edge-.335,.006,fw));
    float rim=promLine(joint,.0067,jointAA);
    groove=mix(groove,promLine(joint,.00162+.00113*bruise,jointAA),inset);
    stone*=1.-.105*rim*inset;
    toothWear=mix(toothWear,-.035+.079*rim+.062*quartz+.069*tintShift,inset);
    gradient=mix(gradient,.025*(grain.ag-.5),inset);
    gradient+=normal*.075*(promLine(edge-.845,.004,fw)-promLine(edge-1.097,.004,fw));
    if(dot(landing,landing)<1.5){
      float cover;
      promRose(landing,f,jade,red,shell,stone,brass,cover);
      groove*=1.-cover;
      toothWear=mix(toothWear,-.036+.052*quartz,cover);
      gradient*=1.-cover;
    }
  }
  // The under-rail and shop returns hold waxy residue. Soft reflections
  // survive in the central path. Only actual runoff adds a water film.
  float fringe=1.-smoothstep(.01,.48,edge+.093*(grain.g-.5));
  float dirt=max(floorSkirting(p.xz,wall,width,grain),fringe*(.23+.49*wash.a)*(1.-wear));
  float scuff=.14*(grain.g-.5)+.133*(wash.a-.5);
  roughness=clamp(.493-.094*wear+toothWear+scuff,.31,.66);
  roughness=mix(roughness,.732+.113*(grain.a-.5),groove);
  roughness=mix(roughness,.357+.63*scuff,brass)+.125*dirt;
  gradient+=.025*(grain.ga-.5)+.019*(wash.rg-.5);
  metalness=brass*(.805-.24*dirt);
  vec3 jointColour=vec3(.123,.099,.077)*(.67+.62*grain.a);
  vec3 alloy=vec3(.643,.399,.141)*(.88+.23*grain.r);
  colour=mix(mix(stone,jointColour,groove),alloy,brass)*(1.-.355*dirt);
}
`,Ri=`// Ground concourse. basin.js cuts a real 5 mm bedding joint (or a brass
// movement strip) out of each slab. Use its own UVs for the arris, even
// on the short pieces at shop thresholds. Only the pool apron needs grout.
void deckFloor(vec3 p,bool ceramic,inout vec3 colour,inout float roughness,out vec2 gradient){
  vec2 pos=p.xz;
  vec2 width=max(fwidth(pos),vec2(.0001));
  vec2 fromPool=abs(pos+vec2(0.,12.5))-vec2(7.5,12.5);
  float shore=length(max(fromPool,0.));
  vec2 margins=vec2(20.5,30.5)-abs(pos+vec2(4.,15.5));
  float aisle=min(margins.x,margins.y);
  vec4 wash=texture(noiseMap,pos*.118);
  // Long passes of the buffing machine follow the shop fronts. Separate
  // wear from the cuts so a polished path can cross several stones.
  vec2 travel=vec2(aisle,max(margins.x,margins.y));
  vec4 polish=texture(noiseMap,travel*vec2(1.47,.42)+.04*wash.gr);
  float traffic=1.-smoothstep(.36,2.03,abs(aisle-3.64+.91*(wash.g-.5)));
  float wetEdge,hollow,splashZone=0.;
  float abrasion=.124*(polish.a-.5)+.105*(wash.g-.5);
  if(ceramic){
    vec2 q=pos/.15;
    vec2 local=fract(q)-.5;
    vec2 d=(.5-abs(local))*.15;
    vec4 kiln=textureLod(noiseMap,mat2(.37,.27,-.19,.31)*floor(q)+.245,0.);
    float resolve=1.-smoothstep(.032,.135,max(width.x,width.y));
    // Little scallops along the fired edge expose the biscuit underneath.
    // Keep the mortar visible in the distance without turning a half-pixel
    // seam into a dark line at every angle.
    float chip=smoothstep(.62,.86,polish.a)*smoothstep(.34,.66,wash.a);
    float radius=.00189+.0022*chip;
    vec2 lips=sign(local)*(1.-smoothstep(vec2(radius),.0069+.5*width,d))*min(vec2(1.),.005/width);
    vec2 jointProfile=floorJoints(d,width,.15,radius,.0073);
    float seam=jointProfile.x;
    wetEdge=jointProfile.y;
    float craze=wetEdge*chip;
    // Mineral rings follow the sockets, drain frames and six concrete
    // starting blocks. The footpath crosses the grout behind the blocks.
    float along=abs(pos.y+(pos.x<0.?.94:23.8));
    float socket=length(vec2(abs(pos.x)-8.272,along-.293))-.078;
    vec2 tray=abs(vec2(abs(pos.x)-4.8,pos.y-(pos.y>0.?1.95:-26.97)))-.146;
    float edge=min(socket,max(tray.x,tray.y));
    if(pos.y>.0&&pos.y<.68&&abs(pos.x)<7.5){
      float blockX=abs(fract(pos.x*.4)-.5)*2.5;
      edge=min(edge,max(blockX-.2325,abs(pos.y-.26)-.201));
    }
    float salt=1.-smoothstep(.004,.076,edge+.029*(polish.a-.5));
    float ladder=1.-smoothstep(.23,.86,length(vec2(abs(pos.x)-8.49,along)));
    float path=1.-smoothstep(.12,.73,abs(shore-.98+.31*(wash.r-.5)));
    float wear=max(path,ladder);
    float patina=.16*(wash.a-.5)+.084*(polish.g-.5);
    vec3 batch=vec3(.255,.336,.427)*(kiln.b-.5)*resolve;
    vec3 glaze=colour*(.815+batch+patina-.035*wear-.119*wetEdge-.20*salt);
    glaze=mix(glaze,vec3(.392,.231,.135),craze*.69);
    vec3 cement=vec3(.129,.115,.092)*(.67+.69*polish.a-.24*salt);
    colour=mix(glaze,cement,seam);
    gradient=(.041*local+.037*(kiln.rg-.5)+(.109+.074*chip)*lips)*resolve;
    gradient+=.021*(wash.ab-.5)+.016*(polish.ga-.5);
    roughness=.529+.148*(kiln.r-.5)*resolve+.081*salt+.109*craze+abrasion-.063*wear;
    roughness=mix(clamp(roughness,.356,.665),.751+.102*(polish.a-.5),seam);
    hollow=.072*wetEdge+.106*salt+.098*(kiln.g-.5)*resolve;
    splashZone=max(ladder,1.-smoothstep(.31,1.57,shore+.46*(wash.r-.5)));
  }else{
    // The queue from the pool entrance fans out as it meets the aisle.
    // Two faint rubber transfers break the otherwise clean threshold.
    float transfer=0.;
    if(pos.y>9.&&abs(pos.x+7.612)<2.85){
      vec2 q=pos-vec2(-7.612,15.);
      float path=abs(q.x-.092*q.y+.176*(wash.g-.5));
      float across=1.-smoothstep(.24,.77-.193*q.y,path);
      traffic=max(traffic,across*smoothstep(-5.91,-3.04,q.y));
      vec2 heel=q-vec2(.315,-.72);
      float mark=length(heel)-.218;
      float rub=max(promLine(mark,.009,length(width)),.56*promLine(mark+.028,.006,length(width)));
      transfer=rub*smoothstep(.15,.20,.63*heel.x+.776*heel.y)*smoothstep(.28,.62,polish.a);
    }
    vec2 span=vec2(pos.x< -23.4?1.1:pos.x>16.2?.3:.9,
                   pos.y< -45.45?.55:(pos.y> -27.45&&pos.y<2.4)?29.85/33.:.9)-.005;
    vec2 local=vec2(.92*st.x,span.y-.92*st.y);
    vec2 d=min(local,span-local);
    vec2 side=sign(local-.5*span);
    float nick=smoothstep(.61,.84,polish.a)*smoothstep(.36,.74,wash.a);
    vec2 lips=side*(1.-smoothstep(vec2(.0001),.004+.004*nick+.5*width,d))*min(vec2(1.),.0038/width);
    vec2 origin=floor((pos-local)*10.+.5);
    vec4 cut=textureLod(noiseMap,mat2(.247,.113,-.083,.137)*origin,0.);
    // Sawn grain and crushed fossils from two existing stone swatches.
    // Derivatives are taken before flipping and wrapping the samples.
    vec2 direction=2.*step(vec2(.5),cut.ga)-1.;
    vec2 bed=direction*vec2(.62,.31);
    vec2 uv=(.03125+.9375*fract(pos*bed+cut.rb))*.2;
    vec3 stone=textureGrad(surfaces,uv,dFdx(pos)*bed*.1875,dFdy(pos)*bed*.1875).rgb;
    vec2 grain=direction.yx*1.33;
    uv=(vec2(1.,1.)+.03125+.9375*fract(pos*grain+cut.ag))*.2;
    vec2 dx=dFdx(pos)*grain*.1875,dy=dFdy(pos)*grain*.1875;
    vec3 chips=textureGrad(surfaces,uv,dx,dy).rgb;
    vec2 tooth=textureGrad(relief,uv,dx,dy).rg-.5;
    float pits=smoothstep(.17,.53,.835-chips.g);
    float strata=dot(stone-vec3(.838,.625,.48),vec3(.42,.75,.54));
    // A few sawn faces expose a hairline of white calcite with a
    // wider, tea-coloured inclusion alongside it.
    vec2 across=vec2(1.,1.53*(cut.g-.5));
    float crack=dot(local-.5*span,across)+.57*(cut.a-.5)+.31*strata+.024*(wash.a-.5);
    float pixel=dot(width,abs(across));
    float healed=smoothstep(.56,.73,cut.b);
    float vein=healed*promLine(crack,.0028,pixel);
    float iron=healed*promLine(crack-.009,.010,pixel+.018);
    float trim=max(abs(lips.x),abs(lips.y));
    wetEdge=max(promLine(d.x,.012,width.x),promLine(d.y,.012,width.y));
    float dust=floorSkirting(pos,margins,width,polish);
    dust=max(dust,(1.-smoothstep(.032,.5,aisle))*(.23+.48*wash.a)*(1.-traffic));
    // Light, worn binder in the walking lane. Soften the contrast of the
    // smallest crushed shell so the sawn grain reads through the polish.
    vec3 matrix=vec3(.766+1.09*strata+.179*(wash.r-.5)-.117*trim);
    matrix+=.69*(chips-vec3(.909,.832,.743))-.083*pits;
    matrix+=vec3(.22,.252,.278)*vein-vec3(.049,.112,.145)*iron;
    matrix-=wetEdge*(.054+.16*nick);
    colour*=clamp(matrix,.132,1.28)*(1.-.37*dust-.037*traffic-.27*transfer);
    gradient=(.104+.067*nick)*lips+.066*tooth*direction.yx+.023*(cut.ra-.5)+.016*(wash.ag-.5);
    roughness=.325+.77*roughness-.087*traffic+.125*pits+.096*wetEdge-.029*vein;
    roughness=clamp(roughness+abrasion+.173*dust+.138*strata+.125*transfer,.309,.721);
    hollow=.122*wetEdge+.046*dust+.087*(cut.r-.5)-.139*strata;
  }
  // Water darkens porous material before it fills low spots. Only filled
  // hollows catch a sharp glint. The hydraulic surface handles deep water.
  float reach=shore+.74*(wash.r-.5)+.29*(wash.a-.5);
  float spill=smoothstep(2.8,6.1,breachAge-.84*reach);
  float supply=max(splashZone*.79,spill);
  if(supply<=0.)return;
  float basin=.61*wash.a+.28*wash.g+.11*polish.a+hollow;
  float damp=supply*smoothstep(.201,.581,basin);
  float film=smoothstep(.553,.658,basin-.29*(1.-supply))*smoothstep(.07,.63,supply);
  colour*=1.-(ceramic?.146:.296)*damp-.094*damp*wetEdge-.068*film;
  roughness=mix(roughness*(1.-.163*damp),.186+.081*(wash.a-.5),film);
  gradient*=1.-.623*film;
}
`,Ci=`// The stainless pressing has a horizontal brushed grain, interrupted by
// hand polishing around the keys and dust caught in the stamped returns.
if(fx==188){
  bool west=point.x< -12.;
  vec2 steel=vec2(west?point.z:-point.x,point.y);
  float x=west?steel.x+10.553:steel.x+(point.x<3.568?3.127:4.009);
  vec2 finger=(vec2(x,point.y)-vec2(.039,6.338))/vec2(.121,.137);
  float wear=1.-smoothstep(.29,1.2,length(finger));
  vec4 scratch=texture(noiseMap,steel*vec2(.19,3.1));
  vec4 smudge=texture(noiseMap,steel*.83+vec2(.18,.37));
  float rub=(scratch.a-.5)*.71+(scratch.g-.5)*.29;
  float soil=smoothstep(.58,.85,smudge.g*.76+smudge.a*.24);
  base=tint.rgb*(.912+.26*rub-.16*soil+.081*wear);
  rough=mat.y/255.+.20*soil+.075*(smudge.a-.5)-.082*wear;
  slope=vec2(.024*(smudge.a-.5),.148*rub);
}else if(fx==189){
  // Ribbed sleeve. The winding follows distance along each coil, with
  // an analytic fade before the steel turns become smaller than pixels.
  float seam=st.y*251.-st.x;
  float aa=1.-smoothstep(.16,.61,fwidth(seam));
  float groove=6.2831853*seam;
  base*=.84+.16*aa*cos(groove);
  slope=vec2(-.015,.34)*sin(groove)*aa;
  rough=.41-.15*aa*cos(groove);
}
`,Di=`// The return run is black rubber. Crates have polished two tracks
// along the feed direction. Keep the recessed edges cool and dark.
if(id==27&&abs(point.y+2.692)<.0005&&N.y>.96&&
   abs(point.x-15.338)<.539&&abs(point.z+11.706)<.305){
  vec2 belt=point.xz-vec2(15.338,-11.706);
  vec4 rub=texture(noiseMap,belt*vec2(.31,5.6));
  float track=abs(abs(belt.y+.014)-.133)+.022*(rub.b-.5);
  float worn=1.-smoothstep(.013,.083,track);
  float edge=smoothstep(.238,.303,abs(belt.y));
  float cut=smoothstep(.69,.9,.64*rub.r+.36*rub.a);
  // Fine chalk caught in the tread lifts the belt out of the black
  // tray. The two polished tracks retain the darker underlying rubber.
  base=tint.rgb*(1.55+1.41*rub.g-.62*worn-.92*edge)+vec3(.041,.045,.047)*
    (cut+(.31+.51*rub.r)*(1.-.76*edge-.22*worn));
  slope=vec2(.017,.094)*(rub.ga-.5);
  rough=.706-.18*worn+.098*(rub.g-.5)+.113*cut;
}

// The till is moulded ABS over folded steel. Work in metres, keeping the
// mould grain fine enough that small keys don't read as painted plaster.
if(fx>=204&&fx<=206){
  vec2 plane=point.xz+point.y*vec2(.74,1.12);
  vec2 gradX=dFdx(plane),gradY=dFdy(plane);
  vec4 oil=textureGrad(noiseMap,plane*1.23,gradX*1.23,gradY*1.23);
  vec2 pitch=fx==204?vec2(9.5):vec2(7.8,.25);
  vec4 stipple=textureGrad(noiseMap,plane*pitch,gradX*pitch,gradY*pitch);
  float grit=smoothstep(.673,.869,.69*oil.r+.31*stipple.g);
  float pits=smoothstep(.71,.94,.61*stipple.a+.39*oil.b);
  vec2 xy=point.xz-vec2(14.436,-11.983);
  vec2 reg=vec2(dot(xy,vec2(.8614,-.508)),dot(xy,vec2(.508,.8614)));
  if(fx==204){
    float oxidation=smoothstep(.49,.82,.74*oil.b+.26*stipple.g);
    float foot=1.-smoothstep(.0,.038,point.y+2.676);
    float dirt=grit*.21+foot*(.14+.26*oil.a);
    base=tint.rgb*(.964+.048*stipple.g-.51*pits-dirt)*mix(vec3(1.),vec3(.967,.842,.57),oxidation*.52);
    rough=mat.y/255.+.11*(oil.g-.45)+.15*grit-.067*oxidation;
    slope=(stipple.ra-.5)*.029;
  }else{
    vec2 scratchPitch=vec2(1.55,11.);
    vec2 smear=vec2(plane.x+.182*plane.y,plane.y-.139*plane.x);
    vec4 scuff=textureGrad(noiseMap,scratchPitch*smear,scratchPitch*dFdx(smear),scratchPitch*dFdy(smear));
    float gouge=smoothstep(.789,.91,.76*scuff.r+.24*oil.g);
    slope=vec2(.063*(stipple.g-.5),.018*(oil.r-.5)+.093*gouge);
    rough=mat.y/255.+.14*(stipple.r-.5)+.13*(oil.b-.42)+.18*gouge;
    base=tint.rgb*(.89+.14*stipple.g+.09*oil.a-.32*pits-.14*gouge);
    // The drawer overhang and the printer cast two different sized
    // penumbrae on the worktop, which is too small for the probe grid.
    if(fx==205&&abs(point.y+2.676)<.003&&N.y>.9){
      vec2 q=abs(reg)-vec2(.246,.194);
      vec2 p=abs(reg+vec2(.359,.01))-vec2(.095,.161);
      float seam=min(max(q.x,q.y),max(p.x,p.y));
      vec2 k=abs(reg-vec2(0.,.286))-vec2(.197,.085);
      float overhang=1.-smoothstep(-.04,.059,max(k.x,k.y));
      // A cup once stood by the drawer. Leave an incomplete ring in
      // the oxidised surface, strongest along its outside edge.
      float ring=length(point.xz-vec2(14.679,-11.489))+.002*(stipple.r-.5);
      float stain=(1.-smoothstep(.0004,.0038,abs(ring-.036)))*smoothstep(.22,.68,oil.g);
      base*=mix(vec3(1.),vec3(.66,.49,.33),stain);
      base*=.29+.71*smoothstep(-.008,.041,seam);
      base*=1.-.41*overhang;
      rough+=.19*overhang+.22*stain;
    }
    if(fx==206){
      // Slanted contact band directly under the peach tin. Its rolled
      // rims rest on the glass while the printed sleeve rides clear.
      vec2 s=point.xz-vec2(13.616,-11.647);
      float line=abs(s.y-.206*s.x);
      float contactBand=(1.-smoothstep(.004,.039,line))*(1.-smoothstep(.051,.067,abs(s.x)));
      base*=1.-.82*contactBand;
      base+=vec3(.046,.064,.075)*gouge;
      rough+=.28*contactBand;
    }
  }
}

// Groceries picked up at the last open till. The skin coordinates turn
// with each orange, including the seven pinned to the shop ceiling.
if(fx==235||fx==240){
  vec2 uvSkin=st*vec2(.384,.191);
  vec2 uDx=dx*vec2(.384,.191),uDy=dy*vec2(.384,.191);
  vec4 glands=textureGrad(noiseMap,uvSkin,uDx,uDy);
  vec4 blush=textureGrad(noiseMap,uvSkin*.139,uDx*.139,uDy*.139);
  float pit=smoothstep(.572,.839,.63*glands.a+.37*glands.r);
  float green=smoothstep(.58,.889,.47*st.y+.53*blush.g);
  float pith=smoothstep(.72,.86,.64*blush.a+.36*glands.g);
  float root=1.-.49*smoothstep(.89,.995,st.y);
  base=tint.rgb*mix(vec3(.83,.695,.51),vec3(.47,1.38,.62),green)
    *(.51+.65*blush.r+.24*glands.g-.39*pit)*root;
  base=mix(base,vec3(.20,.068,.018),.49*pith);
  slope=.249*(glands.rg-.5);
  rough=.416+.22*pit+.135*(blush.g-.5);
  // One waxed produce sticker. Fold its edge over the actual peel,
  // with the artwork filtered to the camera's projected footprint.
  if(fx==240){
    vec2 q=(st-vec2(.716,.731))*vec2(20.5,18.1);
    q=mat2(.941,-.339,.339,.941)*q;
    float r=length(q*vec2(.9,1.19))+.065*(glands.g-.5);
    float w=clamp(length(abs(dx)+abs(dy))*13.,.011,.33);
    float label=1.-smoothstep(1.-w,1.+w,r);
    vec3 ink=mix(vec3(.009,.056,.138),vec3(.88,.742,.486),smoothstep(.818-w,.818+w,r));
    ink=mix(ink,vec3(.85,.363,.012),1.-smoothstep(.32-w,.32+w,length(q+vec2(.11,.112))));
    float leaf=length((q-vec2(.105,.286))*vec2(.85,2.1));
    ink=mix(ink,vec3(.282,.514,.055),1.-smoothstep(.209-w,.209+w,leaf));
    base=mix(base,ink*(.74+.26*glands.a),label);
    slope*=1.-.87*label;
    rough=mix(rough,.424,label);
  }
}
if(fx>=236&&fx<=239){
  // Worn injection moulding, chlorinated latex and magnified boxboard
  // fibres each scatter the coolers' narrow strips over a different arc.
  vec2 local=point.xz+point.y*vec2(.32,.77);
  vec4 grain=texture(noiseMap,local*2.4);
  vec4 film=texture(noiseMap,local*.33);
  float grime=smoothstep(.51,.84,.69*film.g+.31*grain.b);
  if(fx==236){
    float foot=1.-smoothstep(.0,.084,point.y+2.692);
    // The lip and hinge bosses scuff first. Abrasion leaves a
    // pale, matte scar in the dye at the very top of the rail.
    float lip=smoothstep(.182,.216,point.y+2.692);
    float stress=smoothstep(.656,.86,grain.a+.21*(film.r-.5));
    base=tint.rgb*(.56+.51*film.g-.34*grime-.35*foot)+(.018+.063*lip)*stress*vec3(.97,.71,.54);
    rough=mat.y/255.+.16*grain.r-.21*grime+lip*(.19*stress-.12);
    slope=.055*(grain.ga-.5);
  }else if(fx==237){
    vec2 cap=st*vec2(1.12,.42);
    float band=.6*grain.g+.4*film.r;
    float crease=.5+.5*cos(75.*cap.x+4.*band+2.*sin(14.*cap.x-3.*st.y));
    float salt=smoothstep(.68,.805,.6*grain.a+.4*film.b);
    float tuck=1.-smoothstep(.18,.79,crease);
    base=tint.rgb*(.42+.49*band+.22*crease-.15*tuck)+salt*vec3(.082,.094,.108);
    slope=vec2(.135*(crease-.5),.072*(grain.b-.5));
    rough=.375+.22*(band-.5)+.17*salt+.16*tuck;
  }else{
    vec4 paper=texture(noiseMap,local*vec2(1.4,6.8));
    float h=point.y+2.692;
    float wick=1.-smoothstep(.012,.038,h+.012*(film.r-.5));
    float fibre=smoothstep(.58,.82,.52*paper.g+.48*grain.g);
    base=tint.rgb*(.85+.18*grain.r+.11*fibre-.09*grime);
    base*=fx==238?1.-.42*wick-.15*grime:
       1.-.29*wick-.18*(1.-smoothstep(.002,.016,abs(h-.192)));
    rough=fx==238?.78:.452+.126*grain.g;
    slope=(fx==238?.13:.038)*(paper.ra-.5);
  }
}
// Include the printed faces of the six-pack, which are individual
// sheets over the cartons. Fibres wick up past the pulp tray and
// the narrow gaps between gable tops trap less light than the bases.
if((fx==239||fx==113)&&point.y> -2.692&&point.y< -2.46&&
   abs(point.x-15.074)<.097&&abs(point.z+11.639)<.128){
  vec2 pack=milkFrame*(point.xz-vec2(14.5,-10.5)-milkAt);
  float h=point.y+2.692;
  vec4 grain=texture(noiseMap,pack+vec2(.31,.77)*h);
  vec2 joint=abs(pack)-vec2(.0,.038);
  float groove=1.-smoothstep(.001,.009,min(abs(joint.x),abs(joint.y)));
  float damp=1.-smoothstep(.036,.088,h+.03*(grain.r-.5));
  float top=smoothstep(.181,.212,h);
  base*=mix(vec3(1.),vec3(.665,.55,.416),damp)*(.79+.23*grain.a-.31*groove*(1.-.78*top));
  slope+=.071*(grain.ga-.5);
  rough+=.16*damp+.11*groove;
}
`,Bi=`// The geometry uses st.y from the axil to the tip. Keep pigment,
// the cell ridges and the rain beads attached through the wind bend.
// This is the shared leaf material, so an untagged leaf uses young
// foliage and a variable sky exposure instead of a constant pale rib.
if(id==12||fx==193){
  bool fan=fx==160;
  bool parallel=fan||fx==162||fx==164;
  float age=tint.a<.999?tint.a:.24;
  vec2 px=max(vec2(.0001),abs(dx)+abs(dy));
  float footprint=max(px.y,px.x*.36);
  float resolve=1.-smoothstep(.006,.046,footprint);
  float u=st.x-.5,v=st.y,a=2.*abs(u);
  vec2 offset=vec2(age,tint.g)*vec2(23.47,41.9);
  vec2 freq=parallel?vec2(.024,.171):vec2(.041,.093);
  vec4 bloom=textureGrad(noiseMap,offset+freq*st,dx*freq,dy*freq);
  freq*=parallel?vec2(7.2,2.8):vec2(6.94,5.29);
  vec4 pores=textureGrad(noiseMap,offset+st*freq,dx*freq,dy*freq);
  // A furrow along the midrib and shallow oblique channels. The
  // spacing contracts near the drip tip. Secondary ribs alternate
  // either side of the midrib and fade almost to nothing at the rim.
  float taper=1.-.74*v;
  float mid=1.-smoothstep(.0006,(.014*taper+.0013)+.44*px.x,abs(u));
  mid*=1.-smoothstep(.007,.041,px.x);
  float ribs=fx==163?5.:8.+4.*age;
  float rib=parallel?st.x*11.+.14*v:
    v*(.83+.17*v)*ribs-a*(.34+v+.47*a)+.131*sin(17.*v+age)+.071*sign(u);
  rib+=.104*(bloom.r-.5);
  float aa=parallel?11.*px.x:ribs*px.y+3.3*px.x;
  float clear=1.-smoothstep(.066,.48,aa);
  float line=fract(rib+.5)-.5;
  float vein=(1.-smoothstep(.001,.033+.39*aa,abs(line)))*clear*(1.-a*a*.976);
  float low=sin(6.283185*line)*clear;
  // Keep darker silhouettes under the crown. Evergreen laminae
  // expose the pale underside as they twist back towards the sky.
  float mottling=.48*bloom.g+.37*bloom.a+.15*pores.r;
  float margin=smoothstep(.86,1.,a);
  float underside=sat(dot(-N,sun));
  float lightness=.649+.421*smoothstep(.0,.84,v)+.461*(mottling-.49)+.079*margin;
  vec3 leafColour=tint.rgb*lightness;
  leafColour*=mix(vec3(1.),vec3(1.13,1.035,.894),age);
  leafColour+=leafColour*vec3(.31,.192,.068)*underside*mains;
  if(fan){
    // Fold shadows span the whole pleat. They remain legible beyond
    // the distance at which individual fibres cease to resolve.
    float rolloff=1.-smoothstep(.22,.88,px.x);
    leafColour*=1.+(.116-.308*a*a)*rolloff-.163*(1.-v);
  }
  if(fx==165||fx==163){
    // Feathered variegation breaks up along the grain of the blade.
    float fleck=smoothstep(.574,.741,mottling+.096*(1.-a)+.057*low);
    leafColour=mix(leafColour,leafColour*vec3(1.78,1.31,.93)+vec3(.051,.041,.009),fleck);
  }
  leafColour=mix(leafColour,leafColour*vec3(1.45,1.19,1.01)+vec3(.068,.061,.016),
    (.83*mid*taper+.19*vein)*resolve);
  leafColour*=1.+.026*low+.093*resolve*(pores.a-.5);
  // Tips dry first, with an ochre transition into a thin darker
  // margin. Lower leaf ranks retain small dead spots between veins.
  float dry=smoothstep(.481,.961,age);
  float edge=max(v,a*.936+.027*v);
  float damage=edge+dry*(.026+.117*v*v)+(.318+.152*dry)*(mottling-.5);
  float scorch=smoothstep(.958,1.025,damage)*dry;
  float yellow=smoothstep(.876,.984,damage)*dry;
  float spots=smoothstep(.683,.788,.64*pores.g+.36*bloom.g)*(.12+.64*age)*resolve;
  leafColour=mix(leafColour,vec3(.084,.046,.012),.73*spots);
  leafColour=mix(leafColour,vec3(.221,.149,.038)*(.39+.91*mottling),yellow*.64);
  base=mix(leafColour,vec3(.148,.066,.018)*(.49+pores.g),scorch);
  // Distance-filter the cuticle rather than reflecting subpixel
  // noise into the roof. Only the raised beads give tight highlights.
  float dew=storm*(.34+.66*abs(N.y))*(1.-.58*scorch);
  rough=max(.415,rough)+.104*age+.084*(1.-resolve)+.131*scorch
    +.119*resolve*(pores.g-.49)-.126*dew;
  slope=.029*(pores.gb-.5)+vec2(.062*sign(u)*mid,.0);
  float roll=.042*low-.087*sign(line)*vein;
  slope+=parallel?vec2(roll,.0):vec2(-.41*sign(u),1.)*roll;
  slope*=resolve;
#ifndef RETURN
  if(dew>.16&&px.x+px.y<.026&&fx!=193){
    vec2 cell=st*(parallel?vec2(5.,81.):vec2(24.,44.))+offset;
    vec4 centres=textureLod(noiseMap,(floor(cell)+.5)/512.,0.);
    vec2 delta=fract(cell)-.5+.58*(centres.rg-.5);
    float radius=.047+.118*centres.a;
    float bead=smoothstep(.76-.26*dew,.84,centres.b)*(1.-smoothstep(.61,1.,length(delta)/radius));
    bead*=1.-smoothstep(.003,.019,px.x+px.y);
    slope+=delta*bead*5.17;
    rough=mix(rough,.161,bead);
  }
#endif
}else if(fx==190){
  // Dense longitudinal fibre in the old leaf bases, with ragged
  // cross-grain at the point where the frond was cut off.
  vec2 freq=vec2(1.28,.127);
  vec4 strand=textureGrad(noiseMap,st*freq,dx*freq,dy*freq);
  vec4 husk=textureGrad(noiseMap,st*.418,dx*.418,dy*.418);
  float cut=smoothstep(.53,.88,N.y+.195*(husk.g-.51));
  float split=smoothstep(.521,.843,.68*strand.a+.32*husk.r);
  base*=.73+.49*strand.g+.27*husk.a-.61*split;
  base=mix(base,vec3(.306,.168,.06)*(.55+.81*husk.g),.54*cut);
  float fibre=1.-smoothstep(.004,.038,length(dx)+length(dy));
  slope=(slope+vec2(.243,.064)*(strand.ag-.5)+.096*(husk.ra-.5))*(.21+.79*fibre);
  rough+=.06*split-.132*storm;
}else if(fx==191){
  // The glaze thins where the clay rolls away from the tile face.
  vec4 flecks=textureGrad(noiseMap,st*.42,dx*.42,dy*.42);
  float stains=texture(noiseMap,vec2(point.x+point.z,point.y*.136)).g;
  vec2 lip=min(st,1.-st);
  float bevel=1.-smoothstep(.006,.051,min(lip.x,lip.y));
  float wear=smoothstep(.655,.86,flecks.g*.63+stains*.37)*bevel;
  float salt=(1.-smoothstep(.074,.21,point.y+.12*(stains-.5)))*(.19+.67*stains);
  base*=.864+.185*stains+.148*(flecks.a-.43)-.23*bevel;
  base=mix(base,vec3(.301,.172,.099),wear);
  base=mix(base,vec3(.16,.135,.104),.62*salt);
  slope=(.042*(flecks.ga-.5)+.126*sign(st-.5)*bevel)*(1.-smoothstep(.013,.08,length(dx)+length(dy)));
  rough+=.25*wear+.129*salt+.061*(flecks.a-.47)-.051*storm;
}else if(fx==192){
  // Fine gravel, perlite and humus between the exposed roots.
  vec4 grit=texture(noiseMap,point.xz*1.87);
  vec4 chips=texture(noiseMap,point.xz*.256);
  float chalk=smoothstep(.702,.821,.69*grit.a+.31*chips.r);
  base*=.59+.65*grit.g+.52*chips.g;
  base=mix(base,vec3(.362,.274,.164),chalk*.79);
  slope=(.27*(grit.ga-.5)+.146*(chips.gb-.5))*(1.-smoothstep(.006,.035,length(dx)+length(dy)));
  rough=.868-.216*storm;
}
`,Vi=`// Six by six vitreous tesserae on a 25 cm sheet. The sheets start at
// the shutter sill, on the same floor plane as the baked foot contacts.
void marketFloor(vec3 p,inout vec3 color,inout float roughness,out vec2 gradient){
  const float pitch=1./24.;
  vec2 q=p.xz-vec2(7.5,-10.5);
  vec2 footprint=max(fwidth(q),vec2(.00015));
  float f=max(footprint.x,footprint.y);
  vec2 id=floor(q*24.),local=fract(q*24.)-.5;
  vec2 edge=pitch*(.5-abs(local));
  vec2 resolved=1.-smoothstep(vec2(.28),vec2(1.04),24.*footprint);
  float detail=resolved.x*resolved.y;
  // Stride across the noise atlas to avoid correlated rows of stones.
  vec4 piece=textureLod(noiseMap,mat2(.327,.171,-.219,.387)*id+vec2(.134,.576),0.);
  vec4 variation=mix(vec4(.5),piece,detail);
  vec4 broad=texture(noiseMap,q*.138);
  vec4 small=texture(noiseMap,q*vec2(.86,1.13)+.008*broad.gr);
  vec2 axis=1.-2.*step(vec2(.31,.51),piece.ba);
  vec2 sampleAt=q*axis*.97+piece.rg;
  vec2 cache=(vec2(1.)+.03125+.9375*fract(sampleAt))*.2;
  vec2 dx=dFdx(q)*axis*.181875,dy=dFdy(q)*axis*.181875;
  vec3 grit=textureGrad(surfaces,cache,dx,dy).rgb;
  vec2 pores=textureGrad(relief,cache,dx,dy).rg-.5;
  vec3 ceramic=mix(vec3(.232,.243,.24),vec3(.398,.375,.332),variation.g);
  // The occasional replacement tile comes from a cooler batch. The
  // shared low-frequency blue channel has a 90th percentile near .47.
  float replacement=mix(.044,smoothstep(.462,.578,piece.b),detail);
  ceramic=mix(ceramic,vec3(.157,.208,.22),.71*replacement);
  ceramic*=.83+.34*variation.r;
  // A narrow blue-green enamel key and faded red filets turn in front
  // of the gondolas. Each strip occupies exactly one course of tiles.
  vec2 lane=abs(q-vec2(7.,0.));
  float band=max(lane.y,lane.x-3.75);
  float key=promLine(band-50.5*pitch,.5*pitch,f);
  float red=promLine(band-48.5*pitch,.5*pitch,f)+promLine(band-52.5*pitch,.5*pitch,f);
  ceramic=mix(ceramic,vec3(.051,.124,.132)*(.82+.42*variation.g),key);
  ceramic=mix(ceramic,vec3(.227,.086,.056)*(.78+.46*variation.b),min(1.,red)*.88);
  float wear=1.-smoothstep(.36,1.98,abs(q.y+.27*sin(1.33*q.x)));
  float sediment=(.45+.55*broad.g)*smoothstep(.41,.74,.73*broad.r+.27*small.a);
  float grime=sediment*(1.-.78*wear);
  vec2 roll=q-vec2(7.65,1.60);
  float arc=length(roll)-.656;
  float scuff=(promLine(arc,.012,f)+promLine(arc-.478,.012,f))*smoothstep(-.12,.68,-roll.x)*
        (1.-smoothstep(.05,.58,roll.y))*smoothstep(.29,.74,small.a);
  // Wider joints at sheet boundaries, local edge chips and high spots
  // rubbed smooth by the trolley. Integrate subpixel grout to its actual
  // coverage so the mosaic doesn't shimmer down the length of the aisle.
  vec2 sheet=1.-step(vec2(.021),abs(fract(q*4.+.5)-.5)*.25);
  float chip=smoothstep(.65,.87,small.a)*smoothstep(.272,.493,broad.b)*detail;
  vec2 gap=.00083+.00029*sheet+.00174*chip;
  vec2 seam=clamp(min(2.*gap/footprint,.5+(gap-edge)/footprint),0.,1.);
  seam=mix(vec2(.042),seam,resolved);
  float mortar=seam.x+seam.y-seam.x*seam.y;
  vec2 bevel=sign(local)*(1.-smoothstep(gap,gap+.0019+footprint*.52,edge))*
              min(vec2(1.),.0021/footprint)*resolved;
  gradient=pores*.059*axis*detail+(variation.ar-.5)*.045+bevel*(.147+.087*chip);
  ceramic*=.74+.43*mix(vec3(.5),grit,detail)+.119*(small.g-.5);
  vec3 cement=vec3(.052,.054,.049)*(.64+.74*broad.b);
  color=mix(ceramic,cement,mortar);
  color*=1.-.39*grime-.39*scuff;
  roughness=.368-.083*wear+.103*grime+.275*mortar+.071*scuff+
            .155*(variation.a-.5)+.077*(small.a-.5);
}
`,Hn=Vt.length/4,Aa=e=>Number(Gn.includes(e))+2*Number(Gn.includes(e+2*Hn)),Ii=Vt.slice(0,Hn).map(([e,,t],a)=>{const n=e<-17;return[n?t:e,n?-4-e:-15.5-t,Aa(a),Aa(a+Hn)]});function Ni(e,t,a,n,p,s){const{device:f,textures:o}=e,i=a?256:512,h=9,r=ve(i,h),c="Déluge · embruns sur vitrines";r.texture.userData.storage=!0,r.texture.name=c,t.glassFeed=R(r.texture);const u=f.createBuffer({label:c,size:i*h*16,usage:GPUBufferUsage.STORAGE}),l=n.sills;s.set(It.flat(),8);let m;function x(z){m||(m=f.createBindGroup({label:c,layout:l.getBindGroupLayout(0),entries:[{binding:3,resource:{buffer:p,size:96}},{binding:4,resource:o.get(t.waveMap.value).view},{binding:5,resource:o.get(t.galleryFlow.value).view},{binding:6,resource:{buffer:u}},{binding:7,resource:o.get(r.texture).view}]})),z.setPipeline(l),z.setBindGroup(0,m),z.dispatchWorkgroups(i/64,h)}return{project:x,dispose(){t.glassFeed.value=null,u.destroy(),r.dispose()}}}function Ei(e,t,a=!1,n){const{device:p,textures:s}=e;t.glassBays=R(Ii);const f=a?80:160,o=2.4*f,i=3.2*f,h=[ve(o,i),ve(o,i)],r=ve(o,i),c="Déluge · runoff";for(const L of[...h,r])L.texture.userData.storage=!0,L.texture.name=L===r?"Déluge · glass normals":c,L.texture.wrapS=L.texture.wrapT=aa;t.filmMap.value=r.texture;const u=1/(f*.625),l=9,m=Math.max(256,p.limits.minUniformBufferOffsetAlignment),x=new Float32Array(m*l/4),z=p.createBuffer({label:c,size:x.byteLength,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),v=Ni(e,t,a,n,z,x),g=h.map(L=>s.get(L.texture).view),d=s.get(r.texture).view;function y(L,P){const j=n[L],q=j.getBindGroupLayout(0),S=g.map((I,U)=>Array.from({length:P?1:l},($,G)=>p.createBindGroup({layout:q,label:c,entries:[{binding:0,resource:{buffer:z,offset:G*m,size:16}},{binding:1,resource:I},{binding:2,resource:P?d:g[1-U]}]})));return(I,U,$)=>{I.setPipeline(j),I.setBindGroup(0,S[U][$]),I.dispatchWorkgroups(o/8,i/8)}}const w=y("advance",!1),b=y("publish",!0);let k=0,T,M=!1,A=!1;function F(L){const P=t.time.value,j=t.storm.value;if(!M&&j<=0){T=P;return}const q=T===void 0||P<T||P-T>.35||!(L>0)&&P!==T||!M&&j>.05||j<=0;if(!q&&!(L>0))return;T=P,M=j>0;const S=Math.min(L,l*u),I=q?M?1+f/20:1:Math.min(l,Math.ceil(S/u)),U=q?u:S/I;for(let G=0;G<I;G++){const Y=G*m/4;x[Y]=P-(I-G-1)*U,x[Y+1]=q&&G===0?0:U,x[Y+2]=f,x[Y+3]=j}x[4]=t.breachAge.value,x[5]=t.poolLevel.value,x[6]=q||!A?0:L,A=x[4]>0,p.queue.writeBuffer(z,0,x,0,Math.max(24,(I-1)*m/4+4));const $=e.encoder().beginComputePass({label:c,timestampWrites:e.profile?.pass(c)});for(let G=0;G<I;G++)w($,k,G),k=1-k;b($,k,0),A&&v.project($),$.end()}return{step:F,dispose(){t.filmMap.value===r.texture&&(t.filmMap.value=null),v.dispose(),h[0].dispose(),h[1].dispose(),r.dispose(),z.destroy()}}}function Gi(e,t,a=!1,n,p){const{device:s,textures:f}=e,o=a?8:12,i=1/(8*o),h=8,r=41*o,c=66*o,u=s.createTexture({label:"Déluge · bathymetry",size:[r,c],format:"r8uint",usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST});s.queue.writeTexture({texture:u},n,{bytesPerRow:r},[r,c]);const l=u.createView(),m=ve(r,c),x=ve(r,c);m.texture.name="Déluge · surface",x.texture.name="Déluge · flux";for(const P of[m,x])P.texture.userData.storage=!0;t.waveMap.value=m.texture;const z="Déluge · shallow water",v=Math.max(256,s.limits.minUniformBufferOffsetAlignment),g=new Float32Array(h*v/4),d=s.createBuffer({label:z,size:g.byteLength,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST});function y(P,j,q){const S=p[P],I=f.get(j.texture),U=f.get(q.texture),$=Array.from({length:h},(G,Y)=>s.createBindGroup({label:z,layout:S.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:d,offset:Y*v,size:64}},{binding:1,resource:I.view},{binding:2,resource:I.sampler},{binding:3,resource:U.view},{binding:4,resource:l}]}));return(G,Y)=>{G.setPipeline(S),G.setBindGroup(0,$[Y]),G.dispatchWorkgroups(Math.ceil(r/8),Math.ceil(c/8))}}const w=y("accelerate",m,x),b=y("transport",x,m);let k,T,M,A,F;function L(P,j){const q=t.time.value,S=t.poolLevel.value,I=k===void 0||q<k-.001||q-k>.45||Math.abs(S-T)>.075;if(!I&&!(P>0))return;const U=I?i:Math.min(i*h,P),$=Math.ceil(U/i),G=U/$,Y=j.x,Q=j.y,K=j.z,B=I||Math.hypot(Y-M,K-F)>1.5||P<.001;B&&(M=Y,A=Q,F=K),I&&(T=S);const V=(S-T)/$;for(let W=0;W<$;W++){const E=W*v/4,O=(W+1)/$;g[E]=q-U*(1-O),g[E+1]=G,g[E+2]=o,g[E+3]=T+V*(W+1),g[E+4]=t.storm.value,g[E+5]=t.impact.value,g[E+6]=t.breachAge.value-U*(1-O),g[E+7]=V,g[E+8]=M+(Y-M)*O,g[E+9]=F+(K-F)*O,g[E+10]=Q,g[E+11]=I?1:0,g[E+12]=B?0:(Y-M)/P,g[E+13]=B?0:(K-F)/P,g[E+14]=B?0:(Q-A)/P}M=Y,A=Q,F=K,T=S,k=q,s.queue.writeBuffer(d,0,g,0,($-1)*v/4+16);const C=e.encoder().beginComputePass({label:z,timestampWrites:e.profile?.pass(z)});for(let W=0;W<$;W++)w(C,W),b(C,W);C.end()}return{step:L,dispose(){t.waveMap.value===m.texture&&(t.waveMap.value=null),m.dispose(),x.dispose(),d.destroy(),u.destroy()}}}function _i(e){const t=[],a=[],n=(d,y,w)=>new J(d,y,w);function p(d,y,w,b,k,T,M=.036){const A=ct(d,Fe(y)),F=(A[0]+4)/14.5**2,L=(A[1]-11.25)/81,P=M/Math.hypot(F,L);return A[0]-=F*P,A[1]-=L*P,s(A,_e[w]+b,k,T,-M)}function s(d,y,w,b,k){const T=d[0]*2.8+d[2],M=[];function A(q,S,I,U=0){const $=M[U]??=new Map;for(const G of[q,S,I])$.has(G)||($.set(G,t.length/15),t.push(G.x,G.y,G.z,...d,y,w,b,k,T,U,G.u??0,G.v??0,G.edge??0)),a.push($.get(G))}function F(q,S,I,U=0){const $=S.clone().sub(q).normalize(),G=n(0,Math.abs($.z)>.9?1:0,Math.abs($.z)>.9?0:1).cross($).normalize().multiplyScalar(I),Y=$.clone().cross(G),Q=(V,C)=>V.clone().addScaledVector(G,C<2?1:-1).addScaledVector(Y,C===1||C===2?1:-1),K=[0,1,2,3].map(V=>Q(q,V)),B=[0,1,2,3].map(V=>Q(S,V));for(let V=0;V<4;V++){const C=(V+1)%4;j(K[V],B[V],B[C],K[C],U)}if(U!==5&&I>.018)for(const V of[K,B])j(...V,U)}function L(q,S,I,U){const $=yt(Math.floor(3377*T+872*q.x+153*U)),G=e?7:13,Y=.22+.54*$(),Q=q.distanceTo(S),K=S.clone().sub(q).cross(I).normalize(),B=.012+.004*$();let V;for(let C=0;C<=G;C++){let _=function(ee,le){const oe=q.clone().lerp(S,W).addScaledVector(I,ee?D:0);return oe.addScaledVector(K,B*(le?-.5:.5)),oe.u=Q*W,oe.v=ee?Math.abs(D):0,oe.edge=ee?0:Math.abs(D),oe};const W=C===0?0:C===G?1:(C+.76*($()-.5))/G,O=.084+.61*(1-Math.abs(Y-W)/(W>Y?1-Y:Y))+.19*$()+(C%4===1?.18:-.038),D=U*O,Z=_(!1,!1),se=_(!0,!1),H=_(!0,!0),re=_(!1,!0);if(V){const[ee,le,oe,pe]=V;j(ee,Z,se,le,1),j(pe,oe,H,re,1),j(le,se,H,oe,2)}else j(Z,se,H,re,2);C===G&&j(Z,se,H,re,2),V=[Z,se,H,re]}}function P(q,S,I,U,$=.014){const G=e?5:10;let Y=q;for(let Q=1;Q<=G;Q++){const K=Q/G,B=Math.sin(K*Math.PI),V=q.clone().lerp(S,K);V.y-=I*B,V.z+=U*B,F(Y,V,$,5),Y=V}}function j(q,S,I,U,$){A(q,S,I,$),A(I,U,q,$)}return{bar:F,shard:L,quad:j,cable:P,face:A}}function f(d,y,w){o(d,.167);const{bar:b,shard:k,cable:T}=d;let M=n(0,0,0),A=n(0,-.39,0);for(let F=1;F<=5;F++){const L=F/5,P=L*y,j=Math.max(0,L-.42),q=n(P,-.19*L-.92*j,w*(.26*L+1.12*j)),S=n(P-.16*j,q.y-.45+.22*j,q.z-w*.68*j);if(b(M,q,.067),b(A,S,.057),b(F%2?A:M,F%2?q:S,.03),F===1&&b(M,A,.045),F===2||F===4){const I=n(.09,-.57,w*.82);b(q,q.clone().addScaledVector(I,F===2?1.36:.63),.029),k(M,q,I,F===2?.88:.47)}F===5&&(b(q,q.clone().add(n(.64,-.56,-w*.1)),.051),b(S,S.clone().add(n(.82,.24,-w*.65)),.028),e||(b(S,S.clone().add(n(.51,-.31,-w*.1)),.019),b(q,q.clone().add(n(.38,-.56,w*.24)),.02))),F===4&&T(n(0,-.39,0),S,.84,.39*w,.025),M=q,A=S}}function o({bar:d},y){for(const w of[-1,1]){const b=.54*y*w;d(n(-.07,0,b),n(.15,0,b),.022),d(n(.124,0,b),n(.124,0,b+.032*w),.028,3)}d(n(.124,0,-.61*y),n(.124,0,.61*y),.023,3),d(n(0,0,-.61*y),n(0,0,.61*y),.044)}function i(d,y,w,b,k){const{bar:T,quad:M,shard:A,cable:F}=d;o(d,.088);const L=e?4:7,P=[[-.039,-.041],[-.04,.041],[-.031,.041],[-.029,.005],[.029,.005],[.031,.032],[.039,.032],[.039,-.032],[.031,-.032],[.029,-.005],[-.029,-.005],[-.031,-.041]],j=n(.13,0,0),q=n(.55*y,-.027,w*.037);let S;for(let Y=0;Y<=L;Y++){const Q=Y/L,K=Math.max(0,(Q-.55)/.45),B=Q*y,V=-y*(Q*.037+K*K*.12),C=w*(Q*.061+.22*K*K),W=k*(.15*Q+.85*K*K),E=Math.cos(W),O=Math.sin(W),D=P.map(([_,Z],se)=>{const H=Y===L?se<2?.039:Math.sin(se*1.73+y)*.042:0;return n(B+H,V+E*_-O*Z,C+O*_+E*Z)});if(S)for(let _=0;_<D.length;_++){const Z=(_+1)%D.length;e&&[1,3,5,7,9,11].includes(_)||M(S[_],S[Z],D[Z],D[_],_===2||_===8?3:0)}S=D}const I=S[0],U=I.clone().add(n(.138,-.089,.075*w));if(T(I,U,.019,3),b<=0)return;const $=n(.063,-.47,w*.871),G=j.clone().lerp(q,.98);if(T(j,G,.021,5),A(j,G,$,b),y>1.3){const Y=I.clone().lerp(q,.1),Q=n(.074,-.77,w*.642);T(q,Y,.022,5),A(q,Y,Q,b*.71),T(q,q.clone().addScaledVector($,b*.42),.023,3),F(q,U,.18,-.12*w,.01)}}function h({bar:d,quad:y,cable:w},b){let k;for(let M=0;M<=8;M++){const A=M/8,F=Math.max(0,A-.61),L=n(b*A,-.28*A-1.76*F,.63*A+.72*F),P=Math.sin(3.91*A)*.16,j=[n(0,.23,.04),n(0,.02,0),n(0,-.036,.18),n(0,.04,.35),n(0,.225,.36)];for(const[q,S]of j.entries())M===8&&(S.x+=[.068,.42,-.21,.196,-.134][q]),S.y+=S.z*(P-1.26*F),S.z+=P*A+S.y*F,S.add(L);if(k){for(let q=0;q<4;q++)y(k[q],k[q+1],j[q+1],j[q],3);d(k[4],j[4],.026),M%3===1&&d(j[0],j[4],.019)}(M===2||M===5)&&d(j[3],j[3].clone().add(n(.22,-.52,.07)),.031,3),k=j}w(n(0,0,0),k[2],.99,.43,.026);const T=k[2].clone().add(n(-.26,-.92,.31));w(k[2],T,.41,-.29,.017),e||d(T,T.clone().add(n(.06,-.06,.1)),.032,3)}function r({bar:d,quad:y,cable:w,shard:b},k){let T;for(let F=0;F<=6;F++){const L=F/6,P=n(k*L,-.31*L-.21*Math.sin(4.6*L),.53*L),j=P.clone().add(n(.07*L,-.265-.136*Math.sin(3.1*F),.047-.26*L)),q=j.clone().add(n(0,.017,-.16)),S=P.clone().add(n(0,0,-.16));if(T){const[I,U,$,G]=T;y(I,P,j,U,6),y(U,j,q,$,6),y($,q,S,G,6),d(I,P,.031,3),F===6&&y(P,S,q,j,6),(F===3||F===5)&&(d(U,U.clone().add(n(-.09,-.27,.05)),.017,3),b(I,P,n(.1,-.79,.4),.54))}T=[P,j,q,S]}const M=T[0].clone().add(n(.53,-.48,.26)),A=n(k*.42,-.26,.47);d(n(0,0,0),A,.046,4),d(A,M,.046,4),d(A,n(k*.42,-.52,.22),.027,3),w(A,T[1],.53,-.21)}function c({bar:d,quad:y,cable:w},b,k,T){const M=n(0,-b,.19),A=n(1.23,-b+k,.41),F=n(.025,.039,.36),L=A.clone().add(F),P=M.clone().add(F);y(M,A,L,P,3);for(const[j,q]of[[M,A],[A,L],[L,P],[P,M]])d(j,q,.028,3);for(const j of[.24,.76]){const q=M.clone().addScaledVector(F,j),S=A.clone().addScaledVector(F,j);q.y-=.057,S.y-=.057,d(q,S,.025,T&&j<.5?8:6),d(q,q.clone().add(n(0,.065,0)),.025,3),d(S,S.clone().add(n(0,.065,0)),.025,3)}if(!e)for(let j=1;j<9;j++){const q=M.clone().lerp(A,j/9);d(q,q.clone().add(F).add(n(.013,j>6?-.28:-.09,0)),.011,3)}w(n(0,0,0),M,.12,-.11,.018),w(n(1.02,0,-.03),L,.23,.38,.015),w(n(0,0,0),P,.11,.22)}function u({bar:d,quad:y},w,b){d(n(0,0,0),n(w,0,0),.038,3);const k=e?14:24,T=e?6:10;function M(A,F){const L=A/k,P=F/T,j=.5*Math.sin(32*L+.46*P)+.29*Math.cos(51*L-2.6*P),q=Math.abs(L-.42)<.042,S=b*(.78+.16*Math.sin(6*L)+.041*Math.cos(23*L)),I=q?.46:.078*Math.sin(3.75*A);return n(w*L+.31*P*P,-P*S+P*P*P*I,.13+P*(.31+j*.24))}for(let A=0;A<T;A++)for(let F=0;F<k;F++)F===Math.round(k*.42)&&A>T*.47||F===k-2&&A>T*.79||y(M(F,A),M(F+1,A),M(F+1,A+1),M(F,A+1),7);for(let A=0;A<=k;A+=2)d(n(A/k*w,0,0),M(A,0),.018,3)}const l=yt(28456);function m(d,y,w,b,k){for(let T=0;T<(e?22:48);T++){const M=l(),A=M*k,F=[d+A*Math.cos(w),4.65+.17*l(),y+A*Math.sin(w)],L=.32+l()*1.54,{face:P}=s(F,b+M*.17+.18*l(),w+l()-.5,L,2),j=.027+.17*l()**2,q=j*(.36+.63*l()),S=j*(.14+.31*l()),I=n(-j*.73,0,-q*.34),U=n(j*.55,0,-q*.58),$=n(j*.15,0,q*.71),G=n(0,S,0);P(I,U,$,6),P(I,G,U,6),P(U,G,$,l()<.18?3:6),P($,G,I,6)}}const x=Math.PI,z=.5*Math.PI;i(p(17,14,0,.01,.025,1.09),1.21,1,.52,.88),i(p(20,14,0,.03,x,1.21),.74,-1,.41,-1.09),i(p(21,11,1,.56,z,.79),.97,-1,0,.68),i(p(22,12,1,.57,z,.96),2.09,-1,.91,-.72),i(p(24,12,1,.65,-z,.73),.91,1,.54,.43),i(p(26,13,1,.58,x,.66),1.57,-1,.63,-.89),i(p(25,14,1,.63,-z,1.16),.68,1,0,.71),i(p(16,23,2,.61,-.02,.71),1.47,1,.72,.75),i(p(22,22,2,.59,x,.84),2.38,-1,.94,-1.32),i(p(19,24,2,.65,-z,1.08),1.62,1,.73,.57),i(p(18,21,2,.64,z,.89),1.17,1,.63,-.91),i(p(21,24,2,.61,-z,.93),.92,-1,0,1.29),f(p(9,16,1,1.35,-.12,1.13,.395),4.63,1),f(p(30,24,2,1.08,-2.89,1.14,.395),4.21,-1);const v=(d,y,w,b,k,T=0)=>s([-4+d*(14.5+T),y,w],b,d*Math.PI*.5,k,1);h(v(1,11.19,-20.75,5.68,.45,-.16),4.1),h(v(-1,11.19,-6.75,11.79,.31,-.16),5.4),h(v(1,11.19,-3.5,12.08,.63,-.16),3.24),r(v(1,9.81,-17.24,6.12,.36),3.71),r(v(-1,9.81,-10.53,12.1,.46),3.04),r(v(1,4.79,-6.48,12.58,.37),2.93),r(v(-1,4.79,-23.49,7.61,.29),4.06),r(s([-8.46,9.81,-40],6.42,0,.26,1),5.37),r(s([1.31,4.79,9],13.45,Math.PI,.31,1),3.57),m(10.45,-6.48,Math.PI*.5,12.58,2.93),m(-18.45,-23.49,-Math.PI*.5,7.61,4.06),m(1.31,8.95,Math.PI,13.45,3.57),u(v(1,9.69,-6.09,11.53,.057),3.43,2.12),u(v(-1,9.69,-15.12,6.63,.071),4.12,2.09),u(s([-.15,9.69,-40],7.54,0,.096,1),3.5,2.08);for(const[d,y,w,b,k,T,M]of[[1,5,8,12.42,1.12,-.42,!0],[1,10,5,6.54,1.4,.71,!1],[-1,10,6,11.55,1.23,.53,!0],[-1,5,2,13.15,1.01,-.37,!1],[1,5,2,6.81,1.45,.62,!1],[1,10,9,13.35,1.36,.48,!0]]){const A=-15.5+d*((w-5.5)*3.55-.52);c(v(d,y-.621,A,b,0,3.04),k,T,M)}const g=t.length/15>=65535?Uint32Array:Uint16Array;return{wreckage:new Float32Array(t),wreckageIndex:new g(a)}}function xn(e){return()=>((e=Math.imul(e,1664525)+1013904223>>>0)>>>8)/16777216}function Ui(e){return{...Oi(e),...La(e?5400:18400,!0),...La(e?7300:24200,!1),..._i(e)}}function Oi(e){const t=xn(72192),a=xn(3719),n=[],p=[],s=[],f=[0],o=[],i=(l,m,x)=>new J(l,m,x).normalize(),h=(l,m,x)=>l.clone().lerp(m,x).normalize(),r=(l,m)=>new J().crossVectors(l,m).normalize();function c(l,m,x,z,v,g=0){const d=[l];function y(b,k,T){if(!T){d.push(k);return}const M=r(b,k),A=b.distanceTo(k),F=h(b,k,.39+.22*t()).addScaledVector(M,(t()-.5)*A*.66).normalize();if(g<2&&T>2&&T<6&&t()<(g?.065:.185)){const L=F.clone().addScaledVector(k.clone().sub(b),.37+.46*t());L.addScaledVector(M,(t()<.5?1:-1)*(.25+.51*t())*A),c(F,L.normalize(),T-1,.55*z,.41*v,g+1)}y(b,F,T-1),y(F,k,T-1)}y(l,m,x);const w=!e&&!g&&l.distanceToSquared(m)>.38;if(w)for(let b=d.length-1;b>0;b--){const k=d[b-1],T=d[b],M=(a()-.5)*k.distanceTo(T)*.51;d.splice(b,0,h(k,T,.5).addScaledVector(r(k,T),M).normalize())}for(let b=0;b<d.length;b++){const k=d[b],T=n.length/3,M=r(d[Math.max(0,b-1)],d[Math.min(d.length-1,b+1)]),A=b/(d.length-1),F=(1-(g?.96:.18)*A)*(.69+.47*(w&&b%2?a():t())),L=v*F*$e.smoothstep(k.y,.1,.22);for(const P of[-.0105,.0105])n.push(k.x+M.x*P,k.y+M.y*P,k.z+M.z*P),p.push(P,z*F,L);b&&s.push(T-2,T-1,T,T,T-1,T+1)}}for(let l=0;l<uo;l++){const m=ca(l+1),x=m.y>.51&&m.z<.55,z=m.z>.55,v=x?m:i(.03+.54*t(),1,-.31-.64*t()),g=x||z?i(-.08+.425*t(),.306+.103*t(),-1):m,d=z?m:i(t()-.5,.39+.39*t(),1);o.push([m,x?g:v,z?g:d]);const y=t()<.5?1:-1;for(const w of[v,g,d]){const b=w===m,k=b?.00106:71e-5,T=b?1:w===d?.29:.51;if(w===v){const M=i(-.78-.54*t(),.66,-.83+.39*t()),A=i(.91,.49+.37*t(),.29-.69*t());c(M,w,7,k,T),c(w,A,7,k*.82,T*.92),c(w,i(-.4+.72*t(),1,.59),6,k*.71,T*.77,1),c(w,i(y*.42,.52,-1),6,k*.62,T*.6,1)}else{const M=w===d?1:-1,A=w.x/Math.abs(w.z);c(i(A-.47*y,.74+.43*t(),M),w,7,k,T),c(w,i(A+.14*y,.084,M),6,k*.83,T*.94),c(w,i(A+.38*y,.32+.27*t(),M),6,k*.62,T*.62,1),c(w,i(A-.39*y,.19+.23*t(),M),5,k*.55,T*.53,1)}}f.push(s.length)}const u=n.length/3>=65535?Uint32Array:Uint16Array;return{arcs:new Float32Array(n),arcGlow:new Float32Array(p),arcIndex:new u(s),arcCuts:new Uint32Array(f),sources:new Float64Array(o.flatMap(l=>l.flatMap(m=>m.toArray())))}}function La(e,t){const a=xn(t?11671:227823),n=new Float32Array(e*4),p=new Float32Array(e*4),s=[];if(t)for(let f=0;f<e;f++)n.set([a()*39-26,24+a()*3.8,-46+a()*59,a()],f*4),p.set([.68,a(),0,0],f*4);else{const f=Ut.slice().sort((i,h)=>i.delay-h.delay);let o=0;for(let i=0;i<f.length;i++){const{cell:h,row:r,delay:c,fx:u}=f[i],[l,m]=ct(h),[x,z]=ct(h+1),v=Fe(r),g=Fe(r+1),d=Math.round((i+1)*e/f.length);for(;o<d;o++){const y=a(),w=1.72+.81*(1-y)**2,b=.206+.588*a();n.set([l+(x-l)*b,m+(z-m)*b,v+(g-v)*(.206+.588*a()),y],o*4),p.set([1/(w+.29),a(),.2688+c,u===90?.04:.25],o*4)}s.push(.2688+c,o)}}return t?{skySeeds:n,skyFlights:p}:{seeds:n,flights:p,rainCuts:new Float64Array(s)}}const Wi=[[0,.25,.075,.145,.22],[1,.208,.327,.15,.161],[1,.2,-.073,.083,.117],[2,.233,.089,.114,.187],[4,-.098,-.166,.088,.126],[5,.535,.459,.146,.198],[6,.255,.256,.143,.206],[7,.19,.085,.114,.18]];function Pa(e,t,a,n){const p=t+a*Math.floor((e-t)/a),s=.019+1.21*n;return $e.clamp(e,p+s,p+a-s)}function $i(e){const t=new He,a=[],n=[],p=[],s=[],f=e?24:54,o=e?[0,.64,.88,.96,1]:[0,.29,.59,.78,.9,.96,.99,1],i=yt(72547);for(let h=0;h<o.length;h++)for(let r=0;r<f;r++){const c=r*2*Math.PI/f,u=o[h];if(p.push(u*Math.cos(c),u*Math.sin(c)),h){const l=(h-1)*f+r,m=(h-1)*f+(r+1)%f;h>1&&s.push(l,l+f,m),s.push(l+f,m+f,m)}}for(const[h,r,c,u,l]of Wi){const[m,x,z]=St[h],v=1.72+.27*(m-7.5)+(-.428-x)/.355,g=Pa(m+r,14.75,.6,u),d=Pa(z+c,-10.5,1.2,l),y=(w,b,k,T)=>{a.push(w,b,v,6.283*i()),n.push(k,T)};y(g,d,u,l);for(let w=0;w<6;w++){const b=(w+.16*i())*Math.PI/3,k=.009+.023*i()**2,T=g+Math.cos(b)*(u+.033+1.65*k),M=d+Math.sin(b)*(l+.046+1.44*k),A=(T-14.75)/.6,F=(M+10.5)/1.2;Math.abs(A-Math.round(A))*.6<1.21*k+.019||Math.abs(F-Math.round(F))*1.2<1.68*k+.019||y(T,M,k,k*(1+.38*i()))}}return t.setAttribute("position",new Le(p,2)),t.setAttribute("anchor",new Xe(Float32Array.from(a),4)),t.setAttribute("extent",new Xe(Float32Array.from(n),2)),t.setIndex(s),t.boundingSphere=new pt(new J(14,-.44,-9.1),7.6),t.instanceCount=n.length/2,t}const Yi=`
precision highp float;
uniform mat4 viewMatrix,projectionMatrix;
uniform float time,breachAge;
in vec2 position,extent;
in vec4 anchor;
out vec3 p,n;
out float rim;
void main(){
  vec2 a=position;
  float r=length(a);
  vec2 dir=a/max(.001,r);
  float clock=anchor.w+.84*time;
  float wake=breachAge-anchor.z;
  float gulp=smoothstep(.0,.21,wake)*(1.-smoothstep(.32,3.8,wake));
  float skew=sin(clock+3.7*dir.y+5.*dir.x)+.37*cos(6.8*dir.y-4.3*dir.x-.81*clock);
  // A moving contact line, a nearly flat centre and a rolled meniscus.
  // The capillary rim is a few millimetres wide regardless of cap size.
  float edge=min(.88,.0095/extent.x);
  float lip=clamp((r-1.+edge)/edge,.0,1.);
  float width=1.+.074*gulp+smoothstep(.006,.115,extent.x)*(.071*skew+.028*sin(8.*dir.x-clock));
  vec2 radii=width*extent;
  vec2 d=a*radii;
  float h=min(.0118,.46*extent.x);
  float wave=sin(47.*d.x+clock*3.)+.63*sin(34.*d.y-clock*4.);
  float thick=h*(.87+.34*(1.-r*r)+(.041+.095*gulp)*wave);
  float roll=sqrt(max(.0001,1.-lip*lip));
  // Tuck the edge into the sagging fibre, eliminating a floating rim.
  p=vec3(anchor.x+d.x,-.4195-.0032*roll-thick*roll,anchor.y+d.y);
  vec2 slope=dir/radii*(.68*h*r*roll+(thick+.0032)*lip/max(.02,edge*roll));
  slope-=(.041+.095*gulp)*h*roll*vec2(47.,21.42)*cos(vec2(47.*d.x+clock*3.,34.*d.y-clock*4.));
  n=normalize(vec3(slope.x,-1.,slope.y));
  rim=lip;
  gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
}`,Xi=`
precision highp float;
precision highp int;
precision highp sampler3D;
uniform mat4 viewMatrix,projectionMatrix;
uniform sampler2D throughMap,throughDepth;
uniform vec3 cameraPosition;
uniform float flash,storm;
uniform vec4 lineA;
in vec3 p,n;
in float rim;
out vec4 result;
${Ue}
${Jn}
void main(){
  vec3 V=normalize(cameraPosition-p);
  vec3 N=normalize(n);
  float cosine=dot(V,N);
  if(cosine<=0.)discard;
  vec3 R=reflect(-V,N);
  float f=poolFresnel(cosine,1.333);
  vec3 c=delugeReflection(p,R,.09,storm,flash);
  // Reflect the red number box and the shutter through the curved edge.
  vec3 d=vec3(14.9,-1.29,-12.04)-p;
  vec3 miss=abs(d-max(.0,dot(R,d))*R);
  c+=vec3(3.92,.093,.024)*(1.-smoothstep(.09,.155,max(miss.x*.63,max(miss.y,miss.z))))*(.78+.22*lineA.w);
  // The cooler doors each carry a thin strip of light. Their images
  // break into tiny arcs along the air rim at grazing angles.
  if(R.z>.04){
    vec2 hit=p.xy+R.xy*((-4.95-p.z)/R.z);
    float x=hit.x-14.;
    float door=x-3.745*round(x/3.745);
    float edge=abs(door-.76*round(door/.76));
    float lit=smoothstep(-3.38,-3.25,hit.y)*(1.-smoothstep(-1.36,-1.27,hit.y));
    lit*=1.-smoothstep(1.39,1.54,abs(door));
    c+=vec3(.57,1.61,1.85)*lit*(1.-smoothstep(.015,.091,edge))*(.68+.32*lineA.w);
  }
  float t=max(.0,(p.x-7.5)/max(.0001,-R.x));
  vec2 gate=p.yz+t*R.yz;
  vec2 slot=abs(gate+vec2(2.36,10.5))-vec2(1.22,2.25);
  c+=vec3(.01,.18,.25)*(1.-smoothstep(-.06,.055,max(slot.x,slot.y)))*(.94-.82*storm+1.52*flash);
  if(f<1.){
    vec3 ray=refract(-V,N,1.333);
    vec3 hit=p+ray*min(.045,(-.423-p.y)/max(.001,ray.y));
    vec4 q=projectionMatrix*viewMatrix*vec4(hit,1.);
    vec2 uv=.5+.5*q.xy/q.w;
    if(textureLod(throughDepth,uv,0.).r<gl_FragCoord.z)
      uv=gl_FragCoord.xy/vec2(textureSize(throughMap,0));
    c=mix(textureLod(throughMap,uv,0.).rgb*.97,c,f);
  }
  result=vec4(c+.014*rim,1.);
}`;function Ki(e,t){const a=ge(Yi,Xi,e,{side:xe,depthWrite:!1}),n=new ze($i(t),a);return n.name=a.name="Les Halles · air captif",n}const Dt=6,Hi=.21;function Zi(){const e=new Float32Array(4*Dt),t=new Float32Array(4*Dt),a=new Float32Array(4),n=new Float32Array(4);let p=-1/0,s=0,f=0,o=!1,i=0,h=0,r=0;const c={swimTrail:{value:e},swimJets:{value:t},diveSite:{value:a},diveVelocity:{value:n}};function u({pose:l,swimming:m,below:x,time:z,poolLevel:v}){const g=z-p;p=z;const d=m&&x>.5,y=l?.position;if(!y||g<0||g>.42||(y.x-i)**2+(y.y-h)**2+(y.z-r)**2>2.25){t.fill(0),n.fill(0),s=z,f=0,o=d,y&&(i=y.x,h=y.y,r=y.z);return}if(g){a[3]+=g;for(let w=3;w<e.length;w+=4)e[w]+=g;if(d){const{vx:w,vy:b,vz:k,stroke:T}=l;if(!o&&y.x<7.5){const F=Math.min(1,Math.max(0,(h-v)/Math.max(1e-4,h-y.y)));a[0]=i+(y.x-i)*F,a[1]=v,a[2]=r+(y.z-r)*F,a[3]=g*(1-F),n[0]=w,n[1]=b,n[2]=k,n[3]=Math.min(1,Math.max(.12,-b*.17))}const M=Math.hypot(w,b,k),A=Math.min(1,M*.62)*(.68+.32*Math.cos(T-1.62));for(;s<=z;){if(A>.045){const F=4*f,L=Math.min(1,(z-s)/g);e[F]=y.x+(i-y.x)*L,e[F+1]=y.y+(h-y.y)*L-.23,e[F+2]=y.z+(r-y.z)*L,e[F+3]=z-s,t[F]=w/M,t[F+1]=b/M,t[F+2]=k/M,t[F+3]=A}s+=Hi,f=(f+1)%Dt}}else s=z;o=d,i=y.x,h=y.y,r=y.z}}return{step:u,uniforms:c}}const go=`
uniform vec4 swimTrail[${Dt}],swimJets[${Dt}];
// Fold a pair of counter-rotating eddies about the path. Displacement
// vanishes at birth and dies before its slot can be re-used. Keep each
// disturbance on its side of the tank wall, except inside the opening.
vec3 diverPush(vec3 p){
  vec3 flow=vec3(.0);
  for(int i=0;i<${Dt};i++){
    vec4 seed=swimTrail[i],jet=swimJets[i];
    float age=seed.w;
    if(jet.w<=.0||age>=1.24)continue;
    vec3 r=p-seed.xyz;
    float d=dot(r,r);
    if(d>2.56)continue;
    if((p.x-7.5)*(seed.x-7.5)<.0&&abs(p.z+10.5)>2.3)continue;
    float spread=.55+.64*age;
    float axial=dot(r,jet.xyz);
    vec3 radial=r-jet.xyz*axial;
    float core=max(.0,1.-d/(spread*spread));
    float pulse=jet.w*core*core*smoothstep(.0,.14,age)*(1.-smoothstep(.24,1.24,age));
    flow+=pulse*(radial*(.84-1.06*age)+jet.xyz*(.085-.26*dot(radial,radial)-.12*age));
  }
  return flow;
}`,Ji=`
precision highp float;
precision highp int;
uniform mat4 projectionMatrix,viewMatrix;
uniform vec3 cameraPosition,aim;
uniform vec2 pointViewport;
uniform vec4 lineA;
uniform sampler2D fluxMap;
uniform float below,time,storm,flash,poolLevel,beam,breachAge,impact;
in vec3 position;
out vec2 q;
flat out vec4 glow,drop;
flat out vec3 shine;

${ra}

vec3 hash(vec3 x){
  x=fract(x*vec3(.1031,.1137,.0911));
  x+=dot(x,x.yzx+17.07);
  return fract((x.xxy+x.yzz)*x.zyx);
}

// A particle has one main specular image. Select the closest overhead
// reflector, or the stronger pool light through the broken shutter.
vec3 particleLight(vec3 p,vec3 toEye,out vec3 lamp){
  float weather=.86-.68*storm+1.76*flash;
  lamp=normalize(marketAxis);
  vec3 hue=vec3(.49,.87,.93)*weather;
  if(p.x>7.5){
    vec2 pitch=vec2(4.7,3.9);
    vec2 cell=clamp(round((p.xz-vec2(14.5,-10.5))/pitch),vec2(-1.),vec2(1.));
    vec3 d=vec3(14.5+pitch.x*cell.x,-.557,-10.5+pitch.y*cell.y)-p;
    d.z-=clamp(d.z,-.589,.589);
    float mains=cell.y<0.?lineA.z:lineA.w;
    float reserve=cell.y==0.?(cell.x==0.?.81:cell.x<0.?.35:.0):
      cell.x>0.?(cell.y>0.?.93:.23):.0;
    float power=mix(reserve,1.,mains)*(cell.x>0.&&cell.y>0.?.49:1.);
    float rail=power/(.65+.61*dot(d,d));
    float window=marketWindow(p)*weather;
    if(window>.014){
      // Follow the same caustic folds that the volume march and the
      // floor receive, leaving dark intervals between the moving rays.
      float flux=textureLod(fluxMap,thresholdFluxUV(p),.0).r;
      window*=.42+.88*smoothstep(.25,2.4,flux)+.21*min(4.,flux);
    }
    vec3 tube=cell.x==0.?vec3(1.42,.97,.48):cell.x<0.?vec3(.52,.86,1.27):vec3(.64,1.04,.86);
    hue=vec3(.073,.146,.162)+rail*tube+vec3(.32,1.02,1.13)*window;
    if(rail>window)lamp=d*inversesqrt(max(.00001,dot(d,d)));
  }
  float cone=beam*smoothstep(.927,.993,dot(-toEye,aim));
  hue+=vec3(1.16,1.08,.83)*cone;
  if(cone>.42)lamp=toEye;
  return hue;
}

${go}
${ni}

void main(){
  gl_Position=vec4(3.,3.,1.,1.);
  if(below<=0.)return;
  vec3 s=hash(vec3(gl_InstanceID%127,gl_InstanceID/127,7));
  vec3 j=hash(s*134.);
  float phase=6.283*j.y;
  if(gl_InstanceID<${vo}){
    emitAir(s,j,phase);
    return;
  }
  // Keep the original world-lattice seeds stable on both quality paths.
  int extra=gl_InstanceID-SILT_END;
  if(extra>=0&&extra<ENTRY_COUNT){
    // The last third break away as smaller satellites, each sharing a
    // release event with a larger cap. No change to the silt lattice.
    int child=extra-2*(ENTRY_COUNT/3);
    vec3 scatter=vec3(.0);
    if(child>=0){
      scatter=2.*s-1.;
      int parent=gl_InstanceID-extra+2*child;
      s=hash(vec3(parent%127,parent/127,7));
      j=hash(s*134.);
      phase=6.283*j.y;
    }
    entryAir(s,j,phase,scatter);
    return;
  }
  vec3 p;
  float weight=1.;
  bool gate=gl_InstanceID%10==0;
  bool stirred=extra>=ENTRY_COUNT;
  if(stirred){
    int slot=(extra-ENTRY_COUNT)%${Dt};
    vec4 origin=swimTrail[slot],jet=swimJets[slot];
    float t=origin.w-.08*j.z;
    float lift=jet.w*(1.-smoothstep(-3.33,-2.25,origin.y));
    if(lift<.025||t<.0||t>1.15||origin.x<7.65)return;
    float h=t*(1.15-t);
    float spin=phase+t*(1.66+3.4*s.y);
    vec2 radial=vec2(sin(spin),cos(spin));
    p.xz=origin.xz+(.034+.269*s.z+.41*t)*radial-.31*t*jet.xz;
    p.y=-3.585+(.19+1.43*j.x)*h*lift;
    weight=lift*smoothstep(.0,.18,t)*(1.-smoothstep(.43,1.15,t));
    gate=false;
  }else if(gate){
    // A low ribbon of trapped sediment gets pulled off the sill as the
    // surge reaches the tank. The moving eddies carry it into the light.
    float clock=time+.79*max(0.,breachAge-1.72);
    float h=fract(s.x+clock*(.033+.022*j.x));
    weight=smoothstep(.0,.19,h)*(1.-smoothstep(.76,1.,h));
    float spin=1.6*clock+7.4*s.z+8.3*h;
    float whirl=.081+.107*impact+.116*h;
    p=vec3(5.84+6.83*h,-3.345+1.89*s.y*s.y,-10.5+3.71*(s.z-.5));
    p+=whirl*vec3(.44*cos(spin*.42),sin(spin),cos(spin));
    p.y+=.22*h+.26*impact*h;
    weight*=.78+.67*impact;
  }else{
    // Pick the nearest periodic image of each mote. The faded border
    // stays wider than the orbit so wrapping is invisible while swimming.
    p=(s-.5)*vec3(13.,3.37,13.);
    p.y-=1.85;
    p.xz+=13.*round((cameraPosition.xz-p.xz)/13.);
    p.xz+=vec2(.31,.25)*sin(time*vec2(.39,.52)+p.yz*1.27+phase);
    p.y+=.084*cos(time*.675+phase+p.x);
  }
  vec3 nearEye=p-cameraPosition;
  if(!stirred&&dot(nearEye,nearEye)<10.24)p+=diverPush(p);
  bool shop=p.x>7.5&&p.x<22.&&abs(p.z+10.5)<6.5&&p.y<-.46;
  bool tank=abs(p.x)<7.5&&abs(p.z+12.5)<12.5&&p.y<poolLevel-.09;
  if((!shop&&!tank)||p.y< -3.6)return;
  vec3 centre=(viewMatrix*vec4(p,1.)).xyz;
  if(centre.z>-.15)return;
  float d=length(centre);
  weight*=below*smoothstep(.22,.81,d)*(1.-smoothstep(gate?6.6:2.9,gate?12.5:6.,d));
  if(weight<.004)return;

  vec3 lamp;
  vec3 light=particleLight(p,(cameraPosition-p)/d,lamp);
  float shaft=.5+.5*sin(1.86*p.x-2.24*p.z+.75*time+sin(2.5*p.y+time));
  float glint=pow(max(0.,sin(1.52*time+phase+p.y)),18.)*shaft;
  float flake=smoothstep(.936,.997,j.z);
  float caught=shop||gate?1.:0.;
  float radius=(.00068+.00148*j.x*j.x+.0028*flake)*(1.+.41*caught+.42*glint);
  float alpha=.106+.19*j.z+.26*glint+caught*(.047+.14*glint);
  vec3 hue=light*(.54+.88*shaft+(1.6+1.82*caught)*glint)*mix(vec3(1.),vec3(1.21,.88,.57),flake);
  if(stirred){
    hue*=vec3(1.21,.88,.49);
    radius*=1.38;
    alpha*=1.45;
  }
  float px=-2.*centre.z/(projectionMatrix[1][1]*pointViewport.y);
  float w=max(px*(1.06+caught*(.27+.35*glint)),radius);
  vec2 offset=position.xy*w;
  if(flake>.0){
    float twist=phase+.93*time+p.z;
    offset.y*=1.-flake*(.66+.19*sin(2.27*time+phase));
    vec2 axis=vec2(cos(twist),sin(twist));
    offset=offset.x*axis+offset.y*vec2(-axis.y,axis.x);
  }
  centre.xy+=offset;
  gl_Position=projectionMatrix*vec4(centre,1.);
  q=position.xy;
  glow=vec4(hue,weight*alpha*min(1.,radius/w));
  drop=vec4(-caught,.0,.0,.0);
  shine=vec3(.0);
}`,Qi=`
precision highp float;
precision highp int;
uniform sampler2D throughMap,throughDepth;
uniform vec2 pointViewport;
in vec2 q;
flat in vec4 glow,drop;
flat in vec3 shine;
out vec4 result;

// The subsequent medium pass attenuates the composite all the way
// to the opaque wall. Recover the missing contribution of a nearer
// bead, using its true clip depth. Never brighten the refracted scene.
vec3 particleGain(){
  float back=texelFetch(throughDepth,ivec2(gl_FragCoord.xy),0).r;
  float gap=max(.0,back-gl_FragCoord.z)/max(.00001,(1.-back)*gl_FragCoord.w);
  return vec3(1.)+vec3(1.45,1.12,.94)*min(1.,.114*gap);
}

${ai}

void main(){
  if(drop.x>0.)result=airLens();
  else{
    vec3 gain=drop.x<0.?particleGain():vec3(1.);
    result=vec4(glow.rgb*gain,glow.a*(1.-smoothstep(.0,1.,dot(q,q))));
  }
}`;function el(e,t,a){const n=new He;n.setAttribute("position",new Le([-1,-1,0,1,-1,0,-1,1,0,1,1,0],3)),n.setIndex([0,1,2,2,1,3]);const p=vo+(a?2600:5300),s=a?189:468;n.instanceCount=p+s+(a?174:408);const f=Ji.replace("SILT_END",p).replaceAll("ENTRY_COUNT",s),o=ge(f,Qi,t,{transparent:!0,depthWrite:!1,blending:ft,blendSrc:kt,blendDst:zt,blendSrcAlpha:wt,blendDstAlpha:tt});o.name="Déluge · poussière en suspension";const i=new ze(n,o),h=Ki(t,a);return i.frustumCulled=!1,{mesh:i,pockets:h,draw(r,c,u=!1){if(!u&&t.below.value<=0)return;const l=e.autoClear;e.autoClear=!1,e.setRenderTarget(c),h.frustumCulled=!u,e.render(h,r),e.render(i,r),e.autoClear=l},dispose(){n.dispose(),o.dispose(),h.geometry.dispose(),h.material.dispose()}}}const tl=`precision highp float;
precision highp int;
#include <parcels>
uniform sampler2D waveMap;
uniform float sprayDt,breachAge;
uniform vec3 eye,wakeSpeed;
layout(location=0) out vec4 locationAge;
layout(location=1) out vec4 velocityFlux;

vec4 hydraulic(vec2 p){
  return textureLod(waveMap,(p+vec2(24.5,46.))/vec2(41.,66.),0.);
}

void main(){
  vec2 cell=gl_FragCoord.xy;
  vec2 st=cell/vec2(textureSize(parcels,0));
  ivec2 key=ivec2(cell);
  vec3 anchor=origin(st.x);
  bool fall=st.x<roofEnd,side=st.x<weirEnd&&!fall,stepJet=st.x>=weirEnd&&st.x<stairEnd,crest=st.x>=stairEnd;
  bool film=key.y<filmRows,cloud=!film&&st.y<.034;
  bool air=st.y>=.83;
  bool wake=st.x>=rimEnd;
  vec3 seed=scramble(vec3(cell,.13));
  // Neighbours peel off as a narrow fan, then separate into fines.
  float groupSize=film&&!crest?3.:film||cloud?1.:fall?17.:crest?6.:9.;
  float leaf=film&&!crest?mod(cell.x,groupSize)-1.5:0.;
  vec2 packet=vec2(floor(cell.x/groupSize),cell.y);
  vec3 phase=scramble(vec3(packet,.45));
  float period=air?2.33:cloud?1.72:crest?.63:fall?1.57:.92;
  period*=.88+.26*phase.x;
  float t=time+period*phase.y+(film?.012:fall?.049:.077)*seed.z;
  float age=mod(t,period);
  // Gate each family by its impact, not by the darkening sky. Test
  // the birth time so a seek cannot conjure old spray over dry tiles.
  float released=breachAge-age;
  float arrival=side?3.9:stepJet?6.42:1.72;
  if(released<arrival){
    locationAge=vec4(0.,0.,0.,age);
    velocityFlux=vec4(0.);
    return;
  }
  vec4 last=texelFetch(parcels,key,0);
  vec4 flow=texelFetch(jets,key,0);
  vec3 p=last.xyz,v=flow.xyz;
  float flux=flow.w;
  float dt=sprayDt;
  if(dt<0.||age<last.w){
    // Reconstruct the first frame of a visit or a direct photo seek
    // analytically. Subsequent frames integrate from the previous state.
    dt=age;
    vec3 pulse=scramble(vec3(packet,floor(t/period)+.91));
    vec3 fine=scramble(vec3(cell,floor(t/period)+.28));
    float energy=smoothstep(arrival,side?5.3:stepJet?7.75:2.82,released);
    float stamp=time-age;
    float th=6.283185*pulse.z+.35*(fine.x-.5);
    float kick=1.;
    float lift=1.;
    vec2 a=vec2(cos(th),sin(th));
    vec2 normal=vec2(0.);
    bool coping=crest&&!wake&&phase.z<.76;
    bool hardEdge=false;
    if(fall){
      // Match the moving momentum footprint in hydro.wgsl at the actual
      // time of emission. Both lips of the jet feed long, splintering
      // fans. Knots travelling along the lip temporarily pinch one fan
      // into a tall plume and send its counterpart skimming outwards.
      float x=3.79*(pulse.x-.5)+.12*leaf;
      float knot=sin(3.7*stamp+2.8*x+.65*sin(5.1*x-8.*stamp));
      float line=.24*knot+.2*sin(4.15*stamp+.92*x);
      float roll=.6*sin(4.31*stamp+.62*x)+.4*sin(6.73*stamp-.88*x);
      float lip=pulse.z>.41?1.:-1.;
      float folded=smoothstep(-.46,.87,roll+.53*knot*lip);
      float hammer=exp(-5.1*pow(abs(released-2.47),2.));
      a=normalize(vec2(.57*x+.78*knot+.31*(fine.x-.5),lip*(.55+.67*phase.z)));
      p.xz=vec2(x,line)+a*(.12+.46*phase.z)+.093*(fine.xy-.5);
      kick=.72+.62*folded+.48*hammer;
      lift=.72+.54*folded;
      energy*=.48+.52*folded;
    }else if(side||stepJet){
      float z=(side?3.53:2.84)*(pulse.x-.5)+.092*leaf;
      if(stepJet)z+=sign(z)*.16;
      float bend=side?-.21*sin(5.34*stamp-3.63*z)-.11*sin(12.7*stamp+z):
                      -.16*sin(6.37*stamp+4.1*z);
      p.xz=vec2(bend,z);
      p.xz+=.11*(fine.xy-.5)+a*(.08+.31*phase.z);
      a.x=-abs(a.x);
      float surge=sin(side?6.67*stamp+z:6.73*stamp-z);
      // Local seams in the sheet alternately throw wide low fans and
      // narrow upright fingers. Keep the channels between them clear.
      float seam=sin(6.1*z+1.46*surge-4.18*stamp);
      float fold=smoothstep(-.56,.84,.77*seam+.64*surge);
      float edge=stepJet?smoothstep(.23,.74,abs(z)):1.;
      kick=.62+.58*fold+.19*phase.z;
      energy*=(.41+.59*fold)*(.71+.29*edge);
      a=normalize(a+vec2(-.38,.51*surge+.16*leaf));
      lift=.82+.34*fold;
    }else if(wake){
      p.xz=eye.xz-anchor.xz+a*(.18+.17*phase.z)+.12*(fine.xy-.5);
    }else{
      p.xz=(pulse.xy-.5)*vec2(14.8,24.8);
      // Distribute breakers over the sill, concentrating narrower fans
      // where the water splits around the six plinths and ladder rails.
      if(coping){
        float inset=.015+.23*seed.y;
        if(phase.z<.43){
          normal=vec2(0.,phase.z<.36?1.:-1.);
          p.z=normal.y*(12.5-inset);
          if(phase.z<.117){
            float lane=floor(pulse.x*6.)*2.5-6.25;
            p.x=lane+sign(p.x-lane)*(.28+.13*seed.y);
            p.z=12.52+.16*seed.x;
            hardEdge=true;
          }
        }else{
          normal=vec2(sign(p.x),0.);
          p.x=normal.x*(7.5-inset);
          if(phase.z>.695){
            p.z=-normal.x*(11.56+sign(p.z)*.293+.26*(pulse.y-.5));
            p.x=normal.x*(7.28+.09*(seed.y-.5));
            hardEdge=true;
          }
        }
        // Outrushing sheets mostly overtop the lip, occasionally
        // rebounding towards the pool with a plume of entrained air.
        a=normalize(a+normal*(hardEdge?.4:1.22));
      }
      p.xz+=.108*(fine.xy-.5);
      float front=1.72+.285*length(p.xz+anchor.xz+vec2(3.,17.));
      energy*=smoothstep(front,front+.72,released);
    }
    vec4 water=hydraulic(p.xz+anchor.xz);
    p.y=poolLevel+water.r;
    vec2 current=water.gb;
    float speed=length(current);
    flux=energy;
    float power=(.57+.63*phase.x+.32*(fine.z-.5))*sqrt(energy);
    if(wake){
      bool deep=abs(eye.x)<7.52&&abs(eye.z+12.5)<12.52;
      float altitude=eye.y-p.y;
      float splash=deep?smoothstep(1.12,5.18,-wakeSpeed.y)*smoothstep(-.75,.1,altitude)*
        (1.-smoothstep(.93,1.62,altitude)):0.;
      float stroke=deep?1.-smoothstep(.27,.67,abs(altitude)):
        .34*smoothstep(.014,.117,p.y)*(1.-smoothstep(1.63,2.06,altitude))*step(.55,altitude);
      float motion=smoothstep(.35,2.83,length(wakeSpeed.xz));
      flux=max(splash,stroke*motion);
      if(abs(eye.x+4.)>20.4||abs(eye.z+15.5)>30.4)flux=0.;
      power=(.63+.61*pulse.y)*(.83*stroke*motion+2.42*splash);
      current+=.48*wakeSpeed.xz;
    }else if(crest){
      vec2 pos=p.xz+anchor.xz;
      if(!coping)normal=current/max(.04,speed);
      vec4 rear=hydraulic(pos-.35*normal);
      vec4 ahead=hydraulic(pos+.14*normal);
      // Evaluate compression and the rising wall of the wave on the
      // deep side. The tile itself can be nearly still at collision.
      float closing=dot(rear.gb-ahead.gb,normal);
      float runUp=max(rear.r,water.r);
      float pressure=smoothstep(.016,.38,closing+2.5*(rear.r-ahead.r));
      float rush=smoothstep(.08,.76,max(speed,length(rear.gb)));
      float white=smoothstep(.036,.45,max(water.a,rear.a));
      float crestHeight=smoothstep(-.048,.109,runUp);
      if(coping){
        // The same two crossing wave trains as the wind forcing. Each
        // train has a moving focus, so the edge never boils uniformly.
        float swell=sin(dot(pos,vec2(.68,1.68))-5.68*stamp+.43*sin(.67*pos.x-.53*stamp));
        float crossSea=sin(dot(pos,vec2(-.96,2.16))-7.4*stamp+.61*sin(.54*pos.y-1.64*stamp));
        float focus=smoothstep(-.55,1.32,swell+.77*crossSea);
        float wet=smoothstep(-.022,.068,poolLevel+runUp);
        float force=clamp(.41*pressure+.25*rush+.32*white+.4*crestHeight+.67*focus,0.,1.);
        flux*=wet*(.08+.92*force);
        power*=.41+.61*force;
        kick=(hardEdge?1.04:.9)+.24*focus;
        current=mix(current,rear.gb,.37);
      }else{
        float breaking=max(pressure,max(white,.8*rush))*crestHeight;
        flux*=breaking;
        power*=.35+.6*breaking;
        a=normalize(a+.47*normal);
      }
    }
    if(air){
      // Air entrained into the hydraulic jump starts with the downward
      // velocity of its carrier, then decouples and turns buoyant.
      p.y-=.066;
      v.xz=(.34*current+a*(.77+2.2*phase.z))*power;
      v.y=-(fall?6.82:side?3.4:1.85)*power;
    }else{
      p.y+=.033;
      vec2 spread=vec2(-a.y,a.x);
      float speedOut=fall?4.86:side?2.83:stepJet?2.42:coping?1.68:1.04;
      v.xz=(speedOut*a+spread*(.48*(fine.y-.5)+.27*leaf))*power+.44*current;
      float speedUp=fall?6.3:side?3.79:stepJet?3.42:coping?2.52:wake?1.75:2.24;
      v.y=speedUp*power*kick;
      if(cloud){
        v.y*=.67*lift;
        v.xz*=1.51;
      }
    }
  }
  if(flux<.002){
    locationAge=vec4(0.,0.,0.,age);
    velocityFlux=vec4(0.);
    return;
  }
  // Closed-form integration of linear drag; at low frame rates, gravity
  // and damping cannot invert a jet. The unsteady drift over the sheet
  // shears individual cloudlets away from the ballistic core.
  float k=air?3.26:cloud?3.88:film?.5:.39+.98*(1.-seed.x);
  vec3 rest=vec3(.44*storm,-9.81/k,.49*storm);
  if(air){
    vec2 flowAtDepth=hydraulic(p.xz+anchor.xz).gb;
    rest=vec3(.25*flowAtDepth.x,.38+.76*seed.y,.25*flowAtDepth.y);
  }else if(cloud){
    // The falling stream entrains a downdraft. Low aerosol peels off
    // it and travels downwind, curling back over the outgoing bore.
    float draft=1.-smoothstep(.24,1.27,abs(side||stepJet?p.x:p.z));
    rest=vec3(.19,.49-.89*draft,1.07)+.68*sin(time*2.1+p.zxy*2.8);
  }
  float drag=exp(-dt*k);
  p+=rest*dt+(v-rest)*((1.-drag)/k);
  v=rest+(v-rest)*drag;
  vec3 world=p+anchor;
  float surface=poolLevel+hydraulic(world.xz).r;
  bool tank=abs(world.x)<7.5&&world.z<0.&&world.z> -25.;
  if(air){
    if(!tank||p.y>=surface||p.y< -3.51)flux=0.;
  }else if(p.y<max(surface,tank?-1.:.0)&&v.y<0.){
    flux=0.;
  }
  // A few cloudlets and fast droplets outlive their emission slot.
  // Remove the residual flux continuously before the next release.
  float left=period-age;
  if(left<.115)flux*=left/min(.115,left+dt);
  locationAge=vec4(p,age);
  velocityFlux=vec4(v,flux);
}
`,ja=`uniform sampler2D parcels,jets;
uniform float time,storm,poolLevel;
uniform vec3 sun;

// Each column belongs to one source, each row to one droplet class.
const float roofEnd=.36,weirEnd=.49,stairEnd=.59,rimEnd=.96;
const int filmRows=3;
vec3 origin(float column){
  if(column<roofEnd)return vec3(-3.,0.,-17.);
  if(column<weirEnd)return vec3(6.54,0.,-16.8);
  if(column<stairEnd)return vec3(-1.,0.,-10.5);
  return vec3(0.,0.,-12.5);
}
vec3 scramble(vec3 q){
  q=fract(q*vec3(.1031,.1030,.0973));
  q+=dot(q,q.yxz+33.33);
  return fract((q.xxy+q.yxx)*q.zyx);
}
`,nl=`precision highp float;
precision highp int;
#include <parcels>
#include <bounce>
in vec3 position;
uniform mat4 projectionMatrix,viewMatrix;
uniform vec3 sunPower,cameraPosition;
uniform sampler2D waveMap;
uniform vec2 pointViewport;
uniform float below,flash,sprayLoad;
uniform bool sprayReflection;
out vec2 span;
flat out vec4 detail,flux;
flat out vec3 highlight;
out vec3 world;

void main(){
  gl_Position=vec4(3.,3.,1.,1.);
  ivec2 size=textureSize(parcels,0);
  ivec2 key=ivec2(gl_InstanceID%size.x,gl_InstanceID/size.x+int(position.z));
  vec4 jet=texelFetch(jets,key,0);
  if(jet.a<=0.)return;
  vec2 cell=vec2(key)+.5;
  vec2 st=cell/vec2(size);
  bool air=st.y>=.83;
  if((air&&(below<=0.||sprayReflection))||(!air&&below>=1.))return;
  vec4 local=texelFetch(parcels,key,0);
  float age=local.w;
  vec3 p=local.xyz+origin(st.x);
  vec3 path=jet.xyz;
  vec3 seed=scramble(vec3(cell,.13));
  vec3 v=cameraPosition-p;
  float distanceToEye=max(.001,length(v));
  v/=distanceToEye;
  float a=jet.w*(air?below:1.-below);
  bool film=key.y<filmRows;
  bool cloud=!film&&st.y<.034;
  bool froth=st.y>=.034&&st.y<.22;
  bool boil=air&&st.y<.85;
  bool plume=st.x<roofEnd&&!air;
  bool cascade=st.x<stairEnd&&!air;
  bool wake=st.x>=rimEnd;
  bool breaker=st.x>=stairEnd&&!wake&&!air;
  if(wake&&cloud)return;
  if(sprayReflection&&!cloud&&!froth)return;
  float kind=film?4.:cloud||boil?2.:froth?1.:air?3.:0.;
  a*=smoothstep(.0,.047,age)*smoothstep(.07,cloud?1.6:.47,distanceToEye);
  // Dense water stays on the moving hydraulic jump. Resolve the local
  // surface for sheets and mist, allowing only flecks above that layer.
  // The feather on either side of the crest prevents a sharp cut when
  // the next wave overtakes a parcel.
  if(cascade){
    float height=p.y-poolLevel;
    if(film||cloud||froth){
      vec2 uv=(p.xz+vec2(24.5,46.))/vec2(41.,66.);
      float wave=textureLod(waveMap,uv,0.).r;
      height-=wave*(1.-smoothstep(.19,1.08,height));
      float crown=(plume?1.36:.86)*(.82+.37*seed.z);
      a*=smoothstep(cloud?-.17:-.073,.038,height)*
         (1.-smoothstep(.39*crown,crown,height));
    }else{
      float range=(plume?2.47:1.48)*(.87+.28*seed.z);
      a*=1.-smoothstep(.44*range,range,height);
    }
    if(a<.001)return;
  }
  float aperture=1.;
  if(film){
    // Bend a small patch backwards down the same ballistic arc as its
    // leading parcel. The trailing veil hangs on to the impact site.
    a*=(breaker?.67:.74)*(1.-smoothstep(.19,breaker?.42:.66,age));
    if(a<.001)return;
    float k=.5-.5*position.y;
    // Limit each connected tongue by its length in metres, not just its
    // age. A fast burst otherwise draws a long rod up the falling sheet.
    float reach=(cascade?.49:.29)*(.72+.61*seed.z);
    float lag=k*min(age,min(.178,reach/max(.1,length(path))));
    float x=position.x;
    vec2 tangent=path.xz/max(.03,length(path.xz));
    vec2 side=vec2(-tangent.y,tangent.x);
    float ripple=sin(6.1*x+seed.z*18.+4.*k);
    // Momentum drawn out into a single ligament on the fast jets.
    // Its root remains broad and folds under the advancing lip.
    float neck=smoothstep(.18,.84,seed.x+.39*age);
    float width=mix(1.,.16+.84*k,neck);
    float curl=sin(4.81*k+8.3*seed.z+.84*age);
    // Trace the ballistic path back with the same linear drag as the
    // advancing sheet. The tail cannot run back beyond the launch point.
    vec3 drift=vec3(.44*storm,-19.62,.49*storm);
    p-=drift*lag+(path-drift)*(2.*(exp(.5*lag)-1.));
    float wide=breaker?.64:1.;
    p.xz+=side*(x*width+.18*curl)*(.105+.19*seed.y+.24*age)*(1.-.29*k)*wide;
    p.xz+=tangent*(.04*ripple-.062*x*x-.084*neck*curl)*wide;
    p.y+=age*(.27*ripple-.63*x*x+.22*curl);
    gl_Position=projectionMatrix*(viewMatrix*vec4(p,1.));
  }else{
    vec3 centre=(viewMatrix*vec4(p,1.)).xyz;
    if(centre.z>-.027)return;
    float px=-2.*centre.z/(pointViewport.y*projectionMatrix[1][1]);
    float radius=.0015+.0064*seed.x*seed.x;
    float exposure=plume?.0045:.0035;
    float stretch=1.;
    if(cloud){
      radius=(.139+.208*seed.y+.218*age)*(.62+.38*jet.w);
      a*=.143*(1.-smoothstep(.41,1.19,age));
      if(breaker){
        radius*=.47;
        a*=1.-smoothstep(.11,.56,age);
      }
      exposure=.051;
      stretch=1.18;
    }else if(froth){
      radius=(.014+.04*seed.y+.045*age)*(.65+.35*jet.w);
      a*=(breaker?.86:.71)*(1.-smoothstep(.22,.91,age));
      exposure=breaker?.021:.028;
      stretch=breaker?1.18:1.31;
    }else if(boil){
      radius=.069+.28*seed.y+.046*age;
      a*=.42;
    }else if(air)radius*=1.04;
    if(wake)radius*=.65;
    if(a<.001)return;
    // Keep flux continuous as streaks narrow below a pixel.
    float w=max(radius,.91*px);
    aperture=min(1.,radius/w);
    a*=aperture*sprayLoad;
    // Project velocity through perspective as well as rotation. A drop
    // moving directly at the player should stay round off-axis too.
    vec3 motion=mat3(viewMatrix)*path;
    vec2 travel=motion.xy-centre.xy*(motion.z/centre.z);
    float speed=length(travel);
    vec2 along=speed>.002?travel/speed:vec2(0.,1.);
    vec2 crosswise=vec2(along.y,-along.x);
    float h=w*stretch+min(.5*exposure*speed,w*(froth?1.7:.87));
    if(max(w,h)>.12*distanceToEye){
      a*=1.-smoothstep(.12,.4,max(w,h)/distanceToEye);
      if(a<=.001)return;
    }
    centre.xy+=position.x*w*crosswise+position.y*h*along;
    gl_Position=projectionMatrix*vec4(centre,1.);
  }
  // Backlit aerosols carry more of the flash than the core, which is
  // shadowed by the jet and lit from under the surface by the basin.
  float cap=smoothstep(-.04,2.17,p.y);
  float toward=max(0.,-dot(v,sun));
  float silver=.43+.43*cap+.48*pow(toward,6.);
  vec3 sky=mix(vec3(.87,.92,1.),vec3(.174,.209,.243),storm);
  vec3 lightning=vec3(.39,.48,.67)*flash;
  vec3 hue=(sky+lightning+min(vec3(3.),.088*sunPower))*silver;
  if(film||cloud||froth||boil){
    vec3 bounced=delugeGI(p,vec3(0.,-1.,0.),storm,flash);
    hue+=min(.33*bounced,vec3(.42));
  }
  hue+=vec3(.015,.054,.055)*(1.-cap);
  if(air)hue*=vec3(.39,.84,.97);
  if(froth||cloud||boil)hue*=.64+.63*seed.x;
  if(!air){
    // Clear spray loses its colour as the sheet atomizes. The narrow
    // silver flashes at its rim stay brighter than the softer vapour.
    float fine=smoothstep(.05,.89,age+.31*cap);
    hue=mix(hue,vec3(dot(hue,vec3(.21,.72,.07))),.11+.38*fine);
    if(cascade){
      float release=smoothstep(.045,.68,p.y-poolLevel);
      if(cloud)hue*=.78+.43*release;
      else if(!film)a*=.69+.39*release;
    }
  }
  if(breaker){
    // Darken the foot of a collapsing wave. Only the torn outer lip
    // and the flecks it throws catch a full reflection of the glass.
    float light=smoothstep(.01,.29,p.y-poolLevel);
    hue*=.63+.52*light+.26*seed.z;
    hue+=vec3(.036,.067,.069)*light;
  }
  if(st.x>=weirEnd&&st.x<stairEnd&&!air){
    // Spray emerging beneath the lower treads falls into their shadow.
    float lit=smoothstep(.12,.95,p.y-poolLevel);
    hue*=.72+.21*lit;
    a*=.74+.16*lit;
  }
  if(plume){
    // Self-shadow beneath the falling sheet. The edges catch a narrow
    // rim of roof light, the recirculating core stays slate coloured.
    float outside=smoothstep(.29,1.72,length(vec2(max(0.,abs(local.x)-1.46),local.z)));
    hue*=.4+.49*outside+.33*cap;
    if(!cloud&&!froth&&!film)a*=.74;
  }
  vec3 halfVector=normalize(v+sun+vec3(0.,.21,0.));
  highlight=film?halfVector:mat3(viewMatrix)*halfVector;
  flux=vec4(hue,a);
  detail=vec4(kind,seed.y,age,aperture);
  span=position.xy;
  world=p;
}
`,al=`precision highp float;
precision highp int;
in vec2 span;
flat in vec4 detail,flux;
flat in vec3 highlight;
in vec3 world;
uniform vec3 cameraPosition;
uniform sampler2D noiseMap,throughMap;
uniform vec2 pointViewport;
out vec4 result;

void main(){
  vec2 q=span;
  float kind=detail.x,seed=detail.y,age=detail.z;
  float d=dot(q,q);
  vec3 glow=flux.rgb;
  float alpha=flux.a;
  if(kind==4.){
    vec3 n=cross(dFdx(world),dFdy(world));
    n*=inversesqrt(max(1e-18,dot(n,n)));
    vec3 view=normalize(cameraPosition-world);
    vec2 uv=seed*vec2(3.77,1.31)+q*vec2(.26,.13)-vec2(.0,.24)*age;
    vec4 mask=texture(noiseMap,uv);
    vec4 aerated=texture(noiseMap,uv*vec2(3.31,1.93)+.064*mask.gb-.18*age);
    n=normalize(n+.26*(mask.gar-.5)+.21*(aerated.rgb-.5));
    float glaze=pow(1.-clamp(abs(dot(n,view)),0.,1.),3.);
    float glint=pow(min(1.,abs(dot(n,highlight))),63.);
    // Tension leaves wet strands spanning holes in the film. The rim
    // gathers a meniscus, while the centre transmits the background.
    float fold=abs(q.x+.96*(mask.g-.5)+.48*(aerated.r-.5));
    float strand=(1.-smoothstep(.035,.29,fold))*smoothstep(.23,.62,aerated.g);
    float veil=.39*mask.g+.14*mask.r+.19*mask.a+.28*aerated.g;
    float tear=veil-.36*d-1.1*age-.105*q.y+.083*strand;
    float skin=smoothstep(-.024,.11,tear);
    float rim=1.-smoothstep(0.,.059,abs(tear-.082));
    float fleck=smoothstep(.65,.94,aerated.a+.17*mask.a);
    float sheen=.22+.54*glaze+.66*rim+.39*strand+.48*fleck;
    alpha*=skin*min(1.,sheen+glint)*(1.-smoothstep(.66,1.,max(abs(q.x),abs(q.y))));
    glow*=.18+.75*glaze+.48*mask.a+.28*strand+rim*(1.06+fleck*4.)+7.8*glint;
  }else if(kind==1.||kind==2.){
    if(d>=1.)discard;
    // Domain-warped noise locked to each parcel. Resolve flecks only
    // where the sprite covers enough pixels for a ragged edge.
    vec2 uv=vec2(seed*9.,seed*3.1)+q*vec2(.25,.31)-age*vec2(.105,.083);
    vec4 p=texture(noiseMap,uv);
    vec4 f=texture(noiseMap,1.71*uv+.048*p.gb+.018*age);
    float grain=.41*p.g+.31*f.g+.28*f.a;
    float edge=1.-smoothstep(.04,1.,d);
    if(kind==2.){
      float eddy=grain+.34*(f.r-.5)-.18*d;
      alpha*=edge*edge*smoothstep(.17,.73,eddy);
      glow*=.39+.73*f.r;
    }else{
      // The leading edge rolls sideways as its heavier beads separate
      // from the fines. Leave gaps instead of a continuous bright line.
      float lateral=abs(q.x+.65*(p.r-.5)+.38*(f.g-.5))*(1.-.27*q.y);
      float trail=1.-smoothstep(.09,.71,lateral);
      float fizz=smoothstep(.55,.86,p.a+.35*(f.g-.5));
      float pearl=smoothstep(.65,.9,p.g+.37*(f.a-.5));
      alpha*=edge*(.045+.72*fizz+trail*smoothstep(.3,.71,grain)+.44*pearl);
      glow*=.33+.48*f.r+2.03*fizz+2.93*pearl;
    }
  }else{
    if(d>=1.)discard;
    vec3 n=vec3(q,sqrt(1.-d));
    float star=pow(max(0.,dot(n,highlight)),68.);
    float ring=1.-smoothstep(.0,.19,abs(d-.63));
    float pin=pow(seed,13.);
    float blend=detail.w*smoothstep(.08,.33,1./max(.01,fwidth(q.x))*0.06);
    if(kind==3.){
      // A submerged bead of air has a dark lens and a band of total
      // reflection outside the critical angle.
      float silver=smoothstep(.51,.59,d);
      glow*=mix(1.2+pin,.19+.83*silver+.68*ring+7.*star,blend);
      alpha*=mix(.76*(1.-d),.091+.58*silver+.24*ring+.46*star,blend);
    }else{
      vec3 wet=glow*(.38+.56*ring+9.7*star);
      if(blend>.62){
        vec2 st=gl_FragCoord.xy/pointViewport;
        vec3 lens=textureLod(throughMap,st-.013*q,0.).rgb;
        wet=mix(wet,min(lens,vec3(4.)),.63*(1.-ring)*(1.-star));
      }
      glow=mix(glow*(.55+5.78*pin),wet,blend);
      alpha*=mix(1.-d,.24+.33*ring+.69*star,blend);
    }
    alpha*=1.-smoothstep(.80,1.,d);
  }
  result=vec4(min(glow,vec3(20.)),min(1.,alpha));
}
`;function ol(e,t,a=!1){const n=a?176:384,p=a?144:224;let s=ve(n,p,!1,2),f=ve(n,p,!1,2);for(const k of[s,f])k.texture.name="Déluge · entrainment",k.textures[1].name="Déluge · velocity";const o=new J,i=new J,h={...t,parcels:R(s.texture),jets:R(s.textures[1]),wakeSpeed:R(i),sprayDt:R(0),sprayLoad:R(a?1.46:1),sprayReflection:R(!1)},r=jt(tl.replace("#include <parcels>",ja),h),c=new et,u=nl.replace("#include <parcels>",ja).replace("#include <bounce>",Ue),l=ge(u,al,h,{transparent:!0,depthWrite:!1,blending:ft,blendSrc:kt,blendDst:zt,blendSrcAlpha:wt,blendDstAlpha:tt,side:xe,forceSinglePass:!0});l.name="Déluge · embruns";function m(k,T,M){const A=[],F=[];for(let j=0;j<=k;j++)for(let q=0;q<=k;q++){const S=A.length/3;A.push(2*q/k-1,2*j/k-1,M),q<k&&j<k&&F.push(S,S+1,S+k+1,S+k+1,S+1,S+k+2)}const L=new He;L.setAttribute("position",new Le(A,3)),L.setIndex(F),L.instanceCount=T;const P=new ze(L,l);return P.frustumCulled=!1,P.renderOrder=c.children.length,c.add(P),P}const x=3,z=m(a?3:5,x*n,0),v=m(1,(p-x)*n,x);let g,d=!1;function y(){const k=t.time.value;if(g===k)return;if(g!==void 0&&t.breachAge.value<1.72){d=!0,g=k;return}const T=k-g;g=k,h.sprayDt.value=!d&&T>0&&T<.21?T:-1;const M=t.eye.value;!d&&T>1e-4&&T<.21&&o.distanceToSquared(M)<1.95?i.subVectors(M,o).divideScalar(T).clampLength(0,9):i.set(0,0,0),d=!1,o.copy(M);const A=e.autoClear;e.autoClear=!0,r.render(e,f),e.autoClear=A;const F=s;s=f,f=F,h.parcels.value=s.texture,h.jets.value=s.textures[1]}function w(k,T,M=!1){if(g!==t.time.value&&y(),d)return;h.sprayReflection.value=M,z.visible=!M&&t.below.value<.98,v.geometry.instanceCount=((M?Math.ceil(p*.22):p)-x)*n;const A=e.autoClear;e.autoClear=!1,e.setRenderTarget(T),e.render(c,k),e.autoClear=A}function b(){for(const k of c.children)k.geometry.dispose();l.dispose(),r.material.dispose(),s.dispose(),f.dispose()}return{pass:[f,[r.mesh]],scene:c,step:y,draw:w,mirror(k,T){w(k,T,!0)},dispose:b}}function sl(e){const t=41*e,a=61*e,n=t+1,p=4*e,s=14*e,f=5*e,o=Math.ceil(4.5*e),i=n*(a+1),h=new Float32Array(3*(i+o*(f+1))),r=new Uint32Array(6*(t*a+f*o)),c=new Ot,u=[];for(let z=0,v=0;z<=a;z++)for(let g=0;g<=t;g++)h[v]=Math.fround(g/e-20.5)-4,h[v+2]=Math.fround(z/e-30.5)-15.5,v+=3;let l=0;for(let z=0;z<a;z+=p)for(let v=0;v<t;v+=p){const g=Math.min(v+p,t),d=Math.min(z+p,a),y=l;for(let b=z;b<d;b++)for(let k=v;k<g;k++){const T=b*n+k,M=T+n;r[l++]=T,r[l++]=M,r[l++]=T+1,r[l++]=M,r[l++]=M+1,r[l++]=T+1}const w=new mt(new J(v/e-24.58,-.74,z/e-46.08),new J(g/e-24.42,.82,d/e-45.92));u.push({box:w,start:y,end:l})}const m=l;for(let z=0;z<o;z++){const v=i+z*(f+1),g=z?v-f-1:a*n+s;for(let d=0;d<=f&&(h[3*(v+d)]=h[3*(g+d)],h[3*(v+d)+2]=Math.min(19.5,15+(z+1)/e),d!==f);d++)r[l++]=g+d,r[l++]=v+d,r[l++]=g+d+1,r[l++]=v+d,r[l++]=v+d+1,r[l++]=g+d+1}const x=new mt(new J(-10.51,-.74,14.99),new J(-5.49,.82,19.51));u.push({box:x,start:m,end:l}),c.setAttribute("position",new gt(h,3)),c.setIndex(new gt(r,1)),c.boundingBox=new mt;for(const{box:z}of u)c.boundingBox.union(z);return c.boundingSphere=c.boundingBox.getBoundingSphere(new pt),{geometry:c,cells:u}}function xo(e,t){!t||!ls(e,t.length,!0)||(e.userData.cells=t,e.userData.indexBytes=e.geometry.index.array.BYTES_PER_ELEMENT,e._multiDrawCounts[0]=e.geometry.index.count,e._multiDrawCount=1)}const rl=new mt(new J(-18.65,4.91,-40.15),new J(10.65,5.01,9.15));function il(e,t,a,n,p){const s=e.position.y,f=Ds(e),o=s>5.01,i=a<.5&&!(f>0&&s>.035||f<0&&s<-.06)&&(!o||t.intersectsBox(rl)),h=p&&!(f>0&&s>.85||f<0&&s<-.77),r=n>=3.05?5.55:n>=.68?5.24:5.02;return{lower:i||h,upper:o&&(f<=0||s<=r)}}function pa(e,{min:t,max:a}){const n=e.x-7.5,p=e.x-t.x;if(p<n)return!1;const s=Math.max(n,e.x-a.x);return(t.y-e.y)*n<=(-.31-e.y)*p&&(a.y-e.y)*n>=(-3.74-e.y)*p&&(t.z-e.z)*n<=(-7.78-e.z)*(e.z<-7.78?p:s)&&(a.z-e.z)*n>=(-13.22-e.z)*(e.z>-13.22?p:s)}function bo({x:e,y:t,z:a}){return a>15.68&&t>0&&t<3.55&&(a<19.6?e>-10.45&&e<-5.76:e>-12.5&&e<-3.5)}function yo(e,{min:t,max:a}){let n,p,s;if(e.y>5.01&&a.y<4.4)n=e.y-4.97,p=e.y-a.y,s=e.y-t.y;else if(e.y<4.4&&t.y>5.01)n=4.94-e.y,p=t.y-e.y,s=a.y-e.y;else return!0;return(t.x-e.x)*n<=(10.65-e.x)*(e.x<10.65?s:p)&&(a.x-e.x)*n>=(-18.65-e.x)*(e.x>-18.65?s:p)&&(t.z-e.z)*n<=(9.15-e.z)*(e.z<9.15?s:p)&&(a.z-e.z)*n>=(-40.15-e.z)*(e.z>-40.15?s:p)}function wo(e,{min:t,max:a}){if(a.z>=14.97)return!0;const n=e.z-15.15,p=e.z-t.z,s=e.z-a.z;return(t.x-e.x)*n<=(-6.04-e.x)*(e.x<-6.04?p:s)&&(a.x-e.x)*n>=(-9.96-e.x)*(e.x>-9.96?p:s)&&(t.y-e.y)*n<=(3.36-e.y)*(e.y<3.36?p:s)&&(a.y-e.y)*n>=(-.12-e.y)*(e.y>-.12?p:s)}function ll({min:e,max:t}){return t.x>=-7.77&&e.x<=7.77&&t.z>=-25.27&&e.z<=.27}function zo(e,t,a=-1/0,n=1/0,p=null,s=pa,f=!1){const{cells:o,indexBytes:i}=e.userData,h=e._multiDrawStarts,r=e._multiDrawCounts;let c=0,u=-1;for(const{start:l,end:m,box:x}of o)x.min.y>n||x.max.y<a||f&&!ll(x)||!t.intersectsBox(x)||p&&!s(p,x)||(u===l?r[c-1]+=m-l:(h[c]=l*i,r[c++]=m-l),u=m);return e._multiDrawCount=cs(e,c,i,1050,6),c>0}const cl=`precision highp float;
precision highp int;
in vec3 position;
uniform mat4 projectionMatrix,viewMatrix;
uniform float time,storm,impact,poolLevel;
uniform sampler2D waveMap;
out vec3 wetPoint,wetNormal;
out vec4 flow;
out float turbulence;
#include <doorway>

void main(){
  vec2 p=position.xz;
  vec2 pool=vec2(7.5,12.5)-abs(p+vec2(0.,12.5));
  float edge=min(pool.x,pool.y);
  vec2 chart=vec2(41.,66.);
  vec2 uv=(p+vec2(24.5,46.))/chart;
  vec2 pitch=1./vec2(textureSize(waveMap,0));
  vec2 x=vec2(pitch.x,0.),z=vec2(0.,pitch.y);
  flow=textureLod(waveMap,uv,0.);
  vec2 gradient=vec2(
    textureLod(waveMap,uv+x,0.).x-textureLod(waveMap,uv-x,0.).x,
    textureLod(waveMap,uv+z,0.).x-textureLod(waveMap,uv-z,0.).x
  )/(2.*pitch*chart);
  float speed=length(flow.yz);
  float wash=smoothstep(-1.5,.2,edge);
  float depth=smoothstep(.0,.08,poolLevel+flow.x);
  float crest=smoothstep(.027,.19,flow.x);
  turbulence=clamp(.27*impact+.26*impact*wash+.65*crest+.38*flow.w+.34*speed,0.,1.);
  turbulence*=mix(.39,.91+.09*depth,wash);
  // Cross the low-frequency hydraulic wave with dispersive trains
  // whose group velocity and phase differ. Compress the front face
  // on crests only, keeping the contact line pinned to shallow tiles.
  vec2 q=p+.21*sin(vec2(1.53,.97)*p.yx+.53*time)+.085*flow.yz;
  vec4 kx=vec4(2.73,5.18,-7.157,1.71);
  vec4 kz=vec4(4.08,-2.92,5.31,-8.81);
  vec4 k=sqrt(kx*kx+kz*kz);
  vec4 phase=kx*q.x+kz*q.y-sqrt(9.81*k)*time;
  float amplitude=(.074+turbulence)*(.31+.69*wash)*(max(depth,smoothstep(-.05,.05,edge)));
  // Waves entering the narrow doorway shorten and slow as they
  // spread across the shallows. Carry the first cross-waves over the
  // checkerboard, losing height towards the drain and side walls.
  if(p.y>15.){
    vec3 waves=doorwayWaves(p,poolLevel+flow.x,flow.yz);
    gradient+=waves.yz;
    flow.x+=waves.x;
    amplitude*=1.-.62*smoothstep(15.,15.64,p.y);
  }
  vec4 amplitudeM=vec4(.022,.0167,.013,.0104)*amplitude;
  vec4 sine=sin(phase),cosine=cos(phase);
  float peak=.21*turbulence;
  vec4 rise=amplitudeM*(sine+peak*(sine*sine-.5));
  vec4 tangent=amplitudeM*cosine*(1.+2.*peak*sine);
  gradient+=vec2(dot(kx,tangent),dot(kz,tangent));
  vec4 shift=amplitudeM*cosine/k;
  p+=vec2(dot(kx,shift),dot(kz,shift))*.82*wash;
  wetNormal=normalize(vec3(-gradient.x,1.,-gradient.y));
  wetPoint=vec3(p.x,poolLevel+flow.x+dot(rise,vec4(1.)),p.y);
  gl_Position=projectionMatrix*viewMatrix*vec4(wetPoint,1.);
}
`,ko=`// Bounds at water level, after the wind has carried the drops inland
// from each newly opened roof bay. The first impact of the bulk release
// at 1.72 s leads the individual raindrops by the fracture interval.
float rainPatch(vec2 p,vec2 halfWidth,float age){
  vec2 d=abs(p/halfWidth);
  return smoothstep(0.,1.15,age)*(1.-smoothstep(.61,1.,max(d.x,d.y)));
}
float rainContact(vec2 p,float age){
  float a=rainPatch(p-vec2(-3.,-17.),vec2(2.95,2.52),age-1.9888);
  float b=rainPatch(p-vec2(2.75,-19.35),vec2(5.2,4.65),age-6.44);
  float c=rainPatch(p-vec2(-2.15,-3.55),vec2(6.1,5.25),age-12.12);
  return max(a,max(b,c));
}
`,pl=`// Water between two views of the atrium. Mirror depth belongs to the
// oblique reflected lens, so unproject it with that lens' own inverse.
vec2 projectWater(vec4 q){return .5+.5*q.xy/max(.0001,q.w);}
vec3 unprojectWater(mat4 inverseVP,vec2 st,float z){
  vec4 p=inverseVP*vec4(2.*st-1.,2.*z-1.,1.);
  return p.xyz/max(.0001,p.w);
}
float frameWeight(vec2 st){
  vec2 edge=min(st,1.-st);
  return smoothstep(.001,.048,min(edge.x,edge.y));
}
vec3 farSide(vec2 st){
  return unprojectWater(waterInv,st,textureLod(throughDepth,st,0.).x);
}
vec3 reflectedSide(vec2 st){
  return unprojectWater(waterMirrorInv,st,textureLod(mirrorDepth,st,0.).x);
}

vec3 submerged(vec3 c,float d){
  vec3 transmission=exp(-vec3(.414,.123,.106)*d);
  vec3 inscatter=mix(vec3(.008,.108,.127),vec3(.001,.024,.022),storm);
  return mix(inscatter*(1.+1.9*flash),c,transmission);
}

// Real dimensions, not the interpolated depth directly behind the
// surface. At the shallow angle from the starting blocks the near
// lane's tiles lie completely below the dry camera's lower frustum.
float basinPath(vec3 p,vec3 r,bool inside){
  float bed=max(.001,(p.y+(inside?3.6:0.))/max(.00001,-r.y));
  if(!inside)return min(.85,bed);
  vec2 wall=mix(vec2(-7.5,-25.),vec2(7.5,0.),step(vec2(0.),r.xz));
  vec2 d=abs(wall-p.xz)/max(abs(r.xz),vec2(.00001));
  return min(min(d.x,d.y),bed);
}
vec3 tileContinuation(vec3 p,vec3 pitch){
  bool bottom=p.y< -3.59;
  bool end=!bottom&&abs(p.z+12.5)>12.49;
  vec2 st=bottom?p.xz:end?p.xy:p.zy;
  if(bottom||end)st.x+=.05;
  float strip=abs(fract(.4*p.x)-.5)*2.5;
  float stop=min(-p.z,25.+p.z);
  float stripe=min(max(strip-.1,bottom?1.4-stop:p.y+.2),
                   max(strip-.5,abs(bottom?stop-1.5:p.y+1.1)-.1));
  if(!bottom&&!end)stripe=abs(abs(p.y+1.8)-1.55)-.05;
  vec2 span=bottom?pitch.xz:end?pitch.xy:pitch.zy;
  float aa=clamp(.5*max(span.x,span.y),.001,.125);
  vec3 c=mix(vec3(.006,.035,.086),vec3(.54,.77,.737),smoothstep(-aa,aa,stripe));
  // Box integrate 2 mm grout over a projected tile, allowing for
  // compression where a crest folds a whole lane into a few pixels.
  vec2 dx=max(span*10.,vec2(.0002));
  vec2 low=st*10.-.5*dx+.01,high=low+dx;
  vec2 joint=(.02*(floor(high)-floor(low))+min(fract(high),.02)-min(fract(low),.02))/dx;
  c=mix(c,vec3(.114,.138,.144),clamp(joint.x+joint.y,0.,1.));
  vec3 n=bottom?vec3(.0,1.,.0):end?vec3(0.,0.,-sign(p.z+12.5)):vec3(-sign(p.x),0.,0.);
  vec3 wetSun=-refract(-sun,vec3(.0,1.,.0),1./1.333);
  float flux=basinFlux(p,wetSun);
  vec2 feed=p.x< -4.?lineA.xy:lineA.zw;
  float mains=mix(feed.x,feed.y,smoothstep(-18.,-13.,p.z));
  float deep=smoothstep(-.04,.52,-p.y);
  vec3 indirect=delugeGI(p,n,storm,flash)*mix(vec3(1.),vec3(.59,.89,.92),deep);
  vec3 diffuse=vec3(.11,.394,.445)*(.12+.85*mains+flash)*(.22+.78*flux)*deep;
  vec3 direct=basinSun(p,wetSun,flux)*max(.0,dot(n,wetSun));
  vec3 color=c*((indirect+diffuse)*delugeContact(p,n)+direct);
  if(end)return color;
  // The actual wall ports sit higher and farther apart than the bed
  // pairs. Only their local fixtures can interrupt a blue lane stripe.
  vec2 stations=portStations(p.z);
  float z=bottom?stations.y:stations.x;
  vec2 d=vec2(bottom?abs(p.x)-2.5:p.y+1.15,p.z-z);
  float r2=dot(d,d);
  float power=portPower(bottom?2.5:p.x,z);
  vec3 lamp=vec3(.085,1.23,.91)*power;
  float width=max(.036,aa);
  float disc=1.-smoothstep(.104-width,.104+width,sqrt(r2));
  color+=lamp*(c*(.38/(1.+r2))+.037/(.051+r2));
  color=mix(color,4.75*lamp,disc);
  return color;
}

vec3 intoPool(vec3 p,vec3 r,bool inside,vec2 base,float contact){
  // On the flood sheet, the point directly below the interface can
  // belong to the deck while the bent ray goes all the way to the
  // pool floor (and vice versa). Classify where it crosses y = 0.
  float drop=clamp(p.y/max(.0001,-r.y),0.,.95);
  vec3 lip=p+r*drop;
  bool tank=drop>.0?abs(lip.x)<7.5&&abs(lip.z+12.5)<12.5:inside;
  float d=drop+basinPath(lip,r,tank);
  vec3 bed=p+r*d;
  vec3 pitch=fwidth(bed);
  vec4 clip=waterVP*vec4(bed,1.);
  vec2 uv=projectWater(clip);
  float valid=frameWeight(uv)*step(.002,clip.w);
  vec3 color=vec3(0.);
  if(valid>.0){
    vec3 hit=farSide(uv);
    float delta=length(hit-eye)-length(bed-eye);
    // The opening under the escalator looks directly into an aisle.
    bool aisle=bed.x>7.48&&abs(bed.z+10.5)<2.5&&bed.y<-.42;
    float gap=aisle?max(0.,-delta):abs(delta);
    if(delta<-.04&&hit.y<poolLevel-.017&&abs(hit.x)<7.52&&abs(hit.z+12.5)<12.52){
      // A submerged tread may obscure the tile in the straight view,
      // but the refracted ray often passes metres in front. Move the
      // query onto the refracted ray at the apparent object's depth.
      float travel=clamp(dot(hit-p,r),0.,d);
#ifndef SMALL
      vec4 fitting=waterVP*vec4(p+r*travel,1.);
      uv=projectWater(fitting);
      valid*=frameWeight(uv)*step(.001,fitting.w);
      hit=farSide(uv);
      travel=clamp(dot(hit-p,r),0.,d);
#endif
      gap=length(p+r*travel-hit);
      valid*=smoothstep(.0,.023,p.y-hit.y);
      d=mix(d,travel,valid*(1.-smoothstep(.055,.234,gap)));
    }
    valid*=1.-smoothstep(.055,.234,gap);
    color=textureLod(throughMap,uv,0.).rgb;
  }
  if(valid<.999){
    vec3 fill=tank?tileContinuation(bed,pitch):textureLod(throughMap,base,0.).rgb;
    color=mix(fill,color,valid);
  }
  // Preserve the submerged millimetres of a lane float, rail or shoe.
  if(contact>.001)color=mix(color,textureLod(throughMap,base,0.).rgb,contact);
  if(!tank){
    // Thin water keeps the tiled pattern. Under the gravity wave it
    // darkens progressively as the sharp surface reflection takes over.
    float depth=(1.-contact)*min(.36,d);
    color*=exp(-depth*vec3(3.14,2.45,1.83));
  }else if(storm>.0){
    // Forward scatter from the two pairs of green floor projectors.
    // Test the refracted ray against the illuminated columns. A tread
    // cutting that ray short also shortens the scattering distance.
    vec3 probe=p+r*min(2.7,d);
    vec2 axis=vec2(abs(probe.x)-2.5,abs(probe.z+10.5)-2.5);
    float shaft=exp(-.91*dot(axis,axis))*(1.-contact)*smoothstep(.41,2.7,d);
    color+=vec3(.002,.49,.308)*storm*shaft*(.42+.91*flow.w);
  }
  return submerged(color,d*(1.-contact));
}

// Only used when the off-axis ray misses both camera images. Continue
// the curved vault, dark ribs, amber balcony bands and storm horizon.
vec3 atrium(vec3 p,vec3 ray){
  vec3 rim=mix(vec3(-24.5,0.,-46.),vec3(16.5,20.25,15.),step(vec3(0.),ray));
  vec3 span=abs(rim-p)/max(abs(ray),vec3(.0001));
  float d=min(span.x,min(span.y,span.z));
  // A ray must pass between the balcony lips to see the sky. Solve
  // the barrel as a cylinder in scaled XY, clipped by the fan windows.
  vec2 eave=p.xz+ray.xz*((11.25-p.y)/max(ray.y,.00001));
  bool vault=ray.y>.001&&abs(eave.x+4.)<14.5&&abs(eave.y+15.5)<24.5;
  if(vault){
    vec2 a=(p.xy-vec2(-4.,11.25))/vec2(14.5,9.);
    vec2 b=ray.xy/vec2(14.5,9.);
    float bb=dot(b,b),ab=dot(a,b),aa=dot(a,a)-1.;
    float canopy=(sqrt(max(.0,ab*ab-aa*bb))-ab)/max(.000001,bb);
    float fan=abs((ray.z<.0?-40.:9.)-p.z)/max(abs(ray.z),.00001);
    d=min(canopy,fan);
  }
  vec3 hit=p+ray*d;
  float sunward=clamp(dot(ray,sun),0.,1.);
  vec3 sky=mix(vec3(.77,.91,1.11),vec3(.064,.097,.141),storm)+vec3(.62,.86,1.14)*flash;
  sky+=sunPower*(.067*pow(sunward,18.)+.24*pow(sunward,148.));
  vec2 bay=abs(fract(vec2((hit.x+4.)/2.41667,(hit.z+40.)/2.45))-.5);
  if(vault&&abs(hit.z+15.5)>24.49)bay.y=abs(fract((hit.y-11.25)*.55556)-.5);
  float pane=(1.-smoothstep(.45,.5,max(bay.x,bay.y)));
  float row=fract((hit.y+.1)*.2);
  vec3 gallery=mix(vec3(.095,.063,.034),vec3(.007,.011,.016),storm);
  gallery*=.57+1.4*smoothstep(.63,.97,row);
  return vault?sky*(.19+.64*pane):gallery;
}
vec3 intoAir(vec3 p,vec3 ray,vec2 base,float contact){
  vec4 clip=waterVP*vec4(p+ray*14.,1.);
  vec2 uv=projectWater(clip);
  float fill=frameWeight(uv)*step(.05,clip.w);
  if(fill>.001){
    vec3 surface=farSide(uv);
    float d=clamp(dot(surface-p,ray),.03,68.);
    uv=projectWater(waterVP*vec4(p+d*ray,1.));
    fill*=frameWeight(uv)*smoothstep(poolLevel-.13,poolLevel+.1,surface.y);
  }
  vec3 image=textureLod(throughMap,uv,0.).rgb;
  if(fill<.999)image=mix(atrium(p,ray),image,fill);
  return mix(image,textureLod(throughMap,base,0.).rgb,contact);
}

vec3 reflectedWater(vec3 p,vec3 ray,bool under,bool inside){
  vec3 anchor=vec3(p.x,poolLevel,p.z);
  vec2 base=projectWater(mirrorVP*vec4(anchor,1.));
  float d=clamp(distance(reflectedSide(base),anchor),.01,72.);
  vec4 clip=mirrorVP*vec4(p+d*ray,1.);
  vec2 uv=projectWater(clip);
#ifndef SMALL
  // Correct the depth when a ripple reveals a more distant surface.
  // Reject grazing disocclusions behind the closest submerged fittings.
  vec3 hit=reflectedSide(uv);
  float next=clamp(dot(hit-p,ray),.018,72.);
  float confidence=1.-smoothstep(.036+.018*d,.22+.14*d,length(hit-p-ray*next));
  d=mix(d,next,frameWeight(uv)*(.48+.42*confidence));
  clip=mirrorVP*vec4(p+d*ray,1.);
  uv=projectWater(clip);
#endif
  float weight=frameWeight(uv)*smoothstep(.0,.3,clip.w);
  vec2 size=vec2(textureSize(mirrorMap,0));
  vec2 dx=dFdx(uv)*size,dy=dFdy(uv)*size;
  // A steep advancing front can magnify in one direction while
  // compressing in the other. Preserve the narrow streaks of the
  // pharmacy sign and the emergency bulbs along that front.
  float major=max(dot(dx,dx),dot(dy,dy));
  float area=abs(dx.x*dy.y-dx.y*dy.x);
  float footprint=max(.0625*major,area);
  float lod=clamp(.5*log2(max(.01,mix(major,footprint,.78*impact)))-.48,0.,2.75);
  vec3 c=textureLod(mirrorMap,uv,lod).rgb;
  if(under){
    float path=basinPath(p,ray,inside);
    vec3 hitTile=p+ray*path;
    vec3 pitch=fwidth(hitTile);
    if(weight<.999)c=mix(tileContinuation(hitTile,pitch),c,weight);
    return submerged(c,min(path,d));
  }
  if(weight<.999)c=mix(atrium(p,ray),c,weight);
  return c;
}
`,Mo=`// The two rows on each side of the tank do not line up. Select each
// pair at its true bisectors in basin.js, even beyond the camera image.
vec2 portStations(float z){
  return vec2(z< -20.?-22.:z< -16.?-18.:z< -10.5?-14.:z< -5.5?-7.:-4.,
              z< -20.?-22.:z< -15.5?-18.:z< -10.5?-13.:z< -6.?-8.:-4.);
}
float portPower(float x,float z){
  if(z>=-14.&&z<=-7.)return 1.;
  vec2 feed=x< -4.?lineA.xy:lineA.zw;
  return mix(feed.x,feed.y,smoothstep(-18.,-13.,z));
}
float socket(vec3 p,float watts){
  vec3 delta=p-fault.xyz;
  return max(.0,watts+fault.w*(1.-smoothstep(.11,1.4,dot(delta,delta))));
}

// Use the very same bent pencil on the visible tile and on its off-axis
// continuation. Fold a missing wall sample about the edge of the bed
// instead of stretching its last texel up an entire wall.
float basinFlux(vec3 p,vec3 wetSun){
  vec2 hit=p.xz-wetSun.xz*((p.y+3.6)/wetSun.y);
  vec2 q=(hit+vec2(7.5,25.))/vec2(15.,25.);
  return textureLod(fluxMap,1.-abs(1.-abs(q)),0.).r;
}

// This is the direct leg of the submerged path traced in gi.cpp. The
// field owns the later bounces. Test the solar depth at the water entry
// where the ray changes direction. Bare tile outside the beam still
// receives diffuse sky and the independently powered submerged lights.
vec3 basinSun(vec3 p,vec3 wetSun,float flux){
  if(storm>=1.&&flash<=.0)return vec3(.0);
  float lengthWet=max(.0,poolLevel-p.y)/wetSun.y;
  vec3 entry=p+wetSun*lengthWet;
  vec2 edge=vec2(7.5,12.5)-abs(entry.xz+vec2(.0,12.5));
  float gate=smoothstep(-.04,.22,min(edge.x,edge.y));
  if(gate<=.0)return vec3(.0);
  vec3 q=(sunMatrix*vec4(entry+.018*sun,1.)).xyz;
  float visibility=textureLod(shadowMap,q,.0);
  vec3 loss=exp(-lengthWet*vec3(.312,.084,.061));
  float focus=mix(1.,min(4.2,flux),smoothstep(.06,1.42,poolLevel-p.y));
  return sunPower*loss*(.76*gate*visibility*focus);
}
`,fl=`precision highp float;
precision highp int;
uniform mat4 waterVP,waterInv,waterMirrorInv,mirrorVP,sunMatrix;
uniform sampler2DShadow shadowMap;
uniform sampler2D throughMap,throughDepth,mirrorMap,mirrorDepth,noiseMap,waveMap,fluxMap;
uniform vec4 lineA,fault;
uniform vec3 sun,sunPower,eye;
uniform float time,storm,flash,poolLevel,impact,breachAge;
in vec3 wetPoint,wetNormal;
in vec4 flow;
in float turbulence;
out vec4 result;
#include <strikes>
#include <footprint>
#include <optics>

// Mirrored capillary trains. Dampen the last octaves before they
// cross the projected Nyquist limit, especially at the waterline.
vec2 capillaries(vec2 q,float pixel,vec4 gust){
  float t=time;
  q+=.074*sin(q.yx*vec2(3.17,2.34)+vec2(.71,-.55)*t)+.044*flow.yz;
  q+=vec2(.147,-.091)*(gust.rb-.5);
  vec3 filterBand=1.-smoothstep(vec3(.064,.032,.015),vec3(.173,.101,.048),vec3(pixel));
  // The roof shelters the two short wind bands before the first
  // impact. Retain the long train that also focuses the bed caustic.
  filterBand.yz*=mix(vec2(.61,.43),vec2(1.),impact);
  vec4 a=cos(q.x*vec4(10.7,-13.26,-8.41,15.7)+q.y*vec4(7.9,5.71,-16.5,-12.)
    -t*vec4(11.44,11.89,13.49,13.92))*filterBand.x;
  vec4 b=cos(q.x*vec4(23.2,-3.54,-19.64,23.6)+q.y*vec4(-5.7,-27.6,19.03,22.4)
    -t*vec4(15.31,16.53,16.38,17.86))*filterBand.y;
  vec4 c=cos(q.x*vec4(-33.,12.1,36.4,-58.15)+q.y*vec4(-17.,45.8,-41.36,32.4)
    -t*vec4(19.19,21.56,23.25,25.55))*filterBand.z;
  vec2 slope=vec2(dot(a,vec4(.804,-.918,-.454,.795)),dot(a,vec4(.595,.395,-.891,-.607)))*.011
    +vec2(dot(b,vec4(.971,-.127,-.718,.725)),dot(b,vec4(-.239,-.992,.696,.688)))*.008
    +vec2(dot(c,vec4(-.889,.255,.661,-.874)),dot(c,vec4(-.458,.967,-.751,.487)))*.0055;
  // Wind ripples collapse on the sheltered side of each long swell.
  float windward=clamp(.51*gust.r+.49*gust.g-.85*wetNormal.z,0.,1.);
  return slope*(.58+.71*impact+2.18*turbulence)*(.67+.67*windward);
}

// Each impact throws a short train whose leading wave outruns the
// trailing ripples. Keep the stretched arcs at grazing angles by
// filtering along the projected radius, not the coarsest derivative.
vec3 strike(vec2 st,float rate,float pitch,mat2 pixels){
  vec4 hit=impactStrong(floor(st/(pitch*impactCell)),time*rate);
  float t=hit.z;
  vec2 r=st-hit.xy*pitch-t*.068*flow.yz;
  float d=length(r);
  if(d>.18*pitch||t>.51)return vec3(0.);
  vec2 axis=r/max(d,.0001);
  float width=length(axis*pixels);
  float amount=hit.w*smoothstep(.0,.018,t)*(1.-smoothstep(.267,.51,t));
  amount*=1.-smoothstep(.14,.177,d/pitch);
  float reach=d/pitch-(.51+.073*hit.w-.28*t)*t;
  float band=reach/(.013+.038*t);
  float ripple=sin(reach*6.283185/(.027+.031*t))*exp(-.56*band*band);
  float cap=exp(-.5*pow(abs(d/pitch-.009)/.005,2.)-267.*t*t);
  float coverage=inversesqrt(1.+4917.*width*width/(pitch*pitch));
  return vec3(axis*(.294*ripple+.41*cap),cap)*(coverage*amount);
}

// The mean level falls behind an advancing bore, and the tangent is
// horizontal at the very tip. Use local curvature and convergence of
// the simulated flow to find the moving breaker even in a deep trough.
float breakingLip(vec3 p,float gap){
  if(impact<=.0)return .0;
  vec2 uv=(p.xz+vec2(24.5,46.))/vec2(41.,66.);
  vec2 dx=vec2(.245/41.,0.),dz=vec2(0.,.245/66.);
  vec4 east=textureLod(waveMap,uv+dx,0.);
  vec4 west=textureLod(waveMap,uv-dx,0.);
  vec4 north=textureLod(waveMap,uv+dz,0.);
  vec4 south=textureLod(waveMap,uv-dz,0.);
  float convex=flow.x-.25*(east.x+west.x+north.x+south.x);
  float converging=smoothstep(.046,.56,west.y-east.y+south.z-north.z);
  float steep=smoothstep(.072,.36,length(wetNormal.xz));
  float flooded=smoothstep(-1.7,.19,gap);
  float scale=mix(2.4,1.,flooded);
  float shoulder=smoothstep(.0014,.016,convex*scale+.024*max(.0,flow.x));
  float ridge=smoothstep(.003,.027,(p.y-poolLevel-flow.x)*scale+.003*steep);
  float roller=shoulder*(.39+.44*steep)+ridge*(.36+.53*shoulder+.29*steep);
  return impact*min(1.12,roller+.52*converging*(.31+.69*steep));
}

// The bore flows around the blocks. Add their thin collars and those
// of the ladder rails, which are smaller than a single grid cell.
float collar(vec3 p){
  vec2 q=vec2(abs(p.x),p.z);
  float foot=abs(fract(.4*p.x)-.5)*2.5;
  vec2 box=vec2(foot,abs(p.z-.26))-vec2(.22,.19);
  float block=max(q.x-6.47,length(max(vec2(.0),box)));
  float rail=length(vec2(abs(q.x-7.7835)-.4885,abs(p.z+(p.x<.0?.94:23.8))-.293))-.025;
  return 1.-smoothstep(.01,.15,min(block,rail));
}

// Two offset flow phases carry pockets and filaments with the current.
// Use a shared physical footprint throughout. Implicit texture gradients
// over the warp and phase resets smear out individual bubbles.
vec4 whitewater(vec3 p,vec3 n,float crest,float bank,float pixel,vec4 gust){
  float amount=clamp(.83*flow.w+.85*crest+.51*bank,0.,1.);
  if(amount<.008)return vec4(0.);
  vec2 q=p.xz+.26*vec2(.79,-.27)*p.y+.126*(gust.rb-.5)+.087*wetNormal.xz;
  vec2 v=flow.yz/(1.+.66*length(flow.yz));
  float speed=length(v);
  // Break up synchronous cross-fades and elongate bubble chains
  // downstream in the faster parts of the plume.
  vec2 phase=fract(time*1.12+gust.b*.53+vec2(.0,.5))-.5;
  vec2 a=q-v*phase.x*.81,b=q-v*phase.y*.81;
  float blend=smoothstep(.0,.5,abs(phase.x));
  float lod=log2(max(.25,pixel*256.));
  vec4 first=textureLod(noiseMap,a*.79,lod-.34);
  vec4 second=textureLod(noiseMap,b*.79+vec2(.14,.37),lod-.34);
  vec4 parcel=mix(first,second,blend);
  vec2 offset=.21*(parcel.rg-.5)+.22*v*(parcel.b-.5);
  vec4 ta=textureLod(noiseMap,a*2.19+offset,lod+1.13);
  vec4 tb=textureLod(noiseMap,b*2.19+offset+.34,lod+1.13);
  vec4 tissue=mix(ta,tb,blend);
  vec2 fine=q*2.19+offset-.065*v;
  vec4 cells=textureLod(noiseMap,(fine+offset)*2.63+.14*tissue.gr,lod+2.53);
  // A ridge of white film lies between each pair of clear pockets.
  // Larger bubbles collapse to the mean coverage in the distance.
  float pores=.66*cells.g+.34*parcel.a;
  float thread=1.-smoothstep(.009,.067,abs(pores-.469));
  float film=.44*parcel.r+.18*parcel.g+.25*tissue.g+.13*gust.g
    +.22*(amount-.62)+.19*(pores-.5)+.083*thread;
  float lace=smoothstep(.497,.679,film);
  float boundary=1.-smoothstep(.0,.062,abs(film-.603));
  float grit=.59*parcel.a+.41*tissue.a;
  float scatter=.79+1.61*(tissue.r-.5)+2.32*(grit-.5)+.78*(cells.r-.5);
  float coverage=amount*(.022+.79*lace+.14*thread+.19*boundary+.83*(grit-.5));
  float sparkle=smoothstep(.635,.81,grit+.22*(cells.r-.5))*(.81+speed);
  scatter+=.43*boundary+.42*thread+2.6*sparkle;
  // Individual small bubble rims at arm's reach.
  if(pixel<.013){
    vec2 cell=mat2(34.,-23.,23.,34.)*(fine*.5);
    vec3 seed=rainStrikeSeed(floor(cell),3.);
    float rad=.05+.285*seed.x;
    float d=length(fract(cell)-.5-(seed.yz-.5)*(.88-1.83*rad));
    float w=.041+13.*pixel;
    float rim=(1.-smoothstep(.0,w,abs(d-rad)))*.11/w;
    float cavity=1.-smoothstep(rad-w,rad+w,d);
    scatter+=(rim-.47*cavity)*(1.-smoothstep(.003,.013,pixel));
  }
  vec3 day=vec3(.447,.581,.627)+sunPower*(.058+.26*max(.0,dot(n,sun)));
  vec3 night=vec3(.114,.133,.146)+vec3(.435,.556,.685)*flash;
  float key=smoothstep(-.25,.7,dot(n,normalize(vec3(.21,.77,-.59))));
  vec3 white=mix(day,night*(.31+.77*key+.24*crest),storm);
  if(delugeBaked)white=.81*white+.59*delugeGI(p,n,storm,flash);
  return vec4(white*max(.09,scatter),clamp(coverage,0.,.975));
}

float solar(vec3 n,vec3 v,vec3 l,float g){
  float nl=max(0.,dot(n,l)),nv=max(.019,dot(n,v));
  vec3 h=normalize(l+v);
  float nh=clamp(dot(h,n),0.,1.);
  float d=1.-nh*nh*(1.-g);
  float smith=nl*sqrt(nv*nv+g)+nv*sqrt(nl*nl+g);
  float spec=.5*nl*g/(max(.0001,smith)*max(1.e-9,d*d));
  return spec*poolFresnel(dot(v,h),1./1.333);
}

float skyVisibility(vec3 p){
  vec3 clip=(sunMatrix*vec4(p,1.)).xyz;
  clip.z-=.00012;
  if(any(greaterThan(abs(clip.xy-.5),vec2(.5))))return .0;
  float direct=textureLod(shadowMap,clip,0.);
  return .12+.88*direct;
}

float globe(vec3 light,vec3 n,vec3 v,float g){
  float d2=max(.01,dot(light,light));
  return solar(n,v,light*inversesqrt(d2),g+.045/d2)/d2;
}

// The frosted covers and the pink tubes are very small in the
// reflected lens. Resolve their finite highlights on the local slopes.
vec3 arcadeGlints(vec3 p,vec3 n,vec3 v,vec3 ray,float variance){
  float g=.000039+min(.00164,.17*variance);
  vec3 a=vec3(-9.675,2.379,15.429)-p,b=vec3(-6.325,2.379,15.429)-p;
  float amber=globe(a*3.,n,v,g)+globe(b*3.,n,v,g);
  vec3 light=vec3(1.46,.73,.32)*min(.52,amber);
  // Nearest visible point along the glass tubes, ending at the caps.
  vec3 tube=vec3(-5.917,2.45,0.)-p;
  tube.z=clamp(p.z+dot(ray.xy,tube.xy)*ray.z/max(.0001,dot(ray.xy,ray.xy)),15.73,19.432)-p.z;
  float exposed=smoothstep(.24,.58,ray.x)*(1.-smoothstep(-6.87,-6.45,p.x));
  light+=vec3(1.6,.073,.117)*exposed*min(.48,globe(tube*3.75,n,v,g));
  return light;
}

void main(){
  vec3 p=wetPoint;
  bool arcade=p.z>15.;
  if(arcade){
    // Trim the extra patch to the inside of the stepped shopfront.
    if(p.y<.0006||p.x< -10.45||p.x> -5.76||(p.z<15.61&&abs(p.x+8.)>1.804))discard;
  }
  vec2 bounds=vec2(7.5,12.5)-abs(p.xz+vec2(0.,12.5));
  float gap=min(bounds.x,bounds.y);
  bool inside=gap>=.0;
  bool under=!gl_FrontFacing;
  vec3 v=normalize(eye-p);
  mat2 pixels=mat2(dFdx(p.xz),dFdy(p.xz));
  float pixel=max(length(pixels[0]),length(pixels[1]));
  float footprint=clamp(sqrt(abs(determinant(pixels))),.0001,pixel);
  vec4 gust=texture(noiseMap,.201*p.xz-vec2(.027,.114)*time);
  vec2 slope=capillaries(p.xz,mix(pixel,footprint,.68*impact),gust);
  float shade=smoothstep(15.,15.74,p.z);
  if(arcade){
    // Wind dies in the shelter of the door. Small trains from the
    // basket, foot of the open leaf and dripping canopy cross the bore.
    slope*=1.-shade*.41;
    for(int i=0;i<4;i++){
      vec2 source=i==0?vec2(-7.793,16.404):i==1?vec2(-7.629,17.782):
        i==2?vec2(-8.328,15.91):vec2(-7.233,16.519);
      vec2 delta=p.xz-source;
      float d=length(delta);
      float travel=fract(time*(.51+.044*float(i))+.37*float(i))*1.374;
      float arc=d-.046-travel;
      float ring=sin(arc*111.)*exp(-96.*arc*arc-2.96*d)*smoothstep(.032,.109,d);
      slope+=.156*delta/max(.027,d)*ring*(1.-smoothstep(.01,.044,pixel));
    }
  }
  // Steep waves leave short, irregular trains of capillary corrugations
  // on the upturned lip. The fine corrugations follow individual parcels.
  float crest=breakingLip(p,gap);
  float run=smoothstep(.064,.52,length(flow.yz));
  float spill=smoothstep(.002,.082,p.y);
  float shelf=1.-smoothstep(.031,.86,abs(gap+.12+.44*(gust.r-.5)));
  float bank=impact*(shelf*spill*(.61+.42*run)+.94*collar(p)*(.28+.72*spill));
  if(!inside){
    float head=1.-smoothstep(.021,.105,p.y);
    bank+=run*(.19+.86*head);
  }
  float air=clamp(.54*crest+.61*flow.w+.48*bank,0.,1.);
  if(impact+air>.01&&footprint<.074){
    vec2 skin=vec2(p.x+.45*p.y,p.z-.57*p.y)-.081*flow.yz+.076*gust.rg;
    float band=log2(max(1.,footprint*620.));
    vec4 detail=textureLod(noiseMap,skin*2.9+time*vec2(.045,-.144),band);
    vec4 fringe=textureLod(noiseMap,skin*1.37+.094*detail.rg-vec2(.09,.124)*time,band-1.);
    float froth=.59*air+.122*impact*(1.-shade);
    vec2 folds=(detail.rg-.5)+.64*(fringe.ag-.5);
    slope+=froth*folds*(1.-smoothstep(.021,.074,footprint));
  }
  if(inside){
    // The water turns up to meet dry ceramic. Fade the capillary lip
    // completely away when the water has overtopped the coping.
    float dry=1.-smoothstep(-.011,.012,p.y);
    slope+=.26*dry*sign(p.xz+vec2(.0,12.5))*exp(-127.*bounds);
  }
  vec3 rain=vec3(0.);
  // Rain only reaches the water through broken lights. The other
  // galleries are still sealed, even at the height of the storm.
  float shower=rainContact(p.xz,breachAge);
  if(pixel<.102&&shower>.0){
    rain=strike(p.xz,.86,.92,pixels)*shower;
#ifndef SMALL
    rain+=strike(p.xz+1.476,1.14,.57,pixels)*shower;
#endif
    slope+=rain.xy;
  }
  vec3 n=normalize(normalize(wetNormal)-vec3(slope.x,0.,slope.y));
  // Restore high-frequency glints and air shadows in the turbulent
  // throat. Orient a geometric normal towards the viewer at grazing.
  if(under)n=-n;
  n=normalize(n+v*max(.0,.017-dot(n,v)));
  vec3 nx=dFdx(n),ny=dFdy(n);
  float variance=dot(nx,nx)+dot(ny,ny);
  float nv=clamp(dot(n,v),0.,1.);
  float eta=under?1.333:1./1.333;
  float reflected=poolFresnel(nv,eta);
  vec3 ray=reflect(-v,n);
  vec3 mirror=reflectedWater(p,ray,under,inside);
  vec3 color=mirror;
  if(reflected<.99999){
    vec2 base=projectWater(waterVP*vec4(p,1.));
    float lengthToProp=distance(farSide(base),p);
    // For a thin overtopping sheet the floor can be closer than a
    // lane float. Preserve just the millimetres touching an obstacle.
    float contact=(!under&&!inside)?1.-smoothstep(.006,.039,lengthToProp):1.-smoothstep(.036,.158,lengthToProp);
    vec3 transmitted=refract(-v,n,eta);
    vec3 through=under?intoAir(p,transmitted,base,contact):intoPool(p,transmitted,inside,base,contact);
    if(!under){
      float facing=1.-nv;
      // Additional unresolved glancing facets expose the skylight.
      reflected+=.064*facing*facing*(1.-reflected)*(1.-shade);
      // An overturned slope sees the next wave instead of the sky.
      mirror=mix(through*.86,mirror,smoothstep(-.077,.084,ray.y));
      // Reduce the transmitted pool light as bubbles scatter it out
      // of the view path. Retain the warm mirror streaks above it.
      float cloudy=.13*storm*(1.-shade)+.42*air;
      vec3 transfer=mix(vec3(.67,.643,.596),vec3(.458,.624,.562),storm);
      through*=mix(vec3(.75),transfer,smoothstep(-.12,.12,gap))*(1.-cloudy);
      if(arcade){
        // The first flush sweeps dirt across the floor. Let the
        // waterline recede from exposed metal, paper and floating fruit.
        float wash=shade*(1.-contact)*smoothstep(.002,.079,p.y);
        through*=mix(vec3(1.),vec3(.49,.59,.62),wash);
      }
      // Thin green light under the crest. The emergency pool lights
      // shine through a shorter path on the face toward the swimmer.
      if(inside){
        vec2 d=vec2(abs(p.x)-2.5,abs(p.z+10.5)-2.5);
        float beacon=1./(1.+.41*dot(d,d));
        float ridge=smoothstep(.0,.14,flow.x)*smoothstep(.09,.52,length(n.xz));
        through+=vec3(.001,.129,.088)*storm*(.097+.62*ridge+.42*crest)*(.16+beacon);
      }
      // Two remaining submerged strips backlight the landing. Their
      // diffuse green return dies out across the adjacent lanes.
      vec2 well=vec2(p.x+.37,abs(p.z+10.5)-1.5);
      float lightPipe=exp(-.21*well.x*well.x-.69*well.y*well.y);
      through+=vec3(.0,.33,.214)*lightPipe*(.56+.44*storm)*(.48+.72*n.y);
      reflected+=.041*facing*(1.-reflected)*(1.-shade);
    }
    color=mix(through,mirror,reflected);
  }
  if(arcade&&!under)color+=arcadeGlints(p,n,v,ray,variance)*shade*smoothstep(.001,.019,p.y);
  if(!under&&shade<1.){
    float g=.000032+.000097*storm+min(.0031,.139*variance);
    vec3 glint=vec3(.0);
    // The mirror already sees the cloud deck and spray. Once the sun
    // has set the last lightning direction is not a permanent source.
    // Only the discharge can excite the broad lobe, through the same
    // aperture that lights the receiving tiles.
    if(storm<1.||flash>.001){
      float shine=solar(n,v,sun,g);
      float spread=solar(n,v,sun,.0048+g);
      vec3 disc=sunPower*min(14.,.48*shine+.022*spread);
      vec3 cloud=vec3(.59,.77,1.)*flash*min(9.,.52*spread);
      glint=(disc+cloud)*skyVisibility(p);
    }
    // After the blackout two globes and the pharmacy cross survive.
    // Their bulbs subtend less than a pixel in the rough mirror.
    if(storm>.001){
      vec3 north=vec3(10.35,3.15,-22.),south=vec3(10.35,3.15,-7.);
      float amber=globe(north-p,n,v,g)*socket(north,1.)+globe(south-p,n,v,g)*socket(south,1.);
      glint+=vec3(3.16,1.27,.32)*min(.96,amber)*storm;
      vec3 neon=vec3(9.25,3.,-40.54)-p;
      float facing=smoothstep(.0,2.,.39*neon.x-.92*neon.z);
      glint+=vec3(.075,6.45,2.56)*min(.43,globe(neon,n,v,g))*storm*facing*socket(neon+p,1.);
    }
    color+=glint*(1.-shade)+rain.z*vec3(.58,.74,.89)*(.43+.69*flash);
  }
  vec4 bubbles=whitewater(p,n,crest,bank,footprint,gust);
  color=mix(color,bubbles.rgb,under?.69*bubbles.a:bubbles.a*(1.-.92*shade));
  result=vec4(clamp(color,vec3(0.),vec3(2048.)),.18);
}
`;function hl(e,t,a,n){const{geometry:p,cells:s}=n??sl(a?7:12),f=new xt,o=new xt,i=new xt,h={...t,waterVP:R(f),waterInv:R(o),waterMirrorInv:R(i)},r=a?`#define SMALL
`:"",c=fl.replace("#include <footprint>",ko).replace("#include <strikes>",Ea).replace("#include <optics>",Ue+`
`+Jn+Mo+pl),u=ge(r+cl.replace("#include <doorway>",ao),r+c,h,{side:xe});u.name="Le Déluge · lame d’eau";const l=new ze(p,u);xo(l,s),Ke(p),l.frustumCulled=!1;function m(v,g,d){const y=v.position,w=bo(y),b=y.y>5.01,k=w||b||t.below.value>.99&&y.x>8.15&&y.y<-.42?y:null;return d||zo(l,g,-1/0,1/0,k,w?wo:b?yo:pa,t.breachAge.value<=1.72)}function x(v,g){f.multiplyMatrices(v.projectionMatrix,v.matrixWorldInverse),o.copy(f).invert(),i.copy(t.mirrorVP.value).invert();const d=e.autoClear;try{e.autoClear=!1,e.setRenderTarget(g),e.render(l,v)}finally{e.autoClear=d}}function z(){u.dispose(),p.dispose()}return{mesh:l,select:m,draw:x,dispose:z,material:u}}const dl=`precision highp float;
precision highp int;
in vec3 position;
uniform sampler2D waveMap;
uniform float time,poolLevel,storm,impact,texelsPerM;
uniform vec3 sun;
out vec2 sourcePx;
out float throughput;

// Band-limit the free surface to the footprint of a shaft reaching
// the floor. The sub-centimetre rain rings are below this footprint.
vec2 opticalSlope(vec2 p,vec4 flow,float energy){
  vec2 q=p+.21*sin(vec2(1.53,.97)*p.yx+.53*time)+.085*flow.yz;
  vec4 kx=vec4(2.73,5.18,-7.157,1.71);
  vec4 kz=vec4(4.08,-2.92,5.31,-8.81);
  vec4 phase=kx*q.x+kz*q.y-sqrt(9.81*sqrt(kx*kx+kz*kz))*time;
  vec4 t=vec4(.022,.0167,.013,.0104)*(.074+energy)*cos(phase);
  vec2 slope=vec2(dot(kx,t),dot(kz,t));

  // Keep the long band of capillaries from water.frag in phase with
  // the surface. Shorter bands only scatter the transmitted beam.
  q=p+.074*sin(p.yx*vec2(3.17,2.34)+vec2(.71,-.55)*time)+.044*flow.yz;
  vec4 a=cos(q.x*vec4(10.7,-13.26,-8.41,15.7)+q.y*vec4(7.9,5.71,-16.5,-12.)
    -time*vec4(11.44,11.89,13.49,13.92));
  vec2 fine=vec2(dot(a,vec4(.804,-.918,-.454,.795)),dot(a,vec4(.595,.395,-.891,-.607)));
  return slope+fine*(.0096+.008*energy);
}

float transmission(float cosine){
  float q=1.-cosine;
  return cosine*(1.-q*q*q*q*q);
}

void main(){
  vec2 extent=vec2(15.,25.);
  vec2 center=vec2(0.,-12.5);
  float depth=3.6+poolLevel;
  vec3 flatRay=refract(-sun,vec3(0.,1.,0.),1./1.333);
  vec2 travel=flatRay.xz*(depth/-flatRay.y);
  vec2 p=position.xy+center-travel;
  // Continue the incident sheet across an edge for diffuse sky fill.
  // Shading on the receiver owns the actual sunlight mask.
  vec2 inside=extent*.5-abs(p-center);
  float margin=min(inside.x,inside.y);
  vec2 uv=(p+vec2(24.5,46.))/vec2(41.,66.);
  vec2 h=1./vec2(textureSize(waveMap,0));
  vec2 x=vec2(h.x,0.),z=vec2(0.,h.y);
  vec4 flow=textureLod(waveMap,uv,0.)*smoothstep(.0,.24,margin);
  vec2 slope=vec2(
    textureLod(waveMap,uv+x,0.).r-textureLod(waveMap,uv-x,0.).r,
    textureLod(waveMap,uv+z,0.).r-textureLod(waveMap,uv-z,0.).r
  )/(2.*h*vec2(41.,66.));
  float energy=clamp(.27*storm+.26*impact+.65*smoothstep(.027,.19,flow.x)
    +.38*flow.w+.34*length(flow.yz),0.,1.);
  slope*=smoothstep(.035,.23,margin);
  slope+=opticalSlope(p,flow,energy);

  // Attenuate extreme slopes in the froth where the transmitted
  // pencil becomes diffuse. This also bounds stretched footprints.
  float scatter=clamp(flow.w+.55*smoothstep(.09,.4,length(slope)),0.,1.);
  slope*=inversesqrt(1.+dot(slope,slope)*103.);
  vec3 n=normalize(vec3(-slope.x,1.,-slope.y));
  vec3 ray=refract(-sun,n,1./1.333);
  vec2 hit=p+ray.xz*((depth+clamp(flow.x,-.26,.26))/-ray.y);
  gl_Position=vec4(2.*(hit-center)/extent,0.,1.);
  sourcePx=position.xy*texelsPerM;
  throughput=(1.-.76*scatter)*transmission(max(0.,dot(n,sun)))/max(.01,transmission(sun.y));
}
`,ul=`
precision highp float;
in vec2 sourcePx;
in float throughput;
out vec4 result;
void main(){
  vec2 a=dFdx(sourcePx),b=dFdy(sourcePx);
  float gain=min(13.,abs(a.x*b.y-b.x*a.y));
  result=vec4(throughput*gain,0.,0.,0.);
}`,vl=`
precision highp float;
in vec2 uv;
uniform sampler2D rawFlux;
uniform float storm,texelsPerM;
out vec4 result;
void main(){
  vec2 d=vec2((.016+.009*storm)*texelsPerM)/vec2(textureSize(rawFlux,0));
  float corners=texture(rawFlux,uv+d).r+texture(rawFlux,uv-d).r
    +texture(rawFlux,uv+vec2(d.x,-d.y)).r+texture(rawFlux,uv-vec2(d.x,-d.y)).r;
  float energy=mix(texture(rawFlux,uv).r,.25*corners,.68+.12*storm);
  // Limit coincident folds smoothly. Preserve the mean and the dark
  // lanes between them without letting one texel flash on a fast crest.
  energy*=1.035;
  float excess=max(0.,energy-5.);
  energy-=excess*excess/(7.+excess);
  result=vec4(mix(energy,1.,.18*storm),0.,0.,1.);
}`;function ml(e,t,a,n){const p=a?9:16,s=a?20:36,f=n??Na(16,26,16*p,26*p);Ke(f);const o=ve(15*s,25*s),i=ve(o.width,o.height);o.texture.name="Déluge · transmitted irradiance",i.texture.name="Déluge · refracted rays";const h=R(s),{waveMap:r,sun:c,time:u,poolLevel:l,storm:m,impact:x}=t;t.fluxMap=R(o.texture);const z=new ze(f,ge(dl,ul,{waveMap:r,sun:c,time:u,poolLevel:l,storm:m,impact:x,texelsPerM:h},{depthWrite:!1,depthTest:!1,side:xe,blending:ft,blendSrc:tt,blendDst:tt,blendEquation:hs}));z.frustumCulled=!1,z.material.name=i.texture.name;const v=jt(vl,{rawFlux:R(i.texture),storm:m,texelsPerM:h});v.material.name=o.texture.name;const g=new na,d=new ds;function y(){const b=e.getRenderTarget(),k=e.autoClear,T=e.getClearAlpha();e.getClearColor(g);try{e.autoClear=!0,e.setClearColor(0,0),e.setRenderTarget(i),e.render(z,d),v.render(e,o)}finally{e.setRenderTarget(b),e.setClearColor(g,T),e.autoClear=k}}function w(){t.fluxMap.value===o.texture&&(t.fluxMap.value=null),z.material.dispose(),f.dispose(),v.material.dispose(),i.dispose(),o.dispose()}return{draw:y,dispose:w,passes:[[i,[z]],[o,[v.mesh]]]}}const gl=`precision highp float;
in vec3 position;
in vec4 source,lipDatum;
uniform mat4 projectionMatrix,viewMatrix;
uniform vec3 cameraPosition;
uniform vec2 pointViewport;
uniform float time,storm,breachAge,flash,poolLevel;
uniform sampler2D cascadeFlow,galleryFlow,flowHistory,waveMap;
uniform vec4 flowCursor;
out vec3 point,bounce;
out vec4 filament,materialCoord,current;
flat out float origin;
#include <gi>

// Roof panel 89 fails at this point in the strike. The pool solver's
// impact clock starts at the strike itself, before the pane gives way.
const float release=.2688;
const float impactTime=1.72;
const float roofFlight=impactTime-release;
const vec2 extraFlight=vec2(1.94,1.985);
const vec2 extraImpact=vec2(6.97,12.81);
const vec2 stairGate=vec2(3.05,4.4);
const vec2 deckGate=vec2(5.,5.55);
const float deckFlight=.983;

vec4 launch(vec2 q){
  vec2 i=floor(q),f=fract(q);
  return textureLod(cascadeFlow,(i+f*f*(3.-2.*f)+.5)/128.,0.)-.5;
}

// Sample the actual release profile at the time the parcel went over
// the lip. At a hard seek the live field supplies any missing history.
vec4 outlet(float z,float lag){
  float v=(z+27.)/24.;
  float samples=flowCursor.w*lag-flowCursor.y;
  vec4 state;
  if(flowCursor.z<.0||samples<=.0){
    state=textureLod(galleryFlow,vec2(.01,v),0.);
  }else{
    float column=flowCursor.x-min(samples,flowCursor.z);
    state=textureLod(flowHistory,vec2(column/float(textureSize(flowHistory,0).x),v),0.);
  }
  return clamp(state,vec4(0.,-4.,-3.,0.),vec4(.19,3.,3.,1.));
}
float discharge(vec4 flow){
  // The front can reach the drain in patches. A temporarily dry part
  // of a sill cannot produce jets or energise downstream splash fans.
  float flux=flow.x*max(0.,.5*sqrt(9.81*flow.x)-flow.y);
  return smoothstep(.001,.012,flow.x)*smoothstep(.0002,.046,flux);
}

// A bore enters at 1.58 m/s, accelerates on the first few risers and
// loses excess energy to churning in the cavities. Integrate the inverse
// celerity along the run, matching hydro's 3.35 s delay to the bottom.
const float comb=10.56;
const float firstLip=1.228;
const float transitTime=3.35;
float stairTransit(float along){
  return .245*along+.518*(1.-exp(-.75*along));
}
// Supercritical flow bridges neighbouring pans. Where a thinner part
// of that surge buckles, the nappe hits a tread sooner and draws air
// into its wake. Share the exact moving departure point with the spray.
vec4 rapid(vec4 flow,vec4 swell,vec4 wave,float pulse,float amount){
  float vein=smoothstep(-.31,.49,swell.w+.54*wave.x+.21*pulse+.096*flow.w);
  float lift=smoothstep(.28,.98,amount*(.51+.46*vein+.22*swell.z+.13*wave.w));
  float span=clamp(.64+.31*lift+.079*vein+.134*swell.z+.11*wave.w,.39,.998);
  float broken=smoothstep(-.11,.36,.83*wave.z+.47*swell.y+.37*wave.y+.13*pulse);
  float aeration=amount*broken*(.38+.48*vein+.33*(1.-lift));
  return vec4(vein,lift,span,aeration);
}

void steps(){
  // Deflected water leaves each tread, then impinges on the next. Resolve
  // the lip and the aerated impact separately from the longer running swell.
  float along=position.y;
  float across=source.y+source.z*position.x;
  float transit=stairTransit(along);
  vec4 supply=outlet(-10.5+across,transit);
  float age=time-transit;
  float arrival=age+transitTime;
  float front=breachAge-transit;
  float pulse=sin(6.73*arrival-across);
  vec4 v=launch(vec2(across*2.8,age*2.87));
  vec4 r=launch(vec2(across*7.9,age*6.17)+v.xy*.53);
  float x=comb-along-.16*sin(6.37*arrival+4.1*across)*smoothstep(10.55,11.56,along);
  float s=position.z;
  float bore=discharge(supply)*smoothstep(stairGate.x,stairGate.y,front);
  vec4 run=rapid(supply,v,r,pulse,bore);
  float speed=1./(.245+.3885*exp(-.75*along));
  // At high discharge the film skims diagonally across the steps.
  // As it dwindles, the water clings to a lip and falls in a tighter
  // parabola. A hydraulic jump rolls back upstream on each receiving pan.
  float channel=run.x,skim=run.y,span=run.z;
  float phase=fract(s);
  float reach=min(1.,phase/span);
  float duration=.368*span/speed;
  float gravity=mix(1.,min(1.,24.525*duration*duration),skim);
  float bridge=skim*(.88-.51*run.w);
  float plunge=mix(reach*(1.-gravity*(1.-reach)),phase,bridge);
  float ridge=abs(phase-span);
  ridge=min(ridge,1.-ridge);
  float crest=(1.-smoothstep(.02,.27+.13*skim,ridge))*smoothstep(.11,.4,s);
  float head=supply.x*clamp(-supply.y/speed,.31,1.12);
  float film=max(.009,head+(.019+.032*channel+.012*pulse+.028*r.y)*bore);
  float churn=run.w*(.17+.83*crest);
  float edge=smoothstep(.78,.995,abs(position.x));
  float depth=mix(supply.x,film+.027*churn+.012*edge*bore,smoothstep(.0,.96,along));
  // The comb and strainer stand 8–13 mm proud of the bed. As a weak
  // front arrives keep it attached to the metal until it clears the
  // teeth. The approach itself retains the solver's exact free surface.
  float hardware=(1.-smoothstep(.59,.76,along))*smoothstep(.0,.063,along);
  depth=max(depth,hardware*(.014+.004*bore));
  float after=1.-smoothstep(10.37,11.91,along);
  float h=5.-.20*(floor(s)+plunge);
  float y=h+depth*after-.13*smoothstep(11.45,11.97,along);
  float z=across+(.071*supply.z+.091*v.x)*smoothstep(0.,1.2,along)*(1.-abs(position.x));
  point=vec3(x,y,-10.5+z);
  filament=vec4(position.x,(along-firstLip)*.1,bore*(.97+.08*channel),after*churn);
  materialCoord=vec4(across,age,supply.w,run.w);
  float slope=-.54348*(1.-gravity+2.*gravity*reach)/span;
  slope=mix(slope*(1.-smoothstep(.91,1.,reach)),-.54348,bridge);
  slope*=smoothstep(.0,.09,s)*(1.-step(25.,s));
  current=vec4(-1.,slope,.093*v.x+.12*supply.z,depth);
}

// Secondary ballistic rolls. At the edge of each step the sheet loses
// energy as it strikes the pan. A small fraction rebounds as froth that
// curls over the following lip while it thins. The lower balcony overflows
// strike the flat deck instead and spread out in low radial fans.
void kick(){
  bool deck=source.z<0.;
  bool bead=position.z>.5;
  float i=max(0.,source.z),seed=source.w;
  float f=position.y,a=position.x;
  float along=firstLip+.368*(i+.89);
  float delay=deck?deckFlight:stairTransit(along);
  float stripe=source.y+i*1.47+seed*2.71;
  float flight=f*(.19+.091*seed);
  vec4 scatter=vec4(0.);
  if(bead){
    // All four corners share the launch instant. A fresh random
    // impulse is drawn only after a particle has finished its arc.
    float id=stripe*8.43+position.z*11.41;
    float period=.417+.097*fract(1.35*id);
    float spin=time/period+fract(id);
    flight=fract(spin)*period;
    scatter=launch(vec2(id,3.81*floor(spin)))+.5;
  }
  float age=time-flight;
  vec4 supply=outlet(deck?source.y:source.y-10.5,delay+flight);
  float front=breachAge-delay-flight;
  vec2 window=deck?deckGate:stairGate;
  float gate=discharge(supply)*smoothstep(window.x,window.y,front);
  vec4 lobes=launch(vec2(source.y*2.8,2.87*(age-delay)));
  vec4 spray=launch(vec2(stripe*15.24+(bead?0.:a),age*9.67));
  float pulse=sin(6.73*(age-delay+transitTime)-source.y);
  float pressure=smoothstep(-.063,.49,lobes.w+.43*spray.y+.22*pulse);
  float base=4.8-.2*i;
  // Move the point of release with the impingement. Once airborne the
  // arc belongs to its own launch, even when the crest has moved on.
  if(!deck){
    vec4 r=launch(vec2(source.y*7.9,(age-delay)*6.17)+lobes.xy*.53);
    vec4 run=rapid(supply,lobes,r,pulse,gate);
    along=firstLip+.368*(i+run.z);
    pressure=run.w*(.72+.41*pressure);
    gate*=smoothstep(.03,.48,pressure);
    base+=min(.082,.49*supply.x+.024*run.x);
  }else{
    vec2 uv=(vec2(8.74,source.y)+vec2(24.5,46.))/vec2(41.,66.);
    vec4 water=textureLod(waveMap,uv,0.);
    base=max(.004,poolLevel+water.r);
    gate*=.38+.62*smoothstep(.012,.29,water.a+pressure*.35);
  }
  if(bead){
    vec2 dir=deck?vec2(cos(seed*6.283185),sin(seed*6.283185)):vec2(-1.,0.);
    vec2 right=vec2(-dir.y,dir.x);
    float crosswind=scatter.z-.5;
    vec2 start=deck?vec2(8.74,source.y):vec2(comb-along,source.y-10.5);
    float lift=(.59+1.34*scatter.x)*(.57+.54*pressure);
    vec2 drift=dir*((deck?1.82:1.31)*scatter.y+.17)+right*crosswind*1.31;
    vec2 p=start+drift*flight+right*(.086*crosswind);
    float y=base+.024+flight*(lift-4.905*flight);
    float lane=abs(p.y+10.5-.9*sign(source.y));
    float bed=deck?base:max(.0,4.8-.2*floor((9.332-p.x)/.368));
    float clear=smoothstep(.0,.051,y-bed)*smoothstep(.0,.032,flight)*(1.-smoothstep(.333,.41,flight));
    if(!deck)clear*=1.-smoothstep(.501,.59,lane);
    // Resolve the short exposure along projected velocity, compensating
    // for the footprint when the droplet becomes smaller than a pixel.
    vec3 v=vec3(drift.x,lift-9.81*flight,drift.y);
    vec3 centre=vec3(p.x,y,p.y);
    vec3 eye=cameraPosition-centre;
    float distanceToEye=max(.001,length(eye));
    eye/=distanceToEye;
    vec3 side=cross(eye,v);
    float speed=max(.001,length(side));
    side/=speed;
    float radius=.0012+.00396*scatter.w*scatter.w;
    float px=distanceToEye*1.48/(pointViewport.y*projectionMatrix[1].y);
    float width=max(radius,px),trail=width+min(.016,speed*.0056);
    float aperture=radius/width;
    vec2 shape=vec2(a,2.*f-1.);
    point=centre+side*shape.x*width+cross(side,eye)*shape.y*trail;
    filament=vec4(shape,gate*clear*aperture*sqrt(radius/trail),pressure);
    materialCoord=vec4(radius,aperture,1.,seed);
    current=vec4(v,2.*radius);
    return;
  }
  float height=.032+.087*pressure+.039*spray.z;
  float radius=(.029+.064*seed+.033*lobes.w)*(.78+.58*f);
  float reach=(.168+.136*pressure+.09*lobes.y)*f;
  float rise=4.*f*(1.-f)*height;
  if(deck){
    vec2 axis=vec2(cos(seed*6.283185),sin(seed*6.283185));
    vec2 p=vec2(8.74,source.y)+axis*(reach*1.96+.056)+vec2(-axis.y,axis.x)*a*radius;
    point=vec3(p.x,base+1.35*rise-.026,p.y);
  }else{
    float x=comb-along-reach+.031*lobes.w;
    float z=source.y+a*radius+f*(.08*spray.x+.13*lobes.z);
    float lane=sign(source.y)*.9;
    float y=base+rise-.17*f*f+.025*spray.w;
    point=vec3(x,y,-10.5+clamp(z,lane-.59,lane+.59));
  }
  filament=vec4(a,f,gate*((deck?.22:.14)+.54*pressure),pressure);
  materialCoord=vec4(stripe+.129*a,age,0.,deck?-1.:seed);
  current=vec4(-1.,1.-2.*f,0.,.016);
}

void freeFall(){
  bool extra=origin>=7.;
  bool east=origin==7.;
  bool roof=origin==0.||extra;
  bool high=origin==6.;
  bool drain=origin==4.||high;
  bool lower=origin==1.||origin==4.;
  bool jet=source.z<0.;
  float pane=floor(source.w);
  float seed=jet&&roof?fract(17.39*source.w):fract(source.w);
  float center=source.y;
  float offset=jet?center:center+position.x*source.z;
  float fraction=position.y;
  float row=step(3.,pane);
  // The side scupper faces east, the other two face down the ridge.
  // Every parcel starts on the metal hem. Fan out only in free flight.
  float opening=lipDatum.x+(east?0.:offset);
  float throat=lipDatum.z+(east?offset:0.);
  float slice=roof?(east?throat+20.75:opening+(extra?3.86:3.1)):offset;
  float landingZ=extra?(east?-20.48+1.05*slice:-5.73):-17.;
  float landingX=extra?(east?2.21:-4.64):-3.;
  float travel=extra?(east?extraFlight.x:extraFlight.y):roofFlight;
  float lip=roof?lipDatum.y+offset*lipDatum.w+.019:
    high?10.04:lower?5.055:10.06;
  float v0=roof?(lip-4.905*travel*travel)/travel:.28;
  float flight=(sqrt(v0*v0+19.62*(lip+.83))-v0)/9.81;
  float t=fraction*flight;
  float toSurface=roof?travel:(sqrt(v0*v0+19.62*lip)-v0)/9.81;
  vec4 supply=vec4(0.);
  if(lower){
    supply=outlet(-16.8+slice,t);
    lip=5.+max(.004,supply.x);
  }
  float released=time-t;
  float arrival=released+toSurface;
  float front=breachAge-t+toSurface;
  float parcel=slice+origin*7.3+pane*2.96;
  // Only low spatial frequencies change a stream's centre of mass.
  // Faster eddies stretch and thin its skin without shaking the chute.
  vec4 lift=launch(vec2(parcel*1.42,released*1.9));
  vec4 shear=launch(vec2(parcel*4.4,released*4.71)+.38*lift.xy);
  vec4 split=launch(vec2(parcel*10.81,released*10.4)+.58*shear.xy);
  float pressure=lift.z+.52*shear.z+.23*split.x;
  vec2 window=high?vec2(5.9,7.35):drain?deckGate:lower?vec2(2.9,4.3):vec2(1.3,2.75);
  float surge=roof?smoothstep(impactTime,2.82,front):
    smoothstep(window.x,window.y,breachAge-t);
  // The upper tray is fed directly by the broken rain main. On the
  // tiled floor below, the wet front can reach only a portion of the
  // lip at a time. Retain the actual outgoing flux and lateral impulse.
  if(lower)surge*=discharge(supply);
  float roll=roof?.6*sin(4.31*arrival+.62*slice)+.4*sin(6.73*arrival-.88*slice):
    sin(6.67*arrival+slice);
  float run=surge*(.89+.16*roll);
  if(!roof&&!lower)run*=.89+.11*sin(2.7*arrival+1.8*slice);
  if(high)run*=.19+.81*smoothstep(-.37,.65,sin(1.37*arrival+slice)+lift.x);
  float y=lip-t*(v0+4.905*t);
  float walk=(.31*lift.x+.123*shear.x+.026*split.x)*t;
  float wobble=(.32*lift.y+.122*shear.y+.033*split.y)*t;
  // A broad weir is tessellated in sections. Adjacent vertices on
  // either side of a join must describe exactly the same trajectory.
  float drift=jet?seed-.5:.48*lift.w+.25*shear.w;
  float speed=roof?(landingZ-throat)/travel:
    drain?1.79/toSurface+.27*drift:4.03/toSurface+(lower?.59:.73)*drift;
  vec2 sweep=vec2(0.);
  float shed=0.;
  // For a given launch, carry the moving impulse line of hydro.wgsl
  // backwards by its flight time. A pulse of water now follows its
  // own trajectory all the way to the core of the corresponding boil.
  if(roof){
    float knot=sin(3.7*arrival+2.8*slice+.65*sin(5.1*slice-8.*arrival));
    float u=min(1.,t/travel);
    // Coherent pressure bulges leave the scupper and lengthen with
    // gravity. Relative motion splits one curtain into lobes, whose
    // delay increases downstream. No texture orbits the falling sheet.
    float gust=sin(1.61*released+row)+.45*sin(4.43*released+.79*slice);
    float billow=sin(4.2*released+2.27*slice+lift.x*1.7);
    float peel=.53*sin(2.19*released+pane*4.24)+.74*lift.z+.31*shear.z;
    float bow=4.*u*(1.-u);
    float fold=bow*(.43*billow+.23*gust+.19*peel)+u*(.24*knot+.2*sin(4.15*arrival+.92*slice));
    float side=bow*(.21*gust+.25*peel)+u*(jet&&extra?.44:.23)*peel;
    walk+=east?fold:side;
    wobble+=east?side:fold;
    pressure+=.37*roll+.28*gust+.21*split.w+.26*billow;
    if(origin==0.){
      // The header is divided by two ribs. Once clear of them the
      // nappe relaxes sideways and the neighbouring lobes overlap.
      // Keep the centre of each pulse on the moving hydro line.
      float skirt=.38+.09*gust+.13*shear.w;
      float spread=offset*skirt;
      walk+=u*spread;
      sweep=vec2(walk,wobble)/max(.001,t)
           -4.*u/travel*vec2(.21*gust+.25*peel,.43*billow+.23*gust+.19*peel);
      if(jet){
        // An atomised packet follows its parent until the neck fails.
        // Both displacement and relative speed start at zero there.
        float fork=.095+.42*fract(71.3*seed)+.12*shear.y;
        shed=max(0.,(u-fork)/(1.-fork));
        vec2 splitOff=vec2(sin(41.3*seed),cos(58.6*seed))+.38*split.wy;
        splitOff*=seed<.36?.39:.54+.61*fract(15.71*seed);
        walk+=splitOff.x*shed*shed;
        wobble+=splitOff.y*shed*shed;
        sweep+=2.*shed*splitOff/(travel*(1.-fork));
      }
    }
    if(extra){
      float onset=east?extraImpact.x:extraImpact.y;
      float magnitude=east?.92:.74;
      float phase=(east?1.63:1.33)*arrival+(east?1.44:4.12);
      float head=.5+.36*sin(phase)+.24*sin(phase*2.48+.34*slice);
      run=magnitude*smoothstep(onset,onset+.32,front)*
        (.29+.71*smoothstep(.15,.8,head))*(.89+.21*roll);
      pressure+=.4*head-.12;
    }
  }else{
    float knot=sin(5.34*arrival-3.63*slice);
    wobble-=fraction*(.21*knot+.11*sin(12.7*arrival+slice));
    pressure+=.24*roll;
    if(lower){
      walk+=t*clamp(.27*supply.z,-.26,.26);
      pressure+=.31*supply.w+.13*clamp(-supply.y-1.,-.8,1.);
    }
    if(drain){
      wobble*=.33;
      walk*=.64;
    }
  }
  if(jet&&origin!=0.){
    float blown=roof?.45*step(.71,seed):.062;
    walk+=t*fraction*((.18+blown)*sin(seed*39.1)+.12*shear.w);
    wobble+=t*fraction*(.56*drift+.16*shear.z);
  }
  vec3 horizontal=roof?vec3((landingX+(east?0.:slice*1.22)-opening)/travel,0.,speed):vec3(-speed,0.,0.);
  // The metal tray and coping end at this exact x. Nothing extends
  // backwards across the passage to the windows behind the outlets.
  point=roof?vec3(opening+walk,y,throat+wobble):
    vec3(10.53+wobble,y,-16.8+slice+walk);
  point+=horizontal*t;
  vec3 velocity=horizontal-vec3(0.,v0+9.81*t,0.);
  velocity.xz+=sweep;
  // Conservation of volume. As the falling stream accelerates its
  // cross section falls inversely with speed. A sheet takes the loss
  // in thickness, a free jet takes the square root in radius.
  float stretch=length(vec2(speed,v0))/length(velocity);
  float thickness=roof?(.188+.086*roll+.062*pressure)*(extra?.62:1.):drain?.043:.081;
  if(lower)thickness=supply.x*clamp(-supply.y/speed,.19,1.);
  current=vec4(velocity,stretch*max(.009,thickness));
  if(jet){
    float neck=smoothstep(-.49,.53,pressure+.59*split.z);
    float radius=-source.z*sqrt(stretch)*(.16+1.4*neck)*(.44+.68*run);
    vec3 axis=cross(point-cameraPosition,velocity);
    float px=length(point-cameraPosition)*1.65/(pointViewport.y*projectionMatrix[1].y);
    if(origin==0.){
      // Reuse the narrow strips as wind-sheared packets. Their width
      // represents the dispersed plume, not a solid cylinder of water.
      float wake=smoothstep(.0,.19,shed);
      run*=wake;
      radius=seed<.36?max(.009,radius)*1.52:
        (.018+.094*shed+.018*neck)*(.74+.54*fract(23.33*seed));
    }
    float width=max(radius,px);
    point+=axis*inversesqrt(max(.00001,dot(axis,axis)))*width*position.x*smoothstep(.0,.025,fraction);
    run*=min(1.,1.29*radius/max(.0001,width));
    current.w=2.*radius;
  }
  float across=roof||drain||jet?position.x:slice/1.8;
  filament=vec4(across,fraction,run,pressure);
  materialCoord=vec4(parcel,released,jet?1.:0.,seed);
}

void main(){
  gl_Position=vec4(3.,3.,3.,1.);
  if(breachAge<=release)return;
  origin=source.x;
  // These conditions are constant across a whole instance. Do not
  // spend the storm's opening seconds shading the later breakages.
  if(origin==7.&&breachAge<=extraImpact.x-extraFlight.x)return;
  if(origin==8.&&breachAge<=extraImpact.y-extraFlight.y)return;
  if(origin==4.&&breachAge<=deckGate.x)return;
  if(origin==6.&&breachAge<=5.9)return;
  if(origin==5.&&source.z<0.&&breachAge<=deckGate.x+deckFlight)return;
  if(origin==3.)steps();else if(origin==5.)kick();else freeFall();
  bounce=filament.z>.001?delugeGI(point,vec3(0.,1.,0.),storm,flash):vec3(0.);
  gl_Position=projectionMatrix*viewMatrix*vec4(point,1.);
}
`,xl=`precision highp float;
in vec3 point,bounce;
in vec4 filament,materialCoord,current;
flat in float origin;
uniform float flash,poolLevel;
uniform vec3 cameraPosition,sun,sunPower;
uniform vec4 lineB,fault;
uniform sampler2D cascadeFlow;
#ifdef REFLECTED
uniform float clipSurface;
#else
uniform float beam;
uniform vec3 aim;
uniform sampler2D throughMap,throughDepth,landingMap;
uniform mat4 viewMatrix,projectionMatrix,landingVP;
#ifndef COMPACT
#include <gi>
#endif
#endif
out vec4 result;

// The y coordinate is the time of release. A vein grows longer and
// narrower as gravity accelerates the sheet. Keep a short shutter in
// the release direction, even where the projected film becomes edge-on.
vec4 flow(vec2 p,float hz){
  vec2 dx=dFdx(p),dy=dFdy(p);
  dy.y=max(abs(dy.y),hz*.013);
  return textureGrad(cascadeFlow,p/128.,dx/128.,dy/128.)-.5;
}

// The long-wave field is continuous at texel boundaries. Keep the
// derivatives of the unwarped footprint for stable minification.
vec4 pulse(vec2 p){
  vec2 f=fract(p);
  vec2 st=floor(p)+f*f*(3.-2.*f)+.5;
  return textureGrad(cascadeFlow,st/128.,dFdx(p)/128.,dFdy(p)/128.)-.5;
}

vec3 unit(vec3 v){
  return v*inversesqrt(max(dot(v,v),1.e-18));
}

// The brightest reflections are the exposed sky and the two globes
// still lit after the trip. Resolve the balcony lip above the stream,
// so a curl only catches a skylight when it turns towards the vault.
vec3 vault(vec3 p,vec3 ray){
  float d=max(0.,11.25-p.y)/max(.001,ray.y);
  vec2 hit=abs(p.xz+ray.xz*d+vec2(4.,15.5));
  float open=smoothstep(.01,.16,ray.y)*
    (1.-smoothstep(.91,1.02,max(hit.x/14.5,hit.y/24.5)));
  vec3 sky=vec3(.076,.114,.17)+vec3(.71,.94,1.43)*flash;
  vec3 hall=vec3(.004,.007,.013)+.27*bounce;
  return mix(hall,sky,open)+vec3(.006,.039,.034)*max(0.,-ray.y)/(1.+max(0.,p.y));
}

// The surface in front of a surviving globe resolves it as a narrow
// orange streak. The physical diameter bounds the highlight up close.
float globe(vec3 p,vec3 ray,float y,float z,float power){
  vec3 socket=vec3(10.35,y,z);
  vec3 delta=socket-p;
  float range=max(.04,dot(delta,delta));
  float rough=.006+.026/range;
  float error=1.-min(1.,dot(ray,delta*inversesqrt(range)));
  float weight=rough/(rough+error);
  vec3 offset=fault.xyz-socket;
  float watts=max(.0,power+fault.w*(1.-smoothstep(.11,1.4,dot(offset,offset))));
  return watts*weight*weight/(.18+range*rough);
}

// Match the six pairs of little amber position lights in each machine.
// Trace to the nearest point along the strip. A ripple only catches
// the lens when it looks up under the edge of the handrail.
vec3 stairMarker(vec3 ray){
  if(point.x<.52||point.x>9.33)return vec3(0.);
  float track=point.z< -10.5?-11.4:-9.6;
  float x=1.204+1.472*clamp(round((point.x-1.204)/1.472),0.,5.);
  vec3 light=vec3(x,(x-.5)*(5./9.2)+.184,track+.588*sign(ray.z));
  vec3 axis=vec3(.878854,.477513,0.);
  vec3 delta=light-point;
  vec3 side=axis-ray*dot(ray,axis);
  delta-=axis*clamp(dot(side,delta)/max(.01,dot(side,side)),-.0705,.0705);
  float reach=max(.0,dot(ray,delta));
  vec3 miss=delta-reach*ray;
  float blur=.00028+.011*reach*reach;
  float lobe=blur/(blur+dot(miss,miss));
  float power=lobe*lobe*smoothstep(.0,.04,reach)/(1.+28.*reach*reach);
  return vec3(4.12,2.01,.61)*power;
}

#ifndef REFLECTED
vec3 torch(vec3 eye,float range2){
  if(beam<=0.)return vec3(0.);
  float axis=clamp(-dot(eye,aim),0.,1.);
  float reach=.83*smoothstep(.81,.97,axis)+2.15*pow(axis,83.);
  return vec3(1.14,1.06,.95)*(beam*reach/(.35+.16*range2));
}

// At the head of the flight the water is still in the plane of
// the flooded terrazzo. Carry exactly the same rolling reflection
// over the comb, including the incoming jets and traffic lenses.
vec3 landing(vec3 fallback,vec3 N,vec3 R){
  if(point.x<9.09||cameraPosition.y<=5.01)return fallback;
  vec4 clip=landingVP*vec4(point.x,10.-point.y,point.z,1.);
  vec2 q=.5+.5*clip.xy/max(.01,clip.w);
  vec2 shift=(N.xz+.27*N.zx)*vec2(.137,.203);
  vec2 border=min(q+shift,1.-q-shift);
  vec2 uv=q+shift*smoothstep(.0,.038,min(border.x,border.y));
  float coverage=smoothstep(.0,.038,min(min(q.x,q.y),1.-max(q.x,q.y)));
  float weight=coverage*smoothstep(9.09,9.95,point.x);
  vec3 room=textureLod(landingMap,uv,.54).rgb;
  // The traffic lenses are smaller than the mirror's pixel footprint.
  // Resolve the lens on the facing cheek just as in the upper gallery.
  float track=point.z< -10.5?-11.4:-9.6;
  vec3 end=vec3(10.262,5.127,track+.704*sign(R.z))-point;
  float reach=max(0.,dot(end,R));
  vec3 miss=end-R*reach;
  float haze=.0046+(.002+.009*materialCoord.z)*reach*reach;
  float lamp=haze/(haze+dot(miss,miss));
  vec3 signal=track< -10.5?vec3(.26,5.5,2.54):vec3(5.9,.51,.032);
  room+=signal*(lamp*lamp/(1.+6.4*haze))*smoothstep(10.24,10.32,point.x);
  float open=1.-smoothstep(10.,10.84,point.x+sun.x*4.42/max(.05,sun.y));
  room+=sunPower*open*pow(max(.0,dot(R,sun)),164.);
  return mix(fallback,room,weight);
}

// Trace a ray into the actual stepped bed. When viewed from below it
// usually strikes the vertical riser. Viewed from above, a fast sheet
// can span an entire air pocket before the ray meets a horizontal pan.
float stairPath(vec3 ray){
  float pan=clamp(ceil((9.332-point.x)/.368),0.,25.);
  float base=5.-.2*pan;
  float bottom=max(.0,point.y-base)/max(.025,-ray.y);
  float edge=9.332-.368*pan;
  if(ray.x>.01&&pan>.5){
    float wall=(edge+.368-point.x)/ray.x;
    if(point.y+ray.y*wall<base+.2)bottom=min(bottom,wall);
  }else if(ray.x<-.01&&pan<24.5){
    float lip=(edge-point.x)/ray.x;
    if(lip<bottom)bottom+=.2/max(.025,-ray.y);
  }
  return clamp(bottom,.003,.29);
}

vec3 behind(vec3 inside,vec3 outside,float distanceInWater){
  // Trace both faces of a thin sheet. Parallel faces displace the scene
  // almost imperceptibly. Different slopes on the back face turn the
  // emerging ray and lens the hot window strips into long caustic lines.
  vec2 uv=gl_FragCoord.xy/vec2(textureSize(throughMap,0));
  float z=textureLod(throughDepth,uv,0.).r;
  float depth=projectionMatrix[3].z/min(-.00001,2.*z-1.+projectionMatrix[2].z);
  float gap=max(0.,depth-1./gl_FragCoord.w);
  float travel=min(gap,distanceInWater);
  vec3 target=point+inside*travel+outside*min(1.94,max(0.,gap-travel));
  vec4 clip=projectionMatrix*viewMatrix*vec4(target,1.);
  vec2 tap=.5+.5*clip.xy/max(.01,clip.w);
  vec2 border=min(tap,1.-tap);
  float weight=smoothstep(.001,.031,min(border.x,border.y));
  // A bent ray may land on the wrong side of a railing. Fall back to
  // the straight ray there, avoiding a black or inverted silhouette.
  tap=mix(uv,tap,weight);
  float hit=textureLod(throughDepth,tap,0.).r;
  if(hit<gl_FragCoord.z)tap=uv;
  vec3 colour=textureLod(throughMap,tap,0.).rgb;
  return min(colour,vec3(7.))*exp(-vec3(.92,.26,.154)*travel);
}
#endif

// The detached tips of the fans are tiny lenses. Keep a highlight
// on the sky-facing side and the reflected hall around the outline,
// softening both as the projected drop falls below a pixel.
vec4 droplet(float amount){
  vec2 q=filament.xy;
  float radius2=dot(q,q);
  if(radius2>=1.)discard;
  vec3 view=cameraPosition-point;
  vec3 eye=unit(view);
  vec3 side=unit(cross(eye,current.xyz));
  float z=sqrt(max(.0,1.-radius2));
  vec3 normal=eye*z+side*q.x+cross(side,eye)*q.y;
  vec3 ray=reflect(-eye,normal);
  float rim=smoothstep(.42,.88,radius2);
  float weight=materialCoord.y;
  float hot=pow(max(.0,dot(ray,vec3(.318,.83,-.458))),22.);
  vec3 daylight=vec3(.143,.17,.23)+vec3(.51,.72,1.13)*flash+.46*bounce;
  vec3 glint=daylight*(.29+.37*filament.w);
  vec3 surface=vault(point,ray)+daylight*(.078+.36*rim+3.1*hot);
#ifndef REFLECTED
  surface+=torch(eye,dot(view,view))*(.028+.13*rim+.44*hot);
  if(weight>.84){
    vec3 inside=refract(-eye,normal,.7502);
    vec3 back=unit(-normal+2.*dot(inside,normal)*inside);
    vec3 scene=behind(inside,refract(inside,back,1.333),current.w);
    surface+=.54*(1.-rim)*scene;
  }
#endif
  float halo=amount*smoothstep(.12,.49,length(view))*(1.-smoothstep(.62,1.,radius2));
  return vec4(mix(glint,surface,weight),min(.87,halo));
}

// Ripples distort the suspended bubbles, but the projected area of
// each bubble is set by the falling parcel. Computing the mip level
// from the distorted coordinates would blur the entire boiling edge.
vec4 bubbles(vec2 p,vec2 carrier,float shutter){
  vec2 dx=dFdx(carrier),dy=dFdy(carrier);
  dy.y=max(shutter,abs(dy.y));
  return textureGrad(cascadeFlow,p/128.,dx/128.,dy/128.)-.5;
}

// The broken ridge has a twenty metre drop. The stream accelerates
// from 7 to 21 m/s, so even a short-lived eddy stretches considerably.
// Keep the birth time of the water as its coordinate. Break up the
// stretching folds with smaller cells at a progressively shorter scale.
vec4 ridgeFall(vec3 face,float height,vec3 dx,vec3 dy){
  vec3 view=cameraPosition-point;
  vec3 V=unit(view);
  float gate=filament.z*smoothstep(-.47,.04,height)*smoothstep(.04,.44,length(view));
  float fall=filament.y;
  bool jet=materialCoord.z>.5;
  vec2 q=materialCoord.xy;
  float crossFlow=filament.x;
  float edge=abs(crossFlow);
  float pressure=clamp(filament.w,-1.,1.);
  float lightSide=clamp(-dot(V,sun),.0,1.);
  float outer=smoothstep(.44,2.37,abs(point.x+3.));
  float lift=1.-smoothstep(.05,4.9,height);
  // Sky entering through the missing panes lights the bubbles. The
  // underside takes colour from the pool. A flash lights the thinner
  // shoulders more strongly than the optically dense centre.
  vec3 sky=vec3(.157,.179,.197)+.38*min(bounce,vec3(.37));
  sky+=min(.054*sunPower,vec3(.59))+vec3(.235,.291,.4)*flash;
  sky*=.94+.32*pow(lightSide,5.);
  vec3 lower=vec3(.005,.064,.057)*lift;
#ifndef REFLECTED
  if(beam>0.)sky+=.128*torch(V,dot(view,view));
#endif

  if(jet){
    // A detached packet has a dense ligament, a misty envelope and
    // pinpoints of unresolved spray. Give it a finite length. Keep the
    // energy of the smaller droplets as the shutter spreads their image.
    float seed=materialCoord.w;
    q.x+=seed*47.83;
    vec4 bud=pulse(vec2(q.x,14.48*q.y));
    vec2 parcel=q+vec2(.5*current.w*crossFlow,0.);
    vec2 uv=parcel+vec2(.13,.004)*bud.yx;
    vec4 part=flow(uv*vec2(9.2,45.),45.);
    vec4 drop=bubbles(uv*vec2(39.4,157.)+.62*part.xy,parcel*vec2(39.4,157.),.92);
    float spread=smoothstep(.26,.81,fall);
    float fog=step(.36,seed);
    float tear=bud.x+.62*part.z+.26*drop.z+.27*pressure;
    float neck=smoothstep(-.3,.37,tear);
    float r=abs(crossFlow+.44*bud.z+.23*part.y);
    float cover=1.-smoothstep(.05,.24+.68*neck+.15*fog,r);
    float speck=smoothstep(.08,.39,.47*part.x+drop.y+.48*drop.x);
    float clear=1.-smoothstep(.69,1.,edge);
    float tail=mix(.57,.21,fog)*(1.-.39*spread)+speck*(.29+.63*fog);
    float alpha=gate*clear*cover*neck*tail;
    float hot=smoothstep(.09,.56,.66*drop.z+.59*part.y+.59*bud.w);
    vec3 colour=sky*(.5+.25*outer+.36*part.x+.41*speck+.93*hot*hot)+lower;
    return vec4(colour,min(.83,alpha));
  }

  // Relative slip between broad surges turns the free sheet over.
  // The smaller fields follow this rotation instead of aligning into
  // parallel fibres running all the way down the fall.
  vec4 swell=pulse(vec2(1.65*q.x-.76*q.y,6.48*q.y+.45*q.x));
  vec2 shift=vec2(.182,.028)*swell.xy;
  vec2 a=q+shift;
  vec4 roll=pulse(vec2(4.07*a.x+3.18*a.y,19.4*a.y-1.34*a.x));
  vec2 turn=vec2(roll.z*swell.x-roll.w*swell.y,roll.z*swell.y+roll.w*swell.x);
  vec2 b=a+vec2(.086,.012)*(roll.xy+1.25*turn);
  vec4 boil=flow(vec2(9.6*b.x-5.73*b.y,41.62*b.y+3.78*b.x),41.62);
  vec2 c=b+vec2(.037,.004)*(boil.zw+.45*roll.yx);
  vec4 grain=bubbles(vec2(25.6*c.x+17.2*c.y,91.4*c.y-6.9*c.x),q*vec2(25.6,91.4),.77);
  vec4 beads=bubbles(vec2(61.7*c.x-24.*c.y,233.*c.y+16.4*c.x)+.56*grain.zw,q*vec2(61.7,233.),1.18);
  float part=smoothstep(.035,.29,fall);
  float churn=smoothstep(.14,.8,fall+.11*roll.z+.12*boil.x);
  float arm=abs(crossFlow+part*(.23*swell.z+.19*roll.w+.16*boil.z+.11*grain.w));
  float width=.992+part*(.19*swell.w+.136*roll.y+.1*pressure-.027);
  float coverage=1.-smoothstep(width-.059-.16*churn,width+.015,arm);
  coverage*=1.-smoothstep(.88,1.,edge);
  float strain=.62*swell.w+.68*roll.x+.48*boil.x+.24*grain.x+.22*pressure;
  float fill=.49+part*(strain-.34*arm*arm)-.061*churn;
  float mass=smoothstep(-.19,.61,fill);
  float fringe=smoothstep(.55,.99,arm);
  float crack=.91*boil.y+.78*grain.z+.65*beads.z+.42*roll.y;
  float lace=smoothstep(-.22,.39,crack);
  float spray=(1.-mass)*smoothstep(-.51,.063,fill)*churn;
  float alpha=gate*coverage*(.96*mass+spray*(.18+.61*lace));
  float h=current.w*clamp(.43+.94*mass+.49*strain+.34*boil.z,.19,1.89);
  vec2 dh=vec2(dFdx(h),dFdy(h));
  if(alpha<.002)discard;
  vec3 T=unit(current.xyz);
  vec3 B=unit(cross(T,face));
  vec3 N=face*sign(dot(face,V));
  vec3 slope=B*(.28*roll.y+.47*boil.w+.41*grain.z)+T*(.21*roll.w+.39*boil.y+.53*grain.y);
  vec3 bump=unit(cross(dx+N*dh.x*.24,dy+N*dh.y*.24));
  N=unit(N+bump*sign(dot(bump,N))*.48+slope);
  N=unit(N+V*max(0.,.064-dot(V,N)));
  vec3 R=reflect(-V,N);
  float cosine=clamp(dot(V,N),.0,1.);
  float F=.0204+.9796*pow(1.-cosine,5.);
  // The inner sheet retains long air pockets while the torn outer
  // folds whiten. As air is entrained the extinction rises faster
  // than the ballistic film thins. A dense lobe shadows itself.
  float froth=smoothstep(-.25,.54,.76*roll.z+.51*swell.y+.43*boil.w+.39*grain.x+.39*crack);
  float air=.024+part*(.15+.21*fringe)+churn*(.47+.34*froth);
  float path=h/max(.58,cosine);
  float tau=path*(.67+air*(5.6+15.*froth+6.8*lace));
  float transfer=exp(-tau);
  float shade=.44+.23*outer+.16*fringe+.27*froth+.19*grain.x;
  float silver=smoothstep(.27,.93,R.y+.39*beads.z+.52*grain.z);
  float glint=smoothstep(.22,.58,.65*beads.y+.79*grain.w+.51*boil.x);
  vec3 scattered=sky*shade*(.52+.48*lace+.28*boil.z+.37*silver+.24*beads.y)+lower;
  vec3 reflected=vault(point,R);
  float direct=0.;
#ifndef REFLECTED
  // Preserve a clear, optically active head. Refraction loses its
  // long glassy streaks as the back face disintegrates into spray.
  vec3 inside=refract(-V,N,.7502);
  vec3 back=unit(N+.17*slope+B*(.1*boil.y+.14*grain.y));
  vec3 exitRay=refract(inside,back,1.333);
  if(dot(exitRay,exitRay)<.1)exitRay=-V;
  vec3 seen=behind(inside,mix(-V,exitRay,.19+.72*transfer),path);
  float specular=min(.69,1.45*F);
  // The opaque refraction target has no pool surface. Looking down
  // from the gallery, preserve the rendered wave surface beneath the
  // sheet so the tiles on the basin floor stay underwater.
  vec2 at=point.xz-V.xz*max(.0,height)/max(.001,V.y);
  vec2 margin=vec2(7.5,12.5)-abs(at+vec2(.0,12.5));
  float basin=smoothstep(-.5,.18,min(margin.x,margin.y))*smoothstep(.0,.068,V.y);
  direct=basin*(1.-specular)*.946;
  vec3 clear=seen*(1.-specular-direct)+reflected*specular;
#else
  vec3 clear=reflected*F;
  alpha*=.89-.51*transfer;
#endif
  float transmittance=transfer*(1.-.63*spray);
  vec3 colour=mix(scattered,clear,transmittance);
  colour+=sky*(.17*silver*lace*air+glint*glint*(.21+.73*silver+.44*spray));
  float opacity=1.-direct*transmittance;
  return vec4(min(colour/opacity,vec3(9.)),min(.94,alpha*opacity));
}

void main(){
  float height=point.y-poolLevel,amount=filament.z;
  vec3 dx=dFdx(point),dy=dFdy(point);
  vec3 face=unit(cross(dx,dy));
#ifdef REFLECTED
  if(point.y<clipSurface)discard;
#endif
  if(amount<.002||height<-.66)discard;
  if(origin==0.){
    result=ridgeFall(face,height,dx,dy);
    return;
  }
  bool steps=origin==3.;
  bool kick=origin==5.;
  if(kick&&materialCoord.z>.5){
    result=droplet(amount);
    return;
  }
  bool roof=origin==0.||origin>=7.;
  bool fall=!steps&&!kick;
  bool jet=fall&&materialCoord.z>.5;
  float progress=filament.y,drop=max(0.,progress);
  float edge=abs(filament.x);
  vec2 q=materialCoord.xy;
  // Follow one parcel through all scales. Rotate and shear the release
  // field across the lip so the folds separate, roll over and rejoin.
  // No noise in this frame is scrolled independently in world space.
  vec4 surge=vec4(0.),fold,vein,thread,bead;
  if(fall){
    surge=pulse(vec2(1.77*q.x+.13*q.y,4.71*q.y-.38*q.x));
    vec2 eddy=q+vec2(.29,.047)*surge.yx;
    fold=pulse(vec2(4.17*eddy.x-.67*eddy.y,9.41*eddy.y+.86*eddy.x));
    vec2 roll=vec2(surge.z*fold.x-surge.w*fold.y,surge.w*fold.x+surge.z*fold.y);
    q+=vec2(.23,.038)*(surge.yx+.74*fold.zw+1.29*roll);
    vein=flow(q*vec2(9.64,16.78)+.69*fold.xy,16.78);
    thread=flow(q*vec2(24.5,28.6)+.96*vein.yx+.61*fold.zw,28.6);
    bead=flow(q*vec2(61.87,46.3)+1.24*thread.xw+.89*vein.yz,46.3);
  }else{
    // Time is the longitudinal coordinate here too. The current travels
    // about four metres per second between noses, so the larger swells
    // are close to round. Only the fine ripples trail into streaks.
    fold=flow(q*vec2(2.8,9.2),9.2);
    q+=vec2(.117,.028)*fold.xy*(.68+drop);
    vein=flow(q*vec2(9.47,26.7)+.43*fold.zw,26.7);
    thread=flow(q*vec2(28.93,47.9)+.95*vein.xw+.61*fold.zx,47.9);
    bead=flow(q*vec2(77.58,74.4)+1.24*thread.yz+.91*vein.zw,74.4);
  }
#ifndef COMPACT
  vec4 drops=flow(q*vec2(154.14,62.)+1.86*bead.zw+2.11*thread.xy,62.);
  bead+=.63*drops;
#endif
  float channel=.49*fold.z+.57*vein.z+.29*thread.y+.17*bead.z;
  float grain=.72*thread.w+.71*bead.x;
  float warp=filament.x+.17*vein.y+.104*thread.z+.083*bead.y;
  float coverage=1.-smoothstep(.63,1.01,abs(warp));
  float tide=smoothstep(-.47,.024,height);
  float gate=amount*tide*smoothstep(.03,.38,distance(point,cameraPosition));
  float fill,air,filigree;
  float bulk=0.,curl=0.,shoulder=0.,plume=0.;
  if(steps){
    // A clear film crosses the flat landing. Each impingement draws
    // bubbles into its leading fold, leaving a broken fan downstream.
    // Foamy water from the approach drains clears over the first pans.
    float wash=smoothstep(-.086,.034,progress);
    float strike=clamp(filament.w,0.,1.);
    float boils=materialCoord.z*(1.-smoothstep(.0,.43,drop));
    float cavity=.67*vein.w+.57*thread.y+.45*bead.w;
    // The compact upper film must never break into detached white
    // flecks. On the steeper run, let each impact shed a trailing
    // patch of small bubbles moving with the released water.
    float wake=materialCoord.w*wash;
    float lacework=smoothstep(-.17,.44,cavity+.36*grain+.24*fold.y);
    float churn=clamp(.69*strike+.37*wake+.48*boils,0.,1.);
    coverage=1.-smoothstep(.969,1.,edge);
    fill=.46+.26*channel+.12*strike-.12*edge*edge;
    bulk=smoothstep(.009,.092,current.w);
    air=.054+.074*bulk+.089*wash*lacework;
    air+=churn*(.13+.54*lacework+.19*grain);
    filigree=churn*lacework*(.4+.52*thread.z);
    curl=.68*fold.z+.36*vein.y;
  }else if(kick){
    float arc=4.*drop*(1.-drop);
    // The rebound starts as a broad tongue and tears into individual
    // beads in flight. Retain the darker translucent core at its root.
    float breakup=smoothstep(.11,.62,drop);
    float beads=.76*thread.x+.91*bead.y+.44*bead.w;
    fill=.19+channel+.17*filament.w-.27*edge+breakup*(beads-.36);
    air=.08+.46*smoothstep(-.011,.61,channel+.44*grain+.31*breakup);
    filigree=arc*(.18+.48*air);
    gate*=smoothstep(.0,.1,drop)*(1.-smoothstep(.74,.98,drop));
  }else{
    // Thickness varies on the scale of whole surges. Thin spots open
    // into holes and curl back, collecting the water at their edges.
    float pressure=clamp(filament.w,-1.,1.);
    float roll=.55*surge.z+.39*fold.w+.22*pressure;
    float neck=.51*fold.y+.43*vein.z+.28*thread.y+.17*bead.z;
    float foldback=fold.x+.46*vein.x+.21*thread.w;
    curl=foldback+.46*surge.w;
    // The crest initially rolls over in one piece. Shear corrugates
    // it into wide pockets as it accelerates. This field travels with
    // the launch, including the fluid that rims a widening hole.
    float flight=smoothstep(.13,.78,drop);
    vec4 pocket=pulse(vec2(5.72*q.x+2.4*q.y,19.21*q.y-1.61*q.x)+.76*fold.zx);
    float crumple=pocket.x+.52*fold.z+.39*vein.w+.26*thread.w;
    curl+=.64*flight*crumple;
    float stress=.27*drop+.46*abs(curl)+.29*grain;
    float stretch=smoothstep(.07,.91,stress);
    float radius=clamp(.81+.46*surge.w+.29*fold.y+.18*pressure-.16*stretch
                       +flight*(.126+.28*pocket.z),.22,1.);
    warp=(filament.x+.21*surge.x+.18*fold.x+.15*vein.y+.068*thread.z+.16*flight*pocket.y)/radius;
    coverage=1.-smoothstep(.79,1.09,abs(warp));
    fill=(roof?.368:.32)+roll+neck-.16*drop-.19*stretch-.18*warp*warp;
    fill+=flight*(.155+.44*pocket.z+.23*crumple);
    if(jet){
      // A peeled ligament necks into packets before it becomes spray.
      // Give each a finite length, varying diameter and curved centre.
      float knot=.45*fold.z+.51*vein.x+.38*thread.z+.31*bead.x+.16*pressure;
      float beadRadius=smoothstep(-.23,.29,knot+.04-.13*drop);
      float around=.42*fold.y+.22*vein.w+.13*grain;
      warp=(filament.x+around)/(.29+.72*beadRadius);
      coverage=beadRadius*(1.-smoothstep(.64,1.09,abs(warp)));
      fill=.078+knot+.12*neck-.063*drop;
    }
    if(!jet){
      // An intact head clings to the glass or the metal coping. The
      // first holes form only once it clears the lip and stretches.
      float separated=smoothstep(.05,.17,drop);
      coverage=mix(1.-smoothstep(.953,1.01,edge),coverage,separated);
      fill=mix(.53+.31*roll+.17*neck,fill,separated);
    }
    bulk=smoothstep(.054,.69,fill+.23*roll);
    float torn=smoothstep(.29,.84,stress+.26*abs(warp)+.29*vein.y-.21*roll);
    float pockets=.37*bead.w+.51*thread.x+.53*vein.w+.18*grain;
    air=smoothstep(.17,.73,pockets+.42*torn+.12*drop-.24*bulk);
    // Air remains trapped on the rolling side of a lobe or at its
    // ragged breakup front. Leave the centre of the lens transparent.
    float rolloff=smoothstep(.02,.46,abs(crumple)+.23*grain+.14*abs(warp));
    float froth=smoothstep(-.09,.48,.68*pocket.w+.33*curl+.42*pockets+.31*vein.z);
    shoulder=flight*rolloff*(.49+.51*froth)*(1.-.52*bulk);
    plume=flight*froth*(.27+.39*torn+.52*rolloff)*(1.-.65*bulk);
    if(jet){
      shoulder*=.36;
      plume*=.42;
    }
    air=mix(air,1.,.83*plume);
    air*=smoothstep(.05,.15,drop);
    filigree=torn*(1.-.78*bulk);
  }
  float skin=smoothstep(-.081,.093,fill);
  // Very narrow outlines soften at distance. Only strands actually
  // escaping the film form a bright rim, not every noisy depression.
  float w=clamp(.37*fwidth(fill),.022,.12);
  float rim=(1.-smoothstep(.005,.036+w,abs(fill-.029)))*(.049/(.031+w));
  float fibre=1.-smoothstep(.008,.077,abs(.74*thread.x+.26*vein.w+.12*bead.w));
  float lace=rim*(.48+.52*fibre);
  float alpha=gate*coverage*((.77+.14*bulk)*skin+.33*lace+.14*air);
  // Differentiate the physical thickness to bend opposite faces of a
  // swollen sheet in opposite directions. This gives lobes broad,
  // moving lenses while leaving stretched film nearly flat.
  float thickness=current.w*(steps?1.:clamp(.37+1.38*fill+.91*bulk,.09,2.53));
  float bulge=fall?.39*thickness:0.;
  vec2 dh=vec2(dFdx(bulge),dFdy(bulge));
  if(alpha<.002)discard;

  // Build an anisotropic frame along the actual trajectory. Long
  // capillary ridges perturb the normal across the flow far more
  // strongly than along it. A detached cord has a circular section.
  vec3 V=unit(cameraPosition-point);
  vec3 T=unit(current.xyz);
  vec3 B=unit(cross(T,face));
  vec3 normal=face*sign(dot(V,face));
  vec3 bend=vec3(0.);
  if(jet){
    vec3 radial=unit(V-dot(T,V)*T);
    B=unit(cross(T,V));
    float r=clamp(warp,-.99,.99);
    normal=radial*sqrt(1.-r*r)+B*r;
  }else if(fall){
    vec3 crest=unit(cross(dx+normal*dh.x,dy+normal*dh.y));
    bend=crest*sign(dot(crest,normal))-normal;
  }else if(steps){
    // The surface tangent is analytic at each nose. Blend it with
    // the mesh normal so a breaking ridge keeps its lateral slope.
    vec3 pan=unit(vec3(T.y,-T.x,.0));
    normal=unit(mix(normal,pan*sign(dot(pan,normal)),.52));
    B=unit(cross(T,normal));
  }
  float slope=.44*vein.x+.39*thread.z+.24*bead.x;
  float jump=.22*thread.x+.17*bead.z+shoulder*(.76*vein.y+.4*thread.y);
  vec3 ripple=B*(slope+.61*curl)+T*(jump+.27*surge.y);
  if(steps){
    // Carry small rolling changes of slope across the entire plate.
    // Unlike a foam mask, a crest bends both the reflected room and
    // the refracted cleats before the first change in elevation.
    ripple+=T*(.52*fold.x+.26*vein.z+.38*thread.y);
    ripple*=.68+.23*filigree+.19*smoothstep(-.07,.06,progress);
  }
  vec3 N=unit(normal+.77*bend+ripple*(.81+.87*lace));
  N=unit(N+V*max(.0,.032-dot(N,V)));
  float cosine=clamp(dot(V,N),0.,1.);
  float F=.0204+.9796*pow(1.-cosine,5.);
  vec3 R=reflect(-V,N);
  vec3 reflected=vault(point,R);
#ifndef REFLECTED
#ifndef COMPACT
  // The shop displays, lower piers and panes reflected in the front
  // of a coherent sheet come from the same capture as the wet tile.
  // The fine aerosol and the planar return retain the broad vault only.
  if(delugeBaked&&delugeHasReflection&&!kick&&!jet&&height>.0){
    vec3 hall=delugeReflection(point,R,.08,1.,flash);
    reflected=mix(reflected,min(hall,vec3(4.)),.66);
  }
#endif
#endif
  float globeLight=globe(point,R,3.15,-7.,1.)+globe(point,R,3.15,-22.,1.);
  if(point.y>4.42&&point.x>4.){
    // The two lower emergency sockets remain on. The upper circuit
    // follows the real bank outage and intermittent relay restarts.
    float z=point.z< -18.?-22.:point.z< -10.5?-14.:-7.;
    float watts=mix(lineB.z,lineB.w,smoothstep(-18.,-13.,z));
    globeLight+=globe(point,R,8.15,z,watts)*smoothstep(4.42,5.,point.y);
  }
  reflected+=vec3(2.8,1.03,.29)*globeLight;
  if(steps)reflected+=stairMarker(R);
#ifndef REFLECTED
  if(steps)reflected=landing(reflected,N,R);
#endif

  // Sparse concentrated highlights on the high-curvature lips. The
  // smooth, continuous middle transmits dark shopfronts and warm bulbs.
  float spec=smoothstep(.52,.92,.66*vein.w+.96*thread.w+.98*bead.w+.31*max(0.,R.y));
  vec3 daylight=vec3(.13,.16,.196)+vec3(.48,.62,.84)*flash+.42*bounce;
  vec3 glint,scatter;
  if(fall){
    // The edge that turns into a skylight makes the highlight. A jet
    // presents a rounded, largely transparent section to the viewer.
    float exposed=smoothstep(-.24,.89,R.y+.29*thread.w+.24*bead.w);
    float focus=clamp(dot(R,vec3(.318,.83,-.458)),0.,1.);
    float lens=pow(focus,67.);
    float lip=max(lace,.66*filigree);
    float caught=smoothstep(.08,.71,bend.y+.57*curl+.37*grain+.38*fibre);
    float edgeLight=lip*(.14+.86*exposed)*(.26+.72*caught+.52*fibre);
    float caustic=(.15+lip+.34*air)*spec*spec;
    float light=.64*edgeLight+.31*caustic+.48*lens*(.28+.72*F);
    float shade=1.-.57*bulk;
    vec3 skylight=vec3(.227,.27,.299)+vec3(.39,.53,.72)*flash+.26*bounce;
    // Diffuse sky returning from the trapped bubbles remains visible
    // against unlit galleries, even when the mirror ray points down.
    float crest=shoulder*(.14+.27*caught+.26*exposed+.17*fibre+.22*grain);
    float spray=plume*(.19+.42*spec+.27*fibre);
    glint=skylight*(shade*light+crest+spray);
    scatter=daylight*shade*(.43+.27*exposed+.33*caught+.28*grain+.48*plume);
    reflected*=1.-.25*bulk;
  }else if(steps){
    // A luminous crest appears only where the normal sees a bright
    // part of the vault. Streaks of green light climb the water from
    // the basin. The warm step lamps turn the outer edges to copper.
    float lift=1.-smoothstep(.01,5.,height);
    float silver=smoothstep(.36,.96,R.y+.34*vein.z+.24*thread.y);
    float trace=smoothstep(-.22,.39,.39*vein.w+.52*thread.x+.41*bead.y);
    float skinLight=trace*(.19+.81*silver)*(.36+.64*fibre);
    vec3 spill=vec3(.006,.056,.052)*lift+.11*bounce;
    vec3 sheen=vec3(.055,.081,.103)+.51*flash*vec3(.47,.69,1.);
    glint=sheen*(skinLight*(.11+.27*filigree)+spec*spec*silver*.19);
    glint+=filigree*(sheen*.52+spill*.66);
    scatter=sheen*(.61+.47*trace+.43*grain)+spill+.17*min(reflected,vec3(.41));
  }else{
    float sparkle=smoothstep(.02,.64,.55*vein.w+.61*thread.w+.47*bead.z+.19*R.y);
    float edgeLight=lace*(.17+.58*fibre)*(.18+.82*sparkle);
    float caught=smoothstep(.04,.86,R.y+.64*bead.z+.19*vein.w);
    glint=daylight*(.72*edgeLight+spec*spec*caught*.63);
    glint+=daylight*filigree*(.07+.21*sparkle+.17*fibre+.14*bead.x);
    scatter=daylight*(.39+.27*grain+.38*spec+.21*caught);
  }
#ifndef REFLECTED
  // Inside the player's cone, pick up the small glints on the fold
  // facing the lamp and a much broader return in entrained bubbles.
  if(beam>0.){
    vec3 delta=point-cameraPosition;
    vec3 lamp=torch(V,dot(delta,delta));
    float returnLight=pow(clamp(dot(V,R),0.,1.),77.);
    glint+=lamp*(.42*returnLight+.045*lace);
    scatter+=lamp*(.073+.051*spec);
  }
  vec3 inside=refract(-V,N,.7502);
  vec3 backNormal=unit(N-.74*bend+.18*ripple+B*(.19*vein.w+.11*bead.z)+T*.095*thread.x);
  float path=thickness/max(.47,-dot(N,inside));
  if(steps)path=stairPath(inside);
  if(jet){
    // Intersect the refracted ray with the back of the local cylinder.
    vec3 crossRay=inside-T*dot(inside,T);
    float chord=max(.0,-dot(crossRay,normal))/max(.025,dot(crossRay,crossRay));
    path=current.w*chord;
    backNormal=unit(-normal-2.*chord*crossRay);
  }
  // The running film ends on a metal pan, without a second air
  // interface. A two-faced lens here would magnify the risers as
  // severely as a free jet and flash silver at each change of slope.
  vec3 outside=steps?-V:refract(inside,backNormal,1.333);
  float tir=1.-step(.5,dot(outside,outside));
  vec3 transmitted=behind(inside,outside,path);
  if(steps){
    float lift=1.-smoothstep(.01,5.,height);
    float scattering=clamp(path*2.2+.16*bulk,.0,.61);
    float caustic=clamp(1.+.63*vein.x+.53*fold.z+.37*thread.y,.6,1.49);
    vec3 volume=vec3(.009,.028,.039)+vec3(.002,.056,.05)*lift+.18*bounce;
    transmitted=mix(transmitted*caustic,volume,scattering);
  }else if(fall){
    // Entrained air shadows the core of each thick lobe. The short
    // refracted paths through a torn fringe stay clear. Return the
    // green upwelling light from the basin in the long optical paths.
    float density=bulk*(.42+3.6*min(path,.42));
    vec3 transfer=exp(-vec3(1.54,.72,.89)*density);
    vec3 upwelling=vec3(.004,.031,.028)*(.77+.52*max(.0,-R.y)+.68*flash);
    transmitted=mix(upwelling,transmitted,transfer);
  }
  // The return interface reflects too. Above the critical angle the
  // back face becomes a silver mirror instead of transmitting black.
  float reflection=steps?F:mix(2.*F/(1.+F),1.,tir);
  vec3 base=mix(transmitted,reflected,reflection);
#else
  // No feedback sampling while rendering the water's planar return.
  vec3 base=reflected*F;
  alpha*=.38+.44*air+.27*lace;
#endif
  vec3 color=mix(base,scatter,air*.85)+glint*(jet?.76:.94);
  if(!fall)color*=mix(vec3(.67,.867,.955),vec3(1.),clamp(air+.68*spec,0.,1.));
  result=vec4(min(color,vec3(12.)),min(.91,alpha));
}
`,Sa=gl.replace("#include <gi>",Ue),Bn=[[-21.1,.61],[-23.5,.39],[-6.2,.57]],Fa=[[-23.52,.44],[-21.1,.71]];function bl(e,t,a){const s=ve(128,a?256:512);s.texture.name="Déluge · débit des galeries",s.texture.wrapS=aa;const f=new st(0,0,-1,32);let o=-1,i=0;function h(){const r=t.breachAge.value*32,c=Math.floor(r),u=c-o;if((u<0||u>8||r<64)&&(i=0,o=-1),r>=64&&o!==c){const l=e.encoder();if(l.copyTextureToTexture){const m=e.textures.get(t.galleryFlow.value).texture,x=e.textures.get(s.texture).texture,z={texture:m,origin:[Math.floor(.01*m.width),0]},v=o<0?c:o+1;for(let g=v;g<=c;g++)l.copyTextureToTexture(z,{texture:x,origin:[g%128,0]},[1,m.height]);i=Math.min(128,i+c-v+1),o=c}}f.set(c%128+.5,r-c,i-1,32)}return{texture:s.texture,cursor:f,step:h,dispose:()=>s.dispose()}}function yl(){const e=yt(7824),t=new Uint8Array(16384*4);for(let n=0;n<t.length;n++)t[n]=e()*256;const a=new Ua(t,128,128);return a.name="Le Déluge · perturbations",a.wrapS=a.wrapT=aa,a.minFilter=In,a.magFilter=us,a.generateMipmaps=!0,a.needsUpdate=!0,a}function ln(e,t,a,n,p=!1){const s=[];if(p){const g=Math.round(1.5*t),d=Math.round(2*t);for(let y=0;y<g;y++)s.push([1.228*y/g,0]);for(let y=0;y<25*t;y++)s.push([1.228+.368*y/t,y/t]);for(let y=0;y<=d;y++)s.push([1.228+25*.368+1.54*y/d,25])}else for(let x=0;x<=t;x++)s.push([x/t,0]);const f=a[0][0]===5?e>3?12:5:0,o=new Float32Array(3*((e+1)*s.length+4*f)),i=new Uint16Array(6*(e*(s.length-1)+f));let h=0,r=0;function c(x,z,v,g){i[r++]=x,i[r++]=z,i[r++]=v,i[r++]=v,i[r++]=z,i[r++]=g}for(let x=0;x<s.length;x++){const[z,v]=s[x];for(let g=0;g<=e;g++){const d=h/3,y=d-e-1;o[h++]=2*g/e-1,o[h++]=z,o[h++]=v,g>0&&x>0&&c(y-1,y,d-1,d)}}for(let x=1;x<=f;x++){const z=h/3;o.set([-1,0,x,1,0,x,-1,1,x,1,1,x],h),h+=12,c(z,z+1,z+2,z+3)}const u=new He;u.setAttribute("position",new gt(o,3)),u.setIndex(new gt(i,1));const l=new Float32Array(a.flat());u.setAttribute("source",new Xe(l,4));const m=a.flatMap(([x,,,z])=>{if(x!==0&&x<7)return[0,0,0,0];const{at:v,grade:g}=Ht[Math.floor(z)];return[...v,g]});return u.setAttribute("lipDatum",new Xe(new Float32Array(m),4)),u.instanceCount=a.length,u.boundingSphere=new pt(new J(...n),n[3]),u.boundingBox=u.boundingSphere.getBoundingBox(new mt),Ke(u),u}function wl(e,t,a){const n=new et,p=yl(),s=bl(e,t,a),f={...t,cascadeFlow:R(p),flowHistory:R(s.texture),flowCursor:R(s.cursor)},o={transparent:!0,depthWrite:!1,forceSinglePass:!0,side:xe,blending:ft,blendSrc:kt,blendDst:zt,blendSrcAlpha:wt,blendDstAlpha:tt},i=(a?`#define COMPACT
`:"")+xl.replace("#include <gi>",Ue),h=ge(Sa,i,f,o),r=ge(Sa,`#define REFLECTED
`+i,f,o);h.name="Le Déluge · nappes",r.name="Le Déluge · reflet des nappes";function c(v,g,d){const y=v===3,w=v===0,b=yt(83537+v),k=[];if(y)for(const L of[-.9,.9])k.push([v,L,.601,b()]);else if(w)for(const[L,P]of Ht.entries())k.push([P.kind,0,P.width*.5,L+b()]);else{let L=-1.8;for(const P of[.74,.41,.23,.56,.49,.78,.39])k.push([v,L+P*.5,P*.5,b()]),L+=P;for(const[P,j]of v===1?Bn:Fa)k.push([v===1?4:6,P+16.8,j,b()])}const T=new vs,M=(L,P)=>{const j=new ze(L,h);j.name=g,j.renderOrder=P,T.add(j)},A=y?30:w?34:14,F=y?10:w?152:62;if(M(ln(a?A/2:A,a?Math.ceil(F*.64):F,k,d,y),0),y){const L=[];for(const P of[-.9,.9])for(let j=0;j<25;j++){const q=a?1:2+(b()>.61?1:0);for(let S=0;S<q;S++)L.push([5,P+.92*((S+.23+.54*b())/q-.5),j,b()])}M(ln(a?3:5,a?5:8,L,d),1)}else{const L=[],P=(w?126:48)*(a?.5:1);for(let j=0;j<P;j++){const q=w?j%Ht.length:0,S=b(),I=(.004+.025*b()**2)*(a?1.24:1),U=(S-.5)*((w?Ht[q].width:3.6)-3*I);L.push([w?Ht[q].kind:v,U,-I,q+S])}if(v===1){const j=[];for(const[q,S]of Bn)for(let I=0;I<(a?8:16);I++)j.push([5,q+(2*b()-1)*S,-1,b()]);M(ln(a?3:5,a?5:8,j,d),2)}if(!w)for(const[j,q]of v===1?Bn:Fa)for(let S=0;S<(a?6:13);S++)L.push([v===1?4:6,j+16.8+(2*b()-1)*(q-.046),-(.011+.023*b()),b()]);M(ln(1,a?32:58,L,d),1)}return n.add(T),T}const u=c(0,"Verrière",[-.5,9.8,-13,17.3]),l=c(1,"Premier déversoir",[11,2.45,-14.9,11.5]),m=c(2,"Deuxième déversoir",[11,5,-19.3,10.1]),x=c(3,"Escaliers",[7.5,2.5,-10.5,9.9]),z=new Set;return{flow:p,passes(v,g){const d=n.children.flatMap(y=>y.children);return[[v,d],[g,d.map(y=>Co(y,r))]]},step:s.step,draw(v,g,d=!0){const y=d?h:r,w=!z.has(y),b=t.breachAge.value;if(!w&&b<=.2688)return;const k=!d&&t.clipSurface.value>4.8;u.visible=b>.2688,m.visible=b>1.3,l.visible=w||!k&&b>2.9,x.visible=!k&&b>3.05;for(const M of n.children)for(const A of M.children)A.material=y;for(const M of l.children)M.frustumCulled=!w;const T=e.autoClear;e.setRenderTarget(g);try{e.autoClear=!1,e.render(n,v),z.add(y)}finally{e.autoClear=T}},dispose(){n.traverse(v=>v.geometry?.dispose()),n.clear(),s.dispose(),p.dispose(),h.dispose(),r.dispose()}}}function zl(e,{wreckage:t,wreckageIndex:a}){const n=new Ot;n.setIndex(new gt(a,1));const p=new ms(t,15);for(const[o,i,h]of[["position",3,0],["joint",4,3],["motion",4,7],["finishID",1,11],["fracture",3,12]])n.setAttribute(o,new Oa(p,i,h));n.boundingBox=new mt(new J(-25,-5,-46),new J(17,22,15)),n.boundingSphere=n.boundingBox.getBoundingSphere(new pt),Ke(n);const s=ge(kl,Ml,e,{side:xe});s.name="Déluge · ossature arrachée";const f=new ze(n,s);return f.frustumCulled=!1,f}const kl=`
precision highp float;
in vec3 position,fracture;
in vec4 joint,motion;
in float finishID;
uniform mat4 projectionMatrix,viewMatrix;
uniform float breachAge;
out vec3 point,local;
flat out float finish,seed;
void main(){
  gl_Position=vec4(3.,3.,3.,1.);
  float age=breachAge-joint.w;
  if(age<0.)return;
  seed=motion.w;
  finish=finishID;
  local=finishID==1.?fracture:position;
  if(motion.z>1.5){
    float impact=sqrt(joint.y/4.905);
    float since=clamp(age-impact,0.,.26);
    float t=min(age,impact)+since*.46;
    float pitch=(t-impact-.1196)*(7.2+4.3*sin(seed));
    float yaw=motion.x+cos(seed)+pitch*.41;
    vec3 p=vec3(position.x*cos(pitch)-position.y*sin(pitch),
      position.x*sin(pitch)+position.y*cos(pitch),position.z);
    point=vec3(p.x*cos(yaw)-p.z*sin(yaw),p.y,p.x*sin(yaw)+p.z*cos(yaw));
    point.xz+=joint.xz+t*motion.y*vec2(-sin(motion.x),cos(motion.x));
    point.y=max(.004,point.y+.004+max(0.,joint.y-4.905*t*t)+4.905*since*(.26-since));
    gl_Position=projectionMatrix*viewMatrix*vec4(point,1.);
    return;
  }
  bool roof=motion.z<0.;
  float t=age*(.94+.14*sin(seed))*(motion.z<-.3?.56:1.);
  float swing=1.-exp(-2.51*t)*(cos(4.29*t)+.585*sin(4.29*t));
  float wind=(.041*sin(2.65*t+seed)+.021*sin(5.64*t))*smoothstep(.23,.79,t);
  float tilt=motion.y*swing+wind*(roof?.75:.37);
  float turn=motion.x+wind*(roof?.41:.13);
  bool suspended=motion.y==0.;
  if(suspended){
    // The second ceiling anchor must not rotate with the first.
    tilt=0.;
    turn=motion.x;
  }
  vec3 tangent=vec3(cos(turn),0.,sin(turn));
  vec3 flank=vec3(-tangent.z,0.,tangent.x);
  vec3 up=vec3(0.,1.,0.);
  mat3 hinge=mat3(tangent*cos(tilt)-up*sin(tilt),tangent*sin(tilt)+up*cos(tilt),flank);
  vec3 p=position;
  if(!roof){
    float deploy=smoothstep(0.,.56,t);
    p.yz*=deploy;
    if(suspended)p.z+=p.y*wind;
    if(finish>6.5&&finish<7.5){
      float wave=.18*sin(5.3*t+seed+2.9*p.x+2.7*p.y)+.08*cos(8.1*t+6.*p.y);
      p.z+=p.y*wave;
    }
  }
  point=joint.xyz+hinge*p;
  if(roof&&t<.43){
    vec2 x=(vec2(point.x,joint.x)+4.)/14.5;
    vec2 arc=9.*sqrt(max(vec2(0.),1.-x*x));
    float skin=joint.y+arc.x-arc.y;
    point.y=mix(skin+.23*p.y,point.y,smoothstep(.0,.43,t));
  }
  gl_Position=projectionMatrix*viewMatrix*vec4(point,1.);
}`,Ml=`
precision highp float;
precision highp sampler3D;
in vec3 point,local;
flat in float finish,seed;
uniform vec3 cameraPosition,sun,aim;
uniform mat4 viewMatrix;
uniform sampler2D noiseMap,throughMap;
uniform vec2 pointViewport;
uniform float flash,breachAge,beam;
out vec4 result;
${Ue}
void main(){
  vec3 V=normalize(cameraPosition-point);
  vec3 n=normalize(cross(dFdx(point),dFdy(point))+vec3(1.e-14));
  n=dot(n,V)>0.?n:-n;
  vec3 R=reflect(-V,n);
  float nv=clamp(dot(n,V),0.,1.);
  float f=.044+.956*pow(1.-nv,5.);
  vec3 silver=vec3(.48,.62,.79)+vec3(1.25,1.69,2.45)*flash;
  float glint=pow(max(0.,dot(R,sun)),22.);
  float sheen=smoothstep(-.31,.96,R.y);
  vec2 uv=local.xy+vec2(local.z*.84,local.z*-.37)+seed*.19;
  vec3 grain=texture(noiseMap,uv*.67).rgb;
  float oxidation=smoothstep(.48,.77,grain.r*.67+grain.g*.33);
  vec3 paint=vec3(.018,.044,.051);
  float gloss=.49;
  if(finish>.5&&finish<1.5){
    // Local xy follows the retaining strip, z is the remaining distance
    // to the cut. Filter the fracture so the edge survives at pool level.
    float px=max(.0001,length(fwidth(local.xy)));
    float rim=1.-smoothstep(.002,.004+.61*fwidth(local.z),local.z);
    float crack=0.;
    for(int i=0;i<3;i++){
      float offset=fract(sin(seed+13.9*float(i))*13.13);
      float fork=local.x-.11-.26*float(i)+(.19+.73*offset)*local.y;
      fork+=.012*sin(33.*local.y+28.*offset)+.004*sin(129.*local.y);
      float line=1.-smoothstep(.0006,.0017+.62*px,abs(fork));
      crack+=line*smoothstep(.021,.082,local.y);
    }
    crack*=min(.88,.008/px);
    vec3 wet=textureLod(noiseMap,local.xy*.27+vec2(.013,.31)*breachAge,1.).rgb;
    vec2 coord=gl_FragCoord.xy/pointViewport;
    vec2 bend=(mat3(viewMatrix)*n).xy*vec2(1.,-1.);
    vec2 shift=(bend*(.65+1.89*(1.-nv))+wet.xy-.5)*(1.+rim+crack)/pointViewport;
    vec3 glass=textureLod(throughMap,clamp(coord+shift,vec2(.0),vec2(1.)),0.).rgb;
    vec3 reflection=delugeReflection(point,R,.15,1.,flash)+silver*.13*sheen;
    vec3 tint=vec3(.76,.91,.94)-vec3(.2,.11,.08)*(1.-nv);
    vec3 pane=mix(glass*tint,reflection,min(.93,f+.069*wet.r));
    pane+=silver*(.092*rim+.33*crack+.77*glint);
    result=vec4(pane,1.);
    return;
  }
  if(finish>1.5&&finish<2.5){
    result=vec4(vec3(.008,.052,.051)+silver*(.048+.15*sheen+.22*f+.54*glint),1.);
    return;
  }
  if(finish>2.5)paint=vec3(.37,.39,.37); // folded zinc
  if(finish>3.5)paint=vec3(.55,.047,.029); // handrail
  if(finish>4.5){paint=vec3(.012,.013,.016);gloss=.18;} // cable
  if(finish>5.5){paint=vec3(.58,.47,.35);gloss=.089;} // terrazzo
  if(finish>6.5){
    float red=step(.51,fract(.73*local.x+seed));
    paint=mix(vec3(.86,.72,.57),vec3(.68,.07,.037),red);
    paint*=1.-.23*step(.94,fract(local.x*1.46));
  }
  if(finish>7.5){
    float t=breachAge+seed;
    float pulse=sin(9.34*t+1.57*sin(13.*t))+.36*sin(34.2*t);
    result=vec4(vec3(.62,.91,1.11)*(.072+2.8*smoothstep(.61,1.26,pulse)),1.);
    return;
  }
  float wear=gloss*oxidation;
  paint=mix(paint,vec3(.263,.089,.033),wear);
  // All releases follow blackout. Sample the same irradiance lobes
  // and wet radiance field as the surviving balcony at the bent position.
  vec3 scatter=.72*delugeGI(point,n,1.,flash)+vec3(.019,.033,.058);
  float distance2=dot(point-cameraPosition,point-cameraPosition);
  float torch=beam*smoothstep(.87,.98,dot(-V,aim))/(.42+distance2);
  vec3 color=paint*(.68+grain.b*.48)*(scatter+vec3(6.8,6.1,5.2)*torch*nv);
  if(gloss>.25&&point.y<11.2)
    color+=delugeReflection(point,R,.28,1.,flash)*gloss*(.21+.52*f);
  color+=silver*gloss*(.038*sheen+.093*f+.69*glint)*(.89+.32*grain.r)*(1.-wear);
  result=vec4(color,1.);
}`;function Tl(e,t){const a=[1,0,0,0,1,0,0,0,1],n=[0,1,2];for(let f=0;f<t;f++){const o=f*2*Math.PI/t,i=Math.cos(o),h=Math.sin(o),r=3+2*f,c=3+2*((f+1)%t);a.push(i,h,-1,i,h,-2),n.push(r,c,r+1,r+1,c,c+1)}const p=new He;p.setAttribute("position",new Le(a,3)),p.setIndex(n);const s=new gs(e,18);for(const[f,o,i]of[["pivot",3,0],["armA",3,3],["armB",3,6],["spin",4,9],["kick",4,13],["delay",1,17]])p.setAttribute(f,new Oa(s,o,i));return p.instanceCount=s.count,Ke(p),p}const ql=`
precision highp float;
in vec3 position,pivot,armA,armB;
in vec4 spin,kick;
in float delay;
uniform mat4 projectionMatrix,viewMatrix;
uniform sampler2D waveMap;
uniform float breachAge,poolLevel,below;
out vec3 point,bary;
flat out vec3 axis;
flat out float phase;
vec3 rotatePiece(vec3 p,float theta){
  float c=cos(theta);
  return p*c+cross(spin.xyz,p)*sin(theta)+spin.xyz*dot(spin.xyz,p)*(1.-c);
}
float travel(float y){
  return (sqrt(kick.y*kick.y+19.62*(pivot.y-y))-kick.y)/9.81;
}
void main(){
  gl_Position=vec4(3.,3.,3.,1.);
  float age=breachAge-kick.w;
  if(age<0.)return;
  if(kick.y==0.){
    // A clamped edge swings away from the pane and settles back into
    // the gusts. Flex increases from zero at the fastener to the tip.
    float t=min(age,1000.);
    float wind=sin(3.17*t+kick.x)+.43*cos(6.29*t+kick.x);
    float drop=1.-exp(-2.4*t)*(cos(6.1*t)+.394*sin(6.1*t));
    if(spin.w<0.){
      vec2 coord=position.x*armA.xy+position.y*vec2(armA.z,armB.x)+position.z*armB.yz;
      float f=coord.y;
      float hang=clamp(drop,.001,1.19);
      float bend=.153*wind*f*f+.107*f*sin(7.*f-4.*t+kick.x);
      float twist=kick.x+f*(4.1+.37*wind);
      vec3 edge=vec3(cos(twist),0.,sin(twist));
      float width=.02+.005*cos(2.*kick.x);
      point=pivot+edge*(width*coord.x)+hang*spin.w*vec3(bend,f,-.13*f*f+.042*wind*f);
      axis=vec3(-edge.z,0.,edge.x);
      phase=-5.;
      bary=vec3(f,coord.x,0.);
    }else{
      float angle=spin.w*drop+.13*wind*smoothstep(.1,.63,t);
      point=pivot+rotatePiece(armA*position.y+armB*position.z,angle);
      axis=rotatePiece(normalize(cross(armA,armB)),angle);
      bary=position;
      phase=-4.;
    }
    gl_Position=projectionMatrix*viewMatrix*vec4(point,1.);
    return;
  }
  float t=max(0.,age-delay);
  bool crown=position.z<0.;
  if(crown&&(t<1.42||below>.5))return;
  float hit=travel(poolLevel);
  float level=poolLevel;
  vec4 field=vec4(0.);
  if(t>1.42){
    vec2 uv=(pivot.xz+kick.xz*hit+vec2(24.5,46.))/vec2(41.,66.);
    field=textureLod(waveMap,uv,0.);
    level+=field.x;
    hit=travel(level);
  }
  float d=t-hit;
  if(crown){
    float u=d/(.16+.014*spin.w);
    if(u<=0.||u>=1.)return;
    float lip=-1.-position.z;
    float az=atan(position.y,position.x);
    float crest=sin(3.*az+spin.w)+.54*cos(5.*az-kick.x);
    float radius=(.021+.151*sqrt(u))*(.72+.33*lip+.091*crest);
    vec2 xz=pivot.xz+kick.xz*hit+position.xy*radius+.13*d*field.yz;
    float height=lip*(.12+.052*crest)*u*exp(1.-4.*u)*4.;
    point=vec3(xz.x,level+height+.042*lip-.034,xz.y);
    phase=u;
    bary=vec3(lip,crest,0.);
    axis=vec3(0.,1.,0.);
  }else{
    float air=min(t,hit),water=max(0.,d);
    if(below<.5&&d>.085||below>.5&&d<-.085)return;
    float ease=1.-exp(-13.*water);
    vec2 xz=pivot.xz+kick.xz*(air+.071*ease);
    float y=pivot.y-air*(kick.y+4.905*air)-.47*ease-.69*water;
    float angle=spin.w*(air+.13*ease+.148*water);
    vec3 offset=armA*(position.x-position.z)+armB*(position.y-position.z);
    point=vec3(xz.x,y,xz.y)+rotatePiece(offset,angle);
    axis=rotatePiece(normalize(cross(armA,armB)),angle);
    bary=position;
    phase=-1.-water;
  }
  gl_Position=projectionMatrix*viewMatrix*vec4(point,1.);
}`,Al=`
precision highp float;
in vec3 point,bary;
flat in vec3 axis;
flat in float phase;
uniform vec3 cameraPosition,sun;
uniform mat4 viewMatrix;
uniform sampler2D throughMap;
uniform vec2 pointViewport;
uniform float flash,storm;
out vec4 result;
void main(){
  vec3 silver=vec3(.48,.62,.79)+vec3(1.25,1.69,2.45)*flash;
  if(phase>=0.){
    float alpha=.57*smoothstep(.0,.093,phase)*(1.-smoothstep(.24,1.,phase));
    float rim=smoothstep(.72,1.,bary.x);
    result=vec4(silver*(.55+rim+.23*bary.y),alpha*(.62+.38*rim));
    return;
  }
  vec3 V=normalize(cameraPosition-point);
  vec3 n=dot(axis,V)>0.?axis:-axis;
  vec3 R=reflect(-V,n);
  float nv=clamp(dot(n,V),0.,1.);
  float f=.044+.956*pow(1.-nv,5.);
  if(phase< -4.5){
    float glint=pow(max(0.,dot(R,sun)),9.);
    result=vec4(vec3(.008,.016,.019)+silver*(.12*f+.18*glint+.058*abs(bary.y)),.96);
    return;
  }
  vec3 edge=bary/max(fwidth(bary),vec3(.0001));
  float bevel=1.-smoothstep(.05,.77,min(edge.x,min(edge.y,edge.z)));
  // The floor and the opening are opposite broad sources. The wet
  // fracture edge catches them even as the face turns almost invisible.
  float light=pow(max(0.,dot(R,sun)),24.);
  vec3 bounce=mix(vec3(.01,.155,.142),silver,smoothstep(-.84,.75,R.y));
  vec3 spec=silver*light*(2.45+6.*flash+1.12*(1.-storm));
  vec2 bend=(mat3(viewMatrix)*n).xy;
  vec2 uv=gl_FragCoord.xy/pointViewport;
  vec2 shift=bend*.016*min(.6,gl_FragCoord.w)*(1.-nv+.35*bevel);
  vec3 transmitted=textureLod(throughMap,clamp(uv+shift,vec2(0.),vec2(1.)),0.).rgb;
  vec3 color=mix(transmitted*vec3(.72,.92,.95),bounce,.135+.86*f)+spec;
  color+=silver*bevel*(.095+.54*f+.56*light);
  if(phase< -3.5){
    color=mix(color,color*vec3(.53,.78,.89),.55)+silver*bevel*.28;
    result=vec4(color,.69+.25*f);
    return;
  }
  float fade=1.-smoothstep(.38,1.48,-phase-1.);
  result=vec4(color,fade*(.29+.31*bevel+.36*max(f,light)));
}`;function Ll(e,t,a,n,p=Ir(n,a),s){const f=p.map((c,u)=>Tl(c,u?a?7:11:0)),o=ge(ql,Al,t,{side:xe,transparent:!0,depthWrite:!1,forceSinglePass:!0,blending:ft,blendSrc:kt,blendDst:zt,blendSrcAlpha:wt,blendDstAlpha:tt});o.name="Déluge · éclats de verre";const i=new et,h=f.map((c,u)=>{const l=new ze(c,o);return l.frustumCulled=!1,l.renderOrder=u,i.add(l),l}),r=zl(t,s);return i.add(r),{scene:i,draw(c,u,l=!1){const m=t.breachAge.value;if(!(!l&&m<_e[0])){h[0].visible=l||m>=_e[1]&&t.below.value<.5;for(let x=0;x<_e.length;x++){const z=m-_e[x];h[x+1].visible=l||z>=0&&z<(t.below.value>.5?4.16:3.05)}r.visible=l||m>=_e[0]&&t.below.value<.5,!(!r.visible&&!h.some(x=>x.visible&&x.geometry.instanceCount))&&(e.setRenderTarget(u),e.render(i,c))}},dispose(){for(const c of f)c.dispose();o.dispose(),r.geometry.dispose(),r.material.dispose()}}}const Pl=`precision highp float;
precision highp int;
uniform mat4 projectionMatrix,viewMatrix;
uniform sampler2D plungeTracks,waveMap;
uniform float plungeFrame,time,poolLevel,impact,below,breachAge;
uniform int plungeSlots;
uniform vec3 cameraPosition;
in vec3 position;
out vec3 point,slope;
out vec2 span;
flat out vec4 film;

void main(){
  gl_Position=vec4(3.,3.,1.,1.);
  int index=gl_InstanceID%plungeSlots;
  bool overlap=gl_InstanceID>=plungeSlots;
  float t=plungeFrame+(overlap?104.:0.);
  ivec2 row=ivec2(index,2*int(t));
  vec4 a=texelFetch(plungeTracks,row,0);
  vec4 b=texelFetch(plungeTracks,row+ivec2(0,2),0);
  if(a.a+b.a==0.)return;
  float alpha=smoothstep(.0,15.,plungeFrame);
  alpha=overlap?1.-alpha:alpha;
  float phase=fract(t);
  if(a.a*b.a==0.)alpha*=a.a==0.?phase:1.-phase;
  float w=a.a==0.?1.:b.a==0.?0.:phase;
  vec4 marker=mix(a,b,w);
  vec4 dv=mix(texelFetch(plungeTracks,row+ivec2(0,1),0),
              texelFetch(plungeTracks,row+ivec2(0,3),0),w);
  vec3 p=marker.xyz*vec3(6.8,2.7,5.8)-vec3(3.4,.1,2.9);
  alpha*=smoothstep(.035,.19,p.y)*(1.-smoothstep(1.87,2.3,abs(p.z)));
  alpha*=1.-smoothstep(2.68,3.2,abs(p.x));
  alpha*=1.-smoothstep(2.19,2.6,p.y);
  float rise=smoothstep(1.72,2.75,breachAge);
  p.xz+=vec2(-3.,-17.);
  // Restore long waves and passage of the pressure front omitted by the
  // 3D window. Advection is one-way, with no simulation readback.
  vec4 water=textureLod(waveMap,(p.xz+vec2(24.5,46.))/vec2(41.,66.),0.);
  p.xz+=.083*water.yz+vec2(.13*sin(2.8*time+.34*p.z),.17*cos(3.7*time+.63*p.x));
  float hammer=exp(-4.8*(breachAge-2.67)*(breachAge-2.67));
  p.y=poolLevel+.74*water.x+p.y*rise*(1.+.28*hammer);
  alpha*=impact*(1.-below)*smoothstep(.1,.72,length(cameraPosition-p));
  if(alpha<.002)return;

  // Each track carries the free-boundary gradient and speed. Flat ribbons
  // narrow as the pool throws them upward, then curl around a broken rim.
  float seed=fract(float(index)*.618034);
  vec3 n=dv.rgb*2.-1.+vec3(.0,.086,.0);
  n*=inversesqrt(max(1.e-5,dot(n,n)));
  vec3 T=normalize(cross(abs(n.y)>.9?vec3(0.,0.,1.):vec3(0.,1.,0.),n));
  vec3 B=cross(n,T);
  float r=.042+.086*marker.a+.024*seed;
#ifdef SMALL
  r*=1.44;
  alpha*=1.18;
#endif
  vec2 q=position.xy;
  vec3 offset=T*q.x*(.96+.66*dv.w)+B*q.y*(.78+.21*seed);
  float curvature=.19+.41*dv.w;
  point=p+r*(offset-n*curvature*dot(q,q));
  slope=n+offset*curvature*1.85;
  span=q;
  film=vec4(alpha,marker.a,dv.w,seed);
  gl_Position=projectionMatrix*viewMatrix*vec4(point,1.);
}
`,jl=`precision highp float;
uniform vec3 cameraPosition,sun;
uniform sampler2D noiseMap;
uniform float flash;
in vec3 point,slope;
in vec2 span;
flat in vec4 film;
out vec4 result;

void main(){
  float d=dot(span,span);
  if(d>=1.)discard;
  vec4 moss=texture(noiseMap,film.w*vec2(9.3,7.1)+.178*span);
  float tears=.31*moss.a+.36*moss.r+.33*moss.g;
  float veil=(1.-smoothstep(.34,1.,d))*(.28+.72*smoothstep(.05,.6,tears-.23*d));
  float rim=1.-smoothstep(.0,.077,abs(tears-.18*d-.36));
  vec3 view=normalize(cameraPosition-point);
  vec3 n=normalize(slope+.52*(moss.gba-.5));
  float edge=pow(1.-min(1.,abs(dot(n,view))),3.);
  float glint=pow(max(0.,dot(reflect(-view,n),sun)),42.);
  float height=smoothstep(0.,1.43,point.y);
  vec3 light=vec3(.16,.26,.32)+height*vec3(.28,.31,.39);
  light+=vec3(1.07,1.48,2.18)*flash;
  float energy=.46+.57*moss.a+.36*rim+.55*edge+.15*film.z;
  vec3 color=light*(energy+3.4*glint);
  result=vec4(color,film.x*veil*(.19+.38*film.y));
}
`,cn=3072,Vn=120;async function Sl(e,t,a,n){const p=n??await Rs("?v=1","plunge","./deluge/");if(p.byteLength!==cn*Vn*8)throw Error("Incomplete plunge tracks");const s=new Ua(new Uint8Array(p),cn,Vn*2);s.name="Déluge · FLIP",s.needsUpdate=!0,s.onUpdate=()=>{s.image={width:cn,height:Vn*2},s.onUpdate=null};const f=a?1024:cn,o={...t,plungeTracks:R(s),plungeFrame:R(0),plungeSlots:R(f)},i=ge((a?`#define SMALL
`:"")+Pl,jl,o,{transparent:!0,forceSinglePass:!0,side:xe,depthWrite:!1,blending:ft,blendSrc:kt,blendDst:zt,blendSrcAlpha:wt,blendDstAlpha:tt});i.name="Déluge · couronne";const h=new He,r=new _a(2,2,2,2);h.setAttribute("position",r.attributes.position),h.setIndex(r.index),h.boundingSphere=new pt(new J(-3,1.31,-17),5.2);const c=new ze(h,i);return{mesh:c,tracks:s,draw(u,l,m=!1){if(!m&&(t.impact.value<.001||t.below.value>.99))return;const x=30*t.time.value,z=o.plungeFrame.value=(x+2.1*Math.sin(.81*x/30))%104;h.instanceCount=z<15?2*f:f;const v=e.autoClear;e.setRenderTarget(l);try{c.frustumCulled=!m,e.autoClear=!1,e.render(c,u)}finally{e.autoClear=v}},dispose(){s.dispose(),i.dispose(),h.dispose()}}}function Fl(e,t){const a=Math.max(0,Math.min(.738,.805*e-.002));return t.set(Re.x,Re.z+.116,a)}function Rl(e,t,a){const{x:n,y:p,z:s,w:f}=e;if(!f){t.set(0,0,0,0),a.set(0,0,0,0);return}const o=s<-40,i=o?1.42:.23,h=o?.5:.23,r=Math.max(-1,f)/(i*i+h*h);if(t.set(n,p,s,1/i),o)t.y+=i,a.set(.015*.585*r,1.38*.532*r,.24*.419*r,.48**2);else{Math.abs(n+4)>14?t.x+=Math.sign(n+4)*i:t.z+=Math.sign(s+15.5)*i;const c=p>4.67;a.set(.78*(c?.569:.471)*r,.31*(c?.402:.22)*r,.085*(c?.2:.046)*r,.23**2)}}const Cl=`precision highp float;
in vec3 sight;
uniform sampler2D noiseMap,cloudDome,cloudVeil;
uniform vec3 sun,sourceCell,otherCell,distantCell;
uniform float time,flash,storm;
out vec4 result;

// The upper vault and the fast scud below it have different optical
// depths. Shift the low bank along its base while the distant anvil
// rolls across the gap in front of the fixed solar disc.
void main(){
  vec3 ray=normalize(sight);
  float azimuth=atan(ray.x,-ray.z+1.e-7)-.152649;
  float elevation=asin(clamp(ray.y,-1.,1.));
  float d=max(0.,1.-dot(ray,sun));
  // The same shadow light takes the direction of the second bolt.
  // Extinguish the last direct sunlight before that handoff.
  float sunset=(1.-storm)*(1.-storm)*(1.-smoothstep(.79,.92,storm));
  vec2 plane=ray.xz/(.54+max(.03,ray.y));
  vec2 wind=vec2(-.0071,.0026)*time;
  vec4 gust=textureLod(noiseMap,.157*plane+wind*.6,1.);
  vec4 billow=textureLod(noiseMap,.57*plane+.146*gust.yx+wind,1.);
  vec2 turbulence=(gust.rg-.5)*.009+(billow.gb-.5)*.004;

  // The distant layer is the same seamless cloud panorama as
  // Les Marées. Place its warm gap exactly under this wing's sun.
  float bearing=.5+.15915494*azimuth-.084*storm-.00069*time;
  float bend=.196*exp(-3.6*(elevation-.27)*(elevation-.27));
  float height=elevation-bend*sunset+.027*sin(time*.053)*storm;
  vec2 dome=vec2(bearing,(height+.11)*.594956);
  float cap=smoothstep(1.09,1.55,elevation);
  dome+=turbulence*vec2(.57,1.4)*(1.-cap);
  dome.y=mix(dome.y,1.,cap);
  vec3 front=textureLod(cloudDome,dome,.31).rgb;
  float light=dot(front,vec3(.21,.6,.19));
  float fringe=smoothstep(.015,.245,light);

  // Project the moving bank on a plane to keep detail at the zenith.
  // Let its ragged edge cross the fanlight diagonally. In the opposite
  // direction the undisturbed underside stretches over the galleries.
  vec2 uv=vec2(.454,.612)+plane*vec2(.108,.091)+vec2(.032*plane.y,-.073*ray.x);
  uv+=vec2(-.019*sin(.052*time),.014*sin(.091*time));
  uv+=turbulence*2.4-vec2(.028,.022)*storm;
  const vec3 densityWeights=vec3(.23,.67,.10);
  float scud=dot(textureLod(cloudVeil,uv,.26).rgb,densityWeights);
  float penumbra=dot(textureLod(cloudVeil,uv+vec2(.004,.014),3.1).rgb,densityWeights);
  float edge=clamp(scud-penumbra,-.31,.31);
  float knot=clamp(scud+edge*.51+.084*(billow.g-.5),0.,1.);
  float slit=smoothstep(.244,.855,knot);
  float through=slit*(.32+.68*slit);
  float crest=max(0.,edge);
  float rim=crest*(.43+fringe)+.22*slit*fringe;

  // cloudDome carries linear radiance, cloudVeil is a density guide.
  // Resolve dark folds against a brighter upper deck. Only the thinnest
  // parts of the shelf transmit the distant, detailed cloud edges.
  vec3 cold=vec3(.003,.007,.015)+vec3(.063,.098,.154)*knot*knot;
  cold+=vec3(.30,.465,.725)*light*(.19+.81*slit)+vec3(.092,.145,.225)*rim;
  vec3 warm=vec3(.041,.063,.095)+vec3(.42,.46,.52)*knot*knot;
  warm+=front*(.15+.93*slit);
  vec3 color=mix(cold,warm,sunset);
  float air=.19*(1.-smoothstep(.06,.67,ray.y));
  color=mix(color,mix(vec3(.021,.036,.061),vec3(.49,.425,.344),sunset),air);

  // Bright apertures at the horizon scatter through the rain. The disc,
  // unlike the banks that intermittently cover it, remains in world space.
  float disk=1.-smoothstep(.000016,.000031,d);
  float scatter=exp(-d*11.6)*(.048+1.34*through+1.87*rim);
  float aura=.0062/(d+.00054);
  color+=sunset*vec3(1.,.553,.255)*(scatter+(.052+.948*through)*aura);
  color+=sunset*vec3(1.,.76,.497)*(105.+158.*through)*disk;

  // Each fork backlights its own portion of the cloud instead of
  // boosting the whole sky equally. Thinner regions transmit far more
  // of the pulse and leave silhouettes in the foreground bank.
  if(flash>.0001){
    vec3 q=max(vec3(0.),1.-vec3(dot(ray,sourceCell),dot(ray,otherCell),dot(ray,distantCell)));
    float sheet=dot(exp(-q*14.),vec3(2.87,1.53,.79));
    float heat=dot(exp(-q*105.),vec3(6.21,2.9,1.28));
    float lit=.023+.57*through+.46*fringe*(.27+.73*slit)+1.74*crest;
    float pulse=flash*mix(.12,1.,smoothstep(.07,.22,flash));
    color+=pulse*(vec3(.59,.745,1.)*(.019+sheet*lit)+vec3(.76,.845,1.)*heat*(lit+.065));
  }
  // Beyond the modelled chimneys the distant blocks wrap continuously
  // round the fanlights. Silhouettes are fixed in the skyline, unlike cloud.
  if(ray.y<.21){
    float skyline=atan(ray.z,ray.x)/6.2831853+.5;
    for(int j=0;j<2;j++){
      float idx=skyline*(j==0?137.:91.);
      vec3 building=textureLod(noiseMap,vec2((floor(idx)+.5)/512.,.095+.452*float(j)),0.).rgb;
      float h=(j==0?.073:.048)+.101*building.r*building.r;
      h+=.009*step(.71,fract(idx))*step(.36,building.g);
      float metal=1.-smoothstep(h-.002,h+.002,ray.y);
      vec3 silhouette=mix(vec3(.011,.025,.042),vec3(.136,.116,.11),sunset);
      vec3 tower=mix(silhouette,color,(j==0?.48:.25)+.18*building.b);
      color=mix(color,tower,metal);
    }
  }
  result=vec4(color,1.);
}
`,Dl=`precision highp float;
in vec3 position;
in vec4 seed,path;
uniform mat4 viewMatrix,projectionMatrix;
uniform float poolLevel,storm,flash,breachAge,time;
uniform vec2 pointViewport;
uniform vec3 sun,cameraPosition;
uniform sampler2D waveMap;
#ifdef EXTERIOR
uniform bool behindHall;
#endif
#ifndef EXTERIOR
precision highp sampler2DShadow;
uniform sampler2DShadow shadowMap;
uniform mat4 sunMatrix;
uniform vec3 sunPower;
#include <shelter>
#endif
out vec2 uv;
flat out vec4 tint;
flat out vec3 trace;

void main(){
  gl_Position=vec4(3.,3.,3.,1.);
  // Indexed trajectory per drop. Cycle-dependent jitter breaks coherent
  // rows but leaves the curled air motion correlated across nearby leaks.
  float cycle=time*path.x+path.y;
  float age=fract(cycle)/path.x;
  vec2 offset=fract(vec2(.618033989,.414213562)*floor(cycle)+seed.xz*12.9)-.5;
  float amplitude=1.;
  vec3 p,V;
  float size=seed.w;
  #ifdef EXTERIOR
    amplitude=smoothstep(14.8,21.,time);
    if(amplitude==0.)return;
    p=seed.xyz+vec3(offset.x*1.2,-age*11.,offset.y*1.4);
    V=vec3(2.7+1.19*storm,-11.,1.25);
    p.xz+=age*V.xz;
    // Terminate the exterior track at the curved glass. Even through
    // a clear pane the downhill segment belongs to the interior emitter.
    vec2 roof=(p.xz+vec2(4.,15.5))/vec2(14.5,24.5);
    if(max(abs(roof.x),abs(roof.y))<1.){
      float lip=11.25+9.*sqrt(max(0.,1.-roof.x*roof.x));
      amplitude*=smoothstep(0.,.24,p.y-lip);
      if(amplitude<=0.)return;
    }
  #else
    // The exterior shower is already falling at speed. Each parcel
    // keeps the gust it met passing through the newly broken pane.
    float launch=time-age;
    amplitude=smoothstep(0.,.34,breachAge-age-path.z);
    if(amplitude<=0.)return;
    float gust=.67*sin(.78*seed.x+.27*seed.z+.92*launch)+.33*sin(.73*seed.z+.61*launch);
    float flight=1./path.x-.29;
    vec2 wind=vec2(path.w,path.w<.1?2.:2.45)+vec2(.54,.47)*gust+offset*1.38;
    float f=age/flight;
    vec2 at=seed.xz+.11*offset+wind*f;
    // The last few metres buffet the spray back out from the downdraft.
    float flare=max(0.,f-.78);
    at+=offset*flare*flare*9.;
    float h=seed.y*(1.-f);
    float z0=-1.;
    if(h<10.){
      z0=shelter(at);
      if(h<1.4){
        float water=poolLevel+textureLod(waveMap,(at+vec2(24.5,46.))/vec2(41.,66.),0.).x;
        bool deck=abs(at.x)>7.5||abs(at.y+12.5)>12.5;
        z0=max(deck?max(z0,0.):z0,water);
      }
    }
    vec2 w=(wind+offset*18.*flare)/flight;
    V=vec3(w.x,-seed.y/flight,w.y);
    p=vec3(at.x,h,at.y);
    if(h<z0){
      // Keep the rebound on this drop's exact trajectory. Correct for
      // the time between impact and this exposure, including wind drift.
      float t=(h-z0)/min(-.1,V.y);
      float end=.086+.082*size;
      if(t>end)return;
      vec2 kick=normalize(offset+vec2(.0001))*size*.71;
      p.xz+=t*(kick-w);
      p.y=z0+.004+4.905*t*(end-t);
      V=vec3(kick.x,4.905*(end-2.*t),kick.y);
      amplitude*=1.-smoothstep(.4,1.,t/end);
      size*=.82;
    }
  #endif

  vec3 delta=p-cameraPosition;
  float dist=length(delta);
  vec3 ray=delta/max(dist,.001);
  vec3 across=cross(ray,V);
  float run=length(across);
  if(dist<.13||run<.0001)return;
  across/=run;
  float depth=-(viewMatrix*vec4(p,1.)).z;
  if(depth<=.03)return;
  float px=2.*depth/(pointViewport.y*projectionMatrix[1][1]);
  // Use a droplet diameter of 1–4 mm. Preserve sub-pixel coverage at
  // distance and let the very near streaks dissolve out of focus.
  float r=.00055+.00146*size*size;
  float spread=max(.57*px,r)+.0022*(1.-smoothstep(.36,1.52,dist));
  float openTime=.0037+.0049*fract(seed.x*53.643+seed.z);
  float exposure=openTime*run*mix(.52,1.,smoothstep(1.4,5.,dist));
  float lengthPx=exposure/spread;
  vec3 tip=across*position.x*spread*2.2+
    cross(across,ray)*position.y*(exposure+2.2*spread);
  gl_Position=projectionMatrix*viewMatrix*vec4(p+tip,1.);
  #ifdef EXTERIOR
    if(behindHall)gl_Position.z=gl_Position.w;
  #endif
  uv=vec2(position.x*2.2,position.y*(lengthPx+2.2));
  float opacity=amplitude*min(1.,r/spread)*smoothstep(.55,3.3,dist);
  float spec=sin(path.y*4.23+time*6.2+seed.y+floor(cycle));
  float response=(.44+.56*spec*spec)*(.63+.37*size);
  float forward=pow(max(dot(ray,sun),0.),32.);
  #ifdef EXTERIOR
    vec3 sky=mix(vec3(1.09,1.16,1.29),vec3(.35,.42,.50),storm);
    sky+=vec3(.98,1.02,1.25)*flash;
    sky+=vec3(2.3,1.53,.78)*forward*(1.-storm);
  #else
    // The sky supplies only a dim return. Use the same occlusion as
    // the pool so drops briefly light up in the sunbeams or a flash.
    vec3 sky=mix(vec3(.42,.46,.54),vec3(.22,.26,.33),storm);
    if(storm<.995||flash>.003){
      vec3 shadow=(sunMatrix*vec4(p,1.)).xyz;
      float light=textureLod(shadowMap,shadow,0.);
      sky+=light*sunPower*(.13+.56*forward);
    }
    // Emergency bulbs, pharmacy cross and threshold of the pool. Tint
    // beads locally instead of lighting the whole length of a gallery.
    vec3 rail=vec3(10.35,3.15,p.z< -14.5?-22.:-7.)-p;
    vec3 crossLight=vec3(9.25,3.,-40.54)-p;
    sky+=vec3(1.93,.83,.26)/(.93+dot(rail,rail));
    sky+=vec3(.023,1.37,.51)/(.78+dot(crossLight,crossLight));
    sky+=vec3(.007,.135,.112)*exp(-max(0.,p.y)*1.71);
  #endif
  tint=vec4(sky*response,min(.77,opacity*.89));
  trace=vec3(lengthPx,path.y+time*7.42,size);
}
`,Bl=`precision highp float;
in vec2 uv;
flat in vec4 tint;
flat in vec3 trace;
out vec4 result;
void main(){
  // Integrate a soft shutter along the projected path. A tumbling bead
  // only reflects a bright point for a fraction of that exposure.
  float d=max(0.,abs(uv.y)-trace.x);
  float s=clamp(uv.y/max(1.,trace.x),-1.,1.);
  float a=exp(-1.24*(uv.x*uv.x+d*d))*(1.-.57*s*s)*tint.w;
  float b=sin(trace.y+s*(3.16+trace.z*4.42));
  float gleam=1.+.18*b+.53*pow(max(0.,b),6.);
  result=vec4(tint.rgb*gleam*a,a);
}
`,Vl=`precision highp float;
in vec3 position;
in vec4 seam,drain;
uniform sampler2D vaultFilm;
uniform float time,storm,flash,breachAge;
uniform mat4 viewMatrix,projectionMatrix;
uniform vec3 cameraPosition,sun;
uniform vec2 pointViewport;
out vec4 ribbon,radius;

void main(){
  gl_Position=vec4(3.,3.,3.,1.);
  float seed=seam.w;
  // Evaluate pressure when the parcel crossed the brass trim. A brief
  // pressure drop separates a strand from its source and travels down it.
  bool vault=abs(drain.w)>.5;
  float speed=.17+.21*fract(seed*13.);
  float fraction=position.y;
  float age=fraction*(vault?.97:.67);
  float launch=time-age;
  float surge=.42+.28*sin(12.3*launch+seed)+.30*sin(4.87*launch+.31*seed);
  float pressure=smoothstep(.49,.91,.21*surge+.74*storm+.21*fract(seed));
  pressure*=smoothstep(.55,2.3,breachAge-age-.21*abs(seam.z+16.8));
  if(vault){
    float flow=textureLod(vaultFilm,drain.xy,0.).b;
    pressure=smoothstep(.074,.57,flow+.15*surge)*smoothstep(0.,.09,breachAge-drain.z-age);
    speed+=.26*surge;
  }
  float displacement=age*(speed+4.905*age);
  vec2 edge=vec2(-1.,0.);
  float kick=.096+.11*surge+.084*storm;
  vec2 drift=edge*kick+.022*vec2(sin(launch*8.+seed),cos(launch*6.+seed));
  if(vault)drift=vec2(drain.w*(.22+.31*surge),.21+.085*sin(4.76*launch+seed));
  vec3 p=seam.xyz+vec3(drift.x*age,-displacement,drift.y*age);
  vec3 ray=p-cameraPosition;
  float d=length(ray);
  if(d>30.||d<.1)return;
  ray/=d;
  vec3 axis=cross(ray,vec3(drift.x,-speed-9.81*age,drift.y));
  axis*=inversesqrt(max(.00001,dot(axis,axis)));
  float beat=sin(81.*launch+seed+1.31*sin(35.*launch+seed));
  float rupture=smoothstep(.12,.53,age);
  // Flux through a circular jet. The last necks break up downstream.
  float neck=mix(1.,.66+.55*beat,rupture);
  float width=(.004+.011*pressure)*sqrt(speed/(speed+9.81*age))*neck;
  if(vault)width*=1.22+.78*surge;
  float pixel=d*2./(pointViewport.y*projectionMatrix[1][1]);
  float r=max(pixel*.6,width);
  float transmission=min(1.,width/r)*(1.-smoothstep(.28,vault?.97:.67,age))*(1.-smoothstep(21.,30.,d));
  if(vault)transmission*=1.-.97*smoothstep(.26,.65,age)*smoothstep(-.45,.28,beat);
  float light=pow(max(0.,dot(ray,sun)),12.);
  vec3 sky=mix(vec3(1.22,1.08,.85)*(1.+2.*light),vec3(.41,.56,.84),storm);
  ribbon=vec4(sky+vec3(1.12,1.73,2.47)*flash,transmission*pressure);
  radius=vec4(position.x,beat,neck,0.);
  gl_Position=projectionMatrix*viewMatrix*vec4(p+axis*(1.5*r*position.x),1.);
}
`,Il=`precision highp float;
precision highp int;
uniform mat4 viewMatrix,projectionMatrix;
uniform vec3 cameraPosition,sun;
uniform sampler2D waveMap;
uniform float time,poolLevel,storm,flash,breachAge;
in vec3 position;
in vec2 parcel;
out vec4 membrane;
out vec4 detail;
#include <strikes>
#include <rainContact>
#include <shelter>

// Resolve individual crowns in the first few metres. The surface shader's
// leading capillary wave and the crown share the same impact clock. The
// camera only selects which world-space cells are close enough to see.
void main(){
  gl_Position=vec4(3.,3.,3.,1.);
  if(breachAge<=1.9888)return;
  float pitch=.92;
  vec2 cell=floor(cameraPosition.xz/(pitch*impactCell))+parcel;
  vec4 hit=impactStrong(cell,time*.86);
  float age=hit.z/(.062+.034*hit.w);
  float energy=hit.w*(.18+.82*storm)*rainContact(hit.xy*pitch,breachAge);
  if(age>=1.||energy<.057)return;
  vec2 p=hit.xy*pitch;
  vec2 uv=(p+vec2(24.5,46.))/vec2(41.,66.);
  vec4 field=textureLod(waveMap,uv,0.);
  float h=poolLevel+field.x;
  bool tank=abs(p.x)<7.5&&abs(p.y+12.5)<12.5;
  float bed=max(shelter(p),tank?-1.:0.);
  bool wet=h>bed;
  h=max(h,bed);
  if(!wet){
    h=max(h,0.);
    age*=1.23;
    if(age>=1.)return;
  }
  vec3 up=vec3(0.,1.,0.);
  if(wet){
    p+=hit.z*.068*field.yz;
    float hx=textureLod(waveMap,uv+vec2(.055/41.,0.),0.).x;
    float hz=textureLod(waveMap,uv+vec2(0.,.055/66.),0.).x;
    up=normalize(vec3(field.x-hx,.055,field.x-hz));
  }
  vec3 center=vec3(p.x,h,p.y);
  vec3 delta=center-cameraPosition;
  float dist=length(delta);
  #ifdef SMALL
    const float range=3.36;
  #else
    const float range=5.59;
  #endif
  if(dist>range)return;
  vec3 axis=normalize(vec3(up.y,-up.x,0.));
  vec3 dir=axis*position.x+cross(axis,up)*position.y;
  float theta=atan(position.y,position.x);
  float phase=hit.x*43.87+hit.y*29.62;
  float fold=.51*sin(5.*theta+phase)+.30*cos(7.*theta-.57*phase)+.19*sin(11.*theta+1.73*phase);
  float z=position.z;
  // Advancing sheet is fastest at birth. Surface tension thins and
  // tears the flared lip before the return jet collapses.
  float radius=(.004+.038*sqrt(age))*(.76+.42*hit.w);
  float height=(wet?.027:.012)*(.6+.53*hit.w)*9.4*age*exp(-3.7*age);
  vec3 tip=center+radius*dir*(.73+.31*z*z+.12*fold);
  tip+=up*(.002+height*z*(1.+.84*fold));
  vec3 ray=delta/max(.001,dist);
  vec3 lip=normalize(dir-up*(.2+.45*z));
  float grazing=abs(dot(ray,lip));
  float alpha=sqrt(energy)*(1.-smoothstep(.51,.98,age))*smoothstep(0.,.04,age);
  alpha*=1.-smoothstep(range*.75,range,dist);
  vec3 light=mix(vec3(.95,1.03,1.2),vec3(.33,.49,.60),storm)+vec3(1.,1.44,2.)*flash;
  light+=vec3(3.3,1.42,.51)*(1.-storm)*pow(max(0.,dot(reflect(ray,lip),sun)),16.);
  membrane=vec4(light,alpha);
  detail=vec4(z,grazing,fold,abs(dot(ray,up)));
  gl_Position=projectionMatrix*viewMatrix*vec4(tip,1.);
}
`,Nl=`
precision highp float;
uniform mat4 projectionMatrix,viewMatrix;
uniform vec3 cameraPosition;
uniform bool behindHall;
in vec3 position;
out vec3 sight;
void main(){
  sight=position-cameraPosition;
  gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
  if(behindHall)gl_Position.z=gl_Position.w;
}`,El=`
precision highp float;
uniform mat4 projectionMatrix,viewMatrix;
uniform vec2 pointViewport;
in vec3 position;
in vec3 glow;
out vec3 strand;
void main(){
  float pixel=2./(pointViewport.y*projectionMatrix[1][1]);
  float core=max(.54*pixel,glow.y);
  strand=vec3(glow.x/core,min(1.,glow.y/core)*glow.z,glow.x);
  vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);
  gl_Position=vec4(p.xy,p.w,p.w);
}`,Gl=`
precision highp float;
uniform float flash;
in vec3 strand;
out vec4 result;
void main(){
  // Suppress the return stroke in subdued mode. Even at full output
  // the smaller side branches die away first between subsequent pulses.
  float discharge=flash*smoothstep(.07,.19,flash);
  float corona=exp(-325.*abs(strand.z))*(1.-smoothstep(.006,.0105,abs(strand.z)));
  float filament=exp(-strand.x*strand.x);
  vec3 white=mix(vec3(.46,.57,1.),vec3(.93,.97,1.),filament);
  float energy=discharge*strand.y;
  result=vec4(white*energy*(3.5*corona+(12.+79.*discharge)*filament),0.);
}`;function an(e,t,a,n,p=e.children.length){n.forceSinglePass=!0;const s=new ze(a,n);return s.name=t,s.frustumCulled=!1,s.renderOrder=p,e.add(s),s}function _l(e,t){const a=new un(44,14,64);a.translate(-4,17.5,-15.5);const n=a.index.array;a.setIndex([...n.slice(0,18),...n.slice(24)]),an(e,"Le grain",a,ge(Nl,Cl,t,{depthWrite:!1,side:xe}),1)}function Ul(e,t,{arcs:a,arcGlow:n,arcIndex:p,arcCuts:s,sources:f}){const o=new Ot;o.setAttribute("position",new gt(a,3)),o.setAttribute("glow",new gt(n,3)),o.setIndex(new gt(p,1)),o.boundingBox=new mt(new J(-1.02,-1.02,-1.02),new J(1.02,1.02,1.02)),o.boundingSphere=new pt(new J,1.02),Ke(o);const i=Array.from({length:s.length-1},(h,r)=>[0,3,6].map(c=>new J().fromArray(f,9*r+c)));return an(e,"Retour de foudre",o,ge(El,Gl,t,{transparent:!0,blending:Wa,premultipliedAlpha:!0,depthWrite:!1,side:xe}),-2),()=>{const h=la(t.strike?.value??0);t.sourceCell.value=i[h][0],t.otherCell.value=i[h][1],t.distantCell.value=i[h][2],o.setDrawRange(s[h],t.flash.value>.07?s[h+1]-s[h]:0)}}function Ol(e,t){const a=t?224:448,n=a*3/2,p=new xs(a,n,bs),s=new ys(a,n,{depthTexture:p,format:ws});s.discardColor=!0,s.texture.name="Déluge · aplomb";const f=new zs(-10,10,15,-15,.1,11.1);f.position.set(0,10.1,-12),f.up.set(0,0,-1),f.lookAt(0,0,-12),f.updateMatrixWorld();const o=ge(`
precision highp float;
in vec3 position;
uniform mat4 projectionMatrix,viewMatrix;
void main(){gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`,`
precision highp float;
out vec4 result;
void main(){result=vec4(1.);}`,{},{side:xe}),i=new et;for(const r of e?.children??[])["basin","deck","escalator","timekeeper"].includes(r.name)&&!r.material.transparent&&!r.material.uniforms.actor.value&&i.add(new ze(r.geometry,o));let h=!1;return{depthTexture:p,pass:[s,i.children],prepare(r){if(h)return;const c=r.autoClear;r.setRenderTarget(s),r.autoClear=!0;try{r.render(i,f)}finally{r.autoClear=c}h=!0},dispose(){i.clear(),o.dispose(),s.dispose()}}}const To=`
uniform sampler2D shelterDepth;
float shelter(vec2 p){
  vec2 uv=vec2(.5)+(p+vec2(0.,12.))/vec2(20.,-30.);
  return 10.-11.*textureLod(shelterDepth,uv,0.).r;
}`;function Ra(e,t,a,n){const p=new He,s=a?n.skySeeds:n.seeds,f=a?n.skyFlights:n.flights,o=n.rainCuts;p.setAttribute("position",new Le([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),p.setAttribute("seed",new Xe(s,4)),p.setAttribute("path",new Xe(f,4)),p.setIndex([0,1,2,0,2,3]),p.instanceCount=s.length/4,Ke(p);const i=(a?`#define EXTERIOR
`:"")+Dl.replace("#include <shelter>",To),h=ge(i,Bl,t,{transparent:!0,premultipliedAlpha:!0,depthWrite:!1,side:xe}),r=an(e,a?"Pluie sur la verrière":"Percées de pluie",p,h,a?-1:0);return a?r:()=>{let c=0;for(let u=0;u<o.length&&!(o[u]>t.breachAge.value);u+=2)c=o[u+1];p.instanceCount=c}}function Wl(e,t,a){const n=new He,p=a?7:11,s=a?14:23,f=[],o=[],i=[];for(let r=0;r<3;r++)for(let c=0;c<s;c++){const u=Math.PI*2*c/s;if(f.push(Math.cos(u),Math.sin(u),r*.5),!r)continue;const l=r*s+c,m=r*s+(c+1)%s;o.push(l-s,m-s,l,l,m-s,m)}for(let r=-p;r<=p;r++)for(let c=-p;c<=p;c++)r*r+c*c<=p*p&&i.push(r,c);n.setIndex(o),n.setAttribute("position",new Le(f,3)),n.setAttribute("parcel",new Xe(new Float32Array(i),2)),n.instanceCount=i.length/2;const h=(a?`#define SMALL
`:"")+Il.replace("#include <strikes>",Ea).replace("#include <shelter>",To).replace("#include <rainContact>",ko);return an(e,"Couronnes sur le carrelage",n,ge(h,Do,t,{transparent:!0,premultipliedAlpha:!0,depthWrite:!1,side:xe}))}function $l(e,t,a){const n=xn(3540),p=a?20:34,s=[],f=[],o=[],i=[],h=new He;for(let u=0;u<=p;u++){s.push(-1,u/p,0,1,u/p,0);const l=u*2;u&&f.push(l-2,l-1,l,l,l-1,l+1)}const r=Math.round((49-6.4)/1.38);for(const u of[4.35,9.35])for(let l=1;l<r;l++){const m=-36.8+42.6*l/r,x=Math.abs(m+16.8);x<1.72||x>5.25||(o.push(10.45,u,m,513*n()),n()<.49&&o.push(10.45,u,m+.047,513*n()))}for(let u=0;u<o.length/4;u++)i.push(0,0,0,0);const c=[0];for(let u=0;u<36;u++){const[l,m]=ct(u,0),[x,z]=ct(u+1,0);c.push(c[u]+Math.hypot(l-x,m-z))}for(const{cell:u,row:l,delay:m}of Ut){const x=u<18?-1:1;if(u===17||u===18||Ut.some(b=>b.cell===u-x&&b.row===l))continue;const z=u+(x<0?1:0),[v,g]=ct(z,0),d=Fe(l),y=Fe(l+1),w=a?4:10;for(let b=0;b<w;b++){const k=d+(.11+.78*(b+n())/w)*(y-d);o.push(v+.021*x,g-.018,k,513*n()),i.push((k+40)/49,(c[z]-.14*x)/c.at(-1),.2688+m,x)}}h.setAttribute("drain",new Xe(new Float32Array(i),4)),h.setAttribute("position",new Le(s,3)),h.setAttribute("seam",new Xe(new Float32Array(o),4)),h.setIndex(f),h.instanceCount=o.length/4,an(e,"Gouttes sous les coursives",h,ge(Vl,Bo,t,{transparent:!0,premultipliedAlpha:!0,depthWrite:!1,side:xe}))}function Yl(e,t){const{x:a,y:n,z:p}=e.position,s=e.projectionMatrix.elements;if(!e.isPerspectiveCamera||s[2]||s[6]||s[11]!==-1||!(t.height*s[5]>=256))return!1;const f=s[14]/(s[10]-1)*Math.hypot(1,(1+Math.abs(s[8]))/s[0],(1+Math.abs(s[9]))/s[5]),o=s[14]/(s[10]+1),i=Math.hypot(Math.abs(a)+27,Math.abs(n)+28,Math.abs(p)+48);return n+f*1.03+.2<7.8&&i*1.02+.2<o}function Xl(e,t,a,n,p){const s=Ol(n,a),f={...t,shelterDepth:R(s.depthTexture),behindHall:R(!1),sourceCell:R(null),otherCell:R(null),distantCell:R(null)},o=new et,i=new et;_l(o,f);const h=Ul(o,f,p),r=Ra(o,f,!0,p),c=Ra(i,f,!1,p),u=Wl(i,f,a);$l(i,f,a);function l(m,x,z){e.setRenderTarget(z);const v=e.autoClear;e.autoClear=!1;try{e.render(m,x)}finally{e.autoClear=v}}return{pass:s.pass,above:o,inside:i,prepare(){s.prepare(e)},sky(m,x,z,v){if(s.prepare(e),h(),r.visible=!z||f.time.value>14.8,f.behindHall.value=!!(z&&v&&Yl(m,x)),f.behindHall.value){v.add(o);try{l(v,m,x)}finally{v.remove(o)}}else l(o,m,x),v&&l(v,m,x)},draw(m,x,z){f.below.value>.98||z&&f.breachAge.value<.2688||(c(),u.visible=!z||f.breachAge.value>1.9888,l(i,m,x))},dispose(){s.dispose();for(const m of[o,i])for(const x of m.children)x.geometry.dispose(),x.material.dispose()}}}function Kl(){const e=new xt,t=new J,a=new ks,n=new J,p={shaftProjection:{value:new xt},eyeShift:{value:new J},retention:{value:0},shaftFrame:{value:0}};let s=-1/0,f=0,o=0,i=0,h=0,r=0,c=0;function u(){s=-1/0,p.retention.value=p.shaftFrame.value=0}function l(m,x,z,v,g){const d=x-s,w=p.eyeShift.value.subVectors(m.position,t).length(),b=d>=0&&d<.125&&z===f&&v===o&&w<.36&&Math.abs(m.quaternion.dot(a))>.992&&n.dot(g.sun.value)>.99999&&Math.abs(g.flash.value-i)<.035&&Math.abs(g.storm.value-h)<.08&&Math.abs(g.breachAge.value-r)<.13,k=g.breachAge.value>1.72,T=Math.exp(-d*(k?18:8)-w*(k?3:1.3));c=b?Math.min(8,c+1):0,p.retention.value=Math.min(c/(c+1),T),p.shaftFrame.value=b?p.shaftFrame.value+1&7:0,p.shaftProjection.value.copy(e),Vo(p.shaftProjection.value,m.position),e.multiplyMatrices(m.projectionMatrix,m.matrixWorldInverse),t.copy(m.position),a.copy(m.quaternion),n.copy(g.sun.value),i=g.flash.value,h=g.storm.value,r=g.breachAge.value,s=x,f=z,o=v}return{uniforms:p,update:l,reset:u}}const Hl=`in vec2 uv;
out vec4 result;
uniform sampler2D sourceDepth;
uniform sampler2D fluxMap;
uniform vec4 lineA;
uniform float storm,flash,below,breachAge,shutterPhase,poolLevel,air;
uniform int shaftFrame;
uniform vec3 eye;

vec3 samplePoint(vec2 coord){
  return eyeDelta(coord,axialDepth(textureLod(sourceDepth,coord,0.).x));
}
vec3 shortEdge(vec3 a,vec3 b){return dot(a,a)<dot(b,b)?a:b;}

// Local contact between moving props, the flood and static geometry. The
// irradiance volume already supplies the low-frequency contact shadows.
float contact(vec3 p,float d,vec2 coord,float seed){
  if(d>15.)return 1.;
  vec2 px=1./vec2(textureSize(sourceDepth,0));
  vec2 x=vec2(px.x,0.),y=vec2(0.,px.y);
  vec3 dx=shortEdge(samplePoint(coord+x)-p,p-samplePoint(coord-x));
  vec3 dy=shortEdge(samplePoint(coord+y)-p,p-samplePoint(coord-y));
  vec3 n=normalize(cross(dx,dy)+vec3(1.e-14));
  float radius=min(.14,.13/d)/px.y;
  vec2 dir=vec2(cos(seed),sin(seed));
  float amount=0.;
  for(int i=0;i<8;i++){
    float l=(float(i)+.5)/8.;
    vec3 delta=samplePoint(coord+round(dir*(1.8+radius*l*l))*px)-p;
    float r=dot(delta,delta)+.000001;
    amount+=max(0.,(dot(n,delta)-.003)*inversesqrt(r)-.153)*max(0.,1.-r*10.);
    dir=mat2(-.73737,.67549,-.67549,-.73737)*dir;
  }
  return 1.-min(.44,amount*.185)*(1.-smoothstep(8.,15.,d));
}

// Direct skylight through a torn panel. A narrowing core from a clear
// strip of sky sits inside a much broader penumbra. The pressure front
// falls to the deck before any wet scattering is visible in the hall.
float opening(vec2 q,vec2 halfSize,float descent){
  vec2 gap=abs(q)-halfSize;
  float edge=max(gap.x,gap.y);
  float penumbra=.28+.15*descent;
  float diffuse=1.-smoothstep(-penumbra,penumbra,edge);
  float direct=1.-smoothstep(-.14,.14+.032*descent,edge);
  return .44*direct+.56*diffuse;
}
float skylight(vec3 p,vec3 pressure,bool lit,out vec3 cloud){
  float descent=20.25-p.y;
  vec2 q=p.xz+vec2(.053,-.169)*descent;
  float first=pressure.x*opening(q-vec2(-3.1,-19.45),vec2(1.70,1.30),descent);
  float east=pressure.y*opening(q-vec2(2.46,-21.59),vec2(3.86,3.44),descent);
  float west=pressure.z*opening(q-vec2(-2.60,-5.94),vec2(4.80,4.06),descent);
  float overlap=first+east+west;
  // Billows lean across the pool at impact height. Between strikes
  // only evaluate them where the open skylight still lights the air.
  cloud=vec3(.5);
  if(lit||overlap>.001){
    vec2 drift=vec2(-.066,.107)*time;
    cloud=textureLod(noiseMap,p.xz*.063+p.y*vec2(.025,.077)+drift,1.7).rgb;
  }
  if(overlap<=.001)return 0.;
  // Project a tight pattern through the surviving steel, filtered by
  // distance below the opening. A second coarser pattern falls with
  // the spray and drifts transversely along the incoming light.
  vec2 lattice=abs(fract(q*vec2(.754,.778))-.5);
  float mullion=smoothstep(.016,.068+.007*descent,min(lattice.x,lattice.y));
  vec3 ribbons=textureLod(noiseMap,q*.081+vec2(-.013,.009)*time,1.).rgb;
  float slit=(.47+.53*mullion)*(.27+1.72*ribbons.g);
  return min(1.2,overlap)*slit*(.37+cloud.r+.44*cloud.g)*(.92-.025*descent);
}

// The sun is just high enough to cross the fanlight at the far end.
// Project into its own glazing coordinates. A high return stroke hits
// the curved skylight instead. Both patterns are fixed on the building
// along each incident ray, independent of the view and its depth.
float paneLight(vec3 p,vec2 sheet){
  float travel=((sun.z<0.?-40.:9.)-p.z)/sun.z;
  vec2 at=p.xy+sun.xy*travel-vec2(-4.,11.25);
  vec2 profile=at/vec2(14.5,9.);
  float end=smoothstep(-.11,.09,at.y)*(1.-smoothstep(.97,1.05,dot(profile,profile)));
  float gate=mix(smoothstep(-1.51,.96,at.y),1.,end);
  gate*=smoothstep(.1,1.81,min(p.x+17.44,9.73-p.x));
  if(gate<.001)return .0;
  vec2 fan=vec2(at.x/1.32,(at.y-.09)/1.53);
  vec2 roof=(p.xz+sun.xz*((20.25-p.y)/sun.y)+vec2(4.,40.))/vec2(1.29,1.5);
  vec2 border=mix(abs(fract(roof+.5)-.5),abs(fract(fan+.5)-.5),end);
  // Solar penumbra broadens with distance from the steel. The nearest
  // contact hardening and the fine braces come from the real depth map.
  float penumbra=.052+.0041*min(50.,max(0.,mix((20.25-p.y)/sun.y,travel,end)));
  float pane=smoothstep(.014,.064+penumbra,min(border.x,border.y));
  // Broken cloud alternately reveals whole groups of windows. Keep
  // the clear gaps bright between projected bars even at low angles.
  vec4 stratus=textureLod(noiseMap,sheet+vec2(.0017,-.00052)*time,1.65);
  float opening=smoothstep(.335,.713,.59*stratus.r+.29*stratus.g+.12*stratus.a);
  return gate*(.13+.87*pane)*(.16+2.78*opening*opening);
}

// Keep exactly the same jittered cells when the edge of a spray column
// crosses the ray. Only skip cells entirely outside the lit interval.
// During a strike both intervals may be active, so keep the full run.
ivec2 litCells(vec3 first,vec3 ray,float spacing,float steps,bool lit,bool spray){
  if(lit&&spray)return ivec2(0,int(ceil(steps)));
  vec2 origin,rate,lo,hi;
  if(lit){
    float slope=sun.y/sun.z;
    origin=vec2(first.x,first.y+((sun.z<.0?-40.:9.)-first.z)*slope-11.25);
    rate=vec2(ray.x,ray.y-ray.z*slope);
    lo=vec2(-17.34,-1.51);
    hi=vec2(9.63,1000.);
  }else{
    vec2 lean=vec2(.053,-.169);
    origin=first.xz+lean*(20.25-first.y);
    rate=ray.xz-lean*ray.y;
    float spread=.28+.15*20.31;
    lo=(breachAge>12.12?vec2(-7.4,-25.03):vec2(-4.8,breachAge>6.44?-25.03:-20.75))-spread;
    hi=(breachAge>6.44?vec2(6.32,breachAge>12.12?-1.88:-18.15):vec2(-1.4,-18.15))+spread;
  }
  vec2 inv=(2.*step(vec2(.0),rate)-1.)/max(vec2(.000001),abs(rate*spacing));
  vec2 a=(lo-origin)*inv,b=(hi-origin)*inv;
  vec2 enter=min(a,b),leave=max(a,b);
  vec2 keep=clamp(vec2(max(enter.x,enter.y),min(leave.x,leave.y)),.0,steps);
  return ivec2(floor(keep.x),ceil(keep.y));
}

// The four battery ports flank the shutter and the opposite pool wall.
// Scatter only along the visible underwater segment. Test in the reduced
// resolution pass where a port is still many samples wide.
float wallPorts(vec3 ray,vec2 pool){
  float sum=.0;
  for(int i=0;i<4;i++){
    vec3 lamp=vec3(i<2?-7.48:7.48,-1.15,(i&1)==0?-7.:-14.)-eye;
    float path=clamp(dot(lamp,ray),pool.x,pool.y);
    vec3 offset=lamp-ray*path;
    float r2=dot(offset,offset);
    if(r2<.59)sum+=exp(-.093*path)*(1.-smoothstep(.05,.59,r2))/(1.+19.*r2);
  }
  return smoothstep(.08,.49,pool.y-pool.x)*sum;
}

void main(){
  vec2 span=vec2(textureSize(sourceDepth,0));
  vec2 coord=(floor(uv*span)+.5)/span;
  float axial=axialDepth(textureLod(sourceDepth,coord,0.).x);
  // Sample contact at the actual surface texel but march along the
  // continuous centre of the volume cell, even at fractional scales.
  vec3 delta=eyeDelta(uv,axial);
  float d=max(.001,length(delta));
  vec3 ray=delta/d;
  // The same eight-frame blue-noise ranks as the pool. Contact stays
  // fixed because it is not part of the temporal light integration.
  float phase=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.067111,.005837)))+shutterPhase);
  float ao=contact(eyeDelta(coord,axial),d,coord,phase*6.2832);
  float seed=fract(samplePhase(gl_FragCoord.yx+vec2(23.,71.),shaftFrame)+shutterPhase);

  // March an orthographic shadow ray up to the first visible surface.
  // Terminate even background rays at the vault. The sun also lights
  // the spray behind the broken seam when viewed along the galleries.
  float end=vaultExit(eye,ray,d);
  vec2 volume=sunlitRun(eye,ray,end);
  float run=volume.y-volume.x;
  float shaft=0.,light=0.;
  bool lit=storm<.995||flash>.001;
  bool spray=breachAge>1.72;
  if(air>0.&&run>.001&&below<1.&&(lit||spray)){
    vec3 pressure=smoothstep(vec3(0.),vec3(1.15),vec3(breachAge)-vec3(1.72,6.44,12.12));
    #ifdef SMALL
    float steps=clamp(1.5*run,6.,lit?18.:13.);
    #else
    float steps=clamp(2.1*run,8.,lit?36.:22.);
    #endif
    float spacing=run/steps;
    vec3 first=eye+ray*volume.x;
    vec3 origin=(sunMatrix*vec4(first,1.)).xyz;
    vec3 stride=(sunMatrix*vec4(ray*spacing,0.)).xyz;
    ivec2 keep=litCells(first,ray,spacing,steps,lit,spray);
    for(int i=keep.x;i<keep.y;i++){
      float w=min(1.,steps-float(i));
      float k=float(i)+fract(seed+.618034*float(i))*w;
      vec3 p=first+ray*(k*spacing);
      vec3 cloud=vec3(.5);
      float mist=0.;
      if(spray)mist=w*skylight(p,pressure,lit,cloud);
      light+=mist;
      if(lit){
        vec3 projected=origin+stride*k;
        float visible=textureLod(shadowMap,projected,0.);
        if(visible>.001){
          vec2 sheet=projected.xy*vec2(3.1,2.6);
          float shaftLight=paneLight(p,sheet);
          float dust=.75+.55*smoothstep(.18,6.5,p.y);
          float vapor=.35+1.46*smoothstep(.29,.74,cloud.r*.68+cloud.g*.32);
          // The spray picks up the colour of each discharge at its
          // own depth. In the shade it receives only cool diffuse sky.
          shaft+=visible*shaftLight*(w*dust*vapor+mist*3.8);
        }
      }
    }
    shaft*=spacing;
    light*=spacing*(1.-below);
  }
  if(below>.001){
    // Integrate separate warm fluorescent and cool transmitted lobes
    // up to the first surface. A shelf interrupts the beam like a wall.
    // Use the identical refractive folds on the tiles and in the silt.
    vec2 pool=poolInterval(eye.x,ray.x,d);
    vec2 shop=pool.x>.0?vec2(.0,pool.x):vec2(pool.y,d);
    float cool=.0,warm=.0;
#ifdef SMALL
    const float poolLimit=6.,shopLimit=5.;
#else
    const float poolLimit=11.,shopLimit=8.;
#endif
    // In the pool the atlas records hits at the bed. Follow each
    // sample back to the surface for occlusion, then down *that same
    // pencil* to the atlas. This locks every shaft to the tile caustic.
    float lengthWet=min(16.,pool.y)-pool.x;
    if(lengthWet>.001){
      vec3 wetSun=-refract(-sun,vec3(.0,1.,.0),1./1.333);
      float direction=submergedPhase(dot(ray,wetSun));
      float cells=clamp(2.4*lengthWet,3.,poolLimit);
      float pitch=lengthWet/cells;
      for(int i=0;i<int(ceil(cells));i++){
        float weight=min(1.,cells-float(i));
        float path=pool.x+(float(i)+fract(seed+.618034*float(i))*weight)*pitch;
        vec3 p=eye+ray*path;
        vec3 entry=columnEntry(p,wetSun,poolLevel);
        vec2 margin=vec2(7.5,12.5)-abs(entry.xz+vec2(0.,12.5));
        float open=smoothstep(-.04,.22,min(margin.x,margin.y));
        if(open>.001){
          vec3 sunUV=(sunMatrix*vec4(entry+.018*sun,1.)).xyz;
          float visibility=textureLod(shadowMap,sunUV,0.);
          vec2 hit=p.xz-wetSun.xz*((p.y+3.6)/wetSun.y);
          vec2 q=clamp((hit+vec2(7.5,25.))/vec2(15.,25.),.005,.995);
          float flux=textureLod(fluxMap,q,0.).r;
          float depth=max(.0,poolLevel-p.y);
          // A long cell sees several folds. Return towards their mean
          // before the projected stride can produce isolated hot pixels.
          float resolved=1.-.7*smoothstep(.22,1.22,pitch);
          float focus=mix(1.,min(4.2,flux),resolved*smoothstep(.06,1.42,depth));
          float energy=.076+(.18+1.38*direction)*visibility;
          float absorb=weight*pitch/(1.+path*(.082+.005*path));
          cool+=open*absorb*exp(-.14*depth)*focus*energy;
        }
      }
    }
    // Clip at the sill before allocating samples. A shallow glimpse
    // into the shop no longer changes the stride throughout the tank.
    float lengthShop=min(16.,shop.y)-shop.x;
    if(lengthShop>.001){
      float portPhase=submergedPhase(dot(ray,normalize(marketAxis)));
      float cells=clamp(2.4*lengthShop,3.,shopLimit);
      float pitch=lengthShop/cells;
      for(int i=0;i<int(ceil(cells));i++){
        float weight=min(1.,cells-float(i));
        float path=shop.x+(float(i)+fract(seed+.618034*float(i))*weight)*pitch;
        vec3 p=eye+ray*path;
        float absorb=weight*pitch/(1.+path*(.082+.005*path));
        float gate=marketWindow(p);
        if(gate>.001){
          float beam=textureLod(fluxMap,thresholdFluxUV(p),0.).r;
          float fold=.46*max(.0,min(3.,beam)-.39);
          cool+=absorb*gate*(.044+fold)*(.82+1.35*portPhase);
        }
#ifndef SMALL
        // After the diffuse tile bounce only mean flux survives.
        if(p.y> -2.9){
          vec2 tile;
          cool+=.163*.85*absorb*marketBounceMask(p,tile);
        }
#endif
        // Fluorescent reflector over the open drawer and conveyor.
        vec3 offset=p-vec3(14.5,-.557,-10.5);
        offset.z-=clamp(offset.z,-.59,.59);
        float fall=max(.0,-offset.y);
        float r2=dot(offset.xz,offset.xz);
        float louvre=1.-smoothstep(.08+.24*fall,.36+1.03*fall,r2);
        if(louvre>.0&&fall>.0){
          float energy=absorb*louvre*smoothstep(.0,.13,fall);
          float r=dot(offset,offset);
          float phase=.91+1.9*phaseLobe(dot(-offset,ray)*inversesqrt(.031+r),.51);
          warm+=energy*phase*(.81+.19*lineA.w)/(.22+r);
        }
      }
    }
    cool*=.99-.77*storm+flash;
    if(pool.y>pool.x+.08)cool+=4.33*wallPorts(ray,pool);
    shaft=mix(shaft,warm,below);
    light=mix(light,cool,below);
  }
  result=vec4(shaft,light,ao,below>0.||end<=0.?d:end);
}
`,Zl=`// The outer glass writes no depth. A pixel of steel against the sky
// still sees the same column of air in front of the window as a pixel
// of glass. Use the same physical endpoint for marching and upsampling.
float vaultExit(vec3 origin,vec3 ray,float d){
  vec2 edge=mix(vec2(-24.5,-46.),vec2(16.5,15.),step(vec2(0.),ray.xz));
  vec2 reach=(edge-origin.xz)*sign(ray.xz)/max(abs(ray.xz),vec2(.00001));
  reach=mix(vec2(d),reach,step(vec2(.00001),abs(ray.xz)));
  float roof=max(0.,20.25-origin.y)/max(.001,ray.y);
  return max(0.,min(d,min(roof,min(reach.x,reach.y))));
}

// Clip the illuminated air to the inside of the two gallery returns.
// The depth of the enclosing hall still guides reconstruction at the
// edge of a rail. A ray travelling under a gallery can re-enter the nave.
vec2 sunlitRun(vec3 origin,vec3 ray,float end){
  vec3 inv=(2.*step(vec3(.0),ray)-1.)/max(vec3(.000001),abs(ray));
  vec3 a=(vec3(-18.5,-.06,-40.)-origin)*inv;
  vec3 b=(vec3(10.5,20.25,9.)-origin)*inv;
  vec3 lo=min(a,b),hi=max(a,b);
  return vec2(max(.0,max(max(lo.x,lo.y),lo.z)),min(end,min(min(hi.x,hi.y),hi.z)));
}

// Distances along the visible underwater ray occupied by the pool.
// Keep the same cut for the reduced-resolution march and the full
// resolution Beer integral, including an eye exactly inside the sill.
vec2 poolInterval(float x,float dx,float d){
  if(abs(dx)<.000001)return x<=7.5?vec2(.0,d):vec2(d);
  float cut=clamp((7.5-x)/dx,.0,d);
  return dx<.0?vec2(cut,d):vec2(.0,cut);
}
`,Jl=`in vec2 uv;
out vec4 result;
uniform sampler2D rawShafts,lastShafts;
uniform mat4 shaftProjection;
uniform vec3 eyeShift;
uniform float retention;

// Test the four ranges individually. A bilinear sample of a close rail
// against the far wall could otherwise appear to match a mid-distance palm.
vec2 previousLight(vec2 st,float range,float tolerance,out float match){
  ivec2 size=textureSize(lastShafts,0);
  vec2 xy=st*vec2(size)-.5;
  ivec2 base=ivec2(floor(xy));
  ivec2 lo=max(ivec2(0),base),hi=min(size-1,base+1);
  vec4 a=texelFetch(lastShafts,lo,0);
  vec4 b=texelFetch(lastShafts,ivec2(hi.x,lo.y),0);
  vec4 c=texelFetch(lastShafts,ivec2(lo.x,hi.y),0);
  vec4 d=texelFetch(lastShafts,hi,0);
  vec2 f=fract(xy);
  vec4 error=abs(vec4(a.w,b.w,c.w,d.w)-range)/tolerance;
  vec4 valid=1.-smoothstep(vec4(.46),vec4(2.),error);
  vec4 w=valid*vec4(1.-f.x,f.x,1.-f.x,f.x)*vec4(1.-f.y,1.-f.y,f.y,f.y);
  match=dot(w,vec4(1.));
  return (w.x*a.xy+w.y*b.xy+w.z*c.xy+w.w*d.xy)/max(.0001,match);
}

// Reconstruct the two light integrals at march resolution. A wide filter
// here costs much less than enlarging the full-resolution depth gather.
// Reject across depth edges before estimating the local variance. The
// contact and depth channels always belong to this frame's centre ray.
void main(){
  ivec2 pos=ivec2(gl_FragCoord.xy);
  ivec2 size=textureSize(rawShafts,0);
  vec4 centre=texelFetch(rawShafts,pos,0);
  vec2 mean=centre.xy,square=mean*mean;
  float total=1.;
  float tolerance=.053+.033*centre.w;
  for(int y=-2;y<=2;y++)for(int x=-2;x<=2;x++){
    int r2=x*x+y*y;
    if(r2==0||r2>4)continue;
    vec4 v=texelFetch(rawShafts,clamp(pos+ivec2(x,y),ivec2(0),size-1),0);
    float delta=(v.w-centre.w)/tolerance;
    float w=(r2==1?.71:r2==2?.49:.22)/(1.+delta*delta);
    mean+=w*v.xy;
    square+=w*v.xy*v.xy;
    total+=w;
  }
  mean/=total;
  if(retention>0.){
    // Mid-column parallax for the light, end-of-ray range for rejection.
    // Reprojecting light at a distant wall would drag it with the wall.
    vec3 ray=normalize(eyeDelta(uv,1.));
    vec4 old=shaftProjection*vec4(ray*min(19.,centre.w*.55),1.);
    vec2 st=old.xy/max(.001,old.w)*.5+.5;
    if(old.w>0.&&all(lessThan(abs(st-.5),vec2(.5)))){
      float range=length(ray*centre.w+eyeShift);
      float agreement;
      vec2 past=previousLight(st,range,tolerance,agreement);
      // Restrict the old light to the current distribution. A moving
      // palm or handrail can uncover a different beam at equal depth.
      vec2 sigma=sqrt(max(vec2(0.),square/total-mean*mean));
      vec2 limit=.91*sigma+.028*mean+vec2(.021,.007);
      mean+=retention*agreement*clamp(past-mean,-limit,limit);
    }
  }
  result=vec4(mean,centre.zw);
}
`,Ql=`in vec2 uv;
out vec4 result;
uniform sampler2D sourceDepth,sourceColor,fogVolume;
uniform float storm,flash,below,air,breachAge;
uniform float poolLevel;
uniform vec3 eye,aim;
uniform bool filteredShafts;

// A depth-aware tent keeps a shaft behind the railing when reconstructing
// a reduced resolution march. Suppress contact on unmatched silhouettes.
vec3 gatherAir(float d){
  vec2 q=uv*vec2(textureSize(fogVolume,0))-.5;
  vec2 f=fract(q);
  ivec2 index=ivec2(floor(q));
  ivec2 last=textureSize(fogVolume,0)-1;
  float tolerance=.058+.057*d;
#ifndef SMALL
  // A single-frame march (including underwater caustics) still needs
  // the wider quadratic kernel. Reconstructed light is already smooth.
  if(!filteredShafts){
    vec3 accum=vec3(0.);
    float sum=0.;
    index=ivec2(floor(q+.5));
    f=q-vec2(index);
    for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){
      ivec2 tap=ivec2(i,j);
      vec4 cell=texelFetch(fogVolume,clamp(index+tap,ivec2(0),last),0);
      vec2 dist=abs(vec2(tap)-f);
      vec2 weight=mix(.75-dist*dist,.5*(1.5-dist)*(1.5-dist),step(vec2(.5),dist));
      float range=(cell.w-d)/tolerance;
      float w=(weight.x*weight.y)/(1.+range*range);
      accum+=w*cell.xyz;
      sum+=w;
    }
    return (accum+vec3(0.,0.,.019))/(sum+.019);
  }
#endif
  ivec2 lo=max(index,ivec2(0)),hi=min(index+1,last);
  vec4 a=texelFetch(fogVolume,lo,0);
  vec4 b=texelFetch(fogVolume,ivec2(hi.x,lo.y),0);
  vec4 c=texelFetch(fogVolume,ivec2(lo.x,hi.y),0);
  vec4 e=texelFetch(fogVolume,hi,0);
  vec4 range=(vec4(a.w,b.w,c.w,e.w)-d)/tolerance;
  vec4 w=vec4(1.-f.x,f.x,1.-f.x,f.x)*vec4(1.-f.y,1.-f.y,f.y,f.y)/(1.+range*range);
  vec3 accum=w.x*a.rgb+w.y*b.rgb+w.z*c.rgb+w.w*e.rgb;
  return (accum+vec3(0.,0.,.019))/(dot(w,vec4(1.))+.019);
}

void main(){
  float axial=axialDepth(texelFetch(sourceDepth,ivec2(gl_FragCoord.xy),0).x);
  vec3 delta=eyeDelta(uv,axial);
  float d=max(.001,length(delta));
  vec3 ray=delta/d;
  float end=vaultExit(eye,ray,d);
  vec3 a=gatherAir(below>0.||end<=0.?d:end);
  vec3 surface=texelFetch(sourceColor,ivec2(gl_FragCoord.xy),0).rgb*a.z;
  float alignment=clamp(dot(ray,sun),-1.,1.);
  float pressure=smoothstep(1.72,4.1,breachAge);
  float density=mix(.00123,.00247,pressure)*air;
  // The lamp haze in the passage is already in the source colour.
  float arcade=1.-smoothstep(21.,24.,eye.z);
  float fog=1.-exp(-density*min(54.,d)*arcade);
  vec3 skylight=mix(vec3(.186,.215,.26),vec3(.017,.031,.051),storm);
  skylight+=flash*vec3(.051,.088,.163);
  vec3 c=mix(surface,skylight,fog);
  if(a.x>0.&&below<1.){
    // Two sizes of airborne scatterers. Fine dust gives the shafts
    // their broad amber skirt. The coarse droplets pick out a narrower
    // silver core when looking up towards the current discharge.
    float g=mix(.58,.73,pressure);
    float h=1.+g*g-2.*g*alignment;
    float phase=.066+.091*(1.-g*g)*inversesqrt(h*h*h);
    phase+=.012/(1.018-alignment);
    vec3 radiance=min(sunPower,vec3(7.))+flash*vec3(.92,1.16,1.35);
    float column=air*a.x*(.0087+.0022*pressure);
    // Rain is forward scattering, but the viewer should still resolve
    // the bolt through the canopy at the apex of a return stroke.
    column*=1.-pressure*(.31+.52*smoothstep(.52,.99,alignment));
    c+=radiance*phase*(1.-exp(-column));
  }

  if(breachAge>1.72&&below<1.){
    // The sky through missing panes remains a source even after all
    // the shop lights trip. Scatter is local to the illuminated spray.
    vec3 skyAxis=normalize(vec3(.053,1.,-.169));
    float phase=.82+.19/(1.084-max(.0,dot(skyAxis,ray)));
    float haze=1.-exp(-.019*a.y*air);
    vec3 silver=vec3(.041,.074,.13)+flash*vec3(.073,.125,.194);
    c=mix(c,silver*phase,haze);
  }

  if(below>.001){
    // Integrate two segments in the correct order. Seeing the till
    // through two metres of pool water should not put a ten-metre
    // cyan veil over it. The shop is lit only by the portal and tubes.
    vec2 interval=poolInterval(eye.x,ray.x,d);
    bool fromShop=eye.x>7.5;
    float tank=interval.y-interval.x;
    vec3 poolT=exp(-tank*vec3(.324,.102,.071));
    vec3 aisleT=exp(-(d-tank)*vec3(.199,.101,.086));
    vec3 pool=mix(vec3(.009,.11,.139),vec3(.001,.023,.034),storm)*(1.+1.85*flash);
    vec3 shop=mix(vec3(.004,.026,.036),vec3(.001,.011,.017),storm);
    float h=poolLevel-eye.y;
    float toShop=fromShop?.0:tank;
    vec3 tankScatter=columnRadiance(pool,poolT,clamp(h-ray.y*(interval.x+.42*tank),.0,3.72));
    vec3 shopScatter=columnRadiance(shop,aisleT,clamp(h-ray.y*(toShop+.42*(d-tank)),.0,3.72));
    vec3 wet=surface*(poolT*aisleT)+(fromShop?shopScatter+aisleT*tankScatter:tankScatter+poolT*shopScatter);
    // Looking from the dark aisle into open water, light arriving from
    // the free surface scatters forward between the shutter and the
    // first opaque hit. Attenuate this return through the aisle once.
    if(fromShop&&tank>.001){
      vec2 door=eye.yz+ray.yz*interval.x;
      float gate=1.-smoothstep(-.044,.141,shutterEdge(door));
      float mu=sat(dot(ray,normalize(marketAxis)));
      float forward=.38+.62*mu*mu*mu*mu;
      float day=(1.-.84*storm+.65*flash)*smoothstep(.09,1.17,interval.x);
      wet+=vec3(.031,.367,.558)*(gate*forward*day)*aisleT*(1.-poolT);
    }
    wet+=vec3(.0028,.020,.027)*a.y;
    wet+=vec3(.030,.024,.014)*(1.-exp(-.73*a.x));
    // Backscatter in the cone between the port and the first hit.
    // Its optical thickness falls to zero at a close glove or wall.
    if(torchPower>.0){
      float cone=smoothstep(.90,.998,dot(ray,aim));
      wet+=vec3(.016,.026,.031)*torchPower*cone*cone*(1.-exp(-.61*d));
    }
    // Red light scattered around the submerged number box. Integrate
    // only the part of the ray in front of the first opaque surface.
    vec3 bulb=vec3(14.9,-1.29,-12.04)-eye;
    float path=clamp(dot(bulb,ray),.0,d);
    vec3 miss=bulb-ray*path;
    float radius=dot(miss,miss);
    wet+=vec3(.135,.004,.0007)*exp(-.23*path)*(.68/(1.+14.*radius)+.32/(1.+2.2*radius))*
        smoothstep(.0,.51,d)*(1.-smoothstep(.33,2.1,radius));
    c=mix(c,wet,below);
  }
  // All downstream optics, especially shutter reprojection, use true
  // axial depth in metres, not the water material's transparency.
  result=vec4(max(vec3(0.),c),axial);
}
`,bn=e=>Math.min(1,Math.max(0,e));function Je(e){return e=bn(e),e*e*(3-2*e)}function Nt(e){let t=Math.imul(e^34957203,668265261);return t=Math.imul(t^t>>>16,2246822507),((t^t>>>15)>>>0)/4294967296}function qo(e,t,a,n){if(n<=1.72||e<-18.5||e>10.5||a<-40||a>9)return 0;const p=bn(t/20.25),s=(h,r,c,u,l)=>Je((n-h)/1.15)*Je((1-Math.max(Math.abs(r/u),Math.abs(c/l)))/.39),f=s(1.9888,e+3+.1*p,a+17+2.45*p,2.95-1.25*p,2.52-1.22*p),o=s(6.44,e-2.75+.29*p,a+19.35+2.24*p,5.2-1.34*p,4.65-1.21*p),i=s(12.12,e+2.15+.45*p,a+3.55+2.39*p,6.1-1.3*p,5.25-1.19*p);return Math.max(f,o,i)}function ec(e){const n=new Float32Array(384),p=new Float32Array(n.length),s=new Float64Array(64).fill(-1/0);let f=-1/0,o=-1/0,i=-1/0,h=!1;const r=new J,c=new J;function u(l,m,x){const z=Math.floor(14*x),v=x<f||x-f>.42||r.distanceToSquared(l)>3,g=e.below.value>.5,d=e.breachAge.value;(v||g||d<=1.72)&&s.fill(-1/0),v?o=i=-1/0:g!==h&&(g?i=x:o=x),h=g;const y=f,w=v?z-64+1:Math.floor(14*y)+1;if(f=x,h)return r.copy(l),0;for(let T=w;d>1.72&&T<=z;T++){const M=(T%64+64)%64,A=T/14,F=d+A-x,L=v?l:c.lerpVectors(r,l,(A-y)/(x-y)),P=qo(L.x,L.y,L.z,F),j=Je((3.5-L.y)/2),q=Je((F-1.72)/1.1)*Je((5-Math.hypot(L.x+3,L.z+17))/3.2),S=Je((F-2.7)/1.5)*Je((3.1-Math.hypot(L.x-6.5,L.z+16.8))/1.85),I=Je((F-5)/1.8)*Je((2.9-Math.hypot(L.x+1,L.z+10.5))/1.57),U=P*(.16+.36*Math.max(m.y,0))+j*(.61*q+.41*S+.32*I);s[M]=A>=0&&Nt(11*T)<U?A:-1/0}r.copy(l);let b=0;function k(T,M,A){const F=Nt(M+5),L=Nt(M+3)**1.5,P=.84+2.6*Nt(M+4)+.49*A;if(T>=P||T<=0)return;const j=Math.max(0,T-.235-.818*(1-L)),q=.009+.033*L,S=j*j*(.07+.286*L**2),I=Nt(M+1)*2-1+.04*S*(F-.5)+.007*Math.sin(S*12+M),U=Nt(M+2)*2-1-S;if(U<-1.08)return;const G=bn(3.1*(I*I+U*U-.14))*bn(Math.min(T*22,(P-T)*2.5))*(.66+.32*F);G<.01||(n[b]=I,n[b+1]=U,n[b+2]=q,n[b+3]=G,p[b]=F,p[b+1]=Math.min(1.6,j*L),p[b+2]=Math.min(5.8,S/q),p[b+3]=Math.sin(T*59)*Math.exp(-16*T),b+=4)}for(const T of s)T>x-4.5&&k(x-T,Math.round(T*14)*11,0);if(x-o<4)for(let T=0;T<32;T++)k(x-o-.005*T,-157-11*T,1);return b/4}return{marks:n,forms:p,evaluate:u,water(l,m,x){l.set(m,Math.exp(-3.7*(x-o)),h?Math.exp(-3.5*(x-i)):0,Math.max(0,-m))}}}function tc(e,t){const a=new He;a.setAttribute("position",new Le([-1,-1,0,1,-1,0,-1,1,0,1,1,0],3)),a.setIndex([0,1,2,2,1,3]),a.instanceCount=t?680:1570;const n=ge(`
precision highp float;
precision highp int;
in vec3 position;
uniform mat4 projectionMatrix,viewMatrix,sunMatrix;
uniform vec3 eye,sun;
uniform float time;
uniform vec2 pointViewport;
out vec2 disc;
flat out vec3 lightUv;
flat out float power;
void main(){
  vec3 id=fract((float(gl_InstanceID)+.5)*vec3(.3183099,.7548777,.5698403));
  vec3 n=fract((id.yzx+id.zxy)*id*179.2);
  float angle=n.x*6.28+time*(.27+.49*n.y);
  vec3 p=(id-.5)*11.+vec3(.24*sin(angle),.132*cos(angle)-.038*time,.22*sin(1.3*angle));
  vec3 v=p-eye;
  v-=11.*round(v/11.);
  float d=max(.001,length(v));
  vec3 world=eye+v;
  float forward=max(0.,dot(v/d,sun));
  float flash=abs(cos(2.16*angle+world.x));
  power=(.09+.52*flash*flash*flash)*(.28+1.66*forward*forward)*(.35+.95*n.z);
  power*=smoothstep(.22,.93,d)*(1.-smoothstep(2.2,5.45,d));
  power*=smoothstep(.06,.47,world.y)*(1.-smoothstep(14.3,15.,world.z));
  vec4 center=viewMatrix*vec4(world,1.);
  if(power<.012||center.z>-.12){gl_Position=vec4(3.,3.,1.,1.);return;}
  float pixel=-center.z*2./(pointViewport.y*projectionMatrix[1][1]);
  float radius=.00058+.00143*n.z*n.z;
  float spread=max(pixel*1.16,radius+.0031*(1.-smoothstep(.22,1.32,d)));
  power*=radius/spread;
  lightUv=(sunMatrix*vec4(world,1.)).xyz;
  disc=position.xy;
  center.xy+=disc*spread;
  gl_Position=projectionMatrix*center;
}`,`
precision highp float;
precision highp sampler2DShadow;
in vec2 disc;
flat in vec3 lightUv;
flat in float power;
uniform sampler2DShadow shadowMap;
uniform vec3 sunPower;
out vec4 result;
void main(){
  float visibility=textureLod(shadowMap,lightUv,0.);
  float fall=max(0.,1.-dot(disc,disc));
  result=vec4(sunPower,visibility*power*fall*fall);
}`,e,{transparent:!0,depthWrite:!1,blending:Wa});n.name="Verrière · pollen";const p=new ze(a,n);return p.frustumCulled=!1,{mesh:p,dispose(){a.dispose(),n.dispose()}}}function nc(e,t,a,n){const p={fxaa:!0,advanced:!1,temporal:!1,exposure:0,stormExposure:-.32,halo:.055,air:1,grain:.015,sharpness:.69,bodycam:.82,fringe:45e-5,distort:.04,motion:.85},s=["grain","sharpness","bodycam","fringe","distort"],f=ve(),o=ve(),i=ve(),h=Kl(),r=a?[]:[ve(),ve()],c=Array.from({length:5},()=>ve());for(const q of c)Io(e.device,q.texture);const u=No(),l=ec(t),m=Eo(a,l),x=tc(t,a),z=new Nn,v=new st,g=new J,d={...t,...u.uniforms,...h.uniforms,disc:R(z),portWater:R(new st),shutterPhase:R(0),viewRayBasis:R(new Ms),reciprocalRange:R(new Nn),invVP:R(new xt),air:R(1),filteredShafts:R(!1),torchVP:R(new xt),torchPower:t.beam,sourceColor:R(null),sourceDepth:R(null),fogVolume:R(f.texture),hasDrops:R(!1),glassFilm:R(null),condensation:R(0),ev:R(0),sharpness:R(0),halo:R(0),grain:R(0),fringe:R(0),distort:R(0),bodycam:R(1),maritime:R(0),advancedAA:R(!1),tick:R(0),meter:R(null),sceneColor:R(o.texture),aspect:R(1),hdr:R(0)};for(const[q,S]of c.entries())d["bloom"+q]=R(S.texture);const y=(a?`#define SMALL
`:"")+ha+Uo+Zl+ra,w=jt(y+Hl,d),b=a?null:jt(ha+Jl,{...h.uniforms,viewRayBasis:d.viewRayBasis,rawShafts:R(f.texture),lastShafts:R(r[1].texture)}),k=jt(y+Ql,d),T=jt(Go,{src:R(null),first:R(0),halfStep:R(!1)}),M={fxaa:!0,temporal:!1},A=_o(M,[o,i],d);f.texture.name="Verrière · shafts";for(const q of r)q.texture.name="Verrière · shaft reconstruction";o.texture.name="Verrière · camera medium",i.texture.name="Verrière · lens",c.forEach((q,S)=>{q.texture.name="Verrière · bloom "+S});let F=-1/0,L=0;function P(q,S,I,U,$,G,Y=t.time.value,Q){const K=G?.settings??$??p,{width:B,height:V}=S,C=Math.min(a?.32:.5,(a?448:1024)/B);f.setSize(Math.max(1,Math.round(B*C)),Math.max(1,Math.round(V*C))),o.setSize(B,V),i.setSize(e.domElement.width,e.domElement.height),Oo(q,d.viewRayBasis.value,d.reciprocalRange.value),d.sourceColor.value=S.texture,d.sourceDepth.value=S.depthTexture,d.shutterPhase.value=G?.offset?.[0]??0,d.air.value=K.air??p.air;const W=!!b&&!G&&!K.xr&&d.air.value>0&&t.below.value===0;d.filteredShafts.value=W,W?h.update(q,Y,f.width,f.height,t):h.reset();const E=e.autoClear;if(K.dust!==!1&&t.storm.value<.99&&t.below.value<.01&&q.position.z<20.45&&(e.autoClear=!1,e.setRenderTarget(S),e.render(x.mesh,q)),e.autoClear=!0,w.render(e,f),W){const ie=r[L];ie.setSize(f.width,f.height),b.uniforms.lastShafts.value=r[1-L].texture,b.render(e,ie),d.fogVolume.value=ie.texture,L=1-L}else d.fogVolume.value=f.texture;if(k.render(e,o),G&&(G.accumulate(o),!G.last)){e.autoClear=E;return}const{position:O}=q,D=G?.frameTime??Y-F,_=t.storm.value,Z=Je((O.z-21.6)/2.7),se=_*(1-Z),H=D<0||D>.42||O.distanceToSquared(g)>3||!!G&&!G.exposure;g.copy(O),F=Y,u.update(q,D,G?0:(K.motion??p.motion)*(K.motionBlur??1),H),d.invVP.value.multiplyMatrices(q.matrixWorld,q.projectionMatrixInverse),v.set(...t.sun.value,0).applyMatrix4(q.matrixWorldInverse).applyMatrix4(q.projectionMatrix),v.w>.001&&_<.95&&t.below.value<.5?z.set(.5+.5*v.x/v.w,.5+.5*v.y/v.w):z.set(-4,-4);const re=K.xrEye?1-n.next:n.next;K.xrEye||(n.expose(re,o,d,z,se+Z,H?0:D,H&&!n.carry,!Z),n.next=1-re,n.carry=!1),d.meter.value=n.targets[re].texture;let ee=o;for(const ie of c)ie.setSize(Math.max(1,Math.floor(ee.width/2)),Math.max(1,Math.floor(ee.height/2))),T.uniforms.src.value=ee.texture,T.uniforms.first.value=ee===o?1:0,T.uniforms.halfStep.value=ee!==o&&ee.width===2*ie.width&&ee.height===2*ie.height,T.render(e,ie),ee=ie;const le=O.y-t.poolLevel.value;for(const ie of s)d[ie].value=K[ie]??p[ie];const oe=d.bodycam.value>0?m.update(e,q,Y):null;K.xr?d.portWater.value.set(1,0,0,0):l.water(d.portWater.value,le,Y),d.glassFilm.value=oe,d.hasDrops.value=!!oe;const pe=qo(O.x,O.y,O.z,t.breachAge.value);d.condensation.value=.067*pe*(1-t.below.value)*d.bodycam.value,d.ev.value=(K.exposure??p.exposure)+p.stormExposure*se,d.tick.value=G?.tick??Math.floor(Y*30)%32768,d.hdr.value=I?1:0,d.halo.value=(K.halo??p.halo)*(1+.32*se+1.05*Z),d.aspect.value=q.aspect,M.fxaa=!G&&(K.temporal||K.fxaa!==!1),M.xr=!!K.xr,A.render(e,U,Q,q,Y,t),e.autoClear=E}function j(){m.dispose(),x.dispose(),b?.material.dispose();for(const q of[w,k,T,A])q.material.dispose();for(const q of[o,i,f,...r,...c])q.dispose()}return{draw:P,dispose:j,settings:p,final:A,passes(q){return d.sourceColor.value=q.texture,d.sourceDepth.value=q.depthTexture,[[q,[x.mesh]],[f,[w.mesh]],...b?[[r[0],[b.mesh]]]:[],[o,[k.mesh]],[c[0],[T.mesh]],m.pass,...A.passes()]}}}const ac=`// Trace the directional source to the curved roof or one of its end
// lights. A projected pane stays in the same place on a tread, the deck
// and a shop wall even if their texture scales and orientations differ.
uniform sampler2D vaultFilm;
vec3 transmittedSun(vec3 p,float visible){
  if(visible<=.001||p.y>20.25||p.y<-.13||(storm>=1.&&flash<.002))
    return vec3(visible);
  vec2 e=vec2(14.5,9.);
  vec2 q=(p.xy-vec2(-4.,11.25))/e,d=sun.xy/e;
  float a=dot(d,d),b=dot(q,d);
  float t=(sqrt(max(0.,b*b-a*(dot(q,q)-1.)))-b)/a;
  vec3 hit=p+sun*t;
  vec2 uv;
  float transmission=1.;
  vec3 filterTint=vec3(1.,.992,.94);
  if(hit.z< -40.||hit.z>9.){
    // Slightly different tint and solar penumbra per pane of the
    // south/north fanlights. The opaque rails cast their own shadows.
    float endZ=sun.z<0.?-40.:9.;
    t=(endZ-p.z)/sun.z;
    vec2 at=p.xy+sun.xy*t-vec2(-4.,11.25);
    if(t<0.||at.y<0.||dot(at/e,at/e)>1.03)return vec3(visible);
    uv=at/vec2(1.32,1.53);
    vec2 seam=abs(fract(uv+.5)-.5);
    vec4 tint=textureLod(noiseMap,(floor(uv)+.5)/512.,0.);
    float shade=smoothstep(.005,.064+.0022*t,min(seam.x,seam.y));
    transmission=(.28+.72*shade)*(.8+.35*tint.r);
    filterTint+=vec3(-.089,.01,.079)*(tint.g-.27);
  }else{
    if(t<0.||hit.y<11.25)return vec3(visible);
    float theta=atan((hit.x+4.)/14.5,(hit.y-11.25)/9.);
    // Truncated elliptic arc expansion, from the left to the right eave.
    float arc=18.70446+11.9076*theta+1.365*sin(2.*theta)-.0396*sin(4.*theta);
    uv=vec2(hit.z+40.,arc);
    if(storm>.01){
      vec4 film=textureLod(vaultFilm,uv/vec2(49.,37.40892),0.);
      transmission*=1.-.44*film.b+.58*film.a;
      filterTint*=mix(vec3(1.),vec3(.76,.89,1.),film.b);
    }
  }
  // Mineral scale on the glazing softens with projector distance.
  vec4 dirt=textureLod(noiseMap,.089*uv,clamp(.089*t,.2,3.7));
  return visible*transmission*filterTint*(.71+.49*dirt.r+.18*dirt.g);
}
`,Ao=`// Inner seams in the two large breaches shear away with their beads.
// End the cuts inside panels whose centres already failed. Keep the
// outer splinters on their own uprights and the heavy portal at z=-22.05.
bool tornBay(vec3 p,float age){
  if(p.y<17.8||p.y>20.31||age<.2688)return false;
  if(abs(p.z+19.45)<.039&&p.x> -4.7&&p.x< -1.54)return true;
  if(age<5.29)return false;
  vec2 q=p.xz;
  vec2 east=abs(q-vec2(1.82,-21.33));
  vec2 west=abs(q-vec2(-2.64,-5.93));
  bool opening=east.x<3.13&&east.y<1.78&&abs(q.y+22.05)>.18;
  bool nearest=age>10.99&&west.x<3.03&&west.y<2.02;
  return opening||nearest;
}
`,oc=`precision highp float;
precision highp int;
precision highp sampler3D;
in vec3 point,axis;
in vec4 tint;
in vec2 st;
in float contact;
flat in vec4 mat;
uniform vec3 cameraPosition,sun,sunPower;
uniform float time,storm,breachAge,flash,below,poolLevel,sequenceTime;
uniform float clipSurface;
uniform sampler2D glassFeed;
uniform sampler2D filmMap,noiseMap,vaultFilm,gamePrint;
uniform vec4 glassBays[11],lineA,lineB,fault;
uniform vec3 eye,aim;
uniform float beam;
#ifndef RETURN
uniform sampler2D throughMap,throughDepth;
uniform mat4 viewMatrix,projectionMatrix;
#endif
out vec4 result;
#include <gi>

// Pinned beads share the same surface with the mobile film. Their
// footprints shrink when a stream has just swept over the glass.
vec3 beads(vec2 uv,float footprint,float wet){
  vec2 cell=uv*49.;
  float visible=1.-smoothstep(.28,1.35,footprint*49.);
  if(visible<.001)return vec3(0.);
  vec4 rand=textureLod(noiseMap,(floor(cell)+.5)/512.,0.);
  vec2 p=fract(cell)-.5+.54*(rand.rb-.5);
  p.y*=.81;
  float r=.035+.193*rand.a*rand.a;
  float h=dot(p,p)/(r*r);
  float shape=visible*smoothstep(.32,.68,rand.g+.34*wet)*(1.-smoothstep(.54,1.,h));
  return vec3(p/r,1.)*shape;
}

// Only explicitly exposed glazing receives water. The four ground runs
// share the flood datum, but the east arcade, each guard and each escalator
// have separate histories. st.y on the escalators follows the lower shoe.
vec2 deposition(int fx,vec4 grain){
  if(breachAge<=0.)return vec2(0.);
  float row,along,h=point.y;
  if(fx==120||fx==118){
    // A poster under its own cover is inset into a closed shutter.
    if(fx==120&&tint.a<.075)return vec2(0.);
    if(h>=5.){
      if(point.x<15.9||point.x>16.72||h>6.1)return vec2(0.);
      h-=5.;
      row=4.;
      along=(point.z+27.)/24.;
    }else if(abs(axis.x)>.7){
      row=point.x>0.?0.:1.;
      along=(point.z+46.)/61.;
    }else{
      row=point.z<0.?2.:3.;
      along=(point.x+24.5)/41.;
    }
  }else if(fx==122){
    if(abs(point.x-10.62)>.15)return vec2(0.);
    row=h>9.9?6.:5.;
    h-=row==6.?10.:5.;
    along=(point.z+27.)/24.;
  }else if(fx==121){
    row=point.z< -10.5?7.:8.;
    along=(point.x+1.)/11.56;
    // Shop patch UVs are stored in repeats of the 30 cm glass material.
    h=.3*st.y+.246;
  }else return vec2(0.);
  if(h<0.||h>1.12||along<0.||along>1.)return vec2(0.);
  vec4 mark=textureLod(glassFeed,vec2(along,(row+.5)/9.),0.);
  float crest=mark.x;
  float tip=max(crest+.025,mark.y*(.84+.39*grain.g));
  // A clinging drop can outlive the jet that left it. Continuous trickles
  // stop first, and can never start above the local splash envelope.
  float air=smoothstep(crest-.012,crest+.023,h);
  float haze=air*(1.-smoothstep(crest,tip,h));
  float wash=air*(1.-smoothstep(crest,mix(crest,tip,.72),h));
  return clamp(vec2(mark.z*haze,mark.w*wash),0.,1.);
}

float glassPower(vec3 p){
  vec4 branches=p.y<4.67?lineA:lineB;
  vec2 feed=p.x< -4.?branches.xy:branches.zw;
  return mix(feed.x,feed.y,smoothstep(-18.,-13.,p.z));
}

// A lamp in the 112 px probe covers a much larger solid angle than its
// real diffuser. Retain the low-energy room and colour ratios, reserving
// the sharp highlights for the local geometry intersected below.
vec3 roomReturn(vec3 env,float shoulder){
  float peak=max(env.r,max(env.g,env.b));
  return env/(1.+shoulder*max(.0,peak-.16));
}

// Reproject the *near* arcade into the glass. The atlas supplies the
// far hall but cannot place a narrow lamp on the correct side of its
// column for an eye walking along the window. Test one candidate on
// the reflected ray, including occlusion of the globe by its own pier.
vec3 arcadeReturn(vec3 env,vec3 ray,vec3 n,float pixel){
  bool upper=point.y>4.67;
  float level=upper?5.:0.;
  vec2 at=point.xz+vec2(4.,15.5);
  bool side=abs(n.x)>.7;
  vec2 wall=side?vec2(sign(at.x),0.):vec2(0.,sign(at.y));
  vec2 along=side?vec2(0.,1.):vec2(1.,0.);
  float outward=dot(ray.xz,wall);
  float radius=dot(at,wall);
  float row=side?15.:25.;
  // When a ray meets the false ceiling first, replace the image of the
  // distant vault. A narrow plaster rib breaks the two rows of lights.
  if(ray.y>.14){
    float reach=(level+4.374-point.y)/ray.y;
    vec2 hit=at+ray.xz*reach;
    float transverse=abs(dot(hit,wall)-row-2.54);
    if(reach>.0&&reach<14.&&transverse<3.16){
      float pitch=side?3.55:22.6/6.;
      float halfRow=side?5.5:2.5;
      float offset=dot(hit,vec2(-wall.y,wall.x));
      float aa=clamp(.004*reach+pixel*1.6,.01,.16);
      float limit=(halfRow+.5)*pitch;
      float ceiling=(1.-smoothstep(2.962,3.16,transverse))*(1.-smoothstep(limit-.06,limit+.31,abs(offset)));
      ceiling*=1.-smoothstep(10.,14.,reach);
      float bus=glassPower(vec3(hit.x-4.,level+4.374,hit.y-15.5));
      float rib=1.-smoothstep(.148-aa,.148+aa,abs(transverse-1.9));
      vec3 plaster=vec3(.121,.091,.067)*bus+vec3(.007,.011,.016)*storm+vec3(.043,.062,.107)*flash;
      env=mix(env,plaster*(1.-.38*rib),ceiling*.89);
      float j=round(offset/pitch+halfRow);
      if(transverse<.42&&j>=0.&&j<=halfRow*2.&&mod(j,3.)!=1.){
        float dx=offset-pitch*(j-halfRow);
        float edge=max(abs(dx)-.503,abs(transverse-.121)-.078);
        float lobe=(1.-smoothstep(-aa,aa,edge))*min(1.,.1/aa);
        bool reserve=mod(j,6.)==2.;
        vec3 key=reserve?vec3(.83,1.12,1.07):vec3(1.18,.87,.57)*bus;
        env=mix(env,key,lobe*ceiling*smoothstep(.15,.43,ray.y));
      }
    }
  }
  if(abs(outward)<.11)return env;
  float t=(row-radius)/outward;
  if(t<-.5||t>13.)return env;
  float alongAt=dot(point.xz+ray.xz*t,along);
  int idx=side?int(clamp(round((alongAt+38.)/7.5),0.,6.)):
    7+int(clamp(round((alongAt+13.)/6.4),0.,3.));
  vec4 bay=glassBays[idx];
  vec2 pillar=along*bay.x+wall*row-vec2(4.,15.5)*abs(wall);
  vec2 delta=pillar-point.xz;
  float approach=dot(delta,ray.xz)/max(.001,dot(ray.xz,ray.xz));
  vec2 closest=approach*ray.xz-delta;
  float dist=length(closest);
  float aa=clamp(1.45*pixel+.003*approach,.009,.15);
  float block=0.;
  float glide=(1.-smoothstep(9.5,13.,t))*smoothstep(.11,.19,abs(outward));
  // On the upper shop windows the belt and bronze rail sit in front of
  // the far probe. Respect the two missing runs on the east landing.
  if(upper&&radius>row+2.&&outward<-.11&&point.y+ray.y*t<6.37){
    float travel=(row-.38-radius)/outward;
    vec3 hit=point+ray*travel;
    float y=hit.y-level;
    float span=side?21.3:11.3;
    float edge=span-abs(dot(hit.xz+vec2(4.,15.5),along));
    if(wall.x>.5)edge=min(edge,min(abs(hit.z+16.8)-1.35,abs(hit.z+10.5)-1.9));
    if(y>.04&&y<1.23&&edge>-.12){
      float width=clamp(.004*travel+pixel*1.35,.009,.13);
      float mask=smoothstep(-width,width,edge)*glide;
      float belt=1.-smoothstep(.047-width,.047+width,abs(y-1.02));
      float brass=1.-smoothstep(.019-width,.019+width,abs(y-.877));
      float bus=glassPower(hit);
      vec3 lit=vec3(.22,.014,.026)*bus+vec3(.23,.032,.067)*flash;
      env=mix(env,lit,belt*mask*min(1.,.069/width));
      env=mix(env,vec3(.34,.203,.078)*(bus+flash),brass*mask*min(1.,.026/width));
    }
  }
  if(dist<.427+aa&&approach>0.){
    float entry=approach-sqrt(max(.0,(.427*.427-dist*dist)/max(.001,dot(ray.xz,ray.xz))));
    vec3 hit=point+ray*entry;
    float y=hit.y-level;
    block=(1.-smoothstep(.427-aa,.427+aa,dist))*smoothstep(.0,.079,entry)
      *smoothstep(.0,.091,y)*(1.-smoothstep(4.17,4.43,y));
    if(block>.001){
      vec2 face=normalize(hit.xz-pillar);
      vec3 normal=vec3(face.x,0.,face.y);
      vec3 body=upper?vec3(.675,.469,.235):vec3(.532,.256,.065);
      float collar=1.-smoothstep(.04,.049+aa,min(abs(y-.208),abs(y-4.208)));
      body=mix(body,vec3(.036,.116,.105),collar);
      vec3 wash=delugeGI(hit,normal,storm,flash);
      // The curved glaze picks up the long, narrow white ceiling cards.
      float roll=dot(face,along);
      float polish=1.-smoothstep(.022,.082+aa,abs(roll+.46));
      vec3 column=body*wash+vec3(.184,.131,.071)*glassPower(hit)*polish;
      env=mix(env,column,.93*block*glide);
    }
  }
  vec2 lamp=pillar+wall*(bay.y-row);
  vec3 bulb=vec3(lamp.x,level+3.15,lamp.y);
  vec3 v=bulb-point;
  float distance=dot(v,ray);
  if(distance>.0&&distance<13.){
    vec3 miss=v-distance*ray;
    if(dot(miss,miss)<.46*.46){
      float off=length(miss);
      int mask=int(wall.x+wall.y<0.?bay.z:bay.w);
      bool battery=(mask&(upper?2:1))!=0;
      vec3 q=bulb-fault.xyz;
      float watts=max(0.,(battery?1.:glassPower(bulb))+fault.w*(1.-smoothstep(.11,1.4,dot(q,q))));
      float occlusion=distance>approach?1.-block:1.;
      float core=1.-smoothstep(.151-aa,.151+aa,off);
      // The backlit equator is interrupted by the bronze retaining ring.
      // A single source, with only a small spill in the surrounding dust.
      float front=sqrt(max(0.,.151*.151-off*off));
      float height=-(miss.y+front*ray.y);
      float band=1.-smoothstep(.001,.008+.65*aa,abs(height+.039));
      float cap=1.-smoothstep(-.13-aa,-.13+aa,height);
      float metal=max(cap,band*min(1.,.018/aa));
      float halo=1.-smoothstep(.058,.39,off);
      vec3 light=vec3(1.,.59,.214)*watts;
      vec3 opal=light*(2.57+10.2*front)+.06*env;
      vec3 holder=light*vec3(.43,.29,.12)+.26*env;
      env=mix(env,mix(opal,holder,metal),core*occlusion*glide);
      env+=light*.061*halo*halo*occlusion*glide;
    }
  }
  return env;
}

// A vertical guard reflects its opposite number, even where the two
// centre guards are just 392 mm apart. Intersect the moulded belt and
// the battery-backed comb lights independently of the room probes.
vec3 stairReturn(vec3 env,vec3 ray,float pixel){
  if(point.x<-.8||abs(ray.z)<.064)return env;
  float lane=point.z< -10.5?-11.4:-9.6;
  float toward=lane-point.z;
  bool across=toward*ray.z>0.;
  if(!across&&abs(point.z+10.5)>.25)return env;
  float t=2.*(across?toward:-10.5-point.z)/ray.z;
  vec2 hit=point.xy+ray.xy*t;
  float distanceToEnd=min(hit.x+.465,10.095-hit.x);
  float fade=smoothstep(.0,.19,distanceToEnd)*(1.-smoothstep(5.,8.,t));
  float y=hit.y-clamp((hit.x-.5)*(5./9.2),0.,5.);
  float aa=clamp(1.8*pixel+.004*t,.003,.046);
  float rubber=1.-smoothstep(.034-aa,.034+aa,abs(y-.991));
  float chrome=1.-smoothstep(.016-aa,.016+aa,abs(y-.943));
  vec3 red=vec3(.21,.013,.022)*(.31+.69*glassPower(point)+.83*flash);
  env=mix(env,red,rubber*fade);
  env+=chrome*fade*(env*.17+vec3(.092,.104,.118)*(.7+flash));
  if(across){
    vec2 p=point.xy+ray.xy*(t*(1.292/1.408));
    float x=1.204+1.472*clamp(round((p.x-1.204)/1.472),0.,5.);
    vec2 q=p-vec2(x,(x-.5)*(5./9.2)+.184);
    vec2 d=abs(mat2(.87885,-.47751,.47751,.87885)*q)-vec2(.0705,.013);
    float strip=1.-smoothstep(-aa,aa,max(d.x,d.y));
    env+=vec3(3.7,1.912,.68)*strip*min(1.,.017/aa)*fade;
  }
  return env;
}

// Per-pane handling rather than a tint over the camera. The deposits
// stay in the glazing stops, broad arcs record the cleaner's cloth, and
// scuffs/pinpoints only resolve when the footprint is small enough.
// x haze, y de-polished edges, z fine specular scatter.
vec3 handling(int fx,vec2 metre,float pixel,vec4 grain,float wet,bool cafe){
  bool rail=fx==121||fx==122;
  bool upper=point.y>4.7;
  bool door=fx==120&&tint.a>(upper?.2:.15);
  float base=upper?point.y-5.:point.y;
  float edge,touch=0.,sill;
  if(cafe){
    // Steam and coffee residue survive in the brass recess of Le Relais.
    sill=abs(base-1.09);
    edge=min(sill,min(abs(base-2.135),abs(abs(st.x*.8-1.0755)-1.061)));
    touch=.68*(1.-smoothstep(.033,.247,sill));
  }else if(rail){
    float h=st.y*.3;
    sill=h;
    edge=min(h,(fx==121?.692:.699)-h);
    if(fx==122)edge=min(edge,abs(h-.08));
    touch=smoothstep(.41,.656,h);
  }else if(door){
    float dx=st.x*(upper?.3:.8);
    float jamb=min(dx,(upper?1.2446:.899)-dx);
    sill=abs(base-(upper?.263:.248));
    edge=min(sill,abs(jamb-(upper?.048:.036)));
    edge=min(edge,abs(abs(base-(upper?.983:.957))-(upper?.044:.05)));
    edge=min(edge,abs(abs(base-(upper?2.137:2.337))-(upper?.036:.068)));
    edge=min(edge,abs(base-(upper?2.334:2.777)));
    float nearGrip=abs(jamb-(upper?.168:.114));
    touch=(1.-smoothstep(.04,.17,nearGrip))*(1.-smoothstep(.18,.36,abs(base-1.08)));
  }else if(upper){
    // Recover the two standard gallery bay widths from the same leases
    // used by galleries.js. The video display has four close-set bars.
    bool side=abs(axis.x)>.7;
    float span=side?60.48/5.:40.4/3.;
    float width=(span-2.97)*.5;
    float dx=abs(st.x*.3-(width-.048)*.5);
    sill=abs(base-.463);
    edge=min(sill,min(abs(base-2.786),abs(dx-(width*.5-.05))));
    float along=side?(point.z+15.5)*sign(point.x+4.):-(point.x+4.)*sign(point.z+15.5);
    float bay=round(along/span);
    int id=(side?(point.x>0.?18:26):(point.z>0.?22:30))+int(bay);
    bool video=id==21||(id==18&&along>bay*span);
    bool tall=id==16||id==17||id==22||id==23||id==30;
    float spacing=video?.408:id==30?.752:id==22?.994:tall?.464:width*.175;
    float bar=abs(dx-spacing);
    if(video)bar=min(bar,abs(dx-3.*spacing));
    edge=min(edge,abs(bar-.02));
  }else{
    sill=abs(base-.425);
    edge=min(sill,abs(abs(base-2.598)-.03));
    edge=min(edge,abs(base-2.812));
    // Fracture cells carry impact coordinates instead of pane UVs.
    if(fx==120)edge=min(edge,abs(st.x*.8-.035));
  }
  float trap=1.-smoothstep(.004,.057+grain.g*.067,edge);
  float scale=1.-smoothstep(.006,.091+.097*grain.g,sill);
  float seal=(1.-smoothstep(.001,.009+min(pixel,.027),edge))*min(1.,.013/max(.001,pixel));
  float meanHaze=.103+.33*trap+.16*touch+.141*scale;
  if(pixel>=.04)return vec3(meanHaze,seal,0.)*(1.-.76*wet);
  vec2 uv=metre+vec2(abs(axis.x)>.7?point.x:point.z,0.)*.361;
  vec2 cloth=vec2(uv.x,uv.y+.19*sin(3.72*uv.x+.55*uv.y+.78*grain.b));
  float lod=max(0.,log2(max(.001,pixel*416.)));
  vec4 wipe=textureLod(noiseMap,cloth*vec2(.145,1.37)+.014*grain.zy,lod);
  vec4 dust=textureLod(noiseMap,uv*1.76+.016*grain.zx,lod+.31);
  float drag=smoothstep(.42,.7,.24*grain.b+.58*wipe.g+.18*wipe.a);
  float oil=touch*smoothstep(.36,.69,.36*dust.g+.43*wipe.b+.21*grain.a);
  float residue=trap*(.105+.39*dust.r)+scale*(.053+.21*wipe.a);
  float haze=.16*drag+.071*wipe.a+.41*oil+residue;
  seal*=.62+.61*dust.g;
  float catchLight=0.;
#ifndef RETURN
  if(pixel<.011){
    // Trolley rubs at waist height and short, fine abrasions elsewhere.
    // Integrate the line width over one pixel to prevent pinprick aliasing.
    vec2 cell=uv*vec2(4.7,8.3);
    vec3 key=fract(floor(cell).xyx*vec3(.1031,.11369,.13787));
    key+=dot(key,key.yzx+19.19);
    vec3 rnd=fract((key.xzz+key.yzx)*key.zyx);
    vec2 q=(fract(cell)-.5)/vec2(4.7,8.3);
    float scratch=abs(q.y+.049*(rnd.z-.5)+q.x*(rnd.y-.5)*1.14+.39*q.x*q.x);
    float width=.00021+.00035*rnd.x;
    float aa=.63*pixel+.00014;
    float hair=(1.-smoothstep(width-aa,width+aa,scratch))*min(1.,width/aa);
    hair*=1.-smoothstep(.006,.018+.056*rnd.z,abs(q.x));
    float rub=1.-smoothstep(.04,.43,abs(base-.9));
    hair*=smoothstep(.68-.26*max(rub,touch),.86,rnd.x);
    float speck=smoothstep(.797,.95,dust.a+.037*(grain.a-.5));
    catchLight=(hair+.41*speck)*(.41+.55*trap+.48*oil+.36*drag)*
               (1.-smoothstep(.0017,.011,pixel));
  }
#endif
  return vec3(mix(haze,meanHaze,smoothstep(.019,.04,pixel)),seal,catchLight)*(1.-.76*wet);
}

// Randomise the attachment threshold as well as the radius. Low-energy
// mist gives a few isolated lenses instead of dimming the entire pane.
vec3 pinned(vec2 uv,float frequency,float pixel,float wet){
  float blur=pixel*frequency;
  if(blur>.88)return vec3(0.);
  vec2 p=uv*frequency;
  vec3 v=fract(floor(p).xyx*vec3(.1031,.11369,.13787));
  v+=dot(v,v.yzx+19.19);
  vec4 seed=fract((v.xyzz+v.yzzx)*v.zyxy);
  vec2 q=fract(p)-.5+.53*(seed.xy-.5);
  // The lower meniscus collects mass before the contact line lets go.
  // The centre stays pinned even while the running film shears sideways.
  float size=.033+.126*seed.z*seed.z;
  float sag=seed.z*seed.z*wet;
  q.x*=1.+.23*clamp(q.y/size,-1.,1.)*sag;
  q.y=(q.y+.024*sag)*(.96-.16*sag);
  float a=smoothstep(.0,.074,wet-.87*seed.w);
  float r=length(q);
  float dd=max(.018,.49*blur);
  float radius=min(1.,size/dd);
  float cap=a*radius*radius*(1.-smoothstep(size-dd,size+dd,r));
  vec2 slope=q/max(size,r);
  return cap*vec3(slope*(.67+.46*dot(slope,slope)),1.);
}

// Only the far side of a crack scatters. The edge thins out into a
// branching fan until the fragments kick out of the glazing channel.
float cracks(vec2 p,float radius){
  float d=length(p);
  float a=atan(p.y,p.x+1.e-6);
  vec2 grit=textureLod(noiseMap,p*.28,0.).ga-.5;
  float radial=3.66*a+.79*sin(7.*a)+.46*sin(23.*a)+.13*sin(d*26.+3.*a)+.24*grit.x;
  float spoke=abs(fract(radial)-.5)*max(.011,d)*.27;
  float splinter=abs(fract(6.65*d+.32*sin(9.*a)+.58*sin(3.*a)+.13*grit.y)-.5)*.15;
  float width=max(.0009,radius*.65);
  float vein=min(spoke,splinter+.012*smoothstep(.01,.042,spoke));
  return (1.-smoothstep(0.,width*1.6,vein))*min(1.,.0035/width);
}

#ifndef RETURN
// Resolve the exit ray against the full-resolution scene captured before
// glazing. Depth rejection keeps the opaque mullions in front of the water.
vec3 transmit(vec3 dir,vec3 departure,float coverage,vec3 slab){
  vec2 uv=gl_FragCoord.xy/vec2(textureSize(throughMap,0));
  float z=textureLod(throughDepth,uv,0.).x;
  float depth=projectionMatrix[3].z/min(-.00001,2.*z-1.+projectionMatrix[2].z);
  float gap=max(0.,depth-1./gl_FragCoord.w);
  vec3 view=mat3(viewMatrix)*dir;
  // A water lens changes the *angle*. A parallel-sided sheet changes
  // only the origin of the exiting ray, independent of the gap behind it.
  vec3 shift=mat3(viewMatrix)*(departure*min(.76,gap/max(.1,depth))*coverage+
    slab*smoothstep(.008,.051,gap)/max(.1,depth));
  vec2 offset=(shift.xy+view.xy*shift.z/max(.28,-view.z));
  offset*=vec2(projectionMatrix[0].x,projectionMatrix[1].y)*.5;
  vec2 hit=uv+offset;
  vec2 pad=min(hit,1.-hit);
  hit=mix(uv,hit,smoothstep(.0,.02,min(pad.x,pad.y)));
  if(textureLod(throughDepth,hit,0.).r<gl_FragCoord.z)hit=uv;
  return textureLod(throughMap,hit,0.).rgb;
}
#endif

// The café sits between two distant probes. Its low canopy and the folded
// parasols sit well inside their parallax box. Stop rays there before they
// pick up the bright shopfronts at the far side of the hall.
vec3 relaisReturn(vec3 env,vec3 ray,float pixel){
  float radius=max(.006,pixel*2.4);
  float run=max(.001,ray.z);
  float edge=(2.152-point.y)*run-.108*ray.y;
  float hood=1.-smoothstep(-radius,radius,edge);
  float bus=glassPower(point);
  vec3 shade=vec3(.062,.046,.025)*bus+vec3(.036,.046,.061)*flash;
  // Fluted brass lip at the front of the glass, then the granite sill.
  float brass=1.-smoothstep(.013,.024+radius,abs(edge)*.96);
  float sill=1.-smoothstep(-radius,radius,(point.y-1.069)*run+.212*ray.y);
  vec3 top=shade*(1.+.29*sin(point.x*177.))+vec3(.34,.21,.08)*brass*bus;
  vec3 light=vec3(.34,.245,.16)*(1.-.89*storm)+vec3(.19,.27,.36)*flash;
  // The counter glass has a slightly etched back face. Preserve the
  // broad highlights under the shutters and soften the distant tubes.
  env=roomReturn(env,.63)*.69;
  for(int i=0;i<2;i++){
    vec2 post=i==0?vec2(-6.863,-32.27):vec2(-11.721,-32.86);
    vec2 hit=point.xy+ray.xy*((post.y-point.z)/run);
    float t=clamp((hit.y-1.076)/1.545,0.,1.);
    float r=.047+.067*sin(3.14159*t)+.133*pow(1.-t,5.);
    float x=(hit.x-post.x)*run;
    float mask=smoothstep(.0,.15,run)*(1.-smoothstep(r-.018,r+.018+radius,abs(x)));
    mask*=smoothstep(.94,1.1,hit.y)*(1.-smoothstep(2.59,2.68,hit.y));
    float rib=.5+.5*cos(5.9*x/max(.025,r)+.8*t);
    vec3 dyed=i==0?vec3(.41,.074,.05):vec3(.038,.23,.155);
    env=mix(env,light*mix(dyed,vec3(.84),rib),.91*mask);
  }
  env=mix(env,light*.57,sill);
  return mix(env,top,hood);
}

// Reserve sharp emitter images for rays that actually strike the
// aperture, even if the footprint is below one radiance texel.
float cabinetLamp(vec3 ray,vec3 center,vec3 extent,float radius,float blur){
  vec3 light=center-point;
  float t=max(0.,dot(light,ray));
  vec3 d=light-t*ray;
  float u=clamp(dot(d,extent)/max(.00001,dot(extent,extent)),-1.,1.);
  light-=u*extent;
  t=max(0.,dot(light,ray));
  float distanceToRay=length(light-t*ray);
  float w=blur*t+.002;
  float core=(1.-smoothstep(radius-w,radius+w,distanceToRay))*radius/max(w,radius);
  return core+.043*exp(-4.*distanceToRay/(.04+.21*t));
}

vec3 cabinetReturn(vec3 env,vec3 ray,int fx,float pixel,float dust){
  float blur=clamp(.003+.92*pixel+.017*dust,.004,.061);
  vec3 room=roomReturn(env,1.08);
  if(fx==218){
    // Backglass is 136 mm forward of the timber box. Resolve the
    // silkscreen and score at their own depth on the inclined cover.
    vec2 face=vec2(.996304,.085894);
    vec2 d=vec2(-9.829,18.615)-point.xz;
    float t=-dot(d,face)/max(.0001,-dot(ray.xz,face));
    vec2 projected=vec2(dot(ray.xz*t-d,vec2(face.y,-face.x)),point.y+t*ray.y);
    vec2 tag=vec2(projected.x,projected.y-1.469)/vec2(.704,.648)+.5;
    if(t>0.&&t<2.&&max(abs(tag.x-.5),abs(tag.y-.5))<.5){
      float level=clamp(log2(1.+660.*blur*t),.0,4.);
      room=textureLod(gamePrint,COAST_RECT.xy+COAST_RECT.zw*tag,level).rgb*vec3(.63,.54,.47);
      tag=(projected-vec2(.173,1.237))/vec2(.281,.073)+.5;
      if(max(abs(tag.x-.5),abs(tag.y-.5))<.5)
        room=textureLod(gamePrint,SCORE_RECT.xy+SCORE_RECT.zw*tag,level).rgb*3.7;
    }
  }
  vec3 amber=vec3(4.45,2.5,.92);
  room+=amber*cabinetLamp(ray,vec3(point.x< -8.?-9.675:-6.325,2.379,15.429),vec3(0.),.091,blur);
  room+=vec3(1.04,1.57,1.68)*cabinetLamp(ray,vec3(-8.055,3.536,17.23),vec3(0.,0.,.66),.022,blur);
  if(ray.x>0.){
    vec3 segment=vec3(-5.917,2.45,clamp(point.z+ray.z*(-5.917-point.x)/ray.x,15.73,19.432));
    room+=vec3(7.7,.35,.76)*cabinetLamp(ray,segment,vec3(0.),.019,blur);
  }else{
    // Reflected Ressac tube. Resolve just the low frequencies that
    // survive the frosted cover (sunset, water, lettering and cutover).
    vec3 face=vec3(.98276,.18297,-.02654);
    vec3 d=vec3(-9.706,1.389,17.22)-point;
    float t=-dot(d,face)/max(.0001,-dot(ray,face));
    vec3 delta=t*ray-d;
    vec2 q=vec2(dot(delta,vec3(-.027,.0,-.99963)),delta.y/.983)/vec2(.522,.436)+.5;
    vec2 distanceToEdge=abs(q-.5);
    float rim=max(distanceToEdge.x,distanceToEdge.y)+.66*pow(distanceToEdge.x*distanceToEdge.y,1.5);
    if(t>.0&&t<3.1&&rim<.58){
      float lod=clamp(log2(1.+512.*blur*t),1.,4.);
      vec3 ink=textureLod(gamePrint,CRT_RECT.xy+CRT_RECT.zw*clamp(q,.03,.97),lod).rgb;
      float radius=length((q-vec2(.5,.469))*vec2(1.22,1.));
      vec3 phosphor=mix(vec3(.043,.38,.55),vec3(.54,.14,.23),smoothstep(.397,.53,q.y));
      phosphor=mix(phosphor,vec3(.029,.026,.13),smoothstep(.5,.9,q.y))+.34*ink;
      phosphor+=vec3(1.55,.84,.39)*exp(-65.*radius*radius);
      vec2 title=(q-vec2(.5,.754))/vec2(.892,.221)+.5;
      if(max(abs(title.x-.5),abs(title.y-.5))<.49)
        phosphor+=textureLod(gamePrint,TITLE_RECT.xy+TITLE_RECT.zw*title,lod).rgb*1.8;
      float cut=max(1.-smoothstep(1.28,1.4,abs(mod(sequenceTime,17.83)-10.85)),smoothstep(.11,.67,flash));
      room=mix(room,1.6*mix(phosphor,vec3(.025,.36,.41),cut),1.-smoothstep(.42,.57,rim));
    }
    room+=vec3(.023,1.47,1.72)*cabinetLamp(ray,vec3(-10.32,2.34,17.17),vec3(0.),.131,blur);
  }
  return room;
}

void main(){
#ifdef RETURN
  if(below>.5?point.y>poolLevel+.012:point.y<max(.017,clipSurface-.012))discard;
#endif
  int fx=int(mat.w);
  if((fx==89&&breachAge>=.2688)||(fx==90&&breachAge>=4.72+tint.a)||
    (fx==91&&breachAge>=10.4+tint.a))discard;
  bool roof=fx>=84&&fx<=91;
  bool cabinet=fx==218||fx==219||fx==222;
  bool barrel=roof&&abs(axis.z)<.5;
  bool broken=fx==118||fx==119;
  // The cut-out pieces of a timed pane carry their fracture delay in
  // alpha. Before that instant they are the same stock as the barrel.
  float material=broken?.12:(fx==90||fx==91)?.3:tint.a;
  vec3 view=normalize(cameraPosition-point);
  vec3 n=normalize(axis);
  if(dot(view,n)<0.)n=-n;
  vec3 up=vec3(0.,1.,0.);
  vec3 side=abs(n.x)>.7?vec3(0.,0.,1.):vec3(1.,0.,0.);
  if(barrel){
    side=vec3(0.,0.,1.);
    // Unit tangent follows increasing developed distance from the west
    // eave, including the nearly vertical panes. Never mirror gravity.
    up=normalize(vec3(-n.y,n.x,0.));
  }
  vec2 metre=barrel?st:vec2(dot(point,side),point.y);
  if(fx==218){
    side=vec3(.085894,0.,-.996304);
    up=normalize(cross(side,n));
    metre=(st-.5)*vec2(.676,1.294);
  }else if(fx==222){
    side=normalize(vec3(axis.z,0.,-axis.x));
    metre.x=dot(point,side);
  }
  float pixel=max(length(dFdx(metre)),length(dFdy(metre)));
  float proximity=1.-smoothstep(.018,.072,pixel);
  vec4 grain=texture(noiseMap,metre*vec2(.11,.068)+.007*point.zy);
  vec2 bend=(grain.xy-.5)*.003;
  float mineral=smoothstep(.43,.8,grain.b*.49+grain.r*.51);
  vec2 feed=roof?vec2(storm):deposition(fx,grain);
  if(fx==222){
    // Mist drifting into the entrance leaves isolated beads. Only
    // splash near the sill can supply an actual running strand.
    float breeze=smoothstep(3.8,14.,breachAge)*(1.-smoothstep(15.25,16.92,point.z));
    float splash=smoothstep(14.,22.,breachAge)*(1.-smoothstep(.63,1.36,point.y));
    feed=vec2((.31+.48*grain.r)*breeze+.29*splash,.54*splash);
  }
  float wet=feed.x;
  float h=0.,spark=0.,surge=0.,rim=0.;
  if(barrel&&wet>.001){
    float arc=point.x< -4.?st.y:37.40891934-st.y;
    // The simulation is one finite catchment. The gradient, thickness
    // and air front come from conserved flux across actual roof chords.
    vec2 coord=vec2(point.z+40.,arc)/vec2(49.,37.40891934);
    vec4 water=textureLod(vaultFilm,coord,0.);
    float rivulet=smoothstep(.075,.68,water.b);
    vec3 bead=beads(metre,pixel,wet)*(1.-rivulet);
    surge=water.b;
    rim=water.a;
    h=water.b+.21*bead.z;
    float thinning=mix(.62,1.28,smoothstep(.15,.9,grain.a));
    vec2 streak=textureLod(noiseMap,metre*vec2(.16,.046)+.014*(grain.rg-.5),.5).gb-.5;
    bend+=(vec2(.167,.27)*water.rg+.11*streak*water.b)*thinning+.53*bead.xy;
    spark=(.49*water.a+.093*rivulet)*thinning+.24*bead.z;
  }else if(roof&&wet>.001){
    vec2 p=metre;
    // Smooth, stationary glass defects steer the streams. A second
    // oblique sample at the larger scale breaks up the repeating tile.
    vec2 q=p+vec2(.115*sin(.79*p.y+.47*p.x),.081*cos(.58*p.x));
    q+=.19*(grain.rg-.5);
    vec4 flow=textureLod(filmMap,q/vec2(2.4,3.2),0.);
    vec4 wide=textureLod(filmMap,(p.yx*vec2(.002,.018)+q)/vec2(5.27,7.43),0.);
    float dry=1.-smoothstep(.02,.46,flow.z);
    vec3 bead=beads(metre,pixel,wet)*dry;
    vec4 wetFilm=mix(wide,flow,.23+.64*proximity);
    h=wet*(wetFilm.z+.28*bead.z);
    bend+=wet*((.052+.235*proximity)*wetFilm.xy+.62*bead.xy);
    spark=wet*(wetFilm.w*(.12+.88*proximity)+.27*bead.z);
    // A stationary channel network on vertical windows guides the
    // runoff from the frame. A pressure wave travels down the channel.
    float fall=p.y;
    vec2 channel=vec2(p.x+.105*(grain.r-.5)+.032*sin(p.y*3.41+p.x*3.9),fall);
    vec4 watershed=textureLod(noiseMap,channel*vec2(.19,.014),.82);
    channel.x+=.072*(watershed.b-.5);
    float travel=fall+time*.81;
    vec4 surgeMap=textureLod(noiseMap,vec2(channel.x*.097,travel*.034),1.);
    float edge=.51*watershed.r+.28*watershed.a+.21*wide.z;
    float load=.44*surgeMap.b+.56*surgeMap.r;
    float line=edge+.22*load+.041*flow.z;
    float amount=wet*.67;
    surge=smoothstep(.524,.715,line)*amount;
    rim=amount*(1.-smoothstep(.0,.066,abs(line-.581)))*(.44+.56*load);
    bend+=vec2((watershed.g-.5)*rim+.37*wide.x*surge,
               .58*surge*(surgeMap.g-.5)+wide.y*rim)*.48;
    h+=.78*surge;
    spark+=.29*rim+.17*surge*load;
  }else if(wet>.001){
    // World-locked glass. Do not pan a texture downwards, or let water
    // climb an inclined handrail. The solver already transports mass in -Y.
    vec2 p=metre+vec2(abs(axis.x)>.7?point.x:point.z,0.);
    p.x+=.035*sin(.94*metre.y+.71*metre.x)+.009*(grain.r-.5);
    // Only the exposed edge of the gallery feels the cross-draught.
    // Shear the channel downhill in +Z, never translate the pinned drops.
    float shear=fx==122?.041+.023*sin(.71*point.z+.61*time):.0;
    vec2 trace=p+vec2(shear*st.y*.3,0.);
    vec4 film=vec4(0.);
    if(feed.y>.001)film=textureLod(filmMap,trace/vec2(2.4,3.2),0.);
    float run=feed.y*smoothstep(.097,.37,film.z);
    vec3 beadsA=pinned(p,34.,pixel,wet);
    vec3 beadsB=pinned(p+vec2(.68,2.19),87.,pixel,wet*.73);
    vec3 pins=(beadsA+.73*beadsB)*(1.-run);
    h=run*film.z+.21*pins.z;
    bend+=.47*pins.xy+(.083+.42*proximity)*run*vec2(film.x,film.y+shear*film.x);
    spark=run*film.w*(.13+.87*proximity)+.16*dot(pins.xy,pins.xy);
  }
  float fracture=0.;
  if(roof&&fx<88){
    float dt=breachAge-(fx==84?.2688:fx==85?4.72:10.4);
    // Long blade edges catch the lightning even between distant panes.
    float chips=smoothstep(.29,.78,grain.a+.14*grain.g);
    float split=smoothstep(-.14,.09,dt);
    float edge=1.-smoothstep(.0,max(.004,.83*fwidth(tint.a)),tint.a);
    fracture=split*(.043+.27*chips+edge*(.48+.52*grain.g));
    bend+=split*(grain.xy-.5)*(.052+.17*edge);
  }
  if(broken&&breachAge>mat.y*.1-.19){
    float dt=breachAge-mat.y*.1;
    fracture=cracks(st,pixel)*smoothstep(-.19,-.014,dt-.039*length(st));
    float chip=1.-smoothstep(.0,max(.0018,.78*fwidth(tint.a)),tint.a);
    fracture=.33*fracture+chip*smoothstep(-.094,.043,dt-.024*length(st))*(.48+.52*grain.a);
    if(fx==119&&dt>0.)fracture+=.37*pow(max(0.,reflect(-view,n).y),6.);
  }
  // Slight bow between mullions shifts the reflection across a large
  // display light. Sealed cabinets and falling splinters have no such bow.
  bool window=(fx==120&&tint.a>=.075)||fx==118;
  bool rail=fx==121||fx==122;
  bool relais=abs(point.z+34.509)<.002&&abs(point.x+8.15)<3.31&&n.z>.99&&point.y<2.16;
  bool panel=window||rail||relais;
  bool chiller=point.y< -1.7&&point.z> -5.83&&point.x>8.68&&point.x<19.3;
  vec3 wear=panel?handling(fx,metre,pixel,grain,h,relais):vec3(0.);
  // Low undulation in the plate, finer roller wave in the long axis.
  // Modulate the phase to avoid a continuous ripple across adjoining bays.
  vec2 bow=panel?sin(metre*vec2(3.7,8.3)+metre.yx*.48+grain.bg*4.1)*
      vec2(.0036,.0013)*(rail?.68:1.):vec2(0.);
  bow+=wear.x*(grain.rg-.5)*.0062+wear.z*(grain.ga-.5)*.013;
  vec3 ripple=side*bend.x+up*bend.y;
  float scale=0.;
  if(cabinet){
    // Dust clings to the cracked cover, leaving cleaner arcs where
    // wrists have rubbed along the plunger end of the table.
    vec2 frame=fx==218?vec2(.338,.647)-abs(metre):fx==219?min(st,1.-st)*vec2(.718,.673):
      vec2(.07,abs(point.y-.638));
    float grime=1.-smoothstep(.001,.054,min(frame.x,frame.y));
    vec4 dirt=texture(noiseMap,metre*1.17+.031*grain.rb);
    vec4 wipe=texture(noiseMap,(metre+vec2(.0,.17*metre.x*metre.x))*vec2(.25,4.37));
    float salt=smoothstep(.71,.86,dirt.a)*(.18+.82*proximity);
    float hands=fx==218?1.-smoothstep(-.617,-.377,metre.y+.091*grain.g):0.;
    scale=(.056+.33*grime+.083*mineral+.05*wipe.r)*(1.-.86*hands)+.58*salt;
    bow+=.0021*(wipe.rg-.5)+(.004+.012*scale)*(dirt.rg-.5);
    if(fx==218&&storm>.01){
      vec3 drops=beads(metre,pixel,storm*(.19+.42*grain.g));
      ripple+=.46*(side*drops.x+up*drops.y);
      h+=.13*drops.z;
      spark+=.55*drops.z;
    }
  }
  if(chiller){
    // The sealed double pane retains a narrow air space. Its gasket
    // collects chalky bloom and faint vertical streaks where it failed.
    vec2 edge=min(st,1.-st)*vec2(.682,1.544);
    float seal=1.-smoothstep(.0,.046,min(edge.x,edge.y));
    vec4 trace=textureLod(noiseMap,point.xy*vec2(.87,.059)+.03*grain.gr,1.2);
    scale=(.17+.83*seal)*(.31+.69*smoothstep(.27,.77,.65*trace.r+.35*grain.a));
    scale+=.19*mineral*trace.b;
    ripple+=vec3(.008*(trace.r-.5),.003*(grain.a-.5),.0)+.003*vec3(st-.5,.0);
  }
  vec3 tilt=ripple+side*bow.x+up*bow.y;
  if(panel&&dot(view,axis)<0.)tilt=-tilt;
  vec3 lens=normalize(n+tilt);
  vec3 ray=reflect(-view,lens);
  float nv=clamp(dot(view,lens),.0,1.);
  float fresnel=.047+.85*pow(1.-nv,4.);
  float rough=roof?.104+.041*min(1.,h):.079+.084*min(1.,h);
  // The etched café hatch uses one prefiltered level. The unetched plate
  // retains the native level even at glancing angles.
  if(panel)rough=relais?.28:.08;
  // Inset door leaves face the same arcade probes as the fixed windows.
  // Do not sample the service room behind the south exchange wall.
  vec3 origin=window?clamp(point,vec3(-24.49,.01,-45.99),vec3(16.49,10.,14.99)):point;
  if(fx==222&&ray.z<0.&&point.z<15.19)origin.z=14.96;
  // The shared radiance box ends at y=4.57, just above the actual
  // ceiling seen in a window. Align its upward crossing with the lip.
  if(window)origin.y+=.196*smoothstep(.12,.25,ray.y);
  vec3 env=delugeReflection(origin,ray,rough,storm,flash);
  if(cabinet&&point.z>15.1&&!(fx==222&&ray.z<0.&&point.z<15.19))
    env=cabinetReturn(env,ray,fx,pixel,scale);
  else if(relais)env=relaisReturn(env,ray,pixel);
  else if(panel)env=roomReturn(env,(rail?.54:1.64)+.57*wear.x);
  else if(fx==0&&point.y>.04&&point.y<8.){
    // A deck lid or meter glass behind the shop plate sees the darker
    // recess and only a fraction of the bright concourse through it.
    vec2 wall=abs(point.xz+vec2(4.,15.5))-vec2(20.28,30.28);
    float inset=max(wall.x,wall.y);
    if(point.z>15.&&abs(point.x+8.)<2.45)inset=-1.;
    if(abs(point.x+8.15)<3.31&&abs(point.z+35.77)<1.24)inset=-34.509-point.z;
    if(inset>.0){
      float aperture=1./(1.+2.18*inset);
      env=roomReturn(env,1.36)*(.17+.65*aperture);
    }
  }
  float sky=max(0.,dot(-view,sun));
  float thickness=fx==121?.014:rail?.012:.008;
  float offset=0.,glassPath=0.;
  if(panel||roof){
    // Fresnel at both faces of 8 mm plate or laminated 12 mm guard
    // glass. Snell gives the internal angle and lateral displacement.
    float eta=mix(1.519,1.333,smoothstep(.037,.19,h));
    float ct=sqrt(1.-(1.-nv*nv)/(eta*eta));
    float rs=(nv-eta*ct)/(nv+eta*ct);
    float rp=(eta*nv-ct)/(eta*nv+ct);
    float f=.5*(rs*rs+rp*rp);
    fresnel=min(.96,2.*f/(1.+f));
    offset=thickness*(1.-nv/(eta*ct));
    glassPath=thickness/ct;
    if(fx==121){
      env=stairReturn(env,ray,pixel);
    }else if(!roof&&!relais&&point.y>.04&&point.y<9.5){
      float detail=smoothstep(.93,.998,max(abs(n.x),abs(n.z)))*(1.-smoothstep(.023,.064,pixel));
      if(detail>.001)env=mix(env,arcadeReturn(env,ray,n,pixel),detail);
    }
  }else{
    // Near and far surface returns, with a single reflection from the
    // water-air boundary on each attached droplet.
    float f=mix(.041,.021,smoothstep(.03,.19,h));
    f+=(1.-f)*pow(1.-nv,5.);
    fresnel=min(.95,2.*f/(1.+f));
  }
  vec3 sheen=fresnel*env*(roof?.44:1.);
  vec3 scatter=vec3(.058,.11,.123)*(.21+.39*material)*(1.-.91*storm);
  if(chiller){
    sheen*=1.33-.33*scale;
    scatter+=scale*vec3(.034,.060,.063)*(.82-.39*storm);
  }
  if(roof)scatter+=mineral*(vec3(.003,.006,.012)+.074*sunPower*pow(sky,14.));
  else scatter*=.058+.15*mineral;
  if(cabinet){
    vec3 dustLight=vec3(.059,.065,.056)+min(env,vec3(2.))*.26+.052*flash;
    if(fx==218){
      // Very short paths between the three luminous bumpers and
      // the underside of the glass pick out the embedded grit.
      float d=min(length(st-vec2(.312,.747)),length(st-vec2(.577,.812)));
      dustLight+=vec3(.85,.391,.048)/(1.+278.*d*d);
      dustLight+=vec3(.41,.035,.008)/(1.+338.*dot(st-vec2(.58,.661),st-vec2(.58,.661)));
    }
    scatter+=dustLight*scale;
    sheen*=1.-.45*min(1.,scale);
  }
  if(panel){
    // Bright cards catch old cleaning marks. Keep their energy tied to
    // the reflected environment, the local branch and the actual flash.
    float volts=glassPower(point);
    vec3 incident=vec3(.046,.039,.029)*volts+vec3(.033,.05,.076)*flash;
    incident+=min(env,vec3(.93))*.14;
    float rake=.28+.72*(1.-nv);
    scatter+=incident*(wear.x*(.107+.177*rake)+wear.z*(.34+.47*rake));
    scatter+=wear.y*vec3(.017,.034,.026)*((.24+.11*rake)*volts+.53*flash);
    // Only the back-face return passes through the iron in the plate.
    // Dust softens the coherent reflection, concentrating at the putty.
    vec3 iron=vec3(3.1,.79,1.83)*glassPath;
    sheen*=max(.31,1.-.45*wear.x-.29*wear.y-.22*wear.z)*
      (1.-iron*(1.-fresnel));
    if(beam>.001){
      vec3 light=eye-point;
      float d=max(.01,dot(light,light));
      light*=inversesqrt(d);
      float cone=smoothstep(.81,.967,-dot(light,aim));
      float glance=max(.0,dot(ray,light));
      float glint=pow(glance,660.)*1.14+.093*pow(glance,38.);
      vec3 key=vec3(1.14,1.06,.95)*beam*cone/(1.+.24*d);
      scatter+=key*(.017*wear.x+.14*wear.z+.019*wear.y);
      sheen+=key*fresnel*glint;
    }
  }
  float caustic=clamp(spark+.6*length(bend),0.,1.);
  float strip=pow(clamp(.55+.45*ray.y,0.,1.),11.);
  vec3 highlight=vec3(.25,.41,.56)*(.087+.88*flash)+strip*vec3(.24,.24,.195);
  if(panel)highlight=mix(highlight,min(env,vec3(1.38)),.57);
  scatter+=highlight*(caustic*(roof?.73:.16)+fracture*1.42);
  if(roof&&sky>.44&&(storm<1.||flash>.0)){
    scatter+=sunPower*pow(sky,29.)*(.005+.26*caustic);
    // Backlit deposits and grazing scratches bloom only in the forward
    // lobe of the sun. The rest of a clear panel remains transparent.
    vec2 polish=metre*vec2(.071,.137);
    vec4 trace=textureLod(noiseMap,polish+.01*grain.rg,1.1);
    float wash=.32*trace.r+.17*trace.g+.31*trace.a+.20*grain.b;
    float hot=pow(sky,128.)*(.063+.48*smoothstep(.38,.88,wash));
    float glints=pow(sky,17.)*min(1.,2.*length(bend)+.21*mineral);
    scatter+=sunPower*(.55*hot+.16*glints);
  }
  float absorb=roof?.108*material+.07*mineral+.25*h:
    .009+.064*material+.016*mineral+.097*h;
  absorb+=.32*scale;
  if(panel)absorb+=1.47*glassPath+(.079*wear.x+.21*wear.y+.066*wear.z)*(1.+.31*(1.-nv));
  vec3 roofTransmission=vec3(1.);
  if(roof){
    // Sheets of water darken the glazing in streaks. The sky stays
    // unobscured in the ragged holes outside the remaining laminate.
    absorb+=.37*wet+.40*surge;
    // The five turquoise barrel tints and the paler fanlight are
    // through-glass colours. Convert to extinction along the internal
    // Snell path. Dirt and water on the faces have separate losses.
    vec3 dye=log(max(tint.rgb,vec3(.01)))*(19.*glassPath);
    roofTransmission=(1.-fresnel)*exp(dye-absorb*vec3(1.32,1.03,.95));
    scatter+=(.42*rim+.15*surge)*highlight*(.48+.52*grain.r);
    scatter+=wet*grain.g*vec3(.004,.006,.007);
  }
#ifdef RETURN
  float alpha=roof?clamp(1.-dot(roofTransmission,vec3(.2126,.7152,.0722)),.036,.99):
    clamp(1.-(1.-fresnel)*exp(-absorb),.036,.99);
  result=vec4((scatter+sheen)/alpha,alpha);
#else
  // A fully resolved slab shift replaces the transmitted image. Mixing
  // two copies at a several-pixel separation makes the labels go double.
  float shift=offset*sqrt(max(0.,1.-nv*nv))/max(.0001,pixel);
  float slab=window?smoothstep(.31,.94,shift):0.;
  if(roof){
    // The distant sky sees no angular deflection through a parallel
    // plate. Only the water film needs the depth-tested lens shift.
    vec3 back=wet>.001?transmit(-view,ripple,.22,vec3(.0)):
      texelFetch(throughMap,ivec2(gl_FragCoord.xy),0).rgb;
    result=vec4(back*roofTransmission+scatter+1.08*sheen,.92);
  }else if(h<.002&&fracture<.001&&slab<.015){
    // Preserve layers through the guard, and skip three full-resolution
    // fetches when the lateral shift at the window is subpixel.
    float alpha=clamp(1.-(1.-fresnel)*exp(-absorb),.036,.99);
    result=vec4((scatter+sheen)/alpha,alpha);
  }else{
    // Use the parallel offset only for the display directly in front
    // of opaque stock. Never erase a second pane behind a guard rail.
    // Droplets on the exposed face are convex, bending rays back toward
    // their centres. The plate offsets the ray without changing its angle.
    vec3 back=transmit(-view,panel?-ripple:ripple,.128,-n*(offset*slab));
    vec3 loss=panel?vec3(absorb)+glassPath*vec3(1.63,-.68,.36):absorb*vec3(1.32,1.03,.95);
    vec3 transmittance=exp(-loss)*(1.-fresnel);
    float alpha=clamp(1.-transmittance.r+3.8*length(bend)+.47*fracture+.96*slab,.036,.998);
    vec3 refracted=back*max(vec3(0.),transmittance-(1.-alpha));
    result=vec4((refracted+scatter+sheen)/alpha,alpha);
  }
#endif
}
`,sc=`precision highp float;
precision highp int;
in vec3 position;
in vec4 normal,dye,finish;
in vec2 uv;
uniform mat4 projectionMatrix,viewMatrix;
uniform float time,storm,poolLevel,breach,breachAge,returnSlide;
uniform int actor;
uniform sampler2D waveMap;
out vec3 point,axis;
out vec2 st;
out vec4 tint;
out float contact,localHead,caseLight;
flat out vec4 mat;
#include <objects>
// Loose things on the checkerboard are lighter than the basket. They
// stay on their contact points until there is enough draft to lift.
void arcadePose(inout vec3 p,inout vec3 n){
  bool slip=mat.w==113.;
  bool cap=!slip&&p.x> -7.31;
  bool trapped=p.x< -8.;
  vec2 at=slip?p.xz:cap?vec2(-7.11,18.064):trapped?vec2(-8.388,15.858):
    p.z>17.?vec2(-7.629,17.782):vec2(-7.793,16.404);
  vec4 wave=textureLod(waveMap,(at+vec2(24.5,46.))/vec2(41.,66.),0.);
  float h=poolLevel+wave.r;
  vec3 surface=doorwayWaves(at,h,wave.yz);
  if(slip){
    // Wet paper drapes over each small wave and twists in the current.
    float free=smoothstep(.002,.027,h);
    p.y=mix(p.y,max(.002,h+surface.x+.002+(p.y-.014)*.21),free);
    p.x+=free*(.014*sin(time*2.2+12.*p.z)+.016*clamp(wave.g,-1.,1.));
    n=normalize(n-free*n.y*vec3(surface.y,0.,surface.z));
    return;
  }
  float lift=max(.0,h+.87*surface.x-(cap?.032:.069));
  float move=smoothstep(.0,.018,h-(cap?.032:.06));
  float a=move*(.095*sin(2.49*time+at.x*9.)-.7*surface.z+.23*clamp(wave.b,-.76,.76));
  mat2 roll=mat2(cos(a),sin(a),-sin(a),cos(a));
  vec2 pivot=vec2(cap?.036:.055,at.y);
  p.yz=pivot+roll*(p.yz-pivot);
  n.yz=roll*n.yz;
  p.y+=lift-(cap?.012:0.);
  float range=trapped?.009:cap?.022:.032;
  p.xz+=range*move*(.61*sin(vec2(1.86,1.01)*time+at.y)+clamp(wave.yz,vec2(-.5),vec2(.5)));
}
void main(){
  vec3 p=position,n=normal.xyz;
  mat=round(255.*finish);
  if(actor>=40&&actor<50)timekeeperPose(actor,p,n,time,storm,breachAge,poolLevel);
  if(actor>=70&&actor<=79)shopsPose(actor,p,n,time,storm,breachAge);
  if(actor==81)outletPose(p,n,breachAge);
  if(actor==82){
    // The pinned paper hangs straight on calm visits. Air pulled along
    // the balcony by the first discharge lifts it towards the outlets.
    float reach=smoothstep(.0,.4,6.02-p.y);
    float gust=smoothstep(.42,1.3,breachAge)*(.24+.76*storm);
    float a=reach*gust*(1.12+.19*sin(time*6.4-7.*reach)+.09*sin(time*11.3));
    mat2 pull=mat2(cos(a),sin(a),-sin(a),cos(a));
    vec2 hook=vec2(10.6685,6.02);
    p.xy=hook+pull*(p.xy-hook);
    n.xy=pull*n.xy;
  }
  if(actor>=90&&actor<=94)deckPose(actor,p,n,time,storm,breach,poolLevel);
  if(actor==95)arcadePose(p,n);
  if(actor==96)p.xy+=vec2(-.026,.021)*returnSlide;
  if(actor>=100)grocerPose(actor,p,n,time);
  if(mat.x==12.)p.xz+=uv.y*uv.y*(mat.w==160.?.15:.045)*(.12+.88*storm)*
    vec2(.6+sin(time*3.+p.x+p.z),cos(time*4.+p.y+p.z));
  localHead=poolLevel;
  if(p.y>-.15&&p.y<.32){
    if(p.z>19.49||p.z< -46.||p.x>16.5||p.x< -24.5||
      (p.z>15.&& (p.x< -10.45||p.x> -5.76)))localHead=-.26;
    else if(poolLevel>-.06)localHead+=textureLod(waveMap,(p.xz+vec2(24.5,46.))/vec2(41.,66.),0.).x;
  }
  point=p;axis=n;contact=normal.w;
  caseLight=1.;
  if(normal.w<0.){
    // Decode the two visibility terms here. Filtering an encoded byte
    // across the face of a box would put bands across its printed label.
    int visibilityCode=int(round(-normal.w*127.));
    contact=float(visibilityCode%16)/15.;
    caseLight=float(visibilityCode/16)/7.;
  }
  tint=vec4(pow(dye.rgb,vec3(2.2)),dye.a);
  st=uv;
  gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
}
`,rc=`precision highp float;
precision highp int;
precision highp sampler2DShadow;
precision highp sampler3D;
in vec3 point,axis;
in vec4 tint;
in vec2 st;
in float contact,localHead,caseLight;
flat in vec4 mat;
// Arcade batches bind game art in storePrint. In bakery batches marketPrint
// holds the bakery's linear data page. Neither uses an extra sampler.
uniform sampler2D surfaces,relief,noiseMap,storePrint,deckPrint,marketPrint,fluxMap;
uniform bool bakeryBatch;
uniform vec4 visitorSource;
uniform vec2 resolution;
uniform sampler2DShadow shadowMap;
uniform mat4 sunMatrix,mirrorVP;
#ifndef RETURN
uniform sampler2D mirrorMap,landingMap,galleryFlow;
uniform mat4 landingVP;
#endif
uniform bool mirrorClip;
uniform float clipSurface;
uniform float time,storm,breachAge,breach,flash,poolLevel,below;
uniform vec3 cameraPosition,sun,sunPower,aim;
uniform float beam;
uniform vec4 lamps[LAMP_COUNT];
#include <lamp-grid>
uniform vec4 lineA,lineB,fault;
uniform vec3 passageLight;
uniform vec4 relaySurface,relayLight;
out vec4 result;
#include <gi>
#include <promenade>
float luminance(vec3 c){return dot(c,vec3(.2126,.7152,.0722));}
#define MARKET_RELAY
uniform float sequenceTime,tracking;
#include <television>
#include <ressac>
float sat(float x){return clamp(x,0.,1.);}
#include <visitor>
float square(float x){return x*x;}
vec3 schlick(vec3 f,float c){return f+(1.-f)*pow(1.-sat(c),5.);}
vec3 N,V,base,f0,albedo;
float rough,nv;

float visibility(vec3 p,vec3 n){
  vec3 m=(sunMatrix*vec4(p+.011*n,1.)).xyz;
  m.z-=.000075;
  if(min(min(m.x,m.y),min(1.-m.x,1.-m.y))<0.)return 0.;
  vec2 r=1.25/vec2(textureSize(shadowMap,0));
  float visible=textureLod(shadowMap,m,0.);
  if(!mirrorClip&&nv>0.&&storm<1.){
    for(int i=0;i<6;i++){
      float a=float(i)*2.4;
      visible+=textureLod(shadowMap,m+vec3(vec2(cos(a),sin(a))*sqrt(float(i)+1.)*r,0.),0.);
    }
    visible/=7.;
  }
  return visible;
}

vec3 brdf(vec3 l,float radius){
  float nl=sat(dot(N,l));
  vec3 h=normalize(l+V);
  float nh=sat(dot(N,h));
  float a=min(1.,square(rough*rough)+radius);
  float d=1.-(1.-a)*nh*nh;
  float smith=nl*sqrt(nv*nv*(1.-a)+a)+nv*sqrt(nl*nl*(1.-a)+a);
  return albedo*nl+min(vec3(36.),schlick(f0,dot(V,h))*(.5*nl*a/max(1.e-7,smith*d*d)));
}

vec3 bulb(vec3 origin,vec3 energy,float area){
  vec3 v=origin-point;
  float d2=max(.0001,dot(v,v));
  return energy*brdf(v*inversesqrt(d2),area/d2)/(d2+area);
}

// The circuit changes at the expansion joints. Evaluate both the housing
// and its BRDF at the same socket, even with two adjacent shops in view.
float branchPower(vec3 p){
  vec4 circuits=p.y<4.67?lineA:lineB;
  vec2 feed=p.x< -4.?circuits.xy:circuits.zw;
  return mix(feed.x,feed.y,smoothstep(-18.,-13.,p.z));
}
// The arcade bake ends at the doorway. Use the mean +Z lobe just inside
// La Traverse's last bay and the visible area between the sliding leaves.
// The token booth and the two banks of lockers bound this short return.
vec3 passageReturn(){
  vec3 q=vec3(passageLight.x,1.08,passageLight.y)-point;
  if(q.z<=.0||abs(q.x)>=1.81)return vec3(.0);
  // Integrate the four oriented edges on the unit sphere. A centre
  // sample overestimates a thin slit and misses the floor by the sill.
  float w=passageLight.z;
  vec4 edge=vec4(q.x-w,q.x+w,q.y-1.08,q.y+1.08);
  vec4 d2=edge*edge+q.z*q.z;
  vec4 d=sqrt(d2);
  vec4 span=vec4(2.16,2.16,2.*w,2.*w);
  vec4 along=vec4(vec2(edge.z*edge.w),vec2(edge.x*edge.y));
  vec4 angle=atan(span*d,d2+along)/d;
  vec3 integral=vec3(q.z*(angle.x-angle.y),q.z*(angle.z-angle.w),
    dot(edge*angle,vec4(-1.,1.,-1.,1.)));
  float reach=(1.-smoothstep(1.46,1.81,abs(q.x)))*(1.-smoothstep(3.21,4.49,q.z));
  return vec3(.03980,.03248,.02522)*(reach*max(.0,dot(N,integral))*.15915494);
}

// Cosines at both ends of a finite patch. Its back is opaque. Roll off
// before the next bay and never subtract more than half of a baked lobe
// when an isolated socket trips during a flash.
vec3 relayReturn(vec3 baked){
  vec3 q=relaySurface.xyz-point;
  float d2=dot(q,q);
  if(d2>=12.25||(point.y<4.67)!=(fault.y<4.67))return vec3(0.);
  vec3 axis=(fault.xyz-relaySurface.xyz)*relaySurface.w;
  float projection=max(.0,dot(N,q))*max(.0,-dot(axis,q));
  float spread=relayLight.w/square(d2+relayLight.w);
  vec3 change=relayLight.rgb*(projection*spread*(1.-smoothstep(6.25,12.25,d2)));
  return max(-.5*baked,change);
}

// The south shop interiors also extend past z=15. Keep the independent
// arcade circuit inside its own two stepped returns.
bool arcadeInterior(){
  if(point.z<=15.||point.y>3.78)return false;
  // Include the render face of the plaster return, not just the added
  // 16 mm of tiling in front. Interpolated coordinates straddle the join.
  if(point.z>=19.595)return true;
  return point.z<15.6?abs(point.x+8.)<1.801:point.x> -10.45&&point.x< -5.76;
}

// Match the unequal bays in shops.run() in each wall's local system.
// Each triple is store index, centre along wall, lease width in metres.
vec3 displayBay(vec3 wall,float u,bool upper){
  if(upper){
    bool longWall=wall.x!=0.;
    float span=longWall?12.096:40.4/3.;
    float origin=longWall?-15.5*wall.x:4.*wall.z;
    float halfRow=longWall?2.:1.;
    float index=clamp(round((u-origin)/span),-halfRow,halfRow);
    float first=longWall?(wall.x>0.?16.:24.):(wall.z>0.?21.:29.);
    return vec3(first+index+halfRow,origin+span*index,span);
  }
  if(wall.x>0.){
    if(u< -38.1)return vec3(33.,-42.05,7.9);
    if(u< -29.5)return vec3(12.,-33.8,8.6);
    if(u< -22.5)return vec3(5.,-26.,7.);
    if(u< -14.2)return vec3(2.,-18.35,8.3);
    if(u< -7.5)return vec3(8.,-10.85,6.7);
    if(u< -.5)return vec3(1.,-4.,7.);
    if(u<6.8)return vec3(4.,3.15,7.3);
    return vec3(14.,10.9,8.2);
  }
  if(wall.x<0.){
    if(u< -6.3)return vec3(7.,-10.65,8.7);
    if(u<3.1)return vec3(37.,-1.6,9.4);
    if(u<9.4)return vec3(-1.,6.25,6.3);
    if(u<18.)return vec3(9.,13.7,8.6);
    if(u<26.6)return vec3(35.,22.3,8.6);
    if(u<35.4)return vec3(3.,31.,8.8);
    return vec3(36.,40.7,10.6);
  }
  if(wall.z<0.){
    if(u< -15.43)return vec3(11.,-19.73,8.6);
    if(u< -6.73)return vec3(15.,-11.08,8.7);
    if(u<3.13)return vec3(25.,-1.8,9.86);
    if(u<12.03)return vec3(0.,7.58,8.9);
    return vec3(10.,14.03,4.);
  }
  if(u< -7.07)return vec3(13.,-11.55,8.96);
  if(u< -.25)return vec3(34.,-3.66,6.82);
  if(u<6.2)return vec3(38.,2.975,6.45);
  if(u<9.8)return vec3(-2.,8.,3.6);
  if(u<15.07)return vec3(-1.,12.435,5.27);
  return vec3(24.,19.55,8.96);
}

// Integrate the diffuse cosine against a line of emitters. The two
// endpoints are measured from the shading point's foot on the line.
// Only the specular representative point should move with the viewer.
vec3 displayTube(vec3 centre,vec3 along,float span,vec3 energy){
  vec3 d=centre-point;
  float pos=dot(-d,along);
  vec3 radial=d+pos*along;
  float rr=dot(radial,radial)+.042;
  vec2 ends=vec2(-span,span)-pos;
  vec2 inv=inversesqrt(rr+ends*ends);
  vec3 integral=radial*((ends.y*inv.y-ends.x*inv.x)/rr)+along*(inv.x-inv.y);
  float incoming=max(.0,dot(integral,N))*(.5/span);
  float direction=clamp(dot(reflect(-V,N),along),-.986,.986);
  float t=pos+direction*sqrt(rr/(1.-direction*direction));
  vec3 v=d+along*clamp(t,-span,span);
  float distance2=max(.00001,dot(v,v));
  vec3 l=v*inversesqrt(distance2);
  vec3 gloss=brdf(l,.068/distance2)-albedo*sat(dot(N,l));
  // The two live planar returns also see the original luminous strips.
  bool planar=N.y>.91&&(abs(point.y)<.027||abs(point.y-5.)<.026);
  return energy*(albedo*incoming+gloss*((planar?.21:.77)/(distance2+.083)));
}

bool upperWindow(int id,float side){
  return side>0.?(id==16||id==18||id==20||id==23||id==24||id==27||id==29||id==31):
    (id==17||id==18||id==21||id==22||id==25||id==26||id==30);
}

vec3 displaySpill(vec2 margin,float feed,out float corner){
  // Wall normal faces the shop. Gap is positive in the concourse.
  float gap=min(margin.x,margin.y);
  vec3 wall=margin.x<margin.y?vec3(sign(point.x+4.),0.,0.):vec3(0.,0.,sign(point.z+15.5));
  vec3 along=vec3(-wall.z,0.,wall.x);
  float u=dot(along,point);
  bool upper=point.y>4.67;
  float h=point.y-(upper?5.:0.);
  vec3 bay=displayBay(wall,u,upper);
  int id=int(bay.x);
  float x=u-bay.y,w=bay.z-(upper?.43:.427);
  float door=upper?0.:id==0?1.38:id%3==1?-.71:id%3==2?.78:0.;
  float jamb=upper?1.27:.987;
  float s=x<door?-1.:1.;
  float width=.5*w-s*door-jamb;
  float dx=x-door-s*(jamb+.5*width);
  bool shown=upper?upperWindow(id,s):
    id>=0&&id!=1&&id!=8&&id!=10&&id!=34&&id!=38;
  bool shelf=upper&&id!=16&&id!=17&&id!=22&&id!=23&&id!=30;
  bool tv=upper&&(id==21||(id==18&&s>0.));
  float edge=.5*w-abs(x);
  float pool=1.-smoothstep(.3,2.9,gap);
  float under=smoothstep(-.08,.12,h)*(1.-smoothstep(2.69,3.08,h));
  float around=smoothstep(-.25,.47,edge);
  float glass=shown?smoothstep(-.25,.35,.5*width-abs(dx)):0.;
  // Contact against the floor, window ledge, cupboard divisions and
  // shelf undersides. The upper and lower shelves sit at different heights.
  float lip=upper?.43:.405;
  float front=1.-smoothstep(.41,.66,abs(gap+.26));
  float ledge=min(abs(h-lip),shelf?abs(h-1.208):1.);
  float joint=min(abs(h-.04),mix(1.,ledge,front*glass));
  float count=max(1.,round(w/1.93));
  float shelfWidth=(w-.18)/count;
  float column=(x+.5*w-.09)/shelfWidth;
  float post=(fract(column)-.5)*shelfWidth;
  float back=smoothstep(1.89,2.45,-gap);
  corner=1.-pool*(.34*(1.-abs(N.y))*exp(-32.*joint)+.29*under*exp(-10.*abs(edge)));
  corner*=1.-back*.38*exp(-19.*abs(.5*shelfWidth-abs(post)));
  if(back>.0&&id!=12&&id!=5&&id!=14&&id!=15&&(upper||id!=24)&&id!=37){
    // Use the actual shelf pitch. The recessed poster, surfboard and
    // clothing bays stay clear of horizontal shadows through the stock.
    int k=int(floor(column));
    bool picture=upper?(k%3==1||id==30||id==29||id==16):
      (id!=9&&id!=25&&k==(id+1)%int(count))||(id==33&&k==0)||(id==36&&k==1);
    if(!picture&&h>.445&&h<2.49){
      float rows=upper?(id==18||id==21?5.:4.):id==35?3.:id==2||id==9||id==25||k%2==0?5.:4.;
      float pitch=2.01/rows;
      float distance=fract((h-(upper?.474:.486))/pitch)*pitch;
      float occlusion=.51*exp(-25.*(pitch-distance))+.33*exp(-48.*distance);
      corner*=1.-back*occlusion;
    }
  }
  vec3 anchor=point+wall*gap-vec3(0.,h,0.);
  vec3 light=vec3(0.),fascia=vec3(0.);
  vec3 warm=vec3(1.,.703,.422);
  if(!upper){
    if(id==0)warm=vec3(.53,.96,.895);
    if(id==3||id==14||id==33)warm=vec3(.79,.895,1.);
    if(id==11)warm=vec3(1.,.668,.345);
  }
  // The old video counter and three of the last open stores have
  // independent battery ballasts in the upper window header (fx 120).
  bool reserve=upper&&(id==18||id==21||id==29||id==30);
  if(upper&&(id==18||id==21||id==26))warm=vec3(.69,.895,1.);
  if(h>2.86){
    // Fascia lamps are offset towards both ends of the nameplate.
    bool lit=upper?id%3==0:id==0||id==1||id==6||id==11||id==33||id==38;
    float end=upper?jamb+.5*width:.5*w-.248;
    vec3 spot=anchor+along*(s*end-x)+vec3(0.,upper?3.96:4.,0.)-wall*(upper?.41:.685);
    if(upper||(!lit&&id>=0)){
      float angle=dot(normalize(spot-point+.001),-.69*wall+vec3(0.,.72,0.));
      fascia+=bulb(spot,vec3(1.,.78,.47)*.41,.057)*smoothstep(.17,.93,angle)*branchPower(spot);
    }
    if(lit)fascia+=albedo*warm*.24*exp(-3.*abs(h-3.47))*feed;
    fascia*=smoothstep(2.86,3.08,h);
  }
  if(h<3.08){
    if(shown&&glass>.001){
      vec3 rail=anchor-along*dx+vec3(0.,upper?2.651:2.771,0.)+wall*(upper?.337:.178);
      float down=smoothstep(-.02,.52,rail.y-point.y);
      float throwLight=glass*(.045+.955*down)*(1.-.86*back);
      if(upper){
        // Both lamps are visible through the same shutter. The valance
        // clips their throw outside the shop and the plinth masks its foot.
        float shutter=2.1+.19*float(id%4);
        float onGlass=mix(h,2.651,max(.0,gap+.03)/max(.31,gap+.337));
        float beamMask=smoothstep(.34,.49,onGlass)*(1.-smoothstep(shutter-.11,shutter+.05,onGlass));
        float outside=smoothstep(-.07,.02,gap);
        float throwMask=throwLight*mix(1.,beamMask,outside);
        vec3 delta=along*(.24*width);
        // Sample each ballast at the socket instead of the receiving
        // surface. A failing bank must not bisect a light pool.
        float left=mix(branchPower(rail-delta),1.,reserve?.25:.0);
        float right=mix(branchPower(rail+delta),1.,reserve?.25:.0);
        vec3 tubes=displayTube(rail+delta,along,.411,warm*(.78*right))
                  +displayTube(rail-delta,along,.411,warm*(.78*left));
        // The brass shelf occludes the top light over the lower stock.
        if(shelf)throwMask*=1.-.73*(1.-outside)*(1.-smoothstep(1.11,1.24,h))*front;
        light+=throwMask*tubes;
        if(reserve)light+=.01625*(1.-feed)*warm*albedo*glass*under;
        if(h<1.2&&shelf){
          float section=clamp(round(dx*3./width),-1.,1.);
          vec3 low=anchor+along*(section*width/3.-dx)+wall*.171+vec3(0.,1.141,0.);
          float fill=smoothstep(.0,.14,1.141-h)*throwLight*front;
          light+=displayTube(low,along,.377,vec3(.279,.204,.134))*fill*branchPower(low);
        }
        // The two active sets face outwards. Their only throw in a
        // blackout is a narrow blue return on the shelf and VCR keys.
        if(tv&&h<2.33&&h>.92&&abs(dx)<.95){
          vec3 screen=anchor-along*(dx+.034)+wall*.215+vec3(0.,1.578,0.);
          float fade=smoothstep(-.265,-.133,gap)*(1.-smoothstep(.0,.49,gap));
          fade*=1.-smoothstep(.35,.615,abs(h-1.578));
          fade*=1.-smoothstep(.31,.89,abs(dx));
          float signal=.29+.71*branchPower(screen)+.13*flash;
          light+=displayTube(screen,along,.242,vec3(.009,.05,.078))*fade*signal;
        }
        if(id==30){
          vec3 strip=anchor+along*((dx<0.?-1.395:1.395)-dx)+wall*.572+vec3(0.,1.874,0.);
          float frame=smoothstep(.0,.22,1.874-h)*smoothstep(.33,.76,abs(dx));
          light+=displayTube(strip,along,.558,vec3(.208,.292,.32))*frame*front*glass;
        }
        if(id==16&&front>0.){
          // Lighting showroom. Pool the brass pendants over their
          // matching lamps. The shade catches light from within.
          float j=clamp(round(dx/.78),-2.,2.);
          vec3 stand=anchor+along*(.78*j-dx)+wall*.443+vec3(0.,1.135+.098*j,0.);
          float live=abs(j)==1.?.048:1.;
          float glow=1.-smoothstep(.26,.39,abs(dx-.78*j));
          vec3 amber=vec3(1.,.547,.213)*front*live*glow*branchPower(stand);
          light+=(bulb(stand,vec3(.046),.027)+albedo*.67*exp(-8.*abs(point.y-stand.y)))*amber;
          vec3 pendant=anchor+along*(.824*j-dx)+wall*.532+vec3(0.,1.849+.212*cos(j*2.26),0.);
          light+=bulb(pendant,amber*.218,.043)*smoothstep(.0,.31,pendant.y-point.y);
        }
      }else if(id==2||id==4||id==5){
        // Keep the fluorescent at a low level behind the three real
        // spots. At Mélodie the neon takes over the right-hand window.
        float bank=id==2&&s>0.?.39:1.;
        light+=displayTube(rail,along,width*.34,warm*.116)*throwLight*branchPower(rail);
        for(int i=-1;i<=1;i++){
          float q=float(i);
          vec3 key=rail+along*(q*width*.264)-wall*.187-vec3(0.,.073,0.);
          vec3 projected=point-key;
          float arc=dot(normalize(projected+.001),normalize(-.28*q*along+.18*wall-vec3(0.,1.,0.)));
          float outputPower=i==0?.47:q*s>0.?1.48:.61;
          light+=bulb(key,vec3(1.,.71,.34)*outputPower*bank,.034)*throwLight*smoothstep(.84,.988,arc)*branchPower(key);
        }
        // The red safelight at Photos is on the emergency circuit (fx 1).
        // Keep its wash on the toe trim with the strip during a blackout.
        vec3 toe=id==4?vec3(.69,.052,.015):vec3(.68,.24,.034)*feed;
        light+=albedo*toe*exp(-15.*abs(h-.349)-5.*abs(gap-.21));
      }else{
        // A louvred header leaves the outer end of the tube exposed.
        // The hot part of the beam clears the valance before spreading
        // across the stock. Several shops keep one case on low power.
        float bank=(id==37||id==9||id==15||id==35)&&s<0.?.18:1.;
        float watts=id==11?3.65:id%4==0?3.1:2.31;
        vec3 key=rail+along*(s*.29*width);
        vec3 aimDown=normalize(-.54*s*along+.08*wall-vec3(0.,1.,0.));
        float cone=smoothstep(.765,.977,dot(normalize(point-key+.001),aimDown));
        float baffle=smoothstep(.22,1.37,rail.y-point.y);
        vec3 flux=warm*branchPower(key)*throwLight*bank;
        light+=displayTube(key,along,width*.05,flux*(.112+watts*cone*baffle));
      }
    }
    if(back>.0){
      vec3 rear=anchor-along*post+wall*2.377+vec3(0.,2.508,0.);
      float stock=upper?.235:id==11?.092:.147;
      light+=displayTube(rear,along,shelfWidth*.424,warm*stock)*back*smoothstep(.0,.49,2.508-h)*branchPower(rear);
    }
    // The two pelmet downlights sit forward of the recessed ground
    // floor doors. Each casts a separate pool onto the metal threshold.
    if(!upper&&shown&&abs(x-door)<1.38){
      float end=1.-smoothstep(.91,1.38,abs(x-door));
      for(int i=0;i<2;i++){
        vec3 key=anchor+along*(door+(i==0?-.561:.561)-x)-wall*.189+vec3(0.,2.771,0.);
        float cone=smoothstep(.65,.96,normalize(key-point+vec3(.0,.001,.0)).y);
        light+=bulb(key,vec3(.475,.301,.163),.045)*cone*end*branchPower(key);
      }
    }
    if(id==-1){
      vec3 escape=anchor-along*x+vec3(0.,2.627,0.)-wall*.354;
      light+=bulb(escape,vec3(.004,.092,.053),.093);
    }
    // The shelf probes already include the bounce from the tubes.
    if(!delugeBaked)light+=albedo*warm*mix(.031,.067,glass)*(.58+.42*under)*feed;
    light*=1.-smoothstep(2.86,3.08,h);
  }
  light=(light+fascia)*pool*around;
  // The bright lane and opposite gallery throw a low band of reflected
  // daylight under the overhang. Project this and the cold return from
  // an electrical discharge through the actual aperture. Widen the
  // penumbra as it recedes from the window toward the back shelving.
  if(flash>.001||(storm<1.&&h<3.28&&gap<.39)){
    float side=dot(sun,along);
    float depth=max(.0,(upper?-.03:.212)-gap);
    float burst=smoothstep(.001,.13,flash);
    float slope=mix(-.17,.11+.24*sun.y,burst);
    float across=x+side*.79*depth;
    float projected=h+depth*slope;
    float penumbra=.023+.069*depth;
    float frame=min(w*.5-abs(across),abs(abs(across-door)-jamb)-.037);
    bool leaf=abs(across-door)<jamb;
    float head=upper?(leaf?2.221:2.1+.19*float(id%4)):leaf?2.42:2.585;
    float lintel=min(head-projected,projected-(leaf?.067:lip));
    if(upper&&!leaf){
      float bar=abs(across-door)-jamb-.5*width;
      float spacing=tv?.408:id==30?.752:id==22?.994:shelf?width*.175:.464;
      float mullion=abs(abs(bar)-spacing)-.02;
      if(tv)mullion=min(mullion,abs(abs(bar)-1.224)-.02);
      if(shelf)mullion=min(mullion,abs(projected-1.178)-.032);
      frame=min(frame,mullion);
    }else if(leaf)frame=min(frame,abs(across-door)-.047);
    float aperture=smoothstep(-penumbra,penumbra,min(frame,lintel));
    if(upper){
      bool doorOpen=id==16||id==18||id==21||id==24||id==29||id==30;
      if(!(leaf?doorOpen:upperWindow(id,across)))aperture*=.06;
    }else if(!shown)aperture*=.08;
    float open=mix(1.,aperture,smoothstep(.0,.18,depth));
    vec3 ray=normalize(-wall+along*(.79*side)+vec3(0.,slope,0.));
    float source=.55+.49*sat(dot(-wall,sun));
    float spread=source*(1.-smoothstep(.64,2.91,gap))*exp(-.28*depth);
    vec3 reflected=brdf(ray,mix(.045,.018,burst))*open;
    vec3 lit=.89*reflected+albedo*(.105+.17*under);
    light+=vec3(.81,1.31,2.43)*lit*flash*spread;
    float solar=square(1.-storm)*spread*under*around*(1.-smoothstep(.015,.39,gap));
    light+=vec3(.276,.222,.159)*reflected*solar;
  }
  return light;
}

// Keep close-up finishes on the display pieces. Use physical scales
// for wipe marks and the relief UVs for grain along the milled sections.
void displayMaterial(int id,int fx,float gap,vec3 swatch,inout vec2 slope,inout float power){
  vec2 plane=abs(N.y)>.65?point.xz:abs(N.x)>.65?point.zy:point.xy;
  float h=point.y-(point.y>4.67?5.:0.);
  vec4 pattern=texture(noiseMap,plane*.91+point.y*.12);
  float outside=smoothstep(-.32,.12,gap);
  float kick=outside*(1.-smoothstep(.044,.32,h+.082*(pattern.g-.5)))*(1.-abs(N.y));
  float hand=outside*(1.-smoothstep(.09,.33,abs(h-1.045)));
  float dust=smoothstep(.6,.94,N.y)*smoothstep(.43,.75,pattern.r);
  if(id==16&&fx==111){
    // Fascia, magazine and packet islands occupy different atlas rows.
    // Distinguish printed pigment from opal glass over a live ballast.
    vec2 px=vec2(st.x,1.-st.y)*2048.;
    bool fascia=px.y<1456.;
    bool label=px.y>=2048.;
    vec2 sheet=fascia?px/vec2(680.,112.):label?px/256.:(px-vec2(0.,1456.))/vec2(204.,296.);
    vec2 border=.5-abs(fract(sheet)-.5);
    float rim=min(border.x,border.y);
    float ink=1.-dot(base,vec3(.21,.72,.07));
    float pores=texture(noiseMap,plane*4.2).a-.5;
    if(fascia){
      rough=min(rough,.285+.056*ink)+.06*(pattern.g-.5);
      float baffle=.72+.28*smoothstep(.018,.122,rim);
      power*=baffle*(.945+.066*pattern.b+.032*cos(sheet.y*12.566));
    }else{
      rough=(label?.49:.41)+.13*pores-.074*ink;
      base*=vec3(1.,.984,.95)*(.998+.094*pores);
      // The tiny printed jackets carry an ink value in the same field
      // as the illuminated poster boxes. Only the latter glow brightly.
      if(power>0.&&tint.a<.0105)power*=.13;
      power*=.74+.26*smoothstep(.015,.127,rim);
    }
    base*=.81+.19*smoothstep(.01,.047,rim);
    slope+=.018*(pattern.ga-.5)+vec2(.006,-.009)*pores;
  }else if(id==8||id==10){
    float brass=smoothstep(.034,.25,tint.r-tint.b);
    float polish=smoothstep(.38,.77,pattern.r)*hand;
    vec4 brush=texture(noiseMap,st*vec2(.22,4.76)+.021*pattern.gg);
    float swipe=brush.a-.5;
    float oxide=smoothstep(.58,.86,.64*pattern.g+.36*brush.g);
    float stain=oxide*(.17+.39*kick+.27*dust)*(1.-polish);
    base*=vec3(1.)-mix(vec3(.46,.45,.4),vec3(.74,.36,.26),brass)*stain;
    base*=1.+.13*swipe+.13*polish;
    rough+=.094*swipe+.25*stain-.078*polish+.12*kick;
    slope+=vec2(.012*(brush.g-.5),.063*swipe);
  }else if(id==1||id==41){
    // Clear varnish across the growth lines, rubbed satin at hand height.
    vec4 fibre=texture(noiseMap,st*vec2(.17,3.71)+.021*swatch.gg);
    float pore=smoothstep(.48,.82,.64*fibre.a+.36*(1.-swatch.g));
    base*=clamp(.59+.72*swatch,vec3(.62),vec3(1.24))*(1.-.15*pore);
    slope=1.75*slope+vec2(.007,.033)*(fibre.ga-.5);
    rough+=.106*pore+.086*kick-.039*hand;
  }else if(id==4||id==6||id==15||id==23||id==29){
    vec2 weave=st*(id==23?123.:211.);
    vec2 resolve=1.-smoothstep(vec2(.13),vec2(.54),fwidth(weave));
    vec2 yarn=sin(weave*6.283185)*resolve;
    if(id==4||id==15)base*=.29+swatch*swatch*1.06;
    slope+=.061*yarn+.028*(pattern.ga-.5);
    base*=1.+.039*(yarn.x+yarn.y)+.094*(pattern.a-.5);
    rough+=.069*(pattern.g-.5);
  }else if(id==24||id==26||id==28||id==27){
    // Moulded laminate and lacquer retain fine orange peel. Older
    // skirting has a few short horizontal shoe marks near the floor.
    float scuff=kick*smoothstep(.61,.85,texture(noiseMap,plane*vec2(.83,4.3)).a);
    base*=1.+.051*(pattern.g-.5)-.31*scuff;
    slope+=.027*(pattern.ga-.5);
    rough+=.055*(pattern.a-.5)+.19*scuff+.043*hand;
  }
  rough+=.085*dust;
}

// Reuse the BRDF evaluated for each real fixture, including its baffle,
// branch and local occlusion. When the caster crosses a bay the two
// separated fittings can only be partly covered by one silhouette.
bool receiveLamp;
vec3 lampFlux;
vec3 fixture(vec3 centre,vec3 energy){
  if(receiveLamp){
    vec3 offset=centre-visitorSource.xyz;
    lampFlux+=energy/(1.+.32*dot(offset,offset));
  }
  return energy;
}
vec3 lampBulb(vec3 centre,vec3 energy,float area){
  return fixture(centre,bulb(centre,energy,area));
}
vec3 lampTube(vec3 centre,vec3 along,float span,vec3 energy){
  return fixture(centre,displayTube(centre,along,span,energy));
}

// The linear runs use two prismatic diffusers per cassette, with an
// air return instead of every third fitting. Sample only the two real
// fittings that enclose this point. The envelope reaches zero at the
// next luminaire, including over the longer gaps across an air return.
vec3 gallerySpill(){
  vec2 at=point.xz+vec2(4.,15.5);
  vec2 ends=abs(at)-vec2(11.3,21.3);
  float level=point.y>4.67?5.:0.;
  float h=point.y-level;
  float radius=length(max(ends,vec2(0.)));
  if(h<-.06||h>4.374||radius<1.7||radius>9.94)return vec3(0.);
  bool side=ends.x>ends.y;
  vec3 wall=side?vec3(sign(at.x),0.,0.):vec3(0.,0.,sign(at.y));
  vec3 along=vec3(-wall.z,0.,wall.x);
  vec3 origin=vec3(-4.,level+4.374,-15.5)+wall*(side?17.54:27.54);
  float pitch=side?3.55:22.6/6.;
  int count=side?12:6;
  float mid=.5*float(count-1);
  float u=dot(point-origin,along)/pitch+mid;
  float end=min(ends.x,ends.y);
  vec3 light=vec3(0.);
  float deck=smoothstep(-.06,.0,h)*(1.-smoothstep(4.16,4.374,h));
  deck*=smoothstep(1.7,3.2,radius)*(1.-smoothstep(9.,9.94,radius));
  if(end<1.77){
    for(int n=0;n<2;n++){
      int j=int(floor(u))+n;
      if(j>=0&&j%3==1)j+=n==0?-1:1;
      if(j<0||j>=count)continue;
      float nearVent=(n==0?j%3==0:j%3==2)?.5:1.;
      float mask=1.-smoothstep(.32,1.,abs(float(j)-u)*nearVent);
      vec3 pos=origin+along*((float(j)-mid)*pitch);
      vec3 v=pos-point;
      // The narrow recessed baffles suppress grazing throws across the
      // plaster. Keep the blue-green tubes on the independent inverter.
      mask*=smoothstep(.15,.87,v.y*inversesqrt(dot(v,v)+.005));
      bool reserve=j%6==2;
      vec3 power=reserve?vec3(.75,1.09,1.04):vec3(.91,.66,.395)*branchPower(pos);
      light+=lampTube(pos,along,.503,power*(mask*deck));
    }
  }
  if(end>-.6){
    vec3 centre=vec3(-4.,level+4.34,-15.5);
    centre.xz+=sign(at)*vec2(11.3,21.3);
    float weight=smoothstep(-.6,1.41,end);
    for(int i=0;i<3;i++){
      vec2 aim2=i==0?vec2(.368125,.929776):i==1?vec2(.707107):vec2(.929776,.368125);
      vec3 pos=centre;
      pos.xz+=6.24*sign(at)*aim2;
      vec3 v=pos-point;
      float cone=smoothstep(.22,.87,v.y*inversesqrt(dot(v,v)+.012));
      light+=lampBulb(pos,vec3(.56,.39,.201)*branchPower(pos)*(cone*weight*deck),.086);
    }
  }
  // Wet deck and balustrade pick up the cold light from the nave.
  // Roll it off under the soffit, following the curve of the rail.
  if(level>0.&&storm>0.){
    vec2 towards=-sign(at)*max(ends,vec2(0.))/radius;
    vec3 incoming=vec3(towards.x,.41,towards.y)*.925;
    float open=1.-smoothstep(3.03,9.25,radius);
    light+=brdf(incoming,.17)*vec3(.042,.113,.209)*(storm*open*deck);
  }
  return light;
}

// The photo booth and the payphones in promenade.js have their own
// recessed fluorescents. Their enclosures clip the light at the sides.
vec3 cabinetSpill(){
  if(point.y<4.98||point.y>7.06)return vec3(0.);
  vec3 booth=vec3(11.343,5.,-32.061);
  vec3 q=point-booth;
  if(abs(q.z)<.84&&abs(q.x)<1.07){
    float door=smoothstep(-.49,-.42,q.x)*(1.-smoothstep(.47,1.07,q.x));
    door*=smoothstep(-.827,-.74,q.z)*(1.-smoothstep(.178,.22,q.z));
    vec3 diffuser=booth+vec3(-.076,1.986,-.271);
    vec3 opal=vec3(.276,.237,.187);
    vec3 lamp=displayTube(diffuser,vec3(0.,0.,1.),.291,opal)*smoothstep(0.,.21,1.986-q.y);
    for(int i=0;i<2;i++){
      vec3 pos=booth+vec3(-.021+(i==0?-.286:.286),1.299,.178);
      lamp+=displayTube(pos,vec3(0.,1.,0.),.30,opal*.43)*smoothstep(.0,.103,.178-q.z);
    }
    return lamp*branchPower(diffuser)*door*smoothstep(.0,.17,q.y)*(1.-smoothstep(1.96,2.04,q.y));
  }
  bool north=point.z< -40.59&&abs(point.x-3.568)<.9;
  bool west=point.x< -19.07&&abs(point.z+10.553)<.45;
  if(north||west){
    vec3 pos=north?vec3(point.x<3.568?3.127:4.009,6.875,-41.103):vec3(-19.58,6.875,-10.553);
    vec3 d=pos-point;
    float width=north?abs(d.x):abs(d.z);
    float forward=north?d.z:d.x;
    float hood=(1.-smoothstep(.326,.44,width))*smoothstep(-.546,-.402,forward);
    hood*=(1.-smoothstep(.29,1.22,forward))*smoothstep(-.03,.19,d.y)*(1.-smoothstep(.84,1.53,d.y));
    vec3 tube=north?vec3(1.,0.,0.):vec3(0.,0.,1.);
    return displayTube(pos,tube,.263,vec3(.179,.226,.27))*hood*branchPower(pos);
  }
  // The two drink machines face away from the pool. Only the front
  // opal panels are backlit. Keep the red off the rail behind them.
  bool east=point.x>0.;
  vec3 soda=east?vec3(11.813,6.463,-1.644):vec3(-19.813,6.463,-25.743);
  vec3 panel=point-soda;
  float d=dot(panel,panel);
  if(d<5.2){
    float face=smoothstep(-.024,.28,east?panel.x:-panel.x);
    face*=(1.-smoothstep(.94,5.2,d))*(1.-smoothstep(.23,.57,panel.y));
    return displayTube(soda,vec3(0.,1.,0.),.39,vec3(.103,.015,.008))*face*branchPower(soda);
  }
  return vec3(0.);
}

// Amber hooded skirt lights rake every fourth pan. The two opposing
// escalators have independent battery direction indicators at both ends.
vec3 escalatorSpill(){
  if(point.x< -1.53||point.x>11.12||abs(point.z+10.5)>2.46)return vec3(0.);
  vec3 light=vec3(0.);
  float track=point.z< -10.5?-11.4:-9.6;
  float z=point.z-track;
  float bed=(point.x-.5)*(5./9.2);
  float h=point.y-bed;
  if(abs(z)<.588&&abs(h)<.53&&point.x>.46&&point.x<9.31){
    float x=1.204+1.472*clamp(round((point.x-1.204)/1.472),0.,5.);
    float shade=(1.-smoothstep(.16,.736,abs(point.x-x)))*smoothstep(-.25,-.01,h)
                 *(1.-smoothstep(.097,.204,h));
    for(int i=0;i<2;i++){
      float s=i==0?-1.:1.;
      vec3 pos=vec3(x,(x-.5)*(5./9.2)+.184,track+.588*s);
      float side=.588-s*z;
      float inward=smoothstep(.0,.103,side)*(1.-smoothstep(.53,.91,side));
      light+=displayTube(pos,vec3(.878854,.477513,0.),.0705,vec3(.058,.029,.009))*shade*inward;
    }
  }else if(point.x<-.679||point.x>10.261){
    bool upper=point.x>10.;
    float x=upper?10.261:-.679;
    // The two inner lenses face the same landing, just 392 mm apart.
    // Add the two colours there instead of switching at the centreline.
    for(int i=0;i<4;i++){
      float lane=i<2?-11.4:-9.6;
      vec3 pos=vec3(x,upper?5.127:.127,lane+(i%2==0?-.704:.704));
      vec3 v=point-pos;
      float d=dot(v,v);
      if(d>.706)continue;
      float aperture=smoothstep(0.,.062,abs(v.x))*(1.-smoothstep(.054,.706,d));
      bool enter=upper==(i<2);
      light+=bulb(pos,enter?vec3(.005,.039,.016):vec3(.041,.004,.001),.012)*aperture;
    }
  }
  return light;
}

#include <tube-signs>
#include <market-light>
#include <market-aperture>
vec3 indoor(float mains){
  vec3 c=vec3(0.);
  // Resolve the closest fluorescent fixtures as finite tubes. The GI
  // volume carries the coloured return, which persists around corners.
  if(point.y<-.15){
    vec3 threshold=vec3(7.424,-.937,clamp(point.z,-12.18,-8.82));
    c+=fixture(threshold,marketThreshold());
    if(point.x>7.49){
      c+=marketSpill();
    }else{
      float x=point.x<0.?-1.:1.;
      vec2 station=portStations(point.z);
      vec3 glow=vec3(.077,.95,1.04);
      c+=lampBulb(vec3(x*7.42,-1.15,station.x),glow*portPower(x*7.42,station.x),.13);
      c+=bulb(vec3(x*2.5,-3.51,station.y),glow*(.75*portPower(x*2.5,station.y)),.11);
    }
  }else if(arcadeInterior()){
    // A finite tube, recessed in its channel. The red light dies at
    // the rail below the laundry, and at the end of the vinyl bench.
    float foot=smoothstep(.25,1.79,point.y);
    float baffle=1.-smoothstep(-6.05,-5.81,point.x);
    float shade=.34+.66*max(foot,baffle);
    c+=lampTube(vec3(-5.917,2.45,17.581),vec3(0.,0.,1.),1.84,vec3(1.12,.058,.108)*shade*(.91-.16*storm));
    if(point.z<20.08){
      // Amber cage lights cross the doorway. The difference between
      // the returns softens where the jambs mask their far side.
      float reveal=1.-smoothstep(18.43,20.08,point.z);
      vec3 amber=vec3(.203,.122,.048)*reveal;
      c+=lampBulb(vec3(-9.675,2.379,15.429),amber,.068);
      c+=lampBulb(vec3(-6.325,2.379,15.429),amber,.068);
      c+=lampTube(vec3(-8.055,3.536,17.23),vec3(0.,0.,1.),.66,
        vec3(.343,.505,.533)*reveal*(1.-smoothstep(3.38,3.535,point.y)));
    }
    c+=lampBulb(vec3(-10.32,2.34,17.17),vec3(.014,.82,1.03),.143);
    // The playfield is backlit. The baffle behind the backglass and
    // under the plywood box keeps its light off the wall and carpet.
    float field=smoothstep(.88,1.06,point.y)*(1.-smoothstep(1.76,2.17,point.y));
    c+=displayTube(vec3(-9.706,1.29,18.61),vec3(.086,0.,.9963),.319,
      vec3(.39,.16,.036))*field*smoothstep(-10.01,-9.69,point.x);
    if(point.x< -8.2&&abs(point.z-17.22)<1.){
      vec3 glow=mix(vec3(.059,.022,.064),vec3(.015,.084,.116),ressacSignal());
      c+=displayTube(vec3(-9.63,1.39,17.22),vec3(0.,0.,1.),.24,glow)*smoothstep(-9.67,-9.52,point.x);
    }
    c+=lampTube(vec3(-8.,3.535,21.15),vec3(1.,0.,0.),.66,vec3(.48,.64,.72)*(.96-.61*storm));
    // The booth hood cuts off the warm tube above the rolled shutter.
    // Metal at the change slot catches a separate, narrow reflection.
    if(point.z>21.35&&point.y<2.38){
      float hood=smoothstep(.0,.12,2.38-point.y)*(1.-smoothstep(1.37,1.84,abs(point.x+8.)));
      c+=lampTube(vec3(-8.,2.36,23.677),vec3(1.,0.,0.),1.333,vec3(.31,.194,.082)*hood);
    }
    // Spill on the return and blue lockers guides the visitor towards
    // the doors, including when the mall circuit has gone off.
    if(point.x>-6.88&&point.z>=19.595){
      c+=lampTube(vec3(-5.16,2.39,23.82),vec3(1.,0.,0.),.81,vec3(.20,.098,.077));
      if(point.z<22.43){
        c+=lampTube(vec3(-4.927,2.388,19.85),vec3(1.,0.,0.),.734,vec3(.033,.157,.183));
        c+=displayTube(vec3(-5.296,1.49,19.831),vec3(0.,1.,0.),.543,vec3(.087,.066,.033));
      }
    }
  }else{
    vec3 plus=vec3(9.25,3.,-40.54);
    c+=lampBulb(plus,vec3(.023,3.06,.81)*socket(plus,1.),.28);
    c+=bulb(vec3(15.8,2.65,-7.7),vec3(.56,.012,.006),.038);
    c+=gallerySpill()+cabinetSpill()+escalatorSpill();
    vec3 signCentre=point.y>4.67?vec3(16.638,7.269,-11.9485):vec3(16.391,2.333,-15.49825);
    c+=fixture(signCentre,neonSpill());
    // The gallery wall lights are on two circuits per storey. Reject
    // lights on the far side of a slab before evaluating the lobe.
    int floorIndex=point.y<4.67?0:FLOOR_COUNT;
    highp uint available=possibleLights(point.xz);
    // Take the lowest set bit each time to match the original sum order.
    for(int entry=0;entry<FLOOR_COUNT&&available!=0u;entry++){
      highp uint older=available;
      available&=available-1u;
      int i=int(floatBitsToUint(float(older^available))>>23u)-127;
      vec4 lamp=lamps[i+floorIndex];
      vec3 pos=lamp.xyz;
      vec3 v=pos-point;
      float d=dot(v,v);
      if(d>66.)continue;
      float e=lamp.w;
      // The opal centre is 65 cm out from a 42 cm pier. Project its
      // silhouette onto the back of the gallery. The 15 cm globe
      // softens the tangent where the shop comes back into view.
      vec2 at=pos.xz+vec2(4.,15.5);
      float behind=abs(at.x)>14.?-sign(at.x)*v.x:-sign(at.y)*v.z;
      if(behind>.22){
        float cosine=behind*inversesqrt(dot(v.xz,v.xz));
        e*=1.-smoothstep(.22,.62,behind)*smoothstep(.61,.89,cosine);
      }
      c+=lampBulb(pos,vec3(2.12,.912,.273)*e*(1.-smoothstep(30.,66.,d)),.038);
    }
    vec2 wet=abs(point.xz+vec2(0.,12.5));
    c+=albedo*vec3(.004,.064,.061)*exp(-.57*max(0.,max(wet.x-7.5,wet.y-12.5))-.34*point.y)
      *(.68+.32*texture(noiseMap,point.xz*.093+time*.04).r);
  }
  return c;
}

// Split-sum approximation to the integral of the GGX lobe against
// the reflected scene. The air/water boundary is shaded separately.
vec3 environmentWeight(){
  vec4 r=rough*vec4(-1.,-.0275,-.572,.022)+vec4(1.,.0425,1.04,-.04);
  float a=min(r.x*r.x,exp2(-9.28*nv))*r.x+r.y;
  vec2 terms=vec2(-1.04,1.04)*a+r.zw;
  return max(vec3(.0),f0*terms.x+terms.y*min(1.,50.*f0.g));
}

// Footprint of a rough return on the two floor planes. Filter in
// projected space so going from mobile to 4K doesn't polish the tiles.
vec3 floorReturn(vec3 ray,vec2 lens,vec3 probe,vec3 diffuse){
#ifndef RETURN
  bool upstairs=abs(point.y-5.)<.012&&cameraPosition.y>5.01;
  bool ground=point.y>-.05&&point.y<.025&&below<.5;
  if((upstairs||ground)&&N.y>.9){
    if(rough>=.716)return .58*diffuse;
    vec4 q=upstairs?landingVP*vec4(point,1.):
      mirrorVP*vec4(point+vec3(0.,2.*(poolLevel-point.y),0.),1.);
    vec2 uv=.5+.5*q.xy/max(q.w,.001)+lens*.008;
    vec2 edge=min(uv,1.-uv);
    float coverage=smoothstep(.0,.061,min(edge.x,edge.y));
    float cone=rough*rough*mix(.077,.057,nv);
    float height=float(upstairs?textureSize(landingMap,0).y:textureSize(mirrorMap,0).y);
    vec2 b=vec2(.063,.92)*cone;
    float lod=clamp(log2(1.+height*cone),.0,5.);
    vec3 image;
    if(upstairs){
      image=.46*textureLod(landingMap,uv,lod).rgb+
        .27*(textureLod(landingMap,uv+b,lod).rgb+textureLod(landingMap,uv-b,lod).rgb);
    }else{
      image=.46*textureLod(mirrorMap,uv,lod).rgb+
        .27*(textureLod(mirrorMap,uv+b,lod).rgb+textureLod(mirrorMap,uv-b,lod).rgb);
    }
    // The broad skirt of the lobe sees the rest of the room even
    // where the mirrored camera can still resolve a bright window.
    float resolved=1.-smoothstep(.236,.716,rough);
    return mix(.58*diffuse,image,coverage*resolved);
  }
#endif
  // The last filtered atlas level still carries the shape of the
  // skylight. Keep that broad return on satin and rubbed varnish.
  if(rough>=.71)return diffuse;
  vec3 spec=delugeReflection(probe,ray,rough,storm,flash);
  return mix(spec,diffuse,smoothstep(.37,.71,rough));
}

// Remove the blocked source in its own colour. A turquoise strip can
// disappear while the amber bounce, torch and reflected sky survive.
// Only the residual short-range shoe contact can darken those returns.
vec3 visitorReturn(vec3 light,vec3 direct,float dist){
  if(visitorKey.x<=0.||dist>13.)return light;
  direct=clamp(direct,vec3(0.),max(vec3(0.),light));
  float share=sat(luminance(direct)/max(.00001,luminance(light)));
  float visible=visitorVisibility(point,dist,1.+share,1./max(1.,resolution.y));
  float blocked=1.-visible;
  if(blocked<=share)return light-direct*(blocked/max(.00001,share));
  return (light-direct)*(visible/max(.00001,1.-share));
}

// Left and right in the top row are crust and crumb, then oak and
// paper. The matching lower planes hold tangent slopes and roughness.
// Use the original gradients across the periodic UV seam. At a distance
// fade out before the mip filter can cross the 1/16-tile gutters.
vec3 bakerySurface(vec2 cell,vec2 uv,out vec2 tilt,out float finish){
  vec2 gx=dFdx(uv),gy=dFdy(uv);
  vec2 scale=vec2(.5,.25);
  vec2 p=scale*(vec2(cell.x,3.-cell.y)+.0625+.875*fract(uv));
  float span=max(length(gx),length(gy));
  vec2 grad=scale*.875*min(1.,.049/max(.0001,span));
  vec3 c=textureGrad(marketPrint,p,gx*grad,gy*grad).rgb;
  vec3 r=textureGrad(marketPrint,p-vec2(0.,.5),gx*grad,gy*grad).rgb;
  float farField=smoothstep(.049,.15,span);
  vec3 average=cell.y==0.?mix(vec3(.48,.17,.047),vec3(.78,.537,.26),cell.x)
    :mix(vec3(.483,.263,.102),vec3(.508,.274,.13),cell.x);
  tilt=(r.xy-.5)*1.32*(1.-smoothstep(.013,.083,span));
  finish=mix(r.z,.55+.25*cell.x,farField);
  return mix(pow(c,vec3(2.2)),average,farField);
}

void main(){
#ifdef RETURN
  if(mirrorClip&&(below>.5?point.y>poolLevel+.012:point.y<max(.017,clipSurface-.012)))discard;
  if(tornBay(point,breachAge))discard;
#endif
  int id=int(mat.x),fx=int(mat.w);
  V=normalize(cameraPosition-point);
  N=normalize(axis);
  if(dot(V,N)<0.)N=-N;
  nv=max(.01,dot(N,V));
  bool arcade=arcadeInterior();
  float mains=arcade?1.:branchPower(point);
  if(id==18||id==17){
    float current=fx>=158&&fx<=163?marketVoltage(fx,point):
      fx==157?neonVoltage(point):socket(point,fx==1?1.:fx==120?.25+.75*mains:mix(mains,1.,.0004));
    if(point.y>7.&&abs(point.x-3.7)<1.5&&abs(point.z+10.5)<1.5)current*=.81-.48*storm;
    result=vec4(tint.rgb*(.013+40.*tint.a*current),1.);
    return;
  }
  rough=mat.y/255.;
  float metal=mat.z/255.;
  base=tint.rgb;
  vec2 margin=vec2(20.5,30.5)-abs(point.xz+vec2(4.,15.5));
  float gap=min(margin.x,margin.y);
  bool shop=gap<2.91&&gap> -3.24&&point.y>=-.015&&point.y<9.54&&!arcade;
  bool concourse=(id==40||fx==101)&&abs(point.y)<.0004&&N.y>.94&&!arcade;
  bool promenade=fx==101&&abs(point.y-5.)<.008&&N.y>.94;
  bool grocery=fx==166&&N.y>.94;
  vec2 uv=st;
  int layer=id<12?id:id==40?18:id==23?24:id==29?6:
    id==24||id==28?2:id==26||id==27?0:id==41?1:id==36||id==30?11:id==25?8:10;
  if(id==15)layer=15;
  if(shop){
    if(id==41)layer=17;
    if(id==45)layer=19;
  }
  if(id==2||id==40)uv=point.xz*.43+point.y*.215;
  float row=floor(float(layer)*.2);
  vec2 coord=(vec2(float(layer)-5.*row,4.-row)+.03125+.9375*fract(uv))*.2;
  vec2 dx=dFdx(uv),dy=dFdy(uv);
  // The three pavements sample their own tile charts. Peel, latex and
  // carton stock carry their own grain too. Skip the default colour and
  // relief pages for these, keeping the print masks in the shop windows.
  vec3 al=vec3(.72);
  vec2 slope=vec2(0.);
  bool customFinish=concourse||promenade||grocery||(fx>=235&&fx<=240);
  if(!customFinish&&id!=12&&(id!=16||shop)){
    al=textureGrad(surfaces,coord,.1875*dx,.1875*dy).rgb;
    if(id!=16)slope=2.*textureGrad(relief,coord,.1875*dx,.1875*dy).rg-1.;
  }
  float power=.0;
  if(id==16){
    if(fx==111){base*=texture(storePrint,vec2(st.x,1.-(1.-st.y)*(4./7.))).rgb;power=tint.a<.999?tint.a*40.*mains:0.;}
    if(fx==112)base*=texture(deckPrint,vec2(.5*st.x,(13.+10.*st.y)/23.)).rgb;
    if(fx==187){
      base*=texture(deckPrint,st).rgb;
      if(tint.a<.999)power=40.*tint.a*(.3+.7*mains);
    }
    if(fx==113||fx==167){
      base*=texture(marketPrint,st).rgb;
      if(point.y>5.&&tint.a<.999)power=tint.a*40.*mains;
      if(fx==167)power=tint.a*40.*(.75+.25*mains);
    }
    if(fx==114||fx==115)base*=texture(storePrint,st).rgb;
    if(fx==115){base=ressacGlass(st,base);power=tint.a*40.;}
    if(fx==116){
      // The same four cameras as the tape machines in Le Pavillon.
      // Club Vidéo's set stays tuned to the lane until a splice.
      float channelID=point.z<0.?90.:91.;
      vec3 picture=kinescope(st,point.x,channelID);
      float falloff=1.-.54*pow(1.-nv,3.);
      base=vec3(.006,.009,.011)+picture*falloff;
      power=2.15*(.29+.71*mains)+.24*flash;
      rough=.096;
    }
  }else if(id!=12&&!customFinish){
    base*=clamp(.62+.53*al,vec3(.52),vec3(1.25));
    slope*=id==23?.54:id==11?.29:.091;
    rough+=.08*(al.g-.6);
    if(id==23||id==6)base*=.6+.51*al.r;
  }
  if(shop&&id!=12&&gap<2.1)displayMaterial(id,fx,gap,al,slope,power);
  #include <phone>
  if(fx==217){
    // Each reed is eight fired pieces. The vertical joints are geometry,
    // the bed joints are recessed pressed mortar in each curved face.
    vec2 tile=st/vec2(.1,.52125);
    vec3 kiln=textureLod(noiseMap,(floor(tile)+vec2(34.5,77.5))/512.,0.).rgb;
    vec4 fleck=texture(noiseMap,st*vec2(2.9,1.45)+kiln.br);
    vec2 dist=(fract(tile+.5)-.5)*vec2(.1,.52125);
    vec2 aa=max(fwidth(st),vec2(.0001));
    float edge=smoothstep(.001,.008,abs(dist.x));
    float seam=(1.-smoothstep(.001-aa.y*.5,.002+aa.y*.5,abs(dist.y)))*
      (1.-smoothstep(.012,.062,aa.y));
    float lip=(1.-smoothstep(.001,.006+aa.y*.5,abs(dist.y)))*(1.-seam);
    float glaze=.53*al.r+.31*fleck.a+.16*fleck.g;
    base*=mix(vec3(.75,.694,.68),vec3(1.024,1.055,1.094),kiln.g)*
      (.78+.32*glaze)*(.72+.28*edge-.22*lip);
    base=mix(base,vec3(.074,.061,.052),seam*.86);
    slope+=vec2(sign(dist.x)*.066*(1.-edge),sign(dist.y)*.127*lip)+.029*(fleck.ra-.5);
    rough+=.076+.16*abs(.67-glaze)+.06*(kiln.r-.5)+.34*seam;
  }else if(!concourse&&(id==40||(!shop&&(id==24||id==10)))){
    vec2 p=abs(N.y)>.65?point.xz:abs(N.x)>.65?point.zy:point.xy;
    vec4 grain=texture(noiseMap,1.3*p);
    float patina=texture(noiseMap,vec2(.23,.061)*p+.025*grain.rr).g;
    float pits=smoothstep(.62,.93,.63*grain.a+.37*grain.g);
    base*=.67+.44*patina-.49*pits;
    rough+=.27*pits+.125*(grain.g-.5);
    slope+=.085*vec2(dFdx(pits),dFdy(pits));
    if(id==40&&point.y<.553&&point.z>0.&&point.z<.98){
      base*=.63+.21*grain.g+.16*smoothstep(.021,.247,point.y);
      rough+=.115*grain.r;
    }
  }
  vec2 stoneGradient=vec2(0.);
  float coat=0.;
  if(concourse){
    base=tint.rgb;
    rough=mat.y/255.;
    slope=vec2(0.);
    deckFloor(point,fx==101,base,rough,stoneGradient);
  }else if(promenade){
    promenadeFloor(point,base,rough,metal,stoneGradient);
    slope=vec2(0.);
#ifndef RETURN
    vec2 at=(point.xz-vec2(10.5,-27.))/vec2(6.,24.);
    if(min(at.x,at.y)>=0.&&max(at.x,at.y)<=1.){
      float depth=textureLod(galleryFlow,at,0.).r;
      float damp=smoothstep(.00004,.0019,depth);
      base*=1.-.32*damp;
      rough=mix(rough,.225,damp);
      coat=smoothstep(.0015,.006,depth);
    }
#endif
  }else if(grocery){
    marketFloor(point,base,rough,stoneGradient);
    slope=vec2(0.);
  }else if(id==2||fx==101||fx==100){
    bool horizontal=abs(N.y)>.69;
    vec2 tile=horizontal?point.xz:abs(N.x)>.69?point.zy:point.xy;
    if(fx==100&&(horizontal||abs(N.z)>.69))tile.x+=.05;
    float pitch=fx==100?(point.x>7.5&&point.y< -3.55?.042:.1):fx==101?.15:.125;
    tile/=pitch;
    vec2 width=max(fwidth(tile),vec2(.0001));
    vec2 border=min(fract(tile),1.-fract(tile));
    vec2 seam=1.-smoothstep(.006-.5*width,.013+.5*width,border);
    float grout=max(seam.x,seam.y)*(1.-smoothstep(.23,.94,max(width.x,width.y)));
    vec2 key=floor(tile);
    vec3 mottling=textureLod(noiseMap,(key+.5)/512.,0.).rgb;
    base*=.91+.16*mottling;
    base=mix(base,vec3(.058,.065,.061),grout*.69);
    slope+=.061*seam*sign(fract(tile)-.5)+.046*(mottling.rb-.5);
    rough+=.37*grout;
  }
  if(!concourse&&point.y>-.035&&point.y<.026&&N.y>.94&&breachAge>1.72){
    // Runoff travels from the pool towards the shutters. The sheltered
    // arcade and the backs of the windows stay dry behind the sills.
    vec2 shore=max(abs(point.xz+vec2(0.,12.5))-vec2(7.5,12.5),vec2(.0));
    float path=length(shore);
    float runoff=smoothstep(1.72,6.72,breachAge-.94*path)*smoothstep(-.42,1.13,gap);
    vec2 patchiness=texture(noiseMap,point.xz*.086).ga;
    float slick=smoothstep(.43,.72,patchiness.g+.17*texture(noiseMap,point.xz*.5).r);
    float wet=runoff*slick;
    base*=1.-.18*runoff-.23*wet;
    rough=mix(rough,.184,.88*wet);
    slope*=1.-.45*wet;
  }
  // Water gathers into lenses on the top of the blocks, treads
  // and handrails. Fade their normals before they turn subpixel.
  if(breachAge>1.72&&point.y>.035&&point.y<5.3&&point.z<4.5&&(!shop||gap>.16)&&N.y>.48&&(id==27||id==34||id==40||metal>.6||id==24)){
    vec2 pad=point.xz*61.;
    float resolve=1.-smoothstep(.19,.72,length(fwidth(pad)));
    vec4 seed=textureLod(noiseMap,(floor(pad)+.5)/512.,0.);
    vec2 offset=fract(pad)-.5+.56*(seed.rb-.5);
    float curve=length(offset);
    float radius=.044+.2*seed.a;
    float lens=smoothstep(1.72,5.2,breachAge)*resolve*smoothstep(.61-.36*storm,.81,seed.g)*(1.-smoothstep(.68*radius,radius,curve));
    N=normalize(N+vec3(offset.x,0.,offset.y)*lens*4.2);
    rough=mix(rough,.07,lens);
    if(id==27)rough=mix(rough,.32,smoothstep(2.,7.,breachAge)*.66);
  }
  vec3 caseReturn=vec3(0.);
  #include <finishes>
  if(fx==241){
    // Frozen cream. Fine irregular air pockets interrupt the satin
    // scrape. Metric coordinates keep the grains fixed through a pan.
    vec2 frost=vec2(uv.x+.085*sin(uv.y*1.8),uv.y);
    vec4 ice=textureGrad(noiseMap,frost*.29,dx*.29,dy*.29);
    float resolved=1.-smoothstep(.006,.035,max(length(dx),length(dy)));
    float fleck=smoothstep(.71,.91,ice.a)*resolved;
    float pore=smoothstep(.68,.93,ice.g)*resolved;
    base*=1.+.18*(ice.r-.5)-.21*pore;
    base+=fleck*vec3(.048,.033,.019);
    rough=clamp(.476+.21*(ice.b-.5)+.095*pore-.13*fleck,.27,.68);
    slope=slope*.39+.275*(ice.ag-.5)*resolved;
  }
  if(fx==242){
    // The thin folds at the crown catch the egg wash. Darken the
    // rolled seams, fading the finer layers with the screen footprint.
    vec4 crust=textureGrad(noiseMap,st*vec2(.064,.41),dx*vec2(.064,.41),dy*vec2(.064,.41));
    float layer=st.x+.049*(crust.g-.5);
    float seam=abs(fract(layer+.5)-.5);
    float roll=1.-smoothstep(.012,.098,seam);
    float scale=1.-smoothstep(.04,.28,fwidth(layer));
    float crown=smoothstep(.03,.78,N.y);
    float flake=cos(37.7*layer+8.*crust.b+1.4*sin(st.y*79.))*scale;
    float toast=smoothstep(.18,.84,crust.r+.18*crown);
    base*=mix(vec3(1.27,1.42,1.58),vec3(.75,.49,.33),toast)*
      (1.-.53*roll*scale+.075*flake+.22*(crust.a-.5));
    slope+=vec2(.123*flake,.131*(crust.g-.5));
    rough=clamp(.65-.31*crown+.162*(crust.g-.5)+.22*roll,.28,.84);
  }
  if(fx==243){
    vec2 grid=st*vec2(12.,7.);
    grid.x+=.5*mod(floor(grid.y),2.);
    vec2 cell=fract(grid)-.5;
    float aa=1.-smoothstep(.22,.93,length(fwidth(st*vec2(12.,7.))));
    float seed=(1.-smoothstep(.057,.161,length(cell*vec2(1.36,.74))))*aa;
    base=mix(base,vec3(.73,.429,.117),.72*seed);
    slope-=2.3*cell*seed;
  }
  if(fx==244){
    // Pearlescent resin has wide swirls under the polished clear coat.
    vec3 vein=texture(noiseMap,point.xz*.147+point.y*.133).rgb;
    float curl=sin(21.*vein.r+point.y*39.+4.2*vein.g);
    base+=vec3(.058,.071,.077)*smoothstep(.75,.99,curl)*vein.b;
    rough=.12+.077*vein.g;
  }
  if(fx==245){
    float ring=abs(mod(st.y+.053,.106)-.053);
    float footprint=min(.024,.55*fwidth(st.y));
    float groove=(1.-smoothstep(.0025,.005+footprint,ring))*(1.-smoothstep(.22,.233,abs(st.y)));
    base=mix(base,vec3(.46,.456,.385),.68*groove);
    rough=mix(rough,.353,groove);
  }
  vec3 a=cross(dFdy(point),N),b=cross(N,dFdx(point));
  vec3 tangent=a*dx.x+b*dy.x,binormal=a*dx.y+b*dy.y;
  vec2 micro=texture(noiseMap,point.xz*.8+point.y*.19).ga-.5;
  slope+=micro*(id==40||id==2?.019:.009);
  N=normalize(N+sign(dot(dFdx(point),a))*(tangent*slope.x+binormal*slope.y)*
    inversesqrt(max(1.e-16,max(dot(tangent,tangent),dot(binormal,binormal)))));
  if(promenade||grocery||concourse)N=normalize(N+vec3(stoneGradient.x,0.,stoneGradient.y));
  if(id==34){
    float aa=1.-smoothstep(.002,.009,fwidth(point.z));
    base*=mix(.74,.55+.44*cos(point.z*661.39),aa);
    N=normalize(N+vec3(0.,0.,.34*aa*sin(point.z*661.39)));
  }
  // Printed paper, cloth and vulcanised rubber have little coherent
  // specular return. Keep a tight highlight on optical glass and chrome.
  bool pile=id==4||id==5||id==6||id==15||id==23||id==29;
  bool printed=id==16&&fx!=116&&fx!=115&&rough>.26;
  float grain=.63*micro.x+.37*micro.y;
  if(pile||printed||(id==27&&fx!=183)){
    float tooth=pile?.68:printed?.41:.49;
    rough=max(rough,tooth+.123*grain);
  }else if(id==26||id==24||id==1||id==41||id==28){
    float enamel=id==26?.389:id==24?.316:.298;
    rough=max(rough,enamel+.138*grain+.08*(.72-al.g));
  }else if(id==10&&rough>.18){
    rough=rough+.039+.077*grain;
  }
  // Normal variance over the pixel widens unresolved glints on curved
  // chrome, fluting and tiny tile lips instead of boiling at distance.
  vec3 nx=dFdx(N),ny=dFdy(N);
  float variance=min(.013,.066*(dot(nx,nx)+dot(ny,ny)));
  rough=clamp(sqrt(sqrt(square(rough*rough)+variance)),.085,.98);
  nv=max(.01,dot(N,V));
  float dielectric=pile||id==46?.014:printed?.022:id==27?.025:id==40||id==2||promenade?.031:.039;
  // A ceramic/water interface has much less index contrast than one
  // in air. The metal fraction is conductive in both media.
  float immersed=smoothstep(.001,.027,localHead-point.y);
  f0=mix(vec3(dielectric*mix(1.,.145,immersed)),base,metal);
  albedo=base*(1.-metal);
  // The card's four corners sit under the brass retaining lips. Its
  // printed digits are separate quads 1 mm forward. Use the same light
  // for both instead of interpolating the covered corners over the face.
  bool priceCard=bakeryBatch&&id==16&&fx==187;
  float caseAccess=priceCard?.88:caseLight;
  float ao=(priceCard?.89:clamp(contact,.12,1.))*delugeContact(point,N);
  if(point.x>7.49&&point.y<-.15)ao*=marketContact();
  vec3 display=vec3(0.);
  if(shop){
    float corner=1.;
    display=displaySpill(margin,mains,corner);
    display*=.15+.85*caseAccess;
    ao*=corner;
  }
  // The radiance atlas sees the concourse from the glass. Diffuse
  // receivers behind it have their own probes all the way to the stock.
  vec3 probe=point;
  if(shop)probe.xz=clamp(point.xz,vec2(-24.2,-45.7),vec2(16.2,14.7));
  vec3 bounce=shop?delugeShopGI(point,N,storm,flash):delugeGI(point,N,storm,flash);
  if(arcade){
    // Cosine probes span 50 cm. Fade the exterior probe on the dark
    // side of the threshold, preserving pool spill under the lintel.
    float side=1.-smoothstep(1.24,1.8,abs(point.x+8.));
    float opening=side*(1.-smoothstep(15.07,17.95,point.z));
    bounce*=mix(vec3(.69,.74,.81),vec3(1.),opening);
  }
  if(point.x>7.49&&point.y<-.15)bounce*=vec3(.73,.66,.79);
  if(shop)bounce*=.72+.28*caseAccess;
  // A restarting tube also throws a little of the warm day solution
  // back onto the local woodwork, preserving the colder storm elsewhere.
  if(storm>.80&&mains>.0&&point.y>=0.&&point.y<9.9&&!arcade){
    vec2 mall=abs(point.xz+vec2(4.,15.5));
    float edge=smoothstep(-3.,.3,max(mall.x-14.5,mall.y-24.5));
    // Diffusers still in emergency operation light the stock below
    // more strongly than the ceiling. Keep the end of each aisle dim.
    float shelf=smoothstep(.07,.88,mod(point.y,5.))*(1.-smoothstep(2.14,3.42,mod(point.y,5.)));
    float reach=shop?1.-.8*smoothstep(.1,2.42,-gap):1.;
    // The day solution still owns 1-storm of the ordinary tubes.
    float restart=delugeBaked?smoothstep(.8,.88,storm)*max(.0,mains-(1.-storm)):
      (storm>.84&&mains>.03?mains:.0);
    bounce+=edge*restart*reach*(1.+1.45*shelf)*vec3(.058,.046,.031);
  }
  vec3 diffuse=bounce;
  if(delugeBaked){
    if(arcade&&passageLight.z>.0&&point.z>19.6)diffuse+=passageReturn();
    if(relayLight.w>.0&&point.y>=.0&&!shop&&!arcade)diffuse+=relayReturn(bounce);
  }
  vec3 light=albedo*diffuse*ao;
  vec3 solar=vec3(0.);
  if((storm<1.||flash>0.)&&point.y>=-.06){
    float exposure=visibility(point,N);
    if(concourse)exposure*=deckShade(point,sun);
    if(exposure>0.)solar=sunPower*brdf(sun,.00022)*transmittedSun(point,exposure);
    if(id==12)light+=sunPower*base*vec3(.42,.60,.19)*pow(sat(dot(-V,sun)),4.)*sat(-dot(N,sun))*(.31+.69*exposure);
  }
  float dist=distance(cameraPosition,point);
  receiveLamp=visitorKey.x>0.&&visitorSource.w>0.&&dist<13.;
  lampFlux=vec3(0.);
  float lampAO=mix(.17,1.,ao);
  // The front rail and the jambs block the gallery fixtures as seen
  // from the back shelves. Keep the fixtures inside the case independent.
  float aperture=shop?mix(1.,.17,smoothstep(.0,1.98,-gap))*(.31+.69*caseAccess):1.;
  light+=solar+(indoor(mains)*aperture+display)*lampAO;
  vec3 direct=mix(solar,lampFlux*lampAO*aperture,visitorSource.w);
  if(shop&&(id==4||id==6||id==15||id==23||id==29)){
    float fuzz=(id==23?.34:.21)*square(1.-nv);
    light+=fuzz*sqrt(base)*ao*(bounce+.37*display);
  }
  if(beam>0.){
    vec3 cone=point-cameraPosition;
    float falloff=smoothstep(.81,.97,dot(-V,aim));
    float hot=pow(sat(dot(-V,aim)),83.);
    float distance2=dot(cone,cone);
    light+=beam*vec3(1.14,1.06,.95)*(.83*falloff+2.15*hot)*brdf(V,.012)
      *mix(.39,1.,ao)/(.35+distance2*.16);
  }
  if(point.y>-.05){
    // Light reflected up by water is concentrated towards the inner
    // edge of the arcade. Maintain the copper colour of the last globes.
    float bookend=exp(-abs(point.z+.14)*.6-abs(point.x+6.4)*.24-.33*point.y);
    light+=albedo*ao*vec3(.074,.028,.009)*bookend*storm;
    if(!arcade){
      vec3 filterLight=1.-vec3(.027,.044,.066)*(1.-.75*storm)*smoothstep(.0,3.2,point.y);
      light*=filterLight;
      direct*=filterLight;
    }
  }
  vec3 reflection=floorReturn(reflect(-V,N),.29*micro+6.*N.xz,probe,bounce);
  if(shop)reflection=mix(bounce,reflection,aperture);
  float occlusion=ao*mix(ao,1.,nv);
  light+=reflection*environmentWeight()*occlusion*(1.-.93*coat);
  light+=caseReturn*lampAO;
  if(point.y>.0&&point.y<.56&&point.z>-.012&&point.z<.97){
    float wear=texture(noiseMap,point.xz*1.63+.95*point.y).g;
    float lip=smoothstep(.41,.436,point.y)*(1.-smoothstep(.443,.469,point.y));
    float finishLight=1.-.21*lip-.23*exp(-point.y*18.)-.14*wear;
    light*=finishLight;
    direct*=finishLight;
  }
  if(point.y<-.06){
    float deep=smoothstep(-.04,.52,-point.y);
    if(point.x>7.5){
      // Only a ray which can cross the shutter can carry the pool's
      // refracted pattern inside. The stockroom behind the gondolas
      // remains in the practical light even on a full return stroke.
      float portal=marketWindow(point);
      if(portal>.001){
        vec2 q=thresholdFluxUV(point);
        float fold=textureLod(fluxMap,q,.0).r;
        float caustic=smoothstep(.25,2.4,fold)+.23*min(4.,fold);
        vec3 key=vec3(.112,.48,.667)*(.94-.74*storm)+flash*vec3(.38,.71,1.18);
        float shade=marketShade(point.xz-vec2(14.5,-10.5),marketAxis*max(.1,point.x-7.5));
        // The narrow, least scattered folds carry a brighter and less
        // cyan return. Let them slide over the till and lane floats too.
        float line=smoothstep(1.31,3.43,fold);
        key+=vec3(.28,.23,.16)*line*(.89-.71*storm+.48*flash);
        // The entire opening is a secondary source. Its angular width
        // falls as the ray travels down the aisle. Preserve the bright
        // diffuse folds without reflecting a point sun in the floor.
        float reach=point.x-7.5;
        float spread=.034+1.46/(6.25+reach*reach);
        vec3 foldLight=key*portal*ao*brdf(normalize(marketAxis),spread)*(.17+1.86*caustic)*shade;
        light+=foldLight+key*portal*ao*.085*albedo;
        vec3 lampRay=visitorSource.xyz-point;
        lampRay*=inversesqrt(.001+dot(lampRay,lampRay));
        direct+=foldLight*smoothstep(.47,.95,dot(lampRay,normalize(marketAxis)))*visitorSource.w;
      }
      if(point.y> -2.9&&N.y<.55){
        vec2 tile;
        float mask=marketBounceMask(point,tile);
        if(mask>.001){
          float flux=textureLod(fluxMap,tile,0.).r;
          vec3 bounce=vec3(.042,.29,.418)*(.89-.74*storm)+flash*vec3(.142,.384,.75);
          light+=bounce*mask*(.14+.71*min(3.8,flux))*ao*(.38*albedo+.92*brdf(normalize(tileBounce),.26));
        }
      }
    }else{
      // Reproject vertical tile returns and the stair pylons onto the
      // same receiving plane used by the submerged volume.
      vec3 wetSun=-refract(-sun,vec3(0.,1.,0.),1./1.333);
      float ray=basinFlux(point,wetSun);
      vec3 bentSun=vec3(.0);
      if(storm<1.||flash>0.)bentSun=basinSun(point,wetSun,ray)*brdf(wetSun,.0045);
      vec3 flux=albedo*ao*vec3(.11,.394,.445)*(.12+.85*mains+flash);
      vec3 transmission=mix(vec3(1.),vec3(.59,.89,.92),deep);
      light=light*transmission+flux*(.22+.78*ray)*deep+bentSun;
      direct=direct*transmission+(flux*.78*ray*deep+bentSun)*(1.-visitorSource.w);
    }
  }
  result=vec4(max(vec3(.0),visitorReturn(light,direct,dist)+base*power),1.);
}
`,Lo=sc.replace("#include <objects>",[Is,vr,wr,go,pr,ei,ao].join(`
`)),Zn=Us(),Rt=e=>"vec4("+As(e).join(",")+")",Ca=oc.replace("#include <gi>",Ue).replaceAll("COAST_RECT",Rt("coast")).replaceAll("SCORE_RECT",Rt("score")).replaceAll("CRT_RECT",Rt("crt")).replaceAll("TITLE_RECT",Rt("ressac")),ic=yr.replaceAll("CRT_RECT",Rt("crt")).replaceAll("TITLE_RECT",Rt("ressac")).replaceAll("COIN_RECT",Rt("price")),Da=rc.replace("#include <gi>",Ue+Ao+ac+Mo).replace("#include <lamp-grid>",Ko(Zn)).replace("#include <visitor>",Ho).replace("#include <promenade>",[Fi,Vi,Ri,zr].join(`
`)).replace("#include <phone>",Ci).replace("#include <tube-signs>",Os).replace("#include <market-light>",fr).replace("#include <market-aperture>",ra).replace("#include <television>",Ls).replace("#include <ressac>",ic).replace("#include <finishes>",[kr,mr,Di,Bi,gr,xr,br].join(`
`)).replace("LAMP_COUNT",Vt.length).replaceAll("FLOOR_COUNT",Vt.length/2),Po=[Da,Ca,`#define RETURN
`+Da,`#define RETURN
`+Ca];function Sc(e,t){return e.prepareSources(Po.map((a,n)=>({name:n>1?"Déluge · reflet":"Déluge · galerie",vertexShader:Lo,fragmentShader:a,defines:{}})),t)}const lc=`
precision highp float;
in vec3 position;
uniform mat4 projectionMatrix,viewMatrix;
out vec3 canopy;
void main(){canopy=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`,cc=`
precision highp float;
out vec4 result;
in vec3 canopy;
uniform float breachAge;
${Ao}
void main(){if(tornBay(canopy,breachAge))discard;result=vec4(1.);}`,pc=`
precision highp float;
uniform sampler2D throughMap,throughDepth;
out vec4 result;
void main(){
  ivec2 p=ivec2(gl_FragCoord.xy);
  result=texelFetch(throughMap,p,0);
  gl_FragDepth=texelFetch(throughDepth,p,0).r;
}`;function Ba(e,t,a,n,p){const s=new et,f=new Map,o=ge(lc,cc,{breachAge:t.breachAge},{side:xe});for(const{part:i,pass:h,actor:r,geometry:c,drawSpans:u}of e){const l=h==="glass",m=(n||!l&&i==="roof"?2:0)+Number(l),x=!l&&i==="arcade",z=!l&&i==="bakery",v=12*r+m+(x?4:z?8:0);if(!f.has(v)){const d=ge(Lo,Po[m],{...t,storePrint:x?t.gamePrint:t.storePrint,marketPrint:z?t.bakeryPage:t.marketPrint,bakeryBatch:R(z),actor:R(r),mirrorClip:R(n)},{side:xe,depthWrite:!l,transparent:l,forceSinglePass:!0});d.name=n?"Déluge · reflet":"Déluge · galerie",f.set(v,d)}const g=new ze(c,f.get(v));xo(g,u),g.name=i,g.userData.fixed=!r,n||((r>=70&&r<=79||r===82||r===102||r===95)&&(c.boundingSphere||c.computeBoundingSphere(),c.boundingSphere.radius+=r===102?1.25:r===95?.42:r===82?.8:3.5),Ke(c),!l&&(!r||r===90)&&h!=="lit"&&a.scene.add(new ze(c,o))),l&&!n?p.add(g):s.add(g)}return s}async function Fc(e,t,a,n,p,s){n?.throwIfAborted();const f=t.kernels??await Ps(e.device,n),o=new J(.14,.348,-.91).normalize(),i=Wo(new J(-4,7,-15.5),o,48,46,a?2048:4096,e),h=da(),r=da(),c=ve(1,1,!0);c.texture.name="Déluge · galerie haute",c.texture.minFilter=In,c.texture.generateMipmaps=!0,c.mipLevels=6;const u=ve(1,1,!0),l=ve(1,1,!0),m=ve(1,1,!0);u.texture.name="Déluge · verrière",l.texture.name="Déluge · eau et embruns",m.texture.name="Déluge · miroir",m.texture.minFilter=In,m.texture.generateMipmaps=!0,m.mipLevels=6;const x=Zi(),z=lr(),v={...t.uniforms,...x.uniforms,...s.projector.uniforms,marketSpools:R(z.line),lamps:R(Vt.map(([N,X,te])=>[N,X,te,1])),lampCells:R(Zn.mask),lampBeyond:R(Zn.outside),lineA:R(new st),lineB:R(new st),fault:R(new st),passageLight:R(new J),relaySurface:R(new st),relayLight:R(new st),sun:R(o.clone()),sunPower:R(new J),shadowMap:R(i.texture),sunMatrix:R(i.matrix),time:R(0),storm:R(0),impact:R(0),flash:R(0),strike:R(0),breach:R(0),breachAge:R(0),poolLevel:R(-.092),aim:R(new J),beam:R(0),eye:R(new J),below:R(0),resolution:R(new Nn),waveMap:R(null),filmMap:R(null),vaultFilm:R(null),mirrorVP:R(h.vp),mirrorMap:R(m.texture),mirrorDepth:R(m.depthTexture),landingVP:R(r.vp),landingMap:R(c.texture),landingDepth:R(c.depthTexture),clipSurface:R(0),galleryFlow:R(null),throughMap:R(u.texture),throughDepth:R(u.depthTexture)};v.sequenceTime=R(0);const g=$o("jeton");v.returnSlide=R(1),v.tracking=R(0);const d=t.model,y=new et,w=[i,c,u,l,m],b=N=>(w.push(N),N),k=ua(n,e);let T,M,A,F,L,P,j,q,S,I,U,$,G,Y,Q,K,B,V,C,W;function E(){Yo(...[G,y,Y,i.scene].filter(Boolean));for(const N of w)N.dispose();if(!t.textures)for(const N of Object.values(t.uniforms))N.value?.dispose?.()}try{const N=d.flows??vi(a,d.blockers);T=b(Gi(e,v,a,N.bed,f.hydro)),M=b(ml(e,v,a,d.caustic)),A=b(yi(e,v,a,N.apron,f.gallery)),await k(),F=b(Mi(e,v,a,d.landing)),L=b(Ai(e,v,a,d.blockers,d.contents,f.drift)),P=b(Si(e,v,a)),await k(),j=b(Ei(e,v,a,f.film)),q=b(bi(e,v,a,N.vault,f.runoff)),delete d.flows,await k(),S=b(Lr(e,v,a,s.projector)),I=b(Gr(e,v,a,d.cargo)),U=b(el(e,v,a));const X=d.weather??Ui(a);$=b(Ll(e,v,a,d.batches,d.pieces,X)),await k(),G=Ba(d.batches,v,i,!1,y),await k(),Y=Ba(d.batches,v,i,!0),await k(),Q=b(Xl(e,v,a,G,X)),delete d.weather,await k(),K=b(hl(e,v,a,d.water)),B=b(ol(e,v,a)),await k(),V=b(wl(e,v,a)),await k(),C=b(nc(e,v,a,p)),W=b(await Sl(e,v,a,d.plunge)),delete d.cargo,delete d.contents,delete d.pieces,delete d.landing,delete d.caustic,delete d.water,delete d.plunge,await k()}catch(N){throw E(),N}const O=jt(pc,v);O.material.depthTest=O.material.depthWrite=!0,O.material.depthFunc=Ts;let D=-1,_=!0,Z=!1;function se(N,X,te=!1){te||e.setSize(N,X),H(N,X)}function H(N,X){v.resolution.value.set(N,X),l.setSize(N,X),u.setSize(N,X);const te=Math.min(a?.52:.67,(a?900:1920)/N);m.setSize(Math.max(1,Math.round(N*te)),Math.max(1,Math.round(X*te)));const ue=Math.min(a?.32:.46,(a?560:1280)/N);c.setSize(Math.max(8,Math.round(N*ue)),Math.max(8,Math.round(X*ue)))}const re=new qs,ee=new xt,le=new mt(new J(7.19,-3.74,-13.22),new J(8.08,-.31,-7.78));function oe(N,X,te,ue){const be=v.below.value>.5,fe=be?v.poolLevel.value+.012:Math.max(.017,v.clipSurface.value-.012),Ce=te&&!be?fe-.002:-1/0,Pe=te&&be?fe+.002:1/0,De=te?be:v.eye.value.y<.55,ht=v.eye.value,Mt=!te&&v.below.value>.99&&ht.x>8.15&&ht.y<-.42,je=!te&&bo(ht)?wo:Mt?pa:yo,Ze=te?be||v.clipSurface.value>4?null:h.camera.position:ht;for(const Te of N.children){const Tt=Te.name==="grocer";if(Tt?!De:ue){Te.visible=!1;continue}if(!Te.userData.fixed||_){Te.visible=!0;continue}const nt=Te.geometry.boundingBox,qt=Mt&&Tt?null:Ze;Te.visible=nt.min.y<=Pe&&nt.max.y>=Ce&&X.intersectsBox(nt)&&(!qt||je(qt,nt))&&(!Te.userData.cells||zo(Te,X,Ce,Pe,qt,je))}}function pe(N,X,te,ue,be=!1){e.setRenderTarget(te),e.clear(),re.setFromProjectionMatrix(ee.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse)),oe(N,re,ue,be),ue||oe(y,re,!1,be),!be&&(!ue||v.below.value<.5)?Q.sky(X,te,Z,N):e.render(N,X)}function ie(N,X,te,ue,be,fe,Ce,Pe,De){N.updateMatrixWorld(),e.info.reset();for(const Mn of Object.keys(X))v[Mn]&&(v[Mn].value=X[Mn]);v.eye.value.copy(N.position),N.getWorldDirection(v.aim.value),v.beam.value=fe?.torch?1:0,v.delugeBaked.value=!!v.delugeField.value&&fe?.gi!==0;const{storm:ht,flash:Mt,below:Be,poolLevel:je}=X;v.sequenceTime.value=X.cameraTime??X.time,fe?.xrEye||(v.returnSlide.value=g(N,te)),v.tracking.value=.49*Mt,Qr(X,v.lineA.value,v.lineB.value,v.fault.value),Hs(v),Fl(Pe?.doors.y??0,v.passageLight.value),Rl(v.fault.value,v.relaySurface.value,v.relayLight.value),v.sunPower.value.set(5.91,3.67,2.08).multiplyScalar((1-ht)**2).addScaledVector(ne,Mt);const Ze=X.strike>1&&!X.subdued?X.strike:0;if(D!==Ze&&(v.sun.value.copy(Ze?ca(Ze):o),i.orient(v.sun.value,Ze?1.53:1),e.autoClear=!0,i.render(e),e.setRenderTarget(null),D=Ze),fe?.xrEye||(S.update(N,X,te,fe),fe?.flash&&(v.beam.value=5),T.step(te,N.position),x.step(X),z.step(X,N.position),A.step(te,N.position),L.step(te),V.step(),j.step(te),q.step(te),B.step(te)),!_&&Pe?.doors.y===0&&N.position.z>Re.z+.31){e.autoClear=!1,Pe.draw(N,u,fe,!0,!0),fe?.xr||S.draw(N,u,!!(De||fe?.viewfinder)),C.draw(N,u,ue,be,fe,Ce,X.cameraTime,De),e.autoClear=!0,e.submit();return}fe?.xrEye||M.draw(),e.autoClear=!1,re.setFromProjectionMatrix(ee.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse));const Te=!_&&Be>.99&&N.position.x>8.15&&N.position.y<-.42&&!re.intersectsBox(le),Tt=!Te&&K.select(N,re,_);Z=!_&&!a&&fe?.waterWork!==!1&&!fe?.uncull&&!fe?.still&&fe?.reflectionMode!=="reference";const nt=Z?il(N,re,Be,X.breachAge,Tt):null,qt=!Te&&(!Z||nt.lower);qt&&(h.update(N,je,!0,1.13),v.clipSurface.value=je,pe(Y,h.camera,m,!0)),qt&&Be<.5&&(V.draw(h.camera,m,!1),!a&&X.impact>.01&&(W.draw(h.camera,m),B.mirror(h.camera,m))),N.position.y>5.01&&(!Z||nt.upper)&&(r.update(N,5,!0,1.12),v.clipSurface.value=5.026,pe(Y,r.camera,c,!0),V.draw(r.camera,c,!1),P.draw(r.camera,c,_,!0)),pe(G,N,u,!1,Te),Pe?.draw(N,u,fe,!0),fe?.xr||S.draw(N,u,!!(De||fe?.viewfinder)),e.autoClear=!0,O.render(e,l),e.autoClear=!1,e.setRenderTarget(l),e.render(y,N),Te||(Tt&&qt&&K.draw(N,l),F.draw(N,l,_),L.draw(N,l,_),I.draw(N,l,_),$.draw(N,l,_),V.draw(N,l),P.draw(N,l,_),W.draw(N,l,_),B.draw(N,l)),U.draw(N,l,_),_=!1,Q.draw(N,l,Z),C.draw(N,l,ue,be,fe,Ce,X.cameraTime,De),e.autoClear=!0,e.submit()}const ne=new J(1.45,2.15,4.35),de=ui(t.model.blockers);let ce=()=>!0;async function he(N){N.throwIfAborted();const{width:X,height:te}=e.domElement;H(X,te);const ue=[[i.target,i.scene.children],Q.pass,[u,G.children],[m,Y.children],[u,[S.mesh,...Q.above.children]],[l,[O.mesh,...y.children,...Q.inside.children,K.mesh,F.mesh,L.mesh,I.mesh,...$.scene.children,P.mesh,W.mesh,...B.scene.children,U.mesh,U.pockets]],...V.passes(l,m),...M.passes,B.pass,...C.passes(l)];Xo(ue);const be=e.textures.mipmaps;await js(Promise.all([be.prepareSurface("rgba16float"),be.prepareSurface("rgba8unorm")]),N);const fe=Cs(e,N);await fe(W.tracks),await fe(V.flow),await Ss(e,ue,a,N),await e.preparePasses(ue,N),N.throwIfAborted();const Ce=ua(N,e);for(const Pe of[u,m,l])e.textures.target(Pe),await Ce();ce=Fs(e,i,Q,()=>{D=0,_=!1})}return{draw:ie,resize:se,warm:he,prepare:()=>ce(),session:de,final:C.final,settings:C.settings,dispose(){de.dispose(),E(),O.material.dispose()}}}export{Fc as createDeluge,Sc as prepareHallSources};
