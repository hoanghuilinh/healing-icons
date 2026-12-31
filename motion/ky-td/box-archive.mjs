import { spec } from "./_td.mjs";
import goc from "../ky/box-archive.mjs";
export default {
  y: "Thùng nén xuống rồi bật căng, tung nắp bay hẳn lên chao nghiêng, nắp rơi chạm góc trái trước rồi sập nốt bên phải, thùng bẹp phình ra, nhãn nẩy theo",
  spec: spec(1040, {
    than: { o: "12 21.3333", sy: "175O .82, 215L .82, 330O 1.07, 470G 1, 560L 1, 610O .95, 655F .94, 720O .8, 860G 1.04, 970G 1", sx: "175O 1.06, 215L 1.06, 330O .97, 470G 1, 655L 1, 720O 1.07, 860G .99, 970G 1", r: "560L 0, 620O -2.5, 660F 0" },
    nap: { o: "3.6667 8.3333", up: "than", ty: "215L 0, 400O -4.5, 440G -4.4, 565F 0", tx: "215L 0, 400O .5, 565F 0", r: "215L 0, 395O 10, 565S -13, 655F 0" },
    ho: { o: "3.6667 8.3333", up: "than", ty: "175O -1.5, 800L -1.5, 990G 0" }, // khe dưới nắp ở bản Fill: ở đây nắp bay hẳn ra nên không cần, cất lên trên
    nhan: { o: "12 12.3333", up: "than", ty: "175O .7, 215L .7, 350O -1.5, 430L -1.5, 560F .3, 655L .3, 725O 1.5, 870G -.4, 990G 0" },
  }, { tron: true }),
  ve: goc.ve,
};
