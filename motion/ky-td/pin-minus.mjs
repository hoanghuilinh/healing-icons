import { spec } from "./_td.mjs";
import goc, { truGiua } from "../ky/pin-minus.mjs";
const DUR = 960;
export default {
  y: "Dấu trừ co lại thành một chấm làm cây ghim thót người cao lên, rồi bật dài hết cỡ chống bè hai vách, cây ghim lùn sát xuống, bị nén quá nên bật nẩy thẳng lên khỏi mặt đất, rơi cắm phập xuống, lún một cái rồi đứng yên",
  spec: spec(DUR, {
    than: {
      o: "12 22.6667", ty: "395L 0, 565O -5.2, 595L -5.2, 700F 0",
      sx: "150O .88, 190L .88, 305F 1.1, 370O 1.17, 395L 1.17, 520O .95, 640G 1, 700L 1, 760O 1.05, 870G 1", sy: "150O 1.1, 190L 1.1, 305F .88, 370O .8, 395L .8, 520O 1.06, 640G 1, 700L 1, 760O .88, 870G 1.01, 945G 1",
    },
    ...truGiua([[0, "L", 3.3333], [150, "O", 0.7], [190, "L", 0.7], [305, "F", 4.8], [370, "O", 5.45], [395, "L", 5.45], [540, "O", 2.5], [700, "G", 3.1], [765, "O", 3.8], [880, "G", 3.3333]], DUR, "150O .92, 190L .92, 305F 1.12, 370O 1.22, 395L 1.22, 520O .96, 640G 1"),
  }, { tron: true }),
  ve: goc.ve,
};
