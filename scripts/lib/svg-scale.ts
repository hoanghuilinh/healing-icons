// Đổi khung SVG về 24 x 24 (31/12/2026). Bộ icon vẽ trong Figma ở khung 18 x 18, nét 1,5; cả repo, website, gói npm
// dùng khung 24 x 24, nét 2: mọi toạ độ, bán kính, độ dày nét nhân đều 4/3, hình giữ nguyên tỉ lệ.
// File đã ở khung 24 thì giữ nguyên.

import { FRAME, VIEW_BOX } from "../../src/lib/icon-types.ts";
// @ts-expect-error svgo không khai báo kiểu cho phần này
import * as svgoPath from "../../node_modules/svgo/lib/path.js";

export type PathItem = { command: string; args: number[] };
export const parsePathData = svgoPath.parsePathData as (d: string) => PathItem[];
export const stringifyPathData = svgoPath.stringifyPathData as (o: { pathData: PathItem[]; precision: number }) => string;
const PRECISION = 4;
const NUMBER = /-?(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?/gi;
const LENGTH = new Set(
  "x y x1 y1 x2 y2 cx cy r rx ry fx fy fr dx dy width height stroke-width stroke-dashoffset stroke-dasharray points stdDeviation".split(" "),
);
const STYLE_LENGTH = /(stroke-width|stroke-dashoffset|stroke-dasharray)\s*:\s*([^;]+)/g;

const round = (n: number, p = PRECISION) => +n.toFixed(p);
const scaleList = (s: string, k: number) => s.replace(NUMBER, (v) => String(round(Number(v) * k)));

/** Nhân toạ độ của một đường (thuộc tính d). Cung: chỉ nhân bán kính và điểm cuối. */
export function scalePath(d: string, k: number, precision = PRECISION): string {
  const pathData = parsePathData(d).map(({ command, args }) => ({
    command,
    args: /a/i.test(command) ? args.map((v, i) => ([0, 1, 5, 6].includes(i % 7) ? round(v * k, precision) : v)) : args.map((v) => round(v * k, precision)),
  }));
  return stringifyPathData({ pathData, precision });
}

function scaleTransform(t: string, k: number): string {
  return t.replace(/(\w+)\(([^)]*)\)/g, (all, fn: string, raw: string) => {
    const a = raw.trim().split(/[\s,]+/).map(Number);
    if (fn === "translate") return `translate(${a.map((v) => round(v * k)).join(" ")})`;
    if (fn === "rotate") return `rotate(${[a[0], ...a.slice(1).map((v) => round(v * k))].join(" ")})`;
    if (fn === "matrix") return `matrix(${[...a.slice(0, 4), round(a[4] * k), round(a[5] * k)].join(" ")})`;
    if (/^(scale|skewX|skewY)$/.test(fn)) return all;
    throw new Error(`Không đổi khung được: transform "${fn}"`);
  });
}

/** Nhân mọi số đo trong một đoạn SVG (cả file hoặc phần thân). Không đụng viewBox. */
export function scaleMarkup(svg: string, k: number): string {
  return svg.replace(/(\s)([a-zA-Z][\w:-]*)=(["'])([^"']*)\3/g, (all, space: string, key: string, q: string, v: string) => {
    let out = v;
    if (key === "d") out = scalePath(v, k);
    else if (key === "style") out = v.replace(STYLE_LENGTH, (_, p: string, n: string) => `${p}:${scaleList(n, k)}`);
    else if (/transform$/i.test(key)) out = scaleTransform(v, k);
    // Số phần trăm (gradient, 100%) là tỉ lệ, không phải số đo.
    else if (LENGTH.has(key) && !v.includes("%")) out = scaleList(v, k);
    return `${space}${key}=${q}${out}${q}`;
  });
}

/** File SVG khung vuông khác 24 (Figma: 18) thành khung 24. from là cạnh khung gốc, 24 nghĩa là không đổi gì. */
export function toFrame(source: string): { svg: string; from: number | null } {
  const m = source.match(/<svg\b[^>]*?\bviewBox=(["'])\s*0[\s,]+0[\s,]+([\d.]+)[\s,]+([\d.]+)\s*\1/);
  if (!m || m[2] !== m[3]) return { svg: source, from: null };
  const from = Number(m[2]);
  if (from !== 18) return { svg: source, from };
  // objectBoundingBox (mặc định của gradient, clipPath...) tính theo tỉ lệ nên không được nhân: bộ icon chỉ dùng userSpaceOnUse.
  for (const [tag] of source.matchAll(/<(linearGradient|radialGradient|pattern|filter)\b[^>]*>/g))
    if (!/(gradientUnits|patternUnits|filterUnits)=["']userSpaceOnUse["']/.test(tag)) throw new Error(`Không đổi khung được: ${tag.slice(0, 60)}`);
  return { svg: scaleMarkup(source, FRAME / from).replace(/(\bviewBox=)(["'])[^"']*\2/, `$1$2${VIEW_BOX}$2`), from };
}
