import { useState } from "react";

function Stars({ n }) {
  return (
    <div style={{ display: "flex", gap: 3 }}>
      {[...Array(5)].map((_, i) => (
        <svg key={i} width="13" height="13" viewBox="0 0 24 24" fill={i < n ? "#C8960C" : "#E5DDD0"}>
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
        </svg>
      ))}
    </div>
  );
}

export default function ProductCard({ p, i, addToCart }) {
  const [hover, setHover] = useState(false);
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    addToCart(p);
    setAdded(true);
    setTimeout(() => setAdded(false), 2200);
  };

  return (
    <div
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        background: "#fff",
        borderRadius: 20,
        overflow: "hidden",
        cursor: "pointer",
        border: "1px solid rgba(200,150,12,0.12)",
        boxShadow: hover ? "0 20px 56px rgba(13,11,8,0.14)" : "0 2px 12px rgba(13,11,8,0.06)",
        transform: hover ? "translateY(-6px)" : "translateY(0)",
        transition: "all 0.38s cubic-bezier(0.4, 0, 0.2, 1)",
        animation: `fadeUp 0.6s ease-out ${i * 0.08}s both`,
      }}>

      {/* Image */}
      <div style={{ position: "relative", height: 230, overflow: "hidden" }}>
        <img src={p.image} alt={p.name} style={{
          width: "100%", height: "100%", objectFit: "cover",
          transition: "transform 0.6s ease",
          transform: hover ? "scale(1.06)" : "scale(1)",
        }} />
        {/* Subtle gradient */}
        <div style={{
          position: "absolute", inset: 0,
          background: "linear-gradient(to top, rgba(13,11,8,0.5) 0%, transparent 50%)",
        }} />

        {/* Badge */}
        <div style={{ position: "absolute", top: 14, left: 14 }}>
          <span style={{
            padding: "5px 12px", borderRadius: 100,
            fontSize: 9, fontWeight: 700, letterSpacing: "0.12em",
            textTransform: "uppercase", color: "#fff",
            background: p.badgeColor,
          }}>{p.badge}</span>
        </div>

        {/* Urdu name on image */}
        <div style={{
          position: "absolute", bottom: 14, left: 14, right: 14,
          display: "flex", justifyContent: "space-between", alignItems: "flex-end",
        }}>
          <h3 style={{
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontSize: 22, fontWeight: 600, color: "#fff",
            lineHeight: 1.1,
            textShadow: "0 2px 8px rgba(0,0,0,0.3)",
          }}>{p.name}</h3>
          <span style={{
            fontFamily: "Georgia, serif", direction: "rtl",
            fontSize: 13, color: "rgba(255,255,255,0.8)",
            fontStyle: "italic",
          }}>{p.urdu}</span>
        </div>
      </div>

      {/* Content */}
      <div style={{ padding: "18px 20px 20px" }}>
        {/* Stars + origin */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
          <Stars n={p.stars} />
          <span style={{ fontSize: 11, color: "#7A6A52", display: "flex", alignItems: "center", gap: 4 }}>
            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>
            {p.origin}
          </span>
        </div>

        <p style={{ fontSize: 13, color: "#7A6A52", lineHeight: 1.7, marginBottom: 14 }}>
          {p.descEn}
        </p>

        {/* Two key specs */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginBottom: 16 }}>
          {[{ l: "Season", v: p.season }, { l: "Taste Profile", v: p.taste }].map(it => (
            <div key={it.l} style={{
              padding: "9px 12px", borderRadius: 10,
              background: "#FAF7F2",
              border: "1px solid rgba(200,150,12,0.10)",
            }}>
              <p style={{ fontSize: 9, color: "#B0A090", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 3 }}>{it.l}</p>
              <p style={{ fontSize: 12, fontWeight: 600, color: "#2A2218" }}>{it.v}</p>
            </div>
          ))}
        </div>

        {/* Price + CTA */}
        <div style={{
          display: "flex", justifyContent: "space-between", alignItems: "center",
          paddingTop: 14, borderTop: "1px solid #F2EDE4",
          gap: 12,
        }}>
          <div>
            {p.price ? (
              <>
                <span style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: 26, fontWeight: 700, color: "#C8960C",
                }}>Rs. {p.price.toLocaleString()}</span>
                <span style={{ fontSize: 11, color: "#B0A090", marginLeft: 5 }}>/ 8kg box</span>
              </>
            ) : (
              <span style={{ fontSize: 13, fontWeight: 600, color: "#7A6A52" }}>Price on request</span>
            )}
          </div>

          <button onClick={handleAdd} style={{
            padding: "10px 18px", borderRadius: 10, border: "none", cursor: "pointer",
            fontFamily: "inherit", fontWeight: 600, fontSize: 12, color: "#fff",
            background: added ? "#16A34A" : "#C8960C",
            transition: "all 0.28s ease",
            transform: added ? "scale(0.97)" : "scale(1)",
            whiteSpace: "nowrap",
          }}
            onMouseEnter={e => { if (!added) e.currentTarget.style.background = "#9A7209"; }}
            onMouseLeave={e => { if (!added) e.currentTarget.style.background = "#C8960C"; }}
          >
            {added ? (
              <span style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M20 6L9 17l-5-5"/></svg>
                Added
              </span>
            ) : "Add to Cart"}
          </button>
        </div>
      </div>
    </div>
  );
}