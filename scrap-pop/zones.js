import * as THREE from 'three';

const PI = Math.PI;

export function createZones(G) {
  const { kit } = G;
  const flat = (color, opacity, order) => new THREE.MeshBasicMaterial({ color, transparent: true, opacity, depthWrite: false, fog: false, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -4 - order, polygonOffsetUnits: -4 - order });
  const fillMat = flat(0xff1a2a, 0.24, 0), growMat = flat(0xff1a2a, 0.46, 1), edgeMat = flat(0xff2030, 0.95, 2), inkMat = flat(0x14101f, 0.8, 1);
  const disc = new THREE.CircleGeometry(1, 40).rotateX(-PI / 2);
  const ring = new THREE.RingGeometry(0.91, 1, 48).rotateX(-PI / 2);
  const ringInk = new THREE.RingGeometry(1, 1.045, 48).rotateX(-PI / 2);
  const quad = new THREE.PlaneGeometry(1, 1).rotateX(-PI / 2);
  const list = [];
  const stats = { shown: 0, hits: 0, dodged: 0 };

  const mesh = (geo, mat, parent, y) => { const m = new THREE.Mesh(geo, mat); m.position.y = y; m.renderOrder = 4; parent.add(m); return m; };

  function add(o) {
    const g = new THREE.Group();
    g.position.set(o.x, 0, o.z);
    const z = { ...o, t: 0, time: o.time ?? kit.cfg.game.zoneTime, g, delay: o.delay ?? 0 };
    if (o.shape === 'circle') {
      mesh(disc, fillMat, g, 0.05).scale.setScalar(o.r);
      z.grow = mesh(disc, growMat, g, 0.06);
      mesh(ring, edgeMat, g, 0.07).scale.setScalar(o.r);
      mesh(ringInk, inkMat, g, 0.07).scale.setScalar(o.r);
    } else {
      g.rotation.y = o.angle;
      const body = mesh(quad, fillMat, g, 0.05);
      body.scale.set(o.w, 1, o.len);
      body.position.z = o.len / 2;
      z.grow = mesh(quad, growMat, g, 0.06);
      [-1, 1].forEach((sd) => {
        const e = mesh(quad, edgeMat, g, 0.07);
        e.scale.set(0.24, 1, o.len);
        e.position.set(sd * (o.w / 2 - 0.12), 0.07, o.len / 2);
        const k = mesh(quad, inkMat, g, 0.07);
        k.scale.set(0.1, 1, o.len);
        k.position.set(sd * (o.w / 2 + 0.05), 0.07, o.len / 2);
      });
    }
    g.visible = z.delay <= 0;
    kit.add(g);
    list.push(z);
    stats.shown++;
    return z;
  }

  function inside(z, x, zz) {
    if (z.shape === 'circle') return Math.hypot(x - z.x, zz - z.z) < z.r;
    const dx = x - z.x, dz = zz - z.z;
    const c = Math.cos(z.angle), s = Math.sin(z.angle);
    const lx = dx * c - dz * s, lz = dx * s + dz * c;
    return Math.abs(lx) < z.w / 2 && lz > 0 && lz < z.len;
  }

  const threat = () => list.find((z) => z.delay <= 0 && inside(z, G.player.x, G.player.z) && G.player.y < 0.7) ?? null;

  function update(dt) {
    for (let i = list.length - 1; i >= 0; i--) {
      const z = list[i];
      if (z.delay > 0) { z.delay -= dt; z.g.visible = z.delay <= 0; continue; }
      z.t += dt;
      const u = Math.min(1, z.t / z.time);
      if (z.shape === 'circle') z.grow.scale.setScalar(Math.max(0.01, z.r * u));
      else { z.grow.scale.set(z.w, 1, Math.max(0.01, z.len * u)); z.grow.position.z = (z.len * u) / 2; }
      z.onTick?.(u, z);
      if (z.t >= z.time) {
        const hit = inside(z, G.player.x, G.player.z) && G.player.y < 0.7 && G.hurt(z.g.position);
        if (hit) stats.hits++; else stats.dodged++;
        z.onHit?.(z, !!hit);
        kit.scene.remove(z.g);
        list.splice(i, 1);
      }
    }
    edgeMat.opacity = 0.7 + 0.3 * Math.abs(Math.sin(performance.now() / 90));
  }

  function reset() {
    list.forEach((z) => { z.onCancel?.(); kit.scene.remove(z.g); });
    list.length = 0;
    Object.assign(stats, { shown: 0, hits: 0, dodged: 0 });
  }

  return { add, update, reset, inside, threat, list, stats };
}
