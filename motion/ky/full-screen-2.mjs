import { manKhung, veManKhung } from "./full-screen.mjs";
export const H = { khung: [3.6667, 20.3333, 3.6667, 20.3333], man: [7.6667, 16.3333, 7.6667, 16.3333] };
/** Ô vuông là núm vặn: quay cả ô, bốn góc khung cùng ra, cùng xoay. */
export const van = (dur, ra, r, xoay) => manKhung(dur, H, Array(4).fill({ ra, r: xoay }), { r });
export default {
  y: "Ô vuông là núm vặn két sắt: vặn lùi vài độ, bốn góc khung siết vào, rồi ô vặn phắt một phần tư vòng, bốn đỉnh quệt vào khung hẩy bốn góc văng xoay ra, ô khớp nấc thì bốn góc sập về khoá lại",
  spec: van(900, "150S -.55, 195L -.55, 240S -.85, 249L -.85, 341O 1.8, 455L 1.8, 560F -.35, 620O -.2, 760G 0", "150S -12, 180L -12, 418G 93, 488S 90", "249L 0, 341O 7, 440L 7, 560F 0"),
  ve: veManKhung(H, false),
};
