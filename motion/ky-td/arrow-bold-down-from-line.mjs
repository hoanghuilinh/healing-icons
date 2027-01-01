import { spec } from "./_td.mjs";
import goc, { HINH, thenCua } from "../ky/arrow-bold-down-from-line.mjs";
import { nuaVong } from "../ky/arrow-bold-left.mjs";
import { tenDam } from "../ky/arrow-bold-right-from-line.mjs";
const DUR = 1000;
export default {
  y: "Mũi tên rướn lên húc đuôi vào vạch, vạch như cái then cửa bị rút văng sang phải ra khỏi khung, kéo lệch cả đuôi, mũi tên hụt chỗ giữ rơi thẳng xuống dưới khung, khựng nhún, then lao về khép lại",
  spec: spec(DUR, {
    ...nuaVong(tenDam(DUR, HINH, {
      mui: "175S -5, 285L -5, 430F 4, 515L 4, 720S -.9, 900S 0", duoi: "175S -4.05, 285L -4.05, 455F 5.3, 515L 5.3, 720S -1, 900S 0",
      bep: "418L 0, 490S .9, 520L .9, 650S 0", cup: "285L 0, 395S 1.3, 510S -.6, 650S .4, 800S 0", nghieng: "225L 0, 300S 14, 430S -6, 570S 4, 710S 0",
    })),
    ...thenCua(DUR, "175S -2, 225L -2, 345O 10.5, 560L 10.5, 750S -1, 880S 0", { di: "175S -2, 225L -2, 345O -1, 560L -1, 750S 0", lac: "225L 0, 345O 16, 560L 14, 750S -5, 880S 0" }),
  }, { tron: true }),
  ve: goc.ve,
};
