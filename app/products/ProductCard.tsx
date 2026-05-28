"use client";

import Image from "next/image";
import { useState } from "react";
import { useCart } from "../context/CartContext";

export default function ProductCard({
  name,
  image,
}: {
  name: string;
  image: string;
}) {
  const { addItem } = useCart();
  const [qty, setQty] = useState(1);

  return (
    <div className="product-card">
      <div className="product-image">
        <Image src={image} alt={name} width={300} height={200} />
      </div>

      <h4>{name}</h4>

      <div className="qty-row">
        <button onClick={() => setQty((q) => Math.max(1, q - 1))}>−</button>
        <span>{qty}</span>
        <button onClick={() => setQty((q) => q + 1)}>+</button>
      </div>

      <button
        className="add-to-cart-btn"
        onClick={() =>
          addItem({
            id: name.toLowerCase().replace(/\s+/g, "-"),
            name,
            type: "product",
            qty,
          })
        }
      >
        Add to Cart
      </button>
    </div>
  );
}