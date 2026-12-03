'use strict';
/* =========================================================
   INFANCIA JUGABLE: cosas de niños con consecuencias,
   amigos del barrio y momentos de la niñez.
   ========================================================= */
const Infancia = {
  items(a) {
    const p = S.p;
    if (p.edad < 6 || p.edad > 12) return;
    a('⚽', 'Jugar a la pelota en la calle', '+salud, +amigos', () => { if (!usar('infJugar', 2)) return; mod({ salud: 2, felicidad: 4 }); Habilidades.ganar('combate', 8, true); if (R.chance(0.25)) Relaciones.nuevoAmigo('jugando a la pelota'); else if (R.chance(0.1)) { const v = R.pick(Barrio.b().vecinos); v.cercania = clamp(v.cercania - 10); log(`💥 La pelota rompió una ventana de ${v.nombre}. Tus padres tuvieron que pagarla.`, 'malo'); personas('padre', 'madre').forEach(x => x.cercania = clamp(x.cercania - 4)); } else log('Jugaste a la pelota hasta que oscureció.'); });
    a('🗺️', 'Explorar el barrio', 'Nunca sabes qué vas a encontrar', () => { if (!usar('infExplorar', 1)) return; this.explorar(); });
    a('😈', 'Hacer una travesura', 'Divertido… si no te atrapan', () => { if (!usar('infTravesura', 1)) return; this.travesura(); });
    a('🤝', 'Hacer un amigo en el recreo', '', () => { if (!usar('infAmigo', 1)) return; if (R.chance(0.65 + (Rasgos.tiene('carisma') ? 0.2 : 0) - (Rasgos.tiene('timido') ? 0.2 : 0))) Relaciones.nuevoAmigo('en el recreo'); else { mod({ felicidad: -2 }); log('Intentaste hacer amigos en el recreo, pero te ignoraron.'); } });
    a('🎮', 'Jugar videojuegos', '+felicidad', () => { if (!usar('jugar', 2)) return; mod({ felicidad: 4 }); if (R.chance(0.3)) Habilidades.ganar('programacion', 6, true); log('Pasaste la tarde jugando videojuegos.'); });
    a('💰', 'Pedir propina a tus padres', '', () => { if (!usar('propina', 1)) return; const pa = personas('padre', 'madre').sort((x, y) => y.dinero - x.dinero)[0]; if (pa && R.chance(pa.cercania / 110)) { const m = Math.round(R.int(2, 20) * eco() * (p.clase === 'rica' ? 10 : p.clase === 'alta' ? 3 : 1)); pa.dinero -= m; p.dinero += m; log(`${pa.nombre} te dio ${fmt$(m)} de propina.`); } else log('Te dijeron que el dinero no crece en los árboles.'); });
  },
  explorar() {
    const p = S.p;
    const r = R.peso([[25, 'moneda'], [20, 'gato'], [15, 'perdido'], [15, 'amigo'], [10, 'casa'], [10, 'tesoro'], [5, 'nada']]);
    if (r === 'moneda') { const m = Math.round(R.int(1, 10) * eco()); p.dinero += m; log(`🪙 Encontraste ${fmt$(m)} tirados en la vereda. ¡Fortuna!`, 'bueno'); }
    else if (r === 'gato') { mod({ felicidad: 4 }); log('🐈 Seguiste a un gato callejero hasta un jardín secreto lleno de flores.'); }
    else if (r === 'perdido') { mod({ estres: 6 }); log('😰 Te alejaste demasiado y te perdiste. Un vecino amable te llevó a casa.', 'malo'); personas('padre', 'madre').forEach(x => x.cercania = clamp(x.cercania - 3)); }
    else if (r === 'amigo') Relaciones.nuevoAmigo('explorando el barrio');
    else if (r === 'casa') Modal.mostrar({ ic: '🏚️', titulo: 'La casa abandonada', texto: '<p>Al final de la calle hay una casa abandonada. Dicen que está embrujada.</p>', opciones: [
      op('Entrar', () => { if (R.chance(0.2)) Coleccion.encontrar(Coleccion.idDeRareza(R.peso([[70, 'comun'], [25, 'raro'], [5, 'epico']])), 'en la casa abandonada del barrio'); else if (R.chance(0.3)) { mod({ salud: -5 }); log('Te caíste por una escalera podrida. Volviste con un raspón y una historia.', 'malo'); } else { mod({ felicidad: 6 }); log('👻 Entraste a la casa "embrujada". Ahora eres leyenda en el colegio.', 'raro'); } }),
      op('Mejor no', () => {}),
    ] });
    else if (r === 'tesoro') { mod({ felicidad: 5 }); log('🗝️ Enterraste una cápsula del tiempo con tus juguetes favoritos.'); Historias.sembrar('capsula', {}, R.int(20, 35)); }
    else log('Diste vueltas por el barrio. Nada nuevo.');
  },
  travesura() {
    const p = S.p;
    Modal.mostrar({ ic: '😈', titulo: '¿Qué travesura haces?', opciones: [
      op('🔔 Tocar timbres y salir corriendo', () => this.resultado(0.7, 'Tocaste todos los timbres de la cuadra y nadie te atrapó.', 'Un vecino te atrapó y llamó a tus padres.')),
      op('🎨 Pintar un mural en la pared de la casa', () => this.resultado(0.2, 'Tus padres… ¿lo encontraron lindo? ¡Lo dejaron!', 'Te castigaron un mes sin salir.', true)),
      op('🍪 Robar galletas de la despensa', () => this.resultado(0.6, 'Misión cumplida: galletas para todos.', 'Te encontraron con las manos en la masa (literalmente).')),
      op('🐸 Esconder una rana en la mochila de tu hermano', () => { const h = personas('hermano')[0]; if (h) { h.cercania = clamp(h.cercania - 5); } this.resultado(0.5, 'El grito se escuchó en todo el barrio. Valió la pena.', 'Tu hermano te acusó y te castigaron.'); }),
    ] });
  },
  resultado(prob, bien, mal, arte) {
    const p = S.p;
    mod({ karma: -1 });
    if (R.chance(prob)) { mod({ felicidad: 6 }); log(`😈 ${bien}`, 'raro'); if (arte) Habilidades.ganar('pintura', 20, true); }
    else { mod({ felicidad: -4 }); personas('padre', 'madre').forEach(x => x.cercania = clamp(x.cercania - 6)); log(`😬 ${mal}`, 'malo'); }
  },
};

/* ---------- Momentos de la niñez ---------- */
EVENTOS.push(
  { id: 'primerDia', edad: [6, 6], p: 1, once: true, fn: p => Modal.mostrar({ ic: '🎒', titulo: 'Primer día de colegio', texto: '<p>Tu mamá o papá te deja en la puerta. Todo es enorme y nuevo.</p>', opciones: [
    op('😁 Entrar corriendo', () => { mod({ felicidad: 5 }); if (R.chance(0.5)) Relaciones.nuevoAmigo('el primer día de clases'); }),
    op('😭 Llorar abrazad' + gx(p, 'o', 'a') + ' a su pierna', () => { mod({ felicidad: -3 }); personas('padre', 'madre').forEach(x => x.cercania = clamp(x.cercania + 4)); log('Lloraste el primer día de clases. Al día siguiente ya no.'); }),
  ] }) },
  { id: 'diente', edad: [5, 8], p: 0.5, once: true, fn: p => { const m = Math.round(R.int(1, 5) * eco() * (p.clase === 'rica' ? 5 : 1)); p.dinero += m; mod({ felicidad: 4 }); log(`🦷 Se te cayó un diente y el Ratón Pérez te dejó ${fmt$(m)} bajo la almohada.`); } },
  { id: 'perdidoSuper', edad: [4, 8], p: 0.06, once: true, fn: p => Modal.mostrar({ ic: '🛒', titulo: 'Te perdiste en el supermercado', texto: '<p>Te distrajiste con los juguetes y ya no ves a nadie de tu familia.</p>', opciones: [
    op('Buscar a un guardia de seguridad', () => { mod({ inteligencia: 1 }); log('Le pediste ayuda a un guardia y te reencontraste con tu familia. ¡Muy bien hecho!', 'bueno'); }),
    op('Llorar en medio del pasillo', () => { mod({ felicidad: -4, estres: 5 }); log('Lloraste hasta que tu familia te encontró.'); }),
  ] }) },
  { id: 'deletreo', edad: [7, 12], p: 0.05, fn: p => { const ok = R.chance(p.st.inteligencia / 120); mod(ok ? { felicidad: 8, inteligencia: 2 } : { felicidad: -3 }); log(ok ? '🏆 ¡Ganaste el concurso de deletreo del colegio!' : 'Quedaste eliminad' + gx(p, 'o', 'a') + ' en el concurso de deletreo por la palabra "otorrinolaringólogo".', ok ? 'bueno' : 'malo'); } },
  { id: 'mejorAmigoSeMuda', edad: [7, 14], p: 0.05, cond: () => personas('amigo').some(a => a.cercania > 60), fn: p => { const a = personas('amigo').find(x => x.cercania > 60); Modal.mostrar({ ic: '📦', titulo: `${a.nombre} se muda lejos`, texto: '<p>Tu mejor amigo se va a vivir a otra ciudad.</p>', opciones: [
    op('✉️ Prometer escribirse siempre', () => { a.cercania = clamp(a.cercania + 10); mod({ felicidad: -5 }); log(`Te despediste de ${a.nombre} prometiendo escribirse.`); }),
    op('😢 Enojarte y no despedirte', () => { a.cercania = clamp(a.cercania - 20); mod({ felicidad: -8 }); }),
  ] }); } },
  { id: 'navidad', edad: [4, 11], p: 0.12, fn: p => Modal.mostrar({ ic: '🎄', titulo: 'Carta de regalos', texto: '<p>¿Qué pides este año?</p>', opciones: [
    op('🚲 Una bicicleta', () => { if (R.chance(p.clase === 'pobre' ? 0.3 : 0.8)) { p.objetos = p.objetos || {}; p.objetos.bici = true; mod({ felicidad: 8 }); log('🎁 ¡Te regalaron la bicicleta!', 'bueno'); } else { mod({ felicidad: -3 }); log('🎁 Este año no alcanzó para la bicicleta. Te regalaron medias.'); } }),
    op('📚 Libros', () => { mod({ inteligencia: 3, felicidad: 3 }); log('🎁 Te regalaron una colección de libros. Los leíste todos.'); }),
    op('🎮 Una consola', () => { if (R.chance(p.clase === 'pobre' ? 0.2 : 0.7)) { p.objetos = p.objetos || {}; p.objetos.consola = true; mod({ felicidad: 8 }); log('🎁 ¡Te regalaron la consola!', 'bueno'); } else { mod({ felicidad: -3 }); log('🎁 No llegó la consola. Llegó un rompecabezas de 1000 piezas.'); } }),
  ] }) },
  { id: 'festival', edad: [5, 11], p: 0.06, fn: p => Modal.mostrar({ ic: '🎭', titulo: 'Festival del colegio', texto: '<p>Te toca un papel en la obra del día de la madre.</p>', opciones: [
    op('🌟 Pedir el papel principal', () => { if (R.chance(0.5 + p.st.apariencia / 300)) { mod({ fama: 1, felicidad: 6 }); Habilidades.ganar('carisma', 15, true); log('🌟 Fuiste protagonista de la obra del colegio. Tu familia lloró de emoción.', 'bueno'); } else log('Te tocó hacer de árbol. Fuiste el mejor árbol de la historia.'); }),
    op('🌳 Hacer de árbol', () => { mod({ felicidad: 2 }); }),
  ] }) },
);
Object.assign(HISTORIAS, {
  capsula(d, p) {
    Historias.modal('🗝️', 'La cápsula del tiempo', '<p>Recordaste la cápsula del tiempo que enterraste de niño. Vuelves al barrio y la desentierras: tus juguetes, una carta de tu yo de niño y fotos de tu familia.</p>', [
      op('Leer la carta', () => { mod({ felicidad: 10, estres: -10 }); log(`↩️ Tu yo de niño te escribió: "Espero que seas ${R.pick(['astronauta', 'feliz', 'rico', 'buena persona', 'superhéroe'])}". Sonreíste toda la tarde.`, 'raro'); }),
    ]);
  },
});
