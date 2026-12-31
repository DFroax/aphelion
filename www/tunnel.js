/* APHELION — Cosmic Warp Tunnel + Shared Procedural Space Plate Artwork
   Inspired by the circular "Photo tunnel" warp effect from the reference video.
   Fly forward through 12 rings of deep-space milestones — scroll or hold Engage
   Warp to accelerate into radial warp speed, and click any plate to open its dossier. */

(function () {
  // ---- Shared crisp procedural space-plate artwork (240×160 cached offscreen canvases) ----
  const artCache = new Map();

  function hash(n) {
    const x = Math.sin(n * 127.1 + 311.7) * 43758.5453123;
    return x - Math.floor(x);
  }

  function makeStars(ctx, w, h, count, seed, alpha = 0.7) {
    for (let i = 0; i < count; i++) {
      const x = hash(seed + i * 1.13) * w;
      const y = hash(seed + i * 2.71) * h;
      const r = 0.5 + hash(seed + i * 4.19) * 1.3;
      const a = (0.25 + hash(seed + i * 7.3) * 0.75) * alpha;
      ctx.fillStyle = `rgba(241, 237, 228, ${a.toFixed(2)})`;
      ctx.fillRect(x, y, r, r);
    }
  }

  function drawPlateArt(artId, w = 260, h = 174) {
    const key = `${artId}:${w}x${h}`;
    if (artCache.has(key)) return artCache.get(key);

    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    const ctx = c.getContext('2d');
    const cx = w * 0.5, cy = h * 0.5;

    // Base deep obsidian cosmic backdrop
    ctx.fillStyle = '#07090d';
    ctx.fillRect(0, 0, w, h);

    if (artId === 'earth-orbit') {
      const g = ctx.createRadialGradient(cx, h * 1.35, h * 0.65, cx, h * 1.35, h * 1.25);
      g.addColorStop(0, '#10243d');
      g.addColorStop(0.55, '#2b6cb0');
      g.addColorStop(0.75, '#78c0f0');
      g.addColorStop(0.84, 'rgba(130, 196, 255, 0)');
      makeStars(ctx, w, h, 50, 11);
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
      // Curved limb glow
      ctx.strokeStyle = 'rgba(180, 228, 255, 0.85)';
      ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(cx, h * 1.48, h * 0.96, Math.PI * 1.18, Math.PI * 1.82); ctx.stroke();
    } else if (artId === 'moon') {
      makeStars(ctx, w, h, 45, 22);
      const r = h * 0.36;
      const g = ctx.createRadialGradient(cx - r * 0.3, cy - r * 0.3, 4, cx, cy, r);
      g.addColorStop(0, '#e8e4dc');
      g.addColorStop(0.6, '#96928b');
      g.addColorStop(1, '#31302d');
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = 'rgba(40,38,36,0.38)';
      [[cx - 18, cy - 8, 12], [cx + 14, cy + 6, 9], [cx - 4, cy + 20, 7], [cx + 22, cy - 16, 6]].forEach(([x, y, cr]) => {
        ctx.beginPath(); ctx.arc(x, y, cr, 0, Math.PI * 2); ctx.fill();
      });
    } else if (artId === 'saturn') {
      makeStars(ctx, w, h, 40, 33);
      ctx.save(); ctx.translate(cx, cy); ctx.rotate(-0.26);
      ctx.strokeStyle = 'rgba(222, 198, 152, 0.72)'; ctx.lineWidth = 10;
      ctx.beginPath(); ctx.ellipse(0, 0, w * 0.38, h * 0.14, 0, Math.PI, Math.PI * 2); ctx.stroke();
      const body = ctx.createRadialGradient(-10, -10, 4, 0, 0, h * 0.25);
      body.addColorStop(0, '#f3dfb4'); body.addColorStop(0.65, '#c8a36a'); body.addColorStop(1, '#5e4728');
      ctx.fillStyle = body; ctx.beginPath(); ctx.arc(0, 0, h * 0.23, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = 'rgba(240, 218, 174, 0.85)'; ctx.lineWidth = 10;
      ctx.beginPath(); ctx.ellipse(0, 0, w * 0.38, h * 0.14, 0, 0, Math.PI); ctx.stroke();
      ctx.strokeStyle = 'rgba(12, 12, 16, 0.75)'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.ellipse(0, 0, w * 0.34, h * 0.125, 0, 0, Math.PI); ctx.stroke();
      ctx.restore();
    } else if (artId === 'voyager') {
      makeStars(ctx, w, h, 65, 44);
      // Heliopause arc + distant tiny Sun
      const sg = ctx.createRadialGradient(w * 0.2, cy, 2, w * 0.2, cy, 60);
      sg.addColorStop(0, '#fff2c2'); sg.addColorStop(0.3, 'rgba(224,164,88,0.45)'); sg.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = sg; ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = 'rgba(125, 167, 196, 0.55)'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(w * 0.12, cy, h * 0.65, -0.75, 0.75); ctx.stroke();
      // Spacecraft dish silhouette
      ctx.strokeStyle = '#f1ede4'; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.arc(w * 0.7, cy - 8, 16, Math.PI * 0.8, Math.PI * 1.9); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(w * 0.7, cy - 8); ctx.lineTo(w * 0.84, cy + 28); ctx.stroke();
      ctx.fillStyle = '#e0a458'; ctx.fillRect(w * 0.64, cy + 2, 10, 6);
    } else if (artId === 'oumuamua') {
      makeStars(ctx, w, h, 55, 51);
      ctx.save(); ctx.translate(cx, cy); ctx.rotate(-0.42);
      const body = ctx.createLinearGradient(-56, -12, 56, 12);
      body.addColorStop(0, '#9c513a'); body.addColorStop(0.5, '#d4815d'); body.addColorStop(1, '#3d1c15');
      ctx.fillStyle = body;
      ctx.beginPath(); ctx.ellipse(0, 0, 58, 11, 0, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = 'rgba(241, 200, 165, 0.4)'; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(-40, -5); ctx.lineTo(34, -2); ctx.stroke();
      ctx.restore();
      ctx.strokeStyle = 'rgba(224, 164, 88, 0.35)'; ctx.setLineDash([4, 5]);
      ctx.beginPath(); ctx.moveTo(16, h - 22); ctx.quadraticCurveTo(cx, cy - 12, w - 16, 20); ctx.stroke();
      ctx.setLineDash([]);
    } else if (artId === 'pillars') {
      const bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#102436'); bg.addColorStop(0.6, '#1a2028'); bg.addColorStop(1, '#09090b');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
      makeStars(ctx, w, h, 65, 62, 0.85);
      // Towering golden-amber dust spires
      const drawSpire = (x, topY, baseW, col1, col2) => {
        const g = ctx.createLinearGradient(x, topY, x, h);
        g.addColorStop(0, col1); g.addColorStop(0.6, col2); g.addColorStop(1, '#180d07');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.moveTo(x - baseW * 0.55, h);
        ctx.quadraticCurveTo(x - baseW * 0.45, topY + 34, x - baseW * 0.16, topY + 6);
        ctx.quadraticCurveTo(x, topY - 8, x + baseW * 0.18, topY + 12);
        ctx.quadraticCurveTo(x + baseW * 0.45, topY + 42, x + baseW * 0.58, h);
        ctx.closePath(); ctx.fill();
      };
      drawSpire(cx - 56, 24, 52, '#e8b66c', '#693c1e');
      drawSpire(cx + 8, 42, 46, '#d99a54', '#522c15');
      drawSpire(cx + 64, 68, 38, '#c88042', '#3d2010');
    } else if (artId === 'blackhole') {
      makeStars(ctx, w, h, 45, 77);
      const glow = ctx.createRadialGradient(cx, cy, 18, cx, cy, 86);
      glow.addColorStop(0, 'rgba(224,164,88,0.45)'); glow.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = glow; ctx.fillRect(0, 0, w, h);
      ctx.save(); ctx.translate(cx, cy); ctx.rotate(-0.14);
      ctx.strokeStyle = 'rgba(224, 164, 88, 0.85)'; ctx.lineWidth = 9;
      ctx.beginPath(); ctx.ellipse(0, 0, 76, 15, 0, Math.PI, Math.PI * 2); ctx.stroke();
      ctx.restore();
      ctx.fillStyle = '#020203'; ctx.beginPath(); ctx.arc(cx, cy, 26, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#fae0a2'; ctx.lineWidth = 2.5; ctx.stroke();
      ctx.save(); ctx.translate(cx, cy); ctx.rotate(-0.14);
      ctx.strokeStyle = '#ffe2a4'; ctx.lineWidth = 7;
      ctx.beginPath(); ctx.ellipse(0, 0, 76, 15, 0, 0, Math.PI); ctx.stroke();
      ctx.restore();
    } else if (artId === 'andromeda') {
      makeStars(ctx, w, h, 55, 88);
      ctx.save(); ctx.translate(cx, cy); ctx.rotate(-0.42);
      for (let k = 6; k >= 1; k--) {
        const g = ctx.createRadialGradient(0, 0, 2, 0, 0, k * 17);
        g.addColorStop(0, 'rgba(255, 240, 205, 0.34)');
        g.addColorStop(0.55, 'rgba(130, 166, 214, 0.16)');
        g.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.ellipse(0, 0, k * 17, k * 5.8, 0, 0, Math.PI * 2); ctx.fill();
      }
      ctx.fillStyle = '#fff5d9';
      ctx.beginPath(); ctx.ellipse(0, 0, 12, 6, 0, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    } else if (artId === 'hoag') {
      makeStars(ctx, w, h, 42, 99);
      ctx.strokeStyle = 'rgba(128, 178, 236, 0.85)'; ctx.lineWidth = 9;
      ctx.beginPath(); ctx.arc(cx, cy, h * 0.36, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = 'rgba(218, 236, 255, 0.45)'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(cx, cy, h * 0.36, 0, Math.PI * 2); ctx.stroke();
      const cg = ctx.createRadialGradient(cx, cy, 2, cx, cy, 22);
      cg.addColorStop(0, '#fff1c8'); cg.addColorStop(0.55, '#e0a458'); cg.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = cg; ctx.beginPath(); ctx.arc(cx, cy, 22, 0, Math.PI * 2); ctx.fill();
    } else if (artId === 'void') {
      makeStars(ctx, w, h, 95, 108, 0.9);
      // Carve circular empty void desert surrounded by glowing galaxy filaments!
      const v = ctx.createRadialGradient(cx, cy, h * 0.24, cx, cy, h * 0.48);
      v.addColorStop(0, '#040405'); v.addColorStop(0.75, '#040405'); v.addColorStop(1, 'rgba(4,4,5,0)');
      ctx.fillStyle = v; ctx.beginPath(); ctx.arc(cx, cy, h * 0.48, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = 'rgba(224, 164, 88, 0.28)'; ctx.setLineDash([3, 5]); ctx.lineWidth = 1;
      ctx.beginPath(); ctx.arc(cx, cy, h * 0.34, 0, Math.PI * 2); ctx.stroke();
      ctx.setLineDash([]);
    } else if (artId === 'wasp') {
      makeStars(ctx, w, h, 35, 117);
      const r = h * 0.36;
      const pg = ctx.createLinearGradient(cx - r, cy, cx + r, cy);
      pg.addColorStop(0, '#ffcb74'); pg.addColorStop(0.45, '#d45123'); pg.addColorStop(0.62, '#1d0d0a'); pg.addColorStop(1, '#09070a');
      ctx.fillStyle = pg; ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
      // Molten iron rain streaks along terminator!
      ctx.strokeStyle = 'rgba(255, 198, 120, 0.72)'; ctx.lineWidth = 1.2;
      for (let i = 0; i < 12; i++) {
        const y = cy - r * 0.7 + i * 10;
        const x = cx - 4 + (i % 4) * 6;
        ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 12, y + 6); ctx.stroke();
      }
    } else if (artId === 'glass-planet') {
      makeStars(ctx, w, h, 35, 129);
      const r = h * 0.36;
      const pg = ctx.createRadialGradient(cx - 18, cy - 16, 4, cx, cy, r);
      pg.addColorStop(0, '#9bd3ff'); pg.addColorStop(0.55, '#2b66ad'); pg.addColorStop(1, '#0c1f3d');
      ctx.fillStyle = pg; ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = 'rgba(220, 242, 255, 0.45)'; ctx.lineWidth = 1.4;
      for (let i = -3; i <= 3; i++) {
        ctx.beginPath(); ctx.moveTo(cx - r * 0.9, cy + i * 12); ctx.quadraticCurveTo(cx, cy + i * 12 + (i % 2 ? 4 : -4), cx + r * 0.9, cy + i * 12); ctx.stroke();
      }
    } else if (artId === 'lava-earth') {
      makeStars(ctx, w, h, 40, 141);
      const r = h * 0.34;
      const pg = ctx.createRadialGradient(cx - 12, cy - 12, 4, cx, cy, r);
      pg.addColorStop(0, '#fff0ad'); pg.addColorStop(0.42, '#ea6c28'); pg.addColorStop(0.85, '#3b150e'); pg.addColorStop(1, '#120806');
      ctx.fillStyle = pg; ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = 'rgba(255, 224, 140, 0.55)'; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.arc(cx, cy, r + 6, 0, Math.PI * 2); ctx.stroke();
    } else if (artId === 'pulsar') {
      makeStars(ctx, w, h, 50, 152);
      ctx.save(); ctx.translate(cx, cy); ctx.rotate(-0.48);
      const bg = ctx.createLinearGradient(0, -h, 0, h);
      bg.addColorStop(0, 'rgba(110, 204, 232, 0)');
      bg.addColorStop(0.5, 'rgba(195, 242, 255, 0.85)');
      bg.addColorStop(1, 'rgba(110, 204, 232, 0)');
      ctx.strokeStyle = bg; ctx.lineWidth = 10;
      ctx.beginPath(); ctx.moveTo(0, -h * 0.48); ctx.lineTo(0, h * 0.48); ctx.stroke();
      ctx.strokeStyle = 'rgba(110, 204, 232, 0.42)'; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.ellipse(-28, 0, 26, 36, 0, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(28, 0, 26, 36, 0, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = '#f2fcff'; ctx.beginPath(); ctx.arc(0, 0, 9, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    } else if (artId === 'jades') {
      makeStars(ctx, w, h, 65, 166, 0.8);
      // Redshifted tiny crimson early galaxy beacon
      const g = ctx.createRadialGradient(cx, cy, 2, cx, cy, 52);
      g.addColorStop(0, '#ffecd4'); g.addColorStop(0.28, '#e86842'); g.addColorStop(0.7, 'rgba(160,36,24,0.2)'); g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = 'rgba(224,164,88,0.45)'; ctx.lineWidth = 1;
      ctx.strokeRect(cx - 24, cy - 24, 48, 48);
    } else if (artId === 'cmb') {
      // Mottled ancient microwave temperature map
      for (let i = 0; i < 140; i++) {
        const x = hash(201 + i) * w;
        const y = hash(301 + i) * h;
        const rr = 8 + hash(401 + i) * 20;
        const warm = hash(501 + i) > 0.48;
        ctx.fillStyle = warm ? 'rgba(224, 152, 78, 0.22)' : 'rgba(72, 128, 178, 0.24)';
        ctx.beginPath(); ctx.arc(x, y, rr, 0, Math.PI * 2); ctx.fill();
      }
      // Subtle cold spot callout ring
      ctx.strokeStyle = 'rgba(130, 188, 232, 0.8)'; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.arc(cx + 22, cy + 8, 24, 0, Math.PI * 2); ctx.stroke();
    } else if (artId === 'laniakea') {
      // Flowing gravity streamlines into the Great Attractor
      for (let i = 0; i < 18; i++) {
        const sy = (i / 17) * h;
        ctx.strokeStyle = i % 3 === 0 ? 'rgba(224,164,88,0.58)' : 'rgba(241,237,228,0.22)';
        ctx.lineWidth = i % 3 === 0 ? 1.5 : 0.9;
        ctx.beginPath();
        ctx.moveTo(0, sy);
        ctx.bezierCurveTo(w * 0.38, sy + (cy - sy) * 0.4, w * 0.6, cy + (sy - cy) * 0.25, w * 0.72, cy);
        ctx.stroke();
      }
      const ga = ctx.createRadialGradient(w * 0.72, cy, 2, w * 0.72, cy, 24);
      ga.addColorStop(0, '#fff0cc'); ga.addColorStop(1, 'rgba(224,164,88,0)');
      ctx.fillStyle = ga; ctx.beginPath(); ctx.arc(w * 0.72, cy, 24, 0, Math.PI * 2); ctx.fill();
    } else if (artId === 'starburst') {
      makeStars(ctx, w, h, 50, 191);
      // Crimson hydrogen plumes shooting vertically from tilted cigar galaxy
      const pl = ctx.createLinearGradient(cx, 0, cx, h);
      pl.addColorStop(0, 'rgba(218, 86, 56, 0.05)');
      pl.addColorStop(0.5, 'rgba(240, 128, 72, 0.55)');
      pl.addColorStop(1, 'rgba(218, 86, 56, 0.05)');
      ctx.fillStyle = pl;
      ctx.beginPath(); ctx.moveTo(cx - 28, cy); ctx.lineTo(cx - 58, 0); ctx.lineTo(cx + 58, 0); ctx.lineTo(cx + 28, cy); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.moveTo(cx - 28, cy); ctx.lineTo(cx - 52, h); ctx.lineTo(cx + 52, h); ctx.lineTo(cx + 28, cy); ctx.closePath(); ctx.fill();
      ctx.save(); ctx.translate(cx, cy); ctx.rotate(-0.18);
      ctx.fillStyle = '#fff0d4'; ctx.beginPath(); ctx.ellipse(0, 0, 74, 11, 0, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    } else if (artId === 'tabby') {
      makeStars(ctx, w, h, 45, 222);
      const sg = ctx.createRadialGradient(cx, cy, 4, cx, cy, 46);
      sg.addColorStop(0, '#fff7e0'); sg.addColorStop(0.45, '#e0a458'); sg.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = sg; ctx.beginPath(); ctx.arc(cx, cy, 46, 0, Math.PI * 2); ctx.fill();
      // Jagged uneven dust shards crossing star face
      ctx.fillStyle = 'rgba(10, 10, 14, 0.88)';
      ctx.beginPath(); ctx.moveTo(cx - 32, cy - 12); ctx.lineTo(cx + 8, cy - 18); ctx.lineTo(cx + 24, cy + 4); ctx.lineTo(cx - 18, cy + 14); ctx.closePath(); ctx.fill();
    } else {
      // Cosmic filament wall
      makeStars(ctx, w, h, 80, 240);
      ctx.strokeStyle = 'rgba(224,164,88,0.52)'; ctx.lineWidth = 2;
      ctx.beginPath();
      for (let x = 0; x <= w; x += 18) {
        const y = cy + Math.sin(x * 0.045) * 28 + Math.cos(x * 0.09) * 12;
        if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }

    // Fine border sheen & corner reticle
    ctx.strokeStyle = 'rgba(241, 237, 228, 0.16)';
    ctx.lineWidth = 1;
    ctx.strokeRect(0.5, 0.5, w - 1, h - 1);

    artCache.set(key, c);
    return c;
  }

  window.AphelionSpaceArt = { drawPlateArt };

  // ---- Cosmic Warp Tunnel Controller ----
  const MILESTONES = [
    { art: 'earth-orbit', title: 'Earth Orbit', dist: '400 km', factId: 'observable-93b' },
    { art: 'moon', title: 'The Moon', dist: '384,400 km', factId: 'earth-moon' },
    { art: 'saturn', title: 'Saturn Rings', dist: '1.4B km', factId: 'saturn-hexagon' },
    { art: 'voyager', title: 'Voyager 1', dist: '24.9B km', factId: 'voyager-heliopause' },
    { art: 'oumuamua', title: '1I/ʻOumuamua', dist: 'Interstellar', factId: 'oumuamua' },
    { art: 'pillars', title: 'Pillars of Creation', dist: '6,500 ly', factId: 'pillars-of-creation' },
    { art: 'blackhole', title: 'Sagittarius A*', dist: '26,670 ly', factId: 'sgr-a' },
    { art: 'andromeda', title: 'Andromeda M31', dist: '2.5M ly', factId: 'observable-93b' },
    { art: 'hoag', title: 'Hoag’s Object', dist: '613M ly', factId: 'hoags-object' },
    { art: 'void', title: 'Boötes Void', dist: '700M ly', factId: 'bootes-void' },
    { art: 'jades', title: 'JADES-GS-z14-0', dist: '33.8B ly', factId: 'jades-gs-z14' },
    { art: 'cmb', title: 'CMB Horizon', dist: '46.5B ly', factId: 'cmb-cold-spot' }
  ];

  function init() {
    const canvas = document.getElementById('tunnel-canvas');
    const section = document.getElementById('tunnel');
    if (!canvas || !section) return;
    const ctx = canvas.getContext('2d');

    const speedSlider = document.getElementById('tunnel-speed');
    const warpBtn = document.getElementById('btn-tunnel-warp');
    const distEl = document.getElementById('tunnel-dist');
    const nameEl = document.getElementById('tunnel-landmark');
    const speedLabel = document.getElementById('tunnel-speed-label');

    // Pre-warm all artwork canvases
    MILESTONES.forEach((m) => drawPlateArt(m.art, 240, 160));

    let w = 1100, h = 560;
    let zPos = 0; // continuous flight depth
    let baseSpeed = 0.012;
    let warpHeld = false;
    let warpFactor = 0; // smoothed 0..1
    let visible = false;
    let mouseX = 0, mouseY = 0;
    let hitPlates = [];

    const RINGS = 12;
    const PLATES_PER_RING = 8;
    const Z_DEPTH = RINGS * 1.0;

    // Radial warp star streaks
    const stars = Array.from({ length: 140 }, (_, i) => ({
      a: hash(i * 3.1) * Math.PI * 2,
      r: 0.14 + hash(i * 7.7) * 0.92,
      z: hash(i * 11.3) * Z_DEPTH,
      c: i % 5 === 0 ? '#e0a458' : '#f1ede4'
    }));

    function resize() {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = rect.width;
      h = rect.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    if (speedSlider) {
      speedSlider.addEventListener('input', () => {
        baseSpeed = 0.002 + (parseFloat(speedSlider.value) / 100) * 0.055;
      });
    }

    function setWarp(on) {
      warpHeld = on;
      if (warpBtn) warpBtn.classList.toggle('active', on);
      if (on && window.AphelionAudio && window.AphelionAudio.warpPulse) {
        window.AphelionAudio.warpPulse(0.85);
      }
    }

    if (warpBtn) {
      warpBtn.addEventListener('pointerdown', () => setWarp(true));
      warpBtn.addEventListener('pointerup', () => setWarp(false));
      warpBtn.addEventListener('pointerleave', () => setWarp(false));
      warpBtn.addEventListener('click', () => {
        // Toggle click convenience if tapped briefly
      });
    }

    canvas.addEventListener('mousemove', (e) => {
      const rect = canvas.getBoundingClientRect();
      mouseX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      mouseY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    });
    canvas.addEventListener('mouseleave', () => { mouseX = 0; mouseY = 0; });

    canvas.addEventListener('wheel', (e) => {
      if (Math.abs(e.deltaY) < 4) return;
      e.preventDefault();
      zPos = (zPos + e.deltaY * 0.005 + Z_DEPTH * 10) % Z_DEPTH;
      if (window.AphelionAudio && window.AphelionAudio.warpPulse) {
        window.AphelionAudio.warpPulse(Math.min(1, Math.abs(e.deltaY) / 160));
      }
    }, { passive: false });

    canvas.addEventListener('click', (e) => {
      const rect = canvas.getBoundingClientRect();
      const px = e.clientX - rect.left;
      const py = e.clientY - rect.top;
      for (let i = hitPlates.length - 1; i >= 0; i--) {
        const hp = hitPlates[i];
        if (px >= hp.x && px <= hp.x + hp.w && py >= hp.y && py <= hp.y + hp.h) {
          if (window.AphelionOpenFact) window.AphelionOpenFact(hp.factId);
          return;
        }
      }
    });

    function frame() {
      requestAnimationFrame(frame);
      if (!visible) return;

      warpFactor += ((warpHeld ? 1 : 0) - warpFactor) * 0.08;
      const speed = baseSpeed + warpFactor * 0.14;
      zPos = (zPos + speed) % Z_DEPTH;

      const cx = w * 0.5 - mouseX * 42;
      const cy = h * 0.5 - mouseY * 26;
      const focal = Math.min(w, h) * (0.78 - warpFactor * 0.14);
      const ringRadius = Math.min(w, h) * 0.72;

      ctx.fillStyle = '#050608';
      ctx.fillRect(0, 0, w, h);

      // Radial deep center glow
      const glow = ctx.createRadialGradient(cx, cy, 4, cx, cy, Math.max(w, h) * 0.62);
      glow.addColorStop(0, warpFactor > 0.2 ? 'rgba(224,164,88,0.22)' : 'rgba(125,167,196,0.09)');
      glow.addColorStop(0.55, 'rgba(7,8,12,0.12)');
      glow.addColorStop(1, 'rgba(5,6,8,0.92)');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, w, h);

      // Radial warp streaks
      for (const s of stars) {
        let dz = (s.z - zPos + Z_DEPTH * 10) % Z_DEPTH;
        if (dz < 0.08) dz += Z_DEPTH;
        const p1 = focal / (dz + 0.15);
        const tail = 0.06 + speed * 4.2 + warpFactor * 0.9;
        const p2 = focal / (dz + 0.15 + tail);
        const x1 = cx + Math.cos(s.a) * s.r * ringRadius * 1.8 * p1 * 0.0055;
        const y1 = cy + Math.sin(s.a) * s.r * ringRadius * 1.8 * p1 * 0.0055;
        const x2 = cx + Math.cos(s.a) * s.r * ringRadius * 1.8 * p2 * 0.0055;
        const y2 = cy + Math.sin(s.a) * s.r * ringRadius * 1.8 * p2 * 0.0055;
        const alpha = Math.max(0, Math.min(0.85, (1 - dz / Z_DEPTH) * (0.35 + warpFactor * 0.55)));
        ctx.strokeStyle = s.c === '#e0a458'
          ? `rgba(224,164,88,${alpha.toFixed(2)})`
          : `rgba(241,237,228,${alpha.toFixed(2)})`;
        ctx.lineWidth = 1 + warpFactor * 1.2;
        ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
      }

      // Draw circular plate rings back-to-front!
      const drawList = [];
      for (let r = 0; r < RINGS; r++) {
        let dz = (r - zPos + Z_DEPTH * 10) % Z_DEPTH;
        if (dz < 0.12) continue;
        drawList.push({ r, dz, milestone: MILESTONES[r % MILESTONES.length] });
      }
      drawList.sort((a, b) => b.dz - a.dz);

      hitPlates = [];
      for (const ring of drawList) {
        const scale = focal / (ring.dz * 1.9 + 0.52);
        const rad = ringRadius * scale * 0.0046;
        const fog = Math.max(0, Math.min(1, 1 - ring.dz / Z_DEPTH));
        const plateW = Math.max(22, 238 * scale * 0.0042);
        const plateH = plateW * (0.64 + warpFactor * 0.24);

        for (let p = 0; p < PLATES_PER_RING; p++) {
          const ms = MILESTONES[(ring.r * 5 + p * 3) % MILESTONES.length];
          const art = drawPlateArt(ms.art, 240, 160);
          const ang = (p / PLATES_PER_RING) * Math.PI * 2 + ring.r * 0.36 + zPos * 0.06;
          const px = cx + Math.cos(ang) * rad;
          const py = cy + Math.sin(ang) * rad;

          // Cull off-screen
          if (px + plateW < -60 || px - plateW > w + 60 || py + plateH < -60 || py - plateH > h + 60) continue;

          ctx.save();
          ctx.translate(px, py);
          ctx.rotate(ang + Math.PI / 2);
          ctx.globalAlpha = Math.max(0.08, Math.min(0.96, fog * fog * 1.45));
          ctx.drawImage(art, -plateW * 0.5, -plateH * 0.5, plateW, plateH);
          ctx.strokeStyle = 'rgba(241, 237, 228, 0.22)';
          ctx.lineWidth = 1;
          ctx.strokeRect(-plateW * 0.5, -plateH * 0.5, plateW, plateH);
          ctx.restore();

          if (ring.dz > 0.45 && ring.dz < 4.5) {
            hitPlates.push({
              x: px - plateW * 0.5, y: py - plateH * 0.5, w: plateW, h: plateH,
              factId: ms.factId
            });
          }
        }
      }

      // Live nearest milestone HUD update
      const curIdx = Math.floor((zPos + 0.5) % MILESTONES.length);
      const cur = MILESTONES[curIdx];
      if (nameEl) nameEl.textContent = cur.title;
      if (distEl) distEl.textContent = cur.dist;
      if (speedLabel) {
        const warpC = (speed / 0.012).toFixed(1);
        speedLabel.textContent = `${warpC}× drift`;
      }
    }

    const io = new IntersectionObserver((entries) => {
      visible = entries.some((e) => e.isIntersecting);
      if (visible) resize();
    }, { threshold: 0.05 });
    io.observe(section);

    window.addEventListener('resize', resize);
    resize();
    frame();
  }

  window.AphelionTunnel = { init };
})();
