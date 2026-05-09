export default function Footer({ navigate }) {
  const go = (p) => {
    navigate(p);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  return (
    <footer style={{ background: "#0a0701", padding: "60px 24px 32px" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))",
            gap: 40,
            paddingBottom: 40,
            borderBottom: "1px solid rgba(255,255,255,0.06)",
          }}
        >
          <div style={{ gridColumn: "span 2" }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                marginBottom: 16,
              }}
            >
              <span style={{ fontSize: 36 }}>🥭</span>
              <div>
                <div
                  style={{
                    fontFamily: "'Cormorant Garamond',serif",
                    fontSize: 22,
                    fontWeight: 700,
                    color: "#fff",
                  }}
                >
                  Multani Mangoes
                </div>
                <div
                  style={{
                    fontSize: 10,
                    color: "#d4890a",
                    letterSpacing: "0.14em",
                    textTransform: "uppercase",
                  }}
                >
                  Premium Exports Since 2010
                </div>
              </div>
            </div>
            <p
              style={{
                color: "#6b5438",
                fontSize: 13,
                lineHeight: 1.8,
                maxWidth: 280,
                marginBottom: 8,
              }}
            >
              Multan ki mitti ki barkat — asli aam, direct baagh se aapke ghar
              tak. Export quality, desi price.
            </p>
            <p
              style={{
                color: "#4a3520",
                fontSize: 13,
                fontStyle: "italic",
                fontFamily: "Georgia,serif",
              }}
            >
              ملتان کی مٹی کی خوشبو
            </p>
          </div>

          <div>
            <h4
              style={{
                fontSize: 10,
                fontWeight: 800,
                color: "#d4890a",
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                marginBottom: 18,
              }}
            >
              Pages
            </h4>
            {["home", "products", "gallery", "about", "contact"].map((p) => (
              <button
                key={p}
                onClick={() => go(p)}
                style={{
                  display: "block",
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  color: "#6b5438",
                  fontSize: 13,
                  padding: "5px 0",
                  textTransform: "capitalize",
                  fontFamily: "inherit",
                  transition: "color 0.2s",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#d4890a")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "#6b5438")}
              >
                → {p.charAt(0).toUpperCase() + p.slice(1)}
              </button>
            ))}
          </div>

          <div>
            <h4
              style={{
                fontSize: 10,
                fontWeight: 800,
                color: "#d4890a",
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                marginBottom: 18,
              }}
            >
              Rabta
            </h4>
            {[
              ["📍", "Multan, Punjab, Pakistan"],
              ["📱", "0305-7860083"],
              ["📧", "info@multanimangoes.pk"],
              ["🕐", "24/7 WhatsApp Support"],
              ["🚚", "Poora Pakistan Delivery"],
            ].map(([ic, v]) => (
              <p
                key={v}
                style={{ color: "#6b5438", fontSize: 12, padding: "4px 0" }}
              >
                {ic} {v}
              </p>
            ))}
          </div>
        </div>

        <div
          style={{
            paddingTop: 24,
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 12,
          }}
        >
          <p style={{ color: "#4a3520", fontSize: 12 }}>
            © 2025 Multani Mangoes. Tamam huqooq mahfooz hain. 🥭
          </p>
          <div style={{ display: "flex", gap: 20 }}>
            {["🌐 Facebook", "📷 Instagram", "💬 WhatsApp"].map((s) => (
              <a
                key={s}
                href="#"
                style={{
                  color: "#4a3520",
                  fontSize: 12,
                  textDecoration: "none",
                  transition: "color 0.2s",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#d4890a")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "#4a3520")}
              >
                {s}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
