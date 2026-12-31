// So gói build từ repo với bản mới nhất trên npm (theo @healing-icons/react, 3 gói sinh từ cùng dữ liệu):
// icon / style mới, icon vẽ lại hoặc đổi chuyển động (file khác), icon bị xoá. Cần chạy trước:
// npm run icons && npm run packages:build -- react.
// Chạy: npm run packages:drift            in kết quả (CI ghi vào PR, workflow Packages drift)
//       npm run packages:drift -- --apply nâng bản vá cả 3 gói, ghi Changelog README + data/changelog.json,
//                                         data/package-since.json (workflow Packages auto, sau khi merge)
import { execFileSync } from "node:child_process";
import { appendFileSync, existsSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");
const STYLES = ["outline", "outline-duo", "fill", "fill-duo"];
const KINDS = ["react", "vue", "svelte"];
const apply = process.argv.includes("--apply");
const run = (cmd: string, a: string[], cwd = ROOT) => execFileSync(cmd, a, { cwd, stdio: ["ignore", "pipe", "pipe"], encoding: "utf8" }).trim();
const readJson = <T>(f: string): T => JSON.parse(readFileSync(path.join(ROOT, f), "utf8")) as T;

const renamed = readJson<Record<string, string>>("data/renamed.json");
const localDist = path.join(ROOT, "packages/react/dist");
if (!existsSync(localDist)) {
  console.error("Chưa có packages/react/dist: chạy npm run icons && npm run packages:build -- react trước.");
  process.exit(1);
}

// Bản mới nhất trên npm: tải tarball, giải nén vào thư mục tạm.
const published = run("npm", ["view", "@healing-icons/react", "version"]);
const tmp = mkdtempSync(path.join(tmpdir(), "hi-drift-"));
const tgz = run("npm", ["pack", `@healing-icons/react@${published}`, "--pack-destination", tmp, "--silent"]).split("\n").pop()!;
run("tar", ["-xzf", path.join(tmp, tgz), "-C", tmp]);
const npmDist = path.join(tmp, "package/dist");

// Mỗi icon x style là một file dist/<style>/<tên>.js; tên cũ trong renamed.json là alias, không tính.
const files = (dist: string) => {
  const out = new Map<string, string>();
  for (const style of STYLES) {
    const dir = path.join(dist, style);
    if (!existsSync(dir)) continue;
    for (const f of readdirSync(dir)) {
      if (!f.endsWith(".js") || f === "index.js") continue;
      const name = f.slice(0, -3);
      const js = readFileSync(path.join(dir, f), "utf8");
      if (renamed[name] && js.length < 200) continue; // alias một dòng; file đủ hình là icon thật ở bản trước khi đổi tên
      out.set(`${name}/${style}`, js);
    }
  }
  return out;
};
const local = files(localDist);
const remote = files(npmDist);
rmSync(tmp, { recursive: true, force: true });

const added = [...local.keys()].filter((k) => !remote.has(k)).sort();
const changed = [...local.keys()].filter((k) => remote.has(k) && remote.get(k) !== local.get(k)).sort();
const removed = [...remote.keys()].filter((k) => !local.has(k)).sort();

const nameOf = (k: string) => k.split("/")[0];
const styleLabel: Record<string, string> = { outline: "Outline", "outline-duo": "Outline Duo", fill: "Fill", "fill-duo": "Fill Duo" };
const remoteNames = new Set([...remote.keys()].map(nameOf));
const localNames = new Set([...local.keys()].map(nameOf));
const newIcons = [...new Set(added.map(nameOf))].filter((n) => !remoteNames.has(n) && ![...remoteNames].some((o) => renamed[o] === n));
const newStyles = added.filter((k) => remoteNames.has(nameOf(k)));
const changedIcons = [...new Set(changed.map(nameOf))];
const goneIcons = [...new Set(removed.map(nameOf))].filter((n) => !localNames.has(n));
const goneStyles = removed.filter((k) => localNames.has(nameOf(k)));

const comp = (n: string) => (/^\d/.test(n) ? "Icon" : "") + n.split("-").map((w) => w[0].toUpperCase() + w.slice(1)).join("") + (/^\d/.test(n) ? "" : "Icon");
const list = (names: string[], max = 12) => names.slice(0, max).map((n) => `\`${comp(n)}\``).join(", ") + (names.length > max ? ` and ${names.length - max} more` : "");
const styled = (keys: string[], max = 12) => keys.slice(0, max).map((k) => `\`${comp(nameOf(k))}\` (${styleLabel[k.split("/")[1]]})`).join(", ") + (keys.length > max ? ` and ${keys.length - max} more` : "");
const lines: string[] = [];
if (newIcons.length) lines.push(`- New icons: ${list(newIcons)}.`);
if (newStyles.length) lines.push(`- New styles: ${styled(newStyles)}.`);
if (changedIcons.length) lines.push(`- Redrawn or new motion: ${list(changedIcons)}.`);
if (goneIcons.length) {
  const aliased = goneIcons.filter((n) => renamed[n]);
  const plain = goneIcons.filter((n) => !renamed[n]);
  if (aliased.length) lines.push(`- Renamed (the old names still work, deprecated): ${aliased.map((n) => `\`${comp(n)}\` is now \`${comp(renamed[n])}\``).join(", ")}.`);
  if (plain.length) lines.push(`- Removed: ${list(plain)}.`);
}
if (goneStyles.length) lines.push(`- Removed styles: ${styled(goneStyles)}.`);
// Gỡ export không có alias làm hỏng code đang import nó: nhắc thêm vào data/renamed.json nếu có icon thay thế.
const breaking = [...goneIcons.filter((n) => !renamed[n]), ...goneStyles.map(nameOf)];

// Bản vá kế tiếp, tính từ bản trên npm (không lùi nếu repo đã đi trước).
const repoV = readJson<{ version: string }>("packages/react/package.json").version;
const bump = (v: string) => v.split(".").map(Number).map((x, i) => (i === 2 ? x + 1 : x)).join(".");
const cmp = (a: string, b: string) => a.split(".").map(Number).reduce((r, x, i) => r || x - Number(b.split(".")[i]), 0);
const next = cmp(repoV, published) > 0 ? repoV : bump(published);
const summary = lines.length
  ? `Gói trên npm (${published}) khác repo: ${added.length} file mới, ${changed.length} file đổi, ${removed.length} file bị xoá. Sau khi merge vào main, workflow Packages auto tự phát hành bản ${next} (React, Vue, Svelte) với Changelog:\n\n${lines.join("\n")}`
  : `Gói trên npm (${published}) khớp với repo.`;
// PR chưa nâng bản: sau merge workflow phải commit thêm lên main, website deploy hai lần (Vercel Hobby giới hạn lượt, 22/12/2026).
const hint = lines.length && !apply && cmp(repoV, published) <= 0 ? "\n\nPR chưa nâng bản: chạy `npm run packages:prepare` rồi commit vào PR để website chỉ deploy một lần. Không chạy cũng được, workflow tự nâng sau khi merge." : "";
const warn = breaking.length ? `\n\nLưu ý: ${[...new Set(breaking)].join(", ")} bị gỡ khỏi gói, code đang import sẽ lỗi. Nếu có icon thay thế, ghi vào data/renamed.json để giữ tên cũ.` : "";
console.log(summary + warn + hint);
if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, `## Packages drift\n\n${summary}${warn}\n`);
if (process.env.GITHUB_ACTIONS) console.log(`::notice title=Packages drift::${(summary + warn).replace(/\n+/g, " ")}`);
if (process.env.GITHUB_ACTIONS && breaking.length) console.log(`::warning title=Packages drift::${warn.trim()}`);
if (process.env.GITHUB_OUTPUT) appendFileSync(process.env.GITHUB_OUTPUT, `drift=${lines.length ? "true" : "false"}\n`);

if (apply && lines.length) {
  for (const k of KINDS) {
    const pj = path.join(ROOT, "packages", k, "package.json");
    writeFileSync(pj, readFileSync(pj, "utf8").replace(/"version": "[^"]+"/, `"version": "${next}"`));
    const rd = path.join(ROOT, "packages", k, "README.md");
    const text = readFileSync(rd, "utf8");
    if (!new RegExp(`^### ${next.replace(/\./g, "\\.")}$`, "m").test(text))
      writeFileSync(rd, text.replace(/## Changelog\n\n/, `## Changelog\n\n### ${next}\n\n${lines.join("\n")}\n\n`));
  }
  // Icon / style có từ bản nào (sau 1.0.0): tab npm trên web ghi "cần bản X trở lên".
  const since = readJson<Record<string, string>>("data/package-since.json");
  for (const k of added) since[k] = next;
  for (const k of removed) delete since[k];
  writeFileSync(path.join(ROOT, "data/package-since.json"), JSON.stringify(Object.fromEntries(Object.entries(since).sort()), null, 2) + "\n");
  // Changelog trên web.
  const log = readJson<Record<string, unknown>[]>("data/changelog.json");
  const npmLinks = KINDS.map((k) => ({ label: `${k[0].toUpperCase()}${k.slice(1)} on npm`, href: `https://www.npmjs.com/package/@healing-icons/${k}` }));
  const plain = lines.map((l) => l.replace(/^- /, "").replace(/`/g, "")).join(" ");
  // Release lỗi thì lần merge sau chạy lại với cùng bản: không thêm mục trùng (16/12/2026 từng ghi 1.0.6 hai lần).
  const entry = { date: new Date().toISOString().slice(0, 10), title: `npm packages ${next}`, summary: plain, added: [], redrawn: [], removed: [], links: npmLinks };
  // Nhiều bản trong cùng một ngày gộp thành một mục "npm packages A to B" (22/12/2026), icon đổi chỉ ghi số lượng cho gọn.
  const at = log.findIndex((e) => e.title === entry.title);
  const top = log.find((e) => /^npm packages \d/.test(String(e.title)));
  if (log.some((e) => e.title !== entry.title && String(e.title).includes(entry.title))) console.log("Changelog web đã có bản này (mục viết tay).");
  else if (at >= 0) log[at] = { ...entry, date: log[at].date }; // giữ ngày cũ: PR đã ghi sẵn thì sau merge không sinh thêm commit
  else if (top && String(top.title).endsWith(` to ${next}`)) console.log("Changelog web đã có bản này.");
  else if (top && top.date === entry.date) {
    const short = lines
      .map((l) => (l.startsWith("- Redrawn or new motion") ? `${changedIcons.length} ${changedIcons.length === 1 ? "icon" : "icons"} redrawn or with new motion.` : l.replace(/^- /, "").replace(/`/g, "")))
      .join(" ");
    top.title = `${String(top.title).replace(/ to .*$/, "")} to ${next}`;
    top.summary = `${top.summary} ${next}: ${short}`;
  } else log.unshift(entry);
  writeFileSync(path.join(ROOT, "data/changelog.json"), JSON.stringify(log, null, 2) + "\n");
  console.log(`\nĐã nâng 3 gói lên ${next}, ghi Changelog (README, data/changelog.json) và data/package-since.json.`);
  if (process.env.GITHUB_OUTPUT) appendFileSync(process.env.GITHUB_OUTPUT, `version=${next}\n`);
}
