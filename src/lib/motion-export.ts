// Xuất "Animated SVG": SVG tự chạy chuyển động nhờ CSS @keyframes nhúng bên trong, không cần JavaScript.
// Dùng chung lõi với website (motion-core.ts): cùng spec, cùng lấy mẫu và rút gọn khung, nên chạy y hệt.
// Phần tử có cùng chuỗi khung (ví dụ chuyển động cả khối) dùng chung một @keyframes; lớp trễ dùng animation-delay.
// CSS sinh ở motion-css.ts (không cần DOM, build dùng để tạo /svg-animated/); animatedSvg là bản cho trình duyệt.
import { FRAME, VIEW_BOX } from "./icon-types.ts";
import type { KeyframeSpec } from "./motion-core";
import { animationCss, nthSel, ownIds, svgFile, type ExportEl, type Trigger } from "./motion-css";
import { baseOpacity, isColor2, loadKeyframes, movers, strokedShapes } from "./motion-keyframes";
import { specFor } from "./motion-play";
import type { IconStyle } from "./motion-types";

export { artFor } from "./motion-css";
export type { Trigger } from "./motion-css";

/** Spec chuyển động của một icon: keyframe riêng nếu có, không thì preset. */
export async function exportSpecFor(name: string, category: string, style: IconStyle): Promise<KeyframeSpec> {
  await loadKeyframes().catch(() => null);
  return specFor(name, category, style);
}

/**
 * Tạo SVG tự chạy chuyển động (trình duyệt: đo hộp bộ phận bằng getBBox).
 * free: hình tự do (motion/ky-td), để tràn khung; chỉ dùng khi nhúng thẳng, chọn bản bằng artFor.
 * loop: lặp, nghỉ 1,2 giây giữa hai lượt (loader quay đều, không nghỉ); once: một lượt khi tải; hover: khi rê chuột (chỉ khi SVG nhúng trực tiếp).
 */
export function animatedSvg(body: string, spec: KeyframeSpec, opts: { id: string; size?: number; color?: string | null; trigger: Trigger; free?: boolean }) {
  const size = opts.size ?? 24;
  const own = ownIds(body, spec, `hi-${opts.id}`.replace(/[^a-zA-Z0-9_-]/g, "-"), opts.trigger), cls = own.cls;
  const NS = "http://www.w3.org/2000/svg";
  const host = document.createElementNS(NS, "svg");
  host.setAttribute("viewBox", VIEW_BOX);
  host.setAttribute("width", String(FRAME));
  host.setAttribute("height", String(FRAME));
  host.style.cssText = "position:absolute;left:-9999px;top:0;visibility:hidden";
  host.innerHTML = own.body;
  document.body.appendChild(host);
  try {
    const els: ExportEl[] = movers(host).map((el, k) => ({
      sel: el.parentElement === (host as Element) ? nthSel(Array.from(host.children).indexOf(el)) : (el.classList.add(`m${k}`), ` .m${k}`),
      part: el.getAttribute("data-part"),
      color2: isColor2(el),
      bbox: () => el.getBBox(),
      opacity: baseOpacity(el),
      an: el.hasAttribute("data-an"),
      stroked: strokedShapes(el).length > 0,
      dashSelf: () => el.setAttribute("pathLength", "1"),
      dashShapes: () => {
        const shapes = strokedShapes(el);
        shapes.forEach((s) => s.setAttribute("pathLength", "1"));
        return shapes.length;
      },
    }));
    const css = animationCss(els, spec, cls, opts.trigger);
    let inner = host.innerHTML;
    if (opts.color) inner = inner.replaceAll("currentColor", opts.color);
    return svgFile(inner, css, cls, size, opts.free);
  } finally {
    host.remove();
  }
}
