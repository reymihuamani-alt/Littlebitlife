/* =========================================================
   TERROR: el motor de los momentos de miedo.
   Sonidos sintetizados (zumbido, latidos, susurros, cuerdas,
   grito), texto que aparece letra por letra y el susto final
   con una figura que se lanza a la pantalla.
   Niveles en Ajustes: apagado · inquietante · terror (sustos).
   ========================================================= */
const Terror = {
  nodos: [],
  nivel() { return Ajustes.get('terror') || 'inquietante'; },
  activo() { return this.nivel() !== 'apagado'; },
  /* Los sustos solo en nivel "terror" y nunca para niños */
  sustos() { return this.nivel() === 'terror' && S && S.p && S.p.edad >= 13; },
  sonidoOk() { return Ajustes.get('sonido') && typeof Sonido !== 'undefined' && Sonido.ac(); },

  /* ---------- Sonidos ---------- */
  _g(vol, t0 = 0) { const a = Sonido.ac(), g = a.createGain(); g.gain.setValueAtTime(vol, a.currentTime + t0); g.connect(a.destination); return g; },
  _osc(tipo, f, destino, t0, dur) {
    const a = Sonido.ac(), o = a.createOscillator(); o.type = tipo; o.frequency.setValueAtTime(f, a.currentTime + t0);
    o.connect(destino); o.start(a.currentTime + t0); o.stop(a.currentTime + t0 + dur); this.nodos.push(o); return o;
  },
  _ruido(dur, destino, t0 = 0) {
    const a = Sonido.ac(), n = Math.floor(a.sampleRate * dur), b = a.createBuffer(1, n, a.sampleRate), d = b.getChannelData(0);
    for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
    const s = a.createBufferSource(); s.buffer = b; s.connect(destino); s.start(a.currentTime + t0); this.nodos.push(s); return s;
  },
  /* Zumbido grave que crece (tensión) */
  zumbido(dur = 8) {
    if (!this.sonidoOk()) return; const a = Sonido.ac(), t = a.currentTime;
    const g = this._g(0); g.gain.linearRampToValueAtTime(0.07, t + dur * 0.8); g.gain.linearRampToValueAtTime(0, t + dur);
    const f = a.createBiquadFilter(); f.type = 'lowpass'; f.frequency.setValueAtTime(180, t); f.frequency.linearRampToValueAtTime(700, t + dur); f.connect(g);
    for (const [hz, tipo] of [[55, 'sawtooth'], [58.3, 'sawtooth'], [41, 'triangle']]) { const o = this._osc(tipo, hz, f, 0, dur); o.frequency.linearRampToValueAtTime(hz * 1.12, t + dur); }
  },
  /* Latidos del corazón, cada vez más rápidos */
  latidos(n = 6, ini = 1.0, fin = 0.55) {
    if (!this.sonidoOk()) return; const a = Sonido.ac();
    let t0 = 0;
    for (let i = 0; i < n; i++) {
      for (const [dt, v] of [[0, 0.35], [0.16, 0.22]]) {
        const g = this._g(0, 0), at = a.currentTime + t0 + dt;
        g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(v, at + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, at + 0.18);
        const o = this._osc('sine', 70, g, t0 + dt, 0.2); o.frequency.exponentialRampToValueAtTime(38, at + 0.18);
      }
      t0 += ini + (fin - ini) * (i / Math.max(1, n - 1));
    }
  },
  /* Susurros que se mueven de un oído al otro */
  susurros(dur = 6) {
    if (!this.sonidoOk()) return; const a = Sonido.ac(), t = a.currentTime;
    const g = this._g(0); g.gain.linearRampToValueAtTime(0.05, t + 1); g.gain.linearRampToValueAtTime(0, t + dur);
    const p = a.createStereoPanner ? a.createStereoPanner() : null;
    if (p) { p.pan.setValueAtTime(-1, t); p.pan.linearRampToValueAtTime(1, t + dur / 2); p.pan.linearRampToValueAtTime(-0.6, t + dur); p.connect(g); }
    const f = a.createBiquadFilter(); f.type = 'bandpass'; f.Q.value = 6; f.connect(p || g);
    for (let i = 0; i < dur * 3; i++) f.frequency.setValueAtTime(900 + Math.random() * 2200, t + i / 3);
    this._ruido(dur, f);
  },
  /* Cuerdas desafinadas que chirrían */
  cuerdas(dur = 3) {
    if (!this.sonidoOk()) return; const a = Sonido.ac(), t = a.currentTime;
    const g = this._g(0); g.gain.linearRampToValueAtTime(0.045, t + dur * 0.9); g.gain.linearRampToValueAtTime(0, t + dur);
    const f = a.createBiquadFilter(); f.type = 'highpass'; f.frequency.value = 500; f.connect(g);
    for (const hz of [622, 659, 698, 740]) {
      const o = this._osc('sawtooth', hz, f, 0, dur), lfo = this._osc('sine', 5 + Math.random() * 3, a.createGain(), 0, dur);
      const prof = a.createGain(); prof.gain.value = 9; lfo.disconnect(); lfo.connect(prof).connect(o.frequency);
      o.frequency.linearRampToValueAtTime(hz * 1.06, t + dur);
    }
  },
  /* El grito del susto: ruido rasgado, voces que suben y un golpe grave */
  grito() {
    if (!this.sonidoOk()) return; const a = Sonido.ac(), t = a.currentTime;
    const g = this._g(0); g.gain.linearRampToValueAtTime(0.32, t + 0.03); g.gain.setValueAtTime(0.32, t + 0.5); g.gain.exponentialRampToValueAtTime(0.001, t + 1.6);
    const dist = a.createWaveShaper(), k = 30, c = new Float32Array(1024);
    for (let i = 0; i < 1024; i++) { const x = i * 2 / 1024 - 1; c[i] = (3 + k) * x * 20 * Math.PI / 180 / (Math.PI + k * Math.abs(x)); }
    dist.curve = c; dist.connect(g);
    const bp = a.createBiquadFilter(); bp.type = 'bandpass'; bp.Q.value = 2; bp.frequency.setValueAtTime(900, t); bp.frequency.exponentialRampToValueAtTime(2600, t + 0.4); bp.connect(dist);
    this._ruido(1.6, bp);
    for (const hz of [520, 610, 780]) {
      const o = this._osc('sawtooth', hz, dist, 0, 1.6); o.frequency.exponentialRampToValueAtTime(hz * 2.1, t + 0.35); o.frequency.exponentialRampToValueAtTime(hz * 1.6, t + 1.5);
      const lfo = this._osc('sine', 28, a.createGain(), 0, 1.6), prof = a.createGain(); prof.gain.value = 45; lfo.disconnect(); lfo.connect(prof).connect(o.frequency);
    }
    const gb = this._g(0); gb.gain.linearRampToValueAtTime(0.5, t + 0.01); gb.gain.exponentialRampToValueAtTime(0.001, t + 1.2);
    const ob = this._osc('sine', 90, gb, 0, 1.2); ob.frequency.exponentialRampToValueAtTime(30, t + 1);
  },
  /* Zumbido metálico de una nave */
  nave(dur = 6) {
    if (!this.sonidoOk()) return; const a = Sonido.ac(), t = a.currentTime;
    const g = this._g(0); g.gain.linearRampToValueAtTime(0.05, t + 1.5); g.gain.linearRampToValueAtTime(0, t + dur);
    const o = this._osc('sine', 300, g, 0, dur), lfo = this._osc('sine', 0.7, a.createGain(), 0, dur), prof = a.createGain();
    prof.gain.value = 120; lfo.disconnect(); lfo.connect(prof).connect(o.frequency);
    const o2 = this._osc('triangle', 1200, g, 0, dur); o2.frequency.linearRampToValueAtTime(1500, t + dur);
    this._osc('sine', 48, g, 0, dur);
  },
  callar() { for (const n of this.nodos) { try { n.stop(); } catch (e) {} } this.nodos = []; },

  /* ---------- Figuras del susto (sin sangre) ---------- */
  figura(tipo) {
    if (tipo === 'alien') return `<svg viewBox="0 0 200 260" class="susto-fig"><defs><radialGradient id="ag" cx="50%" cy="40%"><stop offset="0" stop-color="#9ca3af"/><stop offset="1" stop-color="#374151"/></radialGradient></defs><path d="M100,10 C170,10 190,70 180,120 C170,170 130,215 100,225 C70,215 30,170 20,120 C10,70 30,10 100,10 Z" fill="url(#ag)"/><path d="M40,105 C55,80 90,95 92,125 C90,150 55,150 40,105 Z" fill="#020617"/><path d="M160,105 C145,80 110,95 108,125 C110,150 145,150 160,105 Z" fill="#020617"/><ellipse cx="62" cy="108" rx="6" ry="4" fill="#e0f2fe" opacity=".8"/><ellipse cx="138" cy="108" rx="6" ry="4" fill="#e0f2fe" opacity=".8"/><path d="M90,190 Q100,196 110,190" stroke="#1f2937" stroke-width="3" fill="none"/><path d="M60,225 Q100,250 140,225 L150,260 L50,260 Z" fill="#374151"/></svg>`;
    // Sombra con ojos brillantes y brazos largos
    return `<svg viewBox="0 0 200 260" class="susto-fig"><defs><radialGradient id="og"><stop offset="0" stop-color="#fff"/><stop offset=".35" stop-color="#fecaca"/><stop offset="1" stop-color="#dc2626" stop-opacity="0"/></radialGradient><filter id="bl"><feGaussianBlur stdDeviation="3"/></filter></defs><g filter="url(#bl)"><path d="M100,15 C150,15 165,60 160,100 C175,130 190,190 198,260 L2,260 C10,190 25,130 40,100 C35,60 50,15 100,15 Z" fill="#030303"/><path d="M40,110 C10,150 0,200 -10,260 M160,110 C190,150 200,200 210,260" stroke="#030303" stroke-width="14" fill="none"/></g><circle cx="75" cy="80" r="16" fill="url(#og)"/><circle cx="125" cy="80" r="16" fill="url(#og)"/><circle cx="75" cy="80" r="3.5" fill="#fff"/><circle cx="125" cy="80" r="3.5" fill="#fff"/><path d="M58,118 Q100,168 142,118 Q100,142 58,118 Z" fill="#2a0505"/><path d="M66,124 l4,9 l4,-7 l4,10 l4,-8 l4,11 l4,-9 l4,11 l4,-9 l4,11 l4,-8 l4,10 l4,-7 l4,9 l4,-8" stroke="#d6d3d1" stroke-width="1.6" fill="none" opacity=".85"/></svg>`;
  },
  susto(tipo) {
    const el = document.createElement('div'); el.id = 'susto'; el.className = Ajustes.reducido() ? 'quieto' : '';
    el.innerHTML = this.figura(tipo); document.body.appendChild(el);
    this.grito(); Efectos.vibrar([250, 60, 400]);
    document.body.classList.add('temblor'); setTimeout(() => document.body.classList.remove('temblor'), 700);
    const quitar = () => { el.classList.add('fuera'); setTimeout(() => el.remove(), 350); };
    el.onclick = quitar; setTimeout(quitar, 1700);
  },

  /* ---------- Momento de miedo ----------
     lineas: textos que aparecen uno a uno · susto: 'sombra' | 'alien' | null
     ambiente: 'casa' | 'ovni' | 'noche' | 'nino' */
  mostrar({ ic = '👁️', titulo, lineas, opciones, susto = null, ambiente = 'noche' }) {
    const conSusto = susto && this.sustos();
    const cfg = {
      ic, titulo, clase: 'terror', opciones, pixel: typeof Pixel !== 'undefined' ? Pixel.terror(ic, ambiente) : null,
      html: `<div class="terror-tx">${lineas.map(() => '<p></p>').join('')}</div><p class="nota terror-saltar">Toca para continuar…</p>`,
      alAbrir: m => {
        document.querySelector('#modal-fondo').classList.add('oscuro');
        const ps = [...m.querySelectorAll('.terror-tx p')], vigente = () => Modal.cfg === cfg && Modal.activo;
        let i = 0, j = 0, listo = false, timer;
        // Ambiente sonoro
        if (ambiente === 'ovni') this.nave(8); else { this.zumbido(9); if (ambiente !== 'nino') this.susurros(7); }
        if (this.nivel() === 'terror') this.latidos(8, 1, 0.45);
        const terminar = () => {
          if (listo) return; listo = true; clearTimeout(timer);
          ps.forEach((p, k) => { p.textContent = lineas[k]; });
          m.classList.add('listo');
          if (conSusto && vigente()) { this.cuerdas(1.2); setTimeout(() => { if (vigente()) this.susto(susto); }, 1100); }
        };
        const paso = () => {
          if (!vigente()) return this.callar();
          if (i >= lineas.length) return terminar();
          ps[i].textContent = lineas[i].slice(0, ++j);
          if (j >= lineas[i].length) { i++; j = 0; timer = setTimeout(paso, 450); } else timer = setTimeout(paso, Ajustes.reducido() ? 8 : 34);
        };
        m.querySelector('.terror-tx').onclick = () => { if (!listo) terminar(); };
        m.querySelector('.terror-saltar').onclick = () => { if (!listo) terminar(); };
        paso();
      },
    };
    // Al elegir una opción se apaga el ambiente
    cfg.opciones = (opciones && opciones.length ? opciones : [{ t: 'Continuar' }]).map(o => ({ ...o, fn: () => { this.callar(); document.querySelector('#modal-fondo').classList.remove('oscuro'); const s = document.getElementById('susto'); if (s) s.remove(); if (o.fn) o.fn(); } }));
    Modal.mostrar(cfg);
  },
};
