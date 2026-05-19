import { NextResponse } from "next/server";

export async function GET(request: Request, { params }: { params: Promise<{ code: string }> }) {
  const { code } = await params;
  const url = new URL(request.url);
  const preview = url.searchParams.get("preview") === "1";
  const endpoint = `${process.env.NEXT_PUBLIC_FUNCTIONS_BASE_URL}/resolveLink?code=${encodeURIComponent(code)}`;
  const res = await fetch(endpoint);

  if (!res.ok) {
    return NextResponse.json({ error: "Link not found" }, { status: res.status });
  }

  const payload = await res.json();
  if (preview) return NextResponse.json(payload);
  return NextResponse.redirect(`${url.origin}/i/${code}`);
}
