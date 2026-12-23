import * as THREE from 'three';

const clamp = THREE.MathUtils.clamp;
const POSE_TIME = 4 / 60;
const KINDS = { pop: 'stopPop', fist: 'stopFist', part: 'stopPart', final: 'stopFinal' };

export function createStutter(G) {
  const { kit, cam } = G;
  const items = [];
  const stats = { total: 0, stops: 0, short: 0, log: [] };
  const right = new THREE.Vector3(), up = new THREE.Vector3(), tv = new THREE.Vector3();
  let clock = 0, t = 0, dur = 0, lastEnd = -9, frameNo = 0;

  const active = () => items.length > 0;

  function hit(kind, item) {
    const g = kit.cfg.game;
    const series = (kind === 'pop' || kind === 'part') && clock - lastEnd < g.stopSeriesGap;
    const want = series ? g.stopSeries : g[KINDS[kind]];
    if (!items.length) {
      t = 0; dur = want;
      stats.total += want;
      stats.stops++;
      if (series) stats.short++;
      stats.log.push(`${kind}:${Math.round(want * 60)}`);
      if (stats.log.length > 60) stats.log.shift();
      kit.hitstop(want);
    } else if (want > dur && !series) {
      stats.total += want - dur;
      dur = want;
      kit.hitstop(want - t);
    }
    const o = item.obj;
    items.push({ ...item, offset: new THREE.Vector3(), scale: o?.scale.clone() });
    if (item.pose) o.rotation.order = 'YXZ';
    item.rig?.setState?.(1);
  }

  function unshake() {
    for (const it of items) {
      if (!it.obj) continue;
      it.obj.position.sub(it.offset);
      it.offset.set(0, 0, 0);
    }
  }

  function flush() {
    if (!items.length) return;
    unshake();
    const list = items.splice(0);
    lastEnd = clock;
    list.forEach((it) => {
      if (it.keep && it.pose) {
        it.obj.rotation.x = 0;
        it.obj.scale.copy(it.scale);
      }
      it.finish?.();
    });
  }

  const wave = () => (items.length ? (Math.floor(t * 60 + 0.5) % 2 ? 1 : -1) * Math.max(0, 1 - (t - 1 / 60) / dur) : 0);

  function shake(dt) {
    clock += dt;
    if (!items.length) return;
    t += dt;
    frameNo++;
    const k = wave();
    right.set(1, 0, 0).applyQuaternion(cam.quaternion).setY(0).normalize();
    up.set(0, 1, 0);
    for (const it of items) {
      const o = it.obj;
      if (!o) continue;
      if (it.pose) {
        const u = Math.min(1, t / POSE_TIME);
        o.rotation.x = (it.air ? -0.45 : -0.3) * u;
        o.scale.set(it.scale.x * (1 + 0.1 * u), it.scale.y * (1 - 0.1 * u), it.scale.z * (1 + 0.1 * u));
      }
      o.getWorldPosition(tv);
      const amp = kit.cfg.game.stopShake * clamp(tv.distanceTo(cam.position) / 8, 0.6, 3);
      it.offset.copy(right).multiplyScalar(amp * k);
      if (it.air) it.offset.addScaledVector(up, amp * k * (frameNo % 4 < 2 ? 0.8 : -0.8));
      o.position.add(it.offset);
      it.rig?.setState?.(1);
    }
  }

  function reset() {
    unshake();
    items.splice(0).forEach((it) => it.drop?.());
    clock = 0; t = 0; dur = 0; lastEnd = -9;
    Object.assign(stats, { total: 0, stops: 0, short: 0 });
    stats.log.length = 0;
  }

  return { hit, flush, shake, unshake, reset, active, wave, items, stats };
}
