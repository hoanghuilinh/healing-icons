import { spec } from "./_td.mjs";
import goc, { conTro } from "../ky/chat-task.mjs";
const DUR = 1000;
export default {
  y: "Con trỏ nháy hai nhịp trong lúc dấu nhắc lùi lại, rồi dấu nhắc giật lên một dòng kéo cả bong bóng lao tới trước và chúi mũi, con trỏ quét dài ra thành cả dòng lệnh, bong bóng lăn ngược về chỗ thì dòng thu lại và dấu nhắc rơi xuống",
  spec: spec(DUR, {
    bong: { o: "12 12", r: "60G 0, 300S -4, 325L -4, 490O 17, 600G 16, 755S -5, 880G 1.2, 980G 0", tx: "60G 0, 300S -.8, 325L -.8, 490O 3.3, 600G 3.2, 755S -.5, 880G .1, 970G 0", ty: "325L 0, 490O -.8, 600G -.8, 755S 0" },
    nhac: { o: "9.3333 12.3333", up: "bong", tx: "60G 0, 290S -1.2, 325L -1.2, 475O 1.6, 600G 1.6, 745G -.25, 900G 0", ty: "325L 0, 475O -2.8, 600G -2.8, 745F .6, 900G 0" },
    ...conTro(DUR, { nhay: [[50, 125], [200, 275]], tach: 300, keo: [[350, "L", 0], [520, "O", 1], [605, "G", 1], [765, "G", -0.04], [900, "G", 0]], xa: 6, phai: 0.5, ha: 0.8 }),
  }, { tron: true }),
  ve: goc.ve,
};
