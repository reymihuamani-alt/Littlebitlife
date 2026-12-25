'use strict';
/* =========================================================
   CONTENIDO EXTRA (4): la vida con estilo. Festivales,
   esports, adrenalina, cultura urbana, el futuro y más.
   ========================================================= */
EVENTOS.push(
  /* Escena y música */
  { id: 'g_festival', edad: [16, 45], p: 0.05, fn: p => _m('🎪', 'Festival de música', `Este fin de semana hay un festival gigante en las afueras de ${ciudad()}, con tres escenarios.`, [
    op('🎟️ Comprar entrada general', () => { p.dinero -= _plata(180); mod({ felicidad: 9, estres: -5 }); log('🎪 Bailaste tres días seguidos en el festival. Volviste afónico y feliz.', 'bueno'); Album.foto('🎪', 'Festival de música', null, 'feliz'); }),
    op('✨ Pagar el pase VIP', () => { p.dinero -= _plata(650); mod({ felicidad: 12, fama: 1 }); log('✨ Con el pase VIP viste el show desde la tarima y te tomaste una foto con el cantante principal.', 'raro'); Album.foto('🎤', 'Detrás del escenario en el festival', null, 'feliz'); }),
    op('🙋 Trabajar de voluntario a cambio de la entrada', () => { mod({ felicidad: 6, karma: 2 }); log('🙋 Trabajaste de voluntario en el festival: armaste carpas y viste los conciertos gratis.'); }),
    op('Quedarme en casa', () => {}),
  ]) },
  { id: 'g_dj', edad: [17, 40], p: 0.03, fn: p => _m('🎧', 'Te ofrecen pinchar', 'El DJ de una fiesta no llegó y el dueño te pregunta si puedes reemplazarlo una hora.', [
    op('¡Subir a la cabina!', () => { const ok = R.chance(0.35 + Habilidades.nivel('musica') * 0.07); Habilidades.ganar('musica', 25, true); if (ok) { mod({ felicidad: 10, fama: 2 }); p.dinero += _plata(150); log('🎧 La pista explotó con tu mezcla. Te pidieron volver el próximo sábado.', 'raro'); } else { mod({ felicidad: -2 }); log('🎧 Se te cruzaron dos canciones y la pista se vació un momento. Aun así, nadie lo olvidará.'); } }),
    op('No, gracias', () => {}),
  ]) },
  { id: 'g_tendencia', edad: [12, 35], p: 0.04, fn: p => _m('📲', 'Un baile se vuelve tendencia', 'Todo el mundo está subiendo el mismo baile a las redes. Tus amigos te retan a hacerlo.', [
    op('Hacerlo con toda la actitud', () => { if (R.chance(0.12 + p.st.apariencia / 400)) { mod({ fama: 4, felicidad: 7 }); log('📲 ¡Tu versión del baile se hizo viral! Miles de personas la copiaron.', 'raro'); } else { mod({ felicidad: 3 }); log('📲 Subiste tu baile. Tus amigos lo compartieron y tu tía comentó "qué lindo".'); } }),
    op('Hacerlo mal a propósito', () => { mod({ felicidad: 5 }); if (R.chance(0.15)) { mod({ fama: 2 }); log('📲 Tu baile desastroso se volvió más famoso que el original.', 'bueno'); } else log('📲 Tu baile cómico hizo reír a todo el grupo.'); }),
    op('Paso', () => {}),
  ]) },
  { id: 'g_mural', edad: [14, 40], p: 0.03, fn: p => _m('🎨', 'Un muro en blanco', 'El municipio busca artistas para pintar un mural enorme en tu barrio.', [
    op('Presentar un diseño', () => { Habilidades.ganar('pintura', 30, true); if (R.chance(0.3 + Habilidades.nivel('pintura') * 0.06)) { mod({ felicidad: 10, fama: 2, karma: 2 }); log('🎨 ¡Eligieron tu diseño! Tu mural ahora decora el barrio y la gente se toma fotos frente a él.', 'raro'); Album.foto('🎨', 'Tu mural en el barrio', null, 'feliz'); } else { mod({ felicidad: 2 }); log('🎨 No eligieron tu diseño, pero te invitaron a ayudar a pintar.'); } }),
    op('Pintar de noche sin permiso', () => { if (R.chance(0.3)) { mod({ estres: 8, karma: -2 }); p.dinero -= _plata(300); log('🚓 Te atraparon pintando sin permiso y pagaste una multa.', 'malo'); } else { mod({ felicidad: 6, karma: -1 }); log('🌙 Tu grafiti amaneció en la pared. Nadie sabe quién fue.'); } }),
    op('No es lo mío', () => {}),
  ]) },
  /* Juegos y tecnología */
  { id: 'g_esports', edad: [13, 30], p: 0.035, fn: p => _m('🎮', 'Torneo de esports', 'Hay un torneo de videojuegos con premio en efectivo. Tu equipo necesita un jugador más.', [
    op('Entrar al equipo', () => { const ok = R.chance(0.25 + p.st.inteligencia / 300); mod({ felicidad: 5, estres: 3 }); if (ok) { const m = _plata(R.int(300, 1500)); p.dinero += m; mod({ felicidad: 8, fama: 2 }); log(`🏆 ¡Tu equipo ganó el torneo de esports! Te tocaron ${fmt$(m)}.`, 'raro'); Album.foto('🎮', 'Campeones del torneo de esports', null, 'feliz'); } else log('🎮 Llegaron a semifinales. El chat de la transmisión te dio mucho apoyo.'); }),
    op('Mejor lo veo en la transmisión', () => mod({ felicidad: 2 })),
  ]) },
  { id: 'g_hackaton', edad: [16, 40], p: 0.03, fn: p => _m('💻', 'Hackatón de 48 horas', 'Una empresa organiza una hackatón: dos días sin dormir para crear una app desde cero.', [
    op('Participar', () => { Habilidades.ganar('programacion', 40, true); mod({ estres: 6, salud: -2 }); if (R.chance(0.2 + Habilidades.nivel('programacion') * 0.07)) { const m = _plata(2000); p.dinero += m; mod({ felicidad: 12, fama: 1 }); log(`💻 ¡Tu equipo ganó la hackatón con una app para encontrar mascotas perdidas! Premio: ${fmt$(m)}.`, 'raro'); } else log('💻 No ganaron la hackatón, pero aprendiste más en dos días que en un año.'); }),
    op('Prefiero dormir', () => {}),
  ]) },
  { id: 'g_ia', edad: [12, 80], p: 0.03, cond: () => S.anio >= 2024, fn: p => _m('🤖', 'Tu asistente con IA', 'Empiezas a usar un asistente con inteligencia artificial para todo.', [
    op('Usarlo para aprender cosas nuevas', () => { mod({ inteligencia: 3 }); log('🤖 Le preguntaste de todo a la IA y aprendiste un montón, aunque comprobaste cada respuesta.', 'bueno'); }),
    op('Que me haga los deberes o el trabajo', () => { if (R.chance(0.35)) { mod({ estres: 8, karma: -2 }); log('🤖 Se notó que no lo hiciste tú. Tuviste que rehacerlo todo.', 'malo'); } else { mod({ estres: -4, inteligencia: -1 }); log('🤖 Te ahorraste tiempo… y no aprendiste nada.'); } }),
    op('Apagarlo y pensar por mi cuenta', () => mod({ inteligencia: 1 })),
  ]) },
  { id: 'g_dron', edad: [12, 60], p: 0.025, fn: p => _m('🛸', '¿Un dron?', 'Te regalan un dron con cámara 4K. El cielo es tuyo.', [
    op('Grabar tomas épicas de la ciudad', () => { mod({ felicidad: 6 }); if (R.chance(0.1)) { mod({ fama: 2 }); log('🛸 Tu video de la ciudad al atardecer se hizo viral.', 'bueno'); } else log('🛸 Grabaste tomas aéreas preciosas de la ciudad.'); }),
    op('Hacer piruetas', () => { if (R.chance(0.3)) { log('🛸 El dron terminó en el techo del vecino. Adiós dron.', 'malo'); mod({ felicidad: -3 }); } else { mod({ felicidad: 5 }); log('🛸 Hiciste un tirabuzón perfecto con el dron.'); } }),
  ]) },
  /* Adrenalina */
  { id: 'g_parkour', edad: [13, 35], p: 0.03, fn: p => _m('🏃', 'Parkour en la ciudad', 'Unos chicos hacen parkour en el parque y te invitan a probar un salto entre dos muros.', [
    op('Saltar', () => { if (R.chance(p.st.salud / 130)) { mod({ felicidad: 8, salud: 2 }); log('🏃 ¡Clavaste el salto! El grupo te aplaudió y te invitaron a entrenar.', 'bueno'); } else { mod({ salud: -8, felicidad: -2 }); log('🏃 Calculaste mal y te torciste el tobillo.', 'malo'); } }),
    op('Mejor grabo', () => mod({ felicidad: 2 })),
  ]) },
  { id: 'g_puenting', edad: [18, 55], p: 0.025, fn: p => _m('🪢', 'Salto desde un puente', 'En un viaje te ofrecen saltar en bungee desde un puente de 80 metros.', [
    op('¡Saltar!', () => { mod({ felicidad: 10, estres: -6 }); p.dinero -= _plata(120); log('🪢 Gritaste todo el camino hacia abajo. Fue lo más emocionante de tu vida.', 'raro'); Album.foto('🪢', 'Salto en bungee', null, 'sorpresa'); }),
    op('Ni loco', () => {}),
  ]) },
  { id: 'g_ola', edad: [14, 60], p: 0.02, fn: p => _m('🌊', 'La ola del año', 'Hay un oleaje gigante y los surfistas están eufóricos.', [
    op('Remar hacia la ola', () => { if (R.chance(0.4 + p.st.salud / 300)) { mod({ felicidad: 12, fama: 1 }); log('🌊 ¡Surfeaste la ola más grande de tu vida! Alguien lo grabó desde la orilla.', 'raro'); } else { mod({ salud: -10 }); log('🌊 La ola te revolcó y saliste con raspones y arena hasta en las orejas.', 'malo'); } }),
    op('Mirar desde la orilla', () => mod({ felicidad: 2 })),
  ]) },
  { id: 'g_callejera', edad: [17, 35], p: 0.02, fn: p => _m('🏁', 'Carrera clandestina', `Unos conocidos organizan una carrera ilegal de autos a medianoche y te invitan a correr.${Lecciones.aviso('callejera')}`, [
    ...Lecciones.opcion('callejera'),
    op('Correr', () => { if (R.chance(0.25)) { mod({ salud: -20, karma: -4 }); log('💥 Perdiste el control y chocaste. Terminaste en el hospital.', 'malo'); Lecciones.aprender('callejera'); } else if (R.chance(0.3)) { p.dinero -= _plata(800); mod({ estres: 10 }); log('🚓 Llegó la policía. Te pusieron una multa enorme.', 'malo'); } else { mod({ felicidad: 6, karma: -2 }); log('🏁 Ganaste la carrera, pero el corazón te latía a mil.'); } }),
    op('Mejor voy al karting', () => { p.dinero -= _plata(70); mod({ felicidad: 5 }); log('🏎️ Fuiste al karting legal y le ganaste a todos.'); }),
    op('No', () => mod({ karma: 1 })),
  ]) },
  /* Momentos de película */
  { id: 'g_celebridad', edad: [10, 80], p: 0.02, fn: p => { const c = R.pick(['una actriz de Hollywood', 'un futbolista famoso', 'una estrella del pop', 'un chef de televisión', 'un youtuber gigante']); _m('🌟', 'Una celebridad en la cafetería', `Entras a una cafetería y en la mesa del fondo está ${c}.`, [
    op('Pedir una foto', () => { if (R.chance(0.7)) { mod({ felicidad: 7 }); log(`🌟 ¡Te tomaste una foto con ${c}! Fue súper amable.`, 'raro'); Album.foto('🌟', `Foto con ${c}`, null, 'feliz'); } else { mod({ felicidad: -2 }); log(`🌟 ${c.charAt(0).toUpperCase() + c.slice(1)} te dijo que hoy no hacía fotos.`); } }),
    op('Invitarle un café', () => { if (R.chance(0.25)) { mod({ felicidad: 10, fama: 2 }); log(`☕ Conversaste media hora con ${c}. Te dio su contacto.`, 'raro'); } else log('☕ Te agradeció el café y siguió con su día.'); }),
    op('Dejarle en paz', () => mod({ karma: 1 })),
  ]); } },
  { id: 'g_lluviaEstrellas', edad: [6, 90], p: 0.03, fn: p => _m('🌠', 'Lluvia de estrellas', 'Esta noche hay una lluvia de meteoros. Dicen que se verán cien por hora.', [
    op('Ir al campo a verla', () => { mod({ felicidad: 7, estres: -6 }); log(`🌠 Contaste ${R.int(20, 80)} estrellas fugaces y pediste un deseo con cada una.`, 'bueno'); Album.foto('🌠', 'Lluvia de estrellas', null, 'feliz'); }),
    op('Verla desde la azotea', () => { mod({ felicidad: 3 }); log('🌠 Las luces de la ciudad no te dejaron ver mucho, pero viste tres.'); }),
  ]) },
  { id: 'g_tatuaje', edad: [18, 60], p: 0.03, fn: p => _m('🖋️', '¿Un tatuaje?', 'Llevas tiempo pensando en hacerte un tatuaje.', [
    op('Un diseño con significado', () => { p.dinero -= _plata(150); mod({ felicidad: 6, apariencia: 1 }); log(`🖋️ Te tatuaste ${R.pick(['la fecha de nacimiento de tu abuela', 'una brújula', 'una ola pequeña', 'la silueta de tu ciudad', 'un colibrí'])}. Te encanta.`, 'bueno'); }),
    op('El nombre de mi pareja', () => { p.dinero -= _plata(100); if (R.chance(0.4)) { mod({ felicidad: -4 }); log('🖋️ Te tatuaste el nombre de tu pareja… y ahora no te convence tanto.', 'malo'); } else { mod({ felicidad: 4 }); log('🖋️ Te tatuaste el nombre de tu pareja. Se emocionó muchísimo.'); } }),
    op('Mejor no', () => {}),
  ]) },
  { id: 'g_concursoTV', edad: [18, 75], p: 0.015, fn: p => _m('📺', 'Concurso de televisión', 'Te seleccionan para un concurso de preguntas en la televisión.', [
    op('Jugar hasta el final', () => { if (R.chance(p.st.inteligencia / 160)) { const m = _plata(R.int(5000, 30000)); p.dinero += m; mod({ felicidad: 14, fama: 4 }); log(`📺 ¡Ganaste el concurso de televisión! Te llevaste ${fmt$(m)}.`, 'raro'); Album.foto('📺', 'Ganaste el concurso de TV', null, 'feliz'); } else { mod({ fama: 2, felicidad: -2 }); log('📺 Fallaste la última pregunta frente a todo el país.', 'malo'); } }),
    op('Plantarme a mitad', () => { const m = _plata(R.int(800, 3000)); p.dinero += m; mod({ felicidad: 6, fama: 1 }); log(`📺 Te retiraste a tiempo con ${fmt$(m)}.`, 'bueno'); }),
  ]) },
  { id: 'g_flashmob', edad: [14, 50], p: 0.02, fn: p => _m('💃', 'Flashmob', 'En medio de la plaza, decenas de personas empiezan a bailar la misma coreografía. Te jalan del brazo.', [
    op('Unirme sin saber los pasos', () => { mod({ felicidad: 8 }); log('💃 Bailaste en un flashmob improvisado. Saliste en tres videos ajenos.', 'bueno'); }),
    op('Grabar y aplaudir', () => mod({ felicidad: 3 })),
  ]) },
  { id: 'g_propuestaEstadio', edad: [22, 50], p: 0.02, cond: () => !!pareja() && pareja().tipo === 'pareja', fn: p => { const pa = pareja(); _m('💍', 'La propuesta épica', `Planeas pedirle matrimonio a ${pa.nombre}. ¿Cómo lo haces?`, [
    op('En la pantalla gigante del estadio', () => { if (R.chance(0.4 + pa.cercania / 200)) { pa.cercania = clamp(pa.cercania + 20); mod({ felicidad: 14, fama: 1 }); log(`💍 ¡${pa.nombre} dijo que sí frente a cuarenta mil personas!`, 'raro'); Album.foto('💍', `Le pediste matrimonio a ${pa.nombre} en el estadio`, pa, 'feliz'); } else { pa.cercania = clamp(pa.cercania - 15); mod({ felicidad: -12 }); log(`💔 ${pa.nombre} se puso muy nervioso y dijo "necesito pensarlo". Todo el estadio hizo "uuuh".`, 'malo'); } }),
    op('En una cena íntima', () => { pa.cercania = clamp(pa.cercania + 8); mod({ felicidad: 6 }); log(`🕯️ Preparaste una cena especial para ${pa.nombre}. La propuesta será cuando llegue el momento.`); }),
  ]); } },
  /* Cultura urbana y vida diaria */
  { id: 'g_sneakers', edad: [13, 45], p: 0.03, fn: p => _m('👟', 'Lanzamiento de zapatillas', 'Sale una edición limitadísima de zapatillas. Hay cola desde la madrugada.', [
    op('Hacer la cola toda la noche', () => { if (R.chance(0.5)) { p.dinero -= _plata(250); mod({ felicidad: 7, apariencia: 1 }); log('👟 ¡Conseguiste el último par! Valen el triple en reventa.', 'bueno'); } else { mod({ felicidad: -3, salud: -1 }); log('👟 Se agotaron dos personas antes de ti.'); } }),
    op('Comprarlas en reventa', () => { p.dinero -= _plata(700); mod({ felicidad: 5, apariencia: 1 }); log('👟 Pagaste una fortuna en reventa. Son preciosas.'); }),
    op('Paso', () => {}),
  ]) },
  { id: 'g_foodtruck', edad: [12, 90], p: 0.03, fn: p => _m('🌮', 'Feria de comida callejera', `Hay una feria de food trucks en ${ciudad()} con comida de todo el mundo.`, [
    op('Probar de todo', () => { p.dinero -= _plata(60); mod({ felicidad: 6, salud: -1 }); log(`🌮 Probaste ${R.pick(['tacos coreanos', 'ramen frito', 'anticuchos con queso', 'pizza de un metro', 'helado de nitrógeno'])}, ${R.pick(['arepas rellenas', 'baos al vapor', 'choripán', 'churros con dulce de leche'])} y más.`, 'bueno'); }),
    op('Retar al picante extremo', () => { if (R.chance(0.4)) { mod({ felicidad: 7, fama: 1 }); log('🌶️ Te comiste la salsa más picante de la feria sin llorar. Tu foto quedó en el muro de valientes.', 'raro'); } else { mod({ salud: -3, felicidad: 2 }); log('🌶️ El picante te ganó. Lloraste, sudaste y pediste leche.'); } }),
  ]) },
  { id: 'g_vinilos', edad: [15, 80], p: 0.02, fn: p => _m('💿', 'Tienda de vinilos', 'Encuentras una tienda escondida llena de discos de vinilo antiguos.', [
    op('Buscar joyas', () => { if (R.chance(0.1)) { const m = _plata(R.int(800, 4000)); p.dinero += m; log(`💿 ¡Encontraste una primera edición rarísima! La vendiste a un coleccionista por ${fmt$(m)}.`, 'raro'); } else { p.dinero -= _plata(40); mod({ felicidad: 5 }); log('💿 Te llevaste tres discos con portadas increíbles.'); } }),
    op('Solo mirar', () => mod({ felicidad: 2 })),
  ]) },
  { id: 'g_apagonDigital', edad: [10, 90], p: 0.015, fn: p => _m('📵', 'Se cae internet en todo el país', 'Por un fallo enorme, no hay internet durante un día entero.', [
    op('Aprovechar para salir', () => { mod({ felicidad: 6, estres: -6 }); log('📵 Sin internet, saliste a caminar, hablaste con los vecinos y leíste un libro entero.', 'bueno'); }),
    op('Desesperarme', () => { mod({ estres: 8 }); log('📵 Revisaste el celular cada cinco minutos durante 24 horas.', 'malo'); }),
  ]) },
  { id: 'g_escalada', edad: [14, 60], p: 0.025, fn: p => _m('🧗', 'Pared de escalada', 'Abrieron un gimnasio de escalada cerca de casa.', [
    op('Probar la ruta difícil', () => { if (R.chance(p.st.salud / 140)) { mod({ salud: 3, felicidad: 7 }); log('🧗 ¡Llegaste a la cima de la ruta roja! Tocaste la campana.', 'bueno'); } else { mod({ salud: 1, felicidad: 2 }); log('🧗 Te quedaste colgando a mitad de la pared. Los brazos te temblaban.'); } }),
    op('La ruta fácil', () => mod({ salud: 2, felicidad: 3 })),
  ]) },
  /* El futuro (desde 2040) */
  { id: 'g_autoVolador', edad: [18, 90], p: 0.04, cond: () => S.anio >= 2040, fn: p => _m('🚁', 'Taxis voladores', 'Ya funcionan los primeros taxis voladores de la ciudad.', [
    op('Probar uno', () => { p.dinero -= _plata(120); mod({ felicidad: 8 }); log('🚁 Cruzaste la ciudad en un taxi volador en cuatro minutos. El futuro llegó.', 'raro'); Album.foto('🚁', 'Tu primer taxi volador', null, 'sorpresa'); }),
    op('No me fío', () => {}),
  ]) },
  { id: 'g_orbital', edad: [21, 75], p: 0.015, cond: () => S.anio >= 2045, once: true, fn: p => _m('🚀', 'Viaje a la estación orbital', 'Venden boletos para pasar un fin de semana en un hotel en órbita.', [
    op('Comprar el boleto', () => { const c = _plata(60000); if (p.dinero < c) { log('🚀 No te alcanzó para el boleto al espacio. Algún día.'); return; } p.dinero -= c; mod({ felicidad: 20, fama: 3 }); log('🚀 ¡Viste la Tierra desde el espacio! Flotaste, comiste en tubos y lloraste mirando por la ventana.', 'raro'); Album.foto('🚀', 'Fin de semana en órbita', null, 'sorpresa'); Estado.darLogro('astronauta'); }),
    op('Mirar el lanzamiento por TV', () => mod({ felicidad: 2 })),
  ]) },
  { id: 'g_robotCasa', edad: [25, 95], p: 0.03, cond: () => S.anio >= 2040, fn: p => _m('🦾', 'Un robot en casa', 'Ya venden robots domésticos que cocinan, limpian y conversan.', [
    op('Comprar uno', () => { p.dinero -= _plata(9000); mod({ estres: -10, felicidad: 6 }); log(`🦾 Tu robot se llama ${R.pick(['Pancho', 'Lumi', 'Bolt', 'Nina', 'Tito'])}. Cocina mejor que tú.`, 'bueno'); }),
    op('Prefiero hacerlo yo', () => {}),
  ]) },
  { id: 'g_holograma', edad: [14, 90], p: 0.03, cond: () => S.anio >= 2040, fn: p => _m('🕶️', 'Concierto en holograma', 'Una leyenda de la música que murió hace décadas vuelve a "tocar" en holograma.', [
    op('Ir al concierto', () => { p.dinero -= _plata(150); mod({ felicidad: 8 }); log('🕶️ El holograma era tan real que la gente lloraba. Tú también.', 'bueno'); }),
    op('Me parece raro', () => {}),
  ]) },
);

/* Más pasatiempos con estilo */
PASATIEMPOS.push(
  { k: 'djmix', ic: '🎧', t: 'Mezclar música (DJ)', s: 'música, +felicidad', edad: 13, fn: p => { Habilidades.ganar('musica', 18, true); mod({ felicidad: 4 }); log(R.chance(0.1) ? '🎧 Tu mezcla tuvo miles de reproducciones.' : '🎧 Pasaste la tarde mezclando canciones con tus audífonos.'); if (R.chance(0.05)) mod({ fama: 1 }); } },
  { k: 'breakdance', ic: '🕺', t: 'Breakdance', s: '+salud, +apariencia', edad: 10, fn: p => { if (R.chance(0.06)) { mod({ salud: -4 }); log('🕺 Intentaste un giro de cabeza y te dolió el cuello.', 'malo'); } else { mod({ salud: 2, felicidad: 4 }); log('🕺 Entrenaste pasos de breakdance en el parque.'); } } },
  { k: 'beatbox', ic: '👄', t: 'Beatbox', s: 'música, carisma', edad: 10, fn: p => { Habilidades.ganar('musica', 12, true); Habilidades.ganar('carisma', 8, true); mod({ felicidad: 3 }); log('👄 Practicaste beatbox hasta sonar como una batería.'); } },
  { k: 'streaming', ic: '📡', t: 'Transmitir en vivo', s: '+fama (a veces), carisma', edad: 14, fn: p => { Habilidades.ganar('carisma', 15, true); mod({ felicidad: 2, estres: 1 }); if (R.chance(0.07)) { mod({ fama: 3 }); p.dinero += _plata(200); log('📡 Una transmisión tuya explotó en espectadores y donaciones.', 'raro'); } else log(`📡 Transmitiste en vivo para ${R.int(3, 120)} personas.`); } },
  { k: 'drones', ic: '🛸', t: 'Carreras de drones', s: 'mecánica, adrenalina', edad: 12, fn: p => { Habilidades.ganar('mecanica', 15, true); mod({ felicidad: 4 }); log(R.chance(0.2) ? '🛸 Ganaste una carrera de drones en el parque.' : '🛸 Volaste tu dron entre aros a toda velocidad.'); } },
  { k: 'longboard', ic: '🛹', t: 'Longboard al atardecer', s: '+felicidad, −estrés', edad: 12, fn: p => { mod({ felicidad: 4, estres: -4 }); log('🛹 Bajaste en longboard por la avenida del malecón con el sol cayendo.'); } },
  { k: 'cosplay', ic: '🦸', t: 'Hacer cosplay', s: 'pintura, carisma', edad: 12, fn: p => { Habilidades.ganar('pintura', 12, true); mod({ felicidad: 5 }); log(`🦸 Fuiste a una convención disfrazado de ${R.pick(['un caballero espacial', 'una hechicera', 'un robot gigante', 'un pirata', 'una superheroína inventada por ti'])}.`); if (R.chance(0.1)) { mod({ fama: 1 }); log('🦸 Ganaste el concurso de disfraces.', 'bueno'); } } },
  { k: 'fotoNoche', ic: '📸', t: 'Fotografía nocturna', s: 'pintura, −estrés', edad: 12, fn: p => { Habilidades.ganar('pintura', 10, true); mod({ estres: -3, felicidad: 3 }); log('📸 Fotografiaste las luces de la ciudad de noche con larga exposición.'); } },
);

/* Nuevas tiendas en el Centro Comercial */
TIENDAS.push(
  { id: 'gamer', ic: '🎮', n: 'Zona Gamer', d: 'Consolas, PC y realidad virtual', edad: 8, items: [
    { id: 'consolaNG', ic: '🎮', n: 'Consola de última generación', c: 600, d: '+felicidad cada año', ef: { felicidad: 6 } },
    { id: 'pcRGB', ic: '🖥️', n: 'PC gamer con luces RGB', c: 1800, d: '+felicidad, +programación', ef: { felicidad: 5 }, hab: ['programacion', 30] },
    { id: 'sillaG', ic: '💺', n: 'Silla gamer', c: 350, d: '−estrés', ef: { estres: -3 } },
    { id: 'volante', ic: '🛞', n: 'Volante y pedales de carreras', c: 420, d: '+felicidad', ef: { felicidad: 4 } },
    { id: 'vrPro', ic: '🥽', n: 'Gafas de realidad mixta', c: 1200, d: 'Mundos nuevos en tu sala', ef: { felicidad: 6, inteligencia: 1 } },
    { id: 'torneoE', ic: '🏆', n: 'Inscripción a liga de esports', c: 90, d: 'Compite por premios', exp: true, edad: 12, fn: p => { if (R.chance(0.2)) { const m = _plata(800); p.dinero += m; mod({ felicidad: 8, fama: 1 }); log(`🏆 Ganaste la liga de esports y ${fmt$(m)}.`, 'raro'); } else { mod({ felicidad: 3 }); log('🏆 Jugaste la liga de esports. Quedaste en la mitad de la tabla.'); } } },
  ] },
  { id: 'urbano', ic: '🛹', n: 'Calle 77', d: 'Cultura urbana: skate, moda y arte', edad: 12, items: [
    { id: 'skatePro', ic: '🛹', n: 'Patineta profesional', c: 160, d: '+salud', ef: { salud: 2, felicidad: 2 } },
    { id: 'bomber', ic: '🧥', n: 'Chaqueta bomber bordada', c: 240, d: '+apariencia', ef: { apariencia: 2 } },
    { id: 'gorraLE', ic: '🧢', n: 'Gorra de edición limitada', c: 90, d: '+apariencia', ef: { apariencia: 1 } },
    { id: 'aerosoles', ic: '🎨', n: 'Kit de aerosoles para murales', c: 70, d: '+pintura', hab: ['pintura', 30] },
    { id: 'parlante', ic: '🔊', n: 'Parlante portátil enorme', c: 280, d: 'La fiesta va contigo', ef: { felicidad: 4 } },
    { id: 'tornamesa', ic: '🎛️', n: 'Controlador de DJ', c: 520, d: '+música', ef: { felicidad: 3 }, hab: ['musica', 40] },
  ] },
);

LOGROS.push(
  { id: 'astronauta', ic: '🚀', n: 'Turista espacial', d: 'Pasa un fin de semana en órbita.' },
);

TITULARES.push(
  () => 'Un equipo peruano de esports llega a la final mundial.',
  () => `Inauguran en ${ciudad()} el parque de skate más grande del país.`,
  () => 'Una inteligencia artificial compone la canción del verano y nadie se da cuenta.',
  () => 'Récord: un festival reúne a 200 mil personas en tres días.',
  () => 'Ponen a la venta zapatillas que se atan solas. Se agotan en 4 minutos.',
  () => 'Científicos logran que un dron vuele un mes seguido con energía solar.',
  () => S.anio >= 2040 ? 'La primera ciudad sin autos a gasolina cumple un año.' : 'Una ciudad prueba los buses eléctricos sin conductor.',
  () => S.anio >= 2040 ? 'Abren las reservas para la primera boda en la Luna.' : 'Una empresa promete hoteles en el espacio para 2045.',
);
