import { spec } from "./_td.mjs";
import goc, { boKep } from "../ky/clipboard-content.mjs";
export default {
  y: "Kẹp bật tung lên cao, bảng nhổm theo, rồi kẹp bập xuống hai nhát như dập ghim, bảng bẹp dí theo từng nhát rồi nảy bổng giữa hai nhát, mỗi nhát bắn ra một dòng chữ chạy vụt sang phải",
  spec: spec(1000, {
    bang: { o: "12 22.6667", ty: "140O -.8, 175L -.8, 225F 0, 290L 0, 385O -1.4, 415L -1.4, 485F 0, 560L 0, 680O -1, 810F 0", sy: "140O 1.04, 175L 1.04, 225F 1, 280O .84, 385G 1.04, 415L 1.04, 485F 1, 545O .8, 690G 1.05, 830G 1", sx: "225L 1, 280O 1.05, 385G .98, 485L 1, 545O 1.07, 690G .99, 830G 1" },
    ...boKep({ ty: "140O -2.3, 170L -2.3, 235F .8, 290L .8, 400G -1.35, 430L -1.35, 495F 1, 555L 1, 700G -.8, 830G 0", r: "140O -9, 170L -9, 235F 0, 290L 0, 400G 9, 430L 9, 495F 0", mo: [[0, 90, 190, 234], [300, 370, 450, 494], [600, 670, 750, 830]] }),
    d1: { o: "8.3333 11.6667", up: "bang", d: "150O .88, 235L .88, 385O 0", sx: "235L 1, 385O 1.17, 440L 1.17, 570G 1" },
    d2: { o: "8.3333 15.6667", up: "bang", d: "150O .88, 495L .88, 645O 0", sx: "495L 1, 645O 1.17, 700L 1.17, 840G 1" },
  }, { tron: true }),
  ve: goc.ve,
};
