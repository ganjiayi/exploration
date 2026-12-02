/* ------------------------------------------------------------------
 * Birthday Advent — effects
 * Gentle snowfall across the page, and a confetti burst of hearts,
 * stars and ribbons for the birthday. Both respect
 * prefers-reduced-motion.
 * ------------------------------------------------------------------ */
(function () {
  "use strict";

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  function fitCanvas(canvas, ctx) {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { w, h };
  }

  /* ---------- Snowfall ---------- */
  function startSnow(canvas) {
    const ctx = canvas.getContext("2d");
    let flakes = [];
    let size = { w: 0, h: 0 };
    let raf = null;

    const makeFlake = (y) => ({
      x: Math.random() * size.w,
      y: y ?? Math.random() * size.h,
      r: Math.random() * 2.4 + 0.6,
      speed: Math.random() * 0.6 + 0.25,
      drift: Math.random() * 0.6 - 0.3,
      phase: Math.random() * Math.PI * 2,
      alpha: Math.random() * 0.5 + 0.45,
    });

    function reset() {
      size = fitCanvas(canvas, ctx);
      const count = Math.min(170, Math.round((size.w * size.h) / 9000));
      flakes = Array.from({ length: count }, () => makeFlake());
    }

    function draw(t) {
      ctx.clearRect(0, 0, size.w, size.h);
      for (const p of flakes) {
        if (!reduceMotion.matches) {
          p.y += p.speed * (1 + p.r * 0.25);
          p.x += p.drift + Math.sin(t / 1600 + p.phase) * 0.3;
          if (p.y > size.h + 5) Object.assign(p, makeFlake(-5));
          if (p.x > size.w + 5) p.x = -5;
          if (p.x < -5) p.x = size.w + 5;
        }
        ctx.beginPath();
        ctx.fillStyle = `rgba(255,255,255,${p.alpha})`;
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    function loop(t) {
      draw(t);
      raf = reduceMotion.matches ? null : requestAnimationFrame(loop);
    }

    function restart() {
      if (raf) cancelAnimationFrame(raf);
      reset();
      loop(performance.now());
    }

    window.addEventListener("resize", restart);
    reduceMotion.addEventListener?.("change", restart);
    restart();
  }

  /* ---------- Confetti ---------- */
  const COLORS = ["#c3343a", "#9e2a2f", "#3f6b3a", "#e8c77a", "#c99a3e", "#fffaf2", "#e2777a"];

  function drawHeart(ctx, s) {
    ctx.beginPath();
    ctx.moveTo(0, s * 0.35);
    ctx.bezierCurveTo(-s * 0.9, -s * 0.2, -s * 0.45, -s * 0.85, 0, -s * 0.35);
    ctx.bezierCurveTo(s * 0.45, -s * 0.85, s * 0.9, -s * 0.2, 0, s * 0.35);
    ctx.fill();
  }
  function drawStar(ctx, s) {
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const r = i % 2 ? s * 0.22 : s * 0.55;
      const a = (Math.PI / 5) * i - Math.PI / 2;
      ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
    }
    ctx.closePath();
    ctx.fill();
  }

  function createConfetti(canvas) {
    const ctx = canvas.getContext("2d");
    let parts = [];
    let raf = null;
    let size = { w: 0, h: 0 };

    function burst({ x = 0.5, y = 0.35, count = 120, angle = -90, spread = 110, power = 13 } = {}) {
      if (reduceMotion.matches) return;
      size = fitCanvas(canvas, ctx);
      for (let i = 0; i < count; i++) {
        const a = ((angle + (Math.random() - 0.5) * spread) * Math.PI) / 180;
        const v = power * (0.45 + Math.random() * 0.75);
        parts.push({
          x: x * size.w, y: y * size.h,
          vx: Math.cos(a) * v, vy: Math.sin(a) * v,
          rot: Math.random() * Math.PI, vr: (Math.random() - 0.5) * 0.25,
          s: 8 + Math.random() * 10,
          shape: ["heart", "heart", "star", "ribbon", "dot"][Math.floor(Math.random() * 5)],
          color: COLORS[Math.floor(Math.random() * COLORS.length)],
          life: 0, max: 150 + Math.random() * 90,
          wobble: Math.random() * Math.PI * 2,
        });
      }
      if (!raf) raf = requestAnimationFrame(tick);
    }

    function tick() {
      ctx.clearRect(0, 0, size.w, size.h);
      parts = parts.filter((p) => p.life < p.max && p.y < size.h + 40);
      for (const p of parts) {
        p.life++;
        p.vy += 0.22;
        p.vx *= 0.985; p.vy *= 0.985;
        p.x += p.vx + Math.sin(p.life / 10 + p.wobble) * 0.6;
        p.y += p.vy;
        p.rot += p.vr;
        ctx.save();
        ctx.globalAlpha = Math.max(0, 1 - p.life / p.max) * 0.95 + 0.05;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        if (p.shape === "heart") drawHeart(ctx, p.s);
        else if (p.shape === "star") drawStar(ctx, p.s);
        else if (p.shape === "ribbon") ctx.fillRect(-p.s * 0.5, -p.s * 0.15, p.s, p.s * 0.3);
        else { ctx.beginPath(); ctx.arc(0, 0, p.s * 0.22, 0, Math.PI * 2); ctx.fill(); }
        ctx.restore();
      }
      raf = parts.length ? requestAnimationFrame(tick) : null;
    }

    function celebrate() {
      burst({ x: 0.5, y: 0.3, count: 110, spread: 160, power: 12 });
      setTimeout(() => burst({ x: 0.05, y: 0.95, count: 80, angle: -60, spread: 40, power: 20 }), 250);
      setTimeout(() => burst({ x: 0.95, y: 0.95, count: 80, angle: -120, spread: 40, power: 20 }), 250);
    }

    function stop() {
      parts = [];
      if (raf) cancelAnimationFrame(raf);
      raf = null;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }

    return { burst, celebrate, stop };
  }

  window.ADVENT_EFFECTS = { startSnow, createConfetti, reduceMotion };
})();
