/* A small Rubik's cube model.

   Coordinates match three.js: x points right, y points up, z points at the
   viewer. A clockwise turn, seen from outside the face, is a negative rotation
   about that face's outward normal. */

const NORMALS = {
  U: [0, 1, 0],
  D: [0, -1, 0],
  F: [0, 0, 1],
  B: [0, 0, -1],
  R: [1, 0, 0],
  L: [-1, 0, 0],
};

const IDENTITY = [
  [1, 0, 0],
  [0, 1, 0],
  [0, 0, 1],
];

/* A full CFOP solve with the cross on the bottom. The starting scramble is this
   solve run backwards, so playing it forwards always ends on a solved cube. */
export const SOLVE = [
  { phase: "Cross", moves: "D' R2 F' L D2 B' D" },
  { phase: "F2L", moves: "U' R U R' U2 R U' R'" },
  { phase: "F2L", moves: "U L' U' L U L' U' L" },
  { phase: "F2L", moves: "U' R' U R U' R' U' R" },
  { phase: "F2L", moves: "U L U' L' U L U L'" },
  { phase: "OLL", moves: "R U R' U R U2 R'" },
  { phase: "PLL", moves: "R U R' U' R' F R2 U' R' U' R U R' F' U'" },
];

export const PHASES = ["Cross", "F2L", "OLL", "PLL"];

const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const apply = (m, v) => m.map((row) => dot(row, v));
const multiply = (a, b) => a.map((row) => [0, 1, 2].map((col) => dot(row, [b[0][col], b[1][col], b[2][col]])));

/* Rotation matrix for an angle in radians about a unit axis. */
function rotation([x, y, z], angle) {
  const c = Math.cos(angle);
  const s = Math.sin(angle);
  const t = 1 - c;
  return [
    [t * x * x + c, t * x * y - s * z, t * x * z + s * y],
    [t * x * y + s * z, t * y * y + c, t * y * z - s * x],
    [t * x * z - s * y, t * y * z + s * x, t * z * z + c],
  ];
}

/* Turns "R U2 F'" into a list of { normal, angle } moves. */
export function parseMoves(text) {
  return text.split(" ").map((move) => ({
    normal: NORMALS[move[0]],
    angle: (-Math.PI / 2) * (move[1] === "2" ? 2 : move[1] === "'" ? -1 : 1),
  }));
}

export function invert(moves) {
  return moves.map((move) => ({ ...move, angle: -move.angle })).reverse();
}

/* The 26 visible pieces, solved. */
export function createPieces() {
  const pieces = [];
  for (const x of [-1, 0, 1]) {
    for (const y of [-1, 0, 1]) {
      for (const z of [-1, 0, 1]) {
        if (x || y || z) pieces.push({ home: [x, y, z], position: [x, y, z], orientation: IDENTITY });
      }
    }
  }
  return pieces;
}

export const isInLayer = (piece, move) => dot(piece.position, move.normal) === 1;

export function turn(pieces, move) {
  const matrix = rotation(move.normal, move.angle).map((row) => row.map(Math.round));
  return pieces.map((piece) =>
    isInLayer(piece, move)
      ? {
          ...piece,
          position: apply(matrix, piece.position),
          orientation: multiply(matrix, piece.orientation),
        }
      : piece,
  );
}

export function isPieceSolved({ home, position, orientation }) {
  return home.every((value, i) => value === position[i]) && orientation.every((row, i) => row[i] === 1);
}

export function createScramble() {
  return invert(SOLVE.flatMap((step) => parseMoves(step.moves))).reduce(turn, createPieces());
}

/* Spreads the solve over `duration` ms. Half turns take a little longer, and
   there's a short pause before each step, like in a real solve. */
export function createTimeline(duration) {
  const PAUSE = 0.9;
  let clock = 0;
  const timeline = SOLVE.flatMap(({ phase, moves }, step) => {
    if (step > 0) clock += PAUSE;
    return parseMoves(moves).map((move) => {
      const start = clock;
      clock += Math.abs(move.angle) > 2 ? 1.4 : 1;
      return { ...move, phase, start, end: clock };
    });
  });
  const scale = duration / clock;
  return timeline.map((move) => ({ ...move, start: move.start * scale, end: move.end * scale }));
}
