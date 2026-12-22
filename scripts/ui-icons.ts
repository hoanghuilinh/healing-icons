// Icon dùng trong giao diện website, lấy từ chính bộ Healing Icons.
// Thêm icon: khai báo ở đây rồi chạy `npm run icons`, dùng <UiIcon name="..." />.

import type { StyleId } from "../src/lib/icon-types.ts";

const o = (name: string) => ({ name, style: "outline" as StyleId });
const f = (name: string) => ({ name, style: "fill" as StyleId });

export const UI_ICONS: Record<string, { name: string; style: StyleId }> = {
  search: o("magnifier"),
  close: o("xmark"),
  copy: o("copy"),
  download: o("download"),
  check: o("check"),
  sun: o("sun"),
  moon: o("moon"),
  "chevron-right": o("chevron-right"),
  "chevron-left": o("chevron-left"),
  "chevron-down": o("chevron-down"),
  menu: o("menu"),
  grid: o("grid-2"),
  link: o("link"),
  "external-link": o("external-link"),
  info: o("circle-info"),
  warning: o("triangle-warning"),
  success: o("circle-check"),
  "success-fill": f("circle-check"),
  loader: o("loader"),
  plus: o("plus"),
  sparkle: o("sparkle"),
  "sparkle-fill": f("sparkle"),
  palette: o("palette"),
  layers: o("layers"),
  "arrow-right": o("arrow-right"),
  "arrow-up": o("arrow-up"),
  docs: o("file-content"),
  image: o("image"),
  code: o("code"),
  "eye-dropper": o("eye-dropper"),
  shapes: o("shapes"),
  rotate: o("rotate-obj-clockwise"),
  reset: o("arrow-rotate-anticlockwise"),
  keyboard: o("keyboard"),
  pause: o("media-pause"),
  play: o("media-play"),
  motion: o("animation-fast"),
  "motion-fill": f("animation-fast"),
  error: o("circle-xmark"),
};
