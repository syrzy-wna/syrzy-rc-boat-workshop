import { soundEngine } from '../audio/soundEngine.js';
import { BOATS } from '../data/boats.js';
import { CAMPAIGN_CHAPTERS } from '../data/campaign.js';
import { COLLECTIONS } from '../data/shop.js';
import {
  getBoatProgress,
  getChapterTrophy,
  getOverallProgress,
  getTotalTrophiesWon,
  hasCustomDesign,
  isBoatUnlocked,
  setSelectedChapterId
} from '../state/store.js';
import { renderShopSection } from './shopSection.js';

function renderDifficultyBars(level) {
  return [1, 2, 3]
    .map((i) => `<span class="diff-bar ${i <= level ? 'filled' : ''}"></span>`)
    .join('');
}

export function renderHomeView(uiState, rerender) {
  const frag = document.createDocumentFragment();
  const overall = getOverallProgress();

  const radius = 30;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (overall.pct / 100) * circumference;

  // 1. HERO + BUILD TRACKER DASHBOARD
  const hero = document.createElement('section');
  hero.className = 'hero-section';
  hero.innerHTML = `
    <div class="container">
      <div class="hero-grid">
        <div class="hero-showcase">
          <div class="hero-bg-mosaic" aria-hidden="true">
            <img class="mosaic-lead" src="./photos/payang.jpg" alt="" />
            <img src="./photos/liberty.jpg" alt="" />
            <img src="./photos/kolek-lincang.jpg" alt="" />
          </div>
          <div class="hero-scrim"></div>
          <div class="hero-content">
            <span class="hero-kicker">3-Boat Interactive Prototype · 4mm Plywood · 80cm</span>
            <h1>SYRZY RC Boat Workshop</h1>
            <p class="hero-sub">
              Inspect 3D hulls, track every build step, print 1:1 A4 templates, and cut laser SVG &amp; DXF plans.
            </p>
            <div class="hero-actions">
              <button type="button" class="btn btn-primary" id="heroExploreBtn">Explore 3 Prototype Boats</button>
              <button type="button" class="btn btn-marine" id="heroPlayBtn">Sungai Terengganu Race</button>
              <button type="button" class="btn btn-ghost" id="heroShopBtn">Shop 5 Packs</button>
            </div>
          </div>
        </div>

        <aside class="tracker-card" id="tracker">
          <div class="tracker-head">
            <div>
              <div class="tracker-kicker">Workshop Bench</div>
              <h2 class="tracker-title">Build Tracker</h2>
            </div>
            <span class="badge badge-dark mono">${overall.unlockedCount}/${overall.totalBoats} Unlocked</span>
          </div>

          <div class="tracker-ring-row">
            <div class="ring-wrap">
              <svg viewBox="0 0 74 74">
                <circle cx="37" cy="37" r="${radius}" fill="none" stroke="rgba(255,255,255,0.08)" stroke-width="6" />
                <circle
                  cx="37" cy="37" r="${radius}" fill="none"
                  stroke="${overall.pct === 100 ? '#34c789' : '#d4a259'}"
                  stroke-width="6"
                  stroke-linecap="round"
                  stroke-dasharray="${circumference.toFixed(1)}"
                  stroke-dashoffset="${dashOffset.toFixed(1)}"
                />
              </svg>
              <div class="ring-center">${overall.pct}%</div>
            </div>
            <div class="tracker-stats">
              <div>
                <div class="stat-mini-label">Steps Done</div>
                <div class="stat-mini-val">${overall.done} / ${overall.total}</div>
              </div>
              <div>
                <div class="stat-mini-label">Active Fleet</div>
                <div class="stat-mini-val">3 / 39</div>
              </div>
              <div>
                <div class="stat-mini-label">Collections</div>
                <div class="stat-mini-val">3 Series</div>
              </div>
              <div>
                <div class="stat-mini-label">Hull Spec</div>
                <div class="stat-mini-val">80cm · 4mm</div>
              </div>
            </div>
          </div>

          <div class="tracker-bars">
            ${BOATS.map((boat) => {
              const p = getBoatProgress(boat.id);
              const unlocked = isBoatUnlocked(boat.id);
              return `
                <div class="tracker-boat-row" data-open-boat="${boat.id}" role="button" tabindex="0">
                  <img class="tracker-thumb" src="${boat.photo}" alt="${boat.name}" />
                  <div class="tracker-boat-meta">
                    <div class="tracker-boat-name">
                      <span>${boat.name}</span>
                      ${unlocked ? '' : '<span style="color:var(--brass);font-size:11px;">Locked</span>'}
                    </div>
                    <div class="progress-track">
                      <div class="progress-fill ${p.pct === 100 ? 'complete' : ''}" style="width:${p.pct}%"></div>
                    </div>
                  </div>
                  <div class="tracker-step-count">${p.done}/${p.total}</div>
                </div>
              `;
            }).join('')}
          </div>
        </aside>
      </div>
    </div>
  `;

  hero.querySelector('#heroExploreBtn')?.addEventListener('click', () => {
    document.getElementById('fleet-section')?.scrollIntoView({ behavior: 'smooth' });
  });
  hero.querySelector('#heroPlayBtn')?.addEventListener('click', () => {
    window.location.hash = '#/play';
  });
  hero.querySelector('#heroShopBtn')?.addEventListener('click', () => {
    document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth' });
  });
  hero.querySelectorAll('[data-open-boat]').forEach((row) => {
    const go = () => {
      window.location.hash = `#/boat/${row.getAttribute('data-open-boat')}`;
    };
    row.addEventListener('click', go);
    row.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        go();
      }
    });
  });

  frag.appendChild(hero);

  // 2. FLEET FILTER, SEARCH & CARDS
  const mainContainer = document.createElement('div');
  mainContainer.className = 'container';

  const fleetSection = document.createElement('section');
  fleetSection.id = 'fleet-section';

  const query = (uiState.search || '').trim().toLowerCase();
  const filteredBoats = BOATS.filter((boat) => {
    const matchCol = uiState.collection === 'all' || boat.collectionId === uiState.collection;
    const matchSearch =
      !query ||
      boat.name.toLowerCase().includes(query) ||
      boat.fullName.toLowerCase().includes(query) ||
      boat.collection.toLowerCase().includes(query);
    return matchCol && matchSearch;
  });

  fleetSection.innerHTML = `
    <div class="section-header">
      <h2>Prototype Workshop Fleet</h2>
      <span class="section-sub">Showing ${filteredBoats.length} of ${BOATS.length} prototype boats</span>
    </div>

    <div class="fleet-controls">
      <div class="filter-chips" role="tablist" aria-label="Filter by collection">
        ${COLLECTIONS.map((col) => `
          <button
            type="button"
            class="chip-btn ${uiState.collection === col.id ? 'active' : ''}"
            data-filter-col="${col.id}"
            id="filter-${col.id}"
          >
            <span>${col.label}</span>
            <span class="chip-count">${col.id === 'workshop23' ? '23 Soon' : col.count}</span>
          </button>
        `).join('')}
      </div>

      <div class="search-box">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="11" cy="11" r="7" stroke="currentColor" stroke-width="2" />
          <path d="M16.5 16.5L21 21" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
        </svg>
        <input
          type="search"
          class="search-input"
          id="boatSearchInput"
          placeholder="Search boat name..."
          value="${(uiState.search || '').replace(/"/g, '&quot;')}"
          aria-label="Search by boat name"
        />
        ${uiState.search ? '<button type="button" class="search-clear" id="clearSearchBtn" aria-label="Clear search">&times;</button>' : ''}
      </div>
    </div>

    <div class="fleet-grid" id="fleetGrid">
      ${
        filteredBoats.length > 0
          ? filteredBoats
              .map((boat) => {
                const unlocked = isBoatUnlocked(boat.id);
                const p = getBoatProgress(boat.id);
                const isCustom = hasCustomDesign(boat.id);
                return `
                  <article class="boat-card" data-boat-card="${boat.id}" id="card-${boat.id}">
                    <div class="boat-card-media">
                      <img src="${boat.photo}" alt="${boat.fullName}" />
                      <div class="boat-media-scrim"></div>
                      <div class="boat-media-top">
                        <span class="badge badge-dark">${boat.collection}</span>
                        <span class="badge ${unlocked ? 'badge-unlocked' : 'badge-locked'}">
                          ${unlocked ? 'Unlocked' : 'Locked · Demo'}
                        </span>
                      </div>
                      <div class="boat-media-bottom">
                        <span class="badge badge-mode">${boat.modeLabel}</span>
                        <span class="badge badge-dark mono">${isCustom ? 'Custom Livery' : `${boat.specs.a4Pages} A4 Pages`}</span>
                      </div>
                    </div>

                    <div class="boat-card-body">
                      <div class="boat-title-row">
                        <div>
                          <h3>${boat.name}</h3>
                          <div class="boat-tag">${boat.tag}</div>
                        </div>
                        <div class="diff-meter" title="Difficulty: ${boat.difficulty}">
                          <span class="diff-bars">${renderDifficultyBars(boat.difficultyLevel)}</span>
                          <span>${boat.difficulty}</span>
                        </div>
                      </div>

                      <div class="spec-strip">
                        <div>
                          <div class="spec-cell-label">Length</div>
                          <div class="spec-cell-val">${boat.specs.lengthLabel}</div>
                        </div>
                        <div>
                          <div class="spec-cell-label">Beam</div>
                          <div class="spec-cell-val">${boat.specs.beamMm}mm</div>
                        </div>
                        <div>
                          <div class="spec-cell-label">Material</div>
                          <div class="spec-cell-val">4mm Ply</div>
                        </div>
                        <div>
                          <div class="spec-cell-label">Build Time</div>
                          <div class="spec-cell-val">${boat.buildTime}</div>
                        </div>
                      </div>

                      <div class="boat-card-footer">
                        <div class="card-progress-inline">
                          <span>Build ${p.done}/${p.total} steps · ${p.pct}%</span>
                          <div class="progress-track">
                            <div class="progress-fill ${p.pct === 100 ? 'complete' : ''}" style="width:${p.pct}%"></div>
                          </div>
                        </div>
                        <div style="display:flex;gap:6px;">
                          <button type="button" class="btn btn-sm btn-ghost" data-customise-boat="${boat.id}">
                            Customise
                          </button>
                          <button type="button" class="btn btn-sm ${unlocked ? 'btn-primary' : 'btn-ghost'}">
                            3D &rarr;
                          </button>
                        </div>
                      </div>
                    </div>
                  </article>
                `;
              })
              .join('')
          : uiState.collection === 'workshop23'
          ? `
            <div class="empty-state-card">
              <h3>Workshop 23 Collection — Rolling Out Next</h3>
              <p>This prototype starts with Kolek Lincang, Payang, and Liberty F1. All 23 Workshop patrol, tug &amp; workboat hulls are included in the Workshop 23 ($59 USD) and MEGA Bundle ($79 USD) packs.</p>
              <button type="button" class="btn btn-primary" id="emptyGoShopBtn">View Workshop 23 Pack ($59 USD)</button>
            </div>
          `
          : `
            <div class="empty-state-card">
              <h3>No boats match "${uiState.search}"</h3>
              <p>Try searching for Kolek Lincang, Payang, or Liberty.</p>
              <button type="button" class="btn btn-ghost" id="emptyResetFilterBtn">Reset Filters</button>
            </div>
          `
      }
    </div>
  `;

  fleetSection.querySelectorAll('[data-filter-col]').forEach((btn) => {
    btn.addEventListener('click', () => {
      soundEngine.playClick();
      uiState.collection = btn.getAttribute('data-filter-col');
      rerender();
    });
  });

  const searchInput = fleetSection.querySelector('#boatSearchInput');
  searchInput?.addEventListener('input', (e) => {
    uiState.search = e.target.value;
    const caret = e.target.selectionStart;
    rerender();
    const nextInput = document.getElementById('boatSearchInput');
    if (nextInput) {
      nextInput.focus();
      if (typeof caret === 'number') {
        nextInput.setSelectionRange(caret, caret);
      }
    }
  });

  fleetSection.querySelector('#clearSearchBtn')?.addEventListener('click', () => {
    uiState.search = '';
    rerender();
  });

  fleetSection.querySelector('#emptyResetFilterBtn')?.addEventListener('click', () => {
    uiState.collection = 'all';
    uiState.search = '';
    rerender();
  });

  fleetSection.querySelector('#emptyGoShopBtn')?.addEventListener('click', () => {
    document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth' });
  });

  fleetSection.querySelectorAll('[data-boat-card]').forEach((card) => {
    card.addEventListener('click', (e) => {
      soundEngine.playClick();
      const customBtn = e.target.closest('[data-customise-boat]');
      if (customBtn) {
        window.location.hash = `#/boat/${customBtn.getAttribute('data-customise-boat')}/customise`;
      } else {
        window.location.hash = `#/boat/${card.getAttribute('data-boat-card')}`;
      }
    });
  });

  mainContainer.appendChild(fleetSection);

  const trophiesWon = getTotalTrophiesWon();
  const raceBanner = document.createElement('section');
  raceBanner.className = 'home-race-banner';
  raceBanner.id = 'race-banner';
  raceBanner.innerHTML = `
    <div class="home-race-copy">
      <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:6px;">
        <span class="hero-kicker" style="margin:0;">3-Chapter Story Campaign &middot; Web Audio &amp; GLSL Water</span>
        <span class="badge badge-dark mono">${trophiesWon}/3 Cups Won</span>
      </div>
      <h2>Sungai Terengganu Race</h2>
      <p>Outrun Tukang Wan’s Pulau Duyong rivals past Jambatan Angkat across Dawn, Sunset, and Twilight heats with live Nitro Boost and engine sound.</p>
      <div class="home-chapters-pills">
        ${CAMPAIGN_CHAPTERS.map((ch) => {
          const t = getChapterTrophy(ch.id);
          return `
            <button type="button" class="home-chapter-pill" data-home-chapter="${ch.id}">
              <span class="mono" style="color:var(--brass);">Ch ${ch.chapterNum}</span>
              <span>${ch.title}</span>
              ${t ? `<span style="color:var(--emerald);font-weight:700;">#${t.rank}</span>` : ''}
            </button>
          `;
        }).join('')}
      </div>
      <div class="home-race-actions" style="margin-top:14px;">
        <button type="button" class="btn btn-marine" id="bannerPlayRaceBtn">Play Sungai Terengganu Race &rarr;</button>
      </div>
    </div>
    <div class="home-race-thumbs" aria-hidden="true">
      <img src="./photos/kolek-lincang.jpg" alt="" />
      <img src="./photos/payang.jpg" alt="" />
      <img src="./photos/liberty.jpg" alt="" />
    </div>
  `;
  raceBanner.querySelector('#bannerPlayRaceBtn')?.addEventListener('click', () => {
    soundEngine.playClick();
    window.location.hash = '#/play';
  });
  raceBanner.querySelectorAll('[data-home-chapter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      soundEngine.playClick();
      setSelectedChapterId(btn.getAttribute('data-home-chapter'));
      window.location.hash = '#/play';
    });
  });
  mainContainer.appendChild(raceBanner);

  mainContainer.appendChild(renderShopSection(rerender));
  frag.appendChild(mainContainer);

  return frag;
}
