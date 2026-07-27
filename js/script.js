document.addEventListener('DOMContentLoaded', () => {

  // ===== HERO SLIDER =====
  const slides = document.querySelectorAll('.slide');
  const dots = document.querySelectorAll('.slider-nav button');
  let currentSlide = 0;
  let slideInterval;

  function goToSlide(index) {
    if (slides.length === 0) return;
    slides.forEach(s => s.classList.remove('active'));
    dots.forEach(d => d.classList.remove('active'));
    if (slides[index]) slides[index].classList.add('active');
    if (dots[index]) dots[index].classList.add('active');
    currentSlide = index;
  }

  function nextSlide() { goToSlide((currentSlide + 1) % slides.length); }
  function prevSlide() { goToSlide((currentSlide - 1 + slides.length) % slides.length); }

  const nextBtn = document.getElementById('nextSlide');
  const prevBtn = document.getElementById('prevSlide');
  if (nextBtn && prevBtn) {
    nextBtn.addEventListener('click', () => { clearInterval(slideInterval); nextSlide(); startAutoplay(); });
    prevBtn.addEventListener('click', () => { clearInterval(slideInterval); prevSlide(); startAutoplay(); });
  }
  dots.forEach(dot => {
    dot.addEventListener('click', () => {
      clearInterval(slideInterval);
      goToSlide(parseInt(dot.dataset.slide));
      startAutoplay();
    });
  });

  function startAutoplay() {
    if (slides.length === 0) return;
    slideInterval = setInterval(nextSlide, 5000);
  }
  startAutoplay();

  // ===== MOBILE MENU =====
  const toggle = document.querySelector('.mobile-toggle');
  const nav = document.querySelector('nav');
  const overlay = document.querySelector('.mobile-overlay');
  const hasSubmenu = document.querySelectorAll('.has-submenu > a');

  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      nav.classList.toggle('open');
      if (overlay) overlay.classList.toggle('active');
    });
  }

  const navClose = document.querySelector('.nav-close');
  if (navClose && nav) {
    navClose.addEventListener('click', () => {
      nav.classList.remove('open');
      if (overlay) overlay.classList.remove('active');
    });
  }

  if (overlay) {
    overlay.addEventListener('click', () => {
      nav.classList.remove('open');
      overlay.classList.remove('active');
    });
  }

  hasSubmenu.forEach(link => {
    link.addEventListener('click', (e) => {
      if (window.innerWidth <= 768) {
        e.preventDefault();
        link.parentElement.classList.toggle('open');
      }
    });
  });

  // ===== DASHBOARD MOBILE TOGGLE =====
  const dashToggle = document.querySelector('.dash-mobile-toggle');
  const dashSidebar = document.querySelector('.dash-sidebar');
  if (dashToggle && dashSidebar) {
    dashToggle.addEventListener('click', () => {
      dashSidebar.classList.toggle('open');
    });
    const closeBtn = dashSidebar.querySelector('.dash-mobile-close button');
    if (closeBtn) {
      closeBtn.addEventListener('click', () => {
        dashSidebar.classList.remove('open');
      });
    }
    document.addEventListener('click', (e) => {
      if (window.innerWidth <= 768 && dashSidebar.classList.contains('open') && !dashSidebar.contains(e.target) && !dashToggle.contains(e.target)) {
        dashSidebar.classList.remove('open');
      }
    });
  }

  // ===== MODAL =====
  const modalTriggers = document.querySelectorAll('.open-modal');

  function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
      modal.classList.add('active');
      document.body.style.overflow = 'hidden';
    }
  }

  function closeModalFn(modal) {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }

  modalTriggers.forEach(trigger => {
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      const modalId = trigger.dataset.modal;
      openModal(modalId);
    });
  });

  document.querySelectorAll('.modal-overlay').forEach(overlay => {
    const closeBtn = overlay.querySelector('.close-modal');
    closeBtn.addEventListener('click', () => closeModalFn(overlay));
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) closeModalFn(overlay);
    });
  });

  // ===== SCROLL REVEAL =====
  const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -50px 0px' });

  revealElements.forEach(el => revealObserver.observe(el));

  // ===== COUNTER ANIMATION =====
  const counters = document.querySelectorAll('.counter');
  const statItems = document.querySelectorAll('.stat-item');

  function animateCounters() {
    counters.forEach(counter => {
      const target = +counter.dataset.target;
      const isCurrency = target === 750000;
      const isPercent = target === 100;

      const updateCount = () => {
        const current = +counter.innerText.replace(/[^0-9]/g, '');
        const increment = Math.ceil(target / 30);

        if (current < target) {
          let next = Math.min(current + increment, target);
          if (isCurrency) counter.innerText = next.toLocaleString();
          else if (isPercent) counter.innerText = next + '%';
          else counter.innerText = next.toLocaleString();
          setTimeout(updateCount, 50);
        } else {
          if (isCurrency) counter.innerText = target.toLocaleString();
          else if (isPercent) counter.innerText = target + '%';
          else counter.innerText = target.toLocaleString();
        }
      };
      updateCount();
    });
  }

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        statItems.forEach((item, i) => {
          setTimeout(() => item.classList.add('reveal-enter'), i * 150);
        });
        setTimeout(animateCounters, 400);
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  document.querySelectorAll('.stats-section').forEach(el => counterObserver.observe(el));

  // ===== PARALLAX ON SCROLL FOR HERO =====
  const hero = document.getElementById('heroSlider');
  if (hero) {
    window.addEventListener('scroll', () => {
      const scrollY = window.pageYOffset;
      if (scrollY <= window.innerHeight) {
        const offset = scrollY * 0.4;
        hero.querySelectorAll('.slide').forEach(slide => {
          slide.style.backgroundPosition = `center ${-offset}px`;
        });
      }
    }, { passive: true });
  }

  // ===== PARALLAX ON IMAGES WITH .parallax-img =====
  const parImages = document.querySelectorAll('.parallax-img');
  if (parImages.length) {
    window.addEventListener('scroll', () => {
      parImages.forEach(img => {
        const rect = img.getBoundingClientRect();
        const isVisible = rect.top < window.innerHeight && rect.bottom > 0;
        if (isVisible) {
          const speed = 0.15;
          const y = (rect.top - window.innerHeight / 2) * speed;
          img.style.transform = `translateY(${y}px)`;
        }
      });
    }, { passive: true });
  }

  // ===== SECTION HEADING UNDERLINE REVEAL =====
  const headings = document.querySelectorAll('.section-heading');
  const headingObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('reveal-underline');
        headingObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  headings.forEach(h => headingObserver.observe(h));

  // ===== SMOOTH COUNTER FOR 750000 (add $ prefix) =====
  // already handled in animateCounters

  // ===== ADD REVEAL CLASSES TO IMAGES IN SECTIONS =====
  document.querySelectorAll('.why-card').forEach(function(card, i) {
    card.classList.add('reveal');
    card.style.transitionDelay = (i * 0.1) + 's';
  });

  document.querySelectorAll('.brand-logo').forEach(function(logo, i) {
    logo.classList.add('reveal');
    logo.style.transitionDelay = (i * 0.06) + 's';
  });

  document.querySelectorAll('.featured-car-card, .vehicle-card').forEach((card, i) => {
    card.classList.add('reveal');
    card.style.transitionDelay = `${(i % 4) * 0.1}s`;
  });

  document.querySelectorAll('.feature-item').forEach((item, i) => {
    item.classList.add('reveal');
    item.style.transitionDelay = `${i * 0.1}s`;
  });

  document.querySelectorAll('.bottom-widget').forEach((w, i) => {
    w.classList.add('reveal');
    w.style.transitionDelay = `${i * 0.1}s`;
  });

  document.querySelectorAll('.vehicle-card').forEach((card, i) => {
    card.classList.add('reveal');
    card.style.transitionDelay = `${(i % 4) * 0.08}s`;
  });

  // re-observe after adding classes
  document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale').forEach(el => {
    if (!el.classList.contains('active')) {
      revealObserver.observe(el);
    }
  });

  // ===== ICON CIRCLE WRAPPER =====
  // Auto-wrap small icons in top bar with circle spans for hover effect
  document.querySelectorAll('.top-bar-left i, .top-bar-right i').forEach(icon => {
    icon.classList.add('icon-circle', 'icon-circle-sm');
  });

  // ===== FEATURE ITEM ICON PULSE ON VISIBLE =====
  const featureIcons = document.querySelectorAll('.feature-item .icon');
  const iconObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.querySelector('i').classList.add('icon-pulse');
        setTimeout(() => {
          entry.target.querySelector('i').classList.remove('icon-pulse');
        }, 2000);
        iconObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  featureIcons.forEach(icon => iconObserver.observe(icon));

  // ===== FAQ ACCORDION =====
  document.querySelectorAll('.faq-q').forEach(function(q) {
    q.addEventListener('click', function() {
      var item = this.parentElement;
      var isOpen = item.classList.contains('open');
      // close all
      item.parentElement.querySelectorAll('.faq-item').forEach(function(i) { i.classList.remove('open'); });
      if (!isOpen) item.classList.add('open');
    });
  });

  // ===== PORTFOLIO FILTER =====
  document.querySelectorAll('.portfolio-filters button').forEach(function(btn) {
    btn.addEventListener('click', function() {
      var filter = this.dataset.filter;
      document.querySelectorAll('.portfolio-filters button').forEach(function(b) { b.classList.remove('active'); });
      this.classList.add('active');
      document.querySelectorAll('.portfolio-item').forEach(function(item) {
        if (filter === 'all' || item.dataset.category === filter) {
          item.style.display = 'block';
          item.classList.add('reveal-scale');
          setTimeout(function() { item.classList.add('active'); }, 50);
        } else {
          item.style.display = 'none';
          item.classList.remove('active');
        }
      });
    });
  });

  // ===== FLOATING PARTICLES =====
  var particlesContainer = document.getElementById('heroParticles');
  if (particlesContainer) {
    for (var i = 0; i < 20; i++) {
      var p = document.createElement('div');
      p.className = 'hero-particle';
      p.style.left = Math.random() * 100 + '%';
      p.style.animationDuration = (8 + Math.random() * 16) + 's';
      p.style.animationDelay = Math.random() * 6 + 's';
      p.style.width = p.style.height = (2 + Math.random() * 8) + 'px';
      particlesContainer.appendChild(p);
    }
  }

  // ===== CTA SECTION SMOOTH APPEAR =====
  var cta = document.querySelector('.cta-section');
  if (cta) {
    cta.style.opacity = '0';
    cta.style.transform = 'translateY(40px)';
    var ctaObserver = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (entry.isIntersecting) {
          cta.style.transition = 'opacity .8s ease, transform .8s ease';
          cta.style.opacity = '1';
          cta.style.transform = 'translateY(0)';
          ctaObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.2 });
    ctaObserver.observe(cta);
  }

  // ===== CARD STAGGER ENTRANCE =====
  function animateStagger(cards, delay) {
    cards.forEach(function(card, i) {
      card.style.opacity = '0';
      card.style.transform = 'translateY(30px)';
      var cardObserver = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
          if (entry.isIntersecting) {
            setTimeout(function() {
              card.style.transition = 'opacity .6s ease, transform .6s cubic-bezier(.175,.885,.32,1.275)';
              card.style.opacity = '1';
              card.style.transform = 'translateY(0)';
            }, i * delay);
            cardObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.1 });
      cardObserver.observe(card);
    });
  }

  animateStagger(document.querySelectorAll('.featured-car-card'), 150);
  animateStagger(document.querySelectorAll('.vehicle-card'), 100);

  // ===== RE-OBSERVE REVEAL AFTER DYNAMIC CONTENT =====
  setTimeout(function() {
    document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale').forEach(function(el) {
      if (!el.classList.contains('active')) {
        revealObserver.observe(el);
      }
    });
  }, 200);

  // ===== FIXED HEADER SCROLL EFFECT & BODY PADDING =====
  var fixedHeader = document.querySelector('.fixed-header');
  if (fixedHeader) {
    function updateHeaderOnScroll() {
      if (window.scrollY > 10) {
        fixedHeader.classList.add('scrolled');
      } else {
        fixedHeader.classList.remove('scrolled');
      }
    }
    function setBodyPadding() {
      document.body.style.paddingTop = fixedHeader.offsetHeight + 'px';
    }
    setBodyPadding();
    window.addEventListener('scroll', updateHeaderOnScroll, { passive: true });
    window.addEventListener('resize', setBodyPadding);
    updateHeaderOnScroll();
  }

  document.querySelectorAll('.newsletter-form, .footer-newsletter').forEach(function(form) {
    form.addEventListener('submit', function(e) {
      e.preventDefault();
      var input = form.querySelector('input[type="email"]');
      if (!input || !input.value.trim()) {
        alert('fill the details');
      } else {
        window.location.href = '404.html';
      }
    });
  });

  document.querySelector('.contact-form')?.addEventListener('submit', function(e) {
    e.preventDefault();
    var name = this.querySelector('input[type="text"]');
    var email = this.querySelector('input[type="email"]');
    var message = this.querySelector('textarea');
    if (name && email && message && name.value.trim() && email.value.trim() && message.value.trim()) {
      window.location.href = '404.html';
    } else {
      alert('fill the details');
    }
  });

});
