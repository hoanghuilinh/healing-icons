// Chạy sau `next build` (postbuild). Bản xem trước GitHub Pages chỉ được 1 GB và không cho công cụ tìm kiếm lập chỉ mục:
// bỏ ảnh chia sẻ mạng xã hội (out/og), trang không dùng tới. Ở Vercel, CI và máy cá nhân: không làm gì.
import { rmSync } from "node:fs";
import path from "node:path";

if (process.env.GITHUB_WORKFLOW === "Pages preview") {
  rmSync(path.join(import.meta.dirname, "../out/og"), { recursive: true, force: true });
  console.log("pages-trim: bỏ out/og");
}
