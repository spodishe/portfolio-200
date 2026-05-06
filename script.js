/* ============================================================
   SANJAY KUMAR PODISHETTY — PORTFOLIO
   Main JavaScript
   ============================================================ */

/* ---------- Loader ---------- */
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('loader').classList.add('hidden');
  }, 1400);
});

/* ---------- Particles Canvas ---------- */
(function initParticles() {
  const canvas = document.getElementById('hero-canvas');
  const ctx = canvas.getContext('2d');
  let particles = [];
  let mouse = { x: null, y: null };
  let animId;

  const config = {
    count: 90,
    maxDist: 140,
    speed: 0.45,
    radius: { min: 1, max: 2.5 },
    colors: ['rgba(0,212,255,', 'rgba(139,92,246,', 'rgba(255,120,73,']
  };

  function resize() {
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
  }

  class Particle {
    constructor() { this.init(); }
    init() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.vx = (Math.random() - 0.5) * config.speed;
      this.vy = (Math.random() - 0.5) * config.speed;
      this.r = Math.random() * (config.radius.max - config.radius.min) + config.radius.min;
      this.alpha = Math.random() * 0.5 + 0.2;
      this.color = config.colors[Math.floor(Math.random() * config.colors.length)];
    }
    update() {
      this.x += this.vx;
      this.y += this.vy;
      if (this.x < 0) this.x = canvas.width;
      if (this.x > canvas.width) this.x = 0;
      if (this.y < 0) this.y = canvas.height;
      if (this.y > canvas.height) this.y = 0;

      if (mouse.x !== null) {
        const dx = this.x - mouse.x;
        const dy = this.y - mouse.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 120) {
          const force = (120 - dist) / 120;
          this.x += (dx / dist) * force * 1.8;
          this.y += (dy / dist) * force * 1.8;
        }
      }
    }
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
      ctx.fillStyle = this.color + this.alpha + ')';
      ctx.fill();
    }
  }

  function buildParticles() {
    particles = [];
    for (let i = 0; i < config.count; i++) particles.push(new Particle());
  }

  function drawConnections() {
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < config.maxDist) {
          const alpha = (1 - dist / config.maxDist) * 0.18;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(0,212,255,${alpha})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }
    }
  }

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => { p.update(); p.draw(); });
    drawConnections();
    animId = requestAnimationFrame(animate);
  }

  resize();
  buildParticles();
  animate();

  window.addEventListener('resize', () => {
    cancelAnimationFrame(animId);
    resize();
    buildParticles();
    animate();
  });

  document.getElementById('hero').addEventListener('mousemove', e => {
    const rect = canvas.getBoundingClientRect();
    mouse.x = e.clientX - rect.left;
    mouse.y = e.clientY - rect.top;
  });
  document.getElementById('hero').addEventListener('mouseleave', () => {
    mouse.x = null; mouse.y = null;
  });
})();

/* ---------- Typewriter Effect ---------- */
(function initTypewriter() {
  const el = document.getElementById('typewriter');
  const phrases = [
    'Data Analytics Engineer',
    'RPA Developer',
    'Power BI Expert',
    'DevOps Engineer',
    'Cloud Enthusiast',
    'AI Researcher'
  ];
  let phraseIdx = 0, charIdx = 0, deleting = false;
  const SPEED_TYPE = 80, SPEED_DEL = 45, PAUSE = 1800;

  function tick() {
    const current = phrases[phraseIdx];
    if (!deleting) {
      el.textContent = current.slice(0, ++charIdx);
      if (charIdx === current.length) { deleting = true; setTimeout(tick, PAUSE); return; }
    } else {
      el.textContent = current.slice(0, --charIdx);
      if (charIdx === 0) {
        deleting = false;
        phraseIdx = (phraseIdx + 1) % phrases.length;
        setTimeout(tick, 400); return;
      }
    }
    setTimeout(tick, deleting ? SPEED_DEL : SPEED_TYPE);
  }
  setTimeout(tick, 1800);
})();

/* ---------- Navbar Scroll Behaviour ---------- */
(function initNavbar() {
  const nav = document.getElementById('navbar');
  const bar = document.getElementById('scroll-bar');
  const links = document.querySelectorAll('.nav-link');
  const back = document.getElementById('back-top');
  const sections = document.querySelectorAll('section[id]');

  function onScroll() {
    const scrolled = window.scrollY;
    const total = document.body.scrollHeight - window.innerHeight;
    bar.style.width = (scrolled / total * 100) + '%';
    nav.classList.toggle('scrolled', scrolled > 60);
    back.classList.toggle('visible', scrolled > 500);

    // Active nav highlight
    let current = '';
    sections.forEach(sec => {
      if (scrolled >= sec.offsetTop - 120) current = sec.id;
    });
    links.forEach(l => {
      l.classList.toggle('active', l.getAttribute('href') === '#' + current);
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });

  // Hamburger
  const btn = document.getElementById('hamburger');
  const menu = document.getElementById('nav-menu');
  btn.addEventListener('click', () => {
    menu.classList.toggle('open');
    btn.classList.toggle('active');
  });
  menu.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => { menu.classList.remove('open'); btn.classList.remove('active'); });
  });

  // Back to top
  back.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
})();

/* ---------- Reveal on Scroll ---------- */
(function initReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('visible'), i * 60);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
})();

/* ---------- Animated Counters ---------- */
(function initCounters() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = +el.dataset.target;
      const duration = 2000;
      const start = performance.now();

      function step(now) {
        const progress = Math.min((now - start) / duration, 1);
        const ease = 1 - Math.pow(1 - progress, 3);
        const val = Math.floor(ease * target);
        el.textContent = val >= 1000 ? (val / 1000).toFixed(1) + 'K' : val;
        if (progress < 1) requestAnimationFrame(step);
        else el.textContent = target >= 1000 ? (target / 1000).toFixed(0) + 'K' : target;
      }
      requestAnimationFrame(step);
      observer.unobserve(el);
    });
  }, { threshold: 0.6 });

  document.querySelectorAll('.stat-num').forEach(el => observer.observe(el));
})();

/* ---------- GPA Bar Animation ---------- */
(function initGpaBars() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const bar = entry.target;
      const pct = parseFloat(bar.dataset.gpa);
      bar.style.width = pct + '%';
      observer.unobserve(bar);
    });
  }, { threshold: 0.5 });

  document.querySelectorAll('.gpa-fill').forEach(el => observer.observe(el));
})();

/* ---------- Contact Form (mailto) ---------- */
document.getElementById('contact-form').addEventListener('submit', function(e) {
  e.preventDefault();
  const name = document.getElementById('name').value;
  const email = document.getElementById('email').value;
  const subject = document.getElementById('subject').value;
  const message = document.getElementById('message').value;
  const body = encodeURIComponent(`Hi Sanjay,\n\nName: ${name}\nEmail: ${email}\n\n${message}`);
  window.location.href = `mailto:spodishe@gmu.edu?subject=${encodeURIComponent(subject)}&body=${body}`;
});

/* ---------- Smooth Anchor Scroll ---------- */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});
