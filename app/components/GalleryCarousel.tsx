"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import Icon from "./Icon";
import styles from "./GalleryCarousel.module.css";

type GalleryImage = {
  title: string;
  caption?: string;
  imageUrl?: string;
  position?: string;
};

type PhotoDirection = -1 | 1;

const minimumSwipeDistance = 48;
const horizontalSwipeRatio = 1.5;

function frameNumber(index: number) {
  return String(index + 1).padStart(2, "0");
}

function isImageUrl(value?: string): value is string {
  if (!value?.trim()) return false;
  if (value.startsWith("/") && !value.startsWith("//")) return true;

  try {
    const url = new URL(value);
    return url.protocol === "https:" || url.protocol === "http:";
  } catch {
    return false;
  }
}

function isOutsideDialog(dialog: HTMLDialogElement, { clientX, clientY }: { clientX: number; clientY: number }) {
  const bounds = dialog.getBoundingClientRect();
  return clientX < bounds.left || clientX > bounds.right || clientY < bounds.top || clientY > bounds.bottom;
}

export default function GalleryCarousel({ images = [] }: { images?: GalleryImage[] }) {
  const [selection, setSelection] = useState<{ index: number; direction: PhotoDirection | null }>({ index: 0, direction: null });
  const [expanded, setExpanded] = useState(false);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const openerRef = useRef<HTMLButtonElement | null>(null);
  const swipeRef = useRef<{ pointerId: number; x: number; y: number } | null>(null);
  const backdropPressRef = useRef(false);
  const galleryImages = images
    .filter((item): item is GalleryImage & { imageUrl: string } => isImageUrl(item.imageUrl))
    .map((item) => ({ ...item, imageUrl: item.imageUrl.trim(), title: item.title.trim() || "Foto de la escuela" }));

  useEffect(() => {
    if (!isPreviewOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isPreviewOpen]);

  if (galleryImages.length === 0) {
    return <div className="content-pending">Las fotos de nuestra escuela estarán aquí.</div>;
  }

  const selectedIndex = selection.index % galleryImages.length;
  const preview = galleryImages[selectedIndex];
  const coverCount = 4;
  const cover = galleryImages.slice(0, coverCount);

  function photoCard(photo: typeof preview, index: number) {
    const wideOnMobile = index === galleryImages.length - 1 && (galleryImages.length - coverCount) % 2 === 1;
    const size = index >= coverCount
      ? `(max-width: 760px) ${wideOnMobile ? 100 : 50}vw, (max-width: 1099px) 33vw, (max-width: 1392px) 20vw, 256px`
      : index === 0
        ? "(max-width: 760px) 100vw, (max-width: 1392px) 45vw, 570px"
        : "(max-width: 760px) 55vw, (max-width: 1392px) 33vw, 425px";

    return (
      <button
        key={`${photo.imageUrl}-${index}`}
        type="button"
        className={styles.card}
        aria-label={`Ampliar foto: ${photo.caption || photo.title}`}
        aria-haspopup="dialog"
        onClick={(event) => openPreview(index, event.currentTarget)}
      >
        <Image
          src={photo.imageUrl}
          alt=""
          fill
          unoptimized={!photo.imageUrl.startsWith("/")}
          sizes={size}
          style={{ objectFit: "cover", objectPosition: photo.position }}
        />
        <span className={styles.caption} aria-hidden="true">
          <span className={styles.frame}>{frameNumber(index)}</span>
          {index < coverCount && <span className={styles.title}>{photo.caption || photo.title}</span>}
        </span>
        <svg className={styles.enlarge} aria-hidden="true" width="19" height="19" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M3 8V3h5m4 0h5v5m0 4v5h-5m-4 0H3v-5"/>
        </svg>
      </button>
    );
  }

  function movePreview(direction: PhotoDirection) {
    if (galleryImages.length < 2) return;
    setSelection(({ index }) => ({
      index: (index + direction + galleryImages.length) % galleryImages.length,
      direction,
    }));
  }

  function startSwipe(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "touch" || !event.isPrimary || galleryImages.length < 2) return;
    swipeRef.current = { pointerId: event.pointerId, x: event.clientX, y: event.clientY };
  }

  function finishSwipe(event: PointerEvent<HTMLDivElement>) {
    const start = swipeRef.current;
    if (!start || start.pointerId !== event.pointerId) return;
    swipeRef.current = null;

    const horizontalDelta = event.clientX - start.x;
    const horizontalDistance = Math.abs(horizontalDelta);
    const verticalDistance = Math.abs(event.clientY - start.y);
    if (horizontalDistance >= minimumSwipeDistance && horizontalDistance >= verticalDistance * horizontalSwipeRatio) {
      movePreview(horizontalDelta < 0 ? 1 : -1);
    }
  }

  function cancelSwipe(event: PointerEvent<HTMLDivElement>) {
    if (swipeRef.current?.pointerId === event.pointerId) swipeRef.current = null;
  }

  function openPreview(index: number, opener: HTMLButtonElement) {
    openerRef.current = opener;
    setSelection({ index, direction: null });
    const dialog = dialogRef.current;
    if (dialog) {
      dialog.showModal();
      dialog.scrollTop = 0;
    }
    setIsPreviewOpen(true);
  }

  function restorePage() {
    swipeRef.current = null;
    backdropPressRef.current = false;
    setIsPreviewOpen(false);
    openerRef.current?.focus({ preventScroll: true });
  }

  return (
    <div className={styles.region} role="region" aria-label="Galería de la escuela">
      <div className={styles.grid} data-photo-count={cover.length}>
        {cover.map(photoCard)}
      </div>
      {galleryImages.length > cover.length && (
        <>
          <div className={styles.galleryAction} data-hide-enrollment="">
            <button
              ref={toggleRef}
              type="button"
              className={`button button-outline ${styles.viewAll}`}
              aria-controls="fotos-del-club"
              aria-expanded={expanded}
              onClick={() => setExpanded(!expanded)}
            >
              {expanded ? "Ver menos fotos" : `Ver las ${galleryImages.length} fotos`}
              <Icon name="arrow" />
            </button>
          </div>
          <div id="fotos-del-club" hidden={!expanded}>
            {expanded && (
              <>
                <div className={styles.album}>
                  {galleryImages.slice(coverCount).map((photo, index) => photoCard(photo, index + coverCount))}
                </div>
                <div className={styles.galleryAction}>
                  <button
                    type="button" className={`button button-outline ${styles.viewAll}`}
                    aria-controls="fotos-del-club" aria-expanded="true"
                    onClick={() => {
                      setExpanded(false);
                      toggleRef.current?.focus({ preventScroll: true });
                      toggleRef.current?.scrollIntoView({ block: "center" });
                    }}
                  >
                    Cerrar galería <Icon name="arrow" />
                  </button>
                </div>
              </>
            )}
          </div>
        </>
      )}

      <dialog
        ref={dialogRef}
        className={styles.dialog}
        aria-label="Visor de fotos"
        onCancel={(event) => {
          event.preventDefault();
          dialogRef.current?.close();
        }}
        onClose={restorePage}
        onPointerDownCapture={(event) => {
          const additionalTouch = event.pointerType === "touch" && !event.isPrimary;
          if (additionalTouch) swipeRef.current = null;
          backdropPressRef.current = !additionalTouch && event.target === event.currentTarget && isOutsideDialog(event.currentTarget, event);
        }}
        onClick={(event) => {
          const startedOnBackdrop = backdropPressRef.current;
          backdropPressRef.current = false;
          if (startedOnBackdrop && event.target === event.currentTarget && isOutsideDialog(event.currentTarget, event)) {
            dialogRef.current?.close();
          }
        }}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft") {
            event.preventDefault();
            movePreview(-1);
          } else if (event.key === "ArrowRight") {
            event.preventDefault();
            movePreview(1);
          }
        }}
      >
        <div className={styles.viewerImage}>
          <button type="button" className={`icon-button ${styles.control} ${styles.viewerClose}`} aria-label="Cerrar imagen" onClick={() => dialogRef.current?.close()}>
            <Icon name="close" />
          </button>
          <div
            className={styles.viewerPhoto}
            onPointerDown={startSwipe}
            onPointerUp={finishSwipe}
            onPointerCancel={cancelSwipe}
            onLostPointerCapture={cancelSwipe}
          >
            {isPreviewOpen && (
              <Image
                key={selectedIndex}
                src={preview.imageUrl}
                alt={preview.title}
                fill
                draggable={false}
                unoptimized={!preview.imageUrl.startsWith("/")}
                sizes="(max-width: 1170px) 94vw, 1100px"
                style={{ objectFit: "contain" }}
                onLoad={(event) => {
                  if (selection.direction) event.currentTarget.dataset.direction = String(selection.direction);
                }}
              />
            )}
          </div>
        </div>
        {galleryImages.length > 1 && (
          <div className={styles.viewerControls}>
            <button type="button" className={`icon-button ${styles.control}`} aria-label="Foto anterior" onClick={() => movePreview(-1)}>
              <Icon name="arrow" className={styles.previous} />
            </button>
            <div role="status" aria-atomic="true">
              <strong>{preview.caption || preview.title}</strong>
              <span>Foto {frameNumber(selectedIndex)} de {galleryImages.length}</span>
            </div>
            <button type="button" className={`icon-button ${styles.control}`} aria-label="Foto siguiente" onClick={() => movePreview(1)}>
              <Icon name="arrow" />
            </button>
            <span
              className={styles.progress}
              aria-hidden="true"
              style={{ transform: `scaleX(${(selectedIndex + 1) / galleryImages.length})` }}
            />
          </div>
        )}
      </dialog>
    </div>
  );
}
