import { NextResponse } from "next/server";

export const runtime = "nodejs";

// Unfolds short Google Maps share links (maps.app.goo.gl/...) so the admin can read the coordinates.
// Only Google Maps hosts are accepted.
const OK = /^https:\/\/(maps\.app\.goo\.gl\/|goo\.gl\/maps\/|(www\.)?google\.[a-z.]+\/maps|maps\.google\.[a-z.]+\/)/i;

export async function GET(req: Request) {
  const url = new URL(req.url).searchParams.get("url") || "";
  if (!OK.test(url)) return NextResponse.json({ error: "Not a Google Maps link" }, { status: 400 });
  try {
    const res = await fetch(url, { redirect: "follow", headers: { "user-agent": "Mozilla/5.0" } });
    return NextResponse.json({ url: res.url });
  } catch {
    return NextResponse.json({ error: "Could not open the link" }, { status: 502 });
  }
}
