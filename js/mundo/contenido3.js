'use strict';
/* =========================================================
   CONTENIDO EXTRA (3): colegio, universidad, jubilación,
   barrio, calle y más pasatiempos.
   ========================================================= */
EVENTOS.push(
  /* Colegio */
  { id: 'f_feriaCiencias', edad: [9, 17], p: 0.06, fn: p => _m('🔬', 'Feria de ciencias', '¿Qué proyecto presentas en la feria de ciencias?', [
    op('🌋 Un volcán en erupción', () => { mod({ felicidad: 4 }); log('🌋 Tu volcán de bicarbonato manchó a todo el jurado. Mención especial.'); }),
    op('🤖 Un robot que barre', () => { if (R.chance(p.st.inteligencia / 100)) { mod({ inteligencia: 3, felicidad: 7 }); log('🏆 ¡Tu robot ganó el primer lugar en la feria de ciencias!', 'bueno'); Album.foto('🔬', 'Primer lugar en la feria de ciencias', null, 'feliz'); } else { mod({ felicidad: -2 }); log('Tu robot se negó a funcionar delante del jurado.', 'malo'); } }),
    op('🌱 Plantas que crecen con música', () => { mod({ inteligencia: 2 }); Habilidades.ganar('jardineria', 20, true); log('Demostraste que las plantas crecen mejor con música clásica… o casi.'); }),
  ]) },
  { id: 'f_delegado', edad: [10, 17], p: 0.05, fn: p => _m('🗳️', 'Elecciones del salón', 'Se elige delegado de clase. ¿Te postulas?', [
    op('Postularme con un buen discurso', () => { if (R.chance(0.35 + p.st.fama / 200 + Habilidades.nivel('carisma') * 0.05)) { mod({ felicidad: 6, fama: 1 }); log('🗳️ ¡Te eligieron delegado de clase!', 'bueno'); } else { mod({ felicidad: -3 }); log('Perdiste la elección del salón por dos votos.', 'malo'); } Habilidades.ganar('carisma', 20, true); }),
    op('Prometer recreos más largos', () => { if (R.chance(0.6)) { mod({ felicidad: 5, karma: -1 }); log('Ganaste la elección con promesas imposibles.'); } else log('Nadie creyó lo de los recreos más largos.'); }),
    op('No me interesa', () => {}),
  ]) },
  { id: 'f_paseoPromo', edad: [16, 18], p: 0.3, once: true, fn: p => { const d = R.pick(['la playa', 'la sierra', 'un parque de diversiones', 'la selva', 'otra ciudad']); _m('🎒', 'Viaje de promoción', `Tu promoción organiza el viaje de fin de colegio a ${d}.`, [
    op('¡Ir!', () => { const m = _plata(300); p.dinero -= Math.min(p.dinero, m); mod({ felicidad: 10 }); log(`🎒 Fuiste al viaje de promoción a ${d}. Una semana que no olvidarás.`, 'bueno'); Album.foto('🎒', `Viaje de promoción a ${d}`, null, 'feliz'); }),
    op('Quedarme', () => { mod({ felicidad: -4 }); log('No fuiste al viaje de promoción. Viste las fotos en redes.'); }),
  ]); } },
  { id: 'f_fiestaPromo', edad: [17, 18], p: 0.35, once: true, fn: p => _m('🎓', 'Fiesta de graduación', 'Llegó la fiesta de graduación del colegio.', [
    op('Ir con mis amigos', () => { mod({ felicidad: 9 }); log('🎓 Bailaste toda la noche en tu fiesta de graduación.', 'bueno'); Album.foto('🎓', 'Tu fiesta de graduación', null, 'feliz'); }),
    op('Ser rey/reina de la fiesta', () => { if (R.chance(p.st.apariencia / 150 + p.st.fama / 300)) { mod({ felicidad: 12, fama: 2 }); log('👑 ¡Te coronaron en la fiesta de graduación!', 'raro'); } else { mod({ felicidad: 3 }); log('No te coronaron, pero fue una gran noche.'); } }),
    op('No ir', () => mod({ felicidad: -3 })),
  ]) },
  { id: 'f_profesorFavorito', edad: [12, 18], p: 0.04, fn: p => { const n = _alguien(); _m('🍎', 'Un profesor que cree en ti', `El profesor ${n.split(' ')[1]} te dice que tienes un talento especial y te ofrece clases extra.`, [
    op('Aceptar las clases', () => { mod({ inteligencia: 4, felicidad: 4 }); log(`🍎 Las clases extra con el profesor ${n.split(' ')[1]} te abrieron la cabeza.`, 'bueno'); }),
    op('No tengo tiempo', () => {}),
  ]); } },

  /* Universidad */
  { id: 'f_tesis', edad: [21, 30], p: 0.08, cond: () => S.p.edu.enCurso, fn: p => _m('📑', 'Trabajo final', 'Se acerca la entrega del trabajo final de la carrera.', [
    op('Encerrarme a estudiar', () => { mod({ inteligencia: 3, estres: 8, salud: -2 }); log('📑 Te encerraste dos semanas y entregaste un trabajo impecable.', 'bueno'); }),
    op('Hacerlo en grupo', () => { if (R.chance(0.6)) { mod({ inteligencia: 2, felicidad: 3 }); log('El trabajo en grupo salió genial.', 'bueno'); } else { mod({ estres: 10 }); log(`Hiciste todo el trabajo sol${gx(p, 'o', 'a')} mientras tu grupo "revisaba".`, 'malo'); } }),
    op('Pagarle a alguien', () => { p.dinero -= _plata(300); mod({ karma: -5 }); if (R.chance(0.25)) { mod({ estres: 15 }); log('El profesor detectó que no escribiste tu trabajo. Casi te expulsan.', 'malo'); } else log('Pagaste para que te hicieran el trabajo. No aprendiste nada.'); }),
  ]) },
  { id: 'f_cachimbo', edad: [17, 20], p: 0.2, once: true, cond: () => S.p.edu.enCurso, fn: p => _m('🏛️', 'Primer día en la universidad', 'Es tu primer día en la universidad. Todo es enorme.', [
    op('Hablar con todos', () => { mod({ felicidad: 6 }); Habilidades.ganar('carisma', 20, true); log('🏛️ Hiciste un montón de amigos el primer día de universidad.', 'bueno'); }),
    op('Unirme a un club', () => { mod({ felicidad: 4 }); log(`Te uniste al club de ${R.pick(['debate', 'teatro', 'fotografía', 'montañismo', 'robótica', 'astronomía'])}.`, 'bueno'); }),
    op('Perderme buscando el aula', () => { mod({ estres: 4 }); log('Te perdiste tres veces buscando tu aula.'); }),
  ]) },
  { id: 'f_beca', edad: [17, 28], p: 0.04, cond: () => S.p.edu.enCurso && S.p.st.inteligencia > 70, fn: p => _m('🏅', 'Beca por excelencia', 'Por tus notas, la universidad te ofrece una beca.', [
    op('Aceptarla', () => { const m = _plata(R.int(2000, 6000)); p.dinero += m; mod({ felicidad: 8 }); log(`🏅 Ganaste una beca por excelencia: ${fmt$(m)}.`, 'bueno'); }),
  ]) },
  { id: 'f_practicas', edad: [19, 27], p: 0.06, cond: () => S.p.edu.enCurso, fn: p => _m('🏢', 'Prácticas profesionales', 'Una empresa te ofrece prácticas mientras estudias.', [
    op('Aceptar aunque paguen poco', () => { const m = _plata(R.int(1500, 4000)); p.dinero += m; mod({ estres: 5, inteligencia: 2 }); log(`🏢 Hiciste prácticas profesionales y ganaste ${fmt$(m)}. Aprendiste más que en clase.`, 'bueno'); }),
    op('Concentrarme en estudiar', () => mod({ inteligencia: 1 })),
  ]) },

  /* Jubilación */
  { id: 'f_jubilacionViaje', edad: [62, 85], p: 0.05, cond: () => S.p.jubilado, fn: p => { const d = R.pick(DESTINOS); _m('🧳', 'Por fin tiempo libre', `Ya no trabajas. ¿Y si cumples el sueño de ir a ${d[0].slice(d[0].indexOf(' ') + 1)}?`, [
    op('¡Vamos!', () => { const m = Math.round(d[1] * eco()); if (p.dinero < m) return toast('No te alcanza.'); p.dinero -= m; p.cont.viajes = (p.cont.viajes || 0) + 1; mod({ felicidad: 12, estres: -10 }); log(`${d[0]} Cumpliste el sueño de viajar en tu jubilación.`, 'bueno'); Album.foto('🧳', `Viaje de jubilado a ${d[0].slice(d[0].indexOf(' ') + 1)}`, null, 'feliz'); }),
    op('Mejor ahorro para los nietos', () => { mod({ karma: 2 }); log('Decidiste guardar el dinero para tus nietos.'); }),
  ]); } },
  { id: 'f_universidadMayor', edad: [62, 90], p: 0.02, once: true, fn: p => _m('🎓', 'Nunca es tarde', 'La universidad abre un programa para adultos mayores.', [
    op('Inscribirme', () => { mod({ inteligencia: 5, felicidad: 8 }); log('🎓 Volviste a la universidad a tus años. Eres el alumno más puntual.', 'bueno'); }),
    op('Ya estudié suficiente', () => {}),
  ]) },
  { id: 'f_voluntarioAbuelo', edad: [65, 95], p: 0.03, fn: p => _m('📚', 'Abuelo cuentacuentos', 'La biblioteca del barrio busca personas mayores que lean cuentos a los niños.', [
    op('Apuntarme', () => { mod({ felicidad: 8, karma: 4, estres: -4 }); log('📚 Ahora lees cuentos a los niños del barrio cada sábado.', 'bueno'); }),
    op('No, gracias', () => {}),
  ]) },

  /* Barrio y calle */
  { id: 'f_fiestaBarrio', edad: [6, 95], p: 0.04, fn: p => _m('🎊', 'Fiesta del barrio', 'Los vecinos organizan una fiesta en la calle con música, comida y juegos.', [
    op('Llevar un plato', () => { Habilidades.ganar('cocina', 15, true); mod({ felicidad: 6, karma: 2 }); log('🎊 Tu plato fue el primero en acabarse en la fiesta del barrio.', 'bueno'); }),
    op('Bailar con los vecinos', () => { mod({ felicidad: 7 }); log('🎊 Bailaste con medio barrio en la fiesta de la calle.', 'bueno'); }),
    op('Quedarme en casa', () => mod({ felicidad: -1 })),
  ]) },
  { id: 'f_artistaCalle', edad: [8, 95], p: 0.04, fn: p => _m('🎻', 'Un músico callejero', 'Un músico toca una melodía preciosa en la plaza.', [
    op('Dejarle una propina', () => { p.dinero -= _plata(5); mod({ felicidad: 3, karma: 2 }); log('🎻 Le dejaste una propina al músico de la plaza. Te dedicó la siguiente canción.', 'bueno'); }),
    op('Cantar con él', () => { Habilidades.ganar('musica', 15, true); mod({ felicidad: 5 }); log('Cantaste con el músico callejero y se juntó una multitud.', 'raro'); }),
    op('Seguir caminando', () => {}),
  ]) },
  { id: 'f_ancianaCruzar', edad: [8, 80], p: 0.04, fn: p => _m('🚦', 'En el cruce', 'Una señora mayor intenta cruzar una avenida muy transitada.', [
    op('Ayudarla a cruzar', () => { mod({ karma: 4, felicidad: 2 }); log('🚦 Ayudaste a una señora a cruzar. Te bendijo tres veces.', 'bueno'); }),
    op('Seguir mi camino', () => mod({ karma: -1 })),
  ]) },
  { id: 'f_gatoArbol', edad: [8, 70], p: 0.03, fn: p => _m('🐈', 'Un gato en el árbol', 'Un gatito maúlla desesperado en lo alto de un árbol.', [
    op('Trepar a rescatarlo', () => { if (R.chance(0.75)) { mod({ karma: 4, felicidad: 4 }); log('🐈 Rescataste al gatito del árbol. Los vecinos aplaudieron.', 'bueno'); } else { mod({ salud: -6 }); log('Te caíste del árbol. El gato bajó solo, tranquilamente.', 'malo'); } }),
    op('Llamar a los bomberos', () => { mod({ karma: 2 }); log('Llamaste a los bomberos para rescatar al gatito.'); }),
  ]) },
  { id: 'f_robo', edad: [14, 90], p: 0.025, fn: p => _m('📵', '¡Te robaron el celular!', 'Un ladrón en bicicleta te arrancó el celular de la mano.', [
    op('Perseguirlo', () => { if (R.chance(p.st.salud / 160)) { mod({ felicidad: 6 }); log('🏃 Alcanzaste al ladrón y recuperaste tu celular.', 'bueno'); } else { mod({ salud: -4, estres: 8 }); p.dinero -= _plata(400); log('No alcanzaste al ladrón. Tuviste que comprar otro celular.', 'malo'); } }),
    op('Dejarlo ir y denunciar', () => { p.dinero -= _plata(400); mod({ estres: 6 }); log('Denunciaste el robo y compraste otro celular.', 'malo'); }),
  ]) },
);

/* Más pasatiempos */
PASATIEMPOS.push(
  { k: 'skate', ic: '🛹', t: 'Patineta en el parque', s: '+salud, riesgo', edad: 8, fn: p => { if (R.chance(0.08)) { mod({ salud: -6 }); log('🛹 Te caíste de la patineta y te raspaste entero.', 'malo'); } else { mod({ salud: 2, felicidad: 4 }); log(`🛹 Aprendiste a hacer un ${R.pick(['ollie', 'kickflip', 'manual', 'shove-it'])}.`, 'bueno'); } } },
  { k: 'origami', ic: '🦢', t: 'Origami', s: '−estrés, paciencia', edad: 7, fn: p => { mod({ estres: -3, inteligencia: 1 }); log(`🦢 Doblaste ${R.pick(['una grulla', 'una rana saltarina', 'un dragón', 'cien grullas para pedir un deseo'])} de papel.`); } },
  { k: 'podcast', ic: '🎙️', t: 'Grabar un podcast', s: '+fama (a veces)', edad: 14, fn: p => { mod({ felicidad: 3 }); Habilidades.ganar('carisma', 15, true); if (R.chance(0.08)) { mod({ fama: 4 }); log('🎙️ Un episodio de tu podcast se volvió muy escuchado.', 'raro'); } else log(`🎙️ Grabaste un episodio sobre ${R.pick(['misterios sin resolver', 'cine', 'fútbol', 'historia', 'cocina casera'])}. Lo escucharon 12 personas.`); } },
  { k: 'ceramica', ic: '🏺', t: 'Taller de cerámica', s: 'pintura, −estrés', edad: 10, fn: p => { Habilidades.ganar('pintura', 20, true); mod({ estres: -4, felicidad: 2 }); log('🏺 Hiciste una taza de cerámica un poco torcida, pero tuya.'); } },
  { k: 'pajaros', ic: '🐦', t: 'Observar aves', s: '−estrés, +inteligencia', edad: 8, fn: p => { mod({ estres: -4, inteligencia: 1 }); log(`🐦 Avistaste ${R.pick(['un colibrí', 'un cóndor', 'un martín pescador', 'un búho', 'un tucán'])}.`, 'bueno'); } },
  { k: 'magia', ic: '🎩', t: 'Trucos de magia', s: 'carisma', edad: 8, fn: p => { Habilidades.ganar('carisma', 20, true); mod({ felicidad: 3 }); log(R.chance(0.5) ? '🎩 Tu truco de la moneda dejó boquiabiertos a todos.' : '🎩 Se te cayeron las cartas de la manga a mitad del truco.'); } },
  { k: 'camping', ic: '⛺', t: 'Acampar', s: '+felicidad, −estrés', edad: 10, fn: p => { mod({ felicidad: 5, estres: -6 }); log(R.chance(0.15) ? '⛺ Una tormenta voló tu carpa a medianoche. Gran anécdota.' : '⛺ Acampaste bajo las estrellas junto a una fogata.'); } },
  { k: 'voluntRef', ic: '🐶', t: 'Pasear perros del refugio', s: '+karma, +salud', edad: 10, fn: p => { mod({ karma: 3, salud: 1, felicidad: 4 }); log('🐶 Paseaste perros del refugio. Uno no quería soltarte.', 'bueno'); } },
);

TITULARES.push(
  () => 'Abren un museo dedicado solo a los memes de internet.',
  () => `Récord: ${R.int(3, 12)} mil personas bailan al mismo tiempo en la plaza de ${ciudad()}.`,
  () => 'Un colegio reemplaza los deberes por horas de lectura y sus notas suben.',
  () => 'Un abuelo de 95 años se gradúa de la universidad entre aplausos.',
  () => 'Encuentran una cápsula del tiempo enterrada hace 80 años.',
  () => 'Una tienda de barrio sobrevive 100 años y lo celebra con descuentos para todos.',
);
