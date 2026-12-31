import { spec, net, mang, khoet, den } from "./_dung.mjs";
import { KEP, nay, nen, bangTo, bangDuo } from "./clipboard-user.mjs";
const PHAI = "M19.6667 10.4404V6.3333C19.6667 4.86 18.4733 3.6667 17 3.6667H15.6667", TRAI = "M8.3333 3.6667H7C5.5267 3.6667 4.3333 4.86 4.3333 6.3333V19C4.3333 20.4733 5.5267 21.6667 7 21.6667H10.5588";
const L1 = "M8.3333 11.6667H13.8161", L1T = "M8.3333 11.6667H12.3333", L1D = "M8.3333 11.6667H12.4828", L2 = "M8.3333 15.6667H10.5588", L2T = "M8.3333 15.6667H11", L2D = "M8.3333 15.6667H9.2255";
const DIA = "M18.3333 13.3333a5.3333 5.3333 0 1 0 0 10.6667a5.3333 5.3333 0 1 0 0-10.6667", PHUT = "M18.3333 18.6667V16.3333", GIO = "M18.3333 18.6667L20.4921 19.5533";
const denNet = (part, d) => `<path data-part="${part}" fill="none" stroke="#000" stroke-width="2" stroke-linecap="round" d="${d}"/>`;
const HO = den("dau", "M18.3333 11.3333a7.3333 7.3333 0 1 0 0 14.6667a7.3333 7.3333 0 1 0 0-14.6667");
const dia = (c) => khoet(denNet("gio", GIO) + denNet("phut", PHUT), mang("dau", DIA, c), "g"), vien = net("bang", TRAI) + net("bang", PHAI);
// Dấu đồng hồ chạy y như calendar-clock. Đáy dấu chạm đúng 24: trình duyệt vẽ hình đang chạy nhoè thêm 0,1, nên giữ lùi vào 0,12 tới sát lúc hết.
export default {
  y: "Kim đồng hồ vặn ngược lấy đà rồi quét trọn một vòng, kim giờ nhích theo, đúng lúc điểm giờ thì kẹp nảy lên và tấm bảng giật ngả sang bên",
  spec: spec(960, {
    ...nay(565, -4, { ty: .7333, k: -.96 }),
    dau: { o: "18.3333 18.6667", s: "95O .9, 310G 1.06, 565L 1.06, 670O .94, 830G 1", tx: "95O 0, 310G -.2667, 565L -.2667, 670O .1333, 830G 0", ty: "95O -.16, 310G -.6, 565L -.6, 670O -.2, 830G -.16, 954L -.16, 959L 0" },
    phut: { o: "18.3333 18.6667", up: "dau", r: "95O -14, 585S 366, 770G 360" },
    gio: { o: "18.3333 18.6667", up: "dau", r: "95G -32, 585S 4, 770G 0" },
  }, { tron: true }),
  ve: {
    outline: vien + net("kep", KEP, 2) + net("bang", L1, 2) + net("bang", L2, 2) + dia(2),
    "outline-duo": nen(HO) + vien + net("kep", KEP) + net("bang", L1) + net("bang", L2) + dia(1),
    fill: bangTo(denNet("bang", L1T) + denNet("bang", L2T) + HO) + dia(2),
    "fill-duo": bangDuo(HO, net("bang", L1D) + net("bang", L2D)) + dia(1),
  },
};
