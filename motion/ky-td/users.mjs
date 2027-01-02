import { spec } from "./_td.mjs";
import goc from "../ky/users.mjs";
export default {
  y: "Hai người khoác vai nhau đung đưa theo nhạc: cùng chao hẳn sang trái ra ngoài khung, rồi chao rộng sang phải, người dẫn nhịp đi trước kéo người kia theo, lắc nhỏ dần rồi đứng yên",
  spec: spec(1100, {
    truoc: { o: "7.6667 21.8667", r: "130O 3, 150L 3, 350S -12, 415L -12, 700S 11, 735L 11, 920S -3, 1060S 0", tx: "130O 1, 150L 1, 350S -3.8, 415L -3.8, 700S 2.7, 735L 2.7, 920S -.7, 1060S 0" },
    vai1: { o: "7.6667 21.8667", up: "truoc" },
    dau1: { o: "7.6667 8.3333", up: "truoc", tx: "190L 0, 300S .7, 420S -.8, 560S -.5, 760S .3, 960S -.2, 1080S 0" },
    sau: { o: "16 21.8667", r: "115O 3, 190L 3, 390S -11, 400L -11, 665S 12, 735L 12, 935S -3, 1070S 0", tx: "115O 1, 190L 1, 390S -3.4, 400L -3.4, 665S 3.4, 735L 3.4, 935S -.7, 1070S 0" },
    vai2: { o: "16 17.6", up: "sau" },
    dau2: { o: "16 5", up: "sau", tx: "210L 0, 330S .7, 450S -.8, 560S -.5, 740S .8, 960S -.2, 1080S 0" },
  }),
  ve: goc.ve,
};
