/* ==========================================================
   AYA'S BIRTHDAY SURPRISE 💗🎀  —  script.js
   1. Helpers            5. Envelope      9. Final galaxy
   2. Starry sky         6. Cake         10. Music player
   3. Floating hearts    7. Fireworks    11. Start
   4. Screens            8. Gallery
   ========================================================== */
(function () {
  'use strict';

  /* ---------- 1. HELPERS ---------- */
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const rand = (min, max) => Math.random() * (max - min) + min;
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const isSmall = () => window.innerWidth < 700;
  const DPR = Math.min(window.devicePixelRatio || 1, 2);
  const COLORS = ['#FFB6D9', '#C8A2FF', '#FFFFFF', '#FF6FB5', '#FFE28A'];

  // every timer goes through here so "Replay" can cancel anything still pending
  let timers = [];
  const later = (fn, ms) => { const id = setTimeout(fn, ms); timers.push(id); return id; };
  const clearTimers = () => { timers.forEach(clearTimeout); timers = []; };

  /* ---------- 2. STARRY SKY (background canvas) ---------- */
  const sky = $('#stars');
  const skyCtx = sky.getContext('2d');
  let stars = [];
  let shooting = null;

  function resizeSky() {
    sky.width = window.innerWidth * DPR;
    sky.height = window.innerHeight * DPR;
    const count = isSmall() ? 90 : 190;
    stars = Array.from({ length: count }, () => ({
      x: Math.random() * sky.width,
      y: Math.random() * sky.height,
      r: rand(0.4, 1.7) * DPR,
      phase: rand(0, Math.PI * 2),
      speed: rand(0.6, 2.2),
      drift: rand(0.02, 0.12) * DPR,
      color: Math.random() < 0.3 ? pick(['#FFB6D9', '#C8A2FF']) : '#FFFFFF'
    }));
  }

  function drawSky(t) {
    skyCtx.clearRect(0, 0, sky.width, sky.height);
    for (const s of stars) {
      s.y -= s.drift;
      if (s.y < -4) { s.y = sky.height + 4; s.x = Math.random() * sky.width; }
      const a = 0.35 + 0.65 * Math.abs(Math.sin(t * 0.001 * s.speed + s.phase));
      skyCtx.globalAlpha = a;
      skyCtx.fillStyle = s.color;
      skyCtx.beginPath();
      skyCtx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      skyCtx.fill();
      if (s.r > 1.3 * DPR) { // soft glow on the biggest stars
        skyCtx.globalAlpha = a * 0.18;
        skyCtx.beginPath();
        skyCtx.arc(s.x, s.y, s.r * 4, 0, Math.PI * 2);
        skyCtx.fill();
      }
    }
    // an occasional shooting star
    if (!shooting && Math.random() < 0.003) {
      shooting = { x: rand(0.2, 1) * sky.width, y: rand(0, 0.35) * sky.height, life: 1 };
    }
    if (shooting) {
      const len = 110 * DPR;
      const grad = skyCtx.createLinearGradient(shooting.x, shooting.y, shooting.x + len, shooting.y - len * 0.5);
      grad.addColorStop(0, 'rgba(255,255,255,' + shooting.life + ')');
      grad.addColorStop(1, 'rgba(255,182,217,0)');
      skyCtx.globalAlpha = 1;
      skyCtx.strokeStyle = grad;
      skyCtx.lineWidth = 1.6 * DPR;
      skyCtx.beginPath();
      skyCtx.moveTo(shooting.x, shooting.y);
      skyCtx.lineTo(shooting.x + len, shooting.y - len * 0.5);
      skyCtx.stroke();
      shooting.x -= 9 * DPR; shooting.y += 4.5 * DPR; shooting.life -= 0.018;
      if (shooting.life <= 0) shooting = null;
    }
    skyCtx.globalAlpha = 1;
  }

  /* ---------- 3. FLOATING HEARTS & BUTTERFLIES ---------- */
  const HEART_SVG = '<svg viewBox="0 0 32 29.6"><path d="M23.6 0c-3.4 0-6.3 2.7-7.6 5.6C14.7 2.7 11.8 0 8.4 0 3.8 0 0 3.8 0 8.4c0 9.4 9.5 11.9 16 21.2 6.1-9.3 16-12.1 16-21.2C32 3.8 28.2 0 23.6 0z"/></svg>';
  const BUTTERFLY_SVG = '<svg viewBox="0 0 40 32"><path d="M19 15C15 4 4 0 1 4c-3 5 3 13 18 12z"/><path d="M21 15C25 4 36 0 39 4c3 5-3 13-18 12z"/><path class="wing-b" d="M19 17c-9 0-14 5-11 10 3 4 9 1 11-9z"/><path class="wing-b" d="M21 17c9 0 14 5 11 10-3 4-9 1-11-9z"/><rect x="19" y="9" width="2" height="16" rx="1"/></svg>';

  function buildFloaters() {
    const box = $('#floaters');
    box.innerHTML = '';
    const total = isSmall() ? 12 : 22;
    for (let i = 0; i < total; i++) {
      const butterfly = i % 4 === 3;
      const el = document.createElement('span');
      el.className = 'floater ' + (butterfly ? 'butterfly' : 'heart');
      el.innerHTML = butterfly ? BUTTERFLY_SVG : HEART_SVG;
      const size = butterfly ? rand(22, 34) : rand(10, 24);
      el.style.width = size + 'px';
      el.style.height = size * (butterfly ? 0.8 : 0.92) + 'px';
      el.style.left = rand(2, 96) + '%';
      el.style.animationDuration = rand(11, 22) + 's';
      el.style.animationDelay = -rand(0, 22) + 's';
      el.style.setProperty('--sway', rand(-60, 60) + 'px');
      el.style.setProperty('--r0', rand(-25, 0) + 'deg');
      el.style.setProperty('--r1', rand(0, 25) + 'deg');
      el.style.setProperty('--o', rand(0.35, 0.8).toFixed(2));
      box.appendChild(el);
    }
  }

  // hearts that pop out of a point (used on taps)
  function burstHearts(x, y, count) {
    const emojis = ['💗', '💖', '🎀', '✨', '🦋', '💕'];
    for (let i = 0; i < count; i++) {
      const el = document.createElement('span');
      el.className = 'burst-heart';
      el.textContent = pick(emojis);
      el.style.left = x + 'px';
      el.style.top = y + 'px';
      el.style.fontSize = rand(16, 30) + 'px';
      document.body.appendChild(el);
      const angle = rand(0, Math.PI * 2);
      const dist = rand(70, isSmall() ? 190 : 280);
      const dx = Math.cos(angle) * dist;
      const dy = Math.sin(angle) * dist - rand(40, 120);
      const anim = el.animate([
        { transform: 'translate(-50%, -50%) scale(0.2) rotate(0deg)', opacity: 0 },
        { transform: 'translate(calc(-50% + ' + dx * 0.6 + 'px), calc(-50% + ' + dy * 0.6 + 'px)) scale(1.15) rotate(' + rand(-40, 40) + 'deg)', opacity: 1, offset: 0.35 },
        { transform: 'translate(calc(-50% + ' + dx + 'px), calc(-50% + ' + (dy - 40) + 'px)) scale(0.7) rotate(' + rand(-90, 90) + 'deg)', opacity: 0 }
      ], { duration: rand(1400, 2300), easing: 'cubic-bezier(0.22, 1, 0.36, 1)', delay: rand(0, 250) });
      anim.onfinish = () => el.remove();
    }
  }

  function centerOf(el) {
    const r = el.getBoundingClientRect();
    return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
  }

  /* ---------- 4. SCREENS ---------- */
  const screens = $$('.screen');
  let current = null;
  const onEnter = {};
  const onLeave = {};

  function goTo(id) {
    if (current && onLeave[current]) onLeave[current]();
    screens.forEach((s) => s.classList.toggle('active', s.id === id));
    const next = document.getElementById(id);
    next.scrollTop = 0;
    current = id;
    if (onEnter[id]) onEnter[id]();
  }

  /* ---------- 5. ENVELOPE ---------- */
  const envelope = $('#envelope');
  const btnOpen = $('#btnOpen');
  const envelopeHint = $('#envelopeHint');
  let envelopeBusy = false;

  function openEnvelope() {
    if (envelopeBusy) return;
    envelopeBusy = true;
    btnOpen.disabled = true;
    envelopeHint.textContent = 'opening...';
    startMusic(); // first tap = the moment browsers allow sound

    const c = centerOf(envelope);
    envelope.classList.add('opening');           // wax seal pops
    burstHearts(c.x, c.y, 10);
    later(() => envelope.classList.add('open'), 350);      // flap lifts
    later(() => {                                          // letter slides out
      envelope.classList.add('out');
      const c2 = centerOf(envelope);
      burstHearts(c2.x, c2.y - 40, isSmall() ? 14 : 22);
    }, 1250);
    later(() => { envelope.classList.add('gone'); envelopeHint.style.opacity = '0'; }, 2500);
    later(() => goTo('screen-letter'), 2800);
  }

  function resetEnvelope() {
    envelopeBusy = false;
    btnOpen.disabled = false;
    envelope.classList.remove('opening', 'open', 'out', 'gone');
    envelopeHint.textContent = 'open it, beautiful ✨';
    envelopeHint.style.opacity = '';
  }

  btnOpen.addEventListener('click', openEnvelope);
  envelope.addEventListener('click', openEnvelope);
  envelope.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openEnvelope(); }
  });

  /* letter -> cake */
  $('#btnToCake').addEventListener('click', (e) => {
    const c = centerOf(e.currentTarget);
    burstHearts(c.x, c.y, 10);
    goTo('screen-cake');
  });

  /* ---------- 6. CAKE ---------- */
  const cake = $('#cake');
  const btnWish = $('#btnWish');
  const wishNote = $('#wishNote');

  btnWish.addEventListener('click', () => {
    if (cake.classList.contains('blown')) return;
    btnWish.disabled = true;
    cake.classList.add('blown');          // candles go out one by one
    wishNote.classList.add('show');
    later(() => fireworkShow(7, 380), 900);
    later(() => { const c = centerOf(cake); burstHearts(c.x, c.y, 16); }, 1100);
    later(() => goTo('screen-gallery'), 4800);
  });

  function resetCake() {
    cake.classList.remove('blown');
    wishNote.classList.remove('show');
    btnWish.disabled = false;
  }

  /* ---------- 7. FIREWORKS (top canvas) ---------- */
  const fx = $('#fx');
  const fxCtx = fx.getContext('2d');
  let sparks = [];
  let rockets = [];

  function resizeFx() {
    fx.width = window.innerWidth * DPR;
    fx.height = window.innerHeight * DPR;
  }

  function launchFirework(x, y) {
    const w = window.innerWidth, h = window.innerHeight;
    const tx = x !== undefined ? x : rand(0.12, 0.88) * w;
    const ty = y !== undefined ? y : rand(0.1, 0.42) * h;
    rockets.push({ x: tx + rand(-30, 30), y: h + 10, tx: tx, ty: ty, color: pick(COLORS) });
  }

  function explode(x, y, color) {
    const count = isSmall() ? 46 : 80;
    const second = pick(COLORS);
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + rand(-0.05, 0.05);
      const speed = rand(1.2, 5.2);
      sparks.push({
        x: x, y: y,
        vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed,
        life: 1, decay: rand(0.010, 0.02),
        size: rand(1.2, 2.6),
        color: i % 3 === 0 ? second : color
      });
    }
  }

  function drawFx() {
    fxCtx.clearRect(0, 0, fx.width, fx.height);
    if (!sparks.length && !rockets.length) return;
    fxCtx.save();
    fxCtx.scale(DPR, DPR);
    fxCtx.globalCompositeOperation = 'lighter';

    for (let i = rockets.length - 1; i >= 0; i--) {
      const r = rockets[i];
      r.x += (r.tx - r.x) * 0.09;
      r.y += (r.ty - r.y) * 0.09;
      fxCtx.globalAlpha = 0.9;
      fxCtx.fillStyle = r.color;
      fxCtx.beginPath(); fxCtx.arc(r.x, r.y, 2.2, 0, Math.PI * 2); fxCtx.fill();
      fxCtx.globalAlpha = 0.25;
      fxCtx.beginPath(); fxCtx.arc(r.x, r.y + 8, 1.6, 0, Math.PI * 2); fxCtx.fill();
      if (Math.abs(r.y - r.ty) < 6) { explode(r.tx, r.ty, r.color); rockets.splice(i, 1); }
    }

    for (let i = sparks.length - 1; i >= 0; i--) {
      const s = sparks[i];
      s.vx *= 0.975; s.vy = s.vy * 0.975 + 0.035;
      s.x += s.vx; s.y += s.vy;
      s.life -= s.decay;
      if (s.life <= 0) { sparks.splice(i, 1); continue; }
      fxCtx.globalAlpha = s.life;
      fxCtx.fillStyle = s.color;
      fxCtx.beginPath(); fxCtx.arc(s.x, s.y, s.size, 0, Math.PI * 2); fxCtx.fill();
      fxCtx.globalAlpha = s.life * 0.22;
      fxCtx.beginPath(); fxCtx.arc(s.x, s.y, s.size * 3.2, 0, Math.PI * 2); fxCtx.fill();
    }
    fxCtx.restore();
  }

  function fireworkShow(count, gap) {
    for (let i = 0; i < count; i++) later(() => launchFirework(), i * gap);
  }

  let finalFireworks = null;
  function stopFinalFireworks() { if (finalFireworks) { clearInterval(finalFireworks); finalFireworks = null; } }

  /* ---------- 8. GALLERY ---------- */
  const lightbox = $('#lightbox');
  const lightboxImg = $('#lightboxImg');
  const lightboxCap = $('#lightboxCap');

  $$('.frame').forEach((frame) => {
    const img = $('img', frame);
    const markEmpty = () => frame.classList.add('empty');   // no photo yet -> elegant placeholder
    const markReady = () => frame.classList.remove('empty');
    img.addEventListener('error', markEmpty);
    img.addEventListener('load', markReady);
    if (img.complete && img.naturalWidth === 0) markEmpty();

    frame.addEventListener('click', () => {
      if (frame.classList.contains('empty')) return;
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt;
      lightboxCap.textContent = $('figcaption', frame).textContent;
      lightbox.classList.add('open');
      lightbox.setAttribute('aria-hidden', 'false');
    });
  });

  function closeLightbox() {
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
  }
  lightbox.addEventListener('click', closeLightbox);
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeLightbox(); });

  $('#btnToFinal').addEventListener('click', (e) => {
    const c = centerOf(e.currentTarget);
    burstHearts(c.x, c.y, 10);
    goTo('screen-final');
  });

  /* ---------- 9. FINAL GALAXY  (spiral of stars that becomes "AYA") ---------- */
  const galaxy = $('#galaxy');
  const gCtx = galaxy.getContext('2d');
  const spinBox = $('#spinBox');
  const finalText = $('#finalText');
  let gParticles = [];
  let gActive = false;
  let gMorph = 0;        // 0 = galaxy, 1 = the name
  let gMorphTarget = 0;
  let gSpin = 0;
  let gSpinSpeed = 0.006;
  let gW = 0, gH = 0;

  function buildGalaxy() {
    const rect = galaxy.getBoundingClientRect();
    gW = Math.max(240, rect.width);
    gH = Math.max(150, rect.height);
    galaxy.width = gW * DPR;
    galaxy.height = gH * DPR;

    // 1) where the letters "AYA" are: draw them off-screen and read the pixels
    const off = document.createElement('canvas');
    off.width = Math.round(gW); off.height = Math.round(gH);
    const o = off.getContext('2d');
    let fontSize = gH * 0.72;
    o.font = '800 ' + fontSize + 'px Poppins, Arial, sans-serif';
    const measured = o.measureText('AYA').width;
    if (measured > gW * 0.86) fontSize *= (gW * 0.86) / measured;
    o.font = '800 ' + fontSize + 'px Poppins, Arial, sans-serif';
    o.textAlign = 'center'; o.textBaseline = 'middle';
    o.fillStyle = '#fff';
    o.fillText('AYA', off.width / 2, off.height / 2);
    const data = o.getImageData(0, 0, off.width, off.height).data;
    const targets = [];
    const step = 3;
    for (let y = 0; y < off.height; y += step) {
      for (let x = 0; x < off.width; x += step) {
        if (data[(y * off.width + x) * 4 + 3] > 130) targets.push({ x: x + rand(-1, 1), y: y + rand(-1, 1) });
      }
    }
    for (let i = targets.length - 1; i > 0; i--) { // shuffle
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = targets[i]; targets[i] = targets[j]; targets[j] = tmp;
    }

    // 2) the spiral galaxy particles
    const total = isSmall() ? 1500 : 2200;
    const R = Math.min(gW * 0.46, gH * 0.95);
    gParticles = [];
    for (let i = 0; i < total; i++) {
      const core = Math.random() < 0.16;
      const rr = core ? Math.pow(Math.random(), 2) * R * 0.2 : Math.pow(Math.random(), 0.75) * R;
      const arm = Math.floor(Math.random() * 3);
      const t = targets.length ? targets[i % targets.length] : { x: gW / 2, y: gH / 2 };
      gParticles.push({
        r: rr,
        angle: (arm * Math.PI * 2) / 3 + (rr / R) * 4.6 + rand(-0.28, 0.28) + (core ? rand(0, 6.28) : 0),
        yJit: rand(-4, 4),
        size: core ? rand(0.8, 1.9) : rand(0.6, 1.5),
        tx: t.x, ty: t.y,
        phase: rand(0, 6.28),
        color: pick(['#FFB6D9', '#FFB6D9', '#C8A2FF', '#FFFFFF', '#FF8FC8'])
      });
    }
  }

  function drawGalaxy(t) {
    if (!gActive) return;
    gSpin += gSpinSpeed;
    gSpinSpeed += (0.006 - gSpinSpeed) * 0.02;        // slows back down after a "spin"
    gMorph += (gMorphTarget - gMorph) * 0.035;

    const cx = gW / 2, cy = gH / 2;
    const m = gMorph;
    const ease = m * m * (3 - 2 * m);

    gCtx.setTransform(DPR, 0, 0, DPR, 0, 0);
    gCtx.clearRect(0, 0, gW, gH);
    gCtx.globalCompositeOperation = 'lighter';

    // glowing core
    const coreR = Math.min(gW, gH) * 0.34;
    const glow = gCtx.createRadialGradient(cx, cy, 0, cx, cy, coreR);
    glow.addColorStop(0, 'rgba(255,255,255,' + 0.85 * (1 - ease) + ')');
    glow.addColorStop(0.25, 'rgba(255,150,210,' + 0.45 * (1 - ease) + ')');
    glow.addColorStop(1, 'rgba(200,162,255,0)');
    gCtx.fillStyle = glow;
    gCtx.fillRect(cx - coreR, cy - coreR, coreR * 2, coreR * 2);

    for (const p of gParticles) {
      const a = p.angle + gSpin * (1.5 - p.r / (gW * 0.5));
      const sx = cx + Math.cos(a) * p.r;
      const sy = cy + Math.sin(a) * p.r * 0.42 + p.yJit;   // squashed = tilted disc
      const tw = 0.55 + 0.45 * Math.sin(t * 0.004 + p.phase);
      const x = sx + (p.tx - sx) * ease;
      const y = sy + (p.ty - sy) * ease + Math.sin(t * 0.002 + p.phase) * 1.2 * ease;
      const size = p.size * (1 + ease * 0.9);
      gCtx.globalAlpha = 0.45 + 0.55 * tw;
      gCtx.fillStyle = p.color;
      gCtx.fillRect(x - size / 2, y - size / 2, size, size);
    }
    gCtx.globalAlpha = 1;
    gCtx.globalCompositeOperation = 'source-over';
  }

  function revealFinal() {
    if (gMorphTarget === 1) return;
    gSpinSpeed = 0.16;                       // whoosh
    spinBox.classList.add('hide');
    const c = centerOf(galaxy);
    burstHearts(c.x, c.y, isSmall() ? 14 : 22);
    later(() => { gMorphTarget = 1; }, 1100);                  // stars gather into AYA
    later(() => {
      finalText.classList.add('show');                          // cinematic text
      fireworkShow(5, 320);
      stopFinalFireworks();
      finalFireworks = setInterval(() => {
        if (!document.hidden) launchFirework();
      }, isSmall() ? 1500 : 1000);
    }, 3300);
  }

  $('#btnSpin').addEventListener('click', revealFinal);

  onEnter['screen-final'] = () => {
    gMorph = 0; gMorphTarget = 0; gSpin = 0; gSpinSpeed = 0.006;
    spinBox.classList.remove('hide');
    finalText.classList.remove('show');
    const start = () => { buildGalaxy(); gActive = true; };
    // wait for the font so the letters are sampled with the right shape
    if (document.fonts && document.fonts.load) {
      Promise.race([
        document.fonts.load('800 60px Poppins'),
        new Promise((res) => setTimeout(res, 1200))
      ]).then(start, start);
    } else { start(); }
    later(revealFinal, 9000);               // in case she just watches it
  };

  onLeave['screen-final'] = () => {
    gActive = false;
    stopFinalFireworks();
  };

  /* replay everything from the start */
  $('#btnReplay').addEventListener('click', () => {
    clearTimers();
    stopFinalFireworks();
    sparks = []; rockets = [];
    resetEnvelope();
    resetCake();
    closeLightbox();
    goTo('screen-envelope');
  });

  /* ---------- 10. MUSIC PLAYER ---------- */
  const music = $('#music');
  const player = $('#player');
  const musicToggle = $('#musicToggle');
  const musicVolume = $('#musicVolume');
  const musicMute = $('#musicMute');
  let musicStartedOnce = false;
  music.volume = parseFloat(musicVolume.value);

  function syncPlayer() {
    const playing = !music.paused;
    player.classList.toggle('playing', playing);
    player.classList.toggle('muted', music.muted || music.volume === 0);
    musicToggle.setAttribute('aria-label', playing ? 'Pause music' : 'Play music');
    musicMute.setAttribute('aria-label', music.muted ? 'Unmute music' : 'Mute music');
  }

  function playMusic() {
    const p = music.play();
    if (p && p.catch) p.catch(() => syncPlayer()); // missing file or blocked: stay silent, no errors
  }

  // called on the very first tap of the experience
  function startMusic() {
    if (musicStartedOnce) return;
    musicStartedOnce = true;
    playMusic();
  }

  musicToggle.addEventListener('click', () => {
    musicStartedOnce = true;
    if (music.paused) playMusic(); else music.pause();
  });
  musicMute.addEventListener('click', () => { music.muted = !music.muted; syncPlayer(); });
  musicVolume.addEventListener('input', () => {
    music.volume = parseFloat(musicVolume.value);
    if (music.volume > 0) music.muted = false;
    syncPlayer();
  });
  ['play', 'pause', 'ended', 'volumechange'].forEach((ev) => music.addEventListener(ev, syncPlayer));
  music.addEventListener('error', () => { player.title = 'Add your song at assets/music/birthday.mp3'; syncPlayer(); });

  /* ---------- 11. START ---------- */
  function frame(t) {
    if (!document.hidden) {
      drawSky(t);
      drawFx();
      drawGalaxy(t);
    }
    requestAnimationFrame(frame);
  }

  let resizeTimer = null;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      resizeSky(); resizeFx(); buildFloaters();
      if (gActive) buildGalaxy();
    }, 200);
  });

  resizeSky();
  resizeFx();
  buildFloaters();
  requestAnimationFrame(frame);

  function hideLoader() {
    const loader = $('#loader');
    if (loader.classList.contains('hidden')) return;
    loader.classList.add('hidden');
    goTo('screen-envelope');
  }
  const loadStart = Date.now();
  window.addEventListener('load', () => setTimeout(hideLoader, Math.max(0, 1800 - (Date.now() - loadStart))));
  setTimeout(hideLoader, 5000); // never get stuck on the loader
})();
