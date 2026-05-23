import { IMGS } from "../data";

export default function AboutPage({ navigate }) {
  return (
    <div style={{ paddingTop: 72 }}>

      {/* Hero */}
      <div style={{
        padding: "88px 32px 72px",
        background: "#0D0B08",
        position: "relative", overflow: "hidden",
      }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 72, alignItems: "center" }} className="about-hero-grid">
          <div style={{ position: "relative", zIndex: 1, animation: "fadeUp 0.7s ease-out both" }}>
            <span className="label-tag" style={{ background: "rgba(200,150,12,0.12)", borderColor: "rgba(200,150,12,0.25)" }}>
              Our Story
            </span>
            <h1 style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "clamp(36px, 4.5vw, 56px)", fontWeight: 600,
              color: "#fff", marginBottom: 20, lineHeight: 1.1,
            }}>
              From Multan's Soil<br />
              <span style={{ color: "#C8960C", fontStyle: "italic" }}>To Your Table</span>
            </h1>
            <div style={{ width: 48, height: 2, background: "#C8960C", marginBottom: 24 }} />
            <p style={{ color: "#4A3F30", fontSize: 15, lineHeight: 1.9, marginBottom: 18, fontWeight: 300 }}>
              What began in 2010 as a modest family orchard in Multan has grown into one of Pakistan's most trusted mango farms. Our founder's vision was simple — to bring the authentic flavour of Multan's legendary mangoes to every corner of Pakistan, and eventually the world.
            </p>
            <p style={{ color: "#3A3020", fontSize: 13, lineHeight: 1.9, fontWeight: 300 }}>
              Today, our mangoes reach customers in the Gulf, the United Kingdom, and across Europe. But our proudest achievement remains closer to home — delivering genuine, farm-fresh Multani mangoes to Pakistani households who know exactly what real quality tastes like.
            </p>
          </div>

          <div style={{
            borderRadius: 20, overflow: "hidden",
            boxShadow: "0 24px 64px rgba(0,0,0,0.4)",
            aspectRatio: "4/3",
            animation: "fadeUp 0.7s ease-out 0.2s both",
          }}>
            <img src={IMGS.orchard1} alt="Our Orchard" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          </div>
        </div>
        <style>{`@media(max-width:800px){.about-hero-grid{grid-template-columns:1fr!important}}`}</style>
      </div>

      {/* How We Grow */}
      <section style={{ padding: "88px 32px", background: "#FAF7F2" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 72, alignItems: "center" }} className="about-hero-grid">
          <div style={{ borderRadius: 20, overflow: "hidden", boxShadow: "0 16px 48px rgba(13,11,8,0.10)", aspectRatio: "4/3" }}>
            <img src={IMGS.orchard2} alt="Our Orchard Rows" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          </div>

          <div>
            <span className="label-tag">Our Approach</span>
            <h2 style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "clamp(28px, 3.5vw, 44px)", fontWeight: 600,
              color: "#1A1610", marginBottom: 16, lineHeight: 1.15,
            }}>
              The Way We Grow
            </h2>
            <div style={{ width: 48, height: 2, background: "#C8960C", marginBottom: 32 }} />

            {[
              ["🌿", "Chemical-Free Cultivation",  "We never use harmful pesticides or artificial ripening agents. Our mangoes grow the way nature intended — slowly, patiently, and with great care."],
              ["💧", "Precision Irrigation",        "Multan's soil requires careful water management. Our irrigation system delivers the right amount at the right time, enhancing both sweetness and aroma."],
              ["🌡️", "Climate Advantage",           "Multan's extreme summer heat creates the conditions that make our mangoes uniquely sweet. The region's soil and climate are simply unmatched."],
              ["📦", "Hand-Picked Harvesting",       "Every mango is harvested by hand. No machines, no bruising. Our team inspects each fruit individually before it ever reaches a box."],
            ].map(([icon, title, desc]) => (
              <div key={title} style={{ display: "flex", gap: 16, marginBottom: 24 }}>
                <div style={{
                  width: 44, height: 44, borderRadius: 12,
                  background: "rgba(200,150,12,0.10)",
                  border: "1px solid rgba(200,150,12,0.15)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 20, flexShrink: 0,
                }}>{icon}</div>
                <div>
                  <h3 style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: 17, fontWeight: 600, color: "#1A1610", marginBottom: 6,
                  }}>{title}</h3>
                  <p style={{ color: "#7A6A52", fontSize: 13, lineHeight: 1.8, fontWeight: 300 }}>{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section style={{ padding: "88px 32px", background: "#fff" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 56 }}>
            <span className="label-tag">By the Numbers</span>
            <h2 style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "clamp(28px, 3.5vw, 44px)", fontWeight: 600, color: "#1A1610",
            }}>
              15 Years of Excellence
            </h2>
            <div style={{ width: 48, height: 2, background: "#C8960C", margin: "14px auto 0" }} />
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 20 }}>
            {[
              ["500+",  "Satisfied Customers",    "Repeat buyers who order every season"],
              ["15+",   "Years of Experience",    "Growing premium mangoes since 2010"],
              ["4",     "Premium Varieties",      "Carefully selected, export-quality"],
              ["50+",   "Tons Per Season",        "Harvested from our Multan orchards"],
            ].map(([num, title, desc]) => (
              <div key={title} style={{
                padding: "30px 24px", borderRadius: 18,
                background: "#FAF7F2",
                border: "1px solid rgba(200,150,12,0.10)",
                textAlign: "center",
                transition: "all 0.3s ease", cursor: "default",
              }}
                onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = "0 16px 40px rgba(13,11,8,0.08)"; }}
                onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none"; }}
              >
                <div style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: 46, fontWeight: 600, color: "#C8960C", lineHeight: 1,
                }}>{num}</div>
                <h3 style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: 17, fontWeight: 600, color: "#1A1610", margin: "12px 0 6px",
                }}>{title}</h3>
                <p style={{ fontSize: 12, color: "#7A6A52", fontWeight: 300 }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{
        padding: "72px 32px",
        textAlign: "center",
        background: "#FAF7F2",
        borderTop: "1px solid rgba(200,150,12,0.12)",
      }}>
        <h2 style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: "clamp(26px, 3.5vw, 40px)", fontWeight: 600,
          color: "#1A1610", marginBottom: 12,
        }}>
          Ready to Experience the Difference?
        </h2>
        <p style={{ color: "#7A6A52", fontSize: 14, marginBottom: 32, fontWeight: 300 }}>
          Place your order today and receive fresh mangoes at your doorstep within 48 hours.
        </p>
        <button onClick={() => navigate("contact")} className="btn btn-primary">
          Get in Touch
        </button>
      </section>

    </div>
  );
}