import { spec, net, mang, khoet, den } from "./_dung.mjs";
import { netDen } from "./file.mjs";
import { chia } from "./link-2-slash.mjs";
import { ne } from "./database-minus.mjs";
import { theo } from "./pin-pen.mjs";
const canhPhai = (y) => `M19.6667 8.8855V${y}`, vienGiay = (x) => `M19.6667 8.8855C19.6667 8.532 19.5267 8.1935 19.276 7.9428L14.0573 2.724C13.808 2.4733 13.468 2.3333 13.1147 2.3333H5.6667C4.1933 2.3333 3 3.5267 3 5V19C3 20.4733 4.1933 21.6667 5.6667 21.6667H${x}`;
const TO = "M2 5C2 2.9744 3.6411 1.3333 5.6667 1.3333H13.1147C13.7311 1.3333 14.3265 1.5772 14.7653 2.0177L19.9831 7.2356C20.4213 7.6738 20.6667 8.2669 20.6667 8.8853V19C20.6667 21.0256 19.0256 22.6667 17 22.6667H5.6667C3.6411 22.6667 2 21.0256 2 19V5Z", NEN = "M3 5C3 3.5267 4.1933 2.3333 5.6667 2.3333H13.1147C13.468 2.3333 13.808 2.4733 14.0573 2.724L19.276 7.9427C19.5267 8.1933 19.6667 8.532 19.6667 8.8853V19C19.6667 20.4733 18.4733 21.6667 17 21.6667H5.6667C4.1933 21.6667 3 20.4733 3 19V5Z";
const HINH = [
  ["tamgiac", "M10.536 10.1973C10.7013 9.908 10.7 9.5493 10.532 9.2627L8.7587 6.2227C8.424 5.6493 7.48 5.652 7.148 6.2227L5.3747 9.2614C5.2067 9.5494 5.204 9.9067 5.3707 10.1973C5.536 10.4867 5.8467 10.6667 6.18 10.6667H9.7253C10.0587 10.6667 10.3707 10.4867 10.536 10.1973Z"],
  ["tron", "M14.6667 13.3333C16.14 13.3333 17.3333 12.14 17.3333 10.6667C17.3333 9.1933 16.14 8 14.6667 8C13.1933 8 12 9.1933 12 10.6667C12 12.14 13.1933 13.3333 14.6667 13.3333Z"],
  ["vuong", "M10.8 13.3333H8.5333C7.8707 13.3333 7.3333 13.8707 7.3333 14.5333V16.8C7.3333 17.4627 7.8707 18 8.5333 18H10.8C11.4627 18 12 17.4627 12 16.8V14.5333C12 13.8707 11.4627 13.3333 10.8 13.3333Z"],
];
/** Tờ thiết kế (họ design-file-*) ở bốn style. Bộ phận: "than" mặt giấy và khoảng khuyết, "vien" viền từ góc vát vòng qua trái tới đầu hở ở đáy, "canh" cạnh phải có đầu hở (hai nét này né dấu), "tamgiac", "tron", "vuong" ba hình trên giấy, đi theo than.
 * phai: cạnh phải dừng ở y nào; day: cạnh đáy dừng ở x nào; ho: các lỗ khoét quanh dấu, đi theo dấu; giu: lỗ đi theo tờ giấy, chỉ ở Outline Duo, để mặt nhạt không thò quá đầu nét đáy; dau(màu, style). */
export const veThietKe = ({ phai, day, ho, giu = "" }, dau) => {
  const loMat = ho.replaceAll('data-part="duoi"', 'data-part="duoim"') + giu;
  const vien = net("vien", chia(vienGiay(day))) + net("canh", canhPhai(phai)), hinh = HINH.map(([n, d]) => mang(n, d)).join(""), lo = ho;
  return {
    outline: vien + hinh + dau(2, "outline"),
    "outline-duo": khoet(loMat, mang("than", NEN, 2, 'opacity=".3"'), "n") + vien + hinh + dau(1, "outline-duo"),
    fill: khoet(HINH.map(([n, d]) => den(n, d)).join("") + lo, mang("than", TO), "f") + dau(2, "fill"),
    "fill-duo": khoet(lo, mang("than", TO, 2, 'opacity=".4"'), "d") + hinh + dau(1, "fill-duo"),
  };
};
/** Hai cạnh hở của tờ giấy rút lại vừa đủ khi dấu lấn tới. than: bộ phận tờ giấy; hinh(t): các mảnh của dấu (xem ne ở database-minus). */
export const neGiay = (dur, than, { phai, day }, hinh, khe = 1.1) => {
  const M = theo(dur, than), di = (t, p) => M(t)(p), f = (d) => ({ o: than.o, up: "than", d: ne(dur, { d, di, hinh, khe }) });
  return { canh: f(canhPhai(phai)), vien: f(vienGiay(day)) };
};
/** Tờ giấy bị giật lúc T: ba hình trên giấy nẩy lần lượt, mỗi hình một tính: tam giác nẩy lắc quanh đáy, tròn bẹp rồi nẩy, vuông nẩy lên lật một phần tư vòng.
 * tre: hình sau trễ hơn hình trước; cao: độ nẩy của [tam giác, tròn, vuông]; lac: góc lắc của tam giác. */
export const nayHinh = (T, { tre = 50, cao = [1.5, 0.8, 0.9], lac = 14, dai = 1 } = {}) => {
  const [a, b, c] = [0, 1, 2].map((i) => T + i * tre), m = (t, x) => Math.round(t + x * dai);
  return {
    tamgiac: { o: "7.9533 10.6667", up: "than", ty: `${a}L 0, ${m(a, 95)}O ${-cao[0]}, ${m(a, 190)}F .25, ${m(a, 300)}G 0`, r: `${a}L 0, ${m(a, 95)}O ${-lac}, ${m(a, 200)}S ${lac * 0.45}, ${m(a, 310)}G 0` },
    tron: { o: "14.6667 13.3333", up: "than", tx: `${b}L 0, ${m(b, 95)}O ${-0.4 * cao[1]}, ${m(b, 330)}G 0`, ty: `${b}L 0, ${m(b, 95)}O ${-cao[1]}, ${m(b, 185)}F 0`, sy: `${b}L 1, ${m(b, 95)}O 1.08, ${m(b, 185)}F 1, ${m(b, 230)}O .82, ${m(b, 330)}G 1`, sx: `${b}L 1, ${m(b, 95)}O .95, ${m(b, 185)}F 1, ${m(b, 230)}O 1.1, ${m(b, 330)}G 1` },
    vuong: { o: "9.6667 15.6667", up: "than", deu: 90, tx: `${c}L 0, ${m(c, 95)}O -.6, ${m(c, 180)}L -.6, ${m(c, 310)}G 0`, ty: `${c}L 0, ${m(c, 95)}O ${-cao[2]}, ${m(c, 180)}F .3, ${m(c, 310)}G 0`, r: `${c}L 0, ${m(c, 180)}S 96, ${m(c, 310)}G 90` },
  };
};
const TEN = "M23 19.6667L19.6667 23L16.3333 19.6667M19.6667 22.6667V16.3333", CHO = { phai: 12.3333, day: 12.8869 };
/** Mũi tên và tờ giấy: ten, than là hai bộ phận; hai cạnh hở tự né mũi tên. duoi: phần lỗ khoét kéo từ hai cánh xuống dưới, để mũi tên nhấc lên thì góc giấy phía dưới không lòi ra thành gai; lúc nghỉ nằm gọn trong lỗ của mũi tên. */
export const taiVe = (dur, ten, than, khe) => {
  const dau = { o: "19.6667 24", ...ten }, M = theo(dur, dau), t2 = { o: "12 22.6667", ...than };
  const duoi = { o: "19.6667 19.6667", up: "dau", s: `0L 1, 125L 2.5, ${dur - 180}L 2.5, ${dur - 40}G 1` };
  // Outline Duo: mặt giấy nhạt không được thò quá đầu nét đáy, nên phần lỗ này không dạt ngang theo mũi tên, và thấp hơn một chút để không sát hình tròn.
  const duoim = { ...duoi, ty: `0L 0, 125L 1.2, ${dur - 180}L 1.2, ${dur - 40}G 0`, tx: dau.tx.replace(/ (-?)([\d.]+)(?=,|$)/g, (_, a, b) => ` ${a || !+b ? "" : "-"}${b}`) };
  return { dau, duoi, duoim, than: t2, ...neGiay(dur, t2, CHO, (t) => { const m = M(t); return [{ d: [[23, 19.6667], [19.6667, 23], [16.3333, 19.6667]].map(m), r: 1 }, { d: [m([19.6667, 22.6667]), m([19.6667, 16.3333])], r: 1 }]; }, khe) };
};
const DUR = 920, T = 350;
export default {
  y: "Mũi tên co mình nhấc lên rồi lao thẳng xuống, kéo tờ giấy tụt lún theo, ba hình trên giấy bị giật nẩy lên lần lượt: tam giác lắc, hình tròn bẹp, hình vuông lật một phần tư vòng",
  spec: spec(DUR, {
    // Mũi tên sát mép 24: lúc động giữ lùi vào 0,13.
    ...taiVe(DUR, { tx: `100G -.1333, ${DUR - 3}L -.1333, ${DUR - 1}L 0`, ty: `185O -2.8, 225G -2.8, ${T - 5}F -.16, ${DUR - 3}L -.16, ${DUR - 1}L 0`, sy: `185O .8, 225G .8, ${T - 5}F 1.04, 440O .82, 660P 1` },
      { ty: `${T - 8}L 0, ${T + 65}O 1.05, ${T + 105}L 1.05, 640G -.2, 780G 0`, r: `${T - 8}L 0, ${T + 65}O 1.3, ${T + 105}L 1.3, 640G -.6, 780G 0` }),
    ...nayHinh(T, { tre: 45 }),
  }, { tron: true }),
  ve: veThietKe({ ...CHO, ho: netDen("dau", TEN, 6) + netDen("duoi", "M18.3333 19.6667L19.6667 21L21 19.6667V25.4H18.3333Z", 2.4, 'style="fill:#000"'), giu: netDen("than", "M23 19.6667L19.6667 23L16.3333 19.6667", 6) }, (c) => net("dau", TEN, c)),
};
