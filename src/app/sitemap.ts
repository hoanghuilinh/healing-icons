import type { MetadataRoute } from "next";
import dataFiles from "@/generated/data-files.json";
import { getAllIcons } from "@/lib/icons.server";
import { ICONS_25D } from "@/lib/icons-25d";
import { ICONS_3D } from "@/lib/icons-3d";

// /sitemap.xml: mọi trang để Google tìm thấy (trang chủ, docs, danh mục, từng icon). Sinh lúc build.
export const dynamic = "force-static";

const BASE = "https://healing-icons.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${BASE}/`, priority: 1 },
    { url: `${BASE}/icons/`, priority: 0.9 },
    { url: `${BASE}/2-5d/`, priority: 0.9 },
    { url: `${BASE}/3d/`, priority: 0.9 },
    { url: `${BASE}/docs/`, priority: 0.6 },
    { url: `${BASE}/docs/vi/`, priority: 0.5 },
    { url: `${BASE}/changelog/`, priority: 0.5 },
    { url: `${BASE}/skill/`, priority: 0.6 },
    { url: `${BASE}/motion/`, priority: 0.6 },
    ...dataFiles.categories
      .filter((c) => c.slug !== "no-category")
      .map((c) => ({ url: `${BASE}/icons/category/${c.slug}/`, priority: 0.7 })),
    ...getAllIcons().map((i) => ({ url: `${BASE}/icons/${i.n}/`, priority: 0.5 })),
    ...ICONS_25D.map((i) => ({ url: `${BASE}/2-5d/${i.n}/`, priority: 0.5 })),
    ...ICONS_3D.map((i) => ({ url: `${BASE}/3d/${i.n}/`, priority: 0.5 })),
  ];
}
