import { spec } from "./_td.mjs";
import goc, { truGiua } from "../ky/pin-minus.mjs";
const DUR = 960;
export default {
  y: "Dấu trừ co lại thành một chấm làm cây ghim thót người cao lên, rồi bật dài hết cỡ chống bè hai vách, giữ cây ghim lùn bè một nhịp, dấu trừ thu về thì ghim được thả ra nhún nhẹ khỏi mặt đất rồi đứng yên",
  spec: spec(DUR, {
    than: {
      o: "12 22.6667", ty: "480L 0, 590O -2.3, 610L -2.3, 700F 0",
      sx: "150O .9, 190L .9, 305F 1.08, 375O 1.13, 480L 1.13, 590O .97, 690G 1, 700L 1, 760O 1.03, 870G 1", sy: "150O 1.08, 190L 1.08, 305F .9, 375O .86, 480L .86, 590O 1.04, 690G 1, 700L 1, 760O .93, 870G 1.01, 945G 1",
    },
    ...truGiua([[0, "L", 3.3333], [150, "O", 0.7], [190, "L", 0.7], [305, "F", 4.6], [375, "O", 5.2], [480, "L", 5.2], [600, "O", 2.7], [700, "G", 3.2], [765, "O", 3.6], [880, "G", 3.3333]], DUR, "150O .94, 190L .94, 305F 1.1, 375O 1.15, 480L 1.15, 590O .97, 690G 1"),
  }, { tron: true }),
  ve: goc.ve,
};
