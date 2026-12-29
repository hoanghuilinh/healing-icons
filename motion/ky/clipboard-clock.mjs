import { spec, net, mang, khoet, den } from "./_dung.mjs";
import { KEP, nay, nen, bangTo, bangDuo } from "./clipboard-user.mjs";
const PHAI = "M14.75 7.8303V4.75C14.75 3.645 13.855 2.75 12.75 2.75H11.75", TRAI = "M6.25 2.75H5.25C4.145 2.75 3.25 3.645 3.25 4.75V14.25C3.25 15.355 4.145 16.25 5.25 16.25H7.9191";
const L1 = "M6.25 8.75H10.3621", L1T = "M6.25 8.75H9.25", L1D = "M6.25 8.75H9.3621", L2 = "M6.25 11.75H7.9191", L2T = "M6.25 11.75H8.25", L2D = "M6.25 11.75H6.9191";
const DIA = "M13.75 10a4 4 0 1 0 0 8a4 4 0 1 0 0-8", PHUT = "M13.75 14V12.25", GIO = "M13.75 14L15.3691 14.665";
const denNet = (part, d) => `<path data-part="${part}" fill="none" stroke="#000" stroke-width="1.5" stroke-linecap="round" d="${d}"/>`;
const HO = den("dau", "M13.75 8.5a5.5 5.5 0 1 0 0 11a5.5 5.5 0 1 0 0-11");
const dia = (c) => khoet(denNet("gio", GIO) + denNet("phut", PHUT), mang("dau", DIA, c), "g"), vien = net("bang", TRAI) + net("bang", PHAI);
// Dấu đồng hồ chạy y như calendar-clock. Đáy dấu chạm đúng 18: trình duyệt vẽ hình đang chạy nhoè thêm 0,1, nên giữ lùi vào 0,12 tới sát lúc hết.
export default {
  y: "Kim đồng hồ vặn ngược lấy đà rồi quét trọn một vòng, kim giờ nhích theo, đúng lúc điểm giờ thì kẹp nảy lên và tấm bảng giật ngả sang bên",
  spec: spec(960, {
    ...nay(565, -4, { ty: .55, k: -.72 }),
    dau: { o: "13.75 14", s: "95O .9, 310G 1.06, 565L 1.06, 670O .94, 830G 1", tx: "95O 0, 310G -.2, 565L -.2, 670O .1, 830G 0", ty: "95O -.12, 310G -.45, 565L -.45, 670O -.15, 830G -.12, 954L -.12, 959L 0" },
    phut: { o: "13.75 14", up: "dau", r: "95O -14, 585S 366, 770G 360" },
    gio: { o: "13.75 14", up: "dau", r: "95G -32, 585S 4, 770G 0" },
  }, { tron: true }),
  ve: {
    outline: vien + net("kep", KEP, 2) + net("bang", L1, 2) + net("bang", L2, 2) + dia(2),
    "outline-duo": nen(HO) + vien + net("kep", KEP) + net("bang", L1) + net("bang", L2) + dia(1),
    fill: bangTo(denNet("bang", L1T) + denNet("bang", L2T) + HO) + dia(2),
    "fill-duo": bangDuo(HO, net("bang", L1D) + net("bang", L2D)) + dia(1),
  },
};
