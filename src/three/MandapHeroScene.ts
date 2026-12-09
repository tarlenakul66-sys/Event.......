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
  '/assets/aistudio/360_F_1197645570_Zzb5o1mI6XKuBN4EekCV0bwgC2ryzgcE_070f9e10.jpg'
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
    grad.addColorStop(0, 'rgba(255, 250, 235, 1)');
    grad.addColorStop(0.35, 'rgba(253, 224, 140, 0.65)');
    grad.addColorStop(0.75, 'rgba(251, 113, 133, 0.18)');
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
    36, 12, 22, 255, 48, 16, 28, 255,
    24, 8, 16, 255, 32, 10, 20, 255,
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
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;
  renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
  renderer.setSize(width, height);
  renderer.domElement.style.display = 'block';
  renderer.domElement.style.width = '100%';
  renderer.domElement.style.height = '100%';

  container.innerHTML = '';
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x16050b);
  scene.fog = new THREE.FogExp2(0x16050b, 0.022);

  const aspect = width / height;
  const camera = new THREE.PerspectiveCamera(aspect < 1 ? 48 : 38, aspect, 0.1, 80);
  camera.position.set(0, 0.05, 8.2);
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

  // Fallback placeholder texture until real stage photo uploads to GPU
  const fallbackTex = createPlaceholderDataTexture();
  textures.push(fallbackTex);

  // =========================================================================
  // 2D-TO-3D SPATIAL STAGE DIORAMA MESH + CONTINUOUS ZOOM-OUT VIDEO SHADER
  //Sculpts 3D depth relief matching the uploaded outdoor floral pavilion photo:
  // - Protruding foreground terrace floor & floral pedestals
  // - Arching floral canopy overhang with glowing Edison bulb shimmer
  // - Recessed pavilion stage & couple sofa chamber for true 3D parallax
  // - Distant horizon trees & sunset twilight sky
  // =========================================================================
  const planeGeo = trackGeo(new THREE.PlaneGeometry(22.4, 11.4, 128, 64));

  const stageUniforms = {
    uMap: { value: fallbackTex as THREE.Texture },
    uHasMap: { value: 0.0 },
    uTime: { value: 0.0 },
    uZoomFactor: { value: 0.0 },
    uDepthStrength: { value: 0.52 },
    uParallax: { value: new THREE.Vector2(0, 0) },
    uEdgeFadeColor: { value: new THREE.Color(0x14040a) },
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

          // Smooth architectural 3D depth relief (no sharp pinching)
          float distFromCenterX = abs(uv.x - 0.5);

          // 1. Gently recessed pavilion sanctuary behind drapes & sofa
          float interiorMask =
            (1.0 - smoothstep(0.10, 0.28, distFromCenterX)) *
            smoothstep(0.24, 0.42, uv.y) *
            (1.0 - smoothstep(0.60, 0.78, uv.y));

          // 2. Smoothly protruding floral canopy valance & side frames
          float canopyBand =
            (1.0 - smoothstep(0.18, 0.36, distFromCenterX)) *
            smoothstep(0.64, 0.76, uv.y) *
            (1.0 - smoothstep(0.84, 0.94, uv.y));

          float pillarWings =
            smoothstep(0.16, 0.28, distFromCenterX) *
            (1.0 - smoothstep(0.28, 0.42, distFromCenterX)) *
            smoothstep(0.14, 0.30, uv.y) *
            (1.0 - smoothstep(0.74, 0.88, uv.y));

          // 3. Foreground wooden deck & steps sloping toward camera
          float groundSlope = pow(clamp(1.0 - uv.y / 0.34, 0.0, 1.0), 1.35) * 0.95;

          // 4. Distant trees & twilight horizon
          float distantHorizon = smoothstep(0.32, 0.50, distFromCenterX) * 0.55 +
                                 smoothstep(0.80, 1.0, uv.y) * 0.55;

          // 5. Gentle wraparound theater curvature
          float wrapCurve = -pow(uv.x - 0.5, 2.0) * 0.85;

          float depthZ =
            groundSlope +
            (canopyBand * 0.52) +
            (pillarWings * 0.46) -
            (interiorMask * 0.88) -
            (distantHorizon * 0.55) +
            wrapCurve;

          depthZ *= uDepthStrength;
          pos.z += depthZ;

          // Subtle parallax offset driven by genuine depth separation
          pos.x -= uParallax.x * depthZ * 0.16;
          pos.y -= uParallax.y * depthZ * 0.10;

          vDepth = depthZ;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
        }
      `,
      fragmentShader: `
        varying vec2 vUv;
        varying float vDepth;
        uniform sampler2D uMap;
        uniform float uHasMap;
        uniform float uTime;
        uniform float uZoomFactor;
        uniform vec3 uEdgeFadeColor;

        void main() {
          if (uHasMap < 0.5) {
            gl_FragColor = vec4(uEdgeFadeColor, 1.0);
            return;
          }

          vec2 sampleUv = clamp(vUv, vec2(0.002), vec2(0.998));
          vec3 texel = texture2D(uMap, sampleUv).rgb;

          // Warm Edison bulb & candle lantern festive twinkle in luminous warm regions
          float luma = dot(texel, vec3(0.299, 0.587, 0.114));
          float warmth = max(0.0, texel.r - texel.b * 0.88);
          float bulbMask = smoothstep(0.68, 0.96, luma) * smoothstep(0.05, 0.35, warmth);
          float pulse = 0.92 + 0.14 * sin(uTime * 2.2 + vUv.x * 24.0 + vUv.y * 12.0);
          texel += vec3(1.0, 0.78, 0.42) * bulbMask * 0.14 * pulse;

          // Subtle depth shading
          float depthShade = clamp(1.0 + vDepth * 0.04, 0.90, 1.10);
          texel *= depthShade;

          // Soft side & bottom integration into royal maroon (keep top sky open behind header)
          float edgeX = smoothstep(0.0, 0.04, vUv.x) * (1.0 - smoothstep(0.96, 1.0, vUv.x));
          float edgeBottom = smoothstep(0.0, 0.06, vUv.y);
          float vignette = edgeX * edgeBottom;

          // Soft breath near loop wrap
          float loopBreath = smoothstep(0.93, 1.0, uZoomFactor) * 0.10;
          vec3 finalColor = mix(uEdgeFadeColor, texel, vignette);
          finalColor = mix(finalColor, vec3(0.12, 0.03, 0.06), loopBreath);

          gl_FragColor = vec4(finalColor, 1.0);
        }
      `,
    })
  );

  const stageMesh = new THREE.Mesh(planeGeo, stageShaderMat);
  stageMesh.position.set(0, 0, 0);
  scene.add(stageMesh);

  // Load the actual user-uploaded photograph as an sRGB mipmapped texture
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
      loadedTex.anisotropy = Math.min(renderer.capabilities.getMaxAnisotropy(), 4);
      loadedTex.wrapS = THREE.ClampToEdgeWrapping;
      loadedTex.wrapT = THREE.ClampToEdgeWrapping;
      textures.push(loadedTex);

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

  const particleCount = 120;
  const particlePositions = new Float32Array(particleCount * 3);
  const particleColors = new Float32Array(particleCount * 3);
  const particleBaseZ = new Float32Array(particleCount);
  const particlePalette = [0xfbbf24, 0xfda4af, 0xfb923c, 0xf472b6, 0xfef3c7];
  const colorScratch = new THREE.Color();

  for (let i = 0; i < particleCount; i++) {
    particlePositions[i * 3] = (Math.random() - 0.5) * 14.5;
    particlePositions[i * 3 + 1] = (Math.random() - 0.5) * 7.2;
    const pz = 1.1 + Math.random() * 3.8;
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
      size: 0.16,
      map: bokehTex,
      vertexColors: true,
      transparent: true,
      opacity: 0.72,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
  );
  const particles = new THREE.Points(particleGeo, particleMat);
  scene.add(particles);

  // =========================================================================
  // DELICATE FLOATING 3D CRYSTAL ACCENTS IN FOREGROUND VOLUME
  // =========================================================================
  const prismCount = 18;
  const prismGeo = trackGeo(new THREE.OctahedronGeometry(0.065, 0));
  const prismMat = trackMat(
    new THREE.MeshBasicMaterial({
      color: 0xfde68a,
      transparent: true,
      opacity: 0.42,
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

  function updateScene(delta: number, elapsed: number) {
    stageUniforms.uTime.value = elapsed;

    const ptrDamp = 1 - Math.exp(-4.5 * delta);
    smoothPointerX += (pointerX - smoothPointerX) * ptrDamp;
    smoothPointerY += (pointerY - smoothPointerY) * ptrDamp;
    stageUniforms.uParallax.value.set(smoothPointerX, smoothPointerY);

    if (options.reducedMotion) {
      // Wide balanced framing for reduced-motion users
      camera.position.set(0, 0.05, 9.6);
      camera.lookAt(0, 0, 0);
      stageUniforms.uZoomFactor.value = 0.5;
      return;
    }

    // Continuous 16-second cinematic 3D zoom-out video cycle:
    // Glides smoothly from intimate floral stage view (z = 7.1) out to full
    // panoramic outdoor twilight mandap reveal (z = 10.65)
    const cycleDuration = 16.0;
    const rawProgress = (elapsed % cycleDuration) / cycleDuration;
    // Smooth zoom-out across first 88% of loop, then soft hold & ease reset
    const activeZoomT = Math.min(rawProgress / 0.88, 1.0);
    // Ease out cubic for natural drone pull-back feel
    const easedZoomOut = 1.0 - Math.pow(1.0 - activeZoomT, 2.2);

    stageUniforms.uZoomFactor.value = rawProgress;

    const zNear = 6.9;
    const zFar = 9.5;
    const zoomZ = THREE.MathUtils.lerp(zNear, zFar, easedZoomOut);

    // Subtle organic 3D float + pointer parallax reveal across protruding pillars & recessed sofa
    const driftX = Math.sin(elapsed * 0.28) * 0.22;
    const driftY = Math.cos(elapsed * 0.22) * 0.10;

    const isDesktop = container.clientWidth >= 900;
    const baseOffsetX = isDesktop ? -0.35 : 0.0;

    camera.position.set(
      baseOffsetX + driftX + smoothPointerX * 0.35,
      0.04 + driftY + smoothPointerY * 0.18,
      zoomZ
    );
    camera.lookAt(baseOffsetX * 0.35 + smoothPointerX * 0.10, 0.02 + smoothPointerY * 0.06, 0);

    // Subtle 3D tilt of stage diorama matching parallax
    stageMesh.rotation.y = smoothPointerX * 0.035 + Math.sin(elapsed * 0.24) * 0.014;
    stageMesh.rotation.x = -smoothPointerY * 0.025;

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
