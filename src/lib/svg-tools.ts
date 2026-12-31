// Ghép SVG hoàn chỉnh, chuyển sang JSX, PNG, data URI và tải file.

import type { CSSProperties } from "react";
import { FRAME, VIEW_BOX } from "./icon-types.ts";

/** Bảng màu cho icon. Đây là dữ liệu xuất ra file SVG của người dùng (cần mã màu thật),
 *  không phải màu giao diện, nên được phép dùng hex. "default" (tên hiển thị Black) giữ currentColor: đen ở nền sáng, sáng ở nền tối. */
export const ICON_COLORS = [
  { id: "mixed", label: "Mixed", value: null },
  { id: "emerald", label: "Emerald", value: "#059669" },
  { id: "blue", label: "Blue", value: "#2563EB" },
  { id: "violet", label: "Violet", value: "#7C3AED" },
  { id: "pink", label: "Pink", value: "#DB2777" },
  { id: "orange", label: "Orange", value: "#EA580C" },
  { id: "default", label: "Black", value: null },
] as const;

/** Màu dùng cho "Mixed": mỗi icon một màu, xoay vòng theo vị trí trong lưới. */
export const MIXED_COLORS = ["blue", "violet", "pink", "orange", "emerald"] as const;
export type IconColorId = (typeof ICON_COLORS)[number]["id"];

/** Màu thật của icon thứ `index` khi chọn Mixed (`index` < 0: tính theo tên để luôn ổn định). */
export function mixedColor(index: number, name = ""): IconColorId {
  let i = index;
  if (i < 0) for (const ch of name) i = (Math.abs(i) * 31 + ch.charCodeAt(0)) % 9973;
  return MIXED_COLORS[Math.abs(i) % MIXED_COLORS.length];
}

/** Màu đang chọn: một màu có sẵn trong bảng, hoặc mã hex người dùng tự chọn (Custom). */
export type IconColor = IconColorId | `#${string}`;
export const isCustomColor = (c: string): c is `#${string}` => c.startsWith("#");

export const colorValueOf = (c: IconColor) => (isCustomColor(c) ? c : (ICON_COLORS.find((x) => x.id === c)?.value ?? null));

/** Thuộc tính tô màu cho phần tử có class `icon-tint`. Màu Custom đi qua biến CSS --icon-custom. */
export const tintAttrs = (c: IconColor) =>
  isCustomColor(c)
    ? { "data-icon-color": "custom", style: { "--icon-custom": c } as CSSProperties }
    : { "data-icon-color": c };

/** Màu PNG khi người dùng giữ màu mặc định (PNG không có currentColor). */
export const PNG_DEFAULT_COLOR = "#171717";

export function buildSvg(body: string, opts: { size?: number; color?: string | null } = {}) {
  const size = opts.size ?? FRAME;
  const inner = opts.color ? body.replaceAll("currentColor", opts.color) : body;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="${VIEW_BOX}">${inner}</svg>`;
}

/** Gộp nhiều icon thành một SVG sprite: mỗi icon là một `<symbol id="hi-<tên>">`, dùng bằng `<svg><use href="#hi-<tên>"/></svg>`. */
export function buildSprite(items: { name: string; body: string; color?: string | null }[]) {
  const symbols = items.map(({ name, body, color }) => {
    const inner = color ? body.replaceAll("currentColor", color) : body;
    return `  <symbol id="hi-${name}" viewBox="${VIEW_BOX}">${inner}</symbol>`;
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" style="display:none">\n${symbols.join("\n")}\n</svg>`;
}

const camel = (a: string) =>
  a === "class" ? "className" : /^(data|aria)-/.test(a) ? a : a.replace(/[-:]([a-z])/g, (_, c: string) => c.toUpperCase());

const styleToObject = (css: string) =>
  `{{ ${css
    .split(";")
    .filter(Boolean)
    .map((d) => {
      const [k, ...v] = d.split(":");
      return `${camel(k.trim())}: "${v.join(":").trim()}"`;
    })
    .join(", ")} }}`;

export const componentName = (name: string) => {
  const pascal = name
    .split("-")
    .map((p) => p[0].toUpperCase() + p.slice(1))
    .join("");
  return /^\d/.test(pascal) ? `Icon${pascal}` : `${pascal}Icon`;
};

/** Component React chép-dán được. */
export function svgToJsx(name: string, body: string, opts: { size?: number; color?: string | null; root?: string } = {}) {
  const root = opts.root ?? `viewBox="${VIEW_BOX}"`;
  const jsxBody = body
    .replace(/\s([a-zA-Z:-]+)="([^"]*)"/g, (_, attr: string, value: string) =>
      attr === "style" ? ` style=${styleToObject(value)}` : ` ${camel(attr)}="${value}"`,
    )
    .replace(/></g, ">\n      <");
  const color = opts.color ? ` color="${opts.color}"` : "";
  return `export function ${componentName(name)}(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={${opts.size ?? FRAME}} height={${opts.size ?? FRAME}} ${root}${color} {...props}>
      ${jsxBody}
    </svg>
  );
}`;
}

export const svgDataUri = (svg: string) => `data:image/svg+xml,${encodeURIComponent(svg)}`;

export function downloadBlob(blob: Blob, fileName: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = fileName;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/** PNG nét ở cỡ size (mặc định vẽ gấp 2 cho màn hình độ phân giải cao khi size nhỏ; `scale` 1 là đúng cỡ đã chọn). */
export async function svgToPng(svg: string, size: number, scale = size < 256 ? 2 : 1): Promise<Blob> {
  const img = new Image();
  img.src = svgDataUri(svg.replace(/width="\d+" height="\d+"/, `width="${size * scale}" height="${size * scale}"`));
  await img.decode();
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size * scale;
  canvas.getContext("2d")!.drawImage(img, 0, 0);
  return new Promise((resolve, reject) => canvas.toBlob((b) => (b ? resolve(b) : reject(new Error("PNG"))), "image/png"));
}

export async function copyText(text: string) {
  await navigator.clipboard.writeText(text);
}

export type Framework = "react" | "vue" | "svelte";
export const FRAMEWORKS: { value: Framework; label: string }[] = [
  { value: "react", label: "React" },
  { value: "vue", label: "Vue" },
  { value: "svelte", label: "Svelte" },
];

/** Đoạn code dùng icon qua gói npm @healing-icons/<framework> (Outline là đường dẫn gốc của gói). */
export function packageSnippet(framework: Framework, name: string, style: string, opts: { size?: number; color?: string | null } = {}) {
  const pkg = `@healing-icons/${framework}${style === "outline" ? "" : `/${style}`}`;
  const comp = componentName(name);
  const size = opts.size ?? 24;
  const color = opts.color ? ` color="${opts.color}"` : "";
  const install = `npm i @healing-icons/${framework}`;
  if (framework === "react")
    return `// ${install}\nimport { ${comp} } from "${pkg}";\n\n<${comp} size={${size}}${color} animate="hover" />`;
  if (framework === "vue")
    return `<!-- ${install} -->\n<script setup>\nimport { ${comp} } from "${pkg}";\n</script>\n\n<template>\n  <${comp} :size="${size}"${color} animate="hover" />\n</template>`;
  return `<!-- ${install} -->\n<script>\n  import { ${comp} } from "${pkg}";\n</script>\n\n<${comp} size={${size}}${color} animate="hover" />`;
}
