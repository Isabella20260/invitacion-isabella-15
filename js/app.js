/* ==========================================================================
   ISABELLA 15 AÑOS — DIGITAL MOBILE INVITATION SCRIPT
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* ------------------------------------------------------------------------
     1. CONSTANTS & EVENT CONFIGURATION
     ------------------------------------------------------------------------ */
  // Event Date: October 10, 2026 at 20:00 (UTC-5 Montería, Colombia)
  const EVENT_START = new Date('2026-10-10T20:00:00-05:00');
  
  // Optional Event End Date (Set string like '2026-10-11T03:00:00-05:00' when known)
  const EVENT_END_CONFIG = null; 
  const EVENT_END = EVENT_END_CONFIG ? new Date(EVENT_END_CONFIG) : null;

  /* ------------------------------------------------------------------------
     2. DOM ELEMENTS
     ------------------------------------------------------------------------ */
  const sealBtn = document.getElementById('seal-btn');
  const screen1 = document.getElementById('screen-1');
  const mainContent = document.getElementById('main-content');
  const screen2 = document.getElementById('screen-2');
  const bgAudio = document.getElementById('bg-audio');
  const musicToggle = document.getElementById('music-toggle');
  const iconSpeakerOn = musicToggle.querySelector('.icon-speaker-on');
  const iconSpeakerOff = musicToggle.querySelector('.icon-speaker-off');
  const particleContainer = document.getElementById('particle-container');
  const babyVideo = document.getElementById('baby-video');

  let isAudioPlaying = false;
  let isEnvelopeOpened = false;

  /* ------------------------------------------------------------------------
     3. AUDIO CONTROL & MUSIC PLAYER
     ------------------------------------------------------------------------ */
  function startMusic() {
    if (!bgAudio) return;
    bgAudio.volume = 0.35;
    bgAudio.play().then(() => {
      isAudioPlaying = true;
      iconSpeakerOn.classList.remove('hidden');
      iconSpeakerOff.classList.add('hidden');
    }).catch(err => {
      console.warn("Audio autoplay blocked by browser policy:", err);
      isAudioPlaying = false;
      iconSpeakerOn.classList.add('hidden');
      iconSpeakerOff.classList.remove('hidden');
    });
  }

  function toggleMusic() {
    if (!bgAudio) return;
    if (isAudioPlaying) {
      bgAudio.pause();
      isAudioPlaying = false;
      iconSpeakerOn.classList.add('hidden');
      iconSpeakerOff.classList.remove('hidden');
    } else {
      bgAudio.play().then(() => {
        isAudioPlaying = true;
        iconSpeakerOn.classList.remove('hidden');
        iconSpeakerOff.classList.add('hidden');
      }).catch(console.error);
    }
  }

  musicToggle.addEventListener('click', toggleMusic);

  /* ------------------------------------------------------------------------
     4. DELICATE FLORAL & SPARKLING PARTICLE GENERATOR (MAX 8-15 ACTIVE)
     ------------------------------------------------------------------------ */
  const PARTICLE_TYPES = ['petal-pink', 'petal-rose', 'petal-cream', 'gold-sparkle'];

  function createBurstParticles(originX, originY, count = 12) {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const currentCount = particleContainer.children.length;
    const maxParticles = 15;
    const allowed = Math.min(count, maxParticles - currentCount);
    if (allowed <= 0) return;

    for (let i = 0; i < allowed; i++) {
      const p = document.createElement('div');
      const type = PARTICLE_TYPES[Math.floor(Math.random() * PARTICLE_TYPES.length)];
      p.className = `petal-particle ${type}`;

      const size = Math.random() * 8 + 8;
      p.style.width = `${size}px`;
      p.style.height = `${size}px`;

      if (type.startsWith('petal')) {
        p.style.borderRadius = '80% 0 80% 0';
        p.style.background = type === 'petal-pink' ? '#DC8190' : (type === 'petal-rose' ? '#f7cbd1' : '#fef6ee');
        p.style.boxShadow = '0 2px 6px rgba(0,0,0,0.04)';
      } else if (type === 'gold-sparkle') {
        p.style.borderRadius = '50%';
        p.style.background = 'radial-gradient(circle, #ffe699 0%, #d4af37 100%)';
        p.style.boxShadow = '0 0 6px #d4af37';
      }

      const startLeft = originX ? (originX + (Math.random() * 60 - 30)) : (Math.random() * window.innerWidth);
      const startTop = originY ? (originY + (Math.random() * 60 - 30)) : (Math.random() * window.innerHeight * 0.3);

      p.style.left = `${startLeft}px`;
      p.style.top = `${startTop}px`;

      const driftX = (Math.random() - 0.5) * 200;
      const fallY = Math.random() * 400 + 250;
      const rotation = Math.random() * 720 - 360;
      const duration = Math.random() * 1.0 + 1.8;

      p.style.setProperty('--drift-x', `${driftX}px`);
      p.style.setProperty('--fall-y', `${fallY}px`);
      p.style.setProperty('--rot', `${rotation}deg`);
      p.style.animationDuration = `${duration}s`;

      particleContainer.appendChild(p);

      setTimeout(() => {
        if (p && p.parentNode) {
          p.parentNode.removeChild(p);
        }
      }, duration * 1000 + 50);
    }
  }

  /* ------------------------------------------------------------------------
     5. ENVELOPE SEAL TOUCH INTERACTION (PANTALLA 1 -> PANTALLA 2)
     ------------------------------------------------------------------------ */
  function openEnvelope(e) {
    if (isEnvelopeOpened) return;
    isEnvelopeOpened = true;

    const rect = sealBtn.getBoundingClientRect();
    const sealX = rect.left + rect.width / 2;
    const sealY = rect.top + rect.height / 2;

    // 1. Play Background Music
    startMusic();

    // 2. Rain of Petals (1.5s - 2.5s duration)
    createBurstParticles(sealX, sealY, 12);

    // 3. Animate Envelope Fade & Unlock Content
    screen1.classList.add('opened');
    mainContent.classList.remove('locked');
    mainContent.classList.add('unlocked');
    musicToggle.classList.remove('hidden');

    // 4. Smooth scroll to Screen 2
    setTimeout(() => {
      screen2.scrollIntoView({ behavior: 'smooth' });
      if (babyVideo) {
        babyVideo.play().catch(err => console.log("Video autoplay fallback:", err));
      }
    }, 700);

    setTimeout(() => {
      screen1.style.display = 'none';
    }, 1300);
  }

  sealBtn.addEventListener('click', openEnvelope);

  /* ------------------------------------------------------------------------
     6. INTERSECTION OBSERVER FOR PROGRESSIVE REVEAL ANIMATIONS
     ------------------------------------------------------------------------ */
  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.12
  };

  const scrollObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        entry.target.classList.add('in-view');

        if (entry.target.id === 'screen-2' && babyVideo) {
          babyVideo.play().catch(console.error);
        }
      }
    });
  }, observerOptions);

  document.querySelectorAll('.screen, .reveal').forEach(el => {
    scrollObserver.observe(el);
  });

  /* ------------------------------------------------------------------------
     7. DYNAMIC SCROLL PARALLAX EFFECT FOR TEXTS & CARDS
     ------------------------------------------------------------------------ */
  let scrollTicking = false;

  window.addEventListener('scroll', () => {
    if (!isEnvelopeOpened || scrollTicking) return;

    scrollTicking = true;
    requestAnimationFrame(() => {
      const windowHeight = window.innerHeight;
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      if (!prefersReducedMotion) {
        // Dynamic scroll effect on text blocks & cards
        document.querySelectorAll('.reveal.is-visible').forEach(el => {
          const rect = el.getBoundingClientRect();
          if (rect.top < windowHeight && rect.bottom > 0) {
            const distanceFromCenter = (rect.top + rect.height / 2 - windowHeight / 2) / windowHeight;
            const translateY = (distanceFromCenter * -10).toFixed(1);
            el.style.transform = `translateY(${translateY}px)`;
          }
        });
      }

      // Discrete ambient particle generation on scroll
      const currentScrollY = window.scrollY;
      if (Math.abs(currentScrollY - lastScrollY) > 80 && particleContainer.children.length < 8) {
        lastScrollY = currentScrollY;
        createBurstParticles(null, null, 2);
      }

      scrollTicking = false;
    });
  }, { passive: true });

  let lastScrollY = window.scrollY;

  /* ------------------------------------------------------------------------
     8. COUNTDOWN TIMER & EVENT STATUS LOGIC (SCREEN 4)
     ------------------------------------------------------------------------ */
  const daysEl = document.getElementById('days');
  const hoursEl = document.getElementById('hours');
  const minutesEl = document.getElementById('minutes');
  const secondsEl = document.getElementById('seconds');
  const countdownHeader = document.getElementById('countdown-header');
  const countdownTimer = document.getElementById('countdown-timer');
  const eventStatusMsg = document.getElementById('event-status-msg');

  function updateCountdown() {
    const now = new Date();

    // STATE 1: BEFORE THE EVENT (now < EVENT_START)
    if (now < EVENT_START) {
      if (countdownHeader) countdownHeader.textContent = "FALTAN PARA MI GRAN DÍA";
      if (countdownTimer) countdownTimer.classList.remove('hidden');
      if (eventStatusMsg) eventStatusMsg.classList.add('hidden');

      const diff = EVENT_START - now;
      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((diff / (1000 * 60)) % 60);
      const seconds = Math.floor((diff / 1000) % 60);

      if (daysEl) daysEl.textContent = String(days).padStart(2, '0');
      if (hoursEl) hoursEl.textContent = String(hours).padStart(2, '0');
      if (minutesEl) minutesEl.textContent = String(minutes).padStart(2, '0');
      if (secondsEl) secondsEl.textContent = String(seconds).padStart(2, '0');
    }
    // STATE 2: DURING THE EVENT (now >= EVENT_START && (now <= EVENT_END || !EVENT_END))
    else if (EVENT_END && now >= EVENT_START && now <= EVENT_END) {
      if (countdownHeader) countdownHeader.textContent = "ESTAMOS CELEBRANDO";
      if (countdownTimer) countdownTimer.classList.add('hidden');
      if (eventStatusMsg) {
        eventStatusMsg.classList.remove('hidden');
        const diff = EVENT_END - now;
        const hours = Math.floor(diff / (1000 * 60 * 60));
        const minutes = Math.floor((diff / (1000 * 60)) % 60);
        eventStatusMsg.textContent = `El evento finalizará en: ${hours} horas · ${minutes} minutos`;
      }
    }
    // STATE 3: AFTER THE EVENT (now > EVENT_END)
    else if (EVENT_END && now > EVENT_END) {
      if (countdownHeader) countdownHeader.textContent = "GRACIAS POR ACOMPAÑARME EN ESTE DÍA TAN ESPECIAL";
      if (countdownTimer) countdownTimer.classList.add('hidden');
      if (eventStatusMsg) {
        eventStatusMsg.classList.remove('hidden');
        eventStatusMsg.textContent = "¡Fue una noche inolvidable!";
      }
    }
    // FALLBACK FOR EVENT DAY (If EVENT_END is not explicitly set)
    else {
      if (countdownHeader) countdownHeader.textContent = "¡HOY ES MI GRAN DÍA!";
      if (daysEl) daysEl.textContent = "00";
      if (hoursEl) hoursEl.textContent = "00";
      if (minutesEl) minutesEl.textContent = "00";
      if (secondsEl) secondsEl.textContent = "00";
    }
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);

});
