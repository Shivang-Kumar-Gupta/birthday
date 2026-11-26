/**
 * A SPECIAL BIRTHDAY SURPRISE - COMPLETE SCRIPT ENGINE
 * Replicating exact visuals, animations, sound design and interactions from video.
 */

(function () {
  'use strict';

  // =========================================================================
  // 1. CONFIGURATION & STATE
  // =========================================================================
  const config = {
    recipientName: 'Jyoti',
    senderName: 'Shivang', // In video: Vihaan (or Shivang)
    recipientAge: 21,
    reasons: [
      'For the one with beautiful heart 💖 who feels a little more for every of her close ones',
      "You notice the small things I don't think you're paying attention to",
      'For the most sundar kudi...'
    ],
    letterP1: `Wishing you the Happiest birthday and Hope you have the best day and ofc the best year ahead and never fall ill😭😭
     and Always keep your big pretty smile and keep yapping...with me too..,
     And just a small thanks for talking to a kind off very annoying and irritating person like me everyday.
     Talking to you feels like some fun and peace in my chaotic life😮‍💨😮‍💨.Baki toh tumhari tarif mein kya kahu ki "Mere har lafaz ki hasrat bas tumhari khidmat mein khone ki hai🙇. Har Ankhon ko adat bas tumhari khwabon mein khone ki hai😌.
     Badi fursat se tarasha hai khuda ne tumhare husn ko, meri koshish toh bas is kashish ko apne nazmo mein pirone ki hai".
     Again a very happy birthday Jyoti.Enjoy your day😊`,
    polaroids: [
      { src: 'assets/photos/photo1.jpeg', caption: 'Happy birthday JoMi' },
      { src: 'assets/photos/photo3.jpeg', caption: 'keep yapping' },
      { src: 'assets/photos/photo2.jpeg', caption: 'Prettiest Little Podcast' },
      { src: 'assets/photos/photo4.jpeg', caption: 'Wishing you all the happiness' },
      { src: 'assets/photos/photo5.jpeg', caption: 'Beautiful soul who thinks of everyone' },
      { src: 'assets/photos/photo6.jpeg', caption: 'Beautiful Ladies😄' },
      { src: 'assets/photos/photo7.jpeg', caption: 'Your Best Person' },
      { src: 'assets/photos/photo10.jpeg', caption: 'The Gang' },
      { src: 'assets/photos/photo9.jpeg', caption: 'Your Best Person' },
      { src: 'assets/photos/photo8.jpeg', caption: 'Hope You enjoy with this so called rude man' },

    ]
  };

  // Support URL parameter customization: ?name=Jyoti&sender=Shivang&age=25
  const urlParams = new URLSearchParams(window.location.search);
  if (urlParams.get('name')) config.recipientName = urlParams.get('name');
  if (urlParams.get('sender')) config.senderName = urlParams.get('sender');
  if (urlParams.get('age')) config.recipientAge = parseInt(urlParams.get('age'), 10) || 25;

  const state = {
    currentScreen: 'screenCover',
    soundEnabled: true,
    isMusicPlaying: false,
    cakeTierCount: 0,
    poppedBalloons: new Set(),
    activePolaroidIndex: 0,
    isArrowShooting: false,
    isEnvelopeOpened: false
  };

  // =========================================================================
  // 2. WEB AUDIO API SYNTHESIS SOUND ENGINE
  // (Zero external dependencies, 100% reliable offline & in all browsers)
  // =========================================================================
  class SoundEngine {
    constructor() {
      this.ctx = null;
      this.masterGain = null;
      this.musicGain = null;
      this.isInitialized = false;
      this.melodyTimeout = null;
    }

    init() {
      if (this.isInitialized) return;
      try {
        const AudioContext = window.AudioContext || window.webkitAudioContext;
        this.ctx = new AudioContext();

        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.setValueAtTime(1, this.ctx.currentTime);
        this.masterGain.connect(this.ctx.destination);

        this.musicGain = this.ctx.createGain();
        this.musicGain.gain.setValueAtTime(0.35, this.ctx.currentTime);
        this.musicGain.connect(this.masterGain);

        this.isInitialized = true;
      } catch (e) {
        console.warn('Web Audio not supported:', e);
      }
    }

    resume() {
      if (!this.ctx) this.init();
      if (this.ctx && this.ctx.state === 'suspended') {
        this.ctx.resume();
      }
      if (this._bgAudio && this._bgAudio.paused && state.isMusicPlaying && state.soundEnabled) {
        this._bgAudio.play().catch(() => { });
      }
    }

    setMuted(muted) {
      if (this.masterGain && this.ctx) {
        const targetGain = muted ? 0 : 1;
        this.masterGain.gain.setTargetAtTime(targetGain, this.ctx.currentTime, 0.05);
      }
      if (!this._bgAudio) {
        this._bgAudio = document.getElementById('bgAudio') || new Audio('assets/music.mp3');
      }
      if (this._bgAudio) {
        this._bgAudio.muted = muted;
        if (muted) {
          this._bgAudio.pause();
        } else if (state.isMusicPlaying) {
          this._bgAudio.play().catch(() => { });
        }
      }
    }

    // Continuous Background Music: Taylor Swift "Lover" (assets/music.mp3)
    startMusic() {
      state.isMusicPlaying = true;

      if (!this._bgAudio) {
        this._bgAudio = document.getElementById('bgAudio') || new Audio('assets/music.mpeg');
        this._bgAudio.loop = true;
        this._bgAudio.volume = 0.65;
      }
      if (state.soundEnabled && this._bgAudio.paused) {
        this._bgAudio.muted = false;
        const p = this._bgAudio.play();
        if (p !== undefined) {
          p.catch(() => { });
        }
      }
    }

    // SFX: Arrow pull tension
    playArrowTension(progress) {
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sawtooth';
      const baseFreq = 80 + progress * 160;
      osc.frequency.setValueAtTime(baseFreq, now);

      gain.gain.setValueAtTime(0.05, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);

      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + 0.08);
    }

    // SFX: Arrow Release Whoosh
    playArrowRelease() {
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      const bufferSize = this.ctx.sampleRate * 0.15;
      const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = Math.random() * 2 - 1;
      }

      const noise = this.ctx.createBufferSource();
      noise.buffer = buffer;

      const filter = this.ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(1200, now);
      filter.frequency.exponentialRampToValueAtTime(300, now + 0.15);

      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.4, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.15);

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(this.masterGain);

      noise.start(now);
    }

    // SFX: Heart Target Hit
    playHeartHit() {
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      [587.33, 880, 1174.66, 1760].forEach((freq, idx) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + idx * 0.04);
        gain.gain.setValueAtTime(0.2, now + idx * 0.04);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.04 + 0.4);
        osc.connect(gain);
        gain.connect(this.masterGain);
        osc.start(now + idx * 0.04);
        osc.stop(now + idx * 0.04 + 0.45);
      });
    }

    // SFX: Party Popper Fanfare
    playPartyPopper() {
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      // Pop burst
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(350, now);
      osc.frequency.exponentialRampToValueAtTime(60, now + 0.12);
      gain.gain.setValueAtTime(0.6, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.12);
      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + 0.12);

      // Cheerful chime triad
      [523.25, 659.25, 783.99].forEach((f, i) => {
        const o = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        o.type = 'triangle';
        o.frequency.setValueAtTime(f, now + 0.06 + i * 0.04);
        g.gain.setValueAtTime(0.25, now + 0.06 + i * 0.04);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.5 + i * 0.04);
        o.connect(g);
        g.connect(this.masterGain);
        o.start(now + 0.06 + i * 0.04);
        o.stop(now + 0.6);
      });
    }

    // SFX: Cake Tier Drop Bounce
    playCakeBounce(tier) {
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const baseFreq = tier === 1 ? 220 : tier === 2 ? 330 : 440;
      osc.type = 'sine';
      osc.frequency.setValueAtTime(baseFreq, now);
      osc.frequency.exponentialRampToValueAtTime(baseFreq * 0.5, now + 0.2);

      gain.gain.setValueAtTime(0.4, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.2);

      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + 0.2);
    }

    // SFX: Candle Ignite & Wish Sent Chime
    playCandleIgnite() {
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      [659.25, 830.61, 987.77, 1318.51].forEach((f, i) => {
        const o = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        o.type = 'sine';
        o.frequency.setValueAtTime(f, now + i * 0.06);
        g.gain.setValueAtTime(0.25, now + i * 0.06);
        g.gain.exponentialRampToValueAtTime(0.001, now + i * 0.06 + 0.8);
        o.connect(g);
        g.connect(this.masterGain);
        o.start(now + i * 0.06);
        o.stop(now + 1.2);
      });
    }

    // SFX: Balloon Pop
    playBalloonPop(pitchOffset = 0) {
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      // High snap
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'square';
      osc.frequency.setValueAtTime(800 + pitchOffset, now);
      osc.frequency.exponentialRampToValueAtTime(60, now + 0.07);

      gain.gain.setValueAtTime(0.5, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.07);
      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + 0.07);

      // Noise puff
      const bufferSize = this.ctx.sampleRate * 0.08;
      const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) data[i] = Math.random() * 2 - 1;

      const noise = this.ctx.createBufferSource();
      noise.buffer = buffer;
      const nGain = this.ctx.createGain();
      nGain.gain.setValueAtTime(0.3, now);
      nGain.gain.exponentialRampToValueAtTime(0.01, now + 0.08);
      noise.connect(nGain);
      nGain.connect(this.masterGain);
      noise.start(now);
    }

    // SFX: Polaroid Card Swipe
    playCardSwipe() {
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(400, now);
      osc.frequency.exponentialRampToValueAtTime(200, now + 0.1);
      gain.gain.setValueAtTime(0.15, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.1);
      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + 0.1);
    }

    // SFX: Wax Seal Snap & Envelope Opening
    playEnvelopeOpen() {
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      // Crisp wax crack
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'square';
      osc.frequency.setValueAtTime(950, now);
      osc.frequency.exponentialRampToValueAtTime(150, now + 0.06);
      gain.gain.setValueAtTime(0.4, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.06);
      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + 0.06);

      // Paper sliding rustle
      setTimeout(() => {
        if (!this.ctx) return;
        const t = this.ctx.currentTime;
        const o = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        o.type = 'sine';
        o.frequency.setValueAtTime(320, t);
        o.frequency.exponentialRampToValueAtTime(480, t + 0.25);
        g.gain.setValueAtTime(0.18, t);
        g.gain.exponentialRampToValueAtTime(0.01, t + 0.25);
        o.connect(g);
        g.connect(this.masterGain);
        o.start(t);
        o.stop(t + 0.25);
      }, 70);
    }

    // SFX: Typewriter Key Tap
    playTypewriterClick() {
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(1800 + Math.random() * 400, now);
      gain.gain.setValueAtTime(0.06, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.03);
      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + 0.03);
    }

    // SFX: Floating Heart Pop
    playHeartChime() {
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(880 + Math.random() * 400, now);
      gain.gain.setValueAtTime(0.2, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);
      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + 0.35);
    }
  }

  const sound = new SoundEngine();

  // =========================================================================
  // 3. PERSISTENT CANVAS FX (Confetti, Fireworks, Floating Sparkles)
  // =========================================================================
  class CanvasFX {
    constructor(canvasId) {
      this.canvas = document.getElementById(canvasId);
      this.ctx = this.canvas.getContext('2d');
      this.particles = [];
      this.fireworks = [];
      this.isActive = true;
      this.resize();
      window.addEventListener('resize', () => this.resize());
      this.loop();
    }

    resize() {
      this.width = window.innerWidth;
      this.height = window.innerHeight;
      this.canvas.width = this.width * window.devicePixelRatio;
      this.canvas.height = this.height * window.devicePixelRatio;
      this.ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
    }

    spawnConfettiBlast(x, y, count = 60, options = {}) {
      const colors = ['#f43f5e', '#ec4899', '#f59e0b', '#38bdf8', '#a855f7', '#10b981', '#fcd34d', '#ffffff'];
      for (let i = 0; i < count; i++) {
        const angle = options.angle !== undefined
          ? options.angle + (Math.random() - 0.5) * (options.spread || 1.2)
          : Math.random() * Math.PI * 2;
        const speed = (options.speed || 8) + Math.random() * 7;

        this.particles.push({
          x: x,
          y: y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          w: 7 + Math.random() * 6,
          h: 4 + Math.random() * 5,
          color: colors[Math.floor(Math.random() * colors.length)],
          rotation: Math.random() * 360,
          rotSpeed: (Math.random() - 0.5) * 12,
          gravity: 0.22,
          drag: 0.96,
          alpha: 1,
          shape: Math.random() > 0.4 ? 'rect' : 'circle'
        });
      }
    }

    spawnHeartBurst(x, y, count = 25) {
      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 4 + Math.random() * 6;
        this.particles.push({
          x: x,
          y: y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          size: 14 + Math.random() * 10,
          color: Math.random() > 0.3 ? '#f43f5e' : '#fb7185',
          rotation: Math.random() * 360,
          rotSpeed: (Math.random() - 0.5) * 6,
          gravity: 0.12,
          drag: 0.95,
          alpha: 1,
          shape: 'heart'
        });
      }
    }

    launchFirework() {
      const startX = Math.random() * (this.width * 0.8) + this.width * 0.1;
      const targetY = Math.random() * (this.height * 0.4) + this.height * 0.15;
      const colors = ['#f43f5e', '#38bdf8', '#f59e0b', '#c084fc', '#4ade80', '#fb7185'];
      const color = colors[Math.floor(Math.random() * colors.length)];

      this.fireworks.push({
        x: startX,
        y: this.height,
        targetY: targetY,
        vy: -11 - Math.random() * 3,
        color: color
      });
    }

    explodeFirework(x, y, color) {
      const count = 45;
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 / count) * i + (Math.random() - 0.5) * 0.2;
        const speed = 3 + Math.random() * 4;
        this.particles.push({
          x: x,
          y: y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          size: 3 + Math.random() * 2,
          color: color,
          gravity: 0.08,
          drag: 0.97,
          alpha: 1,
          shape: 'spark'
        });
      }
    }

    drawHeart(x, y, size, color, alpha) {
      this.ctx.save();
      this.ctx.translate(x, y);
      this.ctx.globalAlpha = Math.max(0, alpha);
      this.ctx.fillStyle = color;
      this.ctx.beginPath();
      const d = size / 2;
      this.ctx.moveTo(0, d / 4);
      this.ctx.quadraticCurveTo(0, -d / 2, -d / 2, -d / 2);
      this.ctx.quadraticCurveTo(-d, -d / 2, -d, 0);
      this.ctx.quadraticCurveTo(-d, d / 2, 0, d);
      this.ctx.quadraticCurveTo(d, d / 2, d, 0);
      this.ctx.quadraticCurveTo(d, -d / 2, d / 2, -d / 2);
      this.ctx.quadraticCurveTo(0, -d / 2, 0, d / 4);
      this.ctx.fill();
      this.ctx.restore();
    }

    loop() {
      this.ctx.clearRect(0, 0, this.width, this.height);

      // Update & Draw Fireworks
      for (let i = this.fireworks.length - 1; i >= 0; i--) {
        const fw = this.fireworks[i];
        fw.y += fw.vy;
        this.ctx.fillStyle = fw.color;
        this.ctx.beginPath();
        this.ctx.arc(fw.x, fw.y, 2.5, 0, Math.PI * 2);
        this.ctx.fill();

        if (fw.y <= fw.targetY) {
          this.explodeFirework(fw.x, fw.y, fw.color);
          this.fireworks.splice(i, 1);
        }
      }

      // Update & Draw Particles
      for (let i = this.particles.length - 1; i >= 0; i--) {
        const p = this.particles[i];
        p.vx *= p.drag;
        p.vy = p.vy * p.drag + p.gravity;
        p.x += p.vx;
        p.y += p.vy;
        p.rotation += p.rotSpeed || 0;
        p.alpha -= 0.012;

        if (p.alpha <= 0) {
          this.particles.splice(i, 1);
          continue;
        }

        this.ctx.save();
        this.ctx.globalAlpha = Math.max(0, p.alpha);

        if (p.shape === 'heart') {
          this.ctx.restore();
          this.drawHeart(p.x, p.y, p.size, p.color, p.alpha);
          continue;
        }

        this.ctx.translate(p.x, p.y);
        this.ctx.rotate((p.rotation * Math.PI) / 180);
        this.ctx.fillStyle = p.color;

        if (p.shape === 'rect') {
          this.ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        } else {
          this.ctx.beginPath();
          this.ctx.arc(0, 0, p.size || 3, 0, Math.PI * 2);
          this.ctx.fill();
        }
        this.ctx.restore();
      }

      requestAnimationFrame(() => this.loop());
    }
  }

  let fx = null;

  // =========================================================================
  // 4. SCREEN NAVIGATION CONTROLLER
  // =========================================================================
  function switchScreen(fromId, toId) {
    const fromEl = document.getElementById(fromId);
    const toEl = document.getElementById(toId);

    if (fromEl) fromEl.classList.remove('is-active');
    if (toEl) {
      toEl.classList.add('is-active');
      state.currentScreen = toId;
      onScreenEntered(toId);
    }
  }

  function onScreenEntered(screenId) {
    switch (screenId) {
      case 'screenYay':
        // Double confetti blast from bottom corners!
        setTimeout(() => {
          if (fx) {
            fx.spawnConfettiBlast(window.innerWidth * 0.15, window.innerHeight * 0.85, 45, { angle: -Math.PI / 4, spread: 0.9 });
            fx.spawnConfettiBlast(window.innerWidth * 0.85, window.innerHeight * 0.85, 45, { angle: -Math.PI * 3 / 4, spread: 0.9 });
          }
          sound.playPartyPopper();
        }, 150);
        break;

      case 'screenRoses':
        spawnDriftingPetals();
        break;

      case 'screenLetter':
        startTypewriterLetter();
        break;

      case 'screenFinale':
        startFinaleCelebration();
        break;
    }
  }

  // =========================================================================
  // 5. SCREEN 0: COVER UNWRAP
  // =========================================================================
  function initCoverScreen() {
    const unwrapBtn = document.getElementById('unwrapBtn');
    unwrapBtn.addEventListener('click', () => {
      sound.resume();
      sound.startMusic();
      sound.playCakeBounce(3);
      if (fx) fx.spawnConfettiBlast(window.innerWidth / 2, window.innerHeight / 2, 40);
      switchScreen('screenCover', 'screenArrow');
    });
  }

  // =========================================================================
  // 6. SCREEN 1: CUPID BOW & ARROW PHYSICS
  // =========================================================================
  function initBowAndArrow() {
    const bowContainer = document.getElementById('bowContainer');
    const arrowActor = document.getElementById('arrowActor');
    const bowString = document.getElementById('bowString');
    const heartTarget = document.getElementById('heartTarget');

    let isDragging = false;
    let startY = 0;
    let currentPull = 0;
    const MAX_PULL = 70;

    const onPointerDown = (e) => {
      if (state.isArrowShooting) return;
      isDragging = true;
      startY = e.clientY || (e.touches && e.touches[0].clientY) || 0;
      arrowActor.style.transition = 'none';
      sound.resume();
    };

    const onPointerMove = (e) => {
      if (!isDragging || state.isArrowShooting) return;
      const clientY = e.clientY || (e.touches && e.touches[0].clientY) || 0;
      const deltaY = clientY - startY;

      // Only allow pulling downwards
      currentPull = Math.max(0, Math.min(MAX_PULL, deltaY));

      // Stretch bow string and arrow
      arrowActor.style.transform = `translateY(${currentPull}px)`;
      bowString.setAttribute('d', `M 30,110 Q 100,${110 + currentPull * 0.85} 170,110`);

      // Audio tension feedback
      sound.playArrowTension(currentPull / MAX_PULL);
    };

    const onPointerUp = () => {
      if (!isDragging || state.isArrowShooting) return;
      isDragging = false;

      if (currentPull > 22) {
        shootArrow();
      } else {
        // Snap back if pull was too small
        arrowActor.style.transition = 'transform 0.25s cubic-bezier(0.17, 0.89, 0.32, 1.28)';
        arrowActor.style.transform = 'translateY(0)';
        bowString.setAttribute('d', 'M 30,110 Q 100,110 170,110');
      }
      currentPull = 0;
    };

    // Click on target or arrow as accessible tap-to-shoot
    const onQuickShoot = () => {
      if (state.isArrowShooting) return;
      shootArrow();
    };

    arrowActor.addEventListener('mousedown', onPointerDown);
    window.addEventListener('mousemove', onPointerMove);
    window.addEventListener('mouseup', onPointerUp);

    arrowActor.addEventListener('touchstart', onPointerDown, { passive: true });
    window.addEventListener('touchmove', onPointerMove, { passive: true });
    window.addEventListener('touchend', onPointerUp);

    heartTarget.addEventListener('click', onQuickShoot);

    function shootArrow() {
      state.isArrowShooting = true;
      sound.playArrowRelease();

      // Animate arrow flying upwards towards heart
      arrowActor.style.transition = 'transform 0.22s cubic-bezier(0.12, 0.8, 0.32, 1)';
      arrowActor.style.transform = 'translateY(-260px) scale(0.9)';

      // Snap bowstring forward
      bowString.setAttribute('d', 'M 30,110 Q 100,95 170,110');
      setTimeout(() => {
        bowString.setAttribute('d', 'M 30,110 Q 100,110 170,110');
      }, 150);

      // On impact with Heart Target
      setTimeout(() => {
        sound.playHeartHit();

        const heartRect = heartTarget.getBoundingClientRect();
        const hitX = heartRect.left + heartRect.width / 2;
        const hitY = heartRect.top + heartRect.height / 2;

        if (fx) {
          fx.spawnHeartBurst(hitX, hitY, 35);
          fx.spawnConfettiBlast(hitX, hitY, 30);
        }

        heartTarget.style.transition = 'transform 0.15s ease, filter 0.15s ease';
        heartTarget.style.transform = 'scale(1.4)';
        heartTarget.style.filter = 'brightness(1.8)';

        setTimeout(() => {
          heartTarget.style.transform = 'scale(0)';
          heartTarget.style.opacity = '0';
        }, 120);

        // Transition to Screen 2 (Yay)
        setTimeout(() => {
          switchScreen('screenArrow', 'screenYay');
        }, 550);
      }, 200);
    }
  }

  // =========================================================================
  // 7. SCREEN 2: YAY CELEBRATION
  // =========================================================================
  function initYayScreen() {
    const screenYay = document.getElementById('screenYay');
    screenYay.addEventListener('click', () => {
      sound.resume();
      switchScreen('screenYay', 'screenRoses');
    });
  }

  // =========================================================================
  // 8. SCREEN 3: ROSE BOUQUET
  // =========================================================================
  function spawnDriftingPetals() {
    const container = document.getElementById('petalsLayer');
    container.innerHTML = '';
    for (let i = 0; i < 14; i++) {
      const petal = document.createElement('div');
      petal.className = 'drifting-petal';
      const size = 12 + Math.random() * 12;
      petal.style.width = `${size}px`;
      petal.style.height = `${size * 1.3}px`;
      petal.style.left = `${Math.random() * 100}%`;
      petal.style.animationDelay = `${Math.random() * 3.5}s`;
      petal.style.animationDuration = `${3.5 + Math.random() * 2}s`;
      container.appendChild(petal);
    }
  }

  function initRosesScreen() {
    const screenRoses = document.getElementById('screenRoses');
    screenRoses.addEventListener('click', () => {
      sound.resume();
      switchScreen('screenRoses', 'screenCake');
    });
  }

  // =========================================================================
  // 9. SCREEN 4: CAKE (Tap anywhere & make a wish 🕯️)
  // =========================================================================
  function initCakeScreen() {
    const screenCake = document.getElementById('screenCake');
    const cakePrompt = document.getElementById('cakePrompt');
    const tier1 = document.getElementById('cakeTier1');
    const tier2 = document.getElementById('cakeTier2');
    const tier3 = document.getElementById('cakeTier3');
    const candle = document.getElementById('candle');

    screenCake.addEventListener('click', () => {
      sound.resume();
      state.cakeTierCount++;

      if (state.cakeTierCount === 1) {
        tier1.classList.add('is-dropped');
        sound.playCakeBounce(1);
        if (fx) {
          const rect = tier1.getBoundingClientRect();
          fx.spawnConfettiBlast(rect.left + rect.width / 2, rect.top, 18);
        }
      } else if (state.cakeTierCount === 2) {
        tier2.classList.add('is-dropped');
        sound.playCakeBounce(2);
        if (fx) {
          const rect = tier2.getBoundingClientRect();
          fx.spawnConfettiBlast(rect.left + rect.width / 2, rect.top, 22);
        }
      } else if (state.cakeTierCount === 3) {
        tier3.classList.add('is-dropped');
        candle.classList.add('is-lit');
        sound.playCandleIgnite();

        cakePrompt.textContent = 'Wish sent ✨';
        cakePrompt.classList.add('wish-sent');

        const rect = candle.getBoundingClientRect();
        if (fx) {
          fx.spawnHeartBurst(rect.left + rect.width / 2, rect.top, 30);
          fx.spawnConfettiBlast(window.innerWidth / 2, window.innerHeight * 0.45, 40);
        }

        // Advance to balloons after a joyful moment
        setTimeout(() => {
          switchScreen('screenCake', 'screenBalloons');
        }, 1900);
      } else if (state.cakeTierCount > 3) {
        switchScreen('screenCake', 'screenBalloons');
      }
    });
  }

  // =========================================================================
  // 10. SCREEN 5: POP THE BALLOONS 🎈
  // =========================================================================
  function initBalloonsScreen() {
    const balloons = [
      { el: document.getElementById('balloon1'), card: document.getElementById('reasonCard1'), id: 1, pitch: -60 },
      { el: document.getElementById('balloon2'), card: document.getElementById('reasonCard2'), id: 2, pitch: 0 },
      { el: document.getElementById('balloon3'), card: document.getElementById('reasonCard3'), id: 3, pitch: 80 }
    ];

    const balloonsSubtitle = document.getElementById('balloonsSubtitle');
    const finishArea = document.getElementById('balloonsFinishArea');
    const keepGoingBtn = document.getElementById('balloonsKeepGoingBtn');

    balloons.forEach((b) => {
      b.el.addEventListener('click', (e) => {
        e.stopPropagation();
        if (state.poppedBalloons.has(b.id)) return;
        state.poppedBalloons.add(b.id);

        sound.resume();

        const rect = b.el.getBoundingClientRect();
        const popX = rect.left + rect.width / 2;
        const popY = rect.top + rect.height / 3;

        if (fx) fx.spawnConfettiBlast(popX, popY, 35);

        b.el.classList.add('is-popped');
        b.card.classList.add('is-visible');

        // Check if all 3 popped
        if (state.poppedBalloons.size === 3) {
          balloonsSubtitle.textContent = '3 reasons are waiting inside. You found every one ✨';
          setTimeout(() => {
            finishArea.classList.add('is-visible');
          }, 350);
        }
      });
    });

    keepGoingBtn.addEventListener('click', () => {
      sound.resume();
      switchScreen('screenBalloons', 'screenPolaroids');
    });
  }

  // =========================================================================
  // 11. SCREEN 6: POLAROID MEMORIES CAROUSEL
  // =========================================================================
  function initPolaroidCarousel() {
    const deck = document.getElementById('polaroidDeck');
    const cards = deck.querySelectorAll('.polaroid-card');
    const prevBtn = document.getElementById('carouselPrevBtn');
    const nextBtn = document.getElementById('carouselNextBtn');
    const dotsContainer = document.getElementById('carouselDots');
    const keepGoingBtn = document.getElementById('polaroidKeepGoingBtn');

    function updateCarousel(newIdx) {
      state.activePolaroidIndex = (newIdx + cards.length) % cards.length;

      cards.forEach((card, idx) => {
        const offset = (idx - state.activePolaroidIndex + cards.length) % cards.length;
        if (offset === 0) {
          card.setAttribute('data-pos', 'center');
        } else if (offset === 1 || offset === -(cards.length - 1)) {
          card.setAttribute('data-pos', 'right');
        } else if (offset === cards.length - 1 || offset === -1) {
          card.setAttribute('data-pos', 'left');
        } else {
          card.setAttribute('data-pos', 'hidden');
        }
      });

      // Update Dots
      const dots = dotsContainer.querySelectorAll('.dot');
      dots.forEach((dot, idx) => {
        dot.classList.toggle('active', idx === state.activePolaroidIndex);
      });

    }

    prevBtn.addEventListener('click', () => updateCarousel(state.activePolaroidIndex - 1));
    nextBtn.addEventListener('click', () => updateCarousel(state.activePolaroidIndex + 1));

    // Touch Swipe on Deck
    let touchStartX = 0;
    deck.addEventListener('touchstart', (e) => {
      touchStartX = e.touches[0].clientX;
    }, { passive: true });

    deck.addEventListener('touchend', (e) => {
      const touchEndX = e.changedTouches[0].clientX;
      const diff = touchEndX - touchStartX;
      if (Math.abs(diff) > 35) {
        if (diff > 0) updateCarousel(state.activePolaroidIndex - 1);
        else updateCarousel(state.activePolaroidIndex + 1);
      }
    });

    // Dot Clicks
    dotsContainer.querySelectorAll('.dot').forEach((dot) => {
      dot.addEventListener('click', () => {
        const idx = parseInt(dot.getAttribute('data-index'), 10);
        updateCarousel(idx);
      });
    });

    // Initialize layout
    updateCarousel(0);

    keepGoingBtn.addEventListener('click', () => {
      sound.resume();
      switchScreen('screenPolaroids', 'screenEnvelope');
    });
  }

  // =========================================================================
  // 12. SCREEN 7: SEALED ENVELOPE
  // =========================================================================
  function initEnvelopeScreen() {
    const envelopeItem = document.getElementById('envelopeItem');
    const envelopePrompt = document.getElementById('envelopePrompt');

    envelopeItem.addEventListener('click', () => {
      if (state.isEnvelopeOpened) return;
      state.isEnvelopeOpened = true;

      sound.resume();

      envelopeItem.classList.add('is-opened');
      envelopePrompt.textContent = 'Opening your letter... ✨';

      if (fx) {
        const rect = envelopeItem.getBoundingClientRect();
        fx.spawnHeartBurst(rect.left + rect.width / 2, rect.top, 25);
      }

      setTimeout(() => {
        switchScreen('screenEnvelope', 'screenLetter');
      }, 1000);
    });
  }

  // =========================================================================
  // 13. SCREEN 8: LETTER CARD (Typewriter Effect)
  // =========================================================================
  function startTypewriterLetter() {
    const letterP1 = document.getElementById('letterP1');
    const text = config.letterP1;
    letterP1.textContent = '';

    let i = 0;
    const typeInterval = setInterval(() => {
      if (i < text.length) {
        letterP1.textContent += text.charAt(i);
        i++;
      } else {
        clearInterval(typeInterval);
      }
    }, 28);

    const keepGoingBtn = document.getElementById('letterKeepGoingBtn');
    keepGoingBtn.addEventListener('click', () => {
      sound.resume();
      switchScreen('screenLetter', 'screenFinale');
    });
  }

  // =========================================================================
  // 14. SCREEN 9: GRAND FINALE CELEBRATION
  // =========================================================================
  let finaleInterval = null;

  function startFinaleCelebration() {
    sound.playPartyPopper();

    if (fx) {
      fx.spawnConfettiBlast(window.innerWidth * 0.2, window.innerHeight * 0.7, 50);
      fx.spawnConfettiBlast(window.innerWidth * 0.8, window.innerHeight * 0.7, 50);
      fx.launchFirework();
    }

    if (!finaleInterval) {
      finaleInterval = setInterval(() => {
        if (state.currentScreen === 'screenFinale' && fx) {
          fx.launchFirework();
          if (Math.random() > 0.5) {
            fx.spawnConfettiBlast(Math.random() * window.innerWidth, window.innerHeight * 0.3, 30);
          }
        }
      }, 1400);
    }
  }

  function initFinaleScreen() {
    const showerBtn = document.getElementById('heartShowerBtn');
    const replayBtn = document.getElementById('replayBtn');

    showerBtn.addEventListener('click', (e) => {
      sound.resume();
      sound.playHeartChime();

      const btnRect = showerBtn.getBoundingClientRect();
      const originX = btnRect.left + btnRect.width / 2;
      const originY = btnRect.top;

      if (fx) fx.spawnHeartBurst(originX, originY, 30);

      // DOM floating hearts
      for (let i = 0; i < 8; i++) {
        const h = document.createElement('div');
        h.className = 'floating-heart-particle';
        h.textContent = ['💖', '💕', '✨', '🌸', '🎂'][Math.floor(Math.random() * 5)];
        h.style.left = `${originX + (Math.random() - 0.5) * 120}px`;
        h.style.top = `${originY}px`;
        h.style.fontSize = `${20 + Math.random() * 18}px`;
        h.style.setProperty('--tx', `${(Math.random() - 0.5) * 180}px`);
        h.style.setProperty('--rot', `${(Math.random() - 0.5) * 60}deg`);
        document.body.appendChild(h);

        setTimeout(() => h.remove(), 2200);
      }
    });

    replayBtn.addEventListener('click', () => {
      location.reload();
    });
  }

  // =========================================================================
  // 15. TOP CONTROLS & MUSIC TOGGLE
  // =========================================================================
  function initControls() {
    const soundToggleBtn = document.getElementById('soundToggleBtn');
    const soundIconOn = document.getElementById('soundIconOn');
    const soundIconOff = document.getElementById('soundIconOff');

    soundToggleBtn.addEventListener('click', () => {
      sound.resume();
      state.soundEnabled = !state.soundEnabled;
      sound.setMuted(!state.soundEnabled);

      if (state.soundEnabled) {
        soundIconOn.style.display = 'inline-flex';
        soundIconOff.style.display = 'none';
        if (!state.isMusicPlaying) sound.startMusic();
      } else {
        soundIconOn.style.display = 'none';
        soundIconOff.style.display = 'inline-flex';
      }
    });
  }

  // =========================================================================
  // 16. POPULATE DYNAMIC CONFIGURATION
  // =========================================================================
  function populateConfigData() {
    document.getElementById('coverRecipientName').textContent = config.recipientName;
    document.getElementById('coverSenderText').textContent = `${config.senderName} made this — just for you`;

    document.getElementById('rosesFriendName').textContent = config.recipientName;
    document.getElementById('rosesAgeText').textContent = `and somehow, you are ${config.recipientAge} already ✨`;

    document.getElementById('reasonText1').textContent = config.reasons[0];
    document.getElementById('reasonText2').textContent = config.reasons[1];
    document.getElementById('reasonText3').textContent = config.reasons[2];

    document.getElementById('envelopeFriendName').textContent = config.recipientName;
    document.getElementById('envelopeSenderName').textContent = config.senderName;
    document.getElementById('waxSealInitial').textContent = config.senderName.charAt(0).toUpperCase();

    document.getElementById('letterSalutation').textContent = `Hii ${config.recipientName},`;
    document.getElementById('letterSenderSign').textContent = `— ${config.senderName}`;

    document.getElementById('finaleRecipientName').textContent = config.recipientName.toUpperCase();
    document.getElementById('finaleSenderCredit').textContent = config.senderName;
  }

  // =========================================================================
  // 17. INITIALIZATION
  // =========================================================================
  window.sound = sound;

  function attemptAutoPlay() {
    sound.resume();
    sound.startMusic();
  }

  // Try playing immediately before anything else
  attemptAutoPlay();

  window.addEventListener('DOMContentLoaded', () => {
    fx = new CanvasFX('fxCanvas');
    populateConfigData();
    initControls();
    initCoverScreen();
    initBowAndArrow();
    initYayScreen();
    initRosesScreen();
    initCakeScreen();
    initBalloonsScreen();
    initPolaroidCarousel();
    initEnvelopeScreen();
    initFinaleScreen();

    // 1. Attempt playback immediately as DOM is ready
    attemptAutoPlay();

    // 2. Play on any user interaction anywhere on the opening screen (before clicking unwrap it)
    const onFirstUserAction = () => {
      attemptAutoPlay();
      ['pointerdown', 'touchstart', 'click', 'keydown'].forEach(evt => {
        window.removeEventListener(evt, onFirstUserAction);
      });
    };
    ['pointerdown', 'touchstart', 'click', 'keydown'].forEach(evt => {
      window.addEventListener(evt, onFirstUserAction, { passive: true, once: true });
    });
  });

})();
