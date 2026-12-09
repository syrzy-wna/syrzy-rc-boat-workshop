const templateCache = new Map();

const IGNORED_TEXT_PREFIXES = [
  '100mm',
  'CG ',
  'SKALA',
  'PERAHU',
  'UKUR',
  'GARIS',
  'Cantum',
  'Hujung',
  'Frame ',
  'Satu helai',
  'Lembaran',
  'Setup RC',
  '1. RANGKA',
  '2. BALUT',
  '3. SPAN',
  '4. PRIMER',
  '5. SETUP',
  'Potong ',
  'Pastikan ',
  'Sumbat ',
  'Sapu ',
  'Motor:',
  'ESC:',
  'Bateri:',
  'Kipas:',
  'WAJIB',
  'SPESIFIKASI'
];

const STATION_ONLY_RE = /^F[1-7]$/;

function extractPageMeta(pageEl, index, total) {
  const hdr = pageEl.querySelector('.hdr, h1');
  const rawHdr = hdr ? hdr.textContent.trim() : '';

  const svgTexts = Array.from(pageEl.querySelectorAll('svg text'))
    .map((t) => t.textContent.replace(/\s+/g, ' ').trim())
    .filter((t) => {
      if (!t || t === rawHdr) return false;
      if (STATION_ONLY_RE.test(t)) return false;
      if (IGNORED_TEXT_PREFIXES.some((p) => t.startsWith(p))) return false;
      return true;
    });

  // Deduplicate preserving order
  const uniqueTiles = [];
  for (const t of svgTexts) {
    if (!uniqueTiles.includes(t)) uniqueTiles.push(t);
  }

  let label = rawHdr || `Sheet ${index + 1} / ${total}`;
  let tiles = uniqueTiles;

  if (rawHdr.includes('Liberty')) {
    const partNames = uniqueTiles.filter((t) => !t.includes('mm') || t.includes('bhg'));
    const list = partNames.length ? partNames : uniqueTiles;
    tiles = list;
    label = list.length
      ? `Page ${index + 1}/${total} — ${list.join(' + ')}`
      : `Page ${index + 1}/${total}`;
  } else {
    // Warisan pages already carry detailed PAGE X / Y — PART [BARIS / LAJUR] in .hdr
    if (uniqueTiles.length === 0 && rawHdr) {
      tiles = [rawHdr.replace(/^PAGE\s+\d+\s*\/\s*\d+\s*—\s*/i, '')];
    }
  }

  return {
    index,
    label,
    tiles,
    html: pageEl.outerHTML
  };
}

async function loadParsedTemplate(url) {
  if (templateCache.has(url)) {
    return templateCache.get(url);
  }
  let html = '';
  let lastErr;
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const res = await fetch(url);
      if (!res.ok) throw new Error(`Failed to load ${url}`);
      html = await res.text();
      break;
    } catch (err) {
      lastErr = err;
    }
  }
  if (!html) throw lastErr;
  const doc = new DOMParser().parseFromString(html, 'text/html');
  const styleText = Array.from(doc.querySelectorAll('head style'))
    .map((s) => s.textContent)
    .join('\n');
  const pageEls = Array.from(doc.querySelectorAll('.page'));
  const pages = pageEls.map((el, idx) => extractPageMeta(el, idx, pageEls.length));
  const parsed = { styleText, pages };
  templateCache.set(url, parsed);
  return parsed;
}

function buildScopedPrintCss(rawStyleText) {
  // Rewrite bare body/html rules so they only apply inside #print-sheet-mount during printing
  return rawStyleText
    .replace(/\bbody\b/g, '#print-sheet-mount')
    .replace(/\bhtml\s*,/g, '#print-sheet-mount,')
    .concat(`
      #print-sheet-mount .page {
        margin: 0 !important;
        box-shadow: none !important;
        border-radius: 0 !important;
        background: #ffffff !important;
      }
      @media print {
        @page { size: A4 landscape; margin: 0; }
      }
    `);
}

let printListenerAttached = false;
function printViaMount(styleText, pagesHtml) {
  const mount = document.getElementById('print-sheet-mount');
  if (!mount) {
    window.print();
    return;
  }
  if (!printListenerAttached) {
    window.addEventListener('afterprint', () => {
      const m = document.getElementById('print-sheet-mount');
      if (m) m.innerHTML = '';
    });
    printListenerAttached = true;
  }

  mount.innerHTML = `<style>${buildScopedPrintCss(styleText)}</style>${pagesHtml}`;
  window.requestAnimationFrame(() => {
    window.print();
  });
}

function buildBlankKeelSpacerPage(boat) {
  return `
    <div class="page" style="width:297mm;height:210mm;position:relative;background:#fff;">
      <svg width="297mm" height="210mm" viewBox="0 0 297 210" xmlns="http://www.w3.org/2000/svg">
        <rect x="12" y="15" width="274" height="182" fill="none" stroke="#94a3b8" stroke-width="0.4" stroke-dasharray="3,2"/>
        <text x="12" y="11" font-family="Arial,sans-serif" font-size="4.2" font-weight="bold" fill="#0f172a">SPACER SHEET — CENTER KEEL SPINE (x1) [BARIS 1/2 • LAJUR 2/3]</text>
        <text x="286" y="11" text-anchor="end" font-family="Arial,sans-serif" font-size="3.5" fill="#475569">Cantum kiri(12) | Cantum kanan(286) | Cantum bawah(197)</text>
        <g stroke="#dc2626" stroke-width="0.35" fill="none">
          <circle cx="12" cy="60" r="2.2"/><line x1="8" y1="60" x2="16" y2="60"/><line x1="12" y1="56" x2="12" y2="64"/>
          <circle cx="286" cy="60" r="2.2"/><line x1="282" y1="60" x2="290" y2="60"/><line x1="286" y1="56" x2="286" y2="64"/>
          <circle cx="149" cy="197" r="2.2"/><line x1="145" y1="197" x2="153" y2="197"/><line x1="149" y1="193" x2="149" y2="201"/>
        </g>
        <text x="148.5" y="102" text-anchor="middle" font-family="Arial,sans-serif" font-size="5" font-weight="bold" fill="#475569">BLANK ALIGNMENT SPACER (NO CUT GEOMETRY)</text>
        <text x="148.5" y="110" text-anchor="middle" font-family="Arial,sans-serif" font-size="3.6" fill="#64748b">The ${boat.name} midships keel spine curves below 182mm into Baris 2/2 • Lajur 2/3 (Page 4).</text>
        <text x="148.5" y="116" text-anchor="middle" font-family="Arial,sans-serif" font-size="3.6" fill="#64748b">Use this sheet only if taping a full 2×3 A4 rectangle.</text>
        <text x="12" y="203" font-family="Arial,sans-serif" font-size="3.4" fill="#475569">${boat.fullName.toUpperCase()} (800mm) — ALIGNMENT SPACER</text>
        <text x="286" y="203" text-anchor="end" font-family="Arial,sans-serif" font-size="3.4" fill="#475569">SKALA 1:1 SEBENAR (mm)</text>
      </svg>
    </div>
  `;
}

export function renderTemplateViewer(mountEl, boat) {
  mountEl.innerHTML = `<div style="padding:24px;color:var(--text-secondary);">Loading 1:1 A4 templates (${boat.specs.a4Pages} pages)...</div>`;

  let activeIdx = 0;
  let zoomMode = 'fit'; // 'fit' | 0.75 | 1
  let showAllTiles = false;

  loadParsedTemplate(boat.files.a4Html)
    .then(({ styleText, pages }) => {
      if (!pages.length) {
        mountEl.innerHTML = `<div style="padding:24px;">No A4 pages found in template file.</div>`;
        return;
      }

      // Flatten every tile across all pages for quick-jump index
      const allTileEntries = [];
      pages.forEach((p) => {
        p.tiles.forEach((tileName) => {
          allTileEntries.push({ tileName, pageIdx: p.index });
        });
      });

      const isWarisan = boat.collectionId === 'warisan';

      mountEl.innerHTML = `
        <div class="tpl-toolbar">
          <div class="tpl-nav-group" style="flex:1 1 320px;min-width:0;">
            <button type="button" class="btn btn-sm btn-ghost" id="tplPrevBtn">&larr; Prev</button>
            <select class="tpl-select" id="tplPageSelect" aria-label="Select A4 template sheet">
              ${pages
                .map((p, i) => `<option value="${i}">${p.label}</option>`)
                .join('')}
            </select>
            <button type="button" class="btn btn-sm btn-ghost" id="tplNextBtn">Next &rarr;</button>
          </div>

          <div class="tpl-nav-group">
            <button type="button" class="v-btn active" data-tpl-zoom="fit">Fit</button>
            <button type="button" class="v-btn" data-tpl-zoom="0.75">75%</button>
            <button type="button" class="v-btn" data-tpl-zoom="1">100%</button>
            <button type="button" class="btn btn-sm btn-marine" id="tplPrintOneBtn">Print Sheet</button>
            <button type="button" class="btn btn-sm btn-primary" id="tplPrintAllBtn">Print All (${pages.length})</button>
            <a href="${boat.files.a4Html}" target="_blank" rel="noopener" class="btn btn-sm btn-ghost">Open 1:1 Tab</a>
          </div>
        </div>

        <div class="tpl-tiles-bar" id="tplTilesBar"></div>

        ${
          isWarisan
            ? `
          <div class="tpl-spine-map" id="tplSpineMap" hidden>
            <div class="tpl-spine-map-head">
              <span><strong>Center Keel Spine 2&times;3 Sheet Map</strong> &middot; Baris 1/2 Lajur 2/3 is empty open air above midships keel</span>
              <button type="button" class="btn btn-sm btn-ghost" id="tplPrintSpacerBtn">Print Blank Spacer (1/2 · 2/3)</button>
            </div>
            <div class="tpl-spine-grid">
              <button type="button" class="spine-cell" data-jump-page="0">P1 · Baris 1/2 · Lajur 1/3</button>
              <div class="spine-cell spine-cell-empty">Empty Air · Baris 1/2 · Lajur 2/3 (No cut)</div>
              <button type="button" class="spine-cell" data-jump-page="1">P2 · Baris 1/2 · Lajur 3/3</button>
              <button type="button" class="spine-cell" data-jump-page="2">P3 · Baris 2/2 · Lajur 1/3</button>
              <button type="button" class="spine-cell" data-jump-page="3">P4 · Baris 2/2 · Lajur 2/3</button>
              <button type="button" class="spine-cell" data-jump-page="4">P5 · Baris 2/2 · Lajur 3/3</button>
            </div>
          </div>
        `
            : ''
        }

        <div class="tpl-all-tiles-panel" id="tplAllTilesPanel" hidden>
          <div class="tpl-all-tiles-grid">
            ${allTileEntries
              .map(
                (entry) =>
                  `<button type="button" class="tile-jump-chip" data-jump-page="${entry.pageIdx}">
                    <span class="mono" style="color:var(--brass);">P${entry.pageIdx + 1}</span>
                    <span>${entry.tileName}</span>
                  </button>`
              )
              .join('')}
          </div>
        </div>

        <div class="tpl-sheet-stage" id="tplStage">
          <div class="tpl-shadow-host" id="tplShadowHost"></div>
        </div>

        <div class="tpl-thumb-strip" id="tplStrip">
          ${pages
            .map(
              (_, i) =>
                `<button type="button" class="tpl-page-pill ${i === 0 ? 'active' : ''}" data-tpl-idx="${i}">${i + 1}</button>`
            )
            .join('')}
        </div>
      `;

      const host = mountEl.querySelector('#tplShadowHost');
      const stage = mountEl.querySelector('#tplStage');
      const select = mountEl.querySelector('#tplPageSelect');
      const tilesBar = mountEl.querySelector('#tplTilesBar');
      const spineMap = mountEl.querySelector('#tplSpineMap');
      const allTilesPanel = mountEl.querySelector('#tplAllTilesPanel');
      const shadow = host.attachShadow({ mode: 'open' });

      const BASE_W = 1122.52;
      const BASE_H = 793.7;

      function computeScale() {
        if (zoomMode !== 'fit') return Number(zoomMode);
        const availW = Math.max((stage.clientWidth || 760) - 38, 260);
        return Math.min(1, availW / BASE_W);
      }

      function paintSheet() {
        const scale = computeScale();
        const scaledW = Math.round(BASE_W * scale);
        const scaledH = Math.round(BASE_H * scale);

        host.style.width = `${scaledW}px`;
        host.style.height = `${scaledH}px`;

        shadow.innerHTML = `
          <style>
            ${styleText}
            :host { display: block; width: ${scaledW}px; height: ${scaledH}px; background: #ffffff; }
            .a4-zoom-box {
              width: 297mm;
              height: 210mm;
              transform: scale(${scale});
              transform-origin: top left;
              background: #ffffff;
              color: #0f172a;
            }
            .page {
              margin: 0 !important;
              box-shadow: none !important;
              border-radius: 0 !important;
              background: #ffffff !important;
              width: 297mm !important;
              height: 210mm !important;
            }
          </style>
          <div class="a4-zoom-box">${pages[activeIdx].html}</div>
        `;

        select.value = String(activeIdx);
        mountEl.querySelectorAll('[data-tpl-idx]').forEach((btn) => {
          btn.classList.toggle('active', Number(btn.getAttribute('data-tpl-idx')) === activeIdx);
        });

        // Update current sheet parts bar
        const curTiles = pages[activeIdx].tiles;
        tilesBar.innerHTML = `
          <div class="tpl-tiles-left">
            <span class="tpl-tiles-label">On Sheet ${activeIdx + 1}/${pages.length}:</span>
            ${curTiles.map((t) => `<span class="badge badge-dark">${t}</span>`).join('')}
          </div>
          <button type="button" class="btn btn-sm btn-ghost" id="toggleAllTilesBtn">
            ${showAllTiles ? 'Hide' : 'All'} ${allTileEntries.length} Tiles Index
          </button>
        `;
        tilesBar.querySelector('#toggleAllTilesBtn')?.addEventListener('click', () => {
          showAllTiles = !showAllTiles;
          if (allTilesPanel) allTilesPanel.hidden = !showAllTiles;
          paintSheet();
        });

        if (spineMap) {
          spineMap.hidden = activeIdx > 4;
          spineMap.querySelectorAll('[data-jump-page]').forEach((c) => {
            c.classList.toggle('active', Number(c.getAttribute('data-jump-page')) === activeIdx);
          });
        }

        // Reset horizontal scroll to left edge so Liberty header is always visible on zoom change
        stage.scrollLeft = 0;
      }

      paintSheet();

      const ro = new ResizeObserver(() => {
        if (zoomMode === 'fit') paintSheet();
      });
      ro.observe(stage);

      mountEl.querySelector('#tplPrevBtn')?.addEventListener('click', () => {
        activeIdx = (activeIdx - 1 + pages.length) % pages.length;
        paintSheet();
      });

      mountEl.querySelector('#tplNextBtn')?.addEventListener('click', () => {
        activeIdx = (activeIdx + 1) % pages.length;
        paintSheet();
      });

      select?.addEventListener('change', (e) => {
        activeIdx = Number(e.target.value);
        paintSheet();
      });

      mountEl.querySelectorAll('[data-tpl-idx]').forEach((btn) => {
        btn.addEventListener('click', () => {
          activeIdx = Number(btn.getAttribute('data-tpl-idx'));
          paintSheet();
        });
      });

      mountEl.querySelectorAll('[data-jump-page]').forEach((btn) => {
        btn.addEventListener('click', () => {
          activeIdx = Number(btn.getAttribute('data-jump-page'));
          paintSheet();
        });
      });

      mountEl.querySelectorAll('[data-tpl-zoom]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const val = btn.getAttribute('data-tpl-zoom');
          zoomMode = val === 'fit' ? 'fit' : Number(val);
          mountEl.querySelectorAll('[data-tpl-zoom]').forEach((b) => b.classList.remove('active'));
          btn.classList.add('active');
          paintSheet();
        });
      });

      mountEl.querySelector('#tplPrintOneBtn')?.addEventListener('click', () => {
        const singleHtml = pages[activeIdx].html.replace(
          'class="page"',
          'class="page" style="page-break-after:auto;"'
        );
        printViaMount(styleText, singleHtml);
      });

      mountEl.querySelector('#tplPrintAllBtn')?.addEventListener('click', () => {
        printViaMount(
          styleText,
          pages.map((p) => p.html).join('')
        );
      });

      mountEl.querySelector('#tplPrintSpacerBtn')?.addEventListener('click', () => {
        printViaMount('', buildBlankKeelSpacerPage(boat));
      });
    })
    .catch((err) => {
      mountEl.innerHTML = `<div style="padding:24px;color:#fb7185;">Could not load template file: ${err.message}</div>`;
    });
}
