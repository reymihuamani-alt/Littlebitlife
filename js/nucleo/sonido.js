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
  /* Campana: varios armónicos que se apagan lento */
  campana(f, t0, vol = 0.05, dur = 1.6) { [1, 2.76, 5.4].forEach((k, i) => this.nota(f * k, t0, dur / (i + 1), 'sine', vol / (i + 1.5))); },
  ultimoGrande: 0,
  tocar(tipo) {
    try {
      if (!Ajustes.get('sonido')) return;
      // Los sonidos grandes no se pisan entre sí (p. ej. boda + celebración)
      const grandes = ['exito', 'boda', 'bebe', 'logro', 'muerte', 'graduacion', 'cumple'];
      if (grandes.includes(tipo)) { const ahora = Date.now(); if (ahora - this.ultimoGrande < 700) return; this.ultimoGrande = ahora; }
      const etapa = S && S.p && typeof Escena !== 'undefined' ? Escena.etapa(S.p) : 'adultez';
      const T = {
        toque: () => this.nota(1200 + Math.random() * 200, 0, 0.035, 'sine', 0.018),
        abrir: () => { this.nota(520, 0, 0.08, 'sine', 0.03); this.nota(780, 0.05, 0.1, 'sine', 0.025); },
        cumple: () => ({ ninez: [523, 523, 587, 523, 698, 659], juventud: [440, 554, 659, 880], adultez: [392, 494, 587, 784], vejez: [294, 370, 440, 587] }[etapa] || [523, 659, 784]).forEach((f, i) => this.nota(f, i * 0.12, 0.3, etapa === 'ninez' ? 'triangle' : 'sine', 0.05)),
        boda: () => { [784, 659, 523, 659, 784, 1047].forEach((f, i) => this.campana(f, i * 0.28, 0.05)); },
        bebe: () => [659, 784, 659, 523, 587, 659].forEach((f, i) => this.nota(f * 2, i * 0.22, 0.5, 'sine', 0.035)),
        graduacion: () => { [392, 523, 659, 784].forEach((f, i) => this.nota(f, i * 0.1, 0.4, 'square', 0.025)); [523, 659, 784].forEach(f => this.nota(f, 0.45, 0.9, 'triangle', 0.04)); },
        logro: () => { [523, 659, 784].forEach((f, i) => this.nota(f, i * 0.09, 0.2, 'square', 0.025)); [1047, 1319].forEach(f => this.nota(f, 0.3, 0.7, 'triangle', 0.04)); this.campana(2093, 0.3, 0.02); },
        caja: () => { this.nota(2400, 0, 0.05, 'square', 0.02); this.campana(1760, 0.06, 0.04, 0.9); this.nota(150, 0, 0.06, 'triangle', 0.05); },
        muerte: () => { [[220, 262, 330], [196, 247, 294], [174, 220, 262], [165, 196, 247]].forEach((ac, i) => ac.forEach(f => this.nota(f, i * 0.9, 1.4, 'sine', 0.035))); this.campana(110, 3.6, 0.06, 4); },
        amor: () => [659, 784, 988, 1175].forEach((f, i) => this.nota(f, i * 0.1, 0.5, 'sine', 0.03)),
        alarma: () => [0, 0.25, 0.5].forEach(t => { this.nota(880, t, 0.12, 'square', 0.03); this.nota(660, t + 0.12, 0.12, 'square', 0.03); }),
        triste: () => [440, 415, 392, 349].forEach((f, i) => this.nota(f, i * 0.22, 0.5, 'triangle', 0.035)),
        exito: () => [523, 659, 784, 1047].forEach((f, i) => this.nota(f, i * 0.08, 0.25, 'triangle')),
        fallo: () => [392, 330, 262].forEach((f, i) => this.nota(f, i * 0.1, 0.25, 'sawtooth', 0.04)),
        noticia: () => { this.nota(880, 0, 0.12, 'square', 0.04); this.nota(660, 0.15, 0.18, 'square', 0.04); },
        suspenso: () => [196, 207, 220].forEach((f, i) => this.nota(f, i * 0.35, 0.3, 'sine', 0.05)),
        paso: () => { const f = { ninez: 880, juventud: 740, adultez: 622, vejez: 523 }[etapa] || 740; this.nota(f, 0, 0.08, 'sine', 0.03); this.nota(f * 1.5, 0.06, 0.1, 'sine', 0.018); },
        moneda: () => { this.nota(988, 0, 0.08, 'square', 0.03); this.nota(1319, 0.08, 0.2, 'square', 0.03); },
      };
      if (T[tipo]) T[tipo]();
    } catch (e) {}
  },
};
