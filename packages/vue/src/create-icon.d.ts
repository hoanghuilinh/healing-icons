import type { DefineComponent } from "vue";
import type { KeyframeSpec } from "./motion-core.js";

/** hover: chạy khi rê chuột; click: khi bấm; mount: một lần khi hiện; loop: lặp, nghỉ 1,2 giây giữa hai lượt (loader quay đều, không nghỉ). */
export type IconAnimation = "hover" | "click" | "mount" | "loop" | "none";
export interface IconProps {
  /** Width and height (number or CSS length). Default 24. */
  size?: number | string;
  /** Icon color. Default currentColor. */
  color?: string;
  /** Color of the secondary layer of duo icons. Default: color. */
  secondaryColor?: string;
  /** Stroke width of stroked icons, in viewBox units (24-unit grid, 2 by default). */
  strokeWidth?: number;
  /** Accessible label; without it the icon is aria-hidden. */
  title?: string;
  /** Animation. Default "none". */
  animate?: IconAnimation;
}
export type HealingIcon = DefineComponent<IconProps>;
export declare function createIcon(name: string, body: string, spec: KeyframeSpec, displayName: string): HealingIcon;
