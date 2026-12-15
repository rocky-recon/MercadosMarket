// Data checks on the bundled catalog: the same rules the database will enforce with
// primary keys, unique constraints, foreign keys and CHECK constraints.
import { test } from "node:test";
import assert from "node:assert/strict";
import { CATALOG } from "../src/data/catalog.js";

const { categories, products } = CATALOG;
const dupes = (values) => values.filter((v, i) => values.indexOf(v) !== i);

test("ids and slugs are unique (primary key, unique constraint)", () => {
  assert.deepEqual(dupes(categories.map((c) => c.id)), []);
  assert.deepEqual(dupes(products.map((p) => p.id)), []);
  assert.deepEqual(dupes(products.map((p) => p.slug)), []);
});

test("no orphans: every product's category exists (foreign key)", () => {
  const ids = new Set(categories.map((c) => c.id));
  assert.deepEqual(products.filter((p) => !ids.has(p.category)).map((p) => p.id), []);
});

test("prices and stock are whole, non-negative numbers (CHECK constraints)", () => {
  for (const p of products) {
    assert.ok(Number.isSafeInteger(p.priceCents) && p.priceCents > 0, p.id);
    assert.ok(Number.isSafeInteger(p.stock) && p.stock >= 0, p.id);
  }
});

test("required text is present and slugs fit the router's pattern", () => {
  for (const p of products) {
    assert.match(p.slug, /^[a-z0-9]+(?:-[a-z0-9]+)*$/, p.id);
    assert.ok(p.slug.length <= 60, p.id);
    for (const field of ["name", "unit", "description"]) assert.ok(p[field]?.trim(), `${p.id} ${field}`);
    assert.ok(Array.isArray(p.tags), p.id);
    assert.equal(typeof p.featured, "boolean", p.id);
  }
});
