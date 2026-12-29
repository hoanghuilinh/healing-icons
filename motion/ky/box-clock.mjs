import { spec, mang, khoet } from "./_dung.mjs";
import { netDen } from "./file.mjs";
import { hopThang, batNap, TRON, DIA } from "./box-check.mjs";
// Hai kim khớp nhau, kim giờ đi chậm suốt lượt quét, như box-2-clock. Dấu chạm mép 18: giữ lùi vào 0,12 tới sát lúc hết.
export default {
  y: "Kim đồng hồ vặn ngược lấy đà rồi quét trọn một vòng, đúng lúc điểm giờ thì mặt đồng hồ giật lên hích thùng lún xuống, hai cánh nắp bật hé rồi sập lại, băng dính vỗ xuống trễ",
  spec: spec(1180, {
    dau: { o: "14 14", s: "110O .9, 310G .93, 595L .93, 700O .955, 900G .955, 1040G 1", tx: "2L -.14, 1178.6L -.14, 1179.3L 0", ty: "2L -.12, 110O .22, 310G -.1, 595L -.1, 700O -.45, 740G -.45, 870G -.12, 1178.6L -.12, 1179.3L 0" },
    phut: { o: "14 14", up: "dau", r: "110O -22, 610S 366, 790G 360" },
    gio: { o: "14 14", up: "dau", r: "110G -35, 610S 4, 790G 0" },
    ...batNap(645),
  }, { tron: true }),
  ve: hopThang(TRON, (c) => khoet(netDen("gio", "M14 14L15.6191 14.665") + netDen("phut", "M14 14V12.25"), mang("dau", DIA, c), "t")),
};
