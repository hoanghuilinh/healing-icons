import { manKhung, veManKhung } from "./full-screen.mjs";
export const H = { khung: [3.6667, 20.3333, 3.6667, 20.3333], man: [7.6667, 16.3333, 7.6667, 16.3333], du: 13 };
/** Ô vuông là núm vặn: quay cả ô, bốn góc khung cùng ra, cùng xoay; no: bốn cạnh ô cùng nở. */
export const van = (dur, ra, r, xoay, no) => manKhung(dur, H, Array(4).fill({ ra, r: xoay }), { r, trai: no, phai: no, tren: no, duoi: no });
export default {
  y: "Ô vuông là núm vặn két sắt: vặn lùi vài độ, bốn góc khung siết vào, rồi ô vặn phắt một phần tư vòng, bốn đỉnh quệt vào khung hẩy bốn góc văng xoay ra, ô khớp nấc thì nở bung ra lấp đầy khung, rồi thu về, bốn góc sập lại",
  spec: van(980, "150S -.55, 195L -.55, 240S -.85, 249L -.85, 341O 1.8, 600L 1.8, 735S -.35, 860G 0", "150S -12, 180L -12, 418G 93, 488S 90", "249L 0, 341O 7, 420L 7, 520S 0", "410L 0, 535O 2.9, 595L 2.9, 725S -.4, 850G 0"),
  ve: veManKhung(H),
};
