import { useEffect, useState } from "react";
import CarouselItem from "./CarouselItem";
import "../Carousel.css";

export default function Carousel({ images = [], intervalSeconds = 3 }) {
  const [selected, setSelected] = useState(0);
  const count = images.length;

  const goTo = (index) => {
    if (count === 0) return;
    const normalized = ((index % count) + count) % count;
    setSelected(normalized);
  };

  const handlePrev = () => goTo(selected - 1);
  const handleNext = () => goTo(selected + 1);

  useEffect(() => {
    if (count <= 1 || !intervalSeconds || intervalSeconds <= 0) return;

    const id = setInterval(() => {
      setSelected((prev) => (prev + 1) % count);
    }, intervalSeconds * 1000);

    return () => clearInterval(id);
  }, [count, intervalSeconds]);

  if (count === 0) {
    return <div className="carousel-message">אין תמונות להצגה</div>;
  }

  const current = images[selected];
  const src = typeof current === "string" ? current : current.src;
  const alt = typeof current === "string" ? `תמונה ${selected + 1}` : current.alt || "";

  return (
    <div className="carousel">
      <CarouselItem src={src} alt={alt} />

      <button
        type="button"
        className="carousel-arrow prev"
        onClick={handlePrev}
        aria-label="הקודם"
      >
        ‹
      </button>
      <button
        type="button"
        className="carousel-arrow next"
        onClick={handleNext}
        aria-label="הבא"
      >
        ›
      </button>

      <div className="carousel-dots">
        {images.map((_, idx) => (
          <button
            key={idx}
            type="button"
            className={`carousel-dot ${idx === selected ? "active" : ""}`}
            onClick={() => setSelected(idx)}
            aria-label={`עבור לתמונה ${idx + 1}`}
          />
        ))}
      </div>
    </div>
  );
}