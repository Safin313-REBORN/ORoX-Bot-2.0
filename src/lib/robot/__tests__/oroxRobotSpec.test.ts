import { describe, expect, it } from "vitest";
import { COLORS, SPEC, createRobot } from "@/lib/robot/OroxRobot";

describe("ORoX 3D robot specification & lifecycle", () => {
  it("defines valid turnaround proportions and hex colors", () => {
    expect(SPEC.head.a).toBeGreaterThan(0.9);
    expect(SPEC.torso.a).toBeGreaterThan(0.5);
    expect(SPEC.torso.archW).toBeGreaterThan(0.15);
    expect(SPEC.screen.hw).toBeLessThan(SPEC.head.a);
    expect(SPEC.eye.w).toBeGreaterThan(0.2);

    for (const hex of Object.values(COLORS)) {
      expect(hex).toMatch(/^#[0-9a-fA-F]{6}$/);
    }
  });

  it("instantiates, exposes all 11 anatomy anchors, highlights parts, rotates, and disposes cleanly", () => {
    const robot = createRobot({ detail: 0.5 });
    expect(robot.root.name).toBe("ORoX");
    expect(robot.anchorNames).toEqual([
      "touch",
      "display",
      "speaker",
      "wireless",
      "body",
      "motion",
      "mic",
      "usbc",
      "battery",
      "motor",
      "power",
    ]);

    robot.setMood("happy");
    robot.setXray(0.9);
    expect(robot.xray).toBeCloseTo(0.9, 3);
    robot.setHighlightedPart("usbc");
    robot.setYaw(Math.PI);
    robot.setLook(0.3, -0.2);
    robot.update(0.016, 1.0, true);
    robot.dispose();
  });
});
