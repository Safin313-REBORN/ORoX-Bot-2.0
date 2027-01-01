import crypto from "node:crypto";
import type { NextRequest, NextResponse } from "next/server";
import type { PublicAccount } from "@/lib/accounts";

export const SESSION_COOKIE_NAME = "orox_session";
const SESSION_TTL_SECONDS = 60 * 60 * 24 * 7; // 7 days

const globalForSession = globalThis as typeof globalThis & {
  __oroxEphemeralSecret?: string;
};

function getSessionSecret(): string {
  const configured =
    process.env.SESSION_SECRET ||
    process.env.OROX_ADMIN_API_KEY ||
    process.env.GOOGLE_CLIENT_SECRET;
  if (configured && configured.length >= 16) {
    return configured;
  }
  if (!globalForSession.__oroxEphemeralSecret) {
    globalForSession.__oroxEphemeralSecret = crypto
      .randomBytes(32)
      .toString("hex");
  }
  return globalForSession.__oroxEphemeralSecret;
}

interface SessionPayload {
  account: PublicAccount;
  exp: number;
}

export function createSessionToken(account: PublicAccount): string {
  const payload: SessionPayload = {
    account,
    exp: Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS,
  };
  const encoded = Buffer.from(JSON.stringify(payload), "utf8").toString(
    "base64url"
  );
  const sig = crypto
    .createHmac("sha256", getSessionSecret())
    .update(encoded)
    .digest("base64url");
  return `${encoded}.${sig}`;
}

export function verifySessionToken(token: string): PublicAccount | null {
  const parts = token.split(".");
  if (parts.length !== 2) return null;
  const [encoded, sig] = parts;
  if (!encoded || !sig) return null;

  const expectedSig = crypto
    .createHmac("sha256", getSessionSecret())
    .update(encoded)
    .digest("base64url");

  const sigBuf = Buffer.from(sig);
  const expectedBuf = Buffer.from(expectedSig);
  if (
    sigBuf.length !== expectedBuf.length ||
    !crypto.timingSafeEqual(sigBuf, expectedBuf)
  ) {
    return null;
  }

  try {
    const parsed = JSON.parse(
      Buffer.from(encoded, "base64url").toString("utf8")
    ) as SessionPayload;
    if (
      !parsed?.account?.id ||
      typeof parsed.exp !== "number" ||
      parsed.exp < Math.floor(Date.now() / 1000)
    ) {
      return null;
    }
    return parsed.account;
  } catch {
    return null;
  }
}

export function getSessionAccount(req: NextRequest): PublicAccount | null {
  const token = req.cookies.get(SESSION_COOKIE_NAME)?.value;
  if (!token) return null;
  return verifySessionToken(token);
}

export function setSessionCookie(
  res: NextResponse,
  account: PublicAccount
): void {
  const token = createSessionToken(account);
  res.cookies.set(SESSION_COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: SESSION_TTL_SECONDS,
  });
}

export function clearSessionCookie(res: NextResponse): void {
  res.cookies.set(SESSION_COOKIE_NAME, "", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 0,
  });
}
