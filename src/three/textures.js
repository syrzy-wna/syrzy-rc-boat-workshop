import * as THREE from 'three';

function makeCanvas(w, h) {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  return { canvas, ctx: canvas.getContext('2d') };
}

function finalizeTexture(canvas, srgb = true) {
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

export function createCengalWoodTexture(dark = false) {
  const { canvas, ctx } = makeCanvas(512, 256);
  ctx.fillStyle = dark ? '#4d2812' : '#7c431a';
  ctx.fillRect(0, 0, 512, 256);

  // Fine wood grain streaks
  for (let i = 0; i < 90; i++) {
    const y = (i / 90) * 256;
    ctx.strokeStyle = i % 3 === 0
      ? (dark ? 'rgba(30, 14, 5, 0.35)' : 'rgba(65, 30, 8, 0.28)')
      : (dark ? 'rgba(128, 72, 32, 0.20)' : 'rgba(176, 108, 48, 0.22)');
    ctx.lineWidth = 1 + (i % 4) * 0.6;
    ctx.beginPath();
    ctx.moveTo(0, y);
    for (let x = 0; x <= 512; x += 32) {
      ctx.lineTo(x, y + Math.sin(x * 0.025 + i * 0.7) * 2.2);
    }
    ctx.stroke();
  }

  // Plank seams
  ctx.strokeStyle = 'rgba(20, 8, 2, 0.45)';
  ctx.lineWidth = 1.5;
  for (let p = 1; p < 5; p++) {
    const py = (p / 5) * 256;
    ctx.beginPath();
    ctx.moveTo(0, py);
    ctx.lineTo(512, py);
    ctx.stroke();
  }

  const tex = finalizeTexture(canvas, true);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

function drawAwanLaratMotif(ctx, x, y, scale, flipX = false) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(flipX ? -scale : scale, scale);

  // Dark carved outline backing
  ctx.fillStyle = '#0f172a';
  ctx.beginPath();
  ctx.ellipse(38, 0, 44, 16, 0, 0, Math.PI * 2);
  ctx.fill();

  // Flowing turquoise & crimson scrollwork curls
  ctx.lineCap = 'round';
  const curls = [
    { cx: 14, cy: 0, r: 10, col: '#38bdf8' },
    { cx: 34, cy: -3, r: 11, col: '#ef4444' },
    { cx: 56, cy: 1, r: 9, col: '#fbbf24' },
    { cx: 72, cy: -1, r: 6, col: '#f8fafc' }
  ];
  curls.forEach((c) => {
    ctx.strokeStyle = c.col;
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.arc(c.cx, c.cy, c.r, 0.2, Math.PI * 1.65);
    ctx.stroke();
    ctx.fillStyle = '#f8fafc';
    ctx.beginPath();
    ctx.arc(c.cx + 2, c.cy, 2.2, 0, Math.PI * 2);
    ctx.fill();
  });

  ctx.restore();
}

export function createPayangSideTexture() {
  const { canvas, ctx } = makeCanvas(1024, 256);

  // Warm varnished cengal base
  const grad = ctx.createLinearGradient(0, 0, 0, 256);
  grad.addColorStop(0, '#8d4c1c');
  grad.addColorStop(0.55, '#7a3f15');
  grad.addColorStop(1, '#5d2d0d');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1024, 256);

  // Wood grain lines
  for (let i = 0; i < 60; i++) {
    const y = (i / 60) * 256;
    ctx.strokeStyle = 'rgba(42, 18, 4, 0.24)';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(1024, y + Math.sin(i) * 3);
    ctx.stroke();
  }

  // UV v=1 is sheer (top), v=0 is chine (bottom). In canvas y=0 is top (sheer), y=256 is bottom (chine).
  // Sky-blue upper gunwale band
  ctx.fillStyle = '#1888cc';
  ctx.fillRect(0, 14, 1024, 42);

  // Crisp white/black/red pin stripes below gunwale band
  ctx.fillStyle = '#0f172a';
  ctx.fillRect(0, 56, 1024, 4);
  ctx.fillStyle = '#f8fafc';
  ctx.fillRect(0, 60, 1024, 6);
  ctx.fillStyle = '#dc2626';
  ctx.fillRect(0, 66, 1024, 7);

  // Lower waterline white/crimson accent along chine
  ctx.fillStyle = '#f8fafc';
  ctx.fillRect(0, 206, 1024, 7);
  ctx.fillStyle = '#c81e1e';
  ctx.fillRect(0, 213, 1024, 43);

  // Traditional Awan Larat floral scrollwork near bow & stern
  drawAwanLaratMotif(ctx, 90, 118, 1.35, false);
  drawAwanLaratMotif(ctx, 934, 118, 1.35, true);

  return finalizeTexture(canvas, true);
}

export function createKolekSideTexture() {
  const { canvas, ctx } = makeCanvas(1024, 256);

  // Deep dark varnished cengal hull (matching 10-Kolek-Lincang-siap.jpg)
  const grad = ctx.createLinearGradient(0, 0, 0, 256);
  grad.addColorStop(0, '#5a2d12');
  grad.addColorStop(0.5, '#46210c');
  grad.addColorStop(1, '#361808');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1024, 256);

  for (let i = 0; i < 64; i++) {
    const y = (i / 64) * 256;
    ctx.strokeStyle = i % 2 === 0 ? 'rgba(22, 8, 2, 0.34)' : 'rgba(130, 72, 30, 0.16)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(1024, y);
    ctx.stroke();
  }

  // Crisp gold/dark gunwale trim line
  ctx.fillStyle = '#783f18';
  ctx.fillRect(0, 0, 1024, 14);

  // Signature Kolek Lincang sky-blue & white waterline accent stripe above crimson lower hull
  ctx.fillStyle = '#0ea5e9';
  ctx.fillRect(0, 178, 1024, 15);
  ctx.fillStyle = '#f8fafc';
  ctx.fillRect(0, 193, 1024, 9);
  ctx.fillStyle = '#b91c1c';
  ctx.fillRect(0, 202, 1024, 54);

  return finalizeTexture(canvas, true);
}

function drawStar(ctx, cx, cy, outerR, innerR, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const r = i % 2 === 0 ? outerR : innerR;
    const angle = -Math.PI / 2 + (i * Math.PI) / 5;
    const x = cx + Math.cos(angle) * r;
    const y = cy + Math.sin(angle) * r;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
  ctx.fill();
}

export function createLibertySponsonTexture(flipDir = false) {
  const { canvas, ctx } = makeCanvas(1024, 256);

  // Deep midnight navy sponson paint (matching 12-Liberty-siap.jpg)
  const grad = ctx.createLinearGradient(0, 0, 0, 256);
  grad.addColorStop(0, '#0d2244');
  grad.addColorStop(0.5, '#091832');
  grad.addColorStop(1, '#061024');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1024, 256);

  // Subtle top white deck lip edge
  ctx.fillStyle = '#e2e8f0';
  ctx.fillRect(0, 0, 1024, 14);

  ctx.save();
  if (flipDir) {
    ctx.translate(1024, 0);
    ctx.scale(-1, 1);
  }

  // Forward white badge with bold #1 race number (u around 0.25..0.37)
  const bx = 265;
  const by = 64;
  const bw = 96;
  const bh = 120;
  ctx.fillStyle = '#f8fafc';
  ctx.beginPath();
  ctx.roundRect(bx, by, bw, bh, 10);
  ctx.fill();
  ctx.strokeStyle = '#0f172a';
  ctx.lineWidth = 4;
  ctx.strokeRect(bx + 5, by + 5, bw - 10, bh - 10);

  ctx.fillStyle = '#0b162a';
  ctx.font = '900 88px Inter, Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('1', bx + bw / 2, by + bh / 2 + 4);

  // Crimson racing stripe with white border & crisp 5-point stars running aft
  const sx = 372;
  const sy = 90;
  const sw = 610;
  const sh = 66;
  ctx.fillStyle = '#f8fafc';
  ctx.fillRect(sx, sy - 5, sw, sh + 10);
  ctx.fillStyle = '#c81e2b';
  ctx.fillRect(sx, sy, sw, sh);

  for (let i = 0; i < 12; i++) {
    drawStar(ctx, sx + 28 + i * 49, sy + sh / 2, 13, 5.4, '#f8fafc');
  }

  ctx.restore();
  return finalizeTexture(canvas, true);
}

export function createPlyTexture() {
  const { canvas, ctx } = makeCanvas(256, 256);
  ctx.fillStyle = '#d7b485';
  ctx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 42; i++) {
    ctx.strokeStyle = i % 2 === 0 ? 'rgba(135, 92, 46, 0.18)' : 'rgba(245, 224, 190, 0.2)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(0, (i / 42) * 256);
    ctx.lineTo(256, (i / 42) * 256 + Math.sin(i) * 2);
    ctx.stroke();
  }
  return finalizeTexture(canvas, true);
}
