"use client";

import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { vsl, VSL_TITLE } from "@/config/vsl";

function Pill({ muted, onClick, label }: { muted: boolean; onClick: () => void; label?: string }) {
  return (
    <button type="button" className={`hp-vsl-pill${muted ? "" : " is-on"}`} onClick={onClick} aria-pressed={!muted}>
      {muted ? <VolumeX size={20} aria-hidden="true" /> : <Volume2 size={20} aria-hidden="true" />}
      {label ?? (muted ? "Tap to unmute" : "Mute")}
    </button>
  );
}

/** Self-hosted MP4 (fallback). */
function FilePlayer({ src, poster }: { src: string; poster: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = true;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    v.play().catch(() => undefined);
  }, []);

  function toggleSound() {
    const v = videoRef.current;
    if (!v) return;
    if (muted) {
      v.muted = false;
      v.currentTime = 0;
      v.play().catch(() => undefined);
      setMuted(false);
    } else {
      v.muted = true;
      setMuted(true);
    }
  }

  return (
    <div className="hp-vsl">
      <video ref={videoRef} className="hp-vsl-video" poster={poster} muted autoPlay playsInline controls={!muted} preload="metadata" aria-label={VSL_TITLE}>
        <source src={src} type="video/mp4" />
      </video>
      <Pill muted={muted} onClick={toggleSound} />
    </div>
  );
}

/**
 * YouTube (youtube-nocookie) lite click-to-play facade: renders the 1280x720 WebP/JPG poster first
 * with zero YouTube scripts loaded until the user clicks play.
 */
function YouTubePlayer({ id, poster, posterFallback }: { id: string; poster: string; posterFallback?: string }) {
  const [playing, setPlaying] = useState(false);

  return (
    <div className="hp-vsl hp-vsl-yt">
      {playing ? (
        <iframe
          className="hp-vsl-frame"
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&modestbranding=1&playsinline=1`}
          title={VSL_TITLE}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        />
      ) : (
        <button
          type="button"
          className="hp-vsl-facade"
          onClick={() => setPlaying(true)}
          aria-label={`Play video: ${VSL_TITLE}`}
        >
          <picture>
            <source srcSet={poster} type="image/webp" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="hp-vsl-poster-img" src={posterFallback || poster} alt={VSL_TITLE} width={1280} height={720} />
          </picture>
          <span className="hp-vsl-top-pill"><Volume2 size={16} aria-hidden="true" /> Unmute &amp; Play</span>
        </button>
      )}
    </div>
  );
}

/** Vimeo embed: poster until tapped (Vimeo controls handle sound). */
function VimeoPlayer({ id, poster, posterFallback }: { id: string; poster: string; posterFallback?: string }) {
  const [on, setOn] = useState(false);
  return (
    <div className="hp-vsl">
      {on ? (
        <iframe className="hp-vsl-frame" src={`https://player.vimeo.com/video/${id}?autoplay=1&autopause=0&loop=0&title=0&byline=0&portrait=0`} title={VSL_TITLE} allow="autoplay; fullscreen; picture-in-picture" allowFullScreen />
      ) : (
        <button type="button" className="hp-vsl-facade" onClick={() => setOn(true)} aria-label={`Play: ${VSL_TITLE}`}>
          <picture>
            <source srcSet={poster} type="image/webp" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="hp-vsl-poster-img" src={posterFallback || poster} alt={VSL_TITLE} width={1280} height={720} />
          </picture>
        </button>
      )}
    </div>
  );
}

/**
 * 16:9 VSL player. Uses a lite click-to-play facade with the custom 1280x720 poster so the first
 * impression is crisp and zero third-party video JS loads until clicked. Source comes from config/vsl.ts.
 */
export function VslPlayer() {
  if (vsl.provider === "youtube" && vsl.id) return <YouTubePlayer id={vsl.id} poster={vsl.poster} posterFallback={vsl.posterFallback} />;
  if (vsl.provider === "vimeo" && vsl.id) return <VimeoPlayer id={vsl.id} poster={vsl.poster} posterFallback={vsl.posterFallback} />;
  if (vsl.provider === "file") return <FilePlayer src={vsl.src} poster={vsl.poster} />;
  return (
    <div className="hp-vsl">
      <picture>
        <source srcSet={vsl.poster} type="image/webp" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="hp-vsl-poster-img" src={vsl.posterFallback || vsl.poster} alt={VSL_TITLE} width={1280} height={720} />
      </picture>
    </div>
  );
}
