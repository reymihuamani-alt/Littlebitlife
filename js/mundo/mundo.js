/* =========================================================
   MUNDO QUE CAMBIA: ciudades donde vivir y grandes épocas
   económicas (burbuja inmobiliaria, auge tecnológico,
   inflación, crisis energética, pandemia) que duran años
   y cambian sueldos, precios, inversiones y casas.
   ========================================================= */
const CIUDADES = {
  'Perú': [['Lima', 'capital'], ['Arequipa', 'ciudad'], ['Trujillo', 'ciudad'], ['Máncora', 'costa'], ['Cusco', 'turistica'], ['Huancayo', 'pueblo']],
  'México': [['Ciudad de México', 'capital'], ['Guadalajara', 'ciudad'], ['Monterrey', 'ciudad'], ['Cancún', 'costa'], ['Oaxaca', 'turistica'], ['Zacatecas', 'pueblo']],
  'Colombia': [['Bogotá', 'capital'], ['Medellín', 'ciudad'], ['Cali', 'ciudad'], ['Cartagena', 'costa'], ['Salento', 'pueblo']],
  'Argentina': [['Buenos Aires', 'capital'], ['Córdoba', 'ciudad'], ['Rosario', 'ciudad'], ['Mar del Plata', 'costa'], ['Bariloche', 'turistica'], ['Tafí del Valle', 'pueblo']],
  'Chile': [['Santiago', 'capital'], ['Concepción', 'ciudad'], ['Viña del Mar', 'costa'], ['Puerto Varas', 'turistica'], ['Pichilemu', 'pueblo']],
  'España': [['Madrid', 'capital'], ['Barcelona', 'ciudad'], ['Valencia', 'ciudad'], ['Málaga', 'costa'], ['Granada', 'turistica'], ['Un pueblo de Asturias', 'pueblo']],
  'Estados Unidos': [['Nueva York', 'capital'], ['Los Ángeles', 'ciudad'], ['Chicago', 'ciudad'], ['Miami', 'costa'], ['Austin', 'tecno'], ['Un pueblo de Iowa', 'pueblo']],
  'Reino Unido': [['Londres', 'capital'], ['Mánchester', 'ciudad'], ['Edimburgo', 'turistica'], ['Brighton', 'costa'], ['Un pueblo de Cornualles', 'pueblo']],
};
/* sueldo y costo de vida (multiplicadores), efectos anuales en el ánimo, y descripción */
const TIPOS_CIUDAD = {
  capital:   { sueldo: 1.18, costo: 1.35, fel: 0, estres: 3, d: 'Más oportunidades y sueldos, pero todo es caro y estresante' },
  ciudad:    { sueldo: 1, costo: 1, fel: 0, estres: 0, d: 'Equilibrio entre oportunidades y costo de vida' },
  costa:     { sueldo: 0.92, costo: 1.05, fel: 3, estres: -2, d: 'Mar, sol y calma; menos empleo bien pagado' },
  turistica: { sueldo: 0.95, costo: 1.1, fel: 2, estres: -1, d: 'Bonita y llena de visitantes; buena para negocios de turismo' },
  tecno:     { sueldo: 1.25, costo: 1.3, fel: 0, estres: 2, d: 'Polo tecnológico: los sueldos de oficina y tecnología suben' },
  pueblo:    { sueldo: 0.8, costo: 0.65, fel: 2, estres: -4, d: 'Tranquilidad y vida barata, pero pocas oportunidades' },
};
/* Épocas del mundo: duran varios años y luego se revierten */
const EPOCAS = {
  burbuja:   { ic: '🏘️', n: 'Burbuja inmobiliaria', ini: 'Las casas suben de precio sin parar: todos quieren comprar.', fin: '💥 Estalló la burbuja inmobiliaria: las casas se desploman.', anios: [3, 6] },
  tecno:     { ic: '🤖', n: 'Fiebre tecnológica', ini: 'La inteligencia artificial y las startups hacen subir la bolsa.', fin: '📉 La fiebre tecnológica terminó: muchas startups quiebran.', anios: [3, 5] },
  inflacion: { ic: '💸', n: 'Ola de inflación', ini: 'Los precios suben mes a mes y el dinero ahorrado vale menos.', fin: 'La inflación por fin se controló.', anios: [2, 4] },
  energia:   { ic: '⛽', n: 'Crisis energética', ini: 'La luz y la gasolina están por las nubes.', fin: 'Los precios de la energía se normalizaron.', anios: [1, 3] },
  pandemia:  { ic: '🦠', n: 'Pandemia', ini: 'El mundo vive una pandemia: trabajo remoto, hospitales llenos y negocios cerrados.', fin: '🌤️ La pandemia terminó. El mundo vuelve a abrazarse.', anios: [2, 3] },
};

const Mundo = {
  estado() { S.mundo = S.mundo || { epoca: null, anios: 0, pasadas: [] }; return S.mundo; },
  ciudad(p = S.p) {
    const lista = CIUDADES[p.pais] || [['Tu ciudad', 'ciudad']];
    if (!p.ciudad || !lista.some(c => c[0] === p.ciudad)) p.ciudad = R.peso([[45, lista[0][0]], [35, lista[1][0]], [20, R.pick(lista.slice(2))[0]]]);
    const c = lista.find(x => x[0] === p.ciudad);
    return { n: c[0], tipo: c[1], ...TIPOS_CIUDAD[c[1]] };
  },
  /* Multiplicadores que usan otros sistemas */
  factorSueldo() {
    const c = this.ciudad(), e = this.estado().epoca;
    let f = c.sueldo;
    if (c.tipo === 'tecno' && S.p.trabajo && /program|ingenier|analista|disen|datos/i.test(S.p.trabajo.id)) f *= 1.15;
    if (e === 'inflacion') f *= 1.06;
    return f;
  },
  factorCosto() {
    const e = this.estado().epoca;
    return this.ciudad().costo * (e === 'inflacion' ? 1.22 : e === 'energia' ? 1.12 : 1);
  },
  ajusteInv(k) {
    const e = this.estado().epoca;
    if (e === 'tecno') return { acciones: 0.14, indice: 0.06, bonos: 0, cripto: 0.25 }[k];
    if (e === 'inflacion') return { acciones: -0.03, indice: -0.02, bonos: -0.06, cripto: 0.05 }[k];
    if (e === 'pandemia') return { acciones: -0.08, indice: -0.05, bonos: 0.01, cripto: 0.1 }[k];
    return 0;
  },
  ajusteCasa() {
    const e = this.estado().epoca, c = this.ciudad();
    let r = c.tipo === 'capital' ? 0.01 : c.tipo === 'pueblo' ? -0.01 : 0;
    if (e === 'burbuja') r += 0.11;
    if (e === 'pandemia' && c.tipo === 'pueblo') r += 0.04;
    return r;
  },
  /* Inicia una época (también la usan eventos como la pandemia) */
  iniciar(id, anios) {
    const m = this.estado(), ep = EPOCAS[id];
    if (m.epoca === id) return;
    m.epoca = id; m.anios = anios || R.int(...ep.anios);
    log(`${ep.ic} <b>Nueva época: ${ep.n}.</b> ${ep.ini}`, 'raro');
    
  },
  anual() {
    const p = S.p, m = this.estado(), c = this.ciudad();
    // El carácter de la ciudad pesa un poco cada año (solo adultos que viven por su cuenta)
    if (p.edad >= 18 && !p.carcel && (c.fel || c.estres)) mod({ felicidad: c.fel > 0 && R.chance(0.5) ? 1 : 0, estres: Math.sign(c.estres) * (R.chance(0.5) ? 1 : 0) });
    if (m.epoca) {
      const ep = EPOCAS[m.epoca];
      this.efectos(m.epoca);
      if (--m.anios <= 0) {
        log(ep.fin, m.epoca === 'burbuja' || m.epoca === 'tecno' ? 'malo' : 'gris');
        if (m.epoca === 'burbuja') for (const b of p.bienes.filter(b => b.tipo === 'casa')) b.valor = Math.round(b.valor * R.float(0.6, 0.78));
        if (m.epoca === 'tecno') { p.inv.acciones = Math.round((p.inv.acciones || 0) * 0.65); p.inv.cripto = Math.round((p.inv.cripto || 0) * 0.45); }
        m.pasadas.push(m.epoca); m.epoca = null; m.anios = R.int(3, 7); m.calma = true;
      }
      return;
    }
    if (m.calma) { if (--m.anios > 0) return; m.calma = false; }
    if (S.anio >= 2026 && R.chance(0.07)) this.iniciar(R.pick(['burbuja', 'tecno', 'inflacion', 'energia']));
  },
  efectos(id) {
    const p = S.p;
    if (id === 'inflacion' && p.dinero > 0) { const perd = Math.round(p.dinero * 0.05); p.dinero -= perd; if (perd > 500) log(`💸 La inflación se comió ${fmt$(perd)} de tus ahorros.`, 'malo'); }
    if (id === 'pandemia') {
      if (R.chance(0.25)) { mod({ salud: -R.int(4, 12) }); if (R.chance(0.4)) Salud.contraer('Gripe fuerte'); }
      mod({ felicidad: -2, estres: 3 });
      if (p.trabajo && R.chance(0.08)) Trabajo.dejar('Tu empresa cerró por la pandemia.', 'malo');
    }
    if (id === 'energia' && p.edad >= 18 && !viveConPadres()) { const g = Math.round(800 * eco()); p.dinero -= g; }
  },
  /* Mudarte de ciudad dentro del país */
  mudarse() {
    const p = S.p, actual = this.ciudad();
    const lista = (CIUDADES[p.pais] || []).filter(c => c[0] !== actual.n);
    Modal.mostrar({ ic: '🚚', titulo: 'Mudarte de ciudad', texto: `<p>Vives en <b>${actual.n}</b>. ${actual.d}.</p><p class="nota">Cambia sueldos, costo de vida y tu ánimo. Si trabajas, puedes pedir traslado o renunciar.</p>`,
      opciones: lista.map(([n, t]) => ({ t: `${{ capital: '🏙️', ciudad: '🌆', costa: '🏖️', turistica: '🏛️', tecno: '💻', pueblo: '🌾' }[t]} ${n}`, fn: () => this.confirmarMudanza(n, t) })).concat([{ t: 'Cancelar' }]) });
  },
  confirmarMudanza(n, t) {
    const p = S.p, tc = TIPOS_CIUDAD[t], costo = Math.round(1500 * eco());
    if (p.dinero < costo) return aviso('Sin fondos', `<p>La mudanza cuesta ${fmt$(costo)}.</p>`, '🚚');
    if (!usar('mudarse', 1)) return;
    p.dinero -= costo; p.ciudad = n;
    p.ciudades = [...new Set([...(p.ciudades || []), n])]; if (p.ciudades.length >= 4) Estado.darLogro('nomada');
    if (p.vivienda === 'propia') { p.vivienda = 'alquiler'; p.casaId = null; log('Tu casa queda en la otra ciudad (puedes alquilarla o venderla).'); }
    if (p.trabajo && !R.chance(0.6)) Trabajo.dejar(`Tu empresa no aceptó el traslado a ${n}: renunciaste.`, 'malo');
    log(`🚚 Te mudaste a <b>${n}</b>. ${tc.d}.`, 'bueno');
    mod({ felicidad: 4, estres: 3 });
    if (typeof Barrio !== 'undefined') Barrio.mudanza();
    const cy = pareja(); if (cy) Memoria.anotar(cy, cy.cercania > 60 ? 'favor' : 'ofensa', cy.cercania > 60 ? `Te acompañó a ${n}` : `No quería mudarse a ${n}`);
  },
  panel() {
    const m = this.estado(), c = this.ciudad();
    return [
      { info: `📍 Vives en <b>${c.n}</b> (${PAISES[S.p.pais].bandera} ${S.p.pais}). ${c.d}.` },
      { kv: [['Sueldos', `${Math.round(c.sueldo * 100)}%`], ['Costo de vida', `${Math.round(c.costo * 100)}%`], ['Época', m.epoca ? `${EPOCAS[m.epoca].ic} ${EPOCAS[m.epoca].n} (${m.anios} año${m.anios === 1 ? '' : 's'} más)` : 'Tranquila']] },
    ];
  },
};
