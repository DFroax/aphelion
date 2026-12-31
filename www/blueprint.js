/* APHELION — Blueprint Reveal Optical Lens
   Two synchronized render passes:
   1. Base astronomical plate (warm editorial rendering)
   2. Clipped circular lens showing crisp cyan-slate CAD engineering schematics,
      equations, vectors, horizons, and Penrose causality diagrams. */

(function () {
  function initBlueprint() {
    const canvas = document.getElementById('blueprint-canvas');
    const tabsEl = document.getElementById('blueprint-tabs');
    const lensSlider = document.getElementById('lens-size');
    const captionEl = document.getElementById('bp-caption');
    const coordsEl = document.getElementById('bp-coords');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const plates = window.APHELION_DATA.blueprints;
    let activePlate = plates[0].id;
    let lensRadius = Number(lensSlider.value) || 148;
    let w = 0, h = 0, dpr = 1;
    let t = 0;

    // Smoothly lerped lens position
    const target = { x: 0.56, y: 0.48, inside: false };
    const lens = { x: 0, y: 0 };

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      w = rect.width || 900;
      h = rect.height || 520;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (lens.x === 0) {
        lens.x = w * 0.56;
        lens.y = h * 0.48;
      }
    }
    resize();
    window.addEventListener('resize', resize);

    function renderTabs() {
      tabsEl.innerHTML = plates.map((pl) =>
        `<button class="planet-btn ${pl.id === activePlate ? 'active' : ''}" data-bp="${pl.id}">${pl.label}</button>`
      ).join('');
      tabsEl.querySelectorAll('button').forEach((btn) => {
        btn.addEventListener('mouseenter', () => {
          if (window.AphelionAudio) window.AphelionAudio.hover(1.18);
        });
        btn.addEventListener('click', () => {
          activePlate = btn.dataset.bp;
          renderTabs();
          const meta = plates.find((p) => p.id === activePlate);
          if (meta) captionEl.textContent = meta.caption;
          if (window.AphelionAudio) window.AphelionAudio.blueprintPlate();
        });
      });
      const meta = plates.find((p) => p.id === activePlate);
      if (meta) captionEl.textContent = meta.caption;
    }

    lensSlider.addEventListener('input', () => {
      lensRadius = Number(lensSlider.value);
    });

    canvas.addEventListener('pointermove', (e) => {
      const r = canvas.getBoundingClientRect();
      target.x = (e.clientX - r.left) / w;
      target.y = (e.clientY - r.top) / h;
      target.inside = true;
    });
    canvas.addEventListener('pointerleave', () => {
      target.inside = false;
    });

    function drawGrid(bgColor, lineColor, step) {
      ctx.fillStyle = bgColor;
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = lineColor;
      ctx.lineWidth = 1;
      for (let x = 0; x < w; x += step) {
        ctx.beginPath();
        ctx.moveTo(x + 0.5, 0);
        ctx.lineTo(x + 0.5, h);
        ctx.stroke();
      }
      for (let y = 0; y < h; y += step) {
        ctx.beginPath();
        ctx.moveTo(0, y + 0.5);
        ctx.lineTo(w, y + 0.5);
        ctx.stroke();
      }
    }

    // ---- VISUAL (WARM) LAYER ----
    function drawVisual(cx, cy) {
      ctx.fillStyle = '#090a0c';
      ctx.fillRect(0, 0, w, h);

      // Subtle background dust stars
      for (let i = 0; i < 90; i++) {
        const sx = ((i * 197.3) % w);
        const sy = ((i * 113.7) % h);
        ctx.fillStyle = 'rgba(241, 237, 228, 0.28)';
        ctx.fillRect(sx, sy, 1.2, 1.2);
      }

      if (activePlate === 'bh') {
        // Warm accretion disk + black shadow
        const gOuter = ctx.createRadialGradient(cx, cy, 48, cx, cy, 240);
        gOuter.addColorStop(0, 'rgba(255, 222, 158, 0.45)');
        gOuter.addColorStop(0.45, 'rgba(224, 146, 62, 0.16)');
        gOuter.addColorStop(1, 'rgba(7, 7, 8, 0)');
        ctx.fillStyle = gOuter;
        ctx.beginPath();
        ctx.arc(cx, cy, 240, 0, Math.PI * 2);
        ctx.fill();

        // Back disk
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(-0.14);
        ctx.strokeStyle = 'rgba(224, 164, 88, 0.85)';
        ctx.lineWidth = 22;
        ctx.beginPath();
        ctx.ellipse(0, 0, 215, 42, 0, Math.PI, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = 'rgba(255, 238, 196, 0.55)';
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.ellipse(0, 0, 175, 34, 0, Math.PI, Math.PI * 2);
        ctx.stroke();
        ctx.restore();

        // Lensed ring
        ctx.beginPath();
        ctx.arc(cx, cy, 92, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(248, 214, 145, 0.72)';
        ctx.lineWidth = 10;
        ctx.stroke();

        // Shadow
        ctx.beginPath();
        ctx.arc(cx, cy, 86, 0, Math.PI * 2);
        ctx.fillStyle = '#030304';
        ctx.fill();

        // Front disk arc
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(-0.14);
        ctx.strokeStyle = 'rgba(255, 224, 162, 0.92)';
        ctx.lineWidth = 18;
        ctx.beginPath();
        ctx.ellipse(0, 0, 215, 42, 0, 0, Math.PI);
        ctx.stroke();
        ctx.restore();
      } else if (activePlate === 'saturn') {
        // Back rings
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(-0.22);
        ctx.strokeStyle = 'rgba(214, 190, 146, 0.5)';
        ctx.lineWidth = 42;
        ctx.beginPath();
        ctx.ellipse(0, 0, 220, 56, 0, Math.PI, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#090a0c';
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.ellipse(0, 0, 202, 51, 0, Math.PI, Math.PI * 2);
        ctx.stroke();
        ctx.restore();

        // Planet sphere
        const g = ctx.createRadialGradient(cx - 32, cy - 36, 12, cx, cy, 98);
        g.addColorStop(0, '#ebd8ad');
        g.addColorStop(0.55, '#b89b6a');
        g.addColorStop(1, '#362d20');
        ctx.beginPath();
        ctx.arc(cx, cy, 96, 0, Math.PI * 2);
        ctx.fillStyle = g;
        ctx.fill();

        // Subtle cloud bands
        ctx.save();
        ctx.beginPath();
        ctx.arc(cx, cy, 96, 0, Math.PI * 2);
        ctx.clip();
        for (let b = -80; b <= 80; b += 18) {
          ctx.fillStyle = b % 36 === 0 ? 'rgba(70, 52, 28, 0.22)' : 'rgba(255, 240, 200, 0.1)';
          ctx.fillRect(cx - 100, cy + b, 200, 8);
        }
        ctx.restore();

        // Front rings
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(-0.22);
        ctx.strokeStyle = 'rgba(224, 200, 152, 0.85)';
        ctx.lineWidth = 42;
        ctx.beginPath();
        ctx.ellipse(0, 0, 220, 56, 0, 0, Math.PI);
        ctx.stroke();
        ctx.strokeStyle = '#090a0c';
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.ellipse(0, 0, 202, 51, 0, 0, Math.PI);
        ctx.stroke();
        ctx.restore();
      } else if (activePlate === 'whitehole') {
        // Radiant burst visualization
        const g = ctx.createRadialGradient(cx, cy, 10, cx, cy, 220);
        g.addColorStop(0, 'rgba(255, 250, 232, 0.96)');
        g.addColorStop(0.28, 'rgba(224, 164, 88, 0.45)');
        g.addColorStop(0.65, 'rgba(224, 164, 88, 0.08)');
        g.addColorStop(1, 'rgba(9, 10, 12, 0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(cx, cy, 220, 0, Math.PI * 2);
        ctx.fill();

        // Subtle twin cones
        for (const dir of [-1, 1]) {
          const cg = ctx.createLinearGradient(cx, cy, cx, cy + dir * 210);
          cg.addColorStop(0, 'rgba(255, 244, 210, 0.52)');
          cg.addColorStop(1, 'rgba(224, 164, 88, 0)');
          ctx.fillStyle = cg;
          ctx.beginPath();
          ctx.moveTo(cx - 18, cy);
          ctx.lineTo(cx + 18, cy);
          ctx.lineTo(cx + 95, cy + dir * 210);
          ctx.lineTo(cx - 95, cy + dir * 210);
          ctx.closePath();
          ctx.fill();
        }
        ctx.beginPath();
        ctx.arc(cx, cy, 46, 0, Math.PI * 2);
        ctx.fillStyle = '#fff9eb';
        ctx.fill();
      } else if (activePlate === 'pulsar') {
        // Rotating beam & glowing neutron star
        const angle = Math.sin(t * 0.9) * 0.42 - 0.35;
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(angle);
        for (const dir of [-1, 1]) {
          const bg = ctx.createLinearGradient(0, 0, 0, dir * 240);
          bg.addColorStop(0, 'rgba(241, 237, 228, 0.85)');
          bg.addColorStop(0.4, 'rgba(224, 164, 88, 0.25)');
          bg.addColorStop(1, 'rgba(224, 164, 88, 0)');
          ctx.fillStyle = bg;
          ctx.beginPath();
          ctx.moveTo(-6, 0);
          ctx.lineTo(6, 0);
          ctx.lineTo(36, dir * 240);
          ctx.lineTo(-36, dir * 240);
          ctx.closePath();
          ctx.fill();
        }
        ctx.restore();

        // Subtle warm star core
        const g = ctx.createRadialGradient(cx, cy, 2, cx, cy, 62);
        g.addColorStop(0, '#ffffff');
        g.addColorStop(0.35, 'rgba(224, 164, 88, 0.65)');
        g.addColorStop(1, 'rgba(9, 10, 12, 0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(cx, cy, 62, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // ---- BLUEPRINT SCHEMATIC (CYAN-SLATE CAD) LAYER ----
    function drawSchematic(cx, cy) {
      drawGrid('#07121c', 'rgba(125, 167, 196, 0.08)', 28);
      ctx.strokeStyle = '#7da7c4';
      ctx.fillStyle = '#b9d6eb';
      ctx.font = '400 11px "IBM Plex Mono", monospace';
      ctx.textAlign = 'left';

      // Global crosshairs
      ctx.save();
      ctx.setLineDash([4, 6]);
      ctx.strokeStyle = 'rgba(125, 167, 196, 0.28)';
      ctx.beginPath();
      ctx.moveTo(0, cy);
      ctx.lineTo(w, cy);
      ctx.moveTo(cx, 0);
      ctx.lineTo(cx, h);
      ctx.stroke();
      ctx.restore();

      if (activePlate === 'bh') {
        // Concentric gravitational shells
        const rings = [
          { r: 86, label: 'EVENT HORIZON  1.0 Rs', dash: [] },
          { r: 129, label: 'PHOTON SPHERE  1.5 Rs', dash: [6, 4] },
          { r: 215, label: 'ISCO ORBIT     3.0 Rs', dash: [2, 5] }
        ];
        rings.forEach((rg, i) => {
          ctx.save();
          ctx.setLineDash(rg.dash);
          ctx.strokeStyle = i === 0 ? '#9dc7e6' : 'rgba(125, 167, 196, 0.62)';
          ctx.lineWidth = i === 0 ? 1.8 : 1.1;
          ctx.beginPath();
          ctx.arc(cx, cy, rg.r, 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();

          // Callout tick
          const ang = -0.68 + i * 0.42;
          const x1 = cx + Math.cos(ang) * rg.r;
          const y1 = cy + Math.sin(ang) * rg.r;
          const lx = cx + rg.r + 36;
          const ly = y1 - 12;
          ctx.beginPath();
          ctx.moveTo(x1, y1);
          ctx.lineTo(lx - 6, ly);
          ctx.lineTo(lx + 120, ly);
          ctx.strokeStyle = 'rgba(125, 167, 196, 0.5)';
          ctx.stroke();
          ctx.fillText(rg.label, lx, ly - 6);
        });

        // Formula block
        ctx.fillText('Rs = 2GM / c²', 32, 42);
        ctx.fillText('v_esc(Rs) = c', 32, 60);
        ctx.fillText('SINGULARITY r → 0', cx - 54, cy + 16);
      } else if (activePlate === 'saturn') {
        // Architectural ring plane geometry
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(-0.22);
        [132, 178, 202, 222, 260].forEach((rx, idx) => {
          ctx.strokeStyle = idx === 2 ? '#c4e0f5' : 'rgba(125, 167, 196, 0.58)';
          ctx.lineWidth = idx === 2 ? 1.6 : 1;
          ctx.beginPath();
          ctx.ellipse(0, 0, rx, rx * 0.255, 0, 0, Math.PI * 2);
          ctx.stroke();
        });
        ctx.restore();

        ctx.beginPath();
        ctx.arc(cx, cy, 96, 0, Math.PI * 2);
        ctx.strokeStyle = '#9dc7e6';
        ctx.lineWidth = 1.6;
        ctx.stroke();
        ctx.fillText('ROCHE LIMIT ≈ 140,000 km', cx + 115, cy - 92);
        ctx.fillText('CASSINI GAP (2:1 RESONANCE)', cx + 148, cy + 72);
        ctx.fillText('THICKNESS ~10–30 m', 32, 42);
        ctx.fillText('AXIS TILT 26.7°', 32, 60);
      } else if (activePlate === 'whitehole') {
        // Classic Penrose-Carter diamond spacetime diagram!
        const s = Math.min(w, h) * 0.30;
        ctx.strokeStyle = '#9dc7e6';
        ctx.lineWidth = 1.5;

        // Regions I (our universe) & III (parallel)
        const drawDiamond = (ox, oy, label) => {
          ctx.beginPath();
          ctx.moveTo(ox, oy - s);
          ctx.lineTo(ox + s, oy);
          ctx.lineTo(ox, oy + s);
          ctx.lineTo(ox - s, oy);
          ctx.closePath();
          ctx.stroke();
          ctx.fillText(label, ox - 28, oy + 4);
        };
        drawDiamond(cx - s, cy, 'REGION III');
        drawDiamond(cx + s, cy, 'REGION I');

        // Jagged singularities top (BH) and bottom (WH)
        const drawJagged = (x1, x2, y, text) => {
          ctx.beginPath();
          const steps = 18;
          for (let i = 0; i <= steps; i++) {
            const x = x1 + ((x2 - x1) * i) / steps;
            const yy = y + (i % 2 === 0 ? -4 : 4);
            if (i === 0) ctx.moveTo(x, yy);
            else ctx.lineTo(x, yy);
          }
          ctx.strokeStyle = '#e0a458';
          ctx.stroke();
          ctx.fillStyle = '#e0a458';
          ctx.fillText(text, (x1 + x2) / 2 - 58, y + (y < cy ? -14 : 22));
          ctx.fillStyle = '#b9d6eb';
        };
        drawJagged(cx - s, cx + s, cy - s, 'FUTURE SINGULARITY (BH)');
        drawJagged(cx - s, cx + s, cy + s, 'PAST SINGULARITY (WH)');

        // Bridge label
        ctx.fillText('EINSTEIN–ROSEN THROAT', cx - 68, cy - 12);
        ctx.fillText('II: BLACK HOLE', cx - 44, cy - s * 0.55);
        ctx.fillText('IV: WHITE HOLE', cx - 44, cy + s * 0.62);
        ctx.fillText('45° = LIGHT CONES (ds² = 0)', 32, 42);
      } else if (activePlate === 'pulsar') {
        // Magnetic dipole field lines
        const angle = Math.sin(t * 0.9) * 0.42 - 0.35;
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(angle);
        ctx.strokeStyle = 'rgba(125, 167, 196, 0.72)';
        ctx.lineWidth = 1.2;
        [75, 130, 195].forEach((L) => {
          for (const side of [-1, 1]) {
            ctx.beginPath();
            for (let a = 0; a <= Math.PI; a += 0.06) {
              const r = L * Math.sin(a) * Math.sin(a);
              const px = side * r * Math.sin(a);
              const py = r * Math.cos(a);
              if (a === 0) ctx.moveTo(px, py);
              else ctx.lineTo(px, py);
            }
            ctx.stroke();
          }
        });
        // Polar axis
        ctx.setLineDash([5, 5]);
        ctx.strokeStyle = '#9dc7e6';
        ctx.beginPath();
        ctx.moveTo(0, -230);
        ctx.lineTo(0, 230);
        ctx.stroke();
        ctx.restore();

        ctx.beginPath();
        ctx.arc(cx, cy, 18, 0, Math.PI * 2);
        ctx.strokeStyle = '#e0a458';
        ctx.stroke();

        ctx.fillText('B ≈ 10¹⁵ GAUSS', 32, 42);
        ctx.fillText('R ≈ 10 km · M ≈ 1.4–2.1 M☉', 32, 60);
        ctx.fillText('LIGHTHOUSE BEAM AXIS', cx + 48, cy - 130);
      }
    }

    function render() {
      t += 0.016;
      const cx = w * 0.5;
      const cy = h * 0.5;

      // Gentle autonomous drift when pointer isn't hovering
      const tx = target.inside ? target.x * w : cx + Math.cos(t * 0.45) * (w * 0.16);
      const ty = target.inside ? target.y * h : cy + Math.sin(t * 0.38) * (h * 0.12);
      lens.x += (tx - lens.x) * 0.13;
      lens.y += (ty - lens.y) * 0.13;

      // Pass 1: warm editorial astronomical plate
      drawVisual(cx, cy);

      // Pass 2: blueprint X-ray revealed strictly inside optical circular lens
      ctx.save();
      ctx.beginPath();
      ctx.arc(lens.x, lens.y, lensRadius, 0, Math.PI * 2);
      ctx.clip();
      drawSchematic(cx, cy);
      ctx.restore();

      // Optical lens precision reticle ring
      ctx.save();
      ctx.strokeStyle = '#7da7c4';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(lens.x, lens.y, lensRadius, 0, Math.PI * 2);
      ctx.stroke();

      // Degree tick marks on lens bezel
      for (let d = 0; d < 24; d++) {
        const a = (d / 24) * Math.PI * 2;
        const r1 = lensRadius - (d % 6 === 0 ? 10 : 5);
        ctx.beginPath();
        ctx.moveTo(lens.x + Math.cos(a) * r1, lens.y + Math.sin(a) * r1);
        ctx.lineTo(lens.x + Math.cos(a) * lensRadius, lens.y + Math.sin(a) * lensRadius);
        ctx.strokeStyle = d % 6 === 0 ? '#b9d6eb' : 'rgba(125, 167, 196, 0.45)';
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      // Small center crosshair
      ctx.strokeStyle = 'rgba(125, 167, 196, 0.7)';
      ctx.beginPath();
      ctx.moveTo(lens.x - 8, lens.y);
      ctx.lineTo(lens.x + 8, lens.y);
      ctx.moveTo(lens.x, lens.y - 8);
      ctx.lineTo(lens.x, lens.y + 8);
      ctx.stroke();
      ctx.restore();

      // Live coordinate readout
      const dx = lens.x - cx;
      const dy = lens.y - cy;
      const dist = (Math.sqrt(dx * dx + dy * dy) / 86).toFixed(2);
      const ang = ((Math.atan2(dy, dx) * 180) / Math.PI + 360) % 360;
      coordsEl.textContent = `R ${dist} Rs · θ ${ang.toFixed(1)}°`;

      requestAnimationFrame(render);
    }

    renderTabs();
    requestAnimationFrame(render);
  }

  window.AphelionBlueprint = { init: initBlueprint };
})();
