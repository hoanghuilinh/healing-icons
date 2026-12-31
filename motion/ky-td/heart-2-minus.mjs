import { spec } from "./_td.mjs";
import goc, { truXep } from "../ky/heart-2-minus.mjs";
const DUR = 980, { bp } = truXep(DUR,
  { sx: "150O 1.07, 195L 1.07, 500S .88, 555L .88, 685O 1.12, 840G .97, 950G 1", sy: "150O 1.1, 195L 1.1, 500S .84, 555L .84, 685O 1.16, 840G .96, 950G 1", r: "150O -3, 195L -3, 500S 8, 555L 8, 690O -5, 850G 1, 950G 0" },
  [[0, "L", 15.6667, 22.3333], [155, "O", 18, 20.4], [200, "G", 18, 20.4], [365, "O", 15.2, 26], [555, "L", 15.2, 26], [690, "G", 16.6, 21.9], [840, "G", 15.6667, 22.3333]]);
export default {
  y: "Dấu trừ co ngắn rồi kéo dài hẳn ra ngoài rút hơi quả tim, tim xì hơi lún thấp và đổ oặt sang bên như bóng xẹp, dấu trừ thu về thì một nhịp đập mạnh bơm tim bật dậy căng phồng, rồi về cỡ cũ",
  spec: spec(DUR, bp, { tron: true }),
  ve: goc.ve,
};
