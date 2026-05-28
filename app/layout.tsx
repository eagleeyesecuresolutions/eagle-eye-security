import "./globals.css";
      import Image from "next/image";
import Link from "next/link";
  import Script from "next/script";
  import CartDrawer from "./components/CartDrawer";

import Header from "./components/Header";
import { CartProvider } from "./context/CartContext";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    default: "Eagle Eye Secure Solutions | CCTV & Security Systems",
    template: "%s | Eagle Eye Secure Solutions",
  },
  description:
    "Professional CCTV installation, surveillance systems, and security solutions in Telangana.",
  openGraph: {
    title: "Eagle Eye Secure Solutions",
    description:
      "Secure your home and business with professional CCTV and surveillance solutions.",
    type: "website",
  },
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <CartProvider>
        {/* HEADER */}

<Header />
  <CartDrawer />
{/* Google Analytics */}
<Script
  src="https://www.googletagmanager.com/gtag/js?id=G-1Q8YWX47HM"
  strategy="afterInteractive"
/>

<Script
  id="ga4-init"
  strategy="afterInteractive"
  dangerouslySetInnerHTML={{
    __html: `
      window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag('js', new Date());
      gtag('config', 'G-1Q8YWX47HM', {
        page_path: window.location.pathname,
      });
    `,
  }}
/>
{/* Microsoft Clarity */}
<Script
  id="clarity-init"
  strategy="afterInteractive"
  dangerouslySetInnerHTML={{
    __html: `
      (function(c,l,a,r,i,t,y){
          c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
          t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
          y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
      })(window, document, "clarity", "script", "wx5mo1qge4");
    `,
  }}
/>
 

        {/* PAGE CONTENT */}
        <main>{children}</main>

        {/* Floating Contact Icons */}
<div className="contact-float-icons">
  <a
    href="https://wa.me/918919276612?
    text=Hello%20Eagle%20Eye%20Secure%20Solutions,%20I%20would%20like%20to%20enquire%20about%20CCTV%20installation."
    target="_blank"
    rel="noopener noreferrer"
    className="contact-icon"
  >
    <img src="/icons/whatsapp.png" alt="WhatsApp" />
  </a>

  <a
    href="tel:8919276612"
    className="contact-icon"
  >
    <img src="/icons/phone.png" alt="Call" />
  </a>

  <a
    href="mailto:rafeeqrazamd@gmail.com?subject=CCTV%20Enquiry&body=Hello%20Eagle%20Eye%20Secure%20Solutions,%20I%20am%20interested%20in%20your%20security%20services."
    className="contact-icon"
  >
    <img src="/icons/email.png" alt="Email" />
  </a>

  
</div>
{/* FOOTER */}
<footer className="site-footer">
  <div className="footer-grid">
    {/* Brand */}
    <div className="footer-brand">
      <img src="/logo.png" alt="Eagle Eye Secure Solutions" className="footer-logo" />
       <p className="brand-name">Eagle Eye Secure Solutions.</p>
      <p>
        Securing Today. Protecting Tomorrow.
      </p>
      <p>
        Professional CCTV Installation & Security Solutions across Telangana.
      </p>
    </div>

    {/* Contact */}
    <div className="footer-contact">
      <h4>Contact Us</h4>

      <div className="contact-item">
        <img src="/icons/phone.png" alt="Phone" />
        <span>8919276612 / 9000976073</span>
      </div>

      <div className="contact-item">
        <img src="/icons/email.png" alt="Email" />
        <span>rafeeqrazamd@gmail.com</span>
      </div>

      <div className="contact-item">
        <img src="/icons/map.png" alt="Location" />
        <span>Godavari Khani, Peddapalli, Telangana</span>
      </div>
       <div className="footer-social">
  <h4>Follow Us</h4>

  <div className="social-icons">
    <a
      href="https://www.instagram.com/mr___raza__43?igsh=d2NiYjE5ZGozOWF5"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Eagle Eye Secure Solutions on Facebook"
    >
      <img src="/icons/facebook.png" alt="Facebook" />
    </a>

    <a
      href="https://www.instagram.com/mr___raza__43?igsh=d2NiYjE5ZGozOWF5"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Eagle Eye Secure Solutions on Instagram"
    >
      <img src="/icons/instagram.png" alt="Instagram" />
    </a>
  </div>
</div>
    </div>
{/* SERVICE AREAS */}
<div className="footer-service-areas">
  <h4>Service Areas</h4>
  <ul className="service-area-list">
    <li>Hyderabad</li>
    <li>Karimnagar</li>
    <li>Warangal</li>
    <li>Peddapalli</li>
    <li>Bhupalpally</li>
    <li>Mancherial</li>
    <li>All over Telangana</li>
  </ul>
</div>
    {/* Map */}
    <div className="footer-map">
      <iframe
        src="https://www.google.com/maps?q=18.75059997111149,79.51474938465711&z=15&output=embed"
        width="100%"
        height="220"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      ></iframe>

      <a
        href="https://www.google.com/maps?q=18.75059997111149,79.51474938465711"
        target="_blank"
        rel="noopener noreferrer"
        className="map-link"
      >
        📍 Find us on Google Maps
      </a>
    </div>
  </div>

 

  <div className="footer-bottom">
    © {new Date().getFullYear()} Eagle Eye Secure Solutions. All Rights Reserved.  
    <br />
    Developed by <strong className="dev-credit">HashmiX</strong>
  </div>
</footer>
</CartProvider>
      </body>
    </html>
  );
}