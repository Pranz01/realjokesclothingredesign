import { Link } from "react-router-dom";
import ProductCard from "../components/ProductCard.jsx";
import { products } from "../data/products.js";
import "./Home.css";

function Home({ onAdd }) {
  return (
    <main className="home-page">
      <section className="home-hero">
        <div className="container home-hero-grid">
          <div className="home-hero-copy">
            <p className="home-eyebrow"><span></span> FILIPINO STREETWEAR, WITH A SENSE OF HUMOR</p>
            <h1>Wear your<br /><em>joke.</em></h1>
            <p className="home-hero-description">
              Real Jokes Clothing makes everyday streetwear for people who like to show up as themselves. Good humor, graphic tees, and fits with personality.
            </p>
            <div className="d-flex flex-wrap align-items-center gap-3 mt-4">
              <Link className="btn btn-dark btn-lg home-primary-link" to="/shop">Shop the collection <span aria-hidden="true">↗</span></Link>
              <Link className="home-secondary-link" to="/about">Meet Real Jokes <span aria-hidden="true">→</span></Link>
            </div>
            <p className="home-hero-note">T-shirts <span>·</span> Hoodies <span>·</span> Headwear <span>·</span> Accessories</p>
          </div>
          <div className="home-hero-art">
            <img src={products[0].image} alt={products[0].imageAlt} fetchPriority="high" />
            <div className="home-image-label">ROYAL SYMBOLS HOODIE <span>01 / 04</span></div>
            <div className="home-sticker" aria-label="Not that serious">NOT<br />THAT<br />SERIOUS<span aria-hidden="true">✳</span></div>
          </div>
        </div>
        <div className="container home-hero-footer"><span>REAL JOKES / REAL PEOPLE</span><a href="#featured">SCROLL TO THE GOOD STUFF ↓</a></div>
      </section>

      <section className="home-featured container py-5 py-lg-6" id="featured">
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-end gap-3 mb-4">
          <div>
            <p className="home-eyebrow">START WITH THE FAVORITES</p>
            <h2 className="home-section-title">The current <em>rotation.</em></h2>
          </div>
          <Link className="home-secondary-link mb-md-2" to="/shop">See all pieces <span aria-hidden="true">↗</span></Link>
        </div>
        <div className="row row-cols-1 row-cols-sm-2 row-cols-lg-3 g-4">
          {products.slice(0, 3).map((product) => (
            <div className="col" key={product.id}>
              <ProductCard product={product} onAdd={onAdd} />
            </div>
          ))}
        </div>
      </section>

      <section className="home-story">
        <div className="container home-story-grid py-5 py-lg-6">
          <p className="home-eyebrow">THE PEOPLE BEHIND THE PUNCHLINE</p>
          <div>
            <h2>Life’s too short<br />for a <em>plain</em> outfit.</h2>
            <p>Owned by Filipino battle emcee Joseph Martin Cagasan, known as Sinio, Real Jokes brings his playful, expressive energy into everyday clothing.</p>
            <Link className="btn btn-light home-story-link" to="/about">Read our story <span aria-hidden="true">↗</span></Link>
          </div>
          <div className="home-story-mark" aria-hidden="true">RJ<span>✳</span></div>
        </div>
      </section>

      <section className="container home-categories py-5 py-lg-6">
        <p className="home-eyebrow">PICK YOUR EVERYDAY</p>
        <h2 className="home-section-title">Find your <em>thing.</em></h2>
        <div className="row g-3 mt-3">
          {[
            { title: "Graphic tees", label: "For the daily rotation", tone: "tee" },
            { title: "Hoodies", label: "Your go-to extra layer", tone: "hoodie" },
            { title: "Headwear", label: "Top it off your way", tone: "headwear" },
          ].map((category, index) => (
            <div className="col-md-4" key={category.title}>
              <Link className={`home-category-card home-category-${category.tone}`} to="/shop">
                <span className="home-category-number">0{index + 1} / SHOP</span>
                <span><strong>{category.title}</strong><small>{category.label}</small></span>
                <span className="home-category-arrow" aria-hidden="true">↗</span>
              </Link>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}

export default Home;
