import { NextRequest, NextResponse } from "next/server";
import { iciciEnabled, readOrder, requestOrigin } from "@/lib/icici-pg";
import { callbackResponse, persistRecorded, resolveIcici } from "@/lib/icici-complete";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 60;

export async function GET(request: NextRequest) {
  if (!iciciEnabled()) return NextResponse.json({ error: "Not found." }, { status: 404 });
  const origin = requestOrigin(request);
  if (!origin) return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  const order = readOrder(request, request.nextUrl.searchParams.get("order") || "");
  if (!order) return callbackResponse(request, origin, { kind: "result", state: "invalid", created: Date.now() }, 404);
  const result = await resolveIcici(order);
  const response = callbackResponse(request, origin, result);
  persistRecorded(response, order, result);
  return response;
}
