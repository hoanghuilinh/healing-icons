import { spec } from "./_td.mjs";
import goc, { A, B } from "../ky/arrows-diagonal-opposite-direction-2.mjs";
import { chumCheo, yen } from "../ky/arrows-cross.mjs";
const DUR = 1150;
// Lúc ngoắc nhau hai mũi đi chung mốc, tổng hai quãng mui luôn là -4,1.
export default {
  y: "Hai mũi tên vật nhau: mũi trên giật lùi ngoắc cánh vào mũi dưới, ủi cả hai trôi tuột ra góc dưới phải, mũi dưới ghì chân lại rồi đẩy bật ngược cả hai lên góc trên trái, xong nhả nhau ra, lảo đảo về chỗ",
  spec: spec(DUR, { yen: yen(DUR), ...chumCheo(DUR, [
    { p: "a", H: A, tam: A.dai / 2, moc: { mui: "50S .8, 150F -4.1, 200L -4.1, 350S -8.8, 400L -8.8, 600S 5.8, 650L 5.8, 866.67S -.7, 1033.33S 0", duoi: "50S .6, 150F -2.5, 200L -2.5, 350S -7.4, 416.67L -7.4, 616.67S 3.6, 666.67L 3.6, 883.33S -.7, 1050S 0", cup: "400L 0, 500S 5, 633.33S -4, 766.67S 0", nghieng: "650L 0, 766.67S 6, 900S -3, 1016.67S 0" } },
    { p: "b", H: B, tam: B.dai / 2, moc: { mui: "200L 0, 350S 4.7, 400L 4.7, 600S -9.9, 650L -9.9, 883.33S .8, 1050S 0", duoi: "216.67L 0, 366.67S 3.6, 400L 3.6, 600S -7.6, 650L -7.6, 900S .8, 1066.67S 0", cup: "200L 0, 283.33S 5, 383.33S -4, 500S 0", nghieng: "650L 0, 783.33S 7, 916.67S -3, 1033.33S 0" } },
  ]) }, { tron: true }),
  ve: goc.ve,
};
