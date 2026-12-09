import { soundEngine } from '../audio/soundEngine.js';
import { getBoatParts } from '../data/boats.js';
import {
  getBoatProgress,
  getSavedDesign,
  getUnlockPackForBoat,
  isBoatUnlocked,
  isPartChecked,
  isStepDone,
  resetBoatSteps,
  setSelectedRaceBoatId,
  togglePart,
  toggleStep,
  unlockPack
} from '../state/store.js';
import { createBoatViewer } from '../three/boatViewer.js';
import { renderCustomisePanel } from './customisePanel.js';
import { renderTemplateViewer } from './templateViewer.js';
import { showToast } from './toast.js';

const svgPreviewCache = new Map();

async function loadSvgPreview(url) {
  if (svgPreviewCache.has(url)) return svgPreviewCache.get(url);
  let lastErr;
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const res = await fetch(url);
      if (!res.ok) throw new Error(`Failed to fetch ${url}`);
      const txt = await res.text();
      svgPreviewCache.set(url, txt);
      return txt;
    } catch (err) {
      lastErr = err;
    }
  }
  throw lastErr;
}

export function renderBoatDetailView(boat, onNavigateHome, onGlobalChange, initialTab = 'guide') {
  const wrapper = document.createElement('div');
  wrapper.className = 'detail-page container';

  let currentMode = boat.defaultMode;
  let currentTab = initialTab || 'guide'; // 'guide' | 'customise' | 'parts' | 'templates' | 'downloads'
  let xray = false;
  let showWaterline = true;
  let autoSpin = false;
  let showRefPhoto = false;
  let showCadPins = false;
  let activePreset = 'hero';

  const unlockPackInfo = getUnlockPackForBoat(boat.id);
  const initialDesign = getSavedDesign(boat);

  wrapper.innerHTML = `
    <div class="detail-topbar">
      <div class="detail-title-group">
        <button type="button" class="btn btn-sm btn-ghost" id="backFleetBtn">&larr; Workshop Fleet</button>
        <h1>${boat.fullName}</h1>
        <span class="badge badge-dark">${boat.collection}</span>
        <span class="badge badge-mode">${boat.modeLabel}</span>
        <span id="detailLockBadge"></span>
      </div>

      <div style="display:flex;flex-wrap:wrap;align-items:center;gap:10px;">
        <button type="button" class="btn btn-sm btn-marine" id="detailRaceBoatBtn">Race This Boat &rarr;</button>
        <div class="detail-progress-wrap" id="detailProgressWrap"></div>
      </div>
    </div>

    <section class="viewer-card">
      <div class="viewer-toolbar">
        <div class="viewer-btn-group">
          <button type="button" class="v-btn active" data-preset="hero">3/4 Bow</button>
          <button type="button" class="v-btn" data-preset="stern">Stern</button>
          <button type="button" class="v-btn" data-preset="side">Side</button>
          <button type="button" class="v-btn" data-preset="top">Top</button>
        </div>

        <div class="viewer-btn-group">
          ${
            boat.modes.length > 1
              ? `
            <button type="button" class="v-btn active-brass" data-mode="rc" id="modeRcBtn">RC Mode</button>
            <button type="button" class="v-btn" data-mode="static" id="modeStaticBtn">Static Display</button>
          `
              : `<span class="badge badge-dark">RC Racing Setup</span>`
          }
          <button type="button" class="v-btn" id="btnXray">X-Ray Frames</button>
          <button type="button" class="v-btn active" id="btnWaterline">Waterline</button>
          <button type="button" class="v-btn" id="btnCadPins">CAD Pins</button>
          <button type="button" class="v-btn" id="btnSpin">Spin</button>
          <button type="button" class="v-btn" id="btnRefPhoto">Ref Photo</button>
        </div>
      </div>

      <div class="viewer-stage">
        <div class="viewer-canvas-host" id="threeHost"></div>
        <div class="cad-pins-layer" id="cadPinsLayer" hidden></div>

        <div class="viewer-hud-tl">
          <span class="badge badge-dark mono">${boat.specs.lengthLabel} · ${boat.specs.materialLabel}</span>
          <span class="badge badge-dark mono" id="hudModeLabel">${currentMode === 'static' ? 'Static Display' : 'RC Operational'}</span>
        </div>

        <div class="viewer-pip-photo" id="pipPhotoCard" hidden>
          <img src="${boat.photo}" alt="${boat.fullName} reference photo" />
          <div class="viewer-pip-cap">
            <span>Finished Photo</span>
            <button type="button" class="v-btn" style="padding:2px 7px;font-size:11px;" id="closePipBtn">&times;</button>
          </div>
        </div>

        <div class="viewer-telemetry-bar">
          <span>Drag to rotate 360° &middot; Scroll / Pinch to zoom</span>
          <span class="mono">${boat.specs.lengthMm} &times; ${boat.specs.beamMm} &times; ${boat.specs.heightMm} mm &middot; CG ${boat.specs.cgMm}mm from stern</span>
        </div>
      </div>
    </section>

    <section class="spec-grid-6" aria-label="Boat technical specifications">
      <div class="spec-tile">
        <div class="spec-tile-k">Length / Material</div>
        <div class="spec-tile-v">${boat.specs.lengthMm} mm (${boat.specs.lengthLabel})</div>
        <div class="spec-tile-sub">${boat.specs.materialLabel}</div>
      </div>
      <div class="spec-tile">
        <div class="spec-tile-k">Beam &times; Height</div>
        <div class="spec-tile-v">${boat.specs.beamMm} &times; ${boat.specs.heightMm} mm</div>
        <div class="spec-tile-sub">${boat.difficulty} &middot; ${boat.buildTime}</div>
      </div>
      <div class="spec-tile">
        <div class="spec-tile-k">Est. Weight / Ballast</div>
        <div class="spec-tile-v">${boat.specs.estKg} kg</div>
        <div class="spec-tile-sub">${boat.specs.ballastG > 0 ? `+${boat.specs.ballastG}g fin ballast (RC)` : 'Zero ballast needed'}</div>
      </div>
      <div class="spec-tile">
        <div class="spec-tile-k">CG From Stern</div>
        <div class="spec-tile-v">${boat.specs.cgMm} mm</div>
        <div class="spec-tile-sub">${boat.specs.livery.split('/')[0].trim()}</div>
      </div>
      <div class="spec-tile">
        <div class="spec-tile-k">Motor / ESC / LiPo</div>
        <div class="spec-tile-v">${boat.specs.motor}</div>
        <div class="spec-tile-sub">${boat.specs.esc} &middot; ${boat.specs.lipo}</div>
      </div>
      <div class="spec-tile">
        <div class="spec-tile-k">Prop &amp; Plans</div>
        <div class="spec-tile-v">${boat.specs.prop}</div>
        <div class="spec-tile-sub" id="specPlansSub">${boat.specs.a4Pages} A4 Pages &middot; ${boat.specs.laserPartsRc} Parts</div>
      </div>
    </section>

    <div class="plywood-note-bar">
      <span class="badge badge-dark mono">Laser vs 1000 &times; 500 mm Plywood</span>
      <span>${boat.specs.plywoodFitNote}</span>
    </div>

    <section class="workshop-panel">
      <div class="tab-strip" role="tablist">
        <button type="button" class="tab-item ${currentTab === 'guide' ? 'active' : ''}" data-tab="guide" id="tabGuide">Build Guide</button>
        <button type="button" class="tab-item ${currentTab === 'customise' ? 'active' : ''}" data-tab="customise" id="tabCustomise">Customise</button>
        <button type="button" class="tab-item ${currentTab === 'parts' ? 'active' : ''}" data-tab="parts" id="tabParts">Parts List (<span id="tabPartsCount">${getBoatParts(boat, currentMode).totalQty}</span>)</button>
        <button type="button" class="tab-item ${currentTab === 'templates' ? 'active' : ''}" data-tab="templates" id="tabTemplates">1:1 A4 Templates (${boat.specs.a4Pages})</button>
        <button type="button" class="tab-item ${currentTab === 'downloads' ? 'active' : ''}" data-tab="downloads" id="tabDownloads">SVG &amp; DXF Files</button>
      </div>
      <div class="tab-body" id="tabBody"></div>
    </section>
  `;

  // Initialize Three.js viewer once inside #threeHost
  const threeHost = wrapper.querySelector('#threeHost');
  const pinsLayer = wrapper.querySelector('#cadPinsLayer');
  const viewer = createBoatViewer(threeHost, boat, {
    mode: currentMode,
    xray,
    showWaterline,
    autoSpin,
    customDesign: initialDesign
  });

  function renderHeaderState() {
    const unlocked = isBoatUnlocked(boat.id);
    const p = getBoatProgress(boat.id);
    const lockSlot = wrapper.querySelector('#detailLockBadge');
    const progSlot = wrapper.querySelector('#detailProgressWrap');

    if (lockSlot) {
      lockSlot.innerHTML = unlocked
        ? `<span class="badge badge-unlocked">Unlocked</span>`
        : `<button type="button" class="btn btn-sm btn-primary" id="headerUnlockBtn">Locked · Unlock Demo ($${unlockPackInfo.price} USD)</button>`;
      lockSlot.querySelector('#headerUnlockBtn')?.addEventListener('click', handleUnlock);
    }

    if (progSlot) {
      progSlot.innerHTML = `
        <div class="detail-progress-bar">
          <div class="progress-track" style="margin-top:0;height:7px;">
            <div class="progress-fill ${p.pct === 100 ? 'complete' : ''}" style="width:${p.pct}%"></div>
          </div>
        </div>
        <span class="mono" style="font-size:12.5px;color:var(--text-secondary);">${p.done}/${p.total} (${p.pct}%)</span>
      `;
    }

    const partsData = getBoatParts(boat, currentMode);
    const tabCount = wrapper.querySelector('#tabPartsCount');
    if (tabCount) tabCount.textContent = String(partsData.totalQty);
    const specSub = wrapper.querySelector('#specPlansSub');
    if (specSub) {
      specSub.textContent = `${boat.specs.a4Pages} A4 Pages · ${partsData.totalQty} Parts`;
    }
  }

  function handleUnlock() {
    unlockPack(unlockPackInfo.id);
    showToast(`${unlockPackInfo.name} unlocked (Demo) — full access enabled`);
    renderHeaderState();
    renderTabBody();
    if (onGlobalChange) onGlobalChange();
  }

  function renderLockGate(previewHtml, title, subtitle) {
    const gate = document.createElement('div');
    gate.className = 'lock-gate';
    gate.innerHTML = `
      <div class="lock-gate-blur">${previewHtml}</div>
      <div class="lock-gate-overlay">
        <span class="badge badge-locked">Locked Content · Demo Mode</span>
        <h3>${title}</h3>
        <p>${subtitle}</p>
        <button type="button" class="btn btn-primary" id="gateUnlockBtn">
          Unlock ${unlockPackInfo.name} ($${unlockPackInfo.price} USD Demo)
        </button>
      </div>
    `;
    gate.querySelector('#gateUnlockBtn')?.addEventListener('click', handleUnlock);
    return gate;
  }

  function renderTabBody() {
    const body = wrapper.querySelector('#tabBody');
    if (!body) return;
    body.innerHTML = '';

    const unlocked = isBoatUnlocked(boat.id);

    if (currentTab === 'guide') {
      const p = getBoatProgress(boat.id);
      const header = document.createElement('div');
      header.className = 'steps-header';
      header.innerHTML = `
        <div>
          <h3 style="margin:0;font-family:var(--font-display);font-size:18px;">Step-by-Step Build Checklist</h3>
          <span style="font-size:12.5px;color:var(--text-secondary);">Progress saves automatically in your browser · ${p.done} of ${p.total} complete</span>
        </div>
        ${
          p.done > 0
            ? `<button type="button" class="btn btn-sm btn-ghost" id="resetStepsBtn">Reset Progress</button>`
            : ''
        }
      `;
      header.querySelector('#resetStepsBtn')?.addEventListener('click', () => {
        resetBoatSteps(boat.id);
        showToast(`${boat.name} build progress cleared`);
        renderHeaderState();
        renderTabBody();
        if (onGlobalChange) onGlobalChange();
      });
      body.appendChild(header);

      const list = document.createElement('div');
      list.className = 'steps-list';

      const visibleSteps = unlocked ? boat.buildSteps : boat.buildSteps.slice(0, 1);
      visibleSteps.forEach((step, idx) => {
        const done = isStepDone(boat.id, step.id);
        const item = document.createElement('div');
        item.className = `step-item ${done ? 'done' : ''}`;
        item.setAttribute('role', 'checkbox');
        item.setAttribute('aria-checked', String(done));
        item.setAttribute('tabindex', '0');
        item.id = `build-${step.id}`;
        item.innerHTML = `
          <span class="step-check" aria-hidden="true">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
              <path d="M5 12.5L9.5 17L19 7" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </span>
          <div class="step-content">
            <h4 class="step-title"><span class="step-num-tag">Step ${idx + 1}</span> ${step.title}</h4>
            <p class="step-desc">${step.summary}</p>
          </div>
          <span class="step-badge">${step.badge}</span>
        `;
        const toggle = () => {
          toggleStep(boat.id, step.id);
          renderHeaderState();
          renderTabBody();
          if (onGlobalChange) onGlobalChange();
        };
        item.addEventListener('click', toggle);
        item.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            toggle();
          }
        });
        list.appendChild(item);
      });
      body.appendChild(list);

      if (!unlocked) {
        const previewHtml = boat.buildSteps
          .slice(1, 4)
          .map(
            (s, i) => `
              <div style="padding:10px 0;border-bottom:1px solid var(--border-hair);">
                <strong>${i + 2}. ${s.title}</strong>
                <div style="font-size:12px;color:var(--text-secondary);">${s.summary}</div>
              </div>`
          )
          .join('');
        body.appendChild(
          renderLockGate(
            previewHtml,
            `Unlock Steps 2–${boat.buildSteps.length} for ${boat.name}`,
            `Step 1 is open to preview. Unlock ${unlockPackInfo.name} in Demo Mode to track all build steps, print 1:1 A4 templates, and download laser SVG/DXF files.`
          )
        );
      }
      return;
    }

    if (currentTab === 'customise') {
      renderCustomisePanel(body, boat, {
        onPreviewDesign: (design) => {
          viewer.setCustomDesign(design);
        },
        onCapturePng: (design) => {
          const name = (design.boatName || boat.name).trim();
          const num = (design.boatNumber || '').trim();
          const label = `SYRZY RC BOAT WORKSHOP · ${boat.fullName}${name ? ` · ${name}` : ''}${num ? ` #${num}` : ''}`;
          return viewer.capturePngDataUrl(label);
        }
      });
      return;
    }

    if (currentTab === 'parts') {
      const { groups, totalQty, mode } = getBoatParts(boat, currentMode);
      const top = document.createElement('div');
      top.className = 'steps-header';
      top.innerHTML = `
        <div>
          <h3 style="margin:0;font-family:var(--font-display);font-size:18px;">
            Laser &amp; Cut Parts List (${totalQty} pcs · ${mode === 'static' ? 'Static Display' : 'RC Mode'})
          </h3>
          <span style="font-size:12.5px;color:var(--text-secondary);">4.0mm plywood parts manifest &middot; check parts as you cut</span>
        </div>
      `;
      body.appendChild(top);

      groups.forEach((grp) => {
        const wrap = document.createElement('div');
        wrap.className = 'parts-group';
        wrap.innerHTML = `
          <div class="parts-group-head">
            <h3>${grp.title}</h3>
            <span class="badge badge-dark mono">${grp.items.reduce((s, p) => s + p.qty, 0)} pcs</span>
          </div>
          <div class="parts-table-wrap">
            <table class="parts-table">
              <thead>
                <tr>
                  <th style="width:42px;">Cut</th>
                  <th>Part Name</th>
                  <th>Code</th>
                  <th>Size / Station</th>
                  <th>Workshop Note</th>
                  <th style="text-align:right;">Qty</th>
                </tr>
              </thead>
              <tbody>
                ${grp.items
                  .map((part) => {
                    const checked = isPartChecked(boat.id, part.code);
                    return `
                      <tr class="${checked ? 'part-checked' : ''}">
                        <td>
                          <input type="checkbox" data-part-code="${part.code}" ${checked ? 'checked' : ''} aria-label="Mark ${part.name} cut" />
                        </td>
                        <td><strong>${part.name}</strong></td>
                        <td class="mono" style="font-size:11.5px;color:var(--text-secondary);">${part.code}</td>
                        <td class="mono" style="font-size:12px;">${part.dim}</td>
                        <td style="color:var(--text-secondary);font-size:12.5px;">${part.note}</td>
                        <td style="text-align:right;"><span class="part-qty-pill">&times;${part.qty}</span></td>
                      </tr>
                    `;
                  })
                  .join('')}
              </tbody>
            </table>
          </div>
        `;
        wrap.querySelectorAll('[data-part-code]').forEach((chk) => {
          chk.addEventListener('change', () => {
            togglePart(boat.id, chk.getAttribute('data-part-code'));
            renderTabBody();
          });
        });
        body.appendChild(wrap);
      });
      return;
    }

    if (currentTab === 'templates') {
      if (!unlocked) {
        const teaser = `
          <div style="height:240px;display:flex;align-items:center;justify-content:center;border:1px dashed var(--border-strong);border-radius:10px;">
            <span class="mono">${boat.specs.a4Pages} Pages &middot; 1:1 A4 Landscape (297 &times; 210 mm) &middot; 100mm Calibration Bar</span>
          </div>
        `;
        body.appendChild(
          renderLockGate(
            teaser,
            `1:1 A4 Print Templates (${boat.specs.a4Pages} Pages)`,
            `Unlock ${unlockPackInfo.name} (Demo) to inspect every 1:1 A4 pattern sheet and print at 100% actual size.`
          )
        );
        return;
      }

      const tplContainer = document.createElement('div');
      body.appendChild(tplContainer);
      renderTemplateViewer(tplContainer, boat);
      return;
    }

    if (currentTab === 'downloads') {
      if (!unlocked) {
        const teaser = `
          <div style="height:220px;display:flex;align-items:center;justify-content:center;border:1px dashed var(--border-strong);border-radius:10px;">
            <span class="mono">Laser SVG (${boat.specs.sheetSizeRc}) &amp; AutoCAD R12 DXF Cut Files</span>
          </div>
        `;
        body.appendChild(
          renderLockGate(
            teaser,
            `Laser SVG &amp; CAD DXF Cut Files`,
            `Unlock ${unlockPackInfo.name} (Demo) to preview the laser nest sheet and download SVG &amp; DXF cutting files.`
          )
        );
        return;
      }

      const layout = document.createElement('div');
      layout.className = 'downloads-layout';
      layout.innerHTML = `
        <div class="laser-bed-card">
          <div class="laser-bed-head">
            <span><strong>1:1 Laser Nest Preview</strong> &middot; <span class="mono">${boat.specs.sheetSizeRc}</span></span>
            <span class="mono" style="color:var(--text-secondary);">RED = CUT &middot; GREEN = SCORE</span>
          </div>
          <div class="laser-bed-stage" id="laserSvgPreview">
            <span style="color:#475569;font-size:13px;">Loading laser SVG preview...</span>
          </div>
          <div class="laser-bed-foot">
            <strong>1000 &times; 500 mm Plywood Guide:</strong> ${boat.specs.plywoodFitNote}
          </div>
        </div>

        <div class="download-stack">
          <div class="dl-card">
            <div class="dl-card-head">
              <h4>Laser Cutting Vector (SVG)</h4>
              <span class="dl-ext">1:1 mm .SVG</span>
            </div>
            <p>${boat.files.note}</p>
            <a href="${boat.files.svg}" download="${boat.files.svgFilename}" class="btn btn-primary" id="dlSvgBtn">
              Download Laser SVG
            </a>
          </div>

          <div class="dl-card">
            <div class="dl-card-head">
              <h4>CNC / CAD Cut File (DXF)</h4>
              <span class="dl-ext">R12 .DXF</span>
            </div>
            <p>AutoCAD R12 millimeter DXF with separated CUT, SCORE, and LABELS layers ready for LightBurn, RDWorks, or CNC routers.</p>
            <a href="${boat.files.dxf}" download="${boat.files.dxfFilename}" class="btn btn-marine" id="dlDxfBtn">
              Download DXF File
            </a>
          </div>

          <div class="dl-card">
            <div class="dl-card-head">
              <h4>1:1 A4 Home Printer Pack</h4>
              <span class="dl-ext">${boat.specs.a4Pages} Pages .HTML</span>
            </div>
            <p>Full multi-page A4 landscape template sheet pack with 100mm verification ruler and registration crosshairs.</p>
            <a href="${boat.files.a4Html}" download="${boat.id}-A4-1-1.html" class="btn btn-ghost" id="dlA4Btn">
              Download A4 HTML Pack
            </a>
          </div>
        </div>
      `;
      body.appendChild(layout);

      layout.querySelectorAll('a[download]').forEach((link) => {
        link.addEventListener('click', () => {
          showToast(`Downloading ${link.getAttribute('download')}`);
        });
      });

      const previewBox = layout.querySelector('#laserSvgPreview');
      loadSvgPreview(boat.files.svg)
        .then((svgMarkup) => {
          previewBox.innerHTML = svgMarkup;
          const svgEl = previewBox.querySelector('svg');
          if (svgEl) {
            svgEl.removeAttribute('width');
            svgEl.removeAttribute('height');
          }
        })
        .catch(() => {
          previewBox.innerHTML = `<span style="color:#dc2626;">Preview unavailable</span>`;
        });
    }
  }

  // Bind navigation & 3D toolbar events
  wrapper.querySelector('#backFleetBtn')?.addEventListener('click', () => {
    soundEngine.playClick();
    if (onNavigateHome) onNavigateHome();
  });

  wrapper.querySelector('#detailRaceBoatBtn')?.addEventListener('click', () => {
    soundEngine.playClick();
    setSelectedRaceBoatId(boat.id);
    window.location.hash = '#/play';
  });

  wrapper.querySelectorAll('[data-preset]').forEach((btn) => {
    btn.addEventListener('click', () => {
      soundEngine.playClick();
      activePreset = btn.getAttribute('data-preset');
      wrapper.querySelectorAll('[data-preset]').forEach((b) => {
        b.classList.toggle('active', b.getAttribute('data-preset') === activePreset);
      });
      viewer.setPreset(activePreset);
    });
  });

  wrapper.querySelectorAll('[data-mode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      soundEngine.playClick();
      currentMode = btn.getAttribute('data-mode');
      wrapper.querySelectorAll('[data-mode]').forEach((b) => {
        b.classList.toggle('active-brass', b.getAttribute('data-mode') === currentMode);
      });
      const hudMode = wrapper.querySelector('#hudModeLabel');
      if (hudMode) hudMode.textContent = currentMode === 'static' ? 'Static Display' : 'RC Operational';

      // Auto-hide water plane on Static cradle view for clear stand view (still toggleable)
      showWaterline = currentMode !== 'static';
      wrapper.querySelector('#btnWaterline')?.classList.toggle('active', showWaterline);
      viewer.setWaterline(showWaterline);
      viewer.setMode(currentMode);

      renderHeaderState();
      if (currentTab === 'parts') renderTabBody();
    });
  });

  wrapper.querySelector('#btnXray')?.addEventListener('click', (e) => {
    soundEngine.playClick();
    xray = !xray;
    e.currentTarget.classList.toggle('active', xray);
    viewer.setXray(xray);
  });

  wrapper.querySelector('#btnWaterline')?.addEventListener('click', (e) => {
    soundEngine.playClick();
    showWaterline = !showWaterline;
    e.currentTarget.classList.toggle('active', showWaterline);
    viewer.setWaterline(showWaterline);
  });

  function updateCadPins(projected) {
    if (!pinsLayer || !showCadPins) return;
    pinsLayer.innerHTML = projected
      .filter((p) => p.visible && p.x > 16 && p.x < threeHost.clientWidth - 16 && p.y > 24 && p.y < threeHost.clientHeight - 38)
      .map(
        (p) => `
          <div class="cad-pin" style="left:${p.x.toFixed(1)}px;top:${p.y.toFixed(1)}px;">
            <span class="cad-pin-dot"></span>
            <span class="cad-pin-label">${p.label}</span>
          </div>
        `
      )
      .join('');
  }

  wrapper.querySelector('#btnCadPins')?.addEventListener('click', (e) => {
    soundEngine.playClick();
    showCadPins = !showCadPins;
    e.currentTarget.classList.toggle('active', showCadPins);
    if (pinsLayer) pinsLayer.hidden = !showCadPins;
    viewer.setHotspotsCallback(showCadPins ? updateCadPins : null);
  });

  wrapper.querySelector('#btnSpin')?.addEventListener('click', (e) => {
    soundEngine.playClick();
    autoSpin = !autoSpin;
    e.currentTarget.classList.toggle('active', autoSpin);
    viewer.setAutoSpin(autoSpin);
  });

  const pipCard = wrapper.querySelector('#pipPhotoCard');
  const refBtn = wrapper.querySelector('#btnRefPhoto');
  refBtn?.addEventListener('click', () => {
    soundEngine.playClick();
    showRefPhoto = !showRefPhoto;
    refBtn.classList.toggle('active', showRefPhoto);
    if (pipCard) pipCard.hidden = !showRefPhoto;
  });
  wrapper.querySelector('#closePipBtn')?.addEventListener('click', () => {
    soundEngine.playClick();
    showRefPhoto = false;
    refBtn?.classList.remove('active');
    if (pipCard) pipCard.hidden = true;
  });

  wrapper.querySelectorAll('[data-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      soundEngine.playClick();
      currentTab = btn.getAttribute('data-tab');
      wrapper.querySelectorAll('[data-tab]').forEach((b) => {
        b.classList.toggle('active', b.getAttribute('data-tab') === currentTab);
      });
      renderTabBody();
    });
  });

  renderHeaderState();
  renderTabBody();

  return {
    element: wrapper,
    destroy() {
      viewer.dispose();
    }
  };
}
