// Pipeline icon: đọc icons/<style>/<category>/<name>.svg, tối ưu bằng SVGO,
// sinh dữ liệu cho website và báo cáo lỗi / thiếu style.
//
// Chạy: node --experimental-strip-types scripts/icons-build.ts
//
// Đầu ra (không commit, trừ báo cáo):
//   public/data/meta.<hash>.json      danh sách icon (tên, danh mục, style, tag) cho lưới
//   public/data/<style>/<category>.<hash>.json  { tên: phần thân SVG }, tải khi cần
//   src/generated/data-files.json     đường dẫn các file có hash (client import)
//   src/generated/icons.json          dữ liệu đầy đủ cho trang tĩnh (chỉ đọc ở server lúc build)
//   src/generated/ui-icons.ts         icon dùng trong giao diện website
//   reports/icons-report.md           báo cáo (có commit để xem lịch sử)
//
// Quy tắc giữ cho Đợt 2 (animation): KHÔNG gộp path, KHÔNG gộp group, KHÔNG đổi
// shape thành path, giữ id / class / data-* (id được thêm tiền tố tên icon). Thuộc tính
// transform được gộp vào toạ độ hoặc bọc trong <g> (xem docs/motion-rules.md, Lưu ý kỹ thuật).

import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from "node:fs";
import path from "node:path";
import { strToU8, zipSync } from "fflate";
import { normalizeSvg } from "./lib/svg-normalize.ts";
import { STYLES, STYLE_LABELS, VIEW_BOX, type IconMeta, type StyleId } from "../src/lib/icon-types.ts";
import { UI_ICONS } from "./ui-icons.ts";
import { attr, bboxOf, parseSvgBody, serialize, setAttr, strokedShapes } from "../src/lib/svg-node.ts";
import { lottieOf } from "../src/lib/motion-lottie.ts";
import { animationCss, type ExportEl } from "../src/lib/motion-css.ts";
import { resolveSpec } from "../src/lib/motion-presets.ts";
import { tagAtoms } from "./lib/atoms.ts";
import type { KeyframeSpec } from "../src/lib/motion-core.ts";

const ROOT = path.resolve(import.meta.dirname, "..");
const ICONS_DIR = path.join(ROOT, "icons");
const NAME_RE = /^[a-z0-9]+(-[a-z0-9]+)*$/;

type Issue = { level: "error" | "warning"; file: string; message: string };
const issues: Issue[] = [];
const rel = (f: string) => path.relative(ROOT, f).split(path.sep).join("/");

const readJson = <T,>(file: string, fallback: T): T => {
  try {
    return JSON.parse(readFileSync(path.join(ROOT, file), "utf8")) as T;
  } catch {
    return fallback;
  }
};
const tags = readJson<Record<string, string[]>>("data/tags.json", {});
const categoryLabels = readJson<Record<string, string>>("data/categories.json", {});

function optimizeSvg(source: string, name: string, file: string) {
  const r = normalizeSvg(source, name);
  for (const m of r.problems) issues.push({ level: "error", file: rel(file), message: m });
  if (r.viewBox !== VIEW_BOX) {
    issues.push({ level: "error", file: rel(file), message: `viewBox là "${r.viewBox ?? "(không có)"}", cần "${VIEW_BOX}"` });
  }
  if (r.colors.length) {
    issues.push({ level: "warning", file: rel(file), message: `Có màu khác đen, giữ nguyên: ${r.colors.join(", ")}` });
  }
  return r.body;
}

// Phân phần animation (motion/<tên>.json, partMap): gắn data-part vào phần tử thứ i của file
// gốc TRƯỚC khi tối ưu, SVGO giữ nguyên data-*. File icon gốc không bị sửa.
const SHAPE_RE = /<(path|circle|line|rect|polyline|polygon|ellipse)\b/g;
const partMaps = new Map<string, string[]>();
for (const f of readdirSync(path.join(ROOT, "motion")).filter((f) => f.endsWith(".json"))) {
  const spec = readJson<{ icon?: string; partMap?: Record<string, string[]> }>(`motion/${f}`, {});
  for (const [style, parts] of Object.entries(spec.partMap ?? {})) if (spec.icon) partMaps.set(`${style}/${spec.icon}`, parts);
}
function tagParts(source: string, style: string, name: string, file: string) {
  const parts = partMaps.get(`${style}/${name}`);
  if (!parts) return source;
  const count = source.match(SHAPE_RE)?.length ?? 0;
  if (count !== parts.length) {
    issues.push({ level: "error", file: rel(file), message: `Có ${count} phần tử, motion/${name}.json ghi ${parts.length}: bỏ qua data-part (vẽ lại thì phân phần lại)` });
    return source;
  }
  let i = 0;
  return source.replace(SHAPE_RE, (m) => `${m} data-part="${parts[i++]}"`);
}

// Icon viết theo "vật tự làm việc của nó" (motion/vat/*.txt, npm run motion:vat): gán bộ phận theo từng mảng của hình đã
// tối ưu, tách mảng rời khi cần (scripts/lib/atoms.ts). Thay cho partMap ở trên.
const vatMaps = readJson<Record<string, Record<string, (string | null)[]>>>("motion/vat-map.json", {});
function tagVat(body: string, style: string, name: string, file: string) {
  const parts = vatMaps[name]?.[style];
  if (!parts) return body;
  const kids = tagAtoms(parseSvgBody(body), parts);
  if (kids) return serialize(kids);
  issues.push({ level: "error", file: rel(file), message: "Hình đã đổi, số mảng không khớp motion/vat-map.json: chạy lại npm run motion:vat" });
  return body;
}

const listDirs = (dir: string) =>
  readdirSync(dir).filter((d) => !d.startsWith(".") && statSync(path.join(dir, d)).isDirectory());

// ---- Đọc toàn bộ icon ----
type Entry = { name: string; category: string; bodies: Partial<Record<StyleId, string>>; styleCategory: Partial<Record<StyleId, string>> };
const icons = new Map<string, Entry>();
const unknownStyles = listDirs(ICONS_DIR).filter((s) => !STYLES.includes(s as StyleId));
for (const s of unknownStyles) {
  issues.push({ level: "error", file: `icons/${s}`, message: `Thư mục style lạ, bỏ qua (chỉ nhận: ${STYLES.join(", ")})` });
}

for (const style of STYLES) {
  const styleDir = path.join(ICONS_DIR, style);
  let categories: string[] = [];
  try {
    categories = listDirs(styleDir);
  } catch {
    issues.push({ level: "error", file: `icons/${style}`, message: "Thiếu cả thư mục style" });
    continue;
  }
  const seen = new Map<string, string>();
  for (const category of categories) {
    if (!NAME_RE.test(category)) {
      issues.push({ level: "error", file: `icons/${style}/${category}`, message: "Tên danh mục phải là kebab-case tiếng Anh" });
    }
    for (const fileName of readdirSync(path.join(styleDir, category))) {
      if (!fileName.endsWith(".svg")) continue;
      const file = path.join(styleDir, category, fileName);
      const name = fileName.slice(0, -4);
      if (!NAME_RE.test(name)) {
        issues.push({ level: "error", file: rel(file), message: "Tên icon phải là kebab-case tiếng Anh, bỏ qua" });
        continue;
      }
      if (seen.has(name)) {
        issues.push({ level: "error", file: rel(file), message: `Trùng tên với icons/${style}/${seen.get(name)}/${fileName}, bỏ qua` });
        continue;
      }
      seen.set(name, category);
      let body: string;
      try {
        const raw = readFileSync(file, "utf8");
        body = vatMaps[name] ? tagVat(optimizeSvg(raw, name, file), style, name, file) : optimizeSvg(tagParts(raw, style, name, file), name, file);
      } catch (err) {
        issues.push({ level: "error", file: rel(file), message: `Không đọc được SVG: ${(err as Error).message}` });
        continue;
      }
      const entry = icons.get(name) ?? { name, category, bodies: {}, styleCategory: {} };
      if (entry.category !== category) {
        issues.push({ level: "warning", file: rel(file), message: `Khác danh mục với style khác (${entry.category}), dùng ${entry.category}` });
      }
      entry.bodies[style] = body;
      entry.styleCategory[style] = category;
      icons.set(name, entry);
    }
  }
}

const sorted = [...icons.values()].sort((a, b) => a.name.localeCompare(b.name));
const missing: Record<StyleId, string[]> = Object.fromEntries(STYLES.map((s) => [s, []])) as unknown as Record<StyleId, string[]>;
for (const icon of sorted) for (const s of STYLES) if (!icon.bodies[s]) missing[s].push(icon.name);
const noTags = sorted.filter((i) => !tags[i.name]?.length).map((i) => i.name);
const unknownCategoryLabels = [...new Set(sorted.map((i) => i.category))].filter((c) => !categoryLabels[c]);

// ---- Ghi dữ liệu ----
const hash = (s: string) => createHash("sha256").update(s).digest("hex").slice(0, 10);
const dataDir = path.join(ROOT, "public/data");
const genDir = path.join(ROOT, "src/generated");
rmSync(dataDir, { recursive: true, force: true });
mkdirSync(dataDir, { recursive: true });
mkdirSync(genDir, { recursive: true });

const meta: IconMeta[] = sorted.map((i) => ({
  n: i.name,
  c: i.category,
  s: STYLES.filter((s) => i.bodies[s]),
  t: tags[i.name] ?? [],
}));
const files: { meta: string; styles: Partial<Record<StyleId, Record<string, string>>> } = { meta: "", styles: {} };
const metaJson = JSON.stringify(meta);
files.meta = `/data/meta.${hash(metaJson)}.json`;
writeFileSync(path.join(ROOT, "public", files.meta), metaJson);

// Mỗi style tách theo danh mục: lưới chỉ tải danh mục đang hiện trên màn hình.
for (const style of STYLES) {
  const byCategory = new Map<string, Record<string, string>>();
  for (const icon of sorted) {
    const body = icon.bodies[style];
    if (!body) continue;
    const map = byCategory.get(icon.category) ?? {};
    map[icon.name] = body;
    byCategory.set(icon.category, map);
  }
  mkdirSync(path.join(dataDir, style), { recursive: true });
  const out: Record<string, string> = {};
  for (const [category, map] of byCategory) {
    const json = JSON.stringify(map);
    out[category] = `/data/${style}/${category}.${hash(json)}.json`;
    writeFileSync(path.join(ROOT, "public", out[category]), json);
  }
  files.styles[style] = out;
}

const categories = [...new Set(sorted.map((i) => i.category))].sort().map((slug) => ({
  slug,
  label: categoryLabels[slug] ?? slug,
  count: sorted.filter((i) => i.category === slug).length,
}));

// Keyframe animation (Đợt 2): tự sinh (auto) < làm riêng theo Iconly (custom) < nhấn vào trong (inward) < làm tay bằng lò xo (springs) < làm lại từng bộ phận theo nhịp tham khảo (remade, scripts/motion-remake/remake.cjs). Tải lười khi bật Animation.
const kfDir = path.join(ROOT, "motion/keyframes");
const readKf = (f: string) => (existsSync(path.join(kfDir, f)) ? JSON.parse(readFileSync(path.join(kfDir, f), "utf8")) : {});
// inward.json: icon vẽ chạm mép khung (rộng đủ 18), chỉ được chuyển động vào trong (nhấn xuống), ghi bởi tay sau motion:clip --fit.
const keyframes: Record<string, unknown> = {};
for (const f of ["auto.json", "custom.json", "inward.json", "springs.json", "remade.json", "vat.json"]) {
  for (const [n, v] of Object.entries(readKf(f) as Record<string, KeyframeSpec>)) {
    // Spec chỉ cho vài style (trường styles): style còn lại dùng keyframe thấp hơn (nếu có) hoặc preset.
    const lower = keyframes[n] as KeyframeSpec | undefined;
    keyframes[n] = v.styles && lower ? { ...v, else: lower.styles ? lower.else : lower } : v;
  }
}
for (const n of Object.keys(keyframes)) if (!icons.has(n)) delete keyframes[n];
// Hệ số thu biên độ để chuyển động không ra khỏi khung (npm run motion:clip -- --fit ghi motion/fit.json), đi kèm dữ liệu dưới khoá "__fit".
const fits: Record<string, number> = existsSync(path.join(ROOT, "motion/fit.json")) ? JSON.parse(readFileSync(path.join(ROOT, "motion/fit.json"), "utf8")) : {};
for (const n of Object.keys(fits)) if (!icons.has(n) || vatMaps[n]) delete fits[n]; // vat.json đã tự nằm trong khung
keyframes.__fit = fits;
// Easing lò xo viết "spring:<tên>" trong nguồn, đổi thành "s<bounce>" theo motion/springs.json.
const springs: Record<string, number> = JSON.parse(readFileSync(path.join(ROOT, "motion/springs.json"), "utf8"));
// "src" (ghi chú nguồn tham khảo trong motion/keyframes) chỉ dùng nội bộ: không đưa ra dữ liệu web hay gói (Linh duyệt 16/12/2026).
const kfJson = JSON.stringify(keyframes, (k, v) => (k === "src" ? undefined : v)).replace(/"spring:([a-z-]+)"/g, (_, n: string) => {
  if (!(n in springs)) throw new Error(`motion/keyframes: không có lò xo "${n}" trong motion/springs.json`);
  return `"s${springs[n]}"`;
});
const motionFile = `/data/motion.${hash(kfJson)}.json`;
writeFileSync(path.join(ROOT, "public", motionFile), kfJson);

writeFileSync(path.join(genDir, "data-files.json"), JSON.stringify({ ...files, motion: motionFile, total: sorted.length, categories }, null, 2));
writeFileSync(
  path.join(genDir, "icons.json"),
  JSON.stringify(sorted.map((i) => ({ ...meta.find((m) => m.n === i.name)!, b: i.bodies }))),
);

// Đường dẫn cố định cho AI và skill: /svg/<style>/<tên>.svg và /icons.json (không hash, không commit).
const svgDir = path.join(ROOT, "public/svg");
rmSync(svgDir, { recursive: true, force: true });
for (const style of STYLES) mkdirSync(path.join(svgDir, style), { recursive: true });
for (const icon of sorted) {
  for (const style of STYLES) {
    const body = icon.bodies[style];
    if (!body) continue;
    writeFileSync(
      path.join(svgDir, style, `${icon.name}.svg`),
      `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="${VIEW_BOX}">${body}</svg>\n`,
    );
  }
}
// Animated SVG cố định (lặp, nghỉ 1,2 giây): /svg-animated/<style>/<tên>.svg. Cùng CSS với tab Animated ở web.
const animDir = path.join(ROOT, "public/svg-animated");
rmSync(animDir, { recursive: true, force: true });
for (const style of STYLES) mkdirSync(path.join(animDir, style), { recursive: true });
const resolvedKf: Record<string, KeyframeSpec> = JSON.parse(kfJson);
let animBytes = 0;
for (const icon of sorted) {
  for (const style of STYLES) {
    const body = icon.bodies[style];
    if (!body) continue;
    const spec = resolveSpec(resolvedKf[icon.name], icon.name, icon.category, style, fits[icon.name]);
    const kids = parseSvgBody(body);
    const els: ExportEl[] = kids.map((n) => ({
      part: attr(n, "data-part"),
      color2: attr(n, "data-color") === "color-2" || n.children.some((c) => attr(c, "data-color") === "color-2"),
      bbox: () => bboxOf(n),
      opacity: parseFloat(attr(n, "opacity") ?? "1"),
      stroked: strokedShapes(n).length > 0,
      dashSelf: () => setAttr(n, "pathLength", "1"),
      dashShapes: () => {
        const shapes = strokedShapes(n);
        shapes.forEach((x) => setAttr(x, "pathLength", "1"));
        return shapes.length;
      },
    }));
    const cls = `hi-${icon.name}-${style}`;
    const css = animationCss(els, spec, cls, "loop");
    const out = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="${VIEW_BOX}" class="${cls}">${serialize(kids)}<style>${css}</style></svg>\n`;
    animBytes += out.length;
    writeFileSync(path.join(animDir, style, `${icon.name}.svg`), out);
  }
}
console.log(`svg-animated: ${(animBytes / 1048576).toFixed(1)} MB`);

// Lottie cố định (lặp, màu đen, đổi màu trong app hoặc After Effects): /lottie/<style>/<tên>.json. Cùng lottieOf với nút Lottie ở web.
const lottieDir = path.join(ROOT, "public/lottie");
rmSync(lottieDir, { recursive: true, force: true });
for (const style of STYLES) mkdirSync(path.join(lottieDir, style), { recursive: true });
let lottieBytes = 0;
for (const icon of sorted) {
  for (const style of STYLES) {
    const body = icon.bodies[style];
    if (!body) continue;
    const spec = resolveSpec(resolvedKf[icon.name], icon.name, icon.category, style, fits[icon.name]);
    const name = `${icon.name}${style === "outline" ? "" : `-${style}`}`;
    const out = JSON.stringify(lottieOf(body, spec, { name, color: "#000000", loop: true }));
    lottieBytes += out.length;
    writeFileSync(path.join(lottieDir, style, `${icon.name}.json`), out);
  }
}
console.log(`lottie: ${(lottieBytes / 1048576).toFixed(1)} MB`);

writeFileSync(
  path.join(ROOT, "public/icons.json"),
  JSON.stringify({
    name: "Healing Icons",
    license: "MIT",
    viewBox: VIEW_BOX,
    styles: STYLES,
    svg: "https://healing-icons.vercel.app/svg/{style}/{name}.svg",
    animatedSvg: "https://healing-icons.vercel.app/svg-animated/{style}/{name}.svg",
    lottie: "https://healing-icons.vercel.app/lottie/{style}/{name}.json",
    categories: categories.map(({ slug, label }) => ({ slug, label })),
    icons: meta.map((m) => ({ name: m.n, category: m.c, styles: m.s, tags: m.t })),
  }),
);

// Skill cho AI: zip từ skill/healing-icons/ để tải ở trang /skill/.
const skillSrc = path.join(ROOT, "skill/healing-icons");
const skillFiles: Record<string, Uint8Array> = {};
for (const f of readdirSync(skillSrc)) skillFiles[`healing-icons/${f}`] = strToU8(readFileSync(path.join(skillSrc, f), "utf8"));
mkdirSync(path.join(ROOT, "public/skill"), { recursive: true });
writeFileSync(path.join(ROOT, "public/skill/SKILL.md"), readFileSync(path.join(skillSrc, "SKILL.md")));
writeFileSync(path.join(ROOT, "public/skill/healing-icons.zip"), zipSync(skillFiles, { mtime: new Date("2026-01-01") }));

// Icon giao diện: chỉ các icon khai báo trong scripts/ui-icons.ts.
const uiOut: Record<string, string> = {};
for (const [key, { name, style }] of Object.entries(UI_ICONS)) {
  const body = icons.get(name)?.bodies[style];
  if (!body) {
    issues.push({ level: "error", file: "scripts/ui-icons.ts", message: `Icon giao diện "${key}" (${style}/${name}) không tồn tại` });
    continue;
  }
  uiOut[key] = body;
}
writeFileSync(
  path.join(genDir, "ui-icons.ts"),
  `// File sinh tự động bởi scripts/icons-build.ts. Không sửa tay.\n` +
    `export const UI_ICON_BODIES = ${JSON.stringify(uiOut, null, 2)} as const;\n` +
    `export type UiIconName = keyof typeof UI_ICON_BODIES;\n`,
);

// ---- Icon đã xoá / đổi tên (data/renamed.json): vercel.json phải chuyển hướng đủ link cũ sang icon mới ----
const renamed = JSON.parse(readFileSync(path.join(ROOT, "data/renamed.json"), "utf8")) as Record<string, string>;
const vercelRedirects = (JSON.parse(readFileSync(path.join(ROOT, "vercel.json"), "utf8")).redirects ?? []) as { source: string; destination: string }[];
const redirectErrors: string[] = [];
for (const [from, to] of Object.entries(renamed)) {
  if (icons.has(from)) redirectErrors.push(`data/renamed.json: "${from}" vẫn là icon đang có, không chuyển hướng được`);
  if (!icons.has(to)) redirectErrors.push(`data/renamed.json: "${from}" trỏ tới "${to}" không tồn tại`);
  const need: [string, string][] = [
    [`/icons/${from}`, `/icons/${to}/`], [`/icons/${from}/`, `/icons/${to}/`], [`/og/${from}.png`, `/og/${to}.png`],
    ...["svg", "svg-animated"].map((d): [string, string] => [`/${d}/:style/${from}.svg`, `/${d}/:style/${to}.svg`]),
    [`/lottie/:style/${from}.json`, `/lottie/:style/${to}.json`],
  ];
  for (const [src, dest] of need)
    if (!vercelRedirects.some((r) => r.source === src && r.destination === dest)) redirectErrors.push(`vercel.json thiếu redirect ${src} -> ${dest}`);
}
for (const r of vercelRedirects) {
  const m = r.destination.match(/^\/icons\/([^/]+)\/$/);
  if (m && !icons.has(m[1])) redirectErrors.push(`vercel.json: ${r.source} trỏ tới icon không tồn tại "${m[1]}"`);
}

// ---- Báo cáo ----
const errors = issues.filter((i) => i.level === "error");
const warnings = issues.filter((i) => i.level === "warning");
const lines: string[] = [
  "# Báo cáo icon",
  "",
  "File sinh tự động bởi `npm run icons`. Không sửa tay.",
  "",
  `- Tổng số icon: **${sorted.length}**, ${categories.length} danh mục`,
  ...STYLES.map((s) => `- ${STYLE_LABELS[s]} (\`${s}\`): có ${sorted.length - missing[s].length} icon, thiếu ${missing[s].length}`),
  `- Lỗi: ${errors.length}, cảnh báo: ${warnings.length}, icon chưa có tag: ${noTags.length}`,
  "",
];
const section = (title: string, items: string[]) => {
  if (!items.length) return;
  lines.push(`## ${title} (${items.length})`, "", ...items.map((x) => `- ${x}`), "");
};
section("Lỗi", errors.map((i) => `\`${i.file}\`: ${i.message}`));
// Thiếu style: mỗi icon một dòng, ghi đủ đã có style nào (ở danh mục nào) và còn thiếu style nào.
const incomplete = sorted.filter((i) => STYLES.some((s) => !i.bodies[s]));
if (incomplete.length) {
  lines.push(`## Thiếu style (${incomplete.length} icon)`, "", "| Icon | Đã có | Còn thiếu |", "|---|---|---|");
  for (const i of incomplete) {
    const has = STYLES.filter((s) => i.bodies[s]).map((s) => `${STYLE_LABELS[s]} (\`icons/${s}/${i.styleCategory[s]}/${i.name}.svg\`)`);
    const miss = STYLES.filter((s) => !i.bodies[s]).map((s) => STYLE_LABELS[s]);
    lines.push(`| \`${i.name}\` | ${has.join("<br>")} | **${miss.join(", ")}** |`);
  }
  lines.push("");
}
section("Danh mục chưa có tên hiển thị (data/categories.json)", unknownCategoryLabels.map((c) => `\`${c}\``));
section("Cảnh báo", warnings.map((i) => `\`${i.file}\`: ${i.message}`));
section("Icon chưa có tag (data/tags.json)", noTags.map((n) => `\`${n}\``));
mkdirSync(path.join(ROOT, "reports"), { recursive: true });
writeFileSync(path.join(ROOT, "reports/icons-report.md"), lines.join("\n"));

console.log(
  `icons: ${sorted.length} icon, ${categories.length} danh mục, ${errors.length} lỗi, ${warnings.length} cảnh báo` +
    ` (xem reports/icons-report.md)`,
);
if (redirectErrors.length) {
  console.error(`Chuyển hướng icon cũ sai (data/renamed.json, vercel.json):\n- ${redirectErrors.join("\n- ")}`);
  process.exit(1);
}
