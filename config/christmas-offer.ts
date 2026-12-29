/**
 * Christmas offer popup (site-wide overlay poster, 14 Dec 2026).
 * Edit this file to change the dates, discount, WhatsApp number or pre-filled message.
 * Promo + WhatsApp only: prices, config/fees.ts and Razorpay checkout are not affected.
 */
export const CHRISTMAS_OFFER = {
  /** Discount shown on the poster. */
  percent: 20,
  /** First moment the popup may show (14 Dec 2026, 00:00 IST). */
  startsAt: "2026-12-14T00:00:00+05:30",
  /** Last moment the popup may show (31 Dec 2026, 23:59 IST). It hides itself after this. */
  endsAt: "2026-12-28T00:00:00+05:30", // Turned off completely (Deepesh, 28 Dec 2026 23:30 IST).
  validTillLabel: "31 Dec 2026",
  /** WhatsApp number in international format, digits only. */
  whatsappNumber: "919625988950",
  whatsappMessage: "I want to know about Christmas offer",
  /** sessionStorage key: the popup shows once per browser tab session. */
  sessionKey: "dm_christmas_offer_seen",
  /** Routes where the popup is not shown (the authenticated learner hub, as with the earlier offer popup). */
  hiddenPathPrefixes: ["/lms", "/ai-career-webinar"]
} as const;

export const CHRISTMAS_WHATSAPP_URL =
  "https://wa.me/" + CHRISTMAS_OFFER.whatsappNumber + "?text=" + encodeURIComponent(CHRISTMAS_OFFER.whatsappMessage);

export function isChristmasOfferActive(now: number = Date.now()): boolean {
  return now >= Date.parse(CHRISTMAS_OFFER.startsAt) && now <= Date.parse(CHRISTMAS_OFFER.endsAt);
}
