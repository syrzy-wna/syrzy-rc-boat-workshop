import { getOverallProgress } from '../state/store.js';

export function renderNavbar(activeRoute) {
  const progress = getOverallProgress();
  const nav = document.createElement('header');
  nav.className = 'navbar';

  nav.innerHTML = `
    <div class="container navbar-inner">
      <a href="#/" class="brand-link" id="navBrandLink">
        <span class="brand-mark" aria-hidden="true">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <path d="M3 16.5C7 19.2 15.5 19.2 21 15.5L19 9.5L12 4L5 10.5L3 16.5Z" stroke="#d4a259" stroke-width="1.8" stroke-linejoin="round"/>
            <path d="M12 4V17.5" stroke="#38a3d1" stroke-width="1.6" stroke-linecap="round"/>
          </svg>
        </span>
        <span class="brand-text">
          <span class="brand-title">SYRZY</span>
          <span class="brand-sub">RC Boat Workshop</span>
        </span>
      </a>

      <nav class="nav-links" aria-label="Main navigation">
        <button type="button" class="nav-btn ${activeRoute === 'home' ? 'active' : ''}" data-nav="home" id="navWorkshopBtn">Workshop</button>
        <button type="button" class="nav-btn ${activeRoute === 'play' ? 'active' : ''}" data-nav="play" id="navPlayBtn">Play</button>
        <button type="button" class="nav-btn ${activeRoute === 'tracker' ? 'active' : ''}" data-nav="tracker" id="navTrackerBtn">Tracker</button>
        <button type="button" class="nav-btn ${activeRoute === 'shop' ? 'active' : ''}" data-nav="shop" id="navShopBtn">Shop</button>
      </nav>

      <a href="#/tracker" class="nav-progress-pill" id="navProgressPill" title="Overall build progress">
        <span class="pill-label">Progress</span>
        <strong>${progress.done}/${progress.total}</strong>
      </a>
    </div>
  `;

  nav.querySelectorAll('[data-nav]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-nav');
      if (target === 'home') window.location.hash = '#/';
      else if (target === 'play') window.location.hash = '#/play';
      else if (target === 'tracker') window.location.hash = '#/tracker';
      else if (target === 'shop') window.location.hash = '#/shop';
    });
  });

  return nav;
}
