import { spec, mo } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { dangNe } from "./merge.mjs";
import { bungRa, gon, lopGon, nen as nho } from "./rect-layout-grid-3.mjs";
// Ô là quả bóng có núm ở góc dưới trái. s: cạnh ô (nghỉ 8); càng to càng tròn, riêng góc núm nhọn lại và không rời chỗ.
const K = 0.5523, DAY = 20.3333, TRAI = 3.6667;
const bong = (s, no = 0) => {
  const w = Math.max(0, Math.min(1, (s - 8) / 3.6)), a = TRAI - no, b = TRAI + s + no, c = DAY - s - no, d = DAY + no, R = 2.6667 + w * (s * 0.48 - 2.6667) + no, r = 2.6667 - 1.1 * w + no, g = gon, q = (x) => x * (1 - K);
  return `M${g(a)} ${g(d - r)}V${g(c + R)}C${g(a)} ${g(c + q(R))} ${g(a + q(R))} ${g(c)} ${g(a + R)} ${g(c)}H${g(b - R)}C${g(b - q(R))} ${g(c)} ${g(b)} ${g(c + q(R))} ${g(b)} ${g(c + R)}V${g(d - R)}C${g(b)} ${g(d - q(R))} ${g(b - q(R))} ${g(d)} ${g(b - R)} ${g(d)}H${g(a + r)}C${g(a + q(r))} ${g(d)} ${g(a)} ${g(d - q(r))} ${g(a)} ${g(d - r)}Z`;
};
// Khung hở dạt chéo m; hai đầu rụt lại nhường bóng (bóng to thêm 1,3 m).
const HE = 1.3;
const ho = (m) => { const a = gon(TRAI + m), b = gon(DAY + m), t = gon(TRAI - m), d = gon(DAY - m); return `M${gon(14.3333 + HE * m)} ${d}H${gon(17.6667 + m)}C${gon(19.14 + m)} ${d} ${b} ${gon(19.14 - m)} ${b} ${gon(17.6667 - m)}V${gon(6.3333 - m)}C${b} ${gon(4.86 - m)} ${gon(19.14 + m)} ${t} ${gon(17.6667 + m)} ${t}H${gon(6.3333 + m)}C${gon(4.86 + m)} ${t} ${a} ${gon(4.86 - m)} ${a} ${gon(6.3333 - m)}V${gon(9.6667 - HE * m)}`; };
const nen = (m) => { const g = gon; return `M2.6667 ${g(6.3333 - m)}C2.6667 ${g(4.3083 - m)} 4.3083 ${g(2.6667 - m)} 6.3333 ${g(2.6667 - m)}H${g(17.6667 + m)}C${g(19.6917 + m)} ${g(2.6667 - m)} ${g(21.3333 + m)} ${g(4.3083 - m)} ${g(21.3333 + m)} ${g(6.3333 - m)}V17.6667C${g(21.3333 + m)} 19.6917 ${g(19.6917 + m)} 21.3333 ${g(17.6667 + m)} 21.3333H6.3333C4.3083 21.3333 2.6667 19.6917 2.6667 17.6667Z`; };
/** to: mốc bóng to thêm; khung: mốc khung tự dạt (bóng chèn tới đâu khung bị đẩy tới đó). */
export const thoiBong = (dur, to, khung, nac = [0.25, 0.2]) => {
  const f = doc("tx", to, dur), h = doc("tx", khung, dur), A = dangNe(dur, "b", (t) => [nho(f(t))], [nac[0]]), B = dangNe(dur, "k", (t) => [nho(Math.max(h(t), f(t) / HE))], [nac[1]]);
  const o = (c) => lopGon(A, ([x]) => bong(8 + bungRa(x)), "net", c), k = lopGon(B, ([m]) => ho(bungRa(m)), "net");
  return {
    spec: spec(dur, { ...A.bp, ...B.bp }, { tron: true }),
    ve: {
      outline: k + o(2), "outline-duo": mo(0.3, lopGon(A, ([x]) => bong(8 + bungRa(x)), "mang", 2)) + k + o(1),
      fill: k + lopGon(A, ([x]) => bong(8 + bungRa(x), 1), "mang", 2), "fill-duo": mo(0.4, lopGon(B, ([m]) => nen(bungRa(m)), "mang", 2)) + lopGon(A, ([x]) => bong(7.3333 + bungRa(x), 1), "mang"),
    },
  };
};
export default {
  y: "Thổi bóng bay: ô ở góc dưới trái là quả bóng có núm ở góc, xẹp lại lấy hơi, thổi hơi đầu phồng lên, xì bớt khi lấy hơi, hơi thứ hai căng tròn lấn chéo lên phải, đẩy khung hở dạt về góc trên phải, hai đầu khung rụt lại nhường chỗ, rồi bóng xì về góc, lún một chút rồi yên",
  ...thoiBong(900, "120S -.8, 145L -.8, 240S 1.6, 300S .7, 340L .7, 470G 3.2, 545L 3.2, 705S -.5, 835S 0", "545L 0, 675S -.25, 805S 0"),
};
