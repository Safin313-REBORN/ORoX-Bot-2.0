import crypto from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import { getDataDir } from "@/lib/data-dir";

export type AuthProvider = "google" | "phone" | "email";

export interface AccountRecord {
  id: string;
  provider: AuthProvider;
  name: string;
  email?: string;
  phone?: string;
  passwordHash?: string;
  createdAt: string;
}

export interface PublicAccount {
  id: string;
  provider: AuthProvider;
  name: string;
  email?: string;
  phone?: string;
}

const ACCOUNTS_FILE = path.join(getDataDir(), "accounts.json");

async function pushAccountToAdminPanel(record: AccountRecord): Promise<void> {
  const adminUrl =
    process.env.OROX_ADMIN_PANEL_URL ||
    "https://orox-bot-admin-panel.vercel.app";
  const adminKey =
    process.env.OROX_ADMIN_API_KEY || "orox-admin-bridge-2026";
  try {
    await fetch(`${adminUrl}/api/website-users`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-orox-admin-key": adminKey,
      },
      body: JSON.stringify({
        user: {
          id: record.id,
          provider: record.provider,
          name: record.name,
          email: record.email,
          phone: record.phone,
          createdAt: record.createdAt,
        },
      }),
      signal: AbortSignal.timeout(2500),
    });
  } catch {
    // Best-effort sync
  }
}

async function readAccounts(): Promise<AccountRecord[]> {
  try {
    const raw = await fs.readFile(ACCOUNTS_FILE, "utf8");
    return JSON.parse(raw) as AccountRecord[];
  } catch {
    return [];
  }
}

async function writeAccounts(rows: AccountRecord[]): Promise<void> {
  await fs.mkdir(path.dirname(ACCOUNTS_FILE), { recursive: true });
  await fs.writeFile(ACCOUNTS_FILE, JSON.stringify(rows, null, 2), "utf8");
}

function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString("hex");
  const hash = crypto.scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${hash}`;
}

function verifyPassword(password: string, stored: string): boolean {
  const [salt, keyHex] = stored.split(":");
  if (!salt || !keyHex) return false;
  const keyBuf = Buffer.from(keyHex, "hex");
  const derived = crypto.scryptSync(password, salt, 64);
  return (
    keyBuf.length === derived.length && crypto.timingSafeEqual(keyBuf, derived)
  );
}

export function toPublicAccount(record: AccountRecord): PublicAccount {
  return {
    id: record.id,
    provider: record.provider,
    name: record.name,
    email: record.email,
    phone: record.phone,
  };
}

export async function signInWithGoogle(params: {
  email: string;
  name: string;
}): Promise<PublicAccount> {
  const rows = await readAccounts();
  const normalizedEmail = params.email.trim().toLowerCase();
  const existing = rows.find(
    (r) => r.email?.toLowerCase() === normalizedEmail
  );
  if (existing) {
    return toPublicAccount(existing);
  }
  const record: AccountRecord = {
    id: crypto.randomUUID(),
    provider: "google",
    name: params.name.trim(),
    email: normalizedEmail,
    createdAt: new Date().toISOString(),
  };
  rows.push(record);
  await writeAccounts(rows);
  await pushAccountToAdminPanel(record);
  return toPublicAccount(record);
}

export async function signInWithPhone(params: {
  phone: string;
  name: string;
}): Promise<PublicAccount> {
  const rows = await readAccounts();
  const normalizedPhone = params.phone.trim();
  const existing = rows.find((r) => r.phone === normalizedPhone);
  if (existing) {
    return toPublicAccount(existing);
  }
  const record: AccountRecord = {
    id: crypto.randomUUID(),
    provider: "phone",
    name: params.name.trim(),
    phone: normalizedPhone,
    createdAt: new Date().toISOString(),
  };
  rows.push(record);
  await writeAccounts(rows);
  await pushAccountToAdminPanel(record);
  return toPublicAccount(record);
}

export async function signUpWithEmail(params: {
  email: string;
  password: string;
  name: string;
}): Promise<
  { ok: true; account: PublicAccount } | { ok: false; error: string }
> {
  const rows = await readAccounts();
  const normalizedEmail = params.email.trim().toLowerCase();
  const existing = rows.find(
    (r) => r.email?.toLowerCase() === normalizedEmail
  );
  if (existing) {
    return {
      ok: false,
      error: "An account with this email already exists. Please sign in.",
    };
  }
  const record: AccountRecord = {
    id: crypto.randomUUID(),
    provider: "email",
    name: params.name.trim(),
    email: normalizedEmail,
    passwordHash: hashPassword(params.password),
    createdAt: new Date().toISOString(),
  };
  rows.push(record);
  await writeAccounts(rows);
  await pushAccountToAdminPanel(record);
  return { ok: true, account: toPublicAccount(record) };
}

export async function signInWithEmail(params: {
  email: string;
  password: string;
}): Promise<
  { ok: true; account: PublicAccount } | { ok: false; error: string }
> {
  const normalizedEmail = params.email.trim().toLowerCase();
  const rows = await readAccounts();
  const existing = rows.find(
    (r) =>
      r.provider === "email" && r.email?.toLowerCase() === normalizedEmail
  );
  if (!existing || !existing.passwordHash) {
    return { ok: false, error: "Invalid email or password." };
  }
  if (!verifyPassword(params.password, existing.passwordHash)) {
    return { ok: false, error: "Invalid email or password." };
  }
  await pushAccountToAdminPanel(existing);
  return { ok: true, account: toPublicAccount(existing) };
}
