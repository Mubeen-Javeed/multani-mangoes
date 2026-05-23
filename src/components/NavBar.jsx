import { useState, useEffect } from "react";

const LINKS = [
  { id: "home", label: "Home" },
  { id: "products", label: "Products" },
  { id: "gallery", label: "Gallery" },
  { id: "about", label: "Our Story" },
  { id: "contact", label: "Contact" },
];

export default function NavBar({ page, navigate, cartCount, openCart }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const go = (p) => {
    navigate(p);
    setMobileOpen(false);
  };

  const navBg = scrolled ? "rgba(250,247,242,0.97)" : "transparent";

  const navTextColor = scrolled ? "#2A2218" : "#fff";
  const navTextMuted = scrolled ? "#7A6A52" : "rgba(255,255,255,0.75)";

  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        background: navBg,
        backdropFilter: scrolled ? "blur(20px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(200,150,12,0.12)" : "none",
        boxShadow: scrolled ? "0 2px 20px rgba(0,0,0,0.06)" : "none",
        transition: "all 0.35s ease",
      }}
    >
      <div
        style={{
          maxWidth: 1280,
          margin: "0 auto",
          padding: "0 32px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          height: 72,
        }}
      >
        {/* Logo */}
        <button
          onClick={() => go("home")}
          style={{
            display: "flex",
            alignItems: "center",
            gap: 14,
            background: "none",
            border: "none",
            cursor: "pointer",
          }}
        >
          <div
            style={{
              width: 40,
              height: 40,
              borderRadius: 12,
              background: "linear-gradient(135deg, #E8B84B, #C8960C)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 20,
            }}
          >
            🥭
          </div>
          <div style={{ textAlign: "left" }}>
            <div
              style={{
                fontFamily: "'Cormorant Garamond', Georgia, serif",
                fontWeight: 600,
                fontSize: 18,
                color: scrolled ? "#1A1610" : "#fff",
                lineHeight: 1.1,
                letterSpacing: "0.01em",
              }}
            >
              Multani Mangoes
            </div>
            <div
              style={{
                fontSize: 9,
                fontWeight: 600,
                letterSpacing: "0.16em",
                textTransform: "uppercase",
                color: "#C8960C",
                lineHeight: 1,
                marginTop: 3,
              }}
            >
              Premium Export Quality
            </div>
          </div>
        </button>

        {/* Desktop Navigation */}
        <div
          className="desktop-nav"
          style={{ display: "flex", alignItems: "center", gap: 2 }}
        >
          {LINKS.map((l) => (
            <button
              key={l.id}
              onClick={() => go(l.id)}
              style={{
                padding: "8px 18px",
                borderRadius: 100,
                border: "none",
                cursor: "pointer",
                fontSize: 13,
                fontWeight: 500,
                fontFamily: "inherit",
                transition: "all 0.22s ease",
                background:
                  page === l.id ? "rgba(200,150,12,0.12)" : "transparent",
                color: page === l.id ? "#C8960C" : navTextMuted,
              }}
              onMouseEnter={(e) => {
                if (page !== l.id)
                  e.currentTarget.style.color = scrolled ? "#2A2218" : "#fff";
              }}
              onMouseLeave={(e) => {
                if (page !== l.id) e.currentTarget.style.color = navTextMuted;
              }}
            >
              {l.label}
            </button>
          ))}
        </div>

        {/* Right Actions */}
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          {/* Cart */}
          <button
            onClick={openCart}
            style={{
              position: "relative",
              display: "flex",
              alignItems: "center",
              gap: 6,
              padding: "8px 16px",
              borderRadius: 100,
              border: "1.5px solid rgba(200,150,12,0.35)",
              background: "rgba(200,150,12,0.07)",
              cursor: "pointer",
              fontSize: 13,
              fontWeight: 500,
              color: "#C8960C",
              fontFamily: "inherit",
              transition: "all 0.22s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "rgba(200,150,12,0.15)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "rgba(200,150,12,0.07)";
            }}
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="9" cy="21" r="1" />
              <circle cx="20" cy="21" r="1" />
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
            </svg>
            <span className="desktop-cta" style={{ fontSize: 13 }}>
              Cart
            </span>
            {cartCount > 0 && (
              <span
                style={{
                  position: "absolute",
                  top: -6,
                  right: -6,
                  width: 18,
                  height: 18,
                  borderRadius: "50%",
                  background: "#C8960C",
                  color: "#fff",
                  fontSize: 9,
                  fontWeight: 700,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                {cartCount}
              </span>
            )}
          </button>

          {/* Order CTA */}
          <button
            onClick={() => go("contact")}
            className="desktop-cta btn btn-primary"
            style={{ padding: "9px 22px", fontSize: 13 }}
          >
            Order Now
          </button>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileOpen((v) => !v)}
            className="mobile-menu-btn"
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              display: "flex",
              flexDirection: "column",
              gap: 5,
              padding: 4,
            }}
          >
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                style={{
                  display: "block",
                  width: 22,
                  height: 1.5,
                  background: scrolled ? "#2A2218" : "#fff",
                  borderRadius: 2,
                  transition: "all 0.25s ease",
                }}
              />
            ))}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div
          style={{
            background: "rgba(250,247,242,0.98)",
            backdropFilter: "blur(20px)",
            borderTop: "1px solid rgba(200,150,12,0.12)",
            padding: "12px 20px 20px",
            animation: "fadeIn 0.2s ease-out",
          }}
        >
          {LINKS.map((l) => (
            <button
              key={l.id}
              onClick={() => go(l.id)}
              style={{
                display: "block",
                width: "100%",
                padding: "12px 16px",
                borderRadius: 12,
                border: "none",
                cursor: "pointer",
                textAlign: "left",
                fontSize: 15,
                fontWeight: 500,
                fontFamily: "inherit",
                marginBottom: 4,
                transition: "all 0.2s ease",
                background:
                  page === l.id ? "rgba(200,150,12,0.10)" : "transparent",
                color: page === l.id ? "#C8960C" : "#2A2218",
              }}
            >
              {l.label}
            </button>
          ))}
          <button
            onClick={() => {
              go("contact");
            }}
            style={{
              display: "block",
              width: "100%",
              padding: "13px 16px",
              borderRadius: 12,
              border: "none",
              cursor: "pointer",
              textAlign: "center",
              fontSize: 14,
              fontWeight: 600,
              fontFamily: "inherit",
              marginTop: 8,
              background: "#C8960C",
              color: "#fff",
            }}
          >
            Order Now
          </button>
        </div>
      )}
    </nav>
  );
}
