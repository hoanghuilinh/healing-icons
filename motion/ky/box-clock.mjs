import { spec, mang, khoet } from "./_dung.mjs";
import { netDen } from "./file.mjs";
import { hopThang, batNap, TRON, DIA } from "./box-check.mjs";
// Hai kim khớp nhau, kim giờ đi chậm suốt lượt quét, như box-2-clock. Dấu chạm mép 24: giữ lùi vào 0,12 tới sát lúc hết.
export default {
  y: "Kim đồng hồ vặn ngược lấy đà rồi quét trọn một vòng, đúng lúc điểm giờ thì mặt đồng hồ giật lên hích thùng lún xuống, hai cánh nắp bật hé rồi sập lại, băng dính vỗ xuống trễ",
  spec: spec(1180, {
    dau: { o: "18.6667 18.6667", s: "110O .9, 310G .91, 595L .91, 700O .955, 900G .955, 1040G 1", tx: "2L -.1867, 1178.6L -.1867, 1179.3L 0", ty: "2L -.16, 110O .2933, 595L .2933, 700O -.3733, 740G -.3733, 870G -.16, 1178.6L -.16, 1179.3L 0" },
    phut: { o: "18.6667 18.6667", up: "dau", r: "110O -22, 610S 366, 790G 360" },
    gio: { o: "18.6667 18.6667", up: "dau", r: "110G -35, 610S 4, 790G 0" },
    ...batNap(645),
  }, { tron: true }),
  ve: hopThang(TRON, (c) => khoet(netDen("gio", "M18.6667 18.6667L20.8255 19.5533") + netDen("phut", "M18.6667 18.6667V16.3333"), mang("dau", DIA, c), "t")),
};
