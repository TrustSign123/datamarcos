"use client";

import { useEffect, useState } from "react";
import { MessageCircle } from "lucide-react";

/** Mobile sticky CTA. Hidden while the hero (with its own CTA and the video) is on screen. */
export function MobileBar({ whatsappUrl, cta }: { whatsappUrl: string; cta: string }) {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const hero = document.querySelector(".hp-hero");
    if (!hero) return;
    const io = new IntersectionObserver(([entry]) => setShow(!entry.isIntersecting), { rootMargin: "-120px 0px 0px 0px" });
    io.observe(hero);
    return () => io.disconnect();
  }, []);
  return (
    <div className={`hp-mobilebar${show ? " is-visible" : ""}`} role="region" aria-label="Quick actions" aria-hidden={!show}>
      <button type="button" className="ds-btn ds-btn-primary" data-dm-lead data-cta={`Home preview mobile bar - ${cta}`} tabIndex={show ? 0 : -1}>{cta}</button>
      <a className="hp-mobilebar-wa" href={whatsappUrl} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp" tabIndex={show ? 0 : -1}><MessageCircle size={22} /></a>
    </div>
  );
}
