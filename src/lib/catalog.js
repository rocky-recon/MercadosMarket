// Catalog helpers. Pure functions: easy to unit test, and the same logic can move to the API.

export const LOW_STOCK = 5;

/** "in" | "low" | "out", with a human label. Never relies on color alone in the UI. */
export function stockStatus(stock) {
  if (!Number.isSafeInteger(stock) || stock <= 0) return { level: "out", label: "Out of stock" };
  if (stock <= LOW_STOCK) return { level: "low", label: `Only ${stock} left` };
  return { level: "in", label: "In stock" };
}

const normalize = (text) =>
  text
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "") // "maíz" matches "maiz"
    .toLowerCase();

/** Filters by category and search text, then sorts. Never mutates the input array. */
export function filterProducts(products, { category = "all", q = "", sort = "featured" } = {}) {
  const terms = normalize(q).split(/\s+/).filter(Boolean);
  const matches = products.filter((p) => {
    if (category !== "all" && p.category !== category) return false;
    const haystack = normalize(`${p.name} ${p.description} ${p.tags.join(" ")}`);
    return terms.every((t) => haystack.includes(t));
  });

  const byName = (a, b) => a.name.localeCompare(b.name);
  const sorters = {
    featured: (a, b) => Number(b.featured) - Number(a.featured) || byName(a, b),
    "price-asc": (a, b) => a.priceCents - b.priceCents || byName(a, b),
    "price-desc": (a, b) => b.priceCents - a.priceCents || byName(a, b),
    name: byName,
  };
  return [...matches].sort(sorters[sort] ?? sorters.featured);
}

/**
 * Only the products whose category exists, like an INNER JOIN of products to categories.
 * A product pointing at a missing category (an "orphan") would otherwise crash the pages
 * that look its category up. When the catalog moves to Postgres, a foreign key stops
 * orphans from being saved at all; this keeps the bundled catalog just as safe.
 */
export function withKnownCategory(products, categoryIds) {
  return products.filter((p) => categoryIds.has(p.category));
}

export function productBySlug(products, slug) {
  return products.find((p) => p.slug === slug) ?? null;
}
