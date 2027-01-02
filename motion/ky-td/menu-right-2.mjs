import { duiTrong } from "../ky/menu-right-2.mjs";
const { spec, ve } = duiTrong(1000, {
  dui: { r: "110S -7, 266F 21, 284L 21, 466F -21, 484L -21, 650S 7, 805S -2.5, 940S 0", ty: "110S .4, 266F -1, 284L -1, 466F 1, 484L 1, 650S 0" },
  tren: { ty: "284L 0, 405O -5.9, 575S 1, 710S -.4, 830S 0", r: "284L 0, 405O 9, 575S -3, 710S 0" },
  duoi: { ty: "484L 0, 605O 5.9, 770S -1, 880S .3, 975S 0", r: "484L 0, 605O -9, 770S 3, 890S 0" },
});
export default {
  y: "Dùi trống giữa hai mặt trống: vạch ngắn nhún chóp xuống lấy đà, vung lên gõ vạch trên bật tung khỏi nóc khung, dội xuống gõ vạch dưới văng quá đáy khung, rồi lắc nhỏ dần về giữa",
  spec, ve,
};
