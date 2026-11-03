/* Efeitos visuais desenhados em <canvas>. Cada função retorna true quando a animação começou. */

function prefersReducedMotion() {
  return (
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

function setup(canvas) {
  if (!canvas || prefersReducedMotion()) return null;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;
  const w = (canvas.width = window.innerWidth);
  const h = (canvas.height = window.innerHeight);
  return { ctx, w, h };
}

/* Confetes */
export function launchConfetti(canvas) {
  const env = setup(canvas);
  if (!env) return false;
  const { ctx, w, h } = env;
  const colors = ["#d3262c", "#9e111a", "#f1e9e6", "#e6c36a", "#cde4e8"];
  const pieces = Array.from({ length: 170 }, () => ({
    x: w / 2 + (Math.random() - 0.5) * w * 0.3,
    y: h * 0.35,
    vx: (Math.random() - 0.5) * 12,
    vy: -Math.random() * 13 - 4,
    s: 5 + Math.random() * 6,
    rot: Math.random() * Math.PI,
    vr: (Math.random() - 0.5) * 0.3,
    c: colors[Math.floor(Math.random() * colors.length)],
    round: Math.random() < 0.3,
  }));
  const startedAt = performance.now();

  function frame(now) {
    const t = now - startedAt;
    ctx.clearRect(0, 0, w, h);
    for (const p of pieces) {
      p.vy += 0.28;
      p.vx *= 0.99;
      p.x += p.vx;
      p.y += p.vy;
      p.rot += p.vr;
      ctx.save();
      ctx.globalAlpha = Math.max(0, 1 - t / 4200);
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.c;
      if (p.round) {
        ctx.beginPath();
        ctx.arc(0, 0, p.s / 2, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2);
      }
      ctx.restore();
    }
    if (t < 4200) requestAnimationFrame(frame);
    else ctx.clearRect(0, 0, w, h);
  }
  requestAnimationFrame(frame);
  return true;
}

/* Easter egg da pizza doce: estrelas cadentes e fogos de artifício */
export const STARSHOW_DURATION = 7000;
const FIREWORK_COLORS = ["#e6c36a", "#f1e9e6", "#ff7aa8", "#d3262c", "#cde4e8", "#ffb347"];

export function launchStarshow(canvas) {
  const env = setup(canvas);
  if (!env) return false;
  const { ctx, w, h } = env;
  const stars = [];
  const rockets = [];
  const sparks = [];
  let nextStar = 0;
  let nextRocket = 300;
  let last = null;
  let startedAt = null;

  function spawnStar() {
    const speed = 9 + Math.random() * 7;
    const angle = Math.PI * (0.62 + Math.random() * 0.12); // para baixo e à esquerda
    stars.push({
      x: w * (0.2 + Math.random() * 0.95),
      y: -20 - Math.random() * h * 0.2,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      len: 90 + Math.random() * 110,
      size: 1.4 + Math.random() * 1.6,
    });
  }

  function spawnRocket() {
    rockets.push({
      x: w * (0.15 + Math.random() * 0.7),
      y: h + 10,
      vy: -(h * 0.012 + 7 + Math.random() * 3),
      targetY: h * (0.15 + Math.random() * 0.3),
      color: FIREWORK_COLORS[Math.floor(Math.random() * FIREWORK_COLORS.length)],
    });
  }

  function explode(r) {
    const count = 70 + Math.floor(Math.random() * 30);
    for (let i = 0; i < count; i++) {
      const ang = (Math.PI * 2 * i) / count + Math.random() * 0.1;
      const speed = 2.5 + Math.random() * 5;
      sparks.push({
        x: r.x,
        y: r.y,
        vx: Math.cos(ang) * speed,
        vy: Math.sin(ang) * speed,
        life: 1,
        decay: 0.011 + Math.random() * 0.012,
        color: Math.random() < 0.2 ? "#fff" : r.color,
      });
    }
  }

  function frame(now) {
    if (startedAt === null) startedAt = last = now;
    const t = now - startedAt;
    const dt = Math.min(2.5, (now - last) / 16.67); // passo normalizado a 60fps
    last = now;
    const spawning = t < STARSHOW_DURATION - 1500;

    while (spawning && t >= nextStar) {
      spawnStar();
      nextStar += 140 + Math.random() * 220;
    }
    while (spawning && t >= nextRocket) {
      spawnRocket();
      nextRocket += 550 + Math.random() * 450;
    }

    ctx.clearRect(0, 0, w, h);
    ctx.globalCompositeOperation = "lighter";

    for (let i = stars.length - 1; i >= 0; i--) {
      const s = stars[i];
      s.x += s.vx * dt;
      s.y += s.vy * dt;
      const speed = Math.hypot(s.vx, s.vy);
      const tx = s.x - (s.vx / speed) * s.len;
      const ty = s.y - (s.vy / speed) * s.len;
      const trail = ctx.createLinearGradient(s.x, s.y, tx, ty);
      trail.addColorStop(0, "rgba(255, 246, 214, 0.95)");
      trail.addColorStop(1, "rgba(255, 246, 214, 0)");
      ctx.strokeStyle = trail;
      ctx.lineWidth = s.size;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(s.x, s.y);
      ctx.lineTo(tx, ty);
      ctx.stroke();
      ctx.fillStyle = "#fff8e1";
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.size * 1.3, 0, Math.PI * 2);
      ctx.fill();
      if (s.y - s.len > h || s.x + s.len < 0) stars.splice(i, 1);
    }

    for (let i = rockets.length - 1; i >= 0; i--) {
      const r = rockets[i];
      r.y += r.vy * dt;
      ctx.fillStyle = r.color;
      ctx.beginPath();
      ctx.arc(r.x, r.y, 2.4, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "rgba(255, 220, 160, 0.35)";
      ctx.fillRect(r.x - 1, r.y, 2, 22);
      if (r.y <= r.targetY) {
        explode(r);
        rockets.splice(i, 1);
      }
    }

    for (let i = sparks.length - 1; i >= 0; i--) {
      const p = sparks[i];
      p.vx *= 0.985;
      p.vy = p.vy * 0.985 + 0.05 * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.life -= p.decay * dt;
      if (p.life <= 0) {
        sparks.splice(i, 1);
        continue;
      }
      ctx.globalAlpha = p.life * 0.25;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, 6, 0, Math.PI * 2); // brilho
      ctx.fill();
      ctx.globalAlpha = p.life;
      ctx.beginPath();
      ctx.arc(p.x, p.y, 1.5 + p.life * 1.5, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = "source-over";

    const alive = stars.length || rockets.length || sparks.length;
    if (t < STARSHOW_DURATION && (spawning || alive)) {
      requestAnimationFrame(frame);
    } else {
      ctx.clearRect(0, 0, w, h);
    }
  }
  requestAnimationFrame(frame);
  return true;
}
