import { soundEngine } from '../audio/soundEngine.js';
import {
  BATTERY_OPTIONS,
  COLOR_SWATCHES,
  ESC_OPTIONS,
  FLAG_DECALS,
  LIVERY_PRESETS,
  MOTOR_OPTIONS,
  PROP_OPTIONS,
  estimateSetupPerformance
} from '../data/customise.js';
import {
  getSavedDesign,
  getSavedMotorSetup,
  resetBoatDesign,
  saveBoatDesign,
  saveMotorSetup,
  setSelectedRaceBoatId
} from '../state/store.js';
import { showToast } from './toast.js';

function escXml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function buildFlagSvgMarkup(flagId, x, y, w, h) {
  if (!flagId || flagId === 'none') return '';
  if (flagId === 'terengganu') {
    const padX = (w * 0.16).toFixed(2);
    const padY = (h * 0.16).toFixed(2);
    const iw = (w - w * 0.24).toFixed(2);
    const ih = (h - h * 0.32).toFixed(2);
    const cx = (x + w * 0.48).toFixed(2);
    const cy = (y + h * 0.5).toFixed(2);
    const r1 = (h * 0.24).toFixed(2);
    const r2 = (h * 0.19).toFixed(2);
    const cx2 = (x + w * 0.48 + h * 0.08).toFixed(2);
    return `
      <g>
        <rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#ffffff" stroke="#0f172a" stroke-width="0.4"/>
        <rect x="${(x + Number(padX)).toFixed(2)}" y="${(y + Number(padY)).toFixed(2)}" width="${iw}" height="${ih}" fill="#0f172a"/>
        <circle cx="${cx}" cy="${cy}" r="${r1}" fill="#ffffff"/>
        <circle cx="${cx2}" cy="${cy}" r="${r2}" fill="#0f172a"/>
        <polygon points="${(Number(cx2) + 2.6).toFixed(2)},${(Number(cy) - 2.4).toFixed(2)} ${(Number(cx2) + 3.4).toFixed(2)},${(Number(cy) - 0.6).toFixed(2)} ${(Number(cx2) + 5.2).toFixed(2)},${(Number(cy) - 0.6).toFixed(2)} ${(Number(cx2) + 3.8).toFixed(2)},${(Number(cy) + 0.6).toFixed(2)} ${(Number(cx2) + 4.3).toFixed(2)},${(Number(cy) + 2.4).toFixed(2)} ${(Number(cx2) + 2.6).toFixed(2)},${(Number(cy) + 1.3).toFixed(2)} ${(Number(cx2) + 0.9).toFixed(2)},${(Number(cy) + 2.4).toFixed(2)} ${(Number(cx2) + 1.4).toFixed(2)},${(Number(cy) + 0.6).toFixed(2)} ${(Number(cx2) + 0.0).toFixed(2)},${(Number(cy) - 0.6).toFixed(2)} ${(Number(cx2) + 1.8).toFixed(2)},${(Number(cy) - 0.6).toFixed(2)}" fill="#ffffff"/>
      </g>
    `;
  }
  if (flagId === 'malaysia') {
    const sh = h / 14;
    let stripes = '';
    for (let i = 0; i < 14; i++) {
      stripes += `<rect x="${x}" y="${(y + i * sh).toFixed(2)}" width="${w}" height="${(sh + 0.1).toFixed(2)}" fill="${i % 2 === 0 ? '#dc2626' : '#ffffff'}"/>`;
    }
    return `
      <g>
        ${stripes}
        <rect x="${x}" y="${y}" width="${(w * 0.52).toFixed(2)}" height="${(sh * 8).toFixed(2)}" fill="#1e3a8a"/>
        <circle cx="${(x + w * 0.22).toFixed(2)}" cy="${(y + sh * 4).toFixed(2)}" r="${(sh * 2.5).toFixed(2)}" fill="#facc15"/>
        <circle cx="${(x + w * 0.27).toFixed(2)}" cy="${(y + sh * 4).toFixed(2)}" r="${(sh * 2.0).toFixed(2)}" fill="#1e3a8a"/>
        <circle cx="${(x + w * 0.35).toFixed(2)}" cy="${(y + sh * 4).toFixed(2)}" r="${(sh * 1.1).toFixed(2)}" fill="#facc15"/>
        <rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="#0f172a" stroke-width="0.4"/>
      </g>
    `;
  }
  if (flagId === 'usa') {
    const sh = h / 13;
    let stripes = '';
    for (let i = 0; i < 13; i++) {
      stripes += `<rect x="${x}" y="${(y + i * sh).toFixed(2)}" width="${w}" height="${(sh + 0.1).toFixed(2)}" fill="${i % 2 === 0 ? '#c81e2b' : '#ffffff'}"/>`;
    }
    return `
      <g>
        ${stripes}
        <rect x="${x}" y="${y}" width="${(w * 0.44).toFixed(2)}" height="${(sh * 7).toFixed(2)}" fill="#0f295c"/>
        <circle cx="${(x + w * 0.12).toFixed(2)}" cy="${(y + h * 0.16).toFixed(2)}" r="1" fill="#fff"/>
        <circle cx="${(x + w * 0.22).toFixed(2)}" cy="${(y + h * 0.16).toFixed(2)}" r="1" fill="#fff"/>
        <circle cx="${(x + w * 0.32).toFixed(2)}" cy="${(y + h * 0.16).toFixed(2)}" r="1" fill="#fff"/>
        <circle cx="${(x + w * 0.17).toFixed(2)}" cy="${(y + h * 0.34).toFixed(2)}" r="1" fill="#fff"/>
        <circle cx="${(x + w * 0.27).toFixed(2)}" cy="${(y + h * 0.34).toFixed(2)}" r="1" fill="#fff"/>
        <rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="#0f172a" stroke-width="0.4"/>
      </g>
    `;
  }
  // checkered
  let cells = '';
  const cw = w / 6;
  const ch = h / 4;
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 6; c++) {
      cells += `<rect x="${(x + c * cw).toFixed(2)}" y="${(y + r * ch).toFixed(2)}" width="${cw.toFixed(2)}" height="${ch.toFixed(2)}" fill="${(r + c) % 2 === 0 ? '#0f172a' : '#ffffff'}"/>`;
    }
  }
  return `<g>${cells}<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="#0f172a" stroke-width="0.4"/></g>`;
}

export function generateDecalSheetSvg(boat, design) {
  const safeName = escXml((design.boatName || boat.name).toUpperCase().slice(0, 18));
  const safeNum = escXml((design.boatNumber || '1').slice(0, 4));
  const stripe = escXml(design.stripeColor || '#1888cc');
  const hull = escXml(design.hullColor || '#0a1c3a');

  const stripeBlock =
    design.preset === 'bmw-m'
      ? `
      <rect x="14" y="132" width="269" height="7" fill="#00a0e3"/>
      <rect x="14" y="140" width="269" height="7" fill="#1d3c85"/>
      <rect x="14" y="148" width="269" height="7" fill="#e11d2e"/>
      <rect x="14" y="160" width="269" height="7" fill="#00a0e3"/>
      <rect x="14" y="168" width="269" height="7" fill="#1d3c85"/>
      <rect x="14" y="176" width="269" height="7" fill="#e11d2e"/>
    `
      : `
      <rect x="14" y="136" width="269" height="10" fill="${stripe}"/>
      <rect x="14" y="150" width="269" height="6" fill="${hull}"/>
      <rect x="14" y="162" width="269" height="10" fill="${stripe}"/>
      <rect x="14" y="176" width="269" height="6" fill="${hull}"/>
    `;

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="297mm" height="210mm" viewBox="0 0 297 210">
  <rect x="0" y="0" width="297" height="210" fill="#ffffff"/>
  <rect x="8" y="8" width="281" height="194" fill="none" stroke="#94a3b8" stroke-width="0.35" stroke-dasharray="2,1.5"/>

  <text x="14" y="15.5" font-family="Arial, sans-serif" font-size="4.4" font-weight="bold" fill="#0f172a">
    SYRZY WORKSHOP · 1:1 A4 DECAL SHEET · ${escXml(boat.fullName.toUpperCase())} (80cm)
  </text>
  <text x="283" y="15.5" text-anchor="end" font-family="Arial, sans-serif" font-size="3.4" fill="#475569">
    Print A4 Landscape 100% · Water-slide / Vinyl
  </text>

  <!-- Port & Starboard Boat Name Banners -->
  <rect x="14" y="24" width="172" height="28" rx="3" fill="${hull}" stroke="#0f172a" stroke-width="0.4"/>
  <text x="100" y="42" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" font-weight="900" fill="#ffffff" letter-spacing="1.2">${safeName}</text>
  <text x="14" y="56" font-family="Arial, sans-serif" font-size="3.2" fill="#475569">Port Hull Name (172 × 28 mm)</text>

  <rect x="14" y="62" width="172" height="28" rx="3" fill="${hull}" stroke="#0f172a" stroke-width="0.4"/>
  <text x="100" y="80" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" font-weight="900" fill="#ffffff" letter-spacing="1.2">${safeName}</text>
  <text x="14" y="94" font-family="Arial, sans-serif" font-size="3.2" fill="#475569">Starboard Hull Name (172 × 28 mm)</text>

  <!-- Port & Starboard Race Number Badges -->
  <rect x="196" y="24" width="38" height="44" rx="4" fill="#ffffff" stroke="#0f172a" stroke-width="1"/>
  <text x="215" y="53" text-anchor="middle" font-family="Arial, sans-serif" font-size="22" font-weight="900" fill="#0f172a">${safeNum}</text>

  <rect x="242" y="24" width="38" height="44" rx="4" fill="#ffffff" stroke="#0f172a" stroke-width="1"/>
  <text x="261" y="53" text-anchor="middle" font-family="Arial, sans-serif" font-size="22" font-weight="900" fill="#0f172a">${safeNum}</text>

  <!-- Vector Flag Decals -->
  ${buildFlagSvgMarkup(design.flag, 196, 76, 40, 25)}
  ${buildFlagSvgMarkup(design.flag, 242, 76, 40, 25)}

  <!-- Compact Bow/Deck Name Tags -->
  <rect x="14" y="102" width="110" height="18" rx="2" fill="#ffffff" stroke="${stripe}" stroke-width="0.8"/>
  <text x="69" y="114" text-anchor="middle" font-family="Arial, sans-serif" font-size="8.5" font-weight="bold" fill="#0f172a">${safeName} #${safeNum}</text>
  <rect x="132" y="102" width="110" height="18" rx="2" fill="#ffffff" stroke="${stripe}" stroke-width="0.8"/>
  <text x="187" y="114" text-anchor="middle" font-family="Arial, sans-serif" font-size="8.5" font-weight="bold" fill="#0f172a">${safeName} #${safeNum}</text>

  <!-- Accent Stripes -->
  <text x="14" y="129" font-family="Arial, sans-serif" font-size="3.5" font-weight="bold" fill="#475569">MATCHING HULL &amp; DECK STRIPES (269 mm)</text>
  ${stripeBlock}

  <!-- 100mm Calibration Bar -->
  <rect x="14" y="191" width="100" height="3.2" fill="#0f172a"/>
  <text x="14" y="189.5" font-family="Arial, sans-serif" font-size="3.4" font-weight="bold" fill="#0f172a">100mm — verify actual size with ruler</text>
  <text x="283" y="194" text-anchor="end" font-family="Arial, sans-serif" font-size="3.4" fill="#475569">Preset: ${escXml(design.preset || 'custom')}</text>
</svg>`;
}

function triggerFileDownload(filename, href) {
  const a = document.createElement('a');
  a.href = href;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
}

export function renderCustomisePanel(mountEl, boat, { onPreviewDesign, onCapturePng }) {
  let design = getSavedDesign(boat);
  let setup = getSavedMotorSetup(boat);

  function notifyDesignChange() {
    if (onPreviewDesign) onPreviewDesign(design);
  }

  function render() {
    const perf = estimateSetupPerformance(boat, setup);

    mountEl.innerHTML = `
      <div class="customise-grid">
        <!-- LEFT COLUMN: LIVERY DESIGNER -->
        <div class="cust-section">
          <div class="cust-head">
            <div>
              <h3>Livery Designer</h3>
              <p>Live 3D preview · updates hull, stripes, deck, name &amp; decals instantly</p>
            </div>
          </div>

          <div class="cust-field">
            <label class="cust-label">Livery Presets</label>
            <div class="cust-pill-row">
              ${LIVERY_PRESETS.map(
                (p) => `
                  <button
                    type="button"
                    class="cust-preset-btn ${design.preset === p.id ? 'active' : ''}"
                    data-preset-id="${p.id}"
                  >
                    <span class="preset-dot" style="background:${p.hullColor};border-color:${p.stripeColor};"></span>
                    <span>${p.label}</span>
                  </button>
                `
              ).join('')}
            </div>
          </div>

          <div class="cust-colors-grid">
            <div class="cust-color-box">
              <label class="cust-label" for="custHullColor">Hull Colour</label>
              <div class="color-picker-row">
                <input type="color" id="custHullColor" class="color-native" value="${design.hullColor}" />
                <span class="mono color-hex">${design.hullColor.toUpperCase()}</span>
              </div>
              <div class="swatch-row">
                ${COLOR_SWATCHES.map(
                  (c) => `
                    <button type="button" class="swatch-btn ${design.hullColor.toLowerCase() === c ? 'active' : ''}" data-color-target="hullColor" data-color-val="${c}" style="background:${c};" aria-label="Hull ${c}"></button>
                  `
                ).join('')}
              </div>
            </div>

            <div class="cust-color-box">
              <label class="cust-label" for="custStripeColor">Stripe Colour</label>
              <div class="color-picker-row">
                <input type="color" id="custStripeColor" class="color-native" value="${design.stripeColor}" />
                <span class="mono color-hex">${design.stripeColor.toUpperCase()}</span>
              </div>
              <div class="swatch-row">
                ${COLOR_SWATCHES.map(
                  (c) => `
                    <button type="button" class="swatch-btn ${design.stripeColor.toLowerCase() === c ? 'active' : ''}" data-color-target="stripeColor" data-color-val="${c}" style="background:${c};" aria-label="Stripe ${c}"></button>
                  `
                ).join('')}
              </div>
            </div>

            <div class="cust-color-box">
              <label class="cust-label" for="custDeckColor">Deck Colour</label>
              <div class="color-picker-row">
                <input type="color" id="custDeckColor" class="color-native" value="${design.deckColor}" />
                <span class="mono color-hex">${design.deckColor.toUpperCase()}</span>
              </div>
              <div class="swatch-row">
                ${COLOR_SWATCHES.map(
                  (c) => `
                    <button type="button" class="swatch-btn ${design.deckColor.toLowerCase() === c ? 'active' : ''}" data-color-target="deckColor" data-color-val="${c}" style="background:${c};" aria-label="Deck ${c}"></button>
                  `
                ).join('')}
              </div>
            </div>
          </div>

          <div class="cust-inputs-row">
            <div class="cust-field" style="flex:2 1 180px;">
              <label class="cust-label" for="custBoatName">Boat Name</label>
              <input type="text" id="custBoatName" class="cust-text-input" maxlength="18" value="${escXml(design.boatName)}" placeholder="e.g. TERENGGANU" />
            </div>
            <div class="cust-field" style="flex:1 1 100px;">
              <label class="cust-label" for="custBoatNum">Boat Number</label>
              <input type="text" id="custBoatNum" class="cust-text-input mono" maxlength="4" value="${escXml(design.boatNumber)}" placeholder="1" />
            </div>
          </div>

          <div class="cust-field">
            <label class="cust-label">Flag Decal</label>
            <div class="cust-pill-row">
              ${FLAG_DECALS.map(
                (f) => `
                  <button
                    type="button"
                    class="cust-choice-btn ${design.flag === f.id ? 'active' : ''}"
                    data-flag-id="${f.id}"
                  >
                    ${f.label}
                  </button>
                `
              ).join('')}
            </div>
          </div>

          <div class="cust-decal-preview-card">
            <div class="cust-decal-preview-head">
              <span>Live 1:1 A4 Decal Sheet Preview</span>
              <span class="mono">297 &times; 210 mm</span>
            </div>
            <div class="cust-decal-preview-box" id="inlineDecalPreview">
              ${generateDecalSheetSvg(boat, design)}
            </div>
          </div>

          <div class="cust-actions-bar">
            <button type="button" class="btn btn-primary cust-big-btn" id="btnSaveDesign">Save My Design</button>
            <button type="button" class="btn btn-marine cust-big-btn" id="btnRaceCustomBoat">Race Custom Boat &rarr;</button>
            <button type="button" class="btn btn-ghost cust-big-btn" id="btnExportPng">Export PNG</button>
            <button type="button" class="btn btn-ghost cust-big-btn" id="btnExportDecal">Export Decal Sheet</button>
            <button type="button" class="btn btn-ghost cust-big-btn" id="btnResetDesign" style="grid-column:1 / -1;">Reset Default Livery</button>
          </div>
        </div>

        <!-- RIGHT COLUMN: MOTOR & 3S SETUP -->
        <div class="cust-section">
          <div class="cust-head">
            <div>
              <h3>Motor &amp; 3S Powertrain Setup</h3>
              <p>Choose Motor A / B / C, 3S Battery, ESC &amp; Prop for live RC estimates</p>
            </div>
          </div>

          <div class="cust-field">
            <label class="cust-label">Motor (A / B / C)</label>
            <div class="setup-cards-col">
              ${MOTOR_OPTIONS.map(
                (m) => `
                  <button
                    type="button"
                    class="setup-choice-card ${setup.motorId === m.id ? 'active' : ''}"
                    data-setup-key="motorId"
                    data-setup-val="${m.id}"
                  >
                    <div class="setup-choice-top">
                      <strong>${m.shortLabel} · ${m.tag}</strong>
                      <span class="mono">$${m.priceUsd} USD</span>
                    </div>
                    <div class="setup-choice-sub">${m.name.replace(/^Motor [ABC] · /, '')}</div>
                  </button>
                `
              ).join('')}
            </div>
          </div>

          <div class="cust-field">
            <label class="cust-label">Battery (3S LiPo 11.1V)</label>
            <div class="cust-pill-row">
              ${BATTERY_OPTIONS.map(
                (b) => `
                  <button
                    type="button"
                    class="cust-choice-btn ${setup.batteryId === b.id ? 'active' : ''}"
                    data-setup-key="batteryId"
                    data-setup-val="${b.id}"
                  >
                    ${b.label.replace(' LiPo (11.1V)', '')} · $${b.priceUsd} USD
                  </button>
                `
              ).join('')}
            </div>
          </div>

          <div class="cust-field">
            <label class="cust-label">Waterproof ESC</label>
            <div class="cust-pill-row">
              ${ESC_OPTIONS.map(
                (e) => `
                  <button
                    type="button"
                    class="cust-choice-btn ${setup.escId === e.id ? 'active' : ''}"
                    data-setup-key="escId"
                    data-setup-val="${e.id}"
                  >
                    ${e.label.replace(' ESC', '')} · $${e.priceUsd} USD
                  </button>
                `
              ).join('')}
            </div>
          </div>

          <div class="cust-field">
            <label class="cust-label">Propeller Size</label>
            <div class="cust-pill-row">
              ${PROP_OPTIONS.map(
                (p) => `
                  <button
                    type="button"
                    class="cust-choice-btn ${setup.propId === p.id ? 'active' : ''}"
                    data-setup-key="propId"
                    data-setup-val="${p.id}"
                  >
                    ${p.label} · $${p.priceUsd} USD
                  </button>
                `
              ).join('')}
            </div>
          </div>

          <!-- ESTIMATED PERFORMANCE CARD -->
          <div class="estimate-card">
            <div class="estimate-head">
              <span>Performance Estimates</span>
              <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                <button type="button" class="btn btn-sm btn-marine" id="btnRevMotor">Rev Motor Sound</button>
                <span class="badge badge-locked">RC Boat Estimates (Approx.)</span>
              </div>
            </div>
            <div class="estimate-metrics">
              <div>
                <div class="spec-tile-k">Est. Top Speed</div>
                <div class="estimate-big">${perf.estSpeedKmh} <small>km/h</small></div>
              </div>
              <div>
                <div class="spec-tile-k">Est. Runtime</div>
                <div class="estimate-big">${perf.estRuntimeMin} <small>min</small></div>
              </div>
              <div>
                <div class="spec-tile-k">Setup Total</div>
                <div class="estimate-big" style="color:var(--brass);">$${perf.totalUsd} <small>USD</small></div>
              </div>
            </div>
            <div class="estimate-esc-note ${perf.escHeadroomOk ? 'ok' : 'warn'}">
              ${perf.escNote}
            </div>
          </div>

          <!-- UPDATED PARTS LIST WITH PRICES -->
          <div class="parts-table-wrap">
            <table class="parts-table">
              <thead>
                <tr>
                  <th>Updated RC Setup Parts</th>
                  <th>Qty</th>
                  <th style="text-align:right;">Price (USD)</th>
                </tr>
              </thead>
              <tbody>
                ${perf.partsList
                  .map(
                    (part) => `
                      <tr>
                        <td>
                          <strong>${part.item}</strong>
                          <div style="font-size:11.5px;color:var(--text-muted);">${part.spec}</div>
                        </td>
                        <td class="mono">&times;${part.qty}</td>
                        <td class="mono" style="text-align:right;font-weight:700;">$${part.unitUsd} USD</td>
                      </tr>
                    `
                  )
                  .join('')}
                <tr style="background:rgba(212,162,89,0.08);">
                  <td colspan="2"><strong>Estimated Total RC Hardware Pack</strong></td>
                  <td class="mono" style="text-align:right;font-weight:800;color:var(--brass);">$${perf.totalUsd} USD</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `;

    const refreshInlineDecal = () => {
      const box = mountEl.querySelector('#inlineDecalPreview');
      if (box) box.innerHTML = generateDecalSheetSvg(boat, design);
    };

    // Bind Presets
    mountEl.querySelectorAll('[data-preset-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        soundEngine.playClick();
        const preset = LIVERY_PRESETS.find((p) => p.id === btn.getAttribute('data-preset-id'));
        if (!preset) return;
        design = {
          ...design,
          preset: preset.id,
          hullColor: preset.hullColor,
          stripeColor: preset.stripeColor,
          deckColor: preset.deckColor
        };
        notifyDesignChange();
        render();
      });
    });

    // Bind Native Color Pickers
    const bindColorInput = (id, key) => {
      mountEl.querySelector(id)?.addEventListener('input', (e) => {
        design = { ...design, preset: 'custom', [key]: e.target.value };
        notifyDesignChange();
        refreshInlineDecal();
        const hexSpan = e.target.parentElement?.querySelector('.color-hex');
        if (hexSpan) hexSpan.textContent = e.target.value.toUpperCase();
      });
    };
    bindColorInput('#custHullColor', 'hullColor');
    bindColorInput('#custStripeColor', 'stripeColor');
    bindColorInput('#custDeckColor', 'deckColor');

    // Bind Quick Swatches
    mountEl.querySelectorAll('[data-color-target]').forEach((btn) => {
      btn.addEventListener('click', () => {
        soundEngine.playClick();
        const key = btn.getAttribute('data-color-target');
        const val = btn.getAttribute('data-color-val');
        design = { ...design, preset: design.preset === 'bmw-m' ? 'custom' : design.preset, [key]: val };
        notifyDesignChange();
        render();
      });
    });

    // Bind Boat Name & Boat Number (preserve focus while typing!)
    mountEl.querySelector('#custBoatName')?.addEventListener('input', (e) => {
      design = { ...design, boatName: e.target.value };
      notifyDesignChange();
      refreshInlineDecal();
    });
    mountEl.querySelector('#custBoatNum')?.addEventListener('input', (e) => {
      design = { ...design, boatNumber: e.target.value };
      notifyDesignChange();
      refreshInlineDecal();
    });

    // Bind Flag Decals
    mountEl.querySelectorAll('[data-flag-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        soundEngine.playClick();
        design = { ...design, flag: btn.getAttribute('data-flag-id') };
        notifyDesignChange();
        render();
      });
    });

    // Save / Race Custom Boat / Export PNG / Export Decal Sheet / Reset
    mountEl.querySelector('#btnSaveDesign')?.addEventListener('click', () => {
      saveBoatDesign(boat.id, design);
      saveMotorSetup(boat.id, setup);
      soundEngine.playSuccess();
      showToast(`Design saved for ${boat.name}!`);
    });

    mountEl.querySelector('#btnRaceCustomBoat')?.addEventListener('click', () => {
      saveBoatDesign(boat.id, design);
      saveMotorSetup(boat.id, setup);
      setSelectedRaceBoatId(boat.id);
      soundEngine.playSuccess();
      window.location.hash = '#/play';
    });

    mountEl.querySelector('#btnExportPng')?.addEventListener('click', () => {
      soundEngine.playClick();
      const dataUrl = onCapturePng ? onCapturePng(design) : null;
      if (!dataUrl) {
        showToast('3D canvas unavailable for PNG capture');
        return;
      }
      triggerFileDownload(`SYRZY-${boat.id}-Custom-3D.png`, dataUrl);
      showToast('Exported 3D boat PNG');
    });

    mountEl.querySelector('#btnExportDecal')?.addEventListener('click', () => {
      soundEngine.playClick();
      const svgMarkup = generateDecalSheetSvg(boat, design);
      const blob = new Blob([svgMarkup], { type: 'image/svg+xml;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      triggerFileDownload(`SYRZY-${boat.id}-Decal-Sheet-A4.svg`, url);
      window.setTimeout(() => URL.revokeObjectURL(url), 1500);
      showToast('Exported 1:1 A4 Decal Sheet (.svg)');
    });

    mountEl.querySelector('#btnResetDesign')?.addEventListener('click', () => {
      soundEngine.playClick();
      design = resetBoatDesign(boat);
      notifyDesignChange();
      render();
      showToast(`Reset ${boat.name} to default livery`);
    });

    mountEl.querySelector('#btnRevMotor')?.addEventListener('click', () => {
      soundEngine.unlock();
      soundEngine.playMotorDyno(setup.motorId);
    });

    // Bind Motor Setup choices
    mountEl.querySelectorAll('[data-setup-key]').forEach((btn) => {
      btn.addEventListener('click', () => {
        soundEngine.playClick();
        const key = btn.getAttribute('data-setup-key');
        const val = btn.getAttribute('data-setup-val');
        setup = { ...setup, [key]: val };
        saveMotorSetup(boat.id, setup);
        render();
      });
    });
  }

  render();
}
