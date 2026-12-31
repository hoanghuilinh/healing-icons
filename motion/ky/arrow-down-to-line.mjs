import { spec, net, mang, mo, AN } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
// ---- Gốc của họ mũi tên mảnh có vạch (arrow-*-from-line, arrow-*-to-line) và mũi tên chéo (arrow-down-left, ...).
// Thân là chuỗi khúc thẳng dài bằng nhau, đầu tròn, xếp từ mũi về đuôi: thân ngắn lại thì khúc cuối trượt chồng lên khúc trước, khúc thừa ẩn đi, thân uốn thì các khúc gối theo đường cong.
// Không khúc nào co giãn nên nét luôn dày 2, đầu nét luôn tròn. Mũi bám đầu khúc thứ nhất và xoay theo tiếp tuyến ở đó. Vạch cũng làm như vậy, chia từ giữa ra.
//   dùng: spec(DUR, { ...tenManh(DUR, HINH, mốc), ...vachVong(DUR, HINH.vach, mốc) }, { tron: true }), ve: veManh(HINH, {...})
// HINH: mui [x, y] đỉnh mũi; huong [x, y] hướng chỉ, dài 1 ([0,1] xuống, [-1,0] trái, [-CHEO, CHEO] xuống trái...); dai: thân lúc nghỉ; toi: thân dài nhất khi động; canh: dài mỗi cánh;
//   vach: { tam: [x, y] giữa vạch, huong: chiều võng dương, dai }.
export const CHEO = Math.SQRT1_2;
const DO = 180 / Math.PI, KHUC = 9, KHUC_VACH = 10, so = (n) => +n.toFixed(4), so3 = (n) => +n.toFixed(3);
/** Mọi bộ phận lấy mẫu chung một lưới 60 khung mỗi giây, để giữa hai khung các khúc không lệch nhau. */
const luoi = (dur) => { const T = []; for (let i = 0; (i * 1000) / 60 < dur - 5; i++) T.push(so3((i * 1000) / 60)); return [...T, dur]; };
const hien = (dur) => ({ op: `0L 0, 1L 1, ${dur - 3}L 1, ${dur - 2}L 0` });
const docMoc = (ten, moc, dur) => { for (const k in moc) if (!ten.includes(k)) throw Error(`không có mốc "${k}"`); return Object.fromEntries(ten.map((k) => [k, moc[k] ? doc("tx", moc[k], dur) : () => 0])); };
/** Một khúc thẳng từ p tới q (hàm theo t) thành kênh dịch và xoay. */
const khuc = (T, o, g0, dat, dur) => {
  const D = T.map(dat); let truoc = 0;
  const g = D.map(([, , a]) => { let x = a - g0; while (x - truoc > 180) x -= 360; while (x - truoc < -180) x += 360; return (truoc = x); }), ra = (f) => T.map((t, i) => `${t}L ${so3(f(i))}`).join(", ");
  return { o: `${so(o[0])} ${so(o[1])}`, tx: ra((i) => D[i][0] - o[0]), ty: ra((i) => D[i][1] - o[1]), r: ra((i) => g[i]), ...hien(dur) };
};
/** Hình một khúc, là một mảng liền: thân phẳng đầu và chấm tròn ở hai đầu, nhỏ hơn nét một chút (ra, rb) để chỗ nối không gợn. */
const dot = (k, [x, y], [u, v], c, ra = 0.96, rb = 0.96) => {
  const L = Math.hypot(u - x, v - y), e = (u - x) / L, f = (v - y) / L, q = (s, z) => `${so(x + e * s - f * z)} ${so(y + f * s + e * z)}`, cham = (s, b) => `M${q(s - b, 0)}A${b} ${b} 0 0 1 ${q(s + b, 0)}A${b} ${b} 0 0 1 ${q(s - b, 0)}Z`;
  return mang(k, `M${q(-0.01, -1)}L${q(L + 0.01, -1)}L${q(L + 0.01, 1)}L${q(-0.01, 1)}Z${cham(0, ra)}${cham(L, rb)}M${q(-2.5, -2.5)}L${q(-2.5, -2.5)}ZM${q(L + 2.5, 2.5)}L${q(L + 2.5, 2.5)}Z`, c, AN);
};
const dai = (H) => H.toi ?? H.dai + 5;
/**
 * Bộ phận của mũi tên. Mốc (đơn vị, mặc định 0): mui, duoi: mũi, đuôi đi tới theo hướng chỉ (thân tự dài ngắn); ngang: dạt ngang; x, y: dời cả mũi tên theo khung;
 * nghieng: xoay cả mũi tên (độ, dương là theo kim đồng hồ) quanh điểm cách mũi `tam` đơn vị về phía đuôi; uon: thân cong đều, tổng số độ từ mũi tới đuôi; vay: thêm phần cong dồn về đuôi;
 * cup: hai cánh cụp về thân (âm là xoè); lech: hai cánh cùng gật một bên.
 */
export const tenManh = (dur, H, moc, tam = 0) => {
  const K = docMoc(["mui", "duoi", "ngang", "x", "y", "nghieng", "uon", "vay", "cup", "lech"], moc, dur), [dx, dy] = H.huong, l = dai(H) / KHUC, g0 = Math.atan2(dy, dx) * DO;
  const ra = (f, v, t) => [H.mui[0] + f * dx - v * dy + K.x(t), H.mui[1] + f * dy + v * dx + K.y(t)];
  const day = (t) => {
    const L = H.dai + K.mui(t) - K.duoi(t), a = K.nghieng(t) / DO, c = Math.cos(a), s = Math.sin(a), f0 = tam + K.mui(t), v0 = K.ngang(t), B = 80, P = [[-tam + f0 * c - v0 * s, f0 * s + v0 * c]];
    if (L > dai(H) + 0.01 || L < l) throw Error(`thân dài ${L.toFixed(2)} lúc ${t} ms, chỉ được từ ${l.toFixed(2)} tới ${dai(H)}`);
    for (let i = 0; i < B; i++) { const u = (i + 0.5) / B, g = a + (K.uon(t) * u + K.vay(t) * u * u) / DO, [p, q] = P[i]; P.push([p - (Math.cos(g) * L) / B, q - (Math.sin(g) * L) / B]); }
    const tai = (x) => { const z = Math.min(B - 1e-6, Math.max(0, (x / L) * B)), i = z | 0, k = z - i; return ra(P[i][0] + (P[i + 1][0] - P[i][0]) * k, P[i][1] + (P[i + 1][1] - P[i][1]) * k, t); };
    return { L, tai, goc: K.nghieng(t) };
  };
  const nho = new Map(), D = (t) => { if (!nho.has(t)) nho.set(t, day(t)); return nho.get(t); };
  // Thân đổi độ dài nhanh thì thêm mốc giữa hai khung, để khúc cuối không lệch khỏi thân.
  const T = luoi(dur).flatMap((t, j, G) => (j && Math.abs(D(t).L - D(G[j - 1]).L) > 0.8 ? [so3((t + G[j - 1]) / 2), t] : [t])), o = { yen: { o: "12 12", op: `0L 1, 1L 0, ${dur - 3}L 0, ${dur - 2}L 1` } };
  for (let i = 0; i < KHUC; i++) {
    const nghi = Math.min(i * l, H.dai - l) + l / 2, goc = ra(-nghi, 0, 0);
    o["t" + i] = khuc(T, goc, g0, (t) => { const { L, tai } = D(t), a = Math.min(i * l, L - l), p = tai(a), q = tai(a + l); return [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2, Math.atan2(p[1] - q[1], p[0] - q[0]) * DO]; }, dur);
    // Khúc nằm trọn dưới khúc khác thì ẩn; hiện trước và tắt sau một khung nên không thấy lúc đổi.
    const can = T.map((t) => i * l < D(t).L - 1e-6), ro = T.map((_, j) => !!(can[j - 1] || can[j] || can[j + 1]));
    if (ro.includes(false)) o["t" + i].op = [`0L 0, 1L ${+ro[0]}`, ...T.slice(1, -1).map((t, j) => `${t}L ${+ro[j + 1]}`), `${dur - 3}L ${+ro.at(-1)}, ${dur - 2}L 0`].join(", ");
  }
  // Cánh trái (t) và phải (p) của người đi theo mũi, xoay quanh chính đỉnh mũi.
  for (const [k, h] of [["ct", -1], ["cp", 1]]) o[k] = khuc(T, H.mui, 0, (t) => [...D(t).tai(0), D(t).goc + K.lech(t) + h * K.cup(t)], dur);
  return o;
};
/** Bộ phận của vạch, giữ nguyên chiều dài khi cong. di: cả vạch dời theo chiều võng; vong: võng đều như dây cung; num: chỉ trũng quanh giữa như mặt nước bị kéo (rộng `be` nửa vạch); lac: chao quanh giữa, độ. */
export const vachVong = (dur, V, moc, be = 0.85) => {
  const K = docMoc(["di", "vong", "num", "lac"], moc, dur), T = luoi(dur), [dx, dy] = V.huong, R = V.dai / 2, l = V.dai / KHUC_VACH, g0 = Math.atan2(-dx, dy) * DO, nho = new Map();
  const ra = (f, v) => [V.tam[0] + f * dx + v * dy, V.tam[1] + f * dy - v * dx];
  const D = (t) => {
    if (nho.has(t)) return nho.get(t);
    const w = (x) => { const u = x / R, b = Math.min(1, Math.abs(u) / be); return K.vong(t) * (1 - u * u) + (K.num(t) * (1 + Math.cos(Math.PI * b))) / 2; }, B = 20, P = [[0, w(0)]], a = K.lac(t) / DO, c = Math.cos(a), s = Math.sin(a);
    for (let i = 1, x = 0; i <= (KHUC_VACH / 2) * B; i++) { const e = (w(x + 0.01) - w(x)) / 0.01; x += l / B / Math.hypot(1, e); P.push([x, w(x)]); }
    const f = (i) => { const [x, y] = P[Math.abs(i) * B], v = i < 0 ? -x : x; return ra(y * c + v * s + K.di(t), v * c - y * s); };
    nho.set(t, f); return f;
  };
  return Object.fromEntries(Array.from({ length: KHUC_VACH }, (_, j) => { const i = j - KHUC_VACH / 2; return ["v" + j, khuc(T, ra(0, (i + 0.5) * l), g0, (t) => { const p = D(t)(i), q = D(t)(i + 1); return [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2, Math.atan2(q[1] - p[1], q[0] - p[0]) * DO]; }, dur)]; }));
};
/** Tên các bộ phận, để đo khe. */
export const BP = { than: Array.from({ length: KHUC }, (_, i) => "t" + i), canh: ["ct", "cp"], vach: Array.from({ length: KHUC_VACH }, (_, i) => "v" + i) };
/** Bốn style. ten: đường gốc bản tô của mũi tên lúc nghỉ [fill, fill-duo], hoặc { than: [fill, fill-duo], dau: [...] } khi thân là lớp màu 2 (mũi tên chéo). */
export const veManh = (H, ten) => {
  const [dx, dy] = H.huong, p = (f, v) => `${so(H.mui[0] + f * dx - v * dy)} ${so(H.mui[1] + f * dy + v * dx)}`, P = (f) => [H.mui[0] + f * dx, H.mui[1] + f * dy], l = dai(H) / KHUC, w = H.canh * CHEO, V = H.vach, hai = !!ten.than;
  const than = (c) => BP.than.map((k, i) => { const a = Math.min(i * l, H.dai - l); return dot(k, P(-a), P(-a - l), c); }).join(""), dau = net("ct", `M${p(0, 0)}L${p(-w, -w)}`, 1, AN) + net("cp", `M${p(0, 0)}L${p(-w, w)}`, 1, AN);
  const thanYen = (c) => net("yen", `M${p(0, 0)}L${p(-H.dai, 0)}`, c), dauYen = net("yen", `M${p(-w, -w)}L${p(0, 0)}L${p(-w, w)}`);
  const vach = (c) => { if (!V) return ""; const [a, b] = V.huong, Q = (v) => [V.tam[0] + v * b, V.tam[1] - v * a], q = (v) => Q(v).map(so).join(" "), k = V.dai / KHUC_VACH; return net("yen", `M${q(-V.dai / 2)}L${q(V.dai / 2)}`, c) + BP.vach.map((t, j) => dot(t, Q((j - KHUC_VACH / 2) * k), Q((j + 1 - KHUC_VACH / 2) * k), c, j ? undefined : 1, j < KHUC_VACH - 1 ? undefined : 1)).join(""); };
  const lien = net("yen", `M${p(0, 0)}L${p(-H.dai, 0)}M${p(-w, -w)}L${p(0, 0)}L${p(-w, w)}`), nen = (c) => vach(c) + (hai && c === 2 ? thanYen(2) + than(2) + dauYen : lien + than(1)) + dau;
  return {
    outline: nen(2), "outline-duo": nen(1),
    fill: vach(2) + (hai ? mang("yen", ten.than[0], 2) + than(2) + mang("yen", ten.dau[0]) : mang("yen", ten[0]) + than(1)) + dau,
    "fill-duo": hai ? mo(0.4, mang("yen", ten.than[1], 2), than(2)) + mang("yen", ten.dau[1]) + dau : mo(0.4, vach(2)) + mang("yen", ten[1]) + than(1) + dau,
  };
};

// ---- arrow-down-to-line ----
export const HINH = { mui: [12, 16.3333], huong: [0, 1], dai: 12.6667, toi: 15.6, canh: 7.5425, vach: { tam: [12, 20.3333], huong: [0, 1], dai: 16.6667 } };
const DUR = 900;
export default {
  y: "Mũi tên rướn đuôi lên ngắm rồi phóng xuống cắm phập vào vạch, vạch võng trĩu xuống, đuôi quật qua quật lại như phi tiêu vừa găm vào bảng, rồi vạch bật lại đẩy mũi tên về chỗ",
  spec: spec(DUR, {
    ...tenManh(DUR, HINH, {
      mui: "150S -1.2, 175L -1.2, 240F 1.1, 285O 2.8, 500L 2.8, 610S .45, 740S -.4, 850S 0", duoi: "150S -2.3, 180L -2.3, 245F 1.2, 290O 4.4, 350S 2.6, 500L 2.6, 610S .45, 740S -.4, 850S 0",
      nghieng: "240L 0, 295S 4, 370S -3, 445S 2, 520S -1, 600S 0", uon: "240L 0, 295S 29, 370S -21, 445S 15, 520S -9, 595S 4, 670S 0", cup: "150S 5, 235L 5, 280O -5, 400S 0",
    }),
    ...vachVong(DUR, HINH.vach, { vong: "240L 0, 285O 1.55, 500L 1.55, 610S -.75, 700S .3, 790S 0", di: "240L 0, 285O .05, 500L .05, 640S 0" }),
  }, { tron: true }),
  ve: veManh(HINH, [
    "M11.2933 17.04c.1947.1947.4507.2933.7067.2933s.512-.0973.7067-.2933l5.3333-5.3333c.3907-.3907.3907-1.024 0-1.4147s-1.024-.3907-1.4147 0l-3.6267 3.6267V3.6667c0-.552-.448-1-1-1s-1 .448-1 1v10.252l-3.6267-3.6267c-.3907-.3907-1.024-.3907-1.4147 0s-.3907 1.024 0 1.4147l5.3333 5.3333Z",
    "M11.2933 17.04C11.488 17.2347 11.744 17.3333 12 17.3333 12.256 17.3333 12.512 17.236 12.7067 17.04L18.04 11.7067C18.4307 11.316 18.4307 10.6827 18.04 10.292 17.6493 9.9013 17.016 9.9013 16.6253 10.292L12.9987 13.9187V3.6667C12.9987 3.1147 12.5507 2.6667 11.9987 2.6667 11.4467 2.6667 10.9987 3.1147 10.9987 3.6667V13.9187L7.372 10.292C6.9813 9.9013 6.348 9.9013 5.9573 10.292 5.5666 10.6827 5.5666 11.316 5.9573 11.7067L11.2906 17.04H11.2933Z",
  ]),
};
