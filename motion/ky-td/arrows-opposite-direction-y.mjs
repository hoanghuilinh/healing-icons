import goc, { rongRoc } from "../ky/arrows-opposite-direction-y.mjs";
export default {
  y: "Một sợi dây vắt qua ròng rọc: tên phải lao xuống thật sâu, kéo dây sang mình nên thân dài hết cỡ còn tên trái bị rút ngắn, rồi tên trái vọt lên cao giành lại dây, dây trượt nhẹ và cân bằng",
  spec: rongRoc(960,
    { mui: "110O 1, 150L 1, 330G -2, 380L -2, 570G 5.3, 625L 5.3, 810G -.6, 940G 0", duoi: "110O -1.6, 150L -1.6, 330G 2.9, 380L 2.9, 570G -6.8, 625L -6.8, 810G .6, 940G 0" },
    { mui: "110O -1.2, 295G 4.7, 360L 4.7, 580G -2, 625L -2, 810G .6, 940G 0", duoi: "110O 1.2, 295G -6.6, 360L -6.6, 580G 2.9, 625L 2.9, 810G -.6, 940G 0" }),
  ve: goc.ve,
};
