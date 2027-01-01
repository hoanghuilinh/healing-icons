import { spec, net, mang, mo, AN } from "./_dung.mjs";
import { doc, tach } from "../ky-td/_td.mjs";
// ---- Dùng chung cho mũi tên đậm (arrow-bold-*). Hình viết theo hướng chỉ: f chạy theo mũi (đuôi nhỏ, đầu lớn), v chạy ngang, trục mũi tên ở v = 0.
// Viền chẻ thành năm góc bo (đầu mũi, hai cánh, hai góc đuôi), hai khớp cổ và bảy cạnh thẳng nối giữa; góc chỉ dời và xoay, cạnh chỉ dài ngắn dọc theo chính nó,
// nên kéo, bẹp, xoè thế nào nét vẫn đúng 2 và góc bo không méo. Vạch là một loạt cung liền nét vẽ sẵn (từng độ võng), mỗi lúc chỉ hiện một cung, giữ nguyên chiều dài.
//   spec: spec(DUR, { ...tenDam(DUR, HINH, moc), ...vachCong(DUR, HINH, mocVach) }, { tron: true }), ve: veTenDam(HINH)
// HINH: huong ("phai" hay "len"), ten (GOC_NGAN, GOC_TO...), vach (f, dai, vong: độ võng nhỏ nhất và lớn nhất ở cả hai bản), net / khoi / khoiDuo là đường gốc của icon.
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
// Số khung 60 hình mỗi giây của lượt, đúng lưới mà bộ máy lấy mẫu: mốc nằm trên lưới thì không bị bộ máy gộp mất.
const KHUNG = (dur) => Math.round(dur * 0.06);
/** Ghi hàm theo thời gian thành dãy mốc thẳng, bỏ mốc nào nội suy lại sai dưới "sai" (mẫu là từng khung hình). */
const gon = (f, dur, sai) => {
  const n = KHUNG(dur), T = Array.from({ length: n + 1 }, (_, i) => (dur * i) / n), V = T.map(f), giu = [0];
  const chia = (a, b) => { let m = 0, x = 0; for (let i = a + 1; i < b; i++) { const e = Math.abs(V[i] - V[a] - ((V[b] - V[a]) * (i - a)) / (b - a)); if (e > x) { x = e; m = i; } } if (x > sai) { chia(a, m); chia(m, b); } else giu.push(b); };
  chia(0, n);
  return giu.map((i) => `${+T[i].toFixed(3)}L ${+V[i].toFixed(3)}`).join(", ");
};
const SAI = { tx: 0.012, ty: 0.012, r: 0.05, k: 0.05, sx: 0.0015, sy: 0.0015 };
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
  const n = KHUNG(dur), L = Array.from({ length: n + 1 }, (_, i) => dang((dur * i) / n)), G1 = (f, k) => gon((t) => f(L[Math.min(n, Math.round((t / dur) * n))]), dur, SAI[k]);
  const dich = (p0, f) => { const q0 = M(p0); return { o: q0.map(so).join(" "), tx: G1((d) => M(f(d))[0] - q0[0], "tx"), ty: G1((d) => M(f(d))[1] - q0[1], "ty") }; };
  const o = {}, H = { t: guong, p: (p) => p };
  const khoi = (k, p0) => { o[k] = { ...dich(p0, (d) => d.P[k].f(p0)), r: G1((d) => d.P[k].g * DO, "r"), ...HIEN(dur) }; };
  khoi("mui", [G.mui[0], 0]); khoi("co", [G.co, 0]); khoi("duoi", [G.duoi, 0]);
  // Cạnh vẽ nằm ngang từ điểm đầu, xoay về hướng thật rồi co giãn dọc theo chính nó.
  const canh = (ten, [ka, a], [kb, b]) => { const v0 = tru(M(b), M(a)), g0 = goc(v0), l0 = Math.hypot(...v0), V = (d) => tru(M(d.P[kb].f(b)), M(d.P[ka].f(a))); o[ten] = { ...dich(a, (d) => d.P[ka].f(a)), r: G1((d) => (g0 + vong(goc(V(d)) - g0)) * DO, "r"), sx: G1((d) => Math.hypot(...V(d)) / l0, "sx"), ...HIEN(dur) }; };
  const tam3 = (ten, A) => {
    const S = A.map(([, p]) => M(p)), [p0, q0, s0] = S, [a, b] = tru(q0, p0), [c, e] = tru(s0, p0), DT = a * e - b * c, MT = (d) => { const [p, q, s] = A.map(([k, z]) => M(d.P[k].f(z))), [u, w] = tru(q, p), [i, j] = tru(s, p); return tach((u * e - i * b) / DT, (w * e - j * b) / DT, (i * a - u * c) / DT, (j * a - w * c) / DT); };
    o[ten] = { ...dich(A[0][1], (d) => d.P[A[0][0]].f(A[0][1])), ...Object.fromEntries(["r", "k", "sx", "sy"].map((k) => [k, G1((d) => MT(d)[k], k)])), ...HIEN(dur) };
  };
  for (const [k, h] of Object.entries(H)) {
    khoi("c" + k, h(CT));
    canh("x" + k, ["mui", h(D.mp)], ["c" + k, h(D.x)]); canh("b" + k, ["co", h(D.n)], ["c" + k, h(D.y)]);
    tam3("l" + k, longTam(D, G, k));
  }
  // Hai thành thân (và lòng thân ở bản tô) là một bộ phận, dài ngắn dọc trục.
  o.than = { ...dich([G.duoi + R, 0], (d) => d.day), r: G1((d) => d.a * DO, "r"), [huong === "phai" ? "sx" : "sy"]: G1((d) => d.dai, "sx"), ...HIEN(dur) };
  return { yen: { o: "12 12", op: `0L 1, 1L 0, ${dur - 3}L 0, ${dur - 2}L 1` }, ...o };
};
// Lòng đầu mũi là hai tam giác chồng nhau ở giữa: chóp, một cánh, khớp cổ bên kia.
const longTam = (D, G, k) => { const h = k === "t" ? guong : (p) => p; return [["mui", [G.mui[0], 0]], ["c" + k, h(D.giua)], ["co", h(guong(D.n))]]; };
// Các độ võng vẽ sẵn: gần thẳng thì dày hơn vì mắt bắt được từng nấc.
const MUC = [0.1, 0.22, 0.36, 0.52, 0.7, 0.9, 1.1, 1.3, 1.5, 1.7, 1.9, 2.1, 2.3, 2.5];
const mucCua = ([a, b]) => [...MUC.filter((m) => m < 0.1 - a).map((m) => -m).reverse(), 0, ...MUC.filter((m) => m < b + 0.1)];
const tenMuc = (m) => (m ? `v${m < 0 ? "a" : "d"}${Math.round(Math.abs(m) * 100)}` : "yenv");
/** Độ cong của cung dài "dai" có độ võng s. */
const congCua = (s, dai) => { const y = Math.abs(s); if (y < 1e-4) return 0; let a = 0, b = Math.PI / dai; for (let i = 0; i < 40; i++) { const k = (a + b) / 2; if ((1 - Math.cos((k * dai) / 2)) / k < y) a = k; else b = k; } return Math.sign(s) * a; };
/** Mốc đổi hình ngay trước khung 60 Hz thứ i: 11,3 ms sau khung trước (không khung nào của màn 75 đến 240 Hz rơi vào), dịch thêm nếu sát lưới lấy mẫu của bộ máy (mốc cách nhau dưới 0,5 ms bị bỏ). Bật: t L 0, t+0.6 L 1. Tắt: t-1 L 1, t-0.4 L 0. */
export const mocDoi = (i, dur) => { const b = dur / KHUNG(dur); let t = (i - 0.32) / 0.06; while ([-1, 0, 0.6].some((d) => Math.abs((t + d) / b - Math.round((t + d) / b)) * b < 0.6)) t += 0.1; return +t.toFixed(1); };
/**
 * Bộ phận của vạch: di: hai đầu vạch đi tới; vong: giữa vạch võng thêm so với hai đầu (dương là về phía mũi chỉ); lac: cả vạch chao (độ) quanh giữa.
 * "vach" mang mọi cung (dời, chao liên tục); mỗi cung chỉ bật tắt, cung đang hiện là nấc gần độ võng thật nhất. Cung đặt theo chỗ đứng trung bình (2/3 độ võng) nên đổi nấc lệch không quá 0,07.
 */
export const vachCong = (dur, { huong, vach: { f: F, vong: VG } }, moc) => {
  const [di, vg, lac] = ["di", "vong", "lac"].map((k) => (moc[k] ? doc("tx", moc[k], dur) : () => 0)), M = HUONG[huong], o0 = M([F, 0]), CAC = mucCua(VG);
  const cho = (t) => { const a = lac(t) / DO, g = (vg(t) * 2) / 3; return tru(M([F + di(t) + g * Math.cos(a), g * Math.sin(a)]), o0); };
  const o = o0.map(so).join(" "), gan = (g) => CAC.reduce((p, q) => (Math.abs(q - g) < Math.abs(p - g) ? q : p)), doan = [];
  // Đổi cung giữa hai khung hình, trong 0,6 ms, để khung nào cũng chỉ thấy đúng một cung. Mốc tắt trừ 1 ms vì track() tự cho phần sắp ẩn ở lại thêm 1 ms.
  const n = KHUNG(dur);
  for (let i = 0; i <= n; i++) { const m = i > n - 2 ? 0 : gan(vg((dur * i) / n)); if (doan.at(-1)?.m !== m) doan.push({ m, t: i && mocDoi(i, dur) }); }
  const op = (m) => doan.map((d, i) => (d.m !== m ? "" : `${i ? `${d.t}L 0, ${so(d.t + 0.6)}L 1` : "0L 1"}${doan[i + 1] ? `, ${so(doan[i + 1].t - 1)}L 1, ${so(doan[i + 1].t - 0.4)}L 0` : ""}`)).filter(Boolean).join(", ");
  return {
    vach: { o, tx: gon((t) => cho(t)[0], dur, SAI.tx), ty: gon((t) => cho(t)[1], dur, SAI.ty), ...(moc.lac ? { r: gon(lac, dur, SAI.r) } : {}) },
    ...Object.fromEntries([...new Set(doan.map((d) => d.m))].map((m) => [tenMuc(m), { o, up: "vach", op: (m === doan[0].m ? "" : "0L 0, ") + op(m) }])),
  };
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
    const { f: F, dai: l } = vach;
    return mucCua(vach.vong).map((m) => {
      const k = congCua(m, l), h = k ? Math.sin((k * l) / 2) / k : l / 2, e = F - (m * 2) / 3, r = k && so(1 / Math.abs(k));
      return net(tenMuc(m), `M${p([e, -h])}${m ? `A${r} ${r} 0 0 ${m > 0 ? 1 : 0} ` : "L"}${p([e, h])}`, c, m ? AN : "");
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
  huong: "phai", ten: TEN_TU_VACH, vach: { f: 2.3333, dai: 6, vong: [-1.25, 1] },
  net: "M14.0813 18.472L21.5547 12.5214C21.8893 12.2547 21.8893 11.7454 21.5547 11.4787L14.0813 5.528C13.644 5.18 13 5.4907 13 6.0494V9H7.6667C6.9307 9 6.3333 9.5974 6.3333 10.3334V13.6667C6.3333 14.4027 6.9307 15 7.6667 15H13V17.9507C13 18.5093 13.6453 18.82 14.0813 18.472Z",
  khoi: "M22.1787 10.696L14.704 4.7453C14.1987 4.3427 13.5227 4.268 12.9427 4.548C12.3613 4.828 12 5.404 12 6.0493V8H7.6667C6.38 8 5.3333 9.0467 5.3333 10.3333V13.6667C5.3333 14.9533 6.38 16 7.6667 16H12V17.9507C12 18.596 12.3613 19.172 12.9427 19.452C13.176 19.564 13.424 19.6187 13.6693 19.6187C14.0373 19.6187 14.4013 19.4947 14.704 19.2547L22.1773 13.304C22.576 12.9853 22.8053 12.5107 22.8053 12C22.8053 11.4893 22.5773 11.0147 22.1787 10.696Z",
};
const DUR = 880;
export default {
  y: "Mũi tên tựa lưng vào vạch từ từ kéo lui, vạch oằn ra sau như dây cung căng hết cỡ, rồi dây bật phụt mũi tên vọt đi, dây còn rung qua lại mấy nhịp rồi lặng",
  spec: spec(DUR, {
    ...tenDam(DUR, HINH, {
      mui: "235S -3.4, 280L -3.4, 385O 1, 470L 1, 690G 0", duoi: "235S -1.6, 285L -1.6, 325F -.1, 420O 1.55, 470L 1.55, 690G 0", cup: "280L 0, 335O .9, 440G -.3, 600G 0",
    }),
    ...vachCong(DUR, HINH, { di: "235S -.28, 280L -.28, 345S .5, 470L .5, 640G 0", vong: "235S -.75, 280L -.75, 345S 1, 440S -.4, 520S .45, 595S -.3, 670S .15, 745S 0" }),
  }, { tron: true }),
  ve: veTenDam(HINH),
};
