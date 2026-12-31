import { spec } from "./_td.mjs";
import goc, { KHOP } from "../ky/user-feather.mjs";
export default {
  y: "Lông vũ rạp hẳn xuống lấy đà rồi vút cao lên, ngọn mềm uốn trễ theo, quẹt vào sát tai thì cong lại, người nhột mới né ra, lông lùi rồi với theo quẹt cái nữa, người co rúm ngả hẳn sang bên, lông hạ về thì người thẳng lại",
  spec: spec(980, {
    long: { o: "14.3333 23", r: "130O 13, 330S -64, 440G -38, 565S -72, 625L -72, 800G 3, 910G 0", tx: "130O .2, 330S 8, 440G 7.2, 565S 7, 625L 7, 800G -.3, 910G 0", ty: "130O .6, 330S -7.2, 440G -5.8, 565S -7.2, 625L -7.2, 800G .2, 910G 0" },
    ngon: { o: KHOP, up: "long", r: "130O -6, 230S 8, 330O 10, 440G -6, 510S 8, 585O 10, 625L 10, 740G -7, 870G 0" },
    vai: { o: "8.5 22", r: "140L 0, 280O -6, 400L -6, 520O -11, 710L -11, 870G 1.2, 950G 0", tx: "140L 0, 280O -.9, 400L -.9, 520O -1.9, 710L -1.9, 870G .2, 950G 0" },
    dau: { o: "12 6", tx: "330L 0, 435O -3, 555G -2, 585L -2, 690O -5.4, 720L -5.4, 880G .5, 960G 0", ty: "330L 0, 435O -.3, 690O -.5, 880G -.2, 960G 0" },
  }),
  ve: goc.ve,
};
