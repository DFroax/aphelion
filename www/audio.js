/* APHELION — Procedural Web Audio Observatory Sound Engine
   Zero external audio files. Synthesizes tactile sci-fi/editorial Foley:
   hover ticks, sculpture morph swells, planetary depth chimes, magnetic
   explode/collapse sweeps, blueprint telemetry, black hole sub-rumbles,
   and gravity collision thuds. */

(function () {
  let ctx = null;
  let master = null;
  let droneGain = null;
  let sfxGain = null;
  let noiseBuf = null;
  let wellOsc = null;
  let wellGain = null;
  let enabled = false;
  let droneOn = true;
  let lastHoverAt = 0;
  let lastScrubAt = 0;
  let lastThudAt = 0;
  let lastScatterAt = 0;
  let listenersAttached = false;

  function ensureContext() {
    if (ctx) {
      if (ctx.state === 'suspended') ctx.resume().catch(() => {});
      return ctx;
    }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();

    master = ctx.createGain();
    master.gain.value = enabled ? 1.0 : 0;
    master.connect(ctx.destination);

    // Gentle safety limiter so loud layered swells stay punchy without clipping
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -4;
    comp.knee.value = 8;
    comp.ratio.value = 6;
    comp.attack.value = 0.004;
    comp.release.value = 0.12;
    comp.connect(master);

    sfxGain = ctx.createGain();
    sfxGain.gain.value = 2.6;
    sfxGain.connect(comp);

    droneGain = ctx.createGain();
    droneGain.gain.value = 0;
    droneGain.connect(comp);

    // Reusable white/pink-ish filtered noise buffer (1.6s)
    const len = Math.floor(ctx.sampleRate * 1.6);
    noiseBuf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = noiseBuf.getChannelData(0);
    let b0 = 0, b1 = 0, b2 = 0;
    for (let i = 0; i < len; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.997 * b0 + white * 0.029;
      b1 = 0.985 * b1 + white * 0.032;
      b2 = 0.950 * b2 + white * 0.048;
      data[i] = (b0 + b1 + b2 + white * 0.14) * 1.6;
    }

    // Warm deep-space harmonic ambient drone
    const droneFilter = ctx.createBiquadFilter();
    droneFilter.type = 'lowpass';
    droneFilter.frequency.value = 280;
    droneFilter.Q.value = 1.0;
    droneFilter.connect(droneGain);

    [41.20, 61.74, 82.41, 123.47, 164.81].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = i === 0 ? 'sine' : (i === 1 ? 'triangle' : 'sine');
      osc.frequency.value = freq;
      osc.detune.value = (i - 2) * 5;
      g.gain.value = i === 0 ? 0.42 : (i === 1 ? 0.18 : (i === 2 ? 0.12 : 0.06));
      osc.connect(g);
      g.connect(droneFilter);
      osc.start();
    });

    // Continuous gravity-well resonator (modulated on demand)
    wellOsc = ctx.createOscillator();
    wellGain = ctx.createGain();
    wellOsc.type = 'sine';
    wellOsc.frequency.value = 54;
    wellGain.gain.value = 0;
    const wellFilter = ctx.createBiquadFilter();
    wellFilter.type = 'lowpass';
    wellFilter.frequency.value = 160;
    wellOsc.connect(wellFilter);
    wellFilter.connect(wellGain);
    wellGain.connect(sfxGain);
    wellOsc.start();

    return ctx;
  }

  function setEnabled(next) {
    enabled = Boolean(next);
    const c = ensureContext();
    if (!c) return false;
    const t = c.currentTime;
    master.gain.setTargetAtTime(enabled ? 1.0 : 0, t, 0.12);
    droneGain.gain.setTargetAtTime(enabled && droneOn ? 0.24 : 0, t, 0.45);
    syncUI();
    return enabled;
  }

  function toggle() {
    return setEnabled(!enabled);
  }

  function toggleDrone() {
    droneOn = !droneOn;
    if (ctx && droneGain) {
      droneGain.gain.setTargetAtTime(enabled && droneOn ? 0.24 : 0, ctx.currentTime, 0.35);
    }
    syncUI();
    return droneOn;
  }

  function syncUI() {
    const btn = document.getElementById('btn-audio');
    const lbl = document.getElementById('audio-label');
    if (btn && lbl) {
      lbl.textContent = enabled ? 'Sound on' : 'Sound off';
      btn.classList.toggle('active', enabled);
    }
    const dBtn = document.getElementById('btn-drone');
    if (dBtn) {
      dBtn.classList.toggle('active', enabled && droneOn);
      dBtn.style.opacity = enabled ? '1' : '0.45';
    }
  }

  // Helper: quick filtered noise whoosh
  function noiseSweep(startFreq, endFreq, dur, vol, q = 1.6) {
    if (!enabled) return;
    const c = ensureContext();
    if (!c || !noiseBuf) return;
    const t = c.currentTime;
    const src = c.createBufferSource();
    src.buffer = noiseBuf;
    const f = c.createBiquadFilter();
    f.type = 'bandpass';
    f.frequency.setValueAtTime(Math.max(40, startFreq), t);
    f.frequency.exponentialRampToValueAtTime(Math.max(40, endFreq), t + dur);
    f.Q.value = q;
    const g = c.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(vol, t + Math.min(0.04, dur * 0.28));
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    src.connect(f);
    f.connect(g);
    g.connect(sfxGain);
    src.start(t);
    src.stop(t + dur + 0.03);
  }

  // Helper: clean enveloped tone
  function tone(freq, endFreq, dur, vol, type = 'sine', delay = 0) {
    if (!enabled) return;
    const c = ensureContext();
    if (!c) return;
    const t = c.currentTime + delay;
    const osc = c.createOscillator();
    const g = c.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(Math.max(24, freq), t);
    if (endFreq && endFreq !== freq) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(24, endFreq), t + dur);
    }
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(vol, t + 0.009);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(g);
    g.connect(sfxGain);
    osc.start(t);
    osc.stop(t + dur + 0.04);
  }

  // Auto-arm sound on user's very first interaction (since user asked for rich SFX)
  function armAutoEnable() {
    if (listenersAttached) return;
    listenersAttached = true;
    const onFirst = (e) => {
      if (e.target && e.target.closest && e.target.closest('#btn-audio')) return;
      if (!enabled) setEnabled(true);
      window.removeEventListener('pointerdown', onFirst, true);
      window.removeEventListener('keydown', onFirst, true);
    };
    window.addEventListener('pointerdown', onFirst, true);
    window.addEventListener('keydown', onFirst, true);
  }

  const api = {
    toggle,
    toggleDrone,
    setEnabled,
    isOn: () => enabled,
    armAutoEnable,

    // Crisp micro-click (buttons, tabs, pagination)
    tick() {
      if (!enabled) return;
      tone(680, 390, 0.065, 0.16, 'sine');
      noiseSweep(2400, 1400, 0.04, 0.08, 2.2);
    },

    // Whisper-soft hover cue (rate limited)
    hover(pitchScale = 1) {
      if (!enabled) return;
      const now = performance.now();
      if (now - lastHoverAt < 58) return;
      lastHoverAt = now;
      tone(920 * pitchScale, 720 * pitchScale, 0.045, 0.085, 'sine');
    },

    // Chapter switch harmonic swell
    chapter(idx = 0) {
      if (!enabled) return;
      const roots = [196, 220, 246.94, 164.81, 146.83, 261.63, 174.61];
      const f = roots[idx % roots.length];
      tone(f, f * 1.005, 0.46, 0.18, 'triangle');
      tone(f * 1.5, f * 1.505, 0.52, 0.11, 'sine', 0.035);
      noiseSweep(360, 1300, 0.28, 0.14, 1.4);
    },

    // Hero particle sculpture morph (dramatic airy shimmer + sub pulse)
    morph(shape = 'blackhole') {
      if (!enabled) return;
      const map = {
        blackhole: [98, 52, 420, 1600],
        solar: [196, 293.6, 700, 2100],
        galaxy: [146.8, 220, 480, 1900],
        whitehole: [261.6, 523.2, 900, 3400],
        pulsar: [329.6, 164.8, 1200, 2800]
      };
      const [f1, f2, n1, n2] = map[shape] || map.blackhole;
      tone(f1, f2, 0.68, 0.24, 'sine');
      tone(f1 * 2, f2 * 1.5, 0.58, 0.11, 'triangle', 0.05);
      noiseSweep(n1, n2, 0.54, 0.16, 1.8);
    },

    // Delicate granular shimmer as cursor parts hero particles
    scatter(intensity = 0.5) {
      if (!enabled) return;
      const now = performance.now();
      if (now - lastScatterAt < 70) return;
      lastScatterAt = now;
      const v = Math.min(1, Math.max(0.2, intensity));
      const f = 1100 + Math.random() * 1400;
      tone(f, f * 0.85, 0.075, 0.065 * v, 'sine');
    },

    // Exploded view full explode / collapse choreography!
    explode(isOpening = true) {
      if (!enabled) return;
      if (isOpening) {
        // Magnetic release + staggered upward harmonic risers
        noiseSweep(220, 1900, 0.64, 0.22, 1.3);
        tone(110, 220, 0.48, 0.22, 'triangle');
        [0, 1, 2, 3, 4].forEach((i) => {
          tone(210 + i * 78, 240 + i * 90, 0.26, 0.095, 'sine', 0.055 + i * 0.058);
        });
      } else {
        // Clean descending pneumatic snap + crisp latch lock
        noiseSweep(1600, 190, 0.50, 0.20, 1.5);
        tone(290, 82, 0.44, 0.24, 'triangle');
        tone(95, 58, 0.16, 0.26, 'sine', 0.28);
      }
    },

    // Continuous scrubber whisper when dragging explode slider
    scrub(value01) {
      if (!enabled) return;
      const now = performance.now();
      if (now - lastScrubAt < 46) return;
      lastScrubAt = now;
      const f = 180 + value01 * 560;
      tone(f, f * 1.03, 0.055, 0.095, 'triangle');
      noiseSweep(300 + value01 * 1200, 350 + value01 * 1400, 0.045, 0.07, 2.8);
    },

    // Distinct character chime per planet
    planetSelect(id) {
      if (!enabled) return;
      const profiles = {
        earth:   [261.63, 329.63, 392.00, 'sine', 900],
        jupiter: [82.41,  123.47, 164.81, 'triangle', 420],
        saturn:  [392.00, 587.33, 783.99, 'sine', 2200],
        neptune: [440.00, 659.25, 880.00, 'sine', 2600],
        mars:    [164.81, 196.00, 246.94, 'triangle', 680],
        sun:     [130.81, 196.00, 261.63, 'sawtooth', 780]
      };
      const [a, b, c, wave, nFreq] = profiles[id] || profiles.earth;
      tone(a, a * 1.008, 0.58, wave === 'sawtooth' ? 0.085 : 0.20, wave);
      tone(b, b, 0.52, 0.12, 'sine', 0.04);
      tone(c, c, 0.68, 0.085, 'sine', 0.09);
      noiseSweep(nFreq * 0.6, nFreq * 1.3, 0.36, 0.11, 1.6);
    },

    // Depth-tuned chime when hovering or locking an interior shell
    layerChime(layerIdx, total = 5, locked = false) {
      if (!enabled) return;
      const ratio = total > 1 ? 1 - layerIdx / (total - 1) : 0.5;
      const base = 175 + ratio * 440;
      tone(base, base * (locked ? 1.02 : 1.0), locked ? 0.38 : 0.16, locked ? 0.22 : 0.12, 'sine');
      if (locked) {
        tone(base * 1.5, base * 1.5, 0.44, 0.11, 'triangle', 0.04);
      }
    },

    // Blueprint X-Ray toggle & plate switch
    blueprintToggle(isOn) {
      if (!enabled) return;
      if (isOn) {
        tone(520, 1040, 0.24, 0.14, 'sine');
        tone(780, 1560, 0.28, 0.095, 'sine', 0.05);
        noiseSweep(1200, 3200, 0.24, 0.12, 2.8);
      } else {
        tone(960, 360, 0.24, 0.14, 'sine');
        noiseSweep(2800, 700, 0.22, 0.10, 2.6);
      }
    },

    blueprintPlate() {
      if (!enabled) return;
      tone(1180, 880, 0.095, 0.10, 'square');
      noiseSweep(1800, 2600, 0.14, 0.10, 3.6);
    },

    // Black hole logarithmic scale select — mass-scaled sub rumble!
    scaleSelect(diameterAu = 100) {
      if (!enabled) return;
      const mag = Math.min(1, Math.max(0, (Math.log10(Math.max(0.01, diameterAu)) + 2) / 5.6));
      const freq = 240 - mag * 194;
      tone(freq, freq * 0.82, 0.76, 0.28, 'sine');
      tone(freq * 1.5, freq * 1.4, 0.56, 0.13, 'triangle', 0.03);
      noiseSweep(140 + (1 - mag) * 900, 90 + (1 - mag) * 400, 0.48, 0.15, 1.2);
    },

    // Reading drawer open / close
    drawerOpen() {
      if (!enabled) return;
      noiseSweep(260, 1100, 0.30, 0.16, 1.3);
      tone(220, 330, 0.24, 0.13, 'sine');
    },
    drawerClose() {
      if (!enabled) return;
      noiseSweep(900, 210, 0.24, 0.14, 1.4);
      tone(300, 180, 0.20, 0.11, 'sine');
    },

    // Bookmark crystalline ping
    bookmark(saved) {
      if (!enabled) return;
      if (saved) {
        tone(587.33, 587.33, 0.20, 0.16, 'sine');
        tone(880.00, 880.00, 0.34, 0.15, 'sine', 0.065);
      } else {
        tone(440, 293.66, 0.18, 0.13, 'sine');
      }
    },

    // Gravity mode events
    gravityToggle(on) {
      if (!enabled) return;
      if (on) {
        tone(190, 62, 0.56, 0.28, 'triangle');
        noiseSweep(1200, 180, 0.44, 0.18, 1.2);
      } else {
        tone(90, 340, 0.38, 0.20, 'sine');
        noiseSweep(240, 1600, 0.32, 0.15, 1.8);
      }
    },

    zeroG(on) {
      if (!enabled) return;
      if (on) {
        tone(220, 440, 0.58, 0.18, 'sine');
        noiseSweep(300, 1400, 0.50, 0.14, 1.5);
      } else {
        tone(340, 110, 0.40, 0.20, 'sine');
      }
    },

    thud(intensity = 0.5) {
      if (!enabled) return;
      const now = performance.now();
      if (now - lastThudAt < 65) return;
      lastThudAt = now;
      const v = Math.min(1, Math.max(0.2, intensity));
      tone(110 + v * 50, 44, 0.13, 0.20 * v, 'triangle');
      noiseSweep(320, 120, 0.08, 0.12 * v, 1.1);
    },

    setWellHum(active, intensity = 0.7) {
      if (!ctx || !wellGain || !wellOsc) return;
      const target = enabled && active ? 0.26 * intensity : 0;
      wellGain.gain.setTargetAtTime(target, ctx.currentTime, 0.10);
      wellOsc.frequency.setTargetAtTime(active ? 48 + intensity * 26 : 48, ctx.currentTime, 0.16);
    },

    // Search open/close
    searchOpen() {
      if (!enabled) return;
      tone(440, 620, 0.14, 0.12, 'sine');
      noiseSweep(900, 2200, 0.12, 0.09, 2.4);
    },

    // ---- Constellation Observatory celestial chimes ----
    starChime(mag = 2, hexColor = '#dce9ff') {
      if (!enabled) return;
      // Brighter star -> richer resonance; hotter blue -> higher pitch; red giant -> warm low!
      const isWarm = hexColor.includes('eb') || hexColor.includes('e6') || hexColor.includes('f7c') || hexColor.includes('e5a');
      const pentatonic = isWarm
        ? [261.63, 293.66, 329.63, 392.00, 440.00]
        : [523.25, 587.33, 659.25, 783.99, 880.00];
      const note = pentatonic[Math.floor(Math.random() * pentatonic.length)];
      const loud = Math.max(0.11, Math.min(0.24, 0.24 - mag * 0.025));
      tone(note, note * 1.002, 0.58, loud, 'sine');
      tone(note * 2, note * 2.004, 0.42, loud * 0.35, 'triangle', 0.02);
    },

    constellationTrace(edgeCount = 5) {
      if (!enabled) return;
      const scale = [329.63, 392.00, 440.00, 523.25, 587.33, 659.25, 783.99, 880.00];
      noiseSweep(480, 1900, 0.46, 0.12, 2.2);
      const n = Math.min(6, Math.max(3, edgeCount));
      for (let i = 0; i < n; i++) {
        tone(scale[i % scale.length], scale[i % scale.length], 0.36, 0.095, 'sine', i * 0.075);
      }
    },

    depthShift(is3d) {
      if (!enabled) return;
      if (is3d) {
        tone(110, 220, 0.62, 0.22, 'triangle');
        noiseSweep(260, 1800, 0.52, 0.16, 1.4);
      } else {
        tone(220, 110, 0.48, 0.20, 'triangle');
        noiseSweep(1600, 260, 0.42, 0.14, 1.4);
      }
    },

    timeWarp(playing) {
      if (!enabled) return;
      tone(playing ? 293.66 : 440, playing ? 587.33 : 220, 0.34, 0.16, 'sine');
      noiseSweep(playing ? 500 : 1400, playing ? 1600 : 400, 0.28, 0.11, 2.0);
    },

    // ---- Spectral Spin, Warp Tunnel & Spiral Gallery Foley ----
    spectralShift(tempNorm = 0.5) {
      if (!enabled) return;
      const base = 110 + tempNorm * 240;
      tone(base, base * 1.45, 0.44, 0.20, 'triangle');
      tone(base * 2, base * 1.5, 0.34, 0.11, 'sine', 0.04);
      noiseSweep(300 + tempNorm * 400, 1400 + tempNorm * 1200, 0.36, 0.14, 1.8);
    },

    warpPulse(speedNorm = 0.5) {
      if (!enabled) return;
      const f = 90 + speedNorm * 310;
      tone(f, f * 1.75, 0.26, 0.12 + speedNorm * 0.10, 'sine');
      noiseSweep(400 + speedNorm * 900, 1800 + speedNorm * 2400, 0.24, 0.09 + speedNorm * 0.09, 2.4);
    },

    spiralStep() {
      const now = performance.now();
      if (!enabled || now - lastHoverAt < 65) return;
      lastHoverAt = now;
      tone(520 + Math.random() * 160, 440, 0.075, 0.085, 'sine');
    }
  };

  window.AphelionAudio = api;
})();
