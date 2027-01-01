import goc, { H } from "../ky/circle-open-arrow-up.mjs";
import { vongTen } from "../ky/circle-open-arrow-down-left.mjs";
import { spec } from "./_td.mjs";
const DUR = 1000;
export default {
  y: "Mũi tên thụp sâu làm vòng lún bẹt như bong bóng nước, rồi đội thẳng vào nóc phóng lên, vòng bị kéo dài thành giọt cao, cả hai bật khỏi chỗ, rơi xuống bẹp ra, nóc đẩy tên về và vòng nhún tròn lại",
  spec: spec(DUR, vongTen(DUR, H, {
    mui: "200S -4.2, 240L -4.2, 345F 3.1, 425O 5.3, 475L 5.3, 640S -2, 810G .4, 920G 0", duoi: "0L 0, 1000L 0",
    di: "200S -1.4, 240L -1.4, 345F .2, 440O 2.6, 480L 2.6, 620F -1.3, 760G .25, 900G 0", doc: "200S .86, 240L .86, 340F 1, 425O 1.2, 480L 1.19, 560F 1.04, 645O .87, 780G 1.05, 910G 1", be: "200S 1.11, 240L 1.11, 340F .98, 425O .86, 480L .87, 560F .97, 645O 1.1, 780G .97, 910G 1",
    g2: "200S 17, 250L 17, 425O 42, 480L 42, 645S 17, 810G 24.44", cup: "240L 0, 325F 8, 425O -10, 475L -10, 640S 6, 810G 0",
  }), { tron: true }),
  ve: goc.ve,
};
