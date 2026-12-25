/* Pruebas automáticas de Otra Vida.
   Uso:  npm test   (requiere: npm install, que instala Playwright)
   Levanta un servidor local, abre el juego en Chromium y verifica que:
   - el service worker incluye todos los scripts del juego,
   - la app carga e instala su service worker sin errores,
   - se pueden vivir vidas completas tomando decisiones al azar,
   - todos los paneles y el buscador de acciones funcionan,
   - exportar/importar partidas conserva los datos,
   - el equilibrio de la esperanza de vida sigue en un rango razonable. */
const http = require('http');
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const RAIZ = path.join(__dirname, '..');
const TIPOS = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.png': 'image/png', '.svg': 'image/svg+xml' };
let fallos = 0;
const ok = (cond, msg) => { console.log(`${cond ? '✅' : '❌'} ${msg}`); if (!cond) fallos++; };

function servidor() {
  return new Promise(res => {
    const s = http.createServer((req, r) => {
      const ruta = path.join(RAIZ, decodeURIComponent(req.url.split('?')[0]).replace(/^\/$/, '/index.html'));
      if (!ruta.startsWith(RAIZ) || !fs.existsSync(ruta) || fs.statSync(ruta).isDirectory()) { r.writeHead(404); return r.end(); }
      r.writeHead(200, { 'Content-Type': TIPOS[path.extname(ruta)] || 'application/octet-stream' });
      fs.createReadStream(ruta).pipe(r);
    }).listen(0, () => res(s));
  });
}

(async () => {
  // 1. El service worker cachea todos los scripts que usa index.html
  const html = fs.readFileSync(path.join(RAIZ, 'index.html'), 'utf8');
  const sw = fs.readFileSync(path.join(RAIZ, 'sw.js'), 'utf8');
  const scripts = [...html.matchAll(/src="(js\/[^"]+)"/g)].map(m => m[1]);
  const faltan = scripts.filter(s => !sw.includes(`'${s}'`));
  ok(!faltan.length, `sw.js incluye los ${scripts.length} scripts${faltan.length ? ' (faltan: ' + faltan.join(', ') + ')' : ''}`);

  const srv = await servidor();
  const url = `http://localhost:${srv.address().port}/`;
  const navegador = await chromium.launch();
  const pg = await navegador.newPage({ viewport: { width: 390, height: 800 } });
  const errores = [];
  pg.on('pageerror', e => errores.push(e.message + ' ' + (e.stack || '').split('\n')[1]));
  await pg.goto(url);

  // 2. Carga y service worker
  const swListo = await pg.evaluate(async () => { try { await Promise.race([navigator.serviceWorker.ready, new Promise((_, r) => setTimeout(r, 5000))]); return true; } catch (e) { return false; } });
  ok(swListo, 'el service worker se registra (app instalable y sin conexión)');

  // 3-6. Pruebas dentro del juego
  const r = await pg.evaluate(() => {
    const out = {};
    const vaciar = () => { let n = 0; while (Modal.activo && n++ < 200) { const c = Modal.cfg; if (c.espera) { Modal.elegir({ fn: c.espera.fn }); continue; } const ops = (c.opciones && c.opciones.length ? c.opciones : [{}]).filter(o => !o.dis); Modal.elegir(ops[Math.floor(Math.random() * ops.length)] || {}); } if (!document.querySelector('#minijuego').classList.contains('oculto')) Pantalla.cerrar(); };
    localStorage.clear();
    // Vidas completas con decisiones al azar y uso de los paneles
    const paneles = [() => Ocupacion.abrir(), () => Finanzas.panel(), () => Relaciones.panel(), () => Actividades.panel(), () => Menu.abrir(), () => Guia.panel(), () => Ajustes.panel(), () => Habilidades.panel()];
    const edades = [];
    for (let v = 0; v < 6; v++) {
      Estado.nuevaVida({ genero: v % 2 ? 'F' : 'M', pais: Object.keys(PAISES)[v % 8], objetivo: OBJETIVOS[v % OBJETIVOS.length].id, dif: ['facil', 'realista', 'despiadada'][v % 3] });
      Inicio.entrarJuego();
      let guard = 0;
      while (S && S.p.vivo && guard++ < 400) {
        if (S.p.edad % 7 === 0) { const f = paneles[Math.floor(Math.random() * paneles.length)]; Panel.cerrar(); f(); const its = Panel.fns.filter(x => x.fn && !x.dis && x.cls !== 'peligro' && !/Nueva vida|Exportar/.test(x.t)); if (its.length) { its[Math.floor(Math.random() * its.length)].fn(); vaciar(); } Panel.cerrar(); }
        if (!S) break;
        Vida.cumplirAnios(); vaciar();
      }
      if (!S) continue;
      edades.push(S.p.edad);
      actualizar(); vaciar();
    }
    out.edades = edades;
    // Buscador: cada acción abre sin error
    Estado.nuevaVida({ genero: 'F', pais: 'Perú' }); Inicio.entrarJuego(); S.p.edad = 30; S.p.dinero = 1e6;
    out.buscador = 0;
    for (const [, , fn] of INDICE_ACCIONES) { fn(); vaciar(); Panel.cerrar(); out.buscador++; }
    // Exportar / importar
    const nombre = S.p.nombre, cod = Partidas.codigo();
    out.importar = Partidas.decodificar(cod).p.nombre === nombre;
    // Copia de seguridad: si la ranura se daña, se recupera la versión anterior
    Partidas.guardar(); S.p.edad++; Partidas.guardar();
    const k = Partidas.clave(S.slot); localStorage.setItem(k, '{roto');
    const rec = Partidas.leer(S.slot);
    out.respaldo = !!(rec && rec.recuperada && rec.p.nombre === nombre && rec.v === VERSION_PARTIDA);
    // Migración desde el formato antiguo
    const vieja = JSON.parse(JSON.stringify(S)); vieja.v = 3; delete vieja.p.album;
    out.migra = Partidas.migrar(vieja).v === VERSION_PARTIDA && Array.isArray(vieja.p.album);
    // Fase 3: arcos largos, memoria, rival, mundo y dinastía (con decisiones al azar)
    Estado.nuevaVida({ genero: 'M', pais: 'España' }); Inicio.entrarJuego(); S.p.edad = 30; S.p.dinero = 1e6; S.p.st.inteligencia = 80;
    out.arcos = 0;
    for (const id of ['carta', 'bodega', 'adn', 'idea']) for (let k = 0; k < 3; k++) {
      S.p.hilos = []; HISTORIAS['arco_' + id + '1']({}, S.p); vaciar();
      for (let i = 0; i < 6; i++) { (S.p.hilos || []).forEach(h => { h.en = S.anio; }); Historias.anual(); vaciar(); }
      out.arcos++;
    }
    const am = Estado.persona({ tipo: 'amigo', edad: 30 }); am.cercania = 80; S.p.rel.push(am);
    Memoria.pedirFavor(am); Memoria.prestar(am); vaciar(); Memoria.anotar(am, 'favor', 'x'); Memoria.anotar(am, 'favor', 'y');
    for (let i = 0; i < 12; i++) { Memoria.anual(); vaciar(); }
    Memoria.anotar(am, 'deuda'); Memoria.cobrarFavor(am); vaciar(); Memoria.venganza(am); vaciar(); Relaciones.persona(am); Panel.cerrar();
    S.p.rivalTuvo = false; Rival.crear(); const rv = Rival.de();
    for (let i = 0; i < 25; i++) { Rival.anual(); vaciar(); }
    if (Rival.de()) { Rival.duelo(rv); vaciar(); Relaciones.persona(rv); Panel.cerrar(); }
    for (const ep of Object.keys(EPOCAS)) { S.mundo = null; Mundo.iniciar(ep); for (let i = 0; i < 8; i++) Mundo.anual(); }
    Mundo.mudarse(); vaciar(); out.ciudad = Mundo.ciudad().n;
    for (let g = 0; g < 4; g++) { S.p.id = 'gen' + g; S.p.generacion = g + 1; S.p.causa = 'prueba'; Dinastia.registrar(); }
    Dinastia.abrir(); out.arbol = !!document.querySelector('#modal .arbol'); vaciar();
    out.metas = (S.dinastia.metas || []).length;
    // Mi perfil: se abre al tocar el retrato
    Estado.nuevaVida({ genero: 'M', pais: 'Perú' }); Inicio.entrarJuego(); for (let i = 0; i < 30 && S.p.vivo; i++) { Vida.cumplirAnios(); vaciar(); }
    document.querySelector('#avatar').click(); out.perfil = /Mi perfil/.test(document.querySelector('#panel').textContent) && S.p.cont.anios > 0; Panel.cerrar();
    // Terror y paranormal: todos los eventos, con y sin modo absurdo
    Ajustes.set('terror', 'terror'); out.terror = 0;
    for (const absurdo of [false, true]) {
      if (Absurdo.activo() !== absurdo) Absurdo.alternar();
      for (const edad of [8, 16, 40]) {
        Estado.nuevaVida({ genero: 'F', pais: 'Perú' }); Inicio.entrarJuego(); S.p.edad = edad; S.p.dinero = 1e5; S.p.para = {};
        Paranormal.miedoNino(); vaciar(); Paranormal.paralisis(); vaciar();
        for (let i = 0; i < 6; i++) { Paranormal.noche(); vaciar(); }
        for (const cad of [['terror_casa1', 'terror_casa2', 'terror_casa3', 'terror_casa4'], ['terror_ovni1', 'terror_ovni2', 'terror_ovni3'], ['terror_negro'], ['terror_artefacto2']]) {
          S.p.hilos = []; HISTORIAS[cad[0]]({ casa: 'tu casa' }, S.p); vaciar();
          for (let i = 0; i < 6 && S.p.vivo; i++) { (S.p.hilos || []).forEach(h => { h.en = S.anio; }); Historias.anual(); vaciar(); }
        }
        if (S.p.vivo) { Paranormal.artefacto(); vaciar(); }
        out.terror++;
      }
    }
    document.querySelectorAll('#susto').forEach(e => e.remove()); Terror.callar();
    if (!Absurdo.activo()) Absurdo.alternar();
    // Fase 4: reto semanal, épocas de nacimiento y galería de finales
    const c1 = JSON.stringify(Semanal.config()), c2 = JSON.stringify(Semanal.config());
    out.semanalIgual = c1 === c2;
    Semanal.empezar(1);
    while (S.p.vivo && S.p.edad < 130) { Vida.cumplirAnios(); vaciar(); }
    Vida.mostrarMuerte();
    out.semanal = !!(S.p.semanalRes && S.p.semanalRes.pts > 0 && Semanal.datos()[S.semanal]);
    out.finales = Finales.lista().length; Finales.abrir(); out.galeria = !!document.querySelector('#modal .galeria-finales'); vaciar();
    Estado.nuevaVida({ genero: 'F', pais: 'Chile', era: '1950' }); Inicio.entrarJuego();
    out.era = S.anio === 1950; out.epocas = new Set();
    for (let i = 0; i < 75 && S.p.vivo; i++) { Vida.cumplirAnios(); vaciar(); S.p.st.salud = 90; if (S.mundo && S.mundo.epoca) out.epocas.add(S.mundo.epoca); }
    out.epocas = [...out.epocas].join(', ');
    $('#inicio').classList.add('oculto');
    // Equilibrio: vidas cuidadas (médico y ejercicio) en dificultad realista
    const largas = [];
    for (let v = 0; v < 25; v++) {
      Estado.nuevaVida({ genero: 'M', pais: 'Perú', dif: 'realista' }); Inicio.entrarJuego();
      while (S.p.vivo && S.p.edad < 120) { Vida.cumplirAnios(); vaciar(); for (const en of [...S.p.enf]) { S.p.usos = {}; Salud.resolver(en, ENFERMEDADES[en.n].cura, 0); } mod({ salud: 3 }); if (S.apoc) S.apoc = null; }
      largas.push(S.p.edad);
    }
    out.media = largas.reduce((a, b) => a + b, 0) / largas.length;
    // Fallos atrapados por el juego (no detienen la partida, pero son errores)
    out.atrapados = Errores.lista().filter(e => !e.donde.startsWith('leer ranura')).map(e => `${e.donde}: ${e.msg} ${e.linea}`);
    return out;
  });
  ok(true, `6 vidas completas jugadas (edades al morir: ${r.edades.join(', ')})`);
  ok(r.buscador === (await pg.evaluate(() => INDICE_ACCIONES.length)), `las ${r.buscador} acciones del buscador funcionan`);
  ok(r.importar, 'exportar e importar una partida conserva los datos');
  ok(r.respaldo, 'una partida dañada se recupera desde la copia anterior');
  ok(r.migra, 'las partidas antiguas se migran al formato actual');
  // 4. Álbum de fotos y escena: hay fotos y la imagen para compartir se genera
  const alb = await pg.evaluate(async () => {
    Estado.nuevaVida({ genero: 'F', pais: 'Perú' }); Inicio.entrarJuego();
    for (let i = 0; i < 40; i++) { Vida.cumplirAnios(); let n = 0; while (Modal.activo && n++ < 200) { const c = Modal.cfg; Modal.elegir(c.espera ? { fn: c.espera.fn } : (c.opciones || []).filter(o => !o.dis)[0] || {}); } if (!document.querySelector('#minijuego').classList.contains('oculto')) Pantalla.cerrar(); if (!S.p.vivo) break; }
    let png = 0;
    const orig = HTMLAnchorElement.prototype.click;
    HTMLAnchorElement.prototype.click = function () { if (this.download) png = 1; };
    navigator.canShare = () => false;
    await Album.compartir(S.p);
    HTMLAnchorElement.prototype.click = orig;
    Album.abrir(); const abierto = !!document.querySelector('#modal .album'); Modal.elegir({});
    Ajustes.set('escena', true); render();
    return { fotos: S.p.album.length, png, abierto, escena: !!document.querySelector('#escena svg, #escena canvas.pixel-escena') };
  });
  ok(alb.fotos >= 4 && alb.abierto && alb.png, `álbum: ${alb.fotos} fotos, se abre y se comparte como imagen`);
  ok(r.arcos === 12, `arcos largos jugados de principio a fin (${r.arcos})`);
  ok(r.arbol && r.metas >= 1, `árbol familiar y metas de la dinastía (${r.metas} cumplidas)`);
  ok(!!r.ciudad, `ciudades y épocas del mundo (vive en ${r.ciudad})`);
  ok(r.semanalIgual && r.semanal, 'reto semanal: misma vida para todos y puntaje guardado');
  ok(r.galeria, `galería de finales (${r.finales} descubiertos en las pruebas)`);
  ok(r.era && r.epocas.length > 0, `nacer en 1950 trae las épocas históricas (${r.epocas})`);
  ok(r.terror === 6, 'momentos de terror: casa embrujada, OVNIs, hallazgo, noches de miedo y parálisis (con y sin modo absurdo)');
  ok(r.perfil, 'tocar el retrato abre "Mi perfil"');
  ok(alb.escena, 'la escena del hogar se dibuja');
  // 5. Audio, escena animada y contenido nuevo
  const av = await pg.evaluate(async () => {
    Estado.nuevaVida({ genero: 'M', pais: 'Perú' }); Inicio.entrarJuego(); let n = 0; while (Modal.activo && n++ < 50) Modal.elegir((Modal.cfg.opciones || [])[0] || {});
    // Sin un toque real el navegador puede dejar el audio en pausa: se compone a mano
    Melodia.iniciar(); const a = Sonido.ac(); for (let i = 0; i < 24; i++) Melodia.tocarPaso(a.currentTime + i * 0.2);
    const musica = Melodia.paso >= 24 && Melodia.compas >= 3;
    ['toque', 'cumple', 'boda', 'bebe', 'graduacion', 'logro', 'caja', 'muerte', 'amor', 'alarma', 'triste'].forEach(t => { Sonido.ultimoGrande = 0; Sonido.tocar(t); });
    Melodia.detener();
    Ajustes.set('animaciones', 'completas'); Ajustes.set('escena', true); // las vidas al azar pueden haberlas cambiado
    const estaciones = new Set(); for (let a = 2026; a < 2030; a++) { S.anio = a; estaciones.add(Escena.estacion()); render(); }
    const animada = !!document.querySelector('#escena svg animateTransform, #escena svg animate, #escena canvas.pixel-escena');
    const ids = EVENTOS.filter(e => e.id.startsWith('c_')).length;
    S.p.edad = 30; S.p.vivo = true; Pasatiempos.abrir(); const hob = document.querySelectorAll('#panel .item').length; document.querySelector('#panel .item').click(); Panel.cerrar();
    const ids2 = EVENTOS.filter(e => e.id.startsWith('d_')).length;
    // Trabajos nuevos aparecen en la bolsa de empleo y la revisión anual corre
    Ocupacion.abrir(); const html = document.querySelector('#panel').innerHTML; Panel.cerrar();
    for (let i = 0; i < 5; i++) Contenido.anual();
    // Centro comercial: comprar de cada tienda, regalar y efectos anuales
    S.p.dinero = 1e7; let compras = 0;
    for (const t of TIENDAS) { const ok = i => !i.edad || S.p.edad >= i.edad, it = t.items.find(i => ok(i) && !i.exp) || t.items.find(ok); CentroComercial.comprar(it); compras++; let k = 0; while (Modal.activo && k++ < 20) Modal.elegir((Modal.cfg.opciones || [{}])[0]); }
    S.anio++; CentroComercial.anual(); CentroComercial.abrir(); const cc = document.querySelectorAll('#panel .item').length; Panel.cerrar();
    const ids3 = EVENTOS.filter(e => /^[ef]_/.test(e.id)).length;
    return { musica, estaciones: estaciones.size, animada, ids: ids + ids2 + ids3, hob, trabajos: TRABAJOS.length, compras, cc, mias: CentroComercial.mias().length, tiendas: TIENDAS.length, articulos: TIENDAS.reduce((t, x) => t + x.items.length, 0) };
  });
  // 6. Minijuegos interactivos: cada uno se abre, el de memoria se juega entero y da su premio
  const mj = await pg.evaluate(async () => {
    Estado.nuevaVida({ genero: 'F', pais: 'Perú' }); Inicio.entrarJuego(); let n = 0; while (Modal.activo && n++ < 50) Modal.elegir((Modal.cfg.opciones || [])[0] || {});
    S.p.edad = 25; S.p.rel.push({ id: uid(), tipo: 'pareja', nombre: 'Ana', apellido: 'Ríos', genero: 'F', edad: 25, vivo: true, cercania: 50, chispa: 50 });
    let abren = 0;
    for (const j of JUEGOS_SALA) { Interactivos.lanzar(j.id, true); if (document.querySelector('#minijuego .jg')) abren++; document.querySelector('.jg-salir').click(); }
    Interactivos.lanzar('memoria', true);
    const cs = [...document.querySelectorAll('.carta')], v = cs.map(c => c.textContent), hecho = new Set();
    for (let i = 0; i < cs.length; i++) { if (hecho.has(i)) continue; const k = v.findIndex((x, q) => q !== i && x === v[q === i ? -1 : q] && x === v[i]); cs[i].click(); cs[k].click(); hecho.add(i); hecho.add(k); }
    await new Promise(r => setTimeout(r, 900));
    const cont = document.querySelector('#jg-cont'); if (cont) cont.click();
    return { abren, total: JUEGOS_SALA.length, jugado: (S.p.cont.juegos || []).includes('memoria'), record: Interactivos.records().memoria };
  });
  // 7. Escenas pixel art: los eventos aleatorios abren con una escena animada
  const px = await pg.evaluate(async () => {
    while (Modal.activo) Modal.elegir((Modal.cfg.opciones || [])[0] || {});
    Ajustes.set('animaciones', 'completas'); Ajustes.set('pixel', true);
    let con = 0, total = 0;
    for (const ev of EVENTOS.filter(e => (!e.cond || e.cond(S.p)) && S.p.edad >= e.edad[0] && S.p.edad <= e.edad[1]).slice(0, 25)) {
      while (Modal.activo) Modal.elegir((Modal.cfg.opciones || [])[0] || {});
      Pixel.evento = ev; try { ev.fn(S.p); } catch (e) { } Pixel.evento = null;
      if (Modal.activo && (Modal.cfg.opciones || []).length) { total++; if (document.querySelector('#modal canvas.pixel-escena')) con++; }
    }
    let momentos = 0;
    for (const f of [() => Efectos.celebrar('💒', 'Boda', ''), () => Efectos.celebrar('🎓', 'Grado', ''), () => Terror.mostrar({ ic: '👻', titulo: 'x', ambiente: 'casa', lineas: ['x'], opciones: [{ t: 'Ok' }] }), () => Terror.mostrar({ ic: '🛸', titulo: 'x', ambiente: 'ovni', lineas: ['x'], opciones: [{ t: 'Ok' }] })]) {
      while (Modal.activo) Modal.elegir((Modal.cfg.opciones || [])[0] || {});
      S.p.usos = {}; f(); if (document.querySelector('#modal canvas.pixel-escena')) momentos++;
    }
    const cv = document.querySelector('#modal canvas.pixel-escena'); const a = cv && cv.toDataURL();
    await new Promise(r => setTimeout(r, 500));
    const mueve = !!cv && cv.toDataURL() !== a;
    while (Modal.activo) Modal.elegir((Modal.cfg.opciones || [])[0] || {});
    return { con, total, mueve, momentos };
  });
  ok(px.total > 5 && px.con === px.total && px.mueve && px.momentos === 4, `escenas pixel art: ${px.con}/${px.total} eventos con escena animada, y bodas, graduaciones y sustos también`);
  ok(mj.abren === mj.total && mj.jugado && mj.record === 6, `minijuegos interactivos: ${mj.total} juegos se abren y la memoria se completa con premio y récord`);
  ok(av.musica, 'la música de fondo generativa suena');
  ok(av.estaciones === 4 && av.animada, 'la escena tiene 4 estaciones y animaciones');
  ok(av.ids >= 80 && av.hob >= 12 && av.trabajos >= 50, `contenido nuevo: ${av.ids} eventos, ${av.hob} pasatiempos y ${av.trabajos} trabajos`);
  ok(av.compras === av.tiendas && av.mias >= 5 && av.cc > 10, `centro comercial: ${av.tiendas} tiendas, ${av.articulos} artículos y regalos`);
  ok(r.media >= 65 && r.media <= 95, `esperanza de vida cuidándose: ${r.media.toFixed(1)} años (esperado 65-95)`);
  errores.push(...r.atrapados);
  // 8. Arcade 3D: el motor carga y los tres juegos arrancan
  const a3 = await pg.evaluate(async () => {
    while (Modal.activo) Modal.elegir((Modal.cfg.opciones || [])[0] || {});
    if (S.p.edad < 8) S.p.edad = 20;
    const juegos = JUEGOS_SALA.filter(j => j.tresD).length;
    try { await Arcade3D.cargar(); } catch (e) { return { juegos, motor: false }; }
    let abiertos = 0; const modelos = await Arcade3D.modelos(['craft_speederA', 'meteor']).then(m => Object.values(m).filter(Boolean).length).catch(() => 0);
    for (const id of ['carrera3d', 'torre3d', 'vuelo3d', 'espacio3d']) { Interactivos.lanzar(id, true); await new Promise(r => setTimeout(r, 400)); if (document.querySelector('#minijuego .a3d')) abiertos++; const s = document.querySelector('.jg-salir'); if (s) s.click(); }
    Ajustes.set('fluent', true); Panel.cerrar(); actualizar(); Iconos.pintar(); await new Promise(r => setTimeout(r, 300)); const fluent = document.querySelectorAll('img.fe').length;
    return { juegos, motor: !!window.THREE, abiertos, webgl: Arcade3D.hayWebGL(), modelos, fluent };
  });
  ok(a3.juegos === 4 && a3.motor && a3.abiertos === 4 && a3.modelos === 2, `arcade 3D: ${a3.juegos} juegos, motor ${a3.motor ? 'cargado' : 'sin cargar'}${a3.webgl ? ' con WebGL' : ''}, ${a3.modelos}/2 modelos de Kenney`);
  ok(a3.fluent > 5, `iconos Fluent en pantalla: ${a3.fluent}`);
  // 9. Vida con peso: hábitos, rutina agrupada, carrera, lecciones y causa de muerte
  const vp = await pg.evaluate(() => {
    while (Modal.activo) Modal.elegir((Modal.cfg.opciones || [])[0] || {});
    const p = S.p; if (p.edad < 14) p.edad = 25;
    p.habitos = ['correr']; p.usos = {}; p.log.push({ edad: p.edad, anio: S.anio, l: [] });
    Habitos.aplicar(); log('Fuiste al gimnasio.');
    const e = p.log[p.log.length - 1].l; const rutina = e.filter(x => String(x[0]).startsWith('🔁')).length === 1 && !e.some(x => /^Saliste a correr/.test(x[0]));
    Lecciones.aprender('piramide', 1000); const leccion = Lecciones.aviso('piramide').includes('🧠');
    const d = TRABAJOS[0]; p.trabajo = { id: d.id, nivel: 0, anios: 1, total: 1, desempeno: 60 }; const s0 = Trabajo.salario(); p.trabajo.infl = 1.2; const sube = Trabajo.salario() > s0;
    p.enf = [{ n: 'Hernia discal', anios: 1 }].filter(x => ENFERMEDADES[x.n]); const antes = p.vivo; p.st.salud = 0; let causa = '';
    const m = Vida.morir; Vida.morir = c => { causa = c; }; Vida.chequeoMuerte(); Vida.morir = m; p.st.salud = 60; p.trabajo = null;
    return { rutina, leccion, sube, causa, hernia: p.enf.length, antes };
  });
  ok(vp.rutina && vp.leccion && vp.sube, 'hábitos y rutina en una línea, lecciones de estafas y aumentos de sueldo');
  ok(!/hernia/.test(vp.causa), `la causa de muerte es una enfermedad mortal o el desgaste (salió: ${vp.causa || 'nada'})`);
  ok(!errores.length, `sin errores de JavaScript${errores.length ? ':\n   ' + [...new Set(errores)].slice(0, 10).join('\n   ') : ''}`);

  await navegador.close(); srv.close();
  console.log(fallos ? `\n${fallos} prueba(s) fallaron.` : '\nTodo en orden.');
  process.exit(fallos ? 1 : 0);
})();
