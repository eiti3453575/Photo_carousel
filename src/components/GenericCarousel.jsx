// GenericCarousel.jsx
import React, { useEffect, useState } from "react";
import GenericCarouselItem from "./GenericCarouselItem";
import "../Carousel.css";

export default function GenericCarousel({ children, intervalSeconds = 4 }) {
  const slides = React.Children.toArray(children);
  const count = slides.length;
  const [selected, setSelected] = useState(0);

  useEffect(() => {
    if (count <= 1 || !intervalSeconds || intervalSeconds <= 0) return;
    const id = setInterval(() => {
      setSelected((prev) => (prev + 1) % count);
    }, intervalSeconds * 1000);
    return () => clearInterval(id);
  }, [count, intervalSeconds]);

  if (count === 0) {
    return <div className="carousel-message">אין שקופיות להצגה</div>;
  }

  return (
    <div className="carousel">
      <GenericCarouselItem>{slides[selected]}</GenericCarouselItem>
      <div className="carousel-dots">
        {slides.map((_, idx) => (
          <button
            key={idx}
            type="button"
            className={`carousel-dot ${idx === selected ? "active" : ""}`}
            onClick={() => setSelected(idx)}
          />
        ))}
      </div>
    </div>
  );
}