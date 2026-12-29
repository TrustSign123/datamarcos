"use client";

import { useState } from "react";
import { Play } from "lucide-react";
import { vsl, VSL_TITLE } from "@/config/vsl";

/** Same click-to-play youtube-nocookie facade as the homepage hero: no YouTube scripts until play is tapped. */
export function WebinarVideo() {
  const [playing, setPlaying] = useState(false);
  const id = vsl.provider === "youtube" ? vsl.id : "uPenDNqCj7M";
  const poster = "poster" in vsl ? vsl.poster : "/images/vsl/datamarcos-vsl-v2-poster.webp";
  const fallback = "posterFallback" in vsl && vsl.posterFallback ? vsl.posterFallback : "/images/vsl/datamarcos-vsl-v2-poster.jpg";
  return (
    <div className="wb-video">
      {playing ? (
        <iframe
          className="wb-video-frame"
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&modestbranding=1&playsinline=1`}
          title={VSL_TITLE}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        />
      ) : (
        <button type="button" className="wb-video-facade" onClick={() => setPlaying(true)} aria-label={`Play video: ${VSL_TITLE}`}>
          <picture>
            <source srcSet={poster} type="image/webp" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={fallback} alt={VSL_TITLE} width={1280} height={720} loading="lazy" />
          </picture>
          <span className="wb-video-play" aria-hidden="true"><Play size={26} fill="currentColor" /></span>
        </button>
      )}
    </div>
  );
}
