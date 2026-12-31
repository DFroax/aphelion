/* APHELION — Interactive Gravity Mode Sandbox
   Toggles the fact archive grid into a real-time 2D physics simulation:
   cards drop smoothly, bounce with damped restitution, can be grabbed & thrown,
   switched to Zero-G drift, or orbited around a cursor-driven black hole well. */

(function () {
  function initGravity(onCardClick) {
    const stage = document.getElementById('facts-stage');
    const grid = document.getElementById('facts-grid');
    const wellCanvas = document.getElementById('gravity-well-canvas');
    const btnGravity = document.getElementById('btn-gravity');
    const btnZeroG = document.getElementById('btn-zero-g');
    const btnReset = document.getElementById('btn-reset-grid');
    if (!stage || !grid || !wellCanvas) return null;

    const ctx = wellCanvas.getContext('2d');
    let enabled = false;
    let zeroG = false;
    let bodies = [];
    let rafId = null;
    let dragged = null;
    let dragOffset = { x: 0, y: 0 };
    let pointerDownTime = 0;
    let pointerStart = { x: 0, y: 0 };
    let lastPointer = { x: 0, y: 0 };
    let wellActive = false;
    let wellPos = { x: 0, y: 0 };
    let w = 0, h = 700;

    function resizeWell() {
      const r = stage.getBoundingClientRect();
      w = r.width || 900;
      h = 700;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      wellCanvas.width = w * dpr;
      wellCanvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function buildBodies() {
      resizeWell();
      const cards = Array.from(grid.querySelectorAll('.fact-card')).slice(0, 9);
      // Hide extra cards smoothly when gravity sandbox is active to keep it clean & playable
      Array.from(grid.querySelectorAll('.fact-card')).forEach((el, idx) => {
        el.style.display = idx < 9 ? '' : 'none';
      });

      bodies = cards.map((el, i) => {
        const col = i % 3;
        const row = Math.floor(i / 3);
        const bw = 276;
        const bh = 166;
        const startX = Math.max(20, (w - 3 * bw) / 2 + col * (bw + 16) - 16);
        const startY = 74 + row * (bh + 18) - Math.random() * 24;
        return {
          el,
          w: bw,
          h: bh,
          x: Math.min(w - bw - 12, startX),
          y: startY,
          vx: (Math.random() - 0.5) * 4.5,
          vy: (Math.random() - 0.5) * 1.5,
          ang: (Math.random() - 0.5) * 0.08,
          vang: (Math.random() - 0.5) * 0.012
        };
      });
    }

    function step() {
      if (!enabled) return;
      ctx.clearRect(0, 0, w, h);

      // Draw black hole gravity well ring when holding pointer in empty space
      if (window.AphelionAudio) window.AphelionAudio.setWellHum(wellActive && !dragged, 0.85);
      if (wellActive && !dragged) {
        const g = ctx.createRadialGradient(wellPos.x, wellPos.y, 4, wellPos.x, wellPos.y, 130);
        g.addColorStop(0, 'rgba(4, 4, 5, 0.96)');
        g.addColorStop(0.24, 'rgba(224, 164, 88, 0.42)');
        g.addColorStop(0.6, 'rgba(224, 164, 88, 0.06)');
        g.addColorStop(1, 'rgba(7, 7, 8, 0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(wellPos.x, wellPos.y, 130, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = 'rgba(224, 164, 88, 0.65)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(wellPos.x, wellPos.y, 26, 0, Math.PI * 2);
        ctx.stroke();
      }

      const gravity = zeroG ? 0 : 0.38;
      const bounce = 0.52;
      const friction = zeroG ? 0.992 : 0.985;

      for (let i = 0; i < bodies.length; i++) {
        const b = bodies[i];
        if (b !== dragged) {
          b.vy += gravity;

          // Pull gently into orbit around cursor black hole well
          if (wellActive && !dragged) {
            const cx = b.x + b.w / 2;
            const cy = b.y + b.h / 2;
            const dx = wellPos.x - cx;
            const dy = wellPos.y - cy;
            const dist = Math.max(40, Math.hypot(dx, dy));
            const pull = 280 / (dist * 0.95);
            b.vx += (dx / dist) * pull - (dy / dist) * (pull * 0.28);
            b.vy += (dy / dist) * pull + (dx / dist) * (pull * 0.28);
          }

          b.vx *= friction;
          b.vy *= friction;
          b.vang *= 0.97;
          b.x += b.vx;
          b.y += b.vy;
          b.ang += b.vang;

          // Boundaries
          if (b.x < 8) { b.x = 8; if (Math.abs(b.vx) > 2.2 && window.AphelionAudio) window.AphelionAudio.thud(Math.abs(b.vx) / 14); b.vx = Math.abs(b.vx) * bounce; }
          if (b.x + b.w > w - 8) { b.x = w - b.w - 8; if (Math.abs(b.vx) > 2.2 && window.AphelionAudio) window.AphelionAudio.thud(Math.abs(b.vx) / 14); b.vx = -Math.abs(b.vx) * bounce; }
          if (b.y < 60) { b.y = 60; if (Math.abs(b.vy) > 2.2 && window.AphelionAudio) window.AphelionAudio.thud(Math.abs(b.vy) / 14); b.vy = Math.abs(b.vy) * bounce; }
          if (b.y + b.h > h - 8) {
            b.y = h - b.h - 8;
            if (Math.abs(b.vy) > 2.4 && window.AphelionAudio) window.AphelionAudio.thud(Math.abs(b.vy) / 14);
            b.vy = -Math.abs(b.vy) * bounce;
            b.vx *= 0.92;
            b.ang *= 0.9;
            if (Math.abs(b.vy) < 0.8) b.vy = 0;
          }
        }

        // Pairwise soft separation so cards stack/bounce instead of fully overlapping
        for (let j = i + 1; j < bodies.length; j++) {
          const o = bodies[j];
          const ox = (o.x + o.w / 2) - (b.x + b.w / 2);
          const oy = (o.y + o.h / 2) - (b.y + b.h / 2);
          const overlapX = (b.w + o.w) * 0.46 - Math.abs(ox);
          const overlapY = (b.h + o.h) * 0.46 - Math.abs(oy);
          if (overlapX > 0 && overlapY > 0) {
            if (overlapX < overlapY) {
              const s = ox >= 0 ? 1 : -1;
              const push = overlapX * 0.22;
              if (b !== dragged) { b.x -= s * push; b.vx -= s * 0.25; }
              if (o !== dragged) { o.x += s * push; o.vx += s * 0.25; }
            } else {
              const s = oy >= 0 ? 1 : -1;
              const push = overlapY * 0.22;
              if (b !== dragged) { b.y -= s * push; b.vy -= s * 0.25; }
              if (o !== dragged) { o.y += s * push; o.vy += s * 0.25; }
            }
          }
        }

        b.el.style.transform = `translate3d(${b.x.toFixed(1)}px, ${b.y.toFixed(1)}px, 0) rotate(${b.ang.toFixed(3)}rad)`;
      }

      rafId = requestAnimationFrame(step);
    }

    function setEnabled(next) {
      enabled = next;
      btnGravity.classList.toggle('active', enabled);
      stage.classList.toggle('gravity-active', enabled);
      if (enabled) {
        zeroG = false;
        btnZeroG.classList.remove('active');
        buildBodies();
        if (rafId) cancelAnimationFrame(rafId);
        rafId = requestAnimationFrame(step);
      } else {
        if (rafId) cancelAnimationFrame(rafId);
        rafId = null;
        wellActive = false;
        dragged = null;
        Array.from(grid.querySelectorAll('.fact-card')).forEach((el) => {
          el.style.transform = '';
          el.style.display = '';
        });
      }
      if (window.AphelionAudio) {
        window.AphelionAudio.setWellHum(false);
        window.AphelionAudio.gravityToggle(enabled);
      }
    }

    // Pointer interactions inside sandbox
    stage.addEventListener('pointerdown', (e) => {
      if (!enabled) return;
      if (e.target.closest('.gravity-actions')) return;
      const rect = stage.getBoundingClientRect();
      const px = e.clientX - rect.left;
      const py = e.clientY - rect.top;
      pointerDownTime = performance.now();
      pointerStart = { x: px, y: py };
      lastPointer = { x: px, y: py };

      const cardEl = e.target.closest('.fact-card');
      if (cardEl) {
        const b = bodies.find((x) => x.el === cardEl);
        if (b) {
          dragged = b;
          dragOffset.x = px - b.x;
          dragOffset.y = py - b.y;
          b.vx = 0;
          b.vy = 0;
          e.preventDefault();
          return;
        }
      }

      wellActive = true;
      wellPos = { x: px, y: py };
    });

    window.addEventListener('pointermove', (e) => {
      if (!enabled) return;
      const rect = stage.getBoundingClientRect();
      const px = e.clientX - rect.left;
      const py = e.clientY - rect.top;
      if (dragged) {
        dragged.vx = (px - lastPointer.x) * 0.72;
        dragged.vy = (py - lastPointer.y) * 0.72;
        dragged.x = px - dragOffset.x;
        dragged.y = py - dragOffset.y;
        dragged.vang = dragged.vx * 0.002;
      } else if (wellActive) {
        wellPos = { x: px, y: py };
      }
      lastPointer = { x: px, y: py };
    });

    window.addEventListener('pointerup', (e) => {
      if (!enabled) return;
      const moved = Math.hypot(lastPointer.x - pointerStart.x, lastPointer.y - pointerStart.y);
      const dt = performance.now() - pointerDownTime;
      if (dragged && moved < 6 && dt < 280 && onCardClick) {
        onCardClick(dragged.el.dataset.id);
      }
      dragged = null;
      wellActive = false;
    });

    btnGravity.addEventListener('click', () => setEnabled(!enabled));
    btnReset.addEventListener('click', () => setEnabled(false));
    btnZeroG.addEventListener('click', () => {
      zeroG = !zeroG;
      btnZeroG.classList.toggle('active', zeroG);
      if (window.AphelionAudio) window.AphelionAudio.zeroG(zeroG);
      if (zeroG) {
        bodies.forEach((b) => {
          b.vy -= 4 + Math.random() * 4;
          b.vx += (Math.random() - 0.5) * 4;
        });
      }
    });

    window.addEventListener('resize', () => {
      if (enabled) resizeWell();
    });

    return {
      isEnabled: () => enabled,
      setEnabled,
      refresh: () => { if (enabled) buildBodies(); }
    };
  }

  window.AphelionGravity = { init: initGravity };
})();
