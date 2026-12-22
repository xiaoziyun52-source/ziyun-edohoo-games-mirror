import{l as f}from"./span-transfer-BzAndOBH.js";import"./pool-ZTXhR53_.js";import"./engine-DFsdP8Y5.js";import"./geometry-CZJYVQ7R.js";import"./site-shared-DwFQKxTe.js";import"./textiles-C-hr_vtY.js";import"./acoustics-CyDpeWb4.js";import"./teaching-Cpmkl0eW.js";const v=`// Staggered free surface. Accelerate the water on cell faces first,
// then integrate a single shared, signed discharge across each face.
// The duct under the escalator remains connected beneath the treads.
// This resolves horizontal flow only. Sheets and ejecta live in 3D.
struct Forcing {
  time:f32,
  dt:f32,
  cells:f32,
  level:f32,
  storm:f32,
  impact:f32,
  age:f32,
  rise:f32,
  eye:vec2f,
  eyeY:f32,
  seed:f32,
  speed:vec2f,
  speedY:f32,
  pad:f32,
}

@group(0) @binding(0) var<uniform> u:Forcing;
@group(0) @binding(1) var src:texture_2d<f32>;
@group(0) @binding(2) var linearEdge:sampler;
@group(0) @binding(3) var dst:texture_storage_2d<rgba16float, write>;
@group(0) @binding(4) var terrain:texture_2d<u32>;

const east=vec2i(1,0);
const north=vec2i(0,1);
const corner=vec2f(-24.5,-46.);
const span=vec2f(41.,66.);
const gravity=9.81;

fn basin(p:vec2f)->bool {
  return abs(p.x)<7.5 && abs(p.y+12.5)<12.5;
}

fn bed(at:vec2i)->f32 {
  return f32(textureLoad(terrain,at,0).x)*(1./128.)-1.;
}

fn hash(v:vec2u)->f32 {
  var k=v.x*1597334677u+v.y*3812015801u;
  k=(k^(k>>16u))*2246822519u;
  return f32(k^(k>>13u))*2.32830644e-10;
}

// Rain reaches the pool in three separate footprints. Match the drift
// *at landing* of the droplets emerging through each opening, leaving
// the gallery floor and the intact bays sheltered.
fn shower(p:vec2f,start:f32)->f32 {
  return smoothstep(start,start+1.15,u.age)*(1.-smoothstep(.61,1.,max(abs(p.x),abs(p.y))));
}

fn precipitation(p:vec2f,cell:vec2u)->f32 {
  // Keep this in step with rainContact in storm-footprint.glsl.
  if(u.age<=1.9888){return 0.;}
  let first=shower((p+vec2f(3.,17.))/vec2f(2.95,2.52),1.9888);
  let second=shower((p-vec2f(2.75,-19.35))/vec2f(5.2,4.65),6.44);
  let third=shower((p+vec2f(2.15,3.55))/vec2f(6.1,5.25),12.12);
  let random=hash(cell+vec2u(u32(max(u.time,0.)*88.)*1021u));
  return (max(random-.982,0.)-.000162)*.25*max(first,max(second,third));
}

// A deterministic spectral seed also gives a cold start inside the storm
// the correct long waves. Once the clock advances these travel in the
// field, interact and hit walls just like a player wake.
fn initial(p:vec2f)->vec4f {
  let a=dot(p,vec2f(.66,1.43))-4.1*u.time;
  let b=dot(p,vec2f(-2.26,.73))-5.4*u.time;
  let c=dot(p,vec2f(-1.11,3.89))-6.2*u.time;
  let s=vec3f(sin(a),sin(b+.25*sin(a)),sin(c+.5*cos(b)));
  let v=dot(s,vec3f(.55,.32,.19));
  let rate=.009+.154*u.impact;
  let gain=select(.25*smoothstep(0.,.094,u.level),1.,basin(p));
  let h=rate*gain*v;
  let motion=rate*gain*vec2f(1.1*s.x-1.2*s.y,1.81*s.x+.79*s.z);
  if(p.y>=15.){
    // A seek to the storm needs a pool that has already crossed 15 m
    // of concourse, with the sheltered film feathering at the drain.
    let z=p.y-15.;
    let distanceFromDoor=length(vec2f(max(0.,abs(p.x+7.61)-.62),z));
    let wet=smoothstep(14.,20.,u.age-distanceFromDoor*1.36);
    let head=wet*(1.-.86*smoothstep(2.,4.53,z));
    let depth=mix(min(-.003,u.level),u.level*.66+.19*h,head);
    return vec4f(depth-u.level,head*(.16*motion+vec2f(0.,.135)),0.);
  }
  return vec4f(h,motion,u.impact*smoothstep(.57,.94,v)*.5);
}

// Momentum footprints use metres and the same landing times as the
// hanging sheets. A narrow high momentum core spreads in a pair of
// lateral bores. Moving knots down each lip unbalance those bores.
fn impulse(p:vec2f)->vec3f {
  let t=u.time;
  var force=vec2f(0.);
  var air=0.;
  // Before the roof opens there's only a gentle cross-current over
  // the submerged ports. A few millimetres of lap under the coping
  // keep the long skylight reflection alive on a stationary visit.
  if(u.impact<1. && abs(p.x)>5.9 && basin(p)){
    let dz=min(min(abs(p.y+2.),abs(p.y+6.)),min(abs(p.y+16.),abs(p.y+23.)));
    let delta=vec2f(abs(p.x)-7.15,dz);
    let inlet=exp(-6.*dot(delta,delta))*(1.-u.impact);
    let pressure=.125+.076*sin(4.12*t+p.y)+.042*sin(6.2*t-p.x);
    force.x-=sign(p.x)*inlet*pressure;
  }
  let a=p+vec2f(3.,17.);
  if(u.impact>0. && abs(a.x)<3.8 && abs(a.y)<2.8){
    let knot=sin(3.7*t+2.8*a.x+.65*sin(5.1*a.x-8.*t));
    let line=a.y-.24*knot-.2*sin(4.15*t+.92*a.x);
    let jet=vec2f(max(0.,abs(a.x)-1.56),line);
    let core=exp(-dot(jet,jet)*1.82);
    let hammer=exp(-5.1*(u.age-2.47)*(u.age-2.47));
    let roll=.6*sin(4.31*t+.62*a.x)+.4*sin(6.73*t-.88*a.x);
    let power=core*u.impact*(1.08+roll+.35*knot+2.4*hammer);
    force+=vec2f(3.2*a.x+6.1*knot,26.*line+3.)*power;
    air+=core*u.impact*(10.+4.*knot);
  }
  // Later breaches drain their headers onto the east and west lanes.
  // The pressure pulse reaches the surface with the end of the jet.
  if(u.age>6.97 && basin(p)){
    let side=p.x>0.;
    let q=p-select(vec2f(-4.64,-5.73),vec2f(2.21,-20.48),side);
    if(abs(q.x)<2. && abs(q.y)<1.45){
      let onset=select(12.81,6.97,side);
      let phase=select(1.33*t+4.12,1.63*t+1.44,side);
      let head=.5+.36*sin(phase)+.24*sin(2.48*phase+.34*q.x);
      let knot=sin(3.7*t+2.8*q.x+.65*sin(5.1*q.x-8.*t));
      let line=q.y-.24*knot-.2*sin(4.15*t+.92*q.x);
      let footprint=select(vec2f(q.x,line),vec2f(q.y,q.x-.27*knot),side);
      let dx=max(0.,abs(footprint.x)-.56);
      let core=exp(-3.3*dx*dx-4.7*footprint.y*footprint.y);
      let power=core*smoothstep(onset,onset+.41,u.age)*(.22+.78*smoothstep(.15,.8,head));
      let kick=vec2f(footprint.x*9.+2.3*knot,19.*footprint.y+2.1);
      force+=select(kick,kick.yx,side)*power;
      air+=power*(6.4+1.2*knot);
    }
  }
  let b=p+vec2f(-6.5,16.8);
  if(u.age>3.9 && abs(b.x)<1.9 && abs(b.y)<3.){
    let knot=sin(5.34*t-3.63*b.y);
    let line=b.x+.21*knot+.11*sin(12.7*t+b.y);
    let jet=vec2f(line,max(0.,abs(b.y)-1.39));
    let core=exp(-dot(jet,jet)*4.)*smoothstep(3.9,5.3,u.age);
    force+=core*vec2f(12.*line-3.9,2.1*b.y+3.7*knot)*(1.+.51*sin(6.67*t+b.y));
    air+=core*6.;
  }
  let c=p+vec2f(1.,10.5);
  if(u.age>6.42 && abs(c.x)<1.8 && abs(c.y)<2.7){
    let line=c.x+.16*sin(6.37*t+4.1*c.y);
    let jet=vec2f(line,max(0.,abs(c.y)-1.22));
    let core=exp(-5.*dot(jet,jet))*smoothstep(6.42,7.75,u.age);
    force+=core*vec2f(-2.65+4.*line,1.35*c.y)*(1.+.55*sin(6.73*t-c.y));
    air+=core*5.;
  }
  let offset=p-u.eye;
  if(dot(offset,offset)<1.6 && u.eyeY<2.1){
    let deep=basin(p);
    let splash=max(0.,-u.speedY)*smoothstep(-.36,.62,u.eyeY)*(1.-smoothstep(1.1,1.68,u.eyeY));
    let v=min(length(u.speed),5.);
    let amount=select(.5,1.,deep)*smoothstep(-1.5,-.16,u.eyeY);
    let radius=select(22.,10.,deep);
    let core=exp(-radius*dot(offset,offset))*amount;
    force+=core*(offset*(14.*v+51.*splash)+3.65*u.speed);
    air+=core*(v+1.8*splash);
  }
  // Wind travelling under the broken bay excites crossing gravity
  // wave packets in the long reach between the fall and the blocks.
  // Apply a moving stress, never overwrite the height of a wave:
  // reflected fronts and the player's bow wave superpose naturally.
  let crestAge=u.age-1.72-max(0.,p.y+17.)*.288;
  if(u.storm>0. && crestAge>0. && p.y> -16. && p.y< -2. && basin(p)){
    let fetch=smoothstep(0.,1.4,crestAge)*smoothstep(-16.,-11.,p.y)*(1.-smoothstep(-5.,-2.,p.y));
    let wind=u.storm*(.82+.26*sin(2.41*t-.77*p.x)+.16*sin(.88*t+.3*p.y));
    let swell=sin(dot(p,vec2f(.68,1.68))-5.68*t+.43*sin(.67*p.x-.53*t));
    let crossSea=sin(dot(p,vec2f(-.96,2.16))-7.4*t+.61*sin(.54*p.y-1.64*t));
    force+=wind*fetch*(vec2f(.134,.316)*swell+vec2f(-.139,.261)*crossSea);
  }
  return vec3f(force,air);
}

@compute @workgroup_size(8,8)
fn accelerate(@builtin(global_invocation_id) id:vec3u){
  let size=textureDimensions(src);
  if(any(id.xy>=size)){return;}
  let at=vec2i(id.xy);
  let p=corner+(vec2f(id.xy)+.5)/u.cells;
  // Leave padding outside the arcade untouched. These cells always
  // read as walls in the bed map, so neither face can transmit flux.
  if(p.y>=15. && (p.x< -10.65 || p.x> -5.5 || p.y>19.72)){return;}
  if(u.seed>.5){
    textureStore(dst,at,initial(p));
    return;
  }
  let s=min(at+east,vec2i(size)-1);
  let n=min(at+north,vec2i(size)-1);
  let a=textureLoad(src,at,0);
  let b=textureLoad(src,s,0);
  let c=textureLoad(src,n,0);
  let floorAt=bed(at);
  // The rising volume enters the pool. The deck must wait for the
  // overflow to physically reach it, even as the reference level rises.
  let h=a.x+u.level-select(u.rise,0.,floorAt<0.);
  let floorNext=vec2f(bed(s),bed(n));
  let nextH=vec2f(b.x,c.x)+u.level-select(vec2f(u.rise),vec2f(0.),floorNext<vec2f(0.));
  let sill=max(vec2f(floorAt),floorNext);
  let wet=max(vec2f(h),nextH)>sill;
  if(!any(wet)){
    textureStore(dst,at,vec4f(h-u.level,0.,0.,0.));
    return;
  }

  // Backtrace the momentum, with more drag in the thin sheet on tile.
  let uv=(p-corner-a.yz*u.dt)/span;
  let upstream=textureSampleLevel(src,linearEdge,uv,0.);
  let pressure=(max(vec2f(h),sill)-max(nextH,sill))*gravity*u.cells;
  let drive=impulse(p);
  let drag=select(.083,.57,floorAt>=0.)+.18*length(a.yz);
  let fill=smoothstep(-.435,-.094,a.x);
  let speed=upstream.yz/(1.+u.dt*drag)+u.dt*(pressure+drive.xy*fill);
  let flow=select(vec2f(0.),clamp(speed,vec2f(-2.6),vec2f(2.6)),wet & (id.xy+1u<size));
  textureStore(dst,at,vec4f(h-u.level,flow,min(1.,a.w+u.dt*drive.z)));
}

// Upwind the mobile water thickness only, clipping on the higher sill
// of the two cells. A dry face can admit a surge but cannot pull a vacuum.
fn discharge(v:f32,lo:f32,hi:f32,sill:f32)->f32 {
  return v*max(0.,select(hi,lo,v>0.)-sill);
}

@compute @workgroup_size(8,8)
fn transport(@builtin(global_invocation_id) id:vec3u){
  let size=textureDimensions(src);
  if(any(id.xy>=size)){return;}
  let at=vec2i(id.xy);
  let p=corner+(vec2f(id.xy)+.5)/u.cells;
  if(p.y>=15. && (p.x< -10.65 || p.x> -5.5 || p.y>19.72)){return;}
  let here=textureLoad(src,at,0);
  let end=vec2i(size)-1;
  let left=max(at-east,vec2i(0));
  let down=max(at-north,vec2i(0));
  let right=min(at+east,end);
  let up=min(at+north,end);
  var l=textureLoad(src,left,0);
  if(id.x==0u){l.y=0.;}
  var d=textureLoad(src,down,0);
  if(id.y==0u){d.z=0.;}
  let base=bed(at);
  let h=here.x+u.level;
  // Most of the expanded concourse stays dry until the bore arrives.
  // Skip transport there only if no face can deliver water this step.
  if(h<=base && l.y<=0. && d.z<=0. && all(here.yz>=vec2f(0.))){
    textureStore(dst,at,vec4f(max(here.x,min(-.003-u.level,0.)),0.,0.,0.));
    return;
  }
  let r=textureLoad(src,right,0);
  let t=textureLoad(src,up,0);
  let flows=vec2f(
    discharge(l.y,l.x+u.level,h,max(base,bed(left)))-
    discharge(here.y,h,r.x+u.level,max(base,bed(right))),
    discharge(d.z,d.x+u.level,h,max(base,bed(down)))-
    discharge(here.z,h,t.x+u.level,max(base,bed(up))));
  let influx=(flows.x+flows.y)*u.cells;
  let depth=max(0.,h-base);
  let coverage=smoothstep(.002,.052,depth);
  let center=.5*(here.yz+vec2f(l.y,d.z));
  let uv=(p-corner-center*u.dt)/span;
  let foam=textureSampleLevel(src,linearEdge,uv,0.).w;

  // Air is trapped where the advancing wave face steepens or a thin
  // bore meets still water. The trapped air then moves with the flow.
  let slope=.5*u.cells*length(vec2f(l.x-r.x,d.x-t.x));
  let crest=smoothstep(.19,.61,slope)*smoothstep(.16,1.9,influx);
  let wash=smoothstep(.29,1.13,length(center))*(1.-smoothstep(.075,.23,depth));
  let white=4.7*crest+wash*3.5;
  let bubbles=(foam+white*u.dt)/(1.+u.dt*(white+.79));
  // Sparse impacts create spreading rings. The optical pass adds the
  // millimetre capillaries invisible at this spacing.
  let rain=precipitation(p,id.xy)*coverage;
  let deep=base<0.;
  // The arcade has no source of its own. Admit only actual discharge
  // over the lip and bleed the last row into the transverse grille.
  let relax=select(select(.09,.145,deep),0.,p.y>=15.);
  let drain=select(0.,min(depth*.7,24.*u.dt*depth),p.y>=19.37);
  let deviation=(here.x+influx*u.dt+rain-drain)/(1.+u.dt*relax*coverage);
  let floorLimit=select(min(-.003-u.level,0.),max(-.56,base+.04-u.level),deep);
  let edge=vec2f(7.5,12.5)-abs(p+vec2f(0.,12.5));
  let headroom=select(.058+.562*smoothstep(.05,.86,min(edge.x,edge.y)),.62,u.age>1.72);
  let height=clamp(deviation,floorLimit,headroom);
  textureStore(dst,at,vec4f(height,here.yz,clamp(bubbles*coverage,0.,1.)));
}
`,m=`// A vertical, tiled patch. In the transport pair the four components are
// thickness in millimetres, down and right speeds in m/s, and air content.
// All outgoing mass and momentum are received by the adjacent cell.
struct Weather {
  time:f32,
  dt:f32,
  cells:f32,
  rain:f32,
}

@group(0) @binding(0) var<uniform> u:Weather;
@group(0) @binding(1) var src:texture_2d<f32>;
@group(0) @binding(2) var dst:texture_storage_2d<rgba16float,write>;

fn noise(at:vec2u,key:u32)->f32 {
  var k=at.x*1597334677u+at.y*3812015801u+key*747796405u;
  k=(k^(k>>16u))*2246822519u;
  return f32(k^(k>>13u))*2.32830644e-10;
}

// Machined glass has both preferential wetting paths and local
// imperfections. Integer spatial harmonics carry the grooves through
// the repeat boundary. Across the groove the wetting force changes sign.
fn tracks(uv:vec2f)->vec2f {
  let a=uv*6.2831853;
  let bend=1.64*sin(3.*a.x+2.*a.y)+.65*sin(2.*a.x-7.*a.y);
  let p=22.*a.x+bend+.19*sin(13.*a.x+18.*a.y);
  let q=39.*a.x+1.3*bend+.73*sin(5.*a.x-3.*a.y);
  return .68*vec2f(cos(p),-sin(p))+.32*vec2f(cos(q),-sin(q));
}

// The warm start seeds partly drained channels and separate beads.
// A camera seek therefore has running water in the very first frame.
fn seed(at:vec2u,uv:vec2f,track:vec2f)->vec4f {
  if(u.rain<=0.){return vec4f(0.);}
  let r=noise(at,u32(u.time*37.));
  let a=uv*6.2831853;
  let front=.5+.5*sin(7.*a.y+5.*a.x+4.7*u.time+.73*sin(19.*a.x));
  let path=smoothstep(.04,.92,track.x);
  let run=path*(.28+.71*front);
  let bead=smoothstep(.898,1.,r);
  let h=u.rain*(.023+.045*r+.51*run+.42*bead);
  let down=.48*smoothstep(.09,.62,h);
  return vec4f(h,down,track.y*.17*down,.23*bead*u.rain);
}

fn freeWater(h:f32)->f32 {
  // A moving drop leaves a thin adherent trace. The next drop merges
  // with this residue and releases earlier than it would on clean glass.
  return max(h-.042,0.);
}

@compute @workgroup_size(8,8)
fn advance(@builtin(global_invocation_id) id:vec3u){
  let at=vec2i(id.xy);
  let size=vec2i(textureDimensions(src));
  let uv=(vec2f(at)+.5)/vec2f(size);
  let track=tracks(uv);
  if(u.dt==0.){
    textureStore(dst,at,seed(id.xy,uv,track));
    return;
  }
  let a=textureLoad(src,at,0);
  let l=textureLoad(src,vec2i(select(at.x-1,size.x-1,at.x==0),at.y),0);
  let r=textureLoad(src,vec2i(select(at.x+1,0,at.x+1==size.x),at.y),0);
  let b=textureLoad(src,vec2i(at.x,select(at.y+1,0,at.y+1==size.y)),0);
  let dt=u.dt;
  let ratio=dt*u.cells;

  // Donor-cell flux, including the lateral amount sent to the next
  // channel. At 160 cells/m dt<=.01 s and down+|side|<=.60 m/s.
  let keep=a.x-freeWater(a.x)*(a.y+abs(a.z))*ratio;
  let above=freeWater(b.x)*b.y*ratio;
  let left=freeWater(l.x)*max(0.,l.z)*ratio;
  let right=freeWater(r.x)*max(0.,-r.z)*ratio;
  let volume=keep+above+left+right;
  let momentum=a.yzw*keep+b.yzw*above+l.yzw*left+r.yzw*right;
  // Sparse stochastic impacts. A coarse cell catches more rain but each
  // hit is shallower. Bursts of rain move sideways across the barrel.
  let gust=.8+.2*sin(12.56637*uv.x-2.59*u.time+sin(18.84956*uv.y));
  let resolution=160./u.cells;
  let rate=dt*u.rain*resolution*gust*.36;
  let hit=noise(id.xy,u32(u.time*1703.));
  let incoming=max(1.-hit/max(.000001,rate),0.);
  let drop=incoming*(.16+.82*incoming)/resolution;
  // The finite glass surface drains out of the repeating tile through
  // its seals. Use a continuous loss to avoid a repeating horizontal seam.
  let h=min(3.2,(volume+drop)/(1.+dt*(.24+.49*a.y+.09*volume)));
  let mixed=momentum/max(.00001,volume+drop);
  let grip=.19+.104*noise(id.xy,43u)-.102*track.x;
  let released=smoothstep(grip-.21*max(0.,mixed.x),grip+.29,h);
  let terminal=.51*released;
  let down=mix(mixed.x,terminal,dt*select(16.,9.,terminal>mixed.x));

  // Small capillary pressure gradients draw adjacent streams into one
  // another. The head has no steady speed until weight exceeds pinning.
  let pull=clamp((r.x-l.x)*1.6,-1.,1.);
  let turn=clamp(track.y+.64*pull+.07*sin(18.84956*uv.y+u.time),-1.,1.);
  let side=mix(mixed.y,.17*down*turn,dt*19.);
  let collision=above*smoothstep(.07,.41,a.x)*max(0.,b.y-a.y);
  let bubbles=(mixed.z+1.16*drop+2.9*collision)/(1.+dt*7.4);
  textureStore(dst,at,vec4f(h,down,side,min(1.,bubbles)));
}

// Single linearly filtered lookup for glass shading. The +V neighbour
// is uphill, so a thickening film downhill produces a positive Y normal.
@compute @workgroup_size(8,8)
fn publish(@builtin(global_invocation_id) id:vec3u){
  let at=vec2i(id.xy);
  let size=vec2i(textureDimensions(src));
  let a=textureLoad(src,at,0);
  let l=textureLoad(src,vec2i(select(at.x-1,size.x-1,at.x==0),at.y),0);
  let r=textureLoad(src,vec2i(select(at.x+1,0,at.x+1==size.x),at.y),0);
  let b=textureLoad(src,vec2i(at.x,select(at.y+1,0,at.y+1==size.y)),0);
  let d=textureLoad(src,vec2i(at.x,select(at.y-1,size.y-1,at.y==0)),0);
  // Recover the high curvature of a moving contact line at distances
  // below the cell spacing. The optical pass supplies finer stationary beads.
  let slope=vec2f(l.x-r.x,d.x-b.x)*(.574+.001*u.cells);
  let normal=slope*inverseSqrt(1.+dot(slope,slope));
  let thickness=1.-exp(-1.57*max(0.,a.x-.009));
  let head=smoothstep(.07,.34,a.y)*smoothstep(.038,.4,a.x-d.x);
  let glint=min(1.,a.w+.42*head+.26*abs(a.y-b.y));
  textureStore(dst,at,vec4f(normal,thickness,glint));
}

// The vertical atlas above describes *how* water runs. Which panes can
// actually get wet is a different problem. Resolve the base, spray height,
// deposited fraction and running fraction of each sill once per frame.
struct Feed {
  weather:Weather,
  age:f32,
  level:f32,
  seconds:f32,
  pad:f32,
  jets:array<vec4f,4>,
}
@group(0) @binding(3) var<uniform> feed:Feed;
@group(0) @binding(4) var flood:texture_2d<f32>;
@group(0) @binding(5) var gallery:texture_2d<f32>;
@group(0) @binding(6) var<storage,read_write> residue:array<vec4f>;
@group(0) @binding(7) var wetEdge:texture_storage_2d<rgba16float,write>;

fn upperFlow(x:f32,z:f32)->vec4f{
  let uv=(vec2f(x,z)-vec2f(10.5,-27.))/vec2f(6.,24.);
  return textureLoad(gallery,vec2i(uv*vec2f(textureDimensions(gallery))),0);
}

// Only the incident normal velocity can be turned into pressure head at
// the wall. Water flowing along it contributes to spray, not a high runup.
fn runup(flow:vec4f,normal:vec2f)->vec4f{
  let depth=max(0.,flow.x);
  let wet=smoothstep(.001,.026,depth);
  let speed=max(0.,dot(flow.yz,normal));
  let air=min(1.,.65*flow.w+.31*length(flow.yz));
  let head=depth+wet*min(.39,.67*speed*speed/19.62);
  let reaching=head+wet*(.081+.39*air);
  return vec4f(head,reaching,wet*(.36+.56*air),wet*(.24+.6*air));
}

fn deckSill(row:u32,along:f32)->vec4f{
  let face=select(1.,-1.,row==1u||row==2u);
  let normal=select(vec2f(0.,face),vec2f(face,0.),row<2u);
  let chart=select(vec2f(along,.5+.491*face),vec2f(.5+.487*face,along),row<2u);
  // Window UVs still describe the 61 m mall. The final 5 m of the
  // hydraulic texture are a separate room beyond the south facade.
  let cells=f32(textureDimensions(flood).x)/41.;
  let flow=textureLoad(flood,vec2i(chart*vec2f(41.,61.)*cells),0);
  return runup(vec4f(feed.level+flow.x,flow.yzw),normal);
}

fn counterSill(z:f32)->vec4f{
  // The gallery solver's last open strip sits in front of the shop plinth.
  let sill=runup(upperFlow(15.78,z),vec2f(1.,0.));
  // Beyond the core of each downspout splash only fine spray reaches
  // the glass. Delay even that spray by its flight from the tile impact.
  var mist=0.;
  for(var i=0u;i<4u;i++){
    let jet=feed.jets[i];
    let travel=max(0.,distance(vec2f(16.5,z),jet.xy)-jet.w);
    let arrival=feed.age-jet.z-travel/4.4;
    let spread=(1.-smoothstep(.6,3.12,travel))*smoothstep(0.,.67,arrival);
    mist=max(mist,.49*spread);
  }
  return max(sill,vec4f(0.,.87*smoothstep(.01,.19,mist),mist,0.));
}

fn scupper(z:f32,center:f32,width:f32)->f32{
  return 1.-smoothstep(width*.71,width+.43,abs(z-center));
}
fn railSill(z:f32,top:bool)->vec4f{
  if(top){
    let main=scupper(z,-16.8,1.8)*smoothstep(1.3,2.75,feed.age);
    let drains=max(scupper(z,-23.52,.44),scupper(z,-21.1,.71))*smoothstep(5.9,7.35,feed.age);
    let spray=max(main,drains);
    return spray*vec4f(.079,.68,.93,.71);
  }
  let flow=upperFlow(10.62,z);
  let edge=runup(flow,vec2f(-1.,0.));
  // At the lower service gaps a curtain passes *under* the panel.
  let outlets=max(max(scupper(z,-21.1,.61),scupper(z,-23.5,.39)),scupper(z,-6.2,.57));
  let blown=outlets*smoothstep(5.,5.42,feed.age)*smoothstep(.001,.029,flow.x);
  return max(edge,blown*vec4f(.052,.64,.86,.69));
}

fn flightSill(x:f32,lane:f32)->vec4f{
  // Same inverse celerity and origin as the descending tread sheet.
  let dx=max(0.,10.56-x);
  let delay=.245*dx+.518*(1.-exp(-.75*dx));
  let flow=upperFlow(10.56,lane);
  let flux=flow.x*max(.34,-flow.y);
  let discharge=smoothstep(.001,.015,flow.x)*(.32+.68*smoothstep(.001,.062,flux));
  let bore=discharge*smoothstep(3.05,3.41,feed.age-delay);
  let steps=smoothstep(.86,1.73,dx)*(1.-smoothstep(10.34,11.36,dx));
  let riser=fract((dx-1.228)/.368);
  let kick=steps*(.61+.39*smoothstep(.32,.85,riser));
  let spray=bore*(.33+.64*kick);
  return vec4f(.16,.36+.54*kick,spray,spray*.78);
}

@compute @workgroup_size(64,1)
fn sills(@builtin(global_invocation_id) id:vec3u){
  let width=textureDimensions(wetEdge).x;
  let along=(f32(id.x)+.5)/f32(width);
  let z=24.*along-27.;
  let row=id.y;
  var water=vec4f(0.);
  if(row<4u){water=deckSill(row,along);}
  else if(row==4u){water=counterSill(z);}
  else if(row<=6u){water=railSill(z,row==6u);}
  else{water=flightSill(11.56*along-1.,select(-11.4,-9.6,row==8u));}
  let index=row*width+id.x;
  if(feed.seconds>0.){
    // Sills drain quickly. Pinned beads stay put for several seconds.
    let decay=exp(-feed.seconds*vec4f(4.7,.17,.096,1.35));
    water=max(water,residue[index]*decay);
  }
  residue[index]=water;
  textureStore(wetEdge,vec2i(id.xy),water);
}
`,x=`// One finite volume per surface cell. State = millimetres of water,
// downhill velocity, velocity in +z (both m/s), entrained air.
struct Weather {
  time:f32,
  dt:f32,
  rain:f32,
  age:f32,
  cell:vec2f,
  ridge:f32,
  span:f32,
  onset:vec4f,
}

@group(0) @binding(0) var<uniform> u:Weather;
@group(0) @binding(1) var src:texture_2d<f32>;
@group(0) @binding(2) var dst:texture_storage_2d<rgba16float,write>;
@group(0) @binding(3) var glass:texture_2d<u32>;

fn noise(at:vec2u,key:u32)->f32 {
  var k=at.x*1597334677u+at.y*3812015801u+key*747796405u;
  k=(k^(k>>16u))*2246822519u;
  return f32(k^(k>>13u))*2.32830644e-10;
}

fn openPane(tick:u32)->bool {
  return tick!=0u && u.age>=u.onset[tick>>8u]+f32(tick&255u)/255.;
}

fn neighbour(at:vec2i,size:vec2i)->vec4f {
  if(any(at<vec2i(0))||any(at>=size)){return vec4f(0.);}
  // On a frame of fracture, discard even the outgoing water left in
  // the previous step. Once broken, the stored state is always dry.
  if(u.age>=u.onset.y && u.age<u.onset.w+1. && openPane(textureLoad(glass,at,0).y)){
    return vec4f(0.);
  }
  return textureLoad(src,at,0);
}

// A wet capture may seek directly into the storm. Initialise a gravity
// profile with stronger streams towards the eaves. Repeated dry frames
// never reach this dispatch.
fn seed(at:vec2u,p:vec2f,slope:f32,steer:f32,grip:f32)->vec4f {
  let run=abs(p.y-u.ridge);
  let pulse=sin(3.2*run-3.6*u.time+.96*sin(3.04*p.x));
  // A broken panel interrupts its catchment. On a late seek, infer
  // the nearest upstream break from the same physical pane map.
  var catchment=1.;
  let walk=select(-1.,1.,p.y>=u.ridge);
  for(var i=1;i<=24;i++){
    let delta=.74*f32(i);
    if(delta>=run){break;}
    let behind=vec2i(i32(at.x),i32((p.y-walk*delta)/u.cell.y));
    let tick=textureLoad(glass,behind,0).y;
    if(openPane(tick)){
      let age=u.age-u.onset[tick>>8u]-f32(tick&255u)/255.;
      let drained=smoothstep(.0,.85,age-delta*.67);
      catchment=mix(1.,.29+.71*delta/run,drained);
      break;
    }
  }
  let amount=u.rain*u.rain*(.57+.43*smoothstep(1.,7.,u.age))*catchment;
  let bead=.14*noise(at,u32(max(0.,u.time)*31.));
  let lane=smoothstep(.0,.91,1.75-3.*grip);
  let h=amount*(.093+bead+lane*(1.08+.21*pulse));
  let down=1.94*sqrt(slope)*smoothstep(.06,.53,h);
  return vec4f(h,down,.095*steer*down,amount*bead);
}

// The adherent film stays on the pane behind each moving head.
fn mobile(h:f32)->f32 {
  return max(h-.038,0.);
}

@compute @workgroup_size(8,8)
fn advance(@builtin(global_invocation_id) id:vec3u){
  let at=vec2i(id.xy);
  let size=vec2i(textureDimensions(src));
  let surface=textureLoad(glass,at,0);
  if(u.rain<=0.||openPane(surface.y)){
    textureStore(dst,at,vec4f(0.));
    return;
  }
  let p=(vec2f(at)+.5)*u.cell;
  let slope=f32(surface.x)/65535.;
  let steer=f32(surface.z)/32767.-1.;
  let grip=f32(surface.w)/65535.;
  if(u.dt==0.){
    textureStore(dst,at,seed(id.xy,p,slope,steer,grip));
    return;
  }

  // The crown is a no-through-flow boundary. Net transport is strictly
  // away from it, with free outfall into both gutters. Neither roof end
  // wraps around. dt is bounded by the combined lateral and downhill CFL.
  let fall=vec2i(0,select(-1,1,p.y>=u.ridge));
  let a=textureLoad(src,at,0);
  let l=neighbour(at-vec2i(1,0),size);
  let r=neighbour(at+vec2i(1,0),size);
  let d=neighbour(at+fall,size);
  let b=select(neighbour(at-fall,size),vec4f(0.),abs(p.y-u.ridge)<u.cell.y);
  let dt=u.dt;
  let ratio=dt/u.cell;
  let keep=a.x-mobile(a.x)*(a.y*ratio.y+abs(a.z)*ratio.x);
  let above=mobile(b.x)*b.y*ratio.y;
  let left=mobile(l.x)*max(0.,l.z)*ratio.x;
  let right=mobile(r.x)*max(0.,-r.z)*ratio.x;
  let volume=keep+above+left+right;
  let momentum=a.yzw*keep+b.yzw*above+l.yzw*left+r.yzw*right;

  // Project falling rain onto the sloped pane and add a windward
  // component. A fine continuous supply and sparse clustered impacts
  // share the same mean rainfall at both resolutions.
  let wind=select(.12,.30,p.y<u.ridge);
  let catchment=sqrt(max(0.,1.-slope*slope))+wind*slope;
  let gust=.84+.26*sin(.97*p.x+.51*p.y-u.time*2.3)+.21*sin(.47*p.x-.92*u.time);
  let rain=u.rain*gust*catchment;
  let chance=dt*2.32*rain;
  let random=noise(id.xy,u32(max(0.,u.time)*1703.));
  let hit=max(0.,1.-random/max(.000001,chance));
  let drop=hit*(.014+.098*hit);
  let depth=min(12.,volume+.014*rain*dt+drop);
  let v=momentum/max(.00001,depth);

  // Capillary pinning has hysteresis: moving heads cling less strongly
  // than isolated stationary beads. Pressure accelerates a crest into a
  // shallow patch. Gravity is the projected acceleration on this facet.
  let threshold=.037+.26*grip+.043*(1.-slope);
  let released=smoothstep(threshold,threshold+.115,depth+.147*v.x);
  let pressure=.001*(a.x-d.x)/u.cell.y;
  let drive=max(0.,9.81*(slope+pressure))*released;
  let friction=1.08+.27*grip+13.*(1.-released);
  let drag=1.01+.49/(.052+depth);
  let down=min(2.3,(v.x+dt*drive)/(1.+dt*(friction+drag*v.x)));

  // Wet neighbours gather the thinner rivulets. Deep streams spread
  // sideways under pressure, and the seams steer flows along their lips.
  let pull=clamp((r.x-l.x)*(.25/u.cell.x),-1.,1.);
  let weight=.67-.99*smoothstep(.46,1.6,depth);
  let course=clamp(steer+weight*pull,-1.,1.);
  let side=mix(v.y,.139*down*course,dt*10.8);
  let collision=above*max(0.,b.y-a.y)*smoothstep(.06,.47,a.x);
  let air=min(1.,(v.z+2.71*drop+.93*collision)/(1.+4.1*dt));
  textureStore(dst,at,vec4f(depth,down,side,air));
}

// Resolve the updated field only once per frame. Keep the normal basis
// continuous across the crown. G is along increasing arc, never folded.
@compute @workgroup_size(8,8)
fn publish(@builtin(global_invocation_id) id:vec3u){
  let at=vec2i(id.xy);
  let size=vec2i(textureDimensions(src));
  let a=textureLoad(src,at,0);
  if(a.x<=0.){
    textureStore(dst,at,vec4f(0.));
    return;
  }
  let l=textureLoad(src,max(at-vec2i(1,0),vec2i(0)),0);
  let r=textureLoad(src,min(at+vec2i(1,0),size-1),0);
  let b=textureLoad(src,max(at-vec2i(0,1),vec2i(0)),0);
  let d=textureLoad(src,min(at+vec2i(0,1),size-1),0);
  let bevel=f32(textureLoad(glass,at,0).w)/65535.;
  // Subcell menisci concentrate the slope on a narrow portion of the
  // cell. Reconstruct their optical contribution before normalisation.
  let slope=vec2f(l.x-r.x,b.x-d.x)*(.079/u.cell);
  let normal=slope*inverseSqrt(1.+dot(slope,slope));
  let depth=1.-exp(-1.15*a.x);
  let moving=smoothstep(.08,1.35,a.y);
  let nose=select(a.x-b.x,a.x-d.x,(f32(at.y)+.5)*u.cell.y>=u.ridge);
  let crest=moving*smoothstep(.03,.48,nose);
  let glint=min(1.,a.w+.56*crest+(.49+.19*bevel)*length(normal)*moving);
  textureStore(dst,at,vec4f(normal,depth,glint));
}
`,g=`// Water on the east promenade. Components are h (m), velocity (m/s),
// and entrained air. Integrate the flux of volume, momentum and air
// across each shared face. Closed cells reflect the normal component.
// The openings at the west edge connect to the actual step combs and
// gaps under the rail. Water inside a shop cannot feed the stair.
struct Params {
  time:f32, age:f32, dt:f32, dx:f32,
  eye:vec2f, drift:vec2f,
  holes:array<vec4f,4>
}
@group(0) @binding(0) var<uniform> u:Params;
@group(0) @binding(1) var src:texture_2d<f32>;
@group(0) @binding(2) var dst:texture_storage_2d<rgba16float,write>;
@group(0) @binding(3) var grate:texture_2d<u32>;

fn mass(v:vec4f)->vec4f {
  return v.x*vec4f(1.,v.yzw);
}
fn face(a:vec4f,b:vec4f,n:vec2f,c:f32)->vec4f {
  let va=dot(a.yz,n);
  let vb=dot(b.yz,n);
  let s=max(abs(va)+c,abs(vb)+sqrt(9.81*b.x));
  // Local Lax-Friedrichs flux, directed out of a. Symmetric pressure
  // ensures a stationary pool on a level floor remains stationary.
  let force=2.4525*(a.x*a.x+b.x*b.x);
  return .5*(mass(a)*(va+s)+mass(b)*(vb-s))+vec4f(0.,force*n,0.);
}

fn cell(p:vec2i,delta:vec2i,a:vec4f)->vec4f {
  let q=p+delta;
  let sz=vec2i(textureDimensions(src));
  let outside=any(q<vec2i(0))||any(q>=sz);
  if(!outside && textureLoad(grate,q,0).x==0u){return textureLoad(src,q,0);}
  if(outside&&textureLoad(grate,p,0).y>0u){return vec4f(0.);}
  return a*vec4f(1.,1.-2.*abs(vec2f(delta)),1.);
}

// A direct select into a late storm has no upstream history. Seed
// each jet's footprint at its age, then let the same solver evolve.
fn initial(p:vec2f)->vec4f{
  var h=0.;
  var speed=0.;
  var air=0.;
  for(var i=0u;i<4u;i++){
    let source=u.holes[i];
    let v=source.xy-p;
    let reach=length(v*vec2f(select(2.3,.55,v.x>=0.),1.22));
    let head=smoothstep(0.,1.,u.age-source.z-reach);
    let radius=source.w*(1.3+.49*max(0.,v.x));
    let dist=v.y/radius;
    let amount=.068*source.w*head*exp(-.79*dist*dist+min(0.,v.x*2.4));
    h+=amount;
    speed+=amount*smoothstep(-.4,.89,v.x)*(1.42+.38*sin(p.y*6.8));
    air+=head*exp(-3.1*dot(v,v));
  }
  return vec4f(h,-speed/max(.0001,h),0.,air);
}

@compute @workgroup_size(8,8)
fn flow(@builtin(global_invocation_id) tid:vec3u){
  let at=vec2i(tid.xy);
  let p=vec2f(10.5,-27.)+(vec2f(at)+.5)*u.dx;
  let bed=textureLoad(grate,at,0);
  if(bed.x>0u||u.age<.68){
    textureStore(dst,at,vec4f(0.));
    return;
  }
  if(u.dt==0.){
    textureStore(dst,at,initial(p));
    return;
  }
  let o=textureLoad(src,at,0);
  let l=cell(at,vec2i(-1,0),o);
  let r=cell(at,vec2i(1,0),o);
  let b=cell(at,vec2i(0,-1),o);
  let d=cell(at,vec2i(0,1),o);
  let c=sqrt(9.81*o.x);
  let div=face(o,l,vec2f(-1,0),c)+face(o,r,vec2f(1,0),c)
    +face(o,b,vec2f(0,-1),c)+face(o,d,vec2f(0,1),c);
  var conserved=mass(o)-u.dt/u.dx*div;
  var churn=0.;
  if(bed.z!=0u){
    let i=bed.z-1u;
    let k=u.holes[i];
    let t=u.age-k.z;
    let delta=p-k.xy;
    let sigma=k.w*.49;
    let jet=(.076+.64*k.w)*smoothstep(0.,.73,t);
    let pulse=1.+.21*sin(4.34*t+p.y)+.14*sin(9.72*t)+.075*sin(22.56*t+p.x*11.);
    let spot=exp(-dot(delta,delta)/(.85*sigma*sigma));
    let rate=jet*pulse*spot/(2.67*sigma*sigma);
    let radial=delta*inverseSqrt(.003+dot(delta,delta));
    let kick=vec2f(-1.55,.15*sin(9.*t+7.32*p.x))+1.3*radial;
    conserved+=rate*u.dt*vec4f(1.,kick,.94);
    churn=spot*jet*7.;
  }
  if(conserved.x<.000015){
    textureStore(dst,at,vec4f(0.));return;
  }
  let h=min(.175,conserved.x);
  let v=conserved.yz/conserved.x;
  let lane=select(1.,-1.,p.y< -10.5);
  let comb=1.-smoothstep(.0,1.1,p.x-10.5);
  let rush=smoothstep(.002,.033,h);
  // Shallow crossfall, head accelerating at a lip, and lateral
  // steering at the diverter in the middle of the two combs.
  var slope=vec2f(-.35-.22*rush,0.);
  if(abs(p.y+10.5)<1.74){
    slope.y-=comb*clamp(2.6*(p.y+10.5-.9*lane),-1.7,1.7);
  }
  if(bed.y!=0u){slope.x-=comb*select(1.45,3.32,bed.y==2u);}
  let shoe=p-u.eye;
  let wake=exp(-42.*dot(shoe,shoe))*min(1.,length(u.drift)*.67);
  slope+=wake*(13.*shoe+2.2*u.drift);
  // Keep water from piling up against a closed end of the slab.
  // A continuous narrow slot drains the back and side thresholds.
  let channel=f32(bed.w)/255.;
  let drag=.134+.03/(h+.009)+.078*length(v);
  var velocity=(v+u.dt*slope)/(1.+u.dt*drag);
  let limit=max(1.,(abs(velocity.x)+abs(velocity.y))/3.);
  velocity*=smoothstep(.00015,.0022,h)/limit;
  let breaking=max(0.,(l.y-r.y)+(b.z-d.z));
  let air=conserved.w/conserved.x;
  let froth=clamp((air+u.dt*(churn+1.4*wake+1.8*breaking*rush))/(1.+1.88*u.dt),0.,1.);
  let depth=max(0.,h-u.dt*(.000047+channel*min(.149,h*4.81)));
  textureStore(dst,at,vec4f(depth,velocity,froth));
}
`,y=`struct Cargo {
  home:vec4f, // centre, angle, clearance
  props:vec4f, // drag, draft, wheel radius, flutter
  pose:vec4f,
  speed:vec4f
}
@group(0) @binding(0) var<uniform> tick:vec4f;
@group(0) @binding(1) var<storage,read_write> cargo:array<Cargo>;
@group(0) @binding(2) var<storage,read> walls:array<vec4f>;
@group(0) @binding(3) var water:texture_2d<f32>;
@group(0) @binding(4) var motion:texture_storage_2d<rgba16float,write>;

fn current(p:vec2f)->vec4f{
  let n=vec2f(textureDimensions(water));
  let at=clamp((p-vec2f(10.5,-27.))/vec2f(6.,24.)*n-.5,vec2f(0.),n-1.001);
  let a=vec2i(at);
  let f=fract(at);
  return mix(mix(textureLoad(water,a,0),textureLoad(water,a+vec2i(1,0),0),f.x),
             mix(textureLoad(water,a+vec2i(0,1),0),textureLoad(water,a+vec2i(1,1),0),f.x),f.y);
}

@compute @workgroup_size(8)
fn advance(@builtin(global_invocation_id) id:vec3u){
  let k=id.x;
  if(k>=arrayLength(&cargo)){return;}
  let reset=tick.z>.5||tick.x<.68;
  let home=cargo[k].home;
  let prop=cargo[k].props;
  var pose=select(cargo[k].pose,vec4f(home.xyz,0.),reset);
  var speed=select(cargo[k].speed,vec4f(0.),reset);
  // A seek into the storm has no past flow. Reconstruct a short path in
  // the seeded field. Ordinary visits use only the latest measured flow.
  let elapsed=select(tick.y,clamp(tick.x-1.9,0.,3.),reset);
  let steps=u32(ceil(elapsed*24.));
  let dt=elapsed/max(1.,f32(steps));
  for(var j=0u;j<steps;j++){
    let at=pose.xy;
    let v=current(at);
    let wet=smoothstep(.27*prop.y,prop.y+.002,v.x);
    if(wet==0.&&length(speed.xy)<.0003){break;}
    let arm=vec2f(cos(pose.z),sin(pose.z));
    let side=vec2f(-arm.y,arm.x);
    let dv=current(at+home.w*arm).yz-current(at-home.w*arm).yz;
    let curl=clamp(.43*dot(side,dv)/home.w,-4.,4.);
    let slip=wet*mix(.79,.98,prop.w);
    let drift=mix(speed.xy,v.yz*slip,1.-exp(-dt*(prop.x+19.*(1.-wet))));
    let turn=curl+.51*dot(side,drift)+v.w*.46*sin(13.*tick.x+f32(k));
    var omega=mix(speed.z,turn*wet,1.-exp(-dt*4.9));
    var p=at+drift*dt;
    let r=home.w;
    // The stainless lip of the top comb and the coping below the rail
    // trap sheets. The narrow mouths of the scuppers pass water only.
    let lip=select(10.73,10.588,abs(p.y+10.5)<1.76);
    p=clamp(p,vec2f(lip,-26.93)+r,vec2f(16.21,-3.01)-r);
    for(var i=0u;i<arrayLength(&walls);i++){
      let b=walls[i];
      let d=p-b.xy;
      let inset=b.zw+vec2f(r)-abs(d);
      if(min(inset.x,inset.y)>0.){
        if(inset.x<inset.y){p.x+=sign(d.x)*inset.x;}
        else{p.y+=sign(d.y)*inset.y;}
      }
    }
    let landed=(p-at)/dt;
    let hit=length(landed-drift);
    omega=omega/(1.+2.8*hit);
    var roll=pose.w;
    if(prop.z>0.){
      roll-=dot(p-at,arm)/prop.z;
    }
    pose=vec4f(p,pose.z+dt*omega,roll);
    speed=vec4f(landed,omega,0.);
  }
  pose.z=fract(pose.z/6.283185)*6.283185;
  pose.w=fract(pose.w/6.283185)*6.283185;
  cargo[k].pose=pose;
  cargo[k].speed=speed;
  textureStore(motion,vec2i(i32(k),0),vec4f(pose.xy-home.xy,pose.zw));
}
`,b=[["hydro","Déluge · shallow water",v,"accelerate","transport"],["gallery","Déluge · ruissellement",g,"flow"],["drift","Déluge · objets de la coursive",y,"advance"],["film","Déluge · runoff",m,"advance","publish","sills"],["runoff","Déluge · vault runoff",x,"advance","publish"]];async function p(e,t){if(!t)return e;let n;const a=new Promise(r=>{n=r});t.addEventListener("abort",n,{once:!0});try{t.aborted&&n(),await Promise.race([e,a]),t.throwIfAborted()}finally{t.removeEventListener("abort",n)}}async function q(e,t){const n={};let a=performance.now();for(const[r,s,l,...o]of b){t?.throwIfAborted(),t&&performance.now()-a>2&&(await p(f(),t),a=performance.now());const d=e.createShaderModule({label:s,code:l}),i=n[r]={},u=Promise.all(o.map(async c=>{const h={label:s,layout:"auto",compute:{module:d,entryPoint:c}};i[c]=e.createComputePipelineAsync?await e.createComputePipelineAsync(h):e.createComputePipeline(h)}));await p(u,t)}return n}function T(e,t){let n=performance.now();return async function(){if(e&&(performance.now()-n>2&&(await f(),n=performance.now()),e.throwIfAborted(),t.lost))throw Error("Graphics interrupted")}}async function D(e,t,n,a){const r=(n?6:12)*1024*1024,s=new Set;let l=performance.now(),o=0;for(const[,d]of t)for(const{geometry:i}of d){if(s.has(i))continue;if(s.add(i),(o>=r||performance.now()-l>2)&&(await p(f(),a),o=0,l=performance.now()),a.throwIfAborted(),e.lost)throw Error("Graphics interrupted");const{owned:u}=e.geometry.prime(i);for(const c of u)o+=c.buffer.size}}function C(e,t,n,a){let r=0;return function(){if(r===2)return!0;const s=e.getRenderTarget(),l=e.autoClear,o=e.autoClearDepth;try{e.autoClear=e.autoClearDepth=!0,r===0?t.render(e):n.prepare()}finally{e.setRenderTarget(s),e.autoClear=l,e.autoClearDepth=o}return++r<2?!1:(a(),!0)}}export{T as assemblyBudget,C as prepareCaptures,q as prepareKernels,D as uploadStreams,p as waitForPipeline};
