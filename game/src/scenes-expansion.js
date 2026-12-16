// scenes-expansion.js — eight more daylight worlds (16 in all, 192 lies),
// plus the Endless Forge: a seeded generator that forges a fresh lying
// picture from any world, and a Daily forge everyone shares by date.

import { SCENES, BACKGROUNDS, O, distantHills, PANEL_W, PANEL_H } from './scenes-daylight.js';
import { seededRandom } from './paint-objects.js';

function bands(ctx, colours, startY, step) {
  colours.forEach((colour, i) => {
    const y = startY + i * step;
    ctx.fillStyle = colour;
    ctx.beginPath(); ctx.moveTo(0, y + 30);
    ctx.bezierCurveTo(160, y - 22, 370, y + 40, PANEL_W, y - 4);
    ctx.lineTo(PANEL_W, PANEL_H); ctx.lineTo(0, PANEL_H); ctx.closePath(); ctx.fill();
  });
}

function speckle(ctx, seed, colours, y0, y1, n, r) {
  const rnd = seededRandom(seed);
  for (let i = 0; i < n; i++) {
    ctx.fillStyle = colours[i % colours.length];
    ctx.beginPath();
    ctx.arc(rnd() * PANEL_W, y0 + rnd() * (y1 - y0), r, 0, Math.PI * 2); ctx.fill();
  }
}

const NEW_BACKGROUNDS = {
  savanna(ctx) {
    distantHills(ctx, '#e9d8a6', '#d9b36c', 252);
    bands(ctx, ['#e9c46a', '#d9a441', '#c98a2d'], 268, 52);
    speckle(ctx, 41, ['rgba(120,80,20,0.5)'], 300, 414, 70, 2.4);
  },
  'pine-forest'(ctx) {
    distantHills(ctx, '#95b8a2', '#5e8c61', 238);
    for (let x = 6; x < PANEL_W; x += 34) {
      const h = 120 + ((x * 37) % 70);
      ctx.fillStyle = x % 68 ? '#1b4332' : '#2d6a4f';
      ctx.beginPath(); ctx.moveTo(x - 22, 330); ctx.lineTo(x, 330 - h);
      ctx.lineTo(x + 22, 330); ctx.closePath(); ctx.fill();
    }
    bands(ctx, ['#40916c', '#2d6a4f'], 330, 48);
  },
  'tea-hills'(ctx) {
    distantHills(ctx, '#b7e4c7', '#74c69d', 216);
    bands(ctx, ['#74c69d', '#40916c', '#74c69d', '#2d6a4f', '#40916c'], 224, 40);
    speckle(ctx, 43, ['rgba(20,70,40,0.45)'], 250, 414, 110, 2.6);
  },
  'river-delta'(ctx) {
    distantHills(ctx, '#a7c4a0', '#7fb069', 226);
    ctx.fillStyle = '#57a773'; ctx.fillRect(0, 248, PANEL_W, PANEL_H - 248);
    ctx.strokeStyle = '#7fc8bc'; ctx.lineCap = 'round';
    [[26, 14], [120, 11], [250, 15], [390, 11], [500, 14]].forEach(([x, w]) => {
      ctx.lineWidth = w;
      ctx.beginPath(); ctx.moveTo(280, 248);
      ctx.quadraticCurveTo((280 + x) / 2, 330, x, 424); ctx.stroke();
    });
  },
  'sunflower-field'(ctx) {
    distantHills(ctx, '#cdeac0', '#95d5b2', 240);
    bands(ctx, ['#74c69d', '#57a773', '#40916c'], 262, 54);
    const rnd = seededRandom(47);
    for (let i = 0; i < 46; i++) {
      const x = rnd() * PANEL_W, y = 282 + rnd() * 126, r = 6 + rnd() * 6;
      ctx.strokeStyle = '#2e7d32'; ctx.lineWidth = 2.6;
      ctx.beginPath(); ctx.moveTo(x, y + r + 12); ctx.lineTo(x, y); ctx.stroke();
      ctx.fillStyle = '#ffb703';
      ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#7a4a21';
      ctx.beginPath(); ctx.arc(x, y, r * 0.45, 0, Math.PI * 2); ctx.fill();
    }
  },
  canyon(ctx) {
    const walls = ['#e76f51', '#d1603d', '#b44a2e'];
    walls.forEach((colour, i) => {
      ctx.fillStyle = colour;
      ctx.beginPath();
      ctx.moveTo(0, 120 + i * 56); ctx.lineTo(150 - i * 26, 196 + i * 52);
      ctx.lineTo(120 - i * 20, PANEL_H); ctx.lineTo(0, PANEL_H); ctx.closePath(); ctx.fill();
      ctx.beginPath();
      ctx.moveTo(PANEL_W, 110 + i * 58); ctx.lineTo(414 + i * 24, 198 + i * 50);
      ctx.lineTo(442 + i * 18, PANEL_H); ctx.lineTo(PANEL_W, PANEL_H); ctx.closePath(); ctx.fill();
    });
    ctx.fillStyle = '#7fc8bc';
    ctx.beginPath(); ctx.moveTo(196, PANEL_H);
    ctx.bezierCurveTo(250, 330, 320, 372, 372, PANEL_H); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#e9d8a6'; ctx.fillRect(120, 398, 320, 22);
  },
  'island-beach'(ctx) {
    const g = ctx.createLinearGradient(0, 190, 0, 330);
    g.addColorStop(0, '#7fe0d4'); g.addColorStop(1, '#1d9e9a');
    ctx.fillStyle = g; ctx.fillRect(0, 206, PANEL_W, 128);
    ctx.strokeStyle = 'rgba(255,255,255,0.7)'; ctx.lineWidth = 3;
    for (let i = 0; i < 4; i++) {
      ctx.beginPath(); ctx.moveTo(0, 238 + i * 26);
      ctx.bezierCurveTo(150, 226 + i * 26, 380, 250 + i * 26, PANEL_W, 234 + i * 26);
      ctx.stroke();
    }
    ctx.fillStyle = '#f7e8c9';
    ctx.beginPath(); ctx.moveTo(0, 340);
    ctx.bezierCurveTo(180, 316, 380, 356, PANEL_W, 334);
    ctx.lineTo(PANEL_W, PANEL_H); ctx.lineTo(0, PANEL_H); ctx.closePath(); ctx.fill();
  },
  'garden-market'(ctx) {
    distantHills(ctx, '#cdeac0', '#95d5b2', 232);
    bands(ctx, ['#95d5b2', '#74c69d', '#57a773'], 268, 52);
    // striped market awnings along the back
    [40, 170, 300, 430].forEach((x, i) => {
      for (let s = 0; s < 6; s++) {
        ctx.fillStyle = s % 2 ? '#ffffff' : ['#e63946', '#4361ee', '#06a37a', '#f59e0b'][i];
        ctx.beginPath();
        ctx.moveTo(x + s * 18, 238); ctx.lineTo(x + s * 18 + 18, 238);
        ctx.lineTo(x + s * 18 + 24, 268); ctx.lineTo(x + s * 18 - 6, 268);
        ctx.closePath(); ctx.fill();
      }
      ctx.fillStyle = '#a9713f'; ctx.fillRect(x - 4, 268, 116, 12);
    });
  },
};
Object.assign(BACKGROUNDS, NEW_BACKGROUNDS);

// One honest slot-machine of objects per world: same fair slots, each
// world dresses them in its own colours and names its own lies.
function forgeWorld(cfg) {
  const objects = [
    O('sun', cfg.sunX, 62, 0.95, cfg.sun),
    O('cloud', 150, 54, 0.85, '#ffffff'),
    O('cloud', 452, 76, 0.72, '#fff7e6'),
    O(cfg.hero, 118, cfg.heroY, 1.05, cfg.heroColour, { c2: cfg.heroAlt, accent: cfg.accent, flag: cfg.flag }),
    O('tree', 470, cfg.heroY - 8, 1, cfg.tree, { c2: cfg.treeAlt, accent: cfg.accent }),
    O('bird', 292, 104, 0.9, cfg.bird, { c2: '#ffffff' }),
    O('bird', 386, 142, 0.8, cfg.birdAlt, { c2: '#ffe5d9', flip: 1 }),
    O('flowers', 84, 390, 1, cfg.flower, { seed: cfg.seed, accent: '#ffffff' }),
    O('flowers', 478, 394, 0.95, cfg.flowerAlt, { seed: cfg.seed + 9, accent: cfg.accent }),
    O('basket', 262, 384, 1, '#c98a4b', { accent: cfg.accent, c2: cfg.flower }),
    O('signpost', 356, 352, 0.92, cfg.sign),
    O('kite', 208, 128, 0.85, cfg.kite, { c2: '#ffffff', accent: cfg.accent }),
    O('lamp', 520, 330, 0.92, '#ffd166'),
  ];
  const diffs = [
    { o: 0, type: 'move', dx: cfg.sunX > 280 ? -42 : 42, dy: 13, label: 'the sun drifted' },
    { o: 1, type: 'gone', label: 'a cloud vanished' },
    cfg.flag
      ? { o: 3, type: 'flag', to: cfg.lie, label: `the ${cfg.heroName} flag changed colour` }
      : { o: 3, type: 'accent', to: cfg.lie, label: `the ${cfg.heroName} fruit changed colour` },
    { o: 4, type: 'accent', to: cfg.lie, label: 'the tree fruit changed colour' },
    { o: 5, type: 'gone', label: 'a bird flew away' },
    { o: 6, type: 'flip', label: 'the second bird turned around' },
    { o: 7, type: 'recolor', to: cfg.lie, label: 'the flowers changed colour' },
    { o: 8, type: 'recolor', to: cfg.kite, label: 'the far flowers changed colour' },
    { o: 9, type: 'accent', to: cfg.lie, label: 'the basket fruit changed' },
    { o: 10, type: 'flip', label: 'the signpost flipped' },
    { o: 11, type: 'recolor', to: cfg.lie, label: 'the kite changed colour' },
    { type: 'extra', obj: O('bird', 448, 168, 0.85, cfg.lie, { c2: '#ffffff' }), label: 'a new bird arrived' },
  ];
  return {
    id: cfg.id, name: cfg.name, place: cfg.place,
    sky: cfg.sky, ground: cfg.ground, time: 165, objects, diffs,
  };
}

const EXPANSION_WORLDS = [
  { id: 'savanna', name: 'Golden Savanna', place: 'Acacia shade on a golden savanna',
    sky: ['#ffe8c2', '#ffd6a5'], ground: '#d9a441', sunX: 92, sun: '#ff9f1c',
    hero: 'tree', heroY: 252, heroColour: '#6a994e', heroAlt: '#386641', heroName: 'acacia',
    tree: '#386641', treeAlt: '#6a994e', accent: '#e63946', bird: '#e76f51', birdAlt: '#457b9d',
    flower: '#ffd166', flowerAlt: '#ffffff', sign: '#b44a2e', kite: '#4361ee', lie: '#9b5de5', seed: 101 },
  { id: 'pine-forest', name: 'Pine Forest', place: 'A pine forest clearing',
    sky: ['#d8f3ff', '#cdeac0'], ground: '#2d6a4f', sunX: 478, sun: '#ffd166',
    hero: 'hut', heroY: 316, heroColour: '#7a4a21', heroAlt: '#f3e2c2', heroName: 'cabin', flag: '#06d6a0',
    tree: '#1b4332', treeAlt: '#40916c', accent: '#ffb703', bird: '#4361ee', birdAlt: '#e63946',
    flower: '#ffffff', flowerAlt: '#ef476f', sign: '#2a9d8f', kite: '#ffd166', lie: '#e63946', seed: 103 },
  { id: 'tea-hills', name: 'Tea Hills', place: 'Tea rows rolling to the horizon',
    sky: ['#ffe5d9', '#d9f2e2'], ground: '#40916c', sunX: 96, sun: '#ffb703',
    hero: 'hut', heroY: 268, heroColour: '#2a9d8f', heroAlt: '#f7e8c9', heroName: 'tea house', flag: '#e63946',
    tree: '#2d6a4f', treeAlt: '#74c69d', accent: '#ffd166', bird: '#ffffff', birdAlt: '#e76f51',
    flower: '#ffffff', flowerAlt: '#ffd166', sign: '#9b5de5', kite: '#06d6a0', lie: '#4361ee', seed: 107 },
  { id: 'river-delta', name: 'River Delta', place: 'Where the river splits into five',
    sky: ['#d8f3ff', '#ffe8c2'], ground: '#57a773', sunX: 470, sun: '#ffd166',
    hero: 'boat', heroY: 330, heroColour: '#c1443c', heroAlt: '#ffffff', heroName: 'ferry',
    tree: '#2e7d32', treeAlt: '#43aa5b', accent: '#ffd166', bird: '#457b9d', birdAlt: '#ffffff',
    flower: '#ef476f', flowerAlt: '#ffd166', sign: '#4361ee', kite: '#e63946', lie: '#06d6a0', seed: 109 },
  { id: 'sunflower-field', name: 'Sunflower Field', place: 'A field that watches the sun',
    sky: ['#fff3d6', '#bfe8ff'], ground: '#57a773', sunX: 280, sun: '#ffb703',
    hero: 'hut', heroY: 300, heroColour: '#e76f51', heroAlt: '#fff7e6', heroName: 'barn', flag: '#4361ee',
    tree: '#386641', treeAlt: '#6a994e', accent: '#ffb703', bird: '#4361ee', birdAlt: '#e76f51',
    flower: '#ffd166', flowerAlt: '#ffffff', sign: '#06a37a', kite: '#9b5de5', lie: '#e63946', seed: 113 },
  { id: 'canyon', name: 'Red Canyon', place: 'A river at the bottom of a red canyon',
    sky: ['#ffe5d9', '#ffd6a5'], ground: '#e9d8a6', sunX: 280, sun: '#ff9f1c',
    hero: 'boat', heroY: 372, heroColour: '#4361ee', heroAlt: '#ffffff', heroName: 'raft',
    tree: '#6a994e', treeAlt: '#386641', accent: '#ffd166', bird: '#e63946', birdAlt: '#457b9d',
    flower: '#ffffff', flowerAlt: '#ef476f', sign: '#b44a2e', kite: '#ffd166', lie: '#06d6a0', seed: 127 },
  { id: 'island-beach', name: 'Island Beach', place: 'A small island, a long afternoon',
    sky: ['#d8f3ff', '#ffe8c2'], ground: '#f7e8c9', sunX: 88, sun: '#ffd166',
    hero: 'palm', heroY: 300, heroColour: '#2a9d5c', heroAlt: '#21865a', heroName: 'palm',
    tree: '#21865a', treeAlt: '#2a9d5c', accent: '#e63946', bird: '#ffffff', birdAlt: '#ef476f',
    flower: '#ef476f', flowerAlt: '#ffffff', sign: '#e76f51', kite: '#4361ee', lie: '#9b5de5', seed: 131 },
  { id: 'garden-market', name: 'Garden Market', place: 'Market awnings over garden rows',
    sky: ['#fff3d6', '#d9f2e2'], ground: '#74c69d', sunX: 484, sun: '#ffb703',
    hero: 'umbrella', heroY: 340, heroColour: '#e63946', heroAlt: '#ffffff', heroName: 'stall umbrella',
    tree: '#2d6a4f', treeAlt: '#40916c', accent: '#ffd166', bird: '#9b5de5', birdAlt: '#06a37a',
    flower: '#ef476f', flowerAlt: '#ffd166', sign: '#4361ee', kite: '#06d6a0', lie: '#e63946', seed: 137 },
];

EXPANSION_WORLDS.forEach((cfg) => SCENES.push(forgeWorld(cfg)));

// --- The Endless Forge -------------------------------------------------------
// Re-rolls twelve fresh lies into a copy of a world from a seed, so the
// hunt never repeats: same painting, new dishonesty, every time.

const LIE_COLOURS = ['#e63946', '#4361ee', '#06d6a0', '#9b5de5', '#ffb703', '#ef476f'];

export function forgeEndlessWorld(seed) {
  const rnd = seededRandom(seed);
  const base = SCENES[Math.floor(rnd() * 16) % SCENES.length];
  const order = base.objects.map((_, i) => i)
    .sort(() => rnd() - 0.5).slice(0, 11);
  const diffs = order.map((o) => {
    const obj = base.objects[o];
    const roll = rnd();
    const colour = LIE_COLOURS[Math.floor(rnd() * LIE_COLOURS.length)];
    if (roll < 0.3) return { o, type: 'recolor', to: colour, label: `the ${obj.kind} changed colour` };
    if (roll < 0.5) return { o, type: 'gone', label: `the ${obj.kind} vanished` };
    if (roll < 0.7) return { o, type: 'flip', label: `the ${obj.kind} turned around` };
    if (roll < 0.85) return { o, type: 'accent', to: colour, label: `the ${obj.kind} details changed` };
    return { o, type: 'move', dx: Math.round((rnd() - 0.5) * 80), dy: Math.round((rnd() - 0.5) * 36), label: `the ${obj.kind} drifted` };
  });
  diffs.push({
    type: 'extra',
    obj: O('bird', 90 + rnd() * 380, 80 + rnd() * 90, 0.85,
      LIE_COLOURS[Math.floor(rnd() * LIE_COLOURS.length)], { c2: '#ffffff' }),
    label: 'a forged bird arrived',
  });
  return {
    ...base,
    id: base.id,
    name: `${base.name} · Forged #${seed % 100000}`,
    place: `Endless Forge seed ${seed}: ${base.place.toLowerCase()}, re-lied`,
    diffs,
  };
}

export function dailyForgeSeed(date = new Date()) {
  return date.getUTCFullYear() * 10000 + (date.getUTCMonth() + 1) * 100 + date.getUTCDate();
}

// ---------------------------------------------------------------------------
// Edition 4: sixteen further worlds (32 in all, 384 hand-placed lies),
// reusing the painted backgrounds in new palettes and new dishonesty.
// ---------------------------------------------------------------------------

const MORE_WORLDS = [
  ['terraces', 'terraces-dawn', 'Terraces at Dawn', 'The same terraces, earlier and pinker', '#ef476f'],
  ['reef', 'reef-shallows', 'Reef Shallows', 'Sunlight through two metres of sea', '#ffb703'],
  ['volcano-lake', 'crater-mist', 'Crater Mist', 'Mist on the crater lake', '#9b5de5'],
  ['coffee', 'coffee-harvest', 'Coffee Harvest', 'Harvest week in the coffee rows', '#e63946'],
  ['mangrove', 'mangrove-noon', 'Mangrove Noon', 'Mangrove roots at noon', '#4361ee'],
  ['bamboo', 'bamboo-rain', 'Bamboo After Rain', 'Bamboo still dripping from the rain', '#06d6a0'],
  ['alpine', 'alpine-summer', 'Alpine Summer', 'High summer under the snow line', '#ef476f'],
  ['oasis', 'oasis-dusk', 'Oasis at Dusk', 'The oasis turns gold, then violet', '#9b5de5'],
  ['savanna', 'savanna-rains', 'Savanna Rains', 'First rains on the savanna', '#06a37a'],
  ['pine-forest', 'pine-snow', 'Pine Snowline', 'Pines at the snowline', '#4361ee'],
  ['tea-hills', 'tea-mist', 'Tea Mist', 'Mist rolling over the tea hills', '#e63946'],
  ['river-delta', 'delta-ferry', 'Delta Ferry', 'The ferry crosses the delta', '#ffb703'],
  ['sunflower-field', 'sunflower-late', 'Late Sunflowers', 'Late sunflowers, heavy heads', '#9b5de5'],
  ['canyon', 'canyon-river', 'Canyon River', 'The canyon river runs green', '#06d6a0'],
  ['island-beach', 'island-cove', 'Island Cove', 'A cove on the far side of the island', '#ef476f'],
  ['garden-market', 'market-morning', 'Market Morning', 'Market morning, awnings up', '#4361ee'],
];

MORE_WORLDS.forEach(([bg, id, name, place, lie], i) => {
  BACKGROUNDS[id] = BACKGROUNDS[bg];
  SCENES.push(forgeWorld({
    id, name, place,
    sky: i % 2 ? ['#ffe5d9', '#d9f2e2'] : ['#d8f3ff', '#ffe8c2'],
    ground: '#57a773', sunX: i % 2 ? 470 : 92, sun: '#ffb703',
    hero: ['hut', 'tree', 'boat', 'palm'][i % 4], heroY: 292,
    heroColour: ['#c1443c', '#2d6a4f', '#4361ee', '#2a9d5c'][i % 4],
    heroAlt: '#f7e8c9', heroName: ['hut', 'tree', 'boat', 'palm'][i % 4],
    flag: i % 4 === 0 ? '#ffd166' : undefined,
    tree: '#2d6a4f', treeAlt: '#74c69d', accent: '#ffd166',
    bird: '#457b9d', birdAlt: '#e76f51',
    flower: '#ef476f', flowerAlt: '#ffffff',
    sign: '#2a9d8f', kite: '#ffd166', lie, seed: 200 + i * 7,
  }));
});
