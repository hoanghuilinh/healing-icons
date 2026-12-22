import { ImageResponse } from "next/og";
import { compressedPng } from "@/lib/og-png";
import { readFileSync } from "node:fs";
import path from "node:path";
import dataFiles from "@/generated/data-files.json";
import { getAllIcons, getIcon, type IconFull } from "@/lib/icons.server";
import { TOTAL_ICONS } from "@/lib/site";
import sharp from "sharp";
import { TOTAL_25D } from "@/lib/icons-25d";
import { TOTAL_3D } from "@/lib/icons-3d";
import { MIXED_COLORS, ICON_COLORS, buildSvg } from "@/lib/svg-tools";

// Ảnh xem trước khi chia sẻ trang chủ (/og/site/home.png) trang danh mục (/og/site/<slug>.png) , bộ 2.5D (/og/site/2-5d.png) và 3D (/og/site/3d.png):
// tiêu đề bên trái, lưới 8 icon nhiều màu bên phải. Sinh lúc build.
export const dynamic = "force-static";
export const dynamicParams = false;

const SET_25D = ["rocket", "camera", "backpack", "orange-turntable", "box", "shield-check", "house", "headphones"];
const SET_3D = ["heart", "rocket", "camera", "gift-box", "whale", "padlock", "burger", "alarm-clock"];
const HOME = ["heart", "star", "bell", "camera", "folder", "calendar", "gear", "gift"];
const categories = dataFiles.categories.filter((c) => c.slug !== "no-category");

export function generateStaticParams() {
  return [{ file: "home.png" }, { file: "2-5d.png" }, { file: "3d.png" }, ...categories.map((c) => ({ file: `${c.slug}.png` }))];
}

const logo = `data:image/png;base64,${readFileSync(path.join(process.cwd(), "public/logo.png")).toString("base64")}`;
const uri = (svg: string) => `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`;
const hex = (id: string) => ICON_COLORS.find((c) => c.id === id)?.value ?? "#0A0A0A";
const bodyOf = (i: IconFull) => i.b["outline-duo"] ?? i.b.outline ?? Object.values(i.b)[0]!;

export async function GET(_req: Request, { params }: { params: Promise<{ file: string }> }) {
  const slug = (await params).file.replace(/\.png$/, "");
  const cat = categories.find((c) => c.slug === slug);
  const is25d = slug === "2-5d";
  const is3d = slug === "3d";
  const icons = cat
    ? getAllIcons().filter((i) => i.c === slug).slice(0, 8)
    : HOME.map((n) => getIcon(n)).filter((i): i is IconFull => i !== null);
  // Trình dựng ảnh OG không đọc được WebP nên đổi sang PNG. Hàng trên Clay, hàng dưới Armor.
  const tiles = is3d
    ? await Promise.all(
        SET_3D.map(async (n, k) => {
          const png = await sharp(path.join(process.cwd(), `public/img-3d/${k < 4 ? "clay" : "armor"}/${n}.webp`)).resize(192).png().toBuffer();
          return { key: n, src: `data:image/png;base64,${png.toString("base64")}`, size: 96 };
        }),
      )
    : is25d
    ? SET_25D.map((n) => ({ key: n, src: uri(readFileSync(path.join(process.cwd(), `public/svg-2-5d/${n}.svg`), "utf8")), size: 80 }))
    : icons.map((i, k) => ({ key: i.n, src: uri(buildSvg(bodyOf(i), { size: 56, color: hex(MIXED_COLORS[k % MIXED_COLORS.length]) })), size: 56 }));
  const title = is3d ? "3D icons you can rotate" : is25d ? "2.5D icons in full color" : cat ? `${cat.label} icons` : "Calm icons for every interface";
  const sub = is3d
    ? `${TOTAL_3D} icons · 2 styles · PNG and WebP`
    : is25d
    ? `${TOTAL_25D} icons · SVG and PNG · MIT licensed`
    : cat
    ? `${cat.count} icons · 4 styles · Free and open source`
    : `${TOTAL_ICONS.toLocaleString("en-US")} icons · 4 styles · MIT licensed`;

  return compressedPng(new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", gap: 48, background: "#FFFFFF", padding: 64, fontSize: 32, color: "#0A0A0A" }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", flex: 1 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16, fontWeight: 600 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={logo} width={48} height={48} alt="" />
            Healing Icons
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div style={{ fontSize: 64, fontWeight: 600, letterSpacing: -2, lineHeight: 1.05 }}>{title}</div>
            <div style={{ color: "#737373", fontSize: 28 }}>{sub}</div>
          </div>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 16, width: 496, alignContent: "center" }}>
          {tiles.map((t) => (
            <div key={t.key} style={{ display: "flex", alignItems: "center", justifyContent: "center", width: 112, height: 112, borderRadius: 28, background: "#F5F5F5" }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={t.src} width={t.size} height={t.size} alt="" />
            </div>
          ))}
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  ));
}
