// Kiểu nhấn vào trong (motion/keyframes/inward.json): icon vẽ sát mép chỉ thu nhỏ, về 1 không nảy quá,
// nên không bao giờ vượt khung 24 x 24 (17/12/2026). Dùng chung cho motion:clip --fit và motion:inward-page.
const E = "0.33,0,0.67,1";
const O = "0.2,0,0,1";

export const INWARD_VARIANTS = {
  press: { dur: 650, kind: "press", src: "inward", root: { o: "vb 12 12", s: [[0, 1, E], [150, 0.84, O], [650, 1, null]] } },
  tilt: { dur: 750, kind: "press", src: "inward", root: { o: "vb 12 12", s: [[0, 1, E], [150, 0.84, E], [350, 0.9, E], [750, 1, null]], r: [[0, 0, E], [150, -8, E], [350, 4, E], [750, 0, null]] } },
  squash: { dur: 700, kind: "press", src: "inward", root: { o: "vb 12 24", sx: [[0, 1, E], [150, 0.94, O], [700, 1, null]], sy: [[0, 1, E], [150, 0.84, O], [700, 1, null]] } },
  // Nhấn rồi gật hai nhịp (người, tay, giao tiếp): góc nhỏ khi đã thu nhỏ nên vẫn trong khung.
  nod: { dur: 900, kind: "press", src: "inward", root: { o: "vb 12 12", s: [[0, 1, E], [150, 0.84, E], [600, 0.88, O], [900, 1, null]], r: [[0, 0, E], [150, -7, E], [300, 6, E], [450, -4, E], [600, 2, E], [900, 0, null]] } },
} as const;

export type InwardVariant = keyof typeof INWARD_VARIANTS;
export const INWARD_LABEL: Record<InwardVariant, string> = { press: "Nhấn", tilt: "Nhấn nghiêng", squash: "Nén xuống", nod: "Nhấn rồi gật" };

const NOD_CATEGORIES = new Set(["users", "hands", "communication"]);
const GENERIC: InwardVariant[] = ["press", "tilt", "squash"];

/** Biến thể cho icon: người, tay, giao tiếp gật; còn lại chọn theo tên (ổn định giữa các lần chạy). */
export function inwardVariant(name: string, category: string): InwardVariant {
  if (NOD_CATEGORIES.has(category)) return "nod";
  return GENERIC[[...name].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7) % GENERIC.length];
}

/** Biến thể của một mục trong inward.json, hoặc null nếu là mục làm tay khác. */
export function variantOf(spec: unknown): InwardVariant | null {
  // Bỏ trường chỉ định style (styles, else) trước khi so.
  const { styles: _s, else: _e, ...rest } = (spec ?? {}) as Record<string, unknown>;
  void _s; void _e;
  const s = JSON.stringify(rest);
  for (const [k, v] of Object.entries(INWARD_VARIANTS)) if (JSON.stringify(v) === s) return k as InwardVariant;
  return null;
}
