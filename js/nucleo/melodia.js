'use strict';
/* =========================================================
   MELODÍA: música de fondo generativa (Web Audio, sin archivos).
   Cada etapa de la vida tiene su instrumento, tempo y escala;
   el ánimo decide si suena en mayor o en menor. Nunca se repite
   igual: la melodía se improvisa compás a compás.
   Se activa con el primer toque (los navegadores lo exigen) y
   se apaga en Ajustes → Música de fondo.
   ========================================================= */
const Melodia = {
  maestro: null, eco: null, reloj: null, proxima: 0, compas: 0, paso: 0, estilo: null,
  /* Grados en semitonos desde la tónica */
  ESCALAS: { mayor: [0, 2, 4, 7, 9, 12, 14, 16], menor: [0, 3, 5, 7, 10, 12, 15, 17], dorica: [0, 2, 3, 7, 9, 12, 14, 15], misterio: [0, 1, 5, 6, 10, 12, 13] },
  /* Progresiones (grado de la tónica en semitonos y tipo de acorde) */
  PROG: {
    mayor: [[0, 'M'], [9, 'm'], [5, 'M'], [7, 'M']],
    menor: [[0, 'm'], [8, 'M'], [3, 'M'], [10, 'M']],
    dorica: [[0, 'm'], [5, 'M'], [0, 'm'], [10, 'M']],
    misterio: [[0, 'm'], [1, 'M'], [0, 'm'], [6, 'm']],
  },
  ESTILOS: {
    ninez: { tonica: 60, bpm: 104, lead: 'triangle', pad: 'sine', bajo: 'sine', densidad: 0.7, octava: 12, campana: true },
    juventud: { tonica: 57, bpm: 96, lead: 'square', pad: 'sawtooth', bajo: 'triangle', densidad: 0.6, octava: 12, bateria: true },
    adultez: { tonica: 53, bpm: 82, lead: 'sine', pad: 'triangle', bajo: 'sine', densidad: 0.45, octava: 12, piano: true },
    vejez: { tonica: 50, bpm: 66, lead: 'sine', pad: 'sine', bajo: 'sine', densidad: 0.35, octava: 12, piano: true },
    carcel: { tonica: 45, bpm: 58, lead: 'triangle', pad: 'sawtooth', bajo: 'sine', densidad: 0.25, octava: 12, escala: 'misterio' },
    apoc: { tonica: 41, bpm: 54, lead: 'sawtooth', pad: 'sawtooth', bajo: 'square', densidad: 0.25, octava: 12, escala: 'misterio' },
  },
  activa() { return Ajustes.get('musica') !== false && Ajustes.get('sonido') !== false; },
  /* Arranca tras el primer gesto del usuario */
  preparar() {
    const go = () => { if (this.activa()) this.iniciar(); };
    ['pointerdown', 'keydown'].forEach(ev => document.addEventListener(ev, go, { once: true, passive: true }));
    document.addEventListener('visibilitychange', () => { if (document.hidden) this.silenciar(0.3); else if (this.activa() && this.maestro) this.subir(); });
  },
  ctx() { return typeof Sonido !== 'undefined' ? Sonido.ac() : null; },
  iniciar() {
    const a = this.ctx(); if (!a) return;
    if (!this.maestro) {
      this.maestro = a.createGain(); this.maestro.gain.value = 0;
      // Eco suave: da cuerpo sin necesidad de reverb pesada
      const d = a.createDelay(1), fb = a.createGain(), f = a.createBiquadFilter();
      d.delayTime.value = 0.32; fb.gain.value = 0.28; f.type = 'lowpass'; f.frequency.value = 2200;
      d.connect(f).connect(fb).connect(d); f.connect(a.destination);
      this.eco = d;
      this.maestro.connect(a.destination); this.maestro.connect(d);
    }
    this.subir();
    if (!this.reloj) { this.proxima = a.currentTime + 0.15; this.reloj = setInterval(() => this.tick(), 120); }
  },
  volumen() { return 0.55; },
  subir() { const a = this.ctx(); if (!a || !this.maestro) return; const g = this.maestro.gain; g.cancelScheduledValues(a.currentTime); g.setTargetAtTime(this.volumen(), a.currentTime, 0.8); },
  silenciar(t = 0.6) { const a = this.ctx(); if (!a || !this.maestro) return; const g = this.maestro.gain; g.cancelScheduledValues(a.currentTime); g.setTargetAtTime(0, a.currentTime, t); },
  detener() { this.silenciar(0.2); clearInterval(this.reloj); this.reloj = null; },
  alternar() { if (this.activa()) this.iniciar(); else this.detener(); },
  /* ¿Qué suena ahora? */
  elegir() {
    if (!S || !S.p) return { ...this.ESTILOS.adultez, escala: 'mayor' };
    const p = S.p;
    if (typeof Apocalipsis !== 'undefined' && Apocalipsis.activo()) return { ...this.ESTILOS.apoc };
    if (p.carcel) return { ...this.ESTILOS.carcel };
    const et = typeof Escena !== 'undefined' ? Escena.etapa(p) : 'adultez';
    const e = { ...(this.ESTILOS[et] || this.ESTILOS.adultez) };
    const f = p.st.felicidad;
    e.escala = f < 30 ? 'menor' : et === 'vejez' ? 'dorica' : f < 50 && et !== 'ninez' ? 'dorica' : 'mayor';
    if (p.st.estres > 80) e.bpm += 10;
    if (f < 30) e.bpm -= 8;
    return e;
  },
  /* Silencio mientras hay terror, muerte o el juego no corre */
  callada() {
    if (!S || !S.p || !S.p.vivo) return true;
    const fondo = document.getElementById('modal-fondo');
    if (fondo && fondo.classList.contains('oscuro')) return true;
    if (document.getElementById('susto')) return true;
    return document.hidden;
  },
  hz(m) { return 440 * Math.pow(2, (m - 69) / 12); },
  voz(m, t, dur, tipo, vol, ataque = 0.02) {
    const a = this.ctx(); if (!a) return;
    const o = a.createOscillator(), g = a.createGain();
    o.type = tipo; o.frequency.value = this.hz(m);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + ataque);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(this.maestro); o.start(t); o.stop(t + dur + 0.05);
  },
  ruido(t, dur, vol, frec) {
    const a = this.ctx(); if (!a) return;
    const n = Math.floor(a.sampleRate * dur), b = a.createBuffer(1, n, a.sampleRate), d = b.getChannelData(0);
    for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / n);
    const s = a.createBufferSource(), f = a.createBiquadFilter(), g = a.createGain();
    s.buffer = b; f.type = 'highpass'; f.frequency.value = frec; g.gain.value = vol;
    s.connect(f).connect(g).connect(this.maestro); s.start(t);
  },
  tick() {
    const a = this.ctx(); if (!a || !this.maestro) return;
    if (!this.activa()) return this.detener();
    const callada = this.callada();
    const objetivo = callada ? 0 : this.volumen();
    if (Math.abs(this.maestro.gain.value - objetivo) > 0.02) this.maestro.gain.setTargetAtTime(objetivo, a.currentTime, callada ? 0.4 : 1.2);
    while (this.proxima < a.currentTime + 0.4) { this.tocarPaso(this.proxima); this.proxima += 60 / (this.estilo ? this.estilo.bpm : 90) / 2; }
  },
  /* Un paso = una corchea. 8 pasos por compás; cada compás, un acorde. */
  tocarPaso(t) {
    if (this.paso % 8 === 0) { this.estilo = this.elegir(); this.compas++; }
    const e = this.estilo, esc = this.ESCALAS[e.escala] || this.ESCALAS.mayor;
    const prog = this.PROG[e.escala] || this.PROG.mayor, [grado, tipo] = prog[this.compas % prog.length];
    const raiz = e.tonica + grado, acorde = [0, tipo === 'M' ? 4 : 3, 7].map(x => raiz + x);
    const negra = 60 / e.bpm, i = this.paso % 8;
    // Colchón de acorde al inicio del compás
    if (i === 0) {
      acorde.forEach(m => this.voz(m, t, negra * 4.2, e.pad, e.pad === 'sawtooth' ? 0.012 : 0.03, 0.5));
      this.voz(raiz - 12, t, negra * 1.8, e.bajo, 0.07, 0.02);
    }
    if (i === 4) this.voz(raiz - 12 + (e.escala === 'misterio' ? 1 : 7), t, negra * 1.6, e.bajo, 0.05);
    // Arpegio del piano / caja de música
    if ((e.piano || e.campana) && i % 2 === 1) this.voz(acorde[(i >> 1) % 3] + 12, t, negra * 1.4, 'sine', e.campana ? 0.035 : 0.025, 0.005);
    // Batería suave para la juventud
    if (e.bateria) { if (i === 0 || i === 4) this.voz(36, t, 0.18, 'sine', 0.12, 0.002); if (i === 2 || i === 6) this.ruido(t, 0.08, 0.05, 2500); if (i % 2) this.ruido(t, 0.03, 0.015, 7000); }
    // Melodía improvisada: notas de la escala que caminan por pasos
    if (Math.random() < e.densidad * (i % 2 ? 0.5 : 1)) {
      this.nota = this.nota == null ? 2 : Math.max(0, Math.min(esc.length - 1, this.nota + R.pick([-2, -1, -1, 0, 1, 1, 2])));
      if (i === 0) this.nota = R.pick([0, 2, 4].filter(x => x < esc.length));
      const dur = negra * (Math.random() < 0.3 ? 1.5 : 0.8);
      this.voz(e.tonica + e.octava + esc[this.nota], t, dur, e.lead, e.lead === 'square' || e.lead === 'sawtooth' ? 0.018 : 0.045, 0.01);
      if (e.campana && Math.random() < 0.3) this.voz(e.tonica + 24 + esc[this.nota], t, dur * 1.5, 'sine', 0.015, 0.003);
    }
    this.paso++;
  },
};
