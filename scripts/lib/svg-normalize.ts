// Chuẩn hoá một file SVG icon (dùng chung cho build và import).
// Giữ cấu trúc phần cho animation: không gộp path / group, giữ id, class, data-*.

import { createHash } from "node:crypto";
import { optimize, type CustomPlugin } from "svgo";
import { FRAME } from "../../src/lib/icon-types.ts";
import { parsePathData, stringifyPathData, type PathItem } from "./svg-scale.ts";

const BLACK = new Set(["black", "#000", "#000000"]);
const FORBIDDEN = new Set(["script", "foreignObject", "iframe", "object", "embed", "image"]);
const ROOT_DROP = ["width", "height", "x", "y", "xmlns:xlink", "version", "style", "class", "id", "xml:space", "enable-background"];

export type Normalized = {
  /** phần thân bên trong <svg> */
  body: string;
  viewBox?: string;
  /** màu khác đen (giữ nguyên) */
  colors: string[];
  /** lỗi an toàn đã tự sửa */
  problems: string[];
};

// Plugin chạy TRƯỚC preset-default: đổi màu đen thành currentColor (SVGO sẽ xoá
// fill="#000" vì là giá trị mặc định), lớp phụ duo dùng biến --hi-c2, kiểm tra an toàn.
function normalizePlugin(info: { viewBox?: string; colors: Set<string>; problems: string[] }): CustomPlugin {
  return {
    name: "healingNormalize",
    fn: () => ({
      element: {
        enter(node, parent) {
          if (FORBIDDEN.has(node.name)) {
            info.problems.push(`Có thẻ <${node.name}> không được phép, đã bỏ`);
            parent.children = parent.children.filter((c) => c !== node);
            return;
          }
          for (const [k, v] of Object.entries(node.attributes)) {
            if (/^on/i.test(k) || /^\s*javascript:/i.test(v)) {
              delete node.attributes[k];
              info.problems.push(`Thuộc tính "${k}" không được phép, đã bỏ`);
            }
          }
          if (node.name === "svg" && parent.type === "root") {
            info.viewBox = node.attributes.viewBox;
            for (const k of ROOT_DROP) delete node.attributes[k];
            return;
          }
          // SVGO bỏ đoạn dài 0 (h0) nhưng quên rằng lệnh s ngay sau dựa vào nó: đường thẳng phình thành cong (book-open).
          if (node.attributes.d) node.attributes.d = node.attributes.d.replace(/([hv]-?0(?:\.0+)?)s\s*/g, "$1c0 0 ");
          const secondary = node.attributes["data-color"] === "color-2";
          for (const key of ["fill", "stroke", "stop-color"] as const) {
            const raw = node.attributes[key];
            if (!raw) continue;
            const v = raw.trim().toLowerCase();
            if (v === "none" || v === "currentcolor" || v.startsWith("url(")) continue;
            if (BLACK.has(v)) {
              if (secondary && key !== "stop-color") {
                // Lớp phụ: đổi màu riêng qua --hi-c2, mặc định theo màu chữ.
                delete node.attributes[key];
                const style = node.attributes.style ? `${node.attributes.style};` : "";
                node.attributes.style = `${style}${key}:var(--hi-c2,currentColor)`;
              } else {
                node.attributes[key] = "currentColor";
              }
            } else {
              info.colors.add(v);
            }
          }
          if (node.name === "stop" && !node.attributes["stop-color"]) node.attributes["stop-color"] = "currentColor";
        },
      },
    }),
  };
}

// Gộp thuộc tính transform vào toạ độ (Đợt 2): animation CSS dùng transform-box: fill-box,
// phần tử còn transform sẽ bị lệch chỗ khi chạy. Chạy SAU preset-default (lúc đó mọi
// transform đã gom về một rotate / matrix).
// - rect: xoay bội số 90 độ hoặc lật thì tính lại x, y, width, height (đổi rx / ry khi xoay 90).
// - path: nhờ SVGO áp transform vào d trên một bản sao không có style (SVGO bỏ qua path có style).
// - Còn lại (rect / ellipse xoay chéo, không gộp được): bọc trong một <g> riêng. Animation
//   luôn gắn lên phần tử KHÔNG có transform (ở đây là <g> bọc), vì CSS transform thay hẳn
//   thuộc tính transform của SVG. Khi gắn data-part theo partMap: phần tử nằm một mình trong
//   <g> không thuộc tính thì gắn lên <g> đó.
type Matrix = [number, number, number, number, number, number];
const num = (v: string | undefined) => (v === undefined ? 0 : Number(v));

function parseTransform(t: string): Matrix | null {
  const m = t.trim().match(/^(matrix|rotate|translate|scale)\(([^)]*)\)$/);
  if (!m) return null;
  const a = m[2].split(/[\s,]+/).filter(Boolean).map(Number);
  if (a.some(Number.isNaN)) return null;
  if (m[1] === "matrix" && a.length === 6) return a as Matrix;
  if (m[1] === "translate") return [1, 0, 0, 1, a[0] ?? 0, a[1] ?? 0];
  if (m[1] === "scale") return [a[0], 0, 0, a[1] ?? a[0], 0, 0];
  if (m[1] === "rotate") {
    const r = ((a[0] ?? 0) * Math.PI) / 180;
    const [cx, cy] = [a[1] ?? 0, a[2] ?? 0];
    const [c, s] = [Math.cos(r), Math.sin(r)];
    return [c, s, -s, c, cx - c * cx + s * cy, cy - s * cx - c * cy];
  }
  return null;
}

const round = (n: number) => Math.round(n * 1000) / 1000;
const isUnit = (n: number) => Math.abs(Math.abs(n) - 1) < 1e-9;
const isZero = (n: number) => Math.abs(n) < 1e-9;

function bakeRect(attrs: Record<string, string>, m: Matrix) {
  const [a, b, c, d, e, f] = m;
  const swap = isZero(a) && isZero(d) && isUnit(b) && isUnit(c);
  if (!swap && !(isZero(b) && isZero(c) && isUnit(a) && isUnit(d))) return false;
  const [x, y, w, h] = [num(attrs.x), num(attrs.y), num(attrs.width), num(attrs.height)];
  const xs = [x, x + w].flatMap((px) => [y, y + h].map((py) => a * px + c * py + e));
  const ys = [x, x + w].flatMap((px) => [y, y + h].map((py) => b * px + d * py + f));
  const [nx, ny] = [Math.min(...xs), Math.min(...ys)];
  Object.assign(attrs, {
    x: String(round(nx)),
    y: String(round(ny)),
    width: String(round(Math.max(...xs) - nx)),
    height: String(round(Math.max(...ys) - ny)),
  });
  if (!attrs.x || attrs.x === "0") delete attrs.x;
  if (!attrs.y || attrs.y === "0") delete attrs.y;
  if (swap && (attrs.rx || attrs.ry)) [attrs.rx, attrs.ry] = [attrs.ry ?? attrs.rx, attrs.rx ?? attrs.ry];
  delete attrs.transform;
  return true;
}

function bakePath(attrs: Record<string, string>) {
  const { data } = optimize(`<svg xmlns="http://www.w3.org/2000/svg"><path d="${attrs.d}" transform="${attrs.transform}"/></svg>`, {
    plugins: [{ name: "convertPathData", params: { applyTransforms: true, floatPrecision: 4 } }],
  });
  const m = data.match(/<path d="([^"]*)"\s*\/>/);
  if (!m) return false;
  attrs.d = m[1];
  delete attrs.transform;
  return true;
}

const bakeTransformsPlugin: CustomPlugin = {
  name: "healingBakeTransforms",
  fn: () => ({
    element: {
      enter(node, parent) {
        const t = node.attributes.transform;
        if (!t || node.name === "g") return;
        if (node.name === "path" && bakePath(node.attributes)) return;
        if (node.name === "rect") {
          const m = parseTransform(t);
          if (m && bakeRect(node.attributes, m)) return;
        }
        const wrapped =
          parent.type === "element" && parent.name === "g" && parent.children.length === 1 &&
          Object.keys(parent.attributes).every((k) => k === "data-part");
        if (wrapped) return;
        const i = parent.children.indexOf(node);
        // data-part chuyển lên <g> bọc: animation gắn lên <g>, không đụng transform của phần tử.
        const attributes: Record<string, string> = {};
        if (node.attributes["data-part"]) {
          attributes["data-part"] = node.attributes["data-part"];
          delete node.attributes["data-part"];
        }
        parent.children[i] = { type: "element", name: "g", attributes, children: [node] };
      },
    },
  }),
};

// Dọn đường sau khi SVGO làm tròn 3 số lẻ (31/12/2026, khung 24 có nhiều số 1/3):
// - Hình tròn vẽ bằng hai cung nửa vòng: bán kính tròn lên chút xíu (7,334 thay vì 7,3335) là tâm lệch gần 0,1 đơn vị.
//   Tròn xuống thì trình duyệt tự nới vừa đúng nửa vòng, tâm về đúng chỗ.
// - Cung lẻ gần nửa vòng: tâm rất nhạy với cách làm tròn, không đoán được, nên báo lại để cả icon giữ 4 (cung nhỏ) hoặc 5 số lẻ.
// - Mảng tô dài dưới 0,01 (không nhìn thấy, sót từ Figma): bỏ, để số mảng của hình không đổi theo cách làm tròn.
function tidyPath(d: string, filled: boolean, info: { precision: number; need: number }): string | null {
  const items = parsePathData(d);
  let x = 0, y = 0, x0 = 0, y0 = 0, changed = false;
  const subs: { items: PathItem[]; from: [number, number]; size: number }[] = [];
  // Hai cung liền nhau, cung sau quay về điểm đầu của cung trước: đúng một hình tròn.
  const pair = (i: number, j: number) => {
    const [p, q] = [items[i], items[j]];
    return p?.command === "a" && q?.command === "a" && Math.abs(p.args[5] + q.args[5]) < 0.003 && Math.abs(p.args[6] + q.args[6]) < 0.003;
  };
  for (const [i, it] of items.entries()) {
    const { command: c, args: a } = it;
    const rel = c === c.toLowerCase(), C = c.toUpperCase();
    if (C === "Z") {
      subs.at(-1)?.items.push(it);
      [x, y] = [x0, y0];
      continue;
    }
    const [ox, oy] = rel ? [x, y] : [0, 0];
    const nx = C === "V" ? x : ox + a.at(C === "H" ? -1 : -2)!;
    const ny = C === "H" ? y : oy + a.at(-1)!;
    if (C === "A") {
      const chord = Math.hypot(nx - x, ny - y);
      const spare = a[0] * 2 - chord, unit = 10 ** info.precision;
      if (a[0] === a[1] && chord > 0.5 && Math.abs(spare) < 0.02) {
        if (pair(i, i + 1) || pair(i - 1, i)) {
          if (spare > 0) {
            a[0] = a[1] = Math.floor((chord * unit) / 2 + 1e-6) / unit;
            changed = true;
          }
        } else info.need = Math.max(info.need, a[0] > 1.5 ? 5 : 4);
      }
    }
    if (C === "M") {
      subs.push({ items: [it], from: [nx, ny], size: 0 });
      [x0, y0] = [nx, ny];
    } else {
      const s = subs.at(-1)!;
      s.items.push(it);
      const ctrl = C === "C" || C === "S" || C === "Q" ? a : C === "A" ? [nx - ox, ny - oy, 2 * a[0] * a[3] + nx - ox, ny - oy] : [];
      for (let i = 0; i < ctrl.length; i += 2) s.size = Math.max(s.size, Math.abs(ox + ctrl[i] - s.from[0]), Math.abs(oy + ctrl[i + 1] - s.from[1]));
      s.size = Math.max(s.size, Math.abs(nx - s.from[0]), Math.abs(ny - s.from[1]));
    }
    [x, y] = [nx, ny];
  }
  // Bỏ một mảng thì mảng sau (m tương đối) mất điểm tựa: chỉ bỏ khi mọi mảng còn lại mở đầu bằng M tuyệt đối.
  const keep = filled ? subs.filter((s) => s.size >= 0.01) : subs;
  if (keep.length < subs.length) {
    if (!keep.length) return "";
    keep.forEach((s) => (s.items[0] = { command: "M", args: [...s.from, ...s.items[0].args.slice(2)] }));
    changed = true;
  }
  return changed ? stringifyPathData({ pathData: keep.flatMap((s) => s.items), precision: info.precision }) : null;
}
const tidyPathsPlugin = (info: { precision: number; need: number }): CustomPlugin => ({
  name: "healingTidyPaths",
  fn: () => ({
    element: {
      enter(node, parent) {
        const a = node.attributes;
        if (node.name !== "path" || !a.d) return;
        const filled = a.fill !== "none" && !/fill:none/.test(a.style ?? "") && !(a.stroke && a.stroke !== "none") && !/(^|;)stroke:/.test(a.style ?? "");
        const d = tidyPath(a.d, filled, info);
        if (d === "") parent.children = parent.children.filter((c) => c !== node);
        else if (d) a.d = d;
      },
    },
  }),
});

// Figma bật Clip content thì bọc cả icon trong <g clip-path="url(#clip0_..)"> với <clipPath> là một
// <rect> đúng bằng khung (18 trong Figma, 24 sau khi đổi khung) (16/12/2026: Linh bật cho mọi component để thấy phần lố khung khi vẽ).
// viewBox đã cắt đúng khung đó nên lớp bọc thừa: gỡ ra để cấu trúc phần (animation) giữ như cũ.
type XNode = { type: string; name?: string; attributes?: Record<string, string>; children?: XNode[] };
const unwrapFrameClipPlugin: CustomPlugin = {
  name: "unwrapFrameClip",
  fn: () => ({
    root: {
      exit(root) {
        const full = new Set<string>();
        const walk = (n: XNode, f: (n: XNode) => void) => {
          f(n);
          for (const c of n.children ?? []) walk(c, f);
        };
        walk(root as XNode, (n) => {
          if (n.name !== "clipPath" || !n.attributes?.id) return;
          const kids = (n.children ?? []).filter((c) => c.type === "element");
          const r = kids[0]?.attributes ?? {};
          const zero = (v?: string) => !v || Number(v) === 0;
          if (kids.length === 1 && kids[0].name === "rect" && Number(r.width) === FRAME && Number(r.height) === FRAME && zero(r.x) && zero(r.y) && !r.transform)
            full.add(n.attributes.id);
        });
        if (!full.size) return;
        const ref = (v?: string) => v?.match(/^url\(#(.+)\)$/)?.[1];
        walk(root as XNode, (n) => {
          if (!n.children) return;
          n.children = n.children.flatMap((c) => {
            if (c.name === "clipPath" && full.has(c.attributes?.id ?? "")) return [];
            const id = ref(c.attributes?.["clip-path"]);
            if (c.name === "g" && id && full.has(id)) {
              const others = Object.keys(c.attributes!).filter((k) => k !== "clip-path");
              if (!others.length) return c.children ?? [];
              delete c.attributes!["clip-path"];
            }
            return [c];
          });
        });
      },
    },
  }),
};

// SVGO đổi đường cong gần tròn thành cung (makeArcs); với vài icon cung mới phình ra ngoài khung.
const NO_ARCS = new Set(["user-bubble-check"]);

/** Tối ưu và chuẩn hoá SVG. Ném lỗi nếu không đọc được. */
export function normalizeSvg(source: string, name: string, precision = 3): Normalized {
  const tidy = { precision, need: precision };
  const info = { viewBox: undefined as string | undefined, colors: new Set<string>(), problems: [] as string[] };
  const { data } = optimize(source, {
    multipass: true,
    floatPrecision: precision,
    plugins: [
      unwrapFrameClipPlugin,
      normalizePlugin(info),
      {
        name: "preset-default",
        params: {
          overrides: {
            // Giữ cấu trúc phần để làm animation ở Đợt 2.
            cleanupIds: false,
            collapseGroups: false,
            mergePaths: false,
            convertShapeToPath: false,
            moveElemsAttrsToGroup: false,
            moveGroupAttrsToElems: false,
            removeUnknownsAndDefaults: { keepDataAttrs: true, keepAriaAttrs: true },
            ...(NO_ARCS.has(name) ? { convertPathData: { makeArcs: null as never } } : {}),
          },
        },
      },
      bakeTransformsPlugin,
      tidyPathsPlugin(tidy),
      "removeDimensions",
      "removeScripts",
      { name: "prefixIds", params: { prefix: name, delim: "-", prefixClassNames: false } },
    ],
  });
  if (precision === 3 && tidy.need > 3) return normalizeSvg(source, name, tidy.need);
  const body = data.replace(/^<svg[^>]*>/, "").replace(/<\/svg>\s*$/, "");
  return { body, viewBox: info.viewBox, colors: [...info.colors], problems: info.problems };
}

/** Dấu ngắn của hình đã chuẩn hoá, để nhận ra "vẫn là hình cũ" (data/figma-pending.json). */
export const bodyHash = (body: string) => createHash("sha256").update(body).digest("hex").slice(0, 16);
