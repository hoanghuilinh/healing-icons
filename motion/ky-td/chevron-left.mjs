import { spec } from "./_td.mjs";
import goc, { HINH } from "../ky/chevron-left.mjs";
import { nhipGoc } from "../ky/chevron-down.mjs";
const DUR = 920;
export default {
  y: "Như đuôi cá: cả hai cánh vung cao lấy đà, cánh trên quất mạnh xuống trước, cánh dưới quất theo sau, ngọn mềm rê trễ, cú quất đẩy dấu phóng ra khỏi khung bên trái rồi trôi về",
  spec: spec(DUR, nhipGoc("g", HINH, {
    tien: "195S -4, 430G 8.8, 480L 8.8, 720G -.8, 870G 0",
    y: "195S 1.4, 430S -1.4, 670S .4, 850G 0",
    mb: "195S 17, 372S -17, 435L -17, 640G 7, 840G 0",
    ma: "225S -17, 438S 19, 480L 19, 685G -7, 860G 0",
    cb: "100S -9, 195S 0, 282S 24, 402S -6, 545S 7, 715G 0",
    ca: "115S 9, 225S 0, 335S -22, 469S 6, 595S -7, 755G 0",
  }, DUR), { tron: true }),
  ve: goc.ve,
};
