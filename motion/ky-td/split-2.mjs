import { ongBom, VE } from "../ky/split-2.mjs";
const S = ongBom(1100, {
  pit: "9S -2.8, 11L -2.8, 15F 2.4, 18L 2.4, 26S -2.6, 28L -2.6, 32F 3.4, 37L 3.4, 47S -.9, 57S 0",
  a: "9S -5, 11L -5, 20O 5.3, 24S 4, 28S 1, 33S -1.2, 42S .5, 52S 0", b: "9S -5, 11L -5, 15F -2.9, 18L -2.9, 26S -5, 28L -5, 32F -1.8, 37O 5.3, 42L 5.3, 54S -.5, 62S 0",
});
export default {
  y: "Bơm hai nhát: pít tông rút lùi ra ngoài, nhát đầu thúc tới thì mũi trên phụt bay khỏi khung, rút lùi lần nữa hút mũi trên về, nhát hai mạnh hơn thì mũi dưới phụt ra, rồi cả hai tụt về chỗ",
  spec: S, ve: VE,
};
