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
  setSlow: (slow: boolean) => void;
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
  if (!hero) return base * 0.85;
  if (y < hero.y || y > hero.y + hero.h) return base * 0.82;
  return base;
}

function spawn(season: Season, w: number, h: number, random: () => number, fromTop: boolean): Particle {
  const z = random();
  const x = random() * w;
  const y = fromTop ? -30 - random() * 90 : random() * h;
  const phone = w < 768;

  if (season === "qis") {
    const size = phone ? 3.2 + z * 7.2 : 0.7 + z * 4.2;
    return {
      x, y, z, size,
      vx: (random() - 0.35) * (0.15 + z * 0.45),
      vy: 0.25 + z * 1.35,
      rot: random() * Math.PI,
      spin: (random() - 0.5) * 0.03 * z,
      phase: random() * Math.PI * 2,
      kind: z > 0.5 ? 1 : 0,
      alpha: phone ? 0.5 + z * 0.45 : 0.18 + z * 0.62,
    };
  }

  if (season === "yaz") {
    const roll = random();
    const butterfly = roll < 0.38;
    const flower = !butterfly && roll < 0.62;
    return {
      x, y: butterfly ? h * (0.15 + random() * 0.55) : y,
      z,
      size: butterfly ? (phone ? 14 : 11) + random() * 5 : flower ? (phone ? 15 : 12) + random() * 6 : (phone ? 7 : 5) + z * 8,
      vx: butterfly ? 0.45 + random() * 0.4 : flower ? (random() - 0.5) * 0.12 : (random() - 0.4) * 0.45,
      vy: butterfly ? 0.05 + random() * 0.18 : flower ? (random() - 0.5) * 0.08 : 0.22 + z * 0.55,
      rot: random() * Math.PI * 2,
      spin: butterfly || flower ? 0 : (random() - 0.5) * 0.05,
      phase: random() * Math.PI * 2,
      kind: butterfly ? 1 : flower ? 3 : random() > 0.5 ? 2 : 0,
      alpha: butterfly || flower ? 0.95 : 0.5 + z * 0.4,
    };
  }

  if (season === "yay") {
    return {
      x: random() * w,
      y: fromTop ? -40 - random() * 80 : random() * h,
      z,
      size: 13 + random() * 7,
      vx: 0.18 + random() * 0.22,
      vy: 0.12 + random() * 0.22,
      rot: (random() - 0.5) * 0.25,
      spin: (random() - 0.5) * 0.01,
      phase: random() * Math.PI * 2,
      kind: Math.floor(random() * 3),
      alpha: 0.88 + random() * 0.12,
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
  const flap = 0.72 + Math.sin(t * 0.02 + p.phase) * 0.28;
  const s = p.size;
  ctx.save();
  ctx.translate(p.x, p.y);
  ctx.rotate(-0.55 + Math.sin(p.phase * 0.45) * 0.12);
  ctx.globalAlpha = p.alpha;

  const palettes = [
    { top: "#3D8BDB", bottom: "#F7C6E0", edge: "#16324A", spot: "#FFE27A" },
    { top: "#E85A9B", bottom: "#FFF1A8", edge: "#6A1848", spot: "#7CFFD0" },
    { top: "#FF7A1A", bottom: "#FFE56B", edge: "#5C2208", spot: "#2D1A10" },
    { top: "#8B5CF6", bottom: "#F5C6FF", edge: "#3B1466", spot: "#FDE68A" },
    { top: "#14B8A6", bottom: "#BBF7D0", edge: "#134E4A", spot: "#FB7185" },
    { top: "#F43F5E", bottom: "#FDE68A", edge: "#7F1D1D", spot: "#38BDF8" },
    { top: "#84CC16", bottom: "#FEF9C3", edge: "#365314", spot: "#C026D3" },
    { top: "#F59E0B", bottom: "#FBCFE8", edge: "#78350F", spot: "#22D3EE" },
  ];
  const c = palettes[Math.floor((p.z * 0.97 + p.phase * 0.13) * palettes.length) % palettes.length] ?? palettes[0];

  const wing = (side: number) => {
    ctx.save();
    ctx.scale(side * flap, 1);
    ctx.fillStyle = c.top;
    ctx.strokeStyle = c.edge;
    ctx.lineWidth = 0.8;
    ctx.beginPath();
    ctx.moveTo(0, -s * 0.05);
    ctx.bezierCurveTo(s * 0.35, -s * 1.15, s * 1.35, -s * 0.95, s * 1.28, -s * 0.18);
    ctx.bezierCurveTo(s * 1.05, s * 0.08, s * 0.28, s * 0.12, 0, 0);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = c.bottom;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(s * 0.3, s * 0.2, s * 1.05, s * 0.95, s * 0.48, s * 1.2);
    ctx.bezierCurveTo(s * 0.08, s * 0.85, s * 0.05, s * 0.28, 0, 0);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = c.spot;
    ctx.beginPath();
    ctx.ellipse(s * 0.62, -s * 0.42, s * 0.16, s * 0.2, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "rgba(255,255,255,0.7)";
    ctx.beginPath();
    ctx.ellipse(s * 0.62, -s * 0.42, s * 0.07, s * 0.08, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  };

  wing(-1);
  wing(1);

  ctx.fillStyle = "#161410";
  ctx.beginPath();
  ctx.ellipse(0, s * 0.06, s * 0.11, s * 0.62, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(0, -s * 0.28, s * 0.16, s * 0.18, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#161410";
  ctx.lineWidth = 0.9;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(0, -s * 0.4);
  ctx.quadraticCurveTo(-s * 0.28, -s * 1.05, -s * 0.48, -s * 1.18);
  ctx.moveTo(0, -s * 0.4);
  ctx.quadraticCurveTo(s * 0.28, -s * 1.05, s * 0.48, -s * 1.18);
  ctx.stroke();
  ctx.fillStyle = "#161410";
  ctx.beginPath();
  ctx.arc(-s * 0.48, -s * 1.18, 1.4, 0, Math.PI * 2);
  ctx.arc(s * 0.48, -s * 1.18, 1.4, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawFlower(ctx: CanvasRenderingContext2D, p: Particle, t: number) {
  const s = p.size;
  const sway = Math.sin(t * 0.002 + p.phase) * 0.12;
  ctx.save();
  ctx.translate(p.x, p.y);
  ctx.rotate(sway);
  ctx.globalAlpha = p.alpha;
  ctx.strokeStyle = "rgba(90, 130, 80, 0.85)";
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(0, s * 1.4);
  ctx.quadraticCurveTo(-s * 0.15, s * 0.5, 0, s * 0.15);
  ctx.stroke();
  const palettes = [
    ["#E8C9D2", "#F4E4E8"],
    ["#F2D3C4", "#F6E7C1"],
    ["#CBB26A", "#F4E4E8"],
  ];
  const pair = palettes[Math.floor(p.z * palettes.length)] ?? palettes[0];
  const petals = 5;
  for (let i = 0; i < petals; i++) {
    ctx.save();
    ctx.rotate((i / petals) * Math.PI * 2);
    ctx.fillStyle = i % 2 === 0 ? pair[0] : pair[1];
    ctx.beginPath();
    ctx.ellipse(0, -s * 0.55, s * 0.28, s * 0.52, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  ctx.fillStyle = "#CBB26A";
  ctx.beginPath();
  ctx.arc(0, 0, s * 0.22, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "rgba(90, 60, 20, 0.45)";
  ctx.beginPath();
  ctx.arc(0, 0, s * 0.1, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawIceCream(ctx: CanvasRenderingContext2D, p: Particle) {
  const s = p.size;
  const scoops = [
    ["#F2D3C4", "#E8B4B8"],
    ["#F6E7C1", "#E5D5A5"],
    ["#D8F0E3", "#A8D4C0"],
  ];
  const pair = scoops[p.kind % scoops.length] ?? scoops[0];
  ctx.save();
  ctx.translate(p.x, p.y);
  ctx.rotate(p.rot);
  ctx.globalAlpha = p.alpha;

  ctx.fillStyle = "#D4A24A";
  ctx.beginPath();
  ctx.moveTo(-s * 0.32, s * 0.15);
  ctx.lineTo(s * 0.32, s * 0.15);
  ctx.lineTo(0, s * 1.15);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = "rgba(120, 70, 20, 0.35)";
  ctx.lineWidth = 0.8;
  ctx.beginPath();
  ctx.moveTo(-s * 0.16, s * 0.2);
  ctx.lineTo(0, s * 1.0);
  ctx.moveTo(s * 0.16, s * 0.2);
  ctx.lineTo(0, s * 1.0);
  ctx.stroke();

  ctx.fillStyle = pair[0];
  ctx.beginPath();
  ctx.arc(0, -s * 0.08, s * 0.4, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = pair[1];
  ctx.beginPath();
  ctx.arc(-s * 0.12, -s * 0.48, s * 0.32, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "rgba(255,255,255,0.45)";
  ctx.beginPath();
  ctx.arc(-s * 0.18, -s * 0.55, s * 0.1, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawSmallSun(ctx: CanvasRenderingContext2D, width: number, t: number) {
  const r = Math.min(20, width * 0.024);
  const cx = width - r * 3.4 - 28;
  const cy = 120;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(t * 0.00015);
  ctx.strokeStyle = "rgba(229, 213, 165, 0.75)";
  ctx.lineWidth = 1.4;
  ctx.lineCap = "round";
  for (let i = 0; i < 8; i++) {
    ctx.rotate(Math.PI / 4);
    ctx.beginPath();
    ctx.moveTo(0, r * 1.45);
    ctx.lineTo(0, r * 2.15);
    ctx.stroke();
  }
  const g = ctx.createRadialGradient(0, 0, 0, 0, 0, r);
  g.addColorStop(0, "#FFF3C4");
  g.addColorStop(1, "#E5D5A5");
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawSmallWaves(ctx: CanvasRenderingContext2D, hero: Box, t: number) {
  const h = Math.min(58, hero.h * 0.1);
  const top = hero.y + hero.h - h;
  ctx.save();
  ctx.beginPath();
  ctx.rect(hero.x, top - 10, hero.w, h + 10);
  ctx.clip();
  const layers = [
    { color: "rgba(150, 205, 210, 0.38)", amp: 6, len: 92, speed: 0.0018, y: 8 },
    { color: "rgba(80, 150, 160, 0.42)", amp: 5, len: 58, speed: 0.0025, y: 20 },
    { color: "rgba(45, 110, 125, 0.48)", amp: 3.5, len: 40, speed: 0.0032, y: 34 },
  ];
  for (const layer of layers) {
    ctx.beginPath();
    ctx.moveTo(hero.x, hero.y + hero.h);
    for (let x = 0; x <= hero.w; x += 5) {
      const y =
        top +
        layer.y +
        Math.sin((hero.x + x) / layer.len + t * layer.speed) * layer.amp;
      ctx.lineTo(hero.x + x, y);
    }
    ctx.lineTo(hero.x + hero.w, hero.y + hero.h);
    ctx.closePath();
    ctx.fillStyle = layer.color;
    ctx.fill();
  }
  ctx.strokeStyle = "rgba(232, 246, 248, 0.55)";
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  for (let x = 0; x <= hero.w; x += 5) {
    const y = top + 8 + Math.sin((hero.x + x) / 92 + t * 0.0018) * 6;
    if (x === 0) ctx.moveTo(hero.x + x, y);
    else ctx.lineTo(hero.x + x, y);
  }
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

function countFor(season: Season, small: boolean): number {
  const n =
    season === "payiz" ? 110 :
    season === "qis" ? 95 :
    season === "yaz" ? 28 :
    18;
  if (!small) return n;
  return season === "qis" ? Math.round(n * 0.95) : Math.round(n * 0.8);
}

export function startSeasonalScene(canvas: HTMLCanvasElement, initial: Season): SeasonalScene {
  const ctx = canvas.getContext("2d", { alpha: true });
  if (!ctx) {
    return { setSeason() {}, setEnabled() {}, setSlow() {}, destroy() {} };
  }

  let season = initial;
  let enabled = true;
  let slow = false;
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
    const view = window.visualViewport;
    const w = Math.max(1, Math.round(view?.width || canvas.clientWidth || window.innerWidth));
    const h = Math.max(1, Math.round(view?.height || canvas.clientHeight || window.innerHeight));
    if (w === builtFor.w && h === builtFor.h) return;
    builtFor = { w, h };
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.style.width = `${w}px`;
    canvas.style.height = `${h}px`;
    canvas.width = Math.max(1, Math.floor(w * dpr));
    canvas.height = Math.max(1, Math.floor(h * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    width = w;
    height = h;
    rebuild();
  };

  const rebuild = () => {
    particles = Array.from({ length: countFor(season, width < 768) }, () =>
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
    const dt = (dtMs / 16) * (slow ? 0.4 : 1);
    ctx.clearRect(0, 0, width, height);

    const hero = heroRect();
    if (season === "yay") {
      drawSmallSun(ctx, width, frame);
      if (hero && hero.y + hero.h > 40 && hero.y < height) {
        drawSmallWaves(ctx, hero, frame);
      }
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
          p.x += (p.vx + Math.sin(p.phase) * 0.9) * dt;
          p.y += (p.vy + Math.cos(p.phase * 0.7) * 0.45) * dt;
          if (p.x > width + 40) p.x = -30;
          if (p.x < -40) p.x = width + 20;
          if (p.y > height + 40) p.y = -30;
          if (p.y < -40) p.y = height + 20;
          p.alpha = fadeOutsideHero(hero, p.y, 0.95);
          drawButterfly(ctx, p, frame);
        } else if (p.kind === 3) {
          p.x += (p.vx + Math.sin(p.phase) * 0.15) * dt;
          p.y += p.vy * dt;
          wrap(p, width, height, season, random);
          p.alpha = fadeOutsideHero(hero, p.y, 0.95);
          drawFlower(ctx, p, frame);
        } else {
          p.x += (p.vx + Math.sin(p.phase) * 0.28) * dt;
          p.y += p.vy * dt;
          p.rot += p.spin * dt;
          wrap(p, width, height, season, random);
          p.alpha = fadeOutsideHero(hero, p.y, 0.45 + p.z * 0.4);
          drawPetal(ctx, p);
        }
      } else if (season === "yay") {
        p.phase += 0.012 * dt;
        p.x += (p.vx + Math.sin(p.phase) * 0.2) * dt;
        p.y += (p.vy + Math.cos(p.phase) * 0.18) * dt;
        p.rot += p.spin * dt;
        wrap(p, width, height, season, random);
        if (p.y < 88) p.y = 88;
        p.alpha = fadeOutsideHero(hero, p.y, 0.92);
        drawIceCream(ctx, p);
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
  window.visualViewport?.addEventListener("resize", onResize);
  window.visualViewport?.addEventListener("scroll", onResize);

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
    setSlow(value) {
      slow = value;
    },
    destroy() {
      running = false;
      cancelAnimationFrame(raf);
      window.clearTimeout(resizeTimer);
      window.removeEventListener("resize", onResize);
      window.visualViewport?.removeEventListener("resize", onResize);
      window.visualViewport?.removeEventListener("scroll", onResize);
      document.removeEventListener("visibilitychange", onVisibility);
    },
  };
}
