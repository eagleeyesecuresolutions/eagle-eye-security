import ProjectSlider from "./components/ProjectSlider";
export default function Home() {
  return (
    <div>
 {/* ===== HERO WITH FIXED BACKGROUND GALLERY ===== */}
<section className="hero-gallery">
  <div className="hero-bg hero-bg-1"></div>
  <div className="hero-bg hero-bg-2"></div>
  <div className="hero-bg hero-bg-3"></div>

  <div className="hero-overlay"></div>

  <div className="hero-content">
    <h1>Eagle Eye Secure Solutions</h1>
    <p>Professional CCTV Installation & Security Solutions</p>

    <div className="hero-buttons">
      <a href="/products" className="primary-btn">
        View Products
      </a>
      <a
        href="https://wa.me/918919276612"
        className="secondary-btn"
        target="_blank"
      >
        Enquire on WhatsApp
      </a>
    </div>
  </div>
</section>
      {/* CTA BUTTONS */}
      <div className="hero-cta">
  {/* WhatsApp */}
  <a
    href="https://wa.me/918919276612?text=Hello%20Eagle%20Eye%20Secure%20Solutions,%20I%20would%20like%20to%20enquire%20about%20CCTV%20installation."
    className="cta-btn whatsapp"
    target="_blank"
    rel="noopener noreferrer"
  >
    <img src="/icons/whatsapp.png" alt="WhatsApp" />
    <span>WhatsApp</span>
  </a>

  {/* Call */}
  <a
    href="tel:8919276612"
    className="cta-btn call"
  >
    <img src="/icons/phone.png" alt="Call" />
    <span>Call Now</span>
  </a>

  {/* Email */}
  <a
    href="mailto:rafeeqrazamd@gmail.com?subject=CCTV%20Enquiry&body=Hello%20Eagle%20Eye%20Secure%20Solutions,%20I%20am%20interested%20in%20your%20security%20services."
    className="cta-btn email"
  >
    <img src="/icons/email.png" alt="Email" />
    <span>Email Us</span>
  </a>
</div>

{/* TRUSTED BRANDS */}
<section className="brands-section">
  <h3>Trusted Brands We Work With</h3>

  <div className="brands-marquee">
    <div className="brands-track">
      <img src="/brands/cp-plus.png" alt="CP Plus" />
      <img src="/brands/hikvision.png" alt="Hikvision" />
      <img src="/brands/dahua.png" alt="Dahua" />
      <img src="/brands/panasonic.png" alt="Panasonic" />
      <img src="/brands/honeywell.png" alt="Honeywell" />
      <img src="/brands/sony.png" alt="Sony" />
      <img src="/brands/secureye.png" alt="Secureye" />
      <img src="/brands/hi-focus.png" alt="Hi-Focus" />
      <img src="/brands/ezviz.png" alt="EZVIZ" />
      <img src="/brands/tp-link.png" alt="TP-Link" />
      <img src="/brands/prama.png" alt="Prama" />
      <img src="/brands/trueview.png" alt="Trueview" />
      <img src="/brands/unicam.png" alt="Unicam" />
      <img src="/brands/ip-plus.png" alt="IP Plus" />
      <img src="/brands/tapo.png" alt="Tapo" />

      {/* Duplicate for seamless loop */}
      <img src="/brands/cp-plus.png" alt="CP Plus" />
      <img src="/brands/hikvision.png" alt="Hikvision" />
      <img src="/brands/dahua.png" alt="Dahua" />
      <img src="/brands/panasonic.png" alt="Panasonic" />
      <img src="/brands/honeywell.png" alt="Honeywell" />
      <img src="/brands/sony.png" alt="Sony" />
      <img src="/brands/secureye.png" alt="Secureye" />
      <img src="/brands/hi-focus.png" alt="Hi-Focus" />
      <img src="/brands/ezviz.png" alt="EZVIZ" />
      <img src="/brands/tp-link.png" alt="TP-Link" />
      <img src="/brands/prama.png" alt="Prama" />
      <img src="/brands/trueview.png" alt="Trueview" />
      <img src="/brands/unicam.png" alt="Unicam" />
      <img src="/brands/ip-plus.png" alt="IP Plus" />
      <img src="/brands/tapo.png" alt="Tapo" />
    </div>
  </div>
</section>
      {/* ===== WHY CHOOSE US ===== */}
<section className="why-choose">
  <div className="why-choose-container">
    <div className="why-choose-left">
      <h2>Why Choose Eagle Eye Secure Solutions</h2>
      <p>
        We don’t just install cameras — we design security systems
        that protect homes, businesses, and assets with reliability
        and precision.
      </p>
<div className="why-metrics">
  <div className="metric-item">
    <div className="metric-value">10+</div>
    <div className="metric-label">Years of Experience</div>
  </div>

  <div className="metric-item">
    <div className="metric-value">2500+</div>
    <div className="metric-label">Installations Completed</div>
  </div>

  <div className="metric-item">
    <div className="metric-value">90%</div>
    <div className="metric-label">Happy Customers</div>
  </div>

  <div className="metric-item">
    <div className="metric-value">24/7</div>
    <div className="metric-label">Support Availability</div>
  </div>

</div>
    </div>

    <div className="why-choose-right">
      <div className="why-point">
        <h4>Trusted Installation Expertise</h4>
        <p>
          Experienced professionals delivering secure, clean,
          and compliant CCTV installations.
        </p>
      </div>

      <div className="why-point">
        <h4>Branded & Reliable Equipment</h4>
        <p>
          We work with proven brands to ensure long‑term performance
          and system stability.
        </p>
      </div>

      <div className="why-point">
        <h4>Tailored Security Solutions</h4>
        <p>
          Every site is different. We design solutions based on
          layout, risk, and coverage needs.
        </p>
      </div>

      <div className="why-point">
        <h4>After‑Sales Support</h4>
        <p>
          Dedicated support for maintenance, upgrades,
          and troubleshooting.
        </p>
      </div>
    </div>
  </div>
</section>
      {/* PROJECTS */}
      <section className="projects">
        <h3>Projects & Clients We Have Worked With</h3>

        <div className="projects-grid">
         <div className="project-card">
  <ProjectSlider
    images={[
      "/projects/zepto/1.png",
      "/projects/zepto/2.png",
      "/projects/zepto/3.png",
    ]}
  />
  <span>Zepto</span>
</div>

<div className="project-card">
  <ProjectSlider
    images={[
      "/projects/blinkit/1.png",
      "/projects/blinkit/2.png",
      "/projects/blinkit/3.png",
    ]}
  />
  <span>Blinkit</span>
</div>

<div className="project-card">
  <ProjectSlider
    images={[
      "/projects/warehouse/1.png",
      "/projects/warehouse/2.png",
      "/projects/warehouse/3.png",
    ]}
  />
  <span>Warehouse</span>
</div>
<div className="project-card">
  <ProjectSlider
    images={[
      "/projects/uppal-stadium/1.png",
      "/projects/uppal-stadium/2.png",
      "/projects/uppal-stadium/3.png",
    ]}
  />
  <span>Uppal-Stadium</span>
</div>
<div className="project-card">
  <ProjectSlider
    images={[
      "/projects/Andhra Pradesh Civil Court/1.png",
      "/projects/Andhra Pradesh Civil Court/2.png",
      "/projects/Andhra Pradesh Civil Court/3.png",
    ]}
  />
  <span>Andhra Pradesh Civil Court</span>
</div>
      <div className="project-card">
  <ProjectSlider
    images={[
      "/projects/Local Police Stations/1.png",
      "/projects/Local Police Stations/2.png",
      "/projects/Local Police Stations/3.png",
    ]}
  />
  <span>Local Police Stations</span>
</div>    
          
        
        </div>
      </section>
          </div>
  );
}

