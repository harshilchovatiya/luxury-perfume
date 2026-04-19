/* ═══════════════════════════════════════════
   ÉCLAT — Luxury Perfume JS (Phase 3 Ultimate Polish)
═══════════════════════════════════════════ */

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

/* Phase 3 Core Easings */
const EASE_LUX = "power4.inOut";
const EASE_SILK = "power3.out";

/* ══════════════════════════════════
   1. CUSTOM CURSOR & MAGNETIC (P3 Polished)
══════════════════════════════════ */
const dot  = document.getElementById('cursor-dot');
const ring = document.getElementById('cursor-ring');
let mouseX = window.innerWidth / 2;
let mouseY = window.innerHeight / 2;
let ringX  = mouseX, ringY  = mouseY;

if (window.matchMedia("(pointer: fine)").matches) {
  document.addEventListener('mousemove', e => {
    mouseX = e.clientX; mouseY = e.clientY;
    dot.style.left = mouseX + 'px';
    dot.style.top  = mouseY + 'px';
  });

  // Phase 3: Silkier cursor trailing
  function animateRing() {
    ringX += (mouseX - ringX) * 0.08;
    ringY += (mouseY - ringY) * 0.08;
    ring.style.left = ringX + 'px';
    ring.style.top  = ringY + 'px';
    requestAnimationFrame(animateRing);
  }
  animateRing();

  document.querySelectorAll('a, button, .note-card, .mood-card, .size-btn, .hotspot').forEach(el => {
    el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
    el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
  });
  
  // Custom dark cursor for lighter sections if needed later
  document.querySelectorAll('#vision, #packaging').forEach(el => {
    el.addEventListener('mouseenter', () => document.body.classList.add('cursor-dark'));
    el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-dark'));
  });

  document.querySelectorAll('.magnetic').forEach(el => {
    el.addEventListener('mousemove', (e) => {
      const rect = el.getBoundingClientRect();
      const relX = e.clientX - rect.left - rect.width / 2;
      const relY = e.clientY - rect.top - rect.height / 2;
      const strength = el.getAttribute('data-strength') || 20;
      gsap.to(el, { x: (relX / rect.width) * strength, y: (relY / rect.height) * strength, duration: 0.6, ease: EASE_SILK });
    });
    el.addEventListener('mouseleave', () => {
      gsap.to(el, { x: 0, y: 0, duration: 1.2, ease: "elastic.out(1, 0.4)" });
    });
  });
}

/* ══════════════════════════════════
   2. NAV & MOBILE MENU
══════════════════════════════════ */
const navbar = document.getElementById('navbar');
ScrollTrigger.create({
  start: 100,
  onUpdate: self => {
    if (self.progress > 0) navbar.classList.add('scrolled');
    else navbar.classList.remove('scrolled');
  }
});

const hamburger  = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobile-menu');
hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  mobileMenu.classList.toggle('open');
});
document.querySelectorAll('.mobile-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    mobileMenu.classList.remove('open');
  });
});

/* ══════════════════════════════════
   3. HERO PARALLAX & REVEAL (P3 Cinematic Sweep)
══════════════════════════════════ */
const heroImg = document.getElementById('hero-img');
if (heroImg) {
  heroImg.addEventListener('load', () => heroImg.classList.add('loaded'));
  if (heroImg.complete) heroImg.classList.add('loaded');
}

gsap.timeline({ delay: 0.4 })
  .to('#hero-eyebrow-row', { opacity: 1, y: 0, duration: 1.4, ease: EASE_SILK }, 0.0)
  .to('#hero-title',       { opacity: 1, y: 0, duration: 2.0, ease: EASE_SILK }, 0.5)
  .to('#hero-meta',        { opacity: 1, y: 0, duration: 1.4, ease: EASE_SILK }, 1.2)
  .to('#hero-cta',         { opacity: 1, y: 0, duration: 1.2, ease: EASE_SILK }, 1.7)
  .to('#hero-edition',     { opacity: 1,        duration: 1.5, ease: EASE_SILK }, 2.0)
  .to('#hero-scroll',      { opacity: 1,        duration: 1.5, ease: EASE_SILK }, 2.2);

// Hero image parallax on scroll (image drifts up slightly)
gsap.to('#hero-img', { yPercent: -12, ease: 'none', scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom top', scrub: 1.5 }});
gsap.to('#frag-parallax', { yPercent: 18, ease: 'none', scrollTrigger: { trigger: '#fragrance', start: 'top bottom', end: 'bottom top', scrub: 1.5 }});
gsap.to('#vision-parallax', { yPercent: 15, scale: 1.05, ease: 'none', scrollTrigger: { trigger: '#vision', start: 'top bottom', end: 'bottom top', scrub: 1.5 }});
gsap.to('#pkg-parallax', { yPercent: 15, ease: 'none', scrollTrigger: { trigger: '#packaging', start: 'top bottom', end: 'bottom top', scrub: 1.5 }});
gsap.to('#notes-img-parallax', { yPercent: 10, scale: 1.05, ease: 'none', scrollTrigger: { trigger: '#notes', start: 'top bottom', end: 'bottom top', scrub: 1.5 }});
gsap.to('#camp-parallax-1', { yPercent: 12, ease: 'none', scrollTrigger: { trigger: '#campaign', start: 'top bottom', end: 'bottom top', scrub: 1.5 }});

/* ══════════════════════════════════
   4. PARTICLE CANVAS (P3 Refinement)
══════════════════════════════════ */
(function initParticles() {
  const canvas = document.getElementById('particles-canvas');
  if(!canvas) return;
  const ctx    = canvas.getContext('2d');
  function resize() { canvas.width = window.innerWidth; canvas.height = window.innerHeight; }
  resize(); window.addEventListener('resize', resize);
  const particles = [];
  class Particle {
    constructor() { this.reset(); }
    reset() {
      this.x = Math.random() * canvas.width; this.y = canvas.height + Math.random() * 100;
      this.size = Math.random() * 1.5 + 0.2; 
      this.speedY = -(Math.random() * 0.2 + 0.05); // Phase 3: Much slower
      this.speedX = (Math.random() - 0.5) * 0.1;
      this.opacity = 0; this.maxOpacity = Math.random() * 0.4 + 0.1; 
      this.life = 0; this.maxLife = Math.random() * 400 + 400;
    }
    update() {
      this.x += this.speedX; this.y += this.speedY; this.life++;
      const t = this.life / this.maxLife; this.opacity = this.maxOpacity * Math.sin(t * Math.PI);
      if (this.life >= this.maxLife) this.reset();
    }
    draw() {
      ctx.beginPath(); ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(212,175,55,${this.opacity})`; ctx.fill();
    }
  }
  // Less particles, higher quality feel
  for (let i = 0; i < 40; i++) { const p = new Particle(); p.life = Math.random() * p.maxLife; particles.push(p); }
  function tick() { ctx.clearRect(0, 0, canvas.width, canvas.height); particles.forEach(p => { p.update(); p.draw(); }); requestAnimationFrame(tick); }
  tick();
})();

/* ══════════════════════════════════
   5. SCROLL REVEALS
══════════════════════════════════ */
document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right').forEach((el) => {
  ScrollTrigger.create({
    trigger: el, start: 'top 85%', once: true,
    onEnter: () => el.classList.add('revealed')
  });
});

/* ══════════════════════════════════
   6. COUNTER ANIMATION
══════════════════════════════════ */
document.querySelectorAll('.stat-num').forEach(el => {
  const target = +el.dataset.count;
  ScrollTrigger.create({ trigger: el, start: 'top 85%', once: true,
    onEnter: () => {
      gsap.fromTo(el, { innerText: 0 }, { innerText: target, duration: 3, ease: EASE_SILK, snap: { innerText: 1 }, onUpdate: function() { el.textContent = Math.round(this.targets()[0]._gsap.innerText); }});
    }
  });
});

/* ══════════════════════════════════
   7. Phase 3: ELITE 3D BOTTLE SHOWCASE
══════════════════════════════════ */
(function initBottle() {
  const stage  = document.getElementById('bottle-stage');
  const bottle = document.getElementById('bottle-3d');
  const glare = document.getElementById('bottle-glare');
  const shadow = document.getElementById('bottle-shadow');
  
  if(!stage || !bottle) return;
  
  let isDragging = false; 
  let lastX = 0; 
  let rotY = 0; 
  let velX = 0; 
  let autoRotate = true; 
  let autoAngle = 0;

  function updateVisuals(angle) {
    bottle.style.transform = `perspective(1200px) rotateY(${angle}deg)`;
    // Map glare position for realistic material
    if (glare) {
      const gX = ((angle * 1.5) % 200) - 100; // Sweep back and forth
      glare.style.transform = `translateX(${gX}px)`;
    }
    // Dynamic shadow
    if (shadow) {
      shadow.style.transform = `translateX(${-50 + Math.sin(angle * Math.PI/180)*10}%)`;
    }
  }

  function autoSpin() {
    if (!isDragging && autoRotate) { 
      autoAngle += 0.2; // Slower, heavier idle spin
      rotY = autoAngle; 
      updateVisuals(rotY);
    }
    requestAnimationFrame(autoSpin);
  }
  autoSpin();

  function onStart(e) { 
    isDragging = true; autoRotate = false; 
    lastX = e.type === 'touchstart' ? e.touches[0].clientX : e.clientX; 
    document.getElementById('interactive-bottle').style.cursor = 'grabbing'; 
    gsap.to(bottle, { scale: 1.05, duration: 0.6, ease: EASE_SILK });
  }

  function onMove(e) { 
    if (!isDragging) return; 
    const x = e.type === 'touchmove' ? e.touches[0].clientX : e.clientX; 
    const dx = x - lastX; 
    velX = dx * 0.8; // Control sensitivity
    rotY += dx * 0.6; 
    updateVisuals(rotY);
    lastX = x; 
  }

  function onEnd() { 
    isDragging = false; 
    document.getElementById('interactive-bottle').style.cursor = 'grab';
    gsap.to(bottle, { scale: 1, duration: 0.8, ease: EASE_SILK });

    // Phase 3 smooth damping
    const inertia = setInterval(() => { 
      velX *= 0.96; // Higher inertia for heavier liquid feel
      rotY += velX; 
      updateVisuals(rotY);
      
      if (Math.abs(velX) < 0.1) { 
        clearInterval(inertia); 
        autoAngle = rotY; 
        autoRotate = true; 
      }
    }, 16);
  }

  const interactiveBottle = document.getElementById('interactive-bottle');
  interactiveBottle.addEventListener('mousedown', onStart); 
  interactiveBottle.addEventListener('touchstart', onStart, { passive: true });
  window.addEventListener('mousemove', onMove); 
  window.addEventListener('touchmove', onMove, { passive: true });
  window.addEventListener('mouseup', onEnd); 
  window.addEventListener('touchend', onEnd);
  
  // Hotspots Integration
  const hsPanel = document.getElementById('hs-panel');
  const hsTitle = document.getElementById('hs-title');
  const hsDesc  = document.getElementById('hs-desc');
  document.querySelectorAll('.hotspot').forEach(hs => {
    hs.addEventListener('mouseenter', () => {
      hsTitle.textContent = hs.dataset.title; hsDesc.textContent = hs.dataset.desc;
      gsap.to(hsPanel, { opacity: 1, x: 0, pointerEvents: 'auto', duration: 0.6, ease: EASE_SILK });
    });
    hs.addEventListener('mouseleave', () => gsap.to(hsPanel, { opacity: 0, x: 20, pointerEvents: 'none', duration: 0.4 }));
  });
})();

/* ══════════════════════════════════
   8. MISC EFFECTS (P3 Polished)
══════════════════════════════════ */
ScrollTrigger.create({ trigger: '.scent-journey', start: 'top 80%', once: true, onEnter: () => gsap.to('#journey-fill', { width: '100%', duration: 4, ease: EASE_LUX, delay: 0.5 }) });

const storyImgWrap = document.getElementById('story-img-wrap');
if (storyImgWrap) {
  storyImgWrap.addEventListener('mousemove', e => {
    const rect = storyImgWrap.getBoundingClientRect(); const x = ((e.clientX - rect.left) / rect.width - 0.5) * 8; const y = ((e.clientY - rect.top) / rect.height - 0.5) * 8;
    gsap.to(storyImgWrap, { rotateY: x, rotateX: -y, transformPerspective: 1000, ease: 'power2.out', duration: 0.8 });
  });
  storyImgWrap.addEventListener('mouseleave', () => gsap.to(storyImgWrap, { rotateY: 0, rotateX: 0, duration: 1.5, ease: 'elastic.out(1, 0.5)' }));
}

// Purchase Selectors
const sizeButtons = document.querySelectorAll('.size-btn');
const priceDisplay = document.getElementById('price-amount');
sizeButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    sizeButtons.forEach(b => b.classList.remove('active')); btn.classList.add('active');
    gsap.fromTo(priceDisplay, { y: -15, opacity: 0, filter: 'blur(5px)' }, { y: 0, opacity: 1, filter: 'blur(0px)', duration: 0.6, ease: EASE_SILK });
    priceDisplay.textContent = btn.dataset.price;
  });
});

const addToCart = document.getElementById('add-to-cart');
const cartToast = document.getElementById('cart-toast');
addToCart.addEventListener('click', () => {
  gsap.timeline().to(addToCart, { scale: 0.95, duration: 0.15, ease: "power2.out" }).to(addToCart, { scale: 1, duration: 0.5, ease: 'elastic.out(1, 0.4)' });
  cartToast.classList.add('show'); setTimeout(() => cartToast.classList.remove('show'), 3500);
});

const nlForm = document.getElementById('newsletter-form');
nlForm.addEventListener('submit', e => {
  e.preventDefault();
  if (!document.getElementById('nl-email').value) return;
  gsap.fromTo(nlForm, { opacity: 1, scale: 1 }, { opacity: 0, scale: 0.95, y: -10, duration: 0.6, ease: EASE_SILK,
    onComplete: () => { nlForm.innerHTML = `<p style="color:var(--gold);letter-spacing:0.3em;font-size:0.8rem;padding:20px;">✦ Welcome to the Inner Circle</p>`; gsap.fromTo(nlForm, { opacity: 0, y: 15 }, { opacity: 1, y: 0, duration: 0.8, ease: EASE_SILK }); }
  });
});

const soundToggle = document.getElementById('sound-toggle');
const audio = document.getElementById('ambient-audio');
let isPlaying = false; audio.volume = 0.08;
soundToggle.addEventListener('click', () => {
  if (isPlaying) { gsap.to(audio, { volume: 0, duration: 2, onComplete: () => audio.pause() }); soundToggle.classList.remove('playing'); } 
  else { audio.play().catch(()=>{}); audio.volume = 0; gsap.to(audio, { volume: 0.08, duration: 3, ease: 'power2.out' }); soundToggle.classList.add('playing'); }
  isPlaying = !isPlaying;
});

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (!target) return; e.preventDefault();
    gsap.to(window, { duration: 2, scrollTo: { y: target, offsetY: 80 }, ease: EASE_LUX });
  });
});

/* ══════════════════════════════════
   9. QUIZ LOGIC (P3 Polished)
══════════════════════════════════ */
const quizTrigger = document.getElementById('open-quiz');
const quizTriggerMobile = document.getElementById('open-quiz-mobile');
const quizOverlay = document.getElementById('quiz-overlay');
const quizClose = document.querySelector('.quiz-close');
const quizProgressBar = document.querySelector('.quiz-bar');

function openQuiz(e) {
  e.preventDefault();
  quizOverlay.classList.add('open');
  document.body.style.overflow = 'hidden';
  quizProgressBar.style.width = '33%';
  document.querySelectorAll('.quiz-screen').forEach(s => s.classList.remove('active'));
  document.querySelector('.quiz-screen[data-step="1"]').classList.add('active');
  if(hamburger.classList.contains('open')) hamburger.click();
}
quizTrigger.addEventListener('click', openQuiz);
quizTriggerMobile.addEventListener('click', openQuiz);

quizClose.addEventListener('click', () => {
  quizOverlay.classList.remove('open');
  document.body.style.overflow = '';
});

document.querySelectorAll('.quiz-btn').forEach(btn => {
  btn.addEventListener('click', function() {
    const currScreen = this.closest('.quiz-screen');
    let step = parseInt(currScreen.dataset.step);
    currScreen.classList.remove('active');
    step++;
    const nextScreen = document.querySelector('.quiz-screen[data-step="' + step + '"]');
    if (nextScreen) {
      if (step === 4) {
        quizProgressBar.style.width = '100%';
        gsap.fromTo(nextScreen, { opacity: 0, filter: 'blur(10px)', scale: 0.9 }, { opacity: 1, filter: 'blur(0px)', scale: 1, duration: 1.5, ease: EASE_LUX });
      } else {
        quizProgressBar.style.width = (step * 33) + '%';
      }
      nextScreen.classList.add('active');
    }
  });
});

/* ══════════════════════════════════
   10. CRAFTSMANSHIP HORIZONTAL SCROLL (P3 Smoothed)
══════════════════════════════════ */
const craftScrollContainer = document.querySelector('.craft-scroll-container');
const craftTrack = document.querySelector('.craft-track');

if (craftTrack && window.innerWidth > 1024) {
  let trackWidth = craftTrack.offsetWidth - window.innerWidth;
  gsap.to(craftTrack, {
    x: -trackWidth, ease: "none",
    scrollTrigger: { trigger: craftScrollContainer, pin: true, scrub: 1.5, end: () => "+=" + trackWidth }
  });
}

/* ══════════════════════════════════
   11. TESTIMONIAL SLIDER (P3 Crossfade)
══════════════════════════════════ */
const tSlides = document.querySelectorAll('.testimo-slide');
const tDots = document.querySelectorAll('.t-dot');
if(tSlides.length > 0) {
  let tIndex = 0;
  let tInterval = setInterval(() => {
    tIndex = (tIndex + 1) % tSlides.length; showSlide(tIndex);
  }, 6000); // Slower pacing

  function showSlide(index) {
    tSlides.forEach(s => s.classList.remove('active'));
    tDots.forEach(d => d.classList.remove('active'));
    tSlides[index].classList.add('active');
    tDots[index].classList.add('active');
  }

  tDots.forEach(dot => {
    dot.addEventListener('click', () => {
      clearInterval(tInterval);
      tIndex = parseInt(dot.dataset.index); showSlide(tIndex);
      tInterval = setInterval(() => { tIndex = (tIndex + 1) % tSlides.length; showSlide(tIndex); }, 6000);
    });
  });
}
