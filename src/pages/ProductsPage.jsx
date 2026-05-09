import { useState } from "react";
import { products } from "../data";
import ProductCard from "../components/ProductCard";

export default function ProductsPage({ addToCart }) {
  const [filter, setFilter] = useState("all");
  const [sort, setSort] = useState("default");

  const filterFns = {
    all: () => true,
    early: p => p.season.includes("May") || p.season.includes("Jun"),
    late:  p => p.season.includes("Jul") || p.season.includes("Aug") || p.season.includes("Sep"),
    export: p => p.badge.toLowerCase().includes("export") || p.badge.toLowerCase().includes("premium"),
  };

  let shown = products.filter(filterFns[filter] || filterFns.all);
  if (sort === "asc")  shown = [...shown].sort((a, b) => (a.price || 9999) - (b.price || 9999));
  if (sort === "desc") shown = [...shown].sort((a, b) => (b.price || 0) - (a.price || 0));

  return (
    <div style={{ paddingTop: 72 }}>
      {/* Hero */}
      <div style={{ padding: "80px 24px 60px", background: "linear-gradient(135deg,#1a1106,#2d1f0a)", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", right: -60, top: "50%", transform: "translateY(-50%)", fontSize: 280, opacity: 0.035, userSelect: "none" }}>🥭</div>
        <div style={{ maxWidth: 1280, margin: "0 auto", position: "relative", zIndex: 1 }}>
          <span className="section-label" style={{ background: "rgba(212,137,10,0.15)", borderColor: "rgba(212,137,10,0.3)" }}>🥭 Our Products</span>
          <h1 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "clamp(36px,5vw,60px)", fontWeight: 700, color: "#fff", marginBottom: 16 }}>Premium Mango Collection</h1>
          <p style={{ color: "#6b5438", fontSize: 15, lineHeight: 1.8, maxWidth: 520, marginBottom: 36 }}>
            Multan ke behtareen baghaat se curate ki gayi 4 premium varieties — har taste ke liye ek perfect aam.
          </p>
          <div style={{ display: "flex", gap: 32 }}>
            {[["4", "Varieties"], ["8kg", "Box Size"], ["24h", "Delivery"], ["100%", "Fresh"]].map(([n, l]) => (
              <div key={l} style={{ textAlign: "center" }}>
                <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 30, fontWeight: 700, color: "#d4890a" }}>{n}</div>
                <div style={{ fontSize: 11, color: "#6b5438", marginTop: 2 }}>{l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Filter bar */}
      <div style={{ background: "#fff", borderBottom: "1px solid #f0e8d8", padding: "14px 24px", position: "sticky", top: 72, zIndex: 50 }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {[["all", "Tamam", "🥭"], ["early", "Early Season", "🌱"], ["late", "Late Season", "🌤️"], ["export", "Export Grade", "✈️"]].map(([id, l, ic]) => (
              <button key={id} onClick={() => setFilter(id)} style={{
                padding: "7px 16px", borderRadius: 50, fontSize: 12, fontWeight: 700, cursor: "pointer", fontFamily: "inherit",
                border: "1.5px solid", transition: "all 0.25s ease",
                ...(filter === id ? { background: "linear-gradient(135deg,#d4890a,#dc2626)", color: "#fff", borderColor: "transparent", boxShadow: "0 4px 14px rgba(212,137,10,0.3)" }
                  : { background: "transparent", color: "#8a7155", borderColor: "#e8dcc8" }),
              }}>{ic} {l}</button>
            ))}
          </div>
          <select value={sort} onChange={e => setSort(e.target.value)} style={{ padding: "8px 14px", borderRadius: 12, border: "1.5px solid #e8dcc8", background: "#faf8f4", fontSize: 12, color: "#5c3d15", fontFamily: "inherit", outline: "none" }}>
            <option value="default">Default Order</option>
            <option value="asc">Price: Low to High</option>
            <option value="desc">Price: High to Low</option>
          </select>
        </div>
      </div>

      {/* Products grid */}
      <section style={{ padding: "60px 24px", maxWidth: 1280, margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 28 }}>
          {shown.map((p, i) => <ProductCard key={p.id} p={p} i={i} addToCart={addToCart} />)}
        </div>
      </section>

      {/* How to Order */}
      <section style={{ padding: "64px 24px 80px", background: "linear-gradient(135deg,#fdf6e3,#fef3c7)" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <h3 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "clamp(26px,3.5vw,40px)", fontWeight: 700, color: "#1a1106", textAlign: "center", marginBottom: 48 }}>Order Karna Kitna Asaan Hai! 📦</h3>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))", gap: 22 }}>
            {[["01", "🛒", "Cart mein Daalo", "Apni pasandida variety chunein"],
              ["02", "📱", "WhatsApp Karein", "Hamare number par message bhejein"],
              ["03", "💰", "Payment Karein", "EasyPaisa, JazzCash ya bank transfer"],
              ["04", "🚚", "Delivery Payein", "24-48 ghante mein fresh delivery"],
            ].map(([s, ic, t, d]) => (
              <div key={s} style={{ background: "#fff", borderRadius: 20, padding: "28px 22px", textAlign: "center", border: "1px solid #f0e8d8", boxShadow: "0 4px 20px rgba(0,0,0,0.05)" }}>
                <div style={{ width: 32, height: 32, borderRadius: "50%", background: "linear-gradient(135deg,#d4890a,#dc2626)", color: "#fff", fontWeight: 800, fontSize: 12, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px" }}>{s}</div>
                <div style={{ fontSize: 36, marginBottom: 12 }}>{ic}</div>
                <h4 style={{ fontFamily: "'Cormorant Garamond',serif", fontWeight: 700, fontSize: 17, color: "#1a1106", marginBottom: 8 }}>{t}</h4>
                <p style={{ fontSize: 12, color: "#8a7155", lineHeight: 1.65 }}>{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
