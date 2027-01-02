import { spec, doc, ghi } from "./_td.mjs";
import goc from "../ky/clock.mjs";
const DUR = 1100, RAD = Math.PI / 180;
// Kim nặng vung tới đâu thì kéo cả đồng hồ văng về phía đó: tâm đồng hồ chạy vòng tròn theo hướng kim, trễ 20 độ.
const kim = doc("r", "150S -32, 170L -32, 680S 366, 840S 360", DUR), xa = doc("tx", "150S .9, 180L .9, 340S 4.2, 660L 4.3, 810F -.8, 920S .2, 1040S 0", DUR), huong = (t) => (Math.min(360, kim(t) - 16 * Math.min(1, Math.max(0, (t - 170) / 130), Math.max(0, (680 - t) / 130)))) * RAD;
export default {
  y: "Kim phút lùi lấy đà rồi vung trọn một vòng, sức nặng của kim kéo cả đồng hồ văng theo một vòng rộng, kim tới số 12 thì hất đồng hồ lên cao rồi rơi về, kim giờ nhích sang 4 giờ",
  spec: spec(DUR, {
    root: { o: "12 12", tx: ghi((t) => xa(t) * Math.sin(huong(t)), DUR), ty: ghi((t) => -xa(t) * Math.cos(huong(t)), DUR) },
    phut: { o: "12 12", r: ghi(kim, DUR), deu: 360 },
    gio: { o: "12 12", r: "150S -30, 670L -30, 800O 8, 980S 0" },
  }),
  ve: goc.ve,
};
