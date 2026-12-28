import { NextResponse } from "next/server";
import { WEBINAR, webinarClosed } from "@/config/webinar";
import { PHONE_ERROR, isValidInternationalPhone, toE164 } from "@/lib/phone";
import { CV_MIME_BY_EXT, LINKEDIN_RE, cvExtension, isExperience, normalizeLinkedIn, sniffCv } from "@/lib/webinar";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const EMAIL_RE = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

function bad(error: string, status = 400, extra: Record<string, unknown> = {}) {
  return NextResponse.json({ ok: false, error, ...extra }, { status });
}

function str(form: FormData, key: string, max = 500) {
  const v = form.get(key);
  return typeof v === "string" ? v.trim().slice(0, max) : "";
}

/** Receives the multipart application, validates everything server-side, and forwards it to the webinar Apps Script. */
export async function POST(request: Request) {
  if (webinarClosed()) return bad("Applications closed.", 410, { closed: true });

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return bad("Invalid form submission.");
  }
  if (str(form, "website")) return NextResponse.json({ ok: true }); // honeypot

  const fullName = str(form, "fullName", 120);
  const email = str(form, "email", 160);
  const phoneRaw = str(form, "phone", 30);
  const role = str(form, "role", 120);
  const company = str(form, "company", 120);
  const experience = str(form, "experience", 10);
  const linkedin = normalizeLinkedIn(str(form, "linkedin", 300));
  const aspiration = str(form, "aspiration", 4000);
  const consent = str(form, "consent", 10);

  if (fullName.length < 2) return bad("Please enter your full name.");
  if (!EMAIL_RE.test(email)) return bad("Please enter a valid email address.");
  const phone = toE164(phoneRaw);
  if (!phone || !isValidInternationalPhone(phone)) return bad(PHONE_ERROR);
  if (!role) return bad("Please enter your current role or job title.");
  if (!isExperience(experience)) return bad("Please select your total years of experience.");
  if (!LINKEDIN_RE.test(linkedin)) return bad("Please enter your LinkedIn profile URL (linkedin.com/in/...).");
  if (aspiration.length < WEBINAR.aspirationMinChars) return bad(`Please write at least ${WEBINAR.aspirationMinChars} characters about your AI career aspiration.`);
  if (consent !== "yes" && consent !== "on") return bad("Please agree to be contacted about your application.");

  const cv = form.get("cv");
  if (!(cv instanceof File) || cv.size === 0) return bad("Please upload your CV (PDF, DOC or DOCX).");
  if (cv.size > WEBINAR.cvMaxBytes) return bad("Your CV must be 5 MB or smaller.");
  const ext = cvExtension(cv.name);
  if (!CV_MIME_BY_EXT[ext]) return bad("Please upload your CV as a PDF, DOC or DOCX file.");
  const bytes = new Uint8Array(await cv.arrayBuffer());
  const kind = sniffCv(bytes);
  if (kind !== ext) return bad("The CV file doesn't look like a valid PDF, DOC or DOCX. Please upload another file.");

  const endpoint = process.env.WEBINAR_APPS_SCRIPT_URL;
  const token = process.env.WEBINAR_APPS_SCRIPT_TOKEN;
  if (!endpoint || !token) {
    return bad("Applications are not connected yet. Please try again later or WhatsApp us.", 503);
  }

  const payload = {
    token,
    fullName, email, phone, role, company, experience, linkedin, aspiration,
    consent: "yes",
    cvName: cv.name.slice(0, 200),
    cvMime: CV_MIME_BY_EXT[ext],
    cvBase64: Buffer.from(bytes).toString("base64"),
    page: str(form, "page", 300),
    utm_source: str(form, "utm_source", 100),
    utm_medium: str(form, "utm_medium", 100),
    utm_campaign: str(form, "utm_campaign", 100),
    cta: WEBINAR.ctaTag
  };

  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      cache: "no-store",
      redirect: "follow"
    });
    const text = await res.text();
    let result: { ok?: boolean; closed?: boolean; error?: string } = {};
    try { result = JSON.parse(text); } catch { /* non-JSON means failure */ }
    if (result.closed) return bad("Applications closed.", 410, { closed: true });
    if (!res.ok || !result.ok) throw new Error("Apps Script did not confirm the application.");
    return NextResponse.json({ ok: true });
  } catch {
    return bad("We couldn't save your application. Please try again or WhatsApp us.", 502);
  }
}
