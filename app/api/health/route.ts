import { NextResponse } from "next/server";

export const runtime = "nodejs";

export async function GET() {
  return NextResponse.json({
    ok: true,
    openaiKeyReady: Boolean(process.env.OPENAI_API_KEY),
    imageModel: process.env.IMAGE_MODEL || "gpt-image-1.5",
    imageQuality: process.env.IMAGE_QUALITY || "medium"
  });
}
