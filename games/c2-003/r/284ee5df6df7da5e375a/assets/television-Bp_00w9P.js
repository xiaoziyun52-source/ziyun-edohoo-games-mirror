const e=`float signalNoise(vec2 p){
  vec3 q=fract(p.xyx*vec3(.1632,.1973,.1196));
  q+=dot(q,q.yzx+33.13);
  return fract((q.x+q.y)*q.z);
}
float band(float x,float width,float edge){return 1.-smoothstep(width,width+edge,abs(x));}
#ifdef MARKET_RELAY
const bool recorded=false;
#else
uniform sampler2D channel;
uniform bool recorded;
#endif

// In the original Bassin n°2 camera the water meets the wall 43 percent
// down the picture. Project metres along the lane, then filter both the
// individual float ridges and colour changes as they shrink in perspective.
vec3 laneLine(vec3 picture,vec2 q,vec2 dx,vec2 wave){
  float depth=max(.600-q.y,.023);
  float z=.96/depth;
  float sampleWidth=z*dx.y/depth;
  float end=1.-smoothstep(.568-dx.y,.571+dx.y,q.y);
  float centre=q.x-.495+depth*(.017*wave.x+.0027*sin(z*2.32+sequenceTime*1.38));
  float halfWidth=.049*depth;
  float crossSection=centre/halfWidth;
  float aa=.00062+.64*dx.x;
  float segment=z*8.27;
  float rib=cos(6.283185*segment)*(1.-smoothstep(.022,.076,sampleWidth));
  float radius=halfWidth*(.926+.047*rib);
  float edge=smoothstep(-aa,aa,radius-abs(centre));
  float stripe=fract(segment*.125);
  float known=1.-smoothstep(.102,.54,sampleWidth);
  float feather=.011+min(.25,sampleWidth*.52);
  float red=mix(.34,band(stripe-.387,.169,feather),known);
  float ivory=mix(.104,band(stripe-.611,.052,feather),known);
  vec3 floats=mix(vec3(.057,.204,.296),vec3(.788,.265,.127),red);
  floats=mix(floats,vec3(.792,.796,.676),ivory);
  float foil=band(crossSection+.37,.044,.21)*(1.-smoothstep(.009,.023,dx.x));
  floats*=.92+.116*rib-.295*min(1.,crossSection*crossSection);
  floats+=vec3(.184,.224,.235)*foil;
  // Faint distorted contact shadow along the underside of the line.
  float wake=band(centre-.014*depth,halfWidth*(1.+.41*wave.y),.018*depth+aa);
  return mix(picture*(1.-.49*wake*end),floats,edge*end);
}

// The four quadrants share a decoder, never a sampling footprint. Clamp in
// field space before transforming into the atlas to isolate the other feeds.
vec3 lineSample(float id,vec2 q,vec2 dx,vec2 dy){
  vec2 margin=min(vec2(.22),vec2(.002,.003)+.66*(abs(dx)+abs(dy)));
#ifdef MARKET_RELAY
  // The gallery has a reduced-bandwidth, four-across copy of the tape
  // below the circular. Convert the sRGB page back to display voltage.
  vec2 scale=vec2(.125,3./23.);
  vec2 at=vec2(0.,10./23.)+scale*(vec2(id,0.)+clamp(q,margin,1.-margin));
  return pow(textureGrad(deckPrint,at,scale*dx,scale*dy).rgb,vec3(.45455));
#else
  vec2 tile=vec2(mod(id,2.),1.-floor(.5*id));
  vec2 at=.5*(tile+clamp(q,margin,1.-margin));
  return textureGrad(channel,at,.5*dx,.5*dy).rgb;
#endif
}
float assignedChannel(float x,float tag){
  if(tag>=112.)return mod(floor((tag-112.)*1.72),4.);
  if(tag>=90.&&tag<=93.)return tag-90.;
  if(x<6.35)return 0.;
  return 1.+clamp(floor((x-6.35)/8.55),0.,2.);
}
float patchBay(float id){
  // A relay briefly cross-connects the family set to one of the other
  // rooms. At the splice every monitor locks to the same empty lane.
  if(sequenceTime>=0.&&sequenceTime<1.46)return 0.;
  if(id==0.&&mod(sequenceTime,24.75)>20.96)
    return 1.+mod(2.+floor(sequenceTime/24.75),3.);
  return id;
}
vec3 tubeColor(float id){
  return id==0.?vec3(.027,.469,.672):id==1.?vec3(.795,.132,.209):
    id==2.?vec3(.212,.454,.526):vec3(.643,.344,.137);
}
vec3 poolFeed(float id,vec2 q,vec2 dx,vec2 dy,float separation){
  vec2 footprint=abs(dx)+abs(dy);
  vec2 ripple=textureLod(noiseMap,q*vec2(.671,3.26)+sequenceTime*vec2(.018,-.041),2.4).rg-.5;
  float water=1.-smoothstep(.51,.576,q.y);
  // Very small displacement on the still fallback keeps the reflection
  // breathing. Recorded water already carries the actual pool simulation.
  vec2 uv=q;
  if(!recorded&&id!=3.)uv+=ripple*water*vec2(.019,.009);
  vec3 rgb=lineSample(id,uv,dx,dy);
  vec3 late=lineSample(id,uv-vec2(.0049+separation,.00161),dx,dy);
  vec3 early=lineSample(id,uv+vec2(.0031+separation,.0),dx,dy);
  // Luma resolves thin lines. Chroma is a slower two-line signal that
  // bleeds past bright vertical edges and separates at the ends of a row.
  vec3 color=.47*rgb+.33*late+.20*early;
  color.rb+=.109*vec2(late.r-early.r,early.b-late.b);
  float l=luminance(.77*rgb+.13*late+.10*early);
  vec3 chroma=color-luminance(color);
  float knee=.027+1.024*l-.166*l*l;
  vec3 drive=knee*vec3(.917,1.,1.036)+.82*chroma;
  if(id==0.){
    drive=knee*vec3(.253,.791,.929)+vec3(.006,.038,.049)+.187*chroma;
    drive+=water*vec3(.009,.033,.033);
    drive=laneLine(drive,q,footprint,ripple);
  }else if(id==1.){
    drive=drive*vec3(1.084,.864,.981)+vec3(.038,.018,.033);
    if(!recorded)drive.r+=.062*cos(5.43*sequenceTime)*smoothstep(.04,.28,chroma.r);
  }else if(id==2.){
    drive=drive*vec3(.74,.99,1.105)+vec3(.012,.027,.045);
  }else{
    drive=mix(drive,vec3(.99,.894,.777)*knee,.19);
  }
  return drive;
}

vec3 kinescope(vec2 uv,float x,float tag){
  float assigned=assignedChannel(x,tag);
  float id=patchBay(assigned);
  // A line of old off-air monitors relays the same four recordings.
  // A loose distributor takes a few seconds to pull the rack back
  // into sync. The original domestic set keeps its own timing.
  float serial=tag-112.;
  bool relay=serial>=0.;
  float tube=0.,drift=0.,blank=0.;
  if(relay){
    tube=signalNoise(vec2(serial,174.8));
    float cycle=mod(sequenceTime-.102*serial+8.1,29.3);
    float reset=band(cycle-14.43,1.22,.39);
    if(reset>.6)id=0.;
    drift=max(band(cycle-13.05,.021,.236),band(cycle-15.81,.035,.224));
    blank=max(band(cycle-13.05,.02,.071),band(cycle-15.81,.015,.07));
  }
  vec2 p=uv-.5,dx=dFdx(uv),dy=dFdy(uv);
  vec2 footprint=abs(dx)+abs(dy);
  float field=floor(50.*time);
  float line=floor(uv.y*576.);
  float odd=mod(field,2.);
  float phase=signalNoise(vec2(line,mod(field,3125.)+assigned*501.))-.5;
  float splice=0.;
  float schedule=mod(sequenceTime,24.75);
  if(assigned==0.)splice=max(band(schedule-20.96,.028,.069),band(schedule-24.75,.03,.085));
  else splice=band(sequenceTime-1.46,.019,.085);
  float disturbance=clamp(tracking+splice*.43+drift*.52,0.,1.);
  float rolling=band(fract(uv.y-.537*time)-.5,.027,.047)*disturbance;
  float sync=band(fract(uv.y-.105*time+.17*assigned)-.5,.022,.088);
  float switchLine=1.-smoothstep(.018,.056,uv.y);
  float slip=phase*(.00093+.047*rolling+.013*switchLine)-.074*rolling;
  vec2 q=.5+p*(.921+.068*dot(p,p));
  q.x+=slip+.00069*sin(q.y*55.+3.19*time);
  q.y+=.00058*(odd-.5)+.0004*sin(3.03*time);
  q.y=fract(q.y+disturbance*fract(time*2.));
  vec3 drive=poolFeed(id,q,.927*dx,.927*dy,.005*dot(p,p)+.023*rolling);

  // Phosphor persistence integrates the odd and even fields. Optical
  // filtering merges the slot mask when a tube is seen across the gallery.
  float lineWeight=1.-smoothstep(.00096,.00241,footprint.y);
  float maskWeight=1.-smoothstep(.00071,.00212,footprint.x);
  float carrier=1809.557*uv.y;
  float scan=1.+lineWeight*(.204*cos(carrier)+.054*cos(.5*carrier+3.14159*odd));
  vec3 mask=1.+maskWeight*.225*cos(uv.x*2035.75+vec3(0.,2.094395,4.18879));
  vec2 grainPosition=floor(uv*vec2(706.,576.));
  float snow=signalNoise(grainPosition+vec2(8.97,1.39)*mod(field,251.));
  float gain=1.0-.78*smoothstep(.002,.012,max(footprint.x,footprint.y));
  float crease=band(uv.y-.72-.047*sin(time*.36),.0014,.004)*smoothstep(.424,.49,phase);
  drive+=gain*(.029*(snow-.5)+.017*phase+.18*crease);
  drive*=1.+.008*sin(time*21.92)-.036*sync-.094*switchLine;
  drive=mix(drive,vec3(.055+.582*snow),min(.91,.454*disturbance+.62*rolling+.138*switchLine));
  if(relay){
    // Long-persistence green phosphor and an occasional colour tube.
    // Individual cut-off and gain drift give neighbouring displays
    // different blacks, even when the distributor feeds the same lane.
    float luma=luminance(drive);
    float mono=smoothstep(.13,.33,tube);
    vec3 phosphor=mix(vec3(.71,1.,.884),vec3(.483,1.,.713),tube);
    float flyback=band(fract(.237*time+.441*tube-uv.y)-.5,.008,.072);
    drive=mix(drive,phosphor*(luma*1.32+.021),mono);
    drive+=phosphor*(.013+.011*tube+.035*flyback);
    drive*=mix(1.194,1.47,tube)*(1.-.81*blank);
    if(serial==9.||serial==28.)drive*=.43+.094*sin(time*1.63);
  }
  vec2 rim=smoothstep(vec2(.417),vec2(.5),abs(p));
  float falloff=1.118-.758*dot(p,p)-.223*max(rim.x,rim.y);
  float stain=dot(p-vec2(-.375,.424),p-vec2(-.375,.424));
  vec3 fieldTint=1.+vec3(.064,-.033,.027)*exp(-27.*stain);
  return pow(max(drive,vec3(.005)),vec3(2.17))*fieldTint*falloff*scan*mask;
}
`;export{e as s};
