/* APHELION — Deep-Space Spiral Gallery
   Inspired by the 3D "Spiral gallery" ribbon in the reference video.
   14 cosmic discoveries wrap into a giant helical cylinder around editorial
   display typography. Drag or scroll to spin with buttery inertia — click
   any discovery plate to open its full dossier in the Reading Drawer. */

(function () {
  const ITEMS = [
    { art: 'oumuamua', label: '1I/ʻOumuamua', sub: 'Interstellar scout', factId: 'oumuamua' },
    { art: 'wasp', label: 'WASP-76b', sub: '2,400 °C iron rain', factId: 'wasp-76b' },
    { art: 'glass-planet', label: 'HD 189733 b', sub: 'Mach 7 glass storms', factId: 'hd-189733b' },
    { art: 'lava-earth', label: '55 Cancri e', sub: 'Diamond mantle world', factId: 'cancri-55e' },
    { art: 'pillars', label: 'Pillars of Creation', sub: '5 ly gas nurseries', factId: 'pillars-of-creation' },
    { art: 'hoag', label: 'Hoag’s Object', sub: 'Perfect ring galaxy', factId: 'hoags-object' },
    { art: 'void', label: 'Boötes Void', sub: '330M ly empty sphere', factId: 'bootes-void' },
    { art: 'jades', label: 'JADES-GS-z14-0', sub: '290M yrs post-Bang', factId: 'jades-gs-z14' },
    { art: 'laniakea', label: 'Laniakea', sub: '100,000 galaxies', factId: 'laniakea' },
    { art: 'tabby', label: 'Tabby’s Star', sub: '22% mystery dips', factId: 'tabbys-star' },
    { art: 'pulsar', label: 'PSR J1748', sub: '716 spins / second', factId: 'psr-j1748' },
    { art: 'starburst', label: 'Cigar Galaxy M82', sub: '10× starbirth rate', factId: 'm82-starburst' },
    { art: 'cmb', label: 'CMB Cold Spot', sub: '−70 µK relic bruise', factId: 'cmb-cold-spot' },
    { art: 'voyager', label: 'Voyager 1', sub: '24.9B km out', factId: 'voyager-heliopause' }
  ];

  function init() {
    const section = document.getElementById('spiral');
    const stage = document.getElementById('spiral-stage');
    const world = document.getElementById('spiral-world');
    const autoBtn = document.getElementById('btn-spiral-auto');
    const activeTitle = document.getElementById('spiral-active-title');
    const activeSub = document.getElementById('spiral-active-sub');
    if (!section || !stage || !world) return;

    const artFn = window.AphelionSpaceArt ? window.AphelionSpaceArt.drawPlateArt : null;

    // Build DOM cards with crisp embedded canvas art
    const cards = ITEMS.map((item, i) => {
      const el = document.createElement('button');
      el.type = 'button';
      el.className = 'spiral-card';
      el.setAttribute('aria-label', `Open ${item.label}`);

      const cv = document.createElement('canvas');
      cv.width = 240;
      cv.height = 152;
      if (artFn) {
        const art = artFn(item.art, 240, 152);
        cv.getContext('2d').drawImage(art, 0, 0);
      }

      const cap = document.createElement('div');
      cap.className = 'spiral-card-cap';
      cap.innerHTML = `<strong>${item.label}</strong><span>${item.sub}</span>`;

      el.appendChild(cv);
      el.appendChild(cap);
      world.appendChild(el);

      el.addEventListener('click', () => {
        if (dragMoved > 6) return;
        if (window.AphelionOpenFact) window.AphelionOpenFact(item.factId);
      });

      return { el, item, i };
    });

    let rotDeg = 0;
    let velDeg = 0;
    let autoSpin = true;
    let dragging = false;
    let startX = 0;
    let dragMoved = 0;
    let lastTickIdx = 0;
    let visible = false;

    function layout() {
      const count = cards.length;
      const radiusX = Math.min(470, Math.max(280, stage.clientWidth * 0.39));
      const verticalSpan = 300; // crisp full helical rise contained cleanly inside stage
      let bestZ = -9999;
      let bestItem = ITEMS[0];

      cards.forEach(({ el, item, i }) => {
        const theta = (i * 54 + rotDeg) * (Math.PI / 180);
        const x = Math.sin(theta) * radiusX;
        const z = Math.cos(theta); // -1 back -> +1 front
        const normY = (i / (count - 1)) - 0.5;
        const y = normY * verticalSpan + Math.sin(theta) * 18;
        const depth = (z + 1) * 0.5; // 0 back -> 1 front
        const scale = 0.58 + depth * 0.44;
        const opacity = 0.24 + depth * 0.76;
        // Clamp card tilt cleanly so every card stays right-side-up and legible (never mirrored!)
        const tiltY = Math.sin(theta) * -28 * (0.45 + 0.55 * depth);
        const zIndex = Math.round(depth * 900);

        el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0px) perspective(900px) rotateY(${tiltY.toFixed(1)}deg) scale(${scale.toFixed(3)})`;
        el.style.opacity = opacity.toFixed(3);
        el.style.zIndex = zIndex;
        el.style.filter = depth < 0.45 ? `brightness(${(0.55 + depth).toFixed(2)})` : 'none';
        el.classList.toggle('is-front', depth > 0.88);

        if (z > bestZ) {
          bestZ = z;
          bestItem = item;
        }
      });

      const curIdx = ITEMS.indexOf(bestItem);
      if (curIdx !== lastTickIdx && Math.abs(velDeg) > 0.25) {
        lastTickIdx = curIdx;
        if (window.AphelionAudio && window.AphelionAudio.spiralStep) window.AphelionAudio.spiralStep();
      }
      if (activeTitle) activeTitle.textContent = bestItem.label;
      if (activeSub) activeSub.textContent = bestItem.sub;
    }

    stage.addEventListener('pointerdown', (e) => {
      dragging = true;
      dragMoved = 0;
      startX = e.clientX;
      velDeg = 0;
      stage.classList.add('is-dragging');
    });

    window.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      const dx = e.clientX - startX;
      startX = e.clientX;
      dragMoved += Math.abs(dx);
      velDeg = dx * 0.34;
      rotDeg += velDeg;
    });

    window.addEventListener('pointerup', () => {
      if (!dragging) return;
      dragging = false;
      stage.classList.remove('is-dragging');
    });

    stage.addEventListener('wheel', (e) => {
      if (Math.abs(e.deltaY) < 4) return;
      e.preventDefault();
      velDeg += e.deltaY * 0.045;
    }, { passive: false });

    if (autoBtn) {
      autoBtn.addEventListener('click', () => {
        autoSpin = !autoSpin;
        autoBtn.textContent = autoSpin ? 'Pause spin' : 'Resume spin';
        autoBtn.classList.toggle('active', autoSpin);
      });
    }

    function tick() {
      requestAnimationFrame(tick);
      if (!visible) return;
      if (!dragging) {
        rotDeg += velDeg;
        velDeg *= 0.93;
        if (autoSpin) rotDeg += 0.14;
      }
      layout();
    }

    const io = new IntersectionObserver((entries) => {
      visible = entries.some((e) => e.isIntersecting);
      if (visible) layout();
    }, { threshold: 0.05 });
    io.observe(section);

    layout();
    tick();
  }

  window.AphelionSpiral = { init };
})();
