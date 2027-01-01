// Dữ liệu chuyển động của website (Đợt 2); phần chạy ở motion-runtime.ts (dùng chung với gói React).
// Dữ liệu: motion/keyframes/custom.json (làm tay, từng bộ phận) và auto.json (tự sinh, cả khối), gộp lúc build
// thành /data/motion.<hash>.json, tải lười. Icon không có keyframe dùng preset (presetSpec ở motion-presets.ts).
import dataFiles from "@/generated/data-files.json";
import type { KeyframeSpec } from "./motion-core";

export type { Track, PartSpec, KeyframeSpec } from "./motion-core";
export { baseOpacity, isColor2, movers, strokedShapes, playKeyframes } from "./motion-runtime";

let cache: Record<string, KeyframeSpec> | null = null;
let loading: Promise<Record<string, KeyframeSpec>> | null = null;
export function loadKeyframes() {
  loading ??= fetch((dataFiles as { motion: string }).motion)
    .then((r) => r.json() as Promise<Record<string, KeyframeSpec>>)
    .then((d) => (cache = d));
  return loading;
}
export const keyframesFor = (name: string) => (name === "__fit" ? undefined : cache?.[name]);
/** Hệ số thu biên độ của icon (motion/fit.json), nằm trong cùng file dữ liệu dưới khoá "__fit". */
export const fitFor = (name: string) => (cache?.__fit as unknown as Record<string, number> | undefined)?.[name];
export const keyframesReady = () => cache !== null;

