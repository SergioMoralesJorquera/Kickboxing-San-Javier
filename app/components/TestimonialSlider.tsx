"use client";

import { useEffect, useState } from "react";

type Testimonial = {
  name: string;
  text: string;
  stars?: number;
};

const fallbackTestimonials: Testimonial[] = [
  { name: "Carla G.", text: "Llegue sin experiencia y hoy me siento mas fuerte, segura y con mucha mas confianza." },
  { name: "Martin P.", text: "El ambiente es increible, los entrenadores te motivan a dar siempre lo mejor." },
  { name: "Julieta R.", text: "Kickboxing San Javier cambio mi rutina, mi cuerpo y mi mentalidad." },
  { name: "Diego S.", text: "Excelentes clases, dinamicas y desafiantes. No lo cambio por nada." },
];

function rotate(testimonials: Testimonial[], startIndex: number) {
  return testimonials.map((_, offset) => testimonials[(startIndex + offset) % testimonials.length]);
}

export default function TestimonialSlider({ items = fallbackTestimonials }: { items?: Testimonial[] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const testimonials = items.length > 0 ? items : fallbackTestimonials;

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % testimonials.length);
    }, 3500);

    return () => window.clearInterval(timer);
  }, [testimonials.length]);

  return (
    <div>
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
        {rotate(testimonials, activeIndex).map((item, index) => (
          <article
            key={`${item.name}-${activeIndex}`}
            className={`premium-card border p-5 transition duration-500 hover:-translate-y-1 ${
              index === 0
                ? "border-yellow-400 shadow-[0_0_24px_rgba(255,196,0,0.18)]"
                : "border-yellow-500/35"
            }`}
          >
            <p className="text-3xl font-black text-yellow-400">"</p>
            <p className="text-sm italic leading-6 text-zinc-200">{item.text}</p>
            <p className="mt-4 text-xs font-black uppercase text-white">{item.name}</p>
            <p className="mt-1 text-yellow-400">{"*".repeat(item.stars ?? 5)}</p>
          </article>
        ))}
      </div>

      <div className="mt-4 flex justify-center gap-2">
        {testimonials.map((item, index) => (
          <button
            key={item.name}
            type="button"
            aria-label={`Ver testimonio ${index + 1}`}
            onClick={() => setActiveIndex(index)}
            className={`h-2.5 transition ${
              index === activeIndex ? "w-10 bg-yellow-400" : "w-2.5 bg-zinc-700 hover:bg-yellow-500/70"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
