/* =========================================================
   MEMORIA DE LA GENTE Y RIVAL DE TODA LA VIDA
   Cada persona recuerda favores, deudas, regalos, ofensas y
   traiciones, y años después actúa en consecuencia.
   Además tienes un rival que crece contigo y compite contigo.
   ========================================================= */
const TIPOS_MEMORIA = {
  favor:    { ic: '🤝', v: 2, d: 'Le ayudaste' },
  regalo:   { ic: '🎁', v: 1, d: 'Le diste un regalo' },
  deuda:    { ic: '🧾', v: -1, d: 'Te ayudó (le debes una)' },
  ofensa:   { ic: '😤', v: -2, d: 'Le ofendiste' },
  traicion: { ic: '🗡️', v: -4, d: 'Le traicionaste' },
};

const Memoria = {
  anotar(r, tipo, texto) {
    if (!r || !TIPOS_MEMORIA[tipo]) return;
    r.mem = r.mem || [];
    r.mem.push({ t: tipo, x: texto || TIPOS_MEMORIA[tipo].d, a: S.anio, usada: false });
    if (r.mem.length > 8) r.mem.shift();
  },
  /* Balance de la relación: positivo, te deben; negativo, te guardan rencor o les debes */
  balance(r) { return (r.mem || []).filter(m => !m.usada).reduce((s, m) => s + TIPOS_MEMORIA[m.t].v, 0); },
  cuenta(r, tipo) { return (r.mem || []).filter(m => !m.usada && m.t === tipo).length; },
  usar(r, tipos) { for (const m of r.mem || []) if (tipos.includes(m.t)) m.usada = true; },
  info(r) {
    const l = (r.mem || []).slice(-4).reverse();
    if (!l.length) return [];
    return [{ info: `🧠 <b>${esc(r.nombre)} recuerda:</b><br>${l.map(m => `${TIPOS_MEMORIA[m.t].ic} ${esc(m.x)} <small class="gris">(${m.a})</small>${m.usada ? ' ✔️' : ''}`).join('<br>')}` }];
  },
  /* Acciones nuevas en la ficha de cada persona */
  acciones(r, a, accion) {
    const p = S.p;
    if (r.edad < 12 || p.edad < 12 || r.tipo === 'rival') return;
    if (r.cercania >= 50) a('🙏', 'Pedirle un favor', accion('favor', 1, () => this.pedirFavor(r)), 'Te ayudará… y lo recordará');
    if (r.edad >= 16 && p.edad >= 16 && ['amigo', 'hermano', 'ex'].includes(r.tipo)) a('💵', 'Prestarle dinero', accion('prestar', 1, () => this.prestar(r)), 'Quizás no vuelva… o vuelva multiplicado');
  },
  pedirFavor(r) {
    const p = S.p;
    if (!R.chance(Math.min(0.95, r.cercania / 100 + this.balance(r) * 0.06))) { r.cercania = clamp(r.cercania - 4); return log(`${r.nombre} no pudo (o no quiso) ayudarte esta vez.`); }
    const ops = [];
    if (r.edad >= 18) ops.push(['dinero', () => { const m = Math.round(R.int(300, 3000) * eco() * (r.dinero > 1e5 ? 4 : 1)); p.dinero += m; r.dinero = Math.max(0, r.dinero - m); log(`🙏 ${r.nombre} te prestó ${fmt$(m)}.`, 'bueno'); this.anotar(r, 'deuda', `Te prestó ${fmt$(m)}`); }]);
    ops.push(['ánimo', () => { mod({ felicidad: 6, estres: -6 }); log(`🙏 ${r.nombre} te escuchó y te ayudó a salir de un mal momento.`, 'bueno'); this.anotar(r, 'deuda', 'Te apoyó en un mal momento'); }]);
    if (p.trabajo && r.edad >= 22) ops.push(['trabajo', () => { p.trabajo.desempeno = clamp(p.trabajo.desempeno + 10); log(`🙏 ${r.nombre} te recomendó con gente importante. Tu jefe lo notó.`, 'bueno'); this.anotar(r, 'deuda', 'Te recomendó en tu trabajo'); }]);
    if (p.edad < 18 && r.edad < 25) ops.push(['tareas', () => { mod({ inteligencia: 2 }); log(`🙏 ${r.nombre} te ayudó a estudiar para un examen.`, 'bueno'); this.anotar(r, 'deuda', 'Te ayudó a estudiar'); }]);
    R.pick(ops)[1]();
  },
  prestar(r) {
    const p = S.p, m = Math.round(R.int(500, 5000) * eco());
    if (p.dinero < m) return toast('No tienes suficiente para prestar.');
    Modal.mostrar({ ic: '💵', titulo: `¿Prestarle ${fmt$(m)} a ${r.nombre}?`, texto: `<p>${r.nombre} está pasando por un mal momento.</p>`, opciones: [
      op('Sí, prestárselo', () => { p.dinero -= m; r.cercania = clamp(r.cercania + 8); this.anotar(r, 'favor', `Le prestaste ${fmt$(m)}`); r.prestamo = m; log(`💵 Le prestaste ${fmt$(m)} a ${r.nombre}.`); }),
      op('Mejor no', () => { r.cercania = clamp(r.cercania - 3); }),
    ] });
  },
  /* Cada año, alguien con historia contigo puede actuar */
  anual() {
    const p = S.p;
    if (p.edad < 10 || p.carcel) return;
    const conHistoria = p.rel.filter(r => r.vivo && r.mem && r.mem.some(m => !m.usada) && r.tipo !== 'rival' && S.anio - Math.max(...r.mem.map(m => m.a)) >= 1);
    if (!conHistoria.length || !R.chance(0.35)) return;
    const r = R.pick(conHistoria), b = this.balance(r);
    // Devuelve el préstamo (o lo multiplica)
    if (r.prestamo && R.chance(0.6)) {
      const m = r.prestamo; r.prestamo = 0; this.usar(r, ['favor']);
      if (R.chance(0.25)) { const x = m * R.int(3, 8); p.dinero += x; log(`🤝 ${r.nombre} te devolvió el préstamo… ¡multiplicado! Te dio ${fmt$(x)}: "Me salvaste cuando nadie más lo hizo".`, 'raro'); }
      else if (R.chance(0.7)) { p.dinero += m; log(`🤝 ${r.nombre} te devolvió los ${fmt$(m)} que le prestaste.`, 'bueno'); }
      else { r.cercania = clamp(r.cercania - 15); log(`😒 ${r.nombre} nunca te devolvió el dinero y ahora te evita.`, 'malo'); this.anotar(r, 'ofensa', 'Le reclamaste el préstamo'); }
      return;
    }
    if (b >= 2) return this.devolverFavor(r);
    if (this.cuenta(r, 'deuda') && R.chance(0.6)) return this.cobrarFavor(r);
    if (b <= -3 && r.cercania < 40) return this.venganza(r);
  },
  devolverFavor(r) {
    const p = S.p; this.usar(r, ['favor', 'regalo']);
    const ops = [
      () => { const m = Math.round(R.int(1000, 8000) * eco()); p.dinero += m; log(`🤝 ${r.nombre} no olvidó lo que hiciste por ${gx(r, 'él', 'ella')}: te regaló ${fmt$(m)}.`, 'bueno'); },
      () => { mod({ felicidad: 8 }); r.cercania = clamp(r.cercania + 10); log(`🤝 ${r.nombre} te organizó una fiesta sorpresa para agradecerte todo lo que has hecho.`, 'bueno'); },
    ];
    if (p.trabajo) ops.push(() => { p.trabajo.desempeno = clamp(p.trabajo.desempeno + 12); log(`🤝 ${r.nombre} habló maravillas de ti a tu jefe. Te debía una.`, 'bueno'); });
    if (!p.trabajo && p.edad >= 18 && p.edad < 60) ops.push(() => { const t = Historias.mejorTrabajo(); if (t) { log(`🤝 ${r.nombre} te consiguió una entrevista. Te debía una.`, 'bueno'); Trabajo.contratar(t); } });
    if (p.st.salud < 40) ops.push(() => { mod({ salud: 10 }); log(`🤝 ${r.nombre} te cuidó cuando estuviste mal, como tú hiciste con ${gx(r, 'él', 'ella')}.`, 'bueno'); });
    R.pick(ops)();
  },
  cobrarFavor(r) {
    const p = S.p, m = Math.round(R.int(800, 6000) * eco());
    Modal.mostrar({ ic: '🧾', titulo: `${r.nombre} te pide algo a cambio`, texto: `<p>Hace tiempo ${esc((r.mem.find(x => x.t === 'deuda' && !x.usada) || {}).x || 'te ayudó').toLowerCase()}. Ahora ${r.nombre} necesita tu ayuda: ${R.pick(['su negocio está en problemas', 'tiene una deuda urgente', 'necesita pagar un hospital', 'quiere mudarse y no le alcanza'])}.</p>`, opciones: [
      op(`Ayudarle con ${fmt$(m)}`, () => { this.usar(r, ['deuda']); p.dinero -= m; r.cercania = clamp(r.cercania + 12); mod({ karma: 3 }); this.anotar(r, 'favor', 'Le ayudaste cuando lo necesitó'); log(`🤝 Le devolviste el favor a ${r.nombre}.`, 'bueno'); }),
      op('Darle mi tiempo en vez de dinero', () => { this.usar(r, ['deuda']); r.cercania = clamp(r.cercania + 5); mod({ estres: 4 }); log(`Acompañaste a ${r.nombre} en su mal momento.`); }),
      op('Decirle que no puedo', () => { this.usar(r, ['deuda']); r.cercania = clamp(r.cercania - 25); mod({ karma: -4 }); this.anotar(r, 'traicion', 'Le diste la espalda cuando te necesitó'); log(`🗡️ ${r.nombre} no te perdona que le dieras la espalda.`, 'malo'); }),
    ] });
  },
  venganza(r) {
    const p = S.p; this.usar(r, ['ofensa', 'traicion']);
    const ops = [
      () => { mod({ felicidad: -6, fama: p.st.fama > 20 ? -3 : 0 }); log(`😈 ${r.nombre} contó a todos tus secretos más vergonzosos. Te guardaba rencor.`, 'malo'); },
      () => { const pa = pareja(); if (pa) { pa.cercania = clamp(pa.cercania - 15); log(`😈 ${r.nombre} le llenó la cabeza de chismes a ${pa.nombre} sobre ti.`, 'malo'); } else { mod({ felicidad: -5 }); log(`😈 ${r.nombre} arruinó tu cita contándole mentiras sobre ti.`, 'malo'); } },
    ];
    if (p.trabajo) ops.push(() => { p.trabajo.desempeno = clamp(p.trabajo.desempeno - 15); log(`😈 ${r.nombre} habló mal de ti con tu jefe. No olvida lo que le hiciste.`, 'malo'); });
    R.pick(ops)();
    Modal.mostrar({ ic: '😈', titulo: `${r.nombre} no olvida`, texto: '<p>Las ofensas del pasado volvieron a cobrarse.</p>', opciones: [
      op('Pedirle perdón de verdad', () => { if (R.chance(0.5 + p.st.karma / 300)) { r.mem = []; r.cercania = clamp(r.cercania + 20); log(`🕊️ Hiciste las paces con ${r.nombre}.`, 'bueno'); } else log(`${r.nombre} no aceptó tus disculpas.`, 'malo'); }),
      op('Devolverle el golpe', () => { r.cercania = clamp(r.cercania - 20); mod({ karma: -4 }); this.anotar(r, 'ofensa', 'Le devolviste el golpe'); log(`Le devolviste el golpe a ${r.nombre}. La guerra sigue.`); }),
      op('Ignorarlo', () => {}),
    ] });
  },
};

/* ---------- El rival de toda la vida ---------- */
const Rival = {
  de(p = S.p) { return p.rel.find(r => r.tipo === 'rival' && r.vivo); },
  crear() {
    const p = S.p;
    if (this.de() || p.rivalTuvo) return;
    const r = Estado.persona({ tipo: 'rival', genero: p.genero, edad: p.edad });
    r.cercania = 15; r.puntos = 0; r.misPuntos = 0; r.exito = R.int(35, 60); r.dinero = 0; r.int = clamp(p.st.inteligencia + R.int(-10, 15)); r.apa = clamp(p.st.apariencia + R.int(-10, 15));
    p.rel.push(r); p.rivalTuvo = true;
    log(`⚔️ <b>${r.nombre} ${r.apellido}</b> llegó a tu clase. Desde el primer día compiten en todo: notas, deportes, amigos… Tienes un rival.`, 'raro');
  },
  marcador(r) { return `${r.misPuntos || 0} – ${r.puntos || 0}`; },
  ganar(r, yo, texto) {
    if (yo) r.misPuntos = (r.misPuntos || 0) + 1; else r.puntos = (r.puntos || 0) + 1;
    log(`⚔️ ${texto} <span class="gris">(Tú ${this.marcador(r)} ${r.nombre})</span>`, yo ? 'bueno' : 'malo');
    if (yo) mod({ felicidad: 4 }); else mod({ felicidad: -3, estres: 2 });
    if ((r.misPuntos || 0) >= 10) Estado.darLogro('rivalVencido');
  },
  /* Tu fuerza en el terreno de la competencia */
  fuerza(campo) {
    const p = S.p;
    if (campo === 'estudios') return p.st.inteligencia + (p.edu && p.edu.notas ? p.edu.notas / 2 : 0);
    if (campo === 'trabajo') return p.trabajo ? 40 + p.trabajo.nivel * 12 + p.trabajo.desempeno / 3 : 20;
    if (campo === 'dinero') return Math.min(100, Math.log10(Math.max(10, patrimonio())) * 13);
    if (campo === 'amor') return p.st.apariencia + (pareja() ? 15 : 0);
    return (p.st.felicidad + p.st.fama) / 1.5;
  },
  anual() {
    const p = S.p;
    if (p.edad >= 9 && p.edad <= 12 && !p.rivalTuvo && R.chance(0.3)) return this.crear();
    const r = this.de(); if (!r || p.carcel) return;
    // El rival también progresa
    r.exito = clamp(r.exito + R.int(-3, 6));
    if (r.edad >= 22) r.dinero += Math.round(R.int(2000, 20000) * eco() * (1 + r.exito / 40));
    if (r.edad >= 18 && !r.profesion) r.profesion = R.pick(PROFESIONES_NPC);
    if (!R.chance(0.3)) return;
    const campo = p.edad < 18 ? R.pick(['estudios', 'estudios', 'amor', 'popularidad']) : R.pick(['trabajo', 'dinero', 'amor', 'popularidad']);
    const yo = R.chance(clamp(50 + (this.fuerza(campo) - r.exito) * 0.7, 10, 90) / 100);
    const t = {
      estudios: yo ? `Sacaste mejor nota que ${r.nombre} en el examen final.` : `${r.nombre} te ganó el primer puesto de la clase.`,
      amor: yo ? `La persona que le gustaba a ${r.nombre} prefirió salir contigo.` : `${r.nombre} empezó a salir con quien te gustaba.`,
      popularidad: yo ? `Te invitaron a ti, y no a ${r.nombre}, a la fiesta del año.` : `${r.nombre} es más popular que tú este año. Todos hablan de ${gx(r, 'él', 'ella')}.`,
      trabajo: yo ? `Te dieron el proyecto que ${r.nombre} quería.` : `${r.nombre} consiguió el ascenso que tú soñabas… y lo publicó en redes.`,
      dinero: yo ? `${r.nombre} vio tu nueva casa y no pudo ocultar la envidia.` : `${r.nombre} se compró un auto que cuesta más que todo lo tuyo.`,
    }[campo];
    this.ganar(r, yo, t);
    if (!yo && campo === 'trabajo' && p.trabajo) p.trabajo.desempeno = clamp(p.trabajo.desempeno - 4);
    // Momento decisivo cada tanto
    if ((r.puntos + r.misPuntos) % 5 === 0) this.duelo(r);
  },
  duelo(r) {
    const p = S.p;
    Modal.mostrar({ ic: '⚔️', titulo: `${r.nombre}, tu rival`, texto: `<p>Marcador de toda la vida: <b>Tú ${this.marcador(r)} ${r.nombre}</b>.</p><p>${r.nombre} te desafía otra vez. ¿Qué haces?</p>`, opciones: [
      op('🔥 Aceptar el reto y darlo todo', () => { mod({ estres: 5 }); const yo = R.chance(clamp(50 + (this.fuerza(p.edad < 18 ? 'estudios' : 'trabajo') - r.exito) * 0.8, 10, 90) / 100); this.ganar(r, yo, yo ? `Le ganaste el gran duelo a ${r.nombre}. Una victoria que recordarás siempre.` : `${r.nombre} te ganó el gran duelo. Duele.`); if (yo) Album.foto('🏆', `Le ganaste a ${r.nombre}`, null, 'feliz'); }),
      op('😈 Sabotearl' + gx(r, 'o', 'a'), () => { mod({ karma: -6 }); if (R.chance(0.6)) { r.exito = clamp(r.exito - 15); this.ganar(r, true, `Saboteaste a ${r.nombre}. Ganaste, pero con trampa.`); } else { mod({ fama: -3 }); this.ganar(r, false, `Te descubrieron intentando sabotear a ${r.nombre}. Qué vergüenza.`); } }),
      op('🕊️ Proponerle hacer las paces', () => { if (R.chance(0.35 + p.st.karma / 400)) { r.tipo = 'amigo'; r.cercania = 55; r.exRival = true; mod({ karma: 5, felicidad: 6 }); log(`🕊️ Tú y ${r.nombre} hicieron las paces después de años de rivalidad. Ahora son amigos.`, 'raro'); Estado.darLogro('paces'); } else log(`${r.nombre} se rió de tu propuesta de paz.`, 'malo'); }),
      op('🙄 Ignorarl' + gx(r, 'o', 'a'), () => mod({ estres: -2 })),
    ] });
  },
  /* Ficha del rival */
  items(r, a) {
    const its = [{ kv: [['Marcador', `Tú ${this.marcador(r)} ${r.nombre}`], ['Éxito', `${r.exito}%`], ['Dinero', r.edad >= 18 ? fmt$(r.dinero) : '—']] }];
    a('🔥', 'Retar a un duelo', () => { if (!usar('duelo' + r.id, 1)) return; this.duelo(r); });
    return its;
  },
};
