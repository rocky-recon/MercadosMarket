import ProductArt from "../components/ProductArt.jsx";
import ProductCard from "../components/ProductCard.jsx";
import StockBadge from "../components/StockBadge.jsx";
import { Icon } from "../components/Icons.jsx";
import { formatCents } from "../lib/money.js";
import { shopHash } from "../lib/router.js";

export default function Product({ product, products, categoryById }) {
  const category = categoryById.get(product.category);
  const related = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 3);

  return (
    <>
      <nav aria-label="Breadcrumb">
        <ol className="breadcrumb">
          <li>
            <a href="#/shop">Shop</a>
          </li>
          <li>
            <a href={shopHash({ category: category.id })}>{category.name}</a>
          </li>
          <li aria-current="page">{product.name}</li>
        </ol>
      </nav>

      <article className="product">
        <ProductArt category={category} size="lg" />
        <div className="product-info">
          <h1 id="page-title" tabIndex={-1}>
            {product.name}
          </h1>
          <p className="product-price">
            {formatCents(product.priceCents)} <span className="unit">/ {product.unit}</span>
          </p>
          <StockBadge stock={product.stock} />
          <p>{product.description}</p>
          <ul className="tags" aria-label="Tags">
            {product.tags.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
          <p className="notice">
            <Icon name="info" />
            Cart and checkout arrive in a later update.
          </p>
          <a className="back-link" href={shopHash({ category: category.id })}>
            <Icon name="back" />
            Back to {category.name}
          </a>
        </div>
      </article>

      {related.length > 0 && (
        <section aria-labelledby="related-heading">
          <h2 id="related-heading">More from {category.name}</h2>
          <ul className="grid">
            {related.map((p) => (
              <li key={p.id}>
                <ProductCard product={p} category={category} />
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}
