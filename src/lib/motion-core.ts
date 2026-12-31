// Lõi chuyển động dùng chung cho website (motion-keyframes.ts) và bản xuất Animated SVG (motion-export.ts).
// Không phụ thuộc DOM: phần tử được mô tả qua ElInfo (nhãn bộ phận, có lớp color-2 không, hộp bao).
//
// Track: [ms, giá trị, easing của đoạn tới mốc sau]. Easing:
//   null           tuyến tính
//   "x1,y1,x2,y2"  cubic-bezier
//   "s<bounce>"    lò xo (bounce 0 đến 0,95, như spring(duration, bounce) của Apple / Motion): đi từ giá trị
//                  này tới giá trị mốc sau, vượt quá rồi dao động tắt dần, dừng đúng mốc sau. Thời lượng do
//                  khoảng cách hai mốc quyết định. Nguồn viết "spring:<tên>", build đổi theo motion/springs.json.

export type Track = [number, number, string | null][];
/** up: tên bộ phận mang bộ phận này (lỗ khoá trên thân, nhãn trên chai): đi theo mọi biến đổi của nó rồi mới tới động tác riêng. Một cấp.
 * o: gốc biến đổi, "vb x y" (toạ độ viewBox) hoặc "fb x% y%" (hộp của chính phần tử). */
export type PartSpec = { o: string; [track: string]: Track | string };
/** PartSpec.deu: hình đều, quay thêm chừng ấy độ (quanh o) thì trùng hình cũ, ví dụ "72" cho sao 5 cánh; rê chuột lại sẽ nối theo góc gần nhất. */
/** lag2: lớp color-2 chạy trễ (preset); draw: vẽ lại mọi nét bằng track d của root (preset). */
const META = (k: string) => k === "o" || k === "up" || k === "deu";
export type KeyframeSpec = {
  dur: number;
  src?: string;
  kind?: string;
  root?: PartSpec;
  parts?: Record<string, PartSpec>;
  tint?: string;
  lag2?: boolean;
  draw?: boolean;
  /** Thu biên độ (0 đến 1) để chuyển động không ra khỏi khung 24 x 24: xoay, dịch nhân fit; scale lệch khỏi 1 nhân fit. motion/fit.json, npm run motion:clip. */
  fit?: number;
  /** Chỉ dùng spec này ở các style này (kiểu nhấn chỉ ở style bị yếu, 17/12/2026); style khác dùng `else` (keyframe thấp hơn lúc gộp) hoặc preset, kèm hệ số fit của icon. */
  styles?: string[];
  else?: KeyframeSpec;
  /** Icon xoay trọn vòng để báo đang tải (loader): khi lặp thì quay đều, không nghỉ giữa hai lượt (22/12/2026). Một lượt (hover, click) vẫn theo easing của track. */
  spin?: boolean;
  /** Hình được ghép từ nhiều mảnh hoặc đổi bộ phận giữa chừng (mắt nhắm, trang sách, sóng cờ): nối dáng ngang chừng sẽ rách hoặc nhoè, nên rê chuột lại lúc đang chạy thì để chạy nốt lượt đó. */
  tron?: boolean;
};

/** Nghỉ giữa hai lượt khi chạy lặp (ms). */
export const PAUSE = 1200;
export const pauseOf = (spec: KeyframeSpec) => (spec.spin ? 0 : PAUSE);

const steady = new WeakMap<KeyframeSpec, KeyframeSpec>();
const evenly = (p: PartSpec) =>
  Object.fromEntries(Object.entries(p).map(([k, tr]) => [k, k.startsWith("r") ? (tr as Track).map(([t, v]) => [t, v, null]) : tr])) as PartSpec;
/** Spec dùng khi lặp: loader (spin) bỏ easing của track xoay để vòng nối vòng không khựng; icon khác giữ nguyên. */
export function loopSpec(spec: KeyframeSpec): KeyframeSpec {
  if (!spec.spin) return spec;
  let s = steady.get(spec);
  if (!s) {
    s = { ...spec };
    if (spec.root) s.root = evenly(spec.root);
    if (spec.parts) s.parts = Object.fromEntries(Object.entries(spec.parts).map(([k, p]) => [k, evenly(p)]));
    steady.set(spec, s);
  }
  return s;
}

const fitted = new WeakMap<KeyframeSpec, Map<number, KeyframeSpec>>();
/** Spec có hệ số thu biên độ (giữ cùng một object cho cùng spec và hệ số, để bộ nhớ đệm khung hình còn dùng được). */
export function withFit(spec: KeyframeSpec, fit: number | undefined): KeyframeSpec {
  if (!fit || fit >= 1) return spec;
  let m = fitted.get(spec);
  if (!m) fitted.set(spec, (m = new Map()));
  let f = m.get(fit);
  if (!f) m.set(fit, (f = { ...spec, fit }));
  return f;
}

export const LAG = 50; // lớp màu phụ chạy trễ
export const FPS = 60;

function bezier(e: string, x: number) {
  const [x1, y1, x2, y2] = e.split(",").map(Number);
  let lo = 0,
    hi = 1,
    t = x;
  for (let i = 0; i < 30; i++) {
    t = (lo + hi) / 2;
    const bx = 3 * (1 - t) ** 2 * t * x1 + 3 * (1 - t) * t ** 2 * x2 + t ** 3;
    if (bx < x) lo = t;
    else hi = t;
  }
  return 3 * (1 - t) ** 2 * t * y1 + 3 * (1 - t) * t ** 2 * y2 + t ** 3;
}

// Lò xo tắt dần chuẩn hoá: tỉ số tắt dần z = 1 - bounce, tần số riêng 1. Thời gian lắng (biên độ còn 1%)
// được co vào đúng đoạn [0, 1]; 20% cuối nhân dần về 0 để dừng đúng giá trị đích, không giật.
const settleCache = new Map<number, number>();
function settle(z: number) {
  let ts = settleCache.get(z);
  if (ts === undefined) {
    if (z < 1) ts = Math.log(1 / Math.sqrt(1 - z * z) / 0.01) / z;
    else for (ts = 1; (1 + ts) * Math.exp(-ts) > 0.01; ts += 0.01);
    settleCache.set(z, ts);
  }
  return ts;
}
export function springEase(bounce: number, x: number) {
  if (x <= 0) return 0;
  if (x >= 1) return 1;
  const z = Math.min(1, Math.max(0.05, 1 - bounce));
  const t = x * settle(z);
  let err: number;
  if (z < 1) {
    const wd = Math.sqrt(1 - z * z);
    err = Math.exp(-z * t) * (Math.cos(wd * t) + (z / wd) * Math.sin(wd * t));
  } else err = (1 + t) * Math.exp(-t);
  const w = x < 0.8 ? 1 : 0.5 + 0.5 * Math.cos((Math.PI * (x - 0.8)) / 0.2);
  return 1 - err * w;
}

export function ease(e: string | null, x: number) {
  if (!e) return x;
  if (e[0] === "s") return springEase(parseFloat(e.slice(1)), x);
  return bezier(e, x);
}

export function value(track: Track, t: number) {
  if (t <= track[0][0]) return track[0][1];
  for (let i = 0; i < track.length - 1; i++) {
    const [t0, v0, e] = track[i],
      [t1, v1] = track[i + 1];
    if (t <= t1)
      return t1 === t0 ? v1 : v0 + (v1 - v0) * ease(e, (t - t0) / (t1 - t0));
  }
  return track[track.length - 1][1];
}

export type State = {
  r: number;
  tx: number;
  ty: number;
  sx: number;
  sy: number;
  d: number | null;
  op: number | null;
  /** nghiêng xiên theo trục x (độ), như skewX */
  k: number;
};
/** Cộng dồn các track: r*, tx*, ty*, k* cộng; s, s2* nhân hai trục; sx*, sy* nhân một trục; d, op lấy thẳng. */
export function stateAt(spec: PartSpec, t: number): State {
  const s: State = { r: 0, tx: 0, ty: 0, sx: 1, sy: 1, d: null, op: null, k: 0 };
  for (const [key, tr] of Object.entries(spec)) {
    if (META(key)) continue;
    const v = value(tr as Track, t);
    if (key === "op") s.op = v;
    else if (key === "d") s.d = v;
    else if (key.startsWith("k")) s.k += v;
    else if (key.startsWith("r")) s.r += v;
    else if (key.startsWith("tx")) s.tx += v;
    else if (key.startsWith("ty")) s.ty += v;
    else if (key === "s" || key.startsWith("s2")) {
      s.sx *= v;
      s.sy *= v;
    } else if (key.startsWith("sx")) s.sx *= v;
    else if (key.startsWith("sy")) s.sy *= v;
  }
  return s;
}

export type Box = { x: number; y: number; width: number; height: number };
/** Mô tả một phần tử con trực tiếp của <svg>. */
/** opacity: độ mờ gốc của phần tử (thuộc tính opacity); animation độ mờ nhân với nó, không đè lên. */
/** stroked: phần tử có nét (stroke). false: track d của bộ phận đổi thành hiện dần + phóng to (dashoffset không tác dụng lên vùng tô). */
export type ElInfo = {
  part: string | null;
  color2: boolean;
  bbox: () => Box;
  opacity?: number;
  stroked?: boolean;
};

export type Plan = {
  root?: PartSpec;
  part?: PartSpec;
  up?: PartSpec;
  lag: number;
  rootO: [number, number] | null;
  partO: [number, number] | null;
  upO: [number, number] | null;
  /** root có track biến đổi hình (không chỉ d / op) */
  rootTf: boolean;
  /** d của chính phần tử (bộ phận) hay của mọi nét bên trong (preset draw) */
  dSelf: boolean;
  dShapes: boolean;
  op: boolean;
  baseOp: number;
  /** track d của bộ phận trên phần tử tô: d thành độ mờ (1 - |d|) và phóng 0,6 đến 1 */
  reveal: boolean;
  /** hệ số thu biên độ (spec.fit) */
  fit: number;
};

function originOf(o: string, el: ElInfo): [number, number] {
  const [kind, x, y] = o.split(" ");
  if (kind === "vb") return [parseFloat(x), parseFloat(y)];
  const b = el.bbox();
  return [
    b.x + (b.width * parseFloat(x)) / 100,
    b.y + (b.height * parseFloat(y)) / 100,
  ];
}

/** Phần tử này chạy gì: root (cả icon), bộ phận (theo data-part, lớp tint theo spec.tint), trễ bao nhiêu. */
export function planFor(spec: KeyframeSpec, el: ElInfo): Plan | null {
  const isTint = el.part === "tint";
  const part = spec.lag2
    ? undefined
    : isTint
      ? spec.tint
        ? spec.parts?.[spec.tint]
        : undefined
      : el.part
        ? spec.parts?.[el.part]
        : undefined;
  const root = spec.root;
  if (!root && !part) return null;
  const up = typeof part?.up === "string" ? spec.parts?.[part.up] : undefined;
  const lag = (isTint && part) || (spec.lag2 && el.color2) ? LAG : 0;
  const reveal = !!part && "d" in part && el.stroked === false;
  // Hiện dần quanh tâm của chính phần tử nếu bộ phận không có biến đổi nào khác.
  const partOrigin =
    reveal && Object.keys(part!).every((k) => META(k) || k === "d")
      ? "fb 50 50"
      : part?.o;
  return {
    root,
    part,
    up,
    lag,
    rootO: root ? originOf(root.o, el) : null,
    partO: part ? originOf(partOrigin!, el) : null,
    upO: up ? originOf(up.o, el) : null,
    rootTf:
      !!root && Object.keys(root).some((k) => !["o", "op", "d", "deu"].includes(k)),
    dSelf: !!part && "d" in part && !reveal,
    dShapes: !!spec.draw && !!root && "d" in root,
    op: (!!root && "op" in root) || (!!part && "op" in part) || (!!up && "op" in up) || reveal,
    baseOp: el.opacity ?? 1,
    reveal,
    fit: spec.fit ?? 1,
  };
}

export type Sample = {
  t: number;
  root: number[];
  up: number[];
  part: number[];
  d: number | null;
  op: number | null;
};
/** Bộ phận xoay trọn vòng (track r kết thúc ở bội số khác 0 của 360). */
const turns = new WeakMap<PartSpec, boolean>();
const fullTurn = (sp: PartSpec) => {
  let v = turns.get(sp);
  if (v === undefined) {
    const end = Object.entries(sp)
      .filter(([k]) => k.startsWith("r"))
      .reduce((a, [, tr]) => a + ((tr as Track).at(-1)?.[1] ?? 0), 0);
    turns.set(sp, (v = Math.abs(end) >= 359 && Math.abs(((end % 360) + 360) % 360 - 180) > 179));
  }
  return v;
};
const vec = (sp: PartSpec | undefined, t: number, k = 1, fit = 1) => {
  if (!sp) return [];
  const s = stateAt(sp, t);
  if (fit < 1 && fullTurn(sp)) {
    // Xoay trọn vòng: thu góc sẽ dừng ở tư thế nghiêng, nên giữ góc và thu nhỏ hình khi đang lệch khỏi tư thế nghỉ
    // (góc của hình vuông ra ngoài vòng tròn khung). Nhỏ nhất 0,5 + 0,5 x fit, ở 45° trở lên.
    const d = Math.abs((((s.r % 360) + 540) % 360) - 180);
    const shrink = 1 - 0.5 * (1 - fit) * Math.sin((Math.min(d, 45) * Math.PI) / 90);
    return [s.r, s.tx * fit, s.ty * fit, (1 + (s.sx - 1) * fit) * k * shrink, (1 + (s.sy - 1) * fit) * k * shrink, s.k * fit];
  }
  return [s.r * fit, s.tx * fit, s.ty * fit, (1 + (s.sx - 1) * fit) * k, (1 + (s.sy - 1) * fit) * k, s.k * fit];
};
/** Phần còn hiện của nét theo d (d > 0 ẩn từ cuối, d < 0 ẩn từ đầu). */
const shown = (d: number) => Math.max(0, 1 - Math.abs(d));

/** Lấy mẫu 60 khung/giây cộng đúng các mốc keyframe, trong [0, dur] (chưa tính trễ). */
export function samplePlan(plan: Plan, dur: number): Sample[] {
  const n = Math.max(2, Math.round((dur / 1000) * FPS));
  const keys = [plan.root, plan.up, plan.part].flatMap((sp) =>
    sp
      ? Object.entries(sp).flatMap(([k, tr]) =>
          META(k) ? [] : (tr as Track).map(([ms]) => ms),
        )
      : [],
  );
  const times = [
    ...new Set([
      ...Array.from({ length: n + 1 }, (_, i) => (dur * i) / n),
      ...keys.filter((x) => x > 0 && x < dur),
    ]),
  ]
    .sort((a, b) => a - b)
    // Khung cuối luôn giữ: thiếu nó thì trình duyệt tự nối về "không biến đổi", vật xoay trọn vòng văng đi ở 0,2 ms cuối.
    .filter((x, i, arr) => i === 0 || i === arr.length - 1 || x - arr[i - 1] > 0.5);
  return times.map((t) => {
    const f = plan.reveal ? shown(stateAt(plan.part!, t).d ?? 0) : 1;
    return {
      t,
      root: plan.rootTf ? vec(plan.root, t, 1, plan.fit) : [],
      up: vec(plan.up, t, 1, plan.fit),
      part: vec(plan.part, t, plan.reveal ? 0.6 + 0.4 * f : 1, plan.fit),
      // d nhân 1,01: lúc ẩn hẳn, đoạn nét nằm trọn trước điểm đầu nên đầu nét bo tròn không hiện thành chấm.
      d: plan.dSelf
        ? (stateAt(plan.part!, t).d ?? 0) * 1.01
        : plan.dShapes
          ? (stateAt(plan.root!, t).d ?? 0) * 1.01
          : null,
      op: plan.op
        ? (plan.root ? (stateAt(plan.root, t).op ?? 1) : 1) * (plan.part ? (stateAt(plan.part, t).op ?? 1) : 1) * (plan.up ? (stateAt(plan.up, t).op ?? 1) : 1) * f * plan.baseOp
        : null,
    };
  });
}

const TOL = { t: 0.0133, r: 0.3, s: 0.003, d: 0.004, op: 0.01 };
const tolOf = [TOL.r, TOL.t, TOL.t, TOL.s, TOL.s, TOL.r];
function straight(fr: Sample[], i: number, j: number) {
  const a = fr[i],
    b = fr[j];
  for (let k = i + 1; k < j; k++) {
    const c = fr[k],
      u = (c.t - a.t) / (b.t - a.t);
    const off = (x: number, y: number, z: number, tol: number) =>
      Math.abs(x + (y - x) * u - z) > tol;
    for (let n = 0; n < a.root.length; n++)
      if (off(a.root[n], b.root[n], c.root[n], tolOf[n])) return false;
    for (let n = 0; n < a.up.length; n++)
      if (off(a.up[n], b.up[n], c.up[n], tolOf[n])) return false;
    for (let n = 0; n < a.part.length; n++)
      if (off(a.part[n], b.part[n], c.part[n], tolOf[n])) return false;
    if (a.d !== null && off(a.d, b.d!, c.d!, TOL.d)) return false;
    if (a.op !== null && off(a.op, b.op!, c.op!, TOL.op)) return false;
  }
  return true;
}
/** Bỏ khung nằm trên đường thẳng nối hai khung giữ lại (sai số dưới TOL). */
export function simplify(fr: Sample[]) {
  const keep = [fr[0]];
  let i = 0;
  while (i < fr.length - 1) {
    let j = i + 1;
    while (j + 1 < fr.length && straight(fr, i, j + 1)) j++;
    keep.push(fr[j]);
    i = j;
  }
  return keep;
}

export const num = (n: number) => String(+n.toFixed(3));
/** Hàm nào thay đổi trong cả lượt: [r, tx, ty, sx, sy, k] của root và của bộ phận. Hàm đứng yên ở giá trị gốc thì bỏ. */
type Mask = { r: boolean; t: boolean; s: boolean; sxy: boolean; k: boolean };
function maskOf(vs: number[][]): Mask {
  const m: Mask = { r: false, t: false, s: false, sxy: false, k: false };
  for (const v of vs) {
    if (!v.length) continue;
    if (Math.abs(v[0]) > 1e-4) m.r = true;
    if (Math.abs(v[1]) > 1e-4 || Math.abs(v[2]) > 1e-4) m.t = true;
    if (Math.abs(v[3] - 1) > 1e-4 || Math.abs(v[4] - 1) > 1e-4) m.s = true;
    if (Math.abs(v[3] - v[4]) > 1e-4) m.sxy = true;
    if (Math.abs(v[5]) > 1e-4) m.k = true;
  }
  return m;
}
const fnList = (v: number[], [ox, oy]: [number, number], m: Mask) => {
  if (!m.r && !m.t && !m.s && !m.k) return "";
  const f: string[] = [];
  const pivot = m.r || m.s || m.k;
  if (pivot || m.t)
    f.push(
      `translate(${num((pivot ? ox : 0) + v[1])}px,${num((pivot ? oy : 0) + v[2])}px)`,
    );
  if (m.r) f.push(`rotate(${num(v[0])}deg)`);
  if (m.k) f.push(`skewX(${num(v[5])}deg)`);
  if (m.s)
    f.push(m.sxy ? `scale(${num(v[3])},${num(v[4])})` : `scale(${num(v[3])})`);
  if (pivot) f.push(`translate(${num(-ox)}px,${num(-oy)}px)`);
  return f.join(" ");
};
/**
 * Transform của từng khung: root, bộ phận mang (up), rồi bộ phận. Mọi khung cùng một danh sách hàm (trình duyệt nội suy từng hàm,
 * không qua ma trận), chỉ giữ hàm có thay đổi để file gọn.
 */
export function transformsOf(plan: Plan, samples: Sample[]) {
  const mr = maskOf(samples.map((s) => s.root)),
    mu = maskOf(samples.map((s) => s.up)),
    mp = maskOf(samples.map((s) => s.part));
  return samples.map((s) =>
    [
      s.root.length && plan.rootO ? fnList(s.root, plan.rootO, mr) : "",
      s.up.length && plan.upO ? fnList(s.up, plan.upO, mu) : "",
      s.part.length && plan.partO ? fnList(s.part, plan.partO, mp) : "",
    ]
      .filter(Boolean)
      .join(" "),
  );
}
