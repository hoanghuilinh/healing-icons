import { spec } from "./_td.mjs";
import goc from "../ky/note-2.mjs";
export default {
  y: "Nét ký rút về đầu bút, rồi được ký ra một mạch, tờ giấy trượt và xoay theo tay, đuôi chữ vung lên hất cả tờ giấy đi rồi trượt về",
  spec: spec(1000, {
    giay: { o: "12 12", r: "150O 8, 290S -5, 410S 4, 580O -16, 620L -15.5, 800G 3, 950G 0", tx: "150O 1, 290S -1, 410S .8, 580O 2.2, 620L 2.1, 800G -.4, 950G 0", ty: "150O 1.4, 290S -1, 410S 1, 580O -2, 620L -1.9, 800G .3, 950G 0" },
    ky: { o: "5.8293 14.7467", up: "giay", d: "15L 0, 150G .72, 180L .72, 565S 0", r: "150G 4, 440S 3, 600O -8, 640L -8, 810G 1.5, 950G 0", sx: "440L 1, 600O 1.05, 810G .99, 950G 1" },
  }, { tron: true }),
  ve: goc.ve,
};
