/* APHELION — Main Application Controller
   Connects archive grouping, deep-dive reading drawer, bookmarks, search,
   scroll reveals, smooth navigation, keyboard shortcuts, and ambient audio. */

(function () {
  const DATA = window.APHELION_DATA;
  const SAVED_KEY = 'aphelion_saved_facts_v1';

  let activeGroup = 'all';
  let savedOnly = false;
  let savedIds = new Set();
  let currentFactId = null;
  let filteredList = [...DATA.facts];

  try {
    const raw = localStorage.getItem(SAVED_KEY);
    if (raw) savedIds = new Set(JSON.parse(raw));
  } catch (_) {}

  function persistSaved() {
    try {
      localStorage.setItem(SAVED_KEY, JSON.stringify([...savedIds]));
    } catch (_) {}
    const lbl = document.getElementById('saved-count-label');
    if (lbl) lbl.textContent = `Saved (${savedIds.size})`;
  }

  // Use dedicated procedural audio engine (www/audio.js) and auto-arm on first click
  const audio = window.AphelionAudio || {
    toggle: () => false, toggleDrone: () => false, tick() {}, hover() {}, chapter() {},
    morph() {}, scatter() {}, explode() {}, scrub() {}, planetSelect() {}, layerChime() {},
    blueprintToggle() {}, blueprintPlate() {}, scaleSelect() {}, drawerOpen() {}, drawerClose() {},
    bookmark() {}, gravityToggle() {}, zeroG() {}, thud() {}, setWellHum() {}, searchOpen() {},
    armAutoEnable() {}
  };
  if (audio.armAutoEnable) audio.armAutoEnable();

  // ---- Init visual engines ----
  const particles = window.AphelionParticles ? window.AphelionParticles.init() : null;
  if (window.AphelionExploded) window.AphelionExploded.init();
  if (window.AphelionSaturn) window.AphelionSaturn.init();
  if (window.AphelionSpectral) window.AphelionSpectral.init();
  if (window.AphelionTunnel) window.AphelionTunnel.init();
  if (window.AphelionSpiral) window.AphelionSpiral.init();
  if (window.AphelionConstellations) window.AphelionConstellations.init();
  if (window.AphelionBlueprint) window.AphelionBlueprint.init();
  if (window.AphelionScale) window.AphelionScale.init();

  // ---- Gravity sandbox ----
  const gravityCtrl = window.AphelionGravity
    ? window.AphelionGravity.init((id) => openDrawer(id))
    : null;

  // ---- Smooth scroll links ----
  document.querySelectorAll('[data-scroll]').forEach((el) => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      const sel = el.dataset.scroll;
      const target = document.querySelector(sel);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        audio.tick();
      }
    });
  });

  // ---- Hero particle shape tabs ----
  document.querySelectorAll('.shape-tab').forEach((btn) => {
    btn.addEventListener('mouseenter', () => audio.hover(1.12));
    btn.addEventListener('click', () => {
      if (particles) particles.setShape(btn.dataset.shape);
      audio.morph(btn.dataset.shape);
    });
  });

  // ---- Top nav scrolled state + progress bar + active section spy ----
  const nav = document.getElementById('site-nav');
  const scrollFill = document.getElementById('scroll-fill');
  const navButtons = Array.from(document.querySelectorAll('.nav-link'));
  const spySections = ['#archive', '#exploded', '#saturn', '#spectral', '#tunnel', '#spiral', '#constellations', '#blueprint', '#scale'].map((s) => document.querySelector(s));

  function updateScroll() {
    const sy = window.scrollY || 0;
    nav.classList.toggle('scrolled', sy > 32);
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    scrollFill.style.width = `${Math.min(100, (sy / maxScroll) * 100)}%`;

    let activeSel = '#archive';
    spySections.forEach((sec) => {
      if (sec && sec.getBoundingClientRect().top < window.innerHeight * 0.42) {
        activeSel = '#' + sec.id;
      }
    });
    navButtons.forEach((b) => b.classList.toggle('active', b.dataset.scroll === activeSel));
  }
  window.addEventListener('scroll', updateScroll, { passive: true });
  updateScroll();

  // ---- Smooth scroll reveals (also reveal anything passed on quick jumps) ----
  const revealEls = Array.from(document.querySelectorAll('.reveal'));
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });
  revealEls.forEach((el) => revealObserver.observe(el));

  function ensureVisible() {
    const vh = window.innerHeight || 900;
    revealEls.forEach((el) => {
      if (!el.classList.contains('visible') && el.getBoundingClientRect().top < vh * 1.05) {
        el.classList.add('visible');
        revealObserver.unobserve(el);
      }
    });
  }
  window.addEventListener('scroll', ensureVisible, { passive: true });
  setTimeout(ensureVisible, 120);

  // ---- Archive Group Tabs & Fact Cards ----
  const groupTabsEl = document.getElementById('group-tabs');
  const summaryEl = document.getElementById('chapter-summary');
  const metricEl = document.getElementById('chapter-metric');
  const gridEl = document.getElementById('facts-grid');
  const savedFilterBtn = document.getElementById('btn-saved-filter');

  function groupLabel(gid) {
    const g = DATA.groups.find((x) => x.id === gid);
    return g ? g.label : gid;
  }

  function renderTabs() {
    groupTabsEl.innerHTML = DATA.groups.map((g) => {
      const count = g.id === 'all'
        ? DATA.facts.length
        : DATA.facts.filter((f) => f.group === g.id).length;
      return `
        <button class="group-tab ${activeGroup === g.id && !savedOnly ? 'active' : ''}" data-group="${g.id}">
          <span>${g.label}</span>
          <span class="group-count">${count}</span>
        </button>`;
    }).join('');

    groupTabsEl.querySelectorAll('.group-tab').forEach((btn, idx) => {
      btn.addEventListener('mouseenter', () => audio.hover(0.96 + idx * 0.04));
      btn.addEventListener('click', () => {
        activeGroup = btn.dataset.group;
        savedOnly = false;
        savedFilterBtn.classList.remove('active');
        const g = DATA.groups.find((x) => x.id === activeGroup);
        if (g && particles) particles.setShape(g.shape);
        renderArchive();
        audio.chapter(idx);
      });
    });
  }

  function renderArchive() {
    renderTabs();
    const g = DATA.groups.find((x) => x.id === activeGroup) || DATA.groups[0];

    if (savedOnly) {
      filteredList = DATA.facts.filter((f) => savedIds.has(f.id));
      summaryEl.textContent = 'Your saved space dossiers, stored locally on this machine for offline reading.';
      metricEl.innerHTML = `Bookmarked<br /><strong>${filteredList.length} ${filteredList.length === 1 ? 'entry' : 'entries'}</strong>`;
    } else {
      filteredList = activeGroup === 'all'
        ? [...DATA.facts]
        : DATA.facts.filter((f) => f.group === activeGroup);
      summaryEl.textContent = g.summary;
      metricEl.innerHTML = `${g.metricLabel}<br /><strong>${g.metricValue}</strong>`;
    }

    if (filteredList.length === 0) {
      gridEl.innerHTML = `
        <div style="grid-column:1 / -1; padding:64px 28px; background:var(--bg-void); color:var(--ink-secondary); text-align:left;">
          <div style="font-family:var(--font-display); font-size:28px; color:var(--ink-primary); margin-bottom:8px;">No saved entries yet</div>
          <div>Open any dossier in the archive and click Save to keep it pinned here.</div>
        </div>`;
      return;
    }

    gridEl.innerHTML = filteredList.map((f, i) => {
      const idx = String(i + 1).padStart(2, '0');
      const isSaved = savedIds.has(f.id);
      return `
        <article class="fact-card" data-id="${f.id}" tabindex="0" role="button" aria-label="Read ${f.title}">
          <div>
            <div class="fact-card-head">
              <span class="fact-index">${isSaved ? '<span class="saved-dot"></span>' : ''}${idx}</span>
              <span class="fact-group-label">${groupLabel(f.group)}</span>
            </div>
            <h3 class="fact-title">${f.title}</h3>
            <p class="fact-excerpt">${f.excerpt}</p>
          </div>
          <div class="fact-foot">
            <span class="fact-stat">${f.stat}</span>
            <span class="fact-arrow">Read &rarr;</span>
          </div>
        </article>`;
    }).join('');

    gridEl.querySelectorAll('.fact-card').forEach((card, i) => {
      card.addEventListener('mouseenter', () => {
        if (gravityCtrl && gravityCtrl.isEnabled()) return;
        audio.hover(0.88 + (i % 6) * 0.06);
      });
      card.addEventListener('click', () => {
        if (gravityCtrl && gravityCtrl.isEnabled()) return; // handled by drag/click check
        openDrawer(card.dataset.id);
      });
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openDrawer(card.dataset.id);
        }
      });
    });

    if (gravityCtrl && gravityCtrl.isEnabled()) gravityCtrl.refresh();
  }

  savedFilterBtn.addEventListener('click', () => {
    savedOnly = !savedOnly;
    savedFilterBtn.classList.toggle('active', savedOnly);
    if (gravityCtrl && gravityCtrl.isEnabled()) gravityCtrl.setEnabled(false);
    renderArchive();
    audio.tick();
  });

  // ---- Deep-Dive Reading Drawer ----
  const drawer = document.getElementById('reader-drawer');
  const backdrop = document.getElementById('drawer-backdrop');
  const dMeta = document.getElementById('drawer-meta');
  const dTitle = document.getElementById('drawer-title');
  const dLead = document.getElementById('drawer-lead');
  const dSpecs = document.getElementById('drawer-specs');
  const dArticle = document.getElementById('drawer-article');
  const dBody = document.getElementById('drawer-body');
  const dCounter = document.getElementById('drawer-counter');
  const btnBookmark = document.getElementById('btn-bookmark');

  function updateBookmarkBtn() {
    if (!currentFactId) return;
    const saved = savedIds.has(currentFactId);
    btnBookmark.textContent = saved ? 'Saved' : 'Save';
    btnBookmark.classList.toggle('active', saved);
  }

  function openDrawer(id) {
    const fact = DATA.facts.find((f) => f.id === id);
    if (!fact) return;
    currentFactId = id;
    const globalIdx = DATA.facts.findIndex((f) => f.id === id);
    dMeta.textContent = `${String(globalIdx + 1).padStart(2, '0')} / ${groupLabel(fact.group)}`;
    dTitle.textContent = fact.title;
    dLead.textContent = fact.lead;
    dSpecs.innerHTML = fact.specs.map((s) => `
      <div class="drawer-spec">
        <div class="drawer-spec-k">${s.k}</div>
        <div class="drawer-spec-v">${s.v}</div>
      </div>`).join('');

    let html = fact.body.map((p) => `<p>${p}</p>`).join('');
    if (fact.callout) {
      html += `<blockquote class="drawer-callout">${fact.callout}</blockquote>`;
    }
    dArticle.innerHTML = html;
    dCounter.textContent = `${globalIdx + 1} / ${DATA.facts.length}`;
    dBody.scrollTop = 0;

    updateBookmarkBtn();
    drawer.classList.add('open');
    backdrop.classList.add('open');
    drawer.setAttribute('aria-hidden', 'false');
    document.body.classList.add('drawer-open');
    if (window.AphelionFactVisuals) {
      setTimeout(() => window.AphelionFactVisuals.start(document.getElementById('drawer-visual'), fact), 60);
    }
    audio.drawerOpen();
  }

  function closeDrawer() {
    drawer.classList.remove('open');
    backdrop.classList.remove('open');
    drawer.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('drawer-open');
    if (window.AphelionFactVisuals) window.AphelionFactVisuals.stop();
    audio.drawerClose();
  }

  function stepFact(dir) {
    if (!currentFactId) return;
    const idx = DATA.facts.findIndex((f) => f.id === currentFactId);
    const nextIdx = (idx + dir + DATA.facts.length) % DATA.facts.length;
    openDrawer(DATA.facts[nextIdx].id);
  }

  document.getElementById('btn-drawer-close').addEventListener('click', closeDrawer);
  backdrop.addEventListener('click', closeDrawer);
  document.getElementById('btn-prev-fact').addEventListener('click', () => stepFact(-1));
  document.getElementById('btn-next-fact').addEventListener('click', () => stepFact(1));
  btnBookmark.addEventListener('click', () => {
    if (!currentFactId) return;
    let isNowSaved = false;
    if (savedIds.has(currentFactId)) savedIds.delete(currentFactId);
    else { savedIds.add(currentFactId); isNowSaved = true; }
    persistSaved();
    updateBookmarkBtn();
    renderArchive();
    audio.bookmark(isNowSaved);
  });

  // ---- Search Modal ----
  const searchBackdrop = document.getElementById('search-backdrop');
  const searchInput = document.getElementById('search-input');
  const searchResults = document.getElementById('search-results');

  function renderSearch(q) {
    const query = q.trim().toLowerCase();
    const hits = query
      ? DATA.facts.filter((f) =>
          f.title.toLowerCase().includes(query) ||
          f.excerpt.toLowerCase().includes(query) ||
          f.group.toLowerCase().includes(query) ||
          f.lead.toLowerCase().includes(query)
        )
      : DATA.facts.slice(0, 10);

    if (hits.length === 0) {
      searchResults.innerHTML = `<div style="padding:28px 20px;color:var(--ink-muted);font-size:14px;">No dossiers match "${q}".</div>`;
      return;
    }

    searchResults.innerHTML = hits.map((f) => `
      <button class="search-item" data-sid="${f.id}">
        <div>
          <div class="search-item-title">${f.title}</div>
          <div class="search-item-sub">${f.stat}</div>
        </div>
        <span class="search-item-tag">${groupLabel(f.group)}</span>
      </button>`).join('');

    searchResults.querySelectorAll('.search-item').forEach((btn) => {
      btn.addEventListener('click', () => {
        closeSearch();
        openDrawer(btn.dataset.sid);
      });
    });
  }

  function openSearch() {
    searchBackdrop.classList.add('open');
    searchBackdrop.setAttribute('aria-hidden', 'false');
    document.body.classList.add('search-open');
    renderSearch(searchInput.value);
    audio.searchOpen();
    setTimeout(() => searchInput.focus(), 40);
  }

  function closeSearch() {
    searchBackdrop.classList.remove('open');
    searchBackdrop.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('search-open');
  }

  document.getElementById('btn-search').addEventListener('click', openSearch);
  document.getElementById('btn-search-close').addEventListener('click', closeSearch);
  searchBackdrop.addEventListener('click', (e) => { if (e.target === searchBackdrop) closeSearch(); });
  searchInput.addEventListener('input', () => renderSearch(searchInput.value));

  // ---- Global Blueprint Mode toggle ----
  const btnBpGlobal = document.getElementById('btn-blueprint-global');
  function toggleGlobalBlueprint() {
    const active = document.body.classList.toggle('global-blueprint');
    btnBpGlobal.classList.toggle('blueprint-active', active);
    audio.blueprintToggle(active);
  }
  btnBpGlobal.addEventListener('click', toggleGlobalBlueprint);

  // ---- Audio & Drone Toggles ----
  const btnAudio = document.getElementById('btn-audio');
  btnAudio.addEventListener('click', () => {
    const on = audio.toggle();
    if (on) audio.tick();
  });
  const btnDrone = document.getElementById('btn-drone');
  if (btnDrone) {
    btnDrone.addEventListener('click', () => {
      if (!audio.isOn()) audio.setEnabled(true);
      else audio.toggleDrone();
      audio.tick();
    });
  }

  // ---- One-Click Built-In Auto-Updater Modal (WebView2 C# Bridge) ----
  const updateBackdrop = document.getElementById('update-backdrop');
  const btnUpdates = document.getElementById('btn-updates');
  const btnUpdateClose = document.getElementById('btn-update-close');
  const btnCheckUpdate = document.getElementById('btn-check-update');
  const btnInstallUpdate = document.getElementById('btn-install-update');
  const btnSaveUpdateUrl = document.getElementById('btn-save-update-url');
  const updateUrlInput = document.getElementById('update-url-input');
  const updateTitle = document.getElementById('update-title');
  const updateMsg = document.getElementById('update-msg');
  const updateVersionMeta = document.getElementById('update-version-meta');
  const updateProgressWrap = document.getElementById('update-progress-wrap');
  const updateProgressFill = document.getElementById('update-progress-fill');
  const updateProgressLabel = document.getElementById('update-progress-label');
  const updateNavLabel = document.getElementById('update-nav-label');
  const hasNativeBridge = !!(window.chrome && window.chrome.webview);

  function postHost(payload) {
    if (hasNativeBridge) {
      window.chrome.webview.postMessage(payload);
    } else {
      updateMsg.textContent = 'Run the desktop APHELION.exe binary to use one-click in-place self-updates.';
    }
  }

  function openUpdates() {
    updateBackdrop.classList.add('open');
    updateBackdrop.setAttribute('aria-hidden', 'false');
    postHost({ action: 'get_update_config' });
    audio.tick();
  }

  function closeUpdates() {
    updateBackdrop.classList.remove('open');
    updateBackdrop.setAttribute('aria-hidden', 'true');
  }

  if (btnUpdates) btnUpdates.addEventListener('click', openUpdates);
  if (btnUpdateClose) btnUpdateClose.addEventListener('click', closeUpdates);
  if (updateBackdrop) updateBackdrop.addEventListener('click', (e) => { if (e.target === updateBackdrop) closeUpdates(); });

  if (btnCheckUpdate) {
    btnCheckUpdate.addEventListener('click', () => {
      updateProgressWrap.style.display = 'none';
      btnInstallUpdate.style.display = 'none';
      postHost({ action: 'check_update', url: updateUrlInput?.value || '' });
      audio.tick();
    });
  }

  if (btnInstallUpdate) {
    btnInstallUpdate.addEventListener('click', () => {
      btnInstallUpdate.disabled = true;
      updateProgressWrap.style.display = 'flex';
      postHost({ action: 'install_update' });
      audio.tick();
    });
  }

  if (btnSaveUpdateUrl) {
    btnSaveUpdateUrl.addEventListener('click', () => {
      postHost({ action: 'save_update_url', url: updateUrlInput?.value || '' });
      audio.tick();
    });
  }

  if (hasNativeBridge) {
    window.chrome.webview.addEventListener('message', (e) => {
      const m = e.data;
      if (!m || !m.type) return;
      if (m.currentVersion && updateVersionMeta) {
        updateVersionMeta.textContent = `APHELION v${m.currentVersion} · Built-in Updater`;
        if (updateNavLabel) updateNavLabel.textContent = `v${m.currentVersion}`;
      }
      if (m.type === 'update_config') {
        if (updateUrlInput && m.manifestUrl) updateUrlInput.value = m.manifestUrl;
        if (m.message) updateMsg.textContent = m.message;
      } else if (m.type === 'update_checking') {
        updateTitle.textContent = 'Checking for updates...';
        updateMsg.textContent = 'Contacting update manifest...';
      } else if (m.type === 'update_status') {
        updateTitle.textContent = m.status === 'current' ? 'Up to date' : 'Updater ready';
        updateMsg.textContent = m.message || '';
        btnInstallUpdate.style.display = 'none';
        btnCheckUpdate.style.display = 'inline-flex';
      } else if (m.type === 'update_available') {
        updateTitle.textContent = `Update v${m.latestVersion} available`;
        updateMsg.textContent = `${m.notes}${m.sizeMb ? ` (${m.sizeMb})` : ''}`;
        btnCheckUpdate.style.display = 'none';
        btnInstallUpdate.style.display = 'inline-flex';
        btnInstallUpdate.disabled = false;
        if (btnUpdates) btnUpdates.classList.add('active');
        if (updateNavLabel) updateNavLabel.textContent = `Update v${m.latestVersion}`;
      } else if (m.type === 'update_progress') {
        updateProgressWrap.style.display = 'flex';
        updateProgressFill.style.width = `${m.percent}%`;
        updateProgressLabel.textContent = m.label || `${m.percent}%`;
      } else if (m.type === 'update_error') {
        updateTitle.textContent = 'Update notice';
        updateMsg.textContent = m.message || 'Unknown error.';
        btnInstallUpdate.disabled = false;
      }
    });
  }

  // ---- Keyboard shortcuts ----
  window.addEventListener('keydown', (e) => {
    const tag = (document.activeElement && document.activeElement.tagName) || '';
    const inInput = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT';
    if (e.key === 'Escape') {
      if (updateBackdrop && updateBackdrop.classList.contains('open')) closeUpdates();
      else if (searchBackdrop.classList.contains('open')) closeSearch();
      else if (drawer.classList.contains('open')) closeDrawer();
      return;
    }
    if (inInput) return;

    if (e.key === '/') {
      e.preventDefault();
      openSearch();
    } else if (e.key === 'b' || e.key === 'B') {
      toggleGlobalBlueprint();
    } else if (e.key === 'g' || e.key === 'G') {
      if (gravityCtrl) {
        gravityCtrl.setEnabled(!gravityCtrl.isEnabled());
        document.getElementById('archive').scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    } else if (e.key === 'ArrowRight' && drawer.classList.contains('open')) {
      stepFact(1);
    } else if (e.key === 'ArrowLeft' && drawer.classList.contains('open')) {
      stepFact(-1);
    }
  });

  window.AphelionOpenFact = openDrawer;
  persistSaved();
  renderArchive();
})();
