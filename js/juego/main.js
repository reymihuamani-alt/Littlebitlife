'use strict';
/* =========================================================
   INICIO, MENÚ, MODO DIOS Y ARRANQUE
   ========================================================= */
const ORIGENES = [['azar', '🎲 Al azar'], ['pobre', '🪙 Humilde'], ['media', '🏘️ Clase media'], ['alta', '🏡 Acomodada'], ['rica', '💰 Muy rica']];

const Inicio = {
  sel: { objetivo: 'libre' },
  mostrar() {
    const el = $('#inicio');
    el.dataset.modo = 'inicio';
    S = null;
    $('#app').classList.add('oculto');
    Panel.cerrar();
    const ranuras = Partidas.lista();
    const g = R.chance(0.5) ? 'M' : 'F';
    el.innerHTML = `<div class="inicio-caja">
      <div class="logo"><div id="logo-escena"></div><h1><span>Otra</span> Vida</h1><p>Un simulador de vida real: cada decisión cuenta.</p></div>
      ${typeof Creditos !== 'undefined' && Creditos.vidas().length ? `<div class="seccion">Tus últimas vidas</div><div class="ultimas-vidas">${Creditos.vidas().map(v => `<div class="vida-mini"><em>${v.e >= 80 ? '🌳' : v.e >= 50 ? '🕊️' : '🥀'}</em><b>${esc(v.n)}</b><span>${v.e} años · ${v.a - v.e}–${v.a}</span><span>${esc(v.c)}</span></div>`).join('')}</div>` : ''}
      <div class="inicio-rapido">${(() => { const v = ranuras.find(r => r.s && r.s.p.vivo); return v ? `<button class="btn ok grande" id="btn-seguir" data-cont="${v.n}">▶ Seguir con ${esc(v.s.p.nombre)} (${v.s.p.edad} años)</button>` : ''; })()}
        <button class="btn ${ranuras.some(r => r.s && r.s.p.vivo) ? 'sec' : 'ok grande'}" id="btn-rapido">👶 Nacer ya (vida al azar)</button>
        <button class="btn sec" id="btn-ir-crear">✏️ Crear mi personaje</button></div>
      <div class="tarjeta"><h3>💾 Tus partidas</h3>${ranuras.map(({ n, s }) => s ? `<div class="ranura"><button class="btn ${s.p.vivo ? 'ok' : 'sec'}" data-cont="${n}" ${s.p.vivo ? '' : 'disabled'}>${s.p.vivo ? '▶️' : '🪦'} ${esc(s.p.nombre)} ${esc(s.p.apellido)} · ${s.p.edad} años ${PAISES[s.p.pais] ? PAISES[s.p.pais].bandera : ''}${s.p.generacion > 1 ? ` · gen. ${s.p.generacion}` : ''}${s.p.vivo ? '' : ' (terminada)'}</button><button class="btn sec" data-del="${n}" aria-label="Borrar ranura ${n}">🗑️</button></div>` : `<p class="nota">Ranura ${n}: vacía</p>`).join('')}<button class="btn sec" id="btn-importar">📥 Importar una partida</button></div>
      ${Semanal.tarjeta()}
      <div class="tarjeta" id="t-crear"><h3>1. ¿Quién serás?</h3>
        <div class="fila2"><label class="campo">Nombre<input id="i-nombre" maxlength="20" placeholder="Al azar"></label><label class="campo">Apellido<input id="i-apellido" maxlength="24" placeholder="Al azar"></label></div>
        <div class="fila2"><label class="campo">Género<select id="i-genero"><option value="M" ${g === 'M' ? 'selected' : ''}>Masculino</option><option value="F" ${g === 'F' ? 'selected' : ''}>Femenino</option></select></label>
        <label class="campo">País<select id="i-pais">${Object.keys(PAISES).map(k => `<option ${k === 'Perú' ? 'selected' : ''}>${k}</option>`).join('')}</select></label></div>
        <div class="fila2"><label class="campo">Dificultad<select id="i-dif">${Object.entries(DIFICULTADES).map(([k, t]) => `<option value="${k}" ${k === 'realista' ? 'selected' : ''}>${t}</option>`).join('')}</select></label>
        <label class="campo">Guardar en<select id="i-slot">${ranuras.map(({ n, s }) => `<option value="${n}" ${n === Partidas.libre() ? 'selected' : ''}>Ranura ${n}${s ? (s.p.vivo ? ' (reemplaza a ' + esc(s.p.nombre) + ')' : ' (terminada)') : ''}</option>`).join('')}</select></label></div>
        ${Eras.selector()}
        <label class="campo">Origen familiar<select id="i-origen">${ORIGENES.map(([v, t]) => `<option value="${v}">${t}</option>`).join('')}</select></label>
        <label class="chk" id="i-real-fila"><input type="checkbox" id="i-real"> 👑 Nacer en la familia real</label>
        ${Legado.tiene('genes') ? `<label class="campo">🧬 Buenos genes (+20)<select id="i-genes">${['felicidad', 'salud', 'inteligencia', 'apariencia'].map(k => `<option value="${k}">${NOMBRE_STAT[k]}</option>`).join('')}</select></label>` : ''}
        ${Legado.tiene('destino') ? `<label class="campo">🎯 Destino: elige un rasgo<select id="i-rasgo">${Object.entries(RASGOS_VIDA).filter(([, r]) => r.pos !== false).map(([k, r]) => `<option value="${k}">${r.ic} ${r.n}</option>`).join('')}</select></label>` : ''}
      </div>
      <div class="tarjeta"><h3>2. Elige primero tu objetivo</h3><p class="nota" style="margin-top:-4px">Lo más importante de una buena estrategia: ¿qué quieres lograr en esta vida? Tus decisiones serán más fáciles.</p>
        <div class="objetivos">${OBJETIVOS.map(o => `<button class="obj ${o.id === this.sel.objetivo ? 'sel' : ''}" data-obj="${o.id}"><b>${o.ic} ${o.nombre}</b>${o.desc}</button>`).join('')}</div>
        <p class="nota" id="i-consejo"></p>
      </div>
      <div class="tarjeta"><h3>3. ¿Un reto extra? (opcional)</h3>
        <label class="campo"><select id="i-reto">${RETOS.map(r => `<option value="${r.id}">${r.ic} ${r.nombre}${r.desc ? ' — ' + r.desc : ''}</option>`).join('')}</select></label>
      </div>
      <button class="btn ok" id="btn-empezar">👶 Nacer</button>
      <button class="btn sec" id="btn-azar">🎲 Vida completamente aleatoria</button>
      <button class="btn sec" id="btn-legado-ini">🏛️ Legado: ${Legado.cargar().puntos} puntos · ${Legado.cargar().cintas.length}/${CINTAS.length} cintas</button>
      <button class="btn sec" id="btn-finales-ini">🎬 Galería de finales (${Finales.lista().length}/${FINALES.length})</button>
      <button class="btn sec" id="btn-logros-ini">🏆 Logros (${Estado.logros().length}/${LOGROS.length})</button>
      <p class="nota" style="text-align:center;margin-top:16px">Tus partidas se guardan solas en este navegador. Exporta las importantes desde el menú para no perderlas.</p>
    </div>`;
    el.classList.remove('oculto'); el.scrollTop = 0;
    const realFila = $('#i-real-fila');
    const actReal = () => { realFila.style.display = PAISES[$('#i-pais').value].monarquia ? '' : 'none'; if (!PAISES[$('#i-pais').value].monarquia) $('#i-real').checked = false; };
    $('#i-pais').onchange = actReal; actReal();
    if (typeof Pixel !== 'undefined') try { Pixel.portada($('#logo-escena')); } catch (e) { }
    const consejo = () => { const o = OBJETIVOS.find(x => x.id === this.sel.objetivo); $('#i-consejo').innerHTML = o.stats.length ? `💡 Para esta meta, prioriza: <b>${o.stats.map(s => NOMBRE_STAT[s]).join(', ')}</b>. Prepárate desde la infancia.` : ''; };
    consejo();
    el.querySelectorAll('[data-obj]').forEach(b => b.onclick = () => { el.querySelectorAll('[data-obj]').forEach(x => x.classList.remove('sel')); b.classList.add('sel'); this.sel.objetivo = b.dataset.obj; consejo(); });
    el.querySelectorAll('[data-cont]').forEach(b => b.onclick = () => { S = Partidas.leer(+b.dataset.cont); S.slot = +b.dataset.cont; const rec = S.recuperada; delete S.recuperada; this.entrarJuego(); if (rec) toast('🛟 La partida estaba dañada: se recuperó la copia anterior.'); });
    el.querySelectorAll('[data-del]').forEach(b => b.onclick = () => Modal.mostrar({ ic: '🗑️', titulo: '¿Borrar esta partida?', texto: '<p>No se puede deshacer. Si quieres conservarla, expórtala antes desde el menú.</p>', opciones: [{ t: 'Borrar', cls: 'peligro', fn: () => { Partidas.borrar(+b.dataset.del); this.mostrar(); } }, { t: 'Cancelar' }] }));
    $('#btn-importar').onclick = () => Partidas.importar(() => this.mostrar());
    $('#btn-empezar').onclick = () => {
      const genero = $('#i-genero').value, paisN = $('#i-pais').value, origen = $('#i-origen').value;
      Estado.nuevaVida({ nombre: $('#i-nombre').value.trim() || null, apellido: $('#i-apellido').value.trim() || null, genero, pais: paisN, real: $('#i-real').checked, clase: origen === 'azar' ? null : origen, objetivo: this.sel.objetivo, reto: $('#i-reto').value, genes: $('#i-genes') ? $('#i-genes').value : null, rasgo: $('#i-rasgo') ? $('#i-rasgo').value : null, era: $('#i-era').value, dif: $('#i-dif').value, slot: +$('#i-slot').value });
      this.entrarJuego();
    };
    $('#btn-rapido').onclick = () => $('#btn-azar').click();
    $('#btn-ir-crear').onclick = () => $('#t-crear').scrollIntoView({ behavior: Ajustes.reducido() ? 'auto' : 'smooth', block: 'start' });
    $('#btn-azar').onclick = () => {
      const paisN = R.pick(Object.keys(PAISES));
      Estado.nuevaVida({ genero: R.chance(0.5) ? 'M' : 'F', pais: paisN, real: PAISES[paisN].monarquia && R.chance(0.04), objetivo: R.pick(OBJETIVOS).id, dif: $('#i-dif').value, slot: +$('#i-slot').value });
      this.entrarJuego();
    };
    $('#btn-logros-ini').onclick = () => Objetivos.panelLogros();
    $('#btn-finales-ini').onclick = () => Finales.abrir();
    $('#btn-semanal').onclick = () => Semanal.empezar(+$('#i-slot').value);
    $('#i-era').onchange = () => { $('#i-era-d').textContent = ERAS[$('#i-era').value].d; };
    $('#btn-legado-ini').onclick = () => { Panel.alCerrar = () => Inicio.mostrar(); Legado.panel(); };
  },
  entrarJuego() {
    $('#inicio').classList.add('oculto'); $('#inicio').dataset.modo = '';
    $('#app').classList.remove('oculto');
    Modal.cola = []; Modal.activo = false; $('#modal-fondo').classList.add('oculto');
    Estado.guardar();
    Efectos.reiniciar();
    actualizar();
  },
};

/* ---------- Menú ---------- */
const Menu = {
  abrir() {
    if (!S) return;
    Panel.abrir('Menú', () => {
      const p = S.p, ob = OBJETIVOS.find(o => o.id === p.objetivo), re = RETOS.find(r => r.id === p.reto);
      return [
        { sec: 'Tu vida' },
        { ic: ob.ic, t: `Objetivo: ${ob.nombre}`, s: `${ob.desc} · ${Objetivos.pista()}`, der: p.objCumplido ? '✅' : '', fn: () => this.cambiarObjetivo() },
        re.id !== 'ninguno' ? { ic: re.ic, t: `Reto: ${re.nombre}`, s: re.desc, der: p.retoCumplido ? '✅' : '' } : null,
        { ic: '🎓', t: 'Habilidades', s: Object.keys(HABILIDADES).filter(k => Habilidades.nivel(k) > 0).map(k => `${HABILIDADES[k].ic}${Habilidades.nivel(k)}`).join(' ') || 'Aún sin entrenar', fn: () => Habilidades.panel() },
        { ic: '🧬', t: 'Tus rasgos', s: `${(p.rasgos || []).filter(x => x.visto).length}/${(p.rasgos || []).length} descubiertos`, fn: () => Rasgos.panel() },
        { ic: '🏛️', t: 'Legado', s: `${Legado.cargar().puntos} puntos · mejoras para tus próximas vidas`, fn: () => Legado.panel() },
        { ic: '📊', t: 'Estadísticas de la vida', fn: () => this.estadisticas() },
        { ic: '🎬', t: 'Galería de finales', s: `${Finales.lista().length}/${FINALES.length} finales descubiertos`, fn: () => Finales.abrir() },
        { ic: '🪪', t: 'Mi perfil', s: 'Tus estadísticas, personalidad, dinero, salud y récords', fn: () => Perfil.abrir() },
        { ic: '🌳', t: 'Árbol familiar', s: `${(S.p.generacion || 1)}.ª generación · metas de la dinastía`, fn: () => Dinastia.abrir() },
        { ic: '📔', t: 'Álbum de fotos', s: `${(S.p.album || []).length} fotos de tu vida`, fn: () => Album.abrir() },
        { ic: '🏆', t: 'Logros', s: `${Estado.logros().length}/${LOGROS.length}`, fn: () => Objetivos.panelLogros() },
        { ic: '📖', t: 'Guía y estrategia', fn: () => this.guia() },
        { sec: 'Opciones' },
        { ic: '⚡', t: 'Modo Dios', s: p.dios ? 'Activo (los logros están desactivados)' : 'Edita tus estadísticas. Desactiva los logros de esta vida.', fn: () => this.dios() },
        Legado.tiene('portal') ? { ic: '🌀', t: 'Usar la llave del multiverso', s: p.cont.llaveUsada ? 'Ya la usaste en esta vida' : 'Una vez por vida: abre un portal a otras versiones de ti', dis: p.cont.llaveUsada ? 'Ya la usaste en esta vida.' : p.edad < 16 ? 'Desde los 16 años.' : p.carcel ? 'Estás en prisión.' : false, fn: () => { p.cont.llaveUsada = true; Panel.cerrar(); Multiverso.abrir('Giras la llave en el aire y el espacio se abre como una cortina'); } } : null,
        { ic: '⚙️', t: 'Ajustes', s: 'Animaciones, ventanas, sonido, moneda, tema', fn: () => Ajustes.panel() },
        { ic: '📤', t: 'Exportar partida', s: 'Un código para guardar o pasar a otro dispositivo', fn: () => Partidas.exportar() },
        { ic: '💾', t: 'Guardar partida', fn: () => { Estado.guardar(); toast('💾 Partida guardada'); } },
        { ic: '🆕', t: 'Nueva vida', cls: 'peligro', fn: () => Modal.mostrar({ ic: '🆕', titulo: '¿Empezar de nuevo?', texto: '<p>Se perderá la vida actual.</p>', opciones: [{ t: 'Sí, nueva vida', cls: 'peligro', fn: () => { Estado.borrar(); Inicio.mostrar(); } }, { t: 'Cancelar' }] }) },
      ];
    });
  },
  cambiarObjetivo() {
    const p = S.p;
    Modal.mostrar({ ic: '🎯', titulo: 'Cambiar objetivo', texto: '<p>Puedes cambiar de meta en cualquier momento.</p>', opciones: OBJETIVOS.map(o => ({ t: `${o.ic} ${o.nombre}`, fn: () => { p.objetivo = o.id; p.objCumplido = false; log(`🎯 Nueva meta: <b>${o.nombre}</b>.`, 'raro'); Objetivos.revisar(); } })) });
  },
  estadisticas() {
    Panel.abrir('Estadísticas', () => {
      const p = S.p, c = p.cont;
      return [
        { kv: [['Edad', p.edad], ['País', `${PAISES[p.pais].bandera} ${p.pais}`], ['Generación', p.generacion], ['Dificultad', DIFICULTADES[S.dif || 'realista']], ['Origen', { pobre: 'Humilde', media: 'Clase media', alta: 'Acomodada', rica: 'Muy rica', real: 'Realeza' }[p.clase]], ['Reputación del apellido', `${Vida.textoReputacion(p.apellidoRep || 0)} (${p.apellidoRep || 0})`], ['Patrimonio neto', fmt$(patrimonio())], ['Patrimonio máximo', fmt$(c.maxPatrimonio)], ['Karma', p.st.karma + '%']] },
        { kv: [['Parejas', c.parejas], ['Matrimonios', c.matrimonios], ['Hijos', c.hijos], ['Viajes', c.viajes], ['Profesiones', c.profesiones.length], ['Películas', c.peliculas], ['Donado', fmt$(c.donado)]] },
        { kv: [['Delitos', c.crimenes], ['Antecedentes', p.antecedentes], ['Años en prisión', c.aniosCarcel], ['Fugas', c.fugas], ['Cirugías estéticas', c.cirugias]] },
        { kv: [['Economía', { normal: 'Estable', recesion: '📉 Recesión', auge: '📈 Auge' }[S.eco.estado]], ['Gastos de vida', fmt$(Finanzas.gastosVida()) + '/año']] },
      ];
    });
  },
  guia() {
    Panel.abrir('Guía y estrategia', () => [
      { info: '<b>1. Elige un objetivo.</b> Un futuro médico necesita un camino distinto al de un multimillonario, una supermodelo o un presidente. Decide qué quieres lograr y construye tu vida alrededor de eso.' },
      { info: '<b>2. No maximices todo.</b> 😊 Felicidad y ❤️ Salud sostienen tu vida; 🧠 Inteligencia abre carreras profesionales; ✨ Apariencia ayuda en modelaje, actuación y citas; 🌟 Fama es clave para celebridades y política. 😣 El estrés alto enferma.' },
      { info: '<b>3. Prepárate temprano.</b> Estudia en la escuela, únete a clubes y elige bien tu carrera universitaria. Muchas metas se deciden antes de los 18.' },
      { info: '<b>4. Salario ≠ riqueza.</b> Un buen sueldo te da comodidad, pero para fortunas enormes necesitas negocios, inversiones, bienes raíces o herencias. Vigila tus gastos y deudas.' },
      { info: '<b>5. Rutas especiales.</b> Modelaje (castings: lee el brief), actuación (audiciones), cine (guion + elenco + tendencias), política (concejal → presidente), astronauta (STEM + posgrado + salud), MMA (entrena y lee al rival), realeza (nace o cásate en la nobleza), crimen organizado (respeto, calor policial y lavado).' },
      { info: '<b>6. No descuides tu vida personal.</b> Pareja, hijos, amigos y salud importan. Al morir, puedes continuar como uno de tus hijos y construir una dinastía.' },
      { info: '<b>7. La vida real tiene sorpresas.</b> Recesiones, terremotos, pandemias, estafas, accidentes, inflación… Ten un colchón de ahorro y diversifica.' },
    ]);
  },
  dios() {
    const p = S.p;
    const ks = ['felicidad', 'salud', 'inteligencia', 'apariencia', 'estres', 'fama', 'karma'];
    Modal.mostrar({
      ic: '⚡', titulo: 'Modo Dios', texto: '<p>Ajusta tu personaje. Usarlo desactiva los logros en esta vida.</p>',
      html: ks.map(k => `<label class="campo">${NOMBRE_STAT[k]}: <b id="dv-${k}">${p.st[k]}</b><input type="range" min="0" max="100" value="${p.st[k]}" id="d-${k}" oninput="document.getElementById('dv-${k}').textContent=this.value"></label>`).join('') + `<label class="campo">💵 Dinero<input type="number" id="d-dinero" value="${p.dinero}"></label><label class="chk"><input type="checkbox" id="d-lic" ${p.licencia ? 'checked' : ''}> Licencia de conducir</label><label class="chk"><input type="checkbox" id="d-ant"> Borrar antecedentes penales</label>`,
      opciones: [{ t: 'Aplicar', cls: 'ok', fn: () => {
        p.dios = true;
        for (const k of ks) p.st[k] = clamp(+$('#d-' + k).value);
        p.dinero = Math.round(+$('#d-dinero').value || 0);
        p.licencia = $('#d-lic').checked;
        if ($('#d-ant').checked) p.antecedentes = 0;
        log('⚡ Usaste el Modo Dios.', 'raro');
      } }, { t: 'Cancelar' }],
    });
  },
};

/* ---------- Arranque ---------- */
document.addEventListener('DOMContentLoaded', () => {
  try { const t = localStorage.getItem('otravida_tema'); if (t) document.documentElement.dataset.theme = t; if (localStorage.getItem('otravida_neon')) { document.documentElement.dataset.neon = '1'; document.documentElement.dataset.theme = 'dark'; } } catch (e) {}
  document.querySelectorAll('#nav button').forEach(b => b.onclick = () => {
    if (!S || Modal.activo) return;
    if (!S.p.vivo) return Vida.mostrarMuerte();
    const n = b.dataset.nav;
    if (n === 'edad') return Vida.cumplirAnios();
    Panel.cerrar();
    if (n === 'ocupacion') Ocupacion.abrir();
    if (n === 'bienes') Finanzas.panel();
    if (n === 'relaciones') Relaciones.panel();
    if (n === 'actividades') Actividades.panel();
  });
  $('#btn-menu').onclick = () => Menu.abrir();
  // Tocar tu retrato, tu nombre o tus estadísticas abre tu perfil
  const perfil = () => { if (S && S.p && !Modal.activo) { Panel.cerrar(); Perfil.abrir(); } };
  for (const id of ['#avatar', '#identidad', '#stats']) { const el = $(id); el.onclick = perfil; el.setAttribute('role', 'button'); el.title = 'Ver mi perfil'; }
  $('#avatar').setAttribute('aria-label', 'Ver mi perfil'); $('#avatar').tabIndex = 0;
  $('#avatar').onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') perfil(); };
  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js').catch(() => {});
  $('#btn-guia').onclick = () => { if (S && S.p && S.p.vivo && !Modal.activo) { Panel.cerrar(); Guia.panel(); } };
  // Toque suave en cada botón y música de fondo tras el primer gesto
  document.addEventListener('click', e => { if (e.target.closest('button, .item, .opcion')) Sonido.tocar('toque'); }, true);
  Melodia.preparar();
  Inicio.mostrar();
});
