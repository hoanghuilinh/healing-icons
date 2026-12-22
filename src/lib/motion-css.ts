// CSS chuyển động cho Animated SVG, không cần DOM: trình duyệt (motion-export.ts, tab Animated) và build
// (scripts/icons-build.ts, file cố định /svg-animated/) dùng chung, nên hai bản giống hệt nhau.
// Phần tử có cùng chuỗi khung (ví dụ chuyển động cả khối) dùng chung một @keyframes; lớp trễ dùng animation-delay.
import { loopSpec, pauseOf, planFor, samplePlan, simplify, transformsOf, num, type ElInfo, type KeyframeSpec } from "./motion-core.ts";

export type Trigger = "loop" | "once" | "hover";

/** Phần tử con của <svg> khi xuất: thông tin cho lõi, cộng hai thao tác gắn pathLength. */
export type ExportEl = ElInfo & { dashSelf: () => void; dashShapes: () => number };

/** CSS chuyển động cho các phần tử con (theo thứ tự) của một <svg class="cls">. */
export function animationCss(els: ExportEl[], spec: KeyframeSpec, cls: string, trigger: Trigger) {
  if (trigger === "loop") spec = loopSpec(spec);
  const dur = spec.dur;
  const pause = trigger === "loop" ? pauseOf(spec) : 0;
  const cycle = dur + pause;
  const pct = (t: number) => `${+((t / cycle) * 100).toFixed(2)}%`;
  // Không giữ khung cuối (giống web): track nào cũng kết thúc ở dáng nghỉ hoặc quay trọn vòng đối xứng.
  const run = (name: string) =>
    trigger === "loop" ? `${name} ${cycle}ms linear infinite backwards` : `${name} ${dur}ms linear backwards`;
  const hov = trigger === "hover" ? ":hover" : "";
  const child = (k: number) => `.${cls}${hov}>:nth-child(${k + 1})`;
  const body = (rules: string[]) => (pause ? [...rules, `100%${rules[rules.length - 1].replace(/^[^{]+/, "")}`] : rules).join("");

  const groups = new Map<string, number[]>();
  const lagged: number[] = [];
  const base: string[] = [];
  let draw: { rules: string; lagged: number[] } | null = null;
  const drawn: number[] = [];
  els.forEach((el, k) => {
    const plan = planFor(spec, el);
    if (!plan) return;
    const keep = simplify(samplePlan(plan, dur));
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
        base.push(`.${cls}>:nth-child(${k + 1}){stroke-dasharray:1 2}`);
      }
    }
    if (plan.dShapes && el.dashShapes()) {
      draw ??= { rules: body(keep.map((s) => `${pct(s.t)}{stroke-dashoffset:${num(s.d ?? 0)}}`)), lagged: [] };
      if (plan.lag) draw.lagged.push(k);
      drawn.push(k);
    }
  });

  const css = [`.${cls}>*{transform-box:view-box;transform-origin:0 0}`, ...base];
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

