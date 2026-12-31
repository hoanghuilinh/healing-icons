// Gán preset chuyển động dùng chung cho icon chưa có animation riêng (Đợt 2, bản đầu).
// Thứ tự ưu tiên: motion/<tên>.json (làm riêng) > luật theo tên icon > preset của danh mục.
// Chuyển động của preset: presetSpec (track như keyframe riêng, chạy bằng motion-keyframes.ts).

import type { IconStyle, MotionPreset } from "./motion-types";
import { withFit, type KeyframeSpec, type Track } from "./motion-core.ts";
import SPRINGS from "../../motion/springs.json" with { type: "json" };

export type SharedPreset = Exclude<MotionPreset, "custom">;

/** Preset mặc định của từng danh mục (key trong data/categories.json). */
export const CATEGORY_PRESETS: Record<string, SharedPreset> = {
  accessibility: "pulse",
  "animals-nature": "bounce",
  "ar-vr": "pulse",
  arrows: "slide",
  "bookmarks-favorites": "bounce",
  "business-finance": "pulse",
  charts: "draw",
  communication: "wiggle",
  "design-development": "draw",
  editing: "draw",
  emoji: "wiggle",
  "fashion-beauty": "bounce",
  files: "draw",
  "filtering-sorting": "slide",
  food: "bounce",
  gaming: "wiggle",
  hands: "wiggle",
  "healthcare-medical": "pulse",
  holidays: "bounce",
  "home-buildings": "bounce",
  loaders: "rotate",
  "love-romance": "pulse",
  "maps-location": "bounce",
  "no-category": "pulse",
  "photography-video": "pulse",
  "school-education": "bounce",
  security: "pulse",
  shopping: "bounce",
  "signs-symbols": "pulse",
  "sound-music": "wiggle",
  sport: "bounce",
  "technology-devices": "pulse",
  time: "wiggle",
  transportation: "slide",
  "ui-layout": "draw",
  users: "bounce",
  weather: "pulse",
};

/** Luật theo tên icon, thắng preset danh mục. */
const NAME_RULES: [RegExp, SharedPreset][] = [
  [/(^|-)(refresh|reload|sync|rotate|loader|spinner|gear|gears|settings|fan|recycle|repeat)(-|$)/, "rotate"],
  [/(^|-)(bell|alarm|phone|vibrate)(-|$)/, "wiggle"],
  [/(^|-)(heart|star|like|thumbs)(-|$)/, "bounce"],
];

/** Hướng trượt (đơn vị viewBox) theo từ chỉ hướng trong tên, cho preset slide. */
const DIRECTIONS: [RegExp, [number, number]][] = [
  [/(^|-)(up|top|upload|north)(-|$)/, [0, -4.533]],
  [/(^|-)(down|bottom|download|south)(-|$)/, [0, 4.533]],
  [/(^|-)(left|back|previous|prev|west|undo)(-|$)/, [-4.533, 0]],
];

export type PresetChoice = { preset: SharedPreset; dx?: number; dy?: number };

export function presetFor(name: string, category: string, style: IconStyle): PresetChoice {
  let preset = NAME_RULES.find(([re]) => re.test(name))?.[1] ?? CATEGORY_PRESETS[category] ?? "pulse";
  // draw cần nét: Fill / Fill Duo không có stroke nên dùng pulse.
  if (preset === "draw" && (style === "fill" || style === "fill-duo")) preset = "pulse";
  if (preset !== "slide") return { preset };
  const dir = DIRECTIONS.find(([re]) => re.test(name))?.[1] ?? [4.533, 0];
  return { preset, dx: dir[0], dy: dir[1] };
}

// Easing: easy ease như Iconly, vào chậm, ra chậm; lò xo theo motion/springs.json (Linh chỉnh độ nảy ở đó).
const E = "0.33,0,0.67,1", EI = "0.33,0,0.83,0.83", EO = "0.17,0,0.67,1";
const sp = (name: keyof typeof SPRINGS) => `s${SPRINGS[name]}`;
const at = (pts: [number, number, string | null][]): Track => pts;

/** Preset viết thành track (lò xo, 09/12/2026): nhún, phồng, lắc dừng bằng dao động lò xo thay cho keyframe tính tay. */
const presetCache = new Map<string, KeyframeSpec>();
export function presetSpec(c: PresetChoice): KeyframeSpec {
  const key = `${c.preset}|${c.dx}|${c.dy}`;
  let s = presetCache.get(key);
  if (!s) presetCache.set(key, (s = makePreset(c)));
  return s;
}
function makePreset(c: PresetChoice): KeyframeSpec {
  const o = "vb 12 12";
  const base = { kind: c.preset, lag2: true };
  switch (c.preset) {
    case "bounce":
      return { ...base, dur: 650, root: { o, s: at([[0, 1, EI], [90, 0.7, sp("wobbly")], [650, 1, null]]) } };
    case "pulse":
      return { ...base, dur: 650, root: { o, s: at([[0, 1, EO], [130, 1.18, sp("wobbly")], [650, 1, null]]) } };
    case "wiggle":
      return { ...base, dur: 650, root: { o, r: at([[0, 0, EO], [70, 14, sp("shake")], [650, 0, null]]) } };
    case "rotate":
      return { ...base, dur: 850, root: { o, r: at([[0, 0, sp("snappy")], [850, 360, null]]) } };
    case "slide": {
      const dx = c.dx ?? 4.533, dy = c.dy ?? 0;
      const go = (v: number) => at([[0, 0, EI], [220, v, null], [226, -v, sp("snappy")], [650, 0, null]]);
      return { ...base, dur: 650, root: { o, tx: go(dx), ty: go(dy), op: at([[0, 1, EI], [220, 0, null], [226, 0, EO], [420, 1, null]]) } };
    }
    case "draw":
      // Vẽ xong thì nảy nhẹ một nhịp (10/12/2026) cho đồng đều với các preset lò xo khác.
      return { ...base, draw: true, dur: 950, root: { o, d: at([[0, 1, E], [600, 0, null]]), s: at([[0, 1, null], [520, 1, EO], [600, 1.12, sp("bouncy")], [950, 1, null]]) } };
  }
}

/** Spec của icon ở một style (dùng chung web, Animated SVG, Lottie, gói npm). Spec có `styles` không chứa style này thì
 * dùng `else` hoặc preset; spec có `styles` (kiểu nhấn, luôn trong khung) không nhân hệ số fit. */
export function resolveSpec(kf: KeyframeSpec | undefined, name: string, category: string, style: IconStyle, fit: number | undefined): KeyframeSpec {
  if (kf?.styles) {
    if (kf.styles.includes(style)) return kf;
    kf = kf.else;
  }
  return withFit(kf ?? presetSpec(presetFor(name, category, style)), fit);
}
