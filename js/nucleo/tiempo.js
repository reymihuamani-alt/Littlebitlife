'use strict';
/* =========================================================
   TIEMPO LIBRE: un presupuesto de horas por año que comparten
   todas las actividades. Depende de tu edad, trabajo, estudios
   e hijos. Obliga a elegir qué vida quieres vivir.
   ========================================================= */
/* Horas que cuesta cada actividad (por prefijo de su clave). Lo no listado es gratis. */
const COSTO_TIEMPO = {
  vacaciones: 2, semanaModa: 2, gala: 2, citas: 1, cita: 1, citaSecreta: 1, intimidad: 1, viajeRom: 2, terapiaP: 1,
  gym: 1, correr: 1, meditar: 1, biblio: 1, dieta: 1, cine: 1, disco: 1, spa: 1, casino: 1, loteria: 0,
  estudiar: 1, faltar: 1, fiestaU: 1, practicaTotal: 1, claseTotal: 1, profesor: 1,
  casting: 1, audicion: 1, publicar: 1, colab: 1, entrenarL: 1, pelearL: 1, simulador: 1, fisicaA: 1, clasesA: 1,
  book: 1, piel: 0, preparador: 1, fiestaModa: 1, dietaExtrema: 0, jurado: 1, maestros: 1, pelicula: 2,
  peleaCalle: 1, crimen_: 1, vender: 1, encargo: 1, estudiarObj: 1, actuar: 1, rastros: 1, investigarCaso: 1,
  bazar: 1, detector: 1, experimento: 1, aventuraTio: 1, carrera: 1, excavar: 1,
  amigos: 1, socializar: 1, duro: 1, extra: 1, vec_: 1, cena_: 1, cenaFamilia: 1, tiempo: 1, tareas: 1, cuidar: 1, masc: 0,
  jugar: 1, cuento: 1, terapia: 1, chequeo: 0, app: 1, novela: 1, obraMaestra: 1, venderComida: 1, freelance: 1, bares: 1,
  cuadros: 1, articulos: 1, feria: 1, repararAutos: 1, clasesDefensa: 1, clasesCocina: 1, voluntarioEmerg: 1,
  futEntrenar: 1, futPartido: 1, futInicio: 0, futTransfer: 0, musAlbum: 1, musColab: 1, propina: 0, musComponer: 1, musGira: 2, musSencillo: 1, infJugar: 1, infExplorar: 1, infTravesura: 1, infAmigo: 1,
};
const Tiempo = {
  costo(clave) {
    let mejor = null;
    for (const k in COSTO_TIEMPO) if (clave.startsWith(k) && (!mejor || k.length > mejor.length)) mejor = k;
    return mejor ? COSTO_TIEMPO[mejor] : 0;
  },
  sinLimite() { const p = S.p; return !!(p.carcel || (typeof Apocalipsis !== 'undefined' && Apocalipsis.activo())); },
  max() {
    const p = S.p;
    if (p.edad < 6) return 5;
    let h = p.edad < 18 ? 9 : 12;
    if (p.trabajo) h -= 3;
    if (p.medioTiempo) h -= 1;
    if (p.edu.enCurso) h -= 2;
    if (p.esp.politica && p.esp.politica.cargo) h -= 2;
    h -= Math.min(3, hijos().filter(x => x.edad < 6 && x.viveCon !== 'otro').length);
    if (p.crianzaSola) h -= 2;
    if (p.jubilado) h += 3;
    if (p.edad >= 18 && !p.trabajo && !p.edu.enCurso && !p.jubilado) h += 2;
    if (p.edad >= 80) h -= 2;
    if (Rasgos.tiene('ansioso')) h -= 1;
    h += Caracter.ef(p, 'horas', 0);
    return Math.max(3, h);
  },
  usadas() { return S.p.usos._horas || 0; },
  restante() { return this.max() - this.usadas(); },
  /* Lo llama usar(): devuelve false si no alcanza el tiempo */
  gastar(clave) {
    if (!S || !S.p || this.sinLimite()) return true;
    const c = this.costo(clave);
    if (!c) return true;
    if (this.restante() < c) {
      toast(`⏳ No te queda tiempo libre este año (${this.restante()} h). Cumple años o deja algo para el próximo.`);
      return false;
    }
    S.p.usos._horas = this.usadas() + c;
    return true;
  },
  devolver(clave) { const c = this.costo(clave); if (c) S.p.usos._horas = Math.max(0, this.usadas() - c); },
  texto() { return this.sinLimite() ? '' : `⏳ <b>${this.restante()}/${this.max()}</b> h libres`; },
  explicar() {
    const p = S.p, partes = [];
    if (p.trabajo) partes.push('trabajo −3'); if (p.medioTiempo) partes.push('medio tiempo −1'); if (p.edu.enCurso) partes.push('estudios −2');
    if (p.esp.politica && p.esp.politica.cargo) partes.push('cargo público −2');
    const bebes = Math.min(3, hijos().filter(x => x.edad < 6 && x.viveCon !== 'otro').length); if (bebes) partes.push(`hijos pequeños −${bebes}`);
    if (p.crianzaSola) partes.push('crianza en solitario −2'); if (p.jubilado) partes.push('jubilación +3');
    return `Este año tienes <b>${this.restante()} de ${this.max()}</b> horas libres${partes.length ? ` (${partes.join(', ')})` : ''}. Cada actividad consume horas: elige bien.`;
  },
};
