import { spec } from "./_td.mjs";
import goc, { HAI, CANG, BUOC } from "../ky/arrow-triangle-line-expand-diagonal-4.mjs";
import { haiMui, ganCong, doc } from "../ky/arrow-triangle-line-expand-diagonal.mjs";
const DUR = 1200, RUNG = doc("tx", "400L 0, 430O 2.4, 480S -2.1, 530S 1.6, 575S -1, 615S 0", DUR);
const chon = (t) => { const i = Math.round(RUNG(t) / BUOC); return !i || t < 402 || t > 614 ? "" : (i < 0 ? "w" : "u") + Math.abs(i); };
export default {
  y: "Thân như sợi dây chun: mũi trên vọt ra ngoài khung trước, mũi dưới bị níu rồi vọt nốt về phía kia, dây căng hết cỡ bật tưng rung ngang mấy nhịp, rồi lần lượt giật hai mũi về dồn vào nhau và nằm yên",
  spec: spec(DUR, ganCong(DUR, HAI, haiMui(DUR, HAI, [
    { mui: `130S -1.6, 235F ${CANG}, 625L ${CANG}, 730F -1.8, 790O -2.6, 970S .7, 1110S 0` },
    { mui: `130S -.8, 235S -1.2, 300S -2.4, 400F ${CANG}, 665L ${CANG}, 770F -1.8, 830O -2.6, 1000S .7, 1130S 0` },
  ]), chon), { tron: true }),
  ve: goc.ve,
};
