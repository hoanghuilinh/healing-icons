// Bộ icon 3D: ảnh dựng sẵn ở hai phong cách. Dữ liệu sinh bởi scripts/icons-3d-build.ts, dùng được ở server và client.
import data from "@/generated/icons-3d.json";
import { rankRelated } from "@/lib/rank-related";

/** `id` là số hình trong bộ dựng (src/lib/icon-3d/engine.js). */
/** `front`: có thêm ảnh nhìn thẳng (ký hiệu, để đặt cạnh chữ). */
export type Icon3d = { n: string; id: number; c: string; t: string[]; front?: boolean };
export type Angle3d = "angled" | "front";
export type Style3d = "clay" | "armor";

export const STYLES_3D: { value: Style3d; label: string }[] = [
  { value: "clay", label: "Clay" },
  { value: "armor", label: "Armor" },
];
export const isStyle3d = (v: unknown): v is Style3d => v === "clay" || v === "armor";

export const ANGLES_3D: { value: Angle3d; label: string }[] = [
  { value: "angled", label: "Angled" },
  { value: "front", label: "Front" },
];
export const isAngle3d = (v: unknown): v is Angle3d => v === "angled" || v === "front";

export const ICONS_3D = data.icons as Icon3d[];
export const CATEGORIES_3D = data.categories;
export const TOTAL_3D = data.total;

const labels = new Map(CATEGORIES_3D.map((c) => [c.slug, c.label]));
export const categoryLabel3d = (slug: string) => labels.get(slug) ?? slug;
export const getIcon3d = (name: string) => ICONS_3D.find((i) => i.n === name) ?? null;
export const related3d = (icon: Icon3d) => rankRelated(ICONS_3D, icon, 2);

/** Ảnh WebP 1024 x 1024 nền trong suốt; `small` là bản 256 cho lưới. */
export const img3dPath = (name: string, style: Style3d, small = false, front = false) => `/img-3d/${style}/${front ? "front/" : ""}${small ? "256/" : ""}${name}.webp`;

export async function loadImage3d(name: string, style: Style3d, front = false): Promise<Blob> {
  const r = await fetch(img3dPath(name, style, false, front));
  if (!r.ok) throw new Error(`${name}: ${r.status}`);
  return r.blob();
}

/** Đổi ảnh sang PNG vuông cạnh `size`. */
export async function toPng(image: Blob, size: number): Promise<Blob> {
  const bmp = await createImageBitmap(image, { resizeWidth: size, resizeHeight: size, resizeQuality: "high" });
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  canvas.getContext("2d")!.drawImage(bmp, 0, 0, size, size);
  bmp.close();
  return new Promise((ok, no) => canvas.toBlob((b) => (b ? ok(b) : no(new Error("toBlob"))), "image/png"));
}

/** Chép ảnh PNG. Đưa Promise vào ClipboardItem vì Safari chỉ cho chép ngay trong lúc bấm. */
export const copyPng = (png: Promise<Blob>) => navigator.clipboard.write([new ClipboardItem({ "image/png": png })]);
