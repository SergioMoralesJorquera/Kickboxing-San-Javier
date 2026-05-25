"use client";

import { useState } from "react";

type GalleryImage = {
  title: string;
  imageUrl?: string;
  position?: string;
};

const fallbackImages: GalleryImage[] = [
  { title: "Entrenamiento tecnico", position: "20% 77%" },
  { title: "Sparring controlado", position: "34% 77%" },
  { title: "Equipo San Javier", position: "48% 77%" },
  { title: "Clase grupal", position: "62% 77%" },
  { title: "Trabajo en parejas", position: "76% 77%" },
];

export default function GalleryCarousel({ images = fallbackImages }: { images?: GalleryImage[] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [previewIndex, setPreviewIndex] = useState<number | null>(null);
  const galleryImages = images.length > 0 ? images : fallbackImages;
  const visibleCount = Math.min(4, galleryImages.length);
  const visibleImages = Array.from({ length: visibleCount }, (_, offset) => {
    const imageIndex = (activeIndex + offset) % galleryImages.length;
    return { ...galleryImages[imageIndex], imageIndex };
  });

  const move = (direction: number) => {
    setActiveIndex((current) => (current + direction + galleryImages.length) % galleryImages.length);
  };

  const preview = previewIndex === null ? null : galleryImages[previewIndex];

  return (
    <>
      <div className="mt-8 grid grid-cols-[36px_1fr_36px] items-center gap-2 sm:grid-cols-[44px_1fr_44px] sm:gap-3">
        <button
          type="button"
          aria-label="Imagen anterior"
          onClick={() => move(-1)}
          className="grid h-9 w-9 place-items-center border border-yellow-400 bg-black/50 text-lg font-black text-yellow-400 transition hover:-translate-y-0.5 hover:bg-yellow-400 hover:text-black sm:h-11 sm:w-11 sm:text-xl"
        >
          &lt;
        </button>

        <div className="grid min-w-0 grid-cols-1 gap-4 overflow-visible px-1 min-[520px]:grid-cols-2 sm:px-3 lg:grid-cols-4">
          {visibleImages.map((image) => (
            <button
              key={`${image.title}-${image.imageIndex}`}
              type="button"
              onClick={() => {
                setActiveIndex(image.imageIndex);
                setPreviewIndex(image.imageIndex);
              }}
              className={`group relative aspect-[16/13] min-w-0 overflow-hidden border bg-zinc-950 text-left transition duration-300 hover:-translate-y-1 hover:border-yellow-300 sm:skew-x-[-8deg] ${
                image.imageIndex === activeIndex
                  ? "border-2 border-yellow-300 shadow-[0_0_28px_rgba(255,196,0,0.42)]"
                  : "border border-yellow-500/50"
              }`}
            >
              <span
                className="block h-full w-full scale-110 bg-[url('/fightlab-reference.png')] bg-cover transition duration-500 group-hover:scale-125 sm:skew-x-[8deg]"
                style={{
                  backgroundImage: image.imageUrl ? `url(${image.imageUrl})` : undefined,
                  backgroundPosition: image.position,
                }}
              />
              {image.imageIndex === activeIndex && (
                <span className="absolute bottom-0 left-0 h-1.5 w-full bg-yellow-400" />
              )}
            </button>
          ))}
        </div>

        <button
          type="button"
          aria-label="Imagen siguiente"
          onClick={() => move(1)}
          className="grid h-9 w-9 place-items-center border border-yellow-400 bg-black/50 text-lg font-black text-yellow-400 transition hover:-translate-y-0.5 hover:bg-yellow-400 hover:text-black sm:h-11 sm:w-11 sm:text-xl"
        >
          &gt;
        </button>
      </div>

      {preview && (
        <div
          className="fixed inset-0 z-[100] grid place-items-center bg-black/85 p-3 backdrop-blur-sm sm:p-5"
          onClick={() => setPreviewIndex(null)}
        >
          <div className="relative w-full max-w-4xl border border-yellow-400 bg-black p-2 sm:p-3" onClick={(event) => event.stopPropagation()}>
            <button
              type="button"
              aria-label="Cerrar imagen"
              onClick={() => setPreviewIndex(null)}
              className="absolute right-3 top-3 z-10 grid h-10 w-10 place-items-center bg-yellow-400 text-xl font-black text-black"
            >
              x
            </button>
            <div
              className="h-[62vh] max-h-[620px] min-h-[260px] bg-[url('/fightlab-reference.png')] bg-cover sm:h-[70vh] sm:min-h-[320px]"
              style={{
                backgroundImage: preview.imageUrl ? `url(${preview.imageUrl})` : undefined,
                backgroundPosition: preview.position,
              }}
            />
            <p className="font-fight mt-3 text-sm uppercase tracking-wide text-yellow-400">{preview.title}</p>
          </div>
        </div>
      )}
    </>
  );
}
