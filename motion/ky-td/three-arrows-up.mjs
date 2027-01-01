import goc, { CAC } from "../ky/three-arrows-up.mjs";
import { doiTen } from "../ky/three-arrows-left.mjs";
export default {
  y: "Tên lửa có hai tầng đẩy: cả ba nhún sâu xuống bệ, hai mũi bên đẩy mũi giữa cùng bay vọt lên, lên cao thì nhả ra, đổ nghiêng văng sang hai bên rồi rơi xuống, còn mũi giữa nhẹ bớt phóng tiếp ra ngoài khung, rồi cả ba lần lượt đáp về bệ, nhún một cái",
  spec: doiTen(1000, CAC, {
    g: { mui: "145S -2, 175L -2, 370S 3.4, 510O 6.1, 620L 6.1, 870S -.5, 970S 0", duoi: "145S -2.4, 190L -2.4, 370S 4, 545O 8.6, 625L 8.6, 885S -.5, 975S 0", cup: "145S -9, 285S 15, 490L 15, 620S -8, 820S 0" },
    t: { mui: "145S -2.2, 175L -2.2, 370S 7, 430S 7.3, 680S -1.6, 860S .3, 960S 0", duoi: "145S -2.2, 185L -2.2, 380S 6.8, 435S 7.1, 680S -1.6, 860S .3, 960S 0", lech: "345L 0, 530S -4.6, 590S -4.5, 850S 0", nghieng: "345L 0, 530S -21, 590S -19, 830S 3, 950S 0", cup: "145S -9, 285S 17, 370L 17, 530S -8, 760S 0" },
    p: { mui: "145S -2.2, 175L -2.2, 370S 7, 430S 7.3, 680S -1.6, 860S .3, 960S 0", duoi: "145S -2.2, 185L -2.2, 380S 6.8, 435S 7.1, 680S -1.6, 860S .3, 960S 0", lech: "345L 0, 530S 4.6, 590S 4.5, 850S 0", nghieng: "345L 0, 530S 21, 590S 19, 830S -3, 950S 0", cup: "145S -9, 285S 17, 370L 17, 530S -8, 760S 0" },
  }),
  ve: goc.ve,
};
