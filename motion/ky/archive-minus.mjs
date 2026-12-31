import { spec, net, AN } from "./_dung.mjs";
import { nap, hop, than, ghep } from "./archive-bookmark.mjs";
// Lúc nghỉ là nét gốc; lúc động là một nét dài 8 đi từ phải sang trái, vẽ bao nhiêu thì dài bấy nhiêu, nên độ dày và đầu tròn không bao giờ đổi.
const DAI = 10.6667, YEN = "M21.6667 5.6667H15", DONG = `M21.6667 5.6667H${21.6667 - DAI}`, tru = (c) => net("yen", YEN, c) + net("tru", DONG, c, AN);
const h = (p, d, them = "") => `<path data-part="${p}" fill="none" stroke="#000" stroke-width="6" stroke-linecap="round" d="${d}" ${them}/>`;
// [lúc, đường cong, đầu trái, đầu phải]
const MOC = [[0, "L", 15, 21.6667], [170, "O", 17.4667, 19.2], [215, "G", 17.4667, 19.2], [340, "F", 14, 21.9333], [430, "O", 11.7333, 22.4667], [475, "G", 11.7333, 22.4667], [635, "G", 15.4667, 21.4667], [765, "G", 15, 21.6667]];
const theo = (f) => MOC.map(([t, e, a, b]) => `${t}${e} ${f(a, b).toFixed(4)}`).join(", ");
export default {
  y: "Dấu trừ co ngắn về giữa rồi kéo dài bật ra, hích nắp hộp hé mở, khay lún xuống rồi bật lại",
  spec: spec(860, {
    tru: { o: "18.3333 5.6667", tx: theo((a, b) => b - 21.6667), d: theo((a, b) => 1 - (b - a) / DAI), op: "0L 0, 1L 1, 858.8L 1, 859.4L 0" },
    yen: { o: "18.3333 5.6667", op: "0L 1, 1L 0, 858.8L 0, 859.4L 1" },
    ...hop(340, { lun: 1.3333, nghieng: -11 }),
  }, { tron: true }),
  ve: ghep(than(nap(11.5374), h("yen", YEN) + h("tru", DONG, AN), "M20.3333 13.6667V9.6667"), tru),
};
