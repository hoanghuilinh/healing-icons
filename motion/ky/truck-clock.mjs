import { spec, mang, khoet } from "./_dung.mjs";
import { netDen } from "./file.mjs";
import { xeTai, nhunXe, TRON, DIA } from "./truck-check.mjs";
// Hai kim khớp nhau, kim giờ đi chậm suốt lượt quét, như box-clock. Dấu chạm mép 0: giữ lùi vào 0,12 tới sát lúc hết.
export default {
  y: "Kim đồng hồ vặn ngược lấy đà rồi quét trọn một vòng, đúng lúc điểm giờ thì mặt đồng hồ giật một cái, xe khuỵu nhẹ rồi rướn tới như khởi hành, bánh lăn theo, rồi lùi về chỗ",
  spec: spec(1180, {
    dau: { o: "4 4", s: "110O .9, 310G .91, 595L .91, 700O .985, 760G .985, 900G .97, 1040G 1", tx: "2L .12, 595L .12, 700O .16, 715G .16, 805G .12, 1177L .12, 1179L 0", ty: "2L .12, 110O -.2, 310G .12, 595L .12, 700O .42, 715G .42, 805G .12, 1177L .12, 1179L 0" },
    phut: { o: "4 4", up: "dau", r: "110O -22, 610S 366, 790G 360" },
    gio: { o: "4 4", up: "dau", r: "110G -35, 610S 4, 790G 0" },
    ...nhunXe(645, { v: 0.5, lun: 0.75, chui: 1.6, nay: 0.15, dai: 110, giu: 5, ve: 180, ruon: 0.88, het: 1180 }),
  }, { tron: true }),
  ve: xeTai(TRON, (c) => khoet(netDen("gio", "M4 4L5.6191 4.665") + netDen("phut", "M4 4V2.25"), mang("dau", DIA, c), "t")),
};
