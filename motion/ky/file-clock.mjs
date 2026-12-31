import { spec, net, mang, khoet, den } from "./_dung.mjs";
import { gap, netGoc, nenDuo, trangTo, trangDuo, netDen } from "./file.mjs";
const VIEN = "M20.3333 10.5013V8.8853C20.3333 8.532 20.1933 8.192 19.9427 7.9427L14.724 2.724C14.4733 2.4733 14.1347 2.3333 13.7813 2.3333H6.3333C4.86 2.3333 3.6667 3.528 3.6667 5V19C3.6667 20.472 4.86 21.6667 6.3333 21.6667H10.892", L1 = "M7.6667 9H10.3333", L2 = "M7.6667 13H12.5627", L2T = "M7.6667 13H11.6667";
const DIA = "M18.6667 13.3333a5.3333 5.3333 0 1 0 0 10.6667a5.3333 5.3333 0 1 0 0-10.6667", HO = den("dau", "M18.6667 11.3333a7.3333 7.3333 0 1 0 0 14.6667a7.3333 7.3333 0 1 0 0-14.6667");
const dia = (c) => khoet(netDen("gio", "M18.6667 18.6667L20.8255 19.5533") + netDen("phut", "M18.6667 18.6667V16.3333"), mang("dau", DIA, c), "k");
const DUR = 960, T = 565, lui = (gi) => `95O -.16, 310G -.5333, ${T}L -.5333, ${gi}, 810G -.16, 958.6L -.16, 959.3L 0`;
// Đồng hồ chạy y như calendar-clock và clipboard-clock. Dấu sát mép 24 nên lúc động giữ lùi vào 0,12.
export default {
  y: "Kim đồng hồ vặn ngược lấy đà rồi quét trọn một vòng, kim giờ nhích theo, đúng lúc điểm giờ thì mặt đồng hồ giật, trang giấy ngả ra và góc giấy gập hé lên",
  spec: spec(DUR, {
    than: { o: "12 22.6667", r: `${T}L 0, 655O -5, 775G .9, 885G 0`, tx: `${T}L 0, 655O -.4, 775G 0` },
    ...gap(DUR, `${T + 5}L 1, 670O .44, 785G 1.07, 890G 1`),
    dau: { o: "18.6667 18.6667", s: `95O .9, 310G 1.06, ${T}L 1.06, 660O .93, 810G 1`, tx: lui("660O -.16"), ty: lui("660O -.16") },
    phut: { o: "18.6667 18.6667", up: "dau", r: "95O -16, 585S 367, 760G 360" },
    gio: { o: "18.6667 18.6667", up: "dau", r: "95G -32, 585S 4, 760G 0" },
  }, { tron: true }),
  ve: {
    outline: netGoc(1) + net("than", VIEN) + net("than", L1) + net("than", L2) + dia(2),
    "outline-duo": nenDuo(HO + den("than", "M18.6667 11.4667a7.2 7.2 0 1 0 0 14.4a7.2 7.2 0 1 0 0-14.4") + den("than", "M12 21.8667L11.6267 20.6667H24V24H12z")) + netGoc(1) + net("than", VIEN) + net("than", L1) + net("than", L2) + dia(1),
    fill: trangTo(HO + netDen("than", L1) + netDen("than", L2T)) + dia(2),
    "fill-duo": trangDuo(HO) + net("than", L1) + net("than", L2T) + dia(1),
  },
};
