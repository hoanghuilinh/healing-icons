import { spec } from "./_td.mjs";
import goc, { congGiay, hatHinh } from "../ky/design-file-plus.mjs";
const DUR = 960;
export default {
  y: "Dấu cộng vặn ngược thu nhỏ rồi bật vọt ra ngoài góc xoay nửa vòng, đẩy đáy tờ giấy đánh hẳn sang trái như tờ giấy treo trên đinh, ba hình trên giấy bị hất văng ra xa dấu lần lượt: vuông lăn ngược, tròn bóp lại rồi phồng, tam giác bật nghiêng, rồi tờ giấy đung đưa về chỗ",
  spec: spec(DUR, {
    ...congGiay(DUR, {
      r: "150S -40, 190L -40, 530S 187, 680G 177.5, 830G 180", s: "150O .82, 190L .82, 400O 1.2, 480L 1.2, 650G .95, 810G 1", tx: "150O -.4, 190L -.4, 400O .5, 480L .5, 660G -.1, 810G 0", ty: "150O -.4, 190L -.4, 400O 1.2, 480L 1.2, 660G -.2, 810G 0",
    }, { o: "10.6667 2.3333", r: "235L 0, 430O 13, 485L 13, 680G -3.5, 850G 0", tx: "235L 0, 430O -.4, 485L -.4, 680G 0" }, [125, 690, 830, 1.5]),
    ...hatHinh(265, { tre: 50, n: 1.2, lac: 32, dai: 1.1 }),
  }, { tron: true }),
  ve: goc.ve,
};
