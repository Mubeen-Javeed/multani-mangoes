import { useState } from "react";
import { products, IMGS } from "../data";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", phone: "", city: "", variety: "", qty: "", msg: "" });
  const [sent, setSent] = useState(false);

  const handle = e => setForm(v => ({ ...v, [e.target.name]: e.target.value }));

  const submit = () => {
    if (!form.name || !form.phone) return alert("Naam aur phone number zaroor bharein!");
    const txt = `Assalam o Alaikum!%0ANaam: ${form.name}%0APhone: ${form.phone}%0AShehar: ${form.city}%0AVariety: ${form.variety}%0AQuantity: ${form.qty}%0AMessage: ${form.msg}`;
    window.open(`https://wa.me/923001234567?text=${txt}`, "_blank");
    setSent(true);
  };

  return (
    <div style={{ paddingTop: 72 }}>
      {/* Hero */}
      <div style={{ padding: "80px 24px 60px", background: "linear-gradient(135deg,#0e0a04,#1a1106)", textAlign: "center", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, fontSize: 180, opacity: 0.03, display: "flex", alignItems: "center", justifyContent: "center", userSelect: "none" }}>📞</div>
        <div style={{ position: "relative", zIndex: 1 }}>
          <span className="section-label" style={{ background: "rgba(212,137,10,0.15)", borderColor: "rgba(212,137,10,0.3)" }}>📞 Contact Us</span>
          <h1 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "clamp(36px,5vw,58px)", fontWeight: 700, color: "#fff", marginBottom: 14 }}>Rabta Karein</h1>
          <p style={{ color: "#6b5438", fontSize: 15, maxWidth: 440, margin: "0 auto" }}>Order dein ya koi sawaal ho — hum hamesha available hain aapke liye</p>
        </div>
      </div>

      {/* Main content */}
      <section style={{ padding: "64px 24px 80px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, alignItems: "start" }} className="contact-grid">
          {/* Order Form */}
          <div>
            <h2 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 32, fontWeight: 700, color: "#1a1106", marginBottom: 28 }}>Order Form 📋</h2>

            {sent ? (
              <div style={{ textAlign: "center", padding: "60px 24px", borderRadius: 24, background: "#f0fdf4", border: "1.5px solid #bbf7d0" }}>
                <div style={{ fontSize: 56, marginBottom: 16 }}>✅</div>
                <h3 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 22, fontWeight: 700, color: "#15803d", marginBottom: 8 }}>WhatsApp khul gaya!</h3>
                <p style={{ color: "#166534", fontSize: 14 }}>Aapka message send karein — hum jald jawab dein ge InshAllah.</p>
                <button onClick={() => setSent(false)} style={{ marginTop: 20, padding: "10px 24px", borderRadius: 50, border: "none", background: "#16a34a", color: "#fff", fontWeight: 700, fontSize: 13, cursor: "pointer", fontFamily: "inherit" }}>Dobara Bhejein</button>
              </div>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
                {[["name", "text", "Aapka Naam *", "Naam yahan likhein"],
                  ["phone", "tel", "Phone Number *", "03XX-XXXXXXX"],
                  ["city", "text", "Aapka Shehar", "Lahore, Karachi, Islamabad..."],
                ].map(([name, type, label, ph]) => (
                  <div key={name}>
                    <label className="form-label">{label}</label>
                    <input type={type} name={name} value={form[name]} onChange={handle} placeholder={ph} className="form-field" />
                  </div>
                ))}

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
                  <div>
                    <label className="form-label">Variety</label>
                    <select name="variety" value={form.variety} onChange={handle} className="form-field">
                      <option value="">Choose Variety</option>
                      {products.map(p => <option key={p.id} value={p.name}>{p.emoji} {p.name}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="form-label">Quantity</label>
                    <select name="qty" value={form.qty} onChange={handle} className="form-field">
                      <option value="">Select</option>
                      {["1 Box (8kg)", "2 Boxes (16kg)", "3 Boxes (24kg)", "5 Boxes (40kg)", "10+ Boxes (Wholesale)"].map(q => (
                        <option key={q} value={q}>{q}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="form-label">Message</label>
                  <textarea name="msg" value={form.msg} onChange={handle} placeholder="Koi sawaal ya khaas request..." rows={4} className="form-field" style={{ resize: "none" }} />
                </div>

                <button onClick={submit} className="btn btn-wa" style={{ justifyContent: "center", width: "100%", padding: "16px" }}>
                  📱 WhatsApp pe Order Karein
                </button>
              </div>
            )}
          </div>

          {/* Info side */}
          <div>
            <h2 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 32, fontWeight: 700, color: "#1a1106", marginBottom: 28 }}>Hamare Baare Mein 📍</h2>
            <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 32 }}>
              {[["📍", "Location", "Multan, Punjab, Pakistan"],
                ["📱", "WhatsApp", "0300-XXXXXXX"],
                ["📧", "Email", "info@multanimangoes.pk"],
                ["🕐", "Available", "24/7 WhatsApp Support"],
                ["🚚", "Delivery", "Poora Pakistan — 24-48 ghante"],
                ["💳", "Payment", "EasyPaisa | JazzCash | Bank Transfer"],
              ].map(([ic, l, v]) => (
                <div key={l} style={{ display: "flex", alignItems: "flex-start", gap: 14, padding: "14px 16px", borderRadius: 16, background: "#faf8f2", border: "1px solid #f0e8d8" }}>
                  <span style={{ fontSize: 22 }}>{ic}</span>
                  <div>
                    <p style={{ fontSize: 10, fontWeight: 800, color: "#d4890a", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 2 }}>{l}</p>
                    <p style={{ fontSize: 14, fontWeight: 600, color: "#2c1a06" }}>{v}</p>
                  </div>
                </div>
              ))}
            </div>

            <div style={{ borderRadius: 22, overflow: "hidden", boxShadow: "0 12px 40px rgba(0,0,0,0.1)", aspectRatio: "4/3" }}>
              <img src={IMGS.orchard2} alt="Our Farm" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            </div>
          </div>
        </div>
      </section>

      <style>{`@media(max-width:768px){.contact-grid{grid-template-columns:1fr!important}}`}</style>
    </div>
  );
}
