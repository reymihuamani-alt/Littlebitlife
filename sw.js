/* Service worker de Otra Vida: permite instalar el juego y jugar sin internet.
   Estrategia: responde desde la caché al instante y actualiza en segundo plano.
   Si agregas un archivo .js al juego, agrégalo también aquí (las pruebas lo verifican). */
const VERSION = 'otravida-v8';
const ARCHIVOS = [
  './', 'index.html', 'manifest.json', 'css/estilos.css', 'iconos/icono.svg', 'iconos/icono-192.png', 'iconos/icono-512.png',
  'retratos/f_a1.png', 'retratos/f_a1_b.png', 'retratos/f_a1_m.png', 'retratos/f_a1_p.png', 'retratos/f_a1_r.png', 'retratos/f_a1_s.png', 'retratos/f_a2.png', 'retratos/f_a2_b.png', 'retratos/f_a2_m.png', 'retratos/f_a2_p.png', 'retratos/f_a2_r.png', 'retratos/f_a2_s.png', 'retratos/f_a3.png', 'retratos/f_a3_b.png', 'retratos/f_a3_m.png', 'retratos/f_a3_p.png', 'retratos/f_a3_r.png', 'retratos/f_a3_s.png', 'retratos/f_a4.png', 'retratos/f_a4_b.png', 'retratos/f_a4_m.png', 'retratos/f_a4_p.png', 'retratos/f_a4_r.png', 'retratos/f_a4_s.png', 'retratos/f_a5.png', 'retratos/f_a5_b.png', 'retratos/f_a5_m.png', 'retratos/f_a5_p.png', 'retratos/f_a5_r.png', 'retratos/f_a5_s.png', 'retratos/f_b1.png', 'retratos/f_b1_b.png', 'retratos/f_b1_m.png', 'retratos/f_b1_p.png', 'retratos/f_b1_r.png', 'retratos/f_b1_s.png', 'retratos/f_b2.png', 'retratos/f_b2_b.png', 'retratos/f_b2_m.png', 'retratos/f_b2_p.png', 'retratos/f_b2_r.png', 'retratos/f_b2_s.png', 'retratos/f_b3.png', 'retratos/f_b3_b.png', 'retratos/f_b3_m.png', 'retratos/f_b3_p.png', 'retratos/f_b3_r.png', 'retratos/f_b3_s.png', 'retratos/f_b4.png', 'retratos/f_b4_b.png', 'retratos/f_b4_m.png', 'retratos/f_b4_p.png', 'retratos/f_b4_r.png', 'retratos/f_b4_s.png', 'retratos/f_b5.png', 'retratos/f_b5_b.png', 'retratos/f_b5_m.png', 'retratos/f_b5_p.png', 'retratos/f_b5_r.png', 'retratos/f_b5_s.png', 'retratos/f_b6.png', 'retratos/f_b6_b.png', 'retratos/f_b6_m.png', 'retratos/f_b6_p.png', 'retratos/f_b6_r.png', 'retratos/f_b6_s.png', 'retratos/f_b7.png', 'retratos/f_b7_b.png', 'retratos/f_b7_m.png', 'retratos/f_b7_p.png', 'retratos/f_b7_r.png', 'retratos/f_b7_s.png', 'retratos/m_a1.png', 'retratos/m_a1_b.png', 'retratos/m_a1_m.png', 'retratos/m_a1_p.png', 'retratos/m_a1_r.png', 'retratos/m_a1_s.png', 'retratos/m_a2.png', 'retratos/m_a2_b.png', 'retratos/m_a2_m.png', 'retratos/m_a2_p.png', 'retratos/m_a2_r.png', 'retratos/m_a2_s.png', 'retratos/m_a3.png', 'retratos/m_a3_b.png', 'retratos/m_a3_m.png', 'retratos/m_a3_p.png', 'retratos/m_a3_r.png', 'retratos/m_a3_s.png', 'retratos/m_a4.png', 'retratos/m_a4_b.png', 'retratos/m_a4_m.png', 'retratos/m_a4_p.png', 'retratos/m_a4_r.png', 'retratos/m_a4_s.png', 'retratos/m_a5.png', 'retratos/m_a5_b.png', 'retratos/m_a5_m.png', 'retratos/m_a5_p.png', 'retratos/m_a5_r.png', 'retratos/m_a5_s.png', 'retratos/m_a6.png', 'retratos/m_a6_b.png', 'retratos/m_a6_m.png', 'retratos/m_a6_p.png', 'retratos/m_a6_r.png', 'retratos/m_a6_s.png', 'retratos/m_b1.png', 'retratos/m_b1_b.png', 'retratos/m_b1_m.png', 'retratos/m_b1_p.png', 'retratos/m_b1_r.png', 'retratos/m_b1_s.png', 'retratos/m_b2.png', 'retratos/m_b2_b.png', 'retratos/m_b2_m.png', 'retratos/m_b2_p.png', 'retratos/m_b2_r.png', 'retratos/m_b2_s.png', 'retratos/m_b3.png', 'retratos/m_b3_b.png', 'retratos/m_b3_m.png', 'retratos/m_b3_p.png', 'retratos/m_b3_r.png', 'retratos/m_b3_s.png', 'retratos/m_b4.png', 'retratos/m_b4_b.png', 'retratos/m_b4_m.png', 'retratos/m_b4_p.png', 'retratos/m_b4_r.png', 'retratos/m_b4_s.png', 'retratos/m_b5.png', 'retratos/m_b5_b.png', 'retratos/m_b5_m.png', 'retratos/m_b5_p.png', 'retratos/m_b5_r.png', 'retratos/m_b5_s.png', 'retratos/m_b6.png', 'retratos/m_b6_b.png', 'retratos/m_b6_m.png', 'retratos/m_b6_p.png', 'retratos/m_b6_r.png', 'retratos/m_b6_s.png', 'retratos/m_b7.png', 'retratos/m_b7_b.png', 'retratos/m_b7_m.png', 'retratos/m_b7_p.png', 'retratos/m_b7_r.png', 'retratos/m_b7_s.png',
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
