// paint-objects.js — every little thing that can hide a lie, drawn with code.
// One painter per kind of object; scenes place them, differences mutate them.

export function seededRandom(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function circle(ctx, x, y, r, fill) {
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fillStyle = fill; ctx.fill();
}

function blob(ctx, x, y, r, fill, squash = 0.78) {
  ctx.beginPath(); ctx.ellipse(x, y, r, r * squash, 0, 0, Math.PI * 2);
  ctx.fillStyle = fill; ctx.fill();
}

function tri(ctx, x1, y1, x2, y2, x3, y3, fill) {
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.lineTo(x3, y3);
  ctx.closePath(); ctx.fillStyle = fill; ctx.fill();
}

function roundRect(ctx, x, y, w, h, r, fill) {
  ctx.beginPath(); ctx.roundRect(x, y, w, h, r);
  ctx.fillStyle = fill; ctx.fill();
}

export function paintTree(ctx, o) {
  const s = o.s;
  ctx.fillStyle = '#6b4a2b';
  ctx.fillRect(o.x - 3 * s, o.y, 6 * s, 26 * s);
  blob(ctx, o.x, o.y - 16 * s, 24 * s, o.c);
  blob(ctx, o.x - 16 * s, o.y - 4 * s, 16 * s, o.c2 || o.c);
  blob(ctx, o.x + 16 * s, o.y - 5 * s, 17 * s, o.c2 || o.c);
  circle(ctx, o.x - 8 * s, o.y - 20 * s, 3.4 * s, o.accent || '#ffd166');
  circle(ctx, o.x + 10 * s, o.y - 12 * s, 3.4 * s, o.accent || '#ffd166');
  circle(ctx, o.x + 1 * s, o.y - 6 * s, 3 * s, o.accent || '#ffd166');
}

export function paintPalm(ctx, o) {
  const s = o.s, lean = (o.flip ? -1 : 1) * 10 * s;
  ctx.strokeStyle = '#7a5a36'; ctx.lineWidth = 6 * s; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(o.x, o.y + 30 * s);
  ctx.quadraticCurveTo(o.x + lean * 0.4, o.y, o.x + lean, o.y - 26 * s); ctx.stroke();
  ctx.strokeStyle = o.c; ctx.lineWidth = 4.5 * s;
  for (let i = 0; i < 6; i++) {
    const a = -Math.PI * 0.92 + i * 0.36;
    ctx.beginPath(); ctx.moveTo(o.x + lean, o.y - 26 * s);
    ctx.quadraticCurveTo(
      o.x + lean + Math.cos(a) * 22 * s, o.y - 26 * s + Math.sin(a) * 16 * s - 8 * s,
      o.x + lean + Math.cos(a) * 34 * s, o.y - 26 * s + Math.sin(a) * 22 * s + 8 * s);
    ctx.stroke();
  }
  circle(ctx, o.x + lean - 4 * s, o.y - 22 * s, 4 * s, o.accent || '#8a5a2b');
  circle(ctx, o.x + lean + 5 * s, o.y - 21 * s, 4 * s, o.accent || '#8a5a2b');
}

export function paintHut(ctx, o) {
  const s = o.s;
  roundRect(ctx, o.x - 30 * s, o.y - 8 * s, 60 * s, 38 * s, 4 * s, o.c2 || '#f3e2c2');
  tri(ctx, o.x - 40 * s, o.y - 6 * s, o.x + 40 * s, o.y - 6 * s, o.x, o.y - 42 * s, o.c);
  ctx.fillStyle = 'rgba(0,0,0,0.16)';
  ctx.fillRect(o.x - 40 * s, o.y - 9 * s, 80 * s, 4 * s);
  roundRect(ctx, o.x - 8 * s, o.y + 6 * s, 16 * s, 24 * s, 3 * s, o.accent || '#7a4a21');
  roundRect(ctx, o.x - 24 * s, o.y + 2 * s, 12 * s, 12 * s, 2 * s, '#bfe8ff');
  roundRect(ctx, o.x + 13 * s, o.y + 2 * s, 12 * s, 12 * s, 2 * s, '#bfe8ff');
  if (o.flag) {
    ctx.strokeStyle = '#5b4632'; ctx.lineWidth = 2.4 * s;
    ctx.beginPath(); ctx.moveTo(o.x, o.y - 42 * s); ctx.lineTo(o.x, o.y - 58 * s); ctx.stroke();
    tri(ctx, o.x, o.y - 58 * s, o.x + 18 * s, o.y - 52 * s, o.x, o.y - 46 * s, o.flag);
  }
}

export function paintKite(ctx, o) {
  const s = o.s, f = o.flip ? -1 : 1;
  ctx.strokeStyle = 'rgba(60,50,40,0.55)'; ctx.lineWidth = 1.6 * s;
  ctx.beginPath(); ctx.moveTo(o.x, o.y + 18 * s);
  ctx.quadraticCurveTo(o.x - 14 * s * f, o.y + 44 * s, o.x - 4 * s * f, o.y + 68 * s); ctx.stroke();
  tri(ctx, o.x, o.y - 26 * s, o.x + 20 * s, o.y, o.x, o.y + 18 * s, o.c);
  tri(ctx, o.x, o.y - 26 * s, o.x - 20 * s, o.y, o.x, o.y + 18 * s, o.c2 || '#ffffff');
  circle(ctx, o.x, o.y - 4 * s, 4 * s, o.accent || '#333');
  for (let i = 0; i < 3; i++)
    tri(ctx, o.x - 8 * s * f, o.y + 34 * s + i * 13 * s,
      o.x + 6 * s * f, o.y + 40 * s + i * 13 * s,
      o.x - 6 * s * f, o.y + 46 * s + i * 13 * s, i % 2 ? o.c : (o.c2 || '#fff'));
}

export function paintBird(ctx, o) {
  const s = o.s, f = o.flip ? -1 : 1;
  blob(ctx, o.x, o.y, 13 * s, o.c, 0.72);
  circle(ctx, o.x + 11 * s * f, o.y - 7 * s, 7 * s, o.c);
  tri(ctx, o.x + 17 * s * f, o.y - 7 * s, o.x + 26 * s * f, o.y - 4 * s,
    o.x + 17 * s * f, o.y - 2 * s, o.accent || '#ffb703');
  blob(ctx, o.x - 2 * s * f, o.y - 2 * s, 8 * s, o.c2 || 'rgba(255,255,255,0.55)', 0.55);
  tri(ctx, o.x - 12 * s * f, o.y, o.x - 24 * s * f, o.y - 8 * s,
    o.x - 22 * s * f, o.y + 5 * s, o.c2 || o.c);
  circle(ctx, o.x + 13 * s * f, o.y - 9 * s, 1.8 * s, '#222');
  ctx.strokeStyle = '#8a5a2b'; ctx.lineWidth = 2 * s;
  ctx.beginPath();
  ctx.moveTo(o.x - 3 * s, o.y + 9 * s); ctx.lineTo(o.x - 3 * s, o.y + 16 * s);
  ctx.moveTo(o.x + 4 * s, o.y + 9 * s); ctx.lineTo(o.x + 4 * s, o.y + 16 * s);
  ctx.stroke();
}

export function paintBoat(ctx, o) {
  const s = o.s, f = o.flip ? -1 : 1;
  ctx.beginPath();
  ctx.moveTo(o.x - 38 * s, o.y); ctx.lineTo(o.x + 38 * s, o.y);
  ctx.lineTo(o.x + 26 * s, o.y + 16 * s); ctx.lineTo(o.x - 26 * s, o.y + 16 * s);
  ctx.closePath(); ctx.fillStyle = o.c; ctx.fill();
  ctx.fillStyle = o.accent || '#ffd166';
  ctx.fillRect(o.x - 38 * s, o.y - 4 * s, 76 * s, 5 * s);
  ctx.strokeStyle = '#6b4a2b'; ctx.lineWidth = 3 * s;
  ctx.beginPath(); ctx.moveTo(o.x, o.y); ctx.lineTo(o.x, o.y - 46 * s); ctx.stroke();
  tri(ctx, o.x + 3 * s * f, o.y - 44 * s, o.x + 3 * s * f, o.y - 6 * s,
    o.x + 30 * s * f, o.y - 6 * s, o.c2 || '#ffffff');
  tri(ctx, o.x - 3 * s * f, o.y - 40 * s, o.x - 3 * s * f, o.y - 6 * s,
    o.x - 22 * s * f, o.y - 6 * s, o.accent || '#ffd166');
}

export function paintFlowerPatch(ctx, o) {
  const s = o.s, rnd = seededRandom(o.seed || 7);
  for (let i = 0; i < 9; i++) {
    const x = o.x + (rnd() - 0.5) * 64 * s, y = o.y + (rnd() - 0.5) * 18 * s;
    ctx.strokeStyle = '#2e7d32'; ctx.lineWidth = 2 * s;
    ctx.beginPath(); ctx.moveTo(x, y + 10 * s); ctx.lineTo(x, y); ctx.stroke();
    for (let p = 0; p < 5; p++) {
      const a = p / 5 * Math.PI * 2;
      circle(ctx, x + Math.cos(a) * 4.4 * s, y + Math.sin(a) * 4.4 * s, 3.6 * s, o.c);
    }
    circle(ctx, x, y, 2.6 * s, o.accent || '#fff3b0');
  }
}

export function paintCoral(ctx, o) {
  const s = o.s;
  ctx.strokeStyle = o.c; ctx.lineCap = 'round';
  const branch = (x, y, len, ang, w, depth) => {
    if (!depth) { circle(ctx, x, y, 3.2 * s, o.accent || '#ffe5ec'); return; }
    const nx = x + Math.cos(ang) * len, ny = y + Math.sin(ang) * len;
    ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(nx, ny); ctx.stroke();
    branch(nx, ny, len * 0.72, ang - 0.42, w * 0.7, depth - 1);
    branch(nx, ny, len * 0.72, ang + 0.38, w * 0.7, depth - 1);
  };
  branch(o.x, o.y + 24 * s, 24 * s, -Math.PI / 2, 7 * s, 4);
}

export function paintFish(ctx, o) {
  const s = o.s, f = o.flip ? -1 : 1;
  blob(ctx, o.x, o.y, 16 * s, o.c, 0.58);
  tri(ctx, o.x - 14 * s * f, o.y, o.x - 27 * s * f, o.y - 11 * s,
    o.x - 27 * s * f, o.y + 11 * s, o.c2 || o.c);
  blob(ctx, o.x - 1 * s, o.y - 8 * s, 8 * s, o.c2 || 'rgba(255,255,255,0.5)', 0.5);
  circle(ctx, o.x + 9 * s * f, o.y - 2 * s, 2.4 * s, '#fff');
  circle(ctx, o.x + 9.6 * s * f, o.y - 2 * s, 1.3 * s, '#222');
  ctx.strokeStyle = 'rgba(255,255,255,0.75)'; ctx.lineWidth = 2.4 * s;
  ctx.beginPath(); ctx.arc(o.x + 3 * s * f, o.y, 8 * s, -1.1, 1.1); ctx.stroke();
}

export function paintTurtle(ctx, o) {
  const s = o.s, f = o.flip ? -1 : 1;
  blob(ctx, o.x, o.y, 24 * s, o.c, 0.66);
  blob(ctx, o.x, o.y - 3 * s, 17 * s, o.c2 || '#57a773', 0.62);
  circle(ctx, o.x + 27 * s * f, o.y - 2 * s, 7 * s, '#7fb069');
  blob(ctx, o.x - 14 * s * f, o.y + 13 * s, 9 * s, '#7fb069', 0.45);
  blob(ctx, o.x + 15 * s * f, o.y + 13 * s, 9 * s, '#7fb069', 0.45);
  circle(ctx, o.x - 6 * s, o.y - 7 * s, 4 * s, 'rgba(255,255,255,0.35)');
  circle(ctx, o.x + 6 * s, o.y - 4 * s, 4 * s, 'rgba(255,255,255,0.35)');
  circle(ctx, o.x + 29 * s * f, o.y - 4 * s, 1.6 * s, '#222');
}

export function paintUmbrella(ctx, o) {
  const s = o.s;
  ctx.strokeStyle = '#6b4a2b'; ctx.lineWidth = 3.4 * s; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(o.x, o.y + 34 * s); ctx.lineTo(o.x + 4 * s, o.y - 12 * s); ctx.stroke();
  for (let i = 0; i < 6; i++) {
    const a1 = Math.PI + i * Math.PI / 6, a2 = Math.PI + (i + 1) * Math.PI / 6;
    ctx.beginPath(); ctx.moveTo(o.x + 4 * s, o.y - 14 * s);
    ctx.arc(o.x + 4 * s, o.y - 12 * s, 42 * s, a1, a2); ctx.closePath();
    ctx.fillStyle = i % 2 ? (o.c2 || '#ffffff') : o.c; ctx.fill();
  }
  circle(ctx, o.x + 4 * s, o.y - 56 * s, 3.4 * s, o.accent || '#ffd166');
}

export function paintSignpost(ctx, o) {
  const s = o.s, f = o.flip ? -1 : 1;
  ctx.fillStyle = '#7a5a36'; ctx.fillRect(o.x - 3 * s, o.y - 34 * s, 6 * s, 66 * s);
  roundRect(ctx, o.x - (f > 0 ? 4 : 46) * s, o.y - 34 * s, 50 * s, 15 * s, 3 * s, o.c);
  roundRect(ctx, o.x - (f > 0 ? 42 : 4) * s, o.y - 15 * s, 46 * s, 14 * s, 3 * s, o.c2 || '#f3e2c2');
  ctx.fillStyle = 'rgba(255,255,255,0.85)';
  ctx.fillRect(o.x + (f > 0 ? 4 : -38) * s, o.y - 28 * s, 30 * s, 3.4 * s);
  ctx.fillRect(o.x + (f > 0 ? -34 : 10) * s, o.y - 10 * s, 26 * s, 3.4 * s);
  circle(ctx, o.x, o.y - 38 * s, 4.6 * s, o.accent || '#e63946');
}

export function paintLanternPost(ctx, o) {
  // a garden lamp post (not a paper lantern): pole, arm, glowing bulb
  const s = o.s;
  ctx.strokeStyle = '#3d405b'; ctx.lineWidth = 4 * s; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(o.x, o.y + 34 * s); ctx.lineTo(o.x, o.y - 30 * s);
  ctx.quadraticCurveTo(o.x, o.y - 40 * s, o.x + 16 * s, o.y - 40 * s); ctx.stroke();
  circle(ctx, o.x + 18 * s, o.y - 34 * s, 15 * s, 'rgba(255,209,102,0.28)');
  circle(ctx, o.x + 18 * s, o.y - 34 * s, 7.5 * s, o.c);
  roundRect(ctx, o.x - 10 * s, o.y + 32 * s, 20 * s, 6 * s, 3 * s, '#3d405b');
}

export function paintRock(ctx, o) {
  const s = o.s;
  ctx.beginPath();
  ctx.moveTo(o.x - 26 * s, o.y + 12 * s); ctx.lineTo(o.x - 16 * s, o.y - 10 * s);
  ctx.lineTo(o.x + 2 * s, o.y - 20 * s); ctx.lineTo(o.x + 22 * s, o.y - 6 * s);
  ctx.lineTo(o.x + 27 * s, o.y + 12 * s); ctx.closePath();
  ctx.fillStyle = o.c; ctx.fill();
  ctx.beginPath();
  ctx.moveTo(o.x - 16 * s, o.y - 10 * s); ctx.lineTo(o.x + 2 * s, o.y - 20 * s);
  ctx.lineTo(o.x + 8 * s, o.y + 12 * s); ctx.lineTo(o.x - 8 * s, o.y + 12 * s);
  ctx.closePath(); ctx.fillStyle = o.c2 || 'rgba(255,255,255,0.22)'; ctx.fill();
  if (o.accent) circle(ctx, o.x + 12 * s, o.y - 12 * s, 3.4 * s, o.accent);
}

export function paintCloud(ctx, o) {
  const s = o.s;
  blob(ctx, o.x, o.y, 26 * s, o.c, 0.55);
  blob(ctx, o.x - 22 * s, o.y + 5 * s, 18 * s, o.c, 0.55);
  blob(ctx, o.x + 23 * s, o.y + 5 * s, 19 * s, o.c, 0.55);
  blob(ctx, o.x + 2 * s, o.y - 10 * s, 19 * s, o.c2 || o.c, 0.6);
}

export function paintSun(ctx, o) {
  const s = o.s;
  circle(ctx, o.x, o.y, 34 * s, 'rgba(255,209,102,0.30)');
  circle(ctx, o.x, o.y, 24 * s, o.c);
  circle(ctx, o.x - 7 * s, o.y - 7 * s, 8 * s, 'rgba(255,255,255,0.45)');
}

export function paintStarfish(ctx, o) {
  const s = o.s;
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + i * Math.PI / 5, r = (i % 2 ? 9 : 20) * s;
    const x = o.x + Math.cos(a) * r, y = o.y + Math.sin(a) * r;
    i ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
  }
  ctx.closePath(); ctx.fillStyle = o.c; ctx.fill();
  circle(ctx, o.x, o.y, 3 * s, o.accent || '#fff3b0');
}

export function paintBasket(ctx, o) {
  const s = o.s;
  ctx.beginPath();
  ctx.moveTo(o.x - 24 * s, o.y - 6 * s); ctx.lineTo(o.x + 24 * s, o.y - 6 * s);
  ctx.lineTo(o.x + 17 * s, o.y + 20 * s); ctx.lineTo(o.x - 17 * s, o.y + 20 * s);
  ctx.closePath(); ctx.fillStyle = o.c; ctx.fill();
  ctx.strokeStyle = 'rgba(90,60,30,0.5)'; ctx.lineWidth = 2 * s;
  for (let i = -1; i <= 1; i++) {
    ctx.beginPath(); ctx.moveTo(o.x + i * 13 * s, o.y - 5 * s);
    ctx.lineTo(o.x + i * 10 * s, o.y + 19 * s); ctx.stroke();
  }
  circle(ctx, o.x - 12 * s, o.y - 12 * s, 8 * s, o.accent || '#e63946');
  circle(ctx, o.x + 2 * s, o.y - 16 * s, 8.6 * s, o.c2 || '#ffb703');
  circle(ctx, o.x + 14 * s, o.y - 11 * s, 7.6 * s, o.accent || '#e63946');
}

export function paintBicycle(ctx, o) {
  const s = o.s;
  ctx.strokeStyle = '#333'; ctx.lineWidth = 3 * s;
  circle(ctx, o.x - 24 * s, o.y + 14 * s, 13 * s, 'rgba(0,0,0,0)');
  ctx.beginPath(); ctx.arc(o.x - 24 * s, o.y + 14 * s, 13 * s, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.arc(o.x + 24 * s, o.y + 14 * s, 13 * s, 0, Math.PI * 2); ctx.stroke();
  ctx.strokeStyle = o.c; ctx.lineWidth = 3.6 * s; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(o.x - 24 * s, o.y + 14 * s); ctx.lineTo(o.x - 4 * s, o.y - 8 * s);
  ctx.lineTo(o.x + 18 * s, o.y - 8 * s); ctx.lineTo(o.x + 24 * s, o.y + 14 * s);
  ctx.moveTo(o.x - 4 * s, o.y - 8 * s); ctx.lineTo(o.x + 2 * s, o.y + 14 * s);
  ctx.lineTo(o.x - 24 * s, o.y + 14 * s); ctx.stroke();
  ctx.strokeStyle = '#333'; ctx.lineWidth = 3 * s;
  ctx.beginPath(); ctx.moveTo(o.x - 10 * s, o.y - 14 * s); ctx.lineTo(o.x + 1 * s, o.y - 14 * s);
  ctx.moveTo(o.x + 18 * s, o.y - 8 * s); ctx.lineTo(o.x + 21 * s, o.y - 16 * s); ctx.stroke();
  if (o.accent) roundRect(ctx, o.x + 22 * s, o.y - 12 * s, 16 * s, 12 * s, 2 * s, o.accent);
}

export const PAINTERS = {
  tree: paintTree, palm: paintPalm, hut: paintHut, kite: paintKite,
  bird: paintBird, boat: paintBoat, flowers: paintFlowerPatch,
  coral: paintCoral, fish: paintFish, turtle: paintTurtle,
  umbrella: paintUmbrella, signpost: paintSignpost, lamp: paintLanternPost,
  rock: paintRock, cloud: paintCloud, sun: paintSun,
  starfish: paintStarfish, basket: paintBasket, bicycle: paintBicycle,
};

export function paintObject(ctx, o) {
  const fn = PAINTERS[o.kind];
  if (!fn) return;
  // a soft ground shadow under grounded objects anchors them in the scene
  const grounded = ['tree', 'palm', 'hut', 'signpost', 'lamp', 'basket',
    'bicycle', 'umbrella', 'rock', 'coral', 'starfish'];
  if (grounded.includes(o.kind)) {
    ctx.beginPath();
    ctx.ellipse(o.x, o.y + 34 * o.s, 34 * o.s, 7 * o.s, 0, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(20,50,30,0.18)';
    ctx.fill();
  }
  fn(ctx, o);
}
