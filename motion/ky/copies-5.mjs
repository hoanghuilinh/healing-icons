import { spec } from "./_dung.mjs";
import { to, chong } from "./clone.mjs";
const W = 11.3333;
export default {
  y: "Lò xo xuống bậc thang: tờ trước chúi xuống góc phải, tờ giữa đổ nhào theo rơi dồn vào lưng nó, tờ cuối đổ nốt, mỗi lần một cú nhún, rồi lò xo bung ngược lên trả từng tờ về bậc",
  spec: spec(1000, {
    truoc: { o: "16 22.6667", sy: "110S .92, 220G 1, 290L 1, 340O .88, 400L .92, 440L .92, 490O .8, 530L .8, 660S 1.05, 800G 1", sx: "290L 1, 340O 1.03, 440L 1.03, 490O 1.06, 530L 1.06, 660S 1" },
    giua: { o: "12 17.6667", tx: "130L 0, 290S 4, 575L 4, 720S -.5, 850G 0", ty: "130L 0, 205O -1.6, 290F 1.1, 340O 2.2, 400L 2, 440L 2, 490O 3.3, 575L 3.3, 720S -.5, 850G 0", r: "130L 0, 215S 11, 290F 0" },
    sau: { o: "8 13.6667", tx: "230L 0, 440S 8, 530L 8, 695S -.5, 890G 0", ty: "230L 0, 330O -.35, 440F 2.9, 490O 4.4, 530L 4.4, 695S -.5, 890G 0", r: "230L 0, 340S 12, 440F 0" },
  }),
  ve: chong([to("truoc", 10.3333, 10.3333, W), to("giua", 6.3333, 6.3333, W), to("sau", 2.3333, 2.3333, W)], { mau: [1, 0.4, 0.2] }),
};
