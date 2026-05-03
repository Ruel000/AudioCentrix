/* =============================================
   AUDIO CENTRIX – Main JavaScript
   Handles: SPA navigation, gallery, lightbox,
            forms, scroll effects
   ============================================= */

document.addEventListener('DOMContentLoaded', () => {

  /* ── Navbar scroll effect ── */
  const header = document.querySelector('.site-header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  /* ── SPA-style page navigation ── */
  const pages      = document.querySelectorAll('.page');
  const navLinks   = document.querySelectorAll('[data-page]');
  const bodyEl     = document.body;

  function showPage(pageId) {
    // Hide all pages
    pages.forEach(p => p.classList.remove('active'));
    // Show target
    const target = document.getElementById('page-' + pageId);
    if (target) target.classList.add('active');
    // Update nav active states
    navLinks.forEach(link => {
      link.classList.toggle('active', link.dataset.page === pageId);
    });
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'instant' });
    // Update browser URL hash (for bookmarking)
    history.replaceState(null, '', pageId === 'home' ? '.' : '#' + pageId);
    // Close mobile menu
    const mobileCollapse = document.getElementById('mobileNav');
    if (mobileCollapse && mobileCollapse.classList.contains('show')) {
      const bsCollapse = bootstrap.Collapse.getInstance(mobileCollapse);
      if (bsCollapse) bsCollapse.hide();
    }
  }

  // Attach nav click events
  navLinks.forEach(link => {
    link.addEventListener('click', e => {
      e.preventDefault();
      showPage(link.dataset.page);
    });
  });

  // Handle hash on load
  const hash = location.hash.replace('#', '');
  const validPages = ['home','services','about','gallery','contact','booking'];
  if (hash && validPages.includes(hash)) {
    showPage(hash);
  } else {
    showPage('home');
  }

  /* ── Gallery filter ── */
  const filterBtns   = document.querySelectorAll('.filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-item');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const cat = btn.dataset.filter;
      galleryItems.forEach(item => {
        const show = cat === 'All' || item.dataset.category === cat;
        item.style.display = show ? 'block' : 'none';
        if (show) {
          item.style.animation = 'none';
          item.offsetHeight; // reflow
          item.style.animation = 'fadeIn 0.35s ease forwards';
        }
      });
    });
  });

  /* ── Lightbox ── */
  const lightbox      = document.getElementById('lightbox');
  const lightboxImg   = document.getElementById('lightbox-img');
  const lightboxClose = document.getElementById('lightbox-close');

  galleryItems.forEach(item => {
    item.addEventListener('click', () => {
      const src = item.querySelector('img').src;
      lightboxImg.src = src;
      lightbox.classList.remove('d-none');
      document.body.style.overflow = 'hidden';
    });
  });

  function closeLightbox() {
    lightbox.classList.add('d-none');
    document.body.style.overflow = '';
  }

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightbox) {
    lightbox.addEventListener('click', e => {
      if (e.target === lightbox) closeLightbox();
    });
  }
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeLightbox();
  });

  /* ── Contact form ── */
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', e => {
      e.preventDefault();
      showToast("Thank you! We'll get back to you soon.", 'success');
      contactForm.reset();
    });
  }

  /* ── Booking form ── */
  const bookingForm = document.getElementById('booking-form');
  if (bookingForm) {
    bookingForm.addEventListener('submit', e => {
      e.preventDefault();
      showToast("Quote request received! Our team will contact you within 24 hours.", 'success');
      bookingForm.reset();
      // Reset service checkboxes
      document.querySelectorAll('.service-check-card').forEach(c => c.classList.remove('checked'));
      document.querySelectorAll('.service-check-card input[type=checkbox]').forEach(cb => cb.checked = false);
    });
  }

  /* ── Service checkbox cards ── */
  document.querySelectorAll('.service-check-card').forEach(card => {
    const cb = card.querySelector('input[type=checkbox]');
    card.addEventListener('click', e => {
      if (e.target !== cb) cb.checked = !cb.checked;
      card.classList.toggle('checked', cb.checked);
    });
  });

  /* ── Toast notification ── */
  function showToast(message, type = 'success') {
    const toast = document.createElement('div');
    toast.style.cssText = `
      position:fixed; bottom:2rem; right:2rem; z-index:99999;
      background:${type === 'success' ? '#16a34a' : '#dc2626'};
      color:#fff; padding:1rem 1.5rem; border-radius:0.625rem;
      font-family:'DM Sans',sans-serif; font-size:0.95rem;
      max-width:360px; box-shadow:0 8px 24px rgba(0,0,0,0.3);
      animation:slideUp 0.35s ease;
    `;
    toast.textContent = message;
    document.body.appendChild(toast);
    setTimeout(() => {
      toast.style.animation = 'fadeOut 0.35s ease forwards';
      setTimeout(() => toast.remove(), 350);
    }, 4000);
  }

  /* ── Counter animation ── */
  const counters = document.querySelectorAll('.count-up');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !entry.target.dataset.counted) {
        entry.target.dataset.counted = '1';
        const target = entry.target.dataset.target;
        const isPlus  = target.includes('+');
        const isSlash = target.includes('/');
        if (isSlash) { entry.target.textContent = target; return; }
        const num = parseInt(target.replace(/\D/g,''), 10);
        let current = 0;
        const step = Math.ceil(num / 60);
        const timer = setInterval(() => {
          current = Math.min(current + step, num);
          entry.target.textContent = current.toLocaleString() + (isPlus ? '+' : '');
          if (current >= num) clearInterval(timer);
        }, 25);
      }
    });
  }, { threshold: 0.4 });
  counters.forEach(c => observer.observe(c));

});

/* ── CSS Animations ── */
const styleSheet = document.createElement('style');
styleSheet.textContent = `
  @keyframes fadeIn {
    from { opacity: 0; transform: translateY(12px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes slideUp {
    from { opacity: 0; transform: translateY(20px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes fadeOut {
    to { opacity: 0; transform: translateY(10px); }
  }
  .site-header.scrolled {
    box-shadow: 0 4px 30px rgba(0,0,0,0.7);
  }
  .gallery-item { animation: fadeIn 0.35s ease; }
`;
document.head.appendChild(styleSheet);
