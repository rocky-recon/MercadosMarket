// A tiny hash router (#/shop, #/product/<slug>). Hash URLs work on GitHub Pages without
// server rewrites, and this avoids adding a routing dependency.
//
// The URL is user-controlled input: anyone can send a link with any hash. Everything read
// from it is decoded safely, length-capped, and checked against an allow-list or pattern.
// Values only ever reach the page as React text (escaped), never as HTML.

export const SORTS = ["featured", "price-asc", "price-desc", "name"];
export const MAX_QUERY = 60;
const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const MAX_HASH = 300;

function safeDecode(text) {
  try {
    return decodeURIComponent(text.replace(/\+/g, " "));
  } catch {
    return ""; // malformed % escapes
  }
}

/** Trims, removes control characters and caps length. */
export function cleanQuery(text) {
  return String(text ?? "")
    // eslint-disable-next-line no-control-regex -- stripping control characters is the point
    .replace(/[\u0000-\u001f\u007f]/g, "")
    .trim()
    .slice(0, MAX_QUERY);
}

/**
 * Turns a location hash into a route object.
 * @param {string} hash e.g. "#/shop?category=produce&q=apple&sort=price-asc"
 * @param {Set<string>} categoryIds allowed category ids
 */
export function parseHash(hash, categoryIds) {
  const raw = String(hash ?? "").slice(0, MAX_HASH);
  const path = raw.replace(/^#/, "");
  const [pathname, search = ""] = path.split("?");
  const parts = pathname.split("/").filter(Boolean);

  if (parts.length === 0) return { name: "home" };

  if (parts[0] === "shop" && parts.length === 1) {
    const params = new URLSearchParams(search);
    const category = params.get("category");
    const sort = params.get("sort");
    return {
      name: "shop",
      category: category && categoryIds.has(category) ? category : "all",
      q: cleanQuery(params.get("q")),
      sort: SORTS.includes(sort) ? sort : "featured",
    };
  }

  if (parts[0] === "product" && parts.length === 2) {
    const slug = safeDecode(parts[1]).toLowerCase();
    if (slug.length <= 60 && SLUG.test(slug)) return { name: "product", slug };
  }

  return { name: "notfound" };
}

/** Builds a shop hash; defaults are left out so links stay short. */
export function shopHash({ category = "all", q = "", sort = "featured" } = {}) {
  const params = new URLSearchParams();
  if (category !== "all") params.set("category", category);
  const query = cleanQuery(q);
  if (query) params.set("q", query);
  if (sort !== "featured") params.set("sort", sort);
  const text = params.toString();
  return text ? `#/shop?${text}` : "#/shop";
}

export const productHash = (slug) => `#/product/${encodeURIComponent(slug)}`;
