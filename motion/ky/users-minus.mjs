import { spec, net, AN } from "./_dung.mjs";
import { netDen } from "./file.mjs";
import { haiNguoi } from "./users-bookmark.mjs";
// Như user-minus: lúc nghỉ là nét gốc; lúc động là một nét dài đi từ phải sang trái, vẽ bao nhiêu thì dài bấy nhiêu, nên độ dày, đầu tròn và độ đậm không đổi.
const DAI = 8.5, YEN = "M17.25 12.75H12.25", DONG = `M17.25 12.75H${17.25 - DAI}`, tru = (c) => net("yen", YEN, c) + net("tru", DONG, c, AN);
// [lúc, đường cong, đầu trái, đầu phải]. Dấu dài ra lọt vào khoảng hở giữa hai đầu nét vai.
const DUR = 860, T = 320, MOC = [[0, "L", 12.25, 17.25], [160, "O", 13.95, 15.55], [195, "G", 13.95, 15.55], [T, "F", 10.9, 17.1], [410, "O", 9.85, 17.1], [460, "G", 9.85, 17.1], [630, "G", 12.55, 17.1], [760, "G", 12.25, 17.13], [DUR - 2, "L", 12.25, 17.13]];
const theo = (f) => MOC.map(([t, e, a, b]) => `${t}${e} ${f(a, b).toFixed(4)}`).join(", ");
export default {
  y: "Dấu trừ co ngắn về giữa rồi kéo dài bật ra, đẩy người trước trượt lùi, đầu bị bỏ lại rồi mới theo, đầu người sau dạt theo trễ hơn, dấu thu về thì cả hai nhích lại chỗ cũ",
  spec: spec(DUR, {
    tru: { o: "14.75 12.75", tx: theo((a, b) => b - 17.25), d: theo((a, b) => 1 - (b - a) / DAI), op: `0L 0, 1L 1, ${DUR - 3}L 1, ${DUR - 2}L 0` },
    yen: { o: "14.75 12.75", op: `0L 1, 1L 0, ${DUR - 3}L 0, ${DUR - 2}L 1` },
    truoc: { o: "7 16", tx: `${T - 15}L 0, 430O -.88, 475L -.88, 640G .12, 780G 0`, r: `${T - 15}L 0, 430O -2, 475L -2, 640G .5, 780G 0` },
    vai: { o: "7 16", up: "truoc" },
    dau1: { o: "7 4.75", up: "truoc", tx: `${T - 15}L 0, 375O .8, 500G -.35, 530L -.35, 680G .1, 810G 0` },
    dau2: { o: "12 4.75", tx: `${T + 75}L 0, 520O -1.1, 545L -1.1, 710G .15, 840G 0`, ty: `${T + 75}L 0, 520O .15, 545L .15, 710G 0` },
  }, { tron: true }),
  ve: haiNguoi({
    vai: "M10.2048 10.5664C9.30091 9.90799 8.2046 9.50049 7 9.50049C4.855 9.50049 3 10.7295 2.094 12.5205C1.694 13.3115 2.12201 14.2773 2.96001 14.5684C3.99101 14.9266 5.368 15.2515 7 15.2515C8.1899 15.2515 9.2238 15.0743 10.1034 14.8413",
    nen2: "M12 7C13.2427 7 14.25 5.99264 14.25 4.75C14.25 3.50736 13.2427 2.5 12 2.5C11.8963 2.5 10.9306 2.53672 11.0605 2.80786C11.3422 3.39582 11.5 4.05448 11.5 4.75C11.5 5.44246 11.3436 6.0984 11.0642 6.68439C10.9778 6.86548 11.9146 7 12 7Z",
    khe: netDen("yen", YEN, 4.5) + netDen("tru", DONG, 4.5, AN),
    phu: tru,
  }),
};
