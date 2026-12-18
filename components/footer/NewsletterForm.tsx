"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { ArrowRight, Check, Loader2 } from "lucide-react";
import { LEAD_NOT_SURE, leadEndpoint } from "@/config/lead";
import { site } from "@/config/site";
import { readAttribution } from "@/lib/analytics";
import { PHONE_ERROR, readDetectedPhoneCountry, toE164 } from "@/lib/phone";

/**
 * Footer newsletter signup. Posts to the same site-wide lead endpoint (Google Sheet) as every other form,
 * marked with source/intent "newsletter". No new backend.
 */
export function NewsletterForm() {
  const [state, setState] = useState<"idle" | "loading" | "done" | "error">("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    if (String(data.get("website") || "")) { setState("done"); return; } // honeypot
    const email = String(data.get("email") || "").trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) { setState("error"); setMessage("Please enter a valid email address."); return; }
    const consentEmail = data.get("consent_email") === "on";
    const consentWhatsapp = data.get("consent_whatsapp") === "on";
    const phoneRaw = String(data.get("phone") || "").trim();
    // WhatsApp number is optional, unless the visitor asked for WhatsApp updates.
    if (consentWhatsapp && !phoneRaw) { setState("error"); setMessage("Please enter your WhatsApp number to receive updates on WhatsApp."); return; }
    const phone = phoneRaw ? toE164(phoneRaw, readDetectedPhoneCountry() || "IN") : "";
    if (phoneRaw && !phone) { setState("error"); setMessage(PHONE_ERROR); return; }
    setState("loading"); setMessage("");
    const attribution = readAttribution() as Record<string, string>;
    try {
      // text/plain keeps this a "simple" CORS request (no preflight), which Apps Script requires.
      const response = await fetch(leadEndpoint, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({
          name: "Newsletter subscriber", email, phone, course: LEAD_NOT_SURE,
          consent_email: consentEmail, consent_whatsapp: consentWhatsapp, consent_at: new Date().toISOString(),
          cta: "Footer - Newsletter Subscribe", intent: "newsletter", source: "newsletter",
          page: window.location.href,
          utm_source: attribution.utm_source || "", utm_medium: attribution.utm_medium || "", utm_campaign: attribution.utm_campaign || "",
          referrer: document.referrer || ""
        }),
        redirect: "follow"
      });
      const result = (await response.json()) as { ok?: boolean };
      if (!result.ok) throw new Error("not ok");
      form.reset();
      setState("done");
    } catch {
      setState("error");
      setMessage(`We couldn't subscribe you right now. Please try again, or email ${site.email}.`);
    }
  }

  if (state === "done") {
    return <p className="dmf-news-ok" role="status"><Check size={18} aria-hidden="true" /> You’re subscribed. Watch your inbox for AI career insights.</p>;
  }

  return (
    <form className="dmf-news-form" onSubmit={onSubmit} noValidate>
      <label className="dmf-sr" htmlFor="dmf-news-email">Email address</label>
      <input id="dmf-news-email" name="email" type="email" inputMode="email" autoComplete="email" placeholder="Enter your email" required aria-invalid={state === "error"} aria-describedby={message ? "dmf-news-msg" : undefined} />
      <label className="dmf-sr" htmlFor="dmf-news-phone">WhatsApp number</label>
      <input id="dmf-news-phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="WhatsApp number (optional)" />
      <div className="dmf-news-consent">
        <label className="dmf-news-check"><input type="checkbox" name="consent_email" /> <span>Send me course updates by email</span></label>
        <label className="dmf-news-check"><input type="checkbox" name="consent_whatsapp" /> <span>Send me updates on WhatsApp</span></label>
        <p className="dmf-news-note">
          Datamarcos (datamarcos.com) collects your name, email and phone number to send course updates and for counselling calls.
          You can withdraw your consent at any time by replying STOP on WhatsApp, clicking unsubscribe in our emails, or writing to Datamarcos at{" "}
          <a href={`mailto:${site.email}`}>{site.email}</a>. See our <Link href="/privacy-policy">Privacy Policy</Link>.
        </p>
      </div>
      <input className="dmf-hp" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <button type="submit" disabled={state === "loading"}>
        {state === "loading" ? <Loader2 className="dmf-spin" size={16} aria-hidden="true" /> : null}
        Subscribe {state !== "loading" && <ArrowRight size={16} aria-hidden="true" />}
      </button>
      {message && <p id="dmf-news-msg" className="dmf-news-err" role="alert">{message}</p>}
    </form>
  );
}
