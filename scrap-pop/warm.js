import * as THREE from 'three';
import { hullMat, toon } from './style.js';

const basic = (o) => new THREE.MeshBasicMaterial(o);
const CREW = [['walker', [0, 1, 2, 3, 4]], ['drone', [1, 2, 3]], ['thrower', [2, 3, 4]]];
let kiln = null;

function makeKiln() {
  const geo = new THREE.BoxGeometry(1, 1, 1);
  geo.setAttribute('color', new THREE.BufferAttribute(new Float32Array(geo.attributes.position.count * 3).fill(1), 3));
  const dot = document.createElement('canvas');
  dot.width = dot.height = 4;
  const map = new THREE.CanvasTexture(dot), g = new THREE.Group(), vc = toon({ vc: true }), plain = toon();
  const mesh = (m) => g.add(new THREE.Mesh(geo, m));
  const many = (m, tint) => {
    const q = new THREE.InstancedMesh(geo, m, 1);
    q.setMatrixAt(0, new THREE.Matrix4());
    if (tint) q.setColorAt(0, new THREE.Color(1, 1, 1));
    g.add(q);
  };
  for (const side of [THREE.FrontSide, THREE.BackSide, THREE.DoubleSide]) for (const fog of [true, false]) for (const transparent of [true, false]) {
    const m = basic({ side, fog, transparent });
    mesh(m);
    if (!transparent) many(m);
  }
  for (const m of [basic({ map }), basic({ map, transparent: true }), basic({ map, polygonOffset: true }), basic({ vertexColors: true }), vc, plain, hullMat]) { mesh(m); many(m); }
  many(vc, true);
  many(plain, true);
  g.add(new THREE.Sprite(new THREE.SpriteMaterial({ map, transparent: true, fog: false, depthTest: false, depthWrite: false })));
  g.scale.setScalar(0.0001);
  return g;
}

export async function warmUp(kit, G, step = () => 0) {
  const { scene, renderer } = kit, cam = G.cam, was = [], pause = () => new Promise((r) => setTimeout(r, 16));
  kiln ??= makeKiln();
  for (const [type, chain] of CREW) G.enemies.make(type, { x: 0, y: type === 'drone' ? 6 : 0, z: -6 }, chain, { instant: true });
  scene.add(kiln);
  G.rainbow.prime(true);
  try {
    for (const q of G.fx.prime()) renderer.initTexture(q);
    step(0.2);
    await pause();
    scene.traverse((o) => {
      was.push([o, o.visible, o.frustumCulled, o.count]);
      o.visible = true;
      o.frustumCulled = false;
      if (o.isInstancedMesh && !o.count) o.count = 1;
    });
    await Promise.race([renderer.compileAsync(scene, cam), new Promise((r) => setTimeout(r, 8000))]);
    step(0.7);
    await pause();
    const mask = cam.layers.mask, gl = renderer.getContext();
    cam.layers.enableAll();
    renderer.render(scene, cam);
    gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(4));
    cam.layers.mask = mask;
  } finally {
    for (const [o, visible, culled, count] of was) { o.visible = visible; o.frustumCulled = culled; if (o.isInstancedMesh) o.count = count; }
    scene.remove(kiln);
    await pause();
    G.rainbow.prime(false);
  }
  step(1);
}
