import"./engine-DFsdP8Y5.js";import{indirectStats as V}from"./indirect-BvfHTHwG.js";import{a as H,aN as Z}from"./geometry-CZJYVQ7R.js";const J=`// The base level is a 16x16 reduction over this frame's *actual* depth.
// Missing pixels and empty coverage always keep the cluster. Depth is
// non-negative so its bit representation has the same ordering as f32.
@group(0) @binding(0) var source:texture_depth_2d;
@group(0) @binding(1) var<storage,read_write> pyramid:array<atomic<u32>>;
var<workgroup> far:array<f32,64>;

@compute @workgroup_size(8,8)
fn reduce(@builtin(global_invocation_id) p:vec3u,@builtin(local_invocation_index) k:u32,
          @builtin(workgroup_id) tile:vec3u) {
  var d=0.;
  for(var i=0u;i<4u;i++){
    let q=2u*p.xy+vec2u(i%2u,i/2u);
    if(all(q<textureDimensions(source))){
      d=max(d,textureLoad(source,q,0));
    }else{d=1.;}
  }
  far[k]=d;
  for(var stride=32u;stride>0u;stride/=2u){
    workgroupBarrier();
    if(k<stride){far[k]=max(far[k],far[k+stride]);}
  }
  // One writer per base tile. Each coarser entry combines 4x4 children.
  if(k==0u){
    let bits=bitcast<u32>(far[0]);
    atomicStore(&pyramid[tile.y*512u+tile.x],bits);
    atomicMax(&pyramid[262144u+tile.y/4u*128u+tile.x/4u],bits);
    atomicMax(&pyramid[278528u+tile.y/16u*32u+tile.x/16u],bits);
  }
}
struct Cluster { centre:vec3f, first:u32, extent:vec3f, count:u32 }
struct Input { vp:mat4x4f, size:vec2f, count:u32, pad:u32, cells:array<Cluster> }
struct Draw { count:u32, instances:u32, first:u32, base:i32, firstInstance:u32 }
@group(0) @binding(2) var<storage,read> inputs:Input;
@group(0) @binding(3) var<storage,read_write> commands:array<Draw>;

fn hidden(cell:Cluster)->bool {
  var a=vec2f(1.);
  var b=vec2f(-1.);
  var nearest=1.;
  for(var i=0u;i<8u;i++){
    let sign=select(vec3f(-1.),vec3f(1.),(vec3u(i)&vec3u(1u,2u,4u))!=vec3u(0u));
    let q=inputs.vp*vec4f(cell.centre+sign*(cell.extent+.003),1.);
    if(q.w<=.05 || q.z<=-q.w){return false;}
    // Naga flips clip Y offscreen. The camera's original -Y maps to row zero.
    let pixel=q.xy/q.w;
    a=min(a,pixel);
    b=max(b,pixel);
    nearest=min(nearest,.5*(q.z/q.w+1.));
  }
  if(any(a>b)){return false;}
  let last=inputs.size-1.;
  let lo=vec2u(clamp((a*.5+.5)*inputs.size-2.,vec2f(0.),last));
  let hi=vec2u(clamp((b*.5+.5)*inputs.size+2.,vec2f(0.),last));
  var step=16u;
  var pitch=512u;
  var offset=0u;
  // Limit the test to at most 25 cells. Very large spans stay visible.
  while(any(hi/step-lo/step>vec2u(4u))){
    if(step==256u){return false;}
    offset+=pitch*pitch;
    step*=4u;
    pitch/=4u;
  }
  for(var y=lo.y/step;y<=hi.y/step;y++){
    for(var x=lo.x/step;x<=hi.x/step;x++){
      let z=bitcast<f32>(atomicLoad(&pyramid[offset+y*pitch+x]));
      if(!(nearest>z+.00002)){return false;}
    }
  }
  return true;
}
@compute @workgroup_size(64)
fn test(@builtin(global_invocation_id) p:vec3u){
  if(p.x>=inputs.count){return;}
  let cell=inputs.cells[p.x];
  commands[p.x]=Draw(select(cell.count,0u,hidden(cell)),1u,cell.first,0,0u);
}
`,C=4096,D=20,I=8;function $(o,W,Y,A){const c="Current depth visibility",E=o.createShaderModule({code:J,label:c}),G=e=>o.createComputePipeline({layout:"auto",label:c,compute:{module:E,entryPoint:e}}),T=G("reduce"),P=G("test"),s=new Float32Array(D+C*I),k=new Uint32Array(s.buffer),R=new H,d=GPUBufferUsage,_=(e,t)=>o.createBuffer({label:c,size:e,usage:d.STORAGE|t}),h=_(4*(512**2+128**2+32**2),d.COPY_DST),B=_(s.byteLength,d.COPY_DST),v=_(C*20,d.INDIRECT|d.COPY_SRC),y=(e,t)=>({binding:e,resource:{buffer:t}}),U=o.createBindGroup({label:c,layout:P.getBindGroupLayout(0),entries:[y(1,h),y(2,B),y(3,v)]}),S=new WeakMap,x=new Map,m={draws:0,triangles:0};let a=0,f=0,b=!1;function N(e,t,r,l){if(a>=C)return!1;const n=D+I*a++;return s[n]=e[t],s[n+1]=e[t+1],s[n+2]=e[t+2],k[n+3]=r,s[n+4]=e[t+3],s[n+5]=e[t+4],s[n+6]=e[t+5],k[n+7]=l-r,f+=l-r,!0}function j(e,t,r,l){if(b||!r?.depthTexture||r.scissorTest||r.width>8192||r.height>8192)return!1;const{width:n,height:u,viewport:i}=r;if(i.x||i.y||i.z!==n||i.w!==u)return!1;a=f=0,x.clear();for(const{object:g,material:M}of e){if(M.depthFunc!==Z||M.transparent||!M.depthTest||!g.userData.gpuRigid||!g.isBatchedMesh||g.geometry.isInstancedBufferGeometry)continue;const z=a,O=f;if(!l(g,N)||a===z){a=z,f=O;continue}x.set(g,{start:z,end:a,indices:f-O})}if(!a)return!1;b=!0,m.draws=a,m.triangles=f/3,R.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse).toArray(s),s[16]=n,s[17]=u,k[18]=a,o.queue.writeBuffer(B,0,s,0,D+I*a);const L=A.encoder(),q=Y.target(r).depth.view;let w=S.get(q);w||(w=o.createBindGroup({label:c,layout:T.getBindGroupLayout(0),entries:[{binding:0,resource:q},y(1,h)]}),S.set(q,w)),L.clearBuffer(h,4*512**2);const p=L.beginComputePass({label:c,timestampWrites:W?.pass(c)});return p.setPipeline(T),p.setBindGroup(0,w),p.dispatchWorkgroups(Math.ceil(n/16),Math.ceil(u/16)),p.setPipeline(P),p.setBindGroup(0,U),p.dispatchWorkgroups(Math.ceil(a/64)),p.end(),!0}function F(e,t,{bindings:r,state:l},n){const u=x.get(t);if(!u)return!1;for(let i=0;i<r.length;i++)e.setVertexBuffer(i,r[i]);e.setIndexBuffer(l.index.buffer,l.index.format);for(let i=u.start;i<u.end;i++)e.drawIndexedIndirect(v,i*20);return n.calls+=u.end-u.start,n.triangles+=u.indices/3,!0}return{prepare:j,draw:F,stats:()=>V(o,v,m),submitted(){b||(m.draws=m.triangles=0),b=!1,x.clear()},dispose(){B.destroy(),v.destroy(),h.destroy()}}}export{$ as createHiZ};
