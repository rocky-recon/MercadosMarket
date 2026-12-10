import ProductCard from "../components/ProductCard.jsx";
import { Icon } from "../components/Icons.jsx";
import { shopHash } from "../lib/router.js";

export default function Home({ categories, products, categoryById }) {
  const featured = products.filter((p) => p.featured).slice(0, 4);
  return (
    <>
      <section className="hero">
        <p className="eyebrow">Neighborhood grocery · Demo</p>
        <h1 id="page-title" tabIndex={-1}>
          Fresh tortillas, ripe produce, everyday staples.
        </h1>
        <p className="lead">Browse the shelves of a fictional corner market. Search, filter and sort the whole catalog.</p>
        <a className="btn" href="#/shop">
          Shop all products
        </a>
      </section>

      <section aria-labelledby="cat-heading">
        <h2 id="cat-heading">Shop by aisle</h2>
        <ul className="aisles">
          {categories.map((c) => (
            <li key={c.id}>
              <a className={`aisle art-${c.id}`} href={shopHash({ category: c.id })}>
                <Icon name={c.icon} size="1.6em" />
                <span>{c.name}</span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="featured-heading">
        <h2 id="featured-heading">Featured this week</h2>
        <ul className="grid">
          {featured.map((p) => (
            <li key={p.id}>
              <ProductCard product={p} category={categoryById.get(p.category)} />
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
