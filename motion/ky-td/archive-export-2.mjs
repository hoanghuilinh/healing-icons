import { spec } from "./_td.mjs";
import goc, { phongCheo } from "../ky/archive-export-2.mjs";
const D = 1040;
export default {
  y: "Mũi tên lùi chéo thật sâu ép khay dồn vào góc, rồi phóng vút ra ngoài góc trên phải; khay bị giật lùi trượt đi, ngửa hẳn trên góc trái, chới với một nhịp rồi đổ sập xuống",
  spec: spec(D, {
    ...phongCheo(D, "185O -3.4, 230L -3.4, 360F 4.4, 460O 5.1, 600L 5, 790G -.5, 920G 0", "185O -1.2, 260L -1.2, 440G 4, 600L 4, 800G -.4, 925G 0"),
    khay: { o: "3.6667 21.3333", tx: "185O -1.6, 300L -1.6, 460G -2.4, 520L -2.4, 700G 0", ty: "185O 1.2, 300L 1.2, 460G .4, 690F 0", r: "300L 0, 465G -11.5, 495S -12.2, 530S -11.5, 690F 0, 770O -2.5, 870F 0", sy: "185O .88, 300L .88, 420O 1.04, 520G 1, 690L 1, 745O .89, 860G 1.02, 960G 1" },
    mieng: { o: "12 15", up: "khay", ty: "185O .8, 300L .8, 440O 1.2, 530L 1.2, 690F -.8, 760O .7, 900G 0" },
  }, { tron: true }),
  ve: goc.ve,
};
