// A field of glossy keycaps. Keys sink under the pointer, a light follows it and the board leans with it.
import * as THREE from "three";

const COLS = 15;
const ROWS = 12;
const INK = { dark: "#0c0d11", light: "#ffffff" };

// Colours follow syntax highlighting: brackets amber, operators red, values green, the rest ivory or black.
const KINDS = [
  { color: "#ff9500", ink: INK.dark, glow: 0, legends: ["{ }", "[ ]", "( )", "< />", "{", "}"] },
  { color: "#ff2a12", ink: INK.light, glow: 0.25, legends: ["=>", "&&", "||", "===", "++", "??"] },
  { color: "#00c27f", ink: INK.dark, glow: 0, legends: ["true", "200", "\" \"", "$", "ok"] },
  { color: "#f3efe6", ink: INK.dark, glow: 0, legends: ["esc", "tab", "return", "shift", "if", "fn", "let"] },
  { color: "#17181a", ink: INK.light, glow: 1, legends: ["async", "await", "const", "import", "git", "npm", "sql", "api", "#", ";", "*", "/", "_", "map", "try", "new", "type", "void", "~", "@"] },
];
const LEGENDS = [...new Set(KINDS.flatMap((k) => k.legends))];
const ATLAS = 8;

const random = (seed: number) => {
  const v = Math.sin(seed * 127.1) * 43758.5453;
  return v - Math.floor(v);
};

// One keycap, built from stacked rounded squares: straight skirt, rounded edge, dished top.
function keycap() {
  const around = 40;
  const rings: [half: number, y: number, roundness: number][] = [
    [0.47, 0, 7], [0.41, 0.5, 6], [0.398, 0.55, 6], [0.375, 0.58, 5.8], [0.345, 0.592, 5.4],
    [0.318, 0.589, 5], [0.25, 0.574, 3.6], [0.12, 0.558, 2.2], [0.001, 0.553, 2],
  ];
  const position: number[] = [];
  const index: number[] = [];
  rings.forEach(([half, y, n], r) => {
    for (let i = 0; i < around; i++) {
      const a = (i / around) * Math.PI * 2;
      const c = Math.cos(a);
      const s = Math.sin(a);
      const k = half / (Math.abs(c) ** n + Math.abs(s) ** n) ** (1 / n);
      position.push(c * k, y, s * k);
      if (r === rings.length - 1) continue;
      const j = (i + 1) % around;
      const [p, q, u, v] = [r * around + i, r * around + j, (r + 1) * around + i, (r + 1) * around + j];
      index.push(p, u, q, q, u, v);
    }
  });
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(position, 3));
  geometry.setIndex(index);
  geometry.computeVertexNormals();
  return geometry;
}

function legendAtlas(font: string) {
  const cell = 256;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = cell * ATLAS;
  const pen = canvas.getContext("2d")!;
  pen.fillStyle = "#fff";
  pen.textAlign = "center";
  pen.textBaseline = "middle";
  LEGENDS.forEach((text, i) => {
    const size = text.length > 4 ? 74 : text.length > 2 ? 94 : 132;
    pen.font = `700 ${size}px ${font}`;
    pen.fillText(text, ((i % ATLAS) + 0.5) * cell, (Math.floor(i / ATLAS) + 0.5) * cell, cell * 0.92);
  });
  const texture = new THREE.CanvasTexture(canvas);
  texture.flipY = false;
  texture.anisotropy = 8;
  return texture;
}

// Softboxes above and beside the board. These are what the glossy edges reflect.
function studio(renderer: THREE.WebGLRenderer) {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color("#07080b");
  const panel = (w: number, h: number, power: number, tint: string, at: [number, number, number]) => {
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(tint).multiplyScalar(power), side: THREE.DoubleSide }));
    mesh.position.set(...at);
    mesh.lookAt(0, 0, 0);
    scene.add(mesh);
  };
  panel(10, 0.7, 15, "#ffffff", [0, 4.2, -8]);
  panel(1.2, 8, 12, "#fff1dc", [-8, 4, 1]);
  panel(1, 7, 9, "#dbe9ff", [8, 3, 2]);
  panel(6, 6, 0.9, "#ffffff", [0, 9, 3]);
  const pmrem = new THREE.PMREMGenerator(renderer);
  const target = pmrem.fromScene(scene, 0.015);
  pmrem.dispose();
  return target;
}

export function mountKeyboard(canvas: HTMLCanvasElement, area: HTMLElement, still: boolean) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.toneMappingExposure = 1.1;

  const scene = new THREE.Scene();
  const background = new THREE.Color("#0a0b0f");
  scene.background = background;
  scene.fog = new THREE.Fog(background, 17, 27);
  const env = studio(renderer);
  scene.environment = env.texture;

  const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 60);
  const board = new THREE.Group();
  scene.add(board);

  const family = getComputedStyle(document.body).fontFamily;
  const atlas = legendAtlas(family);
  const geometry = keycap();
  const material = new THREE.MeshStandardMaterial({ roughness: 0.17, envMapIntensity: 1.25 });
  material.onBeforeCompile = (shader) => {
    shader.uniforms.atlas = { value: atlas };
    shader.vertexShader = shader.vertexShader
      .replace("#include <common>", "#include <common>\nattribute vec2 aCell; attribute vec4 aInk; varying vec2 vCell; varying vec4 vInk; varying vec3 vLocal;")
      .replace("#include <begin_vertex>", "#include <begin_vertex>\nvCell = aCell; vInk = aInk; vLocal = position;");
    shader.fragmentShader = shader.fragmentShader
      .replace("#include <common>", "#include <common>\nuniform sampler2D atlas; varying vec2 vCell; varying vec4 vInk; varying vec3 vLocal;")
      .replace(
        "#include <color_fragment>",
        `#include <color_fragment>
        vec2 at = clamp(vLocal.xz / 0.64 + 0.5, 0.0, 1.0);
        float ink = smoothstep(0.25, 0.75, texture2D(atlas, (vCell + at) / ${ATLAS}.0).a) * step(0.54, vLocal.y);
        diffuseColor.rgb = mix(diffuseColor.rgb, vInk.rgb, ink);`,
      )
      .replace("#include <emissivemap_fragment>", "#include <emissivemap_fragment>\ntotalEmissiveRadiance += vInk.rgb * ink * vInk.a;");
  };

  const count = COLS * ROWS;
  const keys = new THREE.InstancedMesh(geometry, material, count);
  keys.frustumCulled = false;
  const cells = new Float32Array(count * 2);
  const inks = new Float32Array(count * 4);
  const home: { x: number; z: number; y: number; v: number }[] = [];
  const used: string[] = [];
  const paint = new THREE.Color();
  for (let i = 0; i < count; i++) {
    const roll = random(i + 3);
    const kind = KINDS[roll < 0.13 ? 0 : roll < 0.24 ? 1 : roll < 0.33 ? 2 : roll < 0.5 ? 3 : 4];
    // Never the same legend twice within a few keys.
    let n = Math.floor(random(i + 71) * kind.legends.length);
    const near = [1, 2, COLS - 1, COLS, COLS + 1, COLS * 2].map((back) => used[i - back]);
    for (let t = 0; t < kind.legends.length && near.includes(kind.legends[n]); t++) n = (n + 1) % kind.legends.length;
    used[i] = kind.legends[n];
    const legend = LEGENDS.indexOf(used[i]);
    keys.setColorAt(i, paint.set(kind.color));
    cells.set([legend % ATLAS, Math.floor(legend / ATLAS)], i * 2);
    paint.set(kind.ink);
    inks.set([paint.r, paint.g, paint.b, kind.glow], i * 4);
    const row = Math.floor(i / COLS);
    home.push({ x: (i % COLS) - (COLS - 1) / 2 + (row % 2) * 0.25, z: row - (ROWS - 1) / 2, y: 0, v: 0 });
  }
  geometry.setAttribute("aCell", new THREE.InstancedBufferAttribute(cells, 2));
  geometry.setAttribute("aInk", new THREE.InstancedBufferAttribute(inks, 4));
  board.add(keys);

  const plate = new THREE.Mesh(new THREE.PlaneGeometry(60, 60), new THREE.MeshStandardMaterial({ color: "#050609", roughness: 0.6, metalness: 0.4 }));
  plate.rotation.x = -Math.PI / 2;
  plate.position.y = -0.36;
  board.add(plate);

  const key = new THREE.DirectionalLight("#ffffff", 2);
  key.position.set(-5, 9, 3);
  const lamp = new THREE.PointLight("#fff4e4", 17, 6, 1.6);
  scene.add(key, board);
  board.add(lamp);

  const pointer = new THREE.Vector2();
  const target = new THREE.Vector3(2, 0, 0);
  const spot = target.clone();
  const lean = new THREE.Vector2();
  const ripples: { x: number; z: number; at: number }[] = [];
  const caster = new THREE.Raycaster();
  const surface = new THREE.Plane();
  const hit = new THREE.Vector3();
  const matrix = new THREE.Matrix4();
  // A mouse can rest, so the board rests too. A touch screen has no pointer, so the light wanders.
  const wanders = !matchMedia("(hover: hover)").matches;
  let lastMove = -Infinity;
  let restless = true;
  let time = 0;
  let wide = true;
  const baseTurn = () => (wide ? -0.42 : -0.3);

  let wake = () => {};

  const place = () => {
    const { width, height } = area.getBoundingClientRect();
    wide = width >= 900;
    // The canvas covers only the part of the hero the headline leaves free (see .hero canvas), so nothing hidden gets drawn.
    const [w, h] = [canvas.clientWidth, canvas.clientHeight];
    renderer.setSize(w, h, false);
    const tall = wide ? height : 844;
    camera.aspect = width / tall;
    camera.position.set(0, 10.5, 11.5);
    camera.lookAt(0, 0, 0);
    camera.setViewOffset(width, tall, width - w - width * (wide ? 0.3 : 0.04), tall - h - tall * (wide ? 0.04 : 0.26), w, h);
    camera.fov = wide ? 32 : 40;
    camera.updateProjectionMatrix();
  };

  const locate = (event: PointerEvent) => {
    const box = area.getBoundingClientRect();
    const view = canvas.getBoundingClientRect();
    const at = (r: DOMRect) => pointer.set(((event.clientX - r.left) / r.width) * 2 - 1, 1 - ((event.clientY - r.top) / r.height) * 2);
    caster.setFromCamera(at(view), camera);
    at(box);
    board.updateMatrixWorld();
    surface.setFromNormalAndCoplanarPoint(new THREE.Vector3(0, 1, 0).transformDirection(board.matrixWorld), board.localToWorld(new THREE.Vector3(0, 0.5, 0)));
    if (!caster.ray.intersectPlane(surface, hit)) return false;
    board.worldToLocal(hit);
    return true;
  };
  const move = (event: PointerEvent) => {
    if (!locate(event)) return;
    target.copy(hit);
    lastMove = time;
    wake();
  };
  const press = (event: PointerEvent) => {
    if (!locate(event)) return;
    ripples.push({ x: hit.x, z: hit.z, at: time });
    if (ripples.length > 4) ripples.shift();
    wake();
  };

  const step = (dt: number) => {
    time += dt;
    if (wanders && time - lastMove > 4) {
      target.set((wide ? 1.5 : 0) + Math.sin(time * 0.45) * (wide ? 4 : 2.2), 0, Math.sin(time * 0.62 + 1) * 2.4);
      pointer.multiplyScalar(0.98);
    }
    const ease = 1 - Math.exp(-dt * 9);
    spot.lerp(target, ease);
    lean.lerp(pointer, 1 - Math.exp(-dt * 4));
    board.rotation.set(lean.y * -0.05, baseTurn() + lean.x * 0.09, lean.x * -0.035);
    lamp.position.set(spot.x, 1.9, spot.z);

    let most = Math.abs(spot.x - target.x) + Math.abs(spot.z - target.z) + lean.distanceTo(pointer);
    home.forEach((k, i) => {
      const d = Math.hypot(k.x - spot.x, k.z - spot.z);
      let goal = -0.32 * Math.exp(-d * d * 0.75) + 0.13 * Math.exp(-((d - 2) ** 2) * 1.6);
      for (const r of ripples) {
        const age = time - r.at;
        if (age < 0) {
          most = 1;
          continue;
        }
        const front = Math.hypot(k.x - r.x, k.z - r.z) - age * 9;
        goal += 0.34 * Math.exp(-front * front * 0.9) * Math.exp(-age * 1.7);
      }
      k.v += ((goal - k.y) * 210 - k.v * 19) * dt;
      k.y += k.v * dt;
      most = Math.max(most, Math.abs(k.v), Math.abs(goal - k.y));
      keys.setMatrixAt(i, matrix.makeTranslation(k.x, k.y, k.z));
    });
    keys.instanceMatrix.needsUpdate = true;
    restless = wanders || most > 0.002;
  };

  let ratio = Math.min(devicePixelRatio, 2);
  renderer.setPixelRatio(ratio);
  place();
  for (let i = 0; i < 90; i++) step(1 / 60);
  renderer.render(scene, camera);
  if (!still) ripples.push({ x: 0, z: 0, at: time + 0.4 });

  let frame = 0;
  let visible = false;
  let last = 0;
  let slow = 0;
  const loop = (now: number) => {
    frame = restless ? requestAnimationFrame(loop) : 0;
    const passed = Math.max(0.001, (now - last) / 1000);
    last = now;
    if (passed > 0.5) return;
    // Weaker machines get fewer pixels instead of a stutter.
    slow = passed > 0.03 ? slow + 1 : Math.max(0, slow - 1);
    if (slow > 40 && ratio > 1) {
      ratio = Math.max(1, ratio - 0.5);
      renderer.setPixelRatio(ratio);
      place();
      slow = 0;
    }
    const dt = Math.min(passed, 0.05);
    for (let left = dt; left > 0; left -= 1 / 60) step(Math.min(left, 1 / 60));
    renderer.render(scene, camera);
  };
  wake = () => {
    restless = true;
    if (frame || !visible || still) return;
    last = performance.now();
    frame = requestAnimationFrame(loop);
  };
  const resize = new ResizeObserver(() => {
    place();
    renderer.render(scene, camera);
  });
  resize.observe(area);
  const seen = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    cancelAnimationFrame(frame);
    frame = 0;
    wake();
  });
  seen.observe(area);
  if (!still) {
    area.addEventListener("pointermove", move);
    area.addEventListener("pointerdown", press);
  }

  return () => {
    cancelAnimationFrame(frame);
    resize.disconnect();
    seen.disconnect();
    area.removeEventListener("pointermove", move);
    area.removeEventListener("pointerdown", press);
    geometry.dispose();
    material.dispose();
    atlas.dispose();
    env.dispose();
    plate.geometry.dispose();
    plate.material.dispose();
    keys.dispose();
    renderer.dispose();
  };
}
