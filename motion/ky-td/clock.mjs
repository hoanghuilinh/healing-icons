import { spec, doc, ghi } from "./_td.mjs";
import goc from "../ky/clock.mjs";
const DUR = 1100, RAD = Math.PI / 180;
// Kim nặng vung tới đâu thì kéo cả đồng hồ văng về phía đó: tâm đồng hồ chạy vòng tròn theo hướng kim, trễ 20 độ.
const kim = doc("r", "150S -32, 170L -32, 680S 366, 840S 360", DUR), xa = doc("tx", "150S .9, 180L .9, 340S 2.5, 540L 2.5, 625S 1.3, 730O 4.8, 755L 4.8, 885F -.7, 970S .2, 1060S 0", DUR), huong = (t) => (Math.min(360, kim(t) - 16 * Math.min(1, Math.max(0, (t - 170) / 130), Math.max(0, (680 - t) / 130)))) * RAD;
export default {
  y: "Kim phút lùi lấy đà rồi vung trọn một vòng, sức nặng của kim kéo cả đồng hồ chao theo một vòng, kim đập tới số 12 thì hất đồng hồ nảy bật lên cao rồi rơi về, kim giờ nhích sang 4 giờ",
  spec: spec(DUR, {
    root: { o: "12 12", tx: ghi((t) => xa(t) * Math.sin(huong(t)), DUR), ty: ghi((t) => -xa(t) * Math.cos(huong(t)), DUR) },
    phut: { o: "12 12", r: ghi(kim, DUR), deu: 360 },
    gio: { o: "12 12", r: "150S -30, 640L -30, 760O 8, 960S 0" },
  }),
  ve: goc.ve,
};
