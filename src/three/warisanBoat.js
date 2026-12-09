import * as THREE from 'three';
import {
  createCengalWoodTexture,
  createCustomWarisanSideTexture,
  createPlyTexture
} from './textures.js';

const MM_TO_WORLD = 0.01; // 800mm -> 8.0 Three.js units

export function computeWarisanHullAPI(boat) {
  const L = boat.specs.lengthMm;
  const p = boat.hullParams;
  const halfBeamMax = (L * p.beamRatio) / 2;
  const baseDepth = L * p.depthRatio;

  function zKeel(x) {
    const u = Math.max(0, Math.min(1, x / L));
    const bowRise = u < 0.38 ? L * p.rocker * 2.2 * Math.pow((0.38 - u) / 0.38, 2.2) : 0;
    const sternRise = u > 0.65 ? L * p.rocker * 1.9 * Math.pow((u - 0.65) / 0.35, 2.2) : 0;
    return bowRise + sternRise;
  }

  function ySheer(x) {
    const u = Math.max(0, Math.min(1, x / L));
    if (u <= 0.002 || u >= 0.998) return 0;
    return halfBeamMax * Math.pow(Math.sin(Math.PI * u), p.fullnessPow);
  }

  function yChine(x) {
    const u = Math.max(0, Math.min(1, x / L));
    return ySheer(x) * (1 - p.flareRatio * (0.75 + 0.25 * Math.sin(Math.PI * u)));
  }

  function zChine(x) {
    const u = Math.max(0, Math.min(1, x / L));
    const yc = yChine(x);
    if (yc < 0.5) return zKeel(x);
    const deg = p.deadriseMid + 14 * Math.pow(Math.abs(u - 0.5) * 2, 1.8);
    return zKeel(x) + yc * Math.tan((deg * Math.PI) / 180);
  }

  function zSheer(x) {
    const u = Math.max(0, Math.min(1, x / L));
    const midZ = baseDepth * 0.82;
    if (u <= 0.52) {
      return midZ + L * p.bowLift * Math.pow((0.52 - u) / 0.52, 2.25);
    }
    return midZ + L * p.sternLift * Math.pow((u - 0.52) / 0.48, 2.2);
  }

  const floorZ = baseDepth * 0.44;
  const waterlineZ = baseDepth * 0.52;
  const stations = [
    { name: 'F1', x: Math.round(L * 0.14), role: 'FORE' },
    { name: 'F2', x: Math.round(L * 0.26), role: 'FORE_WALL' },
    { name: 'F3', x: Math.round(L * 0.38), role: 'MID' },
    { name: 'F4', x: Math.round(L * 0.50), role: 'MID' },
    { name: 'F5', x: Math.round(L * 0.62), role: 'MID' },
    { name: 'F6', x: Math.round(L * 0.75), role: 'AFT_WALL' },
    { name: 'F7', x: Math.round(L * 0.87), role: 'AFT' }
  ];

  return { L, halfBeamMax, baseDepth, floorZ, waterlineZ, stations, zKeel, yChine, zChine, ySheer, zSheer };
}

function buildLoftedRibbon(samplesA, samplesB) {
  const n = samplesA.length;
  const positions = new Float32Array(n * 2 * 3);
  const uvs = new Float32Array(n * 2 * 2);
  const indices = [];

  for (let i = 0; i < n; i++) {
    const u = i / (n - 1);
    const a = samplesA[i];
    const b = samplesB[i];
    const idxA = i * 2;
    const idxB = i * 2 + 1;

    positions[idxA * 3] = a.x;
    positions[idxA * 3 + 1] = a.y;
    positions[idxA * 3 + 2] = a.z;
    uvs[idxA * 2] = u;
    uvs[idxA * 2 + 1] = 0;

    positions[idxB * 3] = b.x;
    positions[idxB * 3 + 1] = b.y;
    positions[idxB * 3 + 2] = b.z;
    uvs[idxB * 2] = u;
    uvs[idxB * 2 + 1] = 1;

    if (i < n - 1) {
      const a0 = idxA;
      const b0 = idxB;
      const a1 = idxA + 2;
      const b1 = idxB + 2;
      indices.push(a0, a1, b0, b0, a1, b1);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

function toWorld(L, waterlineZ, xMm, yMm, zMm) {
  return new THREE.Vector3(
    (xMm - L / 2) * MM_TO_WORLD,
    (zMm - waterlineZ) * MM_TO_WORLD,
    yMm * MM_TO_WORLD
  );
}

function buildBangauSculpture(woodMat, goldMat) {
  const grp = new THREE.Group();

  // S-curved neck & body profile extruded thinly
  const neckCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 0, 0),
    new THREE.Vector3(-0.08, 0.22, 0),
    new THREE.Vector3(0.06, 0.48, 0),
    new THREE.Vector3(0.02, 0.72, 0),
    new THREE.Vector3(-0.14, 0.84, 0)
  ]);
  const neckGeo = new THREE.TubeGeometry(neckCurve, 20, 0.068, 10, false);
  const neck = new THREE.Mesh(neckGeo, woodMat);
  grp.add(neck);

  // Carved bird breast & folded wing body
  const bodyGeo = new THREE.SphereGeometry(0.145, 14, 12);
  bodyGeo.scale(1.15, 1.45, 0.58);
  const body = new THREE.Mesh(bodyGeo, woodMat);
  body.position.set(0.07, 0.24, 0);
  body.rotation.z = -0.35;
  grp.add(body);

  // Crest head & long pointed beak
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.085, 12, 10), woodMat);
  head.position.set(-0.14, 0.85, 0);
  grp.add(head);

  const beakGeo = new THREE.ConeGeometry(0.036, 0.34, 8);
  beakGeo.rotateZ(Math.PI / 2 + 0.14);
  const beak = new THREE.Mesh(beakGeo, goldMat);
  beak.position.set(-0.34, 0.82, 0);
  grp.add(beak);

  // Carved crest feather plume
  const crestGeo = new THREE.ConeGeometry(0.04, 0.16, 6);
  crestGeo.rotateZ(-0.7);
  const crest = new THREE.Mesh(crestGeo, woodMat);
  crest.position.set(-0.04, 0.91, 0);
  grp.add(crest);

  return grp;
}

function buildCapingOrnament(leafMat, stemMat) {
  const grp = new THREE.Group();
  const shape = new THREE.Shape();
  shape.moveTo(0, 0);
  shape.bezierCurveTo(0.22, 0.08, 0.26, 0.36, 0, 0.58);
  shape.bezierCurveTo(-0.26, 0.36, -0.22, 0.08, 0, 0);

  const leafGeo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.03,
    bevelEnabled: true,
    bevelThickness: 0.01,
    bevelSize: 0.01,
    bevelSegments: 2
  });
  leafGeo.center();
  const leaf = new THREE.Mesh(leafGeo, leafMat);
  leaf.rotation.y = Math.PI / 2;
  leaf.position.set(0, 0.36, 0);
  grp.add(leaf);

  const post = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.03, 0.28, 8), stemMat);
  post.position.set(0, 0.12, 0);
  grp.add(post);

  return grp;
}

export function buildWarisanBoat(boat, { mode = 'rc', xray = false, design = null } = {}) {
  const hull = computeWarisanHullAPI(boat);
  const { L, waterlineZ } = hull;
  const isKolek = boat.id === 'kolek-lincang';
  const root = new THREE.Group();
  root.name = boat.id;

  // Materials
  const sideTex = createCustomWarisanSideTexture(boat.id, design);
  const woodTex = createCengalWoodTexture(isKolek, design?.deckColor || null);
  const plyTex = createPlyTexture();

  const hullMat = new THREE.MeshPhysicalMaterial({
    map: sideTex,
    roughness: 0.26,
    metalness: 0.04,
    clearcoat: 0.82,
    clearcoatRoughness: 0.16,
    side: THREE.DoubleSide,
    transparent: xray,
    opacity: xray ? 0.24 : 1.0,
    depthWrite: !xray
  });

  const bottomMat = new THREE.MeshPhysicalMaterial({
    color: design?.preset === 'bmw-m' ? 0x111827 : (isKolek ? 0xb91c1c : 0xc2221a),
    roughness: 0.3,
    metalness: 0.05,
    clearcoat: 0.72,
    clearcoatRoughness: 0.2,
    side: THREE.DoubleSide,
    transparent: xray,
    opacity: xray ? 0.2 : 1.0,
    depthWrite: !xray
  });

  const woodMat = new THREE.MeshStandardMaterial({
    map: woodTex,
    roughness: 0.52,
    metalness: 0.05
  });

  const darkWoodMat = new THREE.MeshStandardMaterial({
    color: design?.hullColor ? new THREE.Color(design.hullColor) : (isKolek ? 0x3b1b0a : 0x5c2e12),
    roughness: 0.45,
    metalness: 0.06
  });

  const plyMat = new THREE.MeshStandardMaterial({
    map: plyTex,
    color: xray ? 0xf6c465 : 0xe4c69a,
    emissive: xray ? new THREE.Color(0x5a3e10) : new THREE.Color(0x000000),
    roughness: 0.65,
    side: THREE.DoubleSide
  });

  const brassMat = new THREE.MeshStandardMaterial({
    color: 0xd9a441,
    roughness: 0.24,
    metalness: 0.88
  });

  const steelMat = new THREE.MeshStandardMaterial({
    color: 0xcbd5e1,
    roughness: 0.28,
    metalness: 0.85
  });

  // 1. Lofted Hull Skins (V-Bottom + Side Walls + Inner Floor)
  const N = 84;
  const keelPts = [];
  const chineP = [];
  const chineS = [];
  const sheerP = [];
  const sheerS = [];
  const floorP = [];
  const floorS = [];

  for (let i = 0; i <= N; i++) {
    const x = (i / N) * L;
    const zk = hull.zKeel(x);
    const yc = hull.yChine(x);
    const zc = hull.zChine(x);
    const ys = hull.ySheer(x);
    const zs = hull.zSheer(x);

    keelPts.push(toWorld(L, waterlineZ, x, 0, zk));
    chineP.push(toWorld(L, waterlineZ, x, -yc, zc));
    chineS.push(toWorld(L, waterlineZ, x, yc, zc));
    sheerP.push(toWorld(L, waterlineZ, x, -ys, zs));
    sheerS.push(toWorld(L, waterlineZ, x, ys, zs));

    const yf = yc * 0.78;
    const zf = Math.max(zk + 4, hull.floorZ);
    floorP.push(toWorld(L, waterlineZ, x, -yf, zf));
    floorS.push(toWorld(L, waterlineZ, x, yf, zf));
  }

  const hullGroup = new THREE.Group();
  hullGroup.add(new THREE.Mesh(buildLoftedRibbon(keelPts, chineP), bottomMat));
  hullGroup.add(new THREE.Mesh(buildLoftedRibbon(keelPts, chineS), bottomMat));
  hullGroup.add(new THREE.Mesh(buildLoftedRibbon(chineP, sheerP), hullMat));
  hullGroup.add(new THREE.Mesh(buildLoftedRibbon(chineS, sheerS), hullMat));

  // Gunwale rails along sheer
  const railMat = isKolek ? darkWoodMat : woodMat;
  const railCurveP = new THREE.CatmullRomCurve3(sheerP);
  const railCurveS = new THREE.CatmullRomCurve3(sheerS);
  hullGroup.add(new THREE.Mesh(new THREE.TubeGeometry(railCurveP, 72, 0.045, 7, false), railMat));
  hullGroup.add(new THREE.Mesh(new THREE.TubeGeometry(railCurveS, 72, 0.045, 7, false), railMat));

  // Partial interior deck planking + cross thwarts (bangku)
  const deckGeo = buildLoftedRibbon(floorP.slice(14, 71), floorS.slice(14, 71));
  const deckMat = new THREE.MeshStandardMaterial({
    map: woodTex,
    roughness: 0.62,
    side: THREE.DoubleSide,
    transparent: xray,
    opacity: xray ? 0.25 : 1.0
  });
  hullGroup.add(new THREE.Mesh(deckGeo, deckMat));

  [0.24, 0.36, 0.64, 0.76].forEach((u) => {
    const bx = L * u;
    const bw = hull.ySheer(bx) * 1.9 * MM_TO_WORLD;
    const bz = (hull.zSheer(bx) - 18 - waterlineZ) * MM_TO_WORLD;
    const thwart = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.04, bw), darkWoodMat);
    thwart.position.set((bx - L / 2) * MM_TO_WORLD, bz, 0);
    hullGroup.add(thwart);
  });

  // Sculpted Bow & Stern Linggi Stemposts (characteristic sweeping horns)
  const bowTip = toWorld(L, waterlineZ, 0, 0, hull.zSheer(0));
  const bowLinggiCurve = new THREE.CatmullRomCurve3([
    toWorld(L, waterlineZ, L * 0.04, 0, hull.zKeel(L * 0.04)),
    bowTip,
    new THREE.Vector3(bowTip.x - 0.32, bowTip.y + 0.74, 0)
  ]);
  hullGroup.add(new THREE.Mesh(new THREE.TubeGeometry(bowLinggiCurve, 18, 0.055, 8, false), darkWoodMat));

  const sternTip = toWorld(L, waterlineZ, L, 0, hull.zSheer(L));
  const sternLinggiCurve = new THREE.CatmullRomCurve3([
    toWorld(L, waterlineZ, L * 0.96, 0, hull.zKeel(L * 0.96)),
    sternTip,
    new THREE.Vector3(sternTip.x + 0.30, sternTip.y + 0.72, 0)
  ]);
  hullGroup.add(new THREE.Mesh(new THREE.TubeGeometry(sternLinggiCurve, 18, 0.052, 8, false), darkWoodMat));

  // Traditional Carved Ornaments: Bangau (bow), Caping (Kolek), Okoh (stern)
  const bangau = buildBangauSculpture(woodMat, brassMat);
  const bx = L * 0.055;
  bangau.position.copy(toWorld(L, waterlineZ, bx, 0, hull.zSheer(bx) - 4));
  hullGroup.add(bangau);

  if (boat.hullParams.hasCaping) {
    const capingMat = new THREE.MeshStandardMaterial({ color: 0x3f7d3a, roughness: 0.48 });
    const caping = buildCapingOrnament(capingMat, darkWoodMat);
    const cx = L * 0.14;
    caping.position.copy(toWorld(L, waterlineZ, cx, 0, hull.zSheer(cx) - 6));
    hullGroup.add(caping);
  }

  // Aft Okoh mast rest fork
  const ox = L * 0.87;
  const oz = hull.zSheer(ox);
  const okohBase = toWorld(L, waterlineZ, ox, 0, oz - 10);
  [-0.08, 0.08].forEach((zOff) => {
    const prong = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.65, 0.04), darkWoodMat);
    prong.position.set(okohBase.x, okohBase.y + 0.30, zOff);
    prong.rotation.z = -0.14;
    hullGroup.add(prong);
  });
  const okohBar = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.06, 0.24), darkWoodMat);
  okohBar.position.set(okohBase.x + 0.04, okohBase.y + 0.45, 0);
  hullGroup.add(okohBar);

  root.add(hullGroup);

  // 2. Internal Egg-Crate Plywood Skeleton (Keel Spine + F1..F7 + CG marker)
  const frameGroup = new THREE.Group();

  // Keel spine rib
  const spineShape = new THREE.Shape();
  for (let i = 0; i <= 40; i++) {
    const x = (i / 40) * L;
    const xw = (x - L / 2) * MM_TO_WORLD;
    const yw = (hull.zKeel(x) - waterlineZ + 6) * MM_TO_WORLD;
    if (i === 0) spineShape.moveTo(xw, yw);
    else spineShape.lineTo(xw, yw);
  }
  for (let i = 40; i >= 0; i--) {
    const x = (i / 40) * L;
    const xw = (x - L / 2) * MM_TO_WORLD;
    const topZ = (i / 40 <= 0.24 || i / 40 >= 0.78) ? hull.zSheer(x) - 8 : hull.floorZ;
    const yw = (topZ - waterlineZ) * MM_TO_WORLD;
    spineShape.lineTo(xw, yw);
  }
  spineShape.closePath();
  const spineGeo = new THREE.ExtrudeGeometry(spineShape, { depth: 0.04, bevelEnabled: false });
  spineGeo.translate(0, 0, -0.02);
  frameGroup.add(new THREE.Mesh(spineGeo, plyMat));

  // 7 Bulkheads F1..F7
  hull.stations.forEach((st) => {
    const x = st.x;
    const yc = hull.yChine(x) * MM_TO_WORLD;
    const zc = (hull.zChine(x) - waterlineZ) * MM_TO_WORLD;
    const ys = hull.ySheer(x) * MM_TO_WORLD;
    const zs = (hull.zSheer(x) - waterlineZ) * MM_TO_WORLD;
    const zk = (hull.zKeel(x) - waterlineZ) * MM_TO_WORLD;

    const shape = new THREE.Shape();
    shape.moveTo(-ys, zs);
    shape.lineTo(ys, zs);
    shape.lineTo(yc, zc);
    shape.lineTo(0, zk);
    shape.lineTo(-yc, zc);
    shape.closePath();

    if (st.role === 'MID' && ys > 0.25) {
      const hole = new THREE.Path();
      const hw = ys * 0.58;
      const hb = (hull.floorZ * 0.48 - waterlineZ) * MM_TO_WORLD;
      hole.moveTo(-hw, zs - 0.04);
      hole.lineTo(hw, zs - 0.04);
      hole.lineTo(hw, hb);
      hole.lineTo(-hw, hb);
      hole.closePath();
      shape.holes.push(hole);
    }

    const fGeo = new THREE.ExtrudeGeometry(shape, { depth: 0.04, bevelEnabled: false });
    fGeo.rotateY(Math.PI / 2);
    const frameMesh = new THREE.Mesh(fGeo, plyMat);
    frameMesh.position.set((x - L / 2) * MM_TO_WORLD - 0.02, 0, 0);
    frameGroup.add(frameMesh);
  });

  // CG Indicator Sphere (visible especially in X-Ray mode)
  const cgX = ((L - boat.specs.cgMm) - L / 2) * MM_TO_WORLD;
  const cgSphere = new THREE.Mesh(
    new THREE.SphereGeometry(xray ? 0.14 : 0.07, 16, 12),
    new THREE.MeshStandardMaterial({
      color: 0xf59e0b,
      emissive: new THREE.Color(0xb45309),
      roughness: 0.2,
      metalness: 0.6
    })
  );
  cgSphere.position.set(cgX, (hull.floorZ - waterlineZ) * MM_TO_WORLD + 0.14, 0);
  frameGroup.add(cgSphere);

  root.add(frameGroup);

  // 3. Mode-Specific Hardware (RC vs Static)
  let propeller = null;

  if (mode === 'static') {
    const staticGrp = new THREE.Group();

    // Central tapered wooden mast + Malay lug sail
    const mastX = (L * 0.44 - L / 2) * MM_TO_WORLD;
    const mastBaseY = (hull.floorZ - waterlineZ) * MM_TO_WORLD;
    const mastH = L * 0.56 * MM_TO_WORLD;
    const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.055, mastH, 10), woodMat);
    mast.position.set(mastX, mastBaseY + mastH / 2, 0);
    staticGrp.add(mast);

    // Angled upper yard & lower boom
    const yard = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.028, 3.25, 8), darkWoodMat);
    yard.position.set(mastX + 0.18, mastBaseY + mastH * 0.72, 0.05);
    yard.rotation.z = 1.06;
    staticGrp.add(yard);

    const boom = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.026, 3.05, 8), darkWoodMat);
    boom.position.set(mastX + 0.34, mastBaseY + 1.45, 0.05);
    boom.rotation.z = 1.24;
    staticGrp.add(boom);

    // Billowed cream canvas Malay lug sail
    const sailGeo = new THREE.PlaneGeometry(2.85, 2.35, 16, 12);
    const posAttr = sailGeo.attributes.position;
    for (let i = 0; i < posAttr.count; i++) {
      const sx = posAttr.getX(i);
      const sy = posAttr.getY(i);
      // Taper top/front & add natural wind billow
      const nx = (sx + 1.425) / 2.85;
      const ny = (sy + 1.175) / 2.35;
      posAttr.setY(i, sy * (0.78 + 0.22 * nx) + nx * 0.65 + ny * 0.15);
      posAttr.setZ(i, Math.sin(nx * Math.PI) * Math.sin(ny * Math.PI) * 0.28 + 0.04);
    }
    sailGeo.computeVertexNormals();
    const sailMat = new THREE.MeshStandardMaterial({
      color: 0xf4ecd8,
      roughness: 0.88,
      metalness: 0.0,
      side: THREE.DoubleSide
    });
    const sail = new THREE.Mesh(sailGeo, sailMat);
    sail.position.set(mastX + 0.36, mastBaseY + mastH * 0.56, 0.04);
    staticGrp.add(sail);

    // Thin standing rigging lines
    const ropeMat = new THREE.LineBasicMaterial({ color: 0xd6c4a1 });
    const stayGeo = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(mastX, mastBaseY + mastH * 0.94, 0),
      toWorld(L, waterlineZ, L * 0.15, 0, hull.zSheer(L * 0.15)),
      new THREE.Vector3(mastX, mastBaseY + mastH * 0.94, 0),
      toWorld(L, waterlineZ, L * 0.82, 0, hull.zSheer(L * 0.82))
    ]);
    staticGrp.add(new THREE.LineSegments(stayGeo, ropeMat));

    // Wooden Display Cradle Stand
    const standBaseY = -waterlineZ * MM_TO_WORLD - 0.36;
    const basePlank = new THREE.Mesh(new THREE.BoxGeometry(3.8, 0.14, 1.35), darkWoodMat);
    basePlank.position.set(0, standBaseY, 0);
    staticGrp.add(basePlank);

    [0.32, 0.68].forEach((u) => {
      const sx = L * u;
      const sy = (hull.zKeel(sx) - waterlineZ) * MM_TO_WORLD;
      const post = new THREE.Mesh(
        new THREE.BoxGeometry(0.14, Math.max(0.28, sy - standBaseY + 0.12), hull.yChine(sx) * 2.1 * MM_TO_WORLD),
        woodMat
      );
      post.position.set((sx - L / 2) * MM_TO_WORLD, (standBaseY + sy) / 2, 0);
      staticGrp.add(post);
    });

    root.add(staticGrp);
  } else {
    const rcGrp = new THREE.Group();

    // Waterproof Electronics Hatch Box amidships
    const hatchW = 2.54;
    const hatchD = isKolek ? 0.75 : 0.82;
    const hatchY = (hull.floorZ - waterlineZ) * MM_TO_WORLD + 0.18;
    const hatchBox = new THREE.Mesh(
      new THREE.BoxGeometry(hatchW, 0.36, hatchD),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.45, transparent: xray, opacity: xray ? 0.45 : 1 })
    );
    hatchBox.position.set(0, hatchY, 0);
    rcGrp.add(hatchBox);

    const hatchLid = new THREE.Mesh(
      new THREE.BoxGeometry(hatchW + 0.06, 0.05, hatchD + 0.06),
      new THREE.MeshStandardMaterial({ color: design?.stripeColor ? new THREE.Color(design.stripeColor) : 0x0ea5e9, roughness: 0.35 })
    );
    hatchLid.position.set(0, hatchY + 0.2, 0);
    rcGrp.add(hatchLid);

    // Ballast Fin Keel + 280g Lead Torpedo Bulb below keel
    const keelMidY = (hull.zKeel(L * 0.5) - waterlineZ) * MM_TO_WORLD;
    const finH = 0.88;
    const finMesh = new THREE.Mesh(
      new THREE.BoxGeometry(1.28, finH, 0.08),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.5 })
    );
    finMesh.position.set(0, keelMidY - finH / 2, 0);
    rcGrp.add(finMesh);

    const bulb = new THREE.Mesh(new THREE.CapsuleGeometry(0.11, 0.95, 8, 14), steelMat);
    bulb.rotation.z = Math.PI / 2;
    bulb.position.set(0, keelMidY - finH - 0.06, 0);
    rcGrp.add(bulb);

    // Inboard Stainless Prop Shaft + 3-Blade Brass Propeller + Rudder
    const sternX = L * 0.84;
    const shaftY = (hull.zKeel(sternX) - waterlineZ) * MM_TO_WORLD + 0.06;
    const shaftStart = new THREE.Vector3((sternX - L / 2) * MM_TO_WORLD - 0.3, shaftY + 0.12, 0);
    const shaftEnd = new THREE.Vector3((sternX - L / 2) * MM_TO_WORLD + 0.46, shaftY - 0.06, 0);
    const shaftCurve = new THREE.LineCurve3(shaftStart, shaftEnd);
    rcGrp.add(new THREE.Mesh(new THREE.TubeGeometry(shaftCurve, 4, 0.028, 8, false), steelMat));

    propeller = new THREE.Group();
    propeller.position.copy(shaftEnd);
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.04, 0.1, 10), brassMat);
    hub.rotation.z = Math.PI / 2;
    propeller.add(hub);
    for (let b = 0; b < 3; b++) {
      const blade = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.18, 0.08), brassMat);
      const angle = (b * Math.PI * 2) / 3;
      blade.position.set(0, Math.cos(angle) * 0.1, Math.sin(angle) * 0.1);
      blade.rotation.x = angle;
      blade.rotation.y = 0.45;
      propeller.add(blade);
    }
    rcGrp.add(propeller);

    // Rudder blade
    const rudder = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.48, 0.035), steelMat);
    rudder.position.set(shaftEnd.x + 0.24, shaftEnd.y - 0.12, 0);
    rcGrp.add(rudder);

    root.add(rcGrp);
  }

  return {
    group: root,
    animate(dt) {
      if (propeller) {
        propeller.rotation.x += dt * 14;
      }
    }
  };
}
