import * as THREE from 'three';
import { resolveAssetUrl } from '../utils/assets';

export type HeroLightingMood = 'wedding' | 'sangeet' | 'lotus';

export interface MandapSceneController {
  setMood: (mood: HeroLightingMood) => void;
  setPointer: (nx: number, ny: number) => void;
  dispose: () => void;
  isSoftwareRenderer: boolean;
}

const HERO_STAGE_PHOTO_URL = resolveAssetUrl(
  '/assets/aistudio/360_F_964426086_jyZt0FaWcKPR4CQoTrTbUxKfsw5aRTGf_71443978.jpg'
);

const _dummy = new THREE.Object3D();

function detectSoftwareWebGL(): boolean {
  try {
    const probeCanvas = document.createElement('canvas');
    const gl = probeCanvas.getContext('webgl2') || probeCanvas.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param));
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

function createBokehSpriteTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(32, 32, 2, 32, 32, 30);
    grad.addColorStop(0, 'rgba(255, 252, 240, 1)');
    grad.addColorStop(0.35, 'rgba(253, 224, 140, 0.55)');
    grad.addColorStop(0.75, 'rgba(249, 115, 22, 0.16)');
    grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 64, 64);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createPlaceholderDataTexture(): THREE.DataTexture {
  const data = new Uint8Array([
    28, 16, 20, 255, 42, 24, 28, 255,
    24, 12, 16, 255, 36, 18, 22, 255,
  ]);
  const tex = new THREE.DataTexture(data, 2, 2, THREE.RGBAFormat);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

export function mountMandapHeroScene(
  container: HTMLElement,
  options: {
    initialMood: HeroLightingMood;
    reducedMotion: boolean;
    onContextLost?: () => void;
    onContextRestored?: () => void;
    onReady?: () => void;
  }
): MandapSceneController {
  const isSoftwareGl = detectSoftwareWebGL();
  const width = Math.max(container.clientWidth, 320);
  const height = Math.max(container.clientHeight, 320);

  const renderer = new THREE.WebGLRenderer({
    antialias: !isSoftwareGl,
    powerPreference: 'high-performance',
    alpha: false,
  });
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.NoToneMapping;
  renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
  renderer.setSize(width, height);
  renderer.domElement.style.display = 'block';
  renderer.domElement.style.width = '100%';
  renderer.domElement.style.height = '100%';

  container.innerHTML = '';
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x16050b);

  const aspect = width / height;
  const camera = new THREE.PerspectiveCamera(aspect < 1 ? 46 : 38, aspect, 0.1, 80);
  camera.position.set(0, 0.05, 8.8);
  camera.lookAt(0, 0, 0);

  const geometries: THREE.BufferGeometry[] = [];
  const materials: THREE.Material[] = [];
  const textures: THREE.Texture[] = [];

  const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
    geometries.push(g);
    return g;
  };
  const trackMat = <T extends THREE.Material>(m: T): T => {
    materials.push(m);
    return m;
  };

  const fallbackTex = createPlaceholderDataTexture();
  textures.push(fallbackTex);

  // =========================================================================
  // 2D-TO-3D SPATIAL MANDAP DIORAMA (MATCHES SUNLIT MARIGOLD MANDAP PHOTO)
  // Exact 3:2 plane aspect (22.5 x 15.0) preserving crisp original framing:
  // - Protruding foreground terrace & saffron seating ottomans (+Z)
  // - Forward front-right & front-left saffron pillars + floral roof canopy (+Z)
  // - Recessed pavilion wooden sofas & hanging marigold tassels (-Z)
  // - Deep horizon hills & sunny sky (-Z) for unmistakable 3D parallax
  // =========================================================================
  const planeW = 24.0;
  const planeH = 16.0;
  const planeGeo = trackGeo(new THREE.PlaneGeometry(planeW, planeH, 128, 86));

  const stageUniforms = {
    uMap: { value: fallbackTex as THREE.Texture },
    uHasMap: { value: 0.0 },
    uTexelSize: { value: new THREE.Vector2(1 / 540, 1 / 360) },
    uTime: { value: 0.0 },
    uZoomFactor: { value: 0.0 },
    uDepthStrength: { value: 0.85 },
    uParallax: { value: new THREE.Vector2(0, 0) },
    uEdgeFadeColor: { value: new THREE.Color(0x12040a) },
  };

  const stageShaderMat = trackMat(
    new THREE.ShaderMaterial({
      uniforms: stageUniforms,
      vertexShader: `
        varying vec2 vUv;
        varying float vDepth;
        uniform float uDepthStrength;
        uniform vec2 uParallax;

        void main() {
          vUv = uv;
          vec3 pos = position;

          // 1. Foreground sunlit turf & saffron floor ottomans sloping toward viewer
          float groundSlope = pow(clamp(1.0 - uv.y / 0.36, 0.0, 1.0), 1.25) * 1.15;

          // 2. Front-right saffron pillar & flower cluster (closest vertical column)
          float rightPillar =
            smoothstep(0.64, 0.74, uv.x) * (1.0 - smoothstep(0.76, 0.87, uv.x)) *
            smoothstep(0.14, 0.30, uv.y) * (1.0 - smoothstep(0.74, 0.90, uv.y));

          // 3. Front-left saffron drape pillar
          float leftPillar =
            smoothstep(0.15, 0.21, uv.x) * (1.0 - smoothstep(0.24, 0.32, uv.x)) *
            smoothstep(0.26, 0.42, uv.y) * (1.0 - smoothstep(0.70, 0.84, uv.y));

          // 4. Overhead floral marigold & pink canopy beam leaning slightly toward center-right
          float roofBeam =
            smoothstep(0.14, 0.28, uv.x) * (1.0 - smoothstep(0.84, 0.95, uv.x)) *
            smoothstep(0.66, 0.78, uv.y) * (1.0 - smoothstep(0.86, 0.96, uv.y));

          // 5. Recessed inner seating lounge & hanging marigold strings inside mandap
          float innerSanctuary =
            smoothstep(0.24, 0.36, uv.x) * (1.0 - smoothstep(0.58, 0.70, uv.x)) *
            smoothstep(0.26, 0.42, uv.y) * (1.0 - smoothstep(0.58, 0.72, uv.y));

          // 6. Distant hills & sunny blue sky plane on left / upper horizon
          float skyAndHills =
            (1.0 - smoothstep(0.06, 0.22, uv.x)) * smoothstep(0.32, 0.56, uv.y) * 0.75 +
            smoothstep(0.84, 1.0, uv.y) * 0.65;

          // Subtle curved panoramic wrap so side tilts reveal true 3D perspective
          float wrapCurve = -pow(uv.x - 0.5, 2.0) * 0.75;

          float depthZ =
            groundSlope +
            (rightPillar * 0.92) +
            (leftPillar * 0.58) +
            (roofBeam * 0.72) -
            (innerSanctuary * 0.95) -
            (skyAndHills * 0.85) +
            wrapCurve;

          depthZ *= uDepthStrength;
          pos.z += depthZ;

          // Parallax shift proportional to genuine 3D layer depth
          pos.x -= uParallax.x * depthZ * 0.26;
          pos.y -= uParallax.y * depthZ * 0.16;

          vDepth = depthZ;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
        }
      `,
      fragmentShader: `
        varying vec2 vUv;
        varying float vDepth;
        uniform sampler2D uMap;
        uniform float uHasMap;
        uniform vec2 uTexelSize;
        uniform float uTime;
        uniform float uZoomFactor;
        uniform vec3 uEdgeFadeColor;

        void main() {
          if (uHasMap < 0.5) {
            gl_FragColor = vec4(uEdgeFadeColor, 1.0);
            return;
          }

          vec2 sampleUv = clamp(vUv, vec2(0.002), vec2(0.998));
          vec3 center = texture2D(uMap, sampleUv).rgb;

          // 8-tap directional unsharp clarity enhancement for crisp floral petals & textiles
          vec2 dx = vec2(uTexelSize.x, 0.0);
          vec2 dy = vec2(0.0, uTexelSize.y);
          vec3 n1 = texture2D(uMap, clamp(sampleUv + dx, 0.002, 0.998)).rgb;
          vec3 n2 = texture2D(uMap, clamp(sampleUv - dx, 0.002, 0.998)).rgb;
          vec3 n3 = texture2D(uMap, clamp(sampleUv + dy, 0.002, 0.998)).rgb;
          vec3 n4 = texture2D(uMap, clamp(sampleUv - dy, 0.002, 0.998)).rgb;
          vec3 d1 = texture2D(uMap, clamp(sampleUv + dx + dy, 0.002, 0.998)).rgb;
          vec3 d2 = texture2D(uMap, clamp(sampleUv - dx + dy, 0.002, 0.998)).rgb;
          vec3 d3 = texture2D(uMap, clamp(sampleUv + dx - dy, 0.002, 0.998)).rgb;
          vec3 d4 = texture2D(uMap, clamp(sampleUv - dx - dy, 0.002, 0.998)).rgb;

          vec3 ringAvg = (n1 + n2 + n3 + n4) * 0.15 + (d1 + d2 + d3 + d4) * 0.10;
          vec3 texel = clamp(center + (center - ringAvg) * 0.58, 0.0, 1.0);

          // Gentle local clarity & vibrant daylight micro-contrast without crushing shadows
          texel = clamp((texel - 0.5) * 1.05 + 0.5, 0.0, 1.0);

          // Very soft bottom transition into the next dark maroon section
          float edgeBottom = smoothstep(0.0, 0.04, vUv.y);
          vec3 finalColor = mix(uEdgeFadeColor, texel, edgeBottom);

          gl_FragColor = vec4(finalColor, 1.0);
        }
      `,
    })
  );

  const stageMesh = new THREE.Mesh(planeGeo, stageShaderMat);
  stageMesh.position.set(0, 0, 0);
  scene.add(stageMesh);

  // Load the uploaded outdoor marigold mandap photograph at full crispness
  const textureLoader = new THREE.TextureLoader();
  let photoLoaded = false;
  textureLoader.load(
    HERO_STAGE_PHOTO_URL,
    (loadedTex) => {
      if (disposed) {
        loadedTex.dispose();
        return;
      }
      loadedTex.colorSpace = THREE.SRGBColorSpace;
      loadedTex.minFilter = THREE.LinearMipmapLinearFilter;
      loadedTex.magFilter = THREE.LinearFilter;
      loadedTex.anisotropy = Math.min(renderer.capabilities.getMaxAnisotropy(), 8);
      loadedTex.wrapS = THREE.ClampToEdgeWrapping;
      loadedTex.wrapT = THREE.ClampToEdgeWrapping;
      textures.push(loadedTex);

      const imgW = (loadedTex.image as { width?: number })?.width || 540;
      const imgH = (loadedTex.image as { height?: number })?.height || 360;
      stageUniforms.uTexelSize.value.set(1 / imgW, 1 / imgH);
      stageUniforms.uMap.value = loadedTex;
      stageUniforms.uHasMap.value = 1.0;
      photoLoaded = true;
      options.onReady?.();
      if (options.reducedMotion) {
        renderOnce();
      }
    },
    undefined,
    () => {
      options.onContextLost?.();
    }
  );

  // =========================================================================
  // FLOATING 3D BOKEH LIGHT MOTES IN FRONT OF THE 3D STAGE
  // Adds genuine multi-plane depth as the camera smoothly zooms out
  // =========================================================================
  const bokehTex = createBokehSpriteTexture();
  textures.push(bokehTex);

  const particleCount = 56;
  const particlePositions = new Float32Array(particleCount * 3);
  const particleColors = new Float32Array(particleCount * 3);
  const particleBaseZ = new Float32Array(particleCount);
  const particlePalette = [0xfbbf24, 0xfda4af, 0xfb923c, 0xf472b6, 0xfef3c7];
  const colorScratch = new THREE.Color();

  for (let i = 0; i < particleCount; i++) {
    particlePositions[i * 3] = (Math.random() - 0.5) * 14.5;
    particlePositions[i * 3 + 1] = (Math.random() - 0.5) * 7.2;
    const pz = 1.4 + Math.random() * 3.6;
    particlePositions[i * 3 + 2] = pz;
    particleBaseZ[i] = pz;

    colorScratch.setHex(particlePalette[i % particlePalette.length]);
    particleColors[i * 3] = colorScratch.r;
    particleColors[i * 3 + 1] = colorScratch.g;
    particleColors[i * 3 + 2] = colorScratch.b;
  }

  const particleGeo = trackGeo(new THREE.BufferGeometry());
  particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
  particleGeo.setAttribute('color', new THREE.BufferAttribute(particleColors, 3));

  const particleMat = trackMat(
    new THREE.PointsMaterial({
      size: 0.13,
      map: bokehTex,
      vertexColors: true,
      transparent: true,
      opacity: 0.48,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
  );
  const particles = new THREE.Points(particleGeo, particleMat);
  scene.add(particles);

  // =========================================================================
  // DELICATE FLOATING 3D CRYSTAL ACCENTS IN FOREGROUND VOLUME
  // =========================================================================
  const prismCount = 10;
  const prismGeo = trackGeo(new THREE.OctahedronGeometry(0.055, 0));
  const prismMat = trackMat(
    new THREE.MeshBasicMaterial({
      color: 0xfde68a,
      transparent: true,
      opacity: 0.28,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
  );
  const prismInstances = new THREE.InstancedMesh(prismGeo, prismMat, prismCount);
  prismInstances.frustumCulled = false;

  const prismMeta: {
    x: number;
    baseY: number;
    z: number;
    phase: number;
    scale: number;
  }[] = [];

  for (let i = 0; i < prismCount; i++) {
    const x = (Math.random() - 0.5) * 11.5;
    const baseY = (Math.random() - 0.5) * 5.2;
    const z = 1.6 + (i % 5) * 0.55;
    const phase = i * 0.91;
    const scale = 0.65 + (i % 3) * 0.3;
    prismMeta.push({ x, baseY, z, phase, scale });
    _dummy.position.set(x, baseY, z);
    _dummy.scale.setScalar(scale);
    _dummy.updateMatrix();
    prismInstances.setMatrixAt(i, _dummy.matrix);
  }
  prismInstances.instanceMatrix.needsUpdate = true;
  prismInstances.computeBoundingSphere();
  scene.add(prismInstances);

  if (!isSoftwareGl) {
    renderer.compile(scene, camera);
  }

  let pointerX = 0;
  let pointerY = 0;
  let smoothPointerX = 0;
  let smoothPointerY = 0;
  let disposed = false;
  let frameId = 0;

  const startTime = performance.now();
  let lastTime = startTime;

  function afterDraw(cb: () => void) {
    const gl = renderer.getContext() as WebGL2RenderingContext;
    if (!gl || typeof gl.fenceSync !== 'function') {
      frameId = window.setTimeout(cb, 80);
      return;
    }
    const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
    gl.flush();
    const poll = () => {
      if (disposed) return;
      const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
      if (state === gl.UNSIGNALED) {
        frameId = window.setTimeout(poll, 5);
      } else {
        if (sync) gl.deleteSync(sync);
        frameId = window.setTimeout(cb, 80);
      }
    };
    frameId = window.setTimeout(poll, 5);
  }

  function getFullCoverZ() {
    const fovRad = THREE.MathUtils.degToRad(camera.fov);
    const twoTan = 2 * Math.tan(fovRad / 2);
    const curAspect = Math.max(camera.aspect, 0.35);
    const maxZForH = (planeH * 0.93) / twoTan;
    const maxZForW = (planeW * 0.93) / (twoTan * curAspect);
    return Math.min(maxZForH, maxZForW);
  }

  function updateScene(delta: number, elapsed: number) {
    stageUniforms.uTime.value = elapsed;

    const ptrDamp = 1 - Math.exp(-4.5 * delta);
    smoothPointerX += (pointerX - smoothPointerX) * ptrDamp;
    smoothPointerY += (pointerY - smoothPointerY) * ptrDamp;
    stageUniforms.uParallax.value.set(smoothPointerX, smoothPointerY);

    const coverZ = getFullCoverZ();

    if (options.reducedMotion) {
      camera.position.set(0, 0, coverZ);
      camera.lookAt(0, 0, 0);
      stageUniforms.uZoomFactor.value = 0.0;
      return;
    }

    // Fixed non-zooming wide camera framing showing the full crisp 3D mandap image
    stageUniforms.uZoomFactor.value = 0.0;

    // Gentle 3D spatial sway + cursor parallax depth without zooming in
    const driftX = Math.sin(elapsed * 0.28) * 0.14;
    const driftY = Math.cos(elapsed * 0.22) * 0.07;

    camera.position.set(
      driftX + smoothPointerX * 0.28,
      driftY + smoothPointerY * 0.16,
      coverZ
    );
    camera.lookAt(smoothPointerX * 0.08, smoothPointerY * 0.05, 0);

    // Subtle 3D tilt revealing multi-plane mandap depth
    stageMesh.rotation.y = smoothPointerX * 0.045 + Math.sin(elapsed * 0.24) * 0.014;
    stageMesh.rotation.x = -smoothPointerY * 0.03;

    // Gentle upward float of warm bokeh sparkles
    const posAttr = particleGeo.getAttribute('position') as THREE.BufferAttribute;
    for (let i = 0; i < particleCount; i++) {
      let py = posAttr.getY(i) + delta * 0.18;
      if (py > 3.6) py = -3.6;
      posAttr.setY(i, py);
      const px = posAttr.getX(i) + Math.sin(elapsed * 0.6 + i) * delta * 0.05;
      posAttr.setX(i, px);
    }
    posAttr.needsUpdate = true;

    for (let i = 0; i < prismCount; i++) {
      const m = prismMeta[i];
      _dummy.position.set(
        m.x + Math.sin(elapsed * 0.4 + m.phase) * 0.15,
        m.baseY + Math.cos(elapsed * 0.55 + m.phase) * 0.18,
        m.z
      );
      _dummy.rotation.set(elapsed * 0.5 + m.phase, elapsed * 0.7, m.phase);
      _dummy.scale.setScalar(m.scale);
      _dummy.updateMatrix();
      prismInstances.setMatrixAt(i, _dummy.matrix);
    }
    prismInstances.instanceMatrix.needsUpdate = true;
  }

  function renderOnce() {
    if (disposed) return;
    const elapsed = (performance.now() - startTime) / 1000;
    updateScene(0.04, elapsed);
    renderer.render(scene, camera);
  }

  function tick() {
    if (disposed) return;
    const now = performance.now();
    const delta = Math.min((now - lastTime) / 1000, 0.1);
    const elapsed = (now - startTime) / 1000;
    lastTime = now;

    updateScene(delta, elapsed);
    if (photoLoaded || elapsed > 0.2) {
      renderer.render(scene, camera);
    }

    if (options.reducedMotion) {
      return;
    }
    if (isSoftwareGl) {
      afterDraw(tick);
    } else {
      frameId = requestAnimationFrame(tick);
    }
  }

  if (options.reducedMotion) {
    renderOnce();
  } else {
    tick();
  }

  const handleResize = () => {
    if (disposed) return;
    const w = Math.max(container.clientWidth, 320);
    const h = Math.max(container.clientHeight, 320);
    const nextAspect = w / h;
    camera.fov = nextAspect < 1 ? 48 : 38;
    camera.aspect = nextAspect;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
    if (options.reducedMotion) renderOnce();
  };
  window.addEventListener('resize', handleResize);

  const handleContextLost = (event: Event) => {
    event.preventDefault();
    options.onContextLost?.();
  };
  const handleContextRestored = () => {
    options.onContextRestored?.();
    renderOnce();
  };
  renderer.domElement.addEventListener('webglcontextlost', handleContextLost);
  renderer.domElement.addEventListener('webglcontextrestored', handleContextRestored);

  return {
    isSoftwareRenderer: isSoftwareGl,
    setMood() {
      // Lighting mood matches the natural dusk floral stage look
    },
    setPointer(nx: number, ny: number) {
      pointerX = THREE.MathUtils.clamp(nx, -1, 1);
      pointerY = THREE.MathUtils.clamp(ny, -1, 1);
    },
    dispose() {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('resize', handleResize);
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', handleContextRestored);
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      textures.forEach((t) => t.dispose());
      renderer.dispose();
    },
  };
}
