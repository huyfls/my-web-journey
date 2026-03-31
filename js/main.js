/**
 * MY WEB JOURNEY — main.js (v2 — Enhanced with Three.js + 3D Tilt)
 * Author: Lê Thành Huy
 *
 * Features:
 *  1. Three.js 3D Floating Geometry in Hero
 *  2. Typing Effect (Hero)
 *  3. Scroll Header Effect
 *  4. IntersectionObserver Scroll Reveal
 *  5. Skill Bars Animation (IntersectionObserver)
 *  6. Modal Popup (Focus Trap + Keyboard)
 *  7. 3D Tilt Effect on Project Cards
 *  8. Mobile Hamburger Menu
 *  9. Active Nav Link Tracking
 * 10. Scroll-to-top Button
 */

document.addEventListener('DOMContentLoaded', () => {

  /* ============================================================
     1. THREE.JS — FLOATING 3D GEOMETRIC OBJECTS IN HERO
  ============================================================ */
  (function initThree() {
    const canvas = document.getElementById('three-canvas');
    if (!canvas || typeof THREE === 'undefined') return;

    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x000000, 0); // Transparent background

    const scene  = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(50, window.innerWidth / window.innerHeight, 0.1, 100);
    camera.position.z = 6;

    // Materials — Wireframe dark theme
    const matWire   = new THREE.MeshBasicMaterial({ color: 0xe8ff45, wireframe: true, transparent: true, opacity: 0.25 });
    const matSolid  = new THREE.MeshBasicMaterial({ color: 0xff6b35, wireframe: true, transparent: true, opacity: 0.18 });
    const matBlue   = new THREE.MeshBasicMaterial({ color: 0x60a5fa, wireframe: true, transparent: true, opacity: 0.15 });
    const matWhite  = new THREE.MeshBasicMaterial({ color: 0xffffff, wireframe: true, transparent: true, opacity: 0.08 });

    // Helper to create mesh
    function make(geo, mat, x, y, z, rx, ry) {
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(x, y, z);
      mesh.rotation.set(rx, ry, 0);
      scene.add(mesh);
      return mesh;
    }

    // 3D Objects: various geometries for visual variety
    const objects = [
      make(new THREE.IcosahedronGeometry(0.8, 0),  matWire,  2.8,  1.0, -1,  0.3, 0.5),
      make(new THREE.OctahedronGeometry(0.6, 0),   matSolid, -2.5, -1.0, -2, 0.2, 0.3),
      make(new THREE.TorusGeometry(0.55, 0.2, 8, 20), matBlue,  1.5, -1.8, -1, 0.4, 0.2),
      make(new THREE.BoxGeometry(0.8, 0.8, 0.8),   matWhite, -1.8,  1.5, -2, 0.5, 0.7),
      make(new THREE.TetrahedronGeometry(0.6, 0),  matWire,  3.8, -0.5, -3, 0.1, 0.6),
      make(new THREE.TorusKnotGeometry(0.35, 0.12, 60, 8), matSolid, -3.5, 0.5, -3, 0.3, 0.1),
      make(new THREE.SphereGeometry(0.45, 8, 8),   matBlue, -0.5, -2.5, -2, 0,   0),
      make(new THREE.DodecahedronGeometry(0.5, 0), matWire,  0.5,  2.5, -3, 0.8, 0.3),
    ];

    // Floating speeds for each object (random slight rotations)
    const speeds = objects.map(() => ({
      rx: (Math.random() - 0.5) * 0.006,
      ry: (Math.random() - 0.5) * 0.008,
      floatAmp: Math.random() * 0.04 + 0.01,
      floatFreq: Math.random() * 0.5 + 0.3,
      floatPhase: Math.random() * Math.PI * 2,
    }));

    // Mouse parallax tracking
    let mouse = { x: 0, y: 0 };
    window.addEventListener('mousemove', (e) => {
      mouse.x = (e.clientX / window.innerWidth  - 0.5) * 1.5;
      mouse.y = (e.clientY / window.innerHeight - 0.5) * 1.0;
    });

    let time = 0;
    function animate() {
      requestAnimationFrame(animate);
      time += 0.01;

      // Rotate and float each object
      objects.forEach((obj, i) => {
        const s = speeds[i];
        obj.rotation.x += s.rx;
        obj.rotation.y += s.ry;
        // Smooth floating up-down
        obj.position.y += Math.sin(time * s.floatFreq + s.floatPhase) * s.floatAmp * 0.05;
      });

      // Camera follows mouse slightly (parallax)
      camera.position.x += (mouse.x * 0.4 - camera.position.x) * 0.04;
      camera.position.y += (-mouse.y * 0.3 - camera.position.y) * 0.04;
      camera.lookAt(scene.position);

      renderer.render(scene, camera);
    }

    animate();

    // Resize handler
    window.addEventListener('resize', () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
  })();


  /* ============================================================
     2. TYPING EFFECT — Hero cycling keywords
  ============================================================ */
  (function initTyping() {
    const typedEl = document.getElementById('typed-text');
    if (!typedEl) return;

    const keywords    = ['Frontend.', 'Backend.', 'Database.', 'DevOps.', 'Đam mê.'];
    let wordIndex     = 0;
    let charIndex     = 0;
    let isDeleting    = false;

    function type() {
      const currentWord = keywords[wordIndex];

      if (!isDeleting) {
        typedEl.textContent = currentWord.substring(0, charIndex + 1);
        charIndex++;
        if (charIndex === currentWord.length) {
          isDeleting = true;
          setTimeout(type, 1800);
          return;
        }
        setTimeout(type, 80);
      } else {
        typedEl.textContent = currentWord.substring(0, charIndex - 1);
        charIndex--;
        if (charIndex === 0) {
          isDeleting = false;
          wordIndex  = (wordIndex + 1) % keywords.length;
          setTimeout(type, 400);
          return;
        }
        setTimeout(type, 40);
      }
    }

    setTimeout(type, 700);
  })();


  /* ============================================================
     3. SCROLL HEADER EFFECT
  ============================================================ */
  const header = document.getElementById('site-header');

  const onScroll = () => {
    if (window.scrollY > 50) header.classList.add('scrolled');
    else header.classList.remove('scrolled');
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();


  /* ============================================================
     4. INTERSECTION OBSERVER — Scroll Reveal
  ============================================================ */
  const revealItems = document.querySelectorAll('.reveal-item, .timeline-item');

  if (revealItems.length > 0) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -60px 0px' }
    );
    revealItems.forEach((el) => revealObserver.observe(el));
  }


  /* ============================================================
     5. SKILL BARS ANIMATION (triggered when section enters view)
  ============================================================ */
  const skillFills = document.querySelectorAll('.skill-bar-fill');

  if (skillFills.length > 0) {
    const barObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const target   = entry.target;
            const width    = target.getAttribute('data-width') || '0';
            target.style.width = width + '%';
            barObserver.unobserve(target);
          }
        });
      },
      { threshold: 0.1 }
    );
    skillFills.forEach((el) => barObserver.observe(el));
  }


  /* ============================================================
     6. MODAL POPUP — Project Cards
  ============================================================ */
  const modalOverlay = document.getElementById('modal-overlay');
  const modalClose   = document.getElementById('modal-close');
  const modalTitle   = document.getElementById('modal-title');
  const modalTag     = document.getElementById('modal-tag');
  const modalDesc    = document.getElementById('modal-desc');
  const modalTech    = document.getElementById('modal-tech');
  const projectCards = document.querySelectorAll('.project-card');

  let previousFocus = null;

  function openModal(card) {
    modalTitle.textContent = card.dataset.title || '';
    modalTag.textContent   = card.dataset.tag   || '';
    modalDesc.textContent  = card.dataset.desc  || '';
    modalTech.textContent  = card.dataset.tech  || '';

    modalOverlay.classList.add('is-active');
    modalOverlay.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    previousFocus = document.activeElement;
    setTimeout(() => modalClose && modalClose.focus(), 100);
  }

  function closeModal() {
    modalOverlay.classList.remove('is-active');
    modalOverlay.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (previousFocus) { previousFocus.focus(); previousFocus = null; }
  }

  projectCards.forEach((card) => {
    card.setAttribute('role', 'button');
    card.setAttribute('tabindex', '0');
    card.addEventListener('click', () => openModal(card));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openModal(card); }
    });
  });

  if (modalClose)   modalClose.addEventListener('click', closeModal);
  if (modalOverlay) modalOverlay.addEventListener('click', (e) => { if (e.target === modalOverlay) closeModal(); });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalOverlay.classList.contains('is-active')) closeModal();
  });

  // Focus Trap
  if (modalOverlay) {
    modalOverlay.addEventListener('keydown', (e) => {
      if (e.key !== 'Tab') return;
      const focusable = modalOverlay.querySelectorAll('button, a, input, textarea, [tabindex]:not([tabindex="-1"])');
      const first = focusable[0];
      const last  = focusable[focusable.length - 1];
      if (e.shiftKey) { if (document.activeElement === first) { e.preventDefault(); last.focus(); } }
      else            { if (document.activeElement === last)  { e.preventDefault(); first.focus(); } }
    });
  }


  /* ============================================================
     7. 3D TILT EFFECT — Project Cards (CSS perspective + JS)
  ============================================================ */
  const tiltCards = document.querySelectorAll('.tilt-card');

  tiltCards.forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect    = card.getBoundingClientRect();
      const x       = e.clientX - rect.left;
      const y       = e.clientY - rect.top;
      const centerX = rect.width  / 2;
      const centerY = rect.height / 2;

      const rotateX = ((y - centerY) / centerY) * -8; // max ±8deg
      const rotateY = ((x - centerX) / centerX) * 10; // max ±10deg

      card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = `perspective(800px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
    });
  });


  /* ============================================================
     8. MOBILE HAMBURGER MENU
  ============================================================ */
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('nav-links');

  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('nav-open');
      hamburger.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.querySelectorAll('.nav-link').forEach((link) => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('nav-open');
        hamburger.setAttribute('aria-expanded', 'false');
      });
    });
  }


  /* ============================================================
     9. ACTIVE NAV LINK (IntersectionObserver per section)
  ============================================================ */
  const sections   = document.querySelectorAll('section[id], header[id]');
  const navAnchors = document.querySelectorAll('.nav-link');

  if (sections.length && navAnchors.length) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            navAnchors.forEach((a) => {
              a.classList.toggle('active', a.getAttribute('href') === `#${id}`);
            });
          }
        });
      },
      { threshold: 0.4 }
    );
    sections.forEach((s) => sectionObserver.observe(s));
  }


  /* ============================================================
     10. SCROLL-TO-TOP BUTTON
  ============================================================ */
  const scrollTopBtn = document.createElement('button');
  scrollTopBtn.className = 'scroll-top-btn';
  scrollTopBtn.innerHTML = '&#8593;';
  scrollTopBtn.setAttribute('aria-label', 'Cuộn lên đầu trang');
  document.body.appendChild(scrollTopBtn);

  scrollTopBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  window.addEventListener('scroll', () => {
    scrollTopBtn.classList.toggle('show', window.scrollY > 400);
  }, { passive: true });


  /* ============================================================
     11. CONTACT FORM — Validation + Success Animation
  ============================================================ */
  const contactForm   = document.getElementById('contact-form');
  const submitBtn     = document.getElementById('form-submit-btn');
  const formSuccess   = document.getElementById('form-success');

  if (contactForm && submitBtn) {
    const fields = {
      name:    document.getElementById('cf-name'),
      email:   document.getElementById('cf-email'),
      message: document.getElementById('cf-message'),
    };

    // Real-time: clear error state on input
    Object.values(fields).forEach((el) => {
      if (el) el.addEventListener('input', () => el.classList.remove('error'));
    });

    function validate() {
      let valid = true;

      if (!fields.name || !fields.name.value.trim()) {
        if (fields.name) fields.name.classList.add('error');
        valid = false;
      }

      if (!fields.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.value)) {
        if (fields.email) fields.email.classList.add('error');
        valid = false;
      }

      if (!fields.message || !fields.message.value.trim()) {
        if (fields.message) fields.message.classList.add('error');
        valid = false;
      }

      return valid;
    }

    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!validate()) return;

      const btnText = submitBtn.querySelector('.btn-text');
      const btnIcon = submitBtn.querySelector('.btn-icon');

      // Loading state
      submitBtn.disabled = true;
      if (btnText) btnText.textContent = 'Đang gửi...';
      if (btnIcon) btnIcon.textContent = '⟳';

      // Simulate async send (replace with real fetch in production)
      setTimeout(() => {
        contactForm.reset();
        submitBtn.disabled = false;
        if (btnText) btnText.textContent = 'Gửi Tin Nhắn';
        if (btnIcon) btnIcon.textContent = '→';

        if (formSuccess) {
          formSuccess.textContent = '✓ Tin nhắn đã được gửi thành công!';
          setTimeout(() => { formSuccess.textContent = ''; }, 5000);
        }
      }, 1200);
    });
  }

});

