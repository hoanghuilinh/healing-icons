// Vá mã nguồn trước khi build bản xem trước trên GitHub Pages (.github/workflows/pages-preview.yml).
// Trang nằm ở https://hoanghuilinh.github.io/healing-icons/ nên mọi đường dẫn viết từ gốc phải thêm /healing-icons.
// Chỉ chạy trên bản checkout tạm trong workflow, KHÔNG commit kết quả; website chính (Vercel) không bị ảnh hưởng.
// Dùng: node scripts/pages-preview.mjs <thư mục repo> [nhãn]
import { existsSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import path from "node:path";

const BASE = "/healing-icons";
const LIVE = "https://healing-icons.vercel.app";
const root = path.resolve(process.argv[2] ?? ".");
const walk = (dir) =>
  readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(dir, e.name)) : [path.join(dir, e.name)]));

function patch(file, edits) {
  const p = path.join(root, file);
  let s = readFileSync(p, "utf8");
  for (const [from, to] of edits) {
    if (!s.includes(from)) throw new Error(`${file}: không thấy đoạn cần vá: ${from}`);
    s = s.replaceAll(from, to);
  }
  writeFileSync(p, s);
}

patch("next.config.ts", [['output: "export",', `output: "export",\n  basePath: "${BASE}",`]]);
// Không cho công cụ tìm kiếm lập chỉ mục bản xem trước.
patch("src/app/layout.tsx", [["metadataBase:", "robots: { index: false, follow: false },\n  metadataBase:"]]);

// File tĩnh trong public/ (Next chỉ tự thêm basePath cho Link và _next).
const ASSET = /(["'`])\/(?=(?:svg|svg-animated|svg-2-5d|img-3d|lottie|data)\/|(?:logo\.svg|logo\.png|icons\.json|icons-3d\.json|icons-2-5d\.json)["'`]|skill\/[^"'`]+\.(?:zip|md)["'`])/g;
let count = 0;
for (const file of walk(path.join(root, "src"))) {
  if (!/\.tsx?$/.test(file) || file.includes(`${path.sep}og${path.sep}`)) continue;
  const before = readFileSync(file, "utf8");
  const after = before
    // Code mẫu và link chép ra: giữ địa chỉ thật.
    .replace(/https:\/\/healing-icons\.vercel\.app\$\{(\w+Path\([^)]*\))\}/g, `${LIVE}\${$1.slice(${BASE.length})}`)
    .replaceAll("${window.location.origin}/", `\${window.location.origin}${BASE}/`)
    .replace(ASSET, (_, q) => `${q}${BASE}/`);
  if (after !== before) {
    writeFileSync(file, after);
    count++;
  }
}
console.log(`pages-preview: vá ${count} file trong src/`);

// Đường dẫn dữ liệu do `npm run icons` sinh ra: vá ngay sau bước đó.
const pkg = path.join(root, "package.json");
const json = JSON.parse(readFileSync(pkg, "utf8"));
json.scripts.prebuild += ` && node --input-type=module -e "import{readFileSync as r,writeFileSync as w}from'fs';const f='src/generated/data-files.json';w(f,r(f,'utf8').replaceAll('\\"/data/','\\"${BASE}/data/'))"`;
writeFileSync(pkg, JSON.stringify(json, null, 2) + "\n");
if (!existsSync(path.join(root, "scripts/icons-build.ts"))) throw new Error("Không phải repo healing-icons");
