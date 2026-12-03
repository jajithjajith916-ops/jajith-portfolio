import * as THREE from "three";

const canvas = document.querySelector("#particle-background");
if (!canvas) throw new Error("The particle background canvas is missing.");

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const isCoarsePointer = window.matchMedia("(pointer: coarse)").matches;
const palette = ["#8B5CF6", "#22D3EE", "#A78BFA", "#67E8F9"];
const colorPool = palette.map((color) => new THREE.Color(color));
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(62, 1, 0.1, 260);
camera.position.set(0, 0, 0);

let renderer;
try {
  renderer = new THREE.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: false,
    powerPreference: "low-power"
  });
} catch (error) {
  console.warn("WebGL is unavailable; the portfolio will use its CSS background.", error);
  canvas.hidden = true;
}

if (renderer) {
  renderer.setClearColor(0x080b18, 0);
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const uniforms = {
    uTime: { value: 0 },
    uPixelRatio: { value: 1 },
    uZoom: { value: 0 },
    uPointer: { value: new THREE.Vector2() }
  };

  const vertexShader = /* glsl */ `
    attribute float aSize;
    attribute float aPhase;
    attribute float aDepth;
    uniform float uTime;
    uniform float uPixelRatio;
    uniform float uZoom;
    uniform vec2 uPointer;
    varying vec3 vColor;
    varying float vAlpha;
    varying float vDepth;

    void main() {
      vec3 p = position;
      float nearParallax = 0.35 + aDepth * 2.55;
      float drift = uTime * (0.10 + aDepth * 0.26) + aPhase;
      p.x += uPointer.x * nearParallax * 2.5 + sin(drift) * (0.08 + aDepth * 0.20);
      p.y += uPointer.y * nearParallax * 1.7 + cos(drift * 0.72) * (0.06 + aDepth * 0.16);
      p.xy *= 1.0 + uZoom * (0.12 + aDepth * 0.10);

      vec4 viewPosition = modelViewMatrix * vec4(p, 1.0);
      float cameraDepth = max(8.0, -viewPosition.z);
      gl_Position = projectionMatrix * viewPosition;
      gl_PointSize = clamp(aSize * (150.0 / cameraDepth) * uPixelRatio, 1.0, 84.0);

      float twinkle = 0.70 + 0.30 * sin(uTime * (0.55 + aDepth * 0.6) + aPhase * 2.4);
      vColor = color;
      vAlpha = twinkle * mix(0.42, 0.94, aDepth);
      vDepth = aDepth;
    }
  `;

  const fragmentShader = /* glsl */ `
    varying vec3 vColor;
    varying float vAlpha;
    varying float vDepth;

    void main() {
      float radius = length(gl_PointCoord - vec2(0.5)) * 2.0;
      if (radius > 1.0) discard;

      float softness = mix(3.8, 7.2, vDepth);
      float halo = exp(-radius * radius * softness);
      float innerGlow = exp(-radius * radius * 34.0);
      float brightCore = exp(-radius * radius * 150.0);
      float alpha = (halo * 0.28 + innerGlow * 0.36 + brightCore * 0.52) * vAlpha;
      vec3 glow = vColor * (halo * 0.85 + innerGlow * 1.35 + brightCore * 1.8);
      gl_FragColor = vec4(glow, alpha);
      #include <colorspace_fragment>
    }
  `;

  const makeParticleField = (count, kind) => {
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const sizes = new Float32Array(count);
    const phases = new Float32Array(count);
    const depths = new Float32Array(count);
    const aspect = Math.max(0.55, window.innerWidth / Math.max(1, window.innerHeight));
    const halfFov = THREE.MathUtils.degToRad(camera.fov / 2);

    for (let index = 0; index < count; index += 1) {
      const distance = 34 + Math.random() * 86;
      const visibleHeight = 2 * Math.tan(halfFov) * distance;
      const visibleWidth = visibleHeight * aspect;
      const offset = index * 3;
      positions[offset] = (Math.random() - 0.5) * visibleWidth * 1.55;
      positions[offset + 1] = (Math.random() - 0.5) * visibleHeight * 1.55;
      positions[offset + 2] = -distance;

      let tint = colorPool[Math.floor(Math.random() * colorPool.length)].clone();
      if (Math.random() < 0.34) {
        const secondTint = colorPool[Math.floor(Math.random() * colorPool.length)];
        tint.lerp(secondTint, 0.18 + Math.random() * 0.32);
      }
      colors[offset] = tint.r;
      colors[offset + 1] = tint.g;
      colors[offset + 2] = tint.b;

      const near = 1 - (distance - 34) / 86;
      depths[index] = THREE.MathUtils.clamp(near, 0, 1);
      phases[index] = Math.random() * Math.PI * 2;

      if (kind === "stars") {
        sizes[index] = 0.28 + Math.random() * 0.62;
      } else if (Math.random() > 0.91) {
        // A few larger foreground orbs create the soft, cinematic glow.
        sizes[index] = 13.0 + Math.random() * 7.0;
      } else {
        // Keep most orbs clearly visible while the separate star field stays fine-grained.
        sizes[index] = 5.0 + Math.random() * 4.0;
      }
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    geometry.setAttribute("aSize", new THREE.BufferAttribute(sizes, 1));
    geometry.setAttribute("aPhase", new THREE.BufferAttribute(phases, 1));
    geometry.setAttribute("aDepth", new THREE.BufferAttribute(depths, 1));

    const material = new THREE.ShaderMaterial({
      uniforms,
      vertexShader,
      fragmentShader,
      transparent: true,
      depthTest: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      vertexColors: true,
      toneMapped: false
    });

    return new THREE.Points(geometry, material);
  };

  const starField = makeParticleField(isCoarsePointer ? 560 : 1120, "stars");
  const orbField = makeParticleField(isCoarsePointer ? 76 : 142, "orbs");
  scene.add(starField, orbField);

  let width = 0;
  let height = 0;
  let targetPointerX = 0;
  let targetPointerY = 0;
  let currentPointerX = 0;
  let currentPointerY = 0;
  let targetZoom = 0;
  let currentZoom = 0;
  let frameId = 0;
  let previousFrameTime = 0;
  const animationStart = performance.now();

  const resize = () => {
    width = Math.max(1, window.innerWidth);
    height = Math.max(1, window.innerHeight);
    const pixelRatio = Math.min(window.devicePixelRatio || 1, isCoarsePointer ? 1.25 : 1.65);
    renderer.setPixelRatio(pixelRatio);
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    uniforms.uPixelRatio.value = pixelRatio;
    scheduleRender();
  };

  const updateScrollZoom = () => {
    const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
    const fraction = scrollableHeight > 0
      ? THREE.MathUtils.clamp(window.scrollY / scrollableHeight, 0, 1)
      : 0;
    targetZoom = prefersReducedMotion ? 0 : fraction;
    scheduleRender();
  };

  const scheduleRender = () => {
    if (!frameId && !document.hidden) frameId = window.requestAnimationFrame(renderFrame);
  };

  const renderFrame = (time) => {
    frameId = 0;
    const delta = previousFrameTime ? Math.min(0.05, (time - previousFrameTime) / 1000) : 0;
    previousFrameTime = time;

    const smoothing = prefersReducedMotion ? 1 : 1 - Math.exp(-delta * 7.5);
    currentPointerX = THREE.MathUtils.lerp(currentPointerX, targetPointerX, smoothing);
    currentPointerY = THREE.MathUtils.lerp(currentPointerY, targetPointerY, smoothing);
    currentZoom = THREE.MathUtils.lerp(currentZoom, targetZoom, smoothing);

    if (!prefersReducedMotion) {
      uniforms.uTime.value = (time - animationStart) / 1000;
      starField.rotation.z = Math.sin(uniforms.uTime.value * 0.025) * 0.012;
      orbField.rotation.z = -Math.sin(uniforms.uTime.value * 0.018) * 0.018;
    }

    uniforms.uPointer.value.set(currentPointerX, currentPointerY);
    uniforms.uZoom.value = currentZoom;
    camera.position.z = currentZoom * (isCoarsePointer ? 11 : 15);
    renderer.render(scene, camera);

    if (!prefersReducedMotion ||
      Math.abs(currentZoom - targetZoom) > 0.001 ||
      Math.abs(currentPointerX - targetPointerX) > 0.001 ||
      Math.abs(currentPointerY - targetPointerY) > 0.001) {
      scheduleRender();
    }
  };

  const updatePointer = (event) => {
    targetPointerX = (event.clientX / Math.max(1, width)) * 2 - 1;
    targetPointerY = 1 - (event.clientY / Math.max(1, height)) * 2;
    scheduleRender();
  };

  canvas.addEventListener("webglcontextlost", (event) => {
    event.preventDefault();
    if (frameId) window.cancelAnimationFrame(frameId);
    frameId = 0;
  }, false);
  window.addEventListener("resize", resize, { passive: true });
  window.addEventListener("scroll", updateScrollZoom, { passive: true });
  window.addEventListener("pointermove", updatePointer, { passive: true });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      if (frameId) window.cancelAnimationFrame(frameId);
      frameId = 0;
    } else {
      previousFrameTime = 0;
      scheduleRender();
    }
  });

  resize();
  updateScrollZoom();
  scheduleRender();
}
