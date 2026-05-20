// ========== RESET SCROLL KE ATAS SAAT REFRESH ==========
(function() {
  if (!window.location.hash) {
    history.scrollRestoration = 'manual';
    window.scrollTo({ top: 0, behavior: 'instant' });
  }
})();

// ========== LOADER (STABLE, TIDAK ACak-ACAKAN) ==========
function initLoader() {
  const loader = document.getElementById('loader');
  if (!loader) return;

  let percent = 0;
  const fill = document.querySelector('.boot-progress-fill');
  const percentText = document.querySelector('.boot-percent');
  const statusText = document.getElementById('status-text');
  const terminalBody = document.querySelector('.terminal-body');
  const bootMessages = [
    "> CryoMatrix™ activated",
    "> Nano-bubble generator online",
    "> AI flavor profile loaded",
    "> Temperature sensor calibrated",
    "> All systems nominal"
  ];
  let msgIndex = 0;

  const msgInterval = setInterval(() => {
    if (msgIndex < bootMessages.length && percent < 90 && terminalBody) {
      const newLine = document.createElement('div');
      newLine.className = 'terminal-line';
      newLine.textContent = bootMessages[msgIndex];
      const container = document.querySelector('.boot-progress-container');
      if (container) terminalBody.insertBefore(newLine, container);
      msgIndex++;
    }
  }, 800);

  const interval = setInterval(() => {
    percent += Math.floor(Math.random() * 12) + 3;
    if (percent >= 100) {
      percent = 100;
      clearInterval(interval);
      clearInterval(msgInterval);
      if (statusText) statusText.textContent = "> System ready. Welcome to COKSU.";

      // Gunakan requestAnimationFrame + sedikit delay agar transisi halus
      requestAnimationFrame(() => {
        setTimeout(() => {
          loader.classList.add('hidden');
          // Pastikan scroll ke atas jika tidak ada hash
          if (!window.location.hash) {
            window.scrollTo({ top: 0, behavior: 'instant' });
          }
        }, 300);
      });
    }
    if (fill) fill.style.width = percent + '%';
    if (percentText) percentText.textContent = percent + '%';

    if (percent > 30 && statusText && !statusText.dataset.changed) {
      statusText.textContent = "> Loading core modules...";
      statusText.dataset.changed = true;
    }
    if (percent > 70 && statusText && !statusText.dataset.second) {
      statusText.textContent = "> Finalizing deployment...";
      statusText.dataset.second = true;
    }
  }, 100);
}

// ========== NAVBAR ==========
function initNavbar() {
  const hamburger = document.querySelector('.hamburger');
  const navMenu = document.querySelector('.nav-menu');
  const closeBtn = document.querySelector('.mobile-close');
  const navLinks = document.querySelectorAll('.nav-links a');
  const sections = document.querySelectorAll('section[id]');

  function openMenu() {
    navMenu.classList.add('active');
    hamburger.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }
  function closeMenu() {
    navMenu.classList.remove('active');
    hamburger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  if (hamburger && navMenu) {
    hamburger.addEventListener('click', (e) => {
      e.stopPropagation();
      navMenu.classList.contains('active') ? closeMenu() : openMenu();
    });
  }
  if (closeBtn) closeBtn.addEventListener('click', closeMenu);
  navLinks.forEach(link => link.addEventListener('click', closeMenu));
  document.addEventListener('click', (e) => {
    if (navMenu && navMenu.classList.contains('active') && !navMenu.contains(e.target) && !hamburger.contains(e.target)) closeMenu();
  });

  const observerOptions = { threshold: 0.3 };
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const currentId = entry.target.id;
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${currentId}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }, observerOptions);
  sections.forEach(section => observer.observe(section));
}

// ========== FAQ ==========
function initFAQ() {
  document.querySelectorAll('.faq-item').forEach(item => {
    const q = item.querySelector('.faq-question');
    q.addEventListener('click', () => {
      item.classList.toggle('active');
      q.setAttribute('aria-expanded', item.classList.contains('active'));
    });
  });
}

// ========== REVEAL ON SCROLL (HANYA OPACITY, TIDAK MENGGESER) ==========
function initReveal() {
  const reveals = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
      }
    });
  }, { threshold: 0.2 });
  reveals.forEach(el => observer.observe(el));
}

// ========== SMOOTH SCROLL & PROGRESS BAR ==========
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
  window.addEventListener('scroll', () => {
    const scrolled = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
    const bar = document.querySelector('.scroll-progress');
    if (bar) bar.style.width = scrolled + '%';
  });
}

// ========== CUSTOM CURSOR (DESKTOP ONLY) ==========
function initRobotCursor() {
  if (window.innerWidth < 1024) return;
  const cursor = document.querySelector('.robot-cursor');
  const trail = document.querySelector('.robot-cursor-trail');
  if (!cursor || !trail) return;
  let mouseX = 0, mouseY = 0, cursorX = 0, cursorY = 0, trailX = 0, trailY = 0;
  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });
  function animate() {
    cursorX += (mouseX - cursorX) * 0.2;
    cursorY += (mouseY - cursorY) * 0.2;
    trailX += (mouseX - trailX) * 0.1;
    trailY += (mouseY - trailY) * 0.1;
    cursor.style.transform = `translate3d(${cursorX}px, ${cursorY}px, 0) translate(-50%, -50%)`;
    trail.style.transform = `translate3d(${trailX}px, ${trailY}px, 0) translate(-50%, -50%)`;
    requestAnimationFrame(animate);
  }
  animate();
  const interactive = document.querySelectorAll('a, button, [data-wa]');
  interactive.forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursor.style.transform += ` scale(2)`;
      trail.style.transform += ` scale(1.5)`;
    });
    el.addEventListener('mouseleave', () => {
      cursor.style.transform = cursor.style.transform.replace(' scale(2)', '');
      trail.style.transform = trail.style.transform.replace(' scale(1.5)', '');
    });
  });
}

// ========== ROBOT EFFECTS (BUTTON HOVER) ==========
function initRobotEffects() {
  document.querySelectorAll('.btn-primary, .btn-secondary').forEach(btn => {
    btn.addEventListener('mouseenter', () => btn.style.letterSpacing = '2px');
    btn.addEventListener('mouseleave', () => btn.style.letterSpacing = '1px');
  });
}

// ========== GLITCH EFFECT ==========
function initGlitchEffect() {
  const glitchEl = document.querySelector('.hero-badge');
  if (glitchEl) {
    setInterval(() => {
      if (Math.random() > 0.95) {
        glitchEl.style.transform = `skew(${Math.random() * 2 - 1}deg)`;
        setTimeout(() => glitchEl.style.transform = '', 100);
      }
    }, 3000);
  }
}

// ========== WHATSAPP CTA ==========
function initWA() {
  const waLink = 'https://wa.me/6281234567890?text=Halo%20saya%20ingin%20order%20COKSU';
  document.querySelectorAll('[data-wa]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      window.open(waLink, '_blank');
    });
  });
}

// ========== SCROLL TO TOP ==========
function initScrollToTop() {
  const scrollBtn = document.getElementById('scrollToTopBtn');
  if (scrollBtn) {
    scrollBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
}

// ========== LUCIDE ICONS ==========
function initIcons() {
  if (typeof lucide !== 'undefined' && lucide.createIcons) {
    lucide.createIcons();
  } else {
    setTimeout(initIcons, 200);
  }
}

// ========== MAIN INIT ==========
document.addEventListener('DOMContentLoaded', () => {
  initLoader();
  initNavbar();
  initFAQ();
  initReveal();
  initSmoothScroll();
  initRobotCursor();
  initRobotEffects();
  initGlitchEffect();
  initWA();
  initScrollToTop();
  initIcons();
});