import { spec } from "./_td.mjs";
import goc, { vai } from "../ky/bookmark-check.mjs";
const DUR = 1000;
export default {
  y: "Nét tích rụt lại tì xuống làm dải vải chùng hẳn sang trái, rồi quất vọt lên hất cả dải tung sang phải bay ngang như lá cờ treo bị giật, đuôi chữ V đi trễ rồi văng theo, dải đưa ngược về, đung đưa nhỏ dần rồi rủ yên",
  spec: spec(DUR, {
    root: { o: "12 2.3333", r: "150O 2, 205L 2, 420O -6, 465L -6, 665G 3, 830G -.8, 950G 0" },
    ...vai(DUR, {
      dua: "150O 7, 205L 7, 420O -18, 465L -18, 665G 9, 830G -2.5, 960G 0",
      vay: "205L 0, 300G 13, 475G -13, 680G 9, 840G -4, 970G 0",
      rut: "150O -.6, 205L -.6, 420O .8, 465L .8, 665G -.3, 880G 0",
    }),
    tich: { o: "10.808 12.6667", up: "vai", d: "150S .5, 205L .5, 365S 0", s: "150O .9, 205L .9, 370O 1.06, 465L 1.06, 620G .95, 780G 1", ty: "150O 1.2, 205L 1.2, 370O .8, 465L .8, 640G .3, 800G 0", tx: "205L 0, 370O -.6, 465L -.6, 640G .2, 800G 0", r: "205L 0, 400O 5, 465L 5, 640G -3, 800G 0" },
  }, { tron: true }),
  ve: goc.ve,
};
