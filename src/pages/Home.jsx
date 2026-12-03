import { Link } from "react-router-dom";

function Home() {
  return (
    <main>
      <section className="container py-5">
        <div className="row align-items-center min-vh-75">
          <div className="col-md-6">
            <p className="text-uppercase text-muted mb-2">Real Jokes Clothing</p>
            <h1 className="display-3 fw-bold">Wear Your Joke.</h1>
            <p className="lead">
              Streetwear made for people who like to stand out,
              have fun, and keep it real.
            </p>
            <Link to="/shop" className="btn btn-dark btn-lg">Shop Now</Link>
          </div>
          <div className="col-md-6 text-center">
            <div className="bg-light p-5 rounded">
              <h2 className="fw-bold">REAL JOKES</h2>
              <p className="mb-0">Clothing with personality.</p>
            </div>
          </div>
        </div>
      </section>
      <section className="bg-light py-5">
        <div className="container text-center">
          <h2 className="fw-bold">Featured Collection</h2>
          <p className="text-muted">Discover our latest streetwear pieces.</p>
          <div className="row g-4 mt-3">
            <div className="col-md-4"><div className="card h-100"><div className="card-body"><h4 className="card-title">Graphic Tees</h4><p className="card-text">Bold designs made for everyday wear.</p></div></div></div>
            <div className="col-md-4"><div className="card h-100"><div className="card-body"><h4 className="card-title">Hoodies</h4><p className="card-text">Comfortable streetwear with personality.</p></div></div></div>
            <div className="col-md-4"><div className="card h-100"><div className="card-body"><h4 className="card-title">Accessories</h4><p className="card-text">Complete your look with Real Jokes style.</p></div></div></div>
          </div>
        </div>
      </section>
      <section className="container py-5 text-center">
        <h2 className="fw-bold">About Real Jokes Clothing</h2>
        <p className="text-muted">
          Real Jokes Clothing brings fun, expressive designs and
          everyday streetwear together in one brand.
        </p>
        <Link to="/about" className="btn btn-outline-dark">Learn More</Link>
      </section>
    </main>
  );
}

export default Home;
