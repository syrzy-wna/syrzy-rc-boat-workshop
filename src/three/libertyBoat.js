import * as THREE from 'three';
import { createLibertySponsonTexture, createPlyTexture } from './textures.js';

const MM = 0.01; // 800mm = 8.0 units, 300mm = 3.0 units

function sponsonKeelZ(u) {
  // Forward bow sweep up to u=0.28, flat running pad aft
  if (u < 0.28) {
    const t = (0.28 - u) / 0.28;
    return 0.46 * Math.pow(t, 1.85);
  }
  return 0;
}

function sponsonDeckZ(u) {
  // Low sleek bow tip rising gently to cockpit/midships deck
  if (u < 0.25) {
    const t = u / 0.25;
    return 0.56 + 0.16 * Math.sin((Math.PI / 2) * t);
  }
  return 0.72 - 0.04 * ((u - 0.25) / 0.75);
}

function sponsonOuterHalfW(u) {
  // Sharp pointed sponson nose tapering to full 150mm half-beam
  if (u < 0.30) {
    return 0.90 + 0.60 * Math.sin((Math.PI / 2) * (u / 0.30));
  }
  return 1.50;
}

function sponsonInnerHalfW(u) {
  if (u < 0.24) {
    return 0.90 - 0.30 * Math.sin((Math.PI / 2) * (u / 0.24));
  }
  return 0.60;
}

function buildSponsonMesh(sideSign, outerMat, navyMat, whiteMat) {
  const grp = new THREE.Group();
  const N = 48;
  const positions = [];
  const uvs = [];
  const outerIndices = [];
  const capIndices = [];

  // Build lofted cross-section along u:
  // 0: keel bottom-center-of-sponson, 1: outer bottom chine, 2: outer deck, 3: inner deck, 4: inner bottom
  const ringPts = [];
  for (let i = 0; i <= N; i++) {
    const u = i / N;
    const x = (u - 0.5) * 8.0;
    const zK = sponsonKeelZ(u) - 0.12;
    const zD = sponsonDeckZ(u) - 0.12;
    const yOut = sponsonOuterHalfW(u) * sideSign;
    const yIn = sponsonInnerHalfW(u) * sideSign;
    const yMid = ((sponsonOuterHalfW(u) + sponsonInnerHalfW(u)) / 2) * sideSign;

    // Taper to point at very bow tip
    const tipPinch = u < 0.03 ? u / 0.03 : 1;
    const yO = yMid + (yOut - yMid) * tipPinch;
    const yI = yMid + (yIn - yMid) * tipPinch;

    ringPts.push({
      u,
      x,
      p: [
        new THREE.Vector3(x, zK, yMid),
        new THREE.Vector3(x, zK + 0.07, yO),
        new THREE.Vector3(x, zD, yO),
        new THREE.Vector3(x, zD, yI),
        new THREE.Vector3(x, zK + 0.07, yI)
      ]
    });
  }

  // Helper to build ribbon between vertex index a and b in each ring
  function makeRibbon(idxA, idxB, mat) {
    const pos = new Float32Array((N + 1) * 2 * 3);
    const uv = new Float32Array((N + 1) * 2 * 2);
    const idx = [];
    for (let i = 0; i <= N; i++) {
      const r = ringPts[i];
      const a = r.p[idxA];
      const b = r.p[idxB];
      const o = i * 2;
      pos[o * 3] = a.x;
      pos[o * 3 + 1] = a.y;
      pos[o * 3 + 2] = a.z;
      uv[o * 2] = r.u;
      uv[o * 2 + 1] = 0;

      pos[(o + 1) * 3] = b.x;
      pos[(o + 1) * 3 + 1] = b.y;
      pos[(o + 1) * 3 + 2] = b.z;
      uv[(o + 1) * 2] = r.u;
      uv[(o + 1) * 2 + 1] = 1;

      if (i < N) {
        idx.push(o, o + 2, o + 1, o + 1, o + 2, o + 3);
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
    geo.setIndex(idx);
    geo.computeVertexNormals();
    grp.add(new THREE.Mesh(geo, mat));
  }

  // Outer wall with custom #1 + stars texture
  makeRibbon(1, 2, outerMat);
  // Top sponson deck (navy nose fading into gloss white aft, or crisp navy sponson deck like photo)
  makeRibbon(2, 3, navyMat);
  // Inner tunnel wall
  makeRibbon(3, 4, navyMat);
  // Running pad bottom
  makeRibbon(0, 1, navyMat);
  makeRibbon(4, 0, navyMat);

  // Stern transom cap on sponson
  const last = ringPts[N].p;
  const capShape = new THREE.Shape();
  capShape.moveTo(last[0].z, last[0].y);
  capShape.lineTo(last[1].z, last[1].y);
  capShape.lineTo(last[2].z, last[2].y);
  capShape.lineTo(last[3].z, last[3].y);
  capShape.lineTo(last[4].z, last[4].y);
  capShape.closePath();
  const capGeo = new THREE.ShapeGeometry(capShape);
  capGeo.rotateY(Math.PI / 2);
  const capMesh = new THREE.Mesh(capGeo, navyMat);
  capMesh.position.set(4.0, 0, 0);
  grp.add(capMesh);

  void positions;
  void uvs;
  void outerIndices;
  void capIndices;
  void whiteMat;

  return grp;
}

export function buildLibertyBoat(boat, { xray = false, design = null } = {}) {
  const root = new THREE.Group();
  root.name = boat.id;

  const texLeft = createLibertySponsonTexture(false, design);
  const texRight = createLibertySponsonTexture(false, design);
  const plyTex = createPlyTexture();

  const hullColorHex = design?.hullColor ? new THREE.Color(design.hullColor) : new THREE.Color(0x0a1c3a);
  const deckColorHex = design?.deckColor ? new THREE.Color(design.deckColor) : new THREE.Color(0xf1f5f9);
  const stripeColorHex = design?.stripeColor ? new THREE.Color(design.stripeColor) : new THREE.Color(0xc81e2b);

  const outerMatLeft = new THREE.MeshPhysicalMaterial({
    map: texLeft,
    roughness: 0.22,
    metalness: 0.08,
    clearcoat: 0.9,
    clearcoatRoughness: 0.12,
    side: THREE.DoubleSide,
    transparent: xray,
    opacity: xray ? 0.28 : 1.0,
    depthWrite: !xray
  });

  const outerMatRight = new THREE.MeshPhysicalMaterial({
    map: texRight,
    roughness: 0.22,
    metalness: 0.08,
    clearcoat: 0.9,
    clearcoatRoughness: 0.12,
    side: THREE.DoubleSide,
    transparent: xray,
    opacity: xray ? 0.28 : 1.0,
    depthWrite: !xray
  });

  const navyMat = new THREE.MeshPhysicalMaterial({
    color: hullColorHex,
    roughness: 0.22,
    metalness: 0.1,
    clearcoat: 0.88,
    clearcoatRoughness: 0.12,
    side: THREE.DoubleSide,
    transparent: xray,
    opacity: xray ? 0.22 : 1.0,
    depthWrite: !xray
  });

  const whiteDeckMat = new THREE.MeshPhysicalMaterial({
    color: deckColorHex,
    roughness: 0.18,
    metalness: 0.04,
    clearcoat: 0.9,
    clearcoatRoughness: 0.1,
    side: THREE.DoubleSide,
    transparent: xray,
    opacity: xray ? 0.22 : 1.0,
    depthWrite: !xray
  });

  const redAccentMat = new THREE.MeshStandardMaterial({
    color: stripeColorHex,
    roughness: 0.28,
    metalness: 0.08
  });

  const canopyGlassMat = new THREE.MeshPhysicalMaterial({
    color: 0x09111e,
    roughness: 0.08,
    metalness: 0.2,
    clearcoat: 1.0,
    clearcoatRoughness: 0.05
  });

  const plyMat = new THREE.MeshStandardMaterial({
    map: plyTex,
    color: xray ? 0xf6c465 : 0xdcb98a,
    emissive: xray ? new THREE.Color(0x523910) : new THREE.Color(0x000000),
    roughness: 0.65,
    side: THREE.DoubleSide
  });

  const alloyMat = new THREE.MeshStandardMaterial({
    color: 0xd1d5db,
    roughness: 0.26,
    metalness: 0.88
  });

  const bronzeMat = new THREE.MeshStandardMaterial({
    color: 0xd99b38,
    roughness: 0.25,
    metalness: 0.86
  });

  // 1. Twin Sponsons (Port = -1, Starboard = +1)
  root.add(buildSponsonMesh(-1, outerMatLeft, navyMat, whiteDeckMat));
  root.add(buildSponsonMesh(1, outerMatRight, navyMat, whiteDeckMat));

  // 2. Center Tunnel Ceiling & Gloss White Center Deck (u = 0.20..1.0)
  const deckGeo = new THREE.BoxGeometry(6.35, 0.14, 1.38);
  const centerDeck = new THREE.Mesh(deckGeo, whiteDeckMat);
  centerDeck.position.set(0.82, 0.51, 0);
  root.add(centerDeck);

  // White racing deck wing overlays sweeping forward onto sponsons
  [-0.95, 0.95].forEach((zPos) => {
    const wing = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.03, 0.72), whiteDeckMat);
    wing.position.set(1.5, 0.59, zPos);
    root.add(wing);

    const redPin = new THREE.Mesh(new THREE.BoxGeometry(3.8, 0.035, 0.06), redAccentMat);
    redPin.position.set(1.6, 0.6, zPos * 1.18);
    root.add(redPin);
  });

  if (design?.preset === 'bmw-m') {
    const mCols = [0x00a0e3, 0x1d3c85, 0xe11d2e];
    mCols.forEach((col, i) => {
      const mStripe = new THREE.Mesh(
        new THREE.BoxGeometry(6.1, 0.025, 0.14),
        new THREE.MeshStandardMaterial({ color: col, roughness: 0.25 })
      );
      mStripe.position.set(0.85, 0.59, -0.22 + i * 0.22);
      root.add(mStripe);
    });
  }

  // Curved aerodynamic tunnel arch roof underneath center deck
  const tunnelArchGeo = new THREE.CylinderGeometry(0.58, 0.58, 6.2, 20, 1, true, 0, Math.PI);
  tunnelArchGeo.rotateZ(Math.PI / 2);
  tunnelArchGeo.rotateX(Math.PI);
  const tunnelArch = new THREE.Mesh(tunnelArchGeo, whiteDeckMat);
  tunnelArch.scale.set(1, 0.45, 1);
  tunnelArch.position.set(0.85, 0.36, 0);
  root.add(tunnelArch);

  // Center Transom Wall closing aft tunnel bay
  const transom = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.52, 1.24), whiteDeckMat);
  transom.position.set(3.96, 0.28, 0);
  root.add(transom);

  // 3. Sculpted Streamlined F1 Cockpit Canopy (176mm long)
  const canopyGrp = new THREE.Group();
  canopyGrp.position.set(0.55, 0.58, 0);

  // Main sleek fuselage cowling
  const cowlGeo = new THREE.CapsuleGeometry(0.42, 1.65, 10, 18);
  cowlGeo.rotateZ(Math.PI / 2);
  cowlGeo.scale(1.0, 0.72, 1.05);
  const cowl = new THREE.Mesh(cowlGeo, whiteDeckMat);
  cowl.position.set(0.15, 0.2, 0);
  canopyGrp.add(cowl);

  // Dark tinted wrap-around F1 cockpit canopy glass
  const glassGeo = new THREE.SphereGeometry(0.43, 20, 14, 0, Math.PI * 2, 0, Math.PI * 0.55);
  glassGeo.scale(2.15, 0.78, 0.98);
  const glass = new THREE.Mesh(glassGeo, canopyGlassMat);
  glass.position.set(-0.22, 0.21, 0);
  canopyGrp.add(glass);

  // Roof air scoop
  const scoop = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.12, 0.22), whiteDeckMat);
  scoop.position.set(0.18, 0.53, 0);
  canopyGrp.add(scoop);

  // Rear black racing stabilizer fin / antenna mast
  const fin = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.34, 0.04), canopyGlassMat);
  fin.position.set(1.22, 0.46, 0);
  fin.rotation.z = -0.35;
  canopyGrp.add(fin);

  root.add(canopyGrp);

  // 4. RC Outboard / Tunnel Drive Strut, 2-Blade Prop & Sirip Kemudi Rudder
  const driveGrp = new THREE.Group();
  const strut = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.36, 0.08), alloyMat);
  strut.position.set(4.18, 0.04, 0);
  driveGrp.add(strut);

  const hubBarrel = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.34, 12), alloyMat);
  hubBarrel.rotation.z = Math.PI / 2;
  hubBarrel.position.set(4.24, -0.09, 0);
  driveGrp.add(hubBarrel);

  const prop = new THREE.Group();
  prop.position.set(4.44, -0.09, 0);
  const propHub = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.035, 0.09, 10), bronzeMat);
  propHub.rotation.z = Math.PI / 2;
  prop.add(propHub);
  for (let b = 0; b < 2; b++) {
    const blade = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.22, 0.08), bronzeMat);
    const a = b * Math.PI;
    blade.position.set(0, Math.cos(a) * 0.11, Math.sin(a) * 0.11);
    blade.rotation.x = a;
    blade.rotation.y = 0.42;
    prop.add(blade);
  }
  driveGrp.add(prop);

  // Sirip Kemudi (Rudder Fin 70 x 55 mm)
  const rudder = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.55, 0.035), alloyMat);
  rudder.position.set(4.36, -0.14, 0.24);
  driveGrp.add(rudder);

  const rudderArm = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.06, 0.28), alloyMat);
  rudderArm.position.set(4.18, 0.16, 0.14);
  driveGrp.add(rudderArm);

  root.add(driveGrp);

  // 5. Internal Plywood Frames (F1-F7), Twin Sponson Keels, Battery & Motor + CG Marker
  const internalGrp = new THREE.Group();
  const stationPositions = [0.14, 0.26, 0.38, 0.50, 0.62, 0.75, 0.87];
  stationPositions.forEach((u) => {
    const x = (u - 0.5) * 8.0;
    const w = sponsonOuterHalfW(u) * 1.92;
    const h = (sponsonDeckZ(u) - sponsonKeelZ(u)) * 0.88;
    const frame = new THREE.Mesh(new THREE.BoxGeometry(0.04, h, w), plyMat);
    frame.position.set(x, 0.22, 0);
    internalGrp.add(frame);
  });

  // Twin sponson keel spines
  [-1.05, 1.05].forEach((zPos) => {
    const keel = new THREE.Mesh(new THREE.BoxGeometry(7.2, 0.34, 0.04), plyMat);
    keel.position.set(0.2, 0.22, zPos);
    internalGrp.add(keel);
  });

  // 4S 5000mAh LiPo pack on Dulang Bateri + 3674 Brushless Motor on Tapak Motor
  const lipo = new THREE.Mesh(
    new THREE.BoxGeometry(1.4, 0.26, 0.52),
    new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.4 })
  );
  lipo.position.set(-0.3, 0.26, 0);
  internalGrp.add(lipo);

  const motorCan = new THREE.Mesh(
    new THREE.CylinderGeometry(0.18, 0.18, 0.74, 16),
    new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.28, metalness: 0.75 })
  );
  motorCan.rotation.z = Math.PI / 2;
  motorCan.position.set(2.45, 0.22, 0);
  internalGrp.add(motorCan);

  // CG Marker at exact 480mm from stern (800 - 480 = 320mm from bow -> x = (320 - 400)*0.01 = -0.80)
  const cgSphere = new THREE.Mesh(
    new THREE.SphereGeometry(xray ? 0.16 : 0.06, 16, 12),
    new THREE.MeshStandardMaterial({
      color: 0xf59e0b,
      emissive: new THREE.Color(0xb45309),
      roughness: 0.2,
      metalness: 0.6
    })
  );
  cgSphere.position.set(((800 - boat.specs.cgMm) - 400) * MM, 0.38, 0);
  internalGrp.add(cgSphere);

  internalGrp.visible = xray;
  root.add(internalGrp);

  return {
    group: root,
    animate(dt) {
      prop.rotation.x += dt * 18;
    }
  };
}
