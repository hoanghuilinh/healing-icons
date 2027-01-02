import { spec } from "./_td.mjs";
import goc from "../ky/archive.mjs";
const DUR = 1000;
export default {
  y: "Hộp nén xuống rồi khay dưới tuột khỏi nắp, rơi sệ mé phải xuống qua đáy khung, rồi khay đóng sập lên làm cả hộp nẩy nghiêng khỏi mặt bàn, rơi xuống bẹp một cái rồi yên",
  spec: spec(DUR, {
    root: { o: "12 21.3333", sy: "145S .9, 170L .9, 300S 1, 690L 1, 830L 1, 880O .9, 980S 1", sx: "145S 1.03, 170L 1.03, 300S 1, 830L 1, 880O 1.03, 980S 1", ty: "560L 0, 690O -3.4, 830F 0", r: "560L 0, 690O -7, 830F 0" },
    khay: { o: "3.6667 13.6667", r: "170L 0, 355F 13, 440S 11, 560F 0", ty: "170L 0, 355F 3.2, 440S 2.9, 560F 0" },
    nap: { o: "3.6667 13.6667", r: "170L 0, 355S -2, 440S -1.5, 560F 0" },
  }, { tron: true }),
  ve: goc.ve,
};
