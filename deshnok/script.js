/* ==============================
   DESHNOK SPICES — SCRIPT.JS
   ============================== */

document.addEventListener('DOMContentLoaded', () => {

  AOS.init({ duration: 900, easing: 'ease-out-cubic', once: true, offset: 50 });

  // Nav scroll
  const nav = document.querySelector('nav');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) nav?.classList.add('scrolled');
    else nav?.classList.remove('scrolled');
  }, { passive: true });

  // Active nav
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(a => {
    if (a.getAttribute('href') === currentPage || (currentPage === '' && a.getAttribute('href') === 'index.html')) {
      a.classList.add('active');
    }
  });

  // Hamburger
  const hamburger = document.querySelector('.nav-hamburger');
  const navLinks = document.querySelector('.nav-links');
  hamburger?.addEventListener('click', () => {
    navLinks?.classList.toggle('open');
    const spans = hamburger.querySelectorAll('span');
    if (navLinks?.classList.contains('open')) {
      spans[0].style.transform = 'translateY(6px) rotate(45deg)';
      spans[1].style.opacity = '0';
      spans[2].style.transform = 'translateY(-6px) rotate(-45deg)';
    } else {
      spans[0].style.transform = '';
      spans[1].style.opacity = '';
      spans[2].style.transform = '';
    }
  });
  navLinks?.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      navLinks.classList.remove('open');
      const spans = hamburger?.querySelectorAll('span');
      if (spans) { spans[0].style.transform = ''; spans[1].style.opacity = ''; spans[2].style.transform = ''; }
    });
  });

  // Hero
  const hero = document.querySelector('.hero');
  if (hero) setTimeout(() => hero.classList.add('loaded'), 100);

  // Counter animation
  const counters = document.querySelectorAll('.counter-num');
  const counterObs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseFloat(el.dataset.target);
      const suffix = el.dataset.suffix || '';
      const start = performance.now();
      const animate = (now) => {
        const p = Math.min((now - start) / 1800, 1);
        const ease = 1 - Math.pow(1 - p, 3);
        el.textContent = (target % 1 === 0 ? Math.floor(ease * target) : (ease * target).toFixed(1)) + suffix;
        if (p < 1) requestAnimationFrame(animate);
      };
      requestAnimationFrame(animate);
      counterObs.unobserve(el);
    });
  }, { threshold: 0.5 });
  counters.forEach(el => counterObs.observe(el));

  // Card 3D tilt
  document.querySelectorAll('.product-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `perspective(900px) rotateY(${x * 7}deg) rotateX(${-y * 5}deg) translateY(-8px) scale(1.01)`;
    });
    card.addEventListener('mouseleave', () => { card.style.transform = ''; });
  });

  // Smooth section reveal lines
  const lineEls = document.querySelectorAll('.reveal-line');
  const lineObs = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('line-visible'), i * 120);
        lineObs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });
  lineEls.forEach(el => lineObs.observe(el));

  // Map
  if (document.getElementById('global-map') && typeof L !== 'undefined') initMap();

  // Contact form
  const contactForm = document.getElementById('contact-form');
  contactForm?.addEventListener('submit', e => {
    e.preventDefault();
    const btn = contactForm.querySelector('[type=submit]');
    btn.textContent = 'Message Sent ✓';
    btn.style.background = '#2a6a3a';
    setTimeout(() => {
      btn.textContent = 'Send Message';
      btn.style.background = '';
      contactForm.reset();
    }, 3000);
  });
});

function initMap() {
  const map = L.map('global-map', { center: [28, 20], zoom: 2, zoomControl: true, scrollWheelZoom: false });

  // Ultra dark CartoDB Dark Matter tiles
  L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
    attribution: '&copy; OpenStreetMap &copy; CARTO',
    subdomains: 'abcd',
    maxZoom: 19,
  }).addTo(map);

  const mkIcon = () => L.divIcon({
    className: '',
    html: `<div style="position:relative;display:flex;flex-direction:column;align-items:center;">
      <div style="position:absolute;top:-8px;left:-8px;width:30px;height:30px;border-radius:50%;background:rgba(200,100,26,0.2);animation:mpulse 2.5s ease-out infinite;"></div>
      <div style="position:absolute;top:-15px;left:-15px;width:44px;height:44px;border-radius:50%;background:rgba(200,100,26,0.08);animation:mpulse 2.5s ease-out infinite 0.5s;"></div>
      <div style="width:14px;height:14px;background:#c8641a;border-radius:50%;border:2.5px solid #f5ede0;box-shadow:0 0 18px rgba(200,100,26,1),0 0 36px rgba(200,100,26,0.5);position:relative;z-index:2;"></div>
      <div style="width:1px;height:18px;background:linear-gradient(to bottom,#c8641a,transparent);"></div>
    </div>`,
    iconSize: [20, 38], iconAnchor: [10, 38], popupAnchor: [0, -42],
  });

  const locs = [
    { lat: 25.2048, lng: 55.2708, city: 'Dubai', country: 'UAE', flag: '🇦🇪', note: 'Primary Gulf Hub' },
    { lat: 37.0902, lng: -95.7129, city: 'United States', country: 'USA', flag: '🇺🇸', note: 'North America Market' },
    { lat: 28.3949, lng: 84.1240, city: 'Kathmandu', country: 'Nepal', flag: '🇳🇵', note: 'South Asia Partner' },
    { lat: 56.1304, lng: -106.3468, city: 'Canada', country: 'Canada', flag: '🇨🇦', note: 'North America Market' },
    { lat: 28.6139, lng: 77.2090, city: 'Delhi', country: 'India', flag: '🇮🇳', note: 'Origin & HQ' },
  ];

  locs.forEach(loc => {
    const m = L.marker([loc.lat, loc.lng], { icon: mkIcon() }).addTo(map);
    m.bindPopup(`<div style="padding:4px 2px;min-width:170px;">
      <div style="display:flex;align-items:center;gap:10px;margin-bottom:6px;">
        <span style="font-size:1.5rem;">${loc.flag}</span>
        <div><div class="popup-title">${loc.city}</div><div class="popup-sub">${loc.country}</div></div>
      </div>
      <div style="font-size:0.72rem;color:#8a7055;padding-top:6px;border-top:1px solid #2e2418;">${loc.note}</div>
    </div>`, { maxWidth: 240, className: 'custom-popup' });
  });

  const s = document.createElement('style');
  s.textContent = '@keyframes mpulse{0%{transform:scale(1);opacity:0.9}100%{transform:scale(2.8);opacity:0}}';
  document.head.appendChild(s);
}
