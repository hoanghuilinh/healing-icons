import { spec, net, mang, mo, khoet } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { lopDang } from "./import.mjs";
import { HOP, HOPT } from "./layout-bottom.mjs";
import { dangNe } from "./merge.mjs";
// ===== Dùng chung cho rect-layout-grid-3, -4, -5: hộp 19,33 x 16,67 có vách nối nhau bên trong =====
/** Như `lopDang` nhưng dáng đang động chỉ ghi một số lẻ cho nhẹ; dáng nghỉ (mọi số 0) giữ nguyên số. */
export const lopGon = (P, duong, kieu, mau) => lopDang(P, (v) => (v.some(Boolean) ? duong(v).replace(/-?\d*\.\d+/g, (x) => `${+(+x).toFixed(1) + 0}`.replace(/^(-?)0\./, "$1.")) : duong(v)), kieu, mau);
/** H: net(dáng, dai) các vách (dai: vẽ dài qua viền để làm khe khoét ở Fill); nhat(dáng, no) các khoang tô màu phụ (no 0: tới giữa viền, 1: tới mép ngoài); dac(dáng) khoang đặc của Fill Duo; dam(dáng) khoang 0,4 của Fill Duo (chỗ còn lại 0,2). Hàm trả { tinh, dong }: phần đứng yên và phần đổi dáng, dong trống là cả khoang đứng yên.
 * moc: các dãy mốc số; dang(các số): ra dáng; nac: nấc làm tròn; khung: mốc của cả hộp. */
export const hopVach = (dur, H, { moc, dang = (v) => v, nac, khung: { o = "12 12", ...khung } = {} }) => {
  const f = moc.map((m) => (typeof m === "function" ? m : doc("tx", m, dur))), P = dangNe(dur, "v", (t) => f.map((g) => g(t)), nac, { o, up: "khung", tranh: Object.values(khung) });
  const vach = (c, dai = 0) => lopGon(P, (v) => H.net(dang(v), dai), "net", c), to = (ten, c, no) => { const [v0] = P.hinh, a = H[ten](dang(v0[1]), no); return (a.tinh ? mang("khung", a.tinh, c) : "") + (a.dong ? lopGon(P, (v) => H[ten](dang(v), no).dong, "mang", c) : ""); };
  return {
    spec: spec(dur, { khung: { o, ...khung }, ...P.bp }, { tron: true }),
    ve: {
      outline: vach(2) + net("khung", HOP),
      "outline-duo": mo(0.3, to("nhat", 2, 0)) + vach(1) + net("khung", HOP),
      fill: khoet(vach("#000", 1.5), mang("khung", HOPT) + to("nhat", 2, 1)),
      // 0,25 chồng lên 0,2 ra đúng 0,4, nhờ vậy chỉ một mảng phải đổi dáng.
      "fill-duo": mo(0.2, mang("khung", HOPT, 2)) + mo(0.25, to("dam", 2)) + to("dac", 1),
    },
  };
};
/** Căn luỹ thừa 0,6 và ngược lại: làm tròn trên số đã nén thì gần 0 nấc mịn, xa 0 nấc thô. */
export const nen = (x) => Math.sign(x) * Math.abs(x) ** 0.6;
export const bungRa = (q) => Math.sign(q) * Math.abs(q) ** (1 / 0.6);
export const gon = (n) => `${+n.toFixed(2) + 0}`.replace(/^(-?)0\./, "$1.");
/** Khoang đầu đứng yên, đáy ở y; no 0: trong viền, 1: tới mép ngoài. */
export const khoangDau = (no, y) => (no ? `M22.6667 ${y}V6.3333C22.6667 4.3112 21.0223 2.6667 19 2.6667H5C2.978 2.6667 1.3333 4.3112 1.3333 6.3333V${y}Z` : `M21.6667 ${y}V6.3333C21.6667 4.8606 20.4728 3.6667 19 3.6667H5C3.5272 3.6667 2.3333 4.8606 2.3333 6.3333V${y}Z`);
// ===== rect-layout-grid-3: vách dọc là cọc lều, vạch ngang là tấm bạt =====
const X = 8.3333, Y = 9.6667, CO = 3.1, GOC = 1.5, VONG = 1.1;
// k: 1 là cọc chống cao nhất, âm là cọc lún. Hai nhịp bạt chùng nhẹ khi lên cao.
const bat = (k) => { const c = Y - CO * k, d = Y + GOC * k, v = VONG * Math.max(0, k); return { c, d, tr: (c + d) / 2 + v, ph: (c + d) / 2 + v }; };
// X: chỗ đỉnh nóc; ở Fill Duo đỉnh nằm đúng ranh đậm nhạt.
const doan = ({ c, d, tr, ph }, xa, xb, dy = 0, X = 8.3333) => {
  const n = (dx, h) => dy * Math.hypot(1, h / dx), a = n(X - xa, c - d), b = n(xb - X, c - d);
  return `M${gon(xa)} ${gon(d + a)}Q${gon((xa + X) / 2)} ${gon(tr + a)} ${gon(X)} ${gon(c + Math.max(a, b))}Q${gon((xb + X) / 2)} ${gon(ph + b)} ${gon(xb)} ${gon(d + b)}`;
};
const LEU = {
  net: (k, dai) => `${doan(bat(k), 2.3333 - dai + (k ? 0.3 : 0), 21.6667 + dai - (k ? 0.3 : 0))}M${X} ${gon(bat(k).c)}V${20.3333 + dai}`,
  nhat: (k, no) => ({ tinh: khoangDau(no, 6.3333), dong: `${doan(bat(k), 2.3333 - no, 21.6667 + no)}V6.3333L18 4.5H6L${2.3333 - no} 6.3333Z` }),
  dac: (k) => ({ tinh: khoangDau(1, 6.3333), dong: `${doan(bat(k), 1.3333, 22.6667, 1, 9.3333)}V6.3333L18 4.5H6L1.3333 6.3333Z` }),
  dam: () => ({ tinh: "M9.3333 2.6667H5C2.978 2.6667 1.3333 4.3112 1.3333 6.3333V17.6667C1.3333 19.6888 2.978 21.3333 5 21.3333H9.3333Z" }),
};
/** coc: mốc độ cao cọc; gần 0 nấc mịn hơn vì số ghi là căn của k. */
export const dungLeu = (dur, coc, khung) => { const f = doc("tx", coc, dur); return hopVach(dur, LEU, { moc: [(t) => Math.sign(f(t)) * Math.sqrt(Math.abs(f(t)))], dang: ([q]) => q * Math.abs(q), nac: [0.1], khung }); };
export default {
  y: "Dựng lều: vách dọc là cọc chống, vạch ngang là tấm bạt, cọc lún xuống kéo bạt trũng theo, rồi thúc mạnh lên đội bạt nhọn thành nóc lều, hai mép bạt bị kéo tụt xuống, hộp nhấc theo, cọc tuột về thì bạt rơi phẳng, trĩu một chút rồi căng ngang",
  ...dungLeu(900, "140S -.3, 185L -.3, 350G 1, 480L 1, 630S -.16, 780S 0", { o: "12 20.3333", ty: "265L 0, 395S -1.2, 490L -1.2, 615F .5, 760S 0" }),
};
