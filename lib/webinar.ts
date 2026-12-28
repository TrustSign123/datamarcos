import { WEBINAR, WEBINAR_EXPERIENCE_OPTIONS } from "@/config/webinar";

export const CV_MIME_BY_EXT: Record<string, string> = {
  pdf: "application/pdf",
  doc: "application/msword",
  docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
};

export const LINKEDIN_RE = /^https?:\/\/([a-z]{2,3}\.)?linkedin\.com\/in\/[^/?#\s]+\/?(\?.*)?$/i;

export function normalizeLinkedIn(value: string) {
  const v = value.trim();
  if (!v) return "";
  return /^https?:\/\//i.test(v) ? v : `https://${v.replace(/^\/+/, "")}`;
}

export function cvExtension(name: string) {
  const m = /\.([a-z0-9]+)$/i.exec(name.trim());
  return m ? m[1].toLowerCase() : "";
}

/** Detect the real file type from its first bytes: PDF (%PDF), DOCX (ZIP PK\3\4), DOC (OLE D0 CF 11 E0). */
export function sniffCv(bytes: Uint8Array): "pdf" | "doc" | "docx" | "" {
  if (bytes.length > 4 && bytes[0] === 0x25 && bytes[1] === 0x50 && bytes[2] === 0x44 && bytes[3] === 0x46) return "pdf";
  if (bytes.length > 4 && bytes[0] === 0x50 && bytes[1] === 0x4b && bytes[2] === 0x03 && bytes[3] === 0x04) return "docx";
  if (bytes.length > 8 && bytes[0] === 0xd0 && bytes[1] === 0xcf && bytes[2] === 0x11 && bytes[3] === 0xe0) return "doc";
  return "";
}

export function isExperience(value: string) {
  return (WEBINAR_EXPERIENCE_OPTIONS as readonly string[]).includes(value);
}

export { WEBINAR };
