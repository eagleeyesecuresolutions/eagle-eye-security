"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useCart } from "../context/CartContext";

export default function Header() {
  const pathname = usePathname();
  const { items, openCart } = useCart();

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Services", href: "/services" },
    { name: "Products", href: "/products" },
    { name: "Gallery", href: "/gallery" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <header className="site-header">
      {/* ===== TOP ROW ===== */}
      <div className="header-top">
        {/* LOGO + BRAND */}
        <Link href="/" className="header-brand">
          <Image
            src="/logo.png"
            alt="Eagle Eye Secure Solutions"
            width={48}
            height={48}
          />
          <span className="brand-name">
            Eagle Eye Secure Solutions
          </span>
        </Link>

        {/* ACTIONS */}
        <div className="header-actions">
          <button className="cart-btn" onClick={openCart}>
            🛒
            {items.length > 0 && (
              <span className="cart-badge">{items.length}</span>
            )}
          </button>

          <a
            href="https://wa.me/918919276612"
            className="header-enquire"
            onClick={() => {
              if ((window as any).gtag) {
                (window as any).gtag("event", "enquiry_click", {
                  event_category: "enquiry",
                  event_label: "whatsapp_header",
                  page_location: window.location.pathname,
                });
              }
            }}
          >
            Enquire
          </a>
        </div>
      </div>

      {/* ===== NAV ROW (ALWAYS VISIBLE) ===== */}
      <nav className="header-nav">
        {navLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={`nav-link ${
              pathname === link.href ? "active" : ""
            }`}
          >
            {link.name}
          </Link>
        ))}
      </nav>
    </header>
  );
}