import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import "./Navbar.css";

function Navbar({ bagCount }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);
  const navLinkClass = ({ isActive }) => `nav-link${isActive ? " active" : ""}`;

  return (
    <>
      <div className="announcement-bar">
        GOOD HUMOR. BETTER FITS. <span aria-hidden="true">✳</span> MADE FOR EVERYDAY MAIN CHARACTERS.
      </div>
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark site-navbar">
        <div className="container">
          <Link className="navbar-brand site-brand" to="/" onClick={closeMenu} aria-label="Real Jokes Clothing home">
            <span className="site-brand-mark" aria-hidden="true">RJ</span>
            <span>REAL JOKES<span className="site-brand-subtitle">CLOTHING</span></span>
          </Link>

          <button
            className="navbar-toggler"
            type="button"
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
            aria-controls="site-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className={`collapse navbar-collapse${menuOpen ? " show" : ""}`} id="site-navigation">
            <div className="navbar-nav mx-auto site-nav-links">
              <NavLink end className={navLinkClass} to="/" onClick={closeMenu}>Home</NavLink>
              <NavLink className={navLinkClass} to="/shop" onClick={closeMenu}>Shop</NavLink>
              <NavLink className={navLinkClass} to="/about" onClick={closeMenu}>About</NavLink>
              <NavLink className={navLinkClass} to="/contact" onClick={closeMenu}>Contact</NavLink>
            </div>
            <Link className="site-bag-link" to="/shop" onClick={closeMenu} aria-label={`Shopping bag, ${bagCount} items`}>
              Bag <span className="site-bag-count" aria-live="polite">{bagCount}</span>
            </Link>
          </div>
        </div>
      </nav>
    </>
  );
}

export default Navbar;
