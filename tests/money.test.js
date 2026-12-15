import { test } from "node:test";
import assert from "node:assert/strict";
import { formatCents } from "../src/lib/money.js";

test("formats whole cents as dollars", () => {
  assert.equal(formatCents(0), "$0.00");
  assert.equal(formatCents(49), "$0.49");
  assert.equal(formatCents(1099), "$10.99");
});

test("rejects anything that is not a safe, non-negative integer", () => {
  for (const bad of [-1, 1.5, NaN, Infinity, "349", null, undefined, 2 ** 53]) {
    assert.throws(() => formatCents(bad), RangeError, String(bad));
  }
});
