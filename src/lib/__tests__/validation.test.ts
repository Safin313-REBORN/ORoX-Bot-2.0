import { describe, expect, it, beforeEach } from "vitest";
import { contactSchema, waitlistSchema } from "../validation";
import { checkRateLimit, clearRateLimits } from "../rate-limit";

describe("waitlistSchema", () => {
  it("accepts a valid compact email-only submission", () => {
    const res = waitlistSchema.safeParse({ email: "Test@Example.COM" });
    expect(res.success).toBe(true);
    if (res.success) {
      expect(res.data.email).toBe("test@example.com");
    }
  });

  it("accepts a full waitlist submission", () => {
    const res = waitlistSchema.safeParse({
      name: "Alex Rivera",
      email: "alex@example.com",
      country: "Bangladesh",
      useCase: "desk-buddy",
    });
    expect(res.success).toBe(true);
  });

  it("rejects an invalid email", () => {
    const res = waitlistSchema.safeParse({ email: "not-an-email" });
    expect(res.success).toBe(false);
  });
});

describe("contactSchema", () => {
  it("accepts a valid contact message", () => {
    const res = contactSchema.safeParse({
      name: "Sam",
      email: "sam@example.com",
      subject: "Partnership",
      message: "Hello ORoX team, I would love to collaborate!",
    });
    expect(res.success).toBe(true);
  });

  it("rejects a short message", () => {
    const res = contactSchema.safeParse({
      name: "Sam",
      email: "sam@example.com",
      subject: "Hi",
      message: "Short",
    });
    expect(res.success).toBe(false);
  });
});

describe("checkRateLimit", () => {
  beforeEach(() => {
    clearRateLimits();
  });

  it("blocks requests exceeding the limit", () => {
    expect(checkRateLimit("ip1", 2, 60_000).allowed).toBe(true);
    expect(checkRateLimit("ip1", 2, 60_000).allowed).toBe(true);
    expect(checkRateLimit("ip1", 2, 60_000).allowed).toBe(false);
  });
});
