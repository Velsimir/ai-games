import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { GEO, EYE, HEIGHT } from './geo.js';
import { Gaze, crowd, crowdMat, old } from './eyes.js';
import { S, TEX, MARK, mat } from './style.js';
import { Shards } from './fx.js';
import { CFG, bossOf, bossHp } from './cfg.js';
import { key } from './board.js';
import { SWAPS, swapAngles, swapPose } from './swap.js';

const C = new THREE.Color(), M = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(), P = new THREE.Vector3(), V = new THREE.Vector3();
const FLAT = new THREE.Quaternion().setFromEuler(new THREE.Euler(-Math.PI / 2, 0, 0)), ID = new THREE.Quaternion(), ZERO = new THREE.Matrix4().makeScale(0, 0, 0);
const TURN = [0, 1, 2, 3].map((k) => new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), (k * Math.PI) / 2));
const lerp = (a, b, k) => a + (b - a) * k, clamp = (v, a, b) => Math.max(a, Math.min(b, v)), ease = (r, dt) => 1 - Math.exp(-r * dt);
const TYPES = ['pawn', 'rook', 'bishop', 'knight'];
const BACK = 5, ROWS = 19, FAR = 11.2, DIST = 16, TOP = -2.9, POSE = {};

export class View {
  constructor(canvas) {
    const R = (this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' }));
    R.shadowMap.enabled = true;
    R.shadowMap.type = THREE.PCFShadowMap;
    R.toneMapping = THREE.NoToneMapping;
    R.info.autoReset = false;
    const sc = (this.scene = new THREE.Scene());
    sc.environment = new THREE.PMREMGenerator(R).fromScene(new RoomEnvironment(), 0.04).texture;
    sc.environmentIntensity = S.env;
    sc.background = this.sky();
    sc.fog = new THREE.Fog(S.haze || S.sky[1], ...S.fog);
    sc.add(new THREE.HemisphereLight(...S.hemi));
    const sun = (this.sun = new THREE.DirectionalLight(S.sun, S.power));
    sun.castShadow = true;
    sun.shadow.mapSize.set(1024, 1024);
    Object.assign(sun.shadow.camera, { left: -9, right: 9, top: 16, bottom: -7, near: 1, far: 40 });
    sun.shadow.bias = -0.002;
    sun.shadow.normalBias = 0.04;
    sc.add(sun, sun.target);
    this.cam = new THREE.PerspectiveCamera(60, 1, 0.1, 80);
    this.shards = new Shards(sc);
    this.build();
    this.camU = 1;
    this.camX = 0;
    this.trauma = 0;
    this.t = 0;
    this.cine = 0;
    this.far = FAR;
    this.sq = 0;
    this.sqv = 0;
    this.dip = 0;
    this.dipv = 0;
    this.rip = [];
    this.lean = 0;
    this.lastX = 3;
    this.zap = { cells: [], l: 0 };
    this.beat = 0;
    this.crownPop = 0;
    this.shieldFlash = 0;
    this.pops = [];
    this.flash = 0;
    this.pain = 0;
    this.poke = 0;
    this.bossPos = new THREE.Vector3();
    this.warm();
  }
  warm() {
    const R = this.renderer;
    for (const q of [...TEX.crack, TEX.gzhel, ...Object.values(MARK)]) R.initTexture(q);
    R.compile(this.scene, this.cam);
  }
  heat() { return (this.hot = (this.hot || Promise.resolve()).then(() => this.bake()).catch((e) => console.warn('heat', e))); }
  async bake() {
    const R = this.renderer, gl = R.getContext(), was = [], part = this.art?.pawn?.part;
    this.render();
    this.scene.traverse((o) => {
      was.push([o, o.visible, o.frustumCulled, o.count]);
      o.visible = true;
      o.frustumCulled = false;
      if (o.isInstancedMesh && !o.count) o.count = 1;
    });
    const body = this.smash?.body, old = body?.geometry;
    if (part) body.geometry = part;
    try {
      R.setRenderTarget(this.look?.rt || null);
      const all = R.compileAsync(this.scene, this.cam);
      R.setRenderTarget(null);
      await Promise.race([all, new Promise((ok) => setTimeout(ok, 6000))]);
      this.render();
      gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(4));
    } finally {
      R.setRenderTarget(null);
      if (part) body.geometry = old;
      for (const [o, a, b, c] of was) { o.visible = a; o.frustumCulled = b; if (o.isInstancedMesh) o.count = c; }
    }
    this.render();
  }
  sky() {
    const c = document.createElement('canvas');
    c.width = 4;
    c.height = 256;
    const x = c.getContext('2d'), g = x.createLinearGradient(0, 0, 0, 256);
    g.addColorStop(0, S.sky[0]);
    g.addColorStop(0.45, S.sky[1]);
    g.addColorStop(1, S.sky[0]);
    x.fillStyle = g;
    x.fillRect(0, 0, 4, 256);
    S.paint?.(x);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }
  inst(g, m, n, shadow = false) {
    const i = new THREE.InstancedMesh(g, m, n);
    i.frustumCulled = false;
    i.castShadow = shadow;
    for (let k = 0; k < n; k++) i.setMatrixAt(k, ZERO);
    this.scene.add(i);
    return i;
  }
  build() {
    const mark = (t) => new THREE.MeshBasicMaterial({ map: MARK[t], transparent: true, depthWrite: false, fog: false, polygonOffset: true, polygonOffsetFactor: -2 });
    const plane = new THREE.PlaneGeometry(1, 1);
    this.cells = this.inst(GEO.cell, mat('cell'), ROWS * 8);
    this.cells.receiveShadow = true;
    this.cells.setColorAt(0, C.set('#fff'));
    this.red = this.inst(plane, mark('danger'), 110);
    this.num = this.inst(plane, mark('n1'), 110);
    this.gold = this.inst(plane, mark('bonus'), 6);
    this.pit = this.inst(plane, mark('hole'), 40);
    this.ray = this.inst(new THREE.CylinderGeometry(0.42, 0.42, 1.7, 20, 1, true), new THREE.MeshBasicMaterial({ map: MARK.beam, transparent: true, depthWrite: false, side: THREE.DoubleSide, fog: false }), 6);
    this.bolt = this.inst(new THREE.BoxGeometry(0.8, 1, 0.8), new THREE.MeshBasicMaterial({ color: '#fff0d0', transparent: true, opacity: 0.9, fog: false }), 40);
    this.next = new THREE.Mesh(plane, mark('next'));
    this.next.quaternion.copy(FLAT);
    this.scene.add(this.next);
    [this.pit, this.red, this.gold, this.next, this.ray, this.bolt].forEach((o, i) => { o.renderOrder = i + 1; });
    const foeM = mat('foe');
    this.foes = Object.fromEntries(TYPES.map((t) => { const i = this.inst(GEO[t], foeM, 40, true); i.setColorAt(0, C.set('#fff')); return [t, i]; }));
    this.eyes = Object.fromEntries(TYPES.map((t) => { const i = this.inst(new THREE.BufferGeometry(), crowdMat(), 40); crowd(i, old(EYE[t]), 12); return [t, i]; }));
    this.goldM = mat('gold');
    this.meM = mat('me');
    this.me = new THREE.Group();
    this.scene.add(this.me);
    this.discs = new THREE.InstancedMesh(GEO.checker, mat('disc'), CFG.maxDiscs);
    this.discs.frustumCulled = false;
    this.discs.castShadow = true;
    this.discPop = new Float32Array(CFG.maxDiscs);
    this.head = new THREE.Mesh(GEO.checker, this.meM);
    this.head.castShadow = true;
    const veil = (color, opacity) => new THREE.MeshStandardMaterial({ color, transparent: true, opacity, roughness: 0.4 });
    this.ghost = new THREE.Group();
    this.ghostHead = new THREE.Mesh(GEO.checker, veil(S.me, 0.62));
    this.ghostDiscs = new THREE.InstancedMesh(GEO.checker, veil('#ffffff', 0.5), CFG.maxDiscs);
    this.ghostDiscs.frustumCulled = false;
    this.ghost.add(this.ghostDiscs, this.ghostHead);
    this.ghost.visible = false;
    this.scene.add(this.ghost);
    this.fallen = [];
    this.drop = this.inst(GEO.checker, mat('disc'), 8, true);
    this.sway = 0;
    this.crown = new THREE.Mesh(GEO.crown, this.goldM);
    this.crown.scale.setScalar(1.15);
    this.me.add(this.discs, this.head, this.crown);
    this.fly = this.inst(GEO.checker, this.goldM, 14);
    this.shield = new THREE.Mesh(new THREE.PlaneGeometry(8, 1.7), new THREE.MeshBasicMaterial({ map: MARK.shield, transparent: true, depthWrite: false, side: THREE.DoubleSide, fog: false }));
    this.shield.renderOrder = 8;
    this.scene.add(this.shield);
    this.bosses = [0, 1].map(() => {
      const m = mat('boss', { emissive: '#ff1020', emissiveIntensity: 0, fog: false }), g = new THREE.Group(), body = new THREE.Mesh(GEO.pawn, m), eye = new Gaze(new THREE.MeshBasicMaterial({ vertexColors: true, fog: false }));
      g.add(body, eye);
      this.scene.add(g);
      return { g, m, body, eye, n: 0, hit: 0 };
    });
    this.vases = this.inst(GEO.vase, mat('prop'), 12);
    this.vase = Array.from({ length: 12 }, (_, i) => ({ u: i * 3, x: (i % 2 ? 1 : -1) * (7.6 + Math.random() * 2.6), y: -2.4 + Math.random() * 2, r: Math.random() * 6, z: 0.7 + Math.random() * 0.5 }));
    this.vases.visible = S.props;
    S.build?.(this);
  }
  resize(w, h, dpr) {
    this.w = w;
    this.h = h;
    this.land = w > h;
    this.renderer.setPixelRatio(dpr);
    this.renderer.setSize(w, h, false);
    this.cam.aspect = w / h;
  }
  reset(g) {
    this.camU = g.hero.z;
    this.camX = g.hero.x - 3.5;
    this.lastX = g.hero.x;
    this.far = 1.5;
    this.trauma = 0;
    this.zap.l = 0;
    this.pops.length = 0;
    this.rip.length = 0;
    this.goldAt = null;
    this.flash = 0;
    this.pain = 0;
    this.meHide = false;
    this.smash?.stop();
    this.fallen.length = 0;
    this.sway = 0;
  }
  goal(g, t) { if (g.boss.n === 1 && !this.title) this.pop({ s: t('goal'), z: 46, m: 1.7, c: '#ffe25a', mid: 1 }); }
  beatAt(L) { return ((L.t - 0.3) * 0.5) % 1; }
  shake(v) { this.trauma = Math.min(1, this.trauma + v); }
  pop(o) { this.pops.push({ l: o.m, ...o }); if (this.pops.length > 14) this.pops.shift(); }
  on(e, g, t) {
    const f = this.shards, x = (e.a ?? 0) - 3.5, z = -(e.u ?? 0), B = this.bossPos;
    if (e.k === 'start') { this.reset(g); this.goal(g, t); }
    if (e.k === 'land') {
      this.thud(e.a, e.u, e.king ? 0.34 : 0.24, e.king ? 1.25 : 1);
      this.shake(e.king ? 0.3 : 0.2);
      f.burst(x, 0.03, z, e.king ? 9 : 6, e.king ? 2.6 : 2.1, e.king ? [S.gold, '#fff'] : S.chips, e.king ? 1 : 0.6, 0.3, 0.1);
    }
    if (e.k === 'swipe') { this.poke = e.d; }
    if (e.k === 'capture') {
      f.burst(x, 0.1, z, e.king ? 11 : 24, 4.8);
      this.shake(e.king ? 0.14 : 0.36 + Math.min(e.combo, 10) * 0.018);
      this.thud(e.a, e.u, e.king ? 0.2 : 0.4, e.king ? 0.4 : 0.9);
      if (e.gain) { this.discPop[Math.max(0, g.hero.discs - 1)] = 1; this.pop({ a: e.a, u: e.u, s: '+1', z: 26 + Math.min(20, e.combo * 2), m: 0.6, c: '#ffffff' }); }
      else if (!e.king && !e.over) this.pop({ a: e.a, u: e.u, s: t('full'), z: 20, m: 0.5, c: '#ffe25a' });
    }
    if (e.k === 'lessonRep') this.pop({ s: t('right'), z: 40, m: 0.9, c: '#6dff9d', mid: 1 });
    if (e.k === 'lessonDone') this.pop({ s: t('gotit'), z: 40, m: 0.9, c: '#6dff9d', mid: 1 });
    if (e.k === 'wobble') { this.shake(0.12 + e.n * 0.08); if (e.n === 1) this.pop({ w: [x, 2.7, z], s: t('wobble'), z: 26, m: 1, c: '#ffe25a' }); }
    if (e.k === 'topple') {
      const side = Math.sin(this.t * 7) > 0 ? 1 : -1, H = Math.min(0.245, 1.65 / CFG.maxDiscs);
      this.bosses[this.cur].eye.joy = 1;
      this.pain = 0.5;
      this.shake(0.6);
      this.sqv += 40;
      f.burst(x, 0.8, z, 26, 4.4, S.shards, 1);
      for (let i = 0; i < e.n; i++) this.fallen.push({ p: [x + side * 0.12 * i, (CFG.overLeft + i) * H + 0.3, z], v: [side * (1.4 + i * 0.5), 2.2 + i * 0.35, 0.6 - Math.random() * 1.6], r: 0, w: side * (5 + i * 1.3), t: 0 });
      this.pop({ a: e.a, u: e.u, s: '−' + e.n, z: 44, m: 0.9, c: '#ff5a5a' });
      this.pop({ s: t('topple'), z: 38, m: 1.3, c: '#ff8a7a', mid: 1 });
    }
    if (e.k === 'shatter') f.burst(x, 0.1, z, 12, 3.4);
    if (e.k === 'shot') { this.sqv += 16; this.shake(e.gold ? 0.16 : 0.09); f.burst(x, 0.2, z, 4, 2, [S.gold, '#fff'], 0.7); }
    if (e.k === 'bossHit') {
      const b = this.bosses[this.cur];
      b.hit = 1;
      b.eye.hit(e.n);
      this.shake(e.n > 1 ? 0.24 : 0.14);
      f.burst(B.x + (Math.random() - 0.5) * 2, B.y, B.z + 2.6, 6 + Math.min(6, e.n) * 2, 5, S.shards, 2);
    }
    if (e.k === 'blocked') { this.bosses[this.cur].eye.smug = 0.9; this.shieldFlash = 1; this.pop({ a: 3.5, u: (g.board.shield?.u ?? g.hero.u + 6), s: t('shield'), z: 26, m: 0.5, c: '#bfe0ff' }); }
    if (e.k === 'shieldBreak') { this.shake(0.4); for (let a = 0; a < 8; a++) f.burst(a - 3.5, 0.6, z, 5, 3.4, ['#5a96ff', '#ffffff', '#1b3fb5']); this.pop({ s: t('shieldBreak'), z: 34, m: 0.8, c: '#bfe0ff', mid: 1 }); }
    if (e.k === 'bossDie') {
      const b = this.bosses[this.cur], q = b.s.t, part = this.art?.[q].part;
      this.flash = 1;
      this.trauma = 1;
      f.burst(B.x, B.y - 3, B.z + 1.5, part ? 90 : 200, 11, [...S.shards, S.gold], part ? 2.4 : 4.6, 2.2, 6.5);
      this.pop({ s: t('broken'), z: 58, m: 1.1, c: '#ffe25a', mid: 1 });
      b.hit = 1;
      if (part) this.smash.start(b.g, part, this.art[q].map, this.gaze[q], !this.shut, HEIGHT[q], this.camU, !!g.boss.swap?.grounded);
    }
    if (e.k === 'swap') this.shake(0.3);
    if (e.k === 'crack') { this.shake(0.5); this.bosses[this.cur].hit = 1; f.burst(B.x, B.y - 1, B.z + 2.6, 40, 6, S.shards, 2.4, 1.6, 3); this.pop({ s: t('crack' + e.n), z: 36, m: 1.2, c: '#ffe25a', mid: 1 }); }
    if (e.k === 'rage') { this.bosses[this.cur].eye.flare = 0.3; this.shake(0.6); this.bosses[this.cur].hit = 0.6; f.burst(B.x, B.y, B.z + 2.6, 26, 6, [S.danger, '#ffffff'], 2, 1.6, 2); this.pop({ s: t(e.n > 1 ? 'rageMore' : 'rage'), z: 36, m: 1.4, c: '#ff6a6a', mid: 1 }); }
    if (e.k === 'bossIn') { this.trauma = 0.8; f.burst(0, 0.1, -(this.camU + FAR), 34, 6, S.chips, 2, 3.8, 0.2); this.pop({ s: t('boss_' + bossOf(e.n).t), z: 46, m: 1.2, c: '#ffffff', mid: 1 }); }
    if (e.k === 'warn' || e.k === 'count') this.beat = 1;
    if (e.k === 'strike' || e.k === 'slam') {
      this.zap.cells = e.k === 'strike' ? e.cells : [];
      this.zap.l = 1;
      this.shake(e.k === 'slam' ? 0.75 : 0.36);
      for (const c of e.cells) if (Math.random() < (e.k === 'slam' ? 1 : 0.4)) f.burst((c % 8) - 3.5, 0.1, -Math.floor(c / 8), e.k === 'slam' ? 5 : 2, 3, e.k === 'slam' ? S.shards : [S.danger, '#fff']);
    }
    if (e.k === 'hurt') { this.bosses[this.cur].eye.joy = 1; this.pain = 1; this.shake(0.55); f.burst(x, 0.2, z, 16 * e.n, 4); this.pop({ a: e.a, u: e.u, s: '−' + e.n, z: 44, m: 0.8, c: '#ff5a5a' }); }
    if (e.k === 'bump') this.shake(0.3);
    if (e.k === 'crown') { this.crownPop = 1; f.burst(x, 0.3, z, 26, 5, [S.gold, '#fff']); }
    if (e.k === 'uncrown') f.burst(x, 0.8, z, 14, 3, [S.gold, '#fff']);
    if (e.k === 'gold') f.burst(x, 0.1, z, 8, 2.4, [S.gold, '#fff']);
    if (e.k === 'die') { this.meHide = e.why !== 'hole' && e.why !== 'collapse'; this.pain = 1; this.trauma = 1; f.burst(x, 0.3, z, 60, 6, [S.me, '#ffb0a8', '#fff', S.cobalt], 1.4); }
  }
  watch(x, y) { this.gazeAt = V.set((x / this.w) * 2 - 1, 1 - (y / this.h) * 2, 0.5).unproject(this.cam).sub(this.cam.position).normalize().multiplyScalar(5).add(this.cam.position).clone(); }
  thud(a, u, p, k) {
    this.sqv += 34 * k;
    this.dipv += 5 * k;
    this.rip.push({ a, u, p, t: 0 });
    if (this.rip.length > 4) this.rip.shift();
  }
  wave(a, u) {
    let y = 0;
    for (const r of this.rip) {
      const d = Math.hypot(a - r.a, u - r.u), t = r.t - d * 0.05;
      if (t > 0 && d < 4) y -= r.p * Math.exp(-d * 0.75 - t * 8) * Math.cos(t * 21);
    }
    return y;
  }
  springs(dt) {
    for (let k = dt; k > 1e-5; k -= 0.008) {
      const s = Math.min(k, 0.008);
      this.sqv += (-this.sq * 760 - this.sqv * 21) * s;
      this.sq += this.sqv * s;
      this.dipv += (-this.dip * 420 - this.dipv * 24) * s;
      this.dip += this.dipv * s;
    }
    this.sq = clamp(this.sq, -0.7, 1.2);
    for (const r of this.rip) r.t += dt;
    if (this.rip.length && this.rip[0].t > 0.8) this.rip.shift();
  }
  dropAt(u, h, gap) {
    const r = u - h;
    if (r < -gap) return -Math.pow(-gap - r, 2) * 0.9;
    return r > this.far - 1.2 ? -Math.pow(Math.max(0, r - this.far + 1.2), 1.7) * 0.35 : 0;
  }
  grow(u, h) { return clamp((this.far - (u - h)) / 1.1, 0, 1); }
  project(x, y, z) { V.set(x, y, z).project(this.cam); return [(V.x * 0.5 + 0.5) * this.w, (-V.y * 0.5 + 0.5) * this.h]; }
  seal(i, n) { i.count = n; i.visible = n > 0; i.instanceMatrix.needsUpdate = true; }
  sync(g, rdt) {
    const h = g.hero, B = g.boss, calm = g.lessons.slowed() ? 0.45 : g.stop > 0 ? 0.25 : g.slow > 0 ? 0.5 : 1, dt = rdt;
    this.t += dt * (g.lessons.slowed() ? 0.5 : 1);
    this.shards.tick(dt * calm);
    this.smash?.tick(dt * calm, this.camU);
    this.trauma = Math.max(0, this.trauma - dt * 1.7);
    this.flash = Math.max(0, this.flash - dt * 3);
    this.pain = Math.max(0, this.pain - dt * 1.8);
    this.springs(dt * calm);
    this.crownPop = Math.max(0, this.crownPop - dt * 3.5);
    this.shieldFlash = Math.max(0, this.shieldFlash - dt * 4);
    this.zap.l = Math.max(0, this.zap.l - dt * 4.5);
    this.beat = Math.max(0, this.beat - dt * 6);
    for (const p of this.pops) p.l -= dt * (g.lessons.slowed() ? 0.5 : 1);
    this.pops = this.pops.filter((p) => p.l > 0);
    const sw = B.swap;
    this.far = lerp(this.far, FAR, ease(4.5, dt));
    this.cine = lerp(this.cine, sw ? 1 : 0, ease(sw ? 5 : 3, dt));
    this.camU = lerp(this.camU, h.z, ease(9, dt));
    this.camX = lerp(this.camX, h.x - 3.5, ease(5, dt));
    const vx = dt > 0 ? (h.x - this.lastX) / dt : 0;
    this.lastX = h.x;
    this.poke = lerp(this.poke, h.want || 0, ease(10, dt));
    this.lean = lerp(this.lean, clamp(vx + this.poke * 3, -5, 5), ease(14, dt));
    this.glide = ease(13, dt);
    this.board(g);
    this.marks(g);
    this.pieces(g);
    this.heroPose(g);
    this.tumble(dt * calm);
    this.shade(g);
    this.boss(g, dt);
    this.camera();
    S.frame?.(this, g, dt);
  }
  board(g) {
    const h = g.hero, u0 = Math.floor(h.z) - BACK, pulse = 0.5 + 0.5 * Math.sin(this.t * 16);
    RED.set(S.danger);
    let i = 0;
    for (let r = 0; r < ROWS; r++) for (let a = 0; a < 8; a++, i++) {
      const u = u0 + r, s = this.grow(u, h.z);
      if (g.board.hole(a, u) || s <= 0) { this.cells.setMatrixAt(i, ZERO); continue; }
      const dark = (a + u) % 2 === 0, edge = u - (h.z - g.gap);
      const warn = g.standing && g.gap < 2.6 && edge < 1.3 && edge > -0.5;
      let y = this.dropAt(u, h.z, g.gap) + this.wave(a, u);
      if (warn) y += Math.sin(this.t * 40 + a * 2 + u) * 0.04;
      M.compose(P.set(a - 3.5, y, -u), S.turn ? TURN[(a * 7 + u * 5 + ((a * u) >> 1)) & 3] : ID, V.set(s, 1, s));
      this.cells.setMatrixAt(i, M);
      C.set(dark ? S.dark : S.light);
      if (warn) C.lerp(RED, 0.35 + pulse * 0.4);
      this.cells.setColorAt(i, C);
    }
    this.cells.instanceMatrix.needsUpdate = true;
    this.cells.instanceColor.needsUpdate = true;
  }
  marks(g) {
    const h = g.hero, b = g.board, pu = Math.sin(this.t * 11), D = new Map();
    for (const f of b.foes.values()) {
      const r = f.u - h.z;
      if (r < -0.5 || r > this.far) continue;
      if (f.guard) for (const d of [-1, 1]) if (f.a + d >= 0 && f.a + d < 8 && !b.hole(f.a + d, f.u - 1)) D.set(key(f.a + d, f.u - 1), 0.88 + pu * 0.05);
      if (f.wall) D.set(key(f.a, f.u), 0.98);
    }
    const A = g.boss.atk;
    const size = 0.98 + this.beat * 0.16;
    let n = 0;
    if (A?.fired) for (const c of A.cells) { if (!b.holes.has(c)) D.set(c, size); }
    else if (A) {
      this.num.material.map = MARK['n' + A.left];
      for (const c of A.cells) {
        const u = Math.floor(c / 8), gr = this.grow(u, h.z);
        if (b.holes.has(c) || D.has(c) || u < h.z - 2.5 || gr <= 0 || n >= 110) continue;
        M.compose(P.set((c % 8) - 3.5, this.dropAt(u, h.z, g.gap) + 0.03, -u), FLAT, V.setScalar((A.left === 1 ? 0.96 + pu * 0.03 : 0.88) * gr * (1 + this.beat * 0.2)));
        this.num.setMatrixAt(n++, M);
      }
    }
    this.seal(this.num, n);
    n = 0;
    for (const [k, s] of D) {
      const a = k % 8, u = Math.floor(k / 8), gr = this.grow(u, h.z);
      if (u < h.z - 2.5 || gr <= 0 || n >= 110) continue;
      M.compose(P.set(a - 3.5, this.dropAt(u, h.z, g.gap) + 0.03, -u), FLAT, V.setScalar(s * gr));
      this.red.setMatrixAt(n++, M);
    }
    this.seal(this.red, n);
    n = 0;
    for (const k of b.holes) {
      const u = Math.floor(k / 8), gr = this.grow(u, h.z);
      if (gr <= 0 || u < h.z - 4 || n >= 40) continue;
      M.compose(P.set((k % 8) - 3.5, this.dropAt(u, h.z, g.gap) - 0.02, -u), FLAT, V.setScalar(gr));
      this.pit.setMatrixAt(n++, M);
    }
    this.seal(this.pit, n);
    n = 0;
    for (const k of b.gold) {
      const u = Math.floor(k / 8), gr = this.grow(u, h.z);
      if (gr <= 0 || n >= 6) continue;
      const y = this.dropAt(u, h.z, g.gap) + this.wave(k % 8, u);
      this.goldAt ??= { a: k % 8, u };
      const G = this.goldAt, far = Math.hypot(k % 8 - G.a, u - G.u);
      G.a = lerp(G.a, k % 8, this.glide);
      G.u = lerp(G.u, u, this.glide);
      const gy = y + Math.min(0.9, far * 0.35);
      M.compose(P.set(G.a - 3.5, gy + 0.035, -G.u), FLAT, V.setScalar((0.95 + pu * 0.04) * gr));
      this.gold.setMatrixAt(n, M);
      M.makeTranslation(G.a - 3.5, gy + 0.85, -G.u);
      this.ray.setMatrixAt(n++, M);
    }
    if (!n) this.goldAt = null;
    this.seal(this.gold, n);
    this.seal(this.ray, n);
    n = 0;
    if (this.zap.l > 0) for (const k of this.zap.cells) {
      const u = Math.floor(k / 8);
      if (n >= 40 || this.grow(u, h.z) < 0.5) continue;
      const l = this.zap.l;
      M.compose(P.set((k % 8) - 3.5, l * 1.1, -u), ID, V.set(l, l * 2.2, l));
      this.bolt.setMatrixAt(n++, M);
    }
    this.seal(this.bolt, n);
    const m = h.hop;
    let target = null;
    if (!g.dead && !g.king) {
      const from = m ? (m.k === 'bump' || m.k === 'fall' ? null : [m.a, m.u]) : [h.a, h.u];
      if (from) { const nx = b.move(from[0], from[1], h.want || h.d); target = nx.k === 'bump' ? null : [nx.a, nx.u]; }
    }
    this.next.visible = !!target;
    if (target) { this.next.position.set(target[0] - 3.5, 0.045, -target[1]); this.next.scale.setScalar((A?.cells.has(key(target[0], target[1])) || b.isGold(target[0], target[1]) ? 1.28 : 0.78) + pu * 0.04); }
    const sh = b.shield, gr = sh ? this.grow(sh.u, h.z) : 0;
    this.shield.visible = gr > 0;
    if (sh) { this.shield.position.set(0, 0.95, -sh.u - 0.3); this.shield.scale.set(gr, gr * (1 + this.shieldFlash * 0.12), 1); this.shield.material.opacity = 0.62 + this.shieldFlash * 0.38 + pu * 0.06; }
  }
  pieces(g) {
    const h = g.hero, count = { pawn: 0, rook: 0, bishop: 0, knight: 0 };
    const draw = (f, gone) => {
      const r = f.u - h.z, i = this.foes[f.type], gr = this.grow(f.u, h.z);
      if (!i || count[f.type] >= 40 || gr <= 0 || r < -4.5) return;
      const age = g.real - f.born, fall = age < 0.35 ? Math.pow(1 - age / 0.35, 2) * 5 : 0, hop = Math.max(0, Math.sin(this.t * 7 + f.ph)), k = gr * gone * S.big;
      const land = age > 0.35 && age < 0.6 ? Math.sin(((age - 0.35) / 0.25) * Math.PI) * 0.22 : 0;
      const sx = (1 + (1 - hop) * 0.03 + land) * k, sy = (1 - (1 - hop) * 0.05 - land) * k;
      Q.setFromEuler(E.set(0, 0, f.guard && r < 8 ? Math.sin(this.t * 26) * 0.05 : 0));
      P.set(f.a - 3.5, this.dropAt(f.u, h.z, g.gap) + this.wave(f.a, f.u) + hop * 0.05 + fall, -f.u);
      M.compose(P, Q, V.set(1.12 * sx, 1.2 * sy, 1.12 * sx));
      i.setMatrixAt(count[f.type], M);
      this.eyes[f.type].setMatrixAt(count[f.type], M);
      const scared = gone < 1 || (this.next.visible && Math.abs(this.next.position.x - P.x) < 0.1 && Math.abs(this.next.position.z - P.z) < 0.1), side = this.me.position.x - P.x, ahead = Math.max(0.6, this.me.position.z - P.z);
      this.eyes[f.type].geometry.attributes.mood.setXYZW(count[f.type], clamp(Math.atan2(side, ahead), -0.6, 0.6) * (f.type === 'knight' ? 0.5 : 1), -0.12, scared ? -0.22 : (this.t * 0.21 + f.ph) % 1 < 0.035 ? 1 : f.guard ? 0.4 : f.wall ? 0.3 : 0.1, f.guard ? 0.5 : f.wall ? 0.25 : 0);
      i.setColorAt(count[f.type]++, C.set(S.tint[f.guard ? 0 : f.shield ? 1 : f.wall ? 2 : 3]));
    };
    for (const f of g.board.foes.values()) draw(f, 1);
    for (const f of g.board.ghosts) draw(f, Math.max(0, 1 - (g.real - f.gone) / 0.28));
    for (const t of TYPES) { this.seal(this.foes[t], count[t]); this.seal(this.eyes[t], this.gaze && (this.blind || !this.gaze[t].on) ? 0 : count[t]); this.foes[t].instanceColor.needsUpdate = true; this.eyes[t].geometry.attributes.mood.needsUpdate = true; }
    let n = 0;
    for (const v of this.vase) {
      while (v.u < h.z - 6) v.u += 36;
      const r = v.u - h.z;
      M.compose(P.set(v.x * (this.land ? 1.35 : 1), v.y + Math.sin(this.t + v.r) * 0.2 - Math.max(0, r - 14) * 0.5, -v.u), Q.setFromEuler(E.set(0, v.r + this.t * 0.3, Math.sin(this.t * 0.7 + v.r) * 0.15)), V.setScalar(v.z * clamp((26 - r) / 4, 0, 1) * clamp((r + 3.5) / 3, 0, 1)));
      const pot = this.pots && n % 2;
      this.vases.setMatrixAt(n, pot ? ZERO : M);
      this.pots?.setMatrixAt(n, pot ? M : ZERO);
      n++;
    }
    this.vases.instanceMatrix.needsUpdate = true;
    if (this.pots) this.pots.instanceMatrix.needsUpdate = true;
  }
  heroPose(g) {
    const h = g.hero, N = h.discs, H = Math.min(0.245, 1.65 / Math.max(1, N)), DY = (1.15 * H) / 0.245;
    const m = h.hop, k0 = m && m.k !== 'fall' && m.k !== 'king' ? m.t / m.T : 1, crouch = k0 < CFG.crouch ? Math.sin((k0 / CFG.crouch) * Math.PI * 0.5) * 0.3 : 0;
    const stretch = Math.max(0.5, 1 + (h.y > 0 ? Math.min(0.24, h.y * 0.16) : 0) - crouch - this.sq * 0.36), wide = 1 / Math.sqrt(stretch);
    this.me.visible = !this.meHide && !(h.safe > 0 && !g.king && Math.sin(g.real * 38) > 0.55 && !g.lessons.cur);
    let y = h.y;
    if (g.dead) y = this.meHide ? 0 : -Math.pow(g.dead.t * 3, 2);
    this.me.position.set(h.x - 3.5, y, -h.z);
    this.me.scale.set(wide, stretch, wide);
    this.me.rotation.z = -this.poke * 0.1;
    this.sway = lerp(this.sway, g.brim() && !g.standing ? [0.09, 0.24, 0.46][h.over] || 0.46 : 0, 0.12);
    const off = (j) => -this.lean * 0.0014 * j * j + Math.sin(this.t * 7.5 - j * 0.14) * this.sway * Math.pow(j / CFG.maxDiscs, 1.5);
    for (let j = 0; j < CFG.maxDiscs; j++) {
      this.discPop[j] = Math.max(0, this.discPop[j] - 0.07);
      if (j >= N) { this.discs.setMatrixAt(j, ZERO); continue; }
      const p = 1 + this.discPop[j] * 0.45;
      M.compose(P.set(off(j), j * H, 0), ID, V.set(0.96 * p, DY, 0.96 * p));
      this.discs.setMatrixAt(j, M);
    }
    this.discs.instanceMatrix.needsUpdate = true;
    this.head.position.set(off(N), N * H, 0);
    this.head.material = this.meM;
    this.head.scale.set(1.08, 1.3, 1.08);
    this.crown.visible = g.king;
    this.crown.position.set(this.head.position.x, N * H + 0.27 + this.crownPop * 1.6, 0);
    this.crown.rotation.y = this.t * 2;
    let n = 0;
    for (const q of g.shots) {
      const k = Math.min(1, q.t), e = k * k * 0.6 + k * 0.4, T = this.bossPos;
      P.set(lerp(q.a - 3.5, T.x, e) + Math.sin(k * Math.PI) * q.side, lerp(0.3, T.y, e) + Math.sin(k * Math.PI) * 1.6, lerp(-q.u, T.z, e));
      if (n >= 14) break;
      M.compose(P, Q.setFromEuler(E.set(k * 14, 0, k * 9)), V.setScalar(lerp(1, q.gold ? 2.1 : 1.5, Math.min(1, k * 1.6))));
      this.fly.setMatrixAt(n++, M);
      if (Math.random() < (q.gold ? 0.7 : 0.35)) this.shards.burst(P.x, P.y, P.z, 1, 0.6, [S.gold, '#fff3b0'], 0.6);
    }
    this.seal(this.fly, n);
  }
  tumble(dt) {
    let n = 0;
    for (const q of this.fallen) {
      q.t += dt;
      q.r += q.w * dt;
      q.v[1] -= 17 * dt;
      for (const i of [0, 1, 2]) q.p[i] += q.v[i] * dt;
      if (q.p[1] < 0.12 && q.v[1] < 0 && Math.abs(q.p[0]) < 4) { q.p[1] = 0.12; q.v[1] *= -0.42; q.w *= 0.6; }
      M.compose(P.set(...q.p), Q.setFromEuler(E.set(0, 0, -q.r)), V.setScalar(clamp((1.5 - q.t) / 0.3, 0, 1)));
      if (n < 8) this.drop.setMatrixAt(n++, M);
    }
    this.fallen = this.fallen.filter((q) => q.t < 1.5);
    this.seal(this.drop, n);
  }
  shade(g) {
    const L = g.lessons.cur, k = L?.to && L.hint && L.t > 0.3 ? this.beatAt(L) : -1, f = clamp((k - 0.3) / 0.32, 0, 1);
    this.ghost.visible = k > 0.24 && k < 0.92;
    if (!this.ghost.visible) return;
    const N = g.hero.discs, H = Math.min(0.245, 1.65 / Math.max(1, N)), far = Math.abs(L.to[0] - L.from[0]) > 1;
    this.ghost.position.set(lerp(L.from[0], L.to[0], f) - 3.5, Math.sin(f * Math.PI) * (far ? 1.75 : 0.95), -lerp(L.from[1], L.to[1], f));
    for (let j = 0; j < CFG.maxDiscs; j++) this.ghostDiscs.setMatrixAt(j, j < N ? M.compose(P.set(0, j * H, 0), ID, V.set(0.96, (1.15 * H) / 0.245, 0.96)) : ZERO);
    this.ghostDiscs.instanceMatrix.needsUpdate = true;
    this.ghostHead.position.y = N * H;
    this.ghostHead.scale.set(1.08, 1.3, 1.08);
  }
  dress(b, n) {
    if (b.n === n) return;
    const s = bossOf(n);
    b.n = n;
    b.s = s;
    b.hurt = 0;
    b.body.geometry = this.art?.[s.t].hi || GEO[s.t];
    b.eye.wear(this.gaze?.[s.t] || old(EYE[s.t]));
    b.eye.visible = b.eye.on && !this.shut;
  }
  boss(g, dt) {
    const B = g.boss, w = B.swap, n = B.n, cur = (this.cur = n % 2), now = this.bosses[cur], old = this.bosses[1 - cur];
    const [out, come] = swapAngles(SWAPS[CFG.swap] || SWAPS[0], w?.turned ? B.turn() : 1);
    now.g.visible = true;
    this.dress(now, n);
    this.stand(now, w?.turned ? come : 0, g, dt, w && !w.turned ? clamp(w.t / 0.4, 0, 1) : 0, w);
    old.g.visible = !!w?.turned;
    if (old.g.visible) { this.dress(old, w.old); this.stand(old, out, g, dt, 1, w); }
    if (this.smash && w) (w.turned ? old : now).g.visible = false;
  }
  stand(b, ang, g, dt, dying, w) {
    b.hit = Math.max(0, b.hit - dt * 6);
    const B = g.boss, now = b.n === B.n, mine = now && !w, A = B.atk, eta = mine ? B.eta() : Infinity, wind = mine && A && !A.fired ? clamp(1 - (A.left - 1 + (eta < Infinity ? eta / g.hero.hop.T : 1)) / A.n + 0.25, 0, 1) : 0, breath = Math.sin(this.t * 3 + b.n) * 0.015;
    const s = b.s.size * (this.land ? 0.96 : 1), o = swapPose(SWAPS[CFG.swap] || SWAPS[0], ang, s, POSE);
    let x = o.x, y = TOP + o.y, z = o.z - this.camU - DIST, size = 1;
    if (mine && A?.type === 'stamp') {
      const go = A.fired ? 1 : clamp(1 - eta / Math.min(0.3, g.hero.hop?.T || 0.3), 0, 1), back = clamp((A.t - CFG.stampStay + 0.3) / 0.3, 0, 1), k = go * (1 - back);
      x = lerp(x, A.ca - 3.5, k);
      z = lerp(z, -A.cu, k);
      y = lerp(y, 0, k) + Math.sin(k * Math.PI) * 3.5;
      size = lerp(1, 2.7 / b.s.size, k);
      if (k >= 1 && !A.landed) { A.landed = true; b.hit = 0.6; }
    }
    if (w?.grounded && b.n === w.old && !w.turned) { const k = clamp(w.t / 0.45, 0, 1); x = lerp(w.grounded.a - 3.5, x, k); z = lerp(-w.grounded.u, z, k); y = lerp(0, y, k) + Math.sin(k * Math.PI) * 3; size = lerp(2.7 / b.s.size, 1, k); }
    b.g.position.set(x, y, z);
    b.g.rotation.z = o.tilt + (w && !w.turned ? dying * 0.06 : 0);
    b.body.rotation.z = mine ? Math.sin(this.t * 40) * (b.hit * 0.05 + wind * 0.02) : dying && !w ? 0 : dying ? Math.sin(this.t * 30) * 0.03 * (1 - clamp(w.t / 0.8, 0, 1)) : 0;
    const q = s * size;
    b.g.scale.set(q * (1 + b.hit * 0.09 - breath + wind * 0.06), q * (1 - b.hit * 0.11 + breath - wind * 0.09), q * (1 + b.hit * 0.09 - breath + wind * 0.06));
    const mad = mine && B.rage() ? 0.16 + Math.sin(this.t * 7) * 0.09 : 0;
    const harm = now ? 1 - B.hp / bossHp(b.n) : 1;
    b.hurt = harm < b.hurt ? harm : lerp(b.hurt, harm, dt > 0 ? ease(16, dt) : 0);
    const map = b.hurt > 0.66 ? TEX.crack[1] : b.hurt > 0.2 ? TEX.crack[0] : TEX.gzhel, weak = mine ? Math.max(0, b.hurt - 0.72) / 0.28 : 0;
    b.body.rotation.z += Math.sin(this.t * 37) * 0.012 * weak;
    if (this.art) { const a = this.art[b.s.t], own = b.m.userData.own; b.m.map = a.map; own.crackMap.value = a.crack; own.crackLv.value = b.hurt > 0 ? 0.05 + 0.95 * b.hurt ** 0.85 : 0; }
    else if (b.m.map !== map) b.m.map = map;
    b.m.color.set(dying ? S.dead : mad ? '#ff7a6e' : S.foe);
    b.m.emissive.set(b.hit > 0 && !wind ? '#ffffff' : '#ff1020');
    b.m.emissiveIntensity = b.hit > 0 && !wind ? b.hit * 0.5 : Math.max(wind * 0.55, mad);
    b.eye.live(dt, { at: this.gazeAt || LOOK.copy(this.me.position).setY(this.me.position.y + 1), mad: mine ? B.rage() : 0, wind, fear: mine && !B.rage() && (g.king || weak > 0) });
    if (now) this.bossPos.set(x, y + HEIGHT[b.s.t] * q * 0.62, z);
    if (dying >= 1 && w && !this.smash && dt > 0 && Math.random() < 0.5) this.shards.burst(x, y + s * 0.4, z + 2, 1, 2.5, S.shards, 2.6, 1.2);
  }
  camera() {
    const land = this.land, tr = this.trauma * this.trauma, t = this.t * 30, c = this.cine, cam = this.cam;
    const nx = (Math.sin(t * 1.1) + Math.sin(t * 1.93 + 1)) * 0.5, ny = (Math.sin(t * 1.37 + 2) + Math.sin(t * 2.21)) * 0.5, X = this.camX * (land ? 0.35 : 0.64);
    this.sun.position.set(this.camX + S.from[0], S.from[1], -this.camU + S.from[2]);
    this.sun.target.position.set(this.camX, 0, -this.camU - 5);
    this.wide += ((this.title ? 6 : 0) - this.wide) * 0.08;
    cam.fov = land ? 50 + this.wide : 62;
    cam.position.set(X + nx * tr * 0.24, (land ? 5.8 : 7.1) + c * 0.7 + ny * tr * 0.2 - this.dip * 0.9, -this.camU + (land ? 6.4 : 5.3) + c * 0.6);
    cam.lookAt(X * 0.8, 0.2 - this.dip * 0.5, -this.camU - (land ? 11 : 6.9) - c * 1.2);
    cam.rotation.z += nx * tr * 0.025;
    cam.updateProjectionMatrix();
    cam.updateMatrixWorld();
  }
  render() { this.renderer.info.reset(); if (this.look?.on) this.look.render(); else this.renderer.render(this.scene, this.cam); }
}
const RED = new THREE.Color(), LOOK = new THREE.Vector3();
