/* ── Barbearia Prime – script.js ── */

/* 1. Header: adiciona classe "scrolled" quando rola a página */
(function () {
  var header = document.querySelector('header');
  if (!header) return;

  window.addEventListener('scroll', function () {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }, { passive: true });
})();

/* 2. Smooth scroll para âncoras internas (#servicos, #beneficios etc.) */
(function () {
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
})();

/* 3. Animação de entrada nos cards ao fazer scroll (Intersection Observer) */
(function () {
  var elements = document.querySelectorAll(
    '.benefit-card, .service-row, .testimonial-card, .info-row, .photo-card'
  );

  if (!('IntersectionObserver' in window)) {
    elements.forEach(function (el) { el.style.opacity = '1'; });
    return;
  }

  elements.forEach(function (el) {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.45s ease, transform 0.45s ease';
  });

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  elements.forEach(function (el) { observer.observe(el); });
})();

/* 4. Botão flutuante do WhatsApp: pulsa suavemente depois de 4 segundos */
(function () {
  var floatBtn = document.querySelector('.float-wa');
  if (!floatBtn) return;

  setTimeout(function () {
    floatBtn.style.animation = 'waPulse 1.8s ease-in-out 3';
  }, 4000);

  var style = document.createElement('style');
  style.textContent = [
    '@keyframes waPulse {',
    '  0%   { transform: scale(1); box-shadow: 0 4px 20px rgba(37,211,102,0.4); }',
    '  50%  { transform: scale(1.12); box-shadow: 0 6px 28px rgba(37,211,102,0.65); }',
    '  100% { transform: scale(1); box-shadow: 0 4px 20px rgba(37,211,102,0.4); }',
    '}'
  ].join('');
  document.head.appendChild(style);
})();
