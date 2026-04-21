/* ══════════════════════════════════════════════
   RESILIENTE JOYERÍA — script.js
   ══════════════════════════════════════════════ */

(function () {
  'use strict';

  /* ─── Navbar scroll ──────────────────────── */
  const mainNav = document.getElementById('mainNav');

  function handleNavScroll() {
    if (window.scrollY > 60) {
      mainNav.classList.add('scrolled');
    } else {
      mainNav.classList.remove('scrolled');
    }
  }
  window.addEventListener('scroll', handleNavScroll, { passive: true });
  handleNavScroll();

  /* ─── Scroll animations ──────────────────── */
  const animEls = document.querySelectorAll('[data-anim]');

  function onScroll() {
    const trigger = window.innerHeight * 0.88;
    animEls.forEach(function (el) {
      const delay = parseInt(el.getAttribute('data-delay') || '0', 10);
      if (el.getBoundingClientRect().top < trigger) {
        setTimeout(function () {
          el.classList.add('visible');
        }, delay);
      }
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // run once on load

  /* ─── Smooth active nav link ─────────────── */
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.navbar-custom .nav-link');

  function highlightNav() {
    var scrollY = window.scrollY + 100;
    sections.forEach(function (section) {
      var top = section.offsetTop;
      var height = section.offsetHeight;
      var id = section.getAttribute('id');
      if (scrollY >= top && scrollY < top + height) {
        navLinks.forEach(function (link) {
          link.classList.remove('active-nav');
          if (link.getAttribute('href') === '#' + id) {
            link.classList.add('active-nav');
          }
        });
      }
    });
  }
  window.addEventListener('scroll', highlightNav, { passive: true });

  /* ─── Product filter ─────────────────────── */
  var filterBtns = document.querySelectorAll('.filter-btn');
  var productItems = document.querySelectorAll('.product-item');

  filterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      // toggle active state
      filterBtns.forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');

      var filter = btn.getAttribute('data-filter');

      productItems.forEach(function (item) {
        if (filter === 'all' || item.getAttribute('data-category') === filter) {
          item.classList.remove('hidden');
          // re-trigger fade animation
          item.querySelector('[data-anim]') && item.querySelector('[data-anim]').classList.remove('visible');
          setTimeout(function () {
            item.querySelector('[data-anim]') && item.querySelector('[data-anim]').classList.add('visible');
          }, 50);
        } else {
          item.classList.add('hidden');
        }
      });
    });
  });

  /* ─── Cart ───────────────────────────────── */
  var cartCount = 0;
  var cartCountEl = document.querySelector('.cart-count');
  var cartToast = document.getElementById('cartToast');
  var cartToastMsg = document.getElementById('cartToastMsg');
  var toastTimer = null;

  window.addToCart = function (btn) {
    var name = btn.getAttribute('data-name');
    cartCount++;
    if (cartCountEl) cartCountEl.textContent = cartCount;

    // Show toast
    if (cartToastMsg) cartToastMsg.textContent = '"' + name + '" agregado';
    if (cartToast) {
      cartToast.classList.add('show');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(function () {
        cartToast.classList.remove('show');
      }, 3000);
    }

    // Animate cart icon
    if (cartCountEl) {
      cartCountEl.style.transform = 'scale(1.5)';
      setTimeout(function () {
        cartCountEl.style.transform = 'scale(1)';
        cartCountEl.style.transition = 'transform .3s';
      }, 200);
    }
  };

  /* ─── Wishlist toggle ────────────────────── */
  document.querySelectorAll('.btn-wishlist').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var icon = btn.querySelector('i');
      if (icon.classList.contains('far')) {
        icon.classList.remove('far');
        icon.classList.add('fas');
        btn.style.background = 'rgba(204,161,54,.35)';
        btn.style.borderColor = '#CCA136';
      } else {
        icon.classList.remove('fas');
        icon.classList.add('far');
        btn.style.background = '';
        btn.style.borderColor = '';
      }
    });
  });

  /* ─── Contact form ───────────────────────── */
  window.submitForm = function (e) {
    e.preventDefault();
    var btn = e.target.querySelector('button[type="submit"]');
    var original = btn.textContent;
    btn.textContent = 'Enviando…';
    btn.disabled = true;
    setTimeout(function () {
      btn.textContent = '✓ Mensaje enviado';
      btn.style.background = '#A07251';
      setTimeout(function () {
        btn.textContent = original;
        btn.style.background = '';
        btn.disabled = false;
        e.target.reset();
      }, 3000);
    }, 1200);
  };

  /* ─── Newsletter ─────────────────────────── */
  document.querySelector('.newsletter-btn') && document.querySelector('.newsletter-btn').addEventListener('click', function () {
    var input = document.querySelector('.newsletter-input');
    if (input && input.value.includes('@')) {
      input.value = '¡Suscrito! Gracias 🎉';
      input.style.color = '#CCA136';
      setTimeout(function () {
        input.value = '';
        input.style.color = '';
      }, 3000);
    } else if (input) {
      input.style.borderColor = '#c0392b';
      input.placeholder = 'Ingresa un correo válido';
      setTimeout(function () {
        input.style.borderColor = '';
        input.placeholder = 'tu@correo.com';
      }, 2000);
    }
  });

  /* ─── Navbar mobile close on link click ──── */
  document.querySelectorAll('.navbar-nav .nav-link').forEach(function (link) {
    link.addEventListener('click', function () {
      var navCollapse = document.getElementById('navbarNav');
      if (navCollapse && navCollapse.classList.contains('show')) {
        $(navCollapse).collapse('hide');
      }
    });
  });

})();
