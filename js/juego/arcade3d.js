/* =========================================================
   Arcade 3D: tres juegos en 3D de verdad (Three.js, cargado
   solo cuando abres uno). Se juegan con el dedo o el teclado.
   ========================================================= */
const Arcade3D = {
  cargando: null,
  cargar() {
    if (window.THREE) return Promise.resolve();
    if (!this.cargando) this.cargando = new Promise((ok, mal) => {
      const s = document.createElement('script'); s.src = 'lib/three.min.js';
      s.onload = ok; s.onerror = () => { this.cargando = null; mal(new Error('No se pudo cargar el motor 3D')); };
      document.head.append(s);
    });
    return this.cargando;
  },
  /* Modelos 3D gratuitos (Kenney Space Kit, CC0) con su cargador */
  _gltf: null, _modelos: {},
  modelos(nombres) {
    if (!this._gltf) this._gltf = new Promise((ok, mal) => { if (THREE.GLTFLoader) return ok(); const s = document.createElement('script'); s.src = 'lib/three-gltf.js'; s.onload = ok; s.onerror = () => { this._gltf = null; mal(new Error('sin cargador')); }; document.head.append(s); });
    return this._gltf.then(() => Promise.all(nombres.map(n => this._modelos[n] || (this._modelos[n] = new THREE.GLTFLoader().loadAsync(`modelos/espacio/${n}.glb`).then(g => g.scene).catch(() => { delete this._modelos[n]; return null; })))))
      .then(l => Object.fromEntries(nombres.map((n, i) => [n, l[i]])));
  },
  hayWebGL() { try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch (e) { return false; } },

  /* Monta la pantalla, el renderizador y el bucle. iniciar(k) devuelve { paso(dt), toque(x,y,tipo), tecla(k) } */
  abrir(titulo, nota, alFin, iniciar) {
    const ctx = Juegos.marco(titulo, nota, `<div class="a3d"><div class="a3d-hud"><b class="a3d-pts">0</b><span class="a3d-extra"></span></div><div class="a3d-msg">Cargando el mundo 3D…</div></div>`, () => alFin && alFin({ pts: 0, salio: true }));
    const cont = ctx.jg.querySelector('.a3d'), msg = cont.querySelector('.a3d-msg');
    if (!this.hayWebGL()) { msg.textContent = 'Tu dispositivo no puede mostrar gráficos 3D.'; return ctx; }
    this.cargar().then(() => {
      if (!ctx.vivo()) return;
      const W = Math.max(280, Math.min(480, cont.clientWidth || 340)), H = Math.round(W * 1.3);
      const ren = new THREE.WebGLRenderer({ antialias: true });
      ren.setPixelRatio(Math.min(2, window.devicePixelRatio || 1)); ren.setSize(W, H);
      ren.outputEncoding = THREE.sRGBEncoding;
      cont.style.height = H + 'px'; cont.prepend(ren.domElement);
      const escena = new THREE.Scene(), cam = new THREE.PerspectiveCamera(60, W / H, 0.1, 400);
      const k = {
        ctx, escena, cam, ren, W, H, THREE,
        pts: v => { cont.querySelector('.a3d-pts').textContent = v; },
        extra: v => { cont.querySelector('.a3d-extra').innerHTML = v; },
        aviso: (t, ms = 900) => { msg.textContent = t; msg.classList.add('ver'); clearTimeout(k._av); k._av = setTimeout(() => msg.classList.remove('ver'), ms); },
        vibrar: ms => { if (navigator.vibrate && Ajustes.get('vibracion') !== false) try { navigator.vibrate(ms); } catch (e) { } },
        son: (f, d = 0.12, tipo = 'square', v = 0.05) => { if (Ajustes.get('sonido') && typeof Sonido !== 'undefined') Sonido.nota(f, 0, d, tipo, v); },
      };
      msg.classList.remove('ver'); msg.textContent = '';
      const juego = iniciar(k);
      // Entradas: dedo (toque y arrastre) y teclado
      const pos = e => { const r = ren.domElement.getBoundingClientRect(); return [(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height]; };
      let ini = null;
      ren.domElement.addEventListener('pointerdown', e => { e.preventDefault(); ini = pos(e); juego.toque && juego.toque(...ini, 'inicio'); });
      ren.domElement.addEventListener('pointermove', e => { if (ini) juego.toque && juego.toque(...pos(e), 'mueve'); });
      ren.domElement.addEventListener('pointerup', e => { if (!ini) return; const f = pos(e); juego.toque && juego.toque(...f, 'fin', f[0] - ini[0], f[1] - ini[1]); ini = null; });
      ren.domElement.style.touchAction = 'none';
      document.onkeydown = e => { if (juego.tecla && juego.tecla(e.key)) e.preventDefault(); };
      let t0 = performance.now(), raf = 0;
      const limpiar = () => {
        cancelAnimationFrame(raf); document.onkeydown = null;
        escena.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material) [].concat(o.material).forEach(m => { if (m.map) m.map.dispose(); m.dispose(); }); });
        ren.dispose();
      };
      const tick = () => {
        if (!ctx.vivo()) return limpiar();
        raf = requestAnimationFrame(tick);
        const ahora = performance.now(), dt = Math.min(0.05, (ahora - t0) / 1000); t0 = ahora;
        juego.paso(dt); ren.render(escena, cam);
      };
      tick();
    }).catch(() => { msg.textContent = 'No se pudo cargar el motor 3D. Revisa tu conexión y vuelve a intentarlo.'; msg.classList.add('ver'); });
    return ctx;
  },

  /* Textura de degradado (cielos y soles) */
  degradado(paradas, ancho = 4, alto = 256, rayas = 0) {
    const c = document.createElement('canvas'); c.width = ancho; c.height = alto;
    const g = c.getContext('2d'), gr = g.createLinearGradient(0, 0, 0, alto);
    paradas.forEach(([p, col]) => gr.addColorStop(p, col)); g.fillStyle = gr; g.fillRect(0, 0, ancho, alto);
    if (rayas) { g.globalCompositeOperation = 'destination-out'; for (let i = 0; i < rayas; i++) { const y = alto * (0.55 + i * 0.45 / rayas); g.fillRect(0, y, ancho, 2 + i * 1.6); } }
    const t = new THREE.CanvasTexture(c); t.encoding = THREE.sRGBEncoding; return t;
  },
  final(k, datos, alFin) { Juegos.final(k.ctx, datos, () => alFin && alFin(datos.r)); },

  /* ---------------- 🏎️ Carrera Neón ---------------- */
  carrera({ alFin }) {
    return this.abrir('🏎️ Carrera Neón', 'Desliza o toca a los lados para cambiar de carril. Esquiva las barreras y junta monedas.', alFin, k => {
      const { escena, cam, THREE } = k;
      escena.background = this.degradado([[0, '#090018'], [0.55, '#2b0a4a'], [1, '#ff2fa0']]);
      escena.fog = new THREE.Fog(0x1a0630, 25, 95);
      escena.add(new THREE.HemisphereLight(0xb18cff, 0x220033, 0.9));
      const luz = new THREE.DirectionalLight(0xffffff, 0.8); luz.position.set(3, 8, 5); escena.add(luz);
      // Sol de rayas al fondo
      const sol = new THREE.Mesh(new THREE.CircleGeometry(16, 48), new THREE.MeshBasicMaterial({ map: this.degradado([[0, '#ffe66d'], [0.6, '#ff7b3a'], [1, '#ff2f7d']], 64, 256, 7), transparent: true, fog: false }));
      sol.position.set(0, 9, -110); escena.add(sol);
      // Suelo con cuadrícula neón que se desliza
      const suelo = new THREE.Mesh(new THREE.PlaneGeometry(60, 240), new THREE.MeshStandardMaterial({ color: 0x0c0220, roughness: 0.9 }));
      suelo.rotation.x = -Math.PI / 2; suelo.position.z = -90; escena.add(suelo);
      const rejilla = new THREE.GridHelper(240, 80, 0xff2fd0, 0x8a2be2); rejilla.position.set(0, 0.01, -90); escena.add(rejilla);
      const borde = (x) => { const m = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.15, 240), new THREE.MeshBasicMaterial({ color: 0x00f0ff })); m.position.set(x, 0.08, -90); escena.add(m); };
      borde(-3.2); borde(3.2);
      // Edificios a los lados
      const edificios = [];
      for (let i = 0; i < 26; i++) {
        const h = 2 + Math.random() * 9, lado = i % 2 ? 1 : -1;
        const e = new THREE.Mesh(new THREE.BoxGeometry(2.5, h, 2.5), new THREE.MeshStandardMaterial({ color: 0x150530, emissive: [0x6d28d9, 0xdb2777, 0x0891b2][i % 3], emissiveIntensity: 0.35 }));
        e.position.set(lado * (7 + Math.random() * 6), h / 2, -i * 9); escena.add(e); edificios.push(e);
      }
      // El auto
      const auto = new THREE.Group();
      const cuerpo = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.45, 2.3), new THREE.MeshStandardMaterial({ color: 0x00e5ff, metalness: 0.6, roughness: 0.3, emissive: 0x003844 }));
      cuerpo.position.y = 0.4; auto.add(cuerpo);
      const cabina = new THREE.Mesh(new THREE.BoxGeometry(1, 0.38, 1.1), new THREE.MeshStandardMaterial({ color: 0x111827, metalness: 0.9, roughness: 0.1 }));
      cabina.position.set(0, 0.8, 0.15); auto.add(cabina);
      const faro = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.1, 0.05), new THREE.MeshBasicMaterial({ color: 0xff1744 })); faro.position.set(0, 0.5, 1.16); auto.add(faro);
      [[-0.65, 0.75], [0.65, 0.75], [-0.65, -0.75], [0.65, -0.75]].forEach(([x, z]) => { const r = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.25, 0.2, 14), new THREE.MeshStandardMaterial({ color: 0x0a0a0a })); r.rotation.z = Math.PI / 2; r.position.set(x, 0.25, z); auto.add(r); });
      const halo = new THREE.Mesh(new THREE.PlaneGeometry(1.8, 3), new THREE.MeshBasicMaterial({ color: 0x00e5ff, transparent: true, opacity: 0.25 }));
      halo.rotation.x = -Math.PI / 2; halo.position.y = 0.03; auto.add(halo);
      escena.add(auto);
      cam.position.set(0, 3.4, 7.2); cam.lookAt(0, 0.6, -6);
      // Obstáculos y monedas
      const cosas = [], CARRILES = [-2, 0, 2];
      const matBar = new THREE.MeshStandardMaterial({ color: 0xff3d00, emissive: 0xff1744, emissiveIntensity: 0.6 });
      const matMon = new THREE.MeshStandardMaterial({ color: 0xffd54f, emissive: 0xffb300, emissiveIntensity: 0.5, metalness: 0.8, roughness: 0.2 });
      const crear = z => {
        const libres = [0, 1, 2].sort(() => Math.random() - 0.5), n = Math.random() < 0.35 ? 2 : 1;
        for (let i = 0; i < n; i++) { const m = new THREE.Mesh(new THREE.BoxGeometry(1.6, 1, 0.6), matBar); m.position.set(CARRILES[libres[i]], 0.5, z); m.userData.tipo = 'bar'; escena.add(m); cosas.push(m); }
        if (Math.random() < 0.7) { const c = new THREE.Mesh(new THREE.TorusGeometry(0.35, 0.12, 8, 20), matMon); c.position.set(CARRILES[libres[2]], 0.8, z - 4); c.userData.tipo = 'mon'; escena.add(c); cosas.push(c); }
      };
      let carril = 1, vel = 16, dist = 0, monedas = 0, sig = -30, fin = false, t = 0, choque = 0;
      for (let z = -30; z > -90; z -= 14) crear(z); sig = -90;
      const mover = d => { if (fin) return; const n = Math.max(0, Math.min(2, carril + d)); if (n !== carril) { carril = n; k.son(660, 0.05); } };
      return {
        toque(x, y, tipo, dx) { if (tipo !== 'fin') return; if (Math.abs(dx) > 0.08) mover(dx > 0 ? 1 : -1); else mover(x < 0.5 ? -1 : 1); },
        tecla(key) { if (key === 'ArrowLeft' || key === 'a') { mover(-1); return true; } if (key === 'ArrowRight' || key === 'd') { mover(1); return true; } },
        paso(dt) {
          t += dt;
          if (fin) { choque += dt; auto.rotation.y += dt * 8; auto.position.y = Math.max(0, Math.sin(choque * 6) * 0.6); cam.position.x += (Math.random() - 0.5) * 0.08; return; }
          vel = Math.min(42, vel + dt * 0.55); const d = vel * dt; dist += d;
          rejilla.position.z = -90 + (dist % 3);
          sol.material.opacity = 0.95;
          const tx = CARRILES[carril]; auto.rotation.z = (auto.position.x - tx) * 0.12; auto.position.x += (tx - auto.position.x) * Math.min(1, dt * 12);
          edificios.forEach(e => { e.position.z += d; if (e.position.z > 10) e.position.z -= 26 * 9; });
          sig += d; if (sig > -76) { crear(-90); sig = -90 - Math.random() * 6 + Math.min(4, vel / 12); }
          for (let i = cosas.length - 1; i >= 0; i--) {
            const c = cosas[i]; c.position.z += d;
            if (c.userData.tipo === 'mon') c.rotation.y += dt * 4;
            if (Math.abs(c.position.z) < 1.3 && Math.abs(c.position.x - auto.position.x) < 1.2) {
              if (c.userData.tipo === 'mon') { monedas++; k.son(1320, 0.08, 'triangle'); escena.remove(c); cosas.splice(i, 1); continue; }
              fin = true; k.vibrar(250); k.son(110, 0.5, 'sawtooth', 0.08); k.aviso('¡Choque!', 1500);
              const pts = Math.round(dist) + monedas * 25;
              setTimeout(() => Arcade3D.final(k, { ic: pts > 1500 ? '🏆' : pts > 600 ? '🏎️' : '💥', titulo: `${pts} puntos`, texto: `<p>Recorriste <b>${Math.round(dist)} m</b> y juntaste <b>${monedas}</b> monedas.</p>`, ok: pts > 600, r: { pts, monedas } }, alFin), 1300);
            }
            if (c.position.z > 10) { escena.remove(c); cosas.splice(i, 1); }
          }
          k.pts(Math.round(dist) + monedas * 25); k.extra(`🪙 ${monedas} · ${Math.round(vel * 3.6)} km/h`);
        },
      };
    });
  },

  /* ---------------- 🏗️ Torre al cielo ---------------- */
  torre({ alFin }) {
    return this.abrir('🏗️ Torre al cielo', 'Toca para soltar cada bloque. Lo que sobresale se cae: ¡apila lo más alto que puedas!', alFin, k => {
      const { escena, cam, THREE } = k, ALTO = 0.5;
      escena.background = this.degradado([[0, '#0f172a'], [1, '#6d28d9']]);
      escena.add(new THREE.HemisphereLight(0xffffff, 0x334155, 0.85));
      const luz = new THREE.DirectionalLight(0xffffff, 0.75); luz.position.set(5, 10, 7); escena.add(luz);
      const color = n => new THREE.Color().setHSL((0.55 + n * 0.035) % 1, 0.75, 0.6);
      const bloque = (w, d, x, y, z, n) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, ALTO, d), new THREE.MeshStandardMaterial({ color: color(n), roughness: 0.45 })); m.position.set(x, y, z); escena.add(m); return m; };
      const base = bloque(3, 3, 0, -ALTO, 0, 0); base.scale.y = 1; base.material.color.set(0x1e293b);
      const pila = [{ w: 3, d: 3, x: 0, z: 0, m: base }];
      const caen = [];
      let actual = null, eje = 'x', dir = 1, vel = 2.2, fin = false, combo = 0, camY = 4;
      const nuevo = () => {
        const top = pila[pila.length - 1], n = pila.length; eje = n % 2 ? 'x' : 'z';
        actual = { w: top.w, d: top.d, x: eje === 'x' ? -4 : top.x, z: eje === 'z' ? -4 : top.z };
        actual.m = bloque(actual.w, actual.d, actual.x, (n - 1) * ALTO, actual.z, n); dir = 1; vel = Math.min(5, 2.2 + n * 0.08);
      };
      const soltar = () => {
        if (fin || !actual) return;
        const top = pila[pila.length - 1], tam = eje === 'x' ? 'w' : 'd';
        const delta = actual[eje] - top[eje], solape = actual[tam] - Math.abs(delta);
        if (solape <= 0) {
          fin = true; caen.push({ m: actual.m, v: 0 }); k.vibrar(200); k.son(140, 0.4, 'sawtooth');
          const pts = pila.length - 1;
          setTimeout(() => Arcade3D.final(k, { ic: pts >= 25 ? '🏆' : pts >= 12 ? '🏗️' : '🧱', titulo: `${pts} pisos`, texto: `<p>${pts >= 25 ? '¡Un rascacielos!' : pts >= 12 ? 'Una torre firme.' : 'Se vino abajo pronto.'}</p>`, ok: pts >= 12, r: { pts } }, alFin), 1100);
          return;
        }
        if (Math.abs(delta) < 0.08) { combo++; actual[eje] = top[eje]; actual.m.position[eje] = top[eje]; k.aviso(combo > 1 ? `¡Perfecto ×${combo}!` : '¡Perfecto!'); k.son(880 + combo * 60, 0.12, 'triangle'); }
        else {
          combo = 0; k.son(520, 0.06);
          const nuevoTam = solape, centro = top[eje] + delta / 2;
          const sobra = actual[tam] - solape, lado = Math.sign(delta);
          const pos = { x: actual.x, z: actual.z }; pos[eje] = centro + lado * (solape / 2 + sobra / 2);
          const trozo = bloque(eje === 'x' ? sobra : actual.w, eje === 'z' ? sobra : actual.d, pos.x, actual.m.position.y, pos.z, pila.length);
          caen.push({ m: trozo, v: 0, giro: lado * 2 });
          actual[tam] = nuevoTam; actual[eje] = centro;
          actual.m.geometry.dispose(); actual.m.geometry = new THREE.BoxGeometry(actual.w, ALTO, actual.d); actual.m.position[eje] = centro;
        }
        pila.push(actual); actual = null; k.pts(pila.length - 1); k.extra(combo > 1 ? `🔥 combo ×${combo}` : ''); nuevo();
      };
      cam.position.set(6, camY, 6); cam.lookAt(0, 0, 0);
      nuevo();
      return {
        toque(x, y, tipo) { if (tipo === 'inicio') soltar(); },
        tecla(key) { if (key === ' ' || key === 'Enter') { soltar(); return true; } },
        paso(dt) {
          if (actual && !fin) { actual[eje] += dir * vel * dt; if (Math.abs(actual[eje]) > 4) { dir *= -1; actual[eje] = Math.sign(actual[eje]) * 4; } actual.m.position[eje] = actual[eje]; }
          for (let i = caen.length - 1; i >= 0; i--) { const c = caen[i]; c.v += 14 * dt; c.m.position.y -= c.v * dt; if (c.giro) c.m.rotation.z += c.giro * dt; if (c.m.position.y < camY - 20) { escena.remove(c.m); caen.splice(i, 1); } }
          const meta = (pila.length - 1) * ALTO + 4; camY += (meta - camY) * Math.min(1, dt * 3);
          cam.position.set(6, camY, 6); cam.lookAt(0, camY - 4, 0);
          escena.background.offset && (escena.background.offset.y = 0);
        },
      };
    });
  },

  /* ---------------- 🛩️ Vuelo de aros ---------------- */
  vuelo({ alFin }) {
    return this.abrir('🛩️ Vuelo de aros', 'Arrastra el dedo para guiar el avión y pasa por dentro de los aros. Si fallas 3, se acaba.', alFin, k => {
      const { escena, cam, THREE } = k;
      escena.background = this.degradado([[0, '#38bdf8'], [0.6, '#fde68a'], [1, '#fb923c']]);
      escena.fog = new THREE.Fog(0xfcd9a0, 30, 120);
      escena.add(new THREE.HemisphereLight(0xffffff, 0x0ea5e9, 0.9));
      const luz = new THREE.DirectionalLight(0xfff1d6, 0.9); luz.position.set(-4, 10, 6); escena.add(luz);
      const mar = new THREE.Mesh(new THREE.PlaneGeometry(300, 400, 30, 40), new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.35, metalness: 0.2, flatShading: true }));
      mar.rotation.x = -Math.PI / 2; mar.position.set(0, -6, -150); escena.add(mar);
      const olas = mar.geometry.attributes.position, olasBase = Float32Array.from(olas.array);
      // Nubes de bajo polígono
      const nubes = [], matNube = new THREE.MeshStandardMaterial({ color: 0xffffff, flatShading: true, roughness: 1 });
      for (let i = 0; i < 14; i++) {
        const g = new THREE.Group(); for (let j = 0; j < 4; j++) { const s = new THREE.Mesh(new THREE.IcosahedronGeometry(1 + Math.random(), 0), matNube); s.position.set(j * 1.2 - 2, Math.random() * 0.6, Math.random()); g.add(s); }
        g.position.set((Math.random() - 0.5) * 50, 4 + Math.random() * 10, -Math.random() * 140); escena.add(g); nubes.push(g);
      }
      // El avión
      const avion = new THREE.Group(), matA = new THREE.MeshStandardMaterial({ color: 0xef4444, roughness: 0.4, metalness: 0.3 }), matB = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.5 });
      const fus = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.12, 2, 10), matB); fus.rotation.x = Math.PI / 2; avion.add(fus);
      const ala = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.06, 0.55), matA); ala.position.z = -0.1; avion.add(ala);
      const cola = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.05, 0.3), matA); cola.position.z = 0.85; avion.add(cola);
      const timon = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.4, 0.3), matA); timon.position.set(0, 0.2, 0.85); avion.add(timon);
      const helice = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.08, 0.03), new THREE.MeshStandardMaterial({ color: 0x334155 })); helice.position.z = -1.02; avion.add(helice);
      escena.add(avion);
      cam.position.set(0, 1.6, 6); cam.lookAt(0, 0.6, -10);
      // Aros
      const aros = [], matAro = new THREE.MeshStandardMaterial({ color: 0xfacc15, emissive: 0xf59e0b, emissiveIntensity: 0.45, metalness: 0.6, roughness: 0.25 });
      let zSig = -25, pasados = 0, fallos = 0, vel = 14, fin = false, combo = 0, tx = 0, ty = 0, t = 0;
      const crearAro = z => { const a = new THREE.Mesh(new THREE.TorusGeometry(1.4, 0.14, 10, 32), matAro.clone()); a.position.set((Math.random() - 0.5) * 7, (Math.random() - 0.3) * 4.5, z); a.userData.fase = Math.random() * 6; escena.add(a); aros.push(a); };
      for (let z = -25; z > -110; z -= 18) crearAro(z); zSig = -110;
      const terminar = () => {
        fin = true; k.son(180, 0.5, 'sawtooth');
        setTimeout(() => Arcade3D.final(k, { ic: pasados >= 30 ? '🏆' : pasados >= 12 ? '🛩️' : '🌥️', titulo: `${pasados} aros`, texto: `<p>${pasados >= 30 ? '¡Piloto de élite!' : pasados >= 12 ? 'Buen vuelo.' : 'Aún te falta práctica.'}</p>`, ok: pasados >= 12, r: { pts: pasados } }, alFin), 900);
      };
      return {
        toque(x, y) { tx = (x - 0.5) * 9; ty = (0.5 - y) * 6 + 0.5; },
        tecla(key) { const m = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[key]; if (!m) return; tx = Math.max(-4.5, Math.min(4.5, tx + m[0] * 1.2)); ty = Math.max(-2.5, Math.min(3.5, ty + m[1] * 1.2)); return true; },
        paso(dt) {
          t += dt;
          for (let i = 0; i < olas.count; i++) olas.setZ(i, olasBase[i * 3 + 2] + Math.sin(t * 1.5 + olasBase[i * 3] * 0.15 + olasBase[i * 3 + 1] * 0.1) * 0.5);
          olas.needsUpdate = true;
          helice.rotation.z += dt * 40;
          if (fin) { avion.position.y -= dt * 4; avion.rotation.z += dt * 3; return; }
          vel = Math.min(30, vel + dt * 0.35); const d = vel * dt;
          const px = avion.position.x, py = avion.position.y;
          avion.position.x += (tx - px) * Math.min(1, dt * 4); avion.position.y += (ty - py) * Math.min(1, dt * 4);
          avion.rotation.z = -(tx - px) * 0.25; avion.rotation.x = (ty - py) * 0.15;
          cam.position.x += (avion.position.x * 0.5 - cam.position.x) * dt * 3; cam.position.y += (avion.position.y * 0.4 + 1.6 - cam.position.y) * dt * 3;
          nubes.forEach(n => { n.position.z += d * 0.6; if (n.position.z > 8) n.position.z -= 150; });
          zSig += d; if (zSig > -92) { crearAro(-110); zSig = -110 + Math.min(6, vel / 5); }
          for (let i = aros.length - 1; i >= 0; i--) {
            const a = aros[i], antes = a.position.z; a.position.z += d;
            if (pasados > 8) a.position.x += Math.sin(t * 1.4 + a.userData.fase) * dt * Math.min(2, pasados / 15);
            a.rotation.z += dt;
            if (antes < 0 && a.position.z >= 0 && !a.userData.hecho) {
              a.userData.hecho = true;
              const dd = Math.hypot(a.position.x - avion.position.x, a.position.y - avion.position.y);
              if (dd < 1.35) { pasados++; combo++; a.material.color.set(0x4ade80); a.material.emissive.set(0x16a34a); k.son(784 + Math.min(8, combo) * 80, 0.1, 'triangle'); if (combo % 5 === 0) k.aviso(`¡Racha de ${combo}!`); }
              else { fallos++; combo = 0; a.material.color.set(0xef4444); a.material.emissive.set(0x991b1b); k.vibrar(120); k.son(200, 0.15, 'sawtooth'); if (fallos >= 3) terminar(); }
            }
            if (a.position.z > 10) { escena.remove(a); a.material.dispose(); aros.splice(i, 1); }
          }
          k.pts(pasados); k.extra(`${'❤️'.repeat(Math.max(0, 3 - fallos))}${'🖤'.repeat(Math.min(3, fallos))}${combo > 2 ? ` · 🔥${combo}` : ''}`);
        },
      };
    });
  },
};

/* ---------------- 🚀 Patrulla estelar (modelos de Kenney) ---------------- */
Arcade3D.espacio = function ({ alFin }) {
  return this.abrir('🚀 Patrulla estelar', 'Arrastra el dedo para pilotear tu nave. Esquiva los meteoritos, junta cristales y rescata astronautas.', alFin, k => {
    const { escena, cam, THREE } = k;
    escena.background = new THREE.Color(0x03020a);
    escena.fog = new THREE.Fog(0x0b0620, 40, 140);
    escena.add(new THREE.AmbientLight(0x8b9cff, 0.55));
    const sol = new THREE.DirectionalLight(0xfff4e0, 1.1); sol.position.set(6, 8, 4); escena.add(sol);
    const rim = new THREE.PointLight(0xff3df2, 1.2, 40); rim.position.set(-6, -2, 2); escena.add(rim);
    // Estrellas que pasan
    const N = 1400, pos = new Float32Array(N * 3);
    for (let i = 0; i < N; i++) { pos[i * 3] = (Math.random() - 0.5) * 120; pos[i * 3 + 1] = (Math.random() - 0.5) * 80; pos[i * 3 + 2] = -Math.random() * 160; }
    const gEst = new THREE.BufferGeometry(); gEst.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const estrellas = new THREE.Points(gEst, new THREE.PointsMaterial({ color: 0xffffff, size: 0.16, sizeAttenuation: true, fog: false }));
    escena.add(estrellas);
    // Un planeta enorme al fondo y una nebulosa
    const planeta = new THREE.Mesh(new THREE.SphereGeometry(30, 48, 32), new THREE.MeshStandardMaterial({ map: Arcade3D.degradado([[0, '#f0abfc'], [0.35, '#a855f7'], [0.6, '#4338ca'], [1, '#0c0a3e']], 4, 256), roughness: 1, fog: false }));
    planeta.position.set(-62, 22, -175); escena.add(planeta);
    const anillo = new THREE.Mesh(new THREE.RingGeometry(38, 52, 64), new THREE.MeshBasicMaterial({ color: 0xc4b5fd, side: THREE.DoubleSide, transparent: true, opacity: 0.35, fog: false }));
    anillo.position.copy(planeta.position); anillo.rotation.x = 1.25; anillo.rotation.y = 0.3; escena.add(anillo);
    const nave = new THREE.Group(); escena.add(nave);
    const motor = new THREE.PointLight(0x22d3ee, 2, 6); motor.position.set(0, 0, 1.5); nave.add(motor);
    const estela = new THREE.Mesh(new THREE.ConeGeometry(0.18, 1.2, 12), new THREE.MeshBasicMaterial({ color: 0x67e8f9, transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending, depthWrite: false }));
    estela.rotation.x = -Math.PI / 2; estela.position.set(0, 0, 1.6); nave.add(estela);
    cam.position.set(0, 2.2, 7); cam.lookAt(0, 0.4, -10);
    let listo = false, plantillas = {};
    k.aviso('Preparando la nave…', 4000);
    const clonar = (n, s) => {
      const base = plantillas[n]; if (!base) return null;
      // Los modelos vienen desplazados: se centran dentro de un grupo
      if (!base.userData.centro) base.userData.centro = new THREE.Box3().setFromObject(base).getCenter(new THREE.Vector3());
      const g = new THREE.Group(), m = base.clone(true); m.position.sub(base.userData.centro); g.add(m); g.scale.setScalar(s); return g;
    };
    Arcade3D.modelos(['craft_speederA', 'meteor', 'meteor_detailed', 'meteor_half', 'rock_crystals', 'astronautA', 'satelliteDish']).then(m => {
      if (!k.ctx.vivo()) return;
      plantillas = m;
      const casco = clonar('craft_speederA', 1.1);
      if (casco) { casco.rotation.y = Math.PI; nave.add(casco); }
      else { const c = new THREE.Mesh(new THREE.ConeGeometry(0.5, 1.8, 6), new THREE.MeshStandardMaterial({ color: 0x38bdf8, metalness: 0.6 })); c.rotation.x = -Math.PI / 2; nave.add(c); }
      for (let i = 0; i < 3; i++) { const d = clonar('satelliteDish', 2.5); if (d) { d.position.set((i - 1) * 22 + (Math.random() - 0.5) * 6, 6 + Math.random() * 6, -60 - i * 30); d.rotation.set(Math.random(), Math.random() * 6, 0); d.userData.gira = 0.2 + Math.random() * 0.3; escena.add(d); deco.push(d); } }
      listo = true; k.aviso('¡Despegue!', 900);
    });
    const deco = [], cosas = [];
    const tipos = () => { const r = Math.random(); return r < 0.06 ? 'astro' : r < 0.36 ? 'cristal' : 'meteoro'; };
    const crear = z => {
      const t = tipos(); let m;
      if (t === 'meteoro') { m = clonar(R.pick(['meteor', 'meteor_detailed', 'meteor_half']), 1.6 + Math.random() * 1.6) || new THREE.Mesh(new THREE.IcosahedronGeometry(1, 0), new THREE.MeshStandardMaterial({ color: 0x8b6b4a, flatShading: true })); }
      else if (t === 'cristal') { m = clonar('rock_crystals', 1.3) || new THREE.Mesh(new THREE.OctahedronGeometry(0.6), new THREE.MeshStandardMaterial({ color: 0x22d3ee, emissive: 0x0e7490 })); }
      else { m = clonar('astronautA', 1.4) || new THREE.Mesh(new THREE.CapsuleGeometry(0.3, 0.6, 4, 8), new THREE.MeshStandardMaterial({ color: 0xffffff })); }
      m.position.set((Math.random() - 0.5) * 9, (Math.random() - 0.5) * 5.5, z);
      m.rotation.set(Math.random() * 6, Math.random() * 6, Math.random() * 6);
      m.userData = { t, gx: (Math.random() - 0.5) * 2, gy: (Math.random() - 0.5) * 2, r: t === 'meteoro' ? m.scale.x * 0.55 : 0.9 };
      escena.add(m); cosas.push(m);
    };
    let tx = 0, ty = 0, vel = 18, dist = 0, cristales = 0, rescates = 0, escudos = 3, fin = false, sig = 0, t = 0, golpe = 0;
    const terminar = () => {
      fin = true; k.vibrar(300); k.son(90, 0.6, 'sawtooth', 0.08); k.aviso('¡Nave destruida!', 1500);
      const pts = Math.round(dist) + cristales * 30 + rescates * 150;
      setTimeout(() => Arcade3D.final(k, { ic: pts > 2500 ? '🏆' : pts > 900 ? '🚀' : '☄️', titulo: `${pts} puntos`, texto: `<p>Volaste <b>${Math.round(dist)} km</b>, juntaste <b>${cristales}</b> cristales y rescataste <b>${rescates}</b> astronauta${rescates === 1 ? '' : 's'}.</p>`, ok: pts > 900, r: { pts, rescates } }, alFin), 1300);
    };
    return {
      toque(x, y) { tx = (x - 0.5) * 9; ty = (0.5 - y) * 6; },
      tecla(key) { const d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[key]; if (!d) return; tx = Math.max(-4.5, Math.min(4.5, tx + d[0] * 1.2)); ty = Math.max(-3, Math.min(3, ty + d[1] * 1.2)); return true; },
      paso(dt) {
        t += dt;
        planeta.rotation.y += dt * 0.03; estela.scale.y = 0.8 + Math.sin(t * 30) * 0.2;
        deco.forEach(d => { d.rotation.y += dt * d.userData.gira; });
        if (fin) { nave.rotation.z += dt * 6; nave.position.y -= dt * 2; return; }
        if (!listo) return;
        vel = Math.min(48, vel + dt * 0.6); const d = vel * dt; dist += d * 0.5;
        const p = estrellas.geometry.attributes.position;
        for (let i = 0; i < N; i++) { let z = p.getZ(i) + d * 1.6; if (z > 8) z -= 160; p.setZ(i, z); }
        p.needsUpdate = true;
        nave.position.x += (tx - nave.position.x) * Math.min(1, dt * 5); nave.position.y += (ty - nave.position.y) * Math.min(1, dt * 5);
        nave.rotation.z = -(tx - nave.position.x) * 0.3; nave.rotation.x = (ty - nave.position.y) * 0.12;
        cam.position.x += (nave.position.x * 0.45 - cam.position.x) * dt * 3; cam.position.y += (nave.position.y * 0.35 + 2.2 - cam.position.y) * dt * 3;
        if (golpe > 0) { golpe -= dt; nave.visible = Math.floor(golpe * 12) % 2 === 0; } else nave.visible = true;
        sig -= d; if (sig <= 0) { crear(-120); sig = Math.max(3.5, 9 - vel / 9); }
        for (let i = cosas.length - 1; i >= 0; i--) {
          const c = cosas[i], u = c.userData; c.position.z += d;
          c.rotation.x += dt * u.gx; c.rotation.y += dt * u.gy;
          if (Math.abs(c.position.z - nave.position.z) < 1.4 && Math.hypot(c.position.x - nave.position.x, c.position.y - nave.position.y) < u.r + 0.7) {
            escena.remove(c); cosas.splice(i, 1);
            if (u.t === 'cristal') { cristales++; k.son(1400, 0.08, 'triangle'); }
            else if (u.t === 'astro') { rescates++; k.son(988, 0.1, 'triangle'); setTimeout(() => k.son(1319, 0.15, 'triangle'), 90); k.aviso('¡Astronauta rescatado!'); }
            else if (golpe <= 0) { escudos--; golpe = 1.2; k.vibrar(150); k.son(140, 0.25, 'sawtooth'); if (escudos <= 0) return terminar(); k.aviso(`¡Impacto! Escudos: ${escudos}`); }
            continue;
          }
          if (c.position.z > 10) { escena.remove(c); cosas.splice(i, 1); }
        }
        k.pts(Math.round(dist) + cristales * 30 + rescates * 150);
        k.extra(`${'🛡️'.repeat(Math.max(0, escudos))} · 💎 ${cristales}${rescates ? ` · 👨‍🚀 ${rescates}` : ''}`);
      },
    };
  });
};

JUEGOS_SALA.push(
  { id: 'espacio3d', ic: '🚀', n: 'Patrulla estelar 3D', d: 'Naves y meteoritos: +felicidad', edad: 8, tresD: true, fmt: v => `${v} pts` },
  { id: 'carrera3d', ic: '🏎️', n: 'Carrera Neón 3D', d: 'Esquiva barreras a toda velocidad', edad: 8, tresD: true, fmt: v => `${v} pts` },
  { id: 'torre3d', ic: '🏗️', n: 'Torre al cielo 3D', d: 'Apila bloques con precisión: +inteligencia', edad: 6, tresD: true, fmt: v => `${v} pisos` },
  { id: 'vuelo3d', ic: '🛩️', n: 'Vuelo de aros 3D', d: 'Pilotea entre nubes: −estrés', edad: 6, tresD: true, fmt: v => `${v} aros` },
);
LOGROS.push(
  { id: 'arcade3d', ic: '🕶️', n: 'Jugador 3D', d: 'Juega los tres juegos del Arcade 3D en una vida.' },
  { id: 'rascacielos', ic: '🏙️', n: 'Rascacielos', d: 'Apila 25 pisos en Torre al cielo.' },
  { id: 'piloto_elite', ic: '🛩️', n: 'Piloto de élite', d: 'Pasa 30 aros en un solo vuelo.' },
  { id: 'rescatista', ic: '👨‍🚀', n: 'Rescatista espacial', d: 'Rescata 3 astronautas en una sola partida de Patrulla estelar.' },
  { id: 'velocista', ic: '🏁', n: 'Velocista neón', d: 'Haz 1.500 puntos en Carrera Neón.' },
);
