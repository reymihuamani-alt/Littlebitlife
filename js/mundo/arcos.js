/* =========================================================
   ARCOS LARGOS: historias de varios capítulos que se viven
   a lo largo de décadas. Cada capítulo depende de lo que
   elegiste en el anterior.
   ========================================================= */
const Arcos = {
  /* Comienza un arco cuando se cumplen sus condiciones (uno a la vez) */
  anual() {
    const p = S.p; p.arcos = p.arcos || {};
    if (p.carcel || (p.hilos || []).some(h => h.id.startsWith('arco_'))) return;
    const libres = [
      ['carta', p.edad >= 14 && p.edad <= 30],
      ['bodega', p.edad >= 24 && p.edad <= 50 && p.dinero > 15000 * eco()],
      ['adn', p.edad >= 25 && p.edad <= 60],
      ['idea', p.edad >= 18 && p.edad <= 40 && p.st.inteligencia >= 55],
    ].filter(([id, ok]) => ok && !p.arcos[id]);
    if (!libres.length || !R.chance(0.06)) return;
    const id = R.pick(libres)[0];
    p.arcos[id] = 1;
    HISTORIAS['arco_' + id + '1']({}, p);
  },
  cap(n, total) { return `<p class="nota">Capítulo ${n} de ${total}</p>`; },
  seguir(id, d, anios) { Historias.sembrar('arco_' + id, d, anios); },
};

Object.assign(HISTORIAS, {
  /* ---------- La carta del abuelo ---------- */
  arco_carta1(d, p) {
    const lugar = R.pick(['un pueblo en la sierra', 'una isla pequeña', 'un valle olvidado', 'una vieja hacienda']);
    Historias.modal('✉️', 'La carta del abuelo', `${Arcos.cap(1, 4)}<p>Ordenando cajas viejas encuentras una carta de tu bisabuelo. Habla de "lo que dejé enterrado en ${lugar}, para quien tenga el valor de buscarlo".</p>`, [
      op('🔎 Investigar en archivos y registros', () => { mod({ inteligencia: 2 }); log('✉️ Empezaste a investigar la carta de tu bisabuelo.'); Arcos.seguir('carta2', { lugar, pistas: 2 }, R.int(2, 4)); }),
      op('📣 Contárselo a toda la familia', () => { log('✉️ Toda la familia habla de la carta del bisabuelo.'); Arcos.seguir('carta2', { lugar, pistas: 1, familia: true }, R.int(2, 4)); }),
      op('🗑️ Debe ser una broma', () => log('Guardaste la carta en un cajón y la olvidaste.')),
    ]);
  },
  arco_carta2(d, p) {
    Historias.modal('🗺️', 'Tras la pista', `${Arcos.cap(2, 4)}<p>${d.pistas > 1 ? 'Tras meses en archivos' : 'Gracias a una tía que recordaba historias'}, descubres que la carta habla de un terreno en ${d.lugar} que nunca se registró.</p>`, [
      op(`✈️ Viajar a ${d.lugar}`, () => { const c = Math.round(800 * eco()); p.dinero -= c; mod({ felicidad: 6 }); log(`🗺️ Viajaste a ${d.lugar} siguiendo la carta.`, 'raro'); Arcos.seguir('carta3', { ...d, viajo: true }, R.int(1, 3)); }),
      op('📨 Contratar a alguien que investigue por ti', () => { const c = Math.round(2500 * eco()); p.dinero -= c; Arcos.seguir('carta3', { ...d, viajo: false }, R.int(2, 4)); }),
    ]);
  },
  arco_carta3(d, p) {
    const primo = Estado.persona({ tipo: 'amigo', edad: p.edad + R.int(-10, 15) });
    Historias.modal('⚖️', 'Los primos lejanos', `${Arcos.cap(3, 4)}<p>${d.viajo ? 'En el pueblo, un anciano te lleva hasta una vieja casa de piedra.' : 'El investigador encontró el terreno.'} Pero aparece <b>${primo.nombre} ${primo.apellido}</b>, un primo lejano que también reclama la herencia${d.familia ? ': se enteró porque se lo contaste a toda la familia' : ''}.</p>`, [
      op('🤝 Compartir lo que se encuentre', () => { mod({ karma: 5 }); primo.cercania = 60; p.rel.push(primo); Memoria.anotar(primo, 'favor', 'Compartiste la herencia del bisabuelo'); Arcos.seguir('carta4', { ...d, parte: 0.5 }, R.int(1, 3)); }),
      op('⚖️ Pelearlo en tribunales', () => { const c = Math.round(6000 * eco()); p.dinero -= c; mod({ estres: 10 }); Arcos.seguir('carta4', { ...d, parte: R.chance(0.55) ? 1 : 0 }, R.int(2, 4)); }),
      op('🏳️ Dejárselo todo', () => { mod({ karma: 3, felicidad: -3 }); log('Le dejaste la herencia del bisabuelo a tu primo lejano.'); }),
    ]);
  },
  arco_carta4(d, p) {
    if (!d.parte) { mod({ felicidad: -10 }); log('⚖️ Perdiste el juicio por la herencia del bisabuelo.', 'malo'); return Historias.modal('⚖️', 'El veredicto', `${Arcos.cap(4, 4)}<p>El juez falló en tu contra. Lo único que te queda es la carta… y una buena historia.</p>`, [op('Así es la vida', () => {})]); }
    const hallazgo = R.peso([[45, ['un cofre con monedas de plata antiguas', 40000]], [35, ['escrituras de un terreno que hoy vale mucho', 150000]], [15, ['joyas familiares y fotos de tus antepasados', 25000]], [5, ['¡lingotes de oro!', 900000]]]);
    const v = Math.round(hallazgo[1] * Math.max(eco(), 0.4) * d.parte);
    p.dinero += v; mod({ felicidad: 15 });
    log(`💰 Encontraste lo que tu bisabuelo dejó: ${hallazgo[0]}. Tu parte: ${fmt$(v)}.`, 'raro');
    Efectos.celebrar('🗝️', '¡El tesoro del bisabuelo!', `${Arcos.cap(4, 4)}<p>Era ${hallazgo[0]}.</p><p>Tu parte: <b>${fmt$(v)}</b>.</p>`);
  },
  /* ---------- La bodega de la esquina ---------- */
  arco_bodega1(d, p) {
    const dueno = Estado.persona({ tipo: 'amigo', edad: R.int(68, 80) }), c = Math.round(18000 * eco());
    Historias.modal('🏪', 'La bodega de la esquina', `${Arcos.cap(1, 4)}<p><b>Don${dueno.genero === 'F' ? 'ña' : ''} ${dueno.nombre}</b>, ${gx(dueno, 'el dueño', 'la dueña')} de la bodega de tu barrio, se jubila. No tiene herederos y te ofrece su negocio por ${fmt$(c)}: "Quiero que quede en buenas manos".</p>`, [
      op(`💵 Comprarla (${fmt$(c)})`, () => { if (p.dinero < c) return toast('No te alcanza.'); p.dinero -= c; p.bodega = { nivel: 1 }; mod({ felicidad: 6, estres: 6 }); log('🏪 Ahora eres dueñ' + gx(p, 'o', 'a') + ' de la bodega de la esquina.', 'raro'); Arcos.seguir('bodega2', {}, R.int(3, 6)); }),
      op('No es para mí', () => log(`Le dijiste que no a ${dueno.nombre}. La bodega cerró al año siguiente.`)),
    ]);
  },
  arco_bodega2(d, p) {
    Historias.modal('🏙️', 'El barrio cambia', `${Arcos.cap(2, 4)}<p>El barrio se puso de moda: abren cafés caros y galerías. Tu bodega sigue llena de vecinos de toda la vida, pero los nuevos quieren otra cosa.</p>`, [
      op('☕ Modernizarla: café de especialidad y productos gourmet', () => { const c = Math.round(9000 * eco()); p.dinero -= c; p.bodega.estilo = 'moderna'; p.dinero += Math.round(6000 * eco()); log('☕ Tu bodega ahora es un local de moda.', 'bueno'); Arcos.seguir('bodega3', {}, R.int(3, 5)); }),
      op('🧓 Mantenerla como siempre, para el barrio', () => { p.bodega.estilo = 'clasica'; mod({ karma: 4, felicidad: 3 }); log('🧓 Tu bodega sigue siendo el corazón del barrio.'); Arcos.seguir('bodega3', {}, R.int(3, 5)); }),
    ]);
  },
  arco_bodega3(d, p) {
    const oferta = Math.round((p.bodega.estilo === 'moderna' ? 140000 : 90000) * Math.max(eco(), 0.4));
    Historias.modal('🏬', 'La cadena de supermercados', `${Arcos.cap(3, 4)}<p>Una gran cadena abre un supermercado a dos cuadras. Su gerente te visita: te ofrece <b>${fmt$(oferta)}</b> por tu local.</p>`, [
      op(`🤝 Vender por ${fmt$(oferta)}`, () => { p.dinero += oferta; delete p.bodega; mod({ felicidad: 5 }); log(`🏬 Vendiste la bodega por ${fmt$(oferta)}.`, 'raro'); }),
      op('✊ Resistir y unir a los vecinos', () => { mod({ estres: 8 }); Arcos.seguir('bodega4', { resiste: true }, R.int(2, 4)); }),
    ]);
  },
  arco_bodega4(d, p) {
    if (R.chance(0.55 + p.st.karma / 400)) {
      const g = Math.round(25000 * Math.max(eco(), 0.4)); p.dinero += g; mod({ felicidad: 12, fama: 4 });
      log(`🏪 Los vecinos salvaron tu bodega. Saliste en el noticiero como símbolo del barrio. Ganaste ${fmt$(g)} ese año.`, 'raro');
      Efectos.celebrar('🏪', 'Leyenda del barrio', `${Arcos.cap(4, 4)}<p>El supermercado cerró y tu bodega sigue en pie. Todos te conocen por tu nombre.</p>`);
    } else {
      mod({ felicidad: -10 }); delete p.bodega; log('🏪 No pudiste competir con el supermercado y cerraste la bodega.', 'malo');
      Historias.modal('🏪', 'El último día', `${Arcos.cap(4, 4)}<p>Bajaste la persiana por última vez. Los vecinos te trajeron flores.</p>`, [op('Fue bonito mientras duró', () => mod({ karma: 2 }))]);
    }
  },
  /* ---------- El test de ADN ---------- */
  arco_adn1(d, p) {
    const h = Estado.persona({ tipo: 'hermano', edad: p.edad + R.int(-8, 8), apellido: apellidoAleatorio(p.pais) });
    h.cercania = 20; h.mediohermano = true;
    Historias.modal('🧬', 'El test de ADN', `${Arcos.cap(1, 3)}<p>Por curiosidad te hiciste un test de ADN… y aparece una coincidencia: <b>${h.nombre} ${h.apellido}</b>, ${gx(h, 'un medio hermano', 'una media hermana')} que no sabías que existía.</p>`, [
      op('📩 Escribirle', () => { p.rel.push(h); log(`🧬 Descubriste que tienes ${gx(h, 'un medio hermano', 'una media hermana')}: ${h.nombre}.`, 'raro'); Arcos.seguir('adn2', { id: h.id }, R.int(1, 3)); }),
      op('🙈 Prefiero no saber', () => log('Cerraste la página del test de ADN y no volviste a abrirla.')),
    ]);
  },
  arco_adn2(d, p) {
    const h = p.rel.find(r => r.id === d.id); if (!h || !h.vivo) return;
    Historias.modal('🫂', `Conocer a ${h.nombre}`, `${Arcos.cap(2, 3)}<p>Quedan en un café. ${h.nombre} tiene tus mismos ojos. Te cuenta su versión de la historia familiar, y no es la que te contaron a ti.</p>`, [
      op('❤️ Integrarl' + gx(h, 'o', 'a') + ' a la familia', () => { h.cercania = 65; mod({ felicidad: 8 }); for (const pa of personas('padre', 'madre')) pa.cercania = clamp(pa.cercania - 10); log(`🫂 ${h.nombre} ahora es parte de tu familia.`, 'bueno'); Arcos.seguir('adn3', d, R.int(4, 10)); }),
      op('🤝 Mantener una relación discreta', () => { h.cercania = 45; Arcos.seguir('adn3', d, R.int(4, 10)); }),
      op('😠 Reclamarle a tus padres', () => { for (const pa of personas('padre', 'madre')) { pa.cercania = clamp(pa.cercania - 25); Memoria.anotar(pa, 'ofensa', 'Le reclamaste el secreto familiar'); } mod({ estres: 8 }); log('😠 Le reclamaste a tus padres por el secreto. Hubo gritos y lágrimas.', 'malo'); Arcos.seguir('adn3', d, R.int(4, 10)); }),
    ]);
  },
  arco_adn3(d, p) {
    const h = p.rel.find(r => r.id === d.id); if (!h || !h.vivo) return;
    if (h.cercania >= 50) { mod({ felicidad: 10 }); Memoria.anotar(h, 'favor', 'Le abriste las puertas de tu familia'); log(`🫂 ${h.nombre} se volvió una de las personas más importantes de tu vida.`, 'raro'); return Historias.modal('🫂', 'Familia elegida', `${Arcos.cap(3, 3)}<p>Años después, ${h.nombre} y tú son inseparables. "Llegaste tarde a mi vida, pero llegaste", te dice en tu cumpleaños.</p>`, [op('❤️', () => Album.foto('🫂', `Con ${h.nombre}`, h, 'feliz'))]); }
    const m = Math.round(R.int(5000, 30000) * eco());
    Historias.modal('⚖️', 'La herencia', `${Arcos.cap(3, 3)}<p>${h.nombre} reclama una parte de la herencia familiar: ${fmt$(m)}.</p>`, [
      op('Dársela: es justo', () => { p.dinero -= m; h.cercania = clamp(h.cercania + 20); mod({ karma: 5 }); log(`Compartiste la herencia con ${h.nombre}.`); }),
      op('Pelear en tribunales', () => { mod({ estres: 10 }); if (R.chance(0.5)) log(`⚖️ Ganaste el juicio contra ${h.nombre}.`, 'bueno'); else { p.dinero -= m * 1.5; log(`⚖️ Perdiste el juicio contra ${h.nombre} y pagaste costas.`, 'malo'); } h.cercania = 5; }),
    ]);
  },
  /* ---------- La gran idea ---------- */
  arco_idea1(d, p) {
    const idea = R.pick(['una app que traduce el llanto de los bebés', 'un empaque comestible', 'una bicicleta plegable de bambú', 'un sensor que avisa cuándo regar las plantas', 'un videojuego para aprender quechua']);
    Historias.modal('💡', 'La gran idea', `${Arcos.cap(1, 4)}<p>Una noche sin dormir se te ocurre: <b>${idea}</b>. Llenas tres cuadernos de dibujos.</p>`, [
      op('🛠️ Construir un prototipo', () => { const c = Math.round(2000 * eco()); p.dinero -= c; mod({ estres: 5 }); log(`💡 Empezaste a construir tu idea: ${idea}.`); Arcos.seguir('idea2', { idea }, R.int(1, 3)); }),
      op('📒 Guardarla para algún día', () => log('Guardaste los cuadernos de tu gran idea.')),
    ]);
  },
  arco_idea2(d, p) {
    const bien = R.chance(0.45 + p.st.inteligencia / 250 + (Habilidades.nivel('programacion') >= 2 ? 0.1 : 0));
    Historias.modal('🛠️', 'El prototipo', `${Arcos.cap(2, 4)}<p>${bien ? 'Tu prototipo funciona. Lo pruebas con amigos y les encanta.' : 'El prototipo falla una y otra vez. Pero aprendes muchísimo.'}</p>`, [
      op('🎤 Presentarlo a inversionistas', () => Arcos.seguir('idea3', { ...d, bien }, R.int(1, 2))),
      op('🧪 Seguir mejorándolo un año más', () => { mod({ inteligencia: 3 }); Arcos.seguir('idea3', { ...d, bien: true }, R.int(2, 3)); }),
    ]);
  },
  arco_idea3(d, p) {
    const inv = Estado.persona({ tipo: 'amigo', edad: R.int(40, 60) }), m = Math.round(R.int(80000, 300000) * Math.max(eco(), 0.5));
    if (!d.bien) { mod({ felicidad: -6 }); log('🎤 Los inversionistas no creyeron en tu idea.', 'malo'); return Historias.modal('🎤', 'El rechazo', `${Arcos.cap(3, 4)}<p>"Interesante, pero no." Ningún inversionista quiso apostar por tu idea.</p>`, [op('Volveré a intentarlo', () => Arcos.seguir('idea2', d, R.int(2, 4)))]); }
    Historias.modal('🦈', 'Los inversionistas', `${Arcos.cap(3, 4)}<p><b>${inv.nombre} ${inv.apellido}</b> te ofrece ${fmt$(m)} por el 40% de tu empresa.</p>`, [
      op('🤝 Aceptar', () => { p.dinero += Math.round(m * 0.3); inv.cercania = 55; p.rel.push(inv); Memoria.anotar(inv, 'deuda', 'Invirtió en tu gran idea'); log(`🦈 ${inv.nombre} invirtió en tu idea.`, 'raro'); Arcos.seguir('idea4', { ...d, socio: true }, R.int(2, 4)); }),
      op('💪 Seguir sin socios', () => { mod({ estres: 6 }); Arcos.seguir('idea4', { ...d, socio: false }, R.int(2, 4)); }),
    ]);
  },
  arco_idea4(d, p) {
    const exito = R.chance(d.socio ? 0.55 : 0.35);
    if (exito) {
      const v = Math.round(R.int(400000, 3000000) * Math.max(eco(), 0.5) * (d.socio ? 0.6 : 1));
      p.dinero += v; mod({ felicidad: 18, fama: 12 });
      log(`🚀 Tu gran idea (${d.idea}) fue un éxito. Una empresa la compró: ganaste ${fmt$(v)}.`, 'raro');
      Efectos.celebrar('🚀', '¡Tu idea cambió el mundo!', `${Arcos.cap(4, 4)}<p>${cap(d.idea)} está en todas partes.</p><p>Ganaste <b>${fmt$(v)}</b>.</p>`);
    } else {
      mod({ felicidad: -8 });
      log(`📉 Una gran empresa copió tu idea (${d.idea}) y te sacó del mercado.`, 'malo');
      Historias.modal('📉', 'La copia', `${Arcos.cap(4, 4)}<p>Una multinacional lanzó algo idéntico a tu idea, más barato. Tu empresa cerró.</p>`, [
        op('⚖️ Demandarlos', () => { if (R.chance(0.3)) { const v = Math.round(250000 * Math.max(eco(), 0.5)); p.dinero += v; log(`⚖️ Ganaste la demanda por tu idea: ${fmt$(v)}.`, 'raro'); } else { p.dinero -= Math.round(10000 * eco()); log('⚖️ Perdiste la demanda contra la multinacional.', 'malo'); } }),
        op('Aprender y seguir', () => mod({ inteligencia: 3, karma: 2 })),
      ]);
    }
  },
});
