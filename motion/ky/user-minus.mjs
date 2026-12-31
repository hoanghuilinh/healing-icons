import { spec, net, mang, khoet, AN } from "./_dung.mjs";
const DAU = "M12 9.6667C14.0251 9.6667 15.6667 8.025 15.6667 6C15.6667 3.975 14.0251 2.3333 12 2.3333C9.975 2.3333 8.3333 3.975 8.3333 6C8.3333 8.025 9.975 9.6667 12 9.6667Z", VAI = "M18.0707 15.6673C16.5549 14.0339 14.4061 13.0007 12 13.0007C8.5987 13.0007 5.6813 15.0407 4.388 17.9607C3.9013 19.0607 4.504 20.3259 5.6507 20.6872C7.284 21.2019 9.4452 21.666 12 21.666C12.3007 21.666 12.5793 21.6425 12.8669 21.6283";
const DAUT = "M12 10.0007C14.3936 10.0007 16.3333 8.0606 16.3333 5.6673C16.3333 3.2741 14.3936 1.334 12 1.334C9.6064 1.334 7.6667 3.2741 7.6667 5.6673C7.6667 8.0606 9.6064 10.0007 12 10.0007Z", VAIT = "M12 12C8.1889 12 4.9208 14.2876 3.4736 17.5565C2.7355 19.2248 3.659 21.1089 5.3501 21.6417C7.06 22.1805 9.3238 22.6667 12 22.6667C13.1377 22.6667 14.2009 22.5788 15.1787 22.4364C14.0949 21.9841 13.3333 20.9144 13.3333 19.6667C13.3333 18.0099 14.6765 16.6667 16.3333 16.6667H20.0739C18.4635 13.88 15.4548 12 12 12Z";
// Như archive-minus, file-minus: lúc nghỉ là nét gốc; lúc động là một nét dài 7 đi từ phải sang trái, vẽ bao nhiêu thì dài bấy nhiêu, nên độ dày, đầu tròn và độ đậm không đổi.
const DAI = 9.3333, YEN = "M23 19.6667H16.3333", DONG = `M23 19.6667H${23 - DAI}`, tru = (c) => net("yen", YEN, c) + net("tru", DONG, c, AN);
// [lúc, đường cong, đầu trái, đầu phải]
const MOC = [[0, "L", 16.3333, 23], [160, "O", 18.5067, 20.8267], [200, "G", 18.5067, 20.8267], [400, "O", 13.8, 22.9333], [460, "G", 13.8, 22.9333], [640, "G", 16.6667, 22.9333], [760, "G", 16.3333, 23]];
const theo = (f) => MOC.map(([t, e, a, b]) => `${t}${e} ${f(a, b).toFixed(4)}`).join(", ");
const ho = (p, d, them = "") => `<path data-part="${p}" fill="none" stroke="#000" stroke-width="5.4667" stroke-linecap="round"${them} d="${d}"/>`, KHE = ho("yen", YEN) + ho("tru", DONG, " " + AN);
export default {
  y: "Dấu trừ co ngắn về giữa rồi kéo dài bật ra, đẩy người lùi lại một bước",
  spec: spec(840, {
    tru: { o: "19.6667 19.6667", tx: theo((a, b) => b - 23), d: theo((a, b) => 1 - (b - a) / DAI), op: "0L 0, 1L 1, 837L 1, 838L 0" },
    yen: { o: "19.6667 19.6667", op: "0L 1, 1L 0, 837L 0, 838L 1" },
    nguoi: { o: "12 22.6667", tx: "255G 0, 430O -2.1333, 490G -2.1333, 660G .3333, 780G 0", r: "255G 0, 430O -4, 490G -4, 660G .8, 780G 0" },
    vai: { o: "12 22.6667", up: "nguoi" },
    dau: { o: "12 6", up: "nguoi", tx: "255G 0, 330O .9333, 490G -.4, 690G .1333, 790G 0" },
  }, { tron: true }),
  ve: {
    outline: net("vai", VAI) + net("dau", DAU) + tru(2),
    "outline-duo": mang("dau", DAU, 2, 'opacity=".3"') + net("vai", VAI) + net("dau", DAU) + tru(1),
    fill: khoet(KHE, mang("vai", VAIT)) + mang("dau", DAUT) + tru(2),
    "fill-duo": khoet(KHE, mang("vai", VAIT, 2, 'opacity=".4"')) + mang("dau", DAUT, 2, 'opacity=".4"') + tru(1),
  },
};
