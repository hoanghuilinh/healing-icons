import { spec, net } from "./_dung.mjs";
import { veLop } from "./layers-minus.mjs";
const DUR = 900;
export default {
  y: "Dấu cộng vặn ngược rồi xoay bật một phần tư vòng, hút mép trái lớp trên bay bổng lên quanh góc phải, lớp dưới bị kéo theo trễ hơn, rồi lớp trên đậu xuống chồng khít",
  spec: spec(DUR, {
    dau: { o: "19.6667 4.3333", deu: 90, r: "140O -30, 170L -30, 375S 95, 540G 89, 690G 90", s: "140O .78, 170L .78, 280S 1.05, 375G 1, 540G .97, 690G 1", tx: "2L -.16, 170L -.16, 280S -.3, 375G -.16, 897L -.16, 899L 0", ty: "2L .16, 170L .16, 280S .3, 375G .16, 897L .16, 899L 0" },
    // Bay lên dưới dấu cộng nên lớp trên vừa lên vừa dẹt đi như tờ giấy lướt: đáy lên 2,6 mà cạnh trên vẫn cách dấu.
    tren: { o: "12 12.8333", ty: "150O .8, 235L .8, 450S -1.6, 520L -1.6, 690F .35, 820O 0", tx: "235L 0, 450S -.75, 520L -.75, 690F 0", sy: "150O 1.04, 235L 1.04, 450S .82, 520L .82, 690F 1.02, 820O 1", r: "235L 0, 450S 3, 520L 3, 690F 0" },
    duoi: { o: "12 23.3333", ty: "150O .35, 235L .35, 340O .45, 520S -.6, 580L -.6, 700F .4, 830O 0" },
  }),
  ve: veLop((c) => net("dau", "M19.6667 1V7.6667M23 4.3333H16.3333", c)),
};
