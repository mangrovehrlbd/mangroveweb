"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

export type GalleryImage = {
  src: string;
  alt: string;
  title: string;
  category?: string;
};

export default function ImageGallery({ images }: { images: GalleryImage[] }) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    if (activeIndex === null) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setActiveIndex(null);
      if (event.key === "ArrowRight") {
        setActiveIndex((index) => (index === null ? null : (index + 1) % images.length));
      }
      if (event.key === "ArrowLeft") {
        setActiveIndex((index) =>
          index === null ? null : (index - 1 + images.length) % images.length,
        );
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [activeIndex, images.length]);

  return (
    <>
      <div className="gallery-grid">
        {images.map((image, index) => (
          <button
            className="gallery-tile"
            key={image.src}
            type="button"
            onClick={() => setActiveIndex(index)}
            aria-label={`View ${image.title}`}
          >
            <span className="gallery-tile__image">
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(max-width: 700px) 100vw, (max-width: 1000px) 50vw, 33vw"
              />
            </span>
            <span className="gallery-tile__caption">
              <span>{image.category}</span>
              <strong>{image.title}</strong>
            </span>
          </button>
        ))}
      </div>
      {activeIndex !== null && (
        <div
          className="gallery-modal"
          role="dialog"
          aria-modal="true"
          aria-label={images[activeIndex].title}
          onClick={(event) => {
            if (event.target === event.currentTarget) setActiveIndex(null);
          }}
        >
          <button
            className="gallery-modal__close"
            type="button"
            onClick={() => setActiveIndex(null)}
            aria-label="Close image viewer"
          >
            ×
          </button>
          <button
            className="gallery-modal__arrow gallery-modal__arrow--previous"
            type="button"
            aria-label="Previous image"
            onClick={() =>
              setActiveIndex((activeIndex - 1 + images.length) % images.length)
            }
          >
            ←
          </button>
          <div className="gallery-modal__content">
            <div className="gallery-modal__image">
              <Image
                src={images[activeIndex].src}
                alt={images[activeIndex].alt}
                fill
                sizes="90vw"
                priority
              />
            </div>
            <p>{images[activeIndex].title}</p>
          </div>
          <button
            className="gallery-modal__arrow gallery-modal__arrow--next"
            type="button"
            aria-label="Next image"
            onClick={() => setActiveIndex((activeIndex + 1) % images.length)}
          >
            →
          </button>
        </div>
      )}
    </>
  );
}
