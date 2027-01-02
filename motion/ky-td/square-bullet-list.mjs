import { baCheo, VE } from "../ky/square-bullet-list.mjs";
export default {
  y: "Chèo loạn rồi bứt tốc: ba mái mỗi mái chĩa một hướng làm thuyền tròng trành lắc ngang, rồi ba mái khớp nhịp cùng với lên, quạt chung một nhát dài, thuyền quay thẳng mũi phóng vọt lên, hết đà thì trôi về bến",
  spec: baCheo(1000, {
    o: "12 12", tre: 0, cheo: ["8S -12, 20S -13, 23L -13, 31S 12, 36L 12, 50S 0", "9S 0, 11L 0, 20S -13, 23L -13, 31S 12, 36L 12, 50S 0", "8S 12, 11L 12, 20S -12, 22L -12, 30S 12, 36L 12, 50S 0"], rut: ["8S -.5, 23L -.3, 31S -.5, 50S 0", "9S 0, 31S -.45, 36L -.45, 50S 0", "8S -.45, 11L -.45, 20S 0, 22L 0, 30S -.45, 36L -.45, 50S 0"],
    tx: "4L 0, 14S 1.8, 24L 1.8, 37S -1, 52S 0", ty: "4L 0, 21S 2.8, 25L 2.8, 37S -5.6, 41L -5.6, 54S .3, 59S 0", r: "2L 0, 9S -9, 19S 13, 24L 13, 36S -5, 47S 2, 56S 0",
  }),
  ve: VE,
};
