/* ═══════════════════════════════════════════════════
   Islamic New Year 1447 AH  –  JavaScript
   File: main.js
═══════════════════════════════════════════════════ */

/* ─────────────────────────────────────────────────
   1. CANVAS  –  Stars · Meteors · Geometric Pattern
───────────────────────────────────────────────── */
(function () {
  const canvas = document.getElementById('bg-canvas');
  const ctx    = canvas.getContext('2d');
  let W, H;

  /* --- Stars --- */
  let stars = [];

  function initStars() {
    stars = [];
    const n = Math.min(260, Math.floor((W * H) / 4200));
    for (let i = 0; i < n; i++) {
      stars.push({
        x:     Math.random() * W,
        y:     Math.random() * H,
        r:     Math.random() * 1.6 + 0.2,
        phase: Math.random() * Math.PI * 2,
        speed: Math.random() * 0.007 + 0.002,
        color: Math.random() > 0.8 ? [255, 255, 240] : [201, 168, 76],
      });
    }
  }

  /* --- Meteors --- */
  let meteors    = [];
  let nextMeteor = 3;

  function spawnMeteor() {
    meteors.push({
      x:    Math.random() * W * 0.7 + W * 0.1,
      y:    -10,
      vx:   Math.random() * 4 + 2,
      vy:   Math.random() * 3 + 4,
      len:  Math.random() * 80 + 60,
      alpha: 1,
      life: 0,
    });
  }

  /* --- Islamic 8-pointed star tile pattern (very subtle) --- */
  function drawPattern() {
    ctx.save();
    ctx.globalAlpha  = 0.025;
    ctx.strokeStyle  = '#c9a84c';
    ctx.lineWidth    = 0.5;
    const step = 80;
    for (let x = 0; x < W; x += step) {
      for (let y = 0; y < H; y += step) {
        const cx = x + step / 2;
        const cy = y + step / 2;
        const r1 = 14, r2 = 6;
        ctx.beginPath();
        for (let k = 0; k < 8; k++) {
          const a1 = k * Math.PI / 4 - Math.PI / 8;
          const a2 = k * Math.PI / 4 + Math.PI / 8;
          if (k === 0) {
            ctx.moveTo(cx + r1 * Math.cos(a1), cy + r1 * Math.sin(a1));
          } else {
            ctx.lineTo(cx + r1 * Math.cos(a1), cy + r1 * Math.sin(a1));
          }
          ctx.lineTo(cx + r2 * Math.cos(a2), cy + r2 * Math.sin(a2));
        }
        ctx.closePath();
        ctx.stroke();
      }
    }
    ctx.restore();
  }

  /* --- Main render loop --- */
  let t = 0;

  function draw() {
    ctx.clearRect(0, 0, W, H);
    t += 0.016;

    drawPattern();

    // Stars
    for (const s of stars) {
      const alpha = 0.25 + 0.65 * (0.5 + 0.5 * Math.sin(t * s.speed * 60 + s.phase));
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${s.color[0]},${s.color[1]},${s.color[2]},${alpha})`;
      ctx.fill();
    }

    // Meteors
    if (t > nextMeteor) {
      spawnMeteor();
      nextMeteor = t + Math.random() * 6 + 3;
    }

    for (let i = meteors.length - 1; i >= 0; i--) {
      const m = meteors[i];
      m.x    += m.vx;
      m.y    += m.vy;
      m.life += 0.02;
      m.alpha = Math.max(0, 1 - m.life * 1.4);

      const speed = Math.hypot(m.vx, m.vy);
      const tail  = {
        x: m.x - m.vx * (m.len / speed),
        y: m.y - m.vy * (m.len / speed),
      };

      const grad = ctx.createLinearGradient(tail.x, tail.y, m.x, m.y);
      grad.addColorStop(0, `rgba(201,168,76,0)`);
      grad.addColorStop(1, `rgba(255,248,200,${m.alpha})`);

      ctx.beginPath();
      ctx.moveTo(tail.x, tail.y);
      ctx.lineTo(m.x, m.y);
      ctx.strokeStyle = grad;
      ctx.lineWidth   = 1.5;
      ctx.stroke();

      // Head glow
      ctx.beginPath();
      ctx.arc(m.x, m.y, 2, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255,248,200,${m.alpha})`;
      ctx.fill();

      if (m.alpha <= 0 || m.x > W + 100 || m.y > H + 100) {
        meteors.splice(i, 1);
      }
    }

    requestAnimationFrame(draw);
  }

  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }

  window.addEventListener('resize', () => { resize(); initStars(); });
  resize();
  initStars();
  draw();
})();


/* ─────────────────────────────────────────────────
   2. RISING GOLD PARTICLES
───────────────────────────────────────────────── */
(function () {
  const shapes = ['circle', 'diamond', 'square'];
  const colors = [
    'rgba(201,168,76,0.65)',
    'rgba(232,201,122,0.55)',
    'rgba(255,248,210,0.45)',
  ];

  for (let i = 0; i < 22; i++) {
    const el    = document.createElement('div');
    el.className = 'particle';
    const size  = Math.random() * 5 + 2;
    const shape = shapes[Math.floor(Math.random() * shapes.length)];
    const color = colors[Math.floor(Math.random() * colors.length)];

    Object.assign(el.style, {
      width:             size + 'px',
      height:            size + 'px',
      left:              Math.random() * 100 + 'vw',
      background:        color,
      borderRadius:      shape === 'circle' ? '50%' : '0',
      transform:         shape === 'diamond' ? 'rotate(45deg)' : 'none',
      animationDuration: (Math.random() * 16 + 12) + 's',
      animationDelay:    (Math.random() * -24) + 's',
      boxShadow:         `0 0 ${size * 2}px ${color}`,
    });

    document.body.appendChild(el);
  }
})();


/* ─────────────────────────────────────────────────
   3. DOM SHOOTING STARS
───────────────────────────────────────────────── */
(function () {
  function shoot() {
    const el      = document.createElement('div');
    el.className  = 'shoot';
    const startX  = Math.random() * window.innerWidth  * 0.6;
    const startY  = Math.random() * window.innerHeight * 0.4;
    el.style.cssText = `left:${startX}px; top:${startY}px;`;
    document.body.appendChild(el);

    const angle = 35 + Math.random() * 20;        // degrees
    const len   = 120 + Math.random() * 120;      // px
    const rad   = angle * Math.PI / 180;
    const dx    = len * Math.cos(rad);
    const dy    = len * Math.sin(rad);

    el.animate(
      [
        { opacity: 0, transform: 'translate(0,0) scaleX(0)' },
        { opacity: 1, transform: `translate(${dx}px,${dy}px) scaleX(1)`,      offset: 0.3 },
        { opacity: 0, transform: `translate(${dx * 2}px,${dy * 2}px) scaleX(0)` },
      ],
      { duration: 900, easing: 'ease-in', fill: 'forwards' }
    ).onfinish = () => el.remove();

    setTimeout(shoot, Math.random() * 5000 + 3000);
  }

  setTimeout(shoot, 2000);
})();


/* ─────────────────────────────────────────────────
   4. CLICK RIPPLE
───────────────────────────────────────────────── */
document.addEventListener('click', (e) => {
  const ripple = document.createElement('div');
  ripple.className     = 'ripple';
  ripple.style.cssText = `left:${e.clientX}px; top:${e.clientY}px;`;
  document.body.appendChild(ripple);
  setTimeout(() => ripple.remove(), 900);
});


/* ─────────────────────────────────────────────────
   5. SCROLL-TRIGGERED LETTER PARAGRAPHS
───────────────────────────────────────────────── */
(function () {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.animation = 'fadeIn 0.8s ease both';
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  document
    .querySelectorAll('.letter-body, .letter-closing, .letter-salutation')
    .forEach((el) => {
      el.style.opacity = '0';
      observer.observe(el);
    });
})();
