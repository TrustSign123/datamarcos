import { leadEndpoint } from "@/config/lead";
import { paymentIntentLabel } from "@/config/fees";
import type { IciciOrder } from "@/lib/icici-pg";

const globalState = globalThis as typeof globalThis & { __iciciRecords?: Map<string, Promise<boolean>> };
const records = globalState.__iciciRecords || (globalState.__iciciRecords = new Map<string, Promise<boolean>>());

/** Records a verified ICICI payment in the same sheet as Razorpay payments. */
export async function recordIciciPayment(order: IciciOrder, gatewayId: string): Promise<boolean> {
  if (order.recorded) return true;
  const existing = records.get(order.id);
  if (existing) return existing;
  const promise = (async () => {
    try {
      if (!leadEndpoint) return false;
      const intent = paymentIntentLabel(order.type, order.course);
      const label = order.test ? "TEST ICICI UAT" : "ICICI payment received";
      const response = await fetch(leadEndpoint, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({
          name: order.test ? `TEST - ${order.name}` : order.name,
          email: order.email,
          phone: order.phone,
          course: order.course,
          // The Leads sheet keeps only the first 120 characters of this field.
          cta: `${label} – ${gatewayId} – ${order.id} – INR ${Number(order.amount)} – ${intent}`.slice(0, 120),
          intent,
          page: order.page,
          market: "in",
          type: order.type,
          amount: Number(order.amount),
          currency: "INR",
          payment_id: gatewayId,
          icici_order_id: order.id,
          payment_gateway: "icici",
          utm_source: order.test ? "icici_uat" : "icici",
          utm_medium: "checkout",
          utm_campaign: order.type,
          referrer: ""
        }),
        redirect: "follow",
        signal: AbortSignal.timeout(15000)
      });
      const body = await response.json().catch(() => null) as { ok?: boolean } | null;
      return response.ok && body?.ok === true;
    } catch {
      return false;
    }
  })();
  records.set(order.id, promise);
  const ok = await promise;
  if (!ok) {
    records.delete(order.id);
    console.error("ICICI payment recording failed", { order: order.id });
  }
  if (records.size > 1000) {
    const first = records.keys().next().value;
    if (first) records.delete(first);
  }
  return ok;
}
