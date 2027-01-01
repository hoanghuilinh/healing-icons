import { manKhung, veManKhung } from "./full-screen.mjs";
export const H = { khung: [3.6667, 20.3333, 3.6667, 20.3333], man: [9, 15, 9, 15], du: 4 };
/** Ô là quả bóng nẩy chéo giữa hai góc rồi nở ra ở giữa. o: mốc dời của ô (cùng số cho hai trục); no: mỗi cạnh ô nới ra; g0, g2: góc trên trái, dưới phải bị tông ra; ben: hai góc còn lại bị lôi theo (cùng số cho hai trục), ra: văng xa tâm; r0, r2: góc bị tông ngả.
 * Góc phải bắt đầu văng đúng một mốc lấy mẫu của `khung` (bội của khoảng 16,7 ms), không thì nó rời đi trước khi ô tới. */
export const nay = (dur, { o, no, g0, g2, ben, ra, r0, r2, r }) => manKhung(dur, H, [{ ra: g0, r: r0 }, { x: ben, y: ben, ra }, { ra: g2, r: r2 }, { x: ben, y: ben, ra }], { x: o, y: o, r, trai: no, phai: no, tren: no, duoi: no });
export default {
  y: "Ô vuông là quả bóng của màn hình chờ: lùi lấy đà, phóng chéo lên tông văng góc trên trái, bật ngược qua cả khung tông văng góc dưới phải, rồi về giữa nở to đẩy cả bốn góc dạt ra, xẹp lại thì khung ôm về",
  spec: nay(940, {
    o: "120S 1.1, 130L 1.1, 170S .8, 228L -2.85, 239L -2.85, 410L 3.1, 422L 3.1, 575O -.15, 700G 0", no: "470L 0, 625S 1.25, 665L 1.25, 800G -.15, 890G 0",
    g0: "125S -.3, 235L -.3, 302O 2.3, 345L 2.3, 510G .2, 625S .8, 665L .8, 810G -.2, 900G 0", g2: "419.6L 0, 486O 2.3, 525L 2.3, 640G .8, 665L .8, 810G -.2, 900G 0",
    ben: "235L 0, 302O -.6, 410G .2, 486O .7, 620G 0", ra: "500L 0, 625S .8, 665L .8, 810G -.2, 900G 0",
  }),
  ve: veManKhung(H),
};
