export default function Footer({ navigate }) {
  const go = (p) => { navigate(p); window.scrollTo({ top: 0, behavior: "smooth" }); };

  return (
    <footer style={{ background: "#0D0B08", padding: "64px 32px 32px" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>

        {/* Top grid */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "2fr 1fr 1fr 1.5fr",
          gap: 48,
          paddingBottom: 48,
          borderBottom: "1px solid rgba(255,255,255,0.06)",
        }} className="footer-grid">

          {/* Brand */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 18 }}>
              <div style={{
                width: 38, height: 38, borderRadius: 10,
                background: "linear-gradient(135deg, #E8B84B, #C8960C)",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 18,
              }}>🥭</div>
              <div>
                <div style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: 18, fontWeight: 600, color: "#fff",
                }}>Multani Mangoes</div>
                <div style={{ fontSize: 9, color: "#C8960C", letterSpacing: "0.14em", textTransform: "uppercase", marginTop: 2 }}>
                  Premium Export Quality
                </div>
              </div>
            </div>
            <p style={{ color: "#4A3F30", fontSize: 13, lineHeight: 1.85, maxWidth: 260, marginBottom: 20 }}>
              Pakistan's finest mangoes — grown in the fertile plains of Multan and delivered fresh to your doorstep. Export quality, direct from the farm.
            </p>
            <p style={{ color: "#2A2218", fontSize: 12, fontFamily: "Georgia, serif", fontStyle: "italic", direction: "rtl", textAlign: "left" }}>
              ملتان کی مٹی کی خوشبو
            </p>
          </div>

          {/* Pages */}
          <div>
            <h4 style={{ fontSize: 10, fontWeight: 600, color: "#C8960C", letterSpacing: "0.14em", textTransform: "uppercase", marginBottom: 20 }}>
              Navigation
            </h4>
            {[["home", "Home"], ["products", "Products"], ["gallery", "Gallery"], ["about", "Our Story"], ["contact", "Contact"]].map(([id, label]) => (
              <button key={id} onClick={() => go(id)} style={{
                display: "block", background: "none", border: "none", cursor: "pointer",
                color: "#4A3F30", fontSize: 13, padding: "5px 0",
                fontFamily: "inherit", transition: "color 0.2s",
                textAlign: "left",
              }}
                onMouseEnter={e => e.currentTarget.style.color = "#C8960C"}
                onMouseLeave={e => e.currentTarget.style.color = "#4A3F30"}
              >{label}</button>
            ))}
          </div>

          {/* Varieties */}
          <div>
            <h4 style={{ fontSize: 10, fontWeight: 600, color: "#C8960C", letterSpacing: "0.14em", textTransform: "uppercase", marginBottom: 20 }}>
              Varieties
            </h4>
            {["Sindhri", "White Chaunsa", "Black Chaunsa", "Anwar Ratol"].map(v => (
              <button key={v} onClick={() => go("products")} style={{
                display: "block", background: "none", border: "none", cursor: "pointer",
                color: "#4A3F30", fontSize: 13, padding: "5px 0",
                fontFamily: "inherit", transition: "color 0.2s",
                textAlign: "left",
              }}
                onMouseEnter={e => e.currentTarget.style.color = "#C8960C"}
                onMouseLeave={e => e.currentTarget.style.color = "#4A3F30"}
              >{v}</button>
            ))}
          </div>

          {/* Contact */}
          <div>
            <h4 style={{ fontSize: 10, fontWeight: 600, color: "#C8960C", letterSpacing: "0.14em", textTransform: "uppercase", marginBottom: 20 }}>
              Get in Touch
            </h4>
            {[
              { icon: "📍", label: "Location", value: "Multan, Punjab, Pakistan" },
              { icon: "📱", label: "WhatsApp", value: "0305-7860083" },
              { icon: "📧", label: "Email", value: "info@multanimangoes.pk" },
              { icon: "🚚", label: "Delivery", value: "Nationwide — 24 to 48 hrs" },
            ].map(({ icon, label, value }) => (
              <div key={label} style={{ marginBottom: 12 }}>
                <p style={{ fontSize: 9, fontWeight: 600, color: "#3A3020", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 2 }}>
                  {label}
                </p>
                <p style={{ color: "#4A3F30", fontSize: 13 }}>{value}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div style={{
          paddingTop: 24,
          display: "flex", flexWrap: "wrap",
          justifyContent: "space-between", alignItems: "center", gap: 12,
        }}>
          <p style={{ color: "#2A2218", fontSize: 12 }}>
            © 2025 Multani Mangoes. All rights reserved.
          </p>
          <div style={{ display: "flex", gap: 24 }}>
            {[["Facebook", "#"], ["Instagram", "#"], ["WhatsApp", `https://wa.me/923001234567`]].map(([name, href]) => (
              <a key={name} href={href} target="_blank" rel="noreferrer" style={{
                color: "#2A2218", fontSize: 12, textDecoration: "none",
                transition: "color 0.2s",
              }}
                onMouseEnter={e => e.currentTarget.style.color = "#C8960C"}
                onMouseLeave={e => e.currentTarget.style.color = "#2A2218"}
              >{name}</a>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .footer-grid { grid-template-columns: 1fr 1fr !important; }
        }
        @media (max-width: 600px) {
          .footer-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </footer>
  );
}