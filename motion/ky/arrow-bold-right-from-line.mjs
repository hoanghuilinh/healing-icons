import { spec, net, mang, mo, AN } from "./_dung.mjs";
import { doc, ghi, tach } from "../ky-td/_td.mjs";
// ---- Dùng chung cho mũi tên đậm (arrow-bold-*). Hình viết theo hướng chỉ: f chạy theo mũi (đuôi nhỏ, đầu lớn), v chạy ngang, trục mũi tên ở v = 0.
// Viền chẻ thành năm góc bo (đầu mũi, hai cánh, hai góc đuôi), hai khớp cổ và bảy cạnh thẳng nối giữa; góc chỉ dời và xoay, cạnh chỉ dài ngắn dọc theo chính nó,
// nên kéo, bẹp, xoè thế nào nét vẫn đúng 2 và góc bo không méo. Vạch chẻ thành nhiều khúc xếp theo cung tròn, giữ nguyên chiều dài.
//   spec: spec(DUR, { ...tenDam(DUR, HINH, moc), ...vachCong(DUR, HINH, mocVach) }, { tron: true }), ve: veTenDam(HINH)
// HINH: huong ("phai" hay "len"), ten (GOC_NGAN, GOC_TO...), vach (f và dai), net / khoi / khoiDuo là đường gốc của icon.
/** Mũi tên dài có vạch sau đuôi (…-from-line). mui: [f, v, f điều khiển, v điều khiển]; canh: đầu xiên, hai điểm điều khiển, đầu thẳng; co: f của cổ; h: nửa bề rộng thân; duoi: f của đuôi. */
export const TEN_TU_VACH = { mui: [21.5547, 0.5213, 21.8893, 0.2547], canh: [14.0813, 6.472, 13.644, 6.82, 13, 6.5093, 13, 5.9506], co: 13, h: 3, duoi: 6.3333 };
/** Mũi tên có vạch trước mũi (…-to-line). */
export const TEN_TOI_VACH = { mui: [17.464, 0.54, 17.832, 0.2734], canh: [10.0573, 5.9013, 9.616, 6.22, 9, 5.9054, 9, 5.3614], co: 9, h: 2.3333, duoi: 2.3333 };
const R = 1.3333, KR = 0.7363, DO = 180 / Math.PI, so = (n) => +n.toFixed(4), tru = (p, q) => [p[0] - q[0], p[1] - q[1]], goc = ([x, y]) => Math.atan2(y, x), vong = (a) => Math.atan2(Math.sin(a), Math.cos(a));
/** Đưa điểm (f, v) lên khung 24. Cả hai hướng đều là phép xoay nên góc giữ nguyên. */
const HUONG = { phai: ([f, v]) => [f, 12 + v], len: ([f, v]) => [12 + v, 24 - f] };
const diem = (G) => {
  const [a, b, c, d, e, f, g, h] = G.canh;
  return { mt: [G.mui[0], -G.mui[1]], mp: [G.mui[0], G.mui[1]], x: [a, b], dk1: [c, d], dk2: [e, f], y: [g, h], n: [G.co, G.h], giua: [(a + 3 * c + 3 * e + g) / 8, (b + 3 * d + 3 * f + h) / 8], d1: [G.duoi + R, G.h], d2: [G.duoi, G.h - R] };
};
const guong = ([f, v]) => [f, -v];
const HIEN = (dur) => ({ op: `0L 0, 1L 1, ${dur - 3}L 1, ${dur - 2}L 0` });
/**
 * Bộ phận của mũi tên theo các dãy mốc (quãng, mặc định 0): mui: cả đầu mũi đi tới; duoi: đuôi đi tới (thân tự dài ngắn theo hai số này); bep: chóp bị ấn lùi vào đầu mũi;
 * cup: hai cánh cụp ra sau; xoe: hai cánh bè ra mỗi bên; lech: cả mũi tên dạt ngang (dương là bên phải của người đi theo mũi); nghieng: cả mũi tên xoay (độ) quanh điểm tam trên trục.
 */
export const tenDam = (dur, { huong, ten: G }, moc, tam = 12) => {
  const K = Object.fromEntries(["mui", "duoi", "bep", "cup", "xoe", "lech", "nghieng"].map((k) => [k, moc[k] ? doc("tx", moc[k], dur) : () => 0])), D = diem(G), M = HUONG[huong], CT = [(D.x[0] + 2 * G.co) / 3, D.x[1]];
  // Dáng lúc t: xoay và chỗ đứng của từng góc, rồi hàm đưa điểm của từng góc về chỗ.
  const dang = (t) => {
    const [mui, duoi, bep, cup, xoe, lech] = ["mui", "duoi", "bep", "cup", "xoe", "lech"].map((k) => K[k](t)), a = K.nghieng(t) / DO, c = Math.cos(a), s = Math.sin(a);
    const cung = ([f, v]) => [tam + (f - tam) * c - v * s, (f - tam) * s + v * c + lech];
    const dat = (f, v) => (p) => cung([p[0] + f, p[1] + v]);
    const dm = mui - bep, P = { mui: { g: a, f: dat(dm, 0) }, co: { g: a, f: dat(mui, 0) }, duoi: { g: a, f: dat(duoi, 0) } };
    for (const h of [-1, 1]) {
      const H = h < 0 ? guong : (p) => p, X = H(D.x), Y = H(D.y), N = H(D.n), T = H(D.mp), W = [mui - cup, h * xoe], C0 = H(CT);
      // Góc cánh xoay theo trung bình của hai cạnh kề nó.
      const lechGoc = (p, q, dp, dq) => vong(goc(tru([p[0] + dp[0], p[1] + dp[1]], [q[0] + dq[0], q[1] + dq[1]])) - goc(tru(p, q)));
      const w = (lechGoc(X, T, W, [dm, 0]) + lechGoc(Y, N, W, [mui, 0])) / 2, cw = Math.cos(w), sw = Math.sin(w), k = h < 0 ? "t" : "p";
      P["c" + k] = { g: a + w, f: (p) => { const [x, y] = tru(p, C0); return cung([C0[0] + x * cw - y * sw + W[0], C0[1] + x * sw + y * cw + W[1]]); } };
    }
    return { P, a, dai: (G.co + mui - G.duoi - duoi - R) / (G.co - G.duoi - R), day: cung([G.duoi + R + duoi, 0]) };
  };
  const n = Math.round(dur / 16.5), L = Array.from({ length: n + 1 }, (_, i) => dang((dur * i) / n)), G1 = (f) => ghi((t) => f(L[Math.min(n, Math.round((t / dur) * n))]), dur);
  const dich = (p0, f) => { const q0 = M(p0); return { o: q0.map(so).join(" "), tx: G1((d) => M(f(d))[0] - q0[0]), ty: G1((d) => M(f(d))[1] - q0[1]) }; };
  const o = {}, H = { t: guong, p: (p) => p };
  const khoi = (k, p0) => { o[k] = { ...dich(p0, (d) => d.P[k].f(p0)), r: G1((d) => d.P[k].g * DO), ...HIEN(dur) }; };
  khoi("mui", [G.mui[0], 0]); khoi("co", [G.co, 0]); khoi("duoi", [G.duoi, 0]);
  // Cạnh vẽ nằm ngang từ điểm đầu, xoay về hướng thật rồi co giãn dọc theo chính nó.
  const canh = (ten, [ka, a], [kb, b]) => { const v0 = tru(M(b), M(a)), g0 = goc(v0), l0 = Math.hypot(...v0), V = (d) => tru(M(d.P[kb].f(b)), M(d.P[ka].f(a))); o[ten] = { ...dich(a, (d) => d.P[ka].f(a)), r: G1((d) => (g0 + vong(goc(V(d)) - g0)) * DO), sx: G1((d) => Math.hypot(...V(d)) / l0), ...HIEN(dur) }; };
  const tam3 = (ten, A) => {
    const S = A.map(([, p]) => M(p)), [p0, q0, s0] = S, [a, b] = tru(q0, p0), [c, e] = tru(s0, p0), DT = a * e - b * c, MT = (d) => { const [p, q, s] = A.map(([k, z]) => M(d.P[k].f(z))), [u, w] = tru(q, p), [i, j] = tru(s, p); return tach((u * e - i * b) / DT, (w * e - j * b) / DT, (i * a - u * c) / DT, (j * a - w * c) / DT); };
    o[ten] = { ...dich(A[0][1], (d) => d.P[A[0][0]].f(A[0][1])), ...Object.fromEntries(["r", "k", "sx", "sy"].map((k) => [k, G1((d) => MT(d)[k])])), ...HIEN(dur) };
  };
  for (const [k, h] of Object.entries(H)) {
    khoi("c" + k, h(CT));
    canh("x" + k, ["mui", h(D.mp)], ["c" + k, h(D.x)]); canh("b" + k, ["co", h(D.n)], ["c" + k, h(D.y)]);
    tam3("l" + k, longTam(D, G, k));
  }
  // Hai thành thân (và lòng thân ở bản tô) là một bộ phận, dài ngắn dọc trục.
  o.than = { ...dich([G.duoi + R, 0], (d) => d.day), r: G1((d) => d.a * DO), [huong === "phai" ? "sx" : "sy"]: G1((d) => d.dai), ...HIEN(dur) };
  return { yen: { o: "12 12", op: `0L 1, 1L 0, ${dur - 3}L 0, ${dur - 2}L 1` }, ...o };
};
// Lòng đầu mũi là hai tam giác chồng nhau ở giữa: chóp, một cánh, khớp cổ bên kia.
const longTam = (D, G, k) => { const h = k === "t" ? guong : (p) => p; return [["mui", [G.mui[0], 0]], ["c" + k, h(D.giua)], ["co", h(guong(D.n))]]; };
// Số khúc của vạch: đủ cho cung trông tròn mà ít phần tử phải chạy.
const KHUC = (dai) => (dai < 10 ? 5 : 7);
/** Bộ phận của vạch: di: hai đầu vạch đi tới; vong: giữa vạch võng thêm so với hai đầu (dương là về phía mũi chỉ); lac: cả vạch chao (độ) quanh giữa. */
export const vachCong = (dur, { huong, vach: { f: F, dai } }, moc) => {
  const [di, vg, lac] = ["di", "vong", "lac"].map((k) => (moc[k] ? doc("tx", moc[k], dur) : () => 0)), M = HUONG[huong], N = KHUC(dai);
  // Vạch chưa hề động (hay đã yên hẳn) thì vẫn là nét gốc liền một mảnh (yenv), chỉ đổi sang các khúc trong quãng nó cong.
  const CO = Array.from({ length: Math.floor(dur / 5) }, (_, i) => i * 5).filter((t) => Math.abs(di(t)) + Math.abs(vg(t)) + Math.abs(lac(t)) > 0.004), T0 = Math.max(0, CO[0] - 5), T1 = Math.min(dur - 3, CO.at(-1) + 5);
  const yenv = { o: "12 12", op: `0L 1, ${T0 ? `${T0}L 1, ` : ""}${T0 + 1}L 0, ${T1}L 0, ${T1 + 1}L 1` }, DN = { op: `0L 0, ${T0 ? `${T0}L 0, ` : ""}${T0 + 1}L 1, ${T1}L 1, ${T1 + 1}L 0` };
  // Độ cong của cung dài "dai" có độ võng s.
  const cong = (s) => { const y = Math.abs(s); if (y < 1e-4) return 0; let a = 0, b = Math.PI / dai; for (let i = 0; i < 40; i++) { const k = (a + b) / 2; if ((1 - Math.cos((k * dai) / 2)) / k < y) a = k; else b = k; } return Math.sign(s) * a; };
  return { yenv, ...Object.fromEntries(Array.from({ length: N }, (_, i) => {
    const s = dai * ((i + 0.5) / N - 0.5), o = M([F, s]);
    const f = (t) => { const g = vg(t), k = cong(g), a = lac(t) / DO, c = Math.cos(a), z = Math.sin(a), p = k ? [g - (1 - Math.cos(k * s)) / k, Math.sin(k * s) / k] : [0, s], q = M([F + di(t) + p[0] * c - p[1] * z, p[0] * z + p[1] * c]); return [q[0] - o[0], q[1] - o[1], (k * s + a) * DO]; };
    return ["v" + i, { o: o.map(so).join(" "), tx: ghi((t) => f(t)[0], dur), ty: ghi((t) => f(t)[1], dur), r: ghi((t) => f(t)[2], dur), ...DN }];
  })) };
};
/** Bốn style. */
export const veTenDam = ({ huong, ten: G, vach, net: NET, khoi: KHOI, khoiDuo = KHOI }) => {
  const D = diem(G), M = HUONG[huong], p = (q) => M(q).map(so).join(" "), H = { t: guong, p: (q) => q };
  // Góc: đúng bề rộng ở phần của nó, thêm hai lưỡi hẹp hơn 0,15 mỗi bên chui vào cạnh kề cho khỏi hở sọc; chấm tròn ở hai đầu che khe khi cạnh kề gập.
  const nhom = (k, ...x) => `<g data-part="${k}" ${AN}>${x.join("")}</g>`, tron = (x) => x.replace(/data-part="[^"]*" /, "");
  const vet = (d, c, day = 2) => tron(net("", d, c)).replace('linecap="round"', 'linecap="butt"').replace('stroke-width="2"', `stroke-width="${day}"`), dac = (d, c) => tron(mang("", d, c));
  const keo = (a, b, k = 0.8) => { const [x, y] = tru(b, a), l = Math.hypot(x, y); return [a[0] + (x / l) * k, a[1] + (y / l) * k]; };
  const cham = ([f, v], r = 0.93) => { const [x, y] = M([f, v]); return `M${so(x - r)} ${so(y)}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`; };
  const bo = (a, c1, c2, b, truoc, sau, c) => { const g = `C${p(c1)} ${p(c2)} ${p(b)}`; return vet(`M${p(a)}${g}`, c) + vet(`M${p(keo(a, truoc))}L${p(a)}${g}L${p(keo(b, sau))}`, c, 1.7) + dac(cham(a) + cham(b), c); };
  const thanh = (k, a, b, c) => { const [x, y] = M(a), l = Math.hypot(...tru(b, a)); return nhom(k, vet(`M${so(x - 0.05)} ${so(y)}H${so(x + l + 0.05)}`, c)); };
  const E1 = D.d1, E2 = D.d2, K1 = [G.duoi + R - KR, G.h], K2 = [G.duoi, G.h - R + KR], g = guong, F1 = G.duoi + R;
  const dai = (v, x = 0.05) => `M${p([F1 - x, v])}L${p([G.co + x, v])}`;
  const VE_DUOI = `${p(g(E1))}C${p(g(K1))} ${p(g(K2))} ${p(g(E2))}L${p(E2)}C${p(K2)} ${p(K1)} ${p(E1)}`;
  const hop = (a, b, r) => `M${[[a, -r], [b, -r], [b, r], [a, r]].map(p).join("L")}Z`;
  // Lòng: hai tam giác của đầu mũi, lòng thân, và hai mảng chồng qua chỗ giáp nhau (cổ, đuôi); viền thêm nét 1,5 để lấn 0,75 vào dưới nét viền, cỡ nhỏ không hở sọc.
  const day = (d, c) => tron(mang("", d, c, `stroke-linejoin="round" stroke-width="1.5" ${c === 2 ? 'stroke="var(--hi-c2,currentColor)"' : 'stroke="currentColor"'}`));
  const LONG = { than: hop(F1 - 0.05, G.co, G.h), co: hop(G.co - 1, G.co + 1.8, G.h), duoi: `M${p([F1 + 1, -G.h])}L${VE_DUOI}L${p([F1 + 1, G.h])}Z` };
  const longMui = (c) => ["t", "p"].map((k) => nhom("l" + k, day(`M${longTam(D, G, k).map(([, q]) => p(q)).join("L")}Z`, c))).join("");
  const long = (c) => longMui(c) + Object.entries(LONG).map(([k, d]) => nhom(k, day(d, c))).join("");
  // to: bản tô gộp lòng thân vào chính bộ phận của viền, bớt phần tử phải chạy.
  const vien = (c, to = false, trong = (k) => (to ? day(LONG[k], c) : "")) => nhom("mui", bo(D.mt, [G.mui[2], -G.mui[3]], [G.mui[2], G.mui[3]], D.mp, g(D.x), D.x, c))
    + nhom("duoi", trong("duoi"), vet(`M${VE_DUOI}`, c), vet(`M${p([F1 + 1, -G.h])}L${p(g(E1))}M${p(E1)}L${p([F1 + 1, G.h])}`, c, 1.7))
    + nhom("co", trong("co"), dac(cham(D.n, 1) + cham(g(D.n), 1), c)) + nhom("than", trong("than"), vet(dai(G.h) + dai(-G.h), c))
    + Object.entries(H).map(([k, h]) => nhom("c" + k, bo(h(D.x), h(D.dk1), h(D.dk2), h(D.y), h(D.mp), h(D.n), c)) + thanh("x" + k, h(D.mp), h(D.x), c) + thanh("b" + k, h(D.n), h(D.y), c)).join("");
  const vachVe = (c) => {
    if (!vach) return "";
    const N = KHUC(vach.dai), l = vach.dai / N, F = vach.f;
    return net("yenv", `M${p([F, -vach.dai / 2])}L${p([F, vach.dai / 2])}`, c) + Array.from({ length: N }, (_, i) => {
      const s = vach.dai * ((i + 0.5) / N - 0.5), a = s - l / 2 - (i && 0.04), b = s + l / 2 + (i < N - 1 && 0.04), o = (r, x, y) => `M${[[F - r, x], [F + r, x], [F + r, y], [F - r, y]].map(p).join("L")}Z`;
      return nhom("v" + i, dac(o(1, a, b), c), dac(o(0.75, i ? a - 0.7 : a, i < N - 1 ? b + 0.7 : b), c), dac(cham([F, s - l / 2], i ? 0.9 : 1) + (i < N - 1 ? "" : cham([F, s + l / 2], 1)), c));
    }).join("");
  };
  return {
    outline: net("yen", NET) + vien(1) + vachVe(2),
    "outline-duo": mo(0.3, mang("yen", NET, 2), long(2)) + net("yen", NET) + vien(1) + vachVe(1),
    fill: mang("yen", KHOI) + longMui(1) + vien(1, true) + vachVe(2),
    "fill-duo": vachVe(1) + mo(0.4, mang("yen", khoiDuo, 2), longMui(2), vien(2, true)),
  };
};

// ---- arrow-bold-right-from-line ----
export const HINH = {
  huong: "phai", ten: TEN_TU_VACH, vach: { f: 2.3333, dai: 6 },
  net: "M14.0813 18.472L21.5547 12.5214C21.8893 12.2547 21.8893 11.7454 21.5547 11.4787L14.0813 5.528C13.644 5.18 13 5.4907 13 6.0494V9H7.6667C6.9307 9 6.3333 9.5974 6.3333 10.3334V13.6667C6.3333 14.4027 6.9307 15 7.6667 15H13V17.9507C13 18.5093 13.6453 18.82 14.0813 18.472Z",
  khoi: "M22.1787 10.696L14.704 4.7453C14.1987 4.3427 13.5227 4.268 12.9427 4.548C12.3613 4.828 12 5.404 12 6.0493V8H7.6667C6.38 8 5.3333 9.0467 5.3333 10.3333V13.6667C5.3333 14.9533 6.38 16 7.6667 16H12V17.9507C12 18.596 12.3613 19.172 12.9427 19.452C13.176 19.564 13.424 19.6187 13.6693 19.6187C14.0373 19.6187 14.4013 19.4947 14.704 19.2547L22.1773 13.304C22.576 12.9853 22.8053 12.5107 22.8053 12C22.8053 11.4893 22.5773 11.0147 22.1787 10.696Z",
};
const DUR = 880;
export default {
  y: "Mũi tên tựa lưng vào vạch từ từ kéo lui, vạch oằn ra sau như dây cung căng hết cỡ, rồi dây bật phụt mũi tên vọt đi, dây còn rung qua lại mấy nhịp rồi lặng",
  spec: spec(DUR, {
    ...tenDam(DUR, HINH, {
      mui: "235S -3.4, 280L -3.4, 380O 1, 470L 1, 690G 0", duoi: "235S -1.6, 285L -1.6, 405O 1.75, 470L 1.75, 690G 0", cup: "280L 0, 335O .9, 440G -.3, 600G 0",
    }),
    ...vachCong(DUR, HINH, { di: "235S -.28, 280L -.28, 370S .5, 450G .1, 600G 0", vong: "235S -.75, 280L -.75, 370S 1, 445S -.6, 520S .45, 595S -.3, 670S .15, 745S 0" }),
  }, { tron: true }),
  ve: veTenDam(HINH),
};
