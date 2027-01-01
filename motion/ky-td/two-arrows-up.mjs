import goc, { CAC } from "../ky/two-arrows-up.mjs";
import { capTen } from "../ky/two-arrows-down.mjs";
export default {
  y: "Cha con đo chiều cao: con nhún xuống rồi rướn dài người, kiễng chân lên cho bằng cha, cha thấy thế vươn cao vọt ra ngoài khung, con nhảy với theo mà vẫn thấp hơn, rơi xuống khuỵu một cái, cha cũng thả người về",
  spec: capTen(1000, CAC, {
    n: { mui: "115S -2, 130L -2, 320G 6, 385S 4.9, 400L 4.9, 530O 8.6, 560L 8.6, 740S -1, 870S .2, 950S 0", duoi: "215L 0, 325S 2, 385S .6, 400L .6, 535O 5, 560L 5, 690F 0", cup: "115S -7, 240S 18, 600L 18, 745S -8, 890S 0" },
    d: { mui: "230L 0, 335S -1.1, 350L -1.1, 490G 5.2, 560O 5.9, 650L 5.9, 860S -.4, 950S 0", duoi: "370L 0, 520S 2.6, 655L 2.6, 810S 0", cup: "170L 0, 265S 18, 650L 18, 850S -4, 950S 0" },
  }),
  ve: goc.ve,
};
