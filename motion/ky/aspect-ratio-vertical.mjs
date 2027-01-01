import { DOC, tyLe } from "./aspect-ratio-horizontal.mjs";
export const K = tyLe(DOC, 1, true);
export default {
  y: "Khung như tấm rèm cuốn treo ở mép trên: góc ngắm dưới kéo mép đáy cuốn lên còn khung nằm, rồi buông cho rơi dài xuống quá đích, mép trên bị giật nhẹ theo rồi cả tấm co về",
  spec: K.spec(900, {
    canh: { trai: "0L 0, 900L 0", phai: "0L 0, 900L 0", tren: "470L 0, 560S .9, 710S -.25, 850G 0", duoi: "255S -5.7, 295L -5.7, 500S .95, 540L .95, 700S -.6, 850G 0" },
    ga: { ty: "480L 0, 575S 1.5, 725S -.3, 860G 0" }, gb: { ty: "240S -5.6, 288L -5.6, 493S 1.45, 533L 1.45, 690S -.9, 850G 0" },
  }),
  ve: K.ve,
};
