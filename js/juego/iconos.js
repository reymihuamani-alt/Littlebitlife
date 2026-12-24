/* =========================================================
   Iconos Fluent: cambia los emojis de los bloques principales
   por los Fluent Emoji de Microsoft (licencia MIT), que se ven
   iguales en todos los teléfonos. Se apagan en Ajustes.
   ========================================================= */
const Iconos = {
  SEL: ['.item > .ic', '.st-ic', '#nav button > span', '#modal .m-ic', '.a-ic', '.hero-ic', '.ficha > span', '.f-ic', '.jg-ic', '.lapida', '.vida-mini em', '#cabecera #btn-guia', '.cinta'].join(','),
  activo() { return typeof Ajustes === 'undefined' || Ajustes.get('fluent') !== false; },
  clave(e) { return [...e].map(c => c.codePointAt(0)).filter(c => c !== 0xfe0f).map(c => c.toString(16)).join('-'); },
  url(e) { const k = this.clave(e); return FLUENT_LISTA.has(k) ? `iconos/fluent/${k}.svg` : null; },
  img(e) { const u = this.url(e); return u ? `<img class="fe" src="${u}" alt="${e}" draggable="false">` : null; },
  /* Reemplaza el emoji del principio en elementos que solo tienen texto */
  pintar(raiz = document) {
    if (!this.activo()) return;
    raiz.querySelectorAll(this.SEL).forEach(el => {
      if (el.querySelector('img,svg,canvas,.retrato')) return;
      const t = el.textContent.trim(); if (!t) return;
      const m = t.match(/^(\p{Extended_Pictographic}(?:\uFE0F|\u200D\p{Extended_Pictographic}|[\u{1F3FB}-\u{1F3FF}])*|[\u{1F1E6}-\u{1F1FF}]{2})/u);
      if (!m) return;
      const h = this.img(m[1]); if (!h) return;
      const resto = t.slice(m[1].length);
      el.innerHTML = h + (resto ? esc(resto) : '');
    });
  },
  _pend: false,
  vigilar() {
    if (this._obs) return;
    const correr = () => { this._pend = false; try { this.pintar(); } catch (e) { } };
    this._obs = new MutationObserver(() => { if (!this._pend) { this._pend = true; requestAnimationFrame(correr); } });
    this._obs.observe(document.body, { childList: true, subtree: true });
    // Si un SVG no carga (sin conexión la primera vez), vuelve el emoji
    document.addEventListener('error', e => { const i = e.target; if (i && i.classList && i.classList.contains('fe')) i.replaceWith(document.createTextNode(i.alt)); }, true);
    correr();
  },
};
document.addEventListener('DOMContentLoaded', () => Iconos.vigilar());
if (document.readyState !== 'loading') Iconos.vigilar();
