/**
 * AI Career Webinar + Exclusive Mentorship Session with Deepesh Mishra (application-only).
 * Change the date, time, seat count or close time here only.
 */
export const WEBINAR = {
  path: "/ai-career-webinar",
  /** Saturday 3 January 2027, 12:30 PM IST. Applications close when the webinar starts. */
  startsAt: "2027-01-03T12:30:00+05:30",
  closesAt: "2027-01-03T12:30:00+05:30",
  /** No end time has been specified; the session ends on the same day. */
  endDate: "2027-01-03",
  dateLabel: "Saturday, 3 January 2027",
  timeLabel: "12:30 PM IST",
  seats: 15,
  ctaTag: "webinar-ai-career-3jan",
  cvMaxBytes: 5 * 1024 * 1024,
  aspirationMinChars: 80
} as const;

export const WEBINAR_EXPERIENCE_OPTIONS = ["0–2", "3–5", "6–10", "11–15", "15+"] as const;

export function webinarClosed(now: number = Date.now()) {
  return now >= new Date(WEBINAR.closesAt).getTime();
}
