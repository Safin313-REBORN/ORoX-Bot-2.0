import crypto from "node:crypto";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  const clientId = process.env.GOOGLE_CLIENT_ID;
  const nextPath = req.nextUrl.searchParams.get("next") || "/";
  const safeNext = nextPath.startsWith("/") ? nextPath : "/";

  if (!clientId || !process.env.GOOGLE_CLIENT_SECRET) {
    const fallbackUrl = new URL(safeNext, req.nextUrl.origin);
    fallbackUrl.searchParams.set("google_auth", "unconfigured");
    return NextResponse.redirect(fallbackUrl);
  }

  const state = crypto.randomBytes(16).toString("hex");
  const redirectUri = `${req.nextUrl.origin}/api/auth/google/callback`;

  const googleAuthUrl = new URL("https://accounts.google.com/o/oauth2/v2/auth");
  googleAuthUrl.searchParams.set("client_id", clientId);
  googleAuthUrl.searchParams.set("redirect_uri", redirectUri);
  googleAuthUrl.searchParams.set("response_type", "code");
  googleAuthUrl.searchParams.set("scope", "openid email profile");
  googleAuthUrl.searchParams.set("prompt", "select_account");
  googleAuthUrl.searchParams.set("state", state);

  const isProd = process.env.NODE_ENV === "production";
  const res = NextResponse.redirect(googleAuthUrl);
  res.cookies.set("orox_oauth_state", state, {
    httpOnly: true,
    sameSite: "lax",
    secure: isProd,
    path: "/",
    maxAge: 600,
  });
  res.cookies.set("orox_oauth_next", safeNext, {
    httpOnly: true,
    sameSite: "lax",
    secure: isProd,
    path: "/",
    maxAge: 600,
  });

  return res;
}
