import { useEffect, useId, useMemo, useState } from "react";
import ProductCard from "../components/ProductCard.jsx";
import { Icon } from "../components/Icons.jsx";
import { filterProducts } from "../lib/catalog.js";
import { MAX_QUERY, shopHash } from "../lib/router.js";

const SORT_LABELS = {
  featured: "Featured",
  "price-asc": "Price: low to high",
  "price-desc": "Price: high to low",
  name: "Name: A to Z",
};

export default function Shop({ route, categories, products, categoryById }) {
  const [q, setQ] = useState(route.q);
  const [sort, setSort] = useState(route.sort);
  const { category } = route;
  const searchId = useId();
  const sortId = useId();

  const results = useMemo(() => filterProducts(products, { category, q, sort }), [products, category, q, sort]);
  const heading = category === "all" ? "All products" : categoryById.get(category).name;

  const term = q.trim();
  const summary = `${results.length} ${results.length === 1 ? "product" : "products"}${term ? ` matching “${term}”` : ""}`;

  // Screen readers hear the count once typing pauses, not on every keystroke.
  const [announced, setAnnounced] = useState("");
  useEffect(() => {
    const timer = setTimeout(() => setAnnounced(summary), 600);
    return () => clearTimeout(timer);
  }, [summary]);

  // Typing and sorting update the address bar without adding a history entry per keystroke.
  const syncUrl = (next) => window.history.replaceState(null, "", shopHash({ category, q, sort, ...next }));

  return (
    <>
      <h1 id="page-title" tabIndex={-1}>
        {heading}
      </h1>

      <div className="shop">
        <nav className="filters" aria-label="Aisles">
          <h2 className="filters-title">Aisles</h2>
          <ul>
            {[{ id: "all", name: "All products" }, ...categories].map((c) => (
              <li key={c.id}>
                <a href={shopHash({ category: c.id, q, sort })} aria-current={c.id === category ? "page" : undefined}>
                  {c.name}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="results">
          <form className="toolbar" role="search" onSubmit={(e) => e.preventDefault()}>
            <div className="field">
              <label htmlFor={searchId}>Search</label>
              <div className="search-box">
                <Icon name="search" />
                <input
                  id={searchId}
                  type="search"
                  value={q}
                  maxLength={MAX_QUERY}
                  autoComplete="off"
                  spellCheck="false"
                  placeholder="e.g. tortillas, chile, coffee"
                  onChange={(e) => {
                    // maxLength caps typing; slice also caps pasted text. shopHash() cleans it again for the URL.
                    const next = e.target.value.slice(0, MAX_QUERY);
                    setQ(next);
                    syncUrl({ q: next });
                  }}
                />
              </div>
            </div>
            <div className="field">
              <label htmlFor={sortId}>Sort by</label>
              <select
                id={sortId}
                value={sort}
                onChange={(e) => {
                  setSort(e.target.value);
                  syncUrl({ sort: e.target.value });
                }}
              >
                {Object.entries(SORT_LABELS).map(([value, label]) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </select>
            </div>
          </form>

          <p className="result-count" aria-hidden="true">
            {summary}
          </p>
          <p className="sr-only" role="status">
            {announced}
          </p>

          {results.length ? (
            <ul className="grid">
              {results.map((p) => (
                <li key={p.id}>
                  <ProductCard product={p} category={categoryById.get(p.category)} />
                </li>
              ))}
            </ul>
          ) : (
            <div className="empty">
              <p>No products match your search.</p>
              <a href={shopHash({ category: "all" })}>Clear search and show everything</a>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
