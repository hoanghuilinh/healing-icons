// Bánh răng bị vật khác che mất một góc. Dùng lại cho gear-keyhole, gears:
//   theoRang(n, mốc, dur): viết mốc quay theo SỐ RĂNG ("150S -.2, 400S 1.1, 500S 1"), ra chuỗi độ cho kênh r. Bánh n răng;
//     báo lỗi nếu cuối lượt không dừng đúng răng, hoặc một khung 60 Hz quay quá 0,4 bước răng (răng trông quay ngược) hay quá 21 độ.
//   vanhRang(g0, soRang, chieu): nét vành bánh 8 răng (cỡ gear, tâm 12 12), bắt đầu ở giữa khe răng hướng g0 độ (0 là phải, 90 là dưới),
//     đi soRang răng theo chiều 1 (xuôi kim) hoặc -1. Trả { d, diem: [[x, y, quãng đường]], dai }.
//   catVanh(vanh, dur, { goc, tam, cach, ho }): mốc kênh d để đầu nét tự dừng trước vật che, đầu nét vẫn tròn, không cần mặt nạ.
//     goc(t) độ quay, tam(t) [dx, dy] của tâm bánh, cach(t, x, y) khoảng cách từ điểm tới đường tâm vật che, ho(t) khoảng cách phải giữ,
//     moi [x, y] đầu nét của hình gốc (để lúc đổi sang hai nhánh không giật).
//   Hai nhánh (chiều 1 và -1) chung điểm đầu ở chỗ không bao giờ bị che; lúc nghỉ hiện hình gốc, lúc động đổi sang hai nhánh (AN).
//   KHOI8, VIEN8: mảng tô và viền kín của bánh đủ 8 răng, khoét theo vật che ở Fill, Fill Duo và nền Outline Duo.
import { spec, net, mang, khoet, den, AN } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
const so = (n, k = 3) => +n.toFixed(k), RA = Math.PI / 180, KH = 1000 / 60;
export const theoRang = (n, moc, dur) => {
  const b = 360 / n, r = moc.split(",").map((m) => m.replace(/(-?[\d.]+)\s*$/, (v) => so(v * b))).join(","), f = doc("r", r, dur);
  if (Math.abs(f(dur) / b - Math.round(f(dur) / b)) > 1e-3) throw Error(`không dừng đúng răng: ${f(dur)} độ`);
  for (let t = 0; t < dur; t += KH / 4) { const v = Math.abs(f(t + KH) - f(t)); if (v > Math.min(21, 0.4 * b) + 0.01) throw Error(`quay ${v.toFixed(1)} độ một khung ở ${Math.round(t)} ms (bước răng ${b})`); }
  return r;
};
export const VIEN8 = "M21.6667 12.4733v-.9467a1.3333 1.3333 0 0 0-1.1867-1.3253l-1.4587-.1627-.6707-1.6187.9173-1.1453a1.3333 1.3333 0 0 0-.0987-1.776l-.6693-.6693a1.3333 1.3333 0 0 0-1.776-.0987l-1.1453.9173-1.6187-.6707-.1627-1.4587a1.3333 1.3333 0 0 0-1.3253-1.1867h-.9467a1.3333 1.3333 0 0 0-1.3253 1.1867l-.1627 1.4587-1.6187.6707-1.1453-.916a1.3333 1.3333 0 0 0-1.776.0987l-.6693.6693a1.3333 1.3333 0 0 0-.0987 1.776l.9173 1.1453-.6707 1.6187-1.4587.1627a1.3333 1.3333 0 0 0-1.1867 1.3253v.9467a1.3333 1.3333 0 0 0 1.1867 1.3253l1.4587.1627.6707 1.6187-.916 1.1453a1.3333 1.3333 0 0 0 .0987 1.776l.6693.6693a1.3333 1.3333 0 0 0 1.776.0987l1.1453-.9173 1.6187.6707.1627 1.4587a1.3333 1.3333 0 0 0 1.3253 1.1867h.9467a1.3333 1.3333 0 0 0 1.3253-1.1867l.1627-1.4587 1.6187-.6707 1.1453.9173a1.3333 1.3333 0 0 0 1.776-.0987l.6693-.6693a1.3333 1.3333 0 0 0 .0987-1.776l-.916-1.1453.6707-1.6187 1.4587-.1627a1.3333 1.3333 0 0 0 1.1867-1.3253z";
export const KHOI8 = "m21.2533 9.9213-1.4173-.2173a8 8 0 0 0-.6733-1.624l.848-1.156a1.6533 1.6533 0 0 0-.1653-2.164l-.608-.608a1.66 1.66 0 0 0-2.1653-.1653l-1.156.8493a8 8 0 0 0-1.6227-.6733l-.2187-1.4173A1.6587 1.6587 0 0 0 12.428 1.332h-.86c-.8267 0-1.52.5947-1.6467 1.4147l-.2173 1.416a8 8 0 0 0-1.624.6733l-1.156-.848a1.6533 1.6533 0 0 0-2.164.1667l-.608.608a1.66 1.66 0 0 0-.1653 2.1653l.8493 1.156a8 8 0 0 0-.6733 1.6227l-1.4173.2187A1.6587 1.6587 0 0 0 1.3333 11.572v.86c0 .828.5947 1.5213 1.4147 1.6467l1.416.2173q.248.8493.6733 1.624l-.848 1.156a1.6533 1.6533 0 0 0 .1667 2.164l.608.608c.5867.5867 1.4973.656 2.1653.1653l1.156-.8493q.7747.4253 1.6227.6733l.2187 1.4173c.1267.8187.8187 1.4133 1.6467 1.4133h.86c.828 0 1.5213-.5947 1.6467-1.4147l.2173-1.416a8 8 0 0 0 1.624-.6733l1.156.848a1.6533 1.6533 0 0 0 2.164-.1653l.608-.608a1.66 1.66 0 0 0 .1653-2.1653l-.8493-1.156q.4267-.776.6733-1.6227l1.4173-.2187a1.6587 1.6587 0 0 0 1.4133-1.6467v-.86c0-.828-.5947-1.5213-1.4133-1.6467z";
// Một răng hướng sang phải, từ giữa khe dưới tới giữa khe trên: thẳng, cung bo 1,3333, thẳng.
const MOT = [[18.686, 14.7693], [19.0213, 13.9613], [20.48, 13.7987], [21.6667, 12.4733], [21.6667, 11.5267], [20.48, 10.2013], [19.0213, 10.0387], [18.686, 9.2307]], BO = 4 / 3;
const quay = ([x, y], g) => { const c = Math.cos(g * RA), s = Math.sin(g * RA); return [12 + (x - 12) * c - (y - 12) * s, 12 + (x - 12) * s + (y - 12) * c]; };
export const vanhRang = (g0, soRang, chieu) => {
  let d = "", q = 0; const diem = [];
  // Cung viết thành tám đoạn thẳng ngắn (lệch cung 0,006): Chromium đo hụt nét có d trên cung dài, đầu nét sai tới 0,8 đơn vị.
  let cu = [0, 0]; const toi = (p) => { const x = so(p[0], 2), y = so(p[1], 2), g = (v) => `${so(v, 2)}`.replace(/^(-?)0\./, "$1."), o = `l${g(x - cu[0])} ${g(y - cu[1])}`; cu = [x, y]; return o.replace(" -", "-"); };
  const them = (a, b) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.ceil(l / 0.08); for (let i = 1; i <= n; i++) diem.push([a[0] + ((b[0] - a[0]) * i) / n, a[1] + ((b[1] - a[1]) * i) / n, q + (l * i) / n]); q += l; };
  for (let k = 0; k < soRang; k++) {
    const g = g0 + chieu * (22.5 + 45 * k), P = (chieu > 0 ? [...MOT].reverse() : MOT).map((p) => quay(p, g));
    if (!k) { cu = P[0].map((v) => so(v, 2)); d = `M${cu.join(" ")}`; diem.push([...P[0], 0]); }
    for (let i = 1; i < P.length; i++) {
      const a = P[i - 1], b = P[i];
      if (i !== 3 && i !== 5) { d += toi(b); them(a, b); continue; }
      const m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], l = Math.hypot(b[0] - a[0], b[1] - a[1]), h = Math.sqrt(BO * BO - (l * l) / 4), c = [m[0] - ((b[1] - a[1]) / l) * h * chieu, m[1] + ((b[0] - a[0]) / l) * h * chieu];
      const u = Math.atan2(a[1] - c[1], a[0] - c[0]); let w = Math.atan2(b[1] - c[1], b[0] - c[0]) - u; w = Math.atan2(Math.sin(w), Math.cos(w));
      const n = 8, tren = (j) => [c[0] + BO * Math.cos(u + (w * j) / n), c[1] + BO * Math.sin(u + (w * j) / n)];
      for (let j = 1; j <= n; j++) { d += toi(tren(j)); them(tren(j - 1), tren(j)); }
    }
  }
  return { d, diem, dai: q };
};
export const catVanh = ({ diem, dai }, dur, { goc, tam = () => [0, 0], cach, ho = () => 4, moi, buoc = KH / 2 }) => {
  const m = [], cat = [], n = Math.round(dur / buoc);
  for (let i = 0; i <= n; i++) {
    const t = i * buoc, g = goc(t), [dx, dy] = tam(t), H = ho(t); let s = 0;
    for (const p of diem) { const [x, y] = quay(p, g); if (cach(t, x + dx, y + dy) < H) break; s = p[2]; }
    cat.push(s);
  }
  // Lúc nghỉ đầu nét phải trùng đầu nét của hình gốc (moi): bù phần chênh rồi nhả dần trong 100 ms đầu, lấy lại trong 100 ms cuối.
  const s0 = moi ? diem.reduce((a, p) => { const h = Math.hypot(p[0] - moi[0], p[1] - moi[1]); return h < a[0] ? [h, p[2]] : a; }, [1e9, 0])[1] : 0;
  cat.forEach((s, i) => { const t = i * buoc, a = Math.max(0, 1 - t / 100), b = Math.max(0, 1 - (dur - t) / 100); m.push([t, (1 - (s + (moi ? (s0 - cat[0]) * (a + b) : 0)) / dai) / 1.01]); });
  // Bỏ mốc thẳng hàng (lệch dưới 0,1 đơn vị đường đi).
  const giu = [m[0]]; let a = 0;
  for (let j = 2; j < m.length; j++) if (m.slice(a + 1, j).some(([t, v]) => Math.abs(m[a][1] + ((m[j][1] - m[a][1]) * (t - m[a][0])) / (m[j][0] - m[a][0]) - v) > 0.1 / dai)) giu.push(m[(a = j - 1)]);
  return [...giu, m.at(-1)].map(([t, v]) => `${so(t)}L ${so(v, 4)}`).join(", ");
};
const TRUC = "M12 14.9993C13.6568 14.9993 15 13.6563 15 11.9993 15 10.3425 13.6568 8.9993 12 8.9993 10.3431 8.9993 9 10.3425 9 11.9993 9 13.6563 10.3431 14.9993 12 14.9993Z", MUI = "M19 16.3333 22.3333 19.6667 19 23", THAN = "M22 19.6667H15.6667", VANH = "M21.4624 13.1813C21.592 12.9755 21.6667 12.7325 21.6667 12.4735V11.5268C21.6667 10.8468 21.156 10.2761 20.48 10.2015L19.0215 10.0388C18.7201 9.3108 18.652 9.1481 18.3507 8.4201L19.268 7.2748C19.692 6.7455 19.6493 5.9801 19.1693 5.4988L18.5 4.8295C18.02 4.3495 17.2547 4.3068 16.724 4.7308L15.5788 5.6481C14.8508 5.3468 14.688 5.2788 13.96 4.9775L13.7975 3.5188C13.7228 2.8441 13.1521 2.3321 12.4721 2.3321H11.5254C10.8454 2.3321 10.2747 2.8428 10.2001 3.5188L10.0374 4.9775C9.3094 5.2788 9.1467 5.3455 8.4187 5.6481L7.2734 4.7308C6.7427 4.3068 5.9787 4.3481 5.4974 4.8295L4.8281 5.4988C4.3481 5.9788 4.3054 6.7441 4.7294 7.2748L5.6467 8.4201C5.3454 9.1481 5.2774 9.3108 4.9761 10.0388L3.5174 10.2015C2.8427 10.2761 2.3307 10.8468 2.3307 11.5268V12.4735C2.3307 13.1521 2.8414 13.7241 3.5174 13.7988L4.9761 13.9615C5.2774 14.6895 5.3454 14.8521 5.6467 15.5801L4.7307 16.7255C4.3067 17.2548 4.3481 18.0201 4.8294 18.5015L5.4987 19.1708C5.9787 19.6508 6.7441 19.6935 7.2747 19.2695L8.4201 18.3521C9.1481 18.6535 9.3107 18.7215 10.0387 19.0228L10.2014 20.4815C10.2761 21.1561 10.8467 21.6681 11.5267 21.6681H12.2033", VANHD = "M20.9573 13.6507C21.3813 13.4253 21.6667 12.98 21.6667 12.4733V11.5267C21.6667 10.8467 21.156 10.276 20.48 10.2013L19.0213 10.0387C18.72 9.3107 18.652 9.148 18.3507 8.42L19.268 7.2747C19.692 6.7453 19.6493 5.98 19.1693 5.4987L18.5 4.8293C18.02 4.3493 17.2547 4.3067 16.724 4.7307L15.5787 5.648C14.8507 5.3467 14.688 5.2787 13.96 4.9773L13.7973 3.5187C13.7227 2.844 13.152 2.332 12.472 2.332H11.5253C10.8453 2.332 10.2747 2.8427 10.2 3.5187L10.0373 4.9773C9.3093 5.2787 9.1467 5.3453 8.4187 5.648L7.2733 4.7307C6.7427 4.3067 5.9787 4.348 5.4973 4.8293L4.828 5.4987C4.348 5.9787 4.3053 6.744 4.7293 7.2747L5.6467 8.42C5.3453 9.148 5.2773 9.3107 4.976 10.0387L3.5173 10.2013C2.8427 10.276 2.3307 10.8467 2.3307 11.5267V12.4733C2.3307 13.152 2.8413 13.724 3.5173 13.7987L4.976 13.9613C5.2773 14.6893 5.3453 14.852 5.6467 15.58L4.7307 16.7253C4.3067 17.2547 4.348 18.02 4.8293 18.5013L5.4987 19.1707C5.9787 19.6507 6.744 19.6933 7.2747 19.2693L8.42 18.352C9.148 18.6533 9.3107 18.7213 10.0387 19.0227L10.2013 20.4813C10.276 21.156 10.8467 21.668 11.5267 21.668H12.4733C12.6387 21.668 12.796 21.636 12.9427 21.58";
const MUIT = "m23.04 18.96-3.3333-3.3333c-.3907-.3907-1.024-.3907-1.4147 0s-.3907 1.024 0 1.4147l1.6267 1.6267h-4.252c-.552 0-1 .448-1 1s.448 1 1 1h4.252l-1.6267 1.6267c-.3907.3907-.3907 1.024 0 1.4147.1947.1947.4507.2933.7067.2933s.512-.0973.7067-.2933l3.3333-3.3333c.3907-.3907.3907-1.024 0-1.4147Z", TRUCD = "M12.0002 15.3333C13.8411 15.3333 15.3335 13.8409 15.3335 12 15.3335 10.1591 13.8411 8.6667 12.0002 8.6667 10.1592 8.6667 8.6668 10.1591 8.6668 12 8.6668 13.8409 10.1592 15.3333 12.0002 15.3333Z", MUID = "M23.0405 18.9596 19.7072 15.6263C19.3165 15.2356 18.6837 15.2356 18.2932 15.6263 17.9027 16.0169 17.9025 16.6497 18.2932 17.0403L19.9195 18.6665H15.6668C15.1147 18.6665 14.6668 19.1144 14.6668 19.6665 14.6668 20.2187 15.1147 20.6665 15.6668 20.6665H19.9195L18.2932 22.2928C17.9025 22.6835 17.9025 23.3163 18.2932 23.7068 18.4885 23.9021 18.7437 23.9997 19.0003 23.9997 19.2568 23.9997 19.512 23.9021 19.7073 23.7068L23.0407 20.3735C23.4313 19.9828 23.4312 19.3501 23.0405 18.9596Z";
/** Khoảng cách từ điểm tới đường tâm mũi tên (mũi đang dời dx, dy). */
const DOAN = [[19, 16.3333, 22.3333, 19.6667], [22.3333, 19.6667, 19, 23], [15.6667, 19.6667, 22.3333, 19.6667]];
export const toiMui = (x, y) => Math.min(...DOAN.map(([a, b, c, d]) => { const u = c - a, v = d - b, k = Math.max(0, Math.min(1, ((x - a) * u + (y - b) * v) / (u * u + v * v))); return Math.hypot(x - a - k * u, y - b - k * v); }));
const NHAY = [vanhRang(-67.5, 5, -1), vanhRang(-67.5, 7, 1)];
// Đầu nét của hình gốc: dưới, phải ở Outline rồi Outline Duo (hai bản vẽ dài ngắn khác nhau).
const MOI = [[12.2033, 21.6681], [21.4624, 13.1813], [12.9427, 21.58], [20.9573, 13.6507]];
const lo = `<path data-part="mui" fill="none" stroke="#000" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" d="${MUI}${THAN}"/>`;
const mui = (c) => net("mui", MUI, c) + net("mui", THAN, c), vien = (d, k) => net("truc", TRUC) + net("nghi", d) + NHAY.map((n, i) => net(`v${i + k}`, n.d, 1, AN)).join("");
/** rang: bánh tô đủ 8 răng; nghi: viền gốc lúc đứng yên; v0, v1 (Outline), v2, v3 (Outline Duo): hai nhánh viền lúc quay; truc: trục; mui: mũi tên là thanh răng. */
export const veThanh = {
  outline: vien(VANH, 0) + mui(2), "outline-duo": khoet(lo + den("truc", TRUC), mang("rang", VIEN8, 2, 'opacity=".3"')) + vien(VANHD, 2) + mui(1),
  fill: khoet(lo + den("truc", TRUC), mang("rang", KHOI8)) + mang("mui", MUIT, 2), "fill-duo": khoet(lo, mang("rang", KHOI8, 2, 'opacity=".4"')) + mang("truc", TRUCD) + mang("mui", MUID),
};
/** r: mốc quay theo răng; banh: { tx, ty } của cả bánh; mui: { tx, ty } của mũi. */
export const thanhRang = (dur, { r, banh = {}, mui: m }) => {
  const q = theoRang(8, r, dur), f = (k, o) => (o[k] ? doc(k, o[k], dur) : () => 0), goc = f("r", { r: q }), bx = f("tx", banh), by = f("ty", banh), mx = f("tx", m), my = f("ty", m);
  const opt = { goc, tam: (t) => [bx(t), by(t)], cach: (t, x, y) => toiMui(x - mx(t), y - my(t)) };
  const op = (a, b) => `0L ${a}, 1L ${a}, 2L ${b}, ${dur - 2}L ${b}, ${dur - 1}L ${a}`;
  return spec(dur, {
    mui: { o: "12 12", ...m }, truc: { o: "12 12", ...banh }, rang: { o: "12 12", deu: 45, r: q, ...banh }, nghi: { o: "12 12", op: op(1, 0) },
    ...Object.fromEntries(MOI.map((moi, i) => [`v${i}`, { o: "12 12", r: q, ...banh, d: catVanh(NHAY[i % 2], dur, { ...opt, moi }), op: op(0, 1) }])),
  }, { tron: true });
};
export default {
  y: "Thanh răng: mũi tên lùi vào cài dưới đáy bánh, giật sang phải một nhát lôi bánh quay ngược kim đúng một răng, lùi vào cài lại, giật nhát nữa thêm một răng, mỗi nhát cả bánh bị kéo nhích theo rồi khựng",
  spec: thanhRang(950, {
    r: "150S .12, 183.333L .12, 333.333S -1.07, 416.667S -1, 483.333S -.9, 516.667L -.9, 666.667S -2.08, 766.667S -1.96, 866.667S -2",
    banh: { tx: "150S -1.2, 183.333L -1.2, 316.667S 1.2, 483.333S -1.1, 516.667L -1.1, 650S 1.2, 766.667S -.3, 866.667S 0" },
    mui: { tx: "150S -3.2, 183.333L -3.2, 316.667G .6, 350L .6, 483.333S -3.1, 516.667L -3.1, 650G .6, 700L .6, 816.667S -.3, 900S 0" },
  }),
  ve: veThanh,
};
