import { spec, doc, ghi } from "./_td.mjs";
import goc from "../ky/mug.mjs";
const DUR = 980, RAD = Math.PI / 180, LEN = 540, CHAM = 715;
// Gốc ở giữa cốc. Cốc cứng: độ cao tính từ mép đế thấp nhất tới mặt bàn, nên chạm bàn bằng đúng mép đang nghiêng rồi mới đứng phẳng.
// Lúc đặt xuống, góc dựng lại và độ cao cùng chạy một nhịp rơi nhanh dần.
const len = doc("r", `130S 4.5, 410G -46, ${LEN}S -54`, DUR), dat = doc("r", `1L -5, 42S 0, 105S 2.2, 205G 0`, DUR), nhac = doc("ty", `130L 0, 290S 2, 430S 1.6, ${LEN}S 1.8`, DUR);
const roi = (t) => ((t - LEN) / (CHAM - LEN)) ** 1.9;
const r = (t) => (t < LEN ? len(t) : t < CHAM ? -54 + 49 * roi(t) : dat(t - CHAM + 1)), cao = (t) => (t < LEN ? nhac(t) : t < CHAM ? 1.8 * (1 - roi(t)) : 0);
const lun = (a) => 9.3333 * Math.cos(a * RAD) + 6.1 * Math.abs(Math.sin(a * RAD)) - 9.3333;
export default {
  y: "Cốc ngả nhẹ ra sau, được nhấc khỏi bàn đưa về phía người uống, dốc nghiêng hẳn uống một hớp sâu, rồi đặt phịch xuống bằng mép đế, đứng phẳng lại và chao nhẹ",
  spec: spec(DUR, { root: { o: "10.6667 12", r: ghi(r, DUR), tx: "130S .3, 430G -2.3, 540S -2.6, 715S -.2, 770O 0", ty: ghi((t) => -cao(t) - lun(r(t)), DUR) } }),
  ve: goc.ve,
};
