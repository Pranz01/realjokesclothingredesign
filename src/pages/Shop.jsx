import { useMemo, useState } from "react";
import ProductCard from "../components/ProductCard.jsx";
import { productCategories, products } from "../data/products.js";
import "./Shop.css";

function Shop() {
  const [activeCategory, setActiveCategory] = useState("All pieces");
  const [bagCount, setBagCount] = useState(0);

  const visibleProducts = useMemo(() => {
    if (activeCategory === "All pieces") return products;
    return products.filter((product) => product.category === activeCategory);
  }, [activeCategory]);

  function addToBag() {
    setBagCount((count) => count + 1);
  }

  return (
    <main className="container shop-page">
      <header className="shop-intro mb-4 mb-md-5">
        <p className="shop-kicker text-uppercase text-body-secondary fw-semibold mb-2">
          Real Jokes Clothing / Collection 01
        </p>
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-end gap-3">
          <div>
            <h1 className="shop-title fw-bold mb-2">The shop</h1>
            <p className="shop-description lead text-body-secondary mb-0">
              Streetwear with personality. Find your next favorite tee, layer, or everyday extra.
            </p>
          </div>
          <p className="small text-body-secondary mb-1" aria-live="polite">
            {bagCount === 0 ? "Your bag is empty" : `${bagCount} ${bagCount === 1 ? "item" : "items"} in your bag`}
          </p>
        </div>
      </header>

      <section aria-label="Shop products">
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3 border-bottom pb-3 mb-4">
          <p className="small fw-semibold mb-0" aria-live="polite">
            {visibleProducts.length} {visibleProducts.length === 1 ? "piece" : "pieces"}
          </p>
          <div className="shop-filter-row d-flex gap-2" role="group" aria-label="Filter products by category">
            {productCategories.map((category) => (
              <button
                className="btn btn-sm btn-outline-dark rounded-pill shop-filter"
                type="button"
                key={category}
                aria-pressed={activeCategory === category}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="row row-cols-1 row-cols-sm-2 row-cols-lg-3 g-4">
          {visibleProducts.map((product) => (
            <div className="col" key={product.id}>
              <ProductCard product={product} onAdd={addToBag} />
            </div>
          ))}
        </div>
        <p className="small text-body-secondary text-center mt-5 mb-0">
          Product names, images, and example prices are for this frontend concept. Check the official store for current details.
        </p>
      </section>
    </main>
  );
}

export default Shop;
