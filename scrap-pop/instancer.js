import * as THREE from 'three';

const CAP = 160;

export function createInstancer(scene) {
  const pools = new Map();

  const shown = (o) => {
    for (; o; o = o.parent) if (!o.visible) return false;
    return true;
  };

  function add(mesh) {
    mesh.layers.set(1);
    if (!shown(mesh)) return;
    const key = `${mesh.geometry.id}|${mesh.material.id}`;
    let pool = pools.get(key);
    if (!pool) {
      pool = new THREE.InstancedMesh(mesh.geometry, mesh.material, CAP);
      pool.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
      pool.frustumCulled = false;
      pool.count = 0;
      scene.add(pool);
      pools.set(key, pool);
    }
    if (pool.count >= CAP) { mesh.layers.set(0); return; }
    pool.setMatrixAt(pool.count++, mesh.matrixWorld);
  }

  function begin() { for (const p of pools.values()) p.count = 0; }

  function end() {
    for (const p of pools.values()) {
      p.visible = p.count > 0;
      p.instanceMatrix.needsUpdate = true;
    }
  }

  return { begin, add, end };
}
