import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { buildLibertyBoat } from './libertyBoat.js';
import { buildWarisanBoat } from './warisanBoat.js';
import { createWaterShaderMaterial } from './waterShader.js';

function disposeObject3D(obj) {
  if (!obj) return;
  obj.traverse((child) => {
    if (child.geometry) {
      child.geometry.dispose();
    }
    const mats = Array.isArray(child.material) ? child.material : [child.material];
    mats.forEach((mat) => {
      if (!mat) return;
      for (const val of Object.values(mat)) {
        if (val && val.isTexture) {
          val.dispose();
        }
      }
      mat.dispose();
    });
  });
}

function getBoatHotspots(boat, mode) {
  const L = boat.specs.lengthMm;
  const cgX = ((L - boat.specs.cgMm) - L / 2) * 0.01;
  if (boat.id === 'liberty') {
    return [
      { id: 'cg', label: `CG ${boat.specs.cgMm}mm`, pos: new THREE.Vector3(cgX, 0.35, 0) },
      { id: 'canopy', label: 'F1 Cockpit Canopy', pos: new THREE.Vector3(0.45, 0.95, 0) },
      { id: 'motor', label: boat.specs.motor, pos: new THREE.Vector3(2.55, 0.32, 0) },
      { id: 'sponson', label: '4mm Twin Sponson', pos: new THREE.Vector3(-1.8, 0.25, 1.35) }
    ];
  }
  const base = [
    { id: 'cg', label: `CG ${boat.specs.cgMm}mm`, pos: new THREE.Vector3(cgX, 0.28, 0) },
    { id: 'bow', label: 'Carved Bangau', pos: new THREE.Vector3(-3.6, 1.35, 0) }
  ];
  if (mode === 'static') {
    base.push({ id: 'sail', label: 'Malay Lug Sail', pos: new THREE.Vector3(-0.3, 2.35, 0.15) });
    base.push({ id: 'stand', label: 'Display Cradle', pos: new THREE.Vector3(0, -0.78, 0.55) });
  } else {
    base.push({ id: 'hatch', label: 'Watertight RC Bay', pos: new THREE.Vector3(0, 0.6, 0) });
    base.push({ id: 'ballast', label: `${boat.specs.ballastG}g Ballast Fin`, pos: new THREE.Vector3(0, -1.02, 0.1) });
  }
  return base;
}

export function createBoatViewer(container, boat, initialOpts = {}) {
  let mode = initialOpts.mode || boat.defaultMode || 'rc';
  let xray = Boolean(initialOpts.xray);
  let showWaterline = initialOpts.showWaterline !== undefined ? Boolean(initialOpts.showWaterline) : true;
  let autoSpin = Boolean(initialOpts.autoSpin);
  let customDesign = initialOpts.customDesign || null;
  let onHotspotsFrame = initialOpts.onHotspotsFrame || null;

  const width = Math.max(container.clientWidth || 640, 300);
  const height = Math.max(container.clientHeight || 420, 260);

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      preserveDrawingBuffer: true,
      powerPreference: 'high-performance'
    });
  } catch {
    container.innerHTML = `
      <div class="viewer-fallback">
        <p>WebGL 3D preview is unavailable in this browser context.</p>
        <img src="${boat.photo}" alt="${boat.fullName}" />
      </div>
    `;
    return {
      setPreset() {},
      setMode() {},
      setXray() {},
      setWaterline() {},
      setAutoSpin() {},
      setCustomDesign() {},
      setHotspotsCallback() {},
      capturePngDataUrl() { return null; },
      dispose() {}
    };
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(width, height);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;
  container.innerHTML = '';
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();

  const pmrem = new THREE.PMREMGenerator(renderer);
  const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = envTex;

  const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 120);
  camera.position.set(-7.6, 3.2, 6.2);

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.07;
  controls.minDistance = 4.2;
  controls.maxDistance = 20;
  controls.maxPolarAngle = Math.PI * 0.85;
  controls.target.set(0, 0.45, 0);
  controls.update();

  // 3-Point Maritime Studio Lighting
  const hemi = new THREE.HemisphereLight(0x98d8f8, 0x0b1628, 0.8);
  scene.add(hemi);

  const keyLight = new THREE.DirectionalLight(0xfff4e0, 1.9);
  keyLight.position.set(-7, 10, 8);
  scene.add(keyLight);

  const rimLight = new THREE.DirectionalLight(0x38bdf8, 0.95);
  rimLight.position.set(8, 5, -7);
  scene.add(rimLight);

  const brassFill = new THREE.DirectionalLight(0xd4a259, 0.6);
  brassFill.position.set(2, -3, 6);
  scene.add(brassFill);

  // Animated GLSL Water Surface (RC) + Workshop Presentation Plinth (Static Display)
  const waterGroup = new THREE.Group();
  const waterGeo = new THREE.CircleGeometry(13.5, 64);
  waterGeo.rotateX(-Math.PI / 2);
  const waterMat = createWaterShaderMaterial({
    deepColor: 0x052d40,
    shallowColor: 0x0b586e,
    skyColor: 0x38a3d1,
    sunColor: 0xffe4b5,
    sunDir: new THREE.Vector3(-0.6, 0.7, 0.6).normalize(),
    foamEdge: false,
    opacity: 0.78
  });
  const waterDisc = new THREE.Mesh(waterGeo, waterMat);
  waterGroup.add(waterDisc);

  const ringGeo = new THREE.RingGeometry(4.45, 4.52, 96);
  ringGeo.rotateX(-Math.PI / 2);
  const ringMat = new THREE.MeshBasicMaterial({
    color: 0x38a3d1,
    transparent: true,
    opacity: 0.35,
    side: THREE.DoubleSide
  });
  const ringMesh = new THREE.Mesh(ringGeo, ringMat);
  ringMesh.position.y = 0.04;
  waterGroup.add(ringMesh);
  waterGroup.visible = showWaterline;
  scene.add(waterGroup);

  const plinthGroup = new THREE.Group();
  const plinthMat = new THREE.MeshStandardMaterial({ color: 0x0d1624, roughness: 0.45, metalness: 0.25 });
  const plinthRimMat = new THREE.MeshStandardMaterial({ color: 0xd4a259, roughness: 0.3, metalness: 0.8 });
  const plinthDisc = new THREE.Mesh(new THREE.CylinderGeometry(4.6, 4.9, 0.18, 48), plinthMat);
  plinthDisc.position.y = -1.04;
  plinthGroup.add(plinthDisc);
  const plinthRim = new THREE.Mesh(new THREE.TorusGeometry(4.62, 0.035, 8, 64), plinthRimMat);
  plinthRim.rotation.x = Math.PI / 2;
  plinthRim.position.y = -0.95;
  plinthGroup.add(plinthRim);
  plinthGroup.visible = mode === 'static' && !showWaterline;
  scene.add(plinthGroup);

  let currentBoat = null;
  let activeHotspots = getBoatHotspots(boat, mode);

  function rebuildBoat() {
    const prevRotY = currentBoat ? currentBoat.group.rotation.y : 0;
    if (currentBoat) {
      scene.remove(currentBoat.group);
      disposeObject3D(currentBoat.group);
    }
    currentBoat = boat.id === 'liberty'
      ? buildLibertyBoat(boat, { xray, design: customDesign })
      : buildWarisanBoat(boat, { mode, xray, design: customDesign });
    currentBoat.group.rotation.y = prevRotY;
    scene.add(currentBoat.group);
    activeHotspots = getBoatHotspots(boat, mode);
    plinthGroup.visible = mode === 'static' && !showWaterline;
    renderer.render(scene, camera);
  }

  rebuildBoat();

  let camAnim = null;
  const PRESETS = {
    hero: { pos: new THREE.Vector3(-7.4, 3.0, 6.2), target: new THREE.Vector3(0, 0.45, 0) },
    stern: { pos: new THREE.Vector3(7.6, 2.7, -5.6), target: new THREE.Vector3(0.2, 0.4, 0) },
    side: { pos: new THREE.Vector3(0, 1.5, 9.6), target: new THREE.Vector3(0, 0.5, 0) },
    top: { pos: new THREE.Vector3(-0.2, 10.2, 1.6), target: new THREE.Vector3(0, 0.2, 0) }
  };

  function setPreset(name) {
    const p = PRESETS[name] || PRESETS.hero;
    camAnim = {
      startPos: camera.position.clone(),
      endPos: p.pos.clone(),
      startTarget: controls.target.clone(),
      endTarget: p.target.clone(),
      t: 0
    };
  }

  controls.addEventListener('start', () => {
    camAnim = null;
  });

  const ro = new ResizeObserver((entries) => {
    for (const entry of entries) {
      const w = Math.max(entry.contentRect.width, 280);
      const h = Math.max(entry.contentRect.height, 220);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    }
  });
  ro.observe(container);

  let rafId = 0;
  let lastTime = performance.now();
  const projVec = new THREE.Vector3();

  function tick(now) {
    rafId = requestAnimationFrame(tick);
    const dt = Math.min((now - lastTime) / 1000, 0.05);
    lastTime = now;

    waterMat.uniforms.uTime.value = now * 0.001;

    if (camAnim) {
      camAnim.t = Math.min(1, camAnim.t + dt * 3.2);
      const ease = 1 - Math.pow(1 - camAnim.t, 3);
      camera.position.lerpVectors(camAnim.startPos, camAnim.endPos, ease);
      controls.target.lerpVectors(camAnim.startTarget, camAnim.endTarget, ease);
      if (camAnim.t >= 1) camAnim = null;
    }

    if (autoSpin && currentBoat) {
      currentBoat.group.rotation.y += dt * 0.45;
    }

    if (currentBoat && currentBoat.animate) {
      currentBoat.animate(dt);
    }

    controls.update();
    renderer.render(scene, camera);

    if (onHotspotsFrame && currentBoat) {
      const cw = container.clientWidth || width;
      const ch = container.clientHeight || height;
      const rotY = currentBoat.group.rotation.y;
      const cosR = Math.cos(rotY);
      const sinR = Math.sin(rotY);
      const projected = activeHotspots.map((hp) => {
        projVec.set(
          hp.pos.x * cosR + hp.pos.z * sinR,
          hp.pos.y,
          -hp.pos.x * sinR + hp.pos.z * cosR
        );
        projVec.project(camera);
        return {
          id: hp.id,
          label: hp.label,
          x: (projVec.x * 0.5 + 0.5) * cw,
          y: (-projVec.y * 0.5 + 0.5) * ch,
          visible: projVec.z < 1
        };
      });
      onHotspotsFrame(projected);
    }
  }

  rafId = requestAnimationFrame(tick);

  return {
    setPreset,
    setMode(nextMode) {
      mode = nextMode;
      rebuildBoat();
    },
    setXray(nextXray) {
      xray = Boolean(nextXray);
      rebuildBoat();
    },
    setWaterline(show) {
      showWaterline = Boolean(show);
      waterGroup.visible = showWaterline;
      plinthGroup.visible = mode === 'static' && !showWaterline;
    },
    setAutoSpin(spin) {
      autoSpin = Boolean(spin);
      if (!autoSpin && currentBoat) {
        currentBoat.group.rotation.y = 0;
      }
    },
    setCustomDesign(nextDesign) {
      customDesign = nextDesign ? { ...nextDesign } : null;
      rebuildBoat();
    },
    setHotspotsCallback(fn) {
      onHotspotsFrame = fn;
    },
    capturePngDataUrl(captionText = '') {
      controls.update();
      renderer.render(scene, camera);
      const src = renderer.domElement;
      const out = document.createElement('canvas');
      out.width = src.width;
      out.height = src.height;
      const ctx = out.getContext('2d');
      const grad = ctx.createRadialGradient(
        out.width * 0.5,
        out.height * 0.45,
        20,
        out.width * 0.5,
        out.height * 0.5,
        out.width * 0.65
      );
      grad.addColorStop(0, '#12263e');
      grad.addColorStop(0.6, '#091322');
      grad.addColorStop(1, '#060b13');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, out.width, out.height);
      ctx.drawImage(src, 0, 0);

      const barH = Math.max(38, Math.round(out.height * 0.08));
      ctx.fillStyle = 'rgba(7, 12, 20, 0.84)';
      ctx.fillRect(0, out.height - barH, out.width, barH);
      ctx.fillStyle = '#d4a259';
      ctx.font = `700 ${Math.max(14, Math.round(barH * 0.42))}px Inter, Arial, sans-serif`;
      ctx.textBaseline = 'middle';
      ctx.fillText(
        captionText || `SYRZY RC BOAT WORKSHOP · ${boat.fullName}`,
        20,
        out.height - barH / 2
      );
      return out.toDataURL('image/png');
    },
    dispose() {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      controls.dispose();
      if (currentBoat) {
        disposeObject3D(currentBoat.group);
      }
      disposeObject3D(waterGroup);
      disposeObject3D(plinthGroup);
      envTex.dispose();
      pmrem.dispose();
      renderer.dispose();
    }
  };
}
