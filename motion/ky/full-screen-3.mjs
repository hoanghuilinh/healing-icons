import { H as O } from "./full-screen-2.mjs";
import { manKhung, veManKhung } from "./full-screen.mjs";
export const H = { ...O, man: [7.6667, 16.3333, 9, 15], du: 21 };
/** Ti vi cũ. ngang, cao: cạnh màn nới ra; gx, gy: góc khung bị đẩy ngang, đẩy dọc. */
export const tiVi = (dur, { ngang, cao, gx, gy, xoay }) => {
  const am = (s) => s.split(",").map((m) => { const [a, v] = m.trim().split(" "); return `${a} ${-v}`; }).join(", "), [nx, ny] = [am(gx), am(gy)], nr = xoay && am(xoay);
  return manKhung(dur, H, [{ x: nx, y: ny, r: xoay }, { x: gx, y: ny, r: nr }, { x: gx, y: gy, r: xoay }, { x: nx, y: gy, r: nr }], { trai: ngang, phai: ngang, tren: cao, duoi: cao });
};
export default {
  y: "Ti vi đời cũ: hình dẹt phụt thành một vạch ngang rồi vạch co ngắn lại, bật nguồn thì vạch loé dài ra hai bên, rồi hình bung mở lên xuống, cao quá cỡ hất bốn góc khung giãn ra, hình rung một cái rồi yên",
  spec: tiVi(940, {
    ngang: "130L 0, 215O -2.9, 260L -2.9, 345O 2.4, 530L 2.4, 680G -.4, 820G 0", cao: "140F -3, 350L -3, 480S 5.2, 530S 4.8, 680G -.5, 820G 0",
    gx: "160S -.8, 285L -.8, 355O 1.7, 530L 1.7, 690G -.3, 830G 0", gy: "160S -.3, 418L -.3, 490O 2.3, 530L 2.3, 690G -.4, 830G 0",
  }),
  ve: veManKhung(H),
};
