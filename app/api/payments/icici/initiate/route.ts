import { NextRequest, NextResponse } from "next/server";
import { PROGRAM_PRICE } from "@/config/fees";
import { feeQuote, isFeeSlug, isPaymentType, paymentAmountMinor } from "@/config/fees";
import { getMarket } from "@/lib/geo-server";
import { toE164 } from "@/lib/phone";
import {
  iciciEnabled, iciciIsTest, iciciSmallTestAllowed, initiateIcici, newIciciId,
  orderCookie, requestOrigin, seal, setIciciCookie, type IciciOrder
} from "@/lib/icici-pg";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: NextRequest) {
  if (!iciciEnabled()) return NextResponse.json({ error: "Not found." }, { status: 404 });
  const origin = requestOrigin(request);
  if (!origin) return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  const sentOrigin = request.headers.get("origin");
  if (sentOrigin && sentOrigin !== origin) return NextResponse.json({ error: "Invalid request." }, { status: 403 });

  let body: Record<string, unknown>;
  try {
    body = await request.json();
    if (!body || typeof body !== "object" || Array.isArray(body)) throw new Error("invalid");
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
  const name = String(body.name || "").trim();
  const email = String(body.email || "").trim();
  const phone = toE164(String(body.phone || "").trim()) || "";
  if (name.length < 2 || name.length > 100 || !/[a-zA-Z\u0900-\u097F]/.test(name) || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) || !phone) {
    return NextResponse.json({ error: "Please enter your name, email and a valid phone number." }, { status: 400 });
  }
  if (email.length > 48) {
    return NextResponse.json({ error: "ICICI accepts email addresses up to 48 characters. Please use another payment option or a shorter email address." }, { status: 400 });
  }
  const slug = String(body.slug || "");
  const type = String(body.type || "");
  if (!isFeeSlug(slug) || !Object.prototype.hasOwnProperty.call(PROGRAM_PRICE, slug) || !isPaymentType(type)) {
    return NextResponse.json({ error: "Unknown program or payment type." }, { status: 400 });
  }
  const market = await getMarket();
  const quote = feeQuote(slug, market);
  if (quote.currency !== "INR" || (body.currency !== undefined && body.currency !== "INR")) {
    return NextResponse.json({ error: "ICICI is available for INR payments only." }, { status: 400 });
  }
  if (type === "seat" && !quote.seatAvailable) {
    return NextResponse.json({ error: "A seat reservation is not offered for this program." }, { status: 400 });
  }
  const smallTest = body.uatTest === true;
  if (smallTest && !iciciSmallTestAllowed()) {
    return NextResponse.json({ error: "Test payments are not available." }, { status: 400 });
  }
  let page = `/programs/${slug}`;
  if (typeof body.page === "string" && body.page.startsWith("/") && !body.page.startsWith("//") && !body.page.includes("\\") && body.page.length <= 200) {
    page = body.page;
  }

  const order: IciciOrder = {
    kind: "order",
    id: newIciciId(),
    slug,
    type,
    course: quote.leadCourse,
    amount: smallTest ? "1.00" : (paymentAmountMinor(quote, type) / 100).toFixed(2),
    name,
    email,
    phone,
    page,
    created: Date.now(),
    test: iciciIsTest()
  };
  const returnURL = `${origin}/api/payments/icici/callback`;
  if (returnURL.length > 128) return NextResponse.json({ error: "The payment return address is too long." }, { status: 400 });

  try {
    const redirectUrl = await initiateIcici(order, returnURL);
    const response = NextResponse.json({ ok: true, orderId: order.id, redirectUrl }, { headers: { "Cache-Control": "no-store" } });
    // Keep the cookie header small when a visitor starts several payments.
    const previous = request.cookies.getAll().filter((c) => c.name.startsWith("dm_icici_") && c.name !== "dm_icici_result");
    for (const c of previous.slice(0, Math.max(0, previous.length - 3))) setIciciCookie(response, c.name, "", true);
    setIciciCookie(response, orderCookie(order.id), seal(order));
    return response;
  } catch (error) {
    console.error("ICICI initiation error", { order: order.id, message: error instanceof Error ? error.message : "unknown" });
    return NextResponse.json({ error: "Could not start the ICICI payment. Please try again, or talk to a counsellor." }, { status: 502 });
  }
}
