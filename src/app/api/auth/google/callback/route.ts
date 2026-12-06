import { NextRequest, NextResponse } from "next/server";
import { signInWithGoogle } from "@/lib/accounts";

export async function GET(req: NextRequest) {
  const code = req.nextUrl.searchParams.get("code");
  const state = req.nextUrl.searchParams.get("state");
  const expectedState = req.cookies.get("orox_oauth_state")?.value;
  const nextPath = req.cookies.get("orox_oauth_next")?.value || "/";
  const safeNext = nextPath.startsWith("/") ? nextPath : "/";

  const redirectWithError = (reason: string) => {
    const url = new URL(safeNext, req.nextUrl.origin);
    url.searchParams.set("google_auth", reason);
    return NextResponse.redirect(url);
  };

  if (!code || !state || !expectedState || state !== expectedState) {
    return redirectWithError("state_mismatch");
  }

  const clientId = process.env.GOOGLE_CLIENT_ID;
  const clientSecret = process.env.GOOGLE_CLIENT_SECRET;
  if (!clientId || !clientSecret) {
    return redirectWithError("unconfigured");
  }

  const redirectUri = `${req.nextUrl.origin}/api/auth/google/callback`;

  try {
    const tokenRes = await fetch("https://oauth2.googleapis.com/token", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        code,
        client_id: clientId,
        client_secret: clientSecret,
        redirect_uri: redirectUri,
        grant_type: "authorization_code",
      }).toString(),
    });

    if (!tokenRes.ok) {
      return redirectWithError("token_error");
    }

    const tokenData = (await tokenRes.json()) as { access_token?: string };
    if (!tokenData.access_token) {
      return redirectWithError("token_error");
    }

    const userRes = await fetch(
      "https://www.googleapis.com/oauth2/v2/userinfo",
      {
        headers: { Authorization: `Bearer ${tokenData.access_token}` },
      }
    );

    if (!userRes.ok) {
      return redirectWithError("userinfo_error");
    }

    const profile = (await userRes.json()) as {
      email?: string;
      name?: string;
    };

    if (!profile.email) {
      return redirectWithError("no_email");
    }

    const account = await signInWithGoogle({
      email: profile.email,
      name: profile.name || profile.email.split("@")[0] || "ORoX User",
    });

    const successUrl = new URL(safeNext, req.nextUrl.origin);
    const res = NextResponse.redirect(successUrl);
    res.cookies.delete("orox_oauth_state");
    res.cookies.delete("orox_oauth_next");
    res.cookies.set("orox_oauth_user", JSON.stringify(account), {
      httpOnly: false,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 120,
    });
    return res;
  } catch {
    return redirectWithError("oauth_failed");
  }
}
