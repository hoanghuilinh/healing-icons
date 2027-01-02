import { baCheo, VE } from "../ky/square-bullet-list.mjs";
export default {
  y: "Chèo loạn rồi bứt tốc: ba mái mỗi mái chĩa một hướng làm thuyền tròng trành lắc ngang, rồi ba mái khớp nhịp cùng với lên, quạt chung một nhát dài, thuyền quay thẳng mũi phóng vọt lên, hết đà thì trôi về bến",
  spec: baCheo(1000, {
    o: "12 12", tre: 0, cheo: ["8S -12, 20S -11, 23L -11, 31S 12, 36L 12, 50S 0", "9S 0, 11L 0, 20S -11, 23L -11, 31S 12, 36L 12, 50S 0", "8S 12, 11L 12, 20S -11, 22L -11, 30S 12, 36L 12, 50S 0"], rut: ["8S -.33, 31L -.33, 50S 0", "9S 0, 31S -.33, 36L -.33, 50S 0", "8S -.33, 11L -.33, 20S -.2, 22L -.2, 30S -.33, 36L -.33, 50S 0"],
    tx: "4L 0, 14S 1.8, 24L 1.8, 37S -1, 52S 0", ty: "4L 0, 21S 2.8, 25L 2.8, 37S -5.6, 41L -5.6, 54S .3, 59S 0", r: "2L 0, 9S -9, 19S 13, 24L 13, 36S -5, 47S 2, 56S 0",
  }),
  ve: VE,
};
