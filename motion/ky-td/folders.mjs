import { spec } from "./_td.mjs";
import goc, { haiBia } from "../ky/folders.mjs";
export default {
  y: "Hai tấm bìa dạt ngang và ép sát vào nhau lấy đà, rồi trượt phắt ra: bìa sau vọt lên, bìa trước tụt xuống, vừa đi vừa dịch cho thẳng hàng, hiện trọn hai tấm bìa rời nhau, treo một nhịp rồi khép phập lại, nẩy nhẹ và về chỗ lệch cũ",
  spec: spec(1000, haiBia(1000,
    { tx: "170S -1, 205L -1, 400O 2.6667, 490L 2.6667, 667F .3, 860G 0", ty: "170S .9, 205L .9, 400O -3.4, 490L -3.4, 667F .8, 760O -.5, 900G 0", r: "170S 2, 205L 2, 300S -7, 430O 0, 490L 0, 610S 4, 720O 0", sy: "170S .95, 205L .95, 330O 1.05, 440G 1, 657L 1, 707O .9, 800G 1.03, 920G 1" },
    { tx: "170S 1, 205L 1, 400O -2.6667, 490L -2.6667, 667F -.3, 860G 0", ty: "170S -.9, 205L -.9, 400O 3.4, 490L 3.4, 667F -.8, 760O .5, 900G 0", r: "170S -2, 205L -2, 300S 7, 430O 0, 490L 0, 610S -4, 720O 0", sy: "170S .95, 205L .95, 330O 1.05, 440G 1, 657L 1, 707O .9, 800G 1.03, 920G 1" }, { khe: 3.2, v: 5 }), { tron: true }),
  ve: goc.ve,
};
