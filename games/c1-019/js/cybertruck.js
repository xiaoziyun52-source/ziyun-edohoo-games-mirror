// Local +Z points out of the nose. The steel folds, windows and trim share
// the same crease lines, including the buckled corner on the driver's side.
import * as THREE from 'three';

export function cybertruck(add, x, z, yaw) {
  const steel = 2, lamp = 3;
  function part(g, tone, finish = 1) {
    g.rotateZ(-.064).rotateX(.035).rotateY(yaw).translate(x,-.06,z);
    add(g,tone,finish);
  }
  function plate(points, outward, tone, finish = steel) {
    const v = points.map(p => new THREE.Vector3(...p));
    const vertices = [];
    for (let i = 2; i < v.length; i++) {
      const a = v[0], b = v[i-1], c = v[i];
      const n = new THREE.Triangle(a,b,c).getNormal(new THREE.Vector3());
      const order = n.dot(outward) < 0 ? [a,c,b] : [a,b,c];
      for (const point of order) vertices.push(point.x,point.y,point.z);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position',new THREE.Float32BufferAttribute(vertices,3));
    g.computeVertexNormals();
    part(g,tone,finish);
  }
  const unit = new THREE.BoxGeometry().toNonIndexed();
  function box(cx,cy,cz,w,h,d,tone,finish = 1) {
    part(unit.clone().scale(w,h,d).translate(cx,cy,cz),tone,finish);
  }
  function strip(a,b,width,depth,tone,finish = 1) {
    const from = new THREE.Vector3(...a), to = new THREE.Vector3(...b);
    const axis = to.clone().sub(from);
    const g = unit.clone().scale(width,depth,axis.length());
    g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,0,1),axis.normalize()));
    part(g.translate(...from.lerp(to,.5).toArray()),tone,finish);
  }
  // Four thick tyres, recessed polygonal hubs and the seven-spoke covers.
  function wheel(side,cz) {
    const collapsed = side > 0 && cz > 0;
    function mount(g,tone) {
      if (collapsed) g.rotateY(.41).rotateZ(-.29);
      part(g.translate(side*(collapsed ? 3.51 : 3.17),collapsed ? 1.5 : 1.48,cz),tone);
    }
    function disc(r,w,offset,n,tone) {
      mount(new THREE.CylinderGeometry(r,r,w,n).toNonIndexed().rotateZ(Math.PI/2).translate(side*offset,0,0),tone);
    }
    disc(1.47,1.08,0,24,.028);
    disc(1.31,1.13,0,24,.053);
    disc(1.04,.09,.56,14,.12);
    disc(.89,.1,.58,14,.022);
    disc(.43,.18,.61,7,.24);
    for (let i = 0; i < 7; i++) {
      const angle = i*Math.PI*2/7;
      mount(unit.clone().scale(.14,.29,.88).translate(side*.63,0,.77).rotateX(angle),.16);
    }
    for (let i = 0; i < 28; i++) {
      mount(unit.clone().scale(1.12,.18,.18).translate(0,1.43,0).rotateX(i*Math.PI/14),.046);
    }
  }

  const up = new THREE.Vector3(0,1,0), forward = new THREE.Vector3(0,0,1);
  box(0,2.46,-.48,5.92,2.18,18.13,.043);
  box(0,1.37,-.2,7.34,.58,8.42,.061);
  box(0,2.64,-9.79,7.06,2.67,.41,.42,steel);
  box(0,1.49,-9.94,7.4,.8,.59,.055);
  box(0,3.78,-10.01,7.1,.18,.09,.065);

  // Sharp roof peak and the long sloping tonneau cover.
  const peak = 6.62;
  const back = v => peak+(v-1.1)*.233;
  const front = v => peak-(v-1.1)*.353;
  const belt = v => 4.21-.078*v;
  const width = y => 3.57-Math.max(0,y-4)*.275;
  function top(a,b,fn,tone,finish) {
    const edge = (side,v) => [side*width(fn(v)),fn(v),v];
    plate([edge(-1,a),edge(1,a),edge(1,b),edge(-1,b)],up,tone,finish);
  }
  top(-10,-4.8,back,.095,1);
  for (let v = -9.8; v < -4.8; v += .45) box(0,back(v),v,6.55,.052,.056,.23);
  top(-4.8,1.1,back,.055,1);
  top(1.1,6.37,front,.027,1);
  top(6.37,8.3,front,.54,steel);
  for (const s of [-1,1]) {
    const side = new THREE.Vector3(s,0,0);
    wheel(s,-6.17);
    wheel(s,6.63);
    const edge = (v,h) => [s*width(h),h,v];
    const crest = v => edge(v,v < 1.1 ? back(v) : front(v));
    const base = v => edge(v,belt(v));
    plate([crest(-10),crest(1.1),crest(8.3),base(8.3),base(-10)],side,.45);
    // Tinted trapezoidal windows sit just proud of the folded frame.
    const glass = (v,y) => [s*(width(y)+.085),y,v];
    const sill = v => glass(v,belt(v)+.14);
    plate([sill(-4.65),glass(-4.65,back(-4.65)-.22),glass(-.28,back(-.28)-.22),sill(-.28)],side,.018,1);
    plate([sill(-.03),glass(-.03,back(-.03)-.21),glass(1.05,peak-.21),glass(6.71,front(6.71)-.18),sill(6.71)],side,.023,1);
    strip(crest(1.1),crest(-10),.17,.1,.74,steel);
    strip(crest(1.1),crest(8.3),.16,.1,.77,steel);
    strip(base(-10),base(8.3),.09,.085,.19);
    // Recessed wheel wells and separate door panels.
    for (const [a,b] of [[-9.92,-4.36],[-4.31,-.21],[-.16,4.45],[4.5,8.34]]) {
      const lo = v => [s*3.43,1.67,v];
      plate([lo(a),base(a),base(b),lo(b)],side,a < -4.32 ? .48 : .58);
      strip(lo(a),base(a),.06,.054,.036);
    }
    for (const v of [-6.17,6.63]) {
      const arch = [[-2.1,1.39],[-1.89,2.51],[-1.15,3.22],[1.13,3.22],[1.9,2.53],[2.16,1.47]];
      const rim = arch.map(([dv,h]) => [s*3.76,h,v+dv]);
      for (let i = 1; i < rim.length; i++) strip(rim[i-1],rim[i],.56,.37,.053);
    }
    plate([[s*3.43,1.67,8.34],base(8.34),[s*3.56,3.11,9.14],[s*3.56,2.04,9.04]],side,.38);
    box(s*3.62,1.71,-.03,.31,.18,8.24,.29);
    strip([s*3.54,4.1,4.26],[s*4.16,4.33,4.3],.14,.17,.09);
    plate([[s*4.17,4.17,4.26],[s*4.64,4.77,4.26],[s*3.92,4.64,4.26]],forward,.13);
  }
  // The front edge has folded down and back around the impact. Leave
  // sections of the white running light intact on either side of the tear.
  const lip = [[-3.59,3.54,9.82],[-1.85,3.54,9.82],[.16,3.5,9.76],
    [1.02,3.03,9.09],[1.76,3.77,8.93],[2.65,3.19,9.42],[3.56,3.11,9.14]];
  for (let i = 1; i < lip.length; i++) {
    const a = lip[i-1], b = lip[i];
    const hood = p => [p[0],front(8.3),8.3];
    const foot = p => [p[0],2.12,p[2]-.12];
    plate([hood(a),hood(b),b,a],up,.58);
    plate([a,b,foot(b),foot(a)],forward,.41);
    strip(a,b,.18,.19,i <= 2 || i === 5 ? .91 : .07,i <= 2 || i === 5 ? lamp : 1);
  }
  box(0,1.83,9.21,7.21,.85,1.07,.056);
  strip([-3.62,1.66,9.99],[.11,1.6,10.07],.44,.51,.15);
  strip([.11,1.6,10.07],[3.76,.47,10.6],.47,.51,.19);
  // Star fracture catches the light at the lower corner of the windscreen.
  const glassPoint = (u,v) => [u,front(v)+.026,v];
  for (const [u,v] of [[-.82,5.5],[.25,3.4],[1.77,2.9],[2.99,4.21],[2.18,6.18],[.53,5.94]]) {
    const mid = glassPoint((u+1.31)*.5,(v+5.29)*.5);
    strip(glassPoint(1.54,5.01),mid,.031,.027,.58);
    strip(mid,glassPoint(u,v),.02,.019,.36);
  }
}
