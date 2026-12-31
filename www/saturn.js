/* APHELION — Complete Interactive 3D Saturn & ALL 293 Confirmed Moons Explorer
   Uses real JPL/IAU-sourced data in window.SATURN_MOONS_293:
   - 7 Major moons, 18 Regular moons, 39 Inuit, 19 Gallic, 210 Norse (63 named!)
   - Interactive 3D Saturn + multi-band icy rings + cast shadow
   - Toggle between Major orbits and the full 293-moon 3D orbital swarm
   - Click ANY moon (in 3D or in the searchable, filterable, sortable 293-moon roster)
     for a live rotating procedural 3D close-up render, exact size, orbital specs,
     discovery metadata, and fun fact! */

(function () {
  const RAW_MOONS = (window.SATURN_MOONS_293 || []).map((m, i) => {
    const id = m.name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    // Map real semi-major axis (117k km .. 27M km) smoothly onto logarithmic 3D visual radius!
    const distLog = Math.log10(Math.max(100000, m.distanceKm || 150000));
    const minLog = Math.log10(115000);
    const maxLog = Math.log10(28000000);
    const t = Math.max(0, Math.min(1, (distLog - minLog) / (maxLog - minLog)));
    // Regular/Major inner orbits sit neatly around rings (1.72..3.6), outer irregular swarm (3.7..5.6)!
    const orbitR = m.distanceKm < 4000000 ? (1.72 + t * 2.55) : (3.65 + (t - 0.5) * 4.1);
    const dir = m.periodDays < 0 ? -1 : 1;
    const speed = dir * (0.06 + (1 - t) * 0.72);
    const tiltRad = Math.min(0.68, (m.inclDeg || 0) * Math.PI / 180 * 0.35);
    const phase = ((i * 2.39996) % (Math.PI * 2)); // golden-angle even distribution!
    const dotSize = m.diameterKm >= 4000 ? 6.2
      : m.diameterKm >= 1000 ? 4.6
      : m.diameterKm >= 350 ? 3.8
      : m.diameterKm >= 80 ? 2.8
      : m.named ? 2.3 : 1.5;

    let shape = 'irregular';
    if (m.name === 'Pan' || m.name === 'Atlas') shape = 'saucer';
    else if (m.name === 'Hyperion') shape = 'hyperion';
    else if (m.name === 'Mimas' || m.name === 'Titan' || m.name === 'Enceladus' || m.name === 'Iapetus'
      || m.name === 'Rhea' || m.name === 'Dione' || m.name === 'Tethys' || m.name === 'Phoebe') shape = m.name.toLowerCase();
    else if (m.group === 'Major') shape = 'sphere';
    else if (m.diameterKm < 25) shape = 'rock';

    return {
      ...m,
      id,
      orbitR,
      speed,
      tiltRad,
      phase,
      dotSize,
      shape
    };
  });

  // Deterministic pseudo-noise helper for procedural textures
  function hash2(x, y, s) {
    const n = Math.sin(x * 127.1 + y * 311.7 + s * 74.7) * 43758.5453123;
    return n - Math.floor(n);
  }
  function vnoise(x, y, s) {
    const ix = Math.floor(x), iy = Math.floor(y);
    const fx = x - ix, fy = y - iy;
    const ux = fx * fx * (3 - 2 * fx), uy = fy * fy * (3 - 2 * fy);
    return hash2(ix, iy, s) + (hash2(ix + 1, iy, s) - hash2(ix, iy, s)) * ux
      + (hash2(ix, iy + 1, s) - hash2(ix, iy, s)) * uy
      + (hash2(ix, iy, s) - hash2(ix + 1, iy, s) - hash2(ix, iy + 1, s) + hash2(ix + 1, iy + 1, s)) * ux * uy;
  }
  function fbm(x, y, s, oct = 3) {
    let v = 0, a = 0.5, f = 1;
    for (let i = 0; i < oct; i++) { v += a * vnoise(x * f, y * f, s + i * 17.1); f *= 2.04; a *= 0.5; }
    return v;
  }

  let saturnTex = null;
  function getSaturnTex() {
    if (saturnTex) return saturnTex;
    const sz = 256, cv = document.createElement('canvas');
    cv.width = sz; cv.height = sz;
    const ctx = cv.getContext('2d');
    const img = ctx.createImageData(sz, sz);
    const d = img.data;
    for (let y = 0; y < sz; y++) {
      const v = y / sz;
      const absLat = Math.abs(v - 0.5) * 2;
      for (let x = 0; x < sz; x++) {
        const u = x / sz;
        const warp = (fbm(u * 5, v * 9, 12, 3) - 0.5) * 0.022;
        const band = v + warp;
        const b1 = Math.sin(band * 40) * 0.5 + 0.5;
        const b2 = Math.cos(band * 18) * 0.5 + 0.5;
        const fine = fbm(u * 14, band * 24, 33, 2) * 14;
        let r = 190 + b1 * 42 + b2 * 12 + fine;
        let g = 166 + b1 * 38 + b2 * 10 + fine * 0.8;
        let b = 122 + b1 * 28 + b2 * 8 + fine * 0.6;
        if (absLat > 0.72) {
          const p = Math.min(1, (absLat - 0.72) / 0.28);
          r = r * (1 - p * 0.35) + 92 * p * 0.35;
          g = g * (1 - p * 0.28) + 102 * p * 0.28;
          b = b * (1 - p * 0.14) + 94 * p * 0.14;
        }
        const i = (y * sz + x) * 4;
        d[i] = Math.min(255, r); d[i + 1] = Math.min(255, g); d[i + 2] = Math.min(255, b); d[i + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
    saturnTex = cv;
    return cv;
  }

  const moonTexCache = {};
  function getMoonTex(moon) {
    if (moonTexCache[moon.id]) return moonTexCache[moon.id];
    const sz = 144, cv = document.createElement('canvas');
    cv.width = sz; cv.height = sz;
    const ctx = cv.getContext('2d');
    const img = ctx.createImageData(sz, sz);
    const d = img.data;
    let seed = 0;
    for (let k = 0; k < moon.name.length; k++) seed += moon.name.charCodeAt(k) * (k + 7);

    for (let y = 0; y < sz; y++) {
      const v = y / sz;
      for (let x = 0; x < sz; x++) {
        const u = x / sz;
        const n = fbm(u * 6.5, v * 5.2, seed, 3);
        const cr = fbm(u * 15, v * 12, seed + 41, 2);
        let r = 165, g = 160, b = 154;

        if (moon.id === 'titan') {
          const haze = fbm(u * 4, v * 7, 7, 3);
          const lake = n < 0.34 ? 1 : 0;
          r = lake ? 105 : 210 + haze * 35; g = lake ? 68 : 148 + haze * 28; b = lake ? 38 : 66 + haze * 20;
        } else if (moon.id === 'iapetus') {
          const darkSide = Math.max(0, Math.min(1, (Math.sin(u * Math.PI * 2 + 0.5) + (n - 0.5) * 0.6) * 2.2 + 0.5));
          r = 46 * (1 - darkSide) + 228 * darkSide - (cr < 0.32 ? 22 : 0);
          g = 36 * (1 - darkSide) + 222 * darkSide - (cr < 0.32 ? 20 : 0);
          b = 30 * (1 - darkSide) + 214 * darkSide - (cr < 0.32 ? 18 : 0);
          const ridge = Math.exp(-Math.pow((v - 0.5) * 34, 2));
          r += ridge * 26; g += ridge * 22; b += ridge * 18;
        } else if (moon.id === 'enceladus') {
          r = 222 + n * 28; g = 232 + n * 22; b = 244 + n * 12;
          if (v > 0.72) {
            const stripe = Math.pow(Math.abs(Math.sin(u * 18 + n * 4)), 14);
            r -= stripe * 125; g -= stripe * 42; b += stripe * 28;
          }
        } else if (moon.id === 'mimas') {
          r = 186 + n * 30 - (cr < 0.34 ? 28 : 0);
          g = 184 + n * 28 - (cr < 0.34 ? 28 : 0);
          b = 180 + n * 26 - (cr < 0.34 ? 28 : 0);
          const dist = Math.hypot((u - 0.45) * 2.1, (v - 0.48) * 1.4);
          if (dist < 0.27) {
            const rim = Math.exp(-Math.pow((dist - 0.23) * 22, 2)) * 42;
            const peak = Math.exp(-Math.pow(dist * 16, 2)) * 48;
            r = r - 56 + rim + peak; g = g - 56 + rim + peak; b = b - 54 + rim + peak;
          }
        } else if (moon.id === 'dione' || moon.id === 'rhea') {
          const base = 182 + n * 34;
          const wisp = Math.pow(Math.abs(Math.sin((u + v * 0.45) * 16 + n * 5)), 16);
          r = base + wisp * 62 - (cr < 0.33 ? 28 : 0);
          g = base - 2 + wisp * 64 - (cr < 0.33 ? 28 : 0);
          b = base - 6 + wisp * 68 - (cr < 0.33 ? 28 : 0);
        } else if (moon.id === 'tethys') {
          r = 204 + n * 28; g = 202 + n * 26; b = 196 + n * 24;
          const chasma = Math.exp(-Math.pow((u - 0.52 + (v - 0.5) * 0.16) * 28, 2));
          r -= chasma * 58; g -= chasma * 56; b -= chasma * 52;
        } else if (moon.id === 'hyperion') {
          const sponge = Math.pow(fbm(u * 14, v * 14, 91, 3), 1.6);
          r = 128 + sponge * 76; g = 110 + sponge * 62; b = 90 + sponge * 50;
        } else if (moon.group === 'Inuit') {
          // Dark dusty reddish Kuiper rock
          r = 138 + n * 52 - (cr < 0.32 ? 28 : 0);
          g = 94 + n * 36 - (cr < 0.32 ? 22 : 0);
          b = 84 + n * 32 - (cr < 0.32 ? 20 : 0);
        } else if (moon.group === 'Gallic') {
          // Warm amber-brown ancient collisional fragments
          r = 152 + n * 48 - (cr < 0.32 ? 28 : 0);
          g = 116 + n * 38 - (cr < 0.32 ? 24 : 0);
          b = 82 + n * 28 - (cr < 0.32 ? 18 : 0);
        } else if (moon.group === 'Norse' || moon.id === 'phoebe') {
          // Charcoal dark retrograde rocklets
          r = 76 + n * 44 - (cr < 0.3 ? 18 : 0);
          g = 78 + n * 44 - (cr < 0.3 ? 18 : 0);
          b = 84 + n * 46 - (cr < 0.3 ? 18 : 0);
        } else {
          // Inner icy regular moons
          r = 186 + n * 42 - (cr < 0.35 ? 24 : 0);
          g = 182 + n * 38 - (cr < 0.35 ? 24 : 0);
          b = 174 + n * 34 - (cr < 0.35 ? 22 : 0);
        }

        const i = (y * sz + x) * 4;
        d[i] = Math.max(0, Math.min(255, r));
        d[i + 1] = Math.max(0, Math.min(255, g));
        d[i + 2] = Math.max(0, Math.min(255, b));
        d[i + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
    moonTexCache[moon.id] = cv;
    return cv;
  }

  function initSaturn() {
    const canvas = document.getElementById('saturn-canvas');
    const moonCanvas = document.getElementById('moon-canvas');
    const rosterEl = document.getElementById('moon-roster');
    const filterEl = document.getElementById('moon-filters');
    const searchEl = document.getElementById('moon-search');
    const sortEl = document.getElementById('moon-sort');
    const countLabel = document.getElementById('moon-roster-count');
    const zoomInput = document.getElementById('saturn-zoom');
    const btnPlay = document.getElementById('btn-saturn-play');
    const btnSwarm = document.getElementById('btn-saturn-swarm');
    const moonNameEl = document.getElementById('moon-name');
    const moonCatEl = document.getElementById('moon-cat');
    const moonSizeEl = document.getElementById('moon-size');
    const moonSizeCmpEl = document.getElementById('moon-size-cmp');
    const moonDistEl = document.getElementById('moon-dist');
    const moonPeriodEl = document.getElementById('moon-period');
    const moonYearEl = document.getElementById('moon-year');
    const moonFactEl = document.getElementById('moon-fact');
    const scaleBarMoon = document.getElementById('scale-bar-fill');
    if (!canvas || !moonCanvas || RAW_MOONS.length === 0) return;

    const ctx = canvas.getContext('2d');
    const mctx = moonCanvas.getContext('2d');

    let activeMoonId = 'titan';
    let hoveredMoonId = null;
    let playing = true;
    let showAllSwarm = true;
    let activeFilter = 'All';
    let searchQuery = '';
    let sortMode = 'dist';
    let simTime = 0;
    let zoom = Number(zoomInput?.value || 42) / 100;
    let yaw = 0.25;
    let pitch = 0.36;
    let yawVel = 0;
    let dragging = false;
    let lastPt = { x: 0, y: 0 };
    let projectedMoons = [];
    let w = 0, h = 0, mw = 0, mh = 0, dpr = 1;

    const bgStars = Array.from({ length: 140 }, () => ({
      x: Math.random(), y: Math.random(), r: 0.45 + Math.random() * 1.1, a: 0.14 + Math.random() * 0.4
    }));

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      const r1 = canvas.getBoundingClientRect();
      w = r1.width || 760; h = r1.height || 540;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const r2 = moonCanvas.getBoundingClientRect();
      mw = r2.width || 300; mh = r2.height || 210;
      moonCanvas.width = mw * dpr; moonCanvas.height = mh * dpr;
      mctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();
    window.addEventListener('resize', resize);

    function sizeComparison(km) {
      if (km >= 4800) return `${(km / 3474).toFixed(2)}× Earth’s Moon · Larger than Mercury!`;
      if (km >= 1000) return `${Math.round((km / 3474) * 100)}% the width of Earth’s Moon`;
      if (km >= 100) return `~${(km / 3474 * 100).toFixed(1)}% of Earth’s Moon`;
      if (km >= 10) return `~${km.toLocaleString()} km wide (smaller than a major metro)`;
      return `Tiny moonlet (~${km} km wide — fits inside a single town)`;
    }

    function formatPeriod(d) {
      const ad = Math.abs(d);
      const rev = d < 0 ? ' (rev)' : '';
      if (ad < 2) return `${(ad * 24).toFixed(1)} hrs${rev}`;
      if (ad >= 730) return `${(ad / 365.25).toFixed(2)} yrs${rev}`;
      return `${ad.toFixed(1)} days${rev}`;
    }

    function selectMoon(id, sound = true) {
      activeMoonId = id;
      const m = RAW_MOONS.find((x) => x.id === id) || RAW_MOONS.find((x) => x.id === 'titan') || RAW_MOONS[0];
      moonNameEl.textContent = m.roman && m.roman !== '—' ? `${m.name} (${m.roman})` : m.name;
      moonCatEl.textContent = `${m.group} group${m.subGroup && m.subGroup !== m.group ? ' · ' + m.subGroup.replace(/group\s*/i, '').trim() : ''}`;
      moonSizeEl.textContent = `${m.diameterKm.toLocaleString()} km wide`;
      moonSizeCmpEl.textContent = sizeComparison(m.diameterKm);
      moonDistEl.textContent = `${m.distanceKm.toLocaleString()} km`;
      moonPeriodEl.textContent = formatPeriod(m.periodDays);
      moonYearEl.textContent = `${m.discovered}${m.discoverer ? ' · ' + m.discoverer : ''}`;
      moonFactEl.textContent = m.fact;
      if (scaleBarMoon) {
        // Log scale bar so tiny 2 km moonlets still visibly register vs Titan (5,149 km)
        const pct = Math.max(4, Math.min(100, (Math.log10(Math.max(0.3, m.diameterKm) + 0.7) / Math.log10(5150)) * 100));
        scaleBarMoon.style.width = `${pct}%`;
      }
      rosterEl.querySelectorAll('.moon-chip').forEach((b) => {
        b.classList.toggle('active', b.dataset.mid === activeMoonId);
      });
      if (sound && window.AphelionAudio) {
        window.AphelionAudio.starChime(m.diameterKm > 1000 ? 1.2 : 2.8, m.color);
      }
    }

    function getFilteredList() {
      const q = searchQuery.trim().toLowerCase();
      let list = RAW_MOONS.filter((m) => {
        if (activeFilter === 'Named' && !m.named) return false;
        if (activeFilter !== 'All' && activeFilter !== 'Named' && m.group !== activeFilter) return false;
        if (q) {
          return m.name.toLowerCase().includes(q)
            || m.group.toLowerCase().includes(q)
            || (m.subGroup || '').toLowerCase().includes(q)
            || (m.discovered || '').includes(q)
            || (m.discoverer || '').toLowerCase().includes(q);
        }
        return true;
      });
      list = [...list];
      if (sortMode === 'largest') list.sort((a, b) => b.diameterKm - a.diameterKm);
      else if (sortMode === 'smallest') list.sort((a, b) => a.diameterKm - b.diameterKm);
      else if (sortMode === 'name') list.sort((a, b) => a.name.localeCompare(b.name));
      else if (sortMode === 'newest') list.sort((a, b) => (parseInt(b.discovered, 10) || 0) - (parseInt(a.discovered, 10) || 0));
      else list.sort((a, b) => a.distanceKm - b.distanceKm);
      return list;
    }

    function renderFilters() {
      if (!filterEl) return;
      const defs = [
        { k: 'All', lbl: `All (${RAW_MOONS.length})` },
        { k: 'Major', lbl: `Major (${RAW_MOONS.filter(m => m.group === 'Major').length})` },
        { k: 'Regular', lbl: `Regular (${RAW_MOONS.filter(m => m.group === 'Regular').length})` },
        { k: 'Named', lbl: `Named (${RAW_MOONS.filter(m => m.named).length})` },
        { k: 'Inuit', lbl: `Inuit (${RAW_MOONS.filter(m => m.group === 'Inuit').length})` },
        { k: 'Gallic', lbl: `Gallic (${RAW_MOONS.filter(m => m.group === 'Gallic').length})` },
        { k: 'Norse', lbl: `Norse (${RAW_MOONS.filter(m => m.group === 'Norse').length})` }
      ];
      filterEl.innerHTML = defs.map((d) =>
        `<button class="planet-btn ${activeFilter === d.k ? 'active' : ''}" data-mf="${d.k}">${d.lbl}</button>`
      ).join('');
      filterEl.querySelectorAll('button').forEach((btn) => {
        btn.addEventListener('click', () => {
          activeFilter = btn.dataset.mf;
          renderFilters();
          renderRoster();
          if (window.AphelionAudio) window.AphelionAudio.tick();
        });
      });
    }

    function renderRoster() {
      const list = getFilteredList();
      if (countLabel) countLabel.textContent = `Showing ${list.length} of ${RAW_MOONS.length} confirmed moons`;
      rosterEl.innerHTML = list.map((m) => `
        <button class="moon-chip ${m.id === activeMoonId ? 'active' : ''}" data-mid="${m.id}" title="${m.name} — ${m.group} (${m.diameterKm} km)">
          <span class="moon-chip-dot" style="background:${m.color};"></span>
          <span class="moon-chip-name">${m.name}</span>
          <span class="moon-chip-km">${m.diameterKm} km</span>
        </button>
      `).join('');
      rosterEl.querySelectorAll('.moon-chip').forEach((btn) => {
        btn.addEventListener('mouseenter', () => {
          hoveredMoonId = btn.dataset.mid;
          if (window.AphelionAudio) window.AphelionAudio.hover(1.1);
        });
        btn.addEventListener('mouseleave', () => { hoveredMoonId = null; });
        btn.addEventListener('click', () => selectMoon(btn.dataset.mid, true));
      });
    }

    if (searchEl) searchEl.addEventListener('input', () => { searchQuery = searchEl.value; renderRoster(); });
    if (sortEl) sortEl.addEventListener('change', () => { sortMode = sortEl.value; renderRoster(); });
    if (zoomInput) zoomInput.addEventListener('input', () => { zoom = Number(zoomInput.value) / 100; });
    if (btnPlay) {
      btnPlay.addEventListener('click', () => {
        playing = !playing;
        btnPlay.textContent = playing ? 'Pause orbits' : 'Play orbits';
        btnPlay.classList.toggle('active', !playing);
        if (window.AphelionAudio) window.AphelionAudio.tick();
      });
    }
    if (btnSwarm) {
      btnSwarm.addEventListener('click', () => {
        showAllSwarm = !showAllSwarm;
        btnSwarm.textContent = showAllSwarm ? 'All 293 in 3D' : 'Major moons only';
        btnSwarm.classList.toggle('active', showAllSwarm);
        if (window.AphelionAudio) window.AphelionAudio.tick();
      });
    }

    let pointerDownPt = { x: 0, y: 0 };
    canvas.addEventListener('pointerdown', (e) => {
      dragging = true;
      lastPt = { x: e.clientX, y: e.clientY };
      pointerDownPt = { x: e.clientX, y: e.clientY };
    });
    window.addEventListener('pointerup', (e) => {
      if (!dragging) return;
      dragging = false;
      const moved = Math.hypot(e.clientX - pointerDownPt.x, e.clientY - pointerDownPt.y);
      if (moved < 6 && hoveredMoonId) selectMoon(hoveredMoonId, true);
    });
    canvas.addEventListener('pointermove', (e) => {
      const r = canvas.getBoundingClientRect();
      const mx = e.clientX - r.left, my = e.clientY - r.top;
      if (dragging) {
        const dx = e.clientX - lastPt.x, dy = e.clientY - lastPt.y;
        yaw += dx * 0.008; yawVel = dx * 0.006;
        pitch = Math.max(-0.62, Math.min(0.95, pitch + dy * 0.006));
        lastPt = { x: e.clientX, y: e.clientY };
        return;
      }
      let best = null, bestD = 14;
      for (const pm of projectedMoons) {
        const d = Math.hypot(mx - pm.sx, my - pm.sy);
        if (d < bestD) { bestD = d; best = pm.moon.id; }
      }
      hoveredMoonId = best;
      canvas.style.cursor = best ? 'pointer' : 'grab';
    });
    canvas.addEventListener('wheel', (e) => {
      if (!e.ctrlKey && e.target === canvas) {
        e.preventDefault();
        zoom = Math.max(0.05, Math.min(1, zoom - Math.sign(e.deltaY) * 0.06));
        if (zoomInput) zoomInput.value = Math.round(zoom * 100);
      }
    }, { passive: false });

    function drawRings(cx, cy, r, ryScale, backHalf) {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(-0.23);
      const startA = backHalf ? Math.PI : 0;
      const endA = backHalf ? Math.PI * 2 : Math.PI;
      const bands = [
        { s: 1.26, w: r * 0.14, col: 'rgba(138, 122, 98, 0.28)' },
        { s: 1.50, w: r * 0.28, col: 'rgba(222, 204, 162, 0.84)' },
        { s: 1.69, w: r * 0.05, col: 'rgba(7, 7, 10, 0.85)' },
        { s: 1.88, w: r * 0.22, col: 'rgba(196, 178, 140, 0.64)' },
        { s: 1.98, w: r * 0.018, col: 'rgba(7, 7, 10, 0.78)' },
        { s: 2.09, w: r * 0.025, col: 'rgba(218, 204, 174, 0.56)' }
      ];
      bands.forEach((b) => {
        ctx.beginPath();
        ctx.ellipse(0, 0, r * b.s, r * b.s * ryScale, 0, startA, endA);
        ctx.strokeStyle = b.col;
        ctx.lineWidth = b.w;
        ctx.stroke();
      });
      if (backHalf) {
        const sg = ctx.createLinearGradient(0, -r * ryScale, r * 1.6, -r * ryScale * 0.25);
        sg.addColorStop(0, 'rgba(3, 3, 6, 0.86)');
        sg.addColorStop(0.55, 'rgba(3, 3, 6, 0.62)');
        sg.addColorStop(1, 'rgba(3, 3, 6, 0)');
        ctx.fillStyle = sg;
        ctx.beginPath();
        ctx.ellipse(r * 0.42, -r * ryScale * 0.82, r * 1.05, r * ryScale * 0.92, -0.05, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    function renderMoonCloseup() {
      const m = RAW_MOONS.find((x) => x.id === activeMoonId) || RAW_MOONS[0];
      const tex = getMoonTex(m);
      mctx.clearRect(0, 0, mw, mh);

      const bg = mctx.createRadialGradient(mw * 0.5, mh * 0.5, 10, mw * 0.5, mh * 0.5, mw * 0.6);
      bg.addColorStop(0, m.id === 'titan' ? 'rgba(224, 152, 62, 0.24)'
        : m.id === 'enceladus' ? 'rgba(130, 188, 240, 0.18)'
        : m.group === 'Inuit' ? 'rgba(218, 128, 114, 0.16)'
        : m.group === 'Gallic' ? 'rgba(224, 168, 98, 0.16)'
        : 'rgba(241, 237, 228, 0.08)');
      bg.addColorStop(1, 'rgba(7, 7, 8, 0)');
      mctx.fillStyle = bg;
      mctx.fillRect(0, 0, mw, mh);

      const cx = mw * 0.5, cy = mh * 0.5;
      const baseR = Math.min(mw, mh) * 0.34;
      const t = simTime;

      if (m.id === 'enceladus') {
        for (let j = 0; j < 26; j++) {
          const p = (t * 0.9 + j * 0.19) % 1;
          const ang = Math.PI * 0.5 + (Math.sin(j * 3.7) * 0.34);
          mctx.fillStyle = `rgba(218, 242, 255, ${(1 - p) * 0.72})`;
          mctx.beginPath();
          mctx.arc(cx + Math.cos(ang) * (baseR * 0.9 + p * 46), cy + Math.sin(ang) * (baseR * 0.92 + p * 42), 1.2 + p * 2.2, 0, Math.PI * 2);
          mctx.fill();
        }
      }

      mctx.save();
      mctx.translate(cx, cy);
      if (m.shape === 'hyperion') mctx.rotate(Math.sin(t * 0.75) * 0.65);
      else if (m.shape === 'irregular' || m.shape === 'rock') mctx.rotate(Math.sin(t * 0.35 + m.phase) * 0.25);

      mctx.beginPath();
      if (m.shape === 'saucer') {
        mctx.ellipse(0, 0, baseR * 1.18, baseR * 0.36, 0, 0, Math.PI * 2);
        mctx.ellipse(0, 0, baseR * 0.72, baseR * 0.66, 0, 0, Math.PI * 2);
      } else if (m.shape === 'hyperion' || m.shape === 'rock') {
        const lobes = m.shape === 'hyperion' ? 3 : (2 + (m.name.length % 3));
        for (let a = 0; a <= Math.PI * 2 + 0.05; a += 0.16) {
          const rad = baseR * (0.84 + Math.sin(a * lobes + m.phase) * 0.13 + Math.cos(a * 5) * 0.07);
          const px = Math.cos(a) * rad * 1.1;
          const py = Math.sin(a) * rad * 0.82;
          if (a === 0) mctx.moveTo(px, py); else mctx.lineTo(px, py);
        }
      } else if (m.shape === 'irregular') {
        mctx.ellipse(0, 0, baseR * 1.12, baseR * 0.76, 0, 0, Math.PI * 2);
      } else {
        mctx.arc(0, 0, baseR, 0, Math.PI * 2);
      }
      mctx.closePath();

      mctx.save();
      mctx.clip();
      const ox = ((t * 24) % tex.width);
      const drawW = baseR * 2.4, drawH = baseR * 2.2;
      const sx = -baseR * 1.2 - (ox / tex.width) * drawW;
      mctx.drawImage(tex, sx, -baseR * 1.1, drawW, drawH);
      mctx.drawImage(tex, sx + drawW, -baseR * 1.1, drawW, drawH);
      const lightG = mctx.createRadialGradient(-baseR * 0.38, -baseR * 0.36, baseR * 0.05, 0, 0, baseR * 1.25);
      lightG.addColorStop(0, 'rgba(255, 248, 228, 0.22)');
      lightG.addColorStop(0.5, 'rgba(0,0,0,0)');
      lightG.addColorStop(0.76, 'rgba(3,4,8,0.52)');
      lightG.addColorStop(1, 'rgba(2,2,4,0.92)');
      mctx.fillStyle = lightG;
      mctx.fillRect(-baseR * 1.4, -baseR * 1.4, baseR * 2.8, baseR * 2.8);
      mctx.restore();

      if (m.id === 'titan') {
        mctx.strokeStyle = 'rgba(232, 168, 82, 0.65)'; mctx.lineWidth = 4;
        mctx.beginPath(); mctx.arc(0, 0, baseR + 2, 0, Math.PI * 2); mctx.stroke();
      } else {
        mctx.strokeStyle = 'rgba(241, 237, 228, 0.16)'; mctx.lineWidth = 1; mctx.stroke();
      }
      mctx.restore();

      mctx.font = '400 10px "IBM Plex Mono", monospace';
      mctx.fillStyle = 'rgba(168, 162, 152, 0.7)';
      mctx.textAlign = 'left';
      mctx.fillText(`3D RENDER · ${m.diameterKm.toLocaleString()} KM · ${m.group.toUpperCase()}`, 12, mh - 12);
    }

    function render() {
      if (playing) simTime += 0.014;
      if (!dragging) { yaw += yawVel; yawVel *= 0.94; }

      ctx.clearRect(0, 0, w, h);
      for (const s of bgStars) {
        ctx.fillStyle = `rgba(241, 237, 228, ${s.a.toFixed(2)})`;
        ctx.fillRect(s.x * w, s.y * h, s.r, s.r);
      }

      const cx = w * 0.5, cy = h * 0.5;
      const saturnR = (Math.min(w, h) * 0.125) * (0.55 + zoom * 0.85);
      const ryScale = Math.max(0.14, Math.sin(pitch) * 0.72);

      // Decide which moons render in 3D canvas
      const list3d = showAllSwarm
        ? RAW_MOONS
        : RAW_MOONS.filter((m) => m.group === 'Major' || m.id === activeMoonId || m.name === 'Enceladus' || m.name === 'Hyperion' || m.name === 'Phoebe');

      projectedMoons = list3d.map((m) => {
        const ang = m.phase + simTime * m.speed * 0.42 + yaw;
        const rOrbit = saturnR * m.orbitR;
        const lx = Math.cos(ang) * rOrbit;
        const lz = Math.sin(ang) * rOrbit;
        const ly = Math.sin(ang + 0.5) * rOrbit * m.tiltRad;
        const tilt = -0.23;
        const yTilted = ly * Math.cos(pitch) + lz * Math.sin(pitch);
        const rx = lx * Math.cos(tilt) - yTilted * Math.sin(tilt);
        const ry = lx * Math.sin(tilt) + yTilted * Math.cos(tilt);
        return { moon: m, sx: cx + rx, sy: cy + ry, depth: Math.sin(ang) };
      });

      // Highlight active & major orbit rings cleanly
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(-0.23);
      RAW_MOONS.forEach((m) => {
        const isHl = m.id === activeMoonId || m.id === hoveredMoonId;
        if (!isHl && m.group !== 'Major') return;
        const rO = saturnR * m.orbitR;
        ctx.strokeStyle = isHl ? 'rgba(224, 164, 88, 0.58)' : 'rgba(241, 237, 228, 0.08)';
        ctx.lineWidth = isHl ? 1.4 : 0.8;
        ctx.beginPath();
        ctx.ellipse(0, 0, rO, rO * ryScale, 0, 0, Math.PI * 2);
        ctx.stroke();
      });
      ctx.restore();

      projectedMoons.filter((p) => p.depth < 0).forEach(drawMoonNode);
      drawRings(cx, cy, saturnR, ryScale, true);

      const tex = getSaturnTex();
      ctx.save();
      ctx.beginPath(); ctx.arc(cx, cy, saturnR, 0, Math.PI * 2); ctx.clip();
      const ox = ((simTime * 22) % tex.width);
      const sc = (saturnR * 2) / tex.height;
      const dw = tex.width * sc;
      ctx.drawImage(tex, cx - saturnR - ox * sc, cy - saturnR, dw, saturnR * 2);
      ctx.drawImage(tex, cx - saturnR - ox * sc + dw, cy - saturnR, dw, saturnR * 2);
      const sg = ctx.createRadialGradient(cx - saturnR * 0.36, cy - saturnR * 0.36, saturnR * 0.05, cx, cy, saturnR * 1.15);
      sg.addColorStop(0, 'rgba(255, 245, 220, 0.20)');
      sg.addColorStop(0.5, 'rgba(0,0,0,0)');
      sg.addColorStop(0.76, 'rgba(4,4,8,0.52)');
      sg.addColorStop(1, 'rgba(2,2,4,0.92)');
      ctx.fillStyle = sg; ctx.fillRect(cx - saturnR, cy - saturnR, saturnR * 2, saturnR * 2);
      ctx.restore();

      drawRings(cx, cy, saturnR, ryScale, false);
      projectedMoons.filter((p) => p.depth >= 0).forEach(drawMoonNode);

      // Legend bottom-left
      ctx.font = '400 10px "IBM Plex Mono", monospace';
      ctx.textAlign = 'left';
      const legend = [
        ['Major (7)', '#dcd8d0'],
        ['Regular (18)', '#c9c4ba'],
        ['Inuit (39)', '#e49a8c'],
        ['Gallic (19)', '#e0b378'],
        ['Norse rev (210)', '#8e96a3']
      ];
      let lx = 20;
      legend.forEach(([lbl, col]) => {
        ctx.fillStyle = col;
        ctx.fillRect(lx, h - 22, 6, 6);
        ctx.fillStyle = 'rgba(168, 162, 152, 0.78)';
        ctx.fillText(lbl, lx + 11, h - 15);
        lx += ctx.measureText(lbl).width + 26;
      });

      ctx.fillStyle = 'rgba(168, 162, 152, 0.68)';
      ctx.fillText('DRAG TO ORBIT · SCROLL TO ZOOM · CLICK ANY MOON', 20, 26);
      ctx.textAlign = 'right';
      ctx.fillText(`${RAW_MOONS.length} CONFIRMED MOONS`, w - 20, 26);

      renderMoonCloseup();
      requestAnimationFrame(render);
    }

    function drawMoonNode(p) {
      const m = p.moon;
      const isAct = m.id === activeMoonId;
      const isHov = m.id === hoveredMoonId;
      const matchFilter = activeFilter === 'All'
        || (activeFilter === 'Named' && m.named)
        || m.group === activeFilter;

      const r = m.dotSize * (0.8 + zoom * 0.35);
      ctx.save();
      if (!matchFilter && !isAct && !isHov) ctx.globalAlpha = 0.14;
      else if (!m.named && !isAct && !isHov) ctx.globalAlpha = 0.56;

      if (isAct || isHov) {
        ctx.strokeStyle = isAct ? '#e0a458' : 'rgba(241, 237, 228, 0.65)';
        ctx.lineWidth = 1.3;
        ctx.beginPath(); ctx.arc(p.sx, p.sy, r + 6, 0, Math.PI * 2); ctx.stroke();
      }
      ctx.fillStyle = m.color;
      ctx.beginPath(); ctx.arc(p.sx, p.sy, r, 0, Math.PI * 2); ctx.fill();

      if (isAct || isHov || m.group === 'Major') {
        ctx.font = `${isAct ? '500' : '400'} 10px "IBM Plex Mono", monospace`;
        ctx.fillStyle = isAct ? '#e0a458' : (isHov ? '#f1ede4' : 'rgba(241, 237, 228, 0.72)');
        ctx.textAlign = 'left';
        ctx.fillText(m.name, p.sx + r + 7, p.sy + 3);
      }
      ctx.restore();
    }

    renderFilters();
    renderRoster();
    selectMoon('titan', false);
    requestAnimationFrame(render);
  }

  window.AphelionSaturn = { init: initSaturn, moons: RAW_MOONS };
})();
