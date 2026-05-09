import { useState, useEffect } from "react";

const LINKS = ["home", "products", "gallery", "about", "contact"];

export default function NavBar({ page, navigate, cartCount, openCart }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const go = (p) => { navigate(p); setMobileOpen(false); };

  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
      transition: "all 0.3s ease",
      ...(scrolled ? {
        background: "rgba(253,248,240,0.97)",
        backdropFilter: "blur(20px)",
        borderBottom: "1px solid rgba(212,137,10,0.15)",
        boxShadow: "0 2px 20px rgba(0,0,0,0.06)",
      } : { background: "transparent" }),
    }}>
      {/* Main bar */}
      <div style={{
        maxWidth: 1280, margin: "0 auto", padding: "0 24px",
        display: "flex", alignItems: "center", justifyContent: "space-between",
        height: 72,
      }}>
        {/* Logo */}
        <button onClick={() => go("home")} style={{
          display: "flex", alignItems: "center", gap: 12,
          background: "none", border: "none", cursor: "pointer",
        }}>
          <div style={{
            width: 44, height: 44, borderRadius: 14,
            background: "linear-gradient(135deg, #f59e0b, #dc2626)",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 22, boxShadow: "0 4px 16px rgba(245,158,11,0.35)",
            transition: "transform 0.3s ease",
          }}
            onMouseEnter={e => e.currentTarget.style.transform = "rotate(-8deg) scale(1.1)"}
            onMouseLeave={e => e.currentTarget.style.transform = "rotate(0) scale(1)"}
          >🥭</div>
          <div style={{ textAlign: "left" }}>
            <div style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontWeight: 700, fontSize: 20,
              color: scrolled ? "#1a1106" : "#fff",
              lineHeight: 1, textShadow: scrolled ? "none" : "0 2px 8px rgba(0,0,0,0.3)",
            }}>Multani Mangoes</div>
            <div style={{
              fontSize: 10, fontWeight: 700, letterSpacing: "0.14em",
              textTransform: "uppercase", color: "#d4890a", lineHeight: 1, marginTop: 2,
            }}>Premium · Since 2010</div>
          </div>
        </button>

        {/* Desktop links */}
        <div style={{ display: "flex", alignItems: "center", gap: 4 }} className="desktop-nav">
          {LINKS.map((l) => (
            <button key={l} onClick={() => go(l)} style={{
              padding: "8px 18px", borderRadius: 50, border: "none", cursor: "pointer",
              fontSize: 13, fontWeight: 700, textTransform: "capitalize", fontFamily: "inherit",
              transition: "all 0.25s ease",
              ...(page === l ? {
                background: "linear-gradient(135deg, #d4890a, #c0392b)",
                color: "#fff",
                boxShadow: "0 4px 14px rgba(212,137,10,0.35)",
              } : {
                background: "transparent",
                color: scrolled ? "#5c3d15" : "rgba(255,255,255,0.9)",
              }),
            }}
              onMouseEnter={e => { if (page !== l) e.currentTarget.style.background = "rgba(212,137,10,0.12)"; }}
              onMouseLeave={e => { if (page !== l) e.currentTarget.style.background = "transparent"; }}
            >{l}</button>
          ))}
        </div>

        {/* Right actions */}
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          {/* Cart */}
          <button onClick={openCart} style={{
            position: "relative", display: "flex", alignItems: "center", gap: 6,
            padding: "8px 16px", borderRadius: 50, border: "1.5px solid rgba(212,137,10,0.4)",
            background: "rgba(212,137,10,0.08)", cursor: "pointer",
            fontSize: 13, fontWeight: 700, color: "#d4890a", fontFamily: "inherit",
            transition: "all 0.25s ease",
          }}
            onMouseEnter={e => e.currentTarget.style.background = "rgba(212,137,10,0.18)"}
            onMouseLeave={e => e.currentTarget.style.background = "rgba(212,137,10,0.08)"}
          >
            🛒 <span style={{ display: "none" }} className="cart-label">Cart</span>
            {cartCount > 0 && (
              <span style={{
                position: "absolute", top: -6, right: -6,
                width: 20, height: 20, borderRadius: "50%",
                background: "#dc2626", color: "#fff",
                fontSize: 10, fontWeight: 900,
                display: "flex", alignItems: "center", justifyContent: "center",
              }}>{cartCount}</span>
            )}
          </button>

          {/* Order CTA */}
          <button onClick={() => go("contact")} className="desktop-cta btn btn-gold" style={{
            padding: "10px 20px", fontSize: 13,
            animation: "pulse-ring 2s ease-out infinite",
          }}>
            📞 Order Karein
          </button>

          {/* Mobile hamburger */}
          <button onClick={() => setMobileOpen(v => !v)} className="mobile-menu-btn" style={{
            background: "none", border: "none", cursor: "pointer",
            fontSize: 22, color: scrolled ? "#1a1106" : "#fff",
          }}>☰</button>
        </div>
      </div>

      {/* Mobile dropdown */}
      {mobileOpen && (
        <div style={{
          background: "rgba(253,248,240,0.98)",
          backdropFilter: "blur(20px)",
          borderTop: "1px solid rgba(212,137,10,0.15)",
          padding: "16px",
          animation: "fadeIn 0.2s ease-out",
        }}>
          {LINKS.map((l) => (
            <button key={l} onClick={() => go(l)} style={{
              display: "block", width: "100%",
              padding: "12px 18px", borderRadius: 14,
              border: "none", cursor: "pointer",
              textAlign: "left", fontSize: 15, fontWeight: 700,
              textTransform: "capitalize", fontFamily: "inherit",
              marginBottom: 6,
              transition: "all 0.2s ease",
              ...(page === l ? {
                background: "linear-gradient(135deg, #d4890a, #c0392b)",
                color: "#fff",
              } : {
                background: "rgba(212,137,10,0.06)",
                color: "#2c1a06",
              }),
            }}>{l}</button>
          ))}
        </div>
      )}

      <style>{`
        @media (max-width: 900px) { .desktop-nav { display: none !important; } .desktop-cta { display: none !important; } }
        @media (min-width: 901px) { .mobile-menu-btn { display: none !important; } }
        @media (min-width: 600px) { .cart-label { display: inline !important; } }
      `}</style>
    </nav>
  );
}
