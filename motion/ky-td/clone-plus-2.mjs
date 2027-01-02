import { spec } from "./_td.mjs";
import goc from "../ky/clone-plus-2.mjs";
// Từ 455 ms bóng trùng hẳn tờ trước, nên hai dãy mốc dùng chung phần đuôi.
const T = "520O 4.7, 560L 4.7, 740G -.5, 900G 0", S = "110O .8, 270G -.3, 355L -.3, 455F -2.4, 520O -4.7, 560L -4.7, 740G .5, 900G 0", dau = "110O -.8, 270G .3, 355L .3, 455F 2.4, ", vach = "110O -.8, 270G -4.9667, 355L -4.9667, 392F -5.22, 455G 2.4, ", quay = "455L 0, 530O 9, 560L 9, 740G -2, 900G 0";
export default {
  y: "Phân bào: cạnh trong của tờ trước chạy lên nuốt trọn tờ sau, dấu cộng trôi vào giữa khối, khối căng dài tới khi đứt hẳn thành hai tờ văng rời nhau, mỗi tờ lật nghiêng một phía, rồi trôi lại gần và chồng mép như cũ",
  spec: spec(1000, {
    truoc: { o: "14.3333 14.3333", tx: dau + T, ty: dau + T, r: quay }, sau: { o: "9.6667 9.6667", tx: S, ty: S, r: quay },
    m: { o: "14.3333 14.3333", tx: "110O -.8, 270G -5, 355L -5, 392F -5.6, 455G 2.4, " + T, ty: "110O -.8, 270G -5, 355L -5, 392F -5.6, 455G 2.4, " + T, r: quay },
    vach: { o: "14.3333 14.3333", tx: vach + T, ty: vach + T, r: quay },
    cong: { o: "14.3333 14.3333", tx: "110O -.8, 280G -2.3333, 305L -2.3333, 425G 1.9, 455L 2.4, " + T, ty: "110O -.8, 280G -2.3333, 305L -2.3333, 425G 1.9, 455L 2.4, " + T, r: quay },
  }, { tron: true }),
  ve: goc.ve,
};
