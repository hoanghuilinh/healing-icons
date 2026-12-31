// Component React cho gói @healing-icons/react (scripts/react-build.ts sinh mỗi icon một module gọi createIcon).
// Chuyển động dùng đúng playKeyframes của website (motion-runtime.ts): lò xo tính sẵn, Web Animations API, tôn trọng
// prefers-reduced-motion. Không JSX để tsc biên dịch thẳng ra ESM.
import { createElement, forwardRef, useCallback, useEffect, useMemo, useRef, type CSSProperties, type ForwardRefExoticComponent, type RefAttributes, type SVGProps } from "react";
import type { KeyframeSpec } from "./motion-core.ts";
import { loopKeyframes, playKeyframes } from "./motion-runtime.ts";

/** hover: chạy khi rê chuột; click: khi bấm; mount: một lần khi hiện; loop: lặp, nghỉ 1,2 giây giữa hai lượt (loader quay đều, không nghỉ). */
export type IconAnimation = "hover" | "click" | "mount" | "loop" | "none";

export type IconProps = Omit<SVGProps<SVGSVGElement>, "ref" | "color"> & {
  /** Rộng và cao (số px hoặc độ dài CSS). Mặc định 24. */
  size?: number | string;
  /** Màu icon. Mặc định currentColor (theo màu chữ). */
  color?: string;
  /** Màu lớp phụ của icon Duo. Mặc định theo color. */
  secondaryColor?: string;
  /** Độ dày nét (đơn vị viewBox 24, mặc định 2) của icon có nét. */
  strokeWidth?: number;
  /** Nhãn cho trình đọc màn hình; không có thì icon được ẩn (aria-hidden). */
  title?: string;
  /** Chuyển động. Mặc định "none". */
  animate?: IconAnimation;
};
export type HealingIcon = ForwardRefExoticComponent<IconProps & RefAttributes<SVGSVGElement>>;

export function createIcon(name: string, body: string, spec: KeyframeSpec, displayName: string): HealingIcon {
  const Icon = forwardRef<SVGSVGElement, IconProps>(function Icon(
    { size = 24, color, secondaryColor, strokeWidth, title, animate = "none", style, ...rest },
    ref,
  ) {
    const el = useRef<SVGSVGElement | null>(null);
    const setRef = useCallback(
      (node: SVGSVGElement | null) => {
        el.current = node;
        if (typeof ref === "function") ref(node);
        else if (ref) ref.current = node;
      },
      [ref],
    );
    const html = useMemo(
      () => (strokeWidth === undefined ? body : body.replace(/stroke-width="[^"]*"/g, `stroke-width="${strokeWidth}"`)),
      [strokeWidth],
    );

    useEffect(() => {
      const svg = el.current;
      if (!svg || animate === "none") return;
      const play = () => playKeyframes(svg, spec);
      if (animate === "mount") {
        play();
        return;
      }
      if (animate === "loop") return loopKeyframes(svg, spec);
      const type = animate === "hover" ? "pointerenter" : "click";
      svg.addEventListener(type, play);
      return () => svg.removeEventListener(type, play);
    }, [animate]);

    const css: CSSProperties & Record<string, string | number | undefined> = { ...style };
    if (color) css.color = color;
    if (secondaryColor) css["--hi-c2"] = secondaryColor;
    return createElement("svg", {
      xmlns: "http://www.w3.org/2000/svg",
      width: size,
      height: size,
      viewBox: "0 0 24 24",
      "data-icon": name,
      ...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true }),
      ...rest,
      style: css,
      ref: setRef,
      dangerouslySetInnerHTML: { __html: html },
    });
  });
  Icon.displayName = displayName;
  return Icon;
}
