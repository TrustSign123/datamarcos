"use client";

import { useEffect, useState } from "react";

/** Live countdown to the batch start (6 Jan 2027, 00:00 IST). Renders nothing once the start has passed. */
export function NewYearCountdown({ targetIso }: { targetIso: string }) {
  const target = Date.parse(targetIso);
  const [left, setLeft] = useState<number | null>(null);
  useEffect(() => {
    const tick = () => setLeft(target - Date.now());
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, [target]);
  if (left === null || left <= 0) return null;
  const s = Math.floor(left / 1000);
  const parts: [number, string][] = [[Math.floor(s / 86400), "days"], [Math.floor((s % 86400) / 3600), "hrs"], [Math.floor((s % 3600) / 60), "min"], [s % 60, "sec"]];
  return (
    <p className="ny-countdown" aria-label="Time until the batch starts">
      <span className="ny-countdown-label">Batch starts in</span>
      {parts.map(([v, l]) => <span key={l} className="ny-countdown-part"><b>{String(v).padStart(2, "0")}</b><small>{l}</small></span>)}
    </p>
  );
}
