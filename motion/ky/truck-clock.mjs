import { spec, mang, khoet } from "./_dung.mjs";
import { netDen } from "./file.mjs";
import { xeTai, nhunXe, TRON, DIA } from "./truck-check.mjs";
// Hai kim khớp nhau, kim giờ đi chậm suốt lượt quét, như box-clock. Dấu chạm mép 0: giữ lùi vào 0,12 tới sát lúc hết.
export default {
  y: "Kim đồng hồ vặn ngược lấy đà rồi quét trọn một vòng, đúng lúc điểm giờ thì mặt đồng hồ giật một cái, xe khuỵu nhẹ rồi rướn tới như khởi hành, bánh lăn theo, rồi lùi về chỗ",
  spec: spec(1180, {
    dau: { o: "5.3333 5.3333", s: "110O .9, 310G .91, 595L .91, 700O .985, 760G .985, 900G .97, 1040G 1", tx: "2L .16, 595L .16, 700O .2133, 715G .2133, 805G .16, 1177L .16, 1179L 0", ty: "2L .16, 110O -.2667, 310G .16, 595L .16, 700O .56, 715G .56, 805G .16, 1177L .16, 1179L 0" },
    phut: { o: "5.3333 5.3333", up: "dau", r: "110O -22, 610S 366, 790G 360" },
    gio: { o: "5.3333 5.3333", up: "dau", r: "110G -35, 610S 4, 790G 0" },
    ...nhunXe(645, { v: 0.6667, lun: 1.3333, chui: 1.6, nay: 0.2, dai: 110, giu: 5, ve: 180, ruon: 1, het: 1180 }),
  }, { tron: true }),
  ve: xeTai(TRON, (c) => khoet(netDen("gio", "M5.3333 5.3333L7.4921 6.22") + netDen("phut", "M5.3333 5.3333V3"), mang("dau", DIA, c), "t")),
};
