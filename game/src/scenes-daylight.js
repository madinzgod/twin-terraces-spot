// scenes-daylight.js — four bright worlds, each painted twice.
// The right panel is the same painting with ten small lies told in it.

import { paintObject, seededRandom } from './paint-objects.js';

export const PANEL_W = 560;
export const PANEL_H = 420;

export const O = (kind, x, y, s, c, extra = {}) => ({ kind, x, y, s, c, ...extra });

export const SCENES = [
  {
    id: 'terraces', name: 'Twin Terraces', place: 'Rice terraces at sunrise',
    sky: ['#ffe8c2', '#bfe8ff'], ground: '#57a773', time: 150,
    objects: [
      O('sun', 86, 66, 1, '#ffd166'),
      O('cloud', 250, 52, 0.9, '#ffffff'),
      O('cloud', 452, 74, 0.75, '#fff7e6'),
      O('hut', 128, 196, 1, '#c1443c', { flag: '#e63946' }),
      O('tree', 438, 176, 1.05, '#2e7d32', { c2: '#43aa5b', accent: '#ffb703' }),
      O('palm', 512, 238, 0.95, '#2a9d5c'),
      O('kite', 330, 92, 1, '#e63946', { c2: '#ffd166', accent: '#1d3557' }),
      O('bird', 196, 118, 0.9, '#457b9d', { c2: '#a8dadc' }),
      O('bird', 492, 120, 0.8, '#f4a261', { c2: '#ffe5d9', flip: 1 }),
      O('flowers', 84, 356, 1, '#ef476f', { seed: 11 }),
      O('flowers', 470, 366, 1, '#ffd166', { seed: 23, accent: '#e63946' }),
      O('signpost', 282, 330, 1, '#2a9d8f'),
      O('basket', 372, 356, 1, '#c98a4b', { accent: '#e63946', c2: '#ffb703' }),
      O('tree', 52, 268, 0.8, '#386641', { c2: '#6a994e', accent: '#f2e8cf' }),
      O('rock', 196, 382, 0.9, '#8d99ae', { accent: '#ffd166' }),
      O('bicycle', 150, 330, 0.95, '#e63946', { accent: '#ffd166' }),
    ],
    diffs: [
      { o: 3, type: 'flag', to: '#4361ee', label: 'the hut flag changed colour' },
      { o: 6, type: 'recolor', to: '#4361ee', label: 'the kite turned blue' },
      { o: 7, type: 'gone', label: 'a bird flew away' },
      { o: 4, type: 'accent', to: '#ef476f', label: 'the tree fruit turned pink' },
      { o: 9, type: 'recolor', to: '#9b5de5', label: 'the flowers turned purple' },
      { o: 11, type: 'flip', label: 'the signpost points the other way' },
      { o: 0, type: 'move', dx: 34, dy: 10, label: 'the sun drifted' },
      { o: 12, type: 'accent', to: '#4361ee', label: 'the basket fruit changed' },
      { o: 2, type: 'gone', label: 'a cloud vanished' },
      { type: 'extra', obj: O('bird', 382, 150, 0.85, '#9b5de5', { c2: '#e0aaff' }), label: 'a new bird arrived' },
    ],
  },
  {
    id: 'reef', name: 'Glass Reef', place: 'A shallow reef at noon',
    sky: ['#a8ecff', '#0b6e99'], ground: '#f4e3b2', time: 150,
    objects: [
      O('turtle', 150, 150, 1.15, '#2a7f62', { c2: '#57a773' }),
      O('fish', 392, 96, 1, '#ff9f1c', { c2: '#ffe5b4' }),
      O('fish', 462, 168, 0.9, '#ef476f', { c2: '#ffc8dd', flip: 1 }),
      O('fish', 282, 210, 0.85, '#4361ee', { c2: '#b8c6ff' }),
      O('coral', 84, 336, 1.1, '#ff6b9d', { accent: '#ffe5ec' }),
      O('coral', 486, 344, 1, '#f4845f', { accent: '#fff3b0' }),
      O('coral', 300, 362, 0.85, '#9b5de5', { accent: '#e0aaff' }),
      O('starfish', 196, 378, 1, '#fb8500'),
      O('starfish', 420, 386, 0.85, '#ef476f', { accent: '#ffffff' }),
      O('rock', 150, 372, 1, '#7f8c9b'),
      O('fish', 96, 238, 0.75, '#ffd166', { c2: '#fff3b0', flip: 1 }),
      O('fish', 508, 262, 0.8, '#06d6a0', { c2: '#c8ffe9' }),
      O('basket', 372, 372, 0.9, '#8a5a2b', { accent: '#ffd166', c2: '#ef476f' }),
    ],
    diffs: [
      { o: 0, type: 'flip', label: 'the turtle turned around' },
      { o: 1, type: 'recolor', to: '#06d6a0', label: 'the orange fish turned green' },
      { o: 4, type: 'recolor', to: '#4361ee', label: 'the coral turned blue' },
      { o: 7, type: 'gone', label: 'a starfish crawled off' },
      { o: 2, type: 'move', dx: -40, dy: 26, label: 'a fish swam lower' },
      { o: 6, type: 'accent', to: '#ffd166', label: 'the coral tips changed' },
      { o: 10, type: 'gone', label: 'the yellow fish left' },
      { o: 8, type: 'recolor', to: '#4361ee', label: 'the pink starfish turned blue' },
      { o: 3, type: 'flip', label: 'the blue fish turned around' },
      { type: 'extra', obj: O('fish', 210, 84, 0.9, '#e63946', { c2: '#ffd6dd' }), label: 'a red fish joined' },
    ],
  },
  {
    id: 'volcano-lake', name: 'Crater Lake', place: 'A volcano lake, late morning',
    sky: ['#d8f3ff', '#ffe8c2'], ground: '#3a86a8', time: 150,
    objects: [
      O('sun', 486, 62, 0.95, '#ffd166'),
      O('cloud', 130, 56, 0.85, '#ffffff'),
      O('boat', 180, 306, 1.1, '#c1443c', { c2: '#ffffff', accent: '#ffd166' }),
      O('boat', 420, 330, 0.9, '#1d7874', { c2: '#ffe8c2', accent: '#ef476f', flip: 1 }),
      O('tree', 66, 252, 1, '#2e7d32', { c2: '#43aa5b', accent: '#ffb703' }),
      O('tree', 506, 246, 0.9, '#386641', { c2: '#6a994e', accent: '#f2e8cf' }),
      O('bird', 300, 96, 0.9, '#ffffff', { c2: '#ffd6dd' }),
      O('bird', 366, 132, 0.75, '#457b9d', { c2: '#a8dadc', flip: 1 }),
      O('flowers', 96, 384, 1, '#ffd166', { seed: 31, accent: '#e63946' }),
      O('flowers', 472, 390, 0.95, '#ef476f', { seed: 41 }),
      O('signpost', 282, 384, 0.95, '#e76f51'),
      O('rock', 356, 392, 0.9, '#8d99ae', { accent: '#ffffff' }),
      O('kite', 140, 118, 0.85, '#06d6a0', { c2: '#ffffff', accent: '#e63946' }),
    ],
    diffs: [
      { o: 2, type: 'recolor2', to: '#ffd166', label: 'the big sail turned yellow' },
      { o: 3, type: 'flip', label: 'the small boat turned around' },
      { o: 6, type: 'gone', label: 'the white bird left' },
      { o: 4, type: 'accent', to: '#ef476f', label: 'the shore fruit turned pink' },
      { o: 12, type: 'recolor', to: '#9b5de5', label: 'the kite turned purple' },
      { o: 0, type: 'move', dx: -38, dy: 16, label: 'the sun drifted' },
      { o: 9, type: 'recolor', to: '#4361ee', label: 'the flowers turned blue' },
      { o: 10, type: 'flip', label: 'the signpost flipped' },
      { o: 1, type: 'gone', label: 'a cloud vanished' },
      { type: 'extra', obj: O('boat', 306, 330, 0.62, '#9b5de5', { c2: '#ffffff', accent: '#ffd166' }), label: 'a third boat appeared' },
    ],
  },
  {
    id: 'coffee', name: 'Coffee Highland', place: 'Coffee rows above the clouds',
    sky: ['#ffe5d9', '#cdeac0'], ground: '#4c956c', time: 150,
    objects: [
      O('sun', 96, 64, 0.95, '#ffb703'),
      O('cloud', 320, 54, 0.9, '#ffffff'),
      O('cloud', 486, 92, 0.7, '#fff7e6'),
      O('hut', 452, 208, 1, '#7a4a21', { c2: '#f3e2c2', flag: '#2a9d8f', accent: '#c1443c' }),
      O('tree', 104, 222, 1.1, '#1b4332', { c2: '#2d6a4f', accent: '#e63946' }),
      O('tree', 238, 262, 0.9, '#2d6a4f', { c2: '#40916c', accent: '#e63946' }),
      O('tree', 356, 300, 0.95, '#1b4332', { c2: '#2d6a4f', accent: '#ffb703' }),
      O('umbrella', 168, 342, 1, '#e63946', { c2: '#ffffff' }),
      O('basket', 300, 378, 1.05, '#c98a4b', { accent: '#e63946', c2: '#7fb069' }),
      O('bicycle', 462, 356, 1, '#4361ee', { accent: '#ffd166' }),
      O('bird', 206, 110, 0.85, '#e76f51', { c2: '#ffe5d9' }),
      O('flowers', 66, 386, 1, '#ffffff', { seed: 53, accent: '#ffd166' }),
      O('signpost', 392, 330, 0.9, '#9b5de5'),
      O('lamp', 512, 300, 0.95, '#ffd166'),
    ],
    diffs: [
      { o: 3, type: 'flag', to: '#e63946', label: 'the hut flag changed colour' },
      { o: 4, type: 'accent', to: '#ffd166', label: 'the coffee cherries turned yellow' },
      { o: 7, type: 'recolor', to: '#4361ee', label: 'the umbrella turned blue' },
      { o: 9, type: 'recolor', to: '#e63946', label: 'the bicycle turned red' },
      { o: 10, type: 'gone', label: 'the bird flew away' },
      { o: 1, type: 'move', dx: 44, dy: 14, label: 'a cloud drifted' },
      { o: 12, type: 'flip', label: 'the signpost flipped' },
      { o: 8, type: 'accent', to: '#9b5de5', label: 'the basket fruit changed' },
      { o: 13, type: 'gone', label: 'the garden lamp vanished' },
      { type: 'extra', obj: O('bird', 420, 120, 0.85, '#4361ee', { c2: '#b8c6ff', flip: 1 }), label: 'a blue bird arrived' },
    ],
  },
];

export function diffMarker(scene, diff) {
  if (diff.type === 'extra') return { x: diff.obj.x, y: diff.obj.y };
  const o = scene.objects[diff.o];
  if (diff.type === 'move') return { x: o.x + diff.dx / 2, y: o.y + diff.dy / 2 };
  return { x: o.x, y: o.y - (o.kind === 'hut' ? 18 : 6) };
}

export function mutatedObject(scene, diff) {
  if (diff.type === 'extra') return diff.obj;
  const o = { ...scene.objects[diff.o] };
  if (diff.type === 'recolor') o.c = diff.to;
  if (diff.type === 'recolor2') o.c2 = diff.to;
  if (diff.type === 'accent') o.accent = diff.to;
  if (diff.type === 'flag') o.flag = diff.to;
  if (diff.type === 'flip') o.flip = o.flip ? 0 : 1;
  if (diff.type === 'move') { o.x += diff.dx; o.y += diff.dy; }
  return o;
}

function skyGradient(ctx, scene) {
  const g = ctx.createLinearGradient(0, 0, 0, PANEL_H);
  g.addColorStop(0, scene.sky[0]); g.addColorStop(1, scene.sky[1]);
  ctx.fillStyle = g; ctx.fillRect(0, 0, PANEL_W, PANEL_H);
}

export function distantHills(ctx, colourA, colourB, baseY) {
  ctx.fillStyle = colourA;
  ctx.beginPath(); ctx.moveTo(0, baseY);
  ctx.quadraticCurveTo(120, baseY - 86, 270, baseY - 30);
  ctx.quadraticCurveTo(410, baseY - 96, PANEL_W, baseY - 38);
  ctx.lineTo(PANEL_W, PANEL_H); ctx.lineTo(0, PANEL_H); ctx.closePath(); ctx.fill();
  ctx.fillStyle = colourB;
  ctx.beginPath(); ctx.moveTo(0, baseY + 34);
  ctx.quadraticCurveTo(170, baseY - 26, 340, baseY + 18);
  ctx.quadraticCurveTo(470, baseY - 14, PANEL_W, baseY + 26);
  ctx.lineTo(PANEL_W, PANEL_H); ctx.lineTo(0, PANEL_H); ctx.closePath(); ctx.fill();
}

function paintTerraceBands(ctx) {
  const bands = ['#74c69d', '#57a773', '#40916c', '#2d6a4f', '#57a773', '#74c69d'];
  bands.forEach((colour, i) => {
    const y = 196 + i * 38;
    ctx.fillStyle = colour;
    ctx.beginPath(); ctx.moveTo(0, y + 26);
    ctx.bezierCurveTo(150, y - 18, 330, y + 34, PANEL_W, y - 8);
    ctx.lineTo(PANEL_W, PANEL_H); ctx.lineTo(0, PANEL_H); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(255,248,220,0.75)'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(0, y + 26);
    ctx.bezierCurveTo(150, y - 18, 330, y + 34, PANEL_W, y - 8); ctx.stroke();
    ctx.strokeStyle = 'rgba(20,70,40,0.20)'; ctx.lineWidth = 1.4;
    for (let x = 14; x < PANEL_W; x += 26) {
      ctx.beginPath(); ctx.moveTo(x, y + 30 + Math.sin(x / 60 + i) * 6);
      ctx.lineTo(x + 3, y + 20 + Math.sin(x / 60 + i) * 6); ctx.stroke();
    }
  });
  // a mirror-bright irrigation ribbon catching the sky
  ctx.strokeStyle = 'rgba(168,218,220,0.85)'; ctx.lineWidth = 7; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(30, 404);
  ctx.bezierCurveTo(190, 356, 300, 398, 530, 344); ctx.stroke();
}

function paintReefWater(ctx) {
  const rnd = seededRandom(99);
  ctx.fillStyle = 'rgba(255,255,255,0.10)';
  for (let i = 0; i < 5; i++) {
    ctx.beginPath();
    ctx.moveTo(60 + i * 105, 0); ctx.lineTo(118 + i * 105, 0);
    ctx.lineTo(70 + i * 105, PANEL_H); ctx.lineTo(6 + i * 105, PANEL_H);
    ctx.closePath(); ctx.fill();
  }
  ctx.fillStyle = '#f4e3b2';
  ctx.beginPath(); ctx.moveTo(0, 356);
  ctx.bezierCurveTo(160, 330, 360, 372, PANEL_W, 344);
  ctx.lineTo(PANEL_W, PANEL_H); ctx.lineTo(0, PANEL_H); ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.65)';
  for (let i = 0; i < 46; i++) {
    ctx.beginPath();
    ctx.arc(rnd() * PANEL_W, rnd() * 330, 1.6 + rnd() * 3.4, 0, Math.PI * 2); ctx.fill();
  }
  ctx.strokeStyle = 'rgba(20,120,90,0.55)'; ctx.lineWidth = 3; ctx.lineCap = 'round';
  for (let x = 24; x < PANEL_W; x += 44) {
    ctx.beginPath(); ctx.moveTo(x, 402);
    ctx.quadraticCurveTo(x + 9, 372, x - 3, 348 + (x % 3) * 7); ctx.stroke();
  }
}

function paintCraterLake(ctx) {
  // the volcano itself, snowless and friendly, behind the water
  ctx.fillStyle = '#6d6875';
  ctx.beginPath(); ctx.moveTo(96, 252); ctx.lineTo(238, 84); ctx.lineTo(322, 84);
  ctx.lineTo(470, 252); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#8d99ae';
  ctx.beginPath(); ctx.moveTo(238, 84); ctx.lineTo(322, 84); ctx.lineTo(392, 252);
  ctx.lineTo(282, 252); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#e9edc9';
  ctx.beginPath(); ctx.ellipse(280, 88, 44, 11, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.8)'; ctx.lineWidth = 5; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(280, 66);
  ctx.bezierCurveTo(258, 44, 306, 36, 288, 14); ctx.stroke();
  distantHills(ctx, '#95b8a2', '#5e8c61', 286);
  const g = ctx.createLinearGradient(0, 262, 0, PANEL_H);
  g.addColorStop(0, '#7fc8bc'); g.addColorStop(1, '#2a7f9e');
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.moveTo(0, 292);
  ctx.bezierCurveTo(170, 272, 380, 306, PANEL_W, 288);
  ctx.lineTo(PANEL_W, PANEL_H); ctx.lineTo(0, PANEL_H); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.55)'; ctx.lineWidth = 2.4;
  const rnd = seededRandom(7);
  for (let i = 0; i < 22; i++) {
    const x = rnd() * 520 + 12, y = 306 + rnd() * 96, w = 16 + rnd() * 30;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + w, y); ctx.stroke();
  }
  ctx.fillStyle = '#7fb069'; ctx.fillRect(0, 398, PANEL_W, 22);
}

function paintCoffeeRows(ctx) {
  distantHills(ctx, '#b7e4c7', '#74c69d', 238);
  const rows = ['#40916c', '#2d6a4f', '#40916c', '#1b4332'];
  rows.forEach((colour, i) => {
    const y = 252 + i * 44;
    ctx.fillStyle = colour;
    ctx.beginPath(); ctx.moveTo(0, y + 30);
    ctx.bezierCurveTo(170, y - 14, 360, y + 36, PANEL_W, y + 2);
    ctx.lineTo(PANEL_W, PANEL_H); ctx.lineTo(0, PANEL_H); ctx.closePath(); ctx.fill();
  });
  const rnd = seededRandom(1234);
  for (let i = 0; i < 130; i++) {
    const x = rnd() * PANEL_W, y = 258 + rnd() * 150;
    ctx.fillStyle = rnd() > 0.72 ? '#e63946' : 'rgba(20,60,35,0.5)';
    ctx.beginPath(); ctx.arc(x, y, 2.6, 0, Math.PI * 2); ctx.fill();
  }
  ctx.strokeStyle = '#e9d8a6'; ctx.lineWidth = 13; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(24, 420);
  ctx.bezierCurveTo(200, 356, 340, 404, 536, 330); ctx.stroke();
}

export const BACKGROUNDS = {
  terraces: (ctx) => { distantHills(ctx, '#a7c4a0', '#7fb069', 220); paintTerraceBands(ctx); },
  reef: paintReefWater,
  'volcano-lake': paintCraterLake,
  coffee: paintCoffeeRows,
};

export function paintScene(ctx, scene, variant) {
  ctx.clearRect(0, 0, PANEL_W, PANEL_H);
  skyGradient(ctx, scene);
  BACKGROUNDS[scene.id](ctx);
  const diffByObject = new Map();
  scene.diffs.forEach((d) => { if (d.o !== undefined) diffByObject.set(d.o, d); });
  scene.objects.forEach((o, i) => {
    if (variant === 1 && diffByObject.has(i)) {
      const d = diffByObject.get(i);
      if (d.type === 'gone') return;
      paintObject(ctx, mutatedObject(scene, d));
    } else {
      paintObject(ctx, o);
    }
  });
  if (variant === 1) {
    scene.diffs.filter((d) => d.type === 'extra')
      .forEach((d) => paintObject(ctx, d.obj));
  }
  // drifting pollen / plankton sparkle, identical on both panels so it
  // can never be mistaken for a difference
  const sparkle = seededRandom(20261216);
  ctx.fillStyle = 'rgba(255,255,255,0.35)';
  for (let i = 0; i < 36; i++) {
    ctx.beginPath();
    ctx.arc(sparkle() * PANEL_W, sparkle() * PANEL_H, 1.3 + sparkle() * 1.8, 0, Math.PI * 2);
    ctx.fill();
  }
  paintConservatoryDetail(ctx, scene);
  // soft vignette so both panels share one photographic style
  const v = ctx.createRadialGradient(280, 200, 170, 280, 210, 440);
  v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(16,26,18,0.30)');
  ctx.fillStyle = v; ctx.fillRect(0, 0, PANEL_W, PANEL_H);
}

// Gilded Conservatory detail layer (v8): dense painted dressing that is
// IDENTICAL on both panels (seeded, variant-independent) so it can never
// be mistaken for a lie — hanging vines + lantern glow across the top,
// god-ray light shafts, foreground foliage silhouettes in the corners,
// drifting fireflies and a fine grain. This is what lifts each flat
// daylight scene toward a curated plate without touching the 12 diffs.
function paintConservatoryDetail(ctx, scene) {
  const rnd = seededRandom(777001);
  // god-ray shafts from the upper left
  ctx.save();
  ctx.globalCompositeOperation = 'overlay';
  for (let i = 0; i < 4; i++) {
    const x = 40 + i * 130 + rnd() * 40;
    const ray = ctx.createLinearGradient(x, 0, x + 150, PANEL_H);
    ray.addColorStop(0, 'rgba(255,236,170,0.30)');
    ray.addColorStop(1, 'rgba(255,236,170,0)');
    ctx.fillStyle = ray;
    ctx.beginPath();
    ctx.moveTo(x, 0); ctx.lineTo(x + 52, 0);
    ctx.lineTo(x + 190, PANEL_H); ctx.lineTo(x + 90, PANEL_H);
    ctx.closePath(); ctx.fill();
  }
  ctx.restore();
  // hanging vines with leaves + warm lanterns along the top edge
  for (let i = 0; i < 9; i++) {
    const x = 24 + i * 64 + rnd() * 22;
    const len = 44 + rnd() * 74;
    ctx.strokeStyle = 'rgba(24,64,40,0.85)'; ctx.lineWidth = 3; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x, -4);
    ctx.quadraticCurveTo(x + 10 - rnd() * 20, len * 0.55, x + 6 - rnd() * 12, len);
    ctx.stroke();
    for (let j = 0; j < 7; j++) {
      const t = j / 7, lx = x + Math.sin(t * 5 + i) * 9, ly = 6 + t * len;
      ctx.fillStyle = j % 2 ? 'rgba(34,96,54,0.92)' : 'rgba(52,128,72,0.92)';
      ctx.beginPath();
      ctx.ellipse(lx + (j % 2 ? 9 : -9), ly, 10, 5, (j % 2 ? -0.7 : 0.7), 0, Math.PI * 2);
      ctx.fill();
    }
    if (i % 2 === 0) {
      const ly = len + 16;
      const glow = ctx.createRadialGradient(x, ly, 2, x, ly, 34);
      glow.addColorStop(0, 'rgba(255,214,120,0.85)');
      glow.addColorStop(1, 'rgba(255,214,120,0)');
      ctx.fillStyle = glow;
      ctx.beginPath(); ctx.arc(x, ly, 34, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#ffdf8e';
      ctx.beginPath(); ctx.ellipse(x, ly, 8, 11, 0, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = 'rgba(122,84,20,0.9)'; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.ellipse(x, ly, 8, 11, 0, 0, Math.PI * 2); ctx.stroke();
    }
  }
  // foreground foliage silhouettes, bottom corners (depth framing)
  const leafCluster = (cx, cy, flip) => {
    for (let i = 0; i < 16; i++) {
      const a = (-0.25 - rnd() * 1.15) * flip;
      const d = 14 + rnd() * 78;
      const lx = cx + Math.cos(a) * d * flip, ly = cy + Math.sin(a) * d * 0.62;
      ctx.fillStyle = `rgba(${14 + rnd() * 22},${52 + rnd() * 40},${30 + rnd() * 24},0.94)`;
      ctx.beginPath();
      ctx.ellipse(lx, ly, 17 + rnd() * 15, 7 + rnd() * 5, a, 0, Math.PI * 2);
      ctx.fill();
    }
  };
  leafCluster(-6, PANEL_H + 8, 1);
  leafCluster(PANEL_W + 6, PANEL_H + 8, -1);
  leafCluster(-10, 26, 1);
  leafCluster(PANEL_W + 10, 26, -1);
  // brass corner flourishes inside each plate
  ctx.strokeStyle = 'rgba(201,162,39,0.85)'; ctx.lineWidth = 3; ctx.lineCap = 'round';
  const corner = (x, y, sx, sy) => {
    ctx.beginPath();
    ctx.moveTo(x + 34 * sx, y); ctx.lineTo(x, y); ctx.lineTo(x, y + 34 * sy);
    ctx.stroke();
    ctx.fillStyle = 'rgba(232,199,102,0.95)';
    ctx.beginPath(); ctx.arc(x + 7 * sx, y + 7 * sy, 3.4, 0, Math.PI * 2); ctx.fill();
  };
  corner(8, 8, 1, 1); corner(PANEL_W - 8, 8, -1, 1);
  corner(8, PANEL_H - 8, 1, -1); corner(PANEL_W - 8, PANEL_H - 8, -1, -1);
  // fireflies / dust motes in the light
  for (let i = 0; i < 42; i++) {
    const x = rnd() * PANEL_W, y = rnd() * PANEL_H, r = 1 + rnd() * 2.2;
    ctx.fillStyle = `rgba(255,232,160,${0.25 + rnd() * 0.5})`;
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
  }
  // fine painterly grain
  ctx.fillStyle = 'rgba(20,30,20,0.10)';
  for (let i = 0; i < 260; i++) {
    ctx.fillRect(rnd() * PANEL_W, rnd() * PANEL_H, 1.6, 1.6);
  }
  void scene;
}

// ---------------------------------------------------------------------------
// Edition 2 expansion: every first-edition world gains two more lies, and
// four new daylight worlds join the campaign (8 worlds, 96 lies in all).
// ---------------------------------------------------------------------------

function deepenFirstWorlds() {
  const extra = [
    // terraces: a lamp by the path and a second basket of harvest
    [O('lamp', 318, 262, 0.9, '#ffd166'), O('basket', 516, 392, 0.85, '#a9713f', { accent: '#06d6a0', c2: '#ffd166' })],
    // reef: a sleepy turtle junior and a shell-pink coral
    [O('turtle', 452, 84, 0.62, '#40916c', { c2: '#74c69d', flip: 1 }), O('coral', 196, 352, 0.72, '#ffb4a2', { accent: '#ffffff' })],
    // crater lake: a shore lamp and a picnic umbrella
    [O('lamp', 512, 356, 0.9, '#ffd166'), O('umbrella', 150, 372, 0.8, '#4361ee', { c2: '#ffffff' })],
    // coffee: a second kite and a harvest basket by the path
    [O('kite', 120, 150, 0.8, '#ffd166', { c2: '#e63946', accent: '#1d3557' }), O('basket', 196, 392, 0.85, '#a9713f', { accent: '#ffb703', c2: '#e63946' })],
  ];
  const labels = [
    ['the path lamp vanished', 'a harvest basket appeared'],
    ['the young turtle turned around', 'a pink coral appeared'],
    ['the shore lamp changed colour', 'a picnic umbrella appeared'],
    ['the second kite turned teal', 'a harvest basket appeared'],
  ];
  SCENES.forEach((scene, i) => {
    const base = scene.objects.length;
    scene.objects.push(extra[i][0]);
    if (i === 0) scene.diffs.push({ o: base, type: 'gone', label: labels[i][0] });
    if (i === 1) scene.diffs.push({ o: base, type: 'flip', label: labels[i][0] });
    if (i === 2) scene.diffs.push({ o: base, type: 'recolor', to: '#ef476f', label: labels[i][0] });
    if (i === 3) scene.diffs.push({ o: base, type: 'recolor', to: '#06d6a0', label: labels[i][0] });
    scene.diffs.push({ type: 'extra', obj: extra[i][1], label: labels[i][1] });
  });
}
deepenFirstWorlds();

function paintMangrove(ctx) {
  distantHills(ctx, '#a7c4a0', '#6a994e', 214);
  const g = ctx.createLinearGradient(0, 240, 0, PANEL_H);
  g.addColorStop(0, '#90e0c8'); g.addColorStop(1, '#1d7874');
  ctx.fillStyle = g; ctx.fillRect(0, 252, PANEL_W, PANEL_H - 252);
  ctx.strokeStyle = 'rgba(255,255,255,0.5)'; ctx.lineWidth = 2.4;
  const rnd = seededRandom(55);
  for (let i = 0; i < 18; i++) {
    const x = rnd() * 520 + 10, y = 282 + rnd() * 118;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 18 + rnd() * 26, y); ctx.stroke();
  }
  // arching mangrove roots along both banks
  ctx.strokeStyle = '#5b4632'; ctx.lineWidth = 5; ctx.lineCap = 'round';
  [46, 120, 448, 522].forEach((x) => {
    for (let i = -1; i <= 1; i++) {
      ctx.beginPath(); ctx.moveTo(x, 238);
      ctx.quadraticCurveTo(x + i * 26, 282, x + i * 40, 330); ctx.stroke();
    }
  });
}

function paintBamboo(ctx) {
  const rnd = seededRandom(777);
  for (let x = 8; x < PANEL_W; x += 30) {
    const lean = (rnd() - 0.5) * 26;
    ctx.strokeStyle = x % 60 ? '#40916c' : '#2d6a4f';
    ctx.lineWidth = 11; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x, PANEL_H);
    ctx.quadraticCurveTo(x + lean / 2, 210, x + lean, -10); ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,240,0.55)'; ctx.lineWidth = 3;
    for (let y = 52; y < PANEL_H; y += 74) {
      ctx.beginPath();
      ctx.moveTo(x + lean * (1 - y / PANEL_H) - 6, y);
      ctx.lineTo(x + lean * (1 - y / PANEL_H) + 6, y); ctx.stroke();
    }
    ctx.fillStyle = 'rgba(116,198,157,0.8)';
    for (let i = 0; i < 3; i++) {
      const lx = x + lean + (rnd() - 0.5) * 44, ly = 30 + rnd() * 190;
      ctx.beginPath(); ctx.ellipse(lx, ly, 17, 5, rnd() - 0.5, 0, Math.PI * 2); ctx.fill();
    }
  }
  ctx.fillStyle = '#386641';
  ctx.beginPath(); ctx.moveTo(0, 386);
  ctx.bezierCurveTo(180, 362, 380, 398, PANEL_W, 378);
  ctx.lineTo(PANEL_W, PANEL_H); ctx.lineTo(0, PANEL_H); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#e9d8a6'; ctx.lineWidth = 15; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-6, 424);
  ctx.bezierCurveTo(190, 378, 360, 416, 566, 372); ctx.stroke();
}

function paintAlpine(ctx) {
  // three snow-capped peaks over a flower meadow
  [[30, 250, 210], [190, 268, 300], [380, 250, 230]].forEach(([x, base, peak], i) => {
    ctx.fillStyle = ['#7d8597', '#6d6875', '#7d8597'][i];
    ctx.beginPath(); ctx.moveTo(x, base); ctx.lineTo(x + peak / 2, base - peak);
    ctx.lineTo(x + peak, base); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath(); ctx.moveTo(x + peak / 2 - 30, base - peak + 44);
    ctx.lineTo(x + peak / 2, base - peak); ctx.lineTo(x + peak / 2 + 30, base - peak + 44);
    ctx.lineTo(x + peak / 2 + 12, base - peak + 34);
    ctx.lineTo(x + peak / 2 - 6, base - peak + 48);
    ctx.lineTo(x + peak / 2 - 18, base - peak + 32);
    ctx.closePath(); ctx.fill();
  });
  distantHills(ctx, '#95d5b2', '#57a773', 300);
  ctx.fillStyle = '#74c69d'; ctx.fillRect(0, 336, PANEL_W, PANEL_H - 336);
  const rnd = seededRandom(31);
  const petal = ['#ef476f', '#ffd166', '#ffffff', '#9b5de5'];
  for (let i = 0; i < 90; i++) {
    ctx.fillStyle = petal[i % 4];
    ctx.beginPath();
    ctx.arc(rnd() * PANEL_W, 344 + rnd() * 68, 2.6, 0, Math.PI * 2); ctx.fill();
  }
}

function paintOasis(ctx) {
  const dunes = ['#f2cc8f', '#e9c46a', '#f4a261', '#e9c46a'];
  dunes.forEach((colour, i) => {
    const y = 168 + i * 58;
    ctx.fillStyle = colour;
    ctx.beginPath(); ctx.moveTo(0, y + 34);
    ctx.bezierCurveTo(160, y - 30, 360, y + 44, PANEL_W, y - 6);
    ctx.lineTo(PANEL_W, PANEL_H); ctx.lineTo(0, PANEL_H); ctx.closePath(); ctx.fill();
  });
  const g = ctx.createRadialGradient(280, 352, 12, 280, 356, 150);
  g.addColorStop(0, '#a8ecff'); g.addColorStop(1, '#2a9d8f');
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.ellipse(280, 358, 152, 40, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.65)'; ctx.lineWidth = 2.6;
  [0.55, 0.8].forEach((k) => {
    ctx.beginPath(); ctx.ellipse(280, 358, 152 * k, 40 * k, 0, 0.3, Math.PI - 0.4); ctx.stroke();
  });
}

BACKGROUNDS.mangrove = paintMangrove;
BACKGROUNDS.bamboo = paintBamboo;
BACKGROUNDS.alpine = paintAlpine;
BACKGROUNDS.oasis = paintOasis;

SCENES.push(
  {
    id: 'mangrove', name: 'Mangrove Dawn', place: 'Mangrove roots at first light',
    sky: ['#ffe8c2', '#cdeac0'], ground: '#1d7874', time: 165,
    objects: [
      O('sun', 280, 62, 0.95, '#ffb703'),
      O('cloud', 110, 54, 0.8, '#ffffff'),
      O('cloud', 468, 66, 0.75, '#fff7e6'),
      O('tree', 84, 196, 1.05, '#2d6a4f', { c2: '#40916c', accent: '#ffd166' }),
      O('tree', 486, 192, 1, '#1b4332', { c2: '#2d6a4f', accent: '#ef476f' }),
      O('boat', 196, 316, 1, '#e76f51', { c2: '#ffffff', accent: '#ffd166' }),
      O('boat', 408, 344, 0.85, '#4361ee', { c2: '#ffe8c2', accent: '#06d6a0', flip: 1 }),
      O('bird', 356, 118, 0.9, '#ffffff', { c2: '#ffd6dd' }),
      O('bird', 150, 132, 0.8, '#457b9d', { c2: '#a8dadc', flip: 1 }),
      O('fish', 300, 386, 0.85, '#ff9f1c', { c2: '#ffe5b4' }),
      O('flowers', 84, 392, 0.95, '#ef476f', { seed: 61 }),
      O('signpost', 512, 372, 0.9, '#2a9d8f'),
      O('basket', 128, 348, 0.9, '#c98a4b', { accent: '#e63946', c2: '#ffb703' }),
    ],
    diffs: [
      { o: 0, type: 'move', dx: 40, dy: 12, label: 'the sun drifted' },
      { o: 3, type: 'accent', to: '#ef476f', label: 'the mangrove fruit turned pink' },
      { o: 5, type: 'recolor2', to: '#ffd166', label: 'the sail turned yellow' },
      { o: 6, type: 'flip', label: 'the blue boat turned around' },
      { o: 7, type: 'gone', label: 'the white bird left' },
      { o: 9, type: 'recolor', to: '#06d6a0', label: 'the fish turned green' },
      { o: 10, type: 'recolor', to: '#ffd166', label: 'the flowers turned yellow' },
      { o: 11, type: 'flip', label: 'the signpost flipped' },
      { o: 1, type: 'gone', label: 'a cloud vanished' },
      { o: 12, type: 'accent', to: '#4361ee', label: 'the basket fruit changed' },
      { o: 4, type: 'accent', to: '#ffd166', label: 'the far tree fruit changed' },
      { type: 'extra', obj: O('bird', 448, 150, 0.85, '#9b5de5', { c2: '#e0aaff' }), label: 'a purple bird arrived' },
    ],
  },
  {
    id: 'bamboo', name: 'Bamboo Grove', place: 'A bamboo grove path, mid-morning',
    sky: ['#eaf7d3', '#b7e4c7'], ground: '#386641', time: 165,
    objects: [
      O('sun', 492, 58, 0.85, '#ffd166'),
      O('hut', 128, 300, 1, '#7a4a21', { c2: '#f3e2c2', flag: '#06d6a0', accent: '#c1443c' }),
      O('tree', 452, 286, 1, '#1b4332', { c2: '#40916c', accent: '#ffb703' }),
      O('bird', 262, 96, 0.9, '#e63946', { c2: '#ffd6dd' }),
      O('bird', 356, 142, 0.8, '#4361ee', { c2: '#b8c6ff', flip: 1 }),
      O('flowers', 268, 388, 1, '#ffffff', { seed: 71, accent: '#ef476f' }),
      O('flowers', 492, 392, 0.9, '#ffd166', { seed: 73, accent: '#e63946' }),
      O('basket', 356, 374, 1, '#c98a4b', { accent: '#7fb069', c2: '#e63946' }),
      O('bicycle', 196, 378, 0.95, '#06d6a0', { accent: '#ffd166' }),
      O('signpost', 312, 318, 0.95, '#e76f51'),
      O('lamp', 72, 368, 0.95, '#ffd166'),
      O('rock', 428, 384, 0.9, '#8d99ae', { accent: '#ffffff' }),
      O('kite', 150, 110, 0.85, '#9b5de5', { c2: '#ffffff', accent: '#ffd166' }),
    ],
    diffs: [
      { o: 1, type: 'flag', to: '#e63946', label: 'the hut flag changed colour' },
      { o: 3, type: 'gone', label: 'the red bird left' },
      { o: 4, type: 'flip', label: 'the blue bird turned around' },
      { o: 5, type: 'accent', to: '#4361ee', label: 'the flower hearts changed' },
      { o: 7, type: 'accent', to: '#ffd166', label: 'the basket greens changed' },
      { o: 8, type: 'recolor', to: '#e63946', label: 'the bicycle turned red' },
      { o: 9, type: 'flip', label: 'the signpost flipped' },
      { o: 10, type: 'gone', label: 'the path lamp vanished' },
      { o: 0, type: 'move', dx: -42, dy: 14, label: 'the sun drifted' },
      { o: 12, type: 'recolor', to: '#06d6a0', label: 'the kite turned teal' },
      { o: 2, type: 'accent', to: '#ef476f', label: 'the tree fruit turned pink' },
      { type: 'extra', obj: O('bird', 452, 104, 0.85, '#ffb703', { c2: '#fff3b0' }), label: 'a golden bird arrived' },
    ],
  },
  {
    id: 'alpine', name: 'Alpine Meadow', place: 'Snow peaks over a flower meadow',
    sky: ['#d8f3ff', '#ffe8c2'], ground: '#74c69d', time: 165,
    objects: [
      O('sun', 84, 60, 0.95, '#ffd166'),
      O('cloud', 300, 50, 0.85, '#ffffff'),
      O('cloud', 478, 84, 0.7, '#fff7e6'),
      O('hut', 452, 316, 1, '#8a5a2b', { c2: '#f3e2c2', flag: '#e63946', accent: '#4361ee' }),
      O('tree', 92, 300, 1.05, '#1b4332', { c2: '#2d6a4f', accent: '#ffffff' }),
      O('tree', 210, 330, 0.9, '#2d6a4f', { c2: '#40916c', accent: '#ffd166' }),
      O('bird', 196, 108, 0.9, '#457b9d', { c2: '#a8dadc' }),
      O('bird', 392, 132, 0.8, '#e76f51', { c2: '#ffe5d9', flip: 1 }),
      O('flowers', 322, 392, 1, '#ef476f', { seed: 83 }),
      O('basket', 140, 386, 0.95, '#c98a4b', { accent: '#e63946', c2: '#ffb703' }),
      O('signpost', 262, 366, 0.9, '#4361ee'),
      O('rock', 514, 388, 0.9, '#8d99ae', { accent: '#ffd166' }),
      O('kite', 330, 150, 0.85, '#e63946', { c2: '#ffd166', accent: '#1d3557' }),
    ],
    diffs: [
      { o: 3, type: 'flag', to: '#4361ee', label: 'the chalet flag changed colour' },
      { o: 4, type: 'accent', to: '#ef476f', label: 'the pine cones turned pink' },
      { o: 6, type: 'gone', label: 'a bird flew away' },
      { o: 7, type: 'flip', label: 'the orange bird turned around' },
      { o: 8, type: 'recolor', to: '#9b5de5', label: 'the meadow flowers turned purple' },
      { o: 9, type: 'accent', to: '#06d6a0', label: 'the basket fruit changed' },
      { o: 10, type: 'flip', label: 'the trail sign flipped' },
      { o: 0, type: 'move', dx: 38, dy: 12, label: 'the sun drifted' },
      { o: 12, type: 'recolor', to: '#4361ee', label: 'the kite turned blue' },
      { o: 2, type: 'gone', label: 'a cloud vanished' },
      { o: 5, type: 'accent', to: '#ef476f', label: 'the small pine fruit changed' },
      { type: 'extra', obj: O('bird', 452, 168, 0.85, '#06d6a0', { c2: '#c8ffe9' }), label: 'a teal bird arrived' },
    ],
  },
  {
    id: 'oasis', name: 'Desert Oasis', place: 'A desert oasis at golden hour',
    sky: ['#ffe5d9', '#ffd6a5'], ground: '#e9c46a', time: 165,
    objects: [
      O('sun', 462, 66, 1, '#ff9f1c'),
      O('cloud', 140, 56, 0.85, '#ffffff'),
      O('palm', 116, 252, 1.1, '#2a9d5c'),
      O('palm', 452, 244, 1.05, '#21865a', { flip: 1 }),
      O('palm', 330, 282, 0.85, '#2a9d5c'),
      O('hut', 196, 252, 0.95, '#c1443c', { c2: '#f7e8c9', flag: '#ffd166', accent: '#7a4a21' }),
      O('bird', 300, 104, 0.9, '#e63946', { c2: '#ffd6dd' }),
      O('umbrella', 392, 352, 0.95, '#ef476f', { c2: '#ffffff' }),
      O('basket', 150, 368, 1, '#c98a4b', { accent: '#ffb703', c2: '#e63946' }),
      O('flowers', 500, 392, 0.9, '#ffffff', { seed: 97, accent: '#ffd166' }),
      O('signpost', 66, 356, 0.9, '#2a9d8f'),
      O('rock', 262, 396, 0.85, '#b08968', { accent: '#ffffff' }),
      O('kite', 212, 128, 0.85, '#4361ee', { c2: '#ffffff', accent: '#e63946' }),
    ],
    diffs: [
      { o: 2, type: 'flip', label: 'the palm leaned the other way' },
      { o: 3, type: 'accent', to: '#e63946', label: 'the dates turned red' },
      { o: 5, type: 'flag', to: '#4361ee', label: 'the hut flag changed colour' },
      { o: 6, type: 'gone', label: 'the red bird left' },
      { o: 7, type: 'recolor', to: '#4361ee', label: 'the umbrella turned blue' },
      { o: 8, type: 'accent', to: '#9b5de5', label: 'the basket fruit changed' },
      { o: 9, type: 'recolor', to: '#ef476f', label: 'the oasis flowers turned pink' },
      { o: 10, type: 'flip', label: 'the signpost flipped' },
      { o: 0, type: 'move', dx: -40, dy: 14, label: 'the sun drifted' },
      { o: 12, type: 'recolor', to: '#06d6a0', label: 'the kite turned teal' },
      { o: 1, type: 'gone', label: 'a cloud vanished' },
      { type: 'extra', obj: O('bird', 388, 150, 0.85, '#ffd166', { c2: '#fff3b0', flip: 1 }), label: 'a golden bird arrived' },
    ],
  },
);
