import {
  ACESFilmicToneMapping,
  AdditiveBlending,
  BackSide,
  BoxGeometry,
  BufferAttribute,
  BufferGeometry,
  CircleGeometry,
  Color,
  DoubleSide,
  ExtrudeGeometry,
  Fog,
  Group,
  InstancedMesh,
  MathUtils,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  Object3D,
  PerspectiveCamera,
  PlaneGeometry,
  PMREMGenerator,
  PointLight,
  Points,
  Scene,
  ShaderMaterial,
  ShapePath,
  SphereGeometry,
  SRGBColorSpace,
  TorusGeometry,
  WebGLRenderer,
  type Texture,
} from "three";
import { SVGLoader } from "three/examples/jsm/loaders/SVGLoader.js";
import { glyphs, type GlyphChar } from "./glyphs";

/**
 * The 3D hero artwork: a gold 华 set in front of a cinnabar moon, inside slowly
 * turning armillary rings, with smaller characters and gold dust drifting around it,
 * and a shooting star crossing the sky behind it every few seconds.
 * Plain three.js, no assets to download: reflections come from a studio built in code.
 */

const GOLD = "#ffcf7d";
const BACKDROP = "#0a0807";

/** Font outline (SVG path, y down, 1000 units per em) → bevelled solid, centred, 1 unit tall per em. */
function glyphGeometry(char: GlyphChar, depth: number, bevel: number) {
  const path = new ShapePath();
  let x = 0;
  let y = 0;
  for (const [, cmd, args] of glyphs[char].d.matchAll(/([MLHVQZ])([^MLHVQZ]*)/g)) {
    const n = (args.match(/-?\d+(?:\.\d+)?/g) ?? []).map(Number);
    // y is flipped so that up is positive
    if (cmd === "M") path.moveTo((x = n[0]), -(y = n[1]));
    else if (cmd === "L") path.lineTo((x = n[0]), -(y = n[1]));
    else if (cmd === "H") path.lineTo((x = n[0]), -y);
    else if (cmd === "V") path.lineTo(x, -(y = n[0]));
    else if (cmd === "Q") path.quadraticCurveTo(n[0], -n[1], (x = n[2]), -(y = n[3]));
    else path.currentPath?.closePath();
  }
  // createShapes works out which contours are holes (the counters of 语, 道 …)
  (path as ShapePath & { userData: unknown }).userData = { style: { fillRule: "nonzero" } };
  const geometry = new ExtrudeGeometry(SVGLoader.createShapes(path), {
    depth: depth * 1000,
    curveSegments: 10,
    bevelEnabled: true,
    bevelThickness: bevel * 1000,
    bevelSize: bevel * 800,
    bevelOffset: -bevel * 500,
    bevelSegments: 6,
  });
  geometry.center();
  geometry.scale(0.001, 0.001, 0.001);
  return geometry;
}

/** A photo studio made of glowing panels, baked into a reflection map for the metal. */
function studioEnvironment(renderer: WebGLRenderer): Texture {
  const studio = new Scene();
  const disposables: { dispose(): void }[] = [];
  const add = (mesh: Mesh) => {
    disposables.push(mesh.geometry, mesh.material as MeshBasicMaterial);
    studio.add(mesh);
  };
  // The room is dim amber rather than black, so no part of the metal ever goes dead.
  add(new Mesh(new BoxGeometry(24, 24, 24), new MeshBasicMaterial({ color: "#3a2410", side: BackSide })));
  const panel = (w: number, h: number, color: string, power: number, x: number, y: number, z: number) => {
    const mesh = new Mesh(
      new PlaneGeometry(w, h),
      new MeshBasicMaterial({ color: new Color(color).multiplyScalar(power), side: DoubleSide }),
    );
    mesh.position.set(x, y, z);
    mesh.lookAt(0, 0, 0);
    add(mesh);
  };
  panel(10, 4, "#fff0d2", 14, 0, 10, 3); // soft box overhead
  panel(14, 8, "#ffd9a0", 3.4, 0, 3.5, 10.5); // broad fill from the camera side: lights the faces
  panel(14, 4, "#c9873c", 1.2, 0, -4, 10.5); // its darker lower half, so the faces get a gradient
  panel(8, 10, "#ffcf8f", 2.6, -11, 1, 2); // large soft box, left: lights the side walls
  panel(8, 10, "#ffcf8f", 2.2, 11, 1, 2); // and right
  panel(1.2, 12, "#fff6e6", 16, -9, 1, 5); // crisp strip, left: the streak along polished edges
  panel(0.8, 12, "#fff8ee", 12, 9, 2, -2); // thin strip, right
  panel(8, 3, "#ff4a30", 3.2, 0, -10, 2); // cinnabar bounce from below
  panel(5, 5, "#ffb060", 3, -5, 4, -10); // back kicker

  const pmrem = new PMREMGenerator(renderer);
  const texture = pmrem.fromScene(studio, 0.03).texture;
  pmrem.dispose();
  disposables.forEach((d) => d.dispose());
  return texture;
}

export function createHeroScene(canvas: HTMLCanvasElement, onReady: () => void): () => void {
  const host = canvas.parentElement!;
  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;

  const scene = new Scene();
  scene.fog = new Fog(BACKDROP, 9.5, 17);
  scene.environment = studioEnvironment(renderer);
  const camera = new PerspectiveCamera(35, 1, 0.1, 60);
  camera.position.set(0, 0, 11);

  const owned: { dispose(): void }[] = [scene.environment];
  const own = <T extends { dispose(): void }>(thing: T) => (owned.push(thing), thing);

  // Satin faces, mirror-polished bevels: the edges catch the light as the piece turns.
  const satinGold = own(new MeshStandardMaterial({ color: GOLD, metalness: 1, roughness: 0.34 }));
  const polishedGold = own(new MeshStandardMaterial({ color: GOLD, metalness: 1, roughness: 0.16 }));

  /** Everything hangs off the rig; `spin` is the part that follows the pointer. */
  const rig = new Group();
  const spin = new Group();
  rig.add(spin);
  scene.add(rig);

  // Cinnabar moon: a soft glowing disc that always faces the viewer.
  const moon = new Mesh(
    own(new CircleGeometry(2.05, 96)),
    own(
      new ShaderMaterial({
        transparent: true,
        depthWrite: false,
        uniforms: { uTime: { value: 0 } },
        vertexShader: /* glsl */ `
          varying vec2 vUv;
          void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
        fragmentShader: /* glsl */ `
          varying vec2 vUv;
          uniform float uTime;
          void main() {
            vec2 p = vUv * 2.0 - 1.0;
            float r = length(p);
            // lit from the upper left, like a lacquered sphere
            float shade = smoothstep(1.5, 0.0, length(p - vec2(-0.35, 0.4)));
            vec3 col = mix(vec3(0.16, 0.01, 0.025), vec3(0.74, 0.09, 0.10), shade);
            col += 0.05 * sin(uTime * 0.5 + r * 6.0);
            float alpha = smoothstep(1.0, 0.965, r) * 0.55;
            gl_FragColor = vec4(col, alpha);
          }`,
      }),
    ),
  );
  moon.position.z = -0.55;
  rig.add(moon);

  // The character itself.
  const hero = new Mesh(own(glyphGeometry("华", 0.11, 0.016)), [satinGold, polishedGold]);
  hero.scale.setScalar(3.1);
  spin.add(hero);

  // Armillary rings.
  const rings = [
    { radius: 2.18, tube: 0.03, tilt: [0, 0, 0], speed: [0, 0, 0.05] },
    { radius: 2.62, tube: 0.014, tilt: [1.15, 0.2, 0], speed: [0.11, 0.16, 0] },
    { radius: 2.92, tube: 0.02, tilt: [-0.5, 0.9, 0.3], speed: [-0.09, 0.07, 0.04] },
    { radius: 3.22, tube: 0.008, tilt: [0.35, -0.6, 1.1], speed: [0.05, -0.12, 0.03] },
  ].map((cfg) => {
    const mesh = new Mesh(own(new TorusGeometry(cfg.radius, cfg.tube, 20, 220)), polishedGold);
    mesh.rotation.set(cfg.tilt[0], cfg.tilt[1], cfg.tilt[2]);
    spin.add(mesh);
    return { mesh, ...cfg };
  });

  // A string of gold beads travelling along its own orbit.
  const BEADS = 72;
  const beads = new InstancedMesh(own(new SphereGeometry(0.03, 12, 12)), polishedGold, BEADS);
  const dummy = new Object3D();
  for (let i = 0; i < BEADS; i++) {
    const a = (i / BEADS) * Math.PI * 2;
    dummy.position.set(Math.cos(a) * 2.4, Math.sin(a) * 2.4, 0);
    dummy.scale.setScalar(i % 6 === 0 ? 1.9 : 1);
    dummy.updateMatrix();
    beads.setMatrixAt(i, dummy.matrix);
  }
  beads.rotation.set(1.3, 0.35, 0);
  spin.add(beads);

  // Smaller characters drifting at different depths.
  const companions = (
    [
      { char: "文", at: [-2.9, 1.7, -2.2], size: 0.62 },
      { char: "学", at: [3.1, 2.0, -3.2], size: 0.7 },
      { char: "语", at: [2.9, -2.0, -1.4], size: 0.5 },
      { char: "道", at: [-2.6, -2.1, -3.4], size: 0.66 },
    ] as const
  ).map((cfg, i) => {
    const mesh = new Mesh(own(glyphGeometry(cfg.char, 0.09, 0.012)), [satinGold, polishedGold]);
    mesh.position.set(cfg.at[0], cfg.at[1], cfg.at[2]);
    mesh.scale.setScalar(cfg.size);
    rig.add(mesh);
    return { mesh, baseY: cfg.at[1], phase: i * 1.7 };
  });

  // Gold dust.
  const DUST = 420;
  const positions = new Float32Array(DUST * 3);
  const seeds = new Float32Array(DUST * 2);
  for (let i = 0; i < DUST; i++) {
    const r = 1.6 + Math.pow(Math.random(), 1.6) * 4.6;
    const a = Math.random() * Math.PI * 2;
    positions.set([Math.cos(a) * r, (Math.random() - 0.5) * 9, Math.sin(a) * r * 0.7 - 0.5], i * 3);
    // mostly fine specks, with the occasional larger, softer mote
    seeds.set([Math.random(), Math.random() < 0.08 ? 1.6 + Math.random() : 0.25 + Math.random() * 0.55], i * 2);
  }
  const dustGeometry = own(new BufferGeometry());
  dustGeometry.setAttribute("position", new BufferAttribute(positions, 3));
  dustGeometry.setAttribute("aSeed", new BufferAttribute(seeds, 2));
  const dustMaterial = own(
    new ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: AdditiveBlending,
      uniforms: { uTime: { value: 0 }, uScale: { value: 1 }, uColor: { value: new Color("#ffd58a") } },
      vertexShader: /* glsl */ `
        attribute vec2 aSeed;
        uniform float uTime;
        uniform float uScale;
        varying float vAlpha;
        void main() {
          vec3 p = position;
          p.y = mod(p.y + uTime * 0.12 * aSeed.y + 4.5, 9.0) - 4.5;
          p.x += sin(uTime * 0.25 + aSeed.x * 6.2831) * 0.2;
          vec4 mv = modelViewMatrix * vec4(p, 1.0);
          gl_Position = projectionMatrix * mv;
          gl_PointSize = aSeed.y * uScale * 26.0 / -mv.z;
          float twinkle = 0.3 + 0.7 * abs(sin(uTime * 0.9 + aSeed.x * 40.0));
          float edge = smoothstep(4.5, 3.2, abs(p.y));
          // large motes are out of focus: fainter
          vAlpha = twinkle * edge * mix(0.9, 0.28, smoothstep(0.8, 1.6, aSeed.y));
        }`,
      fragmentShader: /* glsl */ `
        uniform vec3 uColor;
        varying float vAlpha;
        void main() {
          float d = length(gl_PointCoord - 0.5);
          float a = smoothstep(0.5, 0.0, d);
          gl_FragColor = vec4(uColor, a * a * vAlpha);
        }`,
    }),
  );
  const dust = new Points(dustGeometry, dustMaterial);
  rig.add(dust);

  // Shooting star: a streak of light that crosses the night sky behind the artwork.
  const METEOR_EVERY = 3000; // milliseconds, by the wall clock
  const METEOR_Z = -2.6;
  const METEOR_WIDTH = 0.22;
  const meteor = new Mesh(
    own(new PlaneGeometry(1, 1)),
    own(
      new ShaderMaterial({
        transparent: true,
        depthWrite: false,
        blending: AdditiveBlending,
        uniforms: { uOpacity: { value: 0 }, uAspect: { value: 1 } },
        vertexShader: /* glsl */ `
          varying vec2 vUv;
          void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
        fragmentShader: /* glsl */ `
          varying vec2 vUv;
          uniform float uOpacity;
          uniform float uAspect;
          void main() {
            // the head is at uv.x = 1; the tail thins out and fades behind it
            float along = vUv.x;
            float width = mix(0.1, 1.0, along * along);
            float a = abs(vUv.y - 0.5) * 2.0 / width;
            float streak = (exp(-a * a * 18.0) + exp(-a * a * 3.0) * 0.35) * pow(along, 1.8) * smoothstep(1.0, 0.97, along);
            // a round spark at the tip (uAspect undoes the stretch of the quad)
            vec2 tip = vec2((along - 0.965) * uAspect, vUv.y - 0.5);
            float spark = exp(-dot(tip, tip) * 40.0) * 1.3;
            vec3 col = mix(vec3(1.0, 0.76, 0.45), vec3(1.0, 0.97, 0.9), along);
            gl_FragColor = vec4(col, (streak + spark) * uOpacity);
          }`,
      }),
    ),
  );
  meteor.visible = false;
  scene.add(meteor);
  const flight = { start: 0, duration: 1000, x: 0, y: 0, dx: -1, dy: 0, distance: 0 };
  let nextMeteor = performance.now() + 1800;
  const launchMeteor = (now: number) => {
    // size of the view at the meteor's depth
    const halfH = (camera.position.z - METEOR_Z) * Math.tan(MathUtils.degToRad(camera.fov / 2));
    const halfW = halfH * camera.aspect;
    const angle = MathUtils.degToRad(196 + Math.random() * 16); // down and to the left
    const length = Math.min(1.8 + Math.random() * 1.2, halfW * 0.9);
    flight.start = now;
    flight.duration = 850 + Math.random() * 350;
    flight.x = MathUtils.lerp(-0.15, 1.05, Math.random()) * halfW;
    flight.y = MathUtils.lerp(0.3, 0.95, Math.random()) * halfH;
    flight.dx = Math.cos(angle);
    flight.dy = Math.sin(angle);
    flight.distance = Math.max(halfW * (0.75 + Math.random() * 0.35), 3.5);
    meteor.rotation.z = angle;
    // keep the streak at least ~18px thick so it still reads on a phone
    const width = Math.max(METEOR_WIDTH, (18 * 2 * halfH) / Math.max(host.clientHeight, 1));
    meteor.scale.set(length, width, 1);
    (meteor.material as ShaderMaterial).uniforms.uAspect.value = length / width;
    meteor.visible = true;
  };

  // A small light that follows the pointer adds a moving glint on top of the reflections.
  const glint = new PointLight("#fff2d8", 30, 14, 2);
  glint.position.set(2, 2, 5);
  scene.add(glint);

  // ── Layout, input and the render loop ──────────────────────────────────────
  const pointer = { x: 0, y: 0, sx: 0, sy: 0 };
  let baseScale = 1;
  let baseX = 0;
  let baseY = 0;
  let scroll = 0;

  const layout = () => {
    const w = host.clientWidth;
    const h = host.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    const viewH = 2 * camera.position.z * Math.tan(MathUtils.degToRad(camera.fov / 2));
    const viewW = viewH * camera.aspect;
    if (w >= 1024) {
      // Wide screens: artwork on the right, text on the left.
      baseScale = Math.min(0.92, (viewW * 0.42) / 6.6, (viewH * 0.94) / 6.6);
      baseX = viewW * 0.235;
      baseY = 0.05;
    } else {
      // Phones and tablets: artwork on top, text underneath.
      // (there the canvas only covers the top part of the hero)
      baseScale = Math.min((viewW * 0.94) / 6.6, (viewH * 0.9) / 6.6);
      baseX = 0;
      baseY = 0;
    }
    dustMaterial.uniforms.uScale.value = renderer.getPixelRatio() * (h / 800) * 6.5 * (baseScale / 0.9);
  };

  const onPointer = (e: PointerEvent) => {
    pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
    pointer.y = (e.clientY / window.innerHeight) * 2 - 1;
  };
  const onScroll = () => {
    scroll = MathUtils.clamp(window.scrollY / Math.max(window.innerHeight, 1), 0, 1.2);
  };

  let raf = 0;
  let visible = true;
  let last = performance.now();
  let time = 0;
  let announced = false;

  const frame = (now: number) => {
    raf = requestAnimationFrame(frame);
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    if (!visible || document.hidden) return;
    time += dt;

    const intro = 1 - Math.pow(1 - Math.min(time / 2.2, 1), 3);
    pointer.sx += (pointer.x - pointer.sx) * Math.min(dt * 3, 1);
    pointer.sy += (pointer.y - pointer.sy) * Math.min(dt * 3, 1);

    rig.position.set(baseX, baseY + scroll * (baseX ? 2.2 : 0.6), 0);
    rig.scale.setScalar(baseScale * (0.78 + 0.22 * intro) * (1 - scroll * 0.12));
    spin.rotation.y = pointer.sx * 0.3 + Math.sin(time * 0.35) * 0.24 + scroll * 1.1 + (1 - intro) * -1.4;
    spin.rotation.x = pointer.sy * 0.22 + Math.sin(time * 0.27) * 0.06;

    for (const ring of rings) {
      ring.mesh.rotation.x += ring.speed[0] * dt * (1 + (1 - intro) * 14);
      ring.mesh.rotation.y += ring.speed[1] * dt * (1 + (1 - intro) * 14);
      ring.mesh.rotation.z += ring.speed[2] * dt;
    }
    beads.rotation.z += dt * 0.12;
    for (const c of companions) {
      c.mesh.position.y = c.baseY + Math.sin(time * 0.5 + c.phase) * 0.18;
      c.mesh.rotation.y = Math.sin(time * 0.3 + c.phase) * 0.7 + pointer.sx * 0.3;
      c.mesh.rotation.x = Math.cos(time * 0.24 + c.phase) * 0.15;
    }
    dust.rotation.y = time * 0.02 + pointer.sx * 0.08;
    dustMaterial.uniforms.uTime.value = time;
    (moon.material as ShaderMaterial).uniforms.uTime.value = time;
    glint.position.set(baseX + pointer.sx * 4, baseY - pointer.sy * 3 + 1, 5);

    if (now >= nextMeteor) {
      nextMeteor += METEOR_EVERY;
      if (nextMeteor < now) nextMeteor = now + METEOR_EVERY; // after the tab was in the background
      launchMeteor(now);
    }
    if (meteor.visible) {
      const p = (now - flight.start) / flight.duration;
      if (p >= 1) {
        meteor.visible = false;
      } else {
        const travelled = flight.distance * p;
        meteor.position.set(flight.x + flight.dx * travelled, flight.y + flight.dy * travelled, METEOR_Z);
        // flares up quickly, then burns out
        (meteor.material as ShaderMaterial).uniforms.uOpacity.value = Math.min(p / 0.12, 1) * Math.pow(1 - p, 0.8);
      }
    }

    renderer.render(scene, camera);
    if (!announced) {
      announced = true;
      onReady();
    }
  };

  const resizeObserver = new ResizeObserver(layout);
  resizeObserver.observe(host);
  const intersectionObserver = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
  });
  intersectionObserver.observe(host);
  window.addEventListener("pointermove", onPointer, { passive: true });
  window.addEventListener("scroll", onScroll, { passive: true });
  layout();
  onScroll();
  raf = requestAnimationFrame(frame);

  return () => {
    cancelAnimationFrame(raf);
    resizeObserver.disconnect();
    intersectionObserver.disconnect();
    window.removeEventListener("pointermove", onPointer);
    window.removeEventListener("scroll", onScroll);
    owned.forEach((thing) => thing.dispose());
    renderer.dispose();
  };
}
