'use strict';
/* =========================================================
   ESCENAS EN PIXEL ART para los eventos aleatorios.
   Todo se dibuja con código en un lienzo diminuto (160×72)
   que se agranda sin suavizar: paleta corta, capas (cielo,
   montañas, ciudad, suelo), 12 cuadros por segundo y tu
   personaje con su pelo, piel y ropa de verdad.
   ========================================================= */
const PX_W = 160, PX_H = 72, PX_FPS = 12;

/* Qué escena va con cada evento: por id primero, luego por icono */
const PIXEL_IDS = {
  perro: { lugar: 'campo', actores: ['yo', 'perro*'] }, c_lluviaEstrellas: { lugar: 'noche', fx: ['fugaces'] },
  c_nieve: { lugar: 'campo', est: 'invierno', fx: ['nieve'], props: ['muneco'] }, d_terremoto: { lugar: 'ciudad', fx: ['sismo'], noche: true },
  d_eclipse: { lugar: 'campo', fx: ['eclipse'] }, d_mundial: { lugar: 'estadio', fx: ['confeti'] }, d_inundacion: { lugar: 'ciudad', fx: ['lluvia', 'agua'] },
  c_apagon: { lugar: 'casa', oscuro: true, props: ['vela'] }, c_cocina: { lugar: 'casa', props: ['sarten'], fx: ['humo'] }, c_concierto: { lugar: 'escenario', fx: ['notas', 'focos'] },
  c_maratón: { lugar: 'ciudad', actores: ['yo*', 'otro*'], fx: ['confeti'] }, c_bici: { lugar: 'campo', actores: ['yo*'], props: ['bici'] },
  d_mascotaEscapa: { lugar: 'ciudad', actores: ['yo', 'perro>'] }, d_viajeSorpresa: { lugar: 'playa', actores: ['yo', 'pareja'], fx: ['corazones'] },
  c_viralTeen: { lugar: 'casa', props: ['celu'], fx: ['corazones'] }, c_cripto: { lugar: 'oficina', fx: ['billetes'] }, d_fiestaOficina: { lugar: 'oficina', fx: ['confeti', 'focos'] },
  f_fiestaPromo: { lugar: 'escenario', fx: ['focos', 'confeti'] }, f_paseoPromo: { lugar: 'playa', actores: ['yo', 'otro', 'otro2'] }, c_excursion: { lugar: 'campo', actores: ['yo', 'otro', 'otro2'] },
  c_examenSorpresa: { lugar: 'escuela' }, f_feriaCiencias: { lugar: 'escuela', fx: ['brillo'] }, c_bandaColegio: { lugar: 'escenario', fx: ['notas'] },
  d_elecciones: { lugar: 'ciudad', props: ['urna'] }, c_vecinoRuidoso: { lugar: 'ciudad', noche: true, fx: ['notas', 'focos'] }, f_fiestaBarrio: { lugar: 'ciudad', fx: ['confeti', 'notas'] },
  f_robo: { lugar: 'ciudad', actores: ['yo', 'otro>'] }, f_gatoArbol: { lugar: 'campo', props: ['gatoArbol'] }, e_rebajas: { lugar: 'tienda', fx: ['billetes'] },
  e_compraImpulsiva: { lugar: 'casa', oscuro: true, props: ['celu'] }, d_chequeo: { lugar: 'hospital' }, d_padreEnfermo: { lugar: 'hospital', fx: ['zzz'] },
  c_billetera: { lugar: 'ciudad', props: ['billetera'] }, c_sorteo: { lugar: 'tienda', fx: ['confeti', 'brillo'] }, loteriaRegalo: { lugar: 'casa', fx: ['billetes', 'brillo'] },
  c_baile: { lugar: 'escenario', actores: ['yo*', 'otro*'], fx: ['notas', 'focos'] }, c_jardinVejez: { lugar: 'campo', est: 'primavera', props: ['flores'] },
  f_artistaCalle: { lugar: 'ciudad', fx: ['notas'] }, d_aniversario: { lugar: 'noche', actores: ['yo', 'pareja'], fx: ['corazones'] }, c_crush: { lugar: 'escuela', fx: ['corazones'] },
};
const PIXEL_ICONOS = {
  '🐕': { lugar: 'campo', actores: ['yo', 'perro*'] }, '🐈': { lugar: 'casa', actores: ['yo', 'gato'] }, '🌠': { lugar: 'noche', fx: ['fugaces'] },
  '🎤': { lugar: 'escenario', fx: ['notas', 'focos'] }, '🎸': { lugar: 'escenario', fx: ['notas'] }, '🎉': { lugar: 'casa', fx: ['confeti', 'focos'] }, '🎊': { lugar: 'ciudad', fx: ['confeti'] },
  '🎂': { lugar: 'casa', fx: ['confeti'], props: ['torta'] }, '💞': { lugar: 'noche', actores: ['yo', 'pareja'], fx: ['corazones'] }, '💌': { lugar: 'escuela', fx: ['corazones'] },
  '💘': { lugar: 'noche', actores: ['yo', 'pareja'], fx: ['corazones'] }, '💍': { lugar: 'noche', actores: ['yo', 'pareja'], fx: ['corazones', 'brillo'] },
  '📝': { lugar: 'escuela' }, '🏫': { lugar: 'escuela' }, '🍎': { lugar: 'escuela' }, '🔬': { lugar: 'escuela', fx: ['brillo'] }, '🎓': { lugar: 'escenario', fx: ['confeti'] },
  '🏥': { lugar: 'hospital' }, '🩺': { lugar: 'hospital' }, '🤢': { lugar: 'casa', fx: ['zzz'] }, '🚭': { lugar: 'ciudad', fx: ['humo'] },
  '🌎': { lugar: 'ciudad', fx: ['sismo'] }, '🌊': { lugar: 'ciudad', fx: ['lluvia', 'agua'] }, '🌑': { lugar: 'campo', fx: ['eclipse'] }, '⚽': { lugar: 'estadio', fx: ['confeti'] },
  '🗳️': { lugar: 'ciudad', props: ['urna'] }, '🕯️': { lugar: 'casa', oscuro: true, props: ['vela'] }, '🔥': { lugar: 'casa', props: ['sarten'], fx: ['humo'] },
  '📱': { lugar: 'casa', props: ['celu'] }, '🤳': { lugar: 'casa', props: ['celu'], fx: ['corazones'] }, '📲': { lugar: 'casa', props: ['celu'] }, '📧': { lugar: 'oficina', props: ['celu'] },
  '💼': { lugar: 'oficina' }, '📈': { lugar: 'oficina', fx: ['billetes'] }, '📞': { lugar: 'oficina', props: ['celu'] }, '😬': { lugar: 'oficina' }, '✊': { lugar: 'ciudad', actores: ['yo', 'otro', 'otro2'] },
  '🏠': { lugar: 'casa' }, '🛋️': { lugar: 'casa' }, '📦': { lugar: 'ciudad', actores: ['yo', 'otro'], props: ['cajas'] }, '🔊': { lugar: 'ciudad', noche: true, fx: ['notas', 'focos'] },
  '🏃': { lugar: 'ciudad', actores: ['yo*', 'otro*'] }, '🏅': { lugar: 'estadio', fx: ['confeti'] }, '🚗': { lugar: 'ciudad', props: ['auto'] }, '🚲': { lugar: 'campo', actores: ['yo*'], props: ['bici'] },
  '☃️': { lugar: 'campo', est: 'invierno', fx: ['nieve'], props: ['muneco'] }, '🌹': { lugar: 'campo', est: 'primavera', props: ['flores'] }, '🌍': { lugar: 'playa' }, '✈️': { lugar: 'playa', fx: ['avion'] },
  '🦷': { lugar: 'casa', fx: ['brillo'] }, '🎅': { lugar: 'casa', est: 'invierno', fx: ['nieve'] }, '🖍️': { lugar: 'casa', props: ['cuadro'] }, '🫧': { lugar: 'campo', fx: ['burbujas'] },
  '👛': { lugar: 'ciudad', props: ['billetera'] }, '🎟️': { lugar: 'tienda', fx: ['confeti', 'brillo'] }, '🏷️': { lugar: 'tienda', fx: ['billetes'] }, '💳': { lugar: 'casa', oscuro: true, props: ['celu'] },
  '🪙': { lugar: 'oficina', fx: ['billetes'] }, '📜': { lugar: 'casa', fx: ['brillo'] }, '☕': { lugar: 'ciudad', actores: ['yo', 'otro'] }, '🤝': { lugar: 'campo', actores: ['yo', 'otro'], fx: ['corazones'] },
  '🥪': { lugar: 'escuela', actores: ['yo', 'otro'] }, '🏺': { lugar: 'casa', props: ['jarron'] }, '🎒': { lugar: 'playa', actores: ['yo', 'otro', 'otro2'] }, '🗯️': { lugar: 'casa', actores: ['yo', 'pareja'], fx: ['rayos'] },
  '🍲': { lugar: 'casa', actores: ['yo', 'otro', 'otro2'], fx: ['humo'] }, '🤲': { lugar: 'casa', actores: ['yo', 'otro'], fx: ['billetes'] }, '📒': { lugar: 'casa', props: ['sarten'] },
  '👣': { lugar: 'casa', actores: ['yo', 'bebe*'], fx: ['corazones'] }, '🚪': { lugar: 'casa', actores: ['yo', 'otro'], fx: ['rayos'] }, '🤵': { lugar: 'escenario', fx: ['corazones', 'confeti'] },
  '🎄': { lugar: 'oficina', fx: ['confeti', 'focos'] }, '🔍': { lugar: 'ciudad', actores: ['yo', 'perro>'] }, '🎻': { lugar: 'ciudad', fx: ['notas'] }, '🚦': { lugar: 'ciudad', actores: ['yo', 'otro'], props: ['semaforo'] },
  '📵': { lugar: 'ciudad', actores: ['yo', 'otro>'] }, '📖': { lugar: 'casa', actores: ['yo', 'bebe'] }, '💃': { lugar: 'escenario', actores: ['yo*', 'otro*'], fx: ['notas', 'focos'] },
  '♟️': { lugar: 'campo', actores: ['yo', 'otro'], props: ['mesa'] }, '✍️': { lugar: 'casa', props: ['mesa'] }, '🧳': { lugar: 'playa', fx: ['avion'] }, '🏍️': { lugar: 'ciudad', props: ['auto'] },
  '🏛️': { lugar: 'escuela' }, '📑': { lugar: 'escuela', fx: ['zzz'] }, '🏢': { lugar: 'oficina' }, '🦇': { lugar: 'noche' },
};
/* Paletas: cortas y por momento del día */
const PX_CIELOS = {
  dia: ['#4f8fe0', '#6fa8ec', '#94c2f2', '#bfdcf7'], tarde: ['#3b2a6b', '#7a3b7d', '#d0607a', '#f3a26b'],
  noche: ['#0b1026', '#141a3a', '#1e2650', '#2a3366'], tormenta: ['#2e3646', '#3d4658', '#4f586b', '#626b7e'],
};

/* Grandes momentos (celebraciones) y noches de miedo */
const PIXEL_MOMENTOS = {
  '💒': { lugar: 'iglesia', actores: ['yo', 'pareja'], fx: ['petalos', 'corazones'], boda: true },
  '💍': { lugar: 'noche', actores: ['yo', 'pareja'], fx: ['corazones', 'fugaces'] },
  '💕': { lugar: 'noche', actores: ['yo', 'pareja'], fx: ['corazones'] },
  '👶': { lugar: 'hospital', actores: ['yo', 'bebe'], fx: ['corazones'], props: ['globos'] },
  '🧸': { lugar: 'casa', actores: ['yo', 'otro*'], fx: ['confeti'], props: ['globos'] },
  '🎓': { lugar: 'escenario', actores: ['yo*'], fx: ['birretes', 'confeti', 'focos'], toga: true },
  '📈': { lugar: 'oficina', actores: ['yo*'], fx: ['billetes', 'brillo'] },
  '🎉': { lugar: 'ciudad', actores: ['yo*'], fx: ['confeti', 'fuegos'], noche: true },
  '🚀': { lugar: 'ciudad', actores: ['yo*'], fx: ['fuegos'], noche: true },
  '🗝️': { lugar: 'casa', actores: ['yo*'], fx: ['brillo'], props: ['cofre'] },
  '🏆': { lugar: 'estadio', actores: ['yo*'], fx: ['confeti', 'fuegos'] },
  '🔨': { lugar: 'tienda', actores: ['yo*'], fx: ['billetes'] },
  '🔎': { lugar: 'ciudad', actores: ['yo', 'otro'], fx: ['brillo'], noche: true },
  _celebra: { lugar: 'ciudad', actores: ['yo*'], fx: ['fuegos'], noche: true },
  // Miedo
  't🏕️': { lugar: 'bosque', actores: ['yo', 'otro'], fx: ['ojos', 'niebla'], props: ['fogata'] },
  't🔮': { lugar: 'casa', oscuro: true, actores: ['yo', 'otro'], fx: ['parpadeo', 'sombra'], props: ['ouija', 'vela'] },
  't⚰️': { lugar: 'cementerio', actores: ['yo'], fx: ['niebla', 'ojos'] },
  't📞': { lugar: 'casa', oscuro: true, actores: ['yo'], fx: ['parpadeo'], props: ['celu'] },
  't🪆': { lugar: 'casa', oscuro: true, actores: ['yo'], fx: ['ojos'], props: ['muneca'] },
  't😴': { lugar: 'casa', oscuro: true, actores: [], fx: ['sombra'], props: ['cama'] },
  't🏚️': { lugar: 'casona', actores: ['yo'], fx: ['niebla', 'parpadeo'] },
  't🕯️': { lugar: 'casa', oscuro: true, actores: ['yo'], fx: ['sombra', 'parpadeo'], props: ['vela'] },
  't👻': { lugar: 'casa', oscuro: true, actores: ['yo'], fx: ['fantasma'] },
  't🛸': { lugar: 'noche', actores: ['yo'], fx: ['ovni'] },
  't📈': { lugar: 'ciudad', noche: true, actores: ['yo'], fx: ['ovni'], props: ['celu'] },
  't🕶️': { lugar: 'ciudad', noche: true, actores: ['yo', 'negro', 'negro'], fx: ['parpadeo'] },
  't👽': { lugar: 'noche', actores: ['yo~'], fx: ['ovni', 'haz'] },
  't💠': { lugar: 'noche', actores: ['yo'], fx: ['brillo'], props: ['fragmento'] },
  tnino: { lugar: 'casa', oscuro: true, actores: ['yo'], fx: ['ojos'], props: ['cama'] },
  t_: { lugar: 'casa', oscuro: true, actores: ['yo'], fx: ['parpadeo', 'niebla'] },
};

const Pixel = {
  evento: null,
  activo() { return Ajustes.get('pixel') !== false; },
  /* Escena decorativa de la portada (no necesita partida) */
  portada(cont) {
    if (!cont || cont.querySelector('canvas')) return;
    const h = new Date().getHours(), noche = h >= 20 || h < 6, tarde = h >= 17 && h < 20, manana = h >= 6 && h < 9;
    Pixel.montar(cont, { lugar: 'ciudad', noche, tarde: tarde || manana, actores: ['otro>', 'otro2>', 'perro>'], fx: noche ? ['fuegos', 'fugaces'] : ['avion'], props: [], est: 'verano', sem: 2026 });
  },
  /* Escena de un gran momento (boda, bebé, graduación…) o de una noche de miedo */
  momento(k) { if (!this.activo() || !S || !S.p) return null; return this.escena({ id: PIXEL_MOMENTOS[k] ? k : '_celebra' }, ''); },
  terror(ic, ambiente) { if (!this.activo() || !S || !S.p) return null; const k = ambiente === 'nino' ? 'tnino' : PIXEL_MOMENTOS['t' + ic] ? 't' + ic : 't_'; return this.escena({ id: k }, ''); },
  rnd(sem) { let s = sem >>> 0 || 1; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); },
  escena(ev, ic) {
    const base = PIXEL_IDS[ev.id] || PIXEL_MOMENTOS[ev.id] || PIXEL_ICONOS[ic] || null;
    const p = S.p, e = p.edad;
    const def = { lugar: e < 18 && R.chance(0.5) ? 'escuela' : R.pick(['campo', 'ciudad', 'casa']) };
    const sc = { ...(base || def) };
    sc.actores = sc.actores || ['yo'];
    sc.fx = sc.fx || [];
    sc.props = sc.props || [];
    if (!sc.est) sc.est = typeof Escena !== 'undefined' ? Escena.estacion() : 'verano';
    if (sc.noche == null) sc.noche = ['noche', 'escenario', 'bosque', 'cementerio', 'casona'].includes(sc.lugar);
    if (sc.lugar === 'iglesia') sc.props = [...sc.props, 'arco'];
    if (!base && p.st.felicidad < 25) sc.fx = ['lluvia'];
    sc.sem = (S.anio * 31 + e * 7 + (ev.id || '').length * 131) >>> 0;
    return sc;
  },
  /* Crea el lienzo y arranca la animación; se detiene sola al cerrar la ventana */
  montar(cont, sc) {
    const cv = document.createElement('canvas');
    cv.width = PX_W; cv.height = sc.hogar ? 48 : PX_H; cv.className = 'pixel-escena'; cv.setAttribute('role', 'img'); cv.setAttribute('aria-label', 'Escena animada del evento');
    cont.prepend(cv);
    const ctx = cv.getContext('2d'); ctx.imageSmoothingEnabled = false;
    const est = this.preparar(sc);
    let f = 0;
    const dibujar = () => { try { this.cuadro(ctx, sc, est, f++); } catch (e) { Errores.registrar(e, 'pixel'); clearInterval(id); } };
    dibujar();
    if (Ajustes.reducido()) return cv;
    const id = setInterval(() => { if (!cv.isConnected) return clearInterval(id); dibujar(); }, 1000 / PX_FPS);
    return cv;
  },
  /* Datos fijos de la escena (edificios, estrellas, colinas…) */
  preparar(sc) {
    const r = this.rnd(sc.sem), est = {};
    est.estrellas = Array.from({ length: 40 }, () => [Math.floor(r() * PX_W), Math.floor(r() * 36), r()]);
    est.edificios = []; for (let x = -4; x < PX_W;) { const w = 10 + Math.floor(r() * 14), h = 14 + Math.floor(r() * 30); est.edificios.push([x, w, h, r()]); x += w + 1; }
    est.colinas = [r() * 6, r() * 6, r() * 6];
    est.particulas = Array.from({ length: 36 }, () => [r() * PX_W, r() * PX_H, r(), r()]);
    est.cartas = Array.from({ length: 6 }, () => [Math.floor(r() * PX_W), r()]);
    const p = (S && S.p) || { edad: 28, genero: 'F' };
    est.gente = sc.actores.map((a, i) => {
      const nombre = a.replace(/[*>~]/g, ''), mov = a.endsWith('*') ? 'salta' : a.endsWith('>') ? 'corre' : a.endsWith('~') ? 'flota' : 'quieto';
      let r2;
      if (nombre === 'yo') r2 = p;
      else if (nombre === 'pareja') r2 = (typeof pareja === 'function' && pareja()) || { id: 'px-pareja', genero: p.genero === 'F' ? 'M' : 'F', edad: p.edad };
      else if (nombre === 'bebe') r2 = { id: 'px-bebe' + sc.sem, genero: R.chance(0.5) ? 'F' : 'M', edad: 1 };
      else if (nombre === 'perro' || nombre === 'gato') r2 = { animal: nombre };
      else if (nombre === 'negro') r2 = { id: 'px-negro' + i, genero: 'M', edad: 40 };
      else r2 = { id: 'px-' + nombre + sc.sem, genero: R.chance(0.5) ? 'F' : 'M', edad: Math.max(8, p.edad + R.int(-6, 6)) };
      let ropa = null;
      if (nombre === 'negro') ropa = '#0b0b10';
      if (sc.boda && (nombre === 'yo' || nombre === 'pareja')) ropa = r2.genero === 'F' ? '#f8fafc' : '#1e293b';
      if (sc.toga && nombre === 'yo') ropa = '#1e1b4b';
      return { r: r2, mov, x: 0, i, ropa };
    });
    return est;
  },
  /* ---------- Dibujo ---------- */
  rect(c, x, y, w, h, col) { c.fillStyle = col; c.fillRect(Math.round(x), Math.round(y), w, h); },
  disco(c, cx, cy, rad, col) { for (let y = -rad; y <= rad; y++) { const w = Math.round(Math.sqrt(rad * rad - y * y + rad * 0.6)); this.rect(c, cx - w, cy + y, w * 2 + 1, 1, col); } },
  osc(hex, k) { const n = parseInt(hex.slice(1), 16); const f = v => Math.max(0, Math.min(255, Math.round(v * k))); return `rgb(${f(n >> 16)},${f((n >> 8) & 255)},${f(n & 255)})`; },
  cielo(c, pal) { const h = 46, b = h / pal.length; pal.forEach((col, i) => { this.rect(c, 0, i * b, PX_W, Math.ceil(b), col); /* borde tramado entre bandas */ if (i < pal.length - 1) for (let x = (i % 2); x < PX_W; x += 2) this.rect(c, x, (i + 1) * b - 1, 1, 1, pal[i + 1]); }); },
  cuadro(c, sc, est, f) {
    if (sc.hogar) return this.hogarCuadro(c, sc, est, f);
    const sacudir = sc.fx.includes('sismo') ? [Math.round(Math.sin(f * 1.7) * 2), Math.round(Math.cos(f * 2.3))] : [0, 0];
    c.save(); c.translate(sacudir[0], sacudir[1]);
    const L = sc.lugar;
    const pal = sc.fx.includes('lluvia') ? PX_CIELOS.tormenta : sc.noche ? PX_CIELOS.noche : sc.tarde || (S && S.p && S.p.edad >= 60) ? PX_CIELOS.tarde : PX_CIELOS.dia;
    if (['casa', 'escuela', 'hospital', 'oficina', 'tienda'].includes(L)) this.interior(c, sc, est, f, L);
    else {
      this.cielo(c, pal);
      if (sc.noche || pal === PX_CIELOS.noche) { for (const [x, y, k] of est.estrellas) if ((f + k * 20) % 24 > 3) this.rect(c, x, y, 1, 1, k > 0.8 ? '#fff7c2' : '#c7d2fe'); this.disco(c, 131, 11, 4, '#f1f5f9'); this.disco(c, 133, 10, 3, pal[0]); }
      else if (!sc.fx.includes('lluvia') && !sc.fx.includes('eclipse')) { if ((f >> 2) % 2) this.disco(c, 24, 14, 7, 'rgba(253,224,71,.25)'); this.disco(c, 24, 14, 5, '#fde047'); this.disco(c, 23, 13, 2, '#fef9c3'); }
      if (sc.fx.includes('eclipse')) { const t = (f % 120) / 120, mx = Math.round(56 + t * 48), cubre = 1 - Math.min(1, Math.abs(mx - 80) / 14); this.disco(c, 80, 14, 10 + Math.round(cubre * 3), `rgba(254,243,199,${0.25 + cubre * 0.5})`); this.disco(c, 80, 14, 7, '#fde047'); this.disco(c, mx, 14, 7, '#111827'); if (cubre > 0.6) { c.fillStyle = `rgba(2,6,23,${(cubre - 0.6) * 1.2})`; c.fillRect(0, 0, PX_W, PX_H); } }
      if (L !== 'estadio' && L !== 'escenario') {
        // Montañas lejanas y colinas cercanas (capas)
        for (let x = 0; x < PX_W; x++) { const h1 = 18 + Math.sin(x / 13 + est.colinas[0]) * 6 + Math.sin(x / 5 + est.colinas[1]) * 2; this.rect(c, x, 58 - h1, 1, h1, sc.noche ? '#1b2145' : '#7c8db5'); }
        if (L === 'ciudad') for (const [x, w, h, k] of est.edificios) { this.rect(c, x, 60 - h, w, h, sc.noche ? '#151a33' : '#5b6582'); for (let wy = 60 - h + 3; wy < 56; wy += 4) for (let wx = x + 2; wx < x + w - 2; wx += 3) { const on = ((wx * 7 + wy * 13 + Math.floor(f / 18 + k * 9)) % 5) > 1; this.rect(c, wx, wy, 1, 2, on ? (sc.noche ? '#fcd34d' : '#cbd5e1') : (sc.noche ? '#1f2547' : '#4b5470')); } }
        for (let x = 0; x < PX_W; x++) { const h2 = 10 + Math.sin(x / 9 + est.colinas[2]) * 3; this.rect(c, x, 62 - h2, 1, h2, this.suelo(sc, 0.85)); }
      }
      if (L === 'playa') { for (let y = 50; y < 60; y++) this.rect(c, 0, y, PX_W, 1, y % 3 ? '#2b7bd0' : '#3e90e0'); for (let x = (f % 8); x < PX_W; x += 8) this.rect(c, x, 50 + ((x + f) % 3), 3, 1, '#dbeafe'); this.rect(c, 0, 60, PX_W, 12, '#f3d99a'); for (let x = 3; x < PX_W; x += 7) this.rect(c, x, 64 + (x % 4), 1, 1, '#d6b46a'); }
      else if (L === 'estadio') { this.rect(c, 0, 0, PX_W, 30, '#1e293b'); for (let x = 0; x < PX_W; x += 2) for (let y = 8; y < 28; y += 3) this.rect(c, x, y, 1, 2, ['#ef4444', '#f8fafc', '#facc15', '#60a5fa'][(x + y + Math.floor(f / 3)) % 4]); for (let y = 30; y < PX_H; y += 4) this.rect(c, 0, y, PX_W, 4, (y / 4) % 2 ? '#16a34a' : '#22c55e'); this.rect(c, 0, 44, PX_W, 1, '#f0fdf4'); this.rect(c, 72, 36, 16, 16, 'rgba(255,255,255,0)'); }
      else if (L === 'escenario') { this.rect(c, 0, 0, PX_W, PX_H, '#0f0a1e'); this.rect(c, 20, 46, 120, 6, '#3b2a6b'); this.rect(c, 20, 52, 120, 2, '#1e1440'); for (let x = 0; x < PX_W; x += 3) { const y = 62 + ((x * 5 + f) % 4 === 0 ? -1 : 0); this.rect(c, x, y, 2, 10, '#06030f'); } }
      else this.rect(c, 0, 60, PX_W, 12, this.suelo(sc, 1));
      if (L === 'campo' || L === 'noche') this.arbol(c, 132, 60, sc, f);
      if (L === 'iglesia') this.iglesia(c, f);
      if (L === 'bosque') { for (const x of [8, 26, 44, 104, 122, 142]) this.arbol(c, x, 60 + (x % 3), sc, f); this.rect(c, 0, 60, PX_W, 12, '#0f1a14'); }
      if (L === 'cementerio') this.cementerio(c, f);
      if (L === 'casona') this.casona(c, f);
      if (sc.est === 'invierno' && L === 'campo') for (let x = 0; x < PX_W; x += 1) this.rect(c, x, 59, 1, 1 + (x % 3 === 0 ? 1 : 0), '#f8fafc');
    }
    this.props(c, sc, est, f);
    this.actores(c, sc, est, f);
    this.efectos(c, sc, est, f);
    if (sc.oscuro) { c.fillStyle = sc.fx.length || sc.props.length ? 'rgba(3,4,12,0.9)' : 'rgba(5,6,20,0.55)'; c.fillRect(-4, -4, PX_W + 8, PX_H + 8); const fl = f % 4 < 2 ? 1 : 0; c.fillStyle = sc.fx.length || sc.props.length ? 'rgba(253,224,71,0.1)' : 'rgba(253,224,71,0.18)'; c.beginPath(); c.arc(80, 50, 22 + fl, 0, 7); c.fill(); }
    this.postfx(c, sc, est, f);
    if (sc.fx.includes('relampago') && f % 40 < 2) { c.fillStyle = 'rgba(255,255,255,0.6)'; c.fillRect(0, 0, PX_W, PX_H); }
    c.restore();
  },
  suelo(sc, k) { const base = { invierno: '#e2e8f0', otono: '#a0782c', primavera: '#5fb85a', verano: '#3f9d48' }[sc.est] || '#3f9d48'; return this.osc(sc.noche ? '#2a3a4a' : base, k); },
  interior(c, sc, est, f, L) {
    const pared = { casa: '#e9d5b5', escuela: '#cfe3d4', hospital: '#e8f1f5', oficina: '#d6d9e0', tienda: '#f5e1ea' }[L];
    this.rect(c, 0, 0, PX_W, 58, pared);
    for (let x = 0; x < PX_W; x += 8) this.rect(c, x, 0, 1, 58, this.osc(pared, 0.95));
    this.rect(c, 0, 58, PX_W, 14, L === 'hospital' ? '#cbd5e1' : '#8b5a2b');
    for (let x = 0; x < PX_W; x += 12) this.rect(c, x, 58, 1, 14, '#6d4520');
    if (L === 'casa' || L === 'oficina') { // ventana con el cielo de afuera
      const noche = sc.noche || sc.oscuro; this.rect(c, 110, 10, 30, 22, '#6b4423'); this.rect(c, 112, 12, 26, 18, noche ? '#141a3a' : '#94c2f2');
      if (noche) for (let i = 0; i < 6; i++) this.rect(c, 114 + i * 4, 14 + (i * 7) % 12, 1, 1, '#fff'); else this.rect(c, 116, 15, 4, 4, '#fde047');
      this.rect(c, 124, 12, 1, 18, '#6b4423'); this.rect(c, 112, 20, 26, 1, '#6b4423');
    }
    if (L === 'casa') { this.rect(c, 18, 44, 36, 14, '#b4533c'); this.rect(c, 18, 40, 36, 5, '#c8664e'); this.rect(c, 16, 42, 3, 16, '#9a4532'); this.rect(c, 53, 42, 3, 16, '#9a4532'); this.rect(c, 66, 30, 2, 28, '#57534e'); this.rect(c, 62, 24, 10, 6, '#fbbf24'); this.rect(c, 30, 14, 14, 10, '#7c3aed'); this.rect(c, 31, 15, 12, 8, '#c4b5fd'); }
    if (L === 'escuela') { this.rect(c, 20, 8, 80, 30, '#5b3a1e'); this.rect(c, 22, 10, 76, 26, '#1f5135'); for (let i = 0; i < 4; i++) { const w = 20 + ((i * 17 + Math.floor(f / 30)) % 40); this.rect(c, 26, 14 + i * 5, w, 1, '#e5e7eb'); } this.rect(c, 108, 44, 22, 3, '#a16207'); this.rect(c, 110, 47, 2, 11, '#713f12'); this.rect(c, 126, 47, 2, 11, '#713f12'); this.disco(c, 122, 18, 6, '#334155'); this.disco(c, 122, 18, 5, '#f8fafc'); const ang = f / 12 * Math.PI / 6; for (let k = 1; k <= 4; k++) this.rect(c, Math.round(122 + Math.sin(ang) * k), Math.round(18 - Math.cos(ang) * k), 1, 1, '#ef4444'); this.rect(c, 122, 15, 1, 3, '#111827'); this.rect(c, 26 + (f % 40), 34, 1, 1, '#fef08a'); }
    if (L === 'hospital') { this.rect(c, 24, 10, 12, 4, '#ef4444'); this.rect(c, 28, 6, 4, 12, '#ef4444'); this.rect(c, 96, 44, 44, 6, '#f8fafc'); this.rect(c, 96, 40, 10, 5, '#ffffff'); this.rect(c, 98, 50, 2, 8, '#94a3b8'); this.rect(c, 136, 50, 2, 8, '#94a3b8'); const b = Math.floor(f / 2) % 12; this.rect(c, 60, 16, 24, 14, '#0f172a'); for (let x = 0; x < 22; x++) { const y = x === b || x === b + 1 ? 19 : 24; this.rect(c, 61 + x, y, 1, x === b ? 5 : 1, '#22c55e'); } }
    if (L === 'oficina') { this.rect(c, 20, 44, 50, 3, '#64748b'); this.rect(c, 22, 47, 2, 11, '#475569'); this.rect(c, 66, 47, 2, 11, '#475569'); this.rect(c, 34, 32, 20, 12, '#1e293b'); this.rect(c, 35, 33, 18, 9, f % 12 < 6 ? '#38bdf8' : '#60a5fa'); this.rect(c, 42, 44, 4, 1, '#1e293b'); }
    if (L === 'tienda') { for (let i = 0; i < 3; i++) { this.rect(c, 12, 14 + i * 14, 60, 2, '#9d174d'); for (let k = 0; k < 9; k++) this.rect(c, 14 + k * 6, 8 + i * 14, 4, 6, ['#f472b6', '#60a5fa', '#facc15', '#34d399'][(k + i) % 4]); } this.rect(c, 100, 8, 40, 8, '#ef4444'); for (let k = 0; k < 4; k++) this.rect(c, 104 + k * 9, 10, 6, 4, '#fff'); }
  },
  arbol(c, x, y, sc, f) {
    const copa = sc.noche ? '#14532d' : { primavera: '#4ade80', verano: '#15803d', otono: '#ea580c', invierno: '#cbd5e1' }[sc.est];
    const s = Math.round(Math.sin(f / 6));
    this.rect(c, x, y - 12, 3, 12, '#6b3e1d');
    this.rect(c, x - 6 + s, y - 22, 15, 10, copa); this.rect(c, x - 4 + s, y - 25, 11, 4, copa); this.rect(c, x - 2 + s, y - 21, 3, 2, this.osc(copa.length === 7 ? copa : '#15803d', 1.25));
  },
  /* Personaje de 8×16 con su pelo, piel y ropa; de niño, más bajo; de mayor, canas y bastón */
  persona(c, r, x, y, f, mov, ropaX) {
    const L = Avatar.look(r), e = r.edad || 0, bebe = e < 3, nino = e < 13, viejo = e >= 60, F = r.genero === 'F';
    const pelo = e >= 72 ? '#e7e5e4' : e >= 58 ? '#a8a29e' : L.pelo, piel = L.piel, ropa = ropaX || L.ropa, pant = this.osc(ropa, 0.45);
    const paso = mov !== 'quieto' ? Math.floor(f / 2) % 2 : 0;
    const salto = mov === 'salta' ? [0, -2, -3, -2][Math.floor(f / 2) % 4] : mov === 'flota' ? -6 - Math.round(Math.min(f, 60) / 6) + Math.round(Math.sin(f / 4)) : 0;
    y += salto;
    if (bebe) { this.rect(c, x + 1, y - 7, 5, 4, piel); this.rect(c, x + 1, y - 8, 5, 1, pelo); this.rect(c, x, y - 3, 7, 3, '#fde68a'); this.rect(c, x + 2, y - 6, 1, 1, '#1f2937'); this.rect(c, x + 4, y - 6, 1, 1, '#1f2937'); return; }
    const alto = nino ? 12 : 16, cab = y - alto;
    // cabeza
    this.rect(c, x + 2, cab, 5, 5, piel);
    this.rect(c, x + 2, cab - 1, 5, 2, pelo);
    if (F) { this.rect(c, x + 1, cab, 1, nino ? 4 : 6, pelo); this.rect(c, x + 7, cab, 1, nino ? 4 : 6, pelo); }
    this.rect(c, x + 3, cab + 2, 1, 1, '#1f2937'); this.rect(c, x + 5, cab + 2, 1, 1, '#1f2937');
    if (L.lentes) this.rect(c, x + 3, cab + 2, 3, 1, '#334155');
    // cuerpo y brazos
    const cuerpo = nino ? 4 : 6;
    this.rect(c, x + 2, cab + 5, 5, cuerpo, ropa);
    this.rect(c, x + 1, cab + 5 + (paso ? 1 : 0), 1, cuerpo - 1, piel); this.rect(c, x + 7, cab + 5 + (paso ? 0 : 1), 1, cuerpo - 1, piel);
    // piernas que caminan
    const piernas = alto - 5 - cuerpo;
    this.rect(c, x + 2 + (paso ? 0 : 1), cab + 5 + cuerpo, 2, piernas, pant); this.rect(c, x + 5 - (paso ? 0 : 1), cab + 5 + cuerpo, 2, piernas, pant);
    if (viejo) this.rect(c, x + 9, cab + 7, 1, alto - 7, '#78350f');
    if (ropaX === '#0b0b10') this.rect(c, x + 2, cab + 2, 5, 1, '#000');
    if (ropaX === '#1e1b4b') { this.rect(c, x + 1, cab - 2, 7, 1, '#111827'); this.rect(c, x + 7, cab - 1, 1, 3, '#facc15'); }
    if (ropaX === '#f8fafc' && F) this.rect(c, x + 1, cab - 1, 7, 1, '#e2e8f0');
  },
  animal(c, tipo, x, y, f, mov) {
    const col = tipo === 'perro' ? '#a16207' : '#9ca3af', osc = this.osc(col, 0.7);
    const paso = mov !== 'quieto' ? Math.floor(f / 2) % 2 : 0, salto = mov === 'salta' ? [0, -2, -3, -2][Math.floor(f / 2) % 4] : 0;
    y += salto;
    this.rect(c, x, y - 6, 8, 4, col); this.rect(c, x + 7, y - 9, 4, 4, col); this.rect(c, x + 8, y - 10, 1, 1, osc); this.rect(c, x + 10, y - 10, 1, 1, osc);
    this.rect(c, x + 9, y - 8, 1, 1, '#111'); this.rect(c, x - 1, y - 7 - (f % 4 < 2 ? 1 : 0), 2, 1, col);
    this.rect(c, x + (paso ? 0 : 1), y - 2, 1, 2, osc); this.rect(c, x + 6 - (paso ? 0 : 1), y - 2, 1, 2, osc);
  },
  actores(c, sc, est, f) {
    const n = est.gente.length, base = 70 - n * 9;
    est.gente.forEach((g, i) => {
      let x = base + i * 18;
      if (g.mov === 'corre') x = (f * 2 + i * 40) % (PX_W + 30) - 15;
      const y = sc.lugar === 'escenario' ? 46 : 62;
      if (g.r.animal) this.animal(c, g.r.animal, x, y, f, g.mov); else this.persona(c, g.r, x, y, f, g.mov, g.ropa);
    });
  },
  props(c, sc, est, f) {
    for (const p of sc.props) {
      switch (p) {
        case 'muneco': this.rect(c, 100, 50, 10, 10, '#f8fafc'); this.rect(c, 102, 43, 7, 7, '#f8fafc'); this.rect(c, 104, 45, 1, 1, '#111'); this.rect(c, 106, 45, 1, 1, '#111'); this.rect(c, 105, 47, 2, 1, '#f97316'); this.rect(c, 101, 41, 9, 2, '#1e293b'); break;
        case 'vela': this.rect(c, 78, 46, 4, 8, '#fef3c7'); this.rect(c, 79, 42 - (f % 3 === 0 ? 1 : 0), 2, 4, f % 2 ? '#f59e0b' : '#fde047'); break;
        case 'sarten': this.rect(c, 96, 46, 14, 3, '#1f2937'); this.rect(c, 110, 47, 8, 1, '#1f2937'); this.rect(c, 98, 44, 10, 2, f % 4 < 2 ? '#ef4444' : '#f97316'); break;
        case 'celu': this.rect(c, 98, 40, 6, 10, '#111827'); this.rect(c, 99, 41, 4, 8, f % 8 < 4 ? '#38bdf8' : '#a78bfa'); break;
        case 'bici': this.rect(c, 40, 56, 5, 5, '#1f2937'); this.rect(c, 54, 56, 5, 5, '#1f2937'); this.rect(c, 42, 54, 14, 1, '#ef4444'); break;
        case 'urna': this.rect(c, 100, 46, 14, 12, '#e2e8f0'); this.rect(c, 103, 46, 8, 1, '#334155'); this.rect(c, 104, 40 + (f % 12) / 2, 6, 4, '#fff'); break;
        case 'billetera': this.rect(c, 104, 58, 8, 4, '#78350f'); if (f % 12 < 6) this.rect(c, 110, 56, 1, 1, '#fde047'); break;
        case 'flores': for (let i = 0; i < 10; i++) { this.rect(c, 12 + i * 11, 57, 1, 4, '#15803d'); this.rect(c, 11 + i * 11, 55, 3, 2, ['#f43f5e', '#f472b6', '#facc15'][i % 3]); } break;
        case 'gatoArbol': this.animal(c, 'gato', 128, 40, f, 'quieto'); break;
        case 'cajas': this.rect(c, 104, 50, 10, 10, '#b45309'); this.rect(c, 114, 52, 8, 8, '#d97706'); this.rect(c, 106, 44, 8, 6, '#c2410c'); break;
        case 'auto': { const ax = (f * 3) % (PX_W + 40) - 30; this.rect(c, ax, 54, 22, 5, '#dc2626'); this.rect(c, ax + 5, 50, 12, 4, '#ef4444'); this.rect(c, ax + 7, 51, 3, 2, '#bae6fd'); this.rect(c, ax + 3, 59, 4, 3, '#111'); this.rect(c, ax + 15, 59, 4, 3, '#111'); break; }
        case 'torta': this.rect(c, 96, 48, 14, 8, '#f9a8d4'); this.rect(c, 96, 48, 14, 2, '#fff'); this.rect(c, 102, 44, 1, 4, '#60a5fa'); this.rect(c, 102, 42 - (f % 3 === 0 ? 1 : 0), 1, 2, '#fde047'); break;
        case 'cuadro': this.rect(c, 96, 40, 14, 12, '#fff'); this.rect(c, 98, 46, 4, 4, '#f97316'); this.rect(c, 103, 43, 5, 7, '#3b82f6'); break;
        case 'jarron': this.rect(c, 100, 52, 6, 6, '#60a5fa'); this.rect(c, 108, 56, 3, 2, '#60a5fa'); this.rect(c, 98, 57, 2, 1, '#60a5fa'); break;
        case 'semaforo': this.rect(c, 120, 30, 2, 30, '#334155'); this.rect(c, 117, 24, 8, 16, '#111827'); this.rect(c, 119, 26, 4, 3, f % 36 < 18 ? '#ef4444' : '#3f1d1d'); this.rect(c, 119, 34, 4, 3, f % 36 >= 18 ? '#22c55e' : '#14351f'); break;
        case 'arco': for (let i = 0; i < 26; i++) { const a = Math.PI * i / 25, ax = 70 + Math.cos(a) * 20, ay = 58 - Math.sin(a) * 26; this.rect(c, ax, ay, 2, 2, ['#f9a8d4', '#fef3c7', '#f43f5e'][i % 3]); } break;
        case 'globos': for (let i = 0; i < 3; i++) { const gx2 = 30 + i * 8, gy = 14 + i * 3 + Math.round(Math.sin((f + i * 10) / 6) * 2); this.rect(c, gx2, gy, 5, 6, ['#f43f5e', '#60a5fa', '#facc15'][i]); this.rect(c, gx2 + 2, gy + 6, 1, 14, '#cbd5e1'); } break;
        case 'fogata': this.rect(c, 96, 58, 12, 2, '#78350f'); for (let i = 0; i < 4; i++) this.rect(c, 98 + i * 2, 52 + ((f + i) % 3), 2, 6 - ((f + i) % 3), (f + i) % 2 ? '#f97316' : '#fde047'); c.fillStyle = 'rgba(251,146,60,0.12)'; c.beginPath(); c.arc(102, 54, 20 + (f % 3), 0, 7); c.fill(); break;
        case 'ouija': this.rect(c, 84, 50, 24, 8, '#a16207'); this.rect(c, 86, 52, 20, 1, '#422006'); this.rect(c, 86, 55, 20, 1, '#422006'); { const px2 = 88 + Math.round((Math.sin(f / 7) + 1) * 7); this.rect(c, px2, 51, 4, 3, '#fef3c7'); } break;
        case 'muneca': { const gira = f % 120 > 80; this.rect(c, 104, 48, 7, 9, '#be185d'); this.rect(c, 105, 42, 5, 6, '#fde2cf'); this.rect(c, 104, 41, 7, 2, '#7c2d12'); if (gira) { this.rect(c, 106, 44, 1, 1, '#000'); this.rect(c, 108, 44, 1, 1, '#000'); } else this.rect(c, 105, 42, 5, 5, '#7c2d12'); break; }
        case 'cama': this.rect(c, 50, 48, 50, 8, '#e2e8f0'); this.rect(c, 48, 40, 4, 18, '#57534e'); this.rect(c, 98, 44, 4, 14, '#57534e'); this.rect(c, 52, 44, 12, 4, '#f8fafc'); this.rect(c, 56, 40, 6, 5, S.p ? Avatar.look(S.p).piel : '#e0ac69'); this.rect(c, 64, 46, 34, 4, '#6366f1'); break;
        case 'fragmento': { const g = 0.4 + Math.sin(f / 4) * 0.3; c.fillStyle = `rgba(56,189,248,${g * 0.4})`; c.beginPath(); c.arc(104, 54, 10, 0, 7); c.fill(); this.rect(c, 102, 50, 4, 8, '#38bdf8'); this.rect(c, 103, 48, 2, 2, '#7dd3fc'); this.rect(c, 103, 52, 1, 3, '#e0f2fe'); break; }
        case 'cofre': this.rect(c, 96, 50, 16, 10, '#92400e'); this.rect(c, 96, 48 - (f % 30 < 15 ? 0 : 2), 16, 3, '#b45309'); this.rect(c, 103, 52, 2, 3, '#facc15'); this.rect(c, 98, 47, 12, 2, '#fde047'); break;
        case 'mesa': this.rect(c, 72, 48, 20, 3, '#92400e'); this.rect(c, 74, 51, 2, 9, '#78350f'); this.rect(c, 88, 51, 2, 9, '#78350f'); for (let i = 0; i < 4; i++) this.rect(c, 75 + i * 4, 46, 2, 2, i % 2 ? '#111' : '#fff'); break;
      }
    }
  },
  efectos(c, sc, est, f) {
    for (const fx of sc.fx) {
      if (fx === 'lluvia') for (const [x, y, k] of est.particulas) { const yy = (y + f * (5 + k * 3)) % PX_H, xx = (x - f * 1.5) % PX_W; this.rect(c, (xx + PX_W) % PX_W, yy, 1, 3, '#93c5fd'); }
      if (fx === 'nieve') for (const [x, y, k] of est.particulas) { const yy = (y + f * (0.6 + k)) % PX_H, xx = x + Math.sin((f + k * 50) / 8) * 3; this.rect(c, xx, yy, 1 + (k > 0.7 ? 1 : 0), 1 + (k > 0.7 ? 1 : 0), '#f8fafc'); }
      if (fx === 'confeti') for (const [x, y, k, k2] of est.particulas) { const yy = (y + f * (1 + k * 1.5)) % PX_H, xx = x + Math.sin((f + k2 * 40) / 4) * 2; this.rect(c, xx, yy, 2, 1 + (f + Math.floor(k * 9)) % 2, ['#f43f5e', '#facc15', '#22d3ee', '#a3e635', '#c084fc'][Math.floor(k2 * 5)]); }
      if (fx === 'corazones') for (const [x, , k] of est.particulas.slice(0, 8)) { const t = (f * 0.8 + k * 72) % 72, yy = PX_H - t, xx = 40 + x / 2 + Math.sin((f + k * 30) / 5) * 2; this.corazon(c, xx, yy); }
      if (fx === 'notas') for (const [x, , k] of est.particulas.slice(0, 7)) { const t = (f + k * 60) % 60, yy = 50 - t * 0.8, xx = 30 + (x % 100) + Math.sin((f + k * 40) / 4) * 3; this.rect(c, xx, yy, 2, 2, '#fde047'); this.rect(c, xx + 1, yy - 4, 1, 4, '#fde047'); this.rect(c, xx + 2, yy - 4, 2, 1, '#fde047'); }
      if (fx === 'fugaces') { const t = f % 30; if (t < 10) for (let i = 0; i < 8; i++) this.rect(c, 40 + t * 6 - i * 2, 6 + t * 2 - i, 1, 1, i ? 'rgba(255,255,255,0.6)' : '#fff'); const t2 = (f + 15) % 45; if (t2 < 9) for (let i = 0; i < 6; i++) this.rect(c, 100 + t2 * 5 - i * 2, 3 + t2 * 2 - i, 1, 1, '#fde68a'); }
      if (fx === 'focos') { const a = Math.sin(f / 5); c.fillStyle = 'rgba(253,224,71,0.18)'; c.beginPath(); c.moveTo(30, 0); c.lineTo(50 + a * 30, 60); c.lineTo(70 + a * 30, 60); c.closePath(); c.fill(); c.fillStyle = 'rgba(244,114,182,0.18)'; c.beginPath(); c.moveTo(130, 0); c.lineTo(90 - a * 30, 60); c.lineTo(110 - a * 30, 60); c.closePath(); c.fill(); }
      if (fx === 'humo') for (let i = 0; i < 5; i++) { const t = (f + i * 7) % 35; this.rect(c, 100 - t / 3 + Math.sin((f + i * 9) / 4) * 2, 42 - t, 2 + Math.floor(t / 10), 2 + Math.floor(t / 10), `rgba(203,213,225,${0.8 - t / 45})`); }
      if (fx === 'billetes') for (const [x, y, k] of est.particulas.slice(0, 12)) { const yy = (y + f * (0.8 + k)) % PX_H; this.rect(c, x + Math.sin((f + k * 30) / 5) * 3, yy, 4, 2, '#4ade80'); this.rect(c, x + 1 + Math.sin((f + k * 30) / 5) * 3, yy, 1, 1, '#166534'); }
      if (fx === 'brillo') for (const [x, y, k] of est.particulas.slice(0, 10)) if ((f + Math.floor(k * 20)) % 12 < 3) { this.rect(c, x, y % 50, 1, 3, '#fef08a'); this.rect(c, x - 1, (y % 50) + 1, 3, 1, '#fef08a'); }
      if (fx === 'zzz') { const t = f % 36; this.rect(c, 112 + t / 4, 30 - t / 2, 3, 1, '#64748b'); this.rect(c, 114 + t / 4, 31 - t / 2, 1, 1, '#64748b'); this.rect(c, 112 + t / 4, 32 - t / 2, 3, 1, '#64748b'); }
      if (fx === 'agua') { const nivel = 64 - Math.min(8, f / 12); for (let y = nivel; y < PX_H; y++) this.rect(c, 0, y, PX_W, 1, (y + Math.floor(f / 2)) % 3 ? 'rgba(37,99,235,0.7)' : 'rgba(96,165,250,0.7)'); }
      if (fx === 'rayos') { if (f % 8 < 4) { this.rect(c, 72, 26, 2, 2, '#ef4444'); this.rect(c, 76, 24, 1, 3, '#ef4444'); this.rect(c, 70, 23, 1, 2, '#ef4444'); } }
      if (fx === 'avion') { const ax = PX_W - (f * 2) % (PX_W + 30); this.rect(c, ax, 12, 10, 2, '#f8fafc'); this.rect(c, ax + 3, 10, 3, 6, '#e2e8f0'); for (let i = 1; i < 8; i++) this.rect(c, ax + 10 + i * 3, 13, 2, 1, 'rgba(255,255,255,0.5)'); }
      if (fx === 'petalos') for (const [x, y, k] of est.particulas.slice(0, 18)) { const yy = (y + f * (0.6 + k * 0.6)) % PX_H, xx = x + Math.sin((f + k * 40) / 5) * 4; this.rect(c, xx, yy, 2, 1, k > 0.5 ? '#f9a8d4' : '#fff1f2'); }
      if (fx === 'birretes') for (let i = 0; i < 5; i++) { const t = (f + i * 9) % 40, h = t < 20 ? t : 40 - t, bx = 40 + i * 18 + Math.round(Math.sin((f + i) / 5) * 2), by = 40 - h * 1.6; this.rect(c, bx, by, 6, 1, '#111827'); this.rect(c, bx + 1, by + 1, 4, 2, '#1f2937'); this.rect(c, bx + 5, by + 1, 1, 2, '#facc15'); }
      if (fx === 'fuegos') for (let i = 0; i < 3; i++) { const per = 36, t = (f + i * 12) % per, cx = 30 + i * 50 + (i * 17 % 20), cy = 14 + (i % 2) * 8; const col = ['#f43f5e', '#facc15', '#38bdf8'][i]; if (t < 10) this.rect(c, cx, 60 - t * 4.6, 1, 3, '#fde68a'); else if (t < 26) { const rr = (t - 10) * 1.2; for (let a = 0; a < 10; a++) { const an = a / 10 * Math.PI * 2; this.rect(c, cx + Math.cos(an) * rr, cy + Math.sin(an) * rr + (t - 10) * 0.2, 1, 1, t > 21 && a % 2 ? '#fff' : col); } } }
      if (fx === 'ovni') { const ox = sc.fx.includes('haz') ? 61 : 60 + Math.round(Math.sin(f / 20) * 30), oy = 12 + Math.round(Math.sin(f / 7) * 2); this.rect(c, ox, oy + 3, 22, 3, '#94a3b8'); this.rect(c, ox + 3, oy + 6, 16, 2, '#64748b'); this.rect(c, ox + 6, oy, 10, 3, '#a5f3fc'); for (let i = 0; i < 4; i++) this.rect(c, ox + 3 + i * 5, oy + 4, 2, 1, (f + i) % 4 < 2 ? '#fde047' : '#ef4444'); if (!sc.fx.includes('haz') && f % 60 < 20) { c.fillStyle = 'rgba(165,243,252,0.18)'; c.beginPath(); c.moveTo(ox + 6, oy + 8); c.lineTo(ox - 6, 62); c.lineTo(ox + 28, 62); c.lineTo(ox + 16, oy + 8); c.fill(); } }
      if (fx === 'haz') { c.fillStyle = `rgba(165,243,252,${0.2 + (f % 6) / 40})`; c.beginPath(); c.moveTo(66, 20); c.lineTo(56, 64); c.lineTo(88, 64); c.lineTo(78, 20); c.fill(); }
      if (fx === 'burbujas') for (const [x, , k] of est.particulas.slice(0, 10)) { const t = (f * 0.7 + k * 70) % 70, yy = PX_H - t; c.strokeStyle = 'rgba(191,219,254,0.9)'; c.strokeRect(Math.round(x) + 0.5, Math.round(yy) + 0.5, 3, 3); }
    }
  },
  iglesia(c, f) {
    this.rect(c, 104, 26, 40, 34, '#f1f5f9'); for (let i = 0; i < 22; i++) this.rect(c, 102 + i, 26 - i * 0.6, 44 - i * 2, 1, '#b91c1c');
    this.rect(c, 120, 6, 8, 20, '#e2e8f0'); this.rect(c, 123, 0, 2, 7, '#facc15'); this.rect(c, 121, 2, 6, 2, '#facc15');
    const b = Math.round(Math.sin(f / 3) * 2); this.rect(c, 122 + b, 14, 4, 4, '#ca8a04'); this.rect(c, 123 + b, 18, 2, 1, '#a16207');
    this.rect(c, 118, 44, 12, 16, '#7c2d12'); this.rect(c, 123, 44, 1, 16, '#431407'); this.rect(c, 108, 34, 6, 8, '#93c5fd'); this.rect(c, 134, 34, 6, 8, '#93c5fd');
  },
  cementerio(c, f) {
    this.rect(c, 0, 60, PX_W, 12, '#1c2a24');
    for (const [x, h, cruz] of [[10, 10, 0], [30, 8, 1], [100, 11, 0], [118, 9, 1], [140, 10, 0], [56, 7, 0]]) {
      if (cruz) { this.rect(c, x + 2, 60 - h - 4, 2, h + 4, '#9ca3af'); this.rect(c, x, 60 - h - 1, 6, 2, '#9ca3af'); }
      else { this.rect(c, x, 60 - h, 8, h, '#6b7280'); this.rect(c, x + 1, 60 - h - 1, 6, 1, '#6b7280'); this.rect(c, x + 2, 60 - h + 3, 4, 1, '#4b5563'); }
    }
    this.rect(c, 84, 36, 2, 24, '#292524'); this.rect(c, 80, 40, 5, 1, '#292524'); this.rect(c, 85, 44, 6, 1, '#292524'); this.rect(c, 78, 37, 2, 3, '#292524');
  },
  casona(c, f) {
    this.rect(c, 92, 22, 52, 38, '#1c1917'); for (let i = 0; i < 16; i++) this.rect(c, 90 + i, 22 - i, 56 - i * 2, 1, '#0c0a09'); this.rect(c, 132, 4, 6, 14, '#0c0a09');
    const luz = (f % 50 < 3 || (f % 50 > 6 && f % 50 < 8)) ? '#fde68a' : '#3f3a2a';
    this.rect(c, 100, 30, 8, 8, luz); this.rect(c, 126, 30, 8, 8, '#292524'); this.rect(c, 113, 44, 10, 16, '#0c0a09'); this.rect(c, 100, 46, 8, 8, '#292524');
    if (f % 90 > 60 && f % 90 < 75) { this.rect(c, 128, 32, 2, 2, '#fef2f2'); this.rect(c, 131, 32, 2, 2, '#fef2f2'); }
  },
  /* ---------- Escena del hogar (cabecera del juego) ---------- */
  hogarEscena(p) {
    const et = Escena.etapa(p), apoc = typeof Apocalipsis !== 'undefined' && Apocalipsis.activo();
    const fam = ['yo>'];
    const pa = typeof pareja === 'function' && pareja(); if (pa && !p.carcel) fam.push('pareja>');
    const hs = (typeof hijos === 'function' ? hijos() : []).filter(h => h.vivo !== false && h.edad < 18 && h.viveCon !== 'otro').slice(0, 2);
    const mas = (p.mascotas || []).filter(m => m.vivo !== false).slice(0, 2);
    const sc = { hogar: true, tipo: Escena.casa(p), et, apoc, carcel: !!p.carcel, est: Escena.estacion(), fel: p.st.felicidad, vivo: p.vivo,
      actores: p.carcel || !p.vivo ? [] : fam, hijos: hs, mascotas: mas.map(m => /gato/i.test(m.t || '') ? 'gato' : 'perro'), fx: [], props: [], sem: (p.id || '').length * 97 + S.anio };
    sc.noche = et === 'fin'; sc.lugar = 'hogar';
    if (p.st.felicidad < 20 && p.vivo) sc.fx.push('lluvia'); else if (sc.est === 'invierno' && !apoc) sc.fx.push('nieve'); else if (sc.est === 'otono' && !apoc) sc.fx.push('hojas');
    sc.clave = [sc.tipo, et, apoc, sc.carcel, sc.est, sc.fx.join(), fam.length, hs.length, sc.mascotas.join(), p.vivo, p.edad >= 60, p.edad >= 13].join('|');
    return sc;
  },
  hogarCuadro(c, sc, est, f) {
    const W = PX_W, S0 = 44, pal = sc.apoc ? ['#57534e', '#78716c', '#a8a29e', '#d6d3d1'] : sc.carcel ? ['#475569', '#64748b', '#94a3b8', '#cbd5e1'] : sc.fx.includes('lluvia') ? PX_CIELOS.tormenta : sc.noche ? PX_CIELOS.noche : sc.et === 'vejez' ? PX_CIELOS.tarde : PX_CIELOS.dia;
    pal.forEach((col, i) => this.rect(c, 0, i * 9, W, 9, col));
    if (sc.noche) { for (const [x, y, k] of est.estrellas) if ((f + k * 20) % 24 > 3) this.rect(c, x, y % 30, 1, 1, '#e0e7ff'); this.disco(c, 24, 9, 4, '#f1f5f9'); this.disco(c, 26, 8, 3, pal[0]); }
    else if (!sc.fx.includes('lluvia') && !sc.apoc) { const sx = sc.et === 'vejez' ? 20 : 26, sy = sc.et === 'vejez' ? 20 : 9; if ((f >> 2) % 2) this.disco(c, sx, sy, 7, 'rgba(253,224,71,.25)'); this.disco(c, sx, sy, 5, sc.et === 'vejez' ? '#fb923c' : '#fde047'); }
    // Nubes que viajan
    const nubes = sc.fel < 30 ? 4 : sc.fel < 60 ? 2 : 1, nc = sc.fel < 30 ? '#cbd5e1' : '#fff';
    for (let i = 0; i < nubes; i++) { const x = ((f * (0.15 + i * 0.05) + i * 55) % (W + 30)) - 20, y = 5 + (i % 2) * 6; this.rect(c, x, y + 2, 16, 3, nc); this.rect(c, x + 3, y, 8, 3, nc); }
    // Pájaros
    if (!sc.noche && sc.fel >= 40 && sc.est !== 'invierno' && !sc.apoc) for (let i = 0; i < 2; i++) { const x = ((f * 0.8 + i * 70) % (W + 20)) - 10, y = 12 + i * 4, a = (f >> 2) % 2; this.rect(c, x, y + a, 2, 1, '#334155'); this.rect(c, x + 2, y + 1 - a, 2, 1, '#334155'); }
    // Colinas en capas
    for (let x = 0; x < W; x++) { const h = 8 + Math.sin(x / 11 + est.colinas[0]) * 3 + Math.sin(x / 4 + est.colinas[1]); this.rect(c, x, S0 - 6 - h, 1, h + 6, sc.noche ? '#1b2145' : sc.apoc ? '#57534e' : '#8aa0c8'); }
    const suelo = sc.apoc ? '#57534e' : this.suelo(sc, 1);
    this.rect(c, 0, S0, W, 4, suelo); this.rect(c, 0, S0, W, 1, this.osc(sc.apoc ? '#78716c' : ({ invierno: '#f1f5f9', otono: '#b8893a', primavera: '#6fd06a', verano: '#4fb85a' }[sc.est] || '#4fb85a'), 1));
    if (sc.tipo !== 'carcel' && sc.tipo !== 'torre' && sc.tipo !== 'alquiler') this.arbol(c, 14, S0, sc, f);
    this.casaPx(c, sc, f, 96, S0);
    // Humo de chimenea
    if (['padres', 'cabana', 'mansion', 'vinedo', 'piscina'].includes(sc.tipo) && !sc.apoc) for (let i = 0; i < 4; i++) { const t = (f + i * 8) % 32; this.rect(c, 132 - t / 5, 10 - t / 2 + 6, 2, 2, `rgba(226,232,240,${0.7 - t / 46})`); }
    // La familia pasea frente a la casa; las mascotas los siguen
    const gente = est.gente || [];
    gente.forEach((g, i) => { const rango = 62, t = (f * 0.6 + i * 14) % (rango * 2), x = 22 + (t < rango ? t : rango * 2 - t) - i * 6; this.persona(c, g.r, x, S0, f, 'camina', g.ropa); });
    (sc.hijos || []).forEach((h, i) => { const t = (f * 0.9 + 30 + i * 20) % 100, x = 26 + (t < 50 ? t : 100 - t); this.persona(c, h, x, S0, f, i % 2 ? 'salta' : 'camina'); });
    (sc.mascotas || []).forEach((m, i) => { const t = (f * 0.6 + 40 + i * 10) % 124, x = 16 + (t < 62 ? t : 124 - t) - 12; this.animal(c, m, x, S0, f, 'camina'); });
    if (!sc.vivo) { this.rect(c, 50, S0 - 10, 8, 10, '#9ca3af'); this.rect(c, 51, S0 - 11, 6, 1, '#9ca3af'); this.rect(c, 53, S0 - 8, 2, 4, '#4b5563'); this.rect(c, 52, S0 - 7, 4, 1, '#4b5563'); for (let i = 0; i < 5; i++) this.rect(c, 46 + i * 4, S0 - 1, 1, 1, ['#f43f5e', '#facc15', '#f9a8d4'][i % 3]); }
    // Clima
    for (const fx of sc.fx) {
      if (fx === 'lluvia') for (const [x, y, k] of est.particulas) this.rect(c, (x - f * 1.5 % W + W) % W, (y + f * (5 + k * 3)) % 48, 1, 3, '#93c5fd');
      if (fx === 'nieve') for (const [x, y, k] of est.particulas) this.rect(c, x + Math.sin((f + k * 50) / 8) * 3, (y + f * (0.5 + k)) % 48, 1, 1, '#f8fafc');
      if (fx === 'hojas') for (const [x, y, k] of est.particulas.slice(0, 10)) this.rect(c, x + Math.sin((f + k * 40) / 6) * 5, (y + f * (0.4 + k * 0.4)) % 48, 2, 1, k > 0.5 ? '#f97316' : '#facc15');
    }
    if (sc.apoc) for (const [x, y, k] of est.particulas.slice(0, 16)) this.rect(c, x + f * 0.3 % W, (y + f * 0.4) % 48, 1, 1, '#d6d3d1');
    if (sc.noche || sc.carcel) { c.fillStyle = 'rgba(8,10,30,.25)'; c.fillRect(0, 0, W, 48); }
  },
  casaPx(c, sc, f, x, y) {
    const R = (a, b, w, h, col) => this.rect(c, x + a, y - b, w, h, col);
    const luz = sc.noche || sc.fel < 50, win = k => (k + Math.floor(f / 40)) % 3 === 0 && luz ? '#fde68a' : '#93c5fd';
    const techo = (a, b, w, alto, col) => { for (let i = 0; i < alto; i++) R(a + i, b + i, w - i * 2, 1, col); };
    switch (sc.tipo) {
      case 'calle': R(-6, 22, 58, 2, '#94a3b8'); R(-2, 20, 3, 20, '#64748b'); R(44, 20, 3, 20, '#64748b'); R(6, 4, 22, 4, '#a16207'); R(10, 7, 10, 3, '#78350f'); break;
      case 'carcel': R(-10, 26, 64, 26, '#78716c'); R(-10, 28, 64, 2, '#57534e'); for (let i = 0; i < 12; i++) R(-6 + i * 5, 22, 1, 18, '#292524'); R(-14, 34, 4, 34, '#57534e'); R(-14, 36, 1, 2, f % 20 < 10 ? '#ef4444' : '#7f1d1d'); break;
      case 'alquiler': case 'torre': { const alto = sc.tipo === 'torre' ? 40 : 30, ancho = sc.tipo === 'torre' ? 30 : 40; R(4, alto, ancho, alto, sc.tipo === 'torre' ? '#334155' : '#cbd5e1'); if (sc.tipo === 'torre') R(2, alto + 2, ancho + 4, 2, '#fbbf24'); for (let i = 0; i < ancho / 6 - 1; i++) for (let j = 0; j < alto / 6 - 1; j++) R(8 + i * 6, alto - 4 - j * 6, 3, 3, win(i + j * 2)); R(4 + ancho / 2 - 2, 6, 5, 6, '#475569'); break; }
      case 'cabana': techo(-4, 26, 50, 10, '#7c2d12'); R(0, 16, 42, 16, '#a16207'); for (let j = 0; j < 4; j++) R(0, 16 - j * 4, 42, 1, '#854d0e'); R(18, 9, 6, 9, '#422006'); R(6, 12, 6, 5, win(1)); R(30, 12, 6, 5, win(2)); R(34, 30, 4, 8, '#57534e'); break;
      case 'mansion': techo(-6, 32, 64, 10, '#475569'); R(-4, 22, 60, 22, '#f8fafc'); for (let i = 0; i < 5; i++) R(0 + i * 12, 22, 2, 22, '#e2e8f0'); for (let i = 0; i < 4; i++) { R(4 + i * 12, 18, 6, 6, win(i)); R(4 + i * 12, 9, 6, 6, win(i + 1)); } R(22, 8, 8, 8, '#78350f'); R(34, 36, 4, 8, '#64748b'); break;
      case 'castillo': for (const [a, h, w] of [[-8, 30, 16], [10, 40, 20], [32, 30, 16]]) { R(a, h, w, h, '#a8a29e'); for (let k = 0; k < w; k += 4) R(a + k, h + 2, 2, 2, '#a8a29e'); R(a + w / 2 - 2, h - 8, 4, 5, win(a)); } R(16, 12, 8, 12, '#57534e'); R(19, 46, 1, 8, '#57534e'); R(20, 46, 6, 4, f % 16 < 8 ? '#dc2626' : '#b91c1c'); break;
      case 'villa': R(-20, 1, 80, 2, '#38bdf8'); for (let i = 0; i < 80; i += 4) R(-20 + i + (f % 4), 1, 2, 1, '#e0f2fe'); R(-2, 20, 52, 18, '#fff7ed'); R(-4, 22, 56, 2, '#ea580c'); for (let i = 0; i < 4; i++) R(2 + i * 12, 16, 7, 6, win(i)); R(46, 30, 2, 14, '#a16207'); R(40, 32, 14, 3, '#16a34a'); break;
      case 'piscina': techo(-4, 30, 52, 10, '#b91c1c'); R(0, 20, 44, 20, '#fef3c7'); R(6, 15, 7, 6, win(1)); R(30, 15, 7, 6, win(2)); R(18, 10, 8, 10, '#78350f'); R(-30, 2, 26, 3, '#38bdf8'); R(-28 + (f % 20), 2, 3, 1, '#e0f2fe'); break;
      case 'vinedo': techo(-4, 28, 52, 9, '#9a3412'); R(0, 19, 44, 19, '#fed7aa'); R(6, 14, 7, 6, win(1)); R(30, 14, 7, 6, win(2)); R(18, 10, 8, 10, '#78350f'); for (let i = 0; i < 4; i++) { R(-36 + i * 8, 8, 1, 8, '#78350f'); R(-38 + i * 8, 10, 5, 3, '#15803d'); R(-37 + i * 8, 7, 2, 2, '#7e22ce'); } break;
      default: techo(-4, 28, 50, 10, '#dc2626'); R(0, 18, 42, 18, '#fef9c3'); R(6, 13, 7, 6, win(1)); R(29, 13, 7, 6, win(2)); R(18, 10, 7, 10, '#92400e'); R(23, 5, 1, 1, '#facc15'); R(32, 30, 4, 7, '#57534e');
    }
  },
  /* Efectos que brillan por encima de la oscuridad */
  postfx(c, sc, est, f) {
    const fx = sc.fx;
    if (fx.includes('ojos')) for (const [x, y, k] of est.particulas.slice(0, 4)) { const t = (f + Math.floor(k * 60)) % 60; if (t < 44 && !(t > 20 && t < 23)) { const ex = Math.round(x % 150) + 4, ey = 24 + Math.round(y % 26); this.rect(c, ex, ey, 1, 1, '#fde047'); this.rect(c, ex + 3, ey, 1, 1, '#fde047'); } }
    if (fx.includes('sombra')) { const a = Math.min(0.85, (f % 140) / 90); c.fillStyle = `rgba(0,0,0,${a})`; const sx = 128; if (a > 0.3) { c.fillStyle = `rgba(30,0,0,${a * 0.3})`; c.fillRect(sx - 6, 20, 25, 42); c.fillStyle = `rgba(0,0,0,${a})`; } c.fillRect(sx, 22, 9, 8); c.fillRect(sx - 2, 30, 13, 30); c.fillRect(sx - 4, 32, 2, 16); c.fillRect(sx + 11, 32, 2, 16); if (a > 0.5) { this.rect(c, sx + 2, 25, 1, 1, '#ef4444'); this.rect(c, sx + 6, 25, 1, 1, '#ef4444'); } }
    if (fx.includes('fantasma')) { const fy = 26 + Math.round(Math.sin(f / 6) * 3), fxx = 110 + Math.round(Math.sin(f / 15) * 8); c.fillStyle = 'rgba(226,232,240,0.55)'; c.fillRect(fxx, fy, 10, 12); c.fillRect(fxx + 1, fy - 2, 8, 2); for (let i = 0; i < 5; i++) c.fillRect(fxx + i * 2, fy + 12 + ((i + (f >> 2)) % 2), 1, 2); this.rect(c, fxx + 2, fy + 3, 2, 2, '#1e293b'); this.rect(c, fxx + 6, fy + 3, 2, 2, '#1e293b'); this.rect(c, fxx + 4, fy + 7, 2, 2, '#1e293b'); }
    if (fx.includes('parpadeo') && (f % 47 < 2 || f % 83 === 5)) { c.fillStyle = 'rgba(0,0,0,0.7)'; c.fillRect(-4, -4, PX_W + 8, PX_H + 8); }
    if (fx.includes('niebla')) for (let i = 0; i < 4; i++) { const x = ((f * (0.4 + i * 0.15) + i * 50) % (PX_W + 60)) - 60; c.fillStyle = 'rgba(203,213,225,0.13)'; c.fillRect(x, 50 + i * 4, 60, 4); c.fillRect(x + 8, 48 + i * 4, 40, 2); }
  },
  corazon(c, x, y) { const col = '#f43f5e'; this.rect(c, x, y, 2, 2, col); this.rect(c, x + 3, y, 2, 2, col); this.rect(c, x, y + 1, 5, 2, col); this.rect(c, x + 1, y + 3, 3, 1, col); this.rect(c, x + 2, y + 4, 1, 1, col); },
};

/* Engancha las escenas a la ventana del evento */
(() => {
  const mostrar = Modal.mostrar.bind(Modal);
  Modal.mostrar = cfg => {
    if (Pixel.evento && !cfg.espera && !cfg.pixel && cfg.opciones && cfg.clase !== 'terror' && Pixel.activo()) { cfg.pixel = Pixel.escena(Pixel.evento, cfg.ic); Pixel.evento = null; }
    else if (cfg.clase === 'celebra' && !cfg.pixel) cfg.pixel = Pixel.momento(cfg.ic);
    return mostrar(cfg);
  };
  const pintar = Modal.pintar.bind(Modal);
  Modal.pintar = cfg => {
    pintar(cfg);
    if (cfg.pixel && !cfg.espera) {
      const m = $('#modal'), ic = m.querySelector('.m-ic');
      const marco = document.createElement('div'); marco.className = 'pixel-marco';
      if (ic) ic.replaceWith(marco); else m.prepend(marco);
      Pixel.montar(marco, cfg.pixel);
      const chip = document.createElement('span'); chip.className = 'pixel-ic'; chip.textContent = cfg.ic || ''; marco.append(chip);
    }
  };
})();
