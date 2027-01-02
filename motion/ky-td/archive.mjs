import { spec } from "./_td.mjs";
import goc from "../ky/archive.mjs";
const DUR = 1000;
export default {
  y: "Hộp nén xuống rồi khay dưới bật bản lề bên trái, đổ sập mé phải xuống qua đáy khung như ngăn tủ lật, khay đóng sập lên làm cả hộp nẩy nghiêng khỏi mặt bàn, rơi xuống bẹp một cái rồi yên",
  spec: spec(DUR, {
    root: { o: "12 21.3333", sy: "145S .9, 170L .9, 300S 1, 690L 1, 830L 1, 880O .9, 980S 1", sx: "145S 1.03, 170L 1.03, 300S 1, 830L 1, 880O 1.03, 980S 1", ty: "170L 0, 360S -1.2, 440S -1, 560F 0, 690O -4.4, 830F 0", r: "560L 0, 690O -7, 830F 0" },
    khay: { o: "3.6667 13.6667", r: "170L 0, 355F 23, 440S 19.5, 560F 0" },
    nap: { o: "3.6667 13.6667", r: "170L 0, 355S -5, 440S -4, 560F 0" },
  }, { tron: true }),
  ve: goc.ve,
};
