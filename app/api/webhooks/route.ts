import { NextResponse } from "next/server";

export async function POST(request: Request) {
  console.log("inside webhook");
  const body = await request.json();
  console.log("🔥 Webhook Received:", body);

  return Response.json({ success: true });
}
