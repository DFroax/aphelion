/* APHELION — Live Animated Visual Plates for Every Fact Dossier
   Renders a compact, razor-sharp 60fps simulation inside the Reading Drawer
   tailored to each entry's topic (Black Holes, White Holes, Hypergiant Stars,
   Pulsars, Kilonovae, Planets, Constellations, and Cosmic Web). */

(function () {
  let rafId = null;

  function stop() {
    if (rafId) cancelAnimationFrame(rafId);
    rafId = null;
  }

  function start(canvas, fact) {
    stop();
    if (!canvas || !fact) return;
    const ctx = canvas.getContext('2d');
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    const w = rect.width || 560;
    const h = rect.height || 180;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const cx = w * 0.5, cy = h * 0.5;
    const id = (fact.id || '').toLowerCase();
    const group = fact.group || 'universe';
    let t = 0;

    // Decide exact visual motif based on topic
    let mode = group;
    if (id.includes('stephenson') || id.includes('uy-scuti') || id.includes('r136a1') || id.includes('thorne')) mode = 'hypergiant';
    else if (id.includes('tidal') || id.includes('spaghet')) mode = 'tde';
    else if (id.includes('kilo') || id.includes('wave') || id.includes('merger')) mode = 'ripples';
    else if (id.includes('ergo') || id.includes('ring-singularity') || id.includes('kerr')) mode = 'ergosphere';
    else if (id.includes('pulsar') || id.includes('magnetar') || id.includes('hypernov')) mode = 'pulsar';
    else if (id.includes('wormhole') || id.includes('einstein-rosen') || id.includes('kruskal')) mode = 'wormhole';
    else if (group === 'blackholes') mode = 'blackhole';
    else if (group === 'whiteholes') mode = 'whitehole';

    const stars = Array.from({ length: 65 }, (_, i) => ({
      x: ((i * 89.3) % w), y: ((i * 47.7) % h), r: 0.6 + (i % 3) * 0.4, a: 0.16 + (i % 5) * 0.12
    }));

    function frame() {
      t += 0.02;
      ctx.fillStyle = '#060709';
      ctx.fillRect(0, 0, w, h);

      // Subtle background starfield
      for (const s of stars) {
        ctx.fillStyle = `rgba(241, 237, 228, ${s.a.toFixed(2)})`;
        ctx.fillRect(s.x, s.y, s.r, s.r);
      }

      if (mode === 'blackhole') {
        const g = ctx.createRadialGradient(cx, cy, 24, cx, cy, 120);
        g.addColorStop(0, 'rgba(224, 164, 88, 0.35)');
        g.addColorStop(1, 'rgba(6, 7, 9, 0)');
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.arc(cx, cy, 120, 0, Math.PI * 2); ctx.fill();

        ctx.save(); ctx.translate(cx, cy); ctx.rotate(-0.14);
        ctx.strokeStyle = 'rgba(224, 164, 88, 0.85)'; ctx.lineWidth = 10;
        ctx.beginPath(); ctx.ellipse(0, 0, 108, 20, 0, Math.PI, Math.PI * 2); ctx.stroke();
        ctx.restore();

        ctx.beginPath(); ctx.arc(cx, cy, 34, 0, Math.PI * 2);
        ctx.fillStyle = '#020203'; ctx.fill();
        ctx.strokeStyle = 'rgba(245, 214, 148, 0.82)'; ctx.lineWidth = 3; ctx.stroke();

        ctx.save(); ctx.translate(cx, cy); ctx.rotate(-0.14);
        ctx.strokeStyle = 'rgba(255, 228, 170, 0.92)'; ctx.lineWidth = 8;
        ctx.beginPath(); ctx.ellipse(0, 0, 108, 20, 0, 0, Math.PI); ctx.stroke();
        ctx.restore();
      } else if (mode === 'ergosphere') {
        // Rotating frame-dragged ergosphere spiral lines!
        for (let k = 0; k < 10; k++) {
          const base = (k / 10) * Math.PI * 2 + t * 0.9;
          ctx.strokeStyle = 'rgba(224, 164, 88, 0.42)';
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          for (let r = 24; r < 96; r += 4) {
            const a = base + (r - 24) * 0.038;
            const px = cx + Math.cos(a) * r;
            const py = cy + Math.sin(a) * r * 0.62;
            if (r === 24) ctx.moveTo(px, py); else ctx.lineTo(px, py);
          }
          ctx.stroke();
        }
        ctx.setLineDash([4, 4]);
        ctx.strokeStyle = '#7da7c4'; ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.ellipse(cx, cy, 56, 36, 0, 0, Math.PI * 2); ctx.stroke();
        ctx.setLineDash([]);
        ctx.beginPath(); ctx.arc(cx, cy, 24, 0, Math.PI * 2);
        ctx.fillStyle = '#020203'; ctx.fill();
        ctx.strokeStyle = '#e0a458'; ctx.lineWidth = 1.5; ctx.stroke();
      } else if (mode === 'tde') {
        // Star shredded into a glowing golden tidal stream!
        const starX = cx + Math.cos(t * 0.7) * 125;
        const starY = cy + Math.sin(t * 0.7) * 32;
        for (let i = 0; i < 42; i++) {
          const f = i / 42;
          const a = t * 0.7 - f * 3.8;
          const rad = 28 + (1 - f) * 98;
          const px = cx + Math.cos(a) * rad;
          const py = cy + Math.sin(a) * rad * 0.34;
          ctx.fillStyle = `rgba(245, ${140 + Math.round(f * 90)}, 82, ${(0.25 + f * 0.65).toFixed(2)})`;
          ctx.beginPath(); ctx.arc(px, py, 1.5 + (1 - f) * 2.5, 0, Math.PI * 2); ctx.fill();
        }
        ctx.fillStyle = '#fff3d4';
        ctx.beginPath(); ctx.arc(starX, starY, 6, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#020203';
        ctx.beginPath(); ctx.arc(cx, cy, 22, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#e0a458'; ctx.lineWidth = 1.5; ctx.stroke();
      } else if (mode === 'whitehole') {
        // Radiant time-reversed white hole erupting outward waves & polar jets!
        for (let i = 0; i < 3; i++) {
          const p = (t * 0.6 + i / 3) % 1;
          ctx.strokeStyle = `rgba(255, 232, 182, ${((1 - p) * 0.55).toFixed(2)})`;
          ctx.lineWidth = 1.4;
          ctx.beginPath(); ctx.arc(cx, cy, 18 + p * 78, 0, Math.PI * 2); ctx.stroke();
        }
        for (const dir of [-1, 1]) {
          const jg = ctx.createLinearGradient(cx, cy, cx, cy + dir * 82);
          jg.addColorStop(0, 'rgba(255, 248, 225, 0.72)');
          jg.addColorStop(1, 'rgba(224, 164, 88, 0)');
          ctx.fillStyle = jg;
          ctx.beginPath(); ctx.moveTo(cx - 8, cy); ctx.lineTo(cx + 8, cy);
          ctx.lineTo(cx + 34, cy + dir * 82); ctx.lineTo(cx - 34, cy + dir * 82); ctx.closePath(); ctx.fill();
        }
        ctx.fillStyle = '#fffdf5';
        ctx.beginPath(); ctx.arc(cx, cy, 19, 0, Math.PI * 2); ctx.fill();
      } else if (mode === 'wormhole') {
        // Animated Penrose-style warped grid funnel
        ctx.strokeStyle = 'rgba(125, 167, 196, 0.65)';
        ctx.lineWidth = 1.1;
        for (let i = -5; i <= 5; i++) {
          const yOff = i * 13;
          ctx.beginPath();
          for (let x = 20; x <= w - 20; x += 10) {
            const dx = (x - cx) / 72;
            const pinch = Math.exp(-dx * dx) * 0.72;
            const py = cy + yOff * (1 - pinch) + Math.sin(t * 2 + x * 0.04) * 1.6;
            if (x === 20) ctx.moveTo(x, py); else ctx.lineTo(x, py);
          }
          ctx.stroke();
        }
        ctx.strokeStyle = '#e0a458';
        ctx.beginPath(); ctx.ellipse(cx, cy, 24, 14, 0, 0, Math.PI * 2); ctx.stroke();
      } else if (mode === 'hypergiant') {
        // Boiling red hypergiant (Stephenson 2-18 / UY Scuti) vs tiny Sun speck!
        const rBig = 64 + Math.sin(t * 1.8) * 2.5;
        const g = ctx.createRadialGradient(cx - 56, cy, 12, cx - 56, cy, rBig * 1.4);
        g.addColorStop(0, 'rgba(255, 224, 140, 0.95)');
        g.addColorStop(0.55, 'rgba(218, 86, 38, 0.85)');
        g.addColorStop(1, 'rgba(120, 24, 8, 0)');
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.arc(cx - 56, cy, rBig * 1.4, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#d9582e';
        ctx.beginPath(); ctx.arc(cx - 56, cy, rBig, 0, Math.PI * 2); ctx.fill();

        // Tiny Sun comparison dot!
        const sunX = Math.min(w - 60, cx + 128);
        ctx.fillStyle = '#fff3cf';
        ctx.beginPath(); ctx.arc(sunX, cy, 2.5, 0, Math.PI * 2); ctx.fill();
        ctx.font = '400 10px "IBM Plex Mono", monospace';
        ctx.fillStyle = '#a8a298';
        ctx.textAlign = 'center';
        ctx.fillText('OUR SUN', sunX, cy + 20);
        ctx.fillStyle = '#6c6760';
        ctx.fillText('(NOT TO SCALE)', sunX, cy + 33);
        ctx.textAlign = 'left';
      } else if (mode === 'pulsar') {
        const ang = t * 1.8;
        ctx.save(); ctx.translate(cx, cy); ctx.rotate(ang);
        for (const dir of [-1, 1]) {
          const bg = ctx.createLinearGradient(0, 0, 0, dir * 82);
          bg.addColorStop(0, 'rgba(241, 237, 228, 0.9)');
          bg.addColorStop(1, 'rgba(125, 167, 196, 0)');
          ctx.fillStyle = bg;
          ctx.beginPath(); ctx.moveTo(-3, 0); ctx.lineTo(3, 0);
          ctx.lineTo(18, dir * 82); ctx.lineTo(-18, dir * 82); ctx.closePath(); ctx.fill();
        }
        ctx.restore();
        ctx.fillStyle = '#e8f4ff';
        ctx.beginPath(); ctx.arc(cx, cy, 7, 0, Math.PI * 2); ctx.fill();
      } else if (mode === 'ripples') {
        // Colliding binary ripples (gravitational waves / kilonova!)
        for (let i = 0; i < 4; i++) {
          const p = (t * 0.5 + i * 0.25) % 1;
          ctx.strokeStyle = `rgba(224, 164, 88, ${((1 - p) * 0.65).toFixed(2)})`;
          ctx.lineWidth = 1.3;
          ctx.beginPath(); ctx.arc(cx, cy, 10 + p * 120, 0, Math.PI * 2); ctx.stroke();
        }
        const bx = Math.cos(t * 4) * 10, by = Math.sin(t * 4) * 6;
        ctx.fillStyle = '#dceeff';
        ctx.beginPath(); ctx.arc(cx + bx, cy + by, 4, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(cx - bx, cy - by, 4, 0, Math.PI * 2); ctx.fill();
      } else if (mode === 'solar' || mode === 'interiors') {
        // Concentric mini solar orbits
        [24, 42, 62, 82].forEach((r, idx) => {
          ctx.strokeStyle = 'rgba(241, 237, 228, 0.14)';
          ctx.beginPath(); ctx.ellipse(cx, cy, r * 1.45, r * 0.55, 0, 0, Math.PI * 2); ctx.stroke();
          const a = t * (1.2 - idx * 0.2) + idx * 1.4;
          ctx.fillStyle = idx === 2 ? '#7da7c4' : '#e0a458';
          ctx.beginPath(); ctx.arc(cx + Math.cos(a) * r * 1.45, cy + Math.sin(a) * r * 0.55, 2.5 + (idx === 3 ? 1.5 : 0), 0, Math.PI * 2); ctx.fill();
        });
        ctx.fillStyle = '#f5d287';
        ctx.beginPath(); ctx.arc(cx, cy, 9, 0, Math.PI * 2); ctx.fill();
      } else {
        // Cosmic web / constellation filaments
        const nodes = [];
        for (let i = 0; i < 8; i++) {
          nodes.push({
            x: cx + Math.cos(i * 0.9 + t * 0.12) * (50 + (i % 3) * 38),
            y: cy + Math.sin(i * 1.3 + t * 0.1) * (24 + (i % 2) * 30)
          });
        }
        ctx.strokeStyle = 'rgba(241, 237, 228, 0.24)';
        for (let i = 0; i < nodes.length - 1; i++) {
          ctx.beginPath(); ctx.moveTo(nodes[i].x, nodes[i].y); ctx.lineTo(nodes[i + 1].x, nodes[i + 1].y); ctx.stroke();
        }
        nodes.forEach((n, idx) => {
          ctx.fillStyle = idx % 3 === 0 ? '#e0a458' : '#f1ede4';
          ctx.beginPath(); ctx.arc(n.x, n.y, 2.6, 0, Math.PI * 2); ctx.fill();
        });
      }

      // Live tag top left
      ctx.font = '400 10px "IBM Plex Mono", monospace';
      ctx.fillStyle = 'rgba(168, 162, 152, 0.65)';
      ctx.fillText(`LIVE VISUAL · ${mode.toUpperCase()}`, 14, 18);

      rafId = requestAnimationFrame(frame);
    }

    rafId = requestAnimationFrame(frame);
  }

  window.AphelionFactVisuals = { start, stop };
})();
