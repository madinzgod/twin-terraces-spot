// game-state.js — the hunt itself: finds, streaks, time pressure, hints.

import { SCENES, paintScene, diffMarker, PANEL_W, PANEL_H } from './scenes-daylight.js';
import * as sfx from './audio-synth.js';

export const TOTAL_DIFFS = SCENES.reduce((n, s) => n + s.diffs.length, 0);

export class TwinTerracesGame {
  constructor(els) {
    this.els = els;
    this.sceneIndex = 0;
    this.score = 0;
    this.totalFound = 0;
    this.cleared = new Set();
    this.resetWorld(0);
    this.bindInput();
    this.lastTick = performance.now();
    this.loop = this.loop.bind(this);
    requestAnimationFrame(this.loop);
  }

  get scene() { return SCENES[this.sceneIndex]; }
  get remaining() { return this.scene.diffs.length - this.found.size; }

  resetWorld(index) {
    this.sceneIndex = index;
    this.found = new Set();
    this.streak = 0;
    this.misses = 0;
    this.hintsLeft = 3;
    this.timeLeft = this.scene.time;
    this.playing = true;
    this.blink = false;
    this.hintIndex = -1;
    this.hintUntil = 0;
    this.flash = null;
    this.crosshair = { x: PANEL_W / 2, y: PANEL_H / 2, show: false };
    this.message = `${this.scene.place}. Ten lies are hiding — find them all.`;
    this.renderAll();
  }

  startCampaign() {
    this.score = 0; this.totalFound = 0; this.cleared = new Set();
    this.resetWorld(0);
  }

  renderAll() {
    const { left, right } = this.els;
    paintScene(left.getContext('2d'), this.scene, 0);
    paintScene(right.getContext('2d'), this.scene, this.blink ? 0 : 1);
    this.drawMarkers(left.getContext('2d'));
    this.drawMarkers(right.getContext('2d'));
    this.updateHud();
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

  updateHud() {
    const e = this.els;
    e.worldName.textContent = `${this.sceneIndex + 1}/${SCENES.length} · ${this.scene.name}`;
    e.remaining.textContent = String(this.remaining);
    e.foundCount.textContent = `${this.found.size} found`;
    e.score.textContent = String(this.score);
    e.streak.textContent = this.streak > 1 ? `STREAK ×${this.streak}` : '—';
    const t = Math.max(0, Math.ceil(this.timeLeft));
    e.timer.textContent = `${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`;
    e.timerBar.style.width = `${Math.max(0, this.timeLeft / this.scene.time * 100)}%`;
    e.timerBar.className = this.timeLeft < 30 ? 'timer-fill danger' : 'timer-fill';
    e.message.textContent = this.message;
    e.hintBtn.textContent = `Hint (${this.hintsLeft}) · H`;
    e.dots.innerHTML = this.scene.diffs.map((_, i) =>
      `<span class="dot${this.found.has(i) ? ' on' : ''}"></span>`).join('');
    e.worldStrip.innerHTML = SCENES.map((s, i) =>
      `<button class="world-chip${i === this.sceneIndex ? ' active' : ''}` +
      `${this.cleared.has(i) ? ' cleared' : ''}" data-world="${i}">` +
      `${this.cleared.has(i) ? '✓ ' : ''}${s.name}</button>`).join('');
    e.worldStrip.querySelectorAll('[data-world]').forEach((b) =>
      b.addEventListener('click', () => this.resetWorld(Number(b.dataset.world))));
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
      this.totalFound++;
      this.streak++;
      const gained = 100 + (this.streak - 1) * 25;
      this.score += gained;
      this.hintIndex = -1;
      sfx.playFind(this.streak);
      this.message = `Found (${this.found.size}/${this.scene.diffs.length}): ` +
        `${this.scene.diffs[best].label}. +${gained}` +
        (this.streak > 1 ? ` · streak ×${this.streak}` : '');
      if (this.remaining === 0) this.worldCleared();
    } else {
      this.misses++;
      this.streak = 0;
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
    sfx.playWorldClear();
    this.message = this.cleared.size === SCENES.length
      ? `ALL ${SCENES.length} WORLDS CLEAR — ${TOTAL_DIFFS}/${TOTAL_DIFFS} lies found. Score ${this.score}.`
      : `${this.scene.name} clear! Time bonus +${bonus}. Pick the next world below.`;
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
    [this.els.left, this.els.right].forEach((canvas) =>
      canvas.addEventListener('click', (ev) => {
        const p = toPanel(canvas, ev);
        this.guess(p.x, p.y);
      }));
    this.els.hintBtn.addEventListener('click', () => this.useHint());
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
      this.timeLeft -= dt;
      if (this.timeLeft <= 10 && Math.ceil(this.timeLeft) !== before && this.timeLeft > 0)
        sfx.playTick();
      if (this.timeLeft <= 0) { this.timeLeft = 0; this.timeUp(); }
      this.updateHud();
      if (this.hintIndex >= 0 || this.flash) this.renderAll();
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
    for (let i = 0; i < foundCount; i++) this.found.add(i);
    this.totalFound = foundCount;
    this.message = `${this.scene.place}. ${this.remaining} lies still hiding.`;
    this.renderAll();
  }
}
