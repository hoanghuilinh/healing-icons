import { haiO, HINH, veHaiO } from "../ky/sort-obj-bottom-to-top.mjs";
const B = haiO(1050, {
  ten: { ty: "9S 3.4, 11L 3.4, 19S -2, 25L -2, 42S .3, 54S 0", tx: "9S -1.8, 11L -1.8, 18S 0, 22L 0, 28S -.9, 44S -.4, 56S 0", r: "9S 11, 11L 11, 19S -24, 22L -24, 44S 3, 56S 0" },
  duoi: { ty: "14.5L 0, 16.3L -2.3, 20O -4.7, 23L -4.7, 34F 0", r: "14.5L 0, 20O 13, 34S 0", tx: "14.5L 0, 20O .6, 34S 0" },
  tren: { ty: "16.2L 0, 25O -4.9, 27L -4.9, 38F 3.5, 40L 3.5, 47O -1.6, 53F 0, 56O -.3, 60S 0", r: "16.2L 0, 37S -180" },
  ep: "33.5L 0, 38S 1.9, 40L 1.9, 46S -.6, 52S 0, 54O .4, 60S 0", be: "33.5L 0, 38S 1.9, 40L 1.9, 46S -.5, 52S 0, 54O .4, 60S 0",
});
export default {
  y: "Mũi tên lấy đà sâu rồi xúc mạnh, ô dưới phóng lên húc ô trên văng khỏi khung lộn nhào nửa vòng trên không, ô dưới rơi về chờ sẵn, ô trên giáng xuống đè nó bẹp dí rồi được nhún nẩy lên một cái nữa và đậu yên",
  spec: B.spec, ve: veHaiO(B.nac, HINH),
};
