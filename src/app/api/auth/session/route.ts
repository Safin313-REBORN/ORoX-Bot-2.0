import { NextRequest, NextResponse } from "next/server";
import { clearSessionCookie, getSessionAccount } from "@/lib/session";

export async function GET(req: NextRequest) {
  const account = getSessionAccount(req);
  return NextResponse.json({ account }, { status: 200 });
}

export async function DELETE() {
  const res = NextResponse.json({ ok: true }, { status: 200 });
  clearSessionCookie(res);
  return res;
}
