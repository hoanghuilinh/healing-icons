import { spec } from "./_td.mjs";
import goc, { dongDat } from "../ky/earth-alert.mjs";
const DUR = 940;
export default {
  y: "Biển tam giác nhảy bổng lên rồi nện mạnh cả biển lẫn dấu than xuống, quả đất nảy bật ra khỏi chỗ, lục địa xô dạt rồi lắc qua lại nhỏ dần như động đất",
  spec: spec(DUR, {
    ...dongDat(DUR, {
      nghieng: "130O -4, 285O 12, 300L 12, 415F 0, 525O 15, 675S -4.5, 800S 2.5, 910S 0", nhac: "110O .3, 285O -5.6, 300L -5.6, 415F 0", lui: "110G 0, 285O 3.4, 300L 3.4, 415F 0, 525O 1, 675S -.3, 810G 0",
      q: "415L 0, 520O -4, 670S 1.3, 800S -.6, 910S 0", tx: "415L 0, 515O -3.2, 660S 1, 780S -.3, 880S 0", ty: "415L 0, 515O -2.6, 660S .7, 780S -.2, 880S 0",
    }).bp,
    than2: { o: "17.6667 22.8", up: "dau", ty: "130O .3, 285O -1.4667, 330L -1.4667, 440F .3, 560G 0", s: "130O 1, 285O .84, 330L .84, 440F 1.12, 500L 1.12, 660G 1" },
  }, { tron: true }),
  ve: goc.ve,
};
