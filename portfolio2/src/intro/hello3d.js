// Real 3D "hola!!" + "I'm Sophia" in puffy, glossy balloon letters.
// Click a letter and a ripple rolls out through the whole word; drag one and it
// glides smoothly back home. Plain three.js (no React) so it's lazy-loaded only for
// the hello screen.
import * as THREE from "three";
import { FontLoader } from "three/examples/jsm/loaders/FontLoader.js";
import { TextGeometry } from "three/examples/jsm/geometries/TextGeometry.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import fontData from "./fredoka-bold.typeface.json";

const LINES = [
  { text: "hola!!", size: 1.7, color: "#E871A0", y: 0.62 },
  { text: "I'm Sophia", size: 0.9, color: "#E02F76", y: -1.02 },
];

// critically damped spring: glides home with no bounce
const STIFF = 70;
const DAMP = 2 * Math.sqrt(STIFF);
// ripple: how fast it travels (units/s), how long each letter's wave lasts (s)
const RIPPLE_SPEED = 10;
const RIPPLE_DUR = 0.6;

export function startHello(canvas, { reducedMotion = false } = {}) {
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.95;

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = envTex;
  scene.environmentIntensity = 0.7;

  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
  camera.position.set(0, 0, 12);

  scene.add(new THREE.HemisphereLight(0xffffff, 0xffb8d2, 0.7));
  const key = new THREE.DirectionalLight(0xffffff, 2.1);
  key.position.set(-4, 6, 8);
  scene.add(key);
  const rim = new THREE.DirectionalLight(0xffc4dc, 1.2);
  rim.position.set(5, -2, -6);
  scene.add(rim);

  const font = new FontLoader().parse(fontData);
  const root = new THREE.Group();
  scene.add(root);

  const letters = [];
  const geos = [];
  const mats = [];
  LINES.forEach((line) => {
    const mat = new THREE.MeshPhysicalMaterial({
      color: line.color,
      roughness: 0.24,
      metalness: 0,
      clearcoat: 1,
      clearcoatRoughness: 0.06,
      sheen: 0.4,
      sheenColor: new THREE.Color("#ffd9e8"),
      sheenRoughness: 0.5,
    });
    mats.push(mat);
    const scale = line.size / fontData.resolution;
    const group = new THREE.Group();
    let x = 0;
    for (const ch of line.text) {
      const glyph = fontData.glyphs[ch] || fontData.glyphs["?"];
      if (ch !== " ") {
        const geo = new TextGeometry(ch, {
          font,
          size: line.size,
          depth: line.size * 0.12,
          curveSegments: 16,
          bevelEnabled: true,
          bevelThickness: line.size * 0.26,
          bevelSize: line.size * 0.06,
          bevelSegments: 12,
        });
        geo.computeBoundingBox();
        const bb = geo.boundingBox;
        const cx = (bb.max.x + bb.min.x) / 2;
        const cy = (bb.max.y + bb.min.y) / 2;
        geo.translate(-cx, -cy, -line.size * 0.11);
        geos.push(geo);
        const mesh = new THREE.Mesh(geo, mat);
        const holder = new THREE.Group();
        holder.position.set(x + cx, cy, 0);
        holder.add(mesh);
        group.add(holder);
        const L = {
          holder,
          mesh,
          group,
          idx: letters.length,
          baseX: x + cx,
          baseY: cy,
          off: new THREE.Vector2(),
          vel: new THREE.Vector2(),
        };
        mesh.userData.letter = L;
        letters.push(L);
      }
      x += glyph.ha * scale * 1.04;
    }
    group.position.set(-x / 2, line.y, 0);
    group.userData.width = x;
    root.add(group);
  });
  const meshes = letters.map((L) => L.mesh);

  let visH = 1;
  function resize() {
    const rect = canvas.getBoundingClientRect();
    const w = Math.max(1, rect.width);
    const h = Math.max(1, rect.height);
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    visH = 2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * camera.position.z;
    const visW = visH * camera.aspect;
    const widest = Math.max(...root.children.map((g) => g.userData.width)) + 0.5;
    // as big as fits: ~94% of the width, ~62% of the height
    const s = Math.min((visW * 0.92) / widest, (visH * 0.6) / 3.6);
    root.scale.setScalar(s);
    // sit a little above center to leave room for the bubble below
    root.position.y = visH * 0.05 - 0.1 * s;
  }
  resize();
  const ro = new ResizeObserver(resize);
  ro.observe(canvas);

  // ── pointer: tilt, hover, drag ──
  const ray = new THREE.Raycaster();
  const ndc = new THREE.Vector2();
  const plane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);
  const hit = new THREE.Vector3();
  const tilt = { x: 0, y: 0 };
  let drag = null; // { L, grab: Vector2 (pointer - letter pos, in group space), last, lastT }

  function setNdc(e) {
    const r = canvas.getBoundingClientRect();
    ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
  }
  function pick(e) {
    setNdc(e);
    ray.setFromCamera(ndc, camera);
    const h = ray.intersectObjects(meshes, false)[0];
    return h ? h.object.userData.letter : null;
  }
  function pointerInGroup(e, group) {
    setNdc(e);
    ray.setFromCamera(ndc, camera);
    if (!ray.ray.intersectPlane(plane, hit)) return null;
    const p = group.worldToLocal(hit.clone());
    return new THREE.Vector2(p.x, p.y);
  }

  function onDown(e) {
    const L = pick(e);
    if (!L) return;
    e.preventDefault();
    e.stopPropagation();
    canvas.setPointerCapture?.(e.pointerId);
    const p = pointerInGroup(e, L.group);
    if (!p) return;
    drag = {
      L,
      grab: new THREE.Vector2(p.x - (L.baseX + L.off.x), p.y - (L.baseY + L.off.y)),
      last: p,
      lastT: performance.now(),
    };
    ripples.push({ x: L.group.position.x + L.baseX, y: L.group.position.y + L.baseY, t0: performance.now() / 1000 });
    if (ripples.length > 4) ripples.shift();
    canvas.style.cursor = "grabbing";
    onGrab?.(e.clientX, e.clientY);
  }
  function onMove(e) {
    tilt.x = (e.clientX / window.innerWidth) * 2 - 1;
    tilt.y = (e.clientY / window.innerHeight) * 2 - 1;
    if (drag) {
      const p = pointerInGroup(e, drag.L.group);
      if (!p) return;
      const now = performance.now();
      const dt = Math.max(0.008, (now - drag.lastT) / 1000);
      const L = drag.L;
      const nx = p.x - drag.grab.x - L.baseX;
      const ny = p.y - drag.grab.y - L.baseY;
      L.vel.set((nx - L.off.x) / dt, (ny - L.off.y) / dt);
      L.off.set(nx, ny);
      drag.lastT = now;
      return;
    }
    if (e.target === canvas) canvas.style.cursor = pick(e) ? "grab" : "";
  }
  function onUp() {
    if (!drag) return;
    drag = null;
    canvas.style.cursor = "";
  }
  let onGrab = null;
  const ripples = [];
  canvas.addEventListener("pointerdown", onDown);
  window.addEventListener("pointermove", onMove, { passive: true });
  window.addEventListener("pointerup", onUp);
  window.addEventListener("pointercancel", onUp);

  // ── animation ──
  const start = performance.now();
  let prev = start;
  let raf = 0;
  let leaving = 0;
  const easeOutBack = (t) => {
    const c1 = 1.70158, c3 = c1 + 1;
    return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
  };

  function frame(now) {
    const t = (now - start) / 1000;
    const dt = Math.min(0.033, (now - prev) / 1000);
    prev = now;

    letters.forEach((L) => {
      const dragging = drag && drag.L === L;
      if (!dragging) {
        // spring back to home
        const ax = -STIFF * L.off.x - DAMP * L.vel.x;
        const ay = -STIFF * L.off.y - DAMP * L.vel.y;
        L.vel.x += ax * dt;
        L.vel.y += ay * dt;
        L.off.x += L.vel.x * dt;
        L.off.y += L.vel.y * dt;
      }
      const delay = L.idx * 0.09;
      const p = reducedMotion ? 1 : Math.min(1, Math.max(0, (t - delay) / 0.7));
      const intro = p === 0 ? 0.0001 : easeOutBack(p);

      // ripple: a wave that rolls outward from the letter you clicked
      let lift = 0;
      const nowS = now / 1000;
      const lx = L.group.position.x + L.baseX;
      const ly = L.group.position.y + L.baseY;
      for (const r of ripples) {
        const dist = Math.hypot(lx - r.x, (ly - r.y) * 0.8);
        const ph = (nowS - r.t0 - dist / RIPPLE_SPEED) / RIPPLE_DUR;
        if (ph > 0 && ph < 1) lift += Math.sin(ph * Math.PI) / (1 + dist * 0.12);
      }
      lift = Math.min(1.2, lift);

      const bob = reducedMotion || dragging ? 0 : Math.sin(t * 1.6 + L.idx * 0.7) * 0.06;
      L.holder.position.set(
        L.baseX + L.off.x,
        L.baseY + L.off.y + bob + lift * 0.28 + leaving * (2 + L.idx * 0.25),
        (dragging ? 0.8 : 0) + lift * 0.9
      );
      L.holder.rotation.x = -lift * 0.35;
      const sc = intro * (1 + lift * 0.1);
      L.holder.scale.setScalar(Math.max(1e-4, sc));
      L.mesh.rotation.z = reducedMotion ? 0 : Math.sin(t * 1.2 + L.idx) * 0.04;
    });

    if (!reducedMotion && !drag) {
      root.rotation.y += (tilt.x * 0.22 - root.rotation.y) * 0.06;
      root.rotation.x += (tilt.y * 0.12 - root.rotation.x) * 0.06;
    }
    mats.forEach((m) => {
      m.transparent = leaving > 0;
      m.opacity = 1 - leaving;
    });
    renderer.render(scene, camera);
    raf = requestAnimationFrame(frame);
  }
  raf = requestAnimationFrame(frame);

  return {
    set onGrab(fn) {
      onGrab = fn;
    },
    leave(ms = 700) {
      const t0 = performance.now();
      const step = (now) => {
        leaving = Math.min(1, (now - t0) / ms);
        if (leaving < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    },
    dispose() {
      cancelAnimationFrame(raf);
      ro.disconnect();
      canvas.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
      geos.forEach((g) => g.dispose());
      mats.forEach((m) => m.dispose());
      envTex.dispose();
      pmrem.dispose();
      renderer.dispose();
    },
  };
}
