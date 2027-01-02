// Tìm chỗ hai vật rời nhau đâm vào nhau lúc chuyển động. Không mở trình duyệt: dựng lại đúng tư thế mà motion-runtime.ts đưa cho
// trình duyệt (khung đã rút gọn, nối thẳng giữa hai khung), đo khe mép tới mép theo hình học. Hai nhóm, mỗi dòng một ca:
//   1. Chỉ thấy ở màn 75, 90, 120, 144 Hz (ở 60 Hz quanh lúc đó vẫn cách từ 0,2 đơn vị): vật chạy liên tục bằng transform, còn khung đổi
//      dáng theo mốc rời nên chậm một khung hình. Cột cuối: "dáng trễ" là đổi sang dáng của 17 ms sau (hoặc trước) thì hết đâm,
//      "cử động" là hai vật chạm nhau trong khoảng giữa hai khung 60 Hz.
//   2. "chạm ở cả 60 Hz" (hoặc "sát ở 60 Hz" nếu khe ở đó còn 0 đến 0,2): đâm nhau ở mọi màn, sâu từ 0,15. Mỗi cặp một dòng cho mỗi lần
//      chạm, kèm khoảng ms. Nhiều ca là cố ý (hai mảnh của một hình, vật chui sau vật, bút chạm nét) nên phải nhìn hình mới kết luận.
// node --experimental-strip-types --no-warnings scripts/motion-vat/dam.ts <tên,tên | tệp .mjs> [--tu-do] [--khe60 0.2] [--chi-tan-so] [--lau]
//   --khe60 0.05  nhóm 1 tính cả ca vốn đi sát nhau ở 60 Hz;  --chi-tan-so  bỏ nhóm 2
//   --lau         nhóm 2 thêm cặp chạm nhau từ 20% số khung (mặc định bỏ: vốn là một vật, tờ giấy lật, vạch gạch tựa vào hình)
// Cột: tên, bản, style, ms, Hz, độ sâu, hai bộ phận, khe nhỏ nhất ở 60 Hz quanh đó (17 ms mỗi bên), loại.
// Không đo: nét bị mặt nạ khoét đúng chỗ chạm, hai phần chạm nhau sẵn lúc nghỉ (thân và cánh mũi, dấu nằm trên mảng nền Duo), bộ phận ẩn.
// Các dáng thay nhau của một vật (o0, o1, o2... có track op) tính là một vật.
import path from "node:path";
import { pathToFileURL } from "node:url";
import { planFor, samplePlan, simplify, type KeyframeSpec, type Plan, type Sample, type Track } from "../../src/lib/motion-core.ts";
import { pathBeziers } from "../../src/lib/motion-lottie.ts";
import { attr, bboxOf, isLayer, parseSvgBody, strokedShapes, type XNode } from "../../src/lib/svg-node.ts";
import { flatten, inside } from "../lib/atoms.ts";
import { mat, mul, type M, type P } from "./geo.ts";

const HZ = [75, 90, 120, 144], GAN = 17, SAI = 0.01, XA = 9, NGHI = 0.05, DINH = 0.2, SAU60 = 0.15, CHI = process.argv.includes("--chi-tan-so"), LAU = process.argv.includes("--lau");
/** Ở 60 Hz phải cách nhau từ chừng này mới coi là "không thấy"; đổi bằng --khe60 0.05 để xem cả ca vốn đi sát nhau. */
const KHE60 = process.argv.includes("--khe60") ? Number(process.argv[process.argv.indexOf("--khe60") + 1]) : 0.2;
const DV: M = [1, 0, 0, 1, 0, 0];
const prop = (n: XNode, k: string) => new RegExp(`(?:^|;)\\s*${k}\\s*:\\s*([^;]+)`).exec(attr(n, "style") ?? "")?.[1]?.trim() ?? attr(n, k);
/** Thuộc tính transform thành ma trận. */
function matOf(s: string | null): M {
  let m = DV;
  for (const [, f, a] of (s ?? "").matchAll(/(\w+)\(([^)]*)\)/g)) {
    const v = (a.match(/-?(?:\d*\.\d+|\d+)/g) ?? []).map(Number);
    if (f === "matrix") m = mul(m, v as M);
    else if (f === "translate") m = mul(m, [1, 0, 0, 1, v[0], v[1] ?? 0]);
    else if (f === "scale") m = mul(m, [v[0], 0, 0, v[1] ?? v[0], 0, 0]);
    else if (f === "rotate") m = mul(m, mat([v[0], 0, 0, 1, 1, 0], [v[1] ?? 0, v[2] ?? 0]));
  }
  return m;
}
const vong = (cx: number, cy: number, rx: number, ry: number): P[] => Array.from({ length: 49 }, (_, i) => [cx + rx * Math.cos((i * Math.PI) / 24), cy + ry * Math.sin((i * Math.PI) / 24)]);
/** Các đường gấp khúc của một hình; đoạn thẳng chỉ giữ hai đầu. */
function duongOf(n: XNode): P[][] {
  const f = (k: string) => Number(attr(n, k) ?? 0);
  if (n.tag === "path") return pathBeziers(attr(n, "d") ?? "").map((b) => {
    // Đường khép kín: đoạn cuối về điểm đầu có thể là cung (chữ S hay C cuối cùng), không phải đoạn thẳng.
    const d = flatten(b.c ? { ...b, v: [...b.v, b.v[0]], i: [...b.i, b.i[0]], o: [...b.o, [0, 0]] } : b, 8);
    return d.filter((p, i) => { const a = d[i - 1], c = d[i + 1]; return !a || !c || Math.abs((p[0] - a[0]) * (c[1] - a[1]) - (p[1] - a[1]) * (c[0] - a[0])) > 1e-7 || (p[0] - a[0]) * (c[0] - p[0]) + (p[1] - a[1]) * (c[1] - p[1]) < 0; });
  });
  if (n.tag === "circle") return [vong(f("cx"), f("cy"), f("r"), f("r"))];
  if (n.tag === "ellipse") return [vong(f("cx"), f("cy"), f("rx"), f("ry"))];
  if (n.tag === "line") return [[[f("x1"), f("y1")], [f("x2"), f("y2")]]];
  if (n.tag === "rect") {
    const x = f("x"), y = f("y"), w = f("width"), h = f("height"), r = Math.min(f("rx") || f("ry"), w / 2, h / 2);
    const g = ([[x + w - r, y + h - r], [x + r, y + h - r], [x + r, y + r], [x + w - r, y + r]] as P[]).flatMap(([cx, cy], q) => Array.from({ length: r ? 9 : 1 }, (_, i) => [cx + r * Math.cos(((q + i / 8) * Math.PI) / 2), cy + r * Math.sin(((q + i / 8) * Math.PI) / 2)] as P));
    return [[...g, g[0]]];
  }
  if (n.tag === "polyline" || n.tag === "polygon") {
    const v = (attr(n, "points") ?? "").match(/-?(?:\d*\.\d+|\d+)/g)?.map(Number) ?? [], p = Array.from({ length: v.length / 2 }, (_, i) => [v[2 * i], v[2 * i + 1]] as P);
    return [n.tag === "polygon" ? [...p, p[0]] : p];
  }
  return [];
}

/** Một phần tử nhận chuyển động. */
type Dong = { plan: Plan | null; keep: Sample[]; ten: string; goc: M; an: boolean; baseOp: number; dur: number };
/** Một hình: đường, tô hay không, nửa bề dày nét, mặt nạ bọc nó. */
type Hinh = { dong: Dong; trong: M; lop: M; duong: P[][]; dai: number; to: boolean; nua: number; che: string[]; den: boolean };
type Ke = { stroke: string | null; fill: string | null; sw: string | null; lop: M; che: string[]; mask: string | null };

function docIcon(body: string, spec: KeyframeSpec) {
  const hinh: Hinh[] = [], lo = new Map<string, Hinh[]>();
  const ke = (n: XNode, k: Ke): Ke => ({ ...k, stroke: prop(n, "stroke") ?? k.stroke, fill: prop(n, "fill") ?? k.fill, sw: prop(n, "stroke-width") ?? k.sw });
  const la = (n: XNode, k: Ke, dong: Dong, trong: M) => {
    const q = ke(n, k);
    if (parseFloat(prop(n, "opacity") ?? "1") === 0 && trong !== DV) return;
    const duong = duongOf(n), to = (q.fill ?? "#000") !== "none", net = !!q.stroke && q.stroke !== "none";
    if (duong.length && (to || net)) {
      const h: Hinh = { dong, trong, lop: k.lop, duong, dai: duong.flatMap((d) => d.slice(1).map((p, i) => Math.hypot(p[0] - d[i][0], p[1] - d[i][1]))).reduce((a, b) => a + b, 0), to, nua: net ? parseFloat(q.sw ?? "1") / 2 : 0, che: k.che, den: [to ? q.fill : null, net ? q.stroke : null].some((c) => c === "#000" || c === "black" || c === "#000000") };
      if (k.mask) lo.set(k.mask, [...(lo.get(k.mask) ?? []), h]);
      else hinh.push(h);
    }
    for (const c of n.children) la(c, q, dong, mul(trong, matOf(attr(c, "transform"))));
  };
  const di = (ns: XNode[], k: Ke) => ns.forEach((n) => {
    if (n.tag === "defs") return;
    if (n.tag === "mask") return di(n.children, { ...ke(n, k), mask: attr(n, "id") });
    if (isLayer(n)) {
      const m = /url\(#([^)]+)\)/.exec(prop(n, "mask") ?? "")?.[1];
      return di(n.children, { ...ke(n, k), lop: mul(k.lop, matOf(attr(n, "transform"))), che: m ? [...k.che, m] : k.che });
    }
    const part = attr(n, "data-part"), an = attr(n, "data-an") !== null, op = an ? 1 : parseFloat(attr(n, "opacity") ?? "1");
    const plan = planFor(spec, { part, color2: attr(n, "data-color") === "color-2" || n.children.some((c) => attr(c, "data-color") === "color-2"), bbox: () => bboxOf(n), stroked: strokedShapes(n, k.stroke).length > 0, opacity: op });
    const dong: Dong = { plan, keep: plan ? simplify(samplePlan(plan, spec.dur)) : [], ten: part ?? `tĩnh ${hinh.length}`, goc: matOf(attr(n, "transform")), an: an && !plan?.op, baseOp: op, dur: spec.dur };
    la(n, k, dong, DV);
  });
  di(parseSvgBody(body), { stroke: null, fill: null, sw: null, lop: DV, che: [], mask: null });
  // Dáng thay nhau: bộ phận đánh số cùng chữ đầu, có track op chỉ bật tắt trong 2 ms trở xuống.
  const batTat = (p: string) => { const t = spec.parts?.[p]?.op as Track | undefined; return !!t && t.slice(1).every(([ms, v], i) => v === t[i][1] || ms - t[i][0] <= 2); };
  const dem = new Map<string, Set<string>>(), goc = (p: string) => p.replace(/\d+$/, "");
  for (const { dong: { ten } } of hinh) if (/\d$/.test(ten) && batTat(ten)) dem.set(goc(ten), (dem.get(goc(ten)) ?? new Set()).add(ten));
  const vat = new Map<string, Hinh[]>();
  for (const h of hinh) { const t = h.dong.ten, v = (dem.get(goc(t))?.size ?? 0) > 1 && batTat(t) ? goc(t) + "*" : t; vat.set(v, [...(vat.get(v) ?? []), h]); }
  return { vat, lo };
}

type Dang = { m: M; d: number; op: number };
/** Tư thế đúng như trình duyệt: nối thẳng từng số giữa hai khung đã giữ. */
function dangAt(g: Dong, t0: number): Dang {
  const p = g.plan;
  if (!p) return { m: g.goc, d: 0, op: g.an ? 0 : g.baseOp > 0 ? 1 : 0 };
  const t = Math.min(g.dur, Math.max(0, t0 - p.lag)), K = g.keep;
  let i = 1; while (i < K.length - 1 && K[i].t < t) i++;
  const a = K[i - 1], b = K[i], u = (t - a.t) / (b.t - a.t || 1), noi = (x: number[], y: number[]) => x.map((v, j) => v + (y[j] - v) * u), so = (x: number | null, y: number | null, k: number) => (x === null ? k : x + (y! - x) * u);
  const coTf = p.rootTf || p.part || p.op;
  return { m: coTf ? mul(mat(noi(a.root, b.root), p.rootO), mul(mat(noi(a.up, b.up), p.upO), mat(noi(a.part, b.part), p.partO))) : g.goc, d: so(a.d, b.d, 0), op: g.an ? 0 : p.op ? so(a.op, b.op, 1) / (g.baseOp || 1) : g.baseOp > 0 ? 1 : 0 };
}
type Dat = { D: P[][]; to: boolean; nua: number; hop: [number, number, number, number]; h: Hinh };
/** Đặt hình vào chỗ ở lúc t, cắt phần nét đang ẩn. */
function datAt(h: Hinh, g: Dang): Dat | null {
  const m = mul(mul(h.lop, g.m), h.trong), tu = h.to ? 0 : Math.max(0, -g.d) * h.dai, den = h.to ? h.dai : Math.min(1, 1 - g.d) * h.dai;
  if (den - tu < 1e-4) return null;
  let s = 0; const D: P[][] = [];
  for (const d of h.duong) {
    const o: P[] = [];
    if (tu <= 0 && den >= h.dai) o.push(...d);
    else for (let i = 1; i < d.length; i++) {
      const [a, b] = [d[i - 1], d[i]], l = Math.hypot(b[0] - a[0], b[1] - a[1]), x = Math.max(0, tu - s), y = Math.min(l, den - s); s += l;
      if (y <= x || !l) continue;
      const q = (z: number): P => [a[0] + ((b[0] - a[0]) * z) / l, a[1] + ((b[1] - a[1]) * z) / l];
      if (!o.length) o.push(q(x));
      o.push(q(y));
    }
    if (o.length) D.push(o.map(([x, y]) => [m[0] * x + m[2] * y + m[4], m[1] * x + m[3] * y + m[5]]));
  }
  if (!D.length) return null;
  const hop: Dat["hop"] = [1e4, 1e4, -1e4, -1e4];
  for (const d of D) for (const [x, y] of d) { if (x < hop[0]) hop[0] = x; if (y < hop[1]) hop[1] = y; if (x > hop[2]) hop[2] = x; if (y > hop[3]) hop[3] = y; }
  return { D, to: h.to, nua: h.nua * Math.sqrt(Math.abs(m[0] * m[3] - m[1] * m[2])), hop, h };
}
const trongHinh = (p: P, a: Dat) => a.D.reduce((c, d) => c !== inside(p, d), false);
/** Từ điểm tới đường gần nhất: [khoảng cách, điểm gần nhất]. */
function toiDuong([x, y]: P, D: P[][]): [number, P] {
  let n = 1e9, q: P = [0, 0];
  for (const d of D) for (let i = d.length > 1 ? 1 : 0; i < d.length; i++) {
    const a = d[Math.max(0, i - 1)], b = d[i], e = b[0] - a[0], f = b[1] - a[1], l = e * e + f * f, u = l ? Math.max(0, Math.min(1, ((x - a[0]) * e + (y - a[1]) * f) / l)) : 0, X = a[0] + e * u, Y = a[1] + f * u, z = (X - x) ** 2 + (Y - y) ** 2;
    if (z < n) { n = z; q = [X, Y]; }
  }
  return [Math.sqrt(n), q];
}
const cat = (a: P, b: P, c: P, d: P) => { const k = (p: P, q: P, r: P) => (q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0]); return k(a, b, c) * k(a, b, d) < 0 && k(c, d, a) * k(c, d, b) < 0; };
type Khe = { k: number; a: P; b: P; A: Dat; B: Dat };
/** Khe mép tới mép của hai hình; âm là chồng lên nhau. */
function kheOf(A: Dat, B: Dat): Khe | null {
  const day = A.nua + B.nua, xa = Math.hypot(Math.max(0, A.hop[0] - B.hop[2], B.hop[0] - A.hop[2]), Math.max(0, A.hop[1] - B.hop[3], B.hop[1] - A.hop[3]));
  if (xa - day > 0.6) return null;
  let r: Khe = { k: 1e9, a: [0, 0], b: [0, 0], A, B };
  const thu = (X: Dat, Y: Dat, doi: boolean) => { for (const d of X.D) for (const p of d) { const [n, q] = toiDuong(p, Y.D), z = Y.to && trongHinh(p, Y) ? -n : n; if (z < r.k) r = { k: z, a: doi ? q : p, b: doi ? p : q, A, B }; } };
  thu(A, B, false); thu(B, A, true);
  if (r.k > 0) for (const d of A.D) for (let i = 1; i < d.length; i++) for (const e of B.D) for (let j = 1; j < e.length; j++) if (r.k > 0 && cat(d[i - 1], d[i], e[j - 1], e[j])) r = { k: 0, a: d[i], b: d[i], A, B };
  return { ...r, k: r.k - day };
}

export type Ca = { ms: number; hz: number; sau: number; a: string; b: string; khe60: number; tre: boolean; /** nhóm 2: khoảng ms hai vật chạm nhau */ suot?: [number, number] };
export function damOf(body: string, spec: KeyframeSpec): Ca[] {
  const { vat, lo } = docIcon(body, spec), V = [...vat], nho = new Map<Hinh, Map<number, Dang>>();
  const dang = (h: Hinh, t: number) => { let m = nho.get(h); if (!m) nho.set(h, (m = new Map())); let g = m.get(t); if (!g) m.set(t, (g = dangAt(h.dong, t))); return g; };
  /** Hình đang hiện của một vật ở lúc t; tv: lấy dáng nào đang bật ở lúc tv. */
  const hien = (hs: Hinh[], t: number, tv = t) => hs.filter((h) => dang(h, tv).op >= 0.5).flatMap((h) => datAt(h, dang(h, t)) ?? []);
  // Chỗ chạm nằm trong lỗ khoét của mặt nạ thì mắt không thấy chạm.
  const biKhoet = (X: Dat, p: P, t: number) => X.h.che.some((id) => (lo.get(id) ?? []).some((h) => { if (!h.den || dang(h, t).op < 0.5) return false; const d = datAt(h, dang(h, t)); return !!d && ((d.to && trongHinh(p, d)) || toiDuong(p, d.D)[0] < d.nua); }));
  const giua = (X: Dat, p: P, q: P): P => { const l = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1, n = Math.min(X.nua, l); return [p[0] + ((q[0] - p[0]) / l) * n, p[1] + ((q[1] - p[1]) / l) * n]; };
  const nhoNhat = (X: Dat[], Y: Dat[]): Khe | null | undefined => { if (!X.length || !Y.length) return undefined; let r: Khe | null = null; for (const a of X) for (const b of Y) { const k = kheOf(a, b); if (k && (!r || k.k < r.k)) r = k; } return r; };
  const khung = (hz: number) => Array.from({ length: Math.ceil((spec.dur * hz) / 1000 - 1e-9) }, (_, i) => (i * 1000) / hz);
  const tatCa = new Map<number, Dat[][]>(), canh = (t: number) => { let c = tatCa.get(t); if (!c) tatCa.set(t, (c = V.map(([, hs]) => hien(hs, t)))); return c; };
  const ra: Ca[] = [], F60 = khung(60);
  for (let i = 0; i < V.length; i++) for (let j = i + 1; j < V.length; j++) {
    // Hai dãy dáng cùng một bộ phận mang (`up`) là các khúc nối nhau của một vật (mép bản đồ ghép từ ba khúc).
    const [u, v] = [i, j].map((x) => (V[x][0].endsWith("*") ? V[x][1][0].dong.plan?.part?.up : undefined));
    if (u && u === v) continue;
    const luu = new Map<number, number | undefined>();
    const k60 = (t: number) => { if (!luu.has(t)) { const c = canh(t), r = nhoNhat(c[i], c[j]); luu.set(t, r === undefined ? undefined : r ? r.k : XA); } return luu.get(t); };
    if ([0, 5, spec.dur - 5, spec.dur].some((t) => (k60(t) ?? XA) < NGHI)) continue;
    let ca: Ca | null = null;
    const cac: Ca[] = [], chung: Ca[] = [];
    for (const hz of CHI ? HZ : [60, ...HZ]) for (const t of khung(hz)) {
      const c = canh(t), r = nhoNhat(c[i], c[j]);
      if (!r || r.k > -SAI) continue;
      const gan = F60.filter((x) => Math.abs(x - t) <= GAN).map(k60).filter((x): x is number => x !== undefined);
      const khe60 = Math.min(...gan), nhom2 = khe60 < KHE60;
      if (!gan.length || (nhom2 ? CHI || r.k > -SAU60 : hz === 60)) continue;
      if (biKhoet(r.A, giua(r.B, r.b, r.a), t) || biKhoet(r.B, giua(r.A, r.a, r.b), t)) continue;
      if (nhom2) { chung.push({ ms: t, hz, sau: -r.k, a: V[i][0], b: V[j][0], khe60, tre: false }); continue; }
      const tre = [GAN, -GAN].some((e) => { const q = nhoNhat(hien(V[i][1], t, t + e), hien(V[j][1], t, t + e)); return q === null || (!!q && q.k > Math.max(0, r.k + 0.1)); });
      ca = { ms: t, hz, sau: -r.k, a: V[i][0], b: V[j][0], khe60, tre };
      const cu = cac.find((x) => Math.abs(x.ms - t) <= GAN);
      if (!cu) cac.push(ca); else if (ca.sau > cu.sau) Object.assign(cu, ca);
    }
    if (!cac.length && !chung.length) continue;
    // Chạm nhau ở nhiều khung 60 Hz thì vốn là một vật hoặc chồng lên nhau theo ý (tờ giấy lật, vạch gạch tựa vào hình).
    const ca60 = F60.map(k60).filter((x): x is number => x !== undefined), dinh = ca60.filter((x) => x < NGHI).length / ca60.length;
    if (dinh < DINH) ra.push(...cac);
    if (dinh >= DINH && !LAU) continue;
    // Gom các khung liền nhau thành một lần chạm, giữ khung sâu nhất.
    chung.sort((a, b) => a.ms - b.ms);
    for (const x of chung) { const cu = ra.at(-1); if (cu?.suot && cu.a === x.a && cu.b === x.b && x.ms - cu.suot[1] <= 2 * GAN) { const s: [number, number] = [cu.suot[0], x.ms]; if (x.sau > cu.sau + 0.005) Object.assign(cu, x); cu.khe60 = Math.min(cu.khe60, x.khe60); cu.suot = s; } else ra.push({ ...x, suot: [x.ms, x.ms] }); }
  }
  return ra.sort((a, b) => +!!a.suot - +!!b.suot || b.sau - a.sau);
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  const a = process.argv.slice(2), R = path.resolve(import.meta.dirname, "../.."), BAN = a.includes("--tu-do") ? "ky-td" : "ky";
  const ten = a.filter((x, i) => !x.startsWith("--") && a[i - 1] !== "--khe60").join(",").split(/[\s,]+/).filter(Boolean);
  let so = 0, so2 = 0;
  for (const n of ten) {
    const tep = n.endsWith(".mjs") ? path.resolve(n) : path.join(R, "motion", BAN, `${n}.mjs`);
    try {
      const K = (await import(pathToFileURL(tep).href)).default as { ve: Record<string, string>; spec: KeyframeSpec };
      const c = ["outline", "fill-duo"].flatMap((st) => damOf(K.ve[st], K.spec).map((x) => ({ st, ...x })));
      if (c.some((x) => !x.suot)) so++;
      if (c.some((x) => x.suot)) so2++;
      for (const x of c) console.log([path.basename(n, ".mjs"), path.basename(path.dirname(tep)), x.st, `${x.ms.toFixed(1)} ms`, `${x.hz} Hz`, `sâu ${x.sau.toFixed(2)}`, `${x.a} / ${x.b}`, `60 Hz khe ${x.khe60 >= XA ? "xa" : x.khe60.toFixed(2)}`, x.suot ? `${x.khe60 < 0 ? "chạm ở cả" : "sát ở"} 60 Hz, ${x.suot.map((t) => t.toFixed(0)).join(" đến ")} ms` : x.tre ? "dáng trễ" : "cử động"].join("\t"));
    } catch (e) { console.log(`${n}\t${BAN}\tlỗi: ${(e as Error).message}`); process.exitCode = 1; }
  }
  console.error(`${so} trên ${ten.length} icon có ca đâm`);
  if (!CHI) console.error(`${so2} icon có ca chạm ở cả 60 Hz (nhìn hình mới biết lỗi hay cố ý)`);
}
