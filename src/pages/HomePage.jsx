import { useRef } from "react";
import { products, testimonials, IMGS, VIDS } from "../data";
import ProductCard from "../components/ProductCard";

function Stars({ n }) {
  return <div style={{ display: "flex", gap: 2 }}>{[...Array(n)].map((_, i) => <span key={i} style={{ color: "#f59e0b", fontSize: 14 }}>★</span>)}</div>;
}

export default function HomePage({ navigate, addToCart }) {
  const videoRef = useRef(null);

  return (
    <div>
      {/* ── HERO ────────────────────────────────────────── */}
      <section style={{
        minHeight: "100vh", position: "relative", overflow: "hidden",
        display: "flex", alignItems: "center", justifyContent: "center",
        background: "linear-gradient(150deg, #1a0e00 0%, #2d1a05 50%, #1a0e00 100%)",
      }}>
        {/* Background video */}
        <video ref={videoRef} autoPlay muted loop playsInline
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", opacity: 0.22, zIndex: 0 }}>
          <source src={VIDS.videoOrchard1} type="video/mp4" />
        </video>

        {/* Overlay gradient */}
        <div style={{ position: "absolute", inset: 0, zIndex: 1, background: "linear-gradient(135deg, rgba(26,14,0,0.75) 0%, rgba(26,14,0,0.45) 60%, rgba(192,57,43,0.25) 100%)" }} />

        {/* Floating mangoes */}
        {[{ top: "15%", left: "5%", d: "0s" }, { top: "20%", right: "7%", d: "1.5s" }, { bottom: "22%", left: "9%", d: "3s" }, { bottom: "18%", right: "5%", d: "0.8s" }].map((m, i) => (
          <div key={i} style={{ position: "absolute", fontSize: 36, opacity: 0.12, userSelect: "none", pointerEvents: "none", animation: `floatMango 7s ease-in-out ${m.d} infinite`, zIndex: 1, ...m }}>🥭</div>
        ))}

        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "100px 24px 60px", position: "relative", zIndex: 2, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 64, alignItems: "center" }}
          className="hero-grid">
          {/* Left */}
          <div style={{ animation: "fadeUp 0.8s ease-out 0.2s both" }}>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(212,137,10,0.15)", border: "1px solid rgba(212,137,10,0.35)", borderRadius: 50, padding: "6px 18px", marginBottom: 28 }}>
              <span style={{ width: 7, height: 7, borderRadius: "50%", background: "#d4890a", display: "inline-block", animation: "pulse-ring 1.8s ease-out infinite" }} />
              <span style={{ fontSize: 11, fontWeight: 800, color: "#d4890a", letterSpacing: "0.12em", textTransform: "uppercase" }}>🌟 Mango Season 2025 — Ab Available!</span>
            </div>

            <h1 style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontWeight: 700, lineHeight: 1.1, marginBottom: 20, fontSize: "clamp(42px,5.5vw,72px)" }}>
              <span style={{ color: "#fff" }}>Multan ke</span><br />
              <span style={{ background: "linear-gradient(135deg, #f59e0b, #dc2626)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Asli Aam</span><br />
              <span style={{ color: "rgba(255,255,255,0.4)", fontSize: "0.45em", fontWeight: 400, fontFamily: "Georgia,serif" }}>ملتانی پریمیم آم — سیدھا باغ سے</span>
            </h1>

            <p style={{ color: "rgba(255,255,255,0.7)", fontSize: 16, lineHeight: 1.8, marginBottom: 36, maxWidth: 480 }}>
              Fresh, chemical-free Sindhri, Chaunsa aur Anwar Ratol mangoes — seedha Multan ke baghaat se aapke ghar tak. 8kg export-quality boxes, poore Pakistan mein delivery.
            </p>

            <div style={{ display: "flex", gap: 14, flexWrap: "wrap", marginBottom: 48 }}>
              <button onClick={() => navigate("products")} className="btn btn-gold" style={{ fontSize: 15, padding: "14px 32px" }}>
                🛒 Products Dekhein
              </button>
              <button onClick={() => navigate("gallery")} className="btn btn-outline" style={{ borderColor: "rgba(212,137,10,0.6)", color: "rgba(255,255,255,0.9)", fontSize: 15, padding: "12px 28px" }}>
                📸 Gallery Dekhein
              </button>
            </div>

            <div style={{ display: "flex", gap: 36 }}>
              {[["500+", "Khush Grahak"], ["15+", "Saal Tajruba"], ["4", "Varieties"], ["100%", "Fresh"]].map(([n, l]) => (
                <div key={l} style={{ textAlign: "center" }}>
                  <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 28, fontWeight: 700, color: "#d4890a" }}>{n}</div>
                  <div style={{ fontSize: 11, color: "rgba(255,255,255,0.5)", marginTop: 2 }}>{l}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — hero image */}
          <div style={{ animation: "fadeUp 0.8s ease-out 0.4s both", position: "relative" }}>
            <div style={{ borderRadius: 28, overflow: "hidden", boxShadow: "0 32px 80px rgba(0,0,0,0.55)", aspectRatio: "4/5", position: "relative" }}>
              <img src={IMGS.treeFruit} alt="Mango Trees" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(192,57,43,0.5) 0%, transparent 55%)" }} />
              {/* Card overlay */}
              <div style={{ position: "absolute", bottom: 20, left: 16, right: 16, background: "rgba(253,248,240,0.95)", backdropFilter: "blur(12px)", borderRadius: 18, padding: "14px 18px", display: "flex", alignItems: "center", gap: 12 }}>
                <span style={{ fontSize: 36 }}>🥭</span>
                <div style={{ flex: 1 }}>
                  <p style={{ fontFamily: "'Cormorant Garamond',serif", fontWeight: 700, fontSize: 15, color: "#1a1106" }}>Seedha Baagh Se</p>
                  <p style={{ fontSize: 11, color: "#8a7155", marginTop: 2 }}>Multan, Punjab, Pakistan</p>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div style={{ fontSize: 10, fontWeight: 800, color: "#dc2626", letterSpacing: "0.1em" }}>LIVE</div>
                  <div>{[...Array(5)].map((_, i) => <span key={i} style={{ color: "#f59e0b", fontSize: 11 }}>★</span>)}</div>
                </div>
              </div>
            </div>

            {/* Floating badge */}
            <div style={{ position: "absolute", top: -16, right: -16, background: "linear-gradient(135deg,#f59e0b,#dc2626)", color: "#fff", borderRadius: 18, padding: "14px 18px", boxShadow: "0 8px 24px rgba(245,158,11,0.45)", animation: "floatMango 4s ease-in-out infinite", textAlign: "center" }}>
              <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 28, fontWeight: 700, lineHeight: 1 }}>4</div>
              <div style={{ fontSize: 10, opacity: 0.9 }}>Varieties</div>
            </div>

            <div style={{ position: "absolute", left: -20, bottom: 100, background: "#fff", borderRadius: 16, padding: "14px 16px", boxShadow: "0 8px 28px rgba(0,0,0,0.15)", animation: "floatMango 5s ease-in-out 1s infinite" }}>
              <div style={{ fontSize: 22, marginBottom: 4 }}>🚚</div>
              <div style={{ fontSize: 13, fontWeight: 800, color: "#1a1106" }}>24-48hr</div>
              <div style={{ fontSize: 10, color: "#8a7155" }}>Delivery</div>
            </div>
          </div>
        </div>

        <style>{`
          @media(max-width:900px) {
            .hero-grid { grid-template-columns: 1fr !important; }
            .hero-grid > div:last-child { display: none; }
          }
        `}</style>
      </section>

      {/* ── MARQUEE ─────────────────────────────────────── */}
      <div style={{ overflow: "hidden", padding: "14px 0", background: "linear-gradient(135deg, #b45309, #dc2626)" }}>
        <div style={{ display: "flex", whiteSpace: "nowrap", animation: "marqueeScroll 24s linear infinite" }}>
          {[...Array(4)].map((_, i) => (
            <span key={i} style={{ color: "rgba(255,255,255,0.92)", fontSize: 12, fontWeight: 700, letterSpacing: "0.08em", paddingRight: 60 }}>
              🥭 FREE DELIVERY — Rs. 5000 se upar orders par &nbsp;•&nbsp; 📦 Export-Quality 8kg Boxes &nbsp;•&nbsp; ✨ 100% Chemical-Free &nbsp;•&nbsp; 🌟 Seedha Multan ke Baghaat Se &nbsp;•&nbsp; 🏆 Premium Since 2010 &nbsp;•&nbsp;
            </span>
          ))}
        </div>
      </div>

      {/* ── PRODUCTS ────────────────────────────────────── */}
      <section style={{ padding: "96px 24px", background: "var(--cream)" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 60 }}>
            <span className="section-label">🥭 Our Collection</span>
            <h2 style={{ fontFamily: "'Cormorant Garamond',Georgia,serif", fontSize: "clamp(32px,4vw,52px)", fontWeight: 700, color: "#1a1106", marginBottom: 12 }}>Premium Mango Varieties</h2>
            <p style={{ color: "#8a7155", fontSize: 15, maxWidth: 480, margin: "0 auto" }}>Multan ki dharti par ugaye gaye, duniya bhar mein pehchaane jaane wale aam</p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 28 }}>
            {products.map((p, i) => <ProductCard key={p.id} p={p} i={i} addToCart={addToCart} />)}
          </div>
        </div>
      </section>

      {/* ── ORCHARD HORIZONTAL SCROLL ───────────────────── */}
      <section style={{ padding: "0 0 80px", background: "var(--cream)" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 24px" }}>
          <h2 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 36, fontWeight: 700, color: "#1a1106", marginBottom: 6 }}>Hamare Baghaat 🌳</h2>
          <p style={{ color: "#8a7155", fontSize: 14, marginBottom: 24 }}>Multan ki zameen par uge yeh khusuboodar aam</p>
          <div style={{ display: "flex", gap: 16, overflowX: "auto", paddingBottom: 16, scrollbarWidth: "none" }}>
            {[
              { src: IMGS.orchard1, label: "Baghaat ka Manzar", type: "img" },
              { src: VIDS.videoOrchard2, label: "Darakhton ki Sair", type: "vid" },
              { src: IMGS.treeFruit, label: "Darakht par Aam", type: "img" },
              { src: VIDS.videoHarvest, label: "Harvest Ka Waqt", type: "vid" },
              { src: IMGS.closeup, label: "Qareeb se Nazar", type: "img" },
              { src: IMGS.evening, label: "Shaam ka Manzar", type: "img" },
              { src: IMGS.storage, label: "Taaza Store", type: "img" },
            ].map((it, i) => (
              <div key={i} style={{ flexShrink: 0, width: 220, height: 300, borderRadius: 20, overflow: "hidden", position: "relative", cursor: "pointer" }}
                className="orchard-scroll-item">
                {it.type === "vid"
                  ? <video autoPlay muted loop playsInline style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.6s ease" }}><source src={it.src} type="video/mp4" /></video>
                  : <img src={it.src} alt={it.label} style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.6s ease" }} />}
                <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(14,10,4,0.65) 0%, transparent 50%)" }} />
                <p style={{ position: "absolute", bottom: 14, left: 14, right: 14, color: "#fff", fontFamily: "'Cormorant Garamond',serif", fontSize: 14, fontWeight: 700 }}>{it.label}</p>
              </div>
            ))}
          </div>
        </div>
        <style>{`.orchard-scroll-item:hover img,.orchard-scroll-item:hover video{transform:scale(1.08)}`}</style>
      </section>

      {/* ── WHY US ──────────────────────────────────────── */}
      <section style={{ padding: "96px 24px", background: "linear-gradient(150deg, #0e0a04, #1a1106, #0e0a04)", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", right: -80, top: "50%", transform: "translateY(-50%)", fontSize: 320, opacity: 0.025, userSelect: "none", pointerEvents: "none" }}>🥭</div>
        <div style={{ maxWidth: 1280, margin: "0 auto", position: "relative", zIndex: 1 }}>
          <div style={{ textAlign: "center", marginBottom: 60 }}>
            <span className="section-label" style={{ background: "rgba(212,137,10,0.15)", borderColor: "rgba(212,137,10,0.3)" }}>🏆 Why Choose Us</span>
            <h2 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "clamp(30px,4vw,48px)", fontWeight: 700, color: "#fff", marginBottom: 12 }}>Hamein Kyun Chunein?</h2>
            <p style={{ color: "#6b5438", fontSize: 15 }}>Multan ke behtareen baghaat se directly aapke ghar tak</p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))", gap: 20 }}>
            {[["🌿", "100% Fresh", "Seedha baagh se katta hua, koi chemicals nahi"],
              ["📦", "Premium Packing", "Export-quality 8kg boxes mein carefully packed"],
              ["🚚", "Fast Delivery", "Poore Pakistan mein 24-48 ghante mein"],
              ["⭐", "Quality Check", "Har aam quality check se guzarta hai"],
              ["🤝", "Direct Farmers", "Koi middleman nahi — sach mein best price"],
              ["💰", "Best Price", "Wholesale aur retail dono available hain"],
            ].map(([ic, t, d]) => (
              <div key={t} style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 18, padding: "28px 22px", textAlign: "center", cursor: "default", transition: "all 0.3s ease" }}
                onMouseEnter={e => { e.currentTarget.style.background = "rgba(212,137,10,0.1)"; e.currentTarget.style.borderColor = "rgba(212,137,10,0.3)"; e.currentTarget.style.transform = "translateY(-6px)"; }}
                onMouseLeave={e => { e.currentTarget.style.background = "rgba(255,255,255,0.04)"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.07)"; e.currentTarget.style.transform = "translateY(0)"; }}>
                <div style={{ fontSize: 36, marginBottom: 14 }}>{ic}</div>
                <h3 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 18, fontWeight: 700, color: "#fff", marginBottom: 8 }}>{t}</h3>
                <p style={{ color: "#6b5438", fontSize: 13, lineHeight: 1.65 }}>{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ────────────────────────────────── */}
      <section style={{ padding: "96px 24px", background: "#fff" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 56 }}>
            <span className="section-label">💬 Reviews</span>
            <h2 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "clamp(28px,4vw,46px)", fontWeight: 700, color: "#1a1106", marginBottom: 8 }}>Grahak Kya Kehte Hain</h2>
            <p style={{ color: "#8a7155", fontSize: 14 }}>Hamare khush grahak ki real reviews</p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 22 }}>
            {testimonials.map(t => (
              <div key={t.name} style={{ background: "#faf8f2", border: "1px solid #f0e8d8", borderRadius: 22, padding: 26, position: "relative", transition: "all 0.3s ease", cursor: "default" }}
                onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-6px)"; e.currentTarget.style.boxShadow = "0 16px 40px rgba(0,0,0,0.09)"; }}
                onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none"; }}>
                <span style={{ position: "absolute", top: 16, right: 16, fontSize: 10, fontWeight: 800, padding: "4px 10px", borderRadius: 50, background: "#fef9ec", color: "#d4890a", border: "1px solid #f0e8d8" }}>🥭 {t.variety}</span>
                <Stars n={t.stars} />
                <p style={{ color: "#5c3d15", fontSize: 13, lineHeight: 1.75, margin: "14px 0 20px", fontStyle: "italic" }}>"{t.text}"</p>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <div style={{ width: 42, height: 42, borderRadius: "50%", background: "linear-gradient(135deg,#f59e0b,#dc2626)", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 800, fontSize: 16 }}>{t.name[0]}</div>
                  <div>
                    <p style={{ fontWeight: 800, fontSize: 13, color: "#1a1106" }}>{t.name}</p>
                    <p style={{ fontSize: 11, color: "#8a7155" }}>📍 {t.city}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ─────────────────────────────────────────── */}
      <section style={{ padding: "96px 24px", textAlign: "center", background: "linear-gradient(135deg, #b45309, #f59e0b 40%, #dc2626)", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", left: -60, top: -60, fontSize: 240, opacity: 0.08, userSelect: "none", pointerEvents: "none" }}>🥭</div>
        <div style={{ position: "absolute", right: -60, bottom: -60, fontSize: 240, opacity: 0.08, userSelect: "none", pointerEvents: "none" }}>🥭</div>
        <div style={{ position: "relative", zIndex: 1, maxWidth: 640, margin: "0 auto" }}>
          <h2 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "clamp(32px,5vw,56px)", fontWeight: 700, color: "#fff", marginBottom: 16 }}>Aaj Hi Order Karein! 🥭</h2>
          <p style={{ color: "rgba(255,255,255,0.92)", fontSize: 17, lineHeight: 1.8, marginBottom: 44 }}>
            Season limited hai — abhi order karein aur fresh mangoes ghar baithay payein. Poore Pakistan mein fast delivery!
          </p>
          <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
            <a href="https://wa.me/923001234567?text=Assalam%20o%20Alaikum!%20Mujhe%20mangoes%20order%20karne%20hain." target="_blank" rel="noreferrer" className="btn btn-wa">
              📱 WhatsApp pe Order Karein
            </a>
            <button onClick={() => navigate("contact")} className="btn" style={{ background: "rgba(255,255,255,0.15)", border: "2px solid rgba(255,255,255,0.6)", color: "#fff", padding: "13px 28px", borderRadius: 50, fontSize: 15, backdropFilter: "blur(8px)" }}>
              📞 Call Karein
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
