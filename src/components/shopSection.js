import { SHOP_PACKS } from '../data/shop.js';
import { isPackOwned, unlockPack, resetDemoLocks, lockAllDemo } from '../state/store.js';
import { showToast } from './toast.js';

export function renderShopSection(onUpdate) {
  const section = document.createElement('section');
  section.className = 'shop-section';
  section.id = 'shop';

  section.innerHTML = `
    <div class="shop-head-row">
      <div>
        <div class="section-header" style="margin-bottom:4px;">
          <h2>Workshop Plan Packs</h2>
        </div>
        <div class="section-sub">Unlock 1:1 A4 printables, laser SVG/DXF files, and full build guides.</div>
      </div>
      <div class="shop-demo-note">
        <span class="badge badge-locked">Demo Mode · No Real Payment</span>
        <button type="button" class="btn btn-sm btn-ghost" id="btnDemoLockAll">Lock All</button>
        <button type="button" class="btn btn-sm btn-ghost" id="btnDemoReset">Reset Default</button>
      </div>
    </div>

    <div class="shop-grid">
      ${SHOP_PACKS.map((pack) => {
        const owned = isPackOwned(pack.id);
        return `
          <article class="pack-card ${pack.featured ? 'featured' : ''}" data-pack-id="${pack.id}">
            <div class="pack-thumb-wrap">
              <img src="${pack.previewPhoto}" alt="${pack.name}" loading="lazy" />
              <div class="pack-thumb-scrim"></div>
              <span class="pack-count-tag">${pack.boatCount}</span>
              ${pack.badge ? `<span class="pack-best-badge">${pack.badge}</span>` : ''}
            </div>
            <div class="pack-body">
              <div class="pack-kicker">${pack.tag}</div>
              <h3 class="pack-name">${pack.name}</h3>
              <div class="pack-price">$${pack.price}<small>USD</small></div>
              <p class="pack-desc">${pack.description}</p>
              <button
                type="button"
                class="btn ${owned ? 'pack-btn-unlocked' : (pack.featured ? 'btn-primary' : 'btn-marine')}"
                data-unlock-pack="${pack.id}"
                id="btn-pack-${pack.id}"
                ${owned ? 'disabled' : ''}
              >
                ${owned ? 'Unlocked ✓' : 'Unlock (Demo)'}
              </button>
            </div>
          </article>
        `;
      }).join('')}
    </div>
  `;

  section.querySelectorAll('[data-unlock-pack]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const packId = btn.getAttribute('data-unlock-pack');
      const pack = SHOP_PACKS.find((p) => p.id === packId);
      if (!pack) return;
      if (unlockPack(packId)) {
        showToast(`${pack.name} unlocked (Demo)`);
        if (onUpdate) onUpdate();
      }
    });
  });

  section.querySelector('#btnDemoLockAll')?.addEventListener('click', () => {
    lockAllDemo();
    showToast('All packs locked for demo testing');
    if (onUpdate) onUpdate();
  });

  section.querySelector('#btnDemoReset')?.addEventListener('click', () => {
    resetDemoLocks();
    showToast('Reset to default (Kolek Lincang Single unlocked)');
    if (onUpdate) onUpdate();
  });

  return section;
}
