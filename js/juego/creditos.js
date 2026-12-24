/* =========================================================
   Créditos finales: al morir, tu vida pasa como el final de
   una película, con tu reparto, tus momentos y tus fotos.
   ========================================================= */
const Creditos = {
  /* Guarda un resumen de la vida para mostrarlo en la portada */
  recordar(p) {
    try {
      const k = 'otravida_vidas', l = JSON.parse(localStorage.getItem(k) || '[]');
      if (l.some(v => v.id === p.id)) return;
      l.unshift({ id: p.id, n: `${p.nombre} ${p.apellido}`, e: p.edad, a: S.anio, c: p.causa || '', g: p.genero, pais: p.pais });
      localStorage.setItem(k, JSON.stringify(l.slice(0, 8)));
    } catch (e) { }
  },
  vidas() { try { return JSON.parse(localStorage.getItem('otravida_vidas') || '[]'); } catch (e) { return []; } },
  musica() {
    if (!Ajustes.get('sonido') || typeof Sonido === 'undefined' || !Sonido.ac()) return;
    // Una despedida lenta en Do mayor: I – vi – IV – V – I
    const acordes = [[261.6, 329.6, 392], [220, 261.6, 329.6], [174.6, 220, 261.6], [196, 246.9, 293.7], [261.6, 329.6, 392, 523.3]];
    const mel = [523.3, 493.9, 440, 392, 440, 392, 349.2, 329.6, 349.2, 392, 440, 392, 523.3];
    acordes.forEach((a, i) => a.forEach(f => Sonido.nota(f, i * 2.4, 2.6, 'sine', 0.035)));
    mel.forEach((f, i) => Sonido.nota(f, 0.4 + i * 0.9, 1.1, 'triangle', 0.04));
  },
  mostrar(p) {
    this.recordar(p);
    document.querySelectorAll('.creditos').forEach(x => x.remove());
    const nombre = r => esc(`${r.nombre} ${r.apellido || ''}`.trim());
    const grupo = (titulo, lista) => lista.length ? `<div class="cr-grupo"><small>${titulo}</small>${lista.map(r => `<b>${nombre(r)}</b>`).join('')}</div>` : '';
    const rel = p.rel || [], tipo = (...t) => rel.filter(r => t.includes(r.tipo));
    const momentos = (p.log || []).flatMap(e => e.l.filter(([, c]) => c === 'raro').map(([t]) => [e.edad, String(t).replace(/<[^>]+>/g, '')])).slice(-8);
    const fotos = (p.album || []).slice(-6).map(f => `<div class="cr-foto">${Album.tarjeta(f)}</div>`).join('');
    const el = document.createElement('div');
    el.className = 'creditos';
    el.innerHTML = `<div class="cr-rodillo">
        <p class="cr-pre">Una vida protagonizada por</p>
        <h1>${nombre(p)}</h1>
        <p class="cr-anios">${S.anio - p.edad} – ${S.anio} · ${PAISES[p.pais] ? PAISES[p.pais].bandera : ''} ${esc(p.pais)}</p>
        ${grupo('Sus padres', tipo('padre', 'madre'))}
        ${grupo('El amor de su vida', tipo('conyuge', 'pareja').slice(0, 2))}
        ${grupo('Sus hijos', tipo('hijo'))}
        ${grupo('Sus hermanos', tipo('hermano').slice(0, 5))}
        ${grupo('Sus amigos', tipo('amigo').slice(0, 5))}
        ${grupo('Su rival', tipo('rival'))}
        ${fotos ? `<div class="cr-fotos">${fotos}</div>` : ''}
        ${momentos.length ? `<div class="cr-grupo"><small>Momentos inolvidables</small>${momentos.map(([e, t]) => `<p><em>${e} años</em> ${esc(t)}</p>`).join('')}</div>` : ''}
        <div class="cr-grupo"><small>Se despidió a los ${p.edad} años</small><p>${esc(p.causa || '')}</p></div>
        <h2 class="cr-fin">Fin</h2>
      </div>
      <button class="cr-saltar">Saltar ›</button>`;
    document.body.append(el);
    const cerrar = () => { if (!el.isConnected) return; el.classList.add('sale'); setTimeout(() => el.remove(), 600); };
    el.querySelector('.cr-saltar').onclick = cerrar;
    el.onclick = e => { if (e.target === el) cerrar(); };
    const rod = el.querySelector('.cr-rodillo');
    const dur = Math.min(40, 14 + rod.children.length * 1.6);
    if (Ajustes.reducido()) rod.style.animation = 'none'; else { rod.style.animationDuration = dur + 's'; this.musica(); }
    rod.addEventListener('animationend', () => setTimeout(cerrar, 1200));
  },
};
