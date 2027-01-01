// CSS chuyển động cho Animated SVG, không cần DOM: trình duyệt (motion-export.ts, tab Animated) và build
// (scripts/icons-build.ts, file cố định /svg-animated/) dùng chung, nên hai bản giống hệt nhau.
// Phần tử có cùng chuỗi khung (ví dụ chuyển động cả khối) dùng chung một @keyframes; lớp trễ dùng animation-delay.
import { loopSpec, pauseOf, planFor, samplePlan, simplify, transformsOf, num, type ElInfo, type KeyframeSpec, type Sample } from "./motion-core.ts";
import { VIEW_BOX } from "./icon-types.ts";

export type Trigger = "loop" | "once" | "hover";

/**
 * Phần tử nhận chuyển động khi xuất (movers): thông tin cho lõi, cộng hai thao tác gắn pathLength. sel: cách chọn nó dưới <svg>,
 * con trực tiếp thì ":nth-child", phần nằm trong lớp gộp hay mặt nạ thì bằng class. an: chi tiết chỉ hiện lúc động (data-an).
 */
export type ExportEl = ElInfo & { sel: string; an?: boolean; dashSelf: () => void; dashShapes: () => number };
export const nthSel = (i: number) => `>:nth-child(${i + 1})`;

/** Chuyển động tự do (motion/ky-td) được tràn khung: chỉ dùng khi SVG nhúng thẳng vào trang; ảnh <img> và Lottie luôn bị cắt ở khung nên dùng bản trong khung. */
export const artFor = <T,>(pair: { ky: T; td?: T }, use: "inline" | "img" | "lottie"): T => (use === "inline" ? (pair.td ?? pair.ky) : pair.ky);

/**
 * Chuyển động mới thường ghép hình từ nhiều mảnh tới tận cuối lượt: lúc nghỉ giữa hai lượt phải về đúng hình gốc như web,
 * nên thêm một khung nghỉ ngay sau khung cuối. base: độ mờ gốc (Lottie để ở nhóm hình nên là 1).
 */
export function withRest(samples: Sample[], spec: KeyframeSpec, an: boolean, base = 1): Sample[] {
  if (spec.kind !== "ky") return samples;
  const z = samples[samples.length - 1], still = (v: number[]) => (v.length ? [0, 0, 0, 1, 1, 0] : []);
  return [...samples, { t: z.t + 0.05, root: still(z.root), up: still(z.up), part: still(z.part), d: z.d === null ? null : 0, op: z.op === null ? null : an ? 0 : base }];
}

const hash = (s: string) => {
  let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 0x01000193);
  return (h >>> 0).toString(36);
};
/**
 * Chuyển động mới (kind "ky") và hình có mặt nạ: class và id riêng theo nội dung từng file, để hai SVG cùng trang không dùng nhầm mặt nạ hay keyframe của nhau.
 * Chuyển động cũ giữ nguyên.
 */
export function ownIds(body: string, spec: KeyframeSpec, cls: string, trigger: Trigger) {
  if (spec.kind !== "ky" && !body.includes("<mask")) return { body, cls };
  cls += `-${hash(body + JSON.stringify(spec) + trigger)}`;
  const ids = [...body.matchAll(/\sid=["']([^"']+)/g)].map((m) => m[1]);
  const name = (id: string) => (ids.includes(id) ? `${cls}-m${ids.indexOf(id)}` : id);
  return { cls, body: body.replace(/(\sid=["']|url\(["']?#|href=["']#)([^"')]+)/g, (_, a: string, id: string) => a + name(id)) };
}

/** Thẻ <svg> hoàn chỉnh. free: bản tự do, hình được tràn khung. */
export const svgFile = (inner: string, css: string, cls: string, size: number, free = false) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="${VIEW_BOX}" class="${cls}"${free ? ' style="overflow:visible"' : ""}>${inner}<style>${css}</style></svg>`;

/** CSS chuyển động cho các phần tử (theo thứ tự) của một <svg class="cls">. */
export function animationCss(els: ExportEl[], spec: KeyframeSpec, cls: string, trigger: Trigger) {
  if (trigger === "loop") spec = loopSpec(spec);
  const dur = spec.dur;
  const pause = trigger === "loop" ? pauseOf(spec) : 0;
  const cycle = dur + pause;
  // Chuyển động mới đổi hình trong khoảng 1 ms: ghi 3 số lẻ (2 số lẻ là 0,2 ms, nuốt mất quãng đổi). Chuyển động cũ giữ nguyên.
  const pct = (t: number) => `${+((t / cycle) * 100).toFixed(spec.kind === "ky" ? 3 : 2)}%`;
  // Không giữ khung cuối (giống web): track nào cũng kết thúc ở dáng nghỉ hoặc quay trọn vòng đối xứng.
  const run = (name: string) =>
    trigger === "loop" ? `${name} ${cycle}ms linear infinite backwards` : `${name} ${dur}ms linear backwards`;
  const hov = trigger === "hover" ? ":hover" : "";
  const child = (k: number) => `.${cls}${hov}${els[k].sel}`;
  const body = (rules: string[]) => (pause ? [...rules, `100%${rules[rules.length - 1].replace(/^[^{]+/, "")}`] : rules).join("");

  const groups = new Map<string, number[]>();
  const lagged: number[] = [];
  const base: string[] = [];
  let draw: { rules: string; lagged: number[] } | null = null;
  const drawn: number[] = [];
  els.forEach((el, k) => {
    const plan = planFor(spec, el);
    if (!plan) return;
    let keep = simplify(samplePlan(plan, dur));
    if (pause) keep = withRest(keep, spec, !!el.an, plan.baseOp);
    if (plan.lag) lagged.push(k);
    if (plan.rootTf || plan.part || plan.op) {
      const tfs = transformsOf(plan, keep);
      const rules = keep.map((s, i) => {
        const decl: string[] = [];
        const tf = tfs[i];
        if (tf) decl.push(`transform:${tf}`);
        if (plan.dSelf) decl.push(`stroke-dashoffset:${num(s.d ?? 0)}`);
        if (plan.op) decl.push(`opacity:${num(s.op ?? 1)}`);
        return `${pct(s.t)}{${decl.join(";")}}`;
      });
      const key = body(rules);
      groups.set(key, [...(groups.get(key) ?? []), k]);
      if (plan.dSelf) {
        el.dashSelf();
        base.push(`.${cls}${el.sel}{stroke-dasharray:1 2}`);
      }
    }
    if (plan.dShapes && el.dashShapes()) {
      draw ??= { rules: body(keep.map((s) => `${pct(s.t)}{stroke-dashoffset:${num(s.d ?? 0)}}`)), lagged: [] };
      if (plan.lag) draw.lagged.push(k);
      drawn.push(k);
    }
  });

  const css = [`.${cls}${els.every((el) => el.sel[0] === ">") ? ">" : " "}*{transform-box:view-box;transform-origin:0 0}`, ...base];
  let i = 0;
  const groupOf = new Map<number, string>();
  for (const [rules, idx] of groups) {
    const name = `${cls}-${i++}`;
    idx.forEach((k) => groupOf.set(k, name));
    css.push(`@keyframes ${name}{${rules}}`, `${idx.map((k) => child(k)).join(",")}{animation:${run(name)}}`);
  }
  if (draw) {
    const d = draw as { rules: string; lagged: number[] };
    css.push(`.${cls} [pathLength]{stroke-dasharray:1 2}`, `@keyframes ${cls}-d{${d.rules}}`, `.${cls}${hov} [pathLength]{animation:${run(`${cls}-d`)}}`);
    // Phần tử con trực tiếp vừa biến đổi vừa vẽ nét: gộp hai animation, không để luật vẽ nét đè mất biến đổi.
    for (const k of drawn.filter((k) => groupOf.has(k))) css.push(`${child(k)}[pathLength]{animation:${run(groupOf.get(k)!)},${run(`${cls}-d`)}}`);
    if (d.lagged.length) css.push(`${d.lagged.flatMap((k) => [`${child(k)} [pathLength]`, `${child(k)}[pathLength]`]).join(",")}{animation-delay:50ms}`);
  }
  const lagSel = lagged.filter((k) => [...groups.values()].some((idx) => idx.includes(k)));
  if (lagSel.length) css.push(`${lagSel.map((k) => child(k)).join(",")}{animation-delay:50ms}`);
  css.push(`@media (prefers-reduced-motion:reduce){.${cls} *{animation:none!important}}`);
  return css.join("");
}

