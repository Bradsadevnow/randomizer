/* ═══════════════════════════════════════════════════════════════
   ECHO :: CHAOS LAYER
   Everything in this file is load-bearing for exactly nothing.
   Added because the feedback was "it could be more fun."
   ═══════════════════════════════════════════════════════════════ */

(function () {
  'use strict';

  const CHAOS_KEY = 'echo_chaos_state';

  /* ---------------------------------------------------------------
     Persisted chaos state (kept in its own key so a corrupt or
     stale save can never take the main app down with it)
     --------------------------------------------------------------- */
  const defaultChaos = () => ({
    unlocked: [],
    airhorns: 0,
    lifetimeDraws: 0,
    bestRarity: null
  });

  let chaos = defaultChaos();
  try {
    const raw = localStorage.getItem(CHAOS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') Object.assign(chaos, parsed);
    }
  } catch (e) {
    chaos = defaultChaos();
  }
  if (!Array.isArray(chaos.unlocked)) chaos.unlocked = [];
  if (typeof chaos.airhorns !== 'number') chaos.airhorns = 0;
  if (typeof chaos.lifetimeDraws !== 'number') chaos.lifetimeDraws = 0;

  function saveChaos() {
    try {
      localStorage.setItem(CHAOS_KEY, JSON.stringify(chaos));
    } catch (e) {
      /* incognito, quota, whatever — the joke survives without it */
    }
  }

  const $ = (id) => document.getElementById(id);
  const rand = (a, b) => a + Math.random() * (b - a);
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const commas = (n) => Math.round(n).toLocaleString('en-US');

  /* ═══════════════════════════════════════════════════════════════
     1. AUDIO — a soundboard, synthesized from nothing
     ═══════════════════════════════════════════════════════════════ */
  const Audio = {
    ctx: null,
    on() {
      if (!this.ctx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return null;
        this.ctx = new AC();
      }
      if (this.ctx.state === 'suspended') this.ctx.resume();
      return this.ctx;
    },
    noiseBuffer(seconds) {
      const ctx = this.ctx;
      const len = Math.floor(ctx.sampleRate * seconds);
      const buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
      return buf;
    },

    airhorn() {
      const ctx = this.on(); if (!ctx) return;
      const now = ctx.currentTime;
      const blasts = [
        { t: 0.00, d: 0.30 },
        { t: 0.36, d: 0.30 },
        { t: 0.72, d: 0.85 }
      ];
      blasts.forEach(b => {
        [0, 3, -4, 7].forEach((detune, i) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          const filter = ctx.createBiquadFilter();
          filter.type = 'bandpass';
          filter.frequency.value = 1400;
          filter.Q.value = 1.2;

          osc.type = 'sawtooth';
          osc.detune.value = detune * 7;
          osc.frequency.setValueAtTime(300, now + b.t);
          osc.frequency.exponentialRampToValueAtTime(466, now + b.t + 0.05);

          const vol = 0.10 / (i + 1);
          gain.gain.setValueAtTime(0.0001, now + b.t);
          gain.gain.exponentialRampToValueAtTime(vol, now + b.t + 0.02);
          gain.gain.setValueAtTime(vol, now + b.t + b.d - 0.06);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + b.t + b.d);

          osc.connect(filter); filter.connect(gain); gain.connect(ctx.destination);
          osc.start(now + b.t); osc.stop(now + b.t + b.d + 0.02);
        });
      });
    },

    trombone() {
      const ctx = this.on(); if (!ctx) return;
      const now = ctx.currentTime;
      // wah — wah — wah — waaaaah
      const steps = [
        { f: 233.08, t: 0.00, d: 0.28 },
        { f: 207.65, t: 0.30, d: 0.28 },
        { f: 185.00, t: 0.60, d: 0.28 },
        { f: 174.61, t: 0.90, d: 0.95 }
      ];
      steps.forEach((s, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        const filter = ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(900, now + s.t);
        filter.frequency.exponentialRampToValueAtTime(420, now + s.t + s.d);

        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(s.f, now + s.t);
        if (idx === steps.length - 1) {
          osc.frequency.exponentialRampToValueAtTime(s.f * 0.72, now + s.t + s.d);
        }

        // vibrato on the last, sad note
        if (idx === steps.length - 1) {
          const lfo = ctx.createOscillator();
          const lfoGain = ctx.createGain();
          lfo.frequency.value = 5.5;
          lfoGain.gain.value = 4;
          lfo.connect(lfoGain); lfoGain.connect(osc.frequency);
          lfo.start(now + s.t); lfo.stop(now + s.t + s.d);
        }

        gain.gain.setValueAtTime(0.0001, now + s.t);
        gain.gain.exponentialRampToValueAtTime(0.13, now + s.t + 0.04);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + s.t + s.d);

        osc.connect(filter); filter.connect(gain); gain.connect(ctx.destination);
        osc.start(now + s.t); osc.stop(now + s.t + s.d + 0.02);
      });
    },

    boom() {
      const ctx = this.on(); if (!ctx) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(120, now);
      osc.frequency.exponentialRampToValueAtTime(32, now + 0.55);
      gain.gain.setValueAtTime(0.45, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.65);
      osc.connect(gain); gain.connect(ctx.destination);
      osc.start(now); osc.stop(now + 0.7);

      // click transient so it reads on laptop speakers
      const click = ctx.createOscillator();
      const cg = ctx.createGain();
      click.type = 'square';
      click.frequency.setValueAtTime(900, now);
      cg.gain.setValueAtTime(0.06, now);
      cg.gain.exponentialRampToValueAtTime(0.0005, now + 0.05);
      click.connect(cg); cg.connect(ctx.destination);
      click.start(now); click.stop(now + 0.06);
    },

    applause() {
      const ctx = this.on(); if (!ctx) return;
      const now = ctx.currentTime;
      const src = ctx.createBufferSource();
      src.buffer = this.noiseBuffer(2.4);
      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.value = 2200;
      filter.Q.value = 0.7;
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.22, now + 0.18);
      gain.gain.setValueAtTime(0.22, now + 1.2);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 2.35);
      src.connect(filter); filter.connect(gain); gain.connect(ctx.destination);
      src.start(now); src.stop(now + 2.4);
    },

    scratch() {
      const ctx = this.on(); if (!ctx) return;
      const now = ctx.currentTime;
      const src = ctx.createBufferSource();
      src.buffer = this.noiseBuffer(0.7);
      src.playbackRate.setValueAtTime(1.8, now);
      src.playbackRate.linearRampToValueAtTime(0.35, now + 0.16);
      src.playbackRate.linearRampToValueAtTime(2.2, now + 0.30);
      src.playbackRate.linearRampToValueAtTime(0.2, now + 0.46);
      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.value = 1100;
      filter.Q.value = 3.5;
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.3, now);
      gain.gain.exponentialRampToValueAtTime(0.0005, now + 0.5);
      src.connect(filter); filter.connect(gain); gain.connect(ctx.destination);
      src.start(now); src.stop(now + 0.55);
    },

    drumroll() {
      const ctx = this.on(); if (!ctx) return;
      const now = ctx.currentTime;
      let t = 0, gap = 0.075;
      while (t < 1.6) {
        const src = ctx.createBufferSource();
        src.buffer = this.noiseBuffer(0.05);
        const filter = ctx.createBiquadFilter();
        filter.type = 'bandpass';
        filter.frequency.value = 320;
        filter.Q.value = 1.1;
        const gain = ctx.createGain();
        gain.gain.setValueAtTime(0.16, now + t);
        gain.gain.exponentialRampToValueAtTime(0.001, now + t + 0.05);
        src.connect(filter); filter.connect(gain); gain.connect(ctx.destination);
        src.start(now + t); src.stop(now + t + 0.05);
        t += gap;
        gap = Math.max(0.022, gap * 0.93);
      }
      // crash to land it
      const crash = ctx.createBufferSource();
      crash.buffer = this.noiseBuffer(1.4);
      const hp = ctx.createBiquadFilter();
      hp.type = 'highpass';
      hp.frequency.value = 4500;
      const cg = ctx.createGain();
      cg.gain.setValueAtTime(0.3, now + t);
      cg.gain.exponentialRampToValueAtTime(0.0005, now + t + 1.3);
      crash.connect(hp); hp.connect(cg); cg.connect(ctx.destination);
      crash.start(now + t); crash.stop(now + t + 1.4);
    },

    // ascending sting whose length and sparkle scale with rarity
    raritySting(tier) {
      const ctx = this.on(); if (!ctx) return;
      const now = ctx.currentTime;
      const scales = [
        [523.25, 659.25],
        [523.25, 659.25, 783.99],
        [523.25, 659.25, 783.99, 1046.5],
        [523.25, 659.25, 783.99, 1046.5, 1318.5],
        [523.25, 622.25, 783.99, 987.77, 1244.5, 1568.0],
        [523.25, 659.25, 830.61, 1046.5, 1318.5, 1661.2, 2093.0]
      ];
      const notes = scales[clamp(tier, 0, scales.length - 1)];
      notes.forEach((f, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = tier >= 4 ? 'triangle' : 'sine';
        osc.frequency.setValueAtTime(f, now + i * 0.065);
        gain.gain.setValueAtTime(0.0001, now + i * 0.065);
        gain.gain.exponentialRampToValueAtTime(0.07 + tier * 0.008, now + i * 0.065 + 0.01);
        gain.gain.exponentialRampToValueAtTime(0.0005, now + i * 0.065 + 0.35);
        osc.connect(gain); gain.connect(ctx.destination);
        osc.start(now + i * 0.065); osc.stop(now + i * 0.065 + 0.36);
      });
    },

    unlock() {
      const ctx = this.on(); if (!ctx) return;
      const now = ctx.currentTime;
      [880, 1174.66].forEach((f, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'square';
        osc.frequency.setValueAtTime(f, now + i * 0.09);
        gain.gain.setValueAtTime(0.05, now + i * 0.09);
        gain.gain.exponentialRampToValueAtTime(0.0005, now + i * 0.09 + 0.18);
        osc.connect(gain); gain.connect(ctx.destination);
        osc.start(now + i * 0.09); osc.stop(now + i * 0.09 + 0.2);
      });
    },

    isKaraokePlaying: false,
    karaokeTimer: null,
    karaokeStep: 0,

    startKaraokeBeat() {
      if (this.isKaraokePlaying) return;
      this.isKaraokePlaying = true;
      this.karaokeStep = 0;
      const ctx = this.on(); if (!ctx) return;
      
      const playStep = () => {
        if (!this.isKaraokePlaying) return;
        const now = ctx.currentTime;
        const s = this.karaokeStep % 16;
        
        // Kick on beats 0, 4, 8, 12
        if (s % 4 === 0) {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.frequency.setValueAtTime(130, now);
          osc.frequency.exponentialRampToValueAtTime(35, now + 0.1);
          gain.gain.setValueAtTime(0.2, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
          osc.connect(gain); gain.connect(ctx.destination);
          osc.start(now); osc.stop(now + 0.12);
        }

        // Snare on beats 4, 12
        if (s === 4 || s === 12) {
          const bufSrc = ctx.createBufferSource();
          bufSrc.buffer = this.noiseBuffer(0.09);
          const gain = ctx.createGain();
          gain.gain.setValueAtTime(0.12, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
          bufSrc.connect(gain); gain.connect(ctx.destination);
          bufSrc.start(now); bufSrc.stop(now + 0.09);
        }

        // Bass synth chords
        if (s % 2 === 0) {
          const bassNotes = [130.81, 155.56, 174.61, 116.54];
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sawtooth';
          osc.frequency.setValueAtTime(bassNotes[Math.floor(s / 4)], now);
          gain.gain.setValueAtTime(0.04, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
          osc.connect(gain); gain.connect(ctx.destination);
          osc.start(now); osc.stop(now + 0.16);
        }

        this.karaokeStep++;
        this.karaokeTimer = setTimeout(playStep, 125);
      };
      playStep();
    },

    stopKaraokeBeat() {
      this.isKaraokePlaying = false;
      if (this.karaokeTimer) {
        clearTimeout(this.karaokeTimer);
        this.karaokeTimer = null;
      }
    }
  };

  /* ═══════════════════════════════════════════════════════════════
     2. RARITY — a gacha system bolted onto a question generator.
        The rarity affects nothing. That is the entire joke.
     ═══════════════════════════════════════════════════════════════ */
  const RARITIES = [
    { id: 'common',    label: 'Common',    weight: 50,  flavor: 'A question. It exists.' },
    { id: 'uncommon',  label: 'Uncommon',  weight: 25,  flavor: 'Marginally shinier. Same question.' },
    { id: 'rare',      label: 'Rare',      weight: 15,  flavor: 'Chat noticed this one.' },
    { id: 'epic',      label: 'Epic',      weight: 7,   flavor: 'Clip it. Clip it now.' },
    { id: 'legendary', label: 'LEGENDARY', weight: 2.5, flavor: 'This one goes in the trailer.' },
    { id: 'mythic',    label: '✦ MYTHIC ✦', weight: 0.5, flavor: '0.5% pull rate. No refunds. No pity timer.' }
  ];
  const RARITY_TOTAL = RARITIES.reduce((s, r) => s + r.weight, 0);

  function rollRarity() {
    let roll = Math.random() * RARITY_TOTAL;
    for (let i = 0; i < RARITIES.length; i++) {
      roll -= RARITIES[i].weight;
      if (roll <= 0) return i;
    }
    return 0;
  }

  /* ═══════════════════════════════════════════════════════════════
     3. COMPLICATIONS — 30% of questions arrive cursed
     ═══════════════════════════════════════════════════════════════ */
  const COMPLICATIONS = [
    'Answer this one in a wrestling promo voice.',
    'You must work the word "monetized" into the answer.',
    'Answer as if you are, in fact, the producer.',
    'Every sentence must begin with "bro".',
    'You are not allowed to say the word "question".',
    'Answer it, then immediately call a timeout on yourself.',
    'Deliver the entire answer as karaoke.',
    'Your answer must contain exactly one confident lie.',
    'Answer in under 15 seconds. The rest of the timer is silence.',
    'Somebody else has to answer this one for you.',
    'End the answer with an unrelated Ric Flair fact.',
    'Answer it twice: once as a heel, once as a babyface.',
    'Raise your voice one full octave before you finish.',
    'Reference a video game you have never played.',
    'Answer normally. Chat decides whether it counted.',
    'You must stand up. Nobody will be able to tell. Do it anyway.'
  ];

  /* ═══════════════════════════════════════════════════════════════
     4. ACHIEVEMENTS
     ═══════════════════════════════════════════════════════════════ */
  const ACHIEVEMENTS = [
    { id: 'first_blood', icon: '🩸', name: 'First Blood',        desc: 'Draw your first question.' },
    { id: 'gacha',       icon: '🎰', name: 'Gacha Addict',       desc: 'Draw 10 questions, lifetime.' },
    { id: 'whale',       icon: '🐋', name: 'Whale Behavior',     desc: 'Draw 50 questions, lifetime.' },
    { id: 'legendary',   icon: '🌟', name: 'Legendary Pull',     desc: 'Pull a Legendary or better.' },
    { id: 'mythic',      icon: '✦',  name: 'Statistical Anomaly', desc: 'Pull a Mythic. 0.5%. Genuinely.' },
    { id: 'coward',      icon: '🐔', name: 'Coward',             desc: 'Pause the timer mid-question.' },
    { id: 'overtime',    icon: '⏰', name: 'Overtime',           desc: 'Let a timer run all the way out.' },
    { id: 'nihilist',    icon: '💀', name: 'Nihilist',           desc: 'Reset the session having drawn nothing.' },
    { id: 'wiped',       icon: '🏁', name: 'Deck Wiped',         desc: 'Empty the entire deck in one session.' },
    { id: 'speedrun',    icon: '⚡', name: 'Speedrun Any%',      desc: 'Draw 5 questions inside 60 seconds.' },
    { id: 'rapid_fire',  icon: '🔥', name: 'Rapid-Fire Blitz',   desc: 'Answer 3 questions under 5 seconds each.' },
    { id: 'sit_on_deck', icon: '⌨️', name: 'Sit on the Deck',     desc: 'Accidentally hold or spam Spacebar skips.' },
    { id: 'pause_spammer', icon: '⏸️', name: 'Timer Cheesemonger', desc: 'Rapidly toggle pause 4 times in 3 seconds.' },
    { id: 'custom_master', icon: '🎨', name: 'Stream Architect', desc: 'Create a custom stream achievement.' },
    { id: 'twoface',     icon: '🌗', name: 'Two-Faced',          desc: 'Switch themes. Pick a side.' },
    { id: 'airhorn',     icon: '📯', name: 'Airhorn Enthusiast', desc: 'Deploy the airhorn 10 times.' },
    { id: 'snooper',     icon: '🕵️', name: 'Backstage Pass',     desc: 'Open the configuration panel.' },
    { id: 'cursed',      icon: '🃏', name: 'Cursed Draw',        desc: 'Receive a complication.' }
  ];

  function unlock(id) {
    if (chaos.unlocked.includes(id)) return;
    const a = ACHIEVEMENTS.find(x => x.id === id);
    if (!a) return;
    chaos.unlocked.push(id);
    saveChaos();
    renderAchievements();
    Audio.unlock();
    showAchievementToast(a);
  }

  let achievementQueue = [];
  let achievementShowing = false;

  function showAchievementToast(a) {
    achievementQueue.push(a);
    if (!achievementShowing) drainAchievementQueue();
  }

  function drainAchievementQueue() {
    const a = achievementQueue.shift();
    if (!a) { achievementShowing = false; return; }
    achievementShowing = true;
    const el = $('achievement-toast');
    $('achievement-toast-icon').textContent = a.icon;
    $('achievement-toast-name').textContent = a.name;
    $('achievement-toast-desc').textContent = a.desc;
    el.classList.add('show');
    setTimeout(() => {
      el.classList.remove('show');
      setTimeout(drainAchievementQueue, 350);
    }, 3200);
  }

  function renderAchievements() {
    const grid = $('achievement-grid');
    if (!grid) return;
    grid.innerHTML = '';
    ACHIEVEMENTS.forEach(a => {
      const got = chaos.unlocked.includes(a.id);
      const el = document.createElement('div');
      el.className = 'achievement' + (got ? ' unlocked' : '');
      el.title = got ? `${a.name} — ${a.desc}` : `??? — ${a.desc}`;
      el.innerHTML = `<span class="achievement-icon"></span><span class="achievement-name"></span>`;
      el.querySelector('.achievement-icon').textContent = got ? a.icon : '🔒';
      el.querySelector('.achievement-name').textContent = got ? a.name : '???';
      grid.appendChild(el);
    });
    const count = $('achievement-count');
    if (count) count.textContent = `${chaos.unlocked.length} / ${ACHIEVEMENTS.length}`;
  }

  /* ═══════════════════════════════════════════════════════════════
     5. BROADCAST TELEMETRY — eight gauges measuring nothing
     ═══════════════════════════════════════════════════════════════ */
  const METRICS = [
    { id: 'cringe',     label: 'Cringe Coefficient',    unit: '%',  value: 34.2,  min: 0, max: 100, drift: 3.2, dec: 1 },
    { id: 'tangent',    label: 'Tangent Probability',   unit: '%',  value: 61.7,  min: 0, max: 100, drift: 4.5, dec: 1 },
    { id: 'derail',     label: 'Derailment Risk',       unit: '%',  value: 22.9,  min: 0, max: 100, drift: 5.0, dec: 1 },
    { id: 'retention',  label: 'Audience Retention',    unit: '%',  value: 100,   special: 'retention', dec: 1 },
    { id: 'sponsor',    label: 'Sponsor Confidence',    unit: '%',  value: 88.4,  special: 'sponsor', dec: 1 },
    { id: 'vibes',      label: 'Vibes',                 unit: ' vU', value: 41208, min: 0, max: 99999, drift: 1400, int: true },
    { id: 'parasocial', label: 'Parasocial Index',      unit: '',   value: 7.42,  min: 0, max: 10, drift: 0.35, dec: 2 },
    { id: 'qph',        label: 'Questions / Yr (ann.)', unit: '',   special: 'qph', int: true }
  ];

  const SPARK_POINTS = 28;
  const sessionStart = Date.now();
  let sessionDraws = 0;

  METRICS.forEach(m => {
    m.history = new Array(SPARK_POINTS).fill(m.value || 0);
    m.prev = m.value || 0;
  });

  function buildMetrics() {
    const grid = $('metric-grid');
    if (!grid) return;
    grid.innerHTML = '';
    METRICS.forEach(m => {
      const tile = document.createElement('div');
      tile.className = 'metric-tile';
      tile.innerHTML = `
        <div class="metric-label"></div>
        <div class="metric-value-row">
          <span class="metric-value" id="mv-${m.id}">--</span>
          <span class="metric-delta" id="md-${m.id}"></span>
        </div>
        <svg class="metric-spark" viewBox="0 0 100 26" preserveAspectRatio="none">
          <polyline id="ms-${m.id}" points="" />
        </svg>
      `;
      tile.querySelector('.metric-label').textContent = m.label;
      grid.appendChild(tile);
    });
  }

  function tickMetrics() {
    const elapsedMin = Math.max(0.25, (Date.now() - sessionStart) / 60000);

    METRICS.forEach(m => {
      m.prev = m.value;

      if (m.special === 'retention') {
        // only ever goes down. this is the bit.
        m.value -= rand(0.05, 0.45);
      } else if (m.special === 'sponsor') {
        const cringe = METRICS.find(x => x.id === 'cringe').value;
        m.value = clamp(100 - cringe * 0.85 + rand(-3, 3), 0, 100);
      } else if (m.special === 'qph') {
        m.value = (sessionDraws / elapsedMin) * 525600;
      } else {
        m.value = clamp(m.value + rand(-m.drift, m.drift), m.min, m.max);
      }

      m.history.push(m.value);
      if (m.history.length > SPARK_POINTS) m.history.shift();

      const valEl = $('mv-' + m.id);
      const deltaEl = $('md-' + m.id);
      const sparkEl = $('ms-' + m.id);
      if (!valEl) return;

      const shown = m.int ? commas(m.value) : m.value.toFixed(m.dec || 1);
      valEl.textContent = shown + (m.unit || '');
      valEl.classList.toggle('negative', m.value < 0);

      const d = m.value - m.prev;
      const dTxt = m.int ? commas(Math.abs(d)) : Math.abs(d).toFixed(m.dec || 1);
      deltaEl.textContent = (d >= 0 ? '▲ ' : '▼ ') + dTxt;
      deltaEl.className = 'metric-delta ' + (d >= 0 ? 'up' : 'down');

      // sparkline, normalized to its own visible window
      const lo = Math.min.apply(null, m.history);
      const hi = Math.max.apply(null, m.history);
      const span = (hi - lo) || 1;
      const pts = m.history.map((v, i) => {
        const x = (i / (SPARK_POINTS - 1)) * 100;
        const y = 24 - ((v - lo) / span) * 22;
        return x.toFixed(1) + ',' + y.toFixed(1);
      }).join(' ');
      sparkEl.setAttribute('points', pts);
    });

    const retention = METRICS.find(m => m.id === 'retention').value;
    const note = $('telemetry-footnote');
    if (note) {
      note.textContent = retention < 0
        ? FOOTNOTES_NEGATIVE[Math.floor(Date.now() / 8000) % FOOTNOTES_NEGATIVE.length]
        : FOOTNOTES[Math.floor(Date.now() / 8000) % FOOTNOTES.length];
    }
  }

  const FOOTNOTES = [
    'Figures unaudited. Methodology proprietary. Methodology does not exist.',
    'Vibes measured in vibeUnits (vU), an SI-adjacent standard we invented.',
    'Parasocial Index calibrated against a control group of one guy.',
    'Cringe Coefficient is directional only and should not inform trading decisions.',
    'Derailment Risk assumes a spherical podcast in a vacuum.',
    'Annualized figures extrapolate this session forward with total confidence.'
  ];
  const FOOTNOTES_NEGATIVE = [
    '⚠ Retention below zero implies viewers are being created solely to leave.',
    '⚠ Negative retention detected. The model is not designed for this. Nobody is.',
    '⚠ You are now losing audience members who were never here.'
  ];

  /* ═══════════════════════════════════════════════════════════════
     6. TICKER — a market for things that are not securities
     ═══════════════════════════════════════════════════════════════ */
  const TICKERS = [
    { sym: '$JAY',      v: 142.60 },
    { sym: '$BRADLEY',  v: 88.10 },
    { sym: '$WRSTL',    v: 301.75 },
    { sym: '$KARAOKE',  v: 12.40 },
    { sym: '$TIMEOUT',  v: 66.66 },
    { sym: '$MONETIZE', v: 0.03 },
    { sym: '$PRODUCER', v: 405.20 },
    { sym: '$DEADCELLS', v: 74.90 },
    { sym: '$MJF',      v: 999.99 },
    { sym: '$LEGDROP',  v: 3.10 },
    { sym: '$CHAT',     v: 218.45 },
    { sym: '$WHOREHOUSE', v: 51.00 }
  ];

  function renderTicker() {
    const track = $('ticker-track');
    if (!track) return;
    const build = () => TICKERS.map(t => {
      const pct = t.pct || 0;
      const cls = pct >= 0 ? 'up' : 'down';
      const arrow = pct >= 0 ? '▲' : '▼';
      return `<span class="ticker-item"><b>${t.sym}</b> ${t.v.toFixed(2)} <i class="${cls}">${arrow}${Math.abs(pct).toFixed(2)}%</i></span>`;
    }).join('');
    // duplicated so the marquee loop is seamless
    track.innerHTML = build() + build();
  }

  function tickTicker() {
    TICKERS.forEach(t => {
      const pct = rand(-6, 6.2);
      t.pct = pct;
      t.v = Math.max(0.01, t.v * (1 + pct / 100));
    });
    renderTicker();
  }

  /* ═══════════════════════════════════════════════════════════════
     7. WIRING
     ═══════════════════════════════════════════════════════════════ */
  const SOUNDS = [
    { id: 'airhorn',  emoji: '📯', label: 'Airhorn',   fn: () => { Audio.airhorn(); chaos.airhorns++; saveChaos(); if (chaos.airhorns >= 10) unlock('airhorn'); } },
    { id: 'trombone', emoji: '🎺', label: 'Sad Trombone', fn: () => Audio.trombone() },
    { id: 'boom',     emoji: '💥', label: 'Boom',      fn: () => Audio.boom() },
    { id: 'applause', emoji: '👏', label: 'Applause',  fn: () => Audio.applause() },
    { id: 'scratch',  emoji: '💿', label: 'Scratch',   fn: () => Audio.scratch() },
    { id: 'drumroll', emoji: '🥁', label: 'Drum Roll', fn: () => Audio.drumroll() }
  ];

  function buildSoundboard() {
    const grid = $('soundboard-grid');
    if (!grid) return;
    grid.innerHTML = '';
    SOUNDS.forEach(s => {
      const btn = document.createElement('button');
      btn.className = 'sound-btn';
      btn.type = 'button';
      btn.innerHTML = `<span class="sound-emoji"></span><span class="sound-label"></span>`;
      btn.querySelector('.sound-emoji').textContent = s.emoji;
      btn.querySelector('.sound-label').textContent = s.label;
      btn.addEventListener('click', () => {
        s.fn();
        btn.classList.remove('hit');
        void btn.offsetWidth;
        btn.classList.add('hit');
      });
      grid.appendChild(btn);
    });
  }

  function flashScreen(rarityId) {
    const flash = $('rarity-flash');
    if (!flash) return;
    flash.className = 'rarity-flash rarity-' + rarityId;
    void flash.offsetWidth;
    flash.classList.add('fire');
    setTimeout(() => flash.classList.remove('fire'), 1200);
  }

  // Speedrun tracking
  let drawTimes = [];

  document.addEventListener('echo:draw', (e) => {
    const front = document.querySelector('.card-face.front');
    const tag = $('card-rarity-tag');

    // --- rarity roll ---
    const tier = rollRarity();
    const r = RARITIES[tier];
    if (front) {
      RARITIES.forEach(x => front.classList.remove('rarity-' + x.id));
      front.classList.add('rarity-' + r.id);
    }
    if (tag) {
      tag.textContent = r.label;
      tag.className = 'card-tag rarity-tag rarity-' + r.id;
      tag.title = r.flavor;
    }
    Audio.raritySting(tier);
    if (tier >= 4) {
      flashScreen(r.id);
      showChaosToast(`${r.label} PULL — ${r.flavor}`);
    }
    if (tier >= 4) unlock('legendary');
    if (tier >= 5) unlock('mythic');

    // --- complication roll ---
    const banner = $('complication-banner');
    const karaokeControls = $('karaoke-controls');
    if (banner) {
      if (Math.random() < 0.30) {
        const complicationText = COMPLICATIONS[Math.floor(Math.random() * COMPLICATIONS.length)];
        $('complication-text').textContent = complicationText;
        banner.classList.add('show');
        unlock('cursed');

        // Check for Karaoke complication to show backing beat button
        if (complicationText.includes('karaoke') && karaokeControls) {
          karaokeControls.style.display = 'block';
        } else if (karaokeControls) {
          karaokeControls.style.display = 'none';
          Audio.stopKaraokeBeat();
        }
      } else {
        banner.classList.remove('show');
        if (karaokeControls) {
          karaokeControls.style.display = 'none';
          Audio.stopKaraokeBeat();
        }
      }
    }

    // --- counters + achievements ---
    sessionDraws++;
    chaos.lifetimeDraws++;
    saveChaos();
    unlock('first_blood');
    if (chaos.lifetimeDraws >= 10) unlock('gacha');
    if (chaos.lifetimeDraws >= 50) unlock('whale');
    if (e.detail && e.detail.remaining === 0) unlock('wiped');

    const now = Date.now();
    drawTimes.push(now);
    drawTimes = drawTimes.filter(t => now - t <= 60000);
    if (drawTimes.length >= 5) unlock('speedrun');

    // Rapid-Fire Blitz achievement detection (< 5s between draws)
    if (drawTimes.length >= 2) {
      const lastTwo = drawTimes.slice(-2);
      if (lastTwo[1] - lastTwo[0] < 5000) {
        rapidFireCount++;
        if (rapidFireCount >= 3) unlock('rapid_fire');
      } else {
        rapidFireCount = 0;
      }
    }

    // audience retention takes a hit on every question
    const ret = METRICS.find(m => m.id === 'retention');
    ret.value -= rand(0.8, 4.2);
    const cringe = METRICS.find(m => m.id === 'cringe');
    cringe.value = clamp(cringe.value + rand(-6, 9), 0, 100);
  });

  // Track rapid-fire streak & spacebar sit-on-deck
  let rapidFireCount = 0;
  let spacePressTimes = [];
  let pauseToggleTimes = [];

  // Karaoke backing beat button listener
  const karaokeBtn = $('karaoke-toggle-btn');
  if (karaokeBtn) {
    karaokeBtn.addEventListener('click', () => {
      const textSpan = $('karaoke-btn-text');
      if (Audio.isKaraokePlaying) {
        Audio.stopKaraokeBeat();
        if (textSpan) textSpan.textContent = 'Play Backing Beat';
      } else {
        Audio.startKaraokeBeat();
        if (textSpan) textSpan.textContent = 'Pause Backing Beat 🎵';
      }
    });
  }

  document.addEventListener('echo:reset', (e) => {
    const front = document.querySelector('.card-face.front');
    const tag = $('card-rarity-tag');
    if (front) RARITIES.forEach(x => front.classList.remove('rarity-' + x.id));
    if (tag) { tag.textContent = 'Ready'; tag.className = 'card-tag rarity-tag'; tag.title = ''; }
    const banner = $('complication-banner');
    if (banner) banner.classList.remove('show');
    const karaokeControls = $('karaoke-controls');
    if (karaokeControls) karaokeControls.style.display = 'none';
    Audio.stopKaraokeBeat();

    if (e.detail && e.detail.askedBefore === 0) unlock('nihilist');

    // retention resets, because the model has no memory and neither does the audience
    const ret = METRICS.find(m => m.id === 'retention');
    ret.value = 100;
    ret.history = new Array(SPARK_POINTS).fill(100);
    drawTimes = [];
    rapidFireCount = 0;
  });

  document.addEventListener('echo:timerend', () => unlock('overtime'));
  
  document.addEventListener('echo:timerpause', (e) => {
    if (e.detail && e.detail.paused) unlock('coward');
    
    // Track pause spamming for achievement
    const now = Date.now();
    pauseToggleTimes.push(now);
    pauseToggleTimes = pauseToggleTimes.filter(t => now - t <= 3000);
    if (pauseToggleTimes.length >= 4) unlock('pause_spammer');
  });

  document.addEventListener('echo:theme', () => unlock('twoface'));
  document.addEventListener('echo:configure', () => unlock('snooper'));

  // Listener for Stream/Chat Custom Achievements
  document.addEventListener('echo:add_custom_achievement', (e) => {
    if (e.detail && e.detail.name && e.detail.desc) {
      const customId = 'custom_' + Date.now();
      ACHIEVEMENTS.push({
        id: customId,
        icon: e.detail.icon || '⭐',
        name: e.detail.name,
        desc: e.detail.desc
      });
      unlock(customId);
      unlock('custom_master');
      renderAchievements();
    }
  });

  // reuse the app's toast without depending on its internals
  function showChaosToast(msg) {
    const toast = $('toast');
    const msgEl = $('toast-message');
    if (!toast || !msgEl) return;
    msgEl.textContent = msg;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 2800);
  }

  // spacebar draws, unless you're typing or sitting on the keyboard
  document.addEventListener('keydown', (e) => {
    if (e.code !== 'Space') return;
    const t = e.target;
    if (t && (t.tagName === 'TEXTAREA' || t.tagName === 'INPUT' || t.isContentEditable)) return;
    if (document.getElementById('settings-modal').classList.contains('open')) return;
    if (document.getElementById('audio-modal').classList.contains('open')) return;

    // Check Spacebar hold protection setting
    const protectionToggle = $('spacebar-protection-toggle');
    const protectionActive = protectionToggle ? protectionToggle.checked : true;

    // Trigger achievement if key is being held down or spammed
    if (e.repeat) {
      unlock('sit_on_deck');
      if (protectionActive) {
        e.preventDefault();
        return; // Prevent accidental deck skipping when held
      }
    }

    const now = Date.now();
    spacePressTimes.push(now);
    spacePressTimes = spacePressTimes.filter(t => now - t <= 1200);
    if (spacePressTimes.length >= 4) {
      unlock('sit_on_deck');
      if (protectionActive && spacePressTimes.length > 4) {
        e.preventDefault();
        return;
      }
    }

    e.preventDefault();
    const btn = $('draw-btn');
    if (btn) btn.click();
  });

  /* ═══════════════════════════════════════════════════════════════
     8. BOOT
     ═══════════════════════════════════════════════════════════════ */
  buildMetrics();
  buildSoundboard();
  renderAchievements();
  tickMetrics();
  tickTicker();
  setInterval(tickMetrics, 900);
  setInterval(tickTicker, 2600);
})();
