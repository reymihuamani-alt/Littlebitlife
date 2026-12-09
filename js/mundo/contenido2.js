'use strict';
/* =========================================================
   CONTENIDO EXTRA (2): trabajos, carreras, casas, autos,
   lujos, negocios, destinos, objetos, enfermedades, logros
   y otra tanda de eventos (pareja, familia, trabajo, salud,
   mascotas y el mundo).
   ========================================================= */

/* ---------- Carreras y trabajos ---------- */
Object.assign(CARRERAS, {
  'Veterinaria':          { anios: 5, dif: 70, ic: '🐾' },
  'Odontología':          { anios: 6, dif: 75, ic: '🦷' },
  'Idiomas y Traducción': { anios: 4, dif: 45, ic: '🗣️' },
  'Gastronomía':          { anios: 3, dif: 35, ic: '👨‍🍳' },
  'Turismo y Hotelería':  { anios: 4, dif: 35, ic: '🏨' },
  'Farmacia':             { anios: 5, dif: 65, ic: '💊' },
  'Diseño de Videojuegos':{ anios: 4, dif: 55, ic: '🕹️' },
});
TRABAJOS.push(
  { id:'jardinero', cat:'Sin estudios', ic:'🌳', niveles:['Ayudante de jardinería','Jardinero','Jefe de áreas verdes'], salarios:[20000,26000,36000], req:{salud:40} },
  { id:'panadero', cat:'Sin estudios', ic:'🥖', niveles:['Ayudante de panadería','Panadero','Maestro panadero'], salarios:[21000,27000,38000], req:{} },
  { id:'conductorBus', cat:'Sin estudios', ic:'🚌', niveles:['Conductor de bus','Conductor interprovincial','Jefe de flota'], salarios:[26000,33000,46000], req:{edadMin:21, licencia:true} },
  { id:'guia', cat:'Secundaria', ic:'🗺️', niveles:['Guía turístico','Guía bilingüe','Jefe de operaciones turísticas'], salarios:[23000,31000,45000], req:{edu:'secundaria'} },
  { id:'tecnicoPC', cat:'Secundaria', ic:'🖥️', niveles:['Técnico de soporte','Técnico senior','Jefe de soporte'], salarios:[26000,34000,50000], req:{edu:'secundaria'} },
  { id:'entrenador', cat:'Secundaria', ic:'💪', niveles:['Entrenador personal','Entrenador de élite','Director de gimnasio'], salarios:[24000,38000,60000], req:{edu:'secundaria', salud:60} },
  { id:'tatuador', cat:'Secundaria', ic:'🖋️', niveles:['Aprendiz de tatuador','Tatuador','Tatuador de renombre'], salarios:[18000,34000,70000], req:{edu:'secundaria'} },
  { id:'fotografo', cat:'Secundaria', ic:'📸', niveles:['Asistente de fotografía','Fotógrafo','Fotógrafo de revistas'], salarios:[20000,32000,65000], req:{edu:'secundaria'} },
  { id:'veterinario', cat:'Universitario', ic:'🐾', niveles:['Veterinario residente','Veterinario','Veterinario especialista','Director de clínica'], salarios:[38000,52000,75000,110000], req:{carrera:['Veterinaria']} },
  { id:'dentista', cat:'Universitario', ic:'🦷', niveles:['Odontólogo general','Odontólogo','Ortodoncista','Dueño de clínica dental'], salarios:[45000,65000,95000,150000], req:{carrera:['Odontología']} },
  { id:'traductor', cat:'Universitario', ic:'🗣️', niveles:['Traductor junior','Traductor','Intérprete simultáneo','Intérprete de la ONU'], salarios:[30000,42000,65000,98000], req:{carrera:['Idiomas y Traducción']} },
  { id:'chef', cat:'Universitario', ic:'👨‍🍳', niveles:['Cocinero de línea','Sous chef','Chef ejecutivo','Chef con estrella'], salarios:[26000,40000,70000,140000], req:{carrera:['Gastronomía']} },
  { id:'hotelero', cat:'Universitario', ic:'🏨', niveles:['Recepcionista de hotel','Jefe de recepción','Gerente de hotel','Director de cadena hotelera'], salarios:[25000,36000,62000,120000], req:{carrera:['Turismo y Hotelería','Administración']} },
  { id:'farmaceutico', cat:'Universitario', ic:'💊', niveles:['Químico farmacéutico','Jefe de farmacia','Director técnico'], salarios:[40000,58000,85000], req:{carrera:['Farmacia']} },
  { id:'gamedev', cat:'Universitario', ic:'🕹️', niveles:['Diseñador de niveles','Desarrollador de videojuegos','Director creativo','Jefe de estudio'], salarios:[36000,55000,90000,160000], req:{carrera:['Diseño de Videojuegos','Informática']} },
  { id:'astronomo', cat:'Universitario', ic:'🔭', niveles:['Investigador asistente','Astrónomo','Director de observatorio'], salarios:[42000,60000,95000], req:{carrera:['Física'], titulo:'maestria'} },
);
MEDIO_TIEMPO.push(
  { id:'mt_paseaperros', ic:'🐕', titulo:'Paseador de perros', salario:3800 },
  { id:'mt_tutor', ic:'📚', titulo:'Tutor escolar', salario:5500 },
  { id:'mt_cine', ic:'🍿', titulo:'Taquillero de cine', salario:4800 },
  { id:'mt_heladeria', ic:'🍦', titulo:'Heladería de verano', salario:4200 },
);

/* ---------- Bienes, negocios y viajes ---------- */
TIPOS_CASA.push(
  { n:'Loft en el centro', base:210000, ic:'🏙️' }, { n:'Casa de playa', base:420000, ic:'🏖️' },
  { n:'Casa ecológica con paneles solares', base:300000, ic:'🌿' }, { n:'Casona antigua restaurada', base:550000, ic:'🏛️' },
);
TIPOS_AUTO.push(
  { n:'Auto eléctrico', base:42000, ic:'🔋' }, { n:'Camioneta 4x4', base:55000, ic:'🛻' },
  { n:'Minivan familiar', base:35000, ic:'🚐' }, { n:'Auto clásico de colección', base:90000, ic:'🚗', aprecia:true },
  { n:'Hiperdeportivo', base:2500000, ic:'🏎️' },
);
TIPOS_LUJO.push(
  { n:'Velero', base:180000, ic:'⛵' }, { n:'Colección de zapatillas', base:25000, ic:'👟', aprecia:true },
  { n:'Guitarra firmada por una leyenda', base:60000, ic:'🎸', aprecia:true }, { n:'Telescopio de observatorio', base:45000, ic:'🔭' },
  { n:'Caballo de carreras', base:400000, ic:'🏇' },
);
SECTORES.push(
  { id:'panaderia', n:'Panadería',            ic:'🥐', inv:30000,  margen:0.11, riesgo:0.20, escala:1.0 },
  { id:'foodtruck', n:'Food truck',           ic:'🚚', inv:25000,  margen:0.13, riesgo:0.30, escala:1.1 },
  { id:'veterin',   n:'Clínica veterinaria',  ic:'🐾', inv:110000, margen:0.15, riesgo:0.18, escala:1.2 },
  { id:'hostal',    n:'Hostal para mochileros',ic:'🛏️', inv:180000, margen:0.14, riesgo:0.25, escala:1.3 },
  { id:'estudioJ',  n:'Estudio de videojuegos',ic:'🕹️', inv:250000, margen:0.08, riesgo:0.50, escala:2.6 },
  { id:'vinoteca',  n:'Bodega de vinos',      ic:'🍷', inv:400000, margen:0.13, riesgo:0.20, escala:1.5 },
);
DESTINOS.push(
  ['🐢 Islas Galápagos', 4000], ['🌌 Auroras en Islandia', 5500], ['🌴 Bali', 3500], ['🏛️ Roma y Florencia', 4500],
  ['🏔️ Patagonia', 3800], ['🐪 Pirámides de Egipto', 4200], ['🦜 Amazonía peruana', 1800], ['💙 Santorini', 5000],
  ['🐑 Nueva Zelanda', 7500], ['🌸 Kioto en primavera', 6500],
);
OBJETOS.push(
  { id: 'telescopio', ic: '🔭', n: 'Telescopio', c: 900, d: '+inteligencia cada año', ef: { felicidad: 2 } },
  { id: 'guitarra', ic: '🎸', n: 'Guitarra eléctrica', c: 700, d: '+música y felicidad cada año', ef: { felicidad: 3 } },
  { id: 'camara', ic: '📷', n: 'Cámara profesional', c: 2000, d: 'Mejores fotos, a veces se hacen populares', ef: { felicidad: 2 } },
  { id: 'vr', ic: '🥽', n: 'Gafas de realidad virtual', c: 600, d: '+felicidad cada año', ef: { felicidad: 4 } },
  { id: 'robot', ic: '🤖', n: 'Robot aspiradora', c: 350, d: '−estrés cada año', ef: { estres: -3 } },
  { id: 'hamaca', ic: '🏝️', n: 'Hamaca para el jardín', c: 120, d: '−estrés cada año', ef: { estres: -2 } },
  { id: 'biblioteca', ic: '📚', n: 'Biblioteca personal', c: 2500, d: '+inteligencia cada año', ef: { inteligencia: 2 } },
  { id: 'ebike', ic: '🛴', n: 'Bicicleta eléctrica', c: 1400, d: '+felicidad, transporte rápido', ef: { felicidad: 3 } },
);

/* ---------- Enfermedades nuevas ---------- */
Object.assign(ENFERMEDADES, {
  'Alergia severa':      { grav: 2, fel: -3, cura: 0.6, costo: 700, ic: '🤧' },
  'Hernia discal':       { grav: 4, fel: -4, cura: 0.75, costo: 7000, ic: '🦴' },
  'Cálculos renales':    { grav: 5, cura: 0.9, costo: 3500, ic: '🪨' },
  'Gastritis':           { grav: 2, fel: -3, cura: 0.8, costo: 500, ic: '🔥' },
  'Burnout':             { grav: 2, fel: -9, cura: 0.65, costo: 1600, mental: true, ic: '🫠' },
  'Artrosis':            { grav: 3, fel: -4, cura: 0.2, costo: 2500, ic: '🦵' },
  'Cataratas':           { grav: 2, cura: 0.92, costo: 4000, ic: '👁️' },
});

/* ---------- Logros nuevos ---------- */
LOGROS.push(
  { id:'hobbies',     ic:'🎨', n:'Mil pasatiempos', d:'Prueba 10 pasatiempos distintos en una vida.' },
  { id:'mascotero',   ic:'🐾', n:'Arca de Noé', d:'Ten 4 mascotas vivas a la vez.' },
  { id:'viajero2',    ic:'🧳', n:'Trotamundos', d:'Haz 8 viajes en una vida.' },
  { id:'bodasOro',    ic:'💛', n:'Bodas de oro', d:'Cumple 50 años con la misma pareja.' },
  { id:'abuelaz',     ic:'👵', n:'Familia numerosa', d:'Ten 6 nietos o más.' },
  { id:'nonagenario', ic:'🎂', n:'Nueve décadas', d:'Llega a los 90 años con buena salud.' },
  { id:'zen',         ic:'🧘', n:'Paz interior', d:'Termina un año con estrés 0 y felicidad 100.' },
  { id:'filantropo',  ic:'💝', n:'Gran corazón', d:'Alcanza 100 de karma.' },
);

/* ---------- Eventos: pareja, familia, trabajo, salud, mascotas y el mundo ---------- */
EVENTOS.push(
  /* Pareja */
  { id: 'd_aniversario', edad: [18, 95], p: 0.07, cond: () => !!pareja(), fn: p => { const r = pareja(); _m('💞', 'Aniversario', `Hoy es tu aniversario con ${r.nombre}.`, [
    op('Cena romántica', () => { p.dinero -= _plata(120); r.cercania = clamp(r.cercania + 8); mod({ felicidad: 6 }); log(`💞 Celebraste tu aniversario con ${r.nombre} en un restaurante.`, 'bueno'); }),
    op('Escribirle una carta', () => { r.cercania = clamp(r.cercania + 10); mod({ felicidad: 5 }); log(`Le escribiste una carta a ${r.nombre}. La guardó para siempre.`, 'bueno'); }),
    op('Olvidarlo', () => { r.cercania = clamp(r.cercania - 12); mod({ felicidad: -3 }); log(`Se te olvidó el aniversario. ${r.nombre} no te habló en dos días.`, 'malo'); }),
  ]); } },
  { id: 'd_suegros', edad: [20, 70], p: 0.05, cond: () => { const r = pareja(); return r && r.tipo === 'conyuge'; }, fn: p => { const r = pareja(); _m('🍲', 'Almuerzo con los suegros', `Los padres de ${r.nombre} te invitan a almorzar el domingo.`, [
    op('Ir y elogiar la comida', () => { r.cercania = clamp(r.cercania + 5); mod({ felicidad: 2 }); log('Tus suegros quedaron encantados contigo.', 'bueno'); }),
    op('Discutir de política', () => { r.cercania = clamp(r.cercania - 6); mod({ estres: 6 }); log('El almuerzo con tus suegros terminó en una discusión de política.', 'malo'); }),
    op('Inventar una excusa', () => { r.cercania = clamp(r.cercania - 3); log('Inventaste una excusa para no ir donde tus suegros.'); }),
  ]); } },
  { id: 'd_viajeSorpresa', edad: [20, 80], p: 0.03, cond: () => !!pareja(), fn: p => { const r = pareja(), d = R.pick(DESTINOS); _m('✈️', 'Viaje sorpresa', `${r.nombre} te sorprende con dos pasajes a ${d[0].slice(d[0].indexOf(' ') + 1)}.`, [
    op('¡Hacer las maletas!', () => { r.cercania = clamp(r.cercania + 10); mod({ felicidad: 10, estres: -8 }); p.cont.viajes = (p.cont.viajes || 0) + 1; log(`${d[0]} ${r.nombre} te llevó de viaje sorpresa. Inolvidable.`, 'bueno'); Album.foto('✈️', `Viaje sorpresa con ${r.nombre}`, r, 'feliz'); }),
    op('No puedo por el trabajo', () => { r.cercania = clamp(r.cercania - 8); log(`Rechazaste el viaje sorpresa de ${r.nombre}.`, 'malo'); }),
  ]); } },
  { id: 'd_peleaPareja', edad: [18, 90], p: 0.05, cond: () => !!pareja(), fn: p => { const r = pareja(), tema = R.pick(['quién lava los platos', 'el dinero', 'las vacaciones', 'tu celular', 'la familia política', 'el control remoto']); _m('🗯️', 'Discusión en casa', `Tú y ${r.nombre} discuten por ${tema}.`, [
    op('Pedir perdón', () => { r.cercania = clamp(r.cercania + 3); mod({ karma: 1 }); log(`Le pediste perdón a ${r.nombre} y se reconciliaron.`); }),
    op('Defender mi postura', () => { if (R.chance(0.5)) log(`Discutiste con ${r.nombre} por ${tema}, pero llegaron a un acuerdo.`); else { r.cercania = clamp(r.cercania - 8); mod({ estres: 5 }); log(`La discusión con ${r.nombre} por ${tema} terminó mal.`, 'malo'); } }),
    op('Hacerle reír', () => { if (R.chance(0.6)) { r.cercania = clamp(r.cercania + 5); log(`Hiciste reír a ${r.nombre} y se olvidaron de la pelea.`, 'bueno'); } else { r.cercania = clamp(r.cercania - 5); log(`${r.nombre} no estaba para bromas.`, 'malo'); } }),
  ]); } },

  /* Familia */
  { id: 'd_hermanoPrestamo', edad: [20, 80], p: 0.04, cond: () => personas('hermano').some(h => h.edad >= 18), fn: p => { const h = R.pick(personas('hermano').filter(h => h.edad >= 18)), m = _plata(R.int(500, 4000)); _m('🤲', 'Tu hermano necesita ayuda', `${h.nombre} te pide ${fmt$(m)} prestados para ${R.pick(['pagar el alquiler', 'arreglar su auto', 'empezar un negocio', 'una emergencia médica'])}.`, [
    op('Prestárselos', () => { if (p.dinero < m) return toast('No te alcanza.'); p.dinero -= m; h.cercania = clamp(h.cercania + 10); Memoria.anotar(h, 'favor', `Le prestaste ${fmt$(m)}`); log(`Le prestaste ${fmt$(m)} a ${h.nombre}.`, 'bueno'); }),
    op('Darle la mitad', () => { const x = Math.round(m / 2); if (p.dinero < x) return toast('No te alcanza.'); p.dinero -= x; h.cercania = clamp(h.cercania + 4); log(`Le diste ${fmt$(x)} a ${h.nombre}.`); }),
    op('Decirle que no', () => { h.cercania = clamp(h.cercania - 8); log(`Le negaste el préstamo a ${h.nombre}.`); }),
  ]); } },
  { id: 'd_padreEnfermo', edad: [30, 75], p: 0.04, cond: () => personas('padre', 'madre').some(x => x.edad >= 60), fn: p => { const x = R.pick(personas('padre', 'madre').filter(x => x.edad >= 60)); _m('🏥', 'Tu ' + (x.tipo === 'padre' ? 'padre' : 'madre') + ' en el hospital', `${x.nombre} fue internad${gx(x, 'o', 'a')} por una caída. Está estable, pero asustad${gx(x, 'o', 'a')}.`, [
    op('Quedarme a su lado', () => { x.cercania = clamp(x.cercania + 12); mod({ estres: 4, felicidad: 2 }); log(`🏥 Acompañaste a ${x.nombre} en el hospital toda la semana.`, 'bueno'); }),
    op('Pagar una clínica privada', () => { const m = _plata(3000); if (p.dinero < m) return toast('No te alcanza.'); p.dinero -= m; x.cercania = clamp(x.cercania + 8); x.salud = Math.min(100, (x.salud || 50) + 15); log(`Pagaste ${fmt$(m)} para que atendieran a ${x.nombre} en una clínica privada.`, 'bueno'); }),
    op('Llamar por teléfono', () => { x.cercania = clamp(x.cercania - 4); log(`Llamaste a ${x.nombre} al hospital, pero no fuiste.`); }),
  ]); } },
  { id: 'd_receta', edad: [18, 60], p: 0.03, once: true, cond: () => S.p.rel.some(r => (r.tipo === 'madre' || r.tipo === 'padre') && r.vivo && r.edad >= 55), fn: p => _m('📒', 'La receta secreta', 'Tu familia te confía la receta secreta que pasa de generación en generación.', [
    op('Aprenderla de memoria', () => { Habilidades.ganar('cocina', 60, true); mod({ felicidad: 5 }); p.vistos.recetaFamiliar = 1; log('📒 Aprendiste la receta secreta de la familia.', 'bueno'); }),
    op('Venderla a un restaurante', () => { const m = _plata(R.int(2000, 15000)); p.dinero += m; mod({ karma: -5 }); personas('padre', 'madre').forEach(x => x.cercania = clamp(x.cercania - 15)); log(`Vendiste la receta familiar por ${fmt$(m)}. Tu familia no te lo perdona.`, 'malo'); }),
  ]) },
  { id: 'd_hijoPrimerPaso', edad: [18, 60], p: 0.25, cond: () => hijos().some(h => h.edad === 1 && !S.p.vistos['paso_' + h.id]), fn: p => { const h = hijos().find(h => h.edad === 1 && !p.vistos['paso_' + h.id]); p.vistos['paso_' + h.id] = 1; _m('👣', 'Primeros pasos', `¡${h.nombre} dio sus primeros pasos hacia ti!`, [
    op('Grabarlo', () => { mod({ felicidad: 8 }); h.cercania = clamp(h.cercania + 5); log(`👣 ${h.nombre} dio sus primeros pasos. Lo grabaste todo.`, 'bueno'); Album.foto('👣', `Los primeros pasos de ${h.nombre}`, h, 'feliz'); }),
    op('Aplaudir y abrazarl' + gx(h, 'o', 'a'), () => { mod({ felicidad: 8 }); h.cercania = clamp(h.cercania + 8); log(`👣 ${h.nombre} caminó hasta tus brazos.`, 'bueno'); }),
  ]); } },
  { id: 'd_hijoAdolescente', edad: [30, 65], p: 0.05, cond: () => hijos().some(h => h.edad >= 13 && h.edad <= 17), fn: p => { const h = R.pick(hijos().filter(h => h.edad >= 13 && h.edad <= 17)); _m('🚪', 'Portazo', `${h.nombre} llegó tarde, no contesta y cerró la puerta de un portazo.`, [
    op('Hablar con calma', () => { if (R.chance(0.6)) { h.cercania = clamp(h.cercania + 8); log(`Hablaste con calma con ${h.nombre}. Te contó lo que le preocupaba.`, 'bueno'); } else { log(`${h.nombre} no quiso hablar, pero sabe que estás ahí.`); } }),
    op('Castigarl' + gx(h, 'o', 'a') + ' sin celular', () => { h.cercania = clamp(h.cercania - 8); mod({ estres: 3 }); log(`Castigaste a ${h.nombre} sin celular por un mes.`); }),
    op('Darle su espacio', () => { h.cercania = clamp(h.cercania + 2); log(`Le diste espacio a ${h.nombre}.`); }),
  ]); } },
  { id: 'd_bodaAmigo', edad: [22, 60], p: 0.04, fn: p => { const n = _alguien(); _m('🤵', '¡Serás padrino/madrina!', `${n}, tu amigo de toda la vida, se casa y te pide que seas su padrino/madrina.`, [
    op('Dar un discurso emotivo', () => { if (R.chance(0.6 + Habilidades.nivel('carisma') * 0.04)) { mod({ felicidad: 8 }); log(`🤵 Tu discurso en la boda de ${n} hizo llorar a todos.`, 'bueno'); } else { mod({ felicidad: -3 }); log(`Tu discurso en la boda de ${n} tuvo un chiste que no debiste contar.`, 'malo'); } }),
    op('Organizar la despedida', () => { mod({ felicidad: 6, salud: -2 }); log(`Organizaste una despedida de soltero legendaria para ${n}.`); }),
    op('Excusarme', () => { mod({ felicidad: -2 }); log(`No aceptaste ser padrino/madrina de ${n}.`); }),
  ]); } },

  /* Trabajo */
  { id: 'd_fiestaOficina', edad: [20, 65], p: 0.05, cond: () => !!S.p.trabajo, fn: p => _m('🎄', 'Fiesta de fin de año', 'La empresa organiza su fiesta de fin de año con barra libre.', [
    op('Bailar con todos', () => { mod({ felicidad: 6 }); if (R.chance(0.2)) log('Bailaste con el gerente general. Ahora te saluda por tu nombre.', 'bueno'); else log('🎄 Bailaste toda la noche en la fiesta de la empresa.'); }),
    op('Beber de más', () => { if (R.chance(0.4)) { mod({ felicidad: -6, estres: 8 }); log('Le dijiste a tu jefe lo que pensabas de él. El lunes fue incómodo.', 'malo'); } else { mod({ felicidad: 4, salud: -2 }); log('La pasaste bien… y no recuerdas cómo llegaste a casa.'); } }),
    op('Irme temprano', () => mod({ estres: -2 })),
  ]) },
  { id: 'd_errorTrabajo', edad: [18, 65], p: 0.05, cond: () => !!S.p.trabajo, fn: p => _m('😬', 'Un error en el trabajo', 'Te diste cuenta de que enviaste un correo con un error grave a todos los clientes.', [
    op('Admitirlo y corregirlo', () => { mod({ estres: 4, karma: 2 }); log('Admitiste tu error y lo corregiste. Tu jefe valoró tu honestidad.', 'bueno'); }),
    op('Culpar al sistema', () => { if (R.chance(0.6)) log('Culpaste a "un error del sistema". Nadie lo cuestionó.'); else { mod({ estres: 10, felicidad: -5 }); log('Descubrieron que el error fue tuyo y que mentiste.', 'malo'); } }),
    op('Esperar que nadie lo note', () => { if (R.chance(0.5)) log('Nadie notó el error. Respiraste aliviad' + gx(p, 'o', 'a') + '.'); else { mod({ estres: 8 }); log('Un cliente importante notó el error y llamó furioso.', 'malo'); } }),
  ]) },
  { id: 'd_teletrabajo', edad: [20, 65], p: 0.04, cond: () => !!S.p.trabajo && S.anio >= 2015, fn: p => _m('🏠', 'Trabajar desde casa', 'Tu empresa ofrece trabajar desde casa algunos días a la semana.', [
    op('Aceptar', () => { mod({ estres: -6, felicidad: 4 }); log('🏠 Empezaste a trabajar desde casa. Te ahorras dos horas de tráfico al día.', 'bueno'); }),
    op('Prefiero la oficina', () => { mod({ felicidad: 1 }); log('Preferiste seguir yendo a la oficina.'); }),
  ]) },
  { id: 'd_huelga', edad: [20, 65], p: 0.03, cond: () => !!S.p.trabajo, fn: p => _m('✊', 'Huelga en la empresa', 'El sindicato convoca una huelga para pedir mejores sueldos.', [
    op('Unirme a la huelga', () => { if (R.chance(0.55)) { const m = _plata(R.int(1000, 4000)); p.dinero += m; mod({ felicidad: 5 }); log(`✊ La huelga funcionó: conseguiste un aumento retroactivo de ${fmt$(m)}.`, 'bueno'); } else { mod({ estres: 8 }); log('La huelga fracasó y la empresa tomó nota de quiénes participaron.', 'malo'); } }),
    op('Seguir trabajando', () => { mod({ karma: -2 }); log('Cruzaste el piquete para ir a trabajar. Tus compañeros te miraron mal.'); }),
  ]) },
  { id: 'd_compañeroAscenso', edad: [22, 60], p: 0.04, cond: () => !!S.p.trabajo, fn: p => { const n = _alguien(); _m('📈', 'Ascendieron a otro', `Ascendieron a ${n}, que llegó hace menos tiempo que tú.`, [
    op('Felicitarle sinceramente', () => { mod({ karma: 3 }); log(`Felicitaste a ${n} por su ascenso. Ahora te tiene en cuenta.`, 'bueno'); }),
    op('Pedirle explicaciones al jefe', () => { if (R.chance(0.4)) { const m = _plata(R.int(1500, 5000)); p.dinero += m; log(`Tu jefe reconoció tu esfuerzo y te dio un bono de ${fmt$(m)}.`, 'bueno'); } else { mod({ estres: 6 }); log('Tu jefe te dijo que "aún te falta". Te quedaste con rabia.', 'malo'); } }),
    op('Buscar otro trabajo en secreto', () => { mod({ estres: 3 }); log('Empezaste a actualizar tu currículum en secreto.'); }),
  ]); } },

  /* Salud */
  { id: 'd_chequeo', edad: [35, 90], p: 0.05, fn: p => _m('🩺', 'Chequeo anual', 'Tu médico te recomienda hacerte un chequeo completo.', [
    op('Hacérmelo', () => { const m = Salud.costo ? Salud.costo(200) : _plata(200); p.dinero -= m; if (p.enf.length) log('🩺 El chequeo confirmó lo que ya sabías. Te ajustaron el tratamiento.'); else if (R.chance(0.15)) { mod({ salud: 4 }); log('🩺 El chequeo detectó algo a tiempo. Te salvaste de un problema mayor.', 'bueno'); } else log('🩺 Chequeo perfecto. El médico te felicitó.', 'bueno'); }),
    op('Lo dejo para el próximo año', () => mod({ salud: R.chance(0.3) ? -2 : 0 })),
  ]) },
  { id: 'd_intoxicacion', edad: [10, 90], p: 0.03, fn: p => _m('🤢', 'Comida sospechosa', 'El ceviche del puesto de la esquina tenía un olor raro… pero te lo comiste igual.', [
    op('Ir al médico', () => { p.dinero -= _plata(80); mod({ salud: -2 }); log('Tuviste una intoxicación leve. El médico te mandó suero y reposo.'); }),
    op('Aguantar en casa', () => { mod({ salud: R.chance(0.3) ? -10 : -4, felicidad: -3 }); log('Pasaste tres días abrazad' + gx(p, 'o', 'a') + ' al inodoro.', 'malo'); }),
  ]) },
  { id: 'd_dejarFumar', edad: [18, 80], p: 0.1, cond: () => (S.p.adic && S.p.adic.tabaco > 20), fn: p => _m('🚭', 'Dejar de fumar', 'Te falta el aire al subir las escaleras. ¿Es momento de dejar el cigarro?', [
    op('Dejarlo de golpe', () => { if (R.chance(0.35)) { p.adic.tabaco = Math.max(0, p.adic.tabaco - 30); mod({ salud: 5, estres: 6 }); log('🚭 Dejaste de fumar de golpe. Los primeros meses fueron un infierno.', 'bueno'); } else { mod({ estres: 8 }); log('Intentaste dejar de fumar, pero recaíste a las dos semanas.', 'malo'); } }),
    op('Con parches y ayuda', () => { p.dinero -= _plata(300); if (R.chance(0.6)) { p.adic.tabaco = Math.max(0, p.adic.tabaco - 25); mod({ salud: 4 }); log('🚭 Con ayuda profesional, lograste dejar de fumar.', 'bueno'); } else log('Los parches ayudaron un poco, pero sigues fumando.'); }),
    op('Ahora no', () => {}),
  ]) },

  /* Mascotas */
  { id: 'd_mascotaEscapa', edad: [6, 95], p: 0.04, cond: () => S.p.mascotas.some(m => m.vivo), fn: p => { const m = R.pick(p.mascotas.filter(m => m.vivo)); _m('🔍', `¡${m.nombre} se escapó!`, `${m.ic} ${m.nombre} salió por la puerta abierta y no aparece.`, [
    op('Pegar carteles por todo el barrio', () => { if (R.chance(0.8)) { mod({ felicidad: 5 }); log(`${m.ic} Una vecina vio los carteles y te trajo a ${m.nombre}.`, 'bueno'); } else { m.vivo = false; mod({ felicidad: -10 }); log(`${m.ic} ${m.nombre} nunca volvió. Todavía dejas la puerta entreabierta.`, 'malo'); } }),
    op('Buscar toda la noche', () => { mod({ salud: -2 }); if (R.chance(0.7)) { mod({ felicidad: 6 }); log(`${m.ic} Encontraste a ${m.nombre} escondido bajo un auto, temblando.`, 'bueno'); } else { m.vivo = false; mod({ felicidad: -10 }); log(`${m.ic} No encontraste a ${m.nombre}.`, 'malo'); } }),
  ]); } },
  { id: 'd_mascotaTruco', edad: [6, 95], p: 0.04, cond: () => S.p.mascotas.some(m => m.vivo && /Perro|Loro|Gato/.test(m.t)), fn: p => { const m = R.pick(p.mascotas.filter(m => m.vivo && /Perro|Loro|Gato/.test(m.t))); _m(m.ic, 'Un truco nuevo', `${m.nombre} tiene ganas de aprender algo nuevo.`, [
    op('Enseñarle a dar la pata', () => { mod({ felicidad: 4 }); log(`${m.ic} ${m.nombre} aprendió a dar la pata.`, 'bueno'); }),
    op(m.t === 'Loro' ? 'Enseñarle a decir mi nombre' : 'Enseñarle a hacerse el muerto', () => { mod({ felicidad: 5 }); if (R.chance(0.15)) { mod({ fama: 3 }); log(`${m.ic} El video de ${m.nombre} haciendo su truco se hizo viral.`, 'raro'); } else log(`${m.ic} ${m.nombre} aprendió un truco nuevo.`, 'bueno'); }),
  ]); } },

  /* El mundo */
  { id: 'd_terremoto', edad: [5, 100], p: 0.015, fn: p => _m('🌎', '¡Temblor!', `Un fuerte sismo sacude ${ciudad()} en plena madrugada.`, [
    op('Salir a la zona segura', () => { mod({ estres: 8 }); log('🌎 Saliste a la zona segura durante el sismo. Todos en casa están bien.'); }),
    op('Ayudar a los vecinos', () => { mod({ karma: 5, estres: 6 }); if (R.chance(0.15)) { mod({ salud: -6 }); log('Ayudando a los vecinos tras el sismo te cayó un pedazo de techo.', 'malo'); } else log('🌎 Ayudaste a sacar a tus vecinos mayores durante el sismo.', 'bueno'); }),
    op('Quedarme paralizad' + gx(p, 'o', 'a'), () => { mod({ estres: 12 }); log('El sismo te dejó paralizad' + gx(p, 'o', 'a') + ' de miedo bajo el marco de la puerta.', 'malo'); }),
  ]) },
  { id: 'd_eclipse', edad: [5, 100], p: 0.015, fn: p => _m('🌑', 'Eclipse total', 'Hoy habrá un eclipse total de sol. El próximo será dentro de 60 años.', [
    op('Verlo con lentes especiales', () => { mod({ felicidad: 7, inteligencia: 1 }); log('🌑 Viste el eclipse total. El día se hizo noche por cuatro minutos.', 'raro'); Album.foto('🌑', 'El eclipse total', null, 'feliz'); }),
    op('Mirarlo directo', () => { mod({ salud: -5 }); log('Miraste el eclipse sin protección. Viste manchas durante una semana.', 'malo'); }),
    op('Seguir con mi día', () => {}),
  ]) },
  { id: 'd_elecciones', edad: [18, 100], p: 0.05, fn: p => _m('🗳️', 'Elecciones', 'Hoy son las elecciones presidenciales.', [
    op('Votar informad' + gx(p, 'o', 'a'), () => { mod({ inteligencia: 1, karma: 1 }); log('🗳️ Votaste después de leer todos los planes de gobierno.'); }),
    op('Ser miembro de mesa', () => { mod({ estres: 4, karma: 2 }); log('Te tocó ser miembro de mesa. Contaste votos hasta la medianoche.'); }),
    op('Votar en blanco', () => log('Votaste en blanco.')),
  ]) },
  { id: 'd_mundial', edad: [6, 100], p: 0.04, fn: p => _m('⚽', 'Final del Mundial', `¡${S.p.pais} juega la final del Mundial!`, [
    op('Verlo con toda la familia', () => { const gana = R.chance(0.45); mod({ felicidad: gana ? 12 : -4 }); log(gana ? `⚽ ¡${p.pais} campeón del mundo! Saliste a celebrar a la calle.` : `⚽ ${p.pais} perdió la final en penales. Lloraste como un niño.`, gana ? 'raro' : 'malo'); if (gana) Album.foto('🏆', `${p.pais} campeón del mundo`, null, 'feliz'); }),
    op('Apostar al resultado', () => { const m = _plata(100); if (p.dinero < m) return toast('No te alcanza.'); p.dinero -= m; if (R.chance(0.45)) { p.dinero += m * 3; log(`Ganaste la apuesta: ${fmt$(m * 3)}.`, 'bueno'); } else log(`Perdiste la apuesta de ${fmt$(m)}.`, 'malo'); }),
  ]) },
  { id: 'd_inundacion', edad: [5, 100], p: 0.015, fn: p => _m('🌊', 'Lluvias e inundación', `Un fenómeno climático trajo lluvias torrenciales a ${ciudad()}.`, [
    op('Proteger la casa con sacos', () => { mod({ estres: 6, salud: -1 }); log('🌊 Pusiste sacos de arena y salvaste tu casa de la inundación.', 'bueno'); }),
    op('Donar víveres a los damnificados', () => { p.dinero -= _plata(100); mod({ karma: 5 }); log('Donaste víveres a las familias damnificadas.', 'bueno'); }),
    op('Esperar a que pase', () => { if (R.chance(0.3)) { const m = _plata(R.int(800, 5000)); p.dinero -= m; log(`El agua entró a tu casa. Las reparaciones costaron ${fmt$(m)}.`, 'malo'); } else log('La lluvia pasó sin causarte daños.'); }),
  ]) },
);

TITULARES.push(
  () => 'Un robot cirujano realiza su primera operación sin ayuda humana.',
  () => `Se inaugura el metro más moderno del país en ${ciudad()}.`,
  () => 'Un equipo de estudiantes construye un satélite con material reciclado.',
  () => 'Estudio: los perros entienden más de 150 palabras.',
  () => 'Una novela escrita en una servilleta se convierte en éxito de ventas.',
  () => `El mercado central de ${ciudad()} es elegido el mejor de Latinoamérica.`,
  () => 'Descubren una nueva especie de rana en la selva amazónica.',
  () => 'Un hombre devuelve un libro a la biblioteca con 50 años de retraso.',
  () => 'Un chef local gana el premio al mejor restaurante del mundo.',
  () => 'Por primera vez, una mujer de 80 años sube al Everest.',
  () => 'Las ventas de vinilos superan a las de discos compactos.',
  () => `Un festival de cometas llena de colores el cielo de ${ciudad()}.`,
);

/* ---------- Revisiones anuales del contenido nuevo ---------- */
const Contenido = {
  anual() {
    const p = S.p; if (!p.vivo) return;
    const o = p.objetos || {};
    if (o.telescopio && R.chance(0.5)) mod({ inteligencia: 1 });
    if (o.guitarra) { mod({ felicidad: 1 }); Habilidades.ganar('musica', 10, true); }
    if (o.vr) mod({ felicidad: 2 });
    if (o.robot) mod({ estres: -2 });
    if (o.hamaca) mod({ estres: -1 });
    if (o.biblioteca) mod({ inteligencia: 1 });
    if (o.camara && R.chance(0.05)) { mod({ fama: 2 }); log('📷 Una de tus fotos ganó un concurso de fotografía.', 'raro'); }
    // Enfermedades nuevas, sobre todo con la edad o el estrés
    if (R.chance(0.03)) {
      const pool = [[4, 'Alergia severa'], [4, 'Gastritis'], [2, 'Cálculos renales']];
      if (p.trabajo && p.st.estres > 65) pool.push([6, 'Burnout']);
      if (p.edad > 35) pool.push([3, 'Hernia discal']);
      if (p.edad > 55) pool.push([4, 'Artrosis'], [3, 'Cataratas']);
      const n = R.peso(pool);
      if (Salud.contraer(n)) log(`${ENFERMEDADES[n].ic} Te diagnosticaron <b>${n}</b>.`, 'malo');
    }
    // Logros nuevos
    const usados = Object.keys(p.usos || {}).filter(k => k.startsWith('hob_'));
    p.cont.hobbies = [...new Set([...(p.cont.hobbies || []), ...usados])];
    if (p.cont.hobbies.length >= 10) Estado.darLogro('hobbies');
    if (p.mascotas.filter(m => m.vivo).length >= 4) Estado.darLogro('mascotero');
    if ((p.cont.viajes || 0) >= 8) Estado.darLogro('viajero2');
    const r = pareja(); if (r) { if (p.cont.parId !== r.id) { p.cont.parId = r.id; p.cont.parDesde = S.anio; } if (S.anio - p.cont.parDesde >= 50) Estado.darLogro('bodasOro'); }
    if (p.rel.filter(x => x.tipo === 'nieto').length >= 6) Estado.darLogro('abuelaz');
    if (p.edad >= 90 && p.st.salud >= 60) Estado.darLogro('nonagenario');
    if (p.st.estres <= 0 && p.st.felicidad >= 100) Estado.darLogro('zen');
    if (p.st.karma >= 100) Estado.darLogro('filantropo');
  },
};
