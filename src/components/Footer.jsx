import { Link } from "react-router-dom";
import "./Footer.css";

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container py-5">
        <div className="row gy-4">
          <div className="col-lg-5">
            <Link className="footer-brand" to="/">
              <span className="site-brand-mark" aria-hidden="true">RJ</span>
              <span>REAL JOKES<span className="site-brand-subtitle">CLOTHING</span></span>
            </Link>
            <p className="footer-description mt-3 mb-0">
              Streetwear with a sense of humor, made for showing up as yourself.
            </p>
          </div>
          <div className="col-6 col-lg-3">
            <h2 className="footer-heading">Explore</h2>
            <Link className="footer-link" to="/shop">Shop all</Link>
            <Link className="footer-link" to="/about">Our story</Link>
            <Link className="footer-link" to="/contact">Contact</Link>
          </div>
          <div className="col-6 col-lg-4">
            <h2 className="footer-heading">Say hello</h2>
            <p className="footer-description">Questions about the collection? Reach the team by email.</p>
            <a className="footer-link" href="mailto:real.jclothing@gmail.com">real.jclothing@gmail.com ↗</a>
          </div>
        </div>
        <div className="footer-bottom d-flex flex-column flex-md-row justify-content-between gap-2 mt-4 pt-3">
          <span>© {new Date().getFullYear()} Real Jokes Clothing</span>
          <span>Good humor. Better fits.</span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
