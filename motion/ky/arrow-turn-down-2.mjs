import { spec, net, mang, mo, AN } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { gonMoc, gon, nutCua, hienDong, yenNghi } from "./arrow-trend-down.mjs";
import { ray } from "./arrow-turn-down.mjs";
// ===== Dùng chung cho arrow-turn-* kiểu "xe vào cua": khúc cua là bản lề tròn. Đoạn đuôi và đoạn mũi (tay) cùng xoay quanh tâm khúc cua, cung nối dài ngắn theo góc giữa hai đoạn nên khúc cua luôn tròn cùng bán kính, không gãy khớp, nét luôn dày 2. =====
const so = (n) => +n.toFixed(4), TOI = 125, CANH = 5.66667, NOI = 9;
// NOI: đoạn phụ không bao giờ vẽ tới ở cuối hai nét thẳng, để khung bao rộng hơn nét; ôm sát thì Chromium vẽ mép nét xoay nhẹ thành bậc thang.
/** Nhân và cộng mọi giá trị của một dãy mốc viết tay. */
const nhan = (m, k, c = 0) => m?.replace(/(-?[\d.]+)(?=\s*(,|$))/g, (x) => so(x * k + c));
const TEN = ["mui", "duoi", "gocM", "gocD", "lac", "cup", "x", "y", "nghieng"];
/** Tâm khúc cua và các hướng. H như `ray` ở arrow-turn-down.mjs. */
export const banLe = (H) => { const R = ray(H); return { ...R, C: [R.P[0] + R.b[0] * R.R, R.P[1] + R.b[1] * R.R], dM: R.T2 - (H.toiMui ?? 8), dD: R.T1 - (H.toiDuoi ?? 8) }; };
/**
 * Bộ phận. Mốc (mặc định 0): mui: đoạn mũi dài thêm; duoi: đuôi tiến về phía khúc cua (âm là dài ra); gocM, gocD: đoạn mũi, đoạn đuôi xoay quanh tâm khúc cua (độ, dương là theo kim đồng hồ);
 * lac: đầu mũi gật thêm; cup: hai cánh cụp (âm là xoè); x, y, nghieng: cả hình, quanh tam.
 */
export const khopCua = (dur, H, moc, { tam = [12, 12] } = {}) => {
  for (const k in moc) if (!TEN.includes(k)) throw Error(`không có mốc "${k}"`);
  const K = Object.fromEntries(TEN.map((k) => [k, moc[k] ? doc("tx", moc[k], dur) : () => 0])), R = banLe(H), op = hienDong(dur), goc = (t) => 90 + R.phia * (K.gocM(t) - K.gocD(t));
  for (let t = 0; t <= dur; t += 2) {
    const g = goc(t), m = R.dM + K.mui(t), d = R.dD - K.duoi(t), loi = g < 35 || g > TOI ? `khúc cua ${g.toFixed()} độ` : m < 3 || m > R.T2 ? `đoạn mũi dài ${m.toFixed(1)}` : d < 0 || d > R.T1 ? `đoạn đuôi dài ${d.toFixed(1)}` : "";
    if (loi) throw Error(`${loi} lúc ${t} ms`);
  }
  const d = (m, dai, T, dau) => { const v = so((1 - dai / (T + NOI)) / 1.01); return m ? `0L ${v}, ${nhan(m, -dau / (T + NOI) / 1.01, v)}` : `0L ${v}, ${dur}L ${v}`; };
  const o = { yen: yenNghi(dur), C: R.C.map(so).join(" ") }, tron = o.C; delete o.C;
  if (moc.x || moc.y || moc.nghieng) o.root = gon({ o: tam.map(so).join(" "), tx: moc.x, ty: moc.y, r: moc.nghieng });
  o.tay = gon({ o: tron, r: moc.gocM }); o.hong = gon({ o: tron, r: moc.gocD });
  o.da = gon({ o: R.P.map(so).join(" "), up: "hong", d: d(moc.duoi, R.dD, R.T1, -1), op });
  const nut = nutCua(moc.gocM, moc.gocD), v0 = so((1 - 90 / TOI) / 1.01);
  o.cung = gon({ o: tron, up: "tay", d: gonMoc((t) => (1 - goc(t) / TOI) / 1.01, dur, 0.004, nut, 0, 4) ?? `0L ${v0}`, op });
  const s = H.mui.map(so).join(" "), di = { tx: R.b[0] ? nhan(moc.mui, R.b[0]) : undefined, ty: R.b[1] ? nhan(moc.mui, R.b[1]) : undefined };
  o.db = gon({ o: s, up: "tay", ...di, d: d(moc.mui, R.dM, R.T2, 1), op });
  for (const [k, c] of [["ca", 1], ["cb", -1]]) o[k] = gon({ o: s, up: "tay", ...di, r: moc.lac, r2: nhan(moc.cup, c), op });
  return o;
};
/** Bốn style. fill, duo: [thân, mũi] bản tô lúc nghỉ. them: nét thêm vào thân lúc động (nhận màu). */
export const veKhop = (H, { fill, duo }, them = () => "") => {
  const R = banLe(H), P = ([x, y]) => `${so(x)} ${so(y)}`, di = ([x, y], [a, b], l) => P([x + a * l, y + b * l]), tai = (g) => { const a = (g * Math.PI) / 180; return [0, 1].map((i) => R.C[i] - R.b[i] * R.R * Math.cos(a) + R.a[i] * R.R * Math.sin(a)); };
  const A = (co, den) => `A${so(R.R)} ${so(R.R)} 0 0 ${co} ${P(den)}`, xuoi = R.phia > 0 ? 1 : 0;
  const lui = Array.from({ length: 10 }, (_, i) => A(1 - xuoi, tai(90 - ((i + 1) * TOI) / 10))).join("");
  const noi = ([a, b]) => `l${so(-b * 3)} ${so(a * 3)} ${so(b * 6)} ${so(-a * 6)}`;
  const than = (c) => net("da", `M${P(R.P)}L${di(R.P, R.a, -R.T1)}${noi(R.a)}`, c, AN) + net("cung", `M${P(R.Q)}${lui}`, c, AN) + net("db", `M${P(H.mui)}L${di(H.mui, R.b, -R.T2)}${noi(R.b)}`, c, AN) + them(c), thanYen = (c) => net("yen", `M${P(H.duoi)}L${P(R.P)}${[1, 2, 3, 4, 5, 6].map((i) => A(xuoi, tai(i * 15))).join("")}L${P(H.mui)}`, c);
  const [bx, by] = R.b, c1 = [H.mui[0] + (-bx - by) * CANH, H.mui[1] + (-by + bx) * CANH], c2 = [H.mui[0] + (-bx + by) * CANH, H.mui[1] + (-by - bx) * CANH];
  const dau = net("cb", `M${P(H.mui)}L${P(c2)}`, 1, AN) + net("ca", `M${P(H.mui)}L${P(c1)}`, 1, AN), dauYen = net("yen", `M${P(c1)}L${P(H.mui)}L${P(c2)}`);
  return {
    outline: thanYen(2) + than(2) + dauYen + dau, "outline-duo": thanYen(1) + than(1) + dauYen + dau,
    fill: mang("yen", fill[0], 2) + than(2) + mang("yen", fill[1]) + dau, "fill-duo": mo(0.4, mang("yen", duo[0], 2), than(2)) + mang("yen", duo[1]) + dau,
  };
};
// ===== arrow-turn-down-2 =====
export const HINH = { duoi: [19, 3.66667], khop: [11, 3.66667], mui: [11, 20.33333] };
const TO = {
  fill: ["M11 21c-.552 0-1-.448-1-1V6.3333c0-2.0227 1.644-3.6667 3.6667-3.6667h5.3333c.552 0 1 .448 1 1s-.448 1-1 1h-5.3333c-.9187 0-1.6667.748-1.6667 1.6667V20c0 .552-.448 1-1 1Z", "M11 21.3333c-.256 0-.512-.0973-.7067-.2933L4.6267 15.3733c-.3907-.3907-.3907-1.024 0-1.4147s1.024-.3907 1.4147 0l4.96 4.96 4.96-4.96c.3907-.3907 1.024-.3907 1.4147 0s.3907 1.024 0 1.4147l-5.6667 5.6667c-.1947.1947-.4507.2933-.7067.2933Z"],
  duo: ["M11 21C10.448 21 10 20.552 10 20V6.3333C10 4.3107 11.644 2.6667 13.6667 2.6667H19C19.552 2.6667 20 3.1147 20 3.6667 20 4.2187 19.552 4.6667 19 4.6667H13.6667C12.748 4.6667 12 5.4147 12 6.3333V20C12 20.552 11.552 21 11 21Z", "M11 21.3333C10.744 21.3333 10.488 21.236 10.2933 21.04L4.6267 15.3733C4.236 14.9827 4.236 14.3493 4.6267 13.9587 5.0173 13.568 5.6507 13.568 6.0413 13.9587L11.0013 18.9187 15.9613 13.9587C16.352 13.568 16.9853 13.568 17.376 13.9587 17.7667 14.3493 17.7667 14.9827 17.376 15.3733L11.7093 21.04C11.5147 21.2347 11.2587 21.3333 11.0027 21.3333H11Z"],
};
const DUR = 1000;
export default {
  y: "Xe chạy tới khúc cua thì phanh gấp: mũi khựng sát cua, cánh xoè ra ghì, đuôi còn trớn vểnh bổng lên, rồi nhả phanh, đuôi đập xuống còn mũi thả rơi thẳng xuống dốc, nhún một cái rồi về chỗ",
  spec: spec(DUR, khopCua(DUR, HINH, {
    mui: "170S -6.6, 290S -6.2, 395F 1.5, 430O 1.9, 600S -1.3, 760S .4, 900S 0", y: "170S 2, 290L 2, 395F 0",
    gocD: "70L 0, 215O -32, 300S -24, 395F 12, 540S -8, 700S 3, 880S 0",
    cup: "70S 0, 180O -11, 290L -11, 370F 9, 440O -5, 620S 0",
  }), { tron: true }),
  ve: veKhop(HINH, TO),
};
