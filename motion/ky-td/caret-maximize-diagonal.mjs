import goc, { DAU, nguoc, T } from "../ky/caret-maximize-diagonal.mjs";
import { hamMoc } from "../ky/caret-down.mjs";
import { dao } from "../ky/caret-maximize.mjs";
// Bẻ hai phía mà chỉ một gốc xoay (đầu khe trên trái): lúc bẻ ngược (r âm) lùi cả nửa bánh ra đúng quãng đầu khe dưới phải lấn vào, nên đầu đó thành chỗ dính và khe giữ nguyên.
const D = 1000, r = "230L 0, 325S 9.5, 365L 9.5, 480S -10, 515L -10, 665S 4, 860S -1.5, 970G 0", goi = hamMoc(r, D), HUYEN = 6.1947 * Math.SQRT2;
const nen = hamMoc("175S -3.15, 205S -3.5, 235L -3.5, 320S -2.95, 365L -2.95, 470S -2.8, 510L -2.8, 660S 7.3, 685L 7.3, 865S -.6, 975G 0", D);
const tien = (t) => nen(t) + (t < 680 ? HUYEN * Math.sin((Math.max(0, -goi(t)) * Math.PI) / 180) : 0);
const bep = { sau: "150L 0, 205S .45, 235L .45, 310S 0, 590S -.45, 710G 0", xoe: "150L 0, 205S .25, 235L .25, 310S 0, 590S -.25, 710G 0" }, Q = [149, 711];
export default {
  y: "Hai tam giác áp cạnh huyền vào nhau thành một chiếc bánh vuông dai, bị bẻ toác ở đầu khe này rồi bẻ ngược sang đầu kia, tới lúc gãy rời thì văng vút về hai góc",
  spec: dao(D, [["d", T.d, { tien, o: DAU.d[0], r }, bep, Q], ["b", T.b, { tien, o: DAU.b[0], r: nguoc(r) }, bep, Q]]),
  ve: goc.ve,
};
