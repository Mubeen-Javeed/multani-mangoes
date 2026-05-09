import { useState } from "react";

function Stars({ n }) {
  return <div style={{ display: "flex", gap: 2 }}>{[...Array(n)].map((_, i) => <span key={i} style={{ color: "#f59e0b", fontSize: 13 }}>★</span>)}</div>;
}

export default function ProductCard({ p, i, addToCart }) {
  const [hover, setHover] = useState(false);
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    addToCart(p);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        background: "#fff", borderRadius: 24, overflow: "hidden", cursor: "pointer",
        boxShadow: hover ? "0 24px 60px rgba(0,0,0,0.16)" : "0 4px 20px rgba(0,0,0,0.07)",
        transform: hover ? "translateY(-10px) scale(1.015)" : "translateY(0) scale(1)",
        transition: "all 0.45s cubic-bezier(0.34,1.56,0.64,1)",
        animation: `fadeUp 0.6s ease-out ${i * 0.1}s both`,
        border: `1px solid ${p.accent}22`,
      }}>
      {/* Image */}
      <div style={{ position: "relative", height: 220, overflow: "hidden" }}>
        <img src={p.image} alt={p.name} style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.7s ease", transform: hover ? "scale(1.1)" : "scale(1)" }} />
        <div style={{ position: "absolute", inset: 0, background: hover ? `linear-gradient(to top,${p.accent}cc,transparent 55%)` : `linear-gradient(to top,${p.accent}44,transparent 55%)`, transition: "all 0.4s" }} />
        {/* Badge */}
        <div style={{ position: "absolute", top: 12, left: 12 }}>
          <span style={{ padding: "5px 12px", borderRadius: 50, fontSize: 10, fontWeight: 800, letterSpacing: "0.08em", textTransform: "uppercase", color: "#fff", background: p.badgeColor, boxShadow: `0 4px 12px ${p.badgeColor}55` }}>{p.badge}</span>
        </div>
        <div style={{ position: "absolute", top: 10, right: 12, fontSize: 28, transform: hover ? "scale(1.2) rotate(-10deg)" : "scale(1)", transition: "all 0.35s" }}>{p.emoji}</div>
      </div>

      {/* Content */}
      <div style={{ padding: "18px 20px 20px" }}>
        <p style={{ fontFamily: "Georgia,serif", direction: "rtl", fontSize: 12, color: "#8a7155", marginBottom: 4, textAlign: "right" }}>{p.urdu}</p>
        <h3 style={{ fontFamily: "'Cormorant Garamond',Georgia,serif", fontSize: 22, fontWeight: 700, color: "#1a1106", marginBottom: 4 }}>{p.name}</h3>
        <Stars n={p.stars} />

        <p style={{ fontSize: 12, color: "#6b5438", lineHeight: 1.7, marginTop: 10, marginBottom: 12, display: "-webkit-box", WebkitLineClamp: 3, WebkitBoxOrient: "vertical", overflow: "hidden" }}>{p.desc}</p>

        {/* Meta grid */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginBottom: 14 }}>
          {[{ l: "📍 Origin", v: p.origin }, { l: "🌤️ Season", v: p.season }, { l: "😋 Taste", v: p.taste }, { l: "📦 Box", v: p.weight }].map(it => (
            <div key={it.l} style={{ padding: "8px 10px", borderRadius: 10, background: p.bg, border: `1px solid ${p.accent}22` }}>
              <p style={{ fontSize: 9, color: "#8a7155", fontWeight: 700, letterSpacing: "0.06em", textTransform: "uppercase", marginBottom: 2 }}>{it.l}</p>
              <p style={{ fontSize: 11, fontWeight: 700, color: "#2c1a06" }}>{it.v}</p>
            </div>
          ))}
        </div>

        {/* Price */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingTop: 12, borderTop: "1px solid #f0e8d8", marginBottom: 14 }}>
          {p.price ? (
            <div>
              <span style={{ fontSize: 24, fontWeight: 900, color: p.accent, fontFamily: "'Cormorant Garamond',serif" }}>Rs. {p.price.toLocaleString()}</span>
              <span style={{ fontSize: 11, color: "#8a7155", marginLeft: 4 }}>/ 8kg</span>
            </div>
          ) : (
            <span style={{ fontSize: 13, fontWeight: 700, color: "#8a7155" }}>Price on Request</span>
          )}
        </div>

        <button onClick={handleAdd} style={{
          width: "100%", padding: "13px", borderRadius: 14, border: "none", cursor: "pointer",
          fontFamily: "inherit", fontWeight: 800, fontSize: 13, color: "#fff",
          background: added ? "linear-gradient(135deg,#10b981,#059669)" : `linear-gradient(135deg,${p.accent},${p.badgeColor})`,
          transform: added ? "scale(0.97)" : "scale(1)",
          boxShadow: added ? "0 4px 16px rgba(16,185,129,0.4)" : `0 4px 16px ${p.accent}44`,
          transition: "all 0.3s ease",
        }}>
          {added ? "✓ Cart mein Shamil!" : "🛒 Cart mein Daalo"}
        </button>
      </div>
    </div>
  );
}
