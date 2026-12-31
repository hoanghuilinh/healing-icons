import { spec } from "./_td.mjs";
import goc from "../ky/pin-lock.mjs";
import { ghim, baBan } from "../ky/pin-clock.mjs";
const MO = 180, SAP = 560;
export default {
  y: "Khoá nhún rồi bật tung lên, càng mở toang hích cây ghim nhổ bổng khỏi mặt đất, khoá rơi sập khoá lại cùng lúc ghim cắm phập xuống, lún sâu trên mũi nhọn rồi lắc lư và đứng yên",
  spec: spec(1000, {
    ...ghim(1000, { cham: MO, nghieng: -12, nhay: 5.5, dap: SAP - MO, lun: 0.87, lac: 0.4 }),
    ...baBan({
      khoa: { o: "19 23.3333", ty: `140O 0, 355O -3.6, 435G -3.4, ${SAP}F 0`, tx: `140G 0, 355O 3, 435G 3, ${SAP}F 0`, r: `140G 0, 355O 12, 435G 11, ${SAP}F 0`, sy: `140O .82, 290O 1.05, 420G 1, ${SAP}L 1, ${SAP + 70}O .82, 800P 1`, sx: `140O 1.06, 290O .97, 420G 1, ${SAP}L 1, ${SAP + 70}O 1.07, 800P 1` },
      cang: { o: "21 17.6667", up: "khoa", r: `130G 0, 330P 52, 440G 49, ${SAP}F 0`, ty: `130G 0, 310O -.9, 440G -.9, ${SAP}F 0` },
    }),
  }, { tron: true }),
  ve: goc.ve,
};
