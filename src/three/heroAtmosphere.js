import * as THREE from 'three';

/**
 * Three.js Hero Environment — "THE ALWAYS-ON WORLD"
 *
 * Abstract emerald-and-charcoal spatial sculpture symbolizing uninterrupted
 * 24/7 connection. Uses vanilla Three.js directly with zero extra frameworks.
 *
 * Features:
 * - Central obsidian-emerald core sphere with Fresnel volumetric-inspired glow shell
 * - Three precision tilted orbital rings with slow-gliding signal nodes
 * - Floating ambient particle field with depth parallax
 * - Smooth damped pointer parallax (disabled on coarse touch / reduced motion)
 * - Automatic pause on hidden tab or scrolled-offscreen hero
 * - Strict DPR cap, WebGL availability check, context-loss handling, full disposal
 */

export const HERO_THREE_CONFIG = Object.freeze({
  maxPixelRatioDesktop: 2,
  maxPixelRatioMobile: 1.5,
  cameraFov: 40,
  fogColor: 0x070a08,
  fogDensity: 0.08,
  accentHex: 0x2fd48c,
  luminousHex: 0x66eeb3,
  emeraldHex: 0x0b4a3d,
  ivoryHex: 0xf4f1ea,
  parallaxDamping: 0.045,
});

export function isWebGLAvailable() {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return false;
  }
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') || canvas.getContext('webgl'))
    );
  } catch {
    return false;
  }
}

function prefersReducedMotion() {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Creates a soft radial sprite texture on an offscreen canvas for smooth,
 * crisp circular ambient particles without square edges or external assets.
 */
function createParticleTexture() {
  const size = 64;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  const grad = ctx.createRadialGradient(
    size / 2,
    size / 2,
    0,
    size / 2,
    size / 2,
    size / 2
  );
  grad.addColorStop(0, 'rgba(244, 241, 234, 1)');
  grad.addColorStop(0.28, 'rgba(102, 238, 179, 0.8)');
  grad.addColorStop(0.65, 'rgba(47, 212, 140, 0.18)');
  grad.addColorStop(1, 'rgba(7, 10, 8, 0)');

  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

/**
 * Builds the Fresnel rim-glow shader material for the central volumetric aura.
 */
function createFresnelHaloMaterial(colorHex, intensity, power) {
  return new THREE.ShaderMaterial({
    uniforms: {
      uColor: { value: new THREE.Color(colorHex) },
      uIntensity: { value: intensity },
      uPower: { value: power },
      uTime: { value: 0 },
    },
    vertexShader: `
      varying vec3 vNormal;
      varying vec3 vViewPosition;
      void main() {
        vNormal = normalize(normalMatrix * normal);
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        vViewPosition = -mvPosition.xyz;
        gl_Position = projectionMatrix * mvPosition;
      }
    `,
    fragmentShader: `
      uniform vec3 uColor;
      uniform float uIntensity;
      uniform float uPower;
      uniform float uTime;
      varying vec3 vNormal;
      varying vec3 vViewPosition;
      void main() {
        vec3 viewDir = normalize(vViewPosition);
        float fresnel = pow(1.0 - abs(dot(vNormal, viewDir)), uPower);
        float breath = 0.88 + 0.12 * sin(uTime * 0.9);
        float alpha = clamp(fresnel * uIntensity * breath, 0.0, 1.0);
        gl_FragColor = vec4(uColor, alpha);
      }
    `,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    side: THREE.FrontSide,
  });
}

/**
 * Soft glowing core disc shader evoking the quiet emerald horizon pulse
 * from storyboard Frame 03 and Frame 08.
 */
function createCoreHorizonMaterial() {
  return new THREE.ShaderMaterial({
    uniforms: {
      uColorInner: { value: new THREE.Color(0x66eeb3) },
      uColorOuter: { value: new THREE.Color(0x0b4a3d) },
      uTime: { value: 0 },
    },
    vertexShader: `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform vec3 uColorInner;
      uniform vec3 uColorOuter;
      uniform float uTime;
      varying vec2 vUv;
      void main() {
        vec2 p = vUv * 2.0 - 1.0;
        float dist = length(p);
        float pulse = 0.92 + 0.08 * sin(uTime * 0.75);
        float glow = exp(-dist * dist * 3.8) * pulse;
        float ring = exp(-pow((dist - 0.56) * 14.0, 2.0)) * 0.3;
        vec3 col = mix(uColorOuter, uColorInner, glow);
        float alpha = clamp((glow * 0.42 + ring) * smoothstep(1.0, 0.65, dist), 0.0, 0.75);
        gl_FragColor = vec4(col, alpha);
      }
    `,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
}

export function createHeroAtmosphereController(container, { onContextLost } = {}) {
  let renderer = null;
  let scene = null;
  let camera = null;
  let rafId = null;
  let intersectionObserver = null;
  let resizeObserver = null;
  let disposed = false;
  let isPageVisible = true;
  let isHeroVisible = true;
  let isMounted = false;
  let startTime = 0;

  const disposables = [];
  const orbitNodes = [];
  let worldGroup = null;
  let innerCore = null;
  let haloMaterial = null;
  let outerAuraMaterial = null;
  let horizonMaterial = null;
  let particlePoints = null;
  let particleBasePositions = null;

  const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
  const reducedMotion = prefersReducedMotion();
  const isSmallScreen = () =>
    typeof window !== 'undefined' && window.innerWidth < 768;

  function trackDisposable(item) {
    if (item && typeof item.dispose === 'function') {
      disposables.push(item);
    }
    return item;
  }

  function updateLayoutSize() {
    if (!container || !renderer || !camera) return;
    const width = Math.max(container.clientWidth, 1);
    const height = Math.max(container.clientHeight, 1);
    const dprCap = isSmallScreen()
      ? HERO_THREE_CONFIG.maxPixelRatioMobile
      : HERO_THREE_CONFIG.maxPixelRatioDesktop;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, dprCap));
    renderer.setSize(width, height, false);
    camera.aspect = width / height;

    // Frame the sculpture gracefully to the right on desktop so left typography
    // retains crisp breathing room; center gently behind text on narrow viewports.
    if (worldGroup) {
      if (width >= 960) {
        worldGroup.position.set(1.55, 0.02, 0);
        worldGroup.scale.setScalar(1.0);
      } else if (width >= 680) {
        worldGroup.position.set(0.75, -0.05, 0);
        worldGroup.scale.setScalar(0.84);
      } else {
        worldGroup.position.set(0, -0.18, -0.35);
        worldGroup.scale.setScalar(0.72);
      }
    }

    camera.updateProjectionMatrix();
  }

  function onPointerMove(event) {
    if (reducedMotion || isSmallScreen()) return;
    const w = window.innerWidth || 1;
    const h = window.innerHeight || 1;
    pointer.targetX = (event.clientX / w) * 2 - 1;
    pointer.targetY = -((event.clientY / h) * 2 - 1);
  }

  function onPointerLeave() {
    pointer.targetX = 0;
    pointer.targetY = 0;
  }

  function handleVisibilityChange() {
    isPageVisible = document.visibilityState !== 'hidden';
    if (isPageVisible && isHeroVisible && !reducedMotion && isMounted && !disposed) {
      startLoop();
    } else if (!isPageVisible) {
      stopLoop();
    }
  }

  function handleContextLost(event) {
    event.preventDefault();
    stopLoop();
    onContextLost?.();
  }

  function renderFrame(elapsedSeconds) {
    if (!renderer || !scene || !camera || disposed) return;

    // Smooth pointer parallax damping
    const damp = reducedMotion ? 0 : HERO_THREE_CONFIG.parallaxDamping;
    pointer.x += (pointer.targetX - pointer.x) * damp;
    pointer.y += (pointer.targetY - pointer.y) * damp;

    if (worldGroup) {
      const targetRotY = pointer.x * 0.24 + elapsedSeconds * 0.04;
      const targetRotX = -pointer.y * 0.14 + Math.sin(elapsedSeconds * 0.22) * 0.04;
      worldGroup.rotation.y += (targetRotY - worldGroup.rotation.y) * 0.06;
      worldGroup.rotation.x += (targetRotX - worldGroup.rotation.x) * 0.06;
    }

    if (innerCore) {
      innerCore.rotation.y = elapsedSeconds * 0.12;
      innerCore.rotation.z = elapsedSeconds * 0.05;
    }

    // Update orbital nodes smoothly along each tilted ring plane
    for (let i = 0; i < orbitNodes.length; i += 1) {
      const entry = orbitNodes[i];
      const angle = entry.phase + elapsedSeconds * entry.speed;
      entry.mesh.position.set(
        Math.cos(angle) * entry.radius,
        Math.sin(angle) * entry.radius,
        0
      );
      entry.ring.rotation.z = elapsedSeconds * entry.ringSpin;
    }

    if (haloMaterial) haloMaterial.uniforms.uTime.value = elapsedSeconds;
    if (outerAuraMaterial) outerAuraMaterial.uniforms.uTime.value = elapsedSeconds;
    if (horizonMaterial) horizonMaterial.uniforms.uTime.value = elapsedSeconds;

    // Gentle ambient drift for particles
    if (particlePoints && particleBasePositions && !reducedMotion) {
      particlePoints.rotation.y = elapsedSeconds * 0.018 + pointer.x * 0.08;
      particlePoints.rotation.x = pointer.y * 0.04;
    }

    renderer.render(scene, camera);
  }

  function tick(now) {
    if (disposed || !isPageVisible || !isHeroVisible || reducedMotion) {
      rafId = null;
      return;
    }
    const elapsed = (now - startTime) * 0.001;
    renderFrame(elapsed);
    rafId = window.requestAnimationFrame(tick);
  }

  function startLoop() {
    if (rafId !== null || disposed || reducedMotion || !isPageVisible || !isHeroVisible) {
      return;
    }
    if (!startTime) startTime = performance.now();
    rafId = window.requestAnimationFrame(tick);
  }

  function stopLoop() {
    if (rafId !== null) {
      window.cancelAnimationFrame(rafId);
      rafId = null;
    }
  }

  function mount() {
    if (!container || disposed || isMounted || !isWebGLAvailable()) {
      return false;
    }

    try {
      scene = new THREE.Scene();
      scene.fog = new THREE.FogExp2(
        HERO_THREE_CONFIG.fogColor,
        HERO_THREE_CONFIG.fogDensity
      );

      const width = Math.max(container.clientWidth, 1);
      const height = Math.max(container.clientHeight, 1);
      camera = new THREE.PerspectiveCamera(
        HERO_THREE_CONFIG.cameraFov,
        width / height,
        0.1,
        40
      );
      camera.position.set(0, 0, 6.2);

      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
      renderer.setClearColor(0x000000, 0);
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.08;
      renderer.domElement.className = 'hero-three-canvas';
      renderer.domElement.setAttribute('aria-hidden', 'true');
      renderer.domElement.addEventListener('webglcontextlost', handleContextLost);
      container.appendChild(renderer.domElement);

      // Lighting — warm ivory key + deep emerald rim + restrained ambient fill
      const ambient = new THREE.AmbientLight(0x16382b, 0.9);
      const keyLight = new THREE.DirectionalLight(0xf4f1ea, 1.85);
      keyLight.position.set(4.5, 4.2, 5.0);
      const emeraldRim = new THREE.PointLight(HERO_THREE_CONFIG.accentHex, 6.5, 16, 1.6);
      emeraldRim.position.set(-2.6, 1.2, 2.8);
      const deepFill = new THREE.PointLight(0x0f4f38, 4.5, 14, 1.5);
      deepFill.position.set(3.2, -2.5, 2.2);
      scene.add(ambient, keyLight, emeraldRim, deepFill);

      // Main sculptural assembly
      worldGroup = new THREE.Group();
      scene.add(worldGroup);

      // 1. Soft radial backdrop aura disc
      const horizonGeo = trackDisposable(new THREE.PlaneGeometry(5.6, 5.6));
      horizonMaterial = trackDisposable(createCoreHorizonMaterial());
      const horizonPlane = new THREE.Mesh(horizonGeo, horizonMaterial);
      horizonPlane.position.set(0, 0, -0.6);
      worldGroup.add(horizonPlane);

      // 2. Central obsidian-emerald reflective core
      const coreGeo = trackDisposable(new THREE.SphereGeometry(0.92, 64, 64));
      const coreMat = trackDisposable(
        new THREE.MeshPhysicalMaterial({
          color: 0x071812,
          emissive: 0x083427,
          emissiveIntensity: 0.72,
          roughness: 0.16,
          metalness: 0.72,
          clearcoat: 1.0,
          clearcoatRoughness: 0.12,
          reflectivity: 0.95,
        })
      );
      innerCore = new THREE.Mesh(coreGeo, coreMat);
      worldGroup.add(innerCore);

      // Subtle latitude wireframe meridian echoing a 24/7 globe
      const meridianGeo = trackDisposable(new THREE.IcosahedronGeometry(0.945, 2));
      const meridianMat = trackDisposable(
        new THREE.MeshBasicMaterial({
          color: HERO_THREE_CONFIG.accentHex,
          wireframe: true,
          transparent: true,
          opacity: 0.09,
        })
      );
      const meridianMesh = new THREE.Mesh(meridianGeo, meridianMat);
      innerCore.add(meridianMesh);

      // 3. Inner & outer Fresnel volumetric-inspired emerald glow shells
      const haloGeo = trackDisposable(new THREE.SphereGeometry(0.99, 48, 48));
      haloMaterial = trackDisposable(
        createFresnelHaloMaterial(HERO_THREE_CONFIG.luminousHex, 0.85, 2.8)
      );
      worldGroup.add(new THREE.Mesh(haloGeo, haloMaterial));

      const outerAuraGeo = trackDisposable(new THREE.SphereGeometry(1.36, 48, 48));
      outerAuraMaterial = trackDisposable(
        createFresnelHaloMaterial(HERO_THREE_CONFIG.accentHex, 0.24, 3.6)
      );
      worldGroup.add(new THREE.Mesh(outerAuraGeo, outerAuraMaterial));

      // 4. Delicate tilted orbital rings + gliding signal nodes
      const ringSpecs = [
        {
          radius: 1.62,
          tube: 0.008,
          tiltX: Math.PI * 0.38,
          tiltY: Math.PI * 0.16,
          color: 0x2fd48c,
          opacity: 0.52,
          speed: 0.24,
          ringSpin: 0.03,
          phase: 0.4,
          nodeSize: 0.044,
          nodeColor: 0x66eeb3,
        },
        {
          radius: 2.08,
          tube: 0.006,
          tiltX: -Math.PI * 0.3,
          tiltY: Math.PI * 0.42,
          color: 0xf4f1ea,
          opacity: 0.26,
          speed: -0.17,
          ringSpin: -0.02,
          phase: 2.1,
          nodeSize: 0.034,
          nodeColor: 0xf4f1ea,
        },
        {
          radius: 2.48,
          tube: 0.005,
          tiltX: Math.PI * 0.14,
          tiltY: -Math.PI * 0.28,
          color: 0x176b54,
          opacity: 0.38,
          speed: 0.11,
          ringSpin: 0.014,
          phase: 4.4,
          nodeSize: 0.03,
          nodeColor: 0x2fd48c,
        },
      ];

      ringSpecs.forEach((spec) => {
        const pivot = new THREE.Group();
        pivot.rotation.set(spec.tiltX, spec.tiltY, 0);

        const torusGeo = trackDisposable(
          new THREE.TorusGeometry(spec.radius, spec.tube, 12, 128)
        );
        const torusMat = trackDisposable(
          new THREE.MeshBasicMaterial({
            color: spec.color,
            transparent: true,
            opacity: spec.opacity,
          })
        );
        const ringMesh = new THREE.Mesh(torusGeo, torusMat);
        pivot.add(ringMesh);

        const nodeGeo = trackDisposable(
          new THREE.SphereGeometry(spec.nodeSize, 16, 16)
        );
        const nodeMat = trackDisposable(
          new THREE.MeshBasicMaterial({
            color: spec.nodeColor,
          })
        );
        const nodeMesh = new THREE.Mesh(nodeGeo, nodeMat);
        pivot.add(nodeMesh);

        // Soft additive glow sprite around each traveling node
        const nodeGlowGeo = trackDisposable(
          new THREE.SphereGeometry(spec.nodeSize * 2.8, 12, 12)
        );
        const nodeGlowMat = trackDisposable(
          new THREE.MeshBasicMaterial({
            color: spec.nodeColor,
            transparent: true,
            opacity: 0.22,
            blending: THREE.AdditiveBlending,
            depthWrite: false,
          })
        );
        nodeMesh.add(new THREE.Mesh(nodeGlowGeo, nodeGlowMat));

        orbitNodes.push({
          ring: ringMesh,
          mesh: nodeMesh,
          radius: spec.radius,
          speed: spec.speed,
          ringSpin: spec.ringSpin,
          phase: spec.phase,
        });

        worldGroup.add(pivot);
      });

      // 5. Floating ambient particles
      const particleCount = isSmallScreen() ? 85 : 175;
      const positions = new Float32Array(particleCount * 3);
      for (let i = 0; i < particleCount; i += 1) {
        const r = 2.1 + Math.random() * 4.4;
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(2 * Math.random() - 1);
        positions[i * 3] = r * Math.sin(phi) * Math.cos(theta) * 1.15;
        positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.85;
        positions[i * 3 + 2] = r * Math.cos(phi) * 0.7 - 0.8;
      }
      particleBasePositions = positions;

      const particleGeo = trackDisposable(new THREE.BufferGeometry());
      particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));

      const particleTexture = trackDisposable(createParticleTexture());
      const particleMat = trackDisposable(
        new THREE.PointsMaterial({
          size: isSmallScreen() ? 0.08 : 0.095,
          map: particleTexture,
          transparent: true,
          opacity: 0.62,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
          color: 0xffffff,
        })
      );

      particlePoints = new THREE.Points(particleGeo, particleMat);
      scene.add(particlePoints);

      // Apply responsive sizing & initial render
      updateLayoutSize();
      startTime = performance.now();
      renderFrame(0);

      // Observe container resizes & hero viewport visibility
      if (typeof ResizeObserver !== 'undefined') {
        resizeObserver = new ResizeObserver(() => {
          updateLayoutSize();
          if (reducedMotion) renderFrame(0);
        });
        resizeObserver.observe(container);
      } else {
        window.addEventListener('resize', updateLayoutSize, { passive: true });
      }

      if (typeof IntersectionObserver !== 'undefined') {
        intersectionObserver = new IntersectionObserver(
          (entries) => {
            const visible = entries.some((entry) => entry.isIntersecting);
            isHeroVisible = visible;
            if (visible && isPageVisible && !reducedMotion) {
              startLoop();
            } else if (!visible) {
              stopLoop();
            }
          },
          { threshold: 0.02 }
        );
        intersectionObserver.observe(container);
      }

      window.addEventListener('pointermove', onPointerMove, { passive: true });
      window.addEventListener('pointerleave', onPointerLeave, { passive: true });
      document.addEventListener('visibilitychange', handleVisibilityChange);

      isMounted = true;
      if (!reducedMotion) {
        startLoop();
      }
      return true;
    } catch {
      dispose();
      return false;
    }
  }

  function dispose() {
    disposed = true;
    isMounted = false;
    stopLoop();

    window.removeEventListener('pointermove', onPointerMove);
    window.removeEventListener('pointerleave', onPointerLeave);
    window.removeEventListener('resize', updateLayoutSize);
    document.removeEventListener('visibilitychange', handleVisibilityChange);

    if (resizeObserver) {
      resizeObserver.disconnect();
      resizeObserver = null;
    }
    if (intersectionObserver) {
      intersectionObserver.disconnect();
      intersectionObserver = null;
    }

    disposables.forEach((item) => {
      try {
        item.dispose();
      } catch {
        // Ignore already-disposed resources
      }
    });
    disposables.length = 0;

    if (renderer) {
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
      renderer = null;
    }

    scene = null;
    camera = null;
    worldGroup = null;
    innerCore = null;
    particlePoints = null;
    particleBasePositions = null;
    orbitNodes.length = 0;
  }

  return {
    supported: Boolean(container) && isWebGLAvailable(),
    mount,
    dispose,
  };
}
