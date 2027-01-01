import { spec } from "./_td.mjs";
import goc, { HINH, gapKhuc } from "../ky/arrow-trend-down.mjs";
const DUR = 1100;
export default {
  y: "Đỉnh giữa nhô cao như đầu dốc, mũi vểnh theo, rồi cả đoạn cuối gãy gập quanh đỉnh, mũi bổ nhào gần thẳng đứng cắm lút xuống dưới khung, rung bần bật, đuôi và khớp trái bị giật xuống theo sau, rồi đường bật ngược lên về chỗ",
  spec: spec(DUR, gapKhuc(DUR, HINH, {
    y0: "190S -2, 330L -2, 450F 2.4, 560L 2.4, 760S -.8, 980S 0",
    y1: "190S -2.6, 290L -2.6, 420F 2.8, 560L 2.8, 760S -.9, 980S 0",
    x2: "190S -.6, 360F .4, 560L .4, 760S 0", y2: "190S -4, 235L -4, 385F 3.4, 560L 3.4, 760S -1, 990S 0",
    x3: "190S .2, 215L .2, 360F -2.8, 560L -2.8, 760S .4, 980S 0", y3: "190S -6.4, 210L -6.4, 360F 9.3, 560L 9.3, 770S -1.6, 1000S 0",
    lac: "360L 0, 395O -9, 440S 7, 485S -5, 530S 3, 580S 0", cup: "215L 0, 350F 10, 400O 0",
  }), { tron: true }),
  ve: goc.ve,
};
