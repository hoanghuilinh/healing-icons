import { spec } from "./_td.mjs";
import goc, { HINH, tenDam, vachCong } from "../ky/arrow-bold-right-from-line.mjs";
const DUR = 940;
export default {
  y: "Mũi tên tựa lưng kéo căng vạch thành cây cung, cả hai ngẩng lên ngắm, dây bật phụt mũi tên lao ra khỏi khung, đuôi vẫy như tên vừa rời cung, dây rung rồi lặng",
  spec: spec(DUR, {
    ...tenDam(DUR, HINH, {
      mui: "250S -5.2, 295L -5.2, 395S 4, 435O 4.4, 480L 4.3, 740G 0", duoi: "250S -3.1, 300L -3.1, 400S 3.5, 440O 3.8, 480L 3.8, 740G 0", cup: "300L 0, 360O 1.3, 470G -.4, 640G 0",
      nghieng: "250S -8, 300L -8, 375O 0, 440S 6, 520S -4, 610S 2, 700S 0",
    }),
    ...vachCong(DUR, HINH, { di: "250S -2, 300L -2, 395S 1.9, 480L 2, 700G 0", vong: "250S -1.25, 300L -1.25, 395S .95, 465S -.6, 540S .5, 615S -.3, 690S .2, 780S 0", lac: "250S -8, 300L -8, 375O 0" }),
  }, { tron: true }),
  ve: goc.ve,
};
