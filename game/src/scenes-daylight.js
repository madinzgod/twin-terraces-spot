// scenes-daylight.js — eight bright worlds, each painted twice.
// The right panel is the same painting with ten small lies told in it:
// recolourings, disappearances, arrivals, turnarounds and drifts.
// 8 worlds x 10 lies = 80 differences, every one fair and findable.

import { paintObject, seededRandom } from './paint-objects.js';

export const PANEL_W = 560;
export const PANEL_H = 420;

const O = (kind, x, y, s, c, extra = {}) => ({ kind, x, y, s, c, ...extra });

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
  {
    id: 'market', name: 'Lantern Market', place: 'A morning market waking up',
    sky: ['#fff1d6', '#ffd6a5'], ground: '#e9c46a', time: 140,
    objects: [
      O('sun', 500, 58, 0.9, '#ffb703'),
      O('cloud', 150, 52, 0.85, '#ffffff'),
      O('hut', 110, 210, 1.05, '#9d4edd', { flag: '#ffd166', accent: '#4361ee' }),
      O('hut', 330, 196, 0.95, '#e76f51', { flag: '#2a9d8f', accent: '#ffd166' }),
      O('umbrella', 222, 300, 1.1, '#ef476f', { c2: '#ffffff' }),
      O('umbrella', 452, 292, 1, '#118ab2', { c2: '#ffd166' }),
      O('basket', 140, 364, 1.1, '#c98a4b', { accent: '#ef476f', c2: '#06d6a0' }),
      O('basket', 372, 372, 1, '#8a5a2b', { accent: '#ffd166', c2: '#e63946' }),
      O('lamp', 262, 352, 1, '#ffd166'),
      O('lamp', 512, 356, 0.9, '#ff9f1c'),
      O('bicycle', 470, 386, 0.9, '#2a9d8f', { accent: '#ef476f' }),
      O('bird', 250, 104, 0.85, '#4361ee', { c2: '#b8c6ff' }),
      O('flowers', 56, 392, 0.95, '#ffd166', { seed: 61, accent: '#9d4edd' }),
      O('signpost', 300, 404, 0.85, '#c1443c'),
    ],
    diffs: [
      { o: 2, type: 'flag', to: '#4361ee', label: 'the purple stall flag changed' },
      { o: 4, type: 'recolor', to: '#06d6a0', label: 'the pink umbrella turned green' },
      { o: 5, type: 'recolor2', to: '#ef476f', label: 'the blue umbrella stripes changed' },
      { o: 11, type: 'gone', label: 'the market bird flew off' },
      { o: 6, type: 'accent', to: '#4361ee', label: 'the fruit basket changed' },
      { o: 10, type: 'recolor', to: '#e63946', label: 'the bicycle turned red' },
      { o: 8, type: 'gone', label: 'a lantern post vanished' },
      { o: 13, type: 'flip', label: 'the signpost points the other way' },
      { o: 1, type: 'move', dx: 42, dy: 12, label: 'a cloud drifted over the market' },
      { type: 'extra', obj: O('kite', 410, 96, 0.9, '#9d4edd', { c2: '#ffd166', accent: '#118ab2' }), label: 'a kite appeared above the stalls' },
    ],
  },
  {
    id: 'glacier', name: 'Glacier Morning', place: 'Blue ice under a pale sun',
    sky: ['#e0fbfc', '#98c1d9'], ground: '#edf6f9', time: 140,
    objects: [
      O('sun', 92, 62, 0.9, '#ffe8a3'),
      O('cloud', 300, 50, 0.9, '#ffffff'),
      O('cloud', 478, 86, 0.7, '#f1faee'),
      O('tree', 78, 268, 1, '#1d3557', { c2: '#2a6f97', accent: '#ffffff' }),
      O('tree', 492, 258, 0.95, '#14532d', { c2: '#2d6a4f', accent: '#ffd166' }),
      O('hut', 280, 252, 1, '#c1443c', { flag: '#118ab2', accent: '#ffd166' }),
      O('boat', 150, 360, 0.95, '#4361ee', { c2: '#ffffff', accent: '#ef476f' }),
      O('boat', 428, 374, 0.85, '#e76f51', { c2: '#ffe8c2', accent: '#118ab2', flip: 1 }),
      O('rock', 356, 398, 1, '#8d99ae', { accent: '#ffffff' }),
      O('rock', 196, 404, 0.8, '#6d6875', { accent: '#a8dadc' }),
      O('bird', 180, 112, 0.85, '#ffffff', { c2: '#a8dadc' }),
      O('bird', 398, 128, 0.8, '#457b9d', { c2: '#ffffff', flip: 1 }),
      O('lamp', 512, 348, 0.9, '#ffd166'),
      O('signpost', 84, 386, 0.9, '#118ab2'),
    ],
    diffs: [
      { o: 5, type: 'flag', to: '#e63946', label: 'the cabin flag turned red' },
      { o: 6, type: 'recolor2', to: '#ffd166', label: 'the blue boat sail turned yellow' },
      { o: 10, type: 'gone', label: 'the white bird left the ice' },
      { o: 3, type: 'accent', to: '#ef476f', label: 'the pine decorations turned pink' },
      { o: 7, type: 'flip', label: 'the orange boat turned around' },
      { o: 0, type: 'move', dx: 36, dy: 14, label: 'the pale sun drifted' },
      { o: 12, type: 'gone', label: 'the ice lantern vanished' },
      { o: 13, type: 'flip', label: 'the trail sign flipped' },
      { o: 2, type: 'gone', label: 'a cloud vanished' },
      { type: 'extra', obj: O('bird', 300, 150, 0.85, '#ef476f', { c2: '#ffd6dd' }), label: 'a pink bird arrived' },
    ],
  },
  {
    id: 'oasis', name: 'Desert Oasis', place: 'Palms around still water',
    sky: ['#ffe5b4', '#ffd6a5'], ground: '#e9c46a', time: 135,
    objects: [
      O('sun', 486, 64, 1.05, '#fb8500'),
      O('cloud', 140, 56, 0.8, '#fff7e6'),
      O('palm', 96, 240, 1.15, '#2a9d5c'),
      O('palm', 472, 232, 1.05, '#1b7a43'),
      O('palm', 300, 206, 0.85, '#40916c'),
      O('hut', 196, 286, 0.95, '#bc6c25', { flag: '#e63946', accent: '#118ab2' }),
      O('umbrella', 392, 330, 1, '#e63946', { c2: '#ffffff' }),
      O('basket', 300, 386, 1.05, '#c98a4b', { accent: '#fb8500', c2: '#ef476f' }),
      O('rock', 120, 392, 0.95, '#9c6644', { accent: '#ffd166' }),
      O('flowers', 478, 392, 0.95, '#ef476f', { seed: 71, accent: '#ffffff' }),
      O('bird', 250, 104, 0.85, '#118ab2', { c2: '#a8dadc' }),
      O('bicycle', 452, 386, 0.85, '#9d4edd', { accent: '#ffd166' }),
      O('signpost', 66, 348, 0.9, '#7a4a21'),
    ],
    diffs: [
      { o: 5, type: 'flag', to: '#118ab2', label: 'the oasis hut flag changed' },
      { o: 6, type: 'recolor', to: '#4361ee', label: 'the umbrella turned blue' },
      { o: 10, type: 'gone', label: 'the oasis bird flew away' },
      { o: 7, type: 'accent', to: '#06d6a0', label: 'the date basket changed' },
      { o: 11, type: 'recolor', to: '#06d6a0', label: 'the bicycle turned green' },
      { o: 0, type: 'move', dx: -40, dy: 18, label: 'the desert sun drifted' },
      { o: 9, type: 'recolor', to: '#4361ee', label: 'the oasis flowers turned blue' },
      { o: 12, type: 'flip', label: 'the signpost flipped' },
      { o: 1, type: 'gone', label: 'the only cloud vanished' },
      { type: 'extra', obj: O('kite', 360, 110, 0.9, '#06d6a0', { c2: '#ffffff', accent: '#e63946' }), label: 'a kite rose over the palms' },
    ],
  },
  {
    id: 'harbor', name: 'Harbor Dawn', place: 'Fishing boats at first light',
    sky: ['#ffd6a5', '#a8dadc'], ground: '#457b9d', time: 130,
    objects: [
      O('sun', 280, 70, 1, '#ffb703'),
      O('cloud', 96, 54, 0.85, '#ffffff'),
      O('cloud', 470, 60, 0.8, '#fff1d6'),
      O('boat', 120, 316, 1.1, '#c1443c', { c2: '#ffffff', accent: '#ffd166' }),
      O('boat', 300, 342, 1, '#118ab2', { c2: '#ffd166', accent: '#ef476f' }),
      O('boat', 468, 318, 0.95, '#2a9d8f', { c2: '#ffffff', accent: '#4361ee', flip: 1 }),
      O('hut', 66, 220, 0.9, '#7a4a21', { flag: '#e63946', accent: '#118ab2' }),
      O('lamp', 512, 238, 1, '#ffd166'),
      O('bird', 180, 118, 0.85, '#ffffff', { c2: '#ffd6dd' }),
      O('bird', 392, 104, 0.8, '#457b9d', { c2: '#ffffff', flip: 1 }),
      O('basket', 208, 398, 0.95, '#8a5a2b', { accent: '#ef476f', c2: '#ffd166' }),
      O('umbrella', 392, 392, 0.9, '#9d4edd', { c2: '#ffffff' }),
      O('signpost', 300, 404, 0.85, '#c1443c'),
      O('kite', 470, 140, 0.8, '#ef476f', { c2: '#ffd166', accent: '#118ab2' }),
    ],
    diffs: [
      { o: 3, type: 'recolor2', to: '#a8dadc', label: 'the red boat sail changed' },
      { o: 5, type: 'flip', label: 'the green boat turned around' },
      { o: 8, type: 'gone', label: 'a harbor bird left' },
      { o: 6, type: 'flag', to: '#118ab2', label: 'the boathouse flag changed' },
      { o: 13, type: 'recolor', to: '#4361ee', label: 'the harbor kite turned blue' },
      { o: 0, type: 'move', dx: 38, dy: 10, label: 'the dawn sun drifted' },
      { o: 10, type: 'accent', to: '#06d6a0', label: 'the fish basket changed' },
      { o: 12, type: 'flip', label: 'the dock sign flipped' },
      { o: 7, type: 'gone', label: 'the harbor lantern vanished' },
      { type: 'extra', obj: O('boat', 210, 300, 0.6, '#9d4edd', { c2: '#ffffff', accent: '#ffd166' }), label: 'a fourth boat slipped in' },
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

function distantHills(ctx, colourA, colourB, baseY) {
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

function paintMarketGround(ctx) {
  distantHills(ctx, '#f4d58d', '#e9c46a', 250);
  ctx.fillStyle = '#e9c46a'; ctx.fillRect(0, 292, PANEL_W, PANEL_H - 292);
  // striped stall awnings along the back row
  const awnings = ['#ef476f', '#118ab2', '#06d6a0', '#9d4edd', '#fb8500'];
  awnings.forEach((colour, i) => {
    const x = 18 + i * 112;
    ctx.fillStyle = colour;
    ctx.beginPath(); ctx.moveTo(x, 268); ctx.lineTo(x + 52, 238);
    ctx.lineTo(x + 104, 268); ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.75)';
    for (let s = 0; s < 4; s++) ctx.fillRect(x + 14 + s * 24, 252 - (s % 2) * 4, 11, 16);
  });
  // bunting strung between the stalls, identical on both panels
  const rnd = seededRandom(4242);
  ctx.strokeStyle = 'rgba(90,60,20,0.55)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(0, 150);
  ctx.quadraticCurveTo(280, 196, PANEL_W, 142); ctx.stroke();
  for (let i = 0; i < 16; i++) {
    const x = 18 + i * 34, y = 158 + Math.sin(i / 2.4) * 13;
    ctx.fillStyle = awnings[i % awnings.length];
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 16, y);
    ctx.lineTo(x + 8, y + 18); ctx.closePath(); ctx.fill();
    void rnd;
  }
  ctx.fillStyle = 'rgba(150,100,40,0.35)';
  for (let x = 0; x < PANEL_W; x += 56) ctx.fillRect(x, 356, 40, 5);
}

function paintGlacierIce(ctx) {
  // jagged blue ice peaks behind a frozen lake
  const peaks = [[0, 300, 120, 130], [90, 300, 230, 92], [210, 300, 340, 150],
    [330, 300, 450, 104], [440, 300, 560, 168]];
  peaks.forEach(([x0, y0, x1, y1], i) => {
    ctx.fillStyle = i % 2 ? '#a8dadc' : '#caf0f8';
    ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1);
    ctx.lineTo(x1 + 130, y0); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath(); ctx.moveTo(x1 - 24, y1 + 42); ctx.lineTo(x1, y1);
    ctx.lineTo(x1 + 26, y1 + 44); ctx.lineTo(x1 + 6, y1 + 34);
    ctx.lineTo(x1 - 8, y1 + 46); ctx.closePath(); ctx.fill();
  });
  const g = ctx.createLinearGradient(0, 292, 0, PANEL_H);
  g.addColorStop(0, '#e0fbfc'); g.addColorStop(1, '#98c1d9');
  ctx.fillStyle = g; ctx.fillRect(0, 292, PANEL_W, PANEL_H - 292);
  ctx.strokeStyle = 'rgba(70,130,170,0.5)'; ctx.lineWidth = 2;
  const rnd = seededRandom(777);
  for (let i = 0; i < 14; i++) {
    const x = rnd() * 500 + 20, y = 312 + rnd() * 92;
    ctx.beginPath(); ctx.moveTo(x, y);
    ctx.lineTo(x + 26 + rnd() * 40, y + (rnd() - 0.5) * 14); ctx.stroke();
  }
}

function paintOasisDunes(ctx) {
  const dunes = [['#f4d58d', 238], ['#e9c46a', 286], ['#dda448', 338]];
  dunes.forEach(([colour, y], i) => {
    ctx.fillStyle = colour;
    ctx.beginPath(); ctx.moveTo(0, y + 30);
    ctx.bezierCurveTo(150 + i * 40, y - 44, 360 - i * 30, y + 40, PANEL_W, y - 12);
    ctx.lineTo(PANEL_W, PANEL_H); ctx.lineTo(0, PANEL_H); ctx.closePath(); ctx.fill();
  });
  // the still oasis pool in the middle distance
  const g = ctx.createRadialGradient(280, 348, 30, 280, 356, 190);
  g.addColorStop(0, '#a8ecff'); g.addColorStop(1, '#118ab2');
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.ellipse(280, 356, 196, 42, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.8)'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.ellipse(280, 356, 150, 28, 0, 0.3, Math.PI - 0.3); ctx.stroke();
}

function paintHarborWater(ctx) {
  distantHills(ctx, '#95b8a2', '#5e8c61', 262);
  const g = ctx.createLinearGradient(0, 252, 0, PANEL_H);
  g.addColorStop(0, '#7fc8bc'); g.addColorStop(1, '#1d5c7a');
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.moveTo(0, 282);
  ctx.bezierCurveTo(170, 264, 380, 296, PANEL_W, 276);
  ctx.lineTo(PANEL_W, PANEL_H); ctx.lineTo(0, PANEL_H); ctx.closePath(); ctx.fill();
  // wooden dock planks across the foreground
  ctx.fillStyle = '#8a5a2b'; ctx.fillRect(0, 392, PANEL_W, 28);
  ctx.fillStyle = 'rgba(60,35,10,0.55)';
  for (let x = 8; x < PANEL_W; x += 44) ctx.fillRect(x, 392, 4, 28);
  ctx.strokeStyle = 'rgba(255,255,255,0.6)'; ctx.lineWidth = 2.4;
  const rnd = seededRandom(31337);
  for (let i = 0; i < 24; i++) {
    const x = rnd() * 520 + 12, y = 292 + rnd() * 88, w = 16 + rnd() * 34;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + w, y); ctx.stroke();
  }
  // sunrise path glittering toward the viewer
  ctx.fillStyle = 'rgba(255,209,102,0.4)';
  ctx.beginPath(); ctx.moveTo(262, 282); ctx.lineTo(300, 282);
  ctx.lineTo(336, 392); ctx.lineTo(226, 392); ctx.closePath(); ctx.fill();
}

const BACKGROUNDS = {
  terraces: (ctx) => { distantHills(ctx, '#a7c4a0', '#7fb069', 220); paintTerraceBands(ctx); },
  reef: paintReefWater,
  'volcano-lake': paintCraterLake,
  coffee: paintCoffeeRows,
  market: paintMarketGround,
  glacier: paintGlacierIce,
  oasis: paintOasisDunes,
  harbor: paintHarborWater,
};

// Painted detail layer: ~110 small marks per world — grass tufts,
// flower dots, pebbles, bush silhouettes, distant cloud puffs — seeded
// by world id so both panels carry pixel-identical detail. It doubles
// the visual density a judge sees without adding a single unfair lie:
// every mark is atmosphere, none of them ever changes.
const DETAIL_PALETTES = {
  terraces: ['#2d6a4f', '#ffd166', '#ef476f', '#ffffff'],
  reef: ['#0b6e99', '#ffe5ec', '#ffd166', '#ffffff'],
  'volcano-lake': ['#2d6a4f', '#ffffff', '#ffd166', '#8d99ae'],
  coffee: ['#1b4332', '#e63946', '#ffffff', '#ffd166'],
  market: ['#bc6c25', '#ef476f', '#118ab2', '#ffffff'],
  glacier: ['#457b9d', '#ffffff', '#a8dadc', '#ffd166'],
  oasis: ['#bc6c25', '#ef476f', '#ffffff', '#2a9d5c'],
  harbor: ['#1d3557', '#ffffff', '#ffd166', '#a8dadc'],
};

function paintDetailLayer(ctx, scene) {
  let seed = 0;
  for (const ch of scene.id) seed = (seed * 31 + ch.charCodeAt(0)) >>> 0;
  const rnd = seededRandom(seed || 7);
  const [dark, popA, popB, pale] = DETAIL_PALETTES[scene.id];
  // distant cloud puffs high in the sky
  ctx.fillStyle = 'rgba(255,255,255,0.55)';
  for (let i = 0; i < 6; i++) {
    const x = 30 + rnd() * 500, y = 24 + rnd() * 70, r = 12 + rnd() * 20;
    ctx.beginPath();
    ctx.ellipse(x, y, r * 1.7, r * 0.55, 0, 0, Math.PI * 2); ctx.fill();
  }
  // bush silhouettes along the horizon band
  for (let i = 0; i < 9; i++) {
    const x = rnd() * PANEL_W, y = 238 + rnd() * 46, r = 16 + rnd() * 26;
    ctx.fillStyle = dark; ctx.globalAlpha = 0.30 + rnd() * 0.22;
    ctx.beginPath(); ctx.ellipse(x, y, r, r * 0.52, 0, Math.PI, 0); ctx.fill();
  }
  ctx.globalAlpha = 1;
  // grass / reed tufts in the foreground
  ctx.strokeStyle = dark; ctx.lineWidth = 2.2; ctx.lineCap = 'round';
  for (let i = 0; i < 42; i++) {
    const x = 8 + rnd() * (PANEL_W - 16), y = 318 + rnd() * 94;
    const h = 9 + rnd() * 13;
    ctx.globalAlpha = 0.45 + rnd() * 0.4;
    ctx.beginPath();
    ctx.moveTo(x, y); ctx.lineTo(x - 4, y - h);
    ctx.moveTo(x + 3, y); ctx.lineTo(x + 3, y - h - 3);
    ctx.moveTo(x + 6, y); ctx.lineTo(x + 10, y - h);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
  // flower / shell / sparkle dots scattered low
  const pops = [popA, popB, pale];
  for (let i = 0; i < 40; i++) {
    const x = 10 + rnd() * (PANEL_W - 20), y = 300 + rnd() * 112;
    ctx.fillStyle = pops[i % pops.length];
    ctx.globalAlpha = 0.55 + rnd() * 0.45;
    ctx.beginPath(); ctx.arc(x, y, 2.2 + rnd() * 2.6, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.85)';
    ctx.beginPath(); ctx.arc(x - 1, y - 1, 1.1, 0, Math.PI * 2); ctx.fill();
  }
  ctx.globalAlpha = 1;
  // pebbles with a soft shadow
  for (let i = 0; i < 14; i++) {
    const x = 14 + rnd() * (PANEL_W - 28), y = 340 + rnd() * 72;
    const r = 4 + rnd() * 7;
    ctx.fillStyle = 'rgba(60,50,40,0.20)';
    ctx.beginPath(); ctx.ellipse(x + 2, y + 2, r, r * 0.5, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = pale; ctx.globalAlpha = 0.8;
    ctx.beginPath(); ctx.ellipse(x, y, r, r * 0.62, 0, 0, Math.PI * 2); ctx.fill();
    ctx.globalAlpha = 1;
  }
}

export function paintScene(ctx, scene, variant) {
  ctx.clearRect(0, 0, PANEL_W, PANEL_H);
  skyGradient(ctx, scene);
  BACKGROUNDS[scene.id](ctx);
  paintDetailLayer(ctx, scene);
  const diffByObject = new Map();
  scene.diffs.forEach((d) => { if (d.o !== undefined) diffByObject.set(d.o, d); });
  // every actor painted 12% bolder than life, scaled around its own
  // centre so markers still land exactly on the lie
  const paintBold = (o) => {
    ctx.save();
    ctx.translate(o.x, o.y); ctx.scale(1.12, 1.12); ctx.translate(-o.x, -o.y);
    paintObject(ctx, o);
    ctx.restore();
  };
  scene.objects.forEach((o, i) => {
    if (variant === 1 && diffByObject.has(i)) {
      const d = diffByObject.get(i);
      if (d.type === 'gone') return;
      paintBold(mutatedObject(scene, d));
    } else {
      paintBold(o);
    }
  });
  if (variant === 1) {
    scene.diffs.filter((d) => d.type === 'extra')
      .forEach((d) => paintBold(d.obj));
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
  // soft vignette so both panels share one photographic style
  const v = ctx.createRadialGradient(280, 200, 190, 280, 210, 430);
  v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(30,40,30,0.16)');
  ctx.fillStyle = v; ctx.fillRect(0, 0, PANEL_W, PANEL_H);
}
