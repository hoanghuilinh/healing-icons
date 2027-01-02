import { kep, VE } from "../ky/circle-minus.mjs";
// Bánh bay theo `dat` của vòng, nhân bay cùng nên hai dãy giống nhau.
const BAY = "7S .5, 16L 1.6, 20L 1.6, 31O -4.3, 34L -4.3, 43F 1, 46O 1, 55S 0";
export default {
  y: "Lật bánh trên chảo: bánh bị ấn bẹp xuống đáy, nhân phòi dài ra hai bên, buông tay thì bánh bật tung lên khỏi chảo, vạch trừ lộn trọn nửa vòng trên không, bánh rơi xuống bẹp một cái rồi phồng lại",
  spec: kep(1000, {
    dai: "6S -.8, 8L -.8, 16S 3, 20L 3, 26S -.3, 42L -.3, 46O 1.5, 53S -.2, 59S 0",
    vong: {
      dat: BAY,
      doc: "6S .05, 8L .05, 16S -.2, 20L -.2, 26S .07, 34S .01, 42L .05, 46O -.13, 53S .03, 59S 0",
      ngang: "6S -.03, 8L -.03, 16S .12, 20L .12, 26S -.06, 34S 0, 42L -.03, 46O .1, 53S -.02, 59S 0",
    },
    tay: { ty: BAY, r: "21L 0, 42S 180, 60L 180" },
  }),
  ve: VE,
};
