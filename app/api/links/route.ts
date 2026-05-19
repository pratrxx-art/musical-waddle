import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const body = await request.json();
  const authHeader = request.headers.get("authorization") || "";
  const res = await fetch(`${process.env.NEXT_PUBLIC_FUNCTIONS_BASE_URL}/createLink`, {
    method: "POST",
    headers: { "content-type": "application/json", authorization: authHeader },
    body: JSON.stringify(body)
  });
  const payload = await res.json();
  return NextResponse.json(payload, { status: res.status });
}
