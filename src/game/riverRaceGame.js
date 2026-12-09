import * as THREE from 'three';
import { getSavedDesign } from '../state/store.js';
import { buildLibertyBoat } from '../three/libertyBoat.js';
import { buildWarisanBoat } from '../three/warisanBoat.js';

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
  'kolek-lincang': { maxSpeed: 31, accel: 20, turnRate: 2.35, drag: 0.96, label: 'Agile Slalom' },
  payang: { maxSpeed: 29, accel: 18, turnRate: 2.0, drag: 0.96, label: 'Steady Cruiser' },
  liberty: { maxSpeed: 40, accel: 26, turnRate: 2.25, drag: 0.965, label: 'F1 Power Tunnel' }
};

function buildRiverRibbon(curve, samples, halfWidth, yHeight, uvRepeatX) {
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
    uvs[o * 2 + 1] = t * uvRepeatX;

    positions[(o + 1) * 3] = pR.x;
    positions[(o + 1) * 3 + 1] = yHeight;
    positions[(o + 1) * 3 + 2] = pR.z;
    uvs[(o + 1) * 2] = 1;
    uvs[(o + 1) * 2 + 1] = t * uvRepeatX;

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

function createPalmTree(trunkMat, frondMat) {
  const g = new THREE.Group();
  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.34, 4.8, 6), trunkMat);
  trunk.position.y = 2.4;
  trunk.rotation.z = 0.08;
  g.add(trunk);

  for (let i = 0; i < 6; i++) {
    const frond = new THREE.Mesh(new THREE.ConeGeometry(0.55, 2.8, 4), frondMat);
    frond.position.set(0.2, 4.7, 0);
    frond.rotation.z = 1.15;
    frond.rotation.y = (i * Math.PI * 2) / 6;
    g.add(frond);
  }
  return g;
}

export function startRiverRaceGame(container, boat, callbacks) {
  const { onHudUpdate, onFinish } = callbacks;
  const stats = BOAT_HANDLING[boat.id] || BOAT_HANDLING['kolek-lincang'];

  const width = Math.max(container.clientWidth || 640, 300);
  const height = Math.max(container.clientHeight || 440, 300);

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
  } catch {
    container.innerHTML = `<div class="viewer-fallback"><p>WebGL is unavailable for 3D racing in this browser.</p></div>`;
    return { setTouchControl() {}, restart() {}, dispose() {} };
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(width, height);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;
  container.innerHTML = '';
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x0b2238);
  scene.fog = new THREE.FogExp2(0x0d2b45, 0.0052);

  const camera = new THREE.PerspectiveCamera(62, width / height, 0.2, 320);

  // Tropical Terengganu Golden-Hour Lighting
  const hemi = new THREE.HemisphereLight(0x9ee2ff, 0x1e4028, 0.88);
  scene.add(hemi);
  const sun = new THREE.DirectionalLight(0xffe7b8, 1.85);
  sun.position.set(60, 90, 45);
  scene.add(sun);

  // Closed-Loop Sungai Terengganu River Spline
  const waypoints = [
    new THREE.Vector3(0, 0, 0),
    new THREE.Vector3(48, 0, -28),
    new THREE.Vector3(105, 0, -14),
    new THREE.Vector3(132, 0, 38),
    new THREE.Vector3(106, 0, 94),
    new THREE.Vector3(46, 0, 114),
    new THREE.Vector3(-12, 0, 90),
    new THREE.Vector3(-48, 0, 128),
    new THREE.Vector3(-102, 0, 112),
    new THREE.Vector3(-122, 0, 56),
    new THREE.Vector3(-82, 0, 12),
    new THREE.Vector3(-44, 0, -8)
  ];
  const riverCurve = new THREE.CatmullRomCurve3(waypoints, true, 'catmullrom', 0.5);
  const RIVER_HALF_W = 14.5;
  const SAMPLES = 240;

  // Dense centerline samples for fast nearest-point lateral containment & checkpoint checks
  const trackSamples = [];
  for (let i = 0; i < SAMPLES; i++) {
    const t = i / SAMPLES;
    trackSamples.push({
      t,
      pt: riverCurve.getPointAt(t),
      tan: riverCurve.getTangentAt(t).normalize()
    });
  }

  // Terrain ground plane + Sandy Shore + River Surface
  const terrainMat = new THREE.MeshStandardMaterial({ color: 0x1d4d2c, roughness: 0.92 });
  const terrain = new THREE.Mesh(new THREE.PlaneGeometry(600, 600), terrainMat);
  terrain.rotation.x = -Math.PI / 2;
  terrain.position.y = -0.35;
  scene.add(terrain);

  const sandMat = new THREE.MeshStandardMaterial({ color: 0x8f744c, roughness: 0.88 });
  const shoreMesh = new THREE.Mesh(buildRiverRibbon(riverCurve, 200, RIVER_HALF_W + 4.2, -0.14, 18), sandMat);
  scene.add(shoreMesh);

  const waterMat = new THREE.MeshPhysicalMaterial({
    color: 0x0b6477,
    roughness: 0.18,
    metalness: 0.12,
    clearcoat: 0.85,
    clearcoatRoughness: 0.14
  });
  const waterMesh = new THREE.Mesh(buildRiverRibbon(riverCurve, 220, RIVER_HALF_W + 0.6, 0, 24), waterMat);
  scene.add(waterMesh);

  // Scenery: Palm Trees & Kampung Jetties outside river channel
  const trunkMat = new THREE.MeshStandardMaterial({ color: 0x6b4423, roughness: 0.85 });
  const frondMat = new THREE.MeshStandardMaterial({ color: 0x2d7a3c, roughness: 0.72 });
  const upVec = new THREE.Vector3(0, 1, 0);

  for (let i = 0; i < 48; i++) {
    const t = i / 48;
    const pt = riverCurve.getPointAt(t);
    const tan = riverCurve.getTangentAt(t).normalize();
    const right = new THREE.Vector3().crossVectors(tan, upVec).normalize();
    const side = i % 2 === 0 ? 1 : -1;
    const offset = RIVER_HALF_W + 6.5 + ((i * 17) % 10);
    const palm = createPalmTree(trunkMat, frondMat);
    palm.position.copy(pt).addScaledVector(right, side * offset);
    palm.position.y = -0.25;
    palm.scale.setScalar(0.85 + (i % 4) * 0.15);
    scene.add(palm);
  }

  // Start / Finish Archway at t = 0
  const startPt = riverCurve.getPointAt(0);
  const startTan = riverCurve.getTangentAt(0).normalize();
  const startRight = new THREE.Vector3().crossVectors(startTan, upVec).normalize();
  const archGrp = new THREE.Group();
  const pillarMat = new THREE.MeshStandardMaterial({ color: 0xd4a259, roughness: 0.35, metalness: 0.5 });
  const bannerMat = new THREE.MeshStandardMaterial({ color: 0xc81e2b, roughness: 0.4 });
  [-1, 1].forEach((s) => {
    const p = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.5, 7.5, 10), pillarMat);
    p.position.copy(startPt).addScaledVector(startRight, s * (RIVER_HALF_W - 1.2));
    p.position.y = 3.5;
    archGrp.add(p);
  });
  const archSpan = new THREE.Mesh(new THREE.BoxGeometry(RIVER_HALF_W * 2 - 1.5, 1.3, 0.7), bannerMat);
  archSpan.position.copy(startPt);
  archSpan.position.y = 7.0;
  archSpan.rotation.y = Math.atan2(startRight.x, startRight.z) - Math.PI / 2;
  archGrp.add(archSpan);
  scene.add(archGrp);

  // 6 Checkpoints evenly spaced around the closed river loop
  const NUM_CHECKPOINTS = 6;
  const checkpoints = [];
  const cpMatIdle = new THREE.MeshStandardMaterial({ color: 0x38a3d1, emissive: 0x0b3a52, roughness: 0.3 });
  const cpMatActive = new THREE.MeshStandardMaterial({ color: 0xfacc15, emissive: 0xb45309, roughness: 0.2 });

  for (let c = 0; c < NUM_CHECKPOINTS; c++) {
    const t = ((c + 1) / NUM_CHECKPOINTS) % 1;
    const pt = riverCurve.getPointAt(t);
    const tan = riverCurve.getTangentAt(t).normalize();
    const right = new THREE.Vector3().crossVectors(tan, upVec).normalize();

    const gateGrp = new THREE.Group();
    const buoys = [];
    [-1, 1].forEach((s) => {
      const b = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.55, 2.6, 10), c === 0 ? cpMatActive : cpMatIdle);
      b.position.copy(pt).addScaledVector(right, s * (RIVER_HALF_W - 3.6));
      b.position.y = 1.1;
      gateGrp.add(b);
      buoys.push(b);
    });
    const beacon = new THREE.Mesh(new THREE.OctahedronGeometry(0.75, 0), c === 0 ? cpMatActive : cpMatIdle);
    beacon.position.copy(pt);
    beacon.position.y = 4.6;
    gateGrp.add(beacon);
    scene.add(gateGrp);

    checkpoints.push({
      idx: c,
      t,
      pt,
      buoys,
      beacon
    });
  }

  // 14 Floating Obstacles (driftwood logs & orange channel markers) with fair gaps
  const obstacles = [];
  const logMat = new THREE.MeshStandardMaterial({ color: 0x5c3618, roughness: 0.82 });
  const obsBuoyMat = new THREE.MeshStandardMaterial({ color: 0xf97316, emissive: 0x7c2d12, roughness: 0.35 });

  for (let o = 0; o < 14; o++) {
    const t = (0.07 + (o / 14) * 0.88) % 1;
    const pt = riverCurve.getPointAt(t);
    const tan = riverCurve.getTangentAt(t).normalize();
    const right = new THREE.Vector3().crossVectors(tan, upVec).normalize();
    const latOptions = [-6.4, 0, 6.4, -4.8, 5.2];
    const lat = latOptions[o % latOptions.length];

    const isLog = o % 2 === 0;
    const mesh = isLog
      ? new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.48, 3.4, 8), logMat)
      : new THREE.Mesh(new THREE.SphereGeometry(0.95, 12, 10), obsBuoyMat);
    if (isLog) {
      mesh.rotation.z = Math.PI / 2;
      mesh.rotation.y = (o * 0.7) % Math.PI;
    }
    const pos = pt.clone().addScaledVector(right, lat);
    pos.y = isLog ? 0.12 : 0.35;
    mesh.position.copy(pos);
    scene.add(mesh);

    obstacles.push({
      mesh,
      pos,
      radius: isLog ? 1.65 : 1.35,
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
  // Note: built boat bows point along -X in local boat coords; rotate +PI/2 around Y so bow aligns with +Z forward!
  built.group.rotation.y = Math.PI / 2;
  built.group.scale.setScalar(0.55);
  playerRoot.add(built.group);
  scene.add(playerRoot);

  // Lightweight Wake Spray Particles trailing astern
  const WAKE_COUNT = 26;
  const wakeData = [];
  const wakePositions = new Float32Array(WAKE_COUNT * 3);
  const wakeGeo = new THREE.BufferGeometry();
  wakeGeo.setAttribute('position', new THREE.BufferAttribute(wakePositions, 3));
  const wakeMat = new THREE.PointsMaterial({ color: 0xe0f2fe, size: 0.65, transparent: true, opacity: 0.72 });
  const wakePts = new THREE.Points(wakeGeo, wakeMat);
  scene.add(wakePts);
  for (let i = 0; i < WAKE_COUNT; i++) {
    wakeData.push({ pos: new THREE.Vector3(0, -10, 0), vel: new THREE.Vector3(), life: 0 });
  }
  let wakeCursor = 0;

  // Player Physics & Race State
  const TOTAL_LAPS = 3;
  const player = {
    pos: new THREE.Vector3(),
    heading: 0,
    speed: 0,
    steerInput: 0,
    throttleInput: 0,
    roll: 0,
    hitFlash: 0
  };

  let lap = 1;
  let nextCp = 0;
  let elapsedMs = 0;
  let finished = false;
  let nearestIdx = 0;

  // Input State (Keyboard + Touch)
  const keys = new Set();
  const touch = { steer: 0, throttle: 0 };

  function resetRace() {
    const p0 = riverCurve.getPointAt(0);
    const tan0 = riverCurve.getTangentAt(0).normalize();
    player.pos.copy(p0);
    player.pos.y = 0.04;
    player.heading = Math.atan2(tan0.x, tan0.z);
    player.speed = 0;
    player.roll = 0;
    player.hitFlash = 0;
    lap = 1;
    nextCp = 0;
    elapsedMs = 0;
    finished = false;
    nearestIdx = 0;
    updateCheckpointVisuals();
    for (let i = 0; i < WAKE_COUNT; i++) {
      wakeData[i].life = 0;
      wakePositions[i * 3 + 1] = -10;
    }
    wakeGeo.attributes.position.needsUpdate = true;
  }

  function updateCheckpointVisuals() {
    checkpoints.forEach((cp, idx) => {
      const mat = idx === nextCp ? cpMatActive : cpMatIdle;
      cp.buoys.forEach((b) => { b.material = mat; });
      cp.beacon.material = mat;
    });
  }

  resetRace();

  // Initialize camera smoothly behind boat
  camera.position.set(
    player.pos.x - Math.sin(player.heading) * 11,
    5.2,
    player.pos.z - Math.cos(player.heading) * 11
  );

  function onKeyDown(e) {
    if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(e.code)) {
      e.preventDefault();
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

  function tick(now) {
    rafId = requestAnimationFrame(tick);
    const dt = Math.min((now - lastTime) / 1000, 0.05);
    lastTime = now;

    if (!finished) {
      elapsedMs += dt * 1000;
    }

    // Gather combined Keyboard + Touch inputs
    let kbThrottle = 0;
    if (keys.has('KeyW') || keys.has('ArrowUp')) kbThrottle += 1;
    if (keys.has('KeyS') || keys.has('ArrowDown')) kbThrottle -= 0.7;

    let kbSteer = 0;
    if (keys.has('KeyA') || keys.has('ArrowLeft')) kbSteer += 1;
    if (keys.has('KeyD') || keys.has('ArrowRight')) kbSteer -= 1;

    const throttle = finished ? 0 : Math.max(-0.7, Math.min(1, kbThrottle + touch.throttle));
    const steer = finished ? 0 : Math.max(-1, Math.min(1, kbSteer + touch.steer));

    // Boat physics
    if (throttle > 0) {
      player.speed += stats.accel * throttle * dt;
    } else if (throttle < 0) {
      player.speed += stats.accel * 0.75 * throttle * dt;
    }
    player.speed *= Math.pow(stats.drag, dt * 60);
    player.speed = Math.max(-8, Math.min(stats.maxSpeed, player.speed));

    const speedTurnScale = 0.45 + 0.55 * Math.min(1, Math.abs(player.speed) / 14);
    const revSign = player.speed >= -0.5 ? 1 : -1;
    player.heading += steer * stats.turnRate * speedTurnScale * revSign * dt;

    const fwdX = Math.sin(player.heading);
    const fwdZ = Math.cos(player.heading);
    player.pos.x += fwdX * player.speed * dt;
    player.pos.z += fwdZ * player.speed * dt;

    // Lateral river containment against nearest track sample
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
    const maxLat = RIVER_HALF_W - 1.7;
    if (latDist > maxLat) {
      toBoat.multiplyScalar(maxLat / latDist);
      player.pos.x = sample.pt.x + toBoat.x;
      player.pos.z = sample.pt.z + toBoat.z;
      player.speed *= 0.86;
    }

    // Obstacle collisions & gentle wave bobbing
    for (let o = 0; o < obstacles.length; o++) {
      const ob = obstacles[o];
      ob.mesh.position.y = ob.baseY + Math.sin(now * 0.003 + ob.phase) * 0.14;
      const dx = player.pos.x - ob.pos.x;
      const dz = player.pos.z - ob.pos.z;
      const dist = Math.hypot(dx, dz);
      const minDist = ob.radius + 1.0;
      if (dist < minDist && dist > 0.001) {
        const push = (minDist - dist) + 0.15;
        player.pos.x += (dx / dist) * push;
        player.pos.z += (dz / dist) * push;
        player.speed *= 0.45;
        player.hitFlash = 0.45;
      }
    }

    if (player.hitFlash > 0) player.hitFlash = Math.max(0, player.hitFlash - dt);

    // Checkpoint & Lap Progression
    if (!finished) {
      const targetCp = checkpoints[nextCp];
      const distCp = Math.hypot(player.pos.x - targetCp.pt.x, player.pos.z - targetCp.pt.z);
      targetCp.beacon.rotation.y += dt * 2.5;
      if (distCp < RIVER_HALF_W - 1.5) {
        nextCp += 1;
        if (nextCp >= NUM_CHECKPOINTS) {
          nextCp = 0;
          if (lap >= TOTAL_LAPS) {
            finished = true;
            if (onFinish) onFinish(elapsedMs);
          } else {
            lap += 1;
          }
        }
        updateCheckpointVisuals();
      }
    }

    // Boat Visual Orientation (bank into turns + bow lift at speed)
    const targetRoll = -steer * 0.26 * Math.min(1, Math.abs(player.speed) / 16);
    player.roll += (targetRoll - player.roll) * Math.min(1, dt * 8);
    const bowLift = (player.speed / stats.maxSpeed) * 0.11;

    playerRoot.position.set(player.pos.x, 0.06 + Math.sin(now * 0.006) * 0.04, player.pos.z);
    playerRoot.rotation.set(0, player.heading, 0);
    built.group.rotation.x = player.roll;
    built.group.rotation.z = -bowLift;

    if (built.animate) {
      built.animate(dt * Math.max(0.2, Math.abs(player.speed) / 14));
    }

    // Wake spray particles behind stern
    if (Math.abs(player.speed) > 3) {
      const p = wakeData[wakeCursor];
      wakeCursor = (wakeCursor + 1) % WAKE_COUNT;
      p.pos.set(
        player.pos.x - fwdX * 2.3 + (Math.random() - 0.5) * 0.6,
        0.16,
        player.pos.z - fwdZ * 2.3 + (Math.random() - 0.5) * 0.6
      );
      p.vel.set((Math.random() - 0.5) * 1.4, 0.5 + Math.random() * 0.6, (Math.random() - 0.5) * 1.4);
      p.life = 1.0;
    }
    for (let i = 0; i < WAKE_COUNT; i++) {
      const p = wakeData[i];
      if (p.life > 0) {
        p.life -= dt * 1.6;
        p.pos.addScaledVector(p.vel, dt);
        p.vel.y -= dt * 1.8;
        wakePositions[i * 3] = p.pos.x;
        wakePositions[i * 3 + 1] = Math.max(0.03, p.pos.y);
        wakePositions[i * 3 + 2] = p.pos.z;
      } else {
        wakePositions[i * 3 + 1] = -10;
      }
    }
    wakeGeo.attributes.position.needsUpdate = true;

    // Chase Camera + Subtle Speed FOV
    const desiredCam = new THREE.Vector3(
      player.pos.x - fwdX * 10.5,
      4.8,
      player.pos.z - fwdZ * 10.5
    );
    camera.position.lerp(desiredCam, Math.min(1, dt * 6.5));
    camera.lookAt(player.pos.x + fwdX * 6, 0.8, player.pos.z + fwdZ * 6);
    camera.fov = 60 + Math.max(0, player.speed / stats.maxSpeed) * 10;
    camera.updateProjectionMatrix();

    renderer.render(scene, camera);

    // Update HUD ~15 times/sec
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
        arrowDeg: Math.round((-relArrowRad * 180) / Math.PI),
        hitFlash: player.hitFlash > 0
      });
    }
  }

  rafId = requestAnimationFrame(tick);

  return {
    setTouchControl(nextTouch) {
      if (typeof nextTouch.steer === 'number') touch.steer = nextTouch.steer;
      if (typeof nextTouch.throttle === 'number') touch.throttle = nextTouch.throttle;
    },
    restart() {
      resetRace();
    },
    dispose() {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      disposeObject3D(scene);
      renderer.dispose();
    }
  };
}
