import { useState } from "react";
import { products, IMGS } from "../data";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", phone: "", city: "", variety: "", qty: "", msg: "" });
  const [sent, setSent] = useState(false);

  const handle = e => setForm(v => ({ ...v, [e.target.name]: e.target.value }));

  const submit = () => {
    if (!form.name || !form.phone) {
      alert("Please enter your name and phone number.");
      return;
    }
    const txt = `Assalam o Alaikum!%0AName: ${form.name}%0APhone: ${form.phone}%0ACity: ${form.city}%0AVariety: ${form.variety}%0AQuantity: ${form.qty}%0AMessage: ${form.msg}`;
    window.open(`https://wa.me/923057860083?text=${txt}`, "_blank");
    setSent(true);
  };

  return (
    <div style={{ paddingTop: 72 }}>

      {/* Hero */}
      <div style={{
        padding: "80px 32px 64px",
        background: "#0D0B08",
        textAlign: "center",
        position: "relative", overflow: "hidden",
      }}>
        <div style={{ position: "relative", zIndex: 1 }}>
          <span className="label-tag" style={{ background: "rgba(200,150,12,0.12)", borderColor: "rgba(200,150,12,0.25)" }}>
            Contact Us
          </span>
          <h1 style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "clamp(36px, 5vw, 58px)", fontWeight: 600,
            color: "#fff", marginBottom: 14, lineHeight: 1.1,
          }}>
            Get in Touch
          </h1>
          <div style={{ width: 48, height: 2, background: "#C8960C", margin: "0 auto 18px" }} />
          <p style={{ color: "#4A3F30", fontSize: 14, maxWidth: 420, margin: "0 auto", fontWeight: 300, lineHeight: 1.85 }}>
            Place an order, ask a question, or request wholesale pricing — we respond to every message promptly.
          </p>
        </div>
      </div>

      {/* Content */}
      <section style={{ padding: "64px 32px 88px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 64, alignItems: "start" }} className="contact-grid">

          {/* Order Form */}
          <div>
            <h2 style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: 30, fontWeight: 600, color: "#1A1610", marginBottom: 8,
            }}>Place Your Order</h2>
            <div style={{ width: 48, height: 2, background: "#C8960C", marginBottom: 28 }} />

            {sent ? (
              <div style={{
                textAlign: "center", padding: "56px 24px",
                borderRadius: 18, background: "#F0FDF4",
                border: "1.5px solid #BBF7D0",
              }}>
                <div style={{ fontSize: 48, marginBottom: 16 }}>✅</div>
                <h3 style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: 22, fontWeight: 600, color: "#15803D", marginBottom: 8,
                }}>WhatsApp is Ready</h3>
                <p style={{ color: "#166534", fontSize: 13, lineHeight: 1.75 }}>
                  Your message has been prepared. Simply send it on WhatsApp and we will confirm your order shortly.
                </p>
                <button onClick={() => setSent(false)} style={{
                  marginTop: 20, padding: "10px 24px", borderRadius: 100,
                  border: "none", background: "#16A34A", color: "#fff",
                  fontWeight: 600, fontSize: 13, cursor: "pointer", fontFamily: "inherit",
                }}>Send Another Enquiry</button>
              </div>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>

                {[
                  ["name",  "text", "Full Name *",       "Your name"],
                  ["phone", "tel",  "Phone Number *",    "0300-0000000"],
                  ["city",  "text", "City",              "Lahore, Karachi, Islamabad..."],
                ].map(([name, type, label, placeholder]) => (
                  <div key={name}>
                    <label className="field-label">{label}</label>
                    <input
                      type={type} name={name}
                      value={form[name]} onChange={handle}
                      placeholder={placeholder}
                      className="field"
                    />
                  </div>
                ))}

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
                  <div>
                    <label className="field-label">Variety</label>
                    <select name="variety" value={form.variety} onChange={handle} className="field">
                      <option value="">Select variety</option>
                      {products.map(p => (
                        <option key={p.id} value={p.name}>{p.name}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="field-label">Quantity</label>
                    <select name="qty" value={form.qty} onChange={handle} className="field">
                      <option value="">Select quantity</option>
                      {[
                        "1 Box (8 kg)",
                        "2 Boxes (16 kg)",
                        "3 Boxes (24 kg)",
                        "5 Boxes (40 kg)",
                        "10+ Boxes (Wholesale)",
                      ].map(q => <option key={q} value={q}>{q}</option>)}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="field-label">Additional Notes</label>
                  <textarea
                    name="msg" value={form.msg} onChange={handle}
                    placeholder="Any special requests or questions..."
                    rows={4} className="field"
                    style={{ resize: "none" }}
                  />
                </div>

                <button onClick={submit} className="btn btn-wa" style={{ justifyContent: "center", width: "100%", padding: "15px" }}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                  Send Order via WhatsApp
                </button>

                <p style={{ fontSize: 11, color: "#B0A090", textAlign: "center", fontWeight: 300 }}>
                  Your enquiry will open in WhatsApp. We typically respond within 1 hour.
                </p>
              </div>
            )}
          </div>

          {/* Info */}
          <div>
            <h2 style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: 30, fontWeight: 600, color: "#1A1610", marginBottom: 8,
            }}>Contact Information</h2>
            <div style={{ width: 48, height: 2, background: "#C8960C", marginBottom: 28 }} />

            <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 32 }}>
              {[
                { icon: "📍", label: "Location",         value: "Multan, Punjab, Pakistan" },
                { icon: "📱", label: "WhatsApp",         value: "0305-7860083" },
                { icon: "📧", label: "Email",            value: "info@multanimangoes.pk" },
                { icon: "🕐", label: "Support Hours",    value: "Available 24/7 on WhatsApp" },
                { icon: "🚚", label: "Delivery Time",    value: "24–48 hours nationwide" },
                { icon: "💳", label: "Payment Methods",  value: "EasyPaisa · JazzCash · Bank Transfer" },
              ].map(({ icon, label, value }) => (
                <div key={label} style={{
                  display: "flex", alignItems: "flex-start", gap: 14,
                  padding: "14px 16px", borderRadius: 14,
                  background: "#FAF7F2",
                  border: "1px solid rgba(200,150,12,0.10)",
                }}>
                  <span style={{ fontSize: 20 }}>{icon}</span>
                  <div>
                    <p style={{
                      fontSize: 9, fontWeight: 600, color: "#C8960C",
                      letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 3,
                    }}>{label}</p>
                    <p style={{ fontSize: 13, fontWeight: 500, color: "#2A2218" }}>{value}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Farm image */}
            <div style={{ borderRadius: 18, overflow: "hidden", boxShadow: "0 12px 40px rgba(13,11,8,0.10)", aspectRatio: "16/9" }}>
              <img src={IMGS.orchard2} alt="Our Farm" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            </div>
          </div>
        </div>
      </section>

      <style>{`@media(max-width:800px){.contact-grid{grid-template-columns:1fr!important}}`}</style>
    </div>
  );
}