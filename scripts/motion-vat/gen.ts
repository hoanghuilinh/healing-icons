// motion/vat/*.txt -> motion/keyframes/vat.json (keyframe) và motion/vat-map.json (gán bộ phận từng style).
//   npm run motion:vat                 mọi icon trong motion/vat
//   npm run motion:vat -- food weather chỉ các file này (phần còn lại giữ nguyên)
// Tự tạo chỗ trong khung 24 x 24: chuyển động vượt khung thì thu cả icon nhẹ trong lúc động (tới 0,8), vẫn vượt mới giảm biên độ.
import { existsSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import { parseVat, toSpec, CURVES, type Raw } from "./dsl.ts";
import { loadIcon, STYLES, type IconEls } from "./load.ts";
import { iou, originAt, overflowOf, union, type B, type El } from "./geo.ts";
import type { KeyframeSpec, PartSpec, Track } from "../../src/lib/motion-core.ts";

const ROOT = path.resolve(import.meta.dirname, "../..");
const DIR = path.join(ROOT, "motion/vat");
const only = process.argv.slice(2);
const read = (f: string) => (existsSync(path.join(ROOT, f)) ? JSON.parse(readFileSync(path.join(ROOT, f), "utf8")) : {});
const files = readdirSync(DIR).filter((f) => f.endsWith(".txt"));
const TMP = process.env.VAT_TMP; // thư mục riêng khi nhiều phiên viết song song: không đụng file chung
const all = only.length > 0 && !TMP;
const out: Record<string, KeyframeSpec> = all ? read("motion/keyframes/vat.json") : {};
const maps: Record<string, Record<string, (string | null)[]>> = all ? read("motion/vat-map.json") : {};
const errors: string[] = [], notes: string[] = [];
const LIM = 0.027;

const scaleTrack = (k: string, tr: Track, a: number): Track => {
  if (k === "d" || k === "op") return tr;
  const end = tr.at(-1)![1];
  if (k.startsWith("r") && end !== 0) return tr;
  if (k.startsWith("s") && tr.some(([, v]) => v <= 0.15)) return tr; // hiện / biến mất, lật
  return tr.map(([t, v, e]) => [t, k.startsWith("s") ? +(1 + (v - 1) * a).toFixed(4) : +(v * a).toFixed(3), e]);
};
const amp = (p: PartSpec, a: number): PartSpec => (a === 1 ? p : (Object.fromEntries(Object.entries(p).map(([k, tr]) => [k, k === "o" || k === "up" ? tr : scaleTrack(k, tr as Track, a)])) as PartSpec));

function solve(raw: Raw, icon: IconEls, base: KeyframeSpec): KeyframeSpec {
  const multi = STYLES.filter((s) => icon[s] && icon[s]!.some((e) => e.part !== "all")).map((s) => icon[s]!);
  const single = STYLES.filter((s) => icon[s] && !icon[s]!.some((e) => e.part !== "all")).map((s) => icon[s]!);
  const over = (els: El[][], sp: KeyframeSpec) => Math.max(0, ...els.map((e) => overflowOf(e, sp)));
  const build = (a: number, m: number, o: string): KeyframeSpec => {
    const parts = Object.fromEntries(Object.entries(base.parts ?? {}).map(([k, p]) => [k, amp(p, a)]));
    let root = base.root ? amp(base.root, a) : undefined;
    if (m < 1) {
      const d = base.dur, env: Track = [[0, 1, CURVES.O], [+(d * 0.14).toFixed(1), m, null], [+(d * 0.66).toFixed(1), m, CURVES.G], [d, 1, null]];
      root = root ? { ...root, s9: env } : { o, s: env };
      if (root.s9) { root.s2 = root.s9; delete root.s9; if (base.root!.s2) root.s23 = env; if (base.root!.s2) root.s2 = amp(base.root!, a).s2; }
    }
    return { ...base, ...(root ? { root } : {}), ...(Object.keys(parts).length ? { parts } : {}) };
  };
  const main = multi.length ? multi : single;
  const worst0 = over(main, base);
  let best = base;
  if (worst0 > LIM) {
    const cand: [number, number, number, string][] = [];
    const os = base.root ? [""] : ["vb 12 12", "vb 12 22.667", "vb 12 1.333", "vb 1.333 12", "vb 22.667 12", "vb 12 17.333", "vb 12 6.667"];
    for (const a of [1, 0.92, 0.84, 0.76, 0.68, 0.6, 0.5, 0.4, 0.3]) for (const m of [1, 0.96, 0.92, 0.88, 0.84, 0.8, 0.76]) for (const o of m < 1 ? os : [""]) cand.push([(1 - a) * 1.2 + (1 - m), a, m, o]);
    cand.sort((x, y) => x[0] - y[0]);
    const hit = cand.find(([, a, m, o]) => over(main, build(a, m, o)) <= LIM);
    if (!hit) { errors.push(`${raw.name}: vượt khung ${worst0.toFixed(2)} đơn vị, không tự tạo chỗ được, viết lại`); return base; }
    if (hit[1] < 0.65) notes.push(`${raw.name}: biên độ phải giảm còn ${hit[1]} (vượt ${worst0.toFixed(2)}), nên viết lại`);
    best = build(hit[1], hit[2], hit[3]);
  }
  if (multi.length && single.length && best.parts?.all) {
    const p = best.parts.all;
    for (const a of [1, 0.9, 0.8, 0.7, 0.6, 0.5, 0.4, 0.3, 0.2]) {
      const sp = { ...best, parts: { ...best.parts, all: amp(p, a) } };
      if (over(single, sp) <= LIM) { if (a < 0.5) notes.push(`${raw.name}: bản một khối (all) giảm còn ${a}`); return sp; }
    }
    errors.push(`${raw.name}: bản một khối (all) vượt khung`);
  }
  return best;
}

let n = 0;
const seen = new Map<string, string>();
for (const f of files) {
  const nm = f.replace(/\.txt$/, "");
  if (only.length && !only.includes(nm) && TMP) continue;
  let raws: Raw[];
  try { raws = parseVat(readFileSync(path.join(DIR, f), "utf8"), f); } catch (e) { if (!only.length || only.includes(nm)) errors.push((e as Error).message); continue; }
  for (const raw of raws) {
    if (seen.has(raw.name)) errors.push(`${raw.name}: viết hai lần (${seen.get(raw.name)}, ${f})`);
    seen.set(raw.name, f);
    if (only.length && !only.includes(nm)) continue;
    const icon = loadIcon(raw.name);
    if (!icon) { errors.push(`${f}:${raw.line} ${raw.name}: không có icon này`); continue; }
    const ol = icon.outline ?? Object.values(icon)[0]!;
    // Khai triển bộ phận "*" thành từng mảng
    const groups: Record<string, number[]> = {};
    for (const [k, idx] of Object.entries(raw.map)) {
      if (idx.some((i) => i >= ol.length)) { errors.push(`${raw.name}: bộ phận ${k} trỏ mảng ${idx.join(",")}, outline chỉ có ${ol.length}`); }
      if (raw.each.has(k)) idx.forEach((i, j) => (groups[`${k}${j}`] = [i]));
      else groups[k] = idx;
    }
    if (errors.length && errors.at(-1)!.startsWith(raw.name + ":")) continue;
    const used = new Set(Object.values(groups).flat());
    const boxes: Record<string, B> = {};
    for (const [k, idx] of Object.entries(groups)) boxes[k] = union(idx.map((i) => ol[i].box));
    const hulls = (es: El[]) => union(es.map((e) => union(e.hull.map(([x, y]) => ({ x, y, width: 0, height: 0 })))));
    const ref: [string | null, B][] = [...Object.entries(groups).map(([k, idx]) => [k, hulls(idx.map((i) => ol[i]))] as [string, B]), ...ol.flatMap((e, i) => (used.has(i) ? [] : [[null, hulls([e])] as [null, B]]))];
    const byAtom: [string | null, B][] = [...ref, ...Object.entries(groups).flatMap(([k, idx]) => (idx.length > 1 ? idx.map((i) => [k, hulls([ol[i]])] as [string, B]) : []))];
    maps[raw.name] = {};
    for (const s of STYLES) {
      const els = icon[s];
      if (!els) continue;
      const m = els.map((e, i): string | null => {
        if (s === "outline" || els === ol) return Object.entries(groups).find(([, idx]) => idx.includes(i))?.[0] ?? null;
        const ov = raw.over[s];
        if (ov) return Object.entries(ov).find(([, idx]) => idx.includes(i))?.[0] ?? null;
        const h = hulls([e]);
        return byAtom.map(([k, b]) => [k, iou(h, b)] as const).sort((a, b) => b[1] - a[1])[0]?.[0] ?? null;
      });
      if (els.length === 1 && !raw.over[s] && (ol.length > 1 || raw.parts.all)) m[0] = "all";
      els.forEach((e, i) => (e.part = m[i]));
      maps[raw.name][s] = m;
    }
    const parts: Record<string, PartSpec> = {};
    for (const [k, p] of Object.entries(raw.parts)) if (p.up && (raw.parts[p.up]?.up || !raw.parts[p.up] || raw.each.has(p.up))) errors.push(`${raw.name}: ${k} đi theo ${p.up}, nhưng ${p.up} chưa có dòng động tác hoặc cũng đi theo bộ phận khác`);
    // Bộ phận chỉ khai trong dòng @style: gốc theo hộp của nó ở style đó, không phải cả hình.
    for (const s of STYLES) for (const [k, idx] of Object.entries(raw.over[s] ?? {})) if (!boxes[k] && icon[s] && idx.every((i) => icon[s]![i])) boxes[k] = union(idx.map((i) => icon[s]![i].box));
    for (const k of Object.keys(raw.parts)) if (k === "tint") errors.push(`${raw.name}: "tint" là tên dành riêng của engine, đổi tên bộ phận`);
    const whole = union(ol.map((e) => e.box));
    const origin = (o: string, b: B) => originAt(o, b) ?? (errors.push(`${raw.name}: gốc "${o}" sai`), "vb 12 12");
    let root: PartSpec | undefined;
    for (const [k, p] of Object.entries(raw.parts)) {
      if (k === "root") root = toSpec(p, origin(p.origin, whole), raw.dur);
      else if (k === "all") parts.all = toSpec(p, origin(p.origin, whole), raw.dur);
      else if (raw.each.has(k)) { const c = raw.map[k].length; for (let j = 0; j < c; j++) parts[`${k}${j}`] = toSpec(p, origin(p.origin, boxes[`${k}${j}`]), raw.dur, j, c); }
      else parts[k] = toSpec(p, origin(p.origin, boxes[k] ?? whole), raw.dur);
    }
    // Không viết bản một khối: dùng động tác của bộ phận viết đầu tiên, gốc theo cả hình.
    const needAll = Object.values(maps[raw.name]).some((m) => m.includes("all"));
    const first = Object.entries(raw.parts).find(([k]) => k !== "root" && k !== "all");
    if (needAll && !parts.all && first && !root) parts.all = toSpec(first[1], origin(first[1].origin.includes(",") ? first[1].origin : first[1].origin, whole), raw.dur);
    const spec: KeyframeSpec = { dur: raw.dur, kind: "vat", ...(raw.spin ? { spin: true } : {}), ...(root ? { root } : {}), ...(Object.keys(parts).length ? { parts } : {}) };
    // Style nào không có gì động?
    for (const s of STYLES) if (icon[s] && !root && !icon[s]!.some((e) => e.part && parts[e.part])) errors.push(`${raw.name} ${s}: không bộ phận nào động`);
    out[raw.name] = solve(raw, icon, spec);
    n++;
  }
}
const sorted = (o: Record<string, unknown>) => "{\n" + Object.keys(o).sort().map((k) => `${JSON.stringify(k)}:${JSON.stringify(o[k])}`).join(",\n") + "\n}\n";
writeFileSync(TMP ? path.join(TMP, "vat.json") : path.join(ROOT, "motion/keyframes/vat.json"), sorted(out));
writeFileSync(TMP ? path.join(TMP, "vat-map.json") : path.join(ROOT, "motion/vat-map.json"), sorted(maps));
console.log(`motion:vat: ${n} icon viết lại, tổng ${Object.keys(out).length} icon`);
if (notes.length) console.log(`Nên xem lại (${notes.length}):\n- ${notes.join("\n- ")}`);
if (errors.length) { console.error(`Lỗi (${errors.length}):\n- ${errors.join("\n- ")}`); process.exitCode = 1; }
