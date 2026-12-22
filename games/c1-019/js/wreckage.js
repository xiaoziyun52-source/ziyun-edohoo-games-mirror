// Debris lives in ground coordinates. Each of the four repeating bays has
// its own wreck, impact site and trail of fragments, batched as one mesh.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { LOOP, TILE, TILE_COUNT } from './config.js';
import { cybertruck } from './cybertruck.js';
import { seeded } from './render.js';

const density = 2, width = 48, cols = width * density, rows = LOOP * density;
const wrap = THREE.MathUtils.euclideanModulo;

// Rasterize the finished triangles once. The same crushed roof, tyre or slab
// is then solid to feet, bodies and firing rays without per-frame mesh casts.
function roadSurface() {
  const heights = new Float32Array(rows * cols);
  const index = (x, z) => wrap(z, rows) * cols + x;
  function stamp(geometry, bay) {
    const p = geometry.attributes.position;
    const a = new THREE.Vector3(), b = new THREE.Vector3(), c = new THREE.Vector3();
    const grid = new THREE.Vector3(density, 1, density);
    const offset = new THREE.Vector3(cols / 2, 0, bay * TILE * density);
    for (let i = 0; i < p.count; i += 3) {
      a.fromBufferAttribute(p,i).multiply(grid).add(offset);
      b.fromBufferAttribute(p,i+1).multiply(grid).add(offset);
      c.fromBufferAttribute(p,i+2).multiply(grid).add(offset);
      if (Math.max(a.y,b.y,c.y) < .12) continue;
      const x0 = Math.max(0,Math.ceil(Math.min(a.x,b.x,c.x)));
      const x1 = Math.min(cols-1,Math.floor(Math.max(a.x,b.x,c.x)));
      const z0 = Math.ceil(Math.min(a.z,b.z,c.z)), z1 = Math.floor(Math.max(a.z,b.z,c.z));
      b.sub(a); c.sub(a);
      const det = b.x*c.z - b.z*c.x;
      if (Math.abs(det) < 1e-6) continue;
      for (let z = z0; z <= z1; z++) for (let x = x0; x <= x1; x++) {
        const u = ((x-a.x)*c.z - (z-a.z)*c.x)/det;
        const v = ((z-a.z)*b.x - (x-a.x)*b.z)/det;
        if (u < -1e-6 || v < -1e-6 || u+v > 1.000001) continue;
        const k = index(x,z);
        heights[k] = Math.max(heights[k], a.y + u*b.y + v*c.y);
      }
    }
  }
  // Spread the minimum hover height around tall objects. Leave the normal
  // flight floor alone over loose gravel and ease up before the rotors clip.
  const clearance = new Float32Array(heights.length);
  function buildClearance() {
    for (let k = 0; k < heights.length; k++) {
      if (heights[k] < .65) continue;
      const x = k % cols, z = Math.floor(k / cols);
      for (let j = -15; j <= 15; j++) for (let i = -15; i <= 15; i++) {
        if (x+i < 0 || x+i >= cols) continue;
        const d = Math.hypot(i,j)/density;
        const target = heights[k]+2.66-Math.max(0,d-2.1)*1.22;
        const at = index(x+i,z+j);
        clearance[at] = Math.max(clearance[at],target);
      }
    }
  }
  function sample(field, x, gz) {
    const fx = x*density + cols/2, fz = gz*density;
    if (fx < 0 || fx >= cols-1) return 0;
    const ix = Math.floor(fx), iz = Math.floor(fz), u = fx-ix, v = fz-iz;
    const a = index(ix,iz), b = index(ix,iz+1);
    return (field[a]*(1-u)+field[a+1]*u)*(1-v) + (field[b]*(1-u)+field[b+1]*u)*v;
  }
  // A soft footprint takes the mirror shine off asphalt under the wrecks.
  function contactMap() {
    const ink = new Uint8Array(heights.length);
    for (let z = 0; z < rows; z++) for (let x = 2; x < cols-2; x++) {
      let sum = 0;
      for (let j = -2; j <= 2; j++) for (let i = -2; i <= 2; i++) {
        sum += Math.min(1, heights[index(x+i,z+j)]*2) * (3-Math.abs(i))*(3-Math.abs(j));
      }
      ink[index(x,z)] = 255 * Math.sqrt(sum/81);
    }
    const map = new THREE.DataTexture(ink,cols,rows,THREE.RedFormat);
    map.magFilter = map.minFilter = THREE.LinearFilter;
    map.wrapT = THREE.RepeatWrapping;
    map.needsUpdate = true;
    return map;
  }
  return { stamp, buildClearance, height: (x,z) => sample(heights,x,z),
    hoverFloor: (x,z) => sample(clearance,x,z), contactMap };
}

export function createWreckage(scene, wagon) {
  const random = seeded(421);
  const range = (lo, hi) => lo + random()*(hi-lo);
  const surface = roadSurface();
  const day = new THREE.MeshLambertMaterial({ vertexColors: true });
  const chunks = [];
  const box = new THREE.BoxGeometry().toNonIndexed();
  const stone = new THREE.DodecahedronGeometry(1);
  const chip = new THREE.IcosahedronGeometry(1);
  // Day uses ink tones. At night the two UV channels carry reflectance
  // and exposed metal, with wet grit sampled in street space.
  function add(g, tone, metal = 0) {
    const n = g.attributes.position.count;
    const colors = new Float32Array(n*3).fill(tone), uv = new Float32Array(n*2);
    for (let i = 0; i < n; i++) { uv[i*2] = tone; uv[i*2+1] = metal; }
    g.setAttribute('color',new THREE.BufferAttribute(colors,3));
    g.setAttribute('uv',new THREE.BufferAttribute(uv,2));
    chunks.push(g);
  }
  function block(x,y,z,w,h,d,yaw,pitch,roll,tone,metal = 0) {
    add(box.clone().scale(w,h,d).rotateX(pitch).rotateZ(roll).rotateY(yaw).translate(x,y,z),tone,metal);
  }
  function rock(x,z,r) {
    const g = (r > .77 ? stone : chip).clone();
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const a = p.getX(i), b = p.getY(i), c = p.getZ(i);
      p.setXYZ(i,a+.19*b*c, Math.min(.67,b+.23*a-.14*c), c+.22*a*b);
    }
    g.scale(r, r*range(.38,1.16), r*range(.43,1.05)).rotateY(random()*6.28).translate(x,r*.09,z);
    g.computeVertexNormals();
    add(g,range(.15,.54));
  }
  function spill(x,z,side) {
    // A broken slab driven up out of the tarmac with exposed reinforcing rods.
    block(x,.55,z,5.3,1.5,3.4,side*.39,-.23,side*.35,.43);
    for (let i = -1; i <= 1; i++) block(x-side*2.65,.45,z+i*.79,4.4,.085,.085,side*.39,0,-side*.14,.24,1);
    for (let i = 0; i < 38; i++) {
      const t = random();
      rock(x-side*t*range(1,10)+range(-2,2),z+range(-5,5),range(.22,1.85)*(1.1-.86*t));
    }
  }
  function overturnedCar(x,z,yaw) {
    wagon.traverse(mesh => {
      if (!mesh.isMesh) return;
      const g = mesh.geometry.index ? mesh.geometry.toNonIndexed() : mesh.geometry.clone();
      g.applyMatrix4(mesh.matrixWorld).translate(27.355,0,-5.592).rotateY(-.23);
      const p = g.attributes.position;
      for (let i = 0; i < p.count; i++) {
        const u = p.getX(i), y = p.getY(i), v = p.getZ(i);
        const crush = THREE.MathUtils.smoothstep(v+.44*u,4,12);
        const dent = THREE.MathUtils.smoothstep(y,4,8) * (.5+.5*Math.sin(.58*v+.3*u));
        p.setXYZ(i, u-.9*crush, y-.95*dent+crush*(1.2*Math.cos(v*1.8)+.24*u), v-3.45*crush);
      }
      g.computeVertexNormals();
      g.scale(.76,.72,.78).rotateZ(3.02)
        .rotateY(yaw).translate(x,5.12,z);
      const name = mesh.material.name;
      add(g,name.includes('light') ? .53 : name.includes('mid') ? .29 : name.includes('metal') ? .115 : .017,1);
    });
    // Bent bumper and strips of torn bodywork thrown clear of the impact.
    const noseX = x+Math.sin(yaw)*6, noseZ = z+Math.cos(yaw)*6;
    block(noseX,.64,noseZ,7.7,.52,.38,yaw+.24,.26,-.15,.35,1);
    for (let i = 0; i < 11; i++) {
      block(noseX+range(-4,4),.14,noseZ+range(-4,4),range(.6,3.1),.1,range(.17,.72),random()*6,.2,range(-.26,.26),range(.12,.48),1);
    }
  }

  // A motorbike on its side. The wheel axes tip up from the street and
  // the front fork has folded in towards the engine.
  function bike(x,z,yaw) {
    const place = g => g.rotateY(yaw).translate(x,0,z);
    function part(g,tone) { add(place(g),tone,1); }
    function rod(a,b,r,tone) {
      const from = new THREE.Vector3(...a), to = new THREE.Vector3(...b);
      const axis = to.clone().sub(from);
      const g = new THREE.CylinderGeometry(r,r,axis.length(),7).toNonIndexed();
      g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,1,0),axis.normalize()));
      part(g.translate(...from.lerp(to,.5).toArray()),tone);
    }
    for (const [cx,cz,tilt] of [[-2.7,-.55,.13],[2.85,.16,-.22]]) {
      const wheel = (g,tone) => part(g.rotateX(tilt).translate(cx,.59,cz),tone);
      wheel(new THREE.TorusGeometry(1.14,.31,8,24).rotateX(Math.PI/2).toNonIndexed(),.043);
      wheel(new THREE.TorusGeometry(.87,.085,5,24).rotateX(Math.PI/2).toNonIndexed(),.52);
      wheel(new THREE.CylinderGeometry(.35,.35,.67,12).toNonIndexed(),.21);
      for (let i = 0; i < 7; i++) wheel(box.clone().scale(.055,.066,1.72).rotateY(i*Math.PI/7),.34);
    }
    for (const y of [.4,.93]) {
      rod([-2.7,y,-.55],[.12,y,-.43],.11,.29);
      rod([2.85,y,.16],[1.64,y,1.85],.105,.52);
      rod([1.64,y,1.5],[-.46,y,-.7],.12,.13);
      rod([1.64,y,1.5],[-2.95,y,1.12],.09,.35);
    }
    rod([1.56,.08,1.8],[1.86,2.05,1.76],.09,.38);
    rod([1.86,2.05,1.76],[1.26,2.05,1.94],.12,.09);
    rod([.4,1,-.98],[-1.45,1,-1.21],.11,.48);
    rod([-1.45,1,-1.21],[-3.66,1.18,-1.2],.23,.46);
    part(stone.clone().scale(.93,.76,.86).translate(-.19,.82,.06),.17);
    for (let i = 0; i < 6; i++) part(box.clone().scale(.1,.77,1.1).translate(i*.14-.6,1.16,.1),.39);
    part(new THREE.SphereGeometry(1,12,8).toNonIndexed().scale(1.14,.82,.74).translate(.53,.93,1.06),.44);
    part(box.clone().scale(1.84,1.24,.47).rotateY(.09).translate(-1.48,.78,1.26),.066);
    part(new THREE.CylinderGeometry(.4,.34,.51,12).rotateZ(1.57).toNonIndexed().translate(2.18,.82,1.58),.52);
  }

  const meshes = [];
  for (let bay = 0; bay < TILE_COUNT; bay++) {
    if (bay === 0) {
      cybertruck(add,13.2,-9,-.91);
      bike(-10.2,5.9,.16);
      for (let i = 0; i < 28; i++) rock(range(5.3,12),range(-5,2),range(.22,1.2));
    }
    if (bay === 2) bike(9,-9,1.16);
    if (bay === 1) overturnedCar(-12,6,2.23);
    spill(...[[ -13,-17,-1 ],[ 13,-16,1 ],[ -12,15,-1 ],[ 12,14,1 ]][bay]);
    for (const side of [-1,1]) {
      for (let i = 0; i < 60; i++) {
        const t = random();
        rock(side*(19.4-11*t*t),range(-31.8,31.8),range(.18,1.36)*(1-.68*t));
      }
    }
    for (let i = 0; i < 3; i++) {
      const x = (random() < .5 ? -1 : 1)*range(4.8,12), z = range(-27,27);
      rock(x,z,range(.94,1.87));
      for (let j = 0; j < 12; j++) rock(x+range(-2.7,2.7),z+range(-3,3),range(.12,.72));
    }
    for (let i = 0; i < 82; i++) rock(range(-15,15), range(-32,32), range(.09,.41));
    const geometry = mergeGeometries(chunks);
    chunks.length = 0;
    surface.stamp(geometry,bay);
    const mesh = new THREE.Mesh(geometry,day);
    mesh.castShadow = mesh.receiveShadow = true;
    scene.add(mesh);
    meshes.push(mesh);
  }
  surface.buildClearance();
  return { meshes, hoverFloor: surface.hoverFloor, height: surface.height, contact: surface.contactMap(),
    contactUV: new THREE.Vector4(1/width,1/LOOP,.5+.5/cols,.5/rows) };
}
