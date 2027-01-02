import { hopCaret, D, roi } from "../ky/square-caret-down.mjs";
export default {
  y: "Giọt nước nặng: tam giác rịn lên một chút rồi trĩu dài ra, đứt rơi nhanh dần, nện đáy hộp võng xuống, cả hộp tụt khỏi khung, rồi hộp thun bật lên hất giọt nước sóng sánh, nhún thêm một cái nhỏ rồi lặng",
  ...hopCaret(1000, D, {
    h: { ty: "150S -.3, 332L 0, 438S 4.7, 460L 4.7, 645S -1.6, 800S .5, 930G 0" }, duoi: "326L 0, 400O 1.5, 455L 1.5, 590S -.5, 740S 0",
  }, {
    o: "12 15.315", ty: `130S -1.2, 212S -.7, ${roi(212, -0.7, 335, 3)}, 405O 4.55, 455L 4.55, 645S -1.3, 800S .5, 930G 0`,
    sy: "130S 1.05, 212S 1.2, 315L 1.16, 410O .76, 455L .76, 575S 1.18, 710S .92, 850G 1", sx: "130S .96, 212S .86, 315L .89, 410O 1.25, 455L 1.25, 575S .87, 710S 1.07, 850G 1",
  }, 0.16),
};
