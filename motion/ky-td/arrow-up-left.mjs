import { spec } from "./_td.mjs";
import goc, { HINH } from "../ky/arrow-up-left.mjs";
import { tenManh } from "../ky/arrow-down-to-line.mjs";
const DUR = 1150;
export default {
  y: "Que diêm quẹt hai lần: lần đầu quẹt nhẹ bị trượt, khựng lại, giơ đầu cao hơn rồi miết mạnh một đường dài xuống bên trái, thân oằn cong, hất phắt đầu ra ngoài góc trên trái, cánh bùng xoè phập phồng như ngọn lửa, rồi lùi về",
  spec: spec(DUR, {
    ...tenManh(DUR, HINH, {
      mui: "120S -4, 220S -4.4, 360S -6.2, 480S -6.6, 505L -6.6, 605F 4.2, 655O 5.6, 760L 5.6, 980S -.8, 1110S 0", duoi: "120S .6, 505L .6, 630F 4.4, 760L 4.4, 990S -.6, 1110S 0",
      nghieng: "120S 6, 135L 6, 220F 0, 245L 0, 370S 12, 385L 12, 490F 1, 505L 1, 620S -6, 725S 4, 835S -2, 945S 0", uon: "135L 0, 220F -8, 245L -8, 370S 0, 385L 0, 490F -26, 505L -26, 620S 22, 725S -10, 835S 5, 945S 0", ngang: "135L 0, 220F -1, 245L -1, 370S 0, 385L 0, 490F -3.2, 505L -3.2, 620S 3.6, 725S -1.7, 835S .8, 945S 0",
      cup: "140L 0, 215S 6, 300S 0, 390L 0, 480S 10, 510L 10, 595F 12, 670O -12, 740S -3, 810S -9, 980S 3, 1110S 0",
    }, HINH.dai),
  }, { tron: true }),
  ve: goc.ve,
};
