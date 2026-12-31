/* APHELION — 6,500-Particle 3D Morphing Scatter Engine + Ambient Starfield
   Inspired by museum particle sculptures: cursor pushes through thousands of
   warm ivory & solar-amber points of light, then spring physics reforms them. */

(function () {
  const COUNT = 6500;

  // Pseudo-random deterministic helper
  let seed = 4219;
  function rand() {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  }

  // Generate 3D target arrays for each cosmic sculpture
  function makeFormations() {
    const formations = {
      blackhole: { x: new Float32Array(COUNT), y: new Float32Array(COUNT), z: new Float32Array(COUNT), c: new Uint8Array(COUNT) },
      solar:     { x: new Float32Array(COUNT), y: new Float32Array(COUNT), z: new Float32Array(COUNT), c: new Uint8Array(COUNT) },
      galaxy:    { x: new Float32Array(COUNT), y: new Float32Array(COUNT), z: new Float32Array(COUNT), c: new Uint8Array(COUNT) },
      whitehole: { x: new Float32Array(COUNT), y: new Float32Array(COUNT), z: new Float32Array(COUNT), c: new Uint8Array(COUNT) },
      pulsar:    { x: new Float32Array(COUNT), y: new Float32Array(COUNT), z: new Float32Array(COUNT), c: new Uint8Array(COUNT) },
      dipper:    { x: new Float32Array(COUNT), y: new Float32Array(COUNT), z: new Float32Array(COUNT), c: new Uint8Array(COUNT) }
    };

    // 1. BLACK HOLE (Gargantua relativistic accretion disk + bent photon ring)
    for (let i = 0; i < COUNT; i++) {
      const f = formations.blackhole;
      const p = rand();
      if (p < 0.62) {
        // Equatorial accretion disk
        const a = rand() * Math.PI * 2;
        const r = 0.28 + Math.pow(rand(), 1.35) * 0.78;
        const thickness = (1.1 - r) * 0.055 + 0.012;
        f.x[i] = Math.cos(a) * r;
        f.z[i] = Math.sin(a) * r;
        f.y[i] = (rand() - 0.5) * thickness;
        f.c[i] = r < 0.42 ? 2 : (rand() < 0.45 ? 1 : 0);
      } else if (p < 0.90) {
        // Bent upper/lower lensed Einstein photon ring
        const a = rand() * Math.PI * 2;
        const r = 0.275 + Math.pow(rand(), 2.2) * 0.14;
        f.x[i] = Math.cos(a) * r;
        f.y[i] = Math.sin(a) * r * (0.94 + rand() * 0.12);
        f.z[i] = (rand() - 0.5) * 0.06;
        f.c[i] = r < 0.305 ? 2 : 1;
      } else {
        // Inner photon whisper & halo dust
        const a = rand() * Math.PI * 2;
        const phi = Math.acos(2 * rand() - 1);
        const r = 0.85 + rand() * 0.35;
        f.x[i] = r * Math.sin(phi) * Math.cos(a);
        f.y[i] = r * Math.cos(phi) * 0.42;
        f.z[i] = r * Math.sin(phi) * Math.sin(a);
        f.c[i] = 3;
      }
    }

    // 2. SOLAR SYSTEM (Sun sphere + 7 crisp tilted orbital rings + planet knots)
    const orbitRadii = [0.22, 0.31, 0.41, 0.52, 0.68, 0.84, 0.98];
    const planetAngles = [0.4, 2.1, 4.4, 1.3, 3.3, 5.2, 0.9];
    const planetSizes = [0.018, 0.026, 0.028, 0.022, 0.062, 0.050, 0.036];
    for (let i = 0; i < COUNT; i++) {
      const f = formations.solar;
      const p = rand();
      if (p < 0.24) {
        // Sun core
        const a = rand() * Math.PI * 2;
        const phi = Math.acos(2 * rand() - 1);
        const r = 0.135 * Math.cbrt(rand());
        f.x[i] = r * Math.sin(phi) * Math.cos(a);
        f.y[i] = r * Math.cos(phi);
        f.z[i] = r * Math.sin(phi) * Math.sin(a);
        f.c[i] = rand() < 0.6 ? 2 : 1;
      } else if (p < 0.45) {
        // Planets + Saturn rings
        const idx = Math.floor(rand() * orbitRadii.length);
        const pr = orbitRadii[idx];
        const pa = planetAngles[idx];
        const cx = Math.cos(pa) * pr;
        const cz = Math.sin(pa) * pr;
        const ps = planetSizes[idx];
        if (idx === 5 && rand() < 0.55) {
          const ra = rand() * Math.PI * 2;
          const rr = ps * (1.45 + rand() * 0.95);
          f.x[i] = cx + Math.cos(ra) * rr;
          f.y[i] = (rand() - 0.5) * 0.006 + Math.sin(ra) * rr * 0.25;
          f.z[i] = cz + Math.sin(ra) * rr;
          f.c[i] = 1;
        } else {
          const a = rand() * Math.PI * 2;
          const phi = Math.acos(2 * rand() - 1);
          const r = ps * Math.cbrt(rand());
          f.x[i] = cx + r * Math.sin(phi) * Math.cos(a);
          f.y[i] = r * Math.cos(phi);
          f.z[i] = cz + r * Math.sin(phi) * Math.sin(a);
          f.c[i] = idx === 4 ? 1 : (idx === 2 ? 0 : 2);
        }
      } else {
        // Fine orbital tracks
        const idx = Math.floor(rand() * orbitRadii.length);
        const a = rand() * Math.PI * 2;
        const r = orbitRadii[idx] + (rand() - 0.5) * 0.008;
        f.x[i] = Math.cos(a) * r;
        f.z[i] = Math.sin(a) * r;
        f.y[i] = (rand() - 0.5) * 0.005;
        f.c[i] = 3;
      }
    }

    // 3. GALAXY / COSMIC WEB (4-arm logarithmic spiral + glowing core + outer halo)
    for (let i = 0; i < COUNT; i++) {
      const f = formations.galaxy;
      const p = rand();
      if (p < 0.18) {
        const a = rand() * Math.PI * 2;
        const phi = Math.acos(2 * rand() - 1);
        const r = 0.18 * Math.pow(rand(), 0.7);
        f.x[i] = r * Math.sin(phi) * Math.cos(a);
        f.y[i] = r * Math.cos(phi) * 0.45;
        f.z[i] = r * Math.sin(phi) * Math.sin(a);
        f.c[i] = 2;
      } else {
        const arm = i % 4;
        const r = 0.06 + Math.pow(rand(), 0.85) * 0.96;
        const spin = r * 3.85;
        const armAngle = (arm / 4) * Math.PI * 2;
        const scatter = (rand() - 0.5) * (0.28 * r + 0.09);
        const a = armAngle + spin + scatter;
        f.x[i] = Math.cos(a) * r;
        f.z[i] = Math.sin(a) * r;
        f.y[i] = (rand() - 0.5) * (0.14 * (1 - r * 0.6) + 0.02);
        f.c[i] = r < 0.35 ? 1 : (rand() < 0.18 ? 2 : 0);
      }
    }

    // 4. WHITE HOLE (Radiant bright core + twin inverted polar outflow cones + expanding shell)
    for (let i = 0; i < COUNT; i++) {
      const f = formations.whitehole;
      const p = rand();
      if (p < 0.28) {
        // Radiant repelling white horizon shell
        const a = rand() * Math.PI * 2;
        const phi = Math.acos(2 * rand() - 1);
        const r = 0.24 + (rand() - 0.5) * 0.04;
        f.x[i] = r * Math.sin(phi) * Math.cos(a);
        f.y[i] = r * Math.cos(phi);
        f.z[i] = r * Math.sin(phi) * Math.sin(a);
        f.c[i] = 2;
      } else if (p < 0.72) {
        // Twin polar outflow jets blasting upward & downward
        const dir = rand() < 0.5 ? 1 : -1;
        const h = 0.22 + Math.pow(rand(), 0.85) * 0.82;
        const spread = 0.03 + Math.pow(h, 1.8) * 0.38;
        const a = rand() * Math.PI * 2;
        const r = Math.sqrt(rand()) * spread;
        f.x[i] = Math.cos(a) * r;
        f.z[i] = Math.sin(a) * r;
        f.y[i] = dir * h;
        f.c[i] = h < 0.5 ? 2 : 1;
      } else {
        // Outer receding spherical shockwave filaments
        const a = rand() * Math.PI * 2;
        const r = 0.42 + rand() * 0.55;
        f.x[i] = Math.cos(a) * r;
        f.z[i] = Math.sin(a) * r;
        f.y[i] = (rand() - 0.5) * 0.16;
        f.c[i] = 3;
      }
    }

    // 5. PULSAR / MAGNETAR (Dense core + sweeping dipolar field arcs + twin beams)
    for (let i = 0; i < COUNT; i++) {
      const f = formations.pulsar;
      const p = rand();
      if (p < 0.16) {
        const a = rand() * Math.PI * 2;
        const phi = Math.acos(2 * rand() - 1);
        const r = 0.095 * Math.cbrt(rand());
        f.x[i] = r * Math.sin(phi) * Math.cos(a);
        f.y[i] = r * Math.cos(phi);
        f.z[i] = r * Math.sin(phi) * Math.sin(a);
        f.c[i] = 2;
      } else if (p < 0.42) {
        // Collimated lighthouse beams tilted 28 deg
        const dir = rand() < 0.5 ? 1 : -1;
        const h = 0.09 + rand() * 0.95;
        const spread = 0.015 + h * 0.085;
        const a = rand() * Math.PI * 2;
        const r = rand() * spread;
        const lx = Math.cos(a) * r;
        const ly = dir * h;
        const lz = Math.sin(a) * r;
        const tilt = 0.42;
        f.x[i] = lx * Math.cos(tilt) - ly * Math.sin(tilt);
        f.y[i] = lx * Math.sin(tilt) + ly * Math.cos(tilt);
        f.z[i] = lz;
        f.c[i] = 1;
      } else {
        // Dipole magnetic field loops (r = L * sin^2(theta))
        const az = Math.floor(rand() * 12) * (Math.PI / 6) + (rand() - 0.5) * 0.08;
        const theta = 0.25 + rand() * (Math.PI - 0.5);
        const L = 0.42 + (i % 3) * 0.22;
        const r = L * Math.sin(theta) * Math.sin(theta);
        const lx = r * Math.sin(theta) * Math.cos(az);
        const ly = r * Math.cos(theta);
        const lz = r * Math.sin(theta) * Math.sin(az);
        const tilt = 0.42;
        f.x[i] = lx * Math.cos(tilt) - ly * Math.sin(tilt);
        f.y[i] = lx * Math.sin(tilt) + ly * Math.cos(tilt);
        f.z[i] = lz;
        f.c[i] = rand() < 0.35 ? 2 : 0;
      }
    }

    // 6. BIG DIPPER + POLARIS (3D depth-layered star clusters connected by light filaments!)
    const dipperNodes = [
      [-0.62,  0.18, -0.05], // Merak
      [-0.58, -0.22,  0.32], // Dubhe (further!)
      [-0.18, -0.09, -0.06], // Megrez
      [-0.20,  0.25, -0.04], // Phecda
      [ 0.14, -0.01, -0.04], // Alioth
      [ 0.44,  0.07, -0.05], // Mizar
      [ 0.78,  0.30,  0.24], // Alkaid (further!)
      [-0.52, -0.78,  0.48]  // Polaris (north star guide!)
    ];
    const dipperEdges = [[0,1],[1,2],[2,3],[3,0],[2,4],[4,5],[5,6],[1,7]];
    for (let i = 0; i < COUNT; i++) {
      const f = formations.dipper;
      const p = rand();
      if (p < 0.48) {
        // Dense glowing star cores with delicate diffraction spikes
        const idx = Math.floor(rand() * dipperNodes.length);
        const [bx, by, bz] = dipperNodes[idx];
        const a = rand() * Math.PI * 2;
        const r = Math.pow(rand(), 2.2) * (idx === 7 ? 0.11 : 0.085);
        if (rand() < 0.3) {
          // Delicate 4-point cross spike
          const axis = rand() < 0.5;
          const sp = (rand() - 0.5) * 0.24;
          f.x[i] = bx + (axis ? sp : (rand() - 0.5) * 0.01);
          f.y[i] = by + (axis ? (rand() - 0.5) * 0.01 : sp);
          f.z[i] = bz;
        } else {
          f.x[i] = bx + Math.cos(a) * r;
          f.y[i] = by + Math.sin(a) * r;
          f.z[i] = bz + (rand() - 0.5) * 0.04;
        }
        f.c[i] = idx === 1 || idx === 7 ? 1 : 2;
      } else if (p < 0.80) {
        // Crisp connecting starlight filaments
        const [eA, eB] = dipperEdges[Math.floor(rand() * dipperEdges.length)];
        const tEdge = rand();
        const a = dipperNodes[eA], b = dipperNodes[eB];
        f.x[i] = a[0] + (b[0] - a[0]) * tEdge + (rand() - 0.5) * 0.01;
        f.y[i] = a[1] + (b[1] - a[1]) * tEdge + (rand() - 0.5) * 0.01;
        f.z[i] = a[2] + (b[2] - a[2]) * tEdge;
        f.c[i] = (eA === 1 && eB === 7) ? 1 : 0;
      } else {
        // Ambient background dust sheet
        f.x[i] = (rand() - 0.5) * 2.1;
        f.y[i] = (rand() - 0.5) * 1.4;
        f.z[i] = (rand() - 0.5) * 0.9;
        f.c[i] = 3;
      }
    }

    return formations;
  }

  // Palette colors: 0 bone white, 1 solar amber, 2 hot cream, 3 muted ash
  const COLORS_WARM = [
    [241, 237, 228],
    [224, 164, 88],
    [255, 244, 214],
    [138, 132, 122]
  ];
  const COLORS_BP = [
    [200, 226, 245],
    [125, 167, 196],
    [232, 244, 255],
    [82, 118, 144]
  ];

  // Ambient subtle deep starfield background
  function initAmbientStars() {
    const c = document.getElementById('ambient-stars');
    if (!c) return;
    const ctx = c.getContext('2d');
    let w = 0, h = 0, dpr = 1;
    const stars = Array.from({ length: 190 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: 0.45 + Math.random() * 1.1,
      a: 0.14 + Math.random() * 0.45,
      sp: 0.0004 + Math.random() * 0.0012,
      ph: Math.random() * Math.PI * 2
    }));

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      c.width = w * dpr;
      c.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();
    window.addEventListener('resize', resize);

    // Occasional graceful shooting meteors in the ambient background sky
    const meteors = [];
    let nextMeteor = 180;

    let t = 0;
    function tick() {
      t += 1;
      ctx.clearRect(0, 0, w, h);
      const scrollY = window.scrollY || 0;
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        const px = s.x * w;
        const py = ((s.y * h - scrollY * (0.04 + s.r * 0.05)) % h + h) % h;
        const tw = 0.72 + Math.sin(t * s.sp * 60 + s.ph) * 0.28;
        ctx.fillStyle = `rgba(241, 237, 228, ${(s.a * tw).toFixed(3)})`;
        ctx.fillRect(px, py, s.r, s.r);
      }

      if (t >= nextMeteor) {
        meteors.push({
          x: Math.random() * w * 0.85 + w * 0.1,
          y: Math.random() * h * 0.35,
          vx: -(6 + Math.random() * 5),
          vy: 2.5 + Math.random() * 2.2,
          life: 0,
          maxLife: 48 + Math.random() * 24,
          len: 90 + Math.random() * 70
        });
        nextMeteor = t + 320 + Math.floor(Math.random() * 340);
      }
      for (let i = meteors.length - 1; i >= 0; i--) {
        const m = meteors[i];
        m.x += m.vx;
        m.y += m.vy;
        m.life += 1;
        const alpha = Math.sin((m.life / m.maxLife) * Math.PI) * 0.65;
        const norm = Math.hypot(m.vx, m.vy);
        const tx = m.x - (m.vx / norm) * m.len;
        const ty = m.y - (m.vy / norm) * m.len;
        const mg = ctx.createLinearGradient(m.x, m.y, tx, ty);
        mg.addColorStop(0, `rgba(255, 244, 214, ${alpha.toFixed(3)})`);
        mg.addColorStop(1, 'rgba(255, 244, 214, 0)');
        ctx.strokeStyle = mg;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(m.x, m.y);
        ctx.lineTo(tx, ty);
        ctx.stroke();
        if (m.life >= m.maxLife) meteors.splice(i, 1);
      }
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  // Main Hero Particle Sculpture Controller
  function initCosmosCanvas() {
    const canvas = document.getElementById('cosmos-canvas');
    if (!canvas) return null;
    const ctx = canvas.getContext('2d', { alpha: true });

    const formations = makeFormations();
    let activeShape = 'blackhole';

    // Current particle 3D positions & 2D scatter offsets + velocities
    const px = new Float32Array(COUNT);
    const py = new Float32Array(COUNT);
    const pz = new Float32Array(COUNT);
    const sx = new Float32Array(COUNT); // screen-space scatter offset X
    const sy = new Float32Array(COUNT); // screen-space scatter offset Y
    const vx = new Float32Array(COUNT);
    const vy = new Float32Array(COUNT);
    const sizeArr = new Float32Array(COUNT);

    const start = formations.blackhole;
    for (let i = 0; i < COUNT; i++) {
      px[i] = start.x[i];
      py[i] = start.y[i];
      pz[i] = start.z[i];
      sizeArr[i] = 0.85 + (i % 7 === 0 ? 1.15 : (i % 3 === 0 ? 0.55 : 0.15));
    }

    let w = 0, h = 0, dpr = 1;
    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.parentElement.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();
    window.addEventListener('resize', resize);

    const mouse = { x: -9999, y: -9999, nx: 0, ny: 0, active: false, down: false };
    let rotY = 0.4;
    let rotX = 0.24;
    let targetRotX = 0.24;
    let lastTime = performance.now();
    let elapsed = 0;

    canvas.addEventListener('pointermove', (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
      mouse.nx = (mouse.x / w - 0.5) * 2;
      mouse.ny = (mouse.y / h - 0.5) * 2;
      mouse.active = true;
    });
    canvas.addEventListener('pointerleave', () => {
      mouse.active = false;
      mouse.down = false;
    });
    canvas.addEventListener('pointerdown', () => { mouse.down = true; });
    window.addEventListener('pointerup', () => { mouse.down = false; });

    function setShape(name) {
      if (!formations[name] || name === activeShape) return;
      activeShape = name;
      // Add subtle graceful radial burst impulse during morph
      for (let i = 0; i < COUNT; i++) {
        vx[i] += (Math.random() - 0.5) * 2.2;
        vy[i] += (Math.random() - 0.5) * 2.2;
      }
      document.querySelectorAll('.shape-tab').forEach((btn) => {
        btn.classList.toggle('active', btn.dataset.shape === name);
      });
    }

    function tick(now) {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      elapsed += dt;

      // Only heavy-render while hero is near viewport
      const rect = canvas.getBoundingClientRect();
      if (rect.bottom > -80) {
        ctx.clearRect(0, 0, w, h);

        // Shift sculpture subtly right of the left-aligned editorial headline
        const cx = w > 900 ? w * 0.64 : w * 0.5;
        const cy = w > 900 ? h * 0.47 : h * 0.36;
        const scale = Math.min(w * (w > 900 ? 0.31 : 0.42), h * 0.42);

        // Smooth orbital rotation & parallax
        const speed = activeShape === 'pulsar' ? 0.55 : (activeShape === 'solar' ? 0.14 : activeShape === 'dipper' ? 0.0 : 0.11);
        if (activeShape === 'dipper') {
          rotY = Math.sin(elapsed * 0.28) * 0.34 + (mouse.active ? mouse.nx * 0.32 : 0);
        } else {
          rotY += dt * speed;
        }
        targetRotX = (activeShape === 'blackhole' ? 0.24 : activeShape === 'solar' ? 0.46 : activeShape === 'dipper' ? 0.06 : 0.32)
          + (mouse.active ? mouse.ny * 0.22 : Math.sin(elapsed * 0.25) * 0.06);
        rotX += (targetRotX - rotX) * 0.04;

        const cosY = Math.cos(rotY), sinY = Math.sin(rotY);
        const cosX = Math.cos(rotX), sinX = Math.sin(rotX);

        const target = formations[activeShape];
        const palette = document.body.classList.contains('global-blueprint') ? COLORS_BP : COLORS_WARM;

        const repelRadius = mouse.down ? 175 : 122;
        const repelRadiusSq = repelRadius * repelRadius;
        const repelStrength = mouse.down ? 9.5 : 4.2;
        const morphRate = 1 - Math.exp(-3.4 * dt);
        const spring = 0.042;
        const damping = 0.875;

        // Pass arrays to cleanly depth-sort event horizon occlusion
        const drawBack = [];
        const drawFront = [];
        let scatteredHits = 0;

        for (let i = 0; i < COUNT; i++) {
          px[i] += (target.x[i] - px[i]) * morphRate;
          py[i] += (target.y[i] - py[i]) * morphRate;
          pz[i] += (target.z[i] - pz[i]) * morphRate;

          let pyMod = py[i];
          if (activeShape === 'whitehole' && Math.abs(pyMod) > 0.22) {
            pyMod += Math.sin(elapsed * 2.4 - Math.abs(pyMod) * 5) * 0.015 * Math.sign(pyMod);
          }

          const x1 = px[i] * cosY - pz[i] * sinY;
          const z1 = px[i] * sinY + pz[i] * cosY;
          const y2 = pyMod * cosX - z1 * sinX;
          const z2 = pyMod * sinX + z1 * cosX;

          const depth = 2.85 / (2.85 + z2);
          const bx = cx + x1 * scale * depth;
          const by = cy + y2 * scale * depth;

          if (mouse.active) {
            const curX = bx + sx[i];
            const curY = by + sy[i];
            const dx = curX - mouse.x;
            const dy = curY - mouse.y;
            const distSq = dx * dx + dy * dy;
            if (distSq < repelRadiusSq && distSq > 1) {
              const dist = Math.sqrt(distSq);
              const force = (1 - dist / repelRadius) * repelStrength;
              const nx = dx / dist;
              const ny = dy / dist;
              vx[i] += (nx - ny * 0.22) * force;
              vy[i] += (ny + nx * 0.22) * force;
              scatteredHits++;
            }
          }

          vx[i] += -sx[i] * spring;
          vy[i] += -sy[i] * spring;
          vx[i] *= damping;
          vy[i] *= damping;
          sx[i] += vx[i];
          sy[i] += vy[i];

          const fx = bx + sx[i];
          const fy = by + sy[i];
          const speedBoost = Math.min(1, (Math.abs(vx[i]) + Math.abs(vy[i])) * 0.08);
          const alpha = Math.max(0.16, Math.min(0.96, (0.36 + (depth - 0.7) * 1.15) + speedBoost * 0.35));
          const col = palette[target.c[i]];
          const sz = sizeArr[i] * depth;
          const entry = [fx, fy, sz, col[0], col[1], col[2], alpha];
          if (z2 > 0) drawBack.push(entry);
          else drawFront.push(entry);
        }

        // 1. Back-side particles
        for (let i = 0; i < drawBack.length; i++) {
          const p = drawBack[i];
          ctx.fillStyle = `rgba(${p[3]},${p[4]},${p[5]},${p[6].toFixed(2)})`;
          ctx.fillRect(p[0], p[1], p[2], p[2]);
        }

        // 2. Occluding event horizon / white hole core RIGHT between back & front!
        if (activeShape === 'blackhole') {
          const rHole = scale * 0.27;
          ctx.beginPath();
          ctx.arc(cx, cy, rHole, 0, Math.PI * 2);
          ctx.fillStyle = '#040405';
          ctx.fill();
        } else if (activeShape === 'whitehole') {
          const rCore = scale * 0.22;
          const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, rCore * 1.9);
          g.addColorStop(0, 'rgba(255, 248, 228, 0.92)');
          g.addColorStop(0.45, 'rgba(224, 164, 88, 0.28)');
          g.addColorStop(1, 'rgba(7, 7, 8, 0)');
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(cx, cy, rCore * 1.9, 0, Math.PI * 2);
          ctx.fill();
        }

        // 3. Front-side particles crossing crisply in front of the horizon!
        for (let i = 0; i < drawFront.length; i++) {
          const p = drawFront[i];
          ctx.fillStyle = `rgba(${p[3]},${p[4]},${p[5]},${p[6].toFixed(2)})`;
          ctx.fillRect(p[0], p[1], p[2], p[2]);
        }

        if (scatteredHits > 25 && window.AphelionAudio) {
          window.AphelionAudio.scatter(Math.min(1, scatteredHits / 420));
        }
      }

      requestAnimationFrame(tick);
    }

    requestAnimationFrame(tick);
    return { setShape };
  }

  initAmbientStars();
  window.AphelionParticles = { init: initCosmosCanvas };
})();
