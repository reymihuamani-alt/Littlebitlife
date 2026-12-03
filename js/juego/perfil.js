/* =========================================================
   MI PERFIL: al tocar tu retrato. Todo sobre tu personaje:
   estadísticas con su cambio en el año, personalidad, dinero,
   estudios, salud, habilidades, vida social, récords, una frase
   que te define y accesos al álbum, al árbol y a los finales.
   ========================================================= */
const ANIMOS = { feliz: '😊 Feliz', neutral: '😐 Tranquil@', triste: '😢 Triste', enojado: '😠 Enojad@', llora: '😭 Destrozad@' };

const Perfil = {
  /* Cambio de cada estadística en lo que va del año */
  delta(k) {
    const s = S.p.snap; if (!s || s[k] === undefined) return '';
    const d = S.p.st[k] - s[k]; if (!d) return '';
    const bueno = k === 'estres' ? d < 0 : d > 0;
    return ` <span class="delta ${bueno ? 'sube' : 'baja'}">${d > 0 ? '▲' : '▼'}${Math.abs(d)}</span>`;
  },
  /* Una frase que resume quién eres ahora mismo */
  frase(p) {
    const st = p.st, t = [];
    if (p.edad < 6) return 'Tu mundo cabe en un parque y una caja de juguetes.';
    if (st.fama >= 80) t.push('Todo el mundo sabe tu nombre');
    else if (patrimonio() >= 1e7) t.push('Tu fortuna es tema de conversación');
    else if (p.carcel) t.push('Cuentas los días tras las rejas');
    else if (p.vivienda === 'calle') t.push('Sobrevives en la calle, un día a la vez');
    if (st.karma >= 80) t.push('tienes un corazón enorme');
    else if (st.karma <= 20) t.push('dejas un rastro de enemigos');
    if (st.felicidad >= 80) t.push('y la vida te sonríe');
    else if (st.felicidad <= 25) t.push('aunque por dentro estás roto');
    if (st.estres >= 75) t.push('y el estrés te está pasando factura');
    if (t.length && /^(y |aunque )/.test(t[0])) t.unshift(R.pick(['Sigues adelante', 'Vas haciendo tu camino', 'Tu vida avanza']));
    if (!t.length) t.push(R.pick(['Vas construyendo tu historia paso a paso', 'Una vida normal, con sus días buenos y malos', 'Aún no sabes del todo quién quieres ser']));
    const s = t.join(', ').replace(', y ', ' y ').replace(', aunque', ' aunque');
    return cap(s) + '.';
  },
  /* Qué tan probable es que llegues a viejo según cómo vas */
  esperanza(p) {
    const base = pais().esperanza + (typeof Eras !== 'undefined' ? Eras.esperanza() : 0);
    const aj = (p.st.salud - 60) / 5 + (Rasgos.tiene('longevo') ? 6 : 0) - (p.adic.alcohol > 70 ? 6 : 0) - (p.adic.tabaco > 50 ? 5 : 0) - (p.st.estres > 75 ? 3 : 0);
    return Math.max(p.edad + 1, Math.round(base + aj));
  },
  abrir() {
    if (!S || !S.p) return;
    Panel.abrir('Mi perfil', () => this.items());
  },
  items() {
    const p = S.p, its = [], ex = Avatar.expresion(p, p.st), c = Mundo.ciudad(), era = Eras.de();
    const etapa = { ninez: '🧸 Niñez', juventud: '🎒 Juventud', adultez: '💼 Adultez', vejez: '🧓 Vejez', fin: '🕯️ Fin' }[Escena.etapa(p)];
    its.push({ info: `<div class="perfil-cab"><div class="retrato-grande">${Avatar.svg(p, 140)}</div><div class="perfil-datos"><h3>${esc(p.nombre)} ${esc(p.apellido)}</h3><p>${p.edad} años · ${etapa}</p><p>${PAISES[p.pais].bandera} ${esc(c.n)}, ${p.pais}</p><p>🎂 Nacid${gx(p, 'o', 'a')} en ${S.anio - p.edad} · ${era.ic} ${era.n.split(' (')[0]}</p><p>🌳 ${p.generacion || 1}.ª generación</p><p>Ánimo hoy: <b>${ANIMOS[ex]}</b></p></div></div><p class="perfil-frase">“${this.frase(p)}”</p>` });
    // Estadísticas con el cambio del año
    its.push({ sec: 'Estadísticas (cambio en este año)' });
    for (const k of ['felicidad', 'salud', 'inteligencia', 'apariencia', 'estres', 'fama', 'karma']) its.push({ barra: [NOMBRE_STAT[k] + this.delta(k), p.st[k], colorStat(k, p.st[k])] });
    // Personalidad
    its.push({ sec: 'Personalidad' });
    const car = Caracter.de(p), vistos = (p.rasgos || []).filter(x => x.visto), ocultos = (p.rasgos || []).length - vistos.length;
    its.push({ info: `🧠 Carácter: <b>${car.ic} ${car.n}</b> — ${car.d}<br>🧬 Rasgos: ${vistos.length ? vistos.map(x => `<b>${RASGOS_VIDA[x.id].ic} ${RASGOS_VIDA[x.id].n}</b>`).join(', ') : 'aún no descubres ninguno'}${ocultos ? ` · ❔ ${ocultos} por descubrir` : ''}` });
    // Dinero
    const rq = Barras.riqueza(), deuda = (p.deudas || []).reduce((s, d) => s + d.saldo, 0);
    const ingreso = (p.trabajo ? Trabajo.salario() : 0) + (p.pension || 0);
    its.push({ sec: 'Dinero' });
    its.push({ barra: [`${rq.ic} ${rq.nombre}${rq.sig ? ' → ' + rq.sig : ''}`, rq.pct, 'linear-gradient(90deg,#16a34a,#eab308)'] });
    its.push({ kv: [['Patrimonio', fmt$(patrimonio())], ['Efectivo', fmt$(p.dinero)], ['Ingreso anual', ingreso ? fmt$(ingreso) : '—'], ['Gastos de vida', fmt$(Finanzas.gastosVida())], ['Deudas', deuda ? fmt$(deuda) : 'Ninguna'], ['Bienes', p.bienes.length], ['Récord de patrimonio', fmt$(Math.max(p.cont.maxPatrimonio || 0, patrimonio()))]] });
    // Estudios y trabajo
    its.push({ sec: 'Estudios y trabajo' });
    const tit = p.edu.titulos.map(t => `🎓 ${esc(t.nombre || t.tipo)}`).join('<br>');
    its.push({ kv: [['Ocupación', ocupacionTexto()], ['Notas', p.edad < 18 || p.edu.enCurso ? `${p.edu.notas}/100` : '—'], ['Trabajos que tuviste', (p.cont.profesiones || []).length], ['Ciudad', `${c.n} (sueldos ${Math.round(c.sueldo * 100)}%, costo ${Math.round(c.costo * 100)}%)`]] });
    if (tit) its.push({ info: tit });
    // Salud
    its.push({ sec: 'Salud' });
    const enf = p.enf.map(e => `${ENFERMEDADES[e.n].ic} ${e.n}`).join(', '), adic = Object.entries(p.adic).filter(([, v]) => v > 15).map(([k, v]) => `${{ alcohol: '🍺 Alcohol', tabaco: '🚬 Tabaco', apuestas: '🎰 Apuestas' }[k]} ${v}%`).join(', ');
    its.push({ kv: [['Enfermedades', enf || 'Ninguna ✅'], ['Adicciones', adic || 'Ninguna ✅'], ['Esperanza de vida estimada', `~${this.esperanza(p)} años`]] });
    // Habilidades
    const habs = Object.entries(HABILIDADES).map(([k, h]) => [h, Habilidades.nivel(k)]).filter(([, n]) => n > 0).sort((a, b) => b[1] - a[1]);
    if (habs.length) { its.push({ sec: 'Habilidades' }); for (const [h, n] of habs) its.push({ barra: [`${h.ic} ${h.n} · nivel ${n}`, n * 10, 'var(--pri)'] }); }
    // Vida social
    its.push({ sec: 'Vida social' });
    const pa = pareja(), hs = hijos().filter(h => h.vivo), am = p.rel.filter(r => r.tipo === 'amigo' && r.vivo), rv = Rival.de();
    const mejor = am.slice().sort((a, b) => b.cercania - a.cercania)[0];
    its.push({ kv: [['Pareja', pa ? `${etiquetaRel(pa)}: ${esc(pa.nombre)} (${pa.cercania}%)` : 'Sin pareja'], ['Hijos', hs.length], ['Amigos', am.length], ['Mejor amig@', mejor ? `${esc(mejor.nombre)} (${mejor.cercania}%)` : '—'], ['Rival', rv ? `${esc(rv.nombre)} · Tú ${Rival.marcador(rv)}` : '—'], ['Tu apellido', Vida.textoReputacion(Vida.reputacionDe(p))]] });
    // Récords de esta vida
    const k = p.cont;
    its.push({ sec: 'Récords de esta vida' });
    its.push({ kv: [['Parejas / matrimonios', `${k.parejas} / ${k.matrimonios}`], ['Viajes', k.viajes], ['Ciudades donde viviste', Math.max(1, (p.ciudades || []).length)], ['Crímenes / años en prisión', `${k.crimenes} / ${k.aniosCarcel}`], ['Dinero donado', fmt$(k.donado)], ['Felicidad promedio', k.anios ? `${Math.round(k.sumaFel / k.anios)}%` : '—'], ['Fotos en el álbum', (p.album || []).length]] });
    const g = Recuerdo.grafica(p); if (g) its.push({ info: g });
    // Accesos
    its.push({ sec: 'Tu historia' });
    its.push({ ic: '📔', t: 'Álbum de fotos', s: `${(p.album || []).length} fotos`, fn: () => Album.abrir() });
    its.push({ ic: '🌳', t: 'Árbol familiar', s: `${p.generacion || 1}.ª generación`, fn: () => Dinastia.abrir() });
    its.push({ ic: '🏆', t: 'Logros', s: `${Estado.logros().length}/${LOGROS.length}`, fn: () => Objetivos.panelLogros() });
    its.push({ ic: '🎬', t: 'Galería de finales', s: `${Finales.lista().length}/${FINALES.length}`, fn: () => Finales.abrir() });
    return its;
  },
};
