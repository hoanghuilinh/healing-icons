import { spec } from "./_dung.mjs";
import { to, chong, sauLop } from "./clone.mjs";
// Lá trước vòng xuống góc phải, lá sau vòng lên góc trái, mỗi lá nghiêng ra ngoài: như xoè quanh một gốc ở phía dưới trái.
const T = to("truoc", 11.6667, 2.3333, 10), G = to("giua", 7, 7, 10), S = to("sau", 2.3333, 11.6667, 10);
export default {
  y: "Xoè bài: ba lá chụm khẽ rồi xoè vòng quanh gốc ở góc dưới trái như quạt giấy, giữ một nhịp, chụm đánh xoạch và trải lại thành bậc chéo",
  spec: spec(950, {
    truoc: { o: "16.6667 7.3333", tx: "120S -.9, 340S -2, 470L -2, 620S .5, 790G 0", ty: "120S .9, 340S 8, 470L 8, 620S -.5, 790G 0", r: "120L 0, 340S 24, 380O 25, 470L 25, 610S -3, 760G 0" },
    giua: { o: "12 12", tx: "150L 0, 340S .5, 470L .5, 620G 0", ty: "150L 0, 340S -.5, 470L -.5, 620G 0" },
    sau: { o: "7.3333 16.6667", tx: "120S .9, 340S 1, 470L 1, 620S -.5, 790G 0", ty: "120S -.9, 340S -7.3, 470L -7.3, 620S .5, 790G 0", r: "120L 0, 340S -24, 380O -25, 470L -25, 610S 3, 760G 0" },
  }),
  // Hình gốc Outline: riêng lá giữa màu 2, lá sau màu 1.
  ve: { ...chong([T, G, S], { mau: [1, 0.4, 0.2] }), outline: sauLop([T, G], 0, S.net(1), "v1") + sauLop([T], 0, G.net(2), "v0") + T.net(1) },
};
