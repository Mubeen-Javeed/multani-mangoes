export default function Cart({ open, onClose, cart, remove }) {
  const total = cart.reduce((a, i) => a + (i.price || 3500) * i.qty, 0);
  const waText = cart.map(i => `${i.name} x${i.qty}`).join(", ");

  return (
    <>
      {/* Backdrop */}
      <div onClick={onClose} style={{
        position: "fixed", inset: 0, zIndex: 200,
        background: "rgba(13,11,8,0.5)",
        backdropFilter: "blur(4px)",
        transition: "opacity 0.3s",
        opacity: open ? 1 : 0,
        pointerEvents: open ? "auto" : "none",
      }} />

      {/* Drawer */}
      <div style={{
        position: "fixed", top: 0, right: 0, bottom: 0, zIndex: 201,
        width: 380, background: "#FAF7F2",
        borderLeft: "1px solid rgba(200,150,12,0.12)",
        display: "flex", flexDirection: "column",
        transform: open ? "translateX(0)" : "translateX(100%)",
        transition: "transform 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
        boxShadow: "-12px 0 48px rgba(13,11,8,0.15)",
      }}>
        {/* Header */}
        <div style={{
          padding: "24px 24px 18px",
          borderBottom: "1px solid rgba(200,150,12,0.12)",
          display: "flex", justifyContent: "space-between", alignItems: "center",
        }}>
          <div>
            <h2 style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontWeight: 600, fontSize: 22, color: "#1A1610",
            }}>Your Cart</h2>
            <p style={{ fontSize: 12, color: "#7A6A52", marginTop: 3 }}>
              {cart.length === 0 ? "No items added yet" : `${cart.length} item${cart.length > 1 ? "s" : ""} selected`}
            </p>
          </div>
          <button onClick={onClose} style={{
            width: 36, height: 36, borderRadius: "50%",
            border: "1px solid rgba(200,150,12,0.2)",
            background: "transparent", cursor: "pointer",
            fontSize: 16, color: "#7A6A52",
            display: "flex", alignItems: "center", justifyContent: "center",
            transition: "all 0.2s ease",
          }}
            onMouseEnter={e => { e.currentTarget.style.background = "rgba(200,150,12,0.08)"; e.currentTarget.style.color = "#2A2218"; }}
            onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "#7A6A52"; }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 6L6 18M6 6l12 12"/></svg>
          </button>
        </div>

        {/* Items */}
        <div style={{ flex: 1, overflowY: "auto", padding: "16px" }}>
          {cart.length === 0 ? (
            <div style={{ textAlign: "center", paddingTop: 80, paddingBottom: 40 }}>
              <div style={{ fontSize: 52, marginBottom: 16, opacity: 0.4 }}>🥭</div>
              <p style={{ color: "#7A6A52", fontSize: 14, fontWeight: 500 }}>Your cart is empty</p>
              <p style={{ color: "#B0A090", fontSize: 12, marginTop: 6 }}>Browse our premium mango collection</p>
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {cart.map(item => (
                <div key={item.id} style={{
                  background: "#fff",
                  borderRadius: 14,
                  padding: "14px",
                  border: "1px solid rgba(200,150,12,0.10)",
                  display: "flex", gap: 12, alignItems: "center",
                }}>
                  <img src={item.image} alt={item.name} style={{
                    width: 54, height: 54, borderRadius: 10, objectFit: "cover",
                    border: "1px solid rgba(200,150,12,0.12)",
                  }} />
                  <div style={{ flex: 1 }}>
                    <p style={{ fontWeight: 600, fontSize: 13, color: "#1A1610" }}>{item.name}</p>
                    <p style={{ fontSize: 11, color: "#7A6A52", marginTop: 2 }}>
                      {item.qty} × {item.weight}
                    </p>
                    <p style={{ fontSize: 14, fontWeight: 700, color: "#C8960C", marginTop: 3 }}>
                      Rs. {((item.price || 3500) * item.qty).toLocaleString()}
                    </p>
                  </div>
                  <button onClick={() => remove(item.id)} style={{
                    width: 28, height: 28, borderRadius: "50%",
                    border: "1px solid #FECDCA",
                    background: "#FEF2F2",
                    color: "#DC2626", cursor: "pointer",
                    fontSize: 14, fontWeight: 600,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    transition: "all 0.2s ease",
                  }}
                    onMouseEnter={e => { e.currentTarget.style.background = "#FEE2E2"; }}
                    onMouseLeave={e => { e.currentTarget.style.background = "#FEF2F2"; }}
                  >×</button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && (
          <div style={{ padding: "18px 20px 24px", borderTop: "1px solid rgba(200,150,12,0.12)" }}>
            {/* Order summary */}
            <div style={{ background: "#fff", borderRadius: 12, padding: "12px 16px", marginBottom: 14, border: "1px solid rgba(200,150,12,0.10)" }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                <span style={{ fontSize: 12, color: "#7A6A52" }}>Subtotal</span>
                <span style={{ fontSize: 12, color: "#7A6A52" }}>Rs. {total.toLocaleString()}</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                <span style={{ fontSize: 12, color: "#7A6A52" }}>Delivery</span>
                <span style={{ fontSize: 12, color: total >= 5000 ? "#16A34A" : "#7A6A52" }}>
                  {total >= 5000 ? "Free" : "Calculated at checkout"}
                </span>
              </div>
              {total >= 5000 && (
                <div style={{ fontSize: 10, color: "#16A34A", fontWeight: 600, textAlign: "right", letterSpacing: "0.04em" }}>
                  ✓ You qualify for free delivery
                </div>
              )}
              <div style={{ borderTop: "1px solid #F0E8D8", marginTop: 10, paddingTop: 10, display: "flex", justifyContent: "space-between" }}>
                <span style={{ fontWeight: 600, color: "#1A1610", fontSize: 14 }}>Total</span>
                <span style={{ fontSize: 20, fontWeight: 700, color: "#C8960C", fontFamily: "'Cormorant Garamond', serif" }}>
                  Rs. {total.toLocaleString()}
                </span>
              </div>
            </div>

            <a
              href={`https://wa.me/923001234567?text=Assalam%20o%20Alaikum!%20I%20would%20like%20to%20place%20an%20order:%20${encodeURIComponent(waText)}%0ATotal:%20Rs.%20${total.toLocaleString()}`}
              target="_blank" rel="noreferrer"
              style={{
                display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
                width: "100%", padding: "14px",
                borderRadius: 12, textAlign: "center",
                fontWeight: 600, fontSize: 14, color: "#fff",
                textDecoration: "none",
                background: "#25D366",
                boxShadow: "0 4px 16px rgba(37,211,102,0.3)",
                transition: "all 0.25s ease",
              }}
              onMouseEnter={e => { e.currentTarget.style.background = "#1EB85C"; e.currentTarget.style.transform = "translateY(-1px)"; }}
              onMouseLeave={e => { e.currentTarget.style.background = "#25D366"; e.currentTarget.style.transform = "translateY(0)"; }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
              Place Order via WhatsApp
            </a>
          </div>
        )}
      </div>
    </>
  );
}