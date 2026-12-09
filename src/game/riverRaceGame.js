import * as THREE from 'three';
import { soundEngine } from '../audio/soundEngine.js';
import { getBoatById } from '../data/boats.js';
import { getChapterById } from '../data/campaign.js';
import { getSavedDesign } from '../state/store.js';
import { buildLibertyBoat } from '../three/libertyBoat.js';
import { buildWarisanBoat } from '../three/warisanBoat.js';
import { createSkyDome, createWaterShaderMaterial } from '../three/waterShader.js';
import { buildRiverScenery } from './riverScenery.js';

function disposeObject3D(obj) {
  if (!obj) return;
  obj.traverse((child) => {
    if (child.geometry) child.geometry.dispose();
    const mats = Array.isArray(child.material) ? child.material : [child.material];
    mats.forEach((mat) => {
      if (!mat) return;
      for (const val of Object.values(mat)) {
        if (val && val.isTexture) val.dispose();
      }
      mat.dispose();
    });
  });
}

const BOAT_HANDLING = {
  'kolek-lincang': { maxSpeed: 33, accel: 22, turnRate: 2.45, drag: 0.962 },
  payang: { maxSpeed: 31, accel: 20, turnRate: 2.1, drag: 0.962 },
  liberty: { maxSpeed: 42, accel: 28, turnRate: 2.35, drag: 0.966 }
};

function buildRiverRibbon(curve, samples, halfWidth, yHeight, uvRepeatY) {
  const positions = new Float32Array((samples + 1) * 2 * 3);
  const uvs = new Float32Array((samples + 1) * 2 * 2);
  const indices = [];
  const up = new THREE.Vector3(0, 1, 0);

  for (let i = 0; i <= samples; i++) {
    const t = i / samples;
    const pt = curve.getPointAt(t % 1);
    const tan = curve.getTangentAt(t % 1).normalize();
    const right = new THREE.Vector3().crossVectors(tan, up).normalize();

    const pL = pt.clone().addScaledVector(right, -halfWidth);
    const pR = pt.clone().addScaledVector(right, halfWidth);
    const o = i * 2;

    positions[o * 3] = pL.x;
    positions[o * 3 + 1] = yHeight;
    positions[o * 3 + 2] = pL.z;
    uvs[o * 2] = 0;
    uvs[o * 2 + 1] = t * uvRepeatY;

    positions[(o + 1) * 3] = pR.x;
    positions[(o + 1) * 3 + 1] = yHeight;
    positions[(o + 1) * 3 + 2] = pR.z;
    uvs[(o + 1) * 2] = 1;
    uvs[(o + 1) * 2 + 1] = t * uvRepeatY;

    if (i < samples) {
      indices.push(o, o + 1, o + 2, o + 1, o + 3, o + 2);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

export function startRiverRaceGame(container, boat, chapterArg, callbacks) {
  const chapter = typeof chapterArg === 'string' ? getChapterById(chapterArg) : chapterArg;
  const { onHudUpdate, onCountdown, onRadio, onFinish } = callbacks;
  const stats = BOAT_HANDLING[boat.id] || BOAT_HANDLING['kolek-lincang'];

  const width = Math.max(container.clientWidth || 640, 300);
  const height = Math.max(container.clientHeight || 440, 300);

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
  } catch {
    container.innerHTML = `<div class="viewer-fallback"><p>WebGL is unavailable for 3D racing in this browser.</p></div>`;
    return { setTouchControl() {}, triggerBoost() {}, restart() {}, dispose() {} };
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(width, height);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.12;
  container.innerHTML = '';
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(chapter.sky.fogColor, chapter.sky.fogDensity);

  const camera = new THREE.PerspectiveCamera(62, width / height, 0.2, 420);

  // Atmospheric Sky Dome
  const sunDir = new THREE.Vector3(...chapter.sky.sunDir).normalize();
  const skyDome = createSkyDome({
    topColor: chapter.sky.topColor,
    midColor: chapter.sky.midColor,
    horizonColor: chapter.sky.horizonColor,
    sunColor: chapter.sky.sunColor,
    sunDir,
    cloudTint: chapter.sky.cloudTint
  });
  scene.add(skyDome);

  // Lighting tuned to chapter time-of-day
  const hemi = new THREE.HemisphereLight(chapter.sky.hemiSky, chapter.sky.hemiGround, 0.95);
  scene.add(hemi);
  const sun = new THREE.DirectionalLight(chapter.sky.sunColor, chapter.sky.sunIntensity);
  sun.position.copy(sunDir).multiplyScalar(140);
  scene.add(sun);

  const fillLight = new THREE.DirectionalLight(0x8ecae6, 0.6);
  fillLight.position.set(-sunDir.x * 90, 45, -sunDir.z * 90);
  scene.add(fillLight);

  // Closed-Loop Sungai Terengganu River Spline
  const waypoints = [
    new THREE.Vector3(0, 0, 0),
    new THREE.Vector3(52, 0, -28),
    new THREE.Vector3(112, 0, -10),
    new THREE.Vector3(138, 0, 42),
    new THREE.Vector3(108, 0, 98),
    new THREE.Vector3(46, 0, 118),
    new THREE.Vector3(-12, 0, 92),
    new THREE.Vector3(-52, 0, 132),
    new THREE.Vector3(-108, 0, 114),
    new THREE.Vector3(-126, 0, 56),
    new THREE.Vector3(-84, 0, 10),
    new THREE.Vector3(-44, 0, -8)
  ];
  const riverCurve = new THREE.CatmullRomCurve3(waypoints, true, 'catmullrom', 0.5);
  const RIVER_HALF_W = 14.5;
  const SAMPLES = 240;
  const upVec = new THREE.Vector3(0, 1, 0);

  const trackSamples = [];
  let minX = Infinity, maxX = -Infinity, minZ = Infinity, maxZ = -Infinity;
  for (let i = 0; i < SAMPLES; i++) {
    const t = i / SAMPLES;
    const pt = riverCurve.getPointAt(t);
    const tan = riverCurve.getTangentAt(t).normalize();
    trackSamples.push({ t, pt, tan });
    if (pt.x < minX) minX = pt.x;
    if (pt.x > maxX) maxX = pt.x;
    if (pt.z < minZ) minZ = pt.z;
    if (pt.z > maxZ) maxZ = pt.z;
  }

  // Minimap track outline (normalized 0..1)
  const span = Math.max(maxX - minX, maxZ - minZ) + 28;
  const cxMap = (minX + maxX) / 2;
  const czMap = (minZ + maxZ) / 2;
  const normPt = (v) => ({
    x: 0.5 + (v.x - cxMap) / span,
    y: 0.5 + (v.z - czMap) / span
  });
  const trackMinimap = [];
  for (let i = 0; i < SAMPLES; i += 4) {
    trackMinimap.push(normPt(trackSamples[i].pt));
  }

  // Sculpted Terengganu Landmarks & Terrain
  buildRiverScenery(scene, riverCurve, RIVER_HALF_W, chapter);

  // Animated GLSL River Surface
  const waterMat = createWaterShaderMaterial({
    deepColor: chapter.water.deepColor,
    shallowColor: chapter.water.shallowColor,
    skyColor: chapter.water.skyColor,
    sunColor: chapter.water.sunColor,
    sunDir,
    foamEdge: true
  });
  const waterMesh = new THREE.Mesh(buildRiverRibbon(riverCurve, 220, RIVER_HALF_W + 0.8, 0, 26), waterMat);
  scene.add(waterMesh);

  // 6 Realistic Channel Gates (Slender marine buoys + soft active light beam — NO obstructive diamond!)
  const NUM_CHECKPOINTS = 6;
  const checkpoints = [];
  const cpIdleMat = new THREE.MeshStandardMaterial({ color: 0x38a3d1, emissive: 0x0a2e42, roughness: 0.3 });
  const cpActiveMat = new THREE.MeshStandardMaterial({
    color: 0xfacc15,
    emissive: 0xf59e0b,
    emissiveIntensity: 1.2,
    roughness: 0.2
  });
  const beamMat = new THREE.MeshBasicMaterial({
    color: 0xfacc15,
    transparent: true,
    opacity: 0.22,
    side: THREE.DoubleSide,
    depthWrite: false
  });

  for (let c = 0; c < NUM_CHECKPOINTS; c++) {
    const t = ((c + 1) / NUM_CHECKPOINTS) % 1;
    const pt = riverCurve.getPointAt(t);
    const tan = riverCurve.getTangentAt(t).normalize();
    const right = new THREE.Vector3().crossVectors(tan, upVec).normalize();

    const buoys = [];
    const beams = [];
    [-1, 1].forEach((s) => {
      const pPos = pt.clone().addScaledVector(right, s * (RIVER_HALF_W - 3.2));
      const base = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.56, 1.8, 10), c === 0 ? cpActiveMat : cpIdleMat);
      base.position.set(pPos.x, 0.75, pPos.z);
      scene.add(base);
      buoys.push(base);

      const beacon = new THREE.Mesh(new THREE.SphereGeometry(0.32, 10, 8), c === 0 ? cpActiveMat : cpIdleMat);
      beacon.position.set(pPos.x, 1.9, pPos.z);
      scene.add(beacon);
      buoys.push(beacon);

      const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.45, 7.5, 8, 1, true), beamMat);
      beam.position.set(pPos.x, 4.2, pPos.z);
      beam.visible = c === 0;
      scene.add(beam);
      beams.push(beam);
    });

    checkpoints.push({ idx: c, t, pt, buoys, beams });
  }

  // Turbo Boost Pads on River
  const boostPads = [];
  const padMat = new THREE.MeshBasicMaterial({
    color: 0x38bdf8,
    transparent: true,
    opacity: 0.85,
    side: THREE.DoubleSide
  });
  const padRingMat = new THREE.MeshBasicMaterial({
    color: 0xfacc15,
    transparent: true,
    opacity: 0.9,
    side: THREE.DoubleSide
  });
  for (let b = 0; b < chapter.boostPadCount; b++) {
    const t = (0.12 + (b / chapter.boostPadCount) * 0.78) % 1;
    const pt = riverCurve.getPointAt(t);
    const tan = riverCurve.getTangentAt(t).normalize();
    const right = new THREE.Vector3().crossVectors(tan, upVec).normalize();
    const lat = (b % 2 === 0 ? -1 : 1) * 3.8;
    const padPos = pt.clone().addScaledVector(right, lat);

    const padGrp = new THREE.Group();
    padGrp.position.set(padPos.x, 0.14, padPos.z);
    padGrp.rotation.y = Math.atan2(tan.x, tan.z);

    const ring = new THREE.Mesh(new THREE.RingGeometry(1.15, 1.65, 20), padRingMat);
    ring.rotation.x = -Math.PI / 2;
    padGrp.add(ring);

    const arrow = new THREE.Mesh(new THREE.ConeGeometry(0.85, 1.8, 3), padMat);
    arrow.rotation.x = Math.PI / 2;
    arrow.position.y = 0.08;
    padGrp.add(arrow);

    scene.add(padGrp);
    boostPads.push({ mesh: padGrp, pos: padPos, cooldown: 0 });
  }

  // Floating River Hazards (Driftwood Logs & Orange Markers)
  const obstacles = [];
  const logMat = new THREE.MeshStandardMaterial({ color: 0x5c3618, roughness: 0.82 });
  const obsBuoyMat = new THREE.MeshStandardMaterial({ color: 0xf97316, emissive: 0x7c2d12, roughness: 0.35 });
  const obsCount = chapter.obstacleCount || 12;

  for (let o = 0; o < obsCount; o++) {
    const t = (0.07 + (o / obsCount) * 0.87) % 1;
    const pt = riverCurve.getPointAt(t);
    const tan = riverCurve.getTangentAt(t).normalize();
    const right = new THREE.Vector3().crossVectors(tan, upVec).normalize();
    const latOptions = [-6.8, 0.4, 6.8, -4.6, 5.0];
    const lat = latOptions[o % latOptions.length];

    const isLog = o % 2 === 0;
    const mesh = isLog
      ? new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.48, 3.2, 8), logMat)
      : new THREE.Mesh(new THREE.SphereGeometry(0.92, 12, 10), obsBuoyMat);
    if (isLog) {
      mesh.rotation.z = Math.PI / 2;
      mesh.rotation.y = (o * 0.7) % Math.PI;
    }
    const pos = pt.clone().addScaledVector(right, lat);
    pos.y = isLog ? 0.14 : 0.35;
    mesh.position.copy(pos);
    scene.add(mesh);

    obstacles.push({
      mesh,
      pos,
      radius: isLog ? 1.55 : 1.25,
      baseY: pos.y,
      phase: o * 1.1
    });
  }

  // Build Player Boat (with saved custom livery!)
  const savedDesign = getSavedDesign(boat);
  const built = boat.id === 'liberty'
    ? buildLibertyBoat(boat, { xray: false, design: savedDesign })
    : buildWarisanBoat(boat, { mode: 'rc', xray: false, design: savedDesign });
  const playerRoot = new THREE.Group();
  built.group.rotation.y = Math.PI / 2;
  built.group.scale.setScalar(0.55);
  playerRoot.add(built.group);
  scene.add(playerRoot);

  // Build AI Rival Boats
  const rivals = chapter.rivals.map((rSpec, idx) => {
    const rBoatDef = getBoatById(rSpec.boatId) || boat;
    const rBuilt = rBoatDef.id === 'liberty'
      ? buildLibertyBoat(rBoatDef, { xray: false, design: rSpec.design })
      : buildWarisanBoat(rBoatDef, { mode: 'rc', xray: false, design: rSpec.design });
    const rRoot = new THREE.Group();
    rBuilt.group.rotation.y = Math.PI / 2;
    rBuilt.group.scale.setScalar(0.55);
    rRoot.add(rBuilt.group);
    scene.add(rRoot);

    return {
      spec: rSpec,
      built: rBuilt,
      root: rRoot,
      tProgress: 0,
      totalProgress: 0,
      pos: new THREE.Vector3(),
      heading: 0,
      phase: idx * 1.9
    };
  });

  // Dynamic Twin V-Wake Foam Ribbons + Rooster-tail Particles
  const WAKE_COUNT = 54;
  const wakeData = [];
  const wakePositions = new Float32Array(WAKE_COUNT * 3);
  const wakeGeo = new THREE.BufferGeometry();
  wakeGeo.setAttribute('position', new THREE.BufferAttribute(wakePositions, 3));
  const wakeMat = new THREE.PointsMaterial({ color: 0xe6f7ff, size: 0.92, transparent: true, opacity: 0.82 });
  const wakePts = new THREE.Points(wakeGeo, wakeMat);
  scene.add(wakePts);
  for (let i = 0; i < WAKE_COUNT; i++) {
    wakeData.push({ pos: new THREE.Vector3(0, -10, 0), vel: new THREE.Vector3(), life: 0 });
  }
  let wakeCursor = 0;

  // Player & Race State
  const TOTAL_LAPS = 3;
  const player = {
    pos: new THREE.Vector3(),
    heading: 0,
    speed: 0,
    roll: 0,
    hitFlash: 0,
    boostEnergy: 65,
    boostTimer: 0
  };

  let lap = 1;
  let nextCp = 0;
  let elapsedMs = 0;
  let finished = false;
  let nearestIdx = 0;
  let playerTotalProgress = 0;

  // 3-2-1-GO! Countdown state
  let countdownTimer = 2.6;
  let lastBeepStage = 4; // 3, 2, 1, 0(GO)
  let radioSent = { start: false, bridge: false, lead: false, finalLap: false };

  const keys = new Set();
  const touch = { steer: 0, throttle: 0 };

  function resetRace() {
    const p0 = riverCurve.getPointAt(0);
    const tan0 = riverCurve.getTangentAt(0).normalize();
    const right0 = new THREE.Vector3().crossVectors(tan0, upVec).normalize();

    player.pos.copy(p0).addScaledVector(right0, 1.2);
    player.pos.y = 0.06;
    player.heading = Math.atan2(tan0.x, tan0.z);
    player.speed = 0;
    player.roll = 0;
    player.hitFlash = 0;
    player.boostEnergy = 65;
    player.boostTimer = 0;

    lap = 1;
    nextCp = 0;
    elapsedMs = 0;
    finished = false;
    nearestIdx = 0;
    playerTotalProgress = 0;
    countdownTimer = 2.6;
    lastBeepStage = 4;
    radioSent = { start: false, bridge: false, lead: false, finalLap: false };

    rivals.forEach((rv, i) => {
      rv.tProgress = (0.005 + i * 0.0035) % 1;
      rv.totalProgress = rv.tProgress;
      const rPt = riverCurve.getPointAt(rv.tProgress);
      const rTan = riverCurve.getTangentAt(rv.tProgress).normalize();
      const rRight = new THREE.Vector3().crossVectors(rTan, upVec).normalize();
      rv.pos.copy(rPt).addScaledVector(rRight, rv.spec.lateralOffset);
      rv.heading = Math.atan2(rTan.x, rTan.z);
      rv.root.position.set(rv.pos.x, 0.06, rv.pos.z);
      rv.root.rotation.set(0, rv.heading, 0);
    });

    updateCheckpointVisuals();
    for (let i = 0; i < WAKE_COUNT; i++) {
      wakeData[i].life = 0;
      wakePositions[i * 3 + 1] = -10;
    }
    wakeGeo.attributes.position.needsUpdate = true;
    if (onCountdown) onCountdown('3');
  }

  function updateCheckpointVisuals() {
    checkpoints.forEach((cp, idx) => {
      const active = idx === nextCp;
      const mat = active ? cpActiveMat : cpIdleMat;
      cp.buoys.forEach((b) => { b.material = mat; });
      cp.beams.forEach((beam) => { beam.visible = active; });
    });
  }

  function activateBoost(duration = 1.6, free = false) {
    if (finished || countdownTimer > 0) return;
    if (!free && player.boostEnergy < 25) return;
    if (!free) player.boostEnergy = Math.max(0, player.boostEnergy - 32);
    player.boostTimer = Math.max(player.boostTimer, duration);
    soundEngine.playBoost();
  }

  resetRace();
  soundEngine.startRaceAudio(boat.id);

  camera.position.set(
    player.pos.x - Math.sin(player.heading) * 14,
    6.4,
    player.pos.z - Math.cos(player.heading) * 14
  );

  function onKeyDown(e) {
    if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(e.code)) {
      e.preventDefault();
    }
    if ((e.code === 'ShiftLeft' || e.code === 'ShiftRight' || e.code === 'Space') && !e.repeat) {
      activateBoost(1.5, false);
    }
    keys.add(e.code);
  }
  function onKeyUp(e) {
    keys.delete(e.code);
  }
  window.addEventListener('keydown', onKeyDown, { passive: false });
  window.addEventListener('keyup', onKeyUp);

  const ro = new ResizeObserver((entries) => {
    for (const entry of entries) {
      const w = Math.max(entry.contentRect.width, 280);
      const h = Math.max(entry.contentRect.height, 260);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    }
  });
  ro.observe(container);

  let rafId = 0;
  let lastTime = performance.now();
  let hudAccum = 0;

  function computePlayerRank() {
    let rank = 1;
    for (let i = 0; i < rivals.length; i++) {
      if (rivals[i].totalProgress > playerTotalProgress) rank += 1;
    }
    return rank;
  }

  function tick(now) {
    rafId = requestAnimationFrame(tick);
    const dt = Math.min((now - lastTime) / 1000, 0.05);
    lastTime = now;
    const tSec = now * 0.001;

    // Update animated water & sky dome uniforms
    waterMat.uniforms.uTime.value = tSec;
    skyDome.material.uniforms.uTime.value = tSec;

    // 3-2-1-GO! Countdown
    if (countdownTimer > 0) {
      countdownTimer = Math.max(0, countdownTimer - dt);
      const stage = countdownTimer > 1.75 ? 3 : countdownTimer > 0.9 ? 2 : countdownTimer > 0.08 ? 1 : 0;
      if (stage < lastBeepStage) {
        lastBeepStage = stage;
        if (stage > 0) {
          soundEngine.playCountdownBeep(false);
          if (onCountdown) onCountdown(String(stage));
        } else {
          soundEngine.playCountdownBeep(true);
          if (onCountdown) onCountdown('GO!');
          if (!radioSent.start && onRadio) {
            radioSent.start = true;
            onRadio(chapter.radioLines.start);
          }
          window.setTimeout(() => {
            if (onCountdown) onCountdown('');
          }, 650);
        }
      }
    } else if (!finished) {
      elapsedMs += dt * 1000;
    }

    const canDrive = countdownTimer <= 0 && !finished;

    // Gather Keyboard + Touch inputs
    let kbThrottle = 0;
    if (keys.has('KeyW') || keys.has('ArrowUp')) kbThrottle += 1;
    if (keys.has('KeyS') || keys.has('ArrowDown')) kbThrottle -= 0.7;

    let kbSteer = 0;
    if (keys.has('KeyA') || keys.has('ArrowLeft')) kbSteer += 1;
    if (keys.has('KeyD') || keys.has('ArrowRight')) kbSteer -= 1;

    const throttle = canDrive ? Math.max(-0.7, Math.min(1, kbThrottle + touch.throttle)) : 0;
    const steer = canDrive ? Math.max(-1, Math.min(1, kbSteer + touch.steer)) : 0;

    if (player.boostTimer > 0) {
      player.boostTimer = Math.max(0, player.boostTimer - dt);
    } else if (canDrive) {
      player.boostEnergy = Math.min(100, player.boostEnergy + dt * 4.5);
    }
    const isBoosting = player.boostTimer > 0;
    const curMaxSpeed = isBoosting ? stats.maxSpeed * 1.32 : stats.maxSpeed;
    const curAccel = isBoosting ? stats.accel * 1.45 : stats.accel;

    if (throttle > 0 || isBoosting) {
      const tVal = isBoosting ? Math.max(0.85, throttle) : throttle;
      player.speed += curAccel * tVal * dt;
    } else if (throttle < 0) {
      player.speed += curAccel * 0.75 * throttle * dt;
    }
    player.speed *= Math.pow(stats.drag, dt * 60);
    player.speed = Math.max(-8, Math.min(curMaxSpeed, player.speed));

    const speedTurnScale = 0.48 + 0.52 * Math.min(1, Math.abs(player.speed) / 14);
    const revSign = player.speed >= -0.5 ? 1 : -1;
    player.heading += steer * stats.turnRate * speedTurnScale * revSign * dt;

    const fwdX = Math.sin(player.heading);
    const fwdZ = Math.cos(player.heading);
    player.pos.x += fwdX * player.speed * dt;
    player.pos.z += fwdZ * player.speed * dt;

    // Lateral river containment against spline centerline
    let bestDistSq = Infinity;
    let bestIdx = nearestIdx;
    for (let offset = -18; offset <= 18; offset++) {
      const idx = (nearestIdx + offset + SAMPLES) % SAMPLES;
      const dx = player.pos.x - trackSamples[idx].pt.x;
      const dz = player.pos.z - trackSamples[idx].pt.z;
      const dSq = dx * dx + dz * dz;
      if (dSq < bestDistSq) {
        bestDistSq = dSq;
        bestIdx = idx;
      }
    }
    nearestIdx = bestIdx;
    const sample = trackSamples[nearestIdx];
    const toBoat = new THREE.Vector3(player.pos.x - sample.pt.x, 0, player.pos.z - sample.pt.z);
    const latDist = toBoat.length();
    const maxLat = RIVER_HALF_W - 1.75;
    if (latDist > maxLat) {
      toBoat.multiplyScalar(maxLat / latDist);
      player.pos.x = sample.pt.x + toBoat.x;
      player.pos.z = sample.pt.z + toBoat.z;
      player.speed *= 0.88;
    }

    // Track continuous progress (laps + checkpoint + spline t)
    const cpFrac = nextCp / NUM_CHECKPOINTS;
    playerTotalProgress = (lap - 1) + Math.max(cpFrac, sample.t);

    // Boost Pad Pickups
    for (let b = 0; b < boostPads.length; b++) {
      const bp = boostPads[b];
      bp.mesh.children[1].position.z = Math.sin(tSec * 5 + b) * 0.25;
      if (bp.cooldown > 0) bp.cooldown -= dt;
      if (canDrive && bp.cooldown <= 0) {
        const d = Math.hypot(player.pos.x - bp.pos.x, player.pos.z - bp.pos.z);
        if (d < 2.6) {
          bp.cooldown = 3.0;
          player.boostEnergy = Math.min(100, player.boostEnergy + 35);
          activateBoost(1.65, true);
        }
      }
    }

    // Obstacle Collisions & Bobbing
    for (let o = 0; o < obstacles.length; o++) {
      const ob = obstacles[o];
      ob.mesh.position.y = ob.baseY + Math.sin(tSec * 3.0 + ob.phase) * 0.14;
      const dx = player.pos.x - ob.pos.x;
      const dz = player.pos.z - ob.pos.z;
      const dist = Math.hypot(dx, dz);
      const minDist = ob.radius + 0.95;
      if (dist < minDist && dist > 0.001) {
        const push = (minDist - dist) + 0.2;
        player.pos.x += (dx / dist) * push;
        player.pos.z += (dz / dist) * push;
        if (player.hitFlash <= 0.05) soundEngine.playSplashHit();
        player.speed *= 0.45;
        player.hitFlash = 0.45;
      }
    }
    if (player.hitFlash > 0) player.hitFlash = Math.max(0, player.hitFlash - dt);

    // Advance AI Rival Boats smoothly along river lanes
    if (canDrive) {
      const baseLapRate = 0.043; // ~23 sec per lap at pace 1.0
      for (let i = 0; i < rivals.length; i++) {
        const rv = rivals[i];
        const rubberBand = 1.0 + Math.sin(tSec * 0.7 + rv.phase) * 0.05;
        const stepT = baseLapRate * rv.spec.pace * rubberBand * dt;
        rv.tProgress = (rv.tProgress + stepT) % 1;
        rv.totalProgress += stepT;

        const rPt = riverCurve.getPointAt(rv.tProgress);
        const rTan = riverCurve.getTangentAt(rv.tProgress).normalize();
        const rRight = new THREE.Vector3().crossVectors(rTan, upVec).normalize();
        const weave = Math.sin(tSec * 0.9 + rv.phase) * 1.4;

        rv.pos.copy(rPt).addScaledVector(rRight, rv.spec.lateralOffset + weave);
        rv.heading = Math.atan2(rTan.x, rTan.z);
        rv.root.position.set(rv.pos.x, 0.06 + Math.sin(tSec * 5 + rv.phase) * 0.04, rv.pos.z);
        rv.root.rotation.set(0, rv.heading, 0);
        rv.built.group.rotation.z = -0.07;
        if (rv.built.animate) rv.built.animate(dt * 1.5);
      }
    }

    // Checkpoint & Lap Progression
    if (canDrive) {
      const targetCp = checkpoints[nextCp];
      const distCp = Math.hypot(player.pos.x - targetCp.pt.x, player.pos.z - targetCp.pt.z);
      if (distCp < RIVER_HALF_W - 1.2) {
        nextCp += 1;
        player.boostEnergy = Math.min(100, player.boostEnergy + 20);
        if (nextCp === 2 && !radioSent.bridge && onRadio) {
          radioSent.bridge = true;
          onRadio(chapter.radioLines.drawbridge);
        }
        if (nextCp >= NUM_CHECKPOINTS) {
          nextCp = 0;
          if (lap >= TOTAL_LAPS) {
            finished = true;
            const rank = computePlayerRank();
            soundEngine.stopRaceAudio();
            soundEngine.playVictory(rank);
            if (onFinish) onFinish({ timeMs: elapsedMs, rank, totalRacers: rivals.length + 1 });
          } else {
            lap += 1;
            soundEngine.playLapComplete();
            if (lap === TOTAL_LAPS && !radioSent.finalLap && onRadio) {
              radioSent.finalLap = true;
              onRadio(chapter.radioLines.finalLap);
            }
          }
        } else {
          soundEngine.playCheckpoint();
        }
        updateCheckpointVisuals();
      }

      const curRank = computePlayerRank();
      if (curRank === 1 && !radioSent.lead && elapsedMs > 3000 && onRadio) {
        radioSent.lead = true;
        onRadio(chapter.radioLines.lead);
      }
    }

    // Player Boat Visual Bank & Pitch
    const targetRoll = -steer * 0.28 * Math.min(1, Math.abs(player.speed) / 16);
    player.roll += (targetRoll - player.roll) * Math.min(1, dt * 8);
    const bowLift = (player.speed / stats.maxSpeed) * 0.12 + (isBoosting ? 0.05 : 0);

    playerRoot.position.set(player.pos.x, 0.06 + Math.sin(tSec * 6.0) * 0.04, player.pos.z);
    playerRoot.rotation.set(0, player.heading, 0);
    built.group.rotation.x = player.roll;
    built.group.rotation.z = -bowLift;

    if (built.animate) {
      built.animate(dt * Math.max(0.25, Math.abs(player.speed) / 12));
    }

    // Real-time Web Audio modulation
    soundEngine.updateRaceAudio({
      speedRatio: Math.abs(player.speed) / stats.maxSpeed,
      throttle: Math.abs(throttle),
      steerAbs: Math.abs(steer),
      boosting: isBoosting
    });

    // Twin Transom V-Wake & Boost Rooster-Tail Spray
    if (Math.abs(player.speed) > 2.2) {
      const rightX = fwdZ;
      const rightZ = -fwdX;
      const count = isBoosting ? 3 : 2;
      for (let k = 0; k < count; k++) {
        const p = wakeData[wakeCursor];
        wakeCursor = (wakeCursor + 1) % WAKE_COUNT;
        const sideSign = k === 2 ? 0 : k === 0 ? -1 : 1;
        const latSpread = sideSign * (0.45 + Math.random() * 0.25);
        p.pos.set(
          player.pos.x - fwdX * 2.35 + rightX * latSpread,
          isBoosting && k === 2 ? 0.28 : 0.14,
          player.pos.z - fwdZ * 2.35 + rightZ * latSpread
        );
        p.vel.set(
          rightX * sideSign * (1.2 + Math.random() * 0.6) - fwdX * 0.5,
          isBoosting ? 1.15 + Math.random() * 0.9 : 0.45 + Math.random() * 0.45,
          rightZ * sideSign * (1.2 + Math.random() * 0.6) - fwdZ * 0.5
        );
        p.life = 1.0;
      }
    }
    for (let i = 0; i < WAKE_COUNT; i++) {
      const p = wakeData[i];
      if (p.life > 0) {
        p.life -= dt * 1.7;
        p.pos.addScaledVector(p.vel, dt);
        p.vel.y -= dt * 1.9;
        wakePositions[i * 3] = p.pos.x;
        wakePositions[i * 3 + 1] = Math.max(0.03, p.pos.y);
        wakePositions[i * 3 + 2] = p.pos.z;
      } else {
        wakePositions[i * 3 + 1] = -10;
      }
    }
    wakeGeo.attributes.position.needsUpdate = true;

    // Chase Camera (with subtle pre-start orbit sweep)
    if (countdownTimer > 0) {
      const sweepAngle = player.heading + Math.sin(countdownTimer * 1.1) * 0.45;
      const dCam = new THREE.Vector3(
        player.pos.x - Math.sin(sweepAngle) * 12.2,
        5.2 + countdownTimer * 0.35,
        player.pos.z - Math.cos(sweepAngle) * 12.2
      );
      camera.position.lerp(dCam, Math.min(1, dt * 4.5));
      camera.lookAt(player.pos.x + fwdX * 4, 1.0, player.pos.z + fwdZ * 4);
    } else {
      const desiredCam = new THREE.Vector3(
        player.pos.x - fwdX * (isBoosting ? 11.4 : 10.2),
        4.6,
        player.pos.z - fwdZ * (isBoosting ? 11.4 : 10.2)
      );
      camera.position.lerp(desiredCam, Math.min(1, dt * 6.8));
      camera.lookAt(player.pos.x + fwdX * 6, 0.85, player.pos.z + fwdZ * 6);
    }
    camera.fov = 60 + Math.max(0, player.speed / stats.maxSpeed) * 10 + (isBoosting ? 5 : 0);
    camera.updateProjectionMatrix();

    renderer.render(scene, camera);

    // Update HUD & Minimap ~15Hz
    hudAccum += dt;
    if (hudAccum >= 0.065 && onHudUpdate) {
      hudAccum = 0;
      const cpPt = checkpoints[nextCp].pt;
      const angleToCp = Math.atan2(cpPt.x - player.pos.x, cpPt.z - player.pos.z);
      const relArrowRad = angleToCp - player.heading;
      onHudUpdate({
        speedKmh: Math.round(Math.abs(player.speed) * 1.45),
        lap,
        totalLaps: TOTAL_LAPS,
        cpIndex: nextCp + 1,
        totalCps: NUM_CHECKPOINTS,
        elapsedMs,
        rank: computePlayerRank(),
        totalRacers: rivals.length + 1,
        boostEnergy: Math.round(player.boostEnergy),
        isBoosting,
        arrowDeg: Math.round((-relArrowRad * 180) / Math.PI),
        hitFlash: player.hitFlash > 0,
        minimap: {
          track: trackMinimap,
          player: normPt(player.pos),
          heading: player.heading,
          cp: normPt(cpPt),
          rivals: rivals.map((r) => normPt(r.pos))
        }
      });
    }
  }

  rafId = requestAnimationFrame(tick);

  return {
    setTouchControl(nextTouch) {
      if (typeof nextTouch.steer === 'number') touch.steer = nextTouch.steer;
      if (typeof nextTouch.throttle === 'number') touch.throttle = nextTouch.throttle;
    },
    triggerBoost() {
      activateBoost(1.5, false);
    },
    restart() {
      resetRace();
    },
    dispose() {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      soundEngine.stopRaceAudio();
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      disposeObject3D(scene);
      renderer.dispose();
    }
  };
}
