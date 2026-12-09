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

export function drawFlagDecalOnCanvas(ctx, flagId, x, y, w, h) {
  if (!flagId || flagId === 'none') return;
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, w, h);
  ctx.clip();

  if (flagId === 'terengganu') {
    // White outer border, black inner field, white crescent & 5-point star
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(x, y, w, h);
    const padX = w * 0.16;
    const padY = h * 0.16;
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(x + padX, y + padY, w - padX * 1.4, h - padY * 2);
    const cx = x + w * 0.48;
    const cy = y + h * 0.5;
    ctx.fillStyle = '#f8fafc';
    ctx.beginPath();
    ctx.arc(cx, cy, h * 0.24, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#0f172a';
    ctx.beginPath();
    ctx.arc(cx + h * 0.08, cy, h * 0.19, 0, Math.PI * 2);
    ctx.fill();
    drawStar(ctx, cx + h * 0.16, cy, h * 0.11, h * 0.045, '#f8fafc');
  } else if (flagId === 'malaysia') {
    const sh = h / 14;
    for (let i = 0; i < 14; i++) {
      ctx.fillStyle = i % 2 === 0 ? '#dc2626' : '#f8fafc';
      ctx.fillRect(x, y + i * sh, w, sh + 0.5);
    }
    ctx.fillStyle = '#1e3a8a';
    ctx.fillRect(x, y, w * 0.52, sh * 8);
    ctx.fillStyle = '#facc15';
    ctx.beginPath();
    ctx.arc(x + w * 0.21, y + sh * 4, sh * 2.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#1e3a8a';
    ctx.beginPath();
    ctx.arc(x + w * 0.25, y + sh * 4, sh * 2.0, 0, Math.PI * 2);
    ctx.fill();
    drawStar(ctx, x + w * 0.34, y + sh * 4, sh * 1.45, sh * 0.65, '#facc15');
  } else if (flagId === 'usa') {
    const sh = h / 13;
    for (let i = 0; i < 13; i++) {
      ctx.fillStyle = i % 2 === 0 ? '#c81e2b' : '#f8fafc';
      ctx.fillRect(x, y + i * sh, w, sh + 0.5);
    }
    ctx.fillStyle = '#0f295c';
    ctx.fillRect(x, y, w * 0.44, sh * 7);
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 4; c++) {
        drawStar(ctx, x + w * (0.07 + c * 0.095), y + h * (0.11 + r * 0.16), h * 0.045, h * 0.02, '#f8fafc');
      }
    }
  } else if (flagId === 'checkered') {
    const cols = 6;
    const rows = 4;
    const cw = w / cols;
    const ch = h / rows;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        ctx.fillStyle = (r + c) % 2 === 0 ? '#0f172a' : '#f8fafc';
        ctx.fillRect(x + c * cw, y + r * ch, cw + 0.5, ch + 0.5);
      }
    }
  }

  ctx.strokeStyle = 'rgba(255,255,255,0.65)';
  ctx.lineWidth = 2;
  ctx.strokeRect(x + 1, y + 1, w - 2, h - 2);
  ctx.restore();
}

function drawBmwMStripes(ctx, x, y, w, h) {
  // Iconic light blue, royal blue, and motorsport red diagonal slash bands
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, w, h);
  ctx.clip();

  const colors = ['#00a0e3', '#1d3c85', '#e11d2e'];
  const bandW = 54;
  const startX = x + w * 0.16;
  colors.forEach((col, i) => {
    ctx.fillStyle = col;
    ctx.beginPath();
    const ox = startX + i * bandW;
    ctx.moveTo(ox, y + h);
    ctx.lineTo(ox + bandW - 2, y + h);
    ctx.lineTo(ox + bandW + 70, y);
    ctx.lineTo(ox + 72, y);
    ctx.closePath();
    ctx.fill();
  });

  // Clean horizontal motorsport speed lines extending aft
  const stripH = 14;
  const sy = y + h * 0.52;
  colors.forEach((col, i) => {
    ctx.fillStyle = col;
    ctx.fillRect(startX + 120, sy + i * stripH, w * 0.7, stripH);
  });

  ctx.restore();
}

export function createCengalWoodTexture(dark = false, tintHex = null) {
  const { canvas, ctx } = makeCanvas(512, 256);
  ctx.fillStyle = tintHex || (dark ? '#4d2812' : '#7c431a');
  ctx.fillRect(0, 0, 512, 256);

  for (let i = 0; i < 90; i++) {
    const y = (i / 90) * 256;
    ctx.strokeStyle = i % 3 === 0
      ? 'rgba(22, 10, 4, 0.28)'
      : 'rgba(255, 220, 175, 0.12)';
    ctx.lineWidth = 1 + (i % 4) * 0.6;
    ctx.beginPath();
    ctx.moveTo(0, y);
    for (let x = 0; x <= 512; x += 32) {
      ctx.lineTo(x, y + Math.sin(x * 0.025 + i * 0.7) * 2.2);
    }
    ctx.stroke();
  }

  ctx.strokeStyle = 'rgba(20, 8, 2, 0.35)';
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

function drawAwanLaratMotif(ctx, x, y, scale, flipX = false, accentColor = '#38bdf8') {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(flipX ? -scale : scale, scale);

  ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
  ctx.beginPath();
  ctx.ellipse(38, 0, 44, 16, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.lineCap = 'round';
  const curls = [
    { cx: 14, cy: 0, r: 10, col: accentColor },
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
  const grad = ctx.createLinearGradient(0, 0, 0, 256);
  grad.addColorStop(0, '#8d4c1c');
  grad.addColorStop(0.55, '#7a3f15');
  grad.addColorStop(1, '#5d2d0d');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1024, 256);

  for (let i = 0; i < 60; i++) {
    const y = (i / 60) * 256;
    ctx.strokeStyle = 'rgba(42, 18, 4, 0.24)';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(1024, y + Math.sin(i) * 3);
    ctx.stroke();
  }

  ctx.fillStyle = '#1888cc';
  ctx.fillRect(0, 14, 1024, 42);
  ctx.fillStyle = '#0f172a';
  ctx.fillRect(0, 56, 1024, 4);
  ctx.fillStyle = '#f8fafc';
  ctx.fillRect(0, 60, 1024, 6);
  ctx.fillStyle = '#dc2626';
  ctx.fillRect(0, 66, 1024, 7);
  ctx.fillStyle = '#f8fafc';
  ctx.fillRect(0, 206, 1024, 7);
  ctx.fillStyle = '#c81e1e';
  ctx.fillRect(0, 213, 1024, 43);

  drawAwanLaratMotif(ctx, 90, 118, 1.35, false);
  drawAwanLaratMotif(ctx, 934, 118, 1.35, true);

  return finalizeTexture(canvas, true);
}

export function createKolekSideTexture() {
  const { canvas, ctx } = makeCanvas(1024, 256);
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

  ctx.fillStyle = '#783f18';
  ctx.fillRect(0, 0, 1024, 14);
  ctx.fillStyle = '#0ea5e9';
  ctx.fillRect(0, 178, 1024, 15);
  ctx.fillStyle = '#f8fafc';
  ctx.fillRect(0, 193, 1024, 9);
  ctx.fillStyle = '#b91c1c';
  ctx.fillRect(0, 202, 1024, 54);

  return finalizeTexture(canvas, true);
}

export function createCustomWarisanSideTexture(boatId, design) {
  if (!design) {
    return boatId === 'payang' ? createPayangSideTexture() : createKolekSideTexture();
  }

  const { canvas, ctx } = makeCanvas(1024, 256);
  const hullColor = design.hullColor || '#5a2d12';
  const stripeColor = design.stripeColor || '#1888cc';
  const deckColor = design.deckColor || '#9b5b26';
  const isWood = design.preset === 'warisan' || design.preset === 'cengal';

  ctx.fillStyle = hullColor;
  ctx.fillRect(0, 0, 1024, 256);

  if (isWood) {
    for (let i = 0; i < 64; i++) {
      const y = (i / 64) * 256;
      ctx.strokeStyle = i % 2 === 0 ? 'rgba(15, 6, 2, 0.25)' : 'rgba(255, 224, 180, 0.10)';
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(1024, y);
      ctx.stroke();
    }
  }

  // Gunwale lip tint from deckColor
  ctx.fillStyle = deckColor;
  ctx.fillRect(0, 0, 1024, 16);

  if (design.preset === 'bmw-m') {
    drawBmwMStripes(ctx, 0, 16, 1024, 196);
  } else {
    // Upper accent band & crisp waterline stripe
    ctx.fillStyle = stripeColor;
    ctx.fillRect(0, 20, 1024, 34);
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(0, 56, 1024, 5);

    ctx.fillStyle = stripeColor;
    ctx.fillRect(0, 178, 1024, 16);
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(0, 194, 1024, 8);
    ctx.fillStyle = '#b91c1c';
    ctx.fillRect(0, 202, 1024, 54);
  }

  if (boatId === 'payang') {
    drawAwanLaratMotif(ctx, 90, 118, 1.28, false, stripeColor);
    drawAwanLaratMotif(ctx, 934, 118, 1.28, true, stripeColor);
  }

  // Boat number badge forward-midships
  const numText = (design.boatNumber || '').trim();
  if (numText) {
    ctx.fillStyle = '#f8fafc';
    ctx.beginPath();
    ctx.roundRect(240, 74, 86, 76, 8);
    ctx.fill();
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 3;
    ctx.strokeRect(244, 78, 78, 68);
    ctx.fillStyle = '#0b162a';
    ctx.font = '900 50px Inter, Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(numText.slice(0, 4), 283, 113);
  }

  // Boat Name text midships
  const nameText = (design.boatName || '').trim();
  if (nameText) {
    ctx.font = '800 38px Inter, Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.lineWidth = 6;
    ctx.strokeStyle = 'rgba(7, 12, 20, 0.85)';
    ctx.strokeText(nameText.toUpperCase().slice(0, 18), 535, 116);
    ctx.fillStyle = '#f8fafc';
    ctx.fillText(nameText.toUpperCase().slice(0, 18), 535, 116);
  }

  // Flag Decal aft
  if (design.flag && design.flag !== 'none') {
    drawFlagDecalOnCanvas(ctx, design.flag, 740, 82, 106, 66);
  }

  return finalizeTexture(canvas, true);
}

export function createLibertySponsonTexture(flipDir = false, design = null) {
  const { canvas, ctx } = makeCanvas(1024, 256);

  const hullColor = design?.hullColor || '#091832';
  const stripeColor = design?.stripeColor || '#c81e2b';
  const deckColor = design?.deckColor || '#e2e8f0';
  const numText = (design?.boatNumber ?? '1').trim() || '1';
  const nameText = (design?.boatName ?? 'LIBERTY').trim();
  const flagId = design?.flag ?? 'none';

  ctx.fillStyle = hullColor;
  ctx.fillRect(0, 0, 1024, 256);

  // Subtle top deck lip edge
  ctx.fillStyle = deckColor;
  ctx.fillRect(0, 0, 1024, 16);

  ctx.save();
  if (flipDir) {
    ctx.translate(1024, 0);
    ctx.scale(-1, 1);
  }

  if (design?.preset === 'bmw-m') {
    drawBmwMStripes(ctx, 200, 16, 824, 240);
  } else {
    // Racing stripe with white border & stars
    const sx = 372;
    const sy = 90;
    const sw = 610;
    const sh = 66;
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(sx, sy - 5, sw, sh + 10);
    ctx.fillStyle = stripeColor;
    ctx.fillRect(sx, sy, sw, sh);

    if (!design || design.preset === 'biru-laut' || stripeColor === '#c81e2b') {
      for (let i = 0; i < 10; i++) {
        drawStar(ctx, sx + 28 + i * 49, sy + sh / 2, 12, 5, '#f8fafc');
      }
    }
  }

  // Forward white badge with bold racing number
  const bx = 258;
  const by = 64;
  const bw = 102;
  const bh = 120;
  ctx.fillStyle = '#f8fafc';
  ctx.beginPath();
  ctx.roundRect(bx, by, bw, bh, 10);
  ctx.fill();
  ctx.strokeStyle = '#0f172a';
  ctx.lineWidth = 4;
  ctx.strokeRect(bx + 5, by + 5, bw - 10, bh - 10);

  ctx.fillStyle = '#0b162a';
  ctx.font = numText.length > 2 ? '900 54px Inter, Arial, sans-serif' : '900 84px Inter, Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(numText.slice(0, 4), bx + bw / 2, by + bh / 2 + 4);

  // Boat Name along stripe / flank
  if (nameText) {
    ctx.font = '800 36px Inter, Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.lineWidth = 6;
    ctx.strokeStyle = 'rgba(7, 12, 20, 0.88)';
    ctx.strokeText(nameText.toUpperCase().slice(0, 18), 640, 52);
    ctx.fillStyle = '#f8fafc';
    ctx.fillText(nameText.toUpperCase().slice(0, 18), 640, 52);
  }

  // Flag decal aft on sponson
  if (flagId && flagId !== 'none') {
    drawFlagDecalOnCanvas(ctx, flagId, 862, 86, 114, 72);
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
