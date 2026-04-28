/* ============================================
   TC TOP CLASS — ENHANCED LANDING PAGE JS
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ── CUSTOM CURSOR ─────────────────────── */
  const dot  = document.querySelector('.cursor-dot');
  const ring = document.querySelector('.cursor-ring');
  let mouseX = 0, mouseY = 0;
  let ringX  = 0, ringY  = 0;

  document.addEventListener('mousemove', e => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    dot.style.left  = mouseX + 'px';
    dot.style.top   = mouseY + 'px';
  });

  (function animateCursor() {
    ringX += (mouseX - ringX) * 0.12;
    ringY += (mouseY - ringY) * 0.12;
    ring.style.left = ringX + 'px';
    ring.style.top  = ringY + 'px';
    requestAnimationFrame(animateCursor);
  })();

  document.querySelectorAll('a, button, .proj-card, .svc-card, .why-card').forEach(el => {
    el.addEventListener('mouseenter', () => ring.classList.add('expanded'));
    el.addEventListener('mouseleave', () => ring.classList.remove('expanded'));
  });


  /* ── PRELOADER ─────────────────────────── */
  const preloader  = document.getElementById('preloader');
  const preBar     = document.querySelector('.pre-bar');
  const preCount   = document.querySelector('.pre-count');
  let count = 0;

  const countInterval = setInterval(() => {
    count += Math.floor(Math.random() * 8) + 2;
    if (count >= 100) { count = 100; clearInterval(countInterval); }
    preBar.style.width  = count + '%';
    preCount.textContent = count + '%';

    if (count === 100) {
      setTimeout(() => {
        gsap.to(preloader, {
          yPercent: -100,
          duration: 1.1,
          ease: 'power4.inOut',
          onComplete: () => {
            preloader.style.display = 'none';
            initHeroAnimation();
          }
        });
      }, 300);
    }
  }, 40);


  /* ── HERO CANVAS PARTICLES ─────────────── */
  const canvas = document.getElementById('hero-canvas');
  const ctx    = canvas.getContext('2d');
  let particles = [];

  function resizeCanvas() {
    canvas.width  = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  class Particle {
    constructor() { this.reset(); }
    reset() {
      this.x    = Math.random() * canvas.width;
      this.y    = Math.random() * canvas.height;
      this.size = Math.random() * 1.5 + 0.3;
      this.speedX = (Math.random() - 0.5) * 0.4;
      this.speedY = (Math.random() - 0.5) * 0.4;
      this.opacity = Math.random() * 0.4 + 0.05;
    }
    update() {
      this.x += this.speedX;
      this.y += this.speedY;
      if (this.x < 0 || this.x > canvas.width || this.y < 0 || this.y > canvas.height) this.reset();
    }
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 102, 0, ${this.opacity})`;
      ctx.fill();
    }
  }

  for (let i = 0; i < 80; i++) particles.push(new Particle());

  function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => { p.update(); p.draw(); });

    // Draw connecting lines
    particles.forEach((p1, i) => {
      for (let j = i + 1; j < particles.length; j++) {
        const p2   = particles[j];
        const dist = Math.hypot(p1.x - p2.x, p1.y - p2.y);
        if (dist < 100) {
          ctx.beginPath();
          ctx.moveTo(p1.x, p1.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.strokeStyle = `rgba(255, 102, 0, ${0.06 * (1 - dist / 100)})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    });
    requestAnimationFrame(animateParticles);
  }
  animateParticles();


  /* ── HERO GSAP ANIMATION ───────────────── */
  gsap.registerPlugin(ScrollTrigger);

  function initHeroAnimation() {
    document.querySelector('.hero').classList.add('loaded');

    const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });

    tl.to('.hero-badge', { opacity: 1, y: 0, duration: 0.8 }, 0.1)
      .to('.line', {
        y: 0,
        duration: 1.1,
        stagger: 0.12,
      }, 0.3)
      .to('.hero-desc', { opacity: 1, y: 0, duration: 0.9 }, 0.9)
      .to('.hero-actions', { opacity: 1, y: 0, duration: 0.8 }, 1.1)
      .to('.hero-scroll-indicator', { opacity: 1, duration: 0.8 }, 1.3)
      .to('.hero-stats-bar', { opacity: 1, y: 0, duration: 0.8 }, 1.2);
  }


  /* ── HEADER SCROLL ─────────────────────── */
  const header = document.getElementById('header');
  const backTop = document.getElementById('backTop');

  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    header.classList.toggle('scrolled', y > 60);
    backTop.classList.toggle('visible', y > 400);
    updateActiveNav();
  });

  backTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));


  /* ── ACTIVE NAV ────────────────────────── */
  const sections  = document.querySelectorAll('section[id]');
  const navLinks  = document.querySelectorAll('.nav-link');

  function updateActiveNav() {
    const scrollPos = window.scrollY + 100;
    sections.forEach(section => {
      if (scrollPos >= section.offsetTop && scrollPos < section.offsetTop + section.offsetHeight) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === '#' + section.id) link.classList.add('active');
        });
      }
    });
  }


  /* ── MOBILE NAV ────────────────────────── */
  const menuToggle        = document.getElementById('menuToggle');
  const mobileNav         = document.getElementById('mobileNav');
  const mobileNavOverlay  = document.getElementById('mobileNavOverlay');
  const mobileNavClose    = document.getElementById('mobileNavClose');
  const mobileLinks       = document.querySelectorAll('.mobile-link');

  function openMobileNav()  { mobileNav.classList.add('open'); mobileNavOverlay.classList.add('open'); }
  function closeMobileNav() { mobileNav.classList.remove('open'); mobileNavOverlay.classList.remove('open'); }

  menuToggle.addEventListener('click', openMobileNav);
  mobileNavClose.addEventListener('click', closeMobileNav);
  mobileNavOverlay.addEventListener('click', closeMobileNav);
  mobileLinks.forEach(link => link.addEventListener('click', closeMobileNav));


  /* ── SCROLL REVEAL ─────────────────────── */
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        gsap.to(entry.target, {
          opacity: 1, y: 0,
          duration: 0.85,
          ease: 'power3.out'
        });
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  const staggerObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const siblings = Array.from(entry.target.parentElement.querySelectorAll('[data-reveal-stagger]'));
        const idx = siblings.indexOf(entry.target);
        gsap.to(entry.target, {
          opacity: 1, y: 0,
          duration: 0.8,
          delay: idx * 0.1,
          ease: 'power3.out'
        });
        staggerObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });

  document.querySelectorAll('[data-reveal]').forEach(el => revealObserver.observe(el));
  document.querySelectorAll('[data-reveal-stagger]').forEach(el => staggerObserver.observe(el));


  /* ── HERO STAT COUNTERS ────────────────── */
  const hstatNums = document.querySelectorAll('.hstat-num');

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el     = entry.target;
        const target = parseInt(el.getAttribute('data-target'));
        gsap.to(el, {
          innerHTML: target,
          duration: 2.2,
          snap: { innerHTML: 1 },
          ease: 'power2.out'
        });
        counterObserver.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  hstatNums.forEach(el => counterObserver.observe(el));


  /* ── MAGNETIC BUTTONS ──────────────────── */
  document.querySelectorAll('.mag-btn').forEach(btn => {
    btn.addEventListener('mousemove', e => {
      const rect  = btn.getBoundingClientRect();
      const cx    = rect.left + rect.width  / 2;
      const cy    = rect.top  + rect.height / 2;
      const dx    = (e.clientX - cx) * 0.25;
      const dy    = (e.clientY - cy) * 0.25;
      gsap.to(btn, { x: dx, y: dy, duration: 0.4, ease: 'power2.out' });
    });
    btn.addEventListener('mouseleave', () => {
      gsap.to(btn, { x: 0, y: 0, duration: 0.5, ease: 'elastic.out(1, 0.5)' });
    });
  });


  /* ── SMOOTH PARALLAX HERO BG ───────────── */
  const heroBg = document.querySelector('.hero-bg-img');
  window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    if (scrolled < window.innerHeight) {
      heroBg.style.transform = `translateY(${scrolled * 0.35}px)`;
    }
  });


  /* ── SERVICE CARDS 3D TILT ─────────────── */
  document.querySelectorAll('.svc-card, .why-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const x    = ((e.clientX - rect.left) / rect.width  - 0.5) * 10;
      const y    = ((e.clientY - rect.top)  / rect.height - 0.5) * -10;
      gsap.to(card, { rotateX: y, rotateY: x, duration: 0.3, ease: 'power2.out', transformPerspective: 800 });
    });
    card.addEventListener('mouseleave', () => {
      gsap.to(card, { rotateX: 0, rotateY: 0, duration: 0.5, ease: 'power3.out' });
    });
  });


  /* ── SCROLL-PINNED SECTION TITLE ───────── */
  ScrollTrigger.create({
    trigger: '.services',
    start: 'top 80%',
    onEnter: () => {
      gsap.from('.services .section-header', { opacity: 0, y: 30, duration: 0.8, ease: 'power3.out' });
    },
    once: true
  });

  ScrollTrigger.create({
    trigger: '.projects',
    start: 'top 80%',
    onEnter: () => {
      gsap.from('.projects-header', { opacity: 0, y: 30, duration: 0.8, ease: 'power3.out' });
    },
    once: true
  });


  /* ── IMAGE SLIDER ─────────────────────── */
  const track     = document.getElementById('sliderTrack');
  const slides    = track ? Array.from(track.querySelectorAll('.slide')) : [];
  const dotsWrap  = document.getElementById('sliderDots');
  const btnPrev   = document.getElementById('sliderPrev');
  const btnNext   = document.getElementById('sliderNext');

  if (track && slides.length) {
    const isMobile   = () => window.innerWidth <= 768;
    const visCount   = () => isMobile() ? 1 : 3;
    let current      = 0;
    let autoTimer    = null;

    // Build dots
    slides.forEach((_, i) => {
      const d = document.createElement('div');
      d.className = 'slider-dot' + (i === 0 ? ' active' : '');
      d.addEventListener('click', () => goTo(i));
      dotsWrap.appendChild(d);
    });
    const dots = Array.from(dotsWrap.querySelectorAll('.slider-dot'));

    function getSlideWidth() {
      const gap   = 20;
      const total = track.parentElement.offsetWidth - (window.innerWidth > 768 ? 0 : 0);
      return (total - gap * (visCount() - 1)) / visCount() + gap;
    }

    function goTo(idx) {
      const max = slides.length - visCount();
      current = Math.max(0, Math.min(idx, max));
      track.style.transform = `translateX(-${current * getSlideWidth()}px)`;
      dots.forEach((d, i) => d.classList.toggle('active', i === current));
    }

    function next() { goTo(current + 1 >= slides.length - visCount() + 1 ? 0 : current + 1); }
    function prev() { goTo(current - 1 < 0 ? slides.length - visCount() : current - 1); }

    btnNext.addEventListener('click', () => { next(); resetAuto(); });
    btnPrev.addEventListener('click', () => { prev(); resetAuto(); });

    function startAuto() { autoTimer = setInterval(next, 3500); }
    function resetAuto() { clearInterval(autoTimer); startAuto(); }

    // Touch / swipe support
    let touchStartX = 0;
    track.addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; }, { passive: true });
    track.addEventListener('touchend', e => {
      const dx = e.changedTouches[0].clientX - touchStartX;
      if (Math.abs(dx) > 50) { dx < 0 ? next() : prev(); resetAuto(); }
    });

    window.addEventListener('resize', () => goTo(current));
    startAuto();

    // Modal logic for gallery slides
    const modal = document.getElementById('imageModal');
    const modalImg = document.getElementById('modalImg');
    const closeModal = document.querySelector('.close-modal');

    slides.forEach(slide => {
      slide.addEventListener('click', () => {
        const img = slide.querySelector('img');
        if(img && modal) {
          modalImg.src = img.src;
          modal.classList.add('open');
          clearInterval(autoTimer); // Pause slider
        }
      });
    });

    const closeMod = () => {
      modal.classList.remove('open');
      resetAuto(); // Resume slider
    };

    if(closeModal) closeModal.addEventListener('click', closeMod);
    if(modal) modal.addEventListener('click', (e) => {
      if(e.target === modal) closeMod();
    });
  }

  /* ── SMOOTH SCROLL ─────────────────────── */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      const offset = header.offsetHeight + 20;
      const top    = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });

}); // end DOMContentLoaded
