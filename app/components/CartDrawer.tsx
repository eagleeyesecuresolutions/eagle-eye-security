"use client";

import { useCart } from "../context/CartContext";

export default function CartDrawer() {
  const { items, isOpen, closeCart, removeItem, updateQty } = useCart();

  // Build WhatsApp message from cart
const buildWhatsAppMessage = () => {
let message = "Hello Eagle Eye Secure Solutions,%0A%0A";
message += "I am interested in the following products:%0A";

items.forEach((item) => {
message += `• ${item.name} × ${item.qty}%0A`;
});

message += "%0AKindly share the product details, pricing, and availability.,%0A";
message += "%0APlease contact me regarding this inquiry.";

return message;

};

// Build Email body from cart
const buildEmailBody = () => {
  let body = "Hello Eagle Eye Secure Solutions,\n\n";
  body += "I am interested in the following products:\n";

  items.forEach((item) => {
    body += `• ${item.name} × ${item.qty}\n`;
  });
body += "\nKindly share the product details, pricing, and availability.";
body += "\nPlease contact me regarding this inquiry.";
  return body;
};
  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div
          className="cart-overlay"
          onClick={closeCart}
        />
      )}

      {/* Drawer */}
      <aside className={`cart-drawer ${isOpen ? "open" : ""}`}>
        <div className="cart-header">
          <h3>Your Enquiry</h3>
          <button onClick={closeCart} className="cart-close">
            ✕
          </button>
        </div>

        <div className="cart-body">
          {items.length === 0 && (
            <p className="cart-empty">No items added yet</p>
          )}

          {items.map((item) => (
            <div key={item.id} className="cart-item">
              <div className="cart-item-info">
                <span className="cart-item-name">{item.name}</span>
                <span className="cart-item-type">{item.type}</span>
              </div>

              <div className="cart-item-actions">
                <button onClick={() => updateQty(item.id, item.qty - 1)}>
                  −
                </button>
                <span>{item.qty}</span>
                <button onClick={() => updateQty(item.id, item.qty + 1)}>
                  +
                </button>

                <button
                  className="cart-remove"
                  onClick={() => removeItem(item.id)}
                >
                  Remove
                </button>
              </div>

              {/* Divider line */}
              <div className="cart-divider" />
            </div>
          ))}
        </div>

    <div className="cart-footer">
  {items.length === 0 ? (
    /* EMPTY CART STATE */
    <p className="cart-empty-note">
      Add products to your cart to send an enquiry.
    </p>
  ) : (
    <>
      {/* WhatsApp Enquiry */}
      <a
        className="cart-cta whatsapp"
        href={`https://wa.me/918919276612?text=${buildWhatsAppMessage()}`}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => {
          if ((window as any).gtag) {
            (window as any).gtag("event", "enquiry_click", {
              event_category: "enquiry",
              event_label: "whatsapp_cart",
            });
          }
        }}
      >
        <img src="/icons/whatsapp.png" alt="WhatsApp" />
        Enquire on WhatsApp
      </a>

      {/* Email Enquiry */}
      <a
        className="cart-cta email"
        href={`mailto:rafeeqrazamd@gmail.com?subject=CCTV Enquiry&body=${encodeURIComponent(
          buildEmailBody()
        )}`}
        onClick={() => {
          if ((window as any).gtag) {
            (window as any).gtag("event", "enquiry_click", {
              event_category: "enquiry",
              event_label: "email_cart",
            });
          }
        }}
      >
        <img src="/icons/email.png" alt="Email" />
        Enquire via Email
      </a>
    </>
  )}
</div>
      </aside>
    </>
  );
}