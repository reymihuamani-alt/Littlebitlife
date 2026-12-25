'use strict';
/* =========================================================
   VIDA CON PESO: hábitos automáticos, carrera viva, estrés
   real, enfermedades graves con decisiones, momentos clave
   por década, adolescencia y ecos que vuelven años después.
   ========================================================= */

/* ---------------- 🔁 Hábitos ---------------- */
const HABITOS = [
  { k: 'gym', ic: '🏋️', n: 'Gimnasio', edad: 12 },
  { k: 'correr', ic: '🏃', n: 'Salir a correr', edad: 8 },
  { k: 'meditar', ic: '🧘', n: 'Meditar', edad: 10 },
  { k: 'biblio', ic: '📚', n: 'Ir a la biblioteca', edad: 6 },
  { k: 'dieta', ic: '🥗', n: 'Dieta saludable', edad: 12 },
  { k: 'estudiar', ic: '📖', n: 'Estudiar', edad: 6, cond: p => p.edad < 18 || !!p.edu.enCurso },
];
const Habitos = {
  lista() { return S.p.habitos || (S.p.habitos = []); },
  tiene(k) { return this.lista().includes(k); },
  alternar(k) { const l = this.lista(); const i = l.indexOf(k); if (i >= 0) l.splice(i, 1); else l.push(k); },
  /* Se aplican al empezar cada año, gastando horas libres como si las tocaras tú */
  aplicar() {
    const p = S.p; if (!p.habitos || !p.habitos.length || p.carcel || p.edad < 6) return;
    const sinHoras = [];
    for (const k of p.habitos) {
      const h = HABITOS.find(x => x.k === k); if (!h || p.edad < h.edad || (h.cond && !h.cond(p))) continue;
      const antes = p.usos[k] || 0;
      const t = toast; toast = () => {}; // sin avisos sueltos
      try { if (k === 'estudiar') Educacion.estudiar(); else Actividades.hacer(k); } finally { toast = t; }
      if ((p.usos[k] || 0) === antes) { sinHoras.push(h.n.toLowerCase()); continue; }
      // La costumbre hace que relaje un poco menos con los años
      p.habAnios = p.habAnios || {}; p.habAnios[k] = (p.habAnios[k] || 0) + 1;
      if (['gym', 'correr', 'meditar'].includes(k)) mod({ estres: Math.min(1, Math.floor(p.habAnios[k] / 6)) });
    }
    if (sinHoras.length) log(`⏳ No te alcanzaron las horas para: ${sinHoras.join(', ')}.`, 'gris');
  },
  panel() {
    Panel.abrir('Hábitos', () => {
      const p = S.p;
      return [{ info: 'Los hábitos se hacen solos al empezar cada año y gastan tus horas libres. Así no tienes que tocar lo mismo todos los años.' },
        ...HABITOS.filter(h => p.edad >= h.edad && (!h.cond || h.cond(p))).map(h => ({ ic: h.ic, t: h.n, s: `${Tiempo.costo(h.k)} h al año`, der: this.tiene(h.k) ? '✅' : '➕', cls: this.tiene(h.k) ? 'activo' : '', fn: () => { this.alternar(h.k); Panel.pintar(); } }))];
    });
  },
};

/* ---------------- 😣 Estrés real ---------------- */
const Presion = {
  anual() {
    const p = S.p; if (p.carcel || p.edad < 12) return;
    const fuentes = [];
    const hm = hijos().filter(h => h.edad < 14 && h.viveCon !== 'otro').length;
    if (hm) fuentes.push([Math.min(7, hm * 3), `${hm === 1 ? 'criar a tu hijo' : `criar a ${hm} hijos`}`]);
    if (p.dinero < 0) fuentes.push([p.dinero < -20000 * eco() ? 8 : 4, 'las deudas']);
    const pa = pareja(); if (pa && pa.cercania < 35) fuentes.push([5, `los problemas con ${pa.nombre}`]);
    if (p.enf.some(e => ENFERMEDADES[e.n] && ENFERMEDADES[e.n].grav >= 6)) fuentes.push([4, 'tu salud']);
    if (p.trabajo && p.trabajo.desempeno < 35) fuentes.push([4, 'el miedo a perder el trabajo']);
    if (p.edad >= 18 && !p.trabajo && !p.edu.enCurso && !p.jubilado && p.dinero < 5000 * eco()) fuentes.push([5, 'no tener trabajo']);
    if (p.vivienda === 'calle') fuentes.push([10, 'vivir en la calle']);
    if (p.edu.enCurso && (p.edu.notasU ?? 60) < 45) fuentes.push([3, 'las notas de la universidad']);
    const padresMal = personas('padre', 'madre').filter(x => x.edad > 75).length; if (padresMal) fuentes.push([2, 'cuidar a tus padres mayores']);
    // La vida adulta tiene su propio peso: cuentas, trámites, responsabilidades
    if (p.edad >= 18 && p.edad < 70) fuentes.push([2, '']);
    // El estrés también baja solo con el tiempo
    if (p.st.estres > 0) mod({ estres: -Math.round(p.st.estres * 0.15) });
    const total = fuentes.reduce((a, [n]) => a + n, 0);
    if (!total) return;
    mod({ estres: total });
    const nombres = fuentes.map(f => f[1]).filter(Boolean);
    if (total >= 7 && nombres.length) log(`😣 Este año te pesó ${nombres.join(', ').replace(/, ([^,]*)$/, ' y $1')}.`, 'gris');
  },
};

/* ---------------- 💼 Carrera viva ---------------- */
const CarreraViva = {
  anual() {
    const p = S.p, t = p.trabajo; if (!t || p.carcel) return;
    const d = Trabajo.def(t.id); if (!d) return;
    // Aumento por costo de vida (más si rindes bien)
    const sube = 0.012 + Math.max(0, (t.desempeno - 50) / 2500) + (S.eco.estado === 'auge' ? 0.01 : S.eco.estado === 'recesion' ? -0.01 : 0);
    t.infl = Math.round((t.infl || 1) * (1 + Math.max(0, sube)) * 10000) / 10000;
    t.sinAscenso = (t.sinAscenso || 0) + 1;
    const cima = !d.niveles[t.nivel + 1];
    // Evaluación anual cada 3 años en el mismo puesto
    p.cvUlt = p.cvUlt || {};
    const libre = k => p.edad - (p.cvUlt[k] ?? -99) >= ({ eval: 5, oferta: 7 }[k] || 0);
    if (t.sinAscenso >= 4 && libre('eval') && R.chance(0.5)) { p.cvUlt.eval = p.edad; return this.evaluacion(t, d); }
    // Estancado: aviso cada 5 años
    if (t.sinAscenso >= 5 && t.sinAscenso % 5 === 0) return this.estancado(t, d, cima);
    // Ofertas de otras empresas a quien rinde
    if (t.desempeno > 65 && t.total >= 2 && libre('oferta') && R.chance(0.05)) { p.cvUlt.oferta = p.edad; return this.oferta(t, d); }
  },
  evaluacion(t, d) {
    const nota = t.desempeno >= 80 ? 'excelente' : t.desempeno >= 60 ? 'buena' : t.desempeno >= 40 ? 'regular' : 'mala';
    Modal.mostrar({ ic: '📋', titulo: 'Evaluación de desempeño', texto: `<p>Tu jefe revisó tus últimos años como <b>${d.niveles[t.nivel]}</b>. Tu evaluación fue <b>${nota}</b> (${Math.round(t.desempeno)}%).</p>`, opciones: [
      op('💬 Negociar un aumento', () => { const p = 0.25 + t.desempeno / 160 + Habilidades.nivel('carisma') * 0.04; if (R.chance(p)) { const x = R.float(0.05, 0.12); t.infl = (t.infl || 1) * (1 + x); mod({ felicidad: 5 }); log(`💰 Negociaste un aumento del ${Math.round(x * 100)}%. Nuevo sueldo: ${fmt$(Trabajo.salario())} al año.`, 'bueno'); } else { mod({ felicidad: -3, estres: 3 }); log('Tu jefe dijo que "no hay presupuesto este año".', 'malo'); } }),
      op('🎯 Pedir metas para ascender', () => { t.desempeno = clamp(t.desempeno + 6); mod({ estres: 2 }); log('Acordaste metas claras con tu jefe para ascender.', 'bueno'); }),
      ...(t.desempeno < 40 ? [op('🙏 Prometer mejorar', () => { t.desempeno = clamp(t.desempeno + 10); mod({ estres: 5 }); log('Prometiste mejorar. Tienes un año para demostrarlo.'); })] : [op('Agradecer y seguir', () => mod({ felicidad: 1 }))]),
    ] });
  },
  estancado(t, d, cima) {
    Modal.mostrar({ ic: '⏳', titulo: `${t.sinAscenso} años en el mismo puesto`, texto: `<p>Llevas ${t.sinAscenso} años como <b>${d.niveles[t.nivel]}</b>${cima ? ', y en este trabajo ya no hay más arriba' : ' sin un ascenso'}. ¿Qué haces?</p>`, opciones: [
      ...(!cima ? [op('📈 Pedir el ascenso de una vez', () => Trabajo.pedirAscenso())] : []),
      op('🔎 Buscar otro trabajo', () => { log('Decidiste buscar otro trabajo.'); setTimeout(() => { if (!Modal.activo) Ocupacion.abrir(); }, 50); }),
      op('🎓 Estudiar algo nuevo', () => { setTimeout(() => { if (!Modal.activo) Ocupacion.abrir(); }, 50); }),
      op('😌 Estoy bien así', () => { mod({ estres: -3, felicidad: 2 }); log(`Aceptaste que te gusta tu trabajo como ${d.niveles[t.nivel]} tal como es.`); }),
    ] });
  },
  oferta(t, d) {
    const emp = R.pick(['una empresa de la competencia', 'una multinacional', 'una startup que está creciendo', 'una empresa familiar muy respetada']), x = R.float(0.18, 0.35);
    Modal.mostrar({ ic: '📨', titulo: 'Te quieren en otra empresa', texto: `<p>${emp.charAt(0).toUpperCase() + emp.slice(1)} te ofrece el mismo puesto con un <b>${Math.round(x * 100)}% más de sueldo</b>.</p>`, opciones: [
      op('Aceptar la oferta', () => { t.infl = (t.infl || 1) * (1 + x); t.anios = 0; t.sinAscenso = 0; t.desempeno = 60; mod({ felicidad: 6, estres: 4 }); log(`📨 Te cambiaste a ${emp}. Nuevo sueldo: ${fmt$(Trabajo.salario())} al año.`, 'bueno'); }),
      op('Usarla para negociar con mi jefe', () => { if (R.chance(0.55)) { t.infl = (t.infl || 1) * (1 + x * 0.6); log(`Tu jefe igualó parte de la oferta para que no te fueras. Nuevo sueldo: ${fmt$(Trabajo.salario())}.`, 'bueno'); mod({ felicidad: 4 }); } else { t.desempeno = clamp(t.desempeno - 10); log('A tu jefe no le gustó el chantaje. La relación se enfrió.', 'malo'); } }),
      op('Rechazarla', () => { t.desempeno = clamp(t.desempeno + 3); log('Rechazaste la oferta por lealtad a tu empresa.'); }),
    ] });
  },
};

/* ---------------- 🎗️ Enfermedades graves con decisiones ---------------- */
const Diagnostico = {
  grave(n) { const d = ENFERMEDADES[n]; return d && d.muerte >= 0.05; },
  abrir(n, segunda) {
    const p = S.p, d = ENFERMEDADES[n]; if (!p.enf.some(e => e.n === n)) return;
    const caro = Math.round(d.costo * eco()), barato = Math.round(caro * 0.12), exp = Math.round(caro * 0.45);
    const curar = (msg) => { p.enf = p.enf.filter(e => e.n !== n); Estado.darLogro('vencedor'); mod({ felicidad: 15, salud: 8 }); log(msg, 'raro'); Album.foto('🎗️', `Venciste ${n.toLowerCase()}`, null, 'feliz'); Ecos.sembrar('recaida', R.int(2, 6), { n }); };
    const familia = () => { const f = [...personas('pareja', 'conyuge'), ...hijos().filter(h => h.edad >= 10), ...personas('padre', 'madre')].slice(0, 3); if (f.length) { f.forEach(x => x.cercania = clamp(x.cercania + 8)); log(`❤️ ${f.map(x => x.nombre).join(', ').replace(/, ([^,]*)$/, ' y $1')} no se separaron de ti durante el tratamiento.`, 'bueno'); } };
    Modal.mostrar({ ic: d.ic, titulo: segunda ? 'La segunda opinión' : `Diagnóstico: ${n}`, clase: 'grave', texto: `<p>${segunda ? 'El segundo especialista confirma el diagnóstico.' : `El médico te mira serio: tienes <b>${n.toLowerCase()}</b>.`} Hay que decidir qué hacer.</p>`, opciones: [
      op(`🏥 Tratamiento en clínica privada (${fmt$(caro)})`, () => { p.dinero -= caro; mod({ estres: 8, salud: -5 }); familia(); if (R.chance(Math.min(0.9, d.cura + 0.2))) curar(`🎗️ El tratamiento funcionó: venciste ${n.toLowerCase()}.`); else log(`El tratamiento ayudó, pero ${n.toLowerCase()} sigue ahí. Hay que seguir luchando.`, 'malo'); }),
      op(`🏛️ Hospital público (${fmt$(barato)}, lista de espera)`, () => { p.dinero -= barato; mod({ estres: 12 }); familia(); if (R.chance(Math.max(0.1, d.cura - 0.1))) curar(`🎗️ Tras meses de espera y tratamiento en el hospital público, venciste ${n.toLowerCase()}.`); else { mod({ salud: -6 }); log('La lista de espera fue larga y la enfermedad avanzó.', 'malo'); } }),
      op(`🧪 Tratamiento experimental (${fmt$(exp)})`, () => { p.dinero -= exp; mod({ estres: 10 }); if (R.chance(0.5)) curar(`🧪 ¡El tratamiento experimental funcionó! Los médicos escribieron un artículo sobre tu caso.`); else { mod({ salud: -18 }); log('🧪 El tratamiento experimental no funcionó y te dejó muy débil.', 'malo'); } }),
      ...(!segunda ? [op('🩺 Pedir una segunda opinión', () => { if (R.chance(0.12)) { p.enf = p.enf.filter(e => e.n !== n); mod({ felicidad: 18 }); log(`🩺 ¡Fue un error de diagnóstico! No tienes ${n.toLowerCase()}.`, 'raro'); } else setTimeout(() => this.abrir(n, true), 0); })] : []),
      op('Seguir con mi vida sin tratarme', () => { mod({ estres: 4 }); log(`Decidiste no tratarte ${n.toLowerCase()} por ahora.`, 'malo'); }),
    ] });
  },
};

/* ---------------- 🧭 Momentos clave por década ---------------- */
const ENFOQUES = { carrera: ['💼', 'tu carrera'], familia: ['👨‍👩‍👧', 'tu familia'], aventura: ['🌍', 'vivir aventuras'], calma: ['🌿', 'una vida tranquila'] };
const Momentos = {
  hecho(k) { const p = S.p; p.momentos = p.momentos || {}; if (p.momentos[k]) return true; p.momentos[k] = S.anio; return false; },
  anual() {
    const p = S.p; if (p.carcel || !p.vivo) return;
    this.enfoque();
    if (p.edad === 30 && !this.hecho('30')) return this.treinta();
    if (p.edad >= 40 && p.edad <= 43 && R.chance(0.5) && !this.hecho('40')) return this.cuarenta();
    if (p.edad >= 40 && !p.momentos?.nido && hijos().length && hijos().every(h => h.edad >= 19) && !this.hecho('nido')) return this.nido();
    if (p.edad === 50 && !this.hecho('50')) return this.cincuenta();
    if (p.edad === 70 && !this.hecho('70')) return this.setenta();
  },
  enfoque() {
    const p = S.p, e = p.enfoque; if (!e || p.edad >= 40) return;
    if (e === 'carrera' && p.trabajo) p.trabajo.desempeno = clamp(p.trabajo.desempeno + 3);
    if (e === 'familia') { [...personas('pareja', 'conyuge'), ...hijos()].forEach(x => x.cercania = clamp(x.cercania + 2)); mod({ estres: -1 }); }
    if (e === 'aventura') { mod({ felicidad: 2 }); p.dinero -= Math.round(400 * eco()); }
    if (e === 'calma') mod({ estres: -3 });
  },
  treinta() {
    Modal.mostrar({ ic: '🎂', titulo: 'Cumpliste 30', clase: 'celebra', texto: '<p>Una nueva década. Te detienes a pensar: ¿en qué vas a poner tu energía durante tus 30?</p>', opciones: Object.entries(ENFOQUES).map(([k, [ic, n]]) => op(`${ic} En ${n}`, () => { S.p.enfoque = k; log(`🧭 Decidiste dedicar tus 30 a ${n}.`, 'bueno'); })) });
  },
  cuarenta() {
    const p = S.p;
    Modal.mostrar({ ic: '🌀', titulo: 'La crisis de los 40', texto: '<p>Te miras al espejo y te preguntas si esta es la vida que querías. Algo tiene que cambiar.</p>', opciones: [
      op('🔄 Cambiar de carrera por completo', () => { if (p.trabajo) Trabajo.dejar('🔄 Renunciaste para empezar de cero en algo que te apasione.'); mod({ felicidad: 8, estres: 6 }); p.dinero -= Math.round(2000 * eco()); log('Empezaste a formarte en algo totalmente nuevo. Da miedo, pero te sientes viv' + gx(p, 'o', 'a') + '.', 'bueno'); }),
      op('🏃 Entrenar para una maratón', () => { mod({ salud: 8, felicidad: 6, estres: -5 }); log('🏅 Corriste tu primera maratón a los ' + p.edad + '. Llegaste último de tu grupo, pero llegaste.', 'raro'); Album.foto('🏅', 'Tu primera maratón', null, 'feliz'); }),
      op('🏎️ Comprarme un auto deportivo', () => { const c = Math.round(60000 * eco()); p.dinero -= c; p.bienes.push({ id: uid(), tipo: 'auto', n: 'Auto deportivo de la crisis', ic: '🏎️', valor: Math.round(c * 0.7) }); mod({ felicidad: 7, apariencia: 1 }); log('🏎️ Te compraste un auto deportivo rojo. Tus amigos se rieron… y luego te pidieron dar una vuelta.'); }),
      op('🛋️ Ir a terapia', () => { p.dinero -= Math.round(1500 * eco()); mod({ estres: -12, felicidad: 6 }); log('🛋️ Un año de terapia te ayudó a entender qué quieres de verdad.', 'bueno'); }),
      op('Seguir como si nada', () => mod({ felicidad: -4 })),
    ] });
  },
  nido() {
    const p = S.p, pa = pareja();
    Modal.mostrar({ ic: '🪺', titulo: 'El nido vacío', texto: '<p>Tus hijos ya hicieron su vida. La casa está en silencio por primera vez en muchos años.</p>', opciones: [
      ...(pa ? [op(`💞 Redescubrir a ${pa.nombre}`, () => { pa.cercania = clamp(pa.cercania + 15); mod({ felicidad: 8 }); log(`💞 Tú y ${pa.nombre} volvieron a salir como novios.`, 'bueno'); })] : []),
      op('🏡 Mudarme a algo más pequeño', () => { p.dinero += Math.round(15000 * eco()); mod({ estres: -4 }); log('🏡 Te mudaste a una casa más pequeña y ahorraste bastante.'); }),
      op('🎨 Retomar un sueño olvidado', () => { Habilidades.ganar(R.pick(['pintura', 'musica', 'escritura']), 60, true); mod({ felicidad: 7 }); log('🎨 Retomaste ese sueño que dejaste cuando nacieron tus hijos.', 'bueno'); }),
      op('😢 Extrañarlos todos los días', () => { hijos().forEach(h => h.cercania = clamp(h.cercania + 6)); mod({ felicidad: -5 }); log('Llamas a tus hijos casi todos los días.'); }),
    ] });
  },
  cincuenta() {
    const p = S.p, malos = p.rel.filter(r => r.vivo && (r.tipo === 'ex' || r.tipo === 'rival' || (r.cercania < 25 && ['padre', 'madre', 'hermano', 'hijo'].includes(r.tipo))));
    const x = malos[0];
    Modal.mostrar({ ic: '🎂', titulo: 'Medio siglo', texto: `<p>Cumples 50. Ya viviste más de la mitad del camino. ¿Qué haces con lo que queda?</p>`, opciones: [
      ...(x ? [op(`🕊️ Hacer las paces con ${x.nombre}`, () => { x.cercania = clamp(x.cercania + 35); mod({ felicidad: 8, karma: 4, estres: -4 }); log(`🕊️ Después de años, te reconciliaste con ${x.nombre}. Lloraron los dos.`, 'raro'); })] : []),
      op('🩺 Hacerme el chequeo completo', () => { p.dinero -= Math.round(800 * eco()); const grave = p.enf.find(e => Diagnostico.grave(e.n)); if (grave) { log(`🩺 El chequeo detectó a tiempo tu ${grave.n.toLowerCase()}.`, 'malo'); setTimeout(() => Diagnostico.abrir(grave.n), 0); } else { mod({ salud: 5 }); log('🩺 El chequeo completo salió bien. Te prometiste cuidarte más.', 'bueno'); } }),
      op('✈️ Hacer el viaje de mis sueños', () => { p.dinero -= Math.round(6000 * eco()); mod({ felicidad: 12, estres: -8 }); p.cont.viajes = (p.cont.viajes || 0) + 1; log('✈️ Hiciste por fin el viaje que soñabas desde joven.', 'raro'); Album.foto('✈️', 'El viaje de tus sueños', null, 'feliz'); }),
      op('🎉 Una gran fiesta', () => { p.dinero -= Math.round(1500 * eco()); mod({ felicidad: 9 }); p.rel.filter(r => r.vivo).forEach(r => r.cercania = clamp(r.cercania + 3)); log('🎉 Hiciste una fiesta enorme por tus 50. Vino gente que no veías hace décadas.', 'bueno'); }),
    ] });
  },
  setenta() {
    const p = S.p;
    Modal.mostrar({ ic: '📜', titulo: 'Tu legado', texto: '<p>A los 70 piensas en lo que dejarás cuando ya no estés.</p>', opciones: [
      op('✍️ Escribir mis memorias', () => { Habilidades.ganar('escritura', 80, true); mod({ felicidad: 6 }); log('✍️ Escribiste tus memorias. Tus nietos no pueden dejar de leerlas.', 'bueno'); if (p.st.fama > 40) { p.dinero += Math.round(20000 * eco()); log('📚 Una editorial publicó tus memorias.', 'raro'); } }),
      op('🧑‍🏫 Ser mentor de alguien joven', () => { mod({ karma: 6, felicidad: 6 }); log('🧑‍🏫 Empezaste a enseñarle todo lo que sabes a alguien joven del barrio.', 'bueno'); Ecos.sembrar('mentor', R.int(3, 6), {}); }),
      op('📄 Dejar todo en orden (testamento)', () => { mod({ estres: -8 }); log('📄 Hiciste tu testamento. Te quitaste un peso de encima.'); }),
      op('🌳 Plantar un árbol para mis nietos', () => { mod({ felicidad: 4, karma: 2 }); log('🌳 Plantaste un árbol en el patio. Dijiste que es para cuando tus nietos sean grandes.'); }),
    ] });
  },
};

/* ---------------- 🧒 Adolescencia ---------------- */
const TRABAJOS_VERANO = [
  { ic: '🍦', n: 'Heladería', edad: 13, pago: 350, ef: { felicidad: 2 }, txt: 'Serviste helados todo el verano y te comiste unos cuantos.' },
  { ic: '📄', n: 'Repartir volantes', edad: 13, pago: 200, ef: { salud: 1 }, txt: 'Repartiste volantes por todo el barrio bajo el sol.' },
  { ic: '🧑‍🏫', n: 'Dar clases a niños', edad: 14, pago: 450, ef: { inteligencia: 1 }, int: 60, txt: 'Diste clases de matemáticas a niños del barrio.' },
  { ic: '🛟', n: 'Salvavidas en la piscina', edad: 16, pago: 600, ef: { salud: 2, apariencia: 1 }, salud: 60, txt: 'Fuiste salvavidas en la piscina municipal. Rescataste a un niño que se cayó al agua.' },
  { ic: '🐕', n: 'Pasear perros', edad: 12, pago: 250, ef: { felicidad: 3 }, txt: 'Paseaste perros de los vecinos. Uno se llamaba Comandante.' },
  { ic: '🎪', n: 'Ayudante en un campamento', edad: 15, pago: 400, ef: { felicidad: 3 }, txt: 'Fuiste ayudante en un campamento de verano. Aprendiste a calmar a 20 niños a la vez.' },
];
const Adolescencia = {
  mesada() {
    const p = S.p; if (p.edad < 9 || p.edad > 17 || p.carcel || !personas('padre', 'madre').length) return;
    const base = { pobre: 0, media: 120, alta: 400, rica: 1500, real: 4000 }[p.clase] ?? 100;
    if (!base) { if (p.edad === 12) log('💸 En tu casa no alcanza para darte mesada. Si quieres plata, tendrás que ganártela.', 'gris'); return; }
    const m = Math.round(base * (1 + (p.edad - 9) * 0.25) * eco());
    p.dinero += m; p.cont.mesada = (p.cont.mesada || 0) + m;
    if (p.edad === 9 || p.edad % 4 === 0) log(`🪙 Tus padres te dan una mesada: este año juntaste ${fmt$(m)}.`, 'gris');
  },
  items(its) {
    const p = S.p; if (p.edad < 12 || p.edad > 17) return;
    its.push({ sec: '☀️ Trabajos de verano' });
    for (const t of TRABAJOS_VERANO) its.push({ ic: t.ic, t: t.n, s: `${fmt$(t.pago * eco())} el verano · no afecta tus notas`, dis: p.edad < t.edad ? `Desde los ${t.edad} años.` : t.int && p.st.inteligencia < t.int ? 'Necesitas más inteligencia.' : t.salud && p.st.salud < t.salud ? 'Necesitas más salud.' : false, fn: () => {
      if (!usar('verano', 1)) return;
      const m = Math.round(t.pago * eco()); p.dinero += m; mod(t.ef); Habilidades.ganar('carisma', 10, true);
      log(`☀️ ${t.txt} Ganaste ${fmt$(m)}.`, 'bueno');
      if (R.chance(0.3)) Ecos.sembrar('jefeVerano', R.int(5, 9), { n: t.n });
    } });
  },
};
COSTO_TIEMPO.verano = 3;

/* ---------------- 🔮 Ecos: decisiones que vuelven años después ---------------- */
const ECOS = {
  defendiste: d => { const n = d.n, f = d.g === 'F'; Modal.mostrar({ ic: '🤝', titulo: 'Una cara conocida', texto: `<p>En una entrevista de trabajo, ${f ? 'la gerente' : 'el gerente'} te reconoce: es <b>${n}</b>, a quien defendiste del acoso en el colegio.</p>`, opciones: [op(`Saludar${f ? 'la' : 'lo'} con cariño`, () => { mod({ felicidad: 10, karma: 3 }); if (S.p.trabajo) { S.p.trabajo.infl = (S.p.trabajo.infl || 1) * 1.15; log(`🤝 ${n} nunca olvidó que l${f ? 'a' : 'o'} defendiste. Te consiguió un aumento del 15%.`, 'raro'); } else { const m = Math.round(3000 * eco()); S.p.dinero += m; log(`🤝 ${n} nunca olvidó que l${f ? 'a' : 'o'} defendiste y te ayudó con ${fmt$(m)} para empezar.`, 'raro'); } })] }); },
  acosaste: d => { mod({ felicidad: -6, karma: -2 }); log(`😶 Viste en las noticias a ${d.n}, a quien molestabas en el colegio. Ahora es famos${d.g === 'F' ? 'a' : 'o'} y contó en una entrevista lo mal que lo pasó. Dijo tu nombre.`, 'malo'); },
  copiaste: () => { if (S.p.trabajo && R.chance(0.5)) { S.p.trabajo.desempeno = clamp(S.p.trabajo.desempeno - 15); log('📝 En el trabajo te pidieron algo que "debiste aprender en el colegio". No tenías idea: aquella vez copiaste.', 'malo'); } else log('📝 Te acordaste del examen que copiaste en el colegio. Nunca aprendiste bien esa materia.'); },
  arbol: () => { mod({ felicidad: 6 }); log('🌳 Pasaste por tu antiguo colegio: el arbolito que plantaste de niño ahora da sombra a todo el patio.', 'bueno'); Album.foto('🌳', 'El árbol que plantaste de niño', null, 'feliz'); },
  carta: d => { Modal.mostrar({ ic: '✉️', titulo: 'Una carta de tu yo de 15 años', texto: `<p>Encuentras la carta que te escribiste a los 15: <i>"Espero que ${d.sueno}. Y que sigas siendo buena persona."</i></p>`, opciones: [op('Sonreír', () => { mod({ felicidad: 6 }); log('✉️ Leíste la carta que te escribiste de adolescente. Te dio mucha ternura.', 'bueno'); }), op('Llorar un poco', () => { mod({ felicidad: 3, estres: -6 }); log('✉️ Lloraste leyendo la carta de tu yo adolescente.'); })] }); },
  jefeVerano: d => { if (S.p.trabajo) return; const m = Math.round(1500 * eco()); S.p.dinero += m; log(`📞 Tu antiguo jefe del verano (${d.n.toLowerCase()}) te recomendó para un trabajo temporal. Ganaste ${fmt$(m)}.`, 'bueno'); },
  recaida: d => { if (!ENFERMEDADES[d.n]) return; if (!S.p.vivo || S.p.enf.some(e => e.n === d.n) || !R.chance(0.25)) { log(`🎗️ Tus controles médicos salieron limpios: sigues libre de ${d.n.toLowerCase()}.`, 'bueno'); return; } Salud.contraer(d.n); log(`🎗️ ${d.n} volvió.`, 'malo'); Diagnostico.abrir(d.n); },
  mentor: () => { mod({ felicidad: 10 }); log('🧑‍🏫 La persona joven a la que enseñaste vino a contarte que logró su sueño. Dijo que fue gracias a ti.', 'raro'); },
  amigoInfancia: d => { log(`📱 ${d.n}, tu mejor amigo de la infancia, te escribió de la nada después de ${d.anios} años. Quedaron en verse.`, 'bueno'); mod({ felicidad: 5 }); },
};
const Ecos = {
  sembrar(id, enAnios, datos = {}) { const p = S.p; p.ecos = p.ecos || []; p.ecos.push({ id, anio: S.anio + enAnios, d: { ...datos, anios: enAnios } }); },
  anual() {
    const p = S.p; if (!p.ecos || !p.ecos.length) return;
    const listos = p.ecos.filter(e => e.anio <= S.anio); p.ecos = p.ecos.filter(e => e.anio > S.anio);
    for (const e of listos.slice(0, 1)) { Errores.seguro('Eco ' + e.id, () => ECOS[e.id] && ECOS[e.id](e.d)); if (['defendiste', 'acosaste', 'copiaste', 'arbol', 'carta', 'amigoInfancia'].includes(e.id)) Estado.darLogro('eco'); }
    p.ecos.push(...listos.slice(1).map(e => ({ ...e, anio: S.anio + 1 })));
  },
};

/* Eventos de juventud que siembran ecos */
EVENTOS.push(
  { id: 'v_acoso', edad: [9, 16], p: 0.05, once: true, fn: p => { const g = R.chance(0.5) ? 'F' : 'M', n = `${R.pick(NOMBRES[g])} ${R.pick(APELLIDOS)}`; _m('😟', 'Acoso en el recreo', `Un grupo se burla de ${n} en el recreo y le quitan su lonchera.`, [
    op('Defender a ' + n.split(' ')[0], () => { mod({ karma: 5, felicidad: 2 }); if (R.chance(0.3)) mod({ salud: -3 }); log(`🛡️ Defendiste a ${n} del grupo de abusones.`, 'bueno'); Ecos.sembrar('defendiste', R.int(12, 22), { n, g }); }),
    op('Unirme a las burlas', () => { mod({ karma: -6 }); log(`Te reíste de ${n} con el grupo.`, 'malo'); Ecos.sembrar('acosaste', R.int(12, 25), { n, g }); }),
    op('Avisar a un profesor', () => { mod({ karma: 3 }); log('Avisaste a un profesor y paró el acoso.'); }),
    op('Mirar para otro lado', () => mod({ karma: -1 })),
  ]); } },
  { id: 'v_copiar', edad: [11, 17], p: 0.05, once: true, fn: p => _m('📝', 'El examen imposible', 'Mañana es el examen más difícil del año y un compañero te ofrece las respuestas.', [
    op('Copiar', () => { if (R.chance(0.2)) { p.edu.notas = clamp(p.edu.notas - 15); mod({ estres: 8 }); log('🚨 Te atraparon copiando. Cero en el examen y citación a tus padres.', 'malo'); } else { p.edu.notas = clamp(p.edu.notas + 8); log('Copiaste y te fue bien. Nadie se enteró… por ahora.'); Ecos.sembrar('copiaste', R.int(8, 15)); } }),
    op('Estudiar toda la noche', () => { mod({ inteligencia: 2, salud: -1, estres: 3 }); p.edu.notas = clamp(p.edu.notas + 4); log('Estudiaste toda la noche y aprobaste por tu cuenta.', 'bueno'); }),
  ]) },
  { id: 'v_arbol', edad: [7, 12], p: 0.05, once: true, fn: p => _m('🌱', 'Día del árbol', 'En el colegio cada alumno puede plantar un arbolito en el patio.', [
    op('Plantar el mío y cuidarlo', () => { mod({ felicidad: 3, karma: 2 }); Habilidades.ganar('jardineria', 20, true); log('🌱 Plantaste un arbolito en el patio del colegio y le pusiste nombre.'); Ecos.sembrar('arbol', R.int(20, 30)); }),
    op('Que lo plante otro', () => {}),
  ]) },
  { id: 'v_carta', edad: [14, 16], p: 0.08, once: true, fn: p => _m('✉️', 'Carta al futuro', 'La profesora pide escribir una carta a tu yo de 30 años. Se guardará en una cápsula del tiempo.', [
    ...['tengas el trabajo de tus sueños', 'hayas viajado por el mundo', 'tengas una familia feliz', 'seas famos' + gx(p, 'o', 'a'), 'hayas sido feliz'].slice(0, 4).map(s => op(`"Espero que ${s}"`, () => { log('✉️ Escribiste una carta a tu yo del futuro y la guardaron en una cápsula del tiempo.'); Ecos.sembrar('carta', 30 - p.edad, { sueno: s }); })),
  ]) },
  { id: 'v_celular', edad: [10, 14], p: 0.35, once: true, fn: p => _m('📱', 'Tu primer celular', 'Por fin tienes tu propio celular. ¿Qué haces primero?', [
    op('Llenarlo de juegos', () => { mod({ felicidad: 6, inteligencia: -1 }); log('📱 Llenaste tu primer celular de juegos. Tus notas lo notaron.'); }),
    op('Crear mis redes sociales', () => { mod({ felicidad: 4, fama: 1 }); log('📱 Creaste tus primeras redes sociales. Publicaste 40 fotos del gato.'); }),
    op('Usarlo para aprender', () => { mod({ inteligencia: 2 }); log('📱 Usaste tu primer celular para ver videos de ciencia.', 'bueno'); }),
    op('Hablar con mis amigos hasta tarde', () => { const a = personas('amigo')[0]; if (a) { a.cercania = clamp(a.cercania + 10); Ecos.sembrar('amigoInfancia', R.int(20, 30), { n: a.nombre }); } mod({ felicidad: 5, salud: -1 }); log('📱 Te quedabas hablando con tus amigos hasta la madrugada.'); }),
  ]) },
  { id: 'v_fiestaRiesgo', edad: [15, 17], p: 0.06, fn: p => _m('🎉', 'La fiesta de los mayores', 'Te invitan a una fiesta de chicos mayores. Dicen que habrá alcohol y que nadie vigila.', [
    op('Ir y portarme bien', () => { mod({ felicidad: 6 }); log('🎉 Fuiste a la fiesta, bailaste y volviste a la hora.', 'bueno'); }),
    op('Ir y probar de todo', () => { if (R.chance(0.35)) { mod({ salud: -8, felicidad: -6 }); personas('padre', 'madre').forEach(x => x.cercania = clamp(x.cercania - 12)); log('🚑 Terminaste en emergencias. Tus padres tuvieron que ir a buscarte.', 'malo'); } else { mod({ felicidad: 8 }); p.adic.alcohol = (p.adic.alcohol || 0) + 8; log('🎉 Fue la noche más loca de tu adolescencia.'); } }),
    op('Inventar una excusa y quedarme', () => mod({ felicidad: -2 })),
  ]) },
);
LOGROS.push(
  { id: 'vencedor', ic: '🎗️', n: 'Vencedor', d: 'Supera una enfermedad grave con tratamiento.' },
  { id: 'eco', ic: '🔮', n: 'Todo vuelve', d: 'Vive las consecuencias de algo que hiciste décadas atrás.' },
);
