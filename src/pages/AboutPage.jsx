import { IMGS } from "../data";

export default function AboutPage({ navigate }) {
  return (
    <div style={{ paddingTop: 72 }}>
      {/* Hero */}
      <div style={{ padding: "80px 24px 60px", background: "linear-gradient(135deg,#1a1106,#2d1f0a)", position: "relative", overflow: "hidden" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 64, alignItems: "center" }} className="about-hero-grid">
          <div style={{ position: "relative", zIndex: 1, animation: "fadeUp 0.7s ease-out both" }}>
            <span className="section-label" style={{ background: "rgba(212,137,10,0.15)", borderColor: "rgba(212,137,10,0.3)" }}>🌿 Our Story</span>
            <h1 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "clamp(34px,4.5vw,58px)", fontWeight: 700, color: "#fff", marginBottom: 20, lineHeight: 1.15 }}>
              Multan ki Mitti ki<br />
              <span style={{ color: "#d4890a" }}>Kahani</span>
            </h1>
            <p style={{ color: "#8a7155", fontSize: 15, lineHeight: 1.85, marginBottom: 16 }}>
              2010 mein ek chhote se baghaat se shuru hui yeh kahani aaj Pakistan ke behtareen mango exporters mein shamil hai. Hamare walid ne yeh khwaab dekha tha ke Multan ke aam duniya tak pahunchein — aaj hum woh khwaab poora kar rahe hain.
            </p>
            <p style={{ color: "#6b5438", fontSize: 13, lineHeight: 1.85 }}>
              Gulf, Europe aur UK mein hamare aam ki bohot demand hai. Lekin hamare liye sab se qeemati baat yeh hai ke har Pakistani ghar mein asli Multani aam ki khusuboo pahunche.
            </p>
          </div>
          <div style={{ borderRadius: 24, overflow: "hidden", boxShadow: "0 24px 60px rgba(0,0,0,0.45)", aspectRatio: "4/3", animation: "fadeUp 0.7s ease-out 0.2s both" }}>
            <img src={IMGS.orchard1} alt="Our Orchard" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          </div>
        </div>
        <style>{`@media(max-width:768px){.about-hero-grid{grid-template-columns:1fr!important}}`}</style>
      </div>

      {/* How we grow */}
      <section style={{ padding: "80px 24px", background: "#fdf8f0" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 64, alignItems: "center" }} className="about-hero-grid">
          <div style={{ borderRadius: 24, overflow: "hidden", boxShadow: "0 16px 48px rgba(0,0,0,0.1)", aspectRatio: "4/3" }}>
            <img src={IMGS.orchard2} alt="Orchard rows" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          </div>
          <div>
            <span className="section-label">🌱 Hamara Tareeqa Kaar</span>
            <h2 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "clamp(28px,3.5vw,44px)", fontWeight: 700, color: "#1a1106", marginBottom: 32 }}>Qudrat Ka Kaam</h2>
            {[["🌿", "Chemical-Free Farming", "Hum koi bhi harmful chemicals use nahi karte. Hamare aam bilkul natural tareeqay se ugte hain — Multan ki mitti ka natural jaadu kaam karta hai."],
              ["💧", "Proper Irrigation", "Multan ki zameen ko sahi miqdar mein pani milta hai — na zyada, na kam. Pani ki barakat se aam mein meethas aur khusuboo badhti hai."],
              ["🌡️", "Climate Care", "Multan ka mausam mangoes ke liye perfect hai — yahan ke aam mein qudrati meethas zyada hoti hai jo kisi aur jagah nahi milti."],
              ["📦", "Careful Harvesting", "Har aam hath se kheencha jata hai — machine se nahi. Iss liye quality guaranteed hai aur koi damage nahi hota."],
            ].map(([ic, t, d]) => (
              <div key={t} style={{ display: "flex", gap: 16, marginBottom: 24 }}>
                <div style={{ width: 48, height: 48, borderRadius: 16, background: "linear-gradient(135deg,#fef3c7,#fde68a)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, flexShrink: 0 }}>{ic}</div>
                <div>
                  <h3 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 18, fontWeight: 700, color: "#1a1106", marginBottom: 4 }}>{t}</h3>
                  <p style={{ color: "#8a7155", fontSize: 13, lineHeight: 1.75 }}>{d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section style={{ padding: "80px 24px", background: "#fff" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 56 }}>
            <span className="section-label">📊 Hamare Nambars</span>
            <h2 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "clamp(28px,3.5vw,44px)", fontWeight: 700, color: "#1a1106" }}>Saaloon ki Mehnat</h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))", gap: 24 }}>
            {[["500+", "Khush Grahak", "Jo baar baar wapas aate hain"],
              ["15+", "Saal Tajruba", "Baghaat mein mehnat ka"],
              ["4", "Premium Varieties", "Export-quality aam ki"],
              ["50+", "Ton Per Season", "Mangoes jo hum harvest karte hain"],
            ].map(([n, t, d]) => (
              <div key={t} style={{ padding: 28, borderRadius: 22, background: "#faf8f2", border: "1px solid #f0e8d8", textAlign: "center", transition: "all 0.3s ease", cursor: "default" }}
                onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-6px)"; e.currentTarget.style.boxShadow = "0 16px 40px rgba(0,0,0,0.08)"; }}
                onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none"; }}>
                <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 44, fontWeight: 700, color: "#d4890a", lineHeight: 1 }}>{n}</div>
                <h3 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 18, fontWeight: 700, color: "#1a1106", margin: "10px 0 6px" }}>{t}</h3>
                <p style={{ fontSize: 12, color: "#8a7155" }}>{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: "64px 24px", textAlign: "center", background: "linear-gradient(135deg,#fdf6e3,#fef9ec)" }}>
        <h2 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "clamp(26px,3.5vw,40px)", fontWeight: 700, color: "#1a1106", marginBottom: 12 }}>Hamse Rabta Karein 🥭</h2>
        <p style={{ color: "#8a7155", fontSize: 15, marginBottom: 28 }}>Order karein ya koi sawaal ho — hum hamesha available hain</p>
        <button onClick={() => navigate("contact")} className="btn btn-gold">📞 Contact Karein</button>
      </section>
    </div>
  );
}
