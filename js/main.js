/* ============================================================
   HACKERFORHIRE — Main JS
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ── Navbar scroll effect ── */
  const nav = document.getElementById('mainNav');
  if (nav) {
    window.addEventListener('scroll', () => {
      nav.classList.toggle('scrolled', window.scrollY > 40);
    }, { passive: true });
  }

  /* ── Active nav link on scroll ── */
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link[href^="#"]');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        navLinks.forEach(l => {
          l.classList.toggle('active', l.getAttribute('href') === '#' + e.target.id);
        });
      }
    });
  }, { rootMargin: '-40% 0px -55% 0px' });
  sections.forEach(s => observer.observe(s));

  /* ── Counter animation ── */
  const counters = document.querySelectorAll('.counter');
  const counterObs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const el = e.target;
        const target = +el.dataset.target;
        const duration = 1800;
        const step = target / (duration / 16);
        let current = 0;
        const timer = setInterval(() => {
          current += step;
          if (current >= target) { current = target; clearInterval(timer); }
          el.textContent = Math.floor(current).toLocaleString();
        }, 16);
        counterObs.unobserve(el);
      }
    });
  }, { threshold: .5 });
  counters.forEach(c => counterObs.observe(c));

  /* ── Particles canvas ── */
  const canvas = document.getElementById('particleCanvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let particles = [];
    let W, H;

    const resize = () => {
      W = canvas.width = canvas.offsetWidth;
      H = canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener('resize', resize, { passive: true });

    const rand = (a, b) => Math.random() * (b - a) + a;
    const createParticle = () => ({
      x: rand(0, W), y: rand(0, H),
      vx: rand(-.3, .3), vy: rand(-.5, -.1),
      size: rand(1.5, 4),
      alpha: rand(.2, .7),
      color: Math.random() > .5 ? '255,107,0' : '229,25,42'
    });

    for (let i = 0; i < 50; i++) particles.push(createParticle());

    const animate = () => {
      ctx.clearRect(0, 0, W, H);
      particles.forEach(p => {
        p.x += p.vx; p.y += p.vy;
        p.alpha -= .002;
        if (p.alpha <= 0 || p.y < -10) Object.assign(p, createParticle(), { y: H + 5, alpha: rand(.3,.7) });
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.color},${p.alpha})`;
        ctx.fill();
      });
      requestAnimationFrame(animate);
    };
    animate();
  }

  /* ── Smooth anchor scrolling ── */
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const id = a.getAttribute('href').slice(1);
      const target = document.getElementById(id);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        // Close mobile nav
        const collapse = document.getElementById('navbarMain');
        if (collapse && collapse.classList.contains('show')) {
          bootstrap.Collapse.getInstance(collapse)?.hide();
        }
      }
    });
  });

  /* ── Testimonial slider (simple auto-carousel) ── */
  const tcSlider = document.querySelector('.tc-slider');
  if (tcSlider) {
    let idx = 0;
    const cards = tcSlider.querySelectorAll('.tc-slide');
    const dots = document.querySelectorAll('.tc-dot');
    const show = (i) => {
      idx = (i + cards.length) % cards.length;
      cards.forEach((c, ci) => c.style.display = ci === idx ? 'block' : 'none');
      dots.forEach((d, di) => d.classList.toggle('active', di === idx));
    };
    if (cards.length) {
      show(0);
      setInterval(() => show(idx + 1), 5000);
      dots.forEach((d, di) => d.addEventListener('click', () => show(di)));
    }
  }

  /* ── AOS (scroll animations) ── */
  if (typeof AOS !== 'undefined') {
    AOS.init({ once: true, duration: 700, easing: 'ease-out-cubic', offset: 60 });
  }

});
