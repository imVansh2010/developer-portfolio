import {
  Color,
  DirectionalLight,
  DoubleSide,
  ExtrudeGeometry,
  Group,
  MathUtils,
  Matrix4,
  Mesh,
  MeshBasicMaterial,
  MeshPhysicalMaterial,
  NeutralToneMapping,
  PCFShadowMap,
  PerspectiveCamera,
  PlaneGeometry,
  PMREMGenerator,
  Scene,
  Shape,
  Vector3,
  WebGLRenderer,
} from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { createPieces, createScramble, createTimeline, isInLayer, turn } from "./cube.js";

/* Just under 12 seconds, which is about what I average. */
const SOLVE_MS = 11900;

const TIMELINE = createTimeline(SOLVE_MS);
const SCRAMBLED = createScramble();
const SOLVED = createPieces();

const REST_ANGLE = { x: 0.5, y: -0.66 };
const TILE = { size: 0.89, corner: 0.15, depth: 0.012, bevel: 0.022 };

/* Yellow is on top because the cross is solved on white. */
const FACES = [
  { normal: [0, 1, 0], rotation: [-Math.PI / 2, 0, 0], color: "#ffc400" },
  { normal: [0, -1, 0], rotation: [Math.PI / 2, 0, 0], color: "#f2f2f2" },
  { normal: [0, 0, 1], rotation: [0, 0, 0], color: "#00a040" },
  { normal: [0, 0, -1], rotation: [0, Math.PI, 0], color: "#0848e0" },
  { normal: [1, 0, 0], rotation: [0, Math.PI / 2, 0], color: "#ff5400" },
  { normal: [-1, 0, 0], rotation: [0, -Math.PI / 2, 0], color: "#d00a24" },
];

const easeInOut = (t) => t * t * (3 - 2 * t);

/* A flat tile with rounded corners and a soft edge, facing +z. */
function createTileGeometry() {
  const { size, corner, depth, bevel } = TILE;
  const half = size / 2 - bevel;
  const shape = new Shape();
  shape.moveTo(-half + corner, -half);
  shape.lineTo(half - corner, -half);
  shape.quadraticCurveTo(half, -half, half, -half + corner);
  shape.lineTo(half, half - corner);
  shape.quadraticCurveTo(half, half, half - corner, half);
  shape.lineTo(-half + corner, half);
  shape.quadraticCurveTo(-half, half, -half, half - corner);
  shape.lineTo(-half, -half + corner);
  shape.quadraticCurveTo(-half, -half, -half + corner, -half);
  return new ExtrudeGeometry(shape, {
    depth,
    bevelSize: bevel,
    bevelThickness: bevel,
    bevelSegments: 5,
    curveSegments: 10,
  });
}

/* Each piece is a black body with a colored tile on every outside face. */
function createPieceMeshes() {
  const bodyGeometry = new RoundedBoxGeometry(0.99, 0.99, 0.99, 5, 0.12);
  const bodyMaterial = new MeshPhysicalMaterial({ color: "#08080a", roughness: 0.38, clearcoat: 0.5 });
  const tileGeometry = createTileGeometry();
  const materials = FACES.map(
    ({ color }) =>
      new MeshPhysicalMaterial({
        color,
        roughness: 0.42,
        clearcoat: 1,
        clearcoatRoughness: 0.16,
        envMapIntensity: 0.9,
      }),
  );

  const meshes = SOLVED.map(({ home }) => {
    const body = new Mesh(bodyGeometry, bodyMaterial);
    FACES.forEach(({ normal, rotation }, i) => {
      if (!normal.every((value, axis) => value === 0 || value === home[axis])) return;
      const tile = new Mesh(tileGeometry, materials[i]);
      tile.position.set(...normal).multiplyScalar(0.485);
      tile.rotation.set(...rotation);
      body.add(tile);
    });
    body.traverse((mesh) => {
      mesh.castShadow = true;
      mesh.receiveShadow = true;
    });
    body.matrixAutoUpdate = false;
    return body;
  });

  const dispose = () => {
    for (const item of [bodyGeometry, bodyMaterial, tileGeometry, ...materials]) item.dispose();
  };
  return { meshes, dispose };
}

/* A dark room with a few bright panels, like a product photo studio. The panels
   are what you see reflected in the tiles. */
function createStudio(renderer) {
  const studio = new Scene();
  const geometry = new PlaneGeometry(1, 1);
  const panels = [
    { position: [-7, 3, 5], size: [3, 9], brightness: 9 },
    { position: [7, 1, 4], size: [2, 8], brightness: 7 },
    { position: [-1, 8, -4], size: [9, 2.5], brightness: 1.6 },
    { position: [0, -7, 5], size: [10, 3], brightness: 1.2 },
  ].map(({ position, size, brightness }) => {
    const material = new MeshBasicMaterial({ side: DoubleSide });
    material.color.setScalar(brightness);
    const panel = new Mesh(geometry, material);
    panel.position.set(...position);
    panel.scale.set(...size, 1);
    panel.lookAt(0, 0, 0);
    return panel;
  });
  studio.background = new Color("#0c0c0f");
  studio.add(...panels);

  const pmrem = new PMREMGenerator(renderer);
  const target = pmrem.fromScene(studio, 0.02);
  pmrem.dispose();
  geometry.dispose();
  for (const panel of panels) panel.material.dispose();
  return target;
}

function addLights(scene) {
  const key = new DirectionalLight("#ffffff", 2.3);
  key.position.set(-4, 5, 8);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  key.shadow.radius = 4;
  key.shadow.normalBias = 0.03;
  Object.assign(key.shadow.camera, { left: -3.2, right: 3.2, top: 3.2, bottom: -3.2, near: 1, far: 18 });

  /* A light from behind keeps the black edges from disappearing into the page. */
  const rim = new DirectionalLight("#dfe8ff", 1.6);
  rim.position.set(5, 3, -5);
  const fill = new DirectionalLight("#ffffff", 1.5);
  fill.position.set(7, 2, 5);
  scene.add(key, rim, fill);
  return key;
}

/* Draws the cube to a canvas and returns controls for it.
   Throws if the browser can't create a WebGL context. */
export function createCubeScene(canvas, { reducedMotion, onTime, onPhase, onRunningChange }) {
  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.toneMapping = NeutralToneMapping;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFShadowMap;

  const scene = new Scene();
  const studio = createStudio(renderer);
  scene.environment = studio.texture;
  const keyLight = addLights(scene);

  const camera = new PerspectiveCamera(26, 1, 0.1, 50);
  camera.position.z = 12.2;

  const { meshes, dispose: disposePieces } = createPieceMeshes();
  const cube = new Group();
  cube.add(...meshes);
  scene.add(cube);

  const angle = { ...REST_ANGLE };
  const target = { ...REST_ANGLE };
  const hover = { x: 0, y: 0 };
  const layerTurn = new Matrix4();
  const axis = new Vector3();
  let drag = null;
  let solve = null;
  let frame = 0;
  let visible = true;
  let lastFrameAt = 0;

  function place(pieces, move, progress = 0) {
    pieces.forEach((piece, i) => {
      const [a, b, c] = piece.orientation;
      const [x, y, z] = piece.position;
      const { matrix } = meshes[i];
      matrix.set(a[0], a[1], a[2], x, b[0], b[1], b[2], y, c[0], c[1], c[2], z, 0, 0, 0, 1);
      if (move && isInLayer(piece, move)) {
        layerTurn.makeRotationAxis(axis.set(...move.normal), move.angle * progress);
        matrix.premultiply(layerTurn);
      }
      meshes[i].matrixWorldNeedsUpdate = true;
    });
  }

  function endSolve() {
    solve = null;
    onPhase(null);
    onRunningChange(false);
  }

  function advanceSolve(now) {
    const elapsed = MathUtils.clamp(now - solve.startedAt, 0, SOLVE_MS);
    while (solve.index < TIMELINE.length && elapsed >= TIMELINE[solve.index].end) {
      solve.pieces = turn(solve.pieces, TIMELINE[solve.index]);
      solve.index += 1;
    }
    onTime(elapsed);

    const move = TIMELINE[solve.index];
    if (!move || elapsed >= SOLVE_MS) {
      place(SOLVED);
      endSolve();
      return;
    }
    const progress = MathUtils.clamp((elapsed - move.start) / (move.end - move.start), 0, 1);
    place(solve.pieces, move, easeInOut(progress));
    if (move.phase !== solve.phase) {
      solve.phase = move.phase;
      onPhase(move.phase);
    }
  }

  function render(now) {
    if (solve) advanceSolve(now);

    const seconds = Math.min((now - lastFrameAt) / 1000, 0.05);
    lastFrameAt = now;
    angle.x = MathUtils.damp(angle.x, target.x + hover.x, 6, seconds);
    angle.y = MathUtils.damp(angle.y, target.y + hover.y, 6, seconds);
    cube.rotation.set(angle.x, angle.y, 0);
    renderer.render(scene, camera);

    const settled = Math.abs(target.x + hover.x - angle.x) < 0.0005 && Math.abs(target.y + hover.y - angle.y) < 0.0005;
    frame = visible && (solve || !settled) ? requestAnimationFrame(render) : 0;
  }

  /* Frames are only drawn while something is moving and the cube is on screen. */
  function requestRender() {
    if (frame || !visible) return;
    lastFrameAt = performance.now();
    frame = requestAnimationFrame(render);
  }

  function start() {
    solve = { startedAt: performance.now(), pieces: SCRAMBLED, index: 0, phase: null };
    onRunningChange(true);
    requestRender();
  }

  function onPointerDown(event) {
    canvas.setPointerCapture(event.pointerId);
    drag = { x: event.clientX, y: event.clientY };
  }

  function onPointerMove(event) {
    if (!drag) return;
    target.y += (event.clientX - drag.x) * 0.01;
    target.x = MathUtils.clamp(target.x + (event.clientY - drag.y) * 0.01, -1.4, 1.4);
    drag = { x: event.clientX, y: event.clientY };
    requestRender();
  }

  function onPointerEnd() {
    drag = null;
  }

  /* The cube leans slightly toward the cursor. */
  function onWindowPointerMove(event) {
    if (reducedMotion || event.pointerType !== "mouse" || drag) return;
    hover.y = (event.clientX / window.innerWidth - 0.5) * 0.35;
    hover.x = (event.clientY / window.innerHeight - 0.5) * 0.25;
    requestRender();
  }

  const resizeObserver = new ResizeObserver(() => {
    const { clientWidth: width, clientHeight: height } = canvas;
    if (!width || !height) return;
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    requestRender();
  });

  const visibilityObserver = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    requestRender();
  });

  place(reducedMotion ? SOLVED : SCRAMBLED);
  resizeObserver.observe(canvas);
  visibilityObserver.observe(canvas);
  canvas.addEventListener("pointerdown", onPointerDown);
  canvas.addEventListener("pointermove", onPointerMove);
  canvas.addEventListener("pointerup", onPointerEnd);
  canvas.addEventListener("pointercancel", onPointerEnd);
  window.addEventListener("pointermove", onWindowPointerMove);

  return {
    start,
    stop: endSolve,
    dispose() {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      canvas.removeEventListener("pointerdown", onPointerDown);
      canvas.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("pointerup", onPointerEnd);
      canvas.removeEventListener("pointercancel", onPointerEnd);
      window.removeEventListener("pointermove", onWindowPointerMove);
      disposePieces();
      studio.dispose();
      keyLight.dispose();
      renderer.dispose();
    },
  };
}
