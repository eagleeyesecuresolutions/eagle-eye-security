"use client";

import ProductCard from "./ProductCard";
import PackageCard from "./PackageCard";

export default function ProductsClient() {
  return (
     <div className="page-container products-page">
      <h2>Security Packages & Products</h2>
      <p>
        Choose from our recommended security packages or select individual
        products and add them to your enquiry cart.
      </p>

      {/* PACKAGES */}
      <section className="packages-section">
        <h3>Recommended Security Packages</h3>

        <div className="packages-grid">
          <PackageCard
            title="IP Camera + NVR Package"
            image="/products/packages/ip-nvr.jpeg"
            features={[
              "4 × IP Cameras",
              "8‑Channel NVR",
              "Mobile Monitoring",
              "Installation Support",
            ]}
          />

          <PackageCard
            title="HD Camera + DVR Package"
            image="/products/packages/hd-dvr.jpeg"
            features={[
              "4 × HD Cameras",
              "8‑Channel DVR",
              "Cost‑Effective Solution",
              "Installation Support",
            ]}
          />

          <PackageCard
            title="Home Security Starter Kit"
            image="/products/packages/home-kit.jpeg"
            features={[
              "2 × Cameras",
              "Mobile Viewing",
              "Easy Installation",
            ]}
          />
        </div>
      </section>

      {/* PRODUCTS */}
      <section className="products-section">
        <h3>Individual Products</h3>

        <div className="products-grid">
          <ProductCard name="IP Dome Camera" image="/products/ip-dome.jpeg" />
          <ProductCard name="IP Bulle t Camera" image="/products/ip-bullet.jpeg" />
          <ProductCard name="NVR System" image="/products/nvr.jpeg" />
          <ProductCard name="HD Dome Camera" image="/products/hd-dome.jpeg" />
          <ProductCard name="DVR System" image="/products/dvr.jpeg" />
        </div>
      </section>
    </div>
  );
}