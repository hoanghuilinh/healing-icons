import goc, { CAC } from "../ky/three-arrows-up.mjs";
import { doiTen } from "../ky/three-arrows-left.mjs";
export default {
  y: "Tên lửa có hai tầng đẩy: cả ba nhún sâu xuống bệ rồi cùng vọt lên một khối, lên cao thì hai tầng hai bên nhả ra, đổ nghiêng văng sang hai phía rồi rơi xuống trước sau một nhịp, còn mũi giữa nhẹ bớt phóng tiếp ra ngoài khung, rồi cả ba lần lượt đáp về bệ, nhún một cái",
  spec: doiTen(1000, CAC, {
    g: { mui: "145S -2, 175L -2, 340S 3, 370S 3.4, 500O 6.1, 620L 6.1, 870S -.5, 970S 0", duoi: "145S -2, 175L -2, 340S 3, 370S 3.5, 515O 7, 620L 7, 870S -.5, 970S 0", cup: "145S -9, 285S 15, 470L 15, 620S -8, 820S 0" },
    t: { mui: "145S -2, 175L -2, 340S 3, 375S 3.4, 625S -2, 830S 0.35, 940S 0", duoi: "145S -2, 175L -2, 340S 3, 375S 3.4, 625S -2, 830S 0.35, 940S 0", lech: "340L 0, 520S -4.6, 580S -4.5, 830S 0", nghieng: "340L 0, 520S -21, 580S -20, 810S 3, 930S 0", cup: "145S -9, 280S 16, 365L 16, 520S -8, 740S 0" },
    p: { mui: "145S -2, 175L -2, 340S 3, 375S 3.4, 665S -2, 870S 0.35, 980S 0", duoi: "145S -2, 175L -2, 340S 3, 375S 3.4, 665S -2, 870S 0.35, 980S 0", lech: "340L 0, 560S 4.6, 620S 4.5, 870S 0", nghieng: "340L 0, 560S 21, 620S 20, 850S -3, 970S 0", cup: "145S -9, 280S 16, 365L 16, 560S -8, 780S 0" },
  }),
  ve: goc.ve,
};
