import { useEffect, useState } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import Footer from "./components/Footer.jsx";
import Navbar from "./components/Navbar.jsx";
import About from "./pages/About.jsx";
import Contact from "./pages/Contact.jsx";
import Home from "./pages/Home.jsx";
import Shop from "./pages/Shop.jsx";

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function Storefront() {
  const [bagItems, setBagItems] = useState([]);

  function addToBag(product) {
    setBagItems((items) => [...items, product]);
  }

  return (
    <div className="app-shell">
      <ScrollToTop />
      <Navbar bagCount={bagItems.length} />
      <div className="app-route">
        <Routes>
          <Route path="/" element={<Home onAdd={addToBag} />} />
          <Route path="/shop" element={<Shop onAdd={addToBag} bagCount={bagItems.length} />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<Home onAdd={addToBag} />} />
        </Routes>
      </div>
      <Footer />
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Storefront />
    </BrowserRouter>
  );
}

export default App;
