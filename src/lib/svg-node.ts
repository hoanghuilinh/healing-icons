// Đọc và ghi SVG đã build (do SVGO sinh hoặc viết tay ở motion/ky: không comment, thuộc tính nháy kép hoặc nháy đơn), đo hộp bao không cần trình duyệt.
// Dùng khi build Animated SVG cố định (scripts/icons-build.ts); kết quả hộp bao khớp getBBox (đường cong lấy mẫu).
type Box = { x: number; y: number; width: number; height: number };

export type XNode = { tag: string; attrs: [string, string][]; children: XNode[] };

export function parseSvgBody(body: string): XNode[] {
  const root: XNode = { tag: "#root", attrs: [], children: [] };
  const stack = [root];
  const re = /<(\/?)([a-zA-Z][\w:-]*)((?:\s+[\w:-]+(?:="[^"]*"|='[^']*')?)*)\s*(\/?)>/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(body))) {
    const [, close, tag, rawAttrs, self] = m;
    if (close) {
      stack.pop();
      continue;
    }
    const attrs = [...rawAttrs.matchAll(/([\w:-]+)(?:="([^"]*)"|='([^']*)')?/g)].map((a) => [a[1], a[2] ?? a[3]?.replaceAll('"', "&quot;") ?? ""] as [string, string]);
    const node: XNode = { tag, attrs, children: [] };
    stack[stack.length - 1].children.push(node);
    if (!self) stack.push(node);
  }
  return root.children;
}

export const attr = (n: XNode, k: string) => n.attrs.find(([a]) => a === k)?.[1] ?? null;
export function setAttr(n: XNode, k: string, v: string) {
  const a = n.attrs.find(([x]) => x === k);
  if (a) a[1] = v;
  else n.attrs.push([k, v]);
}

export function serialize(nodes: XNode[]): string {
  return nodes
    .map((n) => {
      const a = n.attrs.map(([k, v]) => ` ${k}="${v}"`).join("");
      return n.children.length ? `<${n.tag}${a}>${serialize(n.children)}</${n.tag}>` : `<${n.tag}${a}/>`;
    })
    .join("");
}

/** Lớp gộp (g data-lop): chỉ gộp độ mờ, mặt nạ, chỗ đặt; chuyển động nằm ở các phần bên trong. */
export const isLayer = (n: XNode) => n.tag === "g" && attr(n, "data-lop") !== null;
/** Như movers của motion-runtime.ts: phần tử nhận chuyển động, kèm thứ tự con trực tiếp (-1 nếu nằm bên trong) và nét kế thừa từ lớp gộp. */
export const moversOf = (nodes: XNode[], stroke: string | null = null, top = true): { n: XNode; i: number; stroke: string | null }[] =>
  nodes.flatMap((n, i) => (isLayer(n) || n.tag === "mask" ? moversOf(n.children, strokeOf(n) ?? stroke, false) : [{ n, i: top ? i : -1, stroke }]));

const SHAPES = new Set(["path", "line", "polyline", "polygon", "rect", "circle", "ellipse"]);
const strokeOf = (n: XNode) => {
  const st = /(?:^|;)\s*stroke\s*:\s*([^;]+)/.exec(attr(n, "style") ?? "")?.[1]?.trim();
  return st ?? attr(n, "stroke");
};
/** Hình có nét (stroke khác none, kể cả kế thừa từ g cha). */
export function strokedShapes(n: XNode, inherited: string | null = null): XNode[] {
  const s = strokeOf(n) ?? inherited;
  const self = SHAPES.has(n.tag) && !!s && s !== "none" ? [n] : [];
  return [...self, ...n.children.flatMap((c) => strokedShapes(c, s))];
}

// ---------- hộp bao ----------
type Pt = [number, number];
const nums = (s: string) => (s.match(/-?(?:\d*\.\d+|\d+\.?)(?:e[-+]?\d+)?/gi) ?? []).map(Number);

function arcPoints(x1: number, y1: number, rx: number, ry: number, phi: number, fa: number, fs: number, x2: number, y2: number): Pt[] {
  if (!rx || !ry) return [[x2, y2]];
  rx = Math.abs(rx);
  ry = Math.abs(ry);
  const c = Math.cos((phi * Math.PI) / 180), s = Math.sin((phi * Math.PI) / 180);
  const dx = (x1 - x2) / 2, dy = (y1 - y2) / 2;
  const xp = c * dx + s * dy, yp = -s * dx + c * dy;
  const lam = (xp * xp) / (rx * rx) + (yp * yp) / (ry * ry);
  if (lam > 1) {
    rx *= Math.sqrt(lam);
    ry *= Math.sqrt(lam);
  }
  const num = rx * rx * ry * ry - rx * rx * yp * yp - ry * ry * xp * xp;
  const k = (fa === fs ? -1 : 1) * Math.sqrt(Math.max(0, num / (rx * rx * yp * yp + ry * ry * xp * xp)));
  const cxp = (k * rx * yp) / ry, cyp = (-k * ry * xp) / rx;
  const cx = c * cxp - s * cyp + (x1 + x2) / 2, cy = s * cxp + c * cyp + (y1 + y2) / 2;
  const ang = (ux: number, uy: number, vx: number, vy: number) => {
    const a = Math.acos(Math.max(-1, Math.min(1, (ux * vx + uy * vy) / (Math.hypot(ux, uy) * Math.hypot(vx, vy)))));
    return ux * vy - uy * vx < 0 ? -a : a;
  };
  const t1 = ang(1, 0, (xp - cxp) / rx, (yp - cyp) / ry);
  let dt = ang((xp - cxp) / rx, (yp - cyp) / ry, (-xp - cxp) / rx, (-yp - cyp) / ry);
  if (!fs && dt > 0) dt -= 2 * Math.PI;
  if (fs && dt < 0) dt += 2 * Math.PI;
  const out: Pt[] = [];
  for (let i = 1; i <= 48; i++) {
    const t = t1 + (dt * i) / 48;
    out.push([cx + rx * Math.cos(t) * c - ry * Math.sin(t) * s, cy + rx * Math.cos(t) * s + ry * Math.sin(t) * c]);
  }
  return out;
}

function pathPoints(d: string): Pt[] {
  const pts: Pt[] = [];
  const segs = d.match(/[a-df-z][^a-df-z]*/gi) ?? [];
  let x = 0, y = 0, sx = 0, sy = 0, cx = 0, cy = 0, qx = 0, qy = 0, prev = "";
  const cubic = (x1: number, y1: number, x2: number, y2: number, x3: number, y3: number) => {
    for (let i = 1; i <= 24; i++) {
      const t = i / 24, u = 1 - t;
      pts.push([u * u * u * x + 3 * u * u * t * x1 + 3 * u * t * t * x2 + t * t * t * x3, u * u * u * y + 3 * u * u * t * y1 + 3 * u * t * t * y2 + t * t * t * y3]);
    }
    cx = x2; cy = y2; x = x3; y = y3;
  };
  const quad = (x1: number, y1: number, x2: number, y2: number) => {
    for (let i = 1; i <= 24; i++) {
      const t = i / 24, u = 1 - t;
      pts.push([u * u * x + 2 * u * t * x1 + t * t * x2, u * u * y + 2 * u * t * y1 + t * t * y2]);
    }
    qx = x1; qy = y1; x = x2; y = y2;
  };
  for (const seg of segs) {
    const cmd = seg[0], rel = cmd === cmd.toLowerCase(), C = cmd.toUpperCase();
    let a: number[];
    if (C === "A") {
      // cờ arc có thể viết dính nhau (ví dụ "a1 1 0 011 1")
      a = [];
      const re = /-?(?:\d*\.\d+|\d+\.?)(?:e[-+]?\d+)?/gi;
      const body = seg.slice(1);
      let i = 0;
      let m: RegExpExecArray | null;
      re.lastIndex = 0;
      while (i < body.length) {
        const pos = a.length % 7;
        if (pos === 3 || pos === 4) {
          const f = /[01]/.exec(body.slice(i));
          if (!f) break;
          a.push(+f[0]);
          i += f.index + 1;
          continue;
        }
        re.lastIndex = i;
        if (!(m = re.exec(body))) break;
        a.push(Number(m[0]));
        i = re.lastIndex;
      }
    } else a = nums(seg.slice(1));
    const ox = () => (rel ? x : 0), oy = () => (rel ? y : 0);
    switch (C) {
      case "M":
        for (let i = 0; i < a.length; i += 2) {
          x = a[i] + ox(); y = a[i + 1] + oy();
          if (i === 0) { sx = x; sy = y; }
          pts.push([x, y]);
        }
        break;
      case "L":
        for (let i = 0; i < a.length; i += 2) { x = a[i] + ox(); y = a[i + 1] + oy(); pts.push([x, y]); }
        break;
      case "H":
        for (const v of a) { x = v + ox(); pts.push([x, y]); }
        break;
      case "V":
        for (const v of a) { y = v + oy(); pts.push([x, y]); }
        break;
      case "C":
        for (let i = 0; i < a.length; i += 6) { const o1 = ox(), o2 = oy(); cubic(a[i] + o1, a[i + 1] + o2, a[i + 2] + o1, a[i + 3] + o2, a[i + 4] + o1, a[i + 5] + o2); }
        break;
      case "S":
        for (let i = 0; i < a.length; i += 4) {
          const o1 = ox(), o2 = oy();
          const r = /[CS]/i.test(prev) ? [2 * x - cx, 2 * y - cy] : [x, y];
          cubic(r[0], r[1], a[i] + o1, a[i + 1] + o2, a[i + 2] + o1, a[i + 3] + o2);
          prev = "S";
        }
        break;
      case "Q":
        for (let i = 0; i < a.length; i += 4) { const o1 = ox(), o2 = oy(); quad(a[i] + o1, a[i + 1] + o2, a[i + 2] + o1, a[i + 3] + o2); }
        break;
      case "T":
        for (let i = 0; i < a.length; i += 2) {
          const o1 = ox(), o2 = oy();
          const r = /[QT]/i.test(prev) ? [2 * x - qx, 2 * y - qy] : [x, y];
          quad(r[0], r[1], a[i] + o1, a[i + 1] + o2);
          prev = "T";
        }
        break;
      case "A":
        for (let i = 0; i + 6 < a.length; i += 7) {
          const ex = a[i + 5] + ox(), ey = a[i + 6] + oy();
          pts.push(...arcPoints(x, y, a[i], a[i + 1], a[i + 2], a[i + 3], a[i + 4], ex, ey));
          x = ex; y = ey;
        }
        break;
      case "Z":
        x = sx; y = sy;
        break;
    }
    prev = C;
  }
  return pts;
}

type M = [number, number, number, number, number, number];
const mul = (a: M, b: M): M => [a[0] * b[0] + a[2] * b[1], a[1] * b[0] + a[3] * b[1], a[0] * b[2] + a[2] * b[3], a[1] * b[2] + a[3] * b[3], a[0] * b[4] + a[2] * b[5] + a[4], a[1] * b[4] + a[3] * b[5] + a[5]];
function parseTransform(t: string): M {
  let m: M = [1, 0, 0, 1, 0, 0];
  for (const [, fn, args] of t.matchAll(/(\w+)\s*\(([^)]*)\)/g)) {
    const v = nums(args);
    let f: M = [1, 0, 0, 1, 0, 0];
    if (fn === "matrix") f = v as M;
    else if (fn === "translate") f = [1, 0, 0, 1, v[0], v[1] ?? 0];
    else if (fn === "scale") f = [v[0], 0, 0, v[1] ?? v[0], 0, 0];
    else if (fn === "rotate") {
      const r = (v[0] * Math.PI) / 180, c = Math.cos(r), s = Math.sin(r), cx = v[1] ?? 0, cy = v[2] ?? 0;
      f = mul(mul([1, 0, 0, 1, cx, cy], [c, s, -s, c, 0, 0]), [1, 0, 0, 1, -cx, -cy]);
    } else if (fn === "skewX") f = [1, 0, Math.tan((v[0] * Math.PI) / 180), 1, 0, 0];
    else if (fn === "skewY") f = [1, Math.tan((v[0] * Math.PI) / 180), 0, 1, 0, 0];
    m = mul(m, f);
  }
  return m;
}

/** Điểm của phần tử trong hệ toạ độ cha. Có transform thì lấy 4 góc hộp riêng rồi biến đổi (như getBBox của g). */
function shapePoints(n: XNode): Pt[] {
  const local = localPoints(n);
  const t = attr(n, "transform");
  if (!t || !local.length) return local;
  const xs = local.map((q) => q[0]), ys = local.map((q) => q[1]);
  const [x0, x1, y0, y1] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
  const m = parseTransform(t);
  return ([[x0, y0], [x1, y0], [x0, y1], [x1, y1]] as Pt[]).map(([x, y]) => [m[0] * x + m[2] * y + m[4], m[1] * x + m[3] * y + m[5]]);
}

function localPoints(n: XNode): Pt[] {
  const f = (k: string) => parseFloat(attr(n, k) ?? "0");
  switch (n.tag) {
    case "path": return pathPoints(attr(n, "d") ?? "");
    case "circle": return [[f("cx") - f("r"), f("cy") - f("r")], [f("cx") + f("r"), f("cy") + f("r")]];
    case "ellipse": return [[f("cx") - f("rx"), f("cy") - f("ry")], [f("cx") + f("rx"), f("cy") + f("ry")]];
    case "rect": return [[f("x"), f("y")], [f("x") + f("width"), f("y") + f("height")]];
    case "line": return [[f("x1"), f("y1")], [f("x2"), f("y2")]];
    case "polyline":
    case "polygon": {
      const v = nums(attr(n, "points") ?? "");
      return v.flatMap((_, i) => (i % 2 ? [] : [[v[i], v[i + 1]] as Pt]));
    }
    default: return n.children.flatMap(shapePoints);
  }
}

/** Hộp bao hình học (không tính nét), như getBBox. */
export function bboxOf(n: XNode): Box {
  const p = shapePoints(n);
  if (!p.length) return { x: 0, y: 0, width: 0, height: 0 };
  const xs = p.map((q) => q[0]), ys = p.map((q) => q[1]);
  const x = Math.min(...xs), y = Math.min(...ys);
  return { x, y, width: Math.max(...xs) - x, height: Math.max(...ys) - y };
}
