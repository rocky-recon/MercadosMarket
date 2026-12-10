import ProductArt from "./ProductArt.jsx";
import StockBadge from "./StockBadge.jsx";
import { formatCents } from "../lib/money.js";
import { productHash } from "../lib/router.js";

export default function ProductCard({ product, category }) {
  return (
    <article className="card">
      <ProductArt category={category} />
      <div className="card-body">
        <p className="card-category">{category.name}</p>
        <h3 className="card-title">
          {/* The whole card is clickable via this link's stretched hit area (see CSS). */}
          <a href={productHash(product.slug)}>{product.name}</a>
        </h3>
        <p className="card-price">
          {formatCents(product.priceCents)} <span className="unit">/ {product.unit}</span>
        </p>
        <StockBadge stock={product.stock} />
      </div>
    </article>
  );
}
