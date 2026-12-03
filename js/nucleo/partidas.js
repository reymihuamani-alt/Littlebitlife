'use strict';
/* =========================================================
   PARTIDAS: 3 ranuras de guardado, exportar/importar como
   código de texto y migración de partidas antiguas.
   ========================================================= */
const RANURAS = 3;
const VERSION_PARTIDA = 5;
/* Cambios de formato entre versiones de la partida: cada función lleva de la versión N a la N+1.
   Si cambias la forma de guardar algo, añade aquí un paso nuevo y sube VERSION_PARTIDA. */
const MIGRACIONES = {
  3: s => { s.p.album = s.p.album || []; s.p.memoria = s.p.memoria || {}; },
  4: s => { if (!(s.p.cont.anios > 0)) s.p.cont.anios = s.p.cont.sumaFel ? Math.max(1, s.p.edad) : 0; s.era = s.era || '2026'; s.mundo = s.mundo || null; s.dinastia = s.dinastia || { millonarios: [] }; },
};
const Partidas = {
  clave(n) { return 'otravida_slot_' + n; },
  /* Partidas guardadas con versiones anteriores pasan a la ranura 1 */
  migrarAntigua() {
    try {
      const vieja = localStorage.getItem('otravida_partida_v1');
      if (vieja && !localStorage.getItem(this.clave(1))) localStorage.setItem(this.clave(1), vieja);
      if (vieja) localStorage.removeItem('otravida_partida_v1');
    } catch (e) {}
  },
  /* Lee una ranura; si está dañada, recupera la copia anterior */
  leer(n) {
    const abrir = clave => { const t = localStorage.getItem(clave); if (!t) return null; const s = JSON.parse(t); return s && s.p ? this.migrar(s) : null; };
    try { const s = abrir(this.clave(n)); if (s) return s; } catch (e) { Errores.registrar(e, 'leer ranura ' + n); }
    try { const s = abrir(this.clave(n) + '_prev'); if (s) { s.recuperada = true; return s; } } catch (e) {}
    return null;
  },
  lista() { this.migrarAntigua(); return Array.from({ length: RANURAS }, (_, i) => ({ n: i + 1, s: this.leer(i + 1) })); },
  libre() { const l = this.lista(); return (l.find(x => !x.s) || l.find(x => !x.s.p.vivo) || l[0]).n; },
  /* Guarda y conserva la versión anterior como copia de seguridad */
  guardar() {
    if (!S || !S.p) return;
    if (!S.slot) S.slot = this.libre();
    const k = this.clave(S.slot);
    try {
      const nuevo = JSON.stringify(S), viejo = localStorage.getItem(k);
      if (viejo && viejo !== nuevo) localStorage.setItem(k + '_prev', viejo);
      localStorage.setItem(k, nuevo);
    } catch (e) {
      Errores.registrar(e, 'guardar');
      if (!this._avisado) { this._avisado = true; toast('⚠️ No se pudo guardar: el almacenamiento está lleno. Exporta tu partida desde el menú.'); }
    }
  },
  borrar(n) { try { const k = this.clave(n ?? (S && S.slot)); localStorage.removeItem(k); localStorage.removeItem(k + '_prev'); } catch (e) {} },
  /* Completa campos que no existían en versiones anteriores */
  migrar(s) {
    const p = s.p;
    p.cont = { crimenes: 0, aniosCarcel: 0, fugas: 0, matrimonios: 0, parejas: 0, hijos: 0, donado: 0, viajes: 0, profesiones: [], cirugias: 0, peliculas: 0, sumaFel: 0, anios: 0, maxPatrimonio: 0, cargos: [], ...(p.cont || {}) };
    p.hab = p.hab || {}; p.hilos = p.hilos || []; p.rasgos = p.rasgos || []; p.coleccion = p.coleccion || []; p.objetos = p.objetos || {};
    p.usos = p.usos || {}; p.vistos = p.vistos || {}; p.hist = p.hist || [];
    p.esp = { modelo: null, actor: null, director: null, luchador: null, politica: null, org: null, realeza: null, astronauta: null, redes: null, futbol: null, musica: null, ...(p.esp || {}) };
    s.dif = s.dif || 'realista';
    s.v = Math.max(3, s.v || 3);
    while (s.v < VERSION_PARTIDA) { (MIGRACIONES[s.v] || (() => {}))(s); s.v++; }
    return s;
  },
  /* Exportar: un código que puedes copiar y guardar donde quieras */
  codigo() { return btoa(unescape(encodeURIComponent(JSON.stringify(S)))); },
  decodificar(t) { const s = JSON.parse(decodeURIComponent(escape(atob(t.trim())))); if (!s || !s.p || !s.p.nombre) throw new Error('inválido'); return this.migrar(s); },
  exportar() {
    if (!S || !S.p) return;
    const cod = this.codigo();
    Modal.mostrar({ ic: '📤', titulo: 'Exportar partida', texto: `<p>Copia este código y guárdalo donde quieras (notas, correo, WhatsApp). Con él puedes recuperar a <b>${esc(S.p.nombre)}</b> en cualquier dispositivo.</p>`,
      html: `<textarea id="m-cod" readonly style="width:100%;height:110px;font-size:11px;border-radius:10px;padding:8px;background:var(--sup2);color:var(--txt);border:1px solid var(--borde)">${cod}</textarea>`,
      opciones: [{ t: '📋 Copiar código', cls: 'ok', fn: () => { const mal = () => toast('Selecciona el texto y cópialo a mano.'); try { navigator.clipboard.writeText(cod).then(() => toast('📋 Código copiado'), mal); } catch (e) { mal(); } } }, { t: 'Cerrar' }] });
  },
  importar(alTerminar) {
    Modal.mostrar({ ic: '📥', titulo: 'Importar partida', texto: '<p>Pega el código que exportaste. Elige en qué ranura guardarla.</p>',
      html: `<textarea id="m-cod" style="width:100%;height:110px;font-size:11px;border-radius:10px;padding:8px;background:var(--sup2);color:var(--txt);border:1px solid var(--borde)" placeholder="Pega aquí tu código…"></textarea>${htmlSelector('s-ranura', this.lista().map(x => [x.n, `Ranura ${x.n}${x.s ? ' (ocupada)' : ''}`]), this.libre())}`,
      alAbrir: activarSelectores,
      opciones: [{ t: '📥 Importar', cls: 'ok', fn: () => {
        try {
          const s = this.decodificar($('#m-cod').value); s.slot = +leerSelector('s-ranura') || 1;
          localStorage.setItem(this.clave(s.slot), JSON.stringify(s));
          toast(`✅ ${esc(s.p.nombre)} importad${gx(s.p, 'o', 'a')} en la ranura ${s.slot}`);
          if (alTerminar) alTerminar();
        } catch (e) { aviso('Código inválido', '<p>El código no es válido o está incompleto. Revisa que lo copiaste entero.</p>', '⚠️'); }
      } }, { t: 'Cancelar' }] });
  },
};
