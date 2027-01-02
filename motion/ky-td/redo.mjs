import { vomNhay, veVom } from "../ky/redo.mjs";
const DUR = 1100, B = vomNhay(DUR, {
  mui: "200S -1.45, 216.667L -1.45, 483.333S 0", duoi: "283.333L 0, 516.667S 1.35, 566.667L 1.35, 800S 0", cao: "183.333S -2, 216.667L -2, 350S 7.5, 516.667S 1, 733.333S -1.8, 883.333S .4, 1000S 0", roi: "383.333L 0, 516.667S 7, 566.667L 7, 733.333S -2.6, 883.333S .4, 1000S 0",
  lac: "183.333S 8, 216.667L 8, 333.333S 0, 516.667S 8, 733.333S -14, 883.333S 4, 1000S 0", canh: "150S .15, 383.333L .15, 516.667S 0",
}, 0.3);
export default {
  y: "Cá heo nhảy hẳn khỏi mặt nước: cung rút hết về bên trái lấy đà, rồi cả thân phóng vọt lên cao, đuôi cũng rời chỗ bay theo qua đỉnh vòm, cắm đầu lặn sâu xuống bên phải, rồi mũi ngoi lên và đuôi thả dài trở lại bên trái",
  spec: B.spec, ve: veVom(B.nac),
};
