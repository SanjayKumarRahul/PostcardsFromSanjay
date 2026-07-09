// ============================================================
// POSTCARDS FROM SANJAY — Main JavaScript
// Particles | Scroll | Gallery | Video modal | Forms | Themes
// ============================================================

document.addEventListener('DOMContentLoaded', () => {

  /* ── 0. THEME SWITCHER ── */
  const THEMES = ['dark', 'light', 'ocean', 'sunset', 'forest'];
  const htmlEl      = document.documentElement;
  const themeBtn    = document.getElementById('theme-btn');
  const themePanel  = document.getElementById('theme-panel');
  const themeOpts   = document.querySelectorAll('.theme-option');

  // Apply a theme: set data-theme, update active state, persist
  function applyTheme(theme) {
    if (!THEMES.includes(theme)) theme = 'dark';
    htmlEl.setAttribute('data-theme', theme);
    localStorage.setItem('pfs-theme', theme);

    // Update active classes
    themeOpts.forEach(opt => {
      opt.classList.toggle('active', opt.dataset.theme === theme);
    });

    // Update button label
    if (themeBtn) themeBtn.setAttribute('aria-label', `Theme: ${theme}`);

    // Update particle canvas opacity to match theme
    const canvas = document.getElementById('particles-canvas');
    if (canvas) {
      const opacityMap = {
        dark: 0.4, light: 0.15, ocean: 0.45, sunset: 0.45, forest: 0.4
      };
      canvas.style.opacity = opacityMap[theme] ?? 0.4;
    }
  }

  // Restore saved theme (or system preference fallback)
  const saved = localStorage.getItem('pfs-theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  applyTheme(saved || (prefersDark ? 'dark' : 'light'));

  // Toggle panel open/close
  themeBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    const isOpen = themePanel.classList.toggle('open');
    themeBtn.setAttribute('aria-expanded', isOpen);
  });

  // Select a theme option
  themeOpts.forEach(opt => {
    opt.addEventListener('click', () => {
      applyTheme(opt.dataset.theme);
      themePanel.classList.remove('open');
      themeBtn.setAttribute('aria-expanded', 'false');
    });
  });

  // Close panel on outside click
  document.addEventListener('click', (e) => {
    if (!themeBtn?.contains(e.target) && !themePanel?.contains(e.target)) {
      themePanel?.classList.remove('open');
      themeBtn?.setAttribute('aria-expanded', 'false');
    }
  });

  // Close panel on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      themePanel?.classList.remove('open');
      themeBtn?.setAttribute('aria-expanded', 'false');
    }
  });

  /* ── 1. NAVBAR: scroll effect + mobile toggle ── */
  const navbar    = document.getElementById('navbar');
  const navToggle = document.querySelector('.nav-toggle');
  const navLinks  = document.querySelector('.nav-links');

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
  }, { passive: true });

  navToggle?.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    const spans = navToggle.querySelectorAll('span');
    if (navLinks.classList.contains('open')) {
      spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
      spans[1].style.opacity = '0';
      spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
    } else {
      spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
    }
  });

  // Close mobile menu on link click
  navLinks?.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      navLinks.classList.remove('open');
      navToggle?.querySelectorAll('span').forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
    });
  });

  /* ── 2. ANIMATED PARTICLE CANVAS ── */
  const canvas = document.getElementById('particles-canvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let particles = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize, { passive: true });

    class Particle {
      constructor() { this.reset(); }
      reset() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 1.8 + 0.3;
        this.speedX = (Math.random() - 0.5) * 0.35;
        this.speedY = (Math.random() - 0.5) * 0.35;
        this.opacity = Math.random() * 0.5 + 0.1;
        const palette = ['245,158,11', '249,115,22', '13,148,136', '240,237,232'];
        this.color = palette[Math.floor(Math.random() * palette.length)];
      }
      update() {
        this.x += this.speedX;
        this.y += this.speedY;
        if (this.x < 0 || this.x > canvas.width || this.y < 0 || this.y > canvas.height) this.reset();
      }
      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${this.color},${this.opacity})`;
        ctx.fill();
      }
    }

    for (let i = 0; i < 90; i++) particles.push(new Particle());

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => { p.update(); p.draw(); });
      requestAnimationFrame(animate);
    };
    animate();
  }

  /* ── 3. SCROLL REVEAL ── */
  const revealEls = document.querySelectorAll('.reveal');
  const revealObs = new IntersectionObserver((entries) => {
    entries.forEach((e, i) => {
      if (e.isIntersecting) {
        setTimeout(() => e.target.classList.add('visible'), i * 60);
        revealObs.unobserve(e.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });

  revealEls.forEach(el => revealObs.observe(el));

  /* ── 4. ANIMATED COUNTERS ── */
  const counters = document.querySelectorAll('[data-count]');
  const countObs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.dataset.count, 10);
        const suffix = el.dataset.suffix || '';
        const duration = 1800;
        const step = target / (duration / 16);
        let current = 0;
        const timer = setInterval(() => {
          current = Math.min(current + step, target);
          el.textContent = Math.floor(current) + suffix;
          if (current >= target) clearInterval(timer);
        }, 16);
        countObs.unobserve(el);
      }
    });
  }, { threshold: 0.5 });
  counters.forEach(c => countObs.observe(c));

  /* ── 5. GALLERY FILTER TABS ── */
  const tabs = document.querySelectorAll('.filter-tab');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const filter = tab.dataset.filter;
      document.querySelectorAll('.gallery-item').forEach(item => {
        if (filter === 'all' || item.dataset.category === filter) {
          item.style.opacity = '1';
          item.style.transform = '';
          item.style.display = '';
        } else {
          item.style.opacity = '0.2';
          item.style.transform = 'scale(0.97)';
        }
      });
    });
  });

  /* ── 6. LIGHTBOX ── */
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxClose = document.getElementById('lightbox-close');

  document.querySelectorAll('.gallery-item[data-src]').forEach(item => {
    item.addEventListener('click', () => {
      const src = item.dataset.src;
      if (lightboxImg && src) {
        lightboxImg.src = src;
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
      }
    });
  });

  const closeLightbox = () => {
    lightbox?.classList.remove('active');
    document.body.style.overflow = '';
  };

  lightboxClose?.addEventListener('click', closeLightbox);
  lightbox?.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });

  /* ── 7. VIDEO MODAL ── */
  const videoModal = document.getElementById('video-modal');
  const modalVideo = document.getElementById('modal-video');
  const modalClose = document.getElementById('modal-close');

  document.querySelectorAll('.video-card[data-src]').forEach(card => {
    card.addEventListener('click', () => {
      const src = card.dataset.src;
      if (modalVideo && src) {
        modalVideo.src = src;
        videoModal.classList.add('active');
        document.body.style.overflow = 'hidden';
        modalVideo.play().catch(() => {});
      }
    });
  });

  const closeModal = () => {
    videoModal?.classList.remove('active');
    if (modalVideo) { modalVideo.pause(); modalVideo.src = ''; }
    document.body.style.overflow = '';
  };

  modalClose?.addEventListener('click', closeModal);
  videoModal?.addEventListener('click', e => { if (e.target === videoModal) closeModal(); });

  /* ── 8. KEYBOARD CLOSE ── */
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') { closeLightbox(); closeModal(); }
  });

  /* ── 9. CONTACT FORM ── */
  const contactForm = document.getElementById('contact-form');
  const formSuccess = document.getElementById('form-success');

  contactForm?.addEventListener('submit', e => {
    e.preventDefault();
    const btn = contactForm.querySelector('.form-submit');
    btn.textContent = 'Sending…';
    btn.disabled = true;

    // Simulate send (replace with your backend/Formspree endpoint)
    setTimeout(() => {
      contactForm.style.display = 'none';
      formSuccess.classList.add('show');
    }, 1200);
  });

  /* ── 10. NEWSLETTER FORM ── */
  document.querySelectorAll('.footer-newsletter').forEach(form => {
    form.addEventListener('submit', e => {
      e.preventDefault();
      const btn = form.querySelector('button');
      const input = form.querySelector('input');
      btn.textContent = '✓ Subscribed!';
      btn.style.background = 'var(--teal)';
      input.value = '';
      setTimeout(() => {
        btn.textContent = 'Subscribe';
        btn.style.background = '';
      }, 3000);
    });
  });

  /* ── 11. SMOOTH HOVER: tilt on cards ── */
  document.querySelectorAll('.tip-card, .video-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width - 0.5) * 6;
      const y = ((e.clientY - rect.top) / rect.height - 0.5) * 6;
      card.style.transform = `translateY(-4px) rotateX(${-y}deg) rotateY(${x}deg)`;
      card.style.transition = 'transform 0.1s ease';
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
      card.style.transition = 'transform 0.35s cubic-bezier(0.4,0,0.2,1)';
    });
  });

  /* ── 12. HERO VIDEO FALLBACK ── */
  const heroVideo = document.getElementById('hero-video');
  if (heroVideo) {
    heroVideo.addEventListener('error', () => {
      heroVideo.style.display = 'none';
      document.querySelector('.hero-video-fallback').style.display = 'block';
    });
  }

});
