import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { buildWarisanBoat } from './warisanBoat.js';
import { buildLibertyBoat } from './libertyBoat.js';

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

export function createBoatViewer(container, boat, initialOpts = {}) {
  let mode = initialOpts.mode || boat.defaultMode || 'rc';
  let xray = Boolean(initialOpts.xray);
  let showWaterline = initialOpts.showWaterline !== undefined ? Boolean(initialOpts.showWaterline) : true;
  let autoSpin = Boolean(initialOpts.autoSpin);

  const width = Math.max(container.clientWidth || 640, 300);
  const height = Math.max(container.clientHeight || 420, 260);

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance'
    });
  } catch (err) {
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
      dispose() {}
    };
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(width, height);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.12;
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
  const hemi = new THREE.HemisphereLight(0x8ed1f5, 0x0b1628, 0.72);
  scene.add(hemi);

  const keyLight = new THREE.DirectionalLight(0xfff4e0, 1.85);
  keyLight.position.set(-7, 10, 8);
  scene.add(keyLight);

  const rimLight = new THREE.DirectionalLight(0x38bdf8, 0.9);
  rimLight.position.set(8, 5, -7);
  scene.add(rimLight);

  const brassFill = new THREE.DirectionalLight(0xd4a259, 0.55);
  brassFill.position.set(2, -3, 6);
  scene.add(brassFill);

  // Translucent dark sea-surface waterline plane + subtle ring
  const waterGroup = new THREE.Group();
  const waterGeo = new THREE.CircleGeometry(14, 64);
  waterGeo.rotateX(-Math.PI / 2);
  const waterMat = new THREE.MeshPhysicalMaterial({
    color: 0x07263d,
    roughness: 0.14,
    metalness: 0.15,
    transmission: 0.12,
    transparent: true,
    opacity: 0.68
  });
  const waterDisc = new THREE.Mesh(waterGeo, waterMat);
  waterDisc.position.y = 0;
  waterGroup.add(waterDisc);

  const ringGeo = new THREE.RingGeometry(4.45, 4.5, 96);
  ringGeo.rotateX(-Math.PI / 2);
  const ringMat = new THREE.MeshBasicMaterial({
    color: 0x38a3d1,
    transparent: true,
    opacity: 0.25,
    side: THREE.DoubleSide
  });
  const ringMesh = new THREE.Mesh(ringGeo, ringMat);
  ringMesh.position.y = 0.006;
  waterGroup.add(ringMesh);

  waterGroup.visible = showWaterline;
  scene.add(waterGroup);

  let currentBoat = null;

  function rebuildBoat() {
    if (currentBoat) {
      scene.remove(currentBoat.group);
      disposeObject3D(currentBoat.group);
    }
    currentBoat = boat.id === 'liberty'
      ? buildLibertyBoat(boat, { xray })
      : buildWarisanBoat(boat, { mode, xray });
    scene.add(currentBoat.group);
  }

  rebuildBoat();

  // Smooth Camera Preset Animator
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

  // Stop preset transition if user grabs OrbitControls
  controls.addEventListener('start', () => {
    camAnim = null;
  });

  // Resize Handling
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

  function tick(now) {
    rafId = requestAnimationFrame(tick);
    const dt = Math.min((now - lastTime) / 1000, 0.05);
    lastTime = now;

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
    },
    setAutoSpin(spin) {
      autoSpin = Boolean(spin);
      if (!autoSpin && currentBoat) {
        currentBoat.group.rotation.y = 0;
      }
    },
    dispose() {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      controls.dispose();
      if (currentBoat) {
        disposeObject3D(currentBoat.group);
      }
      disposeObject3D(waterGroup);
      envTex.dispose();
      pmrem.dispose();
      renderer.dispose();
    }
  };
}
