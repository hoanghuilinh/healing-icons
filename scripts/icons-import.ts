// Nhập bộ icon mới từ thư mục hoặc file zip (xuất từ Figma) vào icons/.
// Nguồn mới là nguồn DUY NHẤT (mirror): icon không có trong nguồn sẽ bị xoá khỏi icons/.
//
// Chạy thử (mặc định, không ghi gì vào icons/):
//   npm run icons:import -- <thư mục hoặc file .zip>
// Ghi thật sau khi đã xem báo cáo:
//   npm run icons:import -- <thư mục hoặc file .zip> --apply
//
// Khung 18 x 18 (cách Linh vẽ trong Figma) tự nhân 4/3 thành 24 x 24, nét 1,5 thành 2 (31/12/2026); khung 24 giữ nguyên.
// So sánh SVG SAU khi chuẩn hoá (cùng cách với build) nên khác biệt do Figma xuất
// (id, kích thước, khoảng trắng) không bị tính là "vẽ lại".
// Báo cáo: reports/import-report.md (commit cùng thay đổi) và reports/import-preview.html
// (xem trước icon cũ / mới, không commit).

import { mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { unzipSync } from "fflate";
import { FRAME, STYLES, STYLE_LABELS as STYLE_LABEL, VIEW_BOX, type StyleId } from "../src/lib/icon-types.ts";
import { bodyHash, normalizeSvg } from "./lib/svg-normalize.ts";
import { toFrame } from "./lib/svg-scale.ts";
import { suggestWord, unknownWords } from "./lib/spelling.ts";
import { GAP_LABEL, GAP_LIMIT, styleGaps, type Gaps } from "./lib/style-gaps.ts";
import { measureBounds, overflow, OVER, shifted, type Box } from "./lib/svg-bounds.ts";

const ROOT = path.resolve(import.meta.dirname, "..");
const ICONS_DIR = path.join(ROOT, "icons");
const args = process.argv.slice(2);
const apply = args.includes("--apply");
const input = args.find((a) => !a.startsWith("--"));
if (!input) {
  console.error("Cách dùng: npm run icons:import -- <thư mục hoặc file .zip> [--apply]");
  process.exit(1);
}

/** "AR & VR" -> "ar-vr", "Outline Duo" -> "outline-duo", "Arrow Right 2" -> "arrow-right-2" */
const slug = (s: string) =>
  s
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/&/g, " ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

const STYLE_ALIASES: Record<string, StyleId> = {
  outline: "outline",
  "outline-duo": "outline-duo",
  "outline-duotone": "outline-duo",
  fill: "fill",
  solid: "fill",
  "fill-duo": "fill-duo",
  "fill-duotone": "fill-duo",
  "glyph-duo": "fill-duo",
};

// ---- Đọc nguồn (thư mục hoặc zip) ----
let sourceDir = path.resolve(input);
let tempDir: string | null = null;
if (statSync(sourceDir).isFile() && sourceDir.toLowerCase().endsWith(".zip")) {
  tempDir = mkdtempSync(path.join(os.tmpdir(), "hi-import-"));
  const files = unzipSync(readFileSync(sourceDir));
  for (const [name, data] of Object.entries(files)) {
    if (name.endsWith("/") || name.startsWith("__MACOSX/")) continue;
    const target = path.resolve(tempDir, name);
    if (!target.startsWith(tempDir + path.sep)) continue; // chặn đường dẫn thoát khỏi thư mục tạm
    mkdirSync(path.dirname(target), { recursive: true });
    writeFileSync(target, data);
  }
  sourceDir = tempDir;
}

const dirs = (d: string) => readdirSync(d).filter((x) => !x.startsWith(".") && statSync(path.join(d, x)).isDirectory());

/** Tìm thư mục chứa các thư mục style (zip thường có thêm một lớp thư mục ngoài cùng). */
function findStyleRoot(dir: string, depth = 0): string | null {
  if (dirs(dir).some((d) => STYLE_ALIASES[slug(d)])) return dir;
  if (depth >= 3) return null;
  for (const d of dirs(dir)) {
    const found = findStyleRoot(path.join(dir, d), depth + 1);
    if (found) return found;
  }
  return null;
}

const styleRoot = findStyleRoot(sourceDir);
if (!styleRoot) {
  console.error(`Không tìm thấy thư mục style (${Object.keys(STYLE_ALIASES).join(", ")}) trong ${input}`);
  process.exit(1);
}

// Quy ước lớp mờ (lớp phụ Duo) của bộ hiện tại: Outline Duo 0.3, Fill Duo 0.4 (một số icon 0.2); Outline, Fill không có.
const DUO_OPACITY: Record<StyleId, string[]> = { outline: [], "outline-duo": ["0.3"], fill: [], "fill-duo": ["0.4", "0.2"] };
function duoProblems(raw: string, style: StyleId): string[] {
  const out = new Set<string>();
  for (const tag of raw.match(/<(path|rect|circle|ellipse|polygon|polyline|line|g)\b[^>]*>/g) ?? []) {
    const m = tag.match(/\bfill-opacity="([^"]*)"/) ?? tag.match(/fill-opacity\s*:\s*([\d.]+)/);
    if (!m) continue;
    const v = String(Number(m[1]));
    const allowed = DUO_OPACITY[style];
    if (!allowed.length) out.add(`Có lớp mờ (fill-opacity ${v}) ở style không phải Duo`);
    else if (!allowed.includes(v)) out.add(`Lớp mờ fill-opacity ${v} (${style} dùng ${allowed.join(" hoặc ")})`);
    if (!/data-color="color-2"/.test(tag)) out.add(`Lớp mờ thiếu data-color="color-2", website không đổi được màu lớp phụ`);
  }
  return [...out];
}

// Icon Linh cố ý để trống trong Figma (data/figma-empty.json): luôn giữ bản trong repo, không đọc file trong nguồn.
const emptyInFigma = new Set(JSON.parse(readFileSync(path.join(ROOT, "data/figma-empty.json"), "utf8")) as string[]);

type Item = { style: StyleId; category: string; name: string; raw: string; body: string; from: string };
const notes: string[] = [];
const problems: string[] = [];
let rescaled = 0;
const incoming = new Map<string, Item>(); // khoá: style/name

for (const styleFolder of dirs(styleRoot)) {
  const style = STYLE_ALIASES[slug(styleFolder)];
  if (!style) {
    notes.push(`Bỏ qua thư mục không phải style: \`${styleFolder}\``);
    continue;
  }
  if (slug(styleFolder) !== style) notes.push(`Thư mục \`${styleFolder}\` được hiểu là style \`${style}\``);
  const walk = (dir: string, category: string | null) => {
    for (const entry of readdirSync(dir)) {
      if (entry.startsWith(".")) continue;
      const full = path.join(dir, entry);
      const relFrom = path.relative(styleRoot, full).split(path.sep).join("/");
      if (statSync(full).isDirectory()) {
        if (category) notes.push(`Thư mục con lồng nhau, gộp vào danh mục \`${category}\`: \`${relFrom}\``);
        walk(full, category ?? slug(entry));
        continue;
      }
      if (!entry.toLowerCase().endsWith(".svg")) {
        notes.push(`Bỏ qua file không phải SVG: \`${relFrom}\``);
        continue;
      }
      const cat = category ?? "no-category";
      if (!category) problems.push(`Icon nằm ngoài thư mục danh mục, xếp vào \`no-category\`: \`${relFrom}\``);
      const name = slug(entry.slice(0, -4));
      if (!name) {
        problems.push(`Tên file không hợp lệ: \`${relFrom}\``);
        continue;
      }
      if (emptyInFigma.has(name)) continue;
      if (name !== entry.slice(0, -4)) notes.push(`Đổi tên theo kebab-case: \`${relFrom}\` thành \`${name}\``);
      const key = `${style}/${name}`;
      if (incoming.has(key)) {
        problems.push(`Trùng tên \`${name}\` trong style ${style}: \`${incoming.get(key)!.from}\` và \`${relFrom}\` (giữ file đầu)`);
        continue;
      }
      try {
        const { svg: raw, from } = toFrame(readFileSync(full, "utf8"));
        if (from && from !== FRAME) rescaled++;
        const n = normalizeSvg(raw, name);
        if (n.viewBox !== VIEW_BOX) problems.push(`viewBox \`${n.viewBox ?? "(không có)"}\` (cần 0 0 18 18 hoặc ${VIEW_BOX}): \`${relFrom}\``);
        for (const p of n.problems) problems.push(`${p}: \`${relFrom}\``);
        if (n.colors.length) problems.push(`Có màu khác đen (${n.colors.join(", ")}), website không đổi được màu: \`${relFrom}\``);
        for (const p of duoProblems(raw, style)) problems.push(`${p}: \`${relFrom}\``);
        incoming.set(key, { style, category: cat, name, raw, body: n.body, from: relFrom });
      } catch (err) {
        problems.push(`Không đọc được SVG \`${relFrom}\`: ${(err as Error).message}`);
      }
    }
  };
  walk(path.join(styleRoot, styleFolder), null);
}

// ---- Icon đã đổi tên trong repo (data/renamed.json) mà Figma còn tên cũ: nhập vào tên mới ----
const renamedIcons = JSON.parse(readFileSync(path.join(ROOT, "data/renamed.json"), "utf8")) as Record<string, string>;
const oldNamesInSource: string[] = [];
for (const [key, item] of [...incoming]) {
  const to = renamedIcons[item.name];
  if (!to) continue;
  incoming.delete(key);
  const target = `${item.style}/${to}`;
  if (incoming.has(target)) oldNamesInSource.push(`\`${item.from}\`: bỏ qua, nguồn đã có \`${to}\``);
  else {
    incoming.set(target, { ...item, name: to, body: normalizeSvg(item.raw, to).body });
    oldNamesInSource.push(`\`${item.from}\`: nhập thành \`${to}\` (đổi tên component trong Figma cho khớp)`);
  }
}

// Danh mục đã sửa trong repo (data/category-fix.json) mà Figma còn để chỗ cũ: giữ danh mục của repo.
const categoryFix = JSON.parse(readFileSync(path.join(ROOT, "data/category-fix.json"), "utf8")) as Record<string, string>;
const keptCategory = new Set<string>();
for (const item of incoming.values()) {
  const to = categoryFix[item.name];
  if (!to || item.category === to) continue;
  keptCategory.add(`\`${item.name}\`: giữ ở \`${to}\`, Figma đang để ở \`${item.category}\``);
  item.category = to;
}

// ---- Đọc icons/ hiện tại ----
type Current = { style: StyleId; category: string; name: string; file: string; body: string };
const current = new Map<string, Current>();
for (const style of STYLES) {
  const sdir = path.join(ICONS_DIR, style);
  let cats: string[] = [];
  try {
    cats = dirs(sdir);
  } catch {
    continue;
  }
  for (const category of cats) {
    for (const f of readdirSync(path.join(sdir, category))) {
      if (!f.endsWith(".svg")) continue;
      const name = f.slice(0, -4);
      const file = path.join(sdir, category, f);
      let body = "";
      try {
        body = normalizeSvg(readFileSync(file, "utf8"), name).body;
      } catch {
        /* file cũ hỏng: coi như khác */
      }
      current.set(`${style}/${name}`, { style, category, name, file, body });
    }
  }
}

const keptEmpty = new Set<string>();
for (const [key, old] of current) {
  if (!emptyInFigma.has(old.name)) continue;
  incoming.set(key, { style: old.style, category: old.category, name: old.name, raw: readFileSync(old.file, "utf8"), body: old.body, from: path.relative(ROOT, old.file) });
  keptEmpty.add(`\`${old.name}\``);
}

// ---- Icon đã sửa trong repo nhưng Figma chưa sửa theo (data/figma-pending.json) ----
// Figma còn hình cũ (hoặc chưa có icon) thì giữ bản trong repo; hình khác cả hai là bản vẽ mới, vẫn nhập nhưng báo.
const PENDING_FILE = path.join(ROOT, "data/figma-pending.json");
const pending = JSON.parse(readFileSync(PENDING_FILE, "utf8")) as Record<string, string | null>;
const keptRepo: string[] = [];
const pendingNew: string[] = [];
const pendingDone: string[] = [];
for (const [key, oldHash] of Object.entries(pending)) {
  const old = current.get(key);
  const item = incoming.get(key);
  if (!old) pendingDone.push(key);
  else if (item?.body === old.body) pendingDone.push(key);
  else if (item ? bodyHash(item.body) === oldHash : oldHash === null) {
    const file = path.relative(ROOT, old.file);
    incoming.set(key, { style: old.style, category: item?.category ?? old.category, name: old.name, raw: readFileSync(old.file, "utf8"), body: old.body, from: item?.from ?? file });
    keptRepo.push(`\`${key}\`: Figma ${item ? "vẫn là hình cũ" : "chưa có icon này"}, giữ bản trong repo (\`${file}\`, chép sang Figma)`);
  } else pendingNew.push(`\`${key}\`: ${item ? "hình trong Figma khác cả bản cũ lẫn bản sửa trong repo, sẽ thay bản trong repo" : "không còn trong nguồn, sẽ bị xoá"}`);
}

// ---- Hình ra ngoài khung, style bị dịch lệch (đo trong Chromium; máy không có Playwright thì bỏ qua) ----
// Số đo báo theo px ở khung 18 của Figma để Linh sửa ngay được. Lố dưới 0,05 px là sai số đường cong khi xuất, không báo.
const geometry: string[] = [];
const bounds = await measureBounds([...incoming].map(([key, i]) => ({ key, body: i.body })));
if (!bounds) notes.push("Không có Playwright nên chưa đo hình ra ngoài khung (cài: npm i -g playwright)");
else {
  const px = (v: number) => +((v * 18) / FRAME).toFixed(2);
  const fmt = (b: Box) => b.map(px).join(", ");
  for (const [key, item] of incoming) {
    const b = bounds.get(key);
    if (b && overflow(b) > OVER) geometry.push(`Hình ra ngoài khung (${px(overflow(b))} px ở khung 18 của Figma, khung bao ${fmt(b)}): \`${item.from}\``);
  }
  for (const name of new Set([...incoming.values()].map((i) => i.name))) {
    const have = STYLES.filter((s) => bounds.has(`${s}/${name}`));
    for (const s of have) {
      const b = bounds.get(`${s}/${name}`)!;
      const off = have.filter((t) => t !== s).map((t) => [t, shifted(b, bounds.get(`${t}/${name}`)!)] as const).filter(([, d]) => d);
      // Chỉ báo style lệch khỏi số đông (dời chỗ so với ít nhất 2 style khác, hoặc chỉ có 2 style cùng kích thước).
      if (off.length >= 2 || (off.length === 1 && have.length === 2)) {
        const [dx, dy] = off[0][1]!;
        geometry.push(`\`${name}\` ${STYLE_LABEL[s]} dời chỗ (x ${dx > 0 ? "+" : ""}${px(dx)}, y ${dy > 0 ? "+" : ""}${px(dy)} px ở khung 18 của Figma) so với ${off.map(([t]) => STYLE_LABEL[t]).join(", ")}: cùng hình, kiểm tra vị trí lớp Vector trong Figma`);
      }
    }
  }
}

// ---- So sánh ----
const added: Item[] = [];
const changed: { item: Item; old: Current }[] = [];
const moved: { item: Item; old: Current }[] = [];
let unchanged = 0;
for (const [key, item] of incoming) {
  const old = current.get(key);
  if (!old) added.push(item);
  else {
    if (old.body !== item.body) changed.push({ item, old });
    else unchanged++;
    if (old.category !== item.category) moved.push({ item, old });
  }
}
const removed = [...current.entries()].filter(([k]) => !incoming.has(k)).map(([, v]) => v);

// ---- Style vẽ khác hẳn các style kia (hình nhầm tên, thiếu bộ phận): chỉ so icon mới hoặc vẽ lại ----
const styleIssues: string[] = [];
const touched = [...new Set([...added, ...changed.map((c) => c.item)].map((i) => i.name))].sort();
for (let i = 0; i < touched.length; i += 32) {
  const part = touched.slice(i, i + 32);
  const gaps = await Promise.all(part.map((n) => styleGaps(Object.fromEntries(STYLES.flatMap((s) => (incoming.has(`${s}/${n}`) ? [[s, incoming.get(`${s}/${n}`)!.body]] : []))))));
  gaps.forEach((g, j) => {
    const bad = (Object.keys(GAP_LABEL) as (keyof Gaps)[]).filter((k) => g[k] > GAP_LIMIT);
    if (bad.length) styleIssues.push(`\`${part[j]}\`: ${bad.map((k) => `${GAP_LABEL[k]} (${g[k]})`).join(", ")}`);
  });
}

const namesIn = (m: Map<string, { name: string }>) => new Set([...m.values()].map((v) => v.name));
const newNames = namesIn(incoming);
const oldNames = namesIn(current);
const brandNew = [...newNames].filter((n) => !oldNames.has(n)).sort();
const gone = [...oldNames].filter((n) => !newNames.has(n)).sort();

// Nghi đổi tên: icon bị mất có hình giống hệt một icon mới (cùng style).
const renames: string[] = [];
for (const name of gone) {
  for (const style of STYLES) {
    const old = current.get(`${style}/${name}`);
    if (!old?.body) continue;
    const twin = added.find((a) => a.style === style && brandNew.includes(a.name) && a.body.replace(new RegExp(a.name, "g"), "") === old.body.replace(new RegExp(name, "g"), ""));
    if (twin) {
      renames.push(`\`${name}\` có thể đã đổi tên thành \`${twin.name}\``);
      break;
    }
  }
}

// Thiếu style: ghi đủ icon nào, đã có style nào (ở danh mục nào), còn thiếu style nào.
const missingRows: string[] = [];
for (const name of [...newNames].sort()) {
  const miss = STYLES.filter((s) => !incoming.has(`${s}/${name}`));
  if (!miss.length) continue;
  const has = STYLES.filter((s) => incoming.has(`${s}/${name}`))
    .map((s) => `${STYLE_LABEL[s]} (\`${incoming.get(`${s}/${name}`)!.from}\`)`)
    .join("<br>");
  missingRows.push(`| \`${name}\` | ${has} | **${miss.map((s) => STYLE_LABEL[s]).join(", ")}** |`);
}

// Cùng một icon nhưng mỗi style nằm một danh mục.
const splitCategory: string[] = [];
for (const name of [...newNames].sort()) {
  const cats = new Set(STYLES.map((s) => incoming.get(`${s}/${name}`)?.category).filter(Boolean));
  if (cats.size > 1) {
    splitCategory.push(`\`${name}\`: ${STYLES.map((s) => `${s} ${incoming.get(`${s}/${name}`)?.category ?? "-"}`).join(", ")}`);
  }
}

const tags = JSON.parse(readFileSync(path.join(ROOT, "data/tags.json"), "utf8")) as Record<string, string[]>;
const noTags = brandNew.filter((n) => !tags[n]?.length);
const spelling = brandNew.flatMap((n) => unknownWords(n).map((w) => {
  const hint = suggestWord(w, [...oldNames].flatMap((o) => o.split("-")));
  return `\`${n}\`: từ lạ "${w}"${hint ? `, có phải "${hint}"?` : ""} (từ đúng thì thêm vào data/spelling-ok.json)`;
}));
const categories = JSON.parse(readFileSync(path.join(ROOT, "data/categories.json"), "utf8")) as Record<string, string>;
const newCategories = [...new Set([...incoming.values()].map((i) => i.category))].filter((c) => !categories[c]).sort();

// Phân phần animation (motion/<tên>.json, partMap): số phần tử SVG của từng style phải khớp,
// nếu không thì partMap gắn nhầm phần, phải sửa motion/ trước khi --apply.
const SHAPE = /<(path|circle|line|rect|polyline|polygon|ellipse)\b/g;
const motionDir = path.join(ROOT, "motion");
const motionIssues: string[] = [];
for (const f of readdirSync(motionDir).filter((x) => x.endsWith(".json"))) {
  const spec = JSON.parse(readFileSync(path.join(motionDir, f), "utf8")) as { icon: string; partMap?: Partial<Record<StyleId, string[]>> };
  for (const [style, parts] of Object.entries(spec.partMap ?? {}) as [StyleId, string[]][]) {
    const item = incoming.get(`${style}/${spec.icon}`);
    if (!item) {
      motionIssues.push(`\`${spec.icon}\` ${STYLE_LABEL[style]}: có phân phần nhưng không còn trong nguồn`);
      continue;
    }
    const count = item.raw.match(SHAPE)?.length ?? 0;
    if (count !== parts.length) {
      motionIssues.push(`\`${spec.icon}\` ${STYLE_LABEL[style]}: ${count} phần tử, \`motion/${f}\` ghi ${parts.length} (vẽ lại đổi số nét, cần phân phần lại)`);
    }
  }
}

// ---- Báo cáo ----
const lines: string[] = [
  "# Báo cáo nhập icon",
  "",
  `Nguồn: \`${path.basename(input)}\`. ${apply ? "**Đã ghi vào icons/.**" : "Chạy thử, chưa ghi gì vào icons/."}`,
  "",
  "| | Số lượng |",
  "|---|---|",
  `| Icon (tên) trong nguồn | ${newNames.size} |`,
  `| File khung 18 tự đổi thành 24 | ${rescaled} |`,
  `| Icon mới hoàn toàn | ${brandNew.length} |`,
  `| Icon bị xoá hoàn toàn | ${gone.length} |`,
  `| File SVG mới (theo style) | ${added.length} |`,
  `| File vẽ lại | ${changed.length} |`,
  `| File giữ nguyên | ${unchanged} |`,
  `| File chuyển danh mục | ${moved.length} |`,
  `| File bị xoá (theo style) | ${removed.length} |`,
  `| Giữ bản sửa trong repo (Figma chưa sửa) | ${keptRepo.length} |`,
  `| Lỗi cần xem | ${problems.length + splitCategory.length} |`,
  `| Hình ra ngoài khung / lệch style | ${geometry.length} |`,
  `| Nghi vẽ khác hẳn giữa các style | ${styleIssues.length} |`,
  `| Phân phần animation lệch | ${motionIssues.length} |`,
  "",
];
const section = (title: string, items: string[], limit = 300) => {
  if (!items.length) return;
  lines.push(`## ${title} (${items.length})`, "", ...items.slice(0, limit).map((x) => `- ${x}`));
  if (items.length > limit) lines.push(`- ... và ${items.length - limit} mục nữa`);
  lines.push("");
};
section("Giữ bản sửa trong repo vì Figma chưa sửa theo", keptRepo);
section("Để trống trong Figma theo ý Linh, giữ bản trong repo (data/figma-empty.json)", [...keptEmpty]);
section("Từng sửa trong repo, nay Figma có hình khác (xem kỹ trước khi --apply)", pendingNew);
section("Tên cũ trong Figma, đã đổi trong repo", oldNamesInSource);
section("Danh mục đã sửa trong repo, Figma chưa sửa theo", [...keptCategory]);
section("Nghi sai chính tả ở tên icon mới (sửa trước khi --apply)", spelling);
section("Lỗi cần xem", problems);
section("Hình ra ngoài khung hoặc lệch giữa các style (sửa trong Figma; animation không được vượt khung)", geometry);
section("Nghi vẽ khác hẳn giữa các style (xem bằng mắt trong import-preview.html: hình nhầm tên, thiếu bộ phận)", styleIssues);
section("Phân phần animation lệch (sửa motion/ trước khi --apply)", motionIssues);
section("Danh mục khác nhau giữa các style (website dùng danh mục của outline)", splitCategory);
section("Nghi đổi tên (hỏi Linh có cần giữ tên cũ không)", renames);
section("Icon bị xoá hoàn toàn", gone.map((n) => `\`${n}\``));
section("Icon mới hoàn toàn", brandNew.map((n) => `\`${n}\``));
section("Icon mới chưa có tag (data/tags.json)", noTags.map((n) => `\`${n}\``));
section("Danh mục mới chưa có tên hiển thị (data/categories.json)", newCategories.map((c) => `\`${c}\``));
if (missingRows.length) {
  lines.push(`## Thiếu style (${missingRows.length} icon)`, "", "| Icon | Đã có (đường dẫn trong nguồn) | Còn thiếu |", "|---|---|---|", ...missingRows, "");
}
section("Vẽ lại", changed.map(({ item }) => `\`${item.style}/${item.name}\``));
section("Chuyển danh mục", moved.map(({ item, old }) => `\`${item.style}/${item.name}\`: ${old.category} thành ${item.category}`));
section("Ghi chú", notes);
mkdirSync(path.join(ROOT, "reports"), { recursive: true });
writeFileSync(path.join(ROOT, "reports/import-report.md"), lines.join("\n"));

// Xem trước HTML: icon vẽ lại (cũ / mới) và icon mới.
const svg = (body: string) => `<svg viewBox="${VIEW_BOX}" width="36" height="36">${body}</svg>`;
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
const card = (label: string, inner: string) => `<figure>${inner}<figcaption>${esc(label)}</figcaption></figure>`;
const html = `<!doctype html><meta charset="utf-8"><title>Xem trước nhập icon</title>
<style>body{font:14px system-ui;margin:24px;color:#171717}h2{margin-top:32px}.g{display:flex;flex-wrap:wrap;gap:12px}
figure{margin:0;width:132px;padding:12px;border:1px solid #e5e5e5;border-radius:12px;text-align:center}
figure .p{display:flex;justify-content:center;gap:12px}figcaption{margin-top:8px;font-size:11px;word-break:break-all;color:#525252}
.old{opacity:.55}</style>
<h1>Xem trước nhập icon</h1><p>${esc(path.basename(input))}: ${changed.length} vẽ lại, ${added.length} file mới, ${removed.length} file bị xoá.</p>
<h2>Vẽ lại (trái: cũ, phải: mới)</h2><div class="g">${changed
  .slice(0, 2000)
  .map(({ item, old }) => card(`${item.style}/${item.name}`, `<div class="p"><span class="old">${svg(old.body)}</span>${svg(item.body)}</div>`))
  .join("")}</div>
<h2>File mới</h2><div class="g">${added
  .slice(0, 2000)
  .map((i) => card(`${i.style}/${i.name}`, svg(i.body)))
  .join("")}</div>
<h2>Bị xoá</h2><div class="g">${removed
  .slice(0, 2000)
  .map((r) => card(`${r.style}/${r.name}`, `<span class="old">${svg(r.body)}</span>`))
  .join("")}</div>`;
writeFileSync(path.join(ROOT, "reports/import-preview.html"), html);

// ---- Ghi thật ----
if (apply) {
  for (const key of [...pendingDone, ...pendingNew.map((x) => x.split("`")[1])]) delete pending[key];
  writeFileSync(PENDING_FILE, JSON.stringify(pending, null, 1) + "\n");
  for (const r of removed) rmSync(r.file);
  for (const { old } of moved) rmSync(old.file, { force: true });
  for (const item of [...added, ...changed.map((c) => c.item), ...moved.map((m) => m.item)]) {
    const target = path.join(ICONS_DIR, item.style, item.category, `${item.name}.svg`);
    mkdirSync(path.dirname(target), { recursive: true });
    writeFileSync(target, item.raw);
  }
  // Ghi ngày thêm icon mới (trang chủ hiện mục "Recently added"); icon bị xoá thì bỏ khỏi danh sách.
  const addedFile = path.join(ROOT, "data/added.json");
  let addedDates: Record<string, string> = {};
  try {
    addedDates = JSON.parse(readFileSync(addedFile, "utf8")) as Record<string, string>;
  } catch {
    /* chưa có file */
  }
  const today = new Date().toISOString().slice(0, 10);
  for (const n of brandNew) addedDates[n] = today;
  for (const n of gone) delete addedDates[n];
  writeFileSync(addedFile, JSON.stringify(Object.fromEntries(Object.entries(addedDates).sort()), null, 2) + "\n");
  // Ghi một mục vào data/changelog.json (trang /changelog). Linh sửa title, summary trước khi commit nếu muốn.
  const changelogFile = path.join(ROOT, "data/changelog.json");
  type Entry = { date: string; title: string; summary: string; added: string[]; redrawn: string[]; removed: string[] };
  let log: Entry[] = [];
  try {
    log = JSON.parse(readFileSync(changelogFile, "utf8")) as Entry[];
  } catch {
    /* chưa có file */
  }
  const redrawn = [...new Set(changed.map((c) => c.item.name))].filter((n) => !brandNew.includes(n)).sort();
  if (brandNew.length || redrawn.length || gone.length) {
    const parts = [
      brandNew.length && `${brandNew.length} new`,
      redrawn.length && `${redrawn.length} redrawn`,
      gone.length && `${gone.length} removed`,
    ].filter(Boolean);
    log.unshift({ date: today, title: "Icon update", summary: `${parts.join(", ")} icons.`, added: brandNew, redrawn, removed: gone });
    writeFileSync(changelogFile, JSON.stringify(log, null, 2) + "\n");
  }
  // Dọn thư mục danh mục rỗng.
  for (const style of STYLES) {
    const sdir = path.join(ICONS_DIR, style);
    try {
      for (const c of dirs(sdir)) if (!readdirSync(path.join(sdir, c)).length) rmSync(path.join(sdir, c), { recursive: true });
    } catch {
      /* style chưa có */
    }
  }
}
if (tempDir) rmSync(tempDir, { recursive: true, force: true });

console.log(
  `import${apply ? " (ĐÃ GHI)" : " (chạy thử)"}: ${newNames.size} icon, mới ${brandNew.length}, xoá ${gone.length}, ` +
    `vẽ lại ${changed.length} file, chuyển danh mục ${moved.length}, lỗi ${problems.length + splitCategory.length}, ` +
    `ngoài khung / lệch ${geometry.length}, nghi khác hình giữa các style ${styleIssues.length}, giữ bản sửa trong repo ${keptRepo.length}. ` +
    `Xem reports/import-report.md và reports/import-preview.html`,
);
