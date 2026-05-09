import { useState, useEffect } from "react";
import NavBar from "./components/NavBar";
import Cart from "./components/Cart";
import Footer from "./components/Footer";
import HomePage from "./pages/HomePage";
import ProductsPage from "./pages/ProductsPage";
import GalleryPage from "./pages/GalleryPage";
import AboutPage from "./pages/AboutPage";
import ContactPage from "./pages/ContactPage";
import "./index.css";

export default function App() {
  const [page, setPage] = useState("home");
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);

  const navigate = (p) => {
    setPage(p);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const addToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === product.id);
      if (existing) return prev.map((i) => i.id === product.id ? { ...i, qty: i.qty + 1 } : i);
      return [...prev, { ...product, qty: 1 }];
    });
    setCartOpen(true);
  };

  const removeFromCart = (id) => setCart((prev) => prev.filter((i) => i.id !== id));
  const cartCount = cart.reduce((a, i) => a + i.qty, 0);

  return (
    <div className="app-root">
      <NavBar page={page} navigate={navigate} cartCount={cartCount} openCart={() => setCartOpen(true)} />
      <Cart open={cartOpen} onClose={() => setCartOpen(false)} cart={cart} remove={removeFromCart} />
      {page === "home"     && <HomePage   navigate={navigate} addToCart={addToCart} />}
      {page === "products" && <ProductsPage addToCart={addToCart} />}
      {page === "gallery"  && <GalleryPage />}
      {page === "about"    && <AboutPage navigate={navigate} />}
      {page === "contact"  && <ContactPage />}
      <Footer navigate={navigate} />
    </div>
  );
}
