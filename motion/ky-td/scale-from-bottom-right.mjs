import { keoGoc } from "../ky/scale-from-bottom-right.mjs";
export default {
  y: "Kéo góc cửa sổ: ô ở góc dưới phải co lại một chút, rồi góc đỉnh bị kéo chéo lên trái từng nấc, nấc một, nấc hai, khựng lại, nấc ba mạnh nhất lôi cả hai cạnh xa của khung ra hẳn ngoài, rồi tuột tay, ô bật về góc, khung sập theo sau",
  ...keoGoc(1040, "duoi phai", {
    rong: "120S -1.5, 145L -1.5, 245G 3.2, 315L 3.2, 410G 6.5, 475L 6.5, 620G 12, 715L 12, 885S -.8, 985S 0", nac: [0.45, 0.45],
    kNgang: "619L 0, 620L 5.9, 735L 5.9, 915S -.5, 1000S 0",
  }),
};
