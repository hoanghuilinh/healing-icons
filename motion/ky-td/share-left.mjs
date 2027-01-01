import { quangCan, veCan } from "../ky/share-left.mjs";
const DUR = 1200, B = quangCan(DUR, {
  cau: {
    x: "200S -.9, 250L -.9, 383.333S -2, 450L -2, 533.333S -2.6, 600S -1.9, 683.333S -2.9, 733.333L -2.9, 866.667S .6, 1033.333S 0", y: "200S 1.6, 250L 1.6, 383.333O 0",
    nga: "200S 30, 250L 30, 383.333S -8, 450L -8, 533.333S -18, 600S -9, 683.333S -21, 733.333L -21, 866.667S 10, 1033.333S 0",
    cuon: "200S -14, 250L -14, 316.667S -30, 400S 0, 450L 0, 533.333S 6, 600S 0, 683.333S 8, 733.333L 8, 866.667S -12, 1033.333S 0", ru: "200S -6, 250L -6, 316.667S -16, 416.667S 8, 450L 8, 533.333S 14, 600S 4, 683.333S 13, 733.333L 13, 866.667S -8, 1033.333S 0",
  },
  hop: { r: "200S 8.5, 266.667L 8.5, 400S -3, 450L -3, 541.667S -9, 608.333S -4, 691.667S -12, 741.667L -12, 883.333S 4, 1050S 0", tx: "450L 0, 541.667S -1, 608.333S -.8, 691.667S -2, 741.667L -2, 900S 0" },
}, 0.38, 0.12);
export default {
  y: "Ngả cần ra sau quăng vút sang trái, vừa buông xong thì cá cắn câu: ngọn cần bị giật trĩu xuống hai cái, cú sau mạnh hơn lôi cả hộp trượt theo chúi hẳn về trái, rồi giật cần ngược lên, hộp ngồi lại",
  spec: B.spec, ve: veCan(B.nac),
};
