'use strict';
/* =========================================================
   CENTRO COMERCIAL: muchas tiendas con compras muy distintas.
   - Objetos que te quedas (con efecto al comprar y cada año)
   - Experiencias que se viven una vez (paracaidismo, globo…)
   - Regalos para tu familia, pareja y amigos
   - Cuidado personal, cultura, supermercado y juguetería
   Hay rebajas algunos años y marcas inventadas.
   ========================================================= */
/* Cada artículo: id, ic, n, c (precio base), d (descripción),
   ef (efecto al comprar), anual (efecto cada año), hab [habilidad, xp],
   exp (experiencia de un uso), regalo (cercanía que da), edad (mínima) */
const TIENDAS = [
  { id: 'moda', ic: '👗', n: 'Moda Vellini', d: 'Ropa, zapatillas, accesorios', items: [
    { id: 'zapas', ic: '👟', n: 'Zapatillas de edición limitada', c: 220, d: '+apariencia, +felicidad', ef: { apariencia: 1, felicidad: 3 } },
    { id: 'cuero', ic: '🧥', n: 'Chaqueta de cuero', c: 380, d: '+apariencia', ef: { apariencia: 2 } },
    { id: 'gala', ic: '🤵', n: 'Traje / vestido de gala', c: 900, d: '+apariencia en eventos, más éxito en citas', ef: { apariencia: 3 }, anual: { apariencia: 0.5 } },
    { id: 'lentesSol', ic: '🕶️', n: 'Lentes de sol de diseñador', c: 260, d: '+apariencia', ef: { apariencia: 1, felicidad: 1 } },
    { id: 'perfume', ic: '🧴', n: 'Perfume "Nórdika Noir"', c: 150, d: '+apariencia', ef: { apariencia: 1, felicidad: 2 } },
    { id: 'bolso', ic: '👜', n: 'Bolso de diseñador', c: 2400, d: '+felicidad, +fama si eres famoso', ef: { felicidad: 4 }, edad: 16 },
    { id: 'deporte', ic: '🩱', n: 'Ropa deportiva completa', c: 120, d: 'Te anima a entrenar', ef: { salud: 1 }, anual: { salud: 0.5 } },
    { id: 'sombrero', ic: '🎩', n: 'Sombrero elegante', c: 90, d: 'Estilo con personalidad', ef: { felicidad: 2 } },
  ] },
  { id: 'tecno', ic: '📱', n: 'TecnoMundo', d: 'Pantallas, audio, gadgets', items: [
    { id: 'tablet', ic: '📲', n: 'Tablet', c: 450, d: '+felicidad, estudiar rinde más', ef: { felicidad: 2 }, anual: { inteligencia: 0.5 } },
    { id: 'audifonos', ic: '🎧', n: 'Audífonos con cancelación de ruido', c: 300, d: '−estrés cada año', ef: { felicidad: 2 }, anual: { estres: -1 } },
    { id: 'tv', ic: '📺', n: 'Televisor gigante 85"', c: 1800, d: '+felicidad cada año', ef: { felicidad: 4 }, anual: { felicidad: 1 } },
    { id: 'dron', ic: '🚁', n: 'Dron con cámara 4K', c: 900, d: 'Videos espectaculares', ef: { felicidad: 4 } },
    { id: 'impresora3d', ic: '🖨️', n: 'Impresora 3D', c: 700, d: '+inteligencia, mecánica', ef: { inteligencia: 1 }, hab: ['mecanica', 30] },
    { id: 'pcgamer', ic: '🖥️', n: 'PC gamer de última generación', c: 2600, d: '+felicidad, programación', ef: { felicidad: 5 }, hab: ['programacion', 25], anual: { felicidad: 1 } },
    { id: 'reloj', ic: '⌚', n: 'Reloj inteligente', c: 350, d: 'Te recuerda moverte: +salud', ef: { salud: 1 }, anual: { salud: 0.5 } },
    { id: 'parlante', ic: '🔊', n: 'Parlante inteligente', c: 120, d: 'Música en toda la casa', ef: { felicidad: 2 } },
    { id: 'lector', ic: '📖', n: 'Lector de libros electrónicos', c: 160, d: '+inteligencia cada año', ef: { inteligencia: 1 }, anual: { inteligencia: 0.5 } },
  ] },
  { id: 'hogar', ic: '🛋️', n: 'Casa & Confort', d: 'Muebles y comodidades', edad: 18, items: [
    { id: 'colchon', ic: '🛏️', n: 'Colchón ortopédico', c: 1100, d: 'Duermes mejor: +salud, −estrés', ef: { salud: 2 }, anual: { salud: 0.5, estres: -1 } },
    { id: 'sofa', ic: '🛋️', n: 'Sofá reclinable', c: 1400, d: '−estrés cada año', ef: { felicidad: 3 }, anual: { estres: -1 } },
    { id: 'cafetera', ic: '☕', n: 'Cafetera espresso', c: 480, d: 'Mañanas felices', ef: { felicidad: 3 }, anual: { felicidad: 0.5 } },
    { id: 'acuario', ic: '🐠', n: 'Acuario tropical', c: 650, d: 'Relajante', ef: { estres: -3 }, anual: { estres: -1 } },
    { id: 'plantas', ic: '🪴', n: 'Jardín vertical', c: 300, d: 'Aire limpio y jardinería', ef: { felicidad: 2 }, hab: ['jardineria', 25] },
    { id: 'chimenea', ic: '🔥', n: 'Chimenea', c: 3500, d: 'Inviernos acogedores', ef: { felicidad: 4 }, anual: { felicidad: 0.5 } },
    { id: 'jacuzzi', ic: '🛁', n: 'Jacuzzi', c: 9000, d: '−estrés cada año', ef: { estres: -6 }, anual: { estres: -2 } },
    { id: 'solares', ic: '☀️', n: 'Paneles solares', c: 8000, d: 'Bajan tus gastos de luz cada año', ef: { karma: 3 }, anual: { ahorro: 600 } },
    { id: 'cocina', ic: '🍳', n: 'Cocina de chef', c: 12000, d: 'Cocinar es un placer', ef: { felicidad: 3 }, hab: ['cocina', 40] },
    { id: 'cine', ic: '🎞️', n: 'Sala de cine en casa', c: 15000, d: '+felicidad cada año', ef: { felicidad: 6 }, anual: { felicidad: 1 } },
    { id: 'piscinaInfl', ic: '🏊', n: 'Piscina desmontable', c: 900, d: 'Veranos divertidos', ef: { felicidad: 4 } },
  ] },
  { id: 'belleza', ic: '💇', n: 'Salón Aurea', d: 'Cuidado personal y belleza', edad: 12, items: [
    { id: 'corte', ic: '💇', n: 'Corte de pelo de estilista', c: 60, d: '+apariencia', ef: { apariencia: 2, felicidad: 2 }, exp: true },
    { id: 'manicure', ic: '💅', n: 'Manicure y pedicure', c: 45, d: '+apariencia, −estrés', ef: { apariencia: 1, estres: -2 }, exp: true },
    { id: 'facial', ic: '🧖', n: 'Tratamiento facial', c: 150, d: '+apariencia', ef: { apariencia: 2, estres: -2 }, exp: true },
    { id: 'blanqueo', ic: '😁', n: 'Blanqueamiento dental', c: 400, d: '+apariencia', ef: { apariencia: 3 }, exp: true, edad: 18 },
    { id: 'ortodoncia', ic: '🦷', n: 'Ortodoncia invisible', c: 3500, d: '+apariencia para siempre', ef: { apariencia: 5, felicidad: 2 }, edad: 13 },
    { id: 'lentesC', ic: '👁️', n: 'Lentes de contacto', c: 200, d: '+apariencia', ef: { apariencia: 1 } },
    { id: 'masaje', ic: '💆', n: 'Masaje descontracturante', c: 90, d: '−estrés, +salud', ef: { estres: -6, salud: 1 }, exp: true },
    { id: 'skincare', ic: '🧴', n: 'Rutina de cuidado de la piel', c: 180, d: '+apariencia cada año', ef: { apariencia: 1 }, anual: { apariencia: 0.4 } },
  ] },
  { id: 'exp', ic: '🎟️', n: 'Experiencias Kairo', d: 'Aventuras que se viven una vez', edad: 16, items: [
    { id: 'paracaidas', ic: '🪂', n: 'Salto en paracaídas', c: 350, d: 'Adrenalina pura', exp: true, edad: 18, fn: p => { if (R.chance(0.01)) { mod({ salud: -25 }); log('🪂 El paracaídas se abrió tarde. Aterrizaste muy mal.', 'malo'); } else { mod({ felicidad: 12, estres: -6 }); log('🪂 Saltaste de un avión a 4.000 metros. Gritaste todo el camino.', 'raro'); Album.foto('🪂', 'Tu salto en paracaídas', null, 'feliz'); } } },
    { id: 'globo', ic: '🎈', n: 'Paseo en globo aerostático', c: 280, d: 'El amanecer desde el cielo', exp: true, fn: p => { mod({ felicidad: 9 }); log('🎈 Volaste en globo al amanecer.', 'bueno'); Album.foto('🎈', 'Paseo en globo', null, 'feliz'); } },
    { id: 'chefCena', ic: '🍽️', n: 'Cena de degustación con chef', c: 300, d: '12 platos, 4 horas', exp: true, fn: p => { mod({ felicidad: 7 }); log('🍽️ Probaste una cena de degustación de doce tiempos. El postre echaba humo.', 'bueno'); } },
    { id: 'vip', ic: '🎤', n: 'Entrada VIP a un concierto', c: 600, d: 'Primera fila y camerino', exp: true, fn: p => { mod({ felicidad: 10, fama: 1 }); log('🎤 Viste el concierto en primera fila y conociste a la banda en el camerino.', 'raro'); } },
    { id: 'surf', ic: '🏄', n: 'Curso de surf', c: 200, d: '+salud', exp: true, fn: p => { mod({ salud: 3, felicidad: 6 }); log(R.chance(0.5) ? '🏄 ¡Te paraste en la tabla al tercer día!' : '🏄 Tragaste medio océano, pero te divertiste.'); } },
    { id: 'buceo', ic: '🤿', n: 'Bautismo de buceo', c: 250, d: 'Tortugas y arrecifes', exp: true, fn: p => { mod({ felicidad: 8, estres: -4 }); log(`🤿 Buceaste junto a ${R.pick(['una tortuga marina', 'un banco de peces de colores', 'una mantarraya', 'un pulpo curioso'])}.`, 'bueno'); } },
    { id: 'cata', ic: '🍷', n: 'Cata de vinos', c: 120, d: 'Aprende a distinguir aromas', exp: true, edad: 18, fn: p => { mod({ felicidad: 5 }); log('🍷 Fuiste a una cata de vinos. Ahora hablas de "notas de frutos rojos".'); } },
    { id: 'escape', ic: '🔐', n: 'Sala de escape con amigos', c: 80, d: '+inteligencia', exp: true, fn: p => { const ok = R.chance(p.st.inteligencia / 100); mod({ felicidad: 5, inteligencia: ok ? 1 : 0 }); log(ok ? '🔐 ¡Escaparon con 2 minutos de sobra!' : '🔐 No lograron escapar a tiempo, pero se rieron mucho.'); } },
    { id: 'karting', ic: '🏎️', n: 'Carrera de karting', c: 70, d: 'Velocidad sin multas', exp: true, fn: p => { mod({ felicidad: 6 }); log(R.chance(0.3) ? '🏎️ ¡Ganaste la carrera de karting!' : '🏎️ Terminaste cuarto en el karting, pero hiciste la vuelta más rápida.'); } },
    { id: 'helicoptero', ic: '🚁', n: 'Tour en helicóptero', c: 900, d: 'La ciudad desde arriba', exp: true, fn: p => { mod({ felicidad: 9 }); log(`🚁 Sobrevolaste ${ciudad()} en helicóptero.`, 'bueno'); Album.foto('🚁', 'Tour en helicóptero', null, 'feliz'); } },
    { id: 'retiro', ic: '🧘', n: 'Retiro de meditación de una semana', c: 700, d: '−estrés enorme', exp: true, edad: 18, fn: p => { mod({ estres: -20, felicidad: 6 }); log('🧘 Pasaste una semana en silencio en un retiro. Volviste en paz.', 'bueno'); } },
    { id: 'safariFoto', ic: '🦒', n: 'Safari fotográfico', c: 4000, d: 'Leones al atardecer', exp: true, edad: 18, fn: p => { mod({ felicidad: 12 }); p.cont.viajes = (p.cont.viajes || 0) + 1; log('🦒 Fuiste de safari fotográfico. Una jirafa se asomó a tu jeep.', 'raro'); Album.foto('🦒', 'Safari fotográfico', null, 'feliz'); } },
  ] },
  { id: 'cultura', ic: '📚', n: 'Librería y Academia', d: 'Libros, cursos e instrumentos', items: [
    { id: 'idiomas', ic: '🗣️', n: 'Curso de idiomas en línea', c: 180, d: '+inteligencia', ef: { inteligencia: 3 }, exp: true },
    { id: 'masterclass', ic: '🎓', n: 'Clases magistrales de expertos', c: 240, d: 'Mejora una habilidad', ef: { inteligencia: 1 }, exp: true, fn: p => { const k = R.pick(Object.keys(HABILIDADES)); Habilidades.ganar(k, 50); log(`🎓 Tomaste clases magistrales de ${HABILIDADES[k].n || k}.`); } },
    { id: 'enciclopedia', ic: '📘', n: 'Enciclopedia ilustrada', c: 150, d: '+inteligencia cada año', ef: { inteligencia: 1 }, anual: { inteligencia: 0.4 } },
    { id: 'violin', ic: '🎻', n: 'Violín', c: 600, d: 'Música', ef: { felicidad: 2 }, hab: ['musica', 35] },
    { id: 'oleos', ic: '🖌️', n: 'Set de pintura al óleo', c: 140, d: 'Pintura', ef: { felicidad: 2 }, hab: ['pintura', 35] },
    { id: 'maquina', ic: '⌨️', n: 'Máquina de escribir antigua', c: 220, d: 'Escritura', ef: { felicidad: 2 }, hab: ['escritura', 35] },
    { id: 'kitRobot', ic: '🤖', n: 'Kit de robótica', c: 300, d: 'Programación y mecánica', ef: { inteligencia: 2 }, hab: ['programacion', 30] },
    { id: 'botiquin', ic: '🩹', n: 'Curso de primeros auxilios', c: 90, d: 'Auxilios', ef: { karma: 1 }, exp: true, hab: ['auxilios', 50] },
    { id: 'defensa', ic: '🥋', n: 'Mes de artes marciales', c: 110, d: 'Combate y salud', ef: { salud: 2 }, exp: true, hab: ['combate', 40] },
  ] },
  { id: 'super', ic: '🛒', n: 'Supermercado', d: 'Lo de todos los días', items: [
    { id: 'saludable', ic: '🥦', n: 'Compra saludable del mes', c: 90, d: '+salud', ef: { salud: 2 }, exp: true },
    { id: 'chatarra', ic: '🍟', n: 'Atracón de comida chatarra', c: 30, d: '+felicidad, −salud', ef: { felicidad: 4, salud: -2 }, exp: true },
    { id: 'gourmet', ic: '🧀', n: 'Canasta gourmet', c: 120, d: 'Quesos, jamón y vino', ef: { felicidad: 4 }, exp: true, edad: 18 },
    { id: 'helado', ic: '🍨', n: 'Litro de helado', c: 8, d: 'Para un mal día', ef: { felicidad: 2, estres: -1 }, exp: true },
    { id: 'vitaminas', ic: '💊', n: 'Vitaminas por un año', c: 70, d: '+salud', ef: { salud: 1 }, anual: { salud: 0.3 } },
    { id: 'semillas', ic: '🌱', n: 'Huerto en casa', c: 60, d: 'Tomates propios y jardinería', ef: { felicidad: 2 }, hab: ['jardineria', 20] },
  ] },
  { id: 'jugueteria', ic: '🧸', n: 'Juguetería Chispa', d: 'Para ti o para los niños de la familia', items: [
    { id: 'lego', ic: '🧱', n: 'Set de bloques gigante', c: 120, d: '+inteligencia', ef: { inteligencia: 1, felicidad: 3 }, regalo: 10 },
    { id: 'peluche', ic: '🧸', n: 'Oso de peluche enorme', c: 60, d: 'Abrazos garantizados', ef: { felicidad: 3 }, regalo: 8 },
    { id: 'consolaP', ic: '🕹️', n: 'Consola portátil', c: 300, d: 'Horas de juego', ef: { felicidad: 5 }, regalo: 14 },
    { id: 'quimica', ic: '🧪', n: 'Kit de químico', c: 50, d: '+inteligencia', ef: { inteligencia: 2 }, regalo: 8 },
    { id: 'patines', ic: '🛼', n: 'Patines', c: 80, d: '+salud', ef: { salud: 1, felicidad: 3 }, regalo: 9 },
    { id: 'casaMuñecas', ic: '🏠', n: 'Casa de muñecas', c: 150, d: 'Imaginación', ef: { felicidad: 3 }, regalo: 10 },
  ] },
  { id: 'mascotasT', ic: '🐾', n: 'Mundo Mascota', d: 'Todo para tus mascotas', cond: p => p.mascotas.some(m => m.vivo), items: [
    { id: 'premium', ic: '🥩', n: 'Alimento premium', c: 200, d: 'Tus mascotas viven más', exp: true, fn: p => { p.mascotas.filter(m => m.vivo).forEach(m => m.vida += 1); mod({ felicidad: 2 }); log('🥩 Tus mascotas comen como reyes. Se les ve más sanas.', 'bueno'); } },
    { id: 'camaM', ic: '🛏️', n: 'Cama acolchada para mascota', c: 80, d: 'Duermen felices', exp: true, fn: p => { mod({ felicidad: 2 }); log('🛏️ Le compraste una cama a tu mascota… y siguió durmiendo en la tuya.'); } },
    { id: 'juguetesM', ic: '🦴', n: 'Caja de juguetes', c: 40, d: '+felicidad', exp: true, fn: p => { mod({ felicidad: 3 }); log('🦴 Tu mascota destrozó todos los juguetes nuevos en una tarde.'); } },
    { id: 'peluqueriaM', ic: '✂️', n: 'Peluquería canina/felina', c: 50, d: 'Bañada y perfumada', exp: true, fn: p => { mod({ felicidad: 2 }); log('✂️ Tu mascota volvió de la peluquería con un moño ridículo.'); } },
    { id: 'disfraz', ic: '🎃', n: 'Disfraz para mascota', c: 35, d: 'Fotos virales', exp: true, fn: p => { mod({ felicidad: 3 }); if (R.chance(0.15)) { mod({ fama: 2 }); log('🎃 La foto de tu mascota disfrazada se hizo viral.', 'raro'); } else log('🎃 Disfrazaste a tu mascota. No le hizo ninguna gracia.'); } },
  ] },
];
/* Regalos para personas: precio, emoción y cercanía */
const REGALOS = [
  { ic: '💐', n: 'Ramo de flores', c: 40, cer: 5 }, { ic: '🍫', n: 'Caja de chocolates', c: 25, cer: 4 },
  { ic: '📕', n: 'Un libro que le encantará', c: 30, cer: 5 }, { ic: '⌚', n: 'Reloj elegante', c: 400, cer: 10 },
  { ic: '💍', n: 'Joya de oro', c: 1200, cer: 15, adulto: true }, { ic: '🎟️', n: 'Entradas para un concierto', c: 160, cer: 9 },
  { ic: '🧣', n: 'Bufanda tejida a mano', c: 50, cer: 6 }, { ic: '📱', n: 'Celular nuevo', c: 900, cer: 13 },
  { ic: '✈️', n: 'Un viaje de fin de semana', c: 1500, cer: 18, adulto: true }, { ic: '🖼️', n: 'Retrato pintado de los dos', c: 300, cer: 12 },
];

const CentroComercial = {
  rebaja() { return (S.anio * 7) % 5 === 0 ? 0.7 : 1; },  // algunos años hay rebajas
  precio(it) { return Math.max(1, Math.round(it.c * Math.max(eco(), 0.5) * this.rebaja())); },
  tiene(id) { return !!(S.p.compras && S.p.compras[id]); },
  abrir() {
    Panel.abrir('Centro comercial', () => {
      const p = S.p, its = [];
      its.push({ info: `Tienes ${fmt$(p.dinero)}.${this.rebaja() < 1 ? ' 🏷️ <b>¡Rebajas del 30% este año!</b>' : ''}` });
      its.push({ sec: 'Tiendas' });
      for (const t of TIENDAS) {
        if (t.cond && !t.cond(p)) continue;
        const bloqueada = t.edad && p.edad < t.edad;
        its.push({ ic: t.ic, t: t.n, s: t.d, dis: bloqueada ? `Necesitas tener ${t.edad} años.` : false, fn: () => this.tienda(t) });
      }
      its.push({ ic: '🎁', t: 'Envolver un regalo', s: 'Para tu pareja, familia o amigos', fn: () => this.regalos() });
      const mias = this.mias();
      if (mias.length) { its.push({ sec: `Tus compras (${mias.length})` }); for (const it of mias.slice(0, 30)) its.push({ ic: it.ic, t: it.n, s: it.d, fn: () => this.vender(it) }); }
      return its;
    });
  },
  mias() { const c = S.p.compras || {}; return TIENDAS.flatMap(t => t.items).filter(it => c[it.id]); },
  tienda(t) {
    Panel.abrir(t.n, () => {
      const p = S.p;
      return [{ info: `${t.ic} ${t.d}. Tienes ${fmt$(p.dinero)}.` }, ...t.items.map(it => {
        const c = this.precio(it), tiene = !it.exp && this.tiene(it.id);
        const dis = it.edad && p.edad < it.edad ? `Necesitas tener ${it.edad} años.` : tiene ? 'Ya lo tienes.' : p.dinero < c ? 'No te alcanza.' : false;
        return { ic: it.ic, t: it.n, s: `${it.d}${it.exp ? ' · experiencia' : ''}`, der: tiene ? '✅' : fmt$(c), dis, fn: () => this.comprar(it) };
      })];
    });
  },
  comprar(it) {
    const p = S.p, c = this.precio(it);
    if (it.exp && !usar('cc_' + it.id, 2)) return;
    p.dinero -= c;
    if (it.ef) mod(it.ef);
    if (it.hab) Habilidades.ganar(it.hab[0], it.hab[1], true);
    if (!it.exp) { p.compras = p.compras || {}; p.compras[it.id] = S.anio; }
    if (typeof Sonido !== 'undefined') Sonido.tocar(c > 1000 * eco() ? 'caja' : 'moneda');
    if (it.fn) it.fn(p);
    else log(`🛍️ ${it.exp ? 'Disfrutaste' : 'Compraste'}: ${it.n.charAt(0).toLowerCase() + it.n.slice(1)}.`);
    p.cont.compras = (p.cont.compras || 0) + 1;
    if (p.cont.compras >= 30) Estado.darLogro('comprador');
  },
  vender(it) {
    const p = S.p, v = Math.round(this.precio(it) * 0.3);
    Modal.mostrar({ ic: it.ic, titulo: it.n, texto: `<p>${it.d}.</p><p class="nota">Puedes venderlo de segunda mano por ${fmt$(v)}.</p>`, opciones: [
      { t: `Vender por ${fmt$(v)}`, fn: () => { delete p.compras[it.id]; p.dinero += v; log(`Vendiste tu ${it.n.toLowerCase()} de segunda mano por ${fmt$(v)}.`); } },
      { t: 'Quedármelo', fn: () => {} },
    ] });
  },
  regalos() {
    const p = S.p, gente = p.rel.filter(r => r.vivo && r.edad >= 0 && !['ex'].includes(r.tipo)).sort((a, b) => b.cercania - a.cercania).slice(0, 14);
    if (!gente.length) return toast('No tienes a quién regalarle todavía.');
    Modal.mostrar({ ic: '🎁', titulo: '¿Para quién es el regalo?', opciones: [...gente.map(r => ({ t: `${etiquetaRel(r)} · ${r.nombre}`, fn: () => this.elegirRegalo(r) })), { t: 'Cancelar', fn: () => {} }] });
  },
  elegirRegalo(r) {
    const p = S.p;
    const juguetes = r.edad < 13 ? TIENDAS.find(t => t.id === 'jugueteria').items.map(i => ({ ic: i.ic, n: i.n, c: i.c, cer: i.regalo })) : [];
    const lista = [...juguetes, ...REGALOS.filter(g => !(g.adulto && r.edad < 18))];
    Modal.mostrar({ ic: '🎁', titulo: `Un regalo para ${r.nombre}`, opciones: [...lista.map(g => { const c = Math.round(g.c * Math.max(eco(), 0.5) * this.rebaja()); return { t: `${g.ic} ${g.n} — ${fmt$(c)}`, dis: p.dinero < c, fn: () => {
      if (!usar('ccRegalo' + r.id, 2)) return;
      p.dinero -= c; r.cercania = clamp(r.cercania + g.cer + R.int(-2, 3));
      if (typeof Memoria !== 'undefined' && c >= 300) Memoria.anotar(r, 'regalo', `${g.ic} ${g.n}`);
      mod({ felicidad: 2, karma: 1 });
      log(`🎁 Le regalaste ${g.n.charAt(0).toLowerCase() + g.n.slice(1)} a ${r.nombre}. ${R.pick(['Le brillaron los ojos.', 'Te abrazó fuerte.', 'No se lo esperaba.', 'Dijo que era el mejor regalo del año.'])}`, 'bueno');
    } }; }), { t: 'Cancelar', fn: () => {} }] });
  },
  /* Efectos de lo que tienes, cada año */
  anual() {
    const p = S.p, c = p.compras; if (!c) return;
    const acum = {};
    for (const it of this.mias()) if (it.anual) for (const k in it.anual) acum[k] = (acum[k] || 0) + it.anual[k];
    if (acum.ahorro) { p.dinero += Math.round(acum.ahorro * eco()); delete acum.ahorro; }
    const m = {}; for (const k in acum) { const v = acum[k], ent = Math.trunc(v) + (R.chance(Math.abs(v % 1)) ? Math.sign(v) : 0); if (ent) m[k] = ent; }
    if (Object.keys(m).length) mod(m);
    // Las cosas se gastan: de vez en cuando algo se rompe
    const rompibles = this.mias().filter(it => ['tablet', 'audifonos', 'tv', 'dron', 'reloj', 'parlante', 'lector', 'pcgamer'].includes(it.id) && S.anio - c[it.id] >= 5);
    if (rompibles.length && R.chance(0.2)) { const it = R.pick(rompibles); delete c[it.id]; log(`🔧 Tu ${it.n.toLowerCase()} dejó de funcionar después de tantos años.`, 'malo'); }
  },
};

LOGROS.push({ id: 'comprador', ic: '🛍️', n: 'Comprador compulsivo', d: 'Haz 30 compras en el centro comercial en una vida.' });
INDICE_ACCIONES.push(['Centro comercial compras ropa regalo tecnología experiencias', '🏬 Centro comercial', () => CentroComercial.abrir()]);

/* Rebajas anunciadas en las noticias y un evento de compras */
TITULARES.push(() => 'Llega el "Viernes Negro": filas desde la madrugada en todos los centros comerciales.');
EVENTOS.push(
  { id: 'e_rebajas', edad: [14, 90], p: 0.05, fn: p => { const t = R.pick(TIENDAS.filter(t => !t.cond && !(t.edad && p.edad < t.edad))), it = R.pick(t.items.filter(i => !(i.edad && p.edad < i.edad))), c = Math.round(CentroComercial.precio(it) * 0.5); _m('🏷️', '¡Oferta relámpago!', `En ${t.n} hay ${it.ic} ${it.n.toLowerCase()} a mitad de precio: ${fmt$(c)}.`, [
    op('¡Lo compro!', () => { if (p.dinero < c) return toast('No te alcanza.'); p.dinero -= c; if (it.ef) mod(it.ef); if (it.hab) Habilidades.ganar(it.hab[0], it.hab[1], true); if (!it.exp) { p.compras = p.compras || {}; p.compras[it.id] = S.anio; } if (it.fn) it.fn(p); else log(`🏷️ Aprovechaste la oferta: ${it.n.toLowerCase()} a mitad de precio.`, 'bueno'); }),
    op('No lo necesito', () => mod({ inteligencia: 0 })),
  ]); } },
  { id: 'e_compraImpulsiva', edad: [16, 80], p: 0.03, fn: p => _m('💳', 'Compra a medianoche', 'Son las 2 de la mañana y llevas una hora mirando una tienda en línea.', [
    op('Comprar todo lo del carrito', () => { const m = _plata(R.int(200, 1500)); p.dinero -= m; mod({ felicidad: 4 }); log(`💳 Hiciste una compra impulsiva de ${fmt$(m)} a medianoche. Llegó un paquete enorme.`); if (R.chance(0.3)) log('Al abrirlo, no recordabas haber pedido la mitad de las cosas.', 'malo'); }),
    op('Cerrar la app y dormir', () => { mod({ inteligencia: 1, salud: 1 }); log('Cerraste la tienda en línea y te fuiste a dormir. Tu cuenta te lo agradece.', 'bueno'); }),
  ]) },
);
