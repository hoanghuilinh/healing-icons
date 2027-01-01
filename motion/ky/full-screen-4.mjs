import { manKhung, veManKhung } from "./full-screen.mjs";
export const H = { khung: [3.6667, 20.3333, 3.6667, 20.3333], man: [9, 15, 9, 15], du: 2 };
/** Ô là quả bóng nẩy chéo giữa hai góc. o: mốc dời của ô (cùng số cho hai trục); g0, g2: góc trên trái, dưới phải bị tông ra; ben: hai góc còn lại bị lôi theo; r0, r2: góc bị tông ngả. */
export const nay = (dur, { o, g0, g2, ben, r0, r2, r }) => manKhung(dur, H, [{ ra: g0, r: r0 }, ben[0], { ra: g2, r: r2 }, ben[1]], { x: o, y: o, r });
export default {
  y: "Ô vuông là quả bóng của màn hình chờ: lùi lấy đà, phóng chéo lên tông văng góc trên trái, bật ngược qua cả khung tông văng góc dưới phải, rồi nẩy về giữa, hai góc kia rung theo",
  spec: nay(900, {
    o: "120S 1.1, 132L 1.1, 172S .8, 232L -2.85, 242L -2.85, 412L 3.1, 422L 3.1, 590O -.35, 740G 0",
    g0: "125S -.3, 236L -.3, 302O 2.3, 345L 2.3, 510G -.3, 660G 0", g2: "416L 0, 484O 2.3, 525L 2.3, 690G -.3, 820G 0",
    ben: [{ x: "230L 0, 300O -.6, 410G .2, 480O .7, 660G 0", y: "230L 0, 300O -.6, 410G .2, 480O .7, 660G 0" }, { x: "230L 0, 300O -.6, 410G .2, 480O .7, 660G 0", y: "230L 0, 300O -.6, 410G .2, 480O .7, 660G 0" }],
  }),
  ve: veManKhung(H, false),
};
