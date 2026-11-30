'use strict';
/* =========================================================
   MÚSICA: compón canciones, lanza sencillos, graba álbumes,
   sal de gira, colabora y gana el Gramófono de Oro.
   Los géneros de moda cambian cada año.
   ========================================================= */
const GENEROS_MUS = ['Pop', 'Reguetón', 'Rock', 'Cumbia', 'Salsa', 'Indie', 'Trap', 'Balada'];
const NIV_MUS = ['Artista local', 'Promesa', 'Artista nacional', 'Estrella internacional', 'Leyenda'];
const FANS_MUS = [0, 5000, 100000, 1000000, 10000000];
const TITULOS_CANCION = [['Corazón', 'Noche', 'Fuego', 'Luna', 'Ciudad', 'Verano', 'Lágrimas', 'Baila'], ['de cristal', 'sin ti', 'en la playa', 'a medianoche', 'del barrio', 'eterno', 'contigo', 'prohibido']];

const Musica = {
  m() { return S.p.esp.musica; },
  moda() { if (!S.modaMus || S.modaMus.anio !== S.anio) S.modaMus = { anio: S.anio, genero: R.pick(GENEROS_MUS) }; return S.modaMus.genero; },
  nivel() { const m = this.m(); let n = 0; while (n < 4 && m.fans >= FANS_MUS[n + 1]) n++; return n; },
  panel() {
    Panel.abrir('Carrera musical', () => {
      const p = S.p, m = this.m();
      if (!m) return [
        { info: `🎤 <b>Vivir de la música</b>: compón canciones (tu habilidad de música importa), lánzalas, junta fans, graba álbumes y sal de gira. Este año está de moda el <b>${this.moda()}</b>.` },
        { ic: '🎸', t: 'Lanzarte como artista', s: Habilidades.nivel('musica') >= 2 ? `Tu música: nivel ${Habilidades.nivel('musica')}` : 'Recomendado: música nivel 2 o más', dis: p.edad < 13 ? 'Desde los 13 años.' : false, fn: () => this.empezar() },
      ];
      const n = this.nivel();
      return [
        { kv: [['Nombre artístico', m.nombre], ['Género', m.genero], ['Nivel', NIV_MUS[n]], ['Fans', fmtNum(m.fans)], ['Canciones sin lanzar', m.cajon.length], ['Éxitos', m.hits], ['Álbumes', m.albumes], ['Gramófonos de Oro', '🏆'.repeat(m.premios) || '0']] },
        n < 4 ? Barras.prog(`🎤 Hacia ${NIV_MUS[n + 1]}`, m.fans, FANS_MUS[n + 1], 'var(--fama)', FANS_MUS[n]) : null,
        { info: `📈 Moda del año: <b>${this.moda()}</b>${this.moda() === m.genero ? ' — ¡es tu género!' : ''}` },
        { ic: '✍️', t: 'Componer una canción', s: `${usosRestantes('musComponer', 3)} restantes · tu nivel de música define la calidad`, fn: () => this.componer() },
        { ic: '📻', t: 'Lanzar un sencillo', s: m.cajon.length ? `Tu mejor canción: «${m.cajon.slice().sort((a, b) => b.q - a.q)[0].t}»` : 'Primero compón algo', dis: m.cajon.length ? false : 'No tienes canciones.', fn: () => this.sencillo() },
        { ic: '💿', t: 'Grabar un álbum', s: `Necesitas 8 canciones · estudio ${fmt$(this.costoAlbum())}`, dis: m.cajon.length < 8 ? `Tienes ${m.cajon.length}/8 canciones.` : p.dinero < this.costoAlbum() ? 'No te alcanza para el estudio.' : false, fn: () => this.album() },
        { ic: '🚌', t: 'Salir de gira', s: m.fans < 2000 ? 'Necesitas al menos 2 mil fans' : 'Mucho dinero, mucho cansancio', dis: m.fans < 2000 ? 'Necesitas más fans.' : false, fn: () => this.gira() },
        { ic: '🤝', t: 'Colaborar con un artista famoso', s: 'Si acepta, ganas sus fans', dis: m.fans < 20000 ? 'Necesitas 20 mil fans.' : false, fn: () => this.colab() },
        { ic: '🔄', t: 'Cambiar de género musical', fn: () => this.elegirGenero() },
        { ic: '🚪', t: 'Dejar la música', cls: 'peligro', fn: () => { log(`🎤 Dejaste la música con ${fmtNum(m.fans)} fans y ${m.hits} éxitos.`); p.esp.musica = null; } },
      ];
    });
  },
  empezar() {
    const p = S.p;
    Modal.mostrar({ ic: '🎤', titulo: 'Tu nombre artístico', html: `<input type="text" id="m-txt" maxlength="24" value="${esc(R.pick([p.nombre, p.nombre + ' ' + p.apellido, 'Lil ' + p.nombre, p.apellido.toUpperCase(), 'DJ ' + p.nombre]))}">`, opciones: [{ t: 'Siguiente', cls: 'ok', fn: () => {
      p.esp.musica = { nombre: ($('#m-txt').value || '').trim() || p.nombre, genero: 'Pop', fans: R.int(20, 200), cajon: [], hits: 0, albumes: 0, premios: 0 };
      Rasgos.pista('artista');
      this.elegirGenero();
    } }] });
  },
  elegirGenero() {
    const m = this.m();
    Modal.mostrar({ ic: '🎶', titulo: '¿Qué música haces?', texto: `<p>Este año está de moda el <b>${this.moda()}</b>.</p>`, opciones: GENEROS_MUS.map(g => op(`${g}${g === this.moda() ? ' 🔥' : ''}`, () => { m.genero = g; log(`🎶 Ahora haces ${g.toLowerCase()} como «${esc(m.nombre)}».`); })) });
  },
  componer() {
    const p = S.p, m = this.m();
    if (!usar('musComponer', 3)) return;
    const q = clamp(Habilidades.nivel('musica') * 7 + p.st.inteligencia / 6 + R.int(-10, 20) + (Rasgos.tiene('artista') ? 10 : 0));
    const t = `${R.pick(TITULOS_CANCION[0])} ${R.pick(TITULOS_CANCION[1])}`;
    m.cajon.push({ t, q });
    Habilidades.ganar('musica', 12, true);
    log(`✍️ Compusiste «${t}». ${q >= 75 ? 'Sientes que es especial.' : q >= 50 ? 'Está bien.' : 'No es tu mejor obra.'}`);
    toast(`🎵 Calidad: ${q >= 75 ? '⭐⭐⭐' : q >= 50 ? '⭐⭐' : '⭐'}`);
  },
  sencillo() {
    const p = S.p, m = this.m();
    if (!usar('musSencillo', 2)) return;
    m.cajon.sort((a, b) => b.q - a.q);
    const c = m.cajon.shift();
    Efectos.suspenso(`📻 «${c.t}» sale en todas las plataformas…`, () => {
      const moda = m.genero === this.moda() ? 1.8 : 1;
      const exito = R.chance(clamp((c.q - 35) / 100 * moda + p.st.fama / 400, 0.02, 0.85));
      const nuevos = Math.round((exito ? R.int(20, 80) : R.int(2, 8)) * Math.max(400, m.fans * 0.15) * moda / 8);
      m.fans += nuevos;
      if (exito) {
        m.hits++; mod({ fama: 6, felicidad: 10 });
        const g = Math.round(nuevos * 0.4 * Math.max(eco(), 0.5)); p.dinero += g;
        log(`🔥 ¡«${c.t}» es un éxito! +${fmtNum(nuevos)} fans y ${fmt$(g)} en regalías.`, 'raro');
        Efectos.celebrar('🔥', '¡Tienes un hit!', `<p>«${c.t}» suena en todas partes.</p><p>+${fmtNum(nuevos)} fans · ${fmt$(g)}</p>`);
        if (m.fans > 500000) Noticias.emitir(`«${c.t}», de ${esc(m.nombre)}, es la canción más escuchada del momento.`);
      } else log(`📻 Lanzaste «${c.t}». Pasó sin pena ni gloria (+${fmtNum(nuevos)} fans).`);
      this.subirNivel();
    }, 1500, '📻');
  },
  costoAlbum() { return Math.round(8000 * Math.max(eco(), 0.5)); },
  album() {
    const p = S.p, m = this.m();
    if (!usar('musAlbum', 1)) return;
    p.dinero -= this.costoAlbum();
    const canciones = m.cajon.sort((a, b) => b.q - a.q).splice(0, 8);
    const q = canciones.reduce((s, c) => s + c.q, 0) / 8;
    m.albumes++;
    const ventas = Math.round(m.fans * R.float(0.05, 0.3) * (q / 60) * (m.genero === this.moda() ? 1.5 : 1));
    const g = Math.round(ventas * 6 * Math.max(eco(), 0.5));
    m.fans += Math.round(ventas * 0.5); p.dinero += g; mod({ fama: 4 });
    log(`💿 Lanzaste tu álbum número ${m.albumes} (calidad ${Math.round(q)}): ${fmtNum(ventas)} copias y ${fmt$(g)}.`, q > 70 ? 'raro' : 'bueno');
    if (q >= 80) m.obraMaestra = true;
    this.subirNivel();
  },
  gira() {
    const p = S.p, m = this.m();
    if (!usar('musGira', 1)) return;
    const g = Math.round(m.fans * R.float(0.3, 1.2) * Math.max(eco(), 0.5));
    p.dinero += g; m.fans += Math.round(m.fans * R.float(0.05, 0.2));
    mod({ estres: 12, salud: -4, felicidad: 6, fama: 2 }); p.adic.alcohol = clamp(p.adic.alcohol + 6);
    log(`🚌 Saliste de gira y ganaste ${fmt$(g)}. Volviste agotad${gx(p, 'o', 'a')}.`, 'bueno');
    if (R.chance(0.1)) { const pa = pareja(); if (pa) { pa.cercania = clamp(pa.cercania - 12); log(`${pa.nombre} se siente abandonad${gx(pa, 'o', 'a')} por tanta gira.`, 'malo'); } }
    this.subirNivel();
  },
  colab() {
    const p = S.p, m = this.m();
    if (!usar('musColab', 1)) return;
    const artista = R.pick(['Luna Rivera', 'El Fénix', 'Kali Moon', 'DJ Atlas', 'Valentina Sol', 'Los Hermanos del Sur']);
    if (R.chance(0.35 + m.hits * 0.05 + p.st.fama / 300)) { const n = Math.round(m.fans * R.float(0.3, 1)); m.fans += n; mod({ fama: 5 }); log(`🤝 Grabaste un tema con ${artista}. +${fmtNum(n)} fans.`, 'raro'); this.subirNivel(); }
    else { log(`🤝 ${artista} no respondió a tu propuesta.`, 'malo'); toast('No aceptó esta vez.'); }
  },
  subirNivel() {
    const m = this.m(), n = this.nivel();
    if (n > (m.nivelVisto || 0)) {
      m.nivelVisto = n;
      Efectos.celebrar('🎤', `¡${NIV_MUS[n]}!`, `<p>«${esc(m.nombre)}» ya tiene ${fmtNum(m.fans)} fans.</p>`);
      if (n >= 3) Estado.darLogro('estrellaMusica');
    }
  },
  anual() {
    const p = S.p, m = this.m();
    if (!m || p.carcel) return 0;
    this.moda();
    if (!p.usos.musSencillo && !p.usos.musGira) m.fans = Math.round(m.fans * 0.92);
    // Premios del año
    if (m.hits && (m.obraMaestra || m.fans > 300000) && R.chance(0.25 + m.hits * 0.03)) {
      m.premios++; m.obraMaestra = false; mod({ fama: 10, felicidad: 15 }); Estado.darLogro('gramofono');
      log(`🏆 ¡Ganaste el Gramófono de Oro!`, 'raro'); Noticias.emitir(`${esc(m.nombre)} gana el Gramófono de Oro.`);
    }
    return Math.round(m.fans * 0.01 * Math.max(eco(), 0.5));
  },
};
