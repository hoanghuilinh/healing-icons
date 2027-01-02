import { spec } from "./_td.mjs";
import { veTrong } from "../ky/grid-empty-obj-bottom-left.mjs";
import { baO, mieng } from "../ky/grid-empty-obj-bottom-right.mjs";
const DUR = 950;
const L = baO(DUR, { di: "3L 0, 14S 1.1, 21L 1.1, 27S -2.9, 33L -2.9, 42S .3, 52S 0", dan: "3L 0, 14S 1.2, 21L 1.2, 26S 0" },
  { di: "4L 0, 15S 1.2, 21L 1.2, 27S -3.4, 33L -3.4, 42S .3, 52S 0", dan: "4L 0, 15S 1.7, 21L 1.7, 26S 0" }, { tx: "20L 0, 27S 1.2, 33L 1.2, 42S 0", r: "20L 0, 27S 13, 33L 11, 42S -2, 52S 0" });
// Chồm vào giữa lưới 4 đơn vị rồi mới ngậm, nhai một cái.
const gan = "13S 1.6, 21L 1.6, 26S -2.65, 28O -2.95, 30S -2.65, 33L -2.65, 42S .5, 51S 0", K = mieng(DUR, gan, "13S 4.8, 21L 4.8, 26S -5.35, 28O -5.05, 30S -5.35, 33L -5.35, 42S .9, 51S 0", "13S 2.4, 21L 2.4, 26S -2.65, 28O -2.95, 30S -2.65, 33L -2.65, 42S .5, 51S 0");
export default {
  y: "Cái miệng đói: khung nét đứt ngửa hẳn ra ngoài góc há thật rộng, ba ô bị hút giãn dài, nó phóng vào giữa lưới đớp cái cụp thành ô liền, ba ô nhảy dựng ngả ra ngoài né kịp, rồi miệng hụt ăn lủi về góc",
  spec: spec(DUR, { ...L.bp, ...K.bp }, { tron: true }), ve: veTrong(L, K),
};
