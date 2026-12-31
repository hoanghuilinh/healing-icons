import { spec } from "./_td.mjs";
import goc, { giotRoi, haiGiot } from "../ky/message-quote.mjs";
const DUR = 1000;
export default {
  y: "Bong bóng vươn cao hẳn lên, hai dấu ngoặc treo trên đỉnh như hai giọt mực, rồi rơi thật xa xuống lần lượt, mỗi giọt chạm đáy ấn bong bóng lún thêm một nhịp và chao về bên đó, sau cùng bong bóng bật dậy",
  spec: spec(DUR, haiGiot(DUR, {
    n1: giotRoi(165, { cao: 3.3, sau: 1.35, roi: 125, len: 5, dau: 35 }), n2: giotRoi(340, { cao: 3.3, sau: 1.35, roi: 125, dau: 60 }),
    than: { r: "275L 0, 360O -5, 455L -5, 555O 6.5, 600L 6.5, 780G -2.5, 940G 0" },
    f: { T: "120S -3.4, 275L -3.4, 360O -2.3, 450L -2.3, 555O 2.4, 600L 2.4, 780G -1.6, 940G 0", B: "275L 0, 360O 1, 455L 1, 555O 2, 600L 2, 780G -1, 940G 0", L: "120S .8, 275L .8, 360O .4, 455L .4, 555O -1.2, 600L -1.2, 780G .5, 940G 0", P: "120S -.8, 275L -.8, 360O -.4, 455L -.4, 555O 1.2, 600L 1.2, 780G -.5, 940G 0" },
  }), { tron: true }),
  ve: goc.ve,
};
