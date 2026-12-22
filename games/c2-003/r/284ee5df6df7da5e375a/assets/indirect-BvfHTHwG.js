import"./engine-DFsdP8Y5.js";import{a as T,W as Y,F as V}from"./geometry-CZJYVQ7R.js";const k=384,E=4096,W=65536,U=20,X=`
struct Box { lo:vec4f, hi:vec4f }
struct Span { planes:array<vec4f,4>, first:u32, end:u32, base:u32, count:u32 }
struct Args { indices:u32, instances:u32, first:u32, vertex:i32, instance:u32 }
@group(0) @binding(0) var<storage,read> boxes:array<Box>;
@group(0) @binding(1) var<storage,read> spans:array<Span>;
@group(0) @binding(2) var<storage,read_write> args:array<Args>;
fn outside(i:u32,k:u32)->bool {
  let b=boxes[spans[i].base+k];
  for(var j=0u;j<4u;j++){
    let p=spans[i].planes[j];
    let corner=select(b.lo.xyz,b.hi.xyz,p.xyz>=vec3f(0.));
    if(dot(p.xyz,corner)+p.w < -0.03){return true;}
  }
  return false;
}
@compute @workgroup_size(64)
fn trim(@builtin(global_invocation_id) id:vec3u){
  let i=id.x;
  if(i>=spans[0].count){return;}
  var a=spans[i].first;
  var b=spans[i].end;
  let stepSize=${k}u;
  while(a<b){
    let k=a/stepSize;
    if(!outside(i,k)){break;}
    a=min(b,(k+1u)*stepSize);
  }
  while(a<b){
    let k=(b-1u)/stepSize;
    if(!outside(i,k)){break;}
    b=max(a,k*stepSize);
  }
  args[i]=Args(b-a,1u,a,0,0u);
}`;function Z(e){const t=e.attributes.position,i=e.index;if(!i||i.count<k||i.count%3||e.isInstancedBufferGeometry||i.usage!==Y||t?.usage!==Y||t.itemSize!==3||t.isInterleavedBufferAttribute||t.normalized||!(t.array instanceof Float32Array)||!(i.array instanceof Uint16Array||i.array instanceof Uint32Array))return null;const p=Math.ceil(i.count/k);if(p>W)return null;const a=new Float32Array(p*8),o=t.array,b=i.array;for(let r=0,u=0;u<i.count;u+=k,r+=8){const m=Math.min(i.count,u+k);let l=1/0,d=1/0,x=1/0,A=-1/0,g=-1/0,h=-1/0;for(let z=u;z<m;z++){const s=b[z]*3;l=Math.min(l,o[s]),d=Math.min(d,o[s+1]),x=Math.min(x,o[s+2]),A=Math.max(A,o[s]),g=Math.max(g,o[s+1]),h=Math.max(h,o[s+2])}if(!Number.isFinite(l+d+x+A+g+h))return null;a[r]=l,a[r+1]=d,a[r+2]=x,a[r+4]=A,a[r+5]=g,a[r+6]=h}return{boxes:a,size:p,epoch:-1,batch:-1,base:0}}function K(e){const t="Static cluster visibility",i=e.createShaderModule({label:t,code:X}),p=e.createComputePipeline({label:t,layout:"auto",compute:{module:i,entryPoint:"trim"}}),a=new Float32Array(W*8),o=new Float32Array(E*U),b=new Uint32Array(o.buffer),r=GPUBufferUsage,u=(c,f)=>e.createBuffer({label:t,size:c,usage:r.STORAGE|f}),m=u(E*20,r.INDIRECT|r.COPY_SRC),l=[u(a.byteLength,r.COPY_DST),u(o.byteLength,r.COPY_DST),m],d=e.createBindGroup({label:t,layout:p.getBindGroupLayout(0),entries:l.map((c,f)=>({binding:f,resource:{buffer:c}}))}),x=new T,A=new T,g=new T,h=new V,z=new Float32Array(16),s={draws:0,clusters:0,triangles:0};let D=!1,P=!1,y=0,F=0,_=0,j=0,G=0,w=0,M=0,R=!1;function q(c){P=!1,D=!!c?.isPerspectiveCamera,D&&x.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse)}function L(c,f,n,S,B){if(!D||!n||f.userData.gpuRigid!==!0||f.material.transparent||f.material.uniforms?.paneDirection?.value||B<k||S%3||B%3||S<0||S+B>f.geometry.index.count||y>=E)return!1;if(!P||!g.equals(f.matrixWorld)){P=!1,g.copy(f.matrixWorld),h.setFromProjectionMatrix(A.multiplyMatrices(x,g));for(let I=0;I<4;I++){const{normal:C,constant:O}=h.planes[I];if(!Number.isFinite(C.x+C.y+C.z+O))return!1;C.toArray(z,4*I),z[4*I+3]=O}P=!0}if(n.epoch!==G){if(w+n.size>W)return R=!0,!1;a.set(n.boxes,w*8),n.epoch=G,n.base=w,w+=n.size}n.batch!==j&&(n.batch=j,F+=n.size);const v=y*U;return o.set(z,v),b[v+16]=S,b[v+17]=S+B,b[v+18]=n.base,c.drawIndexedIndirect(m,y*20),y++,_+=B/3,!0}function N(c){if(w>M&&(e.queue.writeBuffer(l[0],M*32,a,M*8,(w-M)*8),M=w),R&&(G++,R=!1,M=w=0),!y){s.draws=s.clusters=s.triangles=0;return}b[U-1]=y,e.queue.writeBuffer(l[1],0,o,0,y*U);const f=e.createCommandEncoder({label:t}),n=f.beginComputePass({label:t,timestampWrites:c?.pass(t)});return n.setPipeline(p),n.setBindGroup(0,d),n.dispatchWorkgroups(Math.ceil(y/64)),n.end(),s.draws=y,s.clusters=F,s.triangles=_,y=F=_=0,j++,f.finish()}return{begin:q,draw:L,encode:N,last:s,staticClusters:Z,stats(){return $(e,m,s)},dispose(){for(const c of l)c.destroy()}}}async function $(e,t,i){const p={...i},a=GPUBufferUsage,o="Visibility readback";let b=0,r=0;if(p.draws){const u=e.createBuffer({label:o,size:20*p.draws,usage:a.MAP_READ|a.COPY_DST});try{const m=e.createCommandEncoder({label:o});m.copyBufferToBuffer(t,0,u,0,u.size),e.queue.submit([m.finish()]),await u.mapAsync(GPUMapMode.READ);const l=new Uint32Array(u.getMappedRange());for(let d=0;d<l.length;d+=5)b+=l[d],l[d]||r++}finally{u.destroy()}}return{...p,skippedTriangles:p.triangles-b/3,skippedDraws:r}}export{K as createIndirect,$ as indirectStats,Z as staticClusters};
