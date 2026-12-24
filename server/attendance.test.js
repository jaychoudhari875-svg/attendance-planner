import test from "node:test";
import assert from "node:assert";
import { calculateAttendance } from "./attendance.js";

test("safe: 30 of 36 at 75% can miss 4", () => {
  assert.deepStrictEqual(calculateAttendance(30, 36, 75), {
    percentage: 83.3, status: "safe", canMiss: 4, mustAttend: 0,
  });
});

test("danger: 20 of 30 at 75% must attend 10", () => {
  assert.deepStrictEqual(calculateAttendance(20, 30, 75), {
    percentage: 66.7, status: "danger", canMiss: 0, mustAttend: 10,
  });
});

test("warning: exactly at the minimum", () => {
  const result = calculateAttendance(3, 4, 75);
  assert.strictEqual(result.status, "warning");
  assert.strictEqual(result.canMiss, 0);
});

test("no classes yet does not divide by zero", () => {
  assert.strictEqual(calculateAttendance(0, 0, 75).status, "no classes");
});

// Try many inputs and check that the answer is right and one step more/less is not.
test("answers are exact for many inputs", () => {
  const isEnough = (a, t, min) => 100 * a >= min * t;

  for (let min = 1; min <= 99; min++) {
    for (let t = 1; t <= 30; t++) {
      for (let a = 0; a <= t; a++) {
        const { status, canMiss, mustAttend } = calculateAttendance(a, t, min);
        if (status === "danger") {
          assert.ok(isEnough(a + mustAttend, t + mustAttend, min));
          assert.ok(!isEnough(a + mustAttend - 1, t + mustAttend - 1, min));
        } else {
          assert.ok(isEnough(a, t + canMiss, min));
          assert.ok(!isEnough(a, t + canMiss + 1, min));
        }
      }
    }
  }
});
