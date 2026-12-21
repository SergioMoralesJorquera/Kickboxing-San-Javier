"use client";

import { useRef, useState } from "react";
import { cornerPhoto } from "../lib/local-photos";
import { publicAsset } from "../lib/public-asset";

const clubFilmVersion = "imaginary-1";

export default function ClubFilm({ videoUrl, captionsUrl }: {
  videoUrl?: string | null;
  captionsUrl?: string | null;
}) {
  const player = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);
  const [fallback, setFallback] = useState(false);
  const external = fallback ? undefined : videoUrl?.trim();
  const title = external ? "Entrenamiento en la escuela" : "Del entrenamiento al ring";
  const track = external ? captionsUrl : publicAsset(`/video/club.vtt?v=${clubFilmVersion}`);

  function play() {
    const video = player.current;
    if (!video) return;
    video.controls = true;
    video.focus({ preventScroll: true });
    setStarted(true);
    video.play().catch(() => {
      if (video.error && external) {
        setFallback(true);
        setStarted(false);
      }
    });
  }

  return (
    <div className="club-film" data-hide-enrollment="">
      <video
        ref={player}
        key={external || "club"}
        src={external || publicAsset(`/video/club.mp4?v=${clubFilmVersion}`)}
        poster={cornerPhoto.imageUrl}
        aria-label={title}
        controls={started}
        playsInline
        preload="none"
        muted={Boolean(external)}
        crossOrigin={external && track ? "anonymous" : undefined}
        onEnded={(event) => {
          setStarted(false);
          event.currentTarget.load();
        }}
        onError={() => { if (external) { setStarted(false); setFallback(true); } }}
      >
        {track && <track kind="captions" src={track} label="Español" srcLang="es" />}
      </video>
      {!started && (
        <button type="button" className="play-film" aria-label={`Reproducir video · ${title}`} onClick={play}>
          <span className="play-icon">
            <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true" fill="currentColor"><path d="M7 4 21 12 7 20Z" /></svg>
          </span>
          <span>{title}</span>
          {!external && <time dateTime="PT20S">0:20</time>}
        </button>
      )}
    </div>
  );
}
