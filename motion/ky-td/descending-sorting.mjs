import goc, { xepDong } from "../ky/descending-sorting.mjs";
import { spec } from "./_td.mjs";
const DUR = 1000;
export default {
  y: "Mũi tên bị cuốn lên tận trên đầu danh sách, gạt ba dòng thụt vào, rồi buông tay rơi tuột xuống hết cỡ, đuôi vừa qua thì dòng trên cùng bắn dài ra, tới dòng giữa, tới dòng cuối, mũi cắm sâu kéo giãn thân rồi nhún về",
  spec: spec(DUR, xepDong(DUR, {
    mui: "230S -15.5, 250L -15.5, 422F 3.2, 480O 3.7, 540L 3.7, 740G -.7, 890G 0", duoi: "230S -10.7, 246L -10.7, 418F 2.4, 500O 3.4, 555L 3.4, 760G -.9, 910G 0",
    d1: "20L 0, 190S -8, 394L -8, 535O 4, 570L 4, 780G -.7, 925G 0", d2: "25L 0, 185S -4.6, 418L -4.6, 560O 1.95, 600L 1.95, 790G -.6, 945G 0", d3: "150S -4.6, 450L -4.6, 590O 1.7, 625L 1.7, 815G -.4, 970G 0",
  }), { tron: true }),
  ve: goc.ve,
};
