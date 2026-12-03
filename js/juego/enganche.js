/* =========================================================
   ENGANCHE: épocas de nacimiento, reto semanal y galería
   de finales raros.
   ========================================================= */

/* ---------- Épocas de nacimiento ---------- */
const ERAS = {
  1950: { ic: '📻', n: 'Posguerra (1950)', d: 'Menos esperanza de vida, sin internet hasta la adultez; vivirás la crisis del petróleo y la llegada de la tecnología.', esperanza: -6 },
  1975: { ic: '📼', n: 'Generación X (1975)', d: 'Creces sin celular, llegas joven a la fiebre de las puntocom y a la burbuja inmobiliaria.', esperanza: -3 },
  2000: { ic: '💿', n: 'Milenio (2000)', d: 'Nativo digital: vivirás la burbuja de 2008, la pandemia y la era de las redes.', esperanza: 0 },
  2026: { ic: '📱', n: 'Hoy (2026)', d: 'El presente: el futuro está por escribirse.', esperanza: 0 },
  2050: { ic: '🤖', n: 'Futuro (2050)', d: 'Medicina avanzada (+5 años de vida), robots en todas partes y fiebres tecnológicas más frecuentes.', esperanza: 5 },
};
/* Grandes épocas del mundo que ocurren en su año real */
const CALENDARIO_MUNDO = { 1973: 'energia', 1979: 'energia', 1989: 'inflacion', 1997: 'tecno', 2004: 'burbuja', 2020: 'pandemia', 2022: 'inflacion', 2023: 'tecno' };

const Eras = {
  de(s = S) { return ERAS[s.era] || ERAS[2026]; },
  /* Llamado cada año: épocas históricas en su fecha */
  anual() {
    const e = CALENDARIO_MUNDO[S.anio];
    if (e && S.anio < 2026) { Mundo.iniciar(e, e === 'burbuja' ? 4 : undefined); return true; }
    if (S.era == 2050 && R.chance(0.04)) Mundo.iniciar('tecno');
    return false;
  },
  /* Ajuste de la esperanza de vida (en años) */
  esperanza() { return S ? this.de().esperanza : 0; },
  selector() { return `<label class="campo">Época de nacimiento<select id="i-era">${Object.entries(ERAS).map(([k, e]) => `<option value="${k}" ${k === '2026' ? 'selected' : ''}>${e.ic} ${e.n}</option>`).join('')}</select></label><p class="nota" id="i-era-d">${ERAS[2026].d}</p>`; },
};

/* ---------- Reto semanal: todos empiezan la misma vida ---------- */
const Semanal = {
  clave: 'otravida_semanal',
  semana(d = new Date()) {
    const t = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
    const dia = t.getUTCDay() || 7; t.setUTCDate(t.getUTCDate() + 4 - dia);
    const ini = new Date(Date.UTC(t.getUTCFullYear(), 0, 1));
    return `${t.getUTCFullYear()}-S${String(Math.ceil(((t - ini) / 864e5 + 1) / 7)).padStart(2, '0')}`;
  },
  /* La vida de la semana sale de la fecha: mismo personaje, país, origen, época, objetivo y reto para todos */
  config() {
    const sem = this.semana(), rnd = semilla('semanal' + sem), pick = a => a[Math.floor(rnd() * a.length)];
    const genero = rnd() < 0.5 ? 'M' : 'F', pais = pick(Object.keys(PAISES));
    const obj = pick(OBJETIVOS.filter(o => o.id !== 'libre' && o.id !== 'superviviente'));
    const reto = pick(RETOS.filter(r => r.id !== 'ninguno'));
    return { sem, genero, pais, nombre: pick(NOMBRES[genero]), apellido: pick(PAISES[pais].ingles ? APELLIDOS_EN : APELLIDOS), clase: pick(['pobre', 'pobre', 'media', 'media', 'alta']), objetivo: obj.id, reto: reto.id, era: pick(['1975', '2000', '2026', '2026', '2050']), dif: 'realista', semanal: sem };
  },
  datos() { try { return JSON.parse(localStorage.getItem(this.clave) || '{}'); } catch (e) { return {}; } },
  tarjeta() {
    const c = this.config(), d = this.datos(), ob = OBJETIVOS.find(o => o.id === c.objetivo), re = RETOS.find(r => r.id === c.reto), mejor = d[c.sem];
    return `<div class="tarjeta semanal"><h3>📅 Reto de la semana <small class="gris">${c.sem}</small></h3>
      <p>Todos empiezan igual: <b>${esc(c.nombre)} ${esc(c.apellido)}</b>, ${PAISES[c.pais].bandera} ${c.pais}, ${ERAS[c.era].ic} ${ERAS[c.era].n}, origen ${c.clase}.</p>
      <p>${ob.ic} Objetivo: <b>${ob.nombre}</b> · ${re.ic} Reto: <b>${re.nombre}</b></p>
      ${mejor ? `<p>🏅 Tu mejor puntaje esta semana: <b>${mejor.pts}</b> (${esc(mejor.n)}, ${mejor.edad} años)</p>` : ''}
      <button class="btn ok" id="btn-semanal">📅 Jugar el reto semanal</button></div>`;
  },
  empezar(slot) { const c = this.config(); Estado.nuevaVida({ ...c, slot }); S.semanal = c.sem; Inicio.entrarJuego(); log(`📅 <b>Reto semanal ${c.sem}</b>: todos los jugadores empiezan esta misma vida. ¿Quién llegará más lejos?`, 'raro'); },
  /* Puntaje final de la vida (para comparar) */
  puntaje(p) {
    const fel = p.cont.anios ? p.cont.sumaFel / p.cont.anios : p.st.felicidad;
    let pts = Math.round(p.edad * 4 + fel * 3 + Math.log10(Math.max(10, p.cont.maxPatrimonio || patrimonio())) * 40 + p.st.fama + p.st.karma / 2);
    if (p.objCumplido) pts += 250; if (p.retoCumplido) pts += 200;
    return pts;
  },
  registrar() {
    if (!S.semanal) return null;
    const p = S.p, pts = this.puntaje(p), d = this.datos(), prev = d[S.semanal];
    const nuevo = !prev || pts > prev.pts;
    if (nuevo) d[S.semanal] = { pts, n: `${p.nombre} ${p.apellido}`, edad: p.edad };
    for (const k of Object.keys(d)) if (k < this.semana(new Date(Date.now() - 70 * 864e5))) delete d[k];
    try { localStorage.setItem(this.clave, JSON.stringify(d)); } catch (e) {}
    return { pts, nuevo, sem: S.semanal };
  },
  htmlFinal() {
    const r = S.p.semanalRes || (S.p.semanalRes = this.registrar());
    if (!r) return '';
    return `<div class="tarjeta semanal" style="text-align:center"><h3>📅 Reto semanal ${r.sem}</h3><div class="puntaje">${r.pts}</div><p>${r.nuevo ? '🏅 ¡Tu mejor puntaje de la semana!' : `Tu récord sigue siendo ${this.datos()[r.sem].pts}.`}</p><button class="btn sec" id="btn-semanal-comp">📤 Compartir mi resultado</button></div>`;
  },
  compartir() {
    const p = S.p, r = p.semanalRes, ob = OBJETIVOS.find(o => o.id === p.objetivo);
    const txt = `📅 Otra Vida · Reto semanal ${r.sem}\n${p.nombre} ${p.apellido} vivió ${p.edad} años\n${ob.ic} ${ob.nombre}: ${p.objCumplido ? '✅' : '❌'}\n🏅 ${r.pts} puntos\n¿Puedes superarme?`;
    if (navigator.share) navigator.share({ text: txt }).catch(() => {});
    else { try { navigator.clipboard.writeText(txt).then(() => toast('📋 Resultado copiado'), () => toast(txt)); } catch (e) { toast(txt); } }
  },
};

/* ---------- Galería de finales raros ---------- */
const FINALES = [
  { id: 'centenario', ic: '🎂', n: 'Centenari@', r: 3, pista: 'Vive muchísimo.', ok: p => p.edad >= 100 },
  { id: 'joven', ic: '🥀', n: 'Se fue demasiado pronto', r: 1, pista: 'Una vida muy corta.', ok: p => p.edad < 25 },
  { id: 'carcel', ic: '⛓️', n: 'Murió tras las rejas', r: 2, pista: 'Termina tus días en prisión.', ok: p => !!p.carcel },
  { id: 'espacio', ic: '🚀', n: 'Polvo de estrellas', r: 4, pista: 'Muere lejos de la Tierra.', ok: p => /espacial/.test(p.causa || '') },
  { id: 'asesino', ic: '🔪', n: 'Víctima del asesino', r: 3, pista: 'El asesino de la ciudad te encuentra.', ok: p => /ataque de /.test(p.causa || '') && !/suministros/.test(p.causa) },
  { id: 'apocalipsis', ic: '🧟', n: 'No sobrevivió al fin del mundo', r: 3, pista: 'El mundo se acaba contigo dentro.', ok: p => !!S.apoc },
  { id: 'monarca', ic: '👑', n: 'Murió en el trono', r: 4, pista: 'Reina hasta el final.', ok: p => p.esp && p.esp.realeza && p.esp.realeza.monarca },
  { id: 'presidente', ic: '🏛️', n: 'Presidente de la nación', r: 3, pista: 'Llega al cargo más alto.', ok: p => (p.cont.cargos || []).includes('presidente') },
  { id: 'multimillonario', ic: '💎', n: 'Multimillonari@', r: 4, pista: 'Muere con una fortuna de mil millones.', ok: p => patrimonio() >= 1e9 },
  { id: 'calle', ic: '🛌', n: 'Sin techo', r: 2, pista: 'Termina viviendo en la calle.', ok: p => p.vivienda === 'calle' },
  { id: 'solo', ic: '🐈', n: 'Solitari@ con gatos', r: 2, pista: 'Nunca te casas y llegas a viej@ con mascotas.', ok: p => p.edad >= 70 && !p.cont.matrimonios && p.mascotas.some(m => m.vivo) },
  { id: 'patriarca', ic: '👨‍👩‍👧‍👦', n: 'Gran familia', r: 2, pista: 'Ten muchos hijos.', ok: p => p.cont.hijos >= 6 },
  { id: 'capo', ic: '🕶️', n: 'Leyenda del hampa', r: 4, pista: 'Llega a lo más alto del crimen organizado.', ok: p => p.esp && p.esp.org && p.esp.org.rango >= 4 },
  { id: 'estrella', ic: '🌟', n: 'Ícono mundial', r: 3, pista: 'Muere siendo una celebridad absoluta.', ok: p => p.st.fama >= 95 },
  { id: 'santo', ic: '😇', n: 'Alma pura', r: 3, pista: 'Termina con karma perfecto.', ok: p => p.st.karma >= 95 },
  { id: 'villano', ic: '😈', n: 'Villano', r: 3, pista: 'Termina con el peor karma posible.', ok: p => p.st.karma <= 5 },
  { id: 'feliz', ic: '😊', n: 'Una vida feliz', r: 2, pista: 'Mantén la felicidad alta toda la vida.', ok: p => p.cont.anios >= 50 && p.cont.sumaFel / p.cont.anios >= 80 },
  { id: 'rival', ic: '⚔️', n: 'Rival derrotado', r: 3, pista: 'Gánale de lejos a tu rival de toda la vida.', ok: p => p.rel.some(r => r.tipo === 'rival' && (r.misPuntos || 0) >= (r.puntos || 0) + 5) },
  { id: 'amigos', ic: '🕊️', n: 'De enemigos a amigos', r: 3, pista: 'Tu rival termina siendo tu amigo.', ok: p => p.rel.some(r => r.exRival) },
  { id: 'tesoro', ic: '🗝️', n: 'El tesoro del bisabuelo', r: 3, pista: 'Sigue una vieja carta hasta el final.', ok: p => p.arcos && p.arcos.carta && !(p.hilos || []).some(h => h.id.startsWith('arco_carta')) && p.log.some(e => e.l.some(([t]) => /Encontraste lo que tu bisabuelo/.test(t))) },
  { id: 'nomada', ic: '🧳', n: 'Ciudadan@ del mundo', r: 2, pista: 'Vive en muchos lugares distintos.', ok: p => (p.ciudades || []).length >= 4 || p.cont.viajes >= 15 },
  { id: 'dinastia4', ic: '🌳', n: 'Patriarca de una dinastía', r: 4, pista: 'Muere siendo la cuarta generación o más.', ok: p => (p.generacion || 1) >= 4 },
  { id: 'contacto', ic: '💠', n: 'Contacto', r: 4, pista: 'Encuentra algo que no es de este mundo.', ok: p => !!p.contacto },
  { id: 'sefue', ic: '🌌', n: 'Se fue con ellos', r: 4, pista: 'Acepta una invitación desde las estrellas.', ok: p => !!(p.para && p.para.seFue) },
  { id: 'abducido', ic: '👽', n: 'Seis horas perdidas', r: 3, pista: 'Una luz blanca en tu habitación…', ok: p => !!(p.para && p.para.abducido) },
  { id: 'testigo', ic: '🛸', n: 'Testigo', r: 2, pista: 'Graba algo imposible en el cielo.', ok: p => !!(p.para && p.para.testigo) },
  { id: 'embrujado', ic: '🏚️', n: 'Sobreviviste a la casa', r: 2, pista: 'Llega al fondo del misterio de una casa embrujada.', ok: p => !!(p.para && p.para.casaFin === 'resuelto') },
  { id: 'fantasma', ic: '👻', n: 'Compañía del más allá', r: 3, pista: 'Comparte tu casa con alguien que ya no está vivo.', ok: p => !!(p.para && p.para.fantasma) },
  { id: 'pasado', ic: '📻', n: 'Hij@ de otra época', r: 2, pista: 'Nace a mitad del siglo pasado y llega a viej@.', ok: p => S.era == 1950 && p.edad >= 70 },
  { id: 'futuro', ic: '🤖', n: 'Visitante del futuro', r: 2, pista: 'Nace en el futuro y vive más de 90 años.', ok: p => S.era == 2050 && p.edad >= 90 },
];
const RAREZA_FINAL = ['', 'Común', 'Poco común', 'Raro', 'Legendario'];

const Finales = {
  clave: 'otravida_finales',
  lista() { try { return JSON.parse(localStorage.getItem(this.clave) || '[]'); } catch (e) { return []; } },
  /* Al morir: qué finales logró esta vida (y cuáles son nuevos) */
  registrar() {
    const p = S.p; if (p.finales) return p.finales;
    const l = this.lista(), logrados = FINALES.filter(f => { try { return f.ok(p); } catch (e) { return false; } }).map(f => f.id);
    const nuevos = logrados.filter(id => !l.includes(id));
    try { localStorage.setItem(this.clave, JSON.stringify([...l, ...nuevos])); } catch (e) {}
    p.finales = { logrados, nuevos };
    if (nuevos.length) { const lg = Legado.cargar(); const pts = nuevos.reduce((s, id) => s + FINALES.find(f => f.id === id).r * 3, 0); lg.puntos += pts; lg.total = (lg.total || 0) + pts; Legado.guardar(lg); p.finales.pts = pts; }
    return p.finales;
  },
  htmlFinal() {
    const f = this.registrar(); if (!f.logrados.length) return '';
    return `<div class="tarjeta" style="text-align:center"><h3>🎬 Finales de esta vida</h3>${f.logrados.map(id => { const x = FINALES.find(y => y.id === id); return `<span class="cinta ${f.nuevos.includes(id) ? '' : 'sec'}">${x.ic} ${x.n}${f.nuevos.includes(id) ? ' · ¡NUEVO!' : ''}</span>`; }).join(' ')}${f.pts ? `<p class="nota">+${f.pts} puntos de legado por finales nuevos.</p>` : ''}<button class="btn sec" id="btn-finales">🎬 Ver la galería de finales</button></div>`;
  },
  abrir() {
    const l = this.lista();
    Modal.mostrar({ ic: '🎬', titulo: `Galería de finales (${l.length}/${FINALES.length})`, clase: 'ancho', html: `<div class="galeria-finales">${FINALES.map(f => l.includes(f.id) ? `<div class="final r${f.r}"><div class="f-ic">${f.ic}</div><b>${f.n}</b><small>${RAREZA_FINAL[f.r]}</small></div>` : `<div class="final bloqueado"><div class="f-ic">❔</div><b>???</b><small>${f.pista}</small></div>`).join('')}</div>` });
  },
};
