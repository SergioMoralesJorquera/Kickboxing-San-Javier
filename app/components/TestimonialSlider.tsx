"use client";

import Image from "next/image";
import { useId, useState } from "react";
import Icon from "./Icon";
import styles from "./TestimonialSlider.module.css";

type Testimonial = {
  name: string;
  text: string;
  stars?: number;
  photoUrl?: string;
};

export default function TestimonialSlider({ items = [] }: { items?: Testimonial[] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const slideId = useId();
  const testimonials = items.filter((item) => item.name.trim() && item.text.trim());

  if (!testimonials.length) return null;

  const selectedIndex = activeIndex % testimonials.length;
  const testimonial = testimonials[selectedIndex];
  const { name, text, stars, photoUrl } = testimonial;
  const multiple = testimonials.length > 1;

  function move(direction: -1 | 1) {
    setActiveIndex((current) => (current + direction + testimonials.length) % testimonials.length);
  }

  return (
    <div className={styles.slider} role="region" aria-label="Experiencias de nuestros alumnos">
      <figure id={slideId} className="testimonial-card" aria-live="polite" aria-atomic="true">
        <blockquote key={selectedIndex} className={`testimonial-text ${styles.quote}`}>
          {multiple && <span className="sr-only">Testimonio {selectedIndex + 1} de {testimonials.length}. </span>}
          <p>{text}</p>
        </blockquote>
        <figcaption className={`testimonial-author ${styles.author}`}>
          {photoUrl && <Image className={styles.portrait} src={photoUrl} alt="" width={56} height={56} unoptimized />}
          <div>
            <p className={styles.name}>{name}</p>
            {typeof stars === "number" && Number.isInteger(stars) && stars >= 1 && stars <= 5 && (
              <span className={styles.stars} role="img" aria-label={`${stars} de 5 estrellas`}>{"★".repeat(stars)}</span>
            )}
          </div>
        </figcaption>
      </figure>

      {multiple && (
        <div
          className={`testimonial-controls ${styles.navigation}`}
          role="group"
          aria-label="Recorrer testimonios"
          onKeyDown={(event) => {
            if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
            event.preventDefault();
            move(event.key === "ArrowLeft" ? -1 : 1);
          }}
        >
          <button type="button" className="icon-button" aria-label="Testimonio anterior" aria-controls={slideId} onClick={() => move(-1)}>
            <Icon name="arrow" className={styles.previous} />
          </button>
          <span aria-hidden="true">{selectedIndex + 1} / {testimonials.length}</span>
          <button type="button" className="icon-button" aria-label="Testimonio siguiente" aria-controls={slideId} onClick={() => move(1)}>
            <Icon name="arrow" />
          </button>
        </div>
      )}
    </div>
  );
}
