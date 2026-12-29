import { spec, net, mang, khoet, AN } from "./_dung.mjs";
const MAN = "M14.25 2.75H3.75C2.6454 2.75 1.75 3.6454 1.75 4.75V10.75C1.75 11.8546 2.6454 12.75 3.75 12.75H14.25C15.3546 12.75 16.25 11.8546 16.25 10.75V4.75C16.25 3.6454 15.3546 2.75 14.25 2.75Z";
const MANT = "M14.25 2H3.75C2.2334 2 1 3.2334 1 4.75V10.75C1 12.2666 2.2334 13.5 3.75 13.5H14.25C15.7666 13.5 17 12.2666 17 10.75V4.75C17 3.2334 15.7666 2 14.25 2Z";
const DE = "M5.75 15.75C6.508 15.511 7.628 15.25 9 15.25C9.795 15.25 10.941 15.338 12.25 15.75", CO = "M9 12.75V15.25";
const DET = "M12.4756 15.0347C11.5889 14.7554 10.6725 14.5901 9.75 14.5305V12.75C9.75 12.3359 9.4141 12 9 12S8.25 12.3359 8.25 12.75V14.5305C7.3272 14.5901 6.4108 14.7554 5.5244 15.0347C5.1299 15.1592 4.9101 15.5801 5.0351 15.9756C5.1591 16.3696 5.5761 16.5879 5.9755 16.4653C7.9335 15.8486 10.0624 15.8476 12.0243 16.4653C12.0995 16.4887 12.1757 16.5 12.2499 16.5C12.5692 16.5 12.8642 16.2954 12.9657 15.9751C13.0897 15.5801 12.87 15.1592 12.4755 15.0347Z";
const DED = "M8.25 14.53C7.327 14.59 6.411 14.755 5.524 15.034C5.129 15.159 4.91 15.579 5.035 15.975C5.159 16.369 5.576 16.587 5.975 16.4651C7.934 15.8481 10.065 15.8481 12.024 16.4651C12.099 16.488 12.175 16.5001 12.25 16.5001C12.568 16.5001 12.864 16.2951 12.965 15.9761C13.09 15.5811 12.87 15.1601 12.476 15.0351C11.591 14.7551 10.674 14.5902 9.75 14.5311V13.5001H8.25V14.53Z";
// Núm đứng ở x = 7.25, đi từ -LUI tới +TOI. Đoạn trái luôn dính núm, đoạn phải luôn cách núm 2,5.
// Lúc động, hai đoạn thật nhường chỗ cho hai đoạn vẽ dài hơn, mép chạy theo núm; đầu nào cũng còn tròn.
const LUI = 1.2, TOI = 2.6, XT = 7.25 + TOI, XP = 9.75 - LUI;
const theo = (f) => [["150", "O", -LUI], ["185", "G", -LUI], ["420", "S", TOI], ["490", "G", TOI], ["690", "G", -0.35], ["800", "G", 0]].map(([t, e, v]) => `${t}${e} ${+f(v).toFixed(4)}`).join();
const dT = (v) => 1 - (2.5 + v) / (XT - 4.75), dP = (v) => 1 - (3.5 - v) / (13.25 - XP);
const thanh = (n) => n("yen", "M4.75 7.75H7.25") + n("yen", "M9.75 7.75H13.25") + n("trai", `M4.75 7.75H${XT}`, AN) + n("phai", `M13.25 7.75H${XP}`, AN) + n("num", "M7.25 5.75V9.75");
const kenh = (p, d, them = "") => `<path data-part="${p}" fill="none" stroke="#000" stroke-width="1.5" stroke-linecap="round" d="${d}" ${them}/>`;
const mau = (c) => (p, d, them) => net(p, d, c, them), HIEN = "0L 0, 2L 0, 3L 1, 857L 1, 858L 0";
export default {
  y: "Núm trượt ghì lùi một chút rồi lướt dọc thanh, hai đoạn thanh dài ngắn theo núm, núm phanh gấp làm màn hình gật trên chân, rồi cả hai trở về nấc cũ",
  spec: spec(860, {
    man: { o: "9 12.75", r: "400L 0, 510O 4.5, 550G 4.5, 700G -.8, 810G 0" },
    num: { o: "7.25 7.75", up: "man", tx: theo((v) => v) },
    yen: { o: "9 7.75", up: "man", op: "0L 1, 2L 1, 3L 0, 857L 0, 858L 1" },
    trai: { o: "9 7.75", up: "man", op: HIEN, d: `0L ${dT(0).toFixed(4)}, ` + theo(dT) },
    phai: { o: "9 7.75", up: "man", op: HIEN, d: `0L ${dP(0).toFixed(4)}, ` + theo(dP) },
  }, { tron: true }),
  ve: {
    outline: net("de", DE, 2) + net("de", CO, 2) + net("man", MAN) + thanh(mau(2)),
    "outline-duo": net("de", DE) + net("de", CO) + mang("man", MAN, 2, 'opacity=".3"') + net("man", MAN) + thanh(mau(1)),
    fill: mang("de", DET, 2) + khoet(thanh(kenh), mang("man", MANT)),
    "fill-duo": mang("man", MANT, 2, 'opacity=".4"') + mang("de", DED) + thanh(mau(1)),
  },
};
