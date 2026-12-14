"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { X } from "lucide-react";
import { trackEvent } from "@/lib/analytics";
import { CHRISTMAS_OFFER, CHRISTMAS_WHATSAPP_URL, isChristmasOfferActive } from "@/config/christmas-offer";
import "./christmas-offer.css";

const CHECK_MS = 400;

function alreadySeen() {
  try {
    return sessionStorage.getItem(CHRISTMAS_OFFER.sessionKey) === "1";
  } catch {
    return false;
  }
}

function markSeen() {
  try {
    sessionStorage.setItem(CHRISTMAS_OFFER.sessionKey, "1");
  } catch {
    /* private mode */
  }
}

/** True when another site dialog (lead form, payment, video) is open, so the two never stack. */
function anotherDialogOpen() {
  if (document.querySelector('[aria-modal="true"]:not(.xm-popup-dialog)')) return true;
  const leadHost = document.getElementById("dm-lead-modal");
  return Boolean(leadHost?.shadowRoot?.querySelector(".overlay.open"));
}

/** Site-wide Christmas offer poster popup. Shows once per tab session, as soon as the page is ready. */
export function ChristmasOfferPopup() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const previousFocus = useRef<HTMLElement | null>(null);
  const previousOverflow = useRef("");

  const hidden = CHRISTMAS_OFFER.hiddenPathPrefixes.some((p) => pathname === p || (pathname || "").startsWith(p + "/"));

  const close = useCallback(() => {
    setOpen(false);
    markSeen();
  }, []);

  // Decide whether to show: within the date window, not seen this session, and no other dialog open.
  useEffect(() => {
    if (hidden || open || alreadySeen() || !isChristmasOfferActive()) return;
    let timer = 0;
    const tryOpen = () => {
      if (alreadySeen() || !isChristmasOfferActive()) return;
      if (anotherDialogOpen()) {
        timer = window.setTimeout(tryOpen, CHECK_MS);
        return;
      }
      previousFocus.current = document.activeElement as HTMLElement | null;
      setOpen(true);
    };
    timer = window.setTimeout(tryOpen, 300);
    return () => window.clearTimeout(timer);
  }, [hidden, open, pathname]);

  // While open: lock scroll, focus the close button, handle Esc and keep Tab inside the dialog.
  useEffect(() => {
    if (!open) return;
    previousOverflow.current = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    closeRef.current?.focus();

    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        close();
        return;
      }
      if (event.key !== "Tab" || !dialogRef.current) return;
      const items = Array.from(dialogRef.current.querySelectorAll<HTMLElement>("button, a[href]"));
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
    document.addEventListener("keydown", onKey);

    // If the lead form or another dialog opens on top, step aside.
    const observer = new MutationObserver(() => {
      if (anotherDialogOpen()) setOpen(false);
    });
    observer.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ["class", "aria-hidden", "inert"] });

    return () => {
      document.removeEventListener("keydown", onKey);
      observer.disconnect();
      document.documentElement.style.overflow = previousOverflow.current;
      previousFocus.current?.focus?.();
    };
  }, [open, close]);

  if (!open) return null;

  const onWhatsApp = (source: string) => {
    trackEvent("whatsapp_click", { cta: "christmas_offer_" + source });
    markSeen();
    setOpen(false);
  };

  return (
    <div className="xm-popup" onMouseDown={(e) => { if (e.target === e.currentTarget) close(); }}>
      <div className="xm-popup-backdrop" onClick={close} aria-hidden="true" />
      <div ref={dialogRef} className="xm-popup-dialog" role="dialog" aria-modal="true" aria-labelledby="xm-popup-title">
        <button ref={closeRef} type="button" className="xm-popup-close" aria-label="Close Christmas offer" onClick={close}>
          <X size={20} strokeWidth={2.5} aria-hidden="true" />
        </button>
        <a
          className="xm-poster"
          href={CHRISTMAS_WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          data-cta="christmas_offer_poster"
          aria-label={"Christmas Offer: Flat " + CHRISTMAS_OFFER.percent + "% OFF on all courses. Valid till " + CHRISTMAS_OFFER.validTillLabel + ". Claim on WhatsApp (opens in a new tab)"}
          onClick={() => onWhatsApp("poster")}
        >
          <svg className="xm-poster-art" viewBox="0 0 440 230" aria-hidden="true" focusable="false">
            <defs>
              <linearGradient id="xm-sky" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#0a1b44" />
                <stop offset="1" stopColor="#1557e5" />
              </linearGradient>
            </defs>
            <rect width="440" height="230" fill="url(#xm-sky)" />
            <g fill="#ffffff" opacity=".85">
              {[[30, 40], [90, 90], [150, 30], [210, 70], [330, 36], [390, 88], [415, 30], [60, 150], [380, 160], [250, 22], [120, 20]].map(([x, y], i) => (
                <circle key={i} cx={x} cy={y} r={i % 3 === 0 ? 2.4 : 1.6} />
              ))}
            </g>
            <g stroke="#dbe7ff" strokeWidth="1.6" strokeLinecap="round" opacity=".9" fill="none">
              {[[300, 80], [40, 100], [190, 120]].map(([x, y], i) => (
                <g key={i} transform={"translate(" + x + " " + y + ")"}>
                  <path d="M0-9V9M-7.8-4.5 7.8 4.5M-7.8 4.5 7.8-4.5" />
                </g>
              ))}
            </g>
            {/* Christmas tree */}
            <g transform="translate(220 0)">
              <rect x="-9" y="176" width="18" height="22" rx="2" fill="#8b5a2b" />
              <path d="M0 48 46 108H-46Z" fill="#1f9d55" />
              <path d="M0 82 62 150H-62Z" fill="#178a49" />
              <path d="M0 120 78 196H-78Z" fill="#127a3f" />
              <path d="M0 26 9 44 29 46 14 59 18 79 0 69-18 79-14 59-29 46-9 44Z" fill="#ffd54a" />
              <g fill="#e0313b">
                <circle cx="-12" cy="96" r="5" /><circle cx="20" cy="132" r="5" /><circle cx="-30" cy="140" r="5" />
                <circle cx="8" cy="168" r="5" /><circle cx="-44" cy="180" r="5" /><circle cx="40" cy="180" r="5" />
              </g>
              <g fill="#ffd54a">
                <circle cx="14" cy="100" r="3.5" /><circle cx="-20" cy="122" r="3.5" /><circle cx="34" cy="158" r="3.5" /><circle cx="-8" cy="150" r="3.5" />
              </g>
            </g>
            {/* Gifts */}
            <g transform="translate(84 170)">
              <rect x="0" y="12" width="52" height="40" rx="3" fill="#e0313b" />
              <rect x="22" y="12" width="8" height="40" fill="#ffd54a" />
              <rect x="-3" y="4" width="58" height="12" rx="2" fill="#c62833" />
              <path d="M26 4c-10-14-24-2-12 0Zm0 0c10-14 24-2 12 0Z" fill="#ffd54a" />
            </g>
            <g transform="translate(312 182)">
              <rect x="0" y="10" width="44" height="32" rx="3" fill="#ffffff" />
              <rect x="18" y="10" width="8" height="32" fill="#e0313b" />
              <rect x="-3" y="3" width="50" height="10" rx="2" fill="#eef4ff" />
              <path d="M22 3c-9-12-20-2-10 0Zm0 0c9-12 20-2 10 0Z" fill="#e0313b" />
            </g>
            <path d="M0 206c60-16 120-16 180-4s140 14 260-6v34H0Z" fill="#ffffff" opacity=".95" />
          </svg>

          <span className="xm-poster-body">
            <span className="xm-poster-kicker">🎄 Christmas Offer</span>
            <span id="xm-popup-title" className="xm-poster-title">
              Flat <strong>{CHRISTMAS_OFFER.percent}% OFF</strong>
              <span className="xm-poster-sub">on all courses</span>
            </span>
            <span className="xm-poster-valid">Valid till {CHRISTMAS_OFFER.validTillLabel}</span>
            <span className="xm-poster-cta">
              <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.4-3c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.4.1-.7.3-.9.9-1 2.1-.3 3.4a11 11 0 0 0 4.4 4.2c1.6.7 2.3.8 3.1.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2l-.1-.1Z" /></svg>
              Claim on WhatsApp
            </span>
          </span>
        </a>
      </div>
    </div>
  );
}
