'use strict';
/* =========================================================
   FÚTBOL: de la escuela del barrio a Europa. Entrenas,
   juegas partidos (minijuego de definición contra el arquero),
   te ficha un club mejor, te convoca la selección y cada
   4 años hay Mundial. Lesiones y edad pesan.
   ========================================================= */
const NIV_FUT = ['Escuela de fútbol', 'Juveniles', 'Segunda división', 'Primera división', 'Club europeo', 'Leyenda'];
const HAB_FUT = [0, 25, 45, 62, 80, 95];
const SUELDO_FUT = [0, 1500, 25000, 220000, 3000000, 8000000];
const CLUBES_FUT = [['Deportivo Barrio Unido', 'Atlético del Sur'], ['Juveniles del Real Andino', 'Cantera Sporting Costa'], ['Club Atlético Ribera', 'Unión Minera'], ['Universitario del Pacífico', 'Club Alianza Capital', 'Real Cordillera'], ['FC Lisboa Atlântico', 'AC Milano Nord', 'Real Club Ibérico', 'Olympique Riviera'], ['FC Lisboa Atlântico', 'Real Club Ibérico']];
const POSICIONES = ['⚽ Delantero', '🎯 Mediocampista', '🛡️ Defensa', '🧤 Arquero'];

const Futbol = {
  f() { return S.p.esp.futbol; },
  panel() {
    Panel.abrir('Fútbol', () => {
      const p = S.p, f = this.f();
      if (!f) return [
        { info: '⚽ <b>La carrera de futbolista</b> empieza de niño en una escuela de fútbol. Entrena, rinde en los partidos y los clubes grandes vendrán por ti. Necesitas buena salud; la defensa personal y el rasgo atleta ayudan.' },
        { ic: '🏟️', t: p.edad <= 16 ? 'Entrar a una escuela de fútbol' : 'Ir a una prueba en un club', s: p.edad <= 16 ? `Cuota ${fmt$(200 * eco())}/año` : 'Después de los 16 es difícil… pero no imposible', dis: p.edad < 6 ? 'Desde los 6 años.' : p.edad > 23 ? 'Ya es tarde para debutar como profesional.' : p.st.salud < 50 ? 'Necesitas salud de 50%.' : false, fn: () => this.empezar() },
      ];
      const its = [
        { kv: [['Nivel', NIV_FUT[f.nivel]], ['Club', f.club], ['Posición', f.pos], ['Partidos / goles', `${f.pj} / ${f.goles}`], ['Títulos', f.titulos || 0], ['Selección', f.seleccion ? `${pais().bandera} Convocad${gx(p, 'o', 'a')}` : 'No']] },
        { barra: ['⚽ Nivel de juego', f.hab, 'var(--ok)'] },
        f.nivel < 5 ? Barras.prog(`🏟️ Hacia ${NIV_FUT[f.nivel + 1]}`, f.hab, HAB_FUT[f.nivel + 1], 'var(--info)', HAB_FUT[f.nivel]) : null,
        f.lesion ? { info: `🩼 Estás lesionad${gx(p, 'o', 'a')}: no puedes jugar este año.` } : null,
        { ic: '🏋️', t: 'Entrenar', s: `+nivel de juego (${usosRestantes('futEntrenar', 3)} restantes)`, fn: () => { if (!usar('futEntrenar', 3)) return; const g = R.int(2, 5) + (Rasgos.tiene('atleta') ? 2 : 0) - (p.edad > 30 ? 2 : 0); f.hab = clamp(f.hab + Math.max(1, g)); mod({ salud: 1, estres: 1 }); Rasgos.pista('atleta'); toast('⚽ +nivel'); } },
        { ic: '🥅', t: 'Jugar un partido', s: `${usosRestantes('futPartido', 2)} partidos restantes · define frente al arquero`, dis: f.lesion ? 'Estás lesionado.' : false, fn: () => this.partido() },
        f.nivel < 4 ? { ic: '📝', t: 'Pedir una transferencia a un club mejor', s: `Necesitas nivel ${HAB_FUT[f.nivel + 1]} y buen rendimiento`, fn: () => this.transferencia() } : null,
        { ic: '🚪', t: 'Retirarte del fútbol', cls: 'peligro', fn: () => Modal.mostrar({ ic: '🚪', titulo: '¿Colgar los botines?', texto: `<p>${f.pj} partidos, ${f.goles} goles, ${f.titulos || 0} títulos.</p>`, opciones: [{ t: 'Retirarme', cls: 'peligro', fn: () => this.retiro() }, { t: 'Seguir' }] }) },
      ];
      return its;
    });
  },
  empezar() {
    const p = S.p;
    if (!usar('futInicio', 1)) return;
    if (p.edad > 16 && !R.chance(0.25 + Habilidades.nivel('combate') * 0.05 + (Rasgos.tiene('atleta') ? 0.25 : 0))) return aviso('No pasaste la prueba', '<p>"Tienes condiciones, pero llegas tarde. Sigue intentándolo."</p>', '⚽');
    if (p.edad <= 16) p.dinero -= 0;
    const pos = R.pick(POSICIONES);
    p.esp.futbol = { nivel: p.edad > 16 ? 1 : 0, hab: clamp(R.int(5, 20) + (Rasgos.tiene('atleta') ? 15 : 0) + Habilidades.nivel('combate') * 2), club: R.pick(CLUBES_FUT[p.edad > 16 ? 1 : 0]), pos, pj: 0, goles: 0, titulos: 0, seleccion: false, lesion: false, rend: 50 };
    log(`⚽ Entraste a ${p.esp.futbol.club} como ${pos.replace(/^\S+ /, '').toLowerCase()}.`, 'bueno');
    Efectos.celebrar('⚽', '¡A la cancha!', `<p>Juegas en <b>${p.esp.futbol.club}</b>. Entrena y rinde en los partidos para que te fichen clubes más grandes.</p>`);
  },
  /* Minijuego: el arquero da pistas; eliges hacia dónde definir */
  partido(mundial, alFin) {
    const p = S.p, f = this.f();
    if (!mundial && !usar('futPartido', 2)) return;
    const lados = ['izquierda', 'centro', 'derecha'], arquero = R.pick(lados);
    const mostrado = R.chance(0.7) ? arquero : R.pick(lados);
    const rival = mundial ? mundial.rival : R.pick(['el clásico rival', 'el líder del campeonato', 'un equipo que pelea el descenso', 'el campeón vigente']);
    Modal.mostrar({ ic: '🥅', titulo: mundial ? `🌍 Mundial: ${mundial.fase}` : `Partido contra ${rival}`, texto: `<p>Minuto ${R.int(60, 90)}. ${mundial ? `${rival} y tu selección empatan.` : 'Van empatados.'} Te queda el arquero solo enfrente.</p><p class="pista">El arquero parece cargar el peso hacia la ${mostrado}…</p>`, opciones: lados.map(l => op(`${{ izquierda: '⬅️', centro: '⬆️', derecha: '➡️' }[l]} Definir a la ${l}`, () => {
      const calidad = f.hab / 100;
      const gol = l !== arquero ? R.chance(0.55 + calidad * 0.4) : R.chance(0.08 + calidad * 0.15);
      f.pj++;
      if (gol) { f.goles++; f.rend = clamp(f.rend + 12); f.hab = clamp(f.hab + 1); mod({ felicidad: 6, fama: f.nivel >= 3 ? 2 : 0 }); log(`⚽ ¡GOOOL! Definiste a la ${l} ${mundial ? `contra ${rival} en el Mundial` : `contra ${rival}`}.`, 'raro'); if (typeof Sonido !== 'undefined') Sonido.tocar('exito'); }
      else { f.rend = clamp(f.rend - 8); mod({ felicidad: -3 }); log(`🧤 El arquero adivinó: atajó tu remate a la ${l}.`, 'malo'); if (typeof Sonido !== 'undefined') Sonido.tocar('fallo'); }
      if (!mundial && R.chance(0.05 - (Rasgos.tiene('atleta') ? 0.02 : 0))) { f.lesion = true; mod({ salud: -10 }); log('🩼 Te lesionaste en el partido. Te pierdes el resto de la temporada.', 'malo'); }
      if (alFin) alFin(gol);
    })) });
  },
  transferencia() {
    const p = S.p, f = this.f();
    if (!usar('futTransfer', 1)) return;
    if (f.hab >= HAB_FUT[f.nivel + 1] && R.chance(0.4 + f.rend / 200)) this.subir();
    else { f.rend = clamp(f.rend - 5); aviso('Ningún club ofertó', `<p>Necesitas nivel ${HAB_FUT[f.nivel + 1]} (tienes ${f.hab}) y buenos partidos.</p>`, '📝'); }
  },
  subir() {
    const p = S.p, f = this.f();
    f.nivel++; f.club = R.pick(CLUBES_FUT[Math.min(f.nivel, 5)]);
    const prima = Math.round(SUELDO_FUT[f.nivel] * 0.5 * (f.nivel >= 4 ? 1 : Math.max(eco(), 0.5)));
    p.dinero += prima; mod({ fama: f.nivel * 3, felicidad: 10 });
    log(`✍️ ¡Fichaste por <b>${f.club}</b>! Ahora juegas en ${NIV_FUT[f.nivel].toLowerCase()}. Prima: ${fmt$(prima)}.`, 'raro');
    if (f.nivel >= 3) Noticias.emitir(`${p.nombre} ${p.apellido} es nuevo jugador de ${f.club}.`);
    Efectos.celebrar('✍️', '¡Fichaje!', `<p>Nuevo club: <b>${f.club}</b> (${NIV_FUT[f.nivel]}).</p><p>Prima de fichaje: ${fmt$(prima)}.</p>`);
    if (f.nivel >= 4) Estado.darLogro('europa');
  },
  retiro() {
    const p = S.p, f = this.f();
    log(`🥾 Colgaste los botines: ${f.pj} partidos, ${f.goles} goles, ${f.titulos || 0} títulos.`, 'info');
    if (f.goles >= 150 || (f.titulos || 0) >= 3 || f.mundial) { f.nivel = 5; Noticias.emitir(`Se retira una leyenda: ${p.nombre} ${p.apellido} dice adiós al fútbol.`); }
    p.cont.futbolista = { goles: f.goles, nivel: f.nivel, mundial: !!f.mundial };
    p.esp.futbol = null;
  },
  /* El Mundial: 3 partidos de definición */
  mundial() {
    const p = S.p, f = this.f();
    const fases = [['Cuartos de final', 'Brasil del Norte'], ['Semifinal', 'Los Tulipanes'], ['La gran final', 'La Albiceleste del Sur']];
    let i = 0;
    Noticias.emitir(`¡Empieza el Mundial! ${p.nombre} ${p.apellido} está en la lista de la selección.`, { modal: true, importante: true, ic: '🌍', cuerpo: '<p>Todo el país se detiene.</p>' });
    const jugar = () => this.partido({ fase: fases[i][0], rival: fases[i][1] }, gol => {
      const gana = gol ? R.chance(0.8) : R.chance(0.3);
      if (!gana) { log(`🌍 Tu selección quedó eliminada en ${fases[i][0].toLowerCase()}.`, 'malo'); mod({ felicidad: -8 }); return; }
      i++;
      if (i < fases.length) { log(`🌍 ¡Tu selección pasó a ${fases[i][0].toLowerCase()}!`, 'bueno'); jugar(); }
      else { f.mundial = true; f.titulos = (f.titulos || 0) + 1; mod({ fama: 30, felicidad: 25 }); Estado.darLogro('mundial'); p.dinero += Math.round(1e6 * Math.max(eco(), 0.5)); Noticias.emitir(`¡CAMPEONES DEL MUNDO! ${p.nombre} ${p.apellido}, héroe nacional.`, { importante: true }); Efectos.celebrar('🏆', '¡CAMPEÓN DEL MUNDO!', '<p>Levantas la copa. Un país entero llora contigo.</p>'); }
    });
    jugar();
  },
  anual() {
    const p = S.p, f = this.f();
    if (!f || p.carcel) return 0;
    f.lesion = false;
    if (p.edad > 30) f.hab = clamp(f.hab - R.int(2, 5));
    if (!p.usos.futEntrenar) f.hab = clamp(f.hab - 2);
    // Temporada: título según rendimiento
    if (f.nivel >= 2 && f.rend > 70 && R.chance(0.25)) { f.titulos = (f.titulos || 0) + 1; mod({ felicidad: 10, fama: 3 }); log(`🏆 ¡${f.club} salió campeón de la temporada!`, 'raro'); }
    // Ofertas de clubes grandes
    if (f.nivel < 4 && f.hab >= HAB_FUT[f.nivel + 1] && f.rend > 60 && R.chance(0.35)) this.subir();
    f.rend = clamp(f.rend * 0.7 + 15);
    // Selección y Mundial
    if (f.nivel >= 3 && f.hab >= 70) { if (!f.seleccion && R.chance(0.4)) { f.seleccion = true; log(`${pais().bandera} ¡Te convocaron a la selección nacional!`, 'raro'); mod({ fama: 8 }); } }
    if (f.seleccion && S.anio % 4 === 2 && p.edad <= 36) this.mundial();
    if (p.edad >= 37 && R.chance(0.5)) { this.retiro(); return 0; }
    const sueldo = Math.round(SUELDO_FUT[f.nivel] * (f.nivel >= 4 ? 1 : Math.max(eco(), 0.5)));
    return sueldo;
  },
};
