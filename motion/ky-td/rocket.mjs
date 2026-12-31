import { spec, doc, tach, ghi } from "./_td.mjs";
import goc from "../ky/rocket.mjs";
const DUR = 1100, C = Math.SQRT1_2;
// Mọi thứ dọc trục 45 độ. Thân đi 5,2 đơn vị; đuôi lửa luôn dính vào thân.
const tien = doc("t", "210G -2.7, 270L -2.7, 540O 5.2, 640S 4.9, 930G -.5, 1070G 0", DUR), nen = doc("s", "210G .81, 270L .81, 400S 1.12, 580S 1, 930G .97, 1070G 1", DUR);
const luaDai = doc("s", "190G .4, 255L .4, 390O 1.65, 560S 1.4, 760G .75, 930S 1.12, 1070G 1", DUR), ngang = doc("s", "190G .55, 255L .55, 390O 1.12, 560S 1, 760G .85, 930S 1.03, 1070G 1", DUR);
const keo = (s, w) => tach((s + w) / 2, (w - s) / 2, (w - s) / 2, (s + w) / 2);
const doan = (o, k) => ({ o, tx: ghi((t) => C * tien(t), DUR), ty: ghi((t) => -C * tien(t), DUR), ...Object.fromEntries(["r", "k", "sx", "sy"].map((x) => [x, ghi((t) => k(t)[x], DUR)])) });
export default {
  y: "Tên lửa ghì xuống nén lửa, rồi phụt dài vọt hẳn lên theo trục, giảm lửa hạ dần về bệ",
  spec: spec(DUR, { than: doan("8.4 15.6", (t) => keo(nen(t), 1)), lua: doan("7 17", (t) => keo(luaDai(t), ngang(t))) }),
  ve: goc.ve,
};
