import { spec } from "./_td.mjs";
import goc, { dongDat } from "../ky/earth-alert.mjs";
const DUR = 980;
export default {
  y: "Biển tam giác nhảy bổng lên rồi nện mạnh cả biển lẫn dấu than xuống, quả đất nảy bật ra khỏi chỗ, lục địa xô dạt rồi lắc qua lại nhỏ dần như động đất",
  spec: spec(DUR, {
    ...dongDat(DUR, {
      nghieng: "130O -4, 300O 12, 340L 12, 455F 0, 565O 15, 715S -4.5, 840S 2.5, 950S 0", nhac: "110O .3, 300O -5.6, 340L -5.6, 455F 0", lui: "110G 0, 300O 3.4, 340L 3.4, 455F 0, 565O 1, 715S -.3, 850G 0",
      q: "455L 0, 560O -4, 710S 1.3, 840S -.6, 950S 0", tx: "455L 0, 555O -3.2, 700S 1, 820S -.3, 920S 0", ty: "455L 0, 555O -2.6, 700S .7, 820S -.2, 920S 0",
    }).bp,
    than2: { o: "17.6667 22.8", up: "dau", ty: "130O .3, 300O -1.4667, 370L -1.4667, 480F .3, 600G 0", s: "130O 1, 300O .84, 370L .84, 480F 1.12, 540L 1.12, 700G 1" },
  }, { tron: true }),
  ve: goc.ve,
};
