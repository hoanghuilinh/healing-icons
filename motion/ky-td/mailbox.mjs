import { spec } from "./_td.mjs";
import goc, { gatCo } from "../ky/mailbox.mjs";
const DUR = 1000;
export default {
  y: "Cờ gạt sập xuống ngang hông thùng, khe thư há to nuốt lá thư, rồi cờ bật phắt dựng lên văng quá đà báo có thư, giật cả thùng lắc mạnh trên đầu cột rồi yên",
  spec: spec(DUR, gatCo(DUR, {
    co: { r: "260S 98, 335L 98, 530S -11, 580L -11, 710G 7, 860G 0" },
    hop: { r: "60L 0, 250S -4, 290G -4, 440L -3.5, 570O 9, 600L 9, 735G -4.5, 880G 0" },
    khe: "210L 0, 310O 1.2, 370L 1.2, 455G 0, 535O .9, 670G 0",
  }), { tron: true }),
  ve: goc.ve,
};
