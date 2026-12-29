"use client";

import { useEffect, useState } from "react";
import { WEBINAR } from "@/config/webinar";

const TARGET = new Date(WEBINAR.startsAt).getTime();

function parts(ms: number) {
  const s = Math.max(0, Math.floor(ms / 1000));
  return { d: Math.floor(s / 86400), h: Math.floor((s % 86400) / 3600), m: Math.floor((s % 3600) / 60), s: s % 60 };
}

/** Countdown to the webinar start. Renders placeholders until mounted so server and client HTML match. */
export function WebinarCountdown({ compact = false }: { compact?: boolean }) {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    setNow(Date.now());
    const t = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(t);
  }, []);
  const p = now === null ? null : parts(TARGET - now);
  if (now !== null && now >= TARGET) return <p className="wb-count-live">The webinar has started.</p>;
  const cells: [string, number | null][] = [["Days", p?.d ?? null], ["Hours", p?.h ?? null], ["Mins", p?.m ?? null], ["Secs", p?.s ?? null]];
  return (
    <div className={`wb-count${compact ? " wb-count-compact" : ""}`} role="timer" aria-label="Countdown to the webinar">
      {cells.map(([label, value]) => (
        <div className="wb-count-cell" key={label}>
          <b>{value === null ? "--" : String(value).padStart(2, "0")}</b>
          <span>{label}</span>
        </div>
      ))}
    </div>
  );
}
