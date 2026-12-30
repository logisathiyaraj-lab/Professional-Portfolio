gsap.registerPlugin(ScrollTrigger);

document.addEventListener('DOMContentLoaded', () => {
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  const progressBar = document.getElementById('scroll-progress');
  const navbar = document.getElementById('navbar');
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');

  window.addEventListener('scroll', () => {
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    if (progressBar && maxScroll > 0) {
      progressBar.style.width = `${(window.scrollY / maxScroll) * 100}%`;
    }
    if (navbar) navbar.classList.toggle('scrolled', window.scrollY > 24);

    const pos = window.scrollY + 140;
    sections.forEach((sec) => {
      const id = sec.getAttribute('id');
      if (pos >= sec.offsetTop && pos < sec.offsetTop + sec.offsetHeight) {
        navLinks.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === `#${id}`));
      }
    });
  });

  const toggle = document.getElementById('menu-toggle');
  const nav = document.getElementById('nav-links');
  if (toggle && nav) {
    toggle.addEventListener('click', () => nav.classList.toggle('open'));
    nav.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => nav.classList.remove('open')));
  }

  // Role typewriter (looping)
  const roles = ['Frontend Developer', 'Full Stack Developer', 'AI/ML & Software Engineer'];
  const roleEl = document.getElementById('role-typed');
  let startRoleTyping = () => {};

  if (roleEl) {
    let r = 0, c = 0, del = false, started = false;
    const tick = () => {
      const word = roles[r];
      roleEl.textContent = del ? word.slice(0, --c) : word.slice(0, ++c);
      if (!del && c === word.length) { del = true; return setTimeout(tick, 1600); }
      if (del && c === 0) { del = false; r = (r + 1) % roles.length; }
      setTimeout(tick, del ? 45 : 85);
    };
    startRoleTyping = () => {
      if (started) return;
      started = true;
      roleEl.textContent = '';
      tick();
    };
  }

  // Name typewriter (one-time, then starts role typewriter)
  const nameText = "Hi, I'm Logeshwari S";
  const nameEl = document.getElementById('name-typed');
  const nameCaret = document.querySelector('.name-caret');

  if (nameEl) {
    nameEl.textContent = '';
    let idx = 0;

    const typeName = () => {
      nameEl.textContent = nameText.slice(0, ++idx);
      if (idx < nameText.length) {
        setTimeout(typeName, 70);
      } else {
        if (nameCaret) {
          setTimeout(() => {
            nameCaret.style.transition = 'opacity 0.35s ease';
            nameCaret.style.opacity = '0';
          }, 450);
        }
        setTimeout(startRoleTyping, 250);
      }
    };

    setTimeout(typeName, 220);
  } else {
    startRoleTyping();
  }

  // Hero entrance + continuous gentle float
  gsap.from('.hero-copy > *, .profile-stage', {
    y: 26, opacity: 0, duration: 0.78, stagger: 0.09, ease: 'power3.out'
  });

  gsap.to('.profile-stage', {
    y: -10, duration: 3.4, repeat: -1, yoyo: true, ease: 'sine.inOut'
  });

  // Ambient blobs & grid scroll parallax
  gsap.to('.blob-gold', {
    y: 120, x: 40, ease: 'none',
    scrollTrigger: { trigger: 'body', start: 'top top', end: 'bottom bottom', scrub: 1.4 }
  });
  gsap.to('.blob-emerald', {
    y: -140, x: -50, ease: 'none',
    scrollTrigger: { trigger: 'body', start: 'top top', end: 'bottom bottom', scrub: 1.6 }
  });
  gsap.to('.grid-veil', {
    y: 80, ease: 'none',
    scrollTrigger: { trigger: 'body', start: 'top top', end: 'bottom bottom', scrub: 1 }
  });

  // Section headings reveal
  gsap.utils.toArray('.content-section:not(.hero-section)').forEach((sec) => {
    const headerEls = sec.querySelectorAll('.eyebrow, .section-title');
    if (!headerEls.length) return;
    gsap.fromTo(
      headerEls,
      { y: 18, opacity: 0.35 },
      {
        y: 0, opacity: 1, duration: 0.6, stagger: 0.08, ease: 'power2.out',
        clearProps: 'transform',
        scrollTrigger: { trigger: sec, start: 'top 92%', once: true }
      }
    );
  });

  // Stats tiles entrance (static values, no count-up)
  gsap.from('.stat-tile', {
    y: 24, opacity: 0, duration: 0.6, stagger: 0.09, ease: 'power2.out',
    scrollTrigger: { trigger: '.stats-strip', start: 'top 88%', once: true }
  });

  // Timelines scrub fill + items
  [
    { id: '#edu-timeline', fill: '#edu-fill' },
    { id: '#exp-timeline', fill: '#exp-fill' }
  ].forEach(({ id, fill }) => {
    if (!document.querySelector(id)) return;
    gsap.to(fill, {
      height: '100%', ease: 'none',
      scrollTrigger: { trigger: id, start: 'top 78%', end: 'bottom 70%', scrub: true }
    });
    gsap.from(`${id} .timeline-item`, {
      x: 32, opacity: 0, duration: 0.72, stagger: 0.16,
      scrollTrigger: { trigger: id, start: 'top 84%', once: true }
    });
  });

  gsap.from('.skill', {
    y: 28, opacity: 0, duration: 0.68, stagger: 0.12, ease: 'power3.out',
    scrollTrigger: { trigger: '#skills', start: 'top 84%', once: true }
  });

  gsap.from('.project-card', {
    y: 36, opacity: 0, duration: 0.75, stagger: 0.14, ease: 'power3.out',
    scrollTrigger: { trigger: '.projects-grid', start: 'top 84%', once: true }
  });

  gsap.utils.toArray('.cert-grid').forEach((grid) => {
    const cards = grid.querySelectorAll('.cert-card');
    gsap.fromTo(
      cards,
      { y: 18, opacity: 0.35 },
      {
        y: 0, opacity: 1, duration: 0.55, stagger: 0.08, ease: 'power2.out',
        clearProps: 'transform',
        scrollTrigger: { trigger: grid, start: 'top 95%', once: true }
      }
    );
  });

  window.addEventListener('load', () => {
    ScrollTrigger.refresh();
  });

  // Certificate Viewer Modal
  const certModal = document.getElementById('cert-modal');
  const certModalTitle = document.getElementById('cert-modal-title');
  const certModalBody = document.getElementById('cert-modal-body');
  const certModalExternal = document.getElementById('cert-modal-external');
  const certModalClose = document.getElementById('cert-modal-close');
  const certModalBackdrop = document.getElementById('cert-modal-backdrop');

  const closeCertModal = () => {
    if (!certModal) return;
    certModal.classList.remove('open');
    certModal.setAttribute('aria-hidden', 'true');
    if (certModalBody) certModalBody.innerHTML = '';
  };

  document.querySelectorAll('.cert-view-btn').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      const title = btn.dataset.title || 'Certificate Preview';
      const url = btn.dataset.cert || '';
      if (!certModal || !certModalBody) return;

      if (certModalTitle) certModalTitle.textContent = title;
      if (certModalExternal) certModalExternal.href = url || '#';

      const isPdf = url.toLowerCase().endsWith('.pdf');
      certModalBody.innerHTML = isPdf
        ? `<iframe src="${url}" title="${title}"></iframe>`
        : `<img src="${url}" alt="${title}" onerror="this.outerHTML='<p style=\\'color:#9aa4b8;text-align:center;\\'>Certificate file not uploaded yet.<br/>Add your file to <code>${url}</code> or paste a Drive/URL link in <code>data-cert</code>.</p>';" />`;

      certModal.classList.add('open');
      certModal.setAttribute('aria-hidden', 'false');
    });
  });

  if (certModalClose) certModalClose.addEventListener('click', closeCertModal);
  if (certModalBackdrop) certModalBackdrop.addEventListener('click', closeCertModal);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeCertModal();
  });

  // 3D Tilt + Spotlight glow on cards
  document.querySelectorAll('.tilt-card, .skill, .cert-card').forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const r = card.getBoundingClientRect();
      const mx = e.clientX - r.left;
      const my = e.clientY - r.top;
      card.style.setProperty('--mx', `${mx}px`);
      card.style.setProperty('--my', `${my}px`);

      if (card.classList.contains('tilt-card')) {
        const rx = ((my / r.height) - 0.5) * -12;
        const ry = ((mx / r.width) - 0.5) * 12;
        card.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-5px)`;
      }
    });
    card.addEventListener('mouseleave', () => {
      if (card.classList.contains('tilt-card')) {
        card.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0)';
      }
    });
  });

  // Magnetic buttons
  document.querySelectorAll('.btn-solid, .btn-outline, .nav-pill').forEach((btn) => {
    btn.addEventListener('mousemove', (e) => {
      const r = btn.getBoundingClientRect();
      const x = (e.clientX - (r.left + r.width / 2)) * 0.25;
      const y = (e.clientY - (r.top + r.height / 2)) * 0.25;
      btn.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
    });
    btn.addEventListener('mouseleave', () => {
      btn.style.transform = 'translate(0, 0)';
    });
  });

  // Custom Cursor Dot + Ring + Click Ripple
  const dot = document.getElementById('cursor-dot');
  const ring = document.getElementById('cursor-ring');

  if (dot && ring && window.matchMedia('(pointer: fine)').matches) {
    let mouseX = -100, mouseY = -100;
    let ringX = -100, ringY = -100;

    window.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      dot.style.left = `${mouseX}px`;
      dot.style.top = `${mouseY}px`;
    });

    const followRing = () => {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;
      ring.style.left = `${ringX}px`;
      ring.style.top = `${ringY}px`;
      requestAnimationFrame(followRing);
    };
    followRing();

    window.addEventListener('click', (e) => {
      const ripple = document.createElement('span');
      ripple.className = 'click-ripple';
      ripple.style.left = `${e.clientX}px`;
      ripple.style.top = `${e.clientY}px`;
      document.body.appendChild(ripple);
      ripple.addEventListener('animationend', () => ripple.remove());
    });

    document.querySelectorAll('a, button, .project-card, .skill, .cert-card').forEach((el) => {
      el.addEventListener('mouseenter', () => {
        ring.style.width = '54px';
        ring.style.height = '54px';
        ring.style.borderColor = 'rgba(234, 179, 8, 0.92)';
        dot.style.transform = 'translate(-50%, -50%) scale(1.35)';
      });
      el.addEventListener('mouseleave', () => {
        ring.style.width = '34px';
        ring.style.height = '34px';
        ring.style.borderColor = 'rgba(34, 211, 238, 0.65)';
        dot.style.transform = 'translate(-50%, -50%) scale(1)';
      });
    });
  }
});