/* APHELION — Spectral Spin (Cosmic Adaptation of "Flavor Spin")
   Scroll, click, or pick a stellar class to spin the live 3D object, swap its
   giant backdrop title & astrophysics telemetry, and smoothly shift the entire
   section's ambient blackbody color palette. */

(function () {
  const CLASSES = [
    {
      id: 'o-class',
      code: 'O-TYPE',
      word: 'BLUE GIANT',
      name: 'Zeta Puppis',
      temp: '40,000 K',
      tempNorm: 1.0,
      mass: '56 M☉',
      size: '14× Sun radius',
      life: '~3 million yrs',
      factId: 'r136a1',
      blurb: 'Blazing ultraviolet monsters that live fast, sculpt pillars of gas, and detonate as supernovae before planets barely cool.',
      bg: '#081322',
      bg2: '#0f2542',
      accent: '#78b4f4',
      core: '#eef6ff',
      mid: '#6fb0ff',
      edge: '#1e4fa3',
      mode: 'o-star'
    },
    {
      id: 'g-class',
      code: 'G2V',
      word: 'SOLAR',
      name: 'The Sun',
      temp: '5,778 K',
      tempNorm: 0.56,
      mass: '1.0 M☉',
      size: '1.39M km wide',
      life: '~10 billion yrs',
      factId: 'sun-lifecycle',
      blurb: 'Steady yellow-white plasma reactor fusing 600 million tons of hydrogen every second — balancing gravity and light for billions of years.',
      bg: '#160f07',
      bg2: '#2d1c0c',
      accent: '#e0a458',
      core: '#fff7df',
      mid: '#f0ab4c',
      edge: '#8c3d0c',
      mode: 'g-star'
    },
    {
      id: 'm-dwarf',
      code: 'M5.5V',
      word: 'EMBER',
      name: 'Proxima Centauri',
      temp: '3,042 K',
      tempNorm: 0.28,
      mass: '0.12 M☉',
      size: '214,000 km wide',
      life: '~4 trillion yrs',
      factId: 'black-dwarfs',
      blurb: 'Dim red dwarfs make up 75% of all stars. Convecting every drop of fuel slowly, they will outlive the Sun hundreds of times over.',
      bg: '#190908',
      bg2: '#33120e',
      accent: '#e46b4c',
      core: '#ffd1a8',
      mid: '#d44c2e',
      edge: '#5a160c',
      mode: 'm-star'
    },
    {
      id: 'hypergiant',
      code: 'M6 Ia',
      word: 'COLOSSUS',
      name: 'Stephenson 2-18',
      temp: '3,200 K',
      tempNorm: 0.34,
      mass: '~30–50 M☉',
      size: '2,150× Sun radius',
      life: '< 10 million yrs',
      factId: 'stephenson-2-18',
      blurb: 'Parked at the center of our Solar System, this boiling crimson hypergiant would swallow Mercury, Venus, Earth, Mars, Jupiter, and Saturn.',
      bg: '#1e0b06',
      bg2: '#3b160a',
      accent: '#ef7b38',
      core: '#ffe0a3',
      mid: '#dd5522',
      edge: '#6b1808',
      mode: 'hyper'
    },
    {
      id: 'magnetar',
      code: 'AXP / SGR',
      word: 'MAGNETAR',
      name: 'PSR J1748 / SGR 1806',
      temp: '10⁶ K surface',
      tempNorm: 0.88,
      mass: '1.4–2.1 M☉',
      size: '20 km city-wide',
      life: '~10,000 yrs active',
      factId: 'psr-j1748',
      blurb: 'Neutron stars wrapped in quadrillion-gauss magnetic fields. Their twisting crusts snap like tectonic plates, firing giant gamma flares across the galaxy.',
      bg: '#07141a',
      bg2: '#0f2a36',
      accent: '#6dc9db',
      core: '#eefcff',
      mid: '#5ec3d9',
      edge: '#164d63',
      mode: 'magnetar'
    },
    {
      id: 'whitedwarf',
      code: 'DA2',
      word: 'REMNANT',
      name: 'Sirius B',
      temp: '25,200 K',
      tempNorm: 0.78,
      mass: '1.02 M☉',
      size: 'Earth-sized (12k km)',
      life: '~10¹⁴ yrs cooling',
      factId: 'black-dwarfs',
      blurb: 'An entire Sun’s mass packed into the volume of Earth — glowing white-hot from leftover heat while slowly crystallizing into a giant cosmic diamond.',
      bg: '#0f1217',
      bg2: '#1f2630',
      accent: '#cfd9e6',
      core: '#ffffff',
      mid: '#b8c8dc',
      edge: '#46546a',
      mode: 'wd'
    },
    {
      id: 'blackhole',
      code: 'KERR BH',
      word: 'HORIZON',
      name: 'TON 618',
      temp: '~10⁻¹⁶ K Hawking',
      tempNorm: 0.08,
      mass: '66 billion M☉',
      size: '389B km horizon',
      life: '~10¹⁰⁰ yrs',
      factId: 'ergosphere',
      blurb: 'Pure curved spacetime where escape velocity passes light speed. Surrounding plasma blazes hotter than entire galaxies before crossing forever.',
      bg: '#070708',
      bg2: '#14110b',
      accent: '#e0a458',
      core: '#020203',
      mid: '#e0a458',
      edge: '#704416',
      mode: 'bh'
    }
  ];

  function init() {
    const section = document.getElementById('spectral');
    const canvas = document.getElementById('spectral-canvas');
    if (!section || !canvas) return;
    const ctx = canvas.getContext('2d');

    const tabsEl = document.getElementById('spectral-tabs');
    const wordEl = document.getElementById('spectral-backdrop-word');
    const codeEl = document.getElementById('spectral-code');
    const nameEl = document.getElementById('spectral-name');
    const blurbEl = document.getElementById('spectral-blurb');
    const specsEl = document.getElementById('spectral-specs');
    const openBtn = document.getElementById('spectral-open-dossier');
    const prevBtn = document.getElementById('spectral-prev');
    const nextBtn = document.getElementById('spectral-next');
    const counterEl = document.getElementById('spectral-counter');
    const stageEl = document.getElementById('spectral-stage');

    let index = 1; // Start on our Sun!
    let spinAngle = 0;
    let spinVel = 0;
    let transitionProgress = 1;
    let time = 0;
    let visible = false;
    let lastWheelAt = 0;
    let width = 640, height = 460;

    // Pre-generate granulation blobs & star dust
    const gran = Array.from({ length: 42 }, (_, i) => ({
      a: (i * 1.618 * Math.PI * 2) % (Math.PI * 2),
      r: Math.sqrt((i + 0.5) / 42) * 0.86,
      s: 0.08 + (i % 5) * 0.032,
      ph: i * 0.9
    }));
    const dust = Array.from({ length: 90 }, (_, i) => ({
      x: ((i * 137.5) % 100) / 100,
      y: ((i * 79.3) % 100) / 100,
      r: 0.6 + (i % 3) * 0.5,
      a: 0.14 + (i % 5) * 0.1
    }));

    function renderTabs() {
      if (!tabsEl) return;
      tabsEl.innerHTML = CLASSES.map((c, i) => `
        <button class="spectral-chip ${i === index ? 'active' : ''}" data-sidx="${i}">
          <span>${c.code}</span>
          <span class="chip-name">${c.word}</span>
        </button>`).join('');
      tabsEl.querySelectorAll('.spectral-chip').forEach((btn) => {
        btn.addEventListener('click', () => select(parseInt(btn.dataset.sidx, 10), 1));
      });
    }

    function applyTheme(cls) {
      section.style.setProperty('--spec-bg', cls.bg);
      section.style.setProperty('--spec-bg2', cls.bg2);
      section.style.setProperty('--spec-accent', cls.accent);
      if (wordEl) {
        wordEl.classList.remove('swap-in');
        void wordEl.offsetWidth;
        wordEl.textContent = cls.word;
        wordEl.classList.add('swap-in');
      }
      if (codeEl) codeEl.textContent = `${cls.code} · SPECTRAL CLASS`;
      if (nameEl) nameEl.textContent = cls.name;
      if (blurbEl) blurbEl.textContent = cls.blurb;
      if (counterEl) counterEl.textContent = `${String(index + 1).padStart(2, '0')} / ${String(CLASSES.length).padStart(2, '0')}`;
      if (specsEl) {
        specsEl.innerHTML = `
          <div><span>Surface temp</span><strong>${cls.temp}</strong></div>
          <div><span>Mass</span><strong>${cls.mass}</strong></div>
          <div><span>Diameter</span><strong>${cls.size}</strong></div>
          <div><span>Lifespan</span><strong>${cls.life}</strong></div>`;
      }
      renderTabs();
    }

    function select(nextIdx, dir = 1) {
      const wrapped = (nextIdx + CLASSES.length) % CLASSES.length;
      if (wrapped === index) return;
      index = wrapped;
      spinVel = dir * 0.42;
      transitionProgress = 0;
      const cls = CLASSES[index];
      applyTheme(cls);
      if (window.AphelionAudio && window.AphelionAudio.spectralShift) {
        window.AphelionAudio.spectralShift(cls.tempNorm);
      }
    }

    if (prevBtn) prevBtn.addEventListener('click', () => select(index - 1, -1));
    if (nextBtn) nextBtn.addEventListener('click', () => select(index + 1, 1));
    if (openBtn) {
      openBtn.addEventListener('click', () => {
        const cls = CLASSES[index];
        if (window.AphelionOpenFact && cls.factId) window.AphelionOpenFact(cls.factId);
      });
    }

    if (stageEl) {
      stageEl.addEventListener('click', (e) => {
        if (e.target.closest('button')) return;
        select(index + 1, 1);
      });
      stageEl.addEventListener('wheel', (e) => {
        // Only intercept intentional scroll ticks inside the stage so users can still scroll page smoothly at edges
        const now = performance.now();
        if (Math.abs(e.deltaY) < 12) return;
        if (now - lastWheelAt < 380) {
          e.preventDefault();
          return;
        }
        const dir = e.deltaY > 0 ? 1 : -1;
        // Let normal page scroll continue past first/last item!
        if ((dir > 0 && index === CLASSES.length - 1) || (dir < 0 && index === 0)) return;
        e.preventDefault();
        lastWheelAt = now;
        select(index + dir, dir);
      }, { passive: false });
    }

    function resize() {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function drawSphere(cx, cy, R, cls, pulse) {
      // Ambient outer corona halo
      const haloR = R * (cls.mode === 'hyper' ? 2.15 : cls.mode === 'o-star' ? 2.0 : 1.78);
      const halo = ctx.createRadialGradient(cx, cy, R * 0.45, cx, cy, haloR);
      halo.addColorStop(0, hexAlpha(cls.mid, cls.mode === 'bh' ? 0.32 : 0.46));
      halo.addColorStop(0.55, hexAlpha(cls.accent, cls.mode === 'bh' ? 0.14 : 0.16));
      halo.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = halo;
      ctx.beginPath(); ctx.arc(cx, cy, haloR, 0, Math.PI * 2); ctx.fill();

      if (cls.mode === 'bh') {
        // Back accretion disk
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(-0.18 + Math.sin(time * 0.4) * 0.04 + spinVel * 0.5);
        for (let k = 0; k < 5; k++) {
          ctx.strokeStyle = `rgba(224, 164, 88, ${(0.22 + (4 - k) * 0.14).toFixed(2)})`;
          ctx.lineWidth = 4 + (4 - k) * 2.6;
          ctx.beginPath();
          ctx.ellipse(0, 0, R * (1.35 + k * 0.24), R * (0.24 + k * 0.045), 0, Math.PI, Math.PI * 2);
          ctx.stroke();
        }
        ctx.restore();

        // Occluding dark event horizon
        ctx.beginPath(); ctx.arc(cx, cy, R * 0.88, 0, Math.PI * 2);
        ctx.fillStyle = '#020203'; ctx.fill();
        ctx.strokeStyle = 'rgba(255, 224, 160, 0.92)';
        ctx.lineWidth = 3; ctx.stroke();

        // Bright front equatorial slice
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(-0.18 + Math.sin(time * 0.4) * 0.04 + spinVel * 0.5);
        const diskGrad = ctx.createLinearGradient(-R * 2.2, 0, R * 2.2, 0);
        diskGrad.addColorStop(0, 'rgba(180,95,28,0)');
        diskGrad.addColorStop(0.28, 'rgba(255,214,132,0.92)');
        diskGrad.addColorStop(0.5, 'rgba(255,244,214,0.98)');
        diskGrad.addColorStop(0.72, 'rgba(240,168,78,0.88)');
        diskGrad.addColorStop(1, 'rgba(180,95,28,0)');
        ctx.strokeStyle = diskGrad;
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.ellipse(0, 0, R * 2.05, R * 0.34, 0, 0, Math.PI);
        ctx.stroke();
        ctx.restore();
        return;
      }

      if (cls.mode === 'magnetar') {
        // Magnetic dipole field loops + twin sweeping beams
        ctx.save();
        ctx.translate(cx, cy);
        const tilt = Math.sin(time * 1.4) * 0.32 + spinAngle * 0.25;
        ctx.rotate(tilt);

        // Relativistic beams
        const beamGrad = ctx.createLinearGradient(0, -R * 2.6, 0, R * 2.6);
        beamGrad.addColorStop(0, 'rgba(110, 210, 232, 0)');
        beamGrad.addColorStop(0.35, 'rgba(175, 240, 255, 0.45)');
        beamGrad.addColorStop(0.5, 'rgba(255,255,255,0)');
        beamGrad.addColorStop(0.65, 'rgba(175, 240, 255, 0.45)');
        beamGrad.addColorStop(1, 'rgba(110, 210, 232, 0)');
        ctx.strokeStyle = beamGrad;
        ctx.lineWidth = 12;
        ctx.beginPath();
        ctx.moveTo(0, -R * 2.45);
        ctx.lineTo(0, R * 2.45);
        ctx.stroke();

        // Dipole field lines
        ctx.strokeStyle = 'rgba(110, 204, 224, 0.42)';
        ctx.lineWidth = 1.2;
        for (let l = 1; l <= 4; l++) {
          const rx = R * (0.95 + l * 0.32);
          ctx.beginPath(); ctx.ellipse(-rx * 0.52, 0, rx * 0.58, R * (0.9 + l * 0.2), 0, 0, Math.PI * 2); ctx.stroke();
          ctx.beginPath(); ctx.ellipse(rx * 0.52, 0, rx * 0.58, R * (0.9 + l * 0.2), 0, 0, Math.PI * 2); ctx.stroke();
        }
        ctx.restore();
      }

      // Base star sphere
      ctx.save();
      ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.clip();

      const body = ctx.createRadialGradient(cx - R * 0.28, cy - R * 0.28, R * 0.08, cx, cy, R * 1.04);
      body.addColorStop(0, cls.core);
      body.addColorStop(0.48, cls.mid);
      body.addColorStop(1, cls.edge);
      ctx.fillStyle = body;
      ctx.fillRect(cx - R, cy - R, R * 2, R * 2);

      // Rotating boiling plasma granulation cells
      const cellCount = cls.mode === 'wd' ? 16 : 42;
      for (let i = 0; i < cellCount; i++) {
        const g = gran[i];
        const lon = g.a + spinAngle * 1.4 + time * (cls.mode === 'hyper' ? 0.5 : 0.26);
        const z = Math.cos(lon) * g.r;
        if (z < -0.25) continue;
        const px = cx + Math.sin(lon) * g.r * R;
        const py = cy + Math.sin(g.ph * 1.3 + time * 0.2) * R * 0.62 * (0.45 + g.r * 0.55);
        const cr = R * g.s * (0.7 + 0.35 * pulse);
        ctx.fillStyle = i % 3 === 0
          ? hexAlpha(cls.core, cls.mode === 'hyper' ? 0.28 : 0.16)
          : hexAlpha(cls.edge, cls.mode === 'hyper' ? 0.30 : 0.16);
        ctx.beginPath(); ctx.ellipse(px, py, cr * (0.5 + 0.5 * Math.abs(Math.cos(lon))), cr * 0.72, 0, 0, Math.PI * 2); ctx.fill();
      }

      // Limb darkening vignette
      const limb = ctx.createRadialGradient(cx, cy, R * 0.56, cx, cy, R);
      limb.addColorStop(0, 'rgba(0,0,0,0)');
      limb.addColorStop(1, 'rgba(0,0,0,0.44)');
      ctx.fillStyle = limb;
      ctx.fillRect(cx - R, cy - R, R * 2, R * 2);
      ctx.restore();

      // Solar / Hypergiant coronal loops
      if (cls.mode === 'g-star' || cls.mode === 'hyper' || cls.mode === 'm-star') {
        ctx.save();
        ctx.translate(cx, cy);
        const loops = cls.mode === 'hyper' ? 6 : 3;
        for (let k = 0; k < loops; k++) {
          const ang = (k / loops) * Math.PI * 2 + time * 0.14 + spinAngle * 0.35;
          const lh = R * (cls.mode === 'hyper' ? 0.32 : 0.18) * (0.8 + 0.25 * Math.sin(time * 2.1 + k * 2));
          ctx.save();
          ctx.rotate(ang);
          ctx.strokeStyle = hexAlpha(cls.accent, 0.52);
          ctx.lineWidth = cls.mode === 'hyper' ? 3 : 2;
          ctx.beginPath();
          ctx.moveTo(R - 3, -R * 0.14);
          ctx.quadraticCurveTo(R + lh, 0, R - 3, R * 0.14);
          ctx.stroke();
          ctx.restore();
        }
        ctx.restore();
      }

      // Optical diffraction cross-spikes for blinding O-type & White Dwarf
      if (cls.mode === 'o-star' || cls.mode === 'wd') {
        ctx.save();
        ctx.translate(cx, cy);
        const spike = R * (cls.mode === 'o-star' ? 2.1 : 1.9);
        const sGrad = ctx.createLinearGradient(-spike, 0, spike, 0);
        sGrad.addColorStop(0, 'rgba(255,255,255,0)');
        sGrad.addColorStop(0.5, hexAlpha(cls.core, 0.65));
        sGrad.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.strokeStyle = sGrad;
        ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.moveTo(-spike, 0); ctx.lineTo(spike, 0); ctx.stroke();
        ctx.rotate(Math.PI / 2);
        ctx.beginPath(); ctx.moveTo(-spike * 0.8, 0); ctx.lineTo(spike * 0.8, 0); ctx.stroke();
        ctx.restore();
      }
    }

    function hexAlpha(hex, a) {
      const h = hex.replace('#', '');
      const n = parseInt(h, 16);
      return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${a})`;
    }

    function frame() {
      requestAnimationFrame(frame);
      if (!visible) return;
      time += 0.016;
      spinVel *= 0.90;
      spinAngle += 0.008 + spinVel;
      transitionProgress = Math.min(1, transitionProgress + 0.055);
      const ease = 1 - Math.pow(1 - transitionProgress, 3);
      const cls = CLASSES[index];

      ctx.clearRect(0, 0, width, height);

      // Subtle starfield dust
      for (const d of dust) {
        const tw = 0.72 + 0.28 * Math.sin(time * 2 + d.x * 12);
        ctx.fillStyle = `rgba(241, 237, 228, ${(d.a * tw).toFixed(2)})`;
        ctx.fillRect(d.x * width, d.y * height, d.r, d.r);
      }

      const cx = width * 0.5;
      const cy = height * 0.54;
      const baseR = Math.min(width, height) * (cls.mode === 'hyper' ? 0.28 : cls.mode === 'wd' ? 0.20 : 0.23);
      const scalePop = 0.84 + 0.16 * ease + Math.sin(time * 1.4) * 0.012;
      drawSphere(cx, cy, baseR * scalePop, cls, Math.sin(time * 2));

      // Subtle architectural orbital ring readout
      ctx.save();
      ctx.strokeStyle = hexAlpha(cls.accent, 0.22);
      ctx.lineWidth = 1;
      ctx.setLineDash([4, 6]);
      ctx.beginPath();
      ctx.ellipse(cx, cy, baseR * 1.48, baseR * 0.42, -0.14, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
      // Orbiting marker bead
      const ma = time * 0.55 + spinAngle * 0.4;
      const mx = cx + Math.cos(ma) * baseR * 1.48;
      const my = cy + Math.sin(ma) * baseR * 0.42;
      ctx.fillStyle = cls.accent;
      ctx.beginPath(); ctx.arc(mx, my, 3.2, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }

    const io = new IntersectionObserver((entries) => {
      visible = entries.some((e) => e.isIntersecting);
      if (visible) resize();
    }, { threshold: 0.05 });
    io.observe(section);

    window.addEventListener('resize', resize);
    resize();
    applyTheme(CLASSES[index]);
    frame();
  }

  window.AphelionSpectral = { init };
})();
