import { mangTruot, veMang } from "../ky/sort-top-to-middle.mjs";
const B = mangTruot(1100, {
  nghieng: "7L 0, 17S 25, 27L 25, 44S -2, 54S 0", mui: "9S 2.5, 11L 2.5, 18F -3.6, 30L -3.6, 38S 1.6, 42L 1.6, 54S 0",
  tuot: { ty: "9S -.4, 11L -.4, 20F .8, 32S 0" },
  gach: { tx: "17L 0, 21O -3, 27S -1.8, 31L -1.8, 41S 0", ty: "17L 0, 26F 4.2, 31S 7, 32L 7, 40O -1.6, 47F 0, 50O -.3, 55S 0", r: "17L 0, 23S -8, 26S 0, 31S -13, 32L -13, 38S 9, 46S 0" },
  vo: "1L 0", oan: "25.5L 0, 30.5S 3.2, 32L 3.2, 36S -1.8, 41S .6, 48S 0",
});
export default {
  y: "Dòng trên dựng dốc đứng đổ mũi tên lao ra húc văng mẩu gạch khỏi hàng, gạch chúi đầu rơi bịch xuống dòng dưới, dòng dưới oằn xuống như ván nhún rồi tung gạch bay ngược lên lọt đúng khe cũ, mũi tên lùi nhường chỗ",
  spec: B.spec, ve: veMang(B),
};
