'use strict';
/* =========================================================
   AJUSTES: animaciones, vibración, sonido, moneda local,
   ventanas emergentes. Se guardan en este navegador.
   ========================================================= */
const CLAVE_AJUSTES = 'otravida_ajustes_v1';
const AJUSTES_DEF = { fluent: true, animaciones: 'completas', vibracion: true, sonido: true, moneda: true, ventanas: 'normales', retratos: 'dibujos', escena: true, terror: 'inquietante', musica: true, pixel: true };
const Ajustes = {
  _c: null,
  todos() {
    if (!this._c) { try { this._c = { ...AJUSTES_DEF, ...(JSON.parse(localStorage.getItem(CLAVE_AJUSTES)) || {}) }; } catch (e) { this._c = { ...AJUSTES_DEF }; } }
    return this._c;
  },
  get(k) { return this.todos()[k]; },
  set(k, v) { this.todos()[k] = v; try { localStorage.setItem(CLAVE_AJUSTES, JSON.stringify(this._c)); } catch (e) {} },
  reducido() { return this.get('animaciones') === 'reducidas' || (typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches); },
  /* Máximo de celebraciones y "últimas horas" en ventana por año */
  limiteVentanas() { return this.get('ventanas') === 'minimas' ? 1 : 2; },
  creditos() {
    const R_ = [
      ['🎨', 'Fluent Emoji', 'Microsoft', 'MIT', 'Los iconos de colores de botones, tarjetas y ventanas.', 'iconos/fluent/LICENCIA.txt'],
      ['🚀', 'Space Kit', 'Kenney (kenney.nl)', 'CC0 (dominio público)', 'La nave, los meteoritos, los cristales, los astronautas y las antenas de Patrulla estelar.', 'modelos/espacio/LICENCIA-kenney.txt'],
      ['🧊', 'Three.js', 'Autores de three.js', 'MIT', 'El motor de los juegos 3D.', 'lib/LICENCIA-three.txt'],
      ['🔤', 'Fredoka y Nunito', 'Google Fonts', 'SIL Open Font License', 'Las tipografías de títulos y textos.', 'css/fuentes/LICENCIA-fredoka.txt'],
    ];
    Modal.mostrar({ ic: '📜', titulo: 'Créditos y licencias', texto: `<p>Otra Vida usa estos diseños gratuitos. ¡Gracias a sus autores!</p>${R_.map(([ic, n, a, l, d, f]) => `<div class="credito"><b>${ic} ${n}</b><small>${a} · ${l}</small><p>${d}</p><a href="${f}" target="_blank" rel="noopener">Ver licencia</a></div>`).join('')}<p class="nota">Las escenas pixel art, los retratos, la música y los sonidos se generan con código propio del juego.</p>`, opciones: [{ t: 'Cerrar', fn: () => {} }] });
  },
  panel() {
    Panel.abrir('Ajustes', () => {
      const a = this.todos();
      const alt = (ic, t, s, k, valores, etiquetas) => ({ ic, t: `${t}: ${etiquetas[valores.indexOf(a[k])]}`, s, fn: () => { const i = (valores.indexOf(a[k]) + 1) % valores.length; this.set(k, valores[i]); if (k === 'moneda' || k === 'retratos' || k === 'escena') render(); if (k === 'sonido') Melodia.alternar(); } });
      return [
        { sec: 'Experiencia' },
        alt('✨', 'Animaciones', 'Confeti, números flotantes y destellos', 'animaciones', ['completas', 'reducidas'], ['completas', 'reducidas']),
        alt('🪟', 'Ventanas emergentes', 'Mínimas: menos celebraciones y noticias interrumpiendo', 'ventanas', ['normales', 'minimas'], ['normales', 'mínimas']),
        alt('🖼️', 'Retratos', 'Dibujos a mano (adolescentes y adultos) o ilustraciones generadas', 'retratos', ['dibujos', 'ilustrados'], ['dibujos', 'ilustrados']),
        { ic: '🎨', t: `Iconos Fluent: ${a.fluent === false ? 'desactivados' : 'activados'}`, s: 'Iconos de colores iguales en todos los teléfonos (Fluent Emoji de Microsoft)', fn: () => { this.set('fluent', a.fluent === false); if (a.fluent === false) document.querySelectorAll('img.fe').forEach(i => i.replaceWith(document.createTextNode(i.alt))); else Iconos.pintar(); } },
        alt('👾', 'Escenas pixel art', 'Animación en pixel art arriba de cada evento aleatorio', 'pixel', [true, false], ['activadas', 'desactivadas']),
        alt('🏠', 'Escena del hogar', 'El dibujo de tu casa y tu familia en la pantalla principal', 'escena', [true, false], ['visible', 'oculta']),
        { ic: '👻', t: `Nivel de terror: ${{ apagado: 'apagado', inquietante: 'inquietante', terror: 'terror (con sustos)' }[a.terror || 'inquietante']}`, s: 'Casas embrujadas, OVNIs, noches de miedo. "Terror" incluye sustos con grito y figura', fn: () => { const v = ['apagado', 'inquietante', 'terror'], n = v[(v.indexOf(a.terror || 'inquietante') + 1) % 3]; this.set('terror', n); if (n === 'terror') toast('⚠️ Sustos con sonido fuerte y vibración. Baja el volumen si estás en público.'); } },
        alt('📳', 'Vibración', 'En el celular, en los grandes momentos', 'vibracion', [true, false], ['activada', 'desactivada']),
        alt('🔊', 'Sonido', 'Efectos cortos de éxito, fracaso y suspenso', 'sonido', [true, false], ['activado', 'desactivado']),
        { ic: '🎵', t: `Música de fondo: ${a.musica === false ? 'desactivada' : 'activada'}`, s: 'Melodía que cambia con tu etapa de la vida y tu ánimo', fn: () => { this.set('musica', a.musica === false); Melodia.alternar(); } },
        alt('💱', 'Moneda', 'Mostrar el dinero en la moneda de tu país', 'moneda', [true, false], ['moneda local', 'dólares']),
        { ic: '🛸', t: `Modo absurdo: ${Absurdo.activo() ? 'activado' : 'desactivado'}`, s: 'Ciencia loca, abducciones, multiverso… o vida 100% realista', fn: () => Absurdo.alternar() },
        { ic: '🌃', t: 'Tema neón', s: document.documentElement.dataset.neon ? 'Activado: noche de ciudad con luces' : 'Desactivado', fn: () => { const r = document.documentElement; if (r.dataset.neon) { delete r.dataset.neon; } else { r.dataset.neon = '1'; r.dataset.theme = 'dark'; } try { localStorage.setItem('otravida_neon', r.dataset.neon ? '1' : ''); localStorage.setItem('otravida_tema', r.dataset.theme || ''); } catch (e) {} } },
        { ic: '🌓', t: 'Tema claro / oscuro', fn: () => { const r = document.documentElement; const oscuro = r.dataset.theme ? r.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches; r.dataset.theme = oscuro ? 'light' : 'dark'; if (oscuro) delete r.dataset.neon; try { localStorage.setItem('otravida_neon', r.dataset.neon ? '1' : ''); } catch (e) {} try { localStorage.setItem('otravida_tema', r.dataset.theme); } catch (e) {} } },
        { sec: 'Ayuda' },
        { ic: '📜', t: 'Créditos y licencias', s: 'Los diseños gratuitos que usa el juego', fn: () => Ajustes.creditos() },
        { ic: '🐞', t: `Registro de errores (${Errores.lista().length})`, s: 'Si algo falla, copia esto y envíalo para poder arreglarlo', fn: () => this.errores() },
      ];
    });
  },
  errores() {
    Panel.abrir('Registro de errores', () => {
      const l = Errores.lista().slice().reverse();
      if (!l.length) return [{ info: '✅ No se ha registrado ningún error. ¡Todo en orden!' }];
      const texto = l.map(e => `[${e.f}] ${e.donde}: ${e.msg} ${e.linea}${e.edad != null ? ' (edad ' + e.edad + ')' : ''}`).join('\n');
      return [
        { ic: '📋', t: 'Copiar todo', s: 'Para pegarlo en un mensaje', fn: () => { try { navigator.clipboard.writeText(texto).then(() => toast('📋 Copiado'), () => toast('No se pudo copiar')); } catch (e) { toast('No se pudo copiar'); } } },
        { ic: '🧹', t: 'Borrar registro', fn: () => { Errores.borrar(); Panel.cerrar(); } },
        { sec: 'Últimos errores' },
        ...l.map(e => ({ info: `<b>${e.f}</b> · ${e.donde}<br>${e.msg}<br><small>${e.linea}</small>` })),
      ];
    });
  },
};

/* ---------- Monedas locales (internamente todo está en dólares) ---------- */
const MONEDAS = {
  'Perú': { s: 'S/ ', t: 3.75 }, 'México': { s: 'MX$', t: 18 }, 'Colombia': { s: 'COL$', t: 4000 }, 'Argentina': { s: 'AR$', t: 1000 },
  'Chile': { s: 'CLP$', t: 950 }, 'España': { s: '€', t: 0.92 }, 'Estados Unidos': { s: '$', t: 1 }, 'Reino Unido': { s: '£', t: 0.79 },
};
const Moneda = {
  actual() { if (!S || !S.p || !Ajustes.get('moneda')) return { s: '$', t: 1 }; return MONEDAS[S.p.pais] || { s: '$', t: 1 }; },
  tasa() { return this.actual().t; },
};
/* ---------- Dificultad: fácil, realista o despiadada ---------- */
const DIFICULTADES = { facil: '🌤️ Fácil', realista: '⚖️ Realista', despiadada: '💀 Despiadada' };
function dif(facil, realista, despiadada) { const d = (S && S.dif) || 'realista'; return d === 'facil' ? facil : d === 'despiadada' ? despiadada : realista; }
