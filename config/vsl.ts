/**
 * Homepage VSL (video sales letter) source. Swap providers with ONE change here:
 *   { provider: "file", ... }                      self-hosted MP4 (preview default)
 *   { provider: "vimeo", id: "123456789" }         Vimeo embed
 *   { provider: "youtube", id: "dQw4w9WgXcQ" }     YouTube embed (privacy-enhanced host)
 * The 1080p master is not in the repo; the preview ships the 720p copy in public/videos/.
 */
export type VslSource =
  | { provider: "file"; src: string; srcHd?: string; poster: string }
  | { provider: "vimeo"; id: string; poster: string }
  | { provider: "youtube"; id: string; poster: string };

export const vsl: VslSource = {
  provider: "file",
  src: "/videos/datamarcos-vsl-v2-720p.mp4",
  poster: "/images/vsl/datamarcos-vsl-v2-poster.webp"
};

export const VSL_TITLE = "Datamarcos: hear from founder Deepesh Mishra";
