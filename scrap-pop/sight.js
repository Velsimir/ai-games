import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { PALETTE } from './config.js';
import { SP } from './chain.js';

const CAP = 16;

export function createSight(G) {
  const { kit, world, chain } = G;
  const part = (w, h, d, x, y) => new THREE.BoxGeometry(w, h, d).translate(x, y, 0);
  const walker = mergeGeometries([part(1.3, 1, 0.9, 0, 4.5), part(2, 2.1, 1, 0, 2.75), part(0.5, 1.9, 0.6, -1.3, 2.7), part(0.5, 1.9, 0.6, 1.3, 2.7), part(0.6, 1.5, 0.7, -0.55, 0.85), part(0.6, 1.5, 0.7, 0.55, 0.85)]);
  const mat = new THREE.ShaderMaterial({
    uniforms: { uCell: { value: 3 } },
    depthFunc: THREE.GreaterDepth,
    depthWrite: false,
    vertexShader: `
      varying vec3 vC;
      void main() {
        vC = instanceColor;
        gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.0);
      }`,
    fragmentShader: `
      uniform float uCell;
      varying vec3 vC;
      void main() {
        vec2 q = floor(gl_FragCoord.xy / uCell);
        if (mod(q.x + q.y, 2.0) > 0.5) discard;
        gl_FragColor = vec4(vC, 1.0);
        #include <colorspace_fragment>
      }`,
  });
  const mk = (geo) => {
    const m = new THREE.InstancedMesh(geo, mat, CAP);
    m.frustumCulled = false;
    m.renderOrder = 5;
    m.setColorAt(0, new THREE.Color(0xffffff));
    m.count = 0;
    m.visible = false;
    kit.scene.add(m);
    return m;
  };
  const bodies = mk(walker), drones = mk(new THREE.OctahedronGeometry(0.55));

  const st = { smart: true, silhouettes: true, t: 0, seenT: 0, last: -9, clock: 0 };
  const stats = { total: 0, bad: 0, swaps: 0, ghosts: 0 };
  const eye = new THREE.Vector3(), p = new THREE.Vector3();
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), sc = new THREE.Vector3(), at = new THREE.Vector3(), col = new THREE.Color(), up = new THREE.Vector3(0, 1, 0);
  let seen = new Set();

  const dist = (r) => Math.hypot(r.g.position.x - G.player.x, r.g.position.z - G.player.z);
  const range = () => (G.boss.state.active ? 34 : 26);

  function visible(r) {
    eye.set(G.player.x, G.player.y + 1.7, G.player.z);
    for (let i = 0; i < r.chain.length; i++) {
      chain.toWorld(r, 0, chain.slotY(r, i), r.cz, p);
      if (world.los(eye, p)) return true;
    }
    return false;
  }

  function look() {
    seen = new Set();
    for (const r of G.robots) if (visible(r)) seen.add(r);
  }

  function targets() {
    const all = G.robots.filter((r) => !r.dead && !r.noHit && r.chain.some((it) => it.c >= 0));
    const vis = all.filter((r) => seen.has(r) && dist(r) <= range()).sort((a, b) => dist(a) - dist(b));
    if (vis.length || !all.length) return vis;
    return [all.reduce((a, b) => (dist(b) < dist(a) ? b : a))];
  }

  const fits = (c, list) => list.some((r) => r.chain.some((it) => it.c === c));

  function best(list) {
    for (const r of list) {
      const a = r.chain.map((it) => it.c);
      const pair = a.find((c, i) => c >= 0 && a[i + 1] === c);
      if (pair !== undefined) return pair;
    }
    return list[0].chain.find((it) => it.c >= 0).c;
  }

  function refill() {
    look();
    const list = targets();
    const pool = list.flatMap((r) => r.chain.map((it) => it.c)).filter((c) => c >= 0);
    if (!pool.length) return;
    G.mag().forEach((it, i) => { it.c = i ? kit.pick(pool) : best(list); });
  }

  function update(dt) {
    st.clock += dt;
    st.seenT -= dt;
    if (st.seenT <= 0) { st.seenT = 0.2; look(); }
    const mag = G.mag();
    if (mag.length < 2 || G.rainbow.on()) return;
    const list = targets();
    if (!list.length) return;
    const ok = fits(mag[0].c, list) || fits(mag[1].c, list);
    stats.total += dt;
    if (!ok) stats.bad += dt;
    st.t -= dt;
    if (!st.smart || ok || st.t > 0) return;
    st.t = 0.35;
    if (st.clock - st.last < 1) return;
    st.last = st.clock;
    stats.swaps++;
    G.setNext(best(list));
  }

  function neededColor(r) {
    const mag = G.mag();
    const a = r.chain.map((it) => it.c).filter((c) => c >= 0);
    if (mag[0] && a.includes(mag[0].c)) return mag[0].c;
    return a[0];
  }

  function frame() {
    let nb = 0, nd = 0;
    const show = st.silhouettes && kit.state === 'play' && !G.cine;
    if (show) {
      for (const r of G.robots) {
        if (r.type === 'part' || seen.has(r) || !r.g.visible || !r.chain.length) continue;
        const c = neededColor(r);
        if (c === undefined) continue;
        col.setHex(PALETTE[c]);
        q.setFromAxisAngle(up, r.g.rotation.y);
        if (r.type === 'drone') {
          if (nd >= CAP) continue;
          m4.compose(at.copy(r.g.position).setY(r.g.position.y + 0.4), q, sc.setScalar(1));
          drones.setMatrixAt(nd, m4);
          drones.setColorAt(nd++, col);
        } else {
          if (nb >= CAP) continue;
          m4.compose(r.g.position, q, sc.setScalar(G.S));
          bodies.setMatrixAt(nb, m4);
          bodies.setColorAt(nb++, col);
        }
      }
    }
    mat.uniforms.uCell.value = Math.max(2, Math.round(3 * kit.renderer.getPixelRatio()));
    [[bodies, nb], [drones, nd]].forEach(([m, n]) => {
      m.count = n;
      m.visible = n > 0;
      m.instanceMatrix.needsUpdate = true;
      m.instanceColor.needsUpdate = true;
    });
    stats.ghosts = nb + nd;
  }

  function reset() {
    seen = new Set();
    Object.assign(st, { t: 0, seenT: 0, last: -9, clock: 0 });
    Object.assign(stats, { total: 0, bad: 0, swaps: 0, ghosts: 0 });
    bodies.count = drones.count = 0;
    bodies.visible = drones.visible = false;
  }

  return { update, frame, reset, refill, visible, seen: (r) => seen.has(r), targets, state: st, stats };
}
