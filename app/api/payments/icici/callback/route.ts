import { NextRequest, NextResponse } from "next/server";
import { field, iciciConfig, iciciEnabled, readOrder, requestOrigin, sameAmount, str, verifyIciciHash } from "@/lib/icici-pg";
import { callbackResponse, persistRecorded, resolveIcici } from "@/lib/icici-complete";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 60;

export async function POST(request: NextRequest) {
  if (!iciciEnabled()) return NextResponse.json({ error: "Not found." }, { status: 404 });
  const origin = requestOrigin(request);
  if (!origin) return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  const reject = (status = 400) => callbackResponse(request, origin, { kind: "result", state: "invalid", created: Date.now() }, status);

  let data: Record<string, unknown> = Object.create(null);
  try {
    const raw = await request.text();
    if (raw.length > 20000) return reject(413);
    const type = (request.headers.get("content-type") || "").toLowerCase();
    if (type.includes("application/json")) {
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return reject();
      data = parsed;
    } else if (type.includes("application/x-www-form-urlencoded") || type.includes("multipart/form-data")) {
      let params: Array<[string, string]>;
      if (type.includes("multipart/form-data")) {
        const form = await new Response(raw, { headers: { "Content-Type": request.headers.get("content-type") || "" } }).formData();
        params = [];
        let invalid = false;
        form.forEach((v, k) => {
          if (typeof v !== "string") invalid = true;
          else params.push([k, v]);
        });
        if (invalid) return reject();
      } else {
        params = Array.from(new URLSearchParams(raw).entries());
      }
      for (const [k, v] of params) {
        if (Object.prototype.hasOwnProperty.call(data, k)) return reject();
        data[k] = v;
      }
    } else {
      return reject(415);
    }
  } catch {
    return reject();
  }

  // Only the POST body is signed. Query parameters are ignored.
  if (!verifyIciciHash(data)) return reject();
  const c = iciciConfig();
  const order = readOrder(request, str(data.merchantTxnNo));
  if (!order) return reject();
  if (field(data, "merchantId") !== c.mid) return reject();
  if (field(data, "aggregatorID") && field(data, "aggregatorID") !== c.agg) return reject();
  const callbackAmount = field(data, "amount");
  if (callbackAmount && !sameAmount(callbackAmount, order.amount)) return reject();
  if (field(data, "currencyCode") && field(data, "currencyCode") !== "356") return reject();

  const result = await resolveIcici(order, data);
  const response = callbackResponse(request, origin, result);
  persistRecorded(response, order, result);
  return response;
}

export async function GET(request: NextRequest) {
  if (!iciciEnabled()) return NextResponse.json({ error: "Not found." }, { status: 404 });
  const origin = requestOrigin(request);
  if (!origin) return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  return callbackResponse(request, origin, { kind: "result", state: "invalid", created: Date.now() }, 405);
}
