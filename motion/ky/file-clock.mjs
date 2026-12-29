import { spec, net, mang, khoet, den } from "./_dung.mjs";
import { gap, netGoc, nenDuo, trangTo, trangDuo, netDen } from "./file.mjs";
const VIEN = "M15.25 7.876V6.664C15.25 6.399 15.145 6.144 14.957 5.957L11.043 2.043C10.855 1.855 10.601 1.75 10.336 1.75H4.75C3.645 1.75 2.75 2.646 2.75 3.75V14.25C2.75 15.354 3.645 16.25 4.75 16.25H8.169", L1 = "M5.75 6.75H7.75", L2 = "M5.75 9.75H9.422", L2T = "M5.75 9.75H8.75";
const DIA = "M14 10a4 4 0 1 0 0 8a4 4 0 1 0 0-8", HO = den("dau", "M14 8.5a5.5 5.5 0 1 0 0 11a5.5 5.5 0 1 0 0-11");
const dia = (c) => khoet(netDen("gio", "M14 14L15.6191 14.665") + netDen("phut", "M14 14V12.25"), mang("dau", DIA, c), "k");
const DUR = 960, T = 565, lui = (gi) => `95O -.12, 310G -.4, ${T}L -.4, ${gi}, 810G -.12, 958.6L -.12, 959.3L 0`;
// Đồng hồ chạy y như calendar-clock và clipboard-clock. Dấu sát mép 18 nên lúc động giữ lùi vào 0,12.
export default {
  y: "Kim đồng hồ vặn ngược lấy đà rồi quét trọn một vòng, kim giờ nhích theo, đúng lúc điểm giờ thì mặt đồng hồ giật, trang giấy ngả ra và góc giấy gập hé lên",
  spec: spec(DUR, {
    than: { o: "9 17", r: `${T}L 0, 655O -5, 775G .9, 885G 0`, tx: `${T}L 0, 655O -.3, 775G 0` },
    ...gap(DUR, `${T + 5}L 1, 670O .44, 785G 1.07, 890G 1`),
    dau: { o: "14 14", s: `95O .9, 310G 1.06, ${T}L 1.06, 660O .93, 810G 1`, tx: lui("660O -.12"), ty: lui("660O -.12") },
    phut: { o: "14 14", up: "dau", r: "95O -16, 585S 367, 760G 360" },
    gio: { o: "14 14", up: "dau", r: "95G -32, 585S 4, 760G 0" },
  }, { tron: true }),
  ve: {
    outline: netGoc(1) + net("than", VIEN) + net("than", L1) + net("than", L2) + dia(2),
    "outline-duo": nenDuo(HO + den("than", "M14 8.6a5.4 5.4 0 1 0 0 10.8a5.4 5.4 0 1 0 0-10.8") + den("than", "M9 16.4L8.72 15.5H18V18H9z")) + netGoc(1) + net("than", VIEN) + net("than", L1) + net("than", L2) + dia(1),
    fill: trangTo(HO + netDen("than", L1) + netDen("than", L2T)) + dia(2),
    "fill-duo": trangDuo(HO) + net("than", L1) + net("than", L2T) + dia(1),
  },
};
