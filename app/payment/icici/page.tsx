import type { Metadata } from "next";
import Link from "next/link";
import { cookies } from "next/headers";
import { notFound } from "next/navigation";
import { RESULT_COOKIE, iciciEnabled, unseal, type IciciResult } from "@/lib/icici-pg";
import { resultMessage } from "@/lib/icici-complete";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "Payment status | Datamarcos",
  robots: { index: false, follow: false }
};

export default async function IciciPaymentPage() {
  if (!iciciEnabled()) notFound();
  const result = unseal<IciciResult>((await cookies()).get(RESULT_COOKIE)?.value, "result")
    || { kind: "result" as const, state: "invalid" as const, created: Date.now() };
  const { title, message } = resultMessage(result);
  const success = result.state === "success";
  return (
    <section style={{ minHeight: "65vh", padding: "150px 20px 80px" }} data-payment-state={result.state}>
      <div style={{ maxWidth: 520, margin: "0 auto", background: "#fff", color: "#11141c", border: "1px solid #dfe3ec", borderRadius: 22, padding: 32, boxShadow: "0 12px 36px rgba(20,25,40,.08)" }}>
        <p style={{ color: "#093da5", fontSize: 12, fontWeight: 800, letterSpacing: ".1em", textTransform: "uppercase" }}>ICICI secure checkout{result.test ? " · Test mode" : ""}</p>
        <h1 style={{ fontSize: 30, margin: "12px 0" }}>{title}</h1>
        <div role="status" style={{ padding: "12px 16px", borderRadius: 14, lineHeight: 1.6, background: success ? "#e8f7ef" : result.state === "pending" ? "#fff6df" : "#fdeeee", color: success ? "#146c43" : result.state === "pending" ? "#795600" : "#a50909" }}>{message}</div>
        {result.id && (
          <dl style={{ display: "grid", gridTemplateColumns: "1fr 1.4fr", gap: "10px 16px", margin: "24px 0", fontSize: 14 }}>
            <dt>Program</dt><dd style={{ margin: 0 }}>{result.course}</dd>
            <dt>Amount</dt><dd style={{ margin: 0 }}>₹{Number(result.amount).toLocaleString("en-IN")}</dd>
            <dt>Order ID</dt><dd style={{ margin: 0, overflowWrap: "anywhere" }}>{result.id}</dd>
            {result.gatewayId && <><dt>ICICI transaction ID</dt><dd style={{ margin: 0, overflowWrap: "anywhere" }}>{result.gatewayId}</dd></>}
          </dl>
        )}
        {(result.state === "pending" || (success && !result.recorded)) && result.id && (
          <p style={{ margin: "20px 0" }}><a href={`/api/payments/icici/status?order=${encodeURIComponent(result.id)}`} style={{ color: "#0c54e4", fontWeight: 700 }}>Check payment status</a></p>
        )}
        <Link href={result.page || "/"} style={{ display: "inline-flex", marginTop: 12, background: "#0c54e4", color: "#fff", padding: "12px 20px", borderRadius: 999, fontWeight: 700 }}>Return to program</Link>
      </div>
    </section>
  );
}
