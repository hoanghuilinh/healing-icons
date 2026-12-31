import { spec } from "./_td.mjs";
import goc, { cuon } from "../ky/note-3.mjs";
const DUR = 980;
export default {
  y: "Góc keo dưới phải bong lên cuộn sâu vào giữa tờ, cả tờ giấy bị giật nhấc khỏi mặt bàn, rồi đập xuống và được miết phẳng",
  spec: spec(DUR, {
    than: { o: "4 4", r: "135O 3, 400O -13, 455L -12.5, 630F 2, 810G -.5, 940G 0", s: "135O .97, 400O 1.08, 455L 1.08, 630F .95, 810G 1.01, 940G 1", ty: "135O .4, 400O -1.2, 455L -1.2, 630F .4, 810G 0", tx: "135O .3, 400O -1.4, 455L -1.4, 630F .3, 810G 0" },
    ...cuon(DUR, "135O .42, 400O -3.1, 455L -3.05, 630F .42, 700L .42, 870G 0", "135G 1, 340G .74, 465L .78, 630F 1"),
  }, { tron: true }),
  ve: goc.ve,
};
