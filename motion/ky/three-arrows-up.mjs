import { doiTen, veDoi } from "./three-arrows-left.mjs";
const dung = (x, y) => ({ chop: [x, y], canh: [[x - 3, y + 3], [x + 3, y + 3]], duoi: [x, 20.3333] });
export const CAC = { g: dung(12, 3.6667), t: dung(5.6667, 13.6667), p: dung(18.3333, 9.6667) };
export default {
  y: "Tên lửa có hai tầng đẩy: cả ba nhún xuống bệ, hai mũi bên ghé vai đẩy mũi giữa cùng bay lên, tới lưng chừng thì nhả ra, ngả mình sang hai bên rơi xuống, còn mũi giữa nhẹ bớt vọt tiếp lên cao, chân rời hẳn đất, rồi cả ba đáp về bệ",
  spec: doiTen(900, CAC, {
    g: { mui: "130S -.8, 155L -.8, 330S 1.2, 460O 2.5, 560L 2.5, 780S -.25, 870S 0", duoi: "130S -1, 165L -1, 330S 2.6, 490O 6, 560L 6, 790S -.3, 880S 0", cup: "130S -6, 260S 12, 440L 12, 560S -5, 740S 0" },
    t: { mui: "130S -1.1, 155L -1.1, 330S 3.8, 385S 4, 590S -.8, 760S .15, 860S 0", duoi: "130S -1.1, 165L -1.1, 340S 3.6, 390S 3.8, 590S -.8, 760S .15, 860S 0", lech: "310L 0, 470S -2, 530S -2, 760S 0", nghieng: "310L 0, 470S -15, 530S -14, 740S 2, 850S 0", cup: "130S -6, 260S 14, 330L 14, 470S -6, 680S 0" },
    p: { mui: "130S -1.1, 155L -1.1, 330S 3.8, 385S 4, 590S -.8, 760S .15, 860S 0", duoi: "130S -1.1, 165L -1.1, 340S 3.6, 390S 3.8, 590S -.8, 760S .15, 860S 0", lech: "310L 0, 470S 2, 530S 2, 760S 0", nghieng: "310L 0, 470S 15, 530S 14, 740S -2, 850S 0", cup: "130S -6, 260S 14, 330L 14, 470S -6, 680S 0" },
  }),
  ve: veDoi(CAC),
};
