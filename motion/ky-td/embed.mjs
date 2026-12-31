import { spec } from "./_td.mjs";
import goc, { cam } from "../ky/embed.mjs";
const DUR = 920;
export default {
  y: "Đầu cắm rút hẳn ra ngoài miệng ổ, hai hàm há toang, rồi đầu cắm phóng thẳng vào lòng ổ, hai hàm ngoạm chặt, cả ổ cắm bị dộng lùi rồi bật về khớp lại",
  spec: spec(DUR, cam(DUR, {
    loi: "50L 0, 240S 6, 290L 6, 415F -1, 460L -1, 610G .4, 770G 0",
    mut: "50L 0, 240S 3.3, 290L 3.3, 415F -1, 460L -1, 610G .4, 770G 0",
    ha: "230S 16, 355L 16, 480F -2.5, 610G .8, 770G 0",
    chuoi: "415L 0, 475O -.6, 510L -.6, 650G 0",
    root: { o: "12 12", tx: "415L 0, 490O -1.9, 530L -1.9, 690G .4, 830G 0" },
  }), { tron: true }),
  ve: goc.ve,
};
