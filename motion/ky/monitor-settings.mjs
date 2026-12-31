import { spec, net, mang, khoet, AN } from "./_dung.mjs";
const MAN = "M19 3.6667H5C3.5272 3.6667 2.3333 4.8605 2.3333 6.3333V14.3333C2.3333 15.8061 3.5272 17 5 17H19C20.4728 17 21.6667 15.8061 21.6667 14.3333V6.3333C21.6667 4.8605 20.4728 3.6667 19 3.6667Z";
const MANT = "M19 2.6667H5C2.9779 2.6667 1.3333 4.3112 1.3333 6.3333V14.3333C1.3333 16.3555 2.9779 18 5 18H19C21.0221 18 22.6667 16.3555 22.6667 14.3333V6.3333C22.6667 4.3112 21.0221 2.6667 19 2.6667Z";
const DE = "M7.6667 21C8.6773 20.6813 10.1707 20.3333 12 20.3333C13.06 20.3333 14.588 20.4507 16.3333 21", CO = "M12 17V20.3333";
const DET = "M16.6341 20.0463C15.4519 19.6739 14.23 19.4535 13 19.374V17C13 16.4479 12.5521 16 12 16S11 16.4479 11 17V19.374C9.7696 19.4535 8.5477 19.6739 7.3659 20.0463C6.8399 20.2123 6.5468 20.7735 6.7135 21.3008C6.8788 21.8261 7.4348 22.1172 7.9673 21.9537C10.578 21.1315 13.4165 21.1301 16.0324 21.9537C16.1327 21.9849 16.2343 22 16.3332 22C16.7589 22 17.1523 21.7272 17.2876 21.3001C17.4529 20.7735 17.16 20.2123 16.634 20.0463Z";
const DED = "M11 19.3733C9.7693 19.4533 8.548 19.6733 7.3653 20.0453C6.8387 20.212 6.5467 20.772 6.7133 21.3C6.8787 21.8253 7.4347 22.116 7.9667 21.9535C10.5787 21.1308 13.42 21.1308 16.032 21.9535C16.132 21.984 16.2333 22.0001 16.3333 22.0001C16.7573 22.0001 17.152 21.7268 17.2867 21.3015C17.4533 20.7748 17.16 20.2135 16.6347 20.0468C15.4547 19.6735 14.232 19.4536 13 19.3748V18.0001H11V19.3733Z";
// Núm đứng ở x = 7.25, đi từ -LUI tới +TOI. Đoạn trái luôn dính núm, đoạn phải luôn cách núm 2,5.
// Lúc động, hai đoạn thật nhường chỗ cho hai đoạn vẽ dài hơn, mép chạy theo núm; đầu nào cũng còn tròn.
const LUI = 1.6, TOI = 3.4667, XT = 9.6667 + TOI, XP = 13 - LUI;
const theo = (f) => [["150", "O", -LUI], ["185", "G", -LUI], ["420", "S", TOI], ["490", "G", TOI], ["690", "G", -0.4667], ["800", "G", 0]].map(([t, e, v]) => `${t}${e} ${+f(v).toFixed(4)}`).join();
const dT = (v) => 1 - (3.3333 + v) / (XT - 6.3333), dP = (v) => 1 - (4.6667 - v) / (17.6667 - XP);
const thanh = (n) => n("yen", "M6.3333 10.3333H9.6667") + n("yen", "M13 10.3333H17.6667") + n("trai", `M6.3333 10.3333H${XT}`, AN) + n("phai", `M17.6667 10.3333H${XP}`, AN) + n("num", "M9.6667 7.6667V13");
const kenh = (p, d, them = "") => `<path data-part="${p}" fill="none" stroke="#000" stroke-width="2" stroke-linecap="round" d="${d}" ${them}/>`;
const mau = (c) => (p, d, them) => net(p, d, c, them), HIEN = "0L 0, 2L 0, 3L 1, 857L 1, 858L 0";
export default {
  y: "Núm trượt ghì lùi một chút rồi lướt dọc thanh, hai đoạn thanh dài ngắn theo núm, núm phanh gấp làm màn hình gật trên chân, rồi cả hai trở về nấc cũ",
  spec: spec(860, {
    man: { o: "12 17", r: "400L 0, 510O 4.5, 550G 4.5, 700G -.8, 810G 0" },
    num: { o: "9.6667 10.3333", up: "man", tx: theo((v) => v) },
    yen: { o: "12 10.3333", up: "man", op: "0L 1, 2L 1, 3L 0, 857L 0, 858L 1" },
    trai: { o: "12 10.3333", up: "man", op: HIEN, d: `0L ${dT(0).toFixed(4)}, ` + theo(dT) },
    phai: { o: "12 10.3333", up: "man", op: HIEN, d: `0L ${dP(0).toFixed(4)}, ` + theo(dP) },
  }, { tron: true }),
  ve: {
    outline: net("de", DE, 2) + net("de", CO, 2) + net("man", MAN) + thanh(mau(2)),
    "outline-duo": net("de", DE) + net("de", CO) + mang("man", MAN, 2, 'opacity=".3"') + net("man", MAN) + thanh(mau(1)),
    fill: mang("de", DET, 2) + khoet(thanh(kenh), mang("man", MANT)),
    "fill-duo": mang("man", MANT, 2, 'opacity=".4"') + mang("de", DED) + thanh(mau(1)),
  },
};
