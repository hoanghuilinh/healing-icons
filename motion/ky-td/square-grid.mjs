import { hopO, dungGoc, BON, BONF } from "../ky/square-grid.mjs";
const DUR = 1050, NGA = "6S -9, 17S 51, 23S 39, 29S 48, 33S 46, 42S -9, 48S 4, 54S 0";
const di = (som, xa) => `${5 + som}L 0, ${14 + som}F ${xa}, ${17 + som}S ${xa - 0.12}, ${20 + som}S ${xa}, 34L ${xa}, 42S ${xa > 2 ? -1.1 : -2.2}, 45L ${xa > 2 ? -1.1 : -2.2}, 54S .2, 60S 0`, len = (som, xa) => `${5 + som}L 0, ${14 + som}F ${xa}, ${17 + som}S ${xa - 0.12}, ${20 + som}S ${xa}, 42L ${xa}, 50S -.5, 58S 0`;
const R = hopO(DUR, BON, BONF, { a: { tx: di(3, 2.2), ty: len(3, 2.2) }, b: { tx: di(0, 1.1), ty: len(2, 2.2) }, c: { tx: di(2, 2.2), ty: len(0, 1.1) }, d: { tx: di(0, 1.1), ty: len(0, 1.1) } },
  { root: { o: "12 12", r: NGA, ty: dungGoc(DUR, NGA), tx: "6S -1, 17S 3.2, 23S 2.4, 29S 3, 33L 2.9, 42F -1.6, 51S .3, 58S 0" } });
export default {
  y: "Xúc xắc chới với trên mũi nhọn: hộp lật đứng hẳn trên một góc thành hình thoi, bốn chấm dồn hết xuống mũi nhọn, đong đưa giữ thăng bằng hai nhịp, rồi đổ ập về, chấm văng đập sang vách bên kia, dội lại và chia đều",
  spec: R.spec, ve: R.ve,
};
