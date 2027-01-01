import type { Season } from "@/lib/season";

type Particle = {
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  size: number;
  rot: number;
  spin: number;
  phase: number;
  kind: number;
  alpha: number;
};

type Box = { x: number; y: number; w: number; h: number };

export type SeasonalScene = {
  setSeason: (season: Season) => void;
  setEnabled: (enabled: boolean) => void;
  destroy: () => void;
};

function mulberry32(seed: number) {
  let t = seed >>> 0;
  return () => {
    t += 0x6d2b79f5;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

function heroRect(): Box | null {
  const el = document.querySelector<HTMLElement>("[data-season-hero]");
  if (!el) return null;
  const r = el.getBoundingClientRect();
  return { x: r.left, y: r.top, w: r.width, h: r.height };
}

function fadeOutsideHero(hero: Box | null, y: number, base: number) {
  if (!hero) return base * 0.35;
  if (y < hero.y || y > hero.y + hero.h) return base * 0.32;
  return base;
}

function spawn(season: Season, w: number, h: number, random: () => number, fromTop: boolean): Particle {
  const z = random();
  const x = random() * w;
  const y = fromTop ? -30 - random() * 90 : random() * h;

  if (season === "qis") {
    const size = 0.7 + z * 4.2;
    return {
      x, y, z, size,
      vx: (random() - 0.35) * (0.15 + z * 0.45),
      vy: 0.25 + z * 1.35,
      rot: random() * Math.PI,
      spin: (random() - 0.5) * 0.03 * z,
      phase: random() * Math.PI * 2,
      kind: z > 0.62 ? 1 : 0,
      alpha: 0.18 + z * 0.62,
    };
  }

  if (season === "yaz") {
    const butterfly = random() > 0.88;
    return {
      x, y, z,
      size: butterfly ? 14 + random() * 8 : 5 + z * 9,
      vx: butterfly ? 0.35 + random() * 0.45 : (random() - 0.4) * 0.45,
      vy: butterfly ? 0.08 + random() * 0.2 : 0.22 + z * 0.55,
      rot: random() * Math.PI * 2,
      spin: butterfly ? 0 : (random() - 0.5) * 0.05,
      phase: random() * Math.PI * 2,
      kind: butterfly ? 1 : random() > 0.55 ? 2 : 0,
      alpha: butterfly ? 0.9 : 0.45 + z * 0.4,
    };
  }

  if (season === "yay") {
    return {
      x: w * (0.35 + random() * 0.6),
      y: h * (0.08 + random() * 0.7),
      z, size: 0.6 + z * 2.4,
      vx: 0.04 + random() * 0.12,
      vy: (random() - 0.55) * 0.08,
      rot: 0,
      spin: 0,
      phase: random() * Math.PI * 2,
      kind: z > 0.75 ? 1 : 0,
      alpha: 0.12 + z * 0.4,
    };
  }

  const rain = random() < 0.62;
  return {
    x, y, z,
    size: rain ? 8 + random() * 14 : 8 + z * 11,
    vx: rain ? -1.1 - random() * 0.6 : (random() - 0.15) * 0.8,
    vy: rain ? 9 + random() * 8 : 0.45 + z * 1.1,
    rot: random() * Math.PI * 2,
    spin: rain ? 0 : (random() - 0.5) * 0.09,
    phase: random() * Math.PI * 2,
    kind: rain ? 0 : 1 + Math.floor(random() * 4),
    alpha: rain ? 0.12 + random() * 0.28 : 0.55 + z * 0.4,
  };
}

function wrap(p: Particle, w: number, h: number, season: Season, random: () => number) {
  if (p.y > h + 50 || p.x < -50 || p.x > w + 50 || p.y < -80) {
    Object.assign(p, spawn(season, w, h, random, true));
  }
}

function drawSoftDisc(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  r: number,
  color: string,
  alpha: number,
) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, color);
  g.addColorStop(1, "rgba(0,0,0,0)");
  ctx.globalAlpha = alpha;
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}

function drawSnowflake(ctx: CanvasRenderingContext2D, p: Particle) {
  ctx.save();
  ctx.translate(p.x, p.y);
  ctx.rotate(p.rot);
  if (p.kind === 0 || p.size < 2) {
    drawSoftDisc(ctx, 0, 0, p.size * 2.4, "rgba(255,252,245,0.95)", p.alpha);
    ctx.globalAlpha = p.alpha;
    ctx.fillStyle = "rgba(255,252,245,0.95)";
    ctx.beginPath();
    ctx.arc(0, 0, p.size * 0.55, 0, Math.PI * 2);
    ctx.fill();
  } else {
    ctx.globalAlpha = p.alpha;
    ctx.strokeStyle = "rgba(255,252,245,0.92)";
    ctx.lineCap = "round";
    for (let i = 0; i < 6; i++) {
      ctx.rotate(Math.PI / 3);
      ctx.lineWidth = 0.7 + p.z * 0.5;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(0, p.size * 2.4);
      ctx.stroke();
      ctx.lineWidth = 0.45;
      ctx.beginPath();
      ctx.moveTo(0, p.size * 0.9);
      ctx.lineTo(-p.size * 0.45, p.size * 1.25);
      ctx.moveTo(0, p.size * 0.9);
      ctx.lineTo(p.size * 0.45, p.size * 1.25);
      ctx.stroke();
    }
    ctx.fillStyle = "rgba(255,252,245,0.95)";
    ctx.beginPath();
    ctx.arc(0, 0, p.size * 0.28, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function drawPetal(ctx: CanvasRenderingContext2D, p: Particle) {
  ctx.save();
  ctx.translate(p.x, p.y);
  ctx.rotate(p.rot);
  ctx.scale(1, 0.55 + Math.abs(Math.cos(p.rot)) * 0.45);
  ctx.globalAlpha = p.alpha;
  const inner = p.kind === 2 ? "rgba(255,236,232,0.95)" : "rgba(236,186,198,0.95)";
  const outer = p.kind === 2 ? "rgba(232,201,210,0.15)" : "rgba(196,120,140,0.12)";
  const g = ctx.createRadialGradient(0, -p.size * 0.2, 0, 0, 0, p.size);
  g.addColorStop(0, inner);
  g.addColorStop(1, outer);
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(0, -p.size);
  ctx.quadraticCurveTo(p.size * 0.55, -p.size * 0.1, 0, p.size * 0.85);
  ctx.quadraticCurveTo(-p.size * 0.55, -p.size * 0.1, 0, -p.size);
  ctx.fill();
  ctx.globalAlpha = p.alpha * 0.35;
  ctx.strokeStyle = "rgba(255,255,255,0.7)";
  ctx.lineWidth = 0.6;
  ctx.beginPath();
  ctx.moveTo(0, -p.size * 0.7);
  ctx.lineTo(0, p.size * 0.5);
  ctx.stroke();
  ctx.restore();
}

function drawButterfly(ctx: CanvasRenderingContext2D, p: Particle, t: number) {
  const flap = 0.72 + Math.sin(t * 0.018 + p.phase) * 0.18;
  ctx.save();
  ctx.translate(p.x, p.y);
  ctx.rotate(Math.sin(p.phase) * 0.35);
  ctx.globalAlpha = p.alpha;

  const wing = (side: number) => {
    ctx.save();
    ctx.scale(side, 1);
    ctx.rotate(-0.15);
    ctx.fillStyle = "rgba(196, 150, 70, 0.92)";
    ctx.beginPath();
    ctx.ellipse(p.size * 0.15, -p.size * 0.15, p.size * 0.85 * flap, p.size * 0.7, -0.35, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "rgba(229, 213, 165, 0.85)";
    ctx.beginPath();
    ctx.ellipse(p.size * 0.05, p.size * 0.28, p.size * 0.45 * flap, p.size * 0.38, 0.25, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "rgba(45, 74, 67, 0.35)";
    ctx.beginPath();
    ctx.ellipse(p.size * 0.35, -p.size * 0.2, p.size * 0.18 * flap, p.size * 0.16, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  };

  wing(-1);
  wing(1);
  ctx.strokeStyle = "rgba(30, 30, 28, 0.85)";
  ctx.lineWidth = 1.1;
  ctx.beginPath();
  ctx.moveTo(0, -p.size * 0.45);
  ctx.lineTo(0, p.size * 0.5);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(0, -p.size * 0.4);
  ctx.quadraticCurveTo(-4, -p.size * 0.85, -6, -p.size * 0.95);
  ctx.moveTo(0, -p.size * 0.4);
  ctx.quadraticCurveTo(4, -p.size * 0.85, 6, -p.size * 0.95);
  ctx.stroke();
  ctx.restore();
}

function drawLeaf(ctx: CanvasRenderingContext2D, p: Particle) {
  const colors = [
    ["#C45C2A", "#8A2E16"],
    ["#D4A24A", "#A86B22"],
    ["#A33A1C", "#5C1C10"],
    ["#C9B25A", "#7A5A18"],
    ["#8B3A1A", "#4A1C0C"],
  ];
  const pair = colors[p.kind % colors.length] ?? colors[0];
  ctx.save();
  ctx.translate(p.x, p.y);
  ctx.rotate(p.rot);
  ctx.scale(1, 0.35 + Math.abs(Math.cos(p.phase)) * 0.65);
  ctx.globalAlpha = p.alpha;
  const g = ctx.createLinearGradient(0, -p.size, 0, p.size);
  g.addColorStop(0, pair[0]);
  g.addColorStop(1, pair[1]);
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(0, -p.size);
  ctx.bezierCurveTo(p.size * 0.85, -p.size * 0.35, p.size * 0.7, p.size * 0.35, 0, p.size);
  ctx.bezierCurveTo(-p.size * 0.7, p.size * 0.35, -p.size * 0.85, -p.size * 0.35, 0, -p.size);
  ctx.fill();
  ctx.strokeStyle = "rgba(40, 18, 8, 0.45)";
  ctx.lineWidth = 0.8;
  ctx.beginPath();
  ctx.moveTo(0, -p.size * 0.85);
  ctx.lineTo(0, p.size * 0.85);
  ctx.moveTo(0, -p.size * 0.1);
  ctx.lineTo(p.size * 0.35, p.size * 0.15);
  ctx.moveTo(0, p.size * 0.15);
  ctx.lineTo(-p.size * 0.3, p.size * 0.35);
  ctx.stroke();
  ctx.restore();
}

function drawRain(ctx: CanvasRenderingContext2D, p: Particle) {
  ctx.save();
  ctx.globalAlpha = p.alpha;
  const g = ctx.createLinearGradient(p.x, p.y, p.x + p.vx * 2, p.y + p.size);
  g.addColorStop(0, "rgba(210, 222, 226, 0)");
  g.addColorStop(0.4, "rgba(210, 222, 226, 0.85)");
  g.addColorStop(1, "rgba(210, 222, 226, 0)");
  ctx.strokeStyle = g;
  ctx.lineWidth = 1.1;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(p.x, p.y);
  ctx.lineTo(p.x + p.vx * 1.4, p.y + p.size);
  ctx.stroke();
  ctx.restore();
}

function drawGoldenHour(ctx: CanvasRenderingContext2D, hero: Box, t: number, small: boolean) {
  const cx = hero.x + hero.w * 0.92;
  const cy = hero.y + hero.h * 0.02;
  ctx.save();
  ctx.beginPath();
  ctx.rect(hero.x, hero.y, hero.w, hero.h);
  ctx.clip();

  const glow = ctx.createRadialGradient(cx, cy, 0, cx, cy, hero.w * 0.7);
  glow.addColorStop(0, "rgba(255, 210, 120, 0.16)");
  glow.addColorStop(0.45, "rgba(203, 178, 106, 0.06)");
  glow.addColorStop(1, "rgba(203, 178, 106, 0)");
  ctx.fillStyle = glow;
  ctx.fillRect(hero.x, hero.y, hero.w, hero.h);

  ctx.globalCompositeOperation = "lighter";
  const rays = small ? 4 : 7;
  for (let i = 0; i < rays; i++) {
    const a = 2.05 + i * 0.09 + Math.sin(t * 0.00025 + i) * 0.03;
    const spread = 0.035 + (i % 3) * 0.012;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, hero.h * 1.15, a - spread, a + spread);
    ctx.closePath();
    ctx.fillStyle = `rgba(255, 214, 140, ${0.045 + (i % 2) * 0.02})`;
    ctx.fill();
  }
  ctx.restore();
}

function countFor(season: Season, small: boolean): number {
  const n =
    season === "payiz" ? 110 :
    season === "qis" ? 95 :
    season === "yaz" ? 48 :
    55;
  return small ? Math.round(n * 0.5) : n;
}

export function startSeasonalScene(canvas: HTMLCanvasElement, initial: Season): SeasonalScene {
  const ctx = canvas.getContext("2d", { alpha: true });
  if (!ctx) {
    return { setSeason() {}, setEnabled() {}, destroy() {} };
  }

  let season = initial;
  let enabled = true;
  let running = true;
  let width = 0;
  let height = 0;
  let particles: Particle[] = [];
  const random = mulberry32(0x51ed);
  let frame = 0;
  let last = performance.now();
  let raf = 0;
  let builtFor = { w: 0, h: 0 };

  const resize = () => {
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    if (w === builtFor.w && h === builtFor.h) return;
    builtFor = { w, h };
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.width = Math.max(1, Math.floor(w * dpr));
    canvas.height = Math.max(1, Math.floor(h * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    width = w;
    height = h;
    rebuild();
  };

  const rebuild = () => {
    particles = Array.from({ length: countFor(season, width < 700) }, () =>
      spawn(season, width, height, random, false),
    );
  };

  const tick = (now: number) => {
    if (!running) return;
    raf = requestAnimationFrame(tick);
    if (!enabled) {
      ctx.clearRect(0, 0, width, height);
      return;
    }
    const dtMs = Math.min(32, now - last);
    last = now;
    frame += dtMs;
    const dt = dtMs / 16;
    ctx.clearRect(0, 0, width, height);

    const hero = heroRect();
    const small = width < 700;

    if (season === "yay" && hero && hero.h > 80) {
      drawGoldenHour(ctx, hero, frame, small);
    }

    for (const p of particles) {
      if (season === "qis") {
        p.phase += 0.012 * dt;
        p.x += (p.vx + Math.sin(p.phase) * 0.35 * p.z) * dt;
        p.y += p.vy * dt;
        p.rot += p.spin * dt;
        wrap(p, width, height, season, random);
        p.alpha = fadeOutsideHero(hero, p.y, 0.2 + p.z * 0.65);
        drawSnowflake(ctx, p);
      } else if (season === "yaz") {
        p.phase += 0.016 * dt;
        if (p.kind === 1) {
          p.x += (p.vx + Math.sin(p.phase) * 1.1) * dt;
          p.y += (p.vy + Math.cos(p.phase * 0.7) * 0.55) * dt;
          if (p.x > width + 40) p.x = -20;
          if (p.y > height + 40) p.y = -20;
          if (p.y < -40) p.y = height * 0.4;
          p.alpha = fadeOutsideHero(hero, p.y, 0.9);
          drawButterfly(ctx, p, frame);
        } else {
          p.x += (p.vx + Math.sin(p.phase) * 0.28) * dt;
          p.y += p.vy * dt;
          p.rot += p.spin * dt;
          wrap(p, width, height, season, random);
          p.alpha = fadeOutsideHero(hero, p.y, 0.45 + p.z * 0.4);
          drawPetal(ctx, p);
        }
      } else if (season === "yay") {
        p.phase += 0.01 * dt;
        p.x += (p.vx + Math.sin(p.phase) * 0.08) * dt;
        p.y += (p.vy + Math.cos(p.phase * 0.6) * 0.06) * dt;
        if (p.x > width) p.x = width * 0.4;
        if (p.y < 0) p.y = height * 0.2;
        if (p.y > height) p.y = 40;
        const visible = !hero || (p.y > hero.y && p.y < hero.y + hero.h * 0.95 && p.x > hero.w * 0.25);
        if (!visible) continue;
        const glow = p.kind === 1 ? p.size * 7 : p.size * 4;
        drawSoftDisc(ctx, p.x, p.y, glow, "rgba(255, 214, 140, 0.9)", p.alpha * 0.55);
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = "rgba(255, 236, 190, 0.95)";
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * 0.45, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
      } else {
        p.phase += 0.014 * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.rot += p.spin * dt;
        wrap(p, width, height, season, random);
        if (p.kind === 0) {
          p.alpha = fadeOutsideHero(hero, p.y, 0.14 + Math.min(p.z, 1) * 0.25);
          drawRain(ctx, p);
        } else {
          p.alpha = fadeOutsideHero(hero, p.y, 0.5 + p.z * 0.4);
          drawLeaf(ctx, p);
        }
      }
    }
  };

  resize();
  raf = requestAnimationFrame(tick);

  const onResize = () => {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(resize, 120);
  };
  let resizeTimer = 0;
  window.addEventListener("resize", onResize);

  const onVisibility = () => {
    if (document.hidden) {
      cancelAnimationFrame(raf);
    } else if (running) {
      last = performance.now();
      raf = requestAnimationFrame(tick);
    }
  };
  document.addEventListener("visibilitychange", onVisibility);

  return {
    setSeason(next) {
      if (next === season) return;
      season = next;
      rebuild();
    },
    setEnabled(value) {
      enabled = value;
      if (!value) ctx.clearRect(0, 0, width, height);
    },
    destroy() {
      running = false;
      cancelAnimationFrame(raf);
      window.clearTimeout(resizeTimer);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisibility);
    },
  };
}
