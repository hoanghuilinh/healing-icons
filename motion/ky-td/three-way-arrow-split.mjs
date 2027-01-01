import goc, { no, uon } from "../ky/three-way-arrow-split.mjs";
export default {
  y: "Bông hoa nở: hai cánh bên khép vào nhuỵ, cả bông thụp xuống, rồi cánh trái bung ra cong rủ hẳn sang bên như lá cọ, cánh phải bung theo trễ một nhịp, đầu cánh vẩy sau cùng, nhuỵ giữa vươn vọt khỏi khung, rồi hai cánh nhún nhẹ trở về",
  spec: no(1000, {
    trai: { no: uon([[140, "S", -2.9], [160, "L", -2.9], [385, "G", 14], [490, "S", 12], [640, "L", 12], [865, "S", -1.2], [985, "S", 0]], 13, [1.05, 0.8, 0.85, 0.85, 0.8]), cup: "140S 7, 290S 7, 470S -11, 630S -7, 860S 0" },
    phai: { no: uon([[155, "S", -2.9], [245, "L", -2.9], [465, "G", 14], [565, "S", 12], [665, "L", 12], [875, "S", -1.2], [985, "S", 0]], 13, [1.05, 0.8, 0.85, 0.85, 0.8]), cup: "155S 7, 370S 7, 550S -11, 670S -7, 870S 0" },
  }, { mui: "145S -1.6, 325L -1.6, 535G 4.7, 660L 4.7, 890S -.5, 980S 0", cup: "145S 6, 370L 6, 560S -9, 670L -9, 870S 0" }),
  ve: goc.ve,
};
