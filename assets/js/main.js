/* ================================================
   ACTIVE NAV LINK
   ================================================ */
const currentFile = location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav-links a').forEach(a => {
  if (a.getAttribute('href') === currentFile) a.classList.add('active');
});

/* ================================================
   THEME
   ================================================ */
const body = document.body;
const themeBtn = document.getElementById('themeBtn');
const saved = localStorage.getItem('theme') || 'dark';

function applyTheme(t) {
  body.classList.toggle('light', t === 'light');
  if (themeBtn) themeBtn.innerHTML = t === 'light'
    ? '<i class="fas fa-moon"></i>'
    : '<i class="fas fa-sun"></i>';
}
applyTheme(saved);

themeBtn?.addEventListener('click', () => {
  const next = body.classList.contains('light') ? 'dark' : 'light';
  applyTheme(next);
  localStorage.setItem('theme', next);
});

/* ================================================
   NAVBAR SCROLL
   ================================================ */
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
  navbar?.classList.toggle('scrolled', window.scrollY > 20);
}, { passive: true });
// Init
navbar?.classList.toggle('scrolled', window.scrollY > 20);

/* ================================================
   HAMBURGER
   ================================================ */
const hamburger = document.getElementById('hamburger');
hamburger?.addEventListener('click', () => body.classList.toggle('nav-open'));
document.querySelectorAll('.nav-links a').forEach(a =>
  a.addEventListener('click', () => body.classList.remove('nav-open'))
);

/* ================================================
   CUSTOM CURSOR
   ================================================ */
const dot  = document.querySelector('.cursor-dot');
const ring = document.querySelector('.cursor-ring');

if (dot && ring) {
  let mx = 0, my = 0, rx = 0, ry = 0;
  document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });

  function animCursor() {
    // dot snaps
    dot.style.left = mx + 'px';
    dot.style.top  = my + 'px';
    // ring lags
    rx += (mx - rx) * 0.18;
    ry += (my - ry) * 0.18;
    ring.style.left = rx + 'px';
    ring.style.top  = ry + 'px';
    requestAnimationFrame(animCursor);
  }
  animCursor();

  document.querySelectorAll('a,button,.proj-card,.f-btn,.filter-btn').forEach(el => {
    el.addEventListener('mouseenter', () => body.classList.add('cursor-hover'));
    el.addEventListener('mouseleave', () => body.classList.remove('cursor-hover'));
  });
}

/* ================================================
   PAGE TRANSITIONS
   ================================================ */
const overlay = document.getElementById('page-overlay');

function navigateTo(href) {
  if (!overlay) { location.href = href; return; }
  overlay.classList.remove('slide-out');
  overlay.classList.add('slide-in');
  overlay.addEventListener('animationend', () => {
    location.href = href;
  }, { once: true });
}

// Intercept internal links
document.querySelectorAll('a[href]').forEach(a => {
  const href = a.getAttribute('href');
  if (!href || href.startsWith('#') || href.startsWith('http') ||
      href.startsWith('mailto') || href.startsWith('tel') ||
      a.hasAttribute('download')) return;
  a.addEventListener('click', e => {
    e.preventDefault();
    navigateTo(href);
  });
});

// Exit animation on page load
if (overlay) {
  overlay.classList.add('slide-out');
}

/* ================================================
   SCROLL REVEAL
   ================================================ */
const revEls = document.querySelectorAll('.reveal, .reveal-l');
const revObs = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in');
      revObs.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });
revEls.forEach(el => revObs.observe(el));

/* ================================================
   WORK FILTER
   ================================================ */
document.querySelectorAll('.f-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.f-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    document.querySelectorAll('.work-section').forEach(sec => {
      sec.classList.toggle('active', sec.dataset.section === btn.dataset.filter);
    });
  });
});

/* ================================================
   CONTACT FORM — WhatsApp
   ================================================ */
const form = document.getElementById('contactForm');
form?.addEventListener('submit', e => {
  e.preventDefault();

  const name    = form.querySelector('[name="name"]').value.trim();
  const email   = form.querySelector('[name="email"]').value.trim();
  const message = form.querySelector('[name="message"]').value.trim();

  if (!name || !email || !message) return;

  const text = `مرحباً Abdullah 👋\n\n*الاسم:* ${name}\n*الإيميل:* ${email}\n\n*الرسالة:*\n${message}`;
  const url  = `https://wa.me/962795045553?text=${encodeURIComponent(text)}`;

  const btn = form.querySelector('[type="submit"]');
  btn.innerHTML = '<span>جاري الإرسال...</span>';
  btn.disabled  = true;

  setTimeout(() => {
    window.open(url, '_blank');
    form.reset();
    btn.innerHTML = '<span>تم الإرسال ✓</span>';
    setTimeout(() => {
      btn.innerHTML = '<span>SEND MESSAGE</span><i class="fas fa-arrow-right"></i>';
      btn.disabled  = false;
    }, 3000);
  }, 600);
});
