import { spec } from "./_td.mjs";
import goc, { HINH } from "../ky/arrow-symbol-up-left.mjs";
import { tenManh } from "../ky/arrow-down-to-line.mjs";
import { canhRieng } from "../ky/arrow-symbol-left.mjs";
const DUR = 1200;
export default {
  y: "Mũi tên như chim đậu trên cành: giương cánh phải xoay hẳn người sang phải, giương cánh trái xoay phắt sang trái tìm hướng, rồi quay về giữa xoè rộng cả hai cánh, đập mạnh một nhịp bay vút ra khỏi góc trên trái, xoè cánh lượn lùi về đậu lại",
  spec: spec(DUR, {
    ...canhRieng(tenManh(DUR, HINH, {
      mui: "116.667S -2, 283.333S -.6, 383.333S -1.8, 500S -.6, 616.667S -4, 633.333L -4, 750F 7.6, 800O 9, 833.333L 9, 1050S -.8, 1166.667S 0", duoi: "500L 0, 616.667S -1.5, 633.333L -1.5, 766.667F 7, 833.333O 9.6, 1050S -.8, 1166.667S 0", nghieng: "116.667S -3, 133.333L -3, 283.333S 14, 333.333L 14, 483.333S -14, 533.333L -14, 633.333S 0",
    }, HINH.dai), "100S 16, 300L 16, 433.333S -24, 616.667L -24, 700S 20, 766.667L 20, 866.667S -8, 1000S -17, 1133.333S 0", "100S 16, 116.667L 16, 233.333S -24, 316.667L -24, 416.667S 16, 500L 16, 600S -24, 616.667L -24, 700S 20, 766.667L 20, 866.667S -8, 1000S -17, 1133.333S 0"),
  }, { tron: true }),
  ve: goc.ve,
};
