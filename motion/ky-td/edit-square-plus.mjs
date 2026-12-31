import { spec } from "./_td.mjs";
import goc, { khungNut } from "../ky/edit-square-plus.mjs";
const DUR = 960;
export default {
  y: "Dấu cộng ở giữa vặn ngược kéo bốn nút góc co vào, rồi xoay bật nửa vòng bắn bốn nút văng xa, bốn cạnh bị kéo căng hết cỡ, cả khung vặn theo chiều xoay rồi co giật về vuông vắn",
  spec: spec(DUR, {
    dau: { o: "12 12", deu: 90, r: "155O -30, 190L -30, 480S 188, 660G 177, 820G 180", s: "155O .75, 190L .75, 300G .98, 440O 1.35, 480L 1.35, 670G .93, 830G 1" },
    ...khungNut(DUR, "155O -1.2, 205L -1.2, 445G 2.35, 490L 2.35, 690G -.6, 860G 0", "155O -8, 205L -8, 460O 12, 500L 12, 700G -2.5, 870G 0"),
  }, { tron: true }),
  ve: goc.ve,
};
