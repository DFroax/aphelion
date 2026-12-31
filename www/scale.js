/* APHELION — Logarithmic Black Hole True-Scale Comparator
   Smoothly interpolates across 6 orders of magnitude comparing the Sun,
   Sagittarius A*, Neptune's entire Solar System orbit, M87*, Holmberg 15A,
   TON 618, and Phoenix A. */

(function () {
  function initScale() {
    const canvas = document.getElementById('scale-canvas');
    const selector = document.getElementById('scale-selector');
    const zoomInput = document.getElementById('scale-zoom');
    const fovLabel = document.getElementById('scale-fov-label');
    const infoEl = document.getElementById('scale-info');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const bodies = window.APHELION_DATA.blackholes;
    let activeId = 'ton618';

    // Logarithmic FOV in AU: min ~0.25 AU, max ~5500 AU
    const minLog = Math.log10(0.28);
    const maxLog = Math.log10(5800);
    let targetFov = 3600;
    let currentFov = 3600;
    let w = 0, h = 0, dpr = 1;

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      w = rect.width || 960;
      h = rect.height || 440;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();
    window.addEventListener('resize', resize);

    function fovToSlider(fov) {
      const l = Math.log10(Math.max(0.28, Math.min(5800, fov)));
      return Math.round(((l - minLog) / (maxLog - minLog)) * 100);
    }

    function sliderToFov(val) {
      const frac = Number(val) / 100;
      return Math.pow(10, minLog + frac * (maxLog - minLog));
    }

    function selectBody(id, silent = false) {
      activeId = id;
      const b = bodies.find((x) => x.id === id) || bodies[0];
      targetFov = Math.min(5800, Math.max(0.28, b.diameterAu * 1.65));
      zoomInput.value = fovToSlider(targetFov);
      renderUI();
      if (!silent && window.AphelionAudio) window.AphelionAudio.scaleSelect(b.diameterAu);
    }

    function renderUI() {
      selector.innerHTML = bodies.map((b) =>
        `<button class="planet-btn ${b.id === activeId ? 'active' : ''}" data-bh="${b.id}">${b.name}</button>`
      ).join('');
      selector.querySelectorAll('button').forEach((btn) => {
        btn.addEventListener('click', () => selectBody(btn.dataset.bh));
      });

      const active = bodies.find((x) => x.id === activeId);
      if (active) {
        infoEl.innerHTML = `
          <div class="scale-info-title">${active.name}</div>
          <div class="scale-info-meta">${active.massLabel} &middot; ${active.diameterLabel}</div>
        `;
      }
    }

    zoomInput.addEventListener('input', () => {
      targetFov = sliderToFov(zoomInput.value);
    });

    function draw() {
      currentFov += (targetFov - currentFov) * 0.08;
      fovLabel.textContent = currentFov >= 100
        ? `${Math.round(currentFov).toLocaleString()} AU wide`
        : `${currentFov.toFixed(1)} AU wide`;

      ctx.clearRect(0, 0, w, h);

      // Subtle architectural metric grid
      const cx = w * 0.5;
      const cy = h * 0.52;
      ctx.strokeStyle = 'rgba(241, 237, 228, 0.04)';
      ctx.lineWidth = 1;
      for (let x = cx % 64; x < w; x += 64) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
      }
      ctx.beginPath();
      ctx.moveTo(0, cy);
      ctx.lineTo(w, cy);
      ctx.stroke();

      // Pixels per AU based on canvas height & width
      const spanPx = Math.min(w * 0.84, h * 0.78);
      const pxPerAu = spanPx / currentFov;

      // Draw from largest to smallest so smaller horizons nest crisply inside!
      const sorted = [...bodies].sort((a, b) => b.diameterAu - a.diameterAu);
      const visibleForLabels = [];

      for (const b of sorted) {
        const dPx = b.diameterAu * pxPerAu;
        const rPx = dPx / 2;
        if (dPx < 1.2) continue;

        const isActive = b.id === activeId;
        const isRef = b.id === 'neptune';
        const isSun = b.id === 'sun';

        ctx.save();
        if (isSun) {
          ctx.beginPath();
          ctx.arc(cx, cy, Math.max(2, rPx), 0, Math.PI * 2);
          ctx.fillStyle = '#f5d287';
          ctx.fill();
        } else if (isRef) {
          ctx.setLineDash([4, 5]);
          ctx.strokeStyle = isActive ? '#e0a458' : 'rgba(125, 167, 196, 0.85)';
          ctx.lineWidth = isActive ? 2 : 1.3;
          ctx.beginPath();
          ctx.arc(cx, cy, rPx, 0, Math.PI * 2);
          ctx.stroke();
        } else {
          ctx.beginPath();
          ctx.arc(cx, cy, rPx, 0, Math.PI * 2);
          ctx.fillStyle = isActive ? '#020203' : 'rgba(5, 5, 6, 0.68)';
          ctx.fill();
          ctx.strokeStyle = isActive ? '#e0a458' : 'rgba(241, 237, 228, 0.30)';
          ctx.lineWidth = isActive ? 2.2 : 1;
          ctx.stroke();
        }
        ctx.restore();

        if (rPx > 6 && rPx < h * 0.56) {
          visibleForLabels.push({ b, rPx, isActive, isRef });
        }
      }

      // Draw crisp non-overlapping elbow leaders strictly OUTSIDE the largest ring
      if (visibleForLabels.length > 0) {
        const outerR = visibleForLabels[0].rPx;
        const labelColX = Math.min(w - 220, cx + outerR + 36);
        const startY = Math.max(48, cy - ((visibleForLabels.length - 1) * 28) / 2);

        visibleForLabels.forEach((item, idx) => {
          const ly = startY + idx * 30;
          const ang = -0.35 + (idx / Math.max(1, visibleForLabels.length - 1)) * 0.7;
          const tx = cx + Math.cos(ang) * item.rPx;
          const ty = cy + Math.sin(ang) * item.rPx;
          const elbowX = labelColX - 16;

          ctx.beginPath();
          ctx.moveTo(tx, ty);
          ctx.lineTo(elbowX, ly);
          ctx.lineTo(labelColX - 6, ly);
          ctx.strokeStyle = item.isActive ? '#e0a458' : (item.isRef ? 'rgba(125,167,196,0.55)' : 'rgba(241,237,228,0.18)');
          ctx.lineWidth = 1;
          ctx.stroke();

          ctx.beginPath();
          ctx.arc(tx, ty, 2.2, 0, Math.PI * 2);
          ctx.fillStyle = item.isActive ? '#e0a458' : (item.isRef ? '#7da7c4' : 'rgba(241,237,228,0.5)');
          ctx.fill();

          ctx.font = `${item.isActive ? '500' : '400'} 11px "IBM Plex Mono", monospace`;
          ctx.fillStyle = item.isActive ? '#e0a458' : (item.isRef ? '#7da7c4' : 'rgba(241, 237, 228, 0.76)');
          ctx.textAlign = 'left';
          ctx.textBaseline = 'middle';
          const tag = item.b.massLabel === 'Solar System ref.' ? '60 AU ref' : item.b.massLabel;
          ctx.fillText(`${item.b.name}  (${tag})`, labelColX, ly);
        });
      }

      // Active caption bottom left
      const active = bodies.find((x) => x.id === activeId);
      if (active) {
        ctx.font = '400 12px "Instrument Sans", sans-serif';
        ctx.fillStyle = 'rgba(241, 237, 228, 0.72)';
        ctx.textAlign = 'left';
        ctx.fillText(active.note, 24, h - 22);
      }

      requestAnimationFrame(draw);
    }

    selectBody('ton618', true);
    requestAnimationFrame(draw);
  }

  window.AphelionScale = { init: initScale };
})();
