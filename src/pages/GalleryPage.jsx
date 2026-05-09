import { useState } from "react";
import { galleryItems } from "../data";

export default function GalleryPage() {
  const [selected, setSelected] = useState(null);

  return (
    <div style={{ paddingTop: 72 }}>
      {/* Hero */}
      <div style={{ padding: "80px 24px 60px", background: "linear-gradient(135deg,#0e0a04,#1a1106)", textAlign: "center", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, fontSize: 180, opacity: 0.03, display: "flex", alignItems: "center", justifyContent: "center", userSelect: "none", pointerEvents: "none" }}>🥭</div>
        <div style={{ position: "relative", zIndex: 1 }}>
          <span className="section-label" style={{ background: "rgba(212,137,10,0.15)", borderColor: "rgba(212,137,10,0.3)" }}>📸 Gallery</span>
          <h1 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "clamp(36px,5vw,60px)", fontWeight: 700, color: "#fff", marginBottom: 14 }}>Hamare Baghaat Ki Gallery</h1>
          <p style={{ color: "#6b5438", fontSize: 15, maxWidth: 480, margin: "0 auto" }}>Multan ki zameen par ugaye hue behtareen aam — direct seedha baghaat se</p>
        </div>
      </div>

      {/* Masonry Grid */}
      <section style={{ padding: "60px 24px 80px", maxWidth: 1280, margin: "0 auto" }}>
        <div style={{ columns: "1", columnGap: 20 }} className="gallery-masonry">
          {galleryItems.map((item, i) => (
            <div key={i} onClick={() => setSelected(item)}
              style={{ breakInside: "avoid", marginBottom: 20, borderRadius: 18, overflow: "hidden", cursor: "pointer", position: "relative" }}
              className="gallery-item">
              {item.type === "video"
                ? <video src={item.src} autoPlay muted loop playsInline style={{ width: "100%", display: "block", transition: "transform 0.6s ease" }} />
                : <img src={item.src} alt={item.title} style={{ width: "100%", display: "block", transition: "transform 0.6s ease" }} />}
              {/* Overlay */}
              <div className="gallery-overlay">
                <div>
                  <h3 style={{ color: "#fff", fontFamily: "'Cormorant Garamond',serif", fontSize: 16, fontWeight: 700 }}>{item.title}</h3>
                  <p style={{ color: "rgba(255,255,255,0.7)", fontSize: 12, marginTop: 4 }}>{item.desc}</p>
                </div>
              </div>
              {item.type === "video" && (
                <div style={{ position: "absolute", top: 12, right: 12, background: "rgba(14,10,4,0.6)", backdropFilter: "blur(4px)", borderRadius: 8, padding: "4px 10px", fontSize: 11, color: "#fff", fontWeight: 700 }}>▶ Video</div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Lightbox */}
      {selected && (
        <div onClick={() => setSelected(null)} style={{ position: "fixed", inset: 0, zIndex: 300, display: "flex", alignItems: "center", justifyContent: "center", padding: 24, background: "rgba(0,0,0,0.92)", backdropFilter: "blur(10px)", animation: "fadeIn 0.2s ease-out" }}>
          <div style={{ position: "relative", maxWidth: 900, width: "100%" }} onClick={e => e.stopPropagation()}>
            {selected.type === "video"
              ? <video src={selected.src} autoPlay controls style={{ width: "100%", maxHeight: "78vh", borderRadius: 18, objectFit: "contain" }} />
              : <img src={selected.src} alt={selected.title} style={{ width: "100%", maxHeight: "78vh", objectFit: "contain", borderRadius: 18, boxShadow: "0 32px 80px rgba(0,0,0,0.6)" }} />}
            <div style={{ marginTop: 16, textAlign: "center" }}>
              <h3 style={{ color: "#fff", fontFamily: "'Cormorant Garamond',serif", fontSize: 22, fontWeight: 700 }}>{selected.title}</h3>
              <p style={{ color: "rgba(255,255,255,0.6)", fontSize: 13, marginTop: 4 }}>{selected.desc}</p>
            </div>
            <button onClick={() => setSelected(null)} style={{ position: "absolute", top: -16, right: -16, width: 40, height: 40, borderRadius: "50%", border: "none", background: "rgba(255,255,255,0.12)", color: "#fff", fontSize: 18, cursor: "pointer", backdropFilter: "blur(8px)" }}>✕</button>
          </div>
        </div>
      )}

      <style>{`
        @media(min-width:600px) { .gallery-masonry { columns: 2 !important; } }
        @media(min-width:1024px) { .gallery-masonry { columns: 3 !important; } }
      `}</style>
    </div>
  );
}
