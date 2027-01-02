import { hopO, dungGoc, BON, BONF } from "../ky/square-grid.mjs";
const DUR = 950, NGA = "6S -9, 16S 51, 22S 35, 27S 41, 36S -9, 42S 4, 48S 0";
const di = (som, xa) => `${5 + som}L 0, ${14 + som}F ${xa}, ${17 + som}S ${xa - 0.12}, ${20 + som}S ${xa}, 28L ${xa}, 36S ${xa > 2 ? -1.1 : -2.2}, 39L ${xa > 2 ? -1.1 : -2.2}, 48S .2, 54S 0`, len = (som, xa) => `${5 + som}L 0, ${14 + som}F ${xa}, ${17 + som}S ${xa - 0.12}, ${20 + som}S ${xa}, 36L ${xa}, 44S -.5, 52S 0`;
const R = hopO(DUR, BON, BONF, { a: { tx: di(3, 2.2), ty: len(3, 2.2) }, b: { tx: di(0, 1.1), ty: len(2, 2.2) }, c: { tx: di(2, 2.2), ty: len(0, 1.1) }, d: { tx: di(0, 1.1), ty: len(0, 1.1) } },
  { root: { o: "12 12", r: NGA, ty: dungGoc(DUR, NGA), tx: "6S -1, 16S 3.2, 22S 2.2, 27S 2.6, 36F -1.6, 45S .3, 52S 0" } });
export default {
  y: "Xúc xắc chới với trên mũi nhọn: hộp lật đứng hẳn trên một góc thành hình thoi, bốn chấm dồn hết xuống mũi nhọn, đong đưa giữ thăng bằng một nhịp, rồi đổ ập về, chấm văng đập sang vách bên kia, dội lại và chia đều",
  spec: R.spec, ve: R.ve,
};
