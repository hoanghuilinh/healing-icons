import { nutBam } from "../ky/radio-checked.mjs";
export default {
  y: "Nút bấm lò xo: nhân bị ấn lún xuống nhỏ lại, vành siết nhẹ theo, nhả tay thì nhân bật phồng to phóng lên, thúc vành nở căng và cả nút nẩy khỏi chỗ, rồi rơi xuống xẹp về như cũ",
  ...nutBam(980, {
    nhan: { s: "155S .81, 225L .81, 385S 1.55, 455L 1.55, 630S .9, 790S 1", ty: "155S 1.2, 225L 1.2, 395S -2.4, 455L -2.4, 640S .6, 800S 0" },
    no: "60L 0, 195S -.7, 250L -.7, 410S 2.2, 470L 2.2, 650S -.2, 800S 0", mat: "60L 0, 195S 1, 250L 1, 415S -2.6, 475L -2.6, 660S .5, 820S 0",
  }),
};
