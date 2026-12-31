/* APHELION — Interactive Constellation Observatory
   Real relative coordinates, magnitudes, spectral hues, light-year distances,
   and proper-motion drift vectors for 8 iconic constellations.
   Features:
   - Sequential starlight draw-on choreography + traveling edge pulses
   - Real 3D light-year depth rotation (drag or toggle 3D View!)
   - ±100,000-year proper motion time-lapse scrubber & autoplay
   - Polaris navigation sightline arc (Big Dipper & Cassiopeia)
   - Interactive reticle hover tooltip + spectral-tuned star chimes */

(function () {
  const CONSTELLATIONS = [
    {
      id: 'big-dipper',
      name: 'Big Dipper',
      latin: 'Ursa Major asterism',
      season: 'Circumpolar (Northern sky)',
      guide: {
        from: [0, 1], // Merak -> Dubhe -> Polaris!
        target: { x: 0.25, y: 0.14, name: 'Polaris', distLy: 433, color: '#f5e6bd', mag: 1.98, type: 'F7Ib supergiant', note: 'Sits less than 0.7° from the North Celestial Pole.' },
        angleText: '28° north to Polaris'
      },
      fact: 'Five of the seven Dipper stars travel together through space; Dubhe and Alkaid drift the opposite way, reshaping the ladle over 100,000 years.',
      stars: [
        // [x, y, name, mag, distLy, color, vxDrift, vyDrift, type, note]
        // Coordinates normalized cleanly to [0..1]
        { x: 0.22, y: 0.56, name: 'Merak',   mag: 2.37, distLy: 79.7,  color: '#dce9ff', dx:  0.055, dy: -0.025, type: 'A1V white star',  note: 'Part of the Ursa Major Moving Group.' },
        { x: 0.23, y: 0.36, name: 'Dubhe',   mag: 1.79, distLy: 123,   color: '#f7c58a', dx: -0.095, dy:  0.032, type: 'K0III orange giant', note: 'Pointer star #1 — drifting opposite its neighbors!' },
        { x: 0.42, y: 0.42, name: 'Megrez',  mag: 3.31, distLy: 80.5,  color: '#d8e6ff', dx:  0.062, dy: -0.020, type: 'A3V main sequence', note: 'Faintest of the seven; links bowl to handle.' },
        { x: 0.41, y: 0.60, name: 'Phecda',  mag: 2.44, distLy: 83.2,  color: '#dce9ff', dx:  0.058, dy: -0.018, type: 'A0Ve blue-white', note: 'Spins rapidly enough to bulge at its equator.' },
        { x: 0.57, y: 0.46, name: 'Alioth',  mag: 1.77, distLy: 82.6,  color: '#e5eeff', dx:  0.065, dy: -0.028, type: 'A1IIIp variable', note: 'Brightest star in the Big Dipper.' },
        { x: 0.70, y: 0.49, name: 'Mizar',   mag: 2.23, distLy: 82.9,  color: '#d8e6ff', dx:  0.066, dy: -0.026, type: 'Quadruple system', note: 'Famous double with Alcor — actually a 6-star system!' },
        { x: 0.85, y: 0.62, name: 'Alkaid',  mag: 1.86, distLy: 103.9, color: '#bfd8ff', dx: -0.088, dy: -0.035, type: 'B3V blue giant',  note: 'Hot young blue star racing opposite the bowl.' }
      ],
      edges: [[0, 1], [1, 2], [2, 3], [3, 0], [2, 4], [4, 5], [5, 6]],
      extras: [
        { x: 0.713, y: 0.466, name: 'Alcor', mag: 4.0, distLy: 81.7, color: '#e8efff', type: 'Binary companion', note: 'Ancient eyesight test paired with Mizar.' }
      ]
    },
    {
      id: 'orion',
      name: 'Orion',
      latin: 'The Hunter',
      season: 'Winter (Both hemispheres)',
      fact: 'Orion’s Belt looks tightly linked from Earth — yet Alnilam sits over twice as far away as its two neighboring belt stars.',
      stars: [
        { x: 0.34, y: 0.22, name: 'Betelgeuse', mag: 0.42, distLy: 548,  color: '#eb8c54', dx:  0.018, dy:  0.008, type: 'M1-2 red supergiant', note: 'Wide enough to swallow Mars’s orbit; expected to go supernova.' },
        { x: 0.64, y: 0.26, name: 'Bellatrix',  mag: 1.64, distLy: 250,  color: '#c9ddff', dx: -0.010, dy: -0.012, type: 'B2III blue giant',    note: 'Much closer than Betelgeuse despite similar apparent height.' },
        { x: 0.44, y: 0.50, name: 'Alnitak',    mag: 1.77, distLy: 1260, color: '#bdd7ff', dx:  0.004, dy:  0.004, type: 'O9.5I triple system', note: 'Sits right beside the dark Horsehead Nebula.' },
        { x: 0.50, y: 0.52, name: 'Alnilam',    mag: 1.69, distLy: 2000, color: '#b8d4ff', dx:  0.000, dy:  0.002, type: 'B0Ia blue supergiant', note: 'Over 500,000 times more luminous than our Sun!' },
        { x: 0.56, y: 0.54, name: 'Mintaka',    mag: 2.23, distLy: 1200, color: '#c4dcff', dx: -0.004, dy:  0.000, type: 'Multiple O/B system', note: 'Straddles the celestial equator almost dead-on.' },
        { x: 0.37, y: 0.80, name: 'Saiph',      mag: 2.09, distLy: 650,  color: '#c4dcff', dx:  0.006, dy: -0.006, type: 'B0.5Ia supergiant',   note: 'Blue supergiant hotter than Rigel.' },
        { x: 0.66, y: 0.78, name: 'Rigel',      mag: 0.13, distLy: 863,  color: '#a8cbff', dx:  0.004, dy: -0.004, type: 'B8Ia blue supergiant', note: 'Shines roughly 120,000 times brighter than the Sun.' },
        { x: 0.49, y: 0.15, name: 'Meissa',     mag: 3.39, distLy: 1100, color: '#c8ddff', dx:  0.002, dy:  0.004, type: 'O8III giant',         note: 'Marks Orion’s head above the glowing shoulders.' }
      ],
      edges: [[7, 0], [7, 1], [0, 1], [0, 2], [1, 4], [2, 3], [3, 4], [2, 5], [4, 6], [5, 6]],
      nebula: { x: 0.51, y: 0.64, r: 22, label: 'M42 Orion Nebula' }
    },
    {
      id: 'cassiopeia',
      name: 'Cassiopeia',
      latin: 'The Queen',
      season: 'Circumpolar (Northern sky)',
      guide: {
        from: [2, 0],
        target: { x: 0.48, y: 0.14, name: 'Polaris', distLy: 433, color: '#f5e6bd', mag: 1.98, type: 'F7Ib supergiant', note: 'Cassiopeia sits directly opposite the Big Dipper across Polaris.' },
        angleText: 'Opposite the Dipper'
      },
      fact: 'From Alpha Centauri (4.37 light-years away), our own Sun would appear as a bright extra zigzag star tacked onto Cassiopeia’s W!',
      stars: [
        { x: 0.20, y: 0.56, name: 'Caph',   mag: 2.28, distLy: 54.7, color: '#f5ebd1', dx:  0.082, dy: -0.044, type: 'F2III-IV giant',    note: 'Sweeps right across the galactic edge.' },
        { x: 0.36, y: 0.72, name: 'Schedar', mag: 2.24, distLy: 228,  color: '#f2be7e', dx:  0.032, dy: -0.018, type: 'K0IIIa orange giant', note: 'Over 40 times wider than our Sun.' },
        { x: 0.51, y: 0.49, name: 'Gamma Cas', mag: 2.15, distLy: 550, color: '#b8d4ff', dx:  0.015, dy: -0.005, type: 'B0.5IVpe eruptive', note: 'Unpredictably flings glowing gas disks from fast spin.' },
        { x: 0.66, y: 0.70, name: 'Ruchbah', mag: 2.68, distLy: 99.4, color: '#dce9ff', dx:  0.025, dy: -0.012, type: 'A5Vv eclipsing',   note: 'Dims slightly every 2 years in an eclipse.' },
        { x: 0.80, y: 0.45, name: 'Segin',   mag: 3.35, distLy: 410,  color: '#bfd8ff', dx:  0.018, dy: -0.010, type: 'B3III blue giant',  note: 'Most remote standard peak of the W.' }
      ],
      edges: [[0, 1], [1, 2], [2, 3], [3, 4]]
    },
    {
      id: 'scorpius',
      name: 'Scorpius',
      latin: 'The Scorpion',
      season: 'Summer (Southern & Northern)',
      fact: 'Antares glows deep ember-red at the scorpion’s heart — a dying supergiant 680 times wider than the Sun, rivaling Betelgeuse.',
      stars: [
        { x: 0.25, y: 0.22, name: 'Graffias', mag: 2.62, distLy: 404, color: '#c4dcff', dx: -0.015, dy: -0.010, type: 'Multiple B system', note: 'Top claw prong of Scorpius.' },
        { x: 0.20, y: 0.34, name: 'Dschubba', mag: 2.29, distLy: 440, color: '#b8d4ff', dx: -0.012, dy: -0.012, type: 'B0.3IV shell star', note: 'Brightened dramatically during a 2000 outburst.' },
        { x: 0.23, y: 0.46, name: 'Pi Sco',   mag: 2.89, distLy: 590, color: '#bfd8ff', dx: -0.010, dy: -0.012, type: 'Triple blue star',  note: 'Forms the scorpion’s front arc.' },
        { x: 0.38, y: 0.38, name: 'Antares',  mag: 0.96, distLy: 550, color: '#e67848', dx: -0.014, dy: -0.018, type: 'M1.5Iab supergiant', note: 'Means “rival of Mars” — nearly 700× Sun diameter!' },
        { x: 0.48, y: 0.56, name: 'Epsilon Sco', mag: 2.29, distLy: 63.7, color: '#f0b878', dx: -0.095, dy: -0.032, type: 'K1III orange giant', note: 'Fastest mover in Scorpius — much closer than Antares!' },
        { x: 0.54, y: 0.72, name: 'Zeta Sco', mag: 3.62, distLy: 5700, color: '#c4dcff', dx: -0.004, dy: -0.004, type: 'B1Ia hypergiant',  note: 'One of the brightest stars in the Milky Way.' },
        { x: 0.65, y: 0.80, name: 'Sargas',   mag: 1.86, distLy: 300, color: '#f2e4bd', dx: -0.018, dy:  0.006, type: 'F0II bright giant', note: 'Sweeps the southern curve of the tail.' },
        { x: 0.78, y: 0.74, name: 'Shaula',   mag: 1.62, distLy: 570, color: '#b4d2ff', dx: -0.012, dy: -0.006, type: 'B2IV triple',       note: 'The raised venomous stinger.' },
        { x: 0.75, y: 0.66, name: 'Lesath',   mag: 2.70, distLy: 580, color: '#bfd8ff', dx: -0.012, dy: -0.006, type: 'B2IV blue star',    note: 'Paired right beside Shaula at the stinger tip.' }
      ],
      edges: [[0, 3], [1, 3], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8]]
    },
    {
      id: 'cygnus',
      name: 'Cygnus',
      latin: 'The Northern Cross',
      season: 'Summer–Autumn (Northern sky)',
      fact: 'Deneb anchors the swan’s tail over 2,600 light-years away — yet still shines brilliantly because it outputs ~196,000 Suns of light.',
      stars: [
        { x: 0.50, y: 0.19, name: 'Deneb',    mag: 1.25, distLy: 2615, color: '#e2eeff', dx:  0.002, dy:  0.002, type: 'A2Ia supergiant', note: 'Could outshine a full moon if brought as close as Sirius.' },
        { x: 0.50, y: 0.44, name: 'Sadr',     mag: 2.23, distLy: 1800, color: '#f7eccb', dx:  0.002, dy:  0.000, type: 'F8Ib supergiant', note: 'Crossroads immersed in bright Milky Way clouds.' },
        { x: 0.25, y: 0.41, name: 'Gienah',   mag: 2.48, distLy: 72.7, color: '#f2bd7c', dx:  0.032, dy: -0.046, type: 'K0III orange giant', note: 'Far closer than Deneb & Sadr!' },
        { x: 0.74, y: 0.49, name: 'Fawaris',  mag: 2.87, distLy: 165,  color: '#d8e6ff', dx:  0.024, dy:  0.020, type: 'B9.5III triple',  note: 'Marks the eastern wingtip.' },
        { x: 0.51, y: 0.79, name: 'Albireo',  mag: 3.05, distLy: 430,  color: '#e5a95c', dx: -0.008, dy: -0.012, type: 'Gold & blue pair', note: 'Famous color-contrast double through any small telescope.' }
      ],
      edges: [[0, 1], [1, 4], [2, 1], [1, 3]]
    },
    {
      id: 'crux',
      name: 'Crux',
      latin: 'Southern Cross',
      season: 'Circumpolar (Southern sky)',
      fact: 'Smallest of all 88 official constellations — yet four dazzling blue-white stars make it the premier navigation compass below the equator.',
      stars: [
        { x: 0.50, y: 0.22, name: 'Gacrux',  mag: 1.63, distLy: 88.6, color: '#ec9c62', dx:  0.018, dy: -0.088, type: 'M3.5III red giant', note: 'Nearest red giant star to our Sun.' },
        { x: 0.50, y: 0.77, name: 'Acrux',   mag: 0.76, distLy: 320,  color: '#b0ceff', dx: -0.020, dy: -0.012, type: 'Multiple B system', note: 'Points straight toward the South Celestial Pole.' },
        { x: 0.28, y: 0.46, name: 'Mimosa',  mag: 1.25, distLy: 280,  color: '#b4d2ff', dx: -0.024, dy: -0.012, type: 'B0.5III giant',     note: 'Beside the sparkling Jewel Box star cluster.' },
        { x: 0.72, y: 0.49, name: 'Imai',    mag: 2.75, distLy: 345,  color: '#c2dbff', dx: -0.018, dy: -0.010, type: 'B2IV blue star',    note: 'Cross-beam tip on the western edge.' }
      ],
      edges: [[0, 1], [2, 3]]
    },
    {
      id: 'lyra',
      name: 'Lyra',
      latin: 'The Harp',
      season: 'Summer (Northern sky)',
      fact: 'Vega was Earth’s North Star 14,000 years ago — and thanks to Earth’s slow 25,770-year wobble, it will take back the crown around 13,727 CE.',
      stars: [
        { x: 0.46, y: 0.24, name: 'Vega',     mag: 0.03, distLy: 25.0, color: '#c4e0ff', dx:  0.056, dy:  0.072, type: 'A0Va sapphire star', note: 'Spins every 12.5 hrs, flattening itself into an oblate egg.' },
        { x: 0.36, y: 0.38, name: 'Epsilon Lyr', mag: 4.6, distLy: 162, color: '#dce9ff', dx:  0.014, dy:  0.012, type: 'Double-double',    note: 'Two binary pairs orbiting one another.' },
        { x: 0.56, y: 0.42, name: 'Zeta Lyr', mag: 4.3,  distLy: 156,  color: '#e5eeff', dx:  0.010, dy:  0.008, type: 'Am binary pair',    note: 'Hinges the harp’s upper bridge.' },
        { x: 0.42, y: 0.68, name: 'Sheliak',  mag: 3.52, distLy: 960,  color: '#bfd8ff', dx:  0.002, dy:  0.002, type: 'Eclipsing binary',  note: 'Two stars swapping glowing gas streams.' },
        { x: 0.62, y: 0.72, name: 'Sulafat',  mag: 3.25, distLy: 620,  color: '#c8ddff', dx:  0.004, dy:  0.000, type: 'B9III blue giant',  note: 'Brackets the glowing Ring Nebula M57.' }
      ],
      edges: [[0, 2], [2, 1], [2, 4], [4, 3], [3, 2]],
      ringNebula: { x: 0.52, y: 0.70, label: 'M57 Ring Nebula' }
    },
    {
      id: 'leo',
      name: 'Leo',
      latin: 'The Lion',
      season: 'Spring (Both hemispheres)',
      fact: 'Regulus whips around its own axis once every 15.9 hours — barely shy of tearing itself apart into glowing plasma.',
      stars: [
        { x: 0.68, y: 0.72, name: 'Regulus',  mag: 1.35, distLy: 79.3, color: '#c4dcff', dx: -0.072, dy:  0.004, type: 'B8IV quadruple',     note: 'Rapid spinner flattened ~32% wider at its equator!' },
        { x: 0.66, y: 0.54, name: 'Eta Leo',  mag: 3.48, distLy: 1270, color: '#e2ecff', dx: -0.004, dy:  0.000, type: 'A0Ib supergiant',    note: 'Over 15× farther than Regulus right below it.' },
        { x: 0.60, y: 0.42, name: 'Algieba',  mag: 2.08, distLy: 130,  color: '#f2bd7c', dx:  0.068, dy: -0.032, type: 'Binary gold giants', note: 'Rich golden double framing the Sickle.' },
        { x: 0.68, y: 0.28, name: 'Adhafera', mag: 3.43, distLy: 274,  color: '#e8e8df', dx: -0.014, dy: -0.006, type: 'F0III giant',        note: 'Top curve of the lion’s mane.' },
        { x: 0.78, y: 0.26, name: 'Rasalas',  mag: 3.88, distLy: 133,  color: '#f0b878', dx:  0.012, dy: -0.006, type: 'K2III giant',        note: 'Marks the lion’s outstretched muzzle.' },
        { x: 0.42, y: 0.44, name: 'Zosma',    mag: 2.56, distLy: 58.4, color: '#dce9ff', dx:  0.035, dy: -0.025, type: 'A4V fast spinner',   note: 'Sits high along the lion’s back.' },
        { x: 0.24, y: 0.60, name: 'Denebola', mag: 2.14, distLy: 35.9, color: '#e5eeff', dx: -0.098, dy: -0.022, type: 'A3V dusty debris',   note: 'Surrounded by a glowing ring of icy asteroid dust.' }
      ],
      edges: [[0, 1], [1, 2], [2, 3], [3, 4], [2, 5], [5, 6], [6, 0]]
    }
  ];

  function initConstellations() {
    const canvas = document.getElementById('constellation-canvas');
    const tabsEl = document.getElementById('constellation-tabs');
    const metaTitle = document.getElementById('const-title');
    const metaLatin = document.getElementById('const-latin');
    const metaFact = document.getElementById('const-fact');
    const btn3d = document.getElementById('btn-const-3d');
    const btnGuide = document.getElementById('btn-const-guide');
    const btnPlay = document.getElementById('btn-const-play');
    const timeRange = document.getElementById('const-time');
    const timeLabel = document.getElementById('const-time-label');
    const hudName = document.getElementById('const-star-name');
    const hudMeta = document.getElementById('const-star-meta');
    const hudNote = document.getElementById('const-star-note');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let activeIdx = 0;
    let drawProgress = 0;
    let depthTarget = 0;
    let depthBlend = 0;
    let yaw = 0;
    let yawTarget = 0;
    let pitch = 0;
    let pitchTarget = 0;
    let dragging = false;
    let lastDrag = { x: 0, y: 0 };
    let showGuide = true;
    let timeYears = 0; // -100000 .. +100000
    let playing = false;
    let playDir = 1;
    let hoveredStar = null;
    let lastHoverName = null;
    let w = 0, h = 0, dpr = 1;
    let tick = 0;

    // Fine background observatory dust stars
    const bgStars = Array.from({ length: 180 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: 0.4 + Math.random() * 1.15,
      a: 0.12 + Math.random() * 0.42,
      ph: Math.random() * Math.PI * 2
    }));

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      const r = canvas.getBoundingClientRect();
      w = r.width || 900;
      h = r.height || 520;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();
    window.addEventListener('resize', resize);

    function syncMeta() {
      const c = CONSTELLATIONS[activeIdx];
      metaTitle.textContent = c.name;
      metaLatin.textContent = `${c.latin} · ${c.season}`;
      metaFact.textContent = c.fact;
      btnGuide.style.display = c.guide ? '' : 'none';
      btnGuide.classList.toggle('active', showGuide && !!c.guide);
      hudName.textContent = 'Hover any star';
      hudMeta.textContent = `${c.stars.length} main stars`;
      hudNote.textContent = depthTarget > 0.5
        ? 'Drag horizontally to orbit the constellation in true 3D light-year depth.'
        : 'Move the Year slider to watch stars drift over ±100,000 years.';
    }

    function renderTabs() {
      tabsEl.innerHTML = CONSTELLATIONS.map((c, i) =>
        `<button class="planet-btn ${i === activeIdx ? 'active' : ''}" data-cidx="${i}">${c.name}</button>`
      ).join('');
      tabsEl.querySelectorAll('.planet-btn').forEach((btn) => {
        btn.addEventListener('mouseenter', () => {
          if (window.AphelionAudio) window.AphelionAudio.hover(1.1);
        });
        btn.addEventListener('click', () => {
          activeIdx = Number(btn.dataset.cidx);
          drawProgress = 0;
          hoveredStar = null;
          lastHoverName = null;
          renderTabs();
          syncMeta();
          if (window.AphelionAudio) window.AphelionAudio.constellationTrace(CONSTELLATIONS[activeIdx].edges.length);
        });
      });
    }

    btn3d.addEventListener('click', () => {
      depthTarget = depthTarget > 0.5 ? 0 : 1;
      btn3d.classList.toggle('active', depthTarget > 0.5);
      btn3d.textContent = depthTarget > 0.5 ? 'Flat sky view' : '3D depth view';
      if (depthTarget > 0.5) {
        yawTarget = 0.68;
        pitchTarget = 0.22;
      } else {
        yawTarget = 0;
        pitchTarget = 0;
      }
      syncMeta();
      if (window.AphelionAudio) window.AphelionAudio.depthShift(depthTarget > 0.5);
    });

    btnGuide.addEventListener('click', () => {
      showGuide = !showGuide;
      btnGuide.classList.toggle('active', showGuide);
      if (window.AphelionAudio) window.AphelionAudio.tick();
    });

    function formatYear(y) {
      if (Math.abs(y) < 1500) return 'Today';
      return `${y > 0 ? '+' : ''}${Math.round(y / 1000).toLocaleString()}k yrs`;
    }

    timeRange.addEventListener('input', () => {
      timeYears = Number(timeRange.value);
      timeLabel.textContent = formatYear(timeYears);
      if (window.AphelionAudio) window.AphelionAudio.scrub((timeYears + 100000) / 200000);
    });

    btnPlay.addEventListener('click', () => {
      playing = !playing;
      btnPlay.classList.toggle('active', playing);
      btnPlay.textContent = playing ? 'Pause drift' : 'Play ±100k yrs';
      if (window.AphelionAudio) window.AphelionAudio.timeWarp(playing);
    });

    // Pointer drag for 3D depth orbit + hover hit testing
    canvas.addEventListener('pointerdown', (e) => {
      dragging = true;
      lastDrag = { x: e.clientX, y: e.clientY };
    });
    window.addEventListener('pointerup', () => { dragging = false; });

    let projectedStars = [];
    canvas.addEventListener('pointermove', (e) => {
      const r = canvas.getBoundingClientRect();
      const mx = e.clientX - r.left;
      const my = e.clientY - r.top;

      if (dragging && depthBlend > 0.1) {
        const dx = e.clientX - lastDrag.x;
        const dy = e.clientY - lastDrag.y;
        yawTarget += dx * 0.008;
        pitchTarget = Math.max(-0.85, Math.min(0.85, pitchTarget + dy * 0.006));
        lastDrag = { x: e.clientX, y: e.clientY };
        return;
      }

      // Hit-test nearest star within 24px
      let closest = null;
      let bestD = 24;
      for (const ps of projectedStars) {
        const d = Math.hypot(mx - ps.sx, my - ps.sy);
        if (d < bestD) { bestD = d; closest = ps; }
      }
      hoveredStar = closest;
      if (closest && closest.star.name !== lastHoverName) {
        lastHoverName = closest.star.name;
        hudName.textContent = closest.star.name;
        hudMeta.textContent = `${closest.star.distLy.toLocaleString()} light-years · ${closest.star.type}`;
        hudNote.textContent = closest.star.note;
        if (window.AphelionAudio) window.AphelionAudio.starChime(closest.star.mag, closest.star.color);
      } else if (!closest && lastHoverName !== null) {
        lastHoverName = null;
      }
    });

    canvas.addEventListener('pointerleave', () => {
      hoveredStar = null;
      lastHoverName = null;
    });

    // Helper: project a star with proper motion + 3D light-year depth!
    function projectStar(s, minLog, maxLog) {
      const driftFrac = timeYears / 100000;
      const nx = s.x + (s.dx || 0) * driftFrac - 0.5;
      const ny = s.y + (s.dy || 0) * driftFrac - 0.5;
      const logD = Math.log10(Math.max(15, s.distLy));
      const nzNorm = ((logD - minLog) / Math.max(0.1, maxLog - minLog)) - 0.5;
      const nz = nzNorm * 0.72 * depthBlend;

      const cosY = Math.cos(yaw), sinY = Math.sin(yaw);
      const cosP = Math.cos(pitch), sinP = Math.sin(pitch);

      const x1 = nx * cosY - nz * sinY;
      const z1 = nx * sinY + nz * cosY;
      const y2 = ny * cosP - z1 * sinP;
      const z2 = ny * sinP + z1 * cosP;

      const persp = 1.9 / (1.9 + z2 * depthBlend * 1.1);
      const sx = w * 0.5 + x1 * Math.min(w * 0.80, h * 1.18) * persp;
      const sy = h * 0.52 + y2 * Math.min(h * 0.82, w * 0.54) * persp;
      return { sx, sy, depth: persp, z: z2, flatSx: w * 0.5 + nx * Math.min(w * 0.80, h * 1.18), flatSy: h * 0.52 + ny * Math.min(h * 0.82, w * 0.54) };
    }

    // Fine 4-point diffraction star glow (restrained, astronomical!)
    function drawStar(sx, sy, star, isHover, isExtra = false) {
      const size = Math.max(1.8, (isExtra ? 2.1 : 5.4 - star.mag * 0.92));
      const twinkle = 0.9 + Math.sin(tick * 0.04 + sx * 0.05) * 0.1;

      // Soft localized halo
      const haloR = size * (isHover ? 5.6 : 4.2);
      const g = ctx.createRadialGradient(sx, sy, 0, sx, sy, haloR);
      g.addColorStop(0, star.color);
      g.addColorStop(0.28, star.color + '66');
      g.addColorStop(1, 'rgba(7,7,8,0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(sx, sy, haloR, 0, Math.PI * 2);
      ctx.fill();

      // Delicate 4-point diffraction spikes on bright stars
      if (star.mag < 2.5) {
        const sp = size * (isHover ? 4.4 : 3.2) * twinkle;
        ctx.strokeStyle = star.color + '99';
        ctx.lineWidth = 0.9;
        ctx.beginPath();
        ctx.moveTo(sx - sp, sy); ctx.lineTo(sx + sp, sy);
        ctx.moveTo(sx, sy - sp); ctx.lineTo(sx, sy + sp);
        ctx.stroke();
      }

      // Crisp core star disc
      ctx.fillStyle = '#fffef8';
      ctx.beginPath();
      ctx.arc(sx, sy, size * 0.62, 0, Math.PI * 2);
      ctx.fill();

      // Hover reticle ring
      if (isHover) {
        ctx.strokeStyle = '#e0a458';
        ctx.lineWidth = 1.25;
        ctx.beginPath();
        ctx.arc(sx, sy, size + 10, 0, Math.PI * 2);
        ctx.stroke();
      }
    }

    function render() {
      tick++;
      const c = CONSTELLATIONS[activeIdx];

      // Smooth autoplay time drift
      if (playing) {
        timeYears += playDir * 950;
        if (timeYears >= 100000) { timeYears = 100000; playDir = -1; }
        if (timeYears <= -100000) { timeYears = -100000; playDir = 1; }
        timeRange.value = Math.round(timeYears);
        timeLabel.textContent = formatYear(timeYears);
      }

      // Gentle autonomous 3D orbit when in depth mode and not dragging
      if (depthTarget > 0.5 && !dragging) {
        yawTarget += 0.0022;
      }

      depthBlend += (depthTarget - depthBlend) * 0.075;
      yaw += (yawTarget - yaw) * 0.08;
      pitch += (pitchTarget - pitch) * 0.08;
      drawProgress = Math.min(1, drawProgress + 0.018);

      ctx.clearRect(0, 0, w, h);

      // Subtle deep-observatory radial backdrop & faint equatorial ring
      const bg = ctx.createRadialGradient(w * 0.5, h * 0.5, 40, w * 0.5, h * 0.5, w * 0.56);
      bg.addColorStop(0, 'rgba(20, 26, 36, 0.42)');
      bg.addColorStop(1, 'rgba(7, 7, 8, 0)');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      // Subtle astrolabe measurement rings
      ctx.save();
      ctx.strokeStyle = 'rgba(241, 237, 228, 0.045)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(w * 0.5, h * 0.52, Math.min(w, h) * 0.36, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([2, 6]);
      ctx.beginPath();
      ctx.arc(w * 0.5, h * 0.52, Math.min(w, h) * 0.46, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      // Background parallax stars
      for (let i = 0; i < bgStars.length; i++) {
        const s = bgStars[i];
        const px = ((s.x * w - yaw * 24) % w + w) % w;
        const py = ((s.y * h - pitch * 18) % h + h) % h;
        const tw = 0.68 + Math.sin(tick * 0.025 + s.ph) * 0.32;
        ctx.fillStyle = `rgba(241, 237, 228, ${(s.a * tw).toFixed(3)})`;
        ctx.fillRect(px, py, s.r, s.r);
      }

      // Compute log distance range for true relative 3D depth separation
      const dists = c.stars.map((s) => Math.log10(Math.max(15, s.distLy)));
      const minLog = Math.min(...dists);
      const maxLog = Math.max(...dists);

      projectedStars = c.stars.map((s) => ({
        star: s,
        ...projectStar(s, minLog, maxLog)
      }));

      // If in 3D depth mode, draw delicate vertical drop lines from sky plane to real depth!
      if (depthBlend > 0.06) {
        ctx.save();
        ctx.setLineDash([2, 4]);
        projectedStars.forEach((ps) => {
          ctx.strokeStyle = `rgba(125, 167, 196, ${(0.28 * depthBlend).toFixed(2)})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(ps.flatSx, ps.flatSy);
          ctx.lineTo(ps.sx, ps.sy);
          ctx.stroke();
          ctx.fillStyle = `rgba(125, 167, 196, ${(0.35 * depthBlend).toFixed(2)})`;
          ctx.fillRect(ps.flatSx - 1.5, ps.flatSy - 1.5, 3, 3);
        });
        ctx.restore();
      }

      // Draw optional deep-sky nebula accents (Orion M42, Lyra M57 Ring Nebula)
      if (c.nebula) {
        const np = projectStar({ x: c.nebula.x, y: c.nebula.y, distLy: 1344, dx: 0, dy: 0 }, minLog, maxLog);
        const ng = ctx.createRadialGradient(np.sx, np.sy, 2, np.sx, np.sy, c.nebula.r * 1.6);
        ng.addColorStop(0, 'rgba(224, 152, 168, 0.42)');
        ng.addColorStop(0.5, 'rgba(136, 168, 224, 0.18)');
        ng.addColorStop(1, 'rgba(7,7,8,0)');
        ctx.fillStyle = ng;
        ctx.beginPath();
        ctx.arc(np.sx, np.sy, c.nebula.r * 1.6, 0, Math.PI * 2);
        ctx.fill();
        ctx.font = '400 10px "IBM Plex Mono", monospace';
        ctx.fillStyle = 'rgba(241, 237, 228, 0.55)';
        ctx.fillText(c.nebula.label, np.sx + 18, np.sy + 3);
      }
      if (c.ringNebula) {
        const rp = projectStar({ x: c.ringNebula.x, y: c.ringNebula.y, distLy: 2570, dx: 0, dy: 0 }, minLog, maxLog);
        ctx.strokeStyle = 'rgba(148, 214, 210, 0.72)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.ellipse(rp.sx, rp.sy, 8, 5, -0.35, 0, Math.PI * 2);
        ctx.stroke();
        ctx.font = '400 10px "IBM Plex Mono", monospace';
        ctx.fillStyle = 'rgba(168, 224, 218, 0.72)';
        ctx.fillText(c.ringNebula.label, rp.sx + 14, rp.sy + 3);
      }

      // 1. Sequential draw-on constellation lines + traveling starlight pulse!
      const totalEdges = c.edges.length;
      const edgeFloat = drawProgress * totalEdges;
      for (let i = 0; i < totalEdges; i++) {
        const seg = Math.max(0, Math.min(1, edgeFloat - i));
        if (seg <= 0) continue;
        const [a, b] = c.edges[i];
        const p1 = projectedStars[a];
        const p2 = projectedStars[b];
        const ex = p1.sx + (p2.sx - p1.sx) * seg;
        const ey = p1.sy + (p2.sy - p1.sy) * seg;

        ctx.strokeStyle = depthBlend > 0.3 ? 'rgba(125, 167, 196, 0.52)' : 'rgba(241, 237, 228, 0.36)';
        ctx.lineWidth = 1.25;
        ctx.beginPath();
        ctx.moveTo(p1.sx, p1.sy);
        ctx.lineTo(ex, ey);
        ctx.stroke();

        // Subtle traveling light glint racing down completed edges!
        if (seg >= 1) {
          const pulseT = ((tick * 0.008 + i * 0.37) % 1);
          const lx = p1.sx + (p2.sx - p1.sx) * pulseT;
          const ly = p1.sy + (p2.sy - p1.sy) * pulseT;
          const pg = ctx.createRadialGradient(lx, ly, 0, lx, ly, 9);
          pg.addColorStop(0, 'rgba(224, 164, 88, 0.85)');
          pg.addColorStop(1, 'rgba(224, 164, 88, 0)');
          ctx.fillStyle = pg;
          ctx.beginPath();
          ctx.arc(lx, ly, 9, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // 2. Polaris guide-star navigation ray (Big Dipper & Cassiopeia!)
      if (showGuide && c.guide && drawProgress > 0.65 && depthBlend < 0.35) {
        const gA = projectedStars[c.guide.from[0]];
        const gB = projectedStars[c.guide.from[1]];
        const targetPos = projectStar({ ...c.guide.target, dx: 0, dy: 0 }, minLog, maxLog);
        const guideAlpha = Math.min(1, (drawProgress - 0.65) / 0.35) * (1 - depthBlend * 2.5);

        ctx.save();
        ctx.globalAlpha = guideAlpha;
        ctx.setLineDash([5, 6]);
        ctx.strokeStyle = 'rgba(224, 164, 88, 0.72)';
        ctx.lineWidth = 1.25;
        ctx.beginPath();
        ctx.moveTo(gA.sx, gA.sy);
        ctx.lineTo(gB.sx, gB.sy);
        ctx.lineTo(targetPos.sx, targetPos.sy);
        ctx.stroke();
        ctx.restore();

        drawStar(targetPos.sx, targetPos.sy, c.guide.target, false);
        ctx.font = '500 11px "IBM Plex Mono", monospace';
        ctx.fillStyle = `rgba(224, 164, 88, ${guideAlpha.toFixed(2)})`;
        ctx.fillText(`Polaris · ${c.guide.angleText}`, targetPos.sx + 16, targetPos.sy + 4);
      }

      // 3. Draw binary extra companions (e.g., Alcor beside Mizar!)
      if (c.extras) {
        c.extras.forEach((ex) => {
          const ep = projectStar({ ...ex, dx: 0.066, dy: -0.026 }, minLog, maxLog);
          drawStar(ep.sx, ep.sy, ex, false, true);
        });
      }

      // 4. Draw primary stars & crisp non-overlapping labels
      const labelOffsets = {
        Alnitak: { dx: -12, dy: -12, align: 'right' },
        Alnilam: { dx: 0,   dy: 22,  align: 'center' },
        Mintaka: { dx: 12,  dy: -10, align: 'left' }
      };
      projectedStars.forEach((ps) => {
        const isHov = hoveredStar && hoveredStar.star.name === ps.star.name;
        drawStar(ps.sx, ps.sy, ps.star, isHov);

        const off = labelOffsets[ps.star.name] || { dx: 12, dy: -8, align: 'left' };
        ctx.font = `${isHov ? '500' : '400'} 11px "IBM Plex Mono", monospace`;
        ctx.fillStyle = isHov ? '#e0a458' : 'rgba(241, 237, 228, 0.78)';
        ctx.textAlign = off.align;
        ctx.fillText(ps.star.name, ps.sx + off.dx, ps.sy + off.dy);

        if (depthBlend > 0.25 || isHov) {
          ctx.font = '400 10px "IBM Plex Mono", monospace';
          ctx.fillStyle = `rgba(125, 167, 196, ${(isHov ? 0.95 : depthBlend * 0.85).toFixed(2)})`;
          ctx.fillText(`${ps.star.distLy.toLocaleString()} ly`, ps.sx + off.dx, ps.sy + off.dy + 13);
        }
      });
      ctx.textAlign = 'left';

      // Corner HUD tag
      ctx.font = '400 11px "IBM Plex Mono", monospace';
      ctx.fillStyle = 'rgba(168, 162, 152, 0.65)';
      ctx.textAlign = 'left';
      ctx.fillText(depthBlend > 0.25 ? 'DRAG TO ORBIT 3D DEPTH' : `${c.name.toUpperCase()} · ${formatYear(timeYears).toUpperCase()}`, 20, 28);

      requestAnimationFrame(render);
    }

    renderTabs();
    syncMeta();
    requestAnimationFrame(render);
  }

  window.AphelionConstellations = { init: initConstellations };
})();
