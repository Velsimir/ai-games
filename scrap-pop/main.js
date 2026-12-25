import * as THREE from 'three';
import { GAME_DEFAULTS } from './config.js';
import { createGame } from './game.js';

const STEP = 1 / 60, MAX_PARTICLES = 600;
const NO_SCROLL = new Set(['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space', 'PageUp', 'PageDown', 'Home', 'End']);
const $ = (id) => document.getElementById(id);

function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function boot() {
  const cfg = { kit: { step: STEP, timeScale: 1, shake: true, flash: true, particles: true, hitstop: true }, game: structuredClone(GAME_DEFAULTS) };
  const renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  document.body.prepend(renderer.domElement);
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x15171c);

  const kit = { scene, renderer, cfg, camera: null, state: 'ready', debug: { paused: false, god: false }, gui: null, rand: Math.random };
  let sizeW = 0, sizeH = 0;
  function resize() {
    if (!innerWidth || !innerHeight) return;
    sizeW = innerWidth;
    sizeH = innerHeight;
    renderer.setSize(sizeW, sizeH);
    if (!kit.camera) return;
    kit.camera.aspect = sizeW / sizeH;
    kit.camera.updateProjectionMatrix();
  }
  kit.usePerspective = ({ fov = 50, pos = [0, 12, 10], target = [0, 0, 0] } = {}) => {
    const cam = new THREE.PerspectiveCamera(fov, 1, 0.1, 500);
    cam.position.set(...pos);
    cam.lookAt(...target);
    kit.camera = cam;
    resize();
    return cam;
  };
  kit.add = (obj) => { scene.add(obj); return obj; };
  kit.randRange = (a, b) => a + (b - a) * kit.rand();
  kit.randInt = (a, b) => Math.floor(kit.randRange(a, b + 1));
  kit.chance = (p) => kit.rand() < p;
  kit.pick = (arr) => arr[Math.floor(kit.rand() * arr.length)];
  kit.message = (text) => { $('msg').textContent = text; };
  let toastTimer = 0;
  kit.toast = (text, sec = 1.6) => {
    $('toast').textContent = text;
    $('toast').style.opacity = 1;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { $('toast').style.opacity = 0; }, sec * 1000);
  };

  const particleMesh = new THREE.InstancedMesh(new THREE.OctahedronGeometry(0.75), new THREE.MeshBasicMaterial(), MAX_PARTICLES);
  particleMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  particleMesh.setColorAt(0, new THREE.Color(0xffffff));
  particleMesh.frustumCulled = false;
  particleMesh.count = 0;
  scene.add(particleMesh);
  const particles = [];
  const tmpM = new THREE.Matrix4(), tmpQ = new THREE.Quaternion(), tmpS = new THREE.Vector3();
  kit.burst = (pos, color = 0xffffff, count = 12, speed = 4, size = 0.15) => {
    const c = new THREE.Color(color);
    for (let i = 0; i < count && particles.length < MAX_PARTICLES; i++) {
      const v = new THREE.Vector3(Math.random() * 2 - 1, Math.random() * 1.4, Math.random() * 2 - 1).normalize();
      particles.push({ p: new THREE.Vector3().copy(pos), v: v.multiplyScalar(speed * (0.5 + Math.random())), life: 0, max: 0.35 + Math.random() * 0.3, size, color: c });
    }
  };
  function updateParticles(dt) {
    for (let i = particles.length - 1; i >= 0; i--) {
      const q = particles[i];
      q.life += dt;
      if (q.life >= q.max) { particles.splice(i, 1); continue; }
      q.v.y -= 9 * dt;
      q.p.addScaledVector(q.v, dt);
      if (q.p.y < 0) { q.p.y = 0; q.v.y *= -0.4; q.v.x *= 0.7; q.v.z *= 0.7; }
    }
    particles.forEach((q, i) => {
      tmpM.compose(q.p, tmpQ, tmpS.setScalar(q.size * (1 - q.life / q.max)));
      particleMesh.setMatrixAt(i, tmpM);
      particleMesh.setColorAt(i, q.color);
    });
    particleMesh.count = particles.length;
    particleMesh.visible = particles.length > 0;
    particleMesh.instanceMatrix.needsUpdate = true;
    particleMesh.instanceColor.needsUpdate = true;
  }

  const punches = new Map();
  kit.punch = (obj, amount = 0.3, dur = 0.18) => {
    const base = punches.get(obj)?.base ?? obj.scale.clone();
    punches.set(obj, { base, amount, dur, t: 0 });
  };
  function updatePunches(dt) {
    for (const [obj, p] of punches) {
      p.t += dt;
      const k = p.t / p.dur;
      if (k >= 1) { obj.scale.copy(p.base); punches.delete(obj); }
      else obj.scale.copy(p.base).multiplyScalar(1 + p.amount * Math.sin(Math.PI * k));
    }
  }

  const shake = { amp: 0, dur: 0, t: 0 };
  const camHome = new THREE.Vector3(), shakeOff = new THREE.Vector3();
  kit.shake = (amp = 0.15, dur = 0.2) => {
    const left = shake.t < shake.dur ? shake.amp * (1 - shake.t / shake.dur) : 0;
    if (amp >= left) Object.assign(shake, { amp, dur, t: 0 });
  };
  const flash = { t: 1, dur: 1, alpha: 0 };
  kit.flash = (color = '#ffffff', dur = 0.12, alpha = 0.5) => {
    $('flash').style.background = color;
    Object.assign(flash, { t: 0, dur, alpha });
  };
  let freeze = 0;
  kit.hitstop = (sec = 0.06) => { freeze = Math.max(freeze, sec); };
  kit.popText = () => {};

  const keysDown = new Set(), pressedNow = new Set();
  let overAt = 0;
  let game = null;
  kit.input = { isDown: (code) => keysDown.has(code), pressed: (code) => pressedNow.has(code), inject: (code) => press(code) };

  function startPlay() {
    kit.state = 'play';
    kit.message('');
  }
  function restart() {
    kit.rand = mulberry32(Date.now() & 0x7fffffff);
    for (const [obj, p] of punches) obj.scale.copy(p.base);
    punches.clear();
    particles.length = 0;
    pressedNow.clear();
    acc = 0;
    kit.message('');
    game.reset();
    kit.state = 'ready';
  }
  kit.restart = restart;
  kit.gameOver = (text) => {
    if (kit.state !== 'play') return false;
    kit.state = 'over';
    overAt = performance.now();
    kit.message(text);
    return true;
  };
  function press(code) {
    if (kit.state === 'over') {
      if (performance.now() - overAt > 400) { restart(); startPlay(); }
      return;
    }
    if (kit.state === 'ready') startPlay();
    pressedNow.add(code);
  }

  const focus = () => { try { window.focus(); } catch { keysDown.clear(); } };
  addEventListener('pointerdown', focus, true);
  addEventListener('keydown', (e) => {
    if (e.target?.tagName === 'INPUT') return;
    if (NO_SCROLL.has(e.code)) e.preventDefault();
    if (e.repeat) return;
    keysDown.add(e.code);
    press(e.code);
  });
  addEventListener('keyup', (e) => keysDown.delete(e.code));
  addEventListener('blur', () => keysDown.clear());
  addEventListener('wheel', (e) => e.preventDefault(), { passive: false });
  let downAt = null;
  renderer.domElement.addEventListener('pointerdown', (e) => { downAt = { x: e.clientX, y: e.clientY }; });
  addEventListener('pointerup', (e) => {
    if (!downAt) return;
    const near = Math.max(Math.abs(e.clientX - downAt.x), Math.abs(e.clientY - downAt.y)) < 24;
    downAt = null;
    if (near) press('Tap');
  });

  let acc = 0;
  game = createGame(kit);
  addEventListener('resize', resize);
  document.addEventListener('visibilitychange', resize);
  resize();
  restart();

  let loading = true;
  game.prepare(window.boot.set).catch((e) => console.warn(e)).finally(() => { restart(); loading = false; window.boot.done(); });

  let last = performance.now();
  function tick(now) {
    requestAnimationFrame(tick);
    if (innerWidth !== sizeW || innerHeight !== sizeH) resize();
    const dt = Math.max(0, Math.min((now - last) / 1000, 0.1));
    last = now;
    if (!sizeW || loading) return;
    if (freeze > 0) freeze -= dt;
    else if (kit.state === 'play') {
      acc = Math.min(acc + dt, STEP * 20);
      while (acc >= STEP) {
        game.update(STEP);
        pressedNow.clear();
        acc -= STEP;
        if (kit.state !== 'play') { acc = 0; break; }
      }
    }
    updateParticles(dt);
    updatePunches(dt);
    shake.t += dt;
    flash.t += dt;
    $('flash').style.opacity = flash.t < flash.dur ? flash.alpha * (1 - flash.t / flash.dur) : 0;
    game.frame(dt, acc / STEP);
    const k = shake.dur > 0 ? 1 - shake.t / shake.dur : 0;
    const off = shake.amp * k * k;
    if (k > 0 && Number.isFinite(off)) {
      camHome.copy(kit.camera.position);
      kit.camera.position.add(shakeOff.set((Math.random() * 2 - 1) * off, (Math.random() * 2 - 1) * off, 0).applyQuaternion(kit.camera.quaternion));
      try { renderer.render(scene, kit.camera); } finally { kit.camera.position.copy(camHome); }
    } else renderer.render(scene, kit.camera);
  }
  requestAnimationFrame(tick);
}

try { boot(); } catch (e) { console.error(e); window.boot.fail(); }
