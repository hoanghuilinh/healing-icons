import { spec } from "./_td.mjs";
import { vai } from "../ky/bookmark-check.mjs";
import goc from "../ky/bookmark-plus.mjs";
const DUR = 980;
export default {
  y: "Dấu cộng vặn ngược thu nhỏ lấy đà làm đuôi dải vải khép chụm lại, rồi bật to xoay nửa vòng, sức xoay hất tung hai mũi đuôi én xoè rộng sang hai bên như vạt váy đang quay, đuôi khép quá vào và chùng xuống rồi rủ thẳng",
  spec: spec(DUR, {
    ...vai(DUR, {
      xoe: "150O -2.6, 200L -2.6, 485G 5.6, 540L 5.6, 720G -1.9, 850G .3, 950G 0",
      rut: "150O 1.2, 200L 1.2, 485G -2.1, 540L -2.1, 720G 2.4, 850G -.2, 950G 0",
      sau: "150O -1.4, 200L -1.4, 485G 1.3, 540L 1.3, 720G -1.2, 850G .2, 950G 0",
    }),
    dau: { o: "12 9.6667", up: "vai", deu: 90, r: "150O -40, 200L -40, 530S 189, 690G 178, 830G 180", s: "150O .8, 200L .8, 420O 1.18, 525L 1.18, 690G .94, 830G 1" },
  }, { tron: true }),
  ve: goc.ve,
};
