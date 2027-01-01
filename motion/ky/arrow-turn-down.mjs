import { spec, net, mang, mo, AN } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { gonMoc, gon, nutCua, hienDong, yenNghi } from "./arrow-trend-down.mjs";
// ===== Dùng chung cho arrow-turn-*: mũi tên chạy trên một đường ray gồm đoạn thẳng, khúc cua tròn, đoạn thẳng =====
// Đường ray đứng yên; đuôi và mũi trượt dọc theo nó nên khúc cua không bao giờ gãy, nét luôn dày 2. Ba nét liền: da (đoạn đuôi), cung (khúc cua), db (đoạn mũi), dài ngắn bằng kênh d. Hai cánh mũi (ca, cb) xoay theo tiếp tuyến của đường.
// H: { duoi: [x, y] đầu đuôi, khop: [x, y] góc nhọn của khúc cua khi chưa bo, mui: [x, y] đỉnh mũi, bo: bán kính cua (mặc định 2,6667), toiDuoi, toiMui: ray thò thêm ra ngoài hai đầu (mặc định 8) }. Mọi hướng đều được, hai đoạn phải vuông góc.
//   dùng: spec(DUR, duongCua(DUR, H, mốc), { tron: true }), ve: veCua(H, { fill: [thân, mũi], duo: [thân, mũi] })
const DO = 180 / Math.PI, CANH = 5.66667 * Math.SQRT2, so = (n) => +n.toFixed(4);
/** Đường ray: ray.diem(u), ray.goc(u) (độ) tại chỗ cách đầu khúc cua u đơn vị (âm là trên đoạn đuôi); ray.cua: dài khúc cua; ray.duoi, ray.mui: chỗ của đuôi, mũi lúc nghỉ. */
export const ray = (H) => {
  const R = H.bo ?? 2.66667, v = (a, b) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[0] - a[0]) / l, (b[1] - a[1]) / l, l]; }, [ax, ay, la] = v(H.duoi, H.khop), [bx, by, lb] = v(H.khop, H.mui);
  const cua = (R * Math.PI) / 2, P = [H.khop[0] - ax * R, H.khop[1] - ay * R], Q = [H.khop[0] + bx * R, H.khop[1] + by * R], C = [P[0] + bx * R, P[1] + by * R], phia = ax * by - ay * bx > 0 ? 1 : -1;
  const diem = (u) => { if (u <= 0) return [P[0] + ax * u, P[1] + ay * u]; if (u >= cua) return [Q[0] + bx * (u - cua), Q[1] + by * (u - cua)]; const a = u / R; return [C[0] - bx * R * Math.cos(a) + ax * R * Math.sin(a), C[1] - by * R * Math.cos(a) + ay * R * Math.sin(a)]; };
  const g0 = Math.atan2(ay, ax) * DO, goc = (u) => g0 + phia * 90 * Math.min(1, Math.max(0, u / cua));
  return { R, P, Q, a: [ax, ay], b: [bx, by], phia, cua, diem, goc, duoi: R - la, mui: cua + lb - R, T1: la - R + (H.toiDuoi ?? 8), T2: lb - R + (H.toiMui ?? 8) };
};
/**
 * Bộ phận. Mốc (mặc định 0): mui, duoi: mũi, đuôi đi tới bao nhiêu dọc theo đường (âm là lùi; lúc nghỉ mũi cách khúc cua 14, khúc cua dài 4,19, đuôi cách khúc cua 5,33); lac: đầu mũi gật thêm (độ, dương là theo kim đồng hồ);
 * cup: hai cánh cụp về thân (độ); canh: hai cánh ngắn đi (phần, 0 tới 1); x, y: dời cả hình; nghieng: xoay cả hình (độ) quanh tam.
 * Mũi lùi qua khúc cua và đuôi chạy qua khúc cua đều được, chỉ cấm cả hai cùng nằm trong khúc cua.
 */
const TEN = ["mui", "duoi", "lac", "cup", "canh", "x", "y", "nghieng"];
export const duongCua = (dur, H, moc, { tam = [12, 12] } = {}) => {
  for (const k in moc) if (!TEN.includes(k)) throw Error(`không có mốc "${k}"`);
  const K = Object.fromEntries(TEN.map((k) => [k, moc[k] ? doc("tx", moc[k], dur) : () => 0])), R = ray(H), op = hienDong(dur), M = (t) => R.mui + K.mui(t), D = (t) => R.duoi + K.duoi(t), A = R.cua;
  // Lúc mũi hay đuôi đi qua hai đầu khúc cua thì đặt mốc đúng chỗ đó.
  const qua = []; for (let t = 1; t <= dur; t++) for (const f of [M, D]) for (const c of [0, A]) if ((f(t - 1) - c) * (f(t) - c) < 0) qua.push(t - Math.abs(f(t) - c) / Math.abs(f(t) - f(t - 1)));
  for (let t = 0; t <= dur; t += 2) {
    const m = M(t), d = D(t), loi = m - d < 3 ? `thân chỉ còn ${(m - d).toFixed(1)}` : d > 0 && m < A ? "mũi và đuôi cùng nằm trong khúc cua" : -d > R.T1 + 0.01 ? "đuôi ra khỏi ray, tăng toiDuoi" : m - Math.max(A, d) > R.T2 + 0.01 ? "mũi ra khỏi ray, tăng toiMui" : "";
    if (loi) throw Error(`${loi} lúc ${t} ms`);
  }
  const nut = [...nutCua(moc.mui, moc.duoi), ...qua].sort((a, b) => a - b), an = (x) => (x > 0.999 ? 1 : x < -0.999 ? -1 : x / 1.01), ghi = (f, sai, nghi = 0, le = 4, them = []) => gonMoc(f, dur, sai, [...nut, ...them], nghi, le);
  const o = { yen: yenNghi(dur) };
  if (moc.x || moc.y || moc.nghieng) o.root = gon({ o: tam.map(so).join(" "), tx: moc.x, ty: moc.y, r: moc.nghieng });
  const dai1 = (t) => Math.max(0, Math.min(0, M(t)) - D(t)), lui = (t) => (D(t) < 0 ? Math.min(0, M(t)) : 0), dai2 = (t) => Math.max(0, M(t) - Math.max(A, D(t)));
  const m0 = R.diem(R.mui);
  o.da = gon({ o: R.P.map(so).join(" "), tx: ghi((t) => lui(t) * R.a[0], 0.012), ty: ghi((t) => lui(t) * R.a[1], 0.012), d: ghi((t) => an(1 - dai1(t) / R.T1), 0.002, 9), op });
  o.cung = gon({ o: R.P.map(so).join(" "), d: ghi((t) => an(D(t) > 0 ? -Math.min(1, D(t) / A) : 1 - Math.min(1, Math.max(0, M(t) / A))), 0.004), op });
// Đoạn mũi neo ở đỉnh mũi (không neo ở khúc cua), để đầu nét không bao giờ thò ra khỏi mũi.
  const di = (t) => Math.max(M(t), A) - R.mui;
  o.db = gon({ o: m0.map(so).join(" "), tx: ghi((t) => di(t) * R.b[0], 0.012), ty: ghi((t) => di(t) * R.b[1], 0.012), d: ghi((t) => an(1 - dai2(t) / R.T2), 0.002, 9), op });
  const g0 = R.goc(R.mui), nhan = (m, k) => m?.replace(/(-?[\d.]+)(?=\s*(,|$))/g, (x) => +(x * k).toFixed(3));
  const theo = gon({ o: m0.map(so).join(" "), tx: ghi((t) => R.diem(M(t))[0] - m0[0], 0.012), ty: ghi((t) => R.diem(M(t))[1] - m0[1], 0.012), r: ghi((t) => R.goc(M(t)) - g0 + K.lac(t), 0.15, 0, 2, nutCua(moc.lac)), d: nhan(moc.canh, 1 / 1.01), op });
  for (const [k, s] of [["ca", 1], ["cb", -1]]) o[k] = gon({ ...theo, r2: nhan(moc.cup, s) });
  return o;
};
/** Bốn style. fill, duo: [thân, mũi] bản tô lúc nghỉ. */
export const veCua = (H, { fill, duo }) => {
  const R = ray(H), P = ([x, y]) => `${so(x)} ${so(y)}`, di = ([x, y], [a, b], l) => P([x + a * l, y + b * l]), cung = `A${so(R.R)} ${so(R.R)} 0 0 ${R.phia > 0 ? 1 : 0} `;
  const nua = Array.from({ length: 6 }, (_, i) => cung + P(R.diem((R.cua * (i + 1)) / 6))).join("");
  const than = (c) => net("da", `M${P(R.P)}L${di(R.P, R.a, -R.T1)}`, c, AN) + net("cung", `M${P(R.P)}${nua}`, c, AN) + net("db", `M${P(H.mui)}L${di(H.mui, R.b, -R.T2)}`, c, AN), thanYen = (c) => net("yen", `M${P(H.duoi)}L${P(R.P)}${nua}L${P(H.mui)}`, c);
  // Cánh ca quay cụp theo chiều dương thì về phía thân.
  const [bx, by] = R.b, w = CANH * Math.SQRT1_2, A = [H.mui[0] + (-bx - by) * w, H.mui[1] + (-by + bx) * w], B = [H.mui[0] + (-bx + by) * w, H.mui[1] + (-by - bx) * w];
  const dau = net("cb", `M${P(H.mui)}L${P(B)}`, 1, AN) + net("ca", `M${P(H.mui)}L${P(A)}`, 1, AN), dauYen = net("yen", `M${P(A)}L${P(H.mui)}L${P(B)}`);
  return {
    outline: thanYen(2) + than(2) + dauYen + dau, "outline-duo": thanYen(1) + than(1) + dauYen + dau,
    fill: mang("yen", fill[0], 2) + than(2) + mang("yen", fill[1]) + dau, "fill-duo": mo(0.4, mang("yen", duo[0], 2), than(2)) + mang("yen", duo[1]) + dau,
  };
};
// ===== arrow-turn-down =====
export const HINH = { duoi: [5, 3.66667], khop: [13, 3.66667], mui: [13, 20.33333] };
export const TO = {
  fill: ["M13 21c-.552 0-1-.448-1-1V6.3333c0-.9187-.748-1.6667-1.6667-1.6667H5c-.552 0-1-.448-1-1s.448-1 1-1H10.3333c2.0227 0 3.6667 1.644 3.6667 3.6667V20c0 .552-.448 1-1 1Z", "M13 21.3333c-.256 0-.512-.0973-.7067-.2933l-5.6667-5.6667c-.3907-.3907-.3907-1.024 0-1.4147s1.024-.3907 1.4147 0l4.96 4.96 4.96-4.96c.3907-.3907 1.024-.3907 1.4147 0s.3907 1.024 0 1.4147l-5.6667 5.6667c-.1947.1947-.4507.2933-.7067.2933Z"],
  duo: ["M13 21C12.448 21 12 20.552 12 20V6.3333C12 5.4147 11.252 4.6667 10.3333 4.6667H5C4.448 4.6667 4 4.2187 4 3.6667 4 3.1147 4.448 2.6667 5 2.6667H10.3333C12.356 2.6667 14 4.3107 14 6.3333V20C14 20.552 13.552 21 13 21Z", "M13 21.3333C12.744 21.3333 12.488 21.236 12.2933 21.04L6.6267 15.3733C6.236 14.9827 6.236 14.3493 6.6267 13.9587 7.0173 13.568 7.6507 13.568 8.0413 13.9587L13.0013 18.9187 17.9613 13.9587C18.352 13.568 18.9853 13.568 19.376 13.9587 19.7667 14.3493 19.7667 14.9827 19.376 15.3733L13.7093 21.04C13.5147 21.2347 13.2587 21.3333 13.0027 21.3333H13Z"],
};
const DUR = 950;
// Mũi không lùi vào khúc cua: cánh dài gấp ba bán kính cua nên sẽ dính vào đoạn đuôi thành một cục. Cái chạy tới khúc cua là đuôi, và dừng ngay trước khúc cong để hình không thành mũi tên xuống.
export default {
  y: "Mũi tên lùi trên đường cua như xe cài số lùi, đuôi thò dài ra, rồi lao tới: mũi phóng thẳng xuống, đuôi bị kéo chạy theo rút gần hết đoạn ngang, chỉ còn ló cái móc cong, rồi trườn ngược lại dài ra về chỗ",
  spec: spec(DUR, duongCua(DUR, HINH, {
    mui: "180S -6.6, 200L -6.6, 305F 1.9, 345O 2.4, 480L 2.4, 720S -.6, 890S 0", duoi: "180S -2.7, 225L -2.7, 350F 3.7, 410O 4.2, 480L 4.2, 740S -.7, 895S 0",
    cup: "200L 0, 290F 8, 350O -5, 480S 0",
  }), { tron: true }),
  ve: veCua(HINH, TO),
};
