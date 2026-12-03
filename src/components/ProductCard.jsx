import { useState } from "react";
import { formatPrice } from "../data/products.js";

function ProductCard({ product, onAdd }) {
  const [added, setAdded] = useState(false);

  function handleAdd() {
    onAdd(product);
    setAdded(true);
  }

  return (
    <article className="card product-card h-100 border-0">
      <div className="product-card-image-wrap position-relative">
        <img
          className="product-card-image card-img-top"
          src={product.image}
          alt={product.imageAlt}
          loading="lazy"
        />
        <span className="badge text-bg-light product-card-badge">{product.badge}</span>
      </div>
      <div className="card-body px-0">
        <div className="d-flex justify-content-between align-items-start gap-3">
          <div>
            <h2 className="h6 card-title mb-1">{product.name}</h2>
            <p className="small text-body-secondary mb-0">
              {product.color} <span aria-hidden="true">·</span> {product.category}
            </p>
          </div>
          <div className="text-end text-nowrap">
            <span className="d-block fw-semibold">{formatPrice(product.price)}</span>
            <span className="small text-body-secondary text-decoration-line-through">
              {formatPrice(product.originalPrice)}
            </span>
          </div>
        </div>
        <button className="btn btn-outline-dark btn-sm mt-3" type="button" onClick={handleAdd}>
          {added ? "Added to bag ✓" : "Add to bag +"}
        </button>
      </div>
    </article>
  );
}

export default ProductCard;
