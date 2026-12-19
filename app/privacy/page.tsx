import { permanentRedirect } from "next/navigation";

// /privacy moved to the canonical Privacy Policy URL, /privacy-policy (2026-12-18). 308 keeps old links and bookmarks working.
export default function PrivacyRedirectPage() {
  permanentRedirect("/privacy-policy");
}
