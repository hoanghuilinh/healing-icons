import { spec, net, mang, mo, AN } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
// ===== Dùng chung cho arrow-trend-*: đường gấp khúc ba đoạn với đầu mũi ở cuối. Bốn điểm (đuôi, hai khớp, đỉnh mũi) tự do đi lại; mỗi đoạn là một nét liền xoay theo hai đầu, dài ngắn bằng kênh d nên nét luôn dày 2 và không hở khớp. =====
const DO = 180 / Math.PI, KHUNG = 1000 / 60, so = (n) => +n.toFixed(4), so2 = (n) => +n.toFixed(2);
const CONG = ["L", "S", "O", "F", "G"].map((c) => [c, doc("tx", `0L 0, 1000${c} 1`, 1000)]);
/** Ghi một hàm theo thời gian bằng ít mốc nhất, lệch không quá sai. nut: các thời điểm nên có mốc (ms). Trả undefined khi hàm luôn bằng nghi. */
export const gonMoc = (f, dur, sai, nut = [], nghi = 0, le = 3) => {
  const n = Math.round(dur / KHUNG), N = [...Array.from({ length: n + 1 }, (_, i) => (i * dur) / n), ...nut.filter((t) => t > 0 && t < dur)].sort((a, b) => a - b).filter((t, i, m) => !i || t - m[i - 1] > 1.5);
  const T = N.flatMap((t, i) => (i ? [(t + N[i - 1]) / 2, t] : [t])), v = T.map(f);
  if (v.every((x) => Math.abs(x - nghi) < sai / 2)) return undefined;
  const ra = [`0L ${so(v[0])}`];
  for (let i = 0; i < T.length - 1; ) {
    let tot = [i + 2, "L"];
    for (let j = i + 4; j < T.length; j += 2) for (const [c, e] of CONG) { let ok = true; for (let k = i + 1; ok && k < j; k++) ok = Math.abs(v[i] + (v[j] - v[i]) * e(((T[k] - T[i]) / (T[j] - T[i])) * 1000) - v[k]) <= sai; if (ok) { tot = [j, c]; break; } }
    i = tot[0]; ra.push(`${so2(T[i])}${tot[1]} ${+v[i].toFixed(le)}`);
  }
  return ra.join(", ");
};
export const gon = (o) => Object.fromEntries(Object.entries(o).filter(([, v]) => v !== undefined));
/** Thời điểm của các mốc viết tay. */
export const nutCua = (...m) => m.flatMap((s) => (s ?? "").split(",").map(parseFloat).filter((x) => x > 0));
export const hienDong = (dur) => `0L 0, 1L 1, ${dur - 3}L 1, ${dur - 2}L 0`;
export const yenNghi = (dur) => ({ o: "12 12", op: `0L 1, 1L 0, ${dur - 3}L 0, ${dur - 2}L 1` });
const TEN = ["x0", "y0", "x1", "y1", "x2", "y2", "x3", "y3", "lac", "cup"];
/**
 * H: { diem: [đuôi, khớp 1, khớp 2, đỉnh mũi], toi: dài nhất của ba đoạn khi động, canh: [đầu cánh ngang, đầu cánh dọc] so với đỉnh mũi }.
 * moc (đơn vị, mặc định 0): x0..x3, y0..y3: điểm thứ mấy dời bao nhiêu; lac: đầu mũi gật thêm (độ; đầu mũi vốn tự xoay theo đoạn cuối); cup: hai cánh cụp về thân.
 */
export const gapKhuc = (dur, H, moc) => {
  for (const k in moc) if (!TEN.includes(k)) throw Error(`không có mốc "${k}"`);
  const K = Object.fromEntries(TEN.map((k) => [k, moc[k] ? doc("tx", moc[k], dur) : () => 0])), D = (i, t) => [H.diem[i][0] + K["x" + i](t), H.diem[i][1] + K["y" + i](t)], op = hienDong(dur), o = { yen: yenNghi(dur) };
  const goc = ([a, b], t) => { const p = D(a, t), q = D(b, t); return Math.atan2(q[1] - p[1], q[0] - p[0]) * DO; };
  // Mỗi đoạn: [điểm neo, điểm kia]; đoạn cuối neo ở đỉnh mũi để không rời đầu mũi.
  const lech = (n) => { const g0 = Math.atan2(H.diem[n[1]][1] - H.diem[n[0]][1], H.diem[n[1]][0] - H.diem[n[0]][0]) * DO; return (t) => ((goc(n, t) - g0 + 540) % 360) - 180; };
  [[0, 1], [1, 2], [3, 2]].forEach((n, i) => {
    const nut = nutCua(moc["x" + n[0]], moc["y" + n[0]], moc["x" + n[1]], moc["y" + n[1]]);
    o["k" + i] = gon({ o: H.diem[n[0]].map(so).join(" "), tx: moc["x" + n[0]], ty: moc["y" + n[0]], r: gonMoc(lech(n), dur, 0.15, nut, 0, 2), op,
      d: gonMoc((t) => { const p = D(n[0], t), q = D(n[1], t), l = Math.hypot(q[0] - p[0], q[1] - p[1]); if (l > H.toi[i]) throw Error(`đoạn ${i} dài ${l.toFixed(1)} lúc ${t.toFixed()} ms, quá ${H.toi[i]}`); return (1 - l / H.toi[i]) / 1.01; }, dur, 0.0025, nut, 0, 4) });
  });
  const nhan = (m, k) => m?.replace(/(-?[\d.]+)(?=\s*(,|$))/g, (x) => +(x * k).toFixed(3)), phia = H.canh[0][0] * H.canh[1][1] - H.canh[0][1] * H.canh[1][0] > 0 ? 1 : -1;
  const r = gonMoc((t) => lech([3, 2])(t) + K.lac(t), dur, 0.15, nutCua(moc.x3, moc.y3, moc.x2, moc.y2, moc.lac), 0, 2);
  for (const [k, s] of [["ca", phia], ["cb", -phia]]) o[k] = gon({ o: H.diem[3].map(so).join(" "), tx: moc.x3, ty: moc.y3, r, r2: nhan(moc.cup, s), op });
  return o;
};
/** Bốn style. goc: đường đoạn gấp khúc của bản viền; fill, duo: [đoạn gấp khúc, đầu mũi] bản tô lúc nghỉ. */
export const veGapKhuc = (H, { goc, fill, duo }) => {
  const P = H.diem, c = ([x, y], [a, b] = [0, 0]) => `${so(x + a)} ${so(y + b)}`;
  const doan = (m) => [[0, 1], [1, 2], [3, 2]].map(([a, b], i) => { const l = Math.hypot(P[b][0] - P[a][0], P[b][1] - P[a][1]) / H.toi[i]; return net("k" + i, `M${c(P[a])}L${c([P[a][0] + (P[b][0] - P[a][0]) / l, P[a][1] + (P[b][1] - P[a][1]) / l])}`, m, AN); }).join("");
  const dau = net("ca", `M${c(P[3])}L${c(P[3], H.canh[0])}`, 1, AN) + net("cb", `M${c(P[3])}L${c(P[3], H.canh[1])}`, 1, AN), dauYen = net("yen", `M${c(P[3], H.canh[0])}L${c(P[3])}L${c(P[3], H.canh[1])}`);
  return {
    outline: net("yen", goc, 2) + doan(2) + dauYen + dau, "outline-duo": net("yen", goc) + doan(1) + dauYen + dau,
    fill: mang("yen", fill[0], 2) + doan(2) + mang("yen", fill[1]) + dau, "fill-duo": mo(0.4, mang("yen", duo[0], 2), doan(2)) + mang("yen", duo[1]) + dau,
  };
};
// ===== arrow-trend-down =====
export const HINH = { diem: [[2.3333, 7.6667], [7.6667, 12.86], [13, 7.8], [21.6667, 16.3333]], toi: [14, 14, 20], canh: [[-6.6667, 0], [0, -6.6667]] };
export const VE = {
  goc: "M2.3333 7.6667 7.1946 12.528c.26.26.6827.26.9427 0l4.3907-4.3907c.26-.26.6827-.26.9427 0l8.1947 8.1947",
  fill: ["M21.3333 17c-.256 0-.512-.0973-.7067-.2933l-7.6267-7.6267-4.1547 4.1547c-.6493.6493-1.7067.6493-2.3573 0L1.6267 8.3733c-.3907-.3907-.3907-1.024 0-1.4147s1.024-.3907 1.4147 0l4.6267 4.6267 4.1547-4.1547c.6493-.6493 1.7067-.6493 2.3573 0l7.8613 7.8613c.3907.3907.3907 1.024 0 1.4147-.1947.1947-.4507.2933-.7067.2933Z", "M21.6667 17.3333h-6.6667c-.552 0-1-.448-1-1s.448-1 1-1h5.6667V9.6667c0-.552.448-1 1-1s1 .448 1 1v6.6667c0 .552-.448 1-1 1Z"],
  duo: ["M21.3333 17C21.0773 17 20.8213 16.9027 20.6267 16.7067L13 9.08 8.8453 13.2347C8.196 13.884 7.1387 13.884 6.488 13.2347L1.6267 8.3733C1.236 7.9827 1.236 7.3493 1.6267 6.9587 2.0173 6.568 2.6507 6.568 3.0413 6.9587L7.668 11.5853 11.8227 7.4307C12.472 6.7813 13.5293 6.7813 14.18 7.4307L22.0413 15.292C22.432 15.6827 22.432 16.316 22.0413 16.7067 21.8467 16.9013 21.5893 17 21.3333 17Z", "M21.6667 17.3333H15C14.448 17.3333 14 16.8853 14 16.3333 14 15.7813 14.448 15.3333 15 15.3333H20.6667V9.6667C20.6667 9.1147 21.1147 8.6667 21.6667 8.6667 22.2187 8.6667 22.6667 9.1147 22.6667 9.6667V16.3333C22.6667 16.8853 22.2187 17.3333 21.6667 17.3333Z"],
};
const DUR = 950;
export default {
  y: "Đường xu hướng rướn lên lưng chừng, rồi trượt xuống từng bậc: bậc đầu khớp trái sụp, mũi tụt một đoạn khựng lại, bậc sau đỉnh giữa sụp nốt, mũi cắm phập xuống đáy, rồi cả đường nhún lên về chỗ",
  spec: spec(DUR, gapKhuc(DUR, HINH, {
    y0: "150S -.8, 260O .3, 420S .6, 640S -.2, 820S 0",
    x1: "150S -.2, 300S 0", y1: "150S -2, 165L -2, 260F 1.6, 310O 1.1, 420S 2.2, 500L 2.2, 680S -.5, 860S 0",
    y2: "150S -2.2, 190L -2.2, 275S -1, 315L -1, 410F 2.8, 500L 2.8, 690S -.6, 870S 0",
    x3: "150S -1.2, 260F -.6, 310L -.6, 400F -.9, 500L -.9, 690S .1, 870S 0", y3: "150S -4.8, 165L -4.8, 260F .2, 310O -.5, 400F 5.2, 500L 5.2, 700S -.9, 880S 0",
    cup: "310L 0, 400F 9, 470O -3, 620S 0",
  }), { tron: true }),
  ve: veGapKhuc(HINH, VE),
};
