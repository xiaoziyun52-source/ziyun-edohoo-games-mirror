'use strict';
// The web build streams a binary asset. The portable build embeds the raw data.
const meshes=Object.create(null);
async function loadVault(){
 const bytes=await readModelBank();
 if(bytes.byteLength!==bankSize)throw Error(startup.lang('O arquivo de modelos está incompleto. Baixe o jogo novamente.','Incomplete model data. Download the game again.'));
 startup.progress(61,'Preparando malhas 3D','Preparing 3D meshes');
 for(const [name,[offset,n,indices,x,y,z,w,h,d]] of Object.entries(vaultDirectory)){
  let i=offset;
  let a=new Uint16Array(bytes,i,n*3);i+=6*n;
  const norm=new Int8Array(bytes,i,n*3);i+=3*n;
  const tint=new Uint8Array(bytes,i,n*3);i+=3*n;
  const kind=new Uint8Array(bytes,i,n);i+=n;
  const xyz=new Float32Array(n*3),colors=new Float32Array(n*3);
  for(let j=0;j<n;j++){
   let l=j*3,k=kind[j]===6?1/128:1/255;
   xyz[l]=x+a[l]*w/65535;xyz[l+1]=y+a[l+1]*h/65535;xyz[l+2]=z+a[l+2]*d/65535;
   colors[l]=tint[l]*k;colors[l+1]=tint[l+1]*k;colors[l+2]=tint[l+2]*k
  }
  const g=new THREE.BufferGeometry();
  g.setAttribute('position',new THREE.BufferAttribute(xyz,3));
  g.setAttribute('normal',new THREE.BufferAttribute(norm,3,true));
  g.setAttribute('tint',new THREE.BufferAttribute(colors,3));
  g.setAttribute('kind',new THREE.BufferAttribute(kind,1));
  const arr=n>65534?Uint32Array:Uint16Array;
  g.setIndex(new THREE.BufferAttribute(new arr(bytes.slice(i,i+indices*arr.BYTES_PER_ELEMENT)),1));g.computeBoundingSphere();
  g.name=name;meshes[name]=g
 }
}
const placements=[];
function cast(name,parent,x=0,y=0,z=0,yaw=0,scale=1,mat=solid){
 if(!meshes[name])throw Error('Missing model '+name);
 let o=new T.Mesh(meshes[name],mat);o.name=name;o.position.set(x,y,z);o.rotation.y=yaw;
 if(Array.isArray(scale))o.scale.set(...scale);else o.scale.setScalar(scale);
 o.layers.enable(2);parent.add(o);return o
}
function placed(name,x,y,z,yaw=0,scale=1,rotX=0,rotZ=0){
 let o=cast(name,world,x,y,z,yaw,scale);o.rotation.set(rotX,yaw,rotZ,'YXZ');placements.push(o);return o
}
