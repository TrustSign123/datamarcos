"use client";

import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { vsl, VSL_TITLE } from "@/config/vsl";

/* Minimal typings for the YouTube IFrame API. */
type YTPlayer = { unMute: () => void; mute: () => void; seekTo: (s: number, allowSeekAhead: boolean) => void; playVideo: () => void; destroy: () => void };
type YTNamespace = { Player: new (el: HTMLElement, opts: Record<string, unknown>) => YTPlayer };
declare global {
  interface Window { YT?: YTNamespace; onYouTubeIframeAPIReady?: () => void }
}

let ytApiPromise: Promise<YTNamespace> | null = null;
function loadYouTubeApi(): Promise<YTNamespace> {
  if (window.YT?.Player) return Promise.resolve(window.YT);
  if (!ytApiPromise) {
    ytApiPromise = new Promise((resolve) => {
      const prev = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => { prev?.(); if (window.YT) resolve(window.YT); };
      const s = document.createElement("script");
      s.src = "https://www.youtube.com/iframe_api";
      s.async = true;
      document.head.appendChild(s);
    });
  }
  return ytApiPromise;
}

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
 * YouTube (youtube-nocookie) via the IFrame API. Lite-embed: only the poster shows until the player
 * reports it is ready. Autoplay muted + playsinline; "Tap to unmute" calls unMute() and seekTo(0).
 */
function YouTubePlayer({ id, poster }: { id: string; poster: string }) {
  const hostRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<YTPlayer | null>(null);
  const [ready, setReady] = useState(false);
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    let cancelled = false;
    loadYouTubeApi().then((YT) => {
      if (cancelled || !hostRef.current) return;
      const mount = document.createElement("div");
      hostRef.current.appendChild(mount);
      playerRef.current = new YT.Player(mount, {
        host: "https://www.youtube-nocookie.com",
        videoId: id,
        playerVars: { autoplay: 1, mute: 1, playsinline: 1, rel: 0, modestbranding: 1, controls: 0, enablejsapi: 1, origin: window.location.origin },
        events: {
          onReady: (e: { target: YTPlayer }) => {
            if (cancelled) return;
            e.target.mute();
            if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) e.target.playVideo();
            setReady(true);
          }
        }
      });
    });
    return () => { cancelled = true; try { playerRef.current?.destroy(); } catch { /* already gone */ } };
  }, [id]);

  function toggleSound() {
    const p = playerRef.current;
    if (!p) return;
    if (muted) { p.unMute(); p.seekTo(0, true); p.playVideo(); setMuted(false); }
    else { p.mute(); setMuted(true); }
  }

  return (
    <div className="hp-vsl hp-vsl-yt">
      <div ref={hostRef} className="hp-vsl-frame" title={VSL_TITLE} />
      {!ready && (
        // eslint-disable-next-line @next/next/no-img-element
        <img className="hp-vsl-poster-img" src={poster} alt="" />
      )}
      {ready && <Pill muted={muted} onClick={toggleSound} />}
    </div>
  );
}

/** Vimeo embed: poster until tapped (Vimeo controls handle sound). */
function VimeoPlayer({ id, poster }: { id: string; poster: string }) {
  const [on, setOn] = useState(false);
  return (
    <div className="hp-vsl">
      {on ? (
        <iframe className="hp-vsl-frame" src={`https://player.vimeo.com/video/${id}?autoplay=1&autopause=0&loop=0&title=0&byline=0&portrait=0`} title={VSL_TITLE} allow="autoplay; fullscreen; picture-in-picture" allowFullScreen />
      ) : (
        <button type="button" className="hp-vsl-poster" onClick={() => setOn(true)} aria-label={`Play: ${VSL_TITLE}`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={poster} alt="" />
          <span className="hp-vsl-pill"><Volume2 size={20} aria-hidden="true" /> Tap to play with sound</span>
        </button>
      )}
    </div>
  );
}

/**
 * 16:9 VSL player. Autoplay is muted (browser policy); a large "Tap to unmute" pill turns sound on
 * and restarts from the beginning so the viewer hears the opening. Source comes from config/vsl.ts.
 */
export function VslPlayer() {
  if (vsl.provider === "youtube" && vsl.id) return <YouTubePlayer id={vsl.id} poster={vsl.poster} />;
  if (vsl.provider === "vimeo" && vsl.id) return <VimeoPlayer id={vsl.id} poster={vsl.poster} />;
  if (vsl.provider === "file") return <FilePlayer src={vsl.src} poster={vsl.poster} />;
  // Misconfigured source: show the poster only.
  return (
    <div className="hp-vsl">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="hp-vsl-poster-img" src={vsl.poster} alt={VSL_TITLE} />
    </div>
  );
}
