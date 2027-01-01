import { spec } from "./_td.mjs";
import { HINH, TO } from "../ky/rect-logout.mjs";
import { khungMem } from "../ky/rect-login.mjs";
import { tenManh } from "../ky/arrow-down-to-line.mjs";
const DUR = 1150;
const K = khungMem(DUR, HINH, {
  khe: "183.333S -1.5, 300L -1.5, 383.333O 2, 666.667L 2, 833.333S -.2, 1000S 0", moi: "50L 0, 200S -1, 300L -1, 366.667O 0, 516.667O 0",
  cPhai: "350L 0, 400O 1.7, 433.333L 1.7, 516.667O 0",
}, { sai: 0.24, khung: { o: "19.5 21", tx: "200S -.5, 300L -.5, 400O 1, 433.333L 1, 550O .7, 633.333L .7, 783.333F 0", ty: "50L 0, 200S -1, 300L -1, 383.333O 0", r: "50L 0, 200S -5, 300L -5, 400O 0, 433.333L 0, 583.333O 13, 633.333L 13, 783.333F -2, 850O -1.5, 966.667S 1, 1066.667S 0" } });
export default {
  y: "Kéo co với cái khe: mũi tên giật ra, đuôi bị kẹp nên thân căng như dây thun rồi bật ngược trở vào đập lưng vào vách trong làm vách phồng lên, lấy đà từ đó bắn vọt hẳn ra ngoài, khung ngã ngửa chênh vênh rồi đổ sập lại, đuôi thò vào chỗ cũ",
  spec: spec(DUR, {
    ...K.bp,
    ...tenManh(DUR, HINH.ten, {
      mui: "200S 2.3, 300S 2.7, 400F -8, 433.333L -8, 533.333O 2.8, 633.333L 2.8, 833.333S -.5, 1000S 0", duoi: "200S -1.6, 300S -1.8, 400F -5.6, 433.333L -5.6, 533.333O 6.9, 633.333L 6.9, 833.333S -.6, 1000S 0",
      cup: "200S 6, 300L 6, 400S 9, 433.333L 9, 533.333O -5, 633.333L -5, 833.333S 0",
    }),
  }, { tron: true }),
  ve: K.ve(TO),
};
