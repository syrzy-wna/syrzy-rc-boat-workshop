const templateCache = new Map();

function extractPageLabel(pageEl, index, total) {
  const hdr = pageEl.querySelector('.hdr, h1');
  if (hdr && hdr.textContent.trim()) {
    const raw = hdr.textContent.trim();
    const sub = pageEl.querySelector('.sub');
    const firstSvgText = Array.from(pageEl.querySelectorAll('svg text'))
      .map((t) => t.textContent.trim())
      .find((t) => t && !t.startsWith('100mm') && !t.startsWith('CG '));
    if (raw.includes('Liberty') && firstSvgText) {
      return `Page ${index + 1}/${total} — ${firstSvgText}`;
    }
    return sub && !raw.includes('PAGE') ? `${raw} · ${sub.textContent.trim()}` : raw;
  }
  return `Sheet ${index + 1} / ${total}`;
}

async function loadParsedTemplate(url) {
  if (templateCache.has(url)) {
    return templateCache.get(url);
  }
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Failed to load ${url}`);
  const html = await res.text();
  const doc = new DOMParser().parseFromString(html, 'text/html');
  const styleText = Array.from(doc.querySelectorAll('head style'))
    .map((s) => s.textContent)
    .join('\n');
  const pageEls = Array.from(doc.querySelectorAll('.page'));
  const pages = pageEls.map((el, idx) => ({
    label: extractPageLabel(el, idx, pageEls.length),
    html: el.outerHTML
  }));
  const parsed = { styleText, pages };
  templateCache.set(url, parsed);
  return parsed;
}

function printHtmlViaHiddenIframe(htmlContent) {
  const iframe = document.createElement('iframe');
  iframe.style.position = 'fixed';
  iframe.style.right = '0';
  iframe.style.bottom = '0';
  iframe.style.width = '0';
  iframe.style.height = '0';
  iframe.style.border = '0';
  document.body.appendChild(iframe);

  const doc = iframe.contentWindow.document;
  doc.open();
  doc.write(htmlContent);
  doc.close();

  window.setTimeout(() => {
    iframe.contentWindow.focus();
    iframe.contentWindow.print();
    window.setTimeout(() => iframe.remove(), 1500);
  }, 220);
}

function printUrlViaHiddenIframe(url) {
  const iframe = document.createElement('iframe');
  iframe.style.position = 'fixed';
  iframe.style.right = '0';
  iframe.style.bottom = '0';
  iframe.style.width = '0';
  iframe.style.height = '0';
  iframe.style.border = '0';
  iframe.src = url;
  iframe.onload = () => {
    window.setTimeout(() => {
      iframe.contentWindow.focus();
      iframe.contentWindow.print();
      window.setTimeout(() => iframe.remove(), 1500);
    }, 250);
  };
  document.body.appendChild(iframe);
}

export function renderTemplateViewer(mountEl, boat) {
  mountEl.innerHTML = `<div style="padding:24px;color:var(--text-secondary);">Loading 1:1 A4 templates (${boat.specs.a4Pages} pages)...</div>`;

  let activeIdx = 0;
  let zoomMode = 'fit'; // 'fit' | 0.75 | 1 | 1.25

  loadParsedTemplate(boat.files.a4Html)
    .then(({ styleText, pages }) => {
      if (!pages.length) {
        mountEl.innerHTML = `<div style="padding:24px;">No A4 pages found in template file.</div>`;
        return;
      }

      mountEl.innerHTML = `
        <div class="tpl-toolbar">
          <div class="tpl-nav-group">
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
            <button type="button" class="btn btn-sm btn-primary" id="tplPrintAllBtn">Print All 1:1 A4 (${pages.length})</button>
            <a href="${boat.files.a4Html}" target="_blank" rel="noopener" class="btn btn-sm btn-ghost">Open 1:1 Tab</a>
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
      const shadow = host.attachShadow({ mode: 'open' });

      // Base A4 landscape pixel box at 96dpi: 297mm = 1122.5px, 210mm = 793.7px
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
        const html = `<!DOCTYPE html><html><head><meta charset="UTF-8"><style>${styleText}\nbody{margin:0;background:#fff;}\n.page{margin:0!important;box-shadow:none!important;page-break-after:auto!important;}</style></head><body>${pages[activeIdx].html}</body></html>`;
        printHtmlViaHiddenIframe(html);
      });

      mountEl.querySelector('#tplPrintAllBtn')?.addEventListener('click', () => {
        printUrlViaHiddenIframe(boat.files.a4Html);
      });
    })
    .catch((err) => {
      mountEl.innerHTML = `<div style="padding:24px;color:#fb7185;">Could not load template file: ${err.message}</div>`;
    });
}
