'use strict';
/* =========================================================
   MINIJUEGOS INTERACTIVOS: se juegan con el dedo y tienen
   efecto en tu vida.
   - Trivia (exámenes del colegio)       - Memoria de cartas
   - Pesca (puntería con tiempo)         - Simón musical (karaoke)
   - Cocina de memoria (recetas)         - Reflejos
   - Ahorcado                            - Rompecabezas deslizante
   - Charla con tu pareja (adivina sus gustos)
   Todo se reúne en Actividades → Sala de juegos, con récords.
   ========================================================= */
const PREGUNTAS = [
  // nivel 0: niñez
  [0, '¿Cuántas patas tiene una araña?', '8', ['6', '10', '4']],
  [0, '¿Qué planeta es conocido como el planeta rojo?', 'Marte', ['Júpiter', 'Venus', 'Saturno']],
  [0, '¿Cuál es el océano más grande del mundo?', 'Pacífico', ['Atlántico', 'Índico', 'Ártico']],
  [0, '¿Qué color sale al mezclar azul y amarillo?', 'Verde', ['Morado', 'Naranja', 'Marrón']],
  [0, '¿Cuál es el animal más grande que existe?', 'La ballena azul', ['El elefante africano', 'La jirafa', 'El tiburón blanco']],
  [0, '¿Cuántos lados tiene un hexágono?', '6', ['5', '8', '7']],
  [0, '¿Cuál es el plural de "lápiz"?', 'Lápices', ['Lápizes', 'Lápises', 'Lápiz']],
  [0, '¿En qué continente está el Perú?', 'América del Sur', ['África', 'Europa', 'Asia']],
  [0, '¿Qué órgano bombea la sangre por el cuerpo?', 'El corazón', ['El hígado', 'Los pulmones', 'El estómago']],
  [0, '¿Cuántos meses tiene un año?', '12', ['10', '13', '11']],
  [0, '¿Qué animal pone huevos?', 'La gallina', ['La vaca', 'El perro', 'El caballo']],
  [0, '¿De qué se alimentan principalmente las abejas?', 'Néctar y polen de las flores', ['Hojas', 'Insectos', 'Semillas']],
  // nivel 1: secundaria
  [1, '¿Quién pintó la Mona Lisa?', 'Leonardo da Vinci', ['Pablo Picasso', 'Vincent van Gogh', 'Miguel Ángel']],
  [1, '¿Cuál es la capital de Japón?', 'Tokio', ['Kioto', 'Osaka', 'Seúl']],
  [1, '¿Cuántos huesos tiene el cuerpo de un adulto?', '206', ['180', '250', '312']],
  [1, '¿En qué año llegó el ser humano a la Luna?', '1969', ['1959', '1975', '1981']],
  [1, '¿Cuál es el símbolo químico del oro?', 'Au', ['Ag', 'Or', 'Go']],
  [1, '¿Quién escribió "Don Quijote de la Mancha"?', 'Miguel de Cervantes', ['Lope de Vega', 'Gabriel García Márquez', 'Jorge Luis Borges']],
  [1, '¿Cuál es la montaña más alta del mundo?', 'El Everest', ['El Aconcagua', 'El K2', 'El Kilimanjaro']],
  [1, '¿Qué civilización construyó Machu Picchu?', 'Los incas', ['Los mayas', 'Los aztecas', 'Los romanos']],
  [1, '¿Cuál es el planeta más grande del sistema solar?', 'Júpiter', ['Saturno', 'Neptuno', 'La Tierra']],
  [1, '¿Qué parte de la planta hace la mayor parte de la fotosíntesis?', 'Las hojas', ['La raíz', 'La flor', 'La semilla']],
  [1, '¿Quién propuso la teoría de la relatividad?', 'Albert Einstein', ['Isaac Newton', 'Charles Darwin', 'Galileo Galilei']],
  [1, '¿Cuál es la raíz cuadrada de 144?', '12', ['14', '11', '16']],
  [1, '¿Cuál es el río más caudaloso del mundo?', 'El Amazonas', ['El Nilo', 'El Misisipi', 'El Danubio']],
  [1, '¿Qué vitamina produce la piel con la luz del sol?', 'Vitamina D', ['Vitamina C', 'Vitamina A', 'Vitamina B12']],
  // nivel 2: adultos
  [2, '¿En qué año cayó el Muro de Berlín?', '1989', ['1991', '1985', '1979']],
  [2, '¿Cuál es el elemento más abundante del universo?', 'El hidrógeno', ['El helio', 'El oxígeno', 'El carbono']],
  [2, '¿Cuál es el único número primo par?', '2', ['4', '0', '6']],
  [2, '¿Qué escritor peruano ganó el Premio Nobel de Literatura en 2010?', 'Mario Vargas Llosa', ['César Vallejo', 'José María Arguedas', 'Julio Ramón Ribeyro']],
  [2, '¿Cuál es el desierto no polar más seco del mundo?', 'Atacama', ['Sahara', 'Gobi', 'Kalahari']],
  [2, '¿Cuál es la capital de Canadá?', 'Ottawa', ['Toronto', 'Montreal', 'Vancouver']],
  [2, '¿Cuál es la capital de Australia?', 'Canberra', ['Sídney', 'Melbourne', 'Perth']],
  [2, '¿Quién escribió "Cien años de soledad"?', 'Gabriel García Márquez', ['Mario Vargas Llosa', 'Pablo Neruda', 'Julio Cortázar']],
  [2, '¿A qué velocidad aproximada viaja la luz?', '300.000 km/s', ['3.000 km/s', '30.000 km/s', '3.000.000 km/s']],
  [2, '¿Qué gas forma la mayor parte del aire?', 'Nitrógeno', ['Oxígeno', 'Dióxido de carbono', 'Argón']],
  [2, '¿Cuántos jugadores tiene un equipo de fútbol en la cancha?', '11', ['10', '12', '9']],
  [2, '¿En qué ciudad está el Coliseo?', 'Roma', ['Atenas', 'Estambul', 'Madrid']],
];
const RECETAS = [
  { n: 'Lomo saltado', ic: '🥩', pasos: ['🥩', '🧅', '🍅', '🍟', '🍚'] },
  { n: 'Ceviche', ic: '🐟', pasos: ['🐟', '🍋', '🧅', '🌶️', '🌽'] },
  { n: 'Pizza casera', ic: '🍕', pasos: ['🌾', '🍅', '🧀', '🍄', '🫒'] },
  { n: 'Panqueques', ic: '🥞', pasos: ['🥚', '🥛', '🌾', '🧈', '🍯'] },
  { n: 'Ensalada fresca', ic: '🥗', pasos: ['🥬', '🥒', '🍅', '🥑', '🫒'] },
  { n: 'Sopa de pollo', ic: '🍲', pasos: ['🍗', '🥕', '🥔', '🧅', '🧂'] },
  { n: 'Batido de frutas', ic: '🥤', pasos: ['🍌', '🍓', '🥛', '🧊', '🍯'] },
];
const PALABRAS = {
  'Animales': ['JAGUAR', 'CÓNDOR', 'ALPACA', 'DELFÍN', 'MARIPOSA', 'TORTUGA', 'PINGÜINO', 'COCODRILO'],
  'Comida': ['CEVICHE', 'EMPANADA', 'CHOCOLATE', 'TAMAL', 'ANTICUCHO', 'GUACAMOLE', 'MAZAMORRA'],
  'Lugares': ['MACHU PICCHU', 'AMAZONAS', 'TITICACA', 'PATAGONIA', 'GALÁPAGOS', 'EVEREST'],
  'Profesiones': ['BOMBERO', 'ASTRONAUTA', 'VETERINARIA', 'ARQUITECTO', 'PANADERO', 'ENFERMERA'],
  'Cosas de casa': ['TELEVISOR', 'REFRIGERADORA', 'ALMOHADA', 'LICUADORA', 'ESCALERA', 'VENTANA'],
};
const TEMAS_CHARLA = [
  ['🎵', 'música'], ['✈️', 'viajes'], ['🎬', 'películas'], ['⚽', 'deportes'], ['🍳', 'cocina'],
  ['🐶', 'animales'], ['📚', 'libros'], ['🎮', 'videojuegos'], ['🌱', 'naturaleza'], ['🔭', 'el espacio'],
  ['🎨', 'arte'], ['💼', 'el trabajo'],
];
const SIMON = [{ c: '#ef4444', f: 262 }, { c: '#3b82f6', f: 330 }, { c: '#22c55e', f: 392 }, { c: '#eab308', f: 523 }];

const Juegos = {
  tok: 0,
  /* Abre la pantalla con título, instrucción y botón para salir */
  marco(titulo, nota, cuerpo, alSalir) {
    const tok = ++this.tok;
    const m = Pantalla.abrir(`<h2>${titulo}</h2><p class="nota">${nota}</p><div class="jg">${cuerpo}</div><button class="btn sec jg-salir">Salir</button>`);
    m.querySelector('.jg-salir').onclick = () => { this.tok++; Pantalla.cerrar(); if (alSalir) alSalir(); };
    const jg = m.querySelector('.jg');
    // Sigue vivo mientras sea el juego actual y su pantalla no se haya cerrado
    return { m, vivo: () => this.tok === tok && (jg.isConnected || !!m.querySelector('#jg-cont')), jg };
  },
  /* Pantalla final con el resultado */
  final(ctx, { ic, titulo, texto, ok }, alFin) {
    if (!ctx.vivo()) return;
    this.tok++;
    if (typeof Sonido !== 'undefined') Sonido.tocar(ok ? 'exito' : 'fallo');
    ctx.m.querySelector('.mj').innerHTML = `<div class="jg-fin ${ok ? 'ok' : ''}"><div class="jg-ic">${ic}</div><h2>${titulo}</h2>${texto}</div><button class="btn ${ok ? 'ok' : ''}" id="jg-cont">Continuar</button>`;
    ctx.m.querySelector('#jg-cont').onclick = () => { Pantalla.cerrar(); if (alFin) alFin(); };
  },
  tras(ctx, ms, fn) { setTimeout(() => { if (ctx.vivo()) fn(); }, Ajustes.reducido() ? Math.min(ms, 500) : ms); },

  /* ---------- Trivia ---------- */
  trivia({ n = 5, nivel = 1, titulo = '📝 Examen', alFin }) {
    const pool = R.shuffle(PREGUNTAS.filter(q => q[0] <= nivel && q[0] >= nivel - 1)).slice(0, n - 1).map(q => ({ q: q[1], ok: q[2], o: R.shuffle([q[2], ...q[3]]) }));
    const a = R.int(3, 12), b = R.int(3, 12); const prod = a * b;
    pool.splice(R.int(0, pool.length), 0, { q: `¿Cuánto es ${a} × ${b}?`, ok: String(prod), o: R.shuffle([...new Set([String(prod), String(prod + a), String(prod - b), String(prod + 10)])]) });
    let i = 0, pts = 0;
    const ctx = this.marco(titulo, 'Responde antes de que se acabe el tiempo.', '<div class="jg-barra"><i></i></div><div class="jg-preg"></div><div class="jg-ops"></div><div class="jg-marcador"></div>', () => alFin && alFin({ pts, max: n, salio: true }));
    const sig = () => {
      if (i >= pool.length) return this.final(ctx, { ic: pts >= n - 1 ? '🏆' : pts >= n / 2 ? '📗' : '📕', titulo: `${pts} de ${n} correctas`, texto: `<p>${pts === n ? '¡Perfecto! Ni una sola falla.' : pts >= n / 2 ? 'Buen resultado.' : 'Hay que estudiar más.'}</p>`, ok: pts >= n / 2 }, () => alFin && alFin({ pts, max: n }));
      const q = pool[i], seg = 15;
      ctx.jg.querySelector('.jg-preg').innerHTML = `<small>Pregunta ${i + 1} de ${n}</small><p><b>${q.q}</b></p>`;
      ctx.jg.querySelector('.jg-marcador').textContent = `✅ ${pts}`;
      const barra = ctx.jg.querySelector('.jg-barra i'); barra.style.transition = 'none'; barra.style.width = '100%'; void barra.offsetWidth; barra.style.transition = `width ${seg}s linear`; barra.style.width = '0%';
      let respondida = false;
      const responder = (t, btn) => {
        if (respondida || !ctx.vivo()) return; respondida = true;
        const bien = t === q.ok; if (bien) pts++;
        if (typeof Sonido !== 'undefined') Sonido.tocar(bien ? 'paso' : 'fallo');
        ctx.jg.querySelectorAll('.jg-ops button').forEach(b => { b.disabled = true; if (b.dataset.t === q.ok) b.classList.add('bien'); });
        if (btn && !bien) btn.classList.add('mal');
        i++; this.tras(ctx, 900, sig);
      };
      const ops = ctx.jg.querySelector('.jg-ops');
      ops.innerHTML = q.o.map(t => `<button class="btn sec" data-t="${esc(t)}">${esc(t)}</button>`).join('');
      ops.querySelectorAll('button').forEach(b => b.onclick = () => responder(b.dataset.t, b));
      const yo = i; setTimeout(() => { if (ctx.vivo() && i === yo && !respondida) responder(null, null); }, seg * 1000);
    };
    sig();
    return ctx;
  },

  /* ---------- Memoria de cartas ---------- */
  memorama({ pares = 6, alFin }) {
    const caras = R.shuffle(['🍎', '🐶', '🚗', '⭐', '🎈', '🌵', '🦋', '🍕', '⚽', '🎸', '🌙', '🐙']).slice(0, pares);
    const cartas = R.shuffle([...caras, ...caras]);
    let abiertas = [], hechas = 0, movs = 0, bloqueo = false;
    const ctx = this.marco('🃏 Memoria', 'Encuentra todas las parejas con la menor cantidad de intentos.', `<div class="jg-marcador">Intentos: 0</div><div class="jg-cartas">${cartas.map((c, i) => `<button class="carta" data-i="${i}" aria-label="Carta"><span>${c}</span></button>`).join('')}</div>`, () => alFin && alFin({ pts: 0, movs, salio: true }));
    ctx.jg.querySelectorAll('.carta').forEach(b => b.onclick = () => {
      if (bloqueo || b.classList.contains('vista') || b.classList.contains('par')) return;
      b.classList.add('vista'); abiertas.push(b);
      if (abiertas.length < 2) return;
      movs++; ctx.jg.querySelector('.jg-marcador').textContent = `Intentos: ${movs}`;
      const [x, y] = abiertas; abiertas = [];
      if (cartas[x.dataset.i] === cartas[y.dataset.i]) {
        x.classList.add('par'); y.classList.add('par'); hechas++;
        if (typeof Sonido !== 'undefined') Sonido.tocar('paso');
        if (hechas === pares) this.tras(ctx, 500, () => { const ok = movs <= pares * 2; this.final(ctx, { ic: ok ? '🧠' : '🃏', titulo: `¡Completado en ${movs} intentos!`, texto: `<p>${movs <= pares + 2 ? 'Memoria de elefante.' : ok ? 'Muy bien.' : 'Lo lograste, aunque costó.'}</p>`, ok }, () => alFin && alFin({ pts: Math.max(0, pares * 3 - movs), movs, ok })); });
      } else { bloqueo = true; this.tras(ctx, 800, () => { x.classList.remove('vista'); y.classList.remove('vista'); bloqueo = false; }); }
    });
    return ctx;
  },

  /* ---------- Pesca ---------- */
  pesca({ alFin }) {
    const tiros = 3, peces = [];
    let t = 0, pos = 0, dir = 1, vel = 1.1, zona = 0, ancho = 16, anim;
    const ctx = this.marco('🎣 De pesca', 'Toca "¡Tirar!" cuando el anzuelo esté sobre la zona verde. Tienes 3 intentos.', `<div class="jg-agua"><div class="jg-zona"></div><div class="jg-anzuelo">🪝</div></div><div class="jg-marcador">Intento 1 de ${tiros}</div><div class="jg-red"></div><button class="btn" id="jg-tirar">🎣 ¡Tirar!</button>`, () => { cancelAnimationFrame(anim); alFin && alFin({ pts: 0, peces, salio: true }); });
    const zonaEl = ctx.jg.querySelector('.jg-zona'), anz = ctx.jg.querySelector('.jg-anzuelo');
    const nueva = () => { ancho = 18 - t * 3; zona = R.int(5, 95 - ancho); zonaEl.style.left = zona + '%'; zonaEl.style.width = ancho + '%'; vel = 1.1 + t * 0.45; };
    const mover = () => { if (!ctx.vivo()) return; pos += dir * vel; if (pos >= 100 || pos <= 0) { dir *= -1; pos = clamp(pos, 0, 100); } anz.style.left = `calc(${pos}% - 12px)`; anim = requestAnimationFrame(mover); };
    nueva(); mover();
    ctx.jg.querySelector('#jg-tirar').onclick = () => {
      if (t >= tiros) return;
      const centro = zona + ancho / 2, d = Math.abs(pos - centro), dentro = pos >= zona && pos <= zona + ancho;
      const pez = !dentro ? null : d < ancho * 0.15 ? R.pick(['🐟 una trucha enorme', '🐠 un pez dorado gigante', '🦈 ¡un pequeño tiburón!']) : d < ancho * 0.35 ? R.pick(['🐟 una buena trucha', '🐡 un pez globo', '🐟 un pejerrey grande']) : R.pick(['🐟 un pececito', '🦐 un camarón', '🐟 una sardina']);
      peces.push(pez);
      ctx.jg.querySelector('.jg-red').innerHTML = peces.map(x => `<div>${x ? x : '💨 Se escapó'}</div>`).join('');
      if (typeof Sonido !== 'undefined') Sonido.tocar(pez ? 'moneda' : 'fallo');
      t++;
      if (t >= tiros) { cancelAnimationFrame(anim); const n = peces.filter(Boolean).length; return this.tras(ctx, 700, () => this.final(ctx, { ic: n >= 2 ? '🎣' : '🪣', titulo: n ? `Pescaste ${n} ${n === 1 ? 'pez' : 'peces'}` : 'No pescaste nada', texto: `<p>${peces.filter(Boolean).join(', ') || 'Al menos el paisaje era bonito.'}</p>`, ok: n >= 2 }, () => alFin && alFin({ pts: n, peces: peces.filter(Boolean) }))); }
      ctx.jg.querySelector('.jg-marcador').textContent = `Intento ${t + 1} de ${tiros}`; nueva();
    };
    return ctx;
  },

  /* ---------- Simón musical ---------- */
  simon({ alFin, max = 12 }) {
    const sec = []; let paso = 0, turno = false, ronda = 0;
    const ctx = this.marco('🎤 Simón musical', 'Escucha la melodía y repítela tocando los colores en el mismo orden.', `<div class="jg-marcador">Ronda 0</div><div class="jg-simon">${SIMON.map((s, i) => `<button data-i="${i}" style="background:${s.c}" aria-label="Nota ${i + 1}"></button>`).join('')}</div>`, () => alFin && alFin({ pts: ronda, salio: true }));
    const pads = [...ctx.jg.querySelectorAll('.jg-simon button')];
    const brillar = i => { pads[i].classList.add('on'); if (typeof Sonido !== 'undefined' && Ajustes.get('sonido')) Sonido.nota(SIMON[i].f, 0, 0.35, 'triangle', 0.09); setTimeout(() => pads[i] && pads[i].classList.remove('on'), 300); };
    const nueva = () => {
      if (!ctx.vivo()) return;
      ronda = sec.length; ctx.jg.querySelector('.jg-marcador').textContent = `Ronda ${ronda + 1} · escucha…`;
      sec.push(R.int(0, 3)); turno = false; paso = 0;
      sec.forEach((n, k) => this.tras(ctx, 600 + k * 520, () => brillar(n)));
      this.tras(ctx, 600 + sec.length * 520, () => { turno = true; ctx.jg.querySelector('.jg-marcador').textContent = `Ronda ${sec.length} · ¡tu turno!`; });
    };
    pads.forEach(b => b.onclick = () => {
      if (!turno) return;
      const i = +b.dataset.i; brillar(i);
      if (i !== sec[paso]) { turno = false; ronda = sec.length - 1; return this.tras(ctx, 500, () => this.final(ctx, { ic: ronda >= 8 ? '🌟' : '🎵', titulo: `Llegaste a la ronda ${ronda}`, texto: `<p>${ronda >= 8 ? '¡Oído absoluto!' : ronda >= 5 ? 'Muy afinad' + gx(S.p, 'o', 'a') + '.' : 'Desafinaste un poco.'}</p>`, ok: ronda >= 5 }, () => alFin && alFin({ pts: ronda }))); }
      paso++;
      if (paso === sec.length) { turno = false; if (sec.length >= max) { ronda = max; return this.tras(ctx, 500, () => this.final(ctx, { ic: '🏆', titulo: '¡Melodía perfecta!', texto: `<p>Completaste las ${max} rondas.</p>`, ok: true }, () => alFin && alFin({ pts: max }))); } this.tras(ctx, 700, nueva); }
    });
    this.tras(ctx, 400, nueva);
    return ctx;
  },

  /* ---------- Cocina de memoria ---------- */
  cocina({ alFin }) {
    const rec = R.pick(RECETAS), extra = R.shuffle(['🧄', '🥕', '🍫', '🐙', '🍞', '🥓', '🍆', '🧂', '🍓', '🥚'].filter(x => !rec.pasos.includes(x))).slice(0, 4);
    let paso = 0, errores = 0;
    const ctx = this.marco(`${rec.ic} ${rec.n}`, 'Memoriza el orden de los ingredientes. Luego agrégalos en el mismo orden.', `<div class="jg-receta">${rec.pasos.map(x => `<span>${x}</span>`).join('<i>→</i>')}</div><div class="jg-marcador">Memoriza…</div><div class="jg-olla">🍳</div><div class="jg-ingr"></div>`, () => alFin && alFin({ pts: 0, salio: true }));
    this.tras(ctx, 3500, () => {
      ctx.jg.querySelector('.jg-receta').innerHTML = rec.pasos.map(() => '<span>❔</span>').join('<i>→</i>');
      ctx.jg.querySelector('.jg-marcador').textContent = 'Paso 1: ¿qué va primero?';
      const box = ctx.jg.querySelector('.jg-ingr');
      box.innerHTML = R.shuffle([...rec.pasos, ...extra]).map(x => `<button data-x="${x}">${x}</button>`).join('');
      box.querySelectorAll('button').forEach(b => b.onclick = () => {
        if (paso >= rec.pasos.length || b.disabled) return;
        if (b.dataset.x === rec.pasos[paso]) {
          b.disabled = true; b.classList.add('bien');
          ctx.jg.querySelectorAll('.jg-receta span')[paso].textContent = b.dataset.x; paso++;
          ctx.jg.querySelector('.jg-olla').textContent = paso < rec.pasos.length ? '🍳' : '🍽️';
          if (typeof Sonido !== 'undefined') Sonido.tocar('paso');
          if (paso === rec.pasos.length) return this.tras(ctx, 600, () => this.final(ctx, { ic: errores === 0 ? '👨‍🍳' : '🍽️', titulo: errores === 0 ? '¡Plato perfecto!' : `Listo, con ${errores} ${errores === 1 ? 'error' : 'errores'}`, texto: `<p>${errores === 0 ? `Tu ${rec.n.toLowerCase()} quedó de restaurante.` : `Tu ${rec.n.toLowerCase()} está rico… dentro de todo.`}</p>`, ok: errores <= 1 }, () => alFin && alFin({ pts: Math.max(0, 5 - errores * 2), errores, plato: rec.n })));
          ctx.jg.querySelector('.jg-marcador').textContent = `Paso ${paso + 1}`;
        } else {
          errores++; b.classList.add('mal'); setTimeout(() => b.classList.remove('mal'), 400);
          if (typeof Sonido !== 'undefined') Sonido.tocar('fallo');
          if (errores >= 3) { paso = rec.pasos.length; this.tras(ctx, 500, () => this.final(ctx, { ic: '🔥', titulo: '¡Se quemó!', texto: `<p>Demasiados errores: tu ${rec.n.toLowerCase()} terminó en la basura.</p>`, ok: false }, () => alFin && alFin({ pts: 0, errores, plato: rec.n }))); }
        }
      });
    });
    return ctx;
  },

  /* ---------- Reflejos ---------- */
  reflejos({ alFin, rondas = 3 }) {
    const tiempos = []; let estado = 'espera', t0 = 0, falsos = 0;
    const ctx = this.marco('⚡ Reflejos', `Toca el recuadro en cuanto se ponga verde. ${rondas} rondas.`, '<button class="jg-reflejo" id="jg-pad">Prepárate…</button><div class="jg-marcador"></div>', () => alFin && alFin({ pts: 0, salio: true }));
    const pad = ctx.jg.querySelector('#jg-pad');
    const ronda = () => {
      estado = 'rojo'; pad.className = 'jg-reflejo rojo'; pad.textContent = 'Espera…';
      const yo = tiempos.length + falsos;
      setTimeout(() => { if (!ctx.vivo() || estado !== 'rojo' || tiempos.length + falsos !== yo) return; estado = 'verde'; pad.className = 'jg-reflejo verde'; pad.textContent = '¡YA!'; t0 = performance.now(); }, R.int(1200, 3200));
    };
    const terminar = () => {
      const media = tiempos.length ? Math.round(tiempos.reduce((a, b) => a + b, 0) / tiempos.length) : 999;
      const ok = media < 380;
      this.final(ctx, { ic: media < 280 ? '⚡' : ok ? '👍' : '🐢', titulo: tiempos.length ? `Promedio: ${media} ms` : 'Te adelantaste siempre', texto: `<p>${media < 280 ? '¡Reflejos de piloto!' : ok ? 'Buenos reflejos.' : 'Un poco lento hoy.'}${falsos ? ` (${falsos} salida${falsos > 1 ? 's' : ''} en falso)` : ''}</p>`, ok }, () => alFin && alFin({ pts: ok ? 1 : 0, media }));
    };
    pad.onclick = () => {
      if (estado === 'verde') { const ms = Math.round(performance.now() - t0); tiempos.push(ms); estado = 'espera'; pad.className = 'jg-reflejo'; pad.textContent = `${ms} ms`; ctx.jg.querySelector('.jg-marcador').textContent = tiempos.map(x => x + ' ms').join(' · '); }
      else if (estado === 'rojo') { falsos++; estado = 'espera'; pad.className = 'jg-reflejo'; pad.textContent = '¡Muy pronto!'; if (typeof Sonido !== 'undefined') Sonido.tocar('fallo'); }
      else return;
      if (tiempos.length + falsos >= rondas) return this.tras(ctx, 700, terminar);
      this.tras(ctx, 900, ronda);
    };
    this.tras(ctx, 800, ronda);
    return ctx;
  },

  /* ---------- Ahorcado ---------- */
  ahorcado({ alFin }) {
    const cat = R.pick(Object.keys(PALABRAS)), palabra = R.pick(PALABRAS[cat]);
    const base = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '');
    const usadas = new Set(); let errores = 0, fin = false;
    const ETAPAS = ['😀', '🙂', '😐', '😟', '😨', '😱', '💀'];
    const ctx = this.marco('🔤 Ahorcado', `Categoría: <b>${cat}</b>. Tienes 6 vidas.`, `<div class="jg-ahorcado">😀</div><div class="jg-palabra"></div><div class="jg-teclado">${'ABCDEFGHIJKLMNÑOPQRSTUVWXYZ'.split('').map(l => `<button data-l="${l}">${l}</button>`).join('')}</div>`, () => alFin && alFin({ pts: 0, salio: true }));
    const pintar = () => { ctx.jg.querySelector('.jg-palabra').innerHTML = palabra.split('').map(c => c === ' ' ? '<i></i>' : `<span>${usadas.has(c === 'Ñ' ? 'Ñ' : base(c)) || fin ? c : ''}</span>`).join(''); ctx.jg.querySelector('.jg-ahorcado').textContent = ETAPAS[errores]; };
    pintar();
    ctx.jg.querySelectorAll('.jg-teclado button').forEach(b => b.onclick = () => {
      if (fin || b.disabled) return;
      const l = b.dataset.l; usadas.add(l); b.disabled = true;
      const esta = palabra.split('').some(c => (c === 'Ñ' ? 'Ñ' : base(c)) === l);
      b.classList.add(esta ? 'bien' : 'mal'); if (!esta) errores++;
      const gano = palabra.split('').every(c => c === ' ' || usadas.has(c === 'Ñ' ? 'Ñ' : base(c)));
      if (gano || errores >= 6) { fin = true; pintar(); return this.tras(ctx, 800, () => this.final(ctx, { ic: gano ? '🎉' : '💀', titulo: gano ? '¡Adivinaste!' : 'Te quedaste sin vidas', texto: `<p>La palabra era <b>${palabra}</b>.</p>`, ok: gano }, () => alFin && alFin({ pts: gano ? 6 - errores : 0, gano }))); }
      pintar();
    });
    return ctx;
  },

  /* ---------- Rompecabezas deslizante ---------- */
  puzzle({ alFin }) {
    const tema = R.pick([['🌅', ['🌄', '☀️', '🌤️', '🏔️', '🌲', '🏞️', '🌊', '🐟']], ['🐾', ['🐶', '🐱', '🐭', '🐹', '🐰', '🦊', '🐻', '🐼']], ['🍓', ['🍓', '🍊', '🍋', '🍏', '🫐', '🍇', '🍑', '🍍']]]);
    let celdas = [...tema[1], null], movs = 0;
    const adyacentes = v => [v - 3, v + 3, v % 3 ? v - 1 : -1, v % 3 < 2 ? v + 1 : -1].filter(x => x >= 0 && x < 9);
    // Mezcla con movimientos válidos (siempre tiene solución) sin deshacer el anterior
    const meta0 = [...tema[1], null], desorden = () => celdas.filter((c, i) => c !== meta0[i]).length;
    let previo = -1;
    for (let k = 0; k < 200 || desorden() < 6; k++) { const v = celdas.indexOf(null), a = R.pick(adyacentes(v).filter(x => x !== previo)); [celdas[v], celdas[a]] = [celdas[a], celdas[v]]; previo = v; if (k > 400) break; }
    const meta = [...tema[1], null];
    const ctx = this.marco('🧩 Rompecabezas', 'Ordena las fichas como en el modelo tocando las que están junto al hueco.', `<div class="jg-modelo">${meta.map(x => `<span>${x || ''}</span>`).join('')}</div><div class="jg-marcador">Movimientos: 0</div><div class="jg-puzzle"></div>`, () => alFin && alFin({ pts: 0, salio: true }));
    const pintar = () => {
      const g = ctx.jg.querySelector('.jg-puzzle');
      g.innerHTML = celdas.map((c, i) => `<button data-i="${i}" class="${c ? '' : 'hueco'}" ${c ? '' : 'disabled'}>${c || ''}</button>`).join('');
      g.querySelectorAll('button[data-i]').forEach(b => b.onclick = () => {
        const i = +b.dataset.i, v = celdas.indexOf(null);
        if (!adyacentes(v).includes(i)) return;
        [celdas[v], celdas[i]] = [celdas[i], celdas[v]]; movs++;
        ctx.jg.querySelector('.jg-marcador').textContent = `Movimientos: ${movs}`;
        if (celdas.every((c, k) => c === meta[k])) { pintar(); return this.tras(ctx, 500, () => this.final(ctx, { ic: tema[0], titulo: `¡Resuelto en ${movs} movimientos!`, texto: `<p>${movs < 40 ? 'Mente brillante.' : 'Paciencia de santo.'}</p>`, ok: true }, () => alFin && alFin({ pts: Math.max(1, 60 - movs), movs }))); }
        pintar();
      });
    };
    pintar();
    return ctx;
  },

  /* ---------- Charla con tu pareja ---------- */
  gustos(r) {
    if (!r.gustos) { const t = R.shuffle(TEMAS_CHARLA.map(x => x[1])); r.gustos = { ama: t.slice(0, 2), odia: t.slice(2, 3), sabes: [] }; }
    return r.gustos;
  },
  charla({ r, alFin }) {
    const g = this.gustos(r); let ronda = 0, pts = 0;
    const ctx = this.marco(`💬 Charla con ${esc(r.nombre)}`, 'Elige de qué hablar. Fíjate en su reacción para descubrir lo que le gusta.', `<div class="jg-cita"><div class="cara">${avatarDe(r)}</div><div class="jg-reac">🙂</div></div><div class="jg-dice"></div><div class="jg-marcador">Ronda 1 de 4</div><div class="jg-ops"></div>`, () => alFin && alFin({ pts, salio: true }));
    const FR = { ama: ['¡Me encanta hablar de eso!', '¡No paro de pensar en eso!', '¿En serio a ti también te gusta?'], odia: ['Ugh… ¿podemos hablar de otra cosa?', 'Eso me aburre muchísimo.', 'Mejor cambiemos de tema.'], meh: ['Ah, sí… interesante.', 'Mmm, puede ser.', 'No sé mucho de eso.'] };
    const sig = () => {
      if (ronda >= 4) return this.final(ctx, { ic: pts >= 6 ? '😍' : pts >= 2 ? '😊' : '😕', titulo: pts >= 6 ? '¡Conexión total!' : pts >= 2 ? 'Buena charla' : 'Charla incómoda', texto: `<p>${g.sabes.length ? `Ahora sabes que a ${esc(r.nombre)} le encanta: <b>${g.sabes.join(', ')}</b>.` : 'Todavía no descubres qué le apasiona.'}</p>`, ok: pts >= 2 }, () => alFin && alFin({ pts }));
      ctx.jg.querySelector('.jg-marcador').textContent = `Ronda ${ronda + 1} de 4`;
      const ops = R.shuffle(TEMAS_CHARLA).slice(0, 3), box = ctx.jg.querySelector('.jg-ops');
      box.innerHTML = ops.map(([ic, t]) => `<button class="btn sec" data-t="${t}">${ic} Hablar ${t.startsWith('el ') ? 'del ' + t.slice(3) : 'de ' + t}${g.sabes.includes(t) ? ' 💖' : ''}</button>`).join('');
      box.querySelectorAll('button').forEach(b => b.onclick = () => {
        box.querySelectorAll('button').forEach(x => x.disabled = true);
        const t = b.dataset.t, tipo = g.ama.includes(t) ? 'ama' : g.odia.includes(t) ? 'odia' : 'meh';
        pts += { ama: 3, odia: -2, meh: 0 }[tipo];
        if (tipo === 'ama' && !g.sabes.includes(t)) g.sabes.push(t);
        ctx.jg.querySelector('.jg-reac').textContent = { ama: '😍', odia: '😒', meh: '😐' }[tipo];
        ctx.jg.querySelector('.jg-dice').innerHTML = `<p>"${R.pick(FR[tipo])}"</p>`;
        if (typeof Sonido !== 'undefined') Sonido.tocar(tipo === 'ama' ? 'amor' : tipo === 'odia' ? 'fallo' : 'paso');
        ronda++; this.tras(ctx, 1100, sig);
      });
    };
    sig();
    return ctx;
  },
};

/* =========================================================
   Recompensas, récords y la Sala de juegos
   ========================================================= */
const CLAVE_RECORDS = 'otravida_records';
const Interactivos = {
  records() { try { return JSON.parse(localStorage.getItem(CLAVE_RECORDS)) || {}; } catch (e) { return {}; } },
  record(id, v, menorMejor) {
    const r = this.records(), viejo = r[id];
    if (viejo == null || (menorMejor ? v < viejo : v > viejo)) { r[id] = v; try { localStorage.setItem(CLAVE_RECORDS, JSON.stringify(r)); } catch (e) {} if (viejo != null) toast('🏅 ¡Nuevo récord!'); }
  },
  /* Solo 3 partidas con premio por juego y año: después, solo por diversión */
  conPremio(id) { return usosRestantes('jg_' + id, 3) > 0; },
  jugado(id) {
    const p = S.p; p.cont.juegos = p.cont.juegos || [];
    if (!p.cont.juegos.includes(id)) p.cont.juegos.push(id);
    if (p.cont.juegos.length >= 8) Estado.darLogro('jugon');
    if (['carrera3d', 'torre3d', 'vuelo3d'].every(j => p.cont.juegos.includes(j))) Estado.darLogro('arcade3d');
  },
  lanzar(id, premio) {
    const p = S.p, pr = premio && this.conPremio(id);
    const fin = (fn) => r => { if (r.salio) return; this.jugado(id); if (pr) { usar('jg_' + id, 3); fn(r); } else log(`🕹️ Jugaste ${JUEGOS_SALA.find(j => j.id === id).n.toLowerCase()} solo por diversión.`, 'gris'); actualizar(); };
    const nivel = p.edad < 12 ? 0 : p.edad < 18 ? 1 : 2;
    switch (id) {
      case 'trivia': return Juegos.trivia({ nivel, titulo: '📝 Trivia', alFin: fin(r => { this.record('trivia', r.pts); mod({ inteligencia: r.pts >= 4 ? 2 : r.pts >= 3 ? 1 : 0, felicidad: r.pts >= 3 ? 2 : -1 }); if (r.pts === r.max) Estado.darLogro('cerebrito'); log(`📝 Acertaste ${r.pts} de ${r.max} preguntas de trivia.`, r.pts >= 3 ? 'bueno' : ''); }) });
      case 'memoria': return Juegos.memorama({ pares: p.edad < 8 ? 4 : 6, alFin: fin(r => { this.record('memoria', r.movs, true); mod({ inteligencia: r.ok ? 1 : 0, estres: -2, felicidad: 2 }); log(`🃏 Completaste el juego de memoria en ${r.movs} intentos.`, r.ok ? 'bueno' : ''); }) });
      case 'pesca': return Juegos.pesca({ alFin: fin(r => { this.record('pesca', r.pts); mod({ estres: -4, felicidad: 2 + r.pts }); if (r.pts >= 2 && p.edad >= 16) { const m = Math.round(r.pts * 15 * eco()); p.dinero += m; log(`🎣 Pescaste ${r.peces.join(', ')} y vendiste lo que sobró por ${fmt$(m)}.`, 'bueno'); } else log(r.pts ? `🎣 Pescaste ${r.peces.join(', ')}.` : '🎣 Fuiste de pesca y no picó nada.'); }) });
      case 'simon': return Juegos.simon({ alFin: fin(r => { this.record('simon', r.pts); Habilidades.ganar('musica', 8 + r.pts * 5, true); mod({ felicidad: Math.min(6, r.pts) }); if (r.pts >= 9) { mod({ fama: 1 }); log(`🎤 Cantaste sin desafinar ni una vez (ronda ${r.pts}). Te grabaron y gustó.`, 'raro'); } else log(`🎤 Practicaste canto y llegaste a la ronda ${r.pts}.`); }) });
      case 'cocina': return Juegos.cocina({ alFin: fin(r => { this.record('cocina', r.pts); Habilidades.ganar('cocina', 10 + r.pts * 8, true); mod({ felicidad: r.pts >= 3 ? 4 : 0 }); log(r.pts >= 3 ? `🍽️ Cocinaste ${r.plato.toLowerCase()} y todos repitieron.` : r.pts ? `🍽️ Tu ${r.plato.toLowerCase()} quedó pasable.` : `🔥 Se te quemó ${r.plato.toLowerCase()}.`, r.pts >= 3 ? 'bueno' : r.pts ? '' : 'malo'); }) });
      case 'reflejos': return Juegos.reflejos({ alFin: fin(r => { this.record('reflejos', r.media, true); mod({ salud: r.pts, felicidad: 1 }); log(`⚡ Tu tiempo de reacción: ${r.media} ms.`); }) });
      case 'ahorcado': return Juegos.ahorcado({ alFin: fin(r => { this.record('ahorcado', r.pts); mod({ inteligencia: r.gano ? 1 : 0, felicidad: r.gano ? 2 : 0 }); log(r.gano ? '🔤 Ganaste una partida de ahorcado.' : '🔤 Perdiste una partida de ahorcado.'); }) });
      case 'puzzle': return Juegos.puzzle({ alFin: fin(r => { this.record('puzzle', r.movs, true); mod({ inteligencia: 1, estres: -3 }); log(`🧩 Resolviste un rompecabezas en ${r.movs} movimientos.`, 'bueno'); }) });
      case 'carrera3d': return Arcade3D.carrera({ alFin: fin(r => { this.record('carrera3d', r.pts); if (r.pts >= 1500) Estado.darLogro('velocista'); mod({ felicidad: Math.min(6, 1 + Math.round(r.pts / 400)), estres: -3 }); log(`🏎️ Corriste en la Carrera Neón: ${r.pts} puntos y ${r.monedas} monedas.`, r.pts > 600 ? 'bueno' : 'info'); }) });
      case 'torre3d': return Arcade3D.torre({ alFin: fin(r => { this.record('torre3d', r.pts); if (r.pts >= 25) Estado.darLogro('rascacielos'); mod({ inteligencia: r.pts >= 15 ? 1 : 0, estres: -3, felicidad: r.pts >= 12 ? 3 : 1 }); log(`🏗️ Apilaste una torre de ${r.pts} pisos.`, r.pts >= 12 ? 'bueno' : 'info'); }) });
      case 'vuelo3d': return Arcade3D.vuelo({ alFin: fin(r => { this.record('vuelo3d', r.pts); if (r.pts >= 30) Estado.darLogro('piloto_elite'); mod({ estres: -5, felicidad: r.pts >= 12 ? 4 : 1 }); log(`🛩️ Volaste entre las nubes y pasaste ${r.pts} aros.`, r.pts >= 12 ? 'bueno' : 'info'); }) });
      case 'espacio3d': return Arcade3D.espacio({ alFin: fin(r => { this.record('espacio3d', r.pts); if (r.rescates >= 3) Estado.darLogro('rescatista'); mod({ felicidad: Math.min(7, 2 + Math.round(r.pts / 600)), estres: -4 }); log(`🚀 Patrullaste el espacio: ${r.pts} puntos${r.rescates ? ` y ${r.rescates} astronautas rescatados` : ''}.`, r.pts > 900 ? 'bueno' : 'info'); }) });
      case 'charla': { const pa = pareja(); if (!pa) return toast('Necesitas tener pareja.'); return Juegos.charla({ r: pa, alFin: fin(r => { pa.cercania = clamp(pa.cercania + Math.max(-6, Math.min(12, r.pts * 2))); if (pa.chispa != null) pa.chispa = clamp(pa.chispa + Math.max(0, r.pts)); mod({ felicidad: r.pts >= 2 ? 3 : -1 }); log(r.pts >= 6 ? `💬 Tuviste una charla increíble con ${pa.nombre}.` : r.pts >= 2 ? `💬 Charlaste con ${pa.nombre} un buen rato.` : `💬 La charla con ${pa.nombre} fue un poco incómoda.`, r.pts >= 2 ? 'bueno' : ''); }) }); }
    }
  },
  /* Examen del colegio: cambia tus notas de verdad */
  examen() {
    const p = S.p;
    if (!usar('examenJ', 2)) return;
    Juegos.trivia({ nivel: p.edad < 12 ? 0 : 1, titulo: '📝 Examen del colegio', alFin: r => {
      if (r.salio) { p.edu.notas = clamp(p.edu.notas - 4); log('📝 Te fuiste del examen sin terminarlo.', 'malo'); return actualizar(); }
      const d = (r.pts - 2.5) * 4; p.edu.notas = clamp(p.edu.notas + d);
      mod({ inteligencia: r.pts >= 4 ? 1 : 0, estres: r.pts < 3 ? 4 : -2 });
      if (r.pts === r.max) Estado.darLogro('cerebrito');
      log(`📝 Sacaste ${Math.round(r.pts / r.max * 20)}/20 en el examen. ${d > 0 ? 'Tus notas subieron.' : 'Tus notas bajaron.'}`, d > 0 ? 'bueno' : 'malo');
      this.jugado('trivia'); actualizar();
    } });
  },
  panel() {
    Panel.abrir('Sala de juegos', () => {
      const p = S.p, rec = this.records();
      return [{ info: 'Minijuegos que se juegan con el dedo. Las 3 primeras partidas de cada juego por año tienen premio; después puedes seguir jugando por diversión.' },
        ...JUEGOS_SALA.filter(j => p.edad >= j.edad && (!j.cond || j.cond())).sort((a, b) => !!b.tresD - !!a.tresD).flatMap((j, i, l) => [...(i === 0 && j.tresD ? [{ sec: '🕶️ Arcade 3D' }] : []), ...(!j.tresD && (i === 0 || l[i - 1].tresD) ? [{ sec: '🕹️ Clásicos' }] : []), j]).map(j => j.sec ? j : ({ cls: j.tresD ? 'tres-d' : '', ic: j.ic, t: j.n, s: `${j.d}${rec[j.id] != null ? ` · récord: ${j.fmt ? j.fmt(rec[j.id]) : rec[j.id]}` : ''} · ${this.conPremio(j.id) ? `${usosRestantes('jg_' + j.id, 3)} con premio` : 'por diversión'}`, fn: () => this.lanzar(j.id, true) }))];
    });
  },
};
const JUEGOS_SALA = [
  { id: 'trivia', ic: '📝', n: 'Trivia', d: 'Cultura general: +inteligencia', edad: 6, fmt: v => `${v}/5` },
  { id: 'memoria', ic: '🃏', n: 'Memoria', d: 'Encuentra las parejas', edad: 4, fmt: v => `${v} intentos` },
  { id: 'pesca', ic: '🎣', n: 'Pesca', d: 'Puntería y paciencia', edad: 6, fmt: v => `${v} peces` },
  { id: 'simon', ic: '🎤', n: 'Simón musical', d: 'Repite la melodía: +música', edad: 5, fmt: v => `ronda ${v}` },
  { id: 'cocina', ic: '🍳', n: 'Cocina de memoria', d: 'Recetas en orden: +cocina', edad: 8, fmt: v => `${v} pts` },
  { id: 'reflejos', ic: '⚡', n: 'Reflejos', d: '¿Qué tan rápido reaccionas?', edad: 6, fmt: v => `${v} ms` },
  { id: 'ahorcado', ic: '🔤', n: 'Ahorcado', d: 'Adivina la palabra', edad: 7, fmt: v => `${v} vidas` },
  { id: 'puzzle', ic: '🧩', n: 'Rompecabezas', d: 'Ordena las fichas: −estrés', edad: 6, fmt: v => `${v} movs` },
  { id: 'charla', ic: '💬', n: 'Charla con tu pareja', d: 'Descubre lo que le encanta', edad: 13, cond: () => !!pareja() },
];
LOGROS.push(
  { id: 'jugon', ic: '🕹️', n: 'Jugón', d: 'Juega 8 minijuegos distintos en una vida.' },
  { id: 'cerebrito', ic: '🧠', n: 'Cerebrito', d: 'Responde perfecto una trivia o un examen.' },
);
COSTO_TIEMPO.jg_ = 0; COSTO_TIEMPO.examenJ = 1;
INDICE_ACCIONES.push(['Juegos minijuegos trivia memoria pesca ahorcado rompecabezas', '🕹️ Sala de juegos', () => Interactivos.panel()]);

/* Algunos pasatiempos ahora se juegan */
for (const [k, id] of [['pesca', 'pesca'], ['karaoke', 'simon'], ['cocinar', 'cocina'], ['puzzle', 'puzzle']]) {
  const h = PASATIEMPOS.find(x => x.k === k); if (!h) continue;
  h.s += ' · 🕹️ interactivo'; h.fn = () => Interactivos.lanzar(id, true);
}
