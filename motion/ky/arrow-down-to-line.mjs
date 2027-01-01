import { spec, net, mang, mo, AN } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
// ---- Gốc của họ mũi tên mảnh có vạch (arrow-*-from-line, arrow-*-to-line) và mũi tên chéo (arrow-down-left, ...).
// Lúc thẳng: thân là một nét liền (tl) gắn vào mũi, dài ngắn bằng kênh d (giấu bớt từ đuôi); vạch là một nét liền (vl). Lúc cong mới đổi sang chuỗi khúc (t0.., v0..), đổi đúng khung hình lúc hai hình trùng nhau.
// Khúc không mang đầu tròn dày bằng nét (chỗ chồng sẽ thành hạt), chỉ có chấm nhỏ hơn nét che khe ở khớp. Bộ phận "ten" mang cả mũi tên nghiêng và dời (up một cấp), nên khúc chỉ phải tả phần cong.
// Mốc của khúc được khớp lại bằng các đường cong có tên (hàm khop), không ghi từng khung.
// DUR nên là bội của 50 ms: lệch lưới 60 khung mỗi giây thì các khúc lệch nhau ở khớp (răng cưa); mốc của uon, duoi đổi nhanh cũng nên nằm trên lưới.
//   dùng: spec(DUR, { ...tenManh(DUR, HINH, mốc), ...vachVong(DUR, HINH.vach, mốc) }, { tron: true }), ve: veManh(HINH, {...})
// HINH: mui [x, y] đỉnh mũi; huong [x, y] hướng chỉ, dài 1 ([0,1] xuống, [-1,0] trái, [-CHEO, CHEO] xuống trái...); dai: thân lúc nghỉ; toi: thân dài nhất khi động; canh: dài mỗi cánh;
//   khuc: số khúc thân, chỉ ghi khi thân có uốn; vach: { tam: [x, y] giữa vạch, huong: chiều võng dương, dai, khuc: số khúc, chẵn, mặc định 8 }.
export const CHEO = Math.SQRT1_2;
const DO = 180 / Math.PI, KHUNG = 1000 / 60, DUOI = 2.5, so = (n) => +n.toFixed(4), so2 = (n) => +n.toFixed(2), so3 = (n) => +n.toFixed(3);
const docMoc = (ten, moc, dur) => { for (const k in moc) if (!ten.includes(k)) throw Error(`không có mốc "${k}"`); return Object.fromEntries(ten.map((k) => [k, moc[k] ? doc("tx", moc[k], dur) : () => 0])); };
/** Dãy mốc nhân với k; bỏ hẳn kênh khi không có gì. */
const nhan = (moc, k) => (moc && Math.abs(k) > 1e-6 ? moc.replace(/(-?[\d.]+)(?=\s*(,|$))/g, (x) => so3(x * k)) : undefined);
const gon = (o) => Object.fromEntries(Object.entries(o).filter(([, v]) => v !== undefined));
/** Khoảng [a, b] trọn khung hình bao lấy mọi lúc f vượt nguong (cong ít hơn thế thì mắt không thấy, cứ để nét liền). */
const khoang = (f, dur, nguong) => { let a = -1, b = -1; const n = Math.floor(dur / KHUNG - 0.3); for (let i = 0; i <= n * 4; i++) if (Math.abs(f((i * KHUNG) / 4)) > nguong) { if (a < 0) a = Math.max(0, Math.ceil(i / 4) - 1); b = Math.floor(i / 4) + 1; } return a < 0 ? null : [a, Math.min(b, n)]; };
const mau = new Map([["L", (t) => t / 1000], ...["S", "O", "F", "G"].map((c) => [c, doc("tx", `0L 0, 1000${c} 1`, 1000)])]);
/** Thời điểm được đặt mốc: lưới khung hình và chính các mốc đã viết tay. */
const nut = (...moc) => moc.flatMap((m) => (m ?? "").split(",").map(parseFloat).filter((x) => x > 0));
/** Tìm ít mốc nhất để f trong khoảng [a, b] khung hình lệch không quá sai. */
const khop = (f, [a, b], sai, them = []) => {
  const A = a * KHUNG, B = b * KHUNG, N = [...Array.from({ length: b - a + 1 }, (_, i) => so3((a + i) * KHUNG)), ...them.filter((t) => t > A && t < B)].sort((x, y) => x - y).filter((t, i, G) => !i || t - G[i - 1] > 0.5);
  const T = N.flatMap((t, i) => (i ? [(t + N[i - 1]) / 2, t] : [t])), v = T.map(f), ra = [`0L ${so2(v[0])}`];
  if (a) ra.push(`${N[0]}L ${so2(v[0])}`);
  for (let i = 0; i < T.length - 1; ) {
    let tot = [i + 2, "L"];
    for (let j = i + 4; j < T.length; j += 2) for (const [c, e] of mau) { let ok = true; for (let k = i + 1; ok && k < j; k++) ok = Math.abs(v[i] + (v[j] - v[i]) * e(((T[k] - T[i]) / (T[j] - T[i])) * 1000) - v[k]) <= sai; if (ok) { tot = [j, c]; break; } }
    i = tot[0]; ra.push(`${T[i]}${tot[1]} ${so2(v[i])}`);
  }
  return ra.join(", ");
};
/** Bật (cong) hoặc tắt (thang) trong khoảng [a, b] khung; ngoài ra [t0, t1] là lúc hình động có mặt. */
const doi = (kh, dur, cong) => {
  const a = so3(kh[0] * KHUNG), b = so3(kh[1] * KHUNG), z = dur - 3 - b < 20;
  if (cong) return `0L 0, ${a || 0}L 0, ${so3(a + 1)}L 1, ${z ? dur - 3 : b}L 1, ${z ? dur - 2 : so3(b + 1)}L 0`.replace("0L 0, 0L 0", "0L 0");
  return `0L 0, 1L ${a ? 1 : 0}${a ? `, ${a}L 1, ${so3(a + 1)}L 0` : ""}${z ? "" : `, ${b}L 0, ${so3(b + 1)}L 1, ${dur - 3}L 1, ${dur - 2}L 0`}`;
};
/** Nửa góc gập ở khớp b (tính bằng đơn vị ở mép nét): khúc phải thò thêm chừng ấy để mép ngoài không hở. */
const gap = (a, b, c) => (a && c ? Math.abs(Math.tan((Math.atan2((b[0] - a[0]) * (c[1] - b[1]) - (b[1] - a[1]) * (c[0] - b[0]), (b[0] - a[0]) * (c[0] - b[0]) + (b[1] - a[1]) * (c[1] - b[1])) || 0) / 2)) : 0);
/** Mốc của một khúc: [khớp trước, đầu, cuối, khớp sau] theo t; hình khúc nằm ngang, giữa khúc ở 12 12 (xoay quanh giữa thì sai số ở hai khớp nhỏ nhất), dài l. */
const khucMoc = (kh, dat, l, them, nutThem) => {
  const nho = new Map(); let truoc;
  const D = (t) => { if (!nho.has(t)) { const [u, p, q, v] = dat(t), x = q[0] - p[0], y = q[1] - p[1]; let g = Math.atan2(y, x) * DO; if (truoc !== undefined) while (Math.abs(g - truoc) > 180) g += g < truoc ? 360 : -360; truoc = g; nho.set(t, [(p[0] + q[0]) / 2 - 12, (p[1] + q[1]) / 2 - 12, g, (Math.hypot(x, y) + gap(u, p, q) + gap(p, q, v)) / l]); } return nho.get(t); };
  const k = (i, sai) => khop((t) => D(t)[i], kh, sai, nutThem);
  return { o: "12 12", ...them, tx: k(0, 0.015), ty: k(1, 0.015), r: k(2, 0.2), sx: k(3, 0.008) };
};
/** Hình một khúc dài l, gần như không chồng lên khúc bên cạnh (chồng nhiều thì mép nét nổi hạt), chấm ở khớp nhỏ hơn nét; cuoi, dau: đầu ấy là đầu nét, bo tròn. */
const HO = 0.02, dot = (k, l, c, cuoi, dau) => {
  const x = so2(12 - l / 2 - (dau ? 0 : HO)), n = so2(l + (cuoi ? 0 : HO) + (dau ? 0 : HO)), k0 = so2(12 - l / 2);
  return mang(k, `M${x} 11h${n}${cuoi ? "a1 1 0 0 1 0 2" : "v2"}h-${n}${dau ? "a1 1 0 0 1 0-2" : ""}z${dau ? "" : `M${so2(k0 - 0.85)} 12a.85.85 0 0 1 1.7 0a.85.85 0 0 1-1.7 0z`}`, c, AN);
};
const dai = (H) => H.toi ?? H.dai + 5, chia = (H) => (dai(H) - DUOI) / (H.khuc - 1);
/**
 * Bộ phận của mũi tên. Mốc (đơn vị, mặc định 0): mui, duoi: mũi, đuôi đi tới theo hướng chỉ (thân tự dài ngắn); ngang: dạt ngang; x, y: dời cả mũi tên theo khung;
 * nghieng: xoay cả mũi tên (độ, dương là theo kim đồng hồ) quanh điểm cách mũi `tam` đơn vị về phía đuôi; uon: thân cong đều, tổng số độ từ mũi tới đuôi; vay: thêm phần cong dồn về đuôi;
 * cup: hai cánh cụp về thân (âm là xoè); lech: hai cánh cùng gật một bên.
 */
export const tenManh = (dur, H, moc, tam = 0) => {
  const K = docMoc(["mui", "duoi", "ngang", "x", "y", "nghieng", "uon", "vay", "cup", "lech"], moc, dur), [dx, dy] = H.huong, up = moc.x || moc.y || moc.nghieng ? { up: "ten" } : {}, m = H.mui.map(so).join(" ");
  const L = (t) => { const l = H.dai + K.mui(t) - K.duoi(t); if (l > dai(H) + 0.01 || l < DUOI + 1) throw Error(`thân dài ${l.toFixed(2)} lúc ${t.toFixed()} ms, chỉ được từ ${DUOI + 1} tới ${dai(H)}`); return l; };
  const theo = gon({ tx: nhan(moc.mui, dx), ty: nhan(moc.mui, dy), tx2: nhan(moc.ngang, -dy), ty2: nhan(moc.ngang, dx) }), het = Math.floor(dur / KHUNG), hien = `0L 0, 1L 1, ${dur - 3}L 1, ${dur - 2}L 0`;
  const cong = moc.uon || moc.vay ? khoang((t) => Math.abs(K.uon(t)) + Math.abs(K.vay(t)), dur, 0.8) : null;
  if (cong && !H.khuc) throw Error("thân có uốn thì HINH phải có khuc");
  const o = { yen: { o: "12 12", op: `0L 1, 1L 0, ${dur - 3}L 0, ${dur - 2}L 1` } };
  if (up.up) o.ten = gon({ o: `${so(H.mui[0] - tam * dx)} ${so(H.mui[1] - tam * dy)}`, tx: moc.x, ty: moc.y, r: moc.nghieng });
  o.tl = { o: m, ...up, ...theo, ...(moc.mui || moc.duoi ? { d: khop((t) => (100 * (1 - L(t) / dai(H))) / 1.01, [0, het], 0.12, nut(moc.mui, moc.duoi)).replace(/(-?[\d.]+)(?=,|$)/g, (x) => so(x / 100)) } : {}), op: cong ? doi(cong, dur, false) : hien };
  if (cong) {
    const n = H.khuc, nho = new Map(), ra = (f, v) => [H.mui[0] + f * dx - v * dy, H.mui[1] + f * dy + v * dx];
    const D = (t) => {
      if (nho.has(t)) return nho.get(t);
      const l = L(t), B = 90, P = [[K.mui(t), K.ngang(t)]];
      for (let i = 0; i < B; i++) { const u = (i + 0.5) / B, g = (K.uon(t) * u + K.vay(t) * u * u) / DO, [p, q] = P[i]; P.push([p - (Math.cos(g) * l) / B, q - (Math.sin(g) * l) / B]); }
      const tai = (x) => { const z = Math.min(B - 1e-6, (x / l) * B), i = z | 0, k = z - i; return ra(P[i][0] + (P[i + 1][0] - P[i][0]) * k, P[i][1] + (P[i + 1][1] - P[i][1]) * k); };
      const r = Array.from({ length: n + 1 }, (_, i) => tai(i < n ? ((l - DUOI) * i) / (n - 1) : l)); nho.set(t, r); return r;
    };
    const op = doi(cong, dur, true), nutThan = nut(moc.mui, moc.duoi, moc.ngang, moc.uon, moc.vay);
    for (let i = 0; i < n; i++) o["t" + i] = gon({ ...khucMoc(cong, (t) => [D(t)[i - 1], ...D(t).slice(i, i + 3)], i < n - 1 ? chia(H) : DUOI, up, nutThan), op });
  }
  // Cánh trái (t) và phải (p) của người đi theo mũi, xoay quanh chính đỉnh mũi.
  for (const [k, h] of [["ct", -1], ["cp", 1]]) o[k] = gon({ o: m, ...up, ...theo, r: moc.lech, r2: nhan(moc.cup, h), op: hien });
  return o;
};
/** Bộ phận của vạch, giữ nguyên chiều dài khi cong. di: cả vạch dời theo chiều võng; vong: võng đều như dây cung; num: chỉ trũng quanh giữa như mặt nước bị kéo (rộng `be` nửa vạch); lac: chao quanh giữa, độ. */
export const vachVong = (dur, V, moc, be = 0.85) => {
  const K = docMoc(["di", "vong", "num", "lac"], moc, dur), [dx, dy] = V.huong, n = V.khuc ?? 8, R = V.dai / 2, l = V.dai / n, B = 20, nho = new Map(), o = V.tam.map(so).join(" ");
  const cong = khoang((t) => Math.abs(K.vong(t)) + Math.abs(K.num(t)), dur, 0.06), dong = gon({ tx: nhan(moc.di, dx), ty: nhan(moc.di, dy), r: moc.lac }), up = Object.keys(dong).length ? { up: "vach" } : {};
  if (!cong) return { vl: { o, ...dong } };
  const D = (t) => {
    if (nho.has(t)) return nho.get(t);
    const w = (x) => { const u = x / R, b = Math.min(1, Math.abs(u) / be); return K.vong(t) * (1 - u * u) + (K.num(t) * (1 + Math.cos(Math.PI * b))) / 2; }, P = [[0, w(0)]];
    for (let i = 1, x = 0; i <= (n / 2) * B; i++) { const e = (w(x + 0.01) - w(x)) / 0.01; x += l / B / Math.hypot(1, e); P.push([x, w(x)]); }
    const f = (i) => { const [x, y] = P[Math.abs(i) * B], v = i < 0 ? -x : x; return [V.tam[0] + y * dx + v * dy, V.tam[1] + y * dy - v * dx]; };
    nho.set(t, f); return f;
  };
  const op = doi(cong, dur, true), a = so3(cong[0] * KHUNG), b = so3(cong[1] * KHUNG);
  return {
    ...(up.up ? { vach: { o, ...dong } } : {}), vl: { o, ...dong, op: `0L 1, ${a}L 1, ${so3(a + 1)}L 0, ${b}L 0, ${so3(b + 1)}L 1` },
    ...Object.fromEntries(Array.from({ length: n }, (_, j) => ["v" + j, gon({ ...khucMoc(cong, (t) => [-1, 0, 1, 2].map((i) => (j + i < 0 || j + i > n ? undefined : D(t)(j + i - n / 2))), l, up, nut(moc.vong, moc.num)), op })])),
  };
};
/** Tên các bộ phận, để đo khe. */
export const BP = { than: ["tl", ...Array.from({ length: 8 }, (_, i) => "t" + i)], canh: ["ct", "cp"], vach: ["vl", ...Array.from({ length: 12 }, (_, i) => "v" + i)] };
/** Bốn style. ten: đường gốc bản tô của mũi tên lúc nghỉ [fill, fill-duo], hoặc { than: [fill, fill-duo], dau: [...] } khi thân là lớp màu 2 (mũi tên chéo). */
export const veManh = (H, ten) => {
  const [dx, dy] = H.huong, p = (f, v) => `${so(H.mui[0] + f * dx - v * dy)} ${so(H.mui[1] + f * dy + v * dx)}`, w = H.canh * CHEO, V = H.vach, hai = !!ten.than;
  const than = (c) => net("tl", `M${p(0, 0)}L${p(-dai(H), 0)}`, c, AN) + Array.from({ length: H.khuc ?? 0 }, (_, i) => dot("t" + i, i < H.khuc - 1 ? chia(H) : DUOI, c, i === H.khuc - 1)).join(""), dau = net("ct", `M${p(0, 0)}L${p(-w, -w)}`, 1, AN) + net("cp", `M${p(0, 0)}L${p(-w, w)}`, 1, AN);
  const thanYen = (c) => net("yen", `M${p(0, 0)}L${p(-H.dai, 0)}`, c), dauYen = net("yen", `M${p(-w, -w)}L${p(0, 0)}L${p(-w, w)}`);
  const vach = (c) => { if (!V) return ""; const [a, b] = V.huong, q = (v) => `${so(V.tam[0] + v * b)} ${so(V.tam[1] - v * a)}`, n = V.khuc ?? 8; return net("vl", `M${q(-V.dai / 2)}L${q(V.dai / 2)}`, c) + Array.from({ length: n }, (_, j) => dot("v" + j, V.dai / n, c, j === n - 1, !j)).join(""); };
  const lien = net("yen", `M${p(0, 0)}L${p(-H.dai, 0)}M${p(-w, -w)}L${p(0, 0)}L${p(-w, w)}`), nen = (c) => vach(c) + (hai && c === 2 ? thanYen(2) + than(2) + dauYen : lien + than(1)) + dau;
  return {
    outline: nen(2), "outline-duo": nen(1),
    fill: vach(2) + (hai ? mang("yen", ten.than[0], 2) + than(2) + mang("yen", ten.dau[0]) : mang("yen", ten[0]) + than(1)) + dau,
    "fill-duo": hai ? mo(0.4, mang("yen", ten.than[1], 2), than(2)) + mang("yen", ten.dau[1]) + dau : mo(0.4, vach(2)) + mang("yen", ten[1]) + than(1) + dau,
  };
};

// ---- arrow-down-to-line ----
export const HINH = { mui: [12, 16.3333], huong: [0, 1], dai: 12.6667, toi: 15.6, canh: 7.5425, khuc: 5, vach: { tam: [12, 20.3333], huong: [0, 1], dai: 16.6667, khuc: 6 } };
/** Đường gốc bản tô lúc nghỉ [fill, fill-duo]. */
export const TEN = [
  "M11.2933 17.04c.1947.1947.4507.2933.7067.2933s.512-.0973.7067-.2933l5.3333-5.3333c.3907-.3907.3907-1.024 0-1.4147s-1.024-.3907-1.4147 0l-3.6267 3.6267V3.6667c0-.552-.448-1-1-1s-1 .448-1 1v10.252l-3.6267-3.6267c-.3907-.3907-1.024-.3907-1.4147 0s-.3907 1.024 0 1.4147l5.3333 5.3333Z",
  "M11.2933 17.04C11.488 17.2347 11.744 17.3333 12 17.3333 12.256 17.3333 12.512 17.236 12.7067 17.04L18.04 11.7067C18.4307 11.316 18.4307 10.6827 18.04 10.292 17.6493 9.9013 17.016 9.9013 16.6253 10.292L12.9987 13.9187V3.6667C12.9987 3.1147 12.5507 2.6667 11.9987 2.6667 11.4467 2.6667 10.9987 3.1147 10.9987 3.6667V13.9187L7.372 10.292C6.9813 9.9013 6.348 9.9013 5.9573 10.292 5.5666 10.6827 5.5666 11.316 5.9573 11.7067L11.2906 17.04H11.2933Z",
];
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
  ve: veManh(HINH, TEN),
};
