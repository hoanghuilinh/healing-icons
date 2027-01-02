import { spec } from "./_td.mjs";
import goc, { tenXuong } from "../ky/percentage-arrow-down.mjs";
const DUR = 1050, TAM = "16 8", r = "180S 10, 235L 10, 620S -190, 800G -180", q = { o: TAM, deu: 180 };
const di = { tx: "180S 1.6, 235L 1.6, 430S 1.8, 640S .6, 820S 0", ty: "180S -2, 235L -2, 430S 2.6, 620S 1, 820S 0" };
export default {
  y: "Giá lộn nhào: mũi tên rụt cao rồi rơi thủng xuống dưới, quệt vào mé trái làm dấu phần trăm lăn nhào nửa vòng theo đà rơi, hai chấm văng vòng đổi chỗ cho nhau, lộn xong nhún một cái rồi yên",
  spec: spec(DUR, {
    ...tenXuong(DUR, "166.667S -4, 216.667L -4, 366.667F 4.4, 416.667O 5.3, 566.667L 5.3, 783.333S -.5, 933.333S 0", "166.667S -2.4, 233.333L -2.4, 400F 4.6, 466.667O 5.6, 566.667L 5.6, 783.333S -.5, 933.333S 0"),
    xeo: { ...q, r, ...di }, c1: { ...q, r: "190S 10, 250L 10, 650S -192, 830G -180", ...di }, c2: { ...q, r: "190S 10, 250L 10, 650S -192, 830G -180", ...di },
  }, { tron: true }),
  ve: goc.ve,
};
