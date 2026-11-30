'use strict';
/* =========================================================
   FAMILIA CON VIDA PROPIA
   - Tu pareja tiene metas (ascender, emprender, mudarse,
     tener hijos…) y trae sus propias decisiones.
   - Tus hijos tienen personalidad, viven su infancia y
     adolescencia, eligen profesión y siguen en tu vida.
   ========================================================= */
const METAS_PAREJA = {
  ascenso: '📈 Crecer en su trabajo', emprender: '🏪 Abrir su propio negocio', mudarse: '🌎 Vivir en otro país',
  hijos: '👶 Agrandar la familia', estudiar: '🎓 Volver a estudiar', viajar: '✈️ Conocer el mundo', tranquilidad: '🏡 Una vida tranquila',
};
const PERSONALIDADES = {
  estudioso: '📚 Estudioso', rebelde: '🤘 Rebelde', artista: '🎨 Artista', deportista: '⚽ Deportista',
  timido: '🙈 Tímido', sociable: '🎉 Sociable', curioso: '🔭 Curioso',
};
const Familia = {
  meta(r) { if (!r.meta) r.meta = R.pick(Object.keys(METAS_PAREJA)); return r.meta; },
  pers(h) { if (!h.pers) h.pers = R.pick(Object.keys(PERSONALIDADES)); return h.pers; },
  itemsPersona(r) {
    const its = [];
    if ((r.tipo === 'pareja' || r.tipo === 'conyuge') && r.edad >= 18) its.push({ info: `🎯 Su sueño: <b>${METAS_PAREJA[this.meta(r)]}</b>${r.profesion ? ` · trabaja como ${r.profesion.toLowerCase()}` : ''}` });
    if (r.tipo === 'hijo') its.push({ info: `🧩 Personalidad: <b>${PERSONALIDADES[this.pers(r)]}</b>${r.edad >= 18 && r.profesion ? ` · ${r.profesion}` : ''}` });
    return its;
  },
  anual() {
    const p = S.p;
    if (p.carcel) return;
    const pa = pareja();
    if (pa && pa.edad >= 18 && R.chance(0.28)) this.eventoPareja(pa);
    const hs = hijos().filter(h => h.viveCon !== 'otro' || h.edad >= 18);
    if (hs.length && R.chance(0.3)) this.eventoHijo(R.pick(hs));
    for (const h of hijos()) if (h.edad === 18 && !h.carreraElegida) this.eligeCarrera(h);
  },

  /* ---------- Tu pareja ---------- */
  eventoPareja(r) {
    const p = S.p, m = this.meta(r), su = gx(r, 'él', 'ella');
    const cumplir = () => { r.meta = R.pick(Object.keys(METAS_PAREJA).filter(k => k !== m)); };
    const E = {
      ascenso: () => { const g = Math.round(R.int(3000, 30000) * eco()); r.dinero += g; Modal.mostrar({ ic: '📈', titulo: `¡${r.nombre} consiguió un ascenso!`, texto: `<p>Llega a casa radiante: ahora gana más.</p>`, opciones: [
        { t: `🍷 Celebrarlo con una cena especial (${fmt$(150 * eco())})`, fn: () => { p.dinero -= Math.round(150 * eco()); r.cercania = clamp(r.cercania + 10); mod({ felicidad: 5 }); log(`🍷 Celebraste el ascenso de ${r.nombre}.`, 'bueno'); cumplir(); } },
        op('😐 "Qué bien" y seguir viendo el celular', () => { r.cercania = clamp(r.cercania - 8); log(`${r.nombre} esperaba más entusiasmo por su ascenso.`, 'malo'); cumplir(); }),
      ] }); },
      emprender: () => { const c = Math.round(R.int(5000, 40000) * eco()); Modal.mostrar({ ic: '🏪', titulo: `${r.nombre} quiere emprender`, texto: `<p>${cap(su)} sueña con abrir ${R.pick(['una pastelería', 'un taller', 'una tienda online', 'una agencia de viajes', 'una veterinaria'])}. Necesita ${fmt$(c)}.</p>`, opciones: [
        { t: `💵 Apoyarl${gx(r, 'o', 'a')} con el dinero`, dis: p.dinero < c, fn: () => { p.dinero -= c; r.cercania = clamp(r.cercania + 12); Efectos.suspenso('🏪 Pasa un año…', () => { if (R.chance(0.5)) { const g = Math.round(c * R.float(1.5, 4)); r.dinero += g; p.dinero += Math.round(c * 0.5); log(`🏪 ¡El negocio de ${r.nombre} funciona! Te devolvió parte de la inversión.`, 'raro'); } else { log(`🏪 El negocio de ${r.nombre} cerró. Se perdió el dinero, pero agradece que creíste en ${su}.`, 'malo'); r.cercania = clamp(r.cercania + 4); } cumplir(); }); } },
        op('🤔 "Mejor esperemos un poco"', () => { r.cercania = clamp(r.cercania - 6); }),
      ] }); },
      mudarse: () => { const destino = R.pick(Object.keys(PAISES).filter(x => x !== p.pais)); Modal.mostrar({ ic: '🌎', titulo: `A ${r.nombre} le ofrecen trabajo en ${destino}`, texto: `<p>Es la oportunidad de su vida. ¿Qué hacen?</p>`, opciones: [
        op(`✈️ Mudarnos juntos a ${destino}`, () => { r.cercania = clamp(r.cercania + 15); Actividades.emigrarA(destino, false); cumplir(); }),
        op('💔 Pedirle que la rechace', () => { r.cercania = clamp(r.cercania - 18); mod({ karma: -2 }); log(`${r.nombre} rechazó la oferta por ti. Se nota su frustración.`, 'malo'); }),
        op('📱 Probar una relación a distancia', () => { r.cercania = clamp(r.cercania - 5); mod({ estres: 6 }); log(`${r.nombre} se fue a ${destino}. Ahora viven una relación a distancia.`); if (R.chance(0.35)) { log('La distancia pudo más.', 'malo'); r.tipo === 'conyuge' ? Relaciones.divorcio(r, true) : Relaciones.terminar(r, true); } else cumplir(); }),
      ] }); },
      hijos: () => { const fert = Amorios.fertilidad(r); Modal.mostrar({ ic: '👶', titulo: `${r.nombre} quiere ${hijos().length ? 'otro hijo' : 'formar una familia'}`, texto: '<p>Te lo dice mirándote a los ojos. ¿Qué respondes?</p>', opciones: [
        op('💞 Intentarlo juntos', () => { r.cercania = clamp(r.cercania + 8); mod({ estres: -6 }); if (R.chance(fert)) Amorios.embarazo(r); else log('Lo intentaron este año, sin embarazo todavía.'); cumplir(); }),
        op('🧸 Adoptar', () => { r.cercania = clamp(r.cercania + 6); Relaciones.adoptar(r); cumplir(); }),
        op('⏳ "Todavía no"', () => { r.cercania = clamp(r.cercania - 10); log(`${r.nombre} se quedó triste con tu respuesta.`, 'malo'); }),
      ] }); },
      estudiar: () => { const c = Math.round(3000 * eco()); Modal.mostrar({ ic: '🎓', titulo: `${r.nombre} quiere volver a estudiar`, texto: `<p>Una maestría nocturna: ${fmt$(c)} al año, y menos tiempo en casa.</p>`, opciones: [
        { t: '💪 Apoyarl' + gx(r, 'o', 'a') + ' y cubrir la casa', dis: p.dinero < c, fn: () => { p.dinero -= c; r.cercania = clamp(r.cercania + 10); r.int = clamp((r.int || 50) + 6); mod({ estres: 5 }); log(`🎓 Apoyaste a ${r.nombre} para volver a estudiar.`, 'bueno'); cumplir(); } },
        op('No es buen momento', () => { r.cercania = clamp(r.cercania - 6); }),
      ] }); },
      viajar: () => { const c = Math.round(2500 * Math.max(eco(), 0.6)); Modal.mostrar({ ic: '✈️', titulo: `${r.nombre} te propone un viaje`, texto: `<p>"${R.pick(['Siempre quise ver la aurora boreal', 'Vamos a Machu Picchu', 'Quiero conocer Japón', 'Un crucero, solo tú y yo'])}". Cuesta ${fmt$(c)}.</p>`, opciones: [
        { t: '🧳 ¡Vamos!', dis: p.dinero < c, fn: () => { if (!Tiempo.gastar('vacaciones')) return; p.dinero -= c; r.cercania = clamp(r.cercania + 14); mod({ felicidad: 10, estres: -15 }); p.cont.viajes++; log(`✈️ Hiciste el viaje soñado de ${r.nombre}.`, 'raro'); cumplir(); } },
        op('Otro año', () => { r.cercania = clamp(r.cercania - 4); }),
      ] }); },
      tranquilidad: () => { const ev = R.pick(['crisis', 'enfermo', 'paz']); if (ev === 'crisis') Modal.mostrar({ ic: '😶', titulo: `${r.nombre} está distante`, texto: '<p>Últimamente casi no hablan. Algo pasa.</p>', opciones: [op('🗣️ Sentarse a conversar en serio', () => { r.cercania = clamp(r.cercania + R.int(5, 15)); log(`Tuviste una conversación sincera con ${r.nombre}.`, 'bueno'); }), op('🛋️ Proponer terapia de pareja', () => { p.dinero -= Math.round(1500 * eco()); r.cercania = clamp(r.cercania + 12); }), op('Dejarlo pasar', () => { r.cercania = clamp(r.cercania - 10); })] });
        else if (ev === 'enfermo') Modal.mostrar({ ic: '🤒', titulo: `${r.nombre} está enferm${gx(r, 'o', 'a')}`, texto: '<p>Lleva semanas sin sentirse bien.</p>', opciones: [op('🫶 Cuidarl' + gx(r, 'o', 'a') + ' y acompañarl' + gx(r, 'o', 'a') + ' al médico', () => { r.cercania = clamp(r.cercania + 10); mod({ estres: 5 }); p.dinero -= Salud.costo(500); log(`Cuidaste a ${r.nombre} hasta que se recuperó.`, 'bueno'); }), op('Seguir con mi rutina', () => { r.cercania = clamp(r.cercania - 12); log(`${r.nombre} sintió que no estuviste.`, 'malo'); })] });
        else { r.cercania = clamp(r.cercania + 4); mod({ felicidad: 3 }); log(`🏡 Un domingo cualquiera con ${r.nombre}: café, una serie y nada más. Perfecto.`); } },
    };
    E[m]();
  },

  /* ---------- Tus hijos ---------- */
  eventoHijo(h) {
    const p = S.p, t = this.pers(h), e = h.edad, n = h.nombre;
    if (e < 6) return;
    if (e >= 18) return this.hijoAdulto(h);
    const nino = e < 13;
    const E = {
      estudioso: () => nino ? (() => { h.int = clamp(h.int + 4); h.cercania = clamp(h.cercania + 4); mod({ felicidad: 4 }); log(`🏅 ${n} ganó el premio al mejor promedio del colegio.`, 'bueno'); })() : Modal.mostrar({ ic: '🧮', titulo: `${n} clasificó a la olimpiada de matemáticas`, texto: '<p>Necesita un tutor para prepararse.</p>', opciones: [{ t: `Pagarle un tutor (${fmt$(800 * eco())})`, dis: p.dinero < 800 * eco(), fn: () => { p.dinero -= Math.round(800 * eco()); h.int = clamp(h.int + 8); if (R.chance(0.4)) { log(`🥇 ¡${n} ganó medalla de oro en la olimpiada!`, 'raro'); mod({ felicidad: 8 }); } else log(`${n} quedó entre los mejores de la olimpiada.`, 'bueno'); } }, op('Que estudie por su cuenta', () => { h.int = clamp(h.int + 3); })] }),
      rebelde: () => Modal.mostrar({ ic: '🤘', titulo: nino ? `${n} se metió en problemas` : `${n} llegó a las 4 de la mañana`, texto: nino ? `<p>${n} pintó un dibujo en la pared del colegio. La directora quiere verte.</p>` : `<p>${n} no contestaba el teléfono. Acaba de entrar a casa en silencio.</p>`, opciones: [
        op('🗣️ Hablar con calma y poner límites claros', () => { h.cercania = clamp(h.cercania + 5); h.int = clamp(h.int + 1); log(`Pusiste límites a ${n} sin gritar. Funcionó… por ahora.`, 'bueno'); }),
        op('📵 Castigo ejemplar', () => { h.cercania = clamp(h.cercania - 10); if (R.chance(0.3)) { h.pers = 'rebelde'; log(`${n} se rebeló aún más con el castigo.`, 'malo'); } else log(`${n} aprendió la lección (de mala gana).`); }),
        op('🙃 Restarle importancia', () => { h.cercania = clamp(h.cercania + 2); if (R.chance(0.3)) Historias.sembrar('hijo_problemas', { id: h.id }, R.int(1, 4)); }),
      ] }),
      artista: () => nino ? (() => { h.cercania = clamp(h.cercania + 5); log(`🎨 Un dibujo de ${n} ganó un concurso escolar. Lo enmarcaste.`, 'bueno'); })() : Modal.mostrar({ ic: '🎸', titulo: `${n} quiere dedicarse al arte`, texto: '<p>Formó una banda y dice que no quiere ir a la universidad.</p>', opciones: [
        op('🎶 Apoyar su sueño', () => { h.cercania = clamp(h.cercania + 12); h.suenoArte = true; log(`Apoyaste el sueño artístico de ${n}.`, 'bueno'); }),
        op('🎓 Insistir en que estudie algo "serio"', () => { h.cercania = clamp(h.cercania - 10); h.int = clamp(h.int + 3); }),
      ] }),
      deportista: () => nino ? (() => { h.cercania = clamp(h.cercania + 4); log(`⚽ El equipo de ${n} ganó el torneo del barrio. Gritaste más que nadie.`, 'bueno'); })() : Modal.mostrar({ ic: '🏅', titulo: `Un ojeador vio jugar a ${n}`, texto: '<p>Le ofrecen una beca deportiva en otra ciudad.</p>', opciones: [op('Dejarl' + gx(h, 'o', 'a') + ' ir', () => { h.becaDeportiva = true; h.cercania = clamp(h.cercania + 8); log(`🏅 ${n} aceptó una beca deportiva.`, 'raro'); }), op('Que se quede a estudiar', () => { h.cercania = clamp(h.cercania - 8); })] }),
      timido: () => Modal.mostrar({ ic: '🙈', titulo: `${n} no tiene amigos`, texto: `<p>${n} pasa los recreos sol${gx(h, 'o', 'a')}. Te lo confesó llorando.</p>`, opciones: [
        op('🎭 Inscribirl' + gx(h, 'o', 'a') + ' en teatro o un deporte', () => { p.dinero -= Math.round(300 * eco()); h.cercania = clamp(h.cercania + 6); if (R.chance(0.6)) log(`${n} hizo sus primeros amigos en la actividad nueva.`, 'bueno'); }),
        op('🫂 Escucharl' + gx(h, 'o', 'a') + ' y pasar más tiempo juntos', () => { h.cercania = clamp(h.cercania + 10); }),
        op('"Ya se le pasará"', () => { h.cercania = clamp(h.cercania - 6); }),
      ] }),
      sociable: () => { h.cercania = clamp(h.cercania + 3); mod({ estres: 2, felicidad: 2 }); log(nino ? `🎉 ${n} organizó una pijamada con 8 amigos. Tu casa sobrevivió.` : `🎉 ${n} es de lo más popular del colegio y ya tiene su primer amor.`); },
      curioso: () => { h.int = clamp(h.int + 3); log(nino ? `🔧 ${n} desarmó la tostadora "para ver cómo funciona". Ya no funciona.` : `🔭 ${n} construyó un telescopio casero y te mostró los anillos de Saturno.`, 'bueno'); },
    };
    E[t]();
  },
  eligeCarrera(h) {
    const t = this.pers(h);
    h.carreraElegida = true;
    const opts = {
      estudioso: h.int > 65 ? ['Médico', 'Ingeniero', 'Abogado', 'Científico'] : ['Contador', 'Profesor'],
      artista: h.suenoArte ? ['Músico', 'Actor', 'Pintor', 'Diseñador'] : ['Diseñador', 'Arquitecto'],
      deportista: h.becaDeportiva ? ['Futbolista profesional', 'Entrenador'] : ['Entrenador', 'Fisioterapeuta'],
      rebelde: ['Emprendedor', 'Desempleado', 'Músico', 'Chef'], timido: ['Programador', 'Bibliotecario', 'Investigador'],
      sociable: ['Vendedor', 'Periodista', 'Relacionista público', 'Político'], curioso: ['Ingeniero', 'Científico', 'Programador'],
    }[t];
    h.profesion = R.pick(opts);
    h.exito = clamp(h.int / 100 + h.cercania / 300 + R.float(-0.2, 0.3), 0.1, 1.5);
    log(`🎓 ${h.nombre} cumplió 18 y decidió su camino: <b>${h.profesion.toLowerCase()}</b>.`, 'info');
  },
  hijoAdulto(h) {
    const p = S.p, n = h.nombre;
    if (h.profesion && h.profesion !== 'Desempleado') h.dinero += Math.round(R.int(2000, 20000) * eco() * (h.exito || 0.5));
    const ev = R.peso([[3, 'visita'], [2, 'dinero'], [h.exito > 0.9 ? 2 : 0, 'exito'], [2, 'consejo'], [1, 'regalo']]);
    if (ev === 'visita') { h.cercania = clamp(h.cercania + 5); mod({ felicidad: 4 }); log(`🏡 ${n} vino a visitarte el fin de semana.`); }
    else if (ev === 'dinero') { const c = Math.round(R.int(1000, 15000) * eco()); Modal.mostrar({ ic: '💸', titulo: `${n} necesita ayuda`, texto: `<p>Se atrasó con el alquiler y te pide ${fmt$(c)}.</p>`, opciones: [{ t: 'Prestárselo', dis: p.dinero < c, fn: () => { p.dinero -= c; h.cercania = clamp(h.cercania + 8); if (R.chance(0.5)) { p.dinero += c; log(`${n} te devolvió el préstamo.`, 'bueno'); } } }, op('Que aprenda a arreglárselas', () => { h.cercania = clamp(h.cercania - 10); })] }); }
    else if (ev === 'exito') { mod({ felicidad: 8 }); h.cercania = clamp(h.cercania + 4); log(`🌟 ${n} ${R.pick(['recibió un premio en su trabajo', 'fue ascendid' + gx(h, 'o', 'a') + ' a un puesto directivo', 'salió en el periódico por su trabajo'])}. Estás orgullos${gx(p, 'o', 'a')}.`, 'raro'); }
    else if (ev === 'consejo') Modal.mostrar({ ic: '🧭', titulo: `${n} te pide consejo`, texto: `<p>Tiene que decidir entre ${R.pick(['un trabajo seguro y uno que le apasiona', 'quedarse en el país o irse al extranjero', 'casarse o esperar'])}.</p>`, opciones: [op('Sigue tu corazón', () => { h.exito = clamp((h.exito || 0.5) + R.float(-0.2, 0.3), 0.1, 1.5); h.cercania = clamp(h.cercania + 5); }), op('Ve a lo seguro', () => { h.exito = clamp((h.exito || 0.5) + 0.05, 0.1, 1.5); h.cercania = clamp(h.cercania + 3); })] });
    else if (h.dinero > 20000 * eco()) { const g = Math.round(h.dinero * 0.05); h.dinero -= g; p.dinero += g; log(`🎁 ${n} te sorprendió con un regalo de ${fmt$(g)} "por todo lo que hiciste por mí".`, 'raro'); }
  },
};
