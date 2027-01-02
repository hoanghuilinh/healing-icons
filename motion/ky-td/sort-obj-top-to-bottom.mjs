import { veHaiO, haiO } from "../ky/sort-obj-bottom-to-top.mjs";
import { HINH } from "../ky/sort-obj-top-to-bottom.mjs";
const B = haiO(1100, {
  ten: { ty: "8S -3.6, 10L -3.6, 18F 2.4, 22L 2.4, 34S -1.5, 46L -1.5, 58S 0", tx: "8S -.8, 10L -.8, 18S 0, 22L -.4, 33S -2.2, 46L -2.2, 58S 0", r: "8S -8, 10L -8, 18F 9, 22L 9, 34S 4, 46L 4, 58S 0" },
  tren: { ty: "8S -2.6, 10L -2.6, 19F 4, 22L 4, 34S -4.3, 42L -4.3, 50F .5, 55O -.3, 61S 0", r: "21L 0, 27S 9, 33S -9, 40S 7, 47S 0" }, duoi: {},
  ep: "14L 0, 18.4F 2.3, 23L 2.3, 34S -5.9, 42L -5.9, 49F .6, 55S -.2, 61S 0", be: "14L 0, 18.4F 2.8, 23L 2.8, 34S 3.5, 42L 3.5, 49F .7, 55S -.2, 61S 0",
}, 0.4, 0.12);
export default {
  y: "Mũi tên ghì ô trên đè ô dưới bẹp dí, ô dưới bỗng phồng to như bóng bay đội ô trên bập bênh lên quá nóc và ép mũi tên dạt ra, rồi xì hơi xẹp xuống, ô trên rơi phịch về chỗ",
  spec: B.spec, ve: veHaiO(B.nac, HINH),
};
