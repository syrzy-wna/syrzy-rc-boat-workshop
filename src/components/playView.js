import { soundEngine } from '../audio/soundEngine.js';
import { BOATS, getBoatById } from '../data/boats.js';
import { CAMPAIGN_CHAPTERS, getChapterById } from '../data/campaign.js';
import { startRiverRaceGame } from '../game/riverRaceGame.js';
import {
  getBestRaceTime,
  getChapterTrophy,
  getSelectedChapterId,
  getSelectedRaceBoatId,
  hasCustomDesign,
  recordChapterResult,
  recordRaceTime,
  setSelectedChapterId,
  setSelectedRaceBoatId
} from '../state/store.js';

const BOAT_GAME_SPECS = {
  'kolek-lincang': { speedBar: 76, handlingBar: 95, note: 'Sharpest slalom turn radius' },
  payang: { speedBar: 72, handlingBar: 84, note: 'Balanced deep-water handling' },
  liberty: { speedBar: 98, handlingBar: 88, note: 'Highest F1 tunnel top speed' }
};

function formatRaceTime(ms) {
  if (typeof ms !== 'number' || ms <= 0) return '--:--.--';
  const totalSec = ms / 1000;
  const mins = Math.floor(totalSec / 60);
  const secs = Math.floor(totalSec % 60);
  const hundredths = Math.floor((ms % 1000) / 10);
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}.${String(hundredths).padStart(2, '0')}`;
}

function rankLabel(rank) {
  if (rank === 1) return '1st';
  if (rank === 2) return '2nd';
  if (rank === 3) return '3rd';
  return `${rank}th`;
}

function drawMinimap(canvas, mm) {
  if (!canvas || !mm) return;
  const ctx = canvas.getContext('2d');
  const w = canvas.width;
  const h = canvas.height;
  ctx.clearRect(0, 0, w, h);

  // River spline path
  ctx.strokeStyle = 'rgba(56, 163, 209, 0.55)';
  ctx.lineWidth = 6;
  ctx.lineJoin = 'round';
  ctx.beginPath();
  mm.track.forEach((pt, idx) => {
    const px = pt.x * w;
    const py = pt.y * h;
    if (idx === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  });
  ctx.closePath();
  ctx.stroke();

  // Active checkpoint marker
  ctx.fillStyle = '#facc15';
  ctx.beginPath();
  ctx.arc(mm.cp.x * w, mm.cp.y * h, 4.5, 0, Math.PI * 2);
  ctx.fill();

  // Rivals
  mm.rivals.forEach((rv) => {
    ctx.fillStyle = '#fb7185';
    ctx.beginPath();
    ctx.arc(rv.x * w, rv.y * h, 3.6, 0, Math.PI * 2);
    ctx.fill();
  });

  // Player dot
  ctx.fillStyle = '#34c789';
  ctx.beginPath();
  ctx.arc(mm.player.x * w, mm.player.y * h, 4.8, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 1.5;
  ctx.stroke();
}

export function renderPlayView(onBackHome) {
  const wrapper = document.createElement('div');
  wrapper.className = 'play-page container';

  let selectedChapter = getChapterById(getSelectedChapterId());
  let selectedBoat = getBoatById(getSelectedRaceBoatId()) || BOATS[0];
  let gameCtrl = null;
  let userTouchOverride = null;

  function isTouchVisibleNow() {
    if (userTouchOverride !== null) return userTouchOverride;
    return window.matchMedia?.('(pointer: coarse)').matches || window.innerWidth <= 900;
  }

  function stopGame() {
    if (gameCtrl) {
      gameCtrl.dispose();
      gameCtrl = null;
    }
  }

  function renderSelector() {
    stopGame();

    wrapper.innerHTML = `
      <div class="play-header">
        <div>
          <span class="hero-kicker">3-Chapter Story Campaign · Sungai Terengganu Cup</span>
          <h1>Sungai Terengganu Race</h1>
          <p class="play-sub">Pick a Story Chapter and choose your customised boat. Dodge logs, hit boost wakes, and beat the Muara rivals.</p>
        </div>
        <button type="button" class="btn btn-ghost" id="playBackHomeBtn">&larr; Back to Workshop</button>
      </div>

      <!-- STEP 1: STORY CHAPTERS -->
      <div class="play-section-label">1. Select Story Chapter</div>
      <div class="chapter-grid">
        ${CAMPAIGN_CHAPTERS.map((ch) => {
          const isSel = selectedChapter.id === ch.id;
          const trophy = getChapterTrophy(ch.id);
          const trophyBadge = trophy
            ? `<span class="badge ${trophy.rank === 1 ? 'badge-unlocked' : 'badge-locked'}">${rankLabel(trophy.rank)} · ${formatRaceTime(trophy.bestMs)}</span>`
            : `<span class="badge badge-dark">${ch.timeOfDay}</span>`;
          return `
            <article class="chapter-card ${isSel ? 'selected' : ''}" data-pick-chapter="${ch.id}" id="chapter-${ch.id}">
              <div class="chapter-card-top">
                <span class="step-num-tag">Chapter ${ch.chapterNum}</span>
                ${trophyBadge}
              </div>
              <h3>${ch.title}</h3>
              <p class="chapter-story">${ch.storyIntro}</p>
              <div class="chapter-meta">
                <span class="mono">${ch.rivals.length} AI ${ch.rivals.length === 1 ? 'Rival' : 'Rivals'} &middot; 3 Laps</span>
                <span class="mono">${ch.timeOfDay}</span>
              </div>
            </article>
          `;
        }).join('')}
      </div>

      <!-- STEP 2: BOAT PICKER -->
      <div class="play-section-label" style="margin-top:20px;">2. Choose Your Boat (Uses Saved Custom Livery)</div>
      <div class="play-select-grid">
        ${BOATS.map((boat) => {
          const stats = BOAT_GAME_SPECS[boat.id];
          const best = getBestRaceTime(boat.id);
          const isSel = selectedBoat.id === boat.id;
          const isRec = selectedChapter.recommendedBoatId === boat.id;
          const isCustom = hasCustomDesign(boat.id);
          return `
            <article class="play-boat-card ${isSel ? 'selected' : ''}" data-pick-boat="${boat.id}" id="pick-${boat.id}">
              <div class="play-boat-media">
                <img src="${boat.photo}" alt="${boat.fullName}" />
                <div class="boat-media-scrim"></div>
                <span class="badge badge-dark play-best-badge mono">Best: ${formatRaceTime(best)}</span>
                ${isRec ? `<span class="badge badge-unlocked play-rec-badge">Chapter Pick</span>` : ''}
              </div>
              <div class="play-boat-body">
                <div class="play-boat-title-row">
                  <h3>${boat.name}</h3>
                  <span class="badge ${isCustom ? 'badge-mode' : 'badge-dark'}">${isCustom ? 'Custom Livery' : boat.collection}</span>
                </div>
                <p class="play-boat-note">${stats.note}</p>
                <div class="play-stat-bars">
                  <div class="stat-bar-row">
                    <span>Speed</span>
                    <div class="progress-track"><div class="progress-fill" style="width:${stats.speedBar}%"></div></div>
                  </div>
                  <div class="stat-bar-row">
                    <span>Handling</span>
                    <div class="progress-track"><div class="progress-fill" style="width:${stats.handlingBar}%;background:var(--marine);"></div></div>
                  </div>
                </div>
                <button type="button" class="btn ${isSel ? 'btn-primary' : 'btn-ghost'} cust-big-btn" data-launch-boat="${boat.id}" id="launch-${boat.id}">
                  Race ${boat.name} &rarr;
                </button>
              </div>
            </article>
          `;
        }).join('')}
      </div>
    `;

    wrapper.querySelector('#playBackHomeBtn')?.addEventListener('click', () => {
      soundEngine.playClick();
      if (onBackHome) onBackHome();
    });

    wrapper.querySelectorAll('[data-pick-chapter]').forEach((card) => {
      card.addEventListener('click', () => {
        soundEngine.playClick();
        const ch = getChapterById(card.getAttribute('data-pick-chapter'));
        selectedChapter = ch;
        setSelectedChapterId(ch.id);
        renderSelector();
      });
    });

    wrapper.querySelectorAll('[data-pick-boat]').forEach((card) => {
      card.addEventListener('click', (e) => {
        soundEngine.unlock();
        const boatId = card.getAttribute('data-pick-boat');
        const found = BOATS.find((b) => b.id === boatId);
        if (!found) return;
        selectedBoat = found;
        setSelectedRaceBoatId(found.id);
        if (e.target.closest('[data-launch-boat]')) {
          soundEngine.playClick();
          launchRace(found, selectedChapter);
        } else {
          soundEngine.playClick();
          renderSelector();
        }
      });
    });
  }

  function launchRace(boat, chapter) {
    stopGame();
    soundEngine.unlock();
    const savedBest = getBestRaceTime(boat.id);
    const showTouch = isTouchVisibleNow();

    wrapper.innerHTML = `
      <div class="race-topbar">
        <div class="race-title-meta">
          <button type="button" class="btn btn-sm btn-ghost" id="raceSwitchBoatBtn">&larr; Chapters &amp; Boats</button>
          <strong>Ch ${chapter.chapterNum}: ${chapter.title}</strong>
          <span class="badge badge-mode">${boat.name}</span>
        </div>
        <div class="race-actions-top">
          <button type="button" class="btn btn-sm btn-ghost" id="raceSoundBtn">${soundEngine.isMuted() ? 'Sound Off' : 'Sound On'}</button>
          <button type="button" class="btn btn-sm btn-ghost" id="raceTouchToggleBtn">${showTouch ? 'Hide Pad' : 'Touch Pad'}</button>
          <button type="button" class="btn btn-sm btn-ghost" id="raceRestartBtn">Restart</button>
        </div>
      </div>

      <div class="race-stage" id="raceStage">
        <div class="race-canvas-host" id="raceCanvasHost"></div>

        <!-- Top Telemetry HUD -->
        <div class="race-hud-bar">
          <div class="race-hud-pill race-pos-pill">
            <span>POS</span>
            <strong id="hudRank">1st/${chapter.rivals.length + 1}</strong>
          </div>
          <div class="race-hud-pill">
            <span>SPEED</span>
            <strong id="hudSpeed">0 km/h</strong>
          </div>
          <div class="race-hud-pill">
            <span>LAP</span>
            <strong id="hudLap">1 / 3</strong>
          </div>
          <div class="race-hud-pill">
            <span>TIME</span>
            <strong id="hudTime">00:00.00</strong>
          </div>
          <div class="race-hud-pill">
            <span>BEST</span>
            <strong id="hudBest">${formatRaceTime(savedBest)}</strong>
          </div>
          <div class="race-hud-pill race-boost-pill">
            <span>BOOST</span>
            <div class="boost-track"><div class="boost-fill" id="hudBoostFill" style="width:65%"></div></div>
          </div>
          <div class="race-arrow-pill" title="Next gate direction">
            <span id="hudArrow" class="race-arrow-icon">&uarr;</span>
          </div>
        </div>

        <!-- Compact 2D Minimap -->
        <canvas id="raceMinimap" class="race-minimap" width="112" height="112" aria-label="Course minimap"></canvas>

        <!-- Tukang Wan Radio Callout Banner -->
        <div class="race-radio-banner" id="raceRadioBanner" hidden></div>

        <!-- Center 3-2-1-GO! Countdown -->
        <div class="race-countdown-pop" id="raceCountdown" hidden>3</div>

        <div class="race-hit-flash" id="raceHitFlash"></div>

        <!-- Desktop Hint -->
        <div class="race-kb-hint">WASD / Arrows to drive &middot; Shift / Space for Nitro Boost</div>

        <!-- Touch Controls Layer (visible on phone or toggled via Touch Pad button) -->
        <div class="touch-controls-layer ${showTouch ? '' : 'hidden-desktop'}" id="touchControlsLayer" aria-label="Touch steering and throttle">
          <div class="touch-joystick-zone" id="touchJoystickZone">
            <div class="touch-joystick-knob" id="touchJoystickKnob"></div>
            <span class="touch-pad-label">STEER</span>
          </div>

          <div class="touch-pedals-col">
            <div style="display:flex;gap:8px;align-items:center;">
              <button type="button" class="touch-brake-btn" id="touchBrakeBtn">BRAKE</button>
              <button type="button" class="touch-boost-btn" id="touchBoostBtn">BOOST</button>
            </div>
            <button type="button" class="touch-throttle-btn" id="touchThrottleBtn">GO</button>
          </div>
        </div>

        <!-- Finish Trophy Overlay -->
        <div class="race-finish-overlay" id="raceFinishOverlay" hidden>
          <div class="race-finish-card">
            <img src="${boat.photo}" alt="${boat.fullName}" class="race-finish-img" />
            <span class="badge badge-unlocked" id="finishRecordBadge">PODIUM FINISH</span>
            <h2 id="finishHeading">Finished!</h2>
            <p class="finish-story-quote" id="finishEpilogue"></p>
            <div class="finish-times-grid">
              <div>
                <div class="spec-tile-k">Your Time</div>
                <div class="estimate-big" id="finishTimeVal">00:00.00</div>
              </div>
              <div>
                <div class="spec-tile-k">Best Time</div>
                <div class="estimate-big" style="color:var(--brass);" id="finishBestVal">00:00.00</div>
              </div>
            </div>
            <div class="finish-actions">
              <button type="button" class="btn btn-primary cust-big-btn" id="finishNextChapterBtn" hidden>
                Next Chapter &rarr;
              </button>
              <button type="button" class="btn btn-marine cust-big-btn" id="finishBuildBtn">
                Build this boat in the Workshop &rarr;
              </button>
              <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
                <button type="button" class="btn btn-ghost cust-big-btn" id="finishAgainBtn">Race Again</button>
                <button type="button" class="btn btn-ghost cust-big-btn" id="finishSwitchBtn">Chapters</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;

    const canvasHost = wrapper.querySelector('#raceCanvasHost');
    const hudRank = wrapper.querySelector('#hudRank');
    const hudSpeed = wrapper.querySelector('#hudSpeed');
    const hudLap = wrapper.querySelector('#hudLap');
    const hudTime = wrapper.querySelector('#hudTime');
    const hudBest = wrapper.querySelector('#hudBest');
    const hudBoostFill = wrapper.querySelector('#hudBoostFill');
    const hudArrow = wrapper.querySelector('#hudArrow');
    const minimapCanvas = wrapper.querySelector('#raceMinimap');
    const radioBanner = wrapper.querySelector('#raceRadioBanner');
    const countdownEl = wrapper.querySelector('#raceCountdown');
    const hitFlash = wrapper.querySelector('#raceHitFlash');
    const finishOverlay = wrapper.querySelector('#raceFinishOverlay');

    let radioTimeout = 0;

    gameCtrl = startRiverRaceGame(canvasHost, boat, chapter, {
      onCountdown(txt) {
        if (!countdownEl) return;
        if (!txt) {
          countdownEl.hidden = true;
        } else {
          countdownEl.textContent = txt;
          countdownEl.hidden = false;
        }
      },
      onRadio(msg) {
        if (!radioBanner || !msg) return;
        radioBanner.textContent = msg;
        radioBanner.hidden = false;
        window.clearTimeout(radioTimeout);
        radioTimeout = window.setTimeout(() => {
          radioBanner.hidden = true;
        }, 4200);
      },
      onHudUpdate(info) {
        if (hudRank) hudRank.textContent = `${rankLabel(info.rank)}/${info.totalRacers}`;
        if (hudSpeed) hudSpeed.textContent = `${info.speedKmh} km/h`;
        if (hudLap) hudLap.textContent = `${info.lap} / ${info.totalLaps}`;
        if (hudTime) hudTime.textContent = formatRaceTime(info.elapsedMs);
        if (hudArrow) hudArrow.style.transform = `rotate(${info.arrowDeg}deg)`;
        if (hudBoostFill) {
          hudBoostFill.style.width = `${info.boostEnergy}%`;
          hudBoostFill.classList.toggle('boosting', info.isBoosting);
        }
        if (hitFlash) hitFlash.classList.toggle('active', info.hitFlash);
        drawMinimap(minimapCanvas, info.minimap);
      },
      onFinish({ timeMs, rank, totalRacers }) {
        const rec = recordRaceTime(boat.id, timeMs);
        recordChapterResult(chapter.id, rank, timeMs);

        const tEl = wrapper.querySelector('#finishTimeVal');
        const bEl = wrapper.querySelector('#finishBestVal');
        const badgeEl = wrapper.querySelector('#finishRecordBadge');
        const headEl = wrapper.querySelector('#finishHeading');
        const epiEl = wrapper.querySelector('#finishEpilogue');
        const nextBtn = wrapper.querySelector('#finishNextChapterBtn');

        if (tEl) tEl.textContent = formatRaceTime(timeMs);
        if (bEl) bEl.textContent = formatRaceTime(rec.bestMs);
        if (hudBest) hudBest.textContent = formatRaceTime(rec.bestMs);

        if (badgeEl) {
          badgeEl.textContent =
            rank === 1 ? '1ST PLACE GOLD TROPHY!' : `${rankLabel(rank)} OF ${totalRacers} · ${rec.isNewRecord ? 'NEW BEST!' : 'FINISHED'}`;
        }
        if (headEl) {
          headEl.textContent = rank === 1 ? `${boat.name} Wins ${chapter.title}!` : `${boat.name} Finished ${rankLabel(rank)}!`;
        }
        if (epiEl) {
          epiEl.textContent = rank === 1 ? chapter.epilogueWin : chapter.epiloguePlace;
        }
        const nextCh = CAMPAIGN_CHAPTERS.find((c) => c.chapterNum === chapter.chapterNum + 1);
        if (nextBtn) {
          if (nextCh) {
            nextBtn.hidden = false;
            nextBtn.textContent = `Next: Chapter ${nextCh.chapterNum} (${nextCh.timeOfDay}) →`;
            nextBtn.onclick = () => {
              soundEngine.playClick();
              selectedChapter = nextCh;
              setSelectedChapterId(nextCh.id);
              launchRace(boat, nextCh);
            };
          } else {
            nextBtn.hidden = true;
          }
        }
        if (finishOverlay) finishOverlay.hidden = false;
      }
    });

    // Sound & Touch Toggles
    wrapper.querySelector('#raceSoundBtn')?.addEventListener('click', (e) => {
      const m = soundEngine.toggleMuted();
      e.currentTarget.textContent = m ? 'Sound Off' : 'Sound On';
    });

    wrapper.querySelector('#raceTouchToggleBtn')?.addEventListener('click', (e) => {
      const next = !isTouchVisibleNow();
      userTouchOverride = next;
      wrapper.querySelector('#touchControlsLayer')?.classList.toggle('hidden-desktop', !next);
      e.currentTarget.textContent = next ? 'Hide Pad' : 'Touch Pad';
    });

    // Multi-touch Joystick
    const joyZone = wrapper.querySelector('#touchJoystickZone');
    const joyKnob = wrapper.querySelector('#touchJoystickKnob');
    let joyPointerId = null;

    function updateJoystick(clientX, clientY) {
      if (!joyZone || !joyKnob || !gameCtrl) return;
      const rect = joyZone.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const maxR = rect.width * 0.36;
      let dx = clientX - cx;
      let dy = clientY - cy;
      const dist = Math.hypot(dx, dy);
      if (dist > maxR) {
        dx = (dx / dist) * maxR;
        dy = (dy / dist) * maxR;
      }
      joyKnob.style.transform = `translate(${dx}px, ${dy}px)`;
      gameCtrl.setTouchControl({ steer: Math.max(-1, Math.min(1, -(dx / maxR))) });
    }

    function resetJoystick() {
      joyPointerId = null;
      if (joyKnob) joyKnob.style.transform = 'translate(0px, 0px)';
      if (gameCtrl) gameCtrl.setTouchControl({ steer: 0 });
    }

    joyZone?.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      soundEngine.unlock();
      joyPointerId = e.pointerId;
      joyZone.setPointerCapture(e.pointerId);
      updateJoystick(e.clientX, e.clientY);
    });
    joyZone?.addEventListener('pointermove', (e) => {
      if (e.pointerId !== joyPointerId) return;
      e.preventDefault();
      updateJoystick(e.clientX, e.clientY);
    });
    joyZone?.addEventListener('pointerup', (e) => { if (e.pointerId === joyPointerId) resetJoystick(); });
    joyZone?.addEventListener('pointercancel', (e) => { if (e.pointerId === joyPointerId) resetJoystick(); });

    // Multi-touch GO / BRAKE / BOOST
    const throttleBtn = wrapper.querySelector('#touchThrottleBtn');
    const brakeBtn = wrapper.querySelector('#touchBrakeBtn');
    const boostBtn = wrapper.querySelector('#touchBoostBtn');
    let throtPid = null;
    let brakePid = null;

    throttleBtn?.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      soundEngine.unlock();
      throtPid = e.pointerId;
      throttleBtn.setPointerCapture(e.pointerId);
      throttleBtn.classList.add('pressed');
      gameCtrl?.setTouchControl({ throttle: 1 });
    });
    const endThrottle = (e) => {
      if (e.pointerId !== throtPid) return;
      throtPid = null;
      throttleBtn.classList.remove('pressed');
      gameCtrl?.setTouchControl({ throttle: 0 });
    };
    throttleBtn?.addEventListener('pointerup', endThrottle);
    throttleBtn?.addEventListener('pointercancel', endThrottle);

    brakeBtn?.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      brakePid = e.pointerId;
      brakeBtn.setPointerCapture(e.pointerId);
      brakeBtn.classList.add('pressed');
      gameCtrl?.setTouchControl({ throttle: -0.7 });
    });
    const endBrake = (e) => {
      if (e.pointerId !== brakePid) return;
      brakePid = null;
      brakeBtn.classList.remove('pressed');
      gameCtrl?.setTouchControl({ throttle: 0 });
    };
    brakeBtn?.addEventListener('pointerup', endBrake);
    brakeBtn?.addEventListener('pointercancel', endBrake);

    boostBtn?.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      soundEngine.unlock();
      gameCtrl?.triggerBoost();
    });

    wrapper.querySelector('#raceSwitchBoatBtn')?.addEventListener('click', () => {
      soundEngine.playClick();
      renderSelector();
    });
    wrapper.querySelector('#raceRestartBtn')?.addEventListener('click', () => {
      soundEngine.playClick();
      if (finishOverlay) finishOverlay.hidden = true;
      gameCtrl?.restart();
    });
    wrapper.querySelector('#finishAgainBtn')?.addEventListener('click', () => {
      soundEngine.playClick();
      if (finishOverlay) finishOverlay.hidden = true;
      gameCtrl?.restart();
    });
    wrapper.querySelector('#finishSwitchBtn')?.addEventListener('click', () => {
      soundEngine.playClick();
      renderSelector();
    });
    wrapper.querySelector('#finishBuildBtn')?.addEventListener('click', () => {
      soundEngine.playClick();
      window.location.hash = `#/boat/${boat.id}`;
    });
  }

  renderSelector();

  return {
    element: wrapper,
    destroy() {
      stopGame();
    }
  };
}
