import { spec } from "./_td.mjs";
import goc, { cuThu } from "../ky/envelope-feather.mjs";
const DUR = 1000;
export default {
  y: "Lông vũ ngả hẳn ra ngoài rồi quẹt dài dọc mép dưới lá thư sang trái, quẹt ngược lại một cái nữa như cù, thư nhột co rúm vọt lên, vặn vẹo hai cái, nắp thư há ra khép vào như cười, rồi lông thu về",
  spec: spec(DUR, cuThu(DUR, {
    long: { o: "14.3333 23", tx: "120S 1.6, 330S -5.6, 480S -1.2, 625S -5.2, 870G 0", ty: "120S 1.2, 330S .9, 625S .9, 870G 0", r: "120S 8, 225S 14, 330S -4, 405S -20, 480S -10, 550S 9, 635S -3, 750S -11, 890G 0" },
    than: { o: "10 3.3333", ty: "160L 0, 330S -1.7, 480S -.6, 625S -1.5, 810G .3, 920G 0", sy: "160L 1, 330S .82, 480S .93, 625S .84, 810G 1.03, 920G 1", sx: "160L 1, 330S .96, 625S .96, 810G 1", r: "160L 0, 330S 7, 480S -7, 625S 5.5, 790G -1.4, 910G 0" },
    nap: "180L 0, 345S -1.9, 495S -.1, 640S -1.9, 810G .25, 920G 0",
    hep: [8, 9],
  }), { tron: true }),
  ve: goc.ve,
};
