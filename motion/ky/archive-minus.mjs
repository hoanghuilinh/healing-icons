import { spec, net, AN } from "./_dung.mjs";
import { nap, hop, than, ghep } from "./archive-bookmark.mjs";
// Lúc nghỉ là nét gốc; lúc động là một nét dài 8 đi từ phải sang trái, vẽ bao nhiêu thì dài bấy nhiêu, nên độ dày và đầu tròn không bao giờ đổi.
const DAI = 8, YEN = "M16.25 4.25H11.25", DONG = `M16.25 4.25H${16.25 - DAI}`, tru = (c) => net("yen", YEN, c) + net("tru", DONG, c, AN);
const h = (p, d, them = "") => `<path data-part="${p}" fill="none" stroke="#000" stroke-width="4.5" stroke-linecap="round" d="${d}" ${them}/>`;
// [lúc, đường cong, đầu trái, đầu phải]
const MOC = [[0, "L", 11.25, 16.25], [170, "O", 13.1, 14.4], [215, "G", 13.1, 14.4], [340, "F", 10.12, 16.45], [430, "O", 8.8, 16.85], [475, "G", 8.8, 16.85], [635, "G", 11.6, 16.1], [765, "G", 11.25, 16.25]];
const theo = (f) => MOC.map(([t, e, a, b]) => `${t}${e} ${f(a, b).toFixed(4)}`).join(", ");
export default {
  y: "Dấu trừ co ngắn về giữa rồi kéo dài bật ra, hích nắp hộp hé mở, khay lún xuống rồi bật lại",
  spec: spec(860, {
    tru: { o: "13.75 4.25", tx: theo((a, b) => b - 16.25), d: theo((a, b) => 1 - (b - a) / DAI), op: "0L 0, .5L 1, 858.8L 1, 859.4L 0" },
    yen: { o: "13.75 4.25", op: "0L 1, .5L 0, 858.8L 0, 859.4L 1" },
    ...hop(340, { lun: 1, nghieng: -11 }),
  }, { tron: true }),
  ve: ghep(than(nap(8.65302), h("yen", YEN) + h("tru", DONG, AN), "M15.25 10.25V7.25"), tru),
};
