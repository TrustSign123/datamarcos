import { NextRequest, NextResponse } from "next/server";
import {
  RESULT_COOKIE, classifyIciciStatus, field, iciciStatus, orderCookie, seal, setIciciCookie,
  type IciciOrder, type IciciResult
} from "@/lib/icici-pg";
import { recordIciciPayment } from "@/lib/icici-record";

export async function resolveIcici(order: IciciOrder, callback?: Record<string, unknown>): Promise<IciciResult> {
  const base = {
    kind: "result" as const,
    id: order.id,
    course: order.course,
    amount: order.amount,
    page: order.page,
    test: order.test,
    created: Date.now()
  };
  let status: Record<string, unknown> | null = null;
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      status = await iciciStatus(order.id);
    } catch {
      status = null;
    }
    if (!status || classifyIciciStatus(order, status, callback) !== "pending") break;
    if (attempt === 0) await new Promise((r) => setTimeout(r, 1000));
  }
  if (!status) return { ...base, state: "pending" };
  const state = classifyIciciStatus(order, status, callback);
  const gatewayId = field(status, "txnID");
  const recorded = state === "success" ? await recordIciciPayment(order, gatewayId) : false;
  return { ...base, state, gatewayId, recorded };
}

export function resultMessage(r: IciciResult): { title: string; message: string } {
  switch (r.state) {
    case "success":
      return {
        title: "Payment received",
        message: r.test
          ? "Test payment successful. This was an ICICI test transaction; no real money was charged."
          : "Payment received. We’ll be in touch shortly about your enrolment."
      };
    case "failure":
      return { title: "Payment failed or cancelled", message: "Your payment was not completed. You can return to the program and try again, or talk to a counsellor if you were charged." };
    case "pending":
      return { title: "Payment pending", message: "We haven’t received confirmation of your payment yet. Check the status again in a moment. Please talk to a counsellor if you were charged." };
    default:
      return { title: "Payment could not be verified", message: "We could not verify this payment response. Please talk to a counsellor if you were charged." };
  }
}

export function callbackResponse(request: NextRequest, origin: string, result: IciciResult, status = 303): NextResponse {
  const wantsJson = (request.headers.get("accept") || "").includes("application/json");
  const response = wantsJson
    ? NextResponse.json({ ok: result.state === "success", ...result, ...resultMessage(result) }, { status: status === 303 ? 200 : status })
    : NextResponse.redirect(`${origin}/payment/icici`, 303);
  if (!wantsJson && result.state === "invalid") {
    // Rejected callbacks return an error and do not change any stored payment.
    const page = new NextResponse(
      `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Payment could not be verified | Datamarcos</title></head><body style="margin:0;background:#f6f7fb;color:#11141c;font-family:Arial,sans-serif"><main style="max-width:480px;margin:100px auto 40px;padding:32px 24px;background:#fff;border:1px solid #dfe3ec;border-radius:22px"><p style="color:#093da5;font-weight:700">DATAMARCOS</p><h1 style="font-size:26px">Payment could not be verified</h1><p style="line-height:1.6">We could not verify this payment response. Please talk to a counsellor if you were charged.</p><p><a href="/" style="color:#0c54e4">Return to Datamarcos</a></p></main></body></html>`,
      { status, headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" } }
    );
    return page;
  }
  if (result.state !== "invalid") {
    setIciciCookie(response, RESULT_COOKIE, seal(result));
  }
  response.headers.set("Cache-Control", "no-store");
  return response;
}

export function persistRecorded(response: NextResponse, order: IciciOrder, result: IciciResult) {
  if (result.state === "success" && result.recorded) {
    setIciciCookie(response, orderCookie(order.id), seal({ ...order, recorded: true, gatewayId: result.gatewayId }));
  }
}
