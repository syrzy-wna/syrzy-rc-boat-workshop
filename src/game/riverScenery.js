import * as THREE from 'three';

function createCurvedPalm(trunkMat, frondMat, leanAngle = 0.14) {
  const grp = new THREE.Group();

  // 3-segment gently leaning coconut trunk
  let curY = 0;
  let curX = 0;
  const segH = 1.75;
  for (let s = 0; s < 3; s++) {
    const rBot = 0.26 - s * 0.045;
    const rTop = 0.215 - s * 0.045;
    const seg = new THREE.Mesh(new THREE.CylinderGeometry(rTop, rBot, segH + 0.15, 7), trunkMat);
    const tilt = leanAngle * (s + 1) * 0.55;
    seg.position.set(curX + Math.sin(tilt) * (segH * 0.5), curY + Math.cos(tilt) * (segH * 0.5), 0);
    seg.rotation.z = -tilt;
    grp.add(seg);
    curX += Math.sin(tilt) * segH;
    curY += Math.cos(tilt) * segH;
  }

  // Crown of 7 arched multi-segment fronds
  for (let i = 0; i < 7; i++) {
    const frondGrp = new THREE.Group();
    frondGrp.position.set(curX, curY, 0);
    frondGrp.rotation.y = (i * Math.PI * 2) / 7 + (i % 2) * 0.18;

    const innerLeaf = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.08, 0.48), frondMat);
    innerLeaf.position.set(0.85, 0.18, 0);
    innerLeaf.rotation.z = 0.18;
    frondGrp.add(innerLeaf);

    const outerLeaf = new THREE.Mesh(new THREE.ConeGeometry(0.32, 1.85, 4), frondMat);
    outerLeaf.rotation.z = -Math.PI / 2 - 0.36;
    outerLeaf.position.set(2.25, -0.18, 0);
    frondGrp.add(outerLeaf);

    grp.add(frondGrp);
  }

  return grp;
}

function createKampungHouse(woodMat, roofMat, lanternMat) {
  const g = new THREE.Group();

  // Timber stilts
  [
    [-1.4, -1.1],
    [1.4, -1.1],
    [-1.4, 1.1],
    [1.4, 1.1]
  ].forEach(([sx, sz]) => {
    const stilt = new THREE.Mesh(new THREE.BoxGeometry(0.22, 1.4, 0.22), woodMat);
    stilt.position.set(sx, 0.65, sz);
    g.add(stilt);
  });

  // Main wooden cabin
  const body = new THREE.Mesh(new THREE.BoxGeometry(3.4, 1.9, 2.7), woodMat);
  body.position.y = 2.1;
  g.add(body);

  // Pitched Malay zinc/attap roof
  const roof = new THREE.Mesh(new THREE.ConeGeometry(2.75, 1.45, 4), roofMat);
  roof.rotation.y = Math.PI / 4;
  roof.position.y = 3.72;
  g.add(roof);

  // Warm glowing window lantern
  const win = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.55, 0.12), lanternMat);
  win.position.set(0, 2.2, 1.36);
  g.add(win);

  return g;
}

function createDrawbridgeArch(riverHalfW, isNightOrSunset) {
  const bridge = new THREE.Group();
  const towerWhite = new THREE.MeshStandardMaterial({ color: 0xeaf0f6, roughness: 0.32, metalness: 0.12 });
  const brassMat = new THREE.MeshStandardMaterial({ color: 0xd4a259, roughness: 0.28, metalness: 0.72 });
  const glowMat = new THREE.MeshStandardMaterial({
    color: 0xffd175,
    emissive: 0xd97706,
    emissiveIntensity: isNightOrSunset ? 1.55 : 0.65,
    roughness: 0.2
  });
  const bannerMat = new THREE.MeshStandardMaterial({
    color: 0xb91c1c,
    emissive: 0x450a0a,
    roughness: 0.4
  });

  const towerX = riverHalfW + 5.2;
  [-1, 1].forEach((side) => {
    const tGrp = new THREE.Group();
    tGrp.position.set(side * towerX, 0, 0);

    // Pedestal pier
    const pier = new THREE.Mesh(new THREE.BoxGeometry(5.6, 3.2, 6.2), towerWhite);
    pier.position.y = 1.4;
    tGrp.add(pier);

    // Main twin architectural tower column
    const col = new THREE.Mesh(new THREE.BoxGeometry(3.8, 17.5, 4.2), towerWhite);
    col.position.y = 11.2;
    tGrp.add(col);

    // Illuminated vertical light strip facing river
    const strip = new THREE.Mesh(new THREE.BoxGeometry(0.22, 13.5, 1.3), glowMat);
    strip.position.set(-side * 1.92, 11.2, 0);
    tGrp.add(strip);

    // Stepped Malay crown spire
    const crown1 = new THREE.Mesh(new THREE.BoxGeometry(4.4, 1.1, 4.8), brassMat);
    crown1.position.y = 20.2;
    tGrp.add(crown1);
    const spire = new THREE.Mesh(new THREE.ConeGeometry(1.6, 3.6, 4), brassMat);
    spire.rotation.y = Math.PI / 4;
    spire.position.y = 22.5;
    tGrp.add(spire);

    bridge.add(tGrp);
  });

  // High Skybridge connecting both towers (well above chase camera at y=16.2)
  const skyDeck = new THREE.Mesh(new THREE.BoxGeometry(towerX * 2 - 2.2, 2.2, 3.4), towerWhite);
  skyDeck.position.y = 16.5;
  bridge.add(skyDeck);

  const skyGlass = new THREE.Mesh(new THREE.BoxGeometry(towerX * 2 - 3.6, 1.0, 3.56), glowMat);
  skyGlass.position.y = 16.5;
  bridge.add(skyGlass);

  // Sleek Start/Finish Race Banner suspended cleanly beneath skybridge (at y = 11.2, high clearance)
  const startBanner = new THREE.Mesh(new THREE.BoxGeometry(riverHalfW * 1.9, 1.5, 0.45), bannerMat);
  startBanner.position.y = 11.4;
  bridge.add(startBanner);

  const bannerTrim = new THREE.Mesh(new THREE.BoxGeometry(riverHalfW * 1.92, 0.25, 0.55), brassMat);
  bannerTrim.position.y = 10.6;
  bridge.add(bannerTrim);

  return bridge;
}

export function buildRiverScenery(scene, riverCurve, riverHalfW, chapter) {
  const upVec = new THREE.Vector3(0, 1, 0);

  // 1. Sculpted Coastal Terrain with Distant Hills (vertex-colored for natural depth)
  const SAMPLES = 120;
  const centerPts = [];
  for (let i = 0; i < SAMPLES; i++) {
    centerPts.push(riverCurve.getPointAt(i / SAMPLES));
  }

  const terrainGeo = new THREE.PlaneGeometry(540, 540, 84, 84);
  terrainGeo.rotateX(-Math.PI / 2);
  const posAttr = terrainGeo.attributes.position;
  const colors = new Float32Array(posAttr.count * 3);
  const cSand = new THREE.Color(0xb89b6a);
  const cGrass = new THREE.Color(0x2d6e3a);
  const cHill = new THREE.Color(0x1b4d2e);
  const tmpCol = new THREE.Color();

  for (let i = 0; i < posAttr.count; i++) {
    const vx = posAttr.getX(i);
    const vz = posAttr.getZ(i);

    let minDist = Infinity;
    for (let s = 0; s < SAMPLES; s += 2) {
      const d = Math.hypot(vx - centerPts[s].x, vz - centerPts[s].z);
      if (d < minDist) minDist = d;
    }

    let y = -0.35;
    if (minDist < riverHalfW + 1.5) {
      y = -1.1; // Carved riverbed cleanly below water surface
      tmpCol.copy(cSand);
    } else if (minDist < riverHalfW + 5.5) {
      const t = (minDist - (riverHalfW + 1.5)) / 4.0;
      y = -0.25 + t * 0.45;
      tmpCol.lerpColors(cSand, cGrass, t);
    } else {
      const distFromChannel = minDist - (riverHalfW + 5.5);
      const undulation = Math.sin(vx * 0.045) * Math.cos(vz * 0.045) * 2.4 + Math.sin((vx + vz) * 0.022) * 3.0;
      const outerRim = Math.max(0, Math.hypot(vx, vz) - 145) * 0.22;
      y = 0.2 + Math.min(22, distFromChannel * 0.07 + Math.max(0, undulation) + outerRim);
      tmpCol.lerpColors(cGrass, cHill, Math.min(1, y / 10));
    }

    posAttr.setY(i, y);
    colors[i * 3] = tmpCol.r;
    colors[i * 3 + 1] = tmpCol.g;
    colors[i * 3 + 2] = tmpCol.b;
  }
  terrainGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  terrainGeo.computeVertexNormals();

  const terrainMat = new THREE.MeshStandardMaterial({
    vertexColors: true,
    roughness: 0.92,
    metalness: 0.02
  });
  scene.add(new THREE.Mesh(terrainGeo, terrainMat));

  const isDuskOrSunset = chapter.id !== 'ch1-dawn';

  // 2. Jambatan Angkat Drawbridge prominently ahead on the starting straight (t = 0.045)
  const bridgeT = 0.045;
  const bridgePt = riverCurve.getPointAt(bridgeT);
  const bridgeTan = riverCurve.getTangentAt(bridgeT).normalize();
  const bridge = createDrawbridgeArch(riverHalfW, isDuskOrSunset);
  bridge.position.copy(bridgePt);
  bridge.rotation.y = Math.atan2(bridgeTan.x, bridgeTan.z);
  scene.add(bridge);

  // Clean Floating Start/Finish Line Marker Buoys at t = 0.0 (unobtrusive beside lanes)
  const startPt = riverCurve.getPointAt(0);
  const startTan = riverCurve.getTangentAt(0).normalize();
  const startRight = new THREE.Vector3().crossVectors(startTan, upVec).normalize();
  const buoyWhiteMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.3 });
  const buoyRedMat = new THREE.MeshStandardMaterial({ color: 0xef4444, emissive: 0x7f1d1d, roughness: 0.35 });
  [-1, 1].forEach((side) => {
    const pos = startPt.clone().addScaledVector(startRight, side * (riverHalfW - 2.0));
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.58, 1.4, 12), buoyRedMat);
    base.position.set(pos.x, 0.55, pos.z);
    scene.add(base);
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.44, 0.95, 12), buoyWhiteMat);
    cap.position.set(pos.x, 1.65, pos.z);
    scene.add(cap);
  });

  // 3. Curved Coconut Palms, Shoreline Bushes & Pulau Duyong Kampung Houses
  const trunkMat = new THREE.MeshStandardMaterial({ color: 0x6b4423, roughness: 0.85 });
  const frondMat = new THREE.MeshStandardMaterial({ color: 0x2d7a3c, roughness: 0.72 });
  const bushMat = new THREE.MeshStandardMaterial({ color: 0x205e2c, roughness: 0.85 });
  const woodMat = new THREE.MeshStandardMaterial({ color: 0x6f4322, roughness: 0.78 });
  const roofMat = new THREE.MeshStandardMaterial({ color: 0x8a3022, roughness: 0.72 });
  const lanternMat = new THREE.MeshStandardMaterial({
    color: 0xffd27a,
    emissive: 0xd97706,
    emissiveIntensity: isDuskOrSunset ? 1.45 : 0.45
  });

  for (let i = 0; i < 46; i++) {
    const t = (i + 0.5) / 46;
    if (t > 0.032 && t < 0.058) continue; // Keep Drawbridge piers clear
    const pt = riverCurve.getPointAt(t);
    const tan = riverCurve.getTangentAt(t).normalize();
    const right = new THREE.Vector3().crossVectors(tan, upVec).normalize();
    const side = i % 2 === 0 ? 1 : -1;
    const offset = riverHalfW + 6.5 + ((i * 11) % 9);

    const palm = createCurvedPalm(trunkMat, frondMat, 0.11 + (i % 3) * 0.04);
    palm.position.copy(pt).addScaledVector(right, side * offset);
    palm.position.y = 0.05;
    palm.rotation.y = (i * 1.4) % (Math.PI * 2);
    palm.scale.setScalar(0.88 + (i % 3) * 0.14);
    scene.add(palm);

    // Tropical shore bush cluster
    const bush = new THREE.Mesh(new THREE.DodecahedronGeometry(1.4 + (i % 3) * 0.4, 0), bushMat);
    bush.position.copy(pt).addScaledVector(right, -side * (riverHalfW + 4.8));
    bush.position.y = 0.55;
    bush.scale.set(1.2, 0.75, 1.2);
    scene.add(bush);
  }

  // Pulau Duyong Kampung Houses & Timber Jetties on opening straight and scenic bends
  [0.022, 0.075, 0.15, 0.25, 0.37, 0.49, 0.61, 0.73, 0.85, 0.93].forEach((t, idx) => {
    const pt = riverCurve.getPointAt(t);
    const tan = riverCurve.getTangentAt(t).normalize();
    const right = new THREE.Vector3().crossVectors(tan, upVec).normalize();
    const side = idx % 2 === 0 ? 1 : -1;

    const house = createKampungHouse(woodMat, roofMat, lanternMat);
    house.position.copy(pt).addScaledVector(right, side * (riverHalfW + 9.2));
    house.position.y = 0.15;
    house.rotation.y = Math.atan2(-right.x * side, -right.z * side);
    scene.add(house);

    if (idx % 2 === 0 || idx === 1) {
      const jetty = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.24, 5.2), woodMat);
      jetty.position.copy(pt).addScaledVector(right, side * (riverHalfW + 1.8));
      jetty.position.y = 0.42;
      jetty.rotation.y = Math.atan2(right.x, right.z) + Math.PI / 2;
      scene.add(jetty);

      const post = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.36, 0.28), lanternMat);
      post.position.copy(pt).addScaledVector(right, side * (riverHalfW - 0.5));
      post.position.y = 0.72;
      scene.add(post);
    }
  });
}
