import { BOATS } from '../data/boats.js';
import { startRiverRaceGame } from '../game/riverRaceGame.js';
import { getBestRaceTime, recordRaceTime } from '../state/store.js';

const BOAT_GAME_SPECS = {
  'kolek-lincang': { speedBar: 74, handlingBar: 95, stabilityBar: 84, note: 'Sharpest slalom turn radius' },
  payang: { speedBar: 70, handlingBar: 82, stabilityBar: 92, note: 'Balanced deep-water handling' },
  liberty: { speedBar: 98, handlingBar: 86, stabilityBar: 88, note: 'Highest F1 tunnel straightaway speed' }
};

function formatRaceTime(ms) {
  if (typeof ms !== 'number' || ms <= 0) return '--:--.--';
  const totalSec = ms / 1000;
  const mins = Math.floor(totalSec / 60);
  const secs = Math.floor(totalSec % 60);
  const hundredths = Math.floor((ms % 1000) / 10);
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}.${String(hundredths).padStart(2, '0')}`;
}

export function renderPlayView(onBackHome) {
  const wrapper = document.createElement('div');
  wrapper.className = 'play-page container';

  let selectedBoat = BOATS[0];
  let gameCtrl = null;
  let phase = 'select'; // 'select' | 'racing' | 'finish'
  let finishResult = null;

  function stopGame() {
    if (gameCtrl) {
      gameCtrl.dispose();
      gameCtrl = null;
    }
  }

  function renderBoatSelector() {
    stopGame();
    phase = 'select';

    wrapper.innerHTML = `
      <div class="play-header">
        <div>
          <span class="hero-kicker">3-Lap River Circuit · Three.js</span>
          <h1>Sungai Terengganu Race</h1>
          <p class="play-sub">Pick your 80cm plywood boat, dodge floating logs &amp; markers, hit all 6 river gates across 3 laps.</p>
        </div>
        <button type="button" class="btn btn-ghost" id="playBackHomeBtn">&larr; Back to Workshop</button>
      </div>

      <div class="play-select-grid">
        ${BOATS.map((boat) => {
          const stats = BOAT_GAME_SPECS[boat.id];
          const best = getBestRaceTime(boat.id);
          const isSel = selectedBoat.id === boat.id;
          return `
            <article class="play-boat-card ${isSel ? 'selected' : ''}" data-pick-boat="${boat.id}" id="pick-${boat.id}">
              <div class="play-boat-media">
                <img src="${boat.photo}" alt="${boat.fullName}" />
                <div class="boat-media-scrim"></div>
                <span class="badge badge-dark play-best-badge mono">Best: ${formatRaceTime(best)}</span>
              </div>
              <div class="play-boat-body">
                <div class="play-boat-title-row">
                  <h3>${boat.name}</h3>
                  <span class="badge badge-mode">${boat.collection}</span>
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
                <button type="button" class="btn ${isSel ? 'btn-primary' : 'btn-ghost'}" data-launch-boat="${boat.id}" id="launch-${boat.id}">
                  Race ${boat.name} &rarr;
                </button>
              </div>
            </article>
          `;
        }).join('')}
      </div>
    `;

    wrapper.querySelector('#playBackHomeBtn')?.addEventListener('click', () => {
      if (onBackHome) onBackHome();
    });

    wrapper.querySelectorAll('[data-pick-boat]').forEach((card) => {
      card.addEventListener('click', (e) => {
        const boatId = card.getAttribute('data-pick-boat');
        const found = BOATS.find((b) => b.id === boatId);
        if (!found) return;
        selectedBoat = found;
        if (e.target.closest('[data-launch-boat]')) {
          launchRace(found);
        } else {
          renderBoatSelector();
        }
      });
    });
  }

  function launchRace(boat) {
    stopGame();
    phase = 'racing';
    finishResult = null;
    const savedBest = getBestRaceTime(boat.id);

    wrapper.innerHTML = `
      <div class="race-topbar">
        <div class="race-title-meta">
          <button type="button" class="btn btn-sm btn-ghost" id="raceSwitchBoatBtn">&larr; Pick Boat</button>
          <strong>${boat.name}</strong>
          <span class="badge badge-dark mono">Sungai Terengganu</span>
        </div>
        <div class="race-actions-top">
          <button type="button" class="btn btn-sm btn-ghost" id="raceRestartBtn">Restart</button>
        </div>
      </div>

      <div class="race-stage" id="raceStage">
        <div class="race-canvas-host" id="raceCanvasHost"></div>

        <!-- Minimal Top Race HUD -->
        <div class="race-hud-bar">
          <div class="race-hud-pill">
            <span>SPEED</span>
            <strong id="hudSpeed">0 km/h</strong>
          </div>
          <div class="race-hud-pill">
            <span>LAP</span>
            <strong id="hudLap">1 / 3</strong>
          </div>
          <div class="race-hud-pill">
            <span>GATE</span>
            <strong id="hudCp">1 / 6</strong>
          </div>
          <div class="race-hud-pill">
            <span>TIME</span>
            <strong id="hudTime">00:00.00</strong>
          </div>
          <div class="race-hud-pill">
            <span>BEST</span>
            <strong id="hudBest">${formatRaceTime(savedBest)}</strong>
          </div>
          <div class="race-arrow-pill" title="Next gate direction">
            <span id="hudArrow" class="race-arrow-icon">&uarr;</span>
          </div>
        </div>

        <div class="race-hit-flash" id="raceHitFlash"></div>

        <!-- Desktop Hint -->
        <div class="race-kb-hint">W / A / S / D or Arrow Keys to drive</div>

        <!-- Mobile Multi-Touch Controls -->
        <div class="touch-controls-layer" aria-label="Touch steering and throttle">
          <div class="touch-joystick-zone" id="touchJoystickZone">
            <div class="touch-joystick-knob" id="touchJoystickKnob"></div>
            <span class="touch-pad-label">STEER</span>
          </div>

          <div class="touch-pedals-col">
            <button type="button" class="touch-brake-btn" id="touchBrakeBtn">BRAKE</button>
            <button type="button" class="touch-throttle-btn" id="touchThrottleBtn">GO</button>
          </div>
        </div>

        <!-- Finish Overlay -->
        <div class="race-finish-overlay" id="raceFinishOverlay" hidden>
          <div class="race-finish-card">
            <img src="${boat.photo}" alt="${boat.fullName}" class="race-finish-img" />
            <span class="badge badge-unlocked" id="finishRecordBadge">RACE COMPLETE</span>
            <h2>${boat.name} Finished 3 Laps!</h2>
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
              <button type="button" class="btn btn-primary cust-big-btn" id="finishBuildBtn">
                Build this boat in the Workshop &rarr;
              </button>
              <button type="button" class="btn btn-marine cust-big-btn" id="finishAgainBtn">Race Again</button>
              <button type="button" class="btn btn-ghost cust-big-btn" id="finishSwitchBtn">Change Boat</button>
            </div>
          </div>
        </div>
      </div>
    `;

    const canvasHost = wrapper.querySelector('#raceCanvasHost');
    const hudSpeed = wrapper.querySelector('#hudSpeed');
    const hudLap = wrapper.querySelector('#hudLap');
    const hudCp = wrapper.querySelector('#hudCp');
    const hudTime = wrapper.querySelector('#hudTime');
    const hudBest = wrapper.querySelector('#hudBest');
    const hudArrow = wrapper.querySelector('#hudArrow');
    const hitFlash = wrapper.querySelector('#raceHitFlash');
    const finishOverlay = wrapper.querySelector('#raceFinishOverlay');

    gameCtrl = startRiverRaceGame(canvasHost, boat, {
      onHudUpdate(info) {
        if (hudSpeed) hudSpeed.textContent = `${info.speedKmh} km/h`;
        if (hudLap) hudLap.textContent = `${info.lap} / ${info.totalLaps}`;
        if (hudCp) hudCp.textContent = `${info.cpIndex} / ${info.totalCps}`;
        if (hudTime) hudTime.textContent = formatRaceTime(info.elapsedMs);
        if (hudArrow) hudArrow.style.transform = `rotate(${info.arrowDeg}deg)`;
        if (hitFlash) hitFlash.classList.toggle('active', info.hitFlash);
      },
      onFinish(timeMs) {
        phase = 'finish';
        const rec = recordRaceTime(boat.id, timeMs);
        finishResult = { timeMs, ...rec };
        const tEl = wrapper.querySelector('#finishTimeVal');
        const bEl = wrapper.querySelector('#finishBestVal');
        const badgeEl = wrapper.querySelector('#finishRecordBadge');
        if (tEl) tEl.textContent = formatRaceTime(timeMs);
        if (bEl) bEl.textContent = formatRaceTime(rec.bestMs);
        if (hudBest) hudBest.textContent = formatRaceTime(rec.bestMs);
        if (badgeEl) {
          badgeEl.textContent = rec.isNewRecord ? 'NEW RECORD!' : '3 LAPS COMPLETE';
        }
        if (finishOverlay) finishOverlay.hidden = false;
      }
    });

    // Multi-touch Joystick (independent pointerId)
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
      // Left drag = positive steer (+1), Right drag = negative steer (-1)
      const steerVal = -(dx / maxR);
      gameCtrl.setTouchControl({ steer: Math.max(-1, Math.min(1, steerVal)) });
    }

    function resetJoystick() {
      joyPointerId = null;
      if (joyKnob) joyKnob.style.transform = 'translate(0px, 0px)';
      if (gameCtrl) gameCtrl.setTouchControl({ steer: 0 });
    }

    joyZone?.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      joyPointerId = e.pointerId;
      joyZone.setPointerCapture(e.pointerId);
      updateJoystick(e.clientX, e.clientY);
    });
    joyZone?.addEventListener('pointermove', (e) => {
      if (e.pointerId !== joyPointerId) return;
      e.preventDefault();
      updateJoystick(e.clientX, e.clientY);
    });
    joyZone?.addEventListener('pointerup', (e) => {
      if (e.pointerId === joyPointerId) resetJoystick();
    });
    joyZone?.addEventListener('pointercancel', (e) => {
      if (e.pointerId === joyPointerId) resetJoystick();
    });

    // Multi-touch Throttle & Brake buttons
    const throttleBtn = wrapper.querySelector('#touchThrottleBtn');
    const brakeBtn = wrapper.querySelector('#touchBrakeBtn');
    let throtPid = null;
    let brakePid = null;

    throttleBtn?.addEventListener('pointerdown', (e) => {
      e.preventDefault();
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

    wrapper.querySelector('#raceSwitchBoatBtn')?.addEventListener('click', renderBoatSelector);
    wrapper.querySelector('#raceRestartBtn')?.addEventListener('click', () => {
      if (finishOverlay) finishOverlay.hidden = true;
      gameCtrl?.restart();
    });
    wrapper.querySelector('#finishAgainBtn')?.addEventListener('click', () => {
      if (finishOverlay) finishOverlay.hidden = true;
      gameCtrl?.restart();
    });
    wrapper.querySelector('#finishSwitchBtn')?.addEventListener('click', renderBoatSelector);
    wrapper.querySelector('#finishBuildBtn')?.addEventListener('click', () => {
      window.location.hash = `#/boat/${boat.id}`;
    });
  }

  renderBoatSelector();

  void phase;
  void finishResult;

  return {
    element: wrapper,
    destroy() {
      stopGame();
    }
  };
}
