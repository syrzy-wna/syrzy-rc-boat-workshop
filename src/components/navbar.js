import { soundEngine } from '../audio/soundEngine.js';
import { getOverallProgress } from '../state/store.js';

function speakerSvg(muted) {
  if (muted) {
    return `
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M11 5L6 9H3V15H6L11 19V5Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>
        <path d="M21 9L15 15M15 9L21 15" stroke="#fb7185" stroke-width="1.8" stroke-linecap="round"/>
      </svg>
    `;
  }
  return `
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M11 5L6 9H3V15H6L11 19V5Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>
      <path d="M15.5 8.5C16.8 9.8 16.8 14.2 15.5 15.5M18.5 6C21 8.8 21 15.2 18.5 18" stroke="#38a3d1" stroke-width="1.8" stroke-linecap="round"/>
    </svg>
  `;
}

export function renderNavbar(activeRoute) {
  const progress = getOverallProgress();
  const muted = soundEngine.isMuted();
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

      <div style="display:flex;align-items:center;gap:8px;flex-shrink:0;">
        <button type="button" class="nav-sound-btn ${muted ? 'muted' : ''}" id="navSoundBtn" title="${muted ? 'Unmute Sound' : 'Mute Sound'}" aria-label="Toggle workshop sound">
          ${speakerSvg(muted)}
        </button>
        <a href="#/tracker" class="nav-progress-pill" id="navProgressPill" title="Overall build progress">
          <span class="pill-label">Progress</span>
          <strong>${progress.done}/${progress.total}</strong>
        </a>
      </div>
    </div>
  `;

  nav.querySelectorAll('[data-nav]').forEach((btn) => {
    btn.addEventListener('click', () => {
      soundEngine.playClick();
      const target = btn.getAttribute('data-nav');
      if (target === 'home') window.location.hash = '#/';
      else if (target === 'play') window.location.hash = '#/play';
      else if (target === 'tracker') window.location.hash = '#/tracker';
      else if (target === 'shop') window.location.hash = '#/shop';
    });
  });

  nav.querySelector('#navSoundBtn')?.addEventListener('click', (e) => {
    const nextMuted = soundEngine.toggleMuted();
    e.currentTarget.classList.toggle('muted', nextMuted);
    e.currentTarget.title = nextMuted ? 'Unmute Sound' : 'Mute Sound';
    e.currentTarget.innerHTML = speakerSvg(nextMuted);
  });

  return nav;
}
