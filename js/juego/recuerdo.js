'use strict';
/* =========================================================
   RECUERDO DE TU VIDA: gráfica de patrimonio, felicidad y
   salud a lo largo de los años, y una tarjeta para compartir.
   ========================================================= */
const Recuerdo = {
  /* Gráfica SVG (se adapta al tema claro/oscuro con variables CSS) */
  grafica(p) {
    const h = (p.hist || []).filter(x => x && x.e !== undefined);
    if (h.length < 3) return '';
    const W = 320, H = 120, pad = 6;
    const x = i => pad + i * (W - 2 * pad) / (h.length - 1);
    const linea = (vals, min, max) => vals.map((v, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)},${(H - pad - (v - min) / Math.max(1, max - min) * (H - 2 * pad)).toFixed(1)}`).join(' ');
    const pts = h.map(z => z.pt), min = Math.min(0, ...pts), max = Math.max(...pts, 1);
    const pico = h.reduce((a, b) => b.pt > a.pt ? b : a);
    return `<div class="tarjeta"><h3>📈 Tu vida en gráficas</h3>
      <p class="nota">💰 Patrimonio (pico: ${fmt$(pico.pt)} a los ${pico.e} años)</p>
      <svg viewBox="0 0 ${W} ${H}" class="grafica" role="img" aria-label="Patrimonio a lo largo de la vida"><path d="${linea(pts, min, max)} L${x(h.length - 1)},${H - pad} L${x(0)},${H - pad} Z" fill="var(--ok)" opacity=".15"/><path d="${linea(pts, min, max)}" fill="none" stroke="var(--ok)" stroke-width="2"/></svg>
      <p class="nota"><span style="color:var(--med)">━ 😊 Felicidad</span> · <span style="color:var(--mal)">━ ❤️ Salud</span></p>
      <svg viewBox="0 0 ${W} ${H}" class="grafica" role="img" aria-label="Felicidad y salud a lo largo de la vida"><path d="${linea(h.map(z => z.f), 0, 100)}" fill="none" stroke="var(--med)" stroke-width="2"/><path d="${linea(h.map(z => z.s), 0, 100)}" fill="none" stroke="var(--mal)" stroke-width="2"/></svg>
      <div class="ejes"><span>${h[0].e} años</span><span>${h[h.length - 1].e} años</span></div></div>`;
  },
  /* Tarjeta en imagen para compartir */
  tarjeta() {
    const p = S.p, cintas = Objetivos.cintas(), ob = OBJETIVOS.find(o => o.id === p.objetivo);
    const c = document.createElement('canvas'); c.width = 1080; c.height = 1350;
    const g = c.getContext('2d');
    const grad = g.createLinearGradient(0, 0, 0, 1350); grad.addColorStop(0, '#312e81'); grad.addColorStop(1, '#0f172a');
    g.fillStyle = grad; g.fillRect(0, 0, 1080, 1350);
    g.textAlign = 'center'; g.fillStyle = '#fff';
    g.font = '160px serif'; g.fillText('🪦', 540, 230);
    g.font = 'bold 76px system-ui, sans-serif'; g.fillText(`${p.nombre} ${p.apellido}`, 540, 370, 1000);
    g.font = '40px system-ui, sans-serif'; g.fillStyle = '#c7d2fe';
    g.fillText(`${S.anio - p.edad} – ${S.anio}  ·  ${p.pais}  ·  Generación ${p.generacion}`, 540, 440, 1000);
    g.fillText(`Vivió ${p.edad} años · ${Vida.ultimaOcupacion()}`, 540, 500, 1000);
    g.fillStyle = '#fff'; g.font = 'bold 54px system-ui, sans-serif';
    g.fillText(`💰 ${fmt$(patrimonio())}`, 540, 620);
    g.font = '44px system-ui, sans-serif';
    g.fillText(`${ob.ic} ${ob.nombre} ${ob.id === 'libre' ? '' : p.objCumplido ? '✅' : '❌'}`, 540, 700, 1000);
    g.fillStyle = '#fbbf24'; g.font = 'bold 50px system-ui, sans-serif';
    g.fillText(`${cintas[0].ic} ${cintas[0].n}`, 540, 820);
    g.fillStyle = '#e0e7ff'; g.font = '38px system-ui, sans-serif';
    const resto = cintas.slice(1, 7).map(x => `${x.ic} ${x.n}`);
    for (let i = 0; i < resto.length; i += 2) g.fillText(resto.slice(i, i + 2).join('   ·   '), 540, 890 + (i / 2) * 60, 1000);
    // Mini gráfica de patrimonio
    const h = (p.hist || []).map(z => z.pt);
    if (h.length > 2) {
      const mn = Math.min(0, ...h), mx = Math.max(...h, 1);
      g.strokeStyle = '#34d399'; g.lineWidth = 6; g.beginPath();
      h.forEach((v, i) => { const X = 140 + i * 800 / (h.length - 1), Y = 1180 - (v - mn) / (mx - mn) * 150; i ? g.lineTo(X, Y) : g.moveTo(X, Y); });
      g.stroke();
    }
    g.fillStyle = '#818cf8'; g.font = 'bold 44px system-ui, sans-serif'; g.fillText('Otra Vida', 540, 1290);
    return c;
  },
  compartir() {
    const p = S.p, c = this.tarjeta();
    const texto = `${p.nombre} ${p.apellido} vivió ${p.edad} años en Otra Vida. Cinta: ${Objetivos.cintas()[0].n}. Patrimonio: ${fmt$(patrimonio())}.`;
    c.toBlob(blob => {
      const archivo = blob && typeof File !== 'undefined' ? new File([blob], `otra-vida-${p.nombre}.png`, { type: 'image/png' }) : null;
      if (archivo && navigator.canShare && navigator.canShare({ files: [archivo] })) { navigator.share({ files: [archivo], text: texto }).catch(() => {}); return; }
      const a = document.createElement('a'); a.href = c.toDataURL('image/png'); a.download = `otra-vida-${p.nombre}.png`; document.body.appendChild(a); a.click(); a.remove();
      toast('🖼️ Tarjeta descargada');
    }, 'image/png');
  },
};
