import assert from "node:assert/strict";
import { test } from "node:test";
import {
  SOLVE,
  createPieces,
  createScramble,
  createTimeline,
  isPieceSolved,
  parseMoves,
  turn,
} from "../src/lib/cube.js";

const countSolved = (pieces, filter) => pieces.filter(filter).filter(isPieceSolved).length;
const isCross = ({ home: [x, y, z] }) => y === -1 && Math.abs(x) + Math.abs(z) === 1;
const isFirstTwoLayers = ({ home: [, y] }) => y <= 0;

test("four turns of any face change nothing", () => {
  for (const face of "UDFBRL") {
    const moves = parseMoves(Array(4).fill(face).join(" "));
    assert.ok(moves.reduce(turn, createPieces()).every(isPieceSolved));
  }
});

test("R moves the front right edge to the top", () => {
  const [move] = parseMoves("R");
  const edge = turn(createPieces(), move).find(({ home }) => home.join() === "1,0,1");
  assert.deepEqual(
    edge.position.map((value) => value + 0),
    [1, 1, 0],
  );
});

test("the solve finishes the cross, then the first two layers, then the cube", () => {
  let pieces = createScramble();
  const after = SOLVE.map((step) => (pieces = parseMoves(step.moves).reduce(turn, pieces)));

  assert.equal(countSolved(after[0], isCross), 4);
  assert.equal(countSolved(after[4], isFirstTwoLayers), 17);
  assert.ok(!after[5].every(isPieceSolved));
  assert.ok(after[6].every(isPieceSolved));
});

test("the timeline ends exactly on time", () => {
  assert.ok(Math.abs(createTimeline(11900).at(-1).end - 11900) < 0.001);
});
