"use client";
import { useState } from "react";
import Lightbox from "../components/Lightbox";

export default function GalleryPage() {
  const images = [
    "/gallery/gallery-1.png",
    "/gallery/gallery-2.png",
    "/gallery/gallery-3.png",
    "/gallery/gallery-4.png",
    "/gallery/gallery-5.png",
    "/gallery/gallery-6.png",
  ];

  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const openImage = (index: number) => setActiveIndex(index);
  const closeImage = () => setActiveIndex(null);

  const nextImage = () =>
    setActiveIndex((prev) =>
      prev === null ? null : (prev + 1) % images.length
    );

  const prevImage = () =>
    setActiveIndex((prev) =>
      prev === null ? null : (prev - 1 + images.length) % images.length
    );

  return (
    <div className="page-container gallery-page">
  

    <div>
      <h2>Our Installation Gallery</h2>
      <p>Click any image to view in full size.</p>


<p className="gallery-intro">
  A glimpse of our CCTV installations across homes, offices,
  commercial spaces, and industrial environments.
</p>

      <div className="gallery-grid">
        {images.map((img, i) => (
          <img
            key={img}
            src={img}
            alt="Installation"
            onClick={() => openImage(i)}
          />
        ))}
      </div>

      {activeIndex !== null && (
        <Lightbox
          images={images}
          index={activeIndex}
          onClose={closeImage}
          onNext={nextImage}
          onPrev={prevImage}
        />
      )}
   
   </div> </div>
  );
}