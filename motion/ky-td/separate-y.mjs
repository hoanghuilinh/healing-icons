import { moNap, veNap } from "../ky/separate-y.mjs";
const DUR = 1050, B = moNap(DUR, {
  nap: { ty: "133.333S 2.5, 366.667L 2.5, 533.333S -7.3, 566.667L -7.3, 700F 2, 733.333L 2, 866.667S -.7, 983.333S 0", r: "166.667L 0, 333.333S -34, 366.667L -34, 533.333S 19, 566.667L 19, 700F 0" },
  day: { ty: "83.333L 0, 133.333S 1, 250S .7, 366.667L .7, 450S 1.8, 566.667S 0, 687L 0, 733.333O 2.6, 866.667S -.8, 983.333S 0", r: "166.667L 0, 333.333S 5, 366.667L 5, 483.333S 0" }, tren: {}, duoi: {},
});
export default {
  y: "Nắp há toang quanh bản lề trái rồi bật tung khỏi hộp, lộn nghiêng sang bên kia giữa không trung như nắp nồi sôi, rơi xuống đậy đánh sập làm đáy trũng hẳn, dội lên về chỗ",
  spec: B.spec, ve: veNap(B.nac),
};
