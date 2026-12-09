/* =========================================================
   Álbum de fotos: los grandes momentos de tu vida con tu retrato
   de esa edad (y quien te acompañó). Se ve desde el menú y al morir,
   y se puede compartir como imagen.
   ========================================================= */
const Album = {
  MAX: 48,
  /* Copia mínima de una persona para volver a dibujarla tal como era ese día */
  copia(r, st) {
    const esJ = r === S.p;
    const s = esJ ? r.st : st || {};
    return {
      id: r.id, nombre: r.nombre, genero: r.genero, edad: r.edad, look: JSON.parse(JSON.stringify(Avatar.look(r))),
      apa: esJ ? r.st.apariencia : r.apa ?? 50, expr: Avatar.expresion({}, { felicidad: s.felicidad ?? 75, estres: s.estres ?? 20 }), real: !!(r.real || (esJ && r.esp && r.esp.realeza)),
    };
  },
  /* Toma una foto: ic y título del momento; con, una persona que sale contigo; forzar, la expresión */
  foto(ic, t, con, expr) {
    if (!S || !S.p) return;
    const SON = { '💒': 'boda', '👶': 'bebe', '🧸': 'bebe', '🎓': 'graduacion', '💘': 'amor', '💍': 'amor', '🏆': 'logro', '💰': 'caja', '🏠': 'caja' };
    if (SON[ic] && typeof Sonido !== 'undefined') Sonido.tocar(SON[ic]);
    const p = S.p; p.album = p.album || [];
    // Una foto por momento y año (evita repetidas)
    if (p.album.some(f => f.edad === p.edad && (f.t === t || f.ic === ic))) return;
    const yo = this.copia(p); if (expr) yo.expr = expr;
    const f = { edad: p.edad, anio: S.anio, ic, t: String(t).replace(/<[^>]+>/g, ''), yo };
    if (con) { f.con = this.copia(con); f.con.expr = expr || 'feliz'; }
    p.album.push(f);
    // Si se llena, se quitan las fotos "de década" más antiguas primero
    while (p.album.length > this.MAX) { const i = p.album.findIndex(x => x.decada); p.album.splice(i >= 0 ? i : 1, 1); }
  },
  /* Retrato anual de cada década (para ver cómo cambias) */
  anual() {
    const p = S.p;
    if (p.edad % 10 === 0 && p.edad > 0 && p.edad <= 100) { this.foto('📷', `Tus ${p.edad} años`); const u = p.album[p.album.length - 1]; if (u && u.edad === p.edad) u.decada = true; }
    else if (p.edad === 6) this.foto('🎒', 'Primer día de colegio');
    else if (p.edad === 15 && p.genero === 'F') this.foto('🎉', 'Tus quince años', null, 'feliz');
    else if (p.edad === 18) this.foto('🎂', 'Mayoría de edad', null, 'feliz');
  },
  dibujar(c, tam) {
    const r = { id: c.id, nombre: c.nombre, genero: c.genero, edad: c.edad, look: c.look, apa: c.apa, _expr: c.expr, real: c.real, cercania: 60 };
    return Avatar.svg(r, tam);
  },
  tarjeta(f, grande) {
    const tam = grande ? 120 : 64;
    return `<figure class="foto${grande ? ' grande' : ''}"><div class="foto-img">${this.dibujar(f.yo, tam)}${f.con ? this.dibujar(f.con, Math.round(tam * 0.8)) : ''}</div><figcaption>${f.ic} ${esc(f.t)}<small>${f.edad} años · ${f.anio}</small></figcaption></figure>`;
  },
  html(p) {
    const l = p.album || [];
    if (!l.length) return '<p class="gris">Aún no hay fotos. Los grandes momentos de tu vida aparecerán aquí.</p>';
    return `<div class="album">${l.map((f, i) => `<button class="foto-btn" data-foto="${i}">${this.tarjeta(f)}</button>`).join('')}</div>`;
  },
  abrir(p = S.p) {
    Modal.mostrar({ ic: '📔', titulo: `Álbum de ${esc(p.nombre)}`, clase: 'ancho', html: this.html(p),
      alAbrir: m => m.querySelectorAll('[data-foto]').forEach(b => b.onclick = () => Modal.elegir({ fn: () => this.ver(p, +b.dataset.foto) })),
      opciones: [{ t: '🖼️ Compartir álbum', fn: () => this.compartir(p) }, { t: 'Cerrar' }] });
  },
  ver(p, i) {
    const f = p.album[i];
    const ops = [];
    if (i > 0) ops.push({ t: '◀', fn: () => this.ver(p, i - 1) });
    if (i < p.album.length - 1) ops.push({ t: '▶', fn: () => this.ver(p, i + 1) });
    ops.push({ t: 'Volver al álbum', fn: () => this.abrir(p) });
    Modal.mostrar({ titulo: '', html: this.tarjeta(f, true), opciones: ops, clase: 'foto-modal' });
  },
  /* Imagen PNG con las fotos (máximo 12) para compartir */
  async compartir(p) {
    const l = (p.album || []).slice(); if (!l.length) return toast('El álbum está vacío');
    const sel = l.length <= 12 ? l : [l[0], ...l.filter((_, i) => i > 0 && i < l.length - 1).filter((_, i, a) => i % Math.ceil(a.length / 10) === 0).slice(0, 10), l.at(-1)];
    const cols = 4, celda = 170, filas = Math.ceil(sel.length / cols), W = cols * celda + 20, H = filas * (celda + 20) + 90;
    const svgs = sel.map((f, i) => {
      const x = 10 + (i % cols) * celda, y = 70 + Math.floor(i / cols) * (celda + 20);
      const r = this.dibujar(f.yo, 120).replace('<svg class="retrato"', `<svg x="${x + 25}" y="${y}"`);
      return `${r}<text x="${x + celda / 2}" y="${y + 140}" font-size="13" text-anchor="middle" font-family="sans-serif" fill="#1e293b">${esc(f.t).slice(0, 26)}</text><text x="${x + celda / 2}" y="${y + 157}" font-size="11" text-anchor="middle" font-family="sans-serif" fill="#64748b">${f.edad} años · ${f.anio}</text>`;
    }).join('');
    // Las imágenes de los dibujos se incrustan para que el lienzo pueda leerlas
    let doc = `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${W}" height="${H}"><rect width="100%" height="100%" fill="#fffbeb"/><text x="${W / 2}" y="42" font-size="24" font-weight="bold" text-anchor="middle" font-family="sans-serif" fill="#1e293b">📔 La vida de ${esc(p.nombre)} ${esc(p.apellido)}</text>${svgs}</svg>`;
    try {
      const urls = [...new Set([...doc.matchAll(/href="(retratos\/[^"]+)"/g)].map(m => m[1]))];
      const datos = await Promise.all(urls.map(u => fetch(u).then(r => r.blob()).then(b => new Promise(res => { const fr = new FileReader(); fr.onload = () => res([u, fr.result]); fr.readAsDataURL(b); }))));
      for (const [u, d] of datos) doc = doc.split(`href="${u}"`).join(`href="${d}"`);
      const img = new Image();
      img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(doc);
      await img.decode();
      const cv = document.createElement('canvas'); cv.width = W * 2; cv.height = H * 2;
      const cx = cv.getContext('2d'); cx.scale(2, 2); cx.drawImage(img, 0, 0);
      const blob = await new Promise(r => cv.toBlob(r, 'image/png'));
      const file = new File([blob], `album-${p.nombre}.png`, { type: 'image/png' });
      if (navigator.canShare && navigator.canShare({ files: [file] })) await navigator.share({ files: [file], title: `La vida de ${p.nombre}` });
      else { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = file.name; a.click(); toast('🖼️ Álbum descargado'); }
    } catch (e) { Errores.registrar(e, 'compartir álbum'); toast('No se pudo crear la imagen del álbum'); }
  },
};
