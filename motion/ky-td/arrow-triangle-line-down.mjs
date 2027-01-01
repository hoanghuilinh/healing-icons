import { spec } from "./_td.mjs";
import goc, { HINH, tamGiac } from "../ky/arrow-triangle-line-down.mjs";
const DUR = 1200;
// Mặt đất ở khoảng 3,6 đơn vị dưới đỉnh lúc nghỉ: lần đập đầu mui = bep + 3,5.
export default {
  y: "Đầu tam giác nhấc cao rồi rơi nặng xuống dưới khung, đập đất bẹp dí, cả mũi tên nẩy tung lên khỏi mặt đất nghiêng người trên không, rơi xuống nhún thêm một cái nhỏ rồi đứng thẳng",
  spec: spec(DUR, tamGiac(DUR, HINH, {
    mui: "180S -4.2, 205L -4.2, 325F 2.4, 380O 6.3, 415L 6.3, 520O -1.2, 690S 0, 790L 0, 850O 1.3, 980S -.3, 1120S 0", duoi: "180S -1.6, 260L -1.6, 375F 3, 425O 4.4, 540S -.6, 690S 0, 800L 0, 875O 1.2, 1000S -.3, 1130S 0",
    bep: "180S -.8, 205L -.8, 325F -1.3, 380O 2.8, 415L 2.8, 510O -1.1, 690S -.3, 790L -.3, 850O 1.4, 980S -.3, 1120S 0", phinh: "180S 0, 325F -.7, 380O 1.7, 415L 1.7, 510O -.5, 690S 0, 790L 0, 850O .8, 980S -.1, 1120S 0",
    y: "415L 0, 580O -3.6, 620L -3.6, 790F .1, 1000S 0", nghieng: "415L 0, 600S 11, 790S -2, 940S 0",
  }, { tam: 2 }), { tron: true }),
  ve: goc.ve,
};
