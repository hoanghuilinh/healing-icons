// Xuất Lottie JSON (bodymovin 5) từ SVG đã build và spec chuyển động, không cần DOM.
// Lớp gộp (g data-lop) có độ mờ, mặt nạ hoặc chỗ đặt thành một precomp mang đúng ba thứ đó; mặt nạ thành precomp luma matte đứng ngay trên lớp nó khoét.
// Mỗi phần tử nhận chuyển động: một null layer mang chuyển động cả khối (root) và một shape layer mang chuyển động
// bộ phận và độ mờ (Lottie không truyền opacity qua parent), cùng nằm dưới null layer phóng 300% (khung 24 thành 72 px). Transform của Lottie (vị trí, gốc, xoay,
// co giãn) trùng đúng cách website ghép transform, nên chuyển động giống hệt. Vẽ nét (d) thành Trim Paths.
// Khung hình lấy từ lõi (samplePlan, 60 fps), ghép thành đoạn easing bezier của Lottie (xem animated()).
import { FRAME } from "./icon-types.ts";
import { loopSpec, pauseOf, planFor, samplePlan, type KeyframeSpec, type Sample } from "./motion-core.ts";
import { withRest } from "./motion-css.ts";
import { attr, bboxOf, isLayer, parseSvgBody, strokedShapes, type XNode } from "./svg-node.ts";

const FR = 60;
const SCALE = 3; // 24 đơn vị viewBox thành 72 px

type Num2 = [number, number];
const r3 = (n: number) => Math.round(n * 1000) / 1000;

// ---------- màu ----------
function rgb(hex: string): [number, number, number, number] {
  let h = hex.replace("#", "");
  if (h.length === 3) h = [...h].map((c) => c + c).join("");
  const n = parseInt(h.slice(0, 6), 16);
  return [r3(((n >> 16) & 255) / 255), r3(((n >> 8) & 255) / 255), r3((n & 255) / 255), 1];
}
/** Giá trị fill / stroke: currentColor, var(--hi-c2, ...), hex, none. */
function paint(v: string | null | undefined, color: string): string | null {
  if (!v || v === "none" || v.startsWith("url(")) return v?.startsWith("url(") ? color : null;
  const m = /var\([^,]+,\s*([^)]+)\)/.exec(v);
  if (m) v = m[1].trim();
  return v === "currentColor" ? color : v.startsWith("#") ? v : color;
}
const styleProp = (n: XNode, k: string) => new RegExp(`(?:^|;)\\s*${k}\\s*:\\s*([^;]+)`).exec(attr(n, "style") ?? "")?.[1]?.trim();
const prop = (n: XNode, k: string) => styleProp(n, k) ?? attr(n, k);

// ---------- hình ----------
export type Bez = { v: Num2[]; i: Num2[]; o: Num2[]; c: boolean };
const nums = (s: string) => (s.match(/-?(?:\d*\.\d+|\d+\.?)(?:e[-+]?\d+)?/gi) ?? []).map(Number);

function arcToCubics(x1: number, y1: number, rx: number, ry: number, phi: number, fa: number, fs: number, x2: number, y2: number): number[][] {
  if (!rx || !ry || (x1 === x2 && y1 === y2)) return [[x1, y1, x2, y2, x2, y2]];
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
  const n = Math.ceil(Math.abs(dt) / (Math.PI / 2));
  const d = dt / n, kk = (4 / 3) * Math.tan(d / 4);
  const pt = (t: number): Num2 => [cx + rx * Math.cos(t) * c - ry * Math.sin(t) * s, cy + rx * Math.cos(t) * s + ry * Math.sin(t) * c];
  const dv = (t: number): Num2 => [-rx * Math.sin(t) * c - ry * Math.cos(t) * s, -rx * Math.sin(t) * s + ry * Math.cos(t) * c];
  const out: number[][] = [];
  for (let i = 0; i < n; i++) {
    const a = t1 + i * d, b = a + d;
    const p0 = pt(a), p3 = pt(b), d0 = dv(a), d3 = dv(b);
    out.push([p0[0] + kk * d0[0], p0[1] + kk * d0[1], p3[0] - kk * d3[0], p3[1] - kk * d3[1], p3[0], p3[1]]);
  }
  return out;
}

/** d của SVG thành các đường bezier của Lottie (mỗi đường con một đường). */
export function pathBeziers(d: string): Bez[] {
  const out: Bez[] = [];
  let cur: Bez | null = null;
  let x = 0, y = 0, sx = 0, sy = 0, lcx = 0, lcy = 0, lqx = 0, lqy = 0, prev = "";
  const start = (px: number, py: number) => {
    cur = { v: [[px, py]], i: [[0, 0]], o: [[0, 0]], c: false };
    out.push(cur);
  };
  const cubic = (x1: number, y1: number, x2: number, y2: number, x3: number, y3: number) => {
    if (!cur) start(x, y);
    const b = cur!;
    const last = b.v.length - 1;
    b.o[last] = [x1 - b.v[last][0], y1 - b.v[last][1]];
    b.v.push([x3, y3]);
    b.i.push([x2 - x3, y2 - y3]);
    b.o.push([0, 0]);
    lcx = x2; lcy = y2; x = x3; y = y3;
  };
  const line = (x3: number, y3: number) => cubic(x, y, x3, y3, x3, y3);
  for (const seg of d.match(/[a-df-z][^a-df-z]*/gi) ?? []) {
    const cmd = seg[0], rel = cmd !== cmd.toUpperCase(), C = cmd.toUpperCase();
    let a: number[] = [];
    if (C === "A") {
      const body = seg.slice(1), re = /-?(?:\d*\.\d+|\d+\.?)(?:e[-+]?\d+)?/gi;
      let i = 0;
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
        const m = re.exec(body);
        if (!m) break;
        a.push(Number(m[0]));
        i = re.lastIndex;
      }
    } else a = nums(seg.slice(1));
    const ox = () => (rel ? x : 0), oy = () => (rel ? y : 0);
    switch (C) {
      case "M":
        for (let i = 0; i < a.length; i += 2) {
          const px = a[i] + ox(), py = a[i + 1] + oy();
          if (i === 0) {
            start(px, py);
            x = sx = px; y = sy = py;
          } else line(px, py);
        }
        break;
      case "L":
        for (let i = 0; i < a.length; i += 2) line(a[i] + ox(), a[i + 1] + oy());
        break;
      case "H":
        for (const v of a) line(v + ox(), y);
        break;
      case "V":
        for (const v of a) line(x, v + oy());
        break;
      case "C":
        for (let i = 0; i < a.length; i += 6) {
          const o1 = ox(), o2 = oy();
          cubic(a[i] + o1, a[i + 1] + o2, a[i + 2] + o1, a[i + 3] + o2, a[i + 4] + o1, a[i + 5] + o2);
        }
        break;
      case "S":
        for (let i = 0; i < a.length; i += 4) {
          const o1 = ox(), o2 = oy();
          const [rx, ry] = /[CS]/.test(prev) ? [2 * x - lcx, 2 * y - lcy] : [x, y];
          cubic(rx, ry, a[i] + o1, a[i + 1] + o2, a[i + 2] + o1, a[i + 3] + o2);
          prev = "S";
        }
        break;
      case "Q":
      case "T":
        for (let i = 0; i < a.length; i += C === "Q" ? 4 : 2) {
          const o1 = ox(), o2 = oy();
          let qx: number, qy: number, ex: number, ey: number;
          if (C === "Q") [qx, qy, ex, ey] = [a[i] + o1, a[i + 1] + o2, a[i + 2] + o1, a[i + 3] + o2];
          else {
            [qx, qy] = /[QT]/.test(prev) ? [2 * x - lqx, 2 * y - lqy] : [x, y];
            [ex, ey] = [a[i] + o1, a[i + 1] + o2];
          }
          cubic(x + (2 / 3) * (qx - x), y + (2 / 3) * (qy - y), ex + (2 / 3) * (qx - ex), ey + (2 / 3) * (qy - ey), ex, ey);
          lqx = qx; lqy = qy;
          prev = C;
        }
        break;
      case "A":
        for (let i = 0; i + 6 < a.length; i += 7) {
          const ex = a[i + 5] + ox(), ey = a[i + 6] + oy();
          for (const cb of arcToCubics(x, y, a[i], a[i + 1], a[i + 2], a[i + 3], a[i + 4], ex, ey)) cubic(cb[0], cb[1], cb[2], cb[3], cb[4], cb[5]);
        }
        break;
      case "Z":
        if (cur) {
          const b = cur as Bez;
          const l = b.v.length - 1;
          // điểm cuối trùng điểm đầu: gộp lại, giữ tiếp tuyến vào
          if (l > 0 && Math.abs(b.v[l][0] - sx) < 1e-6 && Math.abs(b.v[l][1] - sy) < 1e-6) {
            b.i[0] = b.i[l];
            b.v.pop(); b.i.pop(); b.o.pop();
          }
          b.c = true;
        }
        x = sx; y = sy;
        cur = null;
        break;
    }
    if (!"SQT".includes(C)) prev = C;
  }
  return out.filter((b) => b.v.length > 1 || b.c);
}

const K = 0.5522847498;
/** SVG: elip bắt đầu ở (cx + rx, cy), đi theo chiều kim đồng hồ trên màn hình. */
function ellipseBez(cx: number, cy: number, rx: number, ry: number): Bez {
  return {
    c: true,
    v: [[cx + rx, cy], [cx, cy + ry], [cx - rx, cy], [cx, cy - ry]],
    i: [[0, -K * ry], [K * rx, 0], [0, K * ry], [-K * rx, 0]],
    o: [[0, K * ry], [-K * rx, 0], [0, -K * ry], [K * rx, 0]],
  };
}
/** SVG: chữ nhật bắt đầu ở (x + rx, y), đi sang phải theo chiều kim đồng hồ. */
function rectBez(x: number, y: number, w: number, h: number, rx: number, ry: number): Bez {
  if (!rx || !ry) return { c: true, v: [[x, y], [x + w, y], [x + w, y + h], [x, y + h]], i: [[0, 0], [0, 0], [0, 0], [0, 0]], o: [[0, 0], [0, 0], [0, 0], [0, 0]] };
  const kx = K * rx, ky = K * ry;
  return {
    c: true,
    v: [[x + rx, y], [x + w - rx, y], [x + w, y + ry], [x + w, y + h - ry], [x + w - rx, y + h], [x + rx, y + h], [x, y + h - ry], [x, y + ry]],
    i: [[-kx, 0], [0, 0], [0, -ky], [0, 0], [kx, 0], [0, 0], [0, ky], [0, 0]],
    o: [[0, 0], [kx, 0], [0, 0], [0, ky], [0, 0], [-kx, 0], [0, 0], [0, -ky]],
  };
}
const shape = (b: Bez) => ({ ty: "sh", ks: { a: 0, k: { c: b.c, v: b.v.map(rp), i: b.i.map(rp), o: b.o.map(rp) } } });
const rp = (p: Num2): Num2 => [r3(p[0]), r3(p[1])];
const st = (k: unknown) => ({ a: 0, k });

function geometry(n: XNode): object[] {
  const f = (k: string) => parseFloat(attr(n, k) ?? "0");
  switch (n.tag) {
    case "path":
      return pathBeziers(attr(n, "d") ?? "").map(shape);
    // Hình tròn, elip, chữ nhật đổi thành đường bezier cùng điểm đầu và chiều như SVG, để vẽ nét (Trim Paths) khớp.
    case "circle":
      return [shape(ellipseBez(f("cx"), f("cy"), f("r"), f("r")))];
    case "ellipse":
      return [shape(ellipseBez(f("cx"), f("cy"), f("rx"), f("ry")))];
    case "rect": {
      const w = f("width"), h = f("height");
      let rx = attr(n, "rx") !== null ? f("rx") : f("ry"), ry = attr(n, "ry") !== null ? f("ry") : rx;
      rx = Math.min(rx, w / 2);
      ry = Math.min(ry, h / 2);
      return [shape(rectBez(f("x"), f("y"), w, h, rx, ry))];
    }
    case "line":
      return [shape({ v: [[f("x1"), f("y1")], [f("x2"), f("y2")]], i: [[0, 0], [0, 0]], o: [[0, 0], [0, 0]], c: false })];
    case "polyline":
    case "polygon": {
      const v = nums(attr(n, "points") ?? "");
      const pts: Num2[] = [];
      for (let i = 0; i + 1 < v.length; i += 2) pts.push([v[i], v[i + 1]]);
      return [shape({ v: pts, i: pts.map(() => [0, 0]), o: pts.map(() => [0, 0]), c: n.tag === "polygon" })];
    }
  }
  return [];
}

type Paint = { fill: string | null; stroke: string | null; fo: number; so: number; op: number; w: number; lc: number; lj: number; rule: number };
const LC: Record<string, number> = { butt: 1, round: 2, square: 3 };
const LJ: Record<string, number> = { miter: 1, round: 2, bevel: 3 };

function trOf(n: XNode) {
  const t = attr(n, "transform");
  let p: Num2 = [0, 0], r = 0, s: Num2 = [100, 100];
  if (t) {
    // ghép ma trận rồi tách ra vị trí, xoay, co giãn (hình tĩnh của bộ icon không có skew)
    let m = [1, 0, 0, 1, 0, 0];
    const mul = (a: number[], b: number[]) => [a[0] * b[0] + a[2] * b[1], a[1] * b[0] + a[3] * b[1], a[0] * b[2] + a[2] * b[3], a[1] * b[2] + a[3] * b[3], a[0] * b[4] + a[2] * b[5] + a[4], a[1] * b[4] + a[3] * b[5] + a[5]];
    for (const [, fn, args] of t.matchAll(/(\w+)\s*\(([^)]*)\)/g)) {
      const v = nums(args);
      if (fn === "matrix") m = mul(m, v);
      else if (fn === "translate") m = mul(m, [1, 0, 0, 1, v[0], v[1] ?? 0]);
      else if (fn === "scale") m = mul(m, [v[0], 0, 0, v[1] ?? v[0], 0, 0]);
      else if (fn === "rotate") {
        const a = (v[0] * Math.PI) / 180, cx = v[1] ?? 0, cy = v[2] ?? 0;
        m = mul(mul(mul(m, [1, 0, 0, 1, cx, cy]), [Math.cos(a), Math.sin(a), -Math.sin(a), Math.cos(a), 0, 0]), [1, 0, 0, 1, -cx, -cy]);
      }
    }
    p = [m[4], m[5]];
    r = (Math.atan2(m[1], m[0]) * 180) / Math.PI;
    const sx = Math.hypot(m[0], m[1]);
    s = [sx * 100, ((m[0] * m[3] - m[1] * m[2]) / sx) * 100];
  }
  return { ty: "tr", p: st(rp(p)), a: st([0, 0]), s: st(rp(s)), r: st(r3(r)), o: st(100), sk: st(0), sa: st(0) };
}

// Gradient của file đang xuất (linearGradient, userSpaceOnUse; loader-2): id -> node. Gán lại ở đầu mỗi lần lottieOf.
let grads = new Map<string, XNode>();
/** Phần tử tô / nét bằng gradient thành thuộc tính gf / gs của Lottie; null nếu không phải gradient. */
function gradOf(v: string | null | undefined, color: string) {
  const n = grads.get(v?.match(/^url\(["']?#([^"')]+)/)?.[1] ?? "");
  if (!n) return null;
  const at = (k: string) => parseFloat(attr(n, k) ?? "0");
  const stops = n.children.filter((c) => c.tag === "stop").map((c) => ({ off: parseFloat(attr(c, "offset") ?? "0"), c: rgb(paint(attr(c, "stop-color"), color) ?? color), a: parseFloat(attr(c, "stop-opacity") ?? "1") }));
  // k: mỗi mốc màu [vị trí, r, g, b], rồi mỗi mốc độ mờ [vị trí, alpha].
  const k = [...stops.flatMap((x) => [x.off, ...x.c.slice(0, 3)]), ...stops.flatMap((x) => [x.off, x.a])];
  return { t: 1, s: st([at("x1"), at("y1")]), e: st([at("x2"), at("y2")]), g: { p: stops.length, k: st(k) } };
}

/** Màu, nét, độ mờ của phần tử (kế thừa từ cha, trừ độ mờ). */
function paintOf(n: XNode, color: string, inh: Paint): Paint {
  const num = (v: string | null | undefined, d: number) => (v == null ? d : parseFloat(v));
  return {
    fill: prop(n, "fill") !== null && prop(n, "fill") !== undefined ? paint(prop(n, "fill"), color) : inh.fill,
    stroke: prop(n, "stroke") !== null && prop(n, "stroke") !== undefined ? paint(prop(n, "stroke"), color) : inh.stroke,
    fo: num(prop(n, "fill-opacity"), inh.fo),
    so: num(prop(n, "stroke-opacity"), inh.so),
    op: num(prop(n, "opacity"), 1),
    w: num(prop(n, "stroke-width"), inh.w),
    lc: LC[prop(n, "stroke-linecap") ?? ""] ?? inh.lc,
    lj: LJ[prop(n, "stroke-linejoin") ?? ""] ?? inh.lj,
    rule: prop(n, "fill-rule") === "evenodd" ? 2 : prop(n, "fill-rule") === "nonzero" ? 1 : inh.rule,
  };
}

/** Một phần tử SVG thành nhóm Lottie. trim: thêm Trim Paths (vẽ nét) vào nhóm có nét. */
function group(n: XNode, color: string, inh: Paint, trim: ((stroked: boolean) => object | null) | null): object | null {
  const pt = paintOf(n, color, inh);
  const it: object[] = [];
  if (n.tag === "g") {
    for (const c of [...n.children].reverse()) {
      const g = group(c, color, { ...pt, op: 1 }, trim);
      if (g) it.push(g);
    }
  } else {
    it.push(...geometry(n));
    if (!it.length) return null;
    const t = trim?.(!!pt.stroke);
    if (t) it.push(t);
    const gs = gradOf(prop(n, "stroke"), color), gf = gradOf(prop(n, "fill"), color);
    if (pt.stroke) it.push({ ...(gs ? { ty: "gs", ...gs } : { ty: "st", c: st(rgb(pt.stroke)) }), o: st(r3(pt.so * 100)), w: st(pt.w), lc: pt.lc, lj: pt.lj, ml: 4 });
    if (pt.fill) it.push({ ...(gf ? { ty: "gf", ...gf } : { ty: "fl", c: st(rgb(pt.fill)) }), o: st(r3(pt.fo * 100)), r: pt.rule });
  }
  if (!it.length) return null;
  const tr = trOf(n);
  tr.o = st(r3(pt.op * 100));
  it.push(tr);
  return { ty: "gr", nm: attr(n, "data-part") ?? n.tag, it };
}

// ---------- chuyển động ----------
type Kf = { t: number; s: number[]; o?: object; i?: object };

// Ghép đoạn bằng easing bezier của Lottie thay cho từng khung 60 fps: mỗi chiều của đoạn [i, j] là đường Hermite bậc ba
// (tay nắm x cố định 1/3 và 2/3, nên bezier của Lottie trùng đúng đường đó), độ dốc hai đầu tìm bằng bình phương tối thiểu.
// Đoạn được nhận khi mọi mẫu bên trong lệch dưới tol; tham lam kéo dài đoạn tới hết mức. Lò xo cần vài đoạn, ease thường một đoạn.
type Seg = { m0: number[]; m1: number[] };
function fitSeg(ts: number[], vs: number[][], i: number, j: number, tolAt: (k: number) => number): Seg | null {
  const T = ts[j] - ts[i];
  const m0: number[] = [], m1: number[] = [];
  for (let d = 0; d < vs[i].length; d++) {
    const a = vs[i][d], b = vs[j][d];
    // v(u) - (a·h00 + b·h01) = M0·h10 + M1·h11: hai ẩn, giải hệ chuẩn 2x2.
    let s11 = 0, s12 = 0, s22 = 0, r1 = 0, r2 = 0;
    for (let k = i + 1; k < j; k++) {
      const u = (ts[k] - ts[i]) / T, u2 = u * u, u3 = u2 * u;
      const h10 = u3 - 2 * u2 + u, h11 = u3 - u2, base = a * (2 * u3 - 3 * u2 + 1) + b * (3 * u2 - 2 * u3);
      const y = vs[k][d] - base;
      s11 += h10 * h10; s12 += h10 * h11; s22 += h11 * h11; r1 += h10 * y; r2 += h11 * y;
    }
    // Ít hơn 2 mẫu bên trong (hệ suy biến): độ dốc hai đầu lấy theo sai phân của mẫu kề (đoạn 2 điểm thành đường thẳng).
    let M0 = ((vs[i + 1][d] - a) / (ts[i + 1] - ts[i])) * T;
    let M1 = ((b - vs[j - 1][d]) / (ts[j] - ts[j - 1])) * T;
    const det = s11 * s22 - s12 * s12;
    if (j - i > 2 && Math.abs(det) > 1e-9 * Math.max(1, s11 * s22)) {
      M0 = (r1 * s22 - r2 * s12) / det;
      M1 = (r2 * s11 - r1 * s12) / det;
    }
    const D = b - a;
    // Không đổi giá trị (D = 0) thì easing không chở được dao động: chỉ nhận đoạn đứng yên.
    if (Math.abs(D) < 1e-9) {
      if (Math.abs(M0) > 1e-9 || Math.abs(M1) > 1e-9) return null;
      M0 = M1 = 0;
    }
    for (let k = i + 1; k < j; k++) {
      const u = (ts[k] - ts[i]) / T, u2 = u * u, u3 = u2 * u;
      const v = a * (2 * u3 - 3 * u2 + 1) + b * (3 * u2 - 2 * u3) + M0 * (u3 - 2 * u2 + u) + M1 * (u3 - u2);
      if (Math.abs(v - vs[k][d]) > tolAt(k)) return null;
    }
    m0.push(Math.abs(D) < 1e-9 ? 0 : M0 / D);
    m1.push(Math.abs(D) < 1e-9 ? 0 : M1 / D);
  }
  return { m0, m1 };
}
// Chuyển động mới (kind "ky"): đường cong có thể trúng mọi mẫu 60 khung/giây mà vọt ra ở giữa hai mẫu (màn 120 Hz thấy giật).
// Nên chèn MID điểm thẳng hàng vào giữa hai mẫu, đúng cách web nối chúng, với sai số nới LOOSE lần; quãng đổi hình khoảng 1 ms (fast) thì luôn là
// đoạn riêng, không đường cong nào kéo qua. Chuyển động cũ giữ nguyên.
const MID = 3, LOOSE = 3;
let dense = false; // gán lại ở đầu mỗi lần lottieOf
function animated(times: number[], vals: number[][], tol: number) {
  if (vals.every((v) => v.every((x, j) => Math.abs(x - vals[0][j]) < 1e-6))) return st(vals[0].length === 1 ? vals[0][0] : vals[0]);
  const mid = (k: number) => dense && k % (MID + 1) > 0;
  if (dense) {
    const ts = times, vs = vals, at = (k: number) => [Math.floor(k / (MID + 1)), (k % (MID + 1)) / (MID + 1)];
    const idx = Array.from({ length: (ts.length - 1) * (MID + 1) + 1 }, (_, k) => at(k));
    times = idx.map(([n, u]) => (u ? ts[n] + (ts[n + 1] - ts[n]) * u : ts[n]));
    vals = idx.map(([n, u]) => (u ? vs[n].map((v, d) => v + (vs[n + 1][d] - v) * u) : vs[n]));
  }
  const tolAt = (k: number) => (mid(k) ? tol * LOOSE : tol);
  const fast = (n: number) => dense && (times[n] - times[n - 1]) * (MID + 1) < 0.12 && vals[n].some((v, d) => Math.abs(v - vals[n - 1][d]) * (MID + 1) > tol);
  const k: Kf[] = [];
  let i = 0;
  while (i < times.length - 1) {
    let j = i + 1, seg: Seg = fitSeg(times, vals, i, j, tolAt)!;
    for (let n = j + 1; n < times.length && fast(n) === fast(j); n++) {
      const f = fitSeg(times, vals, i, n, tolAt);
      if (!f) break;
      j = n;
      seg = f;
    }
    // Chiều đứng yên trong đoạn mượn easing của chiều đang chạy; mọi chiều cùng easing thì ghi một giá trị (lottie-web dùng x[0], y[0]).
    const moving = vals[i].map((v, d) => Math.abs(vals[j][d] - v) > 1e-9);
    const ref = Math.max(0, moving.indexOf(true));
    const oy = seg.m0.map((m, d) => r3((moving[d] ? m : seg.m0[ref]) / 3));
    const iy = seg.m1.map((m, d) => r3(1 - (moving[d] ? m : seg.m1[ref]) / 3));
    const one = oy.every((y) => y === oy[0]) && iy.every((y) => y === iy[0]);
    const ease = (x: number, ys: number[]) => (one ? { x: [x], y: [ys[0]] } : { x: ys.map(() => x), y: ys });
    k.push({ t: r3(times[i]), s: vals[i].map(r3), o: ease(0.333, oy), i: ease(0.667, iy) });
    i = j;
  }
  k.push({ t: r3(times[times.length - 1]), s: vals[vals.length - 1].map(r3) });
  return { a: 1, k };
}
// Sai số cho phép theo đơn vị của từng thuộc tính Lottie.
const TOL = { p: 0.0067, s: 0.15, r: 0.15, o: 0.5, trim: 0.2 };
const toFrame = (ms: number) => (ms / 1000) * FR;

function ks(o: Num2 | null, samples: Sample[], key: "root" | "up" | "part", lag: number, opacity: boolean) {
  const times = samples.map((s) => toFrame(s.t + lag));
  const vs = samples.map((s) => s[key]);
  const has = o && vs[0]?.length;
  const [ox, oy] = o ?? [0, 0];
  return {
    a: st([ox, oy, 0]),
    p: has ? animated(times, vs.map((v) => [ox + v[1], oy + v[2], 0]), TOL.p) : st([ox, oy, 0]),
    s: has ? animated(times, vs.map((v) => [v[3] * 100, v[4] * 100, 100]), TOL.s) : st([100, 100, 100]),
    r: has ? animated(times, vs.map((v) => [v[0]]), TOL.r) : st(0),
    // Nghiêng xiên: lottie-web áp skewFromAxis(-sk, sa) giữa co giãn và xoay, trùng thứ tự rotate, skewX, scale của web.
    ...(has && vs.some((v) => Math.abs(v[5]) > 1e-4) ? { sk: animated(times, vs.map((v) => [-v[5]]), TOL.r), sa: st(0) } : {}),
    o: opacity ? animated(times, samples.map((s) => [(s.op ?? 1) * 100]), TOL.o) : st(100),
  };
}

/**
 * Tạo Lottie JSON. color: màu thay cho currentColor (Lottie không có currentColor).
 * loop: thêm 1,2 giây nghỉ cuối để chạy lặp nhịp như Animated SVG (loader quay đều, không nghỉ).
 */
export function lottieOf(body: string, spec: KeyframeSpec, opts: { name: string; color: string; loop?: boolean }) {
  if (opts.loop) spec = loopSpec(spec);
  dense = spec.kind === "ky";
  const kids = parseSvgBody(body);
  grads = new Map(kids.flatMap((n) => (n.tag === "defs" ? n.children : [])).filter((n) => n.tag === "linearGradient").map((n) => [attr(n, "id") ?? "", n]));
  const color = opts.color;
  const anyLag = kids.some((n) => attr(n, "data-part") === "tint" || attr(n, "data-color") === "color-2");
  // Loader lặp liền vòng: không thêm khung nào sau vòng quay, nếu không sẽ khựng ở chỗ nối.
  const total = opts.loop && spec.spin ? spec.dur : spec.dur + (anyLag ? 50 : 0) + (opts.loop ? pauseOf(spec) : 0);
  const op = Math.ceil(toFrame(total));
  const base = { ddd: 0, sr: 1, st: 0, ip: 0, op, ao: 0 };
  const inh: Paint = { fill: color, stroke: null, fo: 1, so: 1, op: 1, w: 1, lc: 1, lj: 1, rule: 1 };
  const all = (ns: XNode[]): XNode[] => ns.flatMap((n) => [n, ...all(n.children)]);
  const masks = new Map(all(kids).filter((n) => n.tag === "mask").map((n) => [attr(n, "id"), n]));
  // Precomp bị cắt ở khung của nó: lớp gộp có dịch chỗ thì chừa lề một khung mỗi phía, hình ngoài khung dịch vào vẫn còn.
  const PAD = all(kids).some((n) => isLayer(n) && attr(n, "transform")) ? FRAME * SCALE : 0, W = FRAME * SCALE + 2 * PAD;
  const assets: object[] = [];
  const scaleAt = (p: number) => ({ ...base, ty: 3, ind: 1, nm: "scale", ks: { a: st([0, 0, 0]), p: st([p, p, 0]), s: st([SCALE * 100, SCALE * 100, 100]), r: st(0), o: st(100) } });
  const comp = (nodes: XNode[], from: Paint, masked: boolean) => {
    const id = `c${assets.length + 1}`, asset = { id, layers: [] as object[] };
    assets.push(asset);
    asset.layers = [...layersOf(nodes, from, PAD), ...(masked ? [frame] : [])];
    return id;
  };
  // Khung trong suốt phủ kín precomp bị khoét: lottie-web tính vùng mặt nạ theo hộp bao của nội dung mà không tính bề dày nét,
  // thiếu nó thì nét ngang, nét dọc (hộp dẹt) mất hẳn và nét sát mép hộp bị xén.
  const frame = { ...base, ty: 4, nm: "frame", ks: { a: st([0, 0, 0]), p: st([0, 0, 0]), s: st([100, 100, 100]), r: st(0), o: st(100) }, shapes: [{ ty: "gr", nm: "frame", it: [shape(rectBez(0, 0, W, W, 0, 0)), { ty: "fl", c: st([0, 0, 0, 1]), o: st(0), r: 1 }, { ty: "tr", p: st([0, 0]), a: st([0, 0]), s: st([100, 100]), r: st(0), o: st(100), sk: st(0), sa: st(0) }] }], bm: 0 };
  /** Các layer của một khung hình (cả icon hoặc một precomp), pad: lề của khung đó. */
  const layersOf = (nodes: XNode[], from: Paint, pad: number): object[] => {
    const layers: object[] = [];
    const nulls: object[] = [];
    const roots = new Map<string, number>();
    let next = 2;
    const place = (n: XNode, k: number, inh: Paint) => {
      if (n.tag === "mask") return; // vẽ ở matte của lớp dùng nó
      if (isLayer(n)) {
        const pt = paintOf(n, color, inh), inner = { ...pt, op: 1 };
        const mask = masks.get(/#([^"')]+)/.exec(attr(n, "mask") ?? "")?.[1] ?? "");
        if (!mask && pt.op === 1 && !attr(n, "transform")) return n.children.forEach((c) => place(c, k, inner));
        const tr = trOf(n), [x, y] = tr.p.k as Num2;
        const at = { a: st([PAD, PAD, 0]), p: st([r3(pad + x * SCALE), r3(pad + y * SCALE), 0]), s: st([...(tr.s.k as Num2), 100]), r: tr.r };
        const layer = (nodes: XNode[], from: Paint, nm: string, o: number, more: object) => layers.push({ ...base, ty: 0, ind: next++, refId: comp(nodes, from, "tt" in more), w: W, h: W, nm, ks: { ...at, o: st(o) }, ...more, bm: 0 });
        layer(n.children, inner, "group", r3(pt.op * 100), mask ? { tt: 3 } : {});
        if (mask) layer(mask.children, { ...inh, fill: "#000000", stroke: null }, "mask", 100, { td: 1 });
        return;
      }
      const plan = planFor(spec, {
        part: attr(n, "data-part"),
        color2: attr(n, "data-color") === "color-2" || n.children.some((c) => attr(c, "data-color") === "color-2"),
        bbox: () => bboxOf(n),
        stroked: strokedShapes(n, inh.stroke).length > 0,
      });
      // Mẫu 60 fps đầy đủ: animated() tự ghép thành ít đoạn easing.
      let samples = plan ? withRest(samplePlan(plan, spec.dur), spec, attr(n, "data-an") !== null) : [];
      const lag = plan?.lag ?? 0;
      // Trim Paths cho bộ phận vẽ nét (d của chính nó) hoặc preset draw (mọi nét bên trong).
      const trimOf = (stroked: boolean) => {
        // Nét tô (fill) không bị dashoffset ảnh hưởng trên web, nên Lottie cũng không cắt.
        if (!plan || !stroked || !(plan.dSelf || plan.dShapes)) return null;
        // dashoffset d > 0: còn đoạn [0, 1 - d]; d < 0 (vẽ từ đầu kia): còn đoạn [-d, 1].
        const at = samples.map((s) => toFrame(s.t + lag));
        const ds = samples.map((s) => s.d ?? 0);
        const clamp = (v: number) => Math.min(100, Math.max(0, v * 100));
        return { ty: "tm", s: animated(at, ds.map((d) => [clamp(-d)]), TOL.trim), o: st(0), m: 1, e: animated(at, ds.map((d) => [clamp(1 - d)]), TOL.trim) };
      };
      // Chi tiết chỉ hiện lúc động (data-an, hình tĩnh để opacity 0): độ mờ do layer quyết định.
      // Độ mờ vượt 100% so với lúc nghỉ (chấm mờ sáng rực lên): Lottie chặn độ mờ layer ở 100, nên đưa cả độ mờ gốc vào layer.
      const rest = parseFloat(attr(n, "opacity") ?? "1"), over = !!plan?.op && attr(n, "data-an") === null && rest < 1 && samples.some((s) => (s.op ?? 1) > 1.001);
      if (over) samples = samples.map((s) => ({ ...s, op: (s.op ?? 1) * rest }));
      const shown = plan?.op && (over || attr(n, "data-an") !== null) ? { ...n, attrs: n.attrs.filter(([a]) => a !== "opacity") } : n;
      const g = group(shown, color, inh, plan ? trimOf : null);
      if (!g) return;
      // Chuyển động gốc: phần tử có cùng chuyển động gốc (cùng tâm, cùng độ trễ) dùng chung một null layer; đứng yên thì gắn thẳng vào layer phóng.
      const rootKs = plan ? ks(plan.rootO, samples, "root", lag, false) : null;
      const rootKey = rootKs ? JSON.stringify(rootKs) : "";
      let parent = 1;
      if (rootKs && rootKey.includes('"a":1')) {
        parent = roots.get(rootKey) ?? 0;
        if (!parent) {
          parent = next++;
          roots.set(rootKey, parent);
          nulls.push({ ...base, ty: 3, ind: parent, parent: 1, nm: `motion ${roots.size}`, ks: rootKs });
        }
      }
      // Bộ phận mang (up): thêm một null layer dưới null gốc.
      const upKs = plan?.upO ? ks(plan.upO, samples, "up", lag, false) : null;
      const upKey = upKs ? `${parent}|${JSON.stringify(upKs)}` : "";
      if (upKs && upKey.includes('"a":1')) {
        let ind = roots.get(upKey) ?? 0;
        if (!ind) {
          ind = next++;
          nulls.push({ ...base, ty: 3, ind, parent, nm: `carrier ${roots.size + 1}`, ks: upKs });
          roots.set(upKey, ind);
        }
        parent = ind;
      }
      layers.push({ ...base, ty: 4, ind: next++, parent, nm: attr(n, "data-part") ?? `layer ${k + 1}`, ks: plan ? ks(plan.partO, samples, "part", lag, plan.op) : ks(null, [], "part", 0, false), shapes: [g], bm: 0 });
    };
    nodes.forEach((n, k) => place(n, k, from));
    layers.reverse(); // Lottie: layer đầu nằm trên cùng; SVG: phần tử sau nằm trên
    return [scaleAt(pad), ...layers, ...nulls];
  };
  const layers = layersOf(kids, inh, 0);
  return {
    v: "5.7.4",
    fr: FR,
    ip: 0,
    op,
    w: FRAME * SCALE,
    h: FRAME * SCALE,
    nm: opts.name,
    ddd: 0,
    assets,
    layers,
  };
}
