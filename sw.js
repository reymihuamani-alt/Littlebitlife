/* Service worker de Otra Vida: permite instalar el juego y jugar sin internet.
   Estrategia: responde desde la caché al instante y actualiza en segundo plano.
   Si agregas un archivo .js al juego, agrégalo también aquí (las pruebas lo verifican). */
const VERSION = 'otravida-v6';
const ARCHIVOS = [
  './', 'index.html', 'manifest.json', 'css/estilos.css', 'iconos/icono.svg', 'iconos/icono-192.png', 'iconos/icono-512.png',
  'js/util.js', 'js/datos.js', 'js/ui.js', 'js/ajustes.js', 'js/tiempo.js', 'js/efectos.js', 'js/sonido.js', 'js/barras.js', 'js/avatar.js', 'js/caracter.js',
  'js/estado.js', 'js/partidas.js', 'js/educacion.js', 'js/trabajo.js', 'js/carreras.js', 'js/modelaje.js', 'js/cine.js',
  'js/politica.js', 'js/finanzas.js', 'js/relaciones.js', 'js/salud.js', 'js/crimen.js', 'js/minijuegos.js', 'js/realeza.js',
  'js/eventos.js', 'js/objetivos.js', 'js/actividades.js', 'js/rasgos.js', 'js/legado.js', 'js/historias.js', 'js/coleccion.js',
  'js/mercadonegro.js', 'js/amorios.js', 'js/crianza.js', 'js/noticias.js', 'js/asesino.js', 'js/habilidades.js', 'js/barrio.js',
  'js/multiverso.js', 'js/apocalipsis.js', 'js/familia.js', 'js/infancia.js', 'js/futbol.js', 'js/musica.js', 'js/guia.js',
  'js/recuerdo.js', 'js/vida.js', 'js/main.js',
];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(ARCHIVOS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(VERSION).then(async c => {
    const guardado = await c.match(e.request, { ignoreSearch: true });
    const red = fetch(e.request).then(r => { if (r && r.ok) c.put(e.request, r.clone()); return r; }).catch(() => guardado);
    return guardado || red;
  }));
});
