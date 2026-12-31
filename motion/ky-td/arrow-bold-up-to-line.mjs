import { spec } from "./_td.mjs";
import goc, { HINH } from "../ky/arrow-bold-up-to-line.mjs";
import { tenDam, vachCong } from "../ky/arrow-bold-right-from-line.mjs";
const DUR = 1000;
export default {
  y: "Vạch nặng như đòn tạ đè mũi tên lún bẹp xuống, mũi tên gồng mình đội vạch vọt lên khỏi khung, vạch chao lệch bên này bên kia, mũi tên nghiêng người giữ thăng bằng, rồi sức nặng ghì cả hai về chỗ",
  spec: spec(DUR, {
    ...tenDam(DUR, HINH, {
      mui: "200S -3.6, 260L -3.7, 450S 5.4, 610L 5.2, 790S -1.2, 940S 0", duoi: "200S -1.4, 260L -1.4, 450S 1.6, 610L 1.5, 790S -.6, 940S 0",
      bep: "200S 1.4, 260L 1.5, 420S 0, 610L 0, 790S .5, 940S 0", xoe: "200S 1.2, 260L 1.3, 430S -.5, 610L -.5, 790S .5, 940S 0", cup: "200S -.6, 260L -.6, 350S 1, 490S 0",
      nghieng: "300L 0, 430S 6, 560S -6, 690S 0",
    }),
    ...vachCong(DUR, HINH, { di: "200S -7, 260L -7.2, 450S 2.4, 510S 4, 610L 3.8, 790S -2.6, 940S 0", vong: "200S 1.5, 260L 2, 360S 2.6, 450S 1.9, 510S .2, 610L .5, 790S 1.1, 940S 0", lac: "300L 0, 430S -8, 560S 8, 690S 0" }),
  }, { tron: true }),
  ve: goc.ve,
};
