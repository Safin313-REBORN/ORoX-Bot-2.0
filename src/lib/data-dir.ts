import path from "node:path";

export function getDataDir(): string {
  return process.env.VERCEL
    ? path.join("/tmp", "orox-data")
    : path.join(process.cwd(), ".data");
}
