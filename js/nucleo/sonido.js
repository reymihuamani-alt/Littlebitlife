'use strict';
/* =========================================================
   SONIDO: efectos cortos sintetizados con Web Audio
   (no hay archivos de audio). Se apagan en Ajustes.
   ========================================================= */
const Sonido = {
  ctx: null,
  ac() {
    if (!this.ctx) { const C = window.AudioContext || window.webkitAudioContext; if (!C) return null; this.ctx = new C(); }
    if (this.ctx.state === 'suspended') this.ctx.resume();
    return this.ctx;
  },
  nota(f, t0, dur, tipo = 'sine', vol = 0.08) {
    const a = this.ac(); if (!a) return;
    const o = a.createOscillator(), g = a.createGain();
    o.type = tipo; o.frequency.value = f;
    g.gain.setValueAtTime(0, a.currentTime + t0);
    g.gain.linearRampToValueAtTime(vol, a.currentTime + t0 + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, a.currentTime + t0 + dur);
    o.connect(g).connect(a.destination);
    o.start(a.currentTime + t0); o.stop(a.currentTime + t0 + dur + 0.02);
  },
  tocar(tipo) {
    try {
      if (!Ajustes.get('sonido')) return;
      const T = {
        exito: () => [523, 659, 784, 1047].forEach((f, i) => this.nota(f, i * 0.08, 0.25, 'triangle')),
        fallo: () => [392, 330, 262].forEach((f, i) => this.nota(f, i * 0.1, 0.25, 'sawtooth', 0.04)),
        noticia: () => { this.nota(880, 0, 0.12, 'square', 0.04); this.nota(660, 0.15, 0.18, 'square', 0.04); },
        suspenso: () => [196, 207, 220].forEach((f, i) => this.nota(f, i * 0.35, 0.3, 'sine', 0.05)),
        paso: () => this.nota(740, 0, 0.07, 'sine', 0.03),
        moneda: () => { this.nota(988, 0, 0.08, 'square', 0.03); this.nota(1319, 0.08, 0.2, 'square', 0.03); },
      };
      if (T[tipo]) T[tipo]();
    } catch (e) {}
  },
};
