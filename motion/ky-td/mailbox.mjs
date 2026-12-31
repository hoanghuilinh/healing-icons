import { spec } from "./_td.mjs";
import goc, { gatCo } from "../ky/mailbox.mjs";
const DUR = 1060;
export default {
  y: "Cờ gạt sập xuống ngang hông thùng, khe thư há to nuốt lá thư, rồi cờ bật phắt dựng lên văng quá đà trước, thùng bị giật theo sau một nhịp, lắc mạnh qua lại trên đầu cột rồi yên",
  spec: spec(DUR, gatCo(DUR, {
    co: { r: "260S 94, 335L 94, 530S -12, 565L -12, 690G 6, 830G -2, 940G 0", ty: "90L 0, 245S 1, 350L 1, 470O 0", tx: "90L 0, 245S -.45, 350L -.45, 470O 0" },
    hop: { r: "60L 0, 250S -4, 290G -4, 490L -3.5, 640O 9.5, 665L 9.5, 790G -5.5, 915G 2, 1020G 0" },
    khe: "210L 0, 310O 1.2, 370L 1.2, 455G 0, 535O .9, 670G 0",
  }), { tron: true }),
  ve: goc.ve,
};
