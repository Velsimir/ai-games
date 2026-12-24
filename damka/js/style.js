import * as THREE from 'three';

export const S = {
  sky: ['#7fa6e0', '#dfeafa'], light: '#dbe5f7', dark: '#16329c', foe: '#ffffff', rough: 0.16, me: '#e8241c', gold: '#ffc11a',
  shards: ['#ffffff', '#e6eefc', '#1b3fb5', '#8fb4f2'], sun: '#fff0da', cobalt: '#1b3fb5', danger: '#ff1f2d',
  tint: ['#ff7f78', '#8fb6ff', '#ffd9d4', '#ffffff'], dead: '#7d8fc4', chips: ['#ffffff', '#c9d8f4'], fx: 1, props: true, big: 1, turn: false,
  hemi: ['#ffffff', '#16329c', 0.8], power: 1.65, from: [5, 12, 4], env: 0.36, fog: [16, 36], mat: null, paint: null, build: null, frame: null
};
export const paint = (w, h, f, repeat) => {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  f(c.getContext('2d'));
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
};
export const flower = (x, X, Y, z, flat = 1, pal = ['#1b3fb5', '#8fb4f2', '#fbfdff']) => {
  for (let k = 0; k < 8; k++) {
    x.save();
    x.translate(X, Y);
    x.scale(1, flat);
    x.rotate((k * Math.PI) / 4);
    x.scale(z, z);
    const g = x.createLinearGradient(0, 0, 0, -46);
    g.addColorStop(0, pal[0]);
    g.addColorStop(1, pal[1]);
    x.fillStyle = g;
    x.beginPath();
    x.ellipse(0, -28, 12, 24, 0, 0, 7);
    x.fill();
    x.restore();
  }
  x.fillStyle = pal[2];
  x.beginPath();
  x.ellipse(X, Y, 8 * z, 8 * z * flat, 0, 0, 7);
  x.fill();
};
const base = {
  gzhel: paint(512, 512, (x) => {
    x.fillStyle = '#fbfdff';
    x.fillRect(0, 0, 512, 512);
    x.fillStyle = x.strokeStyle = '#1b3fb5';
    for (const [y, h] of [[30, 16], [62, 5], [300, 7], [322, 16], [470, 20]]) x.fillRect(0, y, 512, h);
    for (let i = 0; i < 4; i++) {
      const X = 64 + i * 128, Y = 185;
      flower(x, X, Y, 1);
      x.strokeStyle = '#1b3fb5';
      x.lineWidth = 6;
      x.beginPath();
      x.moveTo(X + 44, Y + 44);
      x.quadraticCurveTo(X + 64, Y, X + 84, Y - 40);
      x.stroke();
      x.fillStyle = '#1b3fb5';
      for (const e of [-1, 1]) { x.beginPath(); x.ellipse(X + 64 + e * 14, Y + e * 8, 14, 6, e * 0.7, 0, 7); x.fill(); }
    }
    for (let i = 0; i < 16; i++) { x.beginPath(); x.arc(16 + i * 32, 400, 11, 0, 7); x.fill(); }
  }, true)
};
export const seeded = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
export const cracked = (n, under = base.gzhel.image, ink = '#0b1740') => paint(512, 512, (x) => {
  const r = seeded(77);
  x.drawImage(under, 0, 0, 512, 512);
  x.strokeStyle = ink;
  x.lineCap = x.lineJoin = 'round';
  const crack = (X, Y, a, w, len) => {
    x.lineWidth = w;
    x.beginPath();
    x.moveTo(X, Y);
    for (let i = 0; i < len; i++) {
      a += (r() - 0.5) * 1.5;
      X += Math.cos(a) * 26;
      Y += Math.sin(a) * 26;
      x.lineTo(X, Y);
      if (w > 4 && r() < 0.5) { x.stroke(); crack(X, Y, a + (r() < 0.5 ? 1 : -1), w * 0.55, 4); x.lineWidth = w; x.beginPath(); x.moveTo(X, Y); }
    }
    x.stroke();
  };
  for (let i = 0; i < n; i++) crack(((i + 0.3) * 512) / n, 90 + r() * 300, r() * 6.3, 9, 8);
}, true);
export const TEX = { ...base, crack: [cracked(4), cracked(9)] };
export const digits = (base, ink) => Object.fromEntries([1, 2, 3, 4, 5].map((n) => ['n' + n, paint(256, 256, (x) => {
  base(x);
  x.fillStyle = ink;
  x.font = '700 214px "Exo 2",Bahnschrift,"Arial Narrow",sans-serif';
  x.textAlign = 'center';
  x.textBaseline = 'middle';
  x.fillText(n, 128, 142);
})]));
export const MARK = {
  ...digits((x) => { x.fillStyle = '#ff1f2d'; x.fillRect(0, 0, 256, 256); x.strokeStyle = '#fff'; x.lineWidth = 18; x.strokeRect(13, 13, 230, 230); }, '#fff'),
  danger: paint(256, 256, (x) => {
    x.fillStyle = '#ff1f2d';
    x.fillRect(0, 0, 256, 256);
    x.fillStyle = '#b3000f';
    for (let i = -256; i < 256; i += 64) { x.beginPath(); x.moveTo(i, 256); x.lineTo(i + 32, 256); x.lineTo(i + 288, 0); x.lineTo(i + 256, 0); x.fill(); }
    x.strokeStyle = '#fff';
    x.lineWidth = 18;
    x.strokeRect(13, 13, 230, 230);
    x.lineWidth = 34;
    x.lineCap = 'round';
    x.beginPath();
    x.moveTo(82, 82);
    x.lineTo(174, 174);
    x.moveTo(174, 82);
    x.lineTo(82, 174);
    x.stroke();
  }),
  bonus: paint(256, 256, (x) => {
    x.fillStyle = '#ffcf1a';
    x.fillRect(0, 0, 256, 256);
    x.strokeStyle = '#2b1700';
    x.lineWidth = 16;
    x.strokeRect(10, 10, 236, 236);
    x.strokeStyle = '#fff';
    x.lineWidth = 10;
    x.strokeRect(26, 26, 204, 204);
    x.fillStyle = '#2b1700';
    x.font = '700 150px "Exo 2",Bahnschrift,"Arial Narrow",sans-serif';
    x.textAlign = 'center';
    x.textBaseline = 'middle';
    x.fillText('×3', 128, 138);
  }),
  hole: paint(128, 128, (x) => {
    x.fillStyle = '#0b0812';
    x.fillRect(0, 0, 128, 128);
    const g = x.createLinearGradient(0, 0, 0, 70);
    g.addColorStop(0, 'rgba(255,255,255,.28)');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    x.fillStyle = g;
    x.fillRect(0, 0, 128, 70);
    x.strokeStyle = '#ff1f2d';
    x.lineWidth = 13;
    x.strokeRect(7, 7, 114, 114);
  }),
  beam: paint(4, 128, (x) => {
    const g = x.createLinearGradient(0, 0, 0, 128);
    g.addColorStop(0, 'rgba(255,210,40,0)');
    g.addColorStop(1, 'rgba(255,210,40,.5)');
    x.fillStyle = g;
    x.fillRect(0, 0, 4, 128);
  }),
  next: paint(128, 128, (x) => {
    x.strokeStyle = 'rgba(20,10,20,.55)';
    x.lineWidth = 20;
    x.beginPath();
    x.arc(64, 64, 45, 0, 7);
    x.stroke();
    x.strokeStyle = '#ffffff';
    x.lineWidth = 11;
    x.stroke();
  }),
  shield: paint(512, 128, (x) => {
    const g = x.createLinearGradient(0, 0, 0, 128);
    g.addColorStop(0, 'rgba(90,150,255,.15)');
    g.addColorStop(1, 'rgba(70,120,255,.3)');
    x.fillStyle = g;
    x.fillRect(0, 0, 512, 128);
    x.strokeStyle = 'rgba(255,255,255,.85)';
    x.lineWidth = 5;
    x.strokeRect(3, 3, 506, 122);
    x.lineWidth = 3;
    for (let i = 0; i < 9; i++) for (let j = 0; j < 2; j++) { x.beginPath(); for (let k = 0; k < 7; k++) x.lineTo(32 + i * 56 + (j ? 28 : 0) + Math.cos((k * Math.PI) / 3) * 28, 34 + j * 52 + Math.sin((k * Math.PI) / 3) * 28); x.stroke(); }
  })
};
const porcelain = (o = {}) => new THREE.MeshStandardMaterial({ color: S.foe, roughness: S.rough, map: TEX.gzhel, ...o });
const lacquer = (color, glow = 0.1, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: S.rough, emissive: color, emissiveIntensity: glow, ...o });
const KIND = {
  foe: porcelain, boss: porcelain, disc: porcelain, prop: porcelain,
  me: (o) => lacquer(S.me, 0.1, o),
  gold: (o) => lacquer(S.gold, 0.4, { metalness: 0.35, ...o }),
  cell: (o) => new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.28, ...o }),
  shard: (o) => new THREE.MeshStandardMaterial({ roughness: S.rough, side: THREE.DoubleSide, flatShading: true, ...o })
};
export const mat = (kind, o = {}) => S.mat?.(kind, o) || KIND[kind](o);
