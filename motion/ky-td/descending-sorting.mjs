import goc, { xepDong } from "../ky/descending-sorting.mjs";
import { spec } from "./_td.mjs";
const DUR = 1000;
export default {
  y: "Mũi tên bị cuốn lên tận trên đầu danh sách, gạt các dòng thụt vào từ dưới lên, rồi buông tay rơi tuột xuống, mũi qua khỏi dòng nào thì dòng ấy bắn dài ra, từ dài tới ngắn, mũi cắm sâu xuống dưới, kéo giãn thân rồi nhún về",
  spec: spec(DUR, xepDong(DUR, {
    mui: "250S -15.5, 285L -15.5, 450F 3.2, 500O 3.7, 555L 3.7, 750G -.7, 900G 0", duoi: "250S -10.7, 285L -10.7, 465F 2.4, 530O 3.4, 570L 3.4, 770G -.9, 920G 0",
    d1: "20L 0, 190S -8, 435L -8, 570O 4, 602L 4, 800G -.7, 940G 0", d2: "25L 0, 185S -4.6, 435L -4.6, 575O 1.95, 612L 1.95, 800G -.6, 960G 0", d3: "150S -4.6, 450L -4.6, 590O 1.7, 625L 1.7, 815G -.4, 970G 0",
  }), { tron: true }),
  ve: goc.ve,
};
