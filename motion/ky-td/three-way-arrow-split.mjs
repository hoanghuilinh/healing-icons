import goc, { no, uon } from "../ky/three-way-arrow-split.mjs";
export default {
  y: "Bông hoa nở: hai cánh bên khép vào nhuỵ, cả bông thụp xuống, rồi cánh trái bung ra rộng hết cỡ sang ngang, cánh phải bung theo trễ một nhịp, đầu cánh vẩy vểnh lên sau cùng, nhuỵ giữa vươn vọt khỏi khung, rồi hai cánh nhún nhẹ trở về",
  spec: no(1000, {
    trai: { no: uon([[140, "S", -2.6], [160, "L", -2.6], [385, "G", 16.5], [490, "S", 15], [640, "L", 15], [865, "S", -1.6], [985, "S", 0]], 13, [1, 0.5, 0.4, 0.25, -0.35]), cup: "140S 7, 290S 7, 470S -11, 630S -7, 860S 0" },
    phai: { no: uon([[155, "S", -2.6], [245, "L", -2.6], [465, "G", 16.5], [565, "S", 15], [665, "L", 15], [875, "S", -1.6], [985, "S", 0]], 13, [1, 0.5, 0.4, 0.25, -0.35]), cup: "155S 7, 370S 7, 550S -11, 670S -7, 870S 0" },
  }, { mui: "145S -1.6, 325L -1.6, 535G 4.7, 660L 4.7, 890S -.5, 980S 0", cup: "145S 6, 370L 6, 560S -9, 670L -9, 870S 0" }),
  ve: goc.ve,
};
