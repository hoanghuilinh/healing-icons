import { spec, net, mang, mo, khoet, den } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { lopDang } from "./import.mjs";
import { dangNe } from "./merge.mjs";
import { giuNac } from "./open-external.mjs";
// ===== Xoè ba thẻ ứng dụng: thẻ giữa vẽ lại theo cỡ nên vành luôn dày 2; hai thẻ bên chỉ trượt và nghiêng, chân chữ C dài dư vào sau thẻ giữa rồi bị ruột thẻ giữa (`ruot`) cắt ngay dưới vành nên không hở, không lọt vào trong =====
const s = (n) => `${+n.toFixed(2) + 0}`.replace(/^(-?)0\./, "$1.");
const GIUA = "M9.6667 21H14.3333C15.8061 21 17 19.8061 17 18.3333V5.6667C17 4.1939 15.8061 3 14.3333 3H9.6667C8.1939 3 7 4.1939 7 5.6667V18.3333C7 19.8061 8.1939 21 9.6667 21Z";
const TRAI = "M9.2 19H5C3.5267 19 2.3333 17.8067 2.3333 16.3333V7.6667C2.3333 6.1933 3.5267 5 5 5H9.2", PHAI = "M14.8 19H19C20.4733 19 21.6667 17.8067 21.6667 16.3333V7.6667C21.6667 6.1933 20.4733 5 19 5H14.8";
/** Thẻ giữa rộng thêm g, cao thêm h mỗi phía. */
const giua = ([g, h]) => { if (!g && !h) return GIUA; const w = 2.3333 + g, c = 6.3333 + h, b = (x, y) => `a2.67 2.67 0 0 0 ${x} ${y}`; return `M${s(12 - w)} ${s(21 + h)}H${s(12 + w)}${b(2.67, -2.67)}V${s(12 - c)}${b(-2.67, -2.67)}H${s(12 - w)}${b(-2.67, 2.67)}V${s(12 + c)}${b(2.67, 2.67)}Z`; };
/** g, h: thẻ giữa nới ngang, nới dọc mỗi phía; trai, phai: kênh của hai thẻ bên, xoay quanh điểm giữa dưới chân chồng thẻ. */
export const xoeThe = (dur, { g, h, trai, phai }, nac = [0.1, 0.1]) => {
  const F = [g, h].map((m) => doc("tx", m, dur)), P = dangNe(dur, "n", giuNac(dur, (t) => F.map((f) => f(t)), nac), [0.01, 0.01]), o = "12 26", ti = (m, n) => m.replace(/ (-?[\d.]+)(?=,|$)/g, (_, v) => ` ${+(1 + v / n).toFixed(4)}`);
  const ben = (c) => net("trai", TRAI, c) + net("phai", PHAI, c), cat = (c) => khoet(den("ruot", GIUA), ben(c)), tam = (p, d) => net(p, d + "Z", 2).replace('fill="none"', "").replace('style="', 'style="fill:var(--hi-c2,currentColor);');
  return {
    spec: spec(dur, { ...P.bp, ruot: { o: "12 12", sx: ti(g, 5), sy: ti(h, 9) }, trai: { o, ...trai }, phai: { o, ...phai } }, { tron: true }),
    ve: { outline: cat(2) + lopDang(P, giua, "net"), "outline-duo": cat(1) + mang("ruot", GIUA, 2, 'opacity=".3"') + lopDang(P, giua, "net"), fill: ben(2) + lopDang(P, giua, "dac"), "fill-duo": mo(0.4, tam("trai", TRAI), tam("phai", PHAI)) + lopDang(P, giua, "dac") },
  };
};
export default {
  y: "Mở chồng ứng dụng: ba thẻ khép lại gọn như xấp bài, rồi thẻ giữa bước hẳn lên trước to ra, thẻ trái xoè nghiêng ra trước, thẻ phải xoè theo sau một nhịp, khựng cho thấy cả ba, rồi dựng thẳng về chỗ",
  ...xoeThe(900, {
    g: "150S -.7, 190L -.7, 360O 1.3, 490L 1.3, 690G -.15, 820G 0", h: "150S -.6, 190L -.6, 360O .9, 490L .9, 690G -.1, 820G 0",
    trai: { tx: "150S 1.2, 180L 1.2, 340O .45, 500L .45, 690G 0", r: "150S 1, 180L 1, 340O -4.8, 500L -4.8, 690G 1, 820G 0" },
    phai: { tx: "150S -1.2, 190L -1.2, 400O -.45, 540L -.45, 725G 0", r: "150S -1, 190L -1, 400O 4.8, 540L 4.8, 725G -1, 850G 0" },
  }),
};
