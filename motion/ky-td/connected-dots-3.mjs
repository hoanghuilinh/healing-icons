import { spec } from "./_td.mjs";
import goc, { thuc } from "../ky/connected-dots-3.mjs";
const DUR = 1000, XOAY = { o: "8 12", r: "145S 6, 165L 6, 290S -9, 340L -9, 540S 11, 610L 11, 790G -2, 930G 0" };
export default {
  y: "Chấm nguồn lùi hẳn ra sau, cả cụm ngửa lên thúc cho chấm trên bật ra, rồi xoay chúi xuống dồn sức thúc cú thứ hai mạnh gấp rưỡi, chấm dưới văng xa tới khi dây căng hết cỡ, dây kéo cả cụm bật về thế ngang",
  spec: spec(DUR, { root: XOAY, ...thuc(DUR, {
    nguon: [[145, "S", -3.1, 0], [165, "L", -3.1, 0], [275, "F", 2.4, 0], [305, "L", 2.4, 0], [425, "S", 0, -2.8], [525, "F", 0, 3.8], [560, "L", 0, 3.8], [770, "G", -0.4, -0.4], [900, "G", 0, 0]],
    tren: "145S -.7, 165L -.7, 269L -.7, 390O 4.4, 430L 4.4, 660G -.6, 810G 0", keoD: "165L 0, 290S -1, 425S 0",
    duoi: "165L 0, 275S -.6, 512L -.6, 635O 5.9, 680L 5.9, 860G -.5, 970G 0", keoT: "430L 0, 560S 1, 700S 0",
  }).bp }, { tron: true }),
  ve: goc.ve,
};
