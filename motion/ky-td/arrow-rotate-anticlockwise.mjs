import goc, { cungMui } from "../ky/arrow-rotate-anticlockwise.mjs";
// Cả vòng dời về phía mũi đang lao tới, giật ngược lúc đớp hụt.
export default {
  y: "Con rắn đuổi cắn đuôi mình: cuộn ngắn lại lấy đà, mũi phóng vươn dài đớp sát đuôi, đuôi giật mình rút chạy thật nhanh, mũi khựng rồi đuổi đớp thêm phát nữa, vòng phồng ra, đuôi lại thoát, rồi cả hai về chỗ",
  spec: cungMui(1150, -1, {
    mui: "116.667S -18, 266.667S 90, 300S 86, 400S 126, 566.667S 253, 600S 249, 800S 369, 950G 359, 1040S 360", dai: "116.667S -70, 266.667S 38, 283.333L 38, 433.333S -80, 566.667S 38, 583.333L 38, 716.667S -80, 820S 10, 950S -3, 1040S 0",
    s: "116.667S .94, 250S 1.1, 400S .98, 550S 1.14, 700S 1.02, 800S 1.06, 950S .98, 1040S 1", het: 1060,
    root: { tx: "116.667S -.6, 250S 1.2, 400S 0, 550S -1.1, 720S .3, 900S 0", ty: "250S .5, 400S 0, 550S -.9, 720S .2, 900S 0" },
  }),
  ve: goc.ve,
};
