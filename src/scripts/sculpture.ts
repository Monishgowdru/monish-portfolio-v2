import * as THREE from 'three';

const TAU = Math.PI * 2;

function makeOrbit() {
  const segments = 240;
  const crossSection = [
    [-1, -.55], [-.94, -1], [.94, -1], [1, -.55],
    [1, .55], [.94, 1], [-.94, 1], [-1, .55],
  ];
  const geometry = new THREE.BufferGeometry();
  const positions: number[] = [];
  const indices: number[] = [];

  const center = (t: number) => {
    const radius = 1.36 + .115 * Math.cos(2 * t + .35);
    return new THREE.Vector3(radius * Math.cos(t), radius * Math.sin(t) * .88, .24 * Math.sin(2 * t));
  };

  for (let side = 0; side < crossSection.length; side++) {
    const offset = positions.length / 3;
    for (let i = 0; i <= segments; i++) {
      const t = i / segments * TAU;
      const point = center(t);
      const tangent = center(t + .001).sub(center(t - .001)).normalize();
      const radial = new THREE.Vector3(Math.cos(t), Math.sin(t), 0);
      radial.addScaledVector(tangent, -radial.dot(tangent)).normalize();
      const binormal = tangent.clone().cross(radial);
      const roll = .5 + .72 * Math.sin(2 * t + .4);
      const width = radial.clone().multiplyScalar(Math.cos(roll)).addScaledVector(binormal, Math.sin(roll));
      const depth = tangent.clone().cross(width);
      for (const [u, v] of [crossSection[side], crossSection[(side + 1) % crossSection.length]]) {
        const vertex = point.clone().addScaledVector(width, u * (.155 + .07 * Math.cos(2 * t)))
          .addScaledVector(depth, v * .043);
        positions.push(vertex.x, vertex.y, vertex.z);
      }
      if (i < segments) {
        const a = offset + 2 * i;
        indices.push(a, a + 2, a + 1, a + 1, a + 2, a + 3);
      }
    }
    geometry.addGroup(side * segments * 6, segments * 6, side === 1 || side === 5 ? 0 : 1);
  }

  geometry.setIndex(indices);
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.computeVertexNormals();
  // Join the lighting at the seam while leaving the bevel faces independently shaded.
  const normals = geometry.getAttribute('normal');
  const normal = new THREE.Vector3();
  const endNormal = new THREE.Vector3();
  for (let side = 0; side < crossSection.length; side++) {
    const start = side * (segments + 1) * 2;
    for (const edge of [0, 1]) {
      const first = start + edge;
      const last = first + segments * 2;
      normal.fromBufferAttribute(normals, first).add(endNormal.fromBufferAttribute(normals, last)).normalize();
      normals.setXYZ(first, normal.x, normal.y, normal.z);
      normals.setXYZ(last, normal.x, normal.y, normal.z);
    }
  }
  return geometry;
}

function studioMap() {
  const width = 128;
  const height = 64;
  const data = new Uint16Array(width * height * 4);
  const half = THREE.DataUtils.toHalfFloat;
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const u = x / width;
      const v = y / height;
      const warm = 4 * Math.exp(-((u - .31) ** 2 * 65 + (v - .28) ** 2 * 120));
      const cool = 2.5 * Math.exp(-((u - .74) ** 2 * 190 + (v - .50) ** 2 * 24));
      const stripe = 2 * Math.exp(-((u - .55) ** 2 * 1500 + (v - .69) ** 2 * 12));
      const i = (y * width + x) * 4;
      data[i] = half(.08 + warm + cool * .57 + stripe);
      data[i + 1] = half(.09 + warm * .74 + cool * .73 + stripe * .87);
      data[i + 2] = half(.11 + warm * .42 + cool + stripe * .71);
      data[i + 3] = half(1);
    }
  }
  const map = new THREE.DataTexture(data, width, height, THREE.RGBAFormat, THREE.HalfFloatType);
  map.mapping = THREE.EquirectangularReflectionMapping;
  map.needsUpdate = true;
  return map;
}

export function mountSculpture(stage: HTMLElement, motion: MediaQueryList) {
  const canvas = stage.querySelector('canvas');
  if (!canvas || motion.matches) return;
  const gl = canvas.getContext('webgl2', { alpha: true, antialias: true, powerPreference: 'low-power' });
  if (!gl) {
    stage.dataset.scenePolicy = 'webgl-unavailable';
    return;
  }
  const renderer = new THREE.WebGLRenderer({ canvas, context: gl, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.2;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(33, 1, .1, 30);
  camera.position.z = 7.1;
  const map = studioMap();
  const generator = new THREE.PMREMGenerator(renderer);
  const reflection = generator.fromEquirectangular(map);
  scene.environment = reflection.texture;
  scene.environmentIntensity = 1.25;
  generator.dispose();
  map.dispose();

  const body = new THREE.MeshStandardMaterial({ color: 0x8f816b, metalness: .94, roughness: .21, side: THREE.DoubleSide });
  const edge = new THREE.MeshStandardMaterial({ color: 0xe1b867, metalness: .91, roughness: .17, side: THREE.DoubleSide });
  const shape = makeOrbit();
  const sculpture = new THREE.Group();
  for (const [scale, tiltX, tiltY, tiltZ] of [
    [1, .62, -.45, .32], [.81, -1.05, .55, -.58], [.61, .36, 1.05, .76],
  ]) {
    const armature = new THREE.Mesh(shape, [body, edge]);
    armature.scale.setScalar(scale);
    armature.rotation.set(tiltX, tiltY, tiltZ);
    sculpture.add(armature);
  }
  const coreShape = new THREE.IcosahedronGeometry(.42, 0);
  const core = new THREE.MeshStandardMaterial({ color: 0xe5ba72, metalness: .95, roughness: .23, flatShading: true });
  const prism = new THREE.Mesh(coreShape, core);
  prism.scale.set(1, 1.34, 1);
  prism.rotation.set(.35, -.4, .35);
  sculpture.add(prism);
  scene.add(sculpture);

  const key = new THREE.DirectionalLight(0xffddb0, 3.2);
  key.position.set(2, 3, 4);
  scene.add(key);
  const rim = new THREE.PointLight(0xffd394, 26, 12);
  scene.add(rim);

  const dustGeometry = new THREE.BufferGeometry();
  const dust: number[] = [];
  for (let i = 0; i < 90; i++) {
    const a = i * 2.39996;
    const r = 1.4 + (i % 19) / 14;
    dust.push(Math.cos(a) * r, Math.sin(a) * r, Math.sin(i * 4.7) * 1.3);
  }
  dustGeometry.setAttribute('position', new THREE.Float32BufferAttribute(dust, 3));
  const dustMaterial = new THREE.PointsMaterial({ color: 0xd9b866, size: .013, transparent: true, opacity: .52, depthWrite: false });
  const particles = new THREE.Points(dustGeometry, dustMaterial);
  scene.add(particles);

  const pointer = new THREE.Vector2();
  let frame = 0;
  let active = true;
  let visible = true;
  let elapsed = 0;
  let previous = 0;
  const viewport = window.matchMedia('(min-width: 768px) and (pointer: fine)');
  let animateUntil = 0;
  let scroll = 0;
  const entrance = performance.now();

  function render(now: number) {
    frame = 0;
    if (!active) return;
    const seconds = previous ? Math.min((now - previous) / 1000, .05) : 1 / 60;
    elapsed += seconds;
    previous = now;
    const responsiveness = 1 - Math.exp(-seconds * 6);
    const opening = 1 - Math.min((now - entrance) / 2000, 1);
    sculpture.rotation.x += (.18 + pointer.y * .29 + scroll * .25 - sculpture.rotation.x) * responsiveness;
    sculpture.rotation.y += (-.40 + pointer.x * .47 + scroll * .46 - sculpture.rotation.y) * responsiveness;
    sculpture.rotation.z += (-.23 + opening ** 2 * .35 - sculpture.rotation.z) * responsiveness;
    prism.rotation.y = .35 + elapsed * .34;
    camera.position.x = opening ** 2 * 1.18 + pointer.x * .16;
    camera.position.y = opening ** 2 * .5 - scroll * .23;
    camera.position.z = 6.65 + opening ** 2 * 1.65 - scroll * .50;
    camera.lookAt(0, 0, 0);
    rim.position.set(2.5 + Math.sin(elapsed * 1.4) * 1.65 + pointer.x * 1.4, 1.4, 1.5 + Math.cos(elapsed) * 2.4);
    particles.rotation.z = elapsed * .027;
    renderer.render(scene, camera);
    if (stage.dataset.scene !== 'live') stage.dataset.scene = 'live';
    if (now < animateUntil) frame = requestAnimationFrame(render);
    else previous = 0;
  }

  function wake(duration = 650) {
    if (!active || !visible || document.hidden || motion.matches || !viewport.matches) return;
    animateUntil = Math.max(animateUntil, performance.now() + duration);
    if (!frame) frame = requestAnimationFrame(render);
  }

  function sync() {
    cancelAnimationFrame(frame);
    frame = 0;
    previous = 0;
    if (motion.matches || !viewport.matches) delete stage.dataset.scene;
    wake();
  }

  const resize = new ResizeObserver(() => {
    const { clientWidth, clientHeight } = stage;
    if (!active || !clientWidth || !clientHeight) return;
    camera.aspect = clientWidth / clientHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(clientWidth, clientHeight, false);
    wake();
  });
  resize.observe(stage);
  const intersection = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  });
  intersection.observe(stage);

  const events = new AbortController();
  const { signal } = events;
  stage.addEventListener('pointermove', (event) => {
    const bounds = stage.getBoundingClientRect();
    pointer.set((event.clientX - bounds.left) / bounds.width * 2 - 1, (event.clientY - bounds.top) / bounds.height * 2 - 1);
    wake();
  }, { signal });
  stage.addEventListener('pointerleave', () => { pointer.set(0, 0); wake(); }, { signal });
  window.addEventListener('scroll', () => {
    const hero = stage.closest('section');
    if (!hero) return;
    scroll = THREE.MathUtils.clamp(-hero.getBoundingClientRect().top / hero.clientHeight, 0, 1);
    wake(500);
  }, { passive: true, signal });
  document.addEventListener('visibilitychange', sync, { signal });
  motion.addEventListener('change', sync, { signal });
  viewport.addEventListener('change', sync, { signal });

  function dispose() {
    active = false;
    sync();
    delete stage.dataset.scene;
    events.abort();
    resize.disconnect();
    intersection.disconnect();
    shape.dispose();
    coreShape.dispose();
    core.dispose();
    body.dispose();
    edge.dispose();
    dustGeometry.dispose();
    dustMaterial.dispose();
    reflection.dispose();
    renderer.dispose();
  }

  canvas.addEventListener('webglcontextlost', () => {
    stage.dataset.scenePolicy = 'context-lost';
    dispose();
  }, { once: true, signal });
  window.addEventListener('pagehide', (event) => { if (!event.persisted) dispose(); }, { signal });
  sculpture.rotation.set(.40, -.72, .14);
  wake(2600);
}
