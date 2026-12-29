// Đọc một icon từ icons/ (đủ 4 style), chuẩn hoá như bản build rồi tách thành từng mảng.
import { existsSync, readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import { normalizeSvg } from "../lib/svg-normalize.ts";
import { parseSvgBody } from "../../src/lib/svg-node.ts";
import { atomsOf } from "../lib/atoms.ts";
import { elOf, type El } from "./geo.ts";

const ROOT = path.resolve(import.meta.dirname, "../..");
export const STYLES = ["outline", "outline-duo", "fill", "fill-duo"] as const;
export type Style = (typeof STYLES)[number];
export type IconEls = Partial<Record<Style, El[]>>;
export const categoryOf = new Map(readdirSync(path.join(ROOT, "icons/outline")).filter((c) => !c.startsWith(".")).flatMap((c) => readdirSync(path.join(ROOT, "icons/outline", c)).filter((f) => f.endsWith(".svg")).map((f) => [f.slice(0, -4), c] as const)));
export function loadIcon(name: string): IconEls | null {
  const c = categoryOf.get(name);
  if (!c) return null;
  const out: IconEls = {};
  for (const s of STYLES) {
    const f = path.join(ROOT, "icons", s, c, `${name}.svg`);
    if (existsSync(f)) out[s] = atomsOf(parseSvgBody(normalizeSvg(readFileSync(f, "utf8"), name).body)).map((a) => elOf(a.node));
  }
  return out;
}
