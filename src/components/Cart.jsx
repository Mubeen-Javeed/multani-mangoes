export default function Cart({ open, onClose, cart, remove }) {
  const total = cart.reduce((a, i) => a + (i.price || 3500) * i.qty, 0);
  const waText = cart.map(i => `${i.name} x${i.qty}`).join(", ");

  return (
    <>
      <div onClick={onClose} style={{
        position: "fixed", inset: 0, zIndex: 200,
        background: "rgba(14,10,4,0.55)", backdropFilter: "blur(4px)",
        transition: "opacity 0.3s",
        opacity: open ? 1 : 0, pointerEvents: open ? "auto" : "none",
      }} />
      <div style={{
        position: "fixed", top: 0, right: 0, bottom: 0, zIndex: 201,
        width: 360, background: "#fdf8f0",
        borderRadius: "24px 0 0 24px",
        boxShadow: "-8px 0 40px rgba(0,0,0,0.18)",
        display: "flex", flexDirection: "column",
        transform: open ? "translateX(0)" : "translateX(100%)",
        transition: "transform 0.45s cubic-bezier(0.34,1.56,0.64,1)",
      }}>
        <div style={{ padding: "24px 24px 16px", borderBottom: "1px solid rgba(212,137,10,0.15)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <h2 style={{ fontFamily: "'Cormorant Garamond',Georgia,serif", fontWeight: 700, fontSize: 22, color: "#1a1106" }}>🛒 Aapka Cart</h2>
            <p style={{ fontSize: 12, color: "#8a7155", marginTop: 2 }}>{cart.length} items</p>
          </div>
          <button onClick={onClose} style={{ width: 36, height: 36, borderRadius: "50%", border: "none", background: "#f0e8d8", cursor: "pointer", fontSize: 16, color: "#5c3d15" }}>✕</button>
        </div>

        <div style={{ flex: 1, overflowY: "auto", padding: 16, display: "flex", flexDirection: "column", gap: 12 }}>
          {cart.length === 0 ? (
            <div style={{ textAlign: "center", paddingTop: 80 }}>
              <div style={{ fontSize: 56, marginBottom: 16 }}>🥭</div>
              <p style={{ color: "#8a7155", fontSize: 14 }}>Cart khali hai</p>
              <p style={{ color: "#d4890a", fontSize: 12, marginTop: 4 }}>Products add karein!</p>
            </div>
          ) : cart.map(item => (
            <div key={item.id} style={{ background: "#fff", borderRadius: 16, padding: 14, border: "1px solid rgba(212,137,10,0.12)", display: "flex", gap: 12, alignItems: "center" }}>
              <img src={item.image} alt={item.name} style={{ width: 56, height: 56, borderRadius: 12, objectFit: "cover" }} />
              <div style={{ flex: 1 }}>
                <p style={{ fontWeight: 700, fontSize: 13, color: "#1a1106" }}>{item.name}</p>
                <p style={{ fontSize: 11, color: "#8a7155", marginTop: 2 }}>{item.qty} × {item.weight}</p>
                <p style={{ fontSize: 14, fontWeight: 800, color: item.accent, marginTop: 2 }}>
                  Rs. {((item.price || 3500) * item.qty).toLocaleString()}
                </p>
              </div>
              <button onClick={() => remove(item.id)} style={{ width: 28, height: 28, borderRadius: "50%", border: "none", background: "#fef2f2", color: "#dc2626", cursor: "pointer", fontSize: 14, fontWeight: 700 }}>×</button>
            </div>
          ))}
        </div>

        {cart.length > 0 && (
          <div style={{ padding: "16px 24px 24px", borderTop: "1px solid rgba(212,137,10,0.15)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 14 }}>
              <span style={{ fontWeight: 600, color: "#5c3d15" }}>Total:</span>
              <span style={{ fontSize: 22, fontWeight: 900, color: "#d4890a", fontFamily: "'Cormorant Garamond',serif" }}>Rs. {total.toLocaleString()}</span>
            </div>
            <a href={`https://wa.me/923001234567?text=Assalam%20o%20Alaikum!%20Mujhe%20order%20karna%20hai:%20${encodeURIComponent(waText)}`}
              target="_blank" rel="noreferrer"
              style={{ display: "block", width: "100%", padding: "14px", borderRadius: 16, textAlign: "center", fontWeight: 800, fontSize: 14, color: "#fff", textDecoration: "none", background: "linear-gradient(135deg,#25d366,#128c7e)", boxShadow: "0 6px 20px rgba(37,211,102,0.35)" }}>
              📱 WhatsApp pe Order Karein
            </a>
          </div>
        )}
      </div>
    </>
  );
}
