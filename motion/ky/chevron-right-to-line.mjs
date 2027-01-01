import { doc } from "../ky-td/_td.mjs";
import { mang, mo, net, spec } from "./_dung.mjs";
import { nhipGoc, veGoc } from "./chevron-down.mjs";
// Vạch là cái cọc cắm ở đầu dưới, không võng (khác chevron-left-to-line): một bộ phận xoay quanh chân.
//   xoCoc(nga, [cham, roi], tien, dur): từ `cham` tới `roi` ms đỉnh dấu tì vào cọc nên tien tính thẳng từ góc ngả (khe giữ nguyên 1,15); ngoài quãng đó theo dãy mốc tien, mốc ở roi viết sẵn giá trị tì.
export const HINH = { d: [13.3333, 12], h: 0, L: 11.785, n: 3 }, CHAM = 2.517;
export const ti = (g) => 5.6667 + 8.3333 * Math.tan((g * Math.PI) / 180) - 3.15 / Math.cos((g * Math.PI) / 180);
export const xoCoc = (nga, [cham, roi], tien, dur) => { const G = doc("r", nga, dur), T = doc("tx", tien, dur); return (t) => (t >= cham && t <= roi ? ti(G(t)) : T(t)); };
const DUR = 880, NGA = "345L 0, 470S 10, 500L 10, 680S -3.2, 840S 0", K = ti(10).toFixed(3);
export default {
  y: "Dấu lùi lấy đà rồi húc vai vào cọc, ghì đẩy cho cọc ngả ra sau quanh chân, cánh choãi ra lấy sức, cọc bật đứng dậy quá một chút hất dấu lùi về",
  spec: spec(DUR, {
    ...nhipGoc("g", HINH, {
      tien: xoCoc(NGA, [300, 500], `170S -2.5, 300F ${CHAM}, 500L ${K}, 685S -1.3, 845S 0`, DUR),
      m: "170S -5, 295S -11, 400S 7, 500L 7, 660S -5, 845S 0",
      c: "90S -4, 170S 2, 290S 7, 370S -9, 480S 0, 590S 6, 720S -2, 845S 0",
    }, DUR),
    v: { o: "19 20.333", r: NGA },
  }, { tron: true }),
  ve: (() => {
    const k = veGoc([{ ten: "g", hinh: HINH, to: "m5 21.3333c-.2559 0-.5117-.0976-.7071-.2929-.3907-.3907-.3907-1.0235 0-1.414l7.6263-7.6263L4.2929 4.3737c-.3907-.3907-.3907-1.0235 0-1.414s1.0235-.3907 1.414 0l8.3333 8.3333c.3907.3907.3907 1.0235 0 1.414l-8.3333 8.3333c-.1953.1953-.4512.2929-.7071.2929Z" }]);
    const V = "M19 3.6667V20.3333", D = "m19 21.3333c-.5521 0-1-.4479-1-1V3.6667c0-.5521.4479-1 1-1s1 .4479 1 1v16.6667c0 .5521-.4479 1-1 1Z";
    return { outline: k.outline + net("v", V, 2), "outline-duo": k["outline-duo"] + net("v", V), fill: k.fill + mang("v", D, 2), "fill-duo": k["fill-duo"] + mo(0.4, mang("v", D, 2)) };
  })(),
};
