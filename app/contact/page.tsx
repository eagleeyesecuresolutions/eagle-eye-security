import Image from "next/image";

export default function ContactPage() {
  return (
    <section className="contact-page">
      <div className="contact-wrapper">
        <h1>Contact Us</h1>

        <p className="contact-intro">
          Get in touch with Eagle Eye Secure Solutions for CCTV
          installation, security consultation, or support.
        </p>

        <div className="contact-grid">
          {/* WhatsApp */}
          <a
            className="contact-card whatsapp"
            href="https://wa.me/918919276612"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Image
              src="/icons/whatsapp.png"
              alt="WhatsApp"
              width={40}
              height={40}
            />
            <div>
              <h3>WhatsApp Us</h3>
              <p>Quick response for enquiries & support</p>
            </div>
          </a>

          {/* Call */}
          <a
            className="contact-card call"
            href="tel:+918919276612"
          >
            <Image
              src="/icons/phone.png"
              alt="Call"
              width={40}
              height={40}
            />
            <div>
              <h3>Call Us</h3>
              <p>Speak directly with our team</p>
            </div>
          </a>

          {/* Email */}
          <a
            className="contact-card email"
            href="mailto:rafeeqrazamd@gmail.com"
          >
            <Image
              src="/icons/email.png"
              alt="Email"
              width={40}
              height={40}
            />
            <div>
              <h3>Email Us</h3>
              <p>Send us your requirements anytime</p>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}
