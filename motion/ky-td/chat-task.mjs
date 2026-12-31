import { spec } from "./_td.mjs";
import goc, { conTro } from "../ky/chat-task.mjs";
const DUR = 910;
export default {
  y: "Con trỏ nháy hai nhịp trong lúc dấu nhắc lùi lại, rồi dấu nhắc giật lên một dòng kéo cả bong bóng lao tới trước và chúi mũi, con trỏ dài gấp đôi thành dòng lệnh vừa gõ, bong bóng lăn ngược về chỗ thì dòng thu lại và dấu nhắc rơi xuống",
  spec: spec(DUR, {
    bong: { o: "12 12", r: "190S -3, 215L -3, 385O 9.5, 505G 9, 665S -3.5, 790G .8, 890G 0", tx: "190S -.9, 215L -.9, 385O 3.4, 505G 3.3, 665S -.6, 790G .1, 885G 0", ty: "215L 0, 385O -.7, 505G -.7, 665S 0" },
    nhac: { o: "9.3333 12.3333", up: "bong", tx: "190S -1.2, 215L -1.2, 365O .4, 505G .4, 655G -.25, 805G 0", ty: "215L 0, 365O -2.4, 505G -2.4, 655F .6, 805G 0" },
    ...conTro(DUR, { nhay: [[15, 70], [125, 180]], tach: 200, keo: [[240, "L", 0], [410, "O", 1], [510, "G", 1], [675, "G", -0.04], [810, "G", 0]], xa: 2.9, phai: 0.75, ha: 0.4 }),
  }, { tron: true }),
  ve: goc.ve,
};
