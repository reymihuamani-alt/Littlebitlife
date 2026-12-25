/* Lista única de los scripts del juego, en orden de carga.
   Uso:  npm run construir         → actualiza index.html y sw.js
         npm run construir -- --revisar  → solo comprueba que estén al día (lo usan las pruebas)
   Para añadir un archivo: créalo en su carpeta, añádelo aquí y ejecuta `npm run construir`. */
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const RAIZ = path.join(__dirname, '..');

const SCRIPTS = {
  nucleo:   ['util', 'datos', 'ui', 'ajustes', 'tiempo', 'efectos', 'sonido', 'melodia', 'barras'],
  retratos: ['avatar', 'caracter'],
  nucleo2:  ['estado', 'partidas'],
  vida:     ['educacion', 'trabajo'],
  carreras: ['carreras', 'modelaje', 'cine', 'politica'],
  vida2:    ['finanzas', 'relaciones', 'salud'],
  carreras2:['crimen'],
  juego:    ['minijuegos'],
  carreras3:['realeza'],
  mundo:    ['eventos'],
  juego2:   ['objetivos', 'actividades'],
  vida3:    ['rasgos'],
  juego3:   ['legado'],
  mundo2:   ['historias', 'coleccion', 'mercadonegro'],
  vida4:    ['amorios', 'crianza'],
  mundo3:   ['noticias', 'asesino'],
  vida5:    ['habilidades', 'barrio'],
  mundo4:   ['multiverso', 'apocalipsis'],
  vida6:    ['familia', 'infancia'],
  carreras4:['futbol', 'musica'],
  juego4:   ['guia', 'recuerdo', 'escena', 'album', 'vida', 'main'],
};
// La carpeta es el nombre del grupo sin el número final
const lista = () => Object.entries(SCRIPTS).flatMap(([g, fs_]) => fs_.map(f => `js/${g.replace(/\d+$/, '')}/${f}.js`));
const NUEVOS = ['js/mundo/mundo.js', 'js/mundo/memoria.js', 'js/mundo/arcos.js', 'js/juego/dinastia.js', 'js/juego/enganche.js', 'js/juego/perfil.js', 'js/mundo/terror.js', 'js/mundo/paranormal.js','js/mundo/contenido.js', 'js/mundo/contenido2.js', 'js/mundo/comercio.js', 'js/mundo/contenido3.js', 'js/mundo/contenido4.js', 'js/vida/vidaplus.js', 'js/mundo/contenido5.js', 'js/juego/interactivos.js', 'js/juego/pixel.js', 'js/juego/creditos.js', 'js/juego/arcade3d.js', 'js/nucleo/fluent-lista.js', 'js/juego/iconos.js']; // scripts nuevos se añaden con su ruta completa aquí
const todos = () => [...lista().slice(0, -1), ...NUEVOS, lista().at(-1)]; // main.js siempre al final

function recursos() {
  const r = ['./', 'index.html', 'manifest.json', 'css/estilos.css'];
  for (const dir of ['iconos', 'retratos', 'escenas', 'css/fuentes', 'lib']) {
    const d = path.join(RAIZ, dir);
    if (fs.existsSync(d)) for (const f of fs.readdirSync(d).sort()) if (/\.(png|svg|webp|jpg|woff2|js)$/.test(f)) r.push(`${dir}/${f}`);
  }
  return r;
}

function generar() {
  const scripts = todos();
  for (const s of scripts) if (!fs.existsSync(path.join(RAIZ, s))) throw new Error('No existe ' + s);
  let html = fs.readFileSync(path.join(RAIZ, 'index.html'), 'utf8');
  const bloque = '<!-- scripts: generado por herramientas/construir.js -->\n' + scripts.map(s => `<script src="${s}"></script>`).join('\n') + '\n<!-- /scripts -->';
  html = html.replace(/<!-- scripts:[\s\S]*?<!-- \/scripts -->\n?|(<script src="js\/[^"]+"><\/script>\n?)+/, bloque + '\n');
  const archivos = [...recursos(), ...scripts];
  const huella = crypto.createHash('sha1');
  // La huella usa el index.html ya generado (si no, haría falta ejecutar dos veces)
  for (const a of archivos) if (a !== './') huella.update(a === 'index.html' ? html : fs.readFileSync(path.join(RAIZ, a)));
  let sw = fs.readFileSync(path.join(RAIZ, 'sw.js'), 'utf8');
  sw = sw.replace(/const VERSION = '[^']*';/, `const VERSION = 'otravida-${huella.digest('hex').slice(0, 10)}';`);
  const filas = []; for (let i = 0; i < archivos.length; i += 6) filas.push('  ' + archivos.slice(i, i + 6).map(a => `'${a}'`).join(', ') + ',');
  sw = sw.replace(/const ARCHIVOS = \[[\s\S]*?\n\];/, `const ARCHIVOS = [\n${filas.join('\n')}\n];`);
  return { html, sw };
}

/* Dos scripts con la misma declaración global (const/let/class/function) rompen el segundo al cargar */
function duplicados() {
  const visto = {}, rep = [];
  for (const s of todos()) for (const m of fs.readFileSync(path.join(RAIZ, s), 'utf8').matchAll(/^(?:const|let|class|function)\s+([A-Za-z_$][\w$]*)/gm)) {
    if (visto[m[1]] && visto[m[1]] !== s) rep.push(`${m[1]} (${visto[m[1]]} y ${s})`); else visto[m[1]] = s;
  }
  return rep;
}
const rep = duplicados();
if (rep.length) { console.error('Nombres globales repetidos: ' + rep.join(', ')); process.exit(1); }

const { html, sw } = generar();
if (process.argv.includes('--revisar')) {
  const ok = html === fs.readFileSync(path.join(RAIZ, 'index.html'), 'utf8') && sw === fs.readFileSync(path.join(RAIZ, 'sw.js'), 'utf8');
  if (!ok) { console.error('index.html o sw.js no están al día: ejecuta `npm run construir`.'); process.exit(1); }
  console.log('index.html y sw.js al día');
} else {
  fs.writeFileSync(path.join(RAIZ, 'index.html'), html);
  fs.writeFileSync(path.join(RAIZ, 'sw.js'), sw);
  console.log(`Listo: ${todos().length} scripts y ${recursos().length} recursos.`);
}
module.exports = { todos };
