import { vut, veVut } from "../ky/menu-arrow-right.mjs";
import { menu, YT, YD } from "../ky/menu-arrow-left.mjs";
const DUR = 1000;
export default {
  y: "Ba dòng rụt lùi quá lề trái lấy đà, rồi phóng đi như vạch tốc độ: dòng trên vụt ra khỏi bên phải rồi tan, mũi tên vọt hẳn ra ngoài kéo cả thân theo, dòng dưới vụt sau cùng, vệt mới chạy ra dài quá cỡ từ lề trái, mũi tên trôi về",
  spec: menu(DUR, 1,
    { mui: "190S -6, 245L -6, 375F 3.6, 430O 4.9, 535L 4.9, 760G -1, 920G 0", duoi: "190S -3, 270L -3, 410F 8, 465O 10, 530L 10, 770G -1, 930G 0" },
    vut(DUR, "t", YT, { t0: 210, lui: 5.4, le: 3, ra: 12, qua: 4, dai: 1.1 }), vut(DUR, "d", YD, { t0: 305, lui: 5.4, le: 3, ra: 12, qua: 4, dai: 1.1 })),
  ve: veVut,
};
