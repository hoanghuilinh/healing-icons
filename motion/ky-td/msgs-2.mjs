import goc, { haiGiotLan } from "../ky/msgs-2.mjs";
import { spec } from "./_td.mjs";
const DUR = 940;
export default {
  y: "Hai giọt áp vào nhau lăn ngược chiều nhau như hai bánh răng, hai góc nhọn quật từ dưới vọt lên dựng thẳng như hai cái tai, cả hai nảy bổng một nhịp, rồi lăn trả về, vung quá xuống dưới và yên",
  spec: spec(DUR, haiGiotLan(DUR,
    { r: "125S -16, 350S 132, 410L 128, 630S -14, 780G 4, 900G 0", tx: "125S -.4, 350S -.5, 410L -.5, 630S 0", ty: "125S .4, 350S -2.6, 410L -2.6, 610F .4, 760G 0" },
    { r: "125S 16, 350S -132, 410L -128, 630S 14, 780G -4, 900G 0", tx: "125S .4, 350S .3, 410L .3, 630S 0", ty: "125S .4, 350S -3.1, 410L -3.1, 610F .4, 760G 0" }, 1.1, 3,
  ), { tron: true }),
  ve: goc.ve,
};
