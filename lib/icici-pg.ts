/** Server-only ICICI Bank Orange Payment Gateway helpers. */
import { createCipheriv, createDecipheriv, createHmac, randomBytes, timingSafeEqual } from "crypto";
import type { NextRequest, NextResponse } from "next/server";
import type { FeeSlug, PaymentType } from "@/config/fees";

export type IciciData = Record<string, unknown>;
export type IciciState = "success" | "failure" | "pending" | "invalid";

export type IciciOrder = {
  kind: "order";
  id: string;
  slug: FeeSlug;
  type: PaymentType;
  course: string;
  amount: string;
  name: string;
  email: string;
  phone: string;
  page: string;
  created: number;
  test: boolean;
  recorded?: boolean;
  gatewayId?: string;
};

export type IciciResult = {
  kind: "result";
  state: IciciState;
  id?: string;
  gatewayId?: string;
  course?: string;
  amount?: string;
  page?: string;
  test?: boolean;
  recorded?: boolean;
  created: number;
};

export function iciciConfig() {
  return {
    base: (process.env.ICICI_PG_BASE_URL || "").replace(/\/+$/, ""),
    mid: process.env.ICICI_PG_MID || "",
    agg: process.env.ICICI_PG_AGG_ID || "",
    key: process.env.ICICI_PG_KEY || ""
  };
}

function apiRoots() {
  const { base } = iciciConfig();
  try {
    const u = new URL(base);
    if (u.protocol !== "https:") return null;
    const uat = u.hostname.includes("uat");
    const path = u.pathname.replace(/\/+$/, "");
    return { root: base + (path ? "" : uat ? "/tsp/pg/api" : "/pg/api"), uat };
  } catch {
    return null;
  }
}

export function iciciIsTest() {
  return Boolean(apiRoots()?.uat);
}

export function iciciEnabled() {
  if (process.env.NEXT_PUBLIC_ICICI_PG_ENABLED !== "true") return false;
  const c = iciciConfig();
  const roots = apiRoots();
  if (!roots || !c.mid || !c.agg || !c.key) return false;
  // Never expose the bank's test gateway on the live site.
  if (process.env.VERCEL_ENV === "production" && roots.uat) return false;
  return true;
}

export function iciciSmallTestAllowed() {
  return iciciEnabled() && iciciIsTest() && (process.env.VERCEL_ENV === "preview" || process.env.NODE_ENV === "development");
}

export function iciciHash(data: IciciData): string {
  const { key } = iciciConfig();
  const text = Object.keys(data).sort().map((k) => {
    if (k === "secureHash") return "";
    const v = data[k];
    if (v === null || v === undefined || v === "") return "";
    return typeof v === "object" ? JSON.stringify(v) : String(v);
  }).join("");
  return createHmac("sha256", key).update(text, "utf8").digest("hex").toLowerCase();
}

function equal(a: string, b: string) {
  const x = Buffer.from(a, "utf8");
  const y = Buffer.from(b, "utf8");
  return x.length === y.length && timingSafeEqual(x, y);
}

export function verifyIciciHash(data: IciciData): boolean {
  const received = data.secureHash;
  if (typeof received !== "string" || !/^[a-fA-F0-9]{64}$/.test(received)) return false;
  return equal(iciciHash(data), received.toLowerCase());
}

async function post(path: string, data: Record<string, string>): Promise<IciciData> {
  const roots = apiRoots();
  if (!roots) throw new Error("ICICI is not configured.");
  const response = await fetch(roots.root + path, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ...data, secureHash: iciciHash(data) }),
    cache: "no-store",
    signal: AbortSignal.timeout(15000)
  });
  const body = await response.json().catch(() => null);
  if (!body || typeof body !== "object" || Array.isArray(body)) throw new Error(`ICICI returned HTTP ${response.status}.`);
  return body as IciciData;
}

function istNow() {
  const d = new Date(Date.now() + 330 * 60 * 1000);
  return d.toISOString().replace(/[-:T]/g, "").slice(0, 14);
}

export function newIciciId() {
  return "DM" + istNow().slice(2) + randomBytes(3).toString("hex");
}

export async function initiateIcici(order: IciciOrder, returnURL: string): Promise<string> {
  const c = iciciConfig();
  const data: Record<string, string> = {
    merchantId: c.mid,
    aggregatorID: c.agg,
    merchantTxnNo: order.id,
    amount: order.amount,
    currencyCode: "356",
    payType: "0",
    customerEmailID: order.email,
    transactionType: "SALE",
    returnURL,
    txnDate: istNow()
  };
  const asciiName = order.name.replace(/[^a-zA-Z0-9 ]/g, " ").replace(/\s+/g, " ").trim().slice(0, 45);
  if (asciiName) data.customerName = asciiName;
  const mobile = order.phone.replace(/\D/g, "");
  if (mobile && mobile.length <= 13) data.customerMobileNo = mobile;

  const r = await post("/v2/initiateSale", data);
  if (str(r.responseCode) !== "R1000") {
    console.error("ICICI initiateSale failed", { code: str(r.responseCode), description: str(r.responseDescription) });
    throw new Error("ICICI did not start the payment.");
  }
  if (!verifyIciciHash(r) || str(r.merchantTxnNo) !== order.id || field(r, "merchantId") !== c.mid) {
    throw new Error("ICICI response could not be verified.");
  }
  const redirect = new URL(str(r.redirectURI));
  const host = redirect.hostname.toLowerCase();
  const baseHost = new URL(c.base).hostname.toLowerCase();
  const allowed = host === baseHost || host.endsWith(".icicibank.com") || host.endsWith(".icici.bank.in");
  if (redirect.protocol !== "https:" || !allowed || !str(r.tranCtx)) throw new Error("ICICI returned an invalid payment page.");
  if (host.includes("uat") !== iciciIsTest()) throw new Error("ICICI returned a payment page for another environment.");
  redirect.searchParams.set("tranCtx", str(r.tranCtx));
  return redirect.toString();
}

export function str(v: unknown): string {
  return v === null || v === undefined ? "" : String(v);
}

export function field(data: IciciData, name: string): string {
  const k = Object.keys(data).find((key) => key.toLowerCase() === name.toLowerCase());
  return k ? str(data[k]) : "";
}

export function sameAmount(a: string, b: string): boolean {
  const re = /^\d+(\.\d{1,2})?$/;
  return re.test(a) && re.test(b) && Math.round(Number(a) * 100) === Math.round(Number(b) * 100);
}

export async function iciciStatus(id: string): Promise<IciciData> {
  const c = iciciConfig();
  return post("/command", {
    merchantId: c.mid,
    aggregatorID: c.agg,
    merchantTxnNo: id,
    originalTxnNo: id,
    transactionType: "STATUS"
  });
}

const successCodes = ["000", "0000"];

function verifyStatusHash(status: IciciData): boolean {
  if (verifyIciciHash(status)) return true;
  // ICICI's status API omits oth_charge when signing its response, unlike the
  // browser callback. The charge itself is never used to determine payment status.
  if (!Object.prototype.hasOwnProperty.call(status, "oth_charge")) return false;
  const rest = { ...status };
  delete rest.oth_charge;
  return verifyIciciHash(rest);
}

export function classifyIciciStatus(order: IciciOrder, status: IciciData, callback?: IciciData): Exclude<IciciState, "invalid"> {
  const c = iciciConfig();
  if (!verifyStatusHash(status)) return "pending";
  const callbackCode = callback ? str(callback.responseCode) : "";
  const txnStatus = str(status.txnStatus);
  if (successCodes.includes(str(status.responseCode)) && txnStatus === "SUC" && successCodes.includes(str(status.txnResponseCode))) {
    const matches =
      field(status, "merchantId") === c.mid &&
      str(status.merchantTxnNo) === order.id &&
      sameAmount(field(status, "amount"), order.amount) &&
      (!field(status, "aggregatorID") || field(status, "aggregatorID") === c.agg) &&
      (!field(status, "currencyCode") || field(status, "currencyCode") === "356") &&
      Boolean(field(status, "txnID")) &&
      (!callback || !field(callback, "txnID") || field(callback, "txnID") === field(status, "txnID"));
    return matches ? "success" : "failure";
  }
  if (txnStatus === "REJ" || txnStatus === "ERR") return "failure";
  if (callback && !successCodes.includes(callbackCode) && callbackCode !== "R1000") return "failure";
  return "pending";
}

function encryptionKey() {
  return createHmac("sha256", iciciConfig().key).update("datamarcos-icici-order-cookie-v1").digest();
}

export function seal(value: IciciOrder | IciciResult, environment = process.env.VERCEL_ENV || "development"): string {
  const iv = randomBytes(12);
  const cipher = createCipheriv("aes-256-gcm", encryptionKey(), iv);
  cipher.setAAD(Buffer.from(environment + ":" + iciciConfig().mid));
  const enc = Buffer.concat([cipher.update(JSON.stringify(value), "utf8"), cipher.final()]);
  return Buffer.concat([iv, cipher.getAuthTag(), enc]).toString("base64url");
}

export function unseal<T extends IciciOrder | IciciResult>(token: string | undefined, kind: T["kind"]): T | null {
  if (!token) return null;
  try {
    const raw = Buffer.from(token, "base64url");
    const decipher = createDecipheriv("aes-256-gcm", encryptionKey(), raw.subarray(0, 12));
    decipher.setAAD(Buffer.from((process.env.VERCEL_ENV || "development") + ":" + iciciConfig().mid));
    decipher.setAuthTag(raw.subarray(12, 28));
    const value = JSON.parse(Buffer.concat([decipher.update(raw.subarray(28)), decipher.final()]).toString("utf8")) as T;
    if (value.kind !== kind || Date.now() - value.created > 24 * 60 * 60 * 1000) return null;
    return value;
  } catch {
    return null;
  }
}

export const RESULT_COOKIE = "dm_icici_result";
export function orderCookie(id: string) {
  return "dm_icici_" + id;
}

export function readOrder(request: NextRequest, id: string): IciciOrder | null {
  if (!/^[A-Za-z0-9]{1,20}$/.test(id)) return null;
  const order = unseal<IciciOrder>(request.cookies.get(orderCookie(id))?.value, "order");
  return order && order.id === id ? order : null;
}

export function setIciciCookie(response: NextResponse, name: string, value: string, clear = false) {
  const secure = process.env.NODE_ENV === "production";
  response.cookies.set(name, clear ? "" : value, {
    httpOnly: true,
    secure,
    // The bank returns the customer with a cross-site form POST.
    sameSite: secure ? "none" : "lax",
    path: "/",
    maxAge: clear ? 0 : 24 * 60 * 60
  });
}

export function requestOrigin(request: Request): string | null {
  const url = new URL(request.url);
  const host = (request.headers.get("x-forwarded-host") || request.headers.get("host") || url.host).toLowerCase();
  const known = new Set([
    "datamarcos.com",
    "www.datamarcos.com",
    process.env.VERCEL_URL || "",
    process.env.VERCEL_BRANCH_URL || "",
    process.env.VERCEL_PROJECT_PRODUCTION_URL || ""
  ].filter(Boolean));
  if (known.has(host)) return `https://${host}`;
  if (process.env.VERCEL_ENV === "preview" && /^datamarcos-[a-z0-9-]+-nexora-4ff0\.vercel\.app$/.test(host)) return `https://${host}`;
  if (process.env.NODE_ENV !== "production" && /^(localhost|127\.0\.0\.1)(:\d+)?$/.test(host)) return `http://${host}`;
  return null;
}
