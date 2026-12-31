import { spec } from "./_td.mjs";
import goc from "../ky/pin-lock.mjs";
import { baBan } from "../ky/pin-clock.mjs";
const MO = 180, SAP = 560;
export default {
  y: "Khoá nhún rồi bật tung lên, càng mở toang thì cây ghim được thả, ngả rạp ra đu đưa quanh mũi nhọn, khoá rơi sập khoá lại giật ghim thẳng đứng và đóng chặt xuống đất, rung một cái rồi đứng im",
  spec: spec(1000, {
    than: { o: "11 22.6667", r: `${MO}L 0, 335O -18, 435S -11, 480S -13, ${SAP}F 0, ${SAP + 70}O 5, ${SAP + 155}G -2, ${SAP + 240}G 0`, sy: `${SAP}L 1, ${SAP + 70}O .94, ${SAP + 200}G 1.015, ${SAP + 320}G 1`, sx: `${SAP}L 1, ${SAP + 70}O 1.02, ${SAP + 200}G 1` },
    vong: { o: "11 10.3333", up: "than", tx: `${MO}L 0, 260O 1.6, 380G -1.3, 480G .4, ${SAP + 70}O -1, ${SAP + 170}G .4, ${SAP + 260}G 0`, ty: `${SAP}L 0, ${SAP + 90}O .9, ${SAP + 225}G -.4, ${SAP + 340}G 0` },
    ...baBan({
      khoa: { o: "19 23.3333", ty: `140O 0, 355O -3.6, 435G -3.4, ${SAP}F 0`, tx: `140G 0, 355O 1.8, 435G 1.8, ${SAP}F 0`, r: `140G 0, 355O 12, 435G 11, ${SAP}F 0`, sy: `140O .82, 290O 1.05, 420G 1, ${SAP}L 1, ${SAP + 70}O .82, 800P 1`, sx: `140O 1.06, 290O .97, 420G 1, ${SAP}L 1, ${SAP + 70}O 1.07, 800P 1` },
      cang: { o: "21 17.6667", up: "khoa", r: `130G 0, 330P 43, 440G 41, ${SAP}F 0`, ty: `130G 0, 310O -.9, 440G -.9, ${SAP}F 0` },
    }),
  }, { tron: true }),
  ve: goc.ve,
};
