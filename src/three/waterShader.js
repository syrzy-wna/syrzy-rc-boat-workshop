import * as THREE from 'three';

export function createWaterShaderMaterial(opts = {}) {
  const {
    deepColor = 0x063d4f,
    shallowColor = 0x0f7b8a,
    skyColor = 0x4ca6cc,
    sunColor = 0xffdca8,
    sunDir = new THREE.Vector3(0.55, 0.36, -0.75).normalize(),
    foamEdge = true,
    opacity = 1.0
  } = opts;

  return new THREE.ShaderMaterial({
    transparent: opacity < 1.0,
    uniforms: {
      uTime: { value: 0 },
      uDeep: { value: new THREE.Color(deepColor) },
      uShallow: { value: new THREE.Color(shallowColor) },
      uSky: { value: new THREE.Color(skyColor) },
      uSunCol: { value: new THREE.Color(sunColor) },
      uSunDir: { value: sunDir.clone().normalize() },
      uFoamEdge: { value: foamEdge ? 1.0 : 0.0 },
      uOpacity: { value: opacity }
    },
    vertexShader: `
      uniform float uTime;
      varying vec2 vUv;
      varying vec3 vWorldPos;
      varying float vWaveH;

      void main() {
        vUv = uv;
        vec4 worldPos = modelMatrix * vec4(position, 1.0);
        float w1 = sin(worldPos.x * 0.42 + uTime * 2.1) * cos(worldPos.z * 0.36 - uTime * 1.7);
        float w2 = sin((worldPos.x + worldPos.z) * 0.78 - uTime * 2.9);
        float h = (w1 * 0.055 + w2 * 0.025);
        worldPos.y += h;
        vWaveH = h;
        vWorldPos = worldPos.xyz;
        gl_Position = projectionMatrix * viewMatrix * worldPos;
      }
    `,
    fragmentShader: `
      uniform float uTime;
      uniform vec3 uDeep;
      uniform vec3 uShallow;
      uniform vec3 uSky;
      uniform vec3 uSunCol;
      uniform vec3 uSunDir;
      uniform float uFoamEdge;
      uniform float uOpacity;

      varying vec2 vUv;
      varying vec3 vWorldPos;
      varying float vWaveH;

      void main() {
        float px = vWorldPos.x;
        float pz = vWorldPos.z;

        // Multi-octave water wave normal perturbation for crisp liquid sheen
        float nx =
          cos(px * 0.42 + uTime * 2.1) * 0.11 +
          cos((px * 0.85 - pz * 0.62) - uTime * 2.9) * 0.08 +
          cos((px * 1.9 + pz * 1.4) + uTime * 3.8) * 0.045;
        float nz =
          sin(pz * 0.39 - uTime * 1.8) * 0.11 +
          sin((px * 0.68 + pz * 0.92) + uTime * 2.5) * 0.08 +
          sin((px * 1.5 - pz * 2.1) - uTime * 3.4) * 0.045;
        vec3 N = normalize(vec3(nx, 1.0, nz));
        vec3 V = normalize(cameraPosition - vWorldPos);

        // Rich Fresnel sky reflection balanced with emerald/navy water depth
        float fresnel = pow(1.0 - max(dot(N, V), 0.0), 3.6);
        float swell = clamp(0.45 + vWaveH * 5.2 + sin(px * 0.25 + pz * 0.25 - uTime) * 0.08, 0.0, 1.0);
        vec3 baseWater = mix(uDeep, uShallow, swell);
        vec3 col = mix(baseWater, uSky, clamp(fresnel * 0.56, 0.0, 0.62));

        // Crisp sunlight specular sparkle + broad water sheen
        vec3 H = normalize(uSunDir + V);
        float spec = pow(max(dot(N, H), 0.0), 120.0);
        float glint = pow(max(dot(N, H), 0.0), 22.0) * 0.24;
        col += uSunCol * (spec * 1.35 + glint);

        // Natural broken shoreline surf foam (thin organic edge, not thick plastic strip)
        if (uFoamEdge > 0.5) {
          float edgeDist = min(vUv.x, 1.0 - vUv.x);
          float noise1 = sin(vUv.y * 190.0 - uTime * 3.2) * 0.5 + cos(vUv.y * 83.0 + uTime * 1.9) * 0.5;
          float ripple = 0.014 + 0.011 * noise1;
          float foamBand = 1.0 - smoothstep(0.004, ripple + 0.026, edgeDist);
          float foamBreaks = smoothstep(-0.35, 0.65, sin(vUv.y * 260.0 + px * 0.8 + uTime * 2.4));
          col = mix(col, vec3(0.92, 0.97, 1.0), foamBand * (0.42 + 0.42 * foamBreaks));
        }

        gl_FragColor = vec4(col, uOpacity);
      }
    `
  });
}

export function createSkyDome(opts = {}) {
  const {
    topColor = 0x0b2545,
    midColor = 0x2b6a94,
    horizonColor = 0xf4a261,
    sunColor = 0xffe4b5,
    sunDir = new THREE.Vector3(0.55, 0.34, -0.76).normalize(),
    cloudTint = 0xffe8cc
  } = opts;

  const geo = new THREE.SphereGeometry(290, 36, 24);
  const mat = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    uniforms: {
      uTime: { value: 0 },
      uTop: { value: new THREE.Color(topColor) },
      uMid: { value: new THREE.Color(midColor) },
      uHorizon: { value: new THREE.Color(horizonColor) },
      uSunCol: { value: new THREE.Color(sunColor) },
      uSunDir: { value: sunDir.clone().normalize() },
      uCloudTint: { value: new THREE.Color(cloudTint) }
    },
    vertexShader: `
      varying vec3 vDir;
      void main() {
        vDir = normalize(position);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform float uTime;
      uniform vec3 uTop;
      uniform vec3 uMid;
      uniform vec3 uHorizon;
      uniform vec3 uSunCol;
      uniform vec3 uSunDir;
      uniform vec3 uCloudTint;
      varying vec3 vDir;

      float hash21(vec2 p) {
        p = fract(p * vec2(123.34, 456.21));
        p += dot(p, p + 45.32);
        return fract(p.x * p.y);
      }

      float vnoise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        vec2 u = f * f * (3.0 - 2.0 * f);
        float a = hash21(i);
        float b = hash21(i + vec2(1.0, 0.0));
        float c = hash21(i + vec2(0.0, 1.0));
        float d = hash21(i + vec2(1.0, 1.0));
        return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
      }

      float fbm(vec2 p) {
        float v = 0.0;
        float amp = 0.52;
        for (int i = 0; i < 4; i++) {
          v += amp * vnoise(p);
          p = p * 2.08 + vec2(11.3, 7.7);
          amp *= 0.48;
        }
        return v;
      }

      void main() {
        vec3 dir = normalize(vDir);
        float h = clamp(dir.y, -0.05, 1.0);
        vec3 col = mix(uHorizon, uMid, smoothstep(0.0, 0.24, h));
        col = mix(col, uTop, smoothstep(0.20, 0.78, h));

        // Sun disc & warm atmospheric scatter
        float sunDot = max(dot(dir, uSunDir), 0.0);
        col += uSunCol * pow(sunDot, 10.0) * 0.48;
        col += uSunCol * smoothstep(0.996, 0.9993, sunDot) * 1.65;

        // Planar projected FBM tropical cumulus clouds (zero vertical streaking!)
        if (dir.y > 0.015) {
          vec2 cloudUv = (dir.xz / (dir.y + 0.18)) * 0.95 + vec2(uTime * 0.012, uTime * 0.005);
          float c = fbm(cloudUv * 1.4);
          float horizonFade = smoothstep(0.015, 0.14, dir.y) * (1.0 - smoothstep(0.55, 0.92, dir.y));
          float cloudMask = smoothstep(0.52, 0.78, c) * horizonFade * 0.55;
          vec3 litCloud = mix(uCloudTint, uSunCol, pow(sunDot, 3.0) * 0.55);
          col = mix(col, litCloud, cloudMask);
        }

        gl_FragColor = vec4(col, 1.0);
      }
    `
  });

  const mesh = new THREE.Mesh(geo, mat);
  mesh.frustumCulled = false;
  return mesh;
}
