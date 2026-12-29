// Hình học để viết và kiểm tra chuyển động mà không cần trình duyệt: hộp bao, bao lồi của nét, gán bộ phận, đo vượt khung.
import { attr, bboxOf, strokedShapes, type XNode } from "../../src/lib/svg-node.ts";
import { pathBeziers } from "../../src/lib/motion-lottie.ts";
import { planFor, samplePlan, type KeyframeSpec, type Sample, type Plan } from "../../src/lib/motion-core.ts";
import { flatten } from "../lib/atoms.ts";

export type P = [number, number];
export type B = { x: number; y: number; width: number; height: number };
const cross = (o: P, a: P, b: P) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
function hull(pts: P[]): P[] {
  const s = [...pts].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  if (s.length < 4) return s;
  const half = (a: P[]) => { const h: P[] = []; for (const p of a) { while (h.length > 1 && cross(h.at(-2)!, h.at(-1)!, p) <= 1e-9) h.pop(); h.push(p); } h.pop(); return h; };
  return [...half(s), ...half(s.reverse())];
}
function pts(n: XNode): P[] {
  if (n.tag === "path") return pathBeziers(attr(n, "d") ?? "").flatMap((b) => flatten(b, 8));
  if (n.tag === "g") {
    const t = attr(n, "transform") ?? "";
    return t ? boxPts(bboxOf(n) as B) : n.children.flatMap(pts);
  }
  const f = (k: string) => Number(attr(n, k) ?? 0);
  if (attr(n, "transform")) return boxPts(bboxOf(n) as B);
  if (n.tag === "circle" || n.tag === "ellipse") {
    const rx = n.tag === "circle" ? f("r") : f("rx"), ry = n.tag === "circle" ? f("r") : f("ry");
    return Array.from({ length: 32 }, (_, i) => [f("cx") + rx * Math.cos((i * Math.PI) / 16), f("cy") + ry * Math.sin((i * Math.PI) / 16)] as P);
  }
  if (n.tag === "rect") {
    const x = f("x"), y = f("y"), w = f("width"), h = f("height"), r = Math.min(f("rx") || f("ry"), w / 2, h / 2);
    if (!r) return [[x, y], [x + w, y], [x, y + h], [x + w, y + h]];
    return ([[x + w - r, y + h - r, 0], [x + r, y + h - r, 1], [x + r, y + r, 2], [x + w - r, y + r, 3]] as const).flatMap(([cx, cy, q]) => [0, 1, 2, 3, 4].map((i) => [cx + r * Math.cos(((q + i / 4) * Math.PI) / 2), cy + r * Math.sin(((q + i / 4) * Math.PI) / 2)] as P));
  }
  return boxPts(bboxOf(n) as B);
}
const boxPts = (b: B): P[] => [[b.x, b.y], [b.x + b.width, b.y], [b.x, b.y + b.height], [b.x + b.width, b.y + b.height]];
const sw = (n: XNode): number => Math.max(...strokedShapes(n).map((x) => Number(/stroke-width:([\d.]+)/.exec(attr(x, "style") ?? "")?.[1] ?? attr(x, "stroke-width") ?? attr(n, "stroke-width") ?? 1)), 0);

export type El = { node: XNode; part: string | null; color2: boolean; stroked: boolean; box: B; hull: P[]; opacity: number };
export function elOf(node: XNode): El {
  const p = pts(node), w = sw(node) / 2;
  const off = w ? p.flatMap((q) => Array.from({ length: 12 }, (_, i) => [q[0] + w * Math.cos((i * Math.PI) / 6), q[1] + w * Math.sin((i * Math.PI) / 6)] as P)) : p;
  return { node, part: attr(node, "data-part"), color2: attr(node, "data-color") === "color-2" || node.children.some((c) => attr(c, "data-color") === "color-2"), stroked: strokedShapes(node).length > 0, box: bboxOf(node) as B, hull: hull(off), opacity: parseFloat(attr(node, "opacity") ?? "1") };
}
export const union = (bs: B[]): B => {
  const x = Math.min(...bs.map((b) => b.x)), y = Math.min(...bs.map((b) => b.y));
  return { x, y, width: Math.max(...bs.map((b) => b.x + b.width)) - x, height: Math.max(...bs.map((b) => b.y + b.height)) - y };
};
export const boxHull = (e: El): B => union(e.hull.map(([x, y]) => ({ x, y, width: 0, height: 0 })));
const area = (b: B) => b.width * b.height;
export function iou(a: B, b: B) {
  const w = Math.min(a.x + a.width, b.x + b.width) - Math.max(a.x, b.x), h = Math.min(a.y + a.height, b.y + b.height) - Math.max(a.y, b.y);
  const i = Math.max(0, w) * Math.max(0, h);
  const d = Math.hypot(a.x + a.width / 2 - b.x - b.width / 2, a.y + a.height / 2 - b.y - b.height / 2);
  return i / (area(a) + area(b) - i || 1) + 0.15 / (1 + d);
}
/** Gốc biến đổi: b t l r c bl br tl tr theo hộp của bộ phận, hoặc "x,y" toạ độ khung 18. */
export function originAt(o: string, b: B): string | null {
  const m = /^(-?[\d.]+),(-?[\d.]+)$/.exec(o);
  if (m) return `vb ${m[1]} ${m[2]}`;
  if (o === "sao") return `vb ${+(b.x + b.width / 2).toFixed(2)} ${+(b.y + b.height * 0.5528).toFixed(2)}`; // tâm thật của ngôi sao năm cánh
  if (!/^(c|[tb]?[lr]?)$/.test(o) || !o) return null;
  const x = o.includes("l") ? b.x : o.includes("r") ? b.x + b.width : b.x + b.width / 2;
  const y = o.includes("t") ? b.y : o.includes("b") ? b.y + b.height : b.y + b.height / 2;
  return `vb ${+x.toFixed(2)} ${+y.toFixed(2)}`;
}

export type M = [number, number, number, number, number, number];
export function mat(v: number[], o: [number, number] | null): M {
  if (!v.length || !o) return [1, 0, 0, 1, 0, 0];
  const c = Math.cos((v[0] * Math.PI) / 180), s = Math.sin((v[0] * Math.PI) / 180), k = Math.tan((v[5] * Math.PI) / 180);
  // xoay x nghiêng x co giãn
  const a = c * v[3], b = s * v[3], cc = (c * k - s) * v[4], d = (s * k + c) * v[4];
  return [a, b, cc, d, o[0] + v[1] - a * o[0] - cc * o[1], o[1] + v[2] - b * o[0] - d * o[1]];
}
export const mul = (m: M, n: M): M => [m[0] * n[0] + m[2] * n[1], m[1] * n[0] + m[3] * n[1], m[0] * n[2] + m[2] * n[3], m[1] * n[2] + m[3] * n[3], m[0] * n[4] + m[2] * n[5] + m[4], m[1] * n[4] + m[3] * n[5] + m[5]];
export type Frame = { t: number; m: M; d: number | null; op: number | null };
export function framesOf(e: El, spec: KeyframeSpec): { plan: Plan; frames: Frame[] } | null {
  const plan = planFor(spec, { part: e.part, color2: e.color2, bbox: () => e.box, stroked: e.stroked, opacity: e.opacity });
  if (!plan) return null;
  return { plan, frames: samplePlan(plan, spec.dur).map((s: Sample) => ({ t: s.t, m: mul(mat(s.root, plan.rootO), mul(mat(s.up, plan.upO), mat(s.part, plan.partO))), d: s.d, op: s.op })) };
}
/** Phần vượt khung lớn nhất (đơn vị), trừ phần hình tĩnh vốn đã chạm. */
export function overflowOf(els: El[], spec: KeyframeSpec): number {
  let worst = 0;
  for (const e of els) {
    const f = framesOf(e, spec);
    if (!f) continue;
    const b = boxHull(e), base = Math.max(0, -b.x, -b.y, b.x + b.width - 18, b.y + b.height - 18);
    for (const { m, op } of f.frames) {
      if (op !== null && op < 0.02) continue;
      for (const [x, y] of e.hull) {
        const X = m[0] * x + m[2] * y + m[4], Y = m[1] * x + m[3] * y + m[5];
        worst = Math.max(worst, -X - base, -Y - base, X - 18 - base, Y - 18 - base);
      }
    }
  }
  return worst;
}
