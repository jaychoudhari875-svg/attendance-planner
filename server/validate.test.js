import test from "node:test";
import assert from "node:assert";
import { validateSubject } from "./validate.js";

const good = { name: "Maths", attended: 30, total: 36, minimum: 75 };

test("accepts a valid subject", () => {
  assert.strictEqual(validateSubject(good), null);
});

test("rejects bad values", () => {
  // { ...good, name: " " } means: copy good, but change the name
  assert.match(validateSubject({ ...good, name: " " }), /name/);
  assert.match(validateSubject({ ...good, attended: 40 }), /more than total/);
  assert.match(validateSubject({ ...good, attended: -1 }), /Attended/);
  assert.match(validateSubject({ ...good, total: "36" }), /Total/);
  assert.match(validateSubject({ ...good, minimum: 100 }), /Minimum/);
  assert.match(validateSubject({}), /name/);
});

test("accepts total of 1000 and rejects 1001", () => {
  // total = 1000 should be valid
  assert.strictEqual(validateSubject({ ...good, total: 1000 }), null);
  // total = 1001 should be rejected
  assert.match(
    validateSubject({ ...good, total: 1001 }),
    /Total classes must be 1000 or less/
  );
});
