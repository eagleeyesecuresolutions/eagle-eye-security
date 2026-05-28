import type { Metadata } from "next";
import ProductsClient from "./ProductsClient";

export const metadata: Metadata = {
  title: "CCTV Products & Security Packages",
  description:
    "Explore CCTV cameras, NVR systems, and security packages. Add products to cart and enquire instantly.",
};

export default function ProductsPage() {
  return <ProductsClient />;
}