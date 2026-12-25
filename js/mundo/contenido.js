'use strict';
/* =========================================================
   CONTENIDO EXTRA: más eventos para todas las edades, más
   noticias, chismes, mascotas, nombres, barrios y un menú de
   pasatiempos. Todo se suma a las listas que ya existen.
   ========================================================= */
const _m = (ic, titulo, texto, opciones) => Modal.mostrar({ ic, titulo, texto: `<p>${texto}</p>`, opciones });
const _plata = n => Math.round(n * eco());
const _alguien = () => `${R.pick(NOMBRES[R.chance(0.5) ? 'M' : 'F'])} ${R.pick(APELLIDOS)}`;

EVENTOS.push(
  /* ---------- Niñez (3–12) ---------- */
  { id: 'c_diente', edad: [5, 8], p: 0.12, once: true, fn: p => _m('🦷', 'Se te cayó un diente', 'Tu primer diente de leche se movió todo el día y por fin se cayó.', [
    op('Ponerlo bajo la almohada', () => { const m = _plata(R.int(1, 10)); p.dinero += m; mod({ felicidad: 5 }); log(`🦷 El ratón de los dientes te dejó ${fmt$(m)}.`, 'bueno'); }),
    op('Guardarlo en una cajita', () => { mod({ felicidad: 2 }); log('Guardaste tu primer diente en una cajita.'); }),
  ]) },
  { id: 'c_bici', edad: [5, 10], p: 0.08, once: true, fn: p => _m('🚲', 'Aprender a andar en bici', 'Te quitaron las rueditas de la bicicleta. ¡Es hora de intentarlo!', [
    op('Intentarlo con valentía', () => { if (R.chance(0.7)) { mod({ felicidad: 8, salud: 2 }); log('🚲 ¡Aprendiste a andar en bicicleta sin rueditas!', 'bueno'); Album.foto('🚲', 'Tu primera vuelta en bici', null, 'feliz'); } else { mod({ salud: -3, felicidad: -2 }); log('Te caíste de la bici y te raspaste las rodillas.', 'malo'); } }),
    op('Que me sigan sosteniendo', () => { mod({ felicidad: 2 }); log('Practicaste en bici con ayuda de tus padres.'); }),
  ]) },
  { id: 'c_lluviaEstrellas', edad: [6, 14], p: 0.04, fn: p => _m('🌠', 'Lluvia de estrellas', 'Esta noche hay lluvia de estrellas. Tus padres te dejan quedarte despierto un rato.', [
    op('Pedir un deseo', () => { mod({ felicidad: 5, karma: 1 }); log('🌠 Viste una estrella fugaz y pediste un deseo en secreto.', 'bueno'); }),
    op('Contarlas todas', () => { mod({ inteligencia: 2, felicidad: 3 }); log(`Contaste ${R.int(12, 60)} estrellas fugaces.`); }),
    op('Dormirme', () => {}),
  ]) },
  { id: 'c_excursion', edad: [6, 12], p: 0.07, fn: p => { const lugar = R.pick(['el zoológico', 'el museo de ciencias', 'una granja', 'el planetario', 'un acuario', 'una fábrica de chocolate']); _m('🚌', 'Excursión escolar', `Tu clase va de excursión a ${lugar}.`, [
    op('Prestar atención a todo', () => { mod({ inteligencia: 3, felicidad: 3 }); log(`🚌 Aprendiste mucho en la excursión a ${lugar}.`, 'bueno'); }),
    op('Hacer travesuras con mis amigos', () => { if (R.chance(0.6)) { mod({ felicidad: 7 }); log(`Te divertiste muchísimo en ${lugar}.`, 'bueno'); } else { mod({ felicidad: -3 }); log('Te pillaron haciendo travesuras y te sentaron con la profesora.', 'malo'); } }),
    op('Perderme del grupo', () => { mod({ estres: 8 }); log(`Te perdiste en ${lugar} y te encontraron llorando junto a la entrada.`, 'malo'); }),
  ]); } },
  { id: 'c_amigoImaginario', edad: [3, 7], p: 0.05, once: true, fn: p => { const n = R.pick(['Bobo', 'Capitán Nube', 'Señor Pepino', 'Lulú', 'Dragoncito']); _m('🫧', 'Un amigo imaginario', `Dices que tienes un amigo llamado ${n} que solo tú puedes ver.`, [
    op(`Jugar todo el día con ${n}`, () => { mod({ felicidad: 6, inteligencia: 1 }); log(`🫧 Jugaste con tu amigo imaginario, ${n}.`); }),
    op('Decir que ya no existe', () => { mod({ felicidad: -1 }); log(`Le dijiste adiós a ${n}.`); }),
  ]); } },
  { id: 'c_concursoDibujo', edad: [5, 12], p: 0.06, fn: p => _m('🖍️', 'Concurso de dibujo', 'La municipalidad organiza un concurso de dibujo infantil.', [
    op('Dibujar a mi familia', () => { if (R.chance(0.3 + Habilidades.nivel('pintura') * 0.08)) { mod({ felicidad: 8, fama: 1 }); log('🏆 ¡Tu dibujo de la familia ganó el concurso!', 'bueno'); Album.foto('🖍️', 'Ganaste el concurso de dibujo', null, 'feliz'); } else { mod({ felicidad: 2 }); log('Tu dibujo no ganó, pero tu mamá lo pegó en la nevera.'); } Habilidades.ganar('pintura', 30, true); }),
    op('Dibujar un dinosaurio gigante', () => { mod({ felicidad: 4 }); Habilidades.ganar('pintura', 30, true); log('Dibujaste un dinosaurio gigante. Mención honrosa por creatividad.'); }),
    op('No participar', () => {}),
  ]) },
  { id: 'c_nieve', edad: [4, 12], p: 0.04, fn: p => _m('☃️', '¡Nevó!', 'Amaneció todo blanco. Cancelaron las clases.', [
    op('Hacer un muñeco de nieve', () => { mod({ felicidad: 8 }); log('☃️ Hiciste un muñeco de nieve enorme.', 'bueno'); Album.foto('☃️', 'Tu muñeco de nieve', null, 'feliz'); }),
    op('Guerra de bolas de nieve', () => { mod({ felicidad: 6, salud: R.chance(0.2) ? -4 : 1 }); log('Ganaste la guerra de bolas de nieve del barrio.'); }),
    op('Quedarme bajo las cobijas', () => mod({ felicidad: 2, estres: -3 })),
  ]) },
  { id: 'c_mentira', edad: [6, 12], p: 0.06, fn: p => _m('🏺', 'El jarrón roto', 'Jugando a la pelota dentro de casa rompiste el jarrón favorito de tu mamá.', [
    op('Confesar', () => { mod({ karma: 3, felicidad: -2 }); personas('madre').forEach(x => x.cercania = clamp(x.cercania + 4)); log('Confesaste lo del jarrón. Te castigaron, pero tu mamá valoró tu sinceridad.'); }),
    op('Culpar al gato', () => { if (R.chance(0.5)) { mod({ karma: -3 }); log('Culpaste al gato y te salió bien… esta vez.'); } else { mod({ karma: -3, felicidad: -5 }); log('No tienen gato. Te descubrieron enseguida.', 'malo'); } }),
    op('Pegarlo con pegamento', () => { if (R.chance(0.35)) log('Pegaste el jarrón y nadie lo notó jamás.', 'bueno'); else { mod({ felicidad: -4 }); log('El jarrón pegado se desarmó delante de todos en la cena.', 'malo'); } }),
  ]) },
  { id: 'c_reyMagos', edad: [6, 9], p: 0.1, once: true, fn: p => _m('🎅', 'La gran verdad', 'Encontraste los regalos de Navidad escondidos en el armario de tus padres.', [
    op('Hacer como que no vi nada', () => { mod({ inteligencia: 1 }); log('Descubriste el secreto de los regalos de Navidad, pero no dijiste nada.'); }),
    op('Preguntarles directamente', () => { mod({ felicidad: -3 }); log('Tus padres te contaron la verdad sobre los regalos. Fue un poco triste.'); }),
  ]) },
  { id: 'c_lonchera', edad: [6, 12], p: 0.05, fn: p => _m('🥪', 'La lonchera', 'Un compañero nuevo no trajo nada para comer en el recreo.', [
    op('Compartir mi lonchera', () => { mod({ karma: 4, felicidad: 3 }); log('🥪 Compartiste tu lonchera con el compañero nuevo. Se hicieron amigos.', 'bueno'); }),
    op('Comer sin mirar', () => mod({ karma: -1 })),
  ]) },

  /* ---------- Adolescencia (13–19) ---------- */
  { id: 'c_primerCelular', edad: [11, 15], p: 0.1, once: true, cond: () => +(S.era || 2026) >= 2000 || S.anio >= 2005, fn: p => _m('📱', 'Tu primer celular', 'Tus padres te regalaron tu primer celular.', [
    op('Llenarlo de juegos', () => { mod({ felicidad: 6, inteligencia: -1 }); log('📱 Tu primer celular. Pasaste horas jugando.'); }),
    op('Abrir todas las redes sociales', () => { mod({ felicidad: 4, estres: 3, fama: 1 }); log('Abriste tus primeras redes sociales.'); }),
    op('Usarlo solo para llamar', () => mod({ inteligencia: 1 })),
  ]) },
  { id: 'c_examenSorpresa', edad: [12, 18], p: 0.08, fn: p => _m('📝', 'Examen sorpresa', 'El profesor anunció un examen sorpresa de matemáticas. No estudiaste nada.', [
    op('Hacerlo lo mejor que pueda', () => { if (R.chance(p.st.inteligencia / 110)) { mod({ felicidad: 5 }); log('📝 ¡Aprobaste el examen sorpresa sin estudiar!', 'bueno'); } else { mod({ felicidad: -4, estres: 4 }); log('Desaprobaste el examen sorpresa.', 'malo'); } }),
    op('Copiar del compañero', () => { if (R.chance(0.6)) { mod({ karma: -3 }); log('Copiaste en el examen y no te vieron.'); } else { mod({ karma: -3, felicidad: -8, estres: 6 }); log('¡Te pillaron copiando! Te pusieron un cero y llamaron a tus padres.', 'malo'); } }),
    op('Fingir que me siento mal', () => { mod({ karma: -1 }); log('Fingiste un dolor de estómago para salvarte del examen.'); }),
  ]) },
  { id: 'c_bandaColegio', edad: [13, 18], p: 0.05, fn: p => { const n = R.pick(['Los Ruidosos', 'Eclipse Total', 'Sin Señal', 'Los Desafinados', 'Neón Rebelde']); _m('🎸', 'Una banda de garaje', `Unos amigos quieren formar una banda llamada "${n}" y te invitan.`, [
    op('Unirme como vocalista', () => { mod({ felicidad: 6, fama: 1 }); Habilidades.ganar('musica', 40, true); log(`🎸 Te uniste a "${n}" como vocalista.`, 'bueno'); if (R.chance(0.25)) { log(`"${n}" tocó en la fiesta del colegio y todos corearon tu canción.`, 'raro'); mod({ fama: 3 }); } }),
    op('Tocar la batería', () => { mod({ felicidad: 5, estres: -4 }); Habilidades.ganar('musica', 40, true); log(`Tocaste la batería en "${n}". Los vecinos no opinan lo mismo.`); }),
    op('No, gracias', () => {}),
  ]); } },
  { id: 'c_viralTeen', edad: [13, 19], p: 0.03, cond: () => S.anio >= 2008, fn: p => _m('🤳', '¡Te hiciste viral!', 'Un video tuyo haciendo algo ridículo tiene un millón de vistas.', [
    op('Disfrutar la fama', () => { mod({ fama: 6, felicidad: 6 }); log('🤳 Tu video se hizo viral. Medio colegio te pide fotos.', 'raro'); }),
    op('Pedir que lo borren', () => { mod({ estres: 6, felicidad: -3 }); log('Intentaste que borraran tu video viral. Ya era tarde.', 'malo'); }),
    op('Hacer más videos', () => { if (R.chance(0.3)) { mod({ fama: 10, felicidad: 8 }); log('Tus siguientes videos también funcionaron. Ya tienes seguidores.', 'raro'); } else { mod({ felicidad: -2 }); log('Los siguientes videos no le interesaron a nadie.'); } }),
  ]) },
  { id: 'c_fiestaSecreta', edad: [15, 19], p: 0.06, fn: p => _m('🎉', 'Fiesta cuando no hay padres', 'Tus padres se van de viaje el fin de semana. Tus amigos insisten en hacer una fiesta en tu casa.', [
    op('Hacer la fiesta del año', () => { if (R.chance(0.5)) { mod({ felicidad: 10, fama: 2 }); log('🎉 Hiciste la fiesta del año y nadie se enteró.', 'bueno'); } else { mod({ felicidad: -6, estres: 8 }); personas('padre', 'madre').forEach(x => x.cercania = clamp(x.cercania - 10)); log('Los vecinos llamaron a tus padres. Volvieron antes y vieron el desastre.', 'malo'); } }),
    op('Solo unos pocos amigos', () => { mod({ felicidad: 5 }); log('Invitaste a unos pocos amigos a ver películas.'); }),
    op('Decir que no', () => mod({ karma: 1 })),
  ]) },
  { id: 'c_carnet', edad: [16, 19], p: 0.15, once: true, fn: p => _m('🚗', 'Examen de manejo', 'Hoy das el examen práctico para sacar tu licencia de conducir.', [
    op('Ir con calma', () => { if (R.chance(0.55 + p.st.inteligencia / 300)) { mod({ felicidad: 8 }); p.licencia = true; log('🚗 ¡Aprobaste el examen de manejo a la primera!', 'bueno'); Album.foto('🚗', 'Tu licencia de conducir', null, 'feliz'); } else { mod({ felicidad: -5 }); log('Reprobaste el examen de manejo: te subiste a la vereda.', 'malo'); } }),
    op('Ir con nervios y café', () => { if (R.chance(0.4)) { p.licencia = true; mod({ felicidad: 6 }); log('Aprobaste el examen de manejo temblando.', 'bueno'); } else { mod({ felicidad: -5, estres: 5 }); log('Los nervios te traicionaron: reprobaste el examen.', 'malo'); } }),
  ]) },
  { id: 'c_voluntariado', edad: [14, 30], p: 0.04, fn: p => { const c = R.pick(['un comedor popular', 'un refugio de animales', 'una campaña de reforestación', 'un asilo de ancianos', 'la limpieza de una playa']); _m('🤝', 'Voluntariado', `Buscan voluntarios para ${c}.`, [
    op('Apuntarme', () => { mod({ karma: 6, felicidad: 5, estres: -2 }); log(`🤝 Fuiste voluntari${gx(p, 'o', 'a')} en ${c}. Volviste a casa con el corazón lleno.`, 'bueno'); }),
    op('Donar en vez de ir', () => { const m = _plata(30); if (p.dinero >= m) { p.dinero -= m; mod({ karma: 3 }); log(`Donaste ${fmt$(m)} para ${c}.`); } }),
    op('No tengo tiempo', () => {}),
  ]); } },
  { id: 'c_intercambio', edad: [15, 22], p: 0.03, once: true, fn: p => { const pais = R.pick(['Japón', 'Canadá', 'Alemania', 'Australia', 'Corea del Sur', 'Italia', 'Francia']); _m('🌍', 'Beca de intercambio', `Te ofrecen un semestre de intercambio en ${pais}.`, [
    op('¡Aceptar!', () => { mod({ inteligencia: 6, felicidad: 10, estres: 4 }); log(`🌍 Pasaste un semestre de intercambio en ${pais}. Volviste con otra mirada del mundo.`, 'bueno'); Album.foto('🌍', `Intercambio en ${pais}`, null, 'feliz'); }),
    op('Me da miedo irme', () => mod({ felicidad: -2 })),
  ]); } },
  { id: 'c_crush', edad: [13, 17], p: 0.06, fn: p => _m('💌', 'Una carta anónima', 'Encontraste una carta anónima en tu mochila: "Me gustas mucho. Nos vemos en el recreo".', [
    op('Ir al recreo', () => { if (R.chance(0.5)) { mod({ felicidad: 8 }); log('💌 La carta era de alguien de tu clase. Se pusieron rojos y se rieron juntos.', 'bueno'); } else { mod({ felicidad: -5 }); log('Era una broma de tus compañeros. Qué vergüenza.', 'malo'); } }),
    op('Ignorarla', () => log('Guardaste la carta en un cajón y nunca supiste de quién era.')),
  ]) },

  /* ---------- Adultez joven (18–35) ---------- */
  { id: 'c_compañeroPiso', edad: [18, 32], p: 0.05, cond: () => S.p.vivienda === 'alquiler', fn: p => { const n = _alguien(); _m('🛋️', 'Compañero de piso', `${n} busca piso y te propone compartir el alquiler.`, [
    op('Aceptar', () => { const m = _plata(R.int(800, 2500)); p.dinero += m; if (R.chance(0.7)) { mod({ felicidad: 4 }); log(`🛋️ Compartiste piso con ${n}. Ahorraste ${fmt$(m)} y ganaste un amigo.`, 'bueno'); } else { mod({ estres: 10 }); log(`${n} no lavaba nunca los platos. Ahorraste ${fmt$(m)}, pero a qué precio.`, 'malo'); } }),
    op('Prefiero vivir solo', () => mod({ felicidad: 1 })),
  ]); } },
  { id: 'c_maratón', edad: [18, 60], p: 0.03, fn: p => _m('🏃', 'Maratón de la ciudad', `Se abren las inscripciones para la maratón de ${ciudad()}.`, [
    op('Correr los 42 km', () => { if (R.chance(p.st.salud / 120)) { mod({ salud: 4, felicidad: 10 }); log('🏅 ¡Terminaste la maratón! Lloraste al cruzar la meta.', 'bueno'); Album.foto('🏅', 'Terminaste la maratón', null, 'feliz'); } else { mod({ salud: -4, felicidad: -3 }); log('Te retiraste en el kilómetro 28 con calambres.', 'malo'); } }),
    op('Correr los 10 km', () => { mod({ salud: 2, felicidad: 5 }); log('Corriste los 10 km de la maratón.', 'bueno'); }),
    op('Animar desde la vereda', () => mod({ felicidad: 1 })),
  ]) },
  { id: 'c_billetera', edad: [10, 90], p: 0.04, fn: p => { const m = _plata(R.int(50, 600)); _m('👛', 'Una billetera en la calle', `Encontraste una billetera con ${fmt$(m)} y un documento de identidad.`, [
    op('Devolverla a su dueño', () => { mod({ karma: 6, felicidad: 4 }); if (R.chance(0.35)) { const r = Math.round(m * 0.3); p.dinero += r; log(`👛 Devolviste la billetera y su dueña te dio ${fmt$(r)} de recompensa.`, 'bueno'); } else log('👛 Devolviste la billetera intacta. Su dueño casi llora.', 'bueno'); }),
    op('Quedarme con el dinero', () => { p.dinero += m; mod({ karma: -6 }); log(`Te quedaste con los ${fmt$(m)} de la billetera.`, 'malo'); }),
    op('Dejarla en la comisaría', () => { mod({ karma: 4 }); log('Dejaste la billetera en la comisaría.'); }),
  ]); } },
  { id: 'c_cocina', edad: [18, 80], p: 0.04, fn: p => _m('🔥', 'Desastre en la cocina', 'Intentabas una receta nueva y la sartén empezó a echar humo.', [
    op('Tapar la sartén', () => { mod({ inteligencia: 1 }); Habilidades.ganar('cocina', 20, true); log('Tapaste la sartén a tiempo. La cena, carbonizada; la cocina, a salvo.'); }),
    op('Echarle agua', () => { mod({ salud: -6, estres: 8 }); log('Le echaste agua al aceite hirviendo. Una llamarada te quemó las cejas.', 'malo'); }),
    op('Pedir delivery', () => { p.dinero -= _plata(25); mod({ felicidad: 2 }); log('Pediste comida a domicilio. Mañana lo intentas de nuevo.'); }),
  ]) },
  { id: 'c_cripto', edad: [18, 60], p: 0.03, cond: () => S.anio >= 2012, fn: p => { const m = _plata(1000); _m('🪙', 'Una moneda digital nueva', `Un amigo te jura que la moneda "${R.pick(['PapaCoin', 'MoonToken', 'LlamaCash', 'CuyCoin', 'GatoDorado'])}" se va a multiplicar por cien.`, [
    op(`Invertir ${fmt$(m)}`, () => { if (p.dinero < m) return toast('No te alcanza.'); p.dinero -= m; const r = R.chance(0.08) ? m * R.int(20, 80) : R.chance(0.25) ? m * 2 : 0; p.dinero += r; if (r > m) log(`🚀 ¡La moneda explotó! Tus ${fmt$(m)} ahora valen ${fmt$(r)}.`, 'raro'); else if (r) log(`Duplicaste tu inversión: ${fmt$(r)}.`, 'bueno'); else log(`La moneda se desplomó a cero. Perdiste ${fmt$(m)}.`, 'malo'); }),
    op('Ni loco', () => log('Ignoraste la "inversión segura" de tu amigo.')),
  ]); } },
  { id: 'c_concierto', edad: [15, 60], p: 0.05, fn: p => { const b = R.pick(['tu banda favorita', 'una leyenda del rock', 'la cantante del momento', 'una orquesta sinfónica', 'un DJ famoso']); const m = _plata(R.int(60, 250)); _m('🎤', 'Concierto en la ciudad', `Viene ${b} a ${ciudad()}. Las entradas cuestan ${fmt$(m)}.`, [
    op('Comprar entrada', () => { if (p.dinero < m && p.edad >= 18) return toast('No te alcanza.'); if (p.edad >= 18) p.dinero -= m; mod({ felicidad: 10, estres: -6 }); log(`🎤 Fuiste al concierto de ${b}. Saliste sin voz.`, 'bueno'); if (R.chance(0.1)) { log('¡Te tocó la púa que lanzaron al público!', 'raro'); Album.foto('🎤', `Concierto de ${b}`, null, 'feliz'); } }),
    op('Verlo en video', () => mod({ felicidad: 1 })),
  ]); } },
  { id: 'c_mudanzaVecino', edad: [18, 80], p: 0.04, fn: p => { const n = _alguien(); _m('📦', 'Vecino nuevo', `${n} se acaba de mudar a tu edificio y carga cajas sin ayuda.`, [
    op('Ayudar con las cajas', () => { mod({ karma: 3, salud: -1, felicidad: 2 }); log(`📦 Ayudaste a ${n} con la mudanza. Te invitó una pizza.`, 'bueno'); }),
    op('Saludar desde lejos', () => {}),
  ]); } },
  { id: 'c_entrevista', edad: [20, 55], p: 0.04, cond: () => !!S.p.trabajo, fn: p => _m('📞', 'Llamada de un cazatalentos', 'Una empresa de la competencia quiere entrevistarte.', [
    op('Ir a la entrevista', () => { if (R.chance(0.4 + p.st.inteligencia / 300)) { const m = _plata(R.int(2000, 8000)); p.dinero += m; mod({ felicidad: 6 }); log(`📞 Usaste la oferta para negociar: tu empresa te dio un bono de ${fmt$(m)} para que no te fueras.`, 'bueno'); } else log('La entrevista no salió bien. Al menos practicaste.'); }),
    op('Soy fiel a mi empresa', () => mod({ karma: 1 })),
  ]) },
  { id: 'c_jefeCumple', edad: [20, 65], p: 0.04, cond: () => !!S.p.trabajo, fn: p => _m('🎂', 'El cumpleaños del jefe', 'En la oficina están juntando dinero para el regalo del jefe.', [
    op('Poner más que nadie', () => { p.dinero -= _plata(80); if (R.chance(0.3)) { mod({ felicidad: 3 }); log('Tu jefe notó tu generosidad y te sonrió en la reunión.'); } else log('Pusiste mucho dinero para un regalo que nadie supo quién pagó.'); }),
    op('Poner lo justo', () => p.dinero -= _plata(15)),
    op('Hacerme el distraído', () => { mod({ karma: -1 }); log('"Olvidaste" poner para el regalo del jefe.'); }),
  ]) },
  { id: 'c_reunionEx', edad: [25, 70], p: 0.03, fn: p => _m('🏫', 'Reunión de exalumnos', `Se cumplen ${R.pick([10, 15, 20, 25])} años de tu promoción y organizan una reunión.`, [
    op('Ir y presumir', () => { if (patrimonio() > 100000 * eco() || p.st.fama > 40) { mod({ felicidad: 8 }); log('🏫 En la reunión de exalumnos todos querían hablar contigo.', 'bueno'); } else { mod({ felicidad: -3 }); log('En la reunión, el que te molestaba en el colegio ahora es millonario.', 'malo'); } }),
    op('Ir y reírme de los viejos tiempos', () => { mod({ felicidad: 6, estres: -4 }); log('Te reíste hasta llorar recordando el colegio.', 'bueno'); }),
    op('No ir', () => {}),
  ]) },

  /* ---------- Adultez (30–60) ---------- */
  { id: 'c_crisisMedia', edad: [40, 52], p: 0.05, once: true, fn: p => _m('🏍️', 'Crisis de la mediana edad', 'Te miras al espejo y sientes que la vida se te está pasando.', [
    op('Comprarme una moto', () => { const m = _plata(9000); if (p.dinero < m) return toast('No te alcanza.'); p.dinero -= m; mod({ felicidad: 10 }); p.bienes.push({ id: uid(), tipo: 'auto', n: 'Moto de la crisis', ic: '🏍️', valor: Math.round(m * 0.7), compra: m }); log('🏍️ Te compraste una moto. Te sientes de veinte años.', 'bueno'); }),
    op('Aprender algo nuevo', () => { mod({ inteligencia: 3, felicidad: 6 }); log('Te inscribiste en clases de algo que siempre quisiste aprender.', 'bueno'); }),
    op('Hacerme un tatuaje', () => { mod({ felicidad: 5, apariencia: R.chance(0.5) ? 2 : -2 }); log(`Te hiciste un tatuaje de ${R.pick(['un lobo', 'una rosa', 'la fecha de nacimiento de tus hijos', 'una frase en latín', 'un dragón'])}.`); }),
    op('Aceptar la vida como es', () => mod({ estres: -5, felicidad: 2 })),
  ]) },
  { id: 'c_reunionPadres', edad: [30, 55], p: 0.05, cond: () => hijos().some(h => h.edad >= 6 && h.edad < 18), fn: p => { const h = R.pick(hijos().filter(h => h.edad >= 6 && h.edad < 18)); _m('🏫', 'Reunión de padres', `La profesora de ${h.nombre} pidió hablar contigo.`, [
    op('Ir y escuchar', () => { if (R.chance(0.6)) { h.cercania = clamp(h.cercania + 6); log(`La profesora dijo que ${h.nombre} es muy talentos${gx(h, 'o', 'a')}. Volviste orgullos${gx(p, 'o', 'a')}.`, 'bueno'); mod({ felicidad: 5 }); } else { mod({ estres: 5 }); log(`${h.nombre} anda distraíd${gx(h, 'o', 'a')} en clase. Tuvieron una charla en casa.`); } }),
    op('Mandar un mensaje de disculpa', () => { h.cercania = clamp(h.cercania - 4); log(`No fuiste a la reunión de padres de ${h.nombre}.`); }),
  ]); } },
  { id: 'c_hijoDibujo', edad: [25, 55], p: 0.05, cond: () => hijos().some(h => h.edad >= 3 && h.edad <= 9), fn: p => { const h = R.pick(hijos().filter(h => h.edad >= 3 && h.edad <= 9)); _m('🖍️', 'Un dibujo para ti', `${h.nombre} te hizo un dibujo: eres tú con una capa de superhéroe.`, [
    op('Pegarlo en la nevera', () => { h.cercania = clamp(h.cercania + 8); mod({ felicidad: 6 }); log(`🖍️ Pegaste en la nevera el dibujo que te hizo ${h.nombre}.`, 'bueno'); Album.foto('🖍️', `El dibujo de ${h.nombre}`, h, 'feliz'); }),
    op('Llevarlo a mi trabajo', () => { h.cercania = clamp(h.cercania + 10); mod({ felicidad: 5 }); log(`Pusiste el dibujo de ${h.nombre} en tu escritorio.`, 'bueno'); }),
  ]); } },
  { id: 'c_vecinoRuidoso', edad: [18, 90], p: 0.05, fn: p => _m('🔊', 'El vecino ruidoso', 'Son las 3 de la madrugada y el vecino tiene la música a todo volumen.', [
    op('Tocarle la puerta', () => { if (R.chance(0.6)) { log('Tu vecino se disculpó y bajó la música.'); mod({ estres: -2 }); } else { mod({ estres: 8 }); log('Tu vecino te cerró la puerta en la cara y subió el volumen.', 'malo'); } }),
    op('Llamar a la policía', () => { mod({ estres: 2 }); log('Llamaste a la policía. El vecino ya no te saluda.'); }),
    op('Unirme a la fiesta', () => { mod({ felicidad: 6, salud: -2 }); log('🪩 Fuiste a quejarte y terminaste bailando hasta el amanecer.', 'raro'); }),
    op('Ponerme tapones', () => mod({ estres: 3 })),
  ]) },
  { id: 'c_herenciaRara', edad: [25, 80], p: 0.015, once: true, fn: p => { const o = R.pick([['un loro que habla tres idiomas', '🦜'], ['una colección de 400 cucharitas', '🥄'], ['un piano de cola desafinado', '🎹'], ['un mapa antiguo con una X', '🗺️'], ['un auto clásico sin motor', '🚗']]); _m('📜', 'Una herencia inesperada', `Un tío lejano que no conocías te dejó en su testamento ${o[0]}.`, [
    op('Quedármelo', () => { mod({ felicidad: 5 }); log(`${o[1]} Heredaste ${o[0]} de un tío lejano.`, 'raro'); }),
    op('Venderlo', () => { const m = _plata(R.int(200, 9000)); p.dinero += m; log(`Vendiste ${o[0]} por ${fmt$(m)}.`); }),
  ]); } },
  { id: 'c_estafa', edad: [20, 90], p: 0.04, fn: p => _m('📧', 'Un mensaje urgente', `"Su cuenta bancaria será bloqueada. Confirme sus datos aquí". El mensaje parece de tu banco.${Lecciones.aviso('estafa')}`, [
    ...Lecciones.opcion('estafa'),
    op('Poner mis datos', () => { const m = Math.min(Math.max(0, p.dinero), _plata(R.int(300, 4000))); p.dinero -= m; mod({ estres: 10 }); Lecciones.aprender('estafa', m); log(`🎣 Era una estafa. Te vaciaron ${fmt$(m)} de la cuenta.`, 'malo'); }),
    op('Llamar al banco', () => { mod({ inteligencia: 1 }); log('Llamaste al banco: era una estafa. Bien hecho.', 'bueno'); }),
    op('Borrarlo', () => {}),
  ]) },
  { id: 'c_reencuentro', edad: [30, 80], p: 0.03, fn: p => { const n = _alguien(); _m('☕', 'Un viejo amigo', `En una cafetería te encuentras con ${n}, tu mejor amigo de la infancia.`, [
    op('Tomarnos un café', () => { mod({ felicidad: 8, estres: -4 }); log(`☕ Te reencontraste con ${n} después de años. Hablaron tres horas.`, 'bueno'); }),
    op('Saludar rápido', () => mod({ felicidad: 1 })),
  ]); } },
  { id: 'c_apagon', edad: [5, 90], p: 0.03, fn: p => _m('🕯️', 'Apagón en toda la ciudad', `Un apagón deja a oscuras a todo ${ciudad()} durante una noche.`, [
    op('Contar historias a la luz de las velas', () => { mod({ felicidad: 5 }); personas('padre', 'madre', 'hijo', 'pareja', 'conyuge').forEach(x => x.cercania = clamp(x.cercania + 3)); log('🕯️ El apagón terminó siendo una noche especial en familia.', 'bueno'); }),
    op('Mirar las estrellas', () => { mod({ felicidad: 4, estres: -4 }); log('Sin luces en la ciudad, viste la Vía Láctea por primera vez.', 'bueno'); }),
    op('Dormir temprano', () => mod({ salud: 1 })),
  ]) },
  { id: 'c_sorteo', edad: [18, 90], p: 0.025, fn: p => { const premio = R.pick([['un viaje al Caribe', '🏝️'], ['un televisor gigante', '📺'], ['un año de café gratis', '☕'], ['una bicicleta eléctrica', '🚲'], ['un auto compacto', '🚗']]); _m('🎟️', '¡Ganaste un sorteo!', `Llenaste un cupón en el supermercado y ganaste ${premio[0]}.`, [
    op('Disfrutar el premio', () => { mod({ felicidad: 8 }); log(`${premio[1]} ¡Ganaste ${premio[0]} en un sorteo del supermercado!`, 'raro'); Album.foto(premio[1], `Ganaste ${premio[0]}`, null, 'feliz'); }),
    op('Regalarlo a alguien que lo necesite', () => { mod({ karma: 8, felicidad: 5 }); log(`Regalaste ${premio[0]} a una familia que lo necesitaba.`, 'bueno'); }),
  ]); } },

  /* ---------- Vejez (60+) ---------- */
  { id: 'c_nietosCuentos', edad: [60, 100], p: 0.06, cond: () => S.p.rel.some(r => r.tipo === 'nieto' && r.vivo && r.edad < 12), fn: p => { const n = R.pick(S.p.rel.filter(r => r.tipo === 'nieto' && r.vivo && r.edad < 12)); _m('📖', 'Cuéntame una historia', `${n.nombre} se sienta en tus rodillas y te pide que le cuentes cómo era el mundo cuando eras joven.`, [
    op('Contarle mi vida', () => { n.cercania = clamp((n.cercania || 50) + 10); mod({ felicidad: 8 }); log(`📖 Le contaste a ${n.nombre} historias de tu juventud. No se durmió hasta el final.`, 'bueno'); Album.foto('📖', `Cuentos con ${n.nombre}`, n, 'feliz'); }),
    op('Inventar una de dragones', () => { n.cercania = clamp((n.cercania || 50) + 8); mod({ felicidad: 6 }); log(`Le inventaste a ${n.nombre} una historia de dragones y piratas.`, 'bueno'); }),
  ]); } },
  { id: 'c_tecnologia', edad: [62, 100], p: 0.06, fn: p => _m('📲', 'La tecnología de hoy', 'Tu nieto te instaló una aplicación nueva y no entiendes nada.', [
    op('Aprender a usarla', () => { if (R.chance(p.st.inteligencia / 100)) { mod({ inteligencia: 2, felicidad: 4 }); log('📲 Aprendiste a usar la aplicación. Ahora mandas stickers a toda la familia.', 'bueno'); } else { mod({ estres: 4 }); log('Llamaste a tu nieto cinco veces para preguntar lo mismo.'); } }),
    op('Prefiero el teléfono fijo', () => log('Decidiste que lo de antes era mejor.')),
  ]) },
  { id: 'c_baile', edad: [60, 95], p: 0.04, fn: p => _m('💃', 'Baile en el centro del adulto mayor', 'Esta noche hay baile de boleros en el centro comunitario.', [
    op('Bailar toda la noche', () => { if (R.chance(p.st.salud / 100)) { mod({ felicidad: 10, salud: 2 }); log('💃 Bailaste boleros hasta la medianoche. Fuiste la estrella de la pista.', 'bueno'); } else { mod({ salud: -4 }); log('Se te trabó la cadera en el segundo bolero.', 'malo'); } }),
    op('Mirar y aplaudir', () => mod({ felicidad: 4 })),
  ]) },
  { id: 'c_jardinVejez', edad: [60, 100], p: 0.05, fn: p => _m('🌹', 'Tu jardín', 'Las rosas que plantaste hace años florecieron como nunca.', [
    op('Cuidarlas cada mañana', () => { mod({ felicidad: 6, estres: -5, salud: 1 }); Habilidades.ganar('jardineria', 30, true); log('🌹 Tus rosas son la envidia de todo el barrio.', 'bueno'); }),
    op('Regalarlas a los vecinos', () => { mod({ karma: 3, felicidad: 5 }); log('Repartiste rosas entre tus vecinos.', 'bueno'); }),
  ]) },
  { id: 'c_memorias', edad: [65, 100], p: 0.03, once: true, fn: p => _m('✍️', 'Escribir tus memorias', 'Tu familia insiste en que escribas tus memorias antes de que se te olviden.', [
    op('Escribirlas', () => { mod({ felicidad: 8, inteligencia: 2 }); Habilidades.ganar('escritura', 60, true); log(`✍️ Escribiste tus memorias: "${R.pick(['Una vida y media', 'Lo que aprendí', 'Mis ' + p.edad + ' años', 'Contra viento y marea', 'Si volviera a nacer'])}".`, 'bueno'); if (p.st.fama > 50 && R.chance(0.5)) { const m = _plata(R.int(20000, 200000)); p.dinero += m; log(`Tus memorias se convirtieron en un éxito de ventas: ${fmt$(m)}.`, 'raro'); } }),
    op('Grabarlas en audio', () => { mod({ felicidad: 6 }); log('Grabaste tus memorias en audio para tus nietos.', 'bueno'); }),
    op('Mejor no', () => {}),
  ]) },
  { id: 'c_ajedrezParque', edad: [55, 100], p: 0.04, fn: p => _m('♟️', 'Ajedrez en el parque', 'Un señor del parque te reta a una partida de ajedrez.', [
    op('Aceptar el reto', () => { if (R.chance(p.st.inteligencia / 110)) { mod({ felicidad: 6, inteligencia: 1 }); log('♟️ Le ganaste al campeón del parque. Ahora te esperan cada tarde.', 'bueno'); } else { mod({ felicidad: 2 }); log('Perdiste, pero ganaste un compañero de ajedrez.'); } }),
    op('Solo mirar', () => {}),
  ]) },
);

/* ---------- Más titulares y chismes ---------- */
TITULARES.push(
  () => `Abre en ${ciudad()} el primer restaurante atendido completamente por robots.`,
  () => 'Un gato se cuela en un partido de fútbol y detiene el juego diez minutos.',
  () => 'Récord mundial: una abuela de 102 años termina una maratón.',
  () => 'Encuentran una ciudad perdida bajo la selva gracias a imágenes satelitales.',
  () => `Festival gastronómico en ${ciudad()} reúne a medio millón de personas.`,
  () => 'Una ballena varada es rescatada por cientos de voluntarios.',
  () => 'Lanzan un videojuego tan esperado que colapsa los servidores en minutos.',
  () => 'Científicos logran que una planta brille en la oscuridad.',
  () => `Inauguran un parque gigante en ${ciudad()} donde antes había un basural.`,
  () => 'Un niño de 9 años descubre un fósil de dinosaurio mientras jugaba.',
  () => 'El precio del café alcanza su máximo histórico.',
  () => 'Un famoso actor confiesa que siempre le tuvo miedo a las palomas.',
  () => `Se forma la cola más larga de la historia de ${ciudad()} por una tienda de donas.`,
  () => 'Astronautas celebran un cumpleaños en el espacio con pastel flotante.',
  () => 'Estudio revela que dormir la siesta mejora la memoria.',
  () => `Un concierto gratuito en la plaza de ${ciudad()} termina con fuegos artificiales.`,
  () => 'Aparece un pingüino perdido a cientos de kilómetros de su colonia.',
  () => 'Una empresa ofrece la semana laboral de 4 días y sus ventas suben.',
  () => 'Encuentran una carta de amor de hace 100 años dentro de una pared.',
  () => `Temporada de lluvias inusual inunda calles de ${ciudad()}.`,
  () => 'La final del campeonato mundial de ajedrez dura 9 horas.',
  () => 'Un perro callejero se cuela en una boda y termina en todas las fotos.',
  () => 'Inventan un paraguas que no se voltea con el viento. Por fin.',
  () => 'Una cantante rompe el récord de reproducciones en un día.',
  () => `La alcaldía de ${ciudad()} anuncia ciclovías en toda la ciudad.`,
  () => 'Un meteorito ilumina el cielo y miles lo graban con el celular.',
  () => 'Una película de bajo presupuesto arrasa en taquilla.',
  () => 'Abre la primera biblioteca submarina del mundo.',
);
CHISMES.push(
  p => `${p.nombre} ${p.apellido} fue captad${gx(p, 'o', 'a')} comiendo un sánguche en la calle como cualquier mortal.`,
  p => `¿Nuevo romance? ${p.nombre} ${p.apellido} salió de un restaurante tomad${gx(p, 'o', 'a')} de la mano.`,
  p => `${p.nombre} ${p.apellido} adoptó a un perrito de un refugio y las redes enloquecieron.`,
  p => `${p.nombre} ${p.apellido} apareció en pijama en el supermercado.`,
  p => `Rumores: ${p.nombre} ${p.apellido} estaría escribiendo un libro sobre su vida.`,
  p => `${p.nombre} ${p.apellido} pagó la cuenta de todo un restaurante, cuentan testigos.`,
  p => `${p.nombre} ${p.apellido} se tropezó en una alfombra roja y lo tomó con humor.`,
  p => `Exclusiva: la rutina de desayuno de ${p.nombre} ${p.apellido} incluye 6 huevos.`,
);

/* ---------- Más mascotas, nombres y barrios ---------- */
MASCOTAS.push(
  { t: 'Pez dorado', ic: '🐠', vida: [3, 8], costo: 15 }, { t: 'Cuy', ic: '🐹', vida: [5, 8], costo: 25 },
  { t: 'Hurón', ic: '🦦', vida: [6, 10], costo: 250 }, { t: 'Iguana', ic: '🦎', vida: [12, 20], costo: 150 },
  { t: 'Erizo', ic: '🦔', vida: [4, 7], costo: 180 }, { t: 'Caballo', ic: '🐎', vida: [25, 30], costo: 4000 },
  { t: 'Alpaca', ic: '🦙', vida: [15, 20], costo: 1500 }, { t: 'Gallina', ic: '🐔', vida: [5, 10], costo: 20 },
);
NOMBRES_MASCOTA.push('Pancho', 'Mora', 'Thor', 'Frida', 'Chocolate', 'Copito', 'Manchas', 'Pirata', 'Gordo', 'Princesa', 'Rayo', 'Bigotes', 'Nube', 'Tango', 'Oreo', 'Pipo', 'Mango', 'Galleta', 'Zeus', 'Kiwi');
NOMBRES.M.push('Thiago', 'Bruno', 'Facundo', 'Álvaro', 'Ignacio', 'Gael', 'Valentín', 'Dante', 'Bautista', 'Ian', 'Felipe', 'Renato', 'Marco', 'Leonel', 'Esteban');
NOMBRES.F.push('Emilia', 'Zoe', 'Abril', 'Catalina', 'Alma', 'Mía', 'Luana', 'Olivia', 'Amanda', 'Jimena', 'Agustina', 'Florencia', 'Constanza', 'Maite', 'Bianca');
APELLIDOS.push('Quispe', 'Mamani', 'Huamán', 'Rojas', 'Vargas', 'Castillo', 'Paredes', 'Salazar', 'Cárdenas', 'Mendoza', 'Ríos', 'Valdivia', 'Aguilar', 'Herrera', 'Medina');
NOMBRES_BARRIO.push('El Mirador', 'Los Pinos', 'Villa Esperanza', 'La Alameda', 'Monte Verde', 'Las Palmeras', 'El Sol', 'Los Jazmines', 'Bella Vista', 'Santa Rosa');
PROFESIONES_NPC.push('Diseñador', 'Bombero', 'Panadero', 'Veterinario', 'Chef', 'Piloto', 'Electricista', 'Fotógrafo', 'Psicólogo', 'Taxista', 'Arquitecto', 'Periodista');

/* ---------- Pasatiempos: actividades variadas con su propio sabor ---------- */
COSTO_TIEMPO.hob_ = 1;
const PASATIEMPOS = [
  { k: 'pintar', ic: '🎨', t: 'Pintar un cuadro', s: '+felicidad, pintura', edad: 8, fn: p => { Habilidades.ganar('pintura', 35, true); mod({ felicidad: 4, estres: -3 }); log(`🎨 Pintaste ${R.pick(['un atardecer', 'un retrato de tu familia', 'un gato con sombrero', 'algo abstracto que nadie entiende', 'el paisaje de tu ventana'])}.`); } },
  { k: 'jardin', ic: '🪴', t: 'Cuidar plantas', s: '−estrés, jardinería', edad: 8, fn: p => { Habilidades.ganar('jardineria', 35, true); mod({ estres: -5, felicidad: 2 }); log(`🪴 Cuidaste tus ${R.pick(['tomates', 'cactus', 'orquídeas', 'suculentas', 'helechos'])}.`); } },
  { k: 'video', ic: '🎮', t: 'Jugar videojuegos', s: '+felicidad, −salud', edad: 6, fn: p => { mod({ felicidad: 5, salud: -1, estres: -3 }); log(R.chance(0.15) ? '🎮 ¡Pasaste el jefe final que te tenía atascad' + gx(p, 'o', 'a') + ' hace meses!' : '🎮 Jugaste videojuegos toda la tarde.', R.chance(0.15) ? 'bueno' : ''); } },
  { k: 'ajedrez', ic: '♟️', t: 'Jugar ajedrez en línea', s: '+inteligencia', edad: 7, fn: p => { mod({ inteligencia: R.int(1, 2) }); log(R.chance(p.st.inteligencia / 150) ? '♟️ Le ganaste a un maestro internacional en línea.' : '♟️ Jugaste partidas de ajedrez en línea.'); } },
  { k: 'pesca', ic: '🎣', t: 'Ir de pesca', s: '−estrés', edad: 8, fn: p => { mod({ estres: -6, felicidad: 3 }); const pez = R.pick(['una trucha enorme', 'una bota vieja', 'nada en absoluto', 'un pez diminuto que soltaste', 'un pejerrey']); log(`🎣 Fuiste de pesca y sacaste ${pez}.`); } },
  { k: 'karaoke', ic: '🎤', t: 'Noche de karaoke', s: '+felicidad, música', edad: 14, fn: p => { Habilidades.ganar('musica', 20, true); mod({ felicidad: 6 }); log(`🎤 Cantaste "${R.pick(['un bolero', 'una balada de los 80', 'reguetón', 'una ranchera', 'rock en español'])}" en el karaoke${R.chance(0.2) ? ' y te ovacionaron' : ''}.`); } },
  { k: 'escalada', ic: '🧗', t: 'Escalada', s: '+salud, riesgo', edad: 12, fn: p => { if (R.chance(0.06)) { mod({ salud: -10 }); log('🧗 Te resbalaste escalando y te torciste el tobillo.', 'malo'); } else { mod({ salud: 3, felicidad: 4 }); log('🧗 Llegaste a la cima del muro de escalada.', 'bueno'); } } },
  { k: 'yoga', ic: '🧘‍♀️', t: 'Yoga', s: '−estrés, +salud', edad: 12, fn: p => { mod({ estres: -5, salud: 2 }); log('🧘‍♀️ Hiciste una sesión de yoga. Ya casi tocas la punta de los pies.'); } },
  { k: 'leer', ic: '📖', t: 'Leer una novela', s: '+inteligencia, escritura', edad: 8, fn: p => { Habilidades.ganar('escritura', 15, true); mod({ inteligencia: 1, felicidad: 2 }); log(`📖 Leíste ${R.pick(['una novela de misterio', 'un clásico de la literatura', 'una saga de fantasía', 'una biografía', 'una novela romántica'])}.`); } },
  { k: 'baile', ic: '💃', t: 'Clases de baile', s: '+salud, +apariencia', edad: 10, fn: p => { mod({ salud: 2, apariencia: 1, felicidad: 3 }); log(`💃 Fuiste a clases de ${R.pick(['salsa', 'marinera', 'tango', 'bachata', 'hip hop', 'ballet'])}.`); } },
  { k: 'foto', ic: '📷', t: 'Salir a tomar fotos', s: '+felicidad', edad: 12, fn: p => { mod({ felicidad: 3 }); if (R.chance(0.12)) { mod({ fama: 2 }); log('📷 Una de tus fotos se hizo popular en internet.', 'raro'); } else log('📷 Recorriste la ciudad tomando fotos.'); } },
  { k: 'cocinar', ic: '🍳', t: 'Cocinar algo especial', s: 'cocina, +felicidad', edad: 12, fn: p => { Habilidades.ganar('cocina', 30, true); mod({ felicidad: 3 }); log(`🍳 Cocinaste ${R.pick(['un ceviche', 'una lasaña', 'pan casero', 'un pastel de chocolate', 'sushi casero', 'lomo saltado'])}${Habilidades.nivel('cocina') >= 5 ? '. Quedó de restaurante.' : '. Comestible, al menos.'}`); } },
  { k: 'puzzle', ic: '🧩', t: 'Armar un rompecabezas', s: '+inteligencia, −estrés', edad: 6, fn: p => { mod({ inteligencia: 1, estres: -3 }); log(`🧩 Armaste un rompecabezas de ${R.pick([500, 1000, 2000, 5000])} piezas.`); } },
  { k: 'astronomia', ic: '🔭', t: 'Mirar las estrellas', s: '+inteligencia, +felicidad', edad: 8, fn: p => { mod({ inteligencia: 1, felicidad: 3 }); log(R.chance(0.08) ? '🔭 Viste algo moverse de forma extraña entre las estrellas…' : `🔭 Observaste ${R.pick(['los anillos de Saturno', 'la Luna', 'Júpiter y sus lunas', 'una nebulosa', 'la Cruz del Sur'])}.`, R.chance(0.08) ? 'raro' : ''); } },
  { k: 'tejer', ic: '🧶', t: 'Tejer', s: '−estrés', edad: 10, fn: p => { mod({ estres: -4, felicidad: 2 }); log(`🧶 Tejiste ${R.pick(['una bufanda', 'unos guantes', 'un gorro', 'una manta', 'un suéter para tu mascota'])}.`); } },
  { k: 'senderismo', ic: '🥾', t: 'Senderismo', s: '+salud, −estrés', edad: 10, fn: p => { mod({ salud: 3, estres: -5, felicidad: 3 }); log(`🥾 Hiciste una caminata hasta ${R.pick(['una laguna escondida', 'la cima de un cerro', 'una cascada', 'unas ruinas antiguas', 'un mirador'])}.`, 'bueno'); } },
];
const Pasatiempos = {
  abrir() {
    Panel.abrir('Pasatiempos', () => {
      const p = S.p;
      return [{ info: 'Pequeños placeres que llenan la vida. Puedes hacer cada uno hasta 2 veces al año.' },
        ...PASATIEMPOS.filter(h => p.edad >= h.edad).map(h => ({ ic: h.ic, t: h.t, s: `${h.s} · ${usosRestantes('hob_' + h.k, 2)} restantes`, fn: () => { if (!usar('hob_' + h.k, 2)) return; h.fn(p); } }))];
    });
  },
};
