/* =========================================================
   Escena del hogar: una ventana a tu vida en la pantalla principal.
   El cielo cambia con la etapa de la vida, la casa con dónde vives,
   y aparecen tu pareja, tus hijos, tus mascotas y tus autos.
   ========================================================= */
const Escena = {
  /* Etapa de la vida: también tiñe la interfaz (ver css: body[data-etapa]) */
  etapa(p) {
    if (!p.vivo) return 'fin';
    if (p.edad < 13) return 'ninez';
    if (p.edad < 20) return 'juventud';
    if (p.edad < 60) return 'adultez';
    return 'vejez';
  },
  CIELOS: {
    ninez: ['#bae6fd', '#fde68a'], juventud: ['#60a5fa', '#bfdbfe'], adultez: ['#7dd3fc', '#fed7aa'],
    vejez: ['#a78bfa', '#fdba74'], fin: ['#1e293b', '#475569'], carcel: ['#64748b', '#cbd5e1'], apoc: ['#7f1d1d', '#f97316'],
  },
  /* Estación del año (cambia cada año jugado; el hemisferio no importa en un juego) */
  ESTACIONES: ['primavera', 'verano', 'otono', 'invierno'],
  estacion() { return this.ESTACIONES[((S.anio % 4) + 4) % 4]; },
  quieta() { return typeof Ajustes !== 'undefined' && Ajustes.reducido(); },
  /* Animación SMIL (se omite con animaciones reducidas) */
  mov(attr, vals, dur, extra = '') { return this.quieta() ? '' : `<animate attributeName="${attr}" values="${vals}" dur="${dur}s" repeatCount="indefinite" ${extra}/>`; },
  tras(vals, dur, extra = '') { return this.quieta() ? '' : `<animateTransform attributeName="transform" type="translate" values="${vals}" dur="${dur}s" repeatCount="indefinite" ${extra}/>`; },
  /* Árbol que cambia con la estación */
  arbol(x, est, noche) {
    const copa = noche ? '#14532d' : { primavera: '#4ade80', verano: '#16a34a', otono: '#ea580c', invierno: '#e2e8f0' }[est];
    let f = '';
    if (est === 'primavera' && !noche) f = [[-6, -4], [5, -8], [2, 3], [-3, -12]].map(([dx, dy]) => `<circle cx="${x + dx}" cy="${70 + dy}" r="1.8" fill="#f9a8d4"/>`).join('');
    return `<rect x="${x - 2}" y="78" width="4" height="18" fill="#78350f"/><g>${this.quieta() ? '' : `<animateTransform attributeName="transform" type="rotate" values="-1.5 ${x} 96;1.5 ${x} 96;-1.5 ${x} 96" dur="5s" repeatCount="indefinite"/>`}<ellipse cx="${x}" cy="68" rx="13" ry="14" fill="${copa}"/><ellipse cx="${x - 6}" cy="74" rx="8" ry="7" fill="${copa}" opacity="0.85"/>${f}</g>`;
  },
  oculta() { return Ajustes.get('escena') === false; },
  alternar() { Ajustes.set('escena', this.oculta()); render(); },
  /* Retrato pequeño colocado dentro del dibujo */
  persona(r, x, y, tam) {
    return Avatar.svg(r, tam).replace('<svg class="retrato"', `<svg class="retrato" x="${x - tam / 2}" y="${y - tam / 2}"`);
  },
  casa(p) {
    if (p.carcel) return 'carcel';
    if (p.vivienda === 'calle') return 'calle';
    if (p.vivienda === 'padres' || p.edad < 18) return 'padres';
    if (p.vivienda === 'alquiler') return 'alquiler';
    const c = p.bienes.find(b => b.id === p.casaId);
    if (!c) return 'alquiler';
    if (/Castillo/.test(c.n)) return 'castillo';
    if (/Isla|Villa|mar|playa/.test(c.n)) return 'villa';
    if (/Casona/.test(c.n)) return 'mansion';
    if (/Loft/.test(c.n)) return 'torre';
    if (/Mansión/.test(c.n)) return 'mansion';
    if (/Penthouse|Edificio/.test(c.n)) return 'torre';
    if (/Cabaña/.test(c.n)) return 'cabana';
    if (/viñedo/.test(c.n)) return 'vinedo';
    if (/piscina/.test(c.n)) return 'piscina';
    if (/departamento|Minidep/i.test(c.n)) return 'alquiler';
    return 'padres';
  },
  /* Dibujos de las viviendas (base del suelo en y=96) */
  edificio(tipo, x) {
    const v = (w, h, c, t) => `<rect x="${x}" y="${96 - h}" width="${w}" height="${h}" fill="${c}" ${t || ''}/>`;
    const ventanas = (x0, y0, cols, filas, dx, dy, luz) => { let s = ''; for (let i = 0; i < cols; i++) for (let j = 0; j < filas; j++) s += `<rect x="${x0 + i * dx}" y="${y0 + j * dy}" width="7" height="8" rx="1" fill="${(i + j) % 3 === 0 && luz ? '#fde68a' : '#bfdbfe'}" stroke="#334155" stroke-width="0.6"/>`; return s; };
    switch (tipo) {
      case 'calle': return `<path d="M${x - 10},40 Q${x + 60},20 ${x + 130},40 L${x + 130},48 Q${x + 60},28 ${x - 10},48 Z" fill="#94a3b8"/><rect x="${x + 5}" y="44" width="8" height="52" fill="#64748b"/><rect x="${x + 105}" y="44" width="8" height="52" fill="#64748b"/><path d="M${x + 40},96 l10,-16 l22,0 l8,16 Z" fill="#b45309"/><path d="M${x + 50},80 l22,0" stroke="#78350f"/>`;
      case 'alquiler': return v(78, 74, '#cbd5e1') + `<rect x="${x}" y="20" width="78" height="5" fill="#94a3b8"/>` + ventanas(x + 8, 30, 5, 5, 14, 12, true) + `<rect x="${x + 33}" y="82" width="12" height="14" fill="#475569"/>`;
      case 'torre': return v(64, 92, '#334155') + ventanas(x + 6, 10, 4, 7, 14, 12, true) + `<rect x="${x - 4}" y="2" width="72" height="5" fill="#fbbf24"/>`;
      case 'cabana': return `<path d="M${x - 6},58 L${x + 40},24 L${x + 86},58 Z" fill="#7c2d12"/>` + v(76, 38, '#a16207', `x="${x + 2}"`).replace(`x="${x}"`, '') + `<rect x="${x + 33}" y="74" width="14" height="22" fill="#422006"/><rect x="${x + 10}" y="66" width="12" height="10" fill="#fde68a" stroke="#422006"/><path d="M${x + 10},62 h66 M${x + 10},70 h66 M${x + 10},78 h66 M${x + 10},86 h66" stroke="#854d0e" stroke-width="0.8"/>`;
      case 'piscina': return `<path d="M${x - 6},50 L${x + 45},22 L${x + 96},50 Z" fill="#b91c1c"/><rect x="${x}" y="50" width="90" height="46" fill="#fef3c7"/>` + ventanas(x + 10, 58, 2, 1, 14, 0, true) + ventanas(x + 62, 58, 2, 1, 14, 0, true) + `<rect x="${x + 38}" y="74" width="14" height="22" fill="#78350f"/><rect x="${x + 98}" y="88" width="46" height="8" rx="3" fill="#38bdf8"/>`;
      case 'vinedo': return `<path d="M${x - 6},54 L${x + 40},26 L${x + 86},54 Z" fill="#9a3412"/><rect x="${x}" y="54" width="80" height="42" fill="#fed7aa"/>` + ventanas(x + 10, 62, 3, 1, 24, 0, true) + `<rect x="${x + 34}" y="78" width="12" height="18" fill="#7c2d12"/>` + [0, 1, 2, 3].map(i => `<path d="M${x + 92 + i * 12},96 v-14" stroke="#166534" stroke-width="3"/><circle cx="${x + 92 + i * 12}" cy="${80}" r="3" fill="#7e22ce"/>`).join('');
      case 'mansion': return `<path d="M${x - 6},40 L${x + 60},16 L${x + 126},40 Z" fill="#475569"/><rect x="${x}" y="40" width="120" height="56" fill="#f8fafc"/>` + [0, 1, 2, 3, 4].map(i => `<rect x="${x + 12 + i * 22}" y="40" width="4" height="56" fill="#e2e8f0"/>`).join('') + ventanas(x + 6, 48, 6, 2, 20, 18, true) + `<rect x="${x + 52}" y="74" width="16" height="22" fill="#78350f"/><path d="M${x + 60},4 v12" stroke="#475569"/><path d="M${x + 60},4 l10,3 l-10,3" fill="#ef4444"/>`;
      case 'castillo': return [0, 1, 2].map(i => `<rect x="${x + i * 46}" y="${i === 1 ? 14 : 30}" width="${i === 1 ? 40 : 30}" height="${i === 1 ? 82 : 66}" fill="#a8a29e"/><path d="M${x + i * 46},${i === 1 ? 14 : 30} h${i === 1 ? 40 : 30}" stroke="#a8a29e" stroke-width="6" stroke-dasharray="5 4" transform="translate(0,-4)"/>`).join('') + `<path d="M${x + 58},96 v-16 a8,8 0 0 1 16,0 v16 Z" fill="#44403c"/><rect x="${x + 10}" y="46" width="8" height="10" fill="#fde68a"/><rect x="${x + 110}" y="46" width="8" height="10" fill="#fde68a"/>`;
      case 'villa': return `<rect x="${x - 20}" y="88" width="200" height="8" fill="#38bdf8"/><rect x="${x}" y="46" width="110" height="42" fill="#fff7ed"/><rect x="${x - 6}" y="42" width="122" height="6" fill="#ea580c"/>` + ventanas(x + 10, 56, 5, 1, 20, 0, true) + `<path d="M${x + 130},88 v-30" stroke="#78350f" stroke-width="3"/><path d="M${x + 130},58 q-14,-2 -18,8 M${x + 130},58 q14,-2 18,8 M${x + 130},58 q-6,-10 -16,-10 M${x + 130},58 q6,-10 16,-10" stroke="#16a34a" stroke-width="3" fill="none"/>`;
      case 'carcel': return v(150, 66, '#78716c') + Array.from({ length: 14 }, (_, i) => `<rect x="${x + 6 + i * 10.5}" y="36" width="3" height="56" fill="#292524"/>`).join('') + `<path d="M${x},30 h150" stroke="#44403c" stroke-width="4"/><path d="M${x + 10},22 l6,6 l6,-6 l6,6 l6,-6 l6,6 l6,-6 l6,6 l6,-6 l6,6 l6,-6 l6,6 l6,-6 l6,6 l6,-6 l6,6 l6,-6 l6,6 l6,-6 l6,6 l6,-6 l6,6" stroke="#57534e" fill="none"/>`;
      default: return `<path d="M${x - 6},52 L${x + 40},22 L${x + 86},52 Z" fill="#dc2626"/><rect x="${x}" y="52" width="80" height="44" fill="#fef9c3"/>` + ventanas(x + 10, 60, 1, 1, 0, 0, true) + ventanas(x + 60, 60, 1, 1, 0, 0, true) + `<rect x="${x + 34}" y="72" width="13" height="24" fill="#92400e"/><rect x="${x + 58}" y="26" width="8" height="16" fill="#7f1d1d"/>`;
    }
  },
  svg() {
    const p = S.p, apoc = typeof Apocalipsis !== 'undefined' && Apocalipsis.activo();
    const et = this.etapa(p), tipo = this.casa(p);
    const [c1, c2] = this.CIELOS[apoc ? 'apoc' : p.carcel ? 'carcel' : et];
    const noche = et === 'fin';
    // Sol (o luna) que recorre el cielo a lo largo de la vida
    const t = Math.min(1, p.edad / 90), sx = 20 + t * 320, sy = 60 - Math.sin(t * Math.PI) * 48;
    const s = [];
    s.push(`<defs><linearGradient id="esc-cielo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient></defs>`);
    s.push(`<rect width="360" height="110" fill="url(#esc-cielo)"/>`);
    if (noche) { for (let i = 0; i < 18; i++) s.push(`<circle cx="${(i * 47) % 360}" cy="${(i * 29) % 60 + 6}" r="0.9" fill="#fff" opacity="0.8">${this.mov('opacity', '0.9;0.2;0.9', 2 + (i % 5), `begin="${(i % 7) * 0.4}s"`)}</circle>`); s.push(`<circle cx="300" cy="22" r="10" fill="#f1f5f9"/><circle cx="305" cy="19" r="9" fill="${c1}"/>`); }
    else { const sc = et === 'vejez' || apoc ? '#fb923c' : '#fde047', r = et === 'vejez' ? 13 : 10; s.push(`<circle cx="${sx}" cy="${sy}" r="${r + 6}" fill="${sc}" opacity="0.25">${this.mov('r', `${r + 4};${r + 9};${r + 4}`, 4)}</circle><circle cx="${sx}" cy="${sy}" r="${r}" fill="${sc}" opacity="0.95"/>`); }
    // Nubes según el ánimo: más nubes y grises si estás mal
    const fel = p.st.felicidad, nubes = fel < 30 ? 4 : fel < 60 ? 2 : 1, gris = fel < 30 ? '#cbd5e1' : '#fff';
    for (let i = 0; i < nubes; i++) { const nx = 50 + i * 85, ny = 16 + (i % 2) * 10; s.push(`<g fill="${gris}" opacity="0.9">${this.tras(`0,0;${30 + i * 8},0;0,0`, 40 + i * 13)}<ellipse cx="${nx}" cy="${ny}" rx="16" ry="6"/><ellipse cx="${nx + 10}" cy="${ny - 4}" rx="10" ry="6"/></g>`); }
    const est = this.estacion(), era = +(S.era || 2026);
    if (fel < 20 && p.vivo) for (let i = 0; i < 22; i++) s.push(`<path d="M${(i * 23) % 360},${(i * 13) % 50} l-2,7" stroke="#60a5fa" stroke-width="1" opacity="0.7">${this.tras('0,0;-8,60', 0.9 + (i % 4) * 0.15, `begin="${(i % 6) * 0.15}s"`)}</path>`);
    else if (est === 'invierno' && p.vivo && !apoc) for (let i = 0; i < 20; i++) s.push(`<circle cx="${(i * 37) % 360}" cy="${(i * 11) % 30}" r="${1 + (i % 2) * 0.6}" fill="#fff" opacity="0.9">${this.tras(`0,0;${i % 2 ? 8 : -8},50;0,100`, 6 + (i % 5), `begin="${-(i % 6)}s"`)}</circle>`);
    else if (est === 'otono' && p.vivo && !apoc) for (let i = 0; i < 7; i++) s.push(`<ellipse cx="${30 + i * 47}" cy="40" rx="2.4" ry="1.3" fill="${i % 2 ? '#f97316' : '#facc15'}">${this.tras(`0,0;12,30;-6,58`, 7 + i, `begin="${-i * 1.3}s"`)}</ellipse>`);
    if (apoc) for (let i = 0; i < 14; i++) s.push(`<circle cx="${(i * 29) % 360}" cy="${(i * 17) % 40}" r="1.1" fill="#a8a29e" opacity="0.8">${this.tras('0,0;10,70', 8 + (i % 4), `begin="${-(i % 8)}s"`)}</circle>`);
    // Pájaros de día cuando la vida va bien
    if (!noche && !apoc && !p.carcel && fel >= 40 && est !== 'invierno') for (let i = 0; i < 2; i++) s.push(`<g>${this.tras(`-30,${10 + i * 8};390,${4 + i * 10}`, 22 + i * 7, `begin="${-i * 9}s"`)}<path d="M0,20 q3,-3 6,0 q3,-3 6,0" stroke="#334155" stroke-width="1" fill="none">${this.mov('d', 'M0,20 q3,-3 6,0 q3,-3 6,0;M0,20 q3,2 6,0 q3,2 6,0;M0,20 q3,-3 6,0 q3,-3 6,0', 0.6)}</path></g>`);
    // Auto volador cruzando en el futuro
    if (era >= 2050 && !apoc && !noche) s.push(`<g>${this.tras('-40,0;400,-6', 11)}<text x="0" y="30" font-size="13">🚀</text></g>`);
    // Avión a lo lejos de vez en cuando
    else if (!noche && !apoc && S.anio % 3 === 0) s.push(`<g opacity="0.7">${this.tras('400,0;-40,8', 26)}<text x="0" y="14" font-size="9">✈️</text></g>`);
    // Suelo
    const ciudad = ['alquiler', 'torre', 'carcel'].includes(tipo);
    s.push(`<rect y="96" width="360" height="14" fill="${apoc ? '#57534e' : ciudad ? '#9ca3af' : noche ? '#334155' : { invierno: '#f1f5f9', otono: '#a3a34a', verano: '#4ade80', primavera: '#86efac' }[est]}"/>`);
    if (!ciudad && !apoc && !noche && est === 'primavera') for (let i = 0; i < 9; i++) s.push(`<circle cx="${110 + i * 26}" cy="${100 + (i % 3) * 3}" r="1.6" fill="${['#f472b6', '#facc15', '#fff'][i % 3]}"/>`);
    if (ciudad) s.push(`<path d="M0,103 h360" stroke="#f8fafc" stroke-width="1.2" stroke-dasharray="10 8"/>`);
    else s.push(`<path d="M0,96 h360" stroke="${noche ? '#1e293b' : '#16a34a'}" stroke-width="2"/>`);
    // Edificios de fondo en la ciudad
    if (ciudad && !apoc) for (let i = 0; i < 4; i++) s.push(`<rect x="${200 + i * 40}" y="${50 + (i % 2) * 14}" width="32" height="${46 - (i % 2) * 14}" fill="${noche ? '#0f172a' : '#94a3b8'}" opacity="0.6"/>`);
    else if (!apoc) s.push(`<path d="M190,96 q30,-40 60,-8 q25,-30 60,0 q25,-22 50,4 L360,96 Z" fill="${noche ? '#1e293b' : '#86efac'}" opacity="0.7"/>`);
    if (!ciudad && !apoc) s.push(this.arbol(172, est, noche));
    // La vivienda
    s.push(this.edificio(tipo, 14));
    // Humo de chimenea en las casas
    if (['padres', 'cabana', 'vinedo'].includes(tipo) && !apoc && (est === 'invierno' || est === 'otono' || noche)) for (let i = 0; i < 3; i++) s.push(`<circle cx="62" cy="26" r="3" fill="#e2e8f0" opacity="0">${this.tras('0,0;-6,-20;-12,-34', 4, `begin="${i * 1.3}s"`)}${this.mov('opacity', '0;0.7;0', 4, `begin="${i * 1.3}s"`)}${this.mov('r', '2;5;8', 4, `begin="${i * 1.3}s"`)}</circle>`);
    if (apoc) s.push(`<path d="M14,96 l20,-30 l15,12 l18,-26 l20,22 l30,-10 v32 Z" fill="#292524" opacity="0.55"/><circle cx="120" cy="30" r="14" fill="#44403c" opacity="0.4"/>`);
    // Autos y lujos de tu propiedad (los más caros primero)
    const vehiculos = p.bienes.filter(b => b.tipo === 'auto' || /Yate|Jet|Helicóptero/.test(b.n)).sort((a, b) => b.valor - a.valor).slice(0, 2);
    vehiculos.forEach((b, i) => s.push(`<text x="${i ? 150 : 176}" y="${/Jet|Helicóptero/.test(b.n) ? 34 : 104}" font-size="${/Jet|Helicóptero/.test(b.n) ? 18 : 22}" text-anchor="middle">${b.ic}</text>`));
    // La familia frente a la casa
    const gente = [p];
    const cy = pareja(); if (cy && cy.vivo && !p.carcel) gente.push(cy);
    if (!p.carcel) for (const h of hijos().filter(h => h.vivo && h.edad < 25).slice(0, 3)) gente.push(h);
    if (p.edad < 18 && !p.carcel) for (const pa of personas('padre', 'madre').filter(x => x.vivo).slice(0, 2)) gente.splice(1, 0, pa);
    const x0 = 215 - Math.min(gente.length, 5) * 4;
    gente.slice(0, 5).forEach((r, i) => {
      const tam = r === p ? 40 : r.edad < 13 ? 26 : 32;
      s.push(this.persona(r, x0 + i * 30 + (r === p ? 0 : 6), 96 - tam / 2 - 2, tam));
    });
    if (!p.vivo) s.push(`<text x="${x0}" y="58" font-size="16" text-anchor="middle">🪦</text>`);
    // Mascotas
    p.mascotas.filter(m => m.vivo).slice(0, 2).forEach((m, i) => s.push(`<text x="${330 - i * 22}" y="104" font-size="16" text-anchor="middle">${m.ic}</text>`));
    // Época: fotos sepia en 1950, tonos cálidos en 1975, brillo neón en 2050
    const tinte = era <= 1960 ? '<rect width="360" height="110" fill="#a16207" opacity="0.22" style="mix-blend-mode:multiply"/>' : era <= 1985 ? '<rect width="360" height="110" fill="#f59e0b" opacity="0.1"/>' : era >= 2050 ? '<rect width="360" height="110" fill="url(#esc-neon)" opacity="0.18"/>' : '';
    if (era >= 2050) s[0] = s[0].replace('</defs>', '<linearGradient id="esc-neon" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#22d3ee"/><stop offset="1" stop-color="#e879f9"/></linearGradient></defs>');
    // Viñeta suave para dar profundidad
    const vin = '<radialGradient id="esc-vin" cx="0.5" cy="0.45" r="0.75"><stop offset="0.6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="0.22"/></radialGradient>';
    s[0] = s[0].replace('</defs>', vin + '</defs>');
    return `<svg viewBox="0 0 360 110" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Tu hogar">${s.join('')}${tinte}<rect width="360" height="110" fill="url(#esc-vin)" pointer-events="none"/></svg>`;
  },
  pintar() {
    const el = $('#escena'); if (!el || !S || !S.p) return;
    document.body.dataset.etapa = this.etapa(S.p);
    if (this.oculta()) { this._clave = null; el.innerHTML = '<button class="escena-mini" aria-label="Mostrar escena">🏠 Mostrar mi hogar</button>'; el.classList.add('cerrada'); }
    else if (typeof Pixel !== 'undefined' && Pixel.activo()) {
      // Escena en pixel art: solo se rehace cuando cambia algo visible (casa, familia, estación, clima…)
      const sc = Pixel.hogarEscena(S.p), clave = S.p.id + '|' + sc.clave;
      if (this._clave !== clave || !el.querySelector('canvas')) { this._clave = clave; el.innerHTML = ''; Pixel.montar(el, sc); }
      el.classList.remove('cerrada'); el.classList.add('pixel');
    }
    else { this._clave = null; el.classList.remove('pixel'); el.innerHTML = this.svg(); el.classList.remove('cerrada'); }
    el.onclick = () => this.alternar();
  },
};
