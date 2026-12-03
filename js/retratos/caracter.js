'use strict';
/* =========================================================
   CARÁCTER: cada persona (y tú) tiene una forma de ser
   aleatoria que cambia cómo se relaciona: si es fácil
   conversar, si presta dinero, si es fiel, si es celosa…
   ========================================================= */
const CARACTERES = {
  amable:      { ic: '😊', n: 'Amable', d: 'Es fácil llevarse bien con esta persona.', conv: 0.95, dinero: 1.1 },
  gracioso:    { ic: '😂', n: 'Gracioso', d: 'Te hace reír; las conversaciones alegran.', conv: 0.92, fel: 2 },
  grunon:      { ic: '😤', n: 'Gruñón', d: 'Las conversaciones suelen terminar en discusión.', conv: 0.6 },
  generoso:    { ic: '🤲', n: 'Generoso', d: 'Suele ayudarte con dinero.', dinero: 1.6 },
  tacano:      { ic: '🪙', n: 'Tacaño', d: 'Casi nunca presta dinero.', dinero: 0.35 },
  leal:        { ic: '🛡️', n: 'Leal', d: 'Muy fiel; difícil que te deje.', infiel: 0.2, ruptura: 0.5 },
  coqueto:     { ic: '😏', n: 'Coqueto', d: 'Le encanta coquetear… con todo el mundo.', infiel: 3 },
  celoso:      { ic: '👀', n: 'Celoso', d: 'Nota todo: es más fácil que descubra secretos.', celos: 2.2 },
  materialista:{ ic: '💎', n: 'Materialista', d: 'Los regalos caros le encantan.', regalo: 1.7 },
  ambicioso:   { ic: '🚀', n: 'Ambicioso', d: 'Siempre quiere más: trabaja duro y exige.', trabajo: 4 },
  perezoso:    { ic: '🛋️', n: 'Perezoso', d: 'Lo mínimo indispensable, pero muy tranquilo.', trabajo: -4, horas: 1 },
  intelectual: { ic: '🤓', n: 'Intelectual', d: 'Ama aprender y debatir.', estudio: 1 },
  romantico:   { ic: '🌹', n: 'Romántico', d: 'Pone el corazón en todo.', citas: 0.06, regalo: 1.3 },
  fiestero:    { ic: '🥳', n: 'Fiestero', d: 'Nunca dice que no a un plan.', fel: 1, alcohol: 2 },
  dramatico:   { ic: '🎭', n: 'Dramático', d: 'Todo es una tragedia o una telenovela.', conv: 0.75, ruptura: 1.5 },
  sereno:      { ic: '🧘', n: 'Sereno', d: 'Nada le altera; contagia calma.', estres: -2 },
};
const Caracter = {
  de(r) {
    if (!r.caracter || !CARACTERES[r.caracter]) {
      const rnd = semilla('car' + (r.id || r.nombre || ''));
      const ks = Object.keys(CARACTERES);
      r.caracter = ks[Math.floor(rnd() * ks.length)];
    }
    return CARACTERES[r.caracter];
  },
  ef(r, k, def = 1) { const c = this.de(r); return c[k] ?? def; },
  info(r) { const c = this.de(r); return { info: `🧠 Carácter: <b>${c.ic} ${c.n}</b> — ${c.d}` }; },
  /* Efectos del carácter del jugador cada año */
  anual() {
    const p = S.p, c = this.de(p);
    if (c.fel) mod({ felicidad: c.fel });
    if (c.estres) mod({ estres: c.estres * 2 });
    if (c.alcohol && p.edad >= 18) p.adic.alcohol = clamp(p.adic.alcohol + c.alcohol);
    if (c.trabajo && p.trabajo) p.trabajo.desempeno = clamp(p.trabajo.desempeno + c.trabajo);
  },
};
