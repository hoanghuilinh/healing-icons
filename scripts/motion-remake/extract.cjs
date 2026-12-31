/* eslint-disable @typescript-eslint/no-require-imports */
// Chép chuyển động Iconly theo từng bộ phận (Linh duyệt 10/12/2026: icon có mẫu tương tự làm giống nhất có thể).
// Mở mẫu Iconly bằng lottie-web trong Chromium, đo ma trận và hình dạng từng path qua mọi khung hình,
// ghép từng phần tử của icon Healing với path Iconly gần nhất, rồi đổi thành keyframe của Healing
// (xoay, dời, phóng hai trục quanh một gốc; vẽ nét). Không lưu file hay đường vẽ của Iconly.
// Cần references/iconly-animations/ và assign.json của scripts/references-match (WORK, mặc định /tmp/hl-match).
// Chạy: node scripts/motion-remake/extract.cjs <tên,tên,...>   (thêm --ref tên=id để đổi mẫu)
const { chromium } = require("playwright");
const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "../..");
const WORK = process.env.WORK || "/tmp/hl-match";
const STYLES = ["outline", "outline-duo", "fill", "fill-duo"];
const args = process.argv.slice(2);
const names = (args.find((a) => !a.startsWith("--")) || "").split(",").filter(Boolean);
const refOver = Object.fromEntries(args.filter((a) => a.includes("=")).map((a) => a.replace(/^--ref\s*/, "").split("=")));
const assign = JSON.parse(fs.readFileSync(path.join(WORK, "assign.json"), "utf8"));
const index = Object.fromEntries(JSON.parse(fs.readFileSync(path.join(ROOT, "references/iconly-animations/index.json"), "utf8")).map((a) => [a.id, a]));
// Số đo gốc chỉ để ở references/ (không commit); motion/keyframes/remade.json do remake.cjs làm lại từ đây.
const OUT_KF = path.join(ROOT, "references/iconly-parts.json");

function sourceOf(style, name) {
  const dir = path.join(ROOT, "icons", style);
  for (const c of fs.readdirSync(dir)) {
    const f = path.join(dir, c, name + ".svg");
    if (fs.existsSync(f)) return fs.readFileSync(f, "utf8");
  }
  return null;
}

// ---- Chạy trong trình duyệt ----
function analyze({ lottieData, svgs }) {
  const N = 64;
  const SHAPES = "path,circle,line,rect,polyline,polygon,ellipse";
  const host = document.getElementById("i");
  host.innerHTML = "";
  const anim = lottie.loadAnimation({ container: host, renderer: "svg", loop: false, autoplay: false, animationData: lottieData });
  const total = Math.round(anim.totalFrames);
  const fr = lottieData.fr || 60;
  const root = host.querySelector("svg");
  const leaves = [...root.querySelectorAll("path")].filter((p) => !p.closest("defs,mask,clipPath"));
  const rootInv = () => root.getScreenCTM().inverse();
  const visible = (el) => {
    for (let e = el; e && e !== root; e = e.parentElement) {
      const cs = getComputedStyle(e);
      if (cs.display === "none" || cs.visibility === "hidden" || parseFloat(cs.opacity) < 0.02) return false;
    }
    // Path không tô, không nét (khung bao trong suốt của Iconly) thì bỏ.
    const cs = getComputedStyle(el);
    const fillOn = cs.fill !== "none" && parseFloat(cs.fillOpacity) > 0.02;
    const strokeOn = cs.stroke !== "none" && parseFloat(cs.strokeOpacity) > 0.02 && parseFloat(cs.strokeWidth) > 0;
    if (!fillOn && !strokeOn) return false;
    if (!el.getAttribute("d") || el.getTotalLength() <= 0.5) return false;
    // Nằm ngoài khung hoặc ngoài mặt nạ (track matte) thì coi như ẩn.
    const sw = parseFloat(cs.strokeWidth) || 0;
    const r = el.getBoundingClientRect();
    const hit = (q) => r.right + sw >= q.left && r.left - sw <= q.right && r.bottom + sw >= q.top && r.top - sw <= q.bottom;
    if (!hit(root.getBoundingClientRect())) return false;
    // Mặt nạ: thử từng điểm trên path có nằm trong hình mặt nạ không (mặt nạ đảo thì ngược lại); quá nửa bị che thì coi như ẩn.
    for (let g = el.closest("[mask]"); g; g = g.parentElement && g.parentElement.closest("[mask]")) {
      const id = (g.getAttribute("mask").match(/#([^)"']+)/) || [])[1];
      const m = id && root.querySelector("#" + CSS.escape(id));
      if (!m) continue;
      const invert = !!m.querySelector("[filter]") && [...root.querySelectorAll("feFuncA")].some((f) => /^1(\.0)?\s+0/.test(f.getAttribute("tableValues") || ""));
      const shapes = [];
      for (const u of m.querySelectorAll("use")) {
        const ref = root.querySelector(u.getAttribute("xlink:href") || u.getAttribute("href"));
        if (ref) for (const sp of ref.querySelectorAll("path")) if (getComputedStyle(sp).display !== "none") shapes.push(sp);
      }
      for (const sp of m.querySelectorAll("path")) shapes.push(sp);
      if (!shapes.length) continue;
      const toUser = (node, stop) => { let M = new DOMMatrix(); for (let n = node; n && n !== stop; n = n.parentElement) if (n.transform && n.transform.baseVal.numberOfItems) { const c = n.transform.baseVal.consolidate().matrix; M = new DOMMatrix([c.a, c.b, c.c, c.d, c.e, c.f]).multiply(M); } return M; };
      const gUser = toUser(g.parentElement, root).inverse();
      const elM = gUser.multiply(toUser(el, g.parentElement));
      const L = el.getTotalLength();
      let seen = 0, n = 24;
      for (let i = 0; i < n; i++) {
        const q = el.getPointAtLength((L * i) / (n - 1));
        const pu = elM.transformPoint(new DOMPoint(q.x, q.y));
        const inside = shapes.some((sp) => { const lp = toUser(sp, m).inverse().transformPoint(pu); return sp.isPointInFill(new DOMPoint(lp.x, lp.y)); });
        const inBox = pu.x >= -2 && pu.x <= 514 && pu.y >= -2 && pu.y <= 514;
        if (inside !== invert && inBox) seen++;
      }
      if (seen < n / 2) return false;
    }
    return true;
  };
  const samples = (el, n) => {
    const L = el.getTotalLength(), pts = [];
    for (let i = 0; i < n; i++) { const p = el.getPointAtLength((L * i) / (n - 1)); pts.push([p.x, p.y]); }
    return pts;
  };
  // Đọc lệnh path của lottie (M, L, C, Z): lấy điểm theo tham số từng đoạn cong để có điểm tương ứng giữa các khung.
  const subpaths = (d) => {
    const tok = d.match(/[MLCZmlcz]|-?\d*\.?\d+(?:e[-+]?\d+)?/g) || [];
    const sub = [];
    let i = 0, cmd = "", cur = null, p0 = [0, 0], sig = "";
    const num = () => +tok[i++];
    while (i < tok.length) {
      if (/[A-Za-z]/.test(tok[i])) cmd = tok[i++];
      if (cmd === "M" || cmd === "m") { p0 = [num(), num()]; cur = [p0]; sub.push(cur); sig += "M"; cmd = "L"; }
      else if (cmd === "L" || cmd === "l") { const p = [num(), num()], q = cur[cur.length - 1]; for (const t of [0.5, 1]) cur.push([q[0] + (p[0] - q[0]) * t, q[1] + (p[1] - q[1]) * t]); sig += "L"; }
      else if (cmd === "C" || cmd === "c") {
        const q = cur[cur.length - 1], c1 = [num(), num()], c2 = [num(), num()], p = [num(), num()];
        for (const t of [0.25, 0.5, 0.75, 1]) { const u = 1 - t; cur.push([u * u * u * q[0] + 3 * u * u * t * c1[0] + 3 * u * t * t * c2[0] + t * t * t * p[0], u * u * u * q[1] + 3 * u * u * t * c1[1] + 3 * u * t * t * c2[1] + t * t * t * p[1]]); }
        sig += "C";
      } else { i++; sig += "Z"; }
    }
    return { sub: sub.filter((s) => s.length > 1), sig };
  };
  const mat = (el) => { const m = rootInv().multiply(el.getScreenCTM()); return [m.a, m.b, m.c, m.d, m.e, m.f]; };
  const ap = (m, [x, y]) => [m[0] * x + m[2] * y + m[4], m[1] * x + m[3] * y + m[5]];
  // Khung hình: mỗi path ghi ma trận, điểm (toạ độ riêng), độ dài, có hiện không.
  const frames = [];
  for (let f = 0; f < total; f++) {
    anim.goToAndStop(f, true);
    frames.push(leaves.map((el) => {
      if (!visible(el)) return null;
      return { m: mat(el), pts: samples(el, N), len: el.getTotalLength(), ...subpaths(el.getAttribute("d")) };
    }));
  }
  const rest = total - 1;
  // Healing: phần tử theo thứ tự trong file gốc.
  const hh = document.getElementById("h");
  const healing = {};
  for (const [style, svg] of Object.entries(svgs)) {
    hh.innerHTML = svg;
    const s = hh.querySelector("svg");
    s.setAttribute("width", "180"); s.setAttribute("height", "180");
    const els = [...s.querySelectorAll(SHAPES)];
    const sInv = s.getScreenCTM().inverse();
    healing[style] = els.map((el) => {
      const m0 = sInv.multiply(el.getScreenCTM());
      const m = [m0.a, m0.b, m0.c, m0.d, m0.e, m0.f];
      const pts = samples(el, N).map((p) => ap(m, p));
      const st = getComputedStyle(el);
      return { pts, stroked: st.stroke !== "none" && el.getAttribute("stroke") !== "none" && parseFloat(st.strokeWidth) > 0 && el.getAttribute("fill") !== el.getAttribute("stroke") && (el.getAttribute("fill") === "none" || st.fill === "none"), c2: el.getAttribute("data-color") === "color-2" };
    });
  }
  return { total, fr, rest, frames, healing, nLeaves: leaves.length };
}

// ---- Toán ----
const ap = (m, [x, y]) => [m[0] * x + m[2] * y + m[4], m[1] * x + m[3] * y + m[5]];
const mul = (a, b) => [a[0] * b[0] + a[2] * b[1], a[1] * b[0] + a[3] * b[1], a[0] * b[2] + a[2] * b[3], a[1] * b[2] + a[3] * b[3], a[0] * b[4] + a[2] * b[5] + a[4], a[1] * b[4] + a[3] * b[5] + a[5]];
const inv = (m) => { const d = m[0] * m[3] - m[1] * m[2]; return [m[3] / d, -m[1] / d, -m[2] / d, m[0] / d, (m[2] * m[5] - m[3] * m[4]) / d, (m[1] * m[4] - m[0] * m[5]) / d]; };
const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
const near = (p, pts) => pts.reduce((m, q) => Math.min(m, dist(p, q)), Infinity);
const bbox = (pts) => { const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]); return [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)]; };
// Affine bình phương tối thiểu từ A sang B (điểm tương ứng).
function fitAffine(A, B) {
  // [x y 1] * P = [x' y']
  let s = Array.from({ length: 3 }, () => [0, 0, 0]), tx = [0, 0, 0], ty = [0, 0, 0];
  A.forEach(([x, y], i) => { const v = [x, y, 1]; for (let r = 0; r < 3; r++) { for (let c = 0; c < 3; c++) s[r][c] += v[r] * v[c]; tx[r] += v[r] * B[i][0]; ty[r] += v[r] * B[i][1]; } });
  const solve = (M, b) => { const a = M.map((r, i) => [...r, b[i]]); for (let i = 0; i < 3; i++) { let p = i; for (let k = i + 1; k < 3; k++) if (Math.abs(a[k][i]) > Math.abs(a[p][i])) p = k; [a[i], a[p]] = [a[p], a[i]]; if (Math.abs(a[i][i]) < 1e-9) return null; for (let k = 0; k < 3; k++) if (k !== i) { const f = a[k][i] / a[i][i]; for (let c = i; c < 4; c++) a[k][c] -= f * a[i][c]; } } return a.map((r, i) => r[3] / r[i]); };
  const px = solve(s, tx), py = solve(s, ty);
  if (!px || !py) return null;
  return [px[0], py[0], px[1], py[1], px[2], py[2]];
}

// Hai trục chính của đám điểm: tỉ lệ trục phụ / trục chính (gần 0 là nét thẳng).
function flatness(P) {
  const n = P.length, mx = P.reduce((s, p) => s + p[0], 0) / n, my = P.reduce((s, p) => s + p[1], 0) / n;
  let a = 0, b = 0, c = 0;
  for (const [x, y] of P) { a += (x - mx) ** 2; b += (x - mx) * (y - my); c += (y - my) ** 2; }
  const t = (a + c) / 2, d = Math.sqrt(Math.max(0, ((a - c) / 2) ** 2 + b * b));
  return Math.sqrt(Math.max(0, t - d) / Math.max(1e-9, t + d));
}
// Xoay + phóng đều + dời (bình phương tối thiểu) từ A sang B.
function fitSimilarity(A, B) {
  const n = A.length;
  const ma = [A.reduce((s, p) => s + p[0], 0) / n, A.reduce((s, p) => s + p[1], 0) / n];
  const mb = [B.reduce((s, p) => s + p[0], 0) / n, B.reduce((s, p) => s + p[1], 0) / n];
  let sxx = 0, sxy = 0, den = 0;
  A.forEach((p, i) => { const ax = p[0] - ma[0], ay = p[1] - ma[1], bx = B[i][0] - mb[0], by = B[i][1] - mb[1]; sxx += ax * bx + ay * by; sxy += ax * by - ay * bx; den += ax * ax + ay * ay; });
  if (den < 1e-9) return [1, 0, 0, 1, mb[0] - ma[0], mb[1] - ma[1]];
  const a = sxx / den, b = sxy / den;
  return [a, b, -b, a, mb[0] - (a * ma[0] - b * ma[1]), mb[1] - (b * ma[0] + a * ma[1])];
}
// Nét thẳng: xoay, dời theo tâm; dài ra thì chỉ phóng theo trục nếu nét nằm ngang hoặc dọc, nét chéo phóng đều tối đa 1.15 (tránh nét to ra).
function lineFit(A, B) {
  const S = fitSimilarity(A, B);
  const s = Math.hypot(S[0], S[1]);
  const ca = centroid(A), cb = centroid(B);
  const [x0, y0] = A.reduce((m, p) => (dist(p, ca) > dist(m, ca) ? p : m), A[0]);
  const ang = Math.atan2(y0 - ca[1], x0 - ca[0]);
  const horiz = Math.abs(Math.sin(ang)) < 0.17, vert = Math.abs(Math.cos(ang)) < 0.17;
  const rot = Math.atan2(S[1], S[0]);
  const cr = Math.cos(rot), sr = Math.sin(rot);
  let fx, fy;
  if (horiz) { fx = s; fy = 1; } else if (vert) { fx = 1; fy = s; } else { fx = fy = Math.min(s, 1.15); }
  const L = [cr * fx, sr * fx, -sr * fy, cr * fy, 0, 0];
  const m = ap(L, ca);
  L[4] = cb[0] - m[0]; L[5] = cb[1] - m[1];
  return L;
}
const wl = (e) => e.len * Math.sqrt(Math.abs(e.m[0] * e.m[3] - e.m[1] * e.m[2]));
const centroid = (P) => [P.reduce((s, p) => s + p[0], 0) / P.length, P.reduce((s, p) => s + p[1], 0) / P.length];
const shapeKey = (pts) => { const b = bbox(pts), s = Math.max(b[2] - b[0], b[3] - b[1]) || 1; return pts.map(([x, y]) => [(x - b[0]) / s, (y - b[1]) / s]); };
const shapeDiff = (a, b) => { const ka = shapeKey(a), kb = shapeKey(b); return ka.reduce((s, p) => s + near(p, kb), 0) / ka.length; };

function build(name, ref, data) {
  const { frames, rest, fr, healing } = data;
  const nL = frames[0].length;
  const restF = frames[rest];
  const restLeaves = [...Array(nL).keys()].filter((l) => restF[l]);
  if (!restLeaves.length) throw new Error("mẫu không có path hiện ở khung cuối");
  const world = (e, P) => P.map((p) => ap(e.m, p));
  // Căn khung Iconly (512) vào khung Healing (24) theo hộp bao của Outline.
  const ib = bbox(restLeaves.flatMap((l) => world(restF[l], restF[l].pts)));
  const hb = bbox(healing.outline.flatMap((e) => e.pts));
  const k = Math.max(hb[2] - hb[0], hb[3] - hb[1]) / Math.max(ib[2] - ib[0], ib[3] - ib[1]);
  const c = [(hb[0] + hb[2]) / 2 - k * (ib[0] + ib[2]) / 2, (hb[1] + hb[3]) / 2 - k * (ib[1] + ib[3]) / 2];
  const toH = (p) => [k * p[0] + c[0], k * p[1] + c[1]];
  // Đơn vị chuyển động: cả path, hoặc từng đoạn con (subpath) nếu path có nhiều đoạn.
  const units = [];
  for (const l of restLeaves) {
    const R = restF[l];
    const whole = { l, s: -1, id: "l" + l, H: world(R, R.pts).map(toH) };
    const subs = R.sub.length > 1 ? R.sub.map((sp, s) => ({ l, s, id: `l${l}s${s}`, H: world(R, sp).map(toH) })) : [];
    // Đoạn con trùm gần hết path (vòng ngoài) thì bỏ đơn vị cả path, để mọi style cùng gán vào đoạn con đó.
    const wb = bbox(whole.H);
    const covered = subs.some((u) => bbox(u.H).every((v, i) => Math.abs(v - wb[i]) < 0.4));
    if (!covered) units.push(whole);
    units.push(...subs);
  }
  const partMap = {}, quality = {};
  for (const [style, els] of Object.entries(healing)) {
    partMap[style] = els.map((e, i) => {
      let best = null, bc = Infinity;
      for (const u of units) {
        const cost = e.pts.reduce((s, p) => s + near(p, u.H), 0) / e.pts.length + 0.35 * u.H.reduce((s, p) => s + near(p, e.pts), 0) / u.H.length;
        if (cost < bc - 1e-6) { bc = cost; best = u; }
      }
      quality[`${style}/${i}`] = +bc.toFixed(2);
      return best.id;
    });
  }
  const usedIds = [...new Set(Object.values(partMap).flat())];
  const used = units.filter((u) => usedIds.includes(u.id));
  const usedLeaves = [...new Set(used.map((u) => u.l))];
  if (process.env.DEBUG) for (const u of units) console.log("unit", u.id, bbox(u.H).map((v) => v.toFixed(1)).join(" "), usedIds.includes(u.id) ? "dùng" : "");
  // Mỗi khung: path nào đang thay cho path đã ẩn (Iconly hay đổi lớp giữa chừng, lớp sau cùng hình).
  const stand = frames.map((F) => {
    const map = {};
    const free = F.map((e, j) => (e && !(usedLeaves.includes(j) && F[j]) ? j : -1)).filter((j) => j >= 0);
    const pairs = [];
    for (const l of usedLeaves) {
      if (F[l]) { map[l] = { e: F[l], own: true }; continue; }
      const R = restF[l], rc = centroid(world(R, R.pts));
      for (const j of free) {
        const sd = shapeDiff(F[j].pts, R.pts);
        if (sd > 0.12) continue;
        pairs.push([sd + (0.3 * dist(centroid(world(F[j], F[j].pts)), rc)) / 512 + (F[j].sig === R.sig ? 0 : 0.05), l, j]);
      }
    }
    pairs.sort((a, b) => a[0] - b[0]);
    const taken = new Set();
    for (const [, l, j] of pairs) if (!map[l] && !taken.has(j)) { map[l] = { e: F[j], own: false }; taken.add(j); }
    return map;
  });
  const ms = (f) => Math.round((f * 1000) / fr);
  const parts = {}, kinds = {};
  let lastChange = 0;
  for (const u of used) {
    const R = restF[u.l];
    const Rinv = inv(R.m);
    const bb = bbox(u.H);
    const o = [(bb[0] + bb[2]) / 2, (bb[1] + bb[3]) / 2];
    const oi = [(o[0] - c[0]) / k, (o[1] - c[1]) / k];
    const restSub = u.s < 0 ? R.sub.flat() : R.sub[u.s];
    const restSubW = world(R, restSub);
    const flat = flatness(restSubW) < 0.06;
    const tr = { r: [], tx: [], ty: [], sx: [], sy: [], d: [] };
    let prevR = 0;
    const kind = new Set();
    frames.forEach((F, f) => {
      const st = stand[f][u.l];
      const cur = st?.e;
      let A = null, dv = 0;
      if (cur && cur.sig === R.sig) {
        // Cùng cấu trúc đường cong: điểm tương ứng chính xác, khớp affine (nét thẳng thì xoay + phóng đều).
        const P1 = world(cur, u.s < 0 ? cur.sub.flat() : cur.sub[u.s]);
        A = flat ? lineFit(restSubW, P1) : fitAffine(restSubW, P1) || fitSimilarity(restSubW, P1);
        // Khớp kém (nét bị cắt / kéo dài nhưng cùng số đoạn) thì xử lý như dưới.
        const bb1 = bbox(restSubW), size = Math.max(bb1[2] - bb1[0], bb1[3] - bb1[1], 1);
        const err = P1.reduce((acc, p, i) => acc + dist(p, ap(A, restSubW[i])), 0) / P1.length / size;
        if (!flat && err > 0.03) A = null;
        else if (!st.own || P1.some((p, i) => dist(p, ap(mul(cur.m, Rinv), restSubW[i])) > 2)) kind.add("morph");
      }
      if (cur && !A) {
        // So trong toạ độ khung 512 (ma trận lottie có thể phóng 20 lần).
        const Rw = world(R, R.pts), Cw = world(cur, cur.pts);
        const onRest = Cw.every((p) => near(p, Rw) < 6);
        const covers = Rw.filter((p) => near(p, Cw) < 6).length / Rw.length;
        if (st.own && !onRest && covers > 0.8) {
          // Nét dài thêm (trim mở rộng) mà phần cũ giữ nguyên: Healing không kéo dài được, giữ nguyên hình.
          A = mul(cur.m, Rinv);
        } else if (st.own && onRest && wl(cur) < wl(R) * 0.985) {
          kind.add("draw");
          const frac = Math.min(1, wl(cur) / wl(R));
          const fromStart = dist(Cw[0], Rw[0]) <= dist(Cw[Cw.length - 1], Rw[Rw.length - 1]);
          dv = (fromStart ? 1 : -1) * (1 - frac);
          A = mul(cur.m, Rinv);
        } else {
          kind.add("morph");
          const r0 = bbox(R.pts), r1 = bbox(cur.pts);
          const w0 = r0[2] - r0[0], h0 = r0[3] - r0[1], w1 = r1[2] - r1[0], h1 = r1[3] - r1[1];
          const big = Math.max(w0, h0);
          let fx = w0 > big * 0.08 ? w1 / w0 : 1, fy = h0 > big * 0.08 ? h1 / h0 : 1;
          let mx = 1, my = 1;
          if (wl(cur) > wl(R) * 1.05) {
            // Nét dài ra (vòng hở khép lại): hộp bao phình theo phía hở, lấy tỉ lệ nhỏ hơn cho cả hai trục, chỉ dời theo trục đó.
            const s0 = Math.min(fx, fy);
            if (fx <= fy) my = 0; else mx = 0;
            fx = fy = s0;
          }
          const cx0 = (r0[0] + r0[2]) / 2, cy0 = (r0[1] + r0[3]) / 2;
          const B = [fx, 0, 0, fy, cx0 - fx * cx0 + mx * ((r1[0] + r1[2]) / 2 - cx0), cy0 - fy * cy0 + my * ((r1[1] + r1[3]) / 2 - cy0)];
          A = mul(mul(cur.m, B), Rinv);
        }
      }
      let r, tx, ty, sx, sy;
      if (!A) { r = prevR; tx = 0; ty = 0; sx = 0.001; sy = 0.001; kind.add("pop"); }
      else {
        const a = A[0], b = A[1], cc = A[2], d = A[3];
        let th = (Math.atan2(b, a) * 180) / Math.PI;
        while (th - prevR > 180) th -= 360;
        while (th - prevR < -180) th += 360;
        r = th; prevR = th;
        sx = Math.hypot(a, b);
        sy = (a * d - b * cc) / sx;
        const ho = toH(ap(A, oi));
        tx = ho[0] - o[0]; ty = ho[1] - o[1];
      }
      const t = ms(f);
      tr.r.push([t, +r.toFixed(2)]); tr.tx.push([t, +tx.toFixed(3)]); tr.ty.push([t, +ty.toFixed(3)]);
      tr.sx.push([t, +sx.toFixed(4)]); tr.sy.push([t, +sy.toFixed(4)]); tr.d.push([t, +dv.toFixed(4)]);
    });
    // Hướng vẽ nét: điểm đầu của phần tử Healing gần điểm cuối của path Iconly hơn thì đảo dấu.
    const e0 = Object.entries(partMap).flatMap(([s, arr]) => arr.map((p, i) => (p === u.id ? healing[s][i] : null))).filter(Boolean)[0];
    if (e0 && dist(e0.pts[0], u.H[0]) > dist(e0.pts[0], u.H[u.H.length - 1])) tr.d = tr.d.map(([t, v]) => [t, -v]);
    const spec = { o: `vb ${o[0].toFixed(2)} ${o[1].toFixed(2)}` };
    const ident = { r: 0, tx: 0, ty: 0, sx: 1, sy: 1, d: 0 };
    const TOL = { r: 0.3, tx: 0.013, ty: 0.013, sx: 0.003, sy: 0.003, d: 0.004 };
    // Góc cuối đưa về 0 (xoay đủ vòng).
    const endR = tr.r[tr.r.length - 1][1], turns = Math.round(endR / 360) * 360;
    if (turns) tr.r = tr.r.map(([t, v]) => [t, +(v - turns).toFixed(2)]);
    for (const [key, arr] of Object.entries(tr)) {
      const keep = [arr[0]];
      for (let i = 1; i < arr.length - 1; i++) {
        const a = keep[keep.length - 1], b = arr[i + 1], m = arr[i];
        const w = (m[0] - a[0]) / (b[0] - a[0]);
        if (Math.abs(a[1] + (b[1] - a[1]) * w - m[1]) > TOL[key]) keep.push(m);
      }
      keep.push(arr[arr.length - 1]);
      if (keep.every(([, v]) => Math.abs(v - ident[key]) <= TOL[key])) continue;
      const fin = arr[arr.length - 1][1];
      for (let i = arr.length - 1; i >= 0; i--) if (Math.abs(arr[i][1] - fin) > TOL[key]) { lastChange = Math.max(lastChange, arr[i + 1][0]); break; }
      spec[key] = keep.map(([t, v]) => [t, v, null]);
    }
    parts[u.id] = spec;
    kinds[u.id] = [...kind];
  }
  const dur = Math.max(300, Math.min(ms(rest), lastChange + Math.round(1000 / fr)));
  for (const sp of Object.values(parts))
    for (const [key, arr] of Object.entries(sp)) {
      if (key === "o") continue;
      const before = arr.filter(([t]) => t <= dur);
      // Kết thúc đúng tư thế nghỉ.
      const idv = key === "sx" || key === "sy" ? 1 : 0;
      sp[key] = before.at(-1)[0] < dur ? [...before, [dur, idv, null]] : [...before.slice(0, -1), [dur, idv, null]];
    }
  const a = index[ref];
  return { spec: { dur, src: `${a.name} (${ref}) (chép từng bộ phận)`, kind: "iconly", parts }, partMap, quality, kinds, k };
}

(async () => {
  if (!names.length) { console.log("Cần danh sách tên icon"); process.exit(1); }
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 800, height: 800 } });
  await p.setContent('<div id="i" style="width:512px;height:512px"></div><div id="h"></div>');
  await p.addScriptTag({ path: require.resolve("lottie-web/build/player/lottie.min.js") });
  const kf = fs.existsSync(OUT_KF) ? JSON.parse(fs.readFileSync(OUT_KF, "utf8")) : {};
  const report = [];
  for (const name of names) {
    const ref = +(refOver[name] || assign[name]?.c?.[0]?.[0]);
    if (!ref || !index[ref]) { report.push(`${name}: không có mẫu`); continue; }
    const svgs = Object.fromEntries(STYLES.map((s) => [s, sourceOf(s, name)]).filter(([, v]) => v));
    const lottieData = JSON.parse(fs.readFileSync(path.join(ROOT, "references/iconly-animations", index[ref].file), "utf8"));
    try {
      const data = await p.evaluate(analyze, { lottieData, svgs });
      const r = build(name, ref, data);
      kf[name] = r.spec;
      const motionFile = path.join(ROOT, "motion", name + ".json");
      fs.writeFileSync(motionFile, JSON.stringify({ icon: name, parts: Object.keys(r.spec.parts), partMap: r.partMap, options: [], source: "remade" }, null, 2) + "\n");
      const worst = Math.max(...Object.values(r.quality));
      report.push(`${name} <- ${index[ref].name} (${ref}): ${Object.keys(r.spec.parts).length} bộ phận, ${r.spec.dur} ms, kiểu ${JSON.stringify(r.kinds)}, ghép lệch tối đa ${worst}`);
    } catch (e) {
      report.push(`${name}: LỖI ${e.message}`);
    }
  }
  fs.writeFileSync(OUT_KF, JSON.stringify(kf) + "\n");
  console.log(report.join("\n"));
  await b.close();
})();
