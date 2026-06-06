/* ============================================================
   TEN & SEN — script.js  |  Upgraded v2.0
   Changes from v1:
   - Hamburger mobile nav (open / close / ESC / overlay click)
   - Unified scroll-reveal observer covering .reveal, .reveal-stagger, .slide-up
   - Typewriter preserved and untouched (was working correctly)
   - Reservation form: proper field IDs, success state swap
   - Menu tabs: same logic, cleaned up
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ─────────────────────────────────────────────
     1. HEADER — scroll class
  ───────────────────────────────────────────── */
  const header = document.getElementById('header');

  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 50);
  }, { passive: true });


  /* ─────────────────────────────────────────────
     2. HAMBURGER MOBILE NAV
  ───────────────────────────────────────────── */
  const hamburger  = document.getElementById('hamburger');
  const mobileNav  = document.getElementById('mobileNav');

  function openMobileNav() {
    hamburger.classList.add('open');
    mobileNav.classList.add('open');
    hamburger.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden'; // prevent background scroll
  }

  function closeMobileNav() {
    hamburger.classList.remove('open');
    mobileNav.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  hamburger.addEventListener('click', () => {
    const isOpen = hamburger.classList.contains('open');
    isOpen ? closeMobileNav() : openMobileNav();
  });

  // Close on ESC key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeMobileNav();
  });

  // Close when clicking outside the nav (on the dark overlay)
  mobileNav.addEventListener('click', (e) => {
    if (e.target === mobileNav) closeMobileNav();
  });

  // Expose closeMobileNav globally so inline onclick on <a> tags works
  window.closeMobileNav = closeMobileNav;


  /* ─────────────────────────────────────────────
     3. MENU TABS
  ───────────────────────────────────────────── */
  const tabBtns      = document.querySelectorAll('.tab-btn');
  const menuContents = document.querySelectorAll('.menu-content');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      tabBtns.forEach(b => b.classList.remove('active'));
      menuContents.forEach(c => c.classList.remove('active'));
      btn.classList.add('active');
      const target = document.getElementById(btn.getAttribute('data-target'));
      if (target) target.classList.add('active');
    });
  });


  /* ─────────────────────────────────────────────
     4. RESERVATION FORM
  ───────────────────────────────────────────── */
  const reserveBtn  = document.getElementById('reserveBtn');
  const resForm     = document.getElementById('reservationForm');

  if (reserveBtn && resForm) {
    reserveBtn.addEventListener('click', (e) => {
      e.preventDefault();

      const required = resForm.querySelectorAll('[required]');
      let valid = true;

      required.forEach(field => {
        if (!field.value.trim()) {
          valid = false;
          // Visual shake feedback on invalid fields
          field.style.borderColor = '#D84315';
          setTimeout(() => { field.style.borderColor = ''; }, 2000);
        }
      });

      if (!valid) {
        // Shake the button instead of an alert
        reserveBtn.style.animation = 'shake 0.4s ease';
        setTimeout(() => { reserveBtn.style.animation = ''; }, 500);
        return;
      }

      // Success state — swap button, then reset
      reserveBtn.textContent  = '✦  Reservation Received';
      reserveBtn.style.background = '#2E7D32';
      reserveBtn.disabled = true;

      setTimeout(() => {
        reserveBtn.textContent  = 'Confirm Reservation';
        reserveBtn.style.background = '';
        reserveBtn.disabled = false;

        // Clear fields
        resForm.querySelectorAll('input').forEach(i => { i.value = ''; });
        resForm.querySelectorAll('select').forEach(s => { s.selectedIndex = 0; });
      }, 4000);
    });
  }


  /* ─────────────────────────────────────────────
     5. UNIFIED SCROLL-REVEAL OBSERVER
     Handles: .reveal, .reveal-stagger, .slide-up
  ───────────────────────────────────────────── */
  const revealTargets = document.querySelectorAll('.reveal, .reveal-stagger, .slide-up');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target); // fire once
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
  });

  revealTargets.forEach(el => revealObserver.observe(el));



});


/* ─────────────────────────────────────────────
   7. SHAKE KEYFRAME — injected so it doesn't
   need a separate CSS rule
───────────────────────────────────────────── */
const shakeStyle = document.createElement('style');
shakeStyle.textContent = `
  @keyframes shake {
    0%, 100% { transform: translateX(0); }
    20%  { transform: translateX(-6px); }
    40%  { transform: translateX(6px); }
    60%  { transform: translateX(-4px); }
    80%  { transform: translateX(4px); }
  }
`;
document.head.appendChild(shakeStyle);