'use strict';
/* =========================================================
   CONTENIDO EXTRA (5): más vida en cada etapa. Niñez,
   adolescencia, universidad, pareja, hijos, trabajo, vejez,
   ecos nuevos, trabajos, pasatiempos y una tienda más.
   ========================================================= */
EVENTOS.push(
  /* ---- Niñez ---- */
  { id: 'n5_amigoImaginario', edad: [3, 7], p: 0.06, once: true, fn: p => { const n = R.pick(['Capitán Nube', 'Señor Bigotes', 'Lulú', 'Dragón Pepe', 'la Sombra Amable']); _m('🫧', 'Un amigo imaginario', `Le cuentas a todos que tienes un amigo que solo tú ves: <b>${n}</b>.`, [
    op('Jugar con él todos los días', () => { mod({ felicidad: 5, inteligencia: 1 }); log(`🫧 Jugaste toda la infancia con ${n}, tu amigo imaginario. Tus padres le ponían un plato en la mesa.`); }),
    op('Presentárselo a mis padres', () => { personas('padre', 'madre').forEach(x => x.cercania = clamp(x.cercania + 4)); mod({ felicidad: 3 }); log(`🫧 Tus padres saludaron muy serios a ${n}.`); }),
  ]); } },
  { id: 'n5_dienteRaton', edad: [5, 8], p: 0.3, once: true, fn: p => _m('🦷', 'Se te cayó un diente', 'Dicen que si lo dejas bajo la almohada, el Ratón Pérez te deja algo.', [
    op('Dejarlo bajo la almohada', () => { p.dinero += Math.round(5 * eco()); mod({ felicidad: 4 }); log('🦷 ¡El Ratón Pérez te dejó una moneda brillante!', 'bueno'); }),
    op('Quedarme despierto para verlo', () => { mod({ felicidad: 2, salud: -1 }); log('🦷 Te quedaste despierto toda la noche… y justo cuando cerraste los ojos, apareció la moneda.'); }),
  ]) },
  { id: 'n5_disfraz', edad: [4, 11], p: 0.06, fn: p => _m('🎭', 'Fiesta de disfraces', 'En el colegio hay fiesta de disfraces. ¿De qué te vistes?', [
    op('🦖 Dinosaurio', () => { mod({ felicidad: 5 }); log('🦖 Fuiste de dinosaurio y rugiste a todos los profesores.'); }),
    op('🦸 Superhéroe inventado por mí', () => { mod({ felicidad: 5, inteligencia: 1 }); if (R.chance(0.3)) log('🦸 ¡Tu disfraz inventado ganó el primer premio!', 'bueno'); else log('🦸 Nadie entendía tu disfraz, pero tú te sentías invencible.'); }),
    op('👻 Fantasma con una sábana', () => { mod({ felicidad: 3 }); log('👻 Te disfrazaste de fantasma con una sábana. Tropezaste tres veces.'); }),
  ]) },
  { id: 'n5_perdido', edad: [4, 9], p: 0.03, once: true, fn: p => _m('🛒', '¡Te perdiste!', 'En el supermercado te distrajiste mirando juguetes y ya no ves a tus padres.', [
    op('Buscar a un guardia', () => { mod({ inteligencia: 1 }); log('🛒 Te perdiste en el supermercado, pero buscaste a un guardia y te llamaron por altavoz.', 'bueno'); }),
    op('Llorar fuerte', () => { mod({ felicidad: -3 }); log('🛒 Lloraste tan fuerte que tus padres te encontraron en un minuto.'); }),
    op('Seguir mirando juguetes', () => { personas('padre', 'madre').forEach(x => x.cercania = clamp(x.cercania - 3)); log('🛒 Tus padres te encontraron jugando tranquilamente en la sección de juguetes. Ellos no estaban tranquilos.'); }),
  ]) },
  { id: 'n5_bici', edad: [5, 10], p: 0.08, once: true, fn: p => _m('🚲', 'Sin rueditas', 'Hoy te quitan las rueditas de la bicicleta.', [
    op('¡Intentarlo!', () => { if (R.chance(0.6)) { mod({ felicidad: 7 }); log('🚲 ¡Aprendiste a andar en bici sin rueditas! Diste diez vueltas a la manzana.', 'bueno'); Album.foto('🚲', 'Tu primera vuelta sin rueditas', null, 'feliz'); } else { mod({ salud: -3, felicidad: 2 }); log('🚲 Te caíste, te raspaste la rodilla y volviste a subir.'); } }),
    op('Todavía no', () => {}),
  ]) },
  /* ---- Adolescencia ---- */
  { id: 'a5_banda', edad: [13, 18], p: 0.04, fn: p => _m('🎸', 'Armar una banda', 'Con unos amigos quieren armar una banda en el garaje.', [
    op('Ser la voz principal', () => { Habilidades.ganar('musica', 30, true); Habilidades.ganar('carisma', 15, true); mod({ felicidad: 6 }); log('🎸 Armaron una banda. Su primera canción se llamaba "Odio los lunes".'); if (R.chance(0.1)) { mod({ fama: 2 }); log('🎸 Tocaron en la fiesta del colegio y fue un éxito.', 'bueno'); } }),
    op('Tocar la batería', () => { Habilidades.ganar('musica', 35, true); mod({ felicidad: 5, estres: -3 }); log('🥁 Tocaste la batería en la banda del garaje. Los vecinos no opinan igual.'); }),
    op('No me interesa', () => {}),
  ]) },
  { id: 'a5_primerBeso', edad: [13, 17], p: 0.12, once: true, fn: p => _m('💋', 'Tu primer beso', 'En la salida del cine, la persona que te gusta se acerca un poco más de lo normal.', [
    op('Animarme', () => { mod({ felicidad: 9 }); log('💋 Te dieron tu primer beso. No dormiste en toda la noche.', 'raro'); }),
    op('Ponerme nervioso y estornudar', () => { mod({ felicidad: 2 }); log('🤧 Estornudaste en el momento justo. Se rieron los dos.'); }),
  ]) },
  { id: 'a5_vocacional', edad: [15, 17], p: 0.25, once: true, fn: p => _m('🧭', 'Test vocacional', 'El colegio te hace un test para orientarte sobre qué estudiar.', [
    op('Tomármelo en serio', () => { const c = p.st.inteligencia > 70 ? 'ciencias o ingeniería' : Habilidades.nivel('pintura') + Habilidades.nivel('musica') > 3 ? 'artes' : p.st.apariencia > 70 ? 'comunicación' : 'algo práctico y con salida laboral'; mod({ inteligencia: 1 }); log(`🧭 El test vocacional dice que lo tuyo es ${c}.`); }),
    op('Responder al azar', () => log('🧭 El test dijo que deberías ser domador de leones.')),
  ]) },
  { id: 'a5_intercambio', edad: [15, 18], p: 0.025, once: true, fn: p => _m('🌍', 'Intercambio estudiantil', 'Te ofrecen un año de intercambio en otro país.', [
    op('¡Ir!', () => { p.dinero -= Math.min(p.dinero, Math.round(2000 * eco())); mod({ inteligencia: 4, felicidad: 8 }); p.cont.viajes = (p.cont.viajes || 0) + 1; log(`🌍 Viviste un año de intercambio en ${R.pick(['Canadá', 'Japón', 'Alemania', 'Australia', 'Italia'])}. Volviste hablando otro idioma.`, 'raro'); Album.foto('🌍', 'Tu año de intercambio', null, 'feliz'); }),
    op('Prefiero quedarme', () => {}),
  ]) },
  { id: 'a5_examenManejo', edad: [16, 19], p: 0.05, cond: () => !S.p.licencia, fn: p => _m('🚗', 'Clases de manejo', 'Tu padre o tu madre se ofrece a enseñarte a manejar.', [
    op('Aceptar las clases', () => { personas('padre', 'madre').forEach(x => x.cercania = clamp(x.cercania + 5)); mod({ estres: 4 }); log('🚗 Tus clases de manejo terminaron con gritos, risas y un retrovisor menos.'); }),
    op('Pagar una academia', () => { p.dinero -= Math.min(p.dinero, Math.round(150 * eco())); log('🚗 Tomaste clases en una academia de manejo.'); }),
  ]) },
  /* ---- Universidad ---- */
  { id: 'u5_trasnochada', edad: [18, 25], p: 0.07, cond: () => !!S.p.edu.enCurso, fn: p => _m('☕', 'Semana de exámenes', 'Tienes cuatro exámenes en tres días.', [
    op('Café y estudiar toda la noche', () => { p.edu.notasU = clamp((p.edu.notasU ?? 60) + 6); mod({ salud: -3, estres: 8 }); log('☕ Sobreviviste a la semana de exámenes a punta de café.'); }),
    op('Grupo de estudio', () => { p.edu.notasU = clamp((p.edu.notasU ?? 60) + 4); mod({ felicidad: 3 }); log('📚 Estudiaste en grupo. Medio tiempo estudiaron, medio tiempo se rieron.'); }),
    op('Rendirme y dormir', () => { p.edu.notasU = clamp((p.edu.notasU ?? 60) - 5); mod({ estres: -4 }); log('😴 Dormiste bien… y te fue mal en dos exámenes.', 'malo'); }),
  ]) },
  { id: 'u5_profesor', edad: [18, 26], p: 0.04, cond: () => !!S.p.edu.enCurso, fn: p => _m('🧑‍🏫', 'Te invitan a investigar', 'Un profesor te ofrece ser asistente en su investigación.', [
    op('Aceptar', () => { mod({ inteligencia: 4, estres: 3 }); p.edu.notasU = clamp((p.edu.notasU ?? 60) + 5); log('🔬 Fuiste asistente de investigación. Tu nombre salió en un artículo científico.', 'bueno'); }),
    op('No tengo tiempo', () => {}),
  ]) },
  { id: 'u5_fiestaFacultad', edad: [18, 26], p: 0.06, cond: () => !!S.p.edu.enCurso, fn: p => _m('🥳', 'Fiesta de la facultad', 'La facultad organiza su fiesta anual.', [
    op('Ir con todo', () => { mod({ felicidad: 7, salud: -2 }); log('🥳 La fiesta de la facultad fue legendaria. Hay fotos que preferirías que no existieran.'); }),
    op('Organizarla yo', () => { Habilidades.ganar('carisma', 25, true); mod({ felicidad: 5, estres: 5, fama: 1 }); log('🎪 Organizaste la fiesta de la facultad. Ahora todos te conocen.', 'bueno'); }),
    op('Quedarme estudiando', () => { p.edu.notasU = clamp((p.edu.notasU ?? 60) + 2); }),
  ]) },
  /* ---- Pareja ---- */
  { id: 'p5_mudarseJuntos', edad: [20, 45], p: 0.05, once: true, cond: () => { const pa = pareja(); return !!pa && pa.tipo === 'pareja'; }, fn: p => { const pa = pareja(); _m('📦', 'Vivir juntos', `${pa.nombre} te propone mudarse juntos.`, [
    op('¡Sí!', () => { pa.cercania = clamp(pa.cercania + 10); mod({ felicidad: 6, estres: 3 }); log(`📦 Te mudaste con ${pa.nombre}. La primera pelea fue por cómo se dobla la ropa.`, 'bueno'); }),
    op('Todavía no', () => { pa.cercania = clamp(pa.cercania - 8); log(`${pa.nombre} se quedó un poco triste.`); }),
  ]); } },
  { id: 'p5_suegra', edad: [20, 60], p: 0.04, cond: () => !!pareja(), fn: p => { const pa = pareja(); _m('👵', 'La visita de tu suegra', `La madre de ${pa.nombre} viene a quedarse dos semanas.`, [
    op('Atenderla como reina', () => { pa.cercania = clamp(pa.cercania + 6); mod({ estres: 6 }); log('👵 Tu suegra se fue feliz. Dijo que "por fin" le caías bien.', 'bueno'); }),
    op('Esconderme en el trabajo', () => { pa.cercania = clamp(pa.cercania - 6); log(`👵 Casi no viste a tu suegra. ${pa.nombre} lo notó.`, 'malo'); }),
  ]); } },
  { id: 'p5_cocinarJuntos', edad: [18, 85], p: 0.05, cond: () => !!pareja(), fn: p => { const pa = pareja(); _m('🍝', 'Noche de cocina', `${pa.nombre} propone cocinar juntos algo nuevo.`, [
    op('Seguir la receta al pie de la letra', () => { Habilidades.ganar('cocina', 20, true); pa.cercania = clamp(pa.cercania + 5); log(`🍝 Cocinaste con ${pa.nombre} una lasaña perfecta.`, 'bueno'); }),
    op('Improvisar', () => { pa.cercania = clamp(pa.cercania + 7); mod({ felicidad: 4 }); log(R.chance(0.5) ? `🔥 Improvisaron y casi incendian la cocina. ${pa.nombre} no paraba de reír.` : `🍲 Improvisaron un guiso raro que resultó delicioso.`); }),
  ]); } },
  { id: 'p5_celos', edad: [18, 60], p: 0.03, cond: () => !!pareja(), fn: p => { const pa = pareja(); _m('📱', 'Un mensaje en su celular', `Ves que a ${pa.nombre} le llega un mensaje con un corazón de alguien que no conoces.`, [
    op('Preguntar con calma', () => { if (R.chance(0.8)) { pa.cercania = clamp(pa.cercania + 4); log(`📱 Era su prima. Te reíste de ti mism${gx(p, 'o', 'a')}.`); } else { pa.cercania = clamp(pa.cercania - 25); mod({ felicidad: -15 }); log(`💔 ${pa.nombre} admitió que estaba conociendo a otra persona.`, 'malo'); } }),
    op('Revisar su celular a escondidas', () => { pa.cercania = clamp(pa.cercania - 12); mod({ karma: -2 }); log(`📱 ${pa.nombre} te descubrió revisando su celular. Fue una pelea enorme.`, 'malo'); }),
    op('Ignorarlo', () => mod({ estres: 4 })),
  ]); } },
  /* ---- Hijos ---- */
  { id: 'h5_primeraPalabra', edad: [18, 60], p: 0.25, cond: () => hijos().some(h => h.edad === 1), fn: p => { const h = hijos().find(h => h.edad === 1); _m('👶', 'Su primera palabra', `${h.nombre} está a punto de decir su primera palabra.`, [
    op('"Mamá"', () => { mod({ felicidad: 8 }); log(`👶 ¡${h.nombre} dijo "mamá"!`, 'bueno'); }),
    op('"Papá"', () => { mod({ felicidad: 8 }); log(`👶 ¡${h.nombre} dijo "papá"!`, 'bueno'); }),
    op('"Perro"', () => { mod({ felicidad: 6 }); log(`🐶 La primera palabra de ${h.nombre} fue "perro". Todos miraron al perro.`); }),
  ]); } },
  { id: 'h5_actuacion', edad: [22, 65], p: 0.06, cond: () => hijos().some(h => h.edad >= 4 && h.edad <= 12), fn: p => { const h = R.pick(hijos().filter(h => h.edad >= 4 && h.edad <= 12)); _m('🎭', 'La actuación del colegio', `${h.nombre} tiene su actuación de fin de año. Es ${R.pick(['un árbol', 'el sol', 'una oveja', 'el protagonista', 'un ratón'])} en la obra.`, [
    op('Ir y grabar todo', () => { h.cercania = clamp(h.cercania + 10); mod({ felicidad: 6 }); log(`🎭 Fuiste a la actuación de ${h.nombre} y aplaudiste más fuerte que nadie.`, 'bueno'); Estado.darLogro('padreAplausos'); Album.foto('🎭', `La actuación de ${h.nombre}`, h, 'feliz'); }),
    op('Tengo trabajo', () => { h.cercania = clamp(h.cercania - 12); mod({ felicidad: -4 }); log(`😢 ${h.nombre} te buscó entre el público y no estabas.`, 'malo'); }),
  ]); } },
  { id: 'h5_tarea', edad: [25, 65], p: 0.05, cond: () => hijos().some(h => h.edad >= 7 && h.edad <= 15), fn: p => { const h = R.pick(hijos().filter(h => h.edad >= 7 && h.edad <= 15)); _m('📐', 'Ayuda con la tarea', `${h.nombre} no entiende su tarea de matemáticas y te pide ayuda.`, [
    op('Sentarme a explicarle', () => { h.cercania = clamp(h.cercania + 6); mod({ estres: 2 }); log(p.st.inteligencia > 60 ? `📐 Le explicaste a ${h.nombre} y por fin lo entendió.` : `📐 Intentaste ayudar a ${h.nombre} y terminaron buscando videos en internet.`); }),
    op('Hacerle la tarea yo', () => { h.cercania = clamp(h.cercania + 2); log(`📐 Le hiciste la tarea a ${h.nombre}. Sacó 11.`); }),
    op('Que lo resuelva solo', () => { h.cercania = clamp(h.cercania - 3); }),
  ]); } },
  { id: 'h5_adolescente', edad: [30, 70], p: 0.05, cond: () => hijos().some(h => h.edad >= 14 && h.edad <= 18), fn: p => { const h = R.pick(hijos().filter(h => h.edad >= 14 && h.edad <= 18)); _m('🚪', 'Llegó tarde', `${h.nombre} llegó a casa a las 3 de la mañana sin avisar.`, [
    op('Castigarle un mes', () => { h.cercania = clamp(h.cercania - 8); log(`🚪 Castigaste a ${h.nombre}. No te habló en dos semanas.`); }),
    op('Hablar con calma', () => { h.cercania = clamp(h.cercania + 6); log(`🚪 Hablaste con ${h.nombre}. Te contó cosas que no esperabas.`, 'bueno'); }),
    op('Hacer como que no vi nada', () => { h.cercania = clamp(h.cercania + 1); mod({ estres: 3 }); }),
  ]); } },
  { id: 'h5_graduacionHijo', edad: [38, 80], p: 0.3, cond: () => hijos().some(h => h.edad === 17), fn: p => { const h = hijos().find(h => h.edad === 17); _m('🎓', `${h.nombre} se gradúa`, `${h.nombre} termina el colegio. ¿Qué le regalas?`, [
    op('Un viaje con sus amigos', () => { p.dinero -= Math.round(800 * eco()); h.cercania = clamp(h.cercania + 10); log(`🎓 Le regalaste a ${h.nombre} un viaje con sus amigos por su graduación.`, 'bueno'); }),
    op('Una carta escrita a mano', () => { h.cercania = clamp(h.cercania + 12); mod({ felicidad: 5 }); log(`✉️ Le escribiste una carta a ${h.nombre}. La guardó en su billetera.`, 'bueno'); }),
    op('Un abrazo largo', () => { h.cercania = clamp(h.cercania + 6); }),
  ]); } },
  /* ---- Trabajo ---- */
  { id: 't5_jefeToxico', edad: [20, 65], p: 0.04, cond: () => !!S.p.trabajo, fn: p => _m('😤', 'Un jefe insoportable', 'Tu nuevo jefe grita, se lleva el crédito de tu trabajo y te escribe a las 11 de la noche.', [
    op('Ponerle límites', () => { if (R.chance(0.6)) { mod({ estres: -4, felicidad: 3 }); log('😤 Le pusiste límites a tu jefe. Para sorpresa de todos, funcionó.', 'bueno'); } else { p.trabajo.desempeno = clamp(p.trabajo.desempeno - 12); log('😤 Tu jefe se lo tomó muy mal. Ahora te tiene en la mira.', 'malo'); } }),
    op('Quejarme con Recursos Humanos', () => { if (R.chance(0.5)) { mod({ felicidad: 6 }); log('📋 Recursos Humanos investigó y cambiaron a tu jefe de área.', 'bueno'); } else log('📋 Recursos Humanos "tomó nota". Nada cambió.'); }),
    op('Aguantar', () => mod({ estres: 10, felicidad: -4 })),
  ]) },
  { id: 't5_proyecto', edad: [22, 65], p: 0.05, cond: () => !!S.p.trabajo, fn: p => _m('🚀', 'Un proyecto importante', 'Te ofrecen liderar el proyecto más importante del año.', [
    op('Aceptar el reto', () => { mod({ estres: 8 }); if (R.chance(0.35 + p.trabajo.desempeno / 200)) { p.trabajo.desempeno = clamp(p.trabajo.desempeno + 15); mod({ felicidad: 8 }); log('🚀 ¡El proyecto fue un éxito! Te felicitaron frente a toda la empresa.', 'raro'); } else { p.trabajo.desempeno = clamp(p.trabajo.desempeno - 10); log('🚀 El proyecto se retrasó y te culparon a ti.', 'malo'); } }),
    op('Prefiero un rol de apoyo', () => { p.trabajo.desempeno = clamp(p.trabajo.desempeno + 3); }),
  ]) },
  { id: 't5_companero', edad: [20, 65], p: 0.04, cond: () => !!S.p.trabajo, fn: p => { const n = _alguien(); _m('🤝', 'Compañero nuevo', `Llega ${n} a tu equipo. Se ve perdido el primer día.`, [
    op('Enseñarle todo', () => { mod({ karma: 3, felicidad: 3 }); p.trabajo.desempeno = clamp(p.trabajo.desempeno + 3); log(`🤝 Le enseñaste el trabajo a ${n}. Ahora almuerzan juntos todos los días.`, 'bueno'); Ecos.sembrar('companero', R.int(6, 14), { n }); }),
    op('Que aprenda solo', () => {}),
  ]); } },
  { id: 't5_remoto', edad: [22, 65], p: 0.03, cond: () => !!S.p.trabajo && S.anio >= 2020, fn: p => _m('🏝️', '¿Trabajar desde la playa?', 'Tu empresa permite trabajar a distancia un mes desde donde quieras.', [
    op('Irme a la playa con la laptop', () => { p.dinero -= Math.round(1500 * eco()); mod({ felicidad: 9, estres: -8 }); log('🏝️ Trabajaste un mes desde la playa. Tus reuniones tenían olas de fondo.', 'bueno'); Album.foto('🏝️', 'Un mes trabajando desde la playa', null, 'feliz'); }),
    op('Quedarme en casa', () => {}),
  ]) },
  /* ---- Vejez ---- */
  { id: 'v5_tecnologia', edad: [65, 95], p: 0.05, fn: p => _m('📲', 'El celular nuevo', 'Tus nietos te regalaron un celular moderno y no entiendes nada.', [
    op('Pedir que me enseñen', () => { hijos().forEach(h => h.cercania = clamp(h.cercania + 3)); mod({ inteligencia: 1, felicidad: 3 }); log('📲 Tus nietos te enseñaron a usar el celular. Ahora mandas audios de seis minutos.'); }),
    op('Aprender solo', () => { mod({ inteligencia: 2 }); log(R.chance(0.5) ? '📲 Aprendiste solo a usar el celular. Ya haces videollamadas.' : '📲 Llamaste por error a todos tus contactos a las 6 de la mañana.'); }),
    op('Volver a mi celular de teclas', () => log('📱 Volviste a tu celular de teclas. "Este no se rompe nunca", dices.')),
  ]) },
  { id: 'v5_reencuentro', edad: [60, 90], p: 0.03, once: true, fn: p => { const n = _alguien(); _m('💌', 'Un amor del pasado', `Por redes sociales te escribe ${n}, tu primer amor de la juventud.`, [
    op('Tomar un café juntos', () => { mod({ felicidad: 8 }); log(`☕ Tomaste un café con ${n} después de cincuenta años. Se rieron como antes.`, 'raro'); }),
    op('Solo responder con cariño', () => { mod({ felicidad: 3 }); log(`💌 Le respondiste con cariño a ${n}.`); }),
  ]); } },
  { id: 'v5_clubAbuelos', edad: [65, 95], p: 0.05, fn: p => _m('🎲', 'El club del barrio', 'Unos vecinos de tu edad te invitan a su club: dominó, baile y chismes.', [
    op('Unirme', () => { mod({ felicidad: 7, estres: -5 }); log(`🎲 Te uniste al club del barrio. Eres ${R.pick(['el campeón de dominó', 'la estrella del baile', 'quien sabe todos los chismes'])}.`, 'bueno'); }),
    op('Prefiero mi tranquilidad', () => mod({ estres: -2 })),
  ]) },
  { id: 'v5_receta', edad: [60, 95], p: 0.04, once: true, cond: () => hijos().length > 0, fn: p => _m('📖', 'El cuaderno de recetas', 'Decides escribir todas tus recetas en un cuaderno para la familia.', [
    op('Escribirlas todas', () => { Habilidades.ganar('cocina', 30, true); Habilidades.ganar('escritura', 20, true); hijos().forEach(h => h.cercania = clamp(h.cercania + 5)); log('📖 Escribiste tu cuaderno de recetas. Será el tesoro de la familia.', 'bueno'); }),
    op('Mejor les enseño en persona', () => { hijos().forEach(h => h.cercania = clamp(h.cercania + 7)); log('🍳 Invitaste a tus hijos a cocinar contigo cada domingo.', 'bueno'); }),
  ]) },
  /* ---- Mascotas y cotidiano ---- */
  { id: 'c5_gatoCallejero', edad: [8, 90], p: 0.03, fn: p => _m('🐈‍⬛', 'Un gato en tu ventana', 'Un gato negro aparece todas las noches en tu ventana.', [
    op('Adoptarlo', () => { p.mascotas.push({ id: uid(), t: 'Gato', ic: '🐈‍⬛', nombre: R.pick(['Sombra', 'Luna', 'Carbón', 'Misterio', 'Pantera']), edad: 2, vida: R.int(12, 18), vivo: true }); mod({ felicidad: 6 }); log('🐈‍⬛ Adoptaste al gato negro de la ventana. Ahora duerme en tu almohada.', 'bueno'); }),
    op('Darle comida y ya', () => { mod({ karma: 2 }); log('🐈‍⬛ Le das comida al gato negro cada noche.'); }),
  ]) },
  { id: 'c5_apagon', edad: [6, 95], p: 0.03, fn: p => _m('🕯️', 'Apagón en la ciudad', 'Se fue la luz en toda la ciudad por una noche.', [
    op('Contar historias con velas', () => { mod({ felicidad: 5 }); p.rel.filter(r => r.vivo && ['padre', 'madre', 'hijo', 'pareja', 'conyuge'].includes(r.tipo)).forEach(r => r.cercania = clamp(r.cercania + 3)); log('🕯️ Pasaron la noche del apagón contando historias a la luz de las velas.', 'bueno'); }),
    op('Dormir temprano', () => mod({ salud: 1, estres: -2 })),
  ]) },
  { id: 'c5_lluvia', edad: [5, 95], p: 0.03, fn: p => _m('🌧️', 'Tormenta de verano', 'Te sorprende una lluvia torrencial lejos de casa.', [
    op('Bailar bajo la lluvia', () => { mod({ felicidad: 6 }); if (R.chance(0.2)) { mod({ salud: -3 }); log('🌧️ Bailaste bajo la lluvia… y te resfriaste.'); } else log('🌧️ Bailaste bajo la lluvia como en las películas.', 'bueno'); }),
    op('Refugiarme en un café', () => { p.dinero -= Math.round(5 * eco()); mod({ felicidad: 3 }); log('☕ Te refugiaste en un café y leíste mientras llovía.'); }),
  ]) },
);

/* Ecos nuevos */
Object.assign(ECOS, {
  companero: d => { const m = Math.round(2500 * eco()); if (S.p.trabajo) { S.p.trabajo.infl = (S.p.trabajo.infl || 1) * 1.1; log(`🤝 ${d.n}, a quien le enseñaste el trabajo hace años, ahora es director y te recomendó para un aumento.`, 'raro'); } else { S.p.dinero += m; log(`🤝 ${d.n}, a quien ayudaste en tu antiguo trabajo, te pasó un trabajo freelance de ${fmt$(m)}.`, 'bueno'); } },
});

/* Trabajos nuevos */
TRABAJOS.push(
  { id: 'barista', cat: 'Sin estudios', ic: '☕', niveles: ['Barista', 'Barista experto', 'Jefe de cafetería'], salarios: [21000, 26000, 36000], req: {} },
  { id: 'peluquero', cat: 'Sin estudios', ic: '💇', niveles: ['Ayudante de peluquería', 'Estilista', 'Dueño de salón'], salarios: [20000, 30000, 48000], req: {} },
  { id: 'guiaTuristico', cat: 'Secundaria', ic: '🗺️', niveles: ['Guía turístico', 'Guía bilingüe', 'Coordinador de tours'], salarios: [26000, 34000, 46000], req: { edu: 'secundaria' } },
  { id: 'creadorContenido', cat: 'Secundaria', ic: '🎥', niveles: ['Creador de contenido', 'Creador con patrocinios', 'Productor de contenido'], salarios: [18000, 42000, 90000], req: { edu: 'secundaria' } },
  { id: 'paramedico', cat: 'Secundaria', ic: '🚑', niveles: ['Paramédico', 'Paramédico senior', 'Jefe de emergencias'], salarios: [32000, 42000, 58000], req: { edu: 'secundaria', salud: 55 } },
);

/* Más pasatiempos */
PASATIEMPOS.push(
  { k: 'tejer', ic: '🧶', t: 'Tejer', s: '−estrés, paciencia', edad: 8, fn: p => { mod({ estres: -4 }); log(`🧶 Tejiste ${R.pick(['una bufanda', 'un gorro', 'unos guantes desparejos', 'una manta enorme'])}.`); } },
  { k: 'huerto', ic: '🍅', t: 'Huerto en casa', s: 'jardinería, +salud', edad: 8, fn: p => { Habilidades.ganar('jardineria', 18, true); mod({ salud: 1, felicidad: 3 }); log(`🍅 Cosechaste ${R.pick(['tomates', 'lechugas', 'fresas', 'albahaca', 'ajíes'])} de tu huerto.`); } },
  { k: 'idiomas', ic: '🗣️', t: 'Aprender un idioma', s: '+inteligencia', edad: 8, fn: p => { mod({ inteligencia: 2 }); log(`🗣️ Practicaste ${R.pick(['inglés', 'francés', 'japonés', 'portugués', 'quechua', 'italiano'])} todo el año.`); } },
  { k: 'teatro', ic: '🎭', t: 'Taller de teatro', s: 'carisma, +felicidad', edad: 8, fn: p => { Habilidades.ganar('carisma', 18, true); mod({ felicidad: 4 }); log('🎭 Actuaste en una obra del taller de teatro.'); } },
  { k: 'bicicleta', ic: '🚴', t: 'Paseos en bicicleta', s: '+salud', edad: 8, fn: p => { mod({ salud: 2, estres: -3 }); log('🚴 Recorriste la ciudad en bicicleta los domingos.'); } },
  { k: 'rompecabezas3d', ic: '🧩', t: 'Armar maquetas', s: 'paciencia, +inteligencia', edad: 10, fn: p => { mod({ inteligencia: 1, estres: -2 }); log(`🧩 Armaste una maqueta de ${R.pick(['un barco pirata', 'la torre Eiffel', 'un castillo medieval', 'un cohete'])}.`); } },
);

/* Tienda nueva */
TIENDAS.push(
  { id: 'deportes', ic: '⚽', n: 'Deportes Andes', d: 'Equipo para moverte', edad: 8, items: [
    { id: 'zapRun', ic: '👟', n: 'Zapatillas para correr', c: 180, d: '+salud', ef: { salud: 2 } },
    { id: 'biciMontana', ic: '🚵', n: 'Bicicleta de montaña', c: 650, d: '+salud, +felicidad', ef: { salud: 2, felicidad: 3 } },
    { id: 'pesas', ic: '🏋️', n: 'Set de pesas para casa', c: 300, d: '+salud, +apariencia', ef: { salud: 1, apariencia: 1 } },
    { id: 'tablaSurf', ic: '🏄', n: 'Tabla de surf', c: 520, d: '+felicidad', ef: { felicidad: 4 } },
    { id: 'carpa', ic: '⛺', n: 'Carpa de montaña', c: 260, d: 'Aventuras al aire libre', ef: { felicidad: 2, estres: -2 } },
    { id: 'relojDep', ic: '⌚', n: 'Reloj deportivo', c: 340, d: 'Mide tus pasos', ef: { salud: 1 } },
  ] },
);

/* Hábito nuevo: leer */
HABITOS.push({ k: 'leer', ic: '📕', n: 'Leer cada noche', edad: 7 });
COSTO_TIEMPO.leer = 1;
(() => { const orig = Actividades.hacer.bind(Actividades); Actividades.hacer = k => { if (k !== 'leer') return orig(k); if (!usar('leer', 1)) return; mod({ inteligencia: 1, estres: -2 }); log('Leíste cada noche antes de dormir.'); }; })();
RUTINA.push([/^Leíste cada noche/, '📕 leer']);

LOGROS.push(
  { id: 'padreAplausos', ic: '👏', n: 'En primera fila', d: 'Asiste a la actuación escolar de tu hijo.' },
);

TITULARES.push(
  () => `Un perro de ${ciudad()} aprende a tomar el bus solo y se vuelve famoso.`,
  () => 'Una abuela de 101 años abre su cuenta de videos de cocina y suma un millón de seguidores.',
  () => 'Estudiantes crean una app para encontrar el mejor menú del día cerca de su universidad.',
  () => 'Un niño de 9 años encuentra un fósil de dinosaurio en su patio.',
  () => 'Se realiza la boda más numerosa: 300 parejas se casan a la vez.',
  () => `Inauguran en ${ciudad()} una biblioteca abierta las 24 horas.`,
);
