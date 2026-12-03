'use strict';
/* =========================================================
   GUÍA: "¿Qué hago ahora?" (sugerencias según tu situación)
   y buscador de acciones para encontrar cualquier cosa.
   ========================================================= */
const RUTAS_OBJETIVO = {
  millonario: ['💼 Busca un empleo bien pagado o emprende un negocio', () => S.p.edad >= 18 ? Negocios.crear() : Ocupacion.abrir()],
  multimillonario: ['🏢 Las fortunas grandes vienen de empresas e inversiones', () => Finanzas.panel()],
  famoso: ['📱 Crece en redes, actuación o modelaje', () => Carreras.panelRedes()],
  ceo: ['💼 Carrera ejecutiva (Administración/Economía + MBA) o funda tu empresa', () => Ocupacion.abrir()],
  presidente: ['🏛️ Empieza como concejal y sube peldaño a peldaño', () => Politica.panel()],
  astronauta: ['🚀 Carrera STEM, posgrado y salud de hierro', () => Carreras.panelAstro()],
  supermodelo: ['📸 Busca agencia, mejora tu book y ve a castings', () => Modelaje.panel()],
  director: ['🎬 Funda tu productora y aprende de cada película', () => Cine.panel()],
  realeza: ['🥂 Ve a galas de la alta sociedad', () => Relaciones.panel()],
  capo: ['🕶️ Entra al crimen organizado (con mucho cuidado)', () => Crimen.panelOrg()],
  medico: ['🩺 Estudia Medicina y luego la residencia', () => Ocupacion.abrir()],
  campeon: ['🥊 Inscríbete en un gimnasio de MMA y entrena', () => Carreras.panelLucha()],
  familia: ['💘 Busca pareja, cásate y forma tu familia', () => Relaciones.panel()],
  matusalen: ['🩺 Cuida tu salud: médico, ejercicio, poco estrés', () => Salud.panel()],
  superviviente: ['🎓 Aprende jardinería, mecánica, defensa y primeros auxilios', () => Habilidades.panel()],
  futbolista: ['⚽ Entra a una escuela de fútbol desde niño', () => Futbol.panel()],
  musico: ['🎤 Aprende música y empieza a componer', () => Musica.panel()],
};
const INDICE_ACCIONES = [
  ['Buscar empleo trabajo', '🔎 Buscar empleo', () => Trabajo.buscar()], ['Universidad carrera estudiar', '🏛️ Estudiar una carrera', () => Educacion.elegirCarrera()],
  ['Gimnasio ejercicio salud', '🏋️ Ir al gimnasio', () => Actividades.panel()], ['Médico salud enfermedad terapia', '🩺 Salud y médicos', () => Salud.panel()],
  ['Habilidades cocina música programación', '🎓 Habilidades', () => Habilidades.panel()], ['Casa comprar vivienda', '🏠 Bienes raíces', () => Finanzas.mercado('casa')],
  ['Auto carro vehículo', '🚗 Vehículos', () => Finanzas.mercado('auto')], ['Invertir bolsa cripto acciones', '📈 Inversiones', () => Finanzas.panel()],
  ['Negocio empresa emprender', '🏪 Emprender un negocio', () => Negocios.crear()], ['Tienda comprar objetos', '🛍️ Tienda', () => Tienda.panel()],
  ['Mercado negro ilegal', '🕳️ Mercado negro', () => MercadoNegro.panel()], ['Colección tesoro raro subasta', '🏺 Tu colección', () => Coleccion.panel()],
  ['Citas pareja novio novia amor', '💘 Buscar pareja', () => Relaciones.citas()], ['Amigos', '🙋 Relaciones y amigos', () => Relaciones.panel()],
  ['Barrio vecinos', '🏘️ Tu barrio', () => Barrio.panel()], ['Mascota perro gato', '🐾 Adoptar una mascota', () => Relaciones.adoptarMascota()],
  ['Modelo modelaje casting', '📸 Modelaje', () => Modelaje.panel()], ['Actor actuación audición', '🎭 Actuación', () => Carreras.panelActor()],
  ['Cine película director', '🎬 Dirección de cine', () => Cine.panel()], ['Política elección presidente', '🏛️ Política', () => Politica.panel()],
  ['Astronauta espacio', '🚀 Agencia espacial', () => Carreras.panelAstro()], ['Lucha MMA pelea', '🥊 Lucha profesional', () => Carreras.panelLucha()],
  ['Redes sociales influencer seguidores', '📱 Redes sociales', () => Carreras.panelRedes()], ['Fútbol futbolista', '⚽ Fútbol', () => Futbol.panel()],
  ['Música cantante banda disco', '🎤 Carrera musical', () => Musica.panel()], ['Crimen robar delito', '🦹 Crimen', () => Crimen.panel()],
  ['Organización cártel capo', '🕶️ Crimen organizado', () => Crimen.panelOrg()], ['Doble vida justiciero', '🌑 Doble vida', () => Sombra.panel()],
  ['Emigrar país visa', '🌎 Emigrar', () => Actividades.emigrar()], ['Mudarse vivienda alquiler', '🏡 Mudarse', () => Finanzas.mudarse()],
  ['Vacaciones viajar', '✈️ Vacaciones', () => Actividades.vacaciones()], ['Casino apostar', '🎰 Casino', () => Minijuegos.casino()],
  ['Lotería', '🎟️ Lotería', () => Minijuegos.loteria()], ['Licencia conducir manejo', '🪪 Licencia de conducir', () => Minijuegos.examenManejo()],
  ['Donar caridad', '🎁 Donar', () => Finanzas.donar()], ['Préstamo crédito deuda', '🏦 Préstamo personal', () => Finanzas.prestamo()],
  ['Rasgos talentos', '🧬 Tus rasgos', () => Rasgos.panel()], ['Legado mejoras cintas', '🏛️ Legado', () => Legado.panel()],
  ['Logros', '🏆 Logros', () => Objetivos.panelLogros()], ['Ajustes moneda sonido animaciones', '⚙️ Ajustes', () => Ajustes.panel()],
  ['Exportar guardar partida', '📤 Exportar partida', () => Partidas.exportar()],
  ['Sugerencias ayuda qué hago', '💡 ¿Qué hago ahora?', () => Guia.panel()],
];
const Guia = {
  sugerencias() {
    const p = S.p, out = [];
    const add = (ic, t, s, fn) => out.push({ ic, t, s, fn, cls: out.length === 0 ? 'destacado' : '' });
    if (!p.vivo) return out;
    if (Apocalipsis.activo()) { add('🧟', 'Sobrevive este mes', `Comida ${S.apoc.comida}, agua ${S.apoc.agua}. Usa tus 2 acciones.`, () => Apocalipsis.panel()); return out; }
    if (p.carcel) { add('⛓️', 'Mejora tu conducta para salir antes', 'O arriésgate con una fuga', () => Crimen.panelCarcel()); return out; }
    if (p.st.salud < 40 || p.enf.length) add('🩺', 'Atiende tu salud', p.enf.length ? `Tienes: ${p.enf.map(e => e.n).join(', ')}` : 'Tu salud está baja', () => Salud.panel());
    if (p.st.estres > 70) add('🧘', 'Baja tu estrés', 'Medita, toma vacaciones o ve a terapia', () => Actividades.panel());
    if (p.st.felicidad < 35) add('😔', 'Tu felicidad está baja', 'Pasa tiempo con tu gente o date un gusto', () => Relaciones.panel());
    if (p.dinero < 0) add('💳', 'Estás en números rojos', 'Baja tu estilo de vida o busca más ingresos', () => Finanzas.panel());
    const ob = RUTAS_OBJETIVO[p.objetivo];
    if (ob && !p.objCumplido) add('🎯', `Tu objetivo: ${OBJETIVOS.find(o => o.id === p.objetivo).nombre}`, ob[0], ob[1]);
    if (Educacion.etapaEscolar() && p.edu.notas < 55) add('📖', 'Tus notas están bajas', 'Estudia más este año', () => Ocupacion.abrir());
    if (Educacion.etapaEscolar() && !p.edu.club) add('🎭', 'Únete a un club escolar', 'Te entrena habilidades sin gastar tiempo', () => Ocupacion.abrir());
    if (p.edad >= 18 && !p.trabajo && !p.edu.enCurso && !p.jubilado && !p.esp.politica?.cargo) add('💼', 'No tienes trabajo ni estudios', 'Busca empleo o estudia una carrera', () => Ocupacion.abrir());
    if (p.edad >= 12 && !Object.keys(p.hab || {}).length) add('🎓', 'Aprende una habilidad', 'Abren ingresos y oportunidades', () => Habilidades.panel());
    if (S.caso && S.caso.activo) add('🔎', `${S.caso.apodo} sigue suelto`, 'Investiga el caso', () => Asesino.panelCaso());
    if (p.edad >= 18 && !pareja() && p.edad < 60) add('💘', 'Estás sin pareja', 'Busca el amor (o no, también es válido)', () => Relaciones.citas());
    if (!Tiempo.sinLimite() && Tiempo.restante() > 0) add('⏳', `Te quedan ${Tiempo.restante()} horas libres este año`, 'Si no las usas, se pierden al cumplir años', () => Actividades.panel());
    if (out.length < 2) add('➕', 'Todo en orden', 'Puedes cumplir años tranquilamente', () => { Panel.cerrar(); Vida.cumplirAnios(); });
    return out.slice(0, 6);
  },
  panel() {
    if (!S || !S.p) return;
    Panel.abrir('¿Qué hago ahora?', () => [
      { ic: '🔍', t: 'Buscar una acción', s: 'Escribe lo que quieres hacer: "casa", "pareja", "fútbol"…', fn: () => this.buscar() },
      { sec: 'Sugerencias para ti' },
      ...this.sugerencias(),
    ]);
  },
  buscar() {
    const norm = t => t.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
    const pintar = q => INDICE_ACCIONES.filter(([kw, t]) => !q || norm(kw + ' ' + t).includes(norm(q))).slice(0, 8).map(([, t], i) => `<button class="btn sec" data-r="${INDICE_ACCIONES.findIndex(x => x[1] === t)}">${t}</button>`).join('') || '<p class="nota">Nada coincide. Prueba con otra palabra.</p>';
    Modal.mostrar({
      ic: '🔍', titulo: 'Buscar una acción',
      html: `<input type="text" id="m-buscar" placeholder="Ej.: casa, pareja, invertir, fútbol…" autocomplete="off"><div id="m-res" class="m-ops" style="margin-top:8px">${pintar('')}</div>`,
      alAbrir: m => {
        const inp = m.querySelector('#m-buscar'), res = m.querySelector('#m-res');
        const enlazar = () => res.querySelectorAll('[data-r]').forEach(b => b.onclick = () => { const f = INDICE_ACCIONES[+b.dataset.r][2]; Modal.elegir({ fn: () => { Panel.cerrar(); f(); } }); });
        inp.oninput = () => { res.innerHTML = pintar(inp.value); enlazar(); };
        enlazar(); setTimeout(() => inp.focus(), 50);
      },
      opciones: [{ t: 'Cerrar' }],
    });
  },
};
