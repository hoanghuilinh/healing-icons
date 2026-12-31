import { spec } from "./_td.mjs";
import goc, { troBia } from "../ky/folder-pointer.mjs";
const DUR = 1020;
export default {
  y: "Con trỏ lùi hẳn ra ngoài góc, ngả người lấy đà rồi lao vút vào bấm một nhát, tấm bìa lún tụt xuống như phím bấm, nhả ra thì bìa nảy khỏi chỗ há toang miệng như vừa được mở, rồi sập lại nằm yên",
  spec: spec(DUR, troBia(DUR, {
    con: { o: "14.4 14.4", tx: "185S 2.3, 230L 2.3, 375F -2.2, 455O -2.6, 490L -2.6, 665G .8, 830G 0", ty: "185S 2.3, 230L 2.3, 375F -.5, 455O -.6, 490L -.6, 665G .8, 830G 0", s: "185S 1.05, 230L 1.05, 370F 1.06, 455O .92, 490L .92, 650G 1.05, 810G 1", r: "185S 9, 230L 9, 375F -1, 490L -1, 670G 3, 830G 0" },
    than: { o: "11 10", s: "362L 1, 455O .86, 490L .86, 650G 1.05, 800G 1", ty: "362L 0, 455O .3, 490L .3, 655G -1.6, 830F 0, 890O .3, 980G 0", r: "362L 0, 455O 2, 490L 2, 660G -4, 830F 0" },
    lung: { sy: "500L 1, 665O 1.14, 710L 1.14, 850F .96, 950G 1" },
    truoc: { sy: "540L 1, 675O .86, 710L .86, 850F 1.04, 950G 1" },
  }), { tron: true }),
  ve: goc.ve,
};
