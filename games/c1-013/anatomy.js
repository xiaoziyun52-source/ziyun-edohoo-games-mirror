'use strict';
// One set of shared weighted geometry per build. Per-actor skeletons animate independently.
const bodies=[];
function anatomy(style){
 const root=new O(),joints=[],b={},parts=[],offsets={};
 function joint(id,parent,offset,asset){
  const bone=new T.Bone();bone.name=id;bone.position.set(...offset);
  const k=joints.length;bone.userData.index=k;b[id]=bone;joints.push(bone);
  (b[parent]||root).add(bone);
  offsets[id]=(offsets[parent]||vec()).clone().add(bone.position);
  if(asset)parts.push({name:asset,id,parent,p:offset});return bone
 }
 joint('pelvis','',[0,.904,0],'Pelvis.'+style);joint('spine','pelvis',[0,.04,0],'Torso.'+style);
 joint('neck','spine',[0,.469,.024]);joint('skull','neck',[0,.100,.052],'Skull.'+style);
 joint('jaw','skull',[0,.051,.039],'Mandible');
 for(let s of [-1,1]){
  const k=style+'.'+s;
  joint('clavicle'+s,'spine',[s*.068,.424,.017]);
  joint('shoulder'+s,'clavicle'+s,[s*.157,.017,-.017],'Arm.'+k);
  joint('elbow'+s,'shoulder'+s,[0,-.352,0],'Hand.'+k);
  joint('wrist'+s,'elbow'+s,[0,-.25,0]);
  joint('thigh'+s,'pelvis',[s*.106,0,0],'Thigh.'+k);
  joint('knee'+s,'thigh'+s,[0,-.439,0],'Boot.'+k);
  joint('foot'+s,'knee'+s,[0,-.36,0])
 }
 if(!bodies[style]){
  const S=(x,a,c)=>smooth(sat((x-a)/(c-a)));
  const pos=[],norm=[],tint=[],kind=[],index=[],weights=[],skinId=[],support=new Set();
  for(const {name,id} of parts){
   const g=meshes[name],a=g.attributes,k=kind.length,origin=offsets[id];
   for(let i of g.index.array)index.push(i+k);
   // Store the hull contacts for the fall solve. Retain a few extreme vertices per body segment.
   let extrema=new Array(26).fill(-Infinity),ids=new Array(26);
   for(let i=0;i<a.position.count;i+=3){
    let x=a.position.getX(i),y=a.position.getY(i),z=a.position.getZ(i),l=0;
    for(let u=-1;u<=1;u++)for(let v=-1;v<=1;v++)for(let w=-1;w<=1;w++){
     if(!u&&!v&&!w)continue;const d=u*x+v*y+w*z;
     if(d>extrema[l]){extrema[l]=d;ids[l]=i+k}l++
    }
   }
   ids.forEach(id=>support.add(id));
   let s=id.endsWith('-1')?-1:1;
   for(let i=0;i<a.position.count;i++){
    let x=a.position.getX(i),y=a.position.getY(i),z=a.position.getZ(i),t=weights.length,r=1;
    pos.push(x+origin.x,y+origin.y,z+origin.z);
    norm.push(a.normal.getX(i),a.normal.getY(i),a.normal.getZ(i));kind.push(a.kind.getX(i));
    tint.push(a.tint.getX(i),a.tint.getY(i),a.tint.getZ(i));
    function mix(bone,w){if(w<=.000001)return;weights.push(w);skinId.push(b[bone].userData.index);r-=w}
    if(id==='skull')mix('jaw',S(y,.051,.028)*S(z,-.016,.07));
    if(id==='spine'){
     let n=S(y,.445,.543)*S(abs(x),.115,.066),d=n*.44*S(y,.532,.603);
     mix('neck',n-d);mix('skull',d);mix('pelvis',.44*S(y,.154,-.078));
     const m=S(abs(x),.119,.234)*S(y,.285,.425);s=x<0?-1:1;
     mix('clavicle'+s,m*.56);mix('shoulder'+s,m*.23)
    }
    if(id.startsWith('shoulder')){mix('clavicle'+s,.58*S(y,-.095,.041));mix('elbow'+s,.53*S(y,-.272,-.39))}
    if(id.startsWith('elbow')){mix('shoulder'+s,.60*S(y,-.074,.025));mix('wrist'+s,S(y,-.211,-.296))}
    if(id.startsWith('thigh')){mix('pelvis',.68*S(y,-.109,.026));mix('knee'+s,.62*S(y,-.36,-.481))}
    if(id.startsWith('knee')){mix('thigh'+s,.52*S(y,-.085,.017));mix('foot'+s,S(y,-.294,-.387))}
    mix(id,r);while(weights.length<t+4){weights.push(0);skinId.push(0)}
    if(weights.length!==t+4)throw Error('Weight envelope at '+name)
   }
  }
  let geo=new T.BufferGeometry();geo.setIndex(index);
  for(let [key,a,n] of [['position',pos,3],['normal',norm,3],['kind',kind,1],['tint',tint,3],['skinWeight',weights,4]])geo.setAttribute(key,new T.Float32BufferAttribute(a,n));
  geo.setAttribute('skinIndex',new T.Uint16BufferAttribute(skinId,4));geo.userData.support=Array.from(support);bodies[style]=geo
 }
 const body=new T.SkinnedMesh(bodies[style],solid);root.add(body);body.layers.enable(2);root.updateMatrixWorld(true);body.bind(new T.Skeleton(joints));
 body.boundingSphere=new T.Sphere(vec(0,.68,0),2.27);root.userData={parts,style};
 return {root,b,body}
}
function retire(a){a.body.skeleton.dispose();world.remove(a.root)}

