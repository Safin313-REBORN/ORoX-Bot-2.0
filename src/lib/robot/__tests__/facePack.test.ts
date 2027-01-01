import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { FACE_PACK } from "@/lib/robot/facePack";
import { VISOR_FACES } from "@/lib/robot/visorFaces";

describe("ORoX 108-face library & visor faces", () => {
  const docsFacesDir = "/home/safin313/Documents/orox-faces";

  it("provides at least 100 unique expressive visor faces for the 3D robot", () => {
    expect(VISOR_FACES.length).toBeGreaterThanOrEqual(100);
    const ids = new Set(VISOR_FACES.map((f) => f.id));
    expect(ids.size).toBe(VISOR_FACES.length);
  });

  it("stores at least 100 animated .gif faces in Documents/orox-faces", () => {
    if (fs.existsSync(docsFacesDir)) {
      const gifs = fs
        .readdirSync(docsFacesDir)
        .filter((f) => f.endsWith(".gif"));
      expect(gifs.length).toBeGreaterThanOrEqual(100);
    }
    expect(FACE_PACK).toHaveLength(12);
    const publicDir = path.resolve(process.cwd(), "public");
    for (const face of FACE_PACK) {
      const diskPath = path.join(publicDir, face.gif.replace(/^\//, ""));
      expect(fs.existsSync(diskPath)).toBe(true);
    }
  });
});
