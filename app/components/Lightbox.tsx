"use client";
import { useEffect } from "react";

interface Props {
  images: string[];
  index: number;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export default function Lightbox({
  images,
  index,
  onClose,
  onPrev,
  onNext,
}: Props) {
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onNext();
      if (e.key === "ArrowLeft") onPrev();
    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [onClose, onNext, onPrev]);
return (
  <div className="lightbox-overlay" onClick={onClose}>
    {/* PREV BUTTON – LEFT EDGE */}
    <button
      className="lightbox-edge lightbox-edge-prev"
      onClick={(e) => {
        e.stopPropagation();
        onPrev();
      }}
    >
      ‹
    </button>

    {/* IMAGE */}
    <div
      className="lightbox-content"
      onClick={(e) => e.stopPropagation()}
    >
      <button className="lightbox-close" onClick={onClose}>
        ✕
      </button>
      <img src={images[index]} alt="Gallery preview" />
    </div>

    {/* NEXT BUTTON – RIGHT EDGE */}
    <button
      className="lightbox-edge lightbox-edge-next"
      onClick={(e) => {
        e.stopPropagation();
        onNext();
      }}
    >
      ›
    </button>
  </div>
);  
}