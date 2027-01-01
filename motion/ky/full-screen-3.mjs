import { H as O } from "./full-screen-2.mjs";
import { manKhung, veManKhung } from "./full-screen.mjs";
export const H = { ...O, man: [7.6667, 16.3333, 9, 15], du: 21 };
/** Ti vi cũ. ngang, cao: cạnh màn nới ra; gx, gy: góc khung bị đẩy ngang, đẩy dọc. */
export const tiVi = (dur, { ngang, cao, gx, gy, xoay }) => {
  const am = (s) => s.split(",").map((m) => { const [a, v] = m.trim().split(" "); return `${a} ${-v}`; }).join(", "), [nx, ny] = [am(gx), am(gy)], nr = xoay && am(xoay);
  return manKhung(dur, H, [{ x: nx, y: ny, r: xoay }, { x: gx, y: ny, r: nr }, { x: gx, y: gy, r: xoay }, { x: nx, y: gy, r: nr }], { trai: ngang, phai: ngang, tren: cao, duoi: cao });
};
export default {
  y: "Ti vi đời cũ: hình dẹt phụt thành một vạch ngang rồi vạch co ngắn lại, bật nguồn thì vạch loé dài ra hai bên, rồi hình bung mở lên xuống thành màn rộng quá cỡ hất bốn góc khung giãn ra, hình rung một cái rồi yên",
  spec: tiVi(940, {
    ngang: "110L 0, 185O -2.9, 230L -2.9, 320O 3.6, 520L 3.6, 675G -.4, 815G 0", cao: "125F -3, 325L -3, 450S 4, 520S 3.7, 675G -.5, 815G 0",
    gx: "140S -.8, 255L -.8, 325O 2.35, 520L 2.35, 685G -.3, 825G 0", gy: "140S -.3, 411L -.3, 475O 1.6, 520L 1.6, 685G -.4, 825G 0",
  }),
  ve: veManKhung(H),
};
