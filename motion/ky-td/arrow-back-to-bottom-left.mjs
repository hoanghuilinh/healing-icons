import goc, { khungTen, HUONG } from "../ky/arrow-back-to-bottom-left.mjs";
export default {
  y: "Mũi tên lùi sâu đẩy sợi dây trượt quanh khung cho đuôi thò dài ra, rồi lao vọt qua góc dưới trái ra ngoài, giật cả khung trượt theo, đuôi dây vút ngược qua góc tới giữa cạnh trên, rồi tất cả chạy trở về chỗ",
  spec: khungTen(960, HUONG, {
    dau: "165S -3.6, 190L -3.6, 385O 7.5, 490L 7.4, 705S -.9, 880S 0", duoi: "155S -2.4, 172L -2.4, 430S 15.5, 515L 15.4, 745S -1.6, 910S 0",
    khung: "165S -.9, 195L -.9, 395O 2.6, 490L 2.5, 705S -.5, 880S 0", canh: "165S -8, 190L -8, 285O 12, 400O -7, 540S 0",
  }),
  ve: goc.ve,
};
