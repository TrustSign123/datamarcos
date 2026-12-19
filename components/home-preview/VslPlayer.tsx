"use client";

import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { vsl, VSL_TITLE } from "@/config/vsl";

/**
 * 16:9 VSL player. Autoplay is muted (browser policy); a large "Tap to unmute" pill turns sound on
 * and restarts from the beginning so the viewer hears the opening. Source comes from config/vsl.ts.
 */
export function VslPlayer() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);
  const [embedOn, setEmbedOn] = useState(false);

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

  if (vsl.provider !== "file") {
    const src = vsl.provider === "vimeo"
      ? `https://player.vimeo.com/video/${vsl.id}?autoplay=1&muted=1&autopause=0&loop=0&title=0&byline=0&portrait=0`
      : `https://www.youtube-nocookie.com/embed/${vsl.id}?autoplay=1&mute=1&rel=0&playsinline=1`;
    return (
      <div className="hp-vsl">
        {embedOn ? (
          <iframe className="hp-vsl-frame" src={src} title={VSL_TITLE} allow="autoplay; fullscreen; picture-in-picture" allowFullScreen />
        ) : (
          <button type="button" className="hp-vsl-poster" onClick={() => setEmbedOn(true)} aria-label={`Play: ${VSL_TITLE}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={vsl.poster} alt="" />
            <span className="hp-vsl-pill"><Volume2 size={20} aria-hidden="true" /> Tap to play with sound</span>
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="hp-vsl">
      <video
        ref={videoRef}
        className="hp-vsl-video"
        poster={vsl.poster}
        muted
        autoPlay
        playsInline
        controls={!muted}
        preload="metadata"
        aria-label={VSL_TITLE}
      >
        <source src={vsl.src} type="video/mp4" />
      </video>
      <button type="button" className={`hp-vsl-pill${muted ? "" : " is-on"}`} onClick={toggleSound} aria-pressed={!muted}>
        {muted ? <VolumeX size={20} aria-hidden="true" /> : <Volume2 size={20} aria-hidden="true" />}
        {muted ? "Tap to unmute" : "Mute"}
      </button>
    </div>
  );
}
