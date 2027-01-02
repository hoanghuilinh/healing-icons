import { cuaLua, soi, VE } from "../ky/grid-layout-2.mjs";
import { nhan } from "../ky/grid-empty-obj-bottom-left.mjs";
// Ô bị ép dẹp bật khỏi ray, văng ra ngoài và ngả, rồi bị cửa kéo lại.
const van = "16L 0, 21O -5.2, 24L -5.2, 33S 0, 36O .7, 46S 0", nga = "16L 0, 21O -17, 24L -17, 33S 0, 36O 1.6, 46S 0", xo = "16L 0, 20O -3.4, 24L -3.4, 34S .6, 45S 0", tren = "6S 1.6, 7L 1.6, 17S -4.6, 24L -4.6, 35S .9, 45S 0";
export default {
  y: "Hai cửa lùa quá tay: khe hàng trên vụt sang trái, khe hàng dưới vụt sang phải, ô cuối bị ép dẹp rồi bật khỏi ray văng ngả ra ngoài hai bên, cửa lùa ngược lại hút hai ô về đánh cạch",
  spec: cuaLua(950, tren, soi(tren), { a: { tx: van, r: nga }, b: { tx: xo }, c: { tx: soi(xo) }, d: { tx: soi(van), r: nhan(-1, soi(nga)) } }), ve: VE,
};
