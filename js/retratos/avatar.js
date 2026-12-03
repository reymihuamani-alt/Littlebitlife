'use strict';
/* =========================================================
   RETRATOS: cada persona tiene un retrato a color generado
   a partir de sus rasgos fijos (piel, pelo, ojos, lentes,
   barba) y de su estado: apariencia, edad, ánimo y salud.
   La apariencia se nota en el dibujo (piel, simetría, ojos,
   peinado cuidado o desordenado) sin caricaturizar a nadie.
   ========================================================= */
const PIELES = ['#f7dcc8', '#efc6a6', '#e2ad86', '#cf9268', '#b47552', '#8c5a3c', '#65402a'];
const PELOS = ['#1c1714', '#2e1f16', '#4a2f1d', '#6b4426', '#8f5f30', '#b9874f', '#d9b56e', '#9c3f22'];
const OJOS = ['#4a2e1a', '#5d3b1f', '#2f2219', '#4e7a2e', '#3c6fa8', '#6c8aa0', '#7a5c33'];
const ROPA = ['#6366f1', '#0ea5e9', '#10b981', '#f59e0b', '#ef4444', '#ec4899', '#8b5cf6', '#14b8a6', '#64748b', '#f97316'];
const FONDOS = ['#e0e7ff', '#dbeafe', '#dcfce7', '#fef3c7', '#fce7f3', '#ede9fe', '#ccfbf1', '#ffe4e6', '#e2e8f0', '#fae8ff'];
const ESTILOS = { M: ['corto', 'corto', 'despeinado', 'flequillo', 'lado', 'rizado', 'largo', 'rapado'], F: ['largo', 'largo', 'ondulado', 'bob', 'coleta', 'moño', 'rizado', 'flequilloLargo'] };
const PIELES_PAIS = { 'Perú': [2, 3, 4, 5], 'México': [1, 2, 3, 4, 5], 'Colombia': [1, 2, 3, 4, 5, 6], 'Argentina': [0, 1, 2, 3], 'Chile': [1, 2, 3, 4], 'España': [0, 1, 2, 3], 'Estados Unidos': [0, 1, 2, 3, 4, 5, 6], 'Reino Unido': [0, 0, 1, 2, 5, 6] };

/* Dibujos a mano de la población (adolescentes y adultos), con su nivel de apariencia aproximado */
const DIBUJOS = {
  M: [['m_a1', 96, [38.2,38.2,66.3,38.2,52.2,60.1,2.25,1]], ['m_a2', 86, [38.2,55.1,61.8,55.1,50.6,73.6,2.25,1]], ['m_a3', 74, [38.2,56.2,64.6,56.2,50.6,77.6,2.25,1]], ['m_a4', 60, [32.6,56.2,64.6,56.2,50.6,79.2,2.53,0]], ['m_a5', 45, [35.4,56.2,61.8,56.2,49.4,77.6,2.53,0]], ['m_a6', 30, [32.6,57.9,61.8,57.9,46.6,77.6,2.53,0]], ['m_b1', 12, [26.9,49.4,56.2,47.8,44.9,73.1,2.81,0]], ['m_b2', 25, [40.4,50.6,69.1,50.6,55.1,74.8,3.38,0]], ['m_b3', 40, [41.0,50.6,67.4,50.6,56.2,78.7,2.81,0]], ['m_b4', 55, [26.9,50.6,55.1,50.6,42.1,74.8,2.81,0]], ['m_b5', 70, [38.2,47.8,66.3,47.8,52.2,72.5,2.53,1]], ['m_b6', 84, [49.4,47.8,77.6,47.8,63.5,74.8,2.53,1]], ['m_b7', 97, [38.2,59.0,61.8,59.0,49.4,78.1,2.25,1]]],
  F: [['f_a1', 96, [30.9,33.7,64.6,33.7,46.6,59.0,2.53,0]], ['f_a2', 86, [38.2,51.7,61.8,51.7,49.4,70.2,2.25,0]], ['f_a3', 74, [39.3,44.9,63.5,44.9,50.6,64.1,2.25,0]], ['f_a4', 60, [38.2,55.1,63.5,55.1,50.6,75.3,2.25,0]], ['f_a5', 45, [38.2,55.1,67.4,55.1,53.4,78.7,2.53,0]], ['f_b1', 12, [35.4,57.9,62.9,54.5,46.6,87.1,2.25,0]], ['f_b2', 25, [32.6,50.6,64.6,50.6,47.8,83.2,2.81,0]], ['f_b3', 40, [30.9,47.8,63.5,47.2,47.8,80.4,2.53,0]], ['f_b4', 55, [33.7,43.8,63.5,43.8,47.8,71.9,2.53,0]], ['f_b5', 70, [25.2,43.8,55.1,42.1,39.3,69.7,2.53,0]], ['f_b6', 84, [33.7,44.4,69.1,43.8,52.2,71.4,2.53,0]], ['f_b7', 97, [35.4,39.3,56.2,38.8,46.6,61.2,1.97,0]]],
};

/* Bocetos de trazo suelto: se usan menos que los dibujos limpios */
/* Dibujos con el pelo entintado en negro: sus mechones se suavizan para que los reflejos no parezcan manchas */
const TINTA = ['m_a1', 'm_b7'];
const BOCETOS = ['f_b1', 'f_b2', 'f_b3', 'f_b4', 'f_b5', 'f_b6'];

/* Generador pseudoaleatorio con semilla: el mismo id siempre da el mismo retrato */
function semilla(str) { let h = 1779033703 ^ str.length; for (let i = 0; i < str.length; i++) { h = Math.imul(h ^ str.charCodeAt(i), 3432918353); h = h << 13 | h >>> 19; } return () => { h = Math.imul(h ^ h >>> 16, 2246822507); h = Math.imul(h ^ h >>> 13, 3266489909); h ^= h >>> 16; return (h >>> 0) / 4294967296; }; }

const Avatar = {
  /* Expresión según el ánimo: feliz, neutral, triste, enojado o llora (se puede forzar con r._expr) */
  expresion(r, st) {
    if (r._expr) return r._expr;
    const animo = (st.felicidad ?? 60) - 50, estres = st.estres ?? 20;
    if (animo < -32) return 'llora';
    if (estres > 78 && animo < 5) return 'enojado';
    if (animo < -15) return 'triste';
    if (animo > 18) return 'feliz';
    return 'neutral';
  },
  /* Rasgos fijos de una persona (se crean una vez) */
  look(r) {
    if (r.look) return r.look;
    if (!r.id) r.id = uid();
    const rnd = semilla(String(r.id || (r.nombre + r.apellido + (r.edad || 0))));
    const pick = a => a[Math.floor(rnd() * a.length)];
    const paisN = (S && S.p && S.p.pais) || 'Perú';
    const g = r.genero === 'F' ? 'F' : 'M';
    r.look = {
      piel: PIELES[pick(PIELES_PAIS[paisN] || [1, 2, 3, 4])], pelo: rnd() < 0.75 ? pick(PELOS.slice(0, 4)) : pick(PELOS), ojos: pick(OJOS),
      estilo: pick(ESTILOS[g]), ropa: pick(ROPA), fondo: pick(FONDOS), lentes: rnd() < 0.16, barba: g === 'M' && rnd() < 0.4 ? pick(['barba', 'bigote', 'candado', 'sombra']) : null,
      calvo: g === 'M' && rnd() < 0.35, pecas: rnd() < 0.12, lunar: rnd() < 0.2, sem: Math.floor(rnd() * 1e6),
    };
    return r.look;
  },
  /* Hijos: mezclan rasgos de ambos padres */
  heredar(h, a, b) {
    const la = a ? this.look(a) : null, lb = b ? this.look(b) : null, rnd = semilla(String(h.id));
    const de = k => { const opts = [la && la[k], lb && lb[k]].filter(Boolean); return opts.length ? opts[Math.floor(rnd() * opts.length)] : undefined; };
    const base = this.look(h);
    for (const k of ['piel', 'pelo', 'ojos']) { const v = de(k); if (v) base[k] = v; }
    return base;
  },
  /* Elige un dibujo de la población cercano a su apariencia (siempre el mismo para la misma persona y nivel) */
  dibujo(L, F, apa) {
    const lista = DIBUJOS[F ? 'F' : 'M'];
    const orden = lista.map(d => [d, Math.abs(d[1] - apa)]).sort((a, b) => a[1] - b[1]);
    const cerca = orden.filter(x => x[1] <= 12).map(x => x[0]);
    const ops = cerca.length ? cerca : orden.slice(0, 2).map(x => x[0]);
    // Los dibujos más limpios salen más seguido que los bocetos
    const peso = x => (BOCETOS.includes(x[0]) ? 1 : 4);
    let t = (L.sem % 997) / 997 * ops.reduce((a, x) => a + peso(x), 0);
    for (const x of ops) { t -= peso(x); if (t < 0) return x; }
    return ops[0];
  },
  /* Retrato dibujado a mano: el dibujo pone las líneas y aquí se le da vida con
     color, volumen, brillo en los ojos, rubor, labios y detalles de cada persona */
  svgDibujo(r, L, tam, apa, edad, F, esJ, st) {
    const [d, , pt] = this.dibujo(L, F, apa), id = `c${L.sem}`, rnd = semilla(String(L.sem) + d);
    const [oix, oiy, odx, ody, bx, by, ir, tapados] = pt;
    const dist = odx - oix, animo = (st.felicidad ?? 60) - 50, salud = st.salud ?? 70, estres = st.estres ?? 20;
    const caja = 'x="-4" y="-2" width="108" height="108"';
    const capa = (suf, color, op = 1) => `<mask id="${suf}${id}"><image href="retratos/${d}_${suf}.png" ${caja}/></mask><rect width="100" height="100" fill="${color}" mask="url(#${suf}${id})"${op < 1 ? ` opacity="${op}"` : ''}/>`;
    // Colores de esta persona según su estado
    let piel = L.piel;
    if (salud < 35) piel = this.mezcla(piel, '#a3b18a', 0.22); else if (apa < 35) piel = this.mezcla(piel, '#9ca3af', 0.12);
    if (edad >= 65) piel = this.mezcla(piel, '#c8b4a4', Math.min(0.22, (edad - 60) / 110));
    const pelo = edad >= 76 ? this.mezcla(L.pelo, '#eeeae6', 0.9) : edad >= 66 ? this.mezcla(L.pelo, '#d6d3d1', 0.72) : edad >= 58 ? this.mezcla(L.pelo, '#b5b0ab', 0.58) : edad >= 52 ? this.mezcla(L.pelo, '#a8a29e', 0.45) : edad >= 45 && !F ? this.mezcla(L.pelo, '#a8a29e', 0.25) : L.pelo;
    const linea = this.mezcla(edad >= 66 ? '#6b625b' : L.pelo, '#0b0806', edad >= 66 ? 0.7 : 0.82);
    const ex = this.expresion(r, st), arruga = this.mezcla(piel, '#3b1d10', 0.55);
    const peloRelleno = this.mezcla(pelo, '#ffffff', 0.16);
    const fondo = animo < -25 ? this.mezcla(L.fondo, '#94a3b8', 0.35) : L.fondo;
    const p = [];
    // Fondo con luz suave
    p.push(`<radialGradient id="f${id}" cx="35%" cy="30%" r="80%"><stop offset="0%" stop-color="#fff" stop-opacity="0.65"/><stop offset="60%" stop-color="#fff" stop-opacity="0"/></radialGradient>`);
    p.push(`<circle cx="50" cy="50" r="50" fill="${fondo}"/><circle cx="50" cy="50" r="50" fill="url(#f${id})"/>`);
    // Ropa (con su propio volumen) y piel con sombras
    p.push(`<path d="M0,104 Q2,92 30,89 L70,89 Q98,92 100,104 Z" fill="${L.ropa}"/>`);
    p.push(capa('r', L.ropa));
    p.push(capa('m', piel));
    p.push(capa('s', this.mezcla(piel, '#4a2314', 0.45), 0.55));
    // Rubor: más con alegría o buena apariencia; ojeras con estrés o mala salud
    const rub = Math.max(0.08, Math.min(0.45, 0.16 + animo / 160 + (apa - 50) / 300 + (F ? 0.06 : 0)));
    const ry = (oiy + ody) / 2 + dist * 0.32;
    p.push(`<radialGradient id="k${id}"><stop offset="0%" stop-color="#f43f5e"/><stop offset="100%" stop-color="#f43f5e" stop-opacity="0"/></radialGradient>`);
    p.push(`<ellipse cx="${oix - dist * 0.08}" cy="${ry}" rx="${dist * 0.26}" ry="${dist * 0.15}" fill="url(#k${id})" opacity="${rub.toFixed(2)}"/><ellipse cx="${odx + dist * 0.08}" cy="${ry}" rx="${dist * 0.26}" ry="${dist * 0.15}" fill="url(#k${id})" opacity="${rub.toFixed(2)}"/>`);
    if (!tapados && (estres > 70 || salud < 35)) p.push(`<ellipse cx="${oix}" cy="${oiy + ir * 1.7}" rx="${ir * 1.6}" ry="${ir * 0.6}" fill="#6d28d9" opacity="0.22"/><ellipse cx="${odx}" cy="${ody + ir * 1.7}" rx="${ir * 1.6}" ry="${ir * 0.6}" fill="#6d28d9" opacity="0.22"/>`);
    // Pecas, lunar y acné
    if (L.pecas) for (let i = 0; i < 12; i++) { const lado = i % 2 ? odx : oix; p.push(`<circle cx="${(lado + (rnd() - 0.5) * dist * 0.45).toFixed(1)}" cy="${(ry - dist * 0.05 + (rnd() - 0.5) * dist * 0.2).toFixed(1)}" r="0.45" fill="#8b5a3c" opacity="0.65"/>`); }
    if (L.lunar) p.push(`<circle cx="${(rnd() < 0.5 ? bx + dist * 0.3 : bx - dist * 0.35).toFixed(1)}" cy="${(by - dist * 0.12).toFixed(1)}" r="0.6" fill="#4a2c1d"/>`);
    if (apa < 35 && edad <= 40) { const n = Math.round((35 - apa) / 5) + 2; for (let i = 0; i < n; i++) p.push(`<circle cx="${(bx + (rnd() - 0.5) * dist * 1.3).toFixed(1)}" cy="${(ry + (rnd() - 0.5) * dist * 0.5).toFixed(1)}" r="${(0.5 + rnd() * 0.5).toFixed(2)}" fill="#dc2626" opacity="0.45"/>`); }
    // Barba de unos días
    if (!F && L.barba && edad >= 18) {
      const op = L.barba === 'sombra' ? 0.16 : L.barba === 'bigote' ? 0 : 0.28;
      if (op) p.push(`<radialGradient id="z${id}"><stop offset="40%" stop-color="${pelo}"/><stop offset="100%" stop-color="${pelo}" stop-opacity="0"/></radialGradient><ellipse cx="${bx}" cy="${by + dist * 0.3}" rx="${dist * 0.55}" ry="${dist * 0.32}" fill="url(#z${id})" opacity="${op}"/>`);
      if (L.barba !== 'sombra') p.push(`<path d="M${bx - dist * 0.24},${by - dist * 0.08} Q${bx},${by - dist * 0.2} ${bx + dist * 0.24},${by - dist * 0.08}" stroke="${pelo}" stroke-width="${dist * 0.07}" fill="none" stroke-linecap="round" opacity="0.6"/>`);
    }
    // Labios
    const lab = F && apa >= 40 ? '#e11d48' : this.mezcla(piel, '#9f1239', 0.45);
    p.push(`<ellipse cx="${bx}" cy="${by + dist * 0.03}" rx="${dist * 0.2}" ry="${dist * 0.065}" fill="${lab}" opacity="${F ? (apa >= 70 ? 0.5 : 0.35) : 0.22}"/>`);
    // Pelo con brillo
    p.push(capa('p', peloRelleno));
    p.push(capa('b', this.mezcla(pelo, '#fff', 0.6), 0.9));
    // Líneas del dibujo, con el tono del pelo de cada persona
    p.push(`<mask id="l${id}" style="mask-type:alpha" mask-type="alpha"><image href="retratos/${d}.png" ${caja}/></mask><rect width="100" height="100" fill="${linea}" mask="url(#l${id})"/>`);
    // Los mechones se repintan con un tono oscuro de su propio color de pelo (rubios con mechones castaños, no negros)
    p.push(`<mask id="q${id}"><image href="retratos/${d}_p.png" ${caja}/></mask><g mask="url(#q${id})"><rect width="100" height="100" fill="${this.mezcla(pelo, '#1a120c', TINTA.includes(d) ? 0.28 : 0.5)}" mask="url(#l${id})"/></g>`);
    // Ojos con vida: color del iris y brillo
    if (!tapados) {
      for (const [x, y] of [[oix, oiy], [odx, ody]]) {
        p.push(`<circle cx="${x}" cy="${y}" r="${ir * 0.85}" fill="${L.ojos}" opacity="0.45"/>`);
        p.push(`<circle cx="${(x + ir * 0.35).toFixed(2)}" cy="${(y - ir * 0.35).toFixed(2)}" r="${(ir * 0.32).toFixed(2)}" fill="#fff"/><circle cx="${(x - ir * 0.3).toFixed(2)}" cy="${(y + ir * 0.3).toFixed(2)}" r="${(ir * 0.14).toFixed(2)}" fill="#fff" opacity="0.8"/>`);
      }
      // Parpadeo en los retratos grandes
      if (tam >= 90 && !(typeof Ajustes !== 'undefined' && Ajustes.reducido())) {
        const t = (3 + rnd() * 3).toFixed(1);
        for (const [x, y] of [[oix, oiy], [odx, ody]]) p.push(`<ellipse cx="${x}" cy="${y}" rx="${ir * 1.9}" ry="0" fill="${piel}" stroke="${linea}" stroke-width="0.5"><animate attributeName="ry" values="0;0;${ir * 1.3};0" keyTimes="0;0.94;0.97;1" dur="${t}s" repeatCount="indefinite"/></ellipse>`);
      }
    }
    // Vejez: arrugas, patas de gallo, surcos y papada que se marcan con los años
    if (edad >= 58) {
      const v = Math.min(1, (edad - 55) / 25), sw = (0.35 + v * 0.25).toFixed(2), op = (0.25 + v * 0.3).toFixed(2), arr = [];
      const fy = Math.min(oiy, ody) - dist * 0.5, cx = (oix + odx) / 2, w = [];
      for (let i = 0; i < (edad >= 70 ? 3 : 2); i++) { const yy = fy - i * dist * 0.11, ww = dist * (0.42 - i * 0.06); w.push(`M${cx - ww},${yy + 0.6} Q${cx},${yy - 0.9} ${cx + ww},${yy + 0.6}`); }
      if (!tapados) for (const [x, y, sg] of [[oix, oiy, -1], [odx, ody, 1]]) {
        const ox = x + sg * ir * 2.2;
        w.push(`M${ox},${y - ir * 0.5} l${sg * dist * 0.09},${-dist * 0.05} M${ox},${y + ir * 0.2} l${sg * dist * 0.1},${dist * 0.02}`);
        if (edad >= 68) w.push(`M${ox},${y + ir * 0.8} l${sg * dist * 0.08},${dist * 0.07}`);
        w.push(`M${x - ir * 1.3},${y + ir * 1.6} Q${x},${y + ir * 2.5} ${x + ir * 1.3},${y + ir * 1.6}`);
      }
      // Surcos de la nariz a la boca
      const ny = (Math.max(oiy, ody) + by) / 2;
      w.push(`M${bx - dist * 0.22},${ny} Q${bx - dist * 0.36},${by - dist * 0.05} ${bx - dist * 0.3},${by + dist * 0.1} M${bx + dist * 0.22},${ny} Q${bx + dist * 0.36},${by - dist * 0.05} ${bx + dist * 0.3},${by + dist * 0.1}`);
      if (edad >= 70) w.push(`M${bx - dist * 0.36},${by + dist * 0.2} Q${bx - dist * 0.4},${by + dist * 0.38} ${bx - dist * 0.3},${by + dist * 0.5} M${bx + dist * 0.36},${by + dist * 0.2} Q${bx + dist * 0.4},${by + dist * 0.38} ${bx + dist * 0.3},${by + dist * 0.5}`);
      arr.push(`<path d="${w.join(' ')}" stroke="${arruga}" stroke-width="${sw}" fill="none" stroke-linecap="round" opacity="${op}"/>`);
      // Mejillas que caen: sombra suave a los lados de la barbilla
      p.push(`<radialGradient id="j${id}"><stop offset="0%" stop-color="${this.mezcla(piel, '#3b1d10', 0.5)}" stop-opacity="0.5"/><stop offset="100%" stop-color="${piel}" stop-opacity="0"/></radialGradient>`);
      for (const sg of [-1, 1]) arr.push(`<ellipse cx="${bx + sg * dist * 0.5}" cy="${by + dist * 0.28}" rx="${dist * 0.2}" ry="${dist * 0.26}" fill="url(#j${id})" opacity="${(v * 0.6).toFixed(2)}"/>`);
      // Manchas de la edad
      if (edad >= 72) for (let i = 0; i < 3; i++) arr.push(`<circle cx="${(bx + (rnd() - 0.5) * dist * 1.4).toFixed(1)}" cy="${(fy + rnd() * dist * 0.3).toFixed(1)}" r="${(0.6 + rnd() * 0.5).toFixed(2)}" fill="#8b5a3c" opacity="0.25"/>`);
      // Solo sobre la piel (no sobre el pelo ni la ropa)
      p.push(`<g mask="url(#m${id})">${arr.join('')}</g>`);
    }
    // Expresión: se tapa la boca del dibujo y se dibuja una nueva; cejas y lágrimas
    if (ex !== 'neutral') {
      const mw = dist * 0.3, my = by + dist * 0.03;
      p.push(`<radialGradient id="e${id}"><stop offset="55%" stop-color="${piel}"/><stop offset="100%" stop-color="${piel}" stop-opacity="0"/></radialGradient><ellipse cx="${bx}" cy="${my - dist * 0.03}" rx="${mw * 1.45}" ry="${dist * 0.21}" fill="url(#e${id})" mask="url(#m${id})"/>`);
      const c = ex === 'feliz' ? dist * 0.13 : ex === 'triste' ? -dist * 0.08 : ex === 'llora' ? -dist * 0.11 : -dist * 0.06;
      const lab2 = F && apa >= 40 ? this.mezcla('#e11d48', piel, 0.35) : this.mezcla(piel, '#9f1239', 0.4);
      if (ex === 'feliz') p.push(`<path d="M${bx - mw},${my - dist * 0.02} Q${bx},${my + c * 1.6} ${bx + mw},${my - dist * 0.02} Q${bx},${my + c * 0.55} ${bx - mw},${my - dist * 0.02} Z" fill="#fff" stroke="${linea}" stroke-width="0.7" stroke-linejoin="round"/><path d="M${bx - mw * 0.75},${my + c * 0.85} Q${bx},${my + c * 1.25} ${bx + mw * 0.75},${my + c * 0.85}" stroke="${lab2}" stroke-width="0.8" fill="none" opacity="0.7"/>`);
      else p.push(`<path d="M${bx - mw * 0.85},${my - c * 0.35} Q${bx},${my + c} ${bx + mw * 0.85},${my - c * 0.35}" stroke="${linea}" stroke-width="0.9" fill="none" stroke-linecap="round"/><path d="M${bx - mw * 0.5},${my + c * 0.3 + dist * 0.06} Q${bx},${my + c * 0.6 + dist * 0.09} ${bx + mw * 0.5},${my + c * 0.3 + dist * 0.06}" stroke="${lab2}" stroke-width="1" fill="none" opacity="0.55" stroke-linecap="round"/>`);
      if (!tapados && (ex === 'enojado' || ex === 'triste' || ex === 'llora')) {
        const sg = ex === 'enojado' ? 1 : -1, cy = (y) => y - ir * 2.4;
        p.push(`<path d="M${oix - ir * 1.8},${cy(oiy) - sg * ir * 0.5} L${oix + ir * 1.6},${cy(oiy) + sg * ir * 0.7} M${odx + ir * 1.8},${cy(ody) - sg * ir * 0.5} L${odx - ir * 1.6},${cy(ody) + sg * ir * 0.7}" stroke="${this.mezcla(pelo, '#000', 0.45)}" stroke-width="${(ir * 0.55).toFixed(2)}" stroke-linecap="round" opacity="0.8"/>`);
      }
      if (ex === 'enojado') p.push(`<path d="M${(oix + odx) / 2 - ir * 0.5},${Math.min(oiy, ody) - ir * 2.1} l${ir * 0.25},${ir * 0.9} M${(oix + odx) / 2 + ir * 0.5},${Math.min(oiy, ody) - ir * 2.1} l${-ir * 0.25},${ir * 0.9}" stroke="${arruga}" stroke-width="0.5" opacity="0.6"/>`);
      if (ex === 'llora' && !tapados) for (const [x, y] of [[oix, oiy], [odx, ody]]) p.push(`<path d="M${x - ir * 0.4},${y + ir * 1.2} q${-ir * 0.3},${dist * 0.2} ${ir * 0.1},${dist * 0.36} q${ir * 0.9},${ir * 0.1} ${ir * 0.5},${-ir * 1} z" fill="#7dd3fc" stroke="#38bdf8" stroke-width="0.4" opacity="0.85"/>`);
    }
    // Lentes
    if (L.lentes && !tapados) {
      const w = dist * 0.36, h = dist * 0.27;
      p.push(`<g fill="#fff" fill-opacity="0.12" stroke="${this.mezcla(L.ropa, '#111', 0.55)}" stroke-width="1.1"><rect x="${oix - w / 2}" y="${oiy - h / 2}" width="${w}" height="${h}" rx="${h * 0.4}"/><rect x="${odx - w / 2}" y="${ody - h / 2}" width="${w}" height="${h}" rx="${h * 0.4}"/><path d="M${oix + w / 2},${oiy} Q${(oix + odx) / 2},${oiy - h * 0.25} ${odx - w / 2},${ody}" fill="none"/></g>`);
    }
    // Aura para la gente muy atractiva
    if (apa >= 80) p.push(`<circle cx="50" cy="50" r="48.5" fill="none" stroke="#fde68a" stroke-width="3" opacity="0.8"/>`);
    if (r.real || (esJ && r.esp && r.esp.realeza)) p.push(`<path d="M36,17 L39,8 L44,14 L50,6 L56,14 L61,8 L64,17 Z" fill="#facc15" stroke="#a16207" stroke-width="0.8"/>`);
    return `<svg class="retrato" viewBox="0 0 100 100" width="${tam}" height="${tam}" role="img" aria-label="Retrato de ${esc(r.nombre || '')}"><defs><clipPath id="${id}"><circle cx="50" cy="50" r="50"/></clipPath></defs><g clip-path="url(#${id})">${p.join('')}</g></svg>`;
  },
  svg(r, tam = 40) {
    const L = this.look(r), esJ = S && S.p === r;
    const st = esJ ? r.st : { apariencia: r.apa ?? 50, felicidad: 50 + ((r.cercania ?? 60) - 50) / 2, salud: 70, estres: 20 };
    const apa = st.apariencia, edad = Math.max(0, r.edad || 0), F = r.genero === 'F';
    if (edad >= 14 && typeof Ajustes !== 'undefined' && Ajustes.get('retratos') === 'dibujos') return this.svgDibujo(r, L, tam, apa, edad, F, esJ, st);
    const rnd = semilla(String(L.sem));
    const nino = edad < 13, bebe = edad < 3, viejo = edad >= 60;
    const T = '#2b2622';
    const piel = apa < 35 && edad >= 12 ? this.mezcla(L.piel, '#9ca3af', 0.14) : L.piel;
    // Pelo: canas con la edad
    let pelo = L.pelo;
    if (edad >= 72) pelo = '#e7e5e4'; else if (edad >= 58) pelo = '#a8a29e'; else if (edad >= 48 && !F) pelo = this.mezcla(L.pelo, '#a8a29e', 0.35);
    // Geometría según apariencia: más armonía y simetría con mejor apariencia
    const asim = apa < 40 ? (40 - apa) / 14 : 0;
    const anchoCara = bebe ? 25 : nino ? 23.5 : F ? 21.5 : 22.5;
    const barbilla = bebe ? 70 : nino ? 72 : apa >= 70 ? (F ? 74 : 75) : 73;
    const mandibula = bebe ? 68 : nino ? 66 : apa >= 70 ? (F ? 62 : 66) : apa < 35 ? 69 : 65;
    const ojoR = (bebe ? 4.2 : nino ? 3.8 : 3) + (apa - 50) / 90;
    const ex = this.expresion(r, st);
    const animo = ex === 'feliz' ? Math.max(30, (st.felicidad ?? 60) - 50) : ex === 'neutral' ? 0 : ex === 'enojado' ? -18 : Math.min(-25, (st.felicidad ?? 60) - 50);
    const p = [];
    p.push(`<circle cx="50" cy="50" r="50" fill="${L.fondo}"/>`);
    // Pelo trasero (largo)
    const largo = F && ['largo', 'ondulado', 'rizado', 'flequilloLargo'].includes(L.estilo) || L.estilo === 'largo';
    if (largo && !bebe) p.push(this.peloAtras(L.estilo, pelo, F, apa));
    if (F && L.estilo === 'bob' && !bebe) p.push(`<path d="M24,46 Q22,20 50,18 Q78,20 76,46 L77,66 Q66,72 62,64 L38,64 Q34,72 23,66 Z" fill="${pelo}"/>`);
    // Hombros y cuello
    p.push(`<path d="M10,100 Q14,80 50,78 Q86,80 90,100 Z" fill="${L.ropa}"/>`);
    p.push(`<path d="M42,62 L42,80 Q50,85 58,80 L58,62 Z" fill="${piel}" stroke="${T}" stroke-width="0.8"/>`);
    // Orejas y cara
    p.push(`<ellipse cx="${50 - anchoCara - 0.5}" cy="47" rx="3.4" ry="5" fill="${piel}" stroke="${T}" stroke-width="0.9"/><ellipse cx="${50 + anchoCara + 0.5}" cy="47" rx="3.4" ry="5" fill="${piel}" stroke="${T}" stroke-width="0.9"/>`);
    const izq = 50 - anchoCara, der = 50 + anchoCara + asim * 0.6;
    p.push(`<path d="M${izq},44 Q${izq},${mandibula} 50,${barbilla} Q${der},${mandibula + asim} ${der},44 Q${der},16 50,16 Q${izq},16 ${izq},44 Z" fill="${piel}" stroke="${T}" stroke-width="1.1"/>`);
    // Rubor (niños o buena apariencia) y pecas / lunar
    if (apa >= 80 && !nino) p.push(`<ellipse cx="36" cy="52" rx="3" ry="1.6" fill="#fff" opacity="0.28"/><ellipse cx="64" cy="52" rx="3" ry="1.6" fill="#fff" opacity="0.28"/><path d="M50.5,47 L50.5,54" stroke="#fff" stroke-width="1" opacity="0.25"/>`);
    if (nino || apa >= 65 || animo > 25) p.push(`<ellipse cx="37" cy="56" rx="4" ry="2.4" fill="#f87171" opacity="0.22"/><ellipse cx="63" cy="56" rx="4" ry="2.4" fill="#f87171" opacity="0.22"/>`);
    if (L.pecas) for (let i = 0; i < 7; i++) p.push(`<circle cx="${40 + rnd() * 20}" cy="${51 + rnd() * 5}" r="0.55" fill="#8b5a3c" opacity="0.7"/>`);
    if (L.lunar && !nino) p.push(`<circle cx="${rnd() < 0.5 ? 60 : 41}" cy="${58 + rnd() * 4}" r="0.8" fill="#5b3a29"/>`);
    // Piel: acné con apariencia baja en edad joven
    if (apa < 35 && edad >= 12 && edad <= 40) { const n = Math.round((35 - apa) / 4) + 2; for (let i = 0; i < n; i++) p.push(`<circle cx="${34 + rnd() * 32}" cy="${36 + rnd() * 28}" r="${0.7 + rnd() * 0.6}" fill="#dc2626" opacity="0.55"/>`); }
    // Arrugas
    if (edad >= 50) p.push(`<path d="M40,30 Q50,28 60,30" stroke="${T}" stroke-width="0.5" fill="none" opacity="0.4"/>`);
    if (edad >= 62) p.push(`<path d="M38,34 Q50,32 62,34 M36,58 Q37,63 40,65 M64,58 Q63,63 60,65" stroke="${T}" stroke-width="0.55" fill="none" opacity="0.45"/>`);
    // Ojeras por estrés o mala salud
    if ((st.estres ?? 0) > 70 || (st.salud ?? 100) < 35) p.push(`<path d="M37,51 Q41,53 45,51 M55,51 Q59,53 63,51" stroke="#7c3aed" stroke-width="0.9" fill="none" opacity="0.35"/>`);
    // Ojos
    const ojo = (x, y, r) => `<ellipse cx="${x}" cy="${y}" rx="${r * 1.35}" ry="${r}" fill="#fff" stroke="${T}" stroke-width="0.8"/><circle cx="${x}" cy="${y + 0.2}" r="${r * 0.72}" fill="${L.ojos}"/><circle cx="${x}" cy="${y + 0.2}" r="${r * 0.35}" fill="#111"/><circle cx="${x + r * 0.3}" cy="${y - r * 0.3}" r="${r * 0.22}" fill="#fff"/>`;
    p.push(ojo(41, 47, ojoR), ojo(59, 47 + asim * 0.5, ojoR * (asim ? 0.92 : 1)));
    if (apa >= 70 && !nino) p.push(`<path d="M${41 - ojoR * 1.35},${46.6 - ojoR * 0.55} Q41,${46.2 - ojoR * 1.25} ${41 + ojoR * 1.45},${46.2 - ojoR * 0.75} M${59 - ojoR * 1.45},${46.2 - ojoR * 0.75 + asim * 0.5} Q59,${46.2 - ojoR * 1.25} ${59 + ojoR * 1.35},${46.6 - ojoR * 0.55}" stroke="${T}" stroke-width="${F ? 1.4 : 1}" fill="none" stroke-linecap="round"/>`);
    if (F && !nino && apa >= 45) p.push(`<path d="M36.5,${45.5 - ojoR * 0.6} l-1.4,-1.3 M45.5,${45.5 - ojoR * 0.6} l1.4,-1.3 M54.5,${45.5 - ojoR * 0.6} l-1.4,-1.3 M63.5,${45.5 - ojoR * 0.6} l1.4,-1.3" stroke="${T}" stroke-width="0.9"/>`);
    // Cejas
    if (!bebe) { const cg = F ? 1.1 : 1.8 - (apa < 35 ? 0 : 0.2), cy = 41 - (animo < -20 ? -0.8 : 0); p.push(`<path d="M35.5,${cy} Q41,${cy - 2.2} 46,${cy - 0.4}" stroke="${this.mezcla(pelo, '#000', 0.3)}" stroke-width="${cg}" fill="none" stroke-linecap="round"/><path d="M54,${cy - 0.4 + asim * 0.5} Q59,${cy - 2.2 + asim * 0.5} 64.5,${cy + asim * 0.5}" stroke="${this.mezcla(pelo, '#000', 0.3)}" stroke-width="${cg}" fill="none" stroke-linecap="round"/>`); }
    // Ceño fruncido y lágrimas
    if (ex === 'enojado' && !bebe) p.push(`<path d="M35.5,38.6 L46,41.4 M64.5,38.6 L54,41.4" stroke="${this.mezcla(pelo, '#000', 0.4)}" stroke-width="${F ? 1.4 : 1.9}" stroke-linecap="round"/><path d="M48.6,40 l0.6,2.4 M51.4,40 l-0.6,2.4" stroke="${T}" stroke-width="0.5" opacity="0.5"/>`);
    if (ex === 'llora') p.push(`<path d="M39.5,${50 + ojoR * 0.4} q-1.2,4 0.4,6.6 q2.2,0.2 1.3,-2.6 z M60.5,${50 + ojoR * 0.4} q-1.2,4 0.4,6.6 q2.2,0.2 1.3,-2.6 z" fill="#7dd3fc" stroke="#38bdf8" stroke-width="0.4"/>`);
    // Nariz
    p.push(`<path d="M50.5,49 Q48.4,55.5 50,56.6 Q51.5,57.2 52.3,56.4" stroke="${T}" stroke-width="0.85" fill="none" stroke-linecap="round"/>`);
    // Boca: sonríe según el ánimo
    const curva = Math.max(-3, Math.min(3.5, animo / 12));
    const labios = F && !nino && apa >= 40 ? '#d9677a' : this.mezcla(L.piel, '#9b4a4a', 0.45);
    if (F && !nino && apa >= 70) p.push(`<path d="M44,62 Q47,59.8 50,60.8 Q53,59.8 56,62 Q50,${65.6 + Math.max(0, curva) * 0.5} 44,62 Z" fill="${labios}" opacity="0.9"/>`);
    if (ex === 'feliz' && (nino || animo > 35)) p.push(`<path d="M44,61.4 Q50,${66.5 + (nino ? 0.6 : 0)} 56,61.4 Q50,63 44,61.4 Z" fill="#fff" stroke="${T}" stroke-width="0.8" stroke-linejoin="round"/>`);
    else p.push(`<path d="M44.5,62 Q50,${62 + curva} 55.5,62" stroke="${labios}" stroke-width="${F && !nino ? 2.2 : 1.5}" fill="none" stroke-linecap="round"/>`);
    // Barba
    if (L.barba && !F && edad >= 18) p.push(this.barba(L.barba, pelo, izq, der, mandibula, barbilla));
    // Pelo delantero
    if (!bebe) p.push(this.peloFrente(L, pelo, F, apa, edad));
    else p.push(`<path d="M47,17 Q50,10 53,17" stroke="${pelo}" stroke-width="2.2" fill="none" stroke-linecap="round"/>`);
    // Brillo del pelo con muy buena apariencia
    if (apa >= 75 && !bebe && !(L.calvo && edad >= 45 && !F)) p.push(`<path d="M38,22 Q46,18 54,20" stroke="#fff" stroke-width="1.4" fill="none" opacity="0.35" stroke-linecap="round"/>`);
    // Lentes
    if (L.lentes && edad >= 8) p.push(`<g fill="none" stroke="${T}" stroke-width="1.3"><rect x="34.5" y="42.5" width="13" height="9.5" rx="3.5"/><rect x="52.5" y="42.5" width="13" height="9.5" rx="3.5"/><path d="M47.5,46 Q50,44.5 52.5,46"/></g>`);
    // Corona para la realeza
    if (r.real || (esJ && r.esp && r.esp.realeza)) p.push(`<path d="M36,17 L39,8 L44,14 L50,6 L56,14 L61,8 L64,17 Z" fill="#facc15" stroke="#a16207" stroke-width="0.8"/>`);
    return `<svg class="retrato" viewBox="0 0 100 100" width="${tam}" height="${tam}" role="img" aria-label="Retrato de ${esc(r.nombre || '')}"><defs><clipPath id="c${L.sem}"><circle cx="50" cy="50" r="50"/></clipPath></defs><g clip-path="url(#c${L.sem})">${p.join('')}</g></svg>`;
  },
  peloAtras(estilo, c, F, apa) {
    if (estilo === 'ondulado') return `<path d="M24,40 Q20,60 24,74 Q20,84 28,90 L72,90 Q80,84 76,74 Q80,60 76,40 Q74,18 50,16 Q26,18 24,40 Z" fill="${c}"/>`;
    if (estilo === 'rizado') return `<g fill="${c}">${[[26, 40], [24, 52], [25, 64], [28, 76], [74, 40], [76, 52], [75, 64], [72, 76], [32, 86], [68, 86], [50, 88]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7"/>`).join('')}</g>`;
    return `<path d="M24,42 Q22,70 26,${F ? 92 : 80} L74,${F ? 92 : 80} Q78,70 76,42 Q74,16 50,16 Q26,16 24,42 Z" fill="${c}"/>`;
  },
  peloFrente(L, c, F, apa, edad) {
    const des = apa < 35 && edad >= 12;
    const mechones = des ? `<path d="M36,22 l-3,-6 M48,18 l1,-7 M60,21 l4,-6 M66,28 l6,-3" stroke="${c}" stroke-width="1.8" stroke-linecap="round"/>` : '';
    if (!F && L.calvo && edad >= 45) return `<path d="M27,46 Q26,32 31,28 L33,40 Z M73,46 Q74,32 69,28 L67,40 Z" fill="${c}"/>`;
    const e = L.estilo;
    let d;
    if (e === 'rapado') return `<path d="M28,40 Q28,17 50,16 Q72,17 72,40 Q62,28 50,28 Q38,28 28,40 Z" fill="${c}" opacity="0.55"/>`;
    if (e === 'despeinado') d = 'M27,44 L25,30 L31,31 L30,20 L37,24 L40,14 L45,21 L50,12 L54,21 L60,14 L62,23 L69,20 L68,30 L75,30 L73,44 Q68,30 50,29 Q34,30 27,44 Z';
    else if (e === 'flequillo') d = 'M26,46 Q24,13 50,13 Q76,13 74,46 Q74,40 71,38 Q50,41 29,38 Q26,40 26,46 Z';
    else if (e === 'lado') d = 'M27,44 Q25,14 52,14 Q77,16 73,42 Q66,24 47,29 Q34,33 27,44 Z';
    else if (e === 'rizado') return `<g fill="${c}">${[[30, 30], [36, 22], [44, 18], [52, 17], [60, 19], [67, 24], [71, 32], [28, 38], [72, 39]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6.2"/>`).join('')}</g>${mechones}`;
    else if (e === 'bob' || e === 'flequilloLargo') d = 'M25,46 Q23,14 50,14 Q77,14 75,46 L73,39 Q50,43 27,39 Z';
    else if (e === 'moño') return `<circle cx="50" cy="11" r="8" fill="${c}"/><path d="M27,46 Q25,15 50,15 Q75,15 73,46 Q67,26 50,24 Q33,26 27,46 Z" fill="${c}"/>${mechones}`;
    else if (e === 'coleta') return `<path d="M70,30 Q88,40 82,66 Q78,52 72,42 Z" fill="${c}"/><path d="M27,46 Q25,15 50,15 Q75,15 73,46 Q67,26 50,24 Q33,26 27,46 Z" fill="${c}"/>${mechones}`;
    else d = F ? 'M27,46 Q25,14 50,14 Q75,14 73,46 Q66,24 50,22 Q34,24 27,46 Z' : 'M27,42 Q26,15 50,15 Q74,15 73,42 Q68,29 50,28 Q33,29 27,42 Z';
    return `<path d="${d}" fill="${c}"/>${mechones}`;
  },
  barba(tipo, c, izq, der, mand, barb) {
    if (tipo === 'bigote') return `<path d="M43,59.6 Q50,56.5 57,59.6 Q50,58.8 43,59.6 Z" fill="${c}" stroke="${c}" stroke-width="1.2"/>`;
    if (tipo === 'candado') return `<path d="M43,59.5 Q50,57 57,59.5 M45,65 Q50,${barb + 1} 55,65" stroke="${c}" stroke-width="2.2" fill="none" stroke-linecap="round"/>`;
    if (tipo === 'sombra') return `<path d="M${izq + 1},52 Q${izq + 1},${mand} 50,${barb} Q${der - 1},${mand} ${der - 1},52 Q50,66 ${izq + 1},52 Z" fill="${c}" opacity="0.22"/>`;
    return `<path d="M${izq},48 Q${izq},${mand + 2} 50,${barb + 2} Q${der},${mand + 2} ${der},48 Q${der - 3},62 57,63 Q50,59 43,63 Q${izq + 3},62 ${izq},48 Z" fill="${c}"/>`;
  },
  mezcla(a, b, t) {
    const largo = x => x.length === 4 ? '#' + x[1] + x[1] + x[2] + x[2] + x[3] + x[3] : x;  // acepta #fff
    const h = x => [1, 3, 5].map(i => parseInt(largo(x).slice(i, i + 2), 16));
    const [r1, g1, b1] = h(a), [r2, g2, b2] = h(b);
    const m = (x, y) => Math.round(x + (y - x) * t).toString(16).padStart(2, '0');
    return `#${m(r1, r2)}${m(g1, g2)}${m(b1, b2)}`;
  },
};
