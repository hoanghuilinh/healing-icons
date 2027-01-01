import { spec } from "./_td.mjs";
import goc, { HINH } from "../ky/arrow-bold-down-to-line.mjs";
import { nuaVong, theo } from "../ky/arrow-bold-left.mjs";
import { tenDam, vachCong } from "../ky/arrow-bold-right-from-line.mjs";
const DUR = 980;
export default {
  y: "Mũi tên như búa đóng cọc: ghé đầu sát xuống vạch, thân vươn cao vọt khỏi khung, rồi dộng cả thân xuống, mũi bẹp bè, vạch võng trũng và hai đầu vểnh lên, xong vạch bật hất mũi tên nảy bổng lắc lư rồi về chỗ",
  spec: spec(DUR, {
    ...nuaVong({
      ...theo(tenDam(DUR, HINH, {
        mui: "170S 1.15, 295L 1.2, 380F 6.3, 455L 6.5, 585S -1.9, 630L -1.9, 800S .4, 920S 0", duoi: "70S .6, 260S -4.6, 295L -4.7, 385F 6.5, 455L 6.7, 600S -2.4, 640L -2.4, 800S .4, 920S 0",
        bep: "295L 0, 385F 2, 455L 2.1, 575S -.3, 720S 0", xoe: "295L 0, 385F 1.5, 455L 1.6, 575S -.5, 740S 0", cup: "160S .5, 295L .5, 385F -1, 455L -1.1, 565S 1.1, 740S 0",
      }), "ca", { o: "12 6", r: "465L 0, 610S 9, 735S -5, 850S 0" }),
      ...vachCong(DUR, HINH, { di: "325L 0, 380F .1, 455L .1, 580S -1, 720S .2, 840S 0", vong: "325L 0, 380F 2.35, 455L 2.4, 580S -1.4, 680S .7, 790S -.3, 890S 0" }),
    }),
  }, { tron: true }),
  ve: goc.ve,
};
