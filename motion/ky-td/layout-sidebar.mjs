import { bopHoi } from "../ky/layout-sidebar.mjs";
export default {
  y: "Quả bóp hơi: khoang trái phồng nhẹ rồi bị bóp thắt eo, hơi dồn sang làm vách phải của trang chính căng phồng như cánh buồm, buông tay thì vách ấy lõm sâu đẩy hơi về, khoang trái phình tròn bụng ra cả hai bên rồi xẹp phẳng",
  ...bopHoi(1000, {
    phong: [2.8, 3.6],
    khoang: "130S .15, 310G -1, 395L -1, 580G 1, 635L 1, 820S -.15, 930S 0",
    trang: "140S 0, 335G 4, 375L 4, 560G -2.5, 630L -2.5, 825S .5, 940S 0",
    ca: { tx: "140S 0, 335G .4, 375L .4, 575G -1.7, 635L -1.7, 840S 0" },
  }),
};
