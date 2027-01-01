import { spec } from "./_td.mjs";
import goc, { A, B, tre } from "../ky/arrows-diagonal-opposite-direction.mjs";
import { chumCheo, yen } from "../ky/arrows-cross.mjs";
const DUR = 1250;
const MOC = {
  mui: "100S -2.2, 116.67L -2.2, 233.33S 4, 250L 4, 366.67S -2, 383.33L -2, 500S 4, 516.67L 4, 616.67S -2, 633.33L -2, 733.33F 5.6, 783.33O 7.6, 850L 7.6, 1033.33S -.7, 1183.33S 0", duoi: "100S -1.8, 116.67L -1.8, 250S 3.6, 266.67L 3.6, 383.33S -1.7, 400L -1.7, 516.67S 3.6, 533.33L 3.6, 633.33S -1.7, 650L -1.7, 766.67F 3.6, 833.33O 5.4, 850L 5.4, 1050S -.7, 1200S 0",
  nghieng: "50S 3, 116.67S 0, 175S -8, 250S 0, 316.67S 6, 383.33S 0, 441.67S -8, 516.67S 0, 575S 6, 633.33S 0, 733.33S 0, 800S 8, 916.67S -3, 1066.67S 0", cup: "100S -6, 116.67L -6, 175S 11, 250S 0, 366.67S -6, 383.33L -6, 441.67S 11, 516.67S 0, 616.67S -6, 716.67F 8, 800O -6, 950S 0",
};
export default {
  y: "Hai mũi tên kéo cưa ngược chiều nhau hai nhát dài ra ngoài khung, tới nhát thứ ba thì gỗ đứt phựt: cả hai tuột đà văng vụt ra hai ngả, chúi đầu chao đi, rồi trượt về chỗ",
  spec: spec(DUR, { yen: yen(DUR), ...chumCheo(DUR, [{ p: "a", H: A, tam: A.dai / 2, moc: MOC }, { p: "b", H: B, tam: B.dai / 2, moc: tre(MOC, 33.33) }]) }, { tron: true }),
  ve: goc.ve,
};
