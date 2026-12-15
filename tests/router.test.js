import { test } from "node:test";
import assert from "node:assert/strict";
import { MAX_QUERY, cleanQuery, parseHash, productHash, shopHash } from "../src/lib/router.js";

const CATS = new Set(["produce", "bakery"]);

test("home, shop and product routes parse", () => {
  assert.deepEqual(parseHash("", CATS), { name: "home" });
  assert.deepEqual(parseHash("#/", CATS), { name: "home" });
  assert.deepEqual(parseHash("#/shop?category=produce&q=lime&sort=price-asc", CATS), {
    name: "shop",
    category: "produce",
    q: "lime",
    sort: "price-asc",
  });
  assert.deepEqual(parseHash("#/product/hass-avocados", CATS), { name: "product", slug: "hass-avocados" });
});

test("unknown categories and sorts fall back to safe defaults", () => {
  const r = parseHash("#/shop?category=<script>&sort=DROP%20TABLE", CATS);
  assert.equal(r.category, "all");
  assert.equal(r.sort, "featured");
});

test("hostile or malformed product links become not found", () => {
  for (const hash of [
    "#/product/..%2F..%2Fetc",
    "#/product/%E0%A4%A",
    "#/product/<img src=x>",
    "#/product/" + "a".repeat(61),
    "#/product/a/b",
    "#/admin",
  ]) {
    assert.deepEqual(parseHash(hash, CATS), { name: "notfound" }, hash);
  }
});

test("search text is trimmed, stripped of control characters and capped", () => {
  assert.equal(cleanQuery("  maíz\u0000\u001f "), "maíz");
  assert.equal(cleanQuery("x".repeat(200)).length, MAX_QUERY);
  assert.equal(cleanQuery(null), "");
});

test("links round-trip and leave defaults out", () => {
  assert.equal(shopHash(), "#/shop");
  assert.equal(shopHash({ category: "bakery", sort: "name" }), "#/shop?category=bakery&sort=name");
  assert.deepEqual(parseHash(shopHash({ q: "pan dulce" }), CATS).q, "pan dulce");
  assert.equal(productHash("limes"), "#/product/limes");
});
