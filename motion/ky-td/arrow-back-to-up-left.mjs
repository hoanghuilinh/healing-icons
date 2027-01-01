import goc, { HUONG } from "../ky/arrow-back-to-up-left.mjs";
import { khungTen } from "../ky/arrow-back-to-bottom-left.mjs";
export default {
  y: "Đuôi dây thụp sâu xuống nấp dưới góc khung, mũi tên ló ra ngó, đuôi vọt lên chọc trúng cằm, hất cả khung nảy bổng, mũi bật ngửa chạy lùi tít dọc cạnh trên, hai cánh xoè, rồi lao vọt lại qua góc trên trái và về chỗ",
  spec: khungTen(1000, HUONG, {
    dau: "185S 1.6, 332L 1.85, 455O -7, 505L -7, 690S 2.6, 760L 2.5, 930S 0", duoi: "180S 4.6, 218L 4.6, 322F -3.35, 380L -3.35, 585S 2.5, 790S -.5, 930S 0",
    khung: "185S 1, 332L 1, 440O -1.6, 505L -1.6, 690S 1, 760L 1, 930S 0", canh: "185S 6, 260L 6, 326S 0, 410O -16, 505L -14, 670S 9, 860S 0",
    root: { o: "20 19", ty: "185S 1.2, 215L 1.2, 322F -.3, 425O -2.4, 495L -2.4, 670S .7, 860S 0", r: "215L 0, 326L 0, 435O 9, 500L 9, 680S -3, 860S 0" },
  }),
  ve: goc.ve,
};
