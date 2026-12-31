import { spec, net } from "./_dung.mjs";
import { veBaO } from "./grid-plus.mjs";
const CONG = "M17.3333 13.6667V20.3333M20.6667 17H14";
// Ô tròn như hòn bi: văng ra theo đường cong (hai trục lệch nhịp), rơi về chỗ thì nẩy ra lại một cái nhỏ, không lún qua chỗ nghỉ như ô vuông.
const vang = (t, x, tre = 0) => `${t}L 0, ${t + 150 + tre}S ${x}, ${t + 185 + tre}L ${x}, ${t + 340}F 0, ${t + 420}O ${(x * 0.3).toFixed(2)}, ${t + 510}F 0`;
export default {
  y: "Dấu cộng thu lại vặn ngược, bật to xoay một phần tư vòng làm ba ô tròn văng ra như ba hòn bi, rơi về chỗ và nẩy nhẹ một cái, ô chéo sau cùng",
  spec: spec(860, {
    dau: { o: "17.3333 17", deu: 90, r: "150O -28, 180L -28, 420S 97, 600G 88.5, 740G 90", s: "150O .84, 180L .84, 290F 1.05, 400O 1.2, 440L 1.2, 610G .97, 750G 1", tx: "180L 0, 400S -.5333, 440L -.5333, 610G .0667, 750G 0", ty: "180L 0, 400S -.5333, 440L -.5333, 610G .0667, 750G 0" },
    doc: { o: "17.3333 6.6667", ty: vang(235, -2.1333), tx: vang(235, 1.2, 40) },
    ngang: { o: "6.6667 17.3333", tx: vang(235, -2.1333), ty: vang(235, 1.2, 40) },
    cheo: { o: "6.6667 6.6667", tx: vang(295, -1.8667), ty: vang(295, -1.8667) },
  }, { tron: true }),
  ve: veBaO((c) => net("dau", CONG, c), { o: "tron" }),
};
