import { spec } from "./_td.mjs";
import goc, { bepMui, DON, hamMoc, hinhTam, tamGiac } from "../ky/caret-down.mjs";
const T = hinhTam(0, DON), D = 1000;
export default {
  y: "Tam giác được tung nghiêng lên cao, rơi cắm mũi xuống đất, mũi lún bẹp, cả khối nặng chao và lăn đầu mũi hẳn sang phải như con quay sắp đổ rồi gượng đứng lại",
  spec: spec(D, tamGiac(D, T, "t", { o: "12 18.231", r: "200S -15, 340F -5, 365L -4, 575S 18, 605L 18, 800S -5, 950G 0", tx: "200S -1.6, 340F -.6, 365L -.6, 575S 2.8, 605L 2.8, 800S -.6, 950G 0", ty: "200S -7.3, 340F 0" },
    bepMui({ sau: hamMoc("338L 0, 390O 2.4, 510S -.4, 620G 0", D), xoe: hamMoc("338L 0, 390O .8, 510S -.15, 620G 0", D) }), [337, 621]), { tron: true }),
  ve: goc.ve,
};
