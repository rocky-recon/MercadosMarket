import { test } from "node:test";
import assert from "node:assert/strict";
import { LOW_STOCK, filterProducts, productBySlug, stockStatus, withKnownCategory } from "../src/lib/catalog.js";

const P = [
  { id: "1", slug: "a", name: "Corn Tortillas (maíz)", category: "bakery", priceCents: 349, description: "", tags: ["tortilla"], featured: true },
  { id: "2", slug: "b", name: "Limes", category: "produce", priceCents: 49, description: "Juicy", tags: ["citrus"], featured: false },
  { id: "3", slug: "c", name: "Avocados", category: "produce", priceCents: 129, description: "", tags: [], featured: true },
];

test("stock levels never rely on bad input", () => {
  assert.equal(stockStatus(0).level, "out");
  assert.equal(stockStatus(-3).level, "out");
  assert.equal(stockStatus(1.5).level, "out");
  assert.equal(stockStatus(LOW_STOCK).level, "low");
  assert.equal(stockStatus(LOW_STOCK).label, `Only ${LOW_STOCK} left`);
  assert.equal(stockStatus(LOW_STOCK + 1).level, "in");
});

test("search ignores accents and case, and needs every word", () => {
  assert.deepEqual(filterProducts(P, { q: "MAIZ" }).map((p) => p.id), ["1"]);
  assert.deepEqual(filterProducts(P, { q: "juicy citrus" }).map((p) => p.id), ["2"]);
  assert.deepEqual(filterProducts(P, { q: "juicy bread" }), []);
});

test("category filter and every sort", () => {
  assert.deepEqual(filterProducts(P, { category: "produce" }).map((p) => p.id), ["3", "2"]);
  assert.deepEqual(filterProducts(P, { sort: "price-asc" }).map((p) => p.id), ["2", "3", "1"]);
  assert.deepEqual(filterProducts(P, { sort: "price-desc" }).map((p) => p.id), ["1", "3", "2"]);
  assert.deepEqual(filterProducts(P, { sort: "name" }).map((p) => p.id), ["3", "1", "2"]);
  assert.deepEqual(filterProducts(P, { sort: "nope" }).map((p) => p.id), ["3", "1", "2"]);
});

test("filtering never changes the input list", () => {
  const before = P.map((p) => p.id);
  filterProducts(P, { sort: "price-asc" });
  assert.deepEqual(P.map((p) => p.id), before);
});

test("orphaned products (unknown category) are dropped, like an inner join", () => {
  const orphan = { ...P[1], id: "9", category: "garden" };
  const kept = withKnownCategory([...P, orphan], new Set(["produce", "bakery"]));
  assert.deepEqual(kept.map((p) => p.id), ["1", "2", "3"]);
});

test("product lookup by slug", () => {
  assert.equal(productBySlug(P, "b").name, "Limes");
  assert.equal(productBySlug(P, "zzz"), null);
});
