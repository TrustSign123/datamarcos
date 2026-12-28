"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { CheckCircle2, FileText, Lock, Upload } from "lucide-react";
import { PhoneField } from "@/components/phone/PhoneField";
import { PHONE_ERROR, isValidInternationalPhone } from "@/lib/phone";
import { trackEvent, readAttribution } from "@/lib/analytics";
import { WEBINAR, WEBINAR_EXPERIENCE_OPTIONS, webinarClosed } from "@/config/webinar";
import { CV_MIME_BY_EXT, LINKEDIN_RE, cvExtension, normalizeLinkedIn } from "@/lib/webinar";

type Errors = Partial<Record<"fullName" | "email" | "phone" | "role" | "experience" | "linkedin" | "cv" | "aspiration" | "consent", string>>;

const EMAIL_RE = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
const MAX_UPLOAD_BYTES = Math.floor(4.2 * 1024 * 1024); // hosting limit for one request is 4.5 MB

function fmtSize(n: number) {
  return n >= 1024 * 1024 ? `${(n / 1024 / 1024).toFixed(1)} MB` : `${Math.max(1, Math.round(n / 1024))} KB`;
}

export function WebinarApplyForm({ initialClosed }: { initialClosed: boolean }) {
  const [closed, setClosed] = useState(initialClosed);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");
  const [serverError, setServerError] = useState("");
  const [cv, setCv] = useState<File | null>(null);
  const [aspirationLen, setAspirationLen] = useState(0);
  const started = useRef(false);
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (closed) return;
    const t = window.setInterval(() => { if (webinarClosed()) setClosed(true); }, 15000);
    if (webinarClosed()) setClosed(true);
    return () => window.clearInterval(t);
  }, [closed]);

  function markStart() {
    if (started.current) return;
    started.current = true;
    trackEvent("application_start", { form_id: WEBINAR.ctaTag, cta: WEBINAR.ctaTag });
  }

  function clear(key: keyof Errors) {
    setErrors((e) => (e[key] ? { ...e, [key]: undefined } : e));
  }

  function checkCv(file: File | null): string | undefined {
    if (!file) return "Please upload your CV (PDF, DOC or DOCX).";
    if (!CV_MIME_BY_EXT[cvExtension(file.name)]) return "Please upload a PDF, DOC or DOCX file.";
    if (file.size > WEBINAR.cvMaxBytes) return "Your CV must be 5 MB or smaller.";
    if (file.size > MAX_UPLOAD_BYTES) return "Please upload a CV smaller than 4 MB.";
    return undefined;
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const get = (k: string) => String(data.get(k) ?? "").trim();
    const next: Errors = {};
    if (get("fullName").length < 2) next.fullName = "Please enter your full name.";
    if (!EMAIL_RE.test(get("email"))) next.email = "Please enter a valid email address.";
    const phone = get("phone");
    if (!phone || !isValidInternationalPhone(phone)) next.phone = phone ? PHONE_ERROR : "Please enter your phone number with country code.";
    if (!get("role")) next.role = "Please enter your current role or job title.";
    if (!get("experience")) next.experience = "Please select your total years of experience.";
    if (!LINKEDIN_RE.test(normalizeLinkedIn(get("linkedin")))) next.linkedin = "Please enter your LinkedIn profile URL (linkedin.com/in/...).";
    const cvError = checkCv(cv);
    if (cvError) next.cv = cvError;
    if (get("aspiration").length < WEBINAR.aspirationMinChars) next.aspiration = `Please write at least ${WEBINAR.aspirationMinChars} characters (${get("aspiration").length} so far).`;
    if (data.get("consent") !== "on") next.consent = "Please tick the box to continue.";
    setErrors(next);
    const firstBad = Object.keys(next)[0];
    if (firstBad) {
      const el = form.querySelector<HTMLElement>(`[data-field="${firstBad}"] input, [data-field="${firstBad}"] select, [data-field="${firstBad}"] textarea`);
      el?.focus();
      el?.scrollIntoView({ block: "center", behavior: "smooth" });
      return;
    }

    const body = new FormData();
    for (const k of ["fullName", "email", "phone", "role", "company", "experience", "aspiration", "website"]) body.set(k, get(k));
    body.set("linkedin", normalizeLinkedIn(get("linkedin")));
    body.set("consent", "yes");
    if (cv) body.set("cv", cv, cv.name);
    body.set("page", window.location.href.slice(0, 300));
    try {
      const attr = readAttribution() as Record<string, string>;
      for (const k of ["utm_source", "utm_medium", "utm_campaign"]) if (attr?.[k]) body.set(k, attr[k]);
    } catch { /* attribution optional */ }

    setStatus("sending");
    setServerError("");
    try {
      const res = await fetch("/api/webinar-apply", { method: "POST", body });
      const result = (await res.json().catch(() => ({}))) as { ok?: boolean; closed?: boolean; error?: string };
      if (result.closed) { setClosed(true); setStatus("idle"); return; }
      if (!res.ok || !result.ok) throw new Error(result.error || "We couldn't save your application. Please try again.");
      trackEvent("application_submit", { form_id: WEBINAR.ctaTag, cta: WEBINAR.ctaTag });
      setStatus("done");
    } catch (err) {
      setStatus("idle");
      setServerError(err instanceof Error ? err.message : "We couldn't save your application. Please try again.");
    }
  }

  if (closed) {
    return (
      <div className="wb-form wb-closed" role="status">
        <Lock size={28} aria-hidden="true" />
        <h2>Applications closed</h2>
        <p>Applications for this webinar closed on {WEBINAR.dateLabel} at {WEBINAR.timeLabel}.</p>
      </div>
    );
  }

  if (status === "done") {
    return (
      <div className="wb-form wb-success" role="status" aria-live="polite">
        <CheckCircle2 size={36} aria-hidden="true" />
        <h2>Application received</h2>
        <p>Application received. Our team will review your profile and shortlisted candidates will receive an exclusive invitation by email/WhatsApp.</p>
        <p className="wb-success-perks">If shortlisted, you also get a free 1:1 career counselling call worth ₹3,000, the AI / FDE career blueprint and a step-by-step learning roadmap.</p>
      </div>
    );
  }

  const err = (k: keyof Errors) => errors[k] ? <p className="wb-err" id={`wb-err-${k}`}>{errors[k]}</p> : null;

  return (
    <form className="wb-form" onSubmit={onSubmit} onFocusCapture={markStart} noValidate aria-labelledby="wb-form-title">
      <p className="wb-form-kicker">Application only · {WEBINAR.seats} seats</p>
      <h2 id="wb-form-title">Apply for consideration</h2>
      <p className="wb-form-sub">Takes about 2 minutes. All fields are required unless marked optional.</p>

      <div className="wb-field" data-field="fullName">
        <label htmlFor="wb-name">Full name</label>
        <input id="wb-name" name="fullName" autoComplete="name" onChange={() => clear("fullName")} aria-invalid={!!errors.fullName} />
        {err("fullName")}
      </div>
      <div className="wb-field" data-field="email">
        <label htmlFor="wb-email">Email</label>
        <input id="wb-email" name="email" type="email" inputMode="email" autoComplete="email" onChange={() => clear("email")} aria-invalid={!!errors.email} />
        {err("email")}
      </div>
      <div className="wb-field wb-phone" data-field="phone">
        <label htmlFor="wb-phone">Phone (with country code)</label>
        <PhoneField id="wb-phone" name="phone" onValueChange={() => clear("phone")} />
        {err("phone")}
      </div>
      <div className="wb-row">
        <div className="wb-field" data-field="role">
          <label htmlFor="wb-role">Current role / job title</label>
          <input id="wb-role" name="role" autoComplete="organization-title" onChange={() => clear("role")} aria-invalid={!!errors.role} />
          {err("role")}
        </div>
        <div className="wb-field" data-field="experience">
          <label htmlFor="wb-exp">Total years of experience</label>
          <select id="wb-exp" name="experience" defaultValue="" onChange={() => clear("experience")} aria-invalid={!!errors.experience}>
            <option value="" disabled>Select</option>
            {WEBINAR_EXPERIENCE_OPTIONS.map((o) => <option key={o} value={o}>{o} years</option>)}
          </select>
          {err("experience")}
        </div>
      </div>
      <div className="wb-field" data-field="company">
        <label htmlFor="wb-company">Current company <span>(optional)</span></label>
        <input id="wb-company" name="company" autoComplete="organization" />
      </div>
      <div className="wb-field" data-field="linkedin">
        <label htmlFor="wb-linkedin">LinkedIn profile URL</label>
        <input id="wb-linkedin" name="linkedin" inputMode="url" placeholder="https://www.linkedin.com/in/your-name" onChange={() => clear("linkedin")} aria-invalid={!!errors.linkedin} />
        {err("linkedin")}
      </div>
      <div className="wb-field" data-field="cv">
        <label htmlFor="wb-cv">Upload your CV</label>
        <label className={`wb-file${cv ? " has-file" : ""}${errors.cv ? " bad" : ""}`} htmlFor="wb-cv">
          {cv ? <FileText size={22} aria-hidden="true" /> : <Upload size={22} aria-hidden="true" />}
          <span className="wb-file-text">
            <b>{cv ? cv.name : "Tap to choose your CV"}</b>
            <small>{cv ? fmtSize(cv.size) : "PDF, DOC or DOCX · max 5 MB"}</small>
          </span>
        </label>
        <input
          ref={fileRef}
          id="wb-cv"
          name="cv"
          type="file"
          className="wb-file-input"
          accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
          onChange={(e) => {
            const f = e.currentTarget.files?.[0] ?? null;
            setCv(f);
            setErrors((prev) => ({ ...prev, cv: f ? checkCv(f) : undefined }));
          }}
        />
        {err("cv")}
      </div>
      <div className="wb-field" data-field="aspiration">
        <label htmlFor="wb-aspiration">What are your career aspirations, and how do you see AI contributing to your professional growth?</label>
        <textarea id="wb-aspiration" name="aspiration" rows={5} onChange={(e) => { setAspirationLen(e.currentTarget.value.trim().length); clear("aspiration"); }} aria-invalid={!!errors.aspiration} />
        <p className={`wb-hint${aspirationLen >= WEBINAR.aspirationMinChars ? " ok" : ""}`} aria-live="polite">
          {aspirationLen >= WEBINAR.aspirationMinChars ? `✓ ${aspirationLen} characters` : `${aspirationLen} / ${WEBINAR.aspirationMinChars} characters minimum`}
        </p>
        {err("aspiration")}
      </div>

      <div className="wb-hp" aria-hidden="true">
        <label htmlFor="wb-website">Website</label>
        <input id="wb-website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="wb-field" data-field="consent">
        <label className={`wb-consent${errors.consent ? " bad" : ""}`}>
          <input type="checkbox" name="consent" onChange={() => clear("consent")} />
          <span>I agree that Datamarcos may store my application and CV, and contact me by email, phone or WhatsApp about this webinar. See the <a href="/privacy-policy" target="_blank" rel="noopener">Privacy Policy</a>.</span>
        </label>
        {err("consent")}
      </div>

      {serverError && <p className="wb-err wb-server-err" role="alert">{serverError}</p>}

      <button type="submit" className="wb-btn wb-submit" disabled={status === "sending"}>
        {status === "sending" ? "Submitting…" : "Submit application"}
      </button>
      <p className="wb-form-note">Submitting an application does not mean you are selected. Shortlisted candidates will receive an exclusive invitation.</p>
    </form>
  );
}
