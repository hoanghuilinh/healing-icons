import { spec } from "./_td.mjs";
import goc from "../ky/ruler-pen.mjs";
export default {
  y: "Bút rút cao hẳn lên khỏi góc rồi miết một nhát thật dài dọc thân, đầu bút lao qua góc dưới, cây thước bị kéo theo quay ngả hẳn sang bên, rồi bút rút về, thước đung đưa lại nằm ngay",
  spec: spec(1020, {
    but: { o: "12 12", tx: "30L 0, 220G 3.4, 265L 3.4, 480G -2.7, 545L -2.7, 790G .5, 940G 0", ty: "30L 0, 220G -3.4, 265L -3.4, 480G 2.7, 545L 2.7, 790G -.5, 940G 0" },
    thuoc: { o: "12 12", r: "45L 0, 230G -11, 295L -11, 520G 20, 570L 20, 815G -4, 980G 0", tx: "265L 0, 480G -1.8, 545L -1.8, 790G .2, 940G 0", ty: "265L 0, 480G 1.8, 545L 1.8, 790G -.2, 940G 0" },
  }),
  ve: goc.ve,
};
