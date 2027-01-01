import fs from "node:fs/promises";
import path from "node:path";
import { getDataDir } from "@/lib/data-dir";
import type { ContactInput, WaitlistInput } from "@/lib/validation";

export interface WaitlistRecord extends WaitlistInput {
  id: string;
  createdAt: string;
}

export interface ContactRecord extends ContactInput {
  id: string;
  createdAt: string;
}

const DATA_DIR = getDataDir();

async function readJsonFile<T>(filename: string): Promise<T[]> {
  try {
    const raw = await fs.readFile(path.join(DATA_DIR, filename), "utf8");
    return JSON.parse(raw) as T[];
  } catch {
    return [];
  }
}

async function writeJsonFile<T>(filename: string, rows: T[]): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.writeFile(
    path.join(DATA_DIR, filename),
    JSON.stringify(rows, null, 2),
    "utf8"
  );
}

export async function saveWaitlistEntry(
  input: WaitlistInput
): Promise<{ status: "created" | "duplicate"; record: WaitlistRecord }> {
  const supabaseUrl = process.env.SUPABASE_URL;
  const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (supabaseUrl && supabaseKey) {
    const checkRes = await fetch(
      `${supabaseUrl}/rest/v1/waitlist?email=eq.${encodeURIComponent(input.email)}&select=id,email,created_at`,
      {
        headers: {
          apikey: supabaseKey,
          Authorization: `Bearer ${supabaseKey}`,
        },
      }
    );
    if (checkRes.ok) {
      const existing = (await checkRes.json()) as Array<{
        id: string;
        email: string;
        created_at: string;
      }>;
      if (existing.length > 0) {
        return {
          status: "duplicate",
          record: {
            id: existing[0].id,
            email: existing[0].email,
            createdAt: existing[0].created_at,
          },
        };
      }
    }

    const insertRes = await fetch(`${supabaseUrl}/rest/v1/waitlist`, {
      method: "POST",
      headers: {
        apikey: supabaseKey,
        Authorization: `Bearer ${supabaseKey}`,
        "Content-Type": "application/json",
        Prefer: "return=representation",
      },
      body: JSON.stringify({
        name: input.name || null,
        email: input.email,
        country: input.country || null,
        use_case: input.useCase || null,
      }),
    });

    if (insertRes.ok) {
      const inserted = (await insertRes.json()) as Array<{
        id: string;
        created_at: string;
      }>;
      return {
        status: "created",
        record: {
          ...input,
          id: inserted[0]?.id ?? crypto.randomUUID(),
          createdAt: inserted[0]?.created_at ?? new Date().toISOString(),
        },
      };
    }
  }

  // Local JSON fallback for zero-config dev & testing
  const rows = await readJsonFile<WaitlistRecord>("waitlist.json");
  const existing = rows.find(
    (r) => r.email.toLowerCase() === input.email.toLowerCase()
  );
  if (existing) {
    return { status: "duplicate", record: existing };
  }

  const record: WaitlistRecord = {
    ...input,
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
  };
  rows.push(record);
  await writeJsonFile("waitlist.json", rows);
  return { status: "created", record };
}

export async function saveContactMessage(
  input: ContactInput
): Promise<ContactRecord> {
  const supabaseUrl = process.env.SUPABASE_URL;
  const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (supabaseUrl && supabaseKey) {
    const res = await fetch(`${supabaseUrl}/rest/v1/contacts`, {
      method: "POST",
      headers: {
        apikey: supabaseKey,
        Authorization: `Bearer ${supabaseKey}`,
        "Content-Type": "application/json",
        Prefer: "return=representation",
      },
      body: JSON.stringify(input),
    });
    if (res.ok) {
      const inserted = (await res.json()) as Array<{
        id: string;
        created_at: string;
      }>;
      return {
        ...input,
        id: inserted[0]?.id ?? crypto.randomUUID(),
        createdAt: inserted[0]?.created_at ?? new Date().toISOString(),
      };
    }
  }

  const rows = await readJsonFile<ContactRecord>("contacts.json");
  const record: ContactRecord = {
    ...input,
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
  };
  rows.push(record);
  await writeJsonFile("contacts.json", rows);
  return record;
}
