"use client";

import { FormEvent, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, Info } from "lucide-react";
import { LEAD_NOT_SURE, leadEndpoint } from "@/config/lead";
import { env, site } from "@/config/site";
import { gaEvent, pageWithAttribution, readAttribution, trackEvent } from "@/lib/analytics";
import { PhoneField } from "@/components/phone/PhoneField";
import { PHONE_ERROR, isValidInternationalPhone } from "@/lib/phone";
import { rememberLeadUnlock } from "@/components/lead/leadUnlock";

type FieldErrors = Partial<Record<"name" | "email" | "phone" | "consent", boolean>>;

const NOT_CONNECTED = `Our enquiry form is being set up. Please WhatsApp us at ${site.phone} or email ${site.email} and we'll call you back.`;
const GENERIC_ERROR = `We couldn't submit right now. Please try again, or WhatsApp us at ${site.phone}.`;

/**
 * Hero lead form card modelled on the Interview Kickstart landing layout.
 * Reuses the exact same Apps Script endpoint, payload shape, PhoneField (+91 default + international),
 * validation, analytics and DPDP consent flow as LeadModal/LeadForm.
 */
export function HeroLeadForm({ cohortShort }: { cohortShort: string }) {
  const [errors, setErrors] = useState<FieldErrors>({});
  const [banner, setBanner] = useState("");
  const [loading, setLoading] = useState(false);
  const [doneName, setDoneName] = useState<string | null>(null);
  const formRef = useRef<HTMLFormElement>(null);

  const clear = (field: keyof FieldErrors) => {
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: false }));
  };

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBanner("");
    const data = new FormData(event.currentTarget);
    if (String(data.get("website") || "")) {
      setDoneName("");
      return;
    }

    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const phone = String(data.get("phone") || "").trim();

    const next: FieldErrors = {
      name: !(name.length >= 2 && /[a-zA-Zऀ-ॿ]/.test(name)),
      email: !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email),
      phone: !isValidInternationalPhone(phone),
      consent: data.get("consent") !== "on"
    };
    setErrors(next);
    if (Object.values(next).some(Boolean)) return;
    if (!leadEndpoint) {
      setBanner(NOT_CONNECTED);
      return;
    }

    const ctaLabel = "home-hero";
    const course = LEAD_NOT_SURE;
    const attribution = readAttribution() as Record<string, string>;
    setLoading(true);
    try {
      const response = await fetch(leadEndpoint, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({
          name,
          email,
          phone,
          course,
          cta: ctaLabel,
          intent: "",
          page: pageWithAttribution(window.location.href, attribution),
          utm_source: attribution.utm_source || "",
          utm_medium: attribution.utm_medium || "",
          utm_campaign: attribution.utm_campaign || "",
          utm_term: attribution.utm_term || "",
          utm_content: attribution.utm_content || "",
          gclid: attribution.gclid || "",
          fbclid: attribution.fbclid || "",
          li_fat_id: attribution.li_fat_id || "",
          Ref: attribution.Ref || "",
          referrer: document.referrer || ""
        }),
        redirect: "follow"
      });
      const result = (await response.json()) as { ok?: boolean; errors?: string[] };
      if (!result.ok) throw new Error(result.errors?.join(" ") || GENERIC_ERROR);
      formRef.current?.reset();
      rememberLeadUnlock(course);
      setDoneName(name);
      trackEvent("application_submit", { cta: ctaLabel, course });
      gaEvent("generate_lead", { form_id: "home_hero_lead", course, cta: ctaLabel });
      (window as Window & { fbq?: (...args: unknown[]) => void }).fbq?.("track", "Lead", { content_name: course });
    } catch (error) {
      const message = error instanceof Error ? error.message : "";
      setBanner(message && !/fetch|network|json|unexpected/i.test(message) ? message : GENERIC_ERROR);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="hp-form-card">
      <p className="hp-form-chip">Next cohort: {cohortShort}</p>
      {doneName !== null ? (
        <div className="hp-form-done" aria-live="polite">
          <div className="hp-form-tick" aria-hidden="true"><Check size={24} strokeWidth={3} /></div>
          <h3>Thanks{doneName ? `, ${doneName.split(" ")[0]}` : ""}! You’re all set.</h3>
          <p>Our program advisor will call you shortly with program details and next batch timings. Want a faster reply?</p>
          <a className="ds-btn ds-btn-primary" href={env.whatsappUrl} target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a>
        </div>
      ) : (
        <>
          <p className="hp-form-kicker">Talk to a program advisor</p>
          <h2 className="hp-form-title">Get Started with a <em>FREE Counselling Call</em></h2>
          <form ref={formRef} className="hp-form" noValidate onSubmit={onSubmit}>
            <div className={`hp-field${errors.name ? " is-bad" : ""}`}>
              <label htmlFor="hp-hero-name">Name <span className="hp-req">*</span></label>
              <input id="hp-hero-name" name="name" type="text" autoComplete="name" placeholder="Enter your full name" maxLength={100} onInput={() => clear("name")} />
              {errors.name && <span className="hp-err">Please enter your full name.</span>}
            </div>

            <div className={`hp-field${errors.email ? " is-bad" : ""}`}>
              <label htmlFor="hp-hero-email">Email ID <span className="hp-req">*</span></label>
              <input id="hp-hero-email" name="email" type="email" autoComplete="email" placeholder="you@example.com" maxLength={150} onInput={() => clear("email")} />
              {errors.email && <span className="hp-err">Please enter a valid email address.</span>}
            </div>

            <div className={`hp-field${errors.phone ? " is-bad" : ""}`}>
              <label htmlFor="hp-hero-phone">Contact Number <span className="hp-req">*</span></label>
              <PhoneField id="hp-hero-phone" name="phone" onValueChange={() => clear("phone")} />
              <p className="hp-field-note"><Info size={13} aria-hidden="true" /> Used to share program details and call you back</p>
              {errors.phone && <span className="hp-err">{PHONE_ERROR}</span>}
            </div>

            <input className="hp-honeypot" type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />

            <label className={`hp-consent${errors.consent ? " is-bad" : ""}`}>
              <input type="checkbox" name="consent" defaultChecked onChange={() => clear("consent")} />
              <span>By sharing your details you agree to be contacted by Datamarcos and accept our <Link href="/privacy-policy">Privacy Policy</Link>.</span>
            </label>

            {banner && <p className="hp-form-banner" role="alert">{banner}</p>}

            <button className="hp-form-submit" type="submit" disabled={loading}>
              {loading ? "Submitting..." : <>Proceed <ArrowRight size={17} aria-hidden="true" /></>}
            </button>
          </form>
        </>
      )}
    </div>
  );
}
