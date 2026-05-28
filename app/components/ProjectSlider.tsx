"use client";
import { useEffect, useState } from "react";

interface Props {
  images: string[];
}

export default function ProjectSlider({ images }: Props) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 2500);

    return () => clearInterval(timer);
  }, [images.length]);

  return (
    <div className="project-slider">
      <img src={images[index]} alt="Project Work" />
    </div>
  );
}