import { spec, net, AN } from "./_dung.mjs";
import { netDen } from "./file.mjs";
import { thuMuc, hich } from "./folder-bookmark.mjs";
// Như file-minus: lúc nghỉ là nét gốc; lúc động là một nét dài đi từ phải sang trái, vẽ bao nhiêu thì dài bấy nhiêu, nên độ dày và đầu tròn không đổi.
const DUR = 860, DAI = 8, YEN = "M17.25 14.75H12.25", DONG = `M17.25 14.75H${17.25 - DAI}`, tru = (c) => net("yen", YEN, c) + net("tru", DONG, c, AN);
// [lúc, đường cong, đầu trái, đầu phải]. Đầu trái đuổi theo đầu nét đáy thư mục (cùng độ cao) nên chỉ vươn tới 10,5; thư mục bị đẩy lùi cùng lúc.
const MOC = [[0, "L", 12.25, 17.25], [170, "O", 14.1, 15.4], [215, "G", 14.1, 15.4], [340, "F", 11.2, 17.1], [430, "O", 10.5, 17.1], [455, "G", 10.5, 17.1], [635, "G", 12.6, 17.1], [765, "G", 12.25, 17.25]];
const theo = (f) => MOC.map(([t, e, a, b]) => `${t}${e} ${f(a, b).toFixed(4)}`).join(", ");
const DAU = {
  tru: { o: "14.75 14.75", tx: theo((a, b) => b - 17.25), d: theo((a, b) => 1 - (b - a) / DAI), op: "0L 0, 1L 1, 857L 1, 858L 0" },
  yen: { o: "14.75 14.75", op: "0L 1, 1L 0, 857L 0, 858L 1" },
};
export default {
  y: "Dấu trừ co ngắn về giữa rồi kéo dài bật ra, đẩy thư mục lùi sang trái nảy góc, nắp bật hé ra rồi khép lại",
  spec: spec(DUR, { ...hich(315, { do_: -2.9, dai: 135, ve: 210, ngang: .85 }), ...DAU }, { tron: true }),
  ve: thuMuc({
    lung: 9.094, vai: "M15.75 11.75V8.75C15.75 7.646 14.855 6.75 13.75 6.75", day: 9.294, ho: netDen("yen", YEN, 4.2) + netDen("tru", DONG, 4.2, AN),
    nen: "M13.75 6.75H4.25C3.145 6.75 2.25 7.645 2.25 8.75V13.25C2.25 14.355 3.145 15.25 4.25 15.25H9.6333C9.77208 15.25 9.93692 15.2506 10.0228 15.1416C10.0286 15.1342 10.0315 15.1273 10.0305 15.1212C10.0104 15.0004 10 14.8764 10 14.75C10 13.5074 11.0074 12.5 12.25 12.5H15.75V8.75C15.75 7.645 14.855 6.75 13.75 6.75Z",
    khuyet: "M10.38 16C10.14 15.6425 10 15.2125 10 14.75C10 13.5074 11.0074 12.5 12.25 12.5H20V20H10.38Z",
  }, tru),
};
