import { spec, net, AN } from "./_dung.mjs";
import { netDen } from "./file.mjs";
import { thuMuc, hich } from "./folder-bookmark.mjs";
// Như file-minus: lúc nghỉ là nét gốc; lúc động là một nét dài đi từ phải sang trái, vẽ bao nhiêu thì dài bấy nhiêu, nên độ dày và đầu tròn không đổi.
const DUR = 860, DAI = 10.6667, YEN = "M23 19.6667H16.3333", DONG = `M23 19.6667H${23 - DAI}`, tru = (c) => net("yen", YEN, c) + net("tru", DONG, c, AN);
// [lúc, đường cong, đầu trái, đầu phải]. Đầu trái đuổi theo đầu nét đáy thư mục (cùng độ cao) nên chỉ vươn tới 10,5; thư mục bị đẩy lùi cùng lúc.
const MOC = [[0, "L", 16.3333, 23], [170, "O", 18.8, 20.5333], [215, "G", 18.8, 20.5333], [340, "F", 14.9333, 22.8], [430, "O", 14, 22.8], [455, "G", 14, 22.8], [635, "G", 16.8, 22.8], [765, "G", 16.3333, 23]];
const theo = (f) => MOC.map(([t, e, a, b]) => `${t}${e} ${f(a, b).toFixed(4)}`).join(", ");
const DAU = {
  tru: { o: "19.6667 19.6667", tx: theo((a, b) => b - 23), d: theo((a, b) => 1 - (b - a) / DAI), op: "0L 0, 1L 1, 857L 1, 858L 0" },
  yen: { o: "19.6667 19.6667", op: "0L 1, 1L 0, 857L 0, 858L 1" },
};
export default {
  y: "Dấu trừ co ngắn về giữa rồi kéo dài bật ra, đẩy thư mục lùi sang trái nảy góc, nắp bật hé ra rồi khép lại",
  spec: spec(DUR, { ...hich(315, { do_: -2.9, dai: 135, ve: 210, ngang: 1.1333 }), ...DAU }, { tron: true }),
  ve: thuMuc({
    lung: 12.1253, vai: "M21 15.6667V11.6667C21 10.1947 19.8067 9 18.3333 9", day: 12.392, ho: netDen("yen", YEN, 5.6) + netDen("tru", DONG, 5.6, AN),
    nen: "M18.3333 9H5.6667C4.1933 9 3 10.1933 3 11.6667V17.6667C3 19.14 4.1933 20.3333 5.6667 20.3333H12.8444C13.0294 20.3333 13.2492 20.3341 13.3637 20.1888C13.3715 20.1789 13.3753 20.1697 13.374 20.1616C13.3472 20.0005 13.3333 19.8352 13.3333 19.6667C13.3333 18.0099 14.6765 16.6667 16.3333 16.6667H21V11.6667C21 10.1933 19.8067 9 18.3333 9Z",
    khuyet: "M13.84 21.3333C13.52 20.8567 13.3333 20.2833 13.3333 19.6667C13.3333 18.0099 14.6765 16.6667 16.3333 16.6667H26.6667V26.6667H13.84Z",
  }, tru),
};
