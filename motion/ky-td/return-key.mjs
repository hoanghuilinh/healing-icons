import { goPhim, VE } from "../ky/return-key.mjs";
const DUR = 1050;
export default {
  y: "Phím Enter bị giã lún sâu, mũi tên bắn khỏi khúc ngoặt kéo tuột cả đuôi theo thành chiếc phi tiêu cắm sát vách trái, phím bật tung khỏi bàn ngả người trên không, rơi phịch xuống, đuôi mũi tên mới bung dài trở lại",
  spec: goPhim(DUR, {
    phim: { o: "12 21.3333", ty: "150S 2.4, 383.333L 2.4, 516.667O -4.4, 550L -4.4, 683.333F .9, 833.333S 0", r: "383.333L 0, 516.667O -9, 566.667L -9, 700S 2.5, 866.667S 0", sy: "150S .82, 383.333L .82, 483.333O 1.03, 600S 1, 683.333L 1, 716.667O .88, 866.667S 1", sx: "150S 1.03, 383.333L 1.03, 483.333O .98, 600S 1, 683.333L 1, 716.667O 1.05, 866.667S 1" },
    mui: "166.667S 3.4, 216.667L 3.4, 366.667F -1.2, 583.333L -1.2, 700S .9, 866.667S 0", duoi: "216.667L 0, 366.667S 5.1, 583.333L 5.1, 750S 0",
    rut: [216.667, 750], cup: "166.667S 13, 216.667L 13, 350S -12, 383.333L -12, 500O 7, 700S 0",
  }),
  ve: VE,
};
