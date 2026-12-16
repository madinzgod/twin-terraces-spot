// game-state.js — the hunt itself: finds, streaks, time pressure, hints,
// a 2x magnifier loupe that follows the mouse over either panel, and a
// living ambient layer (drifting birds, shimmering light) painted
// identically on both panels so it can never fake a difference.
// v6 merge: the 32-world / 384-lie atlas (scenes-expansion registers
// worlds 17-32) under the fever meter, confetti and S-C grades.

import { SCENES, paintScene, diffMarker, PANEL_W, PANEL_H } from './scenes-daylight.js';
import { forgeEndlessWorld, dailyForgeSeed } from './scenes-expansion.js';
import * as sfx from './audio-synth.js';

export const TOTAL_DIFFS = SCENES.reduce((n, s) => n + s.diffs.length, 0);

export class TwinTerracesGame {
  constructor(els) {
    this.els = els;
    this.sceneIndex = 0;
    this.score = 0;
    this.totalFound = 0;
    this.cleared = new Set();
    this.loupe = null; // {panel: 0|1, x, y} while the mouse hovers a panel
    this.mode = 'campaign'; // campaign | sprint | relaxed
    this.confetti = []; // celebratory particles over both panels
    this.grades = {}; // world index -> S/A/B/C letter
    this.campaignFound = new Set(); // "world:diff" across the whole campaign
    // v7 systems: versus hotseat, forge worlds, trophy shelf stats
    this.versus = { turn: 0, scores: [0, 0], finds: [0, 0] };
    this.forgedScene = null; // Daily/Endless Forge override scene
    this.bestStreak = 0;
    this.totalMisses = 0;
    this.forgeClears = 0;
    this.resetWorld(0);
    this.bindInput();
    this.lastTick = performance.now();
    this.loop = this.loop.bind(this);
    requestAnimationFrame(this.loop);
  }

  get scene() { return this.forgedScene || SCENES[this.sceneIndex]; }
  get remaining() { return this.scene.diffs.length - this.found.size; }

  resetWorld(index) {
    this.forgedScene = null;
    this.sceneIndex = index;
    this.found = new Set();
    this.streak = 0;
    this.misses = 0;
    this.hintsLeft = 3;
    this.timeLeft = this.mode === 'sprint'
      ? Math.round(this.scene.time / 2)
      : this.scene.time;
    this.worldTime = this.timeLeft;
    this.playing = true;
    this.blink = false;
    this.hintIndex = -1;
    this.hintUntil = 0;
    this.flash = null;
    this.crosshair = { x: PANEL_W / 2, y: PANEL_H / 2, show: false };
    this.message = `${this.scene.place}. ${this.scene.diffs.length} lies are hiding — find them all, ignite the fever.`;
    this.renderAll();
  }

  startCampaign() {
    this.score = 0; this.totalFound = 0; this.cleared = new Set();
    this.campaignFound = new Set();
    this.resetWorld(0);
  }

  renderAll() {
    const { left, right } = this.els;
    paintScene(left.getContext('2d'), this.scene, 0);
    paintScene(right.getContext('2d'), this.scene, this.blink ? 0 : 1);
    this.drawAmbient(left.getContext('2d'));
    this.drawAmbient(right.getContext('2d'));
    this.drawMarkers(left.getContext('2d'));
    this.drawMarkers(right.getContext('2d'));
    this.drawConfetti(left.getContext('2d'));
    this.drawConfetti(right.getContext('2d'));
    if (this.loupe) this.drawLoupe(this.loupe.panel === 0 ? left : right);
    this.updateHud();
  }

  // Living air over both paintings: three birds ride a slow sine across
  // the sky and light shimmers low over the ground. Same clock, same
  // pixels on both panels — atmosphere, never a lie.
  drawAmbient(ctx) {
    const t = performance.now() / 1000;
    ctx.strokeStyle = 'rgba(29,53,87,0.55)'; ctx.lineWidth = 2.4; ctx.lineCap = 'round';
    for (let i = 0; i < 3; i++) {
      const x = ((t * (14 + i * 5) + i * 190) % (PANEL_W + 80)) - 40;
      const y = 44 + i * 26 + Math.sin(t * 1.7 + i * 2.1) * 7;
      const flap = Math.sin(t * 9 + i * 1.9) * 5;
      ctx.beginPath();
      ctx.moveTo(x - 11, y + flap); ctx.quadraticCurveTo(x - 4, y - 4, x, y);
      ctx.quadraticCurveTo(x + 4, y - 4, x + 11, y + flap); ctx.stroke();
    }
    ctx.fillStyle = 'rgba(255,255,255,0.20)';
    for (let i = 0; i < 7; i++) {
      const x = (i * 83 + Math.sin(t * 0.9 + i) * 16 + PANEL_W) % PANEL_W;
      const y = 330 + (i % 3) * 26 + Math.cos(t * 1.3 + i * 1.7) * 4;
      ctx.beginPath(); ctx.ellipse(x, y, 20, 3.2, 0, 0, Math.PI * 2); ctx.fill();
    }
  }

  // The loupe: a brass-rimmed 2x lens over the hovered panel. It copies
  // the panel as just painted (markers and all) into an offscreen
  // snapshot first, so the lens never magnifies itself.
  drawLoupe(canvas) {
    const { x, y } = this.loupe;
    const R = 74, ZOOM = 2;
    if (!this.loupeSnap) {
      this.loupeSnap = document.createElement('canvas');
      this.loupeSnap.width = PANEL_W; this.loupeSnap.height = PANEL_H;
    }
    this.loupeSnap.getContext('2d').drawImage(canvas, 0, 0);
    const ctx = canvas.getContext('2d');
    ctx.save();
    ctx.beginPath(); ctx.arc(x, y, R, 0, Math.PI * 2); ctx.clip();
    ctx.drawImage(this.loupeSnap,
      x - R / ZOOM, y - R / ZOOM, (R * 2) / ZOOM, (R * 2) / ZOOM,
      x - R, y - R, R * 2, R * 2);
    ctx.restore();
    ctx.beginPath(); ctx.arc(x, y, R, 0, Math.PI * 2);
    ctx.strokeStyle = '#b45309'; ctx.lineWidth = 7; ctx.stroke();
    ctx.beginPath(); ctx.arc(x, y, R - 5, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(255,255,255,0.9)'; ctx.lineWidth = 2; ctx.stroke();
    // handle, angled down-right like a held magnifier
    ctx.strokeStyle = '#7a4a21'; ctx.lineWidth = 13; ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x + R * 0.72, y + R * 0.72);
    ctx.lineTo(x + R * 0.72 + 34, y + R * 0.72 + 34); ctx.stroke();
    ctx.fillStyle = '#b45309';
    ctx.beginPath(); ctx.arc(x, y - R - 12, 11, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#fff'; ctx.font = '900 12px system-ui, sans-serif';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText('2×', x, y - R - 11);
  }

  drawMarkers(ctx) {
    const now = performance.now();
    this.found.forEach((i) => {
      const m = diffMarker(this.scene, this.scene.diffs[i]);
      ctx.beginPath(); ctx.arc(m.x, m.y, 30, 0, Math.PI * 2);
      ctx.strokeStyle = '#06d6a0'; ctx.lineWidth = 5; ctx.stroke();
      ctx.beginPath(); ctx.arc(m.x, m.y, 30, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(255,255,255,0.9)'; ctx.lineWidth = 1.6; ctx.stroke();
      ctx.beginPath(); ctx.arc(m.x + 24, m.y - 24, 13, 0, Math.PI * 2);
      ctx.fillStyle = '#06d6a0'; ctx.fill();
      ctx.strokeStyle = '#fff'; ctx.lineWidth = 3.4; ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(m.x + 17, m.y - 24); ctx.lineTo(m.x + 22, m.y - 19);
      ctx.lineTo(m.x + 31, m.y - 30); ctx.stroke();
    });
    if (this.hintIndex >= 0 && now < this.hintUntil) {
      const m = diffMarker(this.scene, this.scene.diffs[this.hintIndex]);
      const pulse = 44 + Math.sin(now / 130) * 9;
      ctx.beginPath(); ctx.arc(m.x, m.y, pulse, 0, Math.PI * 2);
      ctx.strokeStyle = '#ffd166'; ctx.lineWidth = 5;
      ctx.setLineDash([12, 9]); ctx.stroke(); ctx.setLineDash([]);
    }
    if (this.flash && now < this.flash.until) {
      const { x, y } = this.flash;
      ctx.strokeStyle = '#e63946'; ctx.lineWidth = 6; ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(x - 15, y - 15); ctx.lineTo(x + 15, y + 15);
      ctx.moveTo(x + 15, y - 15); ctx.lineTo(x - 15, y + 15); ctx.stroke();
    }
    if (this.crosshair.show) {
      const { x, y } = this.crosshair;
      ctx.strokeStyle = '#1d3557'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(x, y, 24, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(x - 32, y); ctx.lineTo(x - 12, y);
      ctx.moveTo(x + 12, y); ctx.lineTo(x + 32, y);
      ctx.moveTo(x, y - 32); ctx.lineTo(x, y - 12);
      ctx.moveTo(x, y + 12); ctx.lineTo(x, y + 32); ctx.stroke();
    }
  }

  burstConfetti(at) {
    const colours = ['#ef476f', '#ffd166', '#06d6a0', '#4361ee', '#fb8500'];
    for (let i = 0; i < 26; i++) {
      const a = Math.random() * Math.PI * 2, v = 40 + Math.random() * 130;
      this.confetti.push({
        x: at.x, y: at.y,
        vx: Math.cos(a) * v, vy: Math.sin(a) * v - 70,
        born: performance.now(), life: 750 + Math.random() * 450,
        colour: colours[i % colours.length], size: 3 + Math.random() * 4,
      });
    }
  }

  drawConfetti(ctx) {
    const now = performance.now();
    this.confetti = this.confetti.filter((p) => now - p.born < p.life);
    for (const p of this.confetti) {
      const dt = (now - p.born) / 1000;
      const x = p.x + p.vx * dt, y = p.y + p.vy * dt + 190 * dt * dt;
      ctx.save();
      ctx.globalAlpha = 1 - (now - p.born) / p.life;
      ctx.translate(x, y); ctx.rotate(dt * 7 + p.size);
      ctx.fillStyle = p.colour;
      ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
      ctx.restore();
    }
  }

  cycleMode() {
    const order = ['campaign', 'sprint', 'relaxed', 'versus'];
    this.mode = order[(order.indexOf(this.mode) + 1) % order.length];
    if (this.mode === 'versus')
      this.versus = { turn: 0, scores: [0, 0], finds: [0, 0] };
    this.resetWorld(this.sceneIndex);
    this.message = this.mode === 'sprint'
      ? 'SPRINT: half the clock, double every score.'
      : this.mode === 'relaxed'
        ? 'RELAXED: no clock pressure — hunt at your pace.'
        : this.mode === 'versus'
          ? 'VERSUS 2P: Player 1 starts. A find keeps your turn, a miss passes it. Most points wins the world.'
          : 'CAMPAIGN: the classic clock, world after world.';
    this.renderAll();
  }

  // The Forge: a seeded remix of a painted world with twelve fresh
  // lies. Daily uses today's date seed (everyone hunts the same
  // forged picture); Endless rolls a new seed every press, so the
  // campaign's 384 lies become an unbounded hunt.
  startForge(daily) {
    const seed = daily ? dailyForgeSeed() : Math.floor(Math.random() * 900000) + 1000;
    const forged = forgeEndlessWorld(seed);
    this.resetWorld(this.sceneIndex);
    this.forgedScene = forged;
    this.timeLeft = forged.time || 150;
    this.worldTime = this.timeLeft;
    this.playing = true;
    this.message = daily
      ? `DAILY FORGE ${seed}: today's shared remix — twelve fresh lies, same for every hunter.`
      : `ENDLESS FORGE #${seed}: a brand-new lying picture. Clear it, forge another.`;
    this.renderAll();
  }

  updateHud() {
    const e = this.els;
    e.worldName.textContent = this.forgedScene
      ? `FORGE · ${this.scene.name}`
      : `${this.sceneIndex + 1}/${SCENES.length} · ${this.scene.name}`;
    e.remaining.textContent = String(this.remaining);
    e.foundCount.textContent = `${this.found.size} found`;
    if (e.campaign) e.campaign.textContent = `${this.campaignFound.size}/${TOTAL_DIFFS}`;
    e.score.textContent = String(this.score);
    e.streak.textContent = this.streak > 1 ? `STREAK ×${this.streak}` : '—';
    const t = Math.max(0, Math.ceil(this.timeLeft));
    e.timer.textContent = `${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`;
    e.timerBar.style.width = `${Math.max(0, this.timeLeft / (this.worldTime || this.scene.time) * 100)}%`;
    if (e.feverBar) {
      const fever = Math.min(1, this.streak / 5);
      e.feverBar.style.width = `${fever * 100}%`;
      e.feverLabel.textContent = this.streak >= 5
        ? 'FEVER ×2 SCORE — keep the streak alive!'
        : this.streak > 1
          ? `streak ×${this.streak} — ${5 - this.streak} more to ignite ×2`
          : 'streak to ignite ×2 score';
    }
    if (e.modeBtn) e.modeBtn.textContent =
      `Mode: ${this.mode[0].toUpperCase()}${this.mode.slice(1)}`;
    if (e.versusScore) {
      const v = this.versus;
      e.versusScore.textContent = this.mode === 'versus'
        ? `P1 ${v.scores[0]} (${v.finds[0]} finds) · P2 ${v.scores[1]} (${v.finds[1]} finds) · Player ${v.turn + 1} to hunt`
        : 'Versus 2P lives in the Mode button — find keeps turn, miss passes it';
    }
    if (e.trophyShelf) {
      const shelf = Object.entries(this.grades)
        .map(([w, g]) => `${SCENES[w].name.split(' ')[0]}:${g}`).join(' · ');
      const shots = this.totalFound + this.totalMisses;
      const acc = shots ? Math.round(this.totalFound / shots * 100) : 100;
      e.trophyShelf.textContent =
        `TROPHY SHELF ${shelf || '— clear a world to earn a grade —'}` +
        ` · best streak ×${this.bestStreak} · accuracy ${acc}%` +
        ` · forge clears ${this.forgeClears}`;
    }
    e.timerBar.className = this.timeLeft < 30 ? 'timer-fill danger' : 'timer-fill';
    e.message.textContent = this.message;
    e.hintBtn.textContent = `Hint (${this.hintsLeft}) · H`;
    e.dots.innerHTML = this.scene.diffs.map((_, i) =>
      `<span class="dot${this.found.has(i) ? ' on' : ''}"></span>`).join('');
    const stripKey = `${this.sceneIndex}|${[...this.cleared].sort().join(',')}`;
    if (this.stripKey !== stripKey) {
      this.stripKey = stripKey;
      e.worldStrip.innerHTML = SCENES.map((s, i) =>
        `<button class="world-chip${i === this.sceneIndex ? ' active' : ''}` +
        `${this.cleared.has(i) ? ' cleared' : ''}" data-world="${i}">` +
        `${this.cleared.has(i) ? '✓ ' : ''}${s.name}</button>`).join('');
      e.worldStrip.querySelectorAll('[data-world]').forEach((b) =>
        b.addEventListener('click', () => this.resetWorld(Number(b.dataset.world))));
    }
  }

  guess(x, y) {
    if (!this.playing) return;
    let best = -1, bestDist = 46;
    this.scene.diffs.forEach((d, i) => {
      if (this.found.has(i)) return;
      const m = diffMarker(this.scene, d);
      const dist = Math.hypot(m.x - x, m.y - y);
      if (dist < bestDist) { bestDist = dist; best = i; }
    });
    if (best >= 0) {
      this.found.add(best);
      this.campaignFound.add(`${this.sceneIndex}:${best}`);
      this.totalFound++;
      this.streak++;
      const feverMul = this.streak >= 5 ? 2 : 1;
      const sprintMul = this.mode === 'sprint' ? 2 : 1;
      const gained = (100 + (this.streak - 1) * 25) * feverMul * sprintMul;
      this.burstConfetti(diffMarker(this.scene, this.scene.diffs[best]));
      this.score += gained;
      this.bestStreak = Math.max(this.bestStreak, this.streak);
      if (this.mode === 'versus') {
        this.versus.scores[this.versus.turn] += gained;
        this.versus.finds[this.versus.turn]++;
      }
      this.hintIndex = -1;
      sfx.playFind(this.streak);
      this.message = `Found (${this.found.size}/${this.scene.diffs.length}): ` +
        `${this.scene.diffs[best].label}. +${gained}` +
        (this.streak > 1 ? ` · streak ×${this.streak}` : '') +
        (this.mode === 'versus'
          ? ` · Player ${this.versus.turn + 1} keeps the turn` : '');
      if (this.remaining === 0) this.worldCleared();
    } else {
      this.misses++;
      this.totalMisses++;
      this.streak = 0;
      if (this.mode === 'versus') this.versus.turn = 1 - this.versus.turn;
      this.timeLeft = Math.max(0, this.timeLeft - 5);
      this.flash = { x, y, until: performance.now() + 650 };
      sfx.playMiss();
      const nearest = Math.min(...this.scene.diffs
        .filter((_, i) => !this.found.has(i))
        .map((d) => { const m = diffMarker(this.scene, d); return Math.hypot(m.x - x, m.y - y); }));
      this.message = nearest < 95
        ? 'Warm… something near there is lying. −5s'
        : 'Cold. That part of the picture is honest. −5s';
      if (this.timeLeft <= 0) this.timeUp();
    }
    this.renderAll();
  }

  worldCleared() {
    this.playing = false;
    this.cleared.add(this.sceneIndex);
    const bonus = Math.ceil(this.timeLeft) * 2;
    this.score += bonus;
    const frac = this.worldTime ? this.timeLeft / this.worldTime : 0;
    const grade = this.misses === 0 && frac > 0.35 ? 'S'
      : frac > 0.3 ? 'A' : frac > 0.15 ? 'B' : 'C';
    this.grades[this.sceneIndex] = grade;
    for (let i = 0; i < 5; i++)
      this.burstConfetti({ x: 80 + i * 100, y: 120 + (i % 2) * 60 });
    sfx.playWorldClear();
    if (this.forgedScene) this.forgeClears++;
    const [p1, p2] = this.versus.scores;
    this.message = this.mode === 'versus'
      ? (p1 === p2
        ? `VERSUS DRAW ${p1}–${p2}! GRADE ${grade}. Rematch on the next world.`
        : `PLAYER ${p1 > p2 ? 1 : 2} WINS ${Math.max(p1, p2)}–${Math.min(p1, p2)}! GRADE ${grade}. Next world, loser starts.`)
      : this.forgedScene
        ? `FORGED WORLD CLEAR — GRADE ${grade}! Forge clears: ${this.forgeClears}. Roll another seed.`
        : this.cleared.size === SCENES.length
      ? `ALL ${SCENES.length} WORLDS CLEAR — ${TOTAL_DIFFS}/${TOTAL_DIFFS} lies found. Score ${this.score}.`
      : `${this.scene.name} clear — GRADE ${grade}! Time bonus +${bonus}. Pick the next world below.`;
  }

  timeUp() {
    this.playing = false;
    sfx.playGameOver();
    this.message = `Time up in ${this.scene.name} — ${this.remaining} lie(s) stayed hidden. Retry the world.`;
  }

  useHint() {
    if (!this.playing || this.hintsLeft <= 0) return;
    const open = this.scene.diffs.map((_, i) => i).filter((i) => !this.found.has(i));
    if (!open.length) return;
    this.hintIndex = open[Math.floor(Math.random() * open.length)];
    this.hintUntil = performance.now() + 2600;
    this.hintsLeft--;
    this.score = Math.max(0, this.score - 40);
    sfx.playHint();
    this.message = 'The loupe rings one hiding place. −40';
    this.renderAll();
  }

  setBlink(on) {
    if (this.blink === on) return;
    this.blink = on;
    this.message = on
      ? 'BLINK: the right picture is showing the honest version — release to see the lies jump.'
      : this.message;
    this.renderAll();
  }

  bindInput() {
    const toPanel = (canvas, ev) => {
      const r = canvas.getBoundingClientRect();
      return {
        x: (ev.clientX - r.left) / r.width * PANEL_W,
        y: (ev.clientY - r.top) / r.height * PANEL_H,
      };
    };
    [this.els.left, this.els.right].forEach((canvas, panel) => {
      canvas.addEventListener('click', (ev) => {
        const p = toPanel(canvas, ev);
        this.guess(p.x, p.y);
      });
      canvas.addEventListener('pointermove', (ev) => {
        const p = toPanel(canvas, ev);
        this.loupe = { panel, x: p.x, y: p.y };
      });
      canvas.addEventListener('pointerleave', () => { this.loupe = null; });
    });
    this.els.hintBtn.addEventListener('click', () => this.useHint());
    if (this.els.modeBtn)
      this.els.modeBtn.addEventListener('click', () => this.cycleMode());
    if (this.els.dailyBtn)
      this.els.dailyBtn.addEventListener('click', () => this.startForge(true));
    if (this.els.endlessBtn)
      this.els.endlessBtn.addEventListener('click', () => this.startForge(false));
    this.els.retryBtn.addEventListener('click', () => this.resetWorld(this.sceneIndex));
    this.els.restartBtn.addEventListener('click', () => this.startCampaign());
    const blinkBtn = this.els.blinkBtn;
    blinkBtn.addEventListener('pointerdown', () => this.setBlink(true));
    ['pointerup', 'pointerleave'].forEach((t) =>
      blinkBtn.addEventListener(t, () => this.setBlink(false)));
    this.els.muteBtn.addEventListener('click', () => {
      sfx.setMuted(!sfx.isMuted());
      this.els.muteBtn.textContent = sfx.isMuted() ? 'Sound off' : 'Sound on';
    });
    window.addEventListener('keydown', (ev) => {
      const k = ev.key.toLowerCase();
      if (k === 'h') this.useHint();
      if (k === 'b') this.setBlink(true);
      if (k === 'r') this.resetWorld(this.sceneIndex);
      const step = ev.shiftKey ? 6 : 18;
      if (k.startsWith('arrow')) {
        ev.preventDefault();
        this.crosshair.show = true;
        if (k === 'arrowleft') this.crosshair.x = Math.max(0, this.crosshair.x - step);
        if (k === 'arrowright') this.crosshair.x = Math.min(PANEL_W, this.crosshair.x + step);
        if (k === 'arrowup') this.crosshair.y = Math.max(0, this.crosshair.y - step);
        if (k === 'arrowdown') this.crosshair.y = Math.min(PANEL_H, this.crosshair.y + step);
        this.renderAll();
      }
      if (k === 'enter' && this.crosshair.show)
        this.guess(this.crosshair.x, this.crosshair.y);
    });
    window.addEventListener('keyup', (ev) => {
      if (ev.key.toLowerCase() === 'b') this.setBlink(false);
    });
  }

  loop(now) {
    const dt = Math.min(0.1, (now - this.lastTick) / 1000);
    this.lastTick = now;
    if (this.playing) {
      const before = Math.ceil(this.timeLeft);
      if (this.mode !== 'relaxed') this.timeLeft -= dt;
      if (this.timeLeft <= 10 && Math.ceil(this.timeLeft) !== before && this.timeLeft > 0)
        sfx.playTick();
      if (this.timeLeft <= 0) { this.timeLeft = 0; this.timeUp(); }
      this.updateHud();
      // the ambient layer and loupe are alive: repaint every frame
      this.renderAll();
    } else if (this.loupe) {
      this.renderAll();
    }
    requestAnimationFrame(this.loop);
  }

  // Photo staging for the entry screenshots: a real mid-hunt state of the
  // real game, reached through the same state the player creates.
  stageForScreenshot(worldIndex, foundCount, score, timeLeft) {
    this.resetWorld(worldIndex);
    this.score = score;
    this.timeLeft = timeLeft;
    this.streak = Math.min(foundCount, 5);
    for (let i = 0; i < foundCount; i++) {
      this.found.add(i);
      this.campaignFound.add(`${worldIndex}:${i}`);
    }
    // earlier worlds already cleared in the staged campaign
    for (let w = 0; w < worldIndex; w++) {
      this.cleared.add(w);
      for (let i = 0; i < SCENES[w].diffs.length; i++)
        this.campaignFound.add(`${w}:${i}`);
    }
    this.totalFound = this.campaignFound.size;
    // park the loupe over a still-hiding lie on the lying panel, the
    // exact moment the lens earns its keep
    const hiding = this.scene.diffs
      .map((d, i) => ({ d, i, m: diffMarker(this.scene, d) }))
      .filter(({ i, m }) => !this.found.has(i) && m.y > 80 && m.y < 385 && m.x > 80 && m.x < 480)
      .sort((a, b) => Math.abs(a.m.y - 230) - Math.abs(b.m.y - 230))[0];
    if (hiding) {
      this.loupe = {
        panel: 1,
        x: Math.min(466, Math.max(94, hiding.m.x)),
        y: Math.min(326, Math.max(104, hiding.m.y)),
      };
    }
    // v7 staging: versus scoreboard mid-duel, trophy shelf stocked
    this.mode = 'versus';
    this.versus = { turn: 0, scores: [650, 425], finds: [4, 3] };
    this.bestStreak = 6;
    this.totalMisses = 2;
    this.forgeClears = 3;
    for (let w = 0; w < worldIndex; w++)
      this.grades[w] = ['S', 'A', 'S', 'B'][w % 4];
    if (foundCount > 0)
      this.burstConfetti(diffMarker(this.scene, this.scene.diffs[foundCount - 1]));
    this.message = `${this.scene.place}. ${this.remaining} lies still hiding — loupe at 2×, fever rising.`;
    this.renderAll();
  }
}
