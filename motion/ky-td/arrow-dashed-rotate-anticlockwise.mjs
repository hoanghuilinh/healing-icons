import goc, { dutTheo } from "../ky/arrow-dashed-rotate-anticlockwise.mjs";
export default {
  y: "Vòng lăn lùi sang phải lấy đà rồi mũi tên chạy trọn một vòng làm cả vòng lăn sang trái, nét đứt trước mũi rút lại, sau đuôi rải ra lần lượt như vệt bánh xe, rồi lăn về",
  spec: dutTheo(1000, -1, {
    mui: "150S -22, 165L -22, 680S 367, 860G 360", duoi: "165G 36, 640S 360", s: "160S .93, 400S 1.04, 620S 1.04, 830G 1", canh: "1L 0", het: 960,
    root: { tx: "160S 2.6, 190L 2.6, 590S -2.6, 650L -2.6, 860G .4, 970G 0" },
  }),
  ve: goc.ve,
};
