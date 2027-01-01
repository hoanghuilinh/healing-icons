// Animated SVG không cần trình duyệt (đo hộp bằng svg-node.ts): dùng cho /svg-animated/ (scripts/icons-build.ts) và so-xuat.ts.
import type { KeyframeSpec } from "../../src/lib/motion-core.ts";
import { animationCss, nthSel, ownIds, svgFile, type ExportEl, type Trigger } from "../../src/lib/motion-css.ts";
import { attr, bboxOf, moversOf, parseSvgBody, serialize, setAttr, strokedShapes } from "../../src/lib/svg-node.ts";

export function staticAnimatedSvg(body: string, spec: KeyframeSpec, opts: { cls: string; trigger: Trigger; free?: boolean }) {
  const own = ownIds(body, spec, opts.cls, opts.trigger);
  const kids = parseSvgBody(own.body);
  const els: ExportEl[] = moversOf(kids).map(({ n, i, stroke }, k) => {
    if (i < 0) setAttr(n, "class", `m${k}`);
    return {
      sel: i < 0 ? ` .m${k}` : nthSel(i),
      part: attr(n, "data-part"),
      color2: attr(n, "data-color") === "color-2" || n.children.some((c) => attr(c, "data-color") === "color-2"),
      bbox: () => bboxOf(n),
      an: attr(n, "data-an") !== null,
      opacity: attr(n, "data-an") !== null ? 1 : parseFloat(attr(n, "opacity") ?? "1"),
      stroked: strokedShapes(n, stroke).length > 0,
      dashSelf: () => setAttr(n, "pathLength", "1"),
      dashShapes: () => {
        const shapes = strokedShapes(n, stroke);
        shapes.forEach((x) => setAttr(x, "pathLength", "1"));
        return shapes.length;
      },
    };
  });
  const css = animationCss(els, spec, own.cls, opts.trigger);
  return svgFile(serialize(kids), css, own.cls, 24, opts.free);
}
