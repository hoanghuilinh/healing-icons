// Chạy chuyển động trên một <svg> bằng Web Animations API, không thư viện ngoài, không phụ thuộc dữ liệu của website:
// website (motion-keyframes.ts) và gói @healing-icons/react (icon-component.ts) dùng chung.
// Mỗi phần tử con của <svg> nhận một animation đã gộp gốc (root) rồi bộ phận (part); preset draw vẽ lại từng nét.
// Chạy lại khi đang chạy dở: không nhảy về đầu, mà nối mượt từ dáng hiện tại vào lượt mới (BLEND ms).
import { loopSpec, pauseOf, planFor, samplePlan, simplify, transformsOf, num, type KeyframeSpec, type PartSpec, type Plan, type Sample } from "./motion-core.ts";

const BLEND = 120;
/** Mốc nối xong chung cho mọi bộ phận: khung 60 hình/giây đầu tiên từ BLEND trở đi. */
const blendEnd = (dur: number) => {
  const n = Math.max(2, Math.round((dur / 1000) * 60));
  return Math.min(dur, (dur * Math.ceil((BLEND * n) / dur)) / n);
};
const SHAPES = "path,line,polyline,polygon,rect,circle,ellipse";

/** data-an: chi tiết chỉ hiện trong lúc động (vệt sáng, sóng đập), hình tĩnh để opacity="0"; track op quyết định lúc hiện. */
export const baseOpacity = (el: Element) => (el.hasAttribute("data-an") ? 1 : parseFloat(el.getAttribute("opacity") ?? "1"));
/** Phần tử nhận chuyển động: con trực tiếp của <svg>; lớp gộp (g data-lop) và mặt nạ thì đi vào bên trong. */
export const movers = (p: Element): SVGGraphicsElement[] =>
  Array.from(p.children).flatMap((c) => (c.matches("g[data-lop],mask") ? movers(c) : [c as SVGGraphicsElement]));
export const isColor2 = (el: Element) => el.matches('[data-color="color-2"]') || !!el.querySelector(':scope > [data-color="color-2"]');
export const strokedShapes = (el: Element) =>
  [el, ...Array.from(el.querySelectorAll(SHAPES))].filter((s) => s.matches(SHAPES) && getComputedStyle(s).stroke !== "none");

/**
 * Dáng nằm giữa hai ma trận khi nối lượt đang dở vào lượt mới. Trình duyệt tự nội suy thì xoay quanh góc khung (0 0), nên vật
 * đang quay bị văng đi. Ở đây tâm c của bộ phận đi thẳng từ chỗ cũ tới chỗ mới, còn góc quay đi theo đường ngắn nhất.
 */
export function mixPose(from: string, to: string, w: number, [cx, cy]: [number, number]) {
  const [A, B] = [from, to].map((t) => new DOMMatrix(t));
  const mix = (a: number, b: number) => a + (b - a) * w;
  const L = [A, B].map((m) => ({ r: Math.atan2(m.b, m.a), sx: Math.hypot(m.a, m.b), det: m.a * m.d - m.b * m.c, k: m.a * m.c + m.b * m.d }));
  let l = [mix(A.a, B.a), mix(A.b, B.b), mix(A.c, B.c), mix(A.d, B.d)];
  // Cùng mặt thì tách góc, co giãn, nghiêng. Khác mặt (nắp đang lật) thì đi thẳng qua lúc dẹt.
  if (L[0].det * L[1].det > 0 && L[0].sx > 1e-3 && L[1].sx > 1e-3) {
    let dr = L[1].r - L[0].r;
    dr -= 2 * Math.PI * Math.round(dr / (2 * Math.PI));
    const r = L[0].r + dr * w, sx = mix(L[0].sx, L[1].sx), sy = mix(L[0].det / L[0].sx, L[1].det / L[1].sx), k = mix(L[0].k / L[0].sx, L[1].k / L[1].sx);
    const [c, n] = [Math.cos(r), Math.sin(r)];
    l = [sx * c, sx * n, k * c - sy * n, k * n + sy * c];
  }
  const x = mix(A.a * cx + A.c * cy + A.e, B.a * cx + B.c * cy + B.e), y = mix(A.b * cx + A.d * cy + A.f, B.b * cx + B.d * cy + B.f);
  return `matrix(${[...l, x - l[0] * cx - l[2] * cy, y - l[1] * cx - l[3] * cy].map((v) => +v.toFixed(5)).join()})`;
}
/** Hình đều (PartSpec.deu): lùi dáng cũ về bước lặp gần dáng mới nhất, mắt không thấy khác, để không quay ngược cả một bước. */
function nearest(from: string, to: string, p: PartSpec | undefined) {
  const deu = +((p?.deu as string) ?? 0), m = /^vb (-?[\d.]+) (-?[\d.]+)$/.exec(p?.o ?? "");
  if (!deu || !m) return from;
  const A = new DOMMatrix(from), B = new DOMMatrix(to), goc = (x: DOMMatrix) => (Math.atan2(x.b - x.c, x.a + x.d) * 180) / Math.PI;
  const M = A.translate(+m[1], +m[2]).rotate(deu * Math.round((goc(B) - goc(A)) / deu)).translate(-m[1], -m[2]);
  return `matrix(${[M.a, M.b, M.c, M.d, M.e, M.f].map((v) => +v.toFixed(5)).join()})`;
}
/** Tâm để nối dáng: gốc của thứ quay nhiều hơn, bộ phận hay cả icon (các nét rời cùng quay theo icon thì chung một tâm), cuối cùng là tâm hình. */
function pivotOf(el: SVGElement, spec: KeyframeSpec): [number, number] {
  const p = spec.parts?.[el.getAttribute("data-part") ?? ""];
  const quay = (q?: typeof spec.root) => { const r = ((q?.r ?? []) as [number, number, unknown][]).map((x) => x[1]); return r.length ? Math.max(...r) - Math.min(...r) : 0; };
  const m = /^vb (-?[\d.]+) (-?[\d.]+)$/.exec((p && quay(p) >= quay(spec.root) && (quay(p) || !spec.root) ? p : (spec.root ?? p))?.o ?? "");
  if (m) return [+m[1], +m[2]];
  const b = (el as SVGGraphicsElement).getBBox();
  return [b.x + b.width / 2, b.y + b.height / 2];
}

const running = new WeakMap<SVGSVGElement, Animation[]>();

// Phần tử, các khung, trễ, có vẽ nét, khung ở mốc nối xong (chỉ dùng khi rê chuột lại, để lượt thường khớp Animated SVG).
type Job = [SVGElement, Keyframe[], number, boolean, Keyframe | undefined];
// Việc của từng phần tử (khung đã tính sẵn), giữ theo phần tử: rê chuột lại chỉ còn gọi animate.
const jobsCache = new WeakMap<Element, { spec: KeyframeSpec; jobs: Job[] }>();
function jobsFor(el: SVGGraphicsElement, spec: KeyframeSpec): Job[] {
  const part = el.getAttribute("data-part");
  const plan = planFor(spec, { part, color2: isColor2(el), bbox: () => el.getBBox(), opacity: baseOpacity(el), stroked: strokedShapes(el).length > 0 });
  if (!plan) return [];
  const { keep, moc } = samplesFor(spec, plan, part);
  const off = (t: number) => Math.min(1, t / spec.dur);
  const jobs: Job[] = [];
  if (plan.rootTf || plan.part || plan.op) {
    const make = (list: Sample[]) => { const tfs = transformsOf(plan, list); return list.map((s, i) => {
      const f: Keyframe = { offset: off(s.t), transform: tfs[i] || "none" };
      if (plan.dSelf) f.strokeDashoffset = num(s.d ?? 0);
      if (plan.op) f.opacity = num(s.op ?? 1);
      return f;
    }); };
    jobs.push([el, make(keep), plan.lag, plan.dSelf, moc && make([moc])[0]]);
  }
  if (plan.dShapes) {
    const make = (s: Sample) => ({ offset: off(s.t), strokeDashoffset: num(s.d ?? 0) });
    for (const sh of strokedShapes(el)) jobs.push([sh as SVGElement, keep.map(make), plan.lag, true, moc && make(moc)]);
  }
  return jobs;
}
// Khung đã lấy mẫu và rút gọn, theo spec và bộ phận (không phụ thuộc gốc biến đổi): rê chuột lại khỏi tính lại.
const sampled = new WeakMap<KeyframeSpec, Map<string, { keep: Sample[]; moc?: Sample }>>();
function samplesFor(spec: KeyframeSpec, plan: Plan, part: string | null) {
  let m = sampled.get(spec);
  if (!m) sampled.set(spec, (m = new Map()));
  const key = `${part ?? ""}|${plan.dShapes}|${plan.baseOp}|${plan.reveal}`;
  let s = m.get(key);
  if (!s) {
    // Khung ở mốc nối xong: khi rê chuột lại, mọi bộ phận nối xong cùng lúc nên không lệch nhau (mái và tường).
    const all = samplePlan(plan, spec.dur), T = blendEnd(spec.dur), moc = all.find((x) => Math.abs(x.t - T) <= 0.5);
    m.set(key, (s = { keep: simplify(all), moc }));
  }
  return s;
}

/** Chạy chuyển động một lần trên <svg> (iterations: Infinity để lặp liền vòng). Trả về false nếu máy bật giảm chuyển động. */
export function playKeyframes(svg: SVGSVGElement, spec: KeyframeSpec, iterations = 1) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  const prev = running.get(svg) ?? [];
  if (spec.tron && iterations === 1 && prev.some((a) => a.playState === "running")) return true;
  // Dáng hiện tại của từng phần tử đang chạy dở, để nối mượt.
  const now = new Map<Element, Keyframe>();
  for (const a of prev) {
    if (a.playState !== "running") continue;
    const el = (a.effect as KeyframeEffect | null)?.target;
    if (!el) continue;
    const cs = getComputedStyle(el);
    now.set(el, { transform: cs.transform, opacity: cs.opacity, strokeDashoffset: String(parseFloat(cs.strokeDashoffset) || 0) }); // trình duyệt trả về "0.5px"
  }
  prev.forEach((a) => a.cancel());
  const anims: Animation[] = [];
  const run = (el: SVGElement, frames: Keyframe[], lag: number, dash: boolean, moc?: Keyframe) => {
    el.style.transformBox = "view-box";
    el.style.transformOrigin = "0 0";
    if (dash) {
      el.setAttribute("pathLength", "1");
      el.style.strokeDasharray = "1 2";
    }
    const from = iterations === 1 ? now.get(el) : undefined; // khung nối mượt chỉ đúng cho một lượt
    if (from) {
      // Bỏ các khung trong BLEND ms đầu, thay bằng dáng hiện tại: trình duyệt nội suy sang lượt mới.
      const T = blendEnd(spec.dur), rest = frames.filter((f) => (f.offset as number) * spec.dur > T + 0.6);
      if (moc) rest.unshift(moc);
      const keys = Object.keys(frames[0]).filter((k) => k !== "offset");
      if (rest[0]?.transform) from.transform = nearest(from.transform as string, rest[0].transform as string, spec.parts?.[el.getAttribute("data-part") ?? ""]);
      const dau: Keyframe[] = [{ offset: 0, ...Object.fromEntries(keys.map((k) => [k, from[k]])) }];
      const toi = rest[0];
      if (toi?.transform && from.transform !== toi.transform) {
        const c = pivotOf(el, spec), N = 8, so = (k: string, w: number) => num(+(from[k] as string) + (+(toi[k] as string) - +(from[k] as string)) * w);
        for (let i = 1; i < N; i++) {
          const f: Keyframe = { offset: ((toi.offset as number) * i) / N, transform: mixPose(from.transform as string, toi.transform as string, i / N, c) };
          for (const k of keys) if (k !== "transform") f[k] = so(k, i / N);
          dau.push(f);
        }
      }
      frames = [...dau, ...rest];
    }
    const a = el.animate(frames, { duration: spec.dur, delay: from ? 0 : lag, easing: "linear", fill: "backwards", iterations });
    const clean = () => {
      if (running.get(svg) !== anims) return; // đã có lượt chạy mới thay chỗ
      el.style.removeProperty("transform-box");
      el.style.removeProperty("transform-origin");
      if (dash) {
        el.style.removeProperty("stroke-dasharray");
        el.removeAttribute("pathLength");
      }
    };
    a.onfinish = clean;
    a.oncancel = clean;
    anims.push(a);
  };
  for (const el of movers(svg)) {
    let c = jobsCache.get(el);
    if (c?.spec !== spec) jobsCache.set(el, (c = { spec, jobs: jobsFor(el, spec) }));
    for (const job of c.jobs) run(...job);
  }
  running.set(svg, anims);
  return true;
}

/**
 * Chạy lặp, trả về hàm dừng. Icon thường: chạy lại sau mỗi lượt, nghỉ PAUSE giữa hai lượt. Loader (spec.spin): quay đều
 * liên tục, khi dừng thì đi nốt vòng đang quay để không giật về đầu; bật giảm chuyển động giữa chừng thì cũng dừng.
 */
export function loopKeyframes(svg: SVGSVGElement, spec: KeyframeSpec) {
  if (!spec.spin) {
    playKeyframes(svg, spec);
    const id = setInterval(() => playKeyframes(svg, spec), spec.dur + pauseOf(spec));
    return () => clearInterval(id);
  }
  let mine: Animation[] = [];
  const start = () => {
    mine = playKeyframes(svg, loopSpec(spec), Infinity) ? (running.get(svg) ?? []) : [];
  };
  const finish = () => {
    for (const a of mine) if (a.playState === "running") a.effect?.updateTiming({ iterations: (a.effect.getComputedTiming().currentIteration ?? 0) + 1 });
    mine = [];
  };
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  const onReduce = () => (reduce.matches ? finish() : start());
  start();
  reduce.addEventListener("change", onReduce);
  return () => {
    reduce.removeEventListener("change", onReduce);
    finish();
  };
}
