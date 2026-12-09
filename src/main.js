import './style.css';
import { getBoatById } from './data/boats.js';
import { renderNavbar } from './components/navbar.js';
import { renderHomeView } from './components/homeView.js';
import { renderBoatDetailView } from './components/boatDetailView.js';
import { renderPlayView } from './components/playView.js';

const appRoot = document.getElementById('app');

const uiState = {
  collection: 'all',
  search: ''
};

let activeCleanup = null;

function parseRoute() {
  const raw = window.location.hash || '#/';
  if (raw === '#/play') {
    return { view: 'play' };
  }
  if (raw.startsWith('#/boat/')) {
    const rest = raw.replace('#/boat/', '').trim();
    const [slug, tabPart] = rest.split('/');
    const boat = getBoatById(slug);
    if (boat) {
      const initialTab = ['guide', 'customise', 'parts', 'templates', 'downloads'].includes(tabPart)
        ? tabPart
        : 'guide';
      return { view: 'detail', boat, initialTab };
    }
  }
  if (raw === '#/shop') return { view: 'home', scrollTarget: 'shop' };
  if (raw === '#/tracker') return { view: 'home', scrollTarget: 'tracker' };
  return { view: 'home', scrollTarget: null };
}

function updateNavbarSlot(activeNavKey) {
  const existing = appRoot.querySelector('header.navbar');
  const nextNav = renderNavbar(activeNavKey);
  if (existing) existing.replaceWith(nextNav);
  else appRoot.prepend(nextNav);
}

function renderApp() {
  if (activeCleanup) {
    activeCleanup();
    activeCleanup = null;
  }

  const route = parseRoute();
  appRoot.innerHTML = '';

  const activeNavKey =
    route.view === 'play'
      ? 'play'
      : route.view === 'detail'
      ? 'home'
      : route.scrollTarget === 'shop'
      ? 'shop'
      : route.scrollTarget === 'tracker'
      ? 'tracker'
      : 'home';

  appRoot.appendChild(renderNavbar(activeNavKey));

  const main = document.createElement('main');

  if (route.view === 'play') {
    const playCtrl = renderPlayView(() => {
      window.location.hash = '#/';
    });
    main.appendChild(playCtrl.element);
    activeCleanup = playCtrl.destroy;
    appRoot.appendChild(main);
    window.scrollTo({ top: 0, behavior: 'auto' });
  } else if (route.view === 'detail') {
    const detailCtrl = renderBoatDetailView(
      route.boat,
      () => {
        window.location.hash = '#/';
      },
      () => {
        updateNavbarSlot('home');
      },
      route.initialTab
    );
    main.appendChild(detailCtrl.element);
    activeCleanup = detailCtrl.destroy;
    appRoot.appendChild(main);
    window.scrollTo({ top: 0, behavior: 'auto' });
  } else {
    main.appendChild(renderHomeView(uiState, renderApp));
    appRoot.appendChild(main);

    if (route.scrollTarget) {
      requestAnimationFrame(() => {
        document.getElementById(route.scrollTarget)?.scrollIntoView({ behavior: 'smooth' });
      });
    }
  }

  const footer = document.createElement('footer');
  footer.className = 'workshop-footer';
  footer.innerHTML = `
    <div class="container workshop-footer-inner">
      <span>SYRZY RC Boat Workshop &middot; 3-Boat Interactive Prototype (80cm &middot; 4mm Plywood)</span>
      <span class="mono">Terengganu Warisan &middot; F1 Amerika &middot; Workshop 23</span>
    </div>
  `;
  appRoot.appendChild(footer);
}

window.addEventListener('hashchange', renderApp);
renderApp();
