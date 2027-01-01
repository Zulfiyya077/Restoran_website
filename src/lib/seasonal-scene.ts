import type { Season } from "@/lib/season";

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rot: number;
  spin: number;
  phase: number;
  kind: number;
  alpha: number;
};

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

function heroRect(): { x: number; y: number; w: number; h: number } | null {
  const el = document.querySelector<HTMLElement>("[data-season-hero]");
  if (!el) return null;
  const r = el.getBoundingClientRect();
  return { x: r.left, y: r.top, w: r.width, h: r.height };
}

function spawn(season: Season, w: number, h: number, random: () => number, fromTop: boolean): Particle {
  const x = random() * w;
  const y = fromTop ? -24 - random() * 80 : random() * h;
  if (season === "qis") {
    const size = 1.2 + random() * 3.4;
    return {
      x, y, size,
      vx: (random() - 0.5) * 0.35,
      vy: 0.35 + random() * 1.1,
      rot: random() * Math.PI,
      spin: (random() - 0.5) * 0.02,
      phase: random() * Math.PI * 2,
      kind: random() > 0.72 ? 1 : 0,
      alpha: 0.35 + random() * 0.5,
    };
  }
  if (season === "yaz") {
    const butterfly = random() > 0.82;
    return {
      x, y,
      size: butterfly ? 9 + random() * 7 : 6 + random() * 8,
      vx: (random() - 0.35) * 0.5,
      vy: 0.18 + random() * 0.55,
      rot: random() * Math.PI * 2,
      spin: (random() - 0.5) * 0.04,
      phase: random() * Math.PI * 2,
      kind: butterfly ? 1 : 0,
      alpha: butterfly ? 0.85 : 0.55 + random() * 0.3,
    };
  }
  if (season === "yay") {
    return {
      x, y: h * (0.55 + random() * 0.4),
      size: 2 + random() * 4,
      vx: 0.15 + random() * 0.4,
      vy: (random() - 0.5) * 0.12,
      rot: random() * Math.PI,
      spin: 0,
      phase: random() * Math.PI * 2,
      kind: 0,
      alpha: 0.12 + random() * 0.18,
    };
  }
  const leaf = random() > 0.45;
  return {
    x, y,
    size: leaf ? 7 + random() * 8 : 1,
    vx: (random() - 0.2) * 0.7,
    vy: leaf ? 0.4 + random() * 0.9 : 7 + random() * 6,
    rot: random() * Math.PI * 2,
    spin: leaf ? (random() - 0.5) * 0.08 : 0,
    phase: random() * Math.PI * 2,
    kind: leaf ? 1 + Math.floor(random() * 3) : 0,
    alpha: leaf ? 0.7 + random() * 0.25 : 0.18 + random() * 0.22,
  };
}

function wrap(p: Particle, w: number, h: number, season: Season, random: () => number) {
  if (p.y > h + 40 || p.x < -40 || p.x > w + 40) {
    const next = spawn(season, w, h, random, true);
    Object.assign(p, next);
  }
}

function drawSnowflake(ctx: CanvasRenderingContext2D, p: Particle) {
  ctx.save();
  ctx.translate(p.x, p.y);
  ctx.rotate(p.rot);
  ctx.globalAlpha = p.alpha;
  ctx.fillStyle = "#F4F1E4";
  ctx.beginPath();
  ctx.arc(0, 0, p.size, 0, Math.PI * 2);
  ctx.fill();
  if (p.kind === 1 && p.size > 2.2) {
    ctx.strokeStyle = "rgba(244,241,228,0.85)";
    ctx.lineWidth = 0.6;
    for (let i = 0; i < 6; i++) {
      ctx.rotate(Math.PI / 3);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(0, p.size * 2.1);
      ctx.stroke();
    }
  }
  ctx.restore();
}

function drawPetal(ctx: CanvasRenderingContext2D, p: Particle) {
  ctx.save();
  ctx.translate(p.x, p.y);
  ctx.rotate(p.rot);
  ctx.globalAlpha = p.alpha;
  ctx.fillStyle = p.kind === 0 ? "#E8C9D2" : "#D4AF7A";
  ctx.beginPath();
  ctx.ellipse(0, 0, p.size * 0.45, p.size, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawButterfly(ctx: CanvasRenderingContext2D, p: Particle, t: number) {
  const flap = 0.55 + Math.sin(t * 0.012 + p.phase) * 0.45;
  ctx.save();
  ctx.translate(p.x, p.y);
  ctx.rotate(p.rot);
  ctx.globalAlpha = p.alpha;
  ctx.fillStyle = "#CBB26A";
  ctx.beginPath();
  ctx.ellipse(-p.size * 0.55, 0, p.size * 0.7 * flap, p.size * 0.55, -0.4, 0, Math.PI * 2);
  ctx.ellipse(p.size * 0.55, 0, p.size * 0.7 * flap, p.size * 0.55, 0.4, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#E5D5A5";
  ctx.beginPath();
  ctx.ellipse(-p.size * 0.3, p.size * 0.15, p.size * 0.35 * flap, p.size * 0.28, -0.2, 0, Math.PI * 2);
  ctx.ellipse(p.size * 0.3, p.size * 0.15, p.size * 0.35 * flap, p.size * 0.28, 0.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#2D4A43";
  ctx.fillRect(-0.6, -p.size * 0.35, 1.2, p.size * 0.9);
  ctx.restore();
}

function drawLeaf(ctx: CanvasRenderingContext2D, p: Particle) {
  const colors = ["#C47A3A", "#B85C38", "#CBB26A", "#8C3B2A"];
  ctx.save();
  ctx.translate(p.x, p.y);
  ctx.rotate(p.rot);
  ctx.globalAlpha = p.alpha;
  ctx.fillStyle = colors[p.kind % colors.length] ?? "#C47A3A";
  ctx.beginPath();
  ctx.moveTo(0, -p.size);
  ctx.quadraticCurveTo(p.size * 0.7, -p.size * 0.2, 0, p.size);
  ctx.quadraticCurveTo(-p.size * 0.7, -p.size * 0.2, 0, -p.size);
  ctx.fill();
  ctx.restore();
}

function drawRain(ctx: CanvasRenderingContext2D, p: Particle) {
  ctx.save();
  ctx.globalAlpha = p.alpha;
  ctx.strokeStyle = "rgba(210, 220, 220, 0.55)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(p.x, p.y);
  ctx.lineTo(p.x - 2.5, p.y + p.size * 12);
  ctx.stroke();
  ctx.restore();
}

function drawSun(ctx: CanvasRenderingContext2D, hero: { x: number; y: number; w: number; h: number }, t: number) {
  const cx = hero.x + hero.w * 0.88;
  const cy = hero.y + hero.h * 0.16;
  const pulse = 0.92 + Math.sin(t * 0.0012) * 0.08;
  const r = Math.min(hero.w, hero.h) * 0.12 * pulse;
  const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, r * 3.2);
  g.addColorStop(0, "rgba(229, 213, 165, 0.55)");
  g.addColorStop(0.35, "rgba(203, 178, 106, 0.22)");
  g.addColorStop(1, "rgba(203, 178, 106, 0)");
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(cx, cy, r * 3.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "rgba(229, 213, 165, 0.9)";
  ctx.beginPath();
  ctx.arc(cx, cy, r * 0.42, 0, Math.PI * 2);
  ctx.fill();
}

function drawWaves(
  ctx: CanvasRenderingContext2D,
  hero: { x: number; y: number; w: number; h: number },
  t: number,
) {
  const base = hero.y + hero.h * 0.9;
  ctx.save();
  ctx.beginPath();
  ctx.rect(hero.x, hero.y, hero.w, hero.h);
  ctx.clip();
  const layers = [
    { amp: 10, len: 220, speed: 0.0011, color: "rgba(90, 140, 150, 0.28)", y: 0 },
    { amp: 7, len: 140, speed: 0.0017, color: "rgba(45, 74, 67, 0.4)", y: 14 },
    { amp: 5, len: 90, speed: 0.0022, color: "rgba(20, 40, 38, 0.45)", y: 26 },
  ];
  for (const layer of layers) {
    ctx.beginPath();
    ctx.moveTo(hero.x, hero.y + hero.h);
    for (let x = 0; x <= hero.w; x += 8) {
      const y =
        base +
        layer.y +
        Math.sin((hero.x + x) / layer.len + t * layer.speed) * layer.amp +
        Math.sin((hero.x + x) / (layer.len * 0.45) + t * layer.speed * 1.4) * (layer.amp * 0.35);
      ctx.lineTo(hero.x + x, y);
    }
    ctx.lineTo(hero.x + hero.w, hero.y + hero.h);
    ctx.closePath();
    ctx.fillStyle = layer.color;
    ctx.fill();
  }
  ctx.restore();
}

function drawFlowers(ctx: CanvasRenderingContext2D, hero: { x: number; y: number; w: number; h: number }, t: number) {
  const spots = [
    { x: 0.08, y: 0.78, s: 1 },
    { x: 0.16, y: 0.86, s: 0.7 },
    { x: 0.9, y: 0.8, s: 0.85 },
    { x: 0.84, y: 0.88, s: 0.6 },
  ];
  for (const spot of spots) {
    const cx = hero.x + hero.w * spot.x;
    const cy = hero.y + hero.h * spot.y;
    const sway = Math.sin(t * 0.0015 + spot.x * 8) * 4;
    ctx.save();
    ctx.translate(cx + sway, cy);
    ctx.strokeStyle = "rgba(80, 120, 90, 0.55)";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(0, 18);
    ctx.quadraticCurveTo(-4, 6, 0, -6);
    ctx.stroke();
    for (let i = 0; i < 5; i++) {
      ctx.save();
      ctx.rotate((i / 5) * Math.PI * 2 + t * 0.0003);
      ctx.fillStyle = "rgba(232, 201, 210, 0.7)";
      ctx.beginPath();
      ctx.ellipse(0, -8 * spot.s, 4.5 * spot.s, 8 * spot.s, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    ctx.fillStyle = "rgba(203, 178, 106, 0.9)";
    ctx.beginPath();
    ctx.arc(0, 0, 3 * spot.s, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}

function countFor(season: Season, small: boolean): number {
  const n = season === "payiz" ? 90 : season === "qis" ? 70 : season === "yaz" ? 36 : 18;
  return small ? Math.round(n * 0.45) : n;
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
  let dpr = 1;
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
    dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.width = Math.max(1, Math.floor(w * dpr));
    canvas.height = Math.max(1, Math.floor(h * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    width = w;
    height = h;
    rebuild();
  };

  const rebuild = () => {
    const small = width < 700;
    const n = countFor(season, small);
    particles = Array.from({ length: n }, () => spawn(season, width, height, random, false));
  };

  const tick = (now: number) => {
    if (!running) return;
    raf = requestAnimationFrame(tick);
    if (!enabled) {
      ctx.clearRect(0, 0, width, height);
      return;
    }
    const dt = Math.min(32, now - last);
    last = now;
    frame += dt;
    ctx.clearRect(0, 0, width, height);

    const hero = heroRect();

    if (season === "yay" && hero && hero.h > 80) {
      drawSun(ctx, hero, frame);
      drawWaves(ctx, hero, frame);
    }
    if (season === "yaz" && hero && hero.h > 80) {
      drawFlowers(ctx, hero, frame);
    }

    for (const p of particles) {
      if (season === "qis") {
        p.phase += dt * 0.002;
        p.x += p.vx + Math.sin(p.phase) * 0.25;
        p.y += p.vy * (dt / 16);
        p.rot += p.spin;
        wrap(p, width, height, season, random);
        const inHero = hero && p.y < hero.y + hero.h && p.y > hero.y;
        p.alpha = Math.min(p.alpha, inHero ? 0.85 : 0.28);
        drawSnowflake(ctx, p);
      } else if (season === "yaz") {
        p.phase += dt * 0.0025;
        p.x += p.vx + Math.sin(p.phase) * (p.kind === 1 ? 0.7 : 0.25);
        p.y += p.vy * (dt / 16) + Math.cos(p.phase * 0.7) * 0.15;
        p.rot += p.spin;
        wrap(p, width, height, season, random);
        const inHero = hero && p.y < hero.y + hero.h;
        if (!inHero && p.kind === 1) p.alpha = 0.25;
        if (p.kind === 1) drawButterfly(ctx, p, frame);
        else drawPetal(ctx, p);
      } else if (season === "yay") {
        p.phase += dt * 0.002;
        p.x += p.vx * (dt / 16);
        p.y += Math.sin(p.phase) * 0.12;
        if (p.x > width + 10) p.x = -10;
        if (hero && p.y > hero.y && p.y < hero.y + hero.h) {
          ctx.save();
          ctx.globalAlpha = p.alpha;
          ctx.fillStyle = "rgba(229, 213, 165, 0.55)";
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      } else {
        p.phase += dt * 0.002;
        p.x += p.vx + (p.kind > 0 ? Math.sin(p.phase) * 0.5 : -0.4);
        p.y += p.vy * (dt / 16);
        p.rot += p.spin;
        wrap(p, width, height, season, random);
        const inHero = !hero || (p.y > hero.y && p.y < hero.y + hero.h);
        if (p.kind > 0) {
          p.alpha = inHero ? Math.max(p.alpha, 0.55) : 0.28;
          drawLeaf(ctx, p);
        } else {
          drawRain(ctx, p);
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
