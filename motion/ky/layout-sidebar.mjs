import { spec, mo } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { lopDang } from "./import.mjs";
import { dangNe } from "./merge.mjs";
// Khoang trái là quả bóp cao su, trang chính là bầu hơi. Lúc phồng, mỗi nửa cạnh là một cung liền từ mép ngang tới giữa cạnh nên lồi đều; lúc thắt, cạnh là cung bậc hai và góc bo bám tiếp tuyến của nó.
let LE = 2; // hình nghỉ giữ hai số lẻ, dáng lúc chạy một số lẻ cho nhẹ
const s = (n) => `${+n.toFixed(LE) + 0}`.replace(/^(-?)0\./, "$1."), K = 0.5523;
/** Nửa viên bên phải từ (giữa, y1) tới (giữa, y2): cạnh đứng ở x, giữa cạnh lệch ra e (âm là thắt vào). q = -1: nửa bên trái, đi từ dưới lên. */
const canh = (x, y1, y2, r, e, q = 1) => {
  if (e > 0.01) {
    const m = Math.min(1, e / 3), w = r + e, n = (y2 - y1) / 2, a = 0.93 - 0.23 * m, b = 0.84 - 0.26 * m, D = [[x - q * r, y1], [x - q * r + q * w * a, y1], [x + q * e, y1 + n * (1 - b)], [x + q * e, y1 + n], [x + q * e, y2 - n * (1 - b)], [x - q * r + q * w * a, y2], [x - q * r, y2]];
    const [c, d, g, i, j, k, l] = (q > 0 ? D : D.reverse()).map((p) => p.map(s).join(" "));
    return `L${c}C${d} ${g} ${i}C${j} ${k} ${l}`;
  }
  const lui = 0.2 * Math.min(1, -e); // thắt eo thì góc bo hơi doãng ra, lùi vào bấy nhiêu để không lồi quá mép
  x -= q * lui; e += lui;
  const h = y2 - y1 - 2 * r, f = Math.min(0.6, Math.max(-0.35, (4 * e) / h)) * K * r, P = [[x - q * r, y1], [x - q * r * (1 - K), y1], [x - q * f, y1 + r * (1 - K)], [x, y1 + r], [x + q * 2 * e, (y1 + y2) / 2], [x, y2 - r], [x - q * f, y2 - r * (1 - K)], [x - q * r * (1 - K), y2], [x - q * r, y2]];
  const [a, b, c, d, m, u, v, w, z] = (q > 0 ? P : P.reverse()).map((p) => p.map(s).join(" "));
  return `L${a}C${b} ${c} ${d}Q${m} ${u}C${v} ${w} ${z}`;
};
const [X1, X2, XP, Y1, Y2] = [2.3333, 8.3333, 21.6667, 3.6667, 20.3333], R = 2.6667;
const bop = ([t, p], no = 0) => `M5.3333 ${s(Y1 - no)}${canh(X2 + no, Y1 - no, Y2 + no, R + no, p)}${canh(X1 - no, Y1 - no, Y2 + no, R + no, t, -1)}Z`;
const bau = (e, no = 0) => `M5.6667 ${s(Y1 - no)}${canh(XP + no, Y1 - no, Y2 + no, R + no, e)}L5.6667 ${s(Y2 + no)}`;
/** khoang: mốc của khoang trái, -1 là thắt eo hết cỡ, 1 là phồng hết cỡ [vách trái, vách phải lồi ra bao nhiêu] theo `phong`; trang: mốc vách phải của trang chính lồi ra (âm là lõm); ca: cả icon. */
export const bopHoi = (dur, { khoang, trang, ca, phong = [1.2, 3.2] }) => {
  const T = { o: "12 12", up: "ca", tranh: Object.values(ca) }, dang = (ten, moc, nac) => { const f = doc("tx", moc, dur); return dangNe(dur, ten, (t) => [f(t)], [nac], T); };
  const Q = dang("q", khoang, 0.143), B = dang("b", trang, 0.5), lop = (P, f) => (kieu, c, no) => lopDang(P, ([x]) => { LE = x ? 1 : 2; return f(x, no); }, kieu, c);
  const q = lop(Q, (x, no) => bop(x < 0 ? [x * 1.2, x * 1.6] : phong.map((v) => v * x), no)), b = lop(B, bau);
  return {
    spec: spec(dur, { ca: { o: "12 12", ...ca }, ...Q.bp, ...B.bp }, { tron: true }),
    ve: {
      outline: b("net", 1) + q("net", 2), "outline-duo": mo(0.3, q("mang", 2)) + b("net", 1) + q("net", 1),
      fill: b("net", 2) + q("mang", 1, 1), "fill-duo": mo(0.4, b("mang", 2, 1)) + q("mang", 1, 1),
    },
  };
};
export default {
  y: "Quả bóp hơi: khoang trái phồng nhẹ rồi bị bóp thắt eo, hơi dồn sang làm vách phải của trang chính căng phồng ra, buông tay thì vách ấy lõm vào đẩy hơi về, khoang trái phình to như quả bóng rồi xẹp phẳng",
  ...bopHoi(900, {
    khoang: "120S .15, 285G -1, 365L -1, 530G 1, 585L 1, 740S -.15, 840S 0",
    trang: "130S 0, 305G 2, 345L 2, 510G -1.5, 575L -1.5, 745S .5, 850S 0",
    ca: { tx: "125S 0, 290G -.95, 385L -.95, 525G .9, 585L .9, 760S 0" },
  }),
};
