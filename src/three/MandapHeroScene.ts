import * as THREE from 'three';

export type HeroLightingMood = 'wedding' | 'sangeet' | 'lotus';

export interface MandapSceneController {
  setMood: (mood: HeroLightingMood) => void;
  setPointer: (nx: number, ny: number) => void;
  dispose: () => void;
  isSoftwareRenderer: boolean;
}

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
    grad.addColorStop(0, 'rgba(255, 241, 242, 1)');
    grad.addColorStop(0.35, 'rgba(251, 113, 133, 0.62)');
    grad.addColorStop(0.75, 'rgba(225, 29, 72, 0.2)');
    grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 64, 64);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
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
    alpha: true,
  });
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.NoToneMapping;
  renderer.setClearColor(0x000000, 0);
  renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
  renderer.setSize(width, height);
  renderer.domElement.style.display = 'block';
  renderer.domElement.style.width = '100%';
  renderer.domElement.style.height = '100%';

  container.innerHTML = '';
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();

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

  options.onReady?.();

  // =========================================================================
  // FLOATING 3D BOKEH LIGHT MOTES IN FRONT OF THE CRISP MANDAP STAGE
  // =========================================================================
  const bokehTex = createBokehSpriteTexture();
  textures.push(bokehTex);

  const particleCount = 56;
  const particlePositions = new Float32Array(particleCount * 3);
  const particleColors = new Float32Array(particleCount * 3);
  const particleBaseZ = new Float32Array(particleCount);
  const particlePalette = [0xfb7185, 0xf43f5e, 0xec4899, 0xdc2626, 0xffe4e6];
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
      color: 0xf43f5e,
      transparent: true,
      opacity: 0.34,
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
    const ptrDamp = 1 - Math.exp(-4.5 * delta);
    smoothPointerX += (pointerX - smoothPointerX) * ptrDamp;
    smoothPointerY += (pointerY - smoothPointerY) * ptrDamp;

    if (options.reducedMotion) {
      camera.position.set(0, 0, 8.8);
      camera.lookAt(0, 0, 0);
      return;
    }

    const driftX = Math.sin(elapsed * 0.28) * 0.14;
    const driftY = Math.cos(elapsed * 0.22) * 0.07;

    camera.position.set(
      driftX + smoothPointerX * 0.28,
      driftY + smoothPointerY * 0.16,
      8.8
    );
    camera.lookAt(smoothPointerX * 0.08, smoothPointerY * 0.05, 0);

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
    renderer.render(scene, camera);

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
