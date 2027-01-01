import { describe, expect, it } from "vitest";
import { NextRequest } from "next/server";
import { GET as getCatalog } from "@/app/api/catalog/route";
import { GET as getGallery } from "@/app/api/gallery/route";
import { GET as getWeather } from "@/app/api/weather-demo/route";
import { POST as postChat } from "@/app/api/chat/route";
import { POST as postWaitlist } from "@/app/api/waitlist/route";

describe("API route SQAT checks", () => {
  it("GET /api/catalog returns 200 with product config", async () => {
    const res = await getCatalog();
    expect(res.status).toBe(200);
    const data = await res.json();
    expect(data).toBeTruthy();
  });

  it("GET /api/gallery returns 200", async () => {
    const res = await getGallery();
    expect(res.status).toBe(200);
  });

  it("GET /api/weather-demo returns 200", async () => {
    const res = await getWeather();
    expect(res.status).toBe(200);
  });

  it("POST /api/chat rejects empty message with 400 and answers valid ORoX questions", async () => {
    const badReq = new NextRequest("http://localhost/api/chat", {
      method: "POST",
      headers: { "content-type": "application/json", "x-forwarded-for": "10.0.0.1" },
      body: JSON.stringify({ message: "   " }),
    });
    const badRes = await postChat(badReq);
    expect(badRes.status).toBe(400);

    const goodReq = new NextRequest("http://localhost/api/chat", {
      method: "POST",
      headers: { "content-type": "application/json", "x-forwarded-for": "10.0.0.2" },
      body: JSON.stringify({ message: "What is ORoX?" }),
    });
    const goodRes = await postChat(goodReq);
    expect(goodRes.status).toBe(200);
    const payload = await goodRes.json();
    expect(typeof payload.reply).toBe("string");
    expect(payload.reply.length).toBeGreaterThan(10);
  });

  it("POST /api/waitlist rejects invalid email with 400", async () => {
    const req = new NextRequest("http://localhost/api/waitlist", {
      method: "POST",
      headers: { "content-type": "application/json", "x-forwarded-for": "10.0.0.3" },
      body: JSON.stringify({ email: "not-an-email" }),
    });
    const res = await postWaitlist(req);
    expect(res.status).toBe(400);
  });
});
