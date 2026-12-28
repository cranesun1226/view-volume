import assert from "node:assert/strict";
import { frustumPlanes, boxInFrustum } from "./view.mjs";

const planes = new Float64Array(24);
frustumPlanes(planes, [
  1, 0, 0, 0,
  0, 1, 0, 0,
  0, 0, 1, 0,
  0, 0, 0, 1,
]);
assert.equal(boxInFrustum(planes, 0, 0, 0, 0.5, 0.5, 0.5), true);
assert.equal(boxInFrustum(planes, 2, 0, 0, 3, 1, 1), false);
assert.equal(boxInFrustum(planes, 1, 0, 0, 2, 1, 1), true);
assert.equal(boxInFrustum(planes, 0, 0, -3, 1, 1, -2), false);

// Clip x = world x - 3. The allowed world x range is now [2, 4].
frustumPlanes(planes, [
  1, 0, 0, 0,
  0, 1, 0, 0,
  0, 0, 1, 0,
  -3, 0, 0, 1,
]);
assert.equal(boxInFrustum(planes, 0, 0, 0, 1, 1, 1), false);
assert.equal(boxInFrustum(planes, 2, 0, 0, 3, 1, 1), true);
console.log("Six checks passed");
