/* =========================================================
   DINASTÍA VISIBLE: árbol familiar con cada generación que
   jugaste, prestigio del apellido y metas que solo se
   cumplen a lo largo de varias generaciones.
   ========================================================= */
const METAS_DINASTIA = [
  { id: 'cuatro', ic: '🌳', n: 'Cuatro generaciones', d: 'Juega cuatro generaciones de la misma familia.', ok: a => a.length >= 4 },
  { id: 'titulos', ic: '🎓', n: 'Familia de profesionales', d: 'Tres generaciones seguidas con título universitario.', ok: a => racha(a, x => x.uni) >= 3 },
  { id: 'fortuna', ic: '💎', n: 'Fortuna familiar', d: 'Alguien de la familia muere con más de $10 millones.', ok: a => a.some(x => x.pt >= 1e7) },
  { id: 'poder', ic: '🏛️', n: 'Familia de poder', d: 'Un presidente en la familia.', ok: a => a.some(x => x.pres) },
  { id: 'centenario', ic: '⏳', n: 'Un siglo de historia', d: 'Que la familia cubra más de 100 años.', ok: a => a.length >= 2 && a.at(-1).muerte - a[0].nac >= 100 },
  { id: 'longevos', ic: '🧓', n: 'Genes de hierro', d: 'Dos miembros de la familia superan los 90 años.', ok: a => a.filter(x => x.edad >= 90).length >= 2 },
  { id: 'famosos', ic: '🌟', n: 'Apellido famoso', d: 'Dos generaciones con fama de 70% o más.', ok: a => a.filter(x => x.fama >= 70).length >= 2 },
  { id: 'redencion', ic: '🕊️', n: 'Redención', d: 'Alguien con antecedentes penales y luego una generación con el apellido limpio y prestigioso.', ok: a => a.some((x, i) => x.carcel && a.slice(i + 1).some(y => y.rep >= 20)) },
];
function racha(a, f) { let m = 0, c = 0; for (const x of a) { c = f(x) ? c + 1 : 0; m = Math.max(m, c); } return m; }

const Dinastia = {
  arbol() { S.dinastia = S.dinastia || { millonarios: [] }; S.dinastia.arbol = S.dinastia.arbol || []; return S.dinastia.arbol; },
  /* Al morir, la vida queda registrada en el árbol */
  registrar() {
    const p = S.p, a = this.arbol();
    if (a.some(x => x.id === p.id)) return;
    a.push({
      id: p.id, g: p.generacion || 1, n: p.nombre, ap: p.apellido, gen: p.genero, nac: S.anio - p.edad, muerte: S.anio, edad: p.edad, causa: p.causa,
      pt: Math.round(patrimonio()), prof: p.trabajo ? Trabajo.tituloActual() : (p.cont.profesiones || []).at(-1) || '', uni: nivelEdu() >= 3,
      pres: (p.cont.cargos || []).includes('presidente'), fama: p.st.fama, carcel: (p.cont.aniosCarcel || 0) > 0, rep: Vida.reputacionDe(p),
      hijos: hijos().length, ciudad: p.ciudad || '', look: JSON.parse(JSON.stringify(Avatar.look(p))), apa: p.st.apariencia,
    });
    this.revisarMetas();
  },
  revisarMetas() {
    const a = this.arbol(), hechas = S.dinastia.metas = S.dinastia.metas || [];
    for (const m of METAS_DINASTIA) if (!hechas.includes(m.id) && m.ok(a)) {
      hechas.push(m.id);
      const l = Legado.cargar(); l.puntos += 15; l.total = (l.total || 0) + 15; Legado.guardar(l);
      log(`🌳 <b>Meta de la dinastía cumplida: ${m.ic} ${m.n}</b> (+15 puntos de legado).`, 'raro');
    }
    if (a.length >= 4) Estado.darLogro('arbol');
  },
  retrato(x, tam) {
    const edadFoto = Math.min(x.edad, 70);
    return Avatar.svg({ id: x.id, nombre: x.n, genero: x.gen, edad: edadFoto, look: x.look, apa: x.apa, cercania: 60 }, tam);
  },
  html() {
    const a = this.arbol(), p = S.p, hechas = (S.dinastia.metas || []);
    const fila = x => `<div class="arbol-gen"><div class="arbol-ret">${this.retrato(x, 54)}</div><div><b>${esc(x.n)} ${esc(x.ap)}</b> <span class="gris">· ${x.g}.ª generación</span><br><small>${x.nac}–${x.muerte} (${x.edad} años)${x.prof ? ' · ' + esc(x.prof) : ''}${x.ciudad ? ' · ' + esc(x.ciudad) : ''}</small><br><small>💰 ${fmt$(x.pt)} · 👶 ${x.hijos} hij${x.hijos === 1 ? 'o' : 'os'}${x.pres ? ' · 🏛️ Presidente' : ''}${x.uni ? ' · 🎓' : ''}${x.carcel ? ' · ⛓️' : ''} · ${x.causa ? '🪦 ' + esc(x.causa) : ''}</small></div></div>`;
    const actual = `<div class="arbol-gen actual"><div class="arbol-ret">${Avatar.svg(p, 54)}</div><div><b>${esc(p.nombre)} ${esc(p.apellido)}</b> <span class="gris">· ${p.generacion || 1}.ª generación</span><br><small>${p.vivo ? `Tú, ${p.edad} años` : 'Esta vida'}</small>${hijos().length ? `<div class="arbol-hijos">${hijos().slice(0, 6).map(h => `<span title="${esc(h.nombre)}">${Avatar.svg(h, 30)}</span>`).join('')}</div>` : ''}</div></div>`;
    const rep = Vida.reputacionDe(p);
    return `<div class="arbol">${a.filter(x => x.id !== p.id).map(fila).join('<div class="arbol-linea"></div>')}${a.length && !a.some(x => x.id === p.id) ? '<div class="arbol-linea"></div>' : ''}${a.some(x => x.id === p.id) ? '' : actual}</div>
      <p>Apellido <b>${esc(p.apellido)}</b>: ${Vida.textoReputacion(rep)}</p>
      <h4>Metas de la dinastía (${hechas.length}/${METAS_DINASTIA.length})</h4>
      ${METAS_DINASTIA.map(m => `<div class="kv-l"><span>${hechas.includes(m.id) ? '✅' : '⬜'} ${m.ic} <b>${m.n}</b><br><small class="gris">${m.d}</small></span></div>`).join('')}`;
  },
  abrir() { Modal.mostrar({ ic: '🌳', titulo: `La familia ${esc(S.p.apellido)}`, clase: 'ancho', html: this.html() }); },
};
