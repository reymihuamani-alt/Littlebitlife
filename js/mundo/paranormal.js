/* =========================================================
   PARANORMAL: casas embrujadas, OVNIs, un hallazgo que no es
   de este mundo, noches de miedo, parálisis del sueño y los
   miedos de la infancia.
   Vida realista: todo es ambiguo y a veces tiene explicación.
   Modo absurdo: los fantasmas y los alienígenas son reales.
   ========================================================= */
const Paranormal = {
  real() { return typeof Absurdo !== 'undefined' && Absurdo.activo(); },
  anual() {
    const p = S.p;
    if (!Terror.activo() || p.carcel || !p.vivo) return;
    p.para = p.para || {};
    const enCurso = (p.hilos || []).some(h => h.id.startsWith('terror_'));
    // La niña fantasma a veces te protege
    if (p.para.fantasma && R.chance(0.08)) { mod({ salud: 4 }); log('👻 Las luces parpadearon justo antes de que salieras… y ese día evitaste un accidente. Gracias, pequeña.', 'raro'); }
    // El hallazgo rarísimo (menos del 0,5% de las vidas)
    if (p.edad >= 12 && !p.para.artefacto && R.chance(0.00008)) return this.artefacto();
    if (p.edad >= 4 && p.edad <= 11 && R.chance(0.06)) return this.miedoNino();
    if (p.edad < 13) return;
    if (!enCurso && !p.para.casa && p.vivienda !== 'calle' && R.chance(0.018)) return HISTORIAS.terror_casa1({}, p);
    if (!enCurso && (p.para.ovni || 0) < 2 && R.chance(0.014)) return HISTORIAS.terror_ovni1({}, p);
    if (p.edad >= 16 && R.chance(0.015 + (p.st.estres > 70 ? 0.03 : 0))) return this.paralisis();
    if (R.chance(0.04)) return this.noche();
  },

  /* ---------- Miedos de la infancia (sin sustos) ---------- */
  miedoNino() {
    const p = S.p, padre = R.pick(personas('padre', 'madre').filter(x => x.vivo)) || null;
    const m = R.pick([
      ['🚪', 'El armario', ['Es de noche. La puerta del armario está entreabierta.', 'Juras que antes estaba cerrada.', 'Algo se mueve entre la ropa…']],
      ['🛏️', 'Debajo de la cama', ['No puedes dormir.', 'Debajo de la cama se oye un rasguño suave.', 'Rasc… rasc… rasc…']],
      ['🪆', 'La muñeca', ['La muñeca de la repisa te está mirando.', 'Ayer miraba hacia la ventana.']],
      ['⛈️', 'La tormenta', ['Un trueno sacude la casa y se va la luz.', 'En el pasillo, una sombra cruza frente a la ventana.']],
    ]);
    Terror.mostrar({ ic: m[0], titulo: m[1], lineas: m[2], ambiente: 'nino', opciones: [
      op(padre ? `😭 Llamar a ${etiquetaRel(padre).toLowerCase()}` : '😭 Gritar pidiendo ayuda', () => { if (padre) padre.cercania = clamp(padre.cercania + 4); mod({ felicidad: 2 }); log(`${m[0]} Te dio miedo ${m[1].toLowerCase()} y ${padre ? `${padre.nombre} vino a abrazarte hasta que te dormiste` : 'nadie vino'}.`); }),
      op('🔦 Mirar con la linterna', () => { mod({ felicidad: 4 }); log(`${m[0]} Te armaste de valor y miraste: ${R.pick(['era tu gato', 'era solo una chaqueta colgada', 'no había nada… creo', 'era tu hermano escondido para asustarte'])}.`, 'bueno'); }),
      op('🙈 Taparte con la sábana hasta la cabeza', () => { mod({ estres: 2 }); log(`${m[0]} Pasaste la noche escondid${gx(p, 'o', 'a')} bajo la sábana.`); }),
    ] });
  },

  /* ---------- Noches de miedo ---------- */
  noche() {
    const p = S.p, amigo = R.pick(p.rel.filter(r => r.tipo === 'amigo' && r.vivo)) || null, real = this.real();
    const conAmigo = amigo ? ` con ${amigo.nombre}` : ' con unos amigos';
    const ops = [];
    if (p.edad <= 30) ops.push(() => Terror.mostrar({ ic: '🏕️', titulo: 'Campamento en el bosque', susto: 'sombra', lineas: [`Acampas${conAmigo}. La fogata se apaga sola.`, 'Entre los árboles, algo camina en círculos alrededor de la carpa.', 'Las pisadas se detienen justo detrás de ti…'], opciones: [
      op('🔦 Salir a ver', () => { if (real && R.chance(0.3)) { mod({ estres: 12, felicidad: -4 }); log('🏕️ Viste una figura altísima entre los árboles. Nadie te cree.', 'malo'); } else { mod({ felicidad: 5 }); log(`🏕️ Era ${R.pick(['un venado', 'un perro perdido', `${amigo ? amigo.nombre : 'un amigo'} haciéndote una broma`])}. Se rieron toda la noche.`, 'bueno'); } }),
      op('🚗 Huir al auto', () => { mod({ estres: 6 }); log('🏕️ Huyeron del bosque a medianoche. Nunca volvieron.'); }),
    ] }));
    if (p.edad <= 25) ops.push(() => Terror.mostrar({ ic: '🔮', titulo: 'La ouija', susto: 'sombra', lineas: [`Juegas a la ouija${conAmigo}.`, 'El vaso empieza a moverse solo.', 'Escribe tu nombre… y luego: D-E-T-R-Á-S'], opciones: [
      op('👀 Darte la vuelta', () => { mod({ estres: 8 }); if (real && R.chance(0.35)) { p.para.maldito = true; log('🔮 Detrás de ti no había nadie… pero desde esa noche las puertas se abren solas.', 'malo'); } else log(`🔮 ${amigo ? amigo.nombre : 'Alguien'} confesó que movía el vaso. Igual no dormiste.`); }),
      op('✋ Soltar el vaso y salir corriendo', () => { mod({ estres: 4 }); log('🔮 Soltaste el vaso y saliste corriendo. Dicen que eso es lo peor que se puede hacer…'); }),
    ] }));
    if (p.edad <= 28) ops.push(() => Terror.mostrar({ ic: '⚰️', titulo: 'El cementerio', susto: 'sombra', lineas: ['Apostaste que pasarías la noche en el cementerio.', 'A las 3 de la mañana, una tumba que estaba abierta… ahora está cerrada.', 'Alguien tararea una canción de cuna muy cerca.'], opciones: [
      op('💪 Aguantar hasta el amanecer', () => { mod({ felicidad: 6, estres: 6 }); if (amigo) amigo.cercania = clamp(amigo.cercania + 8); const g = Math.round(100 * eco()); p.dinero += g; log(`⚰️ Aguantaste toda la noche y ganaste la apuesta (${fmt$(g)}). ${real ? 'Pero la canción se te quedó en la cabeza durante semanas.' : 'Era el cuidador, que escuchaba la radio.'}`, 'bueno'); }),
      op('🏃 Salir corriendo', () => { mod({ felicidad: -3 }); log('⚰️ Saliste corriendo del cementerio. Perdiste la apuesta y tu dignidad.'); }),
    ] }));
    if (p.edad >= 16) ops.push(() => Terror.mostrar({ ic: '📞', titulo: 'Llamada a las 3:33', susto: real ? 'sombra' : null, lineas: ['Tu teléfono suena a las 3:33 de la madrugada. Número desconocido.', 'Contestas. Solo se oye una respiración.', 'Luego una voz igual a la tuya dice: "No abras la puerta".', 'Alguien toca la puerta.'], opciones: [
      op('🚪 Abrir', () => { mod({ estres: 10 }); log(`📞 Abriste la puerta… ${real ? 'y no había nadie. Solo huellas mojadas que entraban a tu casa.' : 'era un vecino borracho que se equivocó de piso.'}`, real ? 'malo' : ''); }),
      op('📵 No abrir y llamar a la policía', () => { mod({ estres: 5 }); log(`📞 La policía no encontró a nadie. ${real ? 'Pero la llamada no aparece en tu registro.' : 'Dijeron que era una broma telefónica de moda.'}`); }),
    ] }));
    ops.push(() => Terror.mostrar({ ic: '🪆', titulo: 'La muñeca de la abuela', susto: 'sombra', lineas: ['Heredaste una vieja muñeca de porcelana de tu abuela.', 'Cada mañana aparece en un lugar distinto de la casa.', 'Hoy despertaste y estaba en tu almohada, mirándote.'], opciones: [
      op('🔥 Quemarla', () => { mod({ estres: -3 }); log(`🪆 Quemaste la muñeca. ${real ? 'Esa noche escuchaste llorar a una niña en el jardín.' : 'Al fin duermes tranquil' + gx(p, 'o', 'a') + '.'}`); }),
      op('🏛️ Venderla a un coleccionista', () => { const g = Math.round(R.int(200, 3000) * eco()); p.dinero += g; log(`🪆 Vendiste la muñeca por ${fmt$(g)}. ${real ? 'El coleccionista te la devolvió una semana después, sin decir nada.' : ''}`); }),
      op('🤷 Guardarla en un cajón con llave', () => log('🪆 Guardaste la muñeca con llave. A veces se oye algo dentro del cajón.')),
    ] }));
    R.pick(ops)();
  },

  /* ---------- Parálisis del sueño ---------- */
  paralisis() {
    const p = S.p;
    Terror.mostrar({ ic: '😴', titulo: 'No puedes moverte', susto: 'sombra', lineas: ['Despiertas en mitad de la noche. No puedes mover ni un dedo.', 'Al pie de la cama hay una sombra más negra que la oscuridad.', 'Se acerca. Sientes su peso sobre tu pecho.'], opciones: [
      op('🙏 Intentar mover un dedo del pie', () => { mod({ estres: 6 }); log(`😴 Lograste despertar del todo. ${this.real() && R.chance(0.3) ? 'En la sábana quedó la marca de algo que estuvo sentado ahí.' : 'Tu médico te explicó que fue parálisis del sueño: le pasa a mucha gente con estrés.'}`); }),
      op('😱 Gritar con todas tus fuerzas', () => { mod({ estres: 8 }); const pa = pareja(); log(`😴 Gritaste sin voz hasta que todo terminó.${pa ? ` ${pa.nombre} despertó asustad${gx(pa, 'o', 'a')} y te abrazó.` : ''}`); }),
    ] });
  },

  /* ---------- El hallazgo que no es de este mundo ---------- */
  artefacto() {
    const p = S.p; p.para.artefacto = 1; p.contacto = true;
    const donde = R.pick(['en un campo después de una noche de luces extrañas', 'enterrado en la playa', 'entre las piedras de un cerro', 'en el fondo de un lago casi seco']);
    Terror.mostrar({ ic: '💠', titulo: 'Algo que no es de este mundo', susto: null, ambiente: 'ovni', lineas: [`Encuentras algo ${donde}.`, 'Es un fragmento metálico, liviano como el papel, frío al tacto.', 'Brilla con un azul que no existe en ninguna pantalla.', 'Al tocarlo, sientes que alguien, muy lejos, te mira.'], opciones: [
      op('🏛️ Entregarlo al gobierno', () => { const g = Math.round(50000 * Math.max(eco(), 0.4)); p.dinero += g; mod({ estres: 4 }); log(`💠 Entregaste el fragmento. Te pagaron ${fmt$(g)} y te hicieron firmar un acuerdo de silencio. Oficialmente, nunca existió.`, 'raro'); }),
      op('🕶️ Venderlo en el mercado negro', () => { const g = Math.round(R.int(400000, 2000000) * Math.max(eco(), 0.4)); p.dinero += g; log(`💠 Vendiste el fragmento a un comprador anónimo por ${fmt$(g)}.`, 'raro'); Historias.sembrar('terror_negro', {}, R.int(1, 3)); }),
      op('🖼️ Donarlo a un museo', () => { mod({ fama: 20, karma: 8, felicidad: 8 }); log('💠 Donaste el fragmento a un museo. Científicos de todo el mundo vienen a verlo y tu nombre sale en los libros.', 'raro'); Noticias.emitir(`${p.nombre} ${p.apellido} dona al museo un fragmento metálico de origen desconocido. La ciencia no tiene explicación.`); }),
      op('🤫 Esconderlo en casa', () => { p.para.escondido = true; log('💠 Escondiste el fragmento. De noche, la habitación se ilumina de azul.', 'raro'); Historias.sembrar('terror_artefacto2', {}, R.int(1, 3)); }),
    ] });
    Album.foto('💠', 'El hallazgo', null, 'neutral');
  },
};

Object.assign(HISTORIAS, {
  /* ---------- La casa embrujada (4 capítulos) ---------- */
  terror_casa1(d, p) {
    p.para.casa = 1;
    const casa = p.vivienda === 'padres' ? 'la casa de tus padres' : 'tu casa';
    Terror.mostrar({ ic: '🏚️', titulo: 'Ruidos en la noche', ambiente: 'casa', lineas: [`${cap(casa)} cruje de noche, como todas las casas.`, 'Pero esto es distinto: pasos lentos en el piso de arriba.', 'Arriba no vive nadie.'], opciones: [
      op('🔦 Subir a investigar', () => { mod({ estres: 5 }); log('🏚️ Subiste con una linterna. No había nadie… pero la ventana estaba abierta y afuera llovía.'); Historias.sembrar('terror_casa2', { casa, valiente: true }, R.int(1, 2)); }),
      op('📱 Dejar el celular grabando', () => { log('🏚️ Dejaste el celular grabando toda la noche.'); Historias.sembrar('terror_casa2', { casa, grabo: true }, R.int(1, 2)); }),
      op('🎧 Ponerte audífonos y dormir', () => { mod({ estres: 2 }); Historias.sembrar('terror_casa2', { casa }, R.int(1, 3)); }),
    ] });
  },
  terror_casa2(d, p) {
    const bebe = hijos().find(h => h.vivo && h.edad < 3);
    const lineas = d.grabo ? ['Revisas el video. A las 3:12 la puerta de tu cuarto se abre sola.', 'Se oye una voz que repite tu nombre.', 'En el último cuadro, algo se asoma por el borde de la cama.'] : bebe ? [`Por el monitor de ${bebe.nombre} se oye una voz.`, 'Una mujer le canta una canción de cuna.', 'En la casa no hay ninguna mujer despierta.'] : ['Las sillas amanecen movidas.', 'Los cuadros aparecen torcidos, todos hacia la misma pared.', 'En el espejo empañado del baño alguien escribió: "SAL".'];
    Terror.mostrar({ ic: '🏚️', titulo: 'Ya no son solo ruidos', ambiente: 'casa', lineas, opciones: [
      op(`✝️ Traer a un sacerdote (${fmt$(300 * eco())})`, () => { p.dinero -= Math.round(300 * eco()); log('✝️ El sacerdote bendijo la casa. Se fue más rápido de lo que llegó.'); Historias.sembrar('terror_casa3', { ...d, ayuda: 'sacerdote' }, R.int(1, 2)); }),
      op(`👻 Contratar cazafantasmas (${fmt$(1500 * eco())})`, () => { p.dinero -= Math.round(1500 * eco()); log('👻 Un equipo de investigadores paranormales instaló cámaras y sensores por toda la casa.'); Historias.sembrar('terror_casa3', { ...d, ayuda: 'cazafantasmas' }, R.int(1, 2)); }),
      op('📚 Investigar la historia de la casa', () => { mod({ inteligencia: 2 }); log('📚 En la hemeroteca descubriste que hace 60 años una familia desapareció en esta casa.'); Historias.sembrar('terror_casa3', { ...d, ayuda: 'historia' }, R.int(1, 2)); }),
      op('🚚 Mudarte ya mismo', () => { p.para.casaFin = 'huyo'; mod({ estres: -5, felicidad: -3 }); if (p.vivienda === 'propia') { const c = p.bienes.find(b => b.id === p.casaId); if (c) { c.valor = Math.round(c.valor * 0.75); log(`🚚 Te mudaste. Tu ${c.n.toLowerCase()} perdió valor: nadie quiere comprar "la casa embrujada".`, 'malo'); } p.vivienda = 'alquiler'; p.casaId = null; } else log('🚚 Te fuiste de esa casa y nunca miraste atrás.'); }),
    ] });
  },
  terror_casa3(d, p) {
    Terror.mostrar({ ic: '🕯️', titulo: 'La noche', susto: 'sombra', ambiente: 'casa', lineas: ['A medianoche se apagan todas las luces de la casa al mismo tiempo.', d.ayuda === 'cazafantasmas' ? 'Los sensores marcan una temperatura de 2 grados en tu habitación.' : d.ayuda === 'historia' ? 'Escuchas a una familia cenando en el comedor vacío.' : 'El crucifijo que dejó el sacerdote cae al suelo, boca abajo.', 'Una respiración helada te roza la nuca.'], opciones: [
      op('🗣️ Hablarle: "¿Qué quieres?"', () => { mod({ estres: 8 }); Historias.sembrar('terror_casa4', { ...d, hablo: true }, 1); }),
      op('🏃 Salir corriendo a la calle', () => { mod({ estres: 10 }); Historias.sembrar('terror_casa4', { ...d, hablo: false }, 1); }),
    ] });
  },
  terror_casa4(d, p) {
    p.para.casaFin = 'resuelto';
    if (!Paranormal.real()) {
      const exp = R.pick([
        ['🧯 Monóxido de carbono', 'Un técnico encontró una fuga de monóxido de carbono en el calentador. Los ruidos, las voces y la sombra… eran alucinaciones por el gas. Estuviste a punto de morir sin saberlo.', () => mod({ salud: -10 })],
        ['🐿️ Una familia de mapaches', 'En el entretecho vivía una familia de mapaches. Los pasos, los rasguños y la "canción" eran ellos.', () => mod({ felicidad: 4 })],
        ['🧓 El vecino', 'Un vecino con llaves viejas de la casa entraba de noche: era el antiguo dueño, que nunca superó haberla perdido.', () => mod({ estres: 4 })],
      ]);
      exp[2]();
      log(`🏚️ El misterio de la casa se resolvió: ${exp[0].slice(3).toLowerCase()}.`, 'raro');
      return Terror.mostrar({ ic: exp[0].split(' ')[0], titulo: 'La explicación', lineas: [exp[1], '…aunque nadie te ha explicado todavía quién escribió "SAL" en el espejo.'], opciones: [op('Respirar por fin', () => {})] });
    }
    Terror.mostrar({ ic: '👻', titulo: 'El fantasma', ambiente: 'casa', lineas: [d.hablo ? 'Una niña de otra época aparece al pie de la escalera.' : 'Desde la calle ves a una niña en la ventana de tu cuarto.', '"Nunca encontraron a mi familia", susurra. "Están bajo el jardín."'], opciones: [
      op('⛏️ Excavar el jardín y avisar a la policía', () => { mod({ karma: 10, fama: 6 }); log('👻 Encontraron los restos de la familia desaparecida. Les dieron sepultura y la niña nunca volvió. La casa está en paz.', 'raro'); Noticias.emitir(`Resuelven un misterio de 60 años: hallan a una familia desaparecida bajo el jardín de una casa en ${Mundo.ciudad().n}.`); }),
      op('🫂 Dejar que se quede', () => { p.para.fantasma = true; mod({ felicidad: 3, estres: 4 }); log('👻 Decidiste convivir con la niña fantasma. A veces te esconde las llaves; a veces te avisa de peligros.', 'raro'); }),
    ] });
  },

  /* ---------- OVNI (3 capítulos) ---------- */
  terror_ovni1(d, p) {
    p.para.ovni = (p.para.ovni || 0) + 1;
    Terror.mostrar({ ic: '🛸', titulo: 'Luces en el cielo', ambiente: 'ovni', lineas: ['Tres luces inmóviles sobre el cerro, en forma de triángulo.', 'De pronto se mueven a una velocidad imposible, sin hacer ruido.', 'Los perros de todo el barrio aúllan al mismo tiempo.'], opciones: [
      op('📱 Grabarlo', () => { p.para.testigo = true; log('🛸 Grabaste las luces. El video dura 47 segundos.'); Historias.sembrar('terror_ovni2', {}, R.int(0, 1)); }),
      op('👁️ Solo mirar', () => { mod({ felicidad: 3 }); log('🛸 Viste luces imposibles en el cielo. Nadie te cree.'); }),
      op('🏠 Entrar a casa y cerrar las cortinas', () => mod({ estres: 3 })),
    ] });
  },
  terror_ovni2(d, p) {
    mod({ fama: 8 });
    Noticias.emitir(`Video viral: un vecino de ${Mundo.ciudad().n} graba luces "imposibles" sobre la ciudad. Expertos debaten.`);
    Terror.mostrar({ ic: '📈', titulo: 'Tu video se hizo viral', ambiente: 'ovni', lineas: ['Millones de reproducciones en un día.', 'La mitad dice que es falso. La otra mitad dice que también los vio.', 'Un usuario anónimo te escribe: "Borra el video. Ya vienen."'], opciones: [
      op('🗑️ Borrarlo', () => { mod({ estres: 4 }); log('🛸 Borraste el video. Igual ya estaba en todas partes.'); Historias.sembrar('terror_ovni3', { borro: true }, R.int(1, 2)); }),
      op('🎤 Dar entrevistas', () => { mod({ fama: 8 }); log('🛸 Diste entrevistas en la tele sobre lo que viste.', 'raro'); Historias.sembrar('terror_ovni3', {}, R.int(1, 2)); }),
    ] });
  },
  terror_ovni3(d, p) {
    const real = Paranormal.real();
    Terror.mostrar({ ic: '🕶️', titulo: 'Hombres de negro', susto: real ? 'alien' : null, ambiente: 'ovni', lineas: ['Dos hombres de traje negro tocan tu puerta. No parpadean.', '"Lo que vio fue un globo meteorológico", dice uno. "¿Verdad?"', real ? 'Esa noche, una luz blanca inunda tu habitación y el tiempo se detiene…' : 'El otro sonríe, pero sus ojos no.'], opciones: [
      op('🤐 "Sí… un globo meteorológico"', () => { mod({ estres: 5 }); log('🕶️ Les diste la razón. Se fueron. A veces ves el mismo auto negro estacionado frente a tu casa.'); if (real) HISTORIAS.terror_abduccion({}, p); }),
      op('📢 "Sé lo que vi"', () => { mod({ estres: 10, fama: 4 }); if (!real && R.chance(0.3)) { log('🕶️ Te auditaron los impuestos al mes siguiente. Coincidencia, seguro.', 'malo'); p.dinero -= Math.round(Math.max(0, p.dinero) * 0.1); } else log('🕶️ Se fueron sin decir nada. Desde entonces tu teléfono hace un clic extraño.'); if (real) HISTORIAS.terror_abduccion({}, p); }),
    ] });
  },
  terror_abduccion(d, p) {
    p.para.abducido = true;
    Terror.mostrar({ ic: '👽', titulo: 'La luz', ambiente: 'ovni', lineas: ['Despiertas en una camilla de metal. No sientes el cuerpo.', 'Figuras grises de ojos enormes te observan sin hablar.', 'Una de ellas toca tu frente. Ves la Tierra desde muy lejos.', 'Despiertas en tu cama. Faltan 6 horas de tu vida.'], opciones: [
      op('🧠 Intentar recordar', () => { mod({ inteligencia: 8, estres: 10 }); log('👽 Recuerdas fragmentos: símbolos, números… y un mensaje que todavía no entiendes.', 'raro'); }),
      op('😶 Olvidarlo para siempre', () => { mod({ estres: -4 }); log('👽 Decidiste no pensar en esa noche nunca más.'); }),
    ] });
  },
  /* ---------- Después del hallazgo ---------- */
  terror_negro(d, p) {
    Terror.mostrar({ ic: '🕶️', titulo: 'Te encontraron', susto: 'sombra', ambiente: 'ovni', lineas: ['Un auto negro te sigue desde hace semanas.', 'Hoy alguien entró a tu casa. No se llevaron nada.', 'Solo dejaron una foto tuya, tomada mientras dormías.'], opciones: [
      op('🧳 Desaparecer un tiempo', () => { const c = Math.round(Math.max(0, p.dinero) * 0.15); p.dinero -= c; mod({ estres: 8 }); log(`🕶️ Te escondiste meses en otra ciudad. Gastaste ${fmt$(c)}, pero te dejaron en paz.`); }),
      op('📰 Contarlo todo a la prensa', () => { mod({ fama: 15, estres: 12 }); log('🕶️ Lo contaste todo. Ahora eres famos' + gx(p, 'o', 'a') + '… y el auto negro sigue ahí.', 'raro'); }),
    ] });
  },
  terror_artefacto2(d, p) {
    const real = Paranormal.real();
    Terror.mostrar({ ic: '💠', titulo: 'El fragmento despierta', ambiente: 'ovni', susto: real ? 'alien' : null, lineas: ['El fragmento escondido empieza a zumbar.', real ? 'Proyecta en la pared un mapa de estrellas… y un punto que se acerca a la Tierra.' : 'Tu salud mejoró de forma inexplicable desde que lo tienes en casa.', real ? 'Escuchas una voz dentro de tu cabeza: "Puedes venir con nosotros".' : 'Un científico jubilado te ofrece estudiarlo en secreto.'], opciones: real ? [
      op('🌌 Irte con ellos para siempre', () => { log('🌌 Una noche, una luz azul se llevó a ' + p.nombre + ' para siempre. Nunca más se supo.', 'raro'); p.para.seFue = true; Vida.morir('irse con ellos a las estrellas'); }),
      op('🌍 Quedarte en la Tierra', () => { mod({ salud: 15, felicidad: 6 }); log('🌍 Elegiste quedarte. El fragmento se apagó, pero desde entonces nunca te enfermas de gravedad.', 'raro'); }),
    ] : [
      op('🔬 Dejar que lo estudie', () => { mod({ inteligencia: 5, salud: 8 }); log('🔬 El científico no encontró ningún elemento conocido. Se llevó el secreto a la tumba.', 'raro'); }),
      op('🤫 Seguir guardándolo', () => mod({ salud: 6 })),
    ] });
  },
});
