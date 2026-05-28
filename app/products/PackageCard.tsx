"use client";

import { useCart } from "../context/CartContext";

export default function PackageCard({
  title,
  image,
  features,
}: {
  title: string;
  image: string;
  features: string[];
}) {
  const { addItem } = useCart();

  return (
    <div className="package-card">
      <div className="package-image">
        <img src={image} alt={title} />
      </div>

      <h4>{title}</h4>

      <ul>
        {features.map((f) => (
          <li key={f}>{f}</li>
        ))}
      </ul>

      <button
        className="add-to-cart-btn"
        onClick={() =>
          addItem({
            id: title.toLowerCase().replace(/\s+/g, "-"),
            name: title,
            type: "package",
            qty: 1,
          })
        }
      >
        Add Package
      </button>
    </div>
  );
}   