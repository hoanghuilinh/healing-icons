import { spec } from "./_td.mjs";
import goc from "../ky/users.mjs";
export default {
  y: "Hai người khoác vai nhau đung đưa theo nhạc: cùng chao hẳn sang trái ra ngoài khung, rồi chao rộng sang phải, người dẫn nhịp đi trước kéo người kia theo, lắc nhỏ dần rồi đứng yên",
  spec: spec(1100, {
    truoc: { o: "7.6667 21.8667", r: "130O 3, 150L 3, 355S -15, 405L -15, 695S 14, 735L 14, 920S -3, 1060S 0", tx: "130O 1, 150L 1, 355S -3.4, 405L -3.4, 695S 2.5, 735L 2.5, 920S -.7, 1060S 0" },
    vai1: { o: "7.6667 21.8667", up: "truoc" },
    dau1: { o: "7.6667 8.3333", up: "truoc", tx: "190L 0, 300S .7, 420S -.8, 560S -.5, 760S .3, 960S -.2, 1080S 0" },
    sau: { o: "16 21.8667", r: "115O 3, 190L 3, 380S -14, 405L -14, 680S 14, 735L 14, 935S -3, 1070S 0", tx: "115O 1, 190L 1, 380S -2.5, 405L -2.5, 680S 3.1, 735L 3.1, 935S -.7, 1070S 0" },
    vai2: { o: "16 17.6", up: "sau" },
    dau2: { o: "16 5", up: "sau", tx: "210L 0, 330S .7, 450S -.8, 560S -.5, 740S .8, 960S -.2, 1080S 0" },
  }),
  ve: goc.ve,
};
