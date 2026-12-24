import * as THREE from 'three';
import {
  PORTRAIT_CENTER_Y,
  PORTRAIT_CENTER_Z,
  createSeededRandom,
} from './constants';
import type { ProceduralTextures } from './textures';

export interface SkyAndMoonSystem {
  group: THREE.Group;
  update: (elapsed: number, timelineT: number) => void;
  dispose: () => void;
}

export function buildSkyAndMoon(textures: ProceduralTextures): SkyAndMoonSystem {
  const group = new THREE.Group();
  const rand = createSeededRandom(424242);

  // 1) Twinkling cosmic starfield (4,200 stars distributed on a giant celestial sphere)
  const starCount = 4200;
  const starPositions = new Float32Array(starCount * 3);
  const starColors = new Float32Array(starCount * 3);
  const starSizes = new Float32Array(starCount);
  const starSeeds = new Float32Array(starCount);
  const color = new THREE.Color();

  for (let i = 0; i < starCount; i++) {
    const r = 68 + rand() * 80;
    const theta = rand() * Math.PI * 2;
    const phi = Math.acos(1 - rand() * 1.45); // dense upper hemisphere & horizon
    starPositions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    starPositions[i * 3 + 1] = Math.abs(r * Math.cos(phi)) - 8;
    starPositions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);

    const tint = rand();
    if (tint < 0.65) color.setHex(0xffffff);
    else if (tint < 0.82) color.setHex(0xc9d8ff);
    else if (tint < 0.94) color.setHex(0xffe9cc);
    else color.setHex(0xffd0ec);

    starColors[i * 3] = color.r;
    starColors[i * 3 + 1] = color.g;
    starColors[i * 3 + 2] = color.b;

    starSizes[i] = 1.4 + Math.pow(rand(), 2.8) * 6.5;
    starSeeds[i] = rand();
  }

  const starGeo = new THREE.BufferGeometry();
  starGeo.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
  starGeo.setAttribute('aColor', new THREE.BufferAttribute(starColors, 3));
  starGeo.setAttribute('aSize', new THREE.BufferAttribute(starSizes, 1));
  starGeo.setAttribute('aSeed', new THREE.BufferAttribute(starSeeds, 1));

  const starMat = new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uMap: { value: textures.softGlow },
      uOpacity: { value: 0.75 },
    },
    vertexShader: /* glsl */ `
      attribute vec3 aColor;
      attribute float aSize;
      attribute float aSeed;

      uniform float uTime;
      varying vec3 vColor;
      varying float vTwinkle;

      void main() {
        vColor = aColor;
        vTwinkle = 0.45 + 0.55 * sin(uTime * (1.2 + aSeed * 3.8) + aSeed * 40.0);
        vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
        gl_PointSize = aSize * (160.0 / max(20.0, -mvPos.z)) * (0.7 + vTwinkle * 0.45);
        gl_Position = projectionMatrix * mvPos;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform sampler2D uMap;
      uniform float uOpacity;
      varying vec3 vColor;
      varying float vTwinkle;

      void main() {
        vec4 tex = texture2D(uMap, gl_PointCoord);
        if (tex.a < 0.05) discard;
        gl_FragColor = vec4(vColor, tex.a * vTwinkle * uOpacity);
      }
    `,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });

  const stars = new THREE.Points(starGeo, starMat);
  group.add(stars);

  // 2) Realistic 3D-shaded full moon with procedural lunar maria, craters, terminator & corona
  const moonGroup = new THREE.Group();
  moonGroup.position.set(0, PORTRAIT_CENTER_Y + 4.5, PORTRAIT_CENTER_Z - 30);

  const moonMat = new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uOpacity: { value: 0.96 },
    },
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform float uOpacity;
      varying vec2 vUv;

      float hash21(vec2 p) {
        p = fract(p * vec2(123.34, 456.21));
        p += dot(p, p + 45.32);
        return fract(p.x * p.y);
      }

      float noise(vec2 p) {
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
        float a = 0.5;
        mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
        for (int i = 0; i < 5; i++) {
          v += a * noise(p);
          p = rot * p * 2.04 + vec2(1.7, 9.2);
          a *= 0.5;
        }
        return v;
      }

      void main() {
        vec2 p = (vUv - 0.5) * 2.0;
        float r2 = dot(p, p);
        if (r2 > 1.0) discard;

        float z = sqrt(max(0.0, 1.0 - r2));
        vec3 n = normalize(vec3(p.x, p.y, z));

        // Spherical UV projection so lunar maria wrap naturally around the sphere
        vec2 sphUv = vec2(atan(n.x, n.z), asin(clamp(n.y, -1.0, 1.0))) * 1.65;
        float maria = fbm(sphUv * 1.45 + vec2(0.4, -0.2));
        float detail = fbm(sphUv * 5.2 + vec2(3.1, 1.8));
        float craters = smoothstep(0.56, 0.78, fbm(sphUv * 11.0));

        // Perturb surface normal slightly for crater relief
        vec3 lightDir = normalize(vec3(0.42, 0.34, 0.84));
        float diff = clamp(dot(n, lightDir), 0.0, 1.0);
        float relief = 0.88 + 0.24 * (detail - 0.5) - craters * 0.14;

        // Realistic warm silver-ivory highlands vs cool slate lunar maria
        vec3 highland = vec3(0.98, 0.95, 0.89);
        vec3 mareCol = vec3(0.62, 0.65, 0.74);
        float mareMask = smoothstep(0.44, 0.68, maria);
        vec3 albedo = mix(highland, mareCol, mareMask * 0.72) * relief;

        // Soft limb darkening + subtle pearlescent atmospheric rim
        float limb = pow(z, 0.38);
        float rim = pow(1.0 - z, 3.2) * 0.28;
        vec3 lit = albedo * (0.26 + 0.78 * diff) * (0.74 + 0.26 * limb);
        lit += vec3(0.86, 0.90, 1.0) * rim;

        float edgeAlpha = smoothstep(1.0, 0.965, sqrt(r2));
        gl_FragColor = vec4(lit, edgeAlpha * uOpacity);
      }
    `,
    transparent: true,
    depthWrite: false,
  });
  const moonPlane = new THREE.Mesh(new THREE.PlaneGeometry(19, 19), moonMat);
  moonGroup.add(moonPlane);

  const haloMat = new THREE.MeshBasicMaterial({
    map: textures.softGlow,
    color: 0xd9e2ff,
    transparent: true,
    opacity: 0.42,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  const haloPlane = new THREE.Mesh(new THREE.PlaneGeometry(46, 46), haloMat);
  haloPlane.position.z = -1;
  moonGroup.add(haloPlane);

  // Layered dreamy nocturnal clouds drifting gently across the moonlit sky
  const cloudPlanes: Array<{
    mesh: THREE.Mesh;
    baseX: number;
    speed: number;
    mat: THREE.MeshBasicMaterial;
  }> = [];
  const cloudConfigs = [
    { x: -12, y: -3, z: -2.2, w: 32, h: 14, op: 0.24, speed: 0.22 },
    { x: 14, y: 1.5, z: -1.8, w: 34, h: 16, op: 0.22, speed: -0.18 },
    { x: -4, y: 7.5, z: -2.5, w: 28, h: 12, op: 0.18, speed: 0.14 },
    { x: 8, y: -6.5, z: -1.4, w: 30, h: 13, op: 0.20, speed: 0.16 },
  ];
  for (const cfg of cloudConfigs) {
    const cMat = new THREE.MeshBasicMaterial({
      map: textures.cloudWisp,
      transparent: true,
      opacity: cfg.op,
      depthWrite: false,
    });
    const cMesh = new THREE.Mesh(new THREE.PlaneGeometry(cfg.w, cfg.h), cMat);
    cMesh.position.set(cfg.x, cfg.y, cfg.z);
    moonGroup.add(cMesh);
    cloudPlanes.push({ mesh: cMesh, baseX: cfg.x, speed: cfg.speed, mat: cMat });
  }
  group.add(moonGroup);

  // 3) Warm rising fairy-light pollen motes / fireflies bridging the garden & starry sky
  const moteCount = 1350;
  const motePositions = new Float32Array(moteCount * 3);
  const moteColors = new Float32Array(moteCount * 3);
  const moteSeeds = new Float32Array(moteCount);

  for (let i = 0; i < moteCount; i++) {
    const r = rand() * 24;
    const a = rand() * Math.PI * 2;
    motePositions[i * 3] = Math.cos(a) * r;
    motePositions[i * 3 + 1] = rand() * 38;
    motePositions[i * 3 + 2] = Math.sin(a) * r;

    const palettePick = rand();
    if (palettePick < 0.4) color.setHex(0xffe09c);
    else if (palettePick < 0.72) color.setHex(0xffb5d8);
    else color.setHex(0xd4b8ff);

    moteColors[i * 3] = color.r;
    moteColors[i * 3 + 1] = color.g;
    moteColors[i * 3 + 2] = color.b;
    moteSeeds[i] = rand();
  }

  const moteGeo = new THREE.BufferGeometry();
  moteGeo.setAttribute('position', new THREE.BufferAttribute(motePositions, 3));
  moteGeo.setAttribute('aColor', new THREE.BufferAttribute(moteColors, 3));
  moteGeo.setAttribute('aSeed', new THREE.BufferAttribute(moteSeeds, 1));

  const moteMat = new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uMap: { value: textures.sparkle },
    },
    vertexShader: /* glsl */ `
      attribute vec3 aColor;
      attribute float aSeed;

      uniform float uTime;
      varying vec3 vColor;
      varying float vAlpha;

      void main() {
        vColor = aColor;
        vec3 pos = position;
        // Gently float upward & loop seamlessly
        pos.y = mod(pos.y + uTime * (0.45 + aSeed * 0.55), 38.0);
        pos.x += sin(uTime * 0.7 + aSeed * 25.0) * 0.9;
        pos.z += cos(uTime * 0.65 + aSeed * 21.0) * 0.9;

        float flick = sin(uTime * (2.2 + aSeed * 3.5) + aSeed * 33.0) * 0.5 + 0.5;
        vAlpha = 0.25 + flick * 0.75;

        vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
        gl_PointSize = (2.8 + aSeed * 5.8) * (72.0 / max(8.0, -mvPos.z));
        gl_Position = projectionMatrix * mvPos;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform sampler2D uMap;
      varying vec3 vColor;
      varying float vAlpha;

      void main() {
        vec4 tex = texture2D(uMap, gl_PointCoord);
        if (tex.a < 0.06) discard;
        gl_FragColor = vec4(vColor, tex.a * vAlpha * 0.44);
      }
    `,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });

  const motes = new THREE.Points(moteGeo, moteMat);
  group.add(motes);

  const update = (elapsed: number, timelineT: number) => {
    starMat.uniforms.uTime.value = elapsed;
    starMat.uniforms.uOpacity.value =
      0.55 + THREE.MathUtils.smoothstep(timelineT, 0.35, 0.68) * 0.45;
    moteMat.uniforms.uTime.value = elapsed;

    const moonVis = THREE.MathUtils.smoothstep(timelineT, 0.36, 0.60);
    // Dim moon slightly once Palak's radiant portrait settles in front of it
    const moonFinalFade = 1.0 - THREE.MathUtils.smoothstep(timelineT, 0.74, 0.92) * 0.48;
    moonMat.uniforms.uTime.value = elapsed;
    moonMat.uniforms.uOpacity.value = moonVis * moonFinalFade * 0.98;
    haloMat.opacity =
      moonVis * moonFinalFade * (0.42 + Math.sin(elapsed * 1.4) * 0.04);
    moonPlane.position.y = Math.sin(elapsed * 0.25) * 0.3;

    for (const c of cloudPlanes) {
      c.mesh.position.x = c.baseX + Math.sin(elapsed * 0.08 + c.baseX) * 2.8;
      c.mat.opacity = moonVis * 0.24;
    }
  };

  const dispose = () => {
    starGeo.dispose();
    starMat.dispose();
    moonPlane.geometry.dispose();
    moonMat.dispose();
    haloPlane.geometry.dispose();
    haloMat.dispose();
    cloudPlanes.forEach((c) => {
      c.mesh.geometry.dispose();
      c.mat.dispose();
    });
    moteGeo.dispose();
    moteMat.dispose();
  };

  return { group, update, dispose };
}
