import { revalidatePath } from "next/cache";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const secret = process.env.REVALIDATE_SECRET;
  if (!secret || req.headers.get("x-revalidate-secret") !== secret) {
    return NextResponse.json({ revalidated: false }, { status: 401 });
  }
  const { paths } = await req.json().catch(() => ({ paths: [] }));
  const ok = (Array.isArray(paths) ? paths : [])
    .filter((p: unknown): p is string => typeof p === "string" && p.startsWith("/") && p.length < 200)
    .slice(0, 20);
  ok.forEach((p) => revalidatePath(p));
  return NextResponse.json({ revalidated: true, paths: ok });
}
