/**
 * Homepage VSL (video sales letter) source. Swap providers with ONE change here:
 *   { provider: "youtube", id: "VIDEO_ID" }        youtube-nocookie embed via the IFrame API (primary)
 *   { provider: "vimeo", id: "123456789" }         Vimeo embed
 *   { provider: "file", src: "/videos/x.mp4" }     self-hosted MP4 (the preview's 720p file was removed once the VSL moved to YouTube)
 * Current: YouTube, unlisted, on the Datamarcos_official channel (https://youtu.be/uPenDNqCj7M).
 */
export type VslSource =
  | { provider: "file"; src: string; poster: string }
  | { provider: "youtube"; id: string; poster: string }
  | { provider: "vimeo"; id: string; poster: string };

const POSTER = "/images/vsl/datamarcos-vsl-v2-poster.webp";

export const vsl: VslSource = {
  provider: "youtube",
  id: "uPenDNqCj7M",
  poster: POSTER
};

export const VSL_TITLE = "Datamarcos: hear from founder Deepesh Mishra";
