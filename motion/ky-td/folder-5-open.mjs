import { spec } from "./_td.mjs";
import goc, { vay5 } from "../ky/folder-5-open.mjs";
const DUR = 1060;
export default {
  y: "Mặt trước vẫy như cánh tập bay: nhịp đầu hé nhẹ, bìa nhón lên; nhịp sau quạt thật mạnh, mặt trước mở toang, cả bìa bay khỏi mặt bàn ngửa mũi lên, rồi khép lại rơi xuống nhún một cái",
  spec: spec(DUR, {
    root: { o: "12 21.3333", ty: "90O .5, 215O -1, 320F 0, 385L 0, 560O -4.6, 610L -4.6, 760F 0", r: "215O -2, 385G 2, 560O -7, 610L -6.5, 760F 0", sy: "90O .95, 215O 1, 320L 1, 380O .87, 520O 1.05, 760F 1, 830O .86, 940G 1.03, 1030G 1", sx: "320L 1, 380O 1.03, 520O .98, 760F 1, 830O 1.04, 940G .99, 1030G 1" },
    ...vay5(DUR, { cao: "60G 10.6, 200F 14, 350G 10.75, 390L 10.75, 540F 16.8, 610L 16.8, 780G 10.7, 900G 11", day: "200G .3, 350G -.8, 390L -.8, 540F 1.6, 610L 1.6, 780G -.7, 900G 0", lung: {} }),
  }, { tron: true }),
  ve: goc.ve,
};
