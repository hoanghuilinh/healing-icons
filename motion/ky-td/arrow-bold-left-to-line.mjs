import { spec } from "./_td.mjs";
import goc, { HINH } from "../ky/arrow-bold-left-to-line.mjs";
import { nuaVong, theo } from "../ky/arrow-bold-left.mjs";
import { tenDam, vachCong } from "../ky/arrow-bold-right-from-line.mjs";
const DUR = 1020;
export default {
  y: "Mũi tên lùi hẳn ra khỏi khung cưỡng lại, vạch nam châm phình cong rướn theo, rồi cả hai lao vào nhau dính cái tách, đuôi quật theo sau, vạch bị kéo lùi về chỗ cũ rồi mới nhả mũi tên ra và rung về thẳng",
  spec: spec(DUR, {
    ...nuaVong({
      ...theo(tenDam(DUR, HINH, {
        mui: "210S -4.1, 255L -4.2, 345F -.9, 440O 4.3, 520L 4.3, 600S 1, 715O -1.3, 950S 0", duoi: "210S -4.2, 325L -4.2, 440F 5.4, 520L 5.5, 715S -1.8, 950S 0",
        bep: "355L 0, 445O 1, 520L 1, 600S 0", xoe: "210S .6, 255L .6, 335F -.9, 445O 1, 520L 1, 660S -.4, 810S 0", cup: "255L 0, 335F 1.5, 445O -.8, 520L -.8, 660S .7, 810S 0",
      }), "ca", { o: "6 12", r: "210S 4, 255L 4, 345S 0, 430L 0, 500S -9, 600S 6, 720S -3, 840S 0" }),
      ...vachCong(DUR, HINH, { di: "210S -.6, 255L -.6, 345F -1, 440O 2.3, 520L 2.3, 600S .6, 715S 0", vong: "210S -1.5, 255L -1.5, 345F -2, 440O -1, 520L -1, 600S -1.7, 670S .7, 760S -.6, 850S .25, 940S 0" }),
    }),
  }, { tron: true }),
  ve: goc.ve,
};
