import { feeQuote, type FeeSlug } from "@/config/fees";
import { getMarket } from "@/lib/geo-server";
import { razorpayConfigured } from "@/lib/razorpay-server";
import { FeesEnrolmentClient } from "./FeesEnrolmentClient";
import { iciciEnabled, iciciIsTest, iciciSmallTestAllowed } from "@/lib/icici-pg";
import { cohortFor } from "@/config/new-year-batch";

export async function FeesEnrolment({ slug }: { slug: FeeSlug }) {
  const market = await getMarket();
  const quote = feeQuote(slug, market);
  const icici = quote.currency === "INR" && iciciEnabled();
  return <FeesEnrolmentClient quote={quote} paymentsEnabled={razorpayConfigured()} cohortLong={cohortFor(slug).long} iciciEnabled={icici} iciciTest={icici && iciciIsTest()} iciciSmallTest={icici && iciciSmallTestAllowed()} />;
}
