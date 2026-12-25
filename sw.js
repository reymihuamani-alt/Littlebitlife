/* Service worker de Otra Vida: permite instalar el juego y jugar sin internet.
   Estrategia: responde desde la caché al instante y actualiza en segundo plano.
   No lo edites a mano: la lista y la versión las genera `npm run construir`. */
const VERSION = 'otravida-2c3d7be7f2';
const ARCHIVOS = [
  './', 'index.html', 'manifest.json', 'css/estilos.css', 'iconos/icono-192.png', 'iconos/icono-512.png',
  'iconos/icono.svg', 'retratos/f_a1.png', 'retratos/f_a1_b.png', 'retratos/f_a1_m.png', 'retratos/f_a1_p.png', 'retratos/f_a1_r.png',
  'retratos/f_a1_s.png', 'retratos/f_a2.png', 'retratos/f_a2_b.png', 'retratos/f_a2_m.png', 'retratos/f_a2_p.png', 'retratos/f_a2_r.png',
  'retratos/f_a2_s.png', 'retratos/f_a3.png', 'retratos/f_a3_b.png', 'retratos/f_a3_m.png', 'retratos/f_a3_p.png', 'retratos/f_a3_r.png',
  'retratos/f_a3_s.png', 'retratos/f_a4.png', 'retratos/f_a4_b.png', 'retratos/f_a4_m.png', 'retratos/f_a4_p.png', 'retratos/f_a4_r.png',
  'retratos/f_a4_s.png', 'retratos/f_a5.png', 'retratos/f_a5_b.png', 'retratos/f_a5_m.png', 'retratos/f_a5_p.png', 'retratos/f_a5_r.png',
  'retratos/f_a5_s.png', 'retratos/f_b1.png', 'retratos/f_b1_b.png', 'retratos/f_b1_m.png', 'retratos/f_b1_p.png', 'retratos/f_b1_r.png',
  'retratos/f_b1_s.png', 'retratos/f_b2.png', 'retratos/f_b2_b.png', 'retratos/f_b2_m.png', 'retratos/f_b2_p.png', 'retratos/f_b2_r.png',
  'retratos/f_b2_s.png', 'retratos/f_b3.png', 'retratos/f_b3_b.png', 'retratos/f_b3_m.png', 'retratos/f_b3_p.png', 'retratos/f_b3_r.png',
  'retratos/f_b3_s.png', 'retratos/f_b4.png', 'retratos/f_b4_b.png', 'retratos/f_b4_m.png', 'retratos/f_b4_p.png', 'retratos/f_b4_r.png',
  'retratos/f_b4_s.png', 'retratos/f_b5.png', 'retratos/f_b5_b.png', 'retratos/f_b5_m.png', 'retratos/f_b5_p.png', 'retratos/f_b5_r.png',
  'retratos/f_b5_s.png', 'retratos/f_b6.png', 'retratos/f_b6_b.png', 'retratos/f_b6_m.png', 'retratos/f_b6_p.png', 'retratos/f_b6_r.png',
  'retratos/f_b6_s.png', 'retratos/f_b7.png', 'retratos/f_b7_b.png', 'retratos/f_b7_m.png', 'retratos/f_b7_p.png', 'retratos/f_b7_r.png',
  'retratos/f_b7_s.png', 'retratos/m_a1.png', 'retratos/m_a1_b.png', 'retratos/m_a1_m.png', 'retratos/m_a1_p.png', 'retratos/m_a1_r.png',
  'retratos/m_a1_s.png', 'retratos/m_a2.png', 'retratos/m_a2_b.png', 'retratos/m_a2_m.png', 'retratos/m_a2_p.png', 'retratos/m_a2_r.png',
  'retratos/m_a2_s.png', 'retratos/m_a3.png', 'retratos/m_a3_b.png', 'retratos/m_a3_m.png', 'retratos/m_a3_p.png', 'retratos/m_a3_r.png',
  'retratos/m_a3_s.png', 'retratos/m_a4.png', 'retratos/m_a4_b.png', 'retratos/m_a4_m.png', 'retratos/m_a4_p.png', 'retratos/m_a4_r.png',
  'retratos/m_a4_s.png', 'retratos/m_a5.png', 'retratos/m_a5_b.png', 'retratos/m_a5_m.png', 'retratos/m_a5_p.png', 'retratos/m_a5_r.png',
  'retratos/m_a5_s.png', 'retratos/m_a6.png', 'retratos/m_a6_b.png', 'retratos/m_a6_m.png', 'retratos/m_a6_p.png', 'retratos/m_a6_r.png',
  'retratos/m_a6_s.png', 'retratos/m_b1.png', 'retratos/m_b1_b.png', 'retratos/m_b1_m.png', 'retratos/m_b1_p.png', 'retratos/m_b1_r.png',
  'retratos/m_b1_s.png', 'retratos/m_b2.png', 'retratos/m_b2_b.png', 'retratos/m_b2_m.png', 'retratos/m_b2_p.png', 'retratos/m_b2_r.png',
  'retratos/m_b2_s.png', 'retratos/m_b3.png', 'retratos/m_b3_b.png', 'retratos/m_b3_m.png', 'retratos/m_b3_p.png', 'retratos/m_b3_r.png',
  'retratos/m_b3_s.png', 'retratos/m_b4.png', 'retratos/m_b4_b.png', 'retratos/m_b4_m.png', 'retratos/m_b4_p.png', 'retratos/m_b4_r.png',
  'retratos/m_b4_s.png', 'retratos/m_b5.png', 'retratos/m_b5_b.png', 'retratos/m_b5_m.png', 'retratos/m_b5_p.png', 'retratos/m_b5_r.png',
  'retratos/m_b5_s.png', 'retratos/m_b6.png', 'retratos/m_b6_b.png', 'retratos/m_b6_m.png', 'retratos/m_b6_p.png', 'retratos/m_b6_r.png',
  'retratos/m_b6_s.png', 'retratos/m_b7.png', 'retratos/m_b7_b.png', 'retratos/m_b7_m.png', 'retratos/m_b7_p.png', 'retratos/m_b7_r.png',
  'retratos/m_b7_s.png', 'css/fuentes/fredoka.woff2', 'css/fuentes/nunito.woff2', 'lib/three-gltf.js', 'lib/three.min.js', 'js/nucleo/util.js',
  'js/nucleo/datos.js', 'js/nucleo/ui.js', 'js/nucleo/ajustes.js', 'js/nucleo/tiempo.js', 'js/nucleo/efectos.js', 'js/nucleo/sonido.js',
  'js/nucleo/melodia.js', 'js/nucleo/barras.js', 'js/retratos/avatar.js', 'js/retratos/caracter.js', 'js/nucleo/estado.js', 'js/nucleo/partidas.js',
  'js/vida/educacion.js', 'js/vida/trabajo.js', 'js/carreras/carreras.js', 'js/carreras/modelaje.js', 'js/carreras/cine.js', 'js/carreras/politica.js',
  'js/vida/finanzas.js', 'js/vida/relaciones.js', 'js/vida/salud.js', 'js/carreras/crimen.js', 'js/juego/minijuegos.js', 'js/carreras/realeza.js',
  'js/mundo/eventos.js', 'js/juego/objetivos.js', 'js/juego/actividades.js', 'js/vida/rasgos.js', 'js/juego/legado.js', 'js/mundo/historias.js',
  'js/mundo/coleccion.js', 'js/mundo/mercadonegro.js', 'js/vida/amorios.js', 'js/vida/crianza.js', 'js/mundo/noticias.js', 'js/mundo/asesino.js',
  'js/vida/habilidades.js', 'js/vida/barrio.js', 'js/mundo/multiverso.js', 'js/mundo/apocalipsis.js', 'js/vida/familia.js', 'js/vida/infancia.js',
  'js/carreras/futbol.js', 'js/carreras/musica.js', 'js/juego/guia.js', 'js/juego/recuerdo.js', 'js/juego/escena.js', 'js/juego/album.js',
  'js/juego/vida.js', 'js/mundo/mundo.js', 'js/mundo/memoria.js', 'js/mundo/arcos.js', 'js/juego/dinastia.js', 'js/juego/enganche.js',
  'js/juego/perfil.js', 'js/mundo/terror.js', 'js/mundo/paranormal.js', 'js/mundo/contenido.js', 'js/mundo/contenido2.js', 'js/mundo/comercio.js',
  'js/mundo/contenido3.js', 'js/mundo/contenido4.js', 'js/vida/vidaplus.js', 'js/mundo/contenido5.js', 'js/juego/interactivos.js', 'js/juego/pixel.js',
  'js/juego/creditos.js', 'js/juego/arcade3d.js', 'js/nucleo/fluent-lista.js', 'js/juego/iconos.js', 'js/juego/main.js',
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
