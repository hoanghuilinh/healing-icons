// Kiểu dữ liệu icon dùng chung cho script build và website.

/** Cạnh khung vẽ của mọi icon 2D (31/12/2026: đổi từ 18 sang 24, nét 1,5 thành 2). */
export const FRAME = 24;
export const VIEW_BOX = "0 0 24 24";

export const STYLES = ["outline", "outline-duo", "fill", "fill-duo"] as const;
export type StyleId = (typeof STYLES)[number];

export const STYLE_LABELS: Record<StyleId, string> = {
  outline: "Outline",
  "outline-duo": "Outline Duo",
  fill: "Fill",
  "fill-duo": "Fill Duo",
};

/** Một dòng trong meta.json (khoá ngắn để file nhẹ). */
export type IconMeta = {
  /** tên, kebab-case */
  n: string;
  /** slug danh mục */
  c: string;
  /** các style đang có */
  s: StyleId[];
  /** tag tìm kiếm */
  t: string[];
};

export type Category = { slug: string; label: string; count: number };
