/**
 * Homepage VSL (video sales letter) source. Swap providers with ONE change here:
 *   { provider: "youtube", id: "VIDEO_ID" }        youtube-nocookie lite click-to-play embed (primary)
 *   { provider: "vimeo", id: "123456789" }         Vimeo embed
 *   { provider: "file", src: "/videos/x.mp4" }     self-hosted MP4
 * Current: YouTube, unlisted, on the Datamarcos_official channel (https://youtu.be/uPenDNqCj7M).
 */
export type VslSource =
  | { provider: "file"; src: string; poster: string; posterFallback?: string }
  | { provider: "youtube"; id: string; poster: string; posterFallback?: string }
  | { provider: "vimeo"; id: string; poster: string; posterFallback?: string };

const POSTER = "/images/vsl/datamarcos-vsl-v2-poster.webp";
const POSTER_FALLBACK = "/images/vsl/datamarcos-vsl-v2-poster.jpg";

export const vsl: VslSource = {
  provider: "youtube",
  id: "uPenDNqCj7M",
  poster: POSTER,
  posterFallback: POSTER_FALLBACK
};

export const VSL_TITLE = "Datamarcos: hear from founder Deepesh Mishra";
