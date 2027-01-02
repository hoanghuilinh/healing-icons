import { doiTen, veDoi } from "./three-arrows-left.mjs";
const dung = (x, y) => ({ chop: [x, y], canh: [[x - 3, y + 3], [x + 3, y + 3]], duoi: [x, 20.3333] });
export const CAC = { g: dung(12, 3.6667), t: dung(5.6667, 13.6667), p: dung(18.3333, 9.6667) };
export default {
  y: "Tên lửa có hai tầng đẩy: cả ba nhún xuống bệ rồi cùng bay lên một khối, hết đà thì hai tầng hai bên nhả ra, ngả mình sang hai phía rơi xuống trước sau một nhịp, còn mũi giữa nhẹ bớt vọt tiếp lên cao, rồi cả ba đáp về bệ",
  spec: doiTen(900, CAC, {
    g: { mui: "130S -1, 155L -1, 300S 1.3, 325S 1.5, 440O 2.5, 560L 2.5, 780S -.25, 870S 0", duoi: "130S -1, 155L -1, 300S 1.3, 325S 1.6, 450O 3.3, 560L 3.3, 780S -.25, 870S 0", cup: "130S -6, 250S 12, 420L 12, 560S -5, 740S 0" },
    t: { mui: "130S -1, 155L -1, 300S 1.3, 330S 1.5, 535S -1.1, 740S 0.2, 840S 0", duoi: "130S -1, 155L -1, 300S 1.3, 330S 1.5, 535S -1.1, 740S 0.2, 840S 0", lech: "300L 0, 440S -2.1, 520S -2.1, 740S 0", nghieng: "300L 0, 450S -18, 510S -17, 720S 2, 840S 0", cup: "130S -6, 250S 13, 320L 13, 450S -6, 660S 0" },
    p: { mui: "130S -1, 155L -1, 300S 1.3, 330S 1.5, 570S -1.1, 775S 0.2, 875S 0", duoi: "130S -1, 155L -1, 300S 1.3, 330S 1.5, 570S -1.1, 775S 0.2, 875S 0", lech: "300L 0, 475S 2.1, 555S 2.1, 775S 0", nghieng: "300L 0, 485S 18, 545S 17, 755S -2, 875S 0", cup: "130S -6, 250S 13, 320L 13, 485S -6, 695S 0" },
  }),
  ve: veDoi(CAC),
};
