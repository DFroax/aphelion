/* APHELION — Premium 3D Planet Renderer & Staggered Exploded View Engine
   Procedurally paints rich realistic planet textures (continents, ocean glint,
   cloud bands, Great Red Spot, Cassini rings with shadow, methane wisps,
   craters, boiling solar plasma!) and splits them into curved concentric
   hemispherical cutaway shells using staggered spring physics. */

(function () {
  // ---- Deterministic Noise Helper ----
  function hash2(x, y, seed) {
    let n = Math.sin(x * 127.1 + y * 311.7 + seed * 74.7) * 43758.5453123;
    return n - Math.floor(n);
  }
  function vnoise(x, y, seed) {
    const ix = Math.floor(x), iy = Math.floor(y);
    const fx = x - ix, fy = y - iy;
    const ux = fx * fx * (3 - 2 * fx);
    const uy = fy * fy * (3 - 2 * fy);
    const a = hash2(ix, iy, seed);
    const b = hash2(ix + 1, iy, seed);
    const c = hash2(ix, iy + 1, seed);
    const d = hash2(ix + 1, iy + 1, seed);
    return a + (b - a) * ux + (c - a) * uy + (a - b - c + d) * ux * uy;
  }
  function fbm(x, y, seed, octaves = 4) {
    let v = 0, amp = 0.5, freq = 1;
    for (let i = 0; i < octaves; i++) {
      v += amp * vnoise(x * freq, y * freq, seed + i * 19.3);
      freq *= 2.02;
      amp *= 0.5;
    }
    return v;
  }

  // ---- Offscreen Procedural Texture Cache (256x256 spherical equirectangular) ----
  const texCache = {};
  function getPlanetTexture(id) {
    if (texCache[id]) return texCache[id];
    const size = 256;
    const cv = document.createElement('canvas');
    cv.width = size;
    cv.height = size;
    const ctx = cv.getContext('2d');
    const img = ctx.createImageData(size, size);
    const d = img.data;

    for (let y = 0; y < size; y++) {
      const v = y / size; // 0 pole .. 1 pole
      const lat = (v - 0.5) * Math.PI;
      const absLat = Math.abs(v - 0.5) * 2; // 0 equator .. 1 pole
      for (let x = 0; x < size; x++) {
        const u = x / size;
        const i = (y * size + x) * 4;
        let r = 120, g = 120, b = 120;

        if (id === 'earth') {
          const n = fbm(u * 6.5, v * 4.5, 11, 5);
          const ridge = fbm(u * 14, v * 10, 47, 3);
          const cloud = fbm(u * 8.5 + 2.1, v * 5.2, 83, 4);
          if (absLat > 0.84 - n * 0.1) {
            // Polar ice caps
            r = 228; g = 236; b = 244;
          } else if (n < 0.495) {
            // Deep ocean -> coastal turquoise shelf
            const shallow = Math.pow(n / 0.495, 6);
            r = 14 + shallow * 38;
            g = 46 + shallow * 82;
            b = 98 + shallow * 64;
          } else {
            // Continents: forest -> ochre desert -> mountain rock
            const h = (n - 0.495) / 0.505;
            const desert = Math.max(0, 1 - Math.abs(absLat - 0.34) * 5.2) * ridge;
            if (h > 0.48) {
              r = 132 + h * 75; g = 122 + h * 68; b = 108 + h * 65;
            } else {
              r = 46 + desert * 130 + h * 40;
              g = 96 + desert * 72 + h * 20;
              b = 58 + desert * 22;
            }
          }
          // Crisp atmospheric clouds
          const cAmt = Math.max(0, (cloud - 0.55) * 2.9);
          r = r * (1 - cAmt) + 244 * cAmt;
          g = g * (1 - cAmt) + 246 * cAmt;
          b = b * (1 - cAmt) + 248 * cAmt;
        } else if (id === 'jupiter') {
          const warp = (fbm(u * 6, v * 12, 23, 3) - 0.5) * 0.08;
          const band = v + warp;
          const b1 = Math.sin(band * 28) * 0.5 + 0.5;
          const b2 = Math.cos(band * 56 + 1.2) * 0.5 + 0.5;
          const detail = fbm(u * 12, band * 18, 61, 4);
          r = 158 + b1 * 76 - b2 * 24 + detail * 20;
          g = 118 + b1 * 78 - b2 * 22 + detail * 14;
          b = 88 + b1 * 62 - b2 * 18 + detail * 10;
          // Great Red Spot
          const dx = (u - 0.52) / 0.095;
          const dy = (v - 0.62) / 0.052;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 1.15) {
            const swirl = Math.max(0, 1 - dist / 1.15);
            const ring = Math.sin(dist * 9) * 0.14;
            r = r * (1 - swirl) + (206 + ring * 45) * swirl;
            g = g * (1 - swirl) + (96 + ring * 30) * swirl;
            b = b * (1 - swirl) + (68 + ring * 20) * swirl;
          }
          // Subtle polar darkening
          const pDark = Math.max(0, (absLat - 0.72) * 1.4);
          r *= (1 - pDark * 0.36); g *= (1 - pDark * 0.32); b *= (1 - pDark * 0.24);
        } else if (id === 'saturn') {
          const warp = (fbm(u * 4, v * 8, 17, 2) - 0.5) * 0.025;
          const band = v + warp;
          const b1 = Math.sin(band * 36) * 0.5 + 0.5;
          const b2 = Math.cos(band * 16) * 0.5 + 0.5;
          r = 188 + b1 * 42 + b2 * 14;
          g = 166 + b1 * 38 + b2 * 12;
          b = 122 + b1 * 28 + b2 * 8;
          const pDark = Math.max(0, (absLat - 0.7) * 1.35);
          r *= (1 - pDark * 0.34); g *= (1 - pDark * 0.26); b *= (1 - pDark * 0.2);
        } else if (id === 'neptune') {
          const warp = (fbm(u * 6, v * 10, 41, 3) - 0.5) * 0.05;
          const band = v + warp;
          const streak = fbm(u * 16, band * 14, 71, 3);
          const b1 = Math.sin(band * 24) * 0.5 + 0.5;
          r = 28 + b1 * 24 + (streak > 0.70 ? (streak - 0.70) * 420 : 0);
          g = 68 + b1 * 46 + (streak > 0.70 ? (streak - 0.70) * 380 : 0);
          b = 148 + b1 * 76 + (streak > 0.70 ? (streak - 0.70) * 260 : 0);
          // Great Dark Spot
          const dx = (u - 0.44) / 0.075;
          const dy = (v - 0.58) / 0.04;
          const ds = Math.max(0, 1 - Math.hypot(dx, dy));
          r *= (1 - ds * 0.42); g *= (1 - ds * 0.40); b *= (1 - ds * 0.28);
        } else if (id === 'mars') {
          const n = fbm(u * 6, v * 5, 31, 5);
          const cr = fbm(u * 18, v * 18, 97, 3);
          if (absLat > 0.89 - n * 0.05) {
            r = 232; g = 224; b = 214;
          } else {
            const darkBasin = n < 0.44 ? (0.44 - n) * 2.1 : 0;
            r = 196 - darkBasin * 112 + cr * 26;
            g = 104 - darkBasin * 62 + cr * 18;
            b = 68 - darkBasin * 42 + cr * 12;
          }
          // Subtle Valles Marineris scar
          const scar = Math.exp(-Math.pow((v - 0.53) * 42, 2)) * (u > 0.34 && u < 0.62 ? 1 : 0);
          r -= scar * 55; g -= scar * 35; b -= scar * 22;
        } else if (id === 'sun') {
          const gran = fbm(u * 18, v * 18, 5, 4);
          const swirl = fbm(u * 7 + gran * 0.8, v * 7, 29, 3);
          const spot = Math.max(0, (0.28 - swirl) * 2.6);
          r = 255 - spot * 110;
          g = 158 + gran * 92 - spot * 105;
          b = 38 + Math.pow(gran, 2.2) * 165 - spot * 35;
        }

        d[i] = Math.max(0, Math.min(255, r));
        d[i + 1] = Math.max(0, Math.min(255, g));
        d[i + 2] = Math.max(0, Math.min(255, b));
        d[i + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
    texCache[id] = cv;
    return cv;
  }

  function shadeHex(hex, amt) {
    const num = parseInt(hex.slice(1), 16);
    const r = Math.min(255, Math.max(0, (num >> 16) + amt));
    const g = Math.min(255, Math.max(0, ((num >> 8) & 255) + amt));
    const b = Math.min(255, Math.max(0, (num & 255) + amt));
    return `rgb(${r},${g},${b})`;
  }

  function initExplodedView() {
    const canvas = document.getElementById('exploded-canvas');
    const range = document.getElementById('explode-range');
    const pctLabel = document.getElementById('explode-pct');
    const toggleBtn = document.getElementById('btn-explode-toggle');
    const selector = document.getElementById('planet-selector');
    const metaEl = document.getElementById('planet-meta');
    const listEl = document.getElementById('layer-list');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const planets = window.APHELION_DATA.planets;

    let currentIdx = 0;
    let targetExplode = 0.62;
    // Independent spring state per shell (up to 6 shells) for luxury staggered choreography!
    const shellPos = new Float32Array(6).fill(0.62);
    const shellVel = new Float32Array(6).fill(0);
    let globalExplode = 0.62;
    let hoveredLayer = -1;
    let lastCanvasHover = -1;
    let lockedLayer = -1;
    let spin = 0;
    let w = 0, h = 0, dpr = 1;
    let layerHitRegions = [];
    const mouse = { nx: 0, ny: 0, x: -999, y: -999, inside: false };

    // Animated micro-motes (diamond rain inside Neptune, plasma embers in Sun, sparks in Earth core)
    const motes = Array.from({ length: 42 }, () => ({
      a: Math.random() * Math.PI * 2,
      r: 0.15 + Math.random() * 0.85,
      s: 0.4 + Math.random() * 1.4,
      v: 0.008 + Math.random() * 0.018,
      p: Math.random() * Math.PI * 2
    }));

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      w = rect.width || 640;
      h = rect.height || 540;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();
    window.addEventListener('resize', resize);

    function renderPlanetUI() {
      const p = planets[currentIdx];
      selector.innerHTML = planets.map((pl, i) =>
        `<button class="planet-btn ${i === currentIdx ? 'active' : ''}" data-pidx="${i}">${pl.name}</button>`
      ).join('');
      selector.querySelectorAll('.planet-btn').forEach((btn) => {
        btn.addEventListener('mouseenter', () => {
          if (window.AphelionAudio) window.AphelionAudio.hover(1.08);
        });
        btn.addEventListener('click', () => {
          const next = Number(btn.dataset.pidx);
          if (next === currentIdx) return;
          currentIdx = next;
          hoveredLayer = -1;
          lockedLayer = -1;
          // Play crisp smooth re-explode pulse on switch!
          for (let i = 0; i < 6; i++) {
            shellPos[i] = Math.max(0, globalExplode * 0.25);
            shellVel[i] = 0;
          }
          renderPlanetUI();
          if (window.AphelionAudio) window.AphelionAudio.planetSelect(planets[currentIdx].id);
        });
      });

      metaEl.innerHTML = `
        <h3>${p.name}</h3>
        <p>${p.subtitle} &middot; <span style="font-family:var(--font-mono);font-size:12px;color:var(--accent);">Radius ${p.radiusKm}</span></p>
      `;

      listEl.innerHTML = p.layers.map((ly, i) => `
        <div class="layer-item ${i === lockedLayer ? 'active' : ''}" data-lidx="${i}">
          <span class="layer-swatch" style="background:${ly.color};"></span>
          <div>
            <div class="layer-name">${ly.name}</div>
            <div class="layer-comp">${ly.comp}</div>
          </div>
          <div class="layer-depth">${ly.depth}<br /><span style="color:var(--ink-secondary);">${ly.temp}</span></div>
        </div>
      `).join('');

      listEl.querySelectorAll('.layer-item').forEach((item) => {
        const idx = Number(item.dataset.lidx);
        item.addEventListener('mouseenter', () => {
          hoveredLayer = idx;
          if (window.AphelionAudio) window.AphelionAudio.layerChime(idx, p.layers.length, false);
        });
        item.addEventListener('mouseleave', () => { hoveredLayer = -1; });
        item.addEventListener('click', () => {
          lockedLayer = lockedLayer === idx ? -1 : idx;
          renderPlanetUI();
          if (targetExplode < 0.35) {
            targetExplode = 0.82;
            syncRange();
            if (window.AphelionAudio) window.AphelionAudio.explode(true);
          } else {
            if (window.AphelionAudio) window.AphelionAudio.layerChime(idx, p.layers.length, true);
          }
        });
      });
    }

    function syncRange() {
      const pct = Math.round(targetExplode * 100);
      range.value = pct;
      pctLabel.textContent = pct + '%';
      toggleBtn.textContent = targetExplode > 0.25 ? 'Collapse' : 'Explode layers';
    }

    range.addEventListener('input', () => {
      targetExplode = Number(range.value) / 100;
      syncRange();
      if (window.AphelionAudio) window.AphelionAudio.scrub(targetExplode);
    });

    function toggleExplodeState() {
      const opening = targetExplode <= 0.25;
      targetExplode = opening ? 0.88 : 0;
      syncRange();
      if (window.AphelionAudio) window.AphelionAudio.explode(opening);
    }

    toggleBtn.addEventListener('click', toggleExplodeState);

    canvas.addEventListener('pointermove', (e) => {
      const r = canvas.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
      mouse.nx = (mouse.x / w - 0.5) * 2;
      mouse.ny = (mouse.y / h - 0.5) * 2;
      mouse.inside = true;

      // Hit-test shells for direct canvas hover!
      if (globalExplode > 0.14) {
        let hit = -1;
        for (let i = layerHitRegions.length - 1; i >= 0; i--) {
          const hr = layerHitRegions[i];
          const dx = (mouse.x - hr.cx) / hr.rx;
          const dy = (mouse.y - hr.cy) / (hr.ry + 18);
          if (dx * dx + dy * dy <= 1.05) {
            hit = hr.idx;
            break;
          }
        }
        if (hit !== lastCanvasHover) {
          lastCanvasHover = hit;
          hoveredLayer = hit;
          if (hit >= 0 && window.AphelionAudio) {
            window.AphelionAudio.layerChime(hit, planets[currentIdx].layers.length, false);
          }
          listEl.querySelectorAll('.layer-item').forEach((el) => {
            el.classList.toggle('active', Number(el.dataset.lidx) === (hit >= 0 ? hit : lockedLayer));
          });
        }
      }
    });

    canvas.addEventListener('pointerleave', () => {
      mouse.inside = false;
      hoveredLayer = -1;
      lastCanvasHover = -1;
      listEl.querySelectorAll('.layer-item').forEach((el) => {
        el.classList.toggle('active', Number(el.dataset.lidx) === lockedLayer);
      });
    });

    canvas.addEventListener('click', () => {
      if (globalExplode > 0.18 && hoveredLayer >= 0) {
        lockedLayer = lockedLayer === hoveredLayer ? -1 : hoveredLayer;
        renderPlanetUI();
        if (window.AphelionAudio) window.AphelionAudio.layerChime(hoveredLayer, planets[currentIdx].layers.length, true);
      } else {
        toggleExplodeState();
      }
    });

    // ---- Draw photorealistic textured sphere with 3D shading, terminator, atmospheric Fresnel ----
    function drawTexturedSphere(cx, cy, r, planetId, tex, isAtmosphereHalo = true) {
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.clip();

      // Scrollable equirectangular texture mapped smoothly inside circle
      const offsetX = ((spin * 18) % tex.width);
      const scale = (r * 2) / tex.height;
      const drawW = tex.width * scale;
      const drawH = r * 2;
      const sx = cx - r - offsetX * scale;
      ctx.drawImage(tex, sx, cy - r, drawW, drawH);
      ctx.drawImage(tex, sx + drawW, cy - r, drawW, drawH);

      // Realistic directional lighting + soft shadow terminator (Sun is self-luminous!)
      if (planetId === 'sun') {
        const sunGlow = ctx.createRadialGradient(cx, cy, r * 0.25, cx, cy, r);
        sunGlow.addColorStop(0, 'rgba(255, 250, 210, 0.35)');
        sunGlow.addColorStop(0.75, 'rgba(255, 160, 42, 0.0)');
        sunGlow.addColorStop(1, 'rgba(180, 48, 8, 0.55)');
        ctx.fillStyle = sunGlow;
        ctx.fillRect(cx - r, cy - r, r * 2, r * 2);
      } else {
        // Specular sunlit highlight
        const spec = ctx.createRadialGradient(cx - r * 0.38, cy - r * 0.36, r * 0.04, cx, cy, r * 1.12);
        spec.addColorStop(0, planetId === 'earth' ? 'rgba(220, 240, 255, 0.26)' : 'rgba(255, 244, 224, 0.16)');
        spec.addColorStop(0.45, 'rgba(255, 255, 255, 0)');
        spec.addColorStop(0.72, 'rgba(4, 6, 12, 0.48)');
        spec.addColorStop(1, 'rgba(2, 3, 6, 0.92)');
        ctx.fillStyle = spec;
        ctx.fillRect(cx - r, cy - r, r * 2, r * 2);

        // Delicate limb rim glow
        const rimColor = planetId === 'earth' ? 'rgba(120, 188, 245, 0.55)'
          : planetId === 'neptune' ? 'rgba(92, 164, 248, 0.5)'
          : planetId === 'mars' ? 'rgba(232, 134, 86, 0.35)'
          : 'rgba(240, 212, 160, 0.28)';
        const rim = ctx.createRadialGradient(cx, cy, r * 0.78, cx, cy, r);
        rim.addColorStop(0, 'rgba(0,0,0,0)');
        rim.addColorStop(0.88, rimColor);
        rim.addColorStop(1, 'rgba(255,255,255,0.18)');
        ctx.fillStyle = rim;
        ctx.fillRect(cx - r, cy - r, r * 2, r * 2);
      }

      ctx.restore();

      // External delicate corona/atmosphere halo
      if (isAtmosphereHalo) {
        const haloCol = planetId === 'sun' ? 'rgba(245, 168, 62, 0.38)'
          : planetId === 'earth' ? 'rgba(110, 178, 238, 0.26)'
          : planetId === 'neptune' ? 'rgba(72, 142, 224, 0.25)'
          : planetId === 'mars' ? 'rgba(218, 122, 76, 0.14)'
          : 'rgba(224, 194, 140, 0.12)';
        const hg = ctx.createRadialGradient(cx, cy, r * 0.92, cx, cy, r * (planetId === 'sun' ? 1.48 : 1.2));
        hg.addColorStop(0, haloCol);
        hg.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = hg;
        ctx.beginPath();
        ctx.arc(cx, cy, r * (planetId === 'sun' ? 1.48 : 1.2), 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // ---- Draw Saturn's multi-band icy rings with planet shadow ----
    function drawSaturnRings(cx, cy, rx, ry, backHalf, alpha = 1) {
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.translate(cx, cy);
      ctx.rotate(-0.20);

      const startA = backHalf ? Math.PI : 0;
      const endA = backHalf ? Math.PI * 2 : Math.PI;
      const bands = [
        { s: 1.24, w: rx * 0.09, col: 'rgba(176, 152, 118, 0.42)' },
        { s: 1.40, w: rx * 0.16, col: 'rgba(224, 206, 166, 0.80)' },
        { s: 1.52, w: rx * 0.032, col: 'rgba(10, 10, 12, 0.78)' }, // Cassini Division!
        { s: 1.62, w: rx * 0.13, col: 'rgba(202, 182, 142, 0.62)' }
      ];
      bands.forEach((b) => {
        ctx.beginPath();
        ctx.ellipse(0, 0, rx * b.s, ry * b.s, 0, startA, endA);
        ctx.strokeStyle = b.col;
        ctx.lineWidth = b.w;
        ctx.stroke();
      });

      if (backHalf) {
        const sg = ctx.createLinearGradient(0, -ry, rx * 1.15, -ry * 0.2);
        sg.addColorStop(0, 'rgba(4,4,6,0.75)');
        sg.addColorStop(1, 'rgba(4,4,6,0)');
        ctx.fillStyle = sg;
        ctx.beginPath();
        ctx.ellipse(rx * 0.30, -ry * 0.5, rx * 0.72, ry * 0.85, 0, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    // ---- Draw a textured hemispherical planet cap (compact dome that never clips!) ----
    function drawTexturedCap(cx, cy, r, planetId, tex, isTopHalf) {
      const capH = r * 0.56;
      ctx.save();
      ctx.beginPath();
      if (isTopHalf) {
        ctx.ellipse(cx, cy, r, capH, 0, Math.PI, Math.PI * 2, false);
        ctx.ellipse(cx, cy, r, r * 0.28, 0, 0, Math.PI, false);
      } else {
        ctx.ellipse(cx, cy, r, capH, 0, 0, Math.PI, false);
        ctx.ellipse(cx, cy, r, r * 0.28, 0, Math.PI, Math.PI * 2, false);
      }
      ctx.closePath();
      ctx.clip();

      const offsetX = ((spin * 18) % tex.width);
      const scale = (r * 2) / tex.height;
      const drawW = tex.width * scale;
      ctx.drawImage(tex, cx - r - offsetX * scale, cy - r * 0.68, drawW, r * 1.45);
      ctx.drawImage(tex, cx - r - offsetX * scale + drawW, cy - r * 0.68, drawW, r * 1.45);

      if (planetId === 'sun') {
        const sunGlow = ctx.createRadialGradient(cx, cy, r * 0.2, cx, cy, r);
        sunGlow.addColorStop(0, 'rgba(255, 250, 210, 0.34)');
        sunGlow.addColorStop(1, 'rgba(180, 48, 8, 0.58)');
        ctx.fillStyle = sunGlow;
        ctx.fillRect(cx - r, cy - r, r * 2, r * 2);
      } else {
        const spec = ctx.createRadialGradient(cx - r * 0.38, cy - capH * 0.42, r * 0.04, cx, cy, r * 1.12);
        spec.addColorStop(0, planetId === 'earth' ? 'rgba(220, 240, 255, 0.26)' : 'rgba(255, 244, 224, 0.16)');
        spec.addColorStop(0.45, 'rgba(255, 255, 255, 0)');
        spec.addColorStop(0.75, 'rgba(4, 6, 12, 0.48)');
        spec.addColorStop(1, 'rgba(2, 3, 6, 0.90)');
        ctx.fillStyle = spec;
        ctx.fillRect(cx - r, cy - r, r * 2, r * 2);
      }
      ctx.restore();

      ctx.save();
      ctx.beginPath();
      if (isTopHalf) ctx.ellipse(cx, cy, r, capH, 0, Math.PI, Math.PI * 2, false);
      else ctx.ellipse(cx, cy, r, capH, 0, 0, Math.PI, false);
      ctx.strokeStyle = planetId === 'earth' ? 'rgba(148, 206, 255, 0.42)'
        : planetId === 'sun' ? 'rgba(255, 210, 120, 0.5)'
        : 'rgba(241, 237, 228, 0.22)';
      ctx.lineWidth = 1.2;
      ctx.stroke();
      ctx.restore();
    }

    // ---- Draw a curved, sculpted cutaway shell dome with realistic inner cavity & glow ----
    function drawCurvedShell(cx, cy, rx, ry, domeH, thick, color, planetId, tex, isCore, isHl, isDim, idx, total, layer, eVal) {
      ctx.save();
      ctx.globalAlpha = isDim ? 0.30 : 1;

      if (isCore) {
        // Radiant inner core sphere with pulsing heat shimmer
        const pulse = 1 + Math.sin(spin * 2.2) * 0.025;
        const rCore = rx * pulse;
        const glow = ctx.createRadialGradient(cx, cy, rCore * 0.3, cx, cy, rCore * 1.65);
        glow.addColorStop(0, shadeHex(color, 60));
        glow.addColorStop(0.5, planetId === 'sun' ? 'rgba(255, 224, 150, 0.45)' : 'rgba(224, 164, 88, 0.28)');
        glow.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(cx, cy, rCore * 1.65, 0, Math.PI * 2);
        ctx.fill();

        const g = ctx.createRadialGradient(cx - rCore * 0.3, cy - rCore * 0.32, rCore * 0.08, cx, cy, rCore);
        g.addColorStop(0, '#fff7dc');
        g.addColorStop(0.35, shadeHex(color, 45));
        g.addColorStop(0.78, color);
        g.addColorStop(1, shadeHex(color, -72));
        ctx.beginPath();
        ctx.arc(cx, cy, rCore, 0, Math.PI * 2);
        ctx.fillStyle = g;
        ctx.fill();

        // Subtle crystalline/magnetic meridian lines on core
        ctx.save();
        ctx.beginPath();
        ctx.arc(cx, cy, rCore, 0, Math.PI * 2);
        ctx.clip();
        ctx.strokeStyle = 'rgba(255, 250, 232, 0.22)';
        ctx.lineWidth = 1;
        for (let m = -1; m <= 1; m++) {
          ctx.beginPath();
          ctx.ellipse(cx, cy, Math.abs(Math.sin(spin * 0.6 + m * 0.9)) * rCore, rCore, 0, 0, Math.PI * 2);
          ctx.stroke();
        }
        ctx.restore();

        if (isHl) {
          ctx.strokeStyle = '#e0a458';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(cx, cy, rCore + 4, 0, Math.PI * 2);
          ctx.stroke();
        }
      } else {
        const isOuter = idx === 0;
        const innerRx = rx * 0.74;
        const innerRy = ry * 0.74;

        // Soft cast drop shadow beneath each floated shell onto the layer below
        if (eVal > 0.15) {
          const sh = ctx.createRadialGradient(cx, cy + thick + 16, rx * 0.12, cx, cy + thick + 16, rx * 0.95);
          sh.addColorStop(0, 'rgba(0,0,0,0.52)');
          sh.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = sh;
          ctx.beginPath();
          ctx.ellipse(cx, cy + thick + 16, rx * 0.95, ry * 0.9, 0, 0, Math.PI * 2);
          ctx.fill();
        }

        // 1. Curved outer shell lip/bowl wall (smooth dome curvature!)
        ctx.beginPath();
        ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI);
        ctx.bezierCurveTo(
          cx - rx, cy + thick + domeH * 0.55,
          cx + rx, cy + thick + domeH * 0.55,
          cx + rx, cy
        );
        ctx.closePath();

        if (isOuter && tex) {
          ctx.save();
          ctx.clip();
          const ox = ((spin * 18) % tex.width);
          const sc = (rx * 2) / tex.height;
          ctx.drawImage(tex, cx - rx - ox * sc, cy - rx * 0.75, tex.width * sc, rx * 1.9);
          ctx.drawImage(tex, cx - rx - ox * sc + tex.width * sc, cy - rx * 0.75, tex.width * sc, rx * 1.9);
          const wallShade = ctx.createLinearGradient(cx - rx, cy, cx + rx, cy);
          wallShade.addColorStop(0, 'rgba(4, 6, 12, 0.65)');
          wallShade.addColorStop(0.28, 'rgba(255, 255, 255, 0.08)');
          wallShade.addColorStop(0.7, 'rgba(0, 0, 0, 0.35)');
          wallShade.addColorStop(1, 'rgba(2, 3, 6, 0.85)');
          ctx.fillStyle = wallShade;
          ctx.fillRect(cx - rx, cy - 10, rx * 2, thick + domeH + 40);
          ctx.restore();
        } else {
          const wallG = ctx.createLinearGradient(cx - rx, cy, cx + rx, cy);
          wallG.addColorStop(0, shadeHex(color, -72));
          wallG.addColorStop(0.3, shadeHex(color, 18));
          wallG.addColorStop(0.68, shadeHex(color, -32));
          wallG.addColorStop(1, shadeHex(color, -88));
          ctx.fillStyle = wallG;
          ctx.fill();
        }

        // 2. Top cross-section annular face showing material depth & interior glow!
        ctx.beginPath();
        ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
        const faceG = ctx.createRadialGradient(cx - rx * 0.16, cy - ry * 0.16, innerRx * 0.25, cx, cy, rx);
        faceG.addColorStop(0, shadeHex(color, -24));
        faceG.addColorStop(0.58, shadeHex(color, 34));
        faceG.addColorStop(1, shadeHex(color, -18));
        ctx.fillStyle = faceG;
        ctx.fill();

        // Inner concave bowl depression revealing layered cross-section texture
        ctx.beginPath();
        ctx.ellipse(cx, cy + 2, innerRx, innerRy, 0, 0, Math.PI * 2);
        const bowlG = ctx.createRadialGradient(cx, cy - innerRy * 0.35, innerRx * 0.1, cx, cy + 2, innerRx);
        bowlG.addColorStop(0, shadeHex(color, -96));
        bowlG.addColorStop(0.65, shadeHex(color, -38));
        bowlG.addColorStop(1, shadeHex(color, 14));
        ctx.fillStyle = bowlG;
        ctx.fill();

        // Special animated phenomenon inside signature layers!
        if (planetId === 'neptune' && idx === 1) {
          // Sparkling falling diamond-rain flecks!
          motes.forEach((m) => {
            const mx = cx + Math.cos(m.a + spin * 0.5) * innerRx * m.r * 0.85;
            const my = cy + Math.sin(m.a + spin * 0.5) * innerRy * m.r * 0.85;
            const tw = 0.45 + Math.sin(spin * 4 + m.p) * 0.55;
            ctx.fillStyle = `rgba(218, 244, 255, ${(0.85 * tw).toFixed(2)})`;
            ctx.fillRect(mx, my, m.s * 1.5, m.s * 1.5);
          });
        } else if ((planetId === 'earth' && idx === 3) || (planetId === 'sun' && idx <= 2)) {
          // Convection magma / plasma cells glowing slowly
          motes.slice(0, 18).forEach((m) => {
            const mx = cx + Math.cos(m.a + spin * 0.9) * innerRx * m.r * 0.82;
            const my = cy + Math.sin(m.a + spin * 0.9) * innerRy * m.r * 0.82;
            ctx.fillStyle = `rgba(255, 224, 138, ${(0.35 + Math.sin(spin * 3 + m.p) * 0.25).toFixed(2)})`;
            ctx.beginPath();
            ctx.arc(mx, my, 2.2 + m.s * 1.4, 0, Math.PI * 2);
            ctx.fill();
          });
        } else if (planetId === 'jupiter' && idx === 2) {
          // Shimmering metallic hydrogen conductivity veins
          ctx.save();
          ctx.beginPath();
          ctx.ellipse(cx, cy + 2, innerRx, innerRy, 0, 0, Math.PI * 2);
          ctx.clip();
          ctx.strokeStyle = 'rgba(182, 214, 245, 0.35)';
          ctx.lineWidth = 1;
          for (let v = 0; v < 4; v++) {
            const rad = innerRx * (0.28 + v * 0.18);
            ctx.beginPath();
            ctx.ellipse(cx, cy + 2, rad, rad * (ry / rx), 0, spin + v, spin + v + Math.PI * 1.2);
            ctx.stroke();
          }
          ctx.restore();
        }

        // Precision rim bevel
        ctx.beginPath();
        ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
        ctx.strokeStyle = isHl ? '#e0a458' : 'rgba(241, 237, 228, 0.24)';
        ctx.lineWidth = isHl ? 2.2 : 1;
        ctx.stroke();

        // Subtle inner rim highlight
        ctx.beginPath();
        ctx.ellipse(cx, cy + 2, innerRx, innerRy, 0, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(241, 237, 228, 0.14)';
        ctx.lineWidth = 1;
        ctx.stroke();

        // Outer top curved cap ONLY on outermost shell when moderately assembled (peels open seamlessly!)
        if (isOuter && eVal < 0.55) {
          const capAlpha = Math.max(0, 1 - eVal / 0.55);
          ctx.save();
          ctx.globalAlpha *= capAlpha;
          ctx.beginPath();
          ctx.ellipse(cx, cy, rx, ry, 0, Math.PI, Math.PI * 2);
          ctx.arc(cx, cy, rx, Math.PI, Math.PI * 2, false);
          ctx.restore();
        }
      }

      // Editorial leader callout pin when separated
      if (eVal > 0.20 && (isHl || !isDim)) {
        const rightPad = planetId === 'saturn' ? 168 : 148;
        const labelX = Math.min(w - rightPad, cx + Math.max(rx + (planetId === 'saturn' ? 76 : 44), w * 0.285));
        const pinX = cx + rx * 0.96;
        if (labelX - pinX > 14) {
          ctx.beginPath();
          ctx.moveTo(pinX, cy);
          ctx.lineTo(labelX - 8, cy);
          ctx.strokeStyle = isHl ? '#e0a458' : 'rgba(241, 237, 228, 0.20)';
          ctx.lineWidth = 1;
          ctx.stroke();

          ctx.beginPath();
          ctx.arc(pinX, cy, isHl ? 3.2 : 2.2, 0, Math.PI * 2);
          ctx.fillStyle = isHl ? '#e0a458' : '#a8a298';
          ctx.fill();

          const shortMap = {
            'Atmosphere & clouds': 'Atmosphere',
            'Oceanic & continental crust': 'Crust plates',
            'Upper & lower mantle': 'Silicate mantle',
            'Liquid outer core': 'Outer core',
            'Solid inner core': 'Inner core',
            'Ammonia cloud deck': 'Cloud decks',
            'Molecular hydrogen': 'Molecular H₂',
            'Metallic hydrogen ocean': 'Metallic H₂',
            'Dilute rocky-ice core': 'Dilute core',
            'Golden haze & clouds': 'Ammonia haze',
            'Liquid molecular hydrogen': 'Liquid H₂',
            'Liquid metallic hydrogen': 'Metallic H₂',
            'Diffuse silicate-ice core': 'Silicate core',
            'Methane cloud decks': 'Methane clouds',
            'Superionic ice mantle': 'Diamond mantle',
            'Silicate & nickel-iron core': 'Rock-iron core',
            'Thin CO₂ atmosphere': 'CO₂ atmosphere',
            'Iron-oxide basalt crust': 'Basalt crust',
            'Silicate mantle': 'Silicate mantle',
            'Liquid iron-sulfur core': 'Molten core',
            'Photosphere': 'Photosphere',
            'Convective zone': 'Convective zone',
            'Radiative zone': 'Radiative zone',
            'Thermonuclear core': 'Fusion core'
          };
          const clean = shortMap[layer.name] || layer.name;
          ctx.font = '500 11px "IBM Plex Mono", monospace';
          ctx.fillStyle = isHl ? '#f1ede4' : 'rgba(241, 237, 228, 0.84)';
          ctx.textAlign = 'left';
          ctx.textBaseline = 'middle';
          ctx.fillText(clean, labelX, cy - 6);
          ctx.font = '400 10px "IBM Plex Mono", monospace';
          ctx.fillStyle = isHl ? '#e0a458' : 'rgba(168, 162, 152, 0.72)';
          ctx.fillText(layer.depth, labelX, cy + 8);
        }
      }

      ctx.restore();
    }

    function draw() {
      spin += 0.014;
      const p = planets[currentIdx];
      const layers = p.layers;
      const count = layers.length;
      const tex = getPlanetTexture(p.id);

      // Update staggered spring physics per shell (luxury mechanical precision!)
      let sum = 0;
      for (let i = 0; i < count; i++) {
        // Outer shell leads on explode; inner core leads on collapse!
        const stiffness = targetExplode > shellPos[i]
          ? (0.115 - i * 0.012)
          : (0.11 + i * 0.015);
        const damping = 0.74;
        const force = (targetExplode - shellPos[i]) * stiffness;
        shellVel[i] = (shellVel[i] + force) * damping;
        shellPos[i] = Math.max(0, Math.min(1.08, shellPos[i] + shellVel[i]));
        if (targetExplode === 0 && shellPos[i] < 0.015 && Math.abs(shellVel[i]) < 0.01) {
          shellPos[i] = 0;
          shellVel[i] = 0;
        }
        sum += shellPos[i];
      }
      globalExplode = sum / count;

      ctx.clearRect(0, 0, w, h);

      // Subtle radial backdrop glow matching planet color
      const bgGlow = ctx.createRadialGradient(w * 0.40, h * 0.50, 20, w * 0.40, h * 0.50, w * 0.45);
      const glowHue = p.id === 'earth' ? 'rgba(72, 134, 198, 0.14)'
        : p.id === 'sun' ? 'rgba(232, 148, 48, 0.18)'
        : p.id === 'neptune' ? 'rgba(54, 108, 196, 0.16)'
        : p.id === 'mars' ? 'rgba(186, 86, 52, 0.14)'
        : 'rgba(224, 164, 88, 0.12)';
      bgGlow.addColorStop(0, glowHue);
      bgGlow.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = bgGlow;
      ctx.fillRect(0, 0, w, h);

      const cx = w > 540 ? w * (p.id === 'saturn' ? 0.36 : 0.39) : w * 0.45;
      const cy = h * 0.50;
      const maxR = Math.min(w * (p.id === 'saturn' ? 0.195 : 0.235), h * (p.id === 'saturn' ? 0.25 : 0.295), p.id === 'saturn' ? 128 : 158);
      const parallaxY = mouse.inside ? mouse.ny * 0.06 : 0;
      const parallaxX = mouse.inside ? mouse.nx * 10 : 0;
      const perspective = Math.max(0.24, Math.min(0.46, 0.35 + Math.sin(spin * 0.7) * 0.015 + parallaxY));
      const activeLayer = hoveredLayer >= 0 ? hoveredLayer : lockedLayer;

      // Dashed vertical alignment axis
      ctx.save();
      ctx.setLineDash([2, 6]);
      ctx.strokeStyle = 'rgba(241, 237, 228, 0.15)';
      ctx.lineWidth = 1;
      const axisSpan = maxR * (0.95 + globalExplode * 1.15);
      ctx.beginPath();
      ctx.moveTo(cx, cy - axisSpan);
      ctx.lineTo(cx, cy + axisSpan);
      ctx.stroke();
      ctx.restore();

      layerHitRegions = [];

      if (globalExplode < 0.04) {
        // ASSEMBLED: Photorealistic rotating 3D sphere + atmosphere halo + Saturn rings!
        if (p.id === 'saturn') drawSaturnRings(cx, cy, maxR, maxR * 0.24, true, 1);
        drawTexturedSphere(cx, cy, maxR, p.id, tex, true);
        if (p.id === 'saturn') drawSaturnRings(cx, cy, maxR, maxR * 0.24, false, 1);
      } else {
        // EXPLODED: Realistic textured top/bottom hemisphere caps split apart
        // revealing sculpted glowing cutaway shells gliding cleanly between them!
        const maxSpread = h * 0.50;
        const step = count > 1 ? maxSpread / (count - 1) : 0;
        const capFade = Math.max(0.32, 0.96 - globalExplode * 0.18);
        const topE = shellPos[0];
        const topLayerY = cy - ((count - 1) / 2) * step * topE;
        const capR = maxR * 0.92 * (1 - globalExplode * 0.10);

        // Draw subtle split bottom textured hemisphere cradling the core slightly below
        const botLayerY = cy + ((count - 1) / 2) * step * shellPos[count - 1];
        ctx.save();
        ctx.globalAlpha = Math.max(0.24, 0.78 - globalExplode * 0.36);
        drawTexturedCap(cx + parallaxX * 0.4, botLayerY + 8, capR * 0.86, p.id, tex, false);
        ctx.restore();

        // Draw interior shells bottom-to-top using independent staggered spring offsets
        for (let i = count - 1; i >= 0; i--) {
          const ly = layers[i];
          const e = shellPos[i];
          const offsetNorm = (i - (count - 1) / 2);
          const layerY = cy + offsetNorm * step * e;
          const layerX = cx + parallaxX * (offsetNorm * 0.45);
          const rx = maxR * ly.radiusFrac * (0.94 + 0.06 * (1 - e));
          const ry = rx * perspective;
          const thick = Math.max(12, ly.thickness * 70 * (0.35 + 0.65 * e));
          const domeH = Math.max(10, rx * 0.24 * (1 - e * 0.35));
          const isHl = i === activeLayer;
          const isDim = activeLayer >= 0 && !isHl;

          if (p.id === 'saturn' && i === 0) {
            drawSaturnRings(layerX, layerY + 6, rx * 0.94, ry * 0.94, true, isDim ? 0.22 : 0.85);
          }

          drawCurvedShell(
            layerX,
            layerY,
            rx,
            ry,
            domeH,
            thick,
            ly.color,
            p.id,
            i === 0 ? tex : null,
            i === count - 1,
            isHl,
            isDim,
            i,
            count,
            ly,
            e
          );

          if (p.id === 'saturn' && i === 0) {
            drawSaturnRings(layerX, layerY + 6, rx * 0.94, ry * 0.94, false, isDim ? 0.22 : 0.85);
          }

          layerHitRegions.push({ idx: i, cx: layerX, cy: layerY, rx, ry });
        }

        // Draw crisp rotating textured TOP planet dome capping the atmosphere shell!
        ctx.save();
        ctx.globalAlpha = capFade;
        const capX = cx + parallaxX * (-(count - 1) / 2 * 0.45);
        drawTexturedCap(capX, topLayerY - 1, maxR * (0.94 + 0.04 * (1 - topE)), p.id, tex, true);
        ctx.restore();
      }

      // Corner technical readout
      ctx.font = '400 11px "IBM Plex Mono", monospace';
      ctx.fillStyle = 'rgba(168, 162, 152, 0.72)';
      ctx.textAlign = 'left';
      ctx.fillText(`MASS ${p.mass}`, 20, 28);
      ctx.fillText(`${layers.length} SHELLS`, 20, 44);
      ctx.textAlign = 'right';
      ctx.fillText(globalExplode > 0.05 ? 'HOVER OR CLICK SHELL' : 'CLICK PLANET TO EXPLODE', w - 20, 28);

      requestAnimationFrame(draw);
    }

    renderPlanetUI();
    syncRange();
    requestAnimationFrame(draw);
  }

  window.AphelionExploded = { init: initExplodedView };
})();
