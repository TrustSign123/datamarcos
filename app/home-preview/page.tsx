import { permanentRedirect } from "next/navigation";

/** The homepage concept preview went live as the homepage (19 Dec 2026). Old preview links go to /. */
export default function HomePreviewRedirect() {
  permanentRedirect("/");
}
