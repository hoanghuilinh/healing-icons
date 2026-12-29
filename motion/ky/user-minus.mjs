import { spec, net, mang, khoet, AN } from "./_dung.mjs";
const DAU = "M9 7.25C10.5188 7.25 11.75 6.01878 11.75 4.5C11.75 2.98122 10.5188 1.75 9 1.75C7.48122 1.75 6.25 2.98122 6.25 4.5C6.25 6.01878 7.48122 7.25 9 7.25Z", VAI = "M13.553 11.7505C12.4162 10.5254 10.8046 9.75049 8.99999 9.75049C6.44899 9.75049 4.26099 11.2805 3.29099 13.4705C2.92599 14.2955 3.37799 15.2444 4.23799 15.5154C5.46299 15.9014 7.08389 16.2495 8.99999 16.2495C9.22549 16.2495 9.43449 16.2319 9.65019 16.2212";
const DAUT = "M9 7.50049C10.7952 7.50049 12.25 6.04543 12.25 4.25049C12.25 2.45554 10.7952 1.00049 9 1.00049C7.20482 1.00049 5.75 2.45554 5.75 4.25049C5.75 6.04543 7.20482 7.50049 9 7.50049Z", VAIT = "M8.99999 9C6.14167 9 3.69058 10.7157 2.60517 13.1674C2.05162 14.4186 2.74425 15.8317 4.01259 16.2313C5.29503 16.6354 6.99283 17 8.99999 17C9.85328 17 10.6507 16.9341 11.384 16.8273C10.5712 16.4881 10 15.6858 10 14.75C10 13.5074 11.0074 12.5 12.25 12.5H15.0554C13.8476 10.41 11.5911 9 8.99999 9Z";
// Như archive-minus, file-minus: lúc nghỉ là nét gốc; lúc động là một nét dài 7 đi từ phải sang trái, vẽ bao nhiêu thì dài bấy nhiêu, nên độ dày, đầu tròn và độ đậm không đổi.
const DAI = 7, YEN = "M17.25 14.75H12.25", DONG = `M17.25 14.75H${17.25 - DAI}`, tru = (c) => net("yen", YEN, c) + net("tru", DONG, c, AN);
// [lúc, đường cong, đầu trái, đầu phải]
const MOC = [[0, "L", 12.25, 17.25], [160, "O", 13.88, 15.62], [200, "G", 13.88, 15.62], [400, "O", 10.35, 17.2], [460, "G", 10.35, 17.2], [640, "G", 12.5, 17.2], [760, "G", 12.25, 17.25]];
const theo = (f) => MOC.map(([t, e, a, b]) => `${t}${e} ${f(a, b).toFixed(4)}`).join(", ");
const ho = (p, d, them = "") => `<path data-part="${p}" fill="none" stroke="#000" stroke-width="4.1" stroke-linecap="round"${them} d="${d}"/>`, KHE = ho("yen", YEN) + ho("tru", DONG, " " + AN);
export default {
  y: "Dấu trừ co ngắn về giữa rồi kéo dài bật ra, đẩy người lùi lại một bước",
  spec: spec(840, {
    tru: { o: "14.75 14.75", tx: theo((a, b) => b - 17.25), d: theo((a, b) => 1 - (b - a) / DAI), op: "0L 0, 1L 1, 837L 1, 838L 0" },
    yen: { o: "14.75 14.75", op: "0L 1, 1L 0, 837L 0, 838L 1" },
    nguoi: { o: "9 17", tx: "255G 0, 430O -1.6, 490G -1.6, 660G .25, 780G 0", r: "255G 0, 430O -4, 490G -4, 660G .8, 780G 0" },
    vai: { o: "9 17", up: "nguoi" },
    dau: { o: "9 4.5", up: "nguoi", tx: "255G 0, 330O .7, 490G -.3, 690G .1, 790G 0" },
  }, { tron: true }),
  ve: {
    outline: net("vai", VAI) + net("dau", DAU) + tru(2),
    "outline-duo": mang("dau", DAU, 2, 'opacity=".3"') + net("vai", VAI) + net("dau", DAU) + tru(1),
    fill: khoet(KHE, mang("vai", VAIT)) + mang("dau", DAUT) + tru(2),
    "fill-duo": khoet(KHE, mang("vai", VAIT, 2, 'opacity=".4"')) + mang("dau", DAUT, 2, 'opacity=".4"') + tru(1),
  },
};
